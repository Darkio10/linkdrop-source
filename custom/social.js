/* ============================================================
   LinkDrop — Communauté, profils, collections, notifications
   et modération (données réelles de l'API).
   ============================================================ */
(function () {
  'use strict';
  const D = window.LD;
  const { $, $$, icon, esc, fmtBytes, fmtNum, timeAgo, initials, toast } = D;

  let USER = null;
  let PAGE = '';
  const S = { tab: 'feed', q: '', openComments: new Set(), notifFilter: 'all', modTab: 'reports' };
  let DATA = null;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  async function init() {
    PAGE = location.pathname.replace(/\/+$/, '') || '/';
    const params = new URLSearchParams(location.search);
    if (params.get('tab')) S.tab = params.get('tab');
    if (params.get('q')) S.q = params.get('q');
    const active = PAGE.startsWith('/u/') ? 'community'
      : PAGE === '/collections' ? 'collections'
      : PAGE === '/notifications' ? 'notifications'
      : PAGE === '/moderation' ? 'moderation' : 'community';
    try {
      USER = await D.renderShell(active, {});
      if (PAGE === '/community') return await communityPage();
      if (PAGE.startsWith('/u/')) return await profilePage(decodeURIComponent(PAGE.slice(3).split('/')[0]));
      if (PAGE === '/collections') return await collectionsPage();
      if (PAGE === '/notifications') return await notificationsPage();
      if (PAGE === '/moderation') return await moderationPage();
      location.href = '/community';
    } catch (e) {
      if (e && (e.message === 'no token' || e.status === 401)) return;
      console.error('[social]', e);
      const c = $('#content');
      if (c) c.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Impossible de charger la page</h3><p>${esc(e.message)}</p><button class="btn btn-primary" onclick="location.reload()">${icon('refresh')} Réessayer</button></div>`;
    }
  }

  const userName = u => (u && (u.display_name || u.full_name)) || 'Membre';
  const prettyDate = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }); };
  const fail = e => toast(e?.message || 'Une erreur est survenue', 'err');

  /* ============================================================
     Chargement des données sociales
     ============================================================ */
  async function loadSocial() {
    const [pub, mine, users, likes, comments, follows, allFavs] = await Promise.all([
      D.listEntity('Transfer', { visibility: 'public', status: 'active' }, 'sort=-created_date').catch(() => []),
      D.listEntity('Transfer', { created_by_id: USER.id }).catch(() => []),
      D.listEntity('User', {}).catch(() => []),
      D.listEntity('TransferLike', {}).catch(() => []),
      D.listEntity('Comment', {}).catch(() => []),
      D.listEntity('Follow', {}).catch(() => []),
      D.listEntity('Favorite', {}).catch(() => []),
    ]);
    const tMap = new Map();
    [...pub, ...mine].forEach(t => tMap.set(t.id, t));
    const transfers = Array.from(tMap.values());
    const uMap = new Map(users.map(u => [u.id, u]));
    const likeByT = new Map(), cmtByT = new Map(), favByT = new Map();
    likes.forEach(l => { if (!likeByT.has(l.transfer_id)) likeByT.set(l.transfer_id, []); likeByT.get(l.transfer_id).push(l); });
    comments.forEach(c => { if (!cmtByT.has(c.transfer_id)) cmtByT.set(c.transfer_id, []); cmtByT.get(c.transfer_id).push(c); });
    allFavs.forEach(f => { if (!favByT.has(f.transfer_id)) favByT.set(f.transfer_id, []); favByT.get(f.transfer_id).push(f); });
    const myFavs = allFavs.filter(f => f.created_by_id === USER.id);
    const myLikes = new Set(likes.filter(l => l.created_by_id === USER.id).map(l => l.transfer_id));
    const myFavSet = new Set(myFavs.map(f => f.transfer_id));
    const myFollowing = new Set(follows.filter(f => f.created_by_id === USER.id).map(f => f.following_id));
    const enhanced = transfers.map(t => {
      const ls = likeByT.get(t.id) || [], cs = (cmtByT.get(t.id) || []).slice().sort((a, b) => new Date(a.created_date || 0) - new Date(b.created_date || 0));
      const fs = favByT.get(t.id) || [];
      const ownerId = t.owner_id || t.created_by_id;
      return {
        ...t, _ownerId: ownerId,
        _author: uMap.get(ownerId) || null,
        _likes: ls, _comments: cs.map(c => ({ ...c, _author: uMap.get(c.created_by_id) || null })),
        _likeCount: ls.length, _commentCount: cs.length, _favCount: fs.length,
        _liked: myLikes.has(t.id), _faved: myFavSet.has(t.id), _following: myFollowing.has(ownerId),
      };
    });
    return {
      users, uMap, transfers: enhanced, publicTransfers: enhanced.filter(t => t.visibility === 'public' && t.status === 'active'),
      likes, comments, follows, fans: follows, allFavs, myFavs, myLikes, myFollowing,
    };
  }

  function hotScore(t) {
    const created = new Date(t.created_date || Date.now()).getTime();
    const days = Math.max(1, (Date.now() - created) / 86400000);
    const base = (Number(t.download_count) || 0) * 3 + (Number(t.view_count) || 0) * 0.6
      + t._likeCount * 6 + t._commentCount * 4 + t._favCount * 2 + 1;
    return base / Math.pow(days, 0.35);
  }

  function recommendScore(t, cats) {
    if (t._ownerId === USER.id) return -1;
    let s = hotScore(t);
    const cat = t.category || inferCat(t);
    if (cats.has(cat)) s *= 2.4;
    return s;
  }
  function inferCat(t) {
    const s = String((t.title || '') + ' ' + (t.description || '')).toLowerCase();
    if (/vid|film|movie|clip/.test(s)) return 'video';
    if (/music|audio|son|mp3/.test(s)) return 'audio';
    if (/photo|image|img/.test(s)) return 'image';
    if (/doc|pdf|rapport|cv/.test(s)) return 'document';
    if (/zip|archive/.test(s)) return 'archive';
    return 'other';
  }

  /* ============================================================
     Carte de transfert public (feed, profil, tendances)
     ============================================================ */
  function transferCard(t, opts = {}) {
    const author = t._author;
    const ownerId = opts.forceOwner || t._ownerId;
    const aName = author ? userName(author) : (t.owner_name || 'Membre');
    const isMine = ownerId === USER.id;
    const link = '/t/' + encodeURIComponent(t.code || '');
    const cat = t.category || inferCat(t);
    const comments = t._comments || [];
    const open = S.openComments.has(t.id);

    return `<article class="pub-card" data-id="${esc(t.id)}">
      <div class="pub-head">
        <a class="avatar" href="/u/${encodeURIComponent(ownerId || '')}" title="${esc(aName)}">${esc(initials(aName))}</a>
        <div class="pub-who">
          <b><a href="/u/${encodeURIComponent(ownerId || '')}">${esc(aName)}</a></b>
          <span>${esc(timeAgo(t.created_date))} · ${esc(cat)}</span>
        </div>
        ${!isMine && !opts.hideFollow ? `<button class="btn btn-sm ${t._following ? 'btn-ghost' : 'btn-primary'}" data-act="follow" data-owner="${esc(ownerId)}" data-name="${esc(aName)}">${icon(t._following ? 'check' : 'userPlus')} ${t._following ? 'Abonné' : 'Suivre'}</button>` : ''}
      </div>
      <div class="pub-body">
        <h3><a href="${link}">${esc(t.title || 'Transfert sans titre')}</a></h3>
        ${t.description ? `<p>${esc(t.description)}</p>` : ''}
        <div class="pub-meta">
          <span class="chip">${icon('file')} ${esc(t.file_count ?? 1)} fichier(s)</span>
          ${t.total_size ? `<span class="chip">${icon('database')} ${esc(fmtBytes(t.total_size))}</span>` : ''}
          ${t.has_password || t.password ? `<span class="chip">${icon('lock')} Protégé</span>` : ''}
          ${opts.badge ? `<span class="chip accent">${esc(opts.badge)}</span>` : ''}
        </div>
      </div>
      <div class="pub-actions">
        <button class="byte${t._liked ? ' on' : ''}" data-act="like" data-id="${esc(t.id)}" title="J'aime">${icon('heart')} <span>${fmtNum(t._likeCount)}</span></button>
        <button class="byte" data-act="comments" data-id="${esc(t.id)}" title="Commentaires">${icon('message')} <span>${fmtNum(t._commentCount)}</span></button>
        <button class="byte${t._faved ? ' on' : ''}" data-act="fav" data-id="${esc(t.id)}" title="Enregistrer">${icon('bookmark')} <span>${t._faved ? 'Enregistré' : 'Enregistrer'}</span></button>
        <a class="byte" href="${link}" title="Ouvrir le transfert">${icon('external')} <span>Ouvrir</span></a>
        ${!isMine ? `<button class="byte danger" data-act="report" data-type="transfer" data-id="${esc(t.id)}" data-label="${esc(t.title || t.code || 'Transfert')}" title="Signaler">${icon('flag')}</button>` : ''}
      </div>
      ${open ? `<div class="comment-box">
        <div class="comment-list">${comments.length ? comments.map(c => `
          <div class="comment">
            <span class="avatar sm">${esc(initials(userName(c._author)))}</span>
            <div><b>${esc(userName(c._author))}</b><span>${esc(timeAgo(c.created_date))}</span><p>${esc(c.text || '')}</p></div>
            ${c.created_by_id === USER.id || USER.role === 'admin' ? `<button class="icon-mini" data-act="del-comment" data-id="${esc(c.id)}" title="Supprimer">${icon('trash')}</button>` : ''}
          </div>`).join('') : '<div class="muted small">Aucun commentaire pour le moment.</div>'}</div>
        <div class="comment-form">
          <input class="input" id="cinput-${esc(t.id)}" maxlength="300" placeholder="Écrire un commentaire…"/>
          <button class="btn btn-primary btn-sm" data-act="send-comment" data-id="${esc(t.id)}">${icon('send')}</button>
        </div>
      </div>` : ''}
    </article>`;
  }

  /* ============================================================
     Actions sociales génériques
     ============================================================ */
  async function toggleLike(t) {
    const ex = t._likes.find(l => l.created_by_id === USER.id);
    try {
      if (ex) { await D.deleteEntity('TransferLike', ex.id); toast('Like retiré'); }
      else { await D.createEntity('TransferLike', { transfer_id: t.id, transfer_title: t.title || t.code, owner_id: t.owner_id || null }); toast('Transfert aimé ❤️'); }
    } catch (e) { fail(e); }
  }
  async function toggleFav(t) {
    const ex = (DATA.myFavs || []).find(f => f.transfer_id === t.id);
    try {
      if (ex) { await D.deleteEntity('Favorite', ex.id); toast('Retiré des favoris'); }
      else {
        await D.createEntity('Favorite', { transfer_id: t.id, title: t.title || t.code, code: t.code || null, owner_id: t.owner_id || null });
        toast('Enregistré dans vos collections');
      }
    } catch (e) { fail(e); }
  }
  async function toggleFollow(ownerId, name) {
    const ex = (DATA.follows || []).find(f => f.created_by_id === USER.id && f.following_id === ownerId);
    try {
      if (ex) { await D.deleteEntity('Follow', ex.id); toast('Abonnement retiré'); }
      else { await D.createEntity('Follow', { following_id: ownerId, following_name: name || '', follower_name: userName(USER) }); toast('Vous suivez ' + (name || 'ce membre')); }
    } catch (e) { fail(e); }
  }
  async function sendComment(t, text) {
    text = String(text || '').trim();
    if (!text) return;
    try {
      await D.createEntity('Comment', { transfer_id: t.id, text: text.slice(0, 300), author_name: userName(USER) });
      toast('Commentaire publié');
    } catch (e) { fail(e); }
  }
  function openReport(targetType, targetId, label) {
    const m = D.openModal(`
      <div class="modal-head"><span class="ch-ic ic-red">${icon('flag')}</span><h3>Signaler ${esc(label || 'ce contenu')}</h3><button class="x" data-close-modal>${icon('x')}</button></div>
      <div class="field"><label>Motif</label>
        <select class="select" id="repReason">
          <option value="Contenu inapproprié">Contenu inapproprié</option>
          <option value="Spam ou publicité">Spam ou publicité</option>
          <option value="Droits d'auteur">Droits d'auteur</option>
          <option value="Hameçonnage / arnaque">Hameçonnage / arnaque</option>
          <option value="Autre">Autre</option>
        </select>
      </div>
      <div class="field"><label>Détails (optionnel)</label><textarea class="textarea" id="repDetails" rows="3" maxlength="500" placeholder="Expliquez brièvement le problème…"></textarea></div>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:6px">
        <button class="btn btn-ghost" data-close-modal>Annuler</button>
        <button class="btn btn-primary" id="repSend">${icon('flag')} Envoyer le signalement</button>
      </div>`);
    $('#repSend', m.root).onclick = async () => {
      const reason = $('#repReason', m.root).value;
      const details = $('#repDetails', m.root).value.trim();
      try {
        await D.createEntity('Report', { target_type: targetType, target_id: targetId, target_label: label || '', reason, details, status: 'open' });
        toast('Signalement envoyé à la modération');
        m.close();
      } catch (e) { fail(e); }
    };
  }

  /* ============================================================
     Page Communauté (feed / tendances / recommandations)
     ============================================================ */
  async function communityPage() {
    DATA = await loadSocial();
    drawCommunity();
  }

  function feedList() {
    const q = S.q.trim().toLowerCase();
    let list = DATA.publicTransfers.slice();
    if (q) list = list.filter(t => [t.title, t.description, t.code, t.owner_name, userName(t._author)].some(v => String(v || '').toLowerCase().includes(q)));
    if (S.tab === 'trending') {
      list.sort((a, b) => hotScore(b) - hotScore(a));
      return list.slice(0, 40).map((t, i) => transferCard(t, { badge: `#${i + 1} tendance` })).join('');
    }
    if (S.tab === 'recommended') {
      const cats = new Map();
      DATA.myLikes.forEach(id => { const t = DATA.transfers.find(x => x.id === id); if (t) { const c = t.category || inferCat(t); cats.set(c, (cats.get(c) || 0) + 3); } });
      (DATA.myFavs || []).forEach(f => { const t = DATA.transfers.find(x => x.id === f.transfer_id); if (t) { const c = t.category || inferCat(t); cats.set(c, (cats.get(c) || 0) + 2); } });
      DATA.publicTransfers.filter(t => t._ownerId !== USER.id).forEach(t => {
        if (t._liked) { const c = t.category || inferCat(t); cats.set(c, (cats.get(c) || 0) + 1); }
      });
      const prefs = new Set([...cats.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]));
      list = list.filter(t => t._ownerId !== USER.id).sort((a, b) => recommendScore(b, prefs) - recommendScore(a, prefs));
      if (!list.length) return `<div class="empty-state"><div class="big">${icon('sparkles')}</div><h3>Rien à recommander pour l'instant</h3><p>Suivez des membres ou aimez des transferts publics pour affiner vos recommandations.</p></div>`;
      return list.slice(0, 30).map(t => transferCard(t, { badge: prefs.has(t.category || inferCat(t)) ? 'Recommandé pour vous' : 'Populaire' })).join('');
    }
    // feed : abonnements puis récents
    list.sort((a, b) => new Date(b.created_date || 0) - new Date(a.created_date || 0));
    const followingCount = DATA.myFollowing.size;
    if (followingCount) {
      list.sort((a, b) => Number(b._following) - Number(a._following) || new Date(b.created_date || 0) - new Date(a.created_date || 0));
    }
    return list.length ? list.slice(0, 60).map(t => transferCard(t)).join('')
      : `<div class="empty-state"><div class="big">${icon('users')}</div><h3>Aucun transfert public</h3><p>Les transferts que leurs propriétaires publient apparaîtront ici.</p></div>`;
  }

  function suggestedMembers() {
    const rows = DATA.users.filter(u => u.id !== USER.id).map(u => {
      const followers = DATA.follows.filter(f => f.following_id === u.id).length;
      const pub = DATA.publicTransfers.filter(t => t._ownerId === u.id).length;
      return { u, followers, pub, following: DATA.myFollowing.has(u.id) };
    }).sort((a, b) => b.followers + b.pub - (a.followers + a.pub)).slice(0, 8);
    if (!rows.length) return `<div class="muted small">Aucun autre membre inscrit pour le moment.</div>`;
    return rows.map(r => `
      <div class="member-row">
        <a class="avatar sm" href="/u/${encodeURIComponent(r.u.id)}">${esc(initials(userName(r.u)))}</a>
        <div class="member-meta"><b><a href="/u/${encodeURIComponent(r.u.id)}">${esc(userName(r.u))}</a></b><span>${r.pub} public(s) · ${r.followers} abonné(s)</span></div>
        <button class="btn btn-sm ${r.following ? 'btn-ghost' : 'btn-primary'}" data-act="follow" data-owner="${esc(r.u.id)}" data-name="${esc(userName(r.u))}">${r.following ? 'Suivi' : 'Suivre'}</button>
      </div>`).join('');
  }

  function drawCommunity() {
    const tabs = [
      { k: 'feed', label: 'Fil', icon: 'users' },
      { k: 'trending', label: 'Tendances', icon: 'flame' },
      { k: 'recommended', label: 'Recommandé', icon: 'sparkles' },
    ];
    const unread = 0;
    $('#content').innerHTML = `
      <section class="hero"><div class="hero-grid"><div>
        <h1><span class="h-ic">${icon('users')}</span> Communauté</h1>
        <p class="sub">Découvrez les transferts publics, suivez leurs auteurs, aimez, commentez et enregistrez vos trouvailles.</p>
      </div><div class="hero-brand"><span class="lb">${D.brandSvg()}</span><div><h3>LinkDrop</h3><p>Partagez. Connectez. Explorez.</p></div></div></div></section>
      <div class="community-layout">
        <div class="community-main">
          <div class="card" style="padding:14px 16px;margin-bottom:16px">
            <div class="tabs" style="margin-bottom:12px">
              ${tabs.map(t => `<button class="${S.tab === t.k ? 'on' : ''}" data-tab="${t.k}">${icon(t.icon)} ${t.label}</button>`).join('')}
            </div>
            <div class="search-inline">
              ${icon('search')}
              <input class="input" id="feedSearch" value="${esc(S.q)}" placeholder="Rechercher un titre, un auteur, un code…"/>
              ${S.q ? `<button class="icon-mini" id="clearSearch" title="Effacer">${icon('x')}</button>` : ''}
            </div>
          </div>
          <div id="feedList" class="feed-list">${feedList()}</div>
        </div>
        <aside class="community-side">
          <div class="card">
            <div class="card-head"><span class="ch-ic ic-violet">${icon('userPlus')}</span><h3>Membres</h3><a class="link" href="/collections">Collections ${icon('arrowRight')}</a></div>
            <div id="memberList">${suggestedMembers()}</div>
          </div>
          <div class="card" style="margin-top:16px">
            <div class="card-head"><span class="ch-ic ic-pink">${icon('chart')}</span><h3>Votre activité</h3></div>
            <div class="mini-stats">
              <div><b>${DATA.publicTransfers.filter(t => t._ownerId === USER.id).length}</b><span>Transferts publics</span></div>
              <div><b>${DATA.myFollowing.size}</b><span>Abonnements</span></div>
              <div><b>${DATA.likes.filter(l => DATA.publicTransfers.some(t => t.id === l.transfer_id && t._ownerId === USER.id)).length}</b><span>Likes reçus</span></div>
              <div><b>${(DATA.myFavs || []).length}</b><span>Favoris</span></div>
            </div>
          </div>
        </aside>
      </div>`;
    void unread;

    $$('#content [data-tab]').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; drawCommunity(); });
    const fs = $('#feedSearch');
    if (fs) {
      fs.oninput = () => {
        S.q = fs.value;
        $('#feedList').innerHTML = feedList();
        bindFeedActions();
      };
    }
    const cs = $('#clearSearch');
    if (cs) cs.onclick = () => { S.q = ''; drawCommunity(); };
    bindFeedActions();
    bindFollowButtons();
  }

  function findTransfer(id) { return DATA.transfers.find(t => t.id === id); }

  function bindFeedActions() {
    $$('#content [data-act]').forEach(el => {
      const act = el.dataset.act;
      el.onclick = async e => {
        e.preventDefault();
        if (act === 'comments') {
          const id = el.dataset.id;
          if (S.openComments.has(id)) S.openComments.delete(id); else S.openComments.add(id);
          $('#feedList').innerHTML = feedList(); bindFeedActions();
        } else if (act === 'like') {
          const t = findTransfer(el.dataset.id); if (!t) return;
          await toggleLike(t);
          if (PAGE === '/community') { DATA = await loadSocial(); drawCommunity(); }
          else { await refreshProfile(); }
        } else if (act === 'fav') {
          const t = findTransfer(el.dataset.id); if (!t) return;
          await toggleFav(t);
          if (PAGE === '/community') { DATA = await loadSocial(); drawCommunity(); }
          else { await refreshProfile(); }
        } else if (act === 'send-comment') {
          const id = el.dataset.id; const t = findTransfer(id); if (!t) return;
          const input = $('#cinput-' + id);
          const text = input ? input.value : '';
          if (!text.trim()) return;
          await sendComment(t, text);
          DATA = await loadSocial();
          if (PAGE === '/community') drawCommunity(); else await refreshProfile();
        } else if (act === 'del-comment') {
          try { await D.deleteEntity('Comment', el.dataset.id); toast('Commentaire supprimé'); } catch (err) { fail(err); }
          DATA = await loadSocial();
          if (PAGE === '/community') drawCommunity(); else await refreshProfile();
        } else if (act === 'report') {
          openReport(el.dataset.type, el.dataset.id, el.dataset.label);
        }
      };
    });
    $$('#content .comment-form .input').forEach(inp => {
      inp.onkeydown = e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const btn = inp.parentElement.querySelector('[data-act="send-comment"]');
          if (btn) btn.click();
        }
      };
    });
  }

  function bindFollowButtons() {
    $$('#content [data-act="follow"]').forEach(el => {
      el.onclick = async e => {
        e.preventDefault(); e.stopPropagation();
        await toggleFollow(el.dataset.owner, el.dataset.name);
        DATA = await loadSocial();
        if (PAGE === '/community') drawCommunity(); else await refreshProfile();
      };
    });
  }

  /* ============================================================
     Page Profil /u/:id
     ============================================================ */
  async function profilePage(id) {
    DATA = await loadSocial();
    let user = DATA.uMap.get(id);
    if (!user) {
      try { user = await D.api('entities/User/' + encodeURIComponent(id)); } catch { user = null; }
      if (user) { DATA.users.push(user); DATA.uMap.set(user.id, user); }
    }
    if (!user) {
      $('#content').innerHTML = `<div class="empty-state"><div class="big">${icon('user')}</div><h3>Membre introuvable</h3><p>Ce profil n'existe pas ou a été supprimé.</p><a class="btn btn-primary" href="/community">${icon('users')} Retour à la communauté</a></div>`;
      return;
    }
    DATA.profileUser = user;
    let profile = null;
    try {
      const arr = await D.listEntity('UserProfile', { created_by_id: id });
      profile = arr[0] || null;
    } catch { }
    DATA.profile = profile;
    drawProfile();
  }
  async function refreshProfile() {
    const prevU = DATA && DATA.profileUser;
    const prevP = DATA && DATA.profile;
    DATA = await loadSocial();
    DATA.profileUser = prevU ? (DATA.uMap.get(prevU.id) || prevU) : null;
    DATA.profile = prevP || null;
    if (DATA.profileUser) drawProfile();
  }

  function drawProfile() {
    const user = DATA.profileUser;
    const isMe = user.id === USER.id;
    const display = (DATA.profile && DATA.profile.display_name) || userName(user);
    const bio = (DATA.profile && DATA.profile.bio) || user.bio || '';
    const pub = DATA.publicTransfers.filter(t => t._ownerId === user.id);
    const followers = DATA.follows.filter(f => f.following_id === user.id);
    const following = DATA.follows.filter(f => f.created_by_id === user.id);
    const followingMe = followers.some(f => f.created_by_id === USER.id);
    const totalDl = pub.reduce((s, t) => s + (Number(t.download_count) || 0), 0);
    const totalLikes = pub.reduce((s, t) => s + t._likeCount, 0);
    const list = pub.slice().sort((a, b) => new Date(b.created_date || 0) - new Date(a.created_date || 0));

    $('#content').innerHTML = `
      <a class="back-link" href="/community">${icon('arrowLeft')} Communauté</a>
      <section class="card profile-head">
        <span class="avatar xl">${esc(initials(display))}</span>
        <div class="profile-main">
          <div class="profile-title">
            <h1>${esc(display)}</h1>
            ${user.role === 'admin' ? `<span class="pill admin">${icon('shield')} Administrateur</span>` : ''}
            ${user.suspended ? `<span class="pill danger">Suspendu</span>` : ''}
          </div>
          ${bio ? `<p class="profile-bio">${esc(bio)}</p>` : `<p class="profile-bio muted">Aucune bio pour le moment.</p>`}
          <span class="muted small">Membre depuis ${esc(prettyDate(user.created_date || user.created_at || Date.now()))}</span>
          <div class="profile-stats">
            <div><b>${pub.length}</b><span>Transferts publics</span></div>
            <div><b>${followers.length}</b><span>Abonnés</span></div>
            <div><b>${following.length}</b><span>Abonnements</span></div>
            <div><b>${fmtNum(totalDl)}</b><span>Téléchargements</span></div>
            <div><b>${fmtNum(totalLikes)}</b><span>Likes reçus</span></div>
          </div>
        </div>
        <div class="profile-actions">
          ${isMe
            ? `<button class="btn btn-ghost" id="editProfileBtn">${icon('edit')} Modifier le profil</button>`
            : `<button class="btn ${followingMe ? 'btn-ghost' : 'btn-primary'}" id="profileFollow">${icon(followingMe ? 'check' : 'userPlus')} ${followingMe ? 'Abonné' : 'Suivre'}</button>
               <button class="btn btn-ghost" id="reportProfile">${icon('flag')} Signaler</button>`}
        </div>
      </section>

      <div id="profileEditSlot"></div>

      <section class="profile-grid">
        <div>
          <div class="card-head" style="margin:20px 2px 12px"><span class="ch-ic ic-violet">${icon('send')}</span><h3>Transferts publics (${list.length})</h3></div>
          <div class="feed-list" id="feedList">${list.length ? list.map(t => transferCard(t, { hideFollow: true })).join('')
            : `<div class="empty-state"><div class="big">${icon('folder')}</div><h3>Aucun transfert public</h3><p>${isMe ? 'Publiez un transfert depuis vos transferts pour le montrer ici.' : 'Ce membre n\'a rien publié publiquement.'}</p></div>`}</div>
        </div>
        <aside>
          <div class="card">
            <div class="card-head"><span class="ch-ic ic-blue">${icon('users')}</span><h3>Abonnés</h3></div>
            ${followers.length ? followers.slice(0, 10).map(f => {
              const u = DATA.uMap.get(f.created_by_id);
              const n = u ? userName(u) : (f.follower_name || 'Membre');
              return `<div class="member-row"><a class="avatar sm" href="/u/${encodeURIComponent(f.created_by_id)}">${esc(initials(n))}</a><div class="member-meta"><b><a href="/u/${encodeURIComponent(f.created_by_id)}">${esc(n)}</a></b><span>${esc(timeAgo(f.created_date))}</span></div></div>`;
            }).join('') : `<div class="muted small">Aucun abonné.</div>`}
          </div>
          <div class="card" style="margin-top:16px">
            <div class="card-head"><span class="ch-ic ic-pink">${icon('userPlus')}</span><h3>Abonnements</h3></div>
            ${following.length ? following.slice(0, 10).map(f => {
              const u = DATA.uMap.get(f.following_id);
              const n = u ? userName(u) : (f.following_name || 'Membre');
              return `<div class="member-row"><a class="avatar sm" href="/u/${encodeURIComponent(f.following_id)}">${esc(initials(n))}</a><div class="member-meta"><b><a href="/u/${encodeURIComponent(f.following_id)}">${esc(n)}</a></b><span>${esc(timeAgo(f.created_date))}</span></div></div>`;
            }).join('') : `<div class="muted small">Aucun abonnement.</div>`}
          </div>
        </aside>
      </section>`;

    bindFeedActions();
    $('#profileFollow')?.addEventListener('click', async () => {
      await toggleFollow(user.id, display);
      DATA = await loadSocial();
      await refreshProfile();
    });
    $('#reportProfile')?.addEventListener('click', () => openReport('user', user.id, display));
    $('#editProfileBtn')?.addEventListener('click', () => {
      const slot = $('#profileEditSlot');
      slot.innerHTML = `<div class="card" style="margin-top:16px">
        <div class="card-head"><span class="ch-ic ic-violet">${icon('edit')}</span><h3>Modifier mon profil</h3></div>
        <div class="field-row">
          <div class="field"><label>Nom affiché</label><input class="input" id="pfName" maxlength="60" value="${esc(display)}"/></div>
          <div class="field"><label>Visibilité des collections</label>
            <select class="select" id="pfVis"><option value="private"${(DATA.profile?.default_visibility || 'private') === 'private' ? ' selected' : ''}>Privé</option><option value="public"${DATA.profile?.default_visibility === 'public' ? ' selected' : ''}>Public</option></select>
          </div>
        </div>
        <div class="field"><label>Bio</label><textarea class="textarea" id="pfBio" rows="3" maxlength="280">${esc(bio)}</textarea></div>
        <div style="display:flex;gap:10px;justify-content:flex-end">
          <button class="btn btn-ghost" id="pfCancel">Annuler</button>
          <button class="btn btn-primary" id="pfSave">${icon('check')} Enregistrer</button>
        </div>
      </div>`;
      $('#pfCancel').onclick = () => slot.innerHTML = '';
      $('#pfSave').onclick = async () => {
        const body = { display_name: $('#pfName').value.trim(), bio: $('#pfBio').value.trim(), default_visibility: $('#pfVis').value };
        try {
          if (DATA.profile?.id) await D.updateEntity('UserProfile', DATA.profile.id, body);
          else await D.createEntity('UserProfile', { ...body, created_by_id: USER.id });
          toast('Profil mis à jour');
          DATA = await loadSocial();
          DATA.profileUser = DATA.uMap.get(user.id) || user;
          DATA.profile = { ...(DATA.profile || {}), ...body };
          drawProfile();
        } catch (e) { fail(e); }
      };
    });
  }

  /* ============================================================
     Page Collections (playlists + favoris)
     ============================================================ */
  async function collectionsPage() {
    const [playlists, allItems, favs, pub, mine] = await Promise.all([
      D.listEntity('Playlist', { created_by_id: USER.id }, 'sort=-created_date').catch(() => []),
      D.listEntity('PlaylistItem', {}).catch(() => []),
      D.listEntity('Favorite', { created_by_id: USER.id }).catch(() => []),
      D.listEntity('Transfer', { visibility: 'public', status: 'active' }).catch(() => []),
      D.listEntity('Transfer', { created_by_id: USER.id }).catch(() => []),
    ]);
    const tMap = new Map(); [...pub, ...mine].forEach(t => tMap.set(t.id, t));
    DATA = { ...(DATA || {}), playlists, allItems, favs, tMap, pickable: Array.from(tMap.values()).filter(t => t.visibility === 'public' || t.owner_id === USER.id || t.created_by_id === USER.id) };
    drawCollections();
  }

  function drawCollections() {
    const { playlists, allItems, favs, tMap, pickable } = DATA;
    const plIds = new Set(playlists.map(p => p.id));
    const items = allItems.filter(i => plIds.has(i.playlist_id));
    const favRows = favs.map(f => ({ f, t: tMap.get(f.transfer_id) }));

    $('#content').innerHTML = `
      <section class="hero"><div class="hero-grid"><div>
        <h1><span class="h-ic">${icon('bookmark')}</span> Collections</h1>
        <p class="sub">Organisez vos transferts publics en playlists thématiques et retrouvez tout ce que vous avez enregistré.</p>
      </div><div class="hero-brand"><span class="lb">${D.brandSvg()}</span><div><h3>LinkDrop</h3><p>Vos trouvailles, bien rangées.</p></div></div></div></section>

      <div class="dash-grid">
        <div class="card">
          <div class="card-head"><span class="ch-ic ic-violet">${icon('bookmarkPlus')}</span><h3>Nouvelle playlist</h3></div>
          <div class="field"><label>Nom</label><input class="input" id="plName" maxlength="60" placeholder="Ex. Mes ressources design"/></div>
          <div class="field"><label>Description</label><textarea class="textarea" id="plDesc" rows="2" maxlength="200" placeholder="À quoi sert cette playlist ?"></textarea></div>
          <div class="field"><label>Visibilité</label><select class="select" id="plVis"><option value="private">Privée</option><option value="public">Publique</option></select></div>
          <button class="btn btn-primary" id="createPlaylist" style="width:100%">${icon('plus')} Créer la playlist</button>
        </div>
        <div class="card">
          <div class="card-head"><span class="ch-ic ic-amber">${icon('bookmark')}</span><h3>Favoris enregistrés (${favRows.length})</h3></div>
          <div id="favList">${favRows.length ? favRows.map(({ f, t }) => `
            <div class="member-row">
              <span class="pi-ic">${icon('bookmark')}</span>
              <div class="member-meta"><b>${t ? `<a href="/t/${encodeURIComponent(t.code || '')}">${esc(t.title || t.code)}</a>` : esc(f.title || 'Transfert indisponible')}</b><span>${t ? esc(fmtBytes(t.total_size || 0)) + ' · ' + esc(timeAgo(f.created_date)) : 'Privé ou supprimé'}</span></div>
              <button class="btn btn-sm btn-ghost" data-fav-del="${esc(f.id)}">${icon('trash')}</button>
            </div>`).join('') : `<div class="empty-state" style="padding:24px 10px"><div class="big">${icon('bookmark')}</div><h3>Aucun favori</h3><p>Enregistrez des transferts depuis la communauté.</p></div>`}</div>
        </div>
      </div>

      <div class="card" style="margin-top:16px">
        <div class="card-head"><span class="ch-ic ic-pink">${icon('list')}</span><h3>Mes playlists (${playlists.length})</h3><a class="link" href="/community">Explorer ${icon('arrowRight')}</a></div>
        ${playlists.length ? `<div class="playlist-grid">${playlists.map(p => {
          const pItems = items.filter(i => i.playlist_id === p.id);
          return `<div class="playlist-card" data-pl="${esc(p.id)}">
            <div class="playlist-head">
              <div><b>${esc(p.name || 'Playlist')}</b><span class="pill ${p.visibility === 'public' ? 'success' : ''}">${p.visibility === 'public' ? 'Publique' : 'Privée'}</span></div>
              <button class="icon-mini danger" data-pl-del="${esc(p.id)}" title="Supprimer">${icon('trash')}</button>
            </div>
            ${p.description ? `<p class="muted small">${esc(p.description)}</p>` : ''}
            <div class="playlist-items">
              ${pItems.length ? pItems.map(it => {
                const t = tMap.get(it.transfer_id);
                return `<div class="playlist-item">
                  <span>${t ? `<a href="/t/${encodeURIComponent(t.code || '')}">${esc(t.title || t.code)}</a>` : '<span class="muted">Transfert indisponible</span>'}</span>
                  <button class="icon-mini" data-item-del="${esc(it.id)}" title="Retirer">${icon('x')}</button>
                </div>`;
              }).join('') : `<div class="muted small" style="padding:8px 0">Playlist vide.</div>`}
            </div>
            <div class="playlist-add">
              <select class="select" data-pl-select="${esc(p.id)}">
                ${pickable.length ? pickable.map(t => `<option value="${esc(t.id)}">${esc(t.title || t.code)}</option>`).join('') : '<option value="">Aucun transfert disponible</option>'}
              </select>
              <button class="btn btn-sm btn-primary" data-pl-add="${esc(p.id)}">${icon('plus')}</button>
            </div>
          </div>`;
        }).join('')}</div>` : `<div class="empty-state" style="padding:26px 10px"><div class="big">${icon('list')}</div><h3>Aucune playlist</h3><p>Créez votre première playlist ci-dessus.</p></div>`}
      </div>`;

    $('#createPlaylist').onclick = async () => {
      const name = $('#plName').value.trim();
      if (!name) return toast('Donnez un nom à la playlist', 'info');
      try {
        await D.createEntity('Playlist', { name, description: $('#plDesc').value.trim(), visibility: $('#plVis').value, owner_name: userName(USER) });
        toast('Playlist créée');
        await collectionsPage();
      } catch (e) { fail(e); }
    };
    $$('#content [data-fav-del]').forEach(b => b.onclick = async () => {
      try { await D.deleteEntity('Favorite', b.dataset.favDel); toast('Favori retiré'); await collectionsPage(); } catch (e) { fail(e); }
    });
    $$('#content [data-pl-del]').forEach(b => b.onclick = async () => {
      const id = b.dataset.plDel;
      if (!confirm('Supprimer cette playlist ?')) return;
      try {
        for (const it of DATA.allItems.filter(i => i.playlist_id === id)) await D.deleteEntity('PlaylistItem', it.id);
        await D.deleteEntity('Playlist', id);
        toast('Playlist supprimée');
        await collectionsPage();
      } catch (e) { fail(e); }
    });
    $$('#content [data-item-del]').forEach(b => b.onclick = async () => {
      try { await D.deleteEntity('PlaylistItem', b.dataset.itemDel); toast('Élément retiré'); await collectionsPage(); } catch (e) { fail(e); }
    });
    $$('#content [data-pl-add]').forEach(b => b.onclick = async () => {
      const id = b.dataset.plAdd;
      const sel = $(`[data-pl-select="${CSS.escape(id)}"]`);
      const tid = sel ? sel.value : '';
      if (!tid) return;
      if (DATA.allItems.some(i => i.playlist_id === id && i.transfer_id === tid)) return toast('Déjà dans cette playlist', 'info');
      try {
        await D.createEntity('PlaylistItem', { playlist_id: id, transfer_id: tid });
        toast('Ajouté à la playlist');
        await collectionsPage();
      } catch (e) { fail(e); }
    });
  }

  /* ============================================================
     Page Notifications
     ============================================================ */
  async function notificationsPage() {
    await D.renderShell('notifications', {});
    DATA = await D.loadNotifications(USER.id);
    drawNotifications();
  }
  function drawNotifications() {
    const all = DATA || [];
    const list = S.notifFilter === 'unread' ? all.filter(n => !n.read) : all;
    const unread = all.filter(n => !n.read).length;
    $('#content').innerHTML = `
      <a class="back-link" href="/dashboard">${icon('arrowLeft')} Tableau de bord</a>
      <section class="hero"><div class="hero-grid"><div>
        <h1><span class="h-ic">${icon('bell')}</span> Notifications</h1>
        <p class="sub">${unread ? `${unread} notification(s) non lue(s).` : 'Vous êtes à jour.'} Likes, commentaires, abonnements, téléchargements et alertes de modération.</p>
      </div><div class="hero-brand"><span class="lb">${D.brandSvg()}</span><div><h3>LinkDrop</h3><p>Restez informé de votre activité.</p></div></div></div></section>
      <div class="card">
        <div class="card-head" style="flex-wrap:wrap;gap:10px">
          <span class="ch-ic ic-violet">${icon('list')}</span><h3>Toutes les notifications</h3>
          <div style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-sm ${S.notifFilter === 'all' ? 'btn-primary' : 'btn-ghost'}" data-nf="all">Toutes (${all.length})</button>
            <button class="btn btn-sm ${S.notifFilter === 'unread' ? 'btn-primary' : 'btn-ghost'}" data-nf="unread">Non lues (${unread})</button>
            ${unread ? `<button class="btn btn-sm btn-ghost" id="markAllRead">${icon('check')} Tout marquer comme lu</button>` : ''}
          </div>
        </div>
        <div class="notif-list">${list.length ? list.map(n => `
          <div class="notif-row${n.read ? '' : ' unread'}" data-id="${esc(n.id)}" data-href="${esc(n.href || '/dashboard')}">
            <span class="pi-ic">${icon(n.icon || 'bell')}</span>
            <div class="notif-body"><p>${esc(n.text || '')}</p><time>${esc(timeAgo(n.created_date || n.at))}</time></div>
            <span class="notif-actions">
              ${n.read ? '' : `<button class="icon-mini" data-read="${esc(n.id)}" title="Marquer comme lu">${icon('check')}</button>`}
              <button class="icon-mini" data-notif-del="${esc(n.id)}" title="Supprimer">${icon('trash')}</button>
            </span>
          </div>`).join('') : `<div class="empty-state"><div class="big">${icon('bell')}</div><h3>Aucune notification</h3><p>${S.notifFilter === 'unread' ? 'Tout est lu.' : 'Votre activité apparaîtra ici.'}</p></div>`}</div>
      </div>`;
    $$('#content [data-nf]').forEach(b => b.onclick = () => { S.notifFilter = b.dataset.nf; drawNotifications(); });
    const mar = $('#markAllRead');
    if (mar) mar.onclick = async () => {
      try {
        await Promise.all(all.filter(n => !n.read).map(n => D.updateEntity('Notification', n.id, { read: true })));
        toast('Notifications marquées comme lues');
        await notificationsPage();
      } catch (e) { fail(e); }
    };
    $$('#content [data-read]').forEach(b => b.onclick = async e => {
      e.stopPropagation();
      try { await D.updateEntity('Notification', b.dataset.read, { read: true }); await notificationsPage(); } catch (err) { fail(err); }
    });
    $$('#content [data-notif-del]').forEach(b => b.onclick = async e => {
      e.stopPropagation();
      try { await D.deleteEntity('Notification', b.dataset.notifDel); await notificationsPage(); } catch (err) { fail(err); }
    });
    $$('#content .notif-row').forEach(row => row.onclick = async e => {
      if (e.target.closest('button')) return;
      const id = row.dataset.id;
      try { if (!row.classList.contains('read') && id) await D.updateEntity('Notification', id, { read: true }); } catch { }
      location.href = row.dataset.href || '/dashboard';
    });
  }

  /* ============================================================
     Page Modération (admin)
     ============================================================ */
  async function moderationPage() {
    if (USER.role !== 'admin') {
      $('#content').innerHTML = `<div class="empty-state"><div class="big">${icon('shield')}</div><h3>Accès réservé aux administrateurs</h3><p>Cette page permet de traiter les signalements et de modérer la communauté.</p><a class="btn btn-primary" href="/dashboard">${icon('home')} Retour au dashboard</a></div>`;
      return;
    }
    await loadModeration();
    drawModeration();
  }
  async function loadModeration() {
    const [reports, users, transfers, comments, logs] = await Promise.all([
      D.listEntity('Report', {}, 'sort=-created_date').catch(() => []),
      D.listEntity('User', {}).catch(() => []),
      D.listEntity('Transfer', {}, 'sort=-created_date').catch(() => []),
      D.listEntity('Comment', {}).catch(() => []),
      D.listEntity('ModerationLog', {}, 'sort=-created_date').catch(() => []),
    ]);
    const uMap = new Map(users.map(u => [u.id, u]));
    const tMap = new Map(transfers.map(t => [t.id, t]));
    const cMap = new Map(comments.map(c => [c.id, c]));
    DATA = { reports, users, uMap, transfers, tMap, comments, cMap, logs };
  }

  function reportTarget(r) {
    if (r.target_type === 'transfer') { const t = DATA.tMap.get(r.target_id); return t ? `Transfert « ${esc(t.title || t.code)} »` : 'Transfert supprimé'; }
    if (r.target_type === 'user') { const u = DATA.uMap.get(r.target_id); return u ? `Membre ${esc(userName(u))}` : 'Membre supprimé'; }
    if (r.target_type === 'comment') { const c = DATA.cMap.get(r.target_id); return c ? `Commentaire « ${esc(String(c.text || '').slice(0, 60))} »` : 'Commentaire supprimé'; }
    return esc(r.target_label || r.target_type || 'Contenu');
  }

  function drawModeration() {
    const { reports, users, transfers, logs, tMap } = DATA;
    const openReports = reports.filter(r => r.status === 'open' || !r.status).length;
    let pane = '';
    if (S.modTab === 'reports') {
      pane = reports.length ? reports.map(r => {
        const isOpen = r.status === 'open' || !r.status;
        const rep = DATA.uMap.get(r.created_by_id);
        return `<div class="mod-row">
          <div class="mod-main">
            <div class="mod-title"><span class="pill ${isOpen ? 'danger' : 'success'}">${isOpen ? 'Ouvert' : (r.status === 'resolved' ? 'Résolu' : 'Rejeté')}</span> <b>${esc(r.reason || 'Signalement')}</b></div>
            <p>${reportTarget(r)}${r.details ? ' — ' + esc(r.details) : ''}</p>
            <span class="muted small">Signalé par ${esc(rep ? userName(rep) : 'un membre')} · ${esc(timeAgo(r.created_date))}${r.target_type === 'transfer' && tMap.get(r.target_id)?.code ? ` · <a href="/t/${encodeURIComponent(tMap.get(r.target_id).code)}">Voir</a>` : ''}</span>
          </div>
          <div class="mod-actions">
            ${isOpen ? `
              <button class="btn btn-sm btn-primary" data-mod="resolve" data-id="${esc(r.id)}">${icon('check')} Traiter</button>
              <button class="btn btn-sm btn-ghost" data-mod="dismiss" data-id="${esc(r.id)}">Rejeter</button>
              ${r.target_type === 'transfer' ? `<button class="btn btn-sm btn-danger" data-mod="del-content" data-id="${esc(r.id)}">${icon('trash')} Retirer le contenu</button>` : ''}
              ${r.target_type === 'comment' ? `<button class="btn btn-sm btn-danger" data-mod="del-content" data-id="${esc(r.id)}">${icon('trash')} Supprimer le commentaire</button>` : ''}
              ${r.target_type === 'user' ? `<button class="btn btn-sm btn-danger" data-mod="del-content" data-id="${esc(r.id)}">${icon('lock')} Suspendre le membre</button>` : ''}
            ` : `<span class="muted small">${esc(r.resolved_note || '')}</span>`}
          </div>
        </div>`;
      }).join('') : `<div class="empty-state"><div class="big">${icon('shieldCheck')}</div><h3>Aucun signalement</h3><p>La communauté est calme.</p></div>`;
    } else if (S.modTab === 'users') {
      pane = `<div class="mod-table">${users.map(u => `
        <div class="mod-row">
          <div class="mod-main">
            <div class="mod-title"><span class="avatar sm">${esc(initials(userName(u)))}</span><b>${esc(userName(u))}</b>
              <span class="pill ${u.role === 'admin' ? 'admin' : ''}">${u.role === 'admin' ? 'Admin' : 'Membre'}</span>
              ${u.suspended ? `<span class="pill danger">Suspendu</span>` : ''}
            </div>
            <span class="muted small">${esc(u.email || '')} · inscrit ${esc(prettyDate(u.created_date || u.created_at || Date.now()))}</span>
          </div>
          <div class="mod-actions">
            <a class="btn btn-sm btn-ghost" href="/u/${encodeURIComponent(u.id)}">${icon('eye')} Profil</a>
            ${u.id !== USER.id ? `
              <button class="btn btn-sm btn-ghost" data-mod="role" data-id="${esc(u.id)}">${icon('shield')} ${u.role === 'admin' ? 'Retirer admin' : 'Promouvoir admin'}</button>
              <button class="btn btn-sm ${u.suspended ? 'btn-primary' : 'btn-danger'}" data-mod="suspend" data-id="${esc(u.id)}">${icon(u.suspended ? 'check' : 'lock')} ${u.suspended ? 'Réactiver' : 'Suspendre'}</button>
              <button class="btn btn-sm btn-danger" data-mod="del-user" data-id="${esc(u.id)}">${icon('trash')}</button>` : '<span class="muted small">Vous</span>'}
          </div>
        </div>`).join('')}</div>`;
    } else if (S.modTab === 'content') {
      pane = `<div class="mod-table">${transfers.length ? transfers.map(t => {
        const owner = DATA.uMap.get(t.owner_id || t.created_by_id);
        const state = t.status === 'removed' ? 'Retiré' : t.status === 'active' ? 'Actif' : (t.status || '—');
        return `<div class="mod-row">
          <div class="mod-main">
            <div class="mod-title"><b>${esc(t.title || t.code || 'Transfert')}</b>
              <span class="pill ${t.status === 'removed' ? 'danger' : 'success'}">${esc(state)}</span>
              <span class="pill">${esc(t.visibility || 'private')}</span>
            </div>
            <span class="muted small">Par ${esc(owner ? userName(owner) : t.owner_name || 'Membre')} · ${esc(timeAgo(t.created_date))} · ${fmtNum(t.download_count || 0)} téléch. · ${esc(t.code || '')}</span>
          </div>
          <div class="mod-actions">
            ${t.code && t.visibility === 'public' && t.status === 'active' ? `<a class="btn btn-sm btn-ghost" href="/t/${encodeURIComponent(t.code)}" target="_blank">${icon('external')}</a>` : ''}
            ${t.status === 'removed'
              ? `<button class="btn btn-sm btn-primary" data-mod="restore-transfer" data-id="${esc(t.id)}">${icon('refresh')} Restaurer</button>`
              : `<button class="btn btn-sm btn-ghost" data-mod="hide-transfer" data-id="${esc(t.id)}">${icon('lock')} Retirer</button>`}
            ${t.visibility === 'public' ? `<button class="btn btn-sm btn-ghost" data-mod="private-transfer" data-id="${esc(t.id)}">${icon('eye')} Rendre privé</button>` : ''}
            <button class="btn btn-sm btn-danger" data-mod="del-transfer" data-id="${esc(t.id)}">${icon('trash')}</button>
          </div>
        </div>`;
      }).join('') : `<div class="empty-state"><div class="big">${icon('folder')}</div><h3>Aucun transfert</h3></div>`}</div>`;
    } else {
      pane = logs.length ? logs.map(l => `<div class="mod-row"><div class="mod-main"><div class="mod-title"><span class="pill">${esc(l.action || 'action')}</span> <b>${esc(l.target_label || l.target_id || '')}</b></div><span class="muted small">${esc(timeAgo(l.created_date))}${l.note ? ' · ' + esc(l.note) : ''}</span></div></div>`).join('')
        : `<div class="empty-state"><div class="big">${icon('list')}</div><h3>Aucune action enregistrée</h3></div>`;
    }

    $('#content').innerHTML = `
      <section class="hero"><div class="hero-grid"><div>
        <h1><span class="h-ic">${icon('shield')}</span> Modération</h1>
        <p class="sub">${openReports} signalement(s) ouvert(s). Gérez les signalements, les membres et les contenus publics de la plateforme.</p>
      </div><div class="hero-brand"><span class="lb">${D.brandSvg()}</span><div><h3>LinkDrop</h3><p>Administration & confiance.</p></div></div></div></section>
      <div class="stats-grid" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr));margin-bottom:16px">
        <div class="card stat"><div class="stat-top"><span class="stat-ic ic-red">${icon('flag')}</span><span class="stat-label">Signalements ouverts</span></div><div class="stat-value">${openReports}</div></div>
        <div class="card stat"><div class="stat-top"><span class="stat-ic ic-violet">${icon('users')}</span><span class="stat-label">Membres</span></div><div class="stat-value">${users.length}</div></div>
        <div class="card stat"><div class="stat-top"><span class="stat-ic ic-blue">${icon('send')}</span><span class="stat-label">Transferts</span></div><div class="stat-value">${transfers.length}</div></div>
        <div class="card stat"><div class="stat-top"><span class="stat-ic ic-amber">${icon('lock')}</span><span class="stat-label">Membres suspendus</span></div><div class="stat-value">${users.filter(u => u.suspended).length}</div></div>
      </div>
      <div class="card">
        <div class="tabs">
          <button class="${S.modTab === 'reports' ? 'on' : ''}" data-mtab="reports">${icon('flag')} Signalements (${openReports}/${reports.length})</button>
          <button class="${S.modTab === 'users' ? 'on' : ''}" data-mtab="users">${icon('users')} Membres (${users.length})</button>
          <button class="${S.modTab === 'content' ? 'on' : ''}" data-mtab="content">${icon('folder')} Contenus (${transfers.length})</button>
          <button class="${S.modTab === 'logs' ? 'on' : ''}" data-mtab="logs">${icon('list')} Journal</button>
        </div>
        ${pane}
      </div>`;

    $$('#content [data-mtab]').forEach(b => b.onclick = () => { S.modTab = b.dataset.mtab; drawModeration(); });
    $$('#content [data-mod]').forEach(b => b.onclick = async () => {
      const act = b.dataset.mod, id = b.dataset.id;
      try {
        await runModAction(act, id);
      } catch (e) { fail(e); }
    });
  }

  async function logMod(action, targetId, label, note) {
    try { await D.createEntity('ModerationLog', { action, target_id: targetId, target_label: label || '', note: note || '' }); } catch { }
  }

  async function runModAction(act, id) {
    const { reports, uMap, tMap } = DATA;
    const report = reports.find(r => r.id === id);
    const stamp = new Date().toISOString();
    if (act === 'resolve' || act === 'dismiss') {
      const status = act === 'resolve' ? 'resolved' : 'dismissed';
      await D.updateEntity('Report', id, { status, resolved_by: USER.id, resolved_at: stamp, resolved_note: status === 'resolved' ? 'Traité par ' + userName(USER) : 'Rejeté par ' + userName(USER) });
      await logMod(act + '_report', report?.target_id, report?.target_label || report?.reason, '');
      toast(status === 'resolved' ? 'Signalement traité' : 'Signalement rejeté');
    } else if (act === 'del-content' && report) {
      const target = tMap.get(report.target_id);
      if (report.target_type === 'transfer') {
        await D.serverFn(D.FN.deleteTransfer, { id: report.target_id });
        await logMod('delete_transfer', report.target_id, target?.title || '', 'Signalement ' + report.reason);
      } else if (report.target_type === 'comment') {
        await D.deleteEntity('Comment', report.target_id);
        await logMod('delete_comment', report.target_id, '', 'Signalement ' + report.reason);
      } else if (report.target_type === 'user') {
        await D.updateEntity('User', report.target_id, { suspended: true });
        await logMod('suspend_user', report.target_id, userName(uMap.get(report.target_id)), 'Signalement ' + report.reason);
      }
      await D.updateEntity('Report', id, { status: 'resolved', resolved_by: USER.id, resolved_at: stamp, resolved_note: 'Contenu retiré par ' + userName(USER) });
      toast('Contenu retiré et signalement clôturé');
    } else if (act === 'suspend') {
      const u = uMap.get(id); if (!u) return;
      await D.updateEntity('User', id, { suspended: !u.suspended });
      await logMod(u.suspended ? 'unsuspend_user' : 'suspend_user', id, userName(u), '');
      toast(u.suspended ? 'Membre réactivé' : 'Membre suspendu');
    } else if (act === 'role') {
      const u = uMap.get(id); if (!u) return;
      const role = u.role === 'admin' ? 'user' : 'admin';
      await D.updateEntity('User', id, { role });
      await logMod('set_role', id, userName(u), role);
      toast(role === 'admin' ? 'Membre promu administrateur' : 'Rôle admin retiré');
    } else if (act === 'del-user') {
      const u = uMap.get(id); if (!u) return;
      if (!confirm(`Supprimer définitivement le compte de ${userName(u)} ?`)) return;
      await D.deleteEntity('User', id);
      await logMod('delete_user', id, userName(u), '');
      toast('Compte supprimé');
    } else if (act === 'hide-transfer' || act === 'restore-transfer') {
      const t = tMap.get(id); if (!t) return;
      const status = act === 'hide-transfer' ? 'removed' : 'active';
      await D.serverFn(D.FN.updateTransfer, { id, status });
      await logMod(act, id, t.title || t.code, '');
      toast(status === 'removed' ? 'Transfert retiré du public' : 'Transfert restauré');
    } else if (act === 'private-transfer') {
      const t = tMap.get(id); if (!t) return;
      await D.serverFn(D.FN.updateTransfer, { id, visibility: 'private' });
      await logMod('private_transfer', id, t.title || t.code, '');
      toast('Transfert passé en privé');
    } else if (act === 'del-transfer') {
      const t = tMap.get(id); if (!t) return;
      if (!confirm(`Supprimer définitivement « ${t.title || t.code} » ?`)) return;
      await D.serverFn(D.FN.deleteTransfer, { id });
      await logMod('delete_transfer', id, t.title || t.code, '');
      toast('Transfert supprimé');
    }
    await loadModeration();
    drawModeration();
  }
})();
