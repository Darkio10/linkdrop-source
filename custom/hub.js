/* ============================================================
   LinkDrop — Réseau social : Feed, Explorer, Recherche,
   Creator Studio et invitations (/feed /explore /search /creator /join/:code)
   ============================================================ */
(function () {
  'use strict';
  const D = window.LD;
  const { $, $$, icon, esc, timeAgo, initials, social, toast } = D;

  let ME = null, BOOT = null, SUG = [], QUESTS = [];
  const S = {
    page: 'feed', tab: 'latest', q: '', hashtag: '', userId: '', focusPost: '',
    posts: [], comments: {}, openComments: new Set(), reply: {}, viewed: new Set(),
    compMedia: null, compPoll: false, compKind: 'post', myPosts: [], creatorTab: 'all', myUploads: [],
    collections: [], calDate: null, calEvents: [], calCommunity: '',
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  const fail = e => toast(e?.message || 'Une erreur est survenue', 'err');
  const av = (u, cls = 'avatar') => (u && u.avatar)
    ? `<span class="${cls} av-img"><img src="${esc(u.avatar)}" alt="${esc(u.display_name || '')}" loading="lazy"/></span>`
    : `<span class="${cls}">${esc(initials(u?.display_name || 'M'))}</span>`;
  const prettyDate = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('fr-FR', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }); };
  const badgeHtml = u => (u?.role === 'admin' ? `<span class="pill admin">${icon('shield')} Admin</span>` : '') + (u?.verified || (u?.badges || []).some(b => b.id === 'verified') ? `<span class="pill success">${icon('shieldCheck')} Vérifié</span>` : '');
  const titleHtml = u => u?.title ? `<span class="pill">${esc(u.title)}</span>` : '';

  function linkify(text) {
    let s = esc(text || '');
    s = s.replace(/(^|[\s(])(#[A-Za-z0-9À-ÿ_-]{2,40})/g, (m, p, h) => `${p}<a class="msg-link" href="/feed?hashtag=${encodeURIComponent(h.slice(1))}">${h}</a>`);
    s = s.replace(/(https?:\/\/[^\s<]+)/g, m => `<a class="msg-link" href="${m}" target="_blank" rel="noopener noreferrer">${m}</a>`);
    s = s.replace(/(^|[\s(])@([A-Za-zÀ-ÿ0-9_-]{2,32})/g, (m, p, h) => `${p}<span class="mention">@${h}</span>`);
    return s.replace(/\n/g, '<br>');
  }

  async function init() {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    S.page = path.startsWith('/join') ? 'join' : path === '/explore' ? 'explore' : path === '/search' ? 'search' : path === '/creator' ? 'creator' : path === '/calendar' ? 'calendar' : 'feed';
    const params = new URLSearchParams(location.search);
    if (params.get('tab')) S.tab = params.get('tab');
    if (params.get('q')) S.q = params.get('q');
    if (params.get('hashtag')) S.hashtag = params.get('hashtag');
    if (params.get('user')) S.userId = params.get('user');
    if (params.get('post')) S.focusPost = params.get('post');
    const active = S.page === 'join' ? 'feed' : S.page;
    try {
      const shellUser = await D.renderShell(active, {});
      BOOT = await social('bootstrap');
      ME = { ...shellUser, ...BOOT.me };
      window.LD_USER = ME;
      const [sug, q] = await Promise.all([
        social('suggestions').catch(() => ({ users: [] })),
        social('me/quests').catch(() => ({ quests: [] })),
      ]);
      SUG = sug.users || []; QUESTS = q.quests || [];
    } catch (e) {
      if (e && (e.message === 'no token' || e.status === 401)) return;
      console.error('[hub]', e);
      const c = $('#content');
      if (c) c.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Impossible de charger la page</h3><p>${esc(e.message)}</p><button class="btn btn-primary" onclick="location.reload()">${icon('refresh')} Réessayer</button></div>`;
      return;
    }
    if (S.page === 'feed') return renderFeedPage();
    if (S.page === 'explore') return renderExplorePage();
    if (S.page === 'search') return renderSearchPage();
    if (S.page === 'creator') return renderCreatorPage();
    if (S.page === 'join') return renderJoinPage();
    if (S.page === 'calendar') return renderCalendarPage();
  }

  /* ============================================================
     Cartes de publication + actions
     ============================================================ */
  function mediaHtml(media) {
    if (!media || !media.url) return '';
    const url = esc(media.url);
    if (media.type === 'video') return `<div class="pc-media"><video src="${url}" controls preload="metadata" playsinline></video></div>`;
    return `<div class="pc-media"><img src="${url}" alt="Média de la publication" loading="lazy" data-act="zoom" data-src="${url}"/></div>`;
  }

  function pollHtml(p) {
    const poll = p.poll; if (!poll) return '';
    const voted = poll.my_vote !== null && poll.my_vote !== undefined;
    return `<div class="pc-poll"><div class="poll-q">${icon('chart')} ${esc(poll.question)}</div>
      ${poll.options.map(o => `<button class="poll-opt ${poll.my_vote === o.index ? 'mine' : ''}" data-act="vote" data-id="${p.id}" data-idx="${o.index}">
        <span class="poll-bar" style="width:${voted ? o.pct : 0}%"></span>
        <span class="poll-label">${poll.my_vote === o.index ? icon('check') : ''} ${esc(o.label)}</span>
        <span class="poll-pct">${voted ? o.pct + '%' : ''}</span>
      </button>`).join('')}
      <div class="poll-total">${poll.total} vote${poll.total > 1 ? 's' : ''}${voted ? ' · cliquez pour changer votre vote' : ''}</div>
    </div>`;
  }

  function embedHtml(r) {
    if (!r) return '';
    return `<div class="pc-embed">
      <div class="pc-embed-head">${av(r.author, 'avatar sm')}<a href="/u/${esc(r.user_id)}"><b>${esc(r.author?.display_name || 'Membre')}</b></a>${badgeHtml(r.author)}<time>${timeAgo(r.created_at)}</time></div>
      ${r.text ? `<div class="pc-text sm">${linkify(r.text)}</div>` : ''}
      ${mediaHtml(r.media)}
    </div>`;
  }

  function postCard(p) {
    const a = p.author || { display_name: 'Membre', id: p.user_id };
    const statusPill = p.status === 'draft' ? `<span class="pill">${icon('edit')} Brouillon</span>` : p.status === 'scheduled' ? `<span class="pill">${icon('clock')} Programmé · ${esc(prettyDate(p.scheduled_at))}</span>` : (p.kind === 'question' ? `<span class="pill q-pill">${icon('info')} Question</span>` : '') + (p.accepted_comment_id ? `<span class="pill success">${icon('checkCircle')} Résolue</span>` : '');
    const mainText = p.repost && !p.text ? '' : (p.text ? `<div class="pc-text">${linkify(p.text)}</div>` : '');
    return `<article class="post-card card ${p.pinned ? 'is-pinned' : ''}" data-post="${esc(p.id)}">
      ${p.pinned ? `<div class="pc-pin">${icon('bookmark')} Épinglé</div>` : ''}
      ${p.kind === 'question' ? `<div class="q-flag">${icon('info')} Question de la communauté${p.accepted_comment_id ? ` · <b>résolue</b>` : ' · en attente de réponse'}</div>` : ''}
      <header class="pc-head">
        <a href="/u/${esc(p.user_id)}">${av(a)}</a>
        <div class="pc-meta">
          <div class="pc-author"><a href="/u/${esc(p.user_id)}"><b>${esc(a.display_name || 'Membre')}</b></a>${badgeHtml(a)}${titleHtml(a)}</div>
          <div class="pc-sub"><time title="${esc(p.created_at)}">${timeAgo(p.created_at)}</time>${p.edited_at ? ' · modifié' : ''} ${statusPill}</div>
        </div>
        <div class="pc-menu">
          ${p.mine ? `<button class="icon-btn sm" data-act="pin" data-id="${esc(p.id)}" title="${p.pinned ? 'Désépingler' : 'Épingler'}">${icon('bookmark')}</button>` : ''}
          ${p.mine ? `<button class="icon-btn sm" data-act="collect" data-id="${esc(p.id)}" title="Ajouter à une collection">${icon('bookmarkPlus')}</button>` : ''}
          <button class="icon-btn sm" data-act="copy" data-id="${esc(p.id)}" title="Copier le lien">${icon('link')}</button>
          ${p.mine || ME.role === 'admin' ? `<button class="icon-btn sm danger" data-act="delete" data-id="${esc(p.id)}" title="Supprimer">${icon('trash')}</button>` : `<button class="icon-btn sm" data-act="report" data-id="${esc(p.id)}" title="Signaler">${icon('flag')}</button>`}
        </div>
      </header>
      ${mainText}
      ${p.media && !(p.repost && !p.text) ? mediaHtml(p.media) : ''}
      ${p.repost ? `<div class="pc-repost-label">${icon('refresh')} A repartagé</div>${embedHtml(p.repost)}` : ''}
      ${pollHtml(p)}
      <footer class="pc-actions">
        <button class="pc-act ${p.liked ? 'on like' : ''}" data-act="like" data-id="${esc(p.id)}" title="J'aime">${icon('heart')}<span>${p.likes || 0}</span></button>
        <button class="pc-act ${S.openComments.has(p.id) ? 'on' : ''}" data-act="comment" data-id="${esc(p.id)}" title="Commenter">${icon('message')}<span>${p.comments || 0}</span></button>
        <button class="pc-act" data-act="repost" data-id="${esc(p.id)}" title="Repartager">${icon('refresh')}<span>${p.reposts || 0}</span></button>
        <button class="pc-act ${p.saved ? 'on save' : ''}" data-act="save" data-id="${esc(p.id)}" title="Enregistrer">${icon('bookmark')}</button>
        <span class="pc-views" title="Vues">${icon('eye')} ${p.view_count || 0}</span>
      </footer>
      ${S.openComments.has(p.id) ? commentsHtml(p) : ''}
    </article>`;
  }

  function commentNode(c, p) {
    const canAccept = p.kind === 'question' && (p.mine || ME.role === 'admin');
    return `<div class="cmt ${c.parent_id ? 'cmt-child' : ''} ${c.accepted ? 'accepted' : ''}" data-cmt="${esc(c.id)}">
      <a href="/u/${esc(c.user_id)}">${av(c.author, 'avatar sm')}</a>
      <div class="cmt-body">
        <div class="cmt-head"><a href="/u/${esc(c.user_id)}"><b>${esc(c.author?.display_name || 'Membre')}</b></a>${badgeHtml(c.author)}<time>${timeAgo(c.created_at)}</time>
          ${c.accepted ? `<span class="pill success">${icon('checkCircle')} Réponse acceptée</span>` : ''}
          ${c.mine || ME.role === 'admin' ? `<button class="icon-btn sm danger" data-act="del-comment" data-pid="${esc(p.id)}" data-cid="${esc(c.id)}" title="Supprimer">${icon('trash')}</button>` : ''}
        </div>
        <p>${linkify(c.text)}</p>
        <div class="cmt-tools">
          <button class="cmt-reply-btn" data-act="reply-to" data-pid="${esc(p.id)}" data-cid="${esc(c.id)}" data-cname="${esc(c.author?.display_name || 'Membre')}">${icon('arrowLeft')} Répondre</button>
          ${canAccept ? `<button class="cmt-accept-btn ${c.accepted ? 'on' : ''}" data-act="accept-answer" data-pid="${esc(p.id)}" data-cid="${esc(c.id)}">${icon('checkCircle')} ${c.accepted ? 'Réponse acceptée' : 'Accepter la réponse'}</button>` : ''}
        </div>
        ${(c.replies || []).length ? `<div class="cmt-replies">${c.replies.map(r => commentNode(r, p)).join('')}</div>` : ''}
      </div>
    </div>`;
  }

  function commentsHtml(p) {
    const list = S.comments[p.id];
    const rep = S.reply[p.id];
    return `<div class="pc-comments">
      ${list === undefined ? `<div class="chat-loading">${icon('refresh')} Chargement des commentaires…</div>` : list.length ? list.map(c => commentNode(c, p)).join('') : `<div class="cmt-empty">Aucun commentaire pour l'instant — lancez la discussion !</div>`}
      ${rep ? `<div class="cmt-reply-bar">${icon('arrowLeft')} Réponse à <b>${esc(rep.name)}</b> <button class="icon-btn sm" data-act="cancel-reply" data-id="${esc(p.id)}">${icon('x')}</button></div>` : ''}
      <div class="cmt-form">
        ${av(ME, 'avatar sm')}
        <input class="input" data-cinput="${esc(p.id)}" placeholder="Écrire un commentaire…" maxlength="1000" autocomplete="off"/>
        <button class="btn btn-primary btn-sm" data-act="send-comment" data-id="${esc(p.id)}">${icon('send')}</button>
      </div>
    </div>`;
  }

  function mountPosts(container) {
    if (!container) return;
    container.innerHTML = S.posts.length
      ? S.posts.map(postCard).join('')
      : `<div class="empty-state"><div class="big">${icon('layers')}</div><h3>Rien à afficher pour le moment</h3><p>Publiez quelque chose ou suivez des créateurs pour remplir votre fil.</p></div>`;
    container.onclick = onPostClick;
    container.onkeydown = e => {
      const inp = e.target.closest('[data-cinput]');
      if (inp && e.key === 'Enter') { e.preventDefault(); sendComment(inp.dataset.cinput, inp.value); }
    };
    if (S.focusPost) {
      const node = container.querySelector(`.post-card[data-post="${CSS.escape(S.focusPost)}"]`);
      if (node) { node.scrollIntoView({ block: 'center' }); node.classList.add('flash'); setTimeout(() => node.classList.remove('flash'), 1800); S.focusPost = ''; }
    }
  }
  function remountPosts() { mountPosts($('#postList')); }

  async function onPostClick(e) {
    const btn = e.target.closest('[data-act]'); if (!btn) return;
    const act = btn.dataset.act;
    if (act === 'zoom') { const src = btn.dataset.src; D.openModal(`<div class="modal-head"><h3>Média</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div><img src="${esc(src)}" class="zoom-img" alt="Média"/><div class="modal-actions"><a class="btn btn-ghost" href="${esc(src)}" target="_blank" rel="noopener">${icon('external')} Ouvrir</a><button class="btn btn-primary" data-close-modal>Fermer</button></div>`); return; }
    const postId = btn.dataset.id || btn.dataset.pid;
    const p = S.posts.find(x => x.id === postId);
    if (act === 'cancel-reply') { delete S.reply[postId]; remountPosts(); return; }
    if (act === 'reply-to') { S.reply[postId] = { id: btn.dataset.cid, name: btn.dataset.cname }; remountPosts(); setTimeout(() => document.querySelector(`[data-cinput="${CSS.escape(postId)}"]`)?.focus(), 20); return; }
    if (!p) return;
    try {
      if (act === 'like') {
        const r = await social('posts/' + p.id + '/like', { method: 'POST', body: '{}' });
        p.liked = r.liked; p.likes = r.likes; remountPosts();
      } else if (act === 'save') {
        const r = await social('posts/' + p.id + '/save', { method: 'POST', body: '{}' });
        p.saved = r.saved; if (S.tab === 'saved' && !r.saved) S.posts = S.posts.filter(x => x.id !== p.id);
        toast(r.saved ? 'Publication enregistrée' : 'Retirée des favoris'); remountPosts();
      } else if (act === 'comment') {
        if (S.openComments.has(p.id)) S.openComments.delete(p.id);
        else {
          S.openComments.add(p.id);
          if (!S.viewed.has(p.id)) { S.viewed.add(p.id); social('posts/' + p.id + '/view', { method: 'POST', body: '{}' }).then(() => { p.view_count = (p.view_count || 0) + 1; }).catch(() => { }); }
          if (!S.comments[p.id]) {
            remountPosts();
            const r = await social('posts/' + p.id + '/comments');
            S.comments[p.id] = r.comments || [];
          }
        }
        remountPosts();
        if (S.openComments.has(p.id)) setTimeout(() => document.querySelector(`[data-cinput="${CSS.escape(p.id)}"]`)?.focus(), 20);
      } else if (act === 'send-comment') {
        const inp = document.querySelector(`[data-cinput="${CSS.escape(p.id)}"]`);
        await sendComment(p.id, inp ? inp.value : '');
      } else if (act === 'del-comment') {
        if (!confirm('Supprimer ce commentaire ?')) return;
        await social('comments/' + btn.dataset.cid, { method: 'DELETE' });
        const r = await social('posts/' + p.id + '/comments');
        S.comments[p.id] = r.comments || []; p.comments = r.count || 0; remountPosts(); toast('Commentaire supprimé');
      } else if (act === 'repost') {
        await social('posts', { method: 'POST', body: JSON.stringify({ repost_of: p.id }) });
        p.reposts = (p.reposts || 0) + 1; toast('Publication repartagée sur votre profil'); remountPosts();
      } else if (act === 'pin') {
        const r = await social('posts/' + p.id, { method: 'PATCH', body: JSON.stringify({ pinned: !p.pinned }) });
        p.pinned = r.post.pinned; toast(r.post.pinned ? 'Publication épinglée' : 'Publication désépinglée');
        if (S.page === 'feed' && S.tab !== 'following' && S.tab !== 'trending' && S.tab !== 'saved') { await loadFeed(); } else remountPosts();
      } else if (act === 'delete') {
        if (!confirm('Supprimer définitivement cette publication ?')) return;
        await social('posts/' + p.id, { method: 'DELETE' });
        S.posts = S.posts.filter(x => x.id !== p.id); S.openComments.delete(p.id); delete S.comments[p.id];
        toast('Publication supprimée'); remountPosts();
      } else if (act === 'vote') {
        const r = await social('posts/' + p.id + '/poll/vote', { method: 'POST', body: JSON.stringify({ option_index: Number(btn.dataset.idx) }) });
        if (r.post) { Object.assign(p, r.post); remountPosts(); }
      } else if (act === 'copy') {
        const url = location.origin + '/feed?post=' + p.id;
        try { await navigator.clipboard.writeText(url); toast('Lien copié dans le presse-papiers'); } catch { toast(url, 'info', 7000); }
      } else if (act === 'accept-answer') {
        const r = await social('posts/' + p.id + '/accept', { method: 'POST', body: JSON.stringify({ comment_id: btn.dataset.cid }) });
        if (r.post) Object.assign(p, r.post);
        toast(r.accepted ? 'Réponse acceptée ✓' : 'Réponse retirée');
        const cr = await social('posts/' + p.id + '/comments');
        S.comments[p.id] = cr.comments || []; p.comments = cr.count || 0; remountPosts();
      } else if (act === 'collect') {
        openAddToCollectionModal(p.id);
      } else if (act === 'report') {
        openReportModal('post', p.id);
      }
    } catch (err) { fail(err); }
  }

  async function sendComment(postId, raw) {
    const text = String(raw || '').trim(); if (!text) return;
    const p = S.posts.find(x => x.id === postId); if (!p) return;
    try {
      const body = { text }; if (S.reply[postId]) body.parent_id = S.reply[postId].id;
      const r = await social('posts/' + postId + '/comments', { method: 'POST', body: JSON.stringify(body) });
      S.comments[postId] = r.comments || []; p.comments = r.count || 0; delete S.reply[postId];
      remountPosts(); setTimeout(() => document.querySelector(`[data-cinput="${CSS.escape(postId)}"]`)?.focus(), 20);
    } catch (e) { fail(e); }
  }

  function openReportModal(type, id, label) {
    const reasons = type === 'post' ? ['Spam', 'Contenu inapproprié', 'Désinformation', 'Harcèlement', 'Violence', 'Autre'] : ['Spam', 'Harcèlement', 'Contenu inapproprié', 'Autre'];
    const m = D.openModal(`<div class="modal-head"><h3>Signaler ${esc(label || 'ce contenu')}</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <label class="field"><span>Motif</span><select class="input" id="rpReason">${reasons.map(r => `<option>${r}</option>`).join('')}</select></label>
      <label class="field"><span>Détails (optionnel)</span><textarea class="input" id="rpDetails" rows="3" maxlength="500"></textarea></label>
      <p class="muted small">Votre signalement est confidentiel et sera examiné par la modération.</p>
      <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Annuler</button><button class="btn btn-primary" id="rpSend">${icon('flag')} Envoyer le signalement</button></div>`);
    $('#rpSend', m.root).onclick = async () => {
      try {
        await social('reports', { method: 'POST', body: JSON.stringify({ target_type: type, target_id: id, reason: $('#rpReason', m.root).value, details: $('#rpDetails', m.root).value }) });
        m.close(); toast('Signalement envoyé à la modération');
      } catch (e) { fail(e); }
    };
  }

  async function toggleFollow(uid, btn) {
    try {
      const r = await social('users/' + uid + '/follow', { method: 'POST', body: '{}' });
      if (btn) { btn.textContent = r.requested ? 'Demandé' : (r.following ? 'Abonné' : 'Suivre'); btn.classList.toggle('btn-ghost', !!r.following); btn.classList.toggle('btn-primary', !r.following); }
      toast(r.requested ? 'Demande d\'abonnement envoyée' : (r.following ? 'Abonnement ajouté' : 'Désabonné'));
    } catch (e) { fail(e); }
  }
  function userRow(u, opts = {}) {
    return `<div class="user-row">
      <a href="/u/${esc(u.id)}">${av(u, 'avatar')}</a>
      <div class="user-meta"><a href="/u/${esc(u.id)}"><b>${esc(u.display_name || 'Membre')}</b></a>${badgeHtml(u)}${titleHtml(u)}<small>${esc(u.status || u.bio || `Niveau ${u.level || 1} · ${u.xp || 0} XP`).slice(0, 80)}</small></div>
      <div class="user-actions">
        ${u.id !== ME.id ? `<button class="btn ${u.following ? 'btn-ghost' : 'btn-primary'} btn-sm" data-follow="${esc(u.id)}">${u.following ? 'Abonné' : 'Suivre'}</button>` : ''}
        ${opts.msg && u.id !== ME.id ? `<button class="icon-btn sm" data-dm="${esc(u.id)}" title="Message privé">${icon('message')}</button>` : ''}
      </div>
    </div>`;
  }
  function bindUserRows(root) {
    if (!root) return;
    $$('[data-follow]', root).forEach(b => b.onclick = () => toggleFollow(b.dataset.follow, b));
    $$('[data-dm]', root).forEach(b => b.onclick = async () => {
      try { const r = await social('dm', { method: 'POST', body: JSON.stringify({ user_id: b.dataset.dm }) }); location.href = '/chat?dm=' + r.thread.id; } catch (e) { fail(e); }
    });
  }

  /* ============================================================
     FEED
     ============================================================ */
  const FEED_TABS = [['latest', 'Pour vous', 'layers'], ['questions', 'Questions', 'info'], ['following', 'Abonnements', 'users'], ['trending', 'Tendances', 'flame'], ['saved', 'Favoris', 'bookmark']];

  async function renderFeedPage() {
    const c = $('#content');
    const title = S.hashtag ? `#${esc(S.hashtag)}` : S.userId ? 'Publications' : 'Fil d\'actualité';
    const sub = S.hashtag ? `Toutes les publications contenant #${esc(S.hashtag)}` : S.userId ? 'Les dernières publications de ce membre' : 'Suivez les créateurs, réagissez et partagez ce qui vous inspire.';
    const ann = (BOOT.announcements || [])[0];
    c.innerHTML = `
      <div class="page-head">
        <div><h1>${title}</h1><p>${sub}</p></div>
        <div class="page-head-actions">
          ${S.userId || S.hashtag ? `<a class="btn btn-ghost btn-sm" href="/feed">${icon('arrowLeft')} Retour au fil</a>` : ''}
          <a class="btn btn-ghost btn-sm" href="/explore">${icon('globe')} Explorer</a>
        </div>
      </div>
      ${ann ? `<div class="announce-banner">${icon('sparkles')}<div><b>Annonce</b><span>${esc(ann.text)}</span></div></div>` : ''}
      <div class="feed-grid">
        <div class="feed-main">
          ${S.hashtag || S.userId ? '' : composerHtml()}
          ${S.hashtag || S.userId ? '' : `<div class="hub-tabs" id="feedTabs">${FEED_TABS.map(([id, label, ic]) => `<button class="hub-tab ${S.tab === id ? 'active' : ''}" data-tab="${id}">${icon(ic)} ${label}</button>`).join('')}</div>`}
          <div class="post-list" id="postList" data-postlist></div>
        </div>
        <aside class="feed-aside" id="feedAside"></aside>
      </div>`;
    if (!S.hashtag && !S.userId) { bindComposer(); $$('#feedTabs [data-tab]').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; $$('#feedTabs [data-tab]').forEach(x => x.classList.toggle('active', x === b)); loadFeed(); }); }
    if (S.userId) {
      // En-tête auteur + bouton suivre
      try { const u = await social('users/' + S.userId); renderAuthorBanner(u.user); } catch { }
    }
    if (S.userId && S.userId === ME.id) S.tab = 'latest';
    await Promise.all([loadFeed(), loadAside()]);
  }

  function renderAuthorBanner(u) {
    const main = document.querySelector('.feed-main'); if (!main || !u) return;
    const div = document.createElement('div');
    div.className = 'author-banner card';
    div.innerHTML = `${av(u, 'avatar lg')}<div class="ab-meta"><b>${esc(u.display_name)} ${badgeHtml(u)}</b><small>${esc(u.bio || '')}</small><span>${u.counts?.posts || 0} publications · ${u.counts?.followers || 0} abonnés</span></div>
      ${u.id !== ME.id ? `<div class="ab-actions"><button class="btn ${u.following ? 'btn-ghost' : 'btn-primary'} btn-sm" data-follow="${esc(u.id)}">${u.following ? 'Abonné' : 'Suivre'}</button><a class="btn btn-ghost btn-sm" href="/u/${esc(u.id)}">${icon('user')} Profil</a></div>` : `<a class="btn btn-ghost btn-sm" href="/u/${esc(u.id)}">${icon('user')} Mon profil</a>`}`;
    main.insertBefore(div, main.firstChild);
    bindUserRows(div);
  }

  async function loadFeed() {
    const list = $('#postList'); if (!list) return;
    if (!S.posts.length) list.innerHTML = `<div class="chat-loading">${icon('refresh')} Chargement des publications…</div>`;
    try {
      let url = 'posts?limit=40&tab=' + encodeURIComponent(S.tab);
      if (S.userId) url += '&user_id=' + encodeURIComponent(S.userId) + (S.userId === ME.id ? '&status=all' : '');
      if (S.hashtag) url += '&hashtag=' + encodeURIComponent(S.hashtag);
      if (S.q) url += '&q=' + encodeURIComponent(S.q);
      const r = await social(url);
      S.posts = r.posts || [];
      if (S.focusPost && !S.posts.find(p => p.id === S.focusPost)) {
        try { const pr = await social('posts/' + S.focusPost); if (pr.post) S.posts.unshift(pr.post); } catch { }
      }
      mountPosts(list);
    } catch (e) {
      list.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Impossible de charger le fil</h3><p>${esc(e.message)}</p><button class="btn btn-primary" onclick="location.reload()">${icon('refresh')} Réessayer</button></div>`;
    }
  }

  function composerHtml() {
    return `<div class="composer card" id="composer">
      <div class="comp-row">
        ${av(ME, 'avatar')}
        <textarea id="compText" rows="2" maxlength="3000" placeholder="Quoi de neuf, ${esc((ME.display_name || 'membre').split(' ')[0])} ? Partagez une idée, un média ou un sondage…"></textarea>
      </div>
      <div id="compMedia" class="comp-media" style="display:none"></div>
      <div id="compPoll" class="comp-poll" style="display:none">
        <input class="input" id="compPollQ" maxlength="140" placeholder="Question du sondage"/>
        <div id="compPollOpts" class="comp-poll-opts"><input class="input" placeholder="Option 1" maxlength="80"/><input class="input" placeholder="Option 2" maxlength="80"/></div>
        <button class="btn btn-ghost btn-sm" id="compAddOpt" type="button">${icon('plus')} Ajouter une option</button>
      </div>
      <div class="comp-foot">
        <div class="comp-tools">
          <input type="file" id="compFile" accept="image/*,video/*" hidden/>
          <button class="comp-kind-btn ${S.compKind === 'question' ? 'on' : ''}" id="compQuestion" type="button" title="Poser une question à la communauté">${icon('info')} Question</button>
          <button class="icon-btn sm" id="compPickFile" type="button" title="Ajouter une image ou une vidéo">${icon('image')}</button>
          <button class="icon-btn sm" id="compPollBtn" type="button" title="Créer un sondage">${icon('chart')}</button>
          <select class="input sm comp-status" id="compStatus" title="Statut de la publication">
            <option value="published">Publier maintenant</option>
            <option value="scheduled">Programmer</option>
            <option value="draft">Brouillon</option>
          </select>
          <input type="datetime-local" class="input sm" id="compWhen" style="display:none" title="Date de publication"/>
        </div>
        <button class="btn btn-primary" id="compSend" type="button">${icon('send')} Publier</button>
      </div>
    </div>`;
  }

  function bindComposer() {
    const root = $('#composer'); if (!root) return;
    const ta = $('#compText', root), file = $('#compFile', root), status = $('#compStatus', root), when = $('#compWhen', root), send = $('#compSend', root);
    const sync = () => {
      when.style.display = status.value === 'scheduled' ? '' : 'none';
      root.classList.toggle('is-question', S.compKind === 'question');
      const qb = $('#compQuestion', root); if (qb) qb.classList.toggle('on', S.compKind === 'question');
      ta.placeholder = S.compKind === 'question' ? 'Posez votre question à la communauté…' : `Quoi de neuf, ${(ME.display_name || 'membre').split(' ')[0]} ? Partagez une idée, un média ou un sondage…`;
      send.innerHTML = status.value === 'draft' ? `${icon('edit')} Enregistrer le brouillon` : status.value === 'scheduled' ? `${icon('clock')} Programmer` : S.compKind === 'question' ? `${icon('send')} Poser la question` : `${icon('send')} Publier`;
      root.classList.toggle('has-poll', S.compPoll);
      const poll = $('#compPoll', root); if (poll) poll.style.display = S.compPoll ? '' : 'none';
      const pm = $('#compMedia', root);
      if (S.compMedia) {
        pm.style.display = '';
        pm.innerHTML = `<div class="comp-media-item">${S.compMedia.type === 'video' ? `<video src="${esc(S.compMedia.url)}" muted></video>` : `<img src="${esc(S.compMedia.url)}" alt="Aperçu"/>`}<button class="icon-btn sm" id="compMediaRemove" type="button" title="Retirer">${icon('x')}</button></div>`;
        $('#compMediaRemove', root).onclick = () => { S.compMedia = null; sync(); };
      } else { pm.style.display = 'none'; pm.innerHTML = ''; }
    };
    status.onchange = sync; sync();
    $('#compPickFile', root).onclick = () => file.click();
    file.onchange = async () => {
      const f = file.files && file.files[0]; if (!f) return;
      if (f.size > 60 * 1024 * 1024) { toast('Média trop volumineux (60 Mo max)', 'err'); file.value = ''; return; }
      toast('Téléversement de ' + f.name + '…', 'info');
      try {
        const up = await D.uploadFile(f);
        S.compMedia = { url: up.url, type: (f.type || '').startsWith('video/') ? 'video' : 'image', name: up.name || f.name, size: up.size || f.size };
        sync();
      } catch (e) { fail(e); }
      finally { file.value = ''; }
    };
    $('#compPollBtn', root).onclick = () => { S.compPoll = !S.compPoll; sync(); };
    const qBtn = $('#compQuestion', root); if (qBtn) qBtn.onclick = () => { S.compKind = S.compKind === 'question' ? 'post' : 'question'; sync(); ta.focus(); };
    $('#compAddOpt', root).onclick = () => {
      const wrap = $('#compPollOpts', root);
      if (wrap.querySelectorAll('input').length >= 6) return toast('6 options maximum', 'info');
      const inp = document.createElement('input'); inp.className = 'input'; inp.maxLength = 80; inp.placeholder = 'Option ' + (wrap.querySelectorAll('input').length + 1); wrap.appendChild(inp); inp.focus();
    };
    send.onclick = async () => {
      const text = ta.value.trim();
      let poll = null;
      if (S.compPoll) {
        const q = $('#compPollQ', root).value.trim();
        const opts = $$('#compPollOpts input', root).map(i => i.value.trim()).filter(Boolean);
        if (!q || opts.length < 2) { toast('Sondage : une question et au moins 2 options sont requises', 'err'); return; }
        poll = { question: q, options: opts };
      }
      if (!text && !S.compMedia && !poll) { toast('Écrivez quelque chose ou ajoutez un média', 'err'); return; }
      const st = status.value;
      let scheduled_at = null;
      if (st === 'scheduled') {
        if (!when.value) { toast('Choisissez une date de programmation', 'err'); return; }
        const d = new Date(when.value); if (isNaN(d) || d.getTime() <= Date.now()) { toast('La date de programmation doit être dans le futur', 'err'); return; }
        scheduled_at = d.toISOString();
      }
      const body = { text, status: st, scheduled_at, media_url: S.compMedia?.url || null, media_type: S.compMedia?.type || null, kind: S.compKind };
      if (poll) body.poll = poll;
      send.disabled = true;
      try {
        const r = await social('posts', { method: 'POST', body: JSON.stringify(body) });
        const wasKind = S.compKind;
        ta.value = ''; S.compMedia = null; S.compPoll = false; S.compKind = 'post'; when.value = ''; status.value = 'published'; sync();
        toast(st === 'draft' ? 'Brouillon enregistré dans le Creator Studio' : st === 'scheduled' ? 'Publication programmée' : (wasKind === 'question' ? 'Question publiée 🎉' : 'Publication publiée 🎉'));
        if (st === 'published' && (S.tab === 'latest' || (S.tab === 'questions' && wasKind === 'question')) && !S.hashtag && !S.userId) { S.posts.unshift(r.post); mountPosts($('#postList')); if (S.posts.length > 40) S.posts.pop(); }
        else toast('Retrouvez-la dans le Creator Studio', 'info');
        loadAside();
      } catch (e) { fail(e); }
      finally { send.disabled = false; }
    };
  }

  /* ---------------- Colonne latérale (widgets réels) ---------------- */
  async function loadAside() {
    const el = $('#feedAside'); if (!el) return;
    el.innerHTML = asideHtml();
    bindAside(el);
    // rafraîchit les widgets dérivés (tendances / classement) une fois
    try {
      const [tr, lb] = await Promise.all([social('trending'), social('leaderboard?period=all')]);
      if (tr.trending) BOOT.trending = tr.trending;
      if (lb.leaderboard) BOOT.leaderboard = lb.leaderboard;
      if (el.isConnected) { el.innerHTML = asideHtml(); bindAside(el); }
    } catch { }
  }

  function asideHtml() {
    const t = BOOT.trending || { hashtags: [], posts: [] };
    const lb = (BOOT.leaderboard || []).slice(0, 6);
    return `
      <section class="aside-card card me-card">
        <div class="me-head"><a href="/u/${esc(ME.id)}">${av(ME, 'avatar lg')}</a><div><a href="/u/${esc(ME.id)}"><b>${esc(ME.display_name || 'Membre')}</b></a><span>Niveau ${ME.level || 1} · ${ME.xp || 0} XP ${ME.title ? '· ' + esc(ME.title) : ''}</span></div></div>
        <div class="xp-bar"><span style="width:${Math.max(0, Math.min(100, ME.level_progress || 0))}%"></span></div>
        <div class="me-badges">${(ME.badges || []).slice(0, 4).map(b => `<span class="pill">${icon(b.icon || 'star')} ${esc(b.label)}</span>`).join('')}</div>
        <div class="me-stats"><a href="/u/${esc(ME.id)}"><b>${ME.counts?.posts || 0}</b><span>Publications</span></a><a href="/u/${esc(ME.id)}"><b>${ME.counts?.followers || 0}</b><span>Abonnés</span></a><a href="/u/${esc(ME.id)}"><b>${ME.counts?.following || 0}</b><span>Abonnements</span></a></div>
      </section>
      ${QUESTS.length ? `<section class="aside-card card"><h3 class="aside-title">${icon('zap')} Missions du jour</h3>
        <div class="quest-list">${QUESTS.map(q => `<div class="quest"><div class="quest-head"><span>${esc(q.label)}</span><b>+${q.xp} XP</b></div><div class="xp-bar sm"><span style="width:${Math.round((q.progress / q.target) * 100)}%"></span></div><small>${q.progress}/${q.target}</small></div>`).join('')}</div>
        <a class="btn btn-ghost btn-sm btn-block" href="/leaderboard">${icon('crown')} Voir le classement</a></section>` : ''}
      ${(t.hashtags || []).length ? `<section class="aside-card card"><h3 class="aside-title">${icon('flame')} Tendances</h3>
        <div class="trend-list">${t.hashtags.slice(0, 8).map(h => `<a class="trend-row" href="/feed?hashtag=${encodeURIComponent(h.tag.slice(1))}"><b>${esc(h.tag)}</b><span>${h.count} publication${h.count > 1 ? 's' : ''}</span></a>`).join('')}</div></section>` : ''}
      ${SUG.length ? `<section class="aside-card card"><h3 class="aside-title">${icon('userPlus')} Suggestions</h3>
        <div class="sug-list">${SUG.slice(0, 5).map(u => userRow({ ...u, following: false })).join('')}</div></section>` : ''}
      ${lb.length ? `<section class="aside-card card"><h3 class="aside-title">${icon('crown')} Classement</h3>
        <div class="lb-list">${lb.map(u => `<a class="lb-row" href="/u/${esc(u.id)}"><span class="lb-rank">#${u.rank}</span>${av(u, 'avatar sm')}<div class="lb-meta"><b>${esc(u.display_name)}</b><small>Niv. ${u.level} · ${u.xp} XP</small></div></a>`).join('')}</div>
        <a class="btn btn-ghost btn-sm btn-block" href="/leaderboard">Classement complet</a></section>` : ''}
      <section class="aside-card card"><h3 class="aside-title">${icon('clock')} Événements à venir <button class="icon-btn sm" id="evAdd" title="Créer un événement">${icon('plus')}</button></h3>
        <div class="ev-list">${(BOOT.events || []).length ? (BOOT.events || []).slice(0, 5).map(e => `<div class="ev-row"><div class="ev-date"><b>${new Date(e.starts_at).getDate() || '?'}</b><span>${new Date(e.starts_at).toLocaleDateString('fr-FR', { month: 'short' })}</span></div><div class="ev-meta"><b>${esc(e.title)}</b><small>${esc(prettyDate(e.starts_at))}${e.community_name ? ' · ' + esc(e.community_name) : ''}</small></div>${e.created_by === ME.id ? `<button class="icon-btn sm danger" data-evdel="${esc(e.id)}" title="Supprimer">${icon('trash')}</button>` : ''}</div>`).join('') : '<small class="muted">Aucun événement planifié.</small>'}</div></section>
      <div class="aside-links"><a href="/help">Aide</a><a href="/status">Statut du service</a><a href="/settings">Paramètres</a><a href="/admin">${ME.role === 'admin' ? 'Administration' : 'Confidentialité'}</a></div>`;
  }

  function bindAside(root) {
    bindUserRows(root);
    $$('[data-evdel]', root).forEach(b => b.onclick = async () => {
      if (!confirm('Supprimer cet événement ?')) return;
      try { await social('events/' + b.dataset.evdel, { method: 'DELETE' }); BOOT.events = (BOOT.events || []).filter(e => e.id !== b.dataset.evdel); toast('Événement supprimé'); const el = $('#feedAside'); if (el) { el.innerHTML = asideHtml(); bindAside(el); } } catch (e) { fail(e); }
    });
    const add = $('#evAdd', root);
    if (add) add.onclick = openCreateEventModal;
  }

  async function openCreateEventModal(ev) {
    let comms = [];
    try { comms = (await social('communities?mine=1')).communities || []; } catch { }
    const base = ev && ev.starts_at ? new Date(ev.starts_at) : new Date(Date.now() + 3600000);
    const pad = n => String(n).padStart(2, '0');
    const local = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    const def = local(isNaN(base) ? new Date(Date.now() + 3600000) : base);
    const defEnd = ev && ev.ends_at ? local(new Date(ev.ends_at)) : '';
    const curComm = ev?.community_id || '';
    const m = D.openModal(`<div class="modal-head"><h3>${ev ? 'Modifier l\'événement' : 'Créer un événement'}</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <label class="field"><span>Titre</span><input class="input" id="evTitle" maxlength="120" placeholder="Ex. Soirée jeux vidéo" value="${esc(ev?.title || '')}"/></label>
      <label class="field"><span>Description</span><textarea class="input" id="evDesc" rows="3" maxlength="1000">${esc(ev?.description || '')}</textarea></label>
      <div class="field-row">
        <label class="field"><span>Début</span><input class="input" type="datetime-local" id="evWhen" value="${def}"/></label>
        <label class="field"><span>Fin (optionnel)</span><input class="input" type="datetime-local" id="evEnd" value="${defEnd}"/></label>
      </div>
      <div class="field-row">
        <label class="field"><span>Lieu (optionnel)</span><input class="input" id="evLoc" maxlength="160" placeholder="Ex. En ligne, Discord, Paris…" value="${esc(ev?.location || '')}"/></label>
        <label class="field"><span>Communauté</span><select class="input" id="evComm" ${ev ? 'disabled' : ''}>${ev ? (comm => comm ? `<option value="${esc(comm.id)}">${esc(comm.name)}</option>` : `<option value="${esc(ev.community_id || '')}">${esc(ev.community_name || 'Communauté')}</option>`)(comms.find(c => c.id === ev.community_id)) : (comms.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('') || '<option value="">Aucune</option>')}</select></label>
      </div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Annuler</button><button class="btn btn-primary" id="evCreate">${icon(ev ? 'check' : 'plus')} ${ev ? 'Enregistrer' : "Créer l'événement"}</button></div>`);
    $('#evCreate', m.root).onclick = async () => {
      const title = $('#evTitle', m.root).value.trim(); const wh = $('#evWhen', m.root).value;
      if (!title || !wh) return toast('Titre et date requis', 'err');
      const endVal = $('#evEnd', m.root).value;
      const payload = { title, description: $('#evDesc', m.root).value, starts_at: new Date(wh).toISOString(), ends_at: endVal ? new Date(endVal).toISOString() : null, location: $('#evLoc', m.root).value.trim() };
      if (!ev) payload.community_id = $('#evComm', m.root).value || undefined;
      try {
        const r = ev ? await social('events/' + ev.id, { method: 'PATCH', body: JSON.stringify(payload) }) : await social('events', { method: 'POST', body: JSON.stringify(payload) });
        m.close(); toast(ev ? 'Événement mis à jour' : 'Événement créé');
        if (ev) { const old = (S.calEvents || []).find(x => x.id === ev.id); if (old) Object.assign(old, r.event); }
        else if (!ev) { BOOT.events = [...(BOOT.events || []), { ...r.event }]; if (S.page === 'calendar') { S.calEvents = [...(S.calEvents || []), r.event]; renderCalendarBody(); } }
        const el = $('#feedAside'); if (el) { el.innerHTML = asideHtml(); bindAside(el); }
        else if ($('#exploreBody')) renderExploreTab(S.tab);
        else if ($('#calBody')) loadCalendar();
      } catch (e) { fail(e); }
    };
  }

  /* ============================================================
     EXPLORER
     ============================================================ */
  const EXPLORE_TABS = [['trending', 'Tendances', 'flame'], ['creators', 'Créateurs', 'crown'], ['communities', 'Communautés', 'users'], ['events', 'Événements', 'clock']];

  async function renderExplorePage() {
    const c = $('#content');
    if (!EXPLORE_TABS.some(t => t[0] === S.tab)) S.tab = 'trending';
    c.innerHTML = `
      <div class="page-head">
        <div><h1>Explorer</h1><p>Découvrez les tendances, les créateurs, les communautés et les événements de LinkDrop.</p></div>
        <form class="explore-search" id="exploreSearch">${icon('search')}<input class="input" id="exploreQ" placeholder="Rechercher sur LinkDrop…" autocomplete="off"/><button class="btn btn-primary" type="submit">Rechercher</button></form>
      </div>
      <div class="hub-tabs" id="exploreTabs">${EXPLORE_TABS.map(([id, label, ic]) => `<button class="hub-tab ${S.tab === id ? 'active' : ''}" data-tab="${id}">${icon(ic)} ${label}</button>`).join('')}</div>
      <div id="exploreBody"></div>`;
    $$('#exploreTabs [data-tab]').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; $$('#exploreTabs [data-tab]').forEach(x => x.classList.toggle('active', x === b)); renderExploreTab(S.tab); });
    $('#exploreSearch').onsubmit = e => { e.preventDefault(); const q = $('#exploreQ').value.trim(); location.href = '/search' + (q ? '?q=' + encodeURIComponent(q) : ''); };
    renderExploreTab(S.tab);
  }

  async function renderExploreTab(tab) {
    const body = $('#exploreBody'); if (!body) return;
    body.innerHTML = `<div class="chat-loading">${icon('refresh')} Chargement…</div>`;
    try {
      if (tab === 'trending') {
        const r = await social('trending');
        const tr = r.trending || { hashtags: [], posts: [] };
        S.posts = tr.posts || [];
        body.innerHTML = `
          ${(tr.hashtags || []).length ? `<div class="tag-cloud">${tr.hashtags.map(h => `<a class="tag-chip" href="/feed?hashtag=${encodeURIComponent(h.tag.slice(1))}"><b>${esc(h.tag)}</b><span>${h.count}</span></a>`).join('')}</div>` : ''}
          <div class="section-title">${icon('flame')} Publications tendance</div>
          <div class="post-list" id="postList" data-postlist></div>`;
        mountPosts($('#postList'));
        if (!S.posts.length) $('#postList').innerHTML = `<div class="empty-state"><div class="big">${icon('flame')}</div><h3>Aucune tendance pour le moment</h3><p>Publiez avec des #hashtags pour lancer les tendances !</p><a class="btn btn-primary" href="/feed">${icon('plus')} Publier</a></div>`;
      } else if (tab === 'creators') {
        const [lb, sg] = await Promise.all([social('leaderboard?period=all'), social('suggestions')]);
        const lbList = lb.leaderboard || [], sgList = sg.users || [];
        body.innerHTML = `
          <div class="section-title">${icon('crown')} Top créateurs</div>
          <div class="creator-grid">${lbList.slice(0, 12).map(u => `<div class="creator-card card">
            <span class="lb-rank">#${u.rank}</span>
            <a href="/u/${esc(u.id)}">${av(u, 'avatar lg')}</a>
            <a href="/u/${esc(u.id)}"><b>${esc(u.display_name)}</b></a>
            <div class="cc-pills">${u.role === 'admin' ? '<span class="pill admin">Admin</span>' : ''}${u.verified ? `<span class="pill success">${icon('shieldCheck')} Vérifié</span>` : ''}${u.title ? `<span class="pill">${esc(u.title)}</span>` : ''}</div>
            <span class="cc-sub">Niveau ${u.level} · ${u.xp} XP</span>
            <div class="cc-badges">${(u.badges || []).slice(0, 3).map(b => `<span class="pill">${icon(b.icon || 'star')} ${esc(b.label)}</span>`).join('')}</div>
            <div class="cc-actions"><a class="btn btn-ghost btn-sm" href="/u/${esc(u.id)}">${icon('user')} Profil</a>${u.id !== ME.id ? `<button class="icon-btn sm" data-dm="${esc(u.id)}" title="Message privé">${icon('message')}</button>` : ''}</div>
          </div>`).join('') || '<div class="empty-state"><p>Aucun créateur pour le moment.</p></div>'}</div>
          <div class="section-title">${icon('userPlus')} Suggestions pour vous</div>
          <div class="card user-list">${sgList.length ? sgList.map(u => userRow({ ...u, following: false }, { msg: true })).join('') : '<div class="empty-state"><p>Vous suivez déjà tout le monde !</p></div>'}</div>`;
        bindUserRows(body);
      } else if (tab === 'communities') {
        const r = await social('communities');
        const cs = r.communities || [];
        body.innerHTML = `<div class="section-title">${icon('users')} Communautés</div>
          <div class="comm-grid">${cs.map(c => `<div class="comm-card card">
            <div class="comm-card-head"><span class="comm-ic">${esc(c.icon || '🌐')}</span><div><b>${esc(c.name)}</b><span>${c.visibility === 'private' ? 'Privée' : 'Publique'} · ${c.member_count || 0} membre${(c.member_count || 0) > 1 ? 's' : ''}</span></div></div>
            <p>${esc(c.description || 'Aucune description.')}</p>
            <div class="comm-card-foot">
              ${c.banned ? `<span class="pill danger">${icon('shield')} Vous êtes banni</span>` : c.joined ? `<a class="btn btn-primary btn-sm" href="/chat">${icon('message')} Ouvrir le chat</a>` : c.visibility === 'public' ? `<button class="btn btn-primary btn-sm" data-join="${esc(c.id)}">${icon('plus')} Rejoindre</button>` : `<span class="pill">${icon('lock')} Sur invitation</span>`}
              ${c.can_manage ? `<a class="btn btn-ghost btn-sm" href="/chat">${icon('settings')} Gérer</a>` : ''}
            </div>
          </div>`).join('') || `<div class="empty-state"><div class="big">${icon('users')}</div><h3>Aucune communauté</h3><p>Créez la première communauté depuis le chat.</p><a class="btn btn-primary" href="/chat">${icon('message')} Aller au chat</a></div>`}</div>`;
        $$('[data-join]', body).forEach(b => b.onclick = async () => {
          try { await social('communities/' + b.dataset.join + '/join', { method: 'POST', body: '{}' }); toast('Communauté rejointe'); renderExploreTab('communities'); } catch (e) { fail(e); }
        });
      } else if (tab === 'events') {
        const r = await social('events');
        const evs = r.events || [];
        body.innerHTML = `<div class="section-title">${icon('clock')} Événements à venir <span class="spacer"></span><button class="btn btn-ghost btn-sm" id="evGoCal">${icon('calendar')} Calendrier complet</button><button class="btn btn-primary btn-sm" id="evCreate2">${icon('plus')} Créer un événement</button></div>
          <div class="ev-grid">${evs.map(e => {
            const d = new Date(e.starts_at);
            return `<div class="ev-card card" data-evopen="${esc(e.id)}"><div class="ev-date big"><b>${isNaN(d) ? '?' : d.getDate()}</b><span>${isNaN(d) ? '' : d.toLocaleDateString('fr-FR', { month: 'short' })}</span></div>
              <div class="ev-meta"><b>${esc(e.title)}</b><small>${esc(prettyDate(e.starts_at))}${e.ends_at ? ' → ' + esc(new Date(e.ends_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })) : ''}${e.community_name ? ' · ' + esc(e.community_name) : ''}${e.location ? ' · ' + esc(e.location) : ''}</small><p>${esc(e.description || '')}</p>
              <div class="ev-card-foot"><span class="pill">${icon('users')} ${e.rsvp_count || 0} participant${(e.rsvp_count || 0) > 1 ? 's' : ''}</span>${e.my_rsvp ? `<span class="pill success">${e.my_rsvp === 'going' ? 'Je participe' : 'Intéressé'}</span>` : ''}</div></div>
              ${e.can_manage ? `<button class="icon-btn sm danger" data-evdel="${esc(e.id)}" title="Supprimer">${icon('trash')}</button>` : ''}</div>`;
          }).join('') || `<div class="empty-state"><div class="big">${icon('clock')}</div><h3>Aucun événement à venir</h3><p>Organisez le prochain rendez-vous de votre communauté.</p></div>`}</div>`;
        $('#evCreate2') && ($('#evCreate2').onclick = () => openCreateEventModal());
        $('#evGoCal') && ($('#evGoCal').onclick = () => { location.href = '/calendar'; });
        $$('[data-evopen]', body).forEach(c => c.onclick = e => { if (!e.target.closest('[data-evdel]')) openEventModal(c.dataset.evopen); });
        $$('[data-evdel]', body).forEach(b => b.onclick = async () => {
          if (!confirm('Supprimer cet événement ?')) return;
          try { await social('events/' + b.dataset.evdel, { method: 'DELETE' }); toast('Événement supprimé'); renderExploreTab('events'); } catch (e) { fail(e); }
        });
      }
    } catch (e) { body.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Erreur de chargement</h3><p>${esc(e.message)}</p><button class="btn btn-primary" onclick="location.reload()">Réessayer</button></div>`; }
  }

  /* ============================================================
     CALENDRIER
     ============================================================ */
  const EV_MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const EV_DAYS = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
  const evDayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  async function renderCalendarPage() {
    const c = $('#content');
    S.calDate = new Date(); S.calDate.setDate(1);
    c.innerHTML = `
      <div class="page-head">
        <div><h1>Calendrier</h1><p>Événements des communautés : participants, lieux et réponses en un coup d'œil.</p></div>
        <div class="page-head-actions"><button class="btn btn-ghost btn-sm" id="calGoExplore">${icon('clock')} Événements Explorer</button><button class="btn btn-primary" id="calCreate">${icon('plus')} Créer un événement</button></div>
      </div>
      <div class="cal-layout">
        <div class="cal-main card">
          <div class="cal-toolbar">
            <div class="cal-nav"><button class="icon-btn" id="calPrev" title="Mois précédent">${icon('arrowLeft')}</button><button class="btn btn-ghost btn-sm" id="calToday">Aujourd'hui</button><button class="icon-btn" id="calNext" title="Mois suivant">${icon('arrowRight')}</button></div>
            <h2 class="cal-title" id="calTitle"></h2>
            <div class="cal-filters">
              <label class="check-inline"><input type="checkbox" id="calMine"/> Mes événements</label>
              <select class="input input-sm" id="calComm"><option value="">Toutes les communautés</option></select>
            </div>
          </div>
          <div class="cal-grid" id="calGrid"></div>
          <div class="cal-legend"><span class="cal-dot going"></span> Je participe <span class="cal-dot interested"></span> Intéressé(e) <span class="cal-dot mine"></span> Mes événements</div>
        </div>
        <aside class="cal-side">
          <div class="card cal-upcoming-head"><h2>${icon('clock')} À venir</h2><div id="calUpcoming" class="cal-upcoming"><div class="chat-loading">${icon('refresh')} Chargement…</div></div></div>
        </aside>
      </div>`;
    $('#calCreate').onclick = () => openCreateEventModal();
    $('#calGoExplore').onclick = () => { location.href = '/explore?tab=events'; };
    $('#calPrev').onclick = () => { S.calDate.setMonth(S.calDate.getMonth() - 1); loadCalendar(); };
    $('#calNext').onclick = () => { S.calDate.setMonth(S.calDate.getMonth() + 1); loadCalendar(); };
    $('#calToday').onclick = () => { S.calDate = new Date(); S.calDate.setDate(1); loadCalendar(); };
    $('#calMine').onchange = () => loadCalendar();
    $('#calComm').onchange = () => { S.calCommunity = $('#calComm').value; renderCalendarBody(); };
    try {
      const comms = (await social('communities')).communities || [];
      const sel = $('#calComm');
      if (sel) sel.innerHTML = `<option value="">Toutes les communautés</option>` + comms.map(x => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('');
    } catch { }
    await loadCalendar();
  }

  async function loadCalendar() {
    const grid = $('#calGrid'); if (!grid) return;
    try {
      const r = await social('events');
      S.calEvents = r.events || [];
      renderCalendarBody();
    } catch (e) {
      grid.innerHTML = `<div class="empty-state small"><p>${esc(e.message)}</p><button class="btn btn-primary btn-sm" onclick="location.reload()">Réessayer</button></div>`;
    }
  }

  function renderCalendarBody() {
    const grid = $('#calGrid'); if (!grid) return;
    const mineOnly = !!$('#calMine')?.checked;
    const all = (S.calEvents || []).filter(e => (!S.calCommunity || e.community_id === S.calCommunity) && (!mineOnly || e.can_manage || e.my_rsvp));
    const d = S.calDate || new Date();
    const y = d.getFullYear(), mo = d.getMonth();
    const title = $('#calTitle'); if (title) title.textContent = `${EV_MONTHS[mo]} ${y}`;
    const first = new Date(y, mo, 1);
    let offset = first.getDay() - 1; if (offset < 0) offset = 6; // Monday start
    const startDate = new Date(y, mo, 1 - offset);
    const todayKey = evDayKey(new Date());
    const cells = [];
    for (let i = 0; i < 42; i++) {
      const day = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i);
      const key = evDayKey(day);
      const inMonth = day.getMonth() === mo;
      const dayEvents = all.filter(e => evDayKey(new Date(e.starts_at)) === key).sort((a, b) => String(a.starts_at).localeCompare(String(b.starts_at)));
      const maxShow = 3;
      cells.push(`<div class="cal-cell ${inMonth ? '' : 'out'} ${key === todayKey ? 'today' : ''}" data-day="${key}">
        <div class="cal-cell-head"><span class="cal-daynum">${day.getDate()}</span>${dayEvents.length ? `<span class="cal-count">${dayEvents.length}</span>` : ''}</div>
        <div class="cal-events">${dayEvents.slice(0, maxShow).map(e => {
          const t = new Date(e.starts_at);
          const cls = [e.my_rsvp === 'going' ? 'going' : e.my_rsvp === 'interested' ? 'interested' : '', e.can_manage ? 'mine' : ''].filter(Boolean).join(' ');
          return `<button class="cal-ev ${cls}" data-ev="${esc(e.id)}" title="${esc(e.title)} — ${esc(prettyDate(e.starts_at))}"><span class="cal-ev-time">${isNaN(t) ? '' : t.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span><span class="cal-ev-title">${esc(e.title)}</span></button>`;
        }).join('')}${dayEvents.length > maxShow ? `<button class="cal-more" data-day-more="${key}">+${dayEvents.length - maxShow} autre${dayEvents.length - maxShow > 1 ? 's' : ''}</button>` : ''}</div>
      </div>`);
    }
    grid.innerHTML = `<div class="cal-dow-row">${EV_DAYS.map(x => `<div class="cal-dow">${x}</div>`).join('')}</div><div class="cal-weeks">${cells.join('')}</div>`;
    $$('[data-ev]', grid).forEach(b => b.onclick = e => { e.stopPropagation(); openEventModal(b.dataset.ev); });
    $$('[data-day-more]', grid).forEach(b => b.onclick = e => { e.stopPropagation(); const key = b.dataset.dayMore; const list = all.filter(e => evDayKey(new Date(e.starts_at)) === key); openDayModal(key, list); });
    $$('.cal-cell', grid).forEach(c => c.ondblclick = () => { const day = new Date(c.dataset.day + 'T12:00:00'); S.calDate = new Date(day.getFullYear(), day.getMonth(), 1); });
    const upcoming = all.filter(e => new Date(e.ends_at || e.starts_at).getTime() >= Date.now() - 3600000).sort((a, b) => String(a.starts_at).localeCompare(String(b.starts_at))).slice(0, 8);
    const up = $('#calUpcoming');
    if (up) up.innerHTML = upcoming.length ? upcoming.map(e => {
      const dt = new Date(e.starts_at);
      return `<button class="cal-up-row" data-ev="${esc(e.id)}"><span class="ev-date"><b>${isNaN(dt) ? '?' : dt.getDate()}</b><span>${isNaN(dt) ? '' : dt.toLocaleDateString('fr-FR', { month: 'short' })}</span></span><span class="cal-up-meta"><b>${esc(e.title)}</b><small>${esc(prettyDate(e.starts_at))}${e.location ? ' · ' + esc(e.location) : ''}</small><small>${e.rsvp_count || 0} participant${(e.rsvp_count || 0) > 1 ? 's' : ''}${e.my_rsvp ? ' · ' + (e.my_rsvp === 'going' ? 'vous participez' : 'intéressé(e)') : ''}</small></span></button>`;
    }).join('') : '<small class="muted">Aucun événement à venir pour ce filtre.</small>';
    if (up) $$('[data-ev]', up).forEach(b => b.onclick = () => openEventModal(b.dataset.ev));
  }

  function openDayModal(key, list) {
    const dt = new Date(key + 'T12:00:00');
    const m = D.openModal(`<div class="modal-head"><h3>${dt.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <div class="cal-day-list">${list.map(e => `<div class="cal-day-row"><div><b>${esc(e.title)}</b><small>${new Date(e.starts_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}${e.location ? ' · ' + esc(e.location) : ''} · ${e.rsvp_count || 0} participant(s)</small></div><button class="btn btn-ghost btn-sm" data-ev="${esc(e.id)}">Ouvrir</button></div>`).join('')}</div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Fermer</button></div>`);
    $$('[data-ev]', m.root).forEach(b => b.onclick = () => { m.close(); openEventModal(b.dataset.ev); });
  }

  async function openEventModal(id) {
    const m = D.openModal(`<div class="modal-head"><h3 id="evModalTitle">Événement</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div><div id="evModalBody" class="ev-modal-body"><div class="chat-loading">${icon('refresh')} Chargement…</div></div><div class="modal-actions" id="evModalActions"><button class="btn btn-ghost" data-close-modal>Fermer</button></div>`);
    const load = async () => {
      const body = $('#evModalBody', m.root); if (!body) return;
      try {
        const r = await social('events/' + id); const e = r.event;
        const start = new Date(e.starts_at), end = e.ends_at ? new Date(e.ends_at) : null;
        const fmt = d => isNaN(d) ? '—' : d.toLocaleString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        $('#evModalTitle', m.root).textContent = e.title;
        body.innerHTML = `<div class="ev-detail-meta">
            <span class="pill">${icon('calendar')} ${esc(fmt(start))}${end && !isNaN(end) ? ' → ' + esc(end.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })) : ''}</span>
            ${e.location ? `<span class="pill">${icon('pin')} ${esc(e.location)}</span>` : ''}
            ${e.community_name ? `<span class="pill">${icon('users')} ${esc(e.community_name)}</span>` : ''}
            ${e.my_rsvp ? `<span class="pill success">${e.my_rsvp === 'going' ? 'Je participe' : 'Intéressé(e)'}</span>` : ''}
          </div>
          ${e.description ? `<p class="ev-detail-desc">${esc(e.description)}</p>` : ''}
          <div class="ev-rsvp-row">
            <button class="btn ${e.my_rsvp === 'going' ? 'btn-primary' : 'btn-ghost'} btn-sm" data-rsvp="going">${icon('checkCircle')} Je participe (${e.going_count || 0})</button>
            <button class="btn ${e.my_rsvp === 'interested' ? 'btn-primary' : 'btn-ghost'} btn-sm" data-rsvp="interested">${icon('star')} Intéressé(e) (${e.interested_count || 0})</button>
            ${e.my_rsvp ? `<button class="btn btn-ghost btn-sm" data-rsvp="none">${icon('x')} Retirer ma réponse</button>` : ''}
          </div>
          <div class="ev-attendees"><b>${icon('users')} Participants (${(r.attendees || []).length})</b>
            ${(r.attendees || []).length ? `<div class="ev-att-list">${r.attendees.map(a => `<a class="ev-att" href="/u/${esc(a.user_id)}"><span class="avatar sm">${esc(initials(a.display_name))}</span><span>${esc(a.display_name)}</span>${a.status === 'interested' ? '<small class="muted">intéressé(e)</small>' : ''}</a>`).join('')}</div>` : '<small class="muted">Personne pour le moment.</small>'}
          </div>`;
        $$('[data-rsvp]', body).forEach(b => b.onclick = async () => {
          try {
            const rr = await social('events/' + id + '/rsvp', { method: 'POST', body: JSON.stringify({ status: b.dataset.rsvp }) });
            const cur = (S.calEvents || []).find(x => x.id === id); if (cur) Object.assign(cur, rr.event);
            BOOT.events = (BOOT.events || []).map(x => x.id === id ? rr.event : x);
            toast(b.dataset.rsvp === 'going' ? 'Inscription confirmée ✓' : b.dataset.rsvp === 'interested' ? 'Marqué comme intéressé(e)' : 'Réponse retirée');
            load();
            if (S.page === 'calendar') renderCalendarBody();
            if ($('#exploreBody') && S.tab === 'events') renderExploreTab('events');
          } catch (err) { fail(err); }
        });
        const actions = $('#evModalActions', m.root);
        if (actions && e.can_manage && !$('#evEditBtn', actions)) {
          actions.insertAdjacentHTML('afterbegin', `<button class="btn btn-ghost danger" id="evDelBtn">${icon('trash')} Supprimer</button><button class="btn btn-ghost" id="evEditBtn">${icon('edit')} Modifier</button>`);
          $('#evEditBtn', actions).onclick = () => { m.close(); openCreateEventModal(e); };
          $('#evDelBtn', actions).onclick = async () => {
            if (!confirm('Supprimer cet événement ?')) return;
            try {
              await social('events/' + id, { method: 'DELETE' });
              S.calEvents = (S.calEvents || []).filter(x => x.id !== id);
              BOOT.events = (BOOT.events || []).filter(x => x.id !== id);
              m.close(); toast('Événement supprimé');
              if (S.page === 'calendar') renderCalendarBody();
              if ($('#exploreBody') && S.tab === 'events') renderExploreTab('events');
            } catch (err) { fail(err); }
          };
        }
      } catch (err) { body.innerHTML = `<div class="empty-state small"><p>${esc(err.message)}</p></div>`; }
    };
    await load();
  }

  /* ============================================================
     RECHERCHE GLOBALE
     ============================================================ */
  const SEARCH_TABS = [['all', 'Tout'], ['users', 'Membres'], ['creators', 'Créateurs'], ['posts', 'Publications'], ['communities', 'Communautés'], ['channels', 'Salons'], ['messages', 'Messages'], ['hashtags', 'Hashtags']];
  let searchType = 'all';

  function renderSearchPage() {
    const c = $('#content');
    c.innerHTML = `
      <div class="page-head"><div><h1>Recherche globale</h1><p>Membres, publications, communautés, salons, messages et hashtags.</p></div></div>
      <form class="search-hero" id="searchForm">${icon('search')}<input class="input" id="searchInput" value="${esc(S.q)}" placeholder="Que recherchez-vous ? (ex. #LinkDrop, pseudo, mot-clé d'un message…)" autocomplete="off"/><button class="btn btn-primary" type="submit">Rechercher</button></form>
      <div class="hub-tabs" id="searchTabs">${SEARCH_TABS.map(([id, label]) => `<button class="hub-tab ${searchType === id ? 'active' : ''}" data-st="${id}">${label}</button>`).join('')}</div>
      <div id="searchResults"></div>`;
    $('#searchForm').onsubmit = e => { e.preventDefault(); S.q = $('#searchInput').value.trim(); if (S.q) { try { history.replaceState(null, '', '/search?q=' + encodeURIComponent(S.q)); } catch { } } runSearch(); };
    $$('#searchTabs [data-st]').forEach(b => b.onclick = () => { searchType = b.dataset.st; $$('#searchTabs [data-st]').forEach(x => x.classList.toggle('active', x === b)); runSearch(); });
    runSearch();
  }

  async function runSearch() {
    const box = $('#searchResults'); if (!box) return;
    if (!S.q) { box.innerHTML = `<div class="empty-state"><div class="big">${icon('search')}</div><h3>Lancez une recherche</h3><p>Tapez un mot-clé, un pseudo ou un #hashtag pour explorer tout LinkDrop.</p></div>`; return; }
    box.innerHTML = `<div class="chat-loading">${icon('refresh')} Recherche en cours…</div>`;
    try {
      const r = await social('search?q=' + encodeURIComponent(S.q) + '&type=' + encodeURIComponent(searchType));
      const users = r.users || [], posts = r.posts || [], comms = r.communities || [], channels = r.channels || [], msgs = r.messages || [], tags = r.hashtags || [], creators = r.creators || [];
      let html = '';
      const show = t => searchType === 'all' || searchType === t;
      if (show('users') || show('creators')) {
        const list = searchType === 'creators' ? (creators.length ? creators : users.slice().sort((a, b) => (b.counts?.followers || 0) - (a.counts?.followers || 0))) : users;
        if (list.length) html += `<div class="section-title">${icon('users')} ${searchType === 'creators' ? 'Créateurs' : 'Membres'} <span class="count-badge">${list.length}</span></div><div class="card user-list" id="searchUsers">${list.map(u => userRow(u, { msg: true })).join('')}</div>`;
      }
      if (show('communities') && comms.length) {
        html += `<div class="section-title">${icon('users')} Communautés <span class="count-badge">${comms.length}</span></div><div class="comm-grid" id="searchComms">${comms.map(c => `<div class="comm-card card"><div class="comm-card-head"><span class="comm-ic">${esc(c.icon || '🌐')}</span><div><b>${esc(c.name)}</b><span>${c.visibility === 'private' ? 'Privée' : 'Publique'} · ${c.member_count || 0} membres</span></div></div><p>${esc(c.description || '')}</p><div class="comm-card-foot">${c.joined ? `<a class="btn btn-primary btn-sm" href="/chat">${icon('message')} Ouvrir le chat</a>` : c.visibility === 'public' ? `<button class="btn btn-primary btn-sm" data-sjoin="${esc(c.id)}">${icon('plus')} Rejoindre</button>` : `<span class="pill">${icon('lock')} Sur invitation</span>`}</div></div>`).join('')}</div>`;
      }
      if (show('channels') && channels.length) {
        html += `<div class="section-title">${icon('message')} Salons <span class="count-badge">${channels.length}</span></div><div class="card result-list" id="searchChannels">${channels.map(c => `<a class="result-row" href="/chat?channel=${encodeURIComponent(c.id)}"><span class="rr-ic">${c.visibility === 'private' ? icon('lock') : '#'}</span><div class="rr-meta"><b>#${esc(c.name)} <span class="pill">${esc(c.community_name || '')}</span></b><small>${esc(c.description || `${c.member_count || 0} membres`)}</small></div>${icon('arrowRight')}</a>`).join('')}</div>`;
      }
      if (show('hashtags') && tags.length) {
        html += `<div class="section-title">${icon('flame')} Hashtags <span class="count-badge">${tags.length}</span></div><div class="tag-cloud" id="searchTags">${tags.map(h => `<a class="tag-chip" href="/feed?hashtag=${encodeURIComponent(h.tag.slice(1))}"><b>${esc(h.tag)}</b><span>${h.count}</span></a>`).join('')}</div>`;
      }
      if (show('messages') && msgs.length) {
        html += `<div class="section-title">${icon('message')} Messages <span class="count-badge">${msgs.length}</span></div><div class="card result-list" id="searchMsgs">${msgs.map(m => `<a class="result-row" href="${esc(m.href || '/chat')}"><span class="rr-ic">${av(m.author, 'avatar sm')}</span><div class="rr-meta"><b>${esc(m.author?.display_name || 'Membre')} <span class="pill">${esc(m.context || '')}</span></b><small>${esc((m.text || '').slice(0, 180))} · ${timeAgo(m.created_at)}</small></div>${icon('arrowRight')}</a>`).join('')}</div>`;
      }
      if (show('posts')) {
        S.posts = posts;
        html += `<div class="section-title">${icon('layers')} Publications <span class="count-badge">${posts.length}</span></div><div class="post-list" id="postList" data-postlist></div>`;
      }
      const total = users.length + posts.length + comms.length + channels.length + msgs.length + tags.length;
      if (!total) box.innerHTML = `<div class="empty-state"><div class="big">${icon('search')}</div><h3>Aucun résultat pour « ${esc(S.q)} »</h3><p>Essayez avec un autre mot-clé, un pseudo ou un #hashtag.</p></div>`;
      else {
        box.innerHTML = `<div class="search-summary">${total} résultat${total > 1 ? 's' : ''} pour « <b>${esc(S.q)}</b> »</div>` + html;
        bindUserRows($('#searchUsers', box)); bindUserRows(box);
        $$('[data-sjoin]', box).forEach(b => b.onclick = async () => {
          try { await social('communities/' + b.dataset.sjoin + '/join', { method: 'POST', body: '{}' }); toast('Communauté rejointe'); runSearch(); } catch (e) { fail(e); }
        });
        if ($('#postList', box)) {
          mountPosts($('#postList', box));
          if (searchType === 'posts' && !posts.length) $('#postList', box).innerHTML = `<div class="empty-state"><div class="big">${icon('layers')}</div><h3>Aucune publication trouvée</h3><p>Essayez un autre mot-clé.</p></div>`;
        }
      }
    } catch (e) {
      box.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Erreur de recherche</h3><p>${esc(e.message)}</p><button class="btn btn-primary" id="searchRetry">${icon('refresh')} Réessayer</button></div>`;
      const rb = $('#searchRetry', box); if (rb) rb.onclick = () => runSearch();
    }
  }

  /* ============================================================
     CREATOR STUDIO
     ============================================================ */
  const CREATOR_TABS = [['all', 'Toutes'], ['published', 'Publiées'], ['scheduled', 'Programmées'], ['draft', 'Brouillons']];

  async function renderCreatorPage() {
    const c = $('#content');
    c.innerHTML = `
      <div class="page-head">
        <div><h1>Creator Studio</h1><p>Gérez vos brouillons, programmations, statistiques, médias et générez du contenu avec l'IA.</p></div>
        <div class="page-head-actions"><a class="btn btn-ghost btn-sm" href="/collections">${icon('bookmark')} Collections</a><a class="btn btn-ghost btn-sm" href="/media">${icon('image')} Media Manager</a><a class="btn btn-primary btn-sm" href="/feed">${icon('plus')} Nouvelle publication</a></div>
      </div>
      <div id="creatorBody"><div class="chat-loading">${icon('refresh')} Chargement du studio…</div></div>`;
    await loadCreator();
  }

  async function loadCreator() {
    const body = $('#creatorBody'); if (!body) return;
    try {
      const [r, cr] = await Promise.all([social('posts?mine=1&limit=80'), social('collections').catch(() => ({ collections: [] }))]);
      S.myPosts = r.posts || []; S.collections = cr.collections || []; renderCreatorBody();
    }
    catch (e) { body.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Impossible de charger le studio</h3><p>${esc(e.message)}</p><button class="btn btn-primary" onclick="location.reload()">Réessayer</button></div>`; }
  }

  function renderCreatorBody() {
    const body = $('#creatorBody'); if (!body) return;
    const posts = S.myPosts;
    const st = key => posts.filter(p => p.status === key);
    const sums = { views: 0, likes: 0, comments: 0, reposts: 0 };
    posts.forEach(p => { sums.views += p.view_count || 0; sums.likes += p.likes || 0; sums.comments += p.comments || 0; sums.reposts += p.reposts || 0; });
    const top = posts.filter(p => p.status === 'published').slice().sort((a, b) => (b.likes * 3 + b.comments * 2 + b.view_count) - (a.likes * 3 + a.comments * 2 + a.view_count)).slice(0, 3);
    const list = posts.filter(p => S.creatorTab === 'all' || p.status === S.creatorTab);
    const mediaPosts = posts.filter(p => p.media && p.media.url);
    body.innerHTML = `
      <div class="stat-grid creator-stats">
        <div class="card stat"><span>Publications</span><b>${st('published').length}</b><small>${st('scheduled').length} programmée(s) · ${st('draft').length} brouillon(s)</small></div>
        <div class="card stat"><span>Vues totales</span><b>${D.fmtNum(sums.views)}</b><small>toutes publications</small></div>
        <div class="card stat"><span>J'aime</span><b>${D.fmtNum(sums.likes)}</b><small>reçus</small></div>
        <div class="card stat"><span>Commentaires</span><b>${D.fmtNum(sums.comments)}</b><small>reçus</small></div>
        <div class="card stat"><span>Repartages</span><b>${D.fmtNum(sums.reposts)}</b><small>reçus</small></div>
      </div>
      <div class="creator-layout">
        <div class="creator-main">
          <div class="hub-tabs" id="creatorTabs">${CREATOR_TABS.map(([id, label]) => `<button class="hub-tab ${S.creatorTab === id ? 'active' : ''}" data-ctab="${id}">${label} <span class="count-badge">${id === 'all' ? posts.length : st(id).length}</span></button>`).join('')}</div>
          <div id="creatorList" class="creator-list"></div>
          ${top.length ? `<div class="section-title">${icon('trendingUp')} Meilleures publications</div><div class="top-posts">${top.map(p => `<a class="top-post card" href="/feed?post=${esc(p.id)}"><p>${esc((p.text || 'Média').slice(0, 110))}</p><div class="tp-metrics"><span>${icon('eye')} ${p.view_count || 0}</span><span>${icon('heart')} ${p.likes || 0}</span><span>${icon('message')} ${p.comments || 0}</span></div></a>`).join('')}</div>` : ''}
          <div class="section-title">${icon('bookmark')} Mes collections de publications <button class="btn btn-ghost btn-sm" id="crNewCollection">${icon('plus')} Nouvelle collection</button></div>
          <div class="coll-grid" id="crCollections"></div>
          <div class="section-title">${icon('image')} Médias</div>
          <div class="card media-box">
            <div class="media-upload-row">
              <input type="file" id="crFile" accept="image/*,video/*" hidden/>
              <button class="btn btn-primary btn-sm" id="crPick">${icon('upload')} Téléverser un média</button>
              <small class="muted">Images et vidéos jusqu'à 60 Mo. Vos médias publiés restent accessibles via leur URL.</small>
            </div>
            <div id="crUploads" class="cr-uploads"></div>
            ${mediaPosts.length ? `<div class="cr-media-grid">${mediaPosts.map(p => `<div class="cr-media-item">${p.media.type === 'video' ? `<video src="${esc(p.media.url)}" muted preload="metadata"></video>` : `<img src="${esc(p.media.url)}" alt="" loading="lazy"/>`}<div class="cr-media-meta"><span>${p.status === 'published' ? 'Publié' : p.status === 'scheduled' ? 'Programmé' : 'Brouillon'}</span><button class="icon-btn sm" data-cact="copy-media" data-url="${esc(p.media.url)}" title="Copier l'URL">${icon('link')}</button></div></div>`).join('')}</div>` : '<small class="muted">Aucun média publié pour le moment.</small>'}
          </div>
        </div>
        <aside class="creator-aside">
          <div class="card ai-box">
            <h3 class="aside-title">${icon('sparkles')} Assistant IA de rédaction</h3>
            <label class="field"><span>Tâche</span><select class="input" id="aiTask">
              <option value="suggest_post">Idée de publication</option>
              <option value="rewrite">Améliorer / reformuler un texte</option>
              <option value="describe">Rédiger une description</option>
              <option value="community">Conseils pour ma communauté</option>
            </select></label>
            <label class="field"><span>Votre sujet ou texte</span><textarea class="input" id="aiText" rows="4" maxlength="2000" placeholder="Ex. les bienfaits du tri sélectif, une astuce de productivité…"></textarea></label>
            <button class="btn btn-primary btn-block" id="aiGo">${icon('sparkles')} Générer</button>
            <div id="aiOut"></div>
          </div>
          <div class="card creator-links">
            <h3 class="aside-title">${icon('chart')} Raccourcis</h3>
            <a class="btn btn-ghost btn-block" href="/collections">${icon('bookmark')} Mes collections</a>
            <a class="btn btn-ghost btn-block" href="/u/${esc(ME.id)}">${icon('user')} Voir mon profil public</a>
            <a class="btn btn-ghost btn-block" href="/feed">${icon('layers')} Ouvrir le fil</a>
            <a class="btn btn-ghost btn-block" href="/settings">${icon('settings')} Paramètres du compte</a>
          </div>
        </aside>
      </div>`;
    const listEl = $('#creatorList');
    listEl.innerHTML = list.length ? list.map(p => {
      const statusPill = p.status === 'published' ? `<span class="pill success">${icon('check')} Publiée</span>` : p.status === 'scheduled' ? `<span class="pill">${icon('clock')} Programmé · ${esc(prettyDate(p.scheduled_at))}</span>` : `<span class="pill">${icon('edit')} Brouillon</span>`;
      return `<div class="cr-row card" data-pid="${esc(p.id)}">
        <div class="cr-row-head">${statusPill}${p.pinned ? `<span class="pill">${icon('bookmark')} Épinglé</span>` : ''}<span class="muted small">${p.status === 'published' ? timeAgo(p.created_at) : 'Créé ' + timeAgo(p.created_at)}${p.scheduled_at && p.status === 'scheduled' ? ' · ' + esc(prettyDate(p.scheduled_at)) : ''}</span></div>
        <p class="cr-text">${p.text ? linkify(p.text) : '<i class="muted">Média sans texte</i>'}</p>
        ${p.media ? `<div class="cr-thumb">${p.media.type === 'video' ? `<video src="${esc(p.media.url)}" muted preload="metadata"></video>` : `<img src="${esc(p.media.url)}" alt="" loading="lazy"/>`}</div>` : ''}
        <div class="cr-row-foot">
          <div class="cr-metrics"><span>${icon('eye')} ${p.view_count || 0}</span><span>${icon('heart')} ${p.likes || 0}</span><span>${icon('message')} ${p.comments || 0}</span><span>${icon('refresh')} ${p.reposts || 0}</span></div>
          <div class="cr-actions">
            ${p.status !== 'published' ? `<button class="btn btn-ghost btn-sm" data-cact="publish" data-pid="${esc(p.id)}">${icon('send')} Publier</button>` : `<a class="btn btn-ghost btn-sm" href="/feed?post=${esc(p.id)}">${icon('external')} Voir</a>`}
            <button class="btn btn-ghost btn-sm" data-cact="collect" data-pid="${esc(p.id)}">${icon('bookmarkPlus')} Collection</button>
            <button class="btn btn-ghost btn-sm" data-cact="edit" data-pid="${esc(p.id)}">${icon('edit')} Modifier</button>
            <button class="icon-btn sm danger" data-cact="delete" data-pid="${esc(p.id)}" title="Supprimer">${icon('trash')}</button>
          </div>
        </div>
      </div>`;
    }).join('') : `<div class="empty-state"><div class="big">${icon('edit')}</div><h3>Aucune publication dans cet onglet</h3><p>Écrivez depuis le fil ou générez une idée avec l'assistant IA.</p><a class="btn btn-primary" href="/feed">${icon('plus')} Créer une publication</a></div>`;

    $$('#creatorTabs [data-ctab]').forEach(b => b.onclick = () => { S.creatorTab = b.dataset.ctab; renderCreatorBody(); });
    listEl.onclick = async e => {
      const btn = e.target.closest('[data-cact]'); if (!btn || !listEl.contains(btn)) return;
      const post = S.myPosts.find(x => x.id === (btn.dataset.pid || btn.closest('.cr-row')?.dataset.pid));
      if (!post) return;
      const act = btn.dataset.cact;
      if (act === 'edit') return openPostEditor(post);
      if (act === 'collect') return openAddToCollectionModal(post.id);
      if (act === 'publish') {
        try { await social('posts/' + post.id, { method: 'PATCH', body: JSON.stringify({ status: 'published', scheduled_at: null }) }); toast('Publication publiée 🎉'); loadCreator(); } catch (err) { fail(err); }
      } else if (act === 'delete') {
        if (!confirm('Supprimer définitivement cette publication ?')) return;
        try { await social('posts/' + post.id, { method: 'DELETE' }); S.myPosts = S.myPosts.filter(p => p.id !== post.id); toast('Publication supprimée'); renderCreatorBody(); } catch (err) { fail(err); }
      }
    };
    // upload média
    const file = $('#crFile'), pick = $('#crPick');
    pick.onclick = () => file.click();
    file.onchange = async () => {
      const f = file.files && file.files[0]; if (!f) return;
      if (f.size > 60 * 1024 * 1024) { toast('Média trop volumineux (60 Mo max)', 'err'); file.value = ''; return; }
      toast('Téléversement de ' + f.name + '…', 'info');
      try {
        const up = await D.uploadFile(f);
        const type = (f.type || '').startsWith('video/') ? 'video' : 'image';
        S.myUploads.unshift({ url: up.url, type, name: up.name || f.name, size: up.size || f.size });
        renderUploads();
        toast('Média téléversé');
      } catch (err) { fail(err); }
      finally { file.value = ''; }
    };
    renderUploads();
    renderCreatorCollections();
    const nc = $('#crNewCollection'); if (nc) nc.onclick = () => openCollectionForm(null);
    $$('[data-cact="copy-media"]').forEach(b => b.onclick = () => copyText(b.dataset.url, b.dataset.url.startsWith('http') ? '' : location.origin));
    // IA
    $('#aiGo').onclick = async () => {
      const task = $('#aiTask').value, text = $('#aiText').value.trim();
      const btn = $('#aiGo'); btn.disabled = true; const old = btn.innerHTML; btn.innerHTML = `${icon('refresh')} Génération…`;
      try {
        const r = await social('ai', { method: 'POST', body: JSON.stringify({ task, text }) });
        const out = $('#aiOut');
        out.innerHTML = `<div class="ai-result"><div class="ai-provider">${r.provider === 'api' ? icon('sparkles') + ' IA externe' : icon('bot') + ' Moteur local LinkDrop'}</div>
          <textarea class="input" id="aiResult" rows="7">${esc(r.reply || '')}</textarea>
          <div class="ai-actions"><button class="btn btn-primary btn-sm" id="aiPublish">${icon('send')} Publier</button><button class="btn btn-ghost btn-sm" id="aiCopy">${icon('copy')} Copier</button></div></div>`;
        $('#aiPublish').onclick = async () => {
          const t = $('#aiResult').value.trim(); if (!t) return;
          try { await social('posts', { method: 'POST', body: JSON.stringify({ text: t, status: 'published' }) }); toast('Publication publiée 🎉'); loadCreator(); } catch (err) { fail(err); }
        };
        $('#aiCopy').onclick = () => copyText($('#aiResult').value);
      } catch (err) { fail(err); }
      finally { btn.disabled = false; btn.innerHTML = old; }
    };
  }

  /* ---------------- Collections de publications (Creator Studio) ---------------- */
  function renderCreatorCollections() {
    const el = $('#crCollections'); if (!el) return;
    const cols = S.collections || [];
    el.innerHTML = cols.length ? cols.map(c => `<div class="coll-card card" data-cid="${esc(c.id)}">
      <div class="coll-head"><span class="coll-ic">${icon(c.visibility === 'public' ? 'globe' : 'lock')}</span><div><b>${esc(c.name)}</b><small>${c.visibility === 'public' ? 'Publique' : 'Privée'} · ${c.item_count || 0} publication${(c.item_count || 0) > 1 ? 's' : ''}</small></div></div>
      ${c.description ? `<p class="coll-desc">${esc(c.description)}</p>` : ''}
      <div class="coll-preview">${(c.preview || []).length ? (c.preview || []).map(p => `<div class="coll-prev-row">${icon(p.media_type === 'video' ? 'video' : p.media_type === 'image' ? 'image' : 'file')}<span>${esc(p.text || 'Média')}</span></div>`).join('') : '<small class="muted">Collection vide — ajoutez des publications depuis leur menu.</small>'}</div>
      <div class="coll-actions">
        <button class="btn btn-ghost btn-sm" data-coll-open="${esc(c.id)}">${icon('eye')} Ouvrir</button>
        <button class="btn btn-ghost btn-sm" data-coll-edit="${esc(c.id)}">${icon('edit')} Modifier</button>
        <button class="icon-btn sm danger" data-coll-del="${esc(c.id)}" title="Supprimer">${icon('trash')}</button>
      </div>
    </div>`).join('') : `<div class="empty-state small"><div class="big">${icon('bookmark')}</div><h3>Aucune collection</h3><p>Regroupez vos meilleures publications en collections thématiques.</p><button class="btn btn-primary btn-sm" id="crNewCollection2">${icon('plus')} Créer une collection</button></div>`;
    const nc2 = $('#crNewCollection2', el); if (nc2) nc2.onclick = () => openCollectionForm(null);
    $$('[data-coll-open]', el).forEach(b => b.onclick = () => openCollectionModal(b.dataset.collOpen));
    $$('[data-coll-edit]', el).forEach(b => b.onclick = () => openCollectionForm(S.collections.find(c => c.id === b.dataset.collEdit)));
    $$('[data-coll-del]', el).forEach(b => b.onclick = async () => {
      if (!confirm('Supprimer cette collection ? Les publications ne seront pas supprimées.')) return;
      try { await social('collections/' + b.dataset.collDel, { method: 'DELETE' }); S.collections = S.collections.filter(c => c.id !== b.dataset.collDel); toast('Collection supprimée'); renderCreatorCollections(); } catch (e) { fail(e); }
    });
  }

  function openCollectionForm(col) {
    const m = D.openModal(`<div class="modal-head"><h3>${col ? 'Modifier la collection' : 'Nouvelle collection'}</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <label class="field"><span>Nom</span><input class="input" id="colName" maxlength="60" value="${esc(col?.name || '')}" placeholder="Ex. Meilleurs tutoriels"/></label>
      <label class="field"><span>Description</span><textarea class="input" id="colDesc" rows="2" maxlength="300">${esc(col?.description || '')}</textarea></label>
      <label class="field"><span>Visibilité</span><select class="input" id="colVis"><option value="private" ${col?.visibility !== 'public' ? 'selected' : ''}>Privée — visible par vous uniquement</option><option value="public" ${col?.visibility === 'public' ? 'selected' : ''}>Publique — visible sur votre profil</option></select></label>
      <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Annuler</button><button class="btn btn-primary" id="colSave">${icon('check')} Enregistrer</button></div>`);
    $('#colSave', m.root).onclick = async () => {
      const body = { name: $('#colName', m.root).value.trim(), description: $('#colDesc', m.root).value.trim(), visibility: $('#colVis', m.root).value };
      if (body.name.length < 2) return toast('Nom trop court (2 caractères minimum)', 'err');
      try {
        if (col) await social('collections/' + col.id, { method: 'PATCH', body: JSON.stringify(body) });
        else await social('collections', { method: 'POST', body: JSON.stringify(body) });
        const r = await social('collections'); S.collections = r.collections || [];
        m.close(); toast(col ? 'Collection mise à jour' : 'Collection créée');
        if ($('#crCollections')) renderCreatorCollections();
      } catch (e) { fail(e); }
    };
  }

  async function openCollectionModal(id) {
    const m = D.openModal(`<div class="modal-head"><h3 id="collModalTitle">Collection</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div><div id="collectionModalBody" class="coll-modal-body"><div class="chat-loading">${icon('refresh')} Chargement…</div></div><div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Fermer</button></div>`);
    const load = async () => {
      const body = $('#collectionModalBody', m.root); if (!body) return;
      try {
        const r = await social('collections/' + id); const c = r.collection;
        $('#collModalTitle', m.root).textContent = c.name;
        body.innerHTML = `<div class="coll-modal-meta"><span class="pill">${c.visibility === 'public' ? icon('globe') + ' Publique' : icon('lock') + ' Privée'}</span> <span class="muted small">${c.item_count} publication${c.item_count > 1 ? 's' : ''}</span>${c.description ? `<p class="muted">${esc(c.description)}</p>` : ''}</div>
          <div class="coll-items">${(c.items || []).length ? c.items.map(p => `<div class="coll-item" data-post="${esc(p.id)}">
            <div class="coll-item-head"><b>${esc(p.author?.display_name || 'Moi')}</b><small>${timeAgo(p.created_at)}</small><span class="pill">${p.kind === 'question' ? 'Question' : p.status === 'draft' ? 'Brouillon' : p.status === 'scheduled' ? 'Programmé' : 'Publiée'}</span></div>
            <p>${esc((p.text || 'Média sans texte').slice(0, 240))}</p>
            ${p.repost ? `<small class="muted">Repartage de ${esc(p.repost.author?.display_name || 'Membre')}</small>` : ''}
            <div class="coll-item-actions"><a class="btn btn-ghost btn-sm" href="/feed?post=${esc(p.id)}">${icon('external')} Ouvrir</a><button class="btn btn-ghost btn-sm" data-coll-remove="${esc(p.id)}">${icon('x')} Retirer</button></div>
          </div>`).join('') : `<div class="empty-state small"><p>Cette collection est vide. Ajoutez des publications depuis leur menu « Ajouter à une collection » ou depuis l'onglet Toutes.</p></div>`}</div>`;
        $$('[data-coll-remove]', body).forEach(b => b.onclick = async () => {
          try {
            await social('collections/' + id + '/items', { method: 'DELETE', body: JSON.stringify({ post_id: b.dataset.collRemove }) });
            toast('Publication retirée de la collection');
            const rr = await social('collections'); S.collections = rr.collections || [];
            if ($('#crCollections')) renderCreatorCollections();
            load();
          } catch (e) { fail(e); }
        });
      } catch (e) { body.innerHTML = `<div class="empty-state small"><p>${esc(e.message)}</p></div>`; }
    };
    load();
  }

  async function openAddToCollectionModal(postId) {
    let cols = [], inCols = new Set();
    try {
      const [r, pr] = await Promise.all([social('collections'), social('posts/' + postId).catch(() => ({ post: null }))]);
      cols = r.collections || []; if (pr.post) inCols = new Set(pr.post.collection_ids || []); else if (S.posts.find(p => p.id === postId)) inCols = new Set(S.posts.find(p => p.id === postId).collection_ids || []);
    } catch (e) { return fail(e); }
    const m = D.openModal(`<div class="modal-head"><h3>Ajouter à une collection</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <p class="muted small">Cochez les collections dans lesquelles ranger cette publication.</p>
      <div id="addColList" class="check-list coll-pick-list"></div>
      <div class="coll-new-row"><input class="input" id="addColName" maxlength="60" placeholder="Nouvelle collection…"/><button class="btn btn-primary btn-sm" id="addColCreate">${icon('plus')} Créer et ajouter</button></div>
      <div class="modal-actions"><button class="btn btn-primary" id="addColDone">${icon('check')} Terminé</button></div>`);
    const draw = () => {
      const el = $('#addColList', m.root); if (!el) return;
      el.innerHTML = cols.length ? cols.map(c => `<label class="check-row"><input type="checkbox" data-colid="${esc(c.id)}" ${inCols.has(c.id) ? 'checked' : ''}/><span>${esc(c.name)} <small class="muted">(${c.item_count || 0})</small></span></label>`).join('') : '<small class="muted">Aucune collection pour le moment — créez-en une ci-dessous.</small>';
      $$('input[data-colid]', el).forEach(cb => cb.onchange = async () => {
        const cid = cb.dataset.colid;
        try {
          if (cb.checked) { await social('collections/' + cid + '/items', { method: 'POST', body: JSON.stringify({ post_id: postId }) }); inCols.add(cid); toast('Ajouté à la collection'); }
          else { await social('collections/' + cid + '/items', { method: 'DELETE', body: JSON.stringify({ post_id: postId }) }); inCols.delete(cid); toast('Retiré de la collection'); }
          const c = cols.find(x => x.id === cid); if (c) c.item_count = Math.max(0, (c.item_count || 0) + (cb.checked ? 1 : -1));
        } catch (e) { cb.checked = !cb.checked; fail(e); }
      });
    };
    draw();
    $('#addColCreate', m.root).onclick = async () => {
      const inp = $('#addColName', m.root); const name = inp.value.trim(); if (name.length < 2) return toast('Nom trop court', 'err');
      try {
        const r = await social('collections', { method: 'POST', body: JSON.stringify({ name, visibility: 'private' }) });
        cols.unshift(r.collection);
        if (r.collection?.id) { await social('collections/' + r.collection.id + '/items', { method: 'POST', body: JSON.stringify({ post_id: postId }) }); inCols.add(r.collection.id); if (cols[0]) cols[0].item_count = 1; }
        inp.value = ''; toast('Collection créée et publication ajoutée'); draw();
      } catch (e) { fail(e); }
    };
    $('#addColDone', m.root).onclick = async () => {
      try { const r = await social('collections'); S.collections = r.collections || []; } catch { }
      const p = S.posts.find(x => x.id === postId); if (p) { p.collection_ids = Array.from(inCols); const pp = S.myPosts.find(x => x.id === postId); if (pp) pp.collection_ids = Array.from(inCols); }
      m.close(); if ($('#crCollections')) renderCreatorCollections();
    };
  }

  function renderUploads() {
    const el = $('#crUploads'); if (!el) return;
    el.innerHTML = S.myUploads.length ? S.myUploads.map((u, i) => `<div class="cr-upload-row">
      <div class="cr-upload-thumb">${u.type === 'video' ? `<video src="${esc(u.url)}" muted></video>` : `<img src="${esc(u.url)}" alt=""/>`}</div>
      <div class="cr-upload-meta"><b>${esc(u.name)}</b><small>${D.fmtBytes(u.size || 0)} · ${esc(u.url)}</small></div>
      <button class="icon-btn sm" data-copyu="${esc(u.url)}" title="Copier l'URL">${icon('copy')}</button>
      <button class="btn btn-primary btn-sm" data-pubu="${i}">${icon('send')} Publier</button>
    </div>`).join('') : `<small class="muted">Aucun média téléversé dans cette session.</small>`;
    $$('[data-copyu]', el).forEach(b => b.onclick = () => copyText(b.dataset.copyu, b.dataset.copyu.startsWith('http') ? '' : location.origin));
    $$('[data-pubu]', el).forEach(b => b.onclick = async () => {
      const u = S.myUploads[Number(b.dataset.pubu)]; if (!u) return;
      try { await social('posts', { method: 'POST', body: JSON.stringify({ text: '', media_url: u.url, media_type: u.type, status: 'published' }) }); toast('Média publié 🎉'); S.myUploads.splice(Number(b.dataset.pubu), 1); loadCreator(); } catch (err) { fail(err); }
    });
  }

  async function copyText(text, base = '') {
    const full = base && !/^https?:/.test(text) ? base.replace(/\/$/, '') + text : text;
    try { await navigator.clipboard.writeText(full); toast('Copié dans le presse-papiers'); } catch { toast(full, 'info', 8000); }
  }

  function openPostEditor(post) {
    const dt = post.scheduled_at ? new Date(post.scheduled_at) : null;
    const pad = n => String(n).padStart(2, '0');
    const local = dt && !isNaN(dt) ? `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}T${pad(dt.getHours())}:${pad(dt.getMinutes())}` : '';
    const m = D.openModal(`<div class="modal-head"><h3>Modifier la publication</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <label class="field"><span>Texte</span><textarea class="input" id="peText" rows="5" maxlength="3000">${esc(post.text || '')}</textarea></label>
      <div class="field-row">
        <label class="field"><span>Statut</span><select class="input" id="peStatus">
          <option value="published" ${post.status === 'published' ? 'selected' : ''}>Publiée</option>
          <option value="scheduled" ${post.status === 'scheduled' ? 'selected' : ''}>Programmée</option>
          <option value="draft" ${post.status === 'draft' ? 'selected' : ''}>Brouillon</option>
        </select></label>
        <label class="field" id="peWhenWrap" style="display:${post.status === 'scheduled' ? '' : 'none'}"><span>Date de publication</span><input class="input" type="datetime-local" id="peWhen" value="${local}"/></label>
      </div>
      <label class="check-row"><input type="checkbox" id="pePinned" ${post.pinned ? 'checked' : ''}/><span>Épingler sur mon profil et dans le fil</span></label>
      ${post.media ? `<div class="field"><span>Média actuel</span><div class="cr-thumb">${post.media.type === 'video' ? `<video src="${esc(post.media.url)}" controls></video>` : `<img src="${esc(post.media.url)}" alt=""/>`}</div></div>` : ''}
      <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Annuler</button><button class="btn btn-primary" id="peSave">${icon('check')} Enregistrer</button></div>`);
    $('#peStatus', m.root).onchange = e => { $('#peWhenWrap', m.root).style.display = e.target.value === 'scheduled' ? '' : 'none'; };
    $('#peSave', m.root).onclick = async () => {
      const status = $('#peStatus', m.root).value, wh = $('#peWhen', m.root).value;
      const body = { text: $('#peText', m.root).value.trim(), status, pinned: $('#pePinned', m.root).checked };
      if (status === 'scheduled') {
        if (!wh) return toast('Choisissez une date de programmation', 'err');
        const d = new Date(wh); if (isNaN(d)) return toast('Date invalide', 'err');
        body.scheduled_at = d.toISOString();
      } else body.scheduled_at = null;
      if (!body.text && !post.media) return toast('Ajoutez un texte', 'err');
      try { await social('posts/' + post.id, { method: 'PATCH', body: JSON.stringify(body) }); m.close(); toast('Publication mise à jour'); loadCreator(); }
      catch (e) { fail(e); }
    };
  }

  /* ============================================================
     INVITATIONS /join/:code
     ============================================================ */
  async function renderJoinPage() {
    const c = $('#content');
    const raw = location.pathname.replace(/^\/join\/?/, '').replace(/\/+$/, '');
    const code = decodeURIComponent(raw || '');
    if (!code) {
      c.innerHTML = `<div class="join-wrap"><div class="card join-card"><div class="join-ic">${icon('link')}</div><h1>Rejoindre une communauté</h1><p>Saisissez un code d'invitation ou ouvrez directement un lien d'invitation.</p>
        <form id="joinForm" class="join-form"><input class="input" id="joinCode" placeholder="Code d'invitation" autocomplete="off"/><button class="btn btn-primary" type="submit">${icon('arrowRight')} Continuer</button></form>
        <a class="btn btn-ghost btn-sm" href="/chat">${icon('message')} Aller au chat</a></div></div>`;
      $('#joinForm').onsubmit = e => { e.preventDefault(); const v = $('#joinCode').value.trim(); if (v) location.href = '/join/' + encodeURIComponent(v); };
      return;
    }
    c.innerHTML = `<div class="join-wrap"><div class="chat-loading">${icon('refresh')} Vérification de l'invitation…</div></div>`;
    try {
      const r = await social('invites/' + encodeURIComponent(code));
      const com = r.invite.community;
      c.innerHTML = `<div class="join-wrap"><div class="card join-card">
        <div class="join-ic">${esc(com.icon || '🌐')}</div>
        <span class="pill">Invitation à rejoindre</span>
        <h1>${esc(com.name)}</h1>
        <p>${esc(com.description || 'Rejoignez cette communauté pour discuter dans ses salons.')}</p>
        <div class="join-meta"><span>${com.visibility === 'private' ? 'Communauté privée' : 'Communauté publique'}</span><span>${com.member_count || 0} membre${(com.member_count || 0) > 1 ? 's' : ''}</span></div>
        ${com.banned ? `<div class="alert-danger">${icon('shield')} Vous êtes banni de cette communauté.</div>` : ''}
        <button class="btn btn-primary btn-lg" id="joinNow" ${com.banned ? 'disabled' : ''}>${icon('users')} Rejoindre la communauté</button>
        <a class="btn btn-ghost btn-sm" href="/chat">${icon('message')} Aller au chat</a>
      </div></div>`;
      const btn = $('#joinNow');
      if (btn) btn.onclick = async () => {
        btn.disabled = true;
        try { await social('invites/' + encodeURIComponent(code), { method: 'POST', body: '{}' }); toast('Bienvenue dans « ' + com.name + ' » 🎉'); setTimeout(() => location.href = '/chat', 600); }
        catch (e) { fail(e); btn.disabled = false; }
      };
    } catch (e) {
      c.innerHTML = `<div class="join-wrap"><div class="card join-card"><div class="join-ic">${icon('alert')}</div><h1>Invitation indisponible</h1><p>${esc(e.message || 'Ce lien d\'invitation est invalide ou expiré.')}</p><a class="btn btn-primary" href="/explore?tab=communities">${icon('globe')} Découvrir les communautés</a><a class="btn btn-ghost btn-sm" href="/chat">${icon('message')} Aller au chat</a></div></div>`;
    }
  }

})();
