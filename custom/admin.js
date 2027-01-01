/* ============================================================
   LinkDrop — Administration complète (/admin)
   Statistiques, membres, signalements, annonces, communautés,
   journal de modération et paramètres de la plateforme.
   ============================================================ */
(function () {
  'use strict';
  const D = window.LD;
  const { $, $$, icon, esc, timeAgo, initials, social, toast } = D;

  let ME = null, TAB = 'overview', userQuery = '';

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  const fail = e => toast(e?.message || 'Une erreur est survenue', 'err');
  const av = (u, cls = 'avatar') => (u && u.avatar)
    ? `<span class="${cls} av-img"><img src="${esc(u.avatar)}" alt="" loading="lazy"/></span>`
    : `<span class="${cls}">${esc(initials(u?.display_name || 'M'))}</span>`;
  const prettyDT = iso => { const d = new Date(iso); return isNaN(d) ? '—' : d.toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }); };

  const TABS = [
    ['overview', 'Vue d\'ensemble', 'chart'],
    ['users', 'Membres', 'users'],
    ['reports', 'Signalements', 'flag'],
    ['announcements', 'Annonces', 'sparkles'],
    ['communities', 'Communautés', 'globe'],
    ['logs', 'Journal', 'list'],
    ['settings', 'Paramètres', 'wrench'],
  ];

  async function init() {
    try {
      const shellUser = await D.renderShell('admin', {});
      let boot = {};
      try { boot = await social('bootstrap'); } catch (e) { boot = {}; }
      ME = { ...shellUser, ...(boot.me || {}) }; window.LD_USER = ME;
      if (ME.role !== 'admin') return renderDenied();
      const params = new URLSearchParams(location.search);
      if (params.get('tab') && TABS.some(t => t[0] === params.get('tab'))) TAB = params.get('tab');
      renderPage();
    } catch (e) {
      if (e && (e.message === 'no token' || e.status === 401)) return;
      console.error('[admin]', e);
      const c = $('#content');
      if (c) c.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Impossible de charger l'administration</h3><p>${esc(e.message)}</p><button class="btn btn-primary" onclick="location.reload()">Réessayer</button></div>`;
    }
  }

  function renderDenied() {
    $('#content').innerHTML = `<div class="empty-state"><div class="big">${icon('lock')}</div><h3>Accès réservé aux administrateurs</h3><p>Votre compte n'a pas les permissions nécessaires pour accéder au panneau d'administration.</p><a class="btn btn-primary" href="/dashboard">${icon('home')} Retour au tableau de bord</a></div>`;
  }

  function renderPage() {
    const c = $('#content');
    c.innerHTML = `
      <div class="page-head">
        <div><h1>Administration</h1><p>Pilotez la plateforme : membres, contenus, signalements, annonces et configuration.</p></div>
        <div class="page-head-actions"><a class="btn btn-ghost btn-sm" href="/moderation">${icon('shield')} Modération</a><a class="btn btn-ghost btn-sm" href="/status">${icon('shieldCheck')} Statut</a></div>
      </div>
      <div class="hub-tabs admin-tabs" id="adminTabs">${TABS.map(([id, label, ic]) => `<button class="hub-tab ${TAB === id ? 'active' : ''}" data-atab="${id}">${icon(ic)} ${label}</button>`).join('')}</div>
      <div id="adminBody"><div class="chat-loading">${icon('refresh')} Chargement…</div></div>`;
    $$('#adminTabs [data-atab]').forEach(b => b.onclick = () => {
      TAB = b.dataset.atab; $$('#adminTabs [data-atab]').forEach(x => x.classList.toggle('active', x === b));
      try { history.replaceState(null, '', '/admin?tab=' + TAB); } catch { }
      loadTab();
    });
    loadTab();
  }

  const body = () => $('#adminBody');
  const loading = () => { const b = body(); if (b) b.innerHTML = `<div class="chat-loading">${icon('refresh')} Chargement…</div>`; };
  const errorBox = (e) => { const b = body(); if (b) b.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Erreur de chargement</h3><p>${esc(e.message)}</p><button class="btn btn-primary" data-reload>Réessayer</button></div>`; const r = $('[data-reload]', b); if (r) r.onclick = loadTab; };

  function loadTab() {
    if (TAB === 'overview') return loadOverview();
    if (TAB === 'users') return loadUsers();
    if (TAB === 'reports') return loadReports();
    if (TAB === 'announcements') return loadAnnouncements();
    if (TAB === 'communities') return loadCommunities();
    if (TAB === 'logs') return loadLogs();
    if (TAB === 'settings') return loadSettings();
  }

  /* ---------------- Vue d'ensemble ---------------- */
  async function loadOverview() {
    loading();
    try {
      const [st, reps] = await Promise.all([social('admin/stats'), social('admin/reports').catch(() => ({ reports: [] }))]);
      const s = st.stats || {};
      const open = (reps.reports || []).filter(r => r.status === 'open').slice(0, 5);
      body().innerHTML = `
        <div class="stat-grid">
          <div class="card stat"><span>${icon('users')} Membres</span><b>${D.fmtNum(s.users || 0)}</b><small>${s.active_users || 0} actifs cette semaine</small></div>
          <div class="card stat"><span>${icon('zap')} En ligne</span><b>${D.fmtNum(s.online || 0)}</b><small>${s.sessions || 0} sessions enregistrées</small></div>
          <div class="card stat"><span>${icon('layers')} Publications</span><b>${D.fmtNum(s.posts || 0)}</b><small>${s.messages || 0} messages</small></div>
          <div class="card stat"><span>${icon('users')} Communautés</span><b>${D.fmtNum(s.communities || 0)}</b><small>${s.channels || 0} salons</small></div>
          <div class="card stat"><span>${icon('flag')} Signalements ouverts</span><b>${D.fmtNum(s.reports_open || 0)}</b><small>à traiter</small></div>
          <div class="card stat"><span>${icon('sparkles')} Annonces actives</span><b>${D.fmtNum(s.announcements || 0)}</b><small>diffusées aux membres</small></div>
        </div>
        <div class="admin-grid">
          <div class="card settings-card">
            <div class="card-head-row"><h2>${icon('flag')} Derniers signalements ouverts</h2><button class="btn btn-ghost btn-sm" data-gotab="reports">Tout voir</button></div>
            ${open.length ? open.map(r => `<div class="mod-row"><div class="mod-main"><div class="mod-title"><span class="pill">${esc(r.target_type)}</span><b>${esc(r.reason)}</b><span class="muted small">${timeAgo(r.created_at)} · par ${esc(r.reporter_name || 'Membre')}</span></div><p>${esc((r.target && (r.target.text || r.target.display_name || r.target.name)) || r.target_id)}</p></div><button class="btn btn-primary btn-sm" data-gorep="${esc(r.id)}">Traiter</button></div>`).join('') : '<small class="muted">Aucun signalement ouvert. 🎉</small>'}
          </div>
          <div class="card settings-card">
            <h2>${icon('rocket')} Raccourcis</h2>
            <div class="quick-grid">
              <button class="quick-card" data-gotab="users">${icon('users')}<b>Gérer les membres</b><small>Rôles, suspensions, vérification</small></button>
              <button class="quick-card" data-gotab="announcements">${icon('sparkles')}<b>Publier une annonce</b><small>Notification à tous les membres</small></button>
              <button class="quick-card" data-gotab="communities">${icon('globe')}<b>Communautés & salons</b><small>Vue globale et bannissements</small></button>
              <button class="quick-card" data-gotab="logs">${icon('list')}<b>Journal de modération</b><small>Historique des actions</small></button>
              <button class="quick-card" data-gotab="settings">${icon('wrench')}<b>Paramètres plateforme</b><small>Inscriptions, maintenance, message</small></button>
              <a class="quick-card" href="/moderation">${icon('shield')}<b>Modération avancée</b><small>Signalements, contenus, journal</small></a>
            </div>
          </div>
        </div>`;
      $$('[data-gotab]', body()).forEach(b => b.onclick = () => { TAB = b.dataset.gotab; $$('#adminTabs [data-atab]').forEach(x => x.classList.toggle('active', x.dataset.atab === TAB)); loadTab(); });
      $$('[data-gorep]', body()).forEach(b => b.onclick = () => { TAB = 'reports'; $$('#adminTabs [data-atab]').forEach(x => x.classList.toggle('active', x.dataset.atab === 'reports')); loadReports(); });
    } catch (e) { errorBox(e); }
  }

  /* ---------------- Membres ---------------- */
  async function loadUsers() {
    loading();
    try {
      const r = await social('admin/users' + (userQuery ? '?q=' + encodeURIComponent(userQuery) : ''));
      const users = r.users || [];
      body().innerHTML = `
        <div class="card settings-card">
          <div class="card-head-row"><h2>${icon('users')} Membres <span class="count-badge">${users.length}</span></h2>
            <div class="playlist-add"><input class="input sm" id="adminUserSearch" placeholder="Rechercher un pseudo ou un e-mail…" value="${esc(userQuery)}" style="min-width:240px"/><button class="btn btn-primary btn-sm" id="adminUserSearchBtn">${icon('search')} Rechercher</button></div>
          </div>
          <div class="admin-table" id="adminUsersList">
            ${users.map(u => `<div class="admin-user-row" data-uid="${esc(u.id)}">
              <a class="au-av" href="/u/${esc(u.id)}">${av(u, 'avatar')}</a>
              <div class="au-meta">
                <div class="au-name"><a href="/u/${esc(u.id)}"><b>${esc(u.display_name || 'Membre')}</b></a>
                  ${u.role === 'admin' ? `<span class="pill admin">${icon('shield')} Admin</span>` : ''}
                  ${u.verified ? `<span class="pill success">${icon('shieldCheck')} Vérifié</span>` : ''}
                  ${u.suspended ? `<span class="pill danger">Suspendu</span>` : ''}
                  ${u.online ? `<span class="pill success">En ligne</span>` : ''}
                  ${u.title ? `<span class="pill">${esc(u.title)}</span>` : ''}
                </div>
                <small>${esc(u.email || '')} · Niv. ${u.level || 1} · ${u.xp || 0} XP · ${u.counts?.posts || 0} publications · ${u.counts?.followers || 0} abonnés</small>
              </div>
              <div class="au-actions">
                ${u.id !== ME.id ? `<button class="btn btn-ghost btn-sm" data-uact="role" data-uid="${esc(u.id)}" data-val="${u.role === 'admin' ? 'user' : 'admin'}">${icon('shield')} ${u.role === 'admin' ? 'Retirer admin' : 'Promouvoir admin'}</button>` : '<span class="pill">Vous</span>'}
                <button class="btn btn-ghost btn-sm" data-uact="verify" data-uid="${esc(u.id)}" data-val="${u.verified ? '0' : '1'}">${icon('shieldCheck')} ${u.verified ? 'Retirer la vérification' : 'Vérifier'}</button>
                <button class="btn btn-ghost btn-sm" data-uact="title" data-uid="${esc(u.id)}" data-name="${esc(u.display_name || '')}" data-cur="${esc(u.title || '')}">${icon('star')} Titre</button>
                ${u.id !== ME.id ? `<button class="btn ${u.suspended ? 'btn-primary' : 'btn-danger'} btn-sm" data-uact="suspend" data-uid="${esc(u.id)}" data-val="${u.suspended ? '0' : '1'}">${icon(u.suspended ? 'check' : 'lock')} ${u.suspended ? 'Réactiver' : 'Suspendre'}</button>` : ''}
              </div>
            </div>`).join('') || `<div class="empty-state"><p>Aucun membre trouvé.</p></div>`}
          </div>
        </div>`;
      const runSearch = () => { userQuery = $('#adminUserSearch').value.trim(); loadUsers(); };
      $('#adminUserSearchBtn').onclick = runSearch;
      $('#adminUserSearch').addEventListener('keydown', e => { if (e.key === 'Enter') runSearch(); });
      $$('[data-uact]', body()).forEach(b => b.onclick = async () => {
        const act = b.dataset.uact, uid = b.dataset.uid;
        try {
          if (act === 'role') {
            if (!confirm(b.dataset.val === 'admin' ? 'Promouvoir ce membre administrateur ? Il aura accès à toute la plateforme.' : 'Retirer le rôle administrateur de ce membre ?')) return;
            await social('admin/users/' + uid, { method: 'PATCH', body: JSON.stringify({ role: b.dataset.val }) }); toast('Rôle mis à jour');
          } else if (act === 'verify') {
            await social('admin/users/' + uid, { method: 'PATCH', body: JSON.stringify({ verified: b.dataset.val === '1' }) }); toast(b.dataset.val === '1' ? 'Membre vérifié' : 'Vérification retirée');
          } else if (act === 'title') {
            const title = prompt('Titre personnalisé pour ' + b.dataset.name + ' (vide pour retirer) :', b.dataset.cur); if (title === null) return;
            await social('admin/users/' + uid, { method: 'PATCH', body: JSON.stringify({ title }) }); toast('Titre mis à jour');
          } else if (act === 'suspend') {
            if (b.dataset.val === '1' && !confirm('Suspendre ce membre ? Ses sessions seront immédiatement révoquées.')) return;
            await social('admin/users/' + uid, { method: 'PATCH', body: JSON.stringify({ suspended: b.dataset.val === '1' }) }); toast(b.dataset.val === '1' ? 'Membre suspendu' : 'Membre réactivé');
          }
          loadUsers();
        } catch (e) { fail(e); }
      });
    } catch (e) { errorBox(e); }
  }

  /* ---------------- Signalements ---------------- */
  async function loadReports() {
    loading();
    try {
      const r = await social('admin/reports');
      const reports = r.reports || [];
      const statusPill = s => s === 'open' ? '<span class="pill danger">Ouvert</span>' : s === 'resolved' ? '<span class="pill success">Résolu</span>' : '<span class="pill">Rejeté</span>';
      body().innerHTML = `<div class="card settings-card">
        <div class="card-head-row"><h2>${icon('flag')} Signalements <span class="count-badge">${reports.length}</span></h2><span class="muted small">${reports.filter(x => x.status === 'open').length} ouvert(s)</span></div>
        <div class="mod-table">${reports.length ? reports.map(rp => {
          const targetText = rp.target ? (rp.target.text || rp.target.display_name || rp.target.name || '') : '(contenu supprimé)';
          return `<div class="mod-row" data-rid="${esc(rp.id)}">
            <div class="mod-main">
              <div class="mod-title"><span class="pill">${esc(rp.target_type)}</span>${statusPill(rp.status)}<b>${esc(rp.reason)}</b><span class="muted small">${timeAgo(rp.created_at)} · signalé par ${esc(rp.reporter_name || 'Membre')}</span></div>
              <p><b>Cible :</b> ${esc(targetText || rp.target_id)} ${rp.target?.user_id ? `· auteur <a href="/u/${esc(rp.target.user_id)}">${esc(rp.target.user_id)}</a>` : ''}</p>
              ${rp.details ? `<p class="muted"><b>Détails :</b> ${esc(rp.details)}</p>` : ''}
              ${rp.resolution ? `<p class="muted small"><b>Résolution :</b> ${esc(rp.resolution)}</p>` : ''}
              <div class="mod-actions">
                ${rp.status === 'open' ? `
                  ${['post', 'message', 'comment', 'community'].includes(rp.target_type) ? `<button class="btn btn-danger btn-sm" data-ract="delete" data-rid="${esc(rp.id)}">${icon('trash')} Supprimer le contenu</button>` : ''}
                  ${rp.target_type === 'user' && rp.target_id !== ME.id ? `<button class="btn btn-danger btn-sm" data-ract="ban" data-rid="${esc(rp.id)}">${icon('lock')} Suspendre le membre</button>` : ''}
                  <button class="btn btn-primary btn-sm" data-ract="resolve" data-rid="${esc(rp.id)}">${icon('check')} Marquer résolu</button>
                  <button class="btn btn-ghost btn-sm" data-ract="dismiss" data-rid="${esc(rp.id)}">Rejeter</button>` : `<button class="btn btn-ghost btn-sm" data-ract="reopen" data-rid="${esc(rp.id)}">${icon('refresh')} Rouvrir</button>`}
              </div>
            </div>
          </div>`;
        }).join('') : `<div class="empty-state"><div class="big">${icon('shieldCheck')}</div><h3>Aucun signalement</h3><p>La communauté est calme, tout va bien !</p></div>`}</div>
      </div>`;
      $$('[data-ract]', body()).forEach(b => b.onclick = async () => {
        const act = b.dataset.ract, id = b.dataset.rid;
        if ((act === 'delete' || act === 'ban') && !confirm('Confirmer cette action de modération ?')) return;
        try {
          if (act === 'delete') await social('admin/reports/' + id, { method: 'PATCH', body: JSON.stringify({ status: 'resolved', action: 'delete_content', resolution: 'Contenu supprimé par la modération' }) });
          else if (act === 'ban') await social('admin/reports/' + id, { method: 'PATCH', body: JSON.stringify({ status: 'resolved', action: 'ban_user', resolution: 'Membre suspendu par la modération' }) });
          else if (act === 'resolve') await social('admin/reports/' + id, { method: 'PATCH', body: JSON.stringify({ status: 'resolved', resolution: 'Signalement traité' }) });
          else if (act === 'dismiss') await social('admin/reports/' + id, { method: 'PATCH', body: JSON.stringify({ status: 'dismissed', resolution: 'Signalement rejeté' }) });
          else if (act === 'reopen') await social('admin/reports/' + id, { method: 'PATCH', body: JSON.stringify({ status: 'open' }) });
          toast('Signalement mis à jour'); loadReports();
        } catch (e) { fail(e); }
      });
    } catch (e) { errorBox(e); }
  }

  /* ---------------- Annonces ---------------- */
  async function loadAnnouncements() {
    loading();
    try {
      const r = await social('admin/announcements');
      const list = r.announcements || [];
      body().innerHTML = `
        <div class="card settings-card">
          <h2>${icon('sparkles')} Nouvelle annonce</h2>
          <p class="muted">L'annonce est diffusée en temps réel à tous les membres connectés, affichée en tête du fil et envoyée dans leurs notifications.</p>
          <label class="field"><span>Message de l'annonce</span><textarea class="input" id="annText" rows="3" maxlength="600" placeholder="Ex. Maintenance prévue dimanche à 3h, nouvelles fonctionnalités…"></textarea></label>
          <div class="form-actions"><button class="btn btn-primary" id="annSend">${icon('send')} Publier l'annonce</button></div>
        </div>
        <div class="card settings-card">
          <h2>${icon('list')} Annonces publiées <span class="count-badge">${list.length}</span></h2>
          <div class="admin-table">${list.length ? list.map(a => `<div class="admin-user-row"><div class="au-meta"><b>${esc(a.text)}</b><small>${prettyDT(a.created_at)} · ${a.active ? '<span class="pill success">Active</span>' : 'Inactive'}</small></div><div class="au-actions"><button class="btn btn-ghost btn-sm danger" data-anndel="${esc(a.id)}">${icon('trash')} Supprimer</button></div></div>`).join('') : '<small class="muted">Aucune annonce publiée.</small>'}</div>
        </div>`;
      $('#annSend').onclick = async () => {
        const text = $('#annText').value.trim(); if (!text) return toast('Écrivez le texte de l\'annonce', 'err');
        try { await social('admin/announcements', { method: 'POST', body: JSON.stringify({ text }) }); toast('Annonce publiée et diffusée 📢'); loadAnnouncements(); } catch (e) { fail(e); }
      };
      $$('[data-anndel]', body()).forEach(b => b.onclick = async () => {
        if (!confirm('Supprimer cette annonce ?')) return;
        try { await social('admin/announcements/' + b.dataset.anndel, { method: 'DELETE' }); toast('Annonce supprimée'); loadAnnouncements(); } catch (e) { fail(e); }
      });
    } catch (e) { errorBox(e); }
  }

  /* ---------------- Communautés / salons / bans ---------------- */
  async function loadCommunities() {
    loading();
    try {
      const [cm, ch, bn] = await Promise.all([social('admin/communities'), social('admin/channels'), social('admin/bans')]);
      const comms = cm.communities || [], channels = ch.channels || [], bans = bn.bans || [];
      body().innerHTML = `
        <div class="card settings-card">
          <h2>${icon('users')} Communautés <span class="count-badge">${comms.length}</span></h2>
          <div class="admin-table">${comms.length ? comms.map(c => `<div class="admin-user-row">
            <span class="au-av comm-ic">${esc(c.icon || '🌐')}</span>
            <div class="au-meta"><b>${esc(c.name)} ${c.visibility === 'private' ? '<span class="pill">Privée</span>' : '<span class="pill success">Publique</span>'}</b><small>${esc(c.description || '')} · ${c.member_count || 0} membres · créée ${timeAgo(c.created_at)}</small></div>
            <div class="au-actions"><button class="btn btn-ghost btn-sm" data-acdel="${esc(c.id)}" data-name="${esc(c.name)}">${icon('trash')} Supprimer</button></div>
          </div>`).join('') : '<small class="muted">Aucune communauté.</small>'}</div>
        </div>
        <div class="card settings-card">
          <h2>${icon('message')} Salons <span class="count-badge">${channels.length}</span></h2>
          <div class="admin-table">${channels.length ? channels.map(c => `<div class="admin-user-row">
            <span class="au-av">${c.visibility === 'private' ? icon('lock') : '#'}</span>
            <div class="au-meta"><b>#${esc(c.name)} <span class="pill">${esc(c.community_name || '')}</span></b><small>${esc(c.description || '')} · ${c.visibility === 'private' ? 'Privé' : 'Public'} · créé ${timeAgo(c.created_at)}</small></div>
            <div class="au-actions"><a class="btn btn-ghost btn-sm" href="/chat?channel=${esc(c.id)}">${icon('external')} Ouvrir</a><button class="btn btn-ghost btn-sm danger" data-achdel="${esc(c.id)}" data-name="${esc(c.name)}">${icon('trash')} Supprimer</button></div>
          </div>`).join('') : '<small class="muted">Aucun salon.</small>'}</div>
        </div>
        <div class="card settings-card">
          <h2>${icon('shield')} Bannissements <span class="count-badge">${bans.length}</span></h2>
          <div class="admin-table">${bans.length ? bans.map(b => `<div class="admin-user-row">
            <span class="au-av">${icon('lock')}</span>
            <div class="au-meta"><b>${esc(b.community_name || b.community_id)} · membre ${esc(String(b.user_id).slice(0, 10))}…</b><small>${b.banned_until ? 'Jusqu\'au ' + prettyDT(b.banned_until) : 'Permanent'}${b.reason ? ' · ' + esc(b.reason) : ''} · depuis ${timeAgo(b.created_at)}</small></div>
            <div class="au-actions"><button class="btn btn-ghost btn-sm" data-aunban="${esc(b.user_id)}" data-cid="${esc(b.community_id)}">${icon('check')} Débannir</button></div>
          </div>`).join('') : '<small class="muted">Aucun membre banni.</small>'}</div>
        </div>`;
      $$('[data-acdel]', body()).forEach(b => b.onclick = async () => {
        if (!confirm('Supprimer définitivement la communauté « ' + b.dataset.name + ' », ses salons et messages ?')) return;
        try { await social('communities/' + b.dataset.acdel, { method: 'DELETE' }); toast('Communauté supprimée'); loadCommunities(); } catch (e) { fail(e); }
      });
      $$('[data-achdel]', body()).forEach(b => b.onclick = async () => {
        if (!confirm('Supprimer le salon #' + b.dataset.name + ' et tous ses messages ?')) return;
        try { await social('channels/' + b.dataset.achdel, { method: 'DELETE' }); toast('Salon supprimé'); loadCommunities(); } catch (e) { fail(e); }
      });
      $$('[data-aunban]', body()).forEach(b => b.onclick = async () => {
        try { await social('communities/' + b.dataset.cid + '/bans/' + b.dataset.aunban, { method: 'DELETE' }); toast('Membre débanni'); loadCommunities(); } catch (e) { fail(e); }
      });
    } catch (e) { errorBox(e); }
  }

  /* ---------------- Journal ---------------- */
  async function loadLogs() {
    loading();
    try {
      const r = await social('admin/logs');
      const logs = r.logs || [];
      body().innerHTML = `<div class="card settings-card">
        <div class="card-head-row"><h2>${icon('list')} Journal de modération <span class="count-badge">${logs.length}</span></h2><button class="btn btn-ghost btn-sm" id="logsReload">${icon('refresh')} Actualiser</button></div>
        <div class="mod-table">${logs.length ? logs.map(l => `<div class="mod-row"><div class="mod-main"><div class="mod-title"><span class="pill">${esc(l.action)}</span><b>${esc(l.actor_name || 'Système')}</b><span class="muted small">${timeAgo(l.created_at)} · ${prettyDT(l.created_at)}</span></div><p>${l.target_type ? `<b>${esc(l.target_type)}</b> ${esc(String(l.target_id || '').slice(0, 24))}` : ''} ${l.note ? '· ' + esc(l.note) : ''}</p></div></div>`).join('') : '<small class="muted">Aucune action enregistrée.</small>'}</div>
      </div>`;
      $('#logsReload').onclick = loadLogs;
    } catch (e) { errorBox(e); }
  }

  /* ---------------- Paramètres ---------------- */
  async function loadSettings() {
    loading();
    try {
      const r = await social('admin/settings');
      const s = r.settings || {};
      body().innerHTML = `
        <div class="card settings-card">
          <h2>${icon('wrench')} Paramètres de la plateforme</h2>
          <label class="pref-row"><div><b>Inscriptions ouvertes</b><small>Si désactivé, aucun nouveau compte ne peut être créé (les membres existants peuvent toujours se connecter).</small></div><span class="switch"><input type="checkbox" id="setReg" ${s.registration_open !== '0' ? 'checked' : ''}/><i></i></span></label>
          <label class="pref-row"><div><b>Mode maintenance</b><small>Seuls les administrateurs peuvent utiliser la plateforme. Les autres membres voient un message de maintenance.</small></div><span class="switch"><input type="checkbox" id="setMaint" ${s.maintenance === '1' ? 'checked' : ''}/><i></i></span></label>
          <label class="field"><span>Message d'accueil / motd (affiché en tête du fil)</span><textarea class="input" id="setMotd" rows="3" maxlength="300" placeholder="Ex. Bienvenue sur LinkDrop ! Respectez les règles de la communauté.">${esc(s.motd || '')}</textarea></label>
          <div class="field-row">
            <label class="field"><span>Nom du site</span><input class="input" id="setSiteName" maxlength="60" value="${esc(s.site_name || 'LinkDrop')}"/></label>
          </div>
          <div class="form-actions"><button class="btn btn-primary" id="setSave">${icon('check')} Enregistrer les paramètres</button></div>
          <p class="muted small">État actuel : inscriptions <b>${s.registration_open !== '0' ? 'ouvertes' : 'fermées'}</b> · maintenance <b>${s.maintenance === '1' ? 'activée' : 'désactivée'}</b>.</p>
        </div>`;
      $('#setSave').onclick = async () => {
        try {
          await social('admin/settings', { method: 'PATCH', body: JSON.stringify({
            registration_open: $('#setReg').checked ? '1' : '0',
            maintenance: $('#setMaint').checked ? '1' : '0',
            motd: $('#setMotd').value.trim(),
            site_name: $('#setSiteName').value.trim() || 'LinkDrop',
          }) });
          toast('Paramètres enregistrés'); loadSettings();
        } catch (e) { fail(e); }
      };
    } catch (e) { errorBox(e); }
  }
})();
