'use strict';
import { initNav, api, getToken, toast, formatDate, $ } from './common.js';

initNav();

const box = $('#adm-content');

function esc(s) {
  const d = document.createElement('div');
  d.textContent = String(s ?? '');
  return d.innerHTML;
}

async function init() {
  if (!getToken()) {
    box.innerHTML = '<div class="upload-card"><p class="dz-hint">Connectez-vous avec un compte administrateur.</p><div class="upload-actions"><a class="btn btn-primary" href="/login">Se connecter</a></div></div>';
    return;
  }
  try {
    const stats = (await api('/api/social/admin/stats')).stats;
    const [usersRes, reportsRes, logsRes] = await Promise.all([
      api('/api/social/admin/users').catch(() => ({ users: [] })),
      api('/api/social/admin/reports').catch(() => ({ reports: [] })),
      api('/api/social/admin/logs').catch(() => ({ logs: [] })),
    ]);
    const users = usersRes.users || [];
    const reports = reportsRes.reports || [];
    const logs = logsRes.logs || [];

    const pill = (l, v) => `<span class="meta-pill">${esc(l)} : ${esc(v)}</span>`;
    box.innerHTML = `
      <div class="upload-card" style="margin-bottom:1rem">
        <div class="result-meta" style="justify-content:flex-start">
          ${pill('Membres', stats.users)}${pill('Actifs 7j', stats.active_users)}${pill('Publications', stats.posts)}
          ${pill('Messages', stats.messages)}${pill('Communautés', stats.communities)}${pill('Signalements ouverts', stats.reports_open)}
          ${pill('En ligne', stats.online)}${pill('Sessions', stats.sessions)}
        </div>
      </div>

      <h2 style="font-size:1.15rem;margin:1rem 0 .6rem">Signalements (${reports.length})</h2>
      ${reports.length ? reports.map(r => `
        <div class="feature-card" style="margin-bottom:.5rem">
          <div class="dz-hint" style="display:flex;justify-content:space-between"><span>${esc(r.target_type)} · ${esc(r.status)}</span><span>${formatDate(r.created_at)}</span></div>
          <p style="color:var(--text);margin-top:.35rem">${esc(r.reason || '')} — ${esc(r.details || '')}</p>
          <p class="dz-hint">Cible : ${esc(r.target?.text || r.target?.display_name || r.target?.name || r.target_id)} · par ${esc(r.reporter_name || '')}</p>
          ${r.status === 'open' ? `<div class="upload-actions" style="margin-top:.5rem">
            <button class="btn btn-ghost" data-report="${esc(r.id)}" data-status="dismissed">Ignorer</button>
            <button class="btn btn-primary" data-report="${esc(r.id)}" data-status="resolved" data-action="delete_content">Supprimer le contenu</button>
          </div>` : ''}
        </div>`).join('') : '<p class="dz-hint">Aucun signalement.</p>'}

      <h2 style="font-size:1.15rem;margin:1.5rem 0 .6rem">Membres (${users.length})</h2>
      <div class="step-list" style="grid-template-columns:1fr">
        ${users.map(u => `<div class="step"><span class="step-num">${esc((u.display_name || '?').slice(0, 1).toUpperCase())}</span><div style="flex:1"><strong>${esc(u.display_name || u.email)}</strong> <span class="dz-hint">${esc(u.email || '')} · ${esc(u.role || 'user')}${u.suspended ? ' · suspendu' : ''}</span><div class="upload-actions" style="margin-top:.4rem">${u.suspended ? `<button class="btn btn-ghost" data-user="${esc(u.id)}" data-suspended="0">Réactiver</button>` : `<button class="btn btn-ghost" data-user="${esc(u.id)}" data-suspended="1">Suspendre</button>`}</div></div></div>`).join('')}
      </div>

      <h2 style="font-size:1.15rem;margin:1.5rem 0 .6rem">Journal de modération</h2>
      ${logs.length ? `<div class="act-list-new" style="margin-top:0">${logs.slice(0, 50).map(l => `<li class="act-row"><span class="act-badge">${esc(l.action || '')}</span><span class="act-summary">${esc(l.details || '')}</span><span class="act-time">${formatDate(l.created_at)}</span></li>`).join('')}</div>` : '<p class="dz-hint">Aucune action.</p>'}
    `;

    box.querySelectorAll('[data-report]').forEach(btn => btn.addEventListener('click', async () => {
      try {
        await api(`/api/social/admin/reports/${encodeURIComponent(btn.dataset.report)}`, { method: 'PATCH', body: { status: btn.dataset.status, action: btn.dataset.action || undefined } });
        toast('Signalement traité');
        init();
      } catch (e) { toast(e.message || 'Erreur', 'error'); }
    }));
    box.querySelectorAll('[data-user]').forEach(btn => btn.addEventListener('click', async () => {
      try {
        await api(`/api/social/admin/users/${encodeURIComponent(btn.dataset.user)}`, { method: 'PATCH', body: { suspended: btn.dataset.suspended === '1' } });
        toast(btn.dataset.suspended === '1' ? 'Membre suspendu' : 'Membre réactivé');
        init();
      } catch (e) { toast(e.message || 'Erreur', 'error'); }
    }));
  } catch (e) {
    console.error(e);
    box.innerHTML = `<div class="upload-card"><p class="dz-hint">${esc(e.status === 403 ? 'Accès administrateur requis.' : 'Erreur de chargement.')}</p></div>`;
  }
}

init();
