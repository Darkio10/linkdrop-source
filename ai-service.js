/* ============================================================
   LinkDrop — passerelle IA côté serveur
   - OpenRouter (prioritaire) : OPENROUTER_API_KEY
   - API compatible OpenAI (secours) : AI_API_KEY / OPENAI_API_KEY
   - Aucune clé n'est jamais renvoyée au navigateur ni journalisée.
   - Supporte les réponses complètes et le streaming SSE.
   ============================================================ */
'use strict';

const DEFAULT_OPENROUTER_BASE = 'https://openrouter.ai/api/v1';
const DEFAULT_OPENROUTER_MODEL = 'deepseek/deepseek-v4.1-flash-1214';
const DEFAULT_OPENAI_BASE = 'https://api.openai.com/v1';
const DEFAULT_OPENAI_MODEL = 'gpt-4o-mini';
const DEFAULT_REFERER = 'https://linkdrop-fr.onrender.com';

const SYSTEM_PROMPT = `Tu es l'assistant IA de LinkDrop, une plateforme sociale et de partage de fichiers.
Réponds en français, de façon claire, précise et utile. Utilise le Markdown quand c'est pertinent : titres courts, listes, tableaux simples et blocs de code annotés avec leur langage. Ne fabrique jamais de données privées sur un compte ou sur la plateforme. Si tu ne sais pas, dis-le simplement.`;

class AiError extends Error {
  constructor(message, status = 502, code = 'ai_error', retryAfter = null) {
    super(message);
    this.name = 'AiError';
    this.status = status;
    this.code = code;
    this.retryAfter = retryAfter;
  }
}

function getConfig(env = process.env) {
  const orKey = String(env.OPENROUTER_API_KEY || '').trim();
  const aiBase = String(env.AI_API_BASE || '').trim().replace(/\/+$/, '');
  const aiKey = String(env.AI_API_KEY || '').trim();
  const openaiKey = String(env.OPENAI_API_KEY || '').trim();
  const referer = String(env.APP_URL || env.PUBLIC_URL || DEFAULT_REFERER).trim();

  if (orKey) {
    return {
      configured: true, provider: 'openrouter', isOpenRouter: true, key: orKey,
      base: String(env.OPENROUTER_API_BASE || aiBase || DEFAULT_OPENROUTER_BASE).trim().replace(/\/+$/, ''),
      model: String(env.OPENROUTER_MODEL || env.AI_MODEL || DEFAULT_OPENROUTER_MODEL).trim(),
      referer,
    };
  }
  // Compatibilité : AI_API_KEY pointant explicitement vers OpenRouter.
  if (aiKey && /(^|\.)openrouter\.ai/i.test(aiBase)) {
    return {
      configured: true, provider: 'openrouter', isOpenRouter: true, key: aiKey,
      base: aiBase || DEFAULT_OPENROUTER_BASE,
      model: String(env.OPENROUTER_MODEL || env.AI_MODEL || DEFAULT_OPENROUTER_MODEL).trim(),
      referer,
    };
  }
  const key = aiKey || openaiKey;
  if (key) {
    const base = aiBase || DEFAULT_OPENAI_BASE;
    const isOR = /(^|\.)openrouter\.ai/i.test(base);
    return {
      configured: true, provider: isOR ? 'openrouter' : 'openai', isOpenRouter: isOR, key,
      base: base.replace(/\/+$/, ''),
      model: String(env.AI_MODEL || (isOR ? DEFAULT_OPENROUTER_MODEL : DEFAULT_OPENAI_MODEL)).trim(),
      referer,
    };
  }
  return {
    configured: false, provider: 'none', isOpenRouter: false, key: '', base: '', model: '',
    referer,
  };
}

/** Informations publiques (jamais de clé ni d'URL interne). */
function publicInfo(env = process.env) {
  const c = getConfig(env);
  return {
    configured: c.configured,
    provider: c.provider,
    model: c.model,
    streaming: true,
    label: c.provider === 'openrouter' ? 'OpenRouter' : c.provider === 'openai' ? 'API OpenAI' : 'Non configurée',
  };
}

function upstreamMessage(status, bodyText) {
  let detail = '';
  try {
    const j = JSON.parse(bodyText);
    detail = j?.error?.message || j?.message || '';
  } catch { /* corps non JSON */ }
  detail = String(detail || '').replace(/\s+/g, ' ').slice(0, 220);
  if (status === 401 || status === 403) return 'Clé IA refusée par le fournisseur. Vérifiez OPENROUTER_API_KEY côté serveur.';
  if (status === 402) return 'Crédits IA insuffisants sur le compte du fournisseur.';
  if (status === 404) return 'Modèle IA introuvable ou indisponible chez le fournisseur.';
  if (status === 429) return 'Limite de débit du fournisseur IA atteinte. Réessayez dans quelques instants.';
  if (status === 400 && detail) return 'Requête IA refusée : ' + detail;
  if (status >= 500) return 'Le fournisseur IA est temporairement indisponible.';
  return 'Erreur du fournisseur IA' + (detail ? ' : ' + detail : '');
}

function buildHeaders(cfg) {
  const h = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Authorization': 'Bearer ' + cfg.key,
  };
  if (cfg.isOpenRouter) {
    h['HTTP-Referer'] = cfg.referer;
    h['X-Title'] = 'LinkDrop';
  }
  return h;
}

function buildBody(cfg, messages, opts = {}, stream = false) {
  const body = {
    model: opts.model || cfg.model,
    messages,
    stream: !!stream,
  };
  if (opts.temperature !== undefined) body.temperature = opts.temperature;
  if (opts.maxTokens) body.max_tokens = opts.maxTokens;
  if (opts.topP !== undefined) body.top_p = opts.topP;
  if (cfg.isOpenRouter) {
    // Le modèle DeepSeek V4.1 Flash raisonne par défaut : on masque le
    // raisonnement pour ne diffuser que la réponse utile.
    body.reasoning = opts.reasoning || { exclude: true };
  }
  return body;
}

function normalizeContent(content) {
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content.map(p => (typeof p === 'string' ? p : p?.text || p?.content || '')).join('');
  }
  return '';
}

function makeAbort(timeoutMs, externalSignal) {
  const controller = new AbortController();
  let timedOut = false;
  let timer = null;
  const arm = (ms = timeoutMs) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => { timedOut = true; controller.abort(); }, ms);
  };
  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) controller.abort();
    else externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }
  arm();
  const cleanup = () => {
    if (timer) clearTimeout(timer);
    if (externalSignal) externalSignal.removeEventListener('abort', onExternalAbort);
  };
  return { controller, arm, cleanup, isTimedOut: () => timedOut, isExternalAborted: () => !!externalSignal?.aborted };
}

/** Réponse complète (non-streaming). */
async function complete(messages, opts = {}) {
  const cfg = getConfig(opts.env || process.env);
  if (!cfg.configured) {
    throw new AiError("Le service IA n'est pas configuré. Ajoutez OPENROUTER_API_KEY dans les variables d'environnement du serveur.", 503, 'not_configured');
  }
  const timeoutMs = Math.max(5000, Number(opts.timeoutMs) || 90000);
  const ab = makeAbort(timeoutMs, opts.signal);
  let res;
  try {
    res = await fetch(cfg.base + '/chat/completions', {
      method: 'POST',
      headers: buildHeaders(cfg),
      body: JSON.stringify(buildBody(cfg, messages, opts, false)),
      signal: ab.controller.signal,
    });
  } catch (e) {
    ab.cleanup();
    if (ab.isExternalAborted()) throw new AiError('Génération annulée.', 499, 'aborted');
    if (ab.isTimedOut()) throw new AiError('Le fournisseur IA ne répond pas (délai dépassé).', 504, 'timeout');
    throw new AiError('Connexion au fournisseur IA impossible. Vérifiez la configuration réseau du serveur.', 502, 'network');
  }
  const text = await res.text().catch(() => '');
  ab.cleanup();
  if (!res.ok) throw new AiError(upstreamMessage(res.status, text), res.status === 429 ? 429 : 502, 'upstream', res.headers.get('retry-after'));
  let data;
  try { data = JSON.parse(text); } catch { throw new AiError('Réponse invalide du fournisseur IA.', 502, 'bad_response'); }
  if (data?.error) throw new AiError(upstreamMessage(Number(data.error.code) || 502, JSON.stringify(data)), 502, 'upstream');
  const content = normalizeContent(data?.choices?.[0]?.message?.content);
  if (!content.trim()) throw new AiError('Le fournisseur IA a renvoyé une réponse vide.', 502, 'empty');
  return {
    content,
    model: data.model || cfg.model,
    provider: cfg.provider,
    usage: data.usage || null,
  };
}

/** Streaming SSE : yield {type:'delta', text} puis {type:'done', content, model, usage}. */
async function* streamChat(messages, opts = {}) {
  const cfg = getConfig(opts.env || process.env);
  if (!cfg.configured) {
    throw new AiError("Le service IA n'est pas configuré. Ajoutez OPENROUTER_API_KEY dans les variables d'environnement du serveur.", 503, 'not_configured');
  }
  const timeoutMs = Math.max(5000, Number(opts.timeoutMs) || 90000);
  const idleTimeoutMs = Math.max(5000, Number(opts.idleTimeoutMs) || 45000);
  const ab = makeAbort(timeoutMs, opts.signal);
  let res;
  try {
    res = await fetch(cfg.base + '/chat/completions', {
      method: 'POST',
      headers: { ...buildHeaders(cfg), 'Accept': 'text/event-stream' },
      body: JSON.stringify(buildBody(cfg, messages, opts, true)),
      signal: ab.controller.signal,
    });
  } catch (e) {
    ab.cleanup();
    if (ab.isExternalAborted()) throw new AiError('Génération annulée.', 499, 'aborted');
    if (ab.isTimedOut()) throw new AiError('Le fournisseur IA ne répond pas (délai dépassé).', 504, 'timeout');
    throw new AiError('Connexion au fournisseur IA impossible. Vérifiez la configuration réseau du serveur.', 502, 'network');
  }
  if (!res.ok) {
    const t = await res.text().catch(() => '');
    ab.cleanup();
    throw new AiError(upstreamMessage(res.status, t), res.status === 429 ? 429 : 502, 'upstream', res.headers.get('retry-after'));
  }
  const reader = res.body?.getReader ? res.body.getReader() : null;
  if (!reader) {
    ab.cleanup();
    throw new AiError('Le fournisseur IA ne prend pas en charge le streaming.', 502, 'no_stream');
  }
  const decoder = new TextDecoder();
  let buffer = '';
  let full = '';
  let model = cfg.model;
  let usage = null;
  let finished = false;

  const handleLine = function* (line) {
    const cleanLine = line.replace(/\r$/, '');
    if (!cleanLine.startsWith('data:')) return;
    const payload = cleanLine.slice(5).trim();
    if (!payload) return;
    if (payload === '[DONE]') { finished = true; return; }
    let j;
    try { j = JSON.parse(payload); } catch { return; }
    if (j?.error) {
      const code = Number(j.error.code) || 502;
      throw new AiError(upstreamMessage(code === 429 ? 429 : 502, JSON.stringify(j)), code === 429 ? 429 : 502, 'upstream');
    }
    if (j?.model) model = j.model;
    if (j?.usage) usage = j.usage;
    const choice = j?.choices?.[0];
    const delta = choice?.delta || choice?.message || {};
    const piece = normalizeContent(delta.content);
    if (piece) {
      full += piece;
      yield { type: 'delta', text: piece };
    }
  };

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      ab.arm(idleTimeoutMs);
      buffer += decoder.decode(value, { stream: true });
      let nl;
      while ((nl = buffer.indexOf('\n')) >= 0) {
        const line = buffer.slice(0, nl);
        buffer = buffer.slice(nl + 1);
        yield* handleLine(line);
      }
    }
    buffer += decoder.decode();
    if (buffer.trim()) {
      for (const line of buffer.split('\n')) yield* handleLine(line);
    }
  } catch (e) {
    if (e instanceof AiError) throw e;
    if (ab.isExternalAborted()) throw new AiError('Génération annulée.', 499, 'aborted');
    if (ab.isTimedOut()) throw new AiError('Le fournisseur IA ne répond pas (délai dépassé).', 504, 'timeout');
    throw new AiError('Flux IA interrompu avant la fin de la réponse.', 502, 'stream_error');
  } finally {
    ab.cleanup();
    try { reader.cancel().catch(() => {}); } catch { /* ignore */ }
    if (!finished) {
      // Rien à faire : le flux est terminé ou annulé.
    }
  }

  if (!full.trim()) {
    throw new AiError('Le fournisseur IA a renvoyé une réponse vide.', 502, 'empty');
  }
  yield { type: 'done', content: full, model, usage };
}

/** Ancien moteur local conservé uniquement pour les outils de rédaction sans clé IA. */
function localTaskReply(task, text, messages) {
  const t = String(text || (messages ? messages.filter(m => m.role === 'user').slice(-1)[0]?.content : '') || '').trim();
  if (task === 'rewrite') return t ? `✨ Version améliorée :\n${t.replace(/\s+/g, ' ').replace(/^./, c => c.toUpperCase())}${/[.!?]$/.test(t) ? '' : '.'}\n\nPartagé sur LinkDrop — rejoignez la discussion !` : 'Écrivez un texte à reformuler.';
  if (task === 'summarize') return t ? `📌 Résumé :\n• ${t.split(/(?<=[.!?])\s+/).slice(0, 4).map(s => s.trim()).filter(Boolean).join('\n• ')}` : 'Collez la conversation à résumer.';
  if (task === 'suggest_post') return t ? `💡 Idée de publication :\n${t.slice(0, 120)}${t.length > 120 ? '…' : ''}\n\nAvez-vous déjà testé ? Partagez votre expérience en commentaire ! #LinkDrop #Communauté` : 'Donnez un sujet pour générer une idée de publication.';
  if (task === 'describe') return t ? `Description :\n${t.replace(/\s+/g, ' ').slice(0, 200).replace(/^./, c => c.toUpperCase())} — à découvrir sur LinkDrop.` : 'Donnez un titre ou un sujet à décrire.';
  if (task === 'community') return t ? `Conseil communauté : pour « ${t.slice(0, 60)} », créez des salons thématiques (annonces, entraide, entraide technique), épinglez les règles et nommez un modérateur.` : 'Décrivez votre communauté pour recevoir des conseils.';
  return t ? `Je suis l’assistant LinkDrop. À propos de « ${t.slice(0, 100)} » : vérifiez les salons de votre communauté, publiez sur votre profil et utilisez la recherche globale pour retrouver contenus et membres. Configurez OPENROUTER_API_KEY pour des réponses IA avancées.` : 'Comment puis-je vous aider ?';
}

module.exports = {
  AiError,
  SYSTEM_PROMPT,
  DEFAULT_OPENROUTER_MODEL,
  getConfig,
  publicInfo,
  complete,
  streamChat,
  localTaskReply,
};
