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
    compMedia: null, compPoll: false, myPosts: [], creatorTab: 'all', myUploads: [],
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
    S.page = path.startsWith('/join') ? 'join' : path === '/explore' ? 'explore' : path === '/search' ? 'search' : path === '/creator' ? 'creator' : 'feed';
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
    const statusPill = p.status === 'draft' ? `<span class="pill">${icon('edit')} Brouillon</span>` : p.status === 'scheduled' ? `<span class="pill">${icon('clock')} Programmé · ${esc(prettyDate(p.scheduled_at))}</span>` : '';
    const mainText = p.repost && !p.text ? '' : (p.text ? `<div class="pc-text">${linkify(p.text)}</div>` : '');
    return `<article class="post-card card ${p.pinned ? 'is-pinned' : ''}" data-post="${esc(p.id)}">
      ${p.pinned ? `<div class="pc-pin">${icon('bookmark')} Épinglé</div>` : ''}
      <header class="pc-head">
        <a href="/u/${esc(p.user_id)}">${av(a)}</a>
        <div class="pc-meta">
          <div class="pc-author"><a href="/u/${esc(p.user_id)}"><b>${esc(a.display_name || 'Membre')}</b></a>${badgeHtml(a)}${titleHtml(a)}</div>
          <div class="pc-sub"><time title="${esc(p.created_at)}">${timeAgo(p.created_at)}</time>${p.edited_at ? ' · modifié' : ''} ${statusPill}</div>
        </div>
        <div class="pc-menu">
          ${p.mine ? `<button class="icon-btn sm" data-act="pin" data-id="${esc(p.id)}" title="${p.pinned ? 'Désépingler' : 'Épingler'}">${icon('bookmark')}</button>` : ''}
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
    return `<div class="cmt ${c.parent_id ? 'cmt-child' : ''}" data-cmt="${esc(c.id)}">
      <a href="/u/${esc(c.user_id)}">${av(c.author, 'avatar sm')}</a>
      <div class="cmt-body">
        <div class="cmt-head"><a href="/u/${esc(c.user_id)}"><b>${esc(c.author?.display_name || 'Membre')}</b></a>${badgeHtml(c.author)}<time>${timeAgo(c.created_at)}</time>
          ${c.mine || ME.role === 'admin' ? `<button class="icon-btn sm danger" data-act="del-comment" data-pid="${esc(p.id)}" data-cid="${esc(c.id)}" title="Supprimer">${icon('trash')}</button>` : ''}
        </div>
        <p>${linkify(c.text)}</p>
        <button class="cmt-reply-btn" data-act="reply-to" data-pid="${esc(p.id)}" data-cid="${esc(c.id)}" data-cname="${esc(c.author?.display_name || 'Membre')}">${icon('arrowLeft')} Répondre</button>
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
  const FEED_TABS = [['latest', 'Pour vous', 'layers'], ['following', 'Abonnements', 'users'], ['trending', 'Tendances', 'flame'], ['saved', 'Favoris', 'bookmark']];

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
      send.innerHTML = status.value === 'draft' ? `${icon('edit')} Enregistrer le brouillon` : status.value === 'scheduled' ? `${icon('clock')} Programmer` : `${icon('send')} Publier`;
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
      const body = { text, status: st, scheduled_at, media_url: S.compMedia?.url || null, media_type: S.compMedia?.type || null };
      if (poll) body.poll = poll;
      send.disabled = true;
      try {
        const r = await social('posts', { method: 'POST', body: JSON.stringify(body) });
        ta.value = ''; S.compMedia = null; S.compPoll = false; when.value = ''; status.value = 'published'; sync();
        toast(st === 'draft' ? 'Brouillon enregistré dans le Creator Studio' : st === 'scheduled' ? 'Publication programmée' : 'Publication publiée 🎉');
        if (st === 'published' && S.tab === 'latest' && !S.hashtag && !S.userId) { S.posts.unshift(r.post); mountPosts($('#postList')); if (S.posts.length > 40) S.posts.pop(); }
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

  async function openCreateEventModal() {
    let comms = [];
    try { comms = (await social('communities?mine=1')).communities || []; } catch { }
    const now = new Date(Date.now() + 3600000);
    const pad = n => String(n).padStart(2, '0');
    const def = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const m = D.openModal(`<div class="modal-head"><h3>Créer un événement</h3><button class="icon-btn" data-close-modal>${icon('x')}</button></div>
      <label class="field"><span>Titre</span><input class="input" id="evTitle" maxlength="120" placeholder="Ex. Soirée jeux vidéo"/></label>
      <label class="field"><span>Description</span><textarea class="input" id="evDesc" rows="3" maxlength="500"></textarea></label>
      <div class="field-row">
        <label class="field"><span>Date et heure</span><input class="input" type="datetime-local" id="evWhen" value="${def}"/></label>
        <label class="field"><span>Communauté</span><select class="input" id="evComm">${comms.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('') || '<option value="">Aucune</option>'}</select></label>
      </div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close-modal>Annuler</button><button class="btn btn-primary" id="evCreate">${icon('plus')} Créer l'événement</button></div>`);
    $('#evCreate', m.root).onclick = async () => {
      const title = $('#evTitle', m.root).value.trim(); const wh = $('#evWhen', m.root).value;
      if (!title || !wh) return toast('Titre et date requis', 'err');
      try {
        const r = await social('events', { method: 'POST', body: JSON.stringify({ title, description: $('#evDesc', m.root).value, starts_at: new Date(wh).toISOString(), community_id: $('#evComm', m.root).value || undefined }) });
        m.close(); toast('Événement créé'); BOOT.events = [...(BOOT.events || []), { ...r.event }];
        const el = $('#feedAside'); if (el) { el.innerHTML = asideHtml(); bindAside(el); } else if ($('#exploreBody')) renderExploreTab(S.tab);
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
        body.innerHTML = `<div class="section-title">${icon('clock')} Événements à venir <button class="btn btn-primary btn-sm" id="evCreate2">${icon('plus')} Créer un événement</button></div>
          <div class="ev-grid">${evs.map(e => {
            const d = new Date(e.starts_at);
            return `<div class="ev-card card"><div class="ev-date big"><b>${isNaN(d) ? '?' : d.getDate()}</b><span>${isNaN(d) ? '' : d.toLocaleDateString('fr-FR', { month: 'short' })}</span></div>
              <div class="ev-meta"><b>${esc(e.title)}</b><small>${esc(prettyDate(e.starts_at))}${e.community_name ? ' · ' + esc(e.community_name) : ''}</small><p>${esc(e.description || '')}</p></div>
              ${e.created_by === ME.id ? `<button class="icon-btn sm danger" data-evdel="${esc(e.id)}" title="Supprimer">${icon('trash')}</button>` : ''}</div>`;
          }).join('') || `<div class="empty-state"><div class="big">${icon('clock')}</div><h3>Aucun événement à venir</h3><p>Organisez le prochain rendez-vous de votre communauté.</p></div>`}</div>`;
        $('#evCreate2') && ($('#evCreate2').onclick = openCreateEventModal);
        $$('[data-evdel]', body).forEach(b => b.onclick = async () => {
          if (!confirm('Supprimer cet événement ?')) return;
          try { await social('events/' + b.dataset.evdel, { method: 'DELETE' }); toast('Événement supprimé'); renderExploreTab('events'); } catch (e) { fail(e); }
        });
      }
    } catch (e) { body.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Erreur de chargement</h3><p>${esc(e.message)}</p><button class="btn btn-primary" onclick="location.reload()">Réessayer</button></div>`; }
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
    try { const r = await social('posts?mine=1&limit=80'); S.myPosts = r.posts || []; renderCreatorBody(); }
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
