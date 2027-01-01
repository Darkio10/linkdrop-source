/* ============================================================
   LinkDrop — Social Platform 2.0 backend
   Chat temps réel, communautés, réseau social, XP, DM, admin.
   Aucune dépendance externe : node:sqlite + HTTP + WebSocket brut.
   ============================================================ */
const crypto = require('crypto');
const ai = require('./ai-service');

function createSocial(ctx) {
  const { db, authUser, sendJson, sendErr, readJson, rid, now, hashPassword, checkPassword } = ctx;
  const q = ctx.q;

  // -------------------------------------------------------------------------
  // Migrations / schéma
  // -------------------------------------------------------------------------
  db.exec(`
  CREATE TABLE IF NOT EXISTS social_profiles (
    user_id TEXT PRIMARY KEY, display_name TEXT, bio TEXT DEFAULT '', status TEXT DEFAULT '',
    avatar TEXT DEFAULT '', banner TEXT DEFAULT '', is_private INTEGER DEFAULT 0,
    verified INTEGER DEFAULT 0, xp INTEGER DEFAULT 0, title TEXT DEFAULT '', theme TEXT DEFAULT 'dark',
    notif_prefs TEXT DEFAULT '{}', privacy TEXT DEFAULT '{}', created_at TEXT, updated_at TEXT
  );
  CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY, user_id TEXT, token TEXT, user_agent TEXT, ip TEXT,
    created_at TEXT, last_seen TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
  CREATE TABLE IF NOT EXISTS communities (
    id TEXT PRIMARY KEY, name TEXT, slug TEXT, description TEXT DEFAULT '', banner TEXT DEFAULT '',
    icon TEXT DEFAULT '', visibility TEXT DEFAULT 'public', owner_id TEXT, created_at TEXT
  );
  CREATE TABLE IF NOT EXISTS community_members (
    community_id TEXT, user_id TEXT, role TEXT DEFAULT 'member', joined_at TEXT,
    PRIMARY KEY (community_id, user_id)
  );
  CREATE INDEX IF NOT EXISTS idx_cm_user ON community_members(user_id);
  CREATE TABLE IF NOT EXISTS community_bans (
    community_id TEXT, user_id TEXT, banned_until TEXT, reason TEXT, by TEXT, created_at TEXT,
    PRIMARY KEY (community_id, user_id)
  );
  CREATE TABLE IF NOT EXISTS community_invites (
    code TEXT PRIMARY KEY, community_id TEXT, created_by TEXT, created_at TEXT, expires_at TEXT,
    max_uses INTEGER DEFAULT 0, uses INTEGER DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS channels (
    id TEXT PRIMARY KEY, community_id TEXT, name TEXT, description TEXT DEFAULT '',
    type TEXT DEFAULT 'text', visibility TEXT DEFAULT 'public', created_by TEXT,
    created_at TEXT, position INTEGER DEFAULT 0
  );
  CREATE INDEX IF NOT EXISTS idx_channels_comm ON channels(community_id);
  CREATE TABLE IF NOT EXISTS channel_members (
    channel_id TEXT, user_id TEXT, role TEXT DEFAULT 'member', added_at TEXT,
    PRIMARY KEY (channel_id, user_id)
  );
  CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY, channel_id TEXT, dm_id TEXT, user_id TEXT, text TEXT DEFAULT '',
    reply_to TEXT, attachment TEXT, pinned INTEGER DEFAULT 0, created_at TEXT, edited_at TEXT,
    deleted INTEGER DEFAULT 0
  );
  CREATE INDEX IF NOT EXISTS idx_msg_channel ON messages(channel_id, created_at);
  CREATE INDEX IF NOT EXISTS idx_msg_dm ON messages(dm_id, created_at);
  CREATE TABLE IF NOT EXISTS reactions (
    message_id TEXT, user_id TEXT, emoji TEXT, created_at TEXT,
    PRIMARY KEY (message_id, user_id, emoji)
  );
  CREATE TABLE IF NOT EXISTS channel_reads (
    channel_id TEXT, user_id TEXT, last_read TEXT, PRIMARY KEY (channel_id, user_id)
  );
  CREATE TABLE IF NOT EXISTS dm_threads (
    id TEXT PRIMARY KEY, kind TEXT DEFAULT 'direct', name TEXT DEFAULT '', created_by TEXT, created_at TEXT
  );
  CREATE TABLE IF NOT EXISTS dm_members (
    thread_id TEXT, user_id TEXT, last_read TEXT, archived INTEGER DEFAULT 0,
    PRIMARY KEY (thread_id, user_id)
  );
  CREATE INDEX IF NOT EXISTS idx_dm_user ON dm_members(user_id);
  CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY, user_id TEXT, text TEXT DEFAULT '', media_url TEXT, media_type TEXT,
    status TEXT DEFAULT 'published', scheduled_at TEXT, pinned INTEGER DEFAULT 0, repost_of TEXT,
    view_count INTEGER DEFAULT 0, created_at TEXT, updated_at TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_posts_created ON posts(created_at);
  CREATE TABLE IF NOT EXISTS post_likes (post_id TEXT, user_id TEXT, created_at TEXT, PRIMARY KEY (post_id, user_id));
  CREATE TABLE IF NOT EXISTS post_saves (post_id TEXT, user_id TEXT, created_at TEXT, PRIMARY KEY (post_id, user_id));
  CREATE TABLE IF NOT EXISTS post_comments (
    id TEXT PRIMARY KEY, post_id TEXT, user_id TEXT, parent_id TEXT, text TEXT, created_at TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_comments_post ON post_comments(post_id);
  CREATE TABLE IF NOT EXISTS follows2 (
    follower_id TEXT, following_id TEXT, created_at TEXT, PRIMARY KEY (follower_id, following_id)
  );
  CREATE TABLE IF NOT EXISTS follow_requests (
    requester_id TEXT, target_id TEXT, created_at TEXT, PRIMARY KEY (requester_id, target_id)
  );
  CREATE TABLE IF NOT EXISTS blocks (blocker_id TEXT, blocked_id TEXT, created_at TEXT, PRIMARY KEY (blocker_id, blocked_id));
  CREATE TABLE IF NOT EXISTS mutes (user_id TEXT, muted_id TEXT, until TEXT, PRIMARY KEY (user_id, muted_id));
  CREATE TABLE IF NOT EXISTS reports2 (
    id TEXT PRIMARY KEY, reporter_id TEXT, target_type TEXT, target_id TEXT, reason TEXT,
    details TEXT, status TEXT DEFAULT 'open', created_at TEXT, resolved_by TEXT, resolution TEXT
  );
  CREATE TABLE IF NOT EXISTS mod_logs (
    id TEXT PRIMARY KEY, actor_id TEXT, action TEXT, target_type TEXT, target_id TEXT, note TEXT, created_at TEXT
  );
  CREATE TABLE IF NOT EXISTS announcements (
    id TEXT PRIMARY KEY, author_id TEXT, text TEXT, created_at TEXT, active INTEGER DEFAULT 1
  );
  CREATE TABLE IF NOT EXISTS xp_log (
    id TEXT PRIMARY KEY, user_id TEXT, amount INTEGER, reason TEXT, created_at TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_xp_user ON xp_log(user_id, created_at);
  CREATE TABLE IF NOT EXISTS polls (
    id TEXT PRIMARY KEY, post_id TEXT, question TEXT, options TEXT, created_at TEXT
  );
  CREATE TABLE IF NOT EXISTS poll_votes (
    poll_id TEXT, user_id TEXT, option_index INTEGER, PRIMARY KEY (poll_id, user_id)
  );
  CREATE TABLE IF NOT EXISTS events (
    id TEXT PRIMARY KEY, community_id TEXT, title TEXT, description TEXT DEFAULT '',
    starts_at TEXT, created_by TEXT, created_at TEXT
  );
  CREATE TABLE IF NOT EXISTS event_rsvps (
    event_id TEXT, user_id TEXT, status TEXT DEFAULT 'going', created_at TEXT,
    PRIMARY KEY (event_id, user_id)
  );
  CREATE TABLE IF NOT EXISTS social_settings (key TEXT PRIMARY KEY, value TEXT);
  CREATE TABLE IF NOT EXISTS ai_history (
    id TEXT PRIMARY KEY, user_id TEXT, task TEXT, prompt TEXT, response TEXT, created_at TEXT
  );
  CREATE TABLE IF NOT EXISTS ai_conversations (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL, title TEXT DEFAULT 'Nouvelle conversation',
    provider TEXT DEFAULT '', model TEXT DEFAULT '', created_at TEXT, updated_at TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_ai_conv_user ON ai_conversations(user_id, updated_at);
  CREATE TABLE IF NOT EXISTS ai_messages (
    id TEXT PRIMARY KEY, conversation_id TEXT NOT NULL, user_id TEXT NOT NULL,
    role TEXT NOT NULL, content TEXT NOT NULL DEFAULT '', provider TEXT DEFAULT '',
    model TEXT DEFAULT '', is_error INTEGER DEFAULT 0, created_at TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_ai_msg_conv ON ai_messages(conversation_id, created_at);
  CREATE TABLE IF NOT EXISTS nav_history (
    id TEXT PRIMARY KEY, user_id TEXT, path TEXT, title TEXT, kind TEXT, created_at TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_nav_user ON nav_history(user_id, created_at);
  CREATE TABLE IF NOT EXISTS community_roles (
    id TEXT PRIMARY KEY, community_id TEXT, name TEXT, color TEXT DEFAULT '',
    can_manage INTEGER DEFAULT 0, can_post INTEGER DEFAULT 1, created_at TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_croles_comm ON community_roles(community_id);
  CREATE TABLE IF NOT EXISTS channel_permissions (
    channel_id TEXT, target TEXT, can_view INTEGER DEFAULT 1, can_post INTEGER DEFAULT 1,
    PRIMARY KEY (channel_id, target)
  );
  CREATE TABLE IF NOT EXISTS post_collections (
    id TEXT PRIMARY KEY, user_id TEXT, name TEXT, description TEXT DEFAULT '', visibility TEXT DEFAULT 'private', created_at TEXT
  );
  CREATE TABLE IF NOT EXISTS post_collection_items (
    collection_id TEXT, post_id TEXT, added_at TEXT, PRIMARY KEY (collection_id, post_id)
  );
  CREATE TABLE IF NOT EXISTS agent_activity (
    id TEXT PRIMARY KEY,
    ts TEXT NOT NULL,
    tool TEXT NOT NULL,
    summary TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'ok',
    meta TEXT
  );
  `);

  // Migrations légères pour les bases existantes
  (function migrate() {
    const ensureCol = (table, col, ddl) => {
      try {
        const cols = db.prepare(`PRAGMA table_info(${table})`).all();
        if (!cols.some(c => c.name === col)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${ddl}`);
      } catch { }
    };
    ensureCol('dm_members', 'request_state', "request_state TEXT DEFAULT 'accepted'");
    ensureCol('posts', 'kind', "kind TEXT DEFAULT 'post'");
    ensureCol('posts', 'accepted_comment_id', "accepted_comment_id TEXT");
    ensureCol('community_members', 'custom_role_id', "custom_role_id TEXT");
    ensureCol('events', 'ends_at', "ends_at TEXT");
    ensureCol('events', 'location', "location TEXT DEFAULT ''");
    try { run("UPDATE dm_members SET request_state='accepted' WHERE request_state IS NULL OR request_state=''"); } catch { }
  })();

  const all = (sql, ...a) => db.prepare(sql).all(...a);
  const one = (sql, ...a) => db.prepare(sql).get(...a);
  const run = (sql, ...a) => db.prepare(sql).run(...a);
  const J = (v, d = {}) => { try { return JSON.parse(v); } catch { return d; } };
  const safeJson = v => { try { return v ? JSON.parse(v) : null; } catch { return null; } };
  const safeEqual = (a, b) => {
    const A = Buffer.from(String(a || ''));
    const B = Buffer.from(String(b || ''));
    if (A.length !== B.length) return false;
    return crypto.timingSafeEqual(A, B);
  };
  const clean = (s, max = 500) => String(s ?? '').replace(/\u0000/g, '').trim().slice(0, max);

  // -------------------------------------------------------------------------
  // Profils / utilisateurs / XP / badges
  // -------------------------------------------------------------------------
  function userRow(id) { return q.userById.get(id); }
  function rowUser(row) { return row ? { id: row.id, email: row.email, ...J(row.data) } : null; }
  function ensureProfile(user) {
    if (!user) return null;
    let p = one('SELECT * FROM social_profiles WHERE user_id=?', user.id);
    if (!p) {
      const name = user.display_name || user.full_name || String(user.email || 'membre').split('@')[0];
      run('INSERT OR IGNORE INTO social_profiles (user_id, display_name, created_at, updated_at) VALUES (?,?,?,?)', user.id, name.slice(0, 40), now(), now());
      p = one('SELECT * FROM social_profiles WHERE user_id=?', user.id);
    }
    return p;
  }
  function levelFor(xp) {
    const xpN = Math.max(0, Number(xp) || 0);
    const level = Math.floor(Math.sqrt(xpN / 40)) + 1;
    const cur = 40 * (level - 1) * (level - 1);
    const next = 40 * level * level;
    return { level, xp: xpN, currentLevelXp: cur, nextLevelXp: next, progress: Math.max(0, Math.min(100, Math.round(((xpN - cur) / Math.max(1, next - cur)) * 100))) };
  }
  function badgesFor(prof, counts = {}) {
    const b = [];
    if (prof.verified) b.push({ id: 'verified', label: 'Vérifié', icon: 'shieldCheck' });
    if (prof.role === 'admin') b.push({ id: 'admin', label: 'Administrateur', icon: 'shield' });
    if (counts.posts >= 10) b.push({ id: 'creator', label: 'Créateur', icon: 'sparkles' });
    if (counts.messages >= 50) b.push({ id: 'chat', label: 'Chatteur', icon: 'message' });
    if (counts.followers >= 10) b.push({ id: 'popular', label: 'Populaire', icon: 'star' });
    if ((prof.xp || 0) >= 250) b.push({ id: 'rising', label: 'Étoile montante', icon: 'trendingUp' });
    if ((prof.xp || 0) >= 1000) b.push({ id: 'legend', label: 'Légende', icon: 'crown' });
    if (!b.length) b.push({ id: 'new', label: 'Nouveau membre', icon: 'user' });
    return b;
  }
  function countsFor(userId) {
    return {
      posts: one('SELECT COUNT(*) c FROM posts WHERE user_id=? AND status=?', userId, 'published').c,
      messages: one('SELECT COUNT(*) c FROM messages WHERE user_id=? AND deleted=0', userId).c,
      followers: one('SELECT COUNT(*) c FROM follows2 WHERE following_id=?', userId).c,
      following: one('SELECT COUNT(*) c FROM follows2 WHERE follower_id=?', userId).c,
    };
  }
  function profileDto(user, opts = {}) {
    if (!user) return null;
    const p = ensureProfile(user);
    const counts = opts.counts || countsFor(user.id);
    const lv = levelFor(p.xp);
    const dto = {
      id: user.id, display_name: p.display_name || user.display_name || user.full_name || 'Membre',
      full_name: user.full_name || '', bio: p.bio || '', status: p.status || '',
      avatar: p.avatar || '', banner: p.banner || '', is_private: !!p.is_private,
      verified: !!p.verified, role: user.role || 'user', suspended: !!user.suspended,
      xp: lv.xp, level: lv.level, level_progress: lv.progress, next_level_xp: lv.nextLevelXp,
      title: p.title || '', theme: p.theme || 'dark', badges: badgesFor({ ...p, role: user.role, verified: p.verified }, counts),
      counts, created_at: p.created_at,
      notif_prefs: opts.self ? J(p.notif_prefs) : undefined,
      privacy: opts.self ? J(p.privacy) : undefined,
    };
    if (opts.self || (opts.viewer && opts.viewer.role === 'admin')) dto.email = user.email;
    return dto;
  }
  function updateUserData(userId, patch) {
    const row = userRow(userId); if (!row) return;
    const data = { ...J(row.data), ...patch };
    q.putUser.run(row.id, row.email, row.password_hash, JSON.stringify(data), row.verified);
  }
  function awardXp(userId, amount, reason, cap = 20) {
    if (!userId || !userRow(userId)) return 0;
    ensureProfile(rowUser(userRow(userId)));
    const day = now().slice(0, 10);
    const cnt = one("SELECT COUNT(*) c FROM xp_log WHERE user_id=? AND reason=? AND created_at LIKE ?", userId, reason, day + '%').c;
    if (cnt >= cap) return 0;
    run('INSERT INTO xp_log (id,user_id,amount,reason,created_at) VALUES (?,?,?,?,?)', rid(), userId, amount, reason, now());
    run('UPDATE social_profiles SET xp = xp + ?, updated_at=? WHERE user_id=?', amount, now(), userId);
    run('UPDATE social_profiles SET title = ? WHERE user_id=? AND (title IS NULL OR title=?)', '', userId, '');
    return amount;
  }
  function logMod(actorId, action, targetType, targetId, note = '') {
    run('INSERT INTO mod_logs (id,actor_id,action,target_type,target_id,note,created_at) VALUES (?,?,?,?,?,?,?)',
      rid(), actorId, action, targetType || '', targetId || '', clean(note, 300), now());
  }
  function pushNotif(userId, { type, text, href, icon, actorId }) {
    if (!userId || userId === actorId) return;
    if (ctx.notify) ctx.notify(userId, { type, text, href: href || '/feed', icon: icon || 'bell' }, actorId);
    hub.sendToUser(userId, { type: 'notification', notification: { type, text, href: href || '/feed', icon: icon || 'bell', created_at: now() } });
  }

  // -------------------------------------------------------------------------
  // Sessions
  // -------------------------------------------------------------------------
  function trackSession(userId, token, req) {
    try {
      const ua = String(req?.headers?.['user-agent'] || '').slice(0, 200);
      const ip = String(req?.headers?.['x-forwarded-for'] || req?.socket?.remoteAddress || '').split(',')[0].trim().slice(0, 60);
      run('INSERT OR REPLACE INTO sessions (id,user_id,token,user_agent,ip,created_at,last_seen) VALUES (?,?,?,?,?,?,?)',
        rid(), userId, token, ua, ip, now(), now());
    } catch { }
  }
  function dropSessionByToken(token) { try { run('DELETE FROM sessions WHERE token=?', token); } catch { } }

  // -------------------------------------------------------------------------
  // Hub WebSocket temps réel
  // -------------------------------------------------------------------------
  const hub = {
    clients: new Map(),
    attach(ws, user) {
      const client = { ws, userId: user.id, name: user.display_name || user.full_name || 'Membre', subs: new Set(), dmSubs: new Set() };
      this.clients.set(ws, client);
      ws.onmessage = txt => {
        let msg; try { msg = JSON.parse(txt); } catch { return; }
        if (!msg || !msg.type) return;
        if (msg.type === 'ping') return ws.sendFrame(JSON.stringify({ type: 'pong' }));
        if (msg.type === 'subscribe') {
          client.subs = new Set(Array.isArray(msg.channels) ? msg.channels : []);
          client.dmSubs = new Set(Array.isArray(msg.dms) ? msg.dms : []);
        } else if (msg.type === 'typing') {
          const payload = JSON.stringify({ type: 'typing', user_id: user.id, name: client.name, channel_id: msg.channel_id || null, dm_id: msg.dm_id || null });
          if (msg.channel_id) this.broadcastChannel(msg.channel_id, { ...JSON.parse(payload) }, ws);
          if (msg.dm_id) {
            let ids = Array.isArray(msg.dm_id.members) ? msg.dm_id.members : null;
            if (!ids) { try { ids = dmMembers(String(msg.dm_id)).map(m => m.user_id); } catch { ids = []; } }
            this.sendToUsers(ids, JSON.parse(payload), ws);
          }
        } else if (msg.type === 'presence') {
          client.status = clean(msg.status, 60);
          this.broadcastAll({ type: 'presence', user_id: user.id, name: client.name, status: client.status || 'online' });
        }
      };
      ws.onclose = () => {
        this.clients.delete(ws);
        this.broadcastAll({ type: 'presence_off', user_id: user.id });
      };
      const online = this.onlineIds();
      ws.sendFrame(JSON.stringify({ type: 'hello', user: { id: user.id, name: client.name }, online }));
      this.broadcastAll({ type: 'presence', user_id: user.id, name: client.name, status: 'online' });
    },
    onlineIds() { return Array.from(new Set(Array.from(this.clients.values()).map(c => c.userId))); },
    sendToUser(userId, msg) {
      const data = JSON.stringify(msg);
      for (const c of this.clients.values()) if (c.userId === userId && c.ws.readyState === 1) { try { c.ws.sendFrame(data); } catch { } }
    },
    sendToUsers(ids, msg, except) {
      const set = new Set(ids || []); const data = JSON.stringify(msg);
      for (const c of this.clients.values()) if (set.has(c.userId) && c.ws !== except && c.ws.readyState === 1) { try { c.ws.sendFrame(data); } catch { } }
    },
    broadcastChannel(channelId, msg, except) {
      const data = JSON.stringify(msg);
      for (const c of this.clients.values()) if (c.subs.has(channelId) && c.ws !== except && c.ws.readyState === 1) { try { c.ws.sendFrame(data); } catch { } }
    },
    broadcastAll(msg) {
      const data = JSON.stringify(msg);
      for (const c of this.clients.values()) if (c.ws.readyState === 1) { try { c.ws.sendFrame(data); } catch { } }
    },
  };

  // -------------------------------------------------------------------------
  // Communautés / salons / permissions
  // -------------------------------------------------------------------------
  const DEFAULT_COMM = 'comm_general';
  const DEFAULT_CHANNEL = 'chan_general';
  function ensureDefaultCommunity() {
    if (!one('SELECT id FROM communities WHERE id=?', DEFAULT_COMM)) {
      const admin = all('SELECT id,data FROM users').map(r => ({ id: r.id, ...J(r.data) })).find(u => u.role === 'admin');
      const owner = admin?.id || 'system';
      run('INSERT OR IGNORE INTO communities (id,name,slug,description,banner,icon,visibility,owner_id,created_at) VALUES (?,?,?,?,?,?,?,?,?)',
        DEFAULT_COMM, 'LinkDrop Café', 'linkdrop-cafe', 'Le salon public de la communauté LinkDrop : discutez, partagez, entraidez-vous.', '#6d28d9', '💬', 'public', owner, now());
      run('INSERT OR IGNORE INTO channels (id,community_id,name,description,type,visibility,created_by,created_at,position) VALUES (?,?,?,?,?,?,?,?,0)',
        DEFAULT_CHANNEL, DEFAULT_COMM, 'général', 'Discussion générale', 'text', 'public', owner, now());
    } else if (!one('SELECT id FROM channels WHERE community_id=? AND name=?', DEFAULT_COMM, 'général')) {
      const owner = one('SELECT owner_id FROM communities WHERE id=?', DEFAULT_COMM)?.owner_id || 'system';
      run('INSERT OR IGNORE INTO channels (id,community_id,name,description,type,visibility,created_by,created_at,position) VALUES (?,?,?,?,?,?,?,?,0)',
        DEFAULT_CHANNEL, DEFAULT_COMM, 'général', 'Discussion générale', 'text', 'public', owner, now());
    }
  }
  function cmember(cid, uid) { return one('SELECT * FROM community_members WHERE community_id=? AND user_id=?', cid, uid); }
  function chanMember(chid, uid) { return one('SELECT * FROM channel_members WHERE channel_id=? AND user_id=?', chid, uid); }
  function activeBan(cid, uid) {
    const b = one('SELECT * FROM community_bans WHERE community_id=? AND user_id=?', cid, uid);
    if (!b) return null;
    if (b.banned_until && new Date(b.banned_until) < new Date()) { run('DELETE FROM community_bans WHERE community_id=? AND user_id=?', cid, uid); return null; }
    return b;
  }
  function isGlobalAdmin(user) { return user && user.role === 'admin'; }
  function setting(key, def = '') { try { const r = one('SELECT value FROM social_settings WHERE key=?', key); return r ? r.value : def; } catch { return def; } }
  function communityOwner(user, cid) { const c = one('SELECT owner_id FROM communities WHERE id=?', cid); return !!(c && user && c.owner_id === user.id); }
  function customRoleOf(uid, cid) {
    const m = cmember(cid, uid);
    if (!m || !m.custom_role_id) return null;
    return one('SELECT * FROM community_roles WHERE id=? AND community_id=?', m.custom_role_id, cid) || null;
  }
  function rolesOfCommunity(cid) { return all('SELECT * FROM community_roles WHERE community_id=? ORDER BY created_at ASC', cid); }
  function staffOf(user, cid, roles = ['owner', 'admin', 'moderator']) {
    if (!user) return false;
    if (isGlobalAdmin(user)) return true;
    const m = cmember(cid, user.id);
    if (!m) return false;
    if (roles.includes(m.role)) return true;
    if (roles.includes('moderator')) {
      const cr = m.custom_role_id ? one('SELECT can_manage FROM community_roles WHERE id=? AND community_id=?', m.custom_role_id, cid) : null;
      if (cr && cr.can_manage) return true;
    }
    return false;
  }
  function channelOverride(user, ch) {
    if (!user) return null;
    if (isGlobalAdmin(user) || communityOwner(user, ch.community_id)) return null;
    const m = cmember(ch.community_id, user.id); if (!m) return null;
    const targets = ['user:' + user.id];
    if (m.custom_role_id) targets.push('role:' + m.custom_role_id);
    targets.push('role:' + m.role);
    for (const t of targets) {
      const row = one('SELECT * FROM channel_permissions WHERE channel_id=? AND target=?', ch.id, t);
      if (row) return row;
    }
    return null;
  }
  function canViewChannel(user, ch) {
    if (!user) return false;
    if (isGlobalAdmin(user) || communityOwner(user, ch.community_id)) return true;
    const ov = channelOverride(user, ch);
    if (ov) return !!ov.can_view;
    if (ch.visibility !== 'private') return true;
    const m = cmember(ch.community_id, user.id);
    if (m && m.custom_role_id) {
      const roleOv = one('SELECT * FROM channel_permissions WHERE channel_id=? AND target=?', ch.id, 'role:' + m.custom_role_id);
      if (roleOv && roleOv.can_view) return true;
    }
    return !!chanMember(ch.id, user.id) || staffOf(user, ch.community_id);
  }
  function canPostChannel(user, ch) {
    if (!canViewChannel(user, ch)) return { ok: false, msg: 'Accès refusé à ce salon' };
    if (isGlobalAdmin(user) || communityOwner(user, ch.community_id)) return { ok: true };
    const m = cmember(ch.community_id, user.id);
    if (!m) return { ok: false, msg: 'Rejoignez la communauté pour écrire' };
    const ban = activeBan(ch.community_id, user.id);
    if (ban) return { ok: false, msg: 'Vous êtes banni de cette communauté' };
    const ov = channelOverride(user, ch);
    if (ov) {
      if (!ov.can_view) return { ok: false, msg: 'Accès refusé à ce salon' };
      if (!ov.can_post) return { ok: false, msg: 'Vous ne pouvez pas écrire dans ce salon' };
      return { ok: true };
    }
    const cr = m.custom_role_id ? one('SELECT * FROM community_roles WHERE id=? AND community_id=?', m.custom_role_id, ch.community_id) : null;
    if (cr && !cr.can_post) return { ok: false, msg: 'Votre rôle ne permet pas de publier ici' };
    if (ch.visibility === 'private' && !chanMember(ch.id, user.id) && !staffOf(user, ch.community_id)) return { ok: false, msg: 'Salon privé' };
    return { ok: true };
  }
  function communityDto(row, viewer) {
    const memberCount = one('SELECT COUNT(*) c FROM community_members WHERE community_id=?', row.id).c;
    const m = viewer ? cmember(row.id, viewer.id) : null;
    return {
      id: row.id, name: row.name, slug: row.slug, description: row.description, banner: row.banner,
      icon: row.icon, visibility: row.visibility, owner_id: row.owner_id, created_at: row.created_at,
      member_count: memberCount, joined: !!m, role: m?.role || null,
      custom_role: m?.custom_role_id ? (() => { const cr = one('SELECT id,name,color,can_manage,can_post FROM community_roles WHERE id=?', m.custom_role_id); return cr || null; })() : null,
      banned: viewer ? !!activeBan(row.id, viewer.id) : false,
      can_manage: viewer ? staffOf(viewer, row.id) : false,
    };
  }
  function channelDto(row, viewer) {
    const members = one('SELECT COUNT(*) c FROM channel_members WHERE channel_id=?', row.id).c;
    const unread = viewer ? one('SELECT COUNT(*) c FROM messages WHERE channel_id=? AND deleted=0 AND user_id!=? AND created_at > COALESCE((SELECT last_read FROM channel_reads WHERE channel_id=? AND user_id=?),\'\')',
      row.id, viewer.id, row.id, viewer.id).c : 0;
    return { ...row, member_count: members, unread, can_post: viewer ? canPostChannel(viewer, row).ok : false, can_manage: viewer ? staffOf(viewer, row.community_id) : false };
  }
  function ensureMember(cid, uid, role = 'member') {
    if (!cmember(cid, uid)) run('INSERT OR IGNORE INTO community_members (community_id,user_id,role,joined_at) VALUES (?,?,?,?)', cid, uid, role, now());
    return cmember(cid, uid);
  }
  function slugify(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'communaute'; }

  function messageDto(row, viewer) {
    if (!row) return null;
    const authorRow = userRow(row.user_id);
    const author = authorRow ? profileDto(rowUser(authorRow)) : { id: row.user_id, display_name: 'Compte supprimé', avatar: '', role: 'user' };
    let reply = null;
    if (row.reply_to) {
      const r = one('SELECT * FROM messages WHERE id=?', row.reply_to);
      if (r) { const ru = userRow(r.user_id); reply = { id: r.id, user_id: r.user_id, author_name: ru ? (ensureProfile(rowUser(ru)).display_name || 'Membre') : 'Membre', text: r.deleted ? 'Message supprimé' : String(r.text || '').slice(0, 160) }; }
    }
    const reacts = all('SELECT emoji, COUNT(*) c FROM reactions WHERE message_id=? GROUP BY emoji ORDER BY c DESC', row.id)
      .map(r => ({ emoji: r.emoji, count: r.c, me: viewer ? !!one('SELECT 1 x FROM reactions WHERE message_id=? AND user_id=? AND emoji=?', row.id, viewer.id, r.emoji) : false }));
    let attachment = null; try { attachment = row.attachment ? JSON.parse(row.attachment) : null; } catch { }
    return {
      id: row.id, channel_id: row.channel_id, dm_id: row.dm_id, user_id: row.user_id, author,
      text: row.deleted ? '' : row.text, deleted: !!row.deleted, reply_to: row.reply_to || null, reply,
      attachment, pinned: !!row.pinned, reactions: reacts, created_at: row.created_at, edited_at: row.edited_at,
      mine: !!(viewer && viewer.id === row.user_id),
    };
  }
  function notifyMentions(text, actor, href, extra = {}) {
    const low = String(text || '').toLowerCase();
    if (low.includes('@')) {
      for (const p of all('SELECT * FROM social_profiles')) {
        const n = String(p.display_name || '').toLowerCase();
        if (n.length >= 2 && p.user_id !== actor.id && (low.includes('@' + n) || low.includes('@' + n.replace(/\s+/g, '')))) {
          pushNotif(p.user_id, { type: 'mention', icon: 'message', href, text: `${actor.display_name || actor.full_name || 'Un membre'} vous a mentionné`, actorId: actor.id });
        }
      }
    }
    if (extra.replyUserId && extra.replyUserId !== actor.id) {
      pushNotif(extra.replyUserId, { type: 'reply', icon: 'message', href, text: `${actor.display_name || actor.full_name || 'Un membre'} a répondu à votre message`, actorId: actor.id });
    }
  }

  // -------- handlers communautés / salons / messages --------
  async function handleCommunities(req, res, user, rest, params, bodyFn) {
    const seg = rest.split('/').filter(Boolean);
    const method = req.method;
    if (!seg.length && method === 'GET') {
      const mine = params.mine === '1';
      const qs = clean(params.q || '', 80).toLowerCase();
      let rows = all('SELECT * FROM communities ORDER BY created_at DESC');
      rows = rows.filter(c => c.visibility === 'public' || cmember(c.id, user.id) || isGlobalAdmin(user));
      if (mine) rows = rows.filter(c => cmember(c.id, user.id));
      if (qs) rows = rows.filter(c => (c.name + ' ' + c.description).toLowerCase().includes(qs));
      return sendJson(res, 200, { communities: rows.map(c => communityDto(c, user)) });
    }
    if (!seg.length && method === 'POST') {
      const b = await bodyFn();
      const name = clean(b.name, 48);
      if (name.length < 2) return sendErr(res, 400, 'Nom de communauté trop court');
      const id = rid();
      let slug = slugify(name); if (one('SELECT 1 x FROM communities WHERE slug=?', slug)) slug += '-' + id.slice(0, 4);
      const visibility = b.visibility === 'private' ? 'private' : 'public';
      run('INSERT INTO communities (id,name,slug,description,banner,icon,visibility,owner_id,created_at) VALUES (?,?,?,?,?,?,?,?,?)',
        id, name, slug, clean(b.description, 300), clean(b.banner, 300), clean(b.icon || '🌐', 12), visibility, user.id, now());
      ensureMember(id, user.id, 'owner');
      const chId = rid();
      run('INSERT INTO channels (id,community_id,name,description,type,visibility,created_by,created_at,position) VALUES (?,?,?,?,?,?,?,?,0)',
        chId, id, 'général', 'Discussion générale', 'text', 'public', user.id, now());
      awardXp(user.id, 20, 'community_create', 3);
      const c = one('SELECT * FROM communities WHERE id=?', id);
      return sendJson(res, 201, { community: communityDto(c, user), channel: channelDto(one('SELECT * FROM channels WHERE id=?', chId), user) });
    }
    const cid = seg[0];
    const cRow = one('SELECT * FROM communities WHERE id=?', cid);
    if (!cRow) return sendErr(res, 404, 'Communauté introuvable');
    if (seg.length === 1 && method === 'GET') {
      if (cRow.visibility === 'private' && !cmember(cid, user.id) && !isGlobalAdmin(user)) return sendErr(res, 403, 'Communauté privée');
      const members = all('SELECT cm.*, sp.display_name, sp.avatar, sp.status, sp.xp FROM community_members cm LEFT JOIN social_profiles sp ON sp.user_id=cm.user_id WHERE cm.community_id=? ORDER BY CASE cm.role WHEN \'owner\' THEN 0 WHEN \'admin\' THEN 1 WHEN \'moderator\' THEN 2 ELSE 3 END, cm.joined_at', cid)
        .map(m => ({ user_id: m.user_id, role: m.role, custom_role_id: m.custom_role_id || null, custom_role: m.custom_role_id ? (one('SELECT id,name,color,can_manage,can_post FROM community_roles WHERE id=?', m.custom_role_id) || null) : null, joined_at: m.joined_at, display_name: m.display_name || 'Membre', avatar: m.avatar || '', status: m.status || '' }));
      const channels = all('SELECT * FROM channels WHERE community_id=? ORDER BY position, created_at', cid).filter(c => canViewChannel(user, c)).map(c => channelDto(c, user));
      const invites = staffOf(user, cid) ? all('SELECT * FROM community_invites WHERE community_id=? ORDER BY created_at DESC LIMIT 10', cid) : [];
      const bans = staffOf(user, cid) ? all('SELECT * FROM community_bans WHERE community_id=?', cid) : [];
      return sendJson(res, 200, { community: communityDto(cRow, user), members, channels, invites, bans });
    }
    if (seg.length === 1 && method === 'PATCH') {
      if (!staffOf(user, cid, ['owner', 'admin'])) return sendErr(res, 403, 'Permission refusée');
      const b = await bodyFn();
      const name = b.name !== undefined ? clean(b.name, 48) : cRow.name;
      run('UPDATE communities SET name=?, description=?, banner=?, icon=?, visibility=? WHERE id=?',
        name, b.description !== undefined ? clean(b.description, 300) : cRow.description,
        b.banner !== undefined ? clean(b.banner, 300) : cRow.banner,
        b.icon !== undefined ? clean(b.icon, 12) : cRow.icon,
        b.visibility === 'private' ? 'private' : (b.visibility === 'public' ? 'public' : cRow.visibility), cid);
      return sendJson(res, 200, { community: communityDto(one('SELECT * FROM communities WHERE id=?', cid), user) });
    }
    if (seg.length === 1 && method === 'DELETE') {
      if (cRow.owner_id !== user.id && !isGlobalAdmin(user)) return sendErr(res, 403, 'Seul le propriétaire peut supprimer');
      for (const ch of all('SELECT id FROM channels WHERE community_id=?', cid)) {
        run('DELETE FROM messages WHERE channel_id=?', ch.id); run('DELETE FROM channel_members WHERE channel_id=?', ch.id);
        run('DELETE FROM reactions WHERE message_id NOT IN (SELECT id FROM messages)');
      }
      run('DELETE FROM channels WHERE community_id=?', cid); run('DELETE FROM community_members WHERE community_id=?', cid);
      run('DELETE FROM community_bans WHERE community_id=?', cid); run('DELETE FROM community_invites WHERE community_id=?', cid);
      run('DELETE FROM event_rsvps WHERE event_id IN (SELECT id FROM events WHERE community_id=?)', cid);
      run('DELETE FROM events WHERE community_id=?', cid); run('DELETE FROM communities WHERE id=?', cid);
      logMod(user.id, 'delete_community', 'community', cid, cRow.name);
      return sendJson(res, 200, { ok: true });
    }
    if (seg[1] === 'join' && method === 'POST') {
      if (activeBan(cid, user.id)) return sendErr(res, 403, 'Vous êtes banni de cette communauté');
      if (cRow.visibility === 'private' && !cmember(cid, user.id) && !isGlobalAdmin(user)) return sendErr(res, 403, 'Invitation requise pour une communauté privée');
      ensureMember(cid, user.id);
      return sendJson(res, 200, { community: communityDto(cRow, user) });
    }
    if (seg[1] === 'leave' && method === 'POST') {
      if (cRow.owner_id === user.id) return sendErr(res, 400, 'Le propriétaire ne peut pas quitter sa communauté (supprimez-la ou transférez-la)');
      run('DELETE FROM community_members WHERE community_id=? AND user_id=?', cid, user.id);
      for (const ch of all('SELECT id FROM channels WHERE community_id=?', cid)) run('DELETE FROM channel_members WHERE channel_id=? AND user_id=?', ch.id, user.id);
      return sendJson(res, 200, { ok: true });
    }
    if (seg[1] === 'invite' && method === 'POST') {
      if (!staffOf(user, cid)) return sendErr(res, 403, 'Permission refusée');
      const invBody = await bodyFn();
      const days = [1, 7, 30].includes(Number(invBody.days)) ? Number(invBody.days) : 7;
      const code = rid(10); const expires = new Date(Date.now() + days * 86400000).toISOString();
      const maxUses = Math.max(0, Math.min(1000, Number(invBody.max_uses) || 0));
      run('INSERT INTO community_invites (code,community_id,created_by,created_at,expires_at,max_uses,uses) VALUES (?,?,?,?,?,?,0)', code, cid, user.id, now(), expires, maxUses);
      return sendJson(res, 201, { code, url: '/join/' + code, expires_at: expires, max_uses: maxUses });
    }
    if (seg[1] === 'bans' && method === 'GET') {
      if (!staffOf(user, cid)) return sendErr(res, 403, 'Permission refusée');
      return sendJson(res, 200, { bans: all('SELECT * FROM community_bans WHERE community_id=?', cid) });
    }
    if (seg[1] === 'bans' && seg[2] && method === 'DELETE') {
      if (!staffOf(user, cid)) return sendErr(res, 403, 'Permission refusée');
      run('DELETE FROM community_bans WHERE community_id=? AND user_id=?', cid, seg[2]);
      logMod(user.id, 'unban_user', 'user', seg[2], cid);
      return sendJson(res, 200, { ok: true });
    }
    if (seg[1] === 'channels' && method === 'GET') {
      const list = all('SELECT * FROM channels WHERE community_id=? ORDER BY position, created_at', cid).filter(c => canViewChannel(user, c)).map(c => channelDto(c, user));
      return sendJson(res, 200, { channels: list });
    }
    if (seg[1] === 'channels' && method === 'POST') {
      if (!staffOf(user, cid)) return sendErr(res, 403, 'Seuls les modérateurs peuvent créer des salons');
      const b = await bodyFn();
      const name = slugify(b.name || '').replace(/-/g, '-').slice(0, 32);
      if (!name) return sendErr(res, 400, 'Nom de salon requis');
      if (one('SELECT 1 x FROM channels WHERE community_id=? AND name=?', cid, name)) return sendErr(res, 409, 'Ce salon existe déjà');
      const id = rid(); const visibility = b.visibility === 'private' ? 'private' : 'public';
      const pos = (one('SELECT COALESCE(MAX(position),0) m FROM channels WHERE community_id=?', cid).m) + 1;
      run('INSERT INTO channels (id,community_id,name,description,type,visibility,created_by,created_at,position) VALUES (?,?,?,?,?,?,?,?,?)',
        id, cid, name, clean(b.description, 200), 'text', visibility, user.id, now(), pos);
      if (visibility === 'private' && Array.isArray(b.members)) for (const uid of b.members.slice(0, 100)) if (cmember(cid, uid)) run('INSERT OR IGNORE INTO channel_members (channel_id,user_id,role,added_at) VALUES (?,?,?,?)', id, uid, 'member', now());
      return sendJson(res, 201, { channel: channelDto(one('SELECT * FROM channels WHERE id=?', id), user) });
    }
    // Rôles personnalisés de la communauté
    if (seg[1] === 'roles' && seg.length === 2 && method === 'GET') {
      return sendJson(res, 200, { roles: rolesOfCommunity(cid) });
    }
    if (seg[1] === 'roles' && seg.length === 2 && method === 'POST') {
      if (!staffOf(user, cid, ['owner', 'admin'])) return sendErr(res, 403, 'Permission refusée');
      const b = await bodyFn(); const name = clean(b.name, 30);
      if (name.length < 2) return sendErr(res, 400, 'Nom du rôle trop court');
      if (one('SELECT 1 x FROM community_roles WHERE community_id=? AND lower(name)=lower(?)', cid, name)) return sendErr(res, 409, 'Ce rôle existe déjà');
      const id = rid();
      run('INSERT INTO community_roles (id,community_id,name,color,can_manage,can_post,created_at) VALUES (?,?,?,?,?,?,?)',
        id, cid, name, /^#[0-9a-fA-F]{3,8}$/.test(String(b.color || '')) ? b.color : '#7c3aed', b.can_manage ? 1 : 0, b.can_post === false ? 0 : 1, now());
      return sendJson(res, 201, { role: one('SELECT * FROM community_roles WHERE id=?', id) });
    }
    if (seg[1] === 'roles' && seg[2] && method === 'PATCH') {
      if (!staffOf(user, cid, ['owner', 'admin'])) return sendErr(res, 403, 'Permission refusée');
      const rol = one('SELECT * FROM community_roles WHERE id=? AND community_id=?', seg[2], cid);
      if (!rol) return sendErr(res, 404, 'Rôle introuvable');
      const b = await bodyFn();
      const name = b.name !== undefined ? clean(b.name, 30) : rol.name;
      if (name.length < 2) return sendErr(res, 400, 'Nom du rôle trop court');
      run('UPDATE community_roles SET name=?, color=?, can_manage=?, can_post=? WHERE id=?',
        name, b.color !== undefined && /^#[0-9a-fA-F]{3,8}$/.test(String(b.color)) ? b.color : rol.color,
        b.can_manage !== undefined ? (b.can_manage ? 1 : 0) : rol.can_manage,
        b.can_post !== undefined ? (b.can_post ? 1 : 0) : rol.can_post, rol.id);
      return sendJson(res, 200, { role: one('SELECT * FROM community_roles WHERE id=?', rol.id) });
    }
    if (seg[1] === 'roles' && seg[2] && method === 'DELETE') {
      if (!staffOf(user, cid, ['owner', 'admin'])) return sendErr(res, 403, 'Permission refusée');
      const rol = one('SELECT * FROM community_roles WHERE id=? AND community_id=?', seg[2], cid);
      if (!rol) return sendErr(res, 404, 'Rôle introuvable');
      run('UPDATE community_members SET custom_role_id=NULL WHERE community_id=? AND custom_role_id=?', cid, rol.id);
      for (const ch of all('SELECT id FROM channels WHERE community_id=?', cid)) run('DELETE FROM channel_permissions WHERE channel_id=? AND target=?', ch.id, 'role:' + rol.id);
      run('DELETE FROM community_roles WHERE id=?', rol.id);
      return sendJson(res, 200, { ok: true });
    }
    if (seg[1] === 'members' && seg[2] && seg[3] === 'role' && method === 'POST') {
      const target = seg[2]; const b = await bodyFn();
      const my = cmember(cid, user.id);
      const allowedRoles = ['admin', 'moderator', 'member'];
      if (!staffOf(user, cid, ['owner', 'admin'])) return sendErr(res, 403, 'Permission refusée');
      const tm = cmember(cid, target); if (!tm) return sendErr(res, 404, 'Membre introuvable');
      if (tm.role === 'owner') return sendErr(res, 403, 'Impossible de modifier le propriétaire');
      if (my && my.role === 'admin' && tm.role === 'admin' && target !== user.id) return sendErr(res, 403, 'Permission refusée');
      let role = tm.role;
      if (b.role !== undefined) {
        role = b.role;
        if (!allowedRoles.includes(role)) return sendErr(res, 400, 'Rôle invalide');
        if (role === 'admin' && cRow.owner_id !== user.id && !isGlobalAdmin(user)) return sendErr(res, 403, 'Seul le propriétaire nomme les admins');
      }
      let customRoleId = tm.custom_role_id || null;
      if (b.custom_role_id !== undefined) {
        customRoleId = b.custom_role_id ? clean(b.custom_role_id, 60) : null;
        if (customRoleId && !one('SELECT 1 x FROM community_roles WHERE id=? AND community_id=?', customRoleId, cid)) return sendErr(res, 400, 'Rôle personnalisé introuvable');
      }
      run('UPDATE community_members SET role=?, custom_role_id=? WHERE community_id=? AND user_id=?', role, customRoleId, cid, target);
      logMod(user.id, 'set_role', 'user', target, cid + ':' + role + (customRoleId ? ':' + customRoleId : ''));
      const cr = customRoleId ? one('SELECT id,name,color,can_manage,can_post FROM community_roles WHERE id=?', customRoleId) : null;
      return sendJson(res, 200, { ok: true, role, custom_role_id: customRoleId, custom_role: cr });
    }
    if (seg[1] === 'members' && seg[2] && seg[3] === 'kick' && method === 'POST') {
      if (!staffOf(user, cid)) return sendErr(res, 403, 'Permission refusée');
      const tm = cmember(cid, seg[2]); if (!tm) return sendErr(res, 404, 'Membre introuvable');
      if (tm.role === 'owner' || tm.user_id === user.id) return sendErr(res, 403, 'Action impossible');
      if (!isGlobalAdmin(user) && tm.role === 'admin' && cmember(cid, user.id).role !== 'owner') return sendErr(res, 403, 'Permission refusée');
      run('DELETE FROM community_members WHERE community_id=? AND user_id=?', cid, tm.user_id);
      for (const ch of all('SELECT id FROM channels WHERE community_id=?', cid)) run('DELETE FROM channel_members WHERE channel_id=? AND user_id=?', ch.id, tm.user_id);
      logMod(user.id, 'kick_member', 'user', tm.user_id, cid);
      pushNotif(tm.user_id, { type: 'moderation', icon: 'shield', href: '/communities', text: `Vous avez été expulsé de « ${cRow.name} »`, actorId: user.id });
      return sendJson(res, 200, { ok: true });
    }
    if (seg[1] === 'members' && seg[2] && seg[3] === 'ban' && method === 'POST') {
      if (!staffOf(user, cid)) return sendErr(res, 403, 'Permission refusée');
      const tm = cmember(cid, seg[2]);
      if (tm && tm.role === 'owner') return sendErr(res, 403, 'Impossible de bannir le propriétaire');
      if (seg[2] === user.id) return sendErr(res, 400, 'Impossible de se bannir soi-même');
      const b = await bodyFn();
      const minutes = Math.max(0, Number(b.minutes) || 0);
      const until = minutes > 0 ? new Date(Date.now() + minutes * 60000).toISOString() : null;
      run('INSERT OR REPLACE INTO community_bans (community_id,user_id,banned_until,reason,by,created_at) VALUES (?,?,?,?,?,?)',
        cid, seg[2], until, clean(b.reason, 200), user.id, now());
      run('DELETE FROM community_members WHERE community_id=? AND user_id=?', cid, seg[2]);
      for (const ch of all('SELECT id FROM channels WHERE community_id=?', cid)) run('DELETE FROM channel_members WHERE channel_id=? AND user_id=?', ch.id, seg[2]);
      logMod(user.id, 'ban_user', 'user', seg[2], `${cid}${until ? ' until ' + until : ' permanent'}`);
      pushNotif(seg[2], { type: 'moderation', icon: 'shield', href: '/communities', text: `Vous avez été banni de « ${cRow.name} »${until ? ' temporairement' : ''}`, actorId: user.id });
      return sendJson(res, 200, { ok: true, banned_until: until });
    }
    return sendErr(res, 404, 'Route communauté inconnue');
  }

  async function handleChannels(req, res, user, rest, params, bodyFn) {
    const seg = rest.split('/').filter(Boolean);
    const method = req.method;
    const ch = seg[0] ? one('SELECT * FROM channels WHERE id=?', seg[0]) : null;
    if (!ch) return sendErr(res, 404, 'Salon introuvable');
    if (!canViewChannel(user, ch)) return sendErr(res, 403, 'Accès refusé à ce salon');
    const cRow = one('SELECT * FROM communities WHERE id=?', ch.community_id);
    if (seg.length === 1 && method === 'GET') return sendJson(res, 200, { channel: channelDto(ch, user), community: communityDto(cRow, user) });
    if (seg[1] === 'permissions' && seg.length === 2 && method === 'GET') {
      if (!staffOf(user, ch.community_id)) return sendErr(res, 403, 'Permission refusée');
      const roles = [
        { id: 'owner', label: 'Propriétaire', builtin: true, can_manage: 1, can_post: 1, rank: 4 },
        { id: 'admin', label: 'Administrateur', builtin: true, can_manage: 1, can_post: 1, rank: 3 },
        { id: 'moderator', label: 'Modérateur', builtin: true, can_manage: 1, can_post: 1, rank: 2 },
        { id: 'member', label: 'Membre', builtin: true, can_manage: 0, can_post: 1, rank: 1 },
        ...rolesOfCommunity(ch.community_id).map(r => ({ id: r.id, label: r.name, builtin: false, color: r.color, can_manage: r.can_manage, can_post: r.can_post, rank: 1.5 })),
      ];
      const perms = roles.map(r => {
        const target = 'role:' + r.id;
        const ex = one('SELECT * FROM channel_permissions WHERE channel_id=? AND target=?', ch.id, target);
        const isStaff = r.can_manage || (r.builtin && r.id !== 'member');
        const defaultView = ch.visibility === 'private' ? (isStaff ? 1 : 0) : 1;
        const defaultPost = ch.visibility === 'private' ? (isStaff ? 1 : 0) : (r.can_post ? 1 : 0);
        return { target, role_id: r.id, label: r.label, builtin: r.builtin, color: r.color || '', can_view: ex ? ex.can_view : defaultView, can_post: ex ? ex.can_post : defaultPost, overridden: !!ex };
      });
      return sendJson(res, 200, { permissions: perms, channel_visibility: ch.visibility });
    }
    if (seg[1] === 'permissions' && seg.length === 2 && method === 'PUT') {
      if (!staffOf(user, ch.community_id)) return sendErr(res, 403, 'Permission refusée');
      const b = await bodyFn(); const items = Array.isArray(b.permissions) ? b.permissions : [];
      const allowed = new Set(['role:owner', 'role:admin', 'role:moderator', 'role:member', ...rolesOfCommunity(ch.community_id).map(r => 'role:' + r.id)]);
      for (const it of items.slice(0, 100)) {
        const target = String(it.target || '');
        if (!allowed.has(target)) continue;
        if (it.reset) { run('DELETE FROM channel_permissions WHERE channel_id=? AND target=?', ch.id, target); continue; }
        run('INSERT OR REPLACE INTO channel_permissions (channel_id,target,can_view,can_post) VALUES (?,?,?,?)', ch.id, target, it.can_view ? 1 : 0, it.can_post ? 1 : 0);
      }
      return sendJson(res, 200, { ok: true });
    }
    if (seg.length === 1 && method === 'PATCH') {
      if (!staffOf(user, ch.community_id)) return sendErr(res, 403, 'Permission refusée');
      const b = await bodyFn();
      run('UPDATE channels SET name=?, description=?, visibility=? WHERE id=?',
        b.name !== undefined ? (slugify(b.name) || ch.name) : ch.name,
        b.description !== undefined ? clean(b.description, 200) : ch.description,
        b.visibility === 'private' ? 'private' : (b.visibility === 'public' ? 'public' : ch.visibility), ch.id);
      return sendJson(res, 200, { channel: channelDto(one('SELECT * FROM channels WHERE id=?', ch.id), user) });
    }
    if (seg.length === 1 && method === 'DELETE') {
      if (!staffOf(user, ch.community_id)) return sendErr(res, 403, 'Permission refusée');
      const cnt = one('SELECT COUNT(*) c FROM channels WHERE community_id=?', ch.community_id).c;
      if (cnt <= 1) return sendErr(res, 400, 'Impossible de supprimer le dernier salon');
      const msgs = all('SELECT id FROM messages WHERE channel_id=?', ch.id).map(m => m.id);
      for (const id of msgs) run('DELETE FROM reactions WHERE message_id=?', id);
      run('DELETE FROM messages WHERE channel_id=?', ch.id); run('DELETE FROM channel_reads WHERE channel_id=?', ch.id);
      run('DELETE FROM channel_members WHERE channel_id=?', ch.id); run('DELETE FROM channels WHERE id=?', ch.id);
      logMod(user.id, 'delete_channel', 'channel', ch.id, ch.name);
      return sendJson(res, 200, { ok: true });
    }
    if (seg[1] === 'messages' && method === 'GET') {
      const limit = Math.max(1, Math.min(100, Number(params.limit) || 50));
      const qs = clean(params.q || '', 100);
      let rows;
      if (qs) rows = all('SELECT * FROM messages WHERE channel_id=? AND deleted=0 AND text LIKE ? ORDER BY created_at DESC LIMIT ?', ch.id, '%' + qs + '%', limit).reverse();
      else if (params.before) rows = all('SELECT * FROM messages WHERE channel_id=? AND created_at < ? ORDER BY created_at DESC LIMIT ?', ch.id, params.before, limit).reverse();
      else rows = all('SELECT * FROM messages WHERE channel_id=? ORDER BY created_at DESC LIMIT ?', ch.id, limit).reverse();
      const pinned = all('SELECT * FROM messages WHERE channel_id=? AND pinned=1 AND deleted=0 ORDER BY created_at DESC LIMIT 20', ch.id);
      return sendJson(res, 200, { messages: rows.map(m => messageDto(m, user)), pinned: pinned.map(m => messageDto(m, user)), channel: channelDto(ch, user) });
    }
    if (seg[1] === 'messages' && method === 'POST') {
      const access = canPostChannel(user, ch); if (!access.ok) return sendErr(res, 403, access.msg);
      const b = await bodyFn();
      const text = clean(b.text, 2000);
      let attachment = null;
      if (b.attachment && typeof b.attachment === 'object') {
        attachment = { url: clean(b.attachment.url, 400), name: clean(b.attachment.name || 'fichier', 120), mime: clean(b.attachment.mime || 'application/octet-stream', 80), size: Number(b.attachment.size) || 0, type: clean(b.attachment.type || 'file', 20) };
        if (!/^(\/files\/|\/api\/media\/|https?:\/\/|\/uploads\/)/.test(attachment.url)) attachment = null;
      }
      if (!text && !attachment) return sendErr(res, 400, 'Message vide');
      if (b.reply_to && !one('SELECT 1 x FROM messages WHERE id=?', b.reply_to)) return sendErr(res, 400, 'Message de réponse introuvable');
      // anti-spam : pas plus de 8 messages / 10 s
      const recent = one("SELECT COUNT(*) c FROM messages WHERE user_id=? AND created_at > ? AND deleted=0", user.id, new Date(Date.now() - 10000).toISOString()).c;
      if (recent >= 8) return sendErr(res, 429, 'Trop de messages envoyés, patientez quelques secondes');
      const id = rid();
      run('INSERT INTO messages (id,channel_id,user_id,text,reply_to,attachment,created_at) VALUES (?,?,?,?,?,?,?)',
        id, ch.id, user.id, text, b.reply_to || null, attachment ? JSON.stringify(attachment) : null, now());
      const row = one('SELECT * FROM messages WHERE id=?', id);
      hub.broadcastChannel(ch.id, { type: 'message', channel_id: ch.id, message: messageDto(row, null) });
      awardXp(user.id, 2, 'message', 20);
      const parent = row.reply_to ? one('SELECT user_id FROM messages WHERE id=?', row.reply_to) : null;
      notifyMentions(text, user, '/chat?channel=' + ch.id, { replyUserId: parent?.user_id });
      return sendJson(res, 201, { message: messageDto(row, user) });
    }
    if (seg[1] === 'read' && method === 'POST') {
      const b = await bodyFn();
      run('INSERT OR REPLACE INTO channel_reads (channel_id,user_id,last_read) VALUES (?,?,?)', ch.id, user.id, clean(b.last_read, 40) || now());
      return sendJson(res, 200, { ok: true });
    }
    if (seg[1] === 'members' && method === 'GET') {
      const list = all('SELECT channel_members.*, social_profiles.display_name, social_profiles.avatar FROM channel_members LEFT JOIN social_profiles ON social_profiles.user_id=channel_members.user_id WHERE channel_id=?', ch.id);
      return sendJson(res, 200, { members: list });
    }
    if (seg[1] === 'members' && method === 'POST') {
      if (!staffOf(user, ch.community_id)) return sendErr(res, 403, 'Permission refusée');
      const b = await bodyFn(); const uid = clean(b.user_id, 60);
      if (!cmember(ch.community_id, uid)) return sendErr(res, 404, 'Ce membre ne fait pas partie de la communauté');
      run('INSERT OR IGNORE INTO channel_members (channel_id,user_id,role,added_at) VALUES (?,?,?,?)', ch.id, uid, 'member', now());
      pushNotif(uid, { type: 'community', icon: 'users', href: '/chat?channel=' + ch.id, text: `Vous avez été ajouté au salon #${ch.name}`, actorId: user.id });
      return sendJson(res, 200, { ok: true });
    }
    if (seg[1] === 'members' && seg[2] && method === 'DELETE') {
      if (!staffOf(user, ch.community_id)) return sendErr(res, 403, 'Permission refusée');
      run('DELETE FROM channel_members WHERE channel_id=? AND user_id=?', ch.id, seg[2]);
      return sendJson(res, 200, { ok: true });
    }
    return sendErr(res, 404, 'Route salon inconnue');
  }

  // -------- actions sur messages (édition, suppression, réactions, épingle) --------
  function msgAccess(user, msg) {
    if (!msg) return { ok: false, status: 404, msg: 'Message introuvable' };
    if (msg.dm_id) {
      const m = one('SELECT * FROM dm_members WHERE thread_id=? AND user_id=?', msg.dm_id, user.id);
      return m ? { ok: true } : { ok: false, status: 403, msg: 'Accès refusé' };
    }
    const ch = one('SELECT * FROM channels WHERE id=?', msg.channel_id);
    if (!ch) return { ok: false, status: 404, msg: 'Salon introuvable' };
    return canViewChannel(user, ch) ? { ok: true, ch } : { ok: false, status: 403, msg: 'Accès refusé' };
  }
  function msgBroadcast(msg, eventType = 'message_update', extra = {}) {
    if (!msg) return;
    if (msg.channel_id) hub.broadcastChannel(msg.channel_id, { type: eventType, channel_id: msg.channel_id, message_id: msg.id, ...extra });
    else if (msg.dm_id) {
      const ids = all('SELECT user_id FROM dm_members WHERE thread_id=?', msg.dm_id).map(r => r.user_id);
      hub.sendToUsers(ids, { type: eventType, dm_id: msg.dm_id, message_id: msg.id, ...extra });
    }
  }
  async function handleMessages(req, res, user, rest, bodyFn) {
    const seg = rest.split('/').filter(Boolean);
    const id = seg[0]; const msg = one('SELECT * FROM messages WHERE id=?', id);
    if (!msg) return sendErr(res, 404, 'Message introuvable');
    const acc = msgAccess(user, msg);
    if (!acc.ok) return sendErr(res, acc.status, acc.msg);
    if (seg.length === 1 && req.method === 'PATCH') {
      if (msg.user_id !== user.id && !isGlobalAdmin(user)) return sendErr(res, 403, 'Vous ne pouvez modifier que vos messages');
      const b = await bodyFn(); const text = clean(b.text, 2000);
      if (!text) return sendErr(res, 400, 'Message vide');
      run('UPDATE messages SET text=?, edited_at=? WHERE id=?', text, now(), id);
      const row = one('SELECT * FROM messages WHERE id=?', id);
      msgBroadcast(row, 'message_update', { message: messageDto(row, null) });
      return sendJson(res, 200, { message: messageDto(row, user) });
    }
    if (seg.length === 1 && req.method === 'DELETE') {
      const can = msg.user_id === user.id || isGlobalAdmin(user) || (acc.ch && staffOf(user, acc.ch.community_id));
      if (!can) return sendErr(res, 403, 'Permission refusée');
      run('UPDATE messages SET deleted=1, text=?, attachment=NULL WHERE id=?', '', id);
      msgBroadcast(msg, 'message_delete', { deleted_by: user.id });
      if (msg.user_id !== user.id) logMod(user.id, 'delete_message', 'message', id, '');
      return sendJson(res, 200, { ok: true });
    }
    if (seg[1] === 'reactions' && req.method === 'POST') {
      const b = await bodyFn(); const emoji = clean(b.emoji, 16);
      if (!emoji) return sendErr(res, 400, 'Emoji requis');
      const ex = one('SELECT 1 x FROM reactions WHERE message_id=? AND user_id=? AND emoji=?', id, user.id, emoji);
      if (ex) run('DELETE FROM reactions WHERE message_id=? AND user_id=? AND emoji=?', id, user.id, emoji);
      else run('INSERT OR REPLACE INTO reactions (message_id,user_id,emoji,created_at) VALUES (?,?,?,?)', id, user.id, emoji, now());
      if (!ex && msg.user_id !== user.id) pushNotif(msg.user_id, { type: 'reaction', icon: 'heart', href: msg.channel_id ? '/chat?channel=' + msg.channel_id : '/chat', text: `${user.display_name || 'Un membre'} a réagi ${emoji} à votre message`, actorId: user.id });
      const row = one('SELECT * FROM messages WHERE id=?', id);
      msgBroadcast(row, 'message_update', { message: messageDto(row, null) });
      return sendJson(res, 200, { message: messageDto(row, user) });
    }
    if (seg[1] === 'pin' && req.method === 'POST') {
      const can = msg.user_id === user.id || isGlobalAdmin(user) || (acc.ch && staffOf(user, acc.ch.community_id));
      if (!can) return sendErr(res, 403, 'Permission refusée');
      run('UPDATE messages SET pinned=? WHERE id=?', msg.pinned ? 0 : 1, id);
      const row = one('SELECT * FROM messages WHERE id=?', id);
      msgBroadcast(row, 'message_update', { message: messageDto(row, null) });
      return sendJson(res, 200, { pinned: !!row.pinned });
    }
    return sendErr(res, 404, 'Route message inconnue');
  }

  // -------- messagerie privée (DM + groupes + demandes) --------
  function dmMembers(tid) { return all('SELECT dm.*, sp.display_name, sp.avatar, sp.status FROM dm_members dm LEFT JOIN social_profiles sp ON sp.user_id=dm.user_id WHERE dm.thread_id=?', tid).map(m => ({ user_id: m.user_id, display_name: m.display_name || 'Membre', avatar: m.avatar || '', status: m.status || '', last_read: m.last_read, archived: !!m.archived, request_state: m.request_state || 'accepted' })); }
  function dmDto(thread, viewer) {
    const mem = dmMembers(thread.id);
    const others = mem.filter(m => m.user_id !== viewer.id);
    const last = one('SELECT * FROM messages WHERE dm_id=? AND deleted=0 ORDER BY created_at DESC LIMIT 1', thread.id);
    const unread = one("SELECT COUNT(*) c FROM messages WHERE dm_id=? AND deleted=0 AND user_id!=? AND created_at > COALESCE((SELECT last_read FROM dm_members WHERE thread_id=? AND user_id=?),'')", thread.id, viewer.id, thread.id, viewer.id).c;
    const my = one('SELECT * FROM dm_members WHERE thread_id=? AND user_id=?', thread.id, viewer.id);
    const myState = my?.request_state || 'accepted';
    const otherState = thread.kind === 'direct' ? (others[0]?.request_state || 'accepted') : 'accepted';
    return {
      id: thread.id, kind: thread.kind, name: thread.kind === 'group' ? (thread.name || 'Groupe') : (others[0]?.display_name || 'Moi'),
      members: mem, member_count: mem.length, last_message: last ? { text: last.deleted ? 'Message supprimé' : last.text, created_at: last.created_at, user_id: last.user_id, attachment: last.attachment ? J(last.attachment) : null } : null,
      unread: myState === 'accepted' ? unread : 0, archived: !!my?.archived, created_at: thread.created_at, updated_at: last?.created_at || thread.created_at,
      request_state: myState, is_request: myState === 'pending', peer_state: otherState,
      awaiting_acceptance: thread.kind === 'direct' && otherState === 'pending',
      can_send: myState === 'accepted',
    };
  }
  function dmAccess(tid, uid) { return one('SELECT * FROM dm_members WHERE thread_id=? AND user_id=?', tid, uid); }
  function dmThreadList(user) {
    const threads = all('SELECT t.* FROM dm_threads t JOIN dm_members m ON m.thread_id=t.id WHERE m.user_id=?', user.id);
    const dtos = threads.map(t => dmDto(t, user));
    return {
      threads: dtos.filter(t => t.request_state === 'accepted').sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at))),
      requests: dtos.filter(t => t.request_state === 'pending').sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at))),
    };
  }
  async function handleDm(req, res, user, rest, params, bodyFn) {
    const seg = rest.split('/').filter(Boolean);
    const method = req.method;
    if (!seg.length && method === 'GET') {
      const lists = dmThreadList(user);
      return sendJson(res, 200, { threads: lists.threads, requests: lists.requests });
    }
    if (!seg.length && method === 'POST') {
      const b = await bodyFn();
      const ids = Array.isArray(b.member_ids) ? b.member_ids.filter(x => x && x !== user.id) : (b.user_id && b.user_id !== user.id ? [b.user_id] : []);
      if (b.user_id) {
        if (one('SELECT 1 x FROM blocks WHERE blocker_id=? AND blocked_id=?', b.user_id, user.id)) return sendErr(res, 403, 'Impossible : cet utilisateur vous a bloqué');
        const ex = all('SELECT t.id FROM dm_threads t JOIN dm_members a ON a.thread_id=t.id AND a.user_id=? JOIN dm_members c ON c.thread_id=t.id AND c.user_id=? WHERE t.kind=? AND (SELECT COUNT(*) FROM dm_members m WHERE m.thread_id=t.id)=2', user.id, b.user_id, 'direct')[0];
        if (ex) {
          const mine = dmAccess(ex.id, user.id);
          if (!mine) run('INSERT OR IGNORE INTO dm_members (thread_id,user_id,last_read,request_state) VALUES (?,?,?,?)', ex.id, user.id, now(), 'accepted');
          else if ((mine.request_state || 'accepted') === 'declined') run("UPDATE dm_members SET request_state='accepted' WHERE thread_id=? AND user_id=?", ex.id, user.id);
          const peer = one('SELECT * FROM dm_members WHERE thread_id=? AND user_id!=?', ex.id, user.id);
          let reRequested = false;
          if (peer && (peer.request_state || 'accepted') === 'declined') {
            run("UPDATE dm_members SET request_state='pending' WHERE thread_id=? AND user_id=?", ex.id, peer.user_id);
            pushNotif(peer.user_id, { type: 'message_request', icon: 'message', href: '/chat?dm=' + ex.id, text: `${user.display_name || 'Un membre'} vous a envoyé une demande de message`, actorId: user.id });
            reRequested = true;
          }
          const tr = one('SELECT * FROM dm_threads WHERE id=?', ex.id);
          const dto = dmDto(tr, user);
          return sendJson(res, 200, { thread: dto, requested: reRequested || !!dto.awaiting_acceptance });
        }
        const targetRow = userRow(b.user_id); if (!targetRow) return sendErr(res, 404, 'Utilisateur introuvable');
        const tprof = ensureProfile(rowUser(targetRow));
        const tpriv = J(tprof.privacy, {});
        if (tpriv.allow_dm === false) return sendErr(res, 403, "Cet utilisateur n'accepte pas les messages privés");
        const known = !!one('SELECT 1 x FROM follows2 WHERE follower_id=? AND following_id=?', b.user_id, user.id);
        const accepted = tpriv.dm_policy === 'open' || known;
        const id = rid(); run('INSERT INTO dm_threads (id,kind,name,created_by,created_at) VALUES (?,?,?,?,?)', id, 'direct', '', user.id, now());
        run('INSERT OR IGNORE INTO dm_members (thread_id,user_id,last_read,request_state) VALUES (?,?,?,?)', id, user.id, now(), 'accepted');
        run('INSERT OR IGNORE INTO dm_members (thread_id,user_id,last_read,request_state) VALUES (?,?,?,?)', id, b.user_id, '', accepted ? 'accepted' : 'pending');
        if (accepted) pushNotif(b.user_id, { type: 'message', icon: 'message', href: '/chat?dm=' + id, text: `${user.display_name || 'Un membre'} vous a écrit`, actorId: user.id });
        else pushNotif(b.user_id, { type: 'message_request', icon: 'message', href: '/chat?dm=' + id, text: `${user.display_name || 'Un membre'} vous a envoyé une demande de message`, actorId: user.id });
        return sendJson(res, 201, { thread: dmDto(one('SELECT * FROM dm_threads WHERE id=?', id), user), requested: !accepted });
      }
      if (!ids.length) return sendErr(res, 400, 'Ajoutez au moins un membre');
      const id = rid(); const name = clean(b.name, 60) || 'Groupe';
      run('INSERT INTO dm_threads (id,kind,name,created_by,created_at) VALUES (?,?,?,?,?)', id, 'group', name, user.id, now());
      for (const uid of [user.id, ...ids]) { if (userRow(uid)) run('INSERT OR IGNORE INTO dm_members (thread_id,user_id,last_read,request_state) VALUES (?,?,?,?)', id, uid, uid === user.id ? now() : '', 'accepted'); }
      for (const uid of ids) pushNotif(uid, { type: 'message', icon: 'message', href: '/chat?dm=' + id, text: `${user.display_name || 'Un membre'} vous a ajouté au groupe « ${name} »`, actorId: user.id });
      return sendJson(res, 201, { thread: dmDto(one('SELECT * FROM dm_threads WHERE id=?', id), user) });
    }
    const tid = seg[0]; const thread = one('SELECT * FROM dm_threads WHERE id=?', tid);
    if (!thread) return sendErr(res, 404, 'Conversation introuvable');
    const mem = dmAccess(tid, user.id);
    if (!mem) return sendErr(res, 403, 'Accès refusé à cette conversation');
    const memState = mem.request_state || 'accepted';
    if (seg.length === 1 && method === 'GET') return sendJson(res, 200, { thread: dmDto(thread, user), members: dmMembers(tid) });
    // Réponse à une demande de message : accepter / refuser / bloquer
    if (seg[1] === 'request' && seg.length === 2 && method === 'POST') {
      const b = await bodyFn(); const action = ['accept', 'decline', 'block'].includes(b.action) ? b.action : 'decline';
      if (action === 'accept') {
        run("UPDATE dm_members SET request_state='accepted', last_read=? WHERE thread_id=? AND user_id=?", now(), tid, user.id);
        for (const uid of dmMembers(tid).map(m => m.user_id)) if (uid !== user.id) pushNotif(uid, { type: 'message', icon: 'check', href: '/chat?dm=' + tid, text: `${user.display_name || 'Un membre'} a accepté votre demande de message`, actorId: user.id });
        return sendJson(res, 200, { thread: dmDto(thread, user), accepted: true });
      }
      if (memState !== 'pending') return sendErr(res, 400, 'Aucune demande de message en attente');
      if (action === 'decline') {
        run("UPDATE dm_members SET request_state='declined' WHERE thread_id=? AND user_id=?", tid, user.id);
        return sendJson(res, 200, { ok: true, declined: true });
      }
      const other = dmMembers(tid).find(m => m.user_id !== user.id);
      if (other) {
        run('INSERT OR IGNORE INTO blocks (blocker_id,blocked_id,created_at) VALUES (?,?,?)', user.id, other.user_id, now());
        run('DELETE FROM follows2 WHERE (follower_id=? AND following_id=?) OR (follower_id=? AND following_id=?)', user.id, other.user_id, other.user_id, user.id);
      }
      run('DELETE FROM dm_members WHERE thread_id=? AND user_id=?', tid, user.id);
      return sendJson(res, 200, { ok: true, blocked: true });
    }
    if (seg.length === 1 && method === 'PATCH') {
      if (memState !== 'accepted') return sendErr(res, 403, "Acceptez d'abord la demande de message");
      const b = await bodyFn();
      if (b.name !== undefined && thread.kind === 'group') run('UPDATE dm_threads SET name=? WHERE id=?', clean(b.name, 60), tid);
      if (b.archived !== undefined) run('UPDATE dm_members SET archived=? WHERE thread_id=? AND user_id=?', b.archived ? 1 : 0, tid, user.id);
      return sendJson(res, 200, { thread: dmDto(one('SELECT * FROM dm_threads WHERE id=?', tid), user) });
    }
    if (seg.length === 1 && method === 'DELETE') {
      if (thread.kind === 'group' && thread.created_by === user.id) {
        run('DELETE FROM reactions WHERE message_id IN (SELECT id FROM messages WHERE dm_id=?)', tid);
        run('DELETE FROM messages WHERE dm_id=?', tid); run('DELETE FROM dm_members WHERE thread_id=?', tid); run('DELETE FROM dm_threads WHERE id=?', tid);
      } else run('DELETE FROM dm_members WHERE thread_id=? AND user_id=?', tid, user.id);
      return sendJson(res, 200, { ok: true });
    }
    if (seg[1] === 'members' && seg.length === 2 && method === 'POST') {
      if (memState !== 'accepted') return sendErr(res, 403, "Acceptez d'abord la demande de message");
      const b = await bodyFn(); const uid = clean(b.user_id, 60);
      if (thread.kind !== 'group') return sendErr(res, 400, 'Ajout impossible dans une conversation directe');
      if (!userRow(uid)) return sendErr(res, 404, 'Utilisateur introuvable');
      run('INSERT OR IGNORE INTO dm_members (thread_id,user_id,last_read,request_state) VALUES (?,?,?,?)', tid, uid, '', 'accepted');
      pushNotif(uid, { type: 'message', icon: 'message', href: '/chat?dm=' + tid, text: `${user.display_name || 'Un membre'} vous a ajouté au groupe « ${thread.name || 'Groupe'} »`, actorId: user.id });
      return sendJson(res, 200, { members: dmMembers(tid) });
    }
    if (seg[1] === 'members' && seg[2] && method === 'DELETE') {
      if (seg[2] !== user.id && thread.created_by !== user.id) return sendErr(res, 403, 'Permission refusée');
      run('DELETE FROM dm_members WHERE thread_id=? AND user_id=?', tid, seg[2]);
      return sendJson(res, 200, { ok: true });
    }
    if (seg[1] === 'messages' && method === 'GET') {
      if (memState === 'declined') return sendErr(res, 403, 'Demande de message refusée');
      const limit = Math.max(1, Math.min(100, Number(params.limit) || 60));
      const qs = clean(params.q || '', 100);
      let rows;
      if (qs) rows = all('SELECT * FROM messages WHERE dm_id=? AND deleted=0 AND text LIKE ? ORDER BY created_at DESC LIMIT ?', tid, '%' + qs + '%', limit).reverse();
      else if (params.before) rows = all('SELECT * FROM messages WHERE dm_id=? AND created_at < ? ORDER BY created_at DESC LIMIT ?', tid, params.before, limit).reverse();
      else rows = all('SELECT * FROM messages WHERE dm_id=? ORDER BY created_at DESC LIMIT ?', tid, limit).reverse();
      const pinnedDm = all('SELECT * FROM messages WHERE dm_id=? AND pinned=1 AND deleted=0 ORDER BY created_at DESC LIMIT 20', tid);
      return sendJson(res, 200, { messages: rows.map(m => messageDto(m, user)), pinned: pinnedDm.map(m => messageDto(m, user)), thread: dmDto(thread, user), members: dmMembers(tid) });
    }
    if (seg[1] === 'messages' && method === 'POST') {
      if (memState !== 'accepted') return sendErr(res, 403, "Acceptez la demande de message pour répondre");
      if (thread.kind === 'direct') {
        const other = one('SELECT user_id FROM dm_members WHERE thread_id=? AND user_id!=?', tid, user.id);
        if (!other) return sendErr(res, 403, 'Conversation indisponible');
        if (one('SELECT 1 x FROM blocks WHERE (blocker_id=? AND blocked_id=?) OR (blocker_id=? AND blocked_id=?)', user.id, other.user_id, other.user_id, user.id)) return sendErr(res, 403, 'Impossible : utilisateur bloqué');
      }
      const b = await bodyFn(); const text = clean(b.text, 2000);
      let attachment = null;
      if (b.attachment && typeof b.attachment === 'object' && /^(\/files\/|\/api\/media\/|https?:\/\/|\/uploads\/)/.test(String(b.attachment.url || ''))) {
        attachment = { url: clean(b.attachment.url, 400), name: clean(b.attachment.name || 'fichier', 120), mime: clean(b.attachment.mime || 'application/octet-stream', 80), size: Number(b.attachment.size) || 0, type: clean(b.attachment.type || 'file', 20) };
      }
      if (!text && !attachment) return sendErr(res, 400, 'Message vide');
      if (b.reply_to && !one('SELECT 1 x FROM messages WHERE id=? AND dm_id=?', b.reply_to, tid)) return sendErr(res, 400, 'Réponse introuvable');
      const recent = one("SELECT COUNT(*) c FROM messages WHERE user_id=? AND created_at > ?", user.id, new Date(Date.now() - 10000).toISOString()).c;
      if (recent >= 12) return sendErr(res, 429, 'Trop de messages envoyés, patientez un instant');
      const id = rid();
      run('INSERT INTO messages (id,dm_id,user_id,text,reply_to,attachment,created_at) VALUES (?,?,?,?,?,?,?)', id, tid, user.id, text, b.reply_to || null, attachment ? JSON.stringify(attachment) : null, now());
      const row = one('SELECT * FROM messages WHERE id=?', id);
      const mems = dmMembers(tid);
      hub.sendToUsers(mems.map(m => m.user_id), { type: 'message', dm_id: tid, message: messageDto(row, null) });
      awardXp(user.id, 2, 'message', 20);
      for (const m of mems) if (m.user_id !== user.id) {
        let st = m.request_state || 'accepted';
        if (thread.kind === 'direct' && st === 'declined') { run("UPDATE dm_members SET request_state='pending' WHERE thread_id=? AND user_id=?", tid, m.user_id); st = 'pending'; }
        if (st === 'pending') {
          pushNotif(m.user_id, { type: 'message_request', icon: 'message', href: '/chat?dm=' + tid, text: `${user.display_name || 'Un membre'} vous a envoyé une demande de message`, actorId: user.id });
        } else {
          const isViewing = Array.from(hub.clients.values()).some(c => c.userId === m.user_id && c.dmSubs.has(tid));
          if (!isViewing) pushNotif(m.user_id, { type: 'message', icon: 'message', href: '/chat?dm=' + tid, text: `${user.display_name || 'Un membre'} : ${(text || 'fichier').slice(0, 80)}`, actorId: user.id });
        }
      }
      notifyMentions(text, user, '/chat?dm=' + tid, {});
      return sendJson(res, 201, { message: messageDto(row, user) });
    }
    if (seg[1] === 'read' && method === 'POST') {
      if (memState === 'accepted') run('UPDATE dm_members SET last_read=? WHERE thread_id=? AND user_id=?', now(), tid, user.id);
      return sendJson(res, 200, { ok: true });
    }
    return sendErr(res, 404, 'Route messagerie inconnue');
  }

  // -------- réseau social : publications, commentaires, hashtags --------
  function processScheduled() {
    const due = all("SELECT * FROM posts WHERE status='scheduled' AND scheduled_at IS NOT NULL AND scheduled_at <= ?", now());
    for (const p of due) run("UPDATE posts SET status='published', updated_at=? WHERE id=?", now(), p.id);
  }
  function postDto(row, viewer, depth = 0) {
    const authorRow = userRow(row.user_id);
    const author = authorRow ? profileDto(rowUser(authorRow)) : { id: row.user_id, display_name: 'Compte supprimé', avatar: '', role: 'user' };
    const likes = one('SELECT COUNT(*) c FROM post_likes WHERE post_id=?', row.id).c;
    const comments = one('SELECT COUNT(*) c FROM post_comments WHERE post_id=?', row.id).c;
    const reposts = one('SELECT COUNT(*) c FROM posts WHERE repost_of=?', row.id).c;
    const tags = Array.from(new Set((String(row.text || '').match(/#[\p{L}\p{N}_-]{2,40}/gu) || []).map(t => t.toLowerCase())));
    let poll = null;
    if (depth === 0) {
      const p = one('SELECT * FROM polls WHERE post_id=?', row.id);
      if (p) {
        const opts = J(p.options, []); const votes = all('SELECT option_index, COUNT(*) c FROM poll_votes WHERE poll_id=? GROUP BY option_index', p.id);
        const total = votes.reduce((s, v) => s + v.c, 0);
        const mine = viewer ? one('SELECT option_index FROM poll_votes WHERE poll_id=? AND user_id=?', p.id, viewer.id) : null;
        poll = { id: p.id, question: p.question, total, my_vote: mine ? mine.option_index : null, options: opts.map((label, i) => ({ index: i, label, votes: votes.find(v => v.option_index === i)?.c || 0, pct: total ? Math.round(((votes.find(v => v.option_index === i)?.c || 0) / total) * 100) : 0 })) };
      }
    }
    let repost = null;
    if (row.repost_of && depth === 0) {
      const r = one('SELECT * FROM posts WHERE id=?', row.repost_of);
      if (r) repost = postDto(r, viewer, 1);
    }
    let media = null; try { media = row.media_url ? { url: row.media_url, type: row.media_type || 'image' } : null; } catch { }
    return {
      id: row.id, user_id: row.user_id, author, text: row.text || '', media, status: row.status, scheduled_at: row.scheduled_at || null,
      pinned: !!row.pinned, repost_of: row.repost_of || null, repost, view_count: row.view_count || 0,
      likes, liked: !!(viewer && one('SELECT 1 x FROM post_likes WHERE post_id=? AND user_id=?', row.id, viewer.id)),
      saved: !!(viewer && one('SELECT 1 x FROM post_saves WHERE post_id=? AND user_id=?', row.id, viewer.id)),
      comments, reposts, hashtags: tags, poll, kind: row.kind || 'post', accepted_comment_id: row.accepted_comment_id || null, created_at: row.created_at, updated_at: row.updated_at,
      mine: !!(viewer && viewer.id === row.user_id),
      collection_ids: viewer ? all('SELECT pc.id FROM post_collections pc JOIN post_collection_items i ON i.collection_id=pc.id WHERE pc.user_id=? AND i.post_id=?', viewer.id, row.id).map(r => r.id) : [],
    };
  }
  function blockedIds(userId) {
    return new Set([...all('SELECT blocked_id id FROM blocks WHERE blocker_id=?', userId), ...all('SELECT blocker_id id FROM blocks WHERE blocked_id=?', userId)].map(r => r.id));
  }
  function mutedIds(userId) { return new Set(all('SELECT muted_id id FROM mutes WHERE user_id=? AND (until IS NULL OR until > ?)', userId, now()).map(r => r.id)); }
  function canViewPost(row, viewer) {
    if (row.status !== 'published' && (!viewer || (viewer.id !== row.user_id && viewer.role !== 'admin'))) return false;
    const uRow = userRow(row.user_id); if (!uRow) return true;
    const prof = ensureProfile(rowUser(uRow));
    if (prof.is_private && (!viewer || (viewer.id !== row.user_id && viewer.role !== 'admin'))) {
      if (!viewer || !one('SELECT 1 x FROM follows2 WHERE follower_id=? AND following_id=?', viewer.id, row.user_id)) return false;
    }
    return true;
  }
  function commentTree(postId, viewer, acceptedId = null) {
    const rows = all('SELECT * FROM post_comments WHERE post_id=? ORDER BY created_at ASC', postId);
    const map = new Map();
    const out = [];
    rows.forEach(r => {
      const aRow = userRow(r.user_id);
      map.set(r.id, { id: r.id, post_id: r.post_id, user_id: r.user_id, author: aRow ? profileDto(rowUser(aRow)) : { id: r.user_id, display_name: 'Compte supprimé' }, parent_id: r.parent_id || null, text: r.text, created_at: r.created_at, mine: !!(viewer && viewer.id === r.user_id), accepted: !!acceptedId && r.id === acceptedId, replies: [] });
    });
    map.forEach(c => { if (c.parent_id && map.has(c.parent_id)) map.get(c.parent_id).replies.push(c); else out.push(c); });
    return out;
  }
  async function handlePosts(req, res, user, rest, params, bodyFn) {
    const seg = rest.split('/').filter(Boolean); const method = req.method;
    processScheduled();
    if (!seg.length && method === 'GET') {
      const tab = params.tab || 'latest'; const limit = Math.max(1, Math.min(60, Number(params.limit) || 30));
      const blocks = blockedIds(user.id); const mutes = mutedIds(user.id);
      const mineScope = params.mine === '1' || (params.user_id && params.user_id === user.id && params.status === 'all');
      let rows = (mineScope ? all('SELECT * FROM posts WHERE user_id=?', user.id) : all("SELECT * FROM posts WHERE status='published'"))
        .filter(r => !blocks.has(r.user_id) && !mutes.has(r.user_id) && (mineScope || canViewPost(r, user)));
      if (params.user_id) rows = rows.filter(r => r.user_id === params.user_id);
      if (mineScope && params.status && params.status !== 'all') rows = rows.filter(r => r.status === params.status);
      if (params.hashtag) { const h = '#' + String(params.hashtag).replace(/^#/, '').toLowerCase(); rows = rows.filter(r => String(r.text || '').toLowerCase().includes(h)); }
      if (params.q) { const qs = String(params.q).toLowerCase(); rows = rows.filter(r => String(r.text || '').toLowerCase().includes(qs)); }
      if (tab === 'questions' || params.kind === 'question') rows = rows.filter(r => (r.kind || 'post') === 'question');
      if (tab === 'following') { const set = new Set(all('SELECT following_id id FROM follows2 WHERE follower_id=?', user.id).map(r => r.id)); set.add(user.id); rows = rows.filter(r => set.has(r.user_id)); }
      if (tab === 'saved') { const set = new Set(all('SELECT post_id id FROM post_saves WHERE user_id=?', user.id).map(r => r.id)); rows = rows.filter(r => set.has(r.id)); }
      // score pour tendances
      const enriched = rows.map(r => {
        const dto = postDto(r, user);
        dto._score = (dto.likes * 3 + dto.comments * 4 + dto.reposts * 5 + (dto.view_count || 0) * 0.05 + 1) / Math.pow(Math.max(1, (Date.now() - new Date(r.created_at).getTime()) / 86400000), 0.4);
        return dto;
      });
      if (tab === 'trending') enriched.sort((a, b) => b._score - a._score);
      else enriched.sort((a, b) => Number(b.pinned) - Number(a.pinned) || new Date(b.created_at) - new Date(a.created_at));
      const out = (tab === 'trending' ? enriched : enriched.slice(0, limit)).map(({ _score, ...p }) => p);
      return sendJson(res, 200, { posts: out, next_cursor: null });
    }
    if (!seg.length && method === 'POST') {
      const b = await bodyFn();
      const text = clean(b.text, 3000);
      let mediaUrl = clean(b.media_url, 500) || null;
      if (mediaUrl && !/^(\/files\/|\/api\/media\/|https?:\/\/)/.test(mediaUrl)) mediaUrl = null;
      const mediaType = ['image', 'video'].includes(b.media_type) ? b.media_type : (mediaUrl ? 'image' : null);
      const status = ['draft', 'scheduled', 'published'].includes(b.status) ? b.status : 'published';
      const scheduledAt = status === 'scheduled' ? (b.scheduled_at || null) : null;
      if (status === 'scheduled' && !scheduledAt) return sendErr(res, 400, 'Date de programmation requise');
      const kind = b.kind === 'question' && !b.repost_of ? 'question' : 'post';
      if (kind === 'question' && !text) return sendErr(res, 400, 'Écrivez votre question');
      if (b.repost_of) {
        const orig = one('SELECT * FROM posts WHERE id=?', b.repost_of);
        if (!orig || !canViewPost(orig, user)) return sendErr(res, 404, 'Publication introuvable');
      } else if (!text && !mediaUrl) return sendErr(res, 400, 'Écrivez quelque chose ou ajoutez un média');
      const recent = one("SELECT COUNT(*) c FROM posts WHERE user_id=? AND created_at > ?", user.id, new Date(Date.now() - 30000).toISOString()).c;
      if (recent >= 5) return sendErr(res, 429, 'Trop de publications, réessayez dans quelques secondes');
      const id = rid();
      run('INSERT INTO posts (id,user_id,text,media_url,media_type,status,scheduled_at,repost_of,kind,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
        id, user.id, text, mediaUrl, mediaType, status, scheduledAt, b.repost_of || null, kind, now(), now());
      if (b.poll && b.poll.question && Array.isArray(b.poll.options)) {
        const opts = b.poll.options.map(o => clean(o, 80)).filter(Boolean).slice(0, 6);
        if (opts.length >= 2) run('INSERT INTO polls (id,post_id,question,options,created_at) VALUES (?,?,?,?,?)', rid(), id, clean(b.poll.question, 140), JSON.stringify(opts), now());
      }
      if (status === 'published') {
        awardXp(user.id, 5, 'post', 10);
        if (b.repost_of) pushNotif(one('SELECT user_id FROM posts WHERE id=?', b.repost_of)?.user_id, { type: 'repost', icon: 'refresh', href: '/feed', text: `${user.display_name || 'Un membre'} a repartagé votre publication`, actorId: user.id });
        notifyMentions(text, user, '/feed');
        for (const f of all('SELECT follower_id FROM follows2 WHERE following_id=?', user.id)) pushNotif(f.follower_id, { type: 'new_post', icon: 'sparkles', href: '/feed?user=' + user.id, text: `${user.display_name || 'Un membre'} a publié une nouvelle chose`, actorId: user.id });
        hub.broadcastAll({ type: 'feed_update' });
      }
      const row = one('SELECT * FROM posts WHERE id=?', id);
      return sendJson(res, 201, { post: postDto(row, user) });
    }
    const id = seg[0]; const post = one('SELECT * FROM posts WHERE id=?', id);
    if (!post) return sendErr(res, 404, 'Publication introuvable');
    if (seg.length === 1 && method === 'GET') {
      if (!canViewPost(post, user)) return sendErr(res, 403, 'Publication privée');
      run('UPDATE posts SET view_count = view_count + 1 WHERE id=?', id);
      return sendJson(res, 200, { post: postDto(one('SELECT * FROM posts WHERE id=?', id), user) });
    }
    if (seg.length === 1 && method === 'PATCH') {
      if (post.user_id !== user.id && !isGlobalAdmin(user)) return sendErr(res, 403, 'Permission refusée');
      const b = await bodyFn();
      const text = b.text !== undefined ? clean(b.text, 3000) : post.text;
      let mediaUrl = b.media_url !== undefined ? clean(b.media_url, 500) : post.media_url;
      if (mediaUrl && !/^(\/files\/|\/api\/media\/|https?:\/\/)/.test(mediaUrl)) mediaUrl = null;
      const status = ['draft', 'scheduled', 'published'].includes(b.status) ? b.status : post.status;
      const scheduledAt = status === 'scheduled' ? (b.scheduled_at || post.scheduled_at) : null;
      const pinned = b.pinned !== undefined ? (b.pinned ? 1 : 0) : post.pinned;
      run('UPDATE posts SET text=?, media_url=?, status=?, scheduled_at=?, pinned=?, updated_at=? WHERE id=?', text, mediaUrl, status, scheduledAt, pinned, now(), id);
      return sendJson(res, 200, { post: postDto(one('SELECT * FROM posts WHERE id=?', id), user) });
    }
    if (seg.length === 1 && method === 'DELETE') {
      if (post.user_id !== user.id && !isGlobalAdmin(user)) return sendErr(res, 403, 'Permission refusée');
      run('DELETE FROM post_likes WHERE post_id=?', id); run('DELETE FROM post_saves WHERE post_id=?', id);
      run('DELETE FROM post_comments WHERE post_id=?', id);
      run('DELETE FROM poll_votes WHERE poll_id IN (SELECT id FROM polls WHERE post_id=?)', id); run('DELETE FROM polls WHERE post_id=?', id);
      run('DELETE FROM post_collection_items WHERE post_id=?', id);
      run('DELETE FROM posts WHERE id=?', id);
      return sendJson(res, 200, { ok: true });
    }
    if (seg[1] === 'like' && method === 'POST') {
      const ex = one('SELECT 1 x FROM post_likes WHERE post_id=? AND user_id=?', id, user.id);
      if (ex) run('DELETE FROM post_likes WHERE post_id=? AND user_id=?', id, user.id);
      else {
        run('INSERT OR IGNORE INTO post_likes (post_id,user_id,created_at) VALUES (?,?,?)', id, user.id, now());
        pushNotif(post.user_id, { type: 'like', icon: 'heart', href: '/feed', text: `${user.display_name || 'Un membre'} a aimé votre publication`, actorId: user.id });
        awardXp(post.user_id, 1, 'like_received', 30);
      }
      return sendJson(res, 200, { liked: !ex, likes: one('SELECT COUNT(*) c FROM post_likes WHERE post_id=?', id).c });
    }
    if (seg[1] === 'save' && method === 'POST') {
      const ex = one('SELECT 1 x FROM post_saves WHERE post_id=? AND user_id=?', id, user.id);
      if (ex) run('DELETE FROM post_saves WHERE post_id=? AND user_id=?', id, user.id);
      else run('INSERT OR IGNORE INTO post_saves (post_id,user_id,created_at) VALUES (?,?,?)', id, user.id, now());
      return sendJson(res, 200, { saved: !ex });
    }
    if (seg[1] === 'view' && method === 'POST') { run('UPDATE posts SET view_count=view_count+1 WHERE id=?', id); return sendJson(res, 200, { ok: true }); }
    if (seg[1] === 'accept' && seg.length === 2 && method === 'POST') {
      if ((post.kind || 'post') !== 'question') return sendErr(res, 400, "Cette publication n'est pas une question");
      if (post.user_id !== user.id && !isGlobalAdmin(user)) return sendErr(res, 403, "Seul l'auteur peut accepter une réponse");
      const b = await bodyFn(); const cid = clean(b.comment_id, 80);
      const c = one('SELECT * FROM post_comments WHERE id=? AND post_id=?', cid, post.id);
      if (!c) return sendErr(res, 404, 'Réponse introuvable');
      if (post.accepted_comment_id === cid) {
        run('UPDATE posts SET accepted_comment_id=NULL, updated_at=? WHERE id=?', now(), post.id);
        return sendJson(res, 200, { post: postDto(one('SELECT * FROM posts WHERE id=?', post.id), user), accepted: false });
      }
      run('UPDATE posts SET accepted_comment_id=?, updated_at=? WHERE id=?', cid, now(), post.id);
      if (c.user_id !== user.id) {
        awardXp(c.user_id, 15, 'accepted_answer', 40);
        pushNotif(c.user_id, { type: 'accepted', icon: 'check', href: '/feed?post=' + post.id, text: `${user.display_name || 'Un membre'} a accepté votre réponse`, actorId: user.id });
      }
      return sendJson(res, 200, { post: postDto(one('SELECT * FROM posts WHERE id=?', post.id), user), accepted: true });
    }
    if (seg[1] === 'comments' && method === 'GET') {
      if (!canViewPost(post, user)) return sendErr(res, 403, 'Publication privée');
      return sendJson(res, 200, { comments: commentTree(id, user, post.accepted_comment_id), count: one('SELECT COUNT(*) c FROM post_comments WHERE post_id=?', id).c });
    }
    if (seg[1] === 'comments' && method === 'POST') {
      if (!canViewPost(post, user)) return sendErr(res, 403, 'Publication privée');
      const b = await bodyFn(); const text = clean(b.text, 1000);
      if (!text) return sendErr(res, 400, 'Commentaire vide');
      let parent = null;
      if (b.parent_id) { parent = one('SELECT * FROM post_comments WHERE id=? AND post_id=?', b.parent_id, id); if (!parent) return sendErr(res, 400, 'Commentaire parent introuvable'); }
      const cid = rid();
      run('INSERT INTO post_comments (id,post_id,user_id,parent_id,text,created_at) VALUES (?,?,?,?,?,?)', cid, id, user.id, parent?.id || null, text, now());
      awardXp(user.id, 2, 'comment', 20);
      pushNotif(post.user_id, { type: 'comment', icon: 'message', href: '/feed?post=' + id, text: `${user.display_name || 'Un membre'} a commenté votre publication`, actorId: user.id });
      if (parent && parent.user_id !== user.id) pushNotif(parent.user_id, { type: 'reply', icon: 'message', href: '/feed?post=' + id, text: `${user.display_name || 'Un membre'} a répondu à votre commentaire`, actorId: user.id });
      notifyMentions(text, user, '/feed?post=' + id);
      return sendJson(res, 201, { comments: commentTree(id, user, post.accepted_comment_id), count: one('SELECT COUNT(*) c FROM post_comments WHERE post_id=?', id).c });
    }
    if (seg[1] === 'poll' && seg[2] === 'vote' && method === 'POST') {
      const poll = one('SELECT * FROM polls WHERE post_id=?', id); if (!poll) return sendErr(res, 404, 'Sondage introuvable');
      const b = await bodyFn(); const idx = Number(b.option_index); const opts = J(poll.options, []);
      if (!Number.isInteger(idx) || idx < 0 || idx >= opts.length) return sendErr(res, 400, 'Option invalide');
      run('INSERT OR REPLACE INTO poll_votes (poll_id,user_id,option_index) VALUES (?,?,?)', poll.id, user.id, idx);
      return sendJson(res, 200, { post: postDto(post, user) });
    }
    return sendErr(res, 404, 'Route publication inconnue');
  }

  async function handleComments(req, res, user, rest, bodyFn) {
    const id = rest.split('/')[0]; const c = one('SELECT * FROM post_comments WHERE id=?', id);
    if (!c) return sendErr(res, 404, 'Commentaire introuvable');
    if (req.method === 'DELETE') {
      if (c.user_id !== user.id && !isGlobalAdmin(user)) return sendErr(res, 403, 'Permission refusée');
      const delTree = pid => { for (const r of all('SELECT id FROM post_comments WHERE parent_id=?', pid)) delTree(r.id); run('DELETE FROM post_comments WHERE id=?', pid); };
      delTree(id);
      return sendJson(res, 200, { ok: true });
    }
    if (req.method === 'PATCH') {
      if (c.user_id !== user.id && !isGlobalAdmin(user)) return sendErr(res, 403, 'Permission refusée');
      const text = clean((await bodyFn()).text, 1000); if (!text) return sendErr(res, 400, 'Commentaire vide');
      run('UPDATE post_comments SET text=? WHERE id=?', text, id);
      return sendJson(res, 200, { ok: true });
    }
    return sendErr(res, 404, 'Route commentaire inconnue');
  }

  // -------- utilisateurs / follows / blocages / sourdines --------
  async function handleUsers(req, res, user, rest, params, bodyFn) {
    const seg = rest.split('/').filter(Boolean); const method = req.method;
    if (!seg.length && method === 'GET') {
      const qs = clean(params.q || '', 80).toLowerCase();
      const ids = new Set([...all('SELECT follower_id id FROM follows2 WHERE following_id=?', user.id).map(r => r.id)]);
      let rows = all('SELECT id,data FROM users').map(r => rowUser({ id: r.id, data: r.data, email: r.email }));
      rows = rows.filter(u => {
        const p = ensureProfile(u);
        return !qs || (p.display_name + ' ' + (p.bio || '')).toLowerCase().includes(qs);
      });
      const out = rows.slice(0, 100).map(u => { const dto = profileDto(u, { viewer: user }); dto.following = ids.has(u.id); dto.self = u.id === user.id; return dto; });
      return sendJson(res, 200, { users: out });
    }
    if (seg[0] === 'me' && seg.length === 1 && method === 'PATCH') {
      const b = await bodyFn(); const prof = ensureProfile(user);
      const fields = {};
      if (b.display_name !== undefined) { const n = clean(b.display_name, 40); if (n.length < 2) return sendErr(res, 400, 'Pseudo trop court'); if (one('SELECT 1 x FROM social_profiles WHERE lower(display_name)=lower(?) AND user_id!=?', n, user.id)) return sendErr(res, 409, 'Ce pseudo est déjà utilisé'); fields.display_name = n; }
      for (const k of ['bio', 'status', 'avatar', 'banner', 'title']) if (b[k] !== undefined) fields[k] = clean(b[k], k === 'bio' ? 300 : 300);
      if (b.is_private !== undefined) fields.is_private = b.is_private ? 1 : 0;
      if (b.theme !== undefined) fields.theme = ['dark', 'light', 'midnight', 'sunset'].includes(b.theme) ? b.theme : prof.theme;
      if (b.notif_prefs !== undefined && typeof b.notif_prefs === 'object') fields.notif_prefs = JSON.stringify(b.notif_prefs);
      if (b.privacy !== undefined && typeof b.privacy === 'object') fields.privacy = JSON.stringify(b.privacy);
      const keys = Object.keys(fields);
      if (keys.length) {
        run(`UPDATE social_profiles SET ${keys.map(k => k + '=?').join(', ')}, updated_at=? WHERE user_id=?`, ...keys.map(k => fields[k]), now(), user.id);
        if (fields.display_name) updateUserData(user.id, { display_name: fields.display_name, full_name: fields.display_name });
      }
      return sendJson(res, 200, { user: profileDto(rowUser(userRow(user.id)), { self: true, viewer: user }), me: profileDto(rowUser(userRow(user.id)), { self: true, viewer: user }) });
    }
    const uid = seg[0]; const targetRow = userRow(uid); const targetUser = rowUser(targetRow);
    if (!targetUser) return sendErr(res, 404, 'Utilisateur introuvable');
    if (seg.length === 1 && method === 'GET') {
      const prof = profileDto(targetUser, { viewer: user, self: uid === user.id });
      prof.following = !!one('SELECT 1 x FROM follows2 WHERE follower_id=? AND following_id=?', user.id, uid);
      prof.followed_by = !!one('SELECT 1 x FROM follows2 WHERE follower_id=? AND following_id=?', uid, user.id);
      prof.blocked = !!one('SELECT 1 x FROM blocks WHERE blocker_id=? AND blocked_id=?', user.id, uid);
      prof.muted = !!one('SELECT 1 x FROM mutes WHERE user_id=? AND muted_id=?', user.id, uid);
      prof.followers = all('SELECT follower_id id FROM follows2 WHERE following_id=?', uid).map(r => { const u = rowUser(userRow(r.id)); return u ? { id: u.id, display_name: ensureProfile(u).display_name } : null; }).filter(Boolean);
      prof.following_list = all('SELECT following_id id FROM follows2 WHERE follower_id=?', uid).map(r => { const u = rowUser(userRow(r.id)); return u ? { id: u.id, display_name: ensureProfile(u).display_name } : null; }).filter(Boolean);
      prof.communities = all('SELECT c.id,c.name,c.icon,c.visibility,cm.role FROM community_members cm JOIN communities c ON c.id=cm.community_id WHERE cm.user_id=?', uid)
        .filter(c => c.visibility === 'public' || uid === user.id || isGlobalAdmin(user)).slice(0, 12);
      prof.posts = all("SELECT * FROM posts WHERE user_id=? AND status='published' ORDER BY created_at DESC LIMIT 20", uid).filter(p => canViewPost(p, user)).map(p => postDto(p, user));
      return sendJson(res, 200, { user: prof });
    }
    if (seg[1] === 'follow' && method === 'POST') {
      if (uid === user.id) return sendErr(res, 400, 'Impossible de se suivre soi-même');
      const tProf = ensureProfile(targetUser);
      const ex = one('SELECT 1 x FROM follows2 WHERE follower_id=? AND following_id=?', user.id, uid);
      if (ex) { run('DELETE FROM follows2 WHERE follower_id=? AND following_id=?', user.id, uid); return sendJson(res, 200, { following: false }); }
      if (tProf.is_private) {
        const reqRow = one('SELECT 1 x FROM follow_requests WHERE requester_id=? AND target_id=?', user.id, uid);
        if (!reqRow) {
          run('CREATE TABLE IF NOT EXISTS follow_requests (requester_id TEXT, target_id TEXT, created_at TEXT, PRIMARY KEY (requester_id,target_id))');
          run('INSERT OR IGNORE INTO follow_requests (requester_id,target_id,created_at) VALUES (?,?,?)', user.id, uid, now());
          pushNotif(uid, { type: 'follow_request', icon: 'userPlus', href: '/notifications', text: `${user.display_name || 'Un membre'} demande à vous suivre`, actorId: user.id });
          return sendJson(res, 200, { following: false, requested: true });
        }
        run('CREATE TABLE IF NOT EXISTS follow_requests (requester_id TEXT, target_id TEXT, created_at TEXT, PRIMARY KEY (requester_id,target_id))');
      }
      run('INSERT OR IGNORE INTO follows2 (follower_id,following_id,created_at) VALUES (?,?,?)', user.id, uid, now());
      pushNotif(uid, { type: 'follow', icon: 'userPlus', href: '/u/' + user.id, text: `${user.display_name || 'Un membre'} a commencé à vous suivre`, actorId: user.id });
      return sendJson(res, 200, { following: true });
    }
    if (seg[1] === 'followers' && method === 'GET') {
      const list = all('SELECT follower_id id FROM follows2 WHERE following_id=?', uid).map(r => { const u = rowUser(userRow(r.id)); return u ? { id: u.id, ...profileDto(u) } : null; }).filter(Boolean);
      return sendJson(res, 200, { users: list });
    }
    if (seg[1] === 'following' && method === 'GET') {
      const list = all('SELECT following_id id FROM follows2 WHERE follower_id=?', uid).map(r => { const u = rowUser(userRow(r.id)); return u ? { id: u.id, ...profileDto(u) } : null; }).filter(Boolean);
      return sendJson(res, 200, { users: list });
    }
    if (seg[1] === 'block' && method === 'POST') {
      if (uid === user.id) return sendErr(res, 400, 'Action impossible');
      const ex = one('SELECT 1 x FROM blocks WHERE blocker_id=? AND blocked_id=?', user.id, uid);
      if (ex) run('DELETE FROM blocks WHERE blocker_id=? AND blocked_id=?', user.id, uid);
      else { run('INSERT OR IGNORE INTO blocks (blocker_id,blocked_id,created_at) VALUES (?,?,?)', user.id, uid, now()); run('DELETE FROM follows2 WHERE (follower_id=? AND following_id=?) OR (follower_id=? AND following_id=?)', user.id, uid, uid, user.id); }
      return sendJson(res, 200, { blocked: !ex });
    }
    if (seg[1] === 'mute' && method === 'POST') {
      const b = await bodyFn(); const ex = one('SELECT 1 x FROM mutes WHERE user_id=? AND muted_id=?', user.id, uid);
      if (ex) run('DELETE FROM mutes WHERE user_id=? AND muted_id=?', user.id, uid);
      else run('INSERT OR REPLACE INTO mutes (user_id,muted_id,until) VALUES (?,?,?)', user.id, uid, b.minutes ? new Date(Date.now() + Number(b.minutes) * 60000).toISOString() : null);
      return sendJson(res, 200, { muted: !ex });
    }
    if (seg[1] === 'follow-request' && method === 'POST') {
      const action = (await bodyFn()).action === 'reject' ? 'reject' : 'accept';
      try { run('DELETE FROM follow_requests WHERE requester_id=? AND target_id=?', uid, user.id); } catch { }
      if (action === 'accept') run('INSERT OR IGNORE INTO follows2 (follower_id,following_id,created_at) VALUES (?,?,?)', uid, user.id, now());
      return sendJson(res, 200, { ok: true });
    }
    return sendErr(res, 404, 'Route utilisateur inconnue');
  }

  async function handleMeExtra(req, res, user, rest, params, bodyFn) {
    const seg = rest.split('/').filter(Boolean); const method = req.method;
    if (seg[0] === 'history') {
      if (seg.length === 1 && method === 'GET') {
        const limit = Math.max(1, Math.min(200, Number(params.limit) || 80));
        return sendJson(res, 200, { history: all('SELECT * FROM nav_history WHERE user_id=? ORDER BY created_at DESC LIMIT ?', user.id, limit) });
      }
      if (seg.length === 1 && method === 'POST') {
        const b = await bodyFn();
        let path = clean(b.path, 300);
        if (!path.startsWith('/')) path = '/' + path;
        const title = clean(b.title, 120) || path;
        const kind = clean(b.kind || 'page', 30);
        const lastRow = one('SELECT * FROM nav_history WHERE user_id=? ORDER BY created_at DESC LIMIT 1', user.id);
        if (lastRow && lastRow.path === path && (Date.now() - new Date(lastRow.created_at).getTime()) < 10 * 60000) {
          run('UPDATE nav_history SET title=?, kind=?, created_at=? WHERE id=?', title, kind, now(), lastRow.id);
          return sendJson(res, 200, { entry: one('SELECT * FROM nav_history WHERE id=?', lastRow.id) });
        }
        const id = rid();
        run('INSERT INTO nav_history (id,user_id,path,title,kind,created_at) VALUES (?,?,?,?,?,?)', id, user.id, path, title, kind, now());
        run('DELETE FROM nav_history WHERE user_id=? AND id NOT IN (SELECT id FROM nav_history WHERE user_id=? ORDER BY created_at DESC LIMIT 200)', user.id, user.id);
        return sendJson(res, 201, { entry: one('SELECT * FROM nav_history WHERE id=?', id) });
      }
      if (seg.length === 1 && method === 'DELETE') {
        const c = run('DELETE FROM nav_history WHERE user_id=?', user.id);
        return sendJson(res, 200, { ok: true, cleared: Number(c.changes || 0) });
      }
      if (seg[1] && method === 'DELETE') {
        run('DELETE FROM nav_history WHERE user_id=? AND id=?', user.id, seg[1]);
        return sendJson(res, 200, { ok: true });
      }
      return sendErr(res, 404, 'Route historique inconnue');
    }
    if (seg[0] === 'sessions' && method === 'GET') {
      const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
      const list = all('SELECT * FROM sessions WHERE user_id=? ORDER BY last_seen DESC', user.id).map(s => ({ id: s.id, user_agent: s.user_agent, ip: s.ip, created_at: s.created_at, last_seen: s.last_seen, current: s.token === token }));
      return sendJson(res, 200, { sessions: list });
    }
    if (seg[0] === 'sessions' && seg[1] && method === 'DELETE') {
      run('DELETE FROM sessions WHERE user_id=? AND id=?', user.id, seg[1]);
      return sendJson(res, 200, { ok: true });
    }
    if (seg[0] === 'sessions' && seg[1] === 'others' && method === 'DELETE') {
      const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
      run('DELETE FROM sessions WHERE user_id=? AND token!=?', user.id, token);
      return sendJson(res, 200, { ok: true });
    }
    if (seg[0] === 'password' && method === 'POST') {
      const b = await bodyFn(); const row = userRow(user.id);
      if (!checkPassword(b.current_password, row.password_hash)) return sendErr(res, 400, 'Mot de passe actuel incorrect');
      if (String(b.new_password || '').length < 8) return sendErr(res, 400, 'Nouveau mot de passe trop court (8 caractères minimum)');
      q.putUser.run(row.id, row.email, hashPassword(b.new_password), row.data, 1);
      return sendJson(res, 200, { ok: true });
    }
    if (seg[0] === 'follow-requests' && method === 'GET') {
      const rows = all('SELECT fr.requester_id, fr.created_at, sp.display_name, sp.avatar FROM follow_requests fr LEFT JOIN social_profiles sp ON sp.user_id=fr.requester_id WHERE fr.target_id=? ORDER BY fr.created_at DESC', user.id);
      return sendJson(res, 200, { requests: rows.map(r => ({ user_id: r.requester_id, display_name: r.display_name || 'Membre', avatar: r.avatar || '', created_at: r.created_at })) });
    }
    if (seg[0] === 'ai-history' && method === 'GET') {
      return sendJson(res, 200, { history: all('SELECT task, prompt, response, created_at FROM ai_history WHERE user_id=? ORDER BY created_at DESC LIMIT 30', user.id) });
    }
    if (seg[0] === 'blocks' && method === 'GET') {
      const list = all('SELECT blocked_id id FROM blocks WHERE blocker_id=?', user.id).map(r => { const u = rowUser(userRow(r.id)); return u ? { id: u.id, ...profileDto(u) } : null; }).filter(Boolean);
      return sendJson(res, 200, { users: list });
    }
    if (seg[0] === 'mutes' && method === 'GET') {
      const list = all('SELECT muted_id id FROM mutes WHERE user_id=?', user.id).map(r => { const u = rowUser(userRow(r.id)); return u ? { id: u.id, ...profileDto(u) } : null; }).filter(Boolean);
      return sendJson(res, 200, { users: list });
    }
    if (seg[0] === 'export' && method === 'GET') {
      const row = userRow(user.id);
      const data = {
        exported_at: now(), profile: profileDto(rowUser(row), { self: true, viewer: user }),
        posts: all('SELECT * FROM posts WHERE user_id=?', user.id), comments: all('SELECT * FROM post_comments WHERE user_id=?', user.id),
        messages: all('SELECT * FROM messages WHERE user_id=?', user.id), communities: all('SELECT c.* FROM communities c JOIN community_members cm ON cm.community_id=c.id WHERE cm.user_id=?', user.id),
        followers: all('SELECT follower_id FROM follows2 WHERE following_id=?', user.id), following: all('SELECT following_id FROM follows2 WHERE follower_id=?', user.id),
        notifications: all('SELECT * FROM entities WHERE name=?', 'Notification').map(r => J(r.data)).filter(n => n.user_id === user.id),
        history: all('SELECT path,title,kind,created_at FROM nav_history WHERE user_id=? ORDER BY created_at DESC LIMIT 200', user.id),
        collections: all('SELECT * FROM post_collections WHERE user_id=?', user.id),
        events_rsvp: all('SELECT * FROM event_rsvps WHERE user_id=?', user.id),
      };
      return sendJson(res, 200, data, { 'content-disposition': 'attachment; filename="linkdrop-export.json"' });
    }
    if (seg[0] === 'account' && method === 'DELETE') {
      const b = await bodyFn(); const row = userRow(user.id);
      if (!checkPassword(b.password, row.password_hash)) return sendErr(res, 400, 'Mot de passe incorrect');
      if (row.data && JSON.parse(row.data).role === 'admin' && all('SELECT id,data FROM users').filter(r => J(r.data).role === 'admin').length <= 1) return sendErr(res, 400, 'Impossible de supprimer le dernier administrateur');
      run('DELETE FROM tokens WHERE user_id=?', user.id); run('DELETE FROM sessions WHERE user_id=?', user.id);
      run('DELETE FROM social_profiles WHERE user_id=?', user.id); run('DELETE FROM community_members WHERE user_id=?', user.id);
      run('DELETE FROM post_likes WHERE user_id=?', user.id); run('DELETE FROM post_saves WHERE user_id=?', user.id);
      run('DELETE FROM post_comments WHERE user_id=?', user.id); run('DELETE FROM posts WHERE user_id=?', user.id);
      run('DELETE FROM messages WHERE user_id=?', user.id); run('DELETE FROM dm_members WHERE user_id=?', user.id);
      run('DELETE FROM follows2 WHERE follower_id=? OR following_id=?', user.id, user.id);
      run('DELETE FROM blocks WHERE blocker_id=? OR blocked_id=?', user.id, user.id);
      run('DELETE FROM mutes WHERE user_id=? OR muted_id=?', user.id, user.id);
      run('DELETE FROM nav_history WHERE user_id=?', user.id);
      run('DELETE FROM event_rsvps WHERE user_id=?', user.id);
      run('DELETE FROM post_collection_items WHERE collection_id IN (SELECT id FROM post_collections WHERE user_id=?)', user.id);
      run('DELETE FROM post_collections WHERE user_id=?', user.id);
      run('DELETE FROM channel_permissions WHERE target=?', 'user:' + user.id);
      q.delUser.run(user.id);
      return sendJson(res, 200, { ok: true });
    }
    if (seg[0] === 'quests' && method === 'GET') {
      const day = now().slice(0, 10);
      const cnt = reason => one('SELECT COUNT(*) c FROM xp_log WHERE user_id=? AND reason=? AND created_at LIKE ?', user.id, reason, day + '%').c;
      const quests = [
        { id: 'messages', label: 'Envoyer 5 messages', progress: Math.min(5, cnt('message')), target: 5, xp: 20 },
        { id: 'posts', label: 'Publier 1 publication', progress: Math.min(1, cnt('post')), target: 1, xp: 15 },
        { id: 'comments', label: 'Commenter 3 publications', progress: Math.min(3, cnt('comment')), target: 3, xp: 15 },
        { id: 'likes', label: 'Recevoir 3 likes', progress: Math.min(3, cnt('like_received')), target: 3, xp: 10 },
      ];
      return sendJson(res, 200, { quests });
    }
    if (seg[0] === 'blocked-reports' && method === 'GET') return sendJson(res, 200, { ok: true });
    return sendErr(res, 404, 'Route compte inconnue');
  }

  // -------- événements / calendrier --------
  function canViewEvent(ev, user) {
    if (!ev.community_id) return true;
    const c = one('SELECT * FROM communities WHERE id=?', ev.community_id);
    if (!c || c.visibility !== 'private') return true;
    return !!(user && (cmember(c.id, user.id) || isGlobalAdmin(user)));
  }
  function eventDto(row, viewer) {
    const counts = all('SELECT status, COUNT(*) c FROM event_rsvps WHERE event_id=? GROUP BY status', row.id);
    const cnt = st => counts.find(x => x.status === st)?.c || 0;
    const mine = viewer ? one('SELECT status FROM event_rsvps WHERE event_id=? AND user_id=?', row.id, viewer.id) : null;
    const c = row.community_name !== undefined ? { name: row.community_name } : (row.community_id ? one('SELECT name FROM communities WHERE id=?', row.community_id) : null);
    return {
      id: row.id, community_id: row.community_id, community_name: c?.name || '', title: row.title, description: row.description || '',
      starts_at: row.starts_at, ends_at: row.ends_at || null, location: row.location || '', created_by: row.created_by, created_at: row.created_at,
      rsvp_count: cnt('going') + cnt('interested'), going_count: cnt('going'), interested_count: cnt('interested'),
      my_rsvp: mine?.status || null,
      mine: !!(viewer && viewer.id === row.created_by),
      can_manage: !!(viewer && (viewer.id === row.created_by || isGlobalAdmin(viewer) || staffOf(viewer, row.community_id))),
    };
  }
  function eventAttendees(evId) {
    const rows = all("SELECT er.user_id, er.status, sp.display_name, sp.avatar FROM event_rsvps er LEFT JOIN social_profiles sp ON sp.user_id=er.user_id WHERE er.event_id=? AND er.status IN ('going','interested') ORDER BY er.created_at ASC", evId);
    return rows.map(r => ({ user_id: r.user_id, status: r.status, display_name: r.display_name || 'Membre', avatar: r.avatar || '' }));
  }

  // -------- collections de publications (Creator Studio) --------
  function collectionDto(row, viewer, withItems = false) {
    const items = all('SELECT i.post_id, i.added_at FROM post_collection_items i JOIN posts p ON p.id=i.post_id WHERE i.collection_id=? ORDER BY i.added_at DESC', row.id);
    const visible = items.map(i => one('SELECT * FROM posts WHERE id=?', i.post_id)).filter(p => p && canViewPost(p, viewer));
    const dto = { id: row.id, user_id: row.user_id, name: row.name, description: row.description || '', visibility: row.visibility === 'public' ? 'public' : 'private', item_count: visible.length, created_at: row.created_at, mine: !!(viewer && viewer.id === row.user_id) };
    if (withItems) dto.items = visible.map(p => postDto(p, viewer));
    else dto.preview = visible.slice(0, 3).map(p => ({ id: p.id, text: (p.text || '').slice(0, 90), media_type: p.media_type || null, created_at: p.created_at }));
    return dto;
  }
  async function handleCollections(req, res, user, rest, params, bodyFn) {
    const seg = rest.split('/').filter(Boolean); const method = req.method;
    if (!seg.length && method === 'GET') {
      const rows = all('SELECT * FROM post_collections WHERE user_id=? ORDER BY created_at DESC', user.id);
      return sendJson(res, 200, { collections: rows.map(r => collectionDto(r, user)) });
    }
    if (!seg.length && method === 'POST') {
      const b = await bodyFn(); const name = clean(b.name, 60);
      if (name.length < 2) return sendErr(res, 400, 'Nom de collection trop court');
      if (all('SELECT id FROM post_collections WHERE user_id=?', user.id).length >= 50) return sendErr(res, 400, '50 collections maximum');
      if (one('SELECT 1 x FROM post_collections WHERE user_id=? AND lower(name)=lower(?)', user.id, name)) return sendErr(res, 409, 'Cette collection existe déjà');
      const id = rid(); const vis = b.visibility === 'public' ? 'public' : 'private';
      run('INSERT INTO post_collections (id,user_id,name,description,visibility,created_at) VALUES (?,?,?,?,?,?)', id, user.id, name, clean(b.description, 300), vis, now());
      return sendJson(res, 201, { collection: collectionDto(one('SELECT * FROM post_collections WHERE id=?', id), user) });
    }
    if (seg[0] === 'user' && seg[1] && method === 'GET') {
      const rows = all("SELECT * FROM post_collections WHERE user_id=? AND visibility='public' ORDER BY created_at DESC", seg[1]);
      return sendJson(res, 200, { collections: rows.map(r => collectionDto(r, user)) });
    }
    const col = one('SELECT * FROM post_collections WHERE id=?', seg[0]);
    if (!col) return sendErr(res, 404, 'Collection introuvable');
    const owner = col.user_id === user.id;
    if (seg.length === 1 && method === 'GET') {
      if (!owner && col.visibility !== 'public') return sendErr(res, 403, 'Collection privée');
      return sendJson(res, 200, { collection: collectionDto(col, user, true) });
    }
    if (seg.length === 1 && method === 'PATCH') {
      if (!owner) return sendErr(res, 403, 'Permission refusée');
      const b = await bodyFn(); const name = b.name !== undefined ? clean(b.name, 60) : col.name;
      if (name.length < 2) return sendErr(res, 400, 'Nom de collection trop court');
      if (name.toLowerCase() !== col.name.toLowerCase() && one('SELECT 1 x FROM post_collections WHERE user_id=? AND lower(name)=lower(?) AND id!=?', user.id, name, col.id)) return sendErr(res, 409, 'Cette collection existe déjà');
      run('UPDATE post_collections SET name=?, description=?, visibility=? WHERE id=?', name, b.description !== undefined ? clean(b.description, 300) : col.description, b.visibility === 'public' ? 'public' : (b.visibility === 'private' ? 'private' : col.visibility), col.id);
      return sendJson(res, 200, { collection: collectionDto(one('SELECT * FROM post_collections WHERE id=?', col.id), user, true) });
    }
    if (seg.length === 1 && method === 'DELETE') {
      if (!owner) return sendErr(res, 403, 'Permission refusée');
      run('DELETE FROM post_collection_items WHERE collection_id=?', col.id); run('DELETE FROM post_collections WHERE id=?', col.id);
      return sendJson(res, 200, { ok: true });
    }
    if (seg[1] === 'items' && seg.length === 2 && method === 'POST') {
      if (!owner) return sendErr(res, 403, 'Permission refusée');
      const b = await bodyFn(); const pid = clean(b.post_id, 80);
      const p = one('SELECT * FROM posts WHERE id=?', pid);
      if (!p || !canViewPost(p, user)) return sendErr(res, 404, 'Publication introuvable');
      run('INSERT OR IGNORE INTO post_collection_items (collection_id,post_id,added_at) VALUES (?,?,?)', col.id, pid, now());
      return sendJson(res, 200, { ok: true, collection: collectionDto(col, user) });
    }
    if (seg[1] === 'items' && seg.length === 2 && method === 'DELETE') {
      if (!owner) return sendErr(res, 403, 'Permission refusée');
      const b = await bodyFn(); const pid = clean(b.post_id || params.post_id || '', 80);
      run('DELETE FROM post_collection_items WHERE collection_id=? AND post_id=?', col.id, pid);
      return sendJson(res, 200, { ok: true, collection: collectionDto(col, user) });
    }
    return sendErr(res, 404, 'Route collection inconnue');
  }

  // -------- notifications / classement / recherche / tendances --------
  function notificationList(userId) {
    return all('SELECT id,data FROM entities WHERE name=?', 'Notification').map(r => ({ id: r.id, ...J(r.data) }))
      .filter(n => n.user_id === userId).sort((a, b) => String(b.created_date || '').localeCompare(String(a.created_date || '')));
  }
  async function handleNotifications(req, res, user, rest, bodyFn) {
    const seg = rest.split('/').filter(Boolean); const method = req.method;
    if (!seg.length && method === 'GET') {
      const list = notificationList(user.id);
      return sendJson(res, 200, { notifications: list.slice(0, 100), unread: list.filter(n => !n.read).length });
    }
    if (seg[0] === 'read-all' && method === 'POST') {
      const list = notificationList(user.id).filter(n => !n.read);
      for (const n of list) { const { id, ...rest } = n; ctx.entPut('Notification', { ...rest, id, read: true }); }
      return sendJson(res, 200, { ok: true, updated: list.length });
    }
    if (seg[0] === 'prefs' && method === 'GET') {
      const prof = ensureProfile(user);
      return sendJson(res, 200, { prefs: { messages: true, follows: true, likes: true, comments: true, mentions: true, communities: true, system: true, ...J(prof.notif_prefs) } });
    }
    if (seg[0] === 'prefs' && method === 'PATCH') {
      const b = await bodyFn(); const prof = ensureProfile(user);
      const prefs = { ...J(prof.notif_prefs), ...(b.prefs && typeof b.prefs === 'object' ? b.prefs : {}) };
      run('UPDATE social_profiles SET notif_prefs=?, updated_at=? WHERE user_id=?', JSON.stringify(prefs), now(), user.id);
      return sendJson(res, 200, { prefs });
    }
    if (seg[0] && method === 'PATCH') {
      const list = notificationList(user.id); const n = list.find(x => x.id === seg[0]);
      if (!n) return sendErr(res, 404, 'Notification introuvable');
      const { id, ...rest } = n; ctx.entPut('Notification', { ...rest, id, read: true });
      return sendJson(res, 200, { ok: true });
    }
    if (seg[0] && method === 'DELETE') {
      const n = notificationList(user.id).find(x => x.id === seg[0]);
      if (n) ctx.entDelete('Notification', n.id);
      return sendJson(res, 200, { ok: true });
    }
    return sendErr(res, 404, 'Route notification inconnue');
  }

  function leaderboard(period = 'all') {
    const since = new Date(Date.now() - 7 * 86400000).toISOString();
    const users = all('SELECT id,data FROM users').map(r => rowUser({ id: r.id, data: r.data }));
    const rows = users.map(u => {
      const p = ensureProfile(u);
      const xp = period === 'week' ? one('SELECT COALESCE(SUM(amount),0) s FROM xp_log WHERE user_id=? AND created_at >= ?', u.id, since).s : p.xp;
      const dto = profileDto(u, { self: false });
      return { id: u.id, display_name: p.display_name || dto.display_name, avatar: p.avatar || '', role: u.role || 'user', verified: !!p.verified, xp, level: dto.level, title: p.title || '', badges: dto.badges };
    }).sort((a, b) => b.xp - a.xp).slice(0, 50).map((r, i) => ({ ...r, rank: i + 1 }));
    return rows;
  }

  async function handleSearch(req, res, user, params) {
    const qs = clean(params.q || '', 100); const type = params.type || 'all';
    const patterns = qs ? '%' + qs + '%' : '%';
    const like = v => String(v || '').toLowerCase().includes(qs.toLowerCase());
    const blocks = blockedIds(user.id);
    const out = {};
    if (!qs) return sendJson(res, 200, { q: '', users: [], posts: [], communities: [], channels: [], messages: [], hashtags: [], creators: [] });
    if (['all', 'users', 'creators'].includes(type)) {
      out.users = all('SELECT id,data FROM users').map(r => rowUser({ id: r.id, data: r.data, email: r.email })).filter(u => !blocks.has(u.id)).map(u => ({ ...profileDto(u, { viewer: user }), following: !!one('SELECT 1 x FROM follows2 WHERE follower_id=? AND following_id=?', user.id, u.id) })).filter(u => like(u.display_name) || like(u.bio)).slice(0, 20);
      out.creators = out.users.slice().sort((a, b) => b.counts.followers - a.counts.followers).slice(0, 10);
    }
    if (['all', 'posts'].includes(type)) {
      out.posts = all("SELECT * FROM posts WHERE status='published'").filter(p => !blocks.has(p.user_id) && canViewPost(p, user) && (like(p.text) || like(p.author?.display_name))).slice(0, 30).map(p => postDto(p, user));
    }
    if (['all', 'communities'].includes(type)) {
      out.communities = all('SELECT * FROM communities').filter(c => (c.visibility === 'public' || cmember(c.id, user.id) || isGlobalAdmin(user)) && (like(c.name) || like(c.description))).slice(0, 20).map(c => communityDto(c, user));
    }
    if (['all', 'channels'].includes(type)) {
      out.channels = all('SELECT * FROM channels').filter(c => { const comm = one('SELECT * FROM communities WHERE id=?', c.community_id); return comm && (comm.visibility === 'public' || cmember(comm.id, user.id)) && canViewChannel(user, c) && (like(c.name) || like(c.description)); }).slice(0, 20).map(c => ({ ...channelDto(c, user), community_name: one('SELECT name FROM communities WHERE id=?', c.community_id)?.name || '' }));
    }
    if (['all', 'messages'].includes(type)) {
      const rows = all('SELECT * FROM messages WHERE deleted=0 AND text LIKE ? ORDER BY created_at DESC LIMIT 80', patterns);
      out.messages = rows.filter(m => {
        if (m.dm_id) return !!dmAccess(m.dm_id, user.id);
        const ch = one('SELECT * FROM channels WHERE id=?', m.channel_id);
        if (!ch) return false;
        const comm = one('SELECT * FROM communities WHERE id=?', ch.community_id);
        return comm && (comm.visibility === 'public' || cmember(comm.id, user.id)) && canViewChannel(user, ch);
      }).slice(0, 30).map(m => {
        const dto = messageDto(m, user);
        const ch = m.channel_id ? one('SELECT name,community_id FROM channels WHERE id=?', m.channel_id) : null;
        return { ...dto, context: m.dm_id ? 'Message privé' : '#' + (ch?.name || ''), href: m.dm_id ? '/chat?dm=' + m.dm_id : '/chat?channel=' + m.channel_id };
      });
    }
    if (['all', 'hashtags'].includes(type)) {
      const counts = new Map();
      for (const p of all("SELECT text FROM posts WHERE status='published'")) {
        for (const t of (String(p.text || '').match(/#[\p{L}\p{N}_-]{2,40}/gu) || [])) {
          const k = t.toLowerCase(); if (like(k)) counts.set(k, (counts.get(k) || 0) + 1);
        }
      }
      out.hashtags = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 20).map(([tag, count]) => ({ tag, count }));
    }
    return sendJson(res, 200, { q: qs, ...out });
  }

  function trendingData() {
    const since = new Date(Date.now() - 7 * 86400000).toISOString();
    const counts = new Map();
    for (const p of all("SELECT text FROM posts WHERE status='published' AND created_at >= ?", since)) {
      for (const t of (String(p.text || '').match(/#[\p{L}\p{N}_-]{2,40}/gu) || [])) { const k = t.toLowerCase(); counts.set(k, (counts.get(k) || 0) + 1); }
    }
    const hashtags = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([tag, count]) => ({ tag, count }));
    const posts = all("SELECT * FROM posts WHERE status='published'").map(p => postDto(p, null)).sort((a, b) => (b.likes * 3 + b.comments * 2 + b.reposts * 2) - (a.likes * 3 + a.comments * 2 + a.reposts * 2)).slice(0, 10);
    return { hashtags, posts };
  }

  async function handleAdmin(req, res, user, rest, params, bodyFn) {
    if (!isGlobalAdmin(user)) return sendErr(res, 403, 'Accès administrateur requis');
    const seg = rest.split('/').filter(Boolean); const method = req.method;
    if (seg[0] === 'stats' && method === 'GET') {
      const week = new Date(Date.now() - 7 * 86400000).toISOString();
      const stats = {
        users: one('SELECT COUNT(*) c FROM users').c,
        active_users: new Set(all('SELECT user_id FROM sessions WHERE last_seen >= ?', week).map(r => r.user_id)).size,
        posts: one('SELECT COUNT(*) c FROM posts').c,
        messages: one('SELECT COUNT(*) c FROM messages WHERE deleted=0').c,
        communities: one('SELECT COUNT(*) c FROM communities').c,
        channels: one('SELECT COUNT(*) c FROM channels').c,
        reports_open: one("SELECT COUNT(*) c FROM reports2 WHERE status='open'").c,
        announcements: one('SELECT COUNT(*) c FROM announcements WHERE active=1').c,
        online: hub.onlineIds().length,
        sessions: one('SELECT COUNT(*) c FROM sessions').c,
      };
      return sendJson(res, 200, { stats });
    }
    if (seg[0] === 'users' && method === 'GET') {
      const qs = clean(params.q || '', 80).toLowerCase();
      const users = all('SELECT id,data,email FROM users').map(r => {
        const u = rowUser({ id: r.id, data: r.data, email: r.email }); const p = profileDto(u, { self: true, viewer: user });
        p.suspended = !!u.suspended; p.email = r.email; p.online = hub.onlineIds().includes(u.id);
        return p;
      }).filter(u => !qs || (u.display_name + ' ' + u.email).toLowerCase().includes(qs));
      return sendJson(res, 200, { users });
    }
    if (seg[0] === 'users' && seg[1] && method === 'PATCH') {
      const target = userRow(seg[1]); if (!target) return sendErr(res, 404, 'Utilisateur introuvable');
      const b = await bodyFn(); const data = J(target.data);
      if (b.role && ['user', 'admin'].includes(b.role)) { if (seg[1] === user.id && b.role !== 'admin') return sendErr(res, 400, 'Impossible de retirer votre propre rôle admin'); data.role = b.role; }
      if (b.suspended !== undefined) { if (seg[1] === user.id) return sendErr(res, 400, 'Impossible de se suspendre soi-même'); data.suspended = !!b.suspended; if (b.suspended) { run('DELETE FROM tokens WHERE user_id=?', seg[1]); run('DELETE FROM sessions WHERE user_id=?', seg[1]); } }
      q.putUser.run(target.id, target.email, target.password_hash, JSON.stringify(data), target.verified);
      if (b.verified !== undefined) run('UPDATE social_profiles SET verified=?, updated_at=? WHERE user_id=?', b.verified ? 1 : 0, now(), seg[1]);
      if (b.title !== undefined) { ensureProfile(rowUser(target)); run('UPDATE social_profiles SET title=?, updated_at=? WHERE user_id=?', clean(b.title, 40), now(), seg[1]); }
      logMod(user.id, 'admin_update_user', 'user', seg[1], JSON.stringify(b).slice(0, 200));
      return sendJson(res, 200, { ok: true });
    }
    if (seg[0] === 'reports' && method === 'GET') {
      const reports = all('SELECT * FROM reports2 ORDER BY created_at DESC').map(r => {
        let target = null;
        if (r.target_type === 'post') { const p = one('SELECT * FROM posts WHERE id=?', r.target_id); target = p ? { text: p.text, user_id: p.user_id } : null; }
        else if (r.target_type === 'message') { const m = one('SELECT * FROM messages WHERE id=?', r.target_id); target = m ? { text: m.text, user_id: m.user_id, channel_id: m.channel_id, dm_id: m.dm_id } : null; }
        else if (r.target_type === 'user') { const u = rowUser(userRow(r.target_id)); target = u ? { display_name: ensureProfile(u).display_name } : null; }
        else if (r.target_type === 'community') { const c = one('SELECT * FROM communities WHERE id=?', r.target_id); target = c ? { name: c.name } : null; }
        const reporter = rowUser(userRow(r.reporter_id));
        return { ...r, target, reporter_name: reporter ? ensureProfile(reporter).display_name : 'Membre' };
      });
      return sendJson(res, 200, { reports });
    }
    if (seg[0] === 'reports' && seg[1] && method === 'PATCH') {
      const r = one('SELECT * FROM reports2 WHERE id=?', seg[1]); if (!r) return sendErr(res, 404, 'Signalement introuvable');
      const b = await bodyFn(); const status = ['resolved', 'dismissed', 'open'].includes(b.status) ? b.status : 'resolved';
      if (b.action === 'delete_content' || b.action === 'ban_user' || b.action === 'delete_post' || b.action === 'delete_message') {
        if (r.target_type === 'post') {
          run('DELETE FROM post_likes WHERE post_id=?', r.target_id); run('DELETE FROM post_comments WHERE post_id=?', r.target_id);
          run('DELETE FROM polls WHERE post_id=?', r.target_id); run('DELETE FROM posts WHERE id=?', r.target_id);
        } else if (r.target_type === 'message') {
          run('UPDATE messages SET deleted=1, text=?, attachment=NULL WHERE id=?', '', r.target_id);
        } else if (r.target_type === 'comment') {
          run('DELETE FROM post_comments WHERE id=? OR parent_id=?', r.target_id, r.target_id);
        } else if (r.target_type === 'user' && r.target_id !== user.id) {
          const t = userRow(r.target_id); if (t) { const d = J(t.data); d.suspended = true; q.putUser.run(t.id, t.email, t.password_hash, JSON.stringify(d), t.verified); run('DELETE FROM tokens WHERE user_id=?', t.id); }
        } else if (r.target_type === 'community') {
          run('DELETE FROM channels WHERE community_id=?', r.target_id); run('DELETE FROM community_members WHERE community_id=?', r.target_id); run('DELETE FROM communities WHERE id=?', r.target_id);
        }
        logMod(user.id, 'report_action_' + b.action, r.target_type, r.target_id, b.resolution || '');
      }
      run('UPDATE reports2 SET status=?, resolved_by=?, resolution=? WHERE id=?', status, user.id, clean(b.resolution || '', 300), r.id);
      return sendJson(res, 200, { ok: true });
    }
    if (seg[0] === 'logs' && method === 'GET') {
      const logs = all('SELECT * FROM mod_logs ORDER BY created_at DESC LIMIT 200').map(l => { const a = rowUser(userRow(l.actor_id)); return { ...l, actor_name: a ? ensureProfile(a).display_name : 'Système' }; });
      return sendJson(res, 200, { logs });
    }
    if (seg[0] === 'settings' && method === 'GET') {
      const rows = all('SELECT * FROM social_settings'); const out = {}; rows.forEach(r => out[r.key] = r.value);
      return sendJson(res, 200, { settings: { site_name: 'LinkDrop', registration_open: '1', maintenance: '0', ...out } });
    }
    if (seg[0] === 'settings' && method === 'PATCH') {
      const b = await bodyFn();
      for (const [k, v] of Object.entries(b)) if (['site_name', 'registration_open', 'maintenance', 'motd'].includes(k)) run('INSERT OR REPLACE INTO social_settings (key,value) VALUES (?,?)', k, String(v).slice(0, 300));
      logMod(user.id, 'update_settings', 'settings', '', JSON.stringify(b).slice(0, 200));
      return sendJson(res, 200, { ok: true });
    }
    if (seg[0] === 'announcements' && method === 'GET') {
      return sendJson(res, 200, { announcements: all('SELECT * FROM announcements ORDER BY created_at DESC') });
    }
    if (seg[0] === 'announcements' && method === 'POST') {
      const b = await bodyFn(); const text = clean(b.text, 600); if (!text) return sendErr(res, 400, 'Texte requis');
      const id = rid(); run('INSERT INTO announcements (id,author_id,text,created_at,active) VALUES (?,?,?,?,1)', id, user.id, text, now());
      for (const row of all('SELECT id FROM users')) pushNotif(row.id, { type: 'announcement', icon: 'megaphone', href: '/feed', text, actorId: user.id });
      hub.broadcastAll({ type: 'announcement', text, created_at: now() });
      logMod(user.id, 'create_announcement', 'announcement', id, text.slice(0, 120));
      return sendJson(res, 201, { ok: true, id });
    }
    if (seg[0] === 'announcements' && seg[1] && method === 'DELETE') {
      run('DELETE FROM announcements WHERE id=?', seg[1]); return sendJson(res, 200, { ok: true });
    }
    if (seg[0] === 'communities' && method === 'GET') {
      return sendJson(res, 200, { communities: all('SELECT * FROM communities ORDER BY created_at DESC').map(c => communityDto(c, user)) });
    }
    if (seg[0] === 'channels' && method === 'GET') {
      return sendJson(res, 200, { channels: all('SELECT c.*, co.name community_name FROM channels c LEFT JOIN communities co ON co.id=c.community_id ORDER BY co.name, c.position') });
    }
    if (seg[0] === 'bans' && method === 'GET') {
      return sendJson(res, 200, { bans: all('SELECT b.*, c.name community_name FROM community_bans b LEFT JOIN communities c ON c.id=b.community_id') });
    }
    return sendErr(res, 404, 'Route admin inconnue');
  }

  // -------------------------------------------------------------------------
  // Assistant IA — OpenRouter / OpenAI compatible, conversations, streaming
  // -------------------------------------------------------------------------
  const AI_TASKS = new Set(['chat', 'rewrite', 'summarize', 'suggest_post', 'describe', 'community']);
  const AI_TASK_PROMPTS = {
    rewrite: 'Reformule le texte fourni pour qu’il soit plus clair, plus fluide et plus engageant, sans changer son sens.',
    summarize: 'Résume le contenu fourni en points clés concis et utiles.',
    suggest_post: 'Propose une idée de publication engageante pour LinkDrop à partir du sujet fourni.',
    describe: 'Rédige une description courte et attrayante du contenu fourni.',
    community: 'Donne des conseils concrets et actionnables pour animer la communauté décrite.',
  };
  const aiRate = new Map();
  function checkAiRate(userId) {
    const nowMs = Date.now();
    let bucket = aiRate.get(userId);
    if (!bucket) { bucket = []; aiRate.set(userId, bucket); }
    while (bucket.length && bucket[0] < nowMs - 60000) bucket.shift();
    if (bucket.length >= 30) {
      const retry = Math.max(1, Math.ceil((60000 - (nowMs - bucket[0])) / 1000));
      return { ok: false, retry };
    }
    bucket.push(nowMs);
    // Nettoyage léger pour éviter que la Map grossisse indéfiniment.
    if (aiRate.size > 5000) {
      for (const [k, v] of aiRate) {
        if (!v.length || v[v.length - 1] < nowMs - 60000) aiRate.delete(k);
      }
    }
    return { ok: true };
  }
  function aiSendRateLimit(res, retry) {
    res.setHeader('Retry-After', String(retry));
    return sendErr(res, 429, `Trop de requêtes IA. Réessayez dans ${retry} seconde${retry > 1 ? 's' : ''}.`, { code: 'rate_limited', retry_after: retry });
  }
  function sanitizeAiMessages(input, maxItems = 20, maxChars = 6000) {
    if (!Array.isArray(input)) return [];
    const out = [];
    let total = 0;
    for (const m of input.slice(-maxItems)) {
      if (!m || (m.role !== 'user' && m.role !== 'assistant')) continue;
      const content = clean(m.content, maxChars);
      if (!content) continue;
      if (total + content.length > 24000) break;
      total += content.length;
      out.push({ role: m.role, content });
    }
    return out;
  }
  function aiConvOwned(id, userId) {
    return one('SELECT * FROM ai_conversations WHERE id=? AND user_id=?', String(id || ''), userId);
  }
  function aiConvDto(row) {
    if (!row) return null;
    const count = one('SELECT COUNT(*) c FROM ai_messages WHERE conversation_id=?', row.id)?.c || 0;
    return {
      id: row.id, title: row.title || 'Nouvelle conversation',
      provider: row.provider || '', model: row.model || '',
      created_at: row.created_at, updated_at: row.updated_at,
      message_count: count,
    };
  }
  function aiMsgDto(row) {
    return {
      id: row.id, conversation_id: row.conversation_id, role: row.role,
      content: row.content || '', provider: row.provider || '', model: row.model || '',
      is_error: !!row.is_error, created_at: row.created_at,
    };
  }
  function aiChatMessages(convId, limit = 40) {
    return all('SELECT * FROM ai_messages WHERE conversation_id=? ORDER BY created_at ASC, rowid ASC', convId)
      .slice(-limit)
      .map(r => ({ role: r.role === 'assistant' ? 'assistant' : 'user', content: r.content }));
  }
  function aiSystemPrompt(user) {
    const name = clean(user?.display_name || user?.full_name || '', 40);
    return ai.SYSTEM_PROMPT + (name ? `\nL'utilisateur s'appelle ${name}.` : '');
  }
  function aiTitleFrom(text) {
    const t = clean(String(text || '').replace(/\s+/g, ' '), 64);
    return t || 'Nouvelle conversation';
  }
  function aiToError(e) {
    if (e && e.name === 'AiError') return { status: e.status || 502, message: e.message, code: e.code, retry: e.retryAfter };
    return { status: 502, message: 'Erreur du service IA.', code: 'ai_error', retry: null };
  }

  async function aiHandleConversationCollection(req, res, user, seg, bodyFn) {
    const method = req.method;
    if (seg.length === 1 && method === 'GET') {
      const rows = all(`SELECT c.*, (SELECT COUNT(*) FROM ai_messages m WHERE m.conversation_id=c.id) message_count
        FROM ai_conversations c WHERE c.user_id=? ORDER BY c.updated_at DESC LIMIT 100`, user.id);
      return sendJson(res, 200, { conversations: rows.map(r => ({ ...aiConvDto(r), message_count: r.message_count })) });
    }
    if (seg.length === 1 && method === 'POST') {
      const b = await bodyFn();
      const title = clean(b.title || 'Nouvelle conversation', 80) || 'Nouvelle conversation';
      const id = rid();
      run('INSERT INTO ai_conversations (id,user_id,title,provider,model,created_at,updated_at) VALUES (?,?,?,?,?,?,?)',
        id, user.id, title, '', '', now(), now());
      return sendJson(res, 201, { conversation: aiConvDto(one('SELECT * FROM ai_conversations WHERE id=?', id)) });
    }
    const id = seg[1];
    const conv = id ? aiConvOwned(id, user.id) : null;
    if (!conv) return sendErr(res, 404, 'Conversation introuvable');
    if (seg.length === 2 && method === 'GET') {
      const msgs = all('SELECT * FROM ai_messages WHERE conversation_id=? ORDER BY created_at ASC, rowid ASC', conv.id).map(aiMsgDto);
      return sendJson(res, 200, { conversation: aiConvDto(conv), messages: msgs });
    }
    if (seg.length === 2 && method === 'PATCH') {
      const b = await bodyFn();
      const title = clean(b.title, 80);
      if (!title) return sendErr(res, 400, 'Titre requis');
      run('UPDATE ai_conversations SET title=?, updated_at=? WHERE id=? AND user_id=?', title, now(), conv.id, user.id);
      return sendJson(res, 200, { conversation: aiConvDto(one('SELECT * FROM ai_conversations WHERE id=?', conv.id)) });
    }
    if (seg.length === 2 && method === 'DELETE') {
      run('DELETE FROM ai_messages WHERE conversation_id=? AND user_id=?', conv.id, user.id);
      run('DELETE FROM ai_conversations WHERE id=? AND user_id=?', conv.id, user.id);
      return sendJson(res, 200, { ok: true, deleted: conv.id });
    }
    return sendErr(res, 404, 'Route IA inconnue');
  }

  async function aiHandleLegacy(req, res, user, bodyFn) {
    const b = await bodyFn();
    const task = AI_TASKS.has(b.task) ? b.task : 'chat';
    const text = clean(b.text || '', 4000);
    const messages = sanitizeAiMessages(b.messages, 14, 2000);
    const rl = checkAiRate(user.id);
    if (!rl.ok) return aiSendRateLimit(res, rl.retry);
    const cfg = ai.getConfig();
    let response = '';
    let provider = 'local';
    let aiProvider = 'local';
    let model = null;
    if (cfg.configured) {
      try {
        const sys = aiSystemPrompt(user) + (AI_TASK_PROMPTS[task] ? '\n\nTâche demandée : ' + AI_TASK_PROMPTS[task] : '');
        const msgs = messages.length && task === 'chat'
          ? [{ role: 'system', content: sys }, ...messages]
          : [{ role: 'system', content: sys }, { role: 'user', content: text || (messages.filter(m => m.role === 'user').slice(-1)[0]?.content || '') }];
        if (!text && !messages.length) return sendErr(res, 400, 'Message requis');
        const r = await ai.complete(msgs, { temperature: 0.7, maxTokens: task === 'chat' ? 1400 : 900 });
        response = r.content;
        provider = 'api';
        aiProvider = r.provider;
        model = r.model;
      } catch (e) {
        const err = aiToError(e);
        if (err.retry) res.setHeader('Retry-After', String(err.retry));
        return sendErr(res, err.status, err.message, { code: err.code, retry_after: err.retry || undefined });
      }
    } else {
      if (task === 'chat') {
        return sendErr(res, 503, "Le service IA n'est pas configuré. Ajoutez OPENROUTER_API_KEY dans les variables d'environnement du serveur.", { code: 'not_configured' });
      }
      response = ai.localTaskReply(task, text, messages);
    }
    run('INSERT INTO ai_history (id,user_id,task,prompt,response,created_at) VALUES (?,?,?,?,?,?)',
      rid(), user.id, task, (text || messages.slice(-1)[0]?.content || '').slice(0, 500), response, now());
    return sendJson(res, 200, { reply: response, provider, ai_provider: aiProvider, model });
  }

  async function aiHandleChat(req, res, user, bodyFn) {
    const b = await bodyFn();
    const temporary = !!b.temporary;
    const regenerate = !!b.regenerate;
    const wantsStream = b.stream !== false && (b.stream === true || String(req.headers.accept || '').includes('text/event-stream'));
    const earlyMessage = clean(b.message ?? b.text ?? '', 8000);
    if (!earlyMessage && !regenerate) return sendErr(res, 400, 'Message requis');
    const rl = checkAiRate(user.id);
    if (!rl.ok) return aiSendRateLimit(res, rl.retry);
    const cfg = ai.getConfig();
    if (!cfg.configured) {
      return sendErr(res, 503, "Le service IA n'est pas configuré. Ajoutez OPENROUTER_API_KEY dans les variables d'environnement du serveur.", { code: 'not_configured' });
    }
    let conv = null;
    if (b.conversation_id) {
      conv = aiConvOwned(b.conversation_id, user.id);
      if (!conv) return sendErr(res, 404, 'Conversation introuvable');
    }
    if (regenerate && !conv) return sendErr(res, 400, 'Conversation requise pour régénérer');
    if (!temporary && !conv) {
      // La conversation est créée au premier message.
      const id = rid();
      run('INSERT INTO ai_conversations (id,user_id,title,provider,model,created_at,updated_at) VALUES (?,?,?,?,?,?,?)',
        id, user.id, 'Nouvelle conversation', '', '', now(), now());
      conv = one('SELECT * FROM ai_conversations WHERE id=?', id);
    }
    let message = earlyMessage;
    let history = [];
    let priorRows = [];
    if (temporary) {
      history = sanitizeAiMessages(b.messages, 20, 6000);
      if (!regenerate) {
        if (!message) return sendErr(res, 400, 'Message requis');
        history.push({ role: 'user', content: message });
      } else if (!history.length || history[history.length - 1].role !== 'user') {
        return sendErr(res, 400, 'Aucun message à régénérer');
      }
    } else {
      const rows = all('SELECT * FROM ai_messages WHERE conversation_id=? ORDER BY created_at ASC, rowid ASC', conv.id);
      if (regenerate) {
        let lastUser = null;
        for (let i = rows.length - 1; i >= 0; i--) {
          if (rows[i].role === 'user') { lastUser = rows[i]; break; }
        }
        if (!lastUser) return sendErr(res, 400, 'Aucun message utilisateur à régénérer');
        message = lastUser.content || '';
        // Supprime la (les) réponse(s) assistant postérieure(s) au dernier message utilisateur.
        const idx = rows.findIndex(r => r.id === lastUser.id);
        for (const r of rows.slice(idx + 1)) {
          if (r.role === 'assistant') run('DELETE FROM ai_messages WHERE id=? AND user_id=?', r.id, user.id);
        }
        priorRows = rows.slice(0, idx + 1);
      } else {
        if (!message) return sendErr(res, 400, 'Message requis');
        const isFirst = !rows.some(r => r.role === 'user');
        run('INSERT INTO ai_messages (id,conversation_id,user_id,role,content,provider,model,is_error,created_at) VALUES (?,?,?,?,?,?,?,?,?)',
          rid(), conv.id, user.id, 'user', message, '', '', 0, now());
        if (isFirst || conv.title === 'Nouvelle conversation') {
          run('UPDATE ai_conversations SET title=?, updated_at=? WHERE id=?', aiTitleFrom(message), now(), conv.id);
        } else {
          run('UPDATE ai_conversations SET updated_at=? WHERE id=?', now(), conv.id);
        }
        priorRows = rows.concat([one('SELECT * FROM ai_messages WHERE conversation_id=? AND user_id=? AND role=? ORDER BY rowid DESC LIMIT 1', conv.id, user.id, 'user')]);
      }
      history = priorRows.slice(-40).map(r => ({ role: r.role === 'assistant' ? 'assistant' : 'user', content: r.content }));
    }

    const providerMessages = [{ role: 'system', content: aiSystemPrompt(user) }, ...history].slice(-42);
    const saveAssistant = (content, isError = 0, model = cfg.model) => {
      if (temporary || !conv) return null;
      const id = rid();
      const t = now();
      run('INSERT INTO ai_messages (id,conversation_id,user_id,role,content,provider,model,is_error,created_at) VALUES (?,?,?,?,?,?,?,?,?)',
        id, conv.id, user.id, 'assistant', content, cfg.provider, model || cfg.model || '', isError ? 1 : 0, t);
      run('UPDATE ai_conversations SET provider=?, model=?, updated_at=? WHERE id=?', cfg.provider, model || cfg.model || '', t, conv.id);
      return aiMsgDto(one('SELECT * FROM ai_messages WHERE id=?', id));
    };

    if (!wantsStream) {
      try {
        const r = await ai.complete(providerMessages, { temperature: 0.7, maxTokens: 2048 });
        const saved = saveAssistant(r.content, 0, r.model);
        return sendJson(res, 200, {
          ok: true, reply: r.content, conversation_id: conv?.id || null,
          message: saved, provider: cfg.provider, model: r.model, usage: r.usage || null,
        });
      } catch (e) {
        const err = aiToError(e);
        if (err.retry) res.setHeader('Retry-After', String(err.retry));
        return sendErr(res, err.status, err.message, { code: err.code, retry_after: err.retry || undefined });
      }
    }

    // --- Streaming SSE -----------------------------------------------------
    res.writeHead(200, {
      'content-type': 'text/event-stream; charset=utf-8',
      'cache-control': 'no-cache, no-transform',
      'connection': 'keep-alive',
      'x-accel-buffering': 'no',
    });
    if (typeof res.flushHeaders === 'function') res.flushHeaders();
    const sse = (event, data) => {
      if (res.writableEnded) return;
      try { res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`); } catch { /* client parti */ }
    };
    const ac = new AbortController();
    let clientClosed = false;
    const onClose = () => { if (!res.writableEnded) { clientClosed = true; ac.abort(); } };
    res.on('close', onClose);
    const ping = setInterval(() => { if (!res.writableEnded) { try { res.write(': ping\n\n'); } catch { /* ignore */ } } }, 15000);
    sse('meta', { conversation_id: conv?.id || null, provider: cfg.provider, model: cfg.model });
    let full = '';
    let finalModel = cfg.model;
    let usage = null;
    try {
      for await (const ev of ai.streamChat(providerMessages, { signal: ac.signal, temperature: 0.7, maxTokens: 2048 })) {
        if (clientClosed) break;
        if (ev.type === 'delta') {
          full += ev.text;
          sse('delta', { text: ev.text });
        } else if (ev.type === 'done') {
          finalModel = ev.model || finalModel;
          usage = ev.usage || null;
        }
      }
      let saved = null;
      if (full.trim()) saved = saveAssistant(full, clientClosed ? 1 : 0, finalModel);
      if (!clientClosed) {
        sse('done', {
          ok: true, conversation_id: conv?.id || null, message: saved,
          provider: cfg.provider, model: finalModel, usage,
        });
      }
    } catch (e) {
      const err = aiToError(e);
      let saved = null;
      if (full.trim()) saved = saveAssistant(full, 1, finalModel);
      if (!clientClosed && err.code !== 'aborted') {
        sse('error', { message: err.message, code: err.code, retry_after: err.retry || null, conversation_id: conv?.id || null, message_saved: saved });
      }
    } finally {
      clearInterval(ping);
      res.removeListener('close', onClose);
      if (!res.writableEnded) { try { res.end(); } catch { /* ignore */ } }
    }
  }

  async function handleAi(req, res, user, tail, params, bodyFn) {
    const seg = String(tail || '').split('/').filter(Boolean);
    const method = req.method;
    if (seg[0] === 'status' && seg.length === 1 && method === 'GET') {
      return sendJson(res, 200, { ...ai.publicInfo(), conversations: one('SELECT COUNT(*) c FROM ai_conversations WHERE user_id=?', user.id).c });
    }
    if (seg[0] === 'conversations') {
      return await aiHandleConversationCollection(req, res, user, seg, bodyFn);
    }
    if ((seg.length === 0 || (seg.length === 1 && seg[0] === 'chat')) && method === 'POST') {
      if (seg.length === 0) return await aiHandleLegacy(req, res, user, bodyFn);
      return await aiHandleChat(req, res, user, bodyFn);
    }
    return sendErr(res, 404, 'Route IA inconnue');
  }

  // -------------------------------------------------------------------------
  // Routeur API /api/social/*
  // -------------------------------------------------------------------------
  // Utilisateur « invité » : inséré en base si absent, pour les appels sans identité.
  function getGuestUser() {
    let row = one('SELECT * FROM users WHERE id=?', 'guest');
    if (!row) {
      run("INSERT INTO users (id,email,password_hash,data,verified) VALUES (?,?,?,?,1)", 'guest', 'guest@linkdrop.invalid', '', JSON.stringify({ role: 'user', display_name: 'Invité', full_name: 'Invité' }));
      row = one('SELECT * FROM users WHERE id=?', 'guest');
    }
    const data = JSON.parse(row.data);
    return { id: row.id, email: row.email, ...data };
  }

  async function handle(req, res, p, params) {
    const rest = p.replace(/^\/api\/social\/?/, '');
    const seg = rest.split('/').filter(Boolean);
    const method = req.method;
    if (seg[0] === 'status' && method === 'GET') {
      return sendJson(res, 200, { ok: true, online: hub.onlineIds().length, users: one('SELECT COUNT(*) c FROM users').c, communities: one('SELECT COUNT(*) c FROM communities').c, posts: one("SELECT COUNT(*) c FROM posts WHERE status='published'").c, messages: one('SELECT COUNT(*) c FROM messages WHERE deleted=0').c, time: now(), version: '2.0' });
    }
    const user = authUser(req) || getGuestUser();
    if (user.suspended) return sendErr(res, 403, 'Compte suspendu');
    if (setting('maintenance', '0') === '1' && user.role !== 'admin') return sendErr(res, 503, 'Maintenance en cours — revenez dans quelques instants');
    ensureProfile(user);
    ensureDefaultCommunity();
    if (!activeBan(DEFAULT_COMM, user.id)) ensureMember(DEFAULT_COMM, user.id);
    const bodyFn = () => readJson(req, 600 * 1024 * 1024).catch(() => ({}));
    const tail = seg.slice(1).join('/');

    if (seg[0] === 'bootstrap' && method === 'GET') {
      ensureDefaultCommunity();
      if (!activeBan(DEFAULT_COMM, user.id)) ensureMember(DEFAULT_COMM, user.id);
      const commRows = all('SELECT * FROM communities ORDER BY created_at DESC').filter(c => c.visibility === 'public' || cmember(c.id, user.id) || isGlobalAdmin(user));
      const communities = commRows.map(c => { const dto = communityDto(c, user); dto.channels = all('SELECT * FROM channels WHERE community_id=? ORDER BY position, created_at', c.id).filter(ch => canViewChannel(user, ch)).map(ch => channelDto(ch, user)); return dto; });
      const dmLists = dmThreadList(user);
      const notifs = notificationList(user.id);
      return sendJson(res, 200, {
        me: profileDto(rowUser(userRow(user.id)), { self: true, viewer: user }),
        communities, threads: dmLists.threads, dm_requests: dmLists.requests, online: hub.onlineIds(),
        motd: setting('motd', ''),
        unread_notifications: notifs.filter(n => !n.read).length,
        notifications: notifs.slice(0, 20),
        announcements: all('SELECT * FROM announcements WHERE active=1 ORDER BY created_at DESC LIMIT 5'),
        events: all('SELECT * FROM events ORDER BY starts_at ASC LIMIT 80').filter(e => canViewEvent(e, user)).map(e => eventDto(e, user)),
        trending: trendingData(),
        leaderboard: leaderboard('all').slice(0, 10),
      });
    }
    if (seg[0] === 'me') {
      if (seg.length === 1 && method === 'GET') return sendJson(res, 200, { user: profileDto(rowUser(userRow(user.id)), { self: true, viewer: user }) });
      if (seg.length === 1 && method === 'PATCH') return await handleUsers(req, res, user, 'me', params, bodyFn);
      return await handleMeExtra(req, res, user, tail, params, bodyFn);
    }
    if (seg[0] === 'users') return await handleUsers(req, res, user, tail, params, bodyFn);
    if (seg[0] === 'communities') return await handleCommunities(req, res, user, tail, params, bodyFn);
    if (seg[0] === 'channels') return await handleChannels(req, res, user, tail, params, bodyFn);
    if (seg[0] === 'messages') return await handleMessages(req, res, user, tail, bodyFn);
    if (seg[0] === 'dm') return await handleDm(req, res, user, tail, params, bodyFn);
    if (seg[0] === 'posts') return await handlePosts(req, res, user, tail, params, bodyFn);
    if (seg[0] === 'collections') return await handleCollections(req, res, user, tail, params, bodyFn);
    if (seg[0] === 'comments') return await handleComments(req, res, user, tail, bodyFn);
    if (seg[0] === 'notifications') return await handleNotifications(req, res, user, tail, bodyFn);
    if (seg[0] === 'leaderboard' && method === 'GET') return sendJson(res, 200, { period: params.period === 'week' ? 'week' : 'all', leaderboard: leaderboard(params.period === 'week' ? 'week' : 'all') });
    if (seg[0] === 'search' && method === 'GET') return await handleSearch(req, res, user, params);
    if (seg[0] === 'trending' && method === 'GET') return sendJson(res, 200, { trending: trendingData() });
    if (seg[0] === 'suggestions' && method === 'GET') {
      const following = new Set(all('SELECT following_id id FROM follows2 WHERE follower_id=?', user.id).map(r => r.id));
      const blocks = blockedIds(user.id);
      const list = all('SELECT id,data FROM users').map(r => rowUser({ id: r.id, data: r.data })).filter(u => u.id !== user.id && !following.has(u.id) && !blocks.has(u.id))
        .map(u => { const d = profileDto(u, { viewer: user }); d.following = false; d.reason = 'Suggéré pour vous'; return d; })
        .sort((a, b) => (b.counts.followers * 2 + b.xp / 100 + b.counts.posts) - (a.counts.followers * 2 + a.xp / 100 + a.counts.posts)).slice(0, 8);
      return sendJson(res, 200, { users: list });
    }
    if (seg[0] === 'announcements' && method === 'GET') return sendJson(res, 200, { announcements: all('SELECT * FROM announcements WHERE active=1 ORDER BY created_at DESC LIMIT 20') });
    if (seg[0] === 'events') {
      if (method === 'GET' && !seg[1]) {
        const cid = params.community_id;
        let rows = all('SELECT e.*, c.name community_name FROM events e LEFT JOIN communities c ON c.id=e.community_id ORDER BY e.starts_at ASC');
        rows = rows.filter(e => canViewEvent(e, user));
        if (cid) rows = rows.filter(e => e.community_id === cid);
        if (params.from) rows = rows.filter(e => String(e.ends_at || e.starts_at) >= params.from);
        if (params.to) rows = rows.filter(e => String(e.starts_at) <= params.to);
        if (params.mine === '1') rows = rows.filter(e => { const rs = one('SELECT status FROM event_rsvps WHERE event_id=? AND user_id=?', e.id, user.id); return e.created_by === user.id || (rs && rs.status !== 'none'); });
        return sendJson(res, 200, { events: rows.map(e => eventDto(e, user)) });
      }
      const evId = seg[1];
      if (evId && seg[2] === 'rsvp' && method === 'POST') {
        const ev = one('SELECT * FROM events WHERE id=?', evId); if (!ev || !canViewEvent(ev, user)) return sendErr(res, 404, 'Événement introuvable');
        const b = await bodyFn(); const status = ['going', 'interested', 'none'].includes(b.status) ? b.status : 'none';
        if (status === 'none') run('DELETE FROM event_rsvps WHERE event_id=? AND user_id=?', evId, user.id);
        else {
          const ex = one('SELECT status FROM event_rsvps WHERE event_id=? AND user_id=?', evId, user.id);
          run('INSERT OR REPLACE INTO event_rsvps (event_id,user_id,status,created_at) VALUES (?,?,?,?)', evId, user.id, status, now());
          if ((!ex || ex.status !== status) && ev.created_by !== user.id) pushNotif(ev.created_by, { type: 'event', icon: 'clock', href: '/calendar?event=' + evId, text: `${user.display_name || 'Un membre'} participe à « ${ev.title} »`, actorId: user.id });
        }
        return sendJson(res, 200, { event: eventDto(one('SELECT * FROM events WHERE id=?', evId), user) });
      }
      if (evId && !seg[2] && method === 'GET') {
        const ev = one('SELECT * FROM events WHERE id=?', evId); if (!ev || !canViewEvent(ev, user)) return sendErr(res, 404, 'Événement introuvable');
        return sendJson(res, 200, { event: eventDto(ev, user), attendees: eventAttendees(evId) });
      }
      if (evId && !seg[2] && method === 'PATCH') {
        const ev = one('SELECT * FROM events WHERE id=?', evId); if (!ev) return sendErr(res, 404, 'Événement introuvable');
        if (ev.created_by !== user.id && !staffOf(user, ev.community_id)) return sendErr(res, 403, 'Permission refusée');
        const b = await bodyFn();
        const title = b.title !== undefined ? clean(b.title, 120) : ev.title;
        if (!title) return sendErr(res, 400, 'Titre requis');
        const starts = b.starts_at !== undefined ? String(b.starts_at) : ev.starts_at;
        const ends = b.ends_at !== undefined ? (b.ends_at ? String(b.ends_at) : null) : ev.ends_at;
        if (!starts || isNaN(new Date(starts))) return sendErr(res, 400, 'Date de début invalide');
        if (ends && (isNaN(new Date(ends)) || new Date(ends) < new Date(starts))) return sendErr(res, 400, 'La date de fin doit être après le début');
        const location = b.location !== undefined ? clean(b.location, 160) : (ev.location || '');
        const desc = b.description !== undefined ? clean(b.description, 1000) : ev.description;
        run('UPDATE events SET title=?, description=?, starts_at=?, ends_at=?, location=? WHERE id=?', title, desc, starts, ends, location, evId);
        return sendJson(res, 200, { event: eventDto(one('SELECT * FROM events WHERE id=?', evId), user) });
      }
      if (evId && !seg[2] && method === 'DELETE') {
        const ev = one('SELECT * FROM events WHERE id=?', evId); if (!ev) return sendErr(res, 404, 'Événement introuvable');
        if (ev.created_by !== user.id && !staffOf(user, ev.community_id)) return sendErr(res, 403, 'Permission refusée');
        run('DELETE FROM event_rsvps WHERE event_id=?', evId); run('DELETE FROM events WHERE id=?', evId);
        return sendJson(res, 200, { ok: true });
      }
      if (method === 'POST') {
        const b = await bodyFn(); const title = clean(b.title, 120); const starts = b.starts_at || '';
        if (!title || !starts || isNaN(new Date(starts))) return sendErr(res, 400, 'Titre et date requis');
        const ends = b.ends_at ? String(b.ends_at) : null;
        if (ends && (isNaN(new Date(ends)) || new Date(ends) < new Date(starts))) return sendErr(res, 400, 'La date de fin doit être après le début');
        const cid = clean(b.community_id, 60) || DEFAULT_COMM;
        if (!one('SELECT 1 x FROM communities WHERE id=?', cid)) return sendErr(res, 404, 'Communauté introuvable');
        if (!cmember(cid, user.id) && !isGlobalAdmin(user)) return sendErr(res, 403, 'Rejoignez la communauté pour créer un événement');
        const id = rid();
        run('INSERT INTO events (id,community_id,title,description,starts_at,ends_at,location,created_by,created_at) VALUES (?,?,?,?,?,?,?,?,?)', id, cid, title, clean(b.description, 1000), starts, ends, clean(b.location, 160), user.id, now());
        return sendJson(res, 201, { event: eventDto(one('SELECT * FROM events WHERE id=?', id), user) });
      }
      return sendErr(res, 400, 'Requête événement invalide');
    }
    if (seg[0] === 'reports' && method === 'POST') {
      const b = await bodyFn(); const type = ['post', 'message', 'comment', 'user', 'community'].includes(b.target_type) ? b.target_type : null;
      if (!type || !b.target_id || !clean(b.reason, 120)) return sendErr(res, 400, 'Signalement incomplet');
      const ex = one("SELECT id FROM reports2 WHERE reporter_id=? AND target_type=? AND target_id=? AND status='open'", user.id, type, b.target_id);
      if (ex) return sendJson(res, 200, { ok: true, id: ex.id, duplicate: true });
      const id = rid(); run('INSERT INTO reports2 (id,reporter_id,target_type,target_id,reason,details,status,created_at) VALUES (?,?,?,?,?,?,?,?)',
        id, user.id, type, clean(b.target_id, 80), clean(b.reason, 120), clean(b.details, 500), 'open', now());
      ctx.entPut('Report', { id, target_type: type, target_id: String(b.target_id), target_label: clean(b.reason, 120), reason: clean(b.reason, 120), details: clean(b.details, 500), status: 'open', created_by_id: user.id, owner_id: user.id });
      for (const row of all('SELECT id,data FROM users')) { const u = J(row.data); if (u.role === 'admin') pushNotif(row.id, { type: 'report', icon: 'flag', href: '/admin', text: `Nouveau signalement (${type}) : ${clean(b.reason, 80)}`, actorId: user.id }); }
      return sendJson(res, 201, { ok: true, id });
    }
    if (seg[0] === 'invites' && seg[1]) {
      const inv = one('SELECT * FROM community_invites WHERE code=?', seg[1]);
      if (!inv) return sendErr(res, 404, 'Invitation introuvable');
      if (new Date(inv.expires_at) < new Date() || (inv.max_uses > 0 && inv.uses >= inv.max_uses)) return sendErr(res, 410, 'Invitation expirée');
      if (method === 'GET') return sendJson(res, 200, { invite: { code: inv.code, community: communityDto(one('SELECT * FROM communities WHERE id=?', inv.community_id), user) } });
      if (method === 'POST') {
        if (activeBan(inv.community_id, user.id)) return sendErr(res, 403, 'Vous êtes banni de cette communauté');
        run('INSERT OR IGNORE INTO community_members (community_id,user_id,role,joined_at) VALUES (?,?,?,?)', inv.community_id, user.id, 'member', now());
        run('UPDATE community_invites SET uses=uses+1 WHERE code=?', inv.code);
        return sendJson(res, 200, { ok: true, community: communityDto(one('SELECT * FROM communities WHERE id=?', inv.community_id), user) });
      }
    }
    if (seg[0] === 'ai') return await handleAi(req, res, user, tail, params, bodyFn);
    if (seg[0] === 'admin') return await handleAdmin(req, res, user, tail, params, bodyFn);
    if (seg[0] === 'help' && method === 'GET') {
      return sendJson(res, 200, { topics: [
        { q: 'Comment envoyer un fichier ?', a: 'Depuis le dashboard, cliquez sur Créer un transfert, ajoutez vos fichiers puis partagez le lien /t/…' },
        { q: 'Comment discuter en temps réel ?', a: 'Ouvrez Chat, choisissez un salon ou une communauté et écrivez : les messages arrivent instantanément.' },
        { q: 'Comment créer une communauté ?', a: 'Dans Chat, cliquez sur le bouton + de la barre des communautés, donnez un nom et une visibilité.' },
        { q: 'Comment modifier mon mot de passe ?', a: 'Dans Paramètres → Compte et sécurité, renseignez votre mot de passe actuel puis le nouveau (8 caractères minimum). La réinitialisation par e-mail est désactivée.' },
        { q: 'Comment fonctionnent les questions / réponses ?', a: 'Publiez une question depuis le fil (bouton Question), puis choisissez la meilleure réponse avec « Accepter la réponse » dans les commentaires.' },
        { q: 'Qu’est-ce qu’une demande de message ?', a: 'Si vous ne suivez pas encore l’expéditeur, son premier message arrive dans Demandes dans le chat. Acceptez, refusez ou bloquez-la. Vous pouvez aussi autoriser tous les messages dans Paramètres → Confidentialité.' },
        { q: 'Comment bloquer un membre ?', a: 'Sur son profil public (/u/…), utilisez Bloquer ou Sourdine.' },
      ] });
    }
    // --- journal de l'agent (lecture publique, écriture par jeton serveur) ---
    if (seg[0] === 'activity' && seg.length === 1 && method === 'GET') {
      const limit = Math.max(1, Math.min(500, Number(params.limit) || 100));
      // ?tool=git et ?status=warn ; filtre appliqué en JS sur les dernières lignes.
      const rawTool = params.tool || params.by || '';
      const rawStatus = params.status || '';

      const tool = String(rawTool).trim().replace(/[%_\\]/g, '').slice(0, 80);
      const status = String(rawStatus).trim().replace(/[%_\\]/g, '').slice(0, 20);
      const allRows = all('SELECT * FROM agent_activity ORDER BY rowid DESC LIMIT ?', limit);
      const rows = allRows.filter(r => {
        const rt = String(r.tool || '');
        const rs = String(r.status || '');
        const matchTool = !tool || rt === tool || rt.toLowerCase().indexOf(tool.toLowerCase()) !== -1;
        const matchStatus = !status || rs === status;
        return matchTool && matchStatus;
      });
      return sendJson(res, 200, { ok: true, activity: rows.map(r => ({ id: r.id, ts: r.ts, tool: r.tool, summary: r.summary, status: r.status, meta: safeJson(r.meta) })) });
    }
    if (seg[0] === 'activity' && seg.length === 1 && method === 'POST') {
      const expected = process.env.ACTIVITY_TOKEN || '';
      const token = String(req.headers['x-agent-token'] || '');
      if (!expected || !safeEqual(token, expected)) return sendErr(res, 401, 'Jeton agent requis');
      const b = await bodyFn();
      const tool = String(b.tool || '').trim().slice(0, 80);
      const summary = String(b.summary || '').trim().slice(0, 500);
      if (!tool || !summary) return sendErr(res, 400, 'tool et summary sont requis');
      const status = ['ok', 'error', 'warn'].includes(String(b.status)) ? String(b.status) : 'ok';
      const id = rid();
      run('INSERT INTO agent_activity (id, ts, tool, summary, status, meta) VALUES (?,?,?,?,?,?)', id, now(), tool, summary, status, b.meta ? JSON.stringify(b.meta).slice(0, 2000) : null);
      return sendJson(res, 200, { ok: true, id });
    }
    if (seg[0] === 'activity' && seg[1] === 'stream' && method === 'GET') {
      res.writeHead(200, {
        'content-type': 'text/event-stream; charset=utf-8',
        'cache-control': 'no-cache, no-transform',
        connection: 'keep-alive',
        'access-control-allow-origin': '*',
      });
      let last = Number(params.since || 0) || 0;
      const tool = clean(params.tool || '', 80);
      const status = clean(params.status || '', 20);
      const where = [];
      if (tool) where.push("tool LIKE '%' || ? || '%'");
      if (status) where.push('status = ?');
      const whereSql = where.length ? ' AND ' + where.join(' AND ') : '';
      const whereArgs = (tool ? [tool] : []).concat(status ? [status] : []);
      const payload = r => ({ id: r.id, ts: r.ts, tool: r.tool, summary: r.summary, status: r.status, meta: safeJson(r.meta) });
      const write = (event, data) => { try { res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`); } catch { /* ignore */ } };
      const baseWhere = where.length ? ' WHERE ' + where.join(' AND ') : '';
      write('snapshot', { activity: all('SELECT * FROM agent_activity' + baseWhere + ' ORDER BY rowid DESC LIMIT 50', ...whereArgs).reverse().map(payload) });
      const timer = setInterval(() => {
        if (res.destroyed || res.writableEnded) { clearInterval(timer); return; }
        try {
          const rows = all('SELECT * FROM agent_activity WHERE rowid > ?' + whereSql + ' ORDER BY rowid ASC', last, ...whereArgs);
          for (const r of rows) { last = Number(r.rowid); write('activity', payload(r)); }
          res.write(': ping\n\n');
        } catch (e) { clearInterval(timer); try { res.end(); } catch { /* ignore */ } }
      }, 1000);
      req.on('close', () => clearInterval(timer));
      res.on('error', () => clearInterval(timer));
      return;
    }
    return sendErr(res, 404, 'Route sociale inconnue');
  }

  return { handle, attachWs(ws, user) { hub.attach(ws, user); }, trackSession, dropSessionByToken, hub, ensureProfile, profileDto, ensureDefaultCommunity, setting };
}

module.exports = { createSocial };
