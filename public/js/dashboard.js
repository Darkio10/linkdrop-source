'use strict';
import { initNav, api, getToken, getUser, setToken, setUser, toast, formatBytes, formatDate, APP_ID, $ } from './common.js';

initNav();

function esc(s) {
  const d = document.createElement('div');
  d.textContent = String(s ?? '');
  return d.innerHTML;
}

async function init() {
  if (!getToken()) {
    location.href = '/login';
    return;
  }
  let u = getUser();
  if (!u) {
    try {
      u = await api(`/api/apps/${APP_ID}/entities/User/me`);
      setUser(u);
    } catch { /* ignore */ }
  }
  $('#dash-user').textContent = u ? `Connecté en tant que ${u.display_name || u.full_name || u.email}` : 'Connecté';

  const logout = $('#logout-btn');
  logout.hidden = false;
  logout.addEventListener('click', async () => {
    try { await api('/api/apps/auth/logout', { method: 'POST' }); } catch { /* ignore */ }
    setToken(null); setUser(null);
    location.href = '/';
  });

  try {
    const q = encodeURIComponent(JSON.stringify({ created_by_id: u?.id }));
    const rows = await api(`/api/apps/${APP_ID}/entities/Transfer?q=${q}&sort=-created_date&limit=200`);
    const list = Array.isArray(rows) ? rows : [];
    const totalSize = list.reduce((s, t) => s + (Number(t.total_size) || 0), 0);
    const totalDl = list.reduce((s, t) => s + (Number(t.download_count) || 0), 0);
    $('#stat-total').textContent = `${list.length} transfert(s)`;
    $('#stat-size').textContent = formatBytes(totalSize);
    $('#stat-dl').textContent = `${totalDl} téléchargement(s)`;

    const grid = $('#dash-list');
    if (!list.length) {
      grid.innerHTML = '<p class="dz-hint">Aucun transfert pour le moment. <a href="/">Créer un transfert</a>.</p>';
      return;
    }
    grid.innerHTML = list.map(t => `
      <div class="feature-card">
        <div class="feature-icon">${t.visibility === 'public' ? '🌐' : '🔒'}</div>
        <h3 style="word-break:break-word">${esc(t.title || 'Transfert')}</h3>
        <p>${esc(t.description || 'Sans description')}</p>
        <p class="dz-hint" style="margin-top:.6rem">
          ${t.file_count || 0} fichier(s) · ${formatBytes(t.total_size || 0)} · ${t.download_count || 0} téléch.
          ${t.has_password ? ' · 🔒 mot de passe' : ''}
        </p>
        <p class="dz-hint">${formatDate(t.created_date)}${t.expires_at ? ' · expire ' + formatDate(t.expires_at) : ''}</p>
        <div class="upload-actions" style="margin-top:.75rem">
          ${t.code ? `<a class="btn btn-primary" href="/t/${encodeURIComponent(t.code)}">Ouvrir</a>
          <button class="btn btn-ghost" data-copy="${esc(location.origin + '/t/' + encodeURIComponent(t.code))}">Copier le lien</button>` : ''}
        </div>
      </div>
    `).join('');
    grid.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(btn.dataset.copy); toast('Lien copié'); }
        catch { toast('Impossible de copier', 'error'); }
      });
    });
  } catch (e) {
    console.error(e);
    $('#dash-list').innerHTML = '<p class="dz-hint">Impossible de charger vos transferts.</p>';
    toast(e.message || 'Erreur', 'error');
  }
}

init();
