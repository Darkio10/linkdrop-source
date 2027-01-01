# LinkDrop Files — projet indépendant

Application de partage de fichiers (envoi, liens de téléchargement, mot de passe, expiration, chat public, AI Studio, hébergement de sites).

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
| `APP_URL` | URL publique utilisée dans les liens de réinitialisation de mot de passe (ex. `https://linkdrop-fr.onrender.com`). |
| `RESEND_API_KEY` | Clé Resend pour envoyer les e-mails de réinitialisation. Sans cette clé, le serveur renvoie directement le lien/jeton dans la réponse API, utilisé par `/forgot-password`. |
| `MAIL_FROM` | Expéditeur Resend (ex. `LinkDrop <noreply@mondomaine.fr>`). |
| `AI_API_KEY` ou `OPENAI_API_KEY` | Clé d’une API compatible OpenAI pour l’assistant IA et le Creator Studio. Aucune clé n’est exposée au navigateur : les appels passent par `/api/social/ai`. |
| `AI_API_BASE` | Base URL de l’API OpenAI-compatible (par défaut `https://api.openai.com/v1`). |
| `AI_MODEL` | Modèle utilisé (par défaut `gpt-4o-mini`). |

Sans `AI_API_KEY`/`OPENAI_API_KEY`, l’IA utilise un assistant local de secours pour la reformulation, les résumés, les idées de posts, les descriptions et le chat d’aide. L’historique est enregistré en base (`ai_history`).

## Vérification locale

```bash
node --check server.js
node --check social-server.js
for f in custom/common.js custom/chat.js custom/hub.js custom/account.js custom/admin.js; do node --check "$f"; done
node server.js 8098
```

Puis ouvrir `http://localhost:8098/chat`, `/feed`, `/explore`, `/search`, `/creator`, `/settings`, `/help`, `/status`, `/leaderboard`, `/admin` et `/forgot-password`. Le premier compte inscrit devient administrateur.
