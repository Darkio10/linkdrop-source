'use strict';
import { initNav, toast, api, $ } from './common.js';

initNav();

const input = $('#import-url');
const msg = $('#import-msg');
const btnAnalyze = $('#btn-analyze');
const btnImport = $('#btn-import');
const result = $('#import-result');
const resultUrl = $('#result-url');
const resultOpen = $('#result-open');
const expirePreset = $('#import-expire-preset');

function expiryFromPreset(sel) {
  const v = sel && sel.value;
  if (!v) return new Date(Date.now() + 30 * 86400000).toISOString();
  if (v === 'never') return 'never';
  const days = Number(v);
  if (!Number.isFinite(days) || days <= 0) return 'never';
  return new Date(Date.now() + days * 86400000).toISOString();
}

const HOSTS = [
  [/gofile\.io/i, 'Gofile'],
  [/mega\.(?:nz|io|co\.nz|mz)/i, 'MEGA'],
  [/swisstransfer\.com/i, 'SwissTransfer'],
  [/mediafire\.com/i, 'MediaFire'],
  [/pixeldrain\.com/i, 'Pixeldrain'],
  [/wetransfer\.com|we\.tl/i, 'WeTransfer'],
  [/transfernow\.net/i, 'TransferNow'],
  [/wormhole\.app/i, 'Wormhole'],
  [/biteblob\.com|biteblob/i, 'BiteBlob'],
];

function detect(url) {
  return HOSTS.find(([re]) => re.test(url));
}

function update() {
  const url = input.value.trim();
  const valid = /^https?:\/\//i.test(url);
  const host = valid ? detect(url) : null;
  btnAnalyze.disabled = !valid;
  btnImport.disabled = !valid;
  msg.textContent = '';
  if (!valid) return;
  if (host) {
    const live = ['Gofile', 'MEGA'].includes(host[1]);
    msg.textContent = live
      ? `Lien ${host[1]} reconnu — les fichiers seront téléchargés et hébergés dans votre transfert.`
      : `Lien reconnu : ${host[1]}. Vous pouvez l'importer.`;
  } else msg.textContent = 'Service non reconnu — le lien sera enregistré comme transfert externe.';
}

input.addEventListener('input', update);
update();

btnAnalyze.addEventListener('click', () => {
  update();
  if (msg.textContent.includes('reconnu')) toast('Lien analysé');
});

btnImport.addEventListener('click', async () => {
  const url = input.value.trim();
  if (!url) return;
  btnImport.disabled = true;
  btnImport.classList.add('btn--loading');
  try {
    const data = await api('/api/import', { method: 'POST', body: { url, expiresAt: expiryFromPreset(expirePreset) } });
    const link = data.url || `/t/${data.code}`;
    resultUrl.value = location.origin + link;
    resultOpen.href = link;
    if (data.warning) { msg.textContent = data.warning; }
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
    toast('Transfert importé');
  } catch (e) {
    toast(e.message || 'Erreur lors de l\'import', 'error');
  } finally {
    btnImport.disabled = false;
    btnImport.classList.remove('btn--loading');
  }
});

$('#btn-copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(resultUrl.value);
    toast('Lien copié');
  } catch { toast('Impossible de copier', 'error'); }
});
