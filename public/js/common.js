/* =========================================================================
   LinkDrop — utilitaires communs du nouveau frontend (vanilla JS, module)
   ========================================================================= */
'use strict';

export const APP_ID = '6b358c86fd23ee4b3e3d1fcc';
export const TOKEN_KEY = 'base44_access_token';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

export function getToken() {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
}
export function setToken(t) {
  try { if (t) localStorage.setItem(TOKEN_KEY, t); else localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
}
export function getUser() {
  try { return JSON.parse(localStorage.getItem('ld_user') || 'null'); } catch { return null; }
}
export function setUser(u) {
  try { if (u) localStorage.setItem('ld_user', JSON.stringify(u)); else localStorage.removeItem('ld_user'); } catch { /* ignore */ }
}

export function authHeaders(extra = {}) {
  const h = { ...extra };
  const t = getToken();
  if (t) h.Authorization = `Bearer ${t}`;
  return h;
}

export async function api(path, opts = {}) {
  const { method = 'GET', body, headers = {}, raw = false } = opts;
  const init = { method, headers: authHeaders(headers) };
  if (body !== undefined) {
    if (body instanceof FormData) { init.body = body; }
    else { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(body); }
  }
  const res = await fetch(path, init);
  if (raw) return res;
  const text = await res.text();
  let data;
  try { data = text ? JSON.parse(text) : {}; } catch { data = { raw: text }; }
  if (!res.ok) {
    const msg = data.message || data.detail || data.error || `Erreur HTTP ${res.status}`;
    const err = new Error(msg);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export async function serverFn(hash, data = {}, method = 'POST') {
  if (method === 'GET') {
    const qs = new URLSearchParams({ payload: JSON.stringify({ data }) }).toString();
    return api(`/_serverFn/${hash}?${qs}`);
  }
  return api(`/_serverFn/${hash}`, { method: 'POST', body: { data } });
}

export function toast(message, kind = 'info') {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.className = `toast ${kind} show`;
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 3200);
}

export function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return '—';
  const k = 1024;
  const sizes = ['o', 'Ko', 'Mo', 'Go', 'To'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });
}

export function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.querySelector('.nav-links');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    $$('.nav-link').forEach(a => a.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }
  // État actif selon l'URL
  const path = location.pathname.replace(/\/+$/, '') || '/';
  $$('.nav-link').forEach(a => {
    const href = (a.getAttribute('href') || '').replace(/\/+$/, '') || '/';
    a.classList.toggle('active', href === path);
  });
  // Session : afficher le nom + déconnexion si connecté
  const u = getUser();
  const loginLink = document.querySelector('.nav-link[data-route="login"]');
  if (loginLink && u && getToken()) {
    loginLink.textContent = u.display_name || u.full_name || 'Mon compte';
    loginLink.href = '/dashboard';
  }
}

export function renderFooterUser() {
  const u = getUser();
  const logout = document.getElementById('logout-btn');
  if (logout && u && getToken()) {
    logout.hidden = false;
    logout.addEventListener('click', async () => {
      try { await api('/api/apps/auth/logout', { method: 'POST' }); } catch { /* ignore */ }
      setToken(null); setUser(null);
      location.href = '/';
    });
  }
}
