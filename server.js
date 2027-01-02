// LinkDrop Files — serveur local de recréation
// Usage : node server.js [port]   (défaut 8080)
// Aucune dépendance : Node >= 22 requis.

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { Transform, Readable } = require('stream');
const { pipeline: streamPipeline } = require('stream/promises');
const { DatabaseSync } = require('node:sqlite');
const { generateSiteHtml, applyAiEdit, deriveSiteTitle } = require('./ai-engine');
const { createSocial } = require('./social-server');
const ai = require('./ai-service');
const { loadConfig } = require('./src/server/config');
const importers = require('./src/server/importers');

const PORT = Number(process.argv[2] || process.env.PORT || 8080);
const config = loadConfig();
const APP_ID = '6b358c86fd23ee4b3e3d1fcc';
const ROOT = __dirname;
const PUBLIC = fs.existsSync(path.join(ROOT, 'public')) ? path.join(ROOT, 'public') : ROOT;
const CUSTOM_DIR = path.join(ROOT, 'custom'); // nouvelles pages dashboard + AI Studio
// Données persistantes : DB_PATH / DATA_DIR explicites, sinon disque Render /var/data s'il est monté, sinon ./data.
function pickDataDir() {
  if (process.env.DATA_DIR) return path.resolve(process.env.DATA_DIR);
  if (process.env.DB_PATH) return path.dirname(path.resolve(process.env.DB_PATH));
  try { fs.accessSync('/var/data', fs.constants.W_OK); return '/var/data'; } catch {}
  return path.join(ROOT, 'data');
}
const DATA_DIR = pickDataDir();
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// ---------------------------------------------------------------------------
// Base de données SQLite (fichier local)
// ---------------------------------------------------------------------------
const db = new DatabaseSync(process.env.DB_PATH ? path.resolve(process.env.DB_PATH) : path.join(DATA_DIR, 'linkdrop.db'));
db.exec(`
CREATE TABLE IF NOT EXISTS entities (
  name TEXT NOT NULL,
  id TEXT NOT NULL,
  data TEXT NOT NULL,
  PRIMARY KEY (name, id)
);
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE,
  password_hash TEXT,
  data TEXT NOT NULL,
  verified INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS tokens (
  token TEXT PRIMARY KEY,
  user_id TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS uploads (
  id TEXT PRIMARY KEY,
  path TEXT NOT NULL,
  name TEXT,
  size INTEGER,
  mime TEXT
);
CREATE TABLE IF NOT EXISTS chat_messages (
  id TEXT PRIMARY KEY,
  room TEXT,
  name TEXT,
  text TEXT,
  at TEXT
);
CREATE TABLE IF NOT EXISTS agent_activity (
  id TEXT PRIMARY KEY,
  ts TEXT NOT NULL,
  tool TEXT NOT NULL,
  summary TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'ok',
  meta TEXT
);
`);

const q = {
  allEnt: db.prepare('SELECT id, data FROM entities WHERE name=?'),
  getEnt: db.prepare('SELECT data FROM entities WHERE name=? AND id=?'),
  putEnt: db.prepare('INSERT OR REPLACE INTO entities (name,id,data) VALUES (?,?,?)'),
  delEnt: db.prepare('DELETE FROM entities WHERE name=? AND id=?'),
  userByEmail: db.prepare('SELECT * FROM users WHERE email=?'),
  userById: db.prepare('SELECT * FROM users WHERE id=?'),
  allUsers: db.prepare('SELECT * FROM users'),
  countUsers: db.prepare('SELECT COUNT(*) AS n FROM users'),
  delUser: db.prepare('DELETE FROM users WHERE id=?'),
  putUser: db.prepare('INSERT OR REPLACE INTO users (id,email,password_hash,data,verified) VALUES (?,?,?,?,?)'),
  tokenGet: db.prepare('SELECT user_id FROM tokens WHERE token=?'),
  tokenPut: db.prepare('INSERT OR REPLACE INTO tokens (token,user_id) VALUES (?,?)'),
  tokenDel: db.prepare('DELETE FROM tokens WHERE token=?'),
  putUpload: db.prepare('INSERT OR REPLACE INTO uploads (id,path,name,size,mime) VALUES (?,?,?,?,?)'),
  getUpload: db.prepare('SELECT * FROM uploads WHERE id=?'),
  putChat: db.prepare('INSERT INTO chat_messages (id,room,name,text,at) VALUES (?,?,?,?,?)'),
  lastChat: db.prepare('SELECT * FROM chat_messages WHERE room=? ORDER BY rowid DESC LIMIT ?'),
};

const now = () => new Date().toISOString();
const rid = (n = 24) => crypto.randomBytes(n / 2).toString('hex');
const code = (n = 10) => crypto.randomBytes(n).toString('base64url').slice(0, n);

// Garantit qu'il existe un administrateur : si aucun compte n'a le rôle admin,
// le plus ancien compte réel (hors utilisateur invité) est promu.
try {
  const rows = db.prepare("SELECT id, data FROM users WHERE id != 'guest' ORDER BY rowid ASC").all();
  const hasAdmin = rows.some(r => { try { return JSON.parse(r.data).role === 'admin'; } catch { return false; } });
  if (!hasAdmin && rows.length) {
    const first = rows[0];
    const data = JSON.parse(first.data);
    data.role = 'admin';
    db.prepare('UPDATE users SET data=? WHERE id=?').run(JSON.stringify(data), first.id);
  }
} catch { /* ignore */ }

// configuration par défaut (copie des valeurs observées sur le site public)
if (!entAll('PlatformConfig').length) {
  q.putEnt.run('PlatformConfig', 'default', JSON.stringify({
    id: 'default', max_file_size_mb: 102400, default_expiry_days: 7,
    imports_enabled: true, announcement: '', is_sample: false,
    created_date: now(), updated_date: now(),
  }));
}

// --- helpers entités -------------------------------------------------------
function entAll(name) {
  return q.allEnt.all(name).map(r => JSON.parse(r.data));
}
function entGet(name, id) {
  const r = q.getEnt.get(name, id);
  return r ? JSON.parse(r.data) : null;
}
function entPut(name, rec) {
  if (!rec.id) rec.id = rid();
  const t = now();
  rec.created_date ||= t;
  rec.updated_date = t;
  if (rec.is_sample === undefined) rec.is_sample = false;
  q.putEnt.run(name, rec.id, JSON.stringify(rec));
  return rec;
}
function entDel(name, id) { q.delEnt.run(name, id); }

// filtre style Mongo : {field:val, field:{$regex,$gte,$in,...}, $and, $or, $not}
function matchOp(v, cond) {
  if (cond === null || typeof cond !== 'object' || Array.isArray(cond)) {
    return v === cond || String(v) === String(cond);
  }
  for (const [op, val] of Object.entries(cond)) {
    if (op === '$regex') {
      const flags = (cond.$options || '').replace('x', '');
      if (v == null || !new RegExp(String(val), flags).test(String(v))) return false;
    } else if (op === '$options') continue;
    else if (op === '$gte') { if (!(v >= val)) return false; }
    else if (op === '$gt') { if (!(v > val)) return false; }
    else if (op === '$lte') { if (!(v <= val)) return false; }
    else if (op === '$lt') { if (!(v < val)) return false; }
    else if (op === '$ne') { if (v === val) return false; }
    else if (op === '$in') { if (!Array.isArray(val) || !val.includes(v)) return false; }
    else if (op === '$nin') { if (Array.isArray(val) && val.includes(v)) return false; }
    else if (op === '$exists') { if ((v !== undefined) !== !!val) return false; }
    else if (op === '$contains') { if (!String(v ?? '').includes(String(val))) return false; }
    else return v === cond; // opérateur inconnu → égalité simple
  }
  return true;
}
function matchRec(rec, filter) {
  if (!filter) return true;
  for (const [k, v] of Object.entries(filter)) {
    if (k === '$and') { if (!v.every(f => matchRec(rec, f))) return false; }
    else if (k === '$or') { if (!v.some(f => matchRec(rec, f))) return false; }
    else if (k === '$not') { if (matchRec(rec, v)) return false; }
    else if (!matchOp(rec[k], v)) return false;
  }
  return true;
}
function applyQuery(records, params) {
  let out = records;
  let filter = null;
  if (params.q) { try { filter = JSON.parse(params.q); } catch { filter = null; } }
  if (filter) out = out.filter(r => matchRec(r, filter));
  if (params.distinct) {
    const seen = new Set();
    out = out.filter(r => { const k = JSON.stringify(r[params.distinct]); if (seen.has(k)) return false; seen.add(k); return true; }).map(r => ({ [params.distinct]: r[params.distinct] }));
  }
  if (params.sort) {
    const fields = String(params.sort).split(',');
    out = [...out].sort((a, b) => {
      for (const f of fields) {
        const desc = f.startsWith('-');
        const key = desc ? f.slice(1) : f;
        const av = a[key], bv = b[key];
        if (av === bv) continue;
        const c = av === undefined || av === null ? -1 : bv === undefined || bv === null ? 1 : av < bv ? -1 : 1;
        return desc ? -c : c;
      }
      return 0;
    });
  }
  const total = out.length;
  if (params.skip) out = out.slice(Number(params.skip));
  if (params.cursor) out = out.slice(Number(params.cursor));
  if (params.limit) out = out.slice(0, Number(params.limit));
  if (params.fields) {
    const fields = String(params.fields).split(',');
    out = out.map(r => Object.fromEntries(Object.entries(r).filter(([k]) => fields.includes(k) || k === 'id')));
  }
  return { out, total };
}

// --- auth -------------------------------------------------------------------
function hashPassword(pw) {
  const salt = crypto.randomBytes(8).toString('hex');
  return salt + ':' + crypto.scryptSync(String(pw), salt, 32).toString('hex');
}
function checkPassword(pw, stored) {
  if (!stored) return false;
  const [salt, h] = stored.split(':');
  try { return crypto.timingSafeEqual(Buffer.from(h, 'hex'), crypto.scryptSync(String(pw), salt, 32)); }
  catch { return false; }
}
function issueToken(userId) {
  const t = crypto.randomBytes(24).toString('base64url');
  q.tokenPut.run(t, userId);
  return t;
}
function publicUser(row) {
  const d = JSON.parse(row.data);
  return { id: row.id, email: row.email, ...d, role: d.role || 'user' };
}
function authUser(req) {
  const h = req.headers['authorization'] || '';
  const m = /^Bearer\s+(.+)$/i.exec(h);
  const token = m ? m[1] : (req.parsedUrl ? req.parsedUrl.searchParams.get('access_token') : null);
  if (!token) return null;
  const r = q.tokenGet.get(token);
  if (!r) return null;
  const u = q.userById.get(r.user_id);
  if (!u) return null;
  const data = JSON.parse(u.data);
  if (data.suspended) return null; // compte suspendu par la modération
  return { id: u.id, email: u.email, ...data };
}

// --- notifications ----------------------------------------------------------
// Crée une notification persistée pour un membre (jamais pour soi-même).
function notify(userId, { type, text, href, icon }, actorId) {
  if (!userId || (actorId && actorId === userId)) return;
  entPut('Notification', {
    user_id: userId, type: type || 'system', text: String(text || '').slice(0, 300),
    href: href || '/dashboard', icon: icon || null, read: false,
    owner_id: userId, created_by_id: actorId || null,
  });
}
function displayNameOf(user) {
  return user?.display_name || user?.full_name || user?.email || 'Un membre';
}
// Prévient les abonnés lorsqu'un membre publie un transfert public.
function notifyFollowers(user, t) {
  if (!t || t.visibility !== 'public' || t.status !== 'active') return;
  for (const f of entAll('Follow')) {
    if (f.following_id === user.id && f.created_by_id) {
      notify(f.created_by_id, {
        type: 'new_transfer', icon: 'send',
        href: t.code ? '/t/' + encodeURIComponent(t.code) : '/community',
        text: `${displayNameOf(user)} a publié « ${t.title || t.code} »`,
      }, user.id);
    }
  }
}

// --- Social Platform 2.0 (API /api/social/*, WebSocket /ws/social) ----------
const social = createSocial({
  db, q, authUser, sendJson, sendErr, readJson, rid, now, hashPassword, checkPassword,
  notify, entPut, entAll, entGet, entDelete: entDel,
});

// --- helpers HTTP -----------------------------------------------------------
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.map': 'application/json',
  '.webp': 'image/webp', '.mp4': 'video/mp4', '.txt': 'text/plain',
};
function send(res, status, body, headers = {}) {
  res.writeHead(status, { 'content-type': 'text/plain; charset=utf-8', ...headers });
  res.end(body);
}
function sendJson(res, status, obj, headers = {}) {
  send(res, status, JSON.stringify(obj), { 'content-type': 'application/json; charset=utf-8', ...headers });
}
function sendErr(res, status, message, extra = {}) {
  sendJson(res, status, { message, detail: message, ...extra });
}
// Taille maximale d'un fichier importé : 500 Go (le dépôt local ne peut pas contenir de fichier plus gros).
const MAX_UPLOAD_BYTES = 1024 * 1024 * 1024 * 1024; // 1 To
function readBody(req, limit = 600 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let done = false;
    const fail = (status, message) => {
      if (done) return;
      done = true;
      const err = new Error(message);
      err.status = status;
      reject(err);
      // Continue de vider le flux pour permettre une réponse HTTP propre.
      try { req.resume(); } catch { /* ignore */ }
    };
    req.on('data', c => {
      if (done) return;
      size += c.length;
      if (size > limit) { fail(413, 'Requête trop volumineuse'); return; }
      chunks.push(c);
    });
    req.on('end', () => { if (done) return; done = true; resolve(Buffer.concat(chunks)); });
    req.on('error', e => { if (done) return; done = true; reject(e); });
  });
}
async function readJson(req, limit = 4 * 1024 * 1024) {
  const b = await readBody(req, limit);
  if (!b.length) return {};
  try { return JSON.parse(b.toString('utf8')); } catch { return {}; }
}

// Parser multipart/form-data minimal (sans dépendance externe).
function parseMultipart(buf, boundary) {
  const parts = [];
  const delim = Buffer.from('--' + boundary);
  let start = buf.indexOf(delim);
  if (start === -1) return parts;
  while (start !== -1) {
    start += delim.length;
    if (buf[start] === 0x2d && buf[start + 1] === 0x2d) break; // -- final
    if (buf[start] === 0x0d && buf[start + 1] === 0x0a) start += 2;
    const headerEnd = buf.indexOf('\r\n\r\n', start);
    if (headerEnd === -1) break;
    const headers = buf.slice(start, headerEnd).toString('utf8');
    const next = buf.indexOf(delim, headerEnd + 4);
    const end = next === -1 ? buf.length : next;
    let dataEnd = end;
    if (dataEnd >= 2 && buf[dataEnd - 2] === 0x0d && buf[dataEnd - 1] === 0x0a) dataEnd -= 2;
    const data = buf.slice(headerEnd + 4, dataEnd);
    const nameMatch = /name="([^"]*)"/.exec(headers);
    const fnMatch = /filename="([^"]*)"/.exec(headers);
    const typeMatch = /content-type:\s*([^\r\n;]+)/i.exec(headers);
    parts.push({
      name: nameMatch ? nameMatch[1] : '',
      filename: fnMatch ? fnMatch[1] : null,
      mime: typeMatch ? typeMatch[1].trim() : 'application/octet-stream',
      data,
      value: fnMatch ? undefined : data.toString('utf8'),
    });
    start = next;
  }
  return parts;
}

// ---------------------------------------------------------------------------
// Upload par morceaux (gros fichiers en parallèle) + expiration configurable
// ---------------------------------------------------------------------------
const CHUNK_SIZE = 8 * 1024 * 1024; // 8 Mo par morceau
const uploadSessions = new Map();
const completedUploads = new Map();

function cleanupUploadSessions() {
  const nowMs = Date.now();
  for (const [k, sess] of uploadSessions) {
    if (nowMs - sess.createdAt > 60 * 60 * 1000) {
      try { if (fs.existsSync(sess.path)) fs.unlinkSync(sess.path); } catch { /* ignore */ }
      uploadSessions.delete(k);
    }
  }
  for (const [k, u] of completedUploads) {
    if (nowMs - u.createdAt > 60 * 60 * 1000) completedUploads.delete(k);
  }
}
try { setInterval(cleanupUploadSessions, 10 * 60 * 1000).unref(); } catch { /* ignore */ }

// Retourne { iso } ou { error }. Accepte une date ISO (choisie par l'utilisateur)
// ou un nombre de jours (repli).
function resolveExpiry(expiresAtRaw, expireDaysRaw, defaultDays = 30) {
  const nowMs = Date.now();
  const raw = expiresAtRaw === undefined || expiresAtRaw === null ? '' : String(expiresAtRaw).trim();
  if (raw) {
    // « never » / « jamais » : le lien n'expire jamais (expires_at = null).
    if (/^(never|jamais|none|null|0)$/i.test(raw)) return { iso: null };
    const t = new Date(raw).getTime();
    if (!Number.isFinite(t)) return { error: 'Date d’expiration invalide' };
    if (t <= nowMs + 30 * 1000) return { error: 'La date d’expiration doit être dans le futur' };
    if (t > nowMs + 10 * 365 * 86400 * 1000) return { error: 'Date d’expiration trop lointaine (10 ans maximum)' };
    return { iso: new Date(t).toISOString() };
  }
  const days = Number(expireDaysRaw);
  if (Number.isFinite(days) && days <= 0) return { iso: null };
  const d = Number.isFinite(days) && days > 0 ? Math.min(days, 3650) : defaultDays;
  return { iso: new Date(nowMs + d * 86400000).toISOString() };
}

// --- limitation de débit simple en mémoire (Render : 1 instance) ------------
const rateBuckets = new Map();
function hitRateLimit(key, max, windowMs) {
  const nowMs = Date.now();
  let bucket = rateBuckets.get(key);
  if (!bucket) { bucket = []; rateBuckets.set(key, bucket); }
  while (bucket.length && bucket[0] <= nowMs - windowMs) bucket.shift();
  if (bucket.length >= max) {
    const retry = Math.max(1, Math.ceil((windowMs - (nowMs - bucket[0])) / 1000));
    return { ok: false, retry };
  }
  bucket.push(nowMs);
  if (rateBuckets.size > 10000) {
    for (const [k, v] of rateBuckets) {
      if (!v.length || v[v.length - 1] <= nowMs - 3600000) rateBuckets.delete(k);
    }
  }
  return { ok: true, retry: 0 };
}
function clientIp(req) {
  const xf = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return xf || req.socket?.remoteAddress || 'unknown';
}
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validEmail(v) {
  const e = String(v || '').trim().toLowerCase();
  return e.length <= 254 && EMAIL_RE.test(e) ? e : null;
}

function safeJson(v) {
  try { return v ? JSON.parse(v) : null; } catch { return null; }
}
function safeEqual(a, b) {
  const A = Buffer.from(String(a || ''));
  const B = Buffer.from(String(b || ''));
  if (A.length !== B.length) return false;
  return crypto.timingSafeEqual(A, B);
}

// fichiers statiques
function serveFile(res, filePath, extraHeaders = {}) {
  fs.stat(filePath, (err, st) => {
    if (err || !st.isFile()) return send(res, 404, 'Not found');
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'content-type': MIME[ext] || 'application/octet-stream',
      'content-length': st.size,
      'cache-control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable',
      ...extraHeaders,
    });
    fs.createReadStream(filePath).pipe(res);
  });
}
function serveHtml(res, filePath, replacements = {}) {
  let html = fs.readFileSync(filePath, 'utf8');
  for (const [k, v] of Object.entries(replacements)) html = html.split(k).join(v);
  send(res, 200, html, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' });
}

// Petit pont injecté dans l'ancienne SPA React : toute navigation client vers
// /dashboard ou /studio(/...) recharge la page pour servir les nouvelles pages.
const BRIDGE_SCRIPT = `<script>(function(){try{
var BLOCKED={'/mfa':1,'/mfa/':1,'/forgot-password':1,'/forgot-password/':1,'/reset-password':1,'/reset-password/':1};
function guard(){var p=location.pathname;if(BLOCKED[p]){location.replace('/login');return true;}return false;}
guard();window.addEventListener('popstate',guard);
try{var ps=history.pushState;history.pushState=function(){var r=ps.apply(this,arguments);guard();return r;};}catch(_){}
var st=document.createElement('style');st.textContent='a[href="/forgot-password"],a[href="/forgot-password?"],a[href="/reset-password"],a[href="/mfa"]{display:none!important}';document.head.appendChild(st);
document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;var u;try{u=new URL(a.getAttribute('href'),location.origin)}catch(_){return}if(u.origin!==location.origin)return;var p=u.pathname;if(BLOCKED[p]){e.preventDefault();e.stopPropagation();location.href='/login';return;}if(p==='/dashboard'||p==='/dashboard/'||p==='/studio'||p==='/studio/'||/^\\/studio\\/[^/]+\\/?$/.test(p)||/^\\/(community|collections|notifications|moderation)\\/?$/.test(p)||/^\\/u\\/[^/]+\\/?$/.test(p)){e.preventDefault();e.stopPropagation();location.href=p+u.search+u.hash;}},true);
}catch(_){}})();</script>`;
function serveHtmlWithBridge(res, filePath, replacements = {}) {
  let html = fs.readFileSync(filePath, 'utf8');
  for (const [k, v] of Object.entries(replacements)) html = html.split(k).join(v);
  if (!html.includes('ld-bridge')) {
    html = html.replace(/<head[^>]*>/i, m => m + BRIDGE_SCRIPT.replace('<script>', '<script data-ld-bridge="1">'));
  }
  send(res, 200, html, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' });
}

// ---------------------------------------------------------------------------
// Entités — API REST style base44
// ---------------------------------------------------------------------------
const OPEN_ENTITIES = new Set(['Transfer', 'SharedFile', 'PlatformConfig', 'Favorite',
  'DownloadEvent', 'ImportHistory', 'AiSite', 'UserProfile', 'Suggestion', 'MediaItem']);

function canRead(name, user) {
  if (name === 'User' || name === 'Notification' || name === 'Report' || name === 'ModerationLog') return !!user;
  return true; // lecture publique (comme le site d'origine, qui filtre côté serveur)
}
function sanitizeForAnon(name, rec, user) {
  if (name === 'Transfer') {
    const { password, file_uri, ...rest } = rec;
    void file_uri;
    return rest;
  }
  if (name === 'SharedFile') { const { file_uri, ...rest } = rec; return rest; }
  if (name === 'User') {
    if (user && user.role === 'admin') return rec;
    const { email, ...rest } = rec;
    return rest;
  }
  return rec;
}

// Droits d'écriture : admin, propriétaire de l'enregistrement, ou création.
function canMutate(name, rec, user) {
  if (!user) return false;
  if (user.role === 'admin') return true;
  if (name === 'User' || name === 'Report' || name === 'PlatformConfig') return false;
  if (name === 'Notification') return !!rec && rec.user_id === user.id;
  if (rec && rec.created_by_id && rec.created_by_id !== user.id) return false;
  return true;
}

// L'entité User est adossée à la table users (id, email, data, ...).
async function handleUserEntity(req, res, actor, sub, params) {
  if (!actor) return sendErr(res, 401, 'Authentication required');
  const all = () => q.allUsers.all().map(publicUser);
  if (sub === 'me' && req.method === 'GET') {
    const row = q.userById.get(actor.id);
    if (!row) return sendErr(res, 404, 'User record not found', { code: 'not_found' });
    return sendJson(res, 200, publicUser(row));
  }
  if ((sub === 'v2/list' || sub === '') && req.method === 'GET') {
    const { out, total } = applyQuery(all(), params);
    const items = out.map(u => sanitizeForAnon('User', u, actor));
    if (sub === '') return sendJson(res, 200, items);
    const limit = Number(params.limit || 50), cursor = Number(params.cursor || 0);
    const next = cursor + items.length < total ? String(cursor + items.length) : null;
    return sendJson(res, 200, { items, next_cursor: next, total });
  }
  if (sub === 'count' && req.method === 'GET') return sendJson(res, 200, { count: all().length });
  if (sub === 'aggregate' && req.method === 'POST') {
    const body = await readJson(req, 600 * 1024 * 1024);
    const recs = applyQuery(all(), { q: body.query ? JSON.stringify(body.query) : null }).out;
    return sendJson(res, 200, { value: recs.length, count: recs.length });
  }
  if (sub && req.method === 'GET') {
    const row = q.userById.get(sub);
    if (!row) return sendErr(res, 404, 'User record not found', { code: 'not_found' });
    return sendJson(res, 200, sanitizeForAnon('User', publicUser(row), actor));
  }
  if (sub && req.method === 'PUT') {
    if (actor.role !== 'admin') return sendErr(res, 403, 'Admin only');
    const row = q.userById.get(sub);
    if (!row) return sendErr(res, 404, 'User record not found', { code: 'not_found' });
    const body = await readJson(req, 600 * 1024 * 1024);
    const data = { ...JSON.parse(row.data) };
    for (const k of ['role', 'suspended', 'full_name', 'display_name', 'bio']) {
      if (body[k] !== undefined) data[k] = body[k];
    }
    q.putUser.run(row.id, row.email, row.password_hash, JSON.stringify(data), row.verified);
    return sendJson(res, 200, { ...publicUser(row), ...data });
  }
  if (sub && req.method === 'DELETE') {
    if (actor.role !== 'admin') return sendErr(res, 403, 'Admin only');
    q.delUser.run(sub);
    return sendJson(res, 200, { deleted: true, id: sub });
  }
  return send(res, 404, 'Not found');
}

async function handleEntities(req, res, appId, name, rest, params) {
  const user = authUser(req);
  if (!canRead(name, user)) {
    return sendErr(res, 401, `Authentication required to ${rest === 'me' || !rest ? 'list' : 'view'} ${name === 'User' ? 'users' : 'records'}`);
  }
  const sub = rest || '';
  if (name === 'User') return await handleUserEntity(req, res, user, sub, params);

  // Cloisonnement des données privées : chacun ne voit que ses notifications,
  // ses signalements et son journal de modération (les admins voient tout).
  function scoped(recs) {
    if (!user || user.role === 'admin') return recs;
    if (name === 'Notification') return recs.filter(r => r.user_id === user.id);
    if (name === 'Report' || name === 'ModerationLog') return recs.filter(r => r.created_by_id === user.id);
    return recs;
  }

  // GET /entities/{name}/v2/list
  if (sub === 'v2/list' && req.method === 'GET') {
    let recs = scoped(entAll(name));
    if (!user) recs = recs.filter(r => name !== 'Transfer' || r.visibility === 'public' || r.created_by_id == null);
    const { out, total } = applyQuery(recs, params);
    const limit = Number(params.limit || 50);
    const cursor = Number(params.cursor || 0);
    const next = cursor + out.length < total ? String(cursor + out.length) : null;
    return sendJson(res, 200, { items: out.map(r => sanitizeForAnon(name, r, user)), next_cursor: next, total });
  }
  // GET /entities/{name}/count
  if (sub === 'count' && req.method === 'GET') {
    const { total } = applyQuery(scoped(entAll(name)), params);
    return sendJson(res, 200, { count: total });
  }
  // POST /entities/{name}/aggregate
  if (sub === 'aggregate' && req.method === 'POST') {
    const body = await readJson(req, 600 * 1024 * 1024);
    const recs = applyQuery(scoped(entAll(name)), { q: body.query ? JSON.stringify(body.query) : null }).out;
    const field = body.field || body.column;
    let value = 0;
    if (body.operation === 'count' || !field) value = recs.length;
    else if (body.operation === 'sum') value = recs.reduce((s, r) => s + (Number(r[field]) || 0), 0);
    else if (body.operation === 'avg') value = recs.length ? recs.reduce((s, r) => s + (Number(r[field]) || 0), 0) / recs.length : 0;
    else if (body.operation === 'min') value = Math.min(...recs.map(r => Number(r[field]) || 0));
    else if (body.operation === 'max') value = Math.max(...recs.map(r => Number(r[field]) || 0));
    return sendJson(res, 200, { value, count: recs.length });
  }
  // POST /entities/{name}/bulk (bulkCreate) / PUT bulk (bulkUpdate)
  if (sub === 'bulk' && req.method === 'POST') {
    if (!user) return sendErr(res, 401, 'Authentication required');
    const body = await readJson(req, 600 * 1024 * 1024);
    const items = Array.isArray(body) ? body : body.records || [];
    const out = [];
    for (const r of items) {
      const candidate = { ...r, id: r.id || rid(), created_by_id: user.role === 'admin' && r.created_by_id ? r.created_by_id : user.id };
      if (!canMutate(name, candidate, user)) return sendErr(res, 403, 'You cannot create or modify this record');
      out.push(entPut(name, candidate));
    }
    return sendJson(res, 200, out);
  }
  if (sub === 'bulk' && req.method === 'PUT') {
    if (!user) return sendErr(res, 401, 'Authentication required');
    const body = await readJson(req, 600 * 1024 * 1024);
    const items = Array.isArray(body) ? body : body.records || [];
    const prepared = [];
    for (const r of items) {
      const existing = r && r.id ? entGet(name, r.id) : null;
      if (!existing) {
        const candidate = { ...r, id: r.id || rid(), created_by_id: user.role === 'admin' && r.created_by_id ? r.created_by_id : user.id };
        if (!canMutate(name, candidate, user)) return sendErr(res, 403, 'You cannot create or modify this record');
        prepared.push(candidate);
        continue;
      }
      if (!canMutate(name, existing, user)) return sendErr(res, 403, 'You cannot modify this record');
      const patch = { ...r, id: existing.id };
      if (user.role !== 'admin') delete patch.created_by_id;
      prepared.push({ ...existing, ...patch });
    }
    return sendJson(res, 200, prepared.map(rec => entPut(name, rec)));
  }
  // PATCH /entities/{name}/update-many
  if (sub === 'update-many' && req.method === 'PATCH') {
    if (!user) return sendErr(res, 401, 'Authentication required');
    const body = await readJson(req, 600 * 1024 * 1024);
    const recs = applyQuery(entAll(name), { q: body.query ? JSON.stringify(body.query) : null }).out;
    const data = { ...(body.data || {}) };
    delete data.id;
    if (user.role !== 'admin') delete data.created_by_id;
    const allowed = recs.filter(r => canMutate(name, r, user));
    if (recs.length && !allowed.length) return sendErr(res, 403, 'You cannot modify these records');
    allowed.forEach(r => entPut(name, { ...r, ...data, id: r.id }));
    return sendJson(res, 200, { updated: allowed.length });
  }
  // POST /entities/{name}/upsert
  if (sub === 'upsert' && req.method === 'POST') {
    if (!user) return sendErr(res, 401, 'Authentication required');
    const body = await readJson(req, 600 * 1024 * 1024);
    const recs = body.records || [];
    const key = body.key || 'id';
    const prepared = [];
    for (const r of recs) {
      const found = entAll(name).find(x => x[key] === r[key]);
      if (found) {
        if (!canMutate(name, found, user)) return sendErr(res, 403, 'You cannot modify this record');
        const patch = { ...(found || {}), ...r, id: found.id };
        if (user.role !== 'admin') delete patch.created_by_id;
        prepared.push(patch);
      } else {
        const candidate = { ...r, id: r.id || rid(), created_by_id: user.role === 'admin' && r.created_by_id ? r.created_by_id : user.id };
        if (!canMutate(name, candidate, user)) return sendErr(res, 403, 'You cannot create this record');
        prepared.push(candidate);
      }
    }
    return sendJson(res, 200, prepared.map(rec => entPut(name, rec)));
  }
  // GET /entities/{name}/me  (User)
  if (sub === 'me' && req.method === 'GET') {
    if (!user) return sendErr(res, 401, 'Authentication required to view users');
    const row = q.userById.get(user.id);
    return sendJson(res, 200, publicUser(row));
  }
  // GET/POST /entities/{name}
  if (!sub) {
    if (req.method === 'GET') {
      let recs = scoped(entAll(name));
      if (!user && name === 'Transfer') recs = recs.filter(r => r.visibility === 'public');
      const { out } = applyQuery(recs, params);
      return sendJson(res, 200, out.map(r => sanitizeForAnon(name, r, user)));
    }
    if (req.method === 'POST') {
      if (!user) return sendErr(res, 401, 'Authentication required to create records');
      const body = await readJson(req, 600 * 1024 * 1024);
      // Unicité des relations sociales : un seul like / follow / favori par membre.
      if (name === 'Follow' || name === 'TransferLike') {
        const key = name === 'Follow' ? 'following_id' : 'transfer_id';
        const ex = entAll(name).find(r => r.created_by_id === user.id && r[key] === body[key]);
        if (ex) return sendJson(res, 200, ex);
      }
      if (name === 'Follow') { body.follower_name = body.follower_name || displayNameOf(user); }
      if (name === 'Report') {
        // Un seul signalement ouvert par membre et par cible.
        const dup = entAll('Report').find(r => r.created_by_id === user.id && r.target_type === body.target_type && r.target_id === body.target_id && r.status === 'open');
        if (dup) return sendJson(res, 200, dup);
        body.status = 'open';
      }
      const candidate = { ...body, id: body.id || rid(), created_by_id: user.role === 'admin' && body.created_by_id ? body.created_by_id : user.id };
      if (!canMutate(name, candidate, user)) return sendErr(res, 403, 'You cannot create this record');
      const rec = entPut(name, candidate);
      if (name === 'Report') {
        for (const row of q.allUsers.all()) {
          const u = JSON.parse(row.data);
          if (u.role === 'admin' && !u.suspended) {
            notify(row.id, { type: 'report', icon: 'alert', href: '/moderation', text: `Nouveau signalement (${rec.target_type || 'contenu'}) : ${rec.reason || 'à examiner'}` }, user.id);
          }
        }
      }
      // Notifications sociales pour le propriétaire du contenu concerné.
      if (name === 'Comment') {
        const t = entGet('Transfer', rec.transfer_id);
        if (t) notify(t.owner_id, { type: 'comment', icon: 'message', href: t.code ? '/t/' + encodeURIComponent(t.code) : '/community', text: `${displayNameOf(user)} a commenté « ${t.title || t.code} »` }, user.id);
      } else if (name === 'Follow') {
        notify(rec.following_id, { type: 'follow', icon: 'userPlus', href: '/u/' + user.id, text: `${displayNameOf(user)} a commencé à vous suivre` }, user.id);
      } else if (name === 'TransferLike') {
        const t = entGet('Transfer', rec.transfer_id);
        if (t) notify(t.owner_id, { type: 'like', icon: 'heart', href: t.code ? '/t/' + encodeURIComponent(t.code) : '/community', text: `${displayNameOf(user)} a aimé « ${t.title || t.code} »` }, user.id);
      } else if (name === 'Favorite') {
        const t = entGet('Transfer', rec.transfer_id);
        if (t) notify(t.owner_id, { type: 'favorite', icon: 'bookmark', href: t.code ? '/t/' + encodeURIComponent(t.code) : '/community', text: `${displayNameOf(user)} a enregistré « ${t.title || t.code} »` }, user.id);
      }
      return sendJson(res, 201, rec);
    }
    if (req.method === 'DELETE') { // deleteMany
      if (!user) return sendErr(res, 401, 'Authentication required');
      const body = await readJson(req, 600 * 1024 * 1024);
      const ids = Array.isArray(body) ? body : body.ids || [];
      for (const id of ids) {
        const rec = entGet(name, id);
        if (!rec) continue;
        if (!canMutate(name, rec, user)) return sendErr(res, 403, 'You cannot delete this record');
      }
      let deleted = 0;
      ids.forEach(id => { if (entGet(name, id)) { entDel(name, id); deleted++; } });
      return sendJson(res, 200, { deleted });
    }
  }
  // GET/PUT/DELETE /entities/{name}/{id}
  if (sub) {
    const rec = entGet(name, sub);
    if (!rec) return sendErr(res, 404, `${name} record not found`, { code: 'not_found' });
    if (scoped([rec]).length === 0) return sendErr(res, 403, 'You cannot view this record');
    if (req.method === 'GET') return sendJson(res, 200, sanitizeForAnon(name, rec, user));
    if (req.method === 'PUT') {
      if (!user) return sendErr(res, 401, 'Authentication required');
      if (!canMutate(name, rec, user)) return sendErr(res, 403, 'You cannot modify this record');
      const body = await readJson(req, 600 * 1024 * 1024);
      const patch = { ...body, id: rec.id };
      if (user.role !== 'admin') delete patch.created_by_id;
      return sendJson(res, 200, entPut(name, { ...rec, ...patch }));
    }
    if (req.method === 'DELETE') {
      if (!user) return sendErr(res, 401, 'Authentication required');
      if (!canMutate(name, rec, user)) return sendErr(res, 403, 'You cannot delete this record');
      entDel(name, sub);
      return sendJson(res, 200, { deleted: true, id: sub });
    }
  }
  send(res, 404, 'Not found');
}

// ---------------------------------------------------------------------------
// Auth — /api/apps/{appId}/auth/*  et  /api/apps/auth/logout
// ---------------------------------------------------------------------------
async function handleAuth(req, res, appId, action, params) {
  const body = req.method === 'POST' ? await readJson(req, 600 * 1024 * 1024) : {};
  switch (action) {
    case 'register': {
      const ip = clientIp(req);
      const rl = hitRateLimit('register:' + ip, 20, 10 * 60 * 1000);
      if (!rl.ok) { res.setHeader('Retry-After', String(rl.retry)); return sendErr(res, 429, 'Trop de tentatives d’inscription. Réessayez plus tard.'); }
      const email = validEmail(body.email);
      const password = typeof body.password === 'string' ? body.password : '';
      const fullName = typeof body.full_name === 'string' ? body.full_name.trim().slice(0, 80) : '';
      if (!email || !password) return sendErr(res, 400, 'Email and password are required');
      if (!email) return sendErr(res, 400, 'Adresse e-mail invalide');
      if (password.length < 8) return sendErr(res, 400, 'Le mot de passe doit contenir au moins 8 caractères');
      if (password.length > 200) return sendErr(res, 400, 'Mot de passe trop long');
      if (social.setting('registration_open', '1') === '0') return sendErr(res, 403, 'Les inscriptions sont temporairement fermées');
      if (q.userByEmail.get(email)) return sendErr(res, 409, 'An account already exists for this email');
      const id = rid();
      // Le premier compte réel (hors invité) devient administrateur s'il n'existe
      // encore aucun admin (panneau admin + modération).
      const hasAdmin = q.allUsers.all().some(r => { try { return JSON.parse(r.data).role === 'admin'; } catch { return false; } });
      const role = hasAdmin ? 'user' : 'admin';
      const data = { full_name: fullName, display_name: fullName || email.split('@')[0], role };
      q.putUser.run(id, email, hashPassword(password), JSON.stringify(data), 1);
      // Inscription par mot de passe : compte actif immédiatement, session ouverte.
      const user = publicUser(q.userById.get(id));
      const token = issueToken(id); social.trackSession(id, token, req);
      return sendJson(res, 200, { success: true, otp_required: false, password_breached: false, access_token: token, user });
    }
    case 'login': {
      const email = validEmail(body.email);
      const password = typeof body.password === 'string' ? body.password : '';
      const ip = clientIp(req);
      const rlEmail = hitRateLimit('login:' + ip + ':' + (email || 'invalid'), 12, 5 * 60 * 1000);
      const rlIp = hitRateLimit('login-ip:' + ip, 80, 5 * 60 * 1000);
      if (!rlEmail.ok || !rlIp.ok) {
        const retry = Math.max(rlEmail.retry, rlIp.retry);
        res.setHeader('Retry-After', String(retry));
        return sendErr(res, 429, 'Trop de tentatives de connexion. Réessayez dans quelques minutes.');
      }
      if (!email || !password) return sendErr(res, 400, 'Email and password are required');
      const row = q.userByEmail.get(email);
      if (!row || !checkPassword(password, row.password_hash))
        return sendErr(res, 401, 'Invalid email or password');
      if (JSON.parse(row.data).suspended) return sendErr(res, 403, 'This account has been suspended');
      q.putUser.run(row.id, row.email, row.password_hash, row.data, 1);
      const token = issueToken(row.id); social.trackSession(row.id, token, req);
      return sendJson(res, 200, { access_token: token, user: publicUser(row) });
    }
    case 'change-password': {
      const user = authUser(req);
      if (!user) return sendErr(res, 401, 'Authentication required');
      const row = q.userById.get(user.id);
      const { current_password, new_password } = body;
      if (typeof new_password !== 'string' || new_password.length < 8) return sendErr(res, 400, 'Le nouveau mot de passe doit contenir au moins 8 caractères');
      if (new_password.length > 200) return sendErr(res, 400, 'Mot de passe trop long');
      if (!checkPassword(current_password, row.password_hash)) return sendErr(res, 400, 'Current password is incorrect');
      q.putUser.run(row.id, row.email, hashPassword(new_password), row.data, 1);
      return sendJson(res, 200, { success: true });
    }
    default:
      return send(res, 404, 'Not found');
  }
}

// ---------------------------------------------------------------------------
// Uploads — Core/UploadPrivateFile + fichiers servis
// ---------------------------------------------------------------------------
async function handleUpload(req, res) {
  const buf = await readBody(req, MAX_UPLOAD_BYTES);
  const ct = req.headers['content-type'] || '';
  let name = 'file', mime = 'application/octet-stream', data = buf;
  if (ct.includes('multipart/form-data')) {
    const boundary = ct.split('boundary=')[1];
    const parts = buf.toString('binary').split('--' + boundary);
    for (const part of parts) {
      const m = /name="file"(?:; filename="([^"]*)")?/.exec(part);
      if (m) {
        name = m[1] ? Buffer.from(m[1], 'binary').toString('utf8') : 'file';
        const ctM = /content-type:\s*([^\r\n]+)/i.exec(part);
        if (ctM) mime = ctM[1].trim();
        const start = part.indexOf('\r\n\r\n');
        let body = part.slice(start + 4);
        if (body.endsWith('\r\n')) body = body.slice(0, -2);
        if (body.endsWith('--')) body = body.slice(0, -2);
        data = Buffer.from(body, 'binary');
      }
    }
  }
  const id = rid();
  const filePath = path.join(UPLOAD_DIR, id + '_' + name.replace(/[^\w.\-]+/g, '_').slice(-80));
  fs.writeFileSync(filePath, data);
  q.putUpload.run(id, filePath, name, data.length, mime);
  sendJson(res, 200, { file_uri: `local://${id}`, file_id: id, name, size: data.length });
}

// catégorie de fichier (comme file-utils du front)
function fileCategory(name = '', mime = '') {
  const ext = (name.split('.').pop() || '').toLowerCase();
  if (mime.startsWith('image/') || ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'avif', 'bmp', 'ico'].includes(ext)) return 'image';
  if (mime.startsWith('video/') || ['mp4', 'mov', 'webm', 'mkv', 'avi'].includes(ext)) return 'video';
  if (mime.startsWith('audio/') || ['mp3', 'wav', 'ogg', 'flac', 'm4a'].includes(ext)) return 'audio';
  if (mime === 'application/pdf' || ext === 'pdf') return 'pdf';
  if (['zip', 'rar', '7z', 'tar', 'gz', 'bz2'].includes(ext)) return 'archive';
  if (['doc', 'docx', 'txt', 'md', 'rtf', 'odt'].includes(ext)) return 'document';
  if (['xls', 'xlsx', 'csv', 'ods'].includes(ext)) return 'spreadsheet';
  if (['ppt', 'pptx', 'odp'].includes(ext)) return 'presentation';
  return 'other';
}

function transferDto(t, { withPasswordOk = false } = {}) {
  const { password, ...rest } = t;
  return { ...rest, has_password: !!t.password };
}
function transferFiles(tid) {
  return entAll('SharedFile').filter(f => f.transfer_id === tid)
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map(f => ({ id: f.id, name: f.name, size: f.size, mime: f.mime, category: f.category || fileCategory(f.name, f.mime), storage: f.storage || 'local', download_count: f.download_count || 0, external_url: f.external_url }));
}
function checkTransferAccess(t, password) {
  if (!t) return 'not_found';
  if (t.status === 'blocked' || t.status === 'deleted') return 'not_found';
  if (t.expires_at && new Date(t.expires_at) < new Date()) return 'expired';
  if (t.download_limit && (t.download_count || 0) >= t.download_limit) return 'limit_reached';
  if (t.password) {
    if (!password) return 'locked';
    if (password !== t.password) return 'wrong_password';
  }
  return 'ok';
}
function findTransferByCode(c) {
  return entAll('Transfer').find(t => t.code === c);
}
function recordDownload(t, file, req) {
  entPut('DownloadEvent', {
    transfer_id: t.id, file_id: file?.id || null, owner_id: t.owner_id || null,
    transfer_code: t.code, file_name: file?.name || null,
    created_by_id: t.owner_id || 'anonymous',
  });
  entPut('Transfer', { ...t, download_count: (t.download_count || 0) + 1 });
  if (file) entPut('SharedFile', { ...file, download_count: (file.download_count || 0) + 1 });
  const actor = req ? authUser(req) : null;
  notify(t.owner_id, { type: 'download', icon: 'download', href: '/transfers', text: `Téléchargement de ${file?.name || 'un fichier'} — ${t.title || t.code}` }, actor?.id);
}

// --- décodeur seroval (format TanStack Start) --------------------------------
// Le client envoie les arguments des server functions sérialisés :
// {"t":{...},"f":flags,"m":[]} — on décode le nœud .t en valeurs JS.
const SEROVAL_CONST = { 0: null, 1: undefined, 2: true, 3: false, 4: -0, 5: Infinity, 6: -Infinity, 7: NaN };
function serovalDecode(node, refs = new Map()) {
  if (node === null || typeof node !== 'object' || node.t === undefined) return node;
  switch (node.t) {
    case 0: return Number(node.s);
    case 1: return String(node.s);
    case 2: return SEROVAL_CONST[node.s];
    case 3: return Number(node.s); // bigint → number
    case 4: return refs.get(node.i); // référence
    case 5: { const d = new Date(node.s); if (node.i !== undefined) refs.set(node.i, d); return d; }
    case 6: { const r = new RegExp(node.c, node.m || ''); if (node.i !== undefined) refs.set(node.i, r); return r; }
    case 7: { const s = new Set(); if (node.i !== undefined) refs.set(node.i, s); for (const it of node.a || []) s.add(serovalDecode(it, refs)); return s; }
    case 8: { const m = new Map(); if (node.i !== undefined) refs.set(node.i, m); const e = node.e || node.a || []; for (const p of e) { const [k, v] = Array.isArray(p) ? p : [p.k, p.v]; m.set(serovalDecode(k, refs), serovalDecode(v, refs)); } return m; }
    case 9: { const a = []; if (node.i !== undefined) refs.set(node.i, a); (node.a || []).forEach((it, i) => { if (it) a[i] = serovalDecode(it, refs); }); return a; }
    case 10: case 11: {
      const o = {}; if (node.i !== undefined) refs.set(node.i, o);
      const k = node.p?.k || [], v = node.p?.v || [];
      k.forEach((key, i) => { o[key] = serovalDecode(v[i], refs); });
      return o;
    }
    case 35: { const a = []; if (node.i !== undefined) refs.set(node.i, a); (node.a || []).forEach((it, i) => { if (it) a[i] = serovalDecode(it, refs); }); return a; }
    default: return undefined; // types avancés (promesses, streams…) non supportés
  }
}
function serovalDecodeBody(body) {
  // corps TanStack : {t: nœud, f: flags, m: meta} — ou JSON brut {data:...}
  if (body && typeof body === 'object' && body.t !== undefined && body.f !== undefined) {
    return serovalDecode(body.t) || {};
  }
  return body || {};
}

// ---------------------------------------------------------------------------
// Fonctions serveur (/_serverFn/{hash}) — noms déduits du bundle client
// ---------------------------------------------------------------------------
const SERVER_FNS = {
  // createTransfer — CreateTransferPanel + page d'accueil
  '2093d8d7c010cfa91d29c0be6a8567e7c4dff0542468a6efaf0be6bfa3b61378': {
    method: 'POST', auth: true,
    fn(d, user) {
      const cfg = entAll('PlatformConfig')[0] || {};
      const files = Array.isArray(d.files) ? d.files : [];
      if (!files.length) throw Object.assign(new Error('Add at least one file'), { status: 400 });
      const maxMb = Number(cfg.max_file_size_mb || 102400);
      const totalSize = files.reduce((s, f) => s + (Number(f.size) || 0), 0);
      if (totalSize > maxMb * 1024 * 1024) throw Object.assign(new Error(`Files exceed the ${maxMb} MB limit`), { status: 400 });
      const t = entPut('Transfer', {
        code: code(10), title: d.title || files[0].name, description: d.description || '',
        visibility: d.visibility === 'public' ? 'public' : 'private',
        password: d.password || null, has_password: !!d.password,
        expires_at: d.expires_at || null,
        download_limit: Number(d.download_limit) || 0,
        file_count: files.length, total_size: totalSize,
        download_count: 0, view_count: 0, status: 'active', source_platform: null,
        owner_id: user.id, owner_name: user.display_name || user.full_name || user.email,
        created_by_id: user.id,
      });
      files.forEach((f, i) => entPut('SharedFile', {
        transfer_id: t.id, owner_id: user.id, name: f.name, size: f.size || 0,
        mime: f.mime || 'application/octet-stream', file_uri: f.file_uri || null,
        category: fileCategory(f.name, f.mime), position: i, download_count: 0,
        storage: 'local', created_by_id: user.id,
      }));
      notifyFollowers(user, t);
      return t;
    },
  },
  // getTransferByCode — page /t/{code}
  '819540823b4bf88756edfb2ec12022c2c27de3bd89ca7b9f5beb8c1f21d8e505': {
    method: 'POST', auth: false,
    fn(d) {
      const t = findTransferByCode(d.code);
      const status = checkTransferAccess(t, d.password || null);
      if (status === 'ok') {
        entPut('Transfer', { ...t, view_count: (t.view_count || 0) + 1 });
        return { status, transfer: transferDto(t), files: transferFiles(t.id) };
      }
      return { status, transfer: t ? transferDto(t) : null, files: [] };
    },
  },
  // previewFile — aperçu d'un fichier
  '255be8fddb84064b34212f388c6768335df048eba4a5ce2e4de90e27223f4049': {
    method: 'POST', auth: false,
    fn(d) {
      const t = findTransferByCode(d.code);
      if (checkTransferAccess(t, d.password || null) !== 'ok') return { status: 'error' };
      const f = entAll('SharedFile').find(x => x.id === d.file_id && x.transfer_id === t.id);
      if (!f || f.storage === 'external') return { status: 'error' };
      const cat = f.category || fileCategory(f.name, f.mime);
      if (!['image', 'video', 'audio', 'pdf', 'document'].includes(cat)) return { status: 'error' };
      const url = `/api/download?code=${encodeURIComponent(t.code)}&file=${encodeURIComponent(f.id)}${d.password ? `&p=${encodeURIComponent(d.password)}` : ''}&inline=1`;
      return { status: 'ok', url, name: f.name, mime: f.mime, category: cat, size: f.size };
    },
  },
  // updateTransfer — page détail transfert + admin
  '85dd5bd8165af3d2ac9b62c92af4a5017ead4a73889e89a79be9f892d2e87b05': {
    method: 'POST', auth: true,
    fn(d, user) {
      const t = entGet('Transfer', d.id);
      if (!t) throw Object.assign(new Error('Transfer not found'), { status: 404 });
      if (t.created_by_id !== user.id && t.owner_id !== user.id && user.role !== 'admin')
        throw Object.assign(new Error('You cannot modify this transfer'), { status: 403 });
      const patch = {};
      for (const k of ['title', 'description', 'visibility', 'expires_at', 'download_limit', 'status']) {
        if (d[k] !== undefined) patch[k] = d[k];
      }
      if (d.password !== undefined) {
        patch.password = d.password || null;
        patch.has_password = !!d.password;
      }
      const updated = entPut('Transfer', { ...t, ...patch });
      if (t.visibility !== 'public' && updated.visibility === 'public') notifyFollowers(user, updated);
      return { status: 'ok', transfer: transferDto(updated) };
    },
  },
  // deleteTransfer
  '6a4b334728331febcc4e677dd337f16992b2c3f85fd27d47f753fc5c4b5f6026': {
    method: 'POST', auth: true,
    fn(d, user) {
      const t = entGet('Transfer', d.id);
      if (!t) return { status: 'not_found' };
      if (t.created_by_id !== user.id && t.owner_id !== user.id && user.role !== 'admin')
        throw Object.assign(new Error('You cannot delete this transfer'), { status: 403 });
      entAll('SharedFile').filter(f => f.transfer_id === t.id).forEach(f => entDel('SharedFile', f.id));
      for (const related of ['Favorite', 'TransferLike', 'Comment']) {
        entAll(related).filter(r => r.transfer_id === t.id).forEach(r => entDel(related, r.id));
      }
      entDel('Transfer', t.id);
      return { status: 'ok' };
    },
  },
  // analyzeImportUrl — page /import (sans compte)
  '3dedd8f4ab6bfe519733d4dc711e787001341e25aa1c7f27b883a565b5d687b8': {
    method: 'POST', auth: false,
    fn(d) {
      const url = String(d.url || '').trim();
      const hosts = [
        [/swisstransfer\.com/i, 'swisstransfer'], [/mediafire\.com/i, 'mediafire'],
        [/pixeldrain\.com/i, 'pixeldrain'], [/wetransfer\.com|we\.tl/i, 'wetransfer'],
        [/transfernow\.net/i, 'transfernow'], [/wormhole\.app/i, 'wormhole'],
        [/biteblob\.com|biteblob/i, 'biteblob'],
      ];
      const p = hosts.find(([re]) => re.test(url));
      if (!url || !/^https?:\/\//i.test(url)) return { ok: false, message: 'Enter a valid link first.' };
      if (!p) return { ok: false, message: 'This link is not from a supported service.' };
      const name = decodeURIComponent(url.split('/').filter(Boolean).pop() || '').replace(/\.(html?|php)$/i, '') || null;
      return { ok: true, platform: p[1], name, can_retrieve: true, message: `Link recognized as ${p[1]}.` };
    },
  },
  // importTransfer — page /import (compte requis)
  '822e036d22cb1f1429abe56d1adad369d6ca5ee44956c5278ed7ebb2c9f23b14': {
    method: 'POST', auth: true,
    fn(d, user) {
      const url = String(d.url || '').trim();
      const hosts = { 'swisstransfer.com': 'swisstransfer', 'mediafire.com': 'mediafire', 'pixeldrain.com': 'pixeldrain', 'wetransfer.com': 'wetransfer', 'we.tl': 'wetransfer', 'transfernow.net': 'transfernow', 'wormhole.app': 'wormhole', 'biteblob': 'biteblob' };
      const platform = Object.entries(hosts).find(([h]) => url.toLowerCase().includes(h))?.[1] || 'external';
      const title = d.title || decodeURIComponent(url.split('/').filter(Boolean).pop() || 'Imported transfer').slice(0, 120);
      const t = entPut('Transfer', {
        code: code(10), title, description: `Imported from ${url}`,
        visibility: d.visibility === 'public' ? 'public' : 'private',
        password: d.password || null, has_password: !!d.password,
        expires_at: d.expires_at || null, download_limit: 0,
        file_count: 1, total_size: 0, download_count: 0, view_count: 0,
        status: 'active', source_platform: platform, source_url: url,
        owner_id: user.id, owner_name: user.display_name || user.full_name || user.email,
        created_by_id: user.id,
      });
      entPut('SharedFile', {
        transfer_id: t.id, owner_id: user.id, name: title, size: 0,
        mime: 'application/octet-stream', external_url: url, storage: 'external',
        category: 'other', position: 0, download_count: 0, created_by_id: user.id,
      });
      entPut('ImportHistory', {
        owner_id: user.id, url, platform, status: 'saved', transfer_id: t.id,
        transfer_code: t.code, title, created_by_id: user.id,
      });
      return { status: 'saved', code: t.code, transfer: transferDto(t), message: 'Link saved to your dashboard.' };
    },
  },
  // getPlatformStats — page d'accueil
  '5cc320a575a25a25705453dec1bbeb46f31dbe9124963a910bfd7cbaa2aa61b5': {
    method: 'GET', auth: false,
    fn() {
      const transfers = entAll('Transfer');
      const files = entAll('SharedFile');
      const downloads = entAll('DownloadEvent');
      return {
        transfers: transfers.length,
        files: files.length,
        downloads: downloads.length || transfers.reduce((s, t) => s + (t.download_count || 0), 0),
        bytes: files.reduce((s, f) => s + (Number(f.size) || 0), 0),
      };
    },
  },
  // getPublicSite — loader /s/{siteId}
  'ccfde4869adae722ccd4e30bab3226b4ce95cc2b9cca23808a1466fc849b91da': {
    method: 'GET', auth: false,
    fn(d) {
      const s = entGet('AiSite', d.site_id);
      if (!s || !s.published) return null;
      return { id: s.id, title: s.title || 'LinkDrop site', html: s.html || '' };
    },
  },
  // generateSite — studio
  '515ee91914eff3deed027b10d264f08a3bfc60a411b8ed4dbd3af401d34afd05': {
    method: 'POST', auth: true,
    fn(d, user) {
      const prompt = String(d.prompt || 'Untitled site').slice(0, 2000);
      const projectType = d.project_type || 'web';
      const title = deriveSiteTitle(prompt, projectType);
      const html = generateSiteHtml(title, prompt, projectType, d.target_platform);
      const credit = entGet('AiCredit', user.id) || { credits: 1000000, reset_at: Date.now() + 3600e3 };
      if (credit.reset_at <= Date.now()) { credit.credits = 1000000; credit.reset_at = Date.now() + 3600e3; }
      if (credit.credits < 10000) return { status: 'no_credits' };
      credit.credits -= 10000;
      entPut('AiCredit', { ...credit, id: user.id, owner_id: user.id });
      const site = entPut('AiSite', {
        title, prompt, project_type: projectType,
        target_platform: d.target_platform || 'web', html, published: false,
        files: [{ path: 'index.html', content: html }],
        build_status: 'ready', build_step: 'Projet généré', version: 1,
        activity_log: [
          { label: 'Brief analysé', detail: prompt.slice(0, 160), status: 'done', timestamp: now() },
          { label: 'Design & contenu générés', detail: `Template ${projectType} responsive, ${html.length} caractères`, status: 'done', timestamp: now() },
        ],
        thread_id: rid(12), owner_id: user.id, created_by_id: user.id,
      });
      return { site, status: 'ok' };
    },
  },
  // siteChat — itération réelle sur le HTML du site (moteur d'éditions local)
  '039f6eeefaab5e19df296b8d2b61e11278d276e3228d8d048394a792d489ab2c': {
    method: 'POST', auth: true,
    fn(d) {
      const site = entGet('AiSite', d.site_id);
      if (!site) throw Object.assign(new Error('Site not found'), { status: 404 });
      const msgs = Array.isArray(d.messages) ? d.messages : [];
      // Prend le dernier message UTILISATEUR (un indicateur de chargement
      // assistant peut parfois être présent en dernière position côté client).
      const userMsgs = msgs.filter(m => (m.role === 'user' || m.sender === 'user') && String(m.content || m.text || '').trim());
      const last = userMsgs[userMsgs.length - 1] || msgs.slice(-1)[0];
      const note = String(last?.content || last?.text || '').trim();
      if (!note || note === '…') return { site, reply: 'Dis-moi ce que je dois modifier 🙂' };
      const result = applyAiEdit(site.html || '', note, site);
      const log = Array.isArray(site.activity_log) ? site.activity_log : [];
      log.push({ label: 'Modification IA', detail: note.slice(0, 200), status: 'done', timestamp: now() });
      const updated = entPut('AiSite', {
        ...site, html: result.html, version: (site.version || 1) + 1,
        build_status: 'ready', build_step: 'Projet à jour',
        activity_log: log.slice(-40),
        files: [{ path: 'index.html', content: result.html }],
      });
      return { site: updated, reply: result.reply };
    },
  },
  // setSitePublished — hosting + studio
  '68efcbb80eb82fb4996346ead1dd8bf8493ccdc32cfd56d51b22316efa8b74b1': {
    method: 'POST', auth: true,
    fn(d) {
      const site = entGet('AiSite', d.site_id);
      if (!site) return { status: 'not_found' };
      return { status: 'ok', site: entPut('AiSite', { ...site, published: !!d.published }) };
    },
  },
  // getAiCredits — studio (carte Credits : {credits,max,cost}, recharge 1M/h)
  '9af370c4f36af1250e13b2ad8474b012f4a3862d5b8d64b9185b1a5e26a5c6b7': {
    method: 'POST', auth: true,
    fn(d, user) {
      const row = entGet('AiCredit', user.id) || { credits: 1000000, reset_at: Date.now() + 3600e3 };
      if (row.reset_at <= Date.now()) { row.credits = 1000000; row.reset_at = Date.now() + 3600e3; }
      entPut('AiCredit', { ...row, id: user.id, owner_id: user.id });
      return { credits: row.credits, max: 1000000, cost: 10000 };
    },
  },
  // assistantChat — widget assistant (passerelle IA réelle si configurée)
  'a6a378b67df3177d96f618c09befb1f6130618816719d2b1b2361611c3785f3e': {
    method: 'POST', auth: false,
    async fn(d, user, req) {
      const msgs = [];
      for (const m of Array.isArray(d.messages) ? d.messages.slice(-15) : []) {
        if (!m || (m.role !== 'user' && m.role !== 'assistant')) continue;
        const content = String(m.content || m.text || '').trim().slice(0, 4000);
        if (content) msgs.push({ role: m.role, content });
      }
      const lastText = String(d.message || msgs.slice(-1)[0]?.content || '').trim();
      if (!lastText && !msgs.length) { const e = new Error('Message requis'); e.status = 400; throw e; }
      const cfg = ai.getConfig();
      if (!cfg.configured) {
        const e = new Error("Le service IA n'est pas configuré. Ajoutez OPENROUTER_API_KEY dans les variables d'environnement du serveur.");
        e.status = 503; throw e;
      }
      const ip = clientIp(req || { headers: {} });
      const rl = hitRateLimit('minichat:' + ip, 20, 60 * 1000);
      if (!rl.ok) { const e = new Error('Trop de messages. Réessayez dans quelques secondes.'); e.status = 429; throw e; }
      try {
        const r = await ai.complete([{ role: 'system', content: ai.SYSTEM_PROMPT }, ...msgs.slice(-14)], { temperature: 0.6, maxTokens: 700 });
        return { reply: r.content, message: r.content, provider: 'api', ai_provider: r.provider, model: r.model, threadId: d.threadId || rid(12) };
      } catch (e) {
        const err = new Error(e.message || 'Erreur du service IA'); err.status = e.status || 502; throw err;
      }
    },
  },
  // submitSuggestion — SiteSuggestions
  '8591d70821f901c30d70d03fe550b4f4ffe294ff7fad70fb52b2e9a67323ceac': {
    method: 'POST', auth: true,
    fn(d, user) {
      const s = entPut('Suggestion', {
        title: String(d.title || '').slice(0, 200), description: String(d.description || '').slice(0, 2000),
        status: 'pending', owner_id: user.id, created_by_id: user.id,
      });
      return { status: 'ok', suggestion: s };
    },
  },
  // updateSuggestion — SiteSuggestions (admin)
  'd48e5f128869e91794bfc7dd9c5ac64fb25d5a5caf220d88a50a301d64aadd77': {
    method: 'POST', auth: true,
    fn(d) {
      const s = entGet('Suggestion', d.id);
      if (!s) return { status: 'not_found' };
      const patch = {};
      if (d.status) patch.status = d.status;
      if (d.approved_project_id) patch.approved_project_id = d.approved_project_id;
      return { status: 'ok', suggestion: entPut('Suggestion', { ...s, ...patch }) };
    },
  },
  // listSuggestions — SiteSuggestions
  'ade685e52a6195805cd9a88353d9343884efc842f8a38ee4726db03b69a8b2ff': {
    method: 'POST', auth: true,
    fn() {
      return entAll('Suggestion').sort((a, b) => String(b.created_date).localeCompare(String(a.created_date)));
    },
  },
  // generateMedia — page /media
  '2606db49b679cde0f881c6f8914fee306cbe8850bd0e26853aeb2a34cc002e87': {
    method: 'POST', auth: true,
    fn(d, user) {
      const prompt = String(d.prompt || 'media').slice(0, 500);
      const type = d.media_type === 'video' ? 'video' : 'image';
      const ratio = d.aspect_ratio || '1:1';
      const [w, h] = ({ '1:1': [800, 800], '16:9': [960, 540], '9:16': [540, 960], '4:3': [800, 600] })[ratio] || [800, 800];
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b5bd6"/><stop offset="1" stop-color="#2dd4bf"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/><text x="50%" y="46%" fill="rgba(255,255,255,.9)" font-family="sans-serif" font-size="${Math.round(w / 26)}" text-anchor="middle" font-weight="700">${prompt.replace(/[<>&]/g, '').slice(0, 60)}</text><text x="50%" y="56%" fill="rgba(255,255,255,.6)" font-family="sans-serif" font-size="${Math.round(w / 44)}" text-anchor="middle">Generated locally — ${type} ${ratio}</text></svg>`;
      const id = rid();
      const filePath = path.join(UPLOAD_DIR, 'media_' + id + '.svg');
      fs.writeFileSync(filePath, svg);
      const item = entPut('MediaItem', {
        media_type: 'image', prompt, aspect_ratio: ratio, duration: d.duration || null,
        url: `/api/media/${id}.svg`, status: 'done',
        owner_id: user.id, created_by_id: user.id,
      });
      q.putUpload.run('media_' + id, filePath, `media_${id}.svg`, svg.length, 'image/svg+xml');
      return { status: 'ok', media: item, item };
    },
  },
  // listMedia — page /media
  '2384cd0a630bf9b05ffc1a20f06ba2834e1580c9476a152bee8669e29ce03477': {
    method: 'GET', auth: true,
    fn(d, user) {
      return entAll('MediaItem').filter(m => m.owner_id === user.id)
        .sort((a, b) => String(b.created_date).localeCompare(String(a.created_date)));
    },
  },
};

// generateSiteHtml / applyAiEdit / deriveSiteTitle → ./ai-engine.js

// ---------------------------------------------------------------------------
// Chat — actor SiteChat (WebSocket brut, protocole partysocket)
// ---------------------------------------------------------------------------
const WS_MAGIC = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const chatRooms = new Map(); // room -> Set<ws>
function roomHistory(room) {
  return q.lastChat.all(room, 100).reverse().map(m => ({ id: m.id, name: m.name, text: m.text, at: m.at }));
}
function roomBroadcast(room, msg, except) {
  const set = chatRooms.get(room) || new Set();
  const data = JSON.stringify(msg);
  for (const ws of set) if (ws !== except && ws.readyState === 1) ws.sendFrame(data);
}
function presenceCount(room) { return (chatRooms.get(room) || new Set()).size; }

// WebSocket minimal (RFC6455, frames texte uniquement)
class WsConn {
  constructor(socket) { this.socket = socket; this.readyState = 1; this.buf = Buffer.alloc(0); socket.on('data', d => this.onData(d)); socket.on('close', () => { this.readyState = 3; this.onclose && this.onclose(); }); socket.on('error', () => { this.readyState = 3; }); }
  onData(d) {
    this.buf = Buffer.concat([this.buf, d]);
    for (;;) {
      if (this.buf.length < 2) return;
      const fin = this.buf[0] & 0x80, op = this.buf[0] & 0x0f;
      let len = this.buf[1] & 0x7f, off = 2;
      const masked = this.buf[1] & 0x80;
      if (len === 126) { if (this.buf.length < 4) return; len = this.buf.readUInt16BE(2); off = 4; }
      else if (len === 127) { if (this.buf.length < 10) return; len = Number(this.buf.readBigUInt64BE(2)); off = 10; }
      const maskOff = off; if (masked) off += 4;
      if (this.buf.length < off + len) return;
      let payload = this.buf.slice(off, off + len);
      if (masked) { const mask = this.buf.slice(maskOff, maskOff + 4); payload = Buffer.from(payload.map((b, i) => b ^ mask[i % 4])); }
      this.buf = this.buf.slice(off + len);
      if (op === 8) { this.close(); return; }
      if (op === 9) { this.sendRaw(10, payload); continue; }
      if (op === 1 || (op === 0 && fin)) this.onmessage && this.onmessage(payload.toString('utf8'));
    }
  }
  sendRaw(op, payload) {
    const b = Buffer.isBuffer(payload) ? payload : Buffer.from(payload);
    let head;
    if (b.length < 126) { head = Buffer.from([0x80 | op, b.length]); }
    else if (b.length < 65536) { head = Buffer.alloc(4); head[0] = 0x80 | op; head[1] = 126; head.writeUInt16BE(b.length, 2); }
    else { head = Buffer.alloc(10); head[0] = 0x80 | op; head[1] = 127; head.writeBigUInt64BE(BigInt(b.length), 2); }
    try { this.socket.write(Buffer.concat([head, b])); } catch { }
  }
  sendFrame(text) { this.sendRaw(1, text); }
  close() { if (this.readyState !== 3) { this.readyState = 3; try { this.sendRaw(8, Buffer.alloc(0)); this.socket.end(); } catch { } this.onclose && this.onclose(); } }
}

function handleChatWs(req, socket, room, connId) {
  socket.write(
    'HTTP/1.1 101 Switching Protocols\r\n' +
    'Upgrade: websocket\r\n' +
    'Connection: Upgrade\r\n' +
    `Sec-WebSocket-Accept: ${crypto.createHash('sha1').update(req.headers['sec-websocket-key'] + WS_MAGIC).digest('base64')}\r\n\r\n`
  );
  const ws = new WsConn(socket);
  ws.name = `Guest-${(connId || '').slice(0, 4) || rid(4)}`;
  if (!chatRooms.has(room)) chatRooms.set(room, new Set());
  chatRooms.get(room).add(ws);
  ws.sendFrame(JSON.stringify({ type: 'history', messages: roomHistory(room) }));
  roomBroadcast(room, { type: 'presence', count: presenceCount(room) });
  ws.onmessage = text => {
    let msg; try { msg = JSON.parse(text); } catch { return; }
    if (msg.type === '__ping') return ws.sendFrame(JSON.stringify({ type: '__pong' }));
    if (msg.type === 'name' && typeof msg.name === 'string') ws.name = msg.name.slice(0, 40) || ws.name;
    if (msg.type === 'message' && typeof msg.text === 'string' && msg.text.trim()) {
      const m = { id: rid(8), name: ws.name, text: msg.text.slice(0, 600), at: now() };
      q.putChat.run(m.id, room, m.name, m.text, m.at);
      roomBroadcast(room, { type: 'message', message: m });
    }
  };
  ws.onclose = () => {
    chatRooms.get(room)?.delete(ws);
    roomBroadcast(room, { type: 'presence', count: presenceCount(room) });
  };
}

// ---------------------------------------------------------------------------
// Routeur principal
// ---------------------------------------------------------------------------
const PAGES = {
  '/': 'index.html', '/browse': 'pages/browse.html', '/import': 'pages/import.html',
  '/chat': 'pages/chat.html', '/login': 'pages/login.html', '/register': 'pages/register.html',
};
const AUTHED_SHELL = 'pages/dashboard.html'; // coquille générique des pages protégées
const AUTHED_ROUTES = ['/dashboard', '/transfers', '/files', '/favorites', '/imports',
  '/hosting', '/settings', '/assistant', '/admin', '/studio', '/media', '/suggestions'];

const server = http.createServer(async (req, res) => {
  try {
    // En-têtes de sécurité de base (sans casser la SPA ni les médias).
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    if (String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim() === 'https') {
      res.setHeader('Strict-Transport-Security', 'max-age=15552000; includeSubDomains');
    }
    // CORS permissif (le frontend et le backend sont servis par le même serveur,
    // mais l'API sociale peut être appelée depuis d'autres origines).
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
    res.setHeader('Access-Control-Max-Age', '86400');
    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      return res.end();
    }
    const u = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    req.parsedUrl = u;
    const p = decodeURIComponent(u.pathname);
    const params = Object.fromEntries(u.searchParams.entries());

    // --- API download -------------------------------------------------------
    if (p === '/api/download' && req.method === 'GET') {
      const t = findTransferByCode(params.code);
      const status = checkTransferAccess(t, params.p || null);
      if (status !== 'ok') return send(res, 403, `Cannot download: ${status}`);
      const f = entAll('SharedFile').find(x => x.id === params.file && x.transfer_id === t.id);
      if (!f) return send(res, 404, 'File not found');
      if (f.storage === 'external' || !f.file_uri) {
        if (!f.external_url) return send(res, 404, 'File not stored locally');
        // Téléchargement proxifié : le fichier est servi par LinkDrop, sans
        // redirection visible vers le site source.
        try {
          const upstream = await fetch(f.external_url, {
            headers: { 'user-agent': 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/124.0 Safari/537.36', accept: '*/*' },
            redirect: 'follow',
          });
          if (!upstream.ok || !upstream.body) return send(res, 502, 'Source externe indisponible');
          const ctype = upstream.headers.get('content-type') || 'application/octet-stream';
          // Lien de page (HTML) et non fichier direct : repli sur la page source.
          if (/text\/html/i.test(ctype) && !/\.html?$/i.test(String(f.name || ''))) {
            res.writeHead(302, { location: f.external_url });
            return res.end();
          }
          recordDownload(t, f, req);
          const headers = {
            'content-type': ctype,
            'content-disposition': `attachment; filename*=UTF-8''${encodeURIComponent(f.name || 'fichier')}`,
            'x-content-type-options': 'nosniff',
            'cache-control': 'no-store',
          };
          const cl = upstream.headers.get('content-length');
          if (cl) headers['content-length'] = cl;
          res.writeHead(200, headers);
          Readable.fromWeb(upstream.body).pipe(res);
          return;
        } catch (e) {
          return send(res, 502, 'Téléchargement source impossible');
        }
      }
      const up = q.getUpload.get(String(f.file_uri).replace('local://', ''));
      if (!up || !fs.existsSync(up.path)) return send(res, 404, 'File missing on disk');
      recordDownload(t, f, req);
      const inline = params.inline === '1';
      res.writeHead(200, {
        'content-type': up.mime || 'application/octet-stream',
        'content-length': up.size,
        'content-disposition': `${inline ? 'inline' : 'attachment'}; filename*=UTF-8''${encodeURIComponent(f.name)}`,
        'x-content-type-options': 'nosniff',
        'content-security-policy': "sandbox; default-src 'none'; img-src 'self' data: blob:; media-src 'self' blob:; style-src 'unsafe-inline'",
      });
      return fs.createReadStream(up.path).pipe(res);
    }

    // --- API transferts (nouveau frontend) -----------------------------------
    if (p.startsWith('/api/transfer/') && req.method === 'GET') {
      const codeParam = decodeURIComponent(p.slice('/api/transfer/'.length).split('/')[0] || '');
      const t = findTransferByCode(codeParam);
      const pwd = params.p || params.password || null;
      const status = checkTransferAccess(t, pwd);
      if (status === 'ok') {
        entPut('Transfer', { ...t, view_count: (t.view_count || 0) + 1 });
        return sendJson(res, 200, { status, transfer: transferDto(t), files: transferFiles(t.id) });
      }
      return sendJson(res, 200, { status, transfer: t ? transferDto(t) : null, files: [] });
    }

    // --- API sites publiés (nouveau frontend) --------------------------------
    if (p.startsWith('/api/site/') && req.method === 'GET') {
      const siteId = decodeURIComponent(p.slice('/api/site/'.length).split('/')[0] || '');
      const pub = entGet('AiSite', siteId);
      if (!pub || !pub.published) return sendJson(res, 404, { ok: false, site: null });
      return sendJson(res, 200, { ok: true, site: { id: pub.id, title: pub.title || 'LinkDrop site', html: pub.html || '' } });
    }

    // --- média généré --------------------------------------------------------
    if (p.startsWith('/api/media/') && req.method === 'GET') {
      const id = path.basename(p);
      const up = q.getUpload.get('media_' + id.replace(/\.svg$/, '')) || q.getUpload.get('media_' + id);
      const fp = up?.path || path.join(UPLOAD_DIR, 'media_' + id);
      if (fs.existsSync(fp)) return serveFile(res, fp);
      return send(res, 404, 'Not found');
    }

    // --- upload de fichiers (nouveau frontend) --------------------------------
    if (p === '/api/upload' && req.method === 'POST') {
      const b = await readBody(req, config.maxUploadBytes);
      const ct = String(req.headers['content-type'] || '');
      const m = /boundary=([^\s;]+)/.exec(ct);
      if (!m) return sendJson(res, 400, { ok: false, error: 'content-type multipart attendu' });
      const boundary = m[1];
      const parts = parseMultipart(b, boundary);
      const files = parts.filter(p => p.name === 'files' && p.filename);
      const password = (parts.find(p => p.name === 'password')?.value || '').trim();
      const expireDays = Number(parts.find(p => p.name === 'expireDays')?.value || '7') || 7;
      const expiresAtRaw = parts.find(p => p.name === 'expiresAt')?.value || '';
      const downloadLimit = Number(parts.find(p => p.name === 'downloadLimit')?.value || '0') || 0;

      if (!files.length) return sendJson(res, 400, { ok: false, error: 'Aucun fichier' });
      const exp = resolveExpiry(expiresAtRaw, expireDays, 30);
      if (exp.error) return sendJson(res, 400, { ok: false, error: exp.error });

      const user = authUser(req);
      const saved = [];
      for (const part of files) {
        const id = rid();
        const safeName = String(part.filename || 'fichier').replace(/[^\w.\-]+/g, '_').slice(-80);
        const fp = path.join(UPLOAD_DIR, id + '_' + safeName);
        fs.writeFileSync(fp, part.data);
        q.putUpload.run(id, fp, part.filename, part.data.length, part.mime || 'application/octet-stream');
        saved.push({
          id, name: part.filename, size: part.data.length,
          mime: part.mime || 'application/octet-stream', file_uri: `local://${id}`,
        });
      }

      const totalSize = saved.reduce((s, f) => s + f.size, 0);
      const expiresAt = exp.iso;
      const t = entPut('Transfer', {
        code: code(10), title: saved[0]?.name || 'Transfert', description: '',
        visibility: 'private', password: password || null, has_password: !!password,
        expires_at: expiresAt, download_limit: downloadLimit,
        file_count: saved.length, total_size: totalSize,
        download_count: 0, view_count: 0, status: 'active', source_platform: null,
        owner_id: user?.id || null, owner_name: user?.display_name || user?.full_name || user?.email || 'Invité',
        created_by_id: user?.id || null,
      });
      saved.forEach((f, i) => entPut('SharedFile', {
        transfer_id: t.id, owner_id: user?.id || null, name: f.name, size: f.size,
        mime: f.mime, file_uri: f.file_uri, category: fileCategory(f.name, f.mime),
        position: i, download_count: 0, storage: 'local', created_by_id: user?.id || null,
      }));

      return sendJson(res, 200, {
        ok: true, url: `/t/${t.code}`, id: t.id, code: t.code, link: `/t/${t.code}`,
        totalSize, fileCount: saved.length, expiresAt,
      });
    }

    // --- upload par morceaux (gros fichiers, en parallèle) --------------------
    if (p === '/api/upload/chunked/init' && req.method === 'POST') {
      const b = await readJson(req, config.maxJsonBytes);
      const name = String(b.name || '').slice(0, 255);
      const size = Number(b.size);
      const mime = String(b.mime || 'application/octet-stream').slice(0, 120);
      if (!name) return sendJson(res, 400, { ok: false, error: 'Nom de fichier requis' });
      if (!Number.isFinite(size) || size < 0) return sendJson(res, 400, { ok: false, error: 'Taille invalide' });
      if (size > MAX_UPLOAD_BYTES) return sendJson(res, 413, { ok: false, error: 'Fichier trop volumineux (1 To maximum)' });
      const uploadId = rid(16);
      const fileId = rid();
      const safeName = name.replace(/[^\w.\-]+/g, '_').slice(-80) || 'fichier';
      const fp = path.join(UPLOAD_DIR, fileId + '_' + safeName);
      fs.writeFileSync(fp, Buffer.alloc(0));
      uploadSessions.set(uploadId, { uploadId, id: fileId, path: fp, name, size, mime, chunks: new Map(), createdAt: Date.now() });
      return sendJson(res, 200, { ok: true, uploadId, chunkSize: CHUNK_SIZE });
    }

    if (p === '/api/upload/chunked/chunk' && req.method === 'POST') {
      const sess = uploadSessions.get(String(params.uploadId || ''));
      if (!sess) return sendJson(res, 404, { ok: false, error: 'Session d’upload introuvable ou expirée' });
      const index = Number(params.index);
      if (!Number.isInteger(index) || index < 0) return sendJson(res, 400, { ok: false, error: 'Index de morceau invalide' });
      const offset = index * CHUNK_SIZE;
      if (offset > sess.size) return sendJson(res, 400, { ok: false, error: 'Morceau hors limites' });
      const expectedMax = Math.max(0, Math.min(CHUNK_SIZE, sess.size - offset));
      if (sess.size > 0 && expectedMax <= 0) return sendJson(res, 400, { ok: false, error: 'Morceau hors limites' });
      const ws = fs.createWriteStream(sess.path, { flags: 'r+', start: offset });
      let received = 0;
      const counter = new Transform({
        transform(chunk, enc, cb) {
          received += chunk.length;
          if (received > expectedMax) return cb(Object.assign(new Error('Morceau trop volumineux'), { status: 413 }));
          cb(null, chunk);
        },
      });
      try {
        await streamPipeline(req, counter, ws);
      } catch (e) {
        try { ws.destroy(); } catch { /* ignore */ }
        return sendJson(res, e.status || 400, { ok: false, error: e.message || 'Échec du morceau' });
      }
      sess.chunks.set(index, received);
      return sendJson(res, 200, { ok: true, index, bytes: received });
    }

    if (p === '/api/upload/chunked/complete' && req.method === 'POST') {
      const b = await readJson(req, config.maxJsonBytes);
      const sess = uploadSessions.get(String(b.uploadId || ''));
      if (!sess) return sendJson(res, 404, { ok: false, error: 'Session d’upload introuvable ou expirée' });
      let total = 0;
      for (const bytes of sess.chunks.values()) total += bytes;
      if (total !== sess.size) return sendJson(res, 400, { ok: false, error: `Upload incomplet (${total}/${sess.size} octets)` });
      q.putUpload.run(sess.id, sess.path, sess.name, sess.size, sess.mime);
      completedUploads.set(sess.id, { id: sess.id, name: sess.name, size: sess.size, mime: sess.mime, createdAt: Date.now() });
      uploadSessions.delete(sess.uploadId);
      return sendJson(res, 200, { ok: true, file: { id: sess.id, name: sess.name, size: sess.size, mime: sess.mime, file_uri: 'local://' + sess.id } });
    }

    if (p === '/api/upload/chunked/abort' && req.method === 'POST') {
      const b = await readJson(req, config.maxJsonBytes);
      const sess = uploadSessions.get(String(b.uploadId || ''));
      if (sess) {
        try { if (fs.existsSync(sess.path)) fs.unlinkSync(sess.path); } catch { /* ignore */ }
        uploadSessions.delete(sess.uploadId);
      }
      return sendJson(res, 200, { ok: true });
    }

    if (p === '/api/transfer/create' && req.method === 'POST') {
      const b = await readJson(req, config.maxJsonBytes);
      const list = Array.isArray(b.files) ? b.files : [];
      if (!list.length) return sendJson(res, 400, { ok: false, error: 'Aucun fichier' });
      const files = [];
      for (const f of list) {
        const u = completedUploads.get(String(f.id || ''));
        if (!u) return sendJson(res, 400, { ok: false, error: 'Fichier téléversé introuvable ou expiré' });
        files.push(u);
      }
      const totalSize = files.reduce((s, f) => s + f.size, 0);
      if (totalSize > MAX_UPLOAD_BYTES) return sendJson(res, 413, { ok: false, error: 'Contenu trop volumineux (1 To maximum)' });
      const exp = resolveExpiry(b.expiresAt, b.expireDays, 30);
      if (exp.error) return sendJson(res, 400, { ok: false, error: exp.error });
      const password = String(b.password || '').trim();
      const downloadLimit = Math.max(0, Number(b.downloadLimit) || 0);
      const user = authUser(req);
      const t = entPut('Transfer', {
        code: code(10), title: files[0]?.name || 'Transfert', description: '',
        visibility: 'private', password: password || null, has_password: !!password,
        expires_at: exp.iso, download_limit: downloadLimit,
        file_count: files.length, total_size: totalSize,
        download_count: 0, view_count: 0, status: 'active', source_platform: null,
        owner_id: user?.id || null, owner_name: user?.display_name || user?.full_name || user?.email || 'Invité',
        created_by_id: user?.id || null,
      });
      files.forEach((f, i) => {
        entPut('SharedFile', {
          transfer_id: t.id, owner_id: user?.id || null, name: f.name, size: f.size,
          mime: f.mime, file_uri: 'local://' + f.id, category: fileCategory(f.name, f.mime),
          position: i, download_count: 0, storage: 'local', created_by_id: user?.id || null,
        });
        completedUploads.delete(f.id);
      });
      return sendJson(res, 200, { ok: true, url: `/t/${t.code}`, id: t.id, code: t.code, link: `/t/${t.code}`, totalSize, fileCount: files.length, expiresAt: exp.iso });
    }

    // --- import de transfert externe (nouveau frontend) -----------------------
    if (p === '/api/import' && req.method === 'POST') {
      const body = await readJson(req, config.maxJsonBytes);
      const url = String(body.url || '').trim();
      if (!url || !/^https?:\/\//i.test(url)) return sendJson(res, 400, { ok: false, error: 'URL invalide' });
      const user = authUser(req);
      const expImp = resolveExpiry(body.expiresAt, body.expireDays, 30);
      if (expImp.error) return sendJson(res, 400, { ok: false, error: expImp.error });
      const expiresAt = expImp.iso;

      // --- Gofile / MEGA : récupération réelle des fichiers -------------------
      const detected = importers.detectPlatform(url);
      if (detected) {
        let resolved;
        try {
          resolved = await importers.resolveFiles(url);
        } catch (e) {
          return sendJson(res, 502, { ok: false, error: e.message || 'Import impossible' });
        }
        const files = resolved.files || [];
        if (!files.length) return sendJson(res, 502, { ok: false, error: 'Aucun fichier à importer' });
        const importTotal = files.reduce((s, f) => s + (Number(f.size) || 0), 0);
        if (importTotal > MAX_UPLOAD_BYTES) {
          return sendJson(res, 413, { ok: false, error: 'Import limité à 1 To maximum' });
        }

        const saved = [];
        let firstError = '';
        for (const f of files) {
          const safeName = String(f.name || 'fichier').replace(/[^\w.\-]+/g, '_').slice(-80) || 'fichier';
          const upId = rid();
          const fp = path.join(UPLOAD_DIR, upId + '_' + safeName);
          try {
            const size = await importers.downloadFile(f, fp);
            const mime = f.mime || importers.guessMime(f.name);
            q.putUpload.run(upId, fp, f.name, size, mime);
            saved.push({ id: upId, name: f.name, size, mime });
          } catch (e) {
            if (!firstError) firstError = e.message || 'Téléchargement échoué';
            try { if (fs.existsSync(fp)) fs.unlinkSync(fp); } catch { /* ignore */ }
          }
        }
        if (!saved.length) {
          // Repli MEGA : si MEGA refuse le téléchargement serveur (HTTP 509, quota),
          // on crée quand même le transfert avec le lien MEGA d'origine à ouvrir.
          if (resolved.platform === 'mega' && /509|quota/i.test(firstError)) {
            const t = entPut('Transfer', {
              code: code(10), title: String(files[0].name || 'Import MEGA').slice(0, 120),
              description: 'Lien MEGA — téléchargement direct limité par MEGA (HTTP 509). Ouvrez le lien original pour télécharger.',
              visibility: 'private', password: null, has_password: false,
              expires_at: expiresAt, download_limit: 0,
              file_count: files.length, total_size: files.reduce((s, f) => s + (Number(f.size) || 0), 0),
              download_count: 0, view_count: 0, status: 'active',
              source_platform: 'mega', source_url: url,
              owner_id: user?.id || null, owner_name: user?.display_name || user?.full_name || user?.email || 'Invité',
              created_by_id: user?.id || null,
            });
            files.forEach((f, i) => entPut('SharedFile', {
              transfer_id: t.id, owner_id: user?.id || null, name: f.name || 'fichier', size: Number(f.size) || 0,
              mime: f.mime || importers.guessMime(f.name), external_url: url, storage: 'external',
              category: 'other', position: i, download_count: 0, created_by_id: user?.id || null,
            }));
            return sendJson(res, 200, {
              ok: true, url: `/t/${t.code}`, id: t.id, code: t.code, link: `/t/${t.code}`,
              totalSize: files.reduce((s, f) => s + (Number(f.size) || 0), 0), fileCount: files.length, expiresAt,
              platform: 'mega', fallback: true,
              warning: 'MEGA limite le téléchargement depuis nos serveurs (HTTP 509). Le transfert pointe vers votre lien MEGA : ouvrez-le pour télécharger le fichier.',
            });
          }
          return sendJson(res, 502, { ok: false, error: firstError || 'Import impossible' });
        }
        const totalSize = saved.reduce((s, f) => s + (Number(f.size) || 0), 0);
        const title = String(files[0].name || 'Import').slice(0, 120);
        const t = entPut('Transfer', {
          code: code(10), title, description: `Importé depuis ${resolved.platform === 'mega' ? 'MEGA' : 'Gofile'}`,
          visibility: 'private', password: null, has_password: false,
          expires_at: expiresAt, download_limit: 0,
          file_count: saved.length, total_size: totalSize, download_count: 0, view_count: 0,
          status: 'active', source_platform: resolved.platform, source_url: url,
          owner_id: user?.id || null, owner_name: user?.display_name || user?.full_name || user?.email || 'Invité',
          created_by_id: user?.id || null,
        });
        saved.forEach((f, i) => entPut('SharedFile', {
          transfer_id: t.id, owner_id: user?.id || null, name: f.name, size: f.size,
          mime: f.mime, file_uri: `local://${f.id}`, category: fileCategory(f.name, f.mime),
          position: i, download_count: 0, storage: 'local', created_by_id: user?.id || null,
        }));
        return sendJson(res, 200, {
          ok: true, url: `/t/${t.code}`, id: t.id, code: t.code, link: `/t/${t.code}`,
          totalSize, fileCount: saved.length, expiresAt, platform: resolved.platform,
          failed: files.length - saved.length, title,
        });
      }

      // --- Autres services : enregistrement du lien externe --------------------
      const hosts = [
        [/swisstransfer\.com/i, 'swisstransfer'], [/mediafire\.com/i, 'mediafire'],
        [/pixeldrain\.com/i, 'pixeldrain'], [/wetransfer\.com|we\.tl/i, 'wetransfer'],
        [/transfernow\.net/i, 'transfernow'], [/wormhole\.app/i, 'wormhole'],
        [/biteblob\.com|biteblob/i, 'biteblob'],
      ];
      const platform = hosts.find(([re]) => re.test(url))?.[1] || 'external';
      const title = decodeURIComponent(url.split('/').filter(Boolean).pop() || 'Imported transfer').slice(0, 120);
      const t = entPut('Transfer', {
        code: code(10), title, description: `Imported from ${url}`,
        visibility: 'private', password: null, has_password: false,
        expires_at: expiresAt, download_limit: 0,
        file_count: 1, total_size: 0, download_count: 0, view_count: 0,
        status: 'active', source_platform: platform, source_url: url,
        owner_id: user?.id || null, owner_name: user?.display_name || user?.full_name || user?.email || 'Invité',
        created_by_id: user?.id || null,
      });
      entPut('SharedFile', {
        transfer_id: t.id, owner_id: user?.id || null, name: title, size: 0,
        mime: 'application/octet-stream', external_url: url, storage: 'external',
        category: 'other', position: 0, download_count: 0, created_by_id: user?.id || null,
      });
      return sendJson(res, 200, {
        ok: true, url: `/t/${t.code}`, id: t.id, code: t.code, link: `/t/${t.code}`,
        totalSize: 0, fileCount: 1, expiresAt, platform,
      });
    }

    // --- logs / analytics (stub) --------------------------------------------
    if (p.startsWith('/api/app-logs/') || p.includes('/analytics/track')) {
      return sendJson(res, 200, { ok: true });
    }

    // --- actors : connection-token ------------------------------------------
    const actorM = /^\/api\/apps\/[^/]+\/actors\/([^/]+)\/connection-token$/.exec(p);
    if (actorM && req.method === 'POST') {
      const body = await readJson(req, 600 * 1024 * 1024);
      const host = req.headers.host || `localhost:${PORT}`;
      return sendJson(res, 200, {
        websocket_url: `ws://${host}/parties/${encodeURIComponent(actorM[1])}/${encodeURIComponent(body.room || 'public')}`,
        token: issueToken('anon-' + rid(6)),
      });
    }
    // appels de méthodes d'actor par HTTP (fallback proxy)
    if (/^\/api\/apps\/[^/]+\/actors\/[^/]+\/rooms\//.test(p)) {
      return sendJson(res, 200, { ok: true });
    }

    // --- server functions ----------------------------------------------------
    const fnM = /^\/_serverFn\/([a-f0-9]{64})$/.exec(p);
    if (fnM) {
      const def = SERVER_FNS[fnM[1]];
      if (!def) return send(res, 404, 'unknown server function');
      if (req.method !== def.method) return send(res, 405, 'method not allowed');
      let data = {};
      if (req.method === 'GET') {
        try { data = serovalDecodeBody(JSON.parse(params.payload || '{}')).data || {}; } catch { }
      } else {
        const b = serovalDecodeBody(await readJson(req, 600 * 1024 * 1024));
        data = b.data || {};
      }
      const user = authUser(req);
      if (def.auth && !user) return sendJson(res, 401, { error: { message: 'You must be logged in to perform this operation.' } });
      try {
        const result = await def.fn(data, user, req);
        return sendJson(res, 200, { result: result === undefined ? null : result });
      } catch (e) {
        return sendJson(res, e.status || 500, { error: { message: e.message || 'Internal error' } });
      }
    }

    // --- API base44 : /api/apps/{appId}/... -----------------------------------
    const apiM = /^\/api\/apps\/([^/]+)\/(.+)$/.exec(p);
    if (apiM) {
      const [, appId, rest] = apiM;
      if (appId === 'auth' && rest === 'logout') {
        const to = params.from_url || '/';
        try { new URL(to); res.writeHead(302, { location: to }); } catch { res.writeHead(302, { location: '/' }); }
        const h = req.headers['authorization'] || ''; const m = /Bearer\s+(.+)/.exec(h);
        if (m) { q.tokenDel.run(m[1]); social.dropSessionByToken(m[1]); }
        return res.end();
      }
      const entM = /^entities\/([^/]+)(?:\/(.*))?$/.exec(rest);
      if (entM) return await handleEntities(req, res, appId, entM[1], entM[2], params);
      if (rest.startsWith('auth/')) return await handleAuth(req, res, appId, rest.slice(5), params);
      if (rest === 'users/invite-user' || rest === 'runtime/users/invite-user') {
        if (!authUser(req)) return sendErr(res, 401, 'Authentication required');
        return sendJson(res, 200, { success: true });
      }
      const coreM = /^integration-endpoints\/Core\/(.+)$/.exec(rest);
      if (coreM) {
        if (coreM[1] === 'UploadPrivateFile' || coreM[1] === 'UploadFile') return await handleUpload(req, res);
        return sendJson(res, 200, { ok: true });
      }
      if (rest.startsWith('integrations/')) return sendJson(res, 200, { ok: true });
      if (rest.startsWith('functions/')) return sendErr(res, 404, 'No deployed function in local recreation');
      if (rest.startsWith('payments')) return sendJson(res, 200, { enabled: false });
      return send(res, 404, 'Not found');
    }
    // --- Social Platform 2.0 API ---------------------------------------------
    if (p === '/api/social' || p.startsWith('/api/social/')) {
      return await social.handle(req, res, p, params);
    }

    // --- fichiers uploadés (accès direct) ------------------------------------
    if (p.startsWith('/files/') && req.method === 'GET') {
      const up = q.getUpload.get(path.basename(p));
      if (up && fs.existsSync(up.path)) {
        // Les fichiers envoyés par les membres ne doivent jamais exécuter de script
        // sous l'origine du site (HTML/SVG malveillants neutralisés par sandbox CSP).
        return serveFile(res, up.path, {
          'x-content-type-options': 'nosniff',
          'content-security-policy': "sandbox; default-src 'none'; img-src 'self' data: blob:; media-src 'self' blob:; style-src 'unsafe-inline'",
        });
      }
      return send(res, 404, 'Not found');
    }

    // --- pages dynamiques ----------------------------------------------------
    if (p.startsWith('/t/')) {
      const c = p.slice(3).split('/')[0];
      return serveHtml(res, path.join(PUBLIC, 'pages/t_code.html'), { __CODE__: c });
    }
    if (p.startsWith('/s/')) {
      const id = p.slice(3).split('/')[0];
      // Site publié : on sert directement le HTML généré (rapide, autonome).
      const pubSite = entGet('AiSite', id);
      if (pubSite && pubSite.published && pubSite.html) {
        return send(res, 200, pubSite.html, {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'public, max-age=60',
        });
      }
      // Brouillon / inconnu : la coquille React gère l'aperçu propriétaire.
      return serveHtml(res, path.join(PUBLIC, 'pages/s_site.html'), { __SITEID__: id });
    }

    // --- assets des nouvelles pages (dashboard / studio / IA) ---------------
    if (p.startsWith('/custom/')) {
      const fp = path.join(CUSTOM_DIR, path.basename(p));
      if (!fp.startsWith(CUSTOM_DIR) || !fs.existsSync(fp)) return send(res, 404, 'Not found');
      // Fichiers non hachés : revalidation à chaque visite pour éviter les vieux JS en cache.
      return serveFile(res, fp, { 'cache-control': 'no-cache' });
    }

    // --- nouvelles pages custom (remplacent la coquille React) ---------------
    if (p === '/dashboard' || p === '/dashboard/') {
      return serveHtml(res, path.join(PUBLIC, 'pages/dashboard.html'));
    }
    if (p === '/studio' || p === '/studio/' || /^\/studio\/[^/]+\/?$/.test(p)) {
      return serveHtml(res, path.join(PUBLIC, 'pages/studio.html'));
    }
    // Pages sociales / modération (nouveau frontend)
    if (/^\/(community|collections|notifications|moderation)\/?$/.test(p) || /^\/u\/[^/]+\/?$/.test(p)) {
      return serveHtml(res, path.join(PUBLIC, 'pages/social.html'));
    }
    // Social Platform 2.0 — pages custom
    if (p === '/ai' || p === '/ai/' || p === '/assistant' || p === '/assistant/') {
      return serveHtml(res, path.join(PUBLIC, 'pages/studio.html'));
    }
    if (p === '/activity' || p === '/activity/' || p === '/tools' || p === '/tools/') {
      return serveHtml(res, path.join(PUBLIC, 'pages/activity.html'));
    }
    if (p === '/chat' || p === '/chat/') return serveHtml(res, path.join(PUBLIC, 'pages/chat.html'));
    if (/^\/(feed|explore|search|creator|join|calendar)\/?$/.test(p) || p.startsWith('/join/')) return serveHtml(res, path.join(PUBLIC, 'pages/hub.html'));
    if (/^\/(settings|help|status|leaderboard)\/?$/.test(p)) return serveHtml(res, path.join(PUBLIC, 'pages/account.html'));
    if (p === '/admin' || p === '/admin/') return serveHtml(res, path.join(PUBLIC, 'pages/admin.html'));

    // --- assets statiques (public/) -------------------------------------------
    if (p.startsWith('/assets/') || p.startsWith('/static/') || p.startsWith('/styles/') || p.startsWith('/js/') || p.startsWith('/img/') || p === '/favicon.ico') {
      if (p.includes('\0')) return send(res, 400, 'Bad request');
      const rootDir = p === '/favicon.ico' ? PUBLIC : PUBLIC;
      const fp = path.resolve(PUBLIC, '.' + p);
      const allowed = p === '/favicon.ico' ? fp === path.join(PUBLIC, 'favicon.ico') : fp.startsWith(PUBLIC + path.sep);
      if (!allowed) return send(res, 403, 'Forbidden');
      const noCache = !p.startsWith('/assets/') && p !== '/favicon.ico';
      return serveFile(res, fp, noCache ? { 'cache-control': 'no-cache' } : {});
    }

    // --- MFA / code email supprimés : renvoi vers la connexion ----------------
    if (p === '/mfa' || p === '/forgot-password' || p === '/reset-password') {
      res.writeHead(302, { location: '/login' });
      return res.end();
    }

    // --- pages HTML -----------------------------------------------------------
    const pageFile = PAGES[p] || (AUTHED_ROUTES.some(r => p === r || p.startsWith(r + '/')) ? AUTHED_SHELL : null);
    if (pageFile) {
      const fp = path.join(PUBLIC, pageFile);
      if (fs.existsSync(fp)) return serveHtmlWithBridge(res, fp);
    }
    // fallback SPA : coquille authed pour le reste des routes internes
    const shell = path.join(PUBLIC, AUTHED_SHELL);
    if (fs.existsSync(shell)) return serveHtmlWithBridge(res, shell);
    send(res, 404, 'Not found');
  } catch (e) {
    const status = Number(e && e.status) || 500;
    if (status >= 500) console.error(e);
    if (!res.headersSent) {
      sendJson(res, status, { message: status === 413 ? 'Requête trop volumineuse' : status >= 500 ? 'Erreur interne du serveur' : (e.message || 'Requête invalide') });
    } else {
      try { res.end(); } catch { /* ignore */ }
    }
  }
});

// upgrade WebSocket (chat)
server.on('upgrade', (req, socket) => {
  const u = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (u.pathname === '/ws/social') {
    const token = u.searchParams.get('token') || '';
    const t = token ? q.tokenGet.get(token) : null;
    const row = t ? q.userById.get(t.user_id) : null;
    const data = row ? JSON.parse(row.data) : null;
    if (!row || (data && data.suspended)) return socket.end('HTTP/1.1 401 Unauthorized\r\n\r\n');
    const key = req.headers['sec-websocket-key'];
    socket.write(
      'HTTP/1.1 101 Switching Protocols\r\n' +
      'Upgrade: websocket\r\n' +
      'Connection: Upgrade\r\n' +
      `Sec-WebSocket-Accept: ${crypto.createHash('sha1').update(key + WS_MAGIC).digest('base64')}\r\n\r\n`
    );
    const ws = new WsConn(socket);
    social.attachWs(ws, { id: row.id, email: row.email, ...data });
    return;
  }
  const m = /^\/parties\/([^/]+)\/([^/?]+)/.exec(decodeURIComponent(u.pathname));
  if (!m) return socket.end('HTTP/1.1 404 Not Found\r\n\r\n');
  const [, actor, room] = m;
  if (actor !== 'SiteChat') return socket.end('HTTP/1.1 404 Not Found\r\n\r\n');
  handleChatWs(req, socket, room, u.searchParams.get('_pk'));
});

server.listen(PORT, () => {
  console.log(`LinkDrop local → http://localhost:${PORT}`);
});
