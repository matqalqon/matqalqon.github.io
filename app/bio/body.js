// The 3D human body (dist/body.html). Built by build/build_site.py: common.js and this file are joined into
// one <script type="module">, and /*BODY*/null becomes the data of content/bio/ (systems, specialists, organs).
// The organs are real anatomy (BodyParts3D meshes, bio/*.js, see app/bio/models/LICENSE.md); a few are drawn from shapes.
// Units: decimetres, feet at y = 0, the body faces +z, so the person's right side is -x.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { MeshoptSimplifier } from 'three/addons/libs/meshopt_simplifier.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const D = /*BODY*/null;
const L = {
  uz: { sub: "Biologiya · Odam tanasi 3D", tSys: 'Tizimlar', tDoc: 'Shifokorlar', tSci: 'Olimlar', tCourse: 'Kurs', q: "Qidirish: yurak, сердце, liver…",
    introSys: "Tizimni bosing: uning a'zolari ajralib ko'rinadi. 👁 tizimni yashiradi yoki ko'rsatadi. Tanadagi a'zoni bosing — uning kartasi ochiladi.",
    introDoc: "Shifokorni tanlang: u davolaydigan a'zolar tanada ajralib ko'rinadi.", introSci: "Tanani o'rganadigan olimlar va ular nima bilan shug'ullanadi.",
    introCourse: "Odam anatomiyasi (OAN1204, 1-kurs, 2-semestr): 12 ta ma'ruza mavzusi. Mavzuni bosing — uning a'zolari ko'rinadi.",
    docs: 'Shifokorlar (davolaydi)', surgs: 'Jarrohlar (operatsiya qiladi)', scis: 'Olimlar (tadqiq qiladi)', who: "Kim o'rganadi va davolaydi",
    where: 'Qayerda', uni: 'Universitet darajasida', school: 'Maktab', univ: 'Universitet', topicN: n => `${n}-mavzu`, slides: "Ma'ruza slaydlari", nOrg: n => `A'zolar: ${n}`, lecture: "Ma'ruza",
    alone: "Faqat shu", all: 'Hammasini ko\'rsatish', listen: '🔊 Tinglash', lib: '🔬 Batafsil 3D', tour: '🎬 Sayohat', tourT: "Tana bo'ylab sayohat: kamera a'zodan a'zoga uchadi", tourStop: 'To\'xtatish', tourEnd: "Sayohat tugadi. Istalgan a'zoni bosing.", ai: '🤖 AI dan so\'rash', dent: "Stomatologiya bo'limi", path: "Bu kasbni qanday egallash mumkin", wholeBody: "Butun tana bilan ishlaydi",
    skload: 'Teri yuklanmoqda…', wear: 'Kiyimni yechish', wearOn: 'Kiyintirish', wearT: "Ichki kiyimni yechish yoki qayta kiyintirish", front: 'Old', back: 'Orqa', side: 'Yon', reset: 'Joyiga', anim: '❤ Hayot', bpm: 'Puls', rr: 'Nafas', male: '♂ Erkak', female: '♀ Ayol', skinB: 'Teri', lBone: 'Suyaklar', lMusc: 'Muskullar', lSkin: 'Teri', math: 'Matematika', lifeT: 'Yurak urishi va nafas', mSkel: 'Skelet', mGlass: 'Shaffof', modeT: 'Tana ko\'rinishi: skelet yoki shaffof (rentgen)',
    kind: { doc: 'Shifokor', surg: 'Jarroh', sci: 'Olim' }, organs: n => `${n} ta a'zo`, none: "Hech narsa topilmadi.", nogl: "Bu brauzer 3D (WebGL) ni ko'rsata olmadi. Boshqa brauzerda oching.",
    aiQ: (o) => `«${o}» a'zosi haqida o'zbek tilida, talaba uchun tushuntirib bering: tuzilishi, vazifasi va asosiy kasalliklari.`, close: 'Yopish' },
  ru: { sub: 'Биология · Тело человека 3D', tSys: 'Системы', tDoc: 'Врачи', tCourse: 'Курс', tSci: 'Учёные', q: 'Поиск: сердце, yurak, liver…',
    introSys: 'Нажмите на систему: её органы выделятся. 👁 скрывает или показывает систему. Нажмите на орган на теле — откроется его карточка.',
    introDoc: 'Выберите врача: органы, которые он лечит, выделятся на теле.', introSci: 'Учёные, изучающие тело, и чем они занимаются.',
    introCourse: 'Анатомия человека (OAN1204, 1 курс, 2 семестр): 12 тем лекций. Нажмите на тему — появятся её органы.',
    docs: 'Врачи (лечат)', surgs: 'Хирурги (оперируют)', scis: 'Учёные (исследуют)', who: 'Кто изучает и лечит',
    where: 'Где', uni: 'На уровне университета', school: 'Школа', univ: 'Университет', topicN: n => `Тема ${n}`, slides: 'Слайды лекции', nOrg: n => `Органы: ${n}`, lecture: 'Лекция',
    alone: 'Только этот', all: 'Показать всё', listen: '🔊 Слушать', lib: '🔬 Подробно 3D', tour: '🎬 Экскурсия', tourT: 'Экскурсия по телу: камера летит от органа к органу', tourStop: 'Стоп', tourEnd: 'Экскурсия окончена. Нажмите на любой орган.', ai: '🤖 Спросить ИИ', dent: 'Раздел «Стоматология»', path: 'Как стать', wholeBody: 'Работает со всем телом',
    skload: 'Загружается кожа…', wear: 'Снять одежду', wearOn: 'Одеть', wearT: 'Снять нижнее бельё или надеть его снова', front: 'Спереди', back: 'Сзади', side: 'Сбоку', reset: 'Сброс', anim: '❤ Жизнь', bpm: 'Пульс', rr: 'Дыхание', male: '♂ Муж.', female: '♀ Жен.', skinB: 'Кожа', lBone: 'Кости', lMusc: 'Мышцы', lSkin: 'Кожа', math: 'Математика', lifeT: 'Сердцебиение и дыхание', mSkel: 'Скелет', mGlass: 'Прозрачное', modeT: 'Вид тела: скелет или прозрачное (рентген)',
    kind: { doc: 'Врач', surg: 'Хирург', sci: 'Учёный' }, organs: n => `органов: ${n}`, none: 'Ничего не найдено.', nogl: 'Этот браузер не смог показать 3D (WebGL). Откройте в другом браузере.',
    aiQ: (o) => `Объясни студенту на русском языке, что такое «${o}»: строение, функции и основные болезни.`, close: 'Закрыть' },
  en: { sub: 'Biology · Human body 3D', tSys: 'Systems', tDoc: 'Doctors', tCourse: 'Course', tSci: 'Scientists', q: 'Search: heart, yurak, сердце…',
    introSys: 'Press a system to highlight its organs. 👁 hides or shows a system. Press an organ on the body to open its card.',
    introDoc: 'Choose a doctor: the organs they treat light up on the body.', introSci: 'The scientists who study the body, and what each of them does.',
    introCourse: 'Human Anatomy (OAN1204, year 1, semester 2): the 12 lecture topics. Press a topic to see its organs.',
    docs: 'Doctors (treat)', surgs: 'Surgeons (operate)', scis: 'Scientists (research)', who: 'Who studies and treats it',
    where: 'Where', uni: 'University level', school: 'School', univ: 'University', topicN: n => `Topic ${n}`, slides: 'Lecture slides', nOrg: n => `Organs: ${n}`, lecture: 'Lecture',
    alone: 'Only this', all: 'Show all', listen: '🔊 Listen', lib: '🔬 Details 3D', tour: '🎬 Tour', tourT: 'A tour of the body: the camera flies from organ to organ', tourStop: 'Stop', tourEnd: 'The tour is over. Click any organ.', ai: '🤖 Ask AI', dent: 'The dentistry section', path: 'How to become one', wholeBody: 'Works with the whole body',
    skload: 'Loading the skin…', wear: 'Remove clothes', wearOn: 'Dress', wearT: 'Take the underwear off or put it back on', front: 'Front', back: 'Back', side: 'Side', reset: 'Reset', anim: '❤ Alive', bpm: 'Pulse', rr: 'Breaths', male: '♂ Male', female: '♀ Female', skinB: 'Skin', lBone: 'Bones', lMusc: 'Muscles', lSkin: 'Skin', math: 'Maths', lifeT: 'Heartbeat and breathing', mSkel: 'Skeleton', mGlass: 'See-through', modeT: 'Body view: skeleton or see-through (X-ray)',
    kind: { doc: 'Doctor', surg: 'Surgeon', sci: 'Scientist' }, organs: n => `${n} organs`, none: 'Nothing found.', nogl: 'This browser could not show 3D (WebGL). Please open the page in another browser.',
    aiQ: (o) => `Explain the ${o} to a university student: its structure, what it does and its main diseases.`, close: 'Close' } };
const tx = v => v == null ? '' : (typeof v === 'string' ? v : (v[LANG] || v.uz));
const SYS = Object.fromEntries(D.sys.map(s => [s.id, s])), SPEC = Object.fromEntries(D.spec.map(s => [s.id, s])), ORG = Object.fromEntries(D.org.map(o => [o.id, o]));
const LAYER = { skin: 0, musc: 1, skel: 2, joint: 2 };   // picking: deeper layers win (organs 3), see pick()

// ---------- stage ----------
const stage = $('stage');
// smooth on any device: while frames come slowly, draw fewer pixels (sharpness steps down, never below 0.75)
const DPR = { v: Math.min(devicePixelRatio || 1, 1.5), slow: 0 };
function tuneDPR(ms) {
  if (document.hidden || ms > 1500) return;   // a pause (tab switch, a model being unpacked) is not slowness; a frame of 0.25–1.5 s is (before, those were skipped, so the slowest devices never stepped down)
  DPR.slow = ms > 26 ? DPR.slow + 1 : Math.max(0, DPR.slow - 1);
  if (DPR.slow > 12 && DPR.v > 0.5) { DPR.slow = 0; DPR.v = Math.max(0.5, DPR.v - 0.25); renderer.setPixelRatio(DPR.v); resize(); }
}
let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: (devicePixelRatio || 1) < 1.5, alpha: true, powerPreference: 'high-performance' }); }
catch (e) { $('nogl').style.display = 'grid'; $('nogl').textContent = L[LANG].nogl; }
if (renderer) renderer.localClippingEnabled = true;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
const HOME = { p: new THREE.Vector3(0, 9.2, 34), t: new THREE.Vector3(0, 8.6, 0) };
camera.position.copy(HOME.p);
let controls = null;
if (renderer) {
  renderer.setPixelRatio(DPR.v); renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
  stage.prepend(renderer.domElement);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(HOME.t); if (window.MQ360) MQ360(controls); controls.enableDamping = true; controls.minDistance = 0.6; controls.maxDistance = 60; controls.update();
  if (window.MQNAV) MQNAV.add(controls, { floor: 'auto', THREE, scene });   // arrows move the view (app/web/nav3d.js)
}
scene.add(new THREE.HemisphereLight(0xfff4ea, 0x26303f, 0.9));
const sun = new THREE.DirectionalLight(0xfff1e0, 2.2); sun.position.set(8, 22, 18); scene.add(sun);
const fill = new THREE.DirectionalLight(0xdfe8ff, 0.7); fill.position.set(-12, 10, 10); scene.add(fill);
const rim = new THREE.DirectionalLight(0x9fc4ff, 1.4); rim.position.set(-6, 12, -16); scene.add(rim);
const floor = new THREE.Mesh(new THREE.RingGeometry(0.5, 4.2, 64), new THREE.MeshBasicMaterial({ color: 0x5ec8b0, transparent: true, opacity: 0.12 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -0.03; scene.add(floor);

// ---------- geometry helpers ----------
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
function vtube(pts, r, seg = 48, rad = 14) {   // a tube along a smooth curve; r is a number or r(t), t in 0..1
  const c = new THREE.CatmullRomCurve3(pts), fr = c.computeFrenetFrames(seg, false), pos = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, p = c.getPointAt(t), rr = typeof r === 'function' ? r(t) : r, N = fr.normals[i], B = fr.binormals[i];
    for (let j = 0; j <= rad; j++) { const a = j / rad * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      pos.push(p.x + rr * (ca * N.x + sa * B.x), p.y + rr * (ca * N.y + sa * B.y), p.z + rr * (ca * N.z + sa * B.z)); }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < rad; j++) { const a = i * (rad + 1) + j, b = a + rad + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
const sph = (seg = 32) => new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75));
function bumpy(g, amp, f) {   // gentle folds (brain, cerebellum)
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + amp * (Math.sin(f * x + 2 * Math.sin(f * 0.7 * z)) * Math.sin(f * y + 1.3 * Math.cos(f * 0.6 * x)) + 0.5 * Math.sin(f * 1.7 * z));
    p.setXYZ(i, x * k, y * k, z * k); }
  g.computeVertexNormals(); return g;
}
function deform(g, fn) { const p = g.attributes.position, v = V(0, 0, 0); for (let i = 0; i < p.count; i++) { v.set(p.getX(i), p.getY(i), p.getZ(i)); fn(v); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; }
function lathe(prof, seg = 36) { return new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), seg); }
function segGeo(a, b, r1, r2) {   // a tapered cylinder from a to b
  const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r2, r1, d.length(), 18, 1, false);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize())); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); return g;
}
function ellGeo(c, r, rot) { const g = sph(); g.scale(r[0], r[1], r[2]); if (rot) g.rotateX(rot[0] || 0).rotateY(rot[1] || 0).rotateZ(rot[2] || 0); g.translate(c.x, c.y, c.z); return g; }
const lerp3 = (a, b, t) => a.clone().lerp(b, t);
const mir = v => V(-v.x, v.y, v.z);
const sides = fn => [1, -1].forEach(s => fn(s));
const SX = (s, v) => V(s * v[0], v[1], v[2]);   // [x, y, z] with x mirrored by side s

// ---------- organs ----------
// Most organs are real anatomy: BodyParts3D meshes (DBCLS, CC BY-SA), simplified and grouped one mesh per organ by
// tools/bio/pack_body.mjs into bio/core.js, bio/musc.js and bio/skin.js (loaded when needed). The few organs that
// dataset lacks (spinal cord, nerves, tongue, thyroid, the female organs...) are drawn below from three.js shapes,
// placed on landmarks measured from the same meshes.
const ROOT = new THREE.Group(); scene.add(ROOT);
const G = {};       // organ id -> THREE.Group
const MESHES = [];  // every pickable mesh
const CTX = {};     // context meshes from the models (the other muscles, the male external organs): seen, never picked
// tissue looks: [colour, roughness, clear coat (wet surfaces), opacity]
const LOOK = { bone: ['#e2d4b6', 0.78, 0, 1], cart: ['#a9cfd8', 0.35, 0.4, 0.45], musc: ['#9e2f36', 0.48, 0.35, 1], tendon: ['#e6dccb', 0.5, 0.2, 1],
  brain: ['#e3b2a3', 0.5, 0.3, 1], nerve: ['#f2d36b', 0.45, 0.3, 1] };
const COL = {
  skull: 'bone', mandible: 'bone', spine: 'bone', ribs: 'bone', sternum: 'bone', clavicle: 'bone', scapula: 'bone', humerus: 'bone', forearm: 'bone',
  hand: 'bone', pelvis: 'bone', femur: 'bone', patella: 'bone', leg: 'bone', foot: 'bone',
  shoulderj: 'cart', hipj: 'cart', kneej: 'cart', elbowj: 'cart',
  cerebrum: 'brain', cerebellum: ['#d3968a', 0.5, 0.3, 1], brainstem: ['#dbb59d', 0.5, 0.3, 1], diencephalon: ['#c98f86', 0.5, 0.3, 1],
  spinalcord: ['#f0dcb4', 0.45, 0.3, 1], nerves: 'nerve',
  eye: ['#f4f0ea', 0.25, 0.8, 1], ear: ['#d9a58c', 0.55, 0.2, 1], tongue: ['#c9616a', 0.45, 0.6, 1], nose: ['#d9a58c', 0.55, 0.2, 1],
  heart: ['#7a2224', 0.4, 0.6, 1], aorta: ['#b8282d', 0.38, 0.5, 1], arteries: ['#c42a31', 0.4, 0.5, 1], venacava: ['#3b56a6', 0.4, 0.5, 1],
  veins: ['#3a58ac', 0.4, 0.5, 1], pulmonary: ['#5560b4', 0.4, 0.5, 1],
  thymus: ['#d7b48f', 0.55, 0.3, 1], spleen: ['#5e2742', 0.42, 0.5, 1], lymphnodes: ['#c9a493', 0.5, 0.35, 1], tonsils: ['#d4807c', 0.5, 0.5, 1],
  pharynx: ['#d98a92', 0.45, 0.5, 0.85], larynx: ['#b9d3d6', 0.4, 0.4, 1], trachea: ['#d9c5b6', 0.45, 0.4, 1], bronchi: ['#d9c5b6', 0.45, 0.4, 1],
  lungR: ['#dd96a0', 0.55, 0.35, 0.93], lungL: ['#dd96a0', 0.55, 0.35, 0.93], diaphragm: ['#a8423e', 0.5, 0.35, 0.9],
  teeth: ['#f6f1e3', 0.3, 0.6, 1], salivary: ['#d6a88a', 0.55, 0.3, 1], esophagus: ['#cf8a78', 0.45, 0.5, 1], stomach: ['#d48676', 0.42, 0.55, 1],
  liver: ['#4e1a14', 0.36, 0.6, 1], gallbladder: ['#4f7a34', 0.35, 0.7, 1], pancreas: ['#e3b56a', 0.5, 0.4, 1], smallint: ['#e0a08a', 0.45, 0.5, 1],
  largeint: ['#c9937a', 0.45, 0.5, 1], appendix: ['#c9937a', 0.45, 0.5, 1], rectum: ['#b97a68', 0.45, 0.5, 1],
  kidneys: ['#7e3328', 0.4, 0.55, 1], ureters: ['#e0c26a', 0.45, 0.4, 1], bladder: ['#d9b45a', 0.4, 0.5, 0.92], urethra: ['#e0c26a', 0.45, 0.4, 1],
  testes: ['#d9a0a8', 0.45, 0.5, 1], prostate: ['#b87a8a', 0.45, 0.4, 1], ovaries: ['#e3b0b3', 0.5, 0.4, 1], tubes: ['#d4878f', 0.45, 0.5, 1], uterus: ['#c97880', 0.45, 0.5, 1],
  pituitary: ['#c97a8a', 0.45, 0.4, 1], pineal: ['#c98f86', 0.45, 0.4, 1], thyroid: ['#a8463f', 0.42, 0.5, 1], parathyroid: ['#e5b04a', 0.45, 0.4, 1],
  adrenals: ['#d9a441', 0.5, 0.4, 1], breasts: ['#e2b46c', 0.45, 0.35, 1], skin: ['#d9a58a', 0.52, 0.08, 1] };
// Real tissue does not look like plastic: each material gets, in its shader, a fine 3D noise that mottles the colour and
// bumps the surface (liver lobules, muscle fibres, porous bone), the creases of the mesh darkened (or, on the heart, filled
// with yellow fat: 'cav' below), and a soft glowing rim when the organ is chosen or under the pointer.
const TIS = {   // overrides of the defaults made from COL: c2 second colour, mx its share, amp mottling, f noise frequency (per dm),
                // st stretch (fibres), bump, cav crease colour, ck crease strength
  hair: { c2: '#1f130c', mx: 0.6, amp: 0.22, f: 30, st: [3, 0.25, 3], bump: 0.004, cav: '#120b07', ck: 0.8 },   // dark brown, streaked along the strands (the realistic female's hair)
  bone: { c2: '#c4a878', mx: 0.35, amp: 0.08, f: 16, bump: 0.016, cav: '#4a3826', ck: 1.25 },
  'spine~disc': { c: '#a9c9cf', c2: '#d9e6e6', r: 0.4, cc: 0.4 }, 'ribs~cart': { c: '#b7d3d6', c2: '#dfeaea', r: 0.4, cc: 0.4 },
  'heart~myo': { c: '#561416', c2: '#7a2422', mx: 0.5, amp: 0.14, f: 28, st: [1, 0.35, 1], bump: 0.007, cav: '#d9b55e', ck: 1.8, r: 0.42, cc: 0.6 },
  'heart~art': { c: '#c0262c', c2: '#e0484a', r: 0.35, cc: 0.6, cav: '#5a0f12' }, 'heart~vein': { c: '#2d4d9c', c2: '#4b6cc0', r: 0.35, cc: 0.6, cav: '#141f44' },
  'heart~valve': { c: '#ead9bd', c2: '#d7b997' },
  'cerebrum~cortex': { c: '#a97a70', c2: '#8a5852', mx: 0.45, amp: 0.1, f: 22, bump: 0.006, cav: '#3a1214', ck: 2.6, r: 0.5, cc: 0.4 },
  'cerebrum~white': { c: '#f2e9de', c2: '#e6d6c4' }, cerebellum: { c: '#a06e66', cav: '#3a1214', ck: 2.6 },
  liver: { c: '#4a1611', c2: '#6a241b', mx: 0.5, amp: 0.14, f: 46, bump: 0.004, cav: '#200806', ck: 0.8, r: 0.34, cc: 0.75 },
  gallbladder: { c: '#3f6b2a', c2: '#6d8f3a', r: 0.3, cc: 0.8 },
  lungR: { c: '#d48593', c2: '#a8566a', mx: 0.55, amp: 0.2, f: 34, bump: 0.009, cav: '#6e2c40', ck: 0.8, r: 0.7, cc: 0.25 },
  lungL: { c: '#d48593', c2: '#a8566a', mx: 0.55, amp: 0.2, f: 34, bump: 0.009, cav: '#6e2c40', ck: 0.8, r: 0.7, cc: 0.25 },
  stomach: { c: '#c97666', c2: '#e09583', f: 20, st: [1, 2.5, 1], cav: '#6e2c24', ck: 1.0 },
  smallint: { c: '#dc9a83', c2: '#c27462', cav: '#6a2c22', ck: 1.2, f: 24 }, largeint: { c: '#c48c72', c2: '#a86c58', cav: '#5a2c22', ck: 1.2 },
  'largeint~taenia': { c: '#e6d2b0', c2: '#d6b98f' }, rectum: { cav: '#5a2c22', ck: 1.0 },
  pancreas: { c: '#dcac6a', c2: '#c48a4a', mx: 0.6, amp: 0.2, f: 40, bump: 0.012, cav: '#7a4a22', ck: 1.0, r: 0.55, cc: 0.3 },
  'pancreas~duct': { c: '#e9d6a6' },
  kidneys: { c: '#6a2a20', c2: '#844032', cav: '#2a0e0a', ck: 0.9, r: 0.35, cc: 0.7 }, spleen: { c: '#4a1d34', c2: '#64304a', r: 0.35, cc: 0.7 },
  'teeth~gum': { c: '#d77d79', c2: '#c06462', r: 0.4, cc: 0.6 }, teeth: { c: '#eadfc4', c2: '#d6c39a', amp: 0.06, cav: '#7d6a48', ck: 1.1 },
  'eye~nerve': { c: '#efd9a0' }, eye: { amp: 0.02, cav: '#b9b0a0' },
  'testes~duct': { c: '#e0c7a0' }, 'testes~epi': { c: '#c98a8a' }, 'prostate~ves': { c: '#c8a07c' },
  musc: { c: '#8c2530', c2: '#b0414a', mx: 0.5, amp: 0.13, f: 34, st: [1, 0.12, 1], bump: 0.008, cav: '#3a0a10', ck: 0.9, r: 0.5, cc: 0.35 },
  tendon: { c: '#e8dfcc', c2: '#d6c6a6', st: [1, 0.15, 1], r: 0.35, cc: 0.6 },
  // skin: warm, mottled, fine pores, a rosy tint in its creases; the light scatters under it (FEM_SKIN block in mat())
  skin: { c: '#a2684a', c2: '#84502f', mx: 0.5, amp: 0.12, f: 9, bump: 0.0016, cav: '#5a311f', ck: 0.85, r: 0.56, cc: 0.08 },   // a warm tan with a soft sheen (the owner's reference photo)
  breasts: { c: '#e2b46c', c2: '#d98c86', mx: 0.7, amp: 0.1, f: 7, st: [1, 1, 1], bump: 0.004, cav: '#a0603a', ck: 0.6, r: 0.45, cc: 0.35 },   // yellow fat, pink milk-gland lobes
};
const GLSL = `
uniform float uFem, uRS, uScalp; uniform vec4 uNip; uniform vec2 uWear;
uniform vec3 uC2, uCav, uGlowC; uniform float uMx, uAmp, uF, uBump, uCk, uGlow; uniform vec3 uSt;
uniform sampler2D uTex; uniform float uTexK, uTexS;
varying vec3 vWP; varying float vCav; varying vec3 vWN;
float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * n3(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
vec3 tPerturb(vec3 sp, vec3 sn, vec2 dH, float fd){ vec3 sx = normalize(dFdx(sp)), sy = normalize(dFdy(sp));
  vec3 r1 = cross(sy, sn), r2 = cross(sn, sx); float det = dot(sx, r1) * fd; vec3 g = sign(det) * (dH.x * r1 + dH.y * r2);
  return normalize(abs(det) * sn - g); }
`;
// the female body: the anatomy data is one (male) body, so the shader reshapes it, in body space (dm, feet at y 0):
// hips and pelvis wider, waist, ribcage and shoulders narrower, the arms out past the hips, breasts on the skin, and
// the whole body a little smaller (ROOT scale, so picking stays right). FEM eases from 0 (male) to 1 (female).
const FEM = { value: 0 }, RS = { value: 1 };
const UCLIP = new THREE.Plane(new THREE.Vector3(0, 1, 0), -7.75);   // the female urethra ends under the pubic bone
const FEMV = `uniform float uFem, uRS;
#ifdef FEM_SKIN
#define FSOFT 1.0
#else
#define FSOFT 0.0
#endif
// breasts (skin only): small, round and set high, as on a female base mesh (the owner's reference, 2026-12-22): a round dome, no sag
float femB(vec3 p){ vec2 d = vec2((abs(p.x) - 0.84) / 0.56, (p.y - 11.8) / (p.y > 11.8 ? 0.78 : 0.74));
  float t = clamp(1.0 - dot(d, d), 0.0, 1.0); return 0.5 * sqrt(t) * smoothstep(0.0, 0.3, t) * smoothstep(0.2, 0.8, p.z) * (1.0 - smoothstep(1.55, 1.8, abs(p.x))); }
vec3 femP(vec3 p, float soft){
  #ifdef FEM_MUSC
  // the inner thigh muscles: the female groin skin (femGroin) spans the opening a little inside them, so they are
  // drawn a little nearer the middle of each thigh there (they are under the skin: nothing else changes)
  { float w = uFem * (1.0 - smoothstep(0.38, 0.62, abs(p.x))) * smoothstep(5.2, 5.8, p.y) * (1.0 - smoothstep(7.3, 7.8, p.y)) * smoothstep(-0.6, -0.2, p.z);
    vec2 c = vec2(sign(p.x) * 0.62, -0.05); p.xz = c + (p.xz - c) * (1.0 - 0.3 * w); }
  #endif
  float h = soft * femB(p); p.z += uFem * h;
  // (the female groin: natural skin without the male parts, made once on the CPU, see femGroin)
  float ax = abs(p.x), arm = smoothstep(1.5, 1.8, ax) * step(6.2, p.y);
  float chest = smoothstep(10.4, 11.6, p.y), hip = exp(-pow((p.y - 8.6) / 1.25, 2.0)), waist = exp(-pow((p.y - 10.2) / 0.65, 2.0));
  float k = mix(1.0 - 0.13 * chest + 0.2 * hip - 0.17 * waist, 1.0, smoothstep(13.9, 14.5, p.y));
  float x = mix(p.x * k, p.x * 0.9 + sign(p.x) * 0.26 * hip, arm);
  p.x = mix(p.x, x, uFem);
  return p;
}
`;
const FEM_BEGIN = `#include <begin_vertex>
if (uFem > 0.0) { vec4 wq = modelMatrix * vec4(transformed, 1.0); wq.xyz = femP(wq.xyz / uRS, FSOFT) * uRS; transformed = (inverse(modelMatrix) * wq).xyz; }`;
const FEM_NORMAL = `#include <beginnormal_vertex>
#ifdef FEM_SKIN
if (uFem > 0.0) { vec3 w0 = (modelMatrix * vec4(position, 1.0)).xyz / uRS; float hb = femB(w0) * uFem;
  if (hb > 0.002) { const float e = 0.02; vec2 g = uFem * vec2(femB(w0 + vec3(e, 0, 0)) - femB(w0 - vec3(e, 0, 0)), femB(w0 + vec3(0, e, 0)) - femB(w0 - vec3(0, e, 0))) / (2.0 * e);
    vec3 nW = normalize(mat3(modelMatrix) * objectNormal); nW = normalize(nW - vec3(g, 0.0) * max(nW.z, 0.0)); objectNormal = transpose(mat3(modelMatrix)) * nW; } }
#endif`;
function femJS(v) {   // the same reshaping for points drawn by the page (blood drops, nerve signals); soft parts not included
  const u = FEM.value; if (!u) return v;
  const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const ax = Math.abs(v.x), arm = sm(1.5, 1.8, ax) * (v.y >= 6.2 ? 1 : 0), chest = sm(10.4, 11.6, v.y);
  const hip = Math.exp(-Math.pow((v.y - 8.6) / 1.25, 2)), waist = Math.exp(-Math.pow((v.y - 10.3) / 0.5, 2));
  const k = 1 - 0.075 * chest + 0.14 * hip - 0.08 * waist, k2 = k + (1 - k) * sm(13.9, 14.5, v.y);
  const x = v.x * k2 * (1 - arm) + (v.x * 0.93 + Math.sign(v.x) * 0.2 * hip) * arm;
  v.x += (x - v.x) * u; return v;
}
function femHook(m) {   // the artists' materials (realistic organs, eyes) take the same shape
  m.onBeforeCompile = sh => { sh.uniforms.uFem = FEM; sh.uniforms.uRS = RS; sh.vertexShader = FEMV + sh.vertexShader.replace('#include <begin_vertex>', FEM_BEGIN); };
  m.customProgramCacheKey = () => 'fem-art';
}
const BONETEX = new THREE.Texture(); BONETEX.wrapS = BONETEX.wrapT = THREE.MirroredRepeatWrapping; BONETEX.colorSpace = THREE.SRGBColorSpace;
const MATS = [];   // every tissue material (for the glow)
function mat(look, extra = {}, key = '') {
  const [col, rough, cc, op] = Array.isArray(look) ? look : LOOK[look] || LOOK.musc;
  const base = new THREE.Color(col), t = Object.assign({ c: col, c2: '#' + base.clone().multiplyScalar(0.8).getHexString(), mx: 0.35, amp: 0.08, f: 26, st: [1, 1, 1],
    bump: 0.005, cav: '#' + base.clone().multiplyScalar(0.35).getHexString(), ck: 0.7, r: rough, cc }, TIS[key.split('~')[0]] || {}, TIS[key] || {});
  if (look === 'bone') Object.assign(t, TIS.bone, TIS[key] || {});
  const m = new THREE.MeshPhysicalMaterial(Object.assign({ color: t.c, roughness: t.r, metalness: 0, clearcoat: t.cc, clearcoatRoughness: 0.28,
    sheen: 0.25, sheenRoughness: 0.6, sheenColor: new THREE.Color(t.c).lerp(new THREE.Color('#ff9a8a'), 0.25),
    transparent: op < 1, opacity: op, depthWrite: op >= 0.6 }, extra));
  const U = { uFem: FEM, uRS: RS, uTex: { value: BONETEX }, uTexK: { value: 0 }, uTexS: { value: 2.2 }, uC2: { value: new THREE.Color(t.c2) }, uCav: { value: new THREE.Color(t.cav) }, uGlowC: { value: new THREE.Color('#ffffff') },
    uMx: { value: t.mx }, uAmp: { value: t.amp }, uF: { value: t.f }, uBump: { value: t.bump }, uCk: { value: t.ck }, uGlow: { value: 0 }, uSt: { value: new THREE.Vector3(...t.st) }, uNip: { value: new THREE.Vector4(0, 0, 0, 0) }, uScalp: { value: 0 }, uWear: { value: new THREE.Vector2(0, 0) } };
  m.userData.U = U; m.userData.bone = look === 'bone' || key === 'teeth'; m.userData.skin = key.split('~')[0] === 'skin'; MATS.push(m);
  if (m.userData.bone && BONETEX.image) U.uTexK.value = 1;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'attribute float cav;\nvarying vec3 vWP; varying float vCav; varying vec3 vWN;\n' + FEMV + sh.vertexShader.replace('#include <beginnormal_vertex>', FEM_NORMAL).replace('#include <begin_vertex>',
      FEM_BEGIN + '\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vCav = cav;\n#ifdef FEM_SKIN\nif (uFem > 0.0) { vec3 wb = (modelMatrix * vec4(position, 1.0)).xyz / uRS; vCav *= 1.0 - uFem * smoothstep(0.0, 0.08, femB(wb + vec3(0.0, 0.25, 0.0)) + femB(wb)); }   // the male chest crease would show under the breasts\n#endif\nvWN = normalize(mat3(modelMatrix) * objectNormal);');
    if (m.userData.bone) sh.defines = Object.assign(sh.defines || {}, { BONE_TEX: 1 });
    if (m.userData.skin) sh.defines = Object.assign(sh.defines || {}, { FEM_SKIN: 1 });
    if (m.userData.realSkin) sh.defines = Object.assign(sh.defines || {}, { REAL_SKIN: 1 });
    if (m.userData.breast) sh.defines = Object.assign(sh.defines || {}, { BREAST: 1 });
    if (m.userData.musc) sh.defines = Object.assign(sh.defines || {}, { FEM_MUSC: 1 });
    sh.fragmentShader = GLSL + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        float wearK = 0.0;
        vec3 tp = vWP * uF * uSt; float tn = fbm(tp), tn2 = n3(vWP * uF * 0.21 + 3.0);
        diffuseColor.rgb = mix(diffuseColor.rgb, uC2, smoothstep(0.3, 0.75, tn2) * uMx);
        diffuseColor.rgb *= 1.0 - uAmp + 2.0 * uAmp * tn;
        #ifdef BONE_TEX
        { vec3 w = pow(abs(vWN), vec3(4.0)); w /= (w.x + w.y + w.z);
          vec3 tx = texture2D(uTex, vWP.yz * uTexS).rgb * w.x + texture2D(uTex, vWP.xz * uTexS).rgb * w.y + texture2D(uTex, vWP.xy * uTexS).rgb * w.z;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * tx / vec3(0.57, 0.48, 0.38), uTexK * 0.85); }
        #endif
        diffuseColor.rgb = mix(diffuseColor.rgb, uCav, clamp(vCav * uCk, 0.0, 0.92));
        #ifdef FEM_SKIN
        { vec3 q = vWP / uRS; float pore = n3(vWP * 260.0);
          // rosier where blood is near the surface (face, hands, knees, elbows, feet), a little paler on the trunk
          float rosy = smoothstep(13.2, 14.6, q.y) * 0.5 + (1.0 - smoothstep(0.4, 1.2, q.y)) * 0.4 + smoothstep(2.4, 2.9, abs(q.x)) * 0.35
            + exp(-pow((q.y - 3.9) / 0.35, 2.0)) * 0.3 * smoothstep(0.2, 0.6, q.z);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 0.86, 0.82), clamp(rosy, 0.0, 0.6));
          diffuseColor.rgb *= 0.94 + 0.08 * pore;
          // no painted nipples on the atlas skin (owner 2027-01-01: "I told you to remove those nipples from the body");
          // the realistic female body has hers, modelled (REAL_SKIN)
          #ifdef REAL_SKIN
          // the realistic bodies: areola and nipple round each breast's apex, found on the mesh (uNip: apex, areola radius)
          if (uNip.w > 0.0) { vec3 d = vec3(abs(q.x) - uNip.x, q.y - uNip.y, q.z - uNip.z); float r = length(d), ra = uNip.w, nr = ra * 0.3;
            float ar = 1.0 - smoothstep(ra * 0.8, ra, r), ni = 1.0 - smoothstep(nr * 0.6, nr, r);
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.66, 0.48, 0.44), ar * (0.8 + 0.2 * n3(vWP * 400.0)));
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.52, 0.37, 0.34), ni);
            #ifdef BREAST
            // the milk glands: soft uneven clusters of lobules in the fat, thinning towards the edge
            { vec2 dd = vec2(abs(q.x) - uNip.x, q.y - uNip.y); float rr = length(dd);
              float win = smoothstep(0.12, 0.22, rr) * (1.0 - smoothstep(0.45, 0.66, rr));
              float lob = smoothstep(0.52, 0.78, n3(vWP * 16.0) * 0.7 + n3(vWP * 41.0) * 0.3) * win;
              diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.66, 0.3, 0.3), lob * 0.75); }
            #endif
            }
          // the female's scalp under her hair model is hair-coloured, so no bare skin shows between the locks; the
          // hairline is about 15.95 dm high at the forehead and comes down behind the ears to the nape (uScalp: on)
          if (uScalp > 0.0) { float hl = 15.85 - 0.8 * smoothstep(0.55, -0.25, q.z), hs = smoothstep(0.0, 0.07, q.y - hl) * smoothstep(14.9, 15.0, q.y);
            float strand = n3(vec3(vWP.x * 34.0, vWP.y * 5.0, vWP.z * 34.0));
            diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.025, 0.012, 0.007), vec3(0.06, 0.03, 0.016), strand), hs); }
          #endif
          }
        #endif`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.82, wearK);`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
        #ifdef USE_CLEARCOAT
        material.clearcoat *= 1.0 - wearK;
        #endif`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { float hh = tn * uBump * 60.0; normal = tPerturb(-vViewPosition, normal, vec2(dFdx(hh), dFdy(hh)), faceDirection); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += uGlowC * uGlow * (0.25 + pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0));`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        #ifdef FEM_SKIN
        // light scattered under the skin: a warm wrap of the diffuse light into the shadow side
        reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.16, 0.06, 0.04) * (1.0 - wearK);
        #endif`);
  };
  m.customProgramCacheKey = () => m.userData.bone ? 'tissue-bone' : m.userData.skin ? (m.userData.realSkin ? 'tissue-skin-real' : 'tissue-skin') : m.userData.musc ? 'tissue-musc' : 'tissue';
  return m;
}
// creases: for each vertex, how far its neighbours sit above it along the normal (concave = positive), smoothed twice
function addCav(geo) {
  if (geo.attributes.cav) return;
  const P = geo.attributes.position, N = geo.attributes.normal, n = P.count, cav = new Float32Array(n);
  if (!geo.index || !N) { geo.setAttribute('cav', new THREE.BufferAttribute(cav, 1)); return; }
  const I = geo.index.array, sx = new Float32Array(n * 3), cnt = new Float32Array(n), el = new Float32Array(n);
  const px = i => P.getX(i), py = i => P.getY(i), pz = i => P.getZ(i);
  for (let k = 0; k < I.length; k += 3) for (let e = 0; e < 3; e++) { const a = I[k + e], b = I[k + (e + 1) % 3];
    sx[a * 3] += px(b); sx[a * 3 + 1] += py(b); sx[a * 3 + 2] += pz(b); cnt[a]++;
    sx[b * 3] += px(a); sx[b * 3 + 1] += py(a); sx[b * 3 + 2] += pz(a); cnt[b]++;
    const d = Math.hypot(px(a) - px(b), py(a) - py(b), pz(a) - pz(b)); el[a] += d; el[b] += d; }
  for (let i = 0; i < n; i++) { if (!cnt[i]) continue; const c = cnt[i];
    const dx = sx[i * 3] / c - px(i), dy = sx[i * 3 + 1] / c - py(i), dz = sx[i * 3 + 2] / c - pz(i);
    cav[i] = (dx * N.getX(i) + dy * N.getY(i) + dz * N.getZ(i)) / (el[i] / c + 1e-9); }
  for (let it = 0; it < 2; it++) { const acc = new Float32Array(n), c2 = new Float32Array(n);
    for (let k = 0; k < I.length; k += 3) for (let e = 0; e < 3; e++) { const a = I[k + e], b = I[k + (e + 1) % 3]; acc[a] += cav[b]; acc[b] += cav[a]; c2[a]++; c2[b]++; }
    for (let i = 0; i < n; i++) cav[i] = c2[i] ? 0.5 * cav[i] + 0.5 * acc[i] / c2[i] : cav[i]; }
  for (let i = 0; i < n; i++) cav[i] = Math.max(0, Math.min(1, cav[i] * 4.5));
  geo.setAttribute('cav', new THREE.BufferAttribute(cav, 1));
}
// The female body is the male skin reshaped (FEMV), so its groin is made natural here, once, on the CPU. A smoothing
// pass (Laplacian, the skin outside held fixed) finds the male parts: the skin that has to move far to lie flat. The
// female skin is the same mesh without those triangles, and a new patch of skin, a smooth surface spanned across the
// opening (rings smoothed the same way, a little dome, the skin's own normals on its edge), covers it. Shown from half
// way through the morph; the male body is unchanged.
const SKF = [], SKP = [];   // [male skin mesh, female skin mesh, patch]; skin meshes not yet made female (done when first needed)
function femGroin(m) {
  const geo = m.geometry, P = geo.attributes.position, n = P.count; if (!geo.index) return;
  m.updateMatrix(); const M = m.matrix, Mi = M.clone().invert(), v = new THREE.Vector3(), I = geo.index.array;
  const B = new Float32Array(n * 3), key = new Map(), w = new Int32Array(n);   // body coordinates; the welded vertex of each
  for (let i = 0; i < n; i++) { v.fromBufferAttribute(P, i).applyMatrix4(M); B[i * 3] = v.x; B[i * 3 + 1] = v.y; B[i * 3 + 2] = v.z;
    const k = ((Math.round(v.x * 1e3) + 2e4) * 4e4 + Math.round(v.y * 1e3) + 2e4) * 4e4 + Math.round(v.z * 1e3) + 2e4; if (!key.has(k)) key.set(k, i); w[i] = key.get(k); }
  const inR = i => { const x = B[i * 3], y = B[i * 3 + 1], z = B[i * 3 + 2]; return Math.abs(x) < FG.x && y > FG.y0 && y < FG.y1 && z > FG.z; };
  const nb = new Map(), link = (a, b) => { if (a === b) return; let s = nb.get(a); if (!s) nb.set(a, s = new Set()); s.add(b); };
  for (let k = 0; k < I.length; k += 3) for (let e = 0; e < 3; e++) { const a = w[I[k + e]], b = w[I[k + (e + 1) % 3]]; if (inR(a)) link(a, b); if (inR(b)) link(b, a); }
  const R = [...nb.keys()]; if (!R.length) return;
  const X = new Float32Array(B), NB = R.map(a => [...nb.get(a)]);
  for (let it = 0; it < FG.it; it++) R.forEach((a, j) => { let sx = 0, sy = 0, sz = 0; const L = NB[j];
    for (const b of L) { sx += X[b * 3]; sy += X[b * 3 + 1]; sz += X[b * 3 + 2]; } X[a * 3] = sx / L.length; X[a * 3 + 1] = sy / L.length; X[a * 3 + 2] = sz / L.length; });
  let mv = new Set(R.filter(a => Math.hypot(X[a * 3] - B[a * 3], X[a * 3 + 1] - B[a * 3 + 1], X[a * 3 + 2] - B[a * 3 + 2]) > FG.mv));
  { // one clean piece: the largest connected part, one ring wider, with the skin it encloses
    const comp = s0 => { const c = new Set([s0]), st = [s0]; while (st.length) { const a = st.pop(); for (const b of nb.get(a) || []) if (mv.has(b) && !c.has(b)) { c.add(b); st.push(b); } } return c; };
    let best = new Set(), done = new Set(); for (const a of mv) if (!done.has(a)) { const c = comp(a); c.forEach(x => done.add(x)); if (c.size > best.size) best = c; }
    for (let r = 0; r < FG.grow; r++) { const add = []; best.forEach(a => (nb.get(a) || []).forEach(b => { if (nb.has(b)) add.push(b); })); add.forEach(b => best.add(b)); }
    const out = new Set(), st = R.filter(a => !best.has(a) && [...nb.get(a)].some(b => !nb.has(b)));   // flood from the region's edge
    st.forEach(a => out.add(a)); while (st.length) { const a = st.pop(); for (const b of nb.get(a)) if (nb.has(b) && !best.has(b) && !out.has(b)) { out.add(b); st.push(b); } }
    R.forEach(a => { if (!out.has(a)) best.add(a); }); mv = best; }
  // the male parts: the largest edge-connected set of triangles with all three corners moved, with whatever it encloses
  const T = I.length / 3, tw = k => [w[I[k * 3]], w[I[k * 3 + 1]], w[I[k * 3 + 2]]], ek = (a, b) => a < b ? a * n + b : b * n + a;
  const ET = new Map(); for (let k = 0; k < T; k++) { const t = tw(k); for (let e = 0; e < 3; e++) { const kk = ek(t[e], t[(e + 1) % 3]); let r = ET.get(kk); if (!r) ET.set(kk, r = []); r.push(k); } }
  const gen = new Uint8Array(T); for (let k = 0; k < T; k++) gen[k] = tw(k).every(a => mv.has(a)) ? 1 : 0;
  const comps = want => { const lab = new Int32Array(T).fill(-1), sizes = []; for (let k0 = 0; k0 < T; k0++) { if (gen[k0] !== want || lab[k0] >= 0) continue;
      const id = sizes.length, st = [k0]; lab[k0] = id; let c = 0;
      while (st.length) { const k = st.pop(); c++; const t = tw(k); for (let e = 0; e < 3; e++) for (const j of ET.get(ek(t[e], t[(e + 1) % 3]))) if (gen[j] === want && lab[j] < 0) { lab[j] = id; st.push(j); } }
      sizes.push(c); } return [lab, sizes]; };
  { const [lab, sz] = comps(1), big = sz.indexOf(Math.max(...sz)); for (let k = 0; k < T; k++) if (gen[k] && lab[k] !== big) gen[k] = 0; }
  { const [lab, sz] = comps(0), big = sz.indexOf(Math.max(...sz)); for (let k = 0; k < T; k++) if (!gen[k] && lab[k] !== big) gen[k] = 1; }
  const keep = []; for (let k = 0; k < T; k++) if (!gen[k]) keep.push(I[k * 3], I[k * 3 + 1], I[k * 3 + 2]);
  // the opening: the edges between a kept triangle and a removed one, walked in the kept triangles' direction
  const out = new Map(); for (let k = 0; k < T; k++) { if (gen[k]) continue; const t = tw(k);
    for (let e = 0; e < 3; e++) { const a = t[e], b = t[(e + 1) % 3]; if (ET.get(ek(a, b)).some(j => gen[j])) { let o = out.get(a); if (!o) out.set(a, o = []); o.push(b); } } }
  const loops = [];
  for (const s0 of out.keys()) { while (out.get(s0).length) { const L = [s0]; let c = out.get(s0).pop();
      while (c !== s0 && out.get(c) && out.get(c).length && L.length < 5000) { L.push(c); c = out.get(c).pop(); }
      if (c === s0 && L.length > 2) loops.push(L); } }
  if (!loops.length) return;
  // the patch: rings from the edge to the middle, smoothed with the edge fixed, then lifted a little along its normals
  const pp = [], pi = [], fixed = [];
  const N0 = (() => { const g = new THREE.BufferGeometry(), wp = new Float32Array(B), wi = new Uint32Array(I.length);   // the skin's welded normals, in body space
    for (let k = 0; k < I.length; k++) wi[k] = w[I[k]]; g.setAttribute('position', new THREE.BufferAttribute(wp, 3)); g.setIndex(new THREE.BufferAttribute(wi, 1)); g.computeVertexNormals(); return g.attributes.normal; })();
  for (const L of loops) { const N = L.length, K = Math.max(3, Math.round(N / 5)), base = pp.length / 3, c = [0, 0, 0];
    L.forEach(a => { c[0] += B[a * 3] / N; c[1] += B[a * 3 + 1] / N; c[2] += B[a * 3 + 2] / N; });
    for (let r = 0; r < K; r++) L.forEach(a => { const t = r / K; for (let d = 0; d < 3; d++) pp.push(B[a * 3 + d] * (1 - t) + c[d] * t); fixed.push(r === 0 ? a : -1); });
    pp.push(...c); fixed.push(-1); const ctr = base + K * N, at = (r, i) => base + r * N + (i % N);
    for (let r = 0; r < K; r++) for (let i = 0; i < N; i++) {
      if (r < K - 1) pi.push(at(r, i + 1), at(r, i), at(r + 1, i), at(r, i + 1), at(r + 1, i), at(r + 1, i + 1));
      else pi.push(at(r, i + 1), at(r, i), ctr); } }
  const pn = pp.length / 3, pnb = Array.from({ length: pn }, () => new Set());
  for (let k = 0; k < pi.length; k += 3) for (let e = 0; e < 3; e++) { const a = pi[k + e], b = pi[k + (e + 1) % 3]; pnb[a].add(b); pnb[b].add(a); }
  const free = [...Array(pn).keys()].filter(i => fixed[i] < 0), FB = free.map(i => [...pnb[i]]);
  for (let it = 0; it < FG.pit; it++) free.forEach((a, j) => { let sx = 0, sy = 0, sz = 0; const L = FB[j];
    for (const b of L) { sx += pp[b * 3]; sy += pp[b * 3 + 1]; sz += pp[b * 3 + 2]; } pp[a * 3] = sx / L.length; pp[a * 3 + 1] = sy / L.length; pp[a * 3 + 2] = sz / L.length; });
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pp), 3)); pg.setIndex(pi); pg.computeVertexNormals();
  const phi = new Float32Array(pn); let pm = 0;
  for (let it = 0; it < FG.pit; it++) free.forEach((a, j) => { let s = 0; for (const b of FB[j]) s += phi[b]; phi[a] = s / FB[j].length + 1; });
  free.forEach(a => { pm = Math.max(pm, phi[a]); }); const nr = pg.attributes.normal;
  free.forEach(a => { const k = FG.dome * phi[a] / (pm || 1); pp[a * 3] += nr.getX(a) * k; pp[a * 3 + 1] += nr.getY(a) * k; pp[a * 3 + 2] += nr.getZ(a) * k; });
  pg.attributes.position.array.set(pp); pg.computeVertexNormals();
  for (let i = 0; i < pn; i++) if (fixed[i] >= 0) nr.setXYZ(i, N0.getX(fixed[i]), N0.getY(fixed[i]), N0.getZ(fixed[i]));   // the seam: the skin's own normals
  // back to the skin mesh's own (quantised) coordinates
  const Mn = new THREE.Matrix3().getNormalMatrix(Mi);
  for (let i = 0; i < pn; i++) { v.fromBufferAttribute(pg.attributes.position, i).applyMatrix4(Mi); pg.attributes.position.setXYZ(i, v.x, v.y, v.z);
    v.fromBufferAttribute(nr, i).applyMatrix3(Mn).normalize(); nr.setXYZ(i, v.x, v.y, v.z); }
  addCav(pg);
  const fg = new THREE.BufferGeometry(); for (const k in geo.attributes) fg.setAttribute(k, geo.attributes[k]); fg.setIndex(keep);
  const fm = new THREE.Mesh(fg, m.material), pm2 = new THREE.Mesh(pg, m.material);
  for (const x of [fm, pm2]) { x.position.copy(m.position); x.quaternion.copy(m.quaternion); x.scale.copy(m.scale); x.userData.id = 'skin'; x.userData.t = m.userData.t; x.visible = false; }
  SKF.push([m, fm, pm2]); return [fm, pm2];
}
// The realistic outer bodies (the owner's references, 2026-12-22): a sculpted male body and a female base mesh with
// her hair up in a bun, all three CC BY 4.0 from Sketchfab (app/bio/models/LICENSE.md), fitted onto the anatomy by
// tools/bio/skins.mjs (the same height, the arms lowered to its pose). Once loaded they replace the atlas skin; the
// female one has her own shape, so the shader's female morph is off for them (uFem 0) and their nipples are modelled.
const REALSK = {}; let REALP = null, REALFAIL = false;   // REALFAIL: the realistic bodies did not load, the atlas skin stands in
function realSkins() {
  if (REALP) return REALP;
  return REALP = Promise.all(['skinM', 'skinF'].map(loadDetail)).then(([sm, sf]) => {
    const skinM = mat(COL.skin, {}, 'skin'), skinFM = mat(COL.skin, {}, 'skin'), hairM = mat(['#3a2418', 0.5, 0.15, 1], { sheen: 0.6, sheenColor: new THREE.Color('#a87a5a') }, 'hair'), eyeM = mat(['#2a1a14', 0.25, 0.6, 1], {}, 'realeye'), nailM = mat(['#c99a86', 0.3, 0.5, 1], {}, 'nail');
    for (const x of [skinM, skinFM, hairM, eyeM, nailM]) { x.userData.realSkin = 1; x.userData.U.uFem = { value: 0 }; }
    [[sm, 'm'], [sf, 'f']].forEach(([sc, sx]) => { sc.updateMatrixWorld(true); const list = []; sc.traverse(x => { if (x.isMesh) list.push(x); });
      REALSK[sx] = list.map(x => { x.matrixWorld.decompose(x.position, x.quaternion, x.scale); x.removeFromParent();
        x.geometry.computeVertexNormals(); addCav(x.geometry);
        // the parts by place (the packer renames them): the hair crowns the head (wider than 1.2 dm, all above 14.5),
        // the eyes and lashes are a small piece in the face; the rest is skin
        x.geometry.computeBoundingBox(); const b = x.geometry.boundingBox, w = b.max.x - b.min.x;
        x.material = b.min.y > 14.5 && w > 1.2 ? hairM : b.min.y > 14.5 && b.max.y - b.min.y < 0.6 ? eyeM : b.max.y - b.min.y < 2 && b.max.y < 10 ? nailM : sx === 'f' ? skinFM : skinM;   // the nails: a small part at hand height
        x.userData.id = 'skin'; x.userData.realSkin = sx; x.userData.det = false; G.skin.add(x); MESHES.push(x); return x; }); });
    // owner 2026-12-24: no painted nipples on the male body ("please remove those brown things")
    nipples(skinFM, 'f', 0.19, 10.5, 12.6); skinFM.userData.U.uScalp.value = 1; maleGenitals(skinM); breastsFromSkin(skinFM); underwear(skinM, skinFM); femSkin(); applyLook();
  }).catch(e => { console.error('body: realistic skin', e); REALFAIL = true; femSkin(); });
}
// the realistic male body is a base mesh without genitals (owner, 2026-12-22: "why you removed genitals from men?").
// They are modelled here at adult proportions (flaccid penis about 9 cm long and 3 cm across, scrotum about 6 cm
// wide), smooth, in the skin's own material, set on the body's surface at the pubis (found by a ray)
// the nipples of a realistic body: each breast's apex is its front-most point on the chest (x 0.4-1.6 dm from the
// middle; on the male between 11.4 and 12.3 dm high, the 4th rib space, not the lower edge of the chest muscle); areola radius about 1.3 cm on the male, 1.9 cm on the female (owner: "add nipples")
function nipples(m, sx, ra, y0, y1) {
  const body = REALSK[sx].filter(x => x.material === m); let best = null; const v = new THREE.Vector3();
  G.skin.updateMatrixWorld(true); const toL = new THREE.Matrix4().copy(G.skin.matrixWorld).invert();
  body.forEach(x => { x.updateMatrixWorld(true); const P = x.geometry.attributes.position;
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(x.matrixWorld).applyMatrix4(toL);
      if (v.x > 0.4 && v.x < 1.6 && v.y > y0 && v.y < y1 && (!best || v.z > best.z)) best = v.clone(); } });
  if (best) m.userData.U.uNip.value.set(best.x, best.y, best.z, ra);
}
// the breasts of the reproductive system (owner, 2026-12-22: "why breasts are still look like this?"): not two
// balls but the realistic female body's own breasts, cut out of her skin (each round its apex, about 8.5 cm across
// the base, front-facing) and closed behind on the chest wall, in the colours of what is inside a breast: yellow fat
// with the pinkish milk-gland lobes through it, and the areola
function breastsFromSkin(m) {
  const body = (REALSK.f || []).filter(x => x.material === m), A = m.userData.U.uNip.value; if (!body.length || !A.w || !G.breasts) return;
  const P = [], I = [], v = new THREE.Vector3(), n = new THREE.Vector3(), nm = new THREE.Matrix3();
  body.forEach(x => { x.updateMatrix(); nm.getNormalMatrix(x.matrix); const g = x.geometry, pa = g.attributes.position, na = g.attributes.normal, ix = g.index; if (!ix || !na) return;
    const map = new Int32Array(pa.count).fill(-1);
    for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i).applyMatrix4(x.matrix); n.fromBufferAttribute(na, i).applyMatrix3(nm).normalize();
      const r = Math.hypot(Math.abs(v.x) - A.x, (v.y - A.y) * 0.95);
      // (below: the fold under the breast)
      if (r < 0.74 && v.z > A.z - 0.8 && v.y > A.y - 0.58) { map[i] = P.length / 3; P.push(v.x, v.y, v.z); } }
    for (let t = 0; t < ix.count; t += 3) { const a = map[ix.getX(t)], b = map[ix.getX(t + 1)], c = map[ix.getX(t + 2)]; if (a >= 0 && b >= 0 && c >= 0) I.push(a, b, c); } });
  if (I.length < 300) return;
  // behind: the chest wall, a flat back a little behind the breast's rim; the rim's edges joined to it
  const nf = P.length / 3, used = new Uint8Array(nf); I.forEach(i => { used[i] = 1; });
  let zb = 9; for (let i = 0; i < nf; i++) if (used[i]) zb = Math.min(zb, P[i * 3 + 2]); zb -= 0.03;
  for (let i = 0; i < nf; i++) P.push(P[i * 3], P[i * 3 + 1], zb);
  const E = new Map(), nI = I.length;
  for (let t = 0; t < nI; t += 3) { I.push(I[t] + nf, I[t + 2] + nf, I[t + 1] + nf);
    for (let k = 0; k < 3; k++) { const a = I[t + k], b = I[t + (k + 1) % 3], key = a < b ? a + ',' + b : b + ',' + a; E.set(key, E.has(key) ? null : [a, b]); } }
  E.forEach(e => { if (!e) return; const [a, b] = e; I.push(b, a, a + nf, b, a + nf, b + nf); });
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setIndex(I); geo.computeVertexNormals();
  const bm = mat('breasts', { side: THREE.DoubleSide }, 'breasts'); bm.userData.skin = true; bm.userData.realSkin = 1;
  bm.userData.U.uFem = { value: 0 }; bm.userData.breast = 1; bm.customProgramCacheKey = () => 'tissue-breast'; bm.userData.U.uNip = m.userData.U.uNip; bm.userData.U.uC2.value.set('#d98c86');
  G.breasts.children.slice().forEach(c => { G.breasts.remove(c); const k = MESHES.indexOf(c); if (k >= 0) MESHES.splice(k, 1); });
  G.breasts.updateMatrixWorld(true); G.skin.updateMatrixWorld(true);
  const me = put('breasts', geo, bm); me.applyMatrix4(new THREE.Matrix4().copy(G.breasts.matrixWorld).invert().multiply(G.skin.matrixWorld));
}
// underwear (the owner, 2026-12-22: "by default make them wear under clothes"; painted cloth "won't work"): real
// garments, each a thin shell of fabric over the realistic body. A garment is the part of the skin where its field
// f(p) > 0 (body space, dm), cut along f = 0 inside the triangles so its edges are smooth on any mesh, lifted off the
// skin by its thickness, the cups padded and smoothed over the nipples, the briefs rounded in front; the edges are
// turned under to the skin, so the cloth has a hem. Male: boxer briefs with a waistband; female: a bra and briefs.
function garment(meshes, field, o = {}) {
  // vertices by key: the mesh's own ('mesh:index') and the midpoints of split edges; each with its field value
  const P = [], N = [], F = [], I = [], key = new Map(), v = new THREE.Vector3(), n = new THREE.Vector3(), nm = new THREE.Matrix3(), res = o.res || 0.07;
  const addV = (k, x, y, z, nx, ny, nz) => { let i = key.get(k); if (i !== undefined) return i; i = P.length / 3; key.set(k, i);
    const l = Math.hypot(nx, ny, nz) || 1; P.push(x, y, z); N.push(nx / l, ny / l, nz / l); v.set(x, y, z); n.set(nx / l, ny / l, nz / l); F.push(field(v, n)); return i; };
  const mid = (a, b, kk) => addV(kk, (P[a * 3] + P[b * 3]) / 2, (P[a * 3 + 1] + P[b * 3 + 1]) / 2, (P[a * 3 + 2] + P[b * 3 + 2]) / 2, N[a * 3] + N[b * 3], N[a * 3 + 1] + N[b * 3 + 1], N[a * 3 + 2] + N[b * 3 + 2]);
  const cut = (a, b) => { const k = 'c' + Math.min(a, b) + '-' + Math.max(a, b), t = F[a] / (F[a] - F[b]), L = (j, q) => q[a * 3 + j] + (q[b * 3 + j] - q[a * 3 + j]) * t;
    return addV(k, L(0, P), L(1, P), L(2, P), L(0, N), L(1, N), L(2, N)); };
  const len = (a, b) => Math.hypot(P[a * 3] - P[b * 3], P[a * 3 + 1] - P[b * 3 + 1], P[a * 3 + 2] - P[b * 3 + 2]);
  const ek = (a, b) => 'm' + Math.min(a, b) + '-' + Math.max(a, b);
  // split every edge longer than res at its middle (the same edge is split the same way in both its triangles, so
  // no cracks), triangulate the pattern, repeat; then cut along f = 0
  const tri = (A, B, C, d) => {
    if (Math.max(F[A], F[B], F[C]) < -0.6) return;
    const V = [A, B, C], sp = [0, 1, 2].map(k => d < 6 && len(V[k], V[(k + 1) % 3]) > res), ns = sp.filter(Boolean).length;
    if (ns) { const m = [0, 1, 2].map(k => sp[k] ? mid(V[k], V[(k + 1) % 3], ek(V[k], V[(k + 1) % 3])) : -1);
      if (ns === 3) { tri(A, m[0], m[2], d + 1); tri(m[0], B, m[1], d + 1); tri(m[2], m[1], C, d + 1); tri(m[0], m[1], m[2], d + 1); return; }
      const r = ns === 1 ? sp.indexOf(true) : sp.indexOf(false);   // rotate: r is the split edge (one) or the whole edge (two)
      const P0 = V[r], P1 = V[(r + 1) % 3], P2 = V[(r + 2) % 3];
      if (ns === 1) { const q = m[r]; tri(P0, q, P2, d + 1); tri(q, P1, P2, d + 1); return; }
      const q1 = m[(r + 1) % 3], q2 = m[(r + 2) % 3];   // P1-P2 and P2-P0 split, P0-P1 whole
      tri(q1, P2, q2, d + 1); tri(P0, P1, q1, d + 1); tri(P0, q1, q2, d + 1); return; }
    const fs = [F[A], F[B], F[C]], T = V, ins = fs.map(x => x > 0), c = ins.filter(Boolean).length; if (!c) return; if (c === 3) { I.push(A, B, C); return; }
    const poly = []; for (let k = 0; k < 3; k++) { if (ins[k]) poly.push(T[k]); if (ins[k] !== ins[(k + 1) % 3]) poly.push(cut(T[k], T[(k + 1) % 3])); }
    for (let k = 1; k + 1 < poly.length; k++) I.push(poly[0], poly[k], poly[k + 1]); };
  meshes.forEach((x, mi) => { x.updateMatrix(); nm.getNormalMatrix(x.matrix); const g = x.geometry, pa = g.attributes.position, na = g.attributes.normal, ix = g.index; if (!ix || !na) return;
    const w = new THREE.Vector3(), wn = new THREE.Vector3(), id = i => { w.fromBufferAttribute(pa, i).applyMatrix4(x.matrix); wn.fromBufferAttribute(na, i).applyMatrix3(nm); return addV('p' + Math.round(w.x * 1e4) + ',' + Math.round(w.y * 1e4) + ',' + Math.round(w.z * 1e4), w.x, w.y, w.z, wn.x, wn.y, wn.z); };
    for (let t = 0; t < ix.count; t += 3) { const a = ix.getX(t), b = ix.getX(t + 1), c = ix.getX(t + 2);
      w.fromBufferAttribute(pa, a).applyMatrix4(x.matrix); if (o.y && (w.y < o.y[0] - 0.6 || w.y > o.y[1] + 0.6)) continue;
      tri(id(a), id(b), id(c), 0); } });
  const nv = P.length / 3; if (!I.length) return null;
  // neighbours, the hem (edges with one face) and the lift: thickness + padding, smoothed where o.smooth says
  const nb = Array.from({ length: nv }, () => new Set()), E = new Map();
  for (let t = 0; t < I.length; t += 3) for (let k = 0; k < 3; k++) { const a = I[t + k], b = I[t + (k + 1) % 3]; nb[a].add(b); nb[b].add(a); const kk = a < b ? a + ',' + b : b + ',' + a; E.set(kk, E.has(kk) ? null : [a, b]); }
  const L = new Float32Array(P), edge = new Uint8Array(nv); E.forEach(e => { if (e) edge[e[0]] = edge[e[1]] = 1; });
  for (let i = 0; i < nv; i++) { v.fromArray(P, i * 3); const d = (o.th || 0.014) + (o.pad ? o.pad(v) : 0); L[i * 3] += N[i * 3] * d; L[i * 3 + 1] += N[i * 3 + 1] * d; L[i * 3 + 2] += N[i * 3 + 2] * d; }
  if (o.smooth) for (let it = 0; it < (o.iter || 12); it++) { const S = L.slice();
    for (let i = 0; i < nv; i++) { if (edge[i]) continue; v.fromArray(P, i * 3); const k = o.smooth(v); if (k <= 0) continue; let sx = 0, sy = 0, sz = 0;
      nb[i].forEach(j => { sx += S[j * 3]; sy += S[j * 3 + 1]; sz += S[j * 3 + 2]; }); const m = nb[i].size || 1;
      L[i * 3] += (sx / m - S[i * 3]) * k; L[i * 3 + 1] += (sy / m - S[i * 3 + 1]) * k; L[i * 3 + 2] += (sz / m - S[i * 3 + 2]) * k; } }
  // the hem: each edge turned under, down to the skin
  const Q = Array.from(L), J = I.slice(); const under = new Map(), dn = i => { if (!under.has(i)) { under.set(i, Q.length / 3); Q.push(P[i * 3] + N[i * 3] * 0.002, P[i * 3 + 1] + N[i * 3 + 1] * 0.002, P[i * 3 + 2] + N[i * 3 + 2] * 0.002); } return under.get(i); };
  E.forEach(e => { if (!e) return; const [a, b] = e; J.push(b, a, dn(a), b, dn(a), dn(b)); });
  // the cloth's own shading follows the skin's smooth normals (the split triangles would show as facets)
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(Q, 3)); geo.setIndex(J); geo.computeVertexNormals();
  const NA = geo.attributes.normal; if (!o.smooth) for (let i = 0; i < nv; i++) if (!edge[i]) NA.setXYZ(i, N[i * 3], N[i * 3 + 1], N[i * 3 + 2]);
  return geo;
}
function fabric(col, sh = 0.9) {
  return new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.78, metalness: 0, sheen: sh, sheenRoughness: 0.5, sheenColor: new THREE.Color(col).lerp(new THREE.Color('#ffffff'), 0.35),
    side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
}
function underwear(skinM, skinFM) {
  const add = (sx, geo, mt) => { if (!geo) return; const x = new THREE.Mesh(geo, mt); x.userData.id = 'skin'; x.userData.realSkin = sx; x.userData.det = false; x.userData.gen = 3;
    G.skin.add(x); MESHES.push(x); REALSK[sx].push(x); };
  const sm = s => Math.min(1, Math.max(0, s)), ss = (a, b, x) => { const t = sm((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  // never the arms or hands. In each slice of height the arm's inner side is the innermost skin that faces the body
  // (x > 0.8 dm out, its normal pointing back in); everything from there outwards is arm
  const IN = {}, nm = new THREE.Matrix3(), v = new THREE.Vector3(), n = new THREE.Vector3();
  const slice = (sx, list) => { const t = IN[sx] = new Map(); list.forEach(x => { x.updateMatrix(); nm.getNormalMatrix(x.matrix); const pa = x.geometry.attributes.position, na = x.geometry.attributes.normal;
    for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i).applyMatrix4(x.matrix); if (Math.abs(v.x) < 0.8 || v.y < 5 || v.y > 14.5) continue; n.fromBufferAttribute(na, i).applyMatrix3(nm).normalize();
      if (n.x * Math.sign(v.x) > -0.45) continue; const k = Math.round(v.y * 10) * (v.x > 0 ? 1 : -1); t.set(k, Math.min(t.get(k) ?? 9, Math.abs(v.x))); } }); };
  const armIn = (sx, p) => { const t = IN[sx], k = Math.round(p.y * 10), s = p.x > 0 ? 1 : -1; let m = 9; for (let d = -2; d <= 2; d++) m = Math.min(m, t.get((k + d) * s) ?? 9); return m; };
  // the torso's side under the arm (facing outwards) is clothed a little past the arm's inner line; the arm's
  // own front and back are not
  // owner 2026-12-24: below the waist the test also caught the inner thighs (the hands hang there), so the briefs came out
  // ragged and half cut; under 8.6 dm only the width limit holds (the hands are farther out than lim)
  let SX = 'm'; const arm = (p, n, lim) => { const ax = Math.abs(p.x); if (p.y < 8.6) return ax > lim; const ai = armIn(SX, p), out = n.x * Math.sign(p.x);
    return ax > lim || ax > ai + 0.12 || (ax > ai - 0.03 && out < 0.55); };
  const M = (REALSK.m || []).filter(x => x.material === skinM && !x.userData.gen);
  if (M.length) { slice('m', M); SX = 'm';
    const yt = p => 8.78 + 0.1 * (1 - ss(-0.45, 0.05, p.z));
    const body = (p, n) => arm(p, n, 1.95) ? -1 : Math.min(p.y - 6.72, yt(p) - 0.25 - p.y);
    const band = (p, n) => arm(p, n, 1.95) ? -1 : Math.min(p.y - (yt(p) - 0.27), yt(p) - p.y);
    // the front of the briefs holds the genitals: a soft rounded fullness, about 2 cm at most, under the waistband
    const bulge = p => 0.2 * Math.exp(-Math.pow(p.x / 0.36, 2) - Math.pow((p.y - 7.35) / 0.42, 2)) * ss(-0.1, 0.4, p.z);
    add('m', garment(M, body, { th: 0.022, pad: bulge, y: [6.7, 9] }), fabric('#2b3140'));
    add('m', garment(M, band, { th: 0.032, y: [8.4, 9], res: 0.04 }), fabric('#b9bcc4', 0.5));
  }
  const F = (REALSK.f || []).filter(x => x.material === skinFM && !x.userData.gen), A = skinFM.userData.U.uNip.value;
  if (F.length && A.w) { slice('f', F); SX = 'f';
    const fr = p => ss(-0.45, 0.05, p.z);
    const pant = (p, n) => { const ax = Math.abs(p.x), f = fr(p); if (p.y < 8.6 ? (ax > 2.05 || (ax > 1.6 && n.x * Math.sign(p.x) < -0.25)) : arm(p, n, 1.8)) return -1;   // the hip is clothed; the hand beside it (its skin facing in) is not
      // owner 2026-12-24: "her butt should be covered... different colored panty": a high-waisted full brief, the back down
      // past the gluteal fold, the leg openings cut low at the sides
      const top = 8.98 + 0.08 * ss(0, 1.6, ax) + 0.22 * (1 - f), bot = (6.98 + 0.34 * ss(0.3, 1.7, ax)) * (1 - f) + (7.36 + 0.4 * ss(0.18, 1.5, ax)) * f;
      return Math.min(p.y - bot, top - p.y); };
    const bra = (p, n) => { if (arm(p, n, 1.9)) return -1; const ax = Math.abs(p.x), f = ss(0.35, 0.55, p.z), r = Math.hypot(ax - A.x, (p.y - A.y) * 0.95);
      const top = A.y + 0.34 + 0.26 * ss(-0.25, 0.45, ax - A.x);
      const cup = f > 0.5 ? Math.min(0.8 - r, top - p.y) : -1;
      const gore = f > 0.5 ? Math.min(0.25 - ax, p.y - (A.y - 0.7), (A.y - 0.1) - p.y) : -1;
      const bnd = Math.min(p.y - (A.y - 0.97), (A.y - 0.62) - p.y);
      const xs = A.x + 0.3 + 0.05 * ss(A.y + 0.4, 13.7, p.y), lo = p.z > 0.2 ? A.y + 0.3 : A.y - 0.7;
      const st = n.x * Math.sign(p.x) < -0.2 ? -1 : Math.min(0.055 - Math.abs(ax - xs), p.y - lo, 13.94 - p.y);
      // the side wings: from the band up to the armpit, so the sides are covered as on a real bra
      const wt = (A.y - 0.62) + 0.9 * ss(-0.45, 0.65, p.z), wing = ax > 0.45 ? Math.min(p.y - (A.y - 0.97), wt - p.y) : -1;
      return Math.max(cup, gore, bnd, st, wing); };
    // padded cups: up to 6 mm at the apex, smoothed so the nipples do not show through
    const pad = p => { const r = Math.hypot(Math.abs(p.x) - A.x, (p.y - A.y) * 0.95); return p.z > A.z - 0.9 ? 0.06 * Math.max(0, 1 - r / 0.8) : 0; };
    const smo = p => Math.hypot(Math.abs(p.x) - A.x, (p.y - A.y) * 0.95) < 0.6 ? 0.6 : 0;
    add('f', garment(F, bra, { th: 0.024, pad, smooth: smo, iter: 20, y: [11, 14] }), fabric('#3d5f73'));
    add('f', garment(F, pant, { th: 0.045, res: 0.05, y: [6.7, 9.5] }), fabric('#3d5f73'));
  }
}
function maleGenitals(skinM) {
  const body = (REALSK.m || []).filter(x => x.material === skinM); if (!body.length) return;
  G.skin.updateMatrixWorld(true); const toL = new THREE.Matrix4().copy(G.skin.matrixWorld).invert(), toW = G.skin.matrixWorld;
  const ray = new THREE.Raycaster(), surf = (x, y) => { const o = new THREE.Vector3(x, y, 6).applyMatrix4(toW), d = new THREE.Vector3(0, 0, -1).transformDirection(toW);
    ray.set(o, d); const h = ray.intersectObjects(body, false)[0]; return h ? h.point.applyMatrix4(toL).z : null; };
  const yb = 7.5, zs = surf(0, yb); if (zs === null) return;
  const zl = surf(0, yb - 0.45) ?? zs - 0.12;
  // the penis: rings along a hanging curve; the shaft, then the glans a little wider with a soft rim, closed at the tip
  // (owner, 2026-12-22: "why it is disconnected"): it starts inside the body with a wide root that melts into the
  // pubic skin, and hangs down in front of the scrotum instead of curving out
  const C = new THREE.CatmullRomCurve3([new THREE.Vector3(0, yb + 0.1, zs - 0.2), new THREE.Vector3(0, yb - 0.02, zs + 0.03), new THREE.Vector3(0, yb - 0.24, zs + 0.13), new THREE.Vector3(0, yb - 0.56, zs + 0.15), new THREE.Vector3(0, yb - 0.8, zs + 0.11)]);
  const NS = 48, NR = 28, R = t => t < 0.2 ? 0.135 + 0.09 * Math.pow(1 - t / 0.2, 2) : t < 0.72 ? 0.135 : t < 0.76 ? 0.135 + (t - 0.72) / 0.04 * 0.022 : 0.157 * Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.76) / 0.24, 2.2)));
  const fr = C.computeFrenetFrames(NS, false), P = [], I = [];
  for (let a = 0; a <= NS; a++) { const t = a / NS, c = C.getPointAt(t), r = Math.max(R(t), 0.004);
    for (let b = 0; b < NR; b++) { const th = b / NR * Math.PI * 2, n = fr.normals[a], bi = fr.binormals[a];
      P.push(c.x + r * (Math.cos(th) * n.x + Math.sin(th) * bi.x), c.y + r * (Math.cos(th) * n.y + Math.sin(th) * bi.y), c.z + r * (Math.cos(th) * n.z + Math.sin(th) * bi.z)); } }
  for (let a = 0; a < NS; a++) for (let b = 0; b < NR; b++) { const q = a * NR + b, w = a * NR + (b + 1) % NR; I.push(q, w, q + NR, w, w + NR, q + NR); }
  const tip = P.length / 3, e = C.getPointAt(1); P.push(e.x, e.y, e.z); for (let b = 0; b < NR; b++) I.push(NS * NR + b, NS * NR + (b + 1) % NR, tip);
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); pg.setIndex(I); pg.computeVertexNormals();
  // the scrotum: two testes under one skin, a soft crease (the raphe) down the middle, hanging behind the penis
  const sg = new THREE.SphereGeometry(1, 64, 48), sp = sg.attributes.position, v = new THREE.Vector3();
  for (let k = 0; k < sp.count; k++) { v.fromBufferAttribute(sp, k);
    const lobe = Math.exp(-Math.pow((Math.abs(v.x) - 0.5) / 0.45, 2)) * Math.max(0, -v.y);
    v.set(v.x * 0.29, v.y * 0.3 - 0.07 * lobe, v.z * 0.24 - 0.035 * Math.exp(-Math.pow(v.x / 0.12, 2)) * Math.max(0, v.z));
    sp.setXYZ(k, v.x, v.y, v.z); }
  sg.computeVertexNormals(); sg.translate(0, yb - 0.46, Math.max(zl, zs - 0.25) + 0.02);
  [[pg, 1], [sg, 1]].forEach(([g, k]) => { addCav(g); const x = new THREE.Mesh(g, skinM); x.userData.id = 'skin'; x.userData.realSkin = 'm'; x.userData.det = false; x.userData.gen = k;
    G.skin.add(x); MESHES.push(x); REALSK.m.push(x); });
}
// the skin shown: the realistic body (owner's choice) over the skeleton, but in the see-through view the atlas's own skin
// (BodyParts3D), made around this skeleton, so the glass shell holds the bones exactly (owner, 2026-12-23: the realistic
// body, its legs set wider than the atlas's, read as four legs through the glass)
function femSkin() {
  // the atlas skin is only the see-through shell; the solid body waits for the realistic one, with a note, instead of
  // showing the bald stand-in (owner 2027-01-01: its white eyes, no hair, the painted nipples, "where is female")
  const f = FEM.value >= 0.5, atlas = ST.mode === 'glass' || REALFAIL, wait = !atlas && !REALSK.m && G.skin.visible && G.skin.children.length > 0;
  let wn = document.getElementById('skwait'); if (wait && !wn) { wn = document.createElement('div'); wn.id = 'skwait'; wn.className = 'skwait'; (document.getElementById('stage') || document.body).appendChild(wn); }
  if (wn) { wn.hidden = !wait; wn.textContent = L[LANG].skload; }
  if (atlas && FEM.value > 0 && SKP.length) SKP.splice(0).forEach(m => (femGroin(m) || []).forEach(x => { x.material = m.material; x.userData.t = m.userData.t; G.skin.add(x); MESHES.push(x); }));
  G.skin.children.forEach(x => { x.visible = x.userData.realSkin ? !atlas && (x.userData.realSkin === 'f') === f && (!x.userData.gen || (x.userData.gen === 3) === ST.wear) : atlas; });
  if (atlas) SKF.forEach(([m, fm, p]) => { m.visible = !f; fm.visible = p.visible = f; });
}
const FG = { x: 0.45, y0: 5.9, y1: 8.0, z: -0.7, it: 1500, mv: 0.06, grow: 1, pit: 300, dome: 0.08 };   // the groin region (body dm), the moved limit, the passes
const TMATS = {};   // organ~tissue -> material
function tmat(id, t) {
  const key = t ? id + '~' + t : id;
  if (!TMATS[key]) TMATS[key] = id.startsWith('ctx_') ? mat(id === 'ctx_rep' ? ['#c98a86', 0.5, 0.3, 1] : t === 'tendon' ? LOOK.tendon : 'musc', {}, t === 'tendon' ? 'tendon' : id === 'ctx_rep' ? '' : 'musc')
    : mat(COL[id] || (ORG[id] && ORG[id].sys === 'musc' ? 'musc' : 'bone'), {}, ORG[id] && ORG[id].sys === 'musc' && !TIS[key] ? 'musc' : key);
  if (!TMATS[key].userData.mk) { TMATS[key].userData.mk = 1; TMATS[key].userData.musc = id.startsWith('ctx_') ? id !== 'ctx_rep' : !!(ORG[id] && ORG[id].sys === 'musc'); }
  return TMATS[key];
}
function organ(id) {
  if (!G[id]) { const g = new THREE.Group(); g.userData = { id, m: tmat(id, '') }; G[id] = g; ROOT.add(g); }
  return G[id];
}
function put(id, geo, m) {
  addCav(geo);
  const g = organ(id), me = new THREE.Mesh(geo, m || g.userData.m); me.userData.id = id; g.add(me); MESHES.push(me); return me;
}
D.org.forEach(o => organ(o.id));

// --- the models: one script per pack (works on file:// in the Android app too), meshopt-compressed GLB inside ---
const PACK = {}, LOADED = new Set();
const packOf = id => id === 'skin' ? 'skin' : ORG[id] && ORG[id].sys === 'musc' ? 'musc' : 'core';
const LOADER = new GLTFLoader(); LOADER.setMeshoptDecoder(MeshoptDecoder);
function loadPack(name) {
  if (PACK[name]) return PACK[name];
  return PACK[name] = new Promise((ok, no) => {
    if (window.MQBODY && window.MQBODY[name]) return ok();
    const s = document.createElement('script'); s.src = `bio/${name}.js`; s.onload = ok; s.onerror = no; document.head.appendChild(s);
  }).then(async () => {
    await MeshoptDecoder.ready;
    for (const b64 of window.MQBODY[name]) {
      const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
      const gl = await new Promise((r, j) => LOADER.parse(bin.buffer, '', r, j));
      addModel(gl.scene);
    }
    delete window.MQBODY[name]; LOADED.add(name);
    if (name === 'core') { const l = $('load'); if (l) l.remove(); }
    if (name === 'core') afterCore();
    if (name === 'skin') realSkins();
    applyLook();
  }).catch(e => { console.error('body: could not load', name, e); });
}
function addModel(root) {
  root.updateMatrixWorld(true);
  const list = []; root.traverse(m => { if (m.isMesh) list.push(m); });
  for (const m of list) {
    let p = m, id = null, t = ''; while (p && !id) { const [a, b = ''] = p.name.split('~'); if (ORG[a] || /^ctx_/.test(a)) { id = a; t = b; } p = p.parent; }
    if (!id) continue;
    m.matrixWorld.decompose(m.position, m.quaternion, m.scale); m.removeFromParent();
    if (!m.geometry.attributes.normal) m.geometry.computeVertexNormals();
    addCav(m.geometry);
    if (id.startsWith('ctx_')) { const sys = id === 'ctx_rep' ? 'rep' : 'musc';
      m.material = tmat(id, t);
      CTX[id] = CTX[id] || { sys, list: [] }; CTX[id].list.push(m); ROOT.add(m); continue; }
    m.material = tmat(id, t); m.userData.id = id; m.userData.t = t; G[id].add(m); MESHES.push(m);
    if (id === 'skin') { SKP.push(m); femSkin(); } else lodLater(m);
  }
}
// smooth on slow devices (owner, 2026-12-23: "the 3D body overview is very laggy"): every large model also gets a light
// copy (meshoptimizer: about a third of its triangles, the shape kept within half a percent of its size; the same vertices,
// only a new index), made a few at a time while the page is idle. The light copies are drawn while the whole body is in
// view or the body is being turned; the full models when you come close or choose an organ
const LOD = { q: [], list: [], lo: false, busy: false };
function lodLater(m) { if (m.geometry.index && m.geometry.index.count > 9000 && !m.geometry.morphAttributes.position) { LOD.q.push(m); lodRun(); } }
function lodRun() {
  if (LOD.busy || !LOD.q.length) return; LOD.busy = true;
  const idle = window.requestIdleCallback || (f => setTimeout(() => f({ timeRemaining: () => 8 }), 30));
  MeshoptSimplifier.ready.then(() => idle(function step(dl) {
    while (LOD.q.length && dl.timeRemaining() > 4) { const m = LOD.q.shift(), g = m.geometry, P = g.attributes.position, f = new Float32Array(P.count * 3);
      for (let i = 0; i < P.count; i++) { f[3 * i] = P.getX(i); f[3 * i + 1] = P.getY(i); f[3 * i + 2] = P.getZ(i); }
      try { const ix = g.index.array, [out] = MeshoptSimplifier.simplify(ix, f, 3, Math.floor(ix.length * 0.33 / 3) * 3, 0.005);
        if (out.length < ix.length * 0.8) { const lo = new THREE.BufferGeometry(); for (const k in g.attributes) lo.setAttribute(k, g.attributes[k]);
          lo.setIndex(new THREE.BufferAttribute(ix.BYTES_PER_ELEMENT === 2 ? new Uint16Array(out) : out, 1)); g.computeBoundingSphere(); g.computeBoundingBox(); lo.boundingSphere = g.boundingSphere; lo.boundingBox = g.boundingBox;
          m.userData.hi = g; m.userData.lo = lo; LOD.list.push(m); if (LOD.lo) m.geometry = lo; } } catch (e) { console.warn('body: lod', e); } }
    if (LOD.q.length) idle(step); else LOD.busy = false; }));
}
function lodSet(lo) { if (LOD.lo === lo) return; LOD.lo = lo; LOD.list.forEach(m => { m.geometry = lo ? m.userData.lo : m.userData.hi; }); DRAW.dirty = true; }
// heartbeat and breathing: scale the heart about its centre and the lungs about their tops
const ANIM = {};
function pivot(id, anchor) {
  const g = G[id], b = new THREE.Box3(); g.children.forEach(c => b.expandByObject(c)); if (b.isEmpty()) return null;
  const c = b.getCenter(V(0, 0, 0)); if (anchor === 'top') c.y = b.max.y;
  const pv = new THREE.Group(); pv.position.copy(c); g.add(pv);
  [...g.children].filter(ch => ch !== pv).forEach(ch => { ch.position.sub(c); pv.add(ch); });
  pv.updateMatrixWorld(true);   // at once, so a model fitted to this organ before the next frame sees it in place
  return pv;
}
function afterCore() {
  ANIM.heart = pivot('heart'); ANIM.lungs = ['lungR', 'lungL'].map(id => pivot(id, 'top')).filter(Boolean);
  ANIM.dia = G.diaphragm; ANIM.ready = true;
  realEyes(); loadBoneTex(); realOrgans();
}
// the eyeballs of the anatomy data are plain white balls: the realistic eye model (iris, veins) takes their place, one per
// side, sized to each eyeball. The plain ball stays as an invisible target for picking.
// --- the realistic organs inside the whole body: the artists' models (the close-ups) take the place of the anatomy
// meshes, fitted to the box of those meshes (a little stretched per axis, at most ±20 %), so every organ sits where the
// anatomy puts it. The anatomy meshes stay as invisible targets for picking. Loaded one after another after the body.
// fit: organs whose box the model fills; show: parts kept; parts: [part, organ that holds it]; ry: turn; sex: only then
const REAL = [
  { f: 'heart', fit: ['heart'] },
  { f: 'lungs', fit: ['lungR', 'lungL', 'trachea', 'bronchi'], shrink: 0.94, hide: ['lungR', 'lungL', 'bronchi', 'trachea'] },
  { f: 'liver', fit: ['liver', 'gallbladder'], show: /liver|gallbladder/, parts: [[/gallbladder/, 'gallbladder']], ry: Math.PI / 2 },
  { f: 'stomach', fit: ['stomach'] },
  { f: 'intestine', fit: ['smallint', 'largeint'], parts: [[/Tunntarm/, 'smallint'], [/Tjocktarm/, 'largeint']] },
  { f: 'brain', fit: ['cerebrum', 'cerebellum'], parts: [[/Cerebllum/, 'cerebellum']] },
  { f: 'uterus', fit: ['uterus', 'ovaries', 'tubes'], sex: 'f' } ];
const REALDONE = new Set();
const hostOf = id => id === 'heart' && ANIM.heart || id === 'lungR' && ANIM.lungs && ANIM.lungs[0] || G[id];
// put mesh o under host keeping exactly where it is now: the transform goes into a copy of the geometry (a stretched
// parent over turned parts is a shear, which position/rotation/scale alone cannot hold)
function bakeInto(o, host) {
  host.updateMatrixWorld(true);
  const M = new THREE.Matrix4().copy(host.matrixWorld).invert().multiply(o.matrixWorld), g = new THREE.BufferGeometry();
  for (const [k, a] of Object.entries(o.geometry.attributes)) {
    const f = new Float32Array(a.count * a.itemSize), v = new THREE.Vector4();
    for (let i = 0; i < a.count; i++) for (let c = 0; c < a.itemSize; c++) f[i * a.itemSize + c] = a.getComponent(i, c);
    g.setAttribute(k, new THREE.BufferAttribute(f, a.itemSize));
  }
  if (o.geometry.index) g.setIndex(o.geometry.index.clone());
  g.applyMatrix4(M); g.computeBoundingBox(); g.computeBoundingSphere();
  if (M.determinant() < 0 && g.index) { const I = g.index.array; for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } }
  o.geometry = g; o.removeFromParent(); o.position.set(0, 0, 0); o.quaternion.identity(); o.scale.set(1, 1, 1); host.add(o);
}
function ghost(m) {   // an anatomy mesh that only catches the pointer now
  m.material = m.material.clone(); m.material.userData = {}; m.material.onBeforeCompile = () => {}; m.material.colorWrite = false; m.material.depthWrite = false; m.userData.ghost = true;
}
async function realOrgans() {
  for (const d of REAL) {
    if (REALDONE.has(d.f) || (d.sex && d.sex !== ST.sex)) continue;
    REALDONE.add(d.f);
    let sc; try { sc = (await loadDetail(d.f)).clone(true); } catch (e) { continue; }
    const keep = o => !d.show || d.show.test(o.name) || d.show.test(o.parent ? o.parent.name : '');
    sc.rotation.set(0, d.ry || 0, 0); sc.position.set(0, 0, 0); sc.scale.setScalar(1); sc.updateMatrixWorld(true);
    const meshes = []; sc.traverse(o => { if (o.isMesh && keep(o)) meshes.push(o); });
    const mb = new THREE.Box3(); meshes.forEach(o => mb.expandByObject(o));
    ROOT.updateMatrixWorld(true);   // the heart's pivot may be new and not drawn yet: without this the model lands at the feet (owner's screenshot)
    const tb = new THREE.Box3(); d.fit.forEach(id => G[id] && G[id].traverse(o => { if (o.isMesh && !o.userData.real) tb.expandByObject(o); }));
    if (mb.isEmpty() || tb.isEmpty()) continue;
    const ms = mb.getSize(V(0, 0, 0)), ts = tb.getSize(V(0, 0, 0));
    let k = [ts.x / ms.x, ts.y / ms.y, ts.z / ms.z]; const avg = Math.cbrt(k[0] * k[1] * k[2]);
    k = k.map(v => Math.min(avg * 1.2, v) * (d.shrink || 1));   // never wider than the anatomy on any axis
    if (Math.abs(Math.sin(d.ry || 0)) > 0.7) k = [k[2], k[1], k[0]];   // the model's own x and z are turned
    sc.scale.set(...k); sc.updateMatrixWorld(true);
    const b2 = new THREE.Box3(); meshes.forEach(o => b2.expandByObject(o));
    sc.position.add(tb.getCenter(V(0, 0, 0)).sub(b2.getCenter(V(0, 0, 0)))); sc.updateMatrixWorld(true);
    // the anatomy meshes of these organs become pointer targets only
    (d.hide || d.fit).forEach(id => G[id] && G[id].traverse(o => { if (o.isMesh && !o.userData.real && !o.userData.ghost) ghost(o); }));
    const hostScale = [ANIM.heart, ...(ANIM.lungs || [])].filter(Boolean).map(h => [h, h.scale.x]);
    hostScale.forEach(([h]) => { h.scale.setScalar(1); h.updateMatrixWorld(true); });
    meshes.forEach(o => {
      const part = (d.parts || []).find(([re]) => re.test(o.name) || re.test(o.parent ? o.parent.name : '')), id = part ? part[1] : d.fit[0];
      o.material = o.material.clone(); o.material.envMapIntensity = 0.85; femHook(o.material); o.userData.real = true; o.userData.id = id;
      bakeInto(o, hostOf(id));
    });
    hostScale.forEach(([h, v]) => h.scale.setScalar(v));
    applyLook();
  }
}
function realEyes() {
  const balls = G.eye.children.filter(m => m.isMesh && !m.userData.t); if (!balls.length) return;
  loadDetail('eye').then(sc => {
    const b = new THREE.Box3(); balls.forEach(m => b.expandByObject(m)); const c = b.getCenter(V(0, 0, 0));
    [-1, 1].forEach(sd => {
      const half = new THREE.Box3(V(sd < 0 ? b.min.x : c.x, b.min.y, b.min.z), V(sd < 0 ? c.x : b.max.x, b.max.y, b.max.z));
      // the eyeballs only: the half-box of the pair, shrunk to the ball itself
      const hb = new THREE.Box3(), v = V(0, 0, 0);
      balls.forEach(ball => { const pos = ball.geometry.attributes.position; ball.updateMatrixWorld(true);
        for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(ball.matrixWorld); if (half.containsPoint(v)) hb.expandByPoint(v); } });
      if (hb.isEmpty()) return;
      const e = sc.clone(true), eb = new THREE.Box3().setFromObject(e), es = eb.getSize(V(0, 0, 0)), hs = hb.getSize(V(0, 0, 0));
      const k = Math.max(hs.x, hs.y, hs.z) / Math.max(es.x, es.y, es.z); e.scale.multiplyScalar(k); e.updateMatrixWorld(true);
      const ec = new THREE.Box3().setFromObject(e).getCenter(V(0, 0, 0)); e.position.sub(ec).add(hb.getCenter(V(0, 0, 0)));
      e.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); femHook(m.material); m.userData.id = 'eye'; } });
      G.eye.add(e);
    });
    balls.forEach(ball => { ball.material = ball.material.clone(); ball.material.userData.U = null; ball.material.colorWrite = false; ball.material.depthWrite = false; });
    applyLook();
  }).catch(() => {});
}
// bone: a real bone surface (a tile from the scanned skull of the close-ups) projected from three sides (triplanar)
function loadBoneTex() {
  new Promise((ok, no) => { if (window.MQBONE) return ok(); const s = document.createElement('script'); s.src = 'bio/bone.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); })
    .then(() => { const im = new Image(); im.onload = () => { BONETEX.image = im; BONETEX.needsUpdate = true; MATS.forEach(m => { if (m.userData.bone) m.userData.U.uTexK.value = 1; }); }; im.src = window.MQBONE; })
    .catch(() => {});
}

// --- realistic close-ups: when an organ is chosen, a textured model made by an artist (Sketchfab, CC BY 4.0) is shown
// in its place, sized to the anatomy mesh. The files are bio/detail/<f>.js, loaded the first time they are needed.
const SKULL_RY = 0;
const CREDIT = {
  heart: ['Realistic Human Heart', 'neshallads', 'realistic-human-heart-3f8072336ce94d18b3d0d055a1ece089'],
  brain: ['Brain Realistic FREE', 'darklord3d', 'brain-realistic-free-756bc05dd59e4f3ca1a93ffcc57a8994'],
  lungs: ['Realistic Human Lungs', 'neshallads', 'realistic-human-lungs-ce09f4099a68467880f46e61eb9a3531'],
  stomach: ['Realistic Stomach', 'Brain Diagno', 'realistic-stomach-07859d72489d4f818e508b3738ab7449'],
  eye: ['Human Eye', 'albindristig', 'human-eye-b42d09ed18034063a528d9b1a2a9654a'],
  liver: ['Human liver and gallbladder', 'ElliotSS', 'human-liver-and-gallbladder-6c4e9bd0d49f4828b804259330c0c6c4'],
  intestine: ['Small and large intestine', 'antonia.sundberg', 'small-and-large-intestine-8a1ca8e3ca224cdeb9264674416bde38'],
  kidney: ['Kidney', 'cgmac', 'kidney-686992c2a7fb456eaa8997b0366f4062'],
  kidneys2: ['Human Kidney', 'neshallads', 'human-kidney-e1476ceb1e3b4412af5418eee9c5ed08'],
  breast: ['Human Female Breast Anatomy', 'docjana', 'human-female-breast-anatomy-e521ddef44924d67a612d41764779505'],
  uterus: ['Uterus', 'Beste Zengin', 'uterus-0c543295600d4feaa3bf723cc1bb1730'],
  pancreas: ['Pancreas', 'CAPTAAINRO', 'pancreas-393c64c5d3644a5ea9a598354ce6e749'],
  mouth: ['Human mouth detailed', 'Mince', 'human-mouth-detailed-522eda0ec0e3413a914b1b298a791320'],
  diaphragm: ['Human Diaphragm', 'Devden', 'human-diaphragm-b62b76467c6948fbb735c78c0c428d65'],
  skull: ['Skull', 'Diego Luján García', 'skull-9118b734cc904d2db5b967a2c1b409f7'],
  spine: ['The human spinal column', 'scratchi 3D', 'the-human-spinal-column-bcd9eee09ce044ef98a69c315aa792e2'],
  ear: ['Ear anatomy', 'maryswet9', 'ear-anatomy-da5b25e8ef0245658d573f3e44fc8eba'] };
// organ -> model file, the organs whose size it takes (ref), the parts to show (only), a turn to face the viewer (ry)
const DETAIL = { heart: { f: 'heart' }, cerebrum: { f: 'brain', ref: ['cerebrum', 'cerebellum'], only: /Lobe_Lobe/ },
  cerebellum: { f: 'brain', ref: ['cerebrum', 'cerebellum'], only: /Cerebllum/ },
  lungR: { f: 'lungs', ref: ['lungR', 'lungL'], hl: /part02/, pl: [-1, 0, 0, 0, 0, 0] }, lungL: { f: 'lungs', ref: ['lungR', 'lungL'], hl: /part02/, pl: [1, 0, 0, 0, 0, 0] },
  bronchi: { f: 'lungs', ref: ['lungR', 'lungL'], hl: /part01/, pl: [0, -1, 0, 0, 0.165, 0] }, trachea: { f: 'lungs', ref: ['lungR', 'lungL'], hl: /part01/, pl: [0, 1, 0, 0, 0.165, 0] }, stomach: { f: 'stomach' }, eye: { f: 'eye', one: true },
  liver: { f: 'liver', ry: Math.PI / 2 }, gallbladder: { f: 'liver', ref: ['liver'], ry: Math.PI / 2 },
  smallint: { f: 'intestine', ref: ['smallint', 'largeint'], only: /Tunntarm/ }, largeint: { f: 'intestine', ref: ['smallint', 'largeint'], only: /Tjocktarm/ },
  kidneys: { f: 'kidneys2' }, uterus: { f: 'uterus' }, breasts: { f: 'breast', one: true, ry: -Math.PI, ghost: /Body|Julie/, side: 1, k: 1.9 },
  pancreas: { f: 'pancreas', wet: 1 }, tongue: { f: 'mouth', ref: ['teeth'] }, teeth: { f: 'mouth', ref: ['teeth'] },
  diaphragm: { f: 'diaphragm' }, skull: { f: 'skull', ref: ['skull', 'mandible'], ry: SKULL_RY },
  ear: { f: 'ear', one: true }, spine: { f: 'spine', only: /Atlas|Axis|_[CTL]\d\d_|Sacrum|Intervertabral/ } };
const DET = new THREE.Group(); DET.visible = false; ROOT.add(DET);
const DETF = {};   // file -> Promise of the model's scene
function loadDetail(f) {
  if (DETF[f]) return DETF[f];
  return DETF[f] = new Promise((ok, no) => {
    if (window.MQDETAIL && window.MQDETAIL[f]) return ok();
    const s = document.createElement('script'); s.src = `bio/detail/${f}.js`; s.onload = ok; s.onerror = no; document.head.appendChild(s);
  }).then(async () => {
    await MeshoptDecoder.ready;
    const bin = Uint8Array.from(atob(window.MQDETAIL[f]), c => c.charCodeAt(0)); delete window.MQDETAIL[f];
    const gl = await new Promise((r, j) => LOADER.parse(bin.buffer, '', r, j));
    gl.scene.traverse(m => { if (m.isMesh) { m.userData.det = true; if (m.material) m.material.envMapIntensity = 0.8; } });
    return gl.scene;
  });
}
function showDetail(id) {   // put the close-up of organ id on the stage (null: none)
  DET.visible = false; DET.userData.id = null; DET.clear();
  const d = id && DETAIL[id]; if (!d) return Promise.resolve(false);
  return loadDetail(d.f).then(sc => {
    if (ST.sel !== id || !ST.focus || ST.focus.kind !== 'organ') return false;
    DET.clear(); const m = sc; m.rotation.set(0, d.ry || 0, 0); m.position.set(0, 0, 0); m.scale.setScalar(1);
    const gh = []; m.traverse(o => { if (o.userData.gh) gh.push(o); else if (o.isMesh && o.userData.m0) { o.material = o.userData.m0; } }); gh.forEach(o => o.parent.remove(o));
    m.traverse(o => { if (o.isMesh) o.visible = !d.only || d.only.test(o.name) || d.only.test(o.parent && o.parent.name || ''); });
    m.updateMatrixWorld(true);
    // size: as large as the anatomy mesh of the organ(s) it stands for (for a pair, one of the two); place: on that organ
    const sizeOf = o => o.isMesh && o.visible && !(d.ghost && d.ghost.test(o.name)), all = new THREE.Box3(), ref = new THREE.Box3(); m.traverse(o => { if (sizeOf(o)) all.expandByObject(o); });
    (d.ref || [id]).forEach(r => G[r] && G[r].children.length && ref.expandByObject(G[r]));
    if (ref.isEmpty()) return false;
    const rs = ref.getSize(V(0, 0, 0)), ms = all.getSize(V(0, 0, 0));
    const k = (d.one ? Math.max(rs.y, rs.z) : Math.max(rs.x, rs.y, rs.z)) / Math.max(ms.x, ms.y, ms.z);
    m.scale.setScalar(k * (d.k || 1)); m.updateMatrixWorld(true);
    const vis = new THREE.Box3(); m.traverse(o => { if (sizeOf(o)) vis.expandByObject(o); });
    const c = (vis.isEmpty() ? all : vis).getCenter(V(0, 0, 0)), rc = ref.getCenter(V(0, 0, 0));
    if (d.one) rc.x = center(id).x;
    if (d.side) { const bb = new THREE.Box3(); G[id].children.forEach(ch => { const b = new THREE.Box3().setFromObject(ch); if (!b.isEmpty() && b.getCenter(V(0, 0, 0)).x * d.side > 0) bb.union(b); }); if (!bb.isEmpty()) rc.copy(bb.getCenter(V(0, 0, 0))); }
    m.position.sub(c).add(rc); DET.add(m); DET.updateMatrixWorld(true); DET.userData.id = id; DET.userData.k = 1; DET.visible = true;
    detSplit(m, d);
    applyLook(); return true;
  }).catch(e => { console.error('body: no close-up for', id, e); return false; });
}

// the chosen part of a model shared by several organs (the windpipe in the lungs' model, one lung of two) is lit; the rest is a ghost
function ghostMat(m0, cp) { const g = m0.clone(); g.transparent = true; g.opacity = 0.14; g.depthWrite = false; if (g.emissive) g.emissive.set('#000'); g.clippingPlanes = cp || null; return g; }
function detSplit(m, d) {
  const meshes = []; m.traverse(o => { if (o.isMesh && o.visible) meshes.push(o); });
  meshes.forEach(o => { if (!o.userData.m0) o.userData.m0 = o.material; });
  if (d.wet) meshes.forEach(o => { const w = o.userData.m0.clone(); w.roughness = 0.32; if ('clearcoat' in w) { w.clearcoat = 0.6; w.clearcoatRoughness = 0.25; } w.envMapIntensity = 1.3; o.material = w; });
  if (d.ghost) meshes.forEach(o => { if (d.ghost.test(o.name)) o.material = ghostMat(o.userData.m0); });
  if (!d.hl) return;
  let P = null;
  if (d.pl) { const n = new THREE.Vector3(d.pl[0], d.pl[1], d.pl[2]).applyQuaternion(m.getWorldQuaternion(new THREE.Quaternion())).normalize();
    const pt = m.localToWorld(new THREE.Vector3(d.pl[3], d.pl[4], d.pl[5])); P = new THREE.Plane().setFromNormalAndCoplanarPoint(n, pt); }
  meshes.forEach(o => {
    if (!d.hl.test(o.name)) { o.material = ghostMat(o.userData.m0); return; }
    if (!P) return;
    const lit = o.userData.m0.clone(); lit.clippingPlanes = [P]; if (lit.emissive) { lit.emissive.set('#ffd2b0'); lit.emissiveIntensity = 0.12; } o.material = lit;
    const back = new THREE.Mesh(o.geometry, ghostMat(o.userData.m0, [P.clone().negate()])); back.userData.gh = 1; back.userData.det = true; o.add(back); });
}

// --- landmarks measured from the meshes (s = +1 the person's left, -1 the right) ---
const LM = s => ({ S: V(s * 1.67, 13.29, -0.25), E: V(s * 2.1, 10.51, -0.35), W: V(s * 2.53, 8.23, 0.11), F: V(s * 2.76, 6.69, 0.84),
  H: V(s * 0.76, 8.19, -0.07), K: V(s * 0.74, 4.19, -0.33), A: V(s * 0.72, 0.7, -0.4), T: V(s * 0.82, 0, 1.15) });
const CANAL = [[15.02, -0.16], [14.6, -0.26], [14.2, -0.27], [13.8, -0.36], [13.4, -0.52], [13.0, -0.63], [12.6, -0.69], [12.2, -0.7],
  [11.8, -0.66], [11.4, -0.58], [11.0, -0.46], [10.6, -0.37], [10.3, -0.31]].map(([y, z]) => V(0, y, z));

// --- joints: the capsule around each joint, see-through so the bone ends show ---
sides(s => { const { S, E, H, K } = LM(s);
  put('shoulderj', ellGeo(S.clone().add(V(-s * 0.08, -0.08, 0.05)), [0.26, 0.24, 0.26]));
  put('elbowj', ellGeo(E.clone().add(V(0, -0.05, 0.05)), [0.22, 0.17, 0.18]));
  put('hipj', ellGeo(H.clone().add(V(s * 0.05, 0, 0)), [0.26, 0.25, 0.26]));
  put('kneej', ellGeo(K.clone().add(V(0, 0.02, 0.12)), [0.3, 0.24, 0.27])); });

// --- spinal cord and nerves ---
const SPC = new THREE.CatmullRomCurve3(CANAL);
put('spinalcord', vtube(CANAL, t => 0.075 + 0.02 * Math.exp(-Math.pow((t - 0.25) / 0.08, 2)) + 0.015 * Math.exp(-Math.pow((t - 0.85) / 0.06, 2)) - 0.04 * Math.max(0, t - 0.93) / 0.07, 90, 12));
for (let k = -2; k <= 2; k++) put('spinalcord', vtube([V(0, 10.35, -0.31), V(k * 0.03, 9.9, -0.36), V(k * 0.06, 9.4, -0.45), V(k * 0.09, 9.0, -0.62)], 0.018, 20, 6));   // cauda equina
const NERVE_P = [];   // nerve curves, for the nerve-signal animation
sides(s => { const { S, E, W, F, H, K, A, T } = LM(s);
  const arm = [V(0, 13.75, -0.45), V(s * 0.6, 13.55, -0.2), V(s * 1.25, 13.0, -0.12), V(s * 1.78, 12.0, -0.12), V(s * 1.98, 10.55, -0.22), V(s * 2.3, 9.3, 0.0), V(s * 2.5, 8.25, 0.22), V(s * 2.66, 7.3, 0.55)];
  const legN = [V(0, 9.55, -0.55), V(s * 0.38, 8.9, -0.82), V(s * 0.72, 8.0, -0.58), V(s * 0.76, 6.0, -0.62), V(s * 0.74, 4.3, -0.72), V(s * 0.7, 2.5, -0.66), V(s * 0.74, 0.75, -0.55), V(s * 0.8, 0.2, 0.4)];
  put('nerves', vtube(arm, 0.045, 80, 8)); put('nerves', vtube(legN, t => 0.065 - 0.03 * t, 90, 8));
  put('nerves', vtube([V(s * 0.3, 9.3, -0.2), V(s * 0.55, 8.7, 0.25), V(s * 0.74, 7.9, 0.32), V(s * 0.72, 6.3, 0.15)], 0.035, 30, 8));   // femoral
  for (let i = 0; i < 6; i++) { const y = 12.8 - i * 0.42, z = -0.68 + i * 0.05;
    put('nerves', vtube([V(s * 0.12, y, z), V(s * 0.75, y - 0.05, z - 0.15), V(s * 1.15, y - 0.3, -0.1), V(s * 0.95, y - 0.55, 0.55), V(s * 0.45, y - 0.7, 0.8)], 0.014, 30, 5)); }
  put('nerves', vtube([V(s * 0.85, 15.05, -0.05), V(s * 0.72, 15.1, 0.3), V(s * 0.55, 15.35, 0.62)], 0.018, 16, 6));   // facial
  put('nerves', vtube([V(s * 0.72, 15.1, 0.3), V(s * 0.5, 14.75, 0.62)], 0.014, 10, 6));
  NERVE_P.push(new THREE.CatmullRomCurve3(arm), new THREE.CatmullRomCurve3(legN)); });

// --- tongue, throat, salivary glands, tonsils ---
put('tongue', deform(ellGeo(V(0, 0, 0), [0.21, 0.1, 0.32]), v => {
  v.x *= 1 - 0.45 * Math.max(0, v.z / 0.32);                                  // narrow tip
  if (v.z < 0) v.y -= 0.9 * v.z * v.z;                                         // the root curves down into the throat
  if (v.y > 0) v.y -= 0.025 * Math.exp(-Math.pow(v.x / 0.04, 2));             // the midline groove
}).translate(0, 14.72, 0.4));
put('pharynx', vtube([V(0, 15.2, 0.12), V(0, 14.85, -0.02), V(0, 14.45, -0.08), V(0, 14.12, -0.13)], t => 0.11 - 0.035 * t, 30, 14));
sides(s => { put('tonsils', bumpy(ellGeo(V(0, 0, 0), [0.05, 0.08, 0.04]), 0.08, 40).translate(s * 0.14, 14.82, 0.12));
  put('salivary', bumpy(ellGeo(V(0, 0, 0), [0.11, 0.22, 0.13]), 0.06, 30).translate(s * 0.72, 14.95, 0.05));
  put('salivary', bumpy(ellGeo(V(0, 0, 0), [0.1, 0.07, 0.12]), 0.06, 30).translate(s * 0.37, 14.47, 0.36));
  put('salivary', bumpy(ellGeo(V(0, 0, 0), [0.05, 0.035, 0.1]), 0.06, 30).translate(s * 0.15, 14.6, 0.58));
  put('salivary', vtube([V(s * 0.66, 14.98, 0.17), V(s * 0.55, 14.95, 0.5), V(s * 0.45, 14.9, 0.6)], 0.012, 10, 5)); });

// --- vessels of the limbs (the models have the trunk vessels), with blood flowing along them ---
const FLOW = [];   // { curve, art: true|false }
sides(s => {
  const armA = [V(s * 0.9, 13.42, 0.0), V(s * 1.35, 12.98, -0.05), V(s * 1.8, 12.0, -0.05), V(s * 2.0, 10.6, -0.1), V(s * 2.4, 9.2, 0.15), V(s * 2.55, 8.3, 0.3), V(s * 2.62, 7.6, 0.6)];
  const legA = [V(s * 0.55, 8.75, 0.12), V(s * 0.72, 8.0, 0.3), V(s * 0.72, 6.2, 0.05), V(s * 0.74, 4.4, -0.6), V(s * 0.7, 2.5, -0.45), V(s * 0.72, 0.8, -0.2), V(s * 0.78, 0.4, 0.5)];
  const off = (pts, dx, dz) => pts.map(p => p.clone().add(V(s * dx, 0, dz)));
  const armV = off(armA, 0.09, 0.06).reverse(), legV = off(legA, -0.09, 0.06).reverse();
  put('arteries', vtube(armA, t => 0.05 - 0.025 * t, 80, 8)); put('arteries', vtube(legA, t => 0.07 - 0.035 * t, 90, 8));
  put('veins', vtube(armV, t => 0.03 + 0.025 * t, 80, 8)); put('veins', vtube(legV, t => 0.04 + 0.035 * t, 90, 8));
  put('veins', vtube([V(s * 0.6, 0.9, 0.05), V(s * 0.55, 2.5, -0.05), V(s * 0.5, 4.2, -0.12), V(s * 0.55, 6.5, 0.15), V(s * 0.55, 8.2, 0.35)], 0.025, 60, 6));   // great saphenous
  FLOW.push({ c: new THREE.CatmullRomCurve3(armA), art: true }, { c: new THREE.CatmullRomCurve3(legA), art: true },
    { c: new THREE.CatmullRomCurve3(armV), art: false }, { c: new THREE.CatmullRomCurve3(legV), art: false }); });

// --- lymph nodes and the thoracic duct ---
{ const LYM = []; sides(s => {
    for (let i = 0; i < 5; i++) LYM.push(V(s * (0.42 + 0.03 * i), 14.45 - i * 0.17, 0.05 - 0.04 * i));
    for (let i = 0; i < 4; i++) LYM.push(V(s * (1.15 + 0.06 * (i % 2)), 12.75 - i * 0.12, -0.1 + 0.08 * (i % 2)));
    for (let i = 0; i < 4; i++) LYM.push(V(s * (0.45 + 0.08 * i), 8.42 - 0.05 * i, 0.38));
    LYM.push(V(s * 0.25, 9.9, 0.3), V(s * 0.2, 9.6, 0.15)); });
  LYM.forEach((p, i) => put('lymphnodes', bumpy(ellGeo(V(0, 0, 0), [0.055, 0.04, 0.045]), 0.1, 60).rotateZ(i).translate(p.x, p.y, p.z)));
  put('lymphnodes', vtube([V(0.05, 9.95, -0.3), V(0.08, 11.5, -0.4), V(0.05, 13.0, -0.3), V(0.25, 13.6, -0.05), V(0.38, 13.5, 0.1)], 0.02, 50, 6)); }

// --- thyroid and parathyroids ---
sides(s => { const lobe = deform(sph(48), v => { const t = v.y, w = 0.78 + 0.3 * Math.max(0, -t) - 0.18 * Math.max(0, t) ** 2;
    v.x *= 0.072 * w; v.z *= 0.08 * w; v.y *= 0.2; v.z += 0.05 * t * t - 0.035 * s * v.x / 0.07; });
  put('thyroid', bumpy(lobe, 0.006, 55).rotateZ(-s * 0.16).translate(s * 0.165, 13.86, 0.1));
  [13.97, 13.73].forEach(y => put('parathyroid', ellGeo(V(s * 0.18, y, 0.005), [0.03, 0.04, 0.018]))); });
put('thyroid', vtube([V(-0.15, 13.78, 0.15), V(-0.07, 13.75, 0.205), V(0, 13.745, 0.215), V(0.07, 13.75, 0.205), V(0.15, 13.78, 0.15)], t => 0.04 + 0.012 * Math.sin(t * Math.PI), 40, 16));

// --- the female organs (the model is male: these are drawn) ---
put('uterus', deform(ellGeo(V(0, 0, 0), [0.22, 0.3, 0.14]), v => { v.x *= 1 - 0.5 * Math.max(0, -v.y / 0.3); v.z *= 1 - 0.25 * Math.max(0, -v.y / 0.3); }).rotateX(0.9).translate(0, 8.62, -0.18));
sides(s => { put('ovaries', bumpy(ellGeo(V(0, 0, 0), [0.1, 0.06, 0.07]), 0.05, 30).rotateZ(s * 0.4).translate(s * 0.5, 8.66, -0.32));
  put('tubes', vtube([V(s * 0.17, 8.82, -0.02), V(s * 0.33, 8.95, -0.12), V(s * 0.5, 8.86, -0.28), V(s * 0.56, 8.7, -0.22)], t => 0.022 + 0.03 * Math.pow(t, 4), 24, 8));
  for (let k = 0; k < 5; k++) put('tubes', vtube([V(s * 0.56, 8.7, -0.22), V(s * (0.6 + 0.02 * k), 8.62 - 0.02 * k, -0.18 - 0.03 * k)], 0.008, 4, 4)); });
// breasts: fat and the milk glands in front of the chest muscle (the skin above them is shaped by the shader, see FEM)
sides(s => { put('breasts', deform(ellGeo(V(0, 0, 0), [0.56, 0.52, 0.4]), v => { const lat = v.x * s;
    if (v.z < 0) v.z *= 0.15; v.y -= 0.2 * Math.max(0, v.z / 0.4) * Math.max(0, 0.5 - v.y / 0.52); v.z -= 0.55 * Math.max(0, lat) * Math.max(0, lat); }).translate(s * 0.93, 11.45, 0.98));
});
const SEXED = { testes: 'm', prostate: 'm', ovaries: 'f', tubes: 'f', uterus: 'f', breasts: 'f' };

// blood: small red and blue drops moving along the limb vessels (the nerve-signal dots were taken out: the owner, 2026-12-22)
const DROPS = (() => {
  const n = FLOW.length * 14, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  FLOW.forEach((f, i) => { const c = new THREE.Color(f.art ? '#ff5a5a' : '#6d8cff'); for (let k = 0; k < 14; k++) c.toArray(col, (i * 14 + k) * 3); });
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.09, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false }));
  ROOT.add(pts); return pts; })();
function animateFlow(time) {
  const showA = G.arteries.visible, showV = G.veins.visible, p = DROPS.geometry.attributes.position;
  DROPS.visible = ST.anim && (showA || showV);
  if (DROPS.visible) FLOW.forEach((f, i) => { const on = f.art ? showA : showV;
    for (let k = 0; k < 14; k++) { const t = (k / 14 + time * (ST.bpm / 60) * 0.12) % 1, q = femJS(f.c.getPointAt(t)); if (on) p.setXYZ(i * 14 + k, q.x, q.y, q.z); else p.setXYZ(i * 14 + k, 0, -99, 0); } });
  p.needsUpdate = true;
}

// ---------- check every organ in the data has a shape, and the reverse (complete once all packs are loaded) ----------
const shapeCheck = () => ({ missing: D.org.filter(o => !G[o.id].children.length).map(o => o.id), extra: Object.keys(G).filter(id => !ORG[id]) });
// ---------- state ----------
let LIFE = false;   // the heartbeat and breathing panel is open
// the heart and breathing start still: they move once ❤ is pressed (owner 2027-01-01: "Only if the button play presses show
// animations"; and, always on, they redrew the whole body ~30 times a second, which froze slow computers: MAT-39)
const ST = { tab: 'sys', q: '', sel: null, focus: null, hidden: new Set(['musc', 'skin']), sex: 'm', mode: 'skel', anim: false, bpm: 70, rr: 16, hover: null, wear: true };
try { const s = JSON.parse(localStorage.getItem('matqalqon-body2') || '{}'); if (Array.isArray(s.hidden)) ST.hidden = new Set(s.hidden); if (s.sex === 'f' || s.sex === 'm') ST.sex = s.sex; if (s.mode === 'glass') ST.mode = 'glass'; } catch (e) {}
// underwear is on whenever the page opens, the choice is not kept (owner 2027-01-01: "always put the underwear on by default")
const save = () => { try { localStorage.setItem('matqalqon-body2', JSON.stringify({ hidden: [...ST.hidden], sex: ST.sex, mode: ST.mode })); } catch (e) {} };
// the organs of a course topic; topic 1 (history, methods, bone tissue) shows the whole skeleton
// topic 1 (history and methods; bone tissue) shows bone tissue on two long bones, the thigh and the arm bone (compact
// and spongy bone, marrow, periosteum); topic 2 (types of bones, the skeleton) has the whole skeleton (owner,
// 2026-12-22: the topics should not all show the same organs)
const topicIds = n => n === 1 ? ['femur', 'humerus'] : D.org.filter(o => o.topic === n).map(o => o.id);
const inSys = (o, sys) => o.sys === sys || o.also.includes(sys);
const sexOK = id => !SEXED[id] || SEXED[id] === ST.sex;
// thin structures just under the skin poke through it: hidden while the skin is on (they show again without it)
const UNDER = new Set(['arteries', 'veins', 'nerves', 'trachea', 'larynx', 'thyroid', 'parathyroid', 'lymphnodes', 'salivary', 'urethra']);
const visible = id => sexOK(id) && !ST.hidden.has(ORG[id].sys) && !(UNDER.has(id) && !ST.hidden.has('skin') && ST.mode !== 'glass');
// focus = { kind: 'sys'|'spec'|'topic'|'organ', id, ids:Set } : the highlighted organs; others fade
function focusIds() { return ST.focus ? ST.focus.ids : null; }
const SOFT = (id, m) => id === 'ear' || id === 'nose' || (id === 'teeth' && m.userData.t === 'gum');
// the see-through body (ST.mode 'glass'): the skin is a glass shell, every bone and organ a faint X-ray glow, and the
// chosen organ (or system) stays solid and glowing in its place, so you see where it sits in the whole body
const XRAY = '#7cc8ff';
function applyLook() {
  DRAW.dirty = true; femSkin();
  const glass = ST.mode === 'glass', f = focusIds(), solo = !glass && ST.focus && ST.focus.kind === 'organ';
  // load the muscle or skin models the first time they are needed
  D.org.forEach(o => { const want = solo ? f.has(o.id) : visible(o.id) || (f && f.has(o.id) && sexOK(o.id)) || (glass && o.sys === 'skin'); if (want) loadPack(packOf(o.id)); });
  // the realistic skin, opaque and nothing chosen: nothing inside can be seen (and, its own shape, it would not cover the atlas exactly)
  const cover = !!REALSK.m && !solo && !glass && !f && !ST.hidden.has('skin');
  for (const id in G) {
    const g = G[id], o = ORG[id];
    // a chosen organ is shown alone: every other organ is switched off
    g.visible = solo ? f.has(id) && !(DET.visible && DET.userData.id === id)
      : glass ? sexOK(id) && (o.sys === 'skin' || (o.sys !== 'musc' && !ST.hidden.has(o.sys)) || !!(f && f.has(id)))
      : visible(id) || !!(f && f.has(id) && sexOK(id));
    if (cover && o.sys !== 'skin') g.visible = false;
    const near = solo && ST.sel !== id && NEAR[ST.sel] && NEAR[ST.sel].includes(id);
    const faded = (!solo && f && !f.has(id)) || near, on = ST.sel === id, hov = ST.hover === id && !on && !(glass && o.sys === 'skin'), xr = glass && !(f && f.has(id)) && !hov;
    g.traverse(m => { if (!m.isMesh) return; const mt = m.material;
      // the outer ear, the nose cartilage and the gums belong under the skin: on the bare skeleton they look stuck on
      if (SOFT(id, m)) m.visible = solo || !ST.hidden.has('skin') || !!(f && f.has(id));
      // under the opaque skin the realistic models cannot be seen, but the lungs' windpipe would poke out at the neck
      if (m.userData.real) m.visible = solo || glass || ST.hidden.has('skin') || !!(f && f.has(id));
      // the breasts: the milk glands over the chest muscle, drawn like a muscle; shown with the muscle layer
      if (id === 'breasts') m.visible = solo || glass || (ST.hidden.has('skin') && !ST.hidden.has('musc')) || !!(f && f.has(id));   // drawn as muscle, with the muscles (under the skin: hidden)
      if (mt.colorWrite === false) return;   // a picking target only (the plain eyeballs)
      if (mt.userData.op === undefined) mt.userData.op = mt.opacity;
      const op = xr ? (o.sys === 'skin' ? 0.2 : f ? 0.07 : 0.3) : near ? 0.28 : faded ? Math.min(mt.userData.op, o.sys === 'skin' ? 0.04 : 0.06) : solo || glass ? (solo && JOINTB[id] ? 0.62 : Math.max(mt.userData.op, 0.92)) : mt.userData.op;
      const tr = op < 1; if (mt.transparent !== tr) { mt.transparent = tr; mt.needsUpdate = true; }
      mt.opacity = op; mt.depthWrite = op >= 0.6;
      mt.blending = THREE.NormalBlending;   // the skin a glowing glass shell; the organs inside in their own colours, half see-through
      if (mt.userData.U) { mt.userData.U.uGlowC.value.set(on ? SYS[o.sys].col : xr ? XRAY : '#ffffff'); mt.userData.U.uGlow.value = on ? (solo && NEAR[id] ? 0.6 : 0.35) : hov ? 0.3 : xr ? (o.sys === 'skin' ? 0.5 : 0.3) : 0; }
      else if (mt.emissive) { mt.emissive.set(on ? SYS[o.sys].col : xr ? XRAY : '#ffffff'); mt.emissiveIntensity = on ? 0.22 : hov ? 0.12 : xr ? 0.5 : 0; } });
  }
  for (const k in CTX) { const c = CTX[k], show = !solo && !glass && !cover && !ST.hidden.has(c.sys) && (c.sys !== 'rep' || ST.sex === 'm');
    c.list.forEach(m => { m.visible = show; const op = f ? 0.05 : 1, tr = op < 1;
      if (m.material.transparent !== tr) { m.material.transparent = tr; m.material.needsUpdate = true; } m.material.opacity = op; m.material.depthWrite = !tr; }); }
  G.urethra && G.urethra.traverse(m => { if (m.isMesh && m.material.colorWrite !== false) { const cp = ST.sex === 'f' ? [UCLIP] : null; if (m.material.clippingPlanes !== cp) { m.material.clippingPlanes = cp; m.material.needsUpdate = true; } } });
  floor.visible = !solo; if (!solo) { DET.visible = false; DET.clear(); DET.userData.id = null; }
  if (controls) { controls.autoRotate = solo; controls.autoRotateSpeed = 1.1; }
}
// ---------- picking ----------
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
function pick(ev) {
  if (!renderer) return null;
  const r = renderer.domElement.getBoundingClientRect(); ptr.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  lifted(() => ray.setFromCamera(ptr, camera));
  const f = focusIds();
  if (DET.visible && ray.intersectObject(DET, true).length) return DET.userData.id;
  const hits = ray.intersectObjects(MESHES.filter(m => G[m.userData.id].visible && m.visible && (!f || f.has(m.userData.id)) && !(ST.mode === 'glass' && m.userData.id === 'skin')), false);
  if (!hits.length) return null;
  // deeper layers win when several are under the pointer (organs over bones over muscles over skin), so the
  // translucent skin and the ribs never block the organs behind them; the focused set (if any) is the whole choice
  let best = null, bl = -1;
  for (const h of hits) { const id = h.object.userData.id, l = LAYER[ORG[id].sys] ?? 3; if (l > bl) { bl = l; best = id; } }
  return best;
}
let down = null; const HOV = { e: null, t: 0, run: null };
if (renderer) {
  const cv = renderer.domElement;
  cv.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  cv.addEventListener('pointerup', e => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return; down = null;
    const id = pick(e); if (id) openOrgan(id, { fromBody: true }); else closeCard(); });
  // hover: raycasting every model is slow, so it runs at most every 90 ms, in the frame loop, on the latest pointer
  cv.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || e.buttons) { HOV.e = null; return; } HOV.e = e; });
  HOV.run = e => { const id = pick(e), tip = $('tip');
    if (id !== ST.hover) { ST.hover = id; applyLook(); }
    if (id) { const r = stage.getBoundingClientRect(); tip.style.display = 'block'; tip.style.left = (e.clientX - r.left) + 'px'; tip.style.top = (e.clientY - r.top) + 'px'; tip.textContent = tx(ORG[id].t); cv.style.cursor = 'pointer'; }
    else { tip.style.display = 'none'; cv.style.cursor = ''; } };
  cv.addEventListener('pointerleave', () => { HOV.e = null; $('tip').style.display = 'none'; if (ST.hover) { ST.hover = null; applyLook(); } });
}

// ---------- camera views ----------
let fly = null;
function view(dir) { window.MQ360 && MQ360.level(controls);   // dir: front/back/side/reset, or a THREE.Vector3 to look at (an organ)
  if (!controls) return;
  let p, t;
  if (dir instanceof THREE.Vector3) { t = dir.clone(); const d = Math.max(4.5, Math.min(12, camera.position.distanceTo(controls.target)));
    const v = camera.position.clone().sub(controls.target).normalize(); p = t.clone().add(v.multiplyScalar(d)); }
  else { t = HOME.t.clone(); const d = HOME.p.distanceTo(HOME.t);
    p = dir === 'back' ? V(0, 9.2, -d) : dir === 'side' ? V(d, 9.2, 0) : HOME.p.clone(); }
  fly = { p0: camera.position.clone(), t0: controls.target.clone(), p, t, k: 0 };
}
function frameIds(ids, k = 0.62) {   // look at a set of organs so they fill the view
  if (!controls) return;
  const b = new THREE.Box3(); ids.forEach(id => { if (DET.visible && DET.userData.id === id) DET.traverse(o => { if (o.isMesh && o.visible) b.expandByObject(o); }); else if (G[id] && G[id].visible) b.expandByObject(G[id]); });
  if (b.isEmpty()) return;
  const sz = b.getSize(V(0, 0, 0)), c = b.getCenter(V(0, 0, 0)), asp = (stage.clientWidth || 1) / (stage.clientHeight || 1), r = Math.max(sz.y, sz.x * 1.2 / Math.min(1, asp), sz.z, 0.25) * k;
  const d = Math.min(HOME.p.distanceTo(HOME.t), Math.max(1.0, r / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))));
  const v = camera.position.clone().sub(controls.target).normalize();
  fly = { p0: camera.position.clone(), t0: controls.target.clone(), p: c.clone().add(v.multiplyScalar(d)), t: c, k: 0 };
}
function center(id) { const b = new THREE.Box3(); G[id].children.forEach(c => { if (c.isMesh || c.isGroup) b.expandByObject(c); }); return b.getCenter(V(0, 0, 0)); }

// ---------- UI ----------
const u = k => L[LANG][k];
function spChip(id) { const s = SPEC[id]; return `<button class="chip ${s.kind}" data-sp="${id}">${esc(tx(s.t))}</button>`; }
function organChip(id) { const o = ORG[id]; return `<button class="chip" data-org="${id}" style="border-color:${SYS[o.sys].col}">${esc(tx(o.t))}</button>`; }
function modelCredit(id) {   // the close-up's author and licence (CC BY 4.0 asks for this)
  const d = DETAIL[id]; if (!d) return ''; const [n, by, slug] = CREDIT[d.f];
  return `<p class="mc">3D: <a href="https://sketchfab.com/3d-models/${slug}" target="_blank" rel="noopener">${esc(n)}</a> · ${esc(by)} · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></p>`;
}
function card(html) { const c = $('card'); c.innerHTML = `<button class="x" title="${esc(u('close'))}" aria-label="${esc(u('close'))}">✕</button>` + html; c.classList.add('open'); document.body.classList.add('sheet'); c.scrollTop = 0; offset(); }
function closeCard() {
  $('card').classList.remove('open'); document.body.classList.remove('sheet'); offset();
  const wasSolo = ST.focus && ST.focus.kind === 'organ';
  if (ST.sel || wasSolo) { ST.sel = null; if (wasSolo) { setFocus(null); view('reset'); } else applyLook(); renderList(); }
  setHash('');
}
function setHash(h) { try { history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); } catch (e) {} }
const others = v => ['uz', 'ru', 'en'].filter(l => l !== LANG).map(l => esc(v[l])).join(' · ');
function openOrgan(id, opt = {}) {
  const o = ORG[id]; if (!o) return;
  ST.sel = id;
  if (!sexOK(id)) { ST.sex = SEXED[id]; save(); renderDock(); if (ANIM.ready) realOrgans(); }
  setFocus({ kind: 'organ', id, ids: orgIds(id) }, false); renderList();
  const sy = SYS[o.sys], sc = o.spec.filter(s => SPEC[s].kind === 'sci');
  const grp = (k, arr) => arr.length ? `<div class="grp"><b>${esc(u(k))}</b>${arr.map(spChip).join('')}</div>` : '';
  const sci = [...new Set([...sc, 'anatom', 'fiziolog', 'gistolog'])];
  card(`<span class="sy" style="--c:${sy.col}">${sy.ic} ${esc(tx(sy.t))}</span>${o.also.map(a => ` <span class="sy" style="--c:${SYS[a].col}">${SYS[a].ic} ${esc(tx(SYS[a].t))}</span>`).join('')}
    <h2>${esc(tx(o.t))}</h2><div class="alt">${others(o.t)} · <i>${esc(o.la)}</i></div>
    <p class="w">📍 ${esc(tx(o.w))}</p><p>${esc(tx(o.d))}</p>
    <details${opt.uniOpen ? ' open' : ''}><summary>🎓 ${esc(u('uni'))}</summary><p>${esc(tx(o.u))}</p><p class="w">OAN1204 · ${esc(u('topicN')(o.topic))}: ${esc(tx(D.course[o.topic - 1]))}</p></details>
    ${o.f ? `<p class="fact">💡 ${esc(tx(o.f))}</p>` : ''}
    <h3>${esc(u('who'))}</h3>${grp('docs', o.spec.filter(s => SPEC[s].kind === 'doc'))}${grp('surgs', o.spec.filter(s => SPEC[s].kind === 'surg'))}${grp('scis', sci)}
    <div class="lvl">🏫 ${esc(u('school'))}: ${esc(tx(D.school))}<br>🎓 ${esc(u('univ'))}: ${esc(tx(D.uni))}</div>
    <div class="btns"><button data-act="alone">↺ ${esc(u('all'))}</button><button data-act="speak">${esc(u('listen'))}</button>${D.lib && D.lib[id] ? `<a class="lib" href="organs.html#${D.lib[id]}">${esc(u('lib'))}</a>` : ''}${id === 'teeth' ? `<a class="lib" href="dental.html">🦷 ${esc(u('dent'))}</a>` : ''}<button data-act="ai">${esc(u('ai'))}</button></div>${modelCredit(id)}`);
  solo(id);
  setHash(id);
}
const DENTS = new Set(['stomatolog', 'ortodont', 'jagyuz']);   // dentists: a link to the dentistry section
function openSpec(id) {
  const s = SPEC[id]; if (!s) return;
  const all = s.all ? (s.show || []) : D.org.filter(o => o.spec.includes(id)).map(o => o.id);
  if (all.length && !all.some(sexOK)) { ST.sex = SEXED[all[0]]; save(); renderDock(); applyLook(); if (ANIM.ready) realOrgans(); }   // an andrologist on the female body: switch it
  const ids = all.filter(sexOK);
  ST.sel = null; setFocus(ids.length ? { kind: 'spec', id, ids: new Set(ids) } : null);
  card(`<span class="sy" style="--c:${s.kind === 'doc' ? '#3d8fc4' : s.kind === 'surg' ? '#c45a5a' : '#5a9e4b'}">${esc(u('kind')[s.kind])}</span>
    <h2>${esc(tx(s.t))}</h2><div class="alt">${others(s.t)}</div><p>${esc(tx(s.d))}</p>
    <details open><summary>🎓 ${esc(u('path'))}</summary><p>${esc(tx(D.path[s.kind]))}</p></details>
    <h3>${s.all ? esc(u('wholeBody')) : esc(u('organs')(ids.length))}</h3>${ids.map(organChip).join('')}${DENTS.has(id) ? `<div class="btns"><a class="lib" href="dental.html">🦷 ${esc(u('dent'))}</a></div>` : ''}`);
  setHash(id); renderList();
}
// a joint is shown with the bones that meet in it (its capsule alone would be only a ball)
const JOINTB = { shoulderj: ['humerus', 'scapula', 'clavicle'], elbowj: ['humerus', 'forearm'], hipj: ['pelvis', 'femur'], kneej: ['femur', 'leg', 'patella'] };
const NEAR = { nose: ['skull', 'pharynx'], mandible: ['skull'], ovaries: ['uterus', 'tubes'], tubes: ['uterus', 'ovaries'], thyroid: ['larynx', 'trachea'], parathyroid: ['thyroid', 'larynx', 'trachea'] };
const orgIds = id => new Set([id, ...(JOINTB[id] || []), ...(NEAR[id] || [])]);
function solo(id) {   // fly to the chosen organ, now alone on the stage; models still loading are framed when they arrive
  if (ST.mode === 'glass') { frameIds([id], 2.4); return; }   // see-through: the organ in its place in the whole body
  const k = JOINTB[id] ? 1.1 : 0.9, go = () => { if (ST.sel === id) frameIds([id], k); };
  go(); const p = PACK[packOf(id)]; if (p && !LOADED.has(packOf(id))) p.then(go);
  (p || Promise.resolve()).then(() => showDetail(id)).then(ok => { if (ok && ST.sel === id) frameIds([id], k); });
}
function setFocus(f, frame = true) {
  ST.focus = f;
  // owner 2026-12-24: a doctor or scientist chosen shows the body without its skin, so their organs are not hidden or poking out;
  // the skin comes back when the choice is cleared (unless the reader had taken it off already)
  const sp = !!(f && f.kind === 'spec');
  if (sp && !ST.hidden.has('skin')) { ST.hidden.add('skin'); ST.skinAuto = true; applyLook(); renderDock(); }
  else if (!sp && ST.skinAuto) { ST.skinAuto = false; ST.hidden.delete('skin'); applyLook(); renderDock(); }
  const fe = $('focus');
  if (f) { fe.style.display = 'flex';
    $('focusT').textContent = f.kind === 'sys' ? `${SYS[f.id].ic} ${tx(SYS[f.id].t)}` : f.kind === 'spec' ? tx(SPEC[f.id].t) : f.kind === 'topic' ? `${u('topicN')(f.id)}: ${tx(D.course[f.id - 1])}` : tx(ORG[f.id].t);
    $('focusX').textContent = '✕ ' + u('all'); }
  else fe.style.display = 'none';
  applyLook();
  if (f && f.kind !== 'organ' && frame) frameIds([...f.ids]);
}
function renderTabs() {
  $('tabs').innerHTML = [['sys', 'tSys'], ['doc', 'tDoc'], ['sci', 'tSci'], ['course', 'tCourse']].map(([k, l]) => `<button data-tab="${k}" class="${ST.tab === k ? 'on' : ''}">${esc(u(l))}</button>`).join('');
  $('q').placeholder = u('q');
}
const norm = s => String(s || '').toLowerCase().replace(/[ʻʼ'`’]/g, "'");
function match(v, q) { return ['uz', 'ru', 'en'].some(l => norm(v[l]).includes(q)); }
function orgRow(id, from) { const o = ORG[id]; return `<button class="row ${ST.sel === id ? 'on' : ''}" data-org="${id}"${from ? ` data-from="${from}"` : ''}><span class="dot" style="--c:${SYS[o.sys].col}"></span><span class="nm">${esc(tx(o.t))}<small>${esc(o.la)}</small></span></button>`; }
function specRow(s) { return `<button class="row ${ST.focus && ST.focus.kind === 'spec' && ST.focus.id === s.id ? 'on' : ''}" data-sp="${s.id}"><span class="dot" style="--c:${s.kind === 'doc' ? '#3d8fc4' : s.kind === 'surg' ? '#c45a5a' : '#5a9e4b'}"></span><span class="nm">${esc(tx(s.t))}<small>${esc(tx(s.d))}</small></span></button>`; }
// the list keeps its scroll place when it is redrawn (picking an organ must not make it jump); a new tab or search starts at the top
function renderList() { const el = $('list'), k = ST.tab + '|' + ST.q, top = renderList.k === k ? el.scrollTop : 0; renderList.k = k; listHTML(); el.scrollTop = top; }
function listHTML() {
  const el = $('list'), q = norm(ST.q.trim());
  if (q) {
    const os = D.org.filter(o => match(o.t, q) || norm(o.la).includes(q)), ss = D.spec.filter(s => match(s.t, q));
    el.innerHTML = (os.length + ss.length) ? os.map(o => orgRow(o.id)).join('') + (ss.length ? `<div class="hd">${esc(u('tDoc'))} · ${esc(u('tSci'))}</div>` + ss.map(specRow).join('') : '') : `<p class="intro">${esc(u('none'))}</p>`;
    return;
  }
  if (ST.tab === 'sys') {
    el.innerHTML = `<p class="intro">${esc(u('introSys'))}</p>` + D.sys.map(s => {
      const ids = D.org.filter(o => inSys(o, s.id) && sexOK(o.id)), open = ST.focus && ST.focus.kind === 'sys' && ST.focus.id === s.id;
      return `<div class="row ${open ? 'on' : ''}" style="padding:0"><button class="row" data-sys="${s.id}" style="flex:1"><span class="dot" style="--c:${s.col}"></span><span class="nm">${s.ic} ${esc(tx(s.t))}</span><span class="n">${ids.length}</span></button><button class="eye ${ST.hidden.has(s.id) ? 'off' : ''}" data-eye="${s.id}" title="👁">👁</button></div>`
        + (open || (ST.sel && inSys(ORG[ST.sel], s.id) && (ST.from && inSys(ORG[ST.sel], ST.from) ? ST.from : ORG[ST.sel].sys) === s.id) ? `<div class="sub">${ids.map(o => orgRow(o.id, s.id)).join('')}</div>` : '');
    }).join('');
  } else if (ST.tab === 'doc') {
    el.innerHTML = `<p class="intro">${esc(u('introDoc'))}</p><div class="hd">${esc(u('docs'))}</div>` + D.spec.filter(s => s.kind === 'doc').map(specRow).join('') + `<div class="hd">${esc(u('surgs'))}</div>` + D.spec.filter(s => s.kind === 'surg').map(specRow).join('');
  } else if (ST.tab === 'sci') {
    el.innerHTML = `<p class="intro">${esc(u('introSci'))}</p>` + D.spec.filter(s => s.kind === 'sci').map(specRow).join('');
  } else {
    // the course: one lecture card per topic (number, title, what the lecture is for, its slides, its organs),
    // unlike the systems list (owner, 2026-12-22: "kurslar is the same as tizimlar")
    el.innerHTML = `<p class="intro">${esc(u('introCourse'))}</p>` + D.course.map((c, i) => {
      const n = i + 1, ids = topicIds(n).filter(sexOK), open = ST.focus && ST.focus.kind === 'topic' && ST.focus.id === n;
      return `<div class="lec ${open ? 'on' : ''}"><button class="lh" data-topic="${n}"><b class="ln">${n}</b><span class="nm"><small>${esc(u('lecture'))} ${n} · ${esc(u('nOrg')(ids.length))}</small>${esc(tx(c))}</span><span class="ar">${open ? '▾' : '▸'}</span></button>`
        + (open ? `<p class="lw">${esc(tx(D.cwhy[i] || ''))}</p><a class="sl" href="biology.html#oan.${n}">📚 ${esc(u('slides'))} ›</a><div class="sub">${ids.map(orgRow).join('')}</div>` : '') + '</div>';
    }).join('');
  }
}
const LAYERS = [['skel', '🦴', 'lBone'], ['musc', '💪', 'lMusc'], ['skin', '🧍', 'lSkin']];
function renderDock() {
  const lay = LAYERS.map(([k, ic, t]) => `<button class="lay ${ST.hidden.has(k) ? '' : 'on'}" data-layer="${k}" title="${esc(u(t))}">${ic}<span> ${esc(u(t))}</span></button>`).join('');
  const md = [['skel', '🦴', 'mSkel'], ['glass', '👁️', 'mGlass']].map(([k, ic, t]) => `<button class="mode ${ST.mode === k ? 'on' : ''}" data-mode="${k}" title="${esc(u('modeT'))}">${ic}<span> ${esc(u(t))}</span></button>`).join('');
  $('dock').innerHTML = `<div class="grp">${md}</div>${ST.mode === 'glass' ? '' : `<div class="grp">${lay}</div>`}<div class="grp"><button data-v="front">${esc(u('front'))}</button><button data-v="back">${esc(u('back'))}</button><button data-v="side">${esc(u('side'))}</button><button data-v="reset" title="${esc(u('reset'))}">↺</button></div>
    <div class="grp"><button data-wear title="${esc(u('wearT'))}">${ST.sex === 'f' ? '👙' : '🩲'}<span> ${esc(u(ST.wear ? 'wear' : 'wearOn'))}</span></button><button data-sex="${ST.sex === 'm' ? 'f' : 'm'}" class="sexb" title="${esc(u('male'))} / ${esc(u('female'))}">${ST.sex === 'm' ? '♂' : '♀'}<span> ${esc(u(ST.sex === 'm' ? 'male' : 'female').replace(/^[♂♀]\s*/, ''))}</span> ⇄</button></div>
    <div class="grp"><button data-tour class="${TOUR.on ? 'on' : ''}" title="${esc(u('tourT'))}">${esc(u('tour'))}</button></div>
    <div class="grp"><button data-life class="${LIFE ? 'on' : ''}" title="${esc(u('lifeT'))}">❤<span> ${ST.bpm}</span></button></div>`;
  $('life').innerHTML = `<b>${esc(u('lifeT'))}</b><button data-anim class="${ST.anim ? 'on' : ''}">${esc(u('anim'))}</button>
    <label>${esc(u('bpm'))} <input type="range" id="bpm" min="40" max="180" value="${ST.bpm}"><b id="bpmV">${ST.bpm}</b></label>
    <label>${esc(u('rr'))} <input type="range" id="rr" min="6" max="40" value="${ST.rr}"><b id="rrV">${ST.rr}</b></label>`;
  $('life').hidden = !LIFE;
  $('bpm').oninput = e => { ST.bpm = +e.target.value; $('bpmV').textContent = ST.bpm; const h = document.querySelector('[data-life] span'); if (h) h.textContent = ' ' + ST.bpm; };
  $('rr').oninput = e => { ST.rr = +e.target.value; $('rrV').textContent = ST.rr; };
}
function render() {
  document.title = 'Bilimify — ' + u('sub'); $('sub').textContent = u('sub'); $('brand').innerHTML = BRAND;
  renderTabs(); renderList(); renderDock();
  if ($('card').classList.contains('open')) { if (ST.sel) openOrgan(ST.sel, { fromBody: true }); else if (ST.focus && ST.focus.kind === 'spec') openSpec(ST.focus.id); }
  if (ST.focus) setFocus(ST.focus);
}

document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return;
  const d = b.dataset;
  if (b.classList.contains('x') && b.closest('#card')) { closeCard(); return; }
  if (d.tab) { ST.tab = d.tab; ST.q = ''; $('q').value = ''; renderTabs(); renderList(); return; }
  if (d.eye) { ST.hidden.has(d.eye) ? ST.hidden.delete(d.eye) : ST.hidden.add(d.eye); save(); applyLook(); renderList(); renderDock(); return; }
  const keep = ids => { if ($('card').classList.contains('open') && !(ST.sel && ids.has(ST.sel))) closeCard(); };
  if (d.sys) { const on = ST.focus && ST.focus.kind === 'sys' && ST.focus.id === d.sys;
    if (on) setFocus(null); else { ST.hidden.delete(d.sys); save(); const ids = new Set(D.org.filter(o => inSys(o, d.sys)).map(o => o.id)); keep(ids); setFocus({ kind: 'sys', id: d.sys, ids }); }
    renderList(); return; }
  if (d.topic) { const n = +d.topic, on = ST.focus && ST.focus.kind === 'topic' && ST.focus.id === n;
    const ids = new Set(topicIds(n)); if (!on) keep(ids);
    setFocus(on ? null : { kind: 'topic', id: n, ids }); renderList(); return; }
  if (d.org) { ST.from = d.from || (ST.focus && ST.focus.kind === 'sys' ? ST.focus.id : null);
    if (TOUR.on) { const id = d.org; TOUR.on = false; $('tour').hidden = true; ST.mode = TOUR.mode; renderDock(); applyLook(); openOrgan(id, { fly: true }); } else openOrgan(d.org, { fly: true }); return; }
  if (d.sp) { openSpec(d.sp); return; }
  if (d.v) { view(d.v); return; }
  if (d.sex) { ST.sex = d.sex; save(); if (ANIM.ready) realOrgans(); if (ST.sel && !sexOK(ST.sel)) closeCard(); renderDock(); applyLook(); renderList(); return; }
  if (d.mode) { if (ST.mode === d.mode) return; ST.mode = d.mode; save(); renderDock();
    if (ST.sel) { const id = ST.sel; DET.visible = false; applyLook(); solo(id); } else applyLook(); return; }
  if ('anim' in d) { ST.anim = !ST.anim; renderDock(); return; }
  if ('wear' in d) { ST.wear = !ST.wear; save(); femSkin(); applyLook(); renderDock(); return; }
  if ('tour' in d) { TOUR.on ? stopTour() : startTour(); return; }
  if (d.tstep) { tourStep(TOUR.i + +d.tstep); return; }
  if ('tstop' in d) { stopTour(); return; }
  if ('life' in d) { LIFE = !LIFE; renderDock(); return; }
  if (d.layer) { const ks = d.layer === 'skel' ? ['skel', 'joint'] : [d.layer], off = !ST.hidden.has(d.layer);
    ks.forEach(k => off ? ST.hidden.add(k) : ST.hidden.delete(k)); save(); applyLook(); renderList(); renderDock(); return; }
  if (d.act === 'alone' && ST.sel) { closeCard(); return; }
  if (d.act === 'speak' && ST.sel) { speak(); return; }
  if (d.act === 'ai' && ST.sel) { aiSheet(u('aiQ')(tx(ORG[ST.sel].t))); return; }
  if (b.id === 'focusX') { setFocus(null); renderList(); }
});
$('card').addEventListener('click', e => { if (e.target.id === 'card' && e.offsetY < 24) { $('card').classList.toggle('big'); offset(); } });
$('q').addEventListener('input', e => { ST.q = e.target.value; renderList(); });
const aiOpen = () => { const x = $('aiSheet'); return !!(x && x.style.display && x.style.display !== 'none'); };   // Escape closes the AI chooser first, alone
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !aiOpen()) { if ($('card').classList.contains('open')) closeCard(); else if (ST.focus) { setFocus(null); renderList(); } } });

// ---------- 🎬 tour: in the see-through body the camera flies up, pelvis -> head, one organ at a time ----------
const TOUR = { on: false, i: 0, t: 0, mode: 'skel', ids: [] };
function startTour() {
  TOUR.ids = (D.tour || []).filter(id => ORG[id] && sexOK(id)); if (!TOUR.ids.length) return;
  if ($('card').classList.contains('open')) closeCard();
  TOUR.on = true; TOUR.mode = ST.mode; TOUR.i = -1;
  if (ST.mode !== 'glass') { ST.mode = 'glass'; DET.visible = false; }
  renderDock(); applyLook(); tourStep(0);
}
function tourStep(i) {
  if (!TOUR.on) return;
  if (i >= TOUR.ids.length || i < 0) { const end = i >= TOUR.ids.length; stopTour(); if (end) toastTour(); return; }
  TOUR.i = i; TOUR.t = 0; const id = TOUR.ids[i], o = ORG[id];
  ST.sel = id; setFocus({ kind: 'organ', id, ids: orgIds(id) }, false); renderList(); $('focus').style.display = 'none'; solo(id); if (fly) fly.sp = 0.55;
  const first = String(tx(o.d)).split(/(?<=[.!?])\s/)[0];
  $('tour').hidden = false;
  $('tour').innerHTML = `<span class="n">${i + 1}/${TOUR.ids.length}</span><div><b>${esc(tx(o.t))}</b><small>${esc(first)}</small></div>
    <button data-tstep="-1" aria-label="◀">◀</button><button data-tstep="1" aria-label="▶">▶</button><button data-org="${id}">ℹ</button><button data-tstop>✕</button>`;
}
function stopTour() {
  if (!TOUR.on) return; TOUR.on = false; $('tour').hidden = true;
  ST.sel = null; setFocus(null);
  if (ST.mode !== TOUR.mode) { ST.mode = TOUR.mode; DET.visible = false; }
  renderDock(); applyLook(); renderList(); view('reset'); if (fly) fly.sp = 0.8;
}
function toastTour() { const t = $('focus'); if (!t) return; $('focusT').textContent = u('tourEnd'); $('focusX').textContent = '✕'; t.style.display = 'flex'; setTimeout(() => { if (!ST.focus) t.style.display = 'none'; }, 4000); }

function speak() {
  const c = $('card'); if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const txt = [...c.querySelectorAll('h2,p')].map(p => p.textContent.replace(/^[📍💡]\s*/u, '')).join('. ');
  const m = new SpeechSynthesisUtterance(txt); m.lang = { uz: 'uz-UZ', ru: 'ru-RU', en: 'en-US' }[LANG];
  const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(LANG)); if (v) m.voice = v;
  speechSynthesis.speak(m);
}

// ---------- loop: resize, camera flights, heartbeat and breathing ----------
function resize() {
  if (!renderer) return;
  const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  // fit the whole body (about 18 units tall) on narrow screens too
  const fitD = 9.7 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / Math.min(1, camera.aspect * 1.3);
  HOME.p.set(0, 9.2, fitD); offset();
}
const LIFT = { x: 0, y: 0 };   // pixels to move the scene by, so it sits in the part of the stage the card leaves free
function offset() {
  if (!renderer) return;
  const w = stage.clientWidth, h = stage.clientHeight, c = $('card');
  const open = c.classList.contains('open'), abs = getComputedStyle(c).position === 'absolute';
  LIFT.x = open && abs && w > 900 ? -(c.offsetWidth + 12) / 2 : 0;
  // phones: the card is a bottom sheet; the drawing shrinks to the part above it, so the organ stays in view
  const sheet = open && !abs ? Math.round(c.getBoundingClientRect().height) : 0;
  if (stage.dataset.sheet !== String(sheet)) { stage.dataset.sheet = sheet; stage.style.setProperty('--sheet', sheet + 'px'); }
  LIFT.y = 0;
}
const _sh = new THREE.Vector3(), _r = new THREE.Vector3(), _u = new THREE.Vector3();
function lifted(fn) {   // pan the camera (position only) by LIFT for one render
  if (!LIFT.x && !LIFT.y) return fn();
  const h = stage.clientHeight || 1, d = camera.position.distanceTo(controls.target), px = 2 * d * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / h;
  _r.setFromMatrixColumn(camera.matrixWorld, 0); _u.setFromMatrixColumn(camera.matrixWorld, 1);
  _sh.copy(_r).multiplyScalar(-LIFT.x * px).addScaledVector(_u, -LIFT.y * px);
  camera.position.add(_sh); camera.updateMatrixWorld(); fn(); camera.position.sub(_sh); camera.updateMatrixWorld();
}
let first = true, t0 = performance.now(), beat = 0, breath = 0, clock = 0;
// draw only when needed (owner, 2026-12-22: "this section is lagging hard"): every frame while the body is turned, flown
// or changing shape; 30 frames a second for the heartbeat, a glowing organ or the tour; otherwise only after a change
const DRAW = { busy: 0, last: 0, dirty: true };
const poke = () => { DRAW.dirty = true; };
if (controls) { controls.addEventListener('start', () => { DRAW.busy = 1; }); controls.addEventListener('end', () => { DRAW.busy = performance.now(); }); controls.addEventListener('change', poke); }
['pointerdown', 'wheel', 'click', 'keydown'].forEach(k => addEventListener(k, poke, { passive: true }));
// lub-dub over one beat (phase 0..1): the ventricles squeeze, then the atria refill
function heartScale(b) { const pul = k => Math.exp(-Math.pow((b - k) / 0.045, 2)); return 1 - 0.06 * pul(0.1) - 0.035 * pul(0.32); }
function frame(now) {
  requestAnimationFrame(frame);
  if (!renderer) return;
  const raw = Math.max(0, (now - t0) / 1000), dt = Math.min(0.05, raw); t0 = now; tuneDPR(raw * 1000);
  if (HOV.e && now - HOV.t > 90) { const e = HOV.e; HOV.e = null; HOV.t = now; HOV.run(e); }
  if (first && stage.clientWidth) { first = false; resize(); camera.position.copy(HOME.p).add(V(14, 4, -6)); controls.update(); if (!ST.sel) view('reset'); }
  if (fly) { fly.k = Math.min(1, fly.k + Math.min(raw, 0.25) * (fly.sp || 1.6));  /* by real time: a slow device ends the flight on time */ const e = 1 - Math.pow(1 - fly.k, 3);
    camera.position.lerpVectors(fly.p0, fly.p, e); controls.target.lerpVectors(fly.t0, fly.t, e); if (fly.k >= 1) fly = null; }
  if (ST.anim) { beat = (beat + dt * ST.bpm / 60) % 1; breath = (breath + dt * ST.rr / 60) % 1; clock += dt; }
  if (ANIM.ready) {
    if (ANIM.heart) ANIM.heart.scale.setScalar(ST.anim ? heartScale(beat) : 1);
    if (DET.visible && DET.userData.id === 'heart' && DET.children[0]) { const hb = ANIM.heart.scale.x, c = DET.userData.c || (DET.userData.c = new THREE.Box3().setFromObject(DET).getCenter(V(0, 0, 0)));
      DET.scale.setScalar(hb); DET.position.copy(c).multiplyScalar(1 - hb); } else { DET.scale.setScalar(1); DET.position.set(0, 0, 0); DET.userData.c = null; }
    const b = ST.anim ? 0.5 - 0.5 * Math.cos(breath * Math.PI * 2) : 0;
    ANIM.lungs.forEach(m => m.scale.set(1 + 0.04 * b, 1 + 0.06 * b, 1 + 0.05 * b));
    ANIM.dia.position.y = -0.2 * b;
  }
  { const want = ST.sex === 'f' ? 1 : 0; if (FEM.value !== want) { FEM.value += Math.sign(want - FEM.value) * Math.min(Math.abs(want - FEM.value), Math.min(raw, 0.5) * 2.5);   // by real time (slow devices draw few frames)
      RS.value = 1 - 0.06 * FEM.value; ROOT.scale.setScalar(RS.value); UCLIP.constant = -7.75 * RS.value; femSkin(); } }
  if (TOUR.on) { TOUR.t += dt; if (TOUR.t > 7) tourStep(TOUR.i + 1); }
  animateFlow(clock);
  // the chosen organ breathes a soft glow, so it stands out
  if (ST.sel && G[ST.sel]) { const gl = 0.22 + 0.2 * (0.5 + 0.5 * Math.sin(now / 420)); G[ST.sel].traverse(m => { if (!m.isMesh) return; const U = m.material.userData.U; if (U) U.uGlow.value = gl; else if (m.material.emissive && m.material.colorWrite !== false) m.material.emissiveIntensity = gl * 0.6; }); }
  controls.update();
  const moving = DRAW.busy === 1 || (DRAW.busy > 1 && now - DRAW.busy < 800) || fly || first || FEM.value % 1 !== 0;
  lodSet(DRAW.busy === 1 || (!ST.sel && !(ST.focus && ST.focus.kind === 'organ') && camera.position.distanceTo(controls.target) > 16));
  const live = ST.anim || ST.sel || TOUR.on, gap = now - DRAW.last;
  // what a drawn frame costs here (the time to the next frame after a draw): on a slow device the page draws less
  // often, so taps, scrolling and the panels stay quick (a frame never takes more than about a third of the time when still)
  const fdt = now - (DRAW.prev || now); DRAW.prev = now; if (DRAW.drew) DRAW.cost = DRAW.cost ? DRAW.cost * 0.7 + fdt * 0.3 : fdt; DRAW.drew = false;
  const c = DRAW.cost || 0, need = moving ? c * 0.6 : DRAW.dirty ? c : live ? Math.max(33, c * 2) : Math.max(500, c * 3);
  if (gap < need) return;   // still: twice a second at most (models that finish loading appear)
  DRAW.dirty = false; DRAW.last = now; DRAW.n = (DRAW.n || 0) + 1; DRAW.drew = true;
  lifted(() => renderer.render(scene, camera));
}
// a one-row dock (phones) also scrolls sideways with the mouse wheel
{ const dk = $('dock'); if (dk) dk.addEventListener('wheel', e => { if (dk.scrollWidth > dk.clientWidth + 2 && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { dk.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false }); }
addEventListener('resize', resize);
if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);

// ---------- start ----------
langBar(render);
render(); applyLook();
requestAnimationFrame(frame);
function fromHash() { const h = decodeURIComponent(location.hash.slice(1)), t = /^t(\d+)$/.exec(h);
  if (t && +t[1] >= 1 && +t[1] <= D.course.length) {   // #t3: a course topic from the home page's Biology topics
    const n = +t[1]; ST.tab = 'course'; renderTabs(); setFocus({ kind: 'topic', id: n, ids: new Set(topicIds(n)) }); renderList(); return; }
  if (ORG[h]) openOrgan(h, { fly: true }); else if (SPEC[h]) openSpec(h); }
fromHash(); addEventListener('hashchange', fromHash);
$('homeA').href = 'index.html#home';
// for tests and tools: tests/check_site.py (body)
const ready = loadPack('core');
const loadAll = () => Promise.all(['core', 'musc', 'skin'].map(loadPack)).then(realSkins);
window.BODY = { DRAW, LOD, applyLook, SKF, REALSK, TOUR, startTour, stopTour, tourStep, D, G, DET, DETAIL, REALDONE, FEM, heartScale, beat: () => beat, get controls() { return controls; }, ST, ORG, SPEC, ANIM, ready, loadAll, shapeCheck, LOADED, openOrgan, openSpec, setFocus, pick: (x, y) => pick({ clientX: x, clientY: y }), camera, scene, renderer };
