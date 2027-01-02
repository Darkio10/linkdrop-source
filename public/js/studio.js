'use strict';
import { initNav, api, authHeaders, toast, $ } from './common.js';

initNav();

const state = { conversations: [], convId: null, messages: [], generating: false, temporary: false };

const els = {
  list: $('#conv-list'),
  messages: $('#ai-messages'),
  form: $('#ai-form'),
  input: $('#ai-input'),
  send: $('#ai-send'),
  regenerate: $('#ai-regenerate'),
  newConv: $('#new-conv'),
  temp: $('#temp-chat'),
  status: $('#ai-status'),
};

/* ---------- Rendu Markdown minimal (sécurisé) ---------- */
function escHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderMarkdown(text) {
  const src = String(text ?? '');
  const parts = [];
  const re = /```([\w-]*)\n?([\s\S]*?)```/g;
  let last = 0, m;
  while ((m = re.exec(src))) {
    if (m.index > last) parts.push({ type: 'text', value: src.slice(last, m.index) });
    parts.push({ type: 'code', lang: m[1] || '', value: m[2] });
    last = re.lastIndex;
  }
  if (last < src.length) parts.push({ type: 'text', value: src.slice(last) });

  return parts.map(p => {
    if (p.type === 'code') {
      return `<pre><code class="lang-${escHtml(p.lang)}">${escHtml(p.value.replace(/\n$/, ''))}</code></pre><button type="button" class="btn btn-ghost copy-code">Copier le code</button>`;
    }
    let t = escHtml(p.value);
    t = t.replace(/`([^`\n]+)`/g, '<code>$1</code>');
    t = t.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/\n/g, '<br/>');
    return t;
  }).join('');
}

function renderMessages() {
  const box = els.messages;
  box.innerHTML = '';
  if (!state.messages.length) {
    box.innerHTML = '<div class="ai-msg assistant">Bonjour ! Posez-moi une question, je peux aussi écrire du code.</div>';
  } else {
    for (const m of state.messages) {
      const div = document.createElement('div');
      div.className = `ai-msg ${m.role === 'user' ? 'user' : 'assistant'}`;
      if (m.role === 'assistant') div.innerHTML = renderMarkdown(m.content || '');
      else div.textContent = m.content || '';
      box.appendChild(div);
    }
  }
  box.querySelectorAll('.copy-code').forEach(btn => {
    btn.addEventListener('click', async () => {
      const pre = btn.previousElementSibling;
      try { await navigator.clipboard.writeText(pre?.textContent || ''); toast('Code copié'); }
      catch { toast('Impossible de copier', 'error'); }
    });
  });
  box.scrollTop = box.scrollHeight;
  els.regenerate.disabled = state.generating || !state.messages.some(m => m.role === 'assistant');
}

function renderConversations() {
  els.list.innerHTML = state.conversations.map(c => `
    <li class="ai-conv ${c.id === state.convId ? 'active' : ''}" data-id="${c.id}">
      <span class="ai-conv-title">${escHtml(c.title || 'Conversation')}</span>
      <button type="button" class="ai-conv-del" data-del="${c.id}" aria-label="Supprimer">✕</button>
    </li>
  `).join('');
  els.list.querySelectorAll('.ai-conv').forEach(li => {
    li.addEventListener('click', (e) => {
      if (e.target.closest('[data-del]')) return;
      openConversation(li.dataset.id);
    });
  });
  els.list.querySelectorAll('[data-del]').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      await deleteConversation(btn.dataset.del);
    });
  });
}

async function loadConversations() {
  try {
    const data = await api('/api/social/ai/conversations');
    state.conversations = Array.isArray(data.conversations) ? data.conversations : [];
    renderConversations();
  } catch { /* invité : liste vide possible */ }
}

async function openConversation(id) {
  try {
    const data = await api(`/api/social/ai/conversations/${encodeURIComponent(id)}`);
    state.convId = id;
    state.messages = Array.isArray(data.messages) ? data.messages : [];
    els.temp.checked = false;
    state.temporary = false;
    renderMessages();
    renderConversations();
  } catch (e) {
    toast(e.message || 'Conversation introuvable', 'error');
  }
}

async function deleteConversation(id) {
  try {
    await api(`/api/social/ai/conversations/${encodeURIComponent(id)}`, { method: 'DELETE' });
    state.conversations = state.conversations.filter(c => c.id !== id);
    if (state.convId === id) { state.convId = null; state.messages = []; renderMessages(); }
    renderConversations();
    toast('Conversation supprimée');
  } catch (e) { toast(e.message || 'Suppression impossible', 'error'); }
}

function newConversation() {
  state.convId = null;
  state.messages = [];
  renderMessages();
  renderConversations();
  els.input.focus();
}

/* ---------- Envoi + streaming SSE ---------- */
async function streamChat(payload, onDelta) {
  const res = await fetch('/api/social/ai/chat', {
    method: 'POST',
    headers: authHeaders({ 'Content-Type': 'application/json', Accept: 'text/event-stream' }),
    body: JSON.stringify({ ...payload, stream: true }),
  });
  if (!res.ok || !res.body) {
    let msg = `Erreur HTTP ${res.status}`;
    try { const j = await res.json(); msg = j.error || j.message || msg; } catch { /* ignore */ }
    throw new Error(msg);
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  let full = '';
  let meta = null;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    let idx;
    while ((idx = buf.indexOf('\n\n')) !== -1) {
      const block = buf.slice(0, idx);
      buf = buf.slice(idx + 2);
      let ev = 'message';
      let data = '';
      for (const line of block.split('\n')) {
        if (line.startsWith('event:')) ev = line.slice(6).trim();
        else if (line.startsWith('data:')) data += line.slice(5).trim();
      }
      if (!data) continue;
      let j;
      try { j = JSON.parse(data); } catch { continue; }
      if (ev === 'meta') meta = j;
      else if (ev === 'delta') { full += j.text || ''; onDelta(full, j); }
      else if (ev === 'done') {
        if (j.message && j.message.content) full = j.message.content;
        meta = { ...meta, done: j };
      } else if (ev === 'error') {
        throw new Error(j.message || 'Erreur du fournisseur IA');
      }
    }
  }
  return { text: full, meta };
}

async function send() {
  const text = els.input.value.trim();
  if (!text || state.generating) return;
  els.input.value = '';
  state.temporary = els.temp.checked;

  state.messages.push({ role: 'user', content: text });
  const assistantMsg = { role: 'assistant', content: '' };
  state.messages.push(assistantMsg);
  renderMessages();

  state.generating = true;
  els.send.disabled = true;
  els.send.classList.add('btn--loading');
  els.status.textContent = 'Génération en cours…';

  try {
    const payload = { message: text, conversation_id: state.convId || undefined, temporary: state.temporary };
    const result = await streamChat(payload, (full) => {
      assistantMsg.content = full;
      renderMessages();
    });
    assistantMsg.content = result.text || assistantMsg.content;
    if (result.meta?.conversation_id && !state.temporary) {
      state.convId = result.meta.conversation_id;
    }
    renderMessages();
    if (!state.temporary) await loadConversations();
  } catch (e) {
    assistantMsg.content = assistantMsg.content || `Erreur : ${e.message}`;
    renderMessages();
    toast(e.message || 'Erreur IA', 'error');
  } finally {
    state.generating = false;
    els.send.disabled = false;
    els.send.classList.remove('btn--loading');
    els.status.textContent = '';
    els.regenerate.disabled = !state.messages.some(m => m.role === 'assistant');
  }
}

async function regenerate() {
  if (state.generating || !state.convId) return;
  state.generating = true;
  els.regenerate.disabled = true;
  els.send.disabled = true;
  els.status.textContent = 'Régénération…';
  try {
    const lastAssistant = [...state.messages].reverse().find(m => m.role === 'assistant');
    if (lastAssistant) lastAssistant.content = '';
    renderMessages();
    const result = await streamChat({ conversation_id: state.convId, regenerate: true }, (full) => {
      if (lastAssistant) { lastAssistant.content = full; renderMessages(); }
    });
    if (lastAssistant) lastAssistant.content = result.text || lastAssistant.content;
    renderMessages();
  } catch (e) {
    toast(e.message || 'Régénération impossible', 'error');
  } finally {
    state.generating = false;
    els.send.disabled = false;
    els.status.textContent = '';
    els.regenerate.disabled = false;
  }
}

els.form.addEventListener('submit', (e) => { e.preventDefault(); send(); });
els.input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
});
els.newConv.addEventListener('click', newConversation);
els.regenerate.addEventListener('click', regenerate);
els.temp.addEventListener('change', () => { state.temporary = els.temp.checked; });

loadConversations();
renderMessages();
