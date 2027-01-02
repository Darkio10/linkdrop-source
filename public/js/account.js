'use strict';
import { initNav, api, getToken, getUser, setUser, toast, APP_ID, $ } from './common.js';

initNav();

const path = location.pathname.replace(/\/+$/, '') || '/';
const box = $('#acc-content');

function esc(s) {
  const d = document.createElement('div');
  d.textContent = String(s ?? '');
  return d.innerHTML;
}

async function loadSettings() {
  $('#acc-title').textContent = 'Paramètres';
  $('#acc-sub').textContent = 'Profil, mot de passe et préférences.';
  if (!getToken()) {
    box.innerHTML = '<div class="upload-card"><p class="dz-hint">Connectez-vous pour modifier vos paramètres.</p><div class="upload-actions"><a class="btn btn-primary" href="/login">Se connecter</a></div></div>';
    return;
  }
  let me = null;
  try { me = (await api('/api/social/me')).user; } catch { /* ignore */ }
  if (!me) me = {};
  box.innerHTML = `
    <div class="upload-card" style="margin-bottom:1rem">
      <h2 style="font-size:1.1rem;margin-bottom:.75rem">Profil</h2>
      <form id="profile-form">
        <div class="form-row">
          <label class="field"><span class="field-label">Pseudo</span><input type="text" id="display_name" value="${esc((me.display_name || me.full_name || '').replace(/"/g, '&quot;'))}" maxlength="40"/></label>
          <label class="field"><span class="field-label">Bio</span><input type="text" id="bio" value="${esc((me.bio || '').replace(/"/g, '&quot;'))}" maxlength="300"/></label>
        </div>
        <div class="upload-actions"><button class="btn btn-primary" type="submit">Enregistrer le profil</button></div>
        <p class="dz-hint" id="profile-msg" aria-live="polite" style="margin-top:.5rem"></p>
      </form>
    </div>
    <div class="upload-card">
      <h2 style="font-size:1.1rem;margin-bottom:.75rem">Compte et sécurité</h2>
      <form id="pw-form">
        <div class="form-row">
          <label class="field"><span class="field-label">Mot de passe actuel</span><input type="password" id="current_password" autocomplete="current-password"/></label>
          <label class="field"><span class="field-label">Nouveau mot de passe (8 caractères min.)</span><input type="password" id="new_password" autocomplete="new-password"/></label>
        </div>
        <div class="upload-actions"><button class="btn btn-primary" type="submit">Changer le mot de passe</button></div>
        <p class="dz-hint" id="pw-msg" aria-live="polite" style="margin-top:.5rem"></p>
      </form>
    </div>
  `;
  $('#profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const r = await api('/api/social/me', { method: 'PATCH', body: { display_name: $('#display_name').value.trim(), bio: $('#bio').value.trim() } });
      if (r.user) setUser({ ...(getUser() || {}), display_name: r.user.display_name });
      $('#profile-msg').textContent = 'Profil enregistré.';
      toast('Profil enregistré');
    } catch (err) { $('#profile-msg').textContent = err.message || 'Erreur'; toast(err.message || 'Erreur', 'error'); }
  });
  $('#pw-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await api(`/api/apps/${APP_ID}/auth/change-password`, { method: 'POST', body: { current_password: $('#current_password').value, new_password: $('#new_password').value } });
      $('#pw-msg').textContent = 'Mot de passe changé.';
      toast('Mot de passe changé');
      $('#pw-form').reset();
    } catch (err) { $('#pw-msg').textContent = err.message || 'Erreur'; toast(err.message || 'Erreur', 'error'); }
  });
}

async function loadHelp() {
  $('#acc-title').textContent = 'Aide';
  $('#acc-sub').textContent = 'Questions fréquentes.';
  try {
    const data = await api('/api/social/help');
    box.innerHTML = (data.topics || []).map(t => `<details class="feature-card" style="margin-bottom:.5rem"><summary style="cursor:pointer;font-weight:700;color:var(--text)">${esc(t.q)}</summary><p style="margin-top:.5rem">${esc(t.a)}</p></details>`).join('');
  } catch (e) { box.innerHTML = '<p class="dz-hint">Aide indisponible.</p>'; }
}

async function loadStatus() {
  $('#acc-title').textContent = 'Statut';
  $('#acc-sub').textContent = 'État de la plateforme et de l\'IA.';
  const [st, ai] = await Promise.all([
    api('/api/social/status').catch(() => null),
    api('/api/social/ai/status').catch(() => null),
  ]);
  const pill = (label, value) => `<span class="meta-pill">${esc(label)} : ${esc(value)}</span>`;
  box.innerHTML = `<div class="upload-card"><div class="result-meta" style="justify-content:flex-start">
    ${pill('En ligne', st?.online ?? '—')}
    ${pill('Membres', st?.users ?? '—')}
    ${pill('Communautés', st?.communities ?? '—')}
    ${pill('Publications', st?.posts ?? '—')}
    ${pill('Messages', st?.messages ?? '—')}
    ${pill('Version', st?.version ?? '—')}
  </div><div class="result-meta" style="justify-content:flex-start;margin-top:.5rem">
    ${pill('IA', ai?.configured ? 'configurée' : 'non configurée')}
    ${pill('Fournisseur', ai?.provider ?? '—')}
    ${pill('Modèle', ai?.model ?? '—')}
    ${pill('Streaming', ai?.streaming ? 'oui' : 'non')}
  </div></div>`;
}

async function loadLeaderboard() {
  $('#acc-title').textContent = 'Classement';
  $('#acc-sub').textContent = 'Les membres les plus actifs.';
  try {
    const data = await api('/api/social/leaderboard?period=all');
    const list = data.leaderboard || [];
    box.innerHTML = list.length ? `<div class="step-list" style="grid-template-columns:1fr">${list.map(u => `<div class="step"><span class="step-num">#${u.rank}</span><div style="flex:1"><a href="/u/${encodeURIComponent(u.id)}"><strong>${esc(u.display_name)}</strong></a><p class="dz-hint">Niveau ${u.level || 1} · ${u.xp || 0} XP ${u.title ? '· ' + esc(u.title) : ''}</p></div></div>`).join('')}</div>` : '<p class="dz-hint">Aucun classement.</p>';
  } catch (e) { box.innerHTML = '<p class="dz-hint">Classement indisponible.</p>'; }
}

(async () => {
  try {
    if (path === '/settings') await loadSettings();
    else if (path === '/help') await loadHelp();
    else if (path === '/status') await loadStatus();
    else if (path === '/leaderboard') await loadLeaderboard();
    else { $('#acc-title').textContent = 'Compte'; box.innerHTML = '<p class="dz-hint">Page introuvable.</p>'; }
  } catch (e) {
    console.error(e);
    box.innerHTML = '<p class="dz-hint">Erreur de chargement.</p>';
    toast(e.message || 'Erreur', 'error');
  }
})();
