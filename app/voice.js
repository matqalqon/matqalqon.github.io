// ===== voice: ask by voice, hear answers and explanations (UZ / RU / EN); paste or drop screenshots =====
const VL = { uz: 'uz-UZ', ru: 'ru-RU', en: 'en-US' };
const VS = {
 uz: { ask: 'Ovozli savol', stop: "Gapiring… (to'xtatish)", expl: 'Mavzuni ovozda tushuntir', auto: "Javoblarni ovoz bilan o'qish", listen: 'Tinglash', stopS: "To'xtatish",
   paste: "Skrinshot: Ctrl+V bilan qo'ying, shu oynaga tashlang yoki «Rasm» tugmasi bilan tanlang; keyin «Yuborish».", drop: 'Rasmni shu yerga tashlang',
   send: 'Yuborish', rm: 'Olib tashlash', many: 'Ko\'pi bilan 6 ta rasm', opened: n => `${n} ochildi: savol tayyor.`, imgCopied: n => `Skrinshot nusxalandi: ${n} oynasida Ctrl+V bosing.`, attach: n => `So'rov nusxalandi: ${n} oynasiga qo'ying va skrinshotni biriktiring.`, attach2: n => `${n} savol bilan ochildi: skrinshotni o'sha yerda biriktiring.`, other: "Boshqa AI kerak bo'lsa, pastda «Mening AI» dan belgilang.",
   noMic: "Bu brauzerda ovozli kiritish yo'q. Chrome yoki Edge'da oching yoki klaviaturadagi mikrofon tugmasidan foydalaning.",
   noUz: "Bu qurilmada o'zbekcha ovoz topilmadi. Microsoft Edge brauzerida o'zbekcha ovoz (Madina, Sardor) bor — o'sha yerda oching.",
   heard: 'Eshitildi:', explQ: t => `"${t}" mavzusini ovoz bilan o'qib berish uchun tushuntir: oddiy so'zlar, qisqa gaplar, formulalarni so'z bilan ayt (masalan, "x kvadrat"), bitta hayotiy misol. 120 so'zdan oshmasin.`,
   frac: "bo'lingan", sqrt: 'ildiz', p2: 'kvadrat', p3: 'kub', pw: 'darajasi', eq: 'teng', to: 'intiladi', inf: 'cheksizlik', int: 'integral', iint: 'ikki karrali integral', iiint: 'uch karrali integral', oint: 'yopiq integral', sum: "yig'indi", lim: 'limit', mul: "ko'paytirilgan", minus: 'minus', plus: 'plyus', approx: 'taxminan', le: 'kichik yoki teng', ge: 'katta yoki teng', ne: 'teng emas', prime: 'shtrix', partial: 'xususiy', ln: 'natural logarifm', sin: 'sinus', cos: 'kosinus', tan: 'tangens', from: 'dan', upto: 'gacha', pm: 'plyus-minus' },
 ru: { ask: 'Голосовой вопрос', stop: 'Говорите… (стоп)', expl: 'Объяснить тему голосом', auto: 'Читать ответы вслух', listen: 'Слушать', stopS: 'Стоп',
   paste: 'Скриншот: вставьте через Ctrl+V, перетащите в это окно или выберите кнопкой «Фото»; затем «Отправить».', drop: 'Отпустите картинку здесь',
   send: 'Отправить', rm: 'Убрать', many: 'Не больше 6 картинок', opened: n => `Открыт ${n}: вопрос готов.`, imgCopied: n => `Скриншот скопирован: нажмите Ctrl+V в окне ${n}.`, attach: n => `Запрос скопирован: вставьте его в ${n} и прикрепите скриншот.`, attach2: n => `${n} открыт с вопросом: прикрепите скриншот там.`, other: 'Нужен другой ИИ — отметьте его ниже в «Мой ИИ».',
   noMic: 'В этом браузере нет голосового ввода. Откройте в Chrome или Edge или используйте микрофон на клавиатуре.',
   noUz: 'Нет узбекского голоса на этом устройстве. В браузере Microsoft Edge есть узбекские голоса (Madina, Sardor).',
   heard: 'Услышано:', explQ: t => `Объясни тему «${t}» для чтения вслух: простые слова, короткие предложения, формулы словами (например, «икс в квадрате»), один пример из жизни. Не больше 120 слов.`,
   frac: 'делить на', sqrt: 'корень из', p2: 'в квадрате', p3: 'в кубе', pw: 'в степени', eq: 'равно', to: 'стремится к', inf: 'бесконечность', int: 'интеграл', iint: 'двойной интеграл', iiint: 'тройной интеграл', oint: 'интеграл по контуру', sum: 'сумма', lim: 'предел', mul: 'умножить на', minus: 'минус', plus: 'плюс', approx: 'примерно', le: 'меньше или равно', ge: 'больше или равно', ne: 'не равно', prime: 'штрих', partial: 'частная', ln: 'натуральный логарифм', sin: 'синус', cos: 'косинус', tan: 'тангенс', from: 'от', upto: 'до', pm: 'плюс-минус' },
 en: { ask: 'Ask by voice', stop: 'Listening… (stop)', expl: 'Explain the topic aloud', auto: 'Read answers aloud', listen: 'Listen', stopS: 'Stop',
   paste: 'Screenshot: paste with Ctrl+V, drop it on this window, or pick it with the Photo button; then Send.', drop: 'Drop the image here',
   send: 'Send', rm: 'Remove', many: 'At most 6 images', opened: n => `${n} is open with your question.`, imgCopied: n => `Screenshot copied: press Ctrl+V in ${n}.`, attach: n => `Request copied: paste it in ${n} and attach the screenshot.`, attach2: n => `${n} is open with your question: attach the screenshot there.`, other: 'For another AI, mark it below under “My AI”.',
   noMic: 'This browser has no voice input. Open the app in Chrome or Edge, or use the microphone on your keyboard.',
   noUz: 'No Uzbek voice on this device. Microsoft Edge has Uzbek voices (Madina, Sardor).',
   heard: 'Heard:', explQ: t => `Explain "${t}" so it can be read aloud: simple words, short sentences, formulas in words (e.g. "x squared"), one real-life example. At most 120 words.`,
   frac: 'over', sqrt: 'square root of', p2: 'squared', p3: 'cubed', pw: 'to the power', eq: 'equals', to: 'tends to', inf: 'infinity', int: 'integral', iint: 'double integral', iiint: 'triple integral', oint: 'closed integral', sum: 'sum', lim: 'limit', mul: 'times', minus: 'minus', plus: 'plus', approx: 'approximately', le: 'less than or equal to', ge: 'greater than or equal to', ne: 'not equal to', prime: 'prime', partial: 'partial', ln: 'natural log', sin: 'sine', cos: 'cosine', tan: 'tangent', from: 'from', upto: 'to', pm: 'plus or minus' } };
const vs = k => VS[B.LANG][k];

// LaTeX / markdown -> words that a voice can read
function speakable(s) {
  const W = VS[B.LANG], dec = B.LANG === 'en' ? '.' : ',';
  const math = m => { let t = m;
    for (let i = 0; i < 6; i++) t = t.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, ` ($1) ${W.frac} ($2) `);
    t = t.replace(/\\sqrt\[([^\]]*)\]\{([^{}]*)\}/g, ` $1 ${W.sqrt} ($2) `).replace(/\\sqrt\{([^{}]*)\}/g, ` ${W.sqrt} ($1) `);
    t = t.replace(/\\lim(?:its)?\s*_\{([^{}]*)\}/g, ` ${W.lim} $1, `).replace(/\\iiint/g, ` ${W.iiint} `).replace(/\\iint/g, ` ${W.iint} `).replace(/\\o?iint|\\oint/g, ` ${W.oint} `)
      .replace(/\\int_\{?([^{}\s^]*)\}?\^\{?([^{}\s]*)\}?/g, ` ${W.int} ${W.from} $1 ${W.upto} $2 `).replace(/\\int/g, ` ${W.int} `).replace(/\\sum/g, ` ${W.sum} `);
    t = t.replace(/\^\{?2\}?/g, ` ${W.p2} `).replace(/\^\{?3\}?/g, ` ${W.p3} `).replace(/\^\{([^{}]*)\}/g, ` ${W.pw} $1 `).replace(/\^(\S)/g, ` ${W.pw} $1 `).replace(/_\{([^{}]*)\}/g, ' $1 ').replace(/_(\S)/g, ' $1 ');
    t = t.replace(/\\to/g, ` ${W.to} `).replace(/\\infty/g, ` ${W.inf} `).replace(/\\cdot|\\times/g, ` ${W.mul} `).replace(/\\approx/g, ` ${W.approx} `).replace(/\\le(q)?/g, ` ${W.le} `).replace(/\\ge(q)?/g, ` ${W.ge} `).replace(/\\ne(q)?/g, ` ${W.ne} `).replace(/\\pm/g, ` ${W.pm} `)
      .replace(/\\partial/g, ` ${W.partial} `).replace(/\\ln/g, ` ${W.ln} `).replace(/\\sin/g, ` ${W.sin} `).replace(/\\cos/g, ` ${W.cos} `).replace(/\\tan|\\tg/g, ` ${W.tan} `)
      .replace(/\\(varepsilon|epsilon)/g, ' epsilon ').replace(/\\varphi|\\phi/g, ' fi ').replace(/\\(alpha|beta|gamma|delta|Delta|theta|lambda|mu|pi|rho|sigma|omega|nabla|xi)/g, ' $1 ')
      .replace(/\\(mathrm|text|operatorname)\{([^{}]*)\}/g, ' $2 ').replace(/\\(left|right|limits|displaystyle|,|;|!|quad)/g, ' ').replace(/\\[a-zA-Z]+/g, ' ').replace(/\\/g, ' ');
    t = t.replace(/''|″/g, ` ${W.prime} ${W.prime} `).replace(/'|′/g, ` ${W.prime} `).replace(/=/g, ` ${W.eq} `).replace(/[−-]/g, ` ${W.minus} `).replace(/\+/g, ` ${W.plus} `).replace(/[{}]/g, ' ').replace(/\{,\}/g, dec);
    return t; };
  return String(s).replace(/\{,\}/g, dec).replace(/\$\$?([^$]+)\$\$?/g, (_, m) => math(m)).replace(/\*\*|__|#+\s?|`/g, '').replace(/\s+/g, ' ').trim();
}
function annotText(el) { const c = el.cloneNode(true); c.querySelectorAll('.katex').forEach(k => { const a = k.querySelector('annotation'); k.replaceWith(document.createTextNode(a ? ` $${a.textContent}$ ` : k.textContent)); });
  c.querySelectorAll('button,.seg').forEach(b => b.remove()); return c.textContent; }

// --- speaking ---
let speaking = null, uzWarned = false;
function pickVoice(code) {
  const vs_ = (window.speechSynthesis && speechSynthesis.getVoices()) || [], p = code.slice(0, 2).toLowerCase();
  const m = vs_.filter(v => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith(p));
  return m.find(v => /natural|online|neural/i.test(v.name)) || m[0] || null;
}
function stopSpeak() { try { if (window.Android && Android.stopSpeak) Android.stopSpeak(); if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} speaking = null; document.querySelectorAll('.spk.on').forEach(b => b.classList.remove('on')); }
function speak(text, btn) {
  stopSpeak(); text = speakable(text); if (!text) return; const code = VL[B.LANG];
  if (btn) { btn.classList.add('on'); speaking = btn; }
  if (window.Android && Android.speak) { Android.speak(text, code); setTimeout(() => btn && btn.classList.remove('on'), Math.min(60000, text.length * 70)); return; }
  if (!window.speechSynthesis) { B.toast(vs('noMic')); return; }
  let v = pickVoice(code);
  if (!v && B.LANG === 'uz') { if (!uzWarned) { B.toast(vs('noUz')); uzWarned = true; } v = pickVoice('tr-TR'); }
  const parts = text.match(/[^.!?;:]+[.!?;:]*\s*/g) || [text], chunks = []; let cur = '';
  parts.forEach(p => { if ((cur + p).length > 220) { if (cur) chunks.push(cur); cur = p; } else cur += p; }); if (cur) chunks.push(cur);
  chunks.forEach((c, i) => { const u_ = new SpeechSynthesisUtterance(c); u_.lang = v ? v.lang : code; if (v) u_.voice = v; u_.rate = .95;
    if (i === chunks.length - 1) u_.onend = () => { if (btn) btn.classList.remove('on'); speaking = null; }; speechSynthesis.speak(u_); });
}
if (window.speechSynthesis) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices(); }

// --- listening ---
let rec = null;
function listen(onText) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { if (window.Android && Android.listen) { window.__voiceResult = t => t && onText(t); Android.listen(VL[B.LANG]); return; } B.toast(vs('noMic')); return; }
  if (rec) { rec.stop(); return; }
  rec = new SR(); rec.lang = VL[B.LANG]; rec.interimResults = true; rec.continuous = false; let fin = '';
  const btn = document.getElementById('micB'); btn.classList.add('rec'); btn.querySelector('span').textContent = vs('stop');
  rec.onresult = e => { let s = ''; for (const r of e.results) s += r[0].transcript; fin = s; document.getElementById('aiQ').value = s; };
  rec.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') B.toast(vs('noMic')); };
  rec.onend = () => { btn.classList.remove('rec'); btn.querySelector('span').textContent = vs('ask'); rec = null; if (fin.trim()) onText(fin.trim()); };
  try { rec.start(); } catch (e) { rec = null; btn.classList.remove('rec'); }
}

// --- AI sheet additions ---
const aiRow = document.getElementById('photoBtn').parentNode;
const vrow = document.createElement('div'); vrow.className = 'row vrow';
vrow.innerHTML = `<button class="btn2 mic" id="micB"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z"/></svg><span></span></button>
  <button class="btn2 vex" id="vexB"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg><span></span></button>
  <label class="vauto"><input type="checkbox" id="vAuto"><span></span></label>`;
aiRow.after(vrow);
const ph = document.createElement('p'); ph.className = 'note pasteH'; aiRow.parentNode.insertBefore(ph, vrow.nextSibling);
document.getElementById('photo').removeAttribute('capture');   // gallery and screenshots too, not only the camera
let autoOnce = false; try { document.getElementById('vAuto').checked = localStorage.getItem('matqalqon-vauto') === '1'; } catch (e) {}
document.getElementById('vAuto').onchange = e => { try { localStorage.setItem('matqalqon-vauto', e.target.checked ? '1' : '0'); } catch (_) {} if (!e.target.checked) stopSpeak(); };
function askNow(q, voiceReply) {
  const ta = document.getElementById('aiQ'); ta.value = q;
  if (B.connected()) { autoOnce = !!voiceReply; document.getElementById('aiAsk').click(); }
  else { document.getElementById('aiMsg').textContent = vs('heard') + ' ' + q; document.getElementById('prov').scrollIntoView({ block: 'center', behavior: 'smooth' }); }
}
document.getElementById('micB').onclick = () => listen(t => askNow(t, true));
document.getElementById('vexB').onclick = () => {
  const c = B.topicCtx && B.topicCtx(); if (!c) return;
  if (B.connected()) askNow(vs('explQ')(c.title), true);
  else { const t = TOPICS[MQ3.cur]; speak([tx(t.t), tx(t.why), t.hist ? tx(t.hist) : '', t.th.map(r => tx(r)).join(' ')].join('. '), document.getElementById('vexB')); }
};
// speaker button on every answer + auto-read when an answer finishes
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
  if (!(n.classList && n.classList.contains('qa'))) return;
  const b = document.createElement('button'); b.className = 'spk'; b.title = vs('listen'); b.setAttribute('aria-label', vs('listen'));
  b.innerHTML = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/></svg>';
  b.onclick = () => { if (b.classList.contains('on')) { stopSpeak(); return; } const a = n.querySelector('.a') || n; speak(annotText(a), b); };
  n.prepend(b);
}))).observe(document.getElementById('chat'), { childList: true });
new MutationObserver(() => { const ask = document.getElementById('aiAsk'); if (ask.disabled) return;
  if (autoOnce || document.getElementById('vAuto').checked) { autoOnce = false; const n = document.querySelector('#chat .qa'); const a = n && n.querySelector('.a');
    if (a && !/^\s*$/.test(a.textContent)) speak(annotText(a), n.querySelector('.spk')); } }).observe(document.getElementById('aiAsk'), { attributes: true, attributeFilter: ['disabled'] });
document.getElementById('aiX').addEventListener('click', stopSpeak);
// ---- the composer (owner, 2026-12-20): screenshots wait as thumbnails under the question; Send goes to Claude here, or opens the student's own AI
const ATT = [];
const ta = document.getElementById('aiQ'), comp = document.createElement('div'); comp.className = 'comp';
ta.parentNode.insertBefore(comp, ta); comp.appendChild(ta);
const att = document.createElement('div'); att.id = 'aiAtt'; comp.appendChild(att);
const sendB = document.createElement('button'); sendB.id = 'aiSend'; sendB.className = 'send';
sendB.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z"/></svg><span></span>';
comp.appendChild(sendB);
function drawAtt() {
  att.innerHTML = ''; att.style.display = ATT.length ? '' : 'none';
  ATT.forEach((f, i) => { const c = document.createElement('div'); c.className = 'th'; const im = document.createElement('img'); im.alt = ''; im.src = f.url;
    const x = document.createElement('button'); x.className = 'x'; x.textContent = '×'; x.title = vs('rm'); x.setAttribute('aria-label', vs('rm'));
    x.onclick = () => { URL.revokeObjectURL(f.url); ATT.splice(i, 1); drawAtt(); };
    c.append(im, x); att.appendChild(c); });
  B.setPhoto(ATT.length > 0);
}
function takeImage(f) { if (!f || !/^image\//.test(f.type)) return false;
  if (ATT.length >= 6) { B.toast(vs('many')); return true; }
  f.url = URL.createObjectURL(f); ATT.push(f); drawAtt(); return true; }
// the Photo button adds to the thumbnails too, several at a time (it used to send at once)
{ const old = document.getElementById('photo'), nw = old.cloneNode(); nw.multiple = true; old.replaceWith(nw);
  nw.addEventListener('change', () => { [...(nw.files || [])].forEach(takeImage); nw.value = ''; }); }
// a PNG copy of the first screenshot for the clipboard (the AI sites take Ctrl+V; images can't go in a link)
const pngOf = f => new Promise((ok, no) => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
  c.getContext('2d').drawImage(im, 0, 0); c.toBlob(b => b ? ok(b) : no(new Error('png')), 'image/png'); }; im.onerror = no; im.src = f.url; });
async function send() {
  const msg = document.getElementById('aiMsg');
  if (B.connected()) {
    if (ATT.length) { const fs = ATT.splice(0); drawAtt(); for (const f of fs) await B.onPhotoFile(f); ta.value = ''; return; }
    document.getElementById('aiAsk').click(); return;
  }
  let my = ''; try { my = localStorage.getItem('matqalqon-ai') || ''; } catch (e) {}
  const links = [...document.querySelectorAll('#prov a')], a = links.find(x => x.firstChild && x.firstChild.textContent === my) || links.find(x => x.firstChild && x.firstChild.textContent === 'ChatGPT') || links[0];
  if (!a) return;
  const name = a.firstChild.textContent, inUrl = a.getAttribute('href').includes('=');
  let t = vs('opened')(name);
  if (ATT.length && inUrl && navigator.clipboard && window.ClipboardItem) {
    // the question goes in the link; the screenshot goes to the clipboard first, while this page still has the focus
    const w = navigator.clipboard.write([new ClipboardItem({ 'image/png': pngOf(ATT[0]) })]);
    const go = document.createElement('a'); go.href = a.href; go.target = '_blank'; go.rel = 'noopener'; go.click();   // not window.open: the quiz page declares its own open()
    try { await w; t = vs('imgCopied')(name); } catch (e) { t = vs('attach2')(name); }
  } else {
    a.click();   // opens the AI in a new tab with the question (and copies the request), as the list below does
    if (ATT.length) t = vs('attach')(name);
  }
  msg.textContent = t + (my ? '' : ' ' + vs('other'));
}
sendB.onclick = send;
ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && matchMedia('(pointer:fine)').matches) { e.preventDefault(); send(); } });
document.getElementById('aiX').addEventListener('click', () => { ATT.splice(0).forEach(f => URL.revokeObjectURL(f.url)); drawAtt(); });
drawAtt();
// paste or drop a screenshot anywhere while the AI window is open
document.addEventListener('paste', e => { if (document.getElementById('ai').style.display !== 'block') return; const it = [...(e.clipboardData || {}).items || []].find(i => i.type && i.type.startsWith('image/'));
  if (it) { e.preventDefault(); takeImage(it.getAsFile()); } });
const aiEl = document.getElementById('ai');
aiEl.addEventListener('dragover', e => { e.preventDefault(); aiEl.classList.add('dropping'); });
aiEl.addEventListener('dragleave', e => { if (e.target === aiEl) aiEl.classList.remove('dropping'); });
aiEl.addEventListener('drop', e => { e.preventDefault(); aiEl.classList.remove('dropping'); const f = [...(e.dataTransfer || {}).files || []].find(f => f.type.startsWith('image/')); takeImage(f); });
function voiceStatics() { document.querySelector('#micB span').textContent = rec ? vs('stop') : vs('ask'); document.querySelector('#vexB span').textContent = vs('expl');
  document.querySelector('.vauto span').textContent = vs('auto'); ph.textContent = '📋 ' + vs('paste'); aiEl.dataset.drop = vs('drop');
  sendB.querySelector('span').textContent = vs('send'); sendB.setAttribute('aria-label', vs('send')); }
voiceStatics();
const _onHome = B.onHome; B.onHome = () => { _onHome(); voiceStatics(); };
window.MQV = { speak, stopSpeak, speakable };

// ----- AI window layout: question + answers in the main column, AI app picker in a side column -----
(() => {
  const box = document.querySelector('#ai .sh > div'); if (!box || box.querySelector('.aiGrid')) return;
  const grid = document.createElement('div'); grid.className = 'aiGrid';
  const main = document.createElement('div'); main.className = 'aiMain';
  const side = document.createElement('details'); side.className = 'aiSide';
  const sum = document.createElement('summary'); side.appendChild(sum);
  const sideIds = ['aiPick', 'prov', 'myAiL', 'myAi'];
  [...box.children].forEach(el => { if (!sideIds.includes(el.id)) main.appendChild(el); });
  sideIds.forEach(id => { const el = document.getElementById(id); if (el) side.appendChild(el); });
  grid.append(main, side); box.appendChild(grid);
  const head = main.firstElementChild; if (head) box.insertBefore(head, grid);   // title row stays full width
  const SUM = { uz: 'Boshqa AI ilovalari', ru: 'Другие ИИ-приложения', en: 'Other AI apps' };
  const wide = window.matchMedia('(min-width: 900px)');
  const fit = () => { side.open = wide.matches; sum.textContent = SUM[B.LANG] || SUM.uz; };
  fit(); wide.addEventListener ? wide.addEventListener('change', fit) : wide.addListener(fit);
  const h0 = B.onHome; B.onHome = () => { h0(); sum.textContent = SUM[B.LANG] || SUM.uz; };
  // when Claude is not available the app points the student to the picker: open it first
  new MutationObserver(() => { if (!side.open && document.getElementById('aiMsg').textContent.trim()) side.open = true; })
    .observe(document.getElementById('aiMsg'), { childList: true, characterData: true, subtree: true });
})();
