// The organ library (dist/organs.html): one realistic organ at a time on a pedestal, with labelled parts, key facts,
// a cross-section and "how it works" (an animation and a guided tour of its parts). Built by build/build_site.py:
// common.js and this file are joined into one <script type="module">; /*LIB*/null becomes content/bio/library.py plus
// the organ, system and specialist names of content/bio/. The models are the Sketchfab close-ups of body.html
// (bio/detail/<f>.js, CC BY 4.0; app/bio/models/LICENSE.md), thumbnails in bio/thumbs.js.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';

const D = /*LIB*/null;
const L = {
  uz: { sub: "Biologiya · A'zolar atelyesi", lib: "A'ZOLAR KUTUBXONASI", q: "Qidirish: yurak, мозг, liver…", load: "3D model yuklanmoqda…",
    rot: 'Aylantir', zin: 'Yaqin', zout: 'Uzoq', cut: 'Kesim', lab: 'Belgilar', how: 'Ishlashi', reset: 'Joyiga',
    noteT: 'Maslahat', noteB: "A'zoni sichqoncha yoki barmoq bilan aylantiring. Nuqtalarni bosing — qism nomi chiqadi. «Ishlashi» tugmasi a'zo qanday ishlashini ko'rsatadi.",
    facts: 'ASOSIY FAKTLAR', parts: 'QISMLARI', does: 'VAZIFASI', who: 'KIM DAVOLAYDI', inBody: "🧍 Tanada ko'rish", play: '▶ Qanday ishlaydi', stop: '⏸ To\'xtatish',
    weight: 'Vazni', size: "O'lchami", work: 'Ishi', flow: 'Oqim', count: 'Soni', note: 'Qiziq', time: 'Vaqt', fav: 'Sevimlilar', none: "Hech narsa topilmadi.",
    nogl: "Brauzeringiz 3D grafikani (WebGL) ko'rsata olmaydi.", math: 'Matematika', body: 'Tana 3D', model: '3D model' },
  ru: { sub: 'Биология · Мастерская органов', lib: 'БИБЛИОТЕКА ОРГАНОВ', q: 'Поиск: сердце, yurak, liver…', load: 'Загружается 3D-модель…',
    rot: 'Вращать', zin: 'Ближе', zout: 'Дальше', cut: 'Разрез', lab: 'Метки', how: 'Работа', reset: 'Сброс',
    noteT: 'Подсказка', noteB: 'Вращайте орган мышью или пальцем. Нажмите на точку — появится название части. Кнопка «Работа» показывает, как работает орган.',
    facts: 'ГЛАВНЫЕ ФАКТЫ', parts: 'ЧАСТИ', does: 'ФУНКЦИЯ', who: 'КТО ЛЕЧИТ', inBody: '🧍 Показать в теле', play: '▶ Как это работает', stop: '⏸ Стоп',
    weight: 'Масса', size: 'Размер', work: 'Работа', flow: 'Поток', count: 'Число', note: 'Интересно', time: 'Время', fav: 'Избранное', none: 'Ничего не найдено.',
    nogl: 'Ваш браузер не может показать 3D-графику (WebGL).', math: 'Математика', body: 'Тело 3D', model: '3D-модель' },
  en: { sub: 'Biology · Organ atelier', lib: 'ORGAN LIBRARY', q: 'Search: heart, yurak, мозг…', load: 'Loading the 3D model…',
    rot: 'Rotate', zin: 'Closer', zout: 'Farther', cut: 'Section', lab: 'Labels', how: 'Works', reset: 'Reset',
    noteT: 'Tip', noteB: 'Turn the organ with the mouse or a finger. Press a dot to see the name of that part. The "Works" button shows how the organ works.',
    facts: 'KEY FACTS', parts: 'PARTS', does: 'WHAT IT DOES', who: 'WHO TREATS IT', inBody: '🧍 See it in the body', play: '▶ How it works', stop: '⏸ Stop',
    weight: 'Weight', size: 'Size', work: 'Work', flow: 'Flow', count: 'Count', note: 'Did you know', time: 'Time', fav: 'Favourites', none: 'Nothing found.',
    nogl: 'Your browser cannot show 3D graphics (WebGL).', math: 'Maths', body: 'Body 3D', model: '3D model' } };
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
  skull: ['Human skull FREE', 'Roxyjungle', 'human-skull-free-7081b32caeda47b5a0ef4d039f244b6e'],
  spine: ['The human spinal column', 'scratchi 3D', 'the-human-spinal-column-bcd9eee09ce044ef98a69c315aa792e2'],
  ear: ['Ear anatomy', 'maryswet9', 'ear-anatomy-da5b25e8ef0245658d573f3e44fc8eba'] };
const LIB = D.lib, BY = Object.fromEntries(LIB.map(e => [e.f, e]));
const ST = { f: null, q: '', favOnly: false, rot: true, labels: true, cut: false, cutV: 0, part: null, play: false, step: 0 };
let FAV = new Set();
try { FAV = new Set(JSON.parse(localStorage.getItem('matqalqon-organfav') || '[]')); const s = JSON.parse(localStorage.getItem('matqalqon-organs') || '{}'); if (s.labels === false) ST.labels = false; if (s.note === false) $('note').remove(); } catch (e) {}
const save = () => { try { localStorage.setItem('matqalqon-organfav', JSON.stringify([...FAV])); localStorage.setItem('matqalqon-organs', JSON.stringify({ labels: ST.labels, note: !!$('note') })); } catch (e) {} };

// ---------- the stage ----------
const stage = $('stage');
let renderer = null;
try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); }
catch (e) { $('nogl').style.display = 'grid'; $('nogl').textContent = u('nogl'); }
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.05, 100);
const HOME = new THREE.Vector3(0.9, 0.55, 6.2);
camera.position.copy(HOME);
let controls = null;
if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.localClippingEnabled = true;
  stage.prepend(renderer.domElement);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  controls = new OrbitControls(camera, renderer.domElement); controls.enableDamping = true; controls.dampingFactor = 0.08;
  controls.minDistance = 2.2; controls.maxDistance = 12; controls.autoRotateSpeed = 0.9; controls.target.set(0, 0, 0);
  controls.addEventListener('start', () => { fly = null; });
}
scene.add(new THREE.HemisphereLight(0xfff4ea, 0xc8a890, 0.7));
const key = new THREE.DirectionalLight(0xfff0e0, 1.6); key.position.set(3, 5, 4); scene.add(key);
const rim = new THREE.DirectionalLight(0xffd6c4, 0.8); rim.position.set(-4, 2, -3); scene.add(rim);
// the pedestal: a soft round plinth with a contact shadow on top
const PED = new THREE.Group(); scene.add(PED);
{ const m = new THREE.MeshStandardMaterial({ color: '#e9dbcd', roughness: 0.9 });
  const c = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.16, 0.16, 96), m); PED.add(c);
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(90,60,40,.32)'); gr.addColorStop(0.6, 'rgba(90,60,40,.1)'); gr.addColorStop(1, 'rgba(90,60,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.3), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = 0.081; PED.add(sh); }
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
let MODEL = null, PARTS = [], SPARK = null, BOX = null;
async function show(f) {
  const e = BY[f]; if (!e) return;
  ST.f = f; ST.part = null; ST.cut = false; ST.cutV0 = 0; $('cutR').value = 0; stopTour(); render(); setHash(f);
  $('load').style.display = 'grid';
  let sc; try { sc = await loadModel(f); } catch (err) { console.error('organs: could not load', f, err); $('load').style.display = 'none'; return; }
  if (ST.f !== f) return;
  $('load').style.display = 'none';
  if (MODEL) PIV.remove(MODEL); if (SPARK) { PIV.remove(SPARK); SPARK = null; }
  const only = e.only ? new RegExp(e.only) : null;
  const m = new THREE.Group(), inner = sc; m.add(inner); inner.rotation.set(...e.rot); inner.position.set(0, 0, 0); inner.scale.setScalar(1);
  inner.traverse(o => { if (o.isMesh) { o.visible = !only || only.test(o.name) || only.test(o.parent ? o.parent.name : '');
    o.material = o.material.clone(); prep(o.material, e); } });
  m.updateMatrixWorld(true);
  // size: the visible model fills a 2.4-unit box, centred over the pedestal
  const b = new THREE.Box3(); inner.traverse(o => { if (o.isMesh && o.visible) b.expandByObject(o); });
  const s = b.getSize(new THREE.Vector3()), k = 2.4 / Math.max(s.x, s.y, s.z);
  m.scale.setScalar(k); m.updateMatrixWorld(true);
  const b2 = new THREE.Box3(); inner.traverse(o => { if (o.isMesh && o.visible) b2.expandByObject(o); });
  m.position.sub(b2.getCenter(new THREE.Vector3())); m.updateMatrixWorld(true);
  BOX = new THREE.Box3(); inner.traverse(o => { if (o.isMesh && o.visible) BOX.expandByObject(o); });
  PED.position.y = BOX.min.y - 0.22;
  MODEL = m; PIV.add(m); PIV.scale.setScalar(1); PIV.rotation.set(0, 0, 0); HOLD.position.set(0, 0, 0);
  U.uAmp.value = 0; U.uK.value = 6.0;
  placeParts(e); if (e.anim === 'spark') addSpark(e);
  setCut(); view('reset');
  $('credit').innerHTML = CREDIT[f] ? `${esc(u('model'))}: <a href="https://sketchfab.com/3d-models/${esc(CREDIT[f][2])}" target="_blank" rel="noopener">${esc(CREDIT[f][0])}</a> · ${esc(CREDIT[f][1])} · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>` : '';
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
// sparks: signals running over the brain, the kidney or the liver (points scattered on the surface, blinking)
function addSpark(e) {
  const meshes = []; MODEL.traverse(o => { if (o.isMesh && o.visible) meshes.push(o); }); if (!meshes.length) return;
  const n = 420, pos = new Float32Array(n * 3), ph = new Float32Array(n), v = new THREE.Vector3(), inv = new THREE.Matrix4().copy(MODEL.matrixWorld).invert();
  const big = meshes.reduce((a, b) => (b.geometry.attributes.position.count > a.geometry.attributes.position.count ? b : a));
  const smp = new MeshSurfaceSampler(big).build();
  for (let i = 0; i < n; i++) { smp.sample(v); v.applyMatrix4(big.matrixWorld).applyMatrix4(inv); v.toArray(pos, i * 3); ph[i] = Math.random(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('ph', new THREE.BufferAttribute(ph, 1));
  const col = e.f === 'brain' ? '#fff3a8' : e.f === 'kidney' ? '#9fd8ff' : '#ffe0a0';
  const mt = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: U.uT, uC: { value: new THREE.Color(col) }, uPx: { value: 46 * Math.min(devicePixelRatio, 2) } },
    vertexShader: 'attribute float ph; uniform float uT, uPx; varying float vA; void main(){ vA = pow(max(0.0, sin((uT * 0.9 + ph) * 6.2832)), 8.0); vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPx * (0.3 + vA) / -mv.z; }',
    fragmentShader: 'uniform vec3 uC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(uC, vA * (1.0 - d * 2.0)); }' });
  SPARK = new THREE.Points(g, mt); SPARK.visible = false; MODEL.add(SPARK);
}
// the cut: a plane across the organ (from the left), the inside shown from behind
function setCut() {
  MODEL && MODEL.traverse(o => { if (!o.isMesh || !o.material || o.isPoints) return; const want = ST.cut ? [CUT] : null;
    if (o.material.clippingPlanes !== want) { o.material.clippingPlanes = want; o.material.side = ST.cut ? THREE.DoubleSide : THREE.FrontSide; o.material.needsUpdate = true; } });
  $('cut').style.display = ST.cut ? 'block' : 'none';
  const w = BOX ? (BOX.max.x - BOX.min.x) / 2 : 1; ST.cutV = (ST.cutV0 || 0) / 100 * w * 1.02; CUT.constant = ST.cutV;
}
// ---------- camera ----------
let fly = null;
function flyTo(p, t) { if (!controls) return; fly = { p0: camera.position.clone(), t0: controls.target.clone(), p, t, k: 0 }; }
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
  $('list').innerHTML = rows.length ? rows.map(e => `<div class="row${e.f === ST.f ? ' on' : ''}" data-f="${e.f}" role="button" tabindex="0">${th[e.f] ? `<img src="${th[e.f]}" alt="">` : '<span class="ph"></span>'}
    <span class="tx"><b>${esc(tx(e.t))}</b><small>${esc(tx(sysOf(e).t))}</small></span><button class="fav${FAV.has(e.f) ? ' on' : ''}" data-fav="${e.f}" title="${esc(u('fav'))}">♥</button></div>`).join('')
    : `<p style="color:var(--mut);font-size:13px;padding:6px">${esc(u('none'))}</p>`;
  $('favF').classList.toggle('on', ST.favOnly);
}
const TOOLS = [['rot', '⟳', 'rot'], ['in', '＋', 'zin'], ['out', '－', 'zout'], ['cut', '◐', 'cut'], ['lab', '◉', 'lab'], ['how', '▶', 'how'], ['reset', '↺', 'reset']];
function renderTools() {
  const on = { rot: ST.rot, cut: ST.cut, lab: ST.labels, how: ST.play };
  $('tools').innerHTML = TOOLS.map(([k, ic, t]) => `<button data-tool="${k}" class="${on[k] ? 'on' : ''}" title="${esc(u(t))}">${ic}<small>${esc(u(t))}</small></button>`).join('');
}
function renderInfo() {
  const e = BY[ST.f]; if (!e) { $('info').innerHTML = ''; return; }
  const o = orgOf(e), sy = sysOf(e);
  const docs = (o.spec || []).filter(s => D.spec[s] && D.spec[s].kind !== 'sci').map(s => `<a href="body.html#${esc(s)}">${esc(tx(D.spec[s].t))}</a>`).join('');
  $('info').innerHTML = `<span class="chip" style="color:${esc(sy.col)}">${esc(sy.ic)} ${esc(tx(sy.t))}</span>
    <h1>${esc(tx(e.t))}</h1><p class="tag">${esc(tx(e.tag))}</p><div class="la">${esc(o.la || '')}</div>
    <h5>${esc(u('facts'))}</h5><ul class="facts">${e.facts.map(f => `<li><i>${ICON[f.kind] || '•'}</i><span>${esc(u(f.kind))}</span><b>${esc(tx(f.value))}</b></li>`).join('')}</ul>
    <h5>${esc(u('does'))}</h5><p>${esc(tx(o.d))}</p>
    <h5>${esc(u('parts'))}</h5><div class="parts">${e.parts.map(p => `<button data-p="${esc(p.key)}" class="${ST.part === p.key ? 'on' : ''}">${esc(tx(p.name))}</button>`).join('')}</div>
    ${docs ? `<h5>${esc(u('who'))}</h5><div class="docs">${docs}</div>` : ''}
    <div class="btns"><button class="main" id="playB">${esc(ST.play ? u('stop') : u('play'))}</button><a class="sec" href="body.html#${esc(e.org)}">${esc(u('inBody'))}</a></div>`;
}
function render() {
  document.title = 'MatQalqon — ' + (ST.f ? tx(BY[ST.f].t) + ' · ' : '') + u('sub');
  $('sub').textContent = u('sub'); $('brand').innerHTML = BRAND; $('libT').textContent = u('lib'); $('q').placeholder = u('q');
  $('bodyA').textContent = '🧍 ' + u('body'); $('mathA').textContent = '∫ ' + u('math'); $('loadT').textContent = u('load');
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
    if (t === 'reset') { pickPart(null, false); ST.cut = false; ST.cutV0 = 0; $('cutR').value = 0; setCut(); }
    if (t === 'cut') { ST.cut = !ST.cut; setCut(); }
    if (t === 'lab') { ST.labels = !ST.labels; save(); renderDots(); if (!ST.labels) pickPart(null, false); }
    if (t === 'how') { ST.play ? (stopTour(), renderInfo()) : startTour(); }
    renderTools(); return; }
  if (d.i !== undefined && b.classList.contains('dot')) { const p = PARTS[+d.i]; if (p) pickPart(ST.part === p.key ? null : p.key); return; }
  if (d.p) { pickPart(d.p); return; }
  if (b.id === 'playB') { ST.play ? (stopTour(), renderInfo(), renderTools()) : startTour(); return; }
  if (b.id === 'favF') { ST.favOnly = !ST.favOnly; renderList(); return; }
  if (b.id === 'noteX') { $('note').remove(); save(); return; }
  if (b.id === 'stepF') { goStep(ST.step + 1); return; }
  if (b.id === 'stepB') { goStep(ST.step - 1); return; }
  if (b.id === 'stepX') { stopTour(); renderInfo(); renderTools(); return; }
});
$('list').addEventListener('keydown', ev => { const r = ev.target.closest('[data-f]'); if (r && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); show(r.dataset.f); } });
$('q').addEventListener('input', ev => { ST.q = ev.target.value; renderList(); });
$('cutR').addEventListener('input', ev => { ST.cutV0 = +ev.target.value; setCut(); });
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') { if (ST.play) { stopTour(); renderInfo(); renderTools(); } else pickPart(null, false); } });
addEventListener('resize', resize); if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
// ---------- the loop ----------
let t0 = performance.now(), clock = 0, beat = 0, breath = 0;
function heartScale(b) { const pul = k => Math.exp(-Math.pow((b - k) / 0.045, 2)); return 1 - 0.06 * pul(0.1) - 0.035 * pul(0.32); }
function frame(now) {
  requestAnimationFrame(frame); if (!renderer) return;
  const raw = Math.max(0, (now - t0) / 1000), dt = Math.min(0.05, raw); t0 = now; clock += dt;
  if (fly) { fly.k = Math.min(1, fly.k + dt * 1.5); const k = 1 - Math.pow(1 - fly.k, 3);
    camera.position.lerpVectors(fly.p0, fly.p, k); controls.target.lerpVectors(fly.t0, fly.t, k); if (fly.k >= 1) fly = null; }
  const e = BY[ST.f], live = ST.play || (e && e.anim !== 'none' && e.anim !== 'look');
  U.uT.value = clock;
  HOLD.position.y = 0.04 * Math.sin(clock * 1.1);
  PIV.scale.setScalar(1); PIV.rotation.set(0, 0, 0); U.uAmp.value = 0;
  if (e && MODEL && live) {
    if (e.anim === 'beat') { beat = (beat + dt * 72 / 60) % 1; PIV.scale.setScalar(heartScale(beat)); }
    if (e.anim === 'breath') { breath = (breath + dt * 15 / 60) % 1; const b = 0.5 - 0.5 * Math.cos(breath * Math.PI * 2);
      if (e.f === 'diaphragm') PIV.scale.set(1 + 0.02 * b, 1 - 0.12 * b, 1 + 0.02 * b); else PIV.scale.set(1 + 0.04 * b, 1 + 0.06 * b, 1 + 0.05 * b); }
    if (e.anim === 'wave') U.uAmp.value = 0.022 / MODEL.scale.x;
  }
  if (e && MODEL && e.anim === 'look') { const a = clock * 0.7; PIV.rotation.set(0.12 * Math.sin(a * 1.3), 0.3 * Math.sin(a) + 0.08 * Math.sin(a * 3.7), 0); }
  if (SPARK) SPARK.visible = !!live;
  if (controls) { controls.autoRotate = ST.rot && !fly && !ST.part; controls.update(); }
  renderer.render(scene, camera);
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
window.ORGANS = { D, LIB, ST, show, pickPart, startTour, stopTour, goStep, get PARTS() { return PARTS; }, get MODEL() { return MODEL; }, get SPARK() { return SPARK; }, U, CUT, PED, view, camera, scene, renderer };
