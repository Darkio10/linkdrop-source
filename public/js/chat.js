'use strict';
import { initNav, api, toast, $ } from './common.js';

initNav();

const state = { channels: [], channelId: null, messages: [] };

function esc(s) {
  const d = document.createElement('div');
  d.textContent = String(s ?? '');
  return d.innerHTML;
}

function renderChannels() {
  const ul = $('#channel-list');
  ul.innerHTML = state.channels.map(c => `
    <li>
      <button type="button" class="chat-channel ${c.id === state.channelId ? 'active' : ''}" data-id="${esc(c.id)}">
        # ${esc(c.name || 'général')}
      </button>
    </li>
  `).join('');
  ul.querySelectorAll('.chat-channel').forEach(btn => {
    btn.addEventListener('click', () => selectChannel(btn.dataset.id));
  });
}

function renderMessages() {
  const ul = $('#message-list');
  ul.innerHTML = state.messages.map(m => `
    <li class="chat-msg">
      <span class="chat-author">${esc(m.user_name || m.author || m.display_name || 'Membre')}</span>
      <span class="chat-text">${esc(m.text || '')}</span>
    </li>
  `).join('');
  ul.scrollTop = ul.scrollHeight;
}

async function selectChannel(id) {
  state.channelId = id;
  const ch = state.channels.find(c => c.id === id);
  $('#channel-name').textContent = '# ' + (ch?.name || 'général');
  renderChannels();
  try {
    const data = await api(`/api/social/channels/${encodeURIComponent(id)}/messages?limit=60`);
    state.messages = Array.isArray(data.messages) ? data.messages : [];
    renderMessages();
    $('#chat-status').textContent = state.messages.length + ' message(s)';
  } catch (e) {
    toast(e.message || 'Impossible de charger les messages', 'error');
  }
}

async function sendMessage(e) {
  e.preventDefault();
  const input = $('#chat-input');
  const text = input.value.trim();
  if (!text || !state.channelId) return;
  input.value = '';
  try {
    const data = await api(`/api/social/channels/${encodeURIComponent(state.channelId)}/messages`, { method: 'POST', body: { text } });
    if (data.message) {
      state.messages.push(data.message);
      renderMessages();
    }
  } catch (err) {
    toast(err.message || 'Envoi impossible', 'error');
    input.value = text;
  }
}

async function init() {
  try {
    const boot = await api('/api/social/bootstrap');
    const communities = boot.communities || [];
    const channels = [];
    for (const c of communities) {
      for (const ch of (c.channels || [])) channels.push(ch);
    }
    state.channels = channels;
    if (!channels.length) {
      $('#message-list').innerHTML = '<li class="dz-hint">Aucun salon disponible.</li>';
      return;
    }
    renderChannels();
    const wanted = new URLSearchParams(location.search).get('channel');
    const pick = channels.find(c => c.id === wanted) || channels[0];
    await selectChannel(pick.id);
  } catch (e) {
    toast(e.message || 'Impossible de charger le chat', 'error');
  }
}

$('#chat-form').addEventListener('submit', sendMessage);
init();
