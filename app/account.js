// ===== accounts on the website (Supabase): account chip, teacher mode by role, live locks, progress sync =====
// Active only when config.js holds a Supabase URL and anon key, and not inside claude.ai (that copy uses claude.use('db')).
// app.js calls accountLocks() at start; it returns true when Supabase took over the lock list.
const AU = {
  uz: { signIn: 'Kirish', admin: 'Boshqaruv', needH: 'Avval tizimga kiring', needP: "O'qituvchi bu saytni faqat ro'yxatdan o'tgan talabalar uchun ochgan.", needB: 'Kirish yoki ro\'yxatdan o\'tish', blockedH: 'Hisobingiz bloklangan', blockedP: "O'qituvchiga murojaat qiling.", out: 'Chiqish', synced: 'Natijalaringiz hisobingizga saqlandi',
    welH: 'MatQalqonga xush kelibsiz', welP: "Google hisobingiz bilan kiring yoki ro'yxatdan o'ting: parol kerak emas. Natijalaringiz har qanday qurilmada saqlanadi, o'qituvchi esa darsni siz bilan birga olib boradi.", welG: "Google bilan kirish / ro'yxatdan o'tish", welS: 'Hisobsiz davom etish', welN: "Hisobsiz: natijalar faqat shu brauzerda saqlanadi.",
    prof: "Profilim", accIn: "Kirmagansiz. Kirsangiz, natijalaringiz har qanday qurilmada saqlanadi.", roles: { student: 'Talaba', teacher: "O'qituvchi", admin: 'Administrator', blocked: 'Bloklangan' } },
  ru: { signIn: 'Войти', admin: 'Управление', needH: 'Сначала войдите', needP: 'Преподаватель открыл сайт только для зарегистрированных студентов.', needB: 'Войти или зарегистрироваться', blockedH: 'Ваш аккаунт заблокирован', blockedP: 'Обратитесь к преподавателю.', out: 'Выйти', welH: 'Добро пожаловать в MatQalqon', welP: 'Войдите или зарегистрируйтесь через аккаунт Google: пароль не нужен. Ваши результаты сохранятся на любом устройстве, а преподаватель ведёт занятие вместе с вами.', welG: 'Войти / зарегистрироваться через Google', welS: 'Продолжить без аккаунта', welN: 'Без аккаунта результаты хранятся только в этом браузере.',
    prof: 'Мой профиль', accIn: 'Вы не вошли. Войдите, чтобы результаты сохранялись на любом устройстве.', roles: { student: 'Студент', teacher: 'Преподаватель', admin: 'Администратор', blocked: 'Заблокирован' }, synced: 'Ваши результаты сохранены в аккаунте' },
  en: { signIn: 'Sign in', admin: 'Admin', needH: 'Please sign in first', needP: 'Your teacher has opened this site to registered students only.', needB: 'Sign in or sign up', blockedH: 'Your account is blocked', blockedP: 'Please contact your teacher.', out: 'Sign out', synced: 'Your progress is saved to your account',
    welH: 'Welcome to MatQalqon', welP: 'Sign in or sign up with your Google account: no password needed. Your progress is kept on every device, and your teacher leads the class with you.', welG: 'Sign in / sign up with Google', welS: 'Continue without an account', welN: 'Without an account, progress stays in this browser only.',
    prof: 'My profile', accIn: 'You are not signed in. Sign in to keep your progress on every device.', roles: { student: 'Student', teacher: 'Teacher', admin: 'Admin', blocked: 'Blocked' } } };
const au = k => AU[B.LANG][k];
const ACC = { sb: null, user: null, prof: null, cfg: null, timer: null };
const isStaff = () => !!ACC.prof && (ACC.prof.role === 'teacher' || ACC.prof.role === 'admin');
const sbConf = () => { const c = window.MQ_CONFIG || {}; return c.supabaseUrl && c.supabaseAnonKey ? c : null; };

function accChip() {
  let el = $('acctB'); const keys = document.querySelector('#left .lfoot .keys');
  if (!el && keys) { el = document.createElement('span'); el.id = 'acctB'; el.className = 'acct'; keys.prepend(el); }
  if (!el) return;
  const nm = ACC.prof ? (ACC.prof.full_name || ACC.prof.email) : '';
  el.innerHTML = (ACC.user ? `<a class="keyB" href="login.html" title="${B.esc(ACC.prof ? ACC.prof.email : '')}">👤 <span>${B.esc(nm.split(' ')[0] || '…')}</span></a>` : `<a class="keyB" href="login.html">👤 <span>${au('signIn')}</span></a>`)
    + (isStaff() ? `<a class="keyB" href="admin.html">⚙ <span>${au('admin')}</span></a>` : '');
}
function gate() {
  const need = ACC.cfg && ACC.cfg.require_login, blocked = ACC.prof && ACC.prof.role === 'blocked';
  let g = $('acctGate');
  if (!(need && (!ACC.user || blocked))) { if (g) g.remove(); return; }
  if (!g) { g = document.createElement('div'); g.id = 'acctGate'; document.body.appendChild(g); }
  g.innerHTML = `<div class="lc"><div class="lci">${blocked ? '⛔' : '👤'}</div><h3>${blocked ? au('blockedH') : au('needH')}</h3><p>${blocked ? au('blockedP') : au('needP')}</p><a class="nextB" href="login.html">${blocked ? au('out') : au('needB')} ›</a></div>`;
}
// the welcome screen (teacher review 2026-12-19): a signed-out visitor first sees sign in / sign up with Google,
// or goes on without an account; asked once per browser session. With require_login the gate above takes its place.
const GLOGO = '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 2.9-2.2 5.4-4.7 7.1l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.5z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>';
const welSeen = () => { try { return !!sessionStorage.getItem('matqalqon-welcome'); } catch (e) { return false; } };
function welcome() {
  let w = $('acctWel');
  if (ACC.user || (ACC.cfg && ACC.cfg.require_login) || welSeen()) { if (w) w.remove(); return; }
  if (!w) { w = document.createElement('div'); w.id = 'acctWel'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); document.body.appendChild(w); }
  const logo = document.querySelector('.brand svg');
  w.innerHTML = `<div class="lc"><div class="lg">${logo ? logo.outerHTML : ''}</div><h3>${au('welH')}</h3><p>${au('welP')}</p>`
    + `<a class="gb" id="welG" href="login.html?go=google&next=home">${GLOGO}<span>${au('welG')}</span></a>`
    + `<button class="gs" id="welS">${au('welS')}</button><small>${au('welN')}</small></div>`;
  $('welS').onclick = () => { try { sessionStorage.setItem('matqalqon-welcome', '1'); } catch (e) {} w.remove(); };
}
// the account part of the settings panel (app.js calls B.accPanel(el) when it opens)
B.accPanel = el => {
  if (!ACC.sb) return;
  if (!ACC.user) { el.innerHTML = `<p>${au('accIn')}</p><div class="acts"><a class="pri" href="login.html?go=google&next=home">${GLOGO}<span>${au('welG')}</span></a></div>`; return; }
  const role = ACC.prof ? ACC.prof.role : 'student', nm = (ACC.prof && ACC.prof.full_name) || ACC.user.email || '';
  el.innerHTML = `<div class="who"><div class="av"></div><div><b></b><span class="em"></span><br><span class="role"></span></div></div>`
    + `<div class="acts"><a href="login.html">👤 ${au('prof')}</a>${isStaff() ? `<a href="admin.html">⚙ ${au('admin')}</a>` : ''}<button class="warn" id="setOut">${au('out')}</button></div>`;
  el.querySelector('.av').textContent = (nm.trim()[0] || '?').toUpperCase(); el.querySelector('.who b').textContent = nm;
  el.querySelector('.em').textContent = ACC.user.email || ''; el.querySelector('.role').textContent = au('roles')[role] || role;
  $('setOut').onclick = async () => { try { await ACC.sb.auth.signOut(); } catch (e) {} try { ['matqalqon-v1', 'matqalqon-teacher'].forEach(k => localStorage.removeItem(k)); sessionStorage.removeItem('matqalqon-welcome'); } catch (e) {} location.reload(); };
};
function relabel() { accChip(); gate(); welcome(); }

// mimics the claude.ai db interface used by saveLocks() and the 🔑 button in app.js
const SBDB = { doc: p => ({ set: async d => {
  if (p === 'config/teacher') { if (!isStaff()) throw new Error('not staff'); return; }
  if (p === 'config/locks') {
    const row = { open: d.open }; if (ACC.cfg && Array.isArray(ACC.cfg.taught) && Array.isArray(d.taught)) row.taught = d.taught;   // the taught column exists once supabase/schema.sql has been run again
    const { data, error } = await ACC.sb.from('site_config').update(row).eq('id', 1).select('id');
    if (error || !data || !data.length) throw error || new Error('not saved'); return; }
  throw new Error('unknown doc ' + p);
} }) };

async function syncProgress() {
  const { data: row, error } = await ACC.sb.from('progress').select('data').eq('user_id', ACC.user.id).maybeSingle();
  if (error) return;
  const S = B.S, r = row && row.data, before = JSON.stringify([S.done, S.seen, S.xp]);
  if (r) {
    S.done = Object.assign({}, r.done || {}, S.done);
    S.seen = Object.assign({}, r.seen || {}, S.seen);
    S.xp = Math.max(S.xp || 0, r.xp || 0);
    if ((r.ts || 0) > (S.ts || 0)) { S.streak = r.streak || 0; S.last = r.last || ''; }
  }
  B.onSave = S2 => { clearTimeout(ACC.timer); ACC.timer = setTimeout(() => {
    ACC.sb.from('progress').upsert({ user_id: ACC.user.id, data: JSON.parse(JSON.stringify(S2)), updated_at: new Date().toISOString() }).then(() => {}, () => {}); }, 1200); };
  if (!r || JSON.stringify([S.done, S.seen, S.xp]) !== before || JSON.stringify([r.done, r.seen, r.xp]) !== JSON.stringify([S.done, S.seen, S.xp])) B.save();
  if (B.refresh) B.refresh(); renderList();
}

async function accountLocks() {
  const c = sbConf(); if (!c) return false;
  try {
    const { createClient } = await import('@supabase/supabase-js');
    ACC.sb = createClient(c.supabaseUrl, c.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
    const { data: cfg, error } = await ACC.sb.from('site_config').select('*').eq('id', 1).single();   // open, require_login and (newer schema) taught
    if (error || !cfg) return false;
    ACC.cfg = cfg; LOCK.db = SBDB; lockSet(cfg.open || []); taughtSet(cfg.taught);
    const { data: { session } } = await ACC.sb.auth.getSession();
    ACC.user = session ? session.user : null;
    if (ACC.user) {
      const { data: prof } = await ACC.sb.from('profiles').select('id,email,full_name,role').eq('id', ACC.user.id).maybeSingle();
      ACC.prof = prof || null;
      ACC.sb.rpc('touch_last_seen').then(() => {}, () => {});
    }
    relabel();
    if (isStaff() && localStorage.getItem('matqalqon-teacher') === '1') { LOCK.teacher = true; renderList(); lockView(); }
    if (ACC.user && ACC.prof && ACC.prof.role !== 'blocked') syncProgress().catch(() => {});
    const orig = $('keyB').onclick;   // the 🔑 button: signed-out visitors go to the sign-in page first
    $('keyB').onclick = () => { if (!LOCK.teacher && !ACC.user) { location.href = 'login.html?next=teacher'; return; } return orig(); };
    ACC.sb.channel('site_config').on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'site_config' }, p => {
      const d = p.new || {}; ACC.cfg = Object.assign({}, ACC.cfg, d);
      if (Array.isArray(d.open) && !LOCK.saving && !LOCK.pending) { lockSet(d.open); taughtSet(d.taught); }
      gate();
    }).subscribe();
    document.querySelector('.lang').addEventListener('click', () => setTimeout(relabel, 0));
    return true;
  } catch (e) { return false; }
}
