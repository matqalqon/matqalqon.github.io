// The 3D organ library (dist/organs.html): every organ of the body, one at a time, to turn, cut open and scan. Built by
// build/build_site.py: common.js and this file are joined into one <script type="module">; /*LIB*/null becomes
// content/bio/library.py plus the organ, system and specialist data of content/bio/ and the tissue colours.
//  - 15 organs have a realistic model (the Sketchfab close-ups of body.html, bio/detail/<f>.js, CC BY 4.0) with labelled
//    parts, key facts and "how it works" (an animation and a guided tour);
//  - every other organ is its anatomy mesh from the body (BodyParts3D packs bio/core|musc.js, CC BY-SA; the shapes the
//    body draws in code come from bio/drawn.js, made by tools/bio/drawn.py) with its card from content/bio/organs.py;
//  - 🔬 scan: the organ in X-ray on a dark screen, its inner tissues, vessels and nerves lit, a scan line sweeping it.
// Thumbnails: bio/thumbs.js (tools/bio/thumbs.py).
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const D = /*LIB*/null;
const L = {
  uz: { sub: "Biologiya · 3D a'zolar kutubxonasi", lib: "BARCHA A'ZOLAR", q: "Qidirish: yurak, мозг, liver…", load: "3D model yuklanmoqda…",
    rot: 'Aylantir', zin: 'Yaqin', zout: 'Uzoq', cut: 'Kesim', lab: 'Belgilar', how: 'Ishlashi', reset: 'Joyiga', scan: 'Skan',
    noteT: 'Maslahat', noteB: "A'zoni sichqoncha yoki barmoq bilan aylantiring. Nuqtalarni bosing — qism nomi chiqadi. «Skan» a'zo ichini MRT kabi ko'rsatadi.",
    facts: 'ASOSIY FAKTLAR', parts: 'QISMLARI', does: 'VAZIFASI', who: 'KIM DAVOLAYDI', where: 'QAYERDA', dent: 'Stomatologiya', inBody: "🧍 Tanada ko'rish", play: '▶ Qanday ishlaydi', stop: '⏸ To\'xtatish',
    scanB: '🔬 Ichini skanerlash', scanX: '✕ Skanni yopish', uni: "Universitet darajasi", ai: "🤖 AI dan so'rash", aiQ: n => `«${n}» haqida talabaga o'zbek tilida tushuntiring: tuzilishi, vazifasi va asosiy kasalliklari.`,
    scanT: 'SKAN', sTis: "a'zo to'qimalari", sArt: 'arteriyalar', sVein: 'venalar', sNerve: 'nervlar',
    weight: 'Vazni', size: "O'lchami", work: 'Ishi', flow: 'Oqim', count: 'Soni', note: 'Qiziq', time: 'Vaqt', fav: 'Sevimlilar', none: "Hech narsa topilmadi.",
    nogl: "Brauzeringiz 3D grafikani (WebGL) ko'rsata olmaydi.", math: 'Matematika', body: 'Tana 3D', tgL: "A'zolar ro'yxatini yopish / ochish", tgR: "Ma'lumot panelini yopish / ochish", model: '3D model', ana: 'Anatomiya' },
  ru: { sub: 'Биология · 3D-библиотека органов', lib: 'ВСЕ ОРГАНЫ', q: 'Поиск: сердце, yurak, liver…', load: 'Загружается 3D-модель…',
    rot: 'Вращать', zin: 'Ближе', zout: 'Дальше', cut: 'Разрез', lab: 'Метки', how: 'Работа', reset: 'Сброс', scan: 'Скан',
    noteT: 'Подсказка', noteB: 'Вращайте орган мышью или пальцем. Нажмите на точку — появится название части. «Скан» показывает орган изнутри, как МРТ.',
    facts: 'ГЛАВНЫЕ ФАКТЫ', parts: 'ЧАСТИ', does: 'ФУНКЦИЯ', who: 'КТО ЛЕЧИТ', where: 'ГДЕ', dent: 'Стоматология', inBody: '🧍 Показать в теле', play: '▶ Как это работает', stop: '⏸ Стоп',
    scanB: '🔬 Сканировать изнутри', scanX: '✕ Закрыть скан', uni: 'Университетский уровень', ai: '🤖 Спросить ИИ', aiQ: n => `Объясни студенту на русском языке, что такое «${n}»: строение, функции и основные болезни.`,
    scanT: 'СКАН', sTis: 'ткани органа', sArt: 'артерии', sVein: 'вены', sNerve: 'нервы',
    weight: 'Масса', size: 'Размер', work: 'Работа', flow: 'Поток', count: 'Число', note: 'Интересно', time: 'Время', fav: 'Избранное', none: 'Ничего не найдено.',
    nogl: 'Ваш браузер не может показать 3D-графику (WebGL).', math: 'Математика', body: 'Тело 3D', tgL: 'Скрыть / показать список органов', tgR: 'Скрыть / показать панель сведений', model: '3D-модель', ana: 'Анатомия' },
  en: { sub: 'Biology · 3D organ library', lib: 'ALL ORGANS', q: 'Search: heart, yurak, мозг…', load: 'Loading the 3D model…',
    rot: 'Rotate', zin: 'Closer', zout: 'Farther', cut: 'Section', lab: 'Labels', how: 'Works', reset: 'Reset', scan: 'Scan',
    noteT: 'Tip', noteB: 'Turn the organ with the mouse or a finger. Press a dot to see the name of that part. "Scan" shows the inside of the organ, like an MRI.',
    facts: 'KEY FACTS', parts: 'PARTS', does: 'WHAT IT DOES', who: 'WHO TREATS IT', where: 'WHERE', dent: 'Dentistry', inBody: '🧍 See it in the body', play: '▶ How it works', stop: '⏸ Stop',
    scanB: '🔬 Scan the inside', scanX: '✕ Close the scan', uni: 'University level', ai: '🤖 Ask AI', aiQ: n => `Explain to a student in English what the "${n}" is: its structure, its functions and its main diseases.`,
    scanT: 'SCAN', sTis: 'organ tissue', sArt: 'arteries', sVein: 'veins', sNerve: 'nerves',
    weight: 'Weight', size: 'Size', work: 'Work', flow: 'Flow', count: 'Count', note: 'Did you know', time: 'Time', fav: 'Favourites', none: 'Nothing found.',
    nogl: 'Your browser cannot show 3D graphics (WebGL).', math: 'Maths', body: 'Body 3D', tgL: 'Hide / show the organ list', tgR: 'Hide / show the info panel', model: '3D model', ana: 'Anatomy' } };
const u = k => L[LANG][k];
const tx = v => v == null ? '' : (typeof v === 'string' ? v : (v[LANG] || v.uz));
const ICON = { weight: '⚖️', size: '📏', work: '⚙️', flow: '🌊', count: '🔢', note: '💡', time: '⏱️' };
const CREDIT = {
  heart: ['Realistic Human Heart', 'neshallads', 'realistic-human-heart-3f8072336ce94d18b3d0d055a1ece089'],
  brain: ['Brain Realistic FREE', 'darklord3d', 'brain-realistic-free-756bc05dd59e4f3ca1a93ffcc57a8994'],
  lungs: ['Realistic Human Lungs', 'neshallads', 'realistic-human-lungs-ce09f4099a68467880f46e61eb9a3531'],
  stomach: ['Realistic Stomach', 'Brain Diagno', 'realistic-stomach-07859d72489d4f818e508b3738ab7449'],
  eye: ['Human Eye', 'albindristig', 'human-eye-b42d09ed18034063a528d9b1a2a9654a'],
  liver: ['Human liver and gallbladder', 'ElliotSS', 'human-liver-and-gallbladder-6c4e9bd0d49f4828b804259330c0c6c4'],
  intestine: ['Small and large intestine', 'antonia.sundberg', 'small-and-large-intestine-8a1ca8e3ca224cdeb9264674416bde38'],
  kidney: ['Kidney', 'cgmac', 'kidney-686992c2a7fb456eaa8997b0366f4062'],
  uterus: ['Uterus', 'Beste Zengin', 'uterus-0c543295600d4feaa3bf723cc1bb1730'],
  pancreas: ['Pancreas', 'CAPTAAINRO', 'pancreas-393c64c5d3644a5ea9a598354ce6e749'],
  mouth: ['Human mouth detailed', 'Mince', 'human-mouth-detailed-522eda0ec0e3413a914b1b298a791320'],
  diaphragm: ['Human Diaphragm', 'Devden', 'human-diaphragm-b62b76467c6948fbb735c78c0c428d65'],
  skull: ['Skull', 'Diego Luján García', 'skull-9118b734cc904d2db5b967a2c1b409f7'],
  spine: ['The human spinal column', 'scratchi 3D', 'the-human-spinal-column-bcd9eee09ce044ef98a69c315aa792e2'],
  ear: ['Ear anatomy', 'maryswet9', 'ear-anatomy-da5b25e8ef0245658d573f3e44fc8eba'],
  thyroid: ['Thyroid', 'ShapeShiftingBlob', 'thyroid-b7e522c4f5dc4cea97d04a3d6773e96f'],
  pelvisf: ['Female Reproductive System', 'Stanford Medicine EdTech', 'female-reproductive-system-c4d5e725198d4a1997c641d548bb20ce'],
  shoulder: ['Shoulder joint', 'arloopa', 'shoulder-joint-d3191cc41b9c4c94b393e1c26c4f0b02'] };
// the library: the 15 realistic organs, then every other organ of the body as its anatomy mesh, grouped by system
const RICH = new Set(D.lib.map(e => e.org));
D.lib.forEach(e => { e.ana = D.scan[e.f] || [e.org]; });
const GEN = Object.keys(D.org).filter(id => !RICH.has(id) && !D.skip.includes(id)).map(id => ({ f: id, org: id, gen: true, t: D.org[id].t, tag: D.org[id].w,
  anim: 'none', rot: D.genModel[id] ? D.genModel[id][1] : (D.ctx[id] && D.ctx[id][3]) || [0, 0, 0], only: null, model: (D.genModel[id] || [null])[0], ctx: D.ctx[id] || null, facts: D.org[id].f ? [{ kind: 'note', value: D.org[id].f }] : [], parts: [], steps: [], ana: [id] }));
const SYSO = Object.keys(D.sys);
const LIB = [...D.lib, ...GEN].sort((a, b) => SYSO.indexOf(D.org[a.org].sys) - SYSO.indexOf(D.org[b.org].sys) || (!!a.gen - !!b.gen));
const BY = Object.fromEntries(LIB.map(e => [e.f, e]));
const ST = { f: null, q: '', favOnly: false, rot: true, labels: true, cut: false, cutV: 0, part: null, play: false, step: 0, scan: false };
let FAV = new Set();
try { FAV = new Set(JSON.parse(localStorage.getItem('matqalqon-organfav') || '[]')); const s = JSON.parse(localStorage.getItem('matqalqon-organs') || '{}'); if (s.labels === false) ST.labels = false; if (s.note === false) $('note').remove(); } catch (e) {}
const save = () => { try { localStorage.setItem('matqalqon-organfav', JSON.stringify([...FAV])); localStorage.setItem('matqalqon-organs', JSON.stringify({ labels: ST.labels, note: !!$('note') })); } catch (e) {} };

// ---------- the stage ----------
const stage = $('stage');
// smooth on any device: while frames come slowly, draw fewer pixels (sharpness steps down, never below 0.75)
const DPR = { v: Math.min(devicePixelRatio || 1, 2), slow: 0 };
function tuneDPR(ms) {
  if (document.hidden || ms > 1500) return;   // a slow frame (up to 1.5 s) counts; a longer pause (tab switch, unpacking) does not
  DPR.slow = ms > 26 ? DPR.slow + 1 : Math.max(0, DPR.slow - 1);
  if (DPR.slow > 24 && DPR.v > 0.75) { DPR.slow = 0; DPR.v = Math.max(0.75, DPR.v - 0.25); renderer.setPixelRatio(DPR.v); resize(); }
}
let renderer = null;
try { renderer = new THREE.WebGLRenderer({ antialias: (devicePixelRatio || 1) < 1.5, alpha: true, powerPreference: 'high-performance' }); }
catch (e) { $('nogl').style.display = 'grid'; $('nogl').textContent = u('nogl'); }
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.05, 100);
const HOME = new THREE.Vector3(0.9, 0.55, 6.2);
camera.position.copy(HOME);
let controls = null;
if (renderer) {
  renderer.setPixelRatio(DPR.v); renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.localClippingEnabled = true;
  stage.prepend(renderer.domElement);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  controls = new OrbitControls(camera, renderer.domElement); controls.enableDamping = true; controls.dampingFactor = 0.08;
  controls.minDistance = 2.2; controls.maxDistance = 12; controls.autoRotateSpeed = 0.9; controls.target.set(0, 0, 0); if (window.MQ360) MQ360(controls);   // every side, over the top too
  if (window.MQNAV) MQNAV.add(controls);   // arrows move the view (app/web/nav3d.js)
  controls.addEventListener('start', () => { fly = null; });
}
scene.add(new THREE.HemisphereLight(0xfff4ea, 0xc8a890, 0.7));
const key = new THREE.DirectionalLight(0xfff0e0, 1.6); key.position.set(3, 5, 4); scene.add(key);
const rim = new THREE.DirectionalLight(0xffd6c4, 0.8); rim.position.set(-4, 2, -3); scene.add(rim);
// no plinth (owner, 2026-12-21): only a soft contact shadow under the organ
const PED = new THREE.Group(); scene.add(PED);
{ const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(90,60,40,.22)'); gr.addColorStop(0.6, 'rgba(90,60,40,.07)'); gr.addColorStop(1, 'rgba(90,60,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; PED.add(sh); }
PED.position.y = -1.42;
// the organ: HOLD (bobs gently) > PIV (animation scale) > MODEL
const HOLD = new THREE.Group(), PIV = new THREE.Group(); HOLD.add(PIV); scene.add(HOLD);
const LOADER = new GLTFLoader(); LOADER.setMeshoptDecoder(MeshoptDecoder);
const CACHE = {};
function loadModel(f) {
  if (CACHE[f]) return CACHE[f];
  return CACHE[f] = new Promise((ok, no) => {
    if (window.MQDETAIL && window.MQDETAIL[f]) return ok();
    const s = document.createElement('script'); s.src = `bio/detail/${f}.js`; s.onload = ok; s.onerror = no; document.head.appendChild(s);
  }).then(async () => {
    await MeshoptDecoder.ready;
    const bin = Uint8Array.from(atob(window.MQDETAIL[f]), c => c.charCodeAt(0)); delete window.MQDETAIL[f];
    return (await new Promise((r, j) => LOADER.parse(bin.buffer, '', r, j))).scene;
  });
}
// the neighbours around an anatomy page: bones as they are, soft organs as glass
const CMAT = {};
function ctxMat(key, mode) {
  if (mode === 'solid') return tissueMat(key);
  const k = key + '~glass'; if (CMAT[k]) return CMAT[k];
  return CMAT[k] = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(styleOf(key)[0]).lerp(new THREE.Color('#6f5f5a'), 0.3), roughness: 0.35, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide });
}
// ---------- the anatomy meshes of the body: every organ without a realistic model, and the scan ----------
const b64buf = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer;
const script = (src, have) => new Promise((ok, no) => { if (have()) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
const PK = {};   // pack -> Promise of { organ id: [meshes placed in body space (dm, feet at y 0, facing +z)] }
function anatPack(name) {
  if (PK[name]) return PK[name];
  if (name === 'drawn') return PK[name] = script('bio/drawn.js', () => window.MQDRAWN).then(() => {
    const out = {};
    for (const [id, list] of Object.entries(window.MQDRAWN.org)) out[id] = list.map(([key, pb, ib, mn, mx]) => {
      const q = new Int16Array(b64buf(pb)), n = q.length / 3, P = new Float32Array(n * 3);
      for (let i = 0; i < n * 3; i++) { const c = i % 3; P[i] = mn[c] + (q[i] + 32768) / 65535 * (mx[c] - mn[c]); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3));
      g.setIndex(new THREE.BufferAttribute(n < 65536 ? new Uint16Array(b64buf(ib)) : new Uint32Array(b64buf(ib)), 1)); g.computeVertexNormals();
      const m = new THREE.Mesh(g); m.userData.key = key; return m; });
    window.MQDRAWN = { org: {} }; return out; });
  return PK[name] = script(`bio/${name}.js`, () => window.MQBODY && window.MQBODY[name]).then(async () => {
    await MeshoptDecoder.ready; const out = {};
    for (const b64 of window.MQBODY[name]) {
      const gl = await new Promise((r, j) => LOADER.parse(b64buf(b64), '', r, j)); gl.scene.updateMatrixWorld(true);
      const list = []; gl.scene.traverse(m => { if (m.isMesh) list.push(m); });
      for (const m of list) { let p = m, id = null, t = ''; while (p && !id) { const [a, b = ''] = p.name.split('~'); if (D.org[a]) { id = a; t = b; } p = p.parent; }
        if (!id) continue; m.matrixWorld.decompose(m.position, m.quaternion, m.scale); m.removeFromParent();
        if (!m.geometry.attributes.normal) m.geometry.computeVertexNormals(); m.userData.key = t ? id + '~' + t : id; (out[id] = out[id] || []).push(m); } }
    delete window.MQBODY[name]; return out; });
}
// a group of the anatomy meshes of these organs, each with the material mk(tissue key, organ id) gives
async function anatGroup(ids, mk) {
  const names = new Set(); ids.forEach(id => { if (D.drawn.includes(id)) names.add('drawn'); if (!D.drawnOnly.includes(id)) names.add(D.pack[id]); });
  const got = await Promise.all([...names].map(anatPack)), g = new THREE.Group();
  for (const id of ids) for (const P of got) for (const m of P[id] || []) {
    const c = new THREE.Mesh(m.geometry, mk(m.userData.key, id)); c.position.copy(m.position); c.quaternion.copy(m.quaternion); c.scale.copy(m.scale);
    c.userData = { key: m.userData.key, id }; g.add(c); }
  return g;
}
const styleOf = key => D.style[key] || D.style[key.split('~')[0]] || ['#c98a80', 0.5, 0.3];
// tissue: the body's colours, with a fine mottling so it does not look like plastic
const NOISE = 'varying vec3 vOP;\nfloat hs3(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 45.164))) * 43758.5453); }\n'
  + 'float vn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hs3(i), hs3(i + vec3(1,0,0)), f.x), mix(hs3(i + vec3(0,1,0)), hs3(i + vec3(1,1,0)), f.x), f.y),'
  + ' mix(mix(hs3(i + vec3(0,0,1)), hs3(i + vec3(1,0,1)), f.x), mix(hs3(i + vec3(0,1,1)), hs3(i + vec3(1,1,1)), f.x), f.y), f.z); }\n';
const TMAT = {};
function tissueMat(key) {
  if (TMAT[key]) return TMAT[key];
  const [c, r, cc] = styleOf(key), m = new THREE.MeshPhysicalMaterial({ color: c, roughness: r, clearcoat: cc, clearcoatRoughness: 0.3, sheen: 0.3, sheenRoughness: 0.6,
    sheenColor: new THREE.Color(c).lerp(new THREE.Color('#ffb09a'), 0.3) });
  m.onBeforeCompile = sh => {
    sh.vertexShader = 'varying vec3 vOP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP = position;');
    sh.fragmentShader = NOISE + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nfloat nz = 0.6 * vn3(vOP * 30.0) + 0.4 * vn3(vOP * 95.0); diffuseColor.rgb *= 0.84 + 0.3 * nz;');
  };
  m.customProgramCacheKey = () => 'tissue-lib';
  return TMAT[key] = m;
}
// 🔬 the scan: X-ray light (bright edges, clear inside) on a dark screen, and a scan line sweeping up and down
const XR = { uY0: { value: -1 }, uY1: { value: 1 } };
function xrayMat(col, k = 1, add = true) {   // add: glowing (vessels); else layers blend towards the colour and never burn to white (tissue)
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, clipping: true,
    uniforms: { uC: { value: new THREE.Color(col) }, uK: { value: k }, uT: U.uT, uY0: XR.uY0, uY1: XR.uY1 },
    vertexShader: `#include <clipping_planes_pars_vertex>
varying vec3 vN, vV; varying float vY;
void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vY = wp.y; vec4 mvPosition = viewMatrix * wp; vV = -mvPosition.xyz;
  vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,
    fragmentShader: `#include <clipping_planes_pars_fragment>
uniform vec3 uC; uniform float uK, uT, uY0, uY1; varying vec3 vN, vV; varying float vY;
void main(){
#include <clipping_planes_fragment>
  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.7);
  float sy = mix(uY0, uY1, 0.5 + 0.5 * sin(uT * 0.9)), band = exp(-pow((vY - sy) / ((uY1 - uY0) * 0.02 + 0.001), 2.0));
#ifdef ADD
  gl_FragColor = vec4(uC * (0.05 + 0.85 * f) * uK + vec3(0.6, 0.9, 1.0) * band * 0.55, 1.0);
#else
  gl_FragColor = vec4(uC * (0.55 + 0.6 * f) + vec3(0.6, 0.9, 1.0) * band * 0.5, clamp((0.07 + 0.7 * f) * uK + band * 0.35, 0.0, 1.0));
#endif
}`, defines: add ? { ADD: 1 } : {} });
}
const VCOL = { arteries: '#ff4d4d', aorta: '#ff4d4d', veins: '#4d82ff', venacava: '#4d82ff', pulmonary: '#9a6bff', nerves: '#ffd84d', spinalcord: '#ffd84d' };
const brightOf = key => '#' + new THREE.Color(styleOf(key)[0]).lerp(new THREE.Color('#bfe6ff'), 0.35).getHexString();
let SCAN = null, SCANF = null, SAVED = null, SCANP = null, SCANL = null;
// the nerves: only where they are the point (brain, spine, senses, bones, muscles); elsewhere the chest wall's nerves only confuse
const NERVY = e => ['brain', 'spine', 'eye', 'ear', 'skull', 'mouth'].includes(e.f) || (e.gen && ['nerv', 'sense', 'skel', 'joint', 'musc'].includes((D.org[e.org] || {}).sys));
async function startScan() {
  const e = BY[ST.f]; if (!e || !MODEL) return;
  ST.scan = true; stopTour(); render(); stage.classList.add('scan'); $('load').style.display = 'grid';
  let nT = 0; const f = ST.f, tis = await anatGroup(e.ana, key => (nT++, xrayMat(brightOf(key), 1.15, false))),
    ves = await anatGroup(D.vessels.filter(v => !e.ana.includes(v) && (!/nerves|spinalcord/.test(v) || NERVY(e))), (key, id) => xrayMat(VCOL[id] || '#ffffff', 1.4));
  $('load').style.display = 'none';
  if (!ST.scan || ST.f !== f) return;
  endScanObjects();
  const A = new THREE.Group(); A.add(tis, ves);
  // fit and clip to the organ's own parts, not to the great vessels that leave it
  const AB = new THREE.Box3(); const main = id => !D.vessels.includes(id) || id === e.ana[0];
  tis.traverse(o => { if (o.isMesh && main(o.userData.id)) AB.expandByObject(o); });
  if (AB.isEmpty()) tis.traverse(o => { if (o.isMesh) AB.expandByObject(o); }); if (AB.isEmpty()) return;
  if (e.gen && !e.model) { A.scale.copy(MODEL.scale); A.position.copy(MODEL.position); }
  else { const as = AB.getSize(new THREE.Vector3()), ts = BOX.getSize(new THREE.Vector3()), k = Math.min(ts.x / as.x, ts.y / as.y, ts.z / as.z) * 0.98;
    A.scale.setScalar(k); A.position.copy(BOX.getCenter(new THREE.Vector3())).sub(AB.getCenter(new THREE.Vector3()).multiplyScalar(k)); }
  // many layers on top of each other (the brain's folds) add up to white: dim each one by their number
  const kT = Math.min(1, Math.max(0.3, 2.6 / Math.sqrt(Math.max(1, nT)))); tis.traverse(o => { if (o.isMesh && o.material.uniforms && o.material.uniforms.uK) o.material.uniforms.uK.value *= kT; });
  A.updateMatrixWorld(true);
  // the vessels and nerves only inside the organ's box (a little larger)
  const wb = AB.clone().applyMatrix4(A.matrixWorld); wb.expandByVector(wb.getSize(new THREE.Vector3()).multiplyScalar(0.03));
  const planes = SCANP = [[1, 0, 0, -wb.min.x], [-1, 0, 0, wb.max.x], [0, 1, 0, -wb.min.y], [0, -1, 0, wb.max.y], [0, 0, 1, -wb.min.z], [0, 0, -1, wb.max.z]].map(([x, y, z, c]) => new THREE.Plane(new THREE.Vector3(x, y, z), c));
  SCANL = planes.map(q => q.clone().applyMatrix4(new THREE.Matrix4().copy(A.matrixWorld).invert()));   // the box in the scan's own frame: kept on it as the organ beats or turns
  const clip = o => { if (o.isMesh) { o.material = o.material.clone(); o.material.clippingPlanes = planes; } };
  ves.traverse(clip); tis.traverse(o => { if (!main(o.userData.id)) clip(o); });
  XR.uY0.value = wb.min.y; XR.uY1.value = wb.max.y;
  // the organ itself: gone (its anatomy is the scan) or a faint glass shell (the realistic model)
  SAVED = []; MODEL.traverse(o => { if (o.isMesh) { SAVED.push([o, o.material]); o.material = xrayMat('#9fbdd6', 0.45); } });
  MODEL.visible = false; PIV.add(A);   // the realistic model and the atlas never line up exactly: the scan shows the atlas alone
  SCAN = A; SCANF = f; PED.visible = false;
  const has = id => ves.children.some(m => m.userData.id === id);
  $('scanL').innerHTML = `<b>🔬 ${esc(u('scanT'))}</b><i style="background:#bfe6ff"></i>${esc(u('sTis'))}<br>` + [['arteries', '#ff4d4d', 'sArt'], ['veins', '#4d82ff', 'sVein'], ['nerves', '#ffd84d', 'sNerve']]
    .filter(([id]) => has(id) || (id === 'arteries' && has('aorta')) || (id === 'veins' && has('venacava')) || (id === 'nerves' && has('spinalcord'))).map(([, c, k]) => `<i style="background:${c}"></i>${esc(u(k))}`).join('<br>');
}
function endScanObjects() {
  if (SCAN) { SCAN.removeFromParent(); SCAN = null; SCANP = SCANL = null; }
  if (SAVED) { SAVED.forEach(([o, m]) => { o.material = m; }); SAVED = null; }
  if (MODEL) MODEL.visible = true; PED.visible = true;
}
function stopScan() { ST.scan = false; endScanObjects(); stage.classList.remove('scan'); }
// shared uniforms of the animations (time, waves) and the cut
const U = { uT: { value: 0 }, uAmp: { value: 0 }, uK: { value: 1 } };
const CUT = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
function prep(m, e) {   // a material of the model: environment, the wave (stomach, intestines), the cut
  m.envMapIntensity = 0.95;
  if (e.anim === 'wave') {
    m.onBeforeCompile = sh => { Object.assign(sh.uniforms, U);
      sh.vertexShader = 'uniform float uT, uAmp, uK;\n' + sh.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nvec3 wp = (modelMatrix * vec4(position, 1.0)).xyz; transformed += objectNormal * uAmp * (0.5 + 0.5 * sin((wp.x * 0.6 + wp.y) * uK - uT * 3.2));'); };
    m.customProgramCacheKey = () => 'wave';
  }
}
let MODEL = null, PARTS = [], BOX = null;
async function show(f) {
  const e = BY[f]; if (!e) return;
  if (ST.scan) stopScan();
  ST.f = f; ST.part = null; ST.cut = false; ST.cutV0 = 0; $('cutR').value = 0; stopTour(); render(); setHash(f);
  $('load').style.display = 'grid';
  let sc; try { sc = e.gen && e.model ? await loadModel(e.model) : e.gen ? await anatGroup([...e.ana, ...(e.ctx ? e.ctx[0] : [])], (key, id) => e.ana.includes(id) ? tissueMat(key) : ctxMat(key, e.ctx[1])) : await loadModel(f); } catch (err) { console.error('organs: could not load', f, err); $('load').style.display = 'none'; return; }
  if (ST.f !== f) return;
  $('load').style.display = 'none';
  if (MODEL) PIV.remove(MODEL);
  const only = e.only ? new RegExp(e.only) : null;
  const m = new THREE.Group(), inner = sc; m.add(inner); inner.rotation.set(...e.rot); inner.position.set(0, 0, 0); inner.scale.setScalar(1);
  inner.traverse(o => { if (o.isMesh) { o.visible = !only || only.test(o.name) || only.test(o.parent ? o.parent.name : '');
    o.material = o.material.clone(); prep(o.material, e); } });
  m.updateMatrixWorld(true);
  // size: the visible model fills a 2.4-unit box, centred over the pedestal
  // a page among neighbours: the frame is the organ's box grown by k on each side (and no larger than all of them)
  let EL = null;
  if (e.gen && e.ctx) { const ob = new THREE.Box3(), all = new THREE.Box3(), iw = new THREE.Matrix4().copy(inner.matrixWorld).invert();
    inner.traverse(o => { if (o.isMesh) { const bb = new THREE.Box3().setFromObject(o).applyMatrix4(iw); all.union(bb); if (e.ana.includes(o.userData.id)) ob.union(bb); } });
    const os = ob.getSize(new THREE.Vector3()), g = Math.max(os.x, os.y, os.z) * e.ctx[2];
    EL = ob.clone().expandByScalar(g).intersect(all); }
  const fitBox = () => { if (EL) return EL.clone().applyMatrix4(inner.matrixWorld); const bb = new THREE.Box3(); inner.traverse(o => { if (o.isMesh && o.visible) bb.expandByObject(o); }); return bb; };
  const b = fitBox(), s = b.getSize(new THREE.Vector3()), k = 2.4 / Math.max(s.x, s.y, s.z);
  m.scale.setScalar(k); m.updateMatrixWorld(true);
  m.position.sub(fitBox().getCenter(new THREE.Vector3())); m.updateMatrixWorld(true);
  BOX = fitBox();
  if (EL) { const W = BOX.clone().expandByScalar(0.005), pl = [[1, 0, 0, -W.min.x], [-1, 0, 0, W.max.x], [0, 1, 0, -W.min.y], [0, -1, 0, W.max.y], [0, 0, 1, -W.min.z], [0, 0, -1, W.max.z]]
      .map(([x, y, z, c]) => new THREE.Plane(new THREE.Vector3(x, y, z), c));
    inner.traverse(o => { if (o.isMesh && !e.ana.includes(o.userData.id)) { o.userData.clip = pl; o.material.clippingPlanes = pl; }
      else if (o.isMesh && e.ctx[1] === 'glass') { const sc2 = new THREE.Color(D.sys[D.org[e.org].sys].col);   // among glass: the organ in its system's colour
        o.material.color.lerp(sc2, 0.55); o.material.emissive = sc2; o.material.emissiveIntensity = 0.3; }
      else if (o.isMesh) { o.material.emissive = new THREE.Color(styleOf(o.userData.key)[0]); o.material.emissiveIntensity = 0.12; } }); }
  PED.position.y = BOX.min.y - 0.06;
  MODEL = m; PIV.add(m); PIV.scale.setScalar(1); PIV.rotation.set(0, 0, 0); HOLD.position.set(0, 0, 0);
  U.uAmp.value = 0; U.uK.value = 6.0;
  placeParts(e);
  setCut(); view('reset');
  const cf = e.gen && e.model ? e.model : f;
  $('credit').innerHTML = e.gen && !e.model ? `${esc(u('model'))}: <a href="https://lifesciencedb.jp/bp3d/" target="_blank" rel="noopener">BodyParts3D</a> · DBCLS · <a href="https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en" target="_blank" rel="noopener">CC BY-SA</a>` : CREDIT[cf] ? `${esc(u('model'))}: <a href="https://sketchfab.com/3d-models/${esc(CREDIT[cf][2])}" target="_blank" rel="noopener">${esc(CREDIT[cf][0])}</a> · ${esc(CREDIT[cf][1])} · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>` : '';
}
// the parts: a ray from the chosen side of the box finds the surface; an anchor there carries the dot
const VIEWS = { f: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], b: [[-1, 0, 0], [0, 1, 0], [0, 0, -1]], l: [[0, 0, 1], [0, 1, 0], [-1, 0, 0]], r: [[0, 0, -1], [0, 1, 0], [1, 0, 0]] };
function placeParts(e) {
  PARTS.forEach(p => p.a.removeFromParent()); PARTS = [];
  const meshes = []; MODEL.traverse(o => { if (o.isMesh && o.visible) meshes.push(o); });
  const c = BOX.getCenter(new THREE.Vector3()), h = BOX.getSize(new THREE.Vector3()).multiplyScalar(0.5), ray = new THREE.Raycaster();
  for (const p of e.parts) {
    const [ri, up, fw] = VIEWS[p.view].map(a => new THREE.Vector3(...a));
    const hr = Math.abs(ri.dot(h)), hu = h.y, hf = Math.abs(fw.dot(h));
    const o = c.clone().addScaledVector(ri, p.u * hr).addScaledVector(up, p.v * hu).addScaledVector(fw, hf + 3);
    ray.set(o, fw.clone().negate());
    let hit = ray.intersectObjects(meshes, false)[0];
    if (!hit) hit = snap(meshes, o, fw.clone().negate());
    const at = hit ? hit.point : c.clone().addScaledVector(ri, p.u * hr).addScaledVector(up, p.v * hu).addScaledVector(fw, hf * 0.5);
    const n = hit && hit.face ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld) : fw.clone();
    const a = new THREE.Object3D(); a.position.copy(MODEL.worldToLocal(at.clone())); MODEL.add(a);
    const nl = n.clone().transformDirection(new THREE.Matrix4().copy(MODEL.matrixWorld).invert());
    PARTS.push({ ...p, a, n: nl, hit: !!hit });
  }
  renderDots();
}
// a ray that misses a thin part: take the surface point closest to the ray (the front one on ties)
function snap(meshes, o, d) {
  const v = new THREE.Vector3(), w = new THREE.Vector3(); let best = null, bd = 1e9;
  for (const m of meshes) { const pos = m.geometry.attributes.position, st = Math.max(1, Math.floor(pos.count / 4000));
    for (let i = 0; i < pos.count; i += st) { v.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld);
      const t = w.copy(v).sub(o).dot(d), dist = w.copy(o).addScaledVector(d, t).distanceTo(v) + t * 0.02;
      if (dist < bd) { bd = dist; best = { point: v.clone(), face: null, object: m }; } } }
  return best;
}
function renderDots() {
  const e = BY[ST.f]; $('dots').innerHTML = e && ST.labels ? e.parts.map((p, i) => `<button class="dot${ST.part === p.key ? ' on' : ''}" data-i="${i}" title="${esc(tx(p.name))}"></button>`).join('') : '';
}
const _v = new THREE.Vector3(), _n = new THREE.Vector3(), _c = new THREE.Vector3();
function updateDots() {
  const els = $('dots').children, w = stage.clientWidth, hh = stage.clientHeight;
  for (let i = 0; i < els.length; i++) { const p = PARTS[i]; if (!p) continue;
    p.a.getWorldPosition(_v); _n.copy(p.n).transformDirection(MODEL.matrixWorld); _c.copy(camera.position).sub(_v).normalize();
    const back = _n.dot(_c) < -0.05 || (ST.cut && p.a.position.x * MODEL.scale.x + MODEL.position.x > ST.cutV);
    _v.project(camera); const x = (_v.x + 1) / 2 * w, y = (1 - _v.y) / 2 * hh;
    els[i].style.left = x + 'px'; els[i].style.top = y + 'px'; els[i].classList.toggle('back', back);
    els[i].classList.toggle('pulse', ST.play && ST.part === p.key);
    if (ST.part === p.key) placePop(x, y, back); }
  if (!ST.part) $('pop').style.display = 'none';
}
function placePop(x, y, back) {
  const pop = $('pop'); if (back && !ST.play) { pop.style.display = 'none'; return; }
  pop.style.display = 'block'; const w = stage.clientWidth;
  pop.style.left = Math.min(w - pop.offsetWidth - 8, Math.max(8, x + 16)) + 'px'; pop.style.top = Math.max(8, y - pop.offsetHeight - 12) + 'px';
}
function pickPart(key, fly2 = true) {
  const e = BY[ST.f], p = e && e.parts.find(q => q.key === key); ST.part = p ? key : null;
  if (p) { $('pop').innerHTML = `<b>${esc(tx(p.name))}</b>${esc(tx(p.what))}`; $('pop').style.display = 'block'; }
  [...$('dots').children].forEach((d, i) => d.classList.toggle('on', PARTS[i] && PARTS[i].key === ST.part));
  document.querySelectorAll('#info .parts button').forEach(b => b.classList.toggle('on', b.dataset.p === ST.part));
  if (p && fly2) lookAtPart(p.key);
}
function lookAtPart(key) {   // turn the camera to face that part of the surface
  const P = PARTS.find(q => q.key === key); if (!P) return;
  const at = P.a.getWorldPosition(new THREE.Vector3()), n = P.n.clone().transformDirection(MODEL.matrixWorld);
  n.y = n.y * 0.6 + 0.15; n.normalize();
  const d = camera.position.distanceTo(controls.target);
  flyTo(at.clone().multiplyScalar(0.35).addScaledVector(n, Math.max(3.6, Math.min(d, 5.2))), at.clone().multiplyScalar(0.35));
}
// "how it works": the animation of the organ plus a tour of its parts, one step every few seconds
let tourT = null;
function startTour() {
  const e = BY[ST.f]; if (!e) return;
  ST.play = true; ST.step = 0; ST.rot = false; renderTools(); renderInfo();
  if (!e.steps.length) { $('steps').style.display = 'none'; return; }
  $('steps').style.display = 'flex'; goStep(0);
}
function goStep(i) {
  const e = BY[ST.f]; if (!e || !e.steps.length) return;
  ST.step = (i + e.steps.length) % e.steps.length; const s = e.steps[ST.step];
  $('stepN').textContent = `${ST.step + 1}/${e.steps.length}`; $('stepP').textContent = tx(s.text);
  if (s.part) pickPart(s.part); else { pickPart(null, false); view('reset'); }
  clearTimeout(tourT); tourT = setTimeout(() => { if (ST.play) goStep(ST.step + 1); }, 7000);
}
function stopTour() { ST.play = false; clearTimeout(tourT); $('steps').style.display = 'none'; }
// the cut: a plane across the organ (from the left), the inside shown from behind
function setCut() {
  MODEL && !ST.scan && MODEL.traverse(o => { if (!o.isMesh || !o.material || o.isPoints) return; const base = o.userData.clip || null, want = ST.cut ? [CUT, ...(base || [])] : base;
    if (o.material.clippingPlanes !== want) { o.material.clippingPlanes = want; o.material.side = ST.cut ? THREE.DoubleSide : THREE.FrontSide; o.material.needsUpdate = true; } });
  $('cut').style.display = ST.cut ? 'block' : 'none';
  const w = BOX ? (BOX.max.x - BOX.min.x) / 2 : 1; ST.cutV = (ST.cutV0 || 0) / 100 * w * 1.02; CUT.constant = ST.cutV;
}
// ---------- camera ----------
let fly = null;
function flyTo(p, t) { if (!controls) return; window.MQ360 && MQ360.level(controls); fly = { p0: camera.position.clone(), t0: controls.target.clone(), p, t, k: 0 }; }
function view(v) {
  if (!controls) return;
  if (v === 'reset') flyTo(HOME.clone(), new THREE.Vector3(0, -0.1, 0));
  else { const d = camera.position.distanceTo(controls.target) * (v === 'in' ? 0.78 : 1.28), dir = camera.position.clone().sub(controls.target).normalize();
    flyTo(controls.target.clone().addScaledVector(dir, Math.max(controls.minDistance, Math.min(controls.maxDistance, d))), controls.target.clone()); }
}
function resize() {
  if (!renderer) return; const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h;
  camera.fov = w / h < 0.8 ? 40 : 30; camera.updateProjectionMatrix();
}
// ---------- the panels ----------
const orgOf = e => D.org[e.org] || {};
function sysOf(e) { const o = orgOf(e); return D.sys[o.sys] || { t: '', col: '#e8775a', ic: '' }; }
function renderList() {
  const q = ST.q.trim().toLowerCase(), th = window.MQTHUMB || {};
  const rows = LIB.filter(e => (!ST.favOnly || FAV.has(e.f)) && (!q || ['uz', 'ru', 'en'].some(l => (e.t[l] || '').toLowerCase().includes(q)) || (orgOf(e).la || '').toLowerCase().includes(q)));
  // rebuild only when the rows change; picking an organ just moves the highlight, so the list never jumps or flickers
  const L = $('list'), key = [LANG, ST.favOnly, q, [...FAV].join(), Object.keys(th).length].join('|');
  if (renderList.key === key) { L.querySelectorAll('.row').forEach(r => r.classList.toggle('on', r.dataset.f === ST.f)); $('favF').classList.toggle('on', ST.favOnly); return; }
  renderList.key = key; const top = L.scrollTop;
  let last = null;
  L.innerHTML = rows.length ? rows.map(e => { const sy = orgOf(e).sys, hd = sy !== last ? `<div class="grp">${esc(D.sys[sy].ic)} ${esc(tx(D.sys[sy].t))}</div>` : ''; last = sy;
    return hd + `<div class="row${e.f === ST.f ? ' on' : ''}" data-f="${e.f}" role="button" tabindex="0">${th[e.f] ? `<img src="${th[e.f]}" alt="" loading="lazy">` : '<span class="ph"></span>'}
    <span class="tx"><b>${esc(tx(e.t))}</b><small>${esc(e.gen ? o_la(e) : tx(sysOf(e).t))}</small></span><button class="fav${FAV.has(e.f) ? ' on' : ''}" data-fav="${e.f}" title="${esc(u('fav'))}">♥</button></div>`; }).join('')
    : `<p style="color:var(--mut);font-size:13px;padding:6px">${esc(u('none'))}</p>`;
  $('favF').classList.toggle('on', ST.favOnly); L.scrollTop = top;
  const on = L.querySelector('.row.on'); if (on && !renderList.done) { renderList.done = true; on.scrollIntoView({ block: 'nearest' }); }
}
const o_la = e => orgOf(e).la || '';
const TOOLS = [['rot', '⟳', 'rot'], ['in', '＋', 'zin'], ['out', '－', 'zout'], ['cut', '◐', 'cut'], ['scan', '🔬', 'scan'], ['lab', '◉', 'lab'], ['how', '▶', 'how'], ['reset', '↺', 'reset']];
function renderTools() {
  const on = { rot: ST.rot, cut: ST.cut, lab: ST.labels, how: ST.play, scan: ST.scan }, e = BY[ST.f] || {};
  $('tools').innerHTML = TOOLS.filter(([k]) => !(k === 'lab' && !(e.parts || []).length) && !(k === 'how' && !(e.steps || []).length && (e.anim || 'none') === 'none')).map(([k, ic, t]) => `<button data-tool="${k}" class="${on[k] ? 'on' : ''}" title="${esc(u(t))}">${ic}<small>${esc(u(t))}</small></button>`).join('');
}
function renderInfo() {
  const e = BY[ST.f]; if (!e) { $('info').innerHTML = ''; return; }
  const o = orgOf(e), sy = sysOf(e), play = (e.steps || []).length || e.anim !== 'none';
  const docs = (o.spec || []).filter(s => D.spec[s] && D.spec[s].kind !== 'sci').map(s => `<a href="body.html#${esc(s)}">${esc(tx(D.spec[s].t))}</a>`).join('');
  $('info').innerHTML = `<span class="chip" style="color:${esc(sy.col)}">${esc(sy.ic)} ${esc(tx(sy.t))}</span>
    <h1>${esc(tx(e.t))}</h1><p class="tag">${esc(tx(e.tag))}</p><div class="la">${esc(o.la || '')}</div>
    ${e.facts.length ? `<h5>${esc(u('facts'))}</h5><ul class="facts">${e.facts.map(f => `<li><i>${ICON[f.kind] || '•'}</i><span>${esc(u(f.kind))}</span><b>${esc(tx(f.value))}</b></li>`).join('')}</ul>` : ''}
    <h5>${esc(u('does'))}</h5><p>${esc(tx(o.d))}</p>
    ${e.parts.length ? `<h5>${esc(u('parts'))}</h5><div class="parts">${e.parts.map(p => `<button data-p="${esc(p.key)}" class="${ST.part === p.key ? 'on' : ''}">${esc(tx(p.name))}</button>`).join('')}</div>` : ''}
    ${o.u ? `<details><summary>🎓 ${esc(u('uni'))}</summary><p>${esc(tx(o.u))}</p></details>` : ''}
    ${docs ? `<h5>${esc(u('who'))}</h5><div class="docs">${docs}</div>` : ''}
    <div class="btns">${play ? `<button class="main" id="playB">${esc(ST.play ? u('stop') : u('play'))}</button>` : ''}<button class="${play ? 'sec' : 'main'}" id="scanB">${esc(ST.scan ? u('scanX') : u('scanB'))}</button>
      <a class="sec" href="body.html#${esc(e.org)}">${esc(u('inBody'))}</a>${e.org === 'teeth' ? `<a class="sec" href="dental.html">🦷 ${esc(u('dent'))}</a>` : ''}<button class="ai" id="aiB">${esc(u('ai'))}</button></div>`;
}
function render() {
  document.title = 'MatQalqon — ' + (ST.f ? tx(BY[ST.f].t) + ' · ' : '') + u('sub');
  $('sub').textContent = u('sub'); $('brand').innerHTML = BRAND; $('libT').textContent = `${u('lib')} · ${LIB.length}`; $('q').placeholder = u('q');
  $('bodyA').textContent = '🧍 ' + u('body'); $('tgL').title = u('tgL'); $('tgR').title = u('tgR'); if ($('loadT')) $('loadT').textContent = u('load');
  if ($('note')) { $('noteT').textContent = '📌 ' + u('noteT'); $('noteB').textContent = u('noteB'); }
  renderList(); renderTools(); renderInfo(); renderDots();
  if (ST.part) pickPart(ST.part, false);
  if (ST.play && BY[ST.f] && BY[ST.f].steps.length) { const s = BY[ST.f].steps[ST.step]; $('stepP').textContent = tx(s.text); }
}
function setHash(f) { try { history.replaceState(null, '', '#' + f); } catch (e) {} }
// ---------- events ----------
document.addEventListener('click', ev => {
  const b = ev.target.closest('button,[data-f]'); if (!b) return; const d = b.dataset;
  if (d.fav) { ev.stopPropagation(); FAV.has(d.fav) ? FAV.delete(d.fav) : FAV.add(d.fav); save(); renderList(); return; }
  if (d.f && d.f !== ST.f) { show(d.f); return; }
  if (d.tool) { const t = d.tool;
    if (t === 'rot') ST.rot = !ST.rot;
    if (t === 'in' || t === 'out' || t === 'reset') view(t);
    if (t === 'reset') { if (ST.scan) { stopScan(); render(); } pickPart(null, false); ST.cut = false; ST.cutV0 = 0; $('cutR').value = 0; setCut(); }
    if (t === 'cut') { ST.cut = !ST.cut; setCut(); }
    if (t === 'lab') { ST.labels = !ST.labels; save(); renderDots(); if (!ST.labels) pickPart(null, false); }
    if (t === 'how') { ST.play ? (stopTour(), renderInfo()) : startTour(); }
    if (t === 'scan') { ST.scan ? (stopScan(), render()) : startScan(); }
    renderTools(); return; }
  if (d.i !== undefined && b.classList.contains('dot')) { const p = PARTS[+d.i]; if (p) pickPart(ST.part === p.key ? null : p.key); return; }
  if (d.p) { pickPart(d.p); return; }
  if (b.id === 'playB') { ST.play ? (stopTour(), renderInfo(), renderTools()) : startTour(); return; }
  if (b.id === 'scanB') { ST.scan ? (stopScan(), render()) : startScan(); return; }
  if (b.id === 'aiB') { aiSheet(u('aiQ')(tx(BY[ST.f].t))); return; }
  if (b.id === 'favF') { ST.favOnly = !ST.favOnly; renderList(); return; }
  if (b.id === 'noteX') { $('note').remove(); save(); return; }
  if (b.id === 'stepF') { goStep(ST.step + 1); return; }
  if (b.id === 'stepB') { goStep(ST.step - 1); return; }
  if (b.id === 'stepX') { stopTour(); renderInfo(); renderTools(); return; }
});
$('list').addEventListener('keydown', ev => { const r = ev.target.closest('[data-f]'); if (r && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); show(r.dataset.f); } });
$('q').addEventListener('input', ev => { ST.q = ev.target.value; renderList(); });
$('cutR').addEventListener('input', ev => { ST.cutV0 = +ev.target.value; setCut(); });
const aiOpen = () => { const x = $('aiSheet'); return !!(x && x.style.display && x.style.display !== 'none'); };   // Escape closes the AI chooser first, alone
document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !aiOpen()) { if (ST.play) { stopTour(); renderInfo(); renderTools(); } else pickPart(null, false); } });
// the side panels open and close like the maths page's (owner, 2026-12-22); the choice is kept
const PAN = (() => { try { return JSON.parse(localStorage.getItem('mq-organs-panels')) || {}; } catch (e) { return {}; } })();
const panels = () => { $('app').classList.toggle('noL', !!PAN.l); $('app').classList.toggle('noR', !!PAN.r); $('tgL').classList.toggle('on', !PAN.l); $('tgR').classList.toggle('on', !PAN.r); };
['l', 'r'].forEach(k => $(k === 'l' ? 'tgL' : 'tgR').onclick = () => { PAN[k] = !PAN[k]; try { localStorage.setItem('mq-organs-panels', JSON.stringify(PAN)); } catch (e) {} panels(); });
panels();
addEventListener('resize', resize); if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
// ---------- the loop ----------
let t0 = performance.now(), clock = 0, beat = 0, breath = 0;
function heartScale(b) { const pul = k => Math.exp(-Math.pow((b - k) / 0.045, 2)); return 1 - 0.06 * pul(0.1) - 0.035 * pul(0.32); }
function frame(now) {
  requestAnimationFrame(frame); if (!renderer) return;
  const raw = Math.max(0, (now - t0) / 1000), dt = Math.min(0.05, raw); t0 = now; clock += dt; tuneDPR(raw * 1000);
  if (fly) { fly.k = Math.min(1, fly.k + dt * 1.5); const k = 1 - Math.pow(1 - fly.k, 3);
    camera.position.lerpVectors(fly.p0, fly.p, k); controls.target.lerpVectors(fly.t0, fly.t, k); if (fly.k >= 1) fly = null; }
  const e = BY[ST.f], live = ST.play || (e && e.anim !== 'none' && e.anim !== 'look');
  U.uT.value = clock;
  HOLD.position.y = ST.scan || (e && e.ctx) ? 0 : 0.04 * Math.sin(clock * 1.1);
  PIV.scale.setScalar(1); PIV.rotation.set(0, 0, 0); U.uAmp.value = 0;
  if (e && MODEL && live) {
    if (e.anim === 'beat') { beat = (beat + dt * 72 / 60) % 1; PIV.scale.setScalar(heartScale(beat)); }
    if (e.anim === 'breath') { breath = (breath + dt * 15 / 60) % 1; const b = 0.5 - 0.5 * Math.cos(breath * Math.PI * 2);
      if (e.f === 'diaphragm') PIV.scale.set(1 + 0.02 * b, 1 - 0.12 * b, 1 + 0.02 * b); else PIV.scale.set(1 + 0.04 * b, 1 + 0.06 * b, 1 + 0.05 * b); }
    if (e.anim === 'wave') U.uAmp.value = 0.022 / MODEL.scale.x;
  }
  if (e && MODEL && e.anim === 'look') { const a = clock * 0.7; PIV.rotation.set(0.12 * Math.sin(a * 1.3), 0.3 * Math.sin(a) + 0.08 * Math.sin(a * 3.7), 0); }
  if (controls) { controls.autoRotate = ST.rot && !fly && !ST.part; controls.update(); }
  if (SCAN && SCANL) { SCAN.updateMatrixWorld(true); SCANL.forEach((q, i) => SCANP[i].copy(q).applyMatrix4(SCAN.matrixWorld)); }
  if (!window.MQSTILL || MQSTILL.need('organs', scene, camera, !!fly)) renderer.render(scene, camera);   // drawn only when something changed (app/web/still.js)
  if (MODEL) updateDots();
}
// ---------- start ----------
new Promise(ok => { if (window.MQTHUMB) return ok(); const s = document.createElement('script'); s.src = 'bio/thumbs.js'; s.onload = ok; s.onerror = ok; document.head.appendChild(s); }).then(() => renderList());
langBar(render);
resize(); render();
requestAnimationFrame(frame);
const start = decodeURIComponent(location.hash.slice(1));
show(BY[start] ? start : (LIB.find(e => e.org === start) || LIB[0]).f);
addEventListener('hashchange', () => { const h = decodeURIComponent(location.hash.slice(1)); if (BY[h] && h !== ST.f) show(h); });
$('homeA').href = 'index.html#home';
// for tests and tools: tests/check_site.py (organs)
window.ORGANS = { D, LIB, ST, show, pickPart, startTour, stopTour, goStep, startScan, stopScan, get SCAN() { return SCAN; }, get PARTS() { return PARTS; }, get MODEL() { return MODEL; }, U, CUT, PED, view, camera, scene, renderer };
