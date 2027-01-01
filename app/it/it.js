// The IT course engine (System architecture, Cybersecurity): an isometric 3D scene of the system the lesson is about, played step by
// step. Each step shows some parts, lights some, sends packets along links (requests, replies, attacks, encrypted data), sets the live
// numbers above the scene and a card beside it. Every part can be hovered or clicked for what it is, what it does and why it matters.
// Layout of the owner's reference video (2026-12-29); the data is content/it/*.py, inlined as IT by build/build_site.py.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// a plain (formula-like) string takes the decimal dot in English (rule 2: comma in UZ/RU); texts in three languages are already right
const tx = o => o == null ? '' : (typeof o === 'string' ? (LANG === 'en' ? o.replace(/(\d),(\d)/g, '$1.$2').replace(/(\d)\{,\}(\d)/g, '$1.$2') : o) : (o[LANG] || o.uz || ''));
const UI = {
  learn: ["O'rganish", 'Изучение', 'Learn'], home: ['Boshlang\'ich ko\'rinish', 'Исходный вид', 'Home view'], theory: ['Nazariya', 'Теория', 'Theory'], practice: ['Mashq', 'Практика', 'Practice'], plan: ['Dars rejasi', 'План урока', 'Lesson plan'],
  course: ['Kurs', 'Курс', 'Course'], lessons: ['dars', 'уроков', 'lessons'], lesson: ['Dars', 'Урок', 'Lesson'], of: ['/', '/', 'of'],
  dark: ['Tungi rejim', 'Тёмная тема', 'Dark mode'], light: ['Kunduzgi rejim', 'Светлая тема', 'Light mode'],
  step: ['Qadam', 'Шаг', 'Step'], replay: ['Qayta', 'Повтор', 'Replay'], pause: ['Pauza', 'Пауза', 'Pause'], play: ['Davom', 'Дальше', 'Play'],
  back: ['Orqaga', 'Назад', 'Back'], next: ['Keyingi', 'Далее', 'Next'], done: ['Dars tugadi ✓', 'Урок пройден ✓', 'Lesson done ✓'],
  good: ['Bilib qo\'ying', 'Полезно знать', 'Good to know'], changed: ["Nima o'zgardi", 'Что изменилось', 'What changed'], youLearn: ["Siz o'rganasiz", 'Вы узнаете', "You'll learn"],
  inLesson: ['Bu darsda', 'В этом уроке', 'In this lesson'], min: ['daq', 'мин', 'min'], steps: ['qadam', 'шагов', 'steps'],
  lv: [['Boshlang\'ich', 'Начальный', 'Beginner'], ["O'rta", 'Средний', 'Intermediate'], ['Qiyin', 'Сложный', 'Hard']],
  // what each level means, shown on hover (owner 2026-12-29, MAT-27: "students would not understand what it means")
  lvI: [["Boshlang'ich daraja: oldindan bilim kerak emas, asosiy tushunchalar.", 'Начальный уровень: заранее знать ничего не нужно, основные понятия.', 'Beginner level: no prior knowledge needed, the basic ideas.'],
        ["O'rta daraja: oldingi darslarni bilish kerak, hisob-kitob va taqqoslash bor.", 'Средний уровень: нужны прошлые уроки, есть расчёты и сравнения.', 'Intermediate level: builds on the earlier lessons, with calculations and comparisons.'],
        ["Qiyin daraja: ko'p qismli tizimlar, chuqur tahlil; avval o'rta darslarni o'ting.", 'Сложный уровень: системы из многих частей, глубокий разбор; сначала пройдите средние уроки.', 'Hard level: systems with many parts, deeper analysis; take the intermediate lessons first.']],
  skip: ["O'tkazish", 'Пропустить', 'Skip'], skipI: ["Animatsiyani oxiriga o'tkazadi; tugagan bo'lsa — keyingi qadamga", 'Сразу показывает конец анимации; если она закончилась — следующий шаг', 'Jumps to the end of the animation; if it has ended, to the next step'],
  fx: ['Formulalar', 'Формулы', 'Formulas'], fxLead: ["Odamlar daftarga qanday yozsa, shunday yozilgan: har bir belgi nima ekanini pastda o'qing.", 'Записаны так, как их пишут люди в тетради: что значит каждый знак — ниже.', 'Written the way people write them in a notebook: what each symbol means is below.'],
  ex: ['Ishlangan misollar', 'Разобранные примеры', 'Worked examples'], show: ["Yechimni ko'rsatish", 'Показать решение', 'Show the solution'], hide: ['Yashirish', 'Скрыть', 'Hide'],
  ans: ['Javob', 'Ответ', 'Answer'], quiz: ['Test', 'Тест', 'Quiz'], score: ['Natija', 'Результат', 'Score'], task: ['Amaliy topshiriq', 'Практическое задание', 'Hands-on task'],
  plan80: ['80 daqiqalik dars', 'Урок на 80 минут', 'An 80-minute class'], src: ['Manbalar', 'Источники', 'Sources'],
  srcNote: ["Mavzular MIT kurslari asosida, O'zbekiston universitetlari dasturlaridagi fanlarga moslab tuzilgan. O'qituvchi o'z fakultetining o'quv rejasi bilan solishtirib chiqsin.",
    'Темы построены по курсам MIT и подобраны под предметы программ вузов Узбекистана. Преподавателю стоит сверить их с учебным планом своего факультета.',
    "The topics follow MIT courses, fitted to the subjects of Uzbekistan's university programmes. The teacher should check them against their faculty's curriculum."],
  why: ['Nima uchun muhim', 'Почему это важно', 'Why it matters'], press: ['Bosing yoki ustiga olib boring', 'Нажмите или наведите', 'Hover or click'],
  legend: { req: ["so'rov", 'запрос', 'request'], res: ['javob', 'ответ', 'response'], atk: ['hujum', 'атака', 'attack'], enc: ['shifrlangan', 'зашифровано', 'encrypted'], hs: ['kelishuv', 'рукопожатие', 'handshake'], dat: ["ma'lumot", 'данные', 'data'] },
};
const u = k => tx(Array.isArray(UI[k]) ? { uz: UI[k][0], ru: UI[k][1], en: UI[k][2] } : UI[k]);
const u3 = a => tx({ uz: a[0], ru: a[1], en: a[2] });
const COL = { req: 0x3b7be0, res: 0x2f9e62, atk: 0xd9473f, enc: 0xc99412, hs: 0x8a8f98, dat: 0x8458d6 };
const CSSC = { req: 'var(--req)', res: 'var(--res)', atk: 'var(--atk)', enc: 'var(--enc)', hs: 'var(--hs)', dat: 'var(--dat)' };

// ---------- text: $math$ (KaTeX), **bold**, `code`, paragraphs ----------
function fmt(s) { return fmtT(tx(s)); }
function fmtT(s) {   // s is already in the reader's language: tx() must not run twice (it would turn 9,000 into 9.000 in English)
  if (!s) return '';
  const parts = s.split(/(\$[^$]+\$)/g);
  return parts.map(p => {
    if (p.length > 2 && p[0] === '$' && p[p.length - 1] === '$') return km(p.slice(1, -1));
    return esc(p).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
  }).join('');
}
const paras = s => tx(s).split(/\n\n+/).map(p => `<p>${fmtT(p)}</p>`).join('');
function km(t, disp) { try { return window.katex ? katex.renderToString(t, { throwOnError: false, displayMode: !!disp }) : esc(t); } catch (e) { return esc(t); } }

// ---------- state ----------
const LESSONS = []; IT.mods.forEach((m, mi) => m.lessons.forEach((l, li) => { l.mi = mi; l.li = li; LESSONS.push(l); }));
const KEY = 'matqalqon-it-' + IT.id;
const PROG = (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } })();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(PROG)); } catch (e) {} };
const S = { L: null, k: 0, tab: 'learn', paused: false, open: new Set() };
const lockId = l => 'it:' + IT.id + '.' + l.id;

// ---------- the 3D stage ----------
const host = $('cv');
const R = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true });
R.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
// smooth on classroom boards (owner, 2026-12-29: "the page is laggy", Jira MAT-16): the sun is fixed in the world, so its shadow
// map is redrawn only when a part moves; the frame itself is drawn only when something changed (see frame())
R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = true;
R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.02;
host.appendChild(R.domElement);
// the datasheet look of the Computer literacy builder (owner, 2026-12-29: "use that design" for the IT courses): physically based
// materials lit by a soft studio room, real soft shadows on a white dotted sheet, and soft contact shading (ambient occlusion, GTAO)
// where parts meet the sheet, only on a real graphics chip of a computer (phones and the tests' software renderer draw without it)
const AO = (() => { const q = new URLSearchParams(location.search).get('ao'); if (q) return q === '1';
  try { const gl = R.getContext(), x = gl.getExtension('WEBGL_debug_renderer_info'), n = x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : '';
    return !/swiftshader|llvmpipe|software/i.test(n) && !matchMedia('(pointer:coarse)').matches; } catch (e) { return false; } })();
let COMP = null;
function draw(ao) { if (!AO || !ao) return R.render(SC, CAM);
  if (!COMP) { COMP = new EffectComposer(R); COMP.addPass(new RenderPass(SC, CAM)); const ao = new GTAOPass(SC, CAM, 8, 8); ao.blendIntensity = .7;
    ao.updateGtaoMaterial({ radius: .6, distanceExponent: 1.2, thickness: .5, scale: 1, samples: 16 }); COMP.addPass(ao); COMP.addPass(new OutputPass()); }
  const sz = R.getDrawingBufferSize(new THREE.Vector2()); if (COMP.w !== sz.x || COMP.h !== sz.y) { COMP.w = sz.x; COMP.h = sz.y; COMP.setPixelRatio(1); COMP.setSize(sz.x, sz.y); }
  COMP.render(); }
const SC = new THREE.Scene(); SC.background = new THREE.Color('#f4f4f1');
SC.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture; SC.environmentIntensity = .55;
const CAM = new THREE.OrthographicCamera(-10, 10, 10, -10, -200, 400);
// a near-isometric view turned so the course's left-to-right flow (world x) runs mostly across the screen and fills the wide stage
const AZ = .44, EL = Math.atan(1 / Math.SQRT2) * 1.02;
const DIR = new THREE.Vector3(Math.sin(AZ) * Math.cos(EL), Math.sin(EL), Math.cos(AZ) * Math.cos(EL));
CAM.position.copy(DIR).multiplyScalar(60); CAM.lookAt(0, 0, 0);
// a tall (phone) stage looks from another side, so the left-to-right flow runs down the screen and fills its height
const AZP = AZ + 1.15, DIRP = new THREE.Vector3(Math.sin(AZP) * Math.cos(EL), Math.sin(EL), Math.cos(AZP) * Math.cos(EL));
const homeDir = () => ((host.clientWidth || 800) / (host.clientHeight || 500) < .85 ? DIRP : DIR).clone();
const CT = new OrbitControls(CAM, R.domElement);
CT.enableDamping = true; CT.dampingFactor = .12; CT.screenSpacePanning = true; CT.zoomToCursor = true; CT.rotateSpeed = .7;
CT.minPolarAngle = .15; CT.maxPolarAngle = Math.PI * .47;
if (window.MQ360) MQ360(CT, { sides: true });   // turns all the way round (app/web/turn360.js); the floor stays under it
const NAV = window.MQNAV ? MQNAV.add(CT, { floor: 0, onmove: () => {} }) : null;
const HEMI = new THREE.HemisphereLight(0xffffff, 0xe4e6e2, .75); SC.add(HEMI);
const SUN = new THREE.DirectionalLight(0xffffff, 2.1); SUN.position.set(-9, 22, 14); SUN.castShadow = true;
SUN.shadow.mapSize.set(2048, 2048); Object.assign(SUN.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 80 }); SUN.shadow.bias = -.0004; SUN.shadow.normalBias = .02;
SC.add(SUN); { const fill = new THREE.DirectionalLight(0xf4f7ff, .55); fill.position.set(18, 10, -6); SC.add(fill); }
const FLOOR = {};
{ // the floor: a white datasheet with a fine dot grid (as in the PC builder); dark mode repaints it
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  // the owner's reference (2026-12-29): a plain floor with small "+" marks in a grid, faint hairlines between them
  FLOOR.paint = dark => { g.fillStyle = dark ? '#0f1318' : '#f4f4f1'; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = dark ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.035)'; g.lineWidth = 1; g.beginPath(); for (let i = 0; i <= 256; i += 64) { g.moveTo(i + .5, 0); g.lineTo(i + .5, 256); g.moveTo(0, i + .5); g.lineTo(256, i + .5); } g.stroke();
    g.strokeStyle = dark ? '#2e3742' : '#bfc3bb'; g.lineWidth = 2.5; g.beginPath();
    for (let i = 32; i < 256; i += 64) for (let j = 32; j < 256; j += 64) { g.moveTo(i - 6, j); g.lineTo(i + 6, j); g.moveTo(i, j - 6); g.lineTo(i, j + 6); } g.stroke();
    if (FLOOR.t) FLOOR.t.needsUpdate = true; };
  FLOOR.paint(false);
  const t = FLOOR.t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(60, 60); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
  fl.rotation.x = -Math.PI / 2; fl.position.y = -.01; SC.add(fl);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), new THREE.ShadowMaterial({ color: 0x2a2e33, opacity: .2 }));
  sh.rotation.x = -Math.PI / 2; sh.receiveShadow = true; SC.add(sh);
}

// dark mode (MAT-18): the reader's choice, kept on this device
const THEME = { dark: (() => { try { return (localStorage.getItem('matqalqon-theme') || localStorage.getItem('matqalqon-it-theme')) === 'dark'; } catch (e) { return false; } })() };
// dark mode (MAT-18, owner: "Add toggle with dark and light mode"): the page takes its dark palette (it.html, html.dark), the floor,
// the lights and the platforms change, the backdrop is rebuilt in its dark colours
function applyTheme() {
  const D = THEME.dark; document.documentElement.classList.toggle('dark', D);   // the dark palette is in it.html (html.dark)
  SC.background = new THREE.Color(D ? '#0f1318' : '#f4f4f1'); FLOOR.paint(D);
  HEMI.color.set(D ? 0xb8c4d6 : 0xffffff); HEMI.groundColor.set(D ? 0x1c2026 : 0xe4e6e2); HEMI.intensity = D ? .55 : .75; SUN.intensity = D ? 1.6 : 2.1;
  for (const k in NODES) NODES[k].g.traverse(o => { if (o.userData.plat) o.material.color.set(D ? 0x2a3038 : 0xffffff); });
  const b = $('themeB'); if (b) { b.textContent = D ? '☀' : '☾'; b.title = u(D ? 'light' : 'dark'); b.setAttribute('aria-label', b.title); }
  poke();
}
if ($('themeB')) $('themeB').onclick = () => { THEME.dark = !THEME.dark; try { localStorage.setItem('matqalqon-theme', THEME.dark ? 'dark' : 'light'); } catch (e) {} applyTheme(); };

// ---------- icons for the top faces (drawn, so they stay sharp in every language) ----------
const ICON = {
  globe(g) { g.beginPath(); g.arc(0, 0, 1, 0, 7); g.stroke(); g.beginPath(); g.ellipse(0, 0, .45, 1, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-1, 0); g.lineTo(1, 0); g.moveTo(-.86, -.5); g.lineTo(.86, -.5); g.moveTo(-.86, .5); g.lineTo(.86, .5); g.stroke(); },
  server(g) { for (const y of [-.75, -.1, .55]) { rr(g, -1, y, 2, .55, .14); g.stroke(); g.beginPath(); g.arc(-.62, y + .275, .07, 0, 7); g.fill(); g.beginPath(); g.moveTo(-.2, y + .275); g.lineTo(.7, y + .275); g.stroke(); } },
  db(g) { g.beginPath(); g.ellipse(0, -.7, .9, .3, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-.9, -.7); g.lineTo(-.9, .7); g.ellipse(0, .7, .9, .3, 0, Math.PI, 0, true); g.lineTo(.9, -.7); g.stroke(); g.beginPath(); g.ellipse(0, 0, .9, .3, 0, 0, Math.PI); g.stroke(); },
  cpu(g) { rr(g, -.65, -.65, 1.3, 1.3, .15); g.stroke(); rr(g, -.3, -.3, .6, .6, .06); g.fill(); g.beginPath(); for (const p of [-.35, 0, .35]) { g.moveTo(p, -.65); g.lineTo(p, -1); g.moveTo(p, .65); g.lineTo(p, 1); g.moveTo(-.65, p); g.lineTo(-1, p); g.moveTo(.65, p); g.lineTo(1, p); } g.stroke(); },
  ram(g) { rr(g, -1, -.45, 2, .9, .08); g.stroke(); for (const x of [-.75, -.3, .15]) { g.fillRect(x, -.25, .3, .4); } g.beginPath(); for (let x = -.85; x < .9; x += .2) { g.moveTo(x, .45); g.lineTo(x, .62); } g.stroke(); },
  disk(g) { rr(g, -.9, -.65, 1.8, 1.3, .14); g.stroke(); g.beginPath(); g.arc(.1, -.05, .38, 0, 7); g.stroke(); g.beginPath(); g.arc(-.6, .4, .07, 0, 7); g.fill(); },
  bolt(g) { g.beginPath(); g.moveTo(.2, -1); g.lineTo(-.55, .12); g.lineTo(-.02, .12); g.lineTo(-.25, 1); g.lineTo(.55, -.18); g.lineTo(0, -.18); g.closePath(); g.fill(); },
  user(g) { g.beginPath(); g.arc(0, -.45, .38, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-.8, .95); g.quadraticCurveTo(-.8, .05, 0, .05); g.quadraticCurveTo(.8, .05, .8, .95); g.stroke(); },
  lock(g) { rr(g, -.75, -.15, 1.5, 1.1, .15); g.stroke(); g.beginPath(); g.moveTo(-.45, -.15); g.lineTo(-.45, -.5); g.arc(0, -.5, .45, Math.PI, 0); g.lineTo(.45, -.15); g.stroke(); g.beginPath(); g.arc(0, .35, .12, 0, 7); g.fill(); },
  key(g) { g.beginPath(); g.arc(-.5, 0, .38, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-.12, 0); g.lineTo(1, 0); g.moveTo(.6, 0); g.lineTo(.6, .32); g.moveTo(.85, 0); g.lineTo(.85, .25); g.stroke(); },
  shield(g) { g.beginPath(); g.moveTo(0, -1); g.lineTo(.85, -.65); g.lineTo(.8, .1); g.quadraticCurveTo(.6, .75, 0, 1); g.quadraticCurveTo(-.6, .75, -.8, .1); g.lineTo(-.85, -.65); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(-.35, 0); g.lineTo(-.05, .3); g.lineTo(.42, -.25); g.stroke(); },
  mail(g) { rr(g, -1, -.65, 2, 1.3, .12); g.stroke(); g.beginPath(); g.moveTo(-.95, -.55); g.lineTo(0, .15); g.lineTo(.95, -.55); g.stroke(); },
  bug(g) { g.beginPath(); g.ellipse(0, .15, .48, .65, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(0, -.6, .26, 0, 7); g.stroke(); g.beginPath(); for (const y of [-.15, .2, .55]) { g.moveTo(-.48, y); g.lineTo(-.95, y - .15); g.moveTo(.48, y); g.lineTo(.95, y - .15); } g.moveTo(0, -.45); g.lineTo(0, .8); g.stroke(); },
  robot(g) { rr(g, -.8, -.5, 1.6, 1.2, .25); g.stroke(); g.beginPath(); g.arc(-.35, .05, .14, 0, 7); g.arc(.35, .05, .14, 0, 7); g.fill(); g.beginPath(); g.moveTo(0, -.5); g.lineTo(0, -.85); g.stroke(); g.beginPath(); g.arc(0, -.92, .1, 0, 7); g.fill(); g.beginPath(); g.moveTo(-.3, .4); g.lineTo(.3, .4); g.stroke(); },
  cloud(g) { g.beginPath(); g.moveTo(-.75, .55); g.arc(-.5, .2, .38, Math.PI * .6, Math.PI * 1.5); g.arc(0, -.15, .5, Math.PI * 1.15, Math.PI * 1.95); g.arc(.55, .2, .38, Math.PI * 1.5, Math.PI * .45); g.closePath(); g.stroke(); },
  clock(g) { g.beginPath(); g.arc(0, 0, .95, 0, 7); g.stroke(); g.beginPath(); g.moveTo(0, -.6); g.lineTo(0, 0); g.lineTo(.45, .3); g.stroke(); },
  flame(g) { g.beginPath(); g.moveTo(0, -1); g.quadraticCurveTo(.9, -.1, .55, .55); g.quadraticCurveTo(.3, 1, 0, 1); g.quadraticCurveTo(-.3, 1, -.55, .55); g.quadraticCurveTo(-.85, 0, -.25, -.45); g.quadraticCurveTo(-.15, -.05, 0, -1); g.stroke(); },
  queue(g) { for (const x of [-.95, -.35, .25]) { rr(g, x, -.35, .5, .7, .08); g.stroke(); } g.beginPath(); g.moveTo(.82, -.3); g.lineTo(1, 0); g.lineTo(.82, .3); g.stroke(); },
  scale(g) { g.beginPath(); g.moveTo(-1, -.4); g.lineTo(-.2, -.4); g.moveTo(-1, .4); g.lineTo(-.2, .4); g.moveTo(-.2, -.4); g.lineTo(.25, 0); g.lineTo(-.2, .4); g.moveTo(.25, 0); g.lineTo(1, 0); g.moveTo(.25, 0); g.lineTo(.9, -.75); g.moveTo(.25, 0); g.lineTo(.9, .75); g.stroke(); },
  cache(g) { g.beginPath(); g.moveTo(.15, -1); g.lineTo(-.45, .1); g.lineTo(.05, .1); g.lineTo(-.15, 1); g.lineTo(.5, -.2); g.lineTo(0, -.2); g.closePath(); g.stroke(); g.beginPath(); g.arc(0, 0, 1, -.6, .6); g.stroke(); g.beginPath(); g.arc(0, 0, 1, Math.PI - .6, Math.PI + .6); g.stroke(); },
  eye(g) { g.beginPath(); g.moveTo(-1, 0); g.quadraticCurveTo(0, -.85, 1, 0); g.quadraticCurveTo(0, .85, -1, 0); g.stroke(); g.beginPath(); g.arc(0, 0, .3, 0, 7); g.fill(); },
  router(g) { rr(g, -1, .05, 2, .6, .12); g.stroke(); g.beginPath(); g.moveTo(-.55, .05); g.lineTo(-.75, -.8); g.moveTo(.55, .05); g.lineTo(.75, -.8); g.stroke(); for (const x of [-.5, -.15, .2]) { g.beginPath(); g.arc(x, .35, .07, 0, 7); g.fill(); } },
  code(g) { g.beginPath(); g.moveTo(-.4, -.6); g.lineTo(-.95, 0); g.lineTo(-.4, .6); g.moveTo(.4, -.6); g.lineTo(.95, 0); g.lineTo(.4, .6); g.moveTo(.15, -.8); g.lineTo(-.15, .8); g.stroke(); },
  doc(g) { g.beginPath(); g.moveTo(-.65, -1); g.lineTo(.3, -1); g.lineTo(.7, -.6); g.lineTo(.7, 1); g.lineTo(-.65, 1); g.closePath(); g.stroke(); g.beginPath(); for (const y of [-.3, .1, .5]) { g.moveTo(-.35, y); g.lineTo(.4, y); } g.stroke(); },
  gear(g) { g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? .72 : 1; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.stroke(); g.beginPath(); g.arc(0, 0, .3, 0, 7); g.stroke(); },
  wifi(g) { for (const r of [.4, .75, 1.1]) { g.beginPath(); g.arc(0, .6, r, Math.PI * 1.25, Math.PI * 1.75); g.stroke(); } g.beginPath(); g.arc(0, .6, .1, 0, 7); g.fill(); },
  warn(g) { g.beginPath(); g.moveTo(0, -1); g.lineTo(1, .85); g.lineTo(-1, .85); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(0, -.35); g.lineTo(0, .3); g.stroke(); g.beginPath(); g.arc(0, .58, .07, 0, 7); g.fill(); },
  gpu(g) { rr(g, -1, -.55, 2, 1.1, .1); g.stroke(); g.beginPath(); g.arc(-.4, 0, .33, 0, 7); g.arc(.4, 0, .33, 0, 7); g.stroke(); },
  check(g) { g.beginPath(); g.arc(0, 0, .95, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-.42, 0); g.lineTo(-.1, .32); g.lineTo(.45, -.3); g.stroke(); },
  phone(g) { rr(g, -.5, -1, 1, 2, .18); g.stroke(); g.beginPath(); g.moveTo(-.15, .75); g.lineTo(.15, .75); g.stroke(); },
  ai(g) { g.beginPath(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; g.moveTo(0, 0); } g.moveTo(0, -1); g.quadraticCurveTo(.1, -.1, 1, 0); g.quadraticCurveTo(.1, .1, 0, 1); g.quadraticCurveTo(-.1, .1, -1, 0); g.quadraticCurveTo(-.1, -.1, 0, -1); g.fill(); },
};
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
const mix = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t);
function faceTex(n, color, shape) {   // the top face: a light tint of the part's colour, its icon and its short name
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
  const base = mix(color, '#ffffff', .5), ink = mix(color, '#10141c', .62);
  g.fillStyle = '#' + base.getHexString(); g.fillRect(0, 0, 512, 512);
  const gr = g.createRadialGradient(200, 160, 20, 256, 256, 340); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  const tag = tx(n.tag) || '', two = tag.length > 0;
  g.save(); g.translate(256, two ? 205 : 256); const s = two ? 62 : 90; g.scale(s, s); g.lineWidth = 2.6 / s * 3.2; g.lineCap = g.lineJoin = 'round';
  g.strokeStyle = g.fillStyle = '#' + ink.getHexString(); (ICON[n.ic] || ICON.server)(g); g.restore();
  if (two) {
    g.fillStyle = '#' + ink.getHexString(); g.textAlign = 'center'; g.textBaseline = 'middle';
    const words = tag.split('\n'); let fs = 64; g.font = `800 ${fs}px "JetBrains Mono", monospace`;
    const wmax = Math.max(...words.map(w => g.measureText(w).width)); if (wmax > 360) { fs = Math.floor(fs * 360 / wmax); g.font = `800 ${fs}px "JetBrains Mono", monospace`; }
    words.forEach((w, i) => g.fillText(w, 256, 320 + i * fs * 1.05 - (words.length - 1) * fs * .4));
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
// physically based: plastic, painted metal or brushed aluminium, chosen from the colour as in the PC builder (pc.js surf)
function surf(c) { const h = {}; new THREE.Color(c).getHSL(h);
  if (h.s < .16 && h.l > .45 && h.l < .9) return { metalness: .45, roughness: .42 };
  return { metalness: .05, roughness: h.l < .25 ? .45 : .55 }; }
const std = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c }, surf(c), o || {}));
// glossy painted plastic with a clear coat, as on the owner's reference (2026-12-29: "make them better looking and more realistic")
const gloss = (c, o) => new THREE.MeshPhysicalMaterial(Object.assign({ color: c, roughness: .38, metalness: .04, clearcoat: .7, clearcoatRoughness: .22 }, o || {}));
const rbox = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2, h / 2, d / 2) - 1e-4);
// a polygon with rounded corners (for the hexagonal parts)
function roundPoly(n, R, rc) { const sh = new THREE.Shape(); const P = [...Array(n)].map((_, i) => new THREE.Vector2(Math.cos(i * 2 * Math.PI / n) * R, Math.sin(i * 2 * Math.PI / n) * R));
  P.forEach((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n]; const p1 = p.clone().lerp(a, rc / p.distanceTo(a)), p2 = p.clone().lerp(b, rc / p.distanceTo(b));
    if (i === 0) sh.moveTo(p1.x, p1.y); else sh.lineTo(p1.x, p1.y); sh.quadraticCurveTo(p.x, p.y, p2.x, p2.y); }); sh.closePath(); return sh; }
// a disc with rounded rims, turned on a lathe (the database drums)
function drum(R, t, e) { const pts = [new THREE.Vector2(0, 0), new THREE.Vector2(R - e, 0)]; for (let i = 1; i <= 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 12; pts.push(new THREE.Vector2(R - e + Math.cos(a) * e, e + Math.sin(a) * e)); }
  for (let i = 0; i <= 6; i++) { const a = i * Math.PI / 12; pts.push(new THREE.Vector2(R - e + Math.cos(a) * e, t - e + Math.sin(a) * e)); } pts.push(new THREE.Vector2(0, t)); return new THREE.LatheGeometry(pts, 56); }
function edges(geo, color, op) { return new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({ color: color || 0xffffff, transparent: true, opacity: op == null ? .75 : op })); }

// ---------- the parts ----------
const NODES = {};   // key -> {g, n, body:[meshes], top, h (height), r (radius), mats}
function platform(w, d) {
  const g = new THREE.Group();
  const shp = new THREE.Shape(); const r = .22, x = -w / 2, y = -d / 2;
  shp.moveTo(x + r, y); shp.lineTo(x + w - r, y); shp.quadraticCurveTo(x + w, y, x + w, y + r); shp.lineTo(x + w, y + d - r); shp.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  shp.lineTo(x + r, y + d); shp.quadraticCurveTo(x, y + d, x, y + d - r); shp.lineTo(x, y + r); shp.quadraticCurveTo(x, y, x + r, y);
  const geo = new THREE.ExtrudeGeometry(shp, { depth: .12, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 2 }); geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, std(THEME.dark ? 0x2a3038 : 0xffffff, { roughness: .7, metalness: 0 })); m.receiveShadow = true; m.castShadow = true; m.userData.plat = 1; g.add(m);
  const ring = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(shp.getPoints(24).map(p => new THREE.Vector3(p.x * 1.08, .17, -p.y * 1.08))), new THREE.LineDashedMaterial({ color: 0x17a673, dashSize: .16, gapSize: .1, transparent: true, opacity: 0 }));
  ring.computeLineDistances(); g.add(ring); g.userData.ring = ring; g.userData.top = .15; return g;
}
function build(key, n) {
  const g = new THREE.Group(); const k = n.k || 'hex', c = new THREE.Color(n.c || '#8fb3ec'); const mats = []; let h = 1, r = 1, top = null;
  const add = (geo, mat, y, rot) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; if (y != null) m.position.y = y; if (rot) m.rotation.set(...rot); g.add(m); mats.push(mat); return m; };
  const pf = platform(k === 'users' ? 2.4 : k === 'bar' ? (n.len || 6) + .4 : 2, k === 'users' ? 1.8 : k === 'bar' ? .9 : 2); g.add(pf); const y0 = pf.userData.top;
  const topFace = (geo, y) => { const t = faceTex(n, c); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, roughness: .6 })); m.rotation.x = -Math.PI / 2; m.position.y = y; g.add(m); top = m; return m; };
  if (k === 'hex' || k === 'bot' || k === 'ai') {
    // a bevelled hexagonal block on a darker plinth, the icon on its top
    const col = k === 'bot' ? new THREE.Color('#40434b') : c; const hh = n.h || .8, bs = .07, bt = .07;
    const plinth = new THREE.ExtrudeGeometry(roundPoly(6, .97, .14), { depth: .08, bevelEnabled: false }); plinth.rotateX(-Math.PI / 2); add(plinth, gloss(mix(col, '#000000', .28)), y0);
    const geo = new THREE.ExtrudeGeometry(roundPoly(6, .9 - bs, .16), { depth: hh - .08 - 2 * bt, bevelEnabled: true, bevelThickness: bt, bevelSize: bs, bevelSegments: 5, curveSegments: 6 });
    geo.rotateX(-Math.PI / 2); geo.translate(0, bt, 0); add(geo, gloss(col), y0 + .08);
    const tg = new THREE.ShapeGeometry(roundPoly(6, .86 - bs, .14), 6); const uv = tg.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setXY(q, uv.getX(q) / 1.6 + .5, uv.getY(q) / 1.6 + .5);
    topFace(tg, y0 + hh + .004); top.rotation.z = 0; h = y0 + hh; r = .95;
  } else if (k === 'box') {
    // a server: a rounded case, rack-unit grooves and status lights on the front, vent slots on the side
    const hh = n.h || .75; add(rbox(1.5, hh, 1.5, .09), gloss(c, { roughness: .42 }), y0 + hh / 2);
    const dark = std(mix(c, '#1a1d22', .55), { roughness: .5 }); const units = Math.max(2, Math.round(hh / .25));
    for (let u = 1; u < units; u++) { const gr = new THREE.Mesh(new THREE.BoxGeometry(1.3, .018, .02), dark); gr.position.set(0, y0 + hh * u / units, .751); g.add(gr); }
    const led = new THREE.MeshBasicMaterial({ color: 0x3ee08f, toneMapped: false }), led2 = new THREE.MeshBasicMaterial({ color: 0x7fb2ff, toneMapped: false });
    for (let u = 0; u < units; u++) for (let q = 0; q < 2; q++) { const l = new THREE.Mesh(new THREE.CircleGeometry(.025, 10), q ? led2 : led); l.position.set(.52 + q * .09, y0 + hh * (u + .5) / units, .753); g.add(l); }
    for (let u = 0; u < units; u++) for (let q = 0; q < 6; q++) { const v = new THREE.Mesh(new THREE.BoxGeometry(.02, hh / units * .45, .09), dark); v.position.set(.751, y0 + hh * (u + .5) / units, -.45 + q * .14); g.add(v); }
    topFace(new THREE.PlaneGeometry(1.32, 1.32), y0 + hh + .004); h = y0 + hh; r = .9;
  } else if (k === 'db') {
    // a database: three drums with rounded rims and dark seams between them
    const hh = n.h || 1.15, R = .78, t = hh / 3; const dm = gloss(mix(c, '#ffffff', .12));
    const core = new THREE.Mesh(new THREE.CylinderGeometry(R * .94, R * .94, hh - .02, 48), std(mix(c, '#1a1d22', .45))); core.position.y = y0 + hh / 2; g.add(core);
    for (let q = 0; q < 3; q++) { const m = add(drum(R, t - .035, .07), dm, y0 + q * t); m.castShadow = true; }
    topFace(new THREE.CircleGeometry(R - .07, 48), y0 + hh - .035 + .004); h = y0 + hh; r = .85;
  } else if (k === 'laptop') {
    // a laptop: an aluminium body with a real keyboard and trackpad, a black bezel round a browser window, a hinge
    const alu = std(0xd9dce2, { metalness: .55, roughness: .3 }); add(rbox(1.7, .09, 1.15, .04), alu, y0 + .045);
    const keyM = std(0x2b2e34, { roughness: .55 }); const keys = []; for (let yy = 0; yy < 5; yy++) for (let xx = 0; xx < 13; xx++) keys.push([-.72 + xx * .12, -.47 + yy * .118, .1]);
    keys.push([0, -.47 + 5 * .118, .62]);
    const km = new THREE.InstancedMesh(new THREE.BoxGeometry(1, .025, 1), keyM, keys.length); const o3 = new THREE.Object3D();
    keys.forEach(([x, z, w], q) => { o3.position.set(x + (w > .2 ? 0 : 0), y0 + .1, z); o3.scale.set(w > .2 ? w : .1, 1, .098); o3.updateMatrix(); km.setMatrixAt(q, o3.matrix); }); km.castShadow = true; g.add(km); mats.push(alu);
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(.5, .24), std(0xc8ccd3, { metalness: .4, roughness: .45 })); pad.rotation.x = -Math.PI / 2; pad.position.set(0, y0 + .092, .43); g.add(pad);
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 1.5, 16), std(0x9aa0a8, { metalness: .7, roughness: .3 })); hinge.rotation.z = Math.PI / 2; hinge.position.set(0, y0 + .1, -.55); g.add(hinge);
    const lid = new THREE.Group(); lid.position.set(0, y0 + .09, -.56); lid.rotation.x = -.28; g.add(lid);
    const lm = new THREE.Mesh(rbox(1.7, 1.12, .05, .04), alu); lm.position.y = .56; lm.castShadow = true; lid.add(lm);
    const bez = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 1.05), new THREE.MeshStandardMaterial({ color: 0x111317, roughness: .25 })); bez.position.set(0, .57, .026); lid.add(bez);
    const sc = document.createElement('canvas'); sc.width = 384; sc.height = 240; const sg = sc.getContext('2d'); const gr = sg.createLinearGradient(0, 0, 384, 240); gr.addColorStop(0, '#d5d0fa'); gr.addColorStop(1, '#8f9cf0'); sg.fillStyle = gr; sg.fillRect(0, 0, 384, 240);
    sg.fillStyle = '#f4f5f8'; sg.fillRect(0, 0, 384, 30); [['#ff5f57', 16], ['#febc2e', 32], ['#28c840', 48]].forEach(([cc, x]) => { sg.fillStyle = cc; sg.beginPath(); sg.arc(x, 15, 5, 0, 7); sg.fill(); });
    sg.fillStyle = '#ffffff'; rr(sg, 70, 7, 280, 16, 8); sg.fill(); sg.fillStyle = '#b8bfcc'; sg.fillRect(82, 13, 120, 4);
    sg.fillStyle = 'rgba(255,255,255,.85)'; rr(sg, 22, 46, 220, 26, 6); sg.fill(); sg.fillStyle = 'rgba(255,255,255,.55)'; for (let q = 0; q < 4; q++) sg.fillRect(22, 90 + q * 22, 150 + (q * 41) % 110, 9);
    sg.fillStyle = 'rgba(255,255,255,.7)'; rr(sg, 262, 46, 100, 160, 8); sg.fill();
    const st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace; st.anisotropy = 8; const sm = new THREE.Mesh(new THREE.PlaneGeometry(1.52, .95), new THREE.MeshBasicMaterial({ map: st, toneMapped: false })); sm.position.set(0, .575, .028); lid.add(sm);
    h = y0 + 1.15; r = .95;
  } else if (k === 'phone') {
    add(rbox(.72, .09, 1.34, .08), std(0x24272d, { roughness: .28, metalness: .5 }), y0 + .045);
    const sc = document.createElement('canvas'); sc.width = 140; sc.height = 260; const sg = sc.getContext('2d'); const gr = sg.createLinearGradient(0, 0, 0, 260); gr.addColorStop(0, '#9fd1c4'); gr.addColorStop(1, '#6a9fe8'); sg.fillStyle = gr; sg.fillRect(0, 0, 140, 260);
    sg.fillStyle = '#111317'; rr(sg, 50, 8, 40, 11, 6); sg.fill();
    sg.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { rr(sg, 18 + j * 38, 40 + i * 44, 28, 28, 7); sg.fill(); }
    const st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace; const sm = new THREE.Mesh(new THREE.PlaneGeometry(.62, 1.22), new THREE.MeshBasicMaterial({ map: st, toneMapped: false })); sm.rotation.x = -Math.PI / 2; sm.position.y = y0 + .092; g.add(sm);
    h = y0 + .4; r = .7;
  } else if (k === 'users') {
    const cols = [0x7aa7ef, 0xf0a35e, 0x8ccf9a, 0xe58f9a, 0xb39ce8, 0xf3c95c, 0x6fc5c9];
    const N = n.n || 9; const per = Math.ceil(Math.sqrt(N * 1.4));
    for (let i = 0; i < N; i++) { const row = Math.floor(i / per), col = i % per; const x = (col - (per - 1) / 2) * .4 + (row % 2) * .12, z = (row - (Math.ceil(N / per) - 1) / 2) * .42;
      const cm = std(cols[i % cols.length], { roughness: .6 }); const b = new THREE.Mesh(new THREE.CapsuleGeometry(.11, .26, 4, 10), cm); b.position.set(x, y0 + .25, z); b.castShadow = true; g.add(b); mats.push(cm);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(.1, 14, 10), std(0xf6e3cf)); hd.position.set(x, y0 + .55, z); hd.castShadow = true; g.add(hd); }
    h = y0 + .7; r = 1.2;
  } else if (k === 'chip') {
    add(new THREE.BoxGeometry(1.7, .12, 1.7), std(0x2d6b47, { roughness: .6 }), y0 + .06);
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const p1 = new THREE.Mesh(new THREE.BoxGeometry(.06, .04, .22), std(0xcfa64a, { metalness: .8, roughness: .3 })); p1.position.set(-.64 + i * .16, y0 + .1, s * .92); g.add(p1); const p2 = p1.clone(); p2.rotation.y = Math.PI / 2; p2.position.set(s * .92, y0 + .1, -.64 + i * .16); g.add(p2); }
    const hs = new THREE.BoxGeometry(1.2, .18, 1.2); add(hs, std(0xc7ccd3, { metalness: .75, roughness: .32 }), y0 + .21);
    topFace(new THREE.PlaneGeometry(1.18, 1.18), y0 + .302); h = y0 + .3; r = .95;
  } else if (k === 'stick') {
    const pcb = new THREE.BoxGeometry(2, .7, .09); add(pcb, std(0x2d6b47, { roughness: .6 }), y0 + .4);
    for (let i = 0; i < 6; i++) { const ch = new THREE.Mesh(new THREE.BoxGeometry(.24, .3, .05), std(0x1f2226, { roughness: .4 })); ch.position.set(-.75 + i * .3, y0 + .45, .07); ch.castShadow = true; g.add(ch); }
    const gold = new THREE.Mesh(new THREE.BoxGeometry(1.9, .07, .1), std(0xcfa64a, { metalness: .8, roughness: .3 })); gold.position.y = y0 + .08; g.add(gold);
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(.9, .22), new THREE.MeshStandardMaterial({ map: faceTex(Object.assign({}, n, { ic: 'ram' }), c) })); lab.position.set(.35, y0 + .68, .05); lab.visible = false; g.add(lab);
    h = y0 + .78; r = 1.05;
  } else if (k === 'disk') {
    add(rbox(1.6, .18, 1.05, .05), std(0x30343b, { roughness: .35, metalness: .45 }), y0 + .09);
    for (const sx of [-.72, .72]) for (const sz of [-.45, .45]) { const sw = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .01, 10), std(0xaab0b8, { metalness: .8, roughness: .3 })); sw.position.set(sx, y0 + .182, sz); g.add(sw); }
    topFace(new THREE.PlaneGeometry(1.5, .95), y0 + .165); h = y0 + .17; r = .9;
  } else if (k === 'wall') {
    const bc = [0xc8574a, 0xb94c41, 0xd06a57];
    for (let row = 0; row < 4; row++) for (let i = 0; i < 4; i++) { const w = .44, x = -.75 + i * .47 + (row % 2 ? .23 : 0); if (x > .8) continue;
      const m = std(bc[(row + i) % 3], { roughness: .85 }); const b = new THREE.Mesh(new THREE.BoxGeometry(w, .22, .38), m); b.position.set(x, y0 + .12 + row * .24, 0); b.castShadow = b.receiveShadow = true; g.add(b); mats.push(m); }
    h = y0 + 1.05; r = 1;
  } else if (k === 'lock') {
    add(rbox(1, .8, .45, .1), std(0xd8a92c, { metalness: .7, roughness: .28 }), y0 + .45);
    const sh = new THREE.Mesh(new THREE.TorusGeometry(.32, .08, 12, 28, Math.PI), std(0xb8bec6, { metalness: .85, roughness: .25 })); sh.position.y = y0 + .85; sh.castShadow = true; g.add(sh); mats.push(sh.material);
    const kh = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .02, 16), std(0x3a2d10)); kh.rotation.x = Math.PI / 2; kh.position.set(0, y0 + .45, .23); g.add(kh);
    h = y0 + 1.2; r = .8;
  } else if (k === 'cloud') {
    const m = std(mix(c, '#ffffff', .45), { roughness: .7 });
    for (const [x, y, z, s] of [[0, .55, 0, .55], [-.55, .4, .1, .4], [.55, .42, -.05, .42], [.2, .75, -.2, .38], [-.2, .35, -.35, .35]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(s, 24, 16), m); b.position.set(x, y0 + y, z); b.castShadow = true; g.add(b); }
    mats.push(m); h = y0 + 1.15; r = 1.05;
  } else if (k === 'bar') {
    const L = (n.len || 6) * SPREAD; const geo = new THREE.BoxGeometry(L, .14, .5); add(geo, std(c, { roughness: .5 }), y0 + .07);
    for (let i = 0; i < Math.floor(L * 2.5); i++) { const ln = new THREE.Mesh(new THREE.BoxGeometry(.05, .02, .44), std(0xcfa64a, { metalness: .7, roughness: .3 })); ln.position.set(-L / 2 + .2 + i * .4, y0 + .15, 0); g.add(ln); }
    h = y0 + .16; r = .5; if (n.rot) g.rotation.y = n.rot;
  } else if (k === 'mem') {
    // a column of memory cells (a stack, a table, a buffer, a log): each step can rewrite them (ST m=...), and a changed cell drops in
    const rows = n.rows || 6, W = (n.cw || 2.6) * 1.25, D = .95, H = .62, gap = .08; const slabs = [];
    for (let i = 0; i < rows; i++) {
      const geo = new THREE.BoxGeometry(W, H, D); const side = std(mix(c, '#ffffff', .35), { roughness: .5, transparent: true, opacity: 1 });
      const face = new THREE.MeshStandardMaterial({ roughness: .55, transparent: true, opacity: 1 }); const topm = std(mix(c, '#ffffff', .55), { roughness: .5, transparent: true, opacity: 1 });
      const m = new THREE.Mesh(geo, [side, side, topm, side, face, side]); const y = y0 + H / 2 + (rows - 1 - i) * (H + gap);
      m.position.y = y; m.castShadow = m.receiveShadow = true; m.userData.cell = i; m.userData.y = y; m.userData.anim = 0; g.add(m);
      const ed = edges(geo, 0xffffff, .7); m.add(ed); slabs.push({ m, side, face, topm, ed, spec: undefined });
    }
    g.userData.slabs = slabs; h = y0 + rows * (H + gap); r = W / 2 + .1;
  } else if (k === 'doc') {
    add(rbox(1.05, .05, 1.35, .02), std(0xffffff, { roughness: .8 }), y0 + .03);
    topFace(new THREE.PlaneGeometry(1.0, 1.3), y0 + .056); h = y0 + .06; r = .8;
  }
  const [x, z] = n.at || [0, 0]; g.position.set(x * SPREAD, 0, z * SPREAD); g.userData.key = key; SC.add(g);
  const nd = { g, n, mats, top, h, r, pf, base: mats.map(m => m.color ? m.color.clone() : null), vis: 0, tv: 0, hi: 0, fail: 0, pulse: 0, slabs: g.userData.slabs };
  if (k === 'mem') faceCam(nd);
  g.traverse(o => { if (o.isMesh) o.userData.key = key; });
  NODES[key] = nd; return nd;
}
// ---------- memory cells ----------
const CELLC = { ok: '#bfe5cb', bad: '#f4b4a8', warn: '#f7dc95', new: '#c9dbfa', key: '#e3d3fb', dim: '#e4e2dc' };
const cellSpec = v => v == null ? null : (typeof v === 'string' || v.uz != null ? { t: v } : v);
function cellTex(sp, base) {
  const cv = document.createElement('canvas'); cv.width = 640; cv.height = 122; const g = cv.getContext('2d');
  const bg = sp ? (CELLC[sp.c] || sp.c || '#' + mix(base, '#ffffff', .72).getHexString()) : '#f6f5f0';
  g.fillStyle = bg; g.fillRect(0, 0, 640, 122); g.strokeStyle = "rgba(0,0,0,.12)"; g.lineWidth = 3; g.strokeRect(2, 2, 636, 118);
  if (!sp) { g.setLineDash([14, 10]); g.strokeStyle = 'rgba(0,0,0,.18)'; g.strokeRect(12, 12, 616, 98); }
  else {
    g.textBaseline = 'middle'; const ink = sp.c === 'bad' ? '#8a1d12' : '#1c2230';
    let x0 = 22; if (sp.a) { g.font = '600 32px "JetBrains Mono", monospace'; g.fillStyle = 'rgba(28,34,48,.55)'; g.textAlign = 'left'; g.fillText(tx(sp.a), 18, 62); x0 = 18 + g.measureText(tx(sp.a)).width + 14; }
    const t = tx(sp.t); let fs = 60; g.font = `800 ${fs}px "JetBrains Mono", monospace`; const room = 640 - x0 - 22; const w = g.measureText(t).width;
    if (w > room) { fs = Math.max(26, Math.floor(fs * room / w)); g.font = `800 ${fs}px "JetBrains Mono", monospace`; }
    g.fillStyle = ink; g.textAlign = 'center'; g.fillText(t, x0 + room / 2, 63);
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function setMem(nd, cells, fresh) {
  const base = new THREE.Color(nd.n.c || '#8fb3ec');
  nd.slabs.forEach((s, i) => {
    const sp = cellSpec(cells ? cells[i] : null); const key = JSON.stringify(sp) + LANG;
    if (s.spec === key) return; const had = s.spec !== undefined; s.spec = key; s.cur = sp;
    if (s.face.map) s.face.map.dispose(); s.face.map = cellTex(sp, base); s.face.needsUpdate = true;
    const op = sp ? 1 : .35; [s.side, s.face, s.topm].forEach(m => { m.opacity = op; m.depthWrite = !!sp; });
    s.side.color.copy(sp && (CELLC[sp.c] || (sp.c && sp.c[0] === '#')) ? mix(CELLC[sp.c] || sp.c, '#ffffff', .1) : mix(base, '#ffffff', .35));
    s.ed.material.opacity = sp ? .7 : .25;
    if (had && !fresh && sp) s.m.userData.anim = 1;
  });
}
// a column of cells turns its written face towards the camera's home direction (the phone view looks from another side)
function faceCam(nd) { if (nd.n.k !== 'mem') return; const d = homeDir(); nd.g.rotation.y = Math.atan2(d.x, d.z) + (nd.n.rot || 0); }
function clearNodes() { for (const k in NODES) { const nd = NODES[k]; SC.remove(nd.g); nd.g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); }); delete NODES[k]; } }
function retexture() { for (const k in NODES) { const nd = NODES[k]; if (nd.slabs) { const c = nd.slabs.map(s => s.cur); nd.slabs.forEach(s => s.spec = null); setMem(nd, c, true); } if (nd.top) { nd.top.material.map.dispose(); nd.top.material.map = faceTex(nd.n, new THREE.Color(nd.n.c || '#8fb3ec')); nd.top.material.needsUpdate = true; } } }

// ---------- links and packets ----------
let EDGE_LABELS = false;
const LINKS = [];   // {a, b, type, lab, g, mesh, arrow, p0, p1, len, grp}
const PK = [];      // moving packets
function dashTex() { const c = document.createElement('canvas'); c.width = 64; c.height = 4; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 36, 4); const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; return t; }
const DASH = dashTex();
function linkEnds(a, b, off) {
  const A = NODES[a], B = NODES[b]; const pa = A.g.position.clone(), pb = B.g.position.clone(); const d = pb.clone().sub(pa); const L = d.length(); d.normalize();
  const side = new THREE.Vector3(-d.z, 0, d.x).multiplyScalar(off || 0);
  const p0 = pa.clone().addScaledVector(d, A.r * .8).add(side), p1 = pb.clone().addScaledVector(d, -(B.r * .8 + .12)).add(side); p0.y = p1.y = .2;
  return [p0, p1, Math.max(.1, L - A.r * 1.6 - .12)];
}
function addLink(e, i, all) {
  const [a, b, type, lab, grp] = e; if (!NODES[a] || !NODES[b]) return;
  // two links between the same two parts (a request and its reply) run side by side, not on top of each other
  const twin = all.some((f, j) => j !== i && ((f[0] === b && f[1] === a)));
  const [p0, p1, len] = linkEnds(a, b, twin ? .18 : 0);
  const d = p1.clone().sub(p0); const L = d.length(); const ang = Math.atan2(d.x, d.z);
  const dashed = type === 'hs';
  const mat = new THREE.MeshBasicMaterial({ color: lineCol(dashed), transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
  if (dashed) { const t = DASH.clone(); t.needsUpdate = true; t.repeat.set(L / .28, 1); mat.map = t; mat.alphaMap = t; }
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(.075, L), mat); strip.rotation.order = 'YXZ'; strip.rotation.set(-Math.PI / 2, ang, 0);   // flat on the floor, along the link
  strip.position.copy(p0).add(p1).multiplyScalar(.5); SC.add(strip);
  const arr = new THREE.Mesh(new THREE.ConeGeometry(.13, .32, 3), new THREE.MeshBasicMaterial({ color: lineCol(dashed), transparent: true, opacity: 0, toneMapped: false }));
  arr.rotation.order = 'YXZ'; arr.rotation.set(Math.PI / 2, ang, 0); arr.position.copy(p1); SC.add(arr);
  // the colour that fills the line behind the packet, from where it left to where it is
  const fill = new THREE.Mesh(FILLG, new THREE.MeshBasicMaterial({ color: COL[type || 'req'], transparent: true, opacity: 0, toneMapped: false, depthWrite: false }));
  fill.rotation.order = 'YXZ'; fill.rotation.set(-Math.PI / 2, ang + Math.PI, 0); fill.position.copy(p0); fill.position.y = .205; fill.scale.set(1, .001, 1); SC.add(fill);
  // the ripple where the packet arrives
  const rip = new THREE.Mesh(RIPG, new THREE.MeshBasicMaterial({ color: COL[type || 'req'], transparent: true, opacity: 0, toneMapped: false, depthWrite: false, side: THREE.DoubleSide }));
  rip.rotation.x = -Math.PI / 2; rip.position.copy(NODES[b].g.position); rip.position.y = .19; SC.add(rip);
  LINKS.push({ a, b, type: type || 'req', lab, grp: grp == null ? i : grp, strip, arr, fill, rip, p0, p1, len: L, op: 0, rB: NODES[b].r });
}
function clearLinks() { LINKS.forEach(l => { SC.remove(l.strip); SC.remove(l.arr); SC.remove(l.fill); SC.remove(l.rip); l.strip.geometry.dispose(); l.strip.material.dispose(); l.arr.geometry.dispose(); l.arr.material.dispose(); l.fill.material.dispose(); l.rip.material.dispose(); }); LINKS.length = 0; PK.forEach(p => { SC.remove(p.m); p.m.userData.trail.forEach(t => SC.remove(t)); }); PK.length = 0; }
const lineCol = dashed => THEME.dark ? (dashed ? 0x7d8794 : 0xd3d9e2) : (dashed ? 0x7c818a : 0x1d1f22);
const FILLG = new THREE.PlaneGeometry(.11, 1).translate(0, .5, 0), RIPG = new THREE.RingGeometry(.9, 1, 48);
const PKG = new THREE.SphereGeometry(.13, 18, 12);
const HALO = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
// a packet: a bright core, a soft halo in its colour and a short fading trail behind it
function pkMesh(type) { const c = COL[type] || COL.req; const m = new THREE.Group();
  const core = new THREE.Mesh(PKG, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).lerp(new THREE.Color(0xffffff), .35), toneMapped: false })); m.add(core);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: HALO, color: c, transparent: true, opacity: .9, depthWrite: false, toneMapped: false })); halo.scale.setScalar(.85); m.add(halo);
  m.userData.trail = [...Array(6)].map((_, k) => { const t = new THREE.Sprite(new THREE.SpriteMaterial({ map: HALO, color: c, transparent: true, opacity: .55 * (1 - k / 6), depthWrite: false, toneMapped: false })); t.scale.setScalar(.36 * (1 - k / 9)); SC.add(t); return t; });
  SC.add(m); return m; }

// the packets of a step play group by group (links with the same group move together), then wait and start again
const PLAY = { t: 0, groups: [], dur: [], total: 0 };
function planPlay() {
  const gs = [...new Set(LINKS.map(l => l.grp))].sort((x, y) => x - y);
  PLAY.groups = gs.map(g => LINKS.filter(l => l.grp === g));
  PLAY.dur = PLAY.groups.map(ls => Math.max(.7, Math.min(2.2, Math.max(...ls.map(l => l.len)) * .22)));
  PLAY.total = PLAY.dur.reduce((a, b) => a + b, 0) + (PLAY.groups.length ? 1.2 : 0); PLAY.t = 0;
  PK.forEach(p => { SC.remove(p.m); p.m.userData.trail.forEach(t => SC.remove(t)); }); PK.length = 0;
  LINKS.forEach(l => { const n = l.type === 'atk' ? 3 : 1; l.pk = []; for (let i = 0; i < n; i++) { const m = pkMesh(l.type); m.visible = false; l.pk.push(m); PK.push({ m }); } });
}
function tickPlay(dt) {
  if (!PLAY.groups.length) return;
  if (!S.paused) PLAY.t = (PLAY.t + dt) % PLAY.total;
  let t = PLAY.t;
  PLAY.groups.forEach((ls, gi) => {
    const d = PLAY.dur[gi]; const f = t / d; t -= d;
    ls.forEach(l => {
      l.live = f >= 0 && f <= 1;
      const ease = x => x * x * (3 - 2 * x);   // starts gently, glides, settles
      l.pk.forEach((m, i) => { const ff = f - i * .16; m.visible = ff >= 0 && ff <= 1; const tr = m.userData.trail;
        if (m.visible) { const e = ease(ff); m.position.lerpVectors(l.p0, l.p1, e); m.position.y = .3; const k = Math.sin(ff * Math.PI); m.scale.setScalar(.7 + .3 * Math.min(1, k * 3));
          tr.forEach((t, q) => { const eq = ease(Math.max(0, ff - (q + 1) * .022)); t.visible = ff - (q + 1) * .022 > 0; t.position.lerpVectors(l.p0, l.p1, eq); t.position.y = .3; }); }
        else tr.forEach(t => t.visible = false); });
      // the line fills with the packet's colour as it goes, stays lit for a moment, then fades before the next round
      const fe = ease(Math.max(0, Math.min(1, f))); l.fill.scale.y = Math.max(.001, fe * l.p0.distanceTo(l.p1));
      l.fillOp = f < 0 ? 0 : f <= 1 ? .95 : Math.max(0, .95 - (f - 1) * .9);
      // the arrival: a ring spreads out round the part and fades
      const ra = f - 1; if (ra >= 0 && ra < .6) { const q = ra / .6; l.rip.scale.setScalar(l.rB * (1.05 + q * .9)); l.rip.material.opacity = (1 - q) * .7; } else l.rip.material.opacity = 0;
      if (f > 1) l.done = true; else if (f < 0) l.done = false;
    });
  });
}

// ---------- the step's scene ----------
// the parts on the floor at step i of lesson L: a part comes onto the floor only on the step that first lights it, links to it or
// writes in it (owner 2026-12-29, MAT-19: "dont create this web servers if not next step is pressed"); a part that no step ever
// uses comes with its first step on the floor
const usedBy = (x, set) => { (x.hi || []).forEach(k => set.add(k)); (x.e || []).forEach(e => { set.add(e[0]); set.add(e[1]); }); Object.keys(x.m || {}).forEach(k => set.add(k)); (x.fail || []).forEach(k => set.add(k)); return set; };
function shownAt(L, i) {
  const st = L.steps[i], show = new Set(st.show || Object.keys(L.nodes)), used = new Set(), ever = new Set();
  L.steps.slice(0, i + 1).forEach(x => usedBy(x, used)); L.steps.forEach(x => usedBy(x, ever));
  for (const k of [...show]) if (ever.has(k) && !used.has(k)) show.delete(k);
  return show;
}
// the parts' numbers follow the order they come onto the floor (owner 2026-12-29, MAT-22: "why 01, 02, then 05?")
function partOrder(L) {
  const out = []; L.steps.forEach((_, i) => shownAt(L, i).forEach(k => { if (!out.includes(k)) out.push(k); }));
  Object.keys(L.nodes).forEach(k => { if (!out.includes(k)) out.push(k); }); return out;
}
function stepScene(st) {
  const L = S.L; const show = shownAt(L, S.k); const hi = new Set(st.hi || []); const fail = new Set(st.fail || []);
  for (const k in NODES) { const nd = NODES[k]; nd.tv = show.has(k) ? 1 : 0; nd.hi = hi.has(k) ? 1 : 0; nd.fail = fail.has(k) ? 1 : 0;
    if (nd.slabs) setMem(nd, (st.m && st.m[k]) || nd.n.cells || [], !nd.vis); }
  clearLinks(); (st.e || []).forEach((e, i, a) => addLink(e, i, a)); planPlay();
  legend(st); chooseView(false);
}
function legend(st) {
  const used = [...new Set((st.e || []).map(e => e[2] || 'req'))];
  $('legend').innerHTML = used.map(t => `<span><i style="background:${CSSC[t]}"></i>${esc(u3(UI.legend[t]))}</span>`).join('')
    + (st.hi && st.hi.length ? `<span><i class="ring" style="border-color:var(--acc)"></i>${esc(u('press'))}</span>` : `<span style="opacity:.75">ⓘ ${esc(u('press'))}</span>`);
  const nt = st.note; const ne = $('note');
  if (nt) { ne.style.display = 'block'; ne.innerHTML = `<b>${esc(tx(nt.t))}</b>${fmt(nt.x).replace(/\n/g, '<br>')}`; } else ne.style.display = 'none';
}

// ---------- camera: fit what the step shows ----------
// a crowded view turns by itself (owner, 2026-12-29, Jira MAT-17: "it starts becoming messy … change camera view, so the class
// will be visible from above"): each step is measured from a few camera angles, from the usual three-quarter view up towards a
// view from above, and the camera moves to the clearest. Crowded means: a label that found no free place, a label lying on an
// arrow, arrows crossing, parts covering each other, a name that needed a leader line. Turning away from the usual view costs a
// little, so a clear step keeps it. Parts with readable side text (the memory tables) keep the view lower.
const dirOf = (az, el) => new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
function segHitsRect(a, b, r) {   // does the screen segment a-b pass through the rectangle r?
  if (Math.max(a.x, b.x) < r.x || Math.min(a.x, b.x) > r.x + r.w || Math.max(a.y, b.y) < r.y || Math.min(a.y, b.y) > r.y + r.h) return false;
  const side = (x, y) => Math.sign((b.x - a.x) * (y - a.y) - (b.y - a.y) * (x - a.x));
  const c = [side(r.x, r.y), side(r.x + r.w, r.y), side(r.x, r.y + r.h), side(r.x + r.w, r.y + r.h)];
  return !(c.every(v => v > 0) || c.every(v => v < 0));
}
function segsCross(a, b, c, d) { const o = (p, q, r) => Math.sign((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x));
  return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; }
function clutter(out) {
  const W = host.clientWidth, H = host.clientHeight; if (!out) return 0;
  const segs = LINKS.map(l => ({ l, a: proj(l.p0), b: proj(l.p1) }));
  let sc = out.hidden * 6 + out.leads * .5, onArrow = 0, cross = 0, cover = 0;
  for (const { r, o } of out.rects) { const rr = { x: r.x + 2, y: r.y + 2, w: r.w - 4, h: r.h - 4 };
    for (const g of segs) { if (o.link === g.l) continue; if (segHitsRect(g.a, g.b, rr)) onArrow++; } }
  for (let i = 0; i < segs.length; i++) for (let j = i + 1; j < segs.length; j++) { const A = segs[i], B = segs[j];
    if (A.l.a === B.l.a || A.l.a === B.l.b || A.l.b === B.l.a || A.l.b === B.l.b) continue; if (segsCross(A.a, A.b, B.a, B.b)) cross++; }
  const ks = Object.keys(NODES).filter(k => NODES[k].tv), px = W / (CAM.right - CAM.left) * CAM.zoom;
  for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const a = NODES[ks[i]], b = NODES[ks[j]];
    const pa = proj(new THREE.Vector3(a.g.position.x, a.h * .5, a.g.position.z)), pb = proj(new THREE.Vector3(b.g.position.x, b.h * .5, b.g.position.z));
    if (Math.hypot(pa.x - pb.x, pa.y - pb.y) < (a.r + b.r) * px * .8) cover++; }
  return sc + onArrow * 2 + cross * 1.5 + cover * 4;
}
let VIEW = { score: 0, base: 0, el: 0, auto: false };
function chooseView(now) {
  const W = host.clientWidth, H = host.clientHeight; if (!W || !H || !LABS.length) return fitView(now);
  const az0 = W / H < .85 ? AZP : AZ, hasMem = Object.keys(NODES).some(k => NODES[k].tv && NODES[k].n.k === 'mem');
  const els = hasMem ? [EL, .78, .92] : [EL, .85, 1.05, 1.32];
  const cands = []; els.forEach((el, i) => [0, .3, -.3].forEach((da, j) => cands.push({ el, az: az0 + da, pen: i * .9 + (j ? .6 : 0) })));
  const keep = { p: CAM.position.clone(), t: CT.target.clone(), z: CAM.zoom, anim: FIT.anim, td: FIT.td };
  const ops = [], pose = []; for (const k in NODES) { const nd = NODES[k]; ops.push([nd, nd.op]); nd.op = nd.tv;
    pose.push([nd, nd.g.position.y, nd.g.scale.x]); nd.g.position.y = nd.hi && !nd.fail ? .04 : 0; nd.g.scale.setScalar(1); } LINKS.forEach(l => ops.push([l, l.op]) && (l.op = 1));
  LABS.forEach(o => { o.cw = o.e.offsetWidth; o.ch = o.e.offsetHeight; }); let best = null, base = 0;
  cands.sort((x, y) => x.pen - y.pen);
  for (const c of cands) { if (best && c.pen >= best.tot) continue;   // it cannot beat the best so far
    const d = dirOf(c.az, c.el); fitView(true, d); const sc = clutter(placeLabels());
    if (c === cands[0]) base = sc; const tot = sc + c.pen; if (!best || tot < best.tot - 1e-6) best = { tot, sc, c, d };
    if (c === cands[0] && sc === 0) break; }
  ops.forEach(([o, v]) => { o.op = v; }); pose.forEach(([nd, y, sc]) => { nd.g.position.y = y; nd.g.scale.setScalar(sc); }); LABS.forEach(o => { o.cw = o.ch = 0; });
  CAM.position.copy(keep.p); CT.target.copy(keep.t); CAM.zoom = keep.z; CAM.updateProjectionMatrix(); CAM.lookAt(CT.target); CAM.updateMatrixWorld(); FIT.anim = keep.anim; FIT.td = keep.td;
  VIEW = { score: best.sc, base, el: best.c.el, auto: best.c !== cands[0] };
  fitView(now, best.d); placeLabels(); poke();
}
const FIT = { c: new THREE.Vector3(), z: 1, tc: new THREE.Vector3(), tz: 1, anim: 0, size: 10 };
function visBox() {
  const b = new THREE.Box3(); let any = false;
  for (const k in NODES) { const nd = NODES[k]; if (!nd.tv) continue; any = true; const p = nd.g.position; b.expandByPoint(new THREE.Vector3(p.x - nd.r - .4, 0, p.z - nd.r - .4)); b.expandByPoint(new THREE.Vector3(p.x + nd.r + .4, nd.h + .8, p.z + nd.r + .4)); }
  if (!any) b.set(new THREE.Vector3(-4, 0, -4), new THREE.Vector3(4, 1, 4)); return b;
}
// parts stand this much further apart than their floor coordinates (more room between them and their labels)
const SPREAD = 1.3;
function fitView(now, want) {
  // each shown part's footprint and top, projected on the camera's right and up: the screen box of what is really there
  const dir = want ? want.clone() : now ? homeDir() : camDir(); FIT.td = want ? want.clone() : null; const d0 = dir.lengthSq() > .5 ? dir : homeDir(); const right = new THREE.Vector3(0, 1, 0).cross(d0).normalize(), up = d0.clone().cross(right).normalize();
  const pts = []; for (const k in NODES) { const nd = NODES[k]; if (!nd.tv) continue; const p = nd.g.position, r = nd.r + .35;
    for (const [dx, dz] of [[-r, -r], [r, -r], [-r, r], [r, r]]) { pts.push(new THREE.Vector3(p.x + dx, 0, p.z + dz)); pts.push(new THREE.Vector3(p.x + dx, nd.h + .6, p.z + dz)); } }
  if (!pts.length) pts.push(new THREE.Vector3(-4, 0, -4), new THREE.Vector3(4, 1, 4));
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of pts) { const a = p.dot(right), bb = p.dot(up); x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, bb); y1 = Math.max(y1, bb); }
  const ca = (x0 + x1) / 2, cb = (y0 + y1) / 2; const w = (x1 - x0) / 2, h = (y1 - y0) / 2;
  // the point on the floor plane y = .4 that projects to the screen centre (ca, cb)
  const c = right.clone().multiplyScalar(ca).add(up.clone().multiplyScalar(cb)); c.addScaledVector(d0, (.4 - c.y) / d0.y);
  const W = host.clientWidth || 800, H = host.clientHeight || 500; const asp = W / H;
  // room for the labels under the parts, the legend and the note box
  const fw = (w + .9) * 1.06, fh = (h + 1.1) * (asp < .85 ? 1.24 : 1.1); const half = Math.max(fh, fw / asp);
  FIT.size = half; FIT.tc.copy(c); FIT.tz = 10 / half;
  if (now) { CT.target.copy(c); CAM.position.copy(c).addScaledVector(d0, 60); CAM.zoom = FIT.tz; CAM.updateProjectionMatrix(); CAM.lookAt(c); CAM.updateMatrixWorld(); FIT.anim = 0; }
  else FIT.anim = 1;
  CT.minZoom = FIT.tz * .55; CT.maxZoom = FIT.tz * 3.2;
}
const camDir = () => CAM.position.clone().sub(CT.target).normalize();
function resize() {
  const W = host.clientWidth, H = host.clientHeight; if (!W || !H) return; R.setSize(W, H);
  for (const k in NODES) faceCam(NODES[k]);
  const asp = W / H; CAM.left = -10 * asp; CAM.right = 10 * asp; CAM.top = 10; CAM.bottom = -10; CAM.updateProjectionMatrix(); fitView(true);
}
new ResizeObserver(() => resize()).observe(host);

// ---------- labels: names under the parts, link labels, badges; none overlaps another or a control ----------
const LAB = $('labs');
function labels() {
  const st = S.L.steps[S.k]; LAB.innerHTML = ''; const out = [];
  for (const k in NODES) { const nd = NODES[k]; if (!nd.tv) continue;
    out.push({ k, kind: 'nm', html: `<em>${String(nd.no).padStart(2, '0')}</em>${esc(tx(nd.n.t))}`, cls: 'nm' + (nd.hi ? ' hi' : ''), at: () => nd.g.position.clone().setY(0), pri: 0, dy: 1 });
    const bd = st.b && st.b[k]; if (bd) { const [t, f, c] = Array.isArray(bd) ? bd : [bd];
      out.push({ k: k + ':b', kind: 'bg', html: (f != null ? `<i><em style="width:${Math.round(Math.max(0, Math.min(1, f)) * 100)}%"></em></i>` : '') + `<span>${fmt(t)}</span>`, cls: 'bg' + (c ? ' ' + c : f != null && f > .85 ? ' bad' : f != null && f > .65 ? ' warn' : ''), at: () => nd.g.position.clone().setY(nd.h + .35), pri: 1, dy: -1 }); }
    if (nd.fail) out.push({ k: k + ':x', kind: 'x', html: '✕ ' + esc(u3(['ishlamayapti', 'не работает', 'down'])), cls: 'x', at: () => nd.g.position.clone().setY(nd.h + .35), pri: 1, dy: -1 });
  }
  // the links carry no label on the floor (owner 2026-12-29, MAT-19: the step card says what travels); MQITX.edgeLabels turns them back on
  LINKS.forEach((l, i) => { if (!l.lab || !EDGE_LABELS) return; out.push({ k: 'e' + i, kind: 'ed', html: fmt(l.lab), cls: 'ed', at: () => l.p0.clone().add(l.p1).multiplyScalar(.5), pri: 2, dy: 0, link: l }); });
  out.forEach(o => { const e = document.createElement('div'); e.className = 'lb ' + o.cls; e.innerHTML = o.html; e.style.opacity = 0; LAB.appendChild(e); o.e = e; });
  LABS = out; placeLabels();
}
let LABS = [];
function rectOf(el) { const r = el.getBoundingClientRect(), s = $('stage').getBoundingClientRect(); return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height }; }
const ov = (a, b, m) => a.x < b.x + b.w + m && b.x < a.x + a.w + m && a.y < b.y + b.h + m && b.y < a.y + a.h + m;
function placeLabels() {
  if (!LABS.length) return; const W = host.clientWidth, H = host.clientHeight; const placed = [];
  const taken = ['legend', 'note', 'fig', 'vc', 'azel'].map(id => $(id)).filter(e => e && e.offsetParent && e.style.display !== 'none' && e.innerHTML).map(rectOf);
  // the phone's arrow pad is off limits too
  document.querySelectorAll('#stage .mqnav').forEach(e => { if (e.offsetParent) taken.push(rectOf(e)); });
  // the parts themselves: a label may sit beside a part, never over its top face
  const bodies = []; for (const k in NODES) { const nd = NODES[k]; if (!nd.tv || nd.op < .5) continue; const p = nd.g.position; const a = proj(new THREE.Vector3(p.x, nd.h, p.z)), b = proj(new THREE.Vector3(p.x, .15, p.z)); const rw = nd.r * CAM.zoom * W / (CAM.right - CAM.left) * .9; bodies.push({ x: a.x - rw, y: a.y - rw * .5, w: rw * 2, h: b.y - a.y + rw * .6, k }); }
  const sorted = LABS.slice().sort((a, b) => a.pri - b.pri); const leads = []; const OUT = { rects: [], hidden: 0, leads: 0 };
  const segs = LINKS.filter(l => l.op > .5).map(l => ({ l, a: proj(l.p0), b: proj(l.p1) }));   // the arrows on the screen (MAT-17)
  for (const o of sorted) {
    const p = proj(o.at()); const w = o.cw || o.e.offsetWidth, h = o.ch || o.e.offsetHeight; let best = null;
    const nd = NODES[o.k.split(':')[0]]; const rw = nd ? nd.r * CAM.zoom * W / (CAM.right - CAM.left) : 0;
    const topY = nd ? proj(new THREE.Vector3(nd.g.position.x, nd.h, nd.g.position.z)).y - p.y : 0;
    const cands = o.kind === 'nm' ? [[0, rw * .55 + 8], [0, topY - rw * .5 - h - 6], [0, rw * .55 + 30], [rw + 10 + w / 2, 0], [-(rw + 10 + w / 2), 0], [0, rw * .55 + 54]]
      : o.kind === 'ed' ? (() => { const a = proj(o.link.p0), b = proj(o.link.p1); const along = t => [(a.x - b.x) * (.5 - t), (a.y - b.y) * (.5 - t)];
          const c = [[0, -14], [0, 14]]; for (const t of [.32, .68, .22, .78]) { const [x, y] = along(t); c.push([x, y - 14], [x, y + 14]); }
          return c.concat([[0, -36], [0, 36], [w / 2 + 10, 0], [-w / 2 - 10, 0]]); })()
      : [[0, -10], [0, -32], [rw + w / 2, -10], [-(rw + w / 2), -10]];
    if (o.kind === 'nm') cands.push([rw * .8 + w / 2, -rw * .5], [-(rw * .8 + w / 2), -rw * .5], [0, rw * .55 + 78]);
    // first a spot clear of every other part; failing that, one that may cover another part's edge, but never another label
    let bi = -1;
    for (const pass of (o.kind === 'nm' ? [0, 1, 2] : [0, 1])) { for (let ci = 0; ci < cands.length; ci++) { const [dx, dy] = cands[ci];
      const r = { x: p.x + dx - w / 2, y: p.y + dy - (o.kind === 'nm' ? 0 : h / 2), w, h };
      if (o.kind !== 'nm' && o.kind !== 'ed') r.y = p.y + dy - h;
      // last pass for a name: slide it back inside the stage rather than hide it
      if (pass === 2) { r.x = Math.max(4, Math.min(W - w - 4, r.x)); r.y = Math.max(4, Math.min(H - h - 4, r.y)); }
      if (r.x < 4 || r.y < 4 || r.x + w > W - 4 || r.y + h > H - 4) continue;
      if (placed.some(q => ov(q, r, 4)) || taken.some(q => ov(q, r, 4))) continue;
      if (!pass && bodies.some(q => q.k !== (nd && o.k.split(':')[0]) && ov(q, r, 0))) continue;
      if (!pass && segs.some(g => g.l !== o.link && segHitsRect(g.a, g.b, { x: r.x + 2, y: r.y + 2, w: r.w - 4, h: r.h - 4 }))) continue;
      best = r; bi = ci; break; } if (best) break; }
    const vis = nd ? nd.op > .5 : (o.link ? o.link.op > .5 : true);
    if (!best || !vis) { o.e.style.transition = 'none'; o.e.style.opacity = 0; if (vis) OUT.hidden++; continue; }   // gone at once: a label fading out where another is placed would cover it
    placed.push(best); OUT.rects.push({ r: best, o }); o.e.style.transition = ''; o.e.style.opacity = 1; o.e.style.transform = `translate(${Math.round(best.x)}px,${Math.round(best.y)}px)`;
    // a name that had to move away from right under its part gets a thin leader line to it, so it is never read as another part's
    if (o.kind === 'nm' && bi > 1) { const ax = p.x, ay = p.y + rw * .3; const lx = Math.max(best.x, Math.min(ax, best.x + w)), ly = Math.max(best.y, Math.min(ay, best.y + h)); leads.push(`M${ax.toFixed(1)} ${ay.toFixed(1)}L${lx.toFixed(1)} ${ly.toFixed(1)}`); OUT.leads++; }
  }
  let sv = $('lead'); if (!sv) { sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.id = 'lead'; sv.innerHTML = '<path/>'; LAB.prepend(sv); }
  sv.setAttribute('viewBox', `0 0 ${W} ${H}`); sv.firstChild.setAttribute('d', leads.join(''));
  return OUT;
}
const _v = new THREE.Vector3();
function proj(p) { _v.copy(p).project(CAM); return { x: (_v.x + 1) / 2 * host.clientWidth, y: (1 - _v.y) / 2 * host.clientHeight }; }

// ---------- hover and click: what each part is, what it does, why it matters ----------
const RC = new THREE.Raycaster(), MP = new THREE.Vector2(); let tipT = 0, tipKey = null, pinned = null, hitCell = null;
function pick(ev) {
  const r = R.domElement.getBoundingClientRect(); MP.set((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1); RC.setFromCamera(MP, CAM);
  const ms = []; for (const k in NODES) if (NODES[k].tv && NODES[k].op > .5) NODES[k].g.traverse(o => { if (o.isMesh) ms.push(o); });
  const h = RC.intersectObjects(ms, false)[0]; hitCell = h && h.object.userData.cell != null ? h.object.userData.cell : null; return h ? h.object.userData.key : null;
}
function showTip(k, ev) {
  const tp = $('tip'); if (!k) { tp.classList.remove('on'); tipKey = null; R.domElement.style.cursor = ''; return; }
  const n = NODES[k].n; R.domElement.style.cursor = 'pointer';
  const cs = hitCell != null && NODES[k].slabs ? NODES[k].slabs[hitCell].cur : null; const tk = k + (cs ? ':' + hitCell + ':' + S.k : '');
  if (tipKey !== tk) { tp.innerHTML = cs ? `<b>${esc(tx(cs.t))}</b>${cs.i ? fmt(cs.i) : ''}<small>${esc(tx(n.t))}</small>`
    : `<b>${esc(tx(n.t))}</b>${fmt(n.i)}${n.w ? `<small>${esc(u('why'))}: ${fmt(n.w)}</small>` : ''}`; tipKey = tk; }
  const s = $('stage').getBoundingClientRect(); let x = ev.clientX - s.left + 16, y = ev.clientY - s.top + 14;
  const w = tp.offsetWidth, h = tp.offsetHeight; if (x + w > s.width - 8) x = ev.clientX - s.left - w - 16; if (y + h > s.height - 8) y = Math.max(8, s.height - h - 8);
  tp.style.left = x + 'px'; tp.style.top = y + 'px'; tp.classList.add('on'); tipT = performance.now();
}
R.domElement.addEventListener('pointermove', ev => { if (ev.buttons) return; const k = pick(ev); if (k || !pinned) showTip(k, ev); hoverK = k; });
R.domElement.addEventListener('pointerleave', () => { if (!pinned) showTip(null); hoverK = null; });
let down = null, hoverK = null;
R.domElement.addEventListener('pointerdown', ev => { down = { x: ev.clientX, y: ev.clientY }; });
R.domElement.addEventListener('pointerup', ev => { if (!down || Math.hypot(ev.clientX - down.x, ev.clientY - down.y) > 6) return; const k = pick(ev); pinned = k; showTip(k, ev); if (k) NODES[k].pulse = 1; });

// ---------- the datasheet frame: figure caption, camera readout (azimuth, elevation, zoom), the view pad ----------
let hudT = 0;
function hud() {
  const now = performance.now(); if (now - hudT < 120) return; hudT = now; const e = $('azel'); if (!e) return;
  const d = camDir(); const az = Math.round(((Math.atan2(d.x, d.z) * 180 / Math.PI) + 360) % 360), el = Math.round(Math.asin(Math.max(-1, Math.min(1, d.y))) * 180 / Math.PI);
  e.textContent = `AZ ${az}°   EL ${el}°   ZOOM ${(CAM.zoom / (FIT.tz || 1)).toFixed(1)}x`;
}
function figCap() {
  const L = S.L, st = L.steps[S.k];
  $('fig').innerHTML = `<small>FIG. ${String(L.mi + 1).padStart(2, '0')}.${String(L.li + 1).padStart(2, '0')} · ${esc(u('step')).toUpperCase()} ${S.k + 1}/${L.steps.length}</small><b>${esc(tx(st.short || st.t))}</b>`;
}
const zoomBy = f => { FIT.anim = 0; CAM.zoom = Math.max(CT.minZoom, Math.min(CT.maxZoom, CAM.zoom * f)); CAM.updateProjectionMatrix(); };
$('vIn').onclick = () => zoomBy(1.25); $('vOut').onclick = () => zoomBy(1 / 1.25);
$('vHome').onclick = () => chooseView(false);

// ---------- the render loop ----------
let last = performance.now(), labT = 0, ACT = 0, still = false, camSig = '';
// poke(): something changed (a step, a hover, a click, a resize, the language); the scene animates for 1.5 s, then rests
const poke = () => { ACT = performance.now() + 1500; still = false; };
['pointermove', 'pointerdown', 'pointerup', 'wheel', 'touchstart'].forEach(e => document.addEventListener(e, poke, { passive: true }));
addEventListener('resize', poke); addEventListener('keydown', poke);
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000); last = now;
  const act = now < ACT; let parts = act;   // parts: something in the scene itself moves (shadows to redraw)
  if (FIT.anim > 0) { FIT.anim = Math.max(0, FIT.anim - dt * 2.2); const e = 1 - FIT.anim; const dir = camDir(); if (FIT.td) dir.lerp(FIT.td, .14 + .3 * e).normalize();
    CT.target.lerp(FIT.tc, .14 + .3 * e); CAM.zoom += (FIT.tz - CAM.zoom) * (.14 + .3 * e); CAM.position.copy(CT.target).addScaledVector(dir, 60); CAM.updateProjectionMatrix(); }
  CT.update();
  for (const k in NODES) { const nd = NODES[k]; const tgt = nd.tv; nd.vis += (tgt - nd.vis) * Math.min(1, dt * 7); nd.op = nd.vis;
    const s = .6 + .4 * nd.vis; nd.g.scale.setScalar(s); nd.g.visible = nd.vis > .02; nd.g.position.y = (1 - nd.vis) * -.4;
    if (Math.abs(tgt - nd.vis) > .002 || nd.pulse > 0) parts = true;
    const ring = nd.pf.userData.ring; ring.material.opacity = nd.hi ? (act ? .55 + .45 * Math.sin(now / 260) * .5 + .2 : .75) : 0;
    nd.mats.forEach((m, i) => { if (!m.color || !nd.base[i]) return; const want = nd.fail ? mix(nd.base[i], '#9a9a9a', .75) : nd.base[i]; m.color.lerp(want, Math.min(1, dt * 6)); });
    if (nd.pulse > 0) { nd.pulse = Math.max(0, nd.pulse - dt * 2); nd.g.scale.setScalar(s * (1 + Math.sin(nd.pulse * Math.PI) * .06)); }
    if (nd.hi && !nd.fail) nd.g.position.y += .04;
    if (nd.slabs) nd.slabs.forEach(s => { const u = s.m.userData; if (u.anim <= 0) return; parts = true; u.anim = Math.max(0, u.anim - dt * 1.6); const e = u.anim * u.anim;
      s.m.position.y = u.y + e * .9; s.m.position.x = s.cur && s.cur.c === 'bad' ? Math.sin(u.anim * 40) * .05 * u.anim : 0; s.m.scale.set(1 + Math.sin(u.anim * Math.PI) * .04, 1, 1); });
  }
  LINKS.forEach(l => { l.op += (1 - l.op) * Math.min(1, dt * 5); l.strip.material.opacity = l.op * (l.type === 'hs' ? .8 : .9); l.arr.material.opacity = l.op;
    const lit = l.fillOp > .3; l.arr.material.color.setHex(lit && l.done ? COL[l.type] : lineCol(l.type === 'hs')); l.strip.material.color.setHex(lineCol(l.type === 'hs')); l.fill.material.opacity = l.op * (l.fillOp || 0); });
  tickPlay(dt);
  // the hover card stays while the pointer is on its part and goes when it leaves (owner 2026-12-29, MAT-27); one left by a touch fades after 6 s
  if (tipKey && !pinned && !hoverK && now - tipT > 6000) showTip(null);
  const sig = [CAM.position.x, CAM.position.y, CAM.position.z, CAM.zoom, CT.target.x, CT.target.y, CT.target.z, host.clientWidth, host.clientHeight].map(v => v.toFixed(4)).join();
  const cam = sig !== camSig; camSig = sig;
  const play = PLAY.groups.length > 0 && !S.paused;   // packets travelling along the links
  if (parts) R.shadowMap.needsUpdate = true;
  if (act || parts || cam || FIT.anim > 0 || play) {
    // moving: a plain frame (no ambient occlusion), labels and readout kept up to date at 20 per second
    still = false; draw(false); if (cam) hud();
    labT += dt; if (labT > .05 && (cam || parts || act)) { labT = 0; placeLabels(); }
  } else if (!still) { still = true; R.shadowMap.needsUpdate = true; draw(true); hud(); placeLabels(); }   // at rest: one full frame, then nothing
}

// ---------- the page ----------
function lvBadge(l) { return `<span class="lv lv${l.lvl}" title="${esc(u3(UI.lvI[l.lvl - 1]))}">${esc(u3(UI.lv[l.lvl - 1]))}</span>`; }
function lessonDone(l) { const p = PROG[l.id]; return !!p && p.s >= l.steps.length - 1; }
function renderTree() {
  const t = $('tree');
  t.innerHTML = `<h4>📁 ${esc(u('course'))} <small>${LESSONS.length} ${esc(u('lessons'))}</small></h4>` + IT.mods.map((m, mi) => {
    const dn = m.lessons.filter(lessonDone).length; const open = S.open.has(mi);
    return `<div class="mod${open ? ' open' : ''}"><button data-m="${mi}"><span class="ch">›</span><span class="fd" style="background:${esc(m.c || '#e3a22b')}"></span><span>${String(mi + 1).padStart(2, '0')}. ${esc(tx(m.t))}</span><span class="ct">${dn}/${m.lessons.length}</span></button><ul>`
      + m.lessons.map(l => `<li><button data-l="${esc(l.id)}" class="${S.L === l ? 'on' : ''}"><span class="dt${lessonDone(l) ? ' ok' : ''}">${lessonDone(l) ? '✓' : ''}</span><span class="lt">${esc(tx(l.t))}${lvBadge(l)}</span></button></li>`).join('') + '</ul></div>';
  }).join('') + `<div id="srcBox"><b>${esc(u('src'))}:</b> ${IT.src.map(s => esc(s[0])).join(' · ')}</div>`;
}
$('tree').addEventListener('click', e => {
  const m = e.target.closest('[data-m]'); if (m) { const i = +m.dataset.m; S.open.has(i) ? S.open.delete(i) : S.open.add(i); renderTree(); return; }
  const l = e.target.closest('[data-l]'); if (l) { setLesson(l.dataset.l, 0); document.body.classList.remove('menu'); }
});
$('menuB').onclick = () => document.body.classList.toggle('menu');
function renderTabs() {
  const T = [['learn', '📖'], ['theory', '∑'], ['practice', '✎'], ['plan', '🕒']];
  $('tabs').innerHTML = T.map(([k, ic], i) => `<button data-t="${k}" class="${S.tab === k ? 'on' : ''}"><em>0${i + 1}</em> <span class="w">${esc(u(k))}</span></button>`).join('');
  $('vHome').title = u('home');
}
$('tabs').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; S.tab = b.dataset.t; renderTabs(); renderAll(); };
function renderHead() {
  const L = S.L, m = IT.mods[L.mi];
  $('crumb').textContent = `${String(L.mi + 1).padStart(2, '0')}. ${tx(m.t)}  /  ${u('lesson')} ${L.li + 1} ${u('of')} ${m.lessons.length}`;
  $('ttl').textContent = tx(L.t); $('sub').textContent = tx(L.sub);
  $('badges').innerHTML = `<span class="bd">🕒 80 ${esc(u('min'))}</span><span class="bd lv${L.lvl}" title="${esc(u3(UI.lvI[L.lvl - 1]))}">${esc(u3(UI.lv[L.lvl - 1]))}</span><span class="bd">☰ ${L.steps.length} ${esc(u('steps'))}</span>`;
  $('replay').querySelector('span').textContent = u('replay');
  $('skip').querySelector('span').textContent = u('skip'); $('skip').title = u('skipI');
  $('pause').innerHTML = S.paused ? `▶ <span>${esc(u('play'))}</span>` : `❚❚ <span>${esc(u('pause'))}</span>`;
}
let prevV = {};
function renderChips() {
  const L = S.L; const v = {}; for (let i = 0; i <= S.k; i++) Object.assign(v, L.steps[i].v || {});
  $('chips').innerHTML = (L.chips || []).map(c => { const val = v[c.k] == null ? '—' : (typeof v[c.k] === 'object' ? tx(v[c.k]) : tx(String(v[c.k]))); const fl = prevV[c.k] !== undefined && prevV[c.k] !== val && val !== '—';
    return `<div class="chip${c.tot ? ' tot' : ''}${fl ? ' fl' : ''}"><small>${esc(tx(c.t))}</small><b>${fmtT(String(val))}</b></div>`; }).join('');
  prevV = Object.assign({}, v); setTimeout(() => document.querySelectorAll('.chip.fl').forEach(e => e.classList.remove('fl')), 1200);
}
function renderCard() {
  const L = S.L, st = L.steps[S.k];
  $('card').innerHTML = `<div class="sn"><span>${esc(u('step'))} ${S.k + 1} / ${L.steps.length}</span><span class="tg">${esc(tx(st.tag) || u3(UI.lv[L.lvl - 1]).toUpperCase())}</span></div>
    <h2>${esc(tx(st.t))}</h2><div class="tx">${paras(st.x)}</div>`
    + (st.good ? `<div class="gk"><span class="ic">💡</span><div><b>${esc(u('good'))}</b>${fmt(st.good)}</div></div>` : '')
    + (st.ch && st.ch.length ? `<div class="wc"><b>${esc(u('changed'))}</b><ul>${st.ch.map(c => `<li>${fmt(c)}</li>`).join('')}</ul></div>` : '');
  $('back').textContent = '← ' + u('back'); $('back').disabled = S.k === 0;
  const last = S.k === L.steps.length - 1; const nxt = LESSONS[LESSONS.indexOf(L) + 1];
  $('next').innerHTML = last ? (nxt ? `<span>${esc(u('next'))}: ${esc(tx(nxt.t))}</span><span>→</span>` : `<span>${esc(u('done'))}</span><span>✓</span>`) : `<span>${esc(u('next'))}: ${esc(tx(L.steps[S.k + 1].t))}</span><span>→</span>`;
  $('card').scrollTop = 0;
}
function renderLearn() {
  const L = S.L; const done = lessonDone(L); const p = PROG[L.id] || { s: 0 };
  $('learn').innerHTML = `<b>${esc(u('youLearn'))}</b>` + L.learn.map((x, i) => { const ok = done || (p.s + 1) / L.steps.length > (i + 1) / (L.learn.length + 1); return `<label><i class="${ok ? 'ok' : ''}">${ok ? '✓' : ''}</i><span>${fmt(x)}</span></label>`; }).join('');
}
function renderTimeline() {
  const L = S.L; $('tlH').textContent = u('inLesson'); $('tlN').textContent = `${u('step')} ${S.k + 1} ${u('of')} ${L.steps.length}`;
  const seen = (PROG[L.id] || { s: 0 }).s;
  // the dots sit in the middle of n equal slots with 4px gaps: the line runs from the first dot's centre to the current one's (owner: "why it is not till the end?")
  const n = L.steps.length; $('tl').style.setProperty('--d0', `calc((100% - ${(n - 1) * 4}px) / ${2 * n})`);
  $('tl').innerHTML = `<div class="fill" style="width:calc((100% + 4px) * ${S.k} / ${n})"></div>` + L.steps.map((s, i) => `<button data-s="${i}" class="${i === S.k ? 'on' : i <= seen ? 'dn' : ''}" title="${esc(tx(s.t))}"><i>${i + 1}</i><span>${esc(tx(s.short || s.t))}</span></button>`).join('');
}
$('tl').onclick = e => { const b = e.target.closest('[data-s]'); if (b) setStep(+b.dataset.s); };
$('back').onclick = () => S.k > 0 && setStep(S.k - 1);
$('next').onclick = () => { const L = S.L; if (S.k < L.steps.length - 1) setStep(S.k + 1); else { const n = LESSONS[LESSONS.indexOf(L) + 1]; if (n) setLesson(n.id, 0); } };
$('replay').onclick = () => { PLAY.t = 0; S.paused = false; renderHead(); };
$('pause').onclick = () => { S.paused = !S.paused; poke(); renderHead(); };
// skip (MAT-27): show the end of the step's animation at once; if it is already there, go on to the next step
$('skip').onclick = () => { const end = PLAY.total - (PLAY.groups.length ? 1.2 : 0); if (PLAY.groups.length && PLAY.t < end - .05) { PLAY.t = end - .01; S.paused = true; poke(); renderHead(); } else { S.paused = false; $('next').click(); } };
document.addEventListener('keydown', e => {
  if (S.tab !== 'learn' || e.target.closest('input,textarea')) return;
  if (e.key === 'PageDown' || (e.key === ' ' && !e.target.closest('button'))) { e.preventDefault(); $('next').click(); }
  if (e.key === 'PageUp') { e.preventDefault(); $('back').click(); }
});

// ---------- the reading tabs: theory (formulas and worked examples), practice (quiz and a task), the 80-minute plan ----------
function renderRead() {
  const L = S.L, r = $('read');
  const head = `<div class="wrap"><div id="crumbR" class="lead">${esc($('crumb').textContent)}</div><h2>${esc(tx(L.t))}</h2><p class="lead">${esc(tx(L.sub))}</p>`;
  if (S.tab === 'theory') {
    r.innerHTML = head + `<h3>∑ ${esc(u('fx'))}</h3><p class="lead">${esc(u('fxLead'))}</p>` + (L.fx || []).map(f => `<div class="fx"><b>${esc(tx(f.t))}</b><div class="f">${km(f.f, true)}</div>${paras(f.x)}${f.wh ? `<div class="wh">${f.wh.map(w => `<span>${km(w[0])}</span><span>${fmt(w[1])}</span>`).join('')}</div>` : ''}</div>`).join('')
      + `<h3>✎ ${esc(u('ex'))}</h3>` + (L.ex || []).map((x, i) => `<div class="ex" data-i="${i}"><div class="q"><em>${i + 1}.</em>${fmt(x.q)}</div><button data-sol>${esc(u('show'))}</button><div class="sol">${paras(x.s)}<div class="ans">${esc(u('ans'))}: ${fmt(x.a)}</div></div></div>`).join('') + '</div>';
  } else if (S.tab === 'practice') {
    const best = (PROG[L.id] || {}).q;
    r.innerHTML = head + `<h3>✔ ${esc(u('quiz'))}</h3><div id="score">${esc(u('score'))}: <span id="sc">0</span> / ${L.quiz.length}${best != null ? ` · max ${best}` : ''}</div>`
      + L.quiz.map((q, i) => `<div class="qz" data-i="${i}"><div class="q"><em>${i + 1}.</em>${fmt(q.q)}</div><div class="o">${q.o.map((o, j) => `<button data-o="${j}">${fmt(o)}</button>`).join('')}</div><div class="why">${fmt(q.why)}</div></div>`).join('')
      + (L.task ? `<h3>🛠 ${esc(u('task'))}</h3><div class="task">${paras(L.task)}</div>` : '') + '</div>';
  } else if (S.tab === 'plan') {
    const n = L.steps.length; const P = [
      ['0–5', ["Kirish: darsning savoli va maqsadlari", 'Введение: вопрос урока и цели', "Opening: the lesson's question and goals"], L.learn.map(tx).join(' · ')],
      ['5–40', ["3D namoyish: " + n + " qadam (O'rganish)", '3D-показ: ' + n + ' шагов (Изучение)', '3D walkthrough: ' + n + ' steps (Learn)'], L.steps.map((s, i) => (i + 1) + '. ' + tx(s.t)).join(' · ')],
      ['40–55', ['Formulalar va ularning ma\'nosi (Nazariya)', 'Формулы и их смысл (Теория)', 'Formulas and what they mean (Theory)'], (L.fx || []).map(f => tx(f.t)).join(' · ')],
      ['55–68', ['Ishlangan misollar: doskada birga', 'Разобранные примеры: вместе у доски', 'Worked examples: together at the board'], (L.ex || []).length + ' ' + u3(['ta misol', 'примеров', 'examples'])],
      ['68–76', ['Test (Mashq)', 'Тест (Практика)', 'Quiz (Practice)'], L.quiz.length + ' ' + u3(['ta savol', 'вопросов', 'questions'])],
      ['76–80', ['Xulosa va amaliy topshiriq', 'Итоги и практическое задание', 'Summary and the hands-on task'], tx(L.task || '').split('\n')[0]]];
    r.innerHTML = head + `<h3>🕒 ${esc(u('plan80'))} · ${esc(u3(UI.lv[L.lvl - 1]))}</h3><div class="plan">${P.map(p => `<div>${p[0]} ${esc(u('min'))}</div><div><b>${esc(u3(p[1]))}</b><br><span style="color:var(--mut);font-size:13px">${fmt(p[2])}</span></div>`).join('')}</div>`
      + `<h3>📚 ${esc(u('src'))}</h3><ul class="srcs">${(L.src || []).concat(IT.src).map(s => `<li>${s[1] ? `<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>` : esc(s[0])}</li>`).join('')}</ul><p class="lead">${esc(u('srcNote'))}</p></div>`;
  }
}
$('read').addEventListener('click', e => {
  const sb = e.target.closest('[data-sol]'); if (sb) { const ex = sb.closest('.ex'); ex.classList.toggle('open'); sb.textContent = ex.classList.contains('open') ? u('hide') : u('show'); return; }
  const ob = e.target.closest('[data-o]'); if (ob) { const qz = ob.closest('.qz'); if (qz.classList.contains('done')) return; const q = S.L.quiz[+qz.dataset.i]; const j = +ob.dataset.o;
    qz.classList.add('done'); qz.querySelectorAll('[data-o]').forEach(b => { b.disabled = true; if (+b.dataset.o === q.a) b.classList.add('ok'); }); if (j !== q.a) ob.classList.add('no');
    const sc = document.querySelectorAll('.qz.done').length && [...document.querySelectorAll('.qz.done')].filter(d => d.querySelector('.ok') && !d.querySelector('.no')).length; $('sc').textContent = sc;
    if (document.querySelectorAll('.qz.done').length === S.L.quiz.length) { const p = PROG[S.L.id] = PROG[S.L.id] || { s: 0 }; p.q = Math.max(p.q || 0, sc); save(); } }
});

// ---------- lesson and step ----------
function setLesson(id, k) {
  const L = LESSONS.find(l => l.id === id) || LESSONS[0]; const changed = S.L !== L; S.L = L; S.open.add(L.mi);
  if (changed) { clearLinks(); clearNodes(); const ord = partOrder(L); for (const key in L.nodes) build(key, L.nodes[key]).no = ord.indexOf(key) + 1; prevV = {}; }
  if (window.seenSubMark) seenSubMark(lockId(L));
  setStep(k || 0, changed);
}
function setStep(k, fresh) {
  poke();
  const L = S.L; S.k = Math.max(0, Math.min(L.steps.length - 1, k)); pinned = null; showTip(null);
  const p = PROG[L.id] = PROG[L.id] || { s: 0 }; if (S.k > p.s) { p.s = S.k; save(); }
  try { history.replaceState(null, '', '#' + L.id + '/' + (S.k + 1)); } catch (e) {}
  if (window.MQLAST) MQLAST.set({ s: 'it', t: L.t, c: /security/.test(location.pathname) ? { uz: 'Kiberxavfsizlik', ru: 'Кибербезопасность', en: 'Cybersecurity' } : { uz: 'Tizim arxitekturasi', ru: 'Системная архитектура', en: 'System architecture' }, p: (S.k + 1) / L.steps.length });
  renderAll(fresh);
}
function renderAll(fresh) {
  const L = S.L; document.body.classList.toggle('rd', S.tab !== 'learn'); renderTabs(); renderTree(); renderHead(); poke();
  if (IT.short && $('brandS')) $('brandS').textContent = tx(IT.short);   // the course's name under the logo, in the reader's language (MAT-16)
  const lk = window.lockCardHtml ? lockCardHtml(lockId(L)) : '';
  if (lk && !SUBLK.teacher) { document.body.classList.add('rd'); $('read').innerHTML = `<div class="wrap">${lk}</div>`; return; }
  if (S.tab !== 'learn') { renderRead(); if (lk) $('read').insertAdjacentHTML('afterbegin', lk); return; }
  stepScene(L.steps[S.k]); if (fresh) chooseView(true); figCap(); renderChips(); renderCard(); renderLearn(); renderTimeline(); labels();
  if (lk) $('card').insertAdjacentHTML('afterbegin', lk);
}

langBar(() => { retexture(); renderAll(); });
if (window.subjectLocks) subjectLocks(() => renderAll());
{ const m = (location.hash || '').match(/^#([\w-]+)(?:\/(\d+))?/); const L = m && LESSONS.find(l => l.id === m[1]); resize(); setLesson(L ? L.id : LESSONS[0].id, m && m[2] ? +m[2] - 1 : 0); }
if (THEME.dark) applyTheme(); else { const b = $('themeB'); if (b) { b.title = u('dark'); b.setAttribute('aria-label', b.title); } }
requestAnimationFrame(frame);
window.MQITX = { S, NODES, LINKS, LABS: () => LABS, CAM, CT, setLesson, setStep, LESSONS, THREE, placeLabels, PLAY, view: () => VIEW, clutter: () => clutter(placeLabels()) };
