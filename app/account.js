// ===== accounts on the website (Supabase): account chip, teacher mode by role, live locks, progress sync =====
// Active only when config.js holds a Supabase URL and anon key, and not inside claude.ai (that copy uses claude.use('db')).
// app.js calls accountLocks() at start; it returns true when Supabase took over the lock list.
const AU = {
  uz: { hwNew: 'Yangi uy vazifasi', signIn: 'Kirish', admin: 'Panel', needH: 'Avval tizimga kiring', needP: "O'qituvchi bu saytni faqat ro'yxatdan o'tgan talabalar uchun ochgan.", needB: 'Kirish yoki ro\'yxatdan o\'tish', blockedH: 'Hisobingiz bloklangan', blockedP: "O'qituvchiga murojaat qiling.", out: 'Chiqish', synced: 'Natijalaringiz hisobingizga saqlandi',
    welH: 'MatQalqonga xush kelibsiz', welP: "Google hisobingiz bilan kiring yoki ro'yxatdan o'ting: parol kerak emas. Natijalaringiz har qanday qurilmada saqlanadi, o'qituvchi esa darsni siz bilan birga olib boradi.", welG: "Google bilan kirish / ro'yxatdan o'tish", welS: 'Hisobsiz davom etish', welN: "Hisobsiz: natijalar faqat shu brauzerda saqlanadi.", welB: "Doskada o'qituvchi: email va kod bilan kirish",
    prof: "Profilim", accIn: "Kirmagansiz. Kirsangiz, natijalaringiz har qanday qurilmada saqlanadi.", roles: { student: 'Talaba', teacher: "O'qituvchi", admin: 'Administrator', blocked: 'Bloklangan' } },
  ru: { hwNew: 'Новое домашнее задание', signIn: 'Войти', admin: 'Панель', needH: 'Сначала войдите', needP: 'Преподаватель открыл сайт только для зарегистрированных студентов.', needB: 'Войти или зарегистрироваться', blockedH: 'Ваш аккаунт заблокирован', blockedP: 'Обратитесь к преподавателю.', out: 'Выйти', welH: 'Добро пожаловать в MatQalqon', welP: 'Войдите или зарегистрируйтесь через аккаунт Google: пароль не нужен. Ваши результаты сохранятся на любом устройстве, а преподаватель ведёт занятие вместе с вами.', welG: 'Войти / зарегистрироваться через Google', welS: 'Продолжить без аккаунта', welN: 'Без аккаунта результаты хранятся только в этом браузере.', welB: 'Преподаватель у доски: вход по email и коду',
    prof: 'Мой профиль', accIn: 'Вы не вошли. Войдите, чтобы результаты сохранялись на любом устройстве.', roles: { student: 'Студент', teacher: 'Преподаватель', admin: 'Администратор', blocked: 'Заблокирован' }, synced: 'Ваши результаты сохранены в аккаунте' },
  en: { hwNew: 'New homework', signIn: 'Sign in', admin: 'Panel', needH: 'Please sign in first', needP: 'Your teacher has opened this site to registered students only.', needB: 'Sign in or sign up', blockedH: 'Your account is blocked', blockedP: 'Please contact your teacher.', out: 'Sign out', synced: 'Your progress is saved to your account',
    welH: 'Welcome to MatQalqon', welP: 'Sign in or sign up with your Google account: no password needed. Your progress is kept on every device, and your teacher leads the class with you.', welG: 'Sign in / sign up with Google', welS: 'Continue without an account', welN: 'Without an account, progress stays in this browser only.', welB: 'Teacher at a board: sign in with email and code',
    prof: 'My profile', accIn: 'You are not signed in. Sign in to keep your progress on every device.', roles: { student: 'Student', teacher: 'Teacher', admin: 'Admin', blocked: 'Blocked' } } };
const au = k => AU[B.LANG][k];
// classes (supabase/schema.sql): anyone signed in creates a class and teaches it; students join with its code
const CU = {
  uz: { h: 'Sinflarim', p: "Sinf yarating: siz uning o'qituvchisi bo'lasiz, mavzularni o'zingiz ochasiz va talabalarga kod berasiz. Talaba bo'lsangiz, o'qituvchingiz bergan kod bilan qo'shiling.",
    ren: "✏ Nomini o'zgartirish", renP: 'Sinfning yangi nomi', del: "🗑 Sinfni o'chirish", delC: n => `«${n}» sinfi o'chirilsinmi? Talabalar sinfsiz qoladi.`, delD: "Sinf o'chirildi", nmH: 'Familiya va ism', nmP: "Sinfga qo'shilishdan oldin familiya va ismingizni yozing (faqat bir marta): o'qituvchi sizni shu nom bilan ko'radi.", ln: 'Familiya', fn: 'Ism', nmNeed: 'Familiya va ismni yozing', none: 'Sinfsiz (umumiy mavzular)', act: 'faol', pick: 'Tanlash', leave: 'Chiqish', leaveC: n => `«${n}» sinfidan chiqasizmi?`, mk: 'Sinf yaratish', mkPh: 'Sinf nomi, masalan: 101-guruh', jn: "Qo'shilish", jnPh: 'Sinf kodi',
    code: "Talabalar shu kod bilan qo'shiladi", link: 'Havolani nusxalash', tcode: "Hamkasb o'qituvchi uchun kod", tshow: "Ko'rsatish", fresh: 'Yangi kodlar', freshC: 'Eski kodlar ishlamay qoladi. Davom etasizmi?',
    st: 'Talabalar va natijalar', copied: 'Nusxalandi', joined: n => `«${n}» sinfiga qo'shildingiz`, made: n => `«${n}» sinfi yaratildi: kodni talabalarga bering`, left: 'Sinfdan chiqdingiz',
    bad: "Bunday kodli sinf yo'q", lim: "Bugun yangi sinf yaratish chegarasiga yetdingiz", fail: 'Bajarilmadi', needIn: "Sinfga qo'shilish uchun avval tizimga kiring", off: "Sinflar hali yoqilmagan.", offA: "Sinflar hali yoqilmagan: Supabase → SQL Editor'da supabase/schema.sql faylini to'liq qayta ishga tushiring (Run). Shundan keyin bu yerda «Sinf yaratish» paydo bo'ladi.", hint: "O'qituvchi rejimi o'z sinfingiz uchun: Sozlamalar → Sinf yaratish.", frozen: "Sinf muzlatilgan: mavzular o'zgarmaydi, yangi talaba qo'shilmaydi. Sinf panelida qayta yoqing.", frz: 'muzlatilgan', jH: "Sinfga qo'shilish", jP: "O'qituvchingiz aytgan 6 belgili kodni kiriting.", jIn: "Avval Google bilan kiring, keyin kodni kiriting.", fr: 'Bu sinf muzlatilgan: hozir qo\'shilib bo\'lmaydi', cp: 'Sinf paneli ›', linkP: "Havolani talabalarga yuboring; kodni esa darsda o'zingiz ayting.", role: { teacher: "o'qituvchi", student: 'talaba' } },
  ru: { h: 'Мои классы', p: 'Создайте класс: вы станете его преподавателем, сами откроете темы и дадите студентам код. Если вы студент, присоединитесь по коду преподавателя.',
    ren: '✏ Переименовать', renP: 'Новое название класса', del: '🗑 Удалить класс', delC: n => `Удалить класс «${n}»? Студенты останутся без класса.`, delD: 'Класс удалён', nmH: 'Фамилия и имя', nmP: 'Перед тем как присоединиться к классу, напишите фамилию и имя (только один раз): так вас увидит преподаватель.', ln: 'Фамилия', fn: 'Имя', nmNeed: 'Напишите фамилию и имя', none: 'Без класса (общие темы)', act: 'активен', pick: 'Выбрать', leave: 'Выйти', leaveC: n => `Выйти из класса «${n}»?`, mk: 'Создать класс', mkPh: 'Название, например: группа 101', jn: 'Присоединиться', jnPh: 'Код класса',
    code: 'Студенты присоединяются по этому коду', link: 'Копировать ссылку', tcode: 'Код для коллеги-преподавателя', tshow: 'Показать', fresh: 'Новые коды', freshC: 'Старые коды перестанут работать. Продолжить?',
    st: 'Студенты и результаты', copied: 'Скопировано', joined: n => `Вы в классе «${n}»`, made: n => `Класс «${n}» создан: дайте код студентам`, left: 'Вы вышли из класса',
    bad: 'Класса с таким кодом нет', lim: 'Сегодня вы уже создали максимум классов', fail: 'Не выполнено', needIn: 'Чтобы присоединиться к классу, сначала войдите', off: 'Классы ещё не включены.', offA: 'Классы ещё не включены: в Supabase → SQL Editor запустите весь файл supabase/schema.sql ещё раз (Run). После этого здесь появится «Создать класс».', hint: 'Режим преподавателя — для своего класса: Настройки → Создать класс.', frozen: 'Класс заморожен: темы не меняются, новые студенты не присоединяются. Включите его в панели класса.', frz: 'заморожен', jH: 'Присоединиться к классу', jP: 'Введите 6-значный код, который назвал преподаватель.', jIn: 'Сначала войдите через Google, затем введите код.', fr: 'Класс заморожен: присоединиться сейчас нельзя', cp: 'Панель класса ›', linkP: 'Отправьте ссылку студентам, а код назовите на занятии сами.', role: { teacher: 'преподаватель', student: 'студент' } },
  en: { h: 'My classes', p: 'Create a class: you become its teacher, open its topics yourself and give your students a code. If you are a student, join with the code from your teacher.',
    ren: '✏ Rename', renP: 'The new name of the class', del: '🗑 Delete the class', delC: n => `Delete the class “${n}”? Its students stay, without the class.`, delD: 'Class deleted', nmH: 'Surname and name', nmP: 'Before you join a class, write your surname and name (only once): your teacher sees you by this name.', ln: 'Surname', fn: 'Name', nmNeed: 'Write your surname and name', none: 'No class (shared topics)', act: 'active', pick: 'Choose', leave: 'Leave', leaveC: n => `Leave the class “${n}”?`, mk: 'Create a class', mkPh: 'Class name, e.g. Group 101', jn: 'Join', jnPh: 'Class code',
    code: 'Students join with this code', link: 'Copy the link', tcode: 'Code for a co-teacher', tshow: 'Show', fresh: 'New codes', freshC: 'The old codes will stop working. Go on?',
    st: 'Students and results', copied: 'Copied', joined: n => `You joined “${n}”`, made: n => `“${n}” is ready: give the code to your students`, left: 'You left the class',
    bad: 'There is no class with this code', lim: 'You have created the most classes allowed today', fail: 'Not done', needIn: 'Sign in first to join a class', off: 'Classes are not switched on yet.', offA: 'Classes are not switched on yet: in Supabase → SQL Editor, run the whole supabase/schema.sql again (Run). Then “Create a class” appears here.', hint: 'Teacher mode is for your own class: Settings → Create a class.', frozen: 'The class is frozen: its topics stay as they are and nobody new can join. Turn it back on in the class panel.', frz: 'frozen', jH: 'Join a class', jP: 'Type the 6-character code your teacher tells you.', jIn: 'Sign in with Google first, then type the code.', fr: 'This class is frozen: you cannot join it now', cp: 'Class panel ›', linkP: 'Send the link to your students; tell them the code yourself in class.', role: { teacher: 'teacher', student: 'student' } } };
const cu = k => CU[B.LANG][k];
const ACC = { sb: null, user: null, prof: null, cfg: null, timer: null, classes: [], mem: [], cls: null, ok: false, chan: null };
const isStaff = () => !!ACC.prof && (ACC.prof.role === 'teacher' || ACC.prof.role === 'admin');
const clsRole = c => { const m = c && ACC.mem.find(x => x.class_id === c.id); return m ? m.role : null; };
// teacher mode: a teacher of the active class, or (with no class) the site's own teacher or admin
const canTeach = () => !!ACC.prof && ACC.prof.role !== 'blocked' && (ACC.cls ? clsRole(ACC.cls) === 'teacher' && !ACC.cls.frozen : isStaff());
B.canTeach = () => !!ACC.sb && canTeach();
// the panel: a class teacher's class, the admin panel for staff, everyone else's own panel (admin.html shows each its own)
const adminHref = () => !ACC.user ? '' : ACC.cls && clsRole(ACC.cls) === 'teacher' ? 'admin.html?class=' + encodeURIComponent(ACC.cls.id) : 'admin.html';
const sbConf = () => { const c = window.MQ_CONFIG || {}; return c.supabaseUrl && c.supabaseAnonKey ? c : null; };

function accChip() {
  // the account menu's top part (app/shell.html #meM); the name is the menu's button
  let el = $('acctB'); const menu = $('meM') || document.querySelector('#left .lfoot .keys');
  if (!el && menu) { el = document.createElement('div'); el.id = 'acctB'; el.className = 'acct'; menu.prepend(el); }
  if (!el) return;
  const nm = ACC.prof ? (ACC.prof.full_name || ACC.prof.email) : '';
  el.innerHTML = (ACC.user ? `<a class="keyB" role="menuitem" href="login.html">👤 <span><span class="nm"></span><small class="em"></small></span></a>` : `<a class="keyB" role="menuitem" href="login.html?go=google&next=home">👤 <span>${au('signIn')}</span></a>`)
    + (adminHref() ? `<a class="keyB" role="menuitem" href="${adminHref()}">📊 <span>${au('admin')}</span></a>` : '');
  if (ACC.user) { el.querySelector('.nm').textContent = nm || '…'; el.querySelector('.em').textContent = (ACC.prof && ACC.prof.email) || ACC.user.email || ''; }
  const ml = $('meL'); if (ml) ml.textContent = ACC.user ? (nm.split(' ')[0] || '…') : au('signIn');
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
    + `<button class="gs" id="welS">${au('welS')}</button><small>${au('welN')}</small><a class="wb" id="welB" href="login.html?board=1">🖥 ${au('welB')}</a></div>`;
  $('welS').onclick = () => { try { sessionStorage.setItem('matqalqon-welcome', '1'); } catch (e) {} w.remove(); };
}
// the account part of the settings panel (app.js calls B.accPanel(el) when it opens)
B.accPanel = el => {
  if (!ACC.sb) return;
  if (!ACC.ready) { el.innerHTML = `<p>…</p>`; return; }   // drawn again once the account has loaded (accReady)
  if (!ACC.user) { el.innerHTML = `<p>${au('accIn')}</p><div class="acts"><a class="pri" href="login.html?go=google&next=home">${GLOGO}<span>${au('welG')}</span></a></div>`; return; }
  const role = ACC.prof ? ACC.prof.role : 'student', nm = (ACC.prof && ACC.prof.full_name) || ACC.user.email || '';
  el.innerHTML = `<div class="who"><div class="av"></div><div><b></b><span class="em"></span><br><span class="role"></span></div></div>`
    + `<div class="acts"><a href="login.html">👤 ${au('prof')}</a>${adminHref() ? `<a href="${adminHref()}">⚙ ${au('admin')}</a>` : ''}<button class="warn" id="setOut">${au('out')}</button></div>`;
  el.querySelector('.av').textContent = (nm.trim()[0] || '?').toUpperCase(); el.querySelector('.who b').textContent = nm;
  el.querySelector('.em').textContent = ACC.user.email || ''; el.querySelector('.role').textContent = (au('roles')[role] || role) + (ACC.cls ? ' · ' + ACC.cls.name + ' (' + cu('role')[clsRole(ACC.cls)] + ')' : '');
  if (ACC.ok && ACC.prof && ACC.prof.role !== 'blocked') classPanel(el);
  else if (ACC.prof && ACC.prof.role !== 'blocked') { const d = document.createElement('div'); d.className = 'cls'; d.innerHTML = `<h4>${cu('h')}</h4><p></p>`; d.querySelector('p').textContent = cu(ACC.prof.role === 'admin' ? 'offA' : 'off'); el.appendChild(d); }
  $('setOut').onclick = async () => { if (window.MQBoard && MQBoard.active()) { MQBoard.signOut(); return; }   // on a board: only this board's session
    try { await ACC.sb.auth.signOut(); } catch (e) {} try { ['matqalqon-v1', 'matqalqon-teacher'].forEach(k => localStorage.removeItem(k)); localStorage.setItem('matqalqon-gout', '1'); sessionStorage.removeItem('matqalqon-welcome'); } catch (e) {} location.reload(); };
};
function relabel() { accChip(); gate(); welcome(); }

// ---------- classes ----------
async function loadClasses() {
  ACC.ok = false; ACC.mem = []; ACC.classes = []; ACC.cls = null;
  if (!ACC.user) return;
  const { data: mem, error } = await ACC.sb.from('class_members').select('class_id,role').eq('user_id', ACC.user.id);
  if (error) return;   // supabase/schema.sql not run again yet: no classes, everything else as before
  ACC.ok = true; ACC.mem = mem || [];
  if (ACC.mem.length) { const { data } = await ACC.sb.from('classes').select('*'); ACC.classes = (data || []).filter(c => ACC.mem.some(m => m.class_id === c.id)); }
  const a = ACC.prof && ACC.prof.active_class;
  ACC.cls = ACC.classes.find(c => c.id === a) || null;
}
// the open topics and taught marks: the active class's, or the site's
function applyLocks() {
  const src = ACC.cls || ACC.cfg || {};
  lockSet(src.open || []); taughtSet(src.taught);
  if (LOCK.teacher && !canTeach()) { LOCK.teacher = false; try { localStorage.removeItem('matqalqon-teacher'); } catch (e) {} }
  renderList(); lockView(); relabel();
}
async function classRpc(fn, args, ok) {
  const { data, error } = await ACC.sb.rpc(fn, args);
  if (error) { const m = (error.message || '') + ''; B.toast(/no class/.test(m) ? cu('bad') : /frozen/.test(m) ? cu('fr') : /too many/.test(m) ? cu('lim') : cu('fail')); return null; }
  if (fn !== 'touch_last_seen') {
    const { data: prof } = await ACC.sb.from('profiles').select('*').eq('id', ACC.user.id).maybeSingle(); if (prof) ACC.prof = prof;
    await loadClasses(); applyLocks(); watchClass();
    if (ok) B.toast(ok(data)); if (!$('setP').hidden) renderSettings();
  }
  return data || true;
}
const joinCode = c => classRpc('join_class', { p_code: c }, d => cu('joined')(d && d.name || ''));
const joinLink = () => location.href.split(/[?#]/)[0] + '#join';   // no code in the link: the teacher tells it (owner, 2026-12-20)
function copyText(s) { const done = () => B.toast(cu('copied'));
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done, () => prompt('', s)); else prompt('', s); }
function classPanel(el) {
  const sec = document.createElement('div'); sec.className = 'cls';
  const act = ACC.cls, tch = act && clsRole(act) === 'teacher';
  sec.innerHTML = `<h4>${cu('h')}</h4><p>${cu('p')}</p>`
    + (act && tch ? `<div class="ccode"><small>${cu('code')}</small><b id="clsCode"></b>${act.frozen ? `<p class="frz">❄ ${cu('frozen')}</p>` : ''}<div class="acts"><button id="clsLink">🔗 ${cu('link')}</button><a class="pri" id="clsSt" href="">${cu('cp')}</a></div><div class="acts"><button id="clsNew">🔄 ${cu('fresh')}</button><button id="clsRen">${cu('ren')}</button>${act.owner === ACC.user.id ? `<button class="warn" id="clsDel">${cu('del')}</button>` : ''}</div><small>${cu('linkP')}</small></div>` : '')
    + `<div class="clist"><label class="crow"><input type="radio" name="clsA" value="" ${act ? '' : 'checked'}><span>${cu('none')}</span></label>`
    + ACC.classes.map((c, i) => `<label class="crow"><input type="radio" name="clsA" value="${i}" ${act && act.id === c.id ? 'checked' : ''}><span><b></b> <em>${cu('role')[clsRole(c)] || ''}${c.frozen ? ' · ❄ ' + cu('frz') : ''}</em></span>${clsRole(c) === 'student' ? `<button class="lv" data-i="${i}">${cu('leave')}</button>` : ''}</label>`).join('') + `</div>`
    + `<div class="cform"><input id="clsJ" maxlength="12" autocomplete="off" autocapitalize="characters" placeholder="${cu('jnPh')}"><button id="clsJB">${cu('jn')}</button></div>`
    + `<div class="cform"><input id="clsN" maxlength="60" placeholder="${B.esc(cu('mkPh'))}"><button class="pri" id="clsNB">＋ ${cu('mk')}</button></div>`;
  el.appendChild(sec);
  sec.querySelectorAll('.crow b').forEach((b, i) => b.textContent = ACC.classes[i].name);   // class names come from users: never markup
  if (act && tch) { $('clsCode').textContent = act.code; $('clsSt').href = adminHref(); $('clsLink').onclick = () => copyText(joinLink());
    // the class's codes and name, and deleting it, right here (teacher review 2026-12-22)
    $('clsNew').onclick = () => { if (confirm(cu('freshC'))) classRpc('new_codes', { c: act.id }, () => cu('fresh') + ' ✓'); };
    $('clsRen').onclick = async () => { const v = (prompt(cu('renP'), act.name) || '').trim().slice(0, 60); if (!v || v === act.name) return;
      const { error } = await ACC.sb.from('classes').update({ name: v }).eq('id', act.id); if (error) { B.toast(cu('fail')); return; } await classRpc('touch_last_seen', {}); act.name = v; await loadClasses(); applyLocks(); renderSettings(); };
    if ($('clsDel')) $('clsDel').onclick = () => { if (confirm(cu('delC')(act.name))) classRpc('delete_class', { c: act.id }, () => cu('delD')); }; }
  sec.querySelectorAll('input[name=clsA]').forEach(r => r.onchange = () => { const c = r.value === '' ? null : ACC.classes[+r.value]; classRpc('set_active_class', { c: c ? c.id : null }); });
  sec.querySelectorAll('.lv').forEach(b => b.onclick = e => { e.preventDefault(); const c = ACC.classes[+b.dataset.i]; if (confirm(cu('leaveC')(c.name))) classRpc('leave_class', { c: c.id }, () => cu('left')); });
  $('clsJB').onclick = () => { const v = $('clsJ').value.trim(); if (v) joinCode(v); };
  $('clsJ').onkeydown = e => { if (e.key === 'Enter') $('clsJB').click(); };
  $('clsNB').onclick = () => { const v = $('clsN').value.trim(); if (v) classRpc('create_class', { p_name: v }, d => cu('made')(d && d.name || v)); else $('clsN').focus(); };
  $('clsN').onkeydown = e => { if (e.key === 'Enter') $('clsNB').click(); };
}
// the join box: the link (…#join) opens it, the student types the code the teacher says
function joinBox() {
  let d = $('joinD'); if (!d) { d = document.createElement('div'); d.id = 'joinD'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); document.body.appendChild(d); }
  const ok = ACC.user && ACC.ok, needName = ok && ACC.prof && !ACC.prof.name_ok;   // surname and name are asked once, before the first class
  d.innerHTML = `<div class="lc"><button class="x" id="joinX" aria-label="✕">✕</button><div class="lci">👥</div><h3>${cu('jH')}</h3><p>${ok ? cu('jP') : ACC.user ? cu('off') : cu('jIn')}</p>`
    + (needName ? `<p class="nmP">${cu('nmP')}</p><input id="joinL" maxlength="40" autocomplete="family-name" placeholder="${cu('ln')}"><input id="joinF" maxlength="40" autocomplete="given-name" placeholder="${cu('fn')}">` : '')
    + (ok ? `<input id="joinC" maxlength="12" autocomplete="off" autocapitalize="characters" placeholder="${cu('jnPh')}"><button class="nextB" id="joinB">${cu('jn')} ›</button>`
      : ACC.user ? '' : `<a class="nextB" href="login.html?go=google&next=join">${au('welG')} ›</a>`) + `</div>`;
  $('joinX').onclick = () => d.remove();
  if (needName) { const [l0, ...f0] = ((ACC.prof && ACC.prof.full_name) || '').trim().split(/\s+/); $('joinL').value = ACC.prof.last_name || ''; $('joinF').value = ACC.prof.first_name || ''; if (!$('joinL').value && f0.length) { $('joinL').value = f0.join(' '); $('joinF').value = l0; } }
  if (ok) { const go = async () => { const v = $('joinC').value.trim();
      if (needName) { const ln = $('joinL').value.trim(), fn = $('joinF').value.trim(); if (!ln || !fn) { B.toast(cu('nmNeed')); (ln ? $('joinF') : $('joinL')).focus(); return; }
        if (!v) { $('joinC').focus(); return; } if (!(await saveName(ln, fn))) return; }
      if (!v) { $('joinC').focus(); return; } if (await joinCode(v)) d.remove(); };
    $('joinB').onclick = go; $('joinC').onkeydown = e => { if (e.key === 'Enter') go(); }; setTimeout(() => $('joinC').focus(), 0); }
}
// "Surname Name", once (supabase/schema.sql set_my_name); before the schema has it, the name alone is saved
async function saveName(ln, fn) {
  let { error } = await ACC.sb.rpc('set_my_name', { p_last: ln, p_first: fn });
  if (error) ({ error } = await ACC.sb.from('profiles').update({ full_name: (ln + ' ' + fn).slice(0, 80) }).eq('id', ACC.user.id));
  if (error) { B.toast(cu('fail')); return false; }
  Object.assign(ACC.prof, { last_name: ln, first_name: fn, full_name: ln + ' ' + fn, name_ok: true }); relabel(); return true;
}
B.joinBox = () => { if (ACC.sb) joinBox(); else openSettings(); };
// live: the teacher's changes to the active class reach the students at once
function watchClass() {
  if (ACC.chan || !ACC.ok) return;
  ACC.chan = ACC.sb.channel('classes').on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'classes' }, p => {
    const d = p.new || {}; if (!ACC.cls || d.id !== ACC.cls.id) return;
    Object.assign(ACC.cls, d);
    if (Array.isArray(d.open) && !LOCK.saving && !LOCK.pending) { lockSet(d.open); taughtSet(d.taught); }
  }).subscribe();
}
// MAT-3: a phone can lose the live channel without a sign (asleep, a new network), so every 6 s while the page is
// shown, and at once when it comes back, the open topics are read again; a change shows within 10 s without a reload
const LIVE = { last: '', t: 0 };
async function pollLocks() {
  if (!ACC.sb || document.hidden || LOCK.saving || LOCK.pending) return;
  const r = ACC.cls ? await ACC.sb.from('classes').select('id,open,taught').eq('id', ACC.cls.id).maybeSingle()
                    : await ACC.sb.from('site_config').select('*').eq('id', 1).maybeSingle();
  const d = r && !r.error && r.data; if (!d || !Array.isArray(d.open) || LOCK.saving || LOCK.pending) return;
  const k = JSON.stringify([d.open, d.taught || null]); if (k === LIVE.last) return; LIVE.last = k;
  if (ACC.cls) { if (!ACC.cls || d.id !== ACC.cls.id) return; Object.assign(ACC.cls, d); } else { ACC.cfg = Object.assign({}, ACC.cfg, d); gate(); }
  if (JSON.stringify([...LOCK.open].sort()) !== JSON.stringify([...d.open].sort())) lockSet(d.open);
  if (Array.isArray(d.taught) && JSON.stringify([...(LOCK.taught || [])].sort()) !== JSON.stringify([...d.taught].sort())) taughtSet(d.taught);
}
function watchLocks() {
  if (LIVE.t) return;
  const go = () => pollLocks().catch(() => {});
  LIVE.t = setInterval(go, 6000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) go(); });
  window.addEventListener('online', go); window.addEventListener('focus', go);
}
// a join link (…#join): opens the join box; a signed-out visitor signs in first and comes back to it
async function pendingJoin() {
  let want = /^#join\b/.test(location.hash);
  if (want) history.replaceState(null, '', location.href.split('#')[0]);
  try { if (want) sessionStorage.setItem('matqalqon-join', '1'); else want = !!sessionStorage.getItem('matqalqon-join'); } catch (e) {}
  if (!want) return;
  if (ACC.user) try { sessionStorage.removeItem('matqalqon-join'); } catch (e) {}
  joinBox();
}

// mimics the claude.ai db interface used by saveLocks() and the 🔑 button in app.js
const SBDB = { doc: p => ({ set: async d => {
  if (p === 'config/teacher') { if (!canTeach()) throw new Error('not a teacher'); return; }
  if (p === 'config/locks' && ACC.cls) {
    const { data, error } = await ACC.sb.from('classes').update({ open: d.open, taught: d.taught || [] }).eq('id', ACC.cls.id).select('id');
    if (error || !data || !data.length) throw error || new Error('not saved');
    ACC.cls.open = d.open; ACC.cls.taught = d.taught || []; return; }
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

// the same rule as app/web/common.js: this browser's last Google account signs back in once per tab, unless it was signed out by hand
const autoSignIn = () => { try { if (!localStorage.getItem('matqalqon-gacct') || localStorage.getItem('matqalqon-gout') || sessionStorage.getItem('matqalqon-auto')) return false; sessionStorage.setItem('matqalqon-auto', '1'); return true; } catch (e) { return false; } };
async function accountLocks() {
  const c = sbConf(); if (!c) return false;
  try {
    const { createClient } = await import('@supabase/supabase-js');
    ACC.sb = createClient(c.supabaseUrl, c.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
    if (window.MQBoard) MQBoard.start(() => ACC.sb.auth.signOut({ scope: 'local' }));   // a board session: 85 minutes, then signed out (app/web/board.js)
    const { data: cfg, error } = await ACC.sb.from('site_config').select('*').eq('id', 1).single();   // open, require_login and (newer schema) taught
    if (error || !cfg) return false;
    ACC.cfg = cfg; LOCK.db = SBDB;
    const { data: { session } } = await ACC.sb.auth.getSession();
    ACC.user = session ? session.user : null;
    if (ACC.user) {
      if (!(window.MQBoard && MQBoard.active())) try { localStorage.setItem('matqalqon-gacct', ACC.user.email || ''); localStorage.removeItem('matqalqon-gout'); } catch (e) {}   // remember this browser's account (also for sign-ins made before this existed); never on a classroom board
      const { data: prof } = await ACC.sb.from('profiles').select('*').eq('id', ACC.user.id).maybeSingle();
      ACC.prof = prof || null;
      ACC.sb.rpc('touch_last_seen').then(() => {}, () => {});
      if (ACC.prof && ACC.prof.role !== 'blocked') await loadClasses().catch(() => {});
    } else if (location.protocol !== 'file:' && autoSignIn()) { location.replace('login.html?go=google&next=' + (location.hash.startsWith('#join') ? 'join' : 'home')); return false; }   // the session ran out: this browser's Google account signs back in
    applyLocks(); watchClass(); watchLocks();
    // a teacher of the active class is in teacher mode from the start (unless they turned it off by hand)
    if (canTeach() && localStorage.getItem('matqalqon-teacher') !== '0') { LOCK.teacher = true; renderList(); lockView(); }
    pendingJoin().catch(() => {});
    window.addEventListener('hashchange', () => { if (/^#join\b/.test(location.hash)) pendingJoin().catch(() => {}); });
    if (ACC.user && ACC.prof && ACC.prof.role !== 'blocked') syncProgress().catch(() => {});
    const orig = $('keyB').onclick;   // the 🔑 button: signed-out visitors go to the sign-in page first
    $('keyB').onclick = () => {
      if (!LOCK.teacher && !ACC.user) { location.href = 'login.html?next=teacher'; return; }
      if (!LOCK.teacher && ACC.ok && ACC.cls && ACC.cls.frozen && clsRole(ACC.cls) === 'teacher') { B.toast(cu('frozen')); return; }
      if (!LOCK.teacher && ACC.ok && !canTeach()) { B.toast(cu('hint')); openSettings(); return; }   // anyone can teach: their own class
      return orig(); };
    ACC.sb.channel('site_config').on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'site_config' }, p => {
      const d = p.new || {}; ACC.cfg = Object.assign({}, ACC.cfg, d);
      if (!ACC.cls && Array.isArray(d.open) && !LOCK.saving && !LOCK.pending) { lockSet(d.open); taughtSet(d.taught); }
      gate();
    }).subscribe();
    document.querySelector('.lang').addEventListener('click', () => setTimeout(relabel, 0));
    ACC.ready = true; accReady();
    if (ACC.user && ACC.ok) watchHomework();
    return true;
  } catch (e) { ACC.ready = true; accReady(); return false; }
}

// the home page and settings wait for the account (teacher review 2026-12-22: two different home pages and settings
// were the same page drawn before and after the sign-in had loaded); drawn again once it has
function accReady() { try { if (!$('homeP').hidden) renderHome(); if (!$('setP').hidden) renderSettings(); } catch (e) {} }
// a new homework of one of my classes: a toast with the link, and a notification while the site is open
function watchHomework() {
  const mine = new Set(ACC.mem.filter(m => m.role === 'student').map(m => m.class_id)); if (!mine.size) return;
  ACC.sb.channel('hw-app').on('postgres_changes', { event: '*', schema: 'public', table: 'homeworks' }, p => {
    const n = p.new || {}; if (!mine.has(n.class_id) || n.status !== 'posted' || (p.old && p.old.status === 'posted')) return;
    const msg = '📚 ' + au('hwNew') + ': ' + (n.title || ''); B.toast(msg);
    try { if (window.Notification && Notification.permission === 'granted') new Notification('MatQalqon', { body: msg }); } catch (e) {}
  }).subscribe();
}
