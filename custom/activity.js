/* Journal de l'agent — affiche en temps réel les actions/outils utilisés.
 * Source : GET /api/social/activity (historique) et EventSource
 *         /api/social/activity/stream (temps réel, SSE).
 * Lecture publique ; l'écriture est réservée à l'agent (jeton serveur). */
(function () {
  'use strict';

  const state = { items: [], filter: '', connected: false };

  function el(tag, className, text) {
    const n = document.createElement(tag);
    if (className) n.className = className;
    if (text != null) n.textContent = text;
    return n;
  }

  function timeAgo(ts) {
    const t = new Date(ts).getTime();
    if (Number.isNaN(t)) return '';
    const s = Math.floor((Date.now() - t) / 1000);
    if (s < 10) return 'à l’instant';
    if (s < 60) return s + ' s ago';
    const m = Math.floor(s / 60);
    if (m < 60) return m + ' min ago';
    const h = Math.floor(m / 60);
    if (h < 24) return h + ' h ago';
    return Math.floor(h / 24) + ' j ago';
  }

  function fullTs(ts) {
    const d = new Date(ts);
    return Number.isNaN(d.getTime()) ? String(ts) : d.toLocaleString('fr-FR');
  }

  function statusClass(status) {
    return status === 'error' ? 'is-error' : status === 'warn' ? 'is-warn' : 'is-ok';
  }

  function buildItem(a) {
    const li = el('li', 'act-item');
    const head = el('div', 'act-head');
    head.appendChild(el('span', 'act-tool', a.tool || 'tool'));
    const dot = el('span', 'act-dot ' + statusClass(a.status));
    dot.title = 'statut : ' + (a.status || 'ok');
    const time = el('span', 'act-time', timeAgo(a.ts) + ' · ' + fullTs(a.ts));
    time.title = fullTs(a.ts);
    head.append(dot, time);
    li.appendChild(head);
    li.appendChild(el('p', 'act-summary', a.summary || ''));

    if (a.meta && Object.keys(a.meta).length) {
      const details = el('details', 'act-meta');
      details.appendChild(el('summary', null, 'Détails'));
      details.appendChild(el('pre', 'act-pre', JSON.stringify(a.meta, null, 2)));
      li.appendChild(details);
    }
    return li;
  }

  function render() {
    const list = document.getElementById('act-list');
    if (!list) return;
    list.textContent = '';
    const items = state.items.filter(a => !state.filter || (a.tool || '').toLowerCase().includes(state.filter));
    if (!items.length) {
      list.appendChild(el('li', 'act-empty', state.items.length ? 'Aucune action ne correspond au filtre.' : 'Aucune action pour l’instant.'));
    } else {
      const frag = document.createDocumentFragment();
      for (const a of items) frag.appendChild(buildItem(a));
      list.appendChild(frag);
    }
    const count = document.getElementById('act-count');
    if (count) count.textContent = String(items.length);
  }

  function add(a) {
    if (!a || !a.tool) return;
    const idx = state.items.findIndex(x => x.id === a.id);
    if (idx >= 0) state.items[idx] = a; else state.items.unshift(a);
    if (state.items.length > 300) state.items.length = 300;
    render();
  }

  function setConn(online) {
    state.connected = online;
    const dot = document.getElementById('act-conn');
    if (dot) {
      dot.textContent = online ? 'EN DIRECT' : 'DÉCONNEXION';
      dot.classList.toggle('is-offline', !online);
    }
  }

  let es = null;
  function streamUrl() {
    return state.filter ? '/api/social/activity/stream?tool=' + encodeURIComponent(state.filter) : '/api/social/activity/stream';
  }
  function loadHistory() {
    fetch('/api/social/activity?limit=100' + (state.filter ? '&tool=' + encodeURIComponent(state.filter) : ''), { cache: 'no-store' })
      .then(res => { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); })
      .then(data => { state.items = Array.isArray(data.activity) ? data.activity : []; render(); setConn(true); })
      .catch(() => setConn(false));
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
      try { add(JSON.parse(ev.data)); } catch { /* ignore */ }
    });
    es.onerror = () => { setConn(false); try { es.close(); } catch { /* ignore */ } es = null; setTimeout(connectStream, 4000); };
  }

  function init() {
    const app = document.getElementById('app');
    if (!app) return;

    const wrap = el('div', 'act-page');
    const hdr = el('header', 'act-hero');
    const title = el('div', 'act-title-wrap');
    title.appendChild(el('p', 'act-eyebrow', 'LinkDrop · administration'));
    title.appendChild(el('h1', null, 'Journal de l’agent'));
    title.appendChild(el('p', 'act-lead', 'Chaque outil utilisé, chaque modification, chaque test — en temps réel.'));
    const pill = el('div', 'act-conn', '');
    pill.id = 'act-conn';
    pill.textContent = 'CONNEXION…';
    hdr.append(title, pill);

    const bar = el('div', 'act-bar');
    const input = document.createElement('input');
    input.type = 'search';
    input.placeholder = 'Filtrer un outil… (ex. curl, git, node)';
    input.setAttribute('aria-label', 'Filtrer les actions');
    input.addEventListener('input', () => { state.filter = input.value.trim().toLowerCase(); loadHistory(); connectStream(); });
    const clear = el('button', 'btn btn-ghost act-clear', 'Actualiser');
    clear.type = 'button';
    clear.addEventListener('click', () => { loadHistory(); connectStream(); });
    const count = el('span', 'act-count', '0');
    count.id = 'act-count';
    bar.append(input, clear, count);

    const list = el('ul', 'act-list');
    list.id = 'act-list';
    list.appendChild(el('li', 'act-empty', 'Connexion au journal…'));

    const foot = el('div', 'act-foot');
    foot.appendChild(el('span', null, 'Source : /api/social/activity (SSE) — lecture publique, écriture réservée à l’agent.'));
    foot.appendChild(el('span', null, 'Mise à jour : automatique, sans rechargement.'));

    wrap.append(hdr, bar, list, foot);
    app.appendChild(wrap);

    loadHistory();
    connectStream();
    setInterval(() => { if (!state.connected) loadHistory(); }, 5000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();