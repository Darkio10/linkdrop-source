'use strict';
import { initNav, serverFn, toast, formatBytes, formatDate, $ } from './common.js';

initNav();

const GET_BY_CODE = '819540823b4bf88756edfb2ec12022c2c27de3bd89ca7b9f5beb8c1f21d8e505';
const root = $('#transfer-root');
const code = decodeURIComponent((location.pathname.split('/')[2] || '').split('?')[0]);
let password = '';

function esc(s) {
  const d = document.createElement('div');
  d.textContent = String(s ?? '');
  return d.innerHTML;
}

function fileRow(t, f) {
  const canInline = ['image', 'video', 'audio', 'pdf'].includes(f.category);
  const p = password ? `&p=${encodeURIComponent(password)}` : '';
  const dl = `/api/download?code=${encodeURIComponent(t.code)}&file=${encodeURIComponent(f.id)}${p}`;
  return `
    <div class="step" style="align-items:center">
      <span class="step-num">${esc((f.name || '').split('.').pop().toUpperCase().slice(0, 4) || 'FILE')}</span>
      <div style="flex:1;min-width:0">
        <h3 style="font-size:1rem;word-break:break-all">${esc(f.name)}</h3>
        <p class="dz-hint">${formatBytes(f.size)} · ${esc(f.mime || '')}</p>
      </div>
      <a class="btn btn-primary" href="${dl}" rel="noopener">Télécharger</a>
      ${canInline ? `<a class="btn btn-ghost" href="${dl}&inline=1" target="_blank" rel="noopener">Aperçu</a>` : ''}
    </div>
  `;
}

async function load(pwd = '') {
  if (!code) { root.innerHTML = '<h1 class="page-title">Transfert introuvable</h1>'; return; }
  root.innerHTML = '<p class="dz-hint">Chargement du transfert…</p>';
  try {
    const res = await serverFn(GET_BY_CODE, { code, password: pwd || undefined });
    if (res.status === 'ok') {
      password = pwd;
      const t = res.transfer;
      const files = res.files || [];
      root.innerHTML = `
        <div class="upload-card">
          <h1 class="page-title">${esc(t.title || 'Transfert')}</h1>
          <p class="dz-hint">${esc(t.description || '')}</p>
          <div class="result-meta" style="justify-content:flex-start;margin:1rem 0">
            <span class="meta-pill">${files.length} fichier(s)</span>
            <span class="meta-pill">${formatBytes(t.total_size || 0)}</span>
            <span class="meta-pill">Expire : ${formatDate(t.expires_at)}</span>
            <span class="meta-pill">${t.download_count || 0} téléchargement(s)</span>
          </div>
          <div class="step-list" style="grid-template-columns:1fr">
            ${files.map(f => fileRow(t, f)).join('')}
          </div>
        </div>
      `;
    } else if (res.status === 'locked' || res.status === 'wrong_password') {
      root.innerHTML = `
        <div class="upload-card" style="max-width:420px;margin:2rem auto">
          <h1 class="page-title">Transfert protégé</h1>
          <p class="dz-hint">${res.status === 'wrong_password' ? 'Mot de passe incorrect.' : 'Ce transfert nécessite un mot de passe.'}</p>
          <form id="pw-form">
            <div class="form-row">
              <label class="field">
                <span class="field-label">Mot de passe</span>
                <input type="password" id="pw" autocomplete="off" required/>
              </label>
            </div>
            <div class="upload-actions">
              <button class="btn btn-primary" type="submit">Déverrouiller</button>
            </div>
          </form>
        </div>
      `;
      $('#pw-form').addEventListener('submit', (e) => {
        e.preventDefault();
        load($('#pw').value);
      });
    } else if (res.status === 'expired') {
      root.innerHTML = '<div class="upload-card"><h1 class="page-title">Transfert expiré</h1><p class="dz-hint">Ce lien n\'est plus actif.</p></div>';
    } else if (res.status === 'limit_reached') {
      root.innerHTML = '<div class="upload-card"><h1 class="page-title">Limite atteinte</h1><p class="dz-hint">Le nombre maximal de téléchargements a été atteint.</p></div>';
    } else {
      root.innerHTML = '<div class="upload-card"><h1 class="page-title">Transfert introuvable</h1><p class="dz-hint">Ce lien n\'existe pas ou a été supprimé.</p></div>';
    }
  } catch (e) {
    console.error(e);
    root.innerHTML = '<div class="upload-card"><h1 class="page-title">Erreur</h1><p class="dz-hint">Impossible de charger le transfert.</p></div>';
    toast(e.message || 'Erreur', 'error');
  }
}

load();
