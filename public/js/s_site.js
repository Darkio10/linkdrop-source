'use strict';
import { serverFn, $ } from './common.js';

const GET_PUBLIC_SITE = 'ccfde4869adae722ccd4e30bab3226b4ce95cc2b9cca23808a1466fc849b91da';
const root = $('#site-root');
const siteId = decodeURIComponent((location.pathname.split('/')[2] || '').split('?')[0]);

async function load() {
  if (!siteId) { root.innerHTML = '<div class="upload-card"><h1 class="page-title">Site introuvable</h1></div>'; return; }
  try {
    const res = await serverFn(GET_PUBLIC_SITE, { site_id: siteId });
    const site = res && res.result !== undefined ? res.result : res;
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
