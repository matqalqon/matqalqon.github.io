// ===== shared by login.html and admin.html (inlined by build/build_site.py, after app/web/board.js) =====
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
// the loading card (owner, 2026-12-21: the error text showed for a moment before every page load): study icons circle a ring;
// each icon is placed with left/top, because its own upright-keeping spin animation replaces any transform (2026-12-25: they sat in one clump)
const LOADW = { uz: 'Yuklanmoqda…', ru: 'Загрузка…', en: 'Loading…' };
function spinner() {
  if (window.MQLOAD) return MQLOAD.html('acct');   // the pages' own loading drawing (app/web/loader.js)
  if (!document.getElementById('mqSpinCss')) { const st = document.createElement('style'); st.id = 'mqSpinCss';
    st.textContent = '.mqspin{display:flex;flex-direction:column;align-items:center;gap:14px;padding:34px 10px;color:#6b7686;font-size:14px}.mqspin .rg{position:relative;width:96px;height:96px;animation:mqrot 2.4s linear infinite}'
      + '.mqspin .rg::before{content:"";position:absolute;inset:14px;border-radius:50%;border:4px solid #e6ebf0;border-top-color:#19c29f;animation:mqrot 1s linear infinite reverse}'
      + '.mqspin .rg i{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px;display:grid;place-items:center;font-style:normal;font-size:20px;animation:mqrot 2.4s linear infinite reverse}'
      + '@keyframes mqrot{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.mqspin .rg,.mqspin .rg::before,.mqspin .rg i{animation-duration:6s}}';
    document.head.appendChild(st); }
  const ic = ['📚', '∫', '🧬', '✏️', '🔬'];
  return `<div class="mqspin" role="status"><div class="rg">${ic.map((c, k) => { const a = k / ic.length * 2 * Math.PI; return `<i style="left:calc(50% + ${Math.round(Math.cos(a) * 40)}px);top:calc(50% + ${Math.round(Math.sin(a) * 40)}px)">${c}</i>`; }).join('')}</div><span>${LOADW[LANG] || LOADW.uz}</span></div>`;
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
// the AI helper of the biology pages: the same assistants as the maths lessons (ChatGPT, Claude, Gemini, Perplexity,
// DeepSeek, Grok), the student's own pick ("my AI", matqalqon-ai, shared with the maths app) first; the question opens
// ready in the ones that take it in the address, and is copied for the others
const AIP = [['ChatGPT', 'https://chatgpt.com/?q=', false], ['Claude', 'https://claude.ai/new?q=', false], ['Gemini', 'https://gemini.google.com/app', true],
  ['Perplexity', 'https://www.perplexity.ai/search?q=', false], ['DeepSeek', 'https://chat.deepseek.com/', true], ['Grok', 'https://grok.com/?q=', false]];
const AIT = {
  uz: { t: '🤖 AI yordamchi', q: 'Savolingiz', mine: "Mening AI'm (belgilang):", pick: 'Siz tanlagan', ready: 'savol tayyor ochiladi', copy: "nusxalab ochadi — joylashtiring",
    copied: "Savol nusxalandi. Ochilgan oynada maydonni bosib turing va «Joylashtirish»ni tanlang.", close: 'Yopish' },
  ru: { t: '🤖 ИИ-помощник', q: 'Ваш вопрос', mine: 'Мой ИИ (отметьте):', pick: 'Ваш выбор', ready: 'открывается с вопросом', copy: 'копирует и открывает — вставьте',
    copied: 'Вопрос скопирован. В открывшемся окне нажмите и удерживайте поле ввода, затем выберите «Вставить».', close: 'Закрыть' },
  en: { t: '🤖 AI helper', q: 'Your question', mine: 'My AI (tap to mark):', pick: 'Your pick', ready: 'opens with the question', copy: 'copies and opens — paste it',
    copied: 'Question copied. In the window that opens, press and hold the text box and choose "Paste".', close: 'Close' } };
function copyText(s) {
  try { if (window.Android && Android.copy) { Android.copy(s); return; } } catch (e) {}
  try { if (navigator.clipboard) { navigator.clipboard.writeText(s).catch(() => {}); return; } } catch (e) {}
  const a = document.createElement('textarea'); a.value = s; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) {} a.remove();
}
function aiSheet(question) {
  const T = AIT[LANG]; let mine = ''; try { mine = localStorage.getItem('matqalqon-ai') || ''; } catch (e) {}
  let el = $('aiSheet');
  if (!el) { el = document.createElement('div'); el.id = 'aiSheet'; document.body.appendChild(el);
    const st = document.createElement('style'); st.textContent = `#aiSheet{position:fixed;inset:0;z-index:50;display:grid;place-items:center;background:rgba(10,14,24,.5);padding:12px}
#aiSheet>div{background:#fff;color:#1d2433;border-radius:18px;max-width:520px;width:100%;max-height:92vh;overflow:auto;padding:16px 16px 18px;box-shadow:0 20px 60px rgba(0,0,0,.3);font:14px/1.4 system-ui,sans-serif}
#aiSheet h3{margin:0 0 10px;font-size:18px;display:flex;justify-content:space-between;align-items:center}#aiSheet h3 button{border:1px solid #dde3ec;background:#fff;border-radius:10px;padding:4px 10px;font-size:14px}
#aiSheet textarea{width:100%;box-sizing:border-box;min-height:84px;border:1px solid #dde3ec;border-radius:12px;padding:10px;font:inherit;resize:vertical}
#aiSheet .lb{margin:12px 0 6px;font-size:12.5px;color:#5b6577;font-weight:600}#aiSheet .my{display:flex;flex-wrap:wrap;gap:6px}
#aiSheet .my button{border:1px solid #dde3ec;background:#fff;border-radius:999px;padding:5px 11px;font:600 13px system-ui}#aiSheet .my button.on{background:#0e8a73;border-color:#0e8a73;color:#fff}
#aiSheet .pv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}#aiSheet .pv a{display:block;border:1px solid #dde3ec;border-radius:12px;padding:9px 11px;text-decoration:none;color:inherit;font-weight:700}
#aiSheet .pv a.on{border-color:#0e8a73;background:#eaf7f3}#aiSheet .pv a b{font-size:11px;color:#0e8a73;margin-left:6px}#aiSheet .pv small{display:block;font-weight:400;color:#5b6577;font-size:11.5px}
#aiSheet .msg{margin-top:10px;font-size:12.5px;color:#0e8a73;min-height:1em}`; document.head.appendChild(st); }
  el.innerHTML = `<div role="dialog" aria-label="${esc(T.t)}"><h3>${esc(T.t)}<button data-aix aria-label="${esc(T.close)}">✕</button></h3>
    <div class="lb">${esc(T.q)}</div><textarea id="aiSQ"></textarea><div class="lb">${esc(T.mine)}</div><div class="my" id="aiSM"></div><div class="pv" id="aiSP"></div><div class="msg" id="aiSMsg"></div></div>`;
  $('aiSQ').value = question;
  const links = () => {
    const q = $('aiSQ').value.trim() || question, order = AIP.map((x, i) => i).sort((a, b) => (AIP[b][0] === mine) - (AIP[a][0] === mine));
    $('aiSM').innerHTML = AIP.map(([n]) => `<button data-n="${esc(n)}" class="${n === mine ? 'on' : ''}">${esc(n)}</button>`).join('');
    $('aiSP').innerHTML = order.map(i => { const [n, url, cp] = AIP[i];
      return `<a href="${esc(cp ? url : url + encodeURIComponent(q))}" target="_blank" rel="noopener" data-i="${i}" class="${n === mine ? 'on' : ''}">${esc(n)}${n === mine ? `<b>${esc(T.pick)}</b>` : ''}<small>${esc(cp ? T.copy : T.ready)}</small></a>`; }).join('');
  };
  links(); el.style.display = 'grid';
  if (!aiSheet.esc) { aiSheet.esc = true; document.addEventListener('keydown', e => { const x = $('aiSheet'); if (e.key === 'Escape' && x && x.style.display !== 'none') x.style.display = 'none'; }); }
  $('aiSQ').oninput = links;
  el.onclick = e => {
    if (e.target === el || e.target.closest('[data-aix]')) { el.style.display = 'none'; return; }
    const b = e.target.closest('#aiSM button'); if (b) { mine = mine === b.dataset.n ? '' : b.dataset.n; try { localStorage.setItem('matqalqon-ai', mine); } catch (_) {} links(); return; }
    const a = e.target.closest('#aiSP a'); if (a) { copyText($('aiSQ').value.trim() || question); $('aiSMsg').textContent = AIP[+a.dataset.i][2] ? T.copied : ''; }
  };
}
// ---------- the biology and history explorers (owner, 2026-12-22) ----------
// a topic that was opened counts as seen for the home page's progress ('bio:<course>.<k>', 'hist:<course>.<k>')
function seenSubMark(id) { try { const s = JSON.parse(localStorage.getItem('matqalqon-seen-sub') || '{}') || {}; if (!s[id]) { s[id] = 1; localStorage.setItem('matqalqon-seen-sub', JSON.stringify(s)); } } catch (e) {} }
// the teacher's closed topics: the active class's list (or the site's), where a closed biology/history topic is 'x:<id>';
// a teacher of the class (or the site's teacher/admin without a class) sees every topic and a note that it is closed for students
const SUBLK = { closed: new Set(), teacher: false };
const LKW = { uz: ['Bu mavzu hali yopiq', "O'qituvchi uni darsda ochadi. Hozircha ochiq mavzularni takrorlang.", "🔒 Talabalar uchun yopiq (panelda ochiladi)"],
  ru: ['Эта тема пока закрыта', 'Преподаватель откроет её на занятии. А пока повторите открытые темы.', '🔒 Закрыта для студентов (открывается в панели)'],
  en: ['This topic is still closed', 'Your teacher opens it in class. Meanwhile, review the open topics.', '🔒 Closed for students (open it in the panel)'] };
const subClosed = id => SUBLK.closed.has('x:' + id);
function lockCardHtml(id) {
  if (!subClosed(id)) return '';
  const w = LKW[LANG] || LKW.uz;
  return SUBLK.teacher ? `<div class="lkTeach">${esc(w[2])}</div>` : `<div class="lkCard"><div style="font-size:42px">🔒</div><h3>${esc(w[0])}</h3><p>${esc(w[1])}</p></div>`;
}
async function subjectLocks(onChange) {
  if (!document.getElementById('lkCss')) { const st = document.createElement('style'); st.id = 'lkCss';
    st.textContent = '.lkCard{max-width:420px;margin:40px auto;text-align:center;background:#fff;border:1px solid #e3e8ef;border-radius:20px;padding:26px 22px;box-shadow:0 12px 34px rgba(16,24,40,.08)}.lkCard h3{margin:8px 0 6px}.lkCard p{color:#5b6577;margin:0}'
      + '.lkTeach{display:inline-block;margin:0 0 8px;padding:5px 12px;border-radius:999px;background:#fff4e5;color:#9a5b00;font-weight:700;font-size:12.5px}'; document.head.appendChild(st); }
  const sb = await client(); if (!sb) return;
  try {
    const { data: { session } } = await sb.auth.getSession(); const user = session && session.user;
    let open = null, prof = null, role = null;
    if (user) { const r = await sb.from('profiles').select('role,active_class').eq('id', user.id).maybeSingle(); prof = r.data; }
    if (prof && prof.active_class) {
      const c = await sb.from('classes').select('open').eq('id', prof.active_class).maybeSingle(); if (c.data) open = c.data.open;
      const m = await sb.from('class_members').select('role').eq('class_id', prof.active_class).eq('user_id', user.id).maybeSingle(); role = m.data && m.data.role;
      SUBLK.teacher = role === 'teacher';
    }
    if (!open) { const c = await sb.from('site_config').select('open').eq('id', 1).maybeSingle(); if (c.data) open = c.data.open; SUBLK.teacher = !!prof && ['teacher', 'admin'].includes(prof.role); }
    SUBLK.closed = new Set((open || []).filter(x => typeof x === 'string' && x.startsWith('x:')));
    onChange && onChange();
  } catch (e) {}
}
// a board session (app/web/board.js) runs on every page: it signs out only this board's session (scope local), not the teacher's phone
if (window.MQBoard) MQBoard.start(async () => { const sb = await client(); if (sb) await sb.auth.signOut({ scope: 'local' }); });
