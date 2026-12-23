// ===== board sessions (owner, 2026-12-23) =====
// A teacher signs in on a classroom board with email + board code (login.html) instead of Google. That sign-in is a session
// of 85 minutes: a pill in the corner shows the time left and "Sign out"; popups warn when 10, 5 and 1 minutes are left;
// at the end the board signs out by itself, so the next teacher never lands in this account. Inlined into the app
// (index.html) and every page that uses app/web/common.js; the state is one localStorage key, so it holds across pages.
window.MQBoard = (() => {
  const KEY = 'matqalqon-board', MIN = 85, WARN = [10, 5, 1];
  const W = {
    uz: { pill: 'Doska sessiyasi', min: 'daq', out: 'Chiqish', ok: 'Tushunarli', now: 'Hozir chiqish',
      warnH: m => `Sessiya tugashiga ${m} daqiqa qoldi`, warnP: t => `Soat ${t} da bu doskadan avtomatik chiqasiz. Kerak bo'lsa, keyin email va kod bilan qayta kiring.`,
      endH: 'Sessiya tugadi', endP: "85 daqiqa o'tdi: bu doskadan chiqdingiz. Darsni davom ettirish uchun email va kod bilan qayta kiring.", again: 'Qayta kirish' },
    ru: { pill: 'Сеанс на доске', min: 'мин', out: 'Выйти', ok: 'Понятно', now: 'Выйти сейчас',
      warnH: m => `До конца сеанса ${m} мин`, warnP: t => `В ${t} вы автоматически выйдете с этой доски. Если нужно, потом войдите снова по email и коду.`,
      endH: 'Сеанс окончен', endP: 'Прошло 85 минут: вы вышли с этой доски. Чтобы продолжить занятие, войдите снова по email и коду.', again: 'Войти снова' },
    en: { pill: 'Board session', min: 'min', out: 'Sign out', ok: 'Got it', now: 'Sign out now',
      warnH: m => `${m} minute${m === 1 ? '' : 's'} left in your session`, warnP: t => `At ${t} this board signs you out by itself. If you need more time, sign in again with your email and code.`,
      endH: 'Your session has ended', endP: '85 minutes have passed: you are signed out of this board. To go on teaching, sign in again with your email and code.', again: 'Sign in again' } };
  const lang = () => { try { const l = localStorage.getItem('matqalqon-lang'); return W[l] ? l : 'uz'; } catch (e) { return 'uz'; } };
  const w = (k, a) => { const v = W[lang()][k]; return typeof v === 'function' ? v(a) : v; };
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const put = v => { try { v ? localStorage.setItem(KEY, JSON.stringify(v)) : localStorage.removeItem(KEY); } catch (e) {} };
  const hhmm = ms => { const d = new Date(ms); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  let signOutFn = null, tick = null, pill = null, ending = false, on = false;

  function css() {
    if (document.getElementById('mqbCss')) return;
    const st = document.createElement('style'); st.id = 'mqbCss';
    st.textContent = '#mqbPill{position:fixed;left:12px;bottom:12px;z-index:90;display:flex;align-items:center;gap:8px;background:#1d2433;color:#fff;border-radius:999px;padding:6px 6px 6px 14px;font:700 14px Outfit,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25)}'
      + '#mqbPill.low{background:#b4232a}#mqbPill button{border:0;border-radius:999px;padding:8px 14px;font:800 14px Outfit,system-ui,sans-serif;background:#fff;color:#1d2433;cursor:pointer}'
      + '#mqbPop{position:fixed;inset:0;z-index:95;display:grid;place-items:center;background:rgba(10,14,24,.55);padding:16px}'
      + '#mqbPop>div{background:#fff;color:#1d2433;border-radius:22px;max-width:460px;width:100%;padding:24px;text-align:center;font:16px/1.45 Outfit,system-ui,sans-serif;box-shadow:0 24px 60px rgba(0,0,0,.35)}'
      + '#mqbPop .ic{font-size:46px}#mqbPop h3{margin:6px 0 8px;font-size:22px}#mqbPop p{margin:0 0 18px;color:#4b5466}'
      + '#mqbPop .bt{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}#mqbPop button{border:1px solid #dde3ec;background:#fff;color:#1d2433;border-radius:14px;padding:12px 20px;font:800 16px Outfit,system-ui,sans-serif;cursor:pointer;min-width:140px}'
      + '#mqbPop button.pri{background:#13a58a;border-color:#13a58a;color:#fff}';
    document.head.appendChild(st);
  }
  // a popup: big enough to read and tap on a classroom board
  function pop(icon, title, text, buttons) {
    css(); let el = document.getElementById('mqbPop'); if (el) el.remove();
    el = document.createElement('div'); el.id = 'mqbPop'; el.setAttribute('role', 'alertdialog'); el.setAttribute('aria-modal', 'true');
    const box = document.createElement('div'), ic = document.createElement('div'), h = document.createElement('h3'), p = document.createElement('p'), bt = document.createElement('div');
    ic.className = 'ic'; ic.textContent = icon; h.textContent = title; p.textContent = text; bt.className = 'bt';
    buttons.forEach(([label, fn, pri]) => { const b = document.createElement('button'); b.textContent = label; if (pri) b.className = 'pri'; b.onclick = () => { el.remove(); fn && fn(); }; bt.appendChild(b); });
    box.append(ic, h, p, bt); el.appendChild(box); document.body.appendChild(el);
    const first = bt.querySelector('.pri') || bt.firstChild; if (first) first.focus();
  }
  function draw(left) {
    css();
    if (!pill) { pill = document.createElement('div'); pill.id = 'mqbPill'; pill.innerHTML = '<span></span><button type="button"></button>'; document.body.appendChild(pill);
      pill.querySelector('button').onclick = () => end(true); }
    const m = Math.max(1, Math.ceil(left / 60000));
    pill.querySelector('span').textContent = '🖥 ' + w('pill') + ' · ' + m + ' ' + w('min');
    pill.querySelector('button').textContent = w('out');
    pill.classList.toggle('low', left <= 10 * 60000);
  }
  // the account's data on this device goes: the Supabase session, the progress copy, teacher mode, the remembered Google account
  function clearLocal() {
    try {
      Object.keys(localStorage).filter(k => /^sb-.*-auth-token/.test(k)).forEach(k => localStorage.removeItem(k));
      ['matqalqon-v1', 'matqalqon-teacher', 'matqalqon-gacct'].forEach(k => localStorage.removeItem(k));
      localStorage.setItem('matqalqon-gout', '1');   // no automatic Google sign-in on this board afterwards
      sessionStorage.removeItem('matqalqon-welcome');
    } catch (e) {}
  }
  // the session ends: by the clock, or by "Sign out". Only this board's session is signed out, not the teacher's phone.
  async function end(manual) {
    if (ending) return; ending = true; put(null); clearInterval(tick);
    try { if (signOutFn) await signOutFn(); } catch (e) {}
    clearLocal(); if (pill) { pill.remove(); pill = null; }
    if (manual) { location.href = 'index.html'; return; }
    pop('⏰', w('endH'), w('endP'), [[w('again'), () => { location.href = 'login.html?board=1'; }, 1], [w('ok'), () => { location.href = 'index.html'; }]]);
  }
  function check() {
    if (ending || document.visibilityState === 'hidden') return;   // a warning counts only when it can be seen
    const s = get();
    if (!s) { if (pill) { pill.remove(); pill = null; location.reload(); } return; }   // signed out in another tab
    const left = s.until - Date.now();
    if (left <= 0) { end(false); return; }
    // the warnings at 10, 5 and 1 minutes; a page opened late shows only the latest one it has passed
    const due = WARN.filter(k => left <= k * 60000 && !(s.warned || []).includes(k));
    if (due.length) { s.warned = [...new Set([...(s.warned || []), ...due])]; put(s); const k = Math.min(...due);
      pop('⏳', w('warnH', k), w('warnP', hhmm(s.until)), [[w('ok'), null, 1], [w('now'), () => end(true)]]); }
    draw(left);
  }
  return {
    MIN,
    active: () => { const s = get(); return !!(s && s.until > Date.now()); },
    // login.html, after an email + code sign-in
    begin: () => put({ until: Date.now() + MIN * 60000, warned: [] }),
    // a Google sign-in is a personal device, not a board
    clear: () => put(null),
    signOut: () => end(true),
    // every page calls this once it has a way to sign out (a Supabase client); without a board session it does nothing
    start(signOut) {
      signOutFn = signOut || signOutFn;
      if (on || !get()) return; on = true;
      check(); tick = setInterval(check, 5000);
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });   // a board that slept: check at once on waking (not while a page closes: its popup would never be seen)
      window.addEventListener('storage', e => { if (e.key === KEY) check(); });
    } };
})();
