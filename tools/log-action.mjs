#!/usr/bin/env node
/*
 * Log une action dans le journal de l'agent (visible en temps réel sur /activity).
 * Usage :
 *   node tools/log-action.mjs --tool "git" --summary "push main" --status ok
 *   node tools/log-action.mjs --tool "curl" --summary "GET /api/social/activity" --status ok --meta '{"status":200}'
 * Variables : ACTIVITY_URL (défaut http://127.0.0.1:8099),
 *             ACTIVITY_TOKEN (sinon lu dans ACTIVITY_TOKEN_FILE).
 */
'use strict';
import fs from 'node:fs';

function arg(name, fallback) {
  const i = process.argv.indexOf('--' + name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const tool = arg('tool');
const summary = arg('summary');
const status = arg('status', 'ok');
const metaRaw = arg('meta', '');

if (!tool || !summary) {
  console.error('Usage : log-action.mjs --tool <nom> --summary <texte> [--status ok|warn|error] [--meta <json>]');
  process.exit(2);
}

const base = process.env.ACTIVITY_URL || 'http://127.0.0.1:8099';
const tokenFile = process.env.ACTIVITY_TOKEN_FILE || '/data/data/com.termux/files/usr/tmp/opencode/activity_token';
const token = process.env.ACTIVITY_TOKEN || (fs.existsSync(tokenFile) ? fs.readFileSync(tokenFile, 'utf8').trim() : '');

let meta = null;
if (metaRaw) {
  try { meta = JSON.parse(metaRaw); }
  catch { meta = { raw: metaRaw }; }
}

fetch(base + '/api/social/activity', {
  method: 'POST',
  headers: {
    'content-type': 'application/json',
    ...(token ? { 'x-agent-token': token } : {}),
  },
  body: JSON.stringify({ tool, summary, status, meta }),
}).then(async res => {
  const body = await res.text().catch(() => '');
  if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + body);
  console.log('logged:', tool, '-', summary);
}).catch(err => {
  console.error('log-action: échec :', err.message);
  process.exit(1);
});