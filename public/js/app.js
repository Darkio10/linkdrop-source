/* =========================================================================
   LinkDrop — Frontend refondu (vanilla JS, module)
   Routage côté client, upload de fichiers, toast, menu mobile.
   ========================================================================= */

'use strict';

const API_BASE = ''; // même origine

/* ---------- État ---------- */
const state = {
  files: [],           // {file, preview, size}
  password: '',
  expireAt: '',
  downloadLimit: '0',
  importUrl: '',
  loading: false,
};

/* ---------- Sélecteurs ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

const navToggle = $('#nav-toggle');
const navMenu = $('.nav-links');
const fileInput = $('#file-input');
const dropzone = $('#dropzone');
const dzBrowse = $('#dz-browse') || $('.dz-browse');
const tabs = $$('.upload-tabs .tab');
const tabPanels = $$('.tab-panel');
const btnCreate = $('#btn-create');
const btnClear = $('#btn-clear');
const btnImport = $('#btn-import');
const upPassword = $('#up-password');
const upExpireAt = $('#up-expire-at');
const upImportExpireAt = $('#up-import-expire-at');
const upLimit = $('#up-limit');
const upUrl = $('#up-url');
const progressBox = $('#upload-progress');
const progressFill = $('.progress-fill');
const progressText = $('.progress-text');
const resultSection = $('#result');
const resultUrl = $('#result-url');
const btnCopy = $('#btn-copy');
const btnNew = $('#btn-new');
const toastEl = $('#toast');

/* ---------- Toast ---------- */
function toast(message, kind = 'info') {
  toastEl.textContent = message;
  toastEl.className = `toast ${kind} show`;
  setTimeout(() => { toastEl.classList.remove('show'); }, 3000);
}

/* ---------- Navigation mobile ---------- */
navToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});

/* Fermer le menu au clic sur un lien */
$$('.nav-link').forEach(a => {
  a.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- Tabs upload ---------- */
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    const target = tab.textContent.trim().includes('URL') ? 'import' : 'files';
    tabPanels.forEach(p => p.hidden = true);
    const panel = target === 'import' ? tabPanels[1] : tabPanels[0];
    if (panel) panel.hidden = false;
    updateCreateState();
  });
});

/* ---------- Dropzone ---------- */
if (dzBrowse) dzBrowse.addEventListener('click', (e) => { e.stopPropagation(); fileInput.click(); });

dropzone.addEventListener('click', (e) => {
  if (e.target.closest('.dz-browse')) return;
  fileInput.click();
});

['dragenter', 'dragover'].forEach(evt => {
  dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });
});
['dragleave', 'drop'].forEach(evt => {
  dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
  });
});

dropzone.addEventListener('drop', (e) => {
  const files = Array.from(e.dataTransfer.files || []);
  handleFiles(files);
});

fileInput.addEventListener('change', (e) => {
  handleFiles(Array.from(e.target.files || []));
  e.target.value = ''; // reset pour permettre re-sélection du même fichier
});

function handleFiles(fileList) {
  for (const file of fileList) {
    if (state.files.some(f => f.name === file.name && f.size === file.size && f.lastModified === file.lastModified)) continue;
    state.files.push({ file });
  }
  renderDropzone();
  updateCreateState();
  btnClear.hidden = false;
}

function renderDropzone() {
  if (state.files.length === 0) {
    dropzone.querySelector('.dz-title').textContent = 'Déposez vos fichiers ici';
    dropzone.querySelector('.dz-hint').textContent = 'N\'importe quel type : photos, vidéo, archives, documents.';
    dropzone.querySelector('.dz-icon').innerHTML = '<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>';
    if (dzBrowse) dzBrowse.hidden = false;
    return;
  }
  dropzone.querySelector('.dz-title').textContent = `${state.files.length} fichier(s) sélectionné(s)`;
  const total = state.files.reduce((s, f) => s + f.file.size, 0);
  const mb = (total / 1024 / 1024).toFixed(2);
  dropzone.querySelector('.dz-hint').textContent = `${mb} Mo au total · Cliquez pour modifier`;
  dropzone.querySelector('.dz-icon').innerHTML = `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#34D399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
  if (dzBrowse) dzBrowse.hidden = true;
}

btnClear.addEventListener('click', () => {
  state.files = [];
  renderDropzone();
  updateCreateState();
  btnClear.hidden = true;
});

/* ---------- Form fields ---------- */
function pad2(n) { return String(n).padStart(2, '0'); }
function setDefaultExpiry(input, days = 7) {
  if (!input) return;
  const d = new Date(Date.now() + days * 86400000);
  input.value = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}
function expiryIso(input) {
  const v = input && input.value;
  if (!v) return '';
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? '' : d.toISOString();
}
setDefaultExpiry(upExpireAt);
setDefaultExpiry(upImportExpireAt);

[upPassword, upExpireAt, upLimit, upUrl, upImportExpireAt].forEach(el => {
  if (!el) return;
  el.addEventListener('input', () => {
    state.password = upPassword.value;
    state.expireAt = expiryIso(upExpireAt);
    state.downloadLimit = upLimit.value;
    state.importUrl = upUrl.value;
    updateCreateState();
  });
});

function updateCreateState() {
  const hasFiles = state.files.length > 0;
  const validUrl = state.importUrl.trim().length > 0;
  const active = tabs.find(t => t.classList.contains('active'));
  const isImport = active && active.textContent.trim().includes('URL');
  const ready = isImport ? validUrl : hasFiles;
  btnCreate.disabled = !ready || state.loading;
  if (btnImport) btnImport.disabled = !validUrl || state.loading;
}

/* ---------- Upload ---------- */
const CHUNKED_THRESHOLD = 16 * 1024 * 1024; // 16 Mo → upload par morceaux parallèle
const CHUNK_CONCURRENCY = 6;

async function uploadChunked(files, opts) {
  const { password, expiresAt, downloadLimit, onProgress } = opts;
  const totalBytes = files.reduce((s, f) => s + f.size, 0);
  const tokens = [];
  let baseDone = 0;
  let lastT = performance.now();
  let lastBytes = 0;
  let speed = 0;
  const report = (extra) => {
    const loaded = baseDone + (extra || 0);
    const nowT = performance.now();
    const dt = (nowT - lastT) / 1000;
    if (dt >= 0.2) {
      const inst = (loaded - lastBytes) / dt;
      speed = speed ? speed * 0.6 + inst * 0.4 : inst;
      lastT = nowT;
      lastBytes = loaded;
    }
    if (onProgress) onProgress({ loaded, total: totalBytes, speed });
  };
  for (const file of files) {
    const initRes = await fetch(`${API_BASE}/api/upload/chunked/init`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: file.name, size: file.size, mime: file.type || 'application/octet-stream' }),
    });
    const init = await initRes.json().catch(() => ({}));
    if (!initRes.ok || init.ok === false) throw new Error(init.error || `Échec d'initialisation (HTTP ${initRes.status})`);
    const { uploadId, chunkSize } = init;
    const totalChunks = Math.ceil(file.size / chunkSize);
    let nextIndex = 0;
    let fileDone = 0;
    const worker = async () => {
      for (;;) {
        const idx = nextIndex++;
        if (idx >= totalChunks) return;
        const start = idx * chunkSize;
        const end = Math.min(file.size, start + chunkSize);
        const blob = file.slice(start, end);
        let lastErr = null;
        for (let attempt = 0; attempt < 4; attempt++) {
          try {
            const r = await fetch(`${API_BASE}/api/upload/chunked/chunk?uploadId=${encodeURIComponent(uploadId)}&index=${idx}`, {
              method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: blob,
            });
            const j = await r.json().catch(() => ({}));
            if (!r.ok || j.ok === false) throw new Error(j.error || `HTTP ${r.status}`);
            fileDone += (end - start);
            report(fileDone);
            lastErr = null;
            break;
          } catch (e) {
            lastErr = e;
            await new Promise(res => setTimeout(res, 350 * (attempt + 1)));
          }
        }
        if (lastErr) throw lastErr;
      }
    };
    const workerCount = Math.max(1, Math.min(CHUNK_CONCURRENCY, totalChunks || 1));
    await Promise.all(Array.from({ length: workerCount }, () => worker()));
    const compRes = await fetch(`${API_BASE}/api/upload/chunked/complete`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uploadId }),
    });
    const comp = await compRes.json().catch(() => ({}));
    if (!compRes.ok || comp.ok === false) throw new Error(comp.error || `Échec de finalisation (HTTP ${compRes.status})`);
    tokens.push(comp.file);
    baseDone += file.size;
    report(0);
  }
  const createRes = await fetch(`${API_BASE}/api/transfer/create`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ files: tokens.map(t => ({ id: t.id })), password, expiresAt, downloadLimit }),
  });
  const created = await createRes.json().catch(() => ({}));
  if (!createRes.ok || created.ok === false) throw new Error(created.error || `Échec de création (HTTP ${createRes.status})`);
  return created;
}

async function createTransfer() {
  if (state.loading) return;
  const active = tabs.find(t => t.classList.contains('active'));
  const isImport = active && active.textContent.trim().includes('URL');

  if (isImport) {
    await doImport();
    return;
  }

  const files = state.files.map(i => i.file);
  if (!files.length) return;
  const totalSize = files.reduce((s, f) => s + f.size, 0);
  const expiresAt = expiryIso(upExpireAt);
  if (expiresAt && new Date(expiresAt).getTime() <= Date.now() + 1000) {
    toast('La date d’expiration doit être dans le futur', 'error');
    return;
  }

  state.loading = true;
  btnCreate.classList.add('btn--loading');
  progressBox.hidden = false;
  btnCreate.disabled = true;
  progressFill.style.width = '0%';
  progressText.textContent = 'Préparation…';
  const useChunked = totalSize >= CHUNKED_THRESHOLD || files.some(f => f.size >= CHUNKED_THRESHOLD);

  try {
    if (useChunked) {
      const data = await uploadChunked(files, {
        password: state.password,
        expiresAt,
        downloadLimit: state.downloadLimit,
        onProgress: ({ loaded, total, speed }) => {
          const pct = total ? Math.round((loaded / total) * 100) : 0;
          progressFill.style.width = `${pct}%`;
          const sp = speed ? ` · ${formatBytes(speed)}/s` : '';
          progressText.textContent = `Envoi rapide… ${pct}% (${formatBytes(loaded)} / ${formatBytes(total)})${sp}`;
        },
      });
      progressFill.style.width = '100%';
      progressText.textContent = 'Terminé';
      showResult(data);
      toast('Transfert créé avec succès');
    } else {
      const formData = new FormData();
      for (const file of files) formData.append('files', file, file.name);
      formData.append('password', state.password);
      formData.append('expiresAt', expiresAt || '');
      formData.append('downloadLimit', state.downloadLimit || '0');
      const res = await new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.upload.addEventListener('progress', (e) => {
          if (e.lengthComputable) {
            const pct = Math.round((e.loaded / e.total) * 100);
            progressFill.style.width = `${pct}%`;
            progressText.textContent = `Envoi… ${pct}%`;
          }
        });
        xhr.addEventListener('load', () => {
          let data;
          try { data = JSON.parse(xhr.responseText); } catch { data = { ok: false, error: 'Réponse invalide' }; }
          resolve({ ok: xhr.status >= 200 && xhr.status < 300, status: xhr.status, data });
        });
        xhr.addEventListener('error', () => reject(new Error('Erreur réseau')));
        xhr.addEventListener('abort', () => reject(new Error('Annulé')));
        xhr.open('POST', `${API_BASE}/api/upload`);
        xhr.send(formData);
      });
      if (!res.ok) throw new Error(res.data.error || `Échec (HTTP ${res.status})`);
      showResult(res.data);
      toast('Transfert créé avec succès');
    }
  } catch (err) {
    toast(err.message || 'Erreur lors de l\'envoi', 'error');
    progressText.textContent = err.message || 'Erreur lors de l’envoi';
    console.error(err);
  } finally {
    state.loading = false;
    btnCreate.classList.remove('btn--loading');
    btnCreate.disabled = false;
    setTimeout(() => {
      progressFill.style.width = '0%';
      progressText.textContent = 'Préparation…';
    }, 900);
  }
}

async function doImport() {
  const urlInput = $('#up-url');
  if (urlInput) state.importUrl = urlInput.value.trim();
  if (!state.importUrl) { toast('Collez un lien à importer', 'error'); return; }
  const label = btnImport ? btnImport.textContent : '';
  state.loading = true;
  btnCreate.classList.add('btn--loading');
  btnCreate.disabled = true;
  if (btnImport) { btnImport.disabled = true; btnImport.classList.add('btn--loading'); btnImport.textContent = 'Import en cours…'; }
  progressBox.hidden = false;
  progressFill.style.width = '35%';
  progressText.textContent = 'Import en cours — récupération des fichiers…';
  try {
    const res = await fetch(`${API_BASE}/api/import`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: state.importUrl, expiresAt: expiryIso(upImportExpireAt) || undefined }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) {
      throw new Error(data.error || `Échec de l'import (HTTP ${res.status})`);
    }
    progressFill.style.width = '100%';
    progressText.textContent = 'Import terminé';
    showResult(data);
    toast(data.warning || `Transfert importé (${data.fileCount || 1} fichier(s))`);
  } catch (err) {
    toast(err.message || 'Erreur lors de l\'import', 'error');
    progressText.textContent = err.message || 'Erreur lors de l’import';
    console.error(err);
  } finally {
    state.loading = false;
    btnCreate.classList.remove('btn--loading');
    btnCreate.disabled = false;
    if (btnImport) { btnImport.classList.remove('btn--loading'); btnImport.textContent = label || 'Importer ce transfert'; }
    setTimeout(() => { progressBox.hidden = true; progressFill.style.width = '0%'; }, 900);
    updateCreateState();
  }
}

function showResult(data) {
  const url = data.url || data.link || data.shortUrl || data.id;
  const size = data.totalSize ? formatBytes(data.totalSize) : '—';
  const files = data.fileCount !== undefined ? `${data.fileCount} fichier(s)` : '—';
  const expire = data.expiresAt ? new Date(data.expiresAt).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : '—';
  resultUrl.value = url;
  $('#result-size').textContent = size;
  $('#result-files').textContent = files;
  $('#result-expire').textContent = expire;
  resultSection.hidden = false;
  resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

btnCreate.addEventListener('click', createTransfer);
if (btnImport) btnImport.addEventListener('click', doImport);

btnCopy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(resultUrl.value);
    toast('Lien copié dans le presse-papiers');
  } catch { toast('Impossible de copier', 'error'); }
});

btnNew.addEventListener('click', () => {
  state.files = [];
  renderDropzone();
  updateCreateState();
  btnClear.hidden = true;
  resultSection.hidden = true;
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- Helpers ---------- */
function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return '—';
  const k = 1024;
  const sizes = ['o', 'Ko', 'Mo', 'Go', 'To'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/* ---------- Initialisation ---------- */
renderDropzone();
updateCreateState();

console.log('[LinkDrop] frontend initialisé');
