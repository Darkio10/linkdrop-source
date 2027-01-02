'use strict';
import { initNav, api, toast, $ } from './common.js';

initNav();

const state = { items: [], filter: '', connected: false };
let es = null;

function esc(s) {
  const d = document.createElement('div');
  d.textContent = String(s ?? '');
  return d.innerHTML;
}

function timeAgo(ts) {
  const t = new Date(ts).getTime();
  if (Number.isNaN(t)) return '';
  const s = Math.floor((Date.now() - t) / 1000);
  if (s < 10) return 'à l’instant';
  if (s < 60) return s + ' s';
  const m = Math.floor(s / 60);
  if (m < 60) return m + ' min';
  const h = Math.floor(m / 60);
  if (h < 24) return h + ' h';
  return Math.floor(h / 24) + ' j';
}

function statusClass(st) {
  return st === 'error' ? 'error' : st === 'warn' ? 'warn' : 'ok';
}

function itemHtml(a) {
  return `
    <li class="act-row">
      <span class="act-badge ${statusClass(a.status)}">${esc(a.tool || 'tool')}</span>
      <span class="act-summary">${esc(a.summary || '')}</span>
      <span class="act-time" title="${esc(a.ts)}">${timeAgo(a.ts)}</span>
    </li>
  `;
}

function render() {
  const list = $('#act-list');
  const items = state.items.filter(a => !state.filter || (a.tool || '').toLowerCase().includes(state.filter.toLowerCase()));
  $('#act-count').textContent = String(items.length);
  if (!items.length) {
    list.innerHTML = `<li class="dz-hint">${state.items.length ? 'Aucune action ne correspond au filtre.' : 'Aucune action pour l’instant.'}</li>`;
    return;
  }
  list.innerHTML = items.map(itemHtml).join('');
}

function setConn(online) {
  state.connected = online;
  const el = $('#act-conn');
  el.textContent = online ? 'EN DIRECT' : 'DÉCONNEXION';
  el.classList.toggle('online', online);
}

async function loadHistory() {
  try {
    const qs = state.filter ? '?limit=100&tool=' + encodeURIComponent(state.filter) : '?limit=100';
    const data = await api('/api/social/activity' + qs);
    state.items = Array.isArray(data.activity) ? data.activity : [];
    render();
    setConn(true);
  } catch {
    setConn(false);
  }
}

function streamUrl() {
  return state.filter ? '/api/social/activity/stream?tool=' + encodeURIComponent(state.filter) : '/api/social/activity/stream';
}

function connectStream() {
  if (typeof EventSource === 'undefined') { setConn(false); setTimeout(loadHistory, 4000); return; }
  if (es) { try { es.close(); } catch { /* ignore */ } es = null; }
  es = new EventSource(streamUrl());
  es.addEventListener('open', () => setConn(true));
  es.addEventListener('snapshot', ev => {
    try {
      const d = JSON.parse(ev.data);
      state.items = Array.isArray(d.activity) ? d.activity : [];
      render();
    } catch { /* ignore */ }
  });
  es.addEventListener('activity', ev => {
    try {
      const a = JSON.parse(ev.data);
      if (!a || !a.tool) return;
      const idx = state.items.findIndex(x => x.id === a.id);
      if (idx >= 0) state.items[idx] = a; else state.items.unshift(a);
      if (state.items.length > 300) state.items.length = 300;
      render();
    } catch { /* ignore */ }
  });
  es.onerror = () => { setConn(false); try { es.close(); } catch { /* ignore */ } es = null; setTimeout(connectStream, 4000); };
}

function refresh() {
  loadHistory();
  connectStream();
}

$('#act-filter').addEventListener('input', (e) => {
  state.filter = e.target.value.trim().toLowerCase();
  refresh();
});
$('#act-refresh').addEventListener('click', refresh);

loadHistory();
connectStream();
setInterval(() => { if (!state.connected) loadHistory(); }, 5000);
