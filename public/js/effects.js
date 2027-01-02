/* =========================================================================
   LinkDrop — Système global d'effets interactifs
   - Ripple lumineux + liquide à chaque appui (souris, tactile, stylet)
   - Explosion de particules sur canvas (limitées, sprite pré-rendu)
   - Cursor glow (pointeurs fins uniquement)
   - Boutons magnétiques
   - Hover glow suivant le pointeur
   - Scroll reveal (IntersectionObserver + MutationObserver)
   - Transition de page (voile)
   - Respecte prefers-reduced-motion
   ========================================================================= */
'use strict';

const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (reduceMotion) {
  document.documentElement.classList.add('ld-reduce');
} else {
  document.documentElement.classList.add('ld-effects');
  init();
}

function init() {
  initCanvasBurst();
  initTapEffects();
  if (finePointer) {
    initCursorGlow();
    initMagnetic();
  }
  initHoverGlow();
  initReveal();
  initPageTransitions();
}

/* -------------------------------------------------------------------------
   1) Canvas de particules (sprite pré-rendu, plafonné, rAF à la demande)
   ------------------------------------------------------------------------- */
function initCanvasBurst() {
  const canvas = document.createElement('canvas');
  canvas.className = 'ld-fx-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const COLORS = ['139,92,246', '217,70,239', '167,139,250', '96,165,250', '232,121,249'];
  const SPRITES = COLORS.map(color => {
    const size = 64;
    const off = document.createElement('canvas');
    off.width = size; off.height = size;
    const octx = off.getContext('2d');
    const g = octx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, `rgba(${color},1)`);
    g.addColorStop(0.32, `rgba(${color},.55)`);
    g.addColorStop(1, `rgba(${color},0)`);
    octx.fillStyle = g;
    octx.fillRect(0, 0, size, size);
    return off;
  });

  const MAX_PARTICLES = 150;
  const particles = [];
  let width = 0, height = 0, dpr = 1;
  let rafId = 0, lastTime = 0;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function burst(x, y, count) {
    const room = MAX_PARTICLES - particles.length;
    const n = Math.min(count, room);
    if (n <= 0) return;
    for (let i = 0; i < n; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.4 + Math.random() * 4.2;
      const life = 420 + Math.random() * 420;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        size: 7 + Math.random() * 11,
        life, max: life,
        sprite: SPRITES[(Math.random() * SPRITES.length) | 0],
      });
    }
    startLoop();
  }

  function startLoop() {
    if (rafId) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(frame);
  }

  function frame(now) {
    const deltaMs = Math.min(48, now - lastTime);
    lastTime = now;
    const step = deltaMs / 16.667;

    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * step;
      p.y += p.vy * step;
      p.vy += 0.055 * step;
      const drag = Math.pow(0.984, step);
      p.vx *= drag;
      p.vy *= drag;
      p.life -= deltaMs;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      const k = p.life / p.max;
      const s = p.size * (0.55 + k * 0.75);
      ctx.globalAlpha = Math.max(0, Math.min(1, k));
      ctx.drawImage(p.sprite, p.x - s / 2, p.y - s / 2, s, s);
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';

    if (particles.length) {
      rafId = requestAnimationFrame(frame);
    } else {
      rafId = 0;
      ctx.clearRect(0, 0, width, height);
    }
  }

  // Exposé pour les autres modules (ex. : burst sur un événement métier).
  window.__ldBurst = (x, y, n) => burst(x, y, n || 12);
}

/* -------------------------------------------------------------------------
   2) Ripple lumineux + liquide à la position exacte de l'appui
   ------------------------------------------------------------------------- */
function initTapEffects() {
  let activeTaps = 0;
  const MAX_TAPS = 7;

  function spawnTap(x, y) {
    if (activeTaps >= MAX_TAPS) return;
    activeTaps++;

    const tap = document.createElement('span');
    tap.className = 'ld-tap';
    tap.style.left = x + 'px';
    tap.style.top = y + 'px';
    tap.innerHTML =
      '<span class="ld-tap-glow"></span>' +
      '<span class="ld-tap-goo"></span>' +
      '<span class="ld-tap-ring"></span>' +
      '<span class="ld-tap-ring ld-tap-ring--2"></span>';
    document.body.appendChild(tap);

    let removed = false;
    const cleanup = () => {
      if (removed) return;
      removed = true;
      activeTaps = Math.max(0, activeTaps - 1);
      if (tap.parentNode) tap.parentNode.removeChild(tap);
    };
    setTimeout(cleanup, 760);
  }

  const onPointerDown = (e) => {
    // Clic gauche / tactile / stylet uniquement.
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const x = e.clientX;
    const y = e.clientY;
    spawnTap(x, y);
    if (window.__ldBurst) window.__ldBurst(x, y, e.pointerType === 'touch' ? 13 : 10);
  };

  if (window.PointerEvent) {
    window.addEventListener('pointerdown', onPointerDown, { passive: true, capture: true });
  } else {
    // Repli pour navigateurs anciens sans Pointer Events.
    window.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      spawnTap(e.clientX, e.clientY);
      if (window.__ldBurst) window.__ldBurst(e.clientX, e.clientY, 10);
    }, { passive: true, capture: true });
    window.addEventListener('touchstart', (e) => {
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      spawnTap(t.clientX, t.clientY);
      if (window.__ldBurst) window.__ldBurst(t.clientX, t.clientY, 13);
    }, { passive: true, capture: true });
  }
}

/* -------------------------------------------------------------------------
   3) Cursor glow (halo qui suit le curseur, pointeurs fins)
   ------------------------------------------------------------------------- */
function initCursorGlow() {
  const glow = document.createElement('div');
  glow.className = 'ld-cursor-glow';
  glow.setAttribute('aria-hidden', 'true');
  document.body.appendChild(glow);

  let tx = -200, ty = -200, x = tx, y = ty;
  let rafId = 0, visible = false;

  function tick() {
    x += (tx - x) * 0.18;
    y += (ty - y) * 0.18;
    glow.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    if (Math.abs(tx - x) > 0.4 || Math.abs(ty - y) > 0.4) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  }

  function onMove(e) {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    tx = e.clientX; ty = e.clientY;
    if (!visible) {
      visible = true;
      x = tx; y = ty;
      glow.classList.add('on');
    }
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  function hide() {
    visible = false;
    glow.classList.remove('on');
  }

  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerleave', hide, true);
  window.addEventListener('blur', hide);
}

/* -------------------------------------------------------------------------
   4) Boutons magnétiques (rects en cache, mouvement léger)
   ------------------------------------------------------------------------- */
function initMagnetic() {
  let buttons = [];
  let rects = [];
  let pending = null;
  let rafId = 0;
  let refreshScheduled = false;

  function refresh() {
    buttons = Array.from(document.querySelectorAll('.btn:not([disabled]):not(.btn--loading)'));
    rects = buttons.map(el => el.getBoundingClientRect());
  }

  function scheduleRefresh() {
    if (refreshScheduled) return;
    refreshScheduled = true;
    requestAnimationFrame(() => {
      refreshScheduled = false;
      refresh();
    });
  }

  refresh();
  window.addEventListener('resize', scheduleRefresh, { passive: true });
  window.addEventListener('scroll', scheduleRefresh, { passive: true });

  if (typeof MutationObserver !== 'undefined') {
    const mo = new MutationObserver(scheduleRefresh);
    mo.observe(document.body, { childList: true, subtree: true });
  }

  function step() {
    rafId = 0;
    if (!pending) return;
    const { cx, cy } = pending;
    pending = null;

    let best = -1, bestDist = Infinity;
    const PAD = 26;
    for (let i = 0; i < buttons.length; i++) {
      const r = rects[i];
      if (!r || (!r.width && !r.height)) continue;
      if (cx < r.left - PAD || cx > r.right + PAD || cy < r.top - PAD || cy > r.bottom + PAD) continue;
      const dx = cx - (r.left + r.width / 2);
      const dy = cy - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy);
      if (dist < bestDist) { bestDist = dist; best = i; }
    }

    for (let i = 0; i < buttons.length; i++) {
      const el = buttons[i];
      if (i !== best) {
        if (el.style.translate) el.style.translate = '';
        continue;
      }
      const r = rects[i];
      const dx = cx - (r.left + r.width / 2);
      const dy = cy - (r.top + r.height / 2);
      const max = 6;
      const tx = Math.max(-max, Math.min(max, (dx / Math.max(1, r.width / 2)) * max));
      const ty = Math.max(-max, Math.min(max, (dy / Math.max(1, r.height / 2)) * max * 0.8));
      el.style.translate = `${tx.toFixed(1)}px ${ty.toFixed(1)}px`;
    }
  }

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    pending = { cx: e.clientX, cy: e.clientY };
    if (!rafId) rafId = requestAnimationFrame(step);
  }, { passive: true });

  // Réinitialise au départ du pointeur / scroll.
  function resetAll() {
    pending = null;
    for (const el of buttons) if (el.style.translate) el.style.translate = '';
  }
  document.addEventListener('pointerleave', resetAll, true);
  window.addEventListener('blur', resetAll);
}

/* -------------------------------------------------------------------------
   5) Hover glow (variables --mx/--my sur les surfaces interactives)
   ------------------------------------------------------------------------- */
const GLOW_SELECTOR = '.btn, .feature-card, .step, .upload-card, .result-card, .chat-main, .chat-sidebar, .ai-main, .ai-sidebar, .act-row, .meta-pill, .nav-link';

function tagGlowHosts(root = document) {
  const nodes = root.querySelectorAll ? root.querySelectorAll(GLOW_SELECTOR) : [];
  for (const n of nodes) {
    if (!n.classList.contains('ld-glow-host')) n.classList.add('ld-glow-host');
  }
}

function initHoverGlow() {
  tagGlowHosts(document);
  if (typeof MutationObserver !== 'undefined') {
    let scanScheduled = false;
    const mo = new MutationObserver((mutations) => {
      if (scanScheduled) return;
      scanScheduled = true;
      requestAnimationFrame(() => {
        scanScheduled = false;
        for (const m of mutations) {
          for (const node of m.addedNodes) {
            if (node.nodeType !== 1) continue;
            if (node.matches && node.matches(GLOW_SELECTOR)) node.classList.add('ld-glow-host');
            tagGlowHosts(node);
          }
        }
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  let lastHost = null;
  let pending = null;
  let rafId = 0;

  function apply() {
    rafId = 0;
    if (!pending) return;
    const { host, px, py } = pending;
    pending = null;
    if (!host) return;
    const r = host.getBoundingClientRect();
    host.style.setProperty('--mx', (px - r.left).toFixed(0) + 'px');
    host.style.setProperty('--my', (py - r.top).toFixed(0) + 'px');
  }

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    const host = e.target && e.target.closest ? e.target.closest(GLOW_SELECTOR) : null;
    if (host !== lastHost) {
      lastHost = host;
      if (host) { pending = { host, px: e.clientX, py: e.clientY }; if (!rafId) rafId = requestAnimationFrame(apply); }
    } else if (host) {
      pending = { host, px: e.clientX, py: e.clientY };
      if (!rafId) rafId = requestAnimationFrame(apply);
    }
  }, { passive: true });
}

/* -------------------------------------------------------------------------
   6) Scroll reveal (apparitions progressives)
   ------------------------------------------------------------------------- */
const REVEAL_SELECTOR = 'main section, main .feature-card, main .step, main .upload-card, main .result-card, main .act-row, main .feature-grid > *, main .step-list > *, main .chat-main, main .chat-sidebar, main .ai-main, main .ai-sidebar, main .meta-pill, main .badge, main .section-title, main .page-title, main .hero-lead, main .hero-actions, main .hero-chip-list, .footer-brand, .footer-col';

function initReveal() {
  const seen = new WeakSet();
  let io = null;

  if (typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('ld-in');
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.05, rootMargin: '0px 0px -6% 0px' });
  }

  function register(el) {
    if (!el || el.nodeType !== 1 || seen.has(el)) return;
    if (!el.matches || !el.matches(REVEAL_SELECTOR)) return;
    seen.add(el);
    el.classList.add('ld-reveal');
    // Léger décalage en cascade entre éléments frères.
    const parent = el.parentElement;
    if (parent) {
      const siblings = Array.from(parent.children).filter(c => c.classList && c.classList.contains('ld-reveal'));
      const idx = Math.max(0, siblings.indexOf(el));
      el.style.setProperty('--reveal-delay', Math.min(idx, 6) * 45 + 'ms');
    }
    if (io) io.observe(el);
    else el.classList.add('ld-in');
  }

  function scan(root) {
    if (!root || root.nodeType !== 1) return;
    if (root.matches && root.matches(REVEAL_SELECTOR)) register(root);
    const list = root.querySelectorAll ? root.querySelectorAll(REVEAL_SELECTOR) : [];
    for (const el of list) register(el);
  }

  scan(document.body);

  if (typeof MutationObserver !== 'undefined') {
    let scheduled = false;
    const added = [];
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node.nodeType === 1) added.push(node);
        }
      }
      if (scheduled || !added.length) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        const batch = added.splice(0, added.length);
        for (const node of batch) scan(node);
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }
}

/* -------------------------------------------------------------------------
   7) Transitions de page fluides (voile + interception des liens internes)
   ------------------------------------------------------------------------- */
function initPageTransitions() {
  const veil = document.createElement('div');
  veil.className = 'ld-veil show';
  veil.setAttribute('aria-hidden', 'true');
  document.body.appendChild(veil);
  // Fondu d'entrée : le voile disparaît après le premier rendu.
  requestAnimationFrame(() => requestAnimationFrame(() => veil.classList.remove('show')));

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return;
    let url;
    try { url = new URL(a.href, location.href); } catch { return; }
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    if (url.href === location.href) return;

    e.preventDefault();
    veil.classList.add('show');
    setTimeout(() => { location.href = url.href; }, 190);
  });

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) veil.classList.remove('show');
  });
}
