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
