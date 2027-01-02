'use strict';
const fs = require('fs');
const path = require('path');

// Charge la configuration d'exécution (port, données, uploads, IA) sans
// dépendance externe. Priorité : arguments > PORT > 8080.
function loadConfig({ env = process.env, argv = process.argv, root = process.cwd() } = {}) {
  const port = Number(argv[2] || env.PORT || 8080);
  const publicDir = fs.existsSync(path.join(root, 'public')) ? path.join(root, 'public') : root;

  let dataDir;
  if (env.DATA_DIR) dataDir = path.resolve(env.DATA_DIR);
  else if (env.DB_PATH) dataDir = path.dirname(path.resolve(env.DB_PATH));
  else {
    try { fs.accessSync('/var/data', fs.constants.W_OK); dataDir = '/var/data'; }
    catch { dataDir = path.join(root, 'data'); }
  }

  const dbPath = env.DB_PATH ? path.resolve(env.DB_PATH) : path.join(dataDir, 'linkdrop.db');

  return {
    port,
    root,
    publicDir,
    customDir: path.join(root, 'custom'),
    dataDir,
    dbPath,
    uploadDir: path.join(dataDir, 'uploads'),
    maxUploadBytes: 1024 * 1024 * 1024 * 1024, // 1 To par import/fichier
    maxJsonBytes: 4 * 1024 * 1024,
    maxBodyBytes: 600 * 1024 * 1024,
    appId: '6b358c86fd23ee4b3e3d1fcc',
    ai: {
      key: env.OPENROUTER_API_KEY || env.AI_API_KEY || env.OPENAI_API_KEY || '',
      base: env.AI_API_BASE || env.OPENROUTER_API_BASE || 'https://openrouter.ai/api/v1',
      model: env.AI_MODEL || env.OPENROUTER_MODEL || 'deepseek/deepseek-v4.1-flash-1214',
    },
  };
}

module.exports = { loadConfig };