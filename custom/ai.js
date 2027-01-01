/* ============================================================
   LinkDrop — Assistant IA conversationnel
   - Passerelle serveur OpenRouter (/api/social/ai/*)
   - Historique, streaming SSE, Markdown sécurisé, coloration, copie
   - Aucune clé d'API dans le navigateur
   ============================================================ */
(function () {
  'use strict';
  const D = window.LD;
  const { $, $$, icon, esc, social, toast, timeAgo, initials } = D;
  const TOKEN_KEY = 'base44_access_token';
  const authToken = () => (D.token ? D.token() : (() => { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } })());
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  /* ============================================================
     Markdown sécurisé + coloration syntaxique (sans dépendance)
     ============================================================ */
  const escHtml = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const JS_KEYWORDS = 'const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|class|extends|new|this|super|import|export|from|default|async|await|try|catch|finally|throw|typeof|instanceof|in|of|void|delete|null|undefined|true|false|static|yield|interface|type|enum|implements|public|private|protected|readonly|declare';
  const PY_KEYWORDS = 'def|class|return|if|elif|else|for|while|in|not|and|or|is|None|True|False|import|from|as|with|try|except|finally|raise|lambda|pass|break|continue|yield|global|nonlocal|assert|async|await|del|print';
  const SQL_KEYWORDS = 'SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|ALTER|DROP|JOIN|LEFT|RIGHT|INNER|OUTER|ON|AND|OR|NOT|NULL|ORDER|BY|GROUP|LIMIT|OFFSET|AS|PRIMARY|KEY|INDEX|DISTINCT|HAVING|LIKE|IN|IS|EXISTS|UNION|ALL|ASC|DESC|BETWEEN|CASE|WHEN|THEN|ELSE|END|DEFAULT|CONSTRAINT|REFERENCES';
  const BASH_KEYWORDS = 'if|then|else|elif|fi|for|do|done|while|case|esac|function|in|export|local|return|exit|echo|printf|read|cd|sudo|npm|node|curl|git|grep|cat|ls|mkdir|rm|cp|mv|chmod|source|set';

  const HL_GRAMMARS = {
    js: {
      alias: ['js', 'javascript', 'jsx', 'ts', 'typescript', 'tsx', 'mjs', 'cjs', 'node'],
      rules: [
        ['tok-c', '\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*'],
        ['tok-s', '"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'|`(?:\\\\.|[^`\\\\])*`'],
        ['tok-n', '\\b(?:0x[\\da-fA-F]+|\\d+(?:\\.\\d+)?)\\b'],
        ['tok-k', '\\b(?:' + JS_KEYWORDS + ')\\b'],
        ['tok-f', '\\b[A-Za-z_$][\\w$]*(?=\\s*\\()'],
        ['tok-p', '[{}()\\[\\];,.:?]'],
      ],
    },
    python: {
      alias: ['py', 'python', 'python3'],
      rules: [
        ['tok-c', '#[^\\n]*'],
        ['tok-s', '"""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\'|"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\''],
        ['tok-d', '@[\\w.]+'],
        ['tok-n', '\\b\\d+(?:\\.\\d+)?\\b'],
        ['tok-k', '\\b(?:' + PY_KEYWORDS + ')\\b'],
        ['tok-f', '\\b[A-Za-z_]\\w*(?=\\s*\\()'],
      ],
    },
    html: {
      alias: ['html', 'xml', 'svg', 'vue'],
      rules: [
        ['tok-c', '<!--[\\s\\S]*?-->'],
        ['tok-k', '<!DOCTYPE[^>]*>|<\\/?[A-Za-z][\\w:-]*'],
        ['tok-p', '\\/?>'],
        ['tok-a', '[A-Za-z_:][\\w:.-]*(?=\\s*=)'],
        ['tok-s', '"[^"]*"|\'[^\']*\''],
      ],
    },
    css: {
      alias: ['css', 'scss', 'sass', 'less'],
      rules: [
        ['tok-c', '\\/\\*[\\s\\S]*?\\*\\/'],
        ['tok-s', '"[^"\\n]*"|\'[^\'\\n]*\''],
        ['tok-k', '@[\\w-]+'],
        ['tok-a', '[-A-Za-z]+(?=\\s*:)'],
        ['tok-n', '\\b\\d+(?:\\.\\d+)?(?:px|rem|em|%|vh|vw|s|ms|deg|fr)?\\b'],
        ['tok-d', '#[0-9a-fA-F]{3,8}\\b'],
      ],
    },
    json: {
      alias: ['json', 'jsonc'],
      rules: [
        ['tok-c', '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/'],
        ['tok-a', '"(?:\\\\.|[^"\\\\\\n])*"(?=\\s*:)'],
        ['tok-s', '"(?:\\\\.|[^"\\\\\\n])*"'],
        ['tok-k', '\\b(?:true|false|null)\\b'],
        ['tok-n', '-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b'],
        ['tok-p', '[{}\\[\\],:]'],
      ],
    },
    bash: {
      alias: ['sh', 'bash', 'shell', 'zsh', 'console', 'terminal'],
      rules: [
        ['tok-c', '#[^\\n]*'],
        ['tok-s', '"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\''],
        ['tok-v', '\\$\\{[^}]+\\}|\\$[A-Za-z_]\\w*|\\$\\d+'],
        ['tok-k', '\\b(?:' + BASH_KEYWORDS + ')\\b'],
        ['tok-a', '(?:^|\\s)-{1,2}[A-Za-z][\\w-]*'],
        ['tok-n', '\\b\\d+(?:\\.\\d+)?\\b'],
      ],
    },
    sql: {
      alias: ['sql', 'mysql', 'postgres', 'postgresql', 'sqlite'],
      flags: 'i',
      rules: [
        ['tok-c', '--[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/'],
        ['tok-s', "'(?:''|[^'])*'"],
        ['tok-n', '\\b\\d+(?:\\.\\d+)?\\b'],
        ['tok-k', '\\b(?:' + SQL_KEYWORDS + ')\\b'],
        ['tok-f', '\\b[A-Za-z_]\\w*(?=\\s*\\()'],
      ],
    },
  };
  const HL_LOOKUP = {};
  const HL_COMPILED = {};
  Object.keys(HL_GRAMMARS).forEach(key => {
    HL_GRAMMARS[key].alias.forEach(a => { HL_LOOKUP[a] = key; });
    const g = HL_GRAMMARS[key];
    const parts = g.rules.map(([, re]) => '(' + re + ')');
    const classes = g.rules.map(([cls]) => cls);
    HL_COMPILED[key] = { re: new RegExp(parts.join('|'), 'g' + (g.flags || '')), classes };
  });

  function highlight(code, lang) {
    const raw = String(code == null ? '' : code);
    const key = HL_LOOKUP[String(lang || '').toLowerCase()];
    if (!key) return escHtml(raw);
    const { re, classes } = HL_COMPILED[key];
    re.lastIndex = 0;
    let out = '';
    let last = 0;
    let m;
    while ((m = re.exec(raw))) {
      if (m.index > last) out += escHtml(raw.slice(last, m.index));
      let gi = 0;
      for (let k = 1; k < m.length; k++) { if (m[k] !== undefined) { gi = k - 1; break; } }
      const cls = classes[gi] || 'tok-p';
      if (!m[0].length) { re.lastIndex++; continue; }
      out += `<span class="${cls}">${escHtml(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    if (last < raw.length) out += escHtml(raw.slice(last));
    return out || escHtml(raw);
  }

  function inlineFmt(raw) {
    let s = escHtml(raw);
    s = s.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, (m, label, url) => {
      const href = url.replace(/&amp;/g, '&');
      if (!/^https?:\/\//i.test(href)) return label;
      return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    });
    s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/__([^_\n]+)__/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
    s = s.replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
    s = s.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, (m, p, url) => `${p}<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`);
    return s.replace(/\n/g, '<br>');
  }

  function renderInline(text) {
    const s = String(text == null ? '' : text);
    const re = /`([^`\n]+)`/g;
    let out = '';
    let last = 0;
    let m;
    while ((m = re.exec(s))) {
      if (m.index > last) out += inlineFmt(s.slice(last, m.index));
      out += `<code class="aid-ic">${escHtml(m[1])}</code>`;
      last = re.lastIndex;
    }
    if (last < s.length) out += inlineFmt(s.slice(last));
    return out;
  }

  function codeBlockHtml(code, lang) {
    const cleanLang = String(lang || '').trim().toLowerCase().split(/\s+/)[0].slice(0, 24);
    const label = cleanLang || 'code';
    const clsLang = cleanLang.replace(/[^a-z0-9+#._-]/g, '');
    const text = String(code == null ? '' : code).replace(/\n$/, '');
    return `<div class="aid-code"><div class="aid-code-head"><span class="aid-code-lang">${escHtml(label)}</span><button type="button" class="aid-code-copy" data-copy-code title="Copier le code">${icon('copy')}<span>Copier</span></button></div><pre><code${clsLang ? ` class="language-${escHtml(clsLang)}"` : ''}>${highlight(text, cleanLang)}</code></pre></div>`;
  }

  function splitTableRow(line) {
    let s = line.trim();
    if (s.startsWith('|')) s = s.slice(1);
    if (s.endsWith('|')) s = s.slice(0, -1);
    return s.split('|').map(c => c.trim());
  }

  function renderMarkdown(src) {
    const text = String(src == null ? '' : src).replace(/\r\n?/g, '\n');
    const lines = text.split('\n');
    let html = '';
    let i = 0;
    let inCode = false;
    let codeLang = '';
    let codeLines = [];
    let para = [];
    let list = null; // { tag, items: [] }
    let quote = [];

    const flushPara = () => { if (para.length) { html += `<p>${renderInline(para.join('\n'))}</p>`; para = []; } };
    const flushList = () => { if (list) { html += `<${list.tag}>${list.items.map(it => `<li>${renderInline(it)}</li>`).join('')}</${list.tag}>`; list = null; } };
    const flushQuote = () => { if (quote.length) { html += `<blockquote>${quote.map(q => `<p>${renderInline(q)}</p>`).join('')}</blockquote>`; quote = []; } };
    const flushAll = () => { flushPara(); flushList(); flushQuote(); };

    while (i < lines.length) {
      const line = lines[i];
      if (inCode) {
        if (/^\s*```\s*$/.test(line)) {
          html += codeBlockHtml(codeLines.join('\n'), codeLang);
          inCode = false; codeLang = ''; codeLines = [];
        } else {
          codeLines.push(line);
        }
        i++;
        continue;
      }
      const fence = /^\s*```([^`]*)$/.exec(line);
      if (fence) {
        flushAll();
        inCode = true;
        codeLang = fence[1].trim();
        codeLines = [];
        i++;
        continue;
      }
      if (!line.trim()) {
        flushAll();
        i++;
        continue;
      }
      const heading = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(line);
      if (heading) {
        flushAll();
        const n = heading[1].length;
        html += `<h${n}>${renderInline(heading[2])}</h${n}>`;
        i++;
        continue;
      }
      if (/^\s*([-*_])(?:\s*\1){2,}\s*$/.test(line)) {
        flushAll();
        html += '<hr/>';
        i++;
        continue;
      }
      const bq = /^\s*>\s?(.*)$/.exec(line);
      if (bq) {
        flushPara(); flushList();
        quote.push(bq[1]);
        i++;
        continue;
      }
      const li = /^\s*([-*+]|\d+[.)])\s+(.*)$/.exec(line);
      if (li) {
        flushPara(); flushQuote();
        const tag = /\d/.test(li[1]) ? 'ol' : 'ul';
        if (list && list.tag !== tag) flushList();
        if (!list) list = { tag, items: [] };
        list.items.push(li[2]);
        i++;
        continue;
      }
      // Tableau Markdown (en-tête + ligne de séparation)
      if (line.includes('|') && i + 1 < lines.length && /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)+\|?\s*$/.test(lines[i + 1])) {
        flushAll();
        const head = splitTableRow(line);
        const align = splitTableRow(lines[i + 1]).map(c => /^:-+:$/.test(c) ? 'center' : /-+:$/.test(c) ? 'right' : '');
        let rows = '';
        i += 2;
        while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
          const cells = splitTableRow(lines[i]);
          rows += `<tr>${head.map((_, ci) => `<td${align[ci] ? ` style="text-align:${align[ci]}"` : ''}>${renderInline(cells[ci] || '')}</td>`).join('')}</tr>`;
          i++;
        }
        html += `<div class="aid-table-wrap"><table class="aid-table"><thead><tr>${head.map((h, ci) => `<th${align[ci] ? ` style="text-align:${align[ci]}"` : ''}>${renderInline(h)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
        continue;
      }
      // Paragraphe
      flushList(); flushQuote();
      para.push(line);
      i++;
    }
    if (inCode) html += codeBlockHtml(codeLines.join('\n'), codeLang);
    flushAll();
    return html || '';
  }

  /* ============================================================
     État & utilitaires
     ============================================================ */
  let ME = null;
  const state = {
    status: { configured: false, provider: 'none', model: '', label: 'Vérification…' },
    conversations: [],
    currentId: null,
    messages: [],
    busy: false,
    loading: false,
    abort: null,
    runId: 0,
    filter: '',
  };
  const els = {};
  let renderScheduled = false;

  const SUGGESTIONS = [
    { icon: 'code', title: 'Écrire du code', text: 'Donne-moi un exemple de fonction JavaScript pour trier un tableau d\'objets par date.', desc: 'Exemples, correction de bugs, explications' },
    { icon: 'sparkles', title: 'Rédiger un texte', text: 'Rédige une publication engageante pour présenter LinkDrop et ses communautés.', desc: 'Posts, descriptions, idées de contenu' },
    { icon: 'link', title: 'Comprendre LinkDrop', text: 'Comment fonctionnent les transferts de fichiers et les liens de partage sur LinkDrop ?', desc: 'Transferts, communautés, AI Studio' },
    { icon: 'layers', title: 'Structurer un projet', text: 'Propose-moi un plan étape par étape pour lancer une petite communauté en ligne.', desc: 'Plans, checklists, méthodes' },
    { icon: 'database', title: 'Bases de données', text: 'Comment LinkDrop stocke et retrouve les fichiers partagés ?', desc: 'Stockage, uploads, téléchargement' },
    { icon: 'calendar', title: 'Événements', text: 'Propose-moi comment organiser des événements communautaires sur LinkDrop ?', desc: 'Calendrier, RSVP' },
    { icon: 'message', title: 'Messages', text: 'Comment fonctionnent les salons de discussion en temps réel ?', desc: 'WebSocket, salons' },
    { icon: 'wand', title: 'IA Studio', text: 'Quelles sont les fonctionnalités de l’IA Studio ?', desc: 'Sites générés, hébergement' },
    { icon: 'rocket', title: 'Transferts', text: 'Comment créer un transfert de fichiers entre deux membres ?', desc: 'Transferts, liens' },
    { icon: 'globe', title: 'Communautés', text: 'Comment rejoindre et créer des communautés ?', desc: 'Communautés, rôles' },
    { icon: 'file', title: 'Fichiers', text: 'Comment partager un fichier sans le déplacer ?', desc: 'Fichiers, partage' },
    { icon: 'zap', title: 'Performance', text: 'Quels sont les meilleurs réglages pour un site LinkDrop performant ?', desc: 'Performance, cache' },
  ];

  const fail = e => toast(e?.message || 'Une erreur est survenue', 'err');
  const shortModel = m => String(m || '').split('/').pop();
  const lastAssistantIndex = () => {
    for (let i = state.messages.length - 1; i >= 0; i--) if (state.messages[i].role === 'assistant') return i;
    return -1;
  };
  const scrollBottom = (force) => {
    const t = els.thread;
    if (!t) return;
    const near = t.scrollHeight - t.scrollTop - t.clientHeight < 180;
    if (force || near) t.scrollTop = t.scrollHeight;
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  async function init() {
    document.body.classList.add('ld-ai-page');
    try {
      ME = await D.renderShell('assistant');
      renderLayout();
      bindEvents();
      updateStatusUi();
      renderThread();
      try {
        const st = await social('ai/status');
        state.status = { configured: !!st.configured, provider: st.provider || 'none', model: st.model || '', label: st.label || '' };
        updateStatusUi();
        renderThread();
      } catch (e) {
        state.status = { configured: false, provider: 'none', model: '', label: 'Indisponible' };
        updateStatusUi();
      }
      await loadConversations();
      const wanted = new URLSearchParams(location.search).get('c');
      if (wanted) await openConversation(wanted, true);
    } catch (e) {
      if (e && (e.message === 'no token' || e.status === 401)) return;
      console.error('[ai]', e);
      const c = $('#content');
      if (c) c.innerHTML = `<div class="empty-state"><div class="big">${icon('alert')}</div><h3>Impossible de charger l'assistant</h3><p>${esc(e.message || 'Erreur inconnue')}</p><button class="btn btn-primary" onclick="location.reload()">${icon('refresh')} Réessayer</button></div>`;
    }
  }

  function renderLayout() {
    const c = $('#content');
    c.innerHTML = `
      <div class="page-head aid-head">
        <div>
          <h1>Assistant IA</h1>
          <p>Posez vos questions, rédigez vos contenus et générez du code avec l'IA conversationnelle de LinkDrop.</p>
        </div>
        <div class="page-head-actions">
          <span class="aid-status-pill" id="aidStatusPill"><i></i><span id="aidStatusText">Vérification…</span></span>
          <button type="button" class="btn btn-ghost btn-sm aid-hist-toggle" id="aidHistBtn">${icon('message')} Historique</button>
        </div>
      </div>
      <div class="aid-layout">
        <div class="aid-hist-backdrop" id="aidHistBackdrop"></div>
        <aside class="aid-history" id="aidHistory" aria-label="Historique des conversations">
          <div class="aid-hist-head">
            <button type="button" class="btn btn-primary aid-new-btn" id="aidNewBtn">${icon('plus')} Nouvelle conversation</button>
            <button type="button" class="icon-btn aid-hist-close" id="aidHistClose" aria-label="Fermer l'historique">${icon('x')}</button>
          </div>
          <div class="aid-hist-search">
            ${icon('search')}
            <input type="text" id="aidConvSearch" placeholder="Rechercher une conversation…" autocomplete="off"/>
          </div>
          <div class="aid-conv-list" id="aidConvList"></div>
          <div class="aid-hist-foot">
            <span id="aidHistCount">0 conversation</span>
            <a href="/settings?tab=ai">Assistant dans les réglages</a>
          </div>
        </aside>
        <section class="aid-main card" aria-label="Conversation">
          <header class="aid-chat-head">
            <button type="button" class="icon-btn aid-hist-btn-mobile" id="aidHistBtnMobile" aria-label="Historique">${icon('menu')}</button>
            <div class="aid-chat-title">
              <b id="aidChatTitle">Nouvelle conversation</b>
              <span id="aidChatSub">Prêt à répondre</span>
            </div>
            <div class="aid-chat-actions">
              <button type="button" class="btn btn-ghost btn-sm" id="aidNewBtnTop" title="Nouvelle conversation">${icon('plus')} <span>Nouveau</span></button>
            </div>
          </header>
          <div class="aid-thread" id="aidThread" role="log" aria-live="polite" aria-label="Messages"></div>
          <div class="aid-notice" id="aidNotice" hidden></div>
          <form class="aid-composer" id="aidForm" autocomplete="off">
            <div class="aid-composer-box">
              <textarea class="aid-textarea" id="aidInput" rows="1" maxlength="8000" placeholder="Écrivez votre message…" aria-label="Votre message"></textarea>
              <button type="button" class="aid-stop" id="aidStop" title="Arrêter la génération" aria-label="Arrêter la génération" hidden><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2"/></svg></button>
              <button type="submit" class="btn btn-primary aid-send" id="aidSend">${icon('send')} <span>Envoyer</span></button>
            </div>
            <div class="aid-composer-foot">
              <span id="aidHint">Entrée pour envoyer · Maj+Entrée pour une nouvelle ligne</span>
              <span id="aidCount">0 / 8000</span>
            </div>
          </form>
        </section>
      </div>`;
    els.thread = $('#aidThread');
    els.form = $('#aidForm');
    els.input = $('#aidInput');
    els.send = $('#aidSend');
    els.stop = $('#aidStop');
    els.notice = $('#aidNotice');
    els.convList = $('#aidConvList');
    els.convSearch = $('#aidConvSearch');
    els.history = $('#aidHistory');
    els.backdrop = $('#aidHistBackdrop');
    els.title = $('#aidChatTitle');
    els.sub = $('#aidChatSub');
    els.count = $('#aidCount');
    els.histCount = $('#aidHistCount');
  }

  function bindEvents() {
    els.form.addEventListener('submit', e => { e.preventDefault(); sendMessage(els.input.value); });
    els.input.addEventListener('input', () => { autoGrow(); updateComposer(); });
    els.input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        if (!state.busy) sendMessage(els.input.value);
      }
    });
    els.stop.addEventListener('click', stopGeneration);
    const newChat = () => { cancelGeneration(); state.currentId = null; state.messages = []; syncUrl(); renderThread(); renderConversations(); closeMobileHistory(); updateHeader(); focusInput(); };
    $('#aidNewBtn').addEventListener('click', newChat);
    $('#aidNewBtnTop').addEventListener('click', newChat);
    $('#aidHistBtn').addEventListener('click', () => { els.history.classList.add('open'); els.backdrop.classList.add('show'); if (window.innerWidth <= 900) { $('#aidHistClose').style.display = 'grid'; } });
    $('#aidHistClose').addEventListener('click', closeMobileHistory);
    els.backdrop.addEventListener('click', closeMobileHistory);
    $('#aidHistBtnMobile').addEventListener('click', () => { els.history.classList.add('open'); els.backdrop.classList.add('show'); });
    els.convSearch.addEventListener('input', () => { state.filter = els.convSearch.value.trim().toLowerCase(); renderConversations(); });

    // Délégation d'événements : historique, copie, régénération, suggestions
    els.convList.addEventListener('click', e => {
      const del = e.target.closest('[data-del]');
      if (del) { e.stopPropagation(); confirmDelete(del.dataset.del); return; }
      const ren = e.target.closest('[data-rename]');
      if (ren) { e.stopPropagation(); openRename(ren.dataset.rename); return; }
      const item = e.target.closest('[data-conv]');
      if (item) openConversation(item.dataset.conv);
    });
    els.convList.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-conv]')) {
        e.preventDefault();
        openConversation(e.target.dataset.conv);
      }
    });
    els.thread.addEventListener('click', async e => {
      const copyCode = e.target.closest('[data-copy-code]');
      if (copyCode) {
        const codeEl = copyCode.closest('.aid-code')?.querySelector('code');
        const ok = await copyText(codeEl ? codeEl.textContent : '');
        const label = copyCode.querySelector('span');
        if (ok) {
          copyCode.classList.add('copied');
          if (label) label.textContent = 'Copié ✓';
          setTimeout(() => { copyCode.classList.remove('copied'); if (label) label.textContent = 'Copier'; }, 1600);
        } else toast('Copie impossible sur ce navigateur', 'err');
        return;
      }
      const copyMsg = e.target.closest('[data-copy-msg]');
      if (copyMsg) {
        const msg = state.messages[Number(copyMsg.dataset.copyMsg)];
        if (!msg) return;
        const ok = await copyText(msg.content || '');
        if (ok) {
          const label = copyMsg.querySelector('span');
          if (label) { label.textContent = 'Copié ✓'; setTimeout(() => { label.textContent = 'Copier'; }, 1600); }
          toast('Réponse copiée');
        } else toast('Copie impossible sur ce navigateur', 'err');
        return;
      }
      const regen = e.target.closest('[data-regen]');
      if (regen) { regenerate(); return; }
      const sugg = e.target.closest('[data-suggest]');
      if (sugg) {
        const s = SUGGESTIONS[Number(sugg.dataset.suggest)];
        if (s) sendMessage(s.text);
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) { els.backdrop.classList.remove('show'); $('#aidHistClose').style.display = ''; } else if (!els.history.classList.contains('open')) { els.backdrop.classList.remove('show'); }
    });
    window.addEventListener('beforeunload', () => { if (state.abort) state.abort.abort(); });
  }

  function autoGrow() {
    const ta = els.input;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 180) + 'px';
  }
  function focusInput() {
    if (state.status.configured) setTimeout(() => { try { els.input.focus(); } catch { /* ignore */ } }, 20);
  }
  function closeMobileHistory() {
    els.history.classList.remove('open');
    els.backdrop.classList.remove('show');
  }
  function syncUrl() {
    try {
      const u = new URL(location.href);
      if (state.currentId) u.searchParams.set('c', state.currentId); else u.searchParams.delete('c');
      history.replaceState(null, '', u.pathname + (u.search ? u.search : '') + u.hash);
    } catch { /* ignore */ }
  }

  /* ============================================================
     Statut, en-tête, composer
     ============================================================ */
  function updateStatusUi() {
    const st = state.status;
    const pill = $('#aidStatusPill');
    const text = $('#aidStatusText');
    if (pill) pill.classList.toggle('off', !st.configured);
    if (text) text.textContent = st.configured ? `${st.label || 'IA'} · ${shortModel(st.model)}` : 'IA non configurée';
    const notice = els.notice;
    if (notice) {
      if (!st.configured && st.label !== 'Vérification…') {
        notice.hidden = false;
        notice.innerHTML = `${icon('alert')} <div><b>Service IA non configuré.</b> Ajoutez la variable d'environnement <code>OPENROUTER_API_KEY</code> sur le serveur (Render → Environment), puis redéployez. Aucune réponse simulée n'est affichée.</div>`;
      } else {
        notice.hidden = true;
        notice.innerHTML = '';
      }
    }
    if (els.input) {
      els.input.disabled = !st.configured;
      els.input.placeholder = st.configured ? 'Écrivez votre message…' : 'Service IA non configuré';
      if (!st.configured) { els.input.style.height = 'auto'; }
    }
    if (els.sub) els.sub.textContent = st.configured ? `Connecté · ${st.label || 'IA'} · ${st.model || ''}` : 'En attente de configuration';
    updateComposer();
  }
  function updateComposer() {
    if (!els.send) return;
    const configured = state.status.configured;
    const hasText = els.input.value.trim().length > 0;
    els.send.hidden = state.busy;
    els.stop.hidden = !state.busy;
    els.send.disabled = !configured || state.busy || !hasText;
    els.input.disabled = !configured || state.busy;
    if (els.count) els.count.textContent = `${els.input.value.length} / 8000`;
    els.form.classList.toggle('busy', state.busy);
  }
  function updateHeader() {
    if (!els.title) return;
    if (!state.currentId) { els.title.textContent = 'Nouvelle conversation'; return; }
    const conv = state.conversations.find(c => c.id === state.currentId);
    els.title.textContent = conv ? conv.title : 'Conversation';
  }

  /* ============================================================
     Historique
     ============================================================ */
  async function loadConversations() {
    try {
      const r = await social('ai/conversations');
      state.conversations = Array.isArray(r.conversations) ? r.conversations : [];
      renderConversations();
      updateHeader();
    } catch (e) {
      if (e.status === 401) return;
      if (els.convList) els.convList.innerHTML = `<div class="aid-conv-empty">Impossible de charger l'historique.<br><button type="button" class="btn btn-ghost btn-sm" id="aidRetryConv">${icon('refresh')} Réessayer</button></div>`;
      const b = $('#aidRetryConv');
      if (b) b.onclick = () => loadConversations();
    }
  }
  function renderConversations() {
    if (!els.convList) return;
    const list = state.conversations;
    if (els.histCount) els.histCount.textContent = `${list.length} conversation${list.length > 1 ? 's' : ''}`;
    const f = state.filter;
    const shown = f ? list.filter(c => String(c.title || '').toLowerCase().includes(f)) : list;
    if (!list.length) {
      els.convList.innerHTML = `<div class="aid-conv-empty">${icon('message')}<span>Aucune conversation pour l'instant.<br>Posez votre première question !</span></div>`;
      return;
    }
    if (!shown.length) {
      els.convList.innerHTML = `<div class="aid-conv-empty">${icon('search')}<span>Aucune conversation ne correspond à « ${esc(f)} ».</span></div>`;
      return;
    }
    els.convList.innerHTML = shown.map(c => {
      const active = c.id === state.currentId;
      const count = Number(c.message_count) || 0;
      const when = c.updated_at ? timeAgo(c.updated_at) : '';
      return `<div class="aid-conv${active ? ' active' : ''}" role="button" tabindex="0" data-conv="${esc(c.id)}" aria-current="${active ? 'true' : 'false'}">
        <span class="aid-conv-ic">${icon('message')}</span>
        <span class="aid-conv-meta"><b>${esc(c.title || 'Nouvelle conversation')}</b><small>${esc(when)} · ${count} message${count > 1 ? 's' : ''}</small></span>
        <span class="aid-conv-actions">
          <button type="button" class="aid-conv-act" data-rename="${esc(c.id)}" title="Renommer" aria-label="Renommer la conversation">${icon('edit')}</button>
          <button type="button" class="aid-conv-act danger" data-del="${esc(c.id)}" title="Supprimer" aria-label="Supprimer la conversation">${icon('trash')}</button>
        </span>
      </div>`;
    }).join('');
  }

  async function openConversation(id, initial) {
    if (!id) return;
    if (state.busy) { toast('Une génération est en cours. Arrêtez-la avant de changer de conversation.', 'info'); return; }
    if (id === state.currentId && !initial && state.messages.length) { closeMobileHistory(); return; }
    state.loading = true;
    try {
      const r = await social('ai/conversations/' + encodeURIComponent(id));
      state.currentId = r.conversation.id;
      state.messages = (r.messages || []).map(m => ({
        id: m.id, role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content || '',
        provider: m.provider || '', model: m.model || '', is_error: !!m.is_error, error: m.is_error ? 'Réponse interrompue ou en erreur.' : '',
        created_at: m.created_at, streaming: false,
      }));
      // Une réponse partielle enregistrée en erreur ne doit pas être régénérée par-dessus.
      syncUrl();
      renderThread();
      renderConversations();
      updateHeader();
      closeMobileHistory();
      setTimeout(() => scrollBottom(true), 30);
    } catch (e) {
      if (e.status === 404) {
        toast('Conversation introuvable', 'err');
        if (state.currentId === id) { state.currentId = null; state.messages = []; syncUrl(); renderThread(); updateHeader(); }
        await loadConversations();
      } else fail(e);
    } finally {
      state.loading = false;
    }
  }

  function confirmDelete(id) {
    const conv = state.conversations.find(c => c.id === id);
    const m = D.openModal(`
      <div class="modal-head"><h3>Supprimer la conversation ?</h3><button type="button" class="x" data-close-modal aria-label="Fermer">${icon('x')}</button></div>
      <p class="muted" style="margin:0 0 4px;line-height:1.55">« ${esc(conv?.title || 'Cette conversation')} » et tous ses messages seront définitivement supprimés.</p>
      <div class="modal-actions"><button type="button" class="btn btn-ghost" data-close-modal>Annuler</button><button type="button" class="btn btn-danger" id="aidConfirmDel">${icon('trash')} Supprimer</button></div>`);
    $('#aidConfirmDel', m.root).onclick = async () => {
      m.close();
      try {
        await social('ai/conversations/' + encodeURIComponent(id), { method: 'DELETE' });
        state.conversations = state.conversations.filter(c => c.id !== id);
        if (state.currentId === id) { cancelGeneration(); state.currentId = null; state.messages = []; syncUrl(); renderThread(); }
        renderConversations();
        updateHeader();
        toast('Conversation supprimée');
      } catch (e) { fail(e); }
    };
  }

  function openRename(id) {
    const conv = state.conversations.find(c => c.id === id);
    if (!conv) return;
    const m = D.openModal(`
      <div class="modal-head"><h3>Renommer la conversation</h3><button type="button" class="x" data-close-modal aria-label="Fermer">${icon('x')}</button></div>
      <label class="field"><span>Titre</span><input class="input" id="aidRenameInput" maxlength="80" value="${esc(conv.title || '')}" autocomplete="off"/></label>
      <div class="modal-actions"><button type="button" class="btn btn-ghost" data-close-modal>Annuler</button><button type="button" class="btn btn-primary" id="aidRenameSave">${icon('check')} Enregistrer</button></div>`);
    const input = $('#aidRenameInput', m.root);
    input.focus(); input.select();
    const save = async () => {
      const title = input.value.trim();
      if (!title) { toast('Titre requis', 'err'); return; }
      try {
        const r = await social('ai/conversations/' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify({ title }) });
        const updated = r.conversation || { ...conv, title };
        state.conversations = state.conversations.map(c => c.id === id ? { ...c, ...updated } : c);
        renderConversations();
        updateHeader();
        m.close();
        toast('Conversation renommée');
      } catch (e) { fail(e); }
    };
    $('#aidRenameSave', m.root).onclick = save;
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); save(); } });
  }

  /* ============================================================
     Rendu du fil de messages
     ============================================================ */
  function welcomeHtml() {
    const st = state.status;
    const sugg = SUGGESTIONS.map((s, i) => `<button type="button" class="aid-sugg" data-suggest="${i}">
      <span class="aid-sugg-ic">${icon(s.icon)}</span>
      <span><b>${esc(s.title)}</b><small>${esc(s.desc)}</small></span>
    </button>`).join('');
    return `<div class="aid-welcome">
      <div class="aid-welcome-ic">${icon(st.configured ? 'sparkles' : 'alert')}</div>
      <h2>${st.configured ? 'Comment puis-je vous aider ?' : 'Assistant IA en attente de configuration'}</h2>
      <p>${st.configured
        ? `Propulsé par <b>${esc(st.label || 'IA')}</b>${st.model ? ` · <code>${esc(st.model)}</code>` : ''}. Les réponses sont générées en direct et enregistrées dans votre historique.`
        : `Pour activer l'IA réelle, renseignez <code>OPENROUTER_API_KEY</code> dans les variables d'environnement du serveur.`}</p>
      <div class="aid-sugg-grid">${sugg}</div>
      <div class="aid-welcome-foot">${icon('lock')} Votre clé API reste uniquement côté serveur et n'est jamais envoyée au navigateur.</div>
    </div>`;
  }

  function renderTurn(m, i) {
    if (m.role === 'user') {
      return `<div class="aid-turn me" data-idx="${i}">
        <div class="aid-msg-wrap">
          <div class="aid-bubble me">${esc(m.content).replace(/\n/g, '<br>')}</div>
          <div class="aid-turn-actions">
            <button type="button" class="aid-act" data-copy-msg="${i}" title="Copier le message">${icon('copy')} <span>Copier</span></button>
          </div>
        </div>
        <div class="aid-av me">${esc(initials(ME?.display_name || ME?.full_name || ME?.email || 'M'))}</div>
      </div>`;
    }
    const lastAi = lastAssistantIndex();
    const isStreaming = !!m.streaming;
    const body = m.content ? renderMarkdown(m.content) + (isStreaming ? '<span class="aid-cursor" aria-hidden="true"></span>' : '') : (isStreaming ? '<div class="aid-typing" aria-label="Génération en cours"><i></i><i></i><i></i></div>' : '');
    const errText = m.error || (m.is_error && m.content ? 'Réponse incomplète ou interrompue.' : '');
    const badge = m.model ? `<span class="aid-model-tag">${esc(shortModel(m.model))}</span>` : '';
    return `<div class="aid-turn ai${m.is_error ? ' is-error' : ''}" data-idx="${i}">
      <div class="aid-av ai">${icon('bot')}</div>
      <div class="aid-msg-wrap">
        <div class="aid-meta"><b>Assistant</b>${badge}${isStreaming ? `<span class="aid-stream-live">Génération…</span>` : ''}</div>
        <div class="aid-bubble ai">
          <div class="aid-md">${body}</div>
          ${errText ? `<div class="aid-msg-error">${icon('alert')} ${esc(errText)}</div>` : ''}
          ${m.stopped ? `<div class="aid-msg-stopped">${icon('info')} Génération arrêtée.</div>` : ''}
        </div>
        <div class="aid-turn-actions">
          ${m.content ? `<button type="button" class="aid-act" data-copy-msg="${i}" title="Copier la réponse">${icon('copy')} <span>Copier</span></button>` : ''}
          ${i === lastAi && !isStreaming && i === state.messages.length - 1 ? `<button type="button" class="aid-act" data-regen="${i}" title="Régénérer la réponse">${icon('refresh')} <span>Régénérer</span></button>` : ''}
        </div>
      </div>
    </div>`;
  }

  function renderThread() {
    if (!els.thread) return;
    if (!state.messages.length) {
      els.thread.innerHTML = welcomeHtml();
      updateHeader();
      return;
    }
    els.thread.innerHTML = state.messages.map(renderTurn).join('');
    updateHeader();
  }

  function patchStreamingTurn(msg, idx) {
    if (!els.thread) return;
    const turn = els.thread.querySelector(`.aid-turn[data-idx="${idx}"]`);
    if (!turn) { renderThread(); return; }
    const md = turn.querySelector('.aid-md');
    if (md) {
      if (msg.streaming) {
        md.innerHTML = msg.content
          ? renderMarkdown(msg.content) + '<span class="aid-cursor" aria-hidden="true"></span>'
          : '<div class="aid-typing" aria-label="Génération en cours"><i></i><i></i><i></i></div>';
        scrollBottom(false);
      } else {
        md.innerHTML = msg.content ? renderMarkdown(msg.content) : '';
      }
    }
  }

  function scheduleStreamRender(msg, idx) {
    if (renderScheduled) return;
    renderScheduled = true;
    const run = () => {
      renderScheduled = false;
      patchStreamingTurn(msg, idx);
    };
    if (window.requestAnimationFrame) requestAnimationFrame(run);
    else setTimeout(run, 40);
  }

  /* ============================================================
     Envoi, streaming et régénération
     ============================================================ */
  function stopGeneration() {
    if (state.abort) { try { state.abort.abort(); } catch { /* ignore */ } }
  }
  function cancelGeneration() {
    state.runId++;
    if (state.abort) { try { state.abort.abort(); } catch { /* ignore */ } }
    state.abort = null;
    state.busy = false;
    updateComposer();
  }

  async function sendMessage(rawText, opts = {}) {
    const regenerate = !!opts.regenerate;
    if (state.busy) return;
    if (!state.status.configured) {
      toast("Le service IA n'est pas configuré (OPENROUTER_API_KEY manquant).", 'err');
      return;
    }
    const text = String(rawText == null ? '' : rawText).trim();
    if (!regenerate) {
      if (!text) return;
    } else {
      if (!state.currentId) { toast('Ouvrez une conversation pour régénérer une réponse.', 'info'); return; }
      if (!state.messages.some(m => m.role === 'user')) { toast('Aucun message utilisateur à régénérer.', 'info'); return; }
    }
    if (!regenerate) {
      state.messages.push({ role: 'user', content: text, streaming: false });
      els.input.value = '';
      autoGrow();
    } else {
      while (state.messages.length && state.messages[state.messages.length - 1].role === 'assistant') state.messages.pop();
    }
    const assistantMsg = { role: 'assistant', content: '', streaming: true, provider: state.status.provider, model: state.status.model };
    state.messages.push(assistantMsg);
    const idx = state.messages.length - 1;
    const runId = ++state.runId;
    const ac = new AbortController();
    state.abort = ac;
    state.busy = true;
    renderThread();
    scrollBottom(true);
    updateComposer();
    const body = regenerate
      ? { conversation_id: state.currentId, regenerate: true, stream: true }
      : { message: text, stream: true };
    if (!regenerate && state.currentId) body.conversation_id = state.currentId;
    let sseError = null;
    try {
      const token = authToken();
      const res = await fetch('/api/social/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'text/event-stream', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
        body: JSON.stringify(body),
        signal: ac.signal,
      });
      const ct = res.headers.get('content-type') || '';
      if (!res.ok) {
        let data = {};
        try { data = await res.json(); } catch { /* ignore */ }
        const err = new Error(data.message || data.detail || `Erreur ${res.status}`);
        err.status = res.status; err.data = data;
        throw err;
      }
      if (!ct.includes('text/event-stream')) {
        const data = await res.json().catch(() => ({}));
        handleDoneEvent(data, assistantMsg, runId);
      } else if (!res.body || !res.body.getReader) {
        const txt = await res.text();
        const ev = parseSseText(txt);
        for (const item of ev) applySseEvent(item, assistantMsg, idx, runId, (e) => { sseError = e; });
      } else {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buf = '';
        const handleBlock = (raw) => {
          const ev = parseSseBlock(raw);
          if (!ev) return;
          applySseEvent(ev, assistantMsg, idx, runId, (e) => { sseError = e; });
        };
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          if (state.runId !== runId) { try { reader.cancel(); } catch { /* ignore */ } break; }
          buf += decoder.decode(value, { stream: true });
          let sep;
          while ((sep = buf.indexOf('\n\n')) >= 0) {
            const block = buf.slice(0, sep);
            buf = buf.slice(sep + 2);
            handleBlock(block);
            if (state.runId !== runId) break;
          }
        }
        if (state.runId === runId) {
          buf += decoder.decode();
          if (buf.trim()) {
            for (const block of buf.replace(/\r\n/g, '\n').split('\n\n')) handleBlock(block);
          }
        }
      }
      if (sseError) {
        assistantMsg.streaming = false;
        if (sseError.message_saved?.id) assistantMsg.id = sseError.message_saved.id;
        if (sseError.conversation_id && !state.currentId) { state.currentId = sseError.conversation_id; syncUrl(); }
        const msg = formatApiError({ message: sseError.message, status: sseError.code === 'rate_limited' ? 429 : undefined, data: sseError });
        if (!assistantMsg.content) { assistantMsg.is_error = true; }
        assistantMsg.error = msg;
      } else if (assistantMsg.content && !assistantMsg.error) {
        // La réponse finale est enregistrée côté serveur (id dans l'événement done).
        assistantMsg.is_error = false;
      }
    } catch (e) {
      assistantMsg.streaming = false;
      if (e && e.name === 'AbortError' || ac.signal.aborted) {
        if (state.runId !== runId) return;
        assistantMsg.stopped = true;
        if (!assistantMsg.content) {
          // Rien n'a été généré : on retire la bulle vide.
          const pos = state.messages.indexOf(assistantMsg);
          if (pos >= 0) state.messages.splice(pos, 1);
        }
      } else if (state.runId === runId) {
        assistantMsg.streaming = false;
        assistantMsg.error = formatApiError(e);
        if (!assistantMsg.content) assistantMsg.is_error = true;
      }
    } finally {
      if (state.runId === runId) {
        assistantMsg.streaming = false;
        state.busy = false;
        state.abort = null;
        updateComposer();
        renderThread();
        scrollBottom(false);
        try { els.input.focus({ preventScroll: true }); } catch { /* ignore */ }
        refreshConversationsWithRetry();
      }
    }
  }

  async function refreshConversationsWithRetry() {
    await sleep(120);
    await loadConversations();
    if (state.currentId) {
      // Récupère l'identifiant du message assistant enregistré si besoin pour l'historique.
      const conv = state.conversations.find(c => c.id === state.currentId);
      if (conv) updateHeader();
    }
  }

  function handleDoneEvent(data, assistantMsg, runId) {
    if (state.runId !== runId || !data) return;
    if (data.conversation_id && !state.currentId) { state.currentId = data.conversation_id; syncUrl(); }
    if (data.reply && !assistantMsg.content) assistantMsg.content = data.reply;
    if (data.message && data.message.id) assistantMsg.id = data.message.id;
    if (data.provider) assistantMsg.provider = data.provider;
    if (data.model) { assistantMsg.model = data.model; }
    assistantMsg.streaming = false;
    assistantMsg.usage = data.usage || null;
  }

  function applySseEvent(ev, assistantMsg, idx, runId, onError) {
    if (state.runId !== runId) return;
    const data = ev.data && typeof ev.data === 'object' ? ev.data : {};
    if (ev.event === 'meta') {
      if (data.conversation_id && !state.currentId) { state.currentId = data.conversation_id; syncUrl(); }
      if (data.provider) assistantMsg.provider = data.provider;
      if (data.model) assistantMsg.model = data.model;
    } else if (ev.event === 'delta') {
      if (data.text) {
        assistantMsg.content += data.text;
        scheduleStreamRender(assistantMsg, idx);
      }
    } else if (ev.event === 'done') {
      handleDoneEvent(data, assistantMsg, runId);
      if (assistantMsg.content || !assistantMsg.streaming) {
        // Le rendu final est appliqué dans finally.
      }
    } else if (ev.event === 'error') {
      onError(data);
    }
  }

  function parseSseBlock(raw) {
    const lines = String(raw || '').replace(/\r\n?/g, '\n').split('\n');
    let event = 'message';
    const dataLines = [];
    for (const line of lines) {
      if (!line || line.startsWith(':')) continue;
      if (line.startsWith('event:')) event = line.slice(6).trim();
      else if (line.startsWith('data:')) dataLines.push(line.slice(5).trimStart());
    }
    if (!dataLines.length) return null;
    const payload = dataLines.join('\n');
    let data = payload;
    try { data = JSON.parse(payload); } catch { /* texte brut */ }
    return { event, data };
  }
  function parseSseText(txt) {
    return String(txt || '').replace(/\r\n?/g, '\n').split('\n\n').map(parseSseBlock).filter(Boolean);
  }

  function formatApiError(e) {
    let msg = e?.message || 'Erreur du service IA';
    const data = e?.data || {};
    if (e?.status === 429) {
      const retry = data.retry_after || (e.retryAfter ? Number(e.retryAfter) : 0);
      msg = retry ? `Trop de requêtes IA. Réessayez dans ${retry} seconde${retry > 1 ? 's' : ''}.` : msg;
    } else if (e?.status === 401) msg = 'Session expirée. Reconnectez-vous pour continuer.';
    else if (e?.status === 403) msg = 'Action non autorisée.';
    else if (e?.status === 404) msg = 'Conversation introuvable.';
    else if (e?.status === 503) msg = msg || "Le service IA n'est pas configuré sur le serveur.";
    else if (e?.status === 504) msg = 'Le fournisseur IA ne répond pas (délai dépassé). Réessayez.';
    return msg;
  }

  function regenerate() {
    if (state.busy) return;
    sendMessage(null, { regenerate: true });
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
    } catch { /* fallback */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand && document.execCommand('copy');
      ta.remove();
      return !!ok;
    } catch { return false; }
  }

  // Exposé pour les tests automatisés uniquement (fonctions pures, sans état sensible).
  window.__LD_AI__ = { renderMarkdown, highlight, renderInline, parseSseBlock };
})();
