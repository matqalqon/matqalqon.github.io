// ===== homework (teacher review 2026-12-22), inlined by build/build_site.py into admin.html (the teacher's Homework tab)
// and homework.html (the student's page). Tables, storage and rules: supabase/schema.sql; reading files: app/web/reader.js (on the device, MAT-48).
// The teacher uploads pictures, a PDF, Word or PowerPoint, the reader writes the tasks out, the teacher checks them (fixes them;
// a remark on what was misread is saved for the project), sets the topic and the deadline and posts; students are notified, answer typed or on paper
// (a photo the reader writes out, the student checks it) and hand in. A missed deadline counts 0 until the teacher marks it.
const HWL = {
  uz: { h: 'Uy vazifalari', new: '＋ Yangi uy vazifasi', none: "Hali uy vazifasi yo'q.", cls: 'Sinf', ttl: 'Sarlavha', ttlPh: 'Masalan: 1-uy vazifasi', subj: 'Fan', topic: 'Mavzu', topicPh: 'Mavzuni tanlang yoki yozing',
    given: 'Berilgan sana', due: 'Muddat', pts: 'Maksimal ball', files: 'Vazifa fayli', filesP: "Uy vazifasining rasmini (bir nechta bo'lishi mumkin), PDF, Word (.docx), PowerPoint (.pptx) yoki matn faylini yuklang. Fayl shu qurilmaning o'zida o'qiladi: bepul va hech qayerga yuborilmaydi.",
    read: '📖 Faylni o\'qish', reading: "O'qilmoqda…", tasks: 'Vazifalar', addT: '＋ Vazifa qo\'shish', rmT: "O'chirish", taskPh: 'Vazifa matni. Formulalar $...$ ichida, masalan $x^{2}+1$',
    ask: "Vazifalar platformaga to'g'ri ko'chirildimi?", yes: "✓ Ha, hammasi to'g'ri", no: "✗ Xato bor", fixP: "Xatolarni maydonlarda o'zingiz tuzatishingiz mumkin. Nima noto'g'ri o'qilganini yozsangiz, izohingiz loyihaga yuboriladi va o'qishni yaxshilashga yordam beradi.",
    remPh: "Masalan: 3-vazifada daraja 2 emas, 3; 5-vazifa tushib qolgan", again: '✉ Izohni yuborish', sent: "Izoh saqlandi. Rahmat: o'qish shu izohlar bilan yaxshilanadi.",
    noAI: "Bu faylda matn topilmadi. Aniqroq rasm yuklang yoki vazifalarni qo'lda yozing.", aiErr: "O'qib bo'lmadi", unsure: "Aniq o'qilmadi",
    draft: 'Qoralama', posted: "E'lon qilingan", save: 'Saqlash', post: "📣 E'lon qilish", postC: n => `Uy vazifasi sinfdagi ${n} talabaga yuboriladi. Davom etasizmi?`, saved: 'Saqlandi', postD: "E'lon qilindi: talabalarga xabar yuborildi",
    need: "Sarlavha, muddat va kamida bitta vazifa kerak.", back: '‹ Ro\'yxat', edit: 'Tahrirlash', del: "O'chirish", delC: "Uy vazifasi va barcha javoblar o'chirilsinmi?",
    key: "Javob kaliti (faqat o'qituvchilar ko'radi)", keyPh: "To'g'ri javob. Bir nechta bo'lsa | bilan ajrating: B  yoki  1991 | 1991-yil", keyF: "📖 Kalitni fayldan o'qish",
    keyP: "Javob kaliti bo'lsa, topshirilgan ishlar shu qurilmada avtomatik tekshiriladi va baho taklif qilinadi: test harfi, sonlar va so'zlar bo'yicha. Bahoni siz tasdiqlaysiz.",
    keyRead: n => `Kalit o'qildi: ${n} ta javob`, keyNone: "Faylda javoblar topilmadi", ac: 'Avtotekshiruv', use: "Qo'yish", vOk: "to'g'ri", vPart: 'qisman', vNo: "noto'g'ri", keyIs: 'Kalit',
    mean: "🧠 Ma'nosi yaqin javoblarni topish", meanP: "Bir marta taxminan 120 MB yuklanadi, keyin brauzerda saqlanadi.", meanD: n => `Ma'nosi bo'yicha ko'rildi: ${n} ta javob. Yaqinlari «qisman» deb belgilandi, ularni o'qib chiqing`, meanErr: "Ma'no modeli yuklanmadi",
    handed: 'Topshirdi', st: 'Talaba', status: 'Holat', when: 'Topshirilgan', grade: 'Baho', note: 'Izoh', notSub: 'Topshirmagan', drafting: 'Yozmoqda', late: 'kechikkan', auto: 'avto',
    give: 'Baholash', open: "Ko'rish", ans: 'Javob', noAns: "Javob yo'q", gSaved: 'Baho saqlandi', of: 'dan',
    my: 'Mening uy vazifalarim', noMy: "Sizda hali uy vazifasi yo'q. Sinfga qo'shilganingizda o'qituvchi bergan vazifalar shu yerda chiqadi.", left: 'Qoldi', over: "Muddat o'tdi",
    write: 'Javobingiz (yozing yoki qog\'ozdagi yechimni rasmga oling)', ansPh: 'Javob. Formulalar $...$ ichida',
    photo: '📷 Qog\'ozdagi yechim', photoP: "Qo'lda yozgan bo'lsangiz, rasmini (yoki PDF, Word faylini) yuklang: platforma uni shu qurilmada o'qib, javoblarga yozib beradi. Aniq va yorug' rasm yaxshiroq o'qiladi.", readMine: "📖 Yechimimni o'qish",
    check: "Javoblar to'g'ri yozilganini yana bir bor tekshiring. Hammasi to'g'rimi?", ok: "✓ Hammasi to'g'ri, topshirish", handIn: '📨 Topshirish', handInC: "O'qituvchiga topshirilsinmi?", handD: "Topshirildi: o'qituvchiga yuborildi",
    redo: '✏ Qayta ishlash', subd: 'Topshirilgan', saveD: 'Qoralama saqlandi', tnote: "O'qituvchi izohi", notify: '🔔 Bildirishnomalarni yoqish', notOn: 'Bildirishnomalar yoqildi',
    newHw: n => `Yangi uy vazifasi: ${n}`, signIn: "Uy vazifalarini ko'rish uchun tizimga kiring.", offDb: "Uy vazifalari hali yoqilmagan: Supabase → SQL Editor'da supabase/schema.sql faylini qayta ishga tushiring.",
    noCls: "Uy vazifasi berish uchun avval sinf yarating (Sinflar).", subjs: { math: 'Matematika', bio: 'Biologiya', hist: 'Tarix', phys: 'Fizika', other: 'Boshqa' }, files0: 'Fayllar', fileN: n => `${n} ta fayl` },
  ru: { h: 'Домашние задания', new: '＋ Новое задание', none: 'Заданий пока нет.', cls: 'Класс', ttl: 'Название', ttlPh: 'Например: Домашнее задание 1', subj: 'Предмет', topic: 'Тема', topicPh: 'Выберите или впишите тему',
    given: 'Дата выдачи', due: 'Срок сдачи', pts: 'Максимум баллов', files: 'Файл задания', filesP: 'Загрузите фото задания (можно несколько), PDF, Word (.docx), PowerPoint (.pptx) или текстовый файл. Файл читается на этом же устройстве: бесплатно и никуда не отправляется.',
    read: '📖 Прочитать файл', reading: 'Читаю…', tasks: 'Задачи', addT: '＋ Добавить задачу', rmT: 'Удалить', taskPh: 'Текст задачи. Формулы в $...$, например $x^{2}+1$',
    ask: 'Задачи перенесены на платформу правильно?', yes: '✓ Да, всё верно', no: '✗ Есть ошибки', fixP: 'Ошибки можно исправить прямо в полях. Если напишете, что прочитано неверно, замечание уйдёт в проект и поможет улучшить чтение.',
    remPh: 'Например: в задаче 3 степень не 2, а 3; задача 5 пропущена', again: '✉ Отправить замечание', sent: 'Замечание сохранено. Спасибо: по нему чтение станет точнее.',
    noAI: 'В этом файле не найден текст. Загрузите более чёткое фото или впишите задачи вручную.', aiErr: 'Не удалось прочитать', unsure: 'Неразборчиво',
    draft: 'Черновик', posted: 'Опубликовано', save: 'Сохранить', post: '📣 Опубликовать', postC: n => `Задание получат ${n} студентов класса. Продолжить?`, saved: 'Сохранено', postD: 'Опубликовано: студенты получили уведомление',
    need: 'Нужны название, срок и хотя бы одна задача.', back: '‹ Список', edit: 'Изменить', del: 'Удалить', delC: 'Удалить задание и все ответы?',
    key: 'Ключ ответа (видят только преподаватели)', keyPh: 'Верный ответ. Несколько вариантов через |: B  или  1991 | 1991 год', keyF: '📖 Прочитать ключ из файла',
    keyP: 'Если есть ключ, сданные работы проверяются автоматически на этом устройстве и предлагается оценка: по букве теста, числам и словам. Оценку подтверждаете вы.',
    keyRead: n => `Ключ прочитан: ответов ${n}`, keyNone: 'В файле не найдено ответов', ac: 'Автопроверка', use: 'Поставить', vOk: 'верно', vPart: 'частично', vNo: 'неверно', keyIs: 'Ключ',
    mean: '🧠 Найти ответы, близкие по смыслу', meanP: 'Один раз загружается около 120 МБ, затем хранится в браузере.', meanD: n => `Просмотрено по смыслу: ответов ${n}. Близкие отмечены «частично», прочитайте их`, meanErr: 'Модель смысла не загрузилась',
    handed: 'Сдали', st: 'Студент', status: 'Статус', when: 'Сдано', grade: 'Оценка', note: 'Комментарий', notSub: 'Не сдал', drafting: 'Пишет', late: 'с опозданием', auto: 'авто',
    give: 'Оценить', open: 'Открыть', ans: 'Ответ', noAns: 'Ответа нет', gSaved: 'Оценка сохранена', of: 'из',
    my: 'Мои домашние задания', noMy: 'Заданий пока нет. Когда вы присоединитесь к классу, здесь появятся задания преподавателя.', left: 'Осталось', over: 'Срок прошёл',
    write: 'Ваш ответ (напишите или сфотографируйте решение на бумаге)', ansPh: 'Ответ. Формулы в $...$',
    photo: '📷 Решение на бумаге', photoP: 'Если решали от руки, загрузите фото (или PDF, Word): платформа прочитает его на этом устройстве и впишет в ответы. Чёткое и светлое фото читается лучше.', readMine: '📖 Прочитать моё решение',
    check: 'Ещё раз проверьте, что ответы записаны верно. Всё правильно?', ok: '✓ Всё верно, сдать', handIn: '📨 Сдать', handInC: 'Сдать преподавателю?', handD: 'Сдано: отправлено преподавателю',
    redo: '✏ Переделать', subd: 'Сдано', saveD: 'Черновик сохранён', tnote: 'Комментарий преподавателя', notify: '🔔 Включить уведомления', notOn: 'Уведомления включены',
    newHw: n => `Новое задание: ${n}`, signIn: 'Войдите, чтобы увидеть домашние задания.', offDb: 'Домашние задания ещё не включены: в Supabase → SQL Editor запустите supabase/schema.sql ещё раз.',
    noCls: 'Чтобы задать задание, сначала создайте класс (Классы).', subjs: { math: 'Математика', bio: 'Биология', hist: 'История', phys: 'Физика', other: 'Другое' }, files0: 'Файлы', fileN: n => `файлов: ${n}` },
  en: { h: 'Homework', new: '＋ New homework', none: 'No homework yet.', cls: 'Class', ttl: 'Title', ttlPh: 'E.g. Homework 1', subj: 'Subject', topic: 'Topic', topicPh: 'Choose or type the topic',
    given: 'Given on', due: 'Deadline', pts: 'Maximum points', files: 'The homework file', filesP: 'Upload a photo of the homework (several are fine), a PDF, Word (.docx), PowerPoint (.pptx) or a text file. It is read on this device: free, and sent nowhere.',
    read: '📖 Read the file', reading: 'Reading…', tasks: 'Tasks', addT: '＋ Add a task', rmT: 'Remove', taskPh: 'The task. Formulas inside $...$, e.g. $x^{2}+1$',
    ask: 'Were the tasks copied to the platform correctly?', yes: '✓ Yes, all correct', no: '✗ There are mistakes', fixP: 'You can fix mistakes in the fields yourself. If you write what was misread, your remark goes to the project and helps improve the reading.',
    remPh: 'E.g. in task 3 the power is 3, not 2; task 5 is missing', again: '✉ Send the remark', sent: 'Remark saved. Thank you: the reading improves with these remarks.',
    noAI: 'No text was found in this file. Upload a clearer photo or type the tasks in.', aiErr: 'It could not be read', unsure: 'Not clearly read',
    draft: 'Draft', posted: 'Posted', save: 'Save', post: '📣 Post', postC: n => `The homework goes to the ${n} students of the class. Go on?`, saved: 'Saved', postD: 'Posted: the students have been notified',
    need: 'A title, a deadline and at least one task are needed.', back: '‹ List', edit: 'Edit', del: 'Delete', delC: 'Delete the homework and all its answers?',
    key: 'Answer key (only teachers see it)', keyPh: 'The right answer. Several accepted ones with |: B  or  1991 | the year 1991', keyF: '📖 Read the key from a file',
    keyP: 'With a key, handed-in work is checked on this device and a grade is suggested: by the test letter, the numbers and the words. You confirm the grade.',
    keyRead: n => `Key read: ${n} answers`, keyNone: 'No answers were found in the file', ac: 'Auto-check', use: 'Use', vOk: 'right', vPart: 'partly', vNo: 'wrong', keyIs: 'Key',
    mean: '🧠 Find answers close in meaning', meanP: 'About 120 MB is downloaded once, then kept by the browser.', meanD: n => `Looked at by meaning: ${n} answers. Close ones are marked partly: read them`, meanErr: 'The meaning model did not load',
    handed: 'Handed in', st: 'Student', status: 'Status', when: 'Handed in', grade: 'Grade', note: 'Note', notSub: 'Not handed in', drafting: 'Writing', late: 'late', auto: 'auto',
    give: 'Grade', open: 'Open', ans: 'Answer', noAns: 'No answer', gSaved: 'Grade saved', of: 'of',
    my: 'My homework', noMy: 'No homework yet. Once you join a class, your teacher\'s homework appears here.', left: 'Left', over: 'Deadline passed',
    write: 'Your answer (type it, or take a photo of your work on paper)', ansPh: 'Answer. Formulas inside $...$',
    photo: '📷 Work on paper', photoP: 'If you solved it by hand, upload a photo (or a PDF or Word file): the platform reads it on this device and writes it into your answers. A sharp, bright photo reads best.', readMine: '📖 Read my work',
    check: 'Check once more that your answers are written correctly. Is everything right?', ok: '✓ All correct, hand in', handIn: '📨 Hand in', handInC: 'Hand in to the teacher?', handD: 'Handed in: sent to the teacher',
    redo: '✏ Redo', subd: 'Handed in', saveD: 'Draft saved', tnote: "Teacher's note", notify: '🔔 Turn on notifications', notOn: 'Notifications are on',
    newHw: n => `New homework: ${n}`, signIn: 'Sign in to see your homework.', offDb: 'Homework is not switched on yet: in Supabase → SQL Editor, run supabase/schema.sql again.',
    noCls: 'Create a class first to give homework (Classes).', subjs: { math: 'Mathematics', bio: 'Biology', hist: 'History', phys: 'Physics', other: 'Other' }, files0: 'Files', fileN: n => `${n} file(s)` },
};
const hwt = (k, ...a) => { const v = HWL[LANG][k]; return typeof v === 'function' ? v(...a) : v; };
// text with $…$ formulas: set as text (never markup), then KaTeX renders the formulas
function hwMath(el, s) {
  el.textContent = s || '';
  if (window.renderMathInElement) try { window.renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); } catch (e) {}
}
const hwDate = s => s ? new Date(s).toLocaleString(LANG === 'en' ? 'en-GB' : LANG === 'ru' ? 'ru-RU' : 'uz-UZ', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';
const hwLocal = s => { const d = s ? new Date(s) : new Date(Date.now() + 7 * 864e5); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };
const hwLate = (h, s) => !!s && s.status === 'submitted' && Date.parse(s.submitted_at) > Date.parse(h.due_at);
// the grade that counts: the teacher's, else 0 once the deadline has passed without a hand-in in time (never locked: the teacher can mark it later)
const hwGrade = (h, s) => s && s.grade != null ? { g: +s.grade, auto: false } : Date.now() > Date.parse(h.due_at) && (!s || s.status !== 'submitted' || hwLate(h, s)) ? { g: 0, auto: true } : null;
const hwSafe = n => (n || 'file').replace(/[^A-Za-z0-9._-]+/g, '_').slice(-60);
async function hwUpload(sb, dir, files) {
  const out = [];
  for (const f of files) { const p = dir + '/' + Date.now().toString(36) + '-' + hwSafe(f.name);
    const { error } = await sb.storage.from('homework').upload(p, f, { contentType: f.type || undefined, upsert: false });
    if (error) throw error; out.push(p); }
  return out;
}
// reading happens on this device (app/web/reader.js): the files just chosen, else the ones already uploaded (downloaded back)
async function hwRead(sb, { kind, paths, files, tasks }, btn) {
  try {
    let list = files && files.length ? files : [];
    if (!list.length) for (const p of paths || []) { const { data } = await sb.storage.from('homework').download(p);
      if (data) list.push(new File([data], p.split('/').pop().replace(/^[a-z0-9]+-/, ''), { type: data.type || '' })); }
    const prog = (st, f) => { if (btn) btn.textContent = hwt('reading') + (f > 0 && f < 1 ? ' ' + Math.round(f * 100) + '%' : ''); };
    const r = await MQREAD.read(list, prog);
    if (!r.text.trim()) return { off: true, error: 'no text' };
    let items = MQREAD.items(r.text);
    if (kind === 'answers' && tasks && tasks.length) {   // by the task numbers when they were written; else in order
      const byN = tasks.every(t => items.some(x => x.n === t.n)) || items.some(x => tasks.some(t => t.n === x.n)) && items.length >= tasks.length / 2;
      items = tasks.map((t, i) => { const a = byN ? items.find(x => x.n === t.n) : items[i]; return { n: t.n, text: a ? a.text : '' }; });
    }
    return { items, note: r.failed.length ? hwt('aiErr') + ': ' + r.failed.join(', ') : '' };
  } catch (e) { return { error: String(e.message || e) }; }
}
async function hwLinks(sb, paths, el) {
  el.innerHTML = '';
  for (const p of paths || []) { const { data } = await sb.storage.from('homework').createSignedUrl(p, 3600);
    if (!data) continue; const a = document.createElement('a'); a.href = data.signedUrl; a.target = '_blank'; a.rel = 'noopener'; a.className = 'hwf';
    a.textContent = /\.pdf$/i.test(p) ? '📄 ' + p.split('/').pop().replace(/^[a-z0-9]+-/, '') : '🖼 ' + p.split('/').pop().replace(/^[a-z0-9]+-/, ''); el.appendChild(a); }
}
const HWCSS = `.hw .hwh{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}.hw .hwh h2{margin:0;flex:1}
.hw .hwl{display:flex;flex-direction:column;gap:8px}.hw .hwi{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--line,#e2e5eb);border-radius:14px;background:#fff;cursor:pointer;text-align:left;font:inherit;color:inherit;width:100%}
.hw .hwi:hover{border-color:#19c29f}.hw .hwi b{display:block}.hw .hwi small{color:var(--mut,#6b7385)}.hw .hwi .sp{flex:1}.hw .pill{padding:3px 10px;border-radius:10px;font-size:12px;font-weight:700;background:#eef1f5;white-space:nowrap}
.hw .pill.ok{background:#dcf7ee;color:#0b6b59}.hw .pill.bad{background:#ffe9ea;color:#a1262b}.hw .pill.wa{background:#fff3d1;color:#6b4e00}
.hw .fg{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px 14px;margin:8px 0}.hw label.f{display:flex;flex-direction:column;gap:5px;font-size:13px;font-weight:700}
.hw input,.hw select,.hw textarea{border:1px solid var(--line,#e2e5eb);border-radius:10px;padding:9px 10px;font:500 14px inherit;font-family:inherit;background:#fbfcfd;color:inherit;width:100%;box-sizing:border-box}
.hw textarea{min-height:64px;resize:vertical}.hw .tk{border:1px solid var(--line,#e2e5eb);border-radius:14px;padding:10px 12px;margin:8px 0;background:#fff}
.hw .tk .tn{font-weight:800;margin-right:6px}.hw .tk .pv{margin-top:6px;padding:6px 8px;background:#f6f8fa;border-radius:8px;overflow-x:auto;min-height:20px}.hw .tk .un{color:#a1262b;font-size:12.5px;margin-top:4px}
.hw .tk .row{display:flex;gap:8px;align-items:center}.hw .tk .row .sp{flex:1}.hw .box{border-radius:14px;padding:12px 14px;margin:12px 0;background:#f2fbf8;border:1px solid #bfe9dc}.hw .box.wa{background:#fff8e6;border-color:#f1dca2}
.hw .acts{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.hw .hwf{display:inline-block;margin:4px 8px 4px 0;font-size:13px}.hw .muted{color:var(--mut,#6b7385);font-size:13px}
.hw table{width:100%;border-collapse:collapse}.hw td,.hw th{padding:8px;border-bottom:1px solid var(--line,#e2e5eb);text-align:left;font-size:13.5px;vertical-align:top}.hw td input{width:70px}.hw td textarea{min-height:36px}
.hw .ky{display:flex;flex-direction:column;gap:4px;margin-top:8px;font-size:12.5px;font-weight:700;color:#6b4e00}.hw .ky input{background:#fffaf0;border-color:#f1dca2}.hw .kv{margin-top:6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.hw .acx{margin-top:4px}.hw .acx .btn{padding:3px 10px;font-size:12px}
.hw .katex{white-space:nowrap}.hw .katex-display{overflow-x:auto;overflow-y:hidden}`;
function hwCss() { if ($('hwCss')) return; const s = document.createElement('style'); s.id = 'hwCss'; s.textContent = HWCSS; document.head.appendChild(s); }

// ---------------- the teacher ----------------
// classes: [{ id, name }] the teacher teaches; topics: { math: [label…], bio: […], hist: […] } for the topic list
function hwTeacher(sb, me, classes, el, topics) {
  hwCss();
  const S = { cls: (classes[0] || {}).id, list: [], cur: null, view: 'list', ai: null, remarks: false, off: false };
  const go = async v => { if (v) S.view = v; await draw(); };
  async function loadList() {
    const { data, error } = await sb.from('homeworks').select('*').eq('class_id', S.cls).order('due_at', { ascending: false });
    S.off = !!error; S.list = data || [];
    if (S.list.length) { const { data: subs } = await sb.from('hw_submissions').select('homework_id,status').in('homework_id', S.list.map(h => h.id));
      S.list.forEach(h => h.n = (subs || []).filter(s => s.homework_id === h.id && s.status === 'submitted').length); }
  }
  async function students() {
    const { data: mm } = await sb.from('class_members').select('user_id,role').eq('class_id', S.cls);
    const ids = (mm || []).filter(m => m.role === 'student').map(m => m.user_id);
    if (!ids.length) return [];
    const { data: pf } = await sb.from('profiles').select('id,full_name,email,last_name,first_name').in('id', ids);
    return ids.map(id => (pf || []).find(p => p.id === id) || { id, full_name: '', email: '' }).sort((a, b) => (a.full_name || a.email).localeCompare(b.full_name || b.email));
  }
  async function draw() {
    el.classList.add('hw');
    if (!classes.length) { el.innerHTML = `<div class="card"><h2>${hwt('h')}</h2><p class="muted">${esc(hwt('noCls'))}</p></div>`; return; }
    if (S.view === 'list') return drawList();
    if (S.view === 'edit') return drawEdit();
    return drawSubs();
  }
  async function drawList() {
    el.innerHTML = `<div class="card">${spinner()}</div>`;
    await loadList();
    if (S.off) { el.innerHTML = `<div class="card"><h2>${hwt('h')}</h2><p class="muted">${esc(hwt('offDb'))}</p></div>`; return; }
    el.innerHTML = `<div class="card"><div class="hwh"><h2>${hwt('h')}</h2>${classes.length > 1 ? `<select id="hwC" style="width:auto">${classes.map(c => `<option value="${esc(c.id)}"${c.id === S.cls ? ' selected' : ''}></option>`).join('')}</select>` : ''}<button class="btn pri" id="hwN">${hwt('new')}</button></div>
      ${S.list.length ? `<div class="hwl">${S.list.map((h, i) => `<button class="hwi" data-i="${i}"><span><b></b><small></small></span><span class="sp"></span>${h.status === 'posted' ? `<span class="pill ok">${hwt('posted')} · ${hwt('handed')}: ${h.n}</span>` : `<span class="pill wa">${hwt('draft')}</span>`}<span class="pill${Date.now() > Date.parse(h.due_at) ? ' bad' : ''}">${hwt('due')}: ${esc(hwDate(h.due_at))}</span></button>`).join('')}</div>` : `<p class="muted">${hwt('none')}</p>`}</div>`;
    if ($('hwC')) { $('hwC').querySelectorAll('option').forEach((o, i) => o.textContent = classes[i].name); $('hwC').onchange = e => { S.cls = e.target.value; go('list'); }; }
    el.querySelectorAll('.hwi').forEach(b => { const h = S.list[+b.dataset.i]; b.querySelector('b').textContent = h.title;
      b.querySelector('small').textContent = [hwt('subjs')[h.subject], h.topic, hwt('given') + ': ' + h.assigned_on].filter(Boolean).join(' · ');
      b.onclick = async () => { S.cur = JSON.parse(JSON.stringify(h)); S.ai = null; S.remarks = false; S.marks = null; await loadKeys(S.cur); go(h.status === 'posted' ? 'subs' : 'edit'); }; });
    $('hwN').onclick = () => { S.cur = { id: crypto.randomUUID(), class_id: S.cls, title: '', subject: 'math', topic: '', assigned_on: new Date().toISOString().slice(0, 10), due_at: new Date(Date.now() + 7 * 864e5).toISOString(), tasks: [], source: [], max_points: 5, status: 'draft', isNew: true };
      S.ai = null; S.remarks = false; go('edit'); };
  }
  const readForm = () => { const h = S.cur;
    h.title = $('hwT').value.trim().slice(0, 120); h.subject = $('hwS').value; h.topic = $('hwTp').value.trim().slice(0, 160); h.assigned_on = $('hwG').value || h.assigned_on;
    h.due_at = $('hwD').value ? new Date($('hwD').value).toISOString() : h.due_at; h.max_points = Math.max(1, Math.min(100, +$('hwP').value || 5));
    const rows = [...el.querySelectorAll('#hwTk .tk')].map(d => ({ text: d.querySelector('textarea').value.trim(), key: d.querySelector('.kyi').value.trim().slice(0, 500) })).filter(x => x.text);
    h.tasks = rows.map((x, i) => ({ n: i + 1, text: x.text })); h.keys = rows.map((x, i) => ({ n: i + 1, key: x.key })).filter(x => x.key); };   // keys apart: students read the tasks
  async function saveRow(extra) {
    const h = S.cur, row = { id: h.id, class_id: h.class_id, title: h.title, subject: h.subject, topic: h.topic, assigned_on: h.assigned_on, due_at: h.due_at, tasks: h.tasks, source: h.source, max_points: h.max_points, status: h.status, ...(extra || {}) };
    const { data, error } = await sb.from('homeworks').upsert(row).select('*');
    if (error || !data || !data.length) { toast(hwt('saved') + ' ✗ ' + (error ? error.message : ''), true); return false; }
    const keys = S.cur.keys || []; Object.assign(S.cur, data[0], { keys }); delete S.cur.isNew;
    if (keys.length || S.cur.hadKeys) { const { error: ek } = await sb.from('hw_keys').upsert({ homework_id: S.cur.id, keys }).select('homework_id'); if (ek) { toast(hwt('saved') + ' ✗ ' + ek.message, true); return false; } S.cur.hadKeys = true; }
    return true;
  }
  // the answer key lives in its own table, which only the class's teachers can read (supabase/schema.sql, hw_keys)
  async function loadKeys(h) { if (h.isNew) { h.keys = h.keys || []; return; } const { data } = await sb.from('hw_keys').select('keys').eq('homework_id', h.id).maybeSingle();
    h.keys = (data && data.keys) || []; h.hadKeys = !!data; }
  function drawEdit() {
    const h = S.cur, tl = (topics && topics[h.subject]) || [];
    el.innerHTML = `<div class="card"><div class="hwh"><button class="btn" id="hwB">${hwt('back')}</button><h2></h2>${h.isNew ? '' : `<button class="btn bad" id="hwX">${hwt('del')}</button>`}</div>
      <div class="fg"><label class="f">${hwt('ttl')}<input id="hwT" maxlength="120" placeholder="${esc(hwt('ttlPh'))}"></label>
      <label class="f">${hwt('subj')}<select id="hwS">${Object.entries(hwt('subjs')).map(([k, v]) => `<option value="${k}"${h.subject === k ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select></label>
      <label class="f">${hwt('topic')}<input id="hwTp" list="hwTl" maxlength="160" placeholder="${esc(hwt('topicPh'))}"><datalist id="hwTl">${tl.map(x => `<option value="${esc(x)}"></option>`).join('')}</datalist></label>
      <label class="f">${hwt('given')}<input id="hwG" type="date"></label><label class="f">${hwt('due')}<input id="hwD" type="datetime-local"></label><label class="f">${hwt('pts')}<input id="hwP" type="number" min="1" max="100"></label></div>
      <h3>${hwt('files')}</h3><p class="muted">${hwt('filesP')}</p><div class="acts"><input id="hwF" type="file" accept="image/*,application/pdf,.pdf,.docx,.pptx,.txt,.md" multiple style="width:auto"><button class="btn" id="hwR">${hwt('read')}</button></div><div id="hwFl"></div>
      <div id="hwAsk"></div><h3>${hwt('tasks')}</h3><p class="muted">🔑 ${hwt('keyP')}</p><div class="acts"><button class="btn" id="hwKR">${hwt('keyF')}</button><input id="hwKF" type="file" accept="image/*,application/pdf,.pdf,.docx,.pptx,.txt,.md" hidden></div><div id="hwTk"></div><button class="btn" id="hwA">${hwt('addT')}</button>
      <div class="acts" style="margin-top:16px"><button class="btn" id="hwSv">${hwt('save')}</button><button class="btn pri" id="hwPo">${hwt('post')}</button></div></div>`;
    el.querySelector('.hwh h2').textContent = h.title || hwt('new').replace('＋ ', '');
    $('hwT').value = h.title; $('hwTp').value = h.topic; $('hwG').value = h.assigned_on; $('hwD').value = hwLocal(h.due_at); $('hwP').value = h.max_points;
    $('hwS').onchange = () => { readForm(); drawEdit(); };
    hwLinks(sb, h.source, $('hwFl'));
    const tasksEl = $('hwTk');
    const addTask = (tx, un, ky) => { const d = document.createElement('div'); d.className = 'tk';
      d.innerHTML = `<div class="row"><span class="tn"></span><span class="sp"></span><button class="btn rmT">${hwt('rmT')}</button></div><textarea placeholder="${esc(hwt('taskPh'))}"></textarea><div class="pv"></div>${un ? '<div class="un"></div>' : ''}<label class="ky">🔑 ${hwt('key')}<input class="kyi" maxlength="500" placeholder="${esc(hwt('keyPh'))}"></label>`;
      d.querySelector('.kyi').value = ky || ''; const ta = d.querySelector('textarea'); ta.value = tx || ''; hwMath(d.querySelector('.pv'), ta.value); if (un) d.querySelector('.un').textContent = hwt('unsure') + ': ' + un;
      ta.oninput = () => hwMath(d.querySelector('.pv'), ta.value); d.querySelector('.rmT').onclick = () => { d.remove(); num(); }; tasksEl.appendChild(d); num(); };
    const num = () => tasksEl.querySelectorAll('.tk .tn').forEach((x, i) => x.textContent = (i + 1) + '.');
    (h.tasks.length ? h.tasks : [{ text: '' }]).forEach(x => addTask(x.text, x.unsure, ((h.keys || []).find(k => k.n === x.n) || {}).key));
    $('hwA').onclick = () => addTask('');
    // the key from a file (a PDF, photo, Word …), read on this device and never uploaded: answers by task number
    $('hwKR').onclick = () => $('hwKF').click();
    $('hwKF').onchange = async () => { const f = [...$('hwKF').files]; if (!f.length) return; readForm(); const b = $('hwKR'); b.disabled = true;
      const r = await hwRead(sb, { kind: 'answers', files: f, tasks: S.cur.tasks.length ? S.cur.tasks : null }, b); b.disabled = false; b.textContent = hwt('keyF'); $('hwKF').value = '';
      const got = (r.items || []).filter(x => x.text); if (r.error || !got.length) { toast(hwt('keyNone'), true); return; }
      const rows = [...tasksEl.querySelectorAll('.tk')]; while (rows.length < Math.max(...got.map(x => x.n))) { addTask(''); rows.push(tasksEl.lastChild); }
      got.forEach(x => { const d = rows[x.n - 1]; if (d) d.querySelector('.kyi').value = x.text.replace(/\s*\n\s*/g, ' ').slice(0, 500); });
      readForm(); toast(hwt('keyRead', got.length)); };
    const ask = () => { const a = $('hwAsk'); if (!S.ai) { a.innerHTML = ''; return; }
      a.innerHTML = `<div class="box${S.remarks ? ' wa' : ''}"><b>${hwt('ask')}</b>${S.ai.note ? '<p class="muted" id="hwNote"></p>' : ''}<div class="acts"><button class="btn pri" id="hwY">${hwt('yes')}</button><button class="btn" id="hwNo">${hwt('no')}</button></div>
        ${S.remarks ? `<p class="muted">${hwt('fixP')}</p><textarea id="hwRem" placeholder="${esc(hwt('remPh'))}"></textarea><div class="acts"><button class="btn" id="hwAg">${hwt('again')}</button></div>` : ''}</div>`;
      if ($('hwNote')) $('hwNote').textContent = S.ai.note;
      $('hwY').onclick = async () => { readForm(); await feedback(''); S.ai = null; S.remarks = false; ask(); };
      $('hwNo').onclick = () => { S.remarks = true; ask(); };
      if ($('hwAg')) $('hwAg').onclick = async () => { const r = $('hwRem').value.trim(); if (!r) { $('hwRem').focus(); return; } readForm(); await feedback(r); S.ai = null; S.remarks = false; ask(); }; };
    // what the teacher corrected (or wrote) goes to hw_feedback, so the reading can be improved
    const feedback = async note => { const fixed = S.cur.tasks, same = JSON.stringify(fixed.map(x => x.text)) === JSON.stringify((S.ai.items || []).map(x => x.text));
      if (!note && same) return; await sb.from('hw_feedback').insert({ homework_id: S.cur.isNew ? null : S.cur.id, kind: 'teacher', note, ai_text: S.ai.items, fixed_text: fixed }); toast(hwt('sent')); };
    const runAI = async () => { const b = $('hwR'); b.disabled = true; b.textContent = hwt('reading');
      const r = await hwRead(sb, { kind: 'tasks', paths: S.cur.source, files: S.picked }, b); S.picked = null;
      b.disabled = false; b.textContent = hwt('read');
      if (r.error) { toast(r.off ? hwt('noAI') : hwt('aiErr') + ': ' + r.error, true); return; }
      S.ai = r; S.remarks = false; S.cur.tasks = r.items.map((x, i) => ({ n: i + 1, text: x.text, unsure: x.unsure || '' })); drawEdit(); };
    $('hwR').onclick = async () => { readForm(); const f = [...$('hwF').files]; S.picked = f;
      if (f.length) { if (S.cur.isNew && !(await saveRow())) return; try { S.cur.source = S.cur.source.concat(await hwUpload(sb, S.cur.class_id + '/' + S.cur.id + '/src', f)); $('hwF').value = ''; } catch (e) { toast(String(e.message || e), true); return; } await saveRow(); }
      if (!S.cur.source.length) { $('hwF').click(); return; }
      runAI(); };
    ask();
    $('hwB').onclick = () => go('list');
    if ($('hwX')) $('hwX').onclick = async () => { if (!confirm(hwt('delC'))) return; await sb.from('homeworks').delete().eq('id', S.cur.id); go('list'); };
    $('hwSv').onclick = async () => { readForm(); if (await saveRow()) { toast(hwt('saved')); drawEdit(); } };
    $('hwPo').onclick = async () => { readForm(); const h = S.cur; if (!h.title || !h.due_at || !h.tasks.length) { toast(hwt('need'), true); return; }
      const st = await students(); if (!confirm(hwt('postC', st.length))) return;
      const first = h.status !== 'posted'; h.status = 'posted';
      if (!(await saveRow(first ? { posted_at: new Date().toISOString() } : {}))) return;
      if (first) sb.functions.invoke('hw-push', { body: { homework_id: h.id } }).catch(() => {});   // phones that asked for notifications (when set up)
      toast(hwt('postD')); go('subs'); };
  }
  async function drawSubs() {
    const h = S.cur; el.innerHTML = `<div class="card">${spinner()}</div>`;
    const [st, { data: subs }] = await Promise.all([students(), sb.from('hw_submissions').select('*').eq('homework_id', h.id)]);
    const sub = id => (subs || []).find(s => s.student === id);
    // the auto-check (app/web/check.js): each answer against the key; kept while this homework is open, so a check by meaning stays
    const keys = h.keys || []; if (!S.marks) S.marks = {};
    const mk = s => !keys.length || !s ? null : (S.marks[s.student] && S.marks[s.student].at === s.updated_at + JSON.stringify(s.answers)) ? S.marks[s.student]
      : (S.marks[s.student] = Object.assign(MQCHECK.mark(h.tasks, s.answers, keys, h.max_points), { at: s.updated_at + JSON.stringify(s.answers) }));
    const vp = r => r.v === 'none' ? '' : `<span class="pill ${r.v === 'ok' ? 'ok' : r.v === 'part' ? 'wa' : 'bad'}">${r.v === 'ok' ? '✓ ' + hwt('vOk') : r.v === 'part' ? '≈ ' + hwt('vPart') : '✗ ' + hwt('vNo')}${r.how === 'meaning' ? ' 🧠' : ''}</span>`;
    const unsureWords = () => Object.values(S.marks).some(m => m.per.some(p => p.r.how === 'words' && p.r.v !== 'ok' && p.a));
    el.innerHTML = `<div class="card"><div class="hwh"><button class="btn" id="hwB">${hwt('back')}</button><h2></h2><button class="btn" id="hwE">${hwt('edit')}</button></div>
      <p class="muted" id="hwM"></p><div id="hwQ"></div><div id="hwFl"></div></div>
      <div class="card"><h2>${hwt('handed')}: ${(subs || []).filter(s => s.status === 'submitted').length} / ${st.length}</h2>${(subs || []).forEach(mk) || (keys.length && unsureWords()) ? `<div class="acts"><button class="btn" id="hwMe">${hwt('mean')}</button><small class="muted">${hwt('meanP')}</small></div>` : ''}<div class="tw"><table><thead><tr><th>${hwt('st')}</th><th>${hwt('status')}</th><th>${hwt('when')}</th><th>${hwt('grade')} (${hwt('of')} ${h.max_points})</th><th>${hwt('note')}</th><th></th></tr></thead><tbody>
      ${st.map((u, i) => { const s = sub(u.id), g = hwGrade(h, s);
        return `<tr data-i="${i}"><td><b class="nm"></b><small class="muted em"></small></td><td>${!s ? `<span class="pill bad">${hwt('notSub')}</span>` : s.status === 'submitted' ? `<span class="pill ok">${hwt('subd')}</span>${hwLate(h, s) ? ` <span class="pill wa">${hwt('late')}</span>` : ''}` : `<span class="pill wa">${hwt('drafting')}</span>`}</td>
          <td>${s && s.submitted_at ? esc(hwDate(s.submitted_at)) : '—'}</td><td><input type="number" min="0" max="${h.max_points}" step="0.5" class="gi" value="${g ? g.g : ''}">${g && g.auto ? ` <small class="muted">${hwt('auto')}</small>` : ''}${(() => { const m = mk(s); return m && m.points != null && s.status === 'submitted' ? `<div class="acx"><small class="muted">${hwt('ac')}: <b>${m.points}</b> / ${h.max_points}</small> <button class="btn use">${hwt('use')}</button></div>` : ''; })()}</td>
          <td><textarea class="ni"></textarea></td><td><button class="btn gs">${hwt('give')}</button> ${s ? `<button class="btn op">${hwt('open')}</button>` : ''}</td></tr><tr class="ax" data-i="${i}" hidden><td colspan="6"></td></tr>`; }).join('')}</tbody></table></div></div>`;
    el.querySelector('.hwh h2').textContent = h.title;
    $('hwM').textContent = [hwt('subjs')[h.subject], h.topic, hwt('given') + ': ' + h.assigned_on, hwt('due') + ': ' + hwDate(h.due_at)].filter(Boolean).join(' · ');
    const q = $('hwQ'); h.tasks.forEach(x => { const d = document.createElement('div'); d.className = 'tk'; d.innerHTML = '<span class="tn"></span><span class="tx"></span>'; d.querySelector('.tn').textContent = x.n + '.'; hwMath(d.querySelector('.tx'), x.text); q.appendChild(d); });
    hwLinks(sb, h.source, $('hwFl'));
    el.querySelectorAll('tbody tr[data-i]:not(.ax)').forEach(tr => { const u = st[+tr.dataset.i], s = sub(u.id);
      tr.querySelector('.nm').textContent = u.full_name || u.email; tr.querySelector('.em').textContent = u.full_name ? ' ' + u.email : ''; tr.querySelector('.ni').value = (s && s.teacher_note) || '';
      tr.querySelector('.gs').onclick = async () => { const v = tr.querySelector('.gi').value, row = { homework_id: h.id, student: u.id, grade: v === '' ? null : +v, teacher_note: tr.querySelector('.ni').value.slice(0, 2000) };
        const { error } = s ? await sb.from('hw_submissions').update({ grade: row.grade, teacher_note: row.teacher_note }).eq('homework_id', h.id).eq('student', u.id) : await sb.from('hw_submissions').insert(row);
        if (error) { toast(error.message, true); return; } toast(hwt('gSaved')); drawSubs(); };
      const us = tr.querySelector('.use'); if (us) us.onclick = () => { tr.querySelector('.gi').value = mk(s).points; tr.querySelector('.gi').focus(); };
      const op = tr.querySelector('.op'); if (op) op.onclick = () => { const ax = el.querySelector(`tr.ax[data-i="${tr.dataset.i}"]`); ax.hidden = !ax.hidden; if (ax.hidden) return;
        const td = ax.querySelector('td'); td.innerHTML = ''; h.tasks.forEach(x => { const a = (s.answers || []).find(y => y.n === x.n), d = document.createElement('div'); d.className = 'tk';
          const m = mk(s), pr = m && m.per.find(y => y.n === x.n);
          d.innerHTML = '<span class="tn"></span><span class="tx"></span><div class="pv"></div>' + (pr && pr.k ? `<div class="kv">${vp(pr.r)} <small class="muted">🔑 ${hwt('keyIs')}: <span class="kt"></span></small></div>` : '');
          d.querySelector('.tn').textContent = x.n + '.'; hwMath(d.querySelector('.tx'), x.text); if (pr && pr.k) hwMath(d.querySelector('.kt'), pr.k);
          if (a && a.text) hwMath(d.querySelector('.pv'), a.text); else d.querySelector('.pv').textContent = hwt('noAns'); td.appendChild(d); });
        const f = document.createElement('div'); td.appendChild(f); hwLinks(sb, s.files, f); }; });
    $('hwB').onclick = () => go('list'); $('hwE').onclick = () => go('edit');
    if ($('hwMe')) $('hwMe').onclick = async () => { const b = $('hwMe'); b.disabled = true; let n = 0;
      try { for (const m of Object.values(S.marks)) { n += await MQCHECK.byMeaning(m.per, f => { b.textContent = hwt('mean') + ' ' + Math.round(f * 100) + '%'; });
          const had = m.per.filter(p => p.r.v !== 'none'); m.points = had.length ? Math.round(had.reduce((t, p) => t + (p.r.v === 'ok' ? 1 : p.r.v === 'part' ? 0.5 : 0), 0) / had.length * h.max_points * 2) / 2 : null; }
        toast(hwt('meanD', n)); } catch (e) { toast(hwt('meanErr'), true); }
      drawSubs(); };
  }
  draw();
  return { redraw: draw };
}

// ---------------- the student ----------------
function hwStudent(sb, me, el) {
  hwCss();
  const S = { list: [], subs: [], cur: null, check: false };
  async function load() {
    const { data: mm, error: e0 } = await sb.from('class_members').select('class_id,role').eq('user_id', me.id);
    const mine = (mm || []).filter(m => m.role === 'student').map(m => m.class_id);
    if (e0) return 'off';
    if (!mine.length) { S.list = []; return; }
    const { data, error } = await sb.from('homeworks').select('*').in('class_id', mine).eq('status', 'posted').order('due_at', { ascending: true });
    if (error) return 'off';
    S.list = data || [];
    const { data: subs } = await sb.from('hw_submissions').select('*').eq('student', me.id); S.subs = subs || [];
  }
  const sub = h => S.subs.find(s => s.homework_id === h.id);
  async function drawList() {
    el.innerHTML = `<div class="card">${spinner()}</div>`;
    if ((await load()) === 'off') { el.innerHTML = `<div class="card"><p class="muted">${esc(hwt('offDb'))}</p></div>`; return; }
    el.classList.add('hw');
    const left = h => { const ms = Date.parse(h.due_at) - Date.now(); if (ms < 0) return `<span class="pill bad">${hwt('over')}</span>`;
      const d = Math.floor(ms / 864e5), hh = Math.floor(ms / 36e5) % 24; return `<span class="pill${ms < 864e5 ? ' wa' : ''}">${hwt('left')}: ${d ? d + (LANG === 'ru' ? ' д ' : LANG === 'en' ? 'd ' : ' kun ') : ''}${hh}${LANG === 'ru' ? ' ч' : LANG === 'en' ? 'h' : ' soat'}</span>`; };
    el.innerHTML = `<div class="card"><div class="hwh"><h2>${hwt('my')}</h2>${pushReady() ? `<button class="btn" id="hwPu">${hwt('notify')}</button>` : ''}</div>
      ${S.list.length ? `<div class="hwl">${S.list.map((h, i) => { const s = sub(h), g = hwGrade(h, s);
        return `<button class="hwi" data-i="${i}"><span><b></b><small></small></span><span class="sp"></span>${s && s.status === 'submitted' ? `<span class="pill ok">${hwt('subd')}</span>` : left(h)}${g ? `<span class="pill${g.g ? ' ok' : ' bad'}">${hwt('grade')}: ${g.g}/${h.max_points}${g.auto ? ' (' + hwt('auto') + ')' : ''}</span>` : ''}</button>`; }).join('')}</div>` : `<p class="muted">${esc(hwt('noMy'))}</p>`}</div>`;
    el.querySelectorAll('.hwi').forEach(b => { const h = S.list[+b.dataset.i]; b.querySelector('b').textContent = h.title;
      b.querySelector('small').textContent = [hwt('subjs')[h.subject], h.topic, hwt('due') + ': ' + hwDate(h.due_at)].filter(Boolean).join(' · ');
      b.onclick = () => { S.cur = h; S.check = false; drawOne(); }; });
    if ($('hwPu')) $('hwPu').onclick = () => pushOn(sb).then(ok => toast(ok ? hwt('notOn') : '✗', !ok));
  }
  function drawOne() {
    const h = S.cur, s = sub(h) || { answers: [], files: [], status: 'draft' }, done = s.status === 'submitted', g = hwGrade(h, sub(h));
    el.innerHTML = `<div class="card"><div class="hwh"><button class="btn" id="hwB">${hwt('back')}</button><h2></h2>${done ? `<span class="pill ok">${hwt('subd')} ${esc(hwDate(s.submitted_at))}</span>` : ''}</div><p class="muted" id="hwM"></p><div id="hwFl"></div>
      ${g ? `<div class="box${g.g ? '' : ' wa'}"><b>${hwt('grade')}: ${g.g} / ${h.max_points}${g.auto ? ' (' + hwt('auto') + ')' : ''}</b>${s.teacher_note ? `<p class="muted" id="hwTn"></p>` : ''}</div>` : ''}
      <div id="hwTk"></div>${done ? `<div class="acts"><button class="btn" id="hwRd">${hwt('redo')}</button></div>` : `
      <div class="box"><b>${hwt('photo')}</b><p class="muted">${hwt('photoP')}</p><div class="acts"><input id="hwF" type="file" accept="image/*,application/pdf,.pdf,.docx,.pptx,.txt,.md" capture="environment" multiple style="width:auto"><button class="btn" id="hwR">${hwt('readMine')}</button></div><div id="hwSf"></div></div>
      <div id="hwCk"></div><div class="acts"><button class="btn" id="hwSv">${hwt('save')}</button><button class="btn pri" id="hwH">${hwt('handIn')}</button></div>`}</div>`;
    el.querySelector('.hwh h2').textContent = h.title; $('hwM').textContent = [hwt('subjs')[h.subject], h.topic, hwt('due') + ': ' + hwDate(h.due_at)].filter(Boolean).join(' · ');
    if ($('hwTn')) $('hwTn').textContent = hwt('tnote') + ': ' + s.teacher_note;
    hwLinks(sb, h.source, $('hwFl'));
    const tk = $('hwTk');
    h.tasks.forEach(x => { const a = (s.answers || []).find(y => y.n === x.n) || {}, d = document.createElement('div'); d.className = 'tk'; d.dataset.n = x.n;
      d.innerHTML = `<span class="tn"></span><span class="tx"></span>${done ? '<div class="pv"></div>' : `<p class="muted" style="margin:8px 0 4px">${hwt('write')}</p><textarea placeholder="${esc(hwt('ansPh'))}"></textarea><div class="pv"></div>${a.unsure ? '<div class="un"></div>' : ''}`}`;
      d.querySelector('.tn').textContent = x.n + '.'; hwMath(d.querySelector('.tx'), x.text);
      const pv = d.querySelector('.pv');
      if (done) hwMath(pv, a.text || hwt('noAns')); else { const ta = d.querySelector('textarea'); ta.value = a.text || ''; hwMath(pv, ta.value); ta.oninput = () => hwMath(pv, ta.value); if (a.unsure) d.querySelector('.un').textContent = hwt('unsure') + ': ' + a.unsure; }
      tk.appendChild(d); });
    $('hwB').onclick = () => drawList();
    const answers = () => [...tk.querySelectorAll('.tk')].map(d => ({ n: +d.dataset.n, text: (d.querySelector('textarea') || {}).value || '' }));
    const save = async status => { const row = { homework_id: h.id, student: me.id, answers: answers(), files: s.files || [], status };
      const { data, error } = await sb.from('hw_submissions').upsert(row).select('*');
      if (error || !data || !data.length) { toast((error && error.message) || '✗', true); return false; }
      S.subs = S.subs.filter(x => x.homework_id !== h.id).concat(data); return true; };
    if (done) { $('hwRd').onclick = async () => { if (await save('draft')) drawOne(); }; return; }
    hwLinks(sb, s.files, $('hwSf'));
    $('hwSv').onclick = async () => { if (await save('draft')) toast(hwt('saveD')); };
    const ck = () => { $('hwCk').innerHTML = S.check ? `<div class="box wa"><b>${hwt('check')}</b><div class="acts"><button class="btn pri" id="hwOk">${hwt('ok')}</button></div></div>` : '';
      if ($('hwOk')) $('hwOk').onclick = hand; };
    const hand = async () => { if (await save('submitted')) { toast(hwt('handD')); S.check = false; drawOne(); } };
    $('hwH').onclick = () => { if (confirm(hwt('handInC'))) hand(); };
    $('hwR').onclick = async () => { const f = [...$('hwF').files], picked = f; const b = $('hwR');
      if (f.length) { try { s.files = (s.files || []).concat(await hwUpload(sb, h.class_id + '/' + h.id + '/' + me.id, f)); $('hwF').value = ''; } catch (e) { toast(String(e.message || e), true); return; } await save('draft'); }
      if (!(s.files || []).length) { $('hwF').click(); return; }
      b.disabled = true; b.textContent = hwt('reading');
      const r = await hwRead(sb, { kind: 'answers', paths: s.files, files: picked, tasks: h.tasks.map(x => ({ n: x.n, text: x.text })) }, b);
      b.disabled = false; b.textContent = hwt('readMine');
      if (r.error) { toast(r.off ? hwt('noAI') : hwt('aiErr') + ': ' + r.error, true); return; }
      s.answers = h.tasks.map(x => { const a = r.items.find(y => y.n === x.n); return { n: x.n, text: a ? a.text : '', unsure: a ? a.unsure : '' }; });
      if (!(await save('draft'))) return; S.subs = S.subs.map(x => x.homework_id === h.id ? Object.assign(x, { answers: s.answers }) : x);
      S.check = true; drawOne(); };
    ck();
  }
  drawList();
  return { redraw: () => S.cur ? drawOne() : drawList() };
}

// ---------------- notifications ----------------
// while a page is open: a new posted homework of one of my classes shows a notification (and a toast)
function hwWatch(sb, me, onNew) {
  sb.from('class_members').select('class_id,role').eq('user_id', me.id).then(({ data }) => {
    const mine = new Set((data || []).filter(m => m.role === 'student').map(m => m.class_id)); if (!mine.size) return;
    sb.channel('hw-new').on('postgres_changes', { event: '*', schema: 'public', table: 'homeworks' }, p => {
      const n = p.new || {}; if (!mine.has(n.class_id) || n.status !== 'posted' || (p.old && p.old.status === 'posted')) return;
      const msg = hwt('newHw', n.title || ''); toast(msg);
      try { if (window.Notification && Notification.permission === 'granted') new Notification('Bilimify', { body: msg }); } catch (e) {}
      if (onNew) onNew(n); }).subscribe();
  }, () => {});
}
// phones, also when the site is closed: Web Push (sw.js + the hw-push function), once config.js has a vapidPublicKey
const pushReady = () => !!(CONF.vapidPublicKey && 'serviceWorker' in navigator && window.PushManager && window.Notification);
async function pushOn(sb) {
  try {
    if ((await Notification.requestPermission()) !== 'granted') return false;
    const reg = await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready;
    const k = CONF.vapidPublicKey.replace(/-/g, '+').replace(/_/g, '/'), raw = atob(k + '='.repeat((4 - k.length % 4) % 4));
    const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(raw, c => c.charCodeAt(0)) });
    const j = sub.toJSON(); const { error } = await sb.from('push_subs').upsert({ endpoint: j.endpoint, sub: j });
    return !error;
  } catch (e) { return false; }
}
window.MQHW = { grade: hwGrade };   // for tests/check_accounts.py
