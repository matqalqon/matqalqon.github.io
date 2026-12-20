// ===== shared by login.html and admin.html (inlined by build/build_site.py) =====
const CONF = window.MQ_CONFIG || {};
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let LANG = 'uz';
try { const l = localStorage.getItem('matqalqon-lang'); if (['uz', 'ru', 'en'].includes(l)) LANG = l; } catch (e) {}
const C = {
  uz: { noconf: "Hisoblar hali sozlanmagan: config.js faylida Supabase manzili va kaliti yo'q (README → «Hisoblar»).", noload: "Yuklab bo'lmadi. Internetni tekshirib, sahifani yangilang.", back: '‹ MatQalqon', out: 'Chiqish', roles: { student: 'Talaba', teacher: "O'qituvchi", admin: 'Admin', blocked: 'Bloklangan' } },
  ru: { noconf: 'Аккаунты ещё не настроены: в config.js нет адреса и ключа Supabase (README → «Аккаунты»).', noload: 'Не удалось загрузить. Проверьте интернет и обновите страницу.', back: '‹ MatQalqon', out: 'Выйти', roles: { student: 'Студент', teacher: 'Преподаватель', admin: 'Админ', blocked: 'Заблокирован' } },
  en: { noconf: 'Accounts are not set up yet: config.js has no Supabase URL and key (README → "Accounts").', noload: 'Could not load. Check the internet connection and reload the page.', back: '‹ MatQalqon', out: 'Sign out', roles: { student: 'Student', teacher: 'Teacher', admin: 'Admin', blocked: 'Blocked' } } };
// t('key') looks in the page's own dictionary L first, then in C
function t(k, ...a) { const v = (L[LANG] && L[LANG][k] !== undefined) ? L[LANG][k] : C[LANG][k]; return typeof v === 'function' ? v(...a) : (v === undefined ? k : v); }
function langBar(onChange) {
  const el = $('langs'); if (!el) return;
  el.innerHTML = ['uz', 'ru', 'en'].map(l => `<button data-l="${l}" class="${l === LANG ? 'on' : ''}">${l.toUpperCase()}</button>`).join('');
  el.onclick = e => { const b = e.target.closest('button'); if (!b || b.dataset.l === LANG) return; LANG = b.dataset.l;
    try { localStorage.setItem('matqalqon-lang', LANG); } catch (_) {} document.documentElement.lang = LANG; langBar(onChange); onChange(); };
  document.documentElement.lang = LANG;
}
function toast(msg, bad) {
  let el = $('toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); }
  el.textContent = msg; el.className = bad ? 'bad' : ''; el.style.display = 'block';
  clearTimeout(toast._t); toast._t = setTimeout(() => { el.style.display = 'none'; }, 3200);
}
// returns a Supabase client, or null (and shows why) when config.js is empty or the library cannot load
async function client(opts) {
  if (!CONF.supabaseUrl || !CONF.supabaseAnonKey) return null;
  try { const { createClient } = await import('@supabase/supabase-js'); return createClient(CONF.supabaseUrl, CONF.supabaseAnonKey, opts || {}); }
  catch (e) { return undefined; }
}
// the Google account this browser last signed in with (owner, 2026-12-20): the next sign-in goes straight to it (login_hint, no
// account chooser), and with no session the site signs it back in by itself. A new browser asks once; "Sign out" stops the automatic sign-in.
const GACC = 'matqalqon-gacct', GOUT = 'matqalqon-gout';
const lastAcct = () => { try { return localStorage.getItem(GACC) || ''; } catch (e) { return ''; } };
const rememberAcct = u => { try { if (u && u.email) localStorage.setItem(GACC, u.email); localStorage.removeItem(GOUT); } catch (e) {} };
const autoSignIn = () => { try { if (!lastAcct() || localStorage.getItem(GOUT) || sessionStorage.getItem('matqalqon-auto')) return false; sessionStorage.setItem('matqalqon-auto', '1'); return true; } catch (e) { return false; } };
function signOutLocal() { ['matqalqon-v1', 'matqalqon-teacher'].forEach(k => { try { localStorage.removeItem(k); } catch (e) {} }); try { localStorage.setItem(GOUT, '1'); } catch (e) {} }
const BRAND = '<svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true"><defs><linearGradient id="bgx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#19c29f"/><stop offset="1" stop-color="#0e8a73"/></linearGradient></defs><path d="M32 4 56 13v17c0 15-10 26-24 30C18 56 8 45 8 30V13z" fill="url(#bgx)"/><path d="M38 17c-4-1-6 2-6.5 6l-2.5 18c-.5 3-2 4-4.5 3.4" fill="none" stroke="#ffc226" stroke-width="4" stroke-linecap="round"/></svg>';
