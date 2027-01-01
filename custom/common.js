/* ============================================================
   LinkDrop — Common UI/API layer for the custom dashboard
   and AI Studio. Vanilla JS, zero dependency.
   ============================================================ */
(function () {
  'use strict';

  const APP_ID = '6b358c86fd23ee4b3e3d1fcc';
  const TOKEN_KEY = 'base44_access_token';
  const token = () => { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } };
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------------- Icons (Lucide-style stroke SVG) ---------- */
  const P = {
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    video: '<path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    crown: '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.735H5.81a1 1 0 0 1-.957-.735L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M7 16l4-4 3 3 5-6"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    menu: '<line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
    tablet: '<rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><line x1="12" x2="12.01" y1="18" y2="18"/>',
    smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
    key: '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
    arrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    trendingUp: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    film: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18M17 3v18M3 7.5h4M3 12h18M3 16.5h4M17 7.5h4M17 16.5h4"/>',
    music2: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    zip: '<path d="M21 8v13H3V8"/><path d="M1 3h22v5H1z"/><path d="M10 12h4"/>',
    userPlus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>',
    userMinus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="22" x2="16" y1="11" y2="11"/>',
    shieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
    list: '<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
    edit: '<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>',
    bookmarkPlus: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/><line x1="12" x2="12" y1="7" y2="13"/><line x1="15" x2="9" y1="10" y2="10"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    loader: '<path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/>',
    wand: '<path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="M17.8 11.8 19 13"/><path d="M15 9h.01"/><path d="M17.8 6.2 19 5"/><path d="m3 21 9-9"/><path d="M12.2 6.2 11 5"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
  };
  function icon(name, cls = '') {
    const body = P[name] || P.grid;
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  /* ---------------- API ---------------- */
  function headers(extra = {}) {
    const h = { 'Content-Type': 'application/json', ...extra };
    const t = token();
    if (t) h.Authorization = 'Bearer ' + t;
    return h;
  }
  async function api(path, opts = {}) {
    const res = await fetch('/api/apps/' + APP_ID + '/' + path.replace(/^\//, ''), {
      ...opts,
      headers: headers(opts.headers),
    });
    const ct = res.headers.get('content-type') || '';
    const data = ct.includes('json') ? await res.json().catch(() => ({})) : await res.text();
    if (!res.ok) {
      const msg = (data && (data.message || data.detail)) || ('Erreur ' + res.status);
      const err = new Error(msg);
      err.status = res.status; err.data = data;
      throw err;
    }
    return data;
  }
  async function social(path, opts = {}) {
    const res = await fetch('/api/social/' + String(path).replace(/^\//, ''), {
      ...opts,
      headers: headers(opts.headers),
    });
    const ct = res.headers.get('content-type') || '';
    const data = ct.includes('json') ? await res.json().catch(() => ({})) : await res.text();
    if (!res.ok) {
      const msg = (data && (data.message || data.detail)) || ('Erreur ' + res.status);
      const err = new Error(msg);
      err.status = res.status; err.data = data;
      throw err;
    }
    return data;
  }
  async function uploadFile(file) {
    const fd = new FormData();
    fd.append('file', file);
    const t = token();
    const res = await fetch('/api/apps/' + APP_ID + '/integration-endpoints/Core/UploadFile', {
      method: 'POST', headers: t ? { Authorization: 'Bearer ' + t } : {}, body: fd,
    });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(j.message || 'Échec du téléversement');
    return { ...j, url: '/files/' + j.file_id };
  }
  async function listEntity(name, query = {}, extra = '') {
    const q = encodeURIComponent(JSON.stringify(query));
    const res = await api(`entities/${name}/v2/list?q=${q}&limit=200${extra ? '&' + extra : ''}`);
    return res.items || [];
  }
  async function createEntity(name, data = {}) {
    return api(`entities/${name}`, { method: 'POST', body: JSON.stringify(data) });
  }
  async function updateEntity(name, id, data = {}) {
    return api(`entities/${name}/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(data) });
  }
  async function deleteEntity(name, id) {
    return api(`entities/${name}/${encodeURIComponent(id)}`, { method: 'DELETE' });
  }
  async function loadNotifications(userId) {
    if (!userId) return [];
    try {
      const items = await listEntity('Notification', { user_id: userId }, 'sort=-created_date');
      return items.sort((a, b) => new Date(b.created_date || 0) - new Date(a.created_date || 0));
    } catch { return []; }
  }
  async function serverFn(hash, data = {}, method = 'POST') {
    const res = await fetch('/_serverFn/' + hash, {
      method,
      headers: headers(),
      body: method === 'GET' ? undefined : JSON.stringify({ data }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.error) throw new Error(json.error?.message || ('Erreur ' + res.status));
    return json.result;
  }
  const FN = {
    createTransfer: '2093d8d7c010cfa91d29c0be6a8567e7c4dff0542468a6efaf0be6bfa3b61378',
    deleteTransfer: '6a4b334728331febcc4e677dd337f16992b2c3f85fd27d47f753fc5c4b5f6026',
    updateTransfer: '85dd5bd8165af3d2ac9b62c92af4a5017ead4a73889e89a79be9f892d2e87b05',
    getAiCredits: '9af370c4f36af1250e13b2ad8474b012f4a3862d5b8d64b9185b1a5e26a5c6b7',
    generateSite: '515ee91914eff3deed027b10d264f08a3bfc60a411b8ed4dbd3af401d34afd05',
    siteChat: '039f6eeefaab5e19df296b8d2b61e11278d276e3228d8d048394a792d489ab2c',
    setPublished: '68efcbb80eb82fb4996346ead1dd8bf8493ccdc32cfd56d51b22316efa8b74b1',
    assistantChat: 'a6a378b67df3177d96f618c09befb1f6130618816719d2b1b2361611c3785f3e',
  };

  /* ---------------- utils ---------------- */
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function fmtBytes(n) {
    n = Number(n) || 0;
    if (n < 1024) return n + ' o';
    const u = ['Ko', 'Mo', 'Go', 'To']; let i = -1;
    do { n /= 1024; i++; } while (n >= 1024 && i < u.length - 1);
    return n.toFixed(n >= 100 ? 0 : 1) + ' ' + u[i];
  }
  function fmtNum(n) {
    n = Number(n) || 0;
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace('.0', '') + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(1).replace('.0', '') + 'K';
    return String(n);
  }
  function timeAgo(iso) {
    if (!iso) return '';
    const d = new Date(iso).getTime();
    if (isNaN(d)) return '';
    const s = Math.max(1, (Date.now() - d) / 1000);
    if (s < 60) return "à l'instant";
    if (s < 3600) return `il y a ${Math.floor(s / 60)} min`;
    if (s < 86400) return `il y a ${Math.floor(s / 3600)} h`;
    if (s < 86400 * 7) return `il y a ${Math.floor(s / 86400)} j`;
    return new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' });
  }
  function initials(name) {
    return String(name || '?').trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase()).join('') || '?';
  }
  function daysAgo(n) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - n); return d; }
  function dayKey(iso) { const d = new Date(iso); return isNaN(d) ? null : d.toISOString().slice(0, 10); }

  /* ---------------- Toast ---------------- */
  function toast(msg, type = 'ok', timeout = 3400) {
    let wrap = $('.toasts');
    if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toasts'; document.body.appendChild(wrap); }
    const ic = type === 'ok' ? 'check' : type === 'err' ? 'alert' : 'info';
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span class="t-ic">${icon(ic)}</span><span>${esc(msg)}</span>`;
    wrap.appendChild(el);
    setTimeout(() => { el.style.transition = '.3s'; el.style.opacity = '0'; el.style.transform = 'translateX(30px)'; setTimeout(() => el.remove(), 300); }, timeout);
  }

  /* ---------------- Shell (sidebar + topbar) ---------------- */
  const NAV = [
    { section: 'Workspace' },
    { id: 'dashboard', label: 'Dashboard', icon: 'home', href: '/dashboard' },
    { id: 'chat', label: 'Chat', icon: 'message', href: '/chat' },
    { id: 'feed', label: 'Feed', icon: 'layers', href: '/feed' },
    { id: 'calendar', label: 'Calendrier', icon: 'calendar', href: '/calendar' },
    { id: 'explore', label: 'Explorer', icon: 'globe', href: '/explore' },
    { id: 'search', label: 'Recherche', icon: 'search', href: '/search' },
    { id: 'community', label: 'Communauté', icon: 'users', href: '/community' },
    { id: 'collections', label: 'Collections', icon: 'bookmark', href: '/collections' },
    { id: 'trending', label: 'Tendances', icon: 'flame', href: '/explore?tab=trending' },
    { id: 'notifications', label: 'Notifications', icon: 'bell', href: '/notifications' },
    { id: 'transfers', label: 'Mes transferts', icon: 'send', href: '/transfers' },
    { id: 'files', label: 'Mes fichiers', icon: 'folder', href: '/files' },
    { id: 'imports', label: "Historique d'import", icon: 'link', href: '/imports' },
    { section: 'Création' },
    { id: 'studio', label: 'AI Studio', icon: 'sparkles', href: '/studio' },
    { id: 'creator', label: 'Creator Studio', icon: 'chart', href: '/creator' },
    { id: 'hosting', label: 'Hébergement web', icon: 'globe', href: '/hosting' },
    { id: 'media', label: 'Media Manager', icon: 'image', href: '/media' },
    { id: 'assistant', label: 'Assistant IA', icon: 'bot', href: '/assistant' },
    { section: 'Compte' },
    { id: 'settings', label: 'Paramètres', icon: 'settings', href: '/settings' },
    { id: 'help', label: 'Aide', icon: 'info', href: '/help' },
    { id: 'status', label: 'Statut du service', icon: 'shieldCheck', href: '/status' },
    { id: 'moderation', label: 'Modération', icon: 'shield', href: '/moderation', adminOnly: true },
    { id: 'admin', label: 'Administration', icon: 'wrench', href: '/admin', adminOnly: true },
  ];

  function brandSvg() {
    // Marque "L" stylisée en dégradé (SVG inline, pas d'image)
    return `<svg viewBox="0 0 32 32" fill="none"><path d="M9 5h7.2c1.1 0 1.7 1.2 1.1 2.1L12.6 14H23c1.5 0 2.3 1.8 1.3 2.9l-9.6 10.4c-.9 1-2.6.3-2.6-1V18H7.4c-1.5 0-2.3-1.8-1.3-2.9l4.2-4.6V6.4C10.3 5.6 9.7 5 9 5z" fill="#fff"/></svg>`;
  }

  const NAV_TITLES = {
    '/dashboard': ['Dashboard', 'page'], '/chat': ['Chat', 'chat'], '/feed': ['Fil d\'actualité', 'feed'], '/calendar': ['Calendrier', 'calendar'],
    '/explore': ['Explorer', 'explore'], '/search': ['Recherche globale', 'search'], '/creator': ['Creator Studio', 'creator'],
    '/community': ['Communauté', 'page'], '/collections': ['Collections', 'page'], '/notifications': ['Notifications', 'page'],
    '/transfers': ['Mes transferts', 'page'], '/files': ['Mes fichiers', 'page'], '/imports': ['Historique d\'import', 'page'],
    '/studio': ['AI Studio', 'page'], '/media': ['Media Manager', 'page'], '/assistant': ['Assistant IA', 'page'], '/ai': ['Assistant IA', 'page'],
    '/settings': ['Paramètres', 'page'], '/help': ['Aide', 'page'], '/status': ['Statut du service', 'page'],
    '/leaderboard': ['Classement', 'page'], '/moderation': ['Modération', 'page'], '/admin': ['Administration', 'page'],
  };
  function trackNav(path, title, kind) {
    if (!token() || !path) return Promise.resolve();
    if (String(path).startsWith('/login') || String(path).startsWith('/register')) return Promise.resolve();
    return social('me/history', { method: 'POST', body: JSON.stringify({ path: String(path).slice(0, 300), title: title || path, kind: kind || 'page' }) }).catch(() => { });
  }
  function autoTrack() {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    const full = path + location.search;
    if (NAV_TITLES[path]) {
      let title = NAV_TITLES[path][0];
      const sp = new URLSearchParams(location.search);
      if (path === '/search' && sp.get('q')) title = 'Recherche : ' + sp.get('q');
      if (path === '/feed' && sp.get('hashtag')) title = 'Hashtag #' + sp.get('hashtag');
      if (path === '/feed' && sp.get('user')) title = 'Publications d\'un membre';
      if (path === '/feed' && sp.get('post')) title = 'Publication';
      return trackNav(full, title, NAV_TITLES[path][1]);
    }
    if (/^\/u\/[^/]+$/.test(path)) return trackNav(full, 'Profil public', 'profile');
    if (path.startsWith('/join/')) return trackNav(full, 'Invitation à une communauté', 'invite');
    if (path === '/') return trackNav(full, 'Accueil', 'page');
    return trackNav(full, document.title || path, 'page');
  }

  async function renderShell(active, { notifications = [] } = {}) {
    const user = await loadUser();
    const root = $('#app') || document.body;
    root.innerHTML = `
    <div class="app">
      <div class="backdrop" id="backdrop"></div>
      <aside class="sidebar" id="sidebar">
        <a class="brand" href="/dashboard">
          <span class="brand-mark">${brandSvg()}</span>
          <span><span class="brand-name">Link<em>Drop</em></span><span class="brand-tag" style="display:block">Share · Connect · Explore</span></span>
        </a>
        <nav id="nav" style="display:flex;flex-direction:column;gap:3px"></nav>
        <div class="pro-card">
          <div class="pro-crown">${icon('crown')}</div>
          <h4>LinkDrop Pro</h4>
          <p>Débloque 100 Go par fichier, des liens personnalisés et l'AI Studio illimité.</p>
          <button class="pro-btn" id="proBtn">Passer à Pro ${icon('arrowRight')}</button>
        </div>
        <div class="side-foot"><span class="dot-live"></span><span>En ligne</span><span id="sideCount" class="sf-count"></span></div>
      </aside>
      <div class="main">
        <header class="topbar">
          <button class="icon-btn menu-btn" id="menuBtn" aria-label="Menu">${icon('menu')}</button>
          <label class="search">
            ${icon('search')}
            <input id="globalSearch" type="text" placeholder="Recherche globale : membres, posts, salons, messages…" autocomplete="off"/>
            <span class="kbd">Ctrl K</span>
          </label>
          <div class="top-actions">
            <button class="icon-btn" id="themeBtn" title="Thème">${icon('sun')}</button>
            <div class="rel">
              <button class="icon-btn" id="bellBtn" title="Notifications">${icon('bell')}<span class="count" id="bellCount" style="display:none">0</span></button>
              <div class="pop" id="bellPop"></div>
            </div>
            <div class="rel">
              <button class="avatar-btn" id="userBtn">
                <span class="avatar">${esc(initials(user?.display_name || user?.full_name || user?.email))}</span>
                <span class="avatar-meta"><b>${esc(user?.display_name || user?.full_name || 'Utilisateur')}</b><span>${esc(user?.email || '')}</span></span>
                ${icon('chevronDown', 'chev')}
              </button>
              <div class="pop pop-user" id="userPop">
                <div class="pu-head">
                  <span class="avatar" style="width:44px;height:44px">${esc(initials(user?.display_name || user?.email))}</span>
                  <div style="min-width:0"><b>${esc(user?.display_name || user?.full_name || 'Utilisateur')}</b><span>${esc(user?.email || '')}</span></div>
                </div>
                <button data-go="/settings">${icon('settings')} Paramètres</button>
                <button data-go="/dashboard">${icon('grid')} Mon espace</button>
                <button data-go="/" >${icon('globe')} Site public</button>
                <button class="danger" id="logoutBtn">${icon('logout')} Se déconnecter</button>
              </div>
            </div>
          </div>
        </header>
        <main class="content" id="content"></main>
      </div>
    </div>
    <button class="fab" id="fab" title="Assistant IA">${icon('bot')}</button>
    <div class="mini-chat" id="miniChat">
      <div class="mc-head">
        <span class="avatar" style="width:38px;height:38px;border-radius:12px">${icon('bot')}</span>
        <div><b>Assistant LinkDrop</b><br><span>● En ligne</span></div>
        <button class="x" id="mcClose">${icon('x')}</button>
      </div>
      <div class="mc-body" id="mcBody"></div>
      <div class="mc-input">
        <input class="input" id="mcInput" placeholder="Pose ta question…"/>
        <button class="chat-send" id="mcSend">${icon('send')}</button>
      </div>
    </div>`;

    // nav
    const nav = $('#nav');
    const isAdmin = user?.role === 'admin';
    NAV.forEach(item => {
      if (item.section) {
        const l = document.createElement('div');
        l.className = 'nav-label';
        l.textContent = item.section === 'Workspace' ? 'Espace de travail' : item.section;
        nav.appendChild(l);
        return;
      }
      if (item.adminOnly && !isAdmin) return;
      const a = document.createElement('a');
      a.className = 'nav-item' + (item.id === active ? ' active' : '');
      a.href = item.href;
      a.innerHTML = `${icon(item.icon)}<span>${item.label}</span>`;
      nav.appendChild(a);
    });

    // events
    $('#menuBtn').onclick = () => { $('#sidebar').classList.add('open'); $('#backdrop').classList.add('show'); };
    $('#backdrop').onclick = closeSide;
    function closeSide() { $('#sidebar').classList.remove('open'); $('#backdrop').classList.remove('show'); }
    $$('#nav .nav-item').forEach(a => a.addEventListener('click', closeSide));

    $('#proBtn').onclick = () => toast('Le plan Pro arrive bientôt 🚀', 'info');
    $('#themeBtn').onclick = toggleTheme;
    initTheme();

    const bellPop = $('#bellPop');
    // Notifications réelles (entité Notification) ; rafraîchies à chaque rendu.
    if (!notifications || !notifications.length) {
      notifications = await loadNotifications(user?.id).catch(() => []);
    }
    const unread = notifications.filter(n => !n.read).length;
    const bellCount = $('#bellCount');
    if (bellCount) { if (unread) { bellCount.style.display = 'grid'; bellCount.textContent = unread > 9 ? '9+' : unread; } else bellCount.style.display = 'none'; }
    $('#bellBtn').onclick = e => { e.stopPropagation(); $('#userPop').classList.remove('open'); bellPop.classList.toggle('open'); renderBell(notifications); };
    $('#userBtn').onclick = e => { e.stopPropagation(); bellPop.classList.remove('open'); $('#userPop').classList.toggle('open'); };
    document.addEventListener('click', e => {
      if (!e.target.closest('.pop') && !e.target.closest('.icon-btn') && !e.target.closest('.avatar-btn')) {
        $$('.pop').forEach(p => p.classList.remove('open'));
      }
    });
    $$('#userPop [data-go]').forEach(b => b.onclick = () => location.href = b.dataset.go);
    $('#logoutBtn').onclick = logout;

    // search : Entrée -> page browse avec q
    const gs = $('#globalSearch');
    gs.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const q = gs.value.trim();
        location.href = '/search' + (q ? '?q=' + encodeURIComponent(q) : '');
      }
    });
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); gs.focus(); gs.select(); }
      if (e.key === 'Escape') { $$('.pop').forEach(p => p.classList.remove('open')); closeSide(); }
    });

    initMiniChat(user);
    autoTrack();
    return user;
  }

  function renderBell(notifications) {
    const pop = $('#bellPop');
    const count = $('#bellCount');
    const unread = notifications.filter(n => !n.read).length;
    if (unread) { count.style.display = 'grid'; count.textContent = unread > 9 ? '9+' : unread; }
    else count.style.display = 'none';
    pop.innerHTML = `<div class="pop-head"><b>Notifications</b><a href="/notifications">Tout voir</a></div>` +
      (notifications.length ? notifications.slice(0, 8).map(n => `
        <div class="pop-item${n.read ? '' : ' unread'}" data-id="${esc(n.id)}" data-href="${esc(n.href || '/dashboard')}">
          <span class="pi-ic">${icon(n.icon || 'zap')}</span>
          <div><p>${esc(n.text)}</p><time>${timeAgo(n.created_date || n.at)}</time></div>
        </div>`).join('')
        : `<div class="pop-empty">${icon('bell')}<br>Aucune notification pour le moment.</div>`) +
      (notifications.length ? `<div class="pop-foot"><a href="/notifications">Voir toutes les notifications${unread ? ` (${unread} non lues)` : ''}</a></div>` : '');
    $$('.pop-item', pop).forEach(el => el.onclick = async () => {
      const id = el.dataset.id;
      if (id) { try { await updateEntity('Notification', id, { read: true }); } catch { } }
      location.href = el.dataset.href;
    });
  }

  async function loadUser() {
    if (!token()) { location.href = '/login?next=' + encodeURIComponent(location.pathname); throw new Error('no token'); }
    try {
      const u = await api('entities/User/me');
      window.LD_USER = u;
      return u;
    } catch (e) {
      if (e.status === 401) { localStorage.removeItem(TOKEN_KEY); location.href = '/login'; }
      throw e;
    }
  }

  function logout() {
    const t = token();
    localStorage.removeItem(TOKEN_KEY);
    // laisse le serveur invalider le token puis redirige
    fetch('/api/apps/auth/logout', { headers: t ? { Authorization: 'Bearer ' + t } : {} }).finally(() => location.href = '/');
  }

  function initTheme() {
    const saved = localStorage.getItem('ld-theme') || 'dark';
    document.documentElement.dataset.theme = saved;
    const btn = $('#themeBtn');
    if (btn) btn.innerHTML = icon(saved === 'dark' ? 'sun' : 'moon');
  }
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('ld-theme', next);
    $('#themeBtn').innerHTML = icon(next === 'dark' ? 'sun' : 'moon');
  }

  /* ---------------- Mini assistant chat ---------------- */
  function initMiniChat(user) {
    const fab = $('#fab'), box = $('#miniChat'), close = $('#mcClose'), input = $('#mcInput'), send = $('#mcSend'), body = $('#mcBody');
    fab.onclick = () => { box.classList.add('open'); fab.classList.add('hidden'); if (!body.dataset.init) { body.dataset.init = '1'; addMsg('ai', `Salut ${user?.display_name?.split(' ')[0] || ''} 👋 Je suis l'assistant LinkDrop. Une question sur les transferts, l'AI Studio ou les imports ?`); } input.focus(); };
    close.onclick = () => { box.classList.remove('open'); fab.classList.remove('hidden'); };
    function addMsg(who, text) {
      const el = document.createElement('div');
      el.className = 'msg ' + who;
      el.innerHTML = `<span class="m-av">${who === 'ai' ? icon('bot') : esc(initials(user?.display_name || 'M'))}</span><div class="bubble">${esc(text).replace(/\n/g, '<br>')}</div>`;
      body.appendChild(el); body.scrollTop = body.scrollHeight;
    }
    async function sendMsg() {
      const text = input.value.trim();
      if (!text || send.disabled) return;
      const history = $$('.msg', body).map(m => ({ role: m.classList.contains('me') ? 'user' : 'assistant', content: $('.bubble', m)?.textContent || '' }))
        .filter(m => m.content && m.content !== '…');
      input.value = ''; addMsg('me', text);
      send.disabled = true;
      const wait = document.createElement('div'); wait.className = 'msg ai'; wait.innerHTML = `<span class="m-av">${icon('bot')}</span><div class="bubble">…</div>`;
      body.appendChild(wait); body.scrollTop = body.scrollHeight;
      try {
        const r = await social('ai/chat', { method: 'POST', body: JSON.stringify({ temporary: true, message: text, messages: history.slice(-14), stream: false }) });
        wait.remove(); addMsg('ai', r.reply || r.message || 'Je n’ai pas pu répondre.');
      } catch (e) { wait.remove(); addMsg('ai', 'Erreur : ' + (e.message || 'service indisponible')); }
      finally { send.disabled = false; input.focus(); }
    }
    send.onclick = sendMsg;
    input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMsg(); });
  }

  /* ---------------- Modal helper ---------------- */
  function openModal(html) {
    let back = $('#modalRoot');
    if (!back) { back = document.createElement('div'); back.id = 'modalRoot'; document.body.appendChild(back); }
    back.innerHTML = `<div class="modal-back open"><div class="modal">${html}</div></div>`;
    const close = () => { back.innerHTML = ''; };
    $('.modal-back', back).addEventListener('click', e => { if (e.target.classList.contains('modal-back')) close(); });
    $$('[data-close-modal]', back).forEach(b => b.onclick = close);
    return { root: back, close };
  }

  /* ---------------- Sparkline SVG ---------------- */
  function sparkline(points, color = '#a855f7') {
    const w = 110, h = 44, min = Math.min(...points, 0), max = Math.max(...points, 1);
    const range = max - min || 1;
    const step = w / Math.max(1, points.length - 1);
    const coords = points.map((p, i) => [i * step, h - 4 - ((p - min) / range) * (h - 10)]);
    const line = coords.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)).join(' ');
    const area = line + ` L${w} ${h} L0 ${h} Z`;
    const id = 'sp' + Math.random().toString(36).slice(2, 8);
    return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${color}" stop-opacity=".45"/><stop offset="1" stop-color="${color}" stop-opacity="0"/>
      </linearGradient></defs>
      <path d="${area}" fill="url(#${id})"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

  window.LD = { $, $$, icon, api, social, uploadFile, listEntity, createEntity, updateEntity, deleteEntity, loadNotifications, serverFn, FN, esc, fmtBytes, fmtNum, timeAgo, initials, daysAgo, dayKey, toast, renderShell, openModal, sparkline, brandSvg, APP_ID, trackNav, autoTrack, token, logout, loadUser };
})();

/* Bouton flottant vers le journal de l'agent (temps réel). */
(function () {
  if (typeof document === 'undefined') return;
  function mount() {
    if (document.getElementById('agent-launch')) return;
    const b = document.createElement('button');
    b.id = 'agent-launch';
    b.type = 'button';
    b.className = 'act-launcher';
    b.setAttribute('aria-label', 'Ouvrir le journal de l’agent');
    const dot = document.createElement('span');
    dot.className = 'act-launcher-dot';
    b.appendChild(dot);
    b.appendChild(document.createTextNode('Agent'));
    b.addEventListener('click', () => { window.location.href = '/activity'; });
    document.body.appendChild(b);
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
