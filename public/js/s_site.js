'use strict';
import { api, $ } from './common.js';

const root = $('#site-root');
const siteId = decodeURIComponent((location.pathname.split('/')[2] || '').split('?')[0]);

async function load() {
  if (!siteId) { root.innerHTML = '<div class="upload-card"><h1 class="page-title">Site introuvable</h1></div>'; return; }
  try {
    const res = await api('/api/site/' + encodeURIComponent(siteId));
    const site = res.site;
    if (!site || !site.html) {
      root.innerHTML = '<div class="upload-card"><h1 class="page-title">Site non publié</h1><p class="dz-hint">Ce site n\'est pas encore publié.</p></div>';
      return;
    }
    document.title = (site.title || 'Site') + ' — LinkDrop';
    const frame = document.createElement('iframe');
    frame.style.cssText = 'width:100%;height:70vh;border:1px solid var(--border);border-radius:16px;background:#fff';
    frame.setAttribute('title', site.title || 'Site');
    frame.srcdoc = site.html;
    root.innerHTML = '';
    root.appendChild(frame);
  } catch (e) {
    console.error(e);
    root.innerHTML = '<div class="upload-card"><h1 class="page-title">Site non disponible</h1><p class="dz-hint">Impossible de charger ce site.</p></div>';
  }
}

load();
