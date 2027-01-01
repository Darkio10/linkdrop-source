/* ============================================================
   LinkDrop — Chat temps réel (style Discord)
   Communautés, salons, messages, DM, réactions, présence, frappe.
   API : /api/social/* + WebSocket /ws/social
   ============================================================ */
(function () {
  'use strict';
  const D = window.LD;
  const { $, $$, icon, esc, timeAgo, initials, social, toast } = D;

  let ME = null;
  let COMMS = [];          // communautés avec channels
  let THREADS = [];        // DM
  let DM_REQUESTS = [];    // demandes de message en attente
  let ONLINE = new Set();
  let active = { type: 'dm', communityId: null, channelId: null, dmId: null };
  let commInfo = null, chanInfo = null, commMembers = [], invites = [], bans = [];
  let msgs = [], pinned = [], dmInfo = null, dmMembers = [];
  let replyTo = null, attachment = null;
  let ws = null, wsTimer = null, wsReady = false;
  let typingMap = new Map(); // key -> Map(userId -> {name, timer})
  let lastTypingSent = 0;
  let dmArchived = false;
  let showMembers = window.innerWidth > 1050;
  let lastCommunity = {};
  let loadingMsgs = false;
  const expandedReacts = new Set();

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  const fail = e => toast(e?.message || 'Une erreur est survenue', 'err');
  const prettyTime = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); };
  const av = (u, cls = 'avatar') => (u && u.avatar)
    ? `<span class="${cls} av-img"><img src="${esc(u.avatar)}" alt="${esc(u.display_name || '')}" loading="lazy"/></span>`
    : `<span class="${cls}">${esc(initials(u?.display_name || u?.author?.display_name || 'M'))}</span>`;

  function linkify(text) {
    let s = esc(text || '');
    s = s.replace(/(^|[\s(])(#[A-Za-z0-9À-ÿ_-]{2,40})/g, (m, p, h) => `${p}<a class="msg-link" href="/feed?hashtag=${encodeURIComponent(h.slice(1))}">${h}</a>`);
    s = s.replace(/(https?:\/\/[^\s<]+)/g, m => `<a class="msg-link" href="${m}" target="_blank" rel="noopener noreferrer">${m}</a>`);
    s = s.replace(/@([A-Za-zÀ-ÿ0-9_-]{2,32})/gi, m => `<span class="mention">${m}</span>`);
    return s.replace(/\n/g, '<br>');
  }
  const roleLabel = r => r === 'owner' ? 'Propriétaire' : r === 'admin' ? 'Admin' : r === 'moderator' ? 'Modo' : '';
  const rolePill = r => r && r !== 'member' ? `<span class="pill ${r === 'owner' ? 'admin' : ''}">${esc(roleLabel(r))}</span>` : '';
  const customRolePill = cr => cr ? `<span class="pill role-tag" style="border-color:${esc(cr.color || '#7c3aed')};color:${esc(cr.color || '#7c3aed')}">${esc(cr.name)}</span>` : '';

  async function init() {
    try {
      ME = await D.renderShell('chat', {});
      await loadBootstrap();
      const startParams = new URLSearchParams(location.search);
      const wantCh = startParams.get('channel');
      const wantDm = startParams.get('dm');
      renderLayout();
      connectWs();
      if (wantDm) await openDm(wantDm);
      else if (wantCh) {
        let found = null;
        for (const c of COMMS) { const ch = (c.channels || []).find(x => x.id === wantCh); if (ch) { found = { c, ch }; break; } }
        if (found) await openChannel(found.c.id, found.ch.id);
        else await pickDefault();
      } else await pickDefault();
    } catch (e) {
      if (e && (e.message === 'no token' || e.status === 401)) return;
      console.error('[chat]', e);
      const c = $('#content');
      if (c) c.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Impossible de charger le chat</h3><p>${esc(e.message)}</p><button class="btn btn-primary" onclick="location.reload()">${icon('refresh')} Réessayer</button></div>`;
    }
  }

  async function loadBootstrap() {
    const b = await social('bootstrap');
    COMMS = b.communities || [];
    THREADS = b.threads || [];
    DM_REQUESTS = b.dm_requests || [];
    ONLINE = new Set(b.online || []);
    ME = { ...ME, ...b.me };
    window.LD_USER = ME;
  }

  async function pickDefault() {
    const withCh = COMMS.find(c => (c.channels || []).length);
    if (withCh) return openChannel(withCh.id, (withCh.channels[0] || {}).id);
    if (THREADS.length) return openDm(THREADS[0].id);
    if (DM_REQUESTS.length) return openDm(DM_REQUESTS[0].id);
    // Aucune communauté ni DM : créer automatiquement une communauté par défaut ? On affiche un état vide.
    renderEmpty();
  }

  /* ============================================================
     WebSocket temps réel
     ============================================================ */
  function connectWs() {
    const token = (() => { try { return localStorage.getItem('base44_access_token'); } catch { return ''; } })();
    if (!token) return;
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    try { ws = new WebSocket(proto + '//' + location.host + '/ws/social?token=' + encodeURIComponent(token)); }
    catch { return; }
    ws.onopen = () => { wsReady = true; sendSubscribe(); };
    ws.onclose = () => { wsReady = false; clearTimeout(wsTimer); wsTimer = setTimeout(connectWs, 3000); };
    ws.onerror = () => { try { ws.close(); } catch { } };
    ws.onmessage = ev => {
      let m; try { m = JSON.parse(ev.data); } catch { return; }
      handleWs(m);
    };
  }
  function wsSend(obj) { if (ws && ws.readyState === 1) { try { ws.send(JSON.stringify(obj)); } catch { } } }
  function sendSubscribe() {
    const channels = [];
    COMMS.forEach(c => (c.channels || []).forEach(ch => channels.push(ch.id)));
    wsSend({ type: 'subscribe', channels, dms: (active.type === 'dm' && active.dmId) ? [active.dmId] : [] });
  }

  function handleWs(m) {
    if (!m || !m.type) return;
    if (m.type === 'hello') { ONLINE = new Set(m.online || []); renderOnline(); return; }
    if (m.type === 'presence') { ONLINE.add(m.user_id); renderOnline(); renderMembers(); return; }
    if (m.type === 'presence_off') { ONLINE.delete(m.user_id); renderOnline(); renderMembers(); return; }
    if (m.type === 'typing') {
      if (active.type === 'channel' && m.channel_id === active.channelId) addTyping('ch:' + active.channelId, m);
      else if (active.type === 'dm' && m.dm_id === active.dmId) addTyping('dm:' + active.dmId, m);
      return;
    }
    if (m.type === 'message') { onIncomingMessage(m); return; }
    if (m.type === 'message_update') { onMessageUpdate(m); return; }
    if (m.type === 'message_delete') {
      const msg = msgs.find(x => x.id === m.message_id);
      if (msg) { msg.deleted = true; msg.text = ''; msg.attachment = null; msg.reactions = []; renderMessages(); }
      pinned = pinned.filter(p => p.id !== m.message_id);
      renderPinned();
      return;
    }
    if (m.type === 'feed_update') return;
    if (m.type === 'notification') {
      const n = m.notification || {};
      if (n.type !== 'message' || !active) toast(n.text || 'Nouvelle notification', 'info');
      bumpBell();
      return;
    }
    if (m.type === 'announcement') { toast('📢 ' + (m.text || 'Nouvelle annonce'), 'info', 7000); return; }
  }
  function bumpBell() { const b = $('#bellCount'); if (!b) return; const n = (parseInt(b.textContent) || 0) + 1; b.style.display = 'grid'; b.textContent = n > 9 ? '9+' : n; }

  function addTyping(key, m) {
    if (!m || m.user_id === ME.id) return;
    if (!typingMap.has(key)) typingMap.set(key, new Map());
    const map = typingMap.get(key);
    const prev = map.get(m.user_id);
    if (prev) clearTimeout(prev.timer);
    map.set(m.user_id, { name: m.name || 'Quelqu\'un', timer: setTimeout(() => { map.delete(m.user_id); renderTyping(); }, 3500) });
    renderTyping();
  }

  function onIncomingMessage(m) {
    const msg = m.message; if (!msg) return;
    msg.mine = msg.user_id === ME.id;
    if (m.channel_id) {
      if (active.type === 'channel' && active.channelId === m.channel_id) {
        if (msg.user_id !== ME.id) { pushMessage(msg); markReadChannelLater(); }
        else upsertLocal(msg);
      } else if (msg.user_id !== ME.id) {
        const c = COMMS.find(c => (c.channels || []).some(ch => ch.id === m.channel_id));
        const ch = c?.channels.find(ch => ch.id === m.channel_id);
        if (ch) { ch.unread = (ch.unread || 0) + 1; c._hasUnread = (c.channels || []).some(x => (x.unread || 0) > 0); renderSidebar(); }
      }
    } else if (m.dm_id) {
      const thread = THREADS.find(t => t.id === m.dm_id);
      if (active.type === 'dm' && active.dmId === m.dm_id) {
        if (msg.user_id !== ME.id) { pushMessage(msg); markReadDmLater(); }
        else upsertLocal(msg);
      } else if (thread) {
        if (msg.user_id !== ME.id && !thread._muted) thread.unread = (thread.unread || 0) + 1;
        thread.last_message = { text: msg.deleted ? 'Message supprimé' : (msg.text || 'Fichier'), created_at: msg.created_at, user_id: msg.user_id, attachment: msg.attachment || null };
        thread.updated_at = msg.created_at || thread.updated_at;
        THREADS.sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at)));
        renderSidebar();
      } else {
        // Nouvelle conversation DM créée par quelqu'un d'autre
        social('dm/' + m.dm_id).then(r => { if (r.thread) { if (r.thread.is_request) { if (!DM_REQUESTS.find(t => t.id === r.thread.id)) DM_REQUESTS.unshift(r.thread); } else if (!THREADS.find(t => t.id === r.thread.id)) { THREADS.push(r.thread); THREADS.sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at))); sendSubscribe(); } renderSidebar(); } }).catch(() => { });
      }
    }
  }

  function onMessageUpdate(m) {
    const incoming = m.message; if (!incoming) return;
    if (incoming.channel_id === active.channelId && active.type === 'channel' || incoming.dm_id === active.dmId && active.type === 'dm') {
      const idx = msgs.findIndex(x => x.id === incoming.id);
      if (idx >= 0) {
        const prev = msgs[idx];
        incoming.mine = incoming.user_id === ME.id;
        incoming.reactions = mergeReactions(prev.reactions, incoming.reactions, prev.mine);
        msgs[idx] = incoming;
        renderMessages();
      }
      const pi = pinned.findIndex(x => x.id === incoming.id);
      if (incoming.pinned) {
        if (pi >= 0) pinned[pi] = incoming; else pinned.push(incoming);
      } else if (pi >= 0) pinned.splice(pi, 1);
      renderPinned();
    }
  }
  function markReadChannelLater() { clearTimeout(markReadChannelLater._t); markReadChannelLater._t = setTimeout(() => markReadChannel(), 800); }
  function markReadDmLater() { clearTimeout(markReadDmLater._t); markReadDmLater._t = setTimeout(() => markReadDm(), 800); }
  async function markReadChannel() { if (active.type !== 'channel' || !active.channelId) return; try { await social('channels/' + active.channelId + '/read', { method: 'POST', body: JSON.stringify({ last_read: new Date().toISOString() }) }); } catch { } }
  async function markReadDm() { if (active.type !== 'dm' || !active.dmId) return; try { await social('dm/' + active.dmId + '/read', { method: 'POST', body: '{}' }); } catch { } }

  /* ============================================================
     Layout
     ============================================================ */
  function renderLayout() {
    const content = $('#content');
    content.classList.add('chat-content');
    content.innerHTML = `
      <div class="chat-shell">
        <aside class="chat-rail" id="chatRail"></aside>
        <aside class="chat-side" id="chatSide"></aside>
        <section class="chat-main">
          <header class="chat-head" id="chatHead"></header>
          <div class="chat-pinned" id="chatPinned" style="display:none"></div>
          <div class="chat-msgs" id="msgList"></div>
          <div class="chat-typing" id="typingBar"></div>
          <div class="chat-composer" id="composer">
            <div id="replyBar" class="compose-reply" style="display:none"></div>
            <div id="attachBar" class="compose-attach" style="display:none"></div>
            <div class="compose-row">
              <input type="file" id="chatFile" hidden/>
              <button class="icon-btn" id="attachBtn" title="Joindre un fichier">${icon('upload')}</button>
              <textarea id="chatInput" rows="1" placeholder="Écrire un message…"></textarea>
              <button class="btn btn-primary chat-send-btn" id="sendBtn" title="Envoyer">${icon('send')}</button>
            </div>
            <div class="compose-hint">Entrée pour envoyer · Maj+Entrée pour un retour à la ligne</div>
          </div>
          <div class="chat-readonly" id="chatReadonly" style="display:none"></div>
        </section>
        <aside class="chat-members" id="chatMembers"></aside>
      </div>`;
    bindComposer();
    renderSidebar();
    renderHead();
    renderMembers();
  }

  function renderEmpty() {
    $('#msgList').innerHTML = `<div class="empty-state"><div class="big">${icon('message')}</div><h3>Aucune conversation</h3><p>Créez ou rejoignez une communauté pour commencer à discuter.</p><button class="btn btn-primary" id="emptyCreate">${icon('plus')} Créer une communauté</button></div>`;
    $('#chatHead').innerHTML = `<div class="ch-title"><b>Chat</b></div>`;
    $('#emptyCreate') && ($('#emptyCreate').onclick = openCreateCommunityModal);
    setComposerForActive();
  }

  const commIcon = c => c.icon && !/^https?:/.test(c.icon) ? c.icon : (c.icon ? `<img src="${esc(c.icon)}" alt=""/>` : icon('users'));

  function renderSidebar() {
    const rail = $('#chatRail'), side = $('#chatSide');
    if (!rail || !side) return;
    const joined = COMMS.filter(c => c.joined || c.can_manage);
    rail.innerHTML = `
      <button class="rail-btn ${active.type === 'dm' ? 'active' : ''}" data-rail="dm" title="Messages privés">${icon('message')}</button>
      <div class="rail-sep"></div>
      ${joined.map(c => `<button class="rail-btn comm ${active.type === 'channel' && active.communityId === c.id ? 'active' : ''} ${c._hasUnread ? 'unread' : ''}" data-comm="${esc(c.id)}" title="${esc(c.name)}">${commIcon(c)}</button>`).join('')}
      <button class="rail-btn add" id="railAdd" title="Créer ou rejoindre une communauté">${icon('plus')}</button>
      <div class="rail-spacer"></div>
      <button class="rail-btn" data-go="/settings" title="Paramètres">${icon('settings')}</button>`;

    const curComm = COMMS.find(c => c.id === active.communityId);
    let sideHtml = '';
    if (active.type === 'channel' && curComm) {
      sideHtml += `
        <div class="side-head">
          <div class="side-comm"><span class="side-comm-ic">${commIcon(curComm)}</span><div><b>${esc(curComm.name)}</b><span>${curComm.visibility === 'private' ? 'Privée' : 'Publique'} · ${curComm.member_count || 0} membre${(curComm.member_count || 0) > 1 ? 's' : ''}</span></div></div>
          <div class="side-head-actions">
            ${curComm.can_manage ? `<button class="icon-btn sm" id="btnInvite" title="Inviter">${icon('link')}</button>` : ''}
            ${(curComm.owner_id === ME.id || ME.role === 'admin' || curComm.role === 'owner' || curComm.role === 'admin') ? `<button class="icon-btn sm" id="btnCommSettings" title="Paramètres de la communauté">${icon('settings')}</button>` : ''}
            <button class="icon-btn sm" id="btnCommDiscover" title="Découvrir des communautés">${icon('globe')}</button>
          </div>
        </div>
        <div class="side-scroll">
        <div class="side-label"><span>Salons</span>${curComm.can_manage ? `<button class="side-add" id="btnAddChannel" title="Créer un salon">${icon('plus')}</button>` : ''}</div>
        ${(curComm.channels || []).map(ch => `
          <button class="chan-row ${ch.id === active.channelId ? 'active' : ''}" data-chan="${esc(ch.id)}">
            <span class="chan-ic">${ch.visibility === 'private' ? icon('lock') : '#'}</span>
            <span class="chan-name">${esc(ch.name)}</span>
            ${ch.unread ? `<span class="badge">${ch.unread > 99 ? '99+' : ch.unread}</span>` : ''}
          </button>`).join('')}
        </div>`;
    } else {
      sideHtml += `
        <div class="side-head">
          <div class="side-comm"><span class="side-comm-ic">${icon('message')}</span><div><b>Messages privés</b><span>${THREADS.filter(t => !t.archived).length} conversation${THREADS.filter(t => !t.archived).length > 1 ? 's' : ''}</span></div></div>
          <div class="side-head-actions"><button class="icon-btn sm" id="btnNewDm" title="Nouvelle discussion">${icon('plus')}</button></div>
        </div>
        <div class="side-scroll">`;
    }
    const visibleThreads = THREADS.filter(t => (dmArchived ? t.archived : !t.archived));
    sideHtml += `
      ${(!dmArchived && DM_REQUESTS.length) ? `<div class="side-label dm-label req-label"><span>Demandes</span><span class="badge">${DM_REQUESTS.length}</span></div>
        <div class="req-list">${DM_REQUESTS.map(t => {
          const other = t.kind === 'direct' ? t.members.find(m => m.user_id !== ME.id) : null;
          const label = other?.display_name || t.name || 'Membre';
          return `<div class="dm-row req-row ${active.type === 'dm' && active.dmId === t.id ? 'active' : ''}" data-dm="${esc(t.id)}" title="Demande de ${esc(label)}">
            <span class="dm-av">${av({ display_name: label, avatar: other?.avatar })}</span>
            <span class="dm-meta"><b>${esc(label)}</b><small>${esc((t.last_message?.text || 'Demande de message').slice(0, 34))}</small></span>
            <span class="req-actions">
              <button class="icon-btn sm ok" data-req-accept="${esc(t.id)}" title="Accepter">${icon('check')}</button>
              <button class="icon-btn sm danger" data-req-decline="${esc(t.id)}" title="Refuser">${icon('x')}</button>
            </span>
          </div>`;
        }).join('')}</div>` : ''}
      <div class="side-label dm-label"><span>Messages privés</span><span class="side-label-actions">
        ${active.type === 'channel' ? `<button class="side-add" id="btnNewDm" title="Nouvelle discussion">${icon('plus')}</button>` : ''}
        <button class="side-add ${dmArchived ? 'on' : ''}" id="btnArchived" title="Archivées">${icon('bookmark')}</button></span></div>
      ${visibleThreads.map(t => {
        const other = t.kind === 'direct' ? t.members.find(m => m.user_id !== ME.id) : null;
        const label = t.kind === 'group' ? t.name : (other?.display_name || 'Moi');
        const online = t.kind === 'direct' && other && ONLINE.has(other.user_id);
        return `<button class="dm-row ${active.type === 'dm' && active.dmId === t.id ? 'active' : ''}" data-dm="${esc(t.id)}">
          <span class="dm-av">${t.kind === 'group' ? `<span class="avatar">${icon('users')}</span>` : av({ display_name: label, avatar: other?.avatar })}${online ? '<i class="presence-dot"></i>' : ''}</span>
          <span class="dm-meta"><b>${esc(label)}</b><small>${t.last_message ? esc((t.last_message.text || 'Fichier').slice(0, 38)) : 'Aucun message'}</small></span>
          ${t.unread ? `<span class="badge">${t.unread > 99 ? '99+' : t.unread}</span>` : ''}
        </button>`;
      }).join('') || `<div class="side-empty">${dmArchived ? 'Aucune conversation archivée.' : 'Aucune conversation. Cliquez sur + pour écrire à un membre.'}</div>`}
      </div>
      <button class="side-user" id="sideUser">
        ${av(ME, 'avatar')}
        <span class="su-meta"><b>${esc(ME.display_name || 'Membre')}</b><small>${esc(ME.status || 'En ligne')}</small></span>
        <span class="su-ic">${icon('edit')}</span>
      </button>`;
    side.innerHTML = sideHtml;

    // events rail
    $$('#chatRail [data-rail]').forEach(b => b.onclick = () => { active = { type: 'dm', communityId: null, channelId: null, dmId: null }; renderSidebar(); if (THREADS.length) openDm(THREADS[0].id); else if (DM_REQUESTS.length) openDm(DM_REQUESTS[0].id); else renderDmEmpty(); });
    $$('#chatRail [data-comm]').forEach(b => b.onclick = () => {
      const c = COMMS.find(x => x.id === b.dataset.comm); if (!c) return;
      const ch = (c.channels || []).find(x => x.id === lastCommunity[c.id]) || (c.channels || [])[0];
      if (ch) openChannel(c.id, ch.id); else openCommunityOnly(c.id);
    });
    $('#railAdd') && ($('#railAdd').onclick = openDiscoverModal);
    $$('#chatRail [data-go]').forEach(b => b.onclick = () => location.href = b.dataset.go);
    $$('#chatSide [data-chan]').forEach(b => b.onclick = () => openChannel(active.communityId, b.dataset.chan));
    $$('#chatSide [data-dm]').forEach(b => b.onclick = e => { if (e.target.closest('[data-req-accept],[data-req-decline]')) return; openDm(b.dataset.dm); });
    $$('#chatSide [data-req-accept]').forEach(b => b.onclick = e => { e.stopPropagation(); respondDmRequest(b.dataset.reqAccept, 'accept'); });
    $$('#chatSide [data-req-decline]').forEach(b => b.onclick = e => { e.stopPropagation(); respondDmRequest(b.dataset.reqDecline, 'decline'); });
    $('#btnInvite') && ($('#btnInvite').onclick = openInviteModal);
    $('#btnCommSettings') && ($('#btnCommSettings').onclick = openCommunitySettings);
    $('#btnCommDiscover') && ($('#btnCommDiscover').onclick = openDiscoverModal);
    $('#btnAddChannel') && ($('#btnAddChannel').onclick = openCreateChannelModal);
    $('#btnCommDiscover') && ($('#btnCommDiscover').onclick = openDiscoverModal);
    $('#btnNewDm') && ($('#btnNewDm').onclick = openNewDmModal);
    $('#btnArchived') && ($('#btnArchived').onclick = () => { dmArchived = !dmArchived; renderSidebar(); });
    $('#sideUser') && ($('#sideUser').onclick = openProfileModal);
  }

  function renderOnline() {
    $$('.presence-dot', $('#chatSide') || document).forEach(el => el.remove());
    // simple refresh of sidebar/members
    renderSidebar();
    renderMembers();
  }

  function renderHead() {
    const head = $('#chatHead'); if (!head) return;
    if (active.type === 'channel') {
      const c = COMMS.find(c => c.id === active.communityId);
      const ch = chanInfo || (c?.channels || []).find(x => x.id === active.channelId);
      if (!ch) { head.innerHTML = '<div class="ch-title"><b>Salon</b></div>'; return; }
      head.innerHTML = `
        <button class="icon-btn sm ch-side-toggle" id="toggleSide" title="Salons">${icon('menu')}</button>
        <div class="ch-title"><span class="ch-hash">${ch.visibility === 'private' ? icon('lock') : '#'}</span><div><b>${esc(ch.name)}</b><small>${esc(ch.description || (c ? c.name : ''))}</small></div></div>
        <div class="ch-actions">
          <button class="icon-btn sm" id="chSearchBtn" title="Rechercher dans le salon">${icon('search')}</button>
          <button class="icon-btn sm ${showMembers ? 'on' : ''}" id="chMembersBtn" title="Membres">${icon('users')}</button>
          ${ch.can_manage ? `<button class="icon-btn sm" id="chSettingsBtn" title="Paramètres du salon">${icon('settings')}</button>` : ''}
        </div>`;
    } else {
      const t = dmInfo || THREADS.find(t => t.id === active.dmId);
      if (!t) { head.innerHTML = `<div class="ch-title"><b>Messages privés</b></div><div class="ch-actions"><button class="icon-btn sm ch-side-toggle" id="toggleSide">${icon('menu')}</button></div>`; }
      else {
        const other = t.kind === 'direct' ? t.members.find(m => m.user_id !== ME.id) : null;
        const label = t.kind === 'group' ? t.name : (other?.display_name || 'Moi');
        head.innerHTML = `
          <button class="icon-btn sm ch-side-toggle" id="toggleSide" title="Conversations">${icon('menu')}</button>
          <div class="ch-title">${t.kind === 'group' ? `<span class="avatar sm">${icon('users')}</span>` : av({ display_name: label, avatar: other?.avatar }, 'avatar sm')}
            <div><b>${esc(label)}</b><small>${t.kind === 'group' ? `${t.member_count} membres` : (ONLINE.has(other?.user_id) ? '● En ligne' : 'Hors ligne')}</small></div></div>
          <div class="ch-actions">
            <button class="icon-btn sm" id="dmSearchBtn" title="Rechercher">${icon('search')}</button>
            ${t.kind === 'group' ? `<button class="icon-btn sm" id="dmAddMemberBtn" title="Ajouter un membre">${icon('userPlus')}</button>` : ''}
            <button class="icon-btn sm" id="dmArchiveBtn" title="${t.archived ? 'Désarchiver' : 'Archiver'}">${icon('bookmark')}</button>
            <button class="icon-btn sm ${showMembers ? 'on' : ''}" id="dmMembersBtn" title="Membres">${icon('users')}</button>
            ${t.kind === 'group' ? `<button class="icon-btn sm danger" id="dmDeleteBtn" title="Quitter / supprimer">${icon('trash')}</button>` : ''}
          </div>`;
      }
    }
    bindHead();
  }

  function bindHead() {
    const side = $('#chatSide');
    $('#toggleSide') && ($('#toggleSide').onclick = () => side.classList.toggle('open'));
    $('#chMembersBtn') && ($('#chMembersBtn').onclick = () => { showMembers = !showMembers; renderHead(); renderMembers(); });
    $('#dmMembersBtn') && ($('#dmMembersBtn').onclick = () => { showMembers = !showMembers; renderHead(); renderMembers(); });
    $('#chSearchBtn') && ($('#chSearchBtn').onclick = openMessageSearch);
    $('#dmSearchBtn') && ($('#dmSearchBtn').onclick = openMessageSearch);
    $('#chSettingsBtn') && ($('#chSettingsBtn').onclick = openChannelSettingsModal);
    $('#dmAddMemberBtn') && ($('#dmAddMemberBtn').onclick = openDmAddMemberModal);
    $('#dmArchiveBtn') && ($('#dmArchiveBtn').onclick = async () => {
      try {
        const r = await social('dm/' + active.dmId, { method: 'PATCH', body: JSON.stringify({ archived: !dmInfo.archived }) });
        dmInfo = r.thread; const t = THREADS.find(x => x.id === active.dmId); if (t) t.archived = r.thread.archived;
        renderHead(); renderSidebar(); toast(r.thread.archived ? 'Conversation archivée' : 'Conversation désarchivée');
      } catch (e) { fail(e); }
    });
    $('#dmDeleteBtn') && ($('#dmDeleteBtn').onclick = async () => {
      if (!confirm('Quitter cette conversation ?' + (dmInfo.kind === 'group' && dmInfo.members.length <= 1 ? '' : ''))) return;
      try {
        await social('dm/' + active.dmId, { method: 'DELETE' });
        THREADS = THREADS.filter(t => t.id !== active.dmId);
        toast('Conversation quittée');
        sendSubscribe(); renderSidebar();
        if (THREADS.length) openDm(THREADS[0].id); else renderDmEmpty();
      } catch (e) { fail(e); }
    });
  }

  function renderDmEmpty() {
    active = { type: 'dm', communityId: null, channelId: null, dmId: null };
    msgs = []; pinned = []; dmInfo = null; dmMembers = []; renderHead(); renderMessages(); renderMembers(); renderSidebar();
    $('#msgList').innerHTML = `<div class="empty-state"><div class="big">${icon('message')}</div><h3>Vos messages privés</h3><p>Sélectionnez une conversation ou démarrez-en une nouvelle.</p><button class="btn btn-primary" id="emptyNewDm">${icon('plus')} Nouvelle discussion</button></div>`;
    $('#emptyNewDm') && ($('#emptyNewDm').onclick = openNewDmModal);
    setComposerForActive();
  }

  function renderMembers() {
    const el = $('#chatMembers'); if (!el) return;
    el.classList.toggle('open', showMembers);
    if (active.type === 'channel') {
      const list = commMembers.slice().sort((a, b) => {
        const o = { owner: 0, admin: 1, moderator: 2, member: 3 };
        return (o[a.role] ?? 9) - (o[b.role] ?? 9) || String(a.display_name).localeCompare(String(b.display_name));
      });
      const online = list.filter(m => ONLINE.has(m.user_id)), offline = list.filter(m => !ONLINE.has(m.user_id));
      const row = m => `<div class="memb-row" data-member="${esc(m.user_id)}">
        <span class="memb-av">${av({ display_name: m.display_name, avatar: m.avatar }, 'avatar sm')}${ONLINE.has(m.user_id) ? '<i class="presence-dot"></i>' : ''}</span>
        <div class="memb-meta"><b>${esc(m.display_name || 'Membre')} ${rolePill(m.role)} ${customRolePill(m.custom_role)}</b><small>${esc(m.status || (ONLINE.has(m.user_id) ? 'En ligne' : 'Hors ligne'))}</small></div>
        ${commInfo?.can_manage ? `<button class="icon-btn sm" data-member-menu="${esc(m.user_id)}">${icon('settings')}</button>` : ''}
      </div>`;
      el.innerHTML = `<div class="memb-head"><b>Membres</b><span>${list.length}</span></div><div class="memb-scroll">
        ${online.length ? `<div class="memb-label">En ligne — ${online.length}</div>${online.map(row).join('')}` : ''}
        ${offline.length ? `<div class="memb-label">Hors ligne — ${offline.length}</div>${offline.map(row).join('')}` : ''}
      </div>`;
    } else if (active.type === 'dm') {
      el.innerHTML = `<div class="memb-head"><b>Participants</b><span>${dmMembers.length}</span></div><div class="memb-scroll">
        ${dmMembers.map(m => `<div class="memb-row" data-member="${esc(m.user_id)}">
          <span class="memb-av">${av({ display_name: m.display_name, avatar: m.avatar }, 'avatar sm')}${ONLINE.has(m.user_id) ? '<i class="presence-dot"></i>' : ''}</span>
          <div class="memb-meta"><b>${esc(m.display_name || 'Membre')}${m.user_id === ME.id ? ' <span class="pill">Vous</span>' : ''}</b><small>${esc(m.status || '')}</small></div>
        </div>`).join('')}
      </div>${dmInfo?.kind === 'group' ? `<button class="btn btn-ghost btn-block" id="dmAddMember2">${icon('userPlus')} Ajouter un membre</button>` : ''}`;
      $('#dmAddMember2') && ($('#dmAddMember2').onclick = openDmAddMemberModal);
    } else el.innerHTML = '';
    $$('[data-member-menu]', el).forEach(b => b.onclick = e => { e.stopPropagation(); openMemberMenu(b.dataset.memberMenu); });
    $$('.memb-row[data-member]', el).forEach(r => r.onclick = e => {
      if (e.target.closest('[data-member-menu]')) return;
      const uid = r.dataset.member;
      if (uid === ME.id) return;
      const m = (active.type === 'channel' ? commMembers : dmMembers).find(x => x.user_id === uid);
      if (active.type === 'dm') return;
      location.href = '/u/' + uid;
    });
  }

  function renderTyping() {
    const bar = $('#typingBar'); if (!bar) return;
    const key = active.type === 'channel' ? 'ch:' + active.channelId : active.type === 'dm' ? 'dm:' + active.dmId : '';
    const map = typingMap.get(key);
    if (!map || !map.size) { bar.innerHTML = ''; return; }
    const names = Array.from(map.values()).map(v => v.name);
    bar.innerHTML = `<span class="typing-dots"><i></i><i></i><i></i></span> ${names.length === 1 ? `${esc(names[0])} écrit…` : `${esc(names.slice(0, 2).join(', '))} écrivent…`}`;
  }

  /* ============================================================
     Chargement / ouverture salon, DM, communauté
     ============================================================ */
  async function openCommunityOnly(cid) {
    try {
      const r = await social('communities/' + cid);
      commInfo = r.community; commMembers = r.members || []; invites = r.invites || []; bans = r.bans || [];
      const c = COMMS.find(x => x.id === cid); if (c) c.channels = r.channels || c.channels;
      active = { type: 'channel', communityId: cid, channelId: null, dmId: null };
      const ch = (r.channels || [])[0];
      if (ch) return openChannel(cid, ch.id);
      msgs = []; pinned = []; chanInfo = null;
      renderSidebar(); renderHead(); renderMessages(); renderMembers(); renderPinned(); setComposerForActive();
    } catch (e) { fail(e); }
  }

  async function openChannel(cid, chId) {
    if (active.type === 'channel' && active.channelId === chId) { $('#chatSide')?.classList.remove('open'); return; }
    lastCommunity[cid] = chId;
    active = { type: 'channel', communityId: cid, channelId: chId, dmId: null };
    replyTo = null; attachment = null; updateReplyBar(); updateAttachBar();
    const c = COMMS.find(x => x.id === cid);
    const ch = (c?.channels || []).find(x => x.id === chId);
    chanInfo = ch || null;
    if (!commInfo || commInfo.id !== cid) {
      try {
        const r = await social('communities/' + cid);
        commInfo = r.community; commMembers = r.members || []; invites = r.invites || []; bans = r.bans || [];
        if (c) { c.can_manage = r.community.can_manage; c.channels = (r.channels || []).map(ch => ({ ...ch })); }
      } catch (e) { fail(e); return; }
    }
    if (c) { c._hasUnread = false; (c.channels || []).forEach(x => { if (x.id === chId) x.unread = 0; }); }
    sendSubscribe();
    renderSidebar(); renderHead(); renderMembers(); renderTyping();
    try { history.replaceState(null, '', '/chat?channel=' + encodeURIComponent(chId)); } catch { }
    await loadMessages(chId);
  }

  async function loadMessages(chId, qs = '') {
    loadingMsgs = true;
    const box = $('#msgList');
    if (box && !msgs.length) box.innerHTML = `<div class="chat-loading">${icon('refresh')} Chargement des messages…</div>`;
    try {
      const r = await social('channels/' + chId + '/messages?limit=80' + (qs ? '&q=' + encodeURIComponent(qs) : ''));
      if (active.type !== 'channel' || active.channelId !== chId) return;
      msgs = r.messages || []; pinned = r.pinned || []; chanInfo = r.channel || chanInfo;
      const c = COMMS.find(x => x.id === active.communityId); if (c && chanInfo) { const ch = c.channels.find(x => x.id === chId); if (ch) { ch.unread = 0; Object.assign(ch, { can_post: chanInfo.can_post, can_manage: chanInfo.can_manage, visibility: chanInfo.visibility, name: chanInfo.name, description: chanInfo.description }); } }
      if (qs) msgs = r.messages || [];
      renderHead(); renderPinned(); renderMessages(true);
      markReadChannel();
    } catch (e) {
      if (box) box.innerHTML = `<div class="empty-state"><p>${esc(e.message || 'Erreur de chargement')}</p><button class="btn btn-ghost" onclick="location.reload()">Réessayer</button></div>`;
    } finally { loadingMsgs = false; setComposerForActive(); }
  }

  async function openDm(tid) {
    active = { type: 'dm', communityId: null, channelId: null, dmId: tid };
    replyTo = null; attachment = null; updateReplyBar(); updateAttachBar();
    sendSubscribe();
    const t0 = THREADS.find(t => t.id === tid); dmInfo = t0 || null; dmMembers = t0?.members || []; msgs = []; pinned = [];
    renderSidebar(); renderHead(); renderMembers(); renderTyping(); renderPinned();
    $('#chatSide')?.classList.remove('open');
    try { history.replaceState(null, '', '/chat?dm=' + encodeURIComponent(tid)); } catch { }
    const box = $('#msgList'); if (box) box.innerHTML = `<div class="chat-loading">${icon('refresh')} Chargement de la conversation…</div>`;
    try {
      const r = await social('dm/' + tid + '/messages?limit=80');
      if (active.type !== 'dm' || active.dmId !== tid) return;
      dmInfo = r.thread; dmMembers = r.members || []; msgs = r.messages || []; pinned = r.pinned || [];
      if (t0) { t0.unread = 0; t0.members = dmMembers; t0.member_count = dmMembers.length; if (r.thread) t0.name = r.thread.name; }
      renderHead(); renderMembers(); renderMessages(true); renderSidebar();
      markReadDm();
      if (r.thread?.kind === 'group' && !THREADS.find(t => t.id === tid)) { THREADS.push(r.thread); sendSubscribe(); renderSidebar(); }
      if (r.thread?.is_request && !DM_REQUESTS.find(t => t.id === tid)) { DM_REQUESTS.unshift(r.thread); renderSidebar(); }
    } catch (e) {
      if (box) box.innerHTML = `<div class="empty-state"><p>${esc(e.message || 'Conversation introuvable')}</p><a class="btn btn-ghost" href="/chat">Retour</a></div>`;
    }
    setComposerForActive();
  }

  function activeCanSend() {
    if (active.type === 'channel') return !!(chanInfo && chanInfo.can_post);
    if (active.type === 'dm') return !!(dmInfo && dmInfo.can_send !== false && dmInfo.request_state !== 'pending');
    return false;
  }
  function setComposerForActive() {
    const comp = $('#composer'), ro = $('#chatReadonly'); if (!comp || !ro) return;
    const can = activeCanSend();
    comp.style.display = can ? '' : 'none';
    ro.innerHTML = '';
    let showRo = false;
    if (active.type === 'dm' && dmInfo) {
      if (dmInfo.request_state === 'pending') {
        showRo = true;
        const other = dmInfo.members?.find(m => m.user_id !== ME.id);
        ro.innerHTML = `<div class="req-banner"><span class="req-banner-ic">${icon('inbox')}</span><div class="req-banner-meta"><b>Demande de message</b><small>${esc(other?.display_name || 'Ce membre')} souhaite vous écrire. Acceptez pour répondre, refusez pour ignorer, ou bloquez définitivement.</small></div><div class="req-banner-actions"><button class="btn btn-primary btn-sm" id="roAcceptReq">${icon('check')} Accepter</button><button class="btn btn-ghost btn-sm" id="roDeclineReq">${icon('x')} Refuser</button><button class="btn btn-ghost btn-sm danger" id="roBlockReq">${icon('shield')} Bloquer</button></div></div>`;
      } else if (dmInfo.awaiting_acceptance) {
        showRo = true;
        ro.innerHTML = `<div class="req-banner pending">${icon('clock')} Demande envoyée — en attente d'acceptation par ${esc(dmInfo.name || 'le destinataire')}. Vous pouvez préciser votre message ci-dessous.</div>`;
      }
    }
    if (!can && !showRo && active.type === 'channel' && chanInfo) {
      const banned = commInfo?.banned;
      const canJoin = commInfo && !commInfo.joined && !banned && commInfo.visibility !== 'private';
      ro.innerHTML = banned ? `${icon('shield')} Vous êtes banni de cette communauté.` : (canJoin ? `${icon('lock')} Rejoignez la communauté pour écrire dans ce salon. <button class="btn btn-primary btn-sm" id="roJoin">Rejoindre</button>` : `${icon('lock')} Vous n'avez pas accès à l'envoi dans ce salon privé.`);
      showRo = true;
      const jb = $('#roJoin'); if (jb) jb.onclick = () => joinCommunity(active.communityId);
    }
    ro.style.display = showRo ? '' : 'none';
    const acc = $('#roAcceptReq'); if (acc) acc.onclick = () => respondDmRequest(dmInfo.id, 'accept');
    const dec = $('#roDeclineReq'); if (dec) dec.onclick = () => { if (confirm('Refuser cette demande de message ?')) respondDmRequest(dmInfo.id, 'decline'); };
    const blk = $('#roBlockReq'); if (blk) blk.onclick = () => { if (confirm('Bloquer ce membre ? Il ne pourra plus vous écrire ni suivre votre profil.')) respondDmRequest(dmInfo.id, 'block'); };
    const input = $('#chatInput'); if (input) input.placeholder = active.type === 'dm' ? 'Écrire un message privé…' : (chanInfo ? 'Message dans #' + chanInfo.name : 'Écrire un message…');
  }

  async function respondDmRequest(tid, action) {
    try {
      const r = await social('dm/' + tid + '/request', { method: 'POST', body: JSON.stringify({ action }) });
      DM_REQUESTS = DM_REQUESTS.filter(t => t.id !== tid);
      if (action === 'accept') {
        const dt = r.thread || (await social('dm/' + tid)).thread;
        if (dt) {
          const i = THREADS.findIndex(t => t.id === tid); if (i >= 0) THREADS[i] = dt; else THREADS.unshift(dt);
          THREADS.sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at)));
          if (active.type === 'dm' && active.dmId === tid) { dmInfo = dt; THREADS = THREADS; }
        }
        toast('Demande acceptée — vous pouvez répondre');
        sendSubscribe(); renderSidebar();
        if (active.type === 'dm' && active.dmId === tid) { await openDm(tid); }
        else if (r.thread) openDm(tid);
      } else if (action === 'decline') {
        THREADS = THREADS.filter(t => t.id !== tid);
        toast('Demande refusée');
        renderSidebar();
        if (active.type === 'dm' && active.dmId === tid) renderDmEmpty();
      } else {
        THREADS = THREADS.filter(t => t.id !== tid);
        toast('Membre bloqué');
        renderSidebar();
        if (active.type === 'dm' && active.dmId === tid) renderDmEmpty();
      }
    } catch (e) { fail(e); }
  }

  async function joinCommunity(cid) {
    try {
      await social('communities/' + cid + '/join', { method: 'POST', body: '{}' });
      toast('Vous avez rejoint la communauté');
      const b = await social('bootstrap'); COMMS = b.communities || []; THREADS = b.threads || [];
      const r = await social('communities/' + cid);
      commInfo = r.community; commMembers = r.members || [];
      const c = COMMS.find(x => x.id === cid); if (c) { c.joined = true; c.can_manage = r.community.can_manage; c.channels = r.channels || c.channels; c._hasUnread = (c.channels || []).some(x => (x.unread || 0) > 0); }
      sendSubscribe(); renderSidebar();
      if (active.communityId === cid && active.channelId) { chanInfo = (r.channels || []).find(x => x.id === active.channelId) || (c?.channels || []).find(x => x.id === active.channelId) || chanInfo; renderMembers(); await loadMessages(active.channelId); }
    } catch (e) { fail(e); }
  }

  /* ============================================================
     Rendu des messages
     ============================================================ */
  function renderPinned() {
    const el = $('#chatPinned'); if (!el) return;
    if (!pinned.length) { el.style.display = 'none'; el.innerHTML = ''; return; }
    el.style.display = '';
    el.innerHTML = `<span class="pin-label">${icon('bookmark')} Épinglés (${pinned.length})</span>` +
      pinned.slice(0, 6).map(p => `<button class="pin-item" data-goto="${esc(p.id)}" title="${esc(p.text || '')}">${esc((p.text || 'Fichier').slice(0, 60))}</button>`).join('');
    $$('.pin-item', el).forEach(b => b.onclick = () => scrollToMessage(b.dataset.goto));
  }
  function scrollToMessage(id) {
    const node = document.querySelector(`.msg-row[data-id="${CSS.escape(id)}"]`);
    if (!node) { toast('Message plus ancien que les messages chargés — ouvrez la recherche du salon pour le retrouver', 'info'); return; }
    node.scrollIntoView({ behavior: 'smooth', block: 'center' });
    node.classList.add('flash'); setTimeout(() => node.classList.remove('flash'), 1600);
  }

  function mergeReactions(prev, next) {
    return (next || []).map(r => ({ ...r, me: prev?.find(p => p.emoji === r.emoji)?.me || false }));
  }
  function upsertLocal(msg) {
    const idx = msgs.findIndex(x => x.id === msg.id);
    if (idx >= 0) msgs[idx] = msg; else msgs.push(msg);
    renderMessages(true);
  }
  function pushMessage(msg) {
    if (msgs.some(x => x.id === msg.id)) { renderMessages(); return; }
    msgs.push(msg);
    const box = $('#msgList');
    const nearBottom = !box || (box.scrollHeight - box.scrollTop - box.clientHeight < 180);
    renderMessages(nearBottom);
  }

  function messageRow(m) {
    if (m.deleted) {
      return `<div class="msg-row deleted" data-id="${esc(m.id)}"><div class="msg-gutter"></div><div class="msg-body"><span class="msg-deleted">${icon('trash')} Message supprimé</span></div></div>`;
    }
    const a = m.author || { display_name: 'Membre', id: m.user_id, role: 'user' };
    const role = a.role === 'admin' ? '<span class="pill admin">Admin</span>' : (a.badges || []).some(b => b.id === 'verified') ? '<span class="pill success">Vérifié</span>' : '';
    let att = '';
    if (m.attachment) {
      const at = m.attachment;
      if ((at.mime || '').startsWith('image/') || /\.(png|jpe?g|gif|webp|svg|avif)$/i.test(at.url || '')) att = `<a href="${esc(at.url)}" target="_blank" rel="noopener" class="msg-image"><img src="${esc(at.url)}" alt="${esc(at.name)}" loading="lazy"/></a>`;
      else if ((at.mime || '').startsWith('video/')) att = `<video class="msg-video" src="${esc(at.url)}" controls preload="metadata"></video>`;
      else if ((at.mime || '').startsWith('audio/')) att = `<audio class="msg-audio" src="${esc(at.url)}" controls></audio>`;
      else att = `<a class="msg-file" href="${esc(at.url)}" target="_blank" rel="noopener">${icon('file')}<span><b>${esc(at.name || 'Fichier')}</b><small>${D.fmtBytes(at.size || 0)}</small></span>${icon('download')}</a>`;
    }
    const reacts = (m.reactions || []).length ? `<div class="msg-reacts">${m.reactions.map(r => `<button class="react-chip ${r.me ? 'me' : ''}" data-react="${esc(r.emoji)}" data-msg="${esc(m.id)}">${r.emoji} <span>${r.count}</span></button>`).join('')}
      <button class="react-chip add" data-react-open="${esc(m.id)}" title="Ajouter une réaction">${icon('plus')}</button></div>` : '';
    return `<div class="msg-row ${m.mine ? 'mine' : ''} ${m.pinned ? 'pinned-msg' : ''}" data-id="${esc(m.id)}">
      <div class="msg-gutter">${av(a, 'avatar')}</div>
      <div class="msg-body">
        <div class="msg-meta"><a class="msg-author" href="/u/${esc(m.user_id)}">${esc(a.display_name || 'Membre')}</a>${role}${m.pinned ? `<span class="pill">${icon('bookmark')} Épinglé</span>` : ''}<time title="${esc(m.created_at)}">${prettyTime(m.created_at)}${m.edited_at ? ' · modifié' : ''}</time></div>
        ${m.reply ? `<button class="msg-reply-quote" data-goto="${esc(m.reply.id)}">${icon('arrowLeft')} <b>${esc(m.reply.author_name || 'Membre')}</b> ${esc(m.reply.text || '')}</button>` : ''}
        ${m.text ? `<div class="msg-text">${linkify(m.text)}</div>` : ''}
        ${att || ''}
        ${reacts}
        <div class="msg-actions">
          <button data-act="react" data-msg="${esc(m.id)}" title="Réagir">😀</button>
          <button data-act="reply" data-msg="${esc(m.id)}" title="Répondre">${icon('arrowLeft')}</button>
          ${(m.mine || staffActive()) ? (m.pinned ? `<button data-act="pin" data-msg="${esc(m.id)}" title="Désépingler">${icon('bookmark')}</button>` : `<button data-act="pin" data-msg="${esc(m.id)}" title="Épingler">${icon('bookmarkPlus')}</button>`) : ''}
          ${m.mine ? `<button data-act="edit" data-msg="${esc(m.id)}" title="Modifier">${icon('edit')}</button>` : ''}
          ${(m.mine || staffActive()) ? `<button data-act="delete" data-msg="${esc(m.id)}" title="Supprimer">${icon('trash')}</button>` : ''}
          ${!m.mine ? `<button data-act="report" data-msg="${esc(m.id)}" title="Signaler">${icon('flag')}</button>` : ''}
        </div>
      </div>
    </div>`;
  }

  function staffActive() {
    if (active.type === 'dm') return false;
    return !!(ME.role === 'admin' || commInfo?.can_manage || commInfo?.owner_id === ME.id);
  }

  function renderMessages(scrollBottom = false) {
    const box = $('#msgList'); if (!box) return;
    if (!msgs.length) {
      box.innerHTML = `<div class="chat-welcome">
        <div class="cw-ic">${active.type === 'dm' ? icon('message') : '#'}</div>
        <h3>${active.type === 'dm' ? 'Début de la conversation' : 'Bienvenue dans #' + esc(chanInfo?.name || '')}</h3>
        <p>${active.type === 'dm' ? 'Envoyez le premier message pour démarrer la discussion.' : esc(chanInfo?.description || 'Ce salon est tout nouveau. Soyez le premier à écrire !')}</p>
      </div>`;
      return;
    }
    // regroupement des messages consécutifs du même auteur (moins de 5 minutes)
    let prev = null;
    const html = msgs.map(m => {
      const same = prev && !m.deleted && !prev.deleted && prev.user_id === m.user_id && (new Date(m.created_at) - new Date(prev.created_at) < 300000) && !m.reply && !m.pinned;
      const row = messageRow(m);
      prev = m;
      return same ? row.replace('<div class="msg-gutter">' + av(m.author || { display_name: 'M' }, 'avatar') + '</div>', '<div class="msg-gutter compact"></div>') : row;
    }).join('');
    box.innerHTML = html;
    if (scrollBottom) box.scrollTop = box.scrollHeight;

    box.querySelectorAll('[data-react]').forEach(b => b.onclick = () => toggleReaction(b.dataset.msg, b.dataset.react));
    box.querySelectorAll('[data-react-open]').forEach(b => b.onclick = e => { e.stopPropagation(); openReactPicker(b, b.dataset.reactOpen); });
    box.querySelectorAll('[data-act]').forEach(b => b.onclick = e => { e.stopPropagation(); handleMsgAction(b.dataset.act, b.dataset.msg); });
    box.querySelectorAll('[data-goto]').forEach(b => b.onclick = () => scrollToMessage(b.dataset.goto));
  }

  function openReactPicker(anchor, msgId) {
    closePop();
    const pop = document.createElement('div');
    pop.className = 'react-pop';
    pop.innerHTML = ['👍', '❤️', '😂', '🔥', '🎉', '😮', '😢', '👀', '✅', '🙏'].map(e => `<button data-e="${e}">${e}</button>`).join('');
    document.body.appendChild(pop);
    const r = anchor.getBoundingClientRect();
    pop.style.left = Math.min(window.innerWidth - 250, Math.max(8, r.left - 40)) + 'px';
    pop.style.top = Math.max(8, r.top - 52) + 'px';
    pop.querySelectorAll('button').forEach(b => b.onclick = () => { closePop(); toggleReaction(msgId, b.dataset.e); });
    setTimeout(() => document.addEventListener('click', closePop, { once: true }), 0);
  }
  function closePop() { $$('.react-pop').forEach(p => p.remove()); }

  async function toggleReaction(msgId, emoji) {
    if (active.type === 'channel' && !chanInfo?.can_post) { toast('Vous ne pouvez pas réagir dans ce salon', 'err'); return; }
    try {
      const r = await social('messages/' + msgId + '/reactions', { method: 'POST', body: JSON.stringify({ emoji }) });
      const msg = r.message; if (!msg) return;
      const idx = msgs.findIndex(x => x.id === msgId);
      if (idx >= 0) { msg.mine = msgs[idx].mine; msgs[idx] = msg; renderMessages(); }
      const pi = pinned.findIndex(x => x.id === msgId); if (pi >= 0) pinned[pi] = msg;
    } catch (e) { fail(e); }
  }

  async function handleMsgAction(act, msgId) {
    const msg = msgs.find(m => m.id === msgId); if (!msg) return;
    if (act === 'react') {
      const btn = document.querySelector(`.msg-row[data-id="${CSS.escape(msgId)}"] [data-act="react"]`);
      if (btn) openReactPicker(btn, msgId); else toggleReaction(msgId, '👍');
      return;
    }
    if (act === 'reply') { setReply(msg); return; }
    if (act === 'pin') {
      try {
        const r = await social('messages/' + msgId + '/pin', { method: 'POST', body: '{}' });
        msg.pinned = r.pinned;
        if (r.pinned) { if (!pinned.some(p => p.id === msg.id)) pinned.unshift(msg); } else pinned = pinned.filter(p => p.id !== msgId);
        renderPinned(); renderMessages();
        toast(r.pinned ? 'Message épinglé' : 'Message désépinglé');
      } catch (e) { fail(e); }
      return;
    }
    if (act === 'edit') {
      const m = D.openModal(`<div class="modal-head"><h3>Modifier le message</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
        <textarea class="input modal-textarea" id="editMsgText" rows="4">${esc(msg.text || '')}</textarea>
        <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Annuler</button><button class="btn btn-primary" id="editMsgSave">${icon('check')} Enregistrer</button></div>`);
      $('#editMsgSave', m.root).onclick = async () => {
        const text = $('#editMsgText', m.root).value.trim(); if (!text) return;
        try {
          const r = await social('messages/' + msgId, { method: 'PATCH', body: JSON.stringify({ text }) });
          const idx = msgs.findIndex(x => x.id === msgId); if (idx >= 0) msgs[idx] = r.message;
          m.close(); renderMessages();
        } catch (e) { fail(e); }
      };
      return;
    }
    if (act === 'delete') {
      if (!confirm('Supprimer ce message ?')) return;
      try { await social('messages/' + msgId, { method: 'DELETE' }); msg.deleted = true; msg.text = ''; msg.attachment = null; msg.reactions = []; pinned = pinned.filter(p => p.id !== msgId); renderMessages(); renderPinned(); toast('Message supprimé'); }
      catch (e) { fail(e); }
      return;
    }
    if (act === 'report') {
      const m = D.openModal(`<div class="modal-head"><h3>Signaler ce message</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
        <label class="field"><span>Motif</span><select class="input" id="repReason"><option>Spam</option><option>Harcèlement</option><option>Contenu inapproprié</option><option>Désinformation</option><option>Autre</option></select></label>
        <label class="field"><span>Détails (optionnel)</span><textarea class="input" id="repDetails" rows="3"></textarea></label>
        <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Annuler</button><button class="btn btn-primary" id="repSend">${icon('flag')} Signaler</button></div>`);
      $('#repSend', m.root).onclick = async () => {
        try { await social('reports', { method: 'POST', body: JSON.stringify({ target_type: 'message', target_id: msgId, reason: $('#repReason', m.root).value, details: $('#repDetails', m.root).value }) }); m.close(); toast('Signalement envoyé à la modération'); }
        catch (e) { fail(e); }
      };
    }
  }

  /* ============================================================
     Composer : réponse, pièce jointe, envoi, frappe
     ============================================================ */
  function setReply(msg) { replyTo = msg; updateReplyBar(); $('#chatInput')?.focus(); }
  function updateReplyBar() {
    const bar = $('#replyBar'); if (!bar) return;
    if (!replyTo) { bar.style.display = 'none'; bar.innerHTML = ''; return; }
    bar.style.display = '';
    bar.innerHTML = `<span class="reply-line">${icon('arrowLeft')} Réponse à <b>${esc(replyTo.author?.display_name || 'Membre')}</b> : ${esc((replyTo.text || 'Fichier').slice(0, 90))}</span><button class="icon-btn sm" id="cancelReply">${icon('x')}</button>`;
    $('#cancelReply').onclick = () => { replyTo = null; updateReplyBar(); };
  }
  function updateAttachBar() {
    const bar = $('#attachBar'); if (!bar) return;
    if (!attachment) { bar.style.display = 'none'; bar.innerHTML = ''; return; }
    bar.style.display = '';
    const prev = (attachment.mime || '').startsWith('image/') ? `<img src="${esc(attachment.url)}" alt=""/>` : icon('file');
    bar.innerHTML = `<span class="attach-chip">${prev}<span><b>${esc(attachment.name || 'fichier')}</b><small>${D.fmtBytes(attachment.size || 0)}</small></span></span><button class="icon-btn sm" id="cancelAttach">${icon('x')}</button>`;
    $('#cancelAttach').onclick = () => { attachment = null; updateAttachBar(); };
  }

  function bindComposer() {
    const input = $('#chatInput'), send = $('#sendBtn'), file = $('#chatFile'), attach = $('#attachBtn');
    if (!input) return;
    const resize = () => { input.style.height = 'auto'; input.style.height = Math.min(140, input.scrollHeight) + 'px'; };
    input.addEventListener('input', () => {
      resize();
      const now = Date.now();
      if (input.value.trim() && now - lastTypingSent > 1500) {
        lastTypingSent = now;
        if (active.type === 'channel') wsSend({ type: 'typing', channel_id: active.channelId });
        else if (active.type === 'dm') wsSend({ type: 'typing', dm_id: active.dmId });
      }
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
      if (e.key === 'Escape' && replyTo) { replyTo = null; updateReplyBar(); }
    });
    send.onclick = sendMessage;
    attach.onclick = () => file.click();
    file.onchange = async () => {
      const f = file.files && file.files[0]; if (!f) return;
      if (f.size > 25 * 1024 * 1024) { toast('Fichier trop volumineux (25 Mo max dans le chat)', 'err'); file.value = ''; return; }
      attach.disabled = true; toast('Téléversement de ' + f.name + '…', 'info');
      try {
        const up = await D.uploadFile(f);
        attachment = { url: up.url, name: up.name || f.name, mime: up.mime || f.type || 'application/octet-stream', size: up.size || f.size, type: (f.type || '').startsWith('image/') ? 'image' : (f.type || '').startsWith('video/') ? 'video' : 'file' };
        updateAttachBar();
        if ((f.type || '').startsWith('image/')) { $('#attachBar img') && ($('#attachBar img').src = up.url); }
      } catch (e) { fail(e); }
      finally { attach.disabled = false; file.value = ''; }
    };
  }

  async function sendMessage() {
    if (!activeCanSend()) return;
    const input = $('#chatInput'), send = $('#sendBtn'); if (!input) return;
    const text = input.value.trim();
    if (!text && !attachment) return;
    const payload = { text, attachment: attachment || undefined, reply_to: replyTo?.id || undefined };
    send.disabled = true;
    try {
      let r;
      if (active.type === 'channel') r = await social('channels/' + active.channelId + '/messages', { method: 'POST', body: JSON.stringify(payload) });
      else r = await social('dm/' + active.dmId + '/messages', { method: 'POST', body: JSON.stringify(payload) });
      input.value = ''; input.style.height = 'auto'; replyTo = null; attachment = null; updateReplyBar(); updateAttachBar();
      if (r.message) {
        const idx = msgs.findIndex(x => x.id === r.message.id);
        if (idx >= 0) msgs[idx] = { ...r.message, mine: true }; else msgs.push(r.message);
        renderMessages(true); renderHead();
      }
      if (active.type === 'dm') { const t = THREADS.find(t => t.id === active.dmId); if (t && r.message) { t.last_message = { text: r.message.deleted ? 'Message supprimé' : (r.message.text || 'Fichier'), created_at: r.message.created_at, user_id: ME.id, attachment: r.message.attachment || null }; t.updated_at = r.message.created_at; THREADS.sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at))); renderSidebar(); } }
    } catch (e) { fail(e); if (e.data?.message) input.value = text; }
    finally { send.disabled = false; input.focus(); }
  }

  function openProfileModal() {
    const m = D.openModal(`<div class="modal-head"><h3>Mon statut</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <div class="modal-profile">${av(ME, 'avatar lg')}<div><b>${esc(ME.display_name || 'Membre')}</b><span>Niveau ${ME.level || 1} · ${ME.xp || 0} XP</span></div></div>
      <label class="field"><span>Statut personnalisé</span><input class="input" id="statusInput" maxlength="60" value="${esc(ME.status || '')}" placeholder="Ex. En train de coder…"/></label>
      <label class="field"><span>Message publique</span><input class="input" id="statusMsg" maxlength="60" value="${esc(ME.privacy?.status_message || '')}" placeholder="Ex. Dispo pour discuter"/></label>
      <div class="modal-actions"><a class="btn btn-ghost" href="/settings">Paramètres</a><button class="btn btn-primary" id="statusSave">${icon('check')} Mettre à jour</button></div>`);
    $('#statusSave', m.root).onclick = async () => {
      try {
        const st = $('#statusInput', m.root).value.trim(), msg = $('#statusMsg', m.root).value.trim();
        const r = await social('me', { method: 'PATCH', body: JSON.stringify({ status: st, privacy: { ...(ME.privacy || {}), status_message: msg } }) });
        ME = { ...ME, ...r.user }; window.LD_USER = ME; m.close(); renderSidebar(); toast('Statut mis à jour');
        wsSend({ type: 'presence', status: st || 'online' });
      } catch (e) { fail(e); }
    };
  }

  /* ============================================================
     Modales : communautés, invitations, salons, membres, DM
     ============================================================ */
  function openCreateCommunityModal() {
    const m = D.openModal(`<div class="modal-head"><h3>Créer une communauté</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <label class="field"><span>Nom</span><input class="input" id="ccName" maxlength="48" placeholder="Ex. Cuisine & recettes"/></label>
      <label class="field"><span>Description</span><textarea class="input" id="ccDesc" rows="2" maxlength="300" placeholder="À quoi sert cette communauté ?"></textarea></label>
      <div class="field-row">
        <label class="field"><span>Icône (emoji)</span><input class="input" id="ccIcon" maxlength="8" value="🌐"/></label>
        <label class="field"><span>Visibilité</span><select class="input" id="ccVis"><option value="public">Publique — tout le monde peut rejoindre</option><option value="private">Privée — sur invitation uniquement</option></select></label>
      </div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Annuler</button><button class="btn btn-primary" id="ccCreate">${icon('plus')} Créer la communauté</button></div>`);
    $('#ccCreate', m.root).onclick = async () => {
      const name = $('#ccName', m.root).value.trim();
      if (name.length < 2) return toast('Nom trop court', 'err');
      try {
        const r = await social('communities', { method: 'POST', body: JSON.stringify({ name, description: $('#ccDesc', m.root).value, icon: $('#ccIcon', m.root).value || '🌐', visibility: $('#ccVis', m.root).value }) });
        const b = await social('bootstrap'); COMMS = b.communities || []; THREADS = b.threads || [];
        m.close(); toast('Communauté créée 🎉'); sendSubscribe(); renderSidebar();
        openChannel(r.community.id, r.channel.id);
      } catch (e) { fail(e); }
    };
  }

  async function openDiscoverModal() {
    const m = D.openModal(`<div class="modal-head"><h3>Communautés</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <div id="discList" class="disc-list"><div class="chat-loading">${icon('refresh')} Chargement…</div></div>
      <div class="disc-code disc-form">
        <label class="field"><span>Rejoindre une communauté privée avec un code d'invitation</span></label>
        <div class="playlist-add"><input class="input" id="discCode" placeholder="Code d'invitation"/><button class="btn btn-primary" id="discJoin">${icon('link')} Rejoindre</button></div>
      </div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Fermer</button><button class="btn btn-primary" id="discCreate">${icon('plus')} Créer une communauté</button></div>`);
    const list = $('#discList', m.root);
    const load = async () => {
      try {
        const r = await social('communities');
        const cs = r.communities || [];
        list.innerHTML = cs.length ? cs.map(c => `<div class="disc-row">
          <span class="disc-ic">${commIcon(c)}</span>
          <div class="disc-meta"><b>${esc(c.name)} ${c.visibility === 'private' ? `<span class="pill">${icon('lock')} Privée</span>` : ''}</b><small>${esc(c.description || '')} · ${c.member_count} membre${c.member_count > 1 ? 's' : ''}</small></div>
          ${c.banned ? `<span class="pill danger">Banni</span>` : c.joined ? `<button class="btn btn-ghost btn-sm" data-open="${esc(c.id)}">Ouvrir</button>` : c.visibility === 'public' ? `<button class="btn btn-primary btn-sm" data-join="${esc(c.id)}">Rejoindre</button>` : `<span class="pill">${icon('lock')} Sur invitation</span>`}
        </div>`).join('') : `<div class="empty-state"><p>Aucune communauté pour le moment.</p></div>`;
        $$('[data-join]', list).forEach(b => b.onclick = async () => {
          try { await social('communities/' + b.dataset.join + '/join', { method: 'POST', body: '{}' }); const bs = await social('bootstrap'); COMMS = bs.communities || []; THREADS = bs.threads || []; m.close(); sendSubscribe(); renderSidebar(); toast('Communauté rejointe'); const c = COMMS.find(c => c.id === b.dataset.join); if (c?.channels?.[0]) openChannel(c.id, c.channels[0].id); }
          catch (e) { fail(e); }
        });
        $$('[data-open]', list).forEach(b => b.onclick = () => { m.close(); const c = COMMS.find(c => c.id === b.dataset.open); if (c?.channels?.[0]) openChannel(c.id, c.channels[0].id); });
      } catch (e) { list.innerHTML = `<div class="empty-state"><p>${esc(e.message)}</p></div>`; }
    };
    load();
    $('#discCreate', m.root).onclick = () => { m.close(); openCreateCommunityModal(); };
    $('#discJoin', m.root).onclick = async () => {
      const code = $('#discCode', m.root).value.trim(); if (!code) return;
      try {
        const inv = await social('invites/' + encodeURIComponent(code));
        const r = await social('invites/' + encodeURIComponent(code), { method: 'POST', body: '{}' });
        const bs = await social('bootstrap'); COMMS = bs.communities || []; THREADS = bs.threads || [];
        m.close(); sendSubscribe(); renderSidebar(); toast('Vous avez rejoint « ' + (r.community?.name || inv.invite?.community?.name || '') + ' »');
        const c = COMMS.find(c => c.id === r.community?.id); if (c?.channels?.[0]) openChannel(c.id, c.channels[0].id);
      } catch (e) { fail(e); }
    };
  }

  function openInviteModal() {
    const cid = active.communityId; if (!cid) return;
    const m = D.openModal(`<div class="modal-head"><h3>Inviter dans ${esc(commInfo?.name || 'la communauté')}</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <div class="field-row">
        <label class="field"><span>Limite d'utilisation (0 = illimitée)</span><input class="input" id="invMax" type="number" min="0" max="1000" value="0"/></label>
        <label class="field"><span>Validité</span><select class="input" id="invDays"><option value="1">1 jour</option><option value="7" selected>7 jours</option><option value="30">30 jours</option></select></label>
      </div>
      <button class="btn btn-primary btn-block" id="invCreate">${icon('link')} Générer un lien d'invitation</button>
      <div id="invOut" class="inv-out"></div>
      <div class="inv-existing" id="invExisting"></div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Fermer</button></div>`);
    const renderExisting = () => {
      const el = $('#invExisting', m.root);
      const list = invites || [];
      el.innerHTML = list.length ? `<div class="memb-label">Invitations récentes</div>` + list.map(i => `<div class="inv-row"><code>${esc(i.code)}</code><button class="btn btn-ghost btn-sm" data-copy="${esc(i.code)}">${icon('copy')} Copier le lien</button></div>`).join('') : '';
      $$('[data-copy]', el).forEach(b => b.onclick = () => { navigator.clipboard?.writeText(location.origin + '/join/' + b.dataset.copy).then(() => toast('Lien copié')).catch(() => toast(location.origin + '/join/' + b.dataset.copy, 'info', 8000)); });
    };
    renderExisting();
    $('#invCreate', m.root).onclick = async () => {
      try {
        const r = await social('communities/' + cid + '/invite', { method: 'POST', body: JSON.stringify({ max_uses: Number($('#invMax', m.root).value) || 0, days: Number($('#invDays', m.root).value) || 7 }) });
        const url = location.origin + '/join/' + r.code;
        $('#invOut', m.root).innerHTML = `<div class="inv-link"><code>${esc(url)}</code><button class="btn btn-primary btn-sm" id="invCopy">${icon('copy')} Copier</button></div><small class="muted">Expire le ${new Date(r.expires_at).toLocaleDateString('fr-FR')}${r.max_uses ? ` · ${r.max_uses} utilisations max` : ''}</small>`;
        $('#invCopy', m.root).onclick = () => navigator.clipboard?.writeText(url).then(() => toast('Lien copié')).catch(() => toast(url, 'info', 8000));
        invites.unshift({ code: r.code, max_uses: r.max_uses, uses: 0 }); renderExisting();
      } catch (e) { fail(e); }
    };
  }

  async function openCommunitySettings() {
    const cid = active.communityId; const c = commInfo || COMMS.find(c => c.id === cid); if (!c) return;
    try { const r = await social('communities/' + cid); commInfo = r.community; commMembers = r.members || []; invites = r.invites || []; bans = r.bans || []; } catch { }
    const isOwner = commInfo.owner_id === ME.id || ME.role === 'admin' || commInfo.role === 'owner';
    const canEditComm = isOwner || commInfo.role === 'admin' || ME.role === 'admin';
    const canManageComm = canEditComm || commInfo.role === 'moderator' || commInfo.can_manage;
    const m = D.openModal(`<div class="modal-head"><h3>Paramètres de la communauté</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <label class="field"><span>Nom</span><input class="input" id="csName" maxlength="48" value="${esc(commInfo.name)}"/></label>
      <label class="field"><span>Description</span><textarea class="input" id="csDesc" rows="2" maxlength="300">${esc(commInfo.description || '')}</textarea></label>
      <div class="field-row">
        <label class="field"><span>Icône</span><input class="input" id="csIcon" maxlength="8" value="${esc(commInfo.icon || '🌐')}"/></label>
        <label class="field"><span>Visibilité</span><select class="input" id="csVis"><option value="public" ${commInfo.visibility !== 'private' ? 'selected' : ''}>Publique</option><option value="private" ${commInfo.visibility === 'private' ? 'selected' : ''}>Privée</option></select></label>
      </div>
      ${canEditComm ? `<button class="btn btn-primary btn-block" id="csSave">${icon('check')} Enregistrer les modifications</button>` : ''}
      <div class="memb-label">Rôles personnalisés</div>
      <div id="csRoles"><small class="muted">Chargement…</small></div>
      <div class="memb-label">Bans actifs</div>
      <div id="csBans">${(bans || []).length ? bans.map(b => `<div class="inv-row"><span>${esc(b.user_id.slice(0, 8))}… ${b.banned_until ? 'jusqu\'au ' + new Date(b.banned_until).toLocaleString('fr-FR') : 'permanent'} ${b.reason ? '· ' + esc(b.reason) : ''}</span><button class="btn btn-ghost btn-sm" data-unban="${esc(b.user_id)}">Débannir</button></div>`).join('') : '<small class="muted">Aucun membre banni.</small>'}</div>
      <div class="modal-actions">${isOwner ? `<button class="btn btn-danger" id="csDelete">${icon('trash')} Supprimer la communauté</button>` : ''}<button class="btn btn-ghost" data-close-modal>Fermer</button></div>`);
    const canManageRoles = isOwner || commInfo.role === 'admin' || ME.role === 'admin';
    const rolesEl = $('#csRoles', m.root);
    let customRoles = [];
    const drawRoles = () => {
      if (!rolesEl) return;
      if (!canManageRoles) { rolesEl.innerHTML = '<small class="muted">Seuls le propriétaire et les administrateurs peuvent gérer les rôles personnalisés.</small>'; return; }
      rolesEl.innerHTML = (customRoles.length ? customRoles.map(r => `<div class="role-row" data-rid="${esc(r.id)}">
          <span class="role-swatch" style="background:${esc(r.color || '#7c3aed')}"></span>
          <div class="role-meta"><input class="input input-sm role-name" data-role-name="${esc(r.id)}" maxlength="30" value="${esc(r.name)}"/><small>${r.can_manage ? 'Peut gérer les salons et membres' : 'Membre simple'} · ${r.can_post ? 'Peut publier' : 'Lecture seule'}</small></div>
          <label class="check-inline"><input type="checkbox" data-role-manage="${esc(r.id)}" ${r.can_manage ? 'checked' : ''}/> Gérer</label>
          <label class="check-inline"><input type="checkbox" data-role-post="${esc(r.id)}" ${r.can_post ? 'checked' : ''}/> Publier</label>
          <input type="color" class="input-color" data-role-color="${esc(r.id)}" value="${esc(r.color || '#7c3aed')}" title="Couleur du rôle"/>
          <button class="btn btn-primary btn-sm" data-role-save="${esc(r.id)}">${icon('check')}</button>
          <button class="icon-btn sm danger" data-role-del="${esc(r.id)}" title="Supprimer le rôle">${icon('trash')}</button>
        </div>`).join('') : '<small class="muted">Aucun rôle personnalisé. Créez-en un pour attribuer des permissions fines (gestion, publication, visibilité par salon).</small>') + `
        <div class="role-new">
          <input class="input input-sm" id="roleNewName" maxlength="30" placeholder="Nom du rôle (ex. Créateur, VIP)"/>
          <input type="color" class="input-color" id="roleNewColor" value="#7c3aed" title="Couleur"/>
          <label class="check-inline"><input type="checkbox" id="roleNewManage"/> Gérer</label>
          <label class="check-inline"><input type="checkbox" id="roleNewPost" checked/> Publier</label>
          <button class="btn btn-primary btn-sm" id="roleNewAdd">${icon('plus')} Créer le rôle</button>
        </div>`;
      $$('[data-role-save]', rolesEl).forEach(b => b.onclick = async () => {
        const id = b.dataset.roleSave;
        try {
          const r = await social('communities/' + cid + '/roles/' + id, { method: 'PATCH', body: JSON.stringify({ name: $(`[data-role-name="${id}"]`, rolesEl).value.trim(), color: $(`[data-role-color="${id}"]`, rolesEl).value, can_manage: $(`[data-role-manage="${id}"]`, rolesEl).checked, can_post: $(`[data-role-post="${id}"]`, rolesEl).checked }) });
          const idx = customRoles.findIndex(x => x.id === id); if (idx >= 0) customRoles[idx] = r.role;
          toast('Rôle mis à jour'); drawRoles();
        } catch (e) { fail(e); }
      });
      $$('[data-role-del]', rolesEl).forEach(b => b.onclick = async () => {
        if (!confirm('Supprimer ce rôle ? Les membres qui le portent redeviendront membres simples.')) return;
        try { await social('communities/' + cid + '/roles/' + b.dataset.roleDel, { method: 'DELETE' }); customRoles = customRoles.filter(x => x.id !== b.dataset.roleDel); commMembers.forEach(mm => { if (mm.custom_role?.id === b.dataset.roleDel) { mm.custom_role_id = null; mm.custom_role = null; } }); toast('Rôle supprimé'); drawRoles(); renderMembers(); } catch (e) { fail(e); }
      });
      const addBtn = $('#roleNewAdd', rolesEl);
      if (addBtn) addBtn.onclick = async () => {
        const name = $('#roleNewName', rolesEl).value.trim(); if (name.length < 2) return toast('Nom du rôle trop court', 'err');
        try {
          const r = await social('communities/' + cid + '/roles', { method: 'POST', body: JSON.stringify({ name, color: $('#roleNewColor', rolesEl).value, can_manage: $('#roleNewManage', rolesEl).checked, can_post: $('#roleNewPost', rolesEl).checked }) });
          customRoles.push(r.role); toast('Rôle créé'); drawRoles();
        } catch (e) { fail(e); }
      };
    };
    social('communities/' + cid + '/roles').then(r => { customRoles = r.roles || []; drawRoles(); }).catch(() => { if (rolesEl) rolesEl.innerHTML = '<small class="muted">Rôles indisponibles.</small>'; });
    $('#csSave', m.root) && ($('#csSave', m.root).onclick = async () => {
      try {
        const r = await social('communities/' + cid, { method: 'PATCH', body: JSON.stringify({ name: $('#csName', m.root).value, description: $('#csDesc', m.root).value, icon: $('#csIcon', m.root).value, visibility: $('#csVis', m.root).value }) });
        commInfo = { ...commInfo, ...r.community };
        const cEntry = COMMS.find(x => x.id === cid); if (cEntry) Object.assign(cEntry, r.community);
        m.close(); renderSidebar(); renderHead(); toast('Communauté mise à jour');
      } catch (e) { fail(e); }
    });
    if (canManageComm) $$('[data-unban]', m.root).forEach(b => b.onclick = async () => {
      try { await social('communities/' + cid + '/bans/' + b.dataset.unban, { method: 'DELETE' }); bans = bans.filter(x => x.user_id !== b.dataset.unban); b.closest('.inv-row').remove(); toast('Membre débanni'); } catch (e) { fail(e); }
    });
    $('#csDelete', m.root) && ($('#csDelete', m.root).onclick = async () => {
      if (!confirm('Supprimer définitivement cette communauté, ses salons et ses messages ?')) return;
      try {
        await social('communities/' + cid, { method: 'DELETE' });
        COMMS = COMMS.filter(c => c.id !== cid); m.close(); THREADS = THREADS; active = { type: 'dm', communityId: null, channelId: null, dmId: null };
        sendSubscribe(); renderSidebar(); toast('Communauté supprimée'); if (COMMS.find(c => c.channels?.[0])) { const c = COMMS.find(c => c.channels?.[0]); openChannel(c.id, c.channels[0].id); } else pickDefault();
      } catch (e) { fail(e); }
    });
  }

  function openCreateChannelModal() {
    const cid = active.communityId; if (!cid) return;
    const m = D.openModal(`<div class="modal-head"><h3>Créer un salon</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <label class="field"><span>Nom du salon</span><input class="input" id="nchName" maxlength="32" placeholder="ex. annonces, aide, memes"/></label>
      <label class="field"><span>Description</span><input class="input" id="nchDesc" maxlength="200" placeholder="Sujet du salon"/></label>
      <label class="field"><span>Visibilité</span><select class="input" id="nchVis"><option value="public">Public — tous les membres</option><option value="private">Privé — membres sélectionnés</option></select></label>
      <div class="field" id="nchMembersWrap" style="display:none"><span>Membres autorisés</span><div class="check-list" id="nchMembers">${commMembers.filter(x => x.user_id !== ME.id).map(x => `<label class="check-row"><input type="checkbox" value="${esc(x.user_id)}"/><span>${esc(x.display_name || 'Membre')}</span></label>`).join('') || '<small class="muted">Aucun autre membre.</small>'}</div></div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Annuler</button><button class="btn btn-primary" id="nchCreate">${icon('plus')} Créer le salon</button></div>`);
    $('#nchVis', m.root).onchange = e => { $('#nchMembersWrap', m.root).style.display = e.target.value === 'private' ? '' : 'none'; };
    $('#nchCreate', m.root).onclick = async () => {
      const name = $('#nchName', m.root).value.trim(); if (!name) return toast('Nom requis', 'err');
      try {
        const members = $$('#nchMembers input:checked', m.root).map(i => i.value);
        const r = await social('communities/' + cid + '/channels', { method: 'POST', body: JSON.stringify({ name, description: $('#nchDesc', m.root).value, visibility: $('#nchVis', m.root).value, members }) });
        const c = COMMS.find(c => c.id === cid); if (c) { c.channels = c.channels || []; c.channels.push(r.channel); }
        m.close(); sendSubscribe(); toast('Salon créé'); openChannel(cid, r.channel.id);
      } catch (e) { fail(e); }
    };
  }

  function openChannelSettingsModal() {
    const cid = active.communityId, ch = chanInfo; if (!cid || !ch) return;
    const m = D.openModal(`<div class="modal-head"><h3>Paramètres du salon #${esc(ch.name)}</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <label class="field"><span>Nom</span><input class="input" id="chsName" maxlength="32" value="${esc(ch.name)}"/></label>
      <label class="field"><span>Description</span><input class="input" id="chsDesc" maxlength="200" value="${esc(ch.description || '')}"/></label>
      <label class="field"><span>Visibilité</span><select class="input" id="chsVis"><option value="public" ${ch.visibility !== 'private' ? 'selected' : ''}>Public</option><option value="private" ${ch.visibility === 'private' ? 'selected' : ''}>Privé</option></select></label>
      <div class="field" id="chsMembersWrap" style="display:${ch.visibility === 'private' ? '' : 'none'}"><span>Membres autorisés (salon privé)</span><div class="check-list" id="chsMembers">${commMembers.filter(x => x.user_id !== ME.id).map(x => `<label class="check-row"><input type="checkbox" value="${esc(x.user_id)}"/><span>${esc(x.display_name || 'Membre')}</span></label>`).join('')}</div></div>
      <div class="field"><span>Permissions par rôle dans ce salon</span><div id="chsPerms" class="perm-list"><small class="muted">Chargement des permissions…</small></div><small class="muted">Les permissions personnalisées remplacent les valeurs par défaut du salon. « Réinitialiser » retire la personnalisation.</small></div>
      <div class="modal-actions"><button class="btn btn-danger" id="chsDelete">${icon('trash')} Supprimer le salon</button><button class="btn btn-primary" id="chsSave">${icon('check')} Enregistrer</button></div>`);
    $('#chsVis', m.root).onchange = e => { $('#chsMembersWrap', m.root).style.display = e.target.value === 'private' ? '' : 'none'; };
    // pré-cocher les membres autorisés
    if (ch.visibility === 'private') social('channels/' + ch.id + '/members').then(r => {
      const ids = new Set((r.members || []).map(x => x.user_id));
      $$('#chsMembers input', m.root).forEach(i => { if (ids.has(i.value)) i.checked = true; });
    }).catch(() => { });
    let perms = [];
    const permsEl = $('#chsPerms', m.root);
    const drawPerms = () => {
      if (!permsEl) return;
      permsEl.innerHTML = perms.map(p => `<div class="perm-row ${p.overridden ? 'overridden' : ''}" data-target="${esc(p.target)}">
          <span class="perm-role">${p.color ? `<i class="role-swatch" style="background:${esc(p.color)}"></i>` : ''}<b>${esc(p.label)}</b>${p.overridden ? '<span class="pill">personnalisé</span>' : ''}</span>
          <label class="check-inline"><input type="checkbox" data-perm-view ${p.can_view ? 'checked' : ''}/> Voir</label>
          <label class="check-inline"><input type="checkbox" data-perm-post ${p.can_post ? 'checked' : ''}/> Écrire</label>
          <button class="btn btn-ghost btn-sm" data-perm-reset ${p.overridden ? '' : 'disabled'}>Réinitialiser</button>
        </div>`).join('');
      $$('.perm-row', permsEl).forEach(row => {
        const t = row.dataset.target;
        const sync = () => { row.classList.add('overridden'); row.querySelector('[data-perm-reset]').disabled = false; if (!row.querySelector('.perm-role .pill')) row.querySelector('.perm-role').insertAdjacentHTML('beforeend', '<span class="pill">personnalisé</span>'); };
        $('[data-perm-view]', row).onchange = sync;
        $('[data-perm-post]', row).onchange = sync;
        $('[data-perm-reset]', row).onclick = async () => {
          try {
            await social('channels/' + ch.id + '/permissions', { method: 'PUT', body: JSON.stringify({ permissions: [{ target: t, reset: true }] }) });
            const r = await social('channels/' + ch.id + '/permissions'); perms = r.permissions || []; drawPerms(); toast('Permission réinitialisée');
          } catch (e) { fail(e); }
        };
      });
    };
    social('channels/' + ch.id + '/permissions').then(r => { perms = r.permissions || []; drawPerms(); }).catch(e => { if (permsEl) permsEl.innerHTML = `<small class="muted">${esc(e.message || 'Permissions indisponibles')}</small>`; });
    $('#chsSave', m.root).onclick = async () => {
      try {
        await social('channels/' + ch.id, { method: 'PATCH', body: JSON.stringify({ name: $('#chsName', m.root).value, description: $('#chsDesc', m.root).value, visibility: $('#chsVis', m.root).value }) });
        if (perms.length) {
          const items = $$('.perm-row', permsEl).filter(row => row.classList.contains('overridden')).map(row => ({ target: row.dataset.target, can_view: $('[data-perm-view]', row).checked, can_post: $('[data-perm-post]', row).checked }));
          if (items.length) await social('channels/' + ch.id + '/permissions', { method: 'PUT', body: JSON.stringify({ permissions: items }) });
        }
        const vis = $('#chsVis', m.root).value;
        if (vis === 'private') {
          const wanted = $$('#chsMembers input:checked', m.root).map(i => i.value);
          const cur = await social('channels/' + ch.id + '/members').catch(() => ({ members: [] }));
          for (const x of cur.members || []) if (!wanted.includes(x.user_id)) await social('channels/' + ch.id + '/members/' + x.user_id, { method: 'DELETE' });
          for (const uid of wanted) await social('channels/' + ch.id + '/members', { method: 'POST', body: JSON.stringify({ user_id: uid }) });
        }
        m.close(); await loadMessages(ch.id); renderSidebar(); toast('Salon mis à jour');
      } catch (e) { fail(e); }
    };
    $('#chsDelete', m.root).onclick = async () => {
      if (!confirm('Supprimer ce salon et tous ses messages ?')) return;
      try {
        await social('channels/' + ch.id, { method: 'DELETE' });
        const c = COMMS.find(c => c.id === cid); if (c) c.channels = (c.channels || []).filter(x => x.id !== ch.id);
        m.close(); sendSubscribe(); toast('Salon supprimé');
        if (c?.channels?.[0]) openChannel(cid, c.channels[0].id); else openCommunityOnly(cid);
      } catch (e) { fail(e); }
    };
  }

  async function openMemberMenu(uid) {
    const target = commMembers.find(m => m.user_id === uid); if (!target) return;
    let customRoles = [];
    try { customRoles = (await social('communities/' + active.communityId + '/roles')).roles || []; } catch { }
    const myRole = (commInfo?.owner_id === ME.id) ? 'owner' : (cmemberRole() || (ME.role === 'admin' ? 'admin' : 'member'));
    const canManage = commInfo?.can_manage;
    const canRole = myRole === 'owner' || myRole === 'admin' || ME.role === 'admin';
    const m = D.openModal(`<div class="modal-head"><h3>${esc(target.display_name || 'Membre')}</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <div class="modal-profile">${av({ display_name: target.display_name, avatar: target.avatar }, 'avatar lg')}<div><b>${esc(target.display_name || 'Membre')} ${rolePill(target.role)} ${customRolePill(target.custom_role)}</b><span>${esc(target.status || '')}</span></div></div>
      <div class="modal-actions" style="flex-direction:column;align-items:stretch">
        ${uid !== ME.id ? `<button class="btn btn-ghost" id="mmProfile">${icon('user')} Voir le profil</button><button class="btn btn-ghost" id="mmDm">${icon('message')} Envoyer un message privé</button>` : ''}
        ${(canManage && uid !== ME.id && target.role !== 'owner') ? `
          ${canRole ? `<label class="field"><span>Rôle dans la communauté</span><select class="input" id="mmRole">
            <option value="member" ${target.role === 'member' ? 'selected' : ''}>Membre</option>
            <option value="moderator" ${target.role === 'moderator' ? 'selected' : ''}>Modérateur</option>
            ${(myRole === 'owner' || ME.role === 'admin' || myRole === 'admin') ? `<option value="admin" ${target.role === 'admin' ? 'selected' : ''}>Administrateur</option>` : ''}
          </select></label>
          ${customRoles.length ? `<label class="field"><span>Rôle personnalisé</span><select class="input" id="mmCustomRole"><option value="">Aucun</option>${customRoles.map(r => `<option value="${esc(r.id)}" ${target.custom_role_id === r.id ? 'selected' : ''}>${esc(r.name)}${r.can_manage ? ' (gestion)' : ''}${!r.can_post ? ' (lecture seule)' : ''}</option>`).join('')}</select></label>` : ''}
          <button class="btn btn-primary" id="mmRoleSave">${icon('check')} Appliquer le rôle</button>` : ''}
          <button class="btn btn-ghost" id="mmKick">${icon('userMinus')} Expulser de la communauté</button>
          <label class="field"><span>Bannissement temporaire (minutes, 0 = permanent)</span><input class="input" id="mmBanMin" type="number" min="0" value="1440"/></label>
          <label class="field"><span>Raison du bannissement</span><input class="input" id="mmBanReason" maxlength="200"/></label>
          <button class="btn btn-danger" id="mmBan">${icon('shield')} Bannir</button>` : ''}
      </div>`);
    $('#mmProfile', m.root) && ($('#mmProfile', m.root).onclick = () => location.href = '/u/' + uid);
    const dmBtn = $('#mmDm', m.root);
    if (dmBtn) dmBtn.onclick = async () => { try { const r = await social('dm', { method: 'POST', body: JSON.stringify({ user_id: uid }) }); m.close(); if (r.thread?.is_request) { if (!DM_REQUESTS.find(t => t.id === r.thread.id)) DM_REQUESTS.unshift(r.thread); } else if (!THREADS.find(t => t.id === r.thread.id)) { THREADS.unshift(r.thread); sendSubscribe(); } renderSidebar(); openDm(r.thread.id); if (r.requested) toast('Demande de message envoyée'); } catch (e) { fail(e); } };
    const roleSave = $('#mmRoleSave', m.root);
    if (roleSave) roleSave.onclick = async () => {
      try {
        const payload = { role: $('#mmRole', m.root).value };
        const crSel = $('#mmCustomRole', m.root); if (crSel) payload.custom_role_id = crSel.value || null;
        const r = await social('communities/' + active.communityId + '/members/' + uid + '/role', { method: 'POST', body: JSON.stringify(payload) });
        target.role = r.role; target.custom_role_id = r.custom_role_id || null; target.custom_role = r.custom_role || null; m.close(); renderMembers(); toast('Rôle mis à jour');
      } catch (e) { fail(e); }
    };
    const kick = $('#mmKick', m.root);
    if (kick) kick.onclick = async () => {
      if (!confirm('Expulser ' + (target.display_name || 'ce membre') + ' ?')) return;
      try { await social('communities/' + active.communityId + '/members/' + uid + '/kick', { method: 'POST', body: '{}' }); commMembers = commMembers.filter(x => x.user_id !== uid); if (commInfo) commInfo.member_count = Math.max(0, (commInfo.member_count || 1) - 1); const cc = COMMS.find(c => c.id === active.communityId); if (cc && cc.member_count != null) cc.member_count = Math.max(0, cc.member_count - 1); m.close(); renderMembers(); renderSidebar(); toast('Membre expulsé'); } catch (e) { fail(e); }
    };
    const ban = $('#mmBan', m.root);
    if (ban) ban.onclick = async () => {
      if (!confirm('Bannir ' + (target.display_name || 'ce membre') + ' ?')) return;
      try {
        await social('communities/' + active.communityId + '/members/' + uid + '/ban', { method: 'POST', body: JSON.stringify({ minutes: Number($('#mmBanMin', m.root).value) || 0, reason: $('#mmBanReason', m.root).value }) });
        commMembers = commMembers.filter(x => x.user_id !== uid); if (commInfo) commInfo.member_count = Math.max(0, (commInfo.member_count || 1) - 1); const cc = COMMS.find(c => c.id === active.communityId); if (cc && cc.member_count != null) cc.member_count = Math.max(0, cc.member_count - 1); m.close(); renderMembers(); renderSidebar(); toast('Membre banni');
      } catch (e) { fail(e); }
    };
  }
  function cmemberRole() { const me = commMembers.find(m => m.user_id === ME.id); return me?.role || null; }

  async function openNewDmModal() {
    const m = D.openModal(`<div class="modal-head"><h3>Nouvelle discussion</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <label class="field"><span>Rechercher un membre</span><input class="input" id="dmSearch" placeholder="Pseudo…" autocomplete="off"/></label>
      <div id="dmUsers" class="disc-list"><div class="chat-loading">${icon('refresh')} Chargement…</div></div>
      <div class="disc-code disc-form">
        <label class="field"><span>Créer un groupe (cochez plusieurs membres)</span></label>
        <input class="input" id="dmGroupName" placeholder="Nom du groupe" maxlength="60"/>
        <button class="btn btn-primary btn-block" id="dmGroupCreate" style="margin-top:8px">${icon('users')} Créer le groupe</button>
      </div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Fermer</button></div>`);
    const list = $('#dmUsers', m.root);
    const load = async qs => {
      try {
        const r = await social('users' + (qs ? '?q=' + encodeURIComponent(qs) : ''));
        const users = (r.users || []).filter(u => u.id !== ME.id).slice(0, 40);
        list.innerHTML = users.length ? users.map(u => `<div class="disc-row">
          <span class="disc-ic">${av(u, 'avatar sm')}</span>
          <div class="disc-meta"><b>${esc(u.display_name)} ${u.role === 'admin' ? '<span class="pill admin">Admin</span>' : ''}</b><small>${esc(u.status || u.bio || '')}</small></div>
          <label class="check-inline"><input type="checkbox" value="${esc(u.id)}"/></label>
          <button class="btn btn-ghost btn-sm" data-dm="${esc(u.id)}">${icon('message')} Écrire</button>
        </div>`).join('') : `<div class="empty-state"><p>Aucun membre trouvé.</p></div>`;
        $$('[data-dm]', list).forEach(b => b.onclick = async () => {
          try { const r = await social('dm', { method: 'POST', body: JSON.stringify({ user_id: b.dataset.dm }) }); m.close(); if (r.thread?.is_request) { if (!DM_REQUESTS.find(t => t.id === r.thread.id)) DM_REQUESTS.unshift(r.thread); } else if (!THREADS.find(t => t.id === r.thread.id)) { THREADS.unshift(r.thread); } sendSubscribe(); renderSidebar(); openDm(r.thread.id); if (r.requested) toast('Demande de message envoyée'); } catch (e) { fail(e); }
        });
      } catch (e) { list.innerHTML = `<div class="empty-state"><p>${esc(e.message)}</p></div>`; }
    };
    load('');
    let deb; $('#dmSearch', m.root).oninput = e => { clearTimeout(deb); deb = setTimeout(() => load(e.target.value.trim()), 250); };
    $('#dmGroupCreate', m.root).onclick = async () => {
      const ids = $$('#dmUsers input:checked', m.root).map(i => i.value);
      if (!ids.length) return toast('Cochez au moins un membre', 'err');
      try { const r = await social('dm', { method: 'POST', body: JSON.stringify({ member_ids: ids, name: $('#dmGroupName', m.root).value.trim() || 'Groupe' }) }); m.close(); if (!THREADS.find(t => t.id === r.thread.id)) THREADS.unshift(r.thread); sendSubscribe(); renderSidebar(); toast('Groupe créé'); openDm(r.thread.id); } catch (e) { fail(e); }
    };
  }

  async function openDmAddMemberModal() {
    const m = D.openModal(`<div class="modal-head"><h3>Ajouter un membre au groupe</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <label class="field"><span>Rechercher</span><input class="input" id="dmAddSearch" placeholder="Pseudo…"/></label>
      <div id="dmAddUsers" class="disc-list"><div class="chat-loading">${icon('refresh')} Chargement…</div></div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Fermer</button></div>`);
    const already = new Set(dmMembers.map(x => x.user_id));
    const load = async qs => {
      try {
        const r = await social('users' + (qs ? '?q=' + encodeURIComponent(qs) : ''));
        const users = (r.users || []).filter(u => !already.has(u.id)).slice(0, 40);
        const list = $('#dmAddUsers', m.root);
        list.innerHTML = users.map(u => `<div class="disc-row"><span class="disc-ic">${av(u, 'avatar sm')}</span><div class="disc-meta"><b>${esc(u.display_name)}</b><small>${esc(u.status || '')}</small></div><button class="btn btn-primary btn-sm" data-add="${esc(u.id)}">${icon('plus')} Ajouter</button></div>`).join('') || `<div class="empty-state"><p>Aucun membre à ajouter.</p></div>`;
        $$('[data-add]', list).forEach(b => b.onclick = async () => {
          try { const r = await social('dm/' + active.dmId + '/members', { method: 'POST', body: JSON.stringify({ user_id: b.dataset.add }) }); dmMembers = r.members || dmMembers; already.add(b.dataset.add); if (dmInfo) { dmInfo.member_count = dmMembers.length; dmInfo.members = dmMembers; } const tt = THREADS.find(t => t.id === active.dmId); if (tt) { tt.member_count = dmMembers.length; tt.members = dmMembers; } m.close(); renderHead(); renderMembers(); renderSidebar(); toast('Membre ajouté'); } catch (e) { fail(e); }
        });
      } catch (e) { fail(e); }
    };
    load('');
    let deb; $('#dmAddSearch', m.root).oninput = e => { clearTimeout(deb); deb = setTimeout(() => load(e.target.value.trim()), 250); };
  }

  function openMessageSearch() {
    const m = D.openModal(`<div class="modal-head"><h3>Rechercher dans ${active.type === 'channel' ? '#' + esc(chanInfo?.name || '') : 'la conversation'}</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <div class="playlist-add"><input class="input" id="msgSearchInput" placeholder="Mots-clés…" autocomplete="off"/><button class="btn btn-primary" id="msgSearchGo">${icon('search')} Rechercher</button></div>
      <div id="msgSearchResults" class="msg-search-results"></div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Fermer</button></div>`);
    const run = async () => {
      const qs = $('#msgSearchInput', m.root).value.trim(); if (!qs) return;
      const el = $('#msgSearchResults', m.root); el.innerHTML = `<div class="chat-loading">${icon('refresh')} Recherche…</div>`;
      try {
        const r = await social((active.type === 'channel' ? 'channels/' + active.channelId : 'dm/' + active.dmId) + '/messages?limit=40&q=' + encodeURIComponent(qs));
        const list = r.messages || [];
        el.innerHTML = list.length ? list.slice().reverse().map(x => `<button class="msr-row" data-id="${esc(x.id)}"><b>${esc(x.author?.display_name || 'Membre')}</b><span>${esc((x.text || (x.attachment ? 'Fichier' : '')).slice(0, 140))}</span><time>${timeAgo(x.created_at)}</time></button>`).join('') : `<div class="empty-state"><p>Aucun résultat.</p></div>`;
        $$('.msr-row', el).forEach(b => b.onclick = () => { m.close(); scrollToMessage(b.dataset.id); });
      } catch (e) { el.innerHTML = `<div class="empty-state"><p>${esc(e.message)}</p></div>`; }
    };
    $('#msgSearchGo', m.root).onclick = run;
    $('#msgSearchInput', m.root).addEventListener('keydown', e => { if (e.key === 'Enter') run(); });
    setTimeout(() => $('#msgSearchInput', m.root)?.focus(), 30);
  }

})();
