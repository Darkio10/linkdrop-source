'use strict';
const crypto = require('crypto');
const fs = require('fs');
const { Readable } = require('stream');
const { pipeline } = require('stream/promises');

const UA = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36 LinkDrop/1.0';
const MAX_FILES = 200;
const MAX_IMPORT_BYTES = 1024 * 1024 * 1024 * 1024; // 1 To

/* -------------------------------------------------------------------------
   Utilitaires
   ------------------------------------------------------------------------- */
function b64urlDecode(str) {
  let s = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  return Buffer.from(s, 'base64');
}

function guessMime(name) {
  const ext = String(name || '').split('.').pop().toLowerCase();
  const map = {
    mp4: 'video/mp4', mkv: 'video/x-matroska', webm: 'video/webm', mov: 'video/quicktime', avi: 'video/x-msvideo',
    mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', flac: 'audio/flac', m4a: 'audio/mp4',
    jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml',
    pdf: 'application/pdf', zip: 'application/zip', rar: 'application/vnd.rar', '7z': 'application/x-7z-compressed',
    txt: 'text/plain', json: 'application/json', apk: 'application/vnd.android.package-archive',
    exe: 'application/vnd.microsoft.portable-executable', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  };
  return map[ext] || 'application/octet-stream';
}

async function streamResponseToFile(res, dest) {
  if (!res.ok || !res.body) throw new Error('HTTP ' + res.status);
  await pipeline(Readable.fromWeb(res.body), fs.createWriteStream(dest));
  return fs.statSync(dest).size;
}

/* -------------------------------------------------------------------------
   Gofile — api.gofile.io (nouvelle API : jeton invité + X-Website-Token)
   ------------------------------------------------------------------------- */
const vm = require('vm');
const gofileCache = { token: '', exp: 0 };
const gofileWtCache = { ctx: null, exp: 0 };

async function gofileToken(force = false) {
  const now = Date.now();
  if (!force && gofileCache.token && gofileCache.exp > now) return gofileCache.token;
  const res = await fetch('https://api.gofile.io/accounts', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'user-agent': UA, accept: 'application/json' },
    body: '{}',
  });
  const j = await res.json().catch(() => ({}));
  if (j.status !== 'ok' || !j.data || !j.data.token) throw new Error('Gofile : impossible d’obtenir un jeton invité');
  gofileCache.token = j.data.token;
  gofileCache.exp = now + 25 * 60 * 1000;
  return gofileCache.token;
}

// Le générateur X-Website-Token est fourni par le script public wt.obf.js de Gofile.
async function gofileWtContext() {
  if (gofileWtCache.ctx && gofileWtCache.exp > Date.now()) return gofileWtCache.ctx;
  const res = await fetch('https://gofile.io/js/wt.obf.js', { headers: { 'user-agent': UA } });
  const code = await res.text();
  if (!res.ok || !code) throw new Error('Gofile : générateur de jeton indisponible');
  const sandbox = {
    console: { log() {}, warn() {}, error() {}, info() {}, debug() {} },
    Date, Math, TextEncoder, TextDecoder, crypto: globalThis.crypto,
    navigator: { language: 'fr-FR', userAgent: UA },
    location: { hostname: 'gofile.io', protocol: 'https:', href: 'https://gofile.io/' },
    document: { documentElement: {}, querySelector() { return null; }, addEventListener() {} },
    setTimeout, clearTimeout,
  };
  sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { timeout: 5000 });
  if (typeof sandbox.generateWT !== 'function') throw new Error('Gofile : générateur de jeton invalide');
  gofileWtCache.ctx = sandbox;
  gofileWtCache.exp = Date.now() + 5 * 60 * 1000;
  return sandbox;
}

async function gofileWebsiteToken(accountToken) {
  const ctx = await gofileWtContext();
  const wt = await Promise.resolve(ctx.generateWT(accountToken));
  return String(wt || '');
}

function parseGofile(url) {
  const m = /(?:gofile\.io)\/(?:d|contents)\/([A-Za-z0-9_-]+)/i.exec(url) || /gofile\.io\/?\?c=([A-Za-z0-9_-]+)/i.exec(url);
  return m ? m[1] : null;
}

async function gofileContentsFetch(contentId, token) {
  const q = new URLSearchParams({ page: '1', pageSize: '1000', sortField: 'name', sortDirection: '1' });
  const wt = await gofileWebsiteToken(token);
  const res = await fetch(`https://api.gofile.io/contents/${encodeURIComponent(contentId)}?${q}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'X-Website-Token': wt,
      'X-BL': 'fr-FR',
      'user-agent': UA,
      accept: 'application/json',
    },
  });
  return res.json().catch(() => ({}));
}

async function gofileList(contentId, token, depth, acc) {
  if (depth > 4 || acc.length >= MAX_FILES) return acc;
  let j = await gofileContentsFetch(contentId, token);
  if (String(j.status || '').includes('token')) {
    const fresh = await gofileToken(true);
    j = await gofileContentsFetch(contentId, fresh);
    token = fresh;
    if (String(j.status || '').includes('token')) throw new Error('Gofile : jeton refusé');
  }
  if (j.status !== 'ok' || !j.data) {
    const st = String(j.status || 'indisponible');
    if (/notFound|not_found|error-content/i.test(st)) throw new Error('Gofile : contenu introuvable (lien expiré ou supprimé)');
    throw new Error('Gofile : ' + st);
  }
  const d = j.data;
  if (d.canAccess === false) throw new Error('Gofile : accès refusé (contenu protégé par mot de passe)');
  const children = d.children && typeof d.children === 'object' ? Object.values(d.children) : [];
  if (children.length) {
    for (const ch of children) {
      if (acc.length >= MAX_FILES) break;
      if (ch.type === 'folder') {
        await gofileList(ch.id, token, depth + 1, acc);
      } else if (ch.type === 'file' || ch.link) {
        acc.push({
          name: ch.name || 'fichier',
          size: Number(ch.size) || 0,
          mime: ch.mimetype || guessMime(ch.name),
          source: 'gofile',
          url: ch.link,
        });
      }
    }
  } else if (d.type === 'file' && d.link) {
    acc.push({ name: d.name || 'fichier', size: Number(d.size) || 0, mime: d.mimetype || guessMime(d.name), source: 'gofile', url: d.link });
  }
  return acc;
}

async function downloadGofile(file, dest) {
  const token = await gofileToken();
  const headers = {
    Authorization: `Bearer ${token}`,
    Cookie: `accountToken=${token}`,
    referer: 'https://gofile.io/',
    accept: '*/*',
    'user-agent': UA,
  };
  let res = await fetch(file.url, { headers, redirect: 'follow' });
  let ct = String(res.headers.get('content-type') || '');
  if (!res.ok || ct.includes('text/html')) {
    // Jeton possiblement désynchronisé : on retente une fois avec un compte frais.
    const fresh = await gofileToken(true);
    res = await fetch(file.url, {
      headers: { ...headers, Authorization: `Bearer ${fresh}`, Cookie: `accountToken=${fresh}` },
      redirect: 'follow',
    });
    ct = String(res.headers.get('content-type') || '');
  }
  if (!res.ok || ct.includes('text/html')) throw new Error('Gofile : téléchargement refusé (lien expiré ou compte invalide)');
  return streamResponseToFile(res, dest);
}

/* -------------------------------------------------------------------------
   MEGA — g.api.mega.co.nz (déchiffrement local AES-CTR)
   ------------------------------------------------------------------------- */
let megaSeq = 0;
const MEGA_ERRORS = {
  '-1': 'erreur interne', '-2': 'requête invalide', '-3': 'ressource indisponible', '-4': 'quota dépassé',
  '-6': 'lien invalide', '-9': 'fichier introuvable', '-16': 'accès refusé', '-17': 'quota de transfert dépassé',
  '-18': 'trop de connexions',
};
function megaErr(code) {
  return MEGA_ERRORS[String(code)] || ('erreur ' + code);
}

async function megaRequest(payload) {
  const id = String(Date.now()).slice(-7) + String(megaSeq++ % 1000).padStart(3, '0');
  const res = await fetch('https://g.api.mega.co.nz/cs?id=' + id, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'user-agent': UA, accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const j = await res.json().catch(() => null);
  if (!Array.isArray(j) || !j.length) throw new Error('MEGA : réponse invalide');
  return j;
}

function parseMega(url) {
  let m = /mega\.(?:nz|io|co\.nz|mz)\/(file|folder)\/([A-Za-z0-9_-]+)#([A-Za-z0-9_-]+)/i.exec(url);
  if (m) return { kind: m[1].toLowerCase(), id: m[2], key: b64urlDecode(m[3]) };
  m = /mega\.(?:nz|io|co\.nz|mz)\/#F!([A-Za-z0-9_-]+)!([A-Za-z0-9_-]+)/i.exec(url);
  if (m) return { kind: 'folder', id: m[1], key: b64urlDecode(m[2]) };
  m = /mega\.(?:nz|io|co\.nz|mz)\/#!([A-Za-z0-9_-]+)!([A-Za-z0-9_-]+)/i.exec(url);
  if (m) return { kind: 'file', id: m[1], key: b64urlDecode(m[2]) };
  return null;
}

function megaDecryptAttr(atB64, key16) {
  const data = Buffer.from(String(atB64 || ''), 'base64');
  if (!data.length) throw new Error('attr vide');
  const d = crypto.createDecipheriv('aes-128-cbc', key16, Buffer.alloc(16, 0));
  d.setAutoPadding(false);
  const out = Buffer.concat([d.update(data), d.final()]).toString('utf8');
  const i = out.indexOf('{');
  const j = out.lastIndexOf('}');
  if (i === -1 || j === -1) throw new Error('attr invalide');
  return JSON.parse(out.slice(i, j + 1));
}

function decryptKeyMaterial(enc, parentKey, mode) {
  const d = mode === 'ecb'
    ? crypto.createDecipheriv('aes-128-ecb', parentKey, null)
    : crypto.createDecipheriv('aes-128-cbc', parentKey, Buffer.alloc(16, 0));
  d.setAutoPadding(false);
  return Buffer.concat([d.update(enc), d.final()]);
}

async function resolveMegaFile(id, keyBuf) {
  const resp = await megaRequest([{ a: 'g', g: 1, p: id }]);
  const r = resp[0];
  if (typeof r === 'number' || !r || !r.g) throw new Error('MEGA : ' + megaErr(r));
  const key16 = keyBuf.slice(0, 16);
  const nonce = keyBuf.length >= 24 ? keyBuf.slice(16, 24) : Buffer.alloc(8, 0);
  let name = id;
  try {
    const attr = megaDecryptAttr(r.at, key16);
    if (attr && attr.n) name = attr.n;
  } catch { /* nom par défaut */ }
  return [{
    name, size: Number(r.s) || 0, mime: guessMime(name),
    source: 'mega', url: r.g,
    mega: { key: key16, nonce, handle: id, kind: 'file', rawKey: keyBuf },
  }];
}

async function resolveMegaFolder(folderId, shareKeyBuf) {
  const resp = await megaRequest([{ a: 'f', c: 1, r: 1, p: folderId }]);
  const r = resp[0];
  if (typeof r === 'number' || !r || !Array.isArray(r.f)) throw new Error('MEGA : ' + megaErr(r));
  const nodes = r.f;
  const shareKey = shareKeyBuf.slice(0, 16);
  const keyByHandle = new Map([[folderId, shareKey]]);
  const files = [];

  for (let pass = 0; pass < 8 && files.length < MAX_FILES; pass++) {
    let progressed = false;
    for (const n of nodes) {
      if (files.length >= MAX_FILES) break;
      if (!n || !n.h || keyByHandle.has(n.h)) continue;
      const parentKey = keyByHandle.get(n.p);
      if (!parentKey || !n.k) continue;
      const enc = Buffer.from(String(n.k), 'base64');
      let found = null;
      for (const mode of ['cbc', 'ecb']) {
        let mat;
        try { mat = decryptKeyMaterial(enc, parentKey, mode); } catch { continue; }
        if (!mat || mat.length < 16) continue;
        const key16 = mat.slice(0, 16);
        try {
          const attr = megaDecryptAttr(n.a, key16);
          if (attr) {
            found = { key16, nonce: mat.length >= 24 ? mat.slice(16, 24) : null, attr };
            break;
          }
        } catch { /* essai suivant */ }
      }
      if (!found) continue;
      keyByHandle.set(n.h, found.key16);
      progressed = true;
      if (n.t === 0) {
        const name = found.attr.n || n.h;
        files.push({
          name, size: Number(n.s) || 0, mime: guessMime(name),
          source: 'mega', mega: { key: found.key16, nonce: found.nonce || Buffer.alloc(8, 0), fromFolder: true },
        });
      }
    }
    if (!progressed) break;
  }
  if (!files.length) throw new Error('MEGA : impossible de lire ce dossier (dossier vide ou lien non supporté)');
  return files;
}

async function downloadMega(file, dest) {
  let res = null;
  let lastStatus = 0;
  // MEGA renvoie parfois HTTP 509 (quota/bande passante) ou 5xx de façon transitoire :
  // on retente quelques fois avec un court délai avant d'abandonner.
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt > 0) await new Promise(r => setTimeout(r, 400 * attempt));
    try {
      res = await fetch(file.url, { headers: { 'user-agent': UA, referer: 'https://mega.nz/', accept: '*/*' }, redirect: 'follow' });
    } catch (e) {
      lastStatus = 0;
      res = null;
      continue;
    }
    lastStatus = res.status;
    if (res.ok && res.body) break;
    if (res.status === 509) {
      // Erreur de quota MEGA : nouvelle tentative avec une URL de téléchargement fraîche si possible.
      try {
        if (file.mega && file.mega.handle && file.mega.kind === 'file') {
          const fresh = await resolveMegaFile(file.mega.handle, file.mega.rawKey || Buffer.concat([file.mega.key, file.mega.nonce || Buffer.alloc(8, 0), Buffer.alloc(8, 0)]));
          if (fresh[0] && fresh[0].url) file.url = fresh[0].url;
        }
      } catch { /* on garde l'ancienne URL */ }
      continue;
    }
    if (res.status < 500) break;
  }
  if (!res || !res.ok || !res.body) {
    const err = new Error('MEGA : téléchargement échoué (HTTP ' + (lastStatus || 'réseau') + ')');
    if (lastStatus === 509) {
      err.code = 'MEGA_QUOTA';
      err.message = 'MEGA : quota de téléchargement dépassé (HTTP 509)';
    }
    throw err;
  }
  const key16 = file.mega.key;
  const nonce = file.mega.nonce && file.mega.nonce.length === 8 ? file.mega.nonce : Buffer.alloc(8, 0);
  const iv = Buffer.concat([nonce, Buffer.alloc(8, 0)]);
  const decipher = crypto.createDecipheriv('aes-128-ctr', key16, iv);
  await pipeline(Readable.fromWeb(res.body), decipher, fs.createWriteStream(dest));
  return fs.statSync(dest).size;
}

/* -------------------------------------------------------------------------
   API publique du module
   ------------------------------------------------------------------------- */
function detectPlatform(url) {
  const u = String(url || '');
  if (/(?:^|\.)gofile\.io/i.test(u) || /gofile\.io/i.test(u)) return 'gofile';
  if (/mega\.(?:nz|io|co\.nz|mz)/i.test(u)) return 'mega';
  return null;
}

function checkImportSize(files) {
  const total = files.reduce((s, f) => s + (Number(f.size) || 0), 0);
  if (total > MAX_IMPORT_BYTES) {
    throw Object.assign(new Error('Import limité à 1 To maximum'), { status: 413 });
  }
  return files;
}

async function resolveFiles(url) {
  const platform = detectPlatform(url);
  if (platform === 'gofile') {
    const id = parseGofile(url);
    if (!id) throw new Error('Lien Gofile invalide (format attendu : https://gofile.io/d/…)');
    const token = await gofileToken();
    const files = await gofileList(id, token, 0, []);
    if (!files.length) throw new Error('Gofile : aucun fichier trouvé dans ce contenu');
    return { platform: 'gofile', files: checkImportSize(files) };
  }
  if (platform === 'mega') {
    const parsed = parseMega(url);
    if (!parsed) throw new Error('Lien MEGA invalide (format attendu : https://mega.nz/file/…#clé ou /folder/…#clé)');
    let files;
    if (parsed.kind === 'folder') files = await resolveMegaFolder(parsed.id, parsed.key);
    else files = await resolveMegaFile(parsed.id, parsed.key);
    if (!files.length) throw new Error('MEGA : aucun fichier trouvé');
    return { platform: 'mega', files: checkImportSize(files) };
  }
  return null;
}

async function downloadFile(file, dest) {
  if (file.source === 'gofile') return downloadGofile(file, dest);
  if (file.source === 'mega') return downloadMega(file, dest);
  throw new Error('Source d’import inconnue');
}

module.exports = { detectPlatform, resolveFiles, downloadFile, parseGofile, parseMega, guessMime };
