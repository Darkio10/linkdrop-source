# LinkDrop Files — source reconstruit

Le vrai code source de https://leakdrop.base44.app/ n'est **pas public** : le site ne déploie que la build minifiée (pas de source maps), et le projet vit dans l'éditeur Base44 de son auteur.

Ce dossier contient la meilleure reconstruction possible : les 102 fichiers JS du site **dé-minifiés** avec `webcrack` (formatage, désobfuscation, modules recassés), organisés en arborescence source.

## Structure

- `index.html` — page d'entrée originale
- `assets/`, `pages/`, `static/` — **la build originale déployable telle quelle** (c'est ce que le site sert réellement ; à déployer sur Vercel/Netlify pour avoir le site en ligne)
- `src/pages/` — les pages/routes (28 fichiers : studio, dashboard, chat, login, admin, t._code, s._siteId…)
- `src/components/` — composants (17 : CreateTransferPanel, TransferCard, FileItem, DropZone…)
- `src/lib/` — SDK et utilitaires (17 : client Base44 `dist-fQ_55YE0`, auth, useQuery, useServerFn…)
- `src/vendor/` — dépendances embarquées (40 : React, TanStack Router/Query, icons lucide…)
- `src/assets/` — CSS compilé

## Limites

- Le JSX apparaît sous forme d'appels `jsx()` — c'est du code compilé, pas le `.tsx` original
- Les noms de variables restent courts (`e`, `t`, `w`…) — la déobfuscation ne peut pas deviner les vrais noms
- Le backend (fonctions serveur) n'est pas inclus dans la build — il est recréé dans `leakdrop-local/server.js`

## Pour le vrai source

Si le projet est le tien : dans l'éditeur Base44 (app.base44.com), ton app permet d'exporter/télécharger le code source original — c'est là qu'il vit.
