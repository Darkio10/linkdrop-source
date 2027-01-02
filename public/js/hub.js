'use strict';
import { initNav, api, toast, formatDate, $ } from './common.js';

initNav();

const path = location.pathname.replace(/\/+$/, '');
const content = $('#hub-content');

function esc(s) {
  const d = document.createElement('div');
  d.textContent = String(s ?? '');
  return d.innerHTML;
}

function postCard(p) {
  return `
    <div class="feature-card" style="margin-bottom:.75rem">
      <div class="dz-hint" style="display:flex;justify-content:space-between">
        <a href="/u/${encodeURIComponent(p.user_id || '')}"><strong>${esc(p.author?.display_name || 'Membre')}</strong></a>
        <span>${formatDate(p.created_at)}</span>
      </div>
      <p style="margin-top:.5rem;white-space:pre-wrap;color:var(--text)">${esc(p.text || '')}</p>
      <div class="dz-hint" style="margin-top:.6rem">♥ ${p.likes || 0} · 💬 ${p.comments || 0} · 🔁 ${p.reposts || 0} · 👁 ${p.view_count || 0}</div>
      <div class="upload-actions" style="margin-top:.5rem">
        <button class="btn btn-ghost" data-like="${esc(p.id)}">♥ Aimer</button>
        <button class="btn btn-ghost" data-save="${esc(p.id)}">🔖 Enregistrer</button>
      </div>
    </div>
  `;
}

function bindPostButtons(root) {
  root.querySelectorAll('[data-like]').forEach(b => b.addEventListener('click', async () => {
    try { const r = await api(`/api/social/posts/${encodeURIComponent(b.dataset.like)}/like`, { method: 'POST' }); toast(r.liked ? 'Aimé' : 'Retiré'); }
    catch (e) { toast(e.message || 'Erreur', 'error'); }
  }));
  root.querySelectorAll('[data-save]').forEach(b => b.addEventListener('click', async () => {
    try { const r = await api(`/api/social/posts/${encodeURIComponent(b.dataset.save)}/save`, { method: 'POST' }); toast(r.saved ? 'Enregistré' : 'Retiré'); }
    catch (e) { toast(e.message || 'Erreur', 'error'); }
  }));
}

async function loadFeed() {
  $('#hub-title').textContent = 'Fil';
  $('#hub-sub').textContent = 'Les dernières publications de la communauté.';
  const data = await api('/api/social/posts?tab=latest&limit=30');
  const posts = data.posts || [];
  content.innerHTML = `
    <div class="upload-card" style="margin-bottom:1rem">
      <form id="post-form">
        <div class="form-row">
          <label class="field">
            <span class="field-label">Nouvelle publication</span>
            <textarea id="post-text" rows="3" style="width:100%;padding:.7rem .9rem;border-radius:10px;border:1px solid var(--border);background:rgba(0,0,0,.25);color:var(--text)" placeholder="Quoi de neuf ?"></textarea>
          </label>
        </div>
        <div class="upload-actions"><button class="btn btn-primary" type="submit">Publier</button></div>
      </form>
    </div>
    ${posts.length ? posts.map(postCard).join('') : '<p class="dz-hint">Aucune publication pour le moment.</p>'}
  `;
  bindPostButtons(content);
  $('#post-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = $('#post-text').value.trim();
    if (!text) return;
    try {
      await api('/api/social/posts', { method: 'POST', body: { text } });
      toast('Publication envoyée');
      loadFeed();
    } catch (err) { toast(err.message || 'Publication impossible', 'error'); }
  });
}

async function loadExplore() {
  $('#hub-title').textContent = 'Explorer';
  $('#hub-sub').textContent = 'Tendances et suggestions de membres.';
  const [posts, sug] = await Promise.all([
    api('/api/social/posts?tab=trending&limit=20').catch(() => ({ posts: [] })),
    api('/api/social/suggestions').catch(() => ({ users: [] })),
  ]);
  content.innerHTML = `
    <h2 style="font-size:1.1rem;margin-bottom:.75rem">Tendances</h2>
    ${(posts.posts || []).length ? posts.posts.map(postCard).join('') : '<p class="dz-hint">Rien à afficher.</p>'}
    <h2 style="font-size:1.1rem;margin:1.5rem 0 .75rem">Membres suggérés</h2>
    <div class="feature-grid">
      ${(sug.users || []).map(u => `<a class="feature-card" href="/u/${encodeURIComponent(u.id)}"><h3>${esc(u.display_name || 'Membre')}</h3><p>${esc(u.bio || '')}</p><p class="dz-hint">${u.counts?.followers || 0} abonné(s) · ${u.counts?.posts || 0} publication(s)</p></a>`).join('') || '<p class="dz-hint">Aucune suggestion.</p>'}
    </div>
  `;
  bindPostButtons(content);
}

async function loadSearch() {
  $('#hub-title').textContent = 'Recherche';
  $('#hub-sub').textContent = 'Membres, publications, communautés, salons et messages.';
  const q = new URLSearchParams(location.search).get('q') || '';
  content.innerHTML = `
    <div class="upload-card" style="margin-bottom:1rem">
      <form id="search-form" style="display:flex;gap:.5rem">
        <input type="search" id="search-input" value="${esc(q)}" placeholder="Rechercher…" style="flex:1;padding:.7rem .9rem;border-radius:10px;border:1px solid var(--border);background:rgba(0,0,0,.25);color:var(--text)" aria-label="Rechercher"/>
        <button class="btn btn-primary" type="submit">Chercher</button>
      </form>
    </div>
    <div id="search-results"></div>
  `;
  $('#search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#search-input').value.trim();
    history.replaceState(null, '', '/search' + (v ? '?q=' + encodeURIComponent(v) : ''));
    runSearch(v);
  });
  runSearch(q);
}

async function runSearch(q) {
  const box = $('#search-results');
  if (!q) { box.innerHTML = '<p class="dz-hint">Saisissez un terme à rechercher.</p>'; return; }
  box.innerHTML = '<p class="dz-hint">Recherche…</p>';
  try {
    const r = await api('/api/social/search?q=' + encodeURIComponent(q));
    const section = (title, items, render) => `<h2 style="font-size:1.05rem;margin:1rem 0 .5rem">${title} (${items.length})</h2>${items.length ? items.map(render).join('') : '<p class="dz-hint">Aucun résultat.</p>'}`;
    box.innerHTML = [
      section('Membres', r.users || [], u => `<a class="feature-card" style="display:block;margin-bottom:.5rem" href="/u/${encodeURIComponent(u.id)}"><strong>${esc(u.display_name)}</strong><p class="dz-hint">${esc(u.bio || '')}</p></a>`),
      section('Publications', r.posts || [], postCard),
      section('Communautés', r.communities || [], c => `<div class="feature-card" style="margin-bottom:.5rem"><strong>${esc(c.name)}</strong><p class="dz-hint">${esc(c.description || '')}</p></div>`),
      section('Salons', r.channels || [], c => `<div class="feature-card" style="margin-bottom:.5rem"><strong># ${esc(c.name)}</strong> <span class="dz-hint">${esc(c.community_name || '')}</span></div>`),
      section('Messages', r.messages || [], m => `<div class="feature-card" style="margin-bottom:.5rem"><p>${esc(m.text || '')}</p><p class="dz-hint">${esc(m.context || '')}</p></div>`),
    ].join('');
    bindPostButtons(box);
  } catch (e) {
    box.innerHTML = '<p class="dz-hint">Erreur pendant la recherche.</p>';
    toast(e.message || 'Erreur', 'error');
  }
}

async function loadCreator() {
  $('#hub-title').textContent = 'Créateurs';
  $('#hub-sub').textContent = 'Classement des membres les plus actifs.';
  const data = await api('/api/social/leaderboard?period=all');
  const list = data.leaderboard || [];
  content.innerHTML = list.length ? `<div class="step-list" style="grid-template-columns:1fr">${list.map(u => `<div class="step"><span class="step-num">#${u.rank}</span><div style="flex:1"><a href="/u/${encodeURIComponent(u.id)}"><strong>${esc(u.display_name)}</strong></a><p class="dz-hint">Niveau ${u.level || 1} · ${u.xp || 0} XP ${u.title ? '· ' + esc(u.title) : ''}</p></div></div>`).join('')}</div>` : '<p class="dz-hint">Aucun classement.</p>';
}

async function loadCalendar() {
  $('#hub-title').textContent = 'Calendrier';
  $('#hub-sub').textContent = 'Événements de la communauté.';
  const data = await api('/api/social/events');
  const events = data.events || [];
  content.innerHTML = events.length ? `<div class="step-list" style="grid-template-columns:1fr">${events.map(ev => `<div class="step"><span class="step-num">📅</span><div style="flex:1"><strong>${esc(ev.title)}</strong><p class="dz-hint">${formatDate(ev.starts_at)}${ev.location ? ' · ' + esc(ev.location) : ''}</p><p>${esc(ev.description || '')}</p><div class="upload-actions" style="margin-top:.5rem"><button class="btn btn-ghost" data-rsvp="${esc(ev.id)}" data-status="going">Participer</button><button class="btn btn-ghost" data-rsvp="${esc(ev.id)}" data-status="interested">Intéressé</button></div></div></div>`).join('')}</div>` : '<p class="dz-hint">Aucun événement à venir.</p>';
  content.querySelectorAll('[data-rsvp]').forEach(b => b.addEventListener('click', async () => {
    try { await api(`/api/social/events/${encodeURIComponent(b.dataset.rsvp)}/rsvp`, { method: 'POST', body: { status: b.dataset.status } }); toast('Réponse enregistrée'); }
    catch (e) { toast(e.message || 'Erreur', 'error'); }
  }));
}

async function loadJoin() {
  $('#hub-title').textContent = 'Rejoindre';
  const code = location.pathname.split('/')[2] || '';
  $('#hub-sub').textContent = 'Invitation de communauté';
  if (!code) { content.innerHTML = '<p class="dz-hint">Invitation invalide.</p>'; return; }
  try {
    const inv = await api('/api/social/invites/' + encodeURIComponent(code));
    const c = inv.invite?.community;
    content.innerHTML = `<div class="upload-card"><h2>${esc(c?.name || 'Communauté')}</h2><p class="dz-hint">${esc(c?.description || '')}</p><div class="upload-actions"><button class="btn btn-primary" id="join-btn">Rejoindre</button></div></div>`;
    $('#join-btn').addEventListener('click', async () => {
      try { await api('/api/social/invites/' + encodeURIComponent(code), { method: 'POST' }); toast('Vous avez rejoint la communauté'); setTimeout(() => { location.href = '/chat'; }, 500); }
      catch (e) { toast(e.message || 'Erreur', 'error'); }
    });
  } catch (e) {
    content.innerHTML = '<p class="dz-hint">Invitation introuvable ou expirée.</p>';
  }
}

(async () => {
  try {
    if (path === '/feed') await loadFeed();
    else if (path === '/explore') await loadExplore();
    else if (path === '/search') await loadSearch();
    else if (path === '/creator') await loadCreator();
    else if (path === '/calendar') await loadCalendar();
    else if (path.startsWith('/join/')) await loadJoin();
    else { $('#hub-title').textContent = 'Communauté'; content.innerHTML = '<p class="dz-hint">Page introuvable.</p>'; }
  } catch (e) {
    console.error(e);
    content.innerHTML = '<p class="dz-hint">Erreur de chargement.</p>';
    toast(e.message || 'Erreur', 'error');
  }
})();
