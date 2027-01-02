'use strict';
import { api, initNav, toast, formatBytes, formatDate, APP_ID, $ } from './common.js';

initNav();

function esc(s) {
  const d = document.createElement('div');
  d.textContent = String(s ?? '');
  return d.innerHTML;
}

async function load() {
  const grid = $('#browse-grid');
  try {
    const q = encodeURIComponent(JSON.stringify({ visibility: 'public' }));
    const rows = await api(`/api/apps/${APP_ID}/entities/Transfer?q=${q}&sort=-created_date&limit=60`);
    const list = Array.isArray(rows) ? rows : [];
    if (!list.length) {
      grid.innerHTML = '<p class="dz-hint">Aucun transfert public pour le moment.</p>';
      return;
    }
    grid.innerHTML = list.map(t => `
      <a class="feature-card" href="/t/${encodeURIComponent(t.code || t.id)}">
        <div class="feature-icon">📁</div>
        <h3>${esc(t.title || 'Transfert')}</h3>
        <p>${esc(t.description || 'Sans description')}</p>
        <p class="dz-hint" style="margin-top:.75rem">
          ${t.file_count || 0} fichier(s) · ${formatBytes(t.total_size || 0)} · ${t.download_count || 0} téléch.
          ${t.has_password ? ' · 🔒' : ''}
        </p>
        <p class="dz-hint">${formatDate(t.created_date)}</p>
      </a>
    `).join('');
  } catch (e) {
    console.error(e);
    grid.innerHTML = '<p class="dz-hint">Impossible de charger les transferts.</p>';
    toast(e.message || 'Erreur de chargement', 'error');
  }
}

load();
