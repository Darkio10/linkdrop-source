'use strict';
import { initNav, api, setToken, setUser, toast, APP_ID, $ } from './common.js';

initNav();

const form = $('#login-form') || $('#register-form');
const isRegister = !!$('#register-form');
const msg = $('#form-msg');
const submit = $('#submit');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = $('#email').value.trim();
    const password = $('#password').value;
    const fullName = $('#full_name')?.value.trim() || '';

    if (!email || !password) {
      msg.textContent = 'E-mail et mot de passe requis.';
      return;
    }
    if (isRegister && password.length < 8) {
      msg.textContent = 'Le mot de passe doit contenir au moins 8 caractères.';
      return;
    }

    submit.disabled = true;
    submit.classList.add('btn--loading');
    msg.textContent = '';
    try {
      const action = isRegister ? 'register' : 'login';
      const body = isRegister ? { email, password, full_name: fullName } : { email, password };
      const data = await api(`/api/apps/${APP_ID}/auth/${action}`, { method: 'POST', body });
      if (data.access_token) {
        setToken(data.access_token);
        setUser(data.user || null);
      }
      toast(isRegister ? 'Compte créé' : 'Connecté');
      setTimeout(() => { location.href = '/dashboard'; }, 400);
    } catch (err) {
      msg.textContent = err.message || 'Erreur';
      toast(err.message || 'Erreur', 'error');
    } finally {
      submit.disabled = false;
      submit.classList.remove('btn--loading');
    }
  });
}
