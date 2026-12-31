/* ============================================================
   LinkDrop — AI Studio (liste + éditeur/preview/chat)
   Route unique : /studio et /studio/:siteId
   ============================================================ */
(function () {
  'use strict';
  const D = window.LD;
  const { $, $$, icon, esc, fmtNum, timeAgo, toast } = D;

  const EXTRA_FN = {
    submitSuggestion: '8591d70821f901c30d70d03fe550b4f4ffe294ff7fad70fb52b2e9a67323ceac',
  };
  const SITE_ID = (location.pathname.match(/^\/studio\/([^/]+)/) || [])[1]
    ? decodeURIComponent(location.pathname.match(/^\/studio\/([^/]+)/)[1]) : null;

  let user = null;

  document.addEventListener('DOMContentLoaded', async () => {
    try {
      user = await D.renderShell('studio', { notifications: [] });
      if (SITE_ID) await renderDetail(SITE_ID);
      else await renderList();
    } catch (e) {
      if (e && (e.message === 'no token' || e.status === 401)) return; // redirection login
      console.error('[studio]', e);
      const c = $('#content');
      if (c) c.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Erreur</h3><p>${esc(e.message)}</p><a class="btn btn-primary" href="/studio">${icon('arrowLeft')} Retour à l’AI Studio</a></div>`;
    }
  });

  /* ============================================================
     LISTE DES PROJETS
     ============================================================ */
  async function renderList() {
    $('#content').innerHTML = `
      <div class="studio-hero">
        <h1><span class="h-ic">${icon('sparkles')}</span> AI Studio</h1>
        <p>Décris ton idée : l’IA génère un site web complet, responsive et prêt à publier. Preview en direct, modifications par chat, export HTML — tout fonctionne ici.</p>
      </div>
      <div id="creditsSlot"></div>
      <div class="studio-grid">
        <div>
          <div class="card">
            <div class="card-head"><span class="ch-ic ic-violet">${icon('wand' in {} ? 'sparkles' : 'sparkles')}</span><h3>Nouveau projet</h3></div>
            <div class="field-row">
              <div class="field"><label>Type de projet</label>
                <select class="select" id="pType">
                  <option value="web">Site web / Landing</option>
                  <option value="saas">App SaaS / Dashboard</option>
                  <option value="portfolio">Portfolio</option>
                  <option value="shop">Boutique / E-commerce</option>
                  <option value="restaurant">Restaurant / Café</option>
                  <option value="event">Événement / Lancement</option>
                  <option value="mobile">App mobile (maquette)</option>
                  <option value="desktop">App desktop (maquette)</option>
                </select>
              </div>
              <div class="field"><label>Plateforme cible</label>
                <select class="select" id="pPlatform">
                  <option value="web">Navigateur web</option>
                  <option value="mobile">Mobile</option>
                  <option value="desktop">Desktop</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>Décris ton site</label>
              <textarea class="textarea" id="pPrompt" style="min-height:120px" placeholder="Ex. Un portfolio photographe sombre et élégant avec galerie plein écran, à propos et formulaire de contact…"></textarea>
              <div class="chips" id="promptChips">
                ${['Portfolio photographe', 'Restaurant gastronomique', 'Landing SaaS IA', 'Boutique streetwear', 'Événement gaming', 'Salle de sport'].map(c => `<button class="chip" type="button">${c}</button>`).join('')}
              </div>
            </div>
            <button class="btn btn-primary" id="createBtn" style="width:100%;padding:15px">${icon('sparkles')} Générer le projet</button>
          </div>

          <div class="card" style="margin-top:18px">
            <div class="card-head"><span class="ch-ic ic-pink">${icon('layers')}</span><h3>Mes sites</h3><span id="siteCount" class="tag"></span></div>
            <div id="sitesSlot"><div class="empty-state" style="padding:36px 20px"><div class="big">${icon('sparkles')}</div><h3>Chargement…</h3></div></div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:18px">
          <div class="card">
            <div class="card-head"><span class="ch-ic ic-blue">${icon('zap')}</span><h3>Comment ça marche ?</h3></div>
            <div class="tip"><span class="t-ic">${icon('message')}</span><div><b>1. Décris ton idée</b><p>Le plus de détails possible : activité, couleurs, sections, ambiance.</p></div></div>
            <div class="tip"><span class="t-ic">${icon('sparkles')}</span><div><b>2. L’IA génère le site</b><p>HTML/CSS/JS autonome, responsive, avec animations et contenu adapté.</p></div></div>
            <div class="tip"><span class="t-ic">${icon('bot')}</span><div><b>3. Modifie par chat</b><p>« Change la couleur en bleu », « Ajoute une section tarifs »… le site se met à jour.</p></div></div>
            <div class="tip"><span class="t-ic">${icon('globe')}</span><div><b>4. Publie ou exporte</b><p>Lien public immédiat ou fichier HTML à héberger où tu veux.</p></div></div>
          </div>
          <div class="card">
            <div class="card-head"><span class="ch-ic ic-amber">${icon('star')}</span><h3>Suggérer une fonctionnalité</h3></div>
            <div class="field"><input class="input" id="sTitle" placeholder="Ex. Hébergement de bots Discord"/></div>
            <div class="field"><textarea class="textarea" id="sDesc" style="min-height:80px" placeholder="Décris ce que la fonctionnalité doit faire…"></textarea></div>
            <button class="btn btn-ghost" id="sBtn" style="width:100%">${icon('send')} Envoyer la suggestion</button>
          </div>
        </div>
      </div>`;

    // chips
    $$('#promptChips .chip').forEach(c => c.onclick = () => { $('#pPrompt').value = c.textContent + ' : '; $('#pPrompt').focus(); });

    // crédits + sites en parallèle
    const [credits, sites] = await Promise.all([
      D.serverFn(D.FN.getAiCredits, {}).catch(() => ({ credits: 1000000, max: 1000000, cost: 10000 })),
      D.listEntity('AiSite', { $or: [{ owner_id: user.id }, { created_by_id: user.id }] }, 'sort=-updated_date').catch(() => []),
    ]);
    renderCredits(credits);
    renderSites(sites);

    $('#createBtn').onclick = createProject;
    $('#sBtn').onclick = submitSuggestion;
  }

  function renderCredits(c) {
    const pct = Math.max(2, Math.round((c.credits / c.max) * 100));
    const creations = Math.floor(c.credits / c.cost);
    $('#creditsSlot').innerHTML = `
      <div class="credits-card">
        <span class="stat-ic ic-violet" style="width:50px;height:50px;border-radius:15px">${icon('zap')}</span>
        <div><div class="c-num">${fmtNum(c.credits)}</div><div class="c-lbl">Crédits IA · coût ${fmtNum(c.cost)} / création</div></div>
        <div class="credits-bar"><i style="width:${pct}%"></i></div>
        <div class="credits-side"><b>${creations}</b> création${creations > 1 ? 's' : ''} possible${creations > 1 ? 's' : ''}<br>1 000 000 offerts / heure</div>
      </div>`;
  }

  function renderSites(sites) {
    const slot = $('#sitesSlot');
    $('#siteCount').textContent = sites.length ? `${sites.length} projet${sites.length > 1 ? 's' : ''}` : '';
    if (!sites.length) {
      slot.innerHTML = `<div class="empty-state"><div class="big">${icon('layers')}</div><h3>Aucun site pour le moment</h3><p>Décris ton projet ci-dessus : il apparaîtra ici avec un aperçu interactif, prêt à améliorer.</p></div>`;
      return;
    }
    slot.innerHTML = `<div class="sites-grid">${sites.map(s => `
      <div class="site-card" data-id="${s.id}">
        <div class="site-preview" data-open="${s.id}"><iframe title="${esc(s.title)}" loading="lazy"></iframe></div>
        <div class="site-body">
          <h4 title="${esc(s.title)}">${esc(s.title || 'Projet sans titre')}</h4>
          <div class="site-meta">
            <span class="tag">${esc(s.project_type || 'web')}</span>
            <span class="tag ${s.published ? 'ok' : 'off'}">${s.published ? '● Publié' : 'Brouillon'}</span>
            <span>v${s.version || 1}</span><span>· ${timeAgo(s.updated_date)}</span>
          </div>
          <div class="site-actions">
            <a class="btn btn-primary btn-sm" href="/studio/${s.id}">${icon('sparkles')} Ouvrir</a>
            ${s.published ? `<a class="btn btn-ghost btn-sm" href="/s/${s.id}" target="_blank" rel="noopener">${icon('external')} Voir</a>` : ''}
            <button class="btn btn-danger btn-sm" data-del="${s.id}" title="Supprimer">${icon('trash')}</button>
          </div>
        </div>
      </div>`).join('')}</div>`;

    // injecte le HTML dans les iframes (évite les problèmes d'attributs)
    $$('.site-card', slot).forEach(card => {
      const s = sites.find(x => x.id === card.dataset.id);
      const f = $('iframe', card);
      if (f && s?.html) f.srcdoc = s.html;
      $('.site-preview', card).onclick = () => location.href = '/studio/' + s.id;
      $('[data-del]', card).onclick = (e) => { e.stopPropagation(); confirmDelete(s); };
    });
  }

  async function createProject() {
    const prompt = $('#pPrompt').value.trim();
    if (prompt.length < 3) return toast('Décris ton site en quelques mots (3 caractères min.).', 'err');
    const btn = $('#createBtn');
    btn.disabled = true;
    btn.innerHTML = `<span class="skeleton" style="width:18px;height:18px;border-radius:50%"></span> Génération en cours…`;
    try {
      const r = await D.serverFn(D.FN.generateSite, {
        prompt,
        project_type: $('#pType').value,
        target_platform: $('#pPlatform').value,
      });
      if (r.status === 'no_credits') { toast('Plus de crédits cette heure-ci, réessaie dans quelques minutes.', 'err'); return; }
      toast('Site généré ✨');
      location.href = '/studio/' + r.site.id;
    } catch (e) {
      toast(e.message || 'La génération a échoué', 'err', 5000);
      btn.disabled = false;
      btn.innerHTML = `${icon('sparkles')} Générer le projet`;
    }
  }

  async function submitSuggestion() {
    const title = $('#sTitle').value.trim(), description = $('#sDesc').value.trim();
    if (!title || !description) return toast('Titre et description requis.', 'err');
    const btn = $('#sBtn'); btn.disabled = true;
    try {
      await D.serverFn(EXTRA_FN.submitSuggestion, { title, description });
      $('#sTitle').value = ''; $('#sDesc').value = '';
      toast('Suggestion envoyée, merci ! 💜');
    } catch (e) { toast(e.message, 'err'); }
    finally { btn.disabled = false; }
  }

  function confirmDelete(s) {
    const m = D.openModal(`
      <div class="modal-head"><span class="stat-ic ic-red" style="width:42px;height:42px;border-radius:13px">${icon('trash')}</span>
        <h3>Supprimer « ${esc(s.title || 'ce site')} » ?</h3></div>
      <p style="color:var(--muted);font-size:14px;line-height:1.6;margin:0 0 18px">Cette action est définitive. Le site et son aperçu seront supprimés.</p>
      <div style="display:flex;gap:10px;justify-content:flex-end">
        <button class="btn btn-ghost" data-close-modal>Annuler</button>
        <button class="btn btn-danger" id="confirmDel">${icon('trash')} Supprimer</button>
      </div>`);
    $('#confirmDel').onclick = async () => {
      try {
        await D.api(`entities/AiSite/${s.id}`, { method: 'DELETE' });
        m.close(); toast('Projet supprimé.');
        const card = document.querySelector(`.site-card[data-id="${s.id}"]`);
        card?.remove();
        if (!document.querySelectorAll('.site-card').length) renderList();
      } catch (e) { toast(e.message, 'err'); }
    };
  }

  /* ============================================================
     DÉTAIL / ÉDITEUR
     ============================================================ */
  async function renderDetail(id) {
    $('#content').innerHTML = `<div class="empty-state"><div class="big">${icon('loader' in {} ? 'refresh' : 'refresh')}</div><h3>Ouverture du studio…</h3></div>`;
    let site;
    try { site = await D.api(`entities/AiSite/${id}`); }
    catch (e) {
      $('#content').innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Projet introuvable</h3><p>Ce projet n’existe pas ou a été supprimé.</p><a class="btn btn-primary" href="/studio">${icon('arrowLeft')} Retour à l’AI Studio</a></div>`;
      return;
    }
    const credits = await D.serverFn(D.FN.getAiCredits, {}).catch(() => null);

    $('#content').innerHTML = `
      <a href="/studio" class="back-link">${icon('arrowLeft')} Tous mes projets</a>
      <div class="studio-hero" style="margin-bottom:14px">
        <div style="min-width:0;flex:1">
          <h1 style="font-size:27px">${esc(site.title || 'Projet')}</h1>
          <p style="margin-top:6px">
            <span class="tag">${esc(site.project_type || 'web')}</span>
            <span class="tag">${esc(site.target_platform || 'web')}</span>
            <span class="tag ${site.published ? 'ok' : 'off'}">${site.published ? '● Publié' : 'Brouillon'}</span>
            Version ${site.version || 1} · modifié ${timeAgo(site.updated_date)}
          </p>
        </div>
        <div style="display:flex;gap:9px;flex-wrap:wrap">
          <button class="btn btn-ghost btn-sm" id="btnHtml">${icon('download')} HTML</button>
          <button class="btn btn-ghost btn-sm" id="btnCopy">${icon('copy')} Copier</button>
          <button class="btn btn-danger btn-sm" id="btnDel">${icon('trash')}</button>
          <button class="btn btn-primary btn-sm" id="btnPublish">${site.published ? icon('external') + ' Ouvrir le site' : icon('globe') + ' Publier'}</button>
        </div>
      </div>

      <div class="studio-detail">
        <div class="card" style="padding:0;overflow:hidden">
          <div class="preview-bar">
            <div class="device-group" id="devices">
              <button data-w="100%" class="on" title="Desktop">${icon('monitor')}</button>
              <button data-w="820px" title="Tablette">${icon('tablet')}</button>
              <button data-w="390px" title="Mobile">${icon('smartphone')}</button>
            </div>
            <button class="btn btn-ghost btn-sm" id="btnReload" style="margin-left:auto">${icon('refresh')} Recharger</button>
            <a class="btn btn-ghost btn-sm" href="/s/${site.id}" target="_blank" rel="noopener">${icon('external')} Onglet</a>
          </div>
          <div class="preview-frame"><div class="frame-box" id="frameBox"><iframe id="previewFrame" title="Aperçu"></iframe></div></div>
        </div>

        <div class="card side-panel">
          <div class="tabs">
            <button class="on" data-tab="chat">${icon('bot')} Chat IA</button>
            <button data-tab="code">${icon('code')} Code</button>
            <button data-tab="log">${icon('clock')} Activité</button>
          </div>

          <div class="tab-pane on" data-pane="chat">
            <div class="chat-box" id="chatBox"></div>
            <div class="chips" id="quickChips" style="margin:0 0 8px">
              ${['Rends le design plus moderne', 'Change la couleur principale en violet', 'Ajoute une section tarifs', 'Ajoute une FAQ', 'Améliore le texte du hero'].map(c => `<button class="chip" type="button">${c}</button>`).join('')}
            </div>
            <div class="chat-input">
              <textarea class="textarea" id="chatInput" placeholder="Demande une modification… (Entrée pour envoyer)"></textarea>
              <button class="chat-send" id="chatSend">${icon('send')}</button>
            </div>
          </div>

          <div class="tab-pane" data-pane="code">
            <textarea class="code-area" id="codeArea" spellcheck="false"></textarea>
            <button class="btn btn-primary" id="applyCode" style="margin-top:10px">${icon('check')} Appliquer le code</button>
          </div>

          <div class="tab-pane" data-pane="log"><div class="log-list" id="logList"></div></div>
        </div>
      </div>`;

    const frame = $('#previewFrame');
    const codeArea = $('#codeArea');
    codeArea.value = site.html || '';
    frame.srcdoc = site.html || '<html><body style="display:grid;place-items:center;height:100vh;font-family:sans-serif;color:#888">Aucun contenu</body></html>';

    // chat initial
    const chatBox = $('#chatBox');
    addChat('ai', `Ton site « ${site.title} » est prêt ! Décris une modification et je l’applique immédiatement (couleurs, textes, sections…).`);

    // tabs
    $$('.tabs button').forEach(b => b.onclick = () => {
      $$('.tabs button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      $$('.tab-pane').forEach(p => p.classList.toggle('on', p.dataset.pane === b.dataset.tab));
      if (b.dataset.tab === 'code') codeArea.value = site.html || '';
      if (b.dataset.tab === 'log') renderLog(site);
    });

    // devices
    $$('#devices button').forEach(b => b.onclick = () => {
      $$('#devices button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      $('#frameBox').style.width = b.dataset.w;
    });
    $('#btnReload').onclick = () => { frame.srcdoc = site.html || ''; toast('Aperçu rechargé', 'info', 1400); };

    // chat
    $('#chatSend').onclick = sendChat;
    $('#chatInput').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(); } });
    $$('#quickChips .chip').forEach(c => c.onclick = () => { $('#chatInput').value = c.textContent; sendChat(); });

    async function sendChat() {
      const input = $('#chatInput');
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      // Historique construit AVANT la bulle d'attente pour que le dernier
      // message soit bien l'instruction utilisateur.
      const history = $$('#chatBox .msg').map(m => ({ role: m.classList.contains('me') ? 'user' : 'assistant', content: $('.bubble', m)?.textContent || '' }));
      history.push({ role: 'user', content: text });
      addChat('me', text);
      const sendBtn = $('#chatSend'); sendBtn.disabled = true;
      const wait = addChat('ai', '…');
      try {
        const r = await D.serverFn(D.FN.siteChat, { site_id: site.id, messages: history });
        site = r.site || site;
        wait.querySelector('.bubble').textContent = r.reply || 'Modification appliquée.';
        frame.srcdoc = site.html || '';
        codeArea.value = site.html || '';
        updateMeta(site);
        toast('Site mis à jour ✨');
      } catch (e) {
        wait.querySelector('.bubble').textContent = 'Erreur : ' + e.message;
      } finally { sendBtn.disabled = false; }
    }
    function addChat(who, text) {
      const el = document.createElement('div');
      el.className = 'msg ' + who;
      el.innerHTML = `<span class="m-av">${who === 'ai' ? icon('bot') : esc((user?.display_name || 'M')[0] || 'M')}</span><div class="bubble"></div>`;
      el.querySelector('.bubble').textContent = text;
      chatBox.appendChild(el); chatBox.scrollTop = chatBox.scrollHeight;
      return el;
    }

    // code apply
    $('#applyCode').onclick = async () => {
      const html = codeArea.value;
      const btn = $('#applyCode'); btn.disabled = true;
      try {
        const updated = await D.api(`entities/AiSite/${site.id}`, {
          method: 'PUT',
          body: JSON.stringify({ ...site, html, updated_date: new Date().toISOString() }),
        });
        site = updated; frame.srcdoc = html; updateMeta(site);
        toast('Code appliqué à l’aperçu.');
      } catch (e) { toast(e.message, 'err'); }
      finally { btn.disabled = false; }
    };

    // publish
    $('#btnPublish').onclick = async () => {
      if (site.published) { window.open('/s/' + site.id, '_blank', 'noopener'); return; }
      const btn = $('#btnPublish'); btn.disabled = true;
      try {
        const r = await D.serverFn(D.FN.setPublished, { site_id: site.id, published: true });
        site = r.site || { ...site, published: true };
        updateMeta(site);
        toast('Site publié 🎉');
        window.open('/s/' + site.id, '_blank', 'noopener');
      } catch (e) { toast(e.message, 'err'); btn.disabled = false; }
    };

    // download / copy
    $('#btnHtml').onclick = () => {
      const blob = new Blob([site.html || ''], { type: 'text/html' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = (site.title || 'linkdrop-site').replace(/[^\w -]/g, '') + '.html';
      a.click(); URL.revokeObjectURL(a.href);
    };
    $('#btnCopy').onclick = async () => {
      try { await navigator.clipboard.writeText(site.html || ''); toast('Code HTML copié !'); }
      catch { toast('Copie impossible.', 'err'); }
    };
    $('#btnDel').onclick = () => confirmDeleteDetail(site);
  }

  function updateMeta(site) {
    const pub = document.querySelector('.studio-hero .tag.ok, .studio-hero .tag.off');
    const tags = document.querySelectorAll('.studio-hero .tag');
    if (tags[2]) { tags[2].className = 'tag ' + (site.published ? 'ok' : 'off'); tags[2].textContent = site.published ? '● Publié' : 'Brouillon'; }
    const btn = $('#btnPublish');
    if (btn) btn.innerHTML = site.published ? icon('external') + ' Ouvrir le site' : icon('globe') + ' Publier';
  }

  function renderLog(site) {
    const el = $('#logList');
    const log = Array.isArray(site.activity_log) ? site.activity_log : [];
    const fallback = [
      { label: 'Projet créé', detail: site.prompt || '', status: 'done', timestamp: site.created_date },
      { label: 'Génération du site', detail: `${(site.html || '').length} caractères de HTML/CSS/JS`, status: 'done', timestamp: site.created_date },
      ...(site.published ? [{ label: 'Site publié', detail: `Accessible sur /s/${site.id}`, status: 'done', timestamp: site.updated_date }] : []),
    ];
    const rows = log.length ? log : fallback;
    el.innerHTML = rows.slice().reverse().map(l => `
      <div class="log-row">
        <span class="log-dot" style="background:${l.status === 'failed' ? 'var(--red)' : l.status === 'running' ? 'var(--p-3)' : 'var(--green)'}"></span>
        <div style="min-width:0"><b>${esc(l.label || 'Étape')}</b><p>${esc(l.detail || '')}</p><time>${timeAgo(l.timestamp)}</time></div>
      </div>`).join('');
  }

  function confirmDeleteDetail(site) {
    const m = D.openModal(`
      <div class="modal-head"><span class="stat-ic ic-red" style="width:42px;height:42px;border-radius:13px">${icon('trash')}</span>
        <h3>Supprimer ce projet ?</h3></div>
      <p style="color:var(--muted);font-size:14px;line-height:1.6;margin:0 0 18px">Définitivement. Pense à exporter le HTML avant.</p>
      <div style="display:flex;gap:10px;justify-content:flex-end">
        <a class="btn btn-ghost" href="/studio">Annuler</a>
        <button class="btn btn-danger" id="confirmDel2">${icon('trash')} Supprimer</button>
      </div>`);
    $('#confirmDel2').onclick = async () => {
      try { await D.api(`entities/AiSite/${site.id}`, { method: 'DELETE' }); location.href = '/studio'; }
      catch (e) { toast(e.message, 'err'); }
    };
  }
})();
