'use strict';
const crypto = require('crypto');

// Cœur partagé : entités, filtres, auth, notifications, helpers HTTP, rate limit.
// Toutes les fonctions dépendent de `q` (requêtes SQLite) et sont injectées via
// createCore pour rester testables sans global.
function createCore({ q }) {
  const now = () => new Date().toISOString();
  const rid = (n = 24) => crypto.randomBytes(n / 2).toString('hex');
  const code = (n = 10) => crypto.randomBytes(n).toString('base64url').slice(0, n);

  // --- entités -------------------------------------------------------------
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
      else return v === cond;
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
      out = out.filter(r => { const k = JSON.stringify(r[params.distinct]); if (seen.has(k)) return false; seen.add(k); return true; })
        .map(r => ({ [params.distinct]: r[params.distinct] }));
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

  // --- auth -----------------------------------------------------------------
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
    if (data.suspended) return null;
    return { id: u.id, email: u.email, ...data };
  }

  // --- notifications ---------------------------------------------------------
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

  // --- HTTP -------------------------------------------------------------------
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

  // --- rate limiting / validation ---------------------------------------------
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

  return {
    now, rid, code,
    entAll, entGet, entPut, entDel,
    matchOp, matchRec, applyQuery,
    hashPassword, checkPassword, issueToken, publicUser, authUser,
    notify, displayNameOf, notifyFollowers,
    send, sendJson, sendErr, MIME, readBody, readJson,
    hitRateLimit, clientIp, EMAIL_RE, validEmail,
  };
}

module.exports = { createCore };