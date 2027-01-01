# Baseline — avant refonte « de zéro »

Snapshot gelé du dépôt `linkdrop-source` au début de la refonte.
Branche de travail : `rebuild` (depuis `main`).
Tag de rollback : `live-avant-refonte`.

## 1. État de départ

- Dernier commit de `main` : `5a99863` — « CSS : effet de pression au clic sur tous les boutons + focus visibles »
- Serveur local de test : `node server.js 8099` avec
  - `OPENROUTER_API_KEY` = contenu de `/data/data/com.termux/files/usr/tmp/opencode/local-ai.key`
  - `OPENROUTER_API_BASE=http://127.0.0.1:8787/api/v1` (mock `mock-openrouter.js`)
  - `DATA_DIR=/data/data/com.termux/files/usr/tmp/opencode/ai-test`
- Mock OpenRouter : `127.0.0.1:8787` (endpoints `/api/v1/models`, `/api/v1/chat/completions` SSE/non-stream, sans auth ni rate limit).

## 2. Schéma de données (figé pour la refonte)

Tables du backend social (`social-server.js`) :
`social_profiles`, `sessions`, `communities`, `community_members`, `community_bans`,
`community_invites`, `channels`, `channel_members`, `messages`, `reactions`,
`channel_reads`, `dm_threads`, `dm_members`, `posts`, `post_likes`, `post_saves`,
`post_comments`, `follows2`, `follow_requests`, `blocks`, `mutes`, `reports2`,
`mod_logs`, `announcements`, `xp_log`, `polls`, `poll_votes`, `events`,
`event_rsvps`, `social_settings`, `ai_history`, `ai_conversations`, `ai_messages`,
`nav_history`, `community_roles`, `channel_permissions`, `post_collections`,
`post_collection_items`.

Tables du backend de base (`server.js`) :
`entities`, `users`, `tokens`, `uploads`, `chat_messages`.

**Décision** : le schéma est conservé tel quel pour la refonte (pas de perte de données,
pas de migration risquée). Toute évolution ultérieure se fera par migration explicite.

## 3. Inventaire des routes

### `/api/social/*` (routes publiques sans token — utilisateur `guest`)
- `GET  /api/social/status` — stats hub (utilisateurs, communautés, posts, messages)
- `GET  /api/social/bootstrap`
- `GET  /api/social/me` — profil (guest si anonyme)
- `GET/POST /api/social/users`, détails, modification
- `GET/POST /api/social/communities` + membres, bans, invitations, rôles
- `GET/POST /api/social/channels` + membres, permissions, lectures
- `GET/POST /api/social/messages` (canaux)
- `GET/POST /api/social/dm` (+ messages)
- `GET/POST /api/social/posts` (+ likes, saves, commentaires, collections)
- `GET/POST /api/social/comments`
- `GET /api/social/notifications`
- `GET /api/social/leaderboard?period=week|all`
- `GET /api/social/search`
- `GET /api/social/trending`
- `GET /api/social/suggestions`
- `GET /api/social/announcements`
- `GET/POST /api/social/events` + RSVPs
- `POST /api/social/reports`
- `GET /api/social/invites/:code`
- `GET/POST /api/social/admin` (modération, rôles)
- `GET /api/social/help`

### `/api/social/ai/*` (accessibles sans compte)
- `GET  /api/social/ai/status`
- `GET/POST /api/social/ai/conversations` (CRUD : lister, créer, renommer, supprimer)
- `POST /api/social/ai/chat` (non-stream et stream SSE)
- `POST /api/social/ai/regenerate`
- `GET  /api/social/ai/conversations/:id/messages`
- ~~`GET /api/social/ai/key`~~ — supprimée, la clé n'est jamais exposée (404 vérifié)

### `/api/apps/{appId}/...`
- API entités génériques (`/entities/:name...`)
- Auth Base44 (`/auth/...`)
- `Core/UploadFile`, `Core/UploadPrivateFile` (uploads, jusqu'à 500 Go)

### Autres
- Chat WebSocket (`/chat` temps réel)
- Hébergement de sites, fonctions serveur (`/_serverFn/...`)
- Routes statiques : `/`, `/login`, `/register`, `/feed`, `/chat`, `/calendar`, `/settings`,
  `/dashboard`, `/assistant`, `/ai`, `/explore`, `/search`, `/creator`, `/help`,
  `/status`, `/leaderboard`, `/admin`

## 4. Variables d'environnement

| Variable | Rôle |
| --- | --- |
| `PORT` | Port d'écoute (défaut 8080 ; argument `node server.js <port>` accepté) |
| `DATA_DIR` / `DB_PATH` | Base SQLite et uploads (Render : `/var/data` s'il est monté) |
| `OPENROUTER_API_KEY` (prioritaire) ou `AI_API_KEY`/`OPENAI_API_KEY` | Clé serveur-side uniquement |
| `AI_API_BASE`/`OPENROUTER_API_BASE` | Base du fournisseur (défaut `https://openrouter.ai/api/v1`) |
| `AI_MODEL`/`OPENROUTER_MODEL` | Modèle (défaut `deepseek/deepseek-v4.1-flash-1214`) |

Aucune clé dans le dépôt. `data/`, `data/uploads/`, `static/workspace/` ignorés par Git.

## 5. Résultats de référence (capturés)

### Suite IA locale (`ai-test.mjs`) : **31/31 passent**
Inclut : chat non-stream, streaming SSE, meta conv id, regenerate persistant,
isolation entre utilisateurs, conversations temporaires non sauvegardées,
route legacy `/ai`, accès anonyme (guest), 404 sur conversation supprimée, etc.

### Smoke live `https://linkdrop-fr.onrender.com`
| Test | Résultat |
| --- | --- |
| Pages `/`, `/login`, `/register`, `/feed`, `/chat`, `/calendar`, `/settings`, `/dashboard`, `/assistant`, `/ai`, `/explore`, `/search`, `/creator`, `/help`, `/status`, `/leaderboard`, `/admin` | 200 |
| `/mfa` | 302 → `/login` (suppression MFA confirmée) |
| Preflight CORS `OPTIONS /api/social/ai/chat` | 204 |
| `GET /api/social/ai/key` | 404 (clé jamais exposée) |
| `GET /api/social/ai/status` sans token | 200 (openrouter, modèle par défaut, streaming) |
| `GET /api/social/me` sans token | 200 (utilisateur `guest`) |

## 6. Décisions de gel (phase 0)

1. Conserver le schéma SQLite actuel (§2).
2. Conserver l'accès anonyme via utilisateur `guest` réel pour **toutes** les routes `/api/social/*`.
3. Conserver l'absence de MFA/e-mail/OTP.
4. Conserver la limite d'upload 500 Go par fichier (`MAX_UPLOAD_BYTES`).
5. Conserver le design system violet/dark + effets de pression au clic ; la refonte CSS part de ces fondamentaux.
6. Conserver l'IA serveur-side (OpenRouter prioritaire) sans jamais exposer la clé.

## 7. Fichiers de référence

- `server.js` (backend base), `social-server.js` (backend social/IA), `ai-service.js` (passerelle IA)
- `custom/common.js`, `custom/ld.css`, `custom/ai.js`, `custom/chat.js`, `custom/hub.js`,
  `custom/social.js`, `custom/account.js`, `custom/admin.js`, `custom/dashboard.js`, `custom/studio.js`
- `LISEZMOI.md` (documentation)