import { requireSupabase } from './supabase.js';
const form = document.querySelector('#admin-login-form');
const status = document.querySelector('#admin-auth-status');
const button = document.querySelector('#admin-submit');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  status.classList.remove('ok');
  status.textContent = 'Checking admin account…';
  button.disabled = true;
  try {
    const sb = requireSupabase();
    const email = document.querySelector('#admin-email').value.trim();
    const password = document.querySelector('#admin-password').value;
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    const { data: profile, error: profileError } = await sb.from('profiles').select('role').eq('id', data.user.id).single();
    if (profileError) throw profileError;
    if (profile?.role !== 'admin') {
      await sb.auth.signOut();
      throw new Error('This account is not an administrator. Use the customer sign-in instead.');
    }
    status.classList.add('ok');
    status.textContent = 'Admin verified. Opening control room…';
    window.location.replace('admin.html');
  } catch (error) {
    status.textContent = error?.message || 'Unable to sign in.';
  } finally {
    button.disabled = false;
  }
});
