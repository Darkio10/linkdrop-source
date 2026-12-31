/* ============================================================
   LinkDrop — Smart Dashboard (données réelles de l'API)
   ============================================================ */
(function () {
  'use strict';
  const D = window.LD;
  const { $, $$, icon, esc, fmtBytes, fmtNum, timeAgo, initials, daysAgo, dayKey, toast, sparkline } = D;

  let USER = null;
  let DATA = null;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  async function init() {
    try {
      USER = await D.renderShell('dashboard', { notifications: [] });
      renderSkeleton();
      DATA = await loadData();
      USER = window.LD_USER || USER;
      render();
    } catch (e) {
      if (e && (e.message === 'no token' || e.status === 401)) return; // redirection login en cours
      console.error('[dashboard]', e);
      const c = $('#content');
      if (c) c.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Impossible de charger le dashboard</h3><p>${esc(e.message)}</p><button class="btn btn-primary" onclick="location.reload()">${icon('refresh')} Réessayer</button></div>`;
    }
  }

  function renderSkeleton() {
    $('#content').innerHTML = `
      <section class="hero"><div class="hero-grid"><div>
        <div class="skeleton" style="height:42px;width:340px;max-width:80%"></div>
        <div class="skeleton" style="height:18px;width:420px;max-width:90%;margin-top:14px"></div>
      </div></div></section>
      <div class="stats-grid">${Array(4).fill('<div class="card" style="height:150px"><div class="skeleton" style="height:46px;width:46px;border-radius:14px"></div><div class="skeleton" style="height:34px;width:110px;margin-top:16px"></div></div>').join('')}</div>
      <div class="dash-grid">
        <div class="card" style="height:420px"></div><div class="card" style="height:420px"></div><div class="card" style="height:420px"></div>
      </div>`;
  }

  async function loadData() {
    const uid = USER.id;
    const mine = (name) => D.listEntity(name, { $or: [{ owner_id: uid }, { created_by_id: uid }] }).catch(() => []);
    const [transfers, files, downloads, favorites, sites, media, users, publicTransfers, notifications, playlists] = await Promise.all([
      mine('Transfer'),
      mine('SharedFile'),
      mine('DownloadEvent'),
      mine('Favorite'),
      mine('AiSite'),
      mine('MediaItem'),
      D.listEntity('User', {}).catch(() => []),
      D.listEntity('Transfer', { visibility: 'public', status: 'active' }, 'sort=-download_count').catch(() => []),
      D.loadNotifications(uid).catch(() => []),
      mine('Playlist').catch(() => []),
    ]);
    return { transfers, files, downloads, favorites, sites, media, users, publicTransfers, notifications, playlists };
  }

  /* ---------------- stats & séries ---------------- */
  function buildSeries() {
    const days = [];
    for (let i = 13; i >= 0; i--) days.push(daysAgo(i));
    const keys = days.map(d => d.toISOString().slice(0, 10));
    const counts = keys.map(() => 0);
    const index = new Map(keys.map((k, i) => [k, i]));
    const bump = iso => { const k = dayKey(iso); if (index.has(k)) counts[index.get(k)]++; };
    DATA.transfers.forEach(t => bump(t.created_date));
    DATA.downloads.forEach(e => bump(e.created_date || e.at));
    return counts;
  }
  function delta(series) {
    const last7 = series.slice(7).reduce((a, b) => a + b, 0);
    const prev7 = series.slice(0, 7).reduce((a, b) => a + b, 0);
    if (prev7 === 0) return last7 > 0 ? 100 : 0;
    return Math.round(((last7 - prev7) / prev7) * 1000) / 10;
  }

  function buildActivity() {
    const a = [];
    DATA.transfers.forEach(t => a.push({
      at: t.created_date, kind: 'transfer', icon: 'send', color: 'var(--grad)',
      html: `<b>Vous</b> avez créé le transfert <b>« ${esc(t.title || t.code)} »</b>`,
      href: '/transfers',
    }));
    DATA.downloads.forEach(e => a.push({
      at: e.created_date || e.at, kind: 'download', icon: 'download', color: 'linear-gradient(135deg,#2563eb,#06b6d4)',
      html: `Quelqu'un a téléchargé <b>${esc(e.file_name || 'un fichier')}</b>`,
      href: '/transfers',
    }));
    DATA.sites.forEach(s => a.push({
      at: s.created_date, kind: 'site', icon: 'sparkles', color: 'linear-gradient(135deg,#a855f7,#d946ef)',
      html: `Site généré dans l'<b>AI Studio</b> : « ${esc(s.title || 'Projet')} »`,
      href: '/studio/' + s.id,
    }));
    DATA.favorites.forEach(f => a.push({
      at: f.created_date, kind: 'fav', icon: 'bookmark', color: 'linear-gradient(135deg,#f59e0b,#f97316)',
      html: `<b>Vous</b> avez ajouté un élément à vos collections`,
      href: '/favorites',
    }));
    return a.filter(x => x.at).sort((x, y) => new Date(y.at) - new Date(x.at));
  }
  function buildNotifications() {
    return buildActivity().slice(0, 6).map(a => ({ text: a.html.replace(/<[^>]+>/g, ''), at: a.at, icon: a.icon, href: a.href }));
  }

  /* ---------------- rendu principal ---------------- */
  function render() {
    const first = (USER.display_name || USER.full_name || USER.email || '').split(' ')[0];
    const hour = new Date().getHours();
    const greet = hour < 18 ? 'Bonjour' : 'Bonsoir';
    const series = buildSeries();
    const d = delta(series);
    const storage = DATA.files.reduce((s, f) => s + (Number(f.size) || 0), 0);
    const favCount = DATA.favorites.length + (DATA.playlists?.length || 0);
    const memberCount = DATA.users.length;
    const sc = $('#sideCount');
    if (sc) sc.textContent = memberCount > 1 ? `${fmtNum(memberCount)} membres` : 'espace privé';

    const stats = [
      { label: 'Transferts', value: DATA.transfers.length, icon: 'send', cls: 'ic-violet', delta: d, series },
      { label: 'Téléchargements', value: DATA.downloads.length || DATA.transfers.reduce((s, t) => s + (t.download_count || 0), 0), icon: 'download', cls: 'ic-blue', delta: d, series: series.map((v, i) => Math.max(0, v - (i % 3))), color: '#60a5fa' },
      { label: 'Stockage utilisé', value: fmtBytes(storage), icon: 'database', cls: 'ic-pink', delta: null, series: series.map(v => v * 2), color: '#e879f9' },
      { label: 'Collections', value: favCount, icon: 'bookmark', cls: 'ic-amber', delta: null, series, color: '#fbbf24' },
    ];

    $('#content').innerHTML = `
      <!-- HERO -->
      <section class="hero">
        <div class="smoke"><span></span><span></span><span></span></div>
        <div class="hero-grid">
          <div>
            <h1><span class="h-ic">${icon('chart')}</span> Smart Dashboard</h1>
            <p class="sub">${greet}, ${esc(first)} 👋 Voici l’aperçu en temps réel de ton activité LinkDrop : transferts, téléchargements, sites IA et collections.</p>
          </div>
          <div class="hero-brand">
            <span class="lb">${D.brandSvg()}</span>
            <div><h3>LinkDrop</h3><p>Connectez-vous. Partagez. Explorez.</p></div>
          </div>
        </div>
      </section>

      <!-- STATS -->
      <section class="stats-grid">
        ${stats.map(s => `
          <div class="card stat">
            <div class="stat-top">
              <span class="stat-ic ${s.cls}">${icon(s.icon)}</span>
              <span class="stat-label">${s.label}</span>
              ${icon('arrowUpRight', 'stat-ext')}
            </div>
            <div class="stat-value">${s.value}</div>
            ${s.delta !== null ? `<span class="stat-delta ${s.delta < 0 ? 'down' : ''}">${icon('trendingUp')} ${s.delta >= 0 ? '+' : ''}${s.delta}% <span style="color:var(--faint);font-weight:600">7 j</span></span>` : `<span class="stat-delta" style="color:var(--faint)">${fmtBytes(storage)} / 5 Go</span>`}
            ${sparkline(s.series, s.color || '#a855f7')}
          </div>`).join('')}
      </section>

      <!-- 3 COLONNES -->
      <section class="dash-grid">
        <div class="card">
          <div class="card-head">
            <span class="ch-ic ic-violet">${icon('zap')}</span>
            <h3>Activité récente</h3>
            <a class="link" href="/transfers">Voir tout ${icon('arrowRight')}</a>
          </div>
          <div class="activity" id="activityList"></div>
        </div>

        <div class="card">
          <div class="card-head">
            <span class="ch-ic ic-pink">${icon('rocket')}</span>
            <h3>Actions rapides</h3>
          </div>
          <div class="qa">
            <button class="qa-btn primary" id="qaCreate">${icon('plus')} Créer un transfert <span class="arr">${icon('arrowRight')}</span></button>
            <a class="qa-btn" href="/media">${icon('cloud')} Téléverser un média <span class="arr">${icon('arrowRight')}</span></a>
            <a class="qa-btn" href="/import">${icon('link')} Importer depuis une URL <span class="arr">${icon('arrowRight')}</span></a>
            <a class="qa-btn" href="/studio">${icon('sparkles')} Ouvrir l’AI Studio <span class="arr">${icon('arrowRight')}</span></a>
          </div>
        </div>

        <div class="card">
          <div class="card-head">
            <span class="ch-ic ic-red">${icon('flame')}</span>
            <h3>Tendances</h3>
            <a class="link" href="/community?tab=trending">${icon('trendingUp')}</a>
          </div>
          <div id="trendList"></div>
        </div>
      </section>

      <!-- BAS : COLLECTIONS + IA -->
      <section class="dash-bottom">
        <div class="card">
          <div class="card-head">
            <span class="ch-ic ic-blue">${icon('bookmark')}</span>
            <h3>Mes collections</h3>
            <a class="link" href="/collections">Voir tout ${icon('arrowRight')}</a>
          </div>
          <div class="coll-grid" id="collGrid"></div>
        </div>

        <div class="card ai-card">
          <div class="ai-top">
            <span class="ai-robot">${robotSvg()}</span>
            <span class="ai-status"><span class="dot-live"></span> En ligne</span>
          </div>
          <h3>Assistant IA</h3>
          <p>Besoin d’aide pour un transfert, un import ou une idée de site ? L’assistant LinkDrop répond en direct.</p>
          <button class="ai-btn" id="openAi">${icon('sparkles')} Discuter avec l’IA ${icon('arrowRight')}</button>
        </div>
      </section>`;

    renderActivity();
    renderTrends();
    renderCollections();

    $('#qaCreate').onclick = openUploadModal;
    $('#openAi').onclick = () => $('#fab').click();
  }

  function renderActivity() {
    const list = buildActivity().slice(0, 7);
    const el = $('#activityList');
    if (!list.length) {
      el.innerHTML = `<div class="act-empty"><div class="big">${icon('zap')}</div>Aucune activité pour le moment.<br>Crée ton premier transfert pour lancer la machine 🚀</div>`;
      return;
    }
    el.innerHTML = list.map(a => `
      <a class="act-row" href="${a.href}">
        <span class="act-av" style="background:${a.color}">${icon(a.icon)}</span>
        <span class="act-body"><p>${a.html}</p></span>
        <span class="act-time">${timeAgo(a.at)}<span class="act-dot" style="background:${a.kind === 'download' ? 'var(--blue)' : a.kind === 'site' ? 'var(--p-3)' : 'var(--green)'}"></span></span>
      </a>`).join('');
  }

  function renderTrends() {
    const el = $('#trendList');
    const items = (DATA.publicTransfers || []).slice(0, 4);
    if (!items.length) {
      el.innerHTML = `<div class="act-empty" style="padding:22px 6px">
        <div class="big" style="width:54px;height:54px;border-radius:16px">${icon('flame')}</div>
        Aucun transfert public en tendance.<br>
        <a href="/transfers" style="color:var(--p-3);font-weight:700">Publie ton premier lien →</a>
      </div>`;
      return;
    }
    const grads = ['g1', 'g2', 'g3', 'g4'];
    el.innerHTML = items.map((t, i) => `
      <a class="trend-row" href="/t/${encodeURIComponent(t.code)}">
        <span class="trend-rank">${i + 1}</span>
        <span class="trend-thumb ${grads[i % grads.length]}">${icon('send')}</span>
        <span class="trend-body"><b>${esc(t.title || t.code)}</b><span>${fmtNum(t.download_count || 0)} téléchargements</span></span>
        ${icon('arrowRight', 'trend-go')}
      </a>`).join('');
  }

  function renderCollections() {
    const cats = { image: 0, video: 0, audio: 0, document: 0, archive: 0, other: 0 };
    DATA.files.forEach(f => { const c = f.category || 'other'; cats[c] = (cats[c] || 0) + 1; });
    const cards = [
      { key: 'image', label: 'Images', icon: 'image', g: 'g1', n: cats.image },
      { key: 'video', label: 'Vidéos', icon: 'film', g: 'g2', n: cats.video },
      { key: 'document', label: 'Documents', icon: 'file', g: 'g3', n: cats.document },
      { key: 'archive', label: 'Archives', icon: 'zip', g: 'g4', n: cats.archive + cats.audio + cats.other },
    ];
    $('#collGrid').innerHTML = cards.map(c => `
      <a class="coll" href="/files?cat=${c.key}">
        <div class="coll-cover ${c.g}">${icon(c.icon)}</div>
        <div class="coll-body">
          <div><b>${c.label}</b><br><span>${c.n} élément${c.n > 1 ? 's' : ''}</span></div>
          <span class="coll-ic">${icon('bookmark')}</span>
        </div>
      </a>`).join('');
  }

  function robotSvg() {
    return `<svg class="ai-robot" viewBox="0 0 80 80" fill="none">
      <defs><linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c4b5fd"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>
      <circle cx="40" cy="42" r="26" fill="url(#rb)"/>
      <rect x="24" y="34" width="32" height="20" rx="9" fill="#1a1030"/>
      <circle cx="33" cy="44" r="3.4" fill="#c084fc"/><circle cx="47" cy="44" r="3.4" fill="#c084fc"/>
      <path d="M40 16v-5" stroke="#c4b5fd" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="9" r="3.4" fill="#d946ef"/>
      <path d="M22 44h-6M64 44h-6" stroke="#c4b5fd" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  }

  /* ---------------- Modal création de transfert ---------------- */
  let pickedFiles = [];
  function openUploadModal() {
    pickedFiles = [];
    const m = D.openModal(`
      <div class="modal-head">
        <span class="stat-ic ic-violet" style="width:42px;height:42px;border-radius:13px">${icon('send')}</span>
        <h3>Créer un transfert</h3>
        <button class="x" data-close-modal>${icon('x')}</button>
      </div>
      <form id="upForm">
        <div class="dropzone" id="dz">
          <div class="dz-ic">${icon('upload')}</div>
          <b>Glisse tes fichiers ici</b>
          <p>ou clique pour parcourir · 100 Go max par fichier</p>
          <input type="file" id="fileInput" multiple hidden/>
        </div>
        <div id="fileList"></div>
        <div class="progress" id="upProg" style="display:none"><i></i></div>

        <div class="field"><label>Titre</label><input class="input" id="fTitle" placeholder="Ex. Projet vidéo — version finale"/></div>
        <div class="field"><label>Description (optionnel)</label><textarea class="textarea" id="fDesc" placeholder="Ce que contient le transfert…"></textarea></div>
        <div class="field-row">
          <div class="field"><label>Expiration du lien</label>
            <select class="select" id="fExpire"><option value="1">1 jour</option><option value="7" selected>7 jours</option><option value="30">30 jours</option><option value="0">Jamais</option></select>
          </div>
          <div class="field"><label>Limite de téléchargements</label><input class="input" id="fLimit" type="number" min="0" value="0" placeholder="0 = illimité"/></div>
        </div>
        <div class="field-row">
          <div class="field"><label>Mot de passe (optionnel)</label><input class="input" id="fPass" type="text" placeholder="Laisser vide = aucun"/></div>
          <div class="switch-row" style="margin-bottom:14px">
            <div><b>Lister publiquement</b><span>Visible sur la page Parcourir</span></div>
            <label class="switch"><input type="checkbox" id="fPublic"><i></i></label>
          </div>
        </div>
        <button class="btn btn-primary" type="submit" id="upSubmit" style="width:100%;padding:15px">${icon('rocket')} Créer le transfert</button>
      </form>`);

    const dz = $('#dz'), input = $('#fileInput'), list = $('#fileList');
    dz.onclick = () => input.click();
    input.onchange = () => addFiles(input.files);
    ['dragover', 'dragenter'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.add('drag'); }));
    ['dragleave', 'drop'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.remove('drag'); }));
    dz.addEventListener('drop', e => addFiles(e.dataTransfer.files));

    function addFiles(fl) {
      Array.from(fl || []).forEach(f => { if (!pickedFiles.some(x => x.name === f.name && x.size === f.size)) pickedFiles.push(f); });
      renderFiles();
    }
    function renderFiles() {
      list.innerHTML = pickedFiles.map((f, i) => `
        <div class="file-chip">${icon('file')}<span class="nm">${esc(f.name)} · ${fmtBytes(f.size)}</span>
          <button type="button" data-i="${i}" aria-label="Retirer">${icon('x')}</button></div>`).join('');
      $$('button[data-i]', list).forEach(b => b.onclick = () => { pickedFiles.splice(Number(b.dataset.i), 1); renderFiles(); });
    }

    $('#upForm').onsubmit = async (e) => {
      e.preventDefault();
      if (!pickedFiles.length) return toast('Ajoute au moins un fichier.', 'err');
      const btn = $('#upSubmit'); btn.disabled = true;
      const prog = $('#upProg'); prog.style.display = 'block';
      try {
        const uploaded = [];
        for (let i = 0; i < pickedFiles.length; i++) {
          const f = pickedFiles[i];
          prog.firstElementChild.style.width = Math.round((i / pickedFiles.length) * 70) + '%';
          const fd = new FormData(); fd.append('file', f, f.name);
          const res = await fetch(`/api/apps/${D.APP_ID}/integration-endpoints/Core/UploadPrivateFile`, {
            method: 'POST', headers: { Authorization: 'Bearer ' + localStorage.getItem('base44_access_token') }, body: fd,
          });
          const j = await res.json();
          if (!res.ok) throw new Error(j.message || 'Upload impossible');
          uploaded.push({ name: f.name, size: f.size, mime: f.type || 'application/octet-stream', file_uri: j.file_uri });
        }
        prog.firstElementChild.style.width = '85%';
        const days = Number($('#fExpire').value);
        const expiresAt = days ? new Date(Date.now() + days * 864e5).toISOString() : null;
        const t = await D.serverFn(D.FN.createTransfer, {
          files: uploaded,
          title: $('#fTitle').value.trim() || pickedFiles[0].name,
          description: $('#fDesc').value.trim(),
          visibility: $('#fPublic').checked ? 'public' : 'private',
          password: $('#fPass').value || null,
          expires_at: expiresAt,
          download_limit: Number($('#fLimit').value) || 0,
        });
        prog.firstElementChild.style.width = '100%';
        m.close();
        showSuccess(t);
      } catch (err) {
        console.error(err);
        toast(err.message || 'Erreur pendant la création', 'err', 5000);
        btn.disabled = false;
      }
    };
  }

  function showSuccess(t) {
    const url = location.origin + '/t/' + t.code;
    D.openModal(`
      <div class="modal-head"><span class="stat-ic ic-green" style="width:42px;height:42px;border-radius:13px">${icon('check')}</span>
        <h3>Transfert créé 🎉</h3><button class="x" data-close-modal>${icon('x')}</button></div>
      <p style="color:var(--muted);font-size:14px;line-height:1.6;margin:0 0 14px">Ton lien de téléchargement est prêt. Partage-le avec qui tu veux${t.has_password ? ' — il est protégé par mot de passe' : ''}.</p>
      <div class="file-chip" style="margin-bottom:16px">${icon('link')}<span class="nm" id="linkTxt">${esc(url)}</span>
        <button id="copyLink" title="Copier">${icon('copy')}</button></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <a class="btn btn-primary" href="/t/${encodeURIComponent(t.code)}" target="_blank" rel="noopener">${icon('external')} Ouvrir la page</a>
        <a class="btn btn-ghost" href="/transfers">${icon('send')} Mes transferts</a>
        <button class="btn btn-ghost" data-close-modal>Fermer</button>
      </div>`);
    $('#copyLink').onclick = async () => {
      try { await navigator.clipboard.writeText(url); toast('Lien copié !'); }
      catch { toast('Copie impossible — sélectionne le lien.', 'err'); }
    };
  }
})();
