/* ============================================================
   LinkDrop — Compte : paramètres, confidentialité, sécurité,
   notifications, apparence, assistant IA, aide, statut, classement.
   ============================================================ */
(function () {
  'use strict';
  const D = window.LD;
  const { $, $$, icon, esc, timeAgo, initials, social, toast } = D;

  let ME = null, BOOT = null, PAGE = 'settings', TAB = 'profile';
  let PREFS = {}, PRIVACY = {}, AI_MSGS = [], AI_BUSY = false, LB_PERIOD = 'all', statusTimer = null;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  const fail = e => toast(e?.message || 'Une erreur est survenue', 'err');
  const av = (u, cls = 'avatar') => (u && u.avatar)
    ? `<span class="${cls} av-img"><img src="${esc(u.avatar)}" alt="${esc(u.display_name || '')}" loading="lazy"/></span>`
    : `<span class="${cls}">${esc(initials(u?.display_name || 'M'))}</span>`;
  const prettyDT = iso => { const d = new Date(iso); return isNaN(d) ? '—' : d.toLocaleString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };

  async function init() {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    PAGE = path === '/help' ? 'help' : path === '/status' ? 'status' : path === '/leaderboard' ? 'leaderboard' : 'settings';
    try {
      const shellUser = await D.renderShell(PAGE, {});
      BOOT = await social('bootstrap').catch(() => ({}));
      ME = { ...shellUser, ...(BOOT.me || {}) };
      window.LD_USER = ME;
      PREFS = { messages: true, follows: true, likes: true, comments: true, mentions: true, communities: true, system: true, ...(ME.notif_prefs || {}) };
      PRIVACY = { show_online: true, allow_dm: true, discoverable: true, ...(ME.privacy || {}) };
    } catch (e) {
      if (e && (e.message === 'no token' || e.status === 401)) return;
      console.error('[account]', e);
      const c = $('#content');
      if (c) c.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Impossible de charger la page</h3><p>${esc(e.message)}</p><button class="btn btn-primary" onclick="location.reload()">${icon('refresh')} Réessayer</button></div>`;
      return;
    }
    const params = new URLSearchParams(location.search);
    if (PAGE === 'settings') { if (params.get('tab')) TAB = params.get('tab'); return renderSettings(); }
    if (PAGE === 'help') return renderHelp();
    if (PAGE === 'status') return renderStatus();
    if (PAGE === 'leaderboard') return renderLeaderboard();
  }

  async function reloadMe() {
    const r = await social('me');
    ME = { ...ME, ...r.user }; window.LD_USER = ME;
    PREFS = { messages: true, follows: true, likes: true, comments: true, mentions: true, communities: true, system: true, ...(ME.notif_prefs || {}) };
    PRIVACY = { show_online: true, allow_dm: true, discoverable: true, ...(ME.privacy || {}) };
  }

  /* ============================================================
     PARAMÈTRES
     ============================================================ */
  const TABS = [
    ['profile', 'Profil public', 'user'],
    ['security', 'Compte & sécurité', 'shield'],
    ['notifications', 'Notifications', 'bell'],
    ['privacy', 'Confidentialité', 'lock'],
    ['history', 'Historique', 'clock'],
    ['appearance', 'Apparence', 'palette'],
    ['ai', 'Assistant IA', 'bot'],
  ];

  function renderSettings() {
    if (!TABS.some(t => t[0] === TAB)) TAB = 'profile';
    const c = $('#content');
    c.innerHTML = `
      <div class="page-head">
        <div><h1>Paramètres</h1><p>Gérez votre profil, votre sécurité, vos notifications et votre confidentialité.</p></div>
        <div class="page-head-actions"><a class="btn btn-ghost btn-sm" href="/u/${esc(ME.id)}">${icon('user')} Voir mon profil</a></div>
      </div>
      <div class="settings-layout">
        <nav class="settings-nav card" id="settingsNav">${TABS.map(([id, label, ic]) => `<button class="snav-item ${TAB === id ? 'active' : ''}" data-stab="${id}">${icon(ic)}<span>${label}</span></button>`).join('')}</nav>
        <div class="settings-body" id="settingsBody"></div>
      </div>`;
    $$('#settingsNav [data-stab]').forEach(b => b.onclick = () => {
      TAB = b.dataset.stab; $$('#settingsNav [data-stab]').forEach(x => x.classList.toggle('active', x === b));
      try { history.replaceState(null, '', '/settings?tab=' + TAB); } catch { }
      renderSettingsTab();
    });
    renderSettingsTab();
  }

  function renderSettingsTab() {
    const body = $('#settingsBody'); if (!body) return;
    if (TAB === 'profile') return renderProfileTab(body);
    if (TAB === 'security') return renderSecurityTab(body);
    if (TAB === 'notifications') return renderNotificationsTab(body);
    if (TAB === 'privacy') return renderPrivacyTab(body);
    if (TAB === 'history') return renderHistoryTab(body);
    if (TAB === 'appearance') return renderAppearanceTab(body);
    if (TAB === 'ai') return renderAiTab(body);
  }

  /* ---------------- Profil ---------------- */
  function renderProfileTab(body) {
    body.innerHTML = `
      <form class="card settings-card" id="profForm">
        <h2>${icon('user')} Profil public</h2>
        <p class="muted">Ces informations sont visibles sur votre page <a href="/u/${esc(ME.id)}">/u/${esc(ME.id)}</a>.</p>
        <div class="profile-edit-head">
          <div class="pe-avatar" id="pfAvatarPreview">${av(ME, 'avatar xl')}</div>
          <div class="pe-avatar-actions">
            <input type="file" id="pfAvatarFile" accept="image/*" hidden/>
            <button type="button" class="btn btn-ghost btn-sm" id="pfPickAvatar">${icon('upload')} Téléverser un avatar</button>
            <small class="muted">PNG, JPG, WEBP ou GIF · 10 Mo max</small>
          </div>
          <div class="pe-banner" id="pfBannerPreview" style="${ME.banner ? `background-image:url('${esc(ME.banner)}')` : ''}">${ME.banner ? '' : `<span>${icon('image')} Bannière</span>`}</div>
        </div>
        <div class="field-row">
          <label class="field"><span>Pseudo</span><input class="input" id="pfName" maxlength="40" value="${esc(ME.display_name || '')}" required/></label>
          <label class="field"><span>Statut</span><input class="input" id="pfStatus" maxlength="60" value="${esc(ME.status || '')}" placeholder="Ex. En ligne, disponible…"/></label>
        </div>
        <label class="field"><span>Bio</span><textarea class="input" id="pfBio" rows="3" maxlength="300" placeholder="Présentez-vous en quelques mots…">${esc(ME.bio || '')}</textarea></label>
        <div class="field-row">
          <label class="field"><span>URL de l'avatar</span><input class="input" id="pfAvatar" maxlength="300" value="${esc(ME.avatar || '')}" placeholder="https://…"/></label>
          <label class="field"><span>URL de la bannière</span><input class="input" id="pfBanner" maxlength="300" value="${esc(ME.banner || '')}" placeholder="https://…"/></label>
        </div>
        <label class="field"><span>Adresse e-mail (non modifiable)</span><input class="input" value="${esc(ME.email || '')}" disabled/></label>
        <div class="form-actions"><button type="submit" class="btn btn-primary">${icon('check')} Enregistrer les modifications</button></div>
      </form>
      <div class="card settings-card">
        <h2>${icon('star')} Niveau & badges</h2>
        <div class="level-row"><div class="level-badge">Niv. ${ME.level || 1}</div><div class="level-info"><b>${ME.xp || 0} XP</b><span>Prochain niveau à ${ME.next_level_xp || 0} XP</span><div class="xp-bar"><span style="width:${ME.level_progress || 0}%"></span></div></div></div>
        <div class="me-badges">${(ME.badges || []).map(b => `<span class="pill">${icon(b.icon || 'star')} ${esc(b.label)}</span>`).join('')}</div>
        <div class="mini-stats" style="margin-top:14px"><div><b>${ME.counts?.posts || 0}</b><span>Publications</span></div><div><b>${ME.counts?.followers || 0}</b><span>Abonnés</span></div><div><b>${ME.counts?.following || 0}</b><span>Abonnements</span></div><div><b>${ME.counts?.messages || 0}</b><span>Messages</span></div></div>
      </div>`;
    const preview = () => {
      const url = $('#pfAvatar', body).value.trim();
      $('#pfAvatarPreview', body).innerHTML = url ? `<span class="avatar xl av-img"><img src="${esc(url)}" alt=""/></span>` : av({ display_name: $('#pfName', body).value }, 'avatar xl');
      const b = $('#pfBanner', body).value.trim();
      const bp = $('#pfBannerPreview', body); bp.style.backgroundImage = b ? `url('${b}')` : ''; bp.innerHTML = b ? '' : `<span>${icon('image')} Bannière</span>`;
    };
    $('#pfAvatar', body).oninput = preview; $('#pfBanner', body).oninput = preview;
    $('#pfPickAvatar', body).onclick = () => $('#pfAvatarFile', body).click();
    $('#pfAvatarFile', body).onchange = async e => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      if (f.size > 10 * 1024 * 1024) { toast('Image trop volumineuse (10 Mo max)', 'err'); return; }
      try { const up = await D.uploadFile(f); $('#pfAvatar', body).value = location.origin + up.url; preview(); toast('Avatar téléversé — cliquez sur Enregistrer'); } catch (err) { fail(err); }
      finally { e.target.value = ''; }
    };
    $('#profForm', body).onsubmit = async e => {
      e.preventDefault();
      const name = $('#pfName', body).value.trim(); if (name.length < 2) return toast('Pseudo trop court', 'err');
      try {
        const r = await social('me', { method: 'PATCH', body: JSON.stringify({ display_name: name, status: $('#pfStatus', body).value.trim(), bio: $('#pfBio', body).value.trim(), avatar: $('#pfAvatar', body).value.trim(), banner: $('#pfBanner', body).value.trim() }) });
        ME = { ...ME, ...r.user }; window.LD_USER = ME; toast('Profil mis à jour'); preview();
      } catch (err) { fail(err); }
    };
  }

  /* ---------------- Sécurité ---------------- */
  function renderSecurityTab(body) {
    body.innerHTML = `
      <div class="card settings-card">
        <h2>${icon('key')} Changer de mot de passe</h2>
        <form id="pwdForm">
          <label class="field"><span>Mot de passe actuel</span><input class="input" type="password" id="pwCur" autocomplete="current-password" required/></label>
          <div class="field-row">
            <label class="field"><span>Nouveau mot de passe (8 caractères min.)</span><input class="input" type="password" id="pwNew" autocomplete="new-password" minlength="8" required/></label>
            <label class="field"><span>Confirmer le nouveau mot de passe</span><input class="input" type="password" id="pwConf" autocomplete="new-password" minlength="8" required/></label>
          </div>
          <div class="form-actions"><button class="btn btn-primary" type="submit">${icon('shieldCheck')} Mettre à jour le mot de passe</button></div>
        </form>
      </div>
      <div class="card settings-card">
        <div class="card-head-row"><h2>${icon('monitor')} Appareils connectés</h2><button class="btn btn-ghost btn-sm" id="revokeOthers">${icon('logout')} Déconnecter les autres appareils</button></div>
        <p class="muted">Sessions actives associées à votre compte. Révoquez celles que vous ne reconnaissez pas.</p>
        <div id="sessionsList" class="session-list"><div class="chat-loading">${icon('refresh')} Chargement…</div></div>
      </div>
      <div class="card settings-card">
        <h2>${icon('download')} Vos données</h2>
        <p class="muted">Téléchargez une copie complète de vos données LinkDrop (profil, publications, commentaires, messages, communautés, abonnements et notifications) au format JSON.</p>
        <button class="btn btn-ghost" id="exportBtn">${icon('download')} Exporter mes données</button>
      </div>
      <div class="card settings-card danger-zone">
        <h2>${icon('alert')} Zone de danger</h2>
        <p class="muted">La suppression de votre compte est <b>définitive</b> : profil, publications, commentaires, messages et abonnements seront effacés et ne pourront pas être restaurés.</p>
        <div class="field-row" style="align-items:flex-end">
          <label class="field"><span>Confirmez avec votre mot de passe</span><input class="input" type="password" id="delPass" autocomplete="current-password" placeholder="Mot de passe actuel"/></label>
          <button class="btn btn-danger" id="deleteAccountBtn">${icon('trash')} Supprimer définitivement mon compte</button>
        </div>
      </div>`;
    $('#pwdForm', body).onsubmit = async e => {
      e.preventDefault();
      const cur = $('#pwCur', body).value, np = $('#pwNew', body).value, cf = $('#pwConf', body).value;
      if (np !== cf) return toast('Les deux mots de passe ne correspondent pas', 'err');
      if (np.length < 8) return toast('Le nouveau mot de passe doit contenir au moins 8 caractères', 'err');
      try { await social('me/password', { method: 'POST', body: JSON.stringify({ current_password: cur, new_password: np }) }); $('#pwdForm', body).reset(); toast('Mot de passe mis à jour'); }
      catch (err) { fail(err); }
    };
    const loadSessions = async () => {
      const el = $('#sessionsList', body); if (!el) return;
      try {
        const r = await social('me/sessions'); const list = r.sessions || [];
        el.innerHTML = list.length ? list.map(s => `<div class="session-row">
          <span class="session-ic">${/mobile|android|iphone/i.test(s.user_agent || '') ? icon('smartphone') : /ipad|tablet/i.test(s.user_agent || '') ? icon('tablet') : icon('monitor')}</span>
          <div class="session-meta"><b>${esc((s.user_agent || 'Appareil inconnu').slice(0, 80))} ${s.current ? '<span class="pill success">Session actuelle</span>' : ''}</b><small>IP ${esc(s.ip || '—')} · connecté ${timeAgo(s.created_at)} · dernière activité ${timeAgo(s.last_seen)}</small></div>
          ${s.current ? '' : `<button class="btn btn-ghost btn-sm" data-revoke="${esc(s.id)}">Révoquer</button>`}
        </div>`).join('') : '<small class="muted">Aucune session enregistrée.</small>';
        $$('[data-revoke]', el).forEach(b => b.onclick = async () => { try { await social('me/sessions/' + b.dataset.revoke, { method: 'DELETE' }); toast('Session révoquée'); loadSessions(); } catch (err) { fail(err); } });
      } catch (err) { el.innerHTML = `<small class="muted">${esc(err.message)}</small>`; }
    };
    loadSessions();
    $('#revokeOthers', body).onclick = async () => {
      if (!confirm('Déconnecter tous les autres appareils ?')) return;
      try { await social('me/sessions/others', { method: 'DELETE' }); toast('Autres appareils déconnectés'); loadSessions(); } catch (err) { fail(err); }
    };
    $('#exportBtn', body).onclick = async () => {
      try {
        const token = localStorage.getItem('base44_access_token');
        const res = await fetch('/api/social/me/export', { headers: token ? { Authorization: 'Bearer ' + token } : {} });
        if (!res.ok) throw new Error('Export impossible (' + res.status + ')');
        const blob = await res.blob();
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'linkdrop-export.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        toast('Export téléchargé');
      } catch (err) { fail(err); }
    };
    $('#deleteAccountBtn', body).onclick = async () => {
      const pass = $('#delPass', body).value; if (!pass) return toast('Saisissez votre mot de passe', 'err');
      if (!confirm('Supprimer DÉFINITIVEMENT votre compte et tout son contenu ?')) return;
      if (!confirm('Dernière confirmation : cette action est irréversible.')) return;
      try {
        await social('me/account', { method: 'DELETE', body: JSON.stringify({ password: pass }) });
        try { localStorage.removeItem('base44_access_token'); } catch { }
        toast('Compte supprimé. À bientôt !');
        setTimeout(() => location.href = '/', 800);
      } catch (err) { fail(err); }
    };
  }

  /* ---------------- Notifications ---------------- */
  const PREF_LABELS = [
    ['messages', 'Messages privés', 'Recevoir une notification quand un membre vous écrit en privé.'],
    ['follows', 'Abonnements', 'Quand un membre commence à vous suivre ou demande à vous suivre.'],
    ['likes', 'J\'aime', 'Quand quelqu\'un aime une de vos publications.'],
    ['comments', 'Commentaires & réponses', 'Quand quelqu\'un commente vos publications ou répond à vos messages.'],
    ['mentions', 'Mentions', 'Quand un membre vous mentionne avec @pseudo.'],
    ['communities', 'Communautés', 'Invitations, ajouts à des salons et événements de vos communautés.'],
    ['system', 'Annonces & système', 'Annonces de la plateforme et informations importantes.'],
  ];
  function renderNotificationsTab(body) {
    body.innerHTML = `<div class="card settings-card">
      <div class="card-head-row"><h2>${icon('bell')} Préférences de notifications</h2><a class="btn btn-ghost btn-sm" href="/notifications">${icon('bell')} Voir mes notifications</a></div>
      <p class="muted">Choisissez les événements pour lesquels vous souhaitez être notifié.</p>
      <div class="pref-list">${PREF_LABELS.map(([key, label, desc]) => `<label class="pref-row"><div><b>${label}</b><small>${desc}</small></div><span class="switch"><input type="checkbox" data-pref="${key}" ${PREFS[key] !== false ? 'checked' : ''}/><i></i></span></label>`).join('')}</div>
      <div class="form-actions"><button class="btn btn-primary" id="prefsSave">${icon('check')} Enregistrer mes préférences</button></div>
    </div>`;
    $('#prefsSave', body).onclick = async () => {
      const prefs = { ...PREFS };
      $$('[data-pref]', body).forEach(i => prefs[i.dataset.pref] = i.checked);
      try { const r = await social('notifications/prefs', { method: 'PATCH', body: JSON.stringify({ prefs }) }); PREFS = r.prefs || prefs; ME.notif_prefs = PREFS; toast('Préférences de notifications enregistrées'); }
      catch (err) { fail(err); }
    };
  }

  /* ---------------- Historique de navigation ---------------- */
  async function renderHistoryTab(body) {
    body.innerHTML = `<div class="card settings-card">
      <div class="card-head-row"><h2>${icon('clock')} Historique de navigation</h2><button class="btn btn-ghost btn-sm danger" id="histClear">${icon('trash')} Effacer l'historique</button></div>
      <p class="muted">Retrouvez les pages que vous avez consultées récemment sur LinkDrop. L'historique reste privé et limité aux 200 dernières visites.</p>
      <div id="histList" class="session-list"><div class="chat-loading">${icon('refresh')} Chargement…</div></div>
    </div>`;
    const load = async () => {
      const el = $('#histList', body); if (!el) return;
      try {
        const r = await social('me/history?limit=80');
        const list = r.history || [];
        el.innerHTML = list.length ? list.map(h => `<div class="session-row hist-row"><span class="session-ic">${icon(historyIcon(h.kind))}</span><div class="session-meta"><b><a href="${esc(h.path)}">${esc(h.title || h.path)}</a></b><small>${esc(h.path)} · ${timeAgo(h.created_at)}</small></div><button class="icon-btn sm danger" data-histdel="${esc(h.id)}" title="Supprimer">${icon('x')}</button></div>`).join('') : `<div class="empty-state small"><div class="big">${icon('clock')}</div><h3>Aucune page visitée</h3><p>Votre historique se remplira au fil de votre navigation.</p></div>`;
        $$('[data-histdel]', el).forEach(b => b.onclick = async () => {
          try { await social('me/history/' + b.dataset.histdel, { method: 'DELETE' }); toast('Entrée supprimée'); load(); } catch (err) { fail(err); }
        });
      } catch (err) { el.innerHTML = `<small class="muted">${esc(err.message)}</small>`; }
    };
    const clear = $('#histClear', body);
    if (clear) clear.onclick = async () => {
      if (!confirm("Effacer tout votre historique de navigation ?")) return;
      try { const r = await social('me/history', { method: 'DELETE' }); toast(`${r.cleared || 0} entrée(s) supprimée(s)`); load(); } catch (err) { fail(err); }
    };
    load();
  }
  function historyIcon(kind) {
    return ({ chat: 'message', feed: 'layers', calendar: 'calendar', explore: 'globe', search: 'search', creator: 'edit', profile: 'user', invite: 'users', page: 'file' })[kind] || 'file';
  }

  /* ---------------- Confidentialité ---------------- */
  function renderPrivacyTab(body) {
    body.innerHTML = `
      <div class="card settings-card">
        <h2>${icon('lock')} Visibilité du profil</h2>
        <label class="pref-row"><div><b>Compte privé</b><small>Seuls vos abonnés approuvés voient vos publications et vos listes d'abonnés. Les nouvelles demandes doivent être acceptées.</small></div><span class="switch"><input type="checkbox" id="pvPrivate" ${ME.is_private ? 'checked' : ''}/><i></i></span></label>
        <label class="pref-row"><div><b>Afficher mon statut en ligne</b><small>Les autres membres peuvent voir quand vous êtes en ligne dans le chat.</small></div><span class="switch"><input type="checkbox" id="pvOnline" ${PRIVACY.show_online !== false ? 'checked' : ''}/><i></i></span></label>
        <label class="pref-row"><div><b>Autoriser les messages privés</b><small>Les membres peuvent vous envoyer des messages directs.</small></div><span class="switch"><input type="checkbox" id="pvDm" ${PRIVACY.allow_dm !== false ? 'checked' : ''}/><i></i></span></label>
        <label class="pref-row"><div><b>Qui peut m'écrire en premier ?</b><small>« Tous » : les messages arrivent directement. « Abonnements uniquement » : les autres arrivent dans Demandes de messages, que vous pouvez accepter, refuser ou bloquer.</small></div><select class="input input-sm" id="pvDmPolicy" style="max-width:260px"><option value="requests" ${PRIVACY.dm_policy !== 'open' ? 'selected' : ''}>Abonnements uniquement (demandes)</option><option value="open" ${PRIVACY.dm_policy === 'open' ? 'selected' : ''}>Tout le monde</option></select></label>
        <label class="pref-row"><div><b>Profil découvrable</b><small>Votre profil peut apparaître dans les suggestions et la recherche globale.</small></div><span class="switch"><input type="checkbox" id="pvDiscover" ${PRIVACY.discoverable !== false ? 'checked' : ''}/><i></i></span></label>
        <div class="form-actions"><button class="btn btn-primary" id="privacySave">${icon('check')} Enregistrer</button></div>
      </div>
      <div class="card settings-card">
        <h2>${icon('userPlus')} Demandes d'abonnement</h2>
        <div id="freqList" class="session-list"><div class="chat-loading">${icon('refresh')} Chargement…</div></div>
      </div>
      <div class="card settings-card">
        <h2>${icon('shield')} Membres bloqués</h2>
        <p class="muted">Les membres bloqués ne peuvent plus vous suivre, vous écrire ni voir vos publications. Ils sont masqués de votre fil.</p>
        <div id="blocksList" class="session-list"><div class="chat-loading">${icon('refresh')} Chargement…</div></div>
      </div>
      <div class="card settings-card">
        <h2>${icon('eye')} Membres mis en sourdine</h2>
        <p class="muted">Leurs publications sont masquées de votre fil sans les prévenir.</p>
        <div id="mutesList" class="session-list"><div class="chat-loading">${icon('refresh')} Chargement…</div></div>
      </div>`;
    $('#privacySave', body).onclick = async () => {
      const privacy = { ...PRIVACY, show_online: $('#pvOnline', body).checked, allow_dm: $('#pvDm', body).checked, discoverable: $('#pvDiscover', body).checked, dm_policy: $('#pvDmPolicy', body).value === 'open' ? 'open' : 'requests' };
      try {
        const r = await social('me', { method: 'PATCH', body: JSON.stringify({ is_private: $('#pvPrivate', body).checked, privacy }) });
        ME = { ...ME, ...r.user }; PRIVACY = { ...privacy, ...(r.user.privacy || {}) }; toast('Paramètres de confidentialité enregistrés');
      } catch (err) { fail(err); }
    };
    const miniList = (el, list, empty, action) => {
      el.innerHTML = list.length ? list.map(u => `<div class="session-row"><span class="session-ic">${av(u, 'avatar sm')}</span><div class="session-meta"><b><a href="/u/${esc(u.id)}">${esc(u.display_name || 'Membre')}</a></b><small>${esc(u.status || u.bio || '')}</small></div><button class="btn btn-ghost btn-sm" data-${action.attr}="${esc(u.id)}">${action.label}</button></div>`).join('') : `<small class="muted">${empty}</small>`;
      $$(`[data-${action.attr}]`, el).forEach(b => b.onclick = async () => {
        try { await action.run(b.dataset[action.attr]); toast(action.done); loadPrivacyLists(); } catch (err) { fail(err); }
      });
    };
    const loadPrivacyLists = async () => {
      const [fr, bl, mu] = await Promise.all([
        social('me/follow-requests').catch(() => ({ requests: [] })),
        social('me/blocks').catch(() => ({ users: [] })),
        social('me/mutes').catch(() => ({ users: [] })),
      ]);
      const frEl = $('#freqList', body);
      if (frEl) frEl.innerHTML = (fr.requests || []).length ? fr.requests.map(u => `<div class="session-row"><span class="session-ic">${av(u, 'avatar sm')}</span><div class="session-meta"><b><a href="/u/${esc(u.user_id)}">${esc(u.display_name)}</a></b><small>Demande ${timeAgo(u.created_at)}</small></div><div class="row-actions"><button class="btn btn-primary btn-sm" data-facc="${esc(u.user_id)}">${icon('check')} Accepter</button><button class="btn btn-ghost btn-sm" data-frej="${esc(u.user_id)}">Refuser</button></div></div>`).join('') : '<small class="muted">Aucune demande en attente.</small>';
      const act = async (uid, action) => { try { await social('users/' + uid + '/follow-request', { method: 'POST', body: JSON.stringify({ action }) }); toast(action === 'accept' ? 'Demande acceptée' : 'Demande refusée'); loadPrivacyLists(); } catch (err) { fail(err); } };
      $$('[data-facc]', frEl || body).forEach(b => b.onclick = () => act(b.dataset.facc, 'accept'));
      $$('[data-frej]', frEl || body).forEach(b => b.onclick = () => act(b.dataset.frej, 'reject'));
      const blEl = $('#blocksList', body), muEl = $('#mutesList', body);
      if (blEl) miniList(blEl, bl.users || [], 'Aucun membre bloqué.', { attr: 'unblock', label: 'Débloquer', run: uid => social('users/' + uid + '/block', { method: 'POST', body: '{}' }), done: 'Membre débloqué' });
      if (muEl) miniList(muEl, mu.users || [], 'Aucun membre en sourdine.', { attr: 'unmute', label: 'Réactiver', run: uid => social('users/' + uid + '/mute', { method: 'POST', body: '{}' }), done: 'Membre réactivé' });
    };
    loadPrivacyLists();
  }

  /* ---------------- Apparence ---------------- */
  const THEMES = [
    ['dark', 'Sombre', 'Le thème violet signature de LinkDrop', ['#08060f', '#8b3dff', '#d946ef']],
    ['light', 'Clair', 'Doux et lumineux pour la journée', ['#f4f2fb', '#7c3aed', '#a855f7']],
    ['midnight', 'Minuit', 'Bleu nuit profond, contrastes glacés', ['#040a18', '#2563eb', '#38bdf8']],
    ['sunset', 'Coucher de soleil', 'Chaleureux, orangé et ambré', ['#140b0a', '#f97316', '#f43f5e']],
  ];
  function applyTheme(theme) {
    const t = THEMES.some(x => x[0] === theme) ? theme : 'dark';
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('ld-theme', t); } catch { }
    const tb = $('#themeBtn'); if (tb) tb.innerHTML = D.icon(t === 'light' ? 'moon' : 'sun');
  }
  function renderAppearanceTab(body) {
    const current = document.documentElement.dataset.theme || 'dark';
    body.innerHTML = `<div class="card settings-card">
      <h2>${icon('palette')} Thème de l'interface</h2>
      <p class="muted">Le thème s'applique immédiatement et est enregistré sur votre compte pour tous vos appareils.</p>
      <div class="theme-grid">${THEMES.map(([id, label, desc, cols]) => `<button class="theme-card ${current === id ? 'active' : ''}" data-theme-pick="${id}">
        <span class="theme-preview" style="background:linear-gradient(135deg,${cols[0]} 0 45%,${cols[1]} 45% 72%,${cols[2]} 72% 100%)"></span>
        <b>${label}</b><small>${desc}</small><span class="theme-check">${current === id ? icon('check') : ''}</span>
      </button>`).join('')}</div>
    </div>
    <div class="card settings-card"><h2>${icon('settings')} Autres réglages</h2>
      <p class="muted">Retrouvez aussi la <a href="/settings?tab=notifications">gestion des notifications</a> et la <a href="/settings?tab=privacy">confidentialité</a>.</p>
      <a class="btn btn-ghost btn-sm" href="/help">${icon('info')} Centre d'aide</a> <a class="btn btn-ghost btn-sm" href="/status">${icon('shieldCheck')} Statut du service</a>
    </div>`;
    $$('[data-theme-pick]', body).forEach(b => b.onclick = async () => {
      const theme = b.dataset.themePick;
      applyTheme(theme);
      $$('[data-theme-pick]', body).forEach(x => { x.classList.toggle('active', x === b); const c = $('.theme-check', x); if (c) c.innerHTML = x === b ? icon('check') : ''; });
      try { const r = await social('me', { method: 'PATCH', body: JSON.stringify({ theme }) }); ME = { ...ME, ...r.user }; } catch (e) { fail(e); }
    });
  }

  /* ---------------- Assistant IA ---------------- */
  function renderAiTab(body) {
    if (!AI_MSGS.length) AI_MSGS = [{ role: 'assistant', content: `Bonjour ${(ME.display_name || '').split(' ')[0]} 👋 Je suis l'assistant LinkDrop. Posez-moi une question sur les transferts, les communautés, la modération, l'AI Studio ou demandez-moi une idée de publication.` }];
    body.innerHTML = `<div class="card settings-card ai-full">
      <div class="card-head-row"><h2>${icon('bot')} Assistant IA LinkDrop</h2><a class="btn btn-primary btn-sm" href="/assistant">${icon('sparkles')} Ouvrir l'assistant complet</a></div>
      <p class="muted">Réponses générées par la passerelle IA du serveur (OpenRouter, variable <code>OPENROUTER_API_KEY</code>). L'assistant complet propose l'historique des conversations, le streaming, le Markdown et les blocs de code. Votre clé n'est jamais exposée dans le navigateur.</p>
      <div class="ai-chat" id="aiChat"></div>
      <form class="ai-input-row" id="aiForm">
        <input class="input" id="aiInput" placeholder="Posez votre question…" autocomplete="off" maxlength="2000"/>
        <button class="btn btn-primary" type="submit" id="aiSendBtn">${icon('send')} Envoyer</button>
      </form>
      <div class="ai-suggestions">
        <button class="tag-chip" data-aiq="Comment créer une communauté et inviter des membres ?">Créer une communauté</button>
        <button class="tag-chip" data-aiq="Propose-moi une idée de publication sur LinkDrop">Idée de publication</button>
        <button class="tag-chip" data-aiq="Comment fonctionnent les transferts de fichiers ?">Transferts de fichiers</button>
        <button class="tag-chip" data-aiq="Comment modérer un salon et bannir un membre ?">Modération</button>
      </div>
    </div>`;
    const chat = $('#aiChat', body);
    const renderChat = () => {
      chat.innerHTML = AI_MSGS.map((m, i) => `<div class="ai-msg ${m.role === 'user' ? 'me' : 'ai'}"><span class="ai-av">${m.role === 'user' ? av(ME, 'avatar sm') : icon('bot')}</span><div class="ai-bubble">${m.role === 'user' ? esc(m.content) : esc(m.content).replace(/\n/g, '<br>')}${m.provider ? `<small class="ai-prov">${m.provider === 'api' ? 'IA externe' : 'Moteur local LinkDrop'}</small>` : ''}</div></div>`).join('') + (AI_BUSY ? `<div class="ai-msg ai"><span class="ai-av">${icon('bot')}</span><div class="ai-bubble typing"><i></i><i></i><i></i></div></div>` : '');
      chat.scrollTop = chat.scrollHeight;
    };
    renderChat();
    const send = async text => {
      const t = String(text || '').trim(); if (!t || AI_BUSY) return;
      AI_MSGS.push({ role: 'user', content: t }); AI_BUSY = true; renderChat();
      const btn = $('#aiSendBtn', body); if (btn) btn.disabled = true;
      try {
        const history = AI_MSGS.slice(-14).map(m => ({ role: m.role, content: m.content }));
        const r = await social('ai', { method: 'POST', body: JSON.stringify({ task: 'chat', messages: history, text: t }) });
        AI_MSGS.push({ role: 'assistant', content: r.reply || '…', provider: r.provider });
      } catch (e) { AI_MSGS.push({ role: 'assistant', content: 'Erreur : ' + e.message }); }
      finally { AI_BUSY = false; if (btn) btn.disabled = false; renderChat(); setTimeout(() => $('#aiInput', body)?.focus(), 20); }
    };
    $('#aiForm', body).onsubmit = e => { e.preventDefault(); const inp = $('#aiInput', body); const v = inp.value; inp.value = ''; send(v); };
    $$('[data-aiq]', body).forEach(b => b.onclick = () => send(b.dataset.aiq));
    social('me/ai-history').then(r => { if (!AI_MSGS.some(m => m.role === 'user') && (r.history || []).length && $('#aiChat')) { /* historique disponible sans écraser la conversation en cours */ } }).catch(() => { });
  }

  /* ============================================================
     AIDE
     ============================================================ */
  async function renderHelp() {
    const c = $('#content');
    c.innerHTML = `<div class="page-head"><div><h1>Centre d'aide</h1><p>Réponses aux questions fréquentes et guides pour bien démarrer sur LinkDrop.</p></div><div class="page-head-actions"><a class="btn btn-ghost btn-sm" href="/status">${icon('shieldCheck')} Statut du service</a></div></div>
      <div class="help-grid">
        <div class="faq-list card" id="faqList"><div class="chat-loading">${icon('refresh')} Chargement…</div></div>
        <aside class="help-aside">
          <div class="card"><h3 class="aside-title">${icon('rocket')} Démarrage rapide</h3>
            <ol class="help-steps">
              <li><a href="/chat"><b>Discuter</b></a><span>Rejoignez des salons, créez une communauté et échangez en temps réel.</span></li>
              <li><a href="/feed"><b>Publier</b></a><span>Partagez textes, images, vidéos et sondages avec #hashtags.</span></li>
              <li><a href="/creator"><b>Créer</b></a><span>Gérez brouillons, programmations, stats et générez avec l'IA.</span></li>
              <li><a href="/settings"><b>Personnaliser</b></a><span>Profil, thème, notifications et confidentialité.</span></li>
            </ol>
          </div>
          <div class="card"><h3 class="aside-title">${icon('bot')} Besoin d'aide ?</h3>
            <p class="muted">L'assistant IA répond à vos questions 24/7 et l'équipe de modération traite les signalements.</p>
            <a class="btn btn-primary btn-block" href="/settings?tab=ai">${icon('bot')} Ouvrir l'assistant IA</a>
            <a class="btn btn-ghost btn-block" href="/notifications">${icon('bell')} Mes notifications</a>
          </div>
        </aside>
      </div>`;
    try {
      const r = await social('help');
      const topics = r.topics || [];
      $('#faqList').innerHTML = `<h2 class="settings-h2">${icon('info')} Questions fréquentes</h2>` + topics.map(t => `<details class="faq-item"><summary>${esc(t.q)}</summary><p>${esc(t.a)}</p></details>`).join('');
    } catch (e) { $('#faqList').innerHTML = `<div class="empty-state"><p>${esc(e.message)}</p><button class="btn btn-primary" onclick="location.reload()">Réessayer</button></div>`; }
  }

  /* ============================================================
     STATUT DU SERVICE
     ============================================================ */
  async function renderStatus() {
    const c = $('#content');
    c.innerHTML = `<div class="page-head"><div><h1>Statut du service</h1><p>État en temps réel de la plateforme LinkDrop.</p></div><div class="page-head-actions"><button class="btn btn-ghost btn-sm" id="statusRefresh">${icon('refresh')} Actualiser</button></div></div>
      <div id="statusBody"><div class="chat-loading">${icon('refresh')} Vérification des services…</div></div>`;
    const load = async () => {
      const el = $('#statusBody'); if (!el) return;
      try {
        const [st, help] = await Promise.all([social('status'), social('help').catch(() => ({}))]);
        const ok = st.ok !== false;
        const metrics = [
          ['Membres inscrits', D.fmtNum(st.users || 0), 'users'],
          ['Membres en ligne', D.fmtNum(st.online || 0), 'zap'],
          ['Communautés', D.fmtNum(st.communities || 0), 'users'],
          ['Publications', D.fmtNum(st.posts || 0), 'layers'],
          ['Messages échangés', D.fmtNum(st.messages || 0), 'message'],
        ];
        el.innerHTML = `
          <div class="status-hero card ${ok ? 'ok' : 'down'}"><span class="status-dot"></span><div><b>${ok ? 'Tous les services sont opérationnels' : 'Service partiellement indisponible'}</b><span>Version ${esc(st.version || '2.0')} · vérifié le ${new Date(st.time || Date.now()).toLocaleString('fr-FR')}</span></div></div>
          <div class="stat-grid">${metrics.map(([label, val, ic]) => `<div class="card stat"><span>${icon(ic)} ${label}</span><b>${val}</b></div>`).join('')}</div>
          <div class="card settings-card"><h2>${icon('shieldCheck')} Composants</h2>
            <div class="status-list">
              <div class="status-row"><span>API sociale (REST)</span><span class="pill success">${icon('check')} Opérationnelle</span></div>
              <div class="status-row"><span>Temps réel (WebSocket /ws/social)</span><span class="pill success">${icon('check')} Opérationnel</span></div>
              <div class="status-row"><span>Authentification & sessions</span><span class="pill success">${icon('check')} Opérationnelle</span></div>
              <div class="status-row"><span>Transferts de fichiers & téléchargements</span><span class="pill success">${icon('check')} Opérationnels</span></div>
              <div class="status-row"><span>Stockage des médias & uploads</span><span class="pill success">${icon('check')} Opérationnel</span></div>
              <div class="status-row"><span>Assistant IA</span><span class="pill success">${icon('check')} Disponible</span></div>
            </div>
            <p class="muted small">Cette page interroge l'API en direct. En cas de problème persistant, consultez le <a href="/help">centre d'aide</a>.</p>
          </div>`;
      } catch (e) { el.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Impossible de joindre le service</h3><p>${esc(e.message)}</p><button class="btn btn-primary" onclick="location.reload()">Réessayer</button></div>`; }
    };
    $('#statusRefresh').onclick = load;
    load();
    clearInterval(statusTimer); statusTimer = setInterval(() => { if (location.pathname.startsWith('/status') && document.visibilityState === 'visible') load(); }, 30000);
  }

  /* ============================================================
     CLASSEMENT
     ============================================================ */
  async function renderLeaderboard() {
    const c = $('#content');
    c.innerHTML = `<div class="page-head"><div><h1>Classement des membres</h1><p>Gagnez de l'XP en publiant, en commentant, en discutant et en créant des communautés.</p></div><div class="page-head-actions"><a class="btn btn-ghost btn-sm" href="/feed">${icon('layers')} Retour au fil</a></div></div>
      <div class="hub-tabs" id="lbTabs"><button class="hub-tab active" data-lbp="all">${icon('crown')} Tous les temps</button><button class="hub-tab" data-lbp="week">${icon('flame')} Cette semaine</button></div>
      <div id="lbBody"><div class="chat-loading">${icon('refresh')} Chargement du classement…</div></div>`;
    const load = async () => {
      const el = $('#lbBody'); if (!el) return;
      try {
        const r = await social('leaderboard?period=' + LB_PERIOD); const list = r.leaderboard || [];
        const podium = list.slice(0, 3);
        el.innerHTML = `
          <div class="podium">${podium.map((u, i) => `<a class="podium-card card rank-${i + 1}" href="/u/${esc(u.id)}"><span class="podium-rank">#${u.rank}</span>${av(u, 'avatar xl')}<b>${esc(u.display_name)}</b><span class="muted">Niv. ${u.level} · ${u.xp} XP</span><div class="cc-badges">${(u.badges || []).slice(0, 2).map(b => `<span class="pill">${icon(b.icon || 'star')} ${esc(b.label)}</span>`).join('')}</div></a>`).join('')}</div>
          <div class="card user-list">${list.length ? list.map(u => `<div class="lb-row big ${u.id === ME.id ? 'me' : ''}"><span class="lb-rank">#${u.rank}</span>${av(u, 'avatar')}<div class="lb-meta"><a href="/u/${esc(u.id)}"><b>${esc(u.display_name)}</b></a>${u.role === 'admin' ? '<span class="pill admin">Admin</span>' : ''}${u.verified ? `<span class="pill success">${icon('shieldCheck')} Vérifié</span>` : ''}${u.title ? `<span class="pill">${esc(u.title)}</span>` : ''}<small>Niveau ${u.level} · ${u.xp} XP${u.id === ME.id ? ' · vous' : ''}</small></div><div class="lb-xp"><b>${D.fmtNum(u.xp)}</b><span>XP</span></div></div>`).join('') : '<div class="empty-state"><p>Personne dans le classement pour le moment.</p></div>'}</div>`;
      } catch (e) { el.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Erreur</h3><p>${esc(e.message)}</p></div>`; }
    };
    $$('#lbTabs [data-lbp]').forEach(b => b.onclick = () => { LB_PERIOD = b.dataset.lbp; $$('#lbTabs [data-lbp]').forEach(x => x.classList.toggle('active', x === b)); load(); });
    load();
  }
})();
