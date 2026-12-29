// ===== explorer: topic list, stage, panels, missions =====
const B = window.MQB;
window.MQ = { lang: () => B.LANG, dec: () => B.LANG === 'en' ? '.' : ',' };
const TOPICS = /*TOPICS*/null, CHS = /*CHS*/null, DEFAULT_OPEN = /*OPEN*/null;
const U = {
 uz: { brandSub: 'Matematika · 3D', teacher: "O'qituvchi", teacherOn: "O'qituvchi rejimi", nextT: 'Keyingi mavzuni ochish', lockedS: 'Hali ochilmagan', lockedH: 'Bu mavzu hali yopiq', lockT: "Siz bu sinfning o'qituvchisisiz: mavzuni talabalar uchun shu yerdan ochishingiz mumkin.", lockO: 'Talabalar uchun ochish', lockedP: "O'qituvchi bu mavzuni darsda ochadi. Hozircha ochiq mavzularni takrorlang.", closedForSt: 'Talabalar uchun yopiq', openForSt: 'Talabalarga ochiq', openT: 'Talabalarga ochish', lockT: 'Yopish', lockCh: 'Bobni yopish', openCh: 'Bobni ochish', closedT: 'Yopildi', openedT: 'Ochildi', pO: 'Ochiq', pC: 'Yopiq', noSave: "Faqat shu qurilmada o'zgardi: saqlash uchun claude.ai havolasida tizimga kirgan holda oching.", saveFail: 'Saqlanmadi — internetni tekshiring.', noDb: "O'qituvchi rejimi claude.ai havolasida, tizimga kirgan holda ishlaydi.", teacherOk: "O'qituvchi rejimi yoqildi: qulf belgilarini bosing.", onlyTeacher: "Bu tugma faqat o'qituvchi uchun.", allOpen: 'Hamma mavzular ochiq.', lay: 'Chiziqlar', lreset: 'tiklash', lhint: "Nomini bosing — faqat o'sha chiziq ajralib turadi. Sahnadagi chiziqni ushlab suring — chetga suriladi.", ch: 'bob', pg: p => `darslik, ${p}-bet`, sil: 'sillabus', ov: "Ko'rsatkichlar", ms: 'Missiyalar',
   why: 'Nima uchun kerak?', whyS: n => `${n} nima uchun kerak?`, onDz: 'Chizmada', usesS: 'Qayerda ishlatiladi?', whyAll: 'Butun mavzu haqida: tarixi va qo\'llanilishi', why_d: 'Tarixi va hayotda qayerda ishlatiladi', hist: 'Qachon va nima uchun yaratilgan?', uses: 'Hayotda qayerda ishlatiladi?', short: 'Qisqacha', listenS: 'Tinglash', th: 'Nazariya', th_d: 'Asosiy formulalar', ex: '5 ta misol', ex_d: 'Qadamma-qadam yechim', pr: 'Amaliy mashq', pr_d: 'Test darslari va AI bilan yangi misollar',
   reset: "Joyiga qaytarish", play: 'Ijro', pause: "To'xtat", spin: 'Aylantir', pres: 'Taqdimot', exitp: 'Chiqish', menu: 'Mavzular', sel: 'TANLANGAN',
   hint: "Rangli nuqtalarni (atrofida halqa bor) ushlab suring — sonlar o'zgaradi. Qiymatni qo'lda ham yozish mumkin: 0,8 yoki 1/3, pi/2. Bo'sh joyni suring — sahna aylanadi. Klaviatura: ← → mavzu, Probel — ijro, F — taqdimot.", drag: 'Nuqtalarni suring',
   seen: "Ko'rilgan mavzular", lsn: 'Test darslari', step: 'Keyingi qadam', all: "Hammasini ko'rsatish", ans: 'Javob', exN: n => `${n}-misol`,
   lessons: "Shu mavzuga bog'liq test darslari", noles: "Bu bo'lim uchun test darslari yo'q (u 1-semestrda o'tilgan yoki sillabusda alohida dars emas). Pastdagi tugma bilan AI yangi misollar tuzib beradi.",
   aigen: 'AI bilan 5 ta yangi misol', aigenq: t => `"${t}" mavzusi bo'yicha har xil qiyinlikdagi 5 ta yangi misol tuz. Har biri uchun: shart, qadamma-qadam qisqa yechim va javob. O'zbek tilida, formulalar LaTeX ($...$) bilan.`,
   semN: n => `${n}-semestr`, p1: '1-qism', p2: '2-qism', pa: 'Amaliy', ai: 'AI yordamchi', on: 'Claude ulangan', off: "AI ilovalari orqali", t: '§', verified: 'Misollar javobi SymPy bilan tekshirilgan', plan: 'Reja', pgS: p => `${p}-bet`, fbad: "Formulani o'qib bo'lmadi. Ishlating: n, sonlar, + − · /, daraja uchun ^ (masalan n^2 → n²), ( ), sin, cos, tg, sqrt, ln, exp, pi, e", fhint: "O'z formulangizni yozing yoki tanlang", exT: n => `${n} ta misol`, secMin: m => `~${m} daqiqa`, goal: 'Maqsad', chkQ: "O'zingizni tekshiring", showA: "Javobni ko'rsatish", prevS: 'Oldingi', nextS: 'Keyingi', morePg: 'Davomi', pgN: (i, n) => `${i} / ${n} sahifa`,
   taughtB: "✓ Darsda o'tildi", markB: "Darsda o'tildi deb belgilash", taughtT: n => `✓ ${n}: darsda o'tildi deb belgilandi`, untaughtT: n => `${n}: belgi olib tashlandi`, exOf: k => `Shu bo'lim misollari (${k})`, allS: 'Hammasi',
   toTh: 'Nazariya', genH: 'Yangi misollar', genP: n => `${n} ta misol har safar yangidan tuziladi; javoblar SymPy bilan tekshirilgan. Javobni yozing (masalan 3/4, 2-5i) yoki tanlang.`, genN: '🎲 Yangi to\'plam', genC: 'Tekshirish', genOk: "To'g'ri!", genTry: "Noto'g'ri. Qaytadan urinib ko'ring.", genHint: 'Maslahat', genSol: 'Yechim', genSol2: 'Ikki marta noto\'g\'ri: mana to\'liq yechim', genNo: 'Javob', genS: (a, n) => `${a} / ${n} to'g'ri`, genBad: "Javobni o'qib bo'lmadi", prInc: "Mashqlar faqat darsda o'tilgan bo'limlardan:", prAll: "Hali hech bir bo'lim o'tildi deb belgilanmagan — mashqlar hamma bo'limlardan. Bo'lim uning Nazariyasi ekranda 2 daqiqa tursa yoki «Keyingi ›» bosilsa (kamida 1 daqiqadan keyin) o'tilgan hisoblanadi; ✓ tugmasi bilan qo'lda ham belgilash mumkin.", prSelf: 'Mustaqil yechish (javoblari bilan)', taughtL: "yashil — darsda o'tilgan", lesson: (m, k) => `Dars: ${k} bo'lim, ~${m} daqiqa`,
   dz: 'Chizma', dz_d: "Sahna: aylantiring, nuqtalarni suring", besideM: "Yoniga ochish", max2: m => `Bir vaqtda 2 ta missiya: «${m}» yopildi`, hideL: "Mavzular ro'yxatini yopish", showL: "Mavzular ro'yxatini ochish", hideR: 'Missiyalar panelini yopish', showR: 'Missiyalar panelini ochish', closeP: 'Yopish', rotL: 'Gorizontal', rotH: "Telefonni yon tomonga buring", rotP: "Gorizontal holatda chizma va matn yonma-yon, kompyuterdagidek ko'rinadi.", rotGo: "Gorizontal ko'rinish", rotNo: 'Keyinroq', rotFail: "Telefonni qo'lda yon tomonga buring (ekranni avto-burish yoqilgan bo'lsin).",
   rvT: "Qiymatni yozing va Enter bosing: 3+2i, √13, π/3 yoki 60°", rbad: "Qiymatni o'qib bo'lmadi. Misollar: 3+2i, −1,5, √13, π/3, 60°, 2(cos 60° + i sin 60°)", rclamp: (k, a, b) => `${k}: ${a} … ${b} oralig'ida qoldi`,
   aigenS: (t, inc, exc) => `"${t}" mavzusining quyidagi bo'limlari bo'yicha har xil qiyinlikdagi 5 ta yangi misol tuz: ${inc}.` + (exc ? ` Bu bo'limlardan misol berma (ular hali o'tilmagan): ${exc}.` : '') + ` Har biri uchun: shart, qadamma-qadam qisqa yechim va javob. O'zbek tilida, formulalar LaTeX ($...$) bilan.` },
 ru: { brandSub: 'Математика · 3D', teacher: 'Преподаватель', teacherOn: 'Режим преподавателя', nextT: 'Открыть следующую тему', lockedS: 'Ещё закрыта', lockedH: 'Эта тема пока закрыта', lockT: 'Вы преподаватель этого класса: откройте тему для студентов здесь.', lockO: 'Открыть для студентов', lockedP: 'Преподаватель откроет её на занятии. А пока повторите открытые темы.', closedForSt: 'Закрыта для студентов', openForSt: 'Открыта студентам', openT: 'Открыть студентам', lockT: 'Закрыть', lockCh: 'Закрыть главу', openCh: 'Открыть главу', closedT: 'Закрыто', openedT: 'Открыто', pO: 'Открыт', pC: 'Закрыт', noSave: 'Изменено только на этом устройстве: чтобы сохранить, откройте по ссылке claude.ai, войдя в аккаунт.', saveFail: 'Не сохранено — проверьте интернет.', noDb: 'Режим преподавателя работает по ссылке claude.ai после входа в аккаунт.', teacherOk: 'Режим преподавателя включён: нажимайте на замки.', onlyTeacher: 'Эта кнопка только для преподавателя.', allOpen: 'Все темы открыты.', lay: 'Кривые', lreset: 'сбросить', lhint: 'Нажмите на название — выделится только эта кривая. Кривую в сцене можно взять и отодвинуть в сторону.', ch: 'глава', pg: p => `учебник, с. ${p}`, sil: 'силлабус', ov: 'Показатели', ms: 'Миссии',
   why: 'Зачем это нужно?', whyS: n => `Зачем нужен пункт ${n}?`, onDz: 'На чертеже', usesS: 'Где применяется?', whyAll: 'О теме в целом: история и применения', why_d: 'История и где применяется', hist: 'Когда и зачем появилось?', uses: 'Где применяется в жизни?', short: 'Коротко', listenS: 'Слушать', th: 'Теория', th_d: 'Основные формулы', ex: '5 примеров', ex_d: 'Решение по шагам', pr: 'Практика', pr_d: 'Тестовые уроки и новые примеры от ИИ',
   reset: 'Вернуть вид', play: 'Пуск', pause: 'Пауза', spin: 'Вращать', pres: 'Презентация', exitp: 'Выход', menu: 'Темы', sel: 'ВЫБРАНО',
   hint: 'Тяните цветные точки (с ореолом) — числа меняются. Значение можно ввести вручную: 0,8 или 1/3, pi/2. Пустое место — вращение сцены. Клавиши: ← → тема, Пробел — пуск, F — презентация.', drag: 'Тяните точки',
   seen: 'Просмотрено тем', lsn: 'Тестовые уроки', step: 'Следующий шаг', all: 'Показать всё', ans: 'Ответ', exN: n => `Пример ${n}`,
   lessons: 'Тестовые уроки по этой теме', noles: 'Для этого раздела тестовых уроков нет (он пройден в 1-м семестре или не выделен в силлабусе). Кнопка ниже попросит ИИ составить новые примеры.',
   aigen: '5 новых примеров от ИИ', aigenq: t => `Составь 5 новых примеров разной сложности по теме «${t}». Для каждого: условие, краткое решение по шагам и ответ. На русском, формулы в LaTeX ($...$).`,
   semN: n => `${n}-й семестр`, p1: 'Часть 1', p2: 'Часть 2', pa: 'Практика', ai: 'ИИ-помощник', on: 'Claude подключён', off: 'Через ИИ-приложения', t: '§', verified: 'Ответы примеров проверены SymPy', plan: 'План', pgS: p => `с. ${p}`, fbad: 'Не удалось прочитать формулу. Можно: n, числа, + − · /, степень через ^ (n^2 → n²), ( ), sin, cos, tg, sqrt, ln, exp, pi, e', fhint: 'Введите свою формулу или выберите', exT: n => `Примеры: ${n}`, secMin: m => `~${m} мин`, goal: 'Цель', chkQ: 'Проверьте себя', showA: 'Показать ответ', prevS: 'Назад', nextS: 'Далее', morePg: 'Продолжение', pgN: (i, n) => `стр. ${i} / ${n}`,
   taughtB: '✓ Пройдено на занятии', markB: 'Отметить как пройденное', taughtT: n => `✓ ${n}: отмечено как пройденное`, untaughtT: n => `${n}: отметка снята`, exOf: k => `Примеры этого пункта (${k})`, allS: 'Все',
   toTh: 'Теория', genH: 'Новые задачи', genP: n => `${n} задач, каждый раз новые; ответы проверены SymPy. Введите ответ (например 3/4, 2-5i) или выберите.`, genN: '🎲 Новый набор', genC: 'Проверить', genOk: 'Верно!', genTry: 'Неверно. Попробуйте ещё раз.', genHint: 'Подсказка', genSol: 'Решение', genSol2: 'Дважды неверно: вот полное решение', genNo: 'Ответ', genS: (a, n) => `${a} из ${n} верно`, genBad: 'Не удалось прочитать ответ', prInc: 'Задания только по пунктам, пройденным на занятии:', prAll: 'Ни один пункт ещё не отмечен как пройденный, поэтому задания по всем пунктам. Пункт считается пройденным, когда его теория 2 минуты на экране или нажата «Далее ›» (не раньше чем через 1 минуту); можно отметить и вручную кнопкой ✓.', prSelf: 'Решите сами (с ответами)', taughtL: 'зелёный — пройдено на занятии', lesson: (m, k) => `Занятие: пунктов ${k}, ~${m} мин`,
   dz: 'Чертёж', dz_d: 'Сцена: вращайте, тяните точки', besideM: 'Открыть рядом', max2: m => `Одновременно 2 миссии: «${m}» закрыта`, hideL: 'Скрыть список тем', showL: 'Показать список тем', hideR: 'Скрыть панель миссий', showR: 'Показать панель миссий', closeP: 'Закрыть', rotL: 'Горизонт.', rotH: 'Поверните телефон горизонтально', rotP: 'В горизонтальном положении чертёж и текст стоят рядом, как на компьютере.', rotGo: 'Горизонтальный вид', rotNo: 'Позже', rotFail: 'Поверните телефон вручную (автоповорот экрана должен быть включён).',
   rvT: 'Введите значение и нажмите Enter: 3+2i, √13, π/3 или 60°', rbad: 'Не удалось прочитать значение. Примеры: 3+2i, −1,5, √13, π/3, 60°, 2(cos 60° + i sin 60°)', rclamp: (k, a, b) => `${k}: оставлено в пределах ${a} … ${b}`,
   aigenS: (t, inc, exc) => `Составь 5 новых примеров разной сложности по следующим пунктам темы «${t}»: ${inc}.` + (exc ? ` Не давай примеров по этим пунктам (они ещё не пройдены): ${exc}.` : '') + ` Для каждого: условие, краткое решение по шагам и ответ. На русском, формулы в LaTeX ($...$).` },
 en: { brandSub: 'Mathematics · 3D', teacher: 'Teacher', teacherOn: 'Teacher mode', nextT: 'Open next topic', lockedS: 'Not open yet', lockedH: 'This topic is still locked', lockT: 'You teach this class: you can open the topic for your students here.', lockO: 'Open for the students', lockedP: 'Your teacher will open it in class. Meanwhile, review the open topics.', closedForSt: 'Locked for students', openForSt: 'Open to students', openT: 'Open to students', lockT: 'Lock', lockCh: 'Lock chapter', openCh: 'Open chapter', closedT: 'Locked', openedT: 'Opened', pO: 'Open', pC: 'Locked', noSave: 'Changed on this device only: to save, open the claude.ai link while signed in.', saveFail: 'Not saved. Check the internet connection.', noDb: 'Teacher mode works on the claude.ai link while signed in.', teacherOk: 'Teacher mode is on: tap the lock icons.', onlyTeacher: 'This button is for the teacher only.', allOpen: 'All topics are open.', lay: 'Curves', lreset: 'reset', lhint: 'Tap a name to highlight only that curve. Grab a curve in the scene and drag it aside.', ch: 'chapter', pg: p => `textbook p. ${p}`, sil: 'syllabus', ov: 'Overview', ms: 'Missions',
   why: 'Why do we need it?', whyS: n => `Why ${n}?`, onDz: 'On the drawing', usesS: 'Where is it used?', whyAll: 'About the whole topic: history and uses', why_d: 'Its history and where it is used', hist: 'When and why was it created?', uses: 'Where is it used in real life?', short: 'In short', listenS: 'Listen', th: 'Theory', th_d: 'Key formulas', ex: '5 examples', ex_d: 'Step-by-step solutions', pr: 'Practice', pr_d: 'Quiz lessons and new problems from AI',
   reset: 'Reset view', play: 'Play', pause: 'Pause', spin: 'Spin', pres: 'Present', exitp: 'Exit', menu: 'Topics', sel: 'SELECTED',
   hint: 'Drag the coloured points (with a halo) and the numbers change. You can also type a value: 0.8 or 1/3, pi/2. Drag empty space to rotate; scroll or pinch to zoom. Keys: ← → topic, Space play, F present.', drag: 'Drag the points',
   seen: 'Topics explored', lsn: 'Quiz lessons', step: 'Next step', all: 'Show all', ans: 'Answer', exN: n => `Example ${n}`,
   lessons: 'Quiz lessons for this topic', noles: 'There are no quiz lessons for this section (it was covered in semester 1 or is not a separate syllabus lesson). The button below asks AI to make new problems.',
   aigen: '5 new problems from AI', aigenq: t => `Make 5 new practice problems of different difficulty on "${t}". For each: the problem, a short step-by-step solution and the answer. In English, formulas in LaTeX ($...$).`,
   semN: n => `Semester ${n}`, p1: 'Part 1', p2: 'Part 2', pa: 'Practical', ai: 'AI helper', on: 'Claude connected', off: 'Via AI apps', t: '§', verified: 'Example answers checked with SymPy', plan: 'Plan', pgS: p => `p. ${p}`, fbad: 'Could not read the formula. Use: n, numbers, + − · /, ^ for a power (n^2 → n²), ( ), sin, cos, tan, sqrt, ln, exp, pi, e', fhint: 'Type your own formula or pick one', exT: n => `${n} examples`, secMin: m => `~${m} min`, goal: 'Goal', chkQ: 'Check yourself', showA: 'Show answer', prevS: 'Previous', nextS: 'Next', morePg: 'Continue', pgN: (i, n) => `page ${i} / ${n}`,
   taughtB: '✓ Taught in class', markB: 'Mark as taught', taughtT: n => `✓ ${n}: marked as taught`, untaughtT: n => `${n}: mark removed`, exOf: k => `Examples for this part (${k})`, allS: 'All',
   toTh: 'Theory', genH: 'New problems', genP: n => `${n} problems, new every time; answers checked with SymPy. Type the answer (e.g. 3/4, 2-5i) or pick one.`, genN: '🎲 New set', genC: 'Check', genOk: 'Correct!', genTry: 'Not right. Try again.', genHint: 'Hint', genSol: 'Solution', genSol2: 'Wrong twice: here is the full solution', genNo: 'Answer', genS: (a, n) => `${a} / ${n} correct`, genBad: 'Could not read the answer', prInc: 'Problems only from the parts taught in class:', prAll: 'No part is marked as taught yet, so the problems cover all parts. A part counts as taught when its theory has been on the screen for 2 minutes, or when you press “Next ›” after at least 1 minute; you can also mark it by hand with ✓.', prSelf: 'Solve on your own (with answers)', taughtL: 'green: taught in class', lesson: (m, k) => `Class: ${k} parts, ~${m} min`,
   dz: 'Drawing', dz_d: 'The scene: rotate it, drag the points', besideM: 'Open beside', max2: m => `Two missions at a time: "${m}" was closed`, hideL: 'Hide the topic list', showL: 'Show the topic list', hideR: 'Hide the missions panel', showR: 'Show the missions panel', closeP: 'Close', rotL: 'Landscape', rotH: 'Turn your phone sideways', rotP: 'In landscape the drawing and the text sit side by side, as on a computer.', rotGo: 'Landscape view', rotNo: 'Later', rotFail: 'Turn the phone sideways by hand (screen auto-rotate must be on).',
   rvT: 'Type a value and press Enter: 3+2i, √13, π/3 or 60°', rbad: 'Could not read the value. Examples: 3+2i, −1.5, √13, π/3, 60°, 2(cos 60° + i sin 60°)', rclamp: (k, a, b) => `${k}: kept within ${a} … ${b}`,
   aigenS: (t, inc, exc) => `Make 5 new practice problems of different difficulty on these parts of the topic "${t}": ${inc}.` + (exc ? ` Do not use these parts (they have not been taught yet): ${exc}.` : '') + ` For each: the problem, a short step-by-step solution and the answer. In English, formulas in LaTeX ($...$).` } };
const u = k => U[B.LANG][k];
const tx = o => o == null ? '' : typeof o === 'string' ? o : (o[B.LANG] || o.uz);
const $ = id => document.getElementById(id);
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const ICON = {
  why: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2zm-3 17h6v1a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z"/></svg>',
  th: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4zm4 4v2h6V8zm0 4v2h6v-2z"/></svg>',
  ex: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>',
  pr: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 2 7l10 5 10-5zm-8 9v5l8 4 8-4v-5l-8 4z"/></svg>',
  dz: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 3 7v10l9 5 9-5V7zm0 2.3L18.6 8 12 11.7 5.4 8zM5 9.7l6 3.4v6.6l-6-3.3zm8 10v-6.6l6-3.4v6.7z"/></svg>' };
// the missions are panes in the center (teacher review 2026-12-19): 'dz' is the drawing (the 3D / 2D scene)
const MS = [['why', '#13a58a'], ['th', '#ff8a3d'], ['dz', '#0f9bd7'], ['ex', '#7c5cff'], ['pr', '#2f80ed']];

const stage = createStage($('stage'));
let cur = 0, curSc = null, readQ = false;
if (!B.S.seen) B.S.seen = {};

function renderList() {
  let h = '', ch = 0;
  // the teacher's lock: a small padlock, shut and grey when the topic is closed to students, open and green when it is open
  // (owner 2026-12-24: the worded pills were too big and covered the titles; the words stay in the tooltip)
  const padlock = shut => `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="${shut ? 'M8 11V8a4 4 0 0 1 8 0v3' : 'M8 11V8a4 4 0 0 1 7.6-1.7'}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/></svg>`;
  TOPICS.forEach((t, i) => {
    if (t.ch !== ch) { ch = t.ch; const chIds = TOPICS.filter(x => x.ch === ch).map(x => x.id), allOpen = chIds.every(id => !isLocked(id));
      h += `<div class="chh"><i style="background:${t.col}"></i><span style="flex:1">${ROMAN[ch]} · ${tx(CHS[ch])}</span>${LOCK.teacher ? `<span class="chk${allOpen ? ' open' : ''}" role="button" tabindex="0" data-ch="${ch}" title="${allOpen ? u('lockCh') : u('openCh')}">${padlock(!allOpen)}</span>` : ''}</div>`; }
    const lk = isLocked(t.id);
    h += `<button class="ti${i === cur ? ' on' : ''}${lk ? ' locked' : ''}" data-i="${i}" style="--tc:${t.col}"><span class="orb">${lk && !LOCK.teacher ? '🔒' : t.id}</span><span style="min-width:0"><b>${tx(t.t)}</b><small>${lk && !LOCK.teacher ? u('lockedS') : tx(t.sub)}</small></span>`
      + (LOCK.teacher ? `<span class="lk${lk ? '' : ' open'}" role="button" tabindex="0" data-id="${t.id}" title="${lk ? u('openT') : u('lockT')}">${padlock(lk)}</span>` : (lk ? '<span class="lk2">🔒</span>' : '')) + `<span class="vtag">${u('sel')}</span></button>`;
    if (i === cur && !(lk && !LOCK.teacher) && t.plan.length) {
      const S = t.sec || [];
      h += `<ol class="tplan" style="--tc:${t.col}">${t.plan.map(p => { const j = S.findIndex(x => x.n === p.n), tg = isTaught(t.id, p.n);
        return `<li ${j >= 0 ? `data-s="${j}"` : 'data-th="1"'} class="${j >= 0 && j === secI ? 'on' : ''}${tg ? ' tg' : ''}" role="button" tabindex="0"><b>${p.n}</b><span title="${B.esc(tx(p.t))}">${B.esc(tx(p.t))}</span><i>${tg ? '✓' : ''}</i></li>`; }).join('')}</ol>`;
      if (S.length) h += `<p class="tleg" style="--tc:${t.col}"><em style="font-style:normal">${u('lesson')(S.reduce((a, x) => a + x.min, 0), S.length)}</em><span>● ${u('taughtL')}</span></p>`;
    }
  });
  $('list').innerHTML = h;
  const n = Object.keys(B.S.seen).length; $('seenN').textContent = n + ' / ' + TOPICS.length; $('seenBar').style.width = (100 * n / TOPICS.length) + '%';
}
$('list').addEventListener('click', e => {
  const k = e.target.closest('.lk[data-id]'), c = e.target.closest('.chk');
  if (k) { e.stopPropagation(); toggleLock([k.dataset.id]); return; }
  if (c) { const ids = TOPICS.filter(x => x.ch === +c.dataset.ch).map(x => x.id); toggleLock(ids, ids.every(id => !isLocked(id))); return; }
  const li = e.target.closest('.tplan li');
  if (li) { if (li.dataset.s !== undefined) goSec(+li.dataset.s, true); else openM('th'); document.body.classList.remove('menu'); return; }
  const b = e.target.closest('.ti'); if (!b) return; select(+b.dataset.i); document.body.classList.remove('menu');
  // a topic with a full lesson starts with "Why do we need it?" (teacher review), once per visit
});
$('list').addEventListener('keydown', e => { const li = e.target.closest('.tplan li'); if (li && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); li.click(); } });

let firstSel = true;
function select(i, fromHash) {
  const old = cur; cur = (i + TOPICS.length) % TOPICS.length;
  // every topic opens with "Why do we need it?" alone: the teacher reads it, then theory starts (teacher review 2026-12-19, second round)
  if (firstSel || cur !== old) SEL = ['why']; firstSel = false; const t = TOPICS[cur]; curSc = SC[t.sc];
  document.documentElement.style.setProperty('--tc', t.col);
  const P = {}; curSc.params.forEach(q => P[q.k] = q.v);
  const S0 = (t.sec || [])[0]; if (S0 && S0.p && !S0.st.length) Object.assign(P, S0.p);   // a lesson without steps opens on its first subsection's picture (2.6)
  const vq = curSc.params.find(q => q.view), v2 = view2D();
  if (vq && v2 !== null) P[vq.k] = v2 ? vq.min : vq.max;   // the scene's own 2D/3D follows the student's last choice
  stage.flatMode(!vq && v2 === true, flatDir());
  stage.load(curSc, P);
  B.S.seen[t.id] = 1; B.save();
  secI = (t.sec || []).length ? Math.max(0, secOfStep()) : -1; startTrack();
  renderHead(); renderParams(); renderReads(); renderLayers(); renderList(); renderMissions(); viewBtn(); setPlay(false); lockView(); layout(true);
  const on = $('list').querySelector('.ti.on'); if (on) on.scrollIntoView({ block: 'nearest' });
  if (!fromHash) { try { history.replaceState(null, '', '#' + t.id); } catch (e) {} }
}

// ----- the lesson, one subsection at a time (teacher review): the left list, the scene step and the theory sheet move together -----
let secI = -1, QUIET = false, exF = '';
if (!B.S.taught) B.S.taught = {};
const secs = () => TOPICS[cur].sec || [];
function secOfStep() { const S = secs(), st = stage.params.st; if (!S.length || st === undefined) return S.length ? 0 : -1; const j = S.findIndex(x => x.st.includes(st)); return j < 0 ? (secI >= 0 ? secI : 0) : j; }
function goSec(j, open) {
  const S = secs(); if (!S.length) return; j = Math.max(0, Math.min(S.length - 1, j));
  const same = j === secI; secI = j;
  if (stage.params.st !== undefined && !S[j].st.includes(stage.params.st)) { QUIET = true; stage.set('st', S[j].st[0]); QUIET = false; renderParams(); }
  if (!same) startTrack();
  if (S[j].f && curSc.formula && prettyF(S[j].f) !== prettyF(curSc.ftext || curSc.formula.v)) applyFormula(S[j].f);   // a subsection without steps shows its own sequence or function (2.1)
  if (S[j].p && !same) { const ks = Object.keys(S[j].p).filter(k => stage.params[k] !== S[j].p[k]); if (ks.length) { QUIET = true; setPlay(false); ks.forEach(k => stage.set(k, S[j].p[k])); QUIET = false; renderParams(); renderReads(); } }   // or sets the scene to its own picture (2.6)
  renderList(); if (has('why') && !same) renderPane('why'); if (open && !has('th')) openM('th'); else if (has('th')) renderPane('th');   // the theory takes the place of the open pane
}
// every change of a parameter, from the panel, a drag or play: the step moves the subsection, and the teacher is working with it
function paramChanged(k) { if (k === 'st') stepChanged(); if (curSc.params.some(q => q.view && q.k === k)) viewBtn(); }
function setParam(k, v) { stage.set(k, v); paramChanged(k); }
function stepChanged() {   // the step buttons in the right panel also move the active subsection
  setPlay(stage.playing ? stage.play(false) : false);   // what Play animates depends on the step
  const j = secOfStep(); if (secs().length && j !== secI) { secI = j; startTrack(); renderList(); if (has('th')) renderPane('th'); if (has('why')) renderPane('why'); }
}
// "taught" (teacher review 2026-12-19, second round): a subsection counts as explained only when its theory was on the screen.
// The clock runs only while the Nazariya pane shows that subsection (tab visible, topic open). After 2 minutes there, or when
// the teacher moves on with "Next part" after at least 1 minute, it is marked. Sliders, 2D/3D, Play or the other missions mark nothing.
// The ✓ button in the theory pane marks or unmarks it by hand.
const TG = { n: null, t: 0, done: false }, TG_AUTO = 120, TG_NEXT = 60;
function startTrack() { const S = secs(); TG.n = secI >= 0 && S[secI] ? S[secI].n : null; TG.t = 0; TG.done = TG.n ? isTaught(TOPICS[cur].id, TG.n) : true; }
const thOn = () => has('th') && !locked();
setInterval(() => { if (!TG.n || TG.done || document.hidden || !thOn() || (isLocked(TOPICS[cur].id) && !LOCK.teacher)) return; TG.t++; if (TG.t >= TG_AUTO) markTaught(TG.n, true); }, 1000);
function leaveSec() { if (TG.n && !TG.done && thOn() && TG.t >= TG_NEXT) markTaught(TG.n, true, true); }
function isTaught(id, n) { return !!((LOCK.taught && LOCK.taught.has(n)) || (B.S.taught[id] && B.S.taught[id][n])); }
function markTaught(n, on, quiet) {
  const id = TOPICS[cur].id, L = B.S.taught[id] || (B.S.taught[id] = {}); TG.done = true;
  if (!on && LOCK.taught && LOCK.taught.has(n) && !LOCK.teacher) { B.toast(u('onlyTeacher')); return; }
  if (on) L[n] = Date.now(); else delete L[n]; B.save();
  if (LOCK.teacher) { const T = new Set(LOCK.taught || []); if (on) T.add(n); else T.delete(n); LOCK.taught = T; saveLocks([...LOCK.open]); }
  renderList(); if (has('th')) { const b = paneB('th').querySelector('.tgb'); if (b) { b.classList.toggle('on', on); b.textContent = b.title = on ? u('taughtB') : u('markB'); } }
  ['th', 'pr'].forEach(m => { if (has(m)) { const ch = paneB(m).querySelector(`.sch [data-s="${secs().findIndex(x => x.n === n)}"]`); if (ch) ch.classList.toggle('tg', on); } });
  if (!quiet) B.toast(on ? u('taughtT')(n) : u('untaughtT')(n));
}
function taughtSecs() { const id = TOPICS[cur].id, S = secs(), T = S.filter(x => isTaught(id, x.n)); return { inc: T.length ? T : S, none: !T.length, exc: T.length ? S.filter(x => !T.includes(x)) : [] }; }
const secTitle = n => { const p = TOPICS[cur].plan.find(x => x.n === n); return p ? tx(p.t) : ''; };
const secPg = n => { const p = TOPICS[cur].plan.find(x => x.n === n); return p ? p.pg : ''; };
function secChips(on, cls = '') {   // 1.1.1 · 10′ … chips, used in the theory and practice sheets
  const id = TOPICS[cur].id; return `<div class="sch ${cls}">${secs().map((x, j) => `<button data-s="${j}" class="${j === on ? 'on' : ''}${isTaught(id, x.n) ? ' tg' : ''}" title="${B.esc(secTitle(x.n))}"><b>${x.n}</b><small>${x.min}′</small></button>`).join('')}</div>`; }
function blockHtml(b) {
  if (b.k === 'h') return `<h4 class="wh">${tx(b.t)}</h4>`;
  if (b.k === 'p') return `<p class="tp">${tx(b.t)}</p>`;
  if (b.k === 'd') return `<div class="tdef">${tx(b.t)}</div>`;
  if (b.k === 'r') return `<div class="trem">${tx(b.t)}</div>`;
  if (b.k === 'f') return `<div class="tf"><div>$$${tx(b.t)}$$</div>${b.l ? `<span>${B.esc(b.l)}</span>` : ''}</div>`;
  if (b.k === 'e') return `<div class="tex"><div class="q">${tx(b.q)}</div><div class="s">► ${tx(b.s)} ◄</div></div>`;
  return ''; }
const qaHtml = list => list.map((x, i) => `<div class="qa"><span>${i + 1}.</span><div>${tx(x.q)}</div><button class="b3 sa">${u('showA')}</button><div class="an">${tx(x.a)}</div></div>`).join('');
// a worked example as a card that opens step by step; used by the examples pane and, for its subsection, at the end of the theory
const exCard = (x, i) => `<div class="exc" data-i="${i}"><div class="eh">${u('exN')(i + 1)}</div><div class="eq">${tx(x.q)}</div><div class="stp2"></div>
      <div class="row"><button class="b3 p nx">${u('step')}</button><button class="b3 al">${u('all')}</button></div></div>`;
function exWire(body, t) {
  body.querySelectorAll('.exc').forEach(card => {
    const x = t.ex[+card.dataset.i]; let k = 0; const st = card.querySelector('.stp2'), row = card.querySelector('.row');
    const next = () => { if (k < x.s.length) { const d = document.createElement('div'); d.className = 'es'; d.innerHTML = tx(x.s[k]); st.appendChild(d); B.math(d); k++; }
      else if (k === x.s.length) { const d = document.createElement('div'); d.className = 'ea'; d.innerHTML = `${u('ans')}: ${tx(x.a)}`; st.appendChild(d); B.math(d); k++; row.remove(); } };
    card.querySelector('.nx').onclick = () => { next(); }; card.querySelector('.al').onclick = () => { while (k <= x.s.length) next(); };
  });
}
function renderSecTheory(body) {
  const t = TOPICS[cur], S = secs(), j = Math.max(0, secI), x = S[j], k = t.ex.filter(e => e.sec === x.n).length, tg = isTaught(t.id, x.n);
  body.innerHTML = secChips(j) + `<h3 class="sth"><b>${x.n}</b>${B.esc(secTitle(x.n))}<small>${u('pgS')(secPg(x.n))} · ${u('secMin')(x.min)}</small></h3>`
    + `<div class="goal"><b>🎯 ${u('goal')}:</b> ${tx(x.goal)}</div><div class="thNote"></div>` + x.body.map(blockHtml).join('')
    + (k ? `<h4 class="wh exg">✍️ ${u('exOf')(k)}</h4>` + t.ex.map((e, i) => e.sec === x.n ? exCard(e, i) : '').join('') : '')   // teacher review: the subsection's worked examples, not extra check questions (those stay in practice)
    + `<div class="row snav"><span class="pgc"><button class="b3 sp" ${j ? '' : 'disabled'} title="${u('prevS')}" aria-label="${u('prevS')}">‹</button><span class="sn">${j + 1} / ${S.length}</span><button class="b3 p sx" ${j < S.length - 1 ? '' : 'disabled'} title="${u('nextS')}" aria-label="${u('nextS')}">›</button></span><button class="b3 tgb${tg ? ' on' : ''}" title="${tg ? u('taughtB') : u('markB')}">${tg ? u('taughtB') : u('markB')}</button></div>`;   // owner, 2026-12-21: ‹ page › in the middle, no words on the arrows
}
// The theory as slides (owner, 2026-12-21: "on the classroom board scrolling down is awkward"): a subsection's sheet is cut
// into pages that fit the pane, whole blocks only (a finished thought stays on one page); "Davomi ›" shows the next page,
// and on the last page "Keyingi ›" goes on to the next subsection. The title and the buttons stay on every page. Where the
// pane is not limited in height (a phone, portrait) everything fits on one page and nothing changes.
const PG = { i: 0, n: 1, key: '', items: [], start: [0] };
function thItems(body) { return [...body.children].filter(e => !e.matches('.sch, .sth, .snav')); }
function thFit(body) {   // owner, 2026-12-21: on a big screen (a projector, the board) the theory is too small; it grows with its pane, never shrinks
  const pr = body.closest('.pane').getBoundingClientRect(), f = Math.max(1, Math.min(pr.width / 620, pr.height / 540, 1.4));
  const v = String(Math.round(f * 100) / 100); if (body.style.getPropertyValue('--fz') !== v) body.style.setProperty('--fz', v);
}
function thPaginate(body, keep) {
  thFit(body); const items = thItems(body); items.forEach(e => e.classList.remove('pgh'));
  const first = items[PG.start[PG.i]] || null; body.scrollTop = 0;
  PG.items = items; PG.start = [0];
  const br = body.getBoundingClientRect(), cs = getComputedStyle(body), z = br.height / (body.clientHeight || 1);
  const nav = body.querySelector('.snav'), head = e => e.matches('h4, h5, .wh');
  if (items.length && body.scrollHeight > body.clientHeight + 2) {
    const foot = nav ? nav.getBoundingClientRect().height + 14 * z : 0;
    const top0 = items[0].getBoundingClientRect().top, avail = br.bottom - parseFloat(cs.paddingBottom) * z - foot - top0;
    let p0 = 0, pageTop = top0;
    for (let k = 1; k < items.length; k++) { const r = items[k].getBoundingClientRect();
      if (r.bottom - pageTop > avail && k > p0) {   // does not fit: a new page, which takes the heading just above it along
        let c = k; while (c - 1 > p0 && head(items[c - 1])) c--;
        PG.start.push(c); p0 = c; pageTop = items[c].getBoundingClientRect().top; } }
  }
  PG.n = PG.start.length; PG.i = keep && first ? Math.max(0, PG.start.filter(k => k <= items.indexOf(first)).length - 1) : PG.last ? PG.n - 1 : 0; PG.last = false;
  thShow(body);
}
function thShow(body) {
  const a = PG.start[PG.i], b = PG.i + 1 < PG.n ? PG.start[PG.i + 1] : PG.items.length;
  PG.items.forEach((e, k) => e.classList.toggle('pgh', k < a || k >= b)); body.scrollTop = 0;
  const S = secs(), j = Math.max(0, secI), sp = body.querySelector('.sp'), sx = body.querySelector('.sx'), sn = body.querySelector('.sn');
  if (sp) sp.disabled = !j && !PG.i;
  if (sx) { const more = PG.i < PG.n - 1, l = more ? u('morePg') : u('nextS'); sx.disabled = !more && j >= S.length - 1; sx.title = l; sx.setAttribute('aria-label', l); sx.classList.toggle('nx2', !more); }
  if (sn) sn.innerHTML = PG.n > 1 ? `<small>${S[j].n} · ${u('pgN')(PG.i + 1, PG.n)}</small><i>${PG.start.map((_, k) => `<b class="${k === PG.i ? 'on' : ''}"></b>`).join('')}</i>` : `${j + 1} / ${S.length}`;
  body.classList.toggle('paged', PG.n > 1);
}
// pages are cut again when the pane changes size, the fonts arrive, or a worked example opens a step and outgrows its page
function thRecut() { if (has('th') && secs().length) { const b = paneB('th'); if (b.clientHeight) thPaginate(b, true); } }
let thRT = 0; const thLater = () => { clearTimeout(thRT); thRT = setTimeout(thRecut, 120); };
addEventListener('resize', thLater); if (document.fonts && document.fonts.ready) document.fonts.ready.then(thLater);
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.pb'); if (b && b === paneB('th') && b.scrollHeight > b.clientHeight + 2) setTimeout(thRecut, 30); });
function thStep(d) {   // next or previous page; past the ends, the next or previous subsection
  const body = paneB('th');
  if (d > 0 && PG.i < PG.n - 1) { PG.i++; thShow(body); return; }
  if (d < 0 && PG.i > 0) { PG.i--; thShow(body); return; }
  if (d > 0) leaveSec(); else PG.last = true;   // back from a first page: the previous subsection's last page, as in slides
  goSec(secI + d, true); PG.last = false;
}
// the home page (owner, 2026-12-20): the logo opens it; every chapter and topic as cards, "continue", the panel and settings
const HT = {
  uz: { cont: 'Davom etish', expl: n => `${n} / 32 mavzu ko'rilgan`, topics: 'Mavzular', seen: "ko'rilgan", close: 'Yopish',
    cls: 'Sinfim', noCls: "Sinfga qo'shilish", noClsP: "O'qituvchi aytgan kod bilan", mkP: "yoki o'z sinfingizni yarating", tP: n => `o'qituvchi · kod ${n}`, sP: 'talaba', frz: 'muzlatilgan',
    panel: 'Panel', panelP: 'Natijalar va sinflar', signIn: 'Kirish', signInP: 'Google bilan, parolsiz', set: 'Sozlamalar', setP: "Til, panellar, matn o'lchami, sinflar", hw: 'Uy vazifalari', hwP: "Muddatlar, topshirish va baholar",
    subj: 'Fanlar', encT: 'Ensiklopediya', encP: 'Fanning barcha mavzulari bitta 3D kitobda: varaqlang, muhrni bosing — mavzu ochiladi', compH: 'Axborot texnologiyalari', compS: "Kompyuter savodxonligi · Tizimlar dizayni · Kiberxavfsizlik", compT: 'Kompyuter savodxonligi', compP: "Kompyuterni o'zing yig': 3D qismlar, narxlar, darslar va test", archT: 'Tizimlar dizayni', archP: "So'rov yo'lidan millionlab foydalanuvchigacha: MIT asosida, 3D sxemalar", secT: 'Kiberxavfsizlik', secP: "MIT 6.858 asosida, xotira hujumlaridan AI davrigacha: 12 dars, 3D sxemalar", math: 'Matematika', mathP: 'Hisob · 7 bob, 32 mavzu', bio: 'Odam tanasi 3D', bioP: "80 dan ortiq a'zo, shifokorlar va olimlar", lib: "3D a'zolar kutubxonasi", libP: "Barcha a'zolar 3D ko'rinishda: qismlari, faktlar, ichki tuzilishi (skaner)", bioH: 'Biologiya', mathH: 'Matematika', bioS: "1–4-kurs: Botanika, anatomiya, metodika · 3D tana, a'zolar, tishlar", bioC: "Universitet kurslari yillar bo'yicha, matematika kabi: nima uchun kerak, nazariya (slaydlar) va 3D chizma.", yr: n => n ? `${n}-kurs` : "Qo'shimcha", dent: 'Stomatologiya', dentP: "Tishlar 3D: tuzilishi, turlari, kasalliklar, davolash, test", cell: 'Hujayra arxitekturasi', cellP: "5 hujayra 3D: o'simlik, hayvon, leykotsit, neyron, DNK", histH: 'Tarix', histS: "Globallashuv · Yangi O'zbekiston tarixi · xaritalar va janglar", histC: "Ikki fan matematika kabi: nima uchun kerak, nazariya (slaydlar), 3D va 2D animatsiya (xaritalar, janglar, vaqt chizig'i) va test.", histN: 'mavzu', physH: 'Fizika', physS: "2 semestr · darslik stolda: 3D asboblar, formulalar, misollar", physC: "Har bir ma'ruza stol ustidagi ochiq darslik kabi: chap sahifada formula va savol, o'ng sahifada jonli 3D asbob; nima uchun kerak, nazariya, misollar va test." },
  ru: { cont: 'Продолжить', expl: n => `просмотрено тем: ${n} / 32`, topics: 'Темы', seen: 'просмотрено', close: 'Закрыть',
    cls: 'Мой класс', noCls: 'Присоединиться к классу', noClsP: 'По коду от преподавателя', mkP: 'или создайте свой класс', tP: n => `преподаватель · код ${n}`, sP: 'студент', frz: 'заморожен',
    panel: 'Панель', panelP: 'Результаты и классы', signIn: 'Войти', signInP: 'Через Google, без пароля', set: 'Настройки', setP: 'Язык, панели, размер текста, классы', hw: 'Домашние задания', hwP: 'Сроки, сдача и оценки',
    subj: 'Предметы', encT: 'Энциклопедия', encP: 'Все темы предмета в одной 3D-книге: листайте, нажмите на печать — откроется тема', compH: 'Информационные технологии', compS: 'Компьютерная грамотность · Проектирование систем · Кибербезопасность', compT: 'Компьютерная грамотность', compP: 'Собери компьютер сам: 3D-детали, цены, уроки и тест', archT: 'Проектирование систем', archP: 'От пути запроса до миллионов пользователей: по MIT, 3D-схемы', secT: 'Кибербезопасность', secP: 'По MIT 6.858, от атак на память до эпохи ИИ: 12 уроков, 3D-схемы', math: 'Математика', mathP: 'Hisob · 7 глав, 32 темы', bio: 'Тело человека 3D', bioP: 'Более 80 органов, врачи и учёные', lib: 'Библиотека органов в 3D', libP: 'Все органы в 3D: части, факты, внутреннее строение (скан)', bioH: 'Биология', mathH: 'Математика', bioS: '1–4 курс: ботаника, анатомия, методика · 3D-тело, органы, зубы', bioC: 'Университетские курсы по годам, как в математике: зачем это нужно, теория (слайды) и 3D-чертёж.', yr: n => n ? `${n} курс` : 'Дополнительно', dent: 'Стоматология', dentP: 'Зубы в 3D: строение, виды, болезни, лечение, тест', cell: 'Архитектура клетки', cellP: '5 клеток в 3D: растительная, животная, лейкоцит, нейрон, ДНК', histH: 'История', histS: 'Глобализация · История Нового Узбекистана · карты и битвы', histC: 'Два предмета, как в математике: зачем это нужно, теория (слайды), 3D- и 2D-анимация (карты, битвы, лента времени) и тест.', histN: 'тем', physH: 'Физика', physS: '2 семестра · учебник на столе: 3D-приборы, формулы, примеры', physC: 'Каждая лекция — открытый учебник на столе: слева формула и вопрос, справа живой 3D-прибор; зачем это нужно, теория, примеры и тест.' },
  en: { cont: 'Continue', expl: n => `${n} / 32 topics explored`, topics: 'Topics', seen: 'explored', close: 'Close',
    cls: 'My class', noCls: 'Join a class', noClsP: 'With the code from your teacher', mkP: 'or create your own class', tP: n => `teacher · code ${n}`, sP: 'student', frz: 'frozen',
    panel: 'Panel', panelP: 'Progress and classes', signIn: 'Sign in', signInP: 'With Google, no password', set: 'Settings', setP: 'Language, panels, text size, classes', hw: 'Homework', hwP: 'Deadlines, hand-in and grades',
    subj: 'Subjects', encT: 'Encyclopedia', encP: 'Every topic of the subject in one 3D book: leaf through it, click a seal to open the topic', compH: 'Information technology', compS: 'Computer literacy · System design · Cybersecurity', compT: 'Computer literacy', compP: 'Build a PC yourself: 3D parts, prices, lessons and a test', archT: 'System design', archP: 'From a request\'s journey to millions of users: based on MIT, 3D diagrams', secT: 'Cybersecurity', secP: 'Based on MIT 6.858, from memory attacks to the AI era: 12 lessons, 3D diagrams', math: 'Mathematics', mathP: 'Hisob · 7 chapters, 32 topics', bio: 'The human body in 3D', bioP: 'More than 80 organs, doctors and scientists', lib: '3D organ library', libP: 'Every organ in 3D: parts, facts, inner structure (scan)', bioH: 'Biology', mathH: 'Mathematics', bioS: 'Years 1–4: botany, anatomy, teaching · 3D body, organs, teeth', bioC: 'University courses by year, laid out like the maths: why it matters, theory as slides and a 3D drawing.', yr: n => n ? `Year ${n}` : 'Extra', dent: 'Dentistry', dentP: 'Teeth in 3D: structure, types, diseases, treatment, quiz', cell: 'Cell architecture', cellP: '5 cells in 3D: plant, animal, white blood cell, neuron, DNA', histH: 'History', histS: 'Globalisation · History of New Uzbekistan · maps and battles', histC: 'Two subjects laid out like the maths: why it matters, theory as slides, 3D and 2D animation (maps, battles, timelines) and a quiz.', histN: 'topics', physH: 'Physics', physS: '2 semesters · a textbook on a desk: 3D apparatus, formulas, examples', physC: 'Each lecture is an open textbook on a desk: the formula and a question on the left page, a live 3D apparatus on the right; why it matters, theory, worked examples and a quiz.' } };
const ht = k => HT[B.LANG][k];
// the biology page (body.html) is built next to index.html on the website and in the APK, not in the claude.ai copy
const HAS_BODY = !/claude\.ai|claudeusercontent|claude\.site/.test(location.hostname);
let homeCh = null;   // the chapter unfolded on the home page (the current topic's at first)
const HISTC = /*HISTC*/null;   // the History subjects (content/history), each opens the history explorer (history.html)
const BIOC = /*BIOC*/null;
const SUBJC = /*SUBJC*/null;   // every subject's courses with their topic titles (build: biology and history), for the home rows
// topics seen in the biology and history explorers (they keep 'bio:<course>.<k>' / 'hist:<course>.<k>', matqalqon-seen-sub)
const seenSub = () => { try { return JSON.parse(localStorage.getItem('matqalqon-seen-sub') || '{}') || {}; } catch (e) { return {}; } };
let homeCo = null;
const subPct = kind => { const L = (SUBJC && SUBJC[kind]) || [], all = L.reduce((n, c) => n + c.topics.length, 0), sn = seenSub(); return all ? Math.round(Object.keys(sn).filter(k => k.startsWith(kind + ':')).length / all * 100) : 0; };   // the open course row of the biology or history subject
// a course row in the maths chapters' design (owner, 2026-12-22: every subject looks like Mathematics): icon, name, progress, n / total; open, its topics
function courseRows(kind, page) {
  const L = (SUBJC && SUBJC[kind]) || [], seen = seenSub();
  return L.map(c => { const n = c.topics.filter((_, k) => seen[kind + ':' + c.id + '.' + (k + 1)]).length, open = homeCo === kind + ':' + c.id;
    const sub = kind === 'bio' && c.year ? ht('yr')(c.year) : '';
    return `<section class="hch${open ? ' open' : ''}"><button class="chb" data-co="${kind}:${c.id}" aria-expanded="${open}"><span class="rn">${c.ic}</span><span class="nm">${B.esc(tx(c.t))}${sub ? `<small>${B.esc(sub)}</small>` : ''}</span><i><em style="width:${Math.round(n / Math.max(1, c.topics.length) * 100)}%"></em></i><span class="ct">${n} / ${c.topics.length}</span><span class="cv">${open ? '▾' : '▸'}</span></button>`
      + (open ? `<div class="hg">${c.topics.map((t, k) => { const id = kind + ':' + c.id + '.' + (k + 1), lk = subLocked(id) && !LOCK.teacher;
        return `<a class="hc${lk ? ' lk' : ''}${seen[id] ? ' sn' : ''}" href="${page}#${c.id}.${k + 1}"><b>${k + 1}</b><span>${B.esc(tx(t))}</span><em>${lk ? '🔒' : seen[id] ? '✓' : ''}</em></a>`; }).join('')}</div>` : '') + `</section>`; }).join('');
}   // the biology courses by year (content/bio/course.py), each opens the biology explorer (biology.html)
const SUBJ = { get v() { try { const v = localStorage.getItem('matqalqon-subj'); return v === 'bio' || v === 'hist' || v === 'phys' || v === 'comp' || v === 'none' ? v : 'math'; } catch (e) { return 'math'; } }, set v(x) { try { localStorage.setItem('matqalqon-subj', x); } catch (e) {} } };
function renderHome() {
  const t = TOPICS[cur], chs = [...new Set(TOPICS.map(x => x.ch))], seen = B.S.seen || {}, nSeen = TOPICS.filter(x => seen[x.id]).length;
  let A = null; try { A = ACC; } catch (e) {}   // account.js (website accounts) may not have started yet
  const acc = A && A.sb && A.ready, user = acc && A.user, cls = user && A.cls;
  if (homeCh === null) homeCh = t.ch;
  // the subject icons: 3D renders of the project's own models (app/subject_icons.js, made by tools/icon/subjects.py); the emoji
  // stays where the icons are not bundled
  const SIC = (k, e) => typeof SUBJ_ICONS !== 'undefined' && SUBJ_ICONS[k] ? `<span class="ic im ${k}"><img src="${SUBJ_ICONS[k]}" alt="" width="52" height="52"></span>` : `<span class="ic">${e}</span>`;
  const tile = (id, ic, h, p, extra) => `<button class="tile${extra || ''}" id="${id}"><span class="ic">${ic}</span><span class="tx"><b></b><small></small></span>${p === null ? '' : '<span class="ar">›</span>'}</button>`;
  $('homeB').innerHTML = `<div class="hh"><div class="hl">${document.querySelector('.brand svg').outerHTML}<div><b>MatQalqon</b></div></div><div class="hlang" role="group" aria-label="Til / Язык / Language">${['uz', 'ru', 'en'].map(l => `<button data-hl="${l}" class="${B.LANG === l ? 'on' : ''}">${l.toUpperCase()}</button>`).join('')}</div><button class="x" id="homeX" aria-label="${ht('close')}">✕</button></div>`
    + `<div class="tiles"><button class="tile main" id="homeC"><span class="ic">▶</span><span class="tx"><small>${ht('cont')}</small><b>§ ${t.id} · ${B.esc(tx(t.t))}</b><i><em style="width:${Math.round(nSeen / TOPICS.length * 100)}%"></em></i><small>${ht('expl')(nSeen)}</small></span></button>`
    + (acc ? tile('homeK', '👥') : '') + (user ? tile('homeW', '📚') : '') + (acc ? tile('homeP2', '👤') : '') + tile('homeS', '⚙') + `</div>`
    // the subjects (owner, 2026-12-21): a card for each; the chosen one shows its own topics below it
    + (HAS_BODY ? `<h3 class="hsec">${ht('subj')}</h3><div class="subj2">`
      + `<button class="sjb math${SUBJ.v === 'math' ? ' on' : ''}" id="homeM" data-subj="math" aria-pressed="${SUBJ.v === 'math'}">${SIC('math', '∫')}<span class="tx"><b>${ht('mathH')}</b><small>${ht('mathP')}</small><i><em style="width:${Math.round(nSeen / TOPICS.length * 100)}%"></em></i></span><span class="ar">${SUBJ.v === 'math' ? '▾' : '▸'}</span></button>`
      + `<button class="sjb bio${SUBJ.v === 'bio' ? ' on' : ''}" id="homeBT" data-subj="bio" aria-pressed="${SUBJ.v === 'bio'}">${SIC('bio', '🧬')}<span class="tx"><b>${ht('bioH')}</b><small>${ht('bioS')}</small><i><em style="width:${subPct('bio')}%"></em></i></span><span class="ar">${SUBJ.v === 'bio' ? '▾' : '▸'}</span></button>`
      + (HISTC ? `<button class="sjb hist${SUBJ.v === 'hist' ? ' on' : ''}" id="homeHT" data-subj="hist" aria-pressed="${SUBJ.v === 'hist'}">${SIC('hist', '🏛️')}<span class="tx"><b>${ht('histH')}</b><small>${ht('histS')}</small><i><em style="width:${subPct('hist')}%"></em></i></span><span class="ar">${SUBJ.v === 'hist' ? '▾' : '▸'}</span></button>` : '')
      + (SUBJC && SUBJC.phys ? `<button class="sjb phys${SUBJ.v === 'phys' ? ' on' : ''}" id="homePT" data-subj="phys" aria-pressed="${SUBJ.v === 'phys'}">${SIC('phys', '⚛️')}<span class="tx"><b>${ht('physH')}</b><small>${ht('physS')}</small><i><em style="width:${subPct('phys')}%"></em></i></span><span class="ar">${SUBJ.v === 'phys' ? '▾' : '▸'}</span></button>` : '')
      + `<button class="sjb comp${SUBJ.v === 'comp' ? ' on' : ''}" id="homeCT" data-subj="comp" aria-pressed="${SUBJ.v === 'comp'}">${SIC('comp', '🖥️')}<span class="tx"><b>${ht('compH')}</b><small>${ht('compS')}</small></span><span class="ar">${SUBJ.v === 'comp' ? '▾' : '▸'}</span></button>` + `</div>` : '')
    // the chosen subject's encyclopedia (owner, 2026-12-29): one volume, its topics inside (encyclopedia.html)
    + (HAS_BODY && SUBJ.v !== 'none' ? `<div class="tiles"><a class="tile ency" id="homeEnc" href="encyclopedia.html#${{ math: 'math', bio: 'bio', hist: 'hist', phys: 'phys', comp: 'it' }[SUBJ.v] || 'math'}"><span class="ic">📖</span><span class="tx"><b>${ht('encT')}</b><small>${ht('encP')}</small></span><span class="ar">›</span></a></div>` : '')
    + (HAS_BODY && SUBJ.v === 'comp' ? `<section class="sj bio"><div class="tiles"><a class="tile" id="homePC" href="pc.html"><span class="ic">🛠️</span><span class="tx"><b>${ht('compT')}</b><small>${ht('compP')}</small></span><span class="ar">›</span></a>`
      + `<a class="tile" id="homeArch" href="arch.html"><span class="ic">🧩</span><span class="tx"><b>${ht('archT')}</b><small>${ht('archP')}</small></span><span class="ar">›</span></a>`
      + `<a class="tile" id="homeSec" href="security.html"><span class="ic">🛡️</span><span class="tx"><b>${ht('secT')}</b><small>${ht('secP')}</small></span><span class="ar">›</span></a></div></section>` : '')
    + (HAS_BODY && HISTC && SUBJ.v === 'hist' ? `<h3 class="hsec">🏛️ ${ht('histH')} · ${ht('topics')}</h3><p class="hnote">${ht('histC')}</p>` + courseRows('hist', 'history.html') : '')
    + (HAS_BODY && SUBJC && SUBJC.phys && SUBJ.v === 'phys' ? `<h3 class="hsec">⚛️ ${ht('physH')} · ${ht('topics')}</h3><p class="hnote">${ht('physC')}</p>` + courseRows('phys', 'physics.html') : '')
    + (HAS_BODY && SUBJ.v === 'bio' ? `<section class="sj bio"><div class="tiles"><a class="tile" id="homeBio" href="body.html"><span class="ic">🧠</span><span class="tx"><b>${ht('bio')}</b><small>${ht('bioP')}</small></span><span class="ar">›</span></a><a class="tile" id="homeLib" href="organs.html"><span class="ic">🔬</span><span class="tx"><b>${ht('lib')}</b><small>${ht('libP')}</small></span><span class="ar">›</span></a><a class="tile" id="homeDent" href="dental.html"><span class="ic">🦷</span><span class="tx"><b>${ht('dent')}</b><small>${ht('dentP')}</small></span><span class="ar">›</span></a><a class="tile" id="homeCell" href="cells.html"><span class="ic">🧫</span><span class="tx"><b>${ht('cell')}</b><small>${ht('cellP')}</small></span><span class="ar">›</span></a></div>`
      // owner 2026-12-24: the courses (Botanika, anatomy, Metodika, dentistry) sit inside the biology box, under its tiles
      + `<h3 class="hsec">🧬 ${ht('bioH')} · ${ht('topics')}</h3><p class="hnote">${ht('bioC')}</p>` + courseRows('bio', 'biology.html') + `</section>` : '')
    + (HAS_BODY && SUBJ.v !== 'math' ? '' : `<h3 class="hsec">∫ ${ht('math')} · ${ht('topics')}</h3>`
    + chs.map(ch => { const ids = TOPICS.filter(x => x.ch === ch), n = ids.filter(x => seen[x.id]).length, open = ch === homeCh;
      return `<section class="hch${open ? ' open' : ''}"><button class="chb" data-ch="${ch}" aria-expanded="${open}"><span class="rn">${ROMAN[ch]}</span><span class="nm">${B.esc(tx(CHS[ch]))}</span><i><em style="width:${Math.round(n / ids.length * 100)}%"></em></i><span class="ct">${n} / ${ids.length}</span><span class="cv">${open ? '▾' : '▸'}</span></button>`
        + (open ? `<div class="hg">${ids.map(x => { const lk = isLocked(x.id) && !LOCK.teacher; return `<button class="hc${lk ? ' lk' : ''}${seen[x.id] ? ' sn' : ''}${x.id === t.id ? ' cur' : ''}" data-i="${TOPICS.indexOf(x)}"><b>${x.id}</b><span>${B.esc(tx(x.t))}</span><em>${lk ? '🔒' : seen[x.id] ? '✓' : ''}</em></button>`; }).join('')}</div>` : '') + `</section>`; }).join(''));
  // tile texts: class names come from users, so textContent
  const put = (id, h, p) => { const el = $(id); if (!el) return; el.querySelector('.tx b').textContent = h; el.querySelector('.tx small').textContent = p; };
  if (acc) {
    if (cls) put('homeK', ht('cls') + ': ' + cls.name, (A.mem.find(m => m.class_id === cls.id) || {}).role === 'teacher' ? ht('tP')(cls.code) + (cls.frozen ? ' · ❄ ' + ht('frz') : '') : ht('sP'));
    else put('homeK', ht('noCls'), ht('noClsP') + ', ' + ht('mkP'));
    put('homeP2', user ? ht('panel') : ht('signIn'), user ? ht('panelP') : ht('signInP'));
  }
  put('homeW', ht('hw'), ht('hwP'));
  put('homeS', ht('set'), ht('setP'));
}
function openHome(first) { homeCh = null; renderHome(); $('homeP').hidden = false; $('homeP').scrollTop = 0; if (location.hash !== '#home') try { history[first ? 'replaceState' : 'pushState'](null, '', location.pathname + location.search + '#home'); } catch (e) {} document.body.classList.remove('menu'); $('homeX').focus(); }
function closeHome() { $('homeP').hidden = true; if (location.hash === '#home') try { history.replaceState(null, '', location.pathname + location.search + '#' + TOPICS[cur].id); } catch (e) {} }
$('homeP').addEventListener('click', e => {
  const sb = e.target.closest('.sjb'); if (sb) { SUBJ.v = SUBJ.v === sb.dataset.subj ? 'none' : sb.dataset.subj; renderHome(); return; }   // a subject card shows its topics; pressed again, it hides them (owner, 2026-12-21)
  if (e.target.closest('#homeX') || e.target.closest('#homeC')) { closeHome(); return; }
  { const hl = e.target.closest('[data-hl]'); if (hl) { const lb = document.querySelector(`.brand .lang button[data-l="${hl.dataset.hl}"]`); if (lb) lb.click(); renderHome(); return; } }   // the home page's own UZ / RU / EN
  if (e.target.closest('#homeS')) { openSettings(); return; }
  if (e.target.closest('#homeW')) { location.href = 'homework.html'; return; }
  if (e.target.closest('#homeP2')) { let A = null; try { A = ACC; } catch (_) {} location.href = A && A.user ? 'admin.html' : 'login.html?go=google&next=home'; return; }
  if (e.target.closest('#homeK')) { let A = null; try { A = ACC; } catch (_) {}
    if (A && A.cls && (A.mem.find(m => m.class_id === A.cls.id) || {}).role === 'teacher') { location.href = 'admin.html?class=' + encodeURIComponent(A.cls.id); return; }
    if (A && A.cls) { closeHome(); openSettings(); return; }
    closeHome(); if (B.joinBox) B.joinBox(); return; }
  const co = e.target.closest('.chb[data-co]'); if (co) { homeCo = homeCo === co.dataset.co ? null : co.dataset.co; renderHome(); return; }
  const ch = e.target.closest('.chb'); if (ch) { homeCh = +ch.dataset.ch === homeCh ? 0 : +ch.dataset.ch; renderHome(); return; }
  const c = e.target.closest('.hc'); if (c) { closeHome(); select(+c.dataset.i); }
});
document.querySelectorAll('.brand>svg,.brand>div:not(.lang),#mtop>b').forEach(el => el.addEventListener('click', openHome));
// 2D/3D under the drawing, for every topic (owner, 2026-12-20). A scene with its own view param (1.1) switches it;
// any other scene is looked at straight on (front; from above for chapters V–VII, whose drawings lie on the floor).
// The choice is kept for the next topics (localStorage matqalqon-2d).
function view2D() { const v = localStorage.getItem('matqalqon-2d'); return v === null ? null : v === '1'; }
function flatDir() { return TOPICS[cur].ch >= 5 ? [0, 1, 0.002] : [0, 0, 1]; }
// the account menu in the left panel's foot (owner, 2026-12-20): the name opens Profile, Panel, Teacher, Settings
function meMenu(open) { const m = $('meM'); m.hidden = !open; $('meB').setAttribute('aria-expanded', String(open)); }
$('meB').onclick = e => { e.stopPropagation(); meMenu($('meM').hidden); };
$('meM').addEventListener('click', () => meMenu(false));
document.addEventListener('click', e => { if (!$('meM').hidden && !e.target.closest('#meW')) meMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('meM').hidden) { meMenu(false); $('meB').focus(); } });
function viewBtn() {
  const q = curSc.params.find(x => x.view), b = $('viewB'); if (!b) return; b.style.display = '';
  const is2 = q ? stage.params[q.k] === q.min : stage.flat; stage.lock2D(!!q && is2);
  b.innerHTML = ['2D', '3D'].map((o, j) => `<i class="${(j === 0) === is2 ? 'on' : ''}">${o}</i>`).join('');
}
$('viewB').onclick = () => {
  const q = curSc.params.find(x => x.view);
  if (q) { setParam(q.k, stage.params[q.k] === q.max ? q.min : stage.params[q.k] + 1); renderParams(); localStorage.setItem('matqalqon-2d', stage.params[q.k] === q.min ? '1' : '0'); return; }
  stage.flatMode(!stage.flat, flatDir()); stage.resetView(); localStorage.setItem('matqalqon-2d', stage.flat ? '1' : '0'); viewBtn();
};
function renderHead() {
  const t = TOPICS[cur];
  $('tTitle').textContent = tx(t.t); $('tSub').textContent = `${ROMAN[t.ch]} ${u('ch')} · ${tx(CHS[t.ch])}`;
  $('tDesc').textContent = tx(t.sub);
  $('tMeta').innerHTML = `§ <b>${t.id}</b><br>${String(cur + 1).padStart(2, '0')} / ${TOPICS.length}<br>${u('pg')(t.pg)}`;
  const ch = [`<span class="chip"><i></i>§ ${t.id}</span>`, `<span class="chip">${u('pg')(t.pg)}</span>`];
  t.les.forEach(l => { const m = l.match(/S(\d)-(A\d+)/); ch.push(`<span class="chip">${u('sil')} ${m[1]}·${m[2]}</span>`); });
  $('tChips').innerHTML = ch.join('');
}
function formulaBox() {   // a scene with a typed formula (teacher review #8), e.g. 2.1 aₙ = …
  const F_ = curSc.formula; if (!F_) return '';
  return `<div class="prm frm"><label><span>${B.esc(F_.l)}</span></label><input class="fx" value="${B.esc(prettyF(curSc.ftext || F_.v))}" spellcheck="false" autocomplete="off" aria-label="${B.esc(F_.l)}" title="${B.esc(u('fhint'))}">`
    + `<div class="fxp" aria-hidden="true">${fxTex(curSc.ftext || F_.v)}</div>`
    + `<div class="popts fps">${F_.presets.map(p => `<button data-f="${B.esc(p)}" class="${prettyF(p) === prettyF(curSc.ftext || F_.v) ? 'on' : ''}" title="${B.esc(prettyF(p))}">${fxTex(p, 1)}</button>`).join('')}</div></div>`;
}
// a typed formula shown as it is written in class (teacher review 2026-12-22): (−1)ⁿ, fractions, a dot for ×; the field keeps the typed text
function fxTex(text, small) {
  let t = fnTex(text); if (!t || !window.katex) return B.esc(text); if (small) t = t.replace(/\\dfrac/g, '\\frac');
  try { return katex.renderToString(t, { throwOnError: false, displayMode: false }); } catch (e) { return B.esc(text); }
}
// readout labels: √(…) gets its bar over the whole radicand and the label never breaks inside a formula
function rich(s) { return B.esc(s).replace(/√\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, '√<span class="ov">$1</span>'); }
function applyFormula(text, inp) {
  const f = compileFn(text); let ok = !!f;
  if (ok) { let good = 0; for (let n = 1; n <= 60; n++) { const v = f(n); if (typeof v === 'number' && isFinite(v)) good++; } ok = good >= 10; }
  if (!ok) { if (inp) { inp.classList.add('bad'); setTimeout(() => inp.classList.remove('bad'), 900); } B.toast && B.toast(u('fbad')); return; }
  curSc.setFormula(f, prettyF(text.trim())); stage.load(curSc, Object.assign({}, stage.params));
  renderParams(); renderReads(); renderLayers(); setPlay(false);
}
function renderParams() {
  const P = stage.params;
  $('params').innerHTML = formulaBox() + curSc.params.map(q => {
    if (q.show && !q.show(P)) return '';
    if (q.k === 'st' && secs().length) return '';   // a lesson's steps follow its subsections (left list, theory pane, the note's sub-step buttons), not a chip row
    if (q.opts) return `<div class="prm${q.view ? ' vw' : ''}" data-k="${q.k}"><label><span>${tx(q.l)}${qm(tx(q.l))}</span></label><div class="popts">${q.opts.map((o, j) => `<button data-v="${q.min + j}" class="${P[q.k] === q.min + j ? 'on' : ''}">${tx(o)}</button>`).join('')}</div></div>`;
    return `<div class="prm" data-k="${q.k}"><label><span>${tx(q.l)}${qm(tx(q.l))}</span><input class="num" inputmode="decimal" value="${fmtV(q, P[q.k])}" title="${fmtN(q.min, 2)} … ${fmtN(q.max, 2)}" aria-label="${tx(q.l)}"></label><input type="range" min="${q.min}" max="${q.max}" step="${q.step}" value="${P[q.k]}" aria-label="${tx(q.l)}" style="--p:${pct(q, P[q.k])}%"></div>`;
  }).join('');
}
const pct = (q, v) => (100 * (v - q.min) / (q.max - q.min)).toFixed(1);
const fmtV = (q, v) => fmtN(v, q.step >= 1 ? 0 : q.step >= .1 ? 1 : 2);
$('params').addEventListener('input', e => {
  const r = e.target.closest('input[type=range]'); if (!r) return; const k = r.closest('.prm').dataset.k, q = curSc.params.find(x => x.k === k);
  const v = +r.value; setParam(k, v); r.style.setProperty('--p', pct(q, v) + '%'); r.previousElementSibling.querySelector('.num').value = fmtV(q, v);
});
// typed values: accept 0,8 or 0.8, also simple expressions like 1/3, pi/2, sqrt(2)
function parseNum(t) {
  t = String(t).trim().replace(/,/g, '.').replace(/π|pi/gi, 'PI').replace(/√\(?([0-9.]+)\)?/g, 'sqrt($1)').replace(/\be\b/g, 'E').replace(/[−–]/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/\^/g, '**');
  if (!/^[0-9+\-*/().\sA-Za-z]*$/.test(t) || /[A-Za-z]/.test(t.replace(/PI|E|sqrt|sin|cos|tan|log|exp|abs/g, ''))) return NaN;
  try { const v = Function('with(Math){return (' + t + ')}')(); return typeof v === 'number' ? v : NaN; } catch (e) { return NaN; }
}
function commitNum(inp) {
  const k = inp.closest('.prm').dataset.k, q = curSc.params.find(x => x.k === k); let v = parseNum(inp.value);
  if (!isFinite(v)) { inp.classList.add('bad'); setTimeout(() => inp.classList.remove('bad'), 900); const o = stage.params[k]; inp.value = q.step >= 1 ? String(o) : fmtN(o, 4); return; }  // keep full precision: a rejected entry must not round the value
  if (v < q.min || v > q.max) { inp.classList.add('bad'); setTimeout(() => inp.classList.remove('bad'), 900); B.toast && B.toast(`${tx(q.l)}: ${fmtN(q.min, 2)} … ${fmtN(q.max, 2)}`); }
  v = Math.max(q.min, Math.min(q.max, v)); if (q.step >= 1) v = Math.round(v);
  setParam(k, v); const r = inp.closest('.prm').querySelector('input[type=range]'); r.value = v; r.style.setProperty('--p', pct(q, v) + '%');
  inp.value = q.step >= 1 ? String(v) : fmtN(v, 4); inp.dataset.shown = inp.value;   // the box shows a rounded value; committing it again must not round the stored one (sqrt(3) stays √3)
  if (curSc.params.some(x => x.show)) renderParams();
}
$('params').addEventListener('change', e => { if (e.target.classList.contains('fx')) applyFormula(e.target.value, e.target); });
$('params').addEventListener('input', e => { if (!e.target.classList.contains('fx')) return; const pv = e.target.parentElement.querySelector('.fxp'); if (pv) pv.innerHTML = fxTex(e.target.value); });
$('params').addEventListener('change', e => { const t = e.target; if (t.classList.contains('num') && t.value !== t.dataset.shown) commitNum(t); });
$('params').addEventListener('keydown', e => { if (e.target.classList.contains('num') && e.key === 'Enter') { e.preventDefault(); commitNum(e.target); e.target.blur(); } });
$('params').addEventListener('focusin', e => { if (e.target.classList.contains('num')) e.target.select(); });
$('params').addEventListener('click', e => {
  const fb = e.target.closest('.fps button'); if (fb) { applyFormula(fb.dataset.f); return; }
  const b = e.target.closest('.popts button'); if (!b) return; const k = b.closest('.prm').dataset.k; setParam(k, +b.dataset.v); renderParams();
});
function renderLayers() {
  const L = stage.layers(), el = $('layers'); if (L.length < 2) { el.innerHTML = ''; return; }
  const any = L.some(l => l.hidden || l.focus || l.moved);
  el.innerHTML = `<div class="sech" style="margin-top:12px"><span>${u('lay')}</span>${any ? `<button class="lreset">↺ ${u('lreset')}</button>` : '<i></i>'}</div><p class="lhint">${u('lhint')}</p><div class="lays">` +
    L.map((l, i) => `<span class="lay${l.focus ? ' on' : ''}${l.hidden ? ' off' : ''}" style="--lc:${l.color}"><button class="lf" data-i="${i}"><i></i>${B.esc(fixDec(l.name))}</button><button class="le" data-i="${i}" aria-label="hide">${l.hidden ? '◌' : '👁'}</button></span>`).join('') + '</div>';
}
$('layers').addEventListener('click', e => { const f = e.target.closest('.lf'), h = e.target.closest('.le'), r = e.target.closest('.lreset');
  if (f) stage.focus(+f.dataset.i); if (h) stage.hide(+h.dataset.i); if (r) stage.resetLayers(); });
function qm(text) { return glossFor(text, TOPICS[cur].id).length ? `<button class="qm" data-g="${B.esc(text)}" aria-label="?">?</button>` : ''; }
const gpop = document.createElement('div'); gpop.id = 'gpop'; gpop.setAttribute('role', 'tooltip'); document.body.appendChild(gpop);
function showGloss(btn) {
  const hits = glossFor(btn.dataset.g, TOPICS[cur].id); if (!hits.length) return;
  gpop.innerHTML = hits.map(h => `<div class="gi"><b><span class="gs">${B.esc(h.sym)}</span> — ${B.esc(tx(h.g.n))}</b><p>${B.esc(fixDec(tx(h.g.d)))}</p></div>`).join('');
  gpop.style.display = 'block'; const r = btn.getBoundingClientRect(), w = gpop.offsetWidth, h = gpop.offsetHeight;
  let x = r.left - w - 10, y = r.top - 8; if (x < 8) x = Math.min(window.innerWidth - w - 8, r.right + 10); if (y + h > window.innerHeight - 8) y = window.innerHeight - h - 8;
  gpop.style.left = Math.max(8, x) + 'px'; gpop.style.top = Math.max(8, y) + 'px'; if (gpop._b !== btn) gpop._t = performance.now(); gpop._b = btn;
}
function hideGloss() { gpop.style.display = 'none'; gpop._b = null; }
['params', 'reads'].forEach(id => { const el = $(id);
  // hover opens it for a mouse only: after a tap the browser also sends mouseover/mouseout, which would shut it at once (touch boards)
  el.addEventListener('pointerover', e => { const b = e.pointerType === 'mouse' && e.target.closest('.qm'); if (b) showGloss(b); });
  el.addEventListener('pointerout', e => { if (e.pointerType === 'mouse' && e.target.closest('.qm')) hideGloss(); });
  el.addEventListener('click', e => { const b = e.target.closest('.qm'); if (!b) return; e.preventDefault(); e.stopPropagation(); if (gpop._b === b && gpop.style.display === 'block' && performance.now() - gpop._t > 500) hideGloss(); else showGloss(b); }, true);   // a tap sends mouseover and focus (both open it) just before its click: that click must not close it
  el.addEventListener('focusin', e => { const b = e.target.closest('.qm'); if (b) showGloss(b); }); el.addEventListener('focusout', hideGloss); });
document.addEventListener('pointerdown', e => { if (!e.target.closest('.qm,#gpop')) hideGloss(); }); window.addEventListener('scroll', hideGloss, true);
let noteKey = '';
function renderNote(force) {   // a scene may explain its current step with the textbook's words: note(P) -> {t, d, pg}
  // owner, 2026-12-20: the text is no longer over the drawing; it is the "On the drawing" box of the theory pane (Nazariya).
  // The drawing keeps only the step buttons of a subsection with several drawings (1.1.4).
  const n = curSc.note ? curSc.note(stage.params) : null, key = n ? cur + B.LANG + tx(n.t) + stage.params.st + secI : '';
  if (key === noteKey && !force) return; noteKey = key;
  $('note').innerHTML = n ? subSteps() : '';
  document.querySelectorAll('.thNote').forEach(el => {
    el.innerHTML = n ? `<b>🖼 ${u('onDz')}: ${B.esc(tx(n.t))}${n.pg ? `<small>${u('pgS')(n.pg)}</small>` : ''}</b><div>${tx(n.d)}</div>${subSteps()}` : '';
    el.style.display = n ? '' : 'none'; if (n) B.math(el); });
  if (has('th')) thLater();   // the box changed size: the theory's pages are cut again
}
// a subsection with several drawing steps (1.1.4: z·w, zⁿ, ⁿ√z) gets small buttons in the note, since the step chips left the right panel
function subSteps() {
  const S = secs(), q = curSc.params.find(x => x.k === 'st'); if (!q || secI < 0 || !S[secI] || S[secI].st.length < 2) return '';
  return `<p class="ns">${S[secI].st.map(v => `<button data-st="${v}" class="${stage.params.st === v ? 'on' : ''}">${B.esc(tx(q.opts[v - q.min]).replace(/^[\d.]+\s+/, ''))}</button>`).join('')}</p>`;
}
document.addEventListener('click', e => { const b = e.target.closest('#note button[data-st], .thNote button[data-st]'); if (b) setParam('st', +b.dataset.st); });
function renderReads() {
  readQ = false; renderNote(); if (readFocus()) { readQ = 'later'; return; }   // never redraw under the teacher's typing
  const rows = curSc.read(stage.params);
  $('reads').innerHTML = rows.map(([k, v, f, set], i) => {
    const seg = (f === null || f === undefined || !isFinite(f)) ? '' : `<span class="sg">${Array.from({ length: 12 }, (_, j) => `<i class="${j < Math.round(Math.max(0, Math.min(1, f)) * 12) ? 'f' : ''}"></i>`).join('')}</span>`;
    const val = B.esc(fixDec(tx(v))), lab = B.esc(fixDec(tx(k))), lg = fixDec(tx(k)).length > 15;
    return `<div class="rd${set ? ' ed' : ''}${lg ? ' lg' : ''}"><span class="ic">${'αβγδεζηθ'[i] || '·'}</span><span class="k"><span class="mt">${curSc.ftext && String(tx(k)).endsWith(curSc.ftext) ? rich(String(tx(k)).slice(0, -curSc.ftext.length)) + fxTex(curSc.ftext, 1) : rich(fixDec(tx(k)))}</span>${qm(fixDec(tx(k)))}</span>`
      + (set ? `<input class="rv" data-i="${i}" value="${val}" spellcheck="false" autocomplete="off" aria-label="${lab}" title="${B.esc(u('rvT'))}">` : `<span class="v">${val}</span>`) + `${seg}</div>`;
  }).join('');
}
// typed readouts (teacher review 2026-12-19): |z|, arg z, z̄, z₁ + z₂ … can all be typed; the scene's setter turns the value into parameters
const readFocus = () => { const a = document.activeElement; return a && a.classList.contains('rv') && $('reads').contains(a); };
function commitRead(inp) {
  const row = curSc.read(stage.params)[+inp.dataset.i]; if (!row || !row[3]) return;
  let P = null; try { P = row[3](inp.value.trim(), stage.params); } catch (e) { P = null; }
  const ks = P ? Object.keys(P) : [];
  if (!ks.length || ks.some(k => !isFinite(P[k]) || !curSc.params.find(q => q.k === k))) {
    inp.classList.add('bad'); setTimeout(() => inp.classList.remove('bad'), 900); B.toast(u('rbad')); inp.value = fixDec(tx(row[1])); return; }
  const out = [];
  ks.forEach(k => { const q = curSc.params.find(x => x.k === k); let v = P[k];
    if (v < q.min - 1e-9 || v > q.max + 1e-9) out.push(u('rclamp')(fixDec(tx(q.l)), fmtN(q.min, 2), fmtN(q.max, 2)));
    v = Math.max(q.min, Math.min(q.max, v)); v = q.step >= 1 ? Math.round(v) : Math.round(v * 1e9) / 1e9; setParam(k, v); });
  if (out.length) B.toast(out.join(' · '));
  inp.dataset.v0 = inp.value; renderParams(); inp.blur(); renderReads();
}
$('reads').addEventListener('keydown', e => { if (!e.target.classList.contains('rv')) return; if (e.key === 'Enter') { e.preventDefault(); commitRead(e.target); } else if (e.key === 'Escape') { e.target.dataset.cancel = '1'; e.target.blur(); } });
$('reads').addEventListener('focusin', e => { if (e.target.classList.contains('rv')) { e.target.dataset.v0 = e.target.value; e.target.select(); } });
$('reads').addEventListener('focusout', e => { const t = e.target; if (!t.classList.contains('rv')) return;
  if (!t.dataset.cancel && t.value !== t.dataset.v0) { commitRead(t); return; } t.dataset.cancel = ''; setTimeout(() => { if (!readFocus()) renderReads(); }, 0); });
stage.onTick((ev, k, v) => {
  if (ev === 'param') paramChanged(k);
  if (ev === 'param') { const r = $('params').querySelector(`.prm[data-k="${k}"] input[type=range]`); if (r) { r.value = v; r.style.setProperty('--p', pct(curSc.params.find(x => x.k === k), v) + '%'); const n = r.previousElementSibling.querySelector('.num'); if (n !== document.activeElement) n.value = fmtV(curSc.params.find(x => x.k === k), v); } else if ($('params').querySelector(`.prm[data-k="${k}"] .popts`)) renderParams(); }
  if (ev === 'read' && !readQ) { readQ = true; requestAnimationFrame(renderReads); }
  if (ev === 'stop') setPlay(false);
  if (ev === 'layers') renderLayers();
});
function setPlay(on) {
  const has = curSc && curSc.play && curSc.play.k;
  $('playL').textContent = on ? u('pause') : (has ? u('play') : u('spin'));
  $('playI').innerHTML = on ? '<path fill="currentColor" d="M7 5h4v14H7zm6 0h4v14h-4z"/>' : '<path fill="currentColor" d="M8 5v14l11-7z"/>';
}
$('playB').onclick = () => { setPlay(stage.play()); };
$('resetV').onclick = () => { stage.resetView(); stage.resetLayers(); watchStage(); };
// a few times a second: the reset button lights up once the drawing was turned, panned, zoomed or a layer dragged away
function watchStage() { $('resetV').classList.toggle('moved', !!stage.moved); }
setInterval(watchStage, 250);
$('prevT').onclick = () => select(cur - 1); $('nextT').onclick = () => select(cur + 1);
function present(on) {
  const b = document.body; on = on === undefined ? !b.classList.contains('present') : on; b.classList.toggle('present', on);
  $('presL').textContent = on ? u('exitp') : u('pres');
  try { if (on && document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); if (!on && document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
}
$('presB').onclick = () => present();
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('present')) present(false); });
document.addEventListener('keydown', e => {
  // the theory's pages: arrows and a presentation clicker (PageDown / PageUp)
  if (has('th') && secs().length && !e.target.closest('input,textarea') && ['ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp'].includes(e.key)) { e.preventDefault(); thStep(e.key === 'ArrowRight' || e.key === 'PageDown' ? 1 : -1); return; }
  if (e.target.closest('input,textarea') || $('lesson').style.display === 'block' || $('ai').style.display === 'block') return;
  if (e.key === 'ArrowRight') select(cur + 1); else if (e.key === 'ArrowLeft') select(cur - 1);
  else if (e.key === ' ') { e.preventDefault(); setPlay(stage.play()); } else if (e.key === 'f' || e.key === 'F') present();
  else if (e.key === 'Escape' && document.body.classList.contains('present')) present(false);
});
$('menuBtn').onclick = () => document.body.classList.toggle('menu'); $('scrim').onclick = () => document.body.classList.remove('menu');

// ----- teacher locks: closed topics are hidden from students until the teacher opens them -----
const LOCK = { open: new Set(DEFAULT_OPEN), teacher: false, db: null, saving: false, pending: null, taught: null };   // taught: subsections the teacher has taught, shared with students
function isLocked(id) { return !LOCK.open.has(id); }
// biology and history topics are open unless the teacher closes them: a closed one is kept in the same list as 'x:<subject>:<course>.<k>'
function subLocked(id) { return LOCK.open.has('x:' + id); }
try { const c = JSON.parse(localStorage.getItem('matqalqon-locks') || 'null'); if (c && Array.isArray(c.open)) LOCK.open = new Set(c.open); } catch (e) {}
function taughtSet(list) { if (!Array.isArray(list)) return; LOCK.taught = new Set(list); if (TG.n && isTaught(TOPICS[cur].id, TG.n)) TG.done = true; renderList(); }
function lockSet(open) { LOCK.open = new Set(open); try { localStorage.setItem('matqalqon-locks', JSON.stringify({ open: [...LOCK.open] })); } catch (e) {} renderList(); lockView(); }
function lockView() {
  const t = TOPICS[cur], lk = isLocked(t.id), hide = lk && !LOCK.teacher;
  document.body.classList.toggle('tlocked', hide); document.body.classList.toggle('teacher', LOCK.teacher);
  // a teacher of the class sees the button that opens the topic (teacher review 2026-12-22: "I am a teacher and still can't open it")
  const may = hide && B.canTeach && B.canTeach();
  $('lockCard').innerHTML = hide ? `<div class="lc"><div class="lci">🔒</div><h3>${u('lockedH')}</h3><p>${may ? u('lockT') : u('lockedP')}</p>${may ? `<button class="nextB" id="lcOpen">🔓 ${u('lockO')}</button>` : ''}</div>` : '';
  if (may) $('lcOpen').onclick = async () => { if (!LOCK.teacher) await $('keyB').onclick(); if (LOCK.teacher) toggleLock([t.id], false); };
  $('tBadge').textContent = LOCK.teacher && lk ? '🔒 ' + u('closedForSt') : (LOCK.teacher ? '✓ ' + u('openForSt') : '');
  $('tBadge').className = 'tbadge' + (LOCK.teacher ? (lk ? ' cl' : ' op') : '');
  $('keyB').classList.toggle('on', LOCK.teacher); $('keyL').textContent = LOCK.teacher ? u('teacherOn') : u('teacher');
  $('nextB').style.display = LOCK.teacher ? '' : 'none';
  layout();   // a locked topic shows only the drawing (with the lock card)
}
async function saveLocks(open) {
  lockSet(open);
  if (!LOCK.db) { B.toast(u('noSave')); return; }
  LOCK.pending = [...open]; if (LOCK.saving) return;
  LOCK.saving = true;
  while (LOCK.pending) { const p = LOCK.pending; LOCK.pending = null;
    try { await LOCK.db.doc('config/locks').set({ open: p, taught: [...(LOCK.taught || [])], ts: Date.now() }); } catch (e) { B.toast(u('saveFail')); break; } }
  LOCK.saving = false;
}
function toggleLock(ids, close) {
  if (!LOCK.teacher) return; const o = new Set(LOCK.open);
  if (close === undefined) close = !isLocked(ids[0]);
  ids.forEach(id => close ? o.delete(id) : o.add(id));
  saveLocks(TOPICS.map(t => t.id).filter(id => o.has(id)).concat([...o].filter(x => x.startsWith('x:'))));
  B.toast((close ? '🔒 ' + u('closedT') : '🔓 ' + u('openedT')) + ': ' + (ids.length > 1 ? ids[0] + ' … ' + ids[ids.length - 1] : '§ ' + ids[0]));
}
$('keyB').onclick = async () => {
  if (LOCK.teacher) { LOCK.teacher = false; try { localStorage.setItem('matqalqon-teacher', '0'); } catch (e) {} renderList(); lockView(); return; }
  if (!LOCK.db) { B.toast(u('noDb')); return; }
  try { await LOCK.db.doc('config/teacher').set({ ts: Date.now() }); LOCK.teacher = true; try { localStorage.setItem('matqalqon-teacher', '1'); } catch (e) {} B.toast('🔑 ' + u('teacherOk')); }
  catch (e) { B.toast(u('onlyTeacher')); }
  renderList(); lockView();
};
$('nextB').onclick = () => { const t = TOPICS.find(x => isLocked(x.id)); if (!t) { B.toast(u('allOpen')); return; } toggleLock([t.id], false); select(TOPICS.indexOf(t)); };
(async () => {
  // claude.ai: shared lock list in the artifact database, updates live
  try {
    if (window.claude && claude.use) { const db = await claude.use('db');
      if (db) { LOCK.db = db; db.doc('config/locks').onSnapshot(s => { if (s.exists && !LOCK.saving && !LOCK.pending) { const d = s.data(); if (d && Array.isArray(d.open)) lockSet(d.open); if (d) taughtSet(d.taught); } }, () => {});
        if (localStorage.getItem('matqalqon-teacher') === '1') { try { await db.doc('config/teacher').set({ ts: Date.now() }); LOCK.teacher = true; } catch (e) { localStorage.removeItem('matqalqon-teacher'); } renderList(); lockView(); }
        return; } }
  } catch (e) {}
  // website with accounts (config.js → Supabase): live locks, teacher mode by role, progress sync (app/account.js)
  if (await Promise.resolve().then(accountLocks)) return;
  // a website copy can ship a locks.json next to index.html (see docs/LOCKS.md)
  if (location.protocol.startsWith('http')) try { const r = await fetch('locks.json', { cache: 'no-store' }); if (r.ok) { const d = await r.json(); if (Array.isArray(d.open)) lockSet(d.open); taughtSet(d.taught); } } catch (e) {}
})();

// ----- missions: panes in the center (teacher review 2026-12-19) -----
// A mission is a toggle. One chosen mission fills the center; two sit side by side (why, theory, drawing, examples, practice, in that order).
// Choosing a third closes the oldest. Turning every mission off leaves the drawing. 'dz' is the drawing: the scene with its note and dock.
let SEL = ['dz'];
const ORD = MS.map(x => x[0]);
const locked = () => isLocked(TOPICS[cur].id) && !LOCK.teacher;
const shownM = () => locked() ? ['dz'] : SEL;
const has = m => shownM().includes(m);
const pane = m => document.querySelector(`.pane[data-m="${m}"]`), paneB = m => pane(m).querySelector('.pb');
if (window.ResizeObserver && pane('th')) new ResizeObserver(thLater).observe(paneB('th'));   // the theory's pages fit the pane (thPaginate)
const mName = m => m === 'ex' ? u('exT')(TOPICS[cur].ex.length) : m === 'dz' ? u('dz') + ' (2D/3D)' : u(m);
(function buildPanes() {   // the four text panes, before the drawing pane that holds #note and #stage
  const dz = $('dz'); MS.filter(x => x[0] !== 'dz').forEach(([m, c]) => {
    const p = document.createElement('section'); p.className = 'pane txt'; p.dataset.m = m; p.style.setProperty('--mc', c);
    p.innerHTML = `<div class="ph"><span class="mi" style="background:${c}">${ICON[m]}</span><h2></h2><button class="spk2"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg><span></span></button><button class="x2" aria-label="close">×</button></div><div class="pb"></div>`;
    dz.parentNode.insertBefore(p, dz); });
})();
function renderMissions() {
  const V = shownM();
  $('missions').innerHTML = MS.map(([k, c]) => `<button class="ms${V.includes(k) ? ' on' : ''}" data-m="${k}" aria-pressed="${V.includes(k)}" style="--mc:${c}"><span class="mi" style="background:${c}">${ICON[k]}</span><span><b>${mName(k)}</b><small>${u(k + '_d')}</small></span><span class="ch" title="${V.includes(k) ? u('closeP') : u('besideM')}">${V.includes(k) ? '✓' : '+'}</span></button>`).join('');
}
// one mission at a time (owner, 2026-12-20): a card opens its mission alone; its small "+" puts it beside the open one (2 at most)
$('missions').addEventListener('click', e => { const b = e.target.closest('.ms'); if (!b) return; const m = b.dataset.m;
  if (e.target.closest('.ch')) { toggleM(m); return; }
  if (locked() || (SEL.length === 1 && SEL[0] === m)) return; setSel([m]); });
function setSel(list, opt = {}) { SEL = list.length ? list : ['dz']; layout(); list.forEach(m => m !== 'dz' && !opt.keep && renderPane(m, opt)); }
const openM = m => { if (!has(m)) showM(m, { replace: SEL[SEL.length - 1] }); };   // takes the place of the last open pane: never one more
function toggleM(m) { if (locked()) return; if (SEL.includes(m)) { setSel(SEL.filter(x => x !== m), { keep: true }); return; } showM(m); }
function showM(m, opt = {}) {   // open a mission pane; opt.replace: the pane it takes the place of (why → theory)
  if (locked()) return;
  if (!SEL.includes(m)) {
    let L = SEL.slice();
    if (opt.replace && L.includes(opt.replace)) L[L.indexOf(opt.replace)] = m;
    else { L.push(m); if (L.length > 2) { const d = L.shift(); B.toast(u('max2')(mName(d))); } }
    SEL = L; layout();
  }
  if (m !== 'dz') renderPane(m, opt);
}
// show the chosen panes; re-render a text pane that was drawn for another topic or language
function layout(fresh) {
  const V = shownM(), key = cur + B.LANG;
  document.querySelectorAll('.pane').forEach(p => { const on = V.includes(p.dataset.m); p.classList.toggle('on', on); p.style.order = ORD.indexOf(p.dataset.m);
    if (!on) { const s = p.querySelector('.spk2.on'); if (s && window.MQV) MQV.stopSpeak(); } });
  document.body.classList.toggle('paneTxt', V.some(m => m !== 'dz')); document.body.classList.toggle('panes2', V.length > 1); document.body.classList.toggle('noDz', !V.includes('dz'));
  V.forEach(m => { if (m !== 'dz' && (fresh || paneB(m).dataset.key !== key)) renderPane(m); });
  renderMissions();
}
function renderPane(m, opt = {}) {
  if (locked() || m === 'dz') return;
  const t = TOPICS[cur], c = MS.find(x => x[0] === m)[1], S = secs(), P = pane(m), body = paneB(m), key = cur + B.LANG, scroll = body.scrollTop, again = body.dataset.key === key;
  body.dataset.key = key;
  P.querySelector('h2').innerHTML = `<small>§ ${t.id} · ${B.esc(tx(t.t))}</small>${mName(m)}`;
  const sp = P.querySelector('.spk2'); sp.querySelector('span').textContent = u('listenS'); sp.dataset.m = m; P.querySelector('.x2').title = u('closeP');
  body.style.setProperty('--tc', c);
  const SW = m === 'why' && S.length && secI >= 0 && S[secI].why;
  if (SW) {   // a subsection's own short "why" (owner, 2026-12-20: 1.1.1 … 1.1.6 each need their own); the topic's text folds below
    const w = S[secI].why, n = S[secI].n;
    body.innerHTML = `<h4 class="wh">💡 ${B.esc(u('whyS')(n))}</h4><p class="why" id="w1"></p><h4 class="wh">🌍 ${u('usesS')}</h4><ul class="uses" id="wu">${w.uses.map(() => '<li></li>').join('')}</ul>`
      + `<details class="whyAll"><summary>${u('whyAll')}</summary><h4 class="wh">💡 ${u('short')}</h4><p class="why" id="w3"></p><h4 class="wh">📜 ${u('hist')}</h4><p class="why" id="w2"></p><h4 class="wh">🌍 ${u('uses')}</h4><ul class="uses" id="wt">${t.uses.map(() => '<li></li>').join('')}</ul></details>`
      + `<div class="row" style="margin-top:14px"><button class="b3 p" id="toTh">${u('toTh')}: ${n} ›</button></div>`;
    $('w1').textContent = tx(w.t); $('wu').querySelectorAll('li').forEach((li, i) => li.textContent = tx(w.uses[i]));
    $('w3').textContent = tx(t.why); $('w2').textContent = tx(t.hist); $('wt').querySelectorAll('li').forEach((li, i) => li.textContent = tx(t.uses[i]));
    $('toTh').onclick = () => showM('th', { replace: 'why' });
  } else if (m === 'why') {
    body.innerHTML = `<h4 class="wh">💡 ${u('short')}</h4><p class="why" id="w1"></p><h4 class="wh">📜 ${u('hist')}</h4><p class="why" id="w2"></p><h4 class="wh">🌍 ${u('uses')}</h4><ul class="uses">${t.uses.map(() => '<li></li>').join('')}</ul>`
      + `<div class="row" style="margin-top:14px"><button class="b3 p" id="toTh">${u('toTh')}${S.length ? ': ' + S[Math.max(0, secI)].n : ''} ›</button></div>`;
    $('w1').textContent = tx(t.why); $('w2').textContent = tx(t.hist); body.querySelectorAll('.uses li').forEach((li, i) => li.textContent = tx(t.uses[i]));
    $('toTh').onclick = () => showM('th', { replace: 'why' });
  }
  if (m === 'th' && S.length) {
    renderSecTheory(body); renderNote(true);
    body.querySelector('.sch').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { goSec(+b.dataset.s, true); } };
    body.querySelector('.sp').onclick = () => thStep(-1);
    body.querySelector('.sx').onclick = () => thStep(1);
    body.querySelector('.tgb').onclick = () => { const n = S[secI].n; markTaught(n, !isTaught(t.id, n)); };
    exWire(body, t);
  } else if (m === 'th') body.innerHTML = `<ol class="thl">${t.th.map(r => `<li>${tx(r)}</li>`).join('')}</ol>`;
  if (m === 'ex') {
    if (opt.sec !== undefined) exF = opt.sec; else if (!again) exF = '';
    const ns = [...new Set(t.ex.map(x => x.sec).filter(Boolean))];
    const chips = ns.length ? `<div class="sch exf"><button data-f="" class="${exF ? '' : 'on'}"><b>${u('allS')}</b><small>${t.ex.length}</small></button>${ns.map(n => `<button data-f="${n}" class="${exF === n ? 'on' : ''}${isTaught(t.id, n) ? ' tg' : ''}" title="${B.esc(secTitle(n))}"><b>${n}</b><small>${t.ex.filter(x => x.sec === n).length}</small></button>`).join('')}</div>` : '';
    let last = null;
    body.innerHTML = chips + t.ex.map((x, i) => {
      if (exF && x.sec !== exF) return '';
      const hd = x.sec && x.sec !== last ? `<h4 class="wh exg"><b>${x.sec}</b> ${B.esc(secTitle(x.sec))}</h4>` : ''; last = x.sec;
      return hd + exCard(x, i); }).join('') + `<p class="note" style="font-size:12px;color:var(--mut)">✓ ${u('verified')}</p>`;
    exWire(body, t);
    const f = body.querySelector('.exf'); if (f) f.onclick = e => { const b = e.target.closest('[data-f]'); if (b) renderPane('ex', { sec: b.dataset.f }); };
  }
  if (m === 'pr') {
    const L = t.les.map(id => B.DATA.find(x => B.lid(x) === id)).filter(Boolean), TS = S.length ? taughtSecs() : null;
    let h = '';
    if (TS) {   // practice only from the subsections the teacher has taught (teacher review)
      h += `<p class="note">${TS.none ? u('prAll') : u('prInc')}</p>` + `<div class="sch prc">${S.map(x => `<span class="${TS.inc.includes(x) ? 'on' : 'off'}" title="${B.esc(secTitle(x.n))}"><b>${x.n}</b><small>${B.esc(secTitle(x.n))}</small></span>`).join('')}</div>`;
      const Q = TS.inc.flatMap(x => x.q); if (Q.length) h += `<h4 class="wh">❓ ${u('chkQ')}</h4>` + qaHtml(Q);
      const E = t.ex.filter(e => TS.inc.some(x => x.n === e.sec)); if (E.length) h += `<h4 class="wh">✍️ ${u('prSelf')}</h4>` + qaHtml(E.map(e => ({ q: e.q, a: e.a })));
    }
    h += L.length ? `<p class="note">${u('lessons')}</p>` + L.map(x => `<div class="lsn"><b><small>${u('semN')(x.sem)} · ${x.code}</small>${x.title}</b>${[['1', 'p1'], ['2', 'p2'], ['p', 'pa']].map(([p, l]) =>
      `<button class="b3${B.S.done[B.lid(x) + '~' + p] ? ' done' : ''}" data-l="${B.lid(x)}" data-p="${p}">${B.S.done[B.lid(x) + '~' + p] ? '✓ ' : ''}${u(l)}</button>`).join('')}</div>`).join('') : (TS ? '' : `<p class="note">${u('noles')}</p>`);
    if ((t.gen || []).length) h = `<h4 class="wh">🎲 ${u('genH')}</h4><div id="genL"></div>` + h;
    body.innerHTML = h + `<div class="row" style="margin-top:14px"><button class="b3 p" id="aiGen">✦ ${u('aigen')}</button></div>`;
    if ((t.gen || []).length) genSet(t, TS && !TS.none ? TS.inc.map(x => x.n) : null);
    body.querySelectorAll('.lsn .b3').forEach(b => b.onclick = () => B.start(B.DATA.find(x => B.lid(x) === b.dataset.l), b.dataset.p));
    $('aiGen').onclick = () => { if (!TS) { B.openAI(u('aigenq')(tx(t.t))); return; }
      const nm = list => list.map(x => `${x.n} ${secTitle(x.n)}`).join('; '); B.openAI(u('aigenS')(tx(t.t), nm(TS.inc), nm(TS.exc))); };
  }
  body.querySelectorAll('.qa .sa').forEach(b => b.onclick = () => { b.parentNode.classList.add('open'); });
  B.math(body); body.scrollTop = opt.keep !== false && again && m !== 'th' ? scroll : 0;
  if (m === 'th' && S.length) { const pk = cur + '/' + secI + B.LANG; thPaginate(body, PG.key === pk); PG.key = pk; }
}
// ----- generated problems (Jira MAT-5; content/topics/gen.py): 12 from the bank, mixed kinds, new on every press -----
const GENN = 12;
function genSet(t, secsOk) {
  const box = $('genL'); if (!box) return;
  let pool = t.gen.filter(g => !secsOk || secsOk.includes(g.sec) || !g.sec.startsWith('1.1.'));
  if (pool.length < GENN) pool = t.gen;
  const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const by = {}; sh(pool).forEach(g => (by[g.tp] = by[g.tp] || []).push(g));
  const pick = []; for (let r = 0; pick.length < GENN && r < 6; r++) sh(Object.keys(by)).forEach(k => { if (pick.length < GENN && by[k][r]) pick.push(by[k][r]); });
  const P = pick.map(g => g.k === 'mc' ? Object.assign({}, g, { ord: sh(g.o.map((_, i) => i)) }) : g), st = P.map(() => 0), tr = P.map(() => 0);   // st: 0 open, 1 right, 2 shown after two wrong tries; tr: wrong tries
  box._P = P;   // the current set, for tests/check_site.py (a property, not in the markup)
  const score = () => { const a = st.filter(x => x === 1).length, d = st.filter(x => x).length; box.querySelector('.gsc').textContent = d ? u('genS')(a, P.length) : ''; };
  box.innerHTML = `<p class="note">${u('genP')(P.length)}</p>` + P.map((g, i) => `<div class="gq" data-i="${i}"><div class="gqq"><b>${i + 1}.</b> ${tx(g.q)}</div>` +
    (g.k === 'mc' ? `<div class="gqo">${g.ord.map(j => `<button class="b3" data-o="${j}">$${g.o[j]}$</button>`).join('')}</div>`
                  : `<div class="gqo"><input class="gin" inputmode="text" autocomplete="off" spellcheck="false"><button class="b3 gck">${u('genC')}</button></div>`) +
    `<div class="gfb"></div></div>`).join('') + `<div class="row" style="margin-top:10px;align-items:center;gap:12px"><button class="b3 p" id="genN">${u('genN')}</button><b class="gsc"></b></div>`;
  // Jira MAT-9: a wrong answer gives a "Hint" button (the rule to use, not the answer) and another try; a second wrong answer
  // shows the full solution step by step; a right answer on the first try shows no hint
  const done = (el, i, ok) => { const g = P[i], fb = el.querySelector('.gfb');
    if (ok) { st[i] = 1; el.classList.remove('try'); el.classList.add('ok'); fb.innerHTML = '✓ ' + u('genOk'); score(); return true; }
    if (++tr[i] < 2) { el.classList.add('try'); fb.innerHTML = `✗ ${u('genTry')} <button class="b3 ghb">💡 ${u('genHint')}</button><div class="ght"></div>`;
      fb.querySelector('.ghb').onclick = () => { const h = fb.querySelector('.ght'); h.innerHTML = '💡 ' + tx(g.h); fb.querySelector('.ghb').remove(); B.math(h); }; return false; }
    st[i] = 2; el.classList.remove('try'); el.classList.add('no');
    fb.innerHTML = `✗ ${u('genSol2')}:<div class="gsol">${(g.s || []).map(l => `<div>$${l}$</div>`).join('')}</div><div class="gans">${u('genNo')}: $${g.k === 'mc' ? g.o[g.r] : g.a}$</div>`;
    B.math(fb); score(); return true; };
  box.querySelectorAll('.gq').forEach(el => { const i = +el.dataset.i, g = P[i];
    if (g.k === 'mc') el.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { if (st[i]) return; const j = +b.dataset.o;
      if (b.disabled) return; b.classList.add(j === g.r ? 'right' : 'wrong'); b.disabled = j !== g.r;
      if (done(el, i, j === g.r) && j !== g.r) el.querySelector(`[data-o="${g.r}"]`).classList.add('right'); });
    else { const inp = el.querySelector('.gin'), go = () => { if (st[i]) return; let v;
        try { v = parseC(inp.value); } catch (e) { el.querySelector('.gfb').textContent = u('genBad'); return; }
        const re = Array.isArray(v) ? v[0] : v.re, im = Array.isArray(v) ? v[1] : v.im;
        const tol = 1e-6 * Math.max(1, Math.hypot(g.v[0], g.v[1]));
        if (done(el, i, Math.abs(re - g.v[0]) <= tol && Math.abs(im - g.v[1]) <= tol)) inp.disabled = true; else inp.select(); };
      el.querySelector('.gck').onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); }; } });
  $('genN').onclick = () => { genSet(t, secsOk); let el = box.parentElement; while (el && el.scrollHeight <= el.clientHeight + 1) el = el.parentElement; if (el && el !== document.documentElement) el.scrollTop = 0; };   // back to problem 1, in the pane only
  B.math(box);
}
function sheetText(m) { const t = TOPICS[cur];
  if (m === 'why') { const S = secs(), w = S.length && secI >= 0 && S[secI].why; if (w) return [u('whyS')(S[secI].n), tx(w.t), u('usesS'), w.uses.map(x => tx(x)).join('. ')].join('. ');
    return [tx(t.t), tx(t.why), u('hist'), tx(t.hist), u('uses'), t.uses.map(x => tx(x)).join('. ')].join('. '); }
  if (m === 'th' && (t.sec || []).length) { const x = t.sec[Math.max(0, secI)]; return [x.n + ' ' + secTitle(x.n), tx(x.goal)].concat(x.body.filter(b => b.k !== 'f' && b.k !== 'e').map(b => tx(b.t))).join('. '); }
  if (m === 'th') return tx(t.t) + '. ' + (t.plan.length ? u('plan') + ': ' + t.plan.map(p => p.n + ' ' + tx(p.t)).join('. ') + '. ' : '') + t.th.map(r => tx(r)).join(' ');
  if (m === 'ex') return t.ex.map((x, i) => `${u('exN')(i + 1)}. ${tx(x.q)}. ${x.s.map(s => tx(s)).join('. ')}. ${u('ans')}: ${tx(x.a)}.`).join(' ');
  return paneB(m).innerText; }
$('panes').addEventListener('click', e => {
  const sp = e.target.closest('.spk2'), x = e.target.closest('.x2');
  if (sp) { if (sp.classList.contains('on')) { MQV.stopSpeak(); return; } document.querySelectorAll('.pane .spk2.on').forEach(b => b.classList.remove('on')); MQV.speak(sheetText(sp.dataset.m), sp); }
  if (x) toggleM(x.closest('.pane').dataset.m);
});

// ----- side panels: the topic list (left) and the missions panel (right) can be hidden on wide screens -----
function sides(save) {
  const b = document.body, L = b.classList.contains('noL'), R = b.classList.contains('noR');
  $('tgL').title = L ? u('showL') : u('hideL'); $('tgL').classList.toggle('off', L); $('tgL').setAttribute('aria-pressed', !L);
  $('tgR').title = R ? u('showR') : u('hideR'); $('tgR').classList.toggle('off', R); $('tgR').setAttribute('aria-pressed', !R);
  if (save) try { localStorage.setItem('matqalqon-sides', JSON.stringify({ L, R })); } catch (e) {}
}
try { const s = JSON.parse(localStorage.getItem('matqalqon-sides') || 'null'); if (s) { document.body.classList.toggle('noL', !!s.L); document.body.classList.toggle('noR', !!s.R); } } catch (e) {}
const small = () => window.matchMedia && matchMedia('(max-width:980px)').matches;
$('tgL').onclick = () => { if (small()) { document.body.classList.toggle('menu'); return; } document.body.classList.toggle('noL'); sides(true); };
$('tgR').onclick = () => {
  // a portrait phone is one scrolling page with the panel under the drawing: the button goes there and back
  if (portraitPhone()) { const y = $('right').getBoundingClientRect().top + scrollY - 50; scrollTo({ top: scrollY > 40 ? 0 : y, behavior: 'smooth' }); return; }
  document.body.classList.toggle('noR'); sides(true); };
stage.scrollMode(() => portraitPhone());

// ----- phones: offer the landscape layout (teacher review 2026-12-19) -----
// A web page cannot turn the phone by itself: Android browsers can after a tap (full screen + orientation lock), iPhones cannot,
// so the card asks once per visit and explains. The APK starts in landscape (AndroidManifest).
const portraitPhone = () => window.matchMedia && matchMedia('(max-width:980px) and (orientation:portrait)').matches;
async function goLandscape() {
  document.body.classList.remove('rotAsk'); try { sessionStorage.setItem('matqalqon-rot', '1'); } catch (e) {}
  try {
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) await document.documentElement.requestFullscreen();
    await screen.orientation.lock('landscape');
  } catch (e) { if (portraitPhone()) B.toast(u('rotFail')); }
}
function rotTexts() { $('rotL').textContent = u('rotL'); $('rotH').textContent = u('rotH'); $('rotP').textContent = u('rotP'); $('rotGo').textContent = u('rotGo'); $('rotNo').textContent = u('rotNo'); }
$('rotB').onclick = goLandscape; $('rotGo').onclick = goLandscape;
$('rotNo').onclick = () => { document.body.classList.remove('rotAsk'); try { sessionStorage.setItem('matqalqon-rot', '1'); } catch (e) {} };
try { if (portraitPhone() && !sessionStorage.getItem('matqalqon-rot')) setTimeout(() => { if (portraitPhone()) document.body.classList.add('rotAsk'); }, 1200); } catch (e) {}

// ----- AI -----
[$('aiBtn2'), $('aiBtn3')].forEach(b => b.onclick = () => B.openAI(''));
B.topicCtx = () => { const t = TOPICS[cur], x = secs()[secI]; return { code: '§' + (x ? x.n : t.id), title: tx(t.t) + (x ? ' — ' + secTitle(x.n) : ''), th: t.th.map(r => tx(r)).join(' ') }; };
function aiState() { const on = B.connected(); const s = $('aiSt2'); s.className = 'st2' + (on ? ' on' : ''); s.querySelector('span').textContent = on ? u('on') : u('off'); }
setInterval(aiState, 1500);

// ----- language / static -----
function statics() {
  ['brandSub', 'ov', 'ms', 'hint', 'drag'].forEach(k => { const el = $(k === 'drag' ? 'dragHint' : k === 'ov' ? 'ovL' : k === 'ms' ? 'msL' : k === 'hint' ? 'hintL' : k); if (el) el.textContent = u(k); });
  $('resetL').textContent = u('reset'); $('presL').textContent = document.body.classList.contains('present') ? u('exitp') : u('pres');
  $('seenL').textContent = u('seen'); $('nextL').textContent = u('nextT'); lockView(); $('lsnL').textContent = u('lsn'); $('aiL').textContent = u('ai'); $('menuL').textContent = u('menu'); if (!$('acctB')) $('meL').textContent = u('menu'); $('setL').textContent = su('set'); $('setB2').title = su('set');
  renderMissions(); aiState(); sides(); rotTexts();
}

// ----- settings (⚙), teacher review 2026-12-19: account (website), language, panels, text size, taught marks -----
const ST = {
  uz: { set: 'Sozlamalar', acc: 'Hisob', noAcc: "Bu nusxada hisob yo'q: natijalar va belgilar shu qurilmada saqlanadi.", lang: 'Til', pan: 'Panellar', panL: "Mavzular ro'yxati (chapda)", panR: "Missiyalar va ko'rsatkichlar (o'ngda)",
    txt: "Matn o'lchami", txtO: ['Kichik', "O'rtacha", 'Katta'], txtP: "Nazariya, misollar va mashqlar matni; proyektor uchun «Katta».",
    tg: "Darsda o'tilgan belgilar", tgP: n => `Bu mavzuda belgilangan: ${n}. Bo'lim Nazariyasi ekranda 2 daqiqa tursa yoki «Keyingi ›» bosilsa (kamida 1 daqiqadan keyin) belgilanadi.`, tgB: 'Shu mavzu belgilarini tozalash', tgC: "Shu mavzudagi «darsda o'tildi» belgilari olib tashlansinmi?", tgD: 'Belgilar tozalandi' },
  ru: { set: 'Настройки', acc: 'Аккаунт', noAcc: 'В этой копии нет аккаунтов: результаты и отметки хранятся на этом устройстве.', lang: 'Язык', pan: 'Панели', panL: 'Список тем (слева)', panR: 'Миссии и показатели (справа)',
    txt: 'Размер текста', txtO: ['Мелкий', 'Средний', 'Крупный'], txtP: 'Текст теории, примеров и практики; для проектора — «Крупный».',
    tg: 'Отметки «пройдено»', tgP: n => `Отмечено в этой теме: ${n}. Пункт отмечается, когда его теория 2 минуты на экране или нажата «Далее ›» (не раньше чем через 1 минуту).`, tgB: 'Снять отметки этой темы', tgC: 'Снять все отметки «пройдено» в этой теме?', tgD: 'Отметки сняты' },
  en: { set: 'Settings', acc: 'Account', noAcc: 'This copy has no accounts: progress and marks are kept on this device.', lang: 'Language', pan: 'Panels', panL: 'Topic list (left)', panR: 'Missions and readouts (right)',
    txt: 'Text size', txtO: ['Small', 'Medium', 'Large'], txtP: 'Text of theory, examples and practice; “Large” for a projector.',
    tg: 'Taught marks', tgP: n => `Marked in this topic: ${n}. A part is marked when its theory has been on the screen for 2 minutes, or when you press “Next ›” after at least 1 minute.`, tgB: 'Clear the marks of this topic', tgC: 'Remove all “taught” marks of this topic?', tgD: 'Marks cleared' } };
const su = k => ST[B.LANG][k];
const TXS = ['s', 'm', 'l'];
function textSize(v, save) { TXS.forEach(x => document.body.classList.toggle('tx-' + x, x === v && v !== 'm')); if (save) try { localStorage.setItem('matqalqon-text', v); } catch (e) {} }
try { textSize(localStorage.getItem('matqalqon-text') || 'm'); } catch (e) {}
function renderSettings() {
  const t = TOPICS[cur], b = document.body, tx0 = TXS.find(x => b.classList.contains('tx-' + x)) || 'm', nT = secs().filter(x => isTaught(t.id, x.n)).length;
  $('setH').textContent = su('set');
  $('setBody').innerHTML = `<section><h4>${su('acc')}</h4><div id="setAcc"><p>${su('noAcc')}</p></div></section>`
    + `<section><h4>${su('lang')}</h4><div class="seg" data-g="lang">${['uz', 'ru', 'en'].map(l => `<button data-v="${l}" class="${B.LANG === l ? 'on' : ''}">${{ uz: "O'zbekcha", ru: 'Русский', en: 'English' }[l]}</button>`).join('')}</div></section>`
    + `<section><h4>${su('pan')}</h4><label class="sw"><input type="checkbox" data-p="L" ${b.classList.contains('noL') ? '' : 'checked'}>${su('panL')}</label><label class="sw"><input type="checkbox" data-p="R" ${b.classList.contains('noR') ? '' : 'checked'}>${su('panR')}</label></section>`
    + `<section><h4>${su('txt')}</h4><p>${su('txtP')}</p><div class="seg" data-g="txt">${TXS.map((x, j) => `<button data-v="${x}" class="${tx0 === x ? 'on' : ''}">${su('txtO')[j]}</button>`).join('')}</div></section>`
    + (secs().length ? `<section><h4>${su('tg')} · § ${t.id}</h4><p>${B.esc(su('tgP')(nT))}</p><div class="acts"><button id="setTg" ${nT ? '' : 'disabled'}>${su('tgB')}</button></div></section>` : '');
  if (B.accPanel) B.accPanel($('setAcc'));
}
// one settings page, opened as a page of its own (#settings), never a box over the lesson (teacher review 2026-12-22)
function openSettings(first) { renderSettings(); $('homeP').hidden = true; $('setP').hidden = false; $('setP').scrollTop = 0; document.body.classList.remove('menu');
  if (location.hash !== '#settings') try { history[first ? 'replaceState' : 'pushState'](null, '', location.pathname + location.search + '#settings'); } catch (e) {} $('setX').focus(); }
function closeSettings() { $('setP').hidden = true; if (location.hash === '#settings') try { history.replaceState(null, '', location.pathname + location.search + '#' + TOPICS[cur].id); } catch (e) {} }
$('setB').onclick = () => openSettings(); $('setB2').onclick = () => openSettings(); $('setX').onclick = closeSettings;
$('setP').addEventListener('click', e => {
  const sg = e.target.closest('.seg button');
  if (sg) { const g = sg.parentElement.dataset.g, v = sg.dataset.v;
    if (g === 'lang') { const lb = document.querySelector(`.brand .lang button[data-l="${v}"]`); if (lb) lb.click(); setTimeout(renderSettings, 0); }
    if (g === 'txt') { textSize(v, true); renderSettings(); } return; }
  if (e.target.id === 'setTg' && confirm(su('tgC'))) { const t = TOPICS[cur]; secs().forEach(x => { if (isTaught(t.id, x.n)) markTaught(x.n, false, true); }); startTrack(); B.toast(su('tgD')); renderSettings(); }
});
$('setP').addEventListener('change', e => { const c = e.target.closest('input[data-p]'); if (!c) return; document.body.classList.toggle('no' + c.dataset.p, !c.checked); sides(true); stage.resize && stage.resize(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('setP').hidden) closeSettings(); else if (e.key === 'Escape' && !$('homeP').hidden) closeHome(); });
let lastLang = B.LANG;
B.onHome = () => { statics(); if (B.LANG !== lastLang) { lastLang = B.LANG; select(cur, true); } else { renderList(); renderHead(); renderParams(); renderReads(); renderLayers(); setPlay(stage.playing); } };
statics();
const h = decodeURIComponent((location.hash || '').slice(1)), hi = TOPICS.findIndex(t => t.id === h);
select(hi >= 0 ? hi : 0, true);
if (h === 'home' || !h) openHome(!h); else if (h === 'settings') openSettings(true);   // the account pages' logo links here; the site opens on the home page (owner, 2026-12-21)
window.addEventListener('hashchange', () => { if (location.hash === '#settings') { if ($('setP').hidden) openSettings(); return; } if (!$('setP').hidden) $('setP').hidden = true; if (location.hash === '#home') { if ($('homeP').hidden) openHome(); return; } if (!$('homeP').hidden) $('homeP').hidden = true; const i = TOPICS.findIndex(t => t.id === location.hash.slice(1)); if (i >= 0 && i !== cur) select(i, true); });
// the height of the title, description and chips above the panes: the drawing's canvas runs up behind them (shell.html, --hdH)
{ const c = $('center'), ps = $('panes'), fitH = () => { const h = Math.max(0, ps.getBoundingClientRect().top - c.getBoundingClientRect().top); c.style.setProperty('--hdH', h + 'px'); };
  if (c && ps) { fitH(); if (window.ResizeObserver) { const ro = new ResizeObserver(fitH); ro.observe(c); ro.observe(ps); } window.addEventListener('resize', fitH); } }
window.MQ3 = { stage, select, setParam, prettyF, get pg() { return { i: PG.i, n: PG.n }; }, thStep, get cur() { return cur; }, get sc() { return curSc; }, TOPICS, get taught() { return TG; } };
