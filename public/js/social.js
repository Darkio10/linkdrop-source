'use strict';
import { initNav, api, toast, formatDate, $ } from './common.js';

initNav();

const path = location.pathname.replace(/\/+$/, '') || '/';
const box = $('#soc-content');

function esc(s) {
  const d = document.createElement('div');
  d.textContent = String(s ?? '');
  return d.innerHTML;
}

async function loadProfile(uid) {
  $('#soc-title').textContent = 'Profil';
  $('#soc-sub').textContent = '';
  try {
    const data = await api(`/api/social/users/${encodeURIComponent(uid)}`);
    const u = data.user;
    const posts = u.posts || [];
    box.innerHTML = `
      <div class="upload-card" style="margin-bottom:1rem">
        <h2 class="page-title" style="font-size:1.5rem">${esc(u.display_name || 'Membre')} ${u.verified ? '✓' : ''}</h2>
        <p class="dz-hint">${esc(u.title || '')} · ${esc(u.bio || '')}</p>
        <div class="result-meta" style="justify-content:flex-start;margin-top:.75rem">
          <span class="meta-pill">${u.counts?.followers || 0} abonné(s)</span>
          <span class="meta-pill">${u.counts?.following || 0} abonnement(s)</span>
          <span class="meta-pill">${u.counts?.posts || 0} publication(s)</span>
          <span class="meta-pill">Niveau ${u.level || 1} · ${u.xp || 0} XP</span>
        </div>
        <div class="upload-actions" style="margin-top:.75rem">
          <button class="btn btn-primary" id="follow-btn">${u.following ? 'Ne plus suivre' : 'Suivre'}</button>
          <button class="btn btn-ghost" id="block-btn">${u.blocked ? 'Débloquer' : 'Bloquer'}</button>
        </div>
      </div>
      ${posts.length ? posts.map(p => `<div class="feature-card" style="margin-bottom:.5rem"><p style="color:var(--text);white-space:pre-wrap">${esc(p.text || '')}</p><p class="dz-hint">${formatDate(p.created_at)} · ♥ ${p.likes || 0} · 💬 ${p.comments || 0}</p></div>`).join('') : '<p class="dz-hint">Aucune publication.</p>'}
    `;
    $('#follow-btn').addEventListener('click', async () => {
      try { const r = await api(`/api/social/users/${encodeURIComponent(uid)}/follow`, { method: 'POST' }); toast(r.requested ? 'Demande envoyée' : r.following ? 'Abonné' : 'Désabonné'); loadProfile(uid); }
      catch (e) { toast(e.message || 'Erreur', 'error'); }
    });
    $('#block-btn').addEventListener('click', async () => {
      try { const r = await api(`/api/social/users/${encodeURIComponent(uid)}/block`, { method: 'POST' }); toast(r.blocked ? 'Bloqué' : 'Débloqué'); loadProfile(uid); }
      catch (e) { toast(e.message || 'Erreur', 'error'); }
    });
  } catch (e) {
    box.innerHTML = '<p class="dz-hint">Profil introuvable.</p>';
  }
}

async function loadNotifications() {
  $('#soc-title').textContent = 'Notifications';
  $('#soc-sub').textContent = 'Vos dernières notifications.';
  try {
    const data = await api('/api/social/notifications');
    const list = data.notifications || [];
    box.innerHTML = `
      <div class="upload-actions" style="margin-bottom:.75rem"><button class="btn btn-ghost" id="read-all">Tout marquer comme lu</button></div>
      ${list.length ? list.map(n => `<div class="feature-card" style="margin-bottom:.5rem;${n.read ? '' : 'border-color:var(--primary)'}"><div class="dz-hint" style="display:flex;justify-content:space-between"><span>${esc(n.type || 'info')}</span><span>${formatDate(n.created_at)}</span></div><p style="color:var(--text)">${esc(n.text || '')}</p></div>`).join('') : '<p class="dz-hint">Aucune notification.</p>'}
    `;
    $('#read-all').addEventListener('click', async () => {
      try { await api('/api/social/notifications/read-all', { method: 'POST' }); toast('Notifications lues'); loadNotifications(); }
      catch (e) { toast(e.message || 'Erreur', 'error'); }
    });
  } catch (e) { box.innerHTML = '<p class="dz-hint">Connectez-vous pour voir vos notifications.</p>'; }
}

async function loadCollections() {
  $('#soc-title').textContent = 'Collections';
  $('#soc-sub').textContent = 'Regroupez vos publications.';
  try {
    const data = await api('/api/social/collections');
    const cols = data.collections || [];
    box.innerHTML = `
      <div class="upload-card" style="margin-bottom:1rem">
        <form id="col-form" style="display:flex;gap:.5rem;flex-wrap:wrap">
          <input type="text" id="col-name" placeholder="Nom de la collection" style="flex:1;min-width:200px;padding:.7rem .9rem;border-radius:10px;border:1px solid var(--border);background:rgba(0,0,0,.25);color:var(--text)"/>
          <button class="btn btn-primary" type="submit">Créer</button>
        </form>
      </div>
      <div class="feature-grid">${cols.length ? cols.map(c => `<div class="feature-card"><h3>${esc(c.name)}</h3><p>${esc(c.description || '')}</p><p class="dz-hint">${c.post_count || 0} publication(s) · ${esc(c.visibility || 'private')}</p></div>`).join('') : '<p class="dz-hint">Aucune collection.</p>'}</div>
    `;
    $('#col-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = $('#col-name').value.trim();
      if (name.length < 2) { toast('Nom trop court', 'error'); return; }
      try { await api('/api/social/collections', { method: 'POST', body: { name } }); toast('Collection créée'); loadCollections(); }
      catch (err) { toast(err.message || 'Erreur', 'error'); }
    });
  } catch (e) { box.innerHTML = '<p class="dz-hint">Connectez-vous pour gérer vos collections.</p>'; }
}

async function loadCommunity() {
  $('#soc-title').textContent = 'Communautés';
  $('#soc-sub').textContent = 'Les espaces de discussion.';
  try {
    const boot = await api('/api/social/bootstrap');
    const comms = boot.communities || [];
    box.innerHTML = `<div class="feature-grid">${comms.map(c => `<div class="feature-card"><h3>${esc(c.name)}</h3><p>${esc(c.description || '')}</p><p class="dz-hint">${c.member_count || 0} membre(s) · ${(c.channels || []).length} salon(s)</p><div class="upload-actions" style="margin-top:.5rem"><a class="btn btn-ghost" href="/chat?channel=${encodeURIComponent((c.channels || [])[0]?.id || '')}">Ouvrir le chat</a></div></div>`).join('') || '<p class="dz-hint">Aucune communauté.</p>'}</div>`;
  } catch (e) { box.innerHTML = '<p class="dz-hint">Communautés indisponibles.</p>'; }
}

(async () => {
  try {
    if (path.startsWith('/u/')) await loadProfile(decodeURIComponent(path.split('/')[2] || ''));
    else if (path === '/notifications') await loadNotifications();
    else if (path === '/collections') await loadCollections();
    else if (path === '/community') await loadCommunity();
    else if (path === '/moderation') { location.href = '/admin'; }
    else { $('#soc-title').textContent = 'Communauté'; box.innerHTML = '<p class="dz-hint">Page introuvable.</p>'; }
  } catch (e) {
    console.error(e);
    box.innerHTML = '<p class="dz-hint">Erreur de chargement.</p>';
    toast(e.message || 'Erreur', 'error');
  }
})();
