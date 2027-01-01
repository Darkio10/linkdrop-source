# LinkDrop Files — projet indépendant

Application de partage de fichiers (envoi, liens de téléchargement, mot de passe, expiration, chat public, AI Studio, hébergement de sites). Les imports de fichiers acceptent jusqu'à 500 Go par fichier (limite serveur).

Projet **autonome** : aucun lien vers Base44 — le badge, le tracking et les ressources externes ont été retirés. Tout fonctionne en local avec le backend inclus.

## Lancer le projet complet (frontend + backend)

Node.js ≥ 22 requis, **zéro dépendance** :

```
node server.js        # ou npm start
```

→ http://localhost:8080 (autre port : `node server.js 3000`)

La base SQLite et les fichiers uploadés se créent dans `data/` au premier lancement.

## Déployer le frontend seul (Vercel, Netlify…)

La racine du dépôt (`index.html` + `assets/` + `pages/` + `static/`) est déployable en statique. `vercel.json` gère les routes. Attention : sans le serveur, les fonctions dynamiques (upload, comptes, chat, transferts) ne répondent pas — il faut héberger `server.js` ailleurs (VPS, Railway, Render…) ou utiliser le site en local.

## Structure

- `index.html`, `assets/`, `pages/`, `static/` — frontend original (build déployée)
- `server.js` — backend complet recréé : API entités, auth, uploads/downloads, chat WebSocket, fonctions serveur, AI Studio, hébergement de sites
- `src/` — version **dé-minifiée lisible** du frontend (pages / components / lib / vendor) pour comprendre le code
- `vercel.json` — réécritures SPA pour déploiement statique

## Note

Le vrai code source `.tsx` d'origine n'est pas public (app générée sur Base44) ; `src/` est la reconstruction dé-minifiée la plus fidèle.

## Variables d’environnement (Social Platform 2.0)

Le serveur reste **sans dépendance npm** et fonctionne sans aucune clé externe. Ces variables sont optionnelles :

| Variable | Rôle |
| --- | --- |
| `PORT` | Port d’écoute (par défaut `8080` ; un argument `node server.js 8098` est aussi accepté). |
| `OPENROUTER_API_KEY` (prioritaire) ou `AI_API_KEY` / `OPENAI_API_KEY` | Clé du fournisseur (OpenRouter prioritaire). Aucune clé n’est exposée au navigateur : les appels passent par `/api/social/ai`. |
| `AI_API_BASE` / `OPENROUTER_API_BASE` | Base URL (par défaut `https://openrouter.ai/api/v1` côté OpenRouter). |
| `AI_MODEL` / `OPENROUTER_MODEL` | Modèle (par défaut `deepseek/deepseek-v4.1-flash-1214` côté OpenRouter). |

Sans clé configurée, l’IA utilise un assistant local de secours pour la reformulation, les résumés, les idées de posts, les descriptions et le chat d’aide. L’historique est enregistré en base (`ai_history`).

## Variables d'environnement Render

Pour déployer sur Render (`linkdrop-fr`, service `srv-dcrc8sl9fdbs73b6dvj0`) configurez les variables suivantes dans l'interface Render :

| Variable | Rôle |
|---|---|
| `OPENROUTER_API_KEY` | Clé OpenRouter (obtenue depuis `/data/data/com.termux/files/usr/tmp/opencode/openrouter.key`, droits 600 — **jamais** envoyée au navigateur). |
| `AI_API_KEY` / `OPENAI_API_KEY` | Clé OpenAI compatible pour Creator Studio (si vous utilisez la compatibilité OpenRouter). |
| `AI_API_BASE` / `OPENROUTER_API_BASE` | Base URL (défaut `https://openrouter.ai/api/v1`). |
| `AI_MODEL` / `OPENROUTER_MODEL` | Modèle par défaut `deepseek/deepseek-v4.1-flash-1214`. |
| `DATA_DIR` | Répertoire persistant des données SQLite et uploadés (Render fournit `/var/data` s'il est monté, sinon `./data`). |
| `DB_PATH` | Chemin de la base SQLite (`path.join(DATA_DIR, 'linkdrop.db')`). |
| `PORT` | Port écoute (défaut `8080`, argument `node server.js 8098`). |
| `BUILD_CMD` / `START_CMD` | Exécuter `node --check server.js && rm -f data/linkdrop.db` puis `node server.js <port>`. |
| `REGION`, `BRANCH`, `ROOT_DIR` | Configurations Render (region, branche, répo). |

Aucune clé n'est stockée dans le dépôt ; `openrouter.key` réside hors du dépôt à `/data/data/com.termux/files/usr/t/u...` (voir ci-dessus). Le serveur détecte automatiquement `DATA_DIR`/`DB_PATH` et choisit `/var/data` quand possible.

## Assistant IA (OpenRouter)

L’assistant (pages `/assistant`, `/ai`, chat du mini-chat, historique des conversations) passe par le module `ai-service.js` et les routes `/api/social/ai/*` (status, conversations, chat, streaming SSE). Le modèle par défaut est `deepseek/deepseek-v4.1-flash-1214` ; `reasoning: {exclude:true}` masque le champ de raisonnement.

Les routes IA sont **accessibles sans compte** : sans token, elles utilisent un utilisateur « invité » (`guest`). Les conversations sont alors stockées sous cet utilisateur ; les routes sociales classiques (`/api/social/bootstrap`, etc.) conservent l’authentification.

## Vérification locale

node --check server.js
node --check social-server.js
for f in custom/common.js custom/chat.js custom/hub.js custom/account.js custom/admin.js; do node --check "$f"; done
node server.js 8098
```

Puis ouvrir `http://localhost:8098/chat`, `/feed`, `/explore`, `/search`, `/creator`, `/settings`, `/help`, `/status`, `/leaderboard`, `/admin`. Le premier compte inscrit devient administrateur.
