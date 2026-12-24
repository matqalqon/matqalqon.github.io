// The PC builder (app/computer/pc.js, inlined into pc.html as a module). Kompyuter savodxonligi: build a real PC in 3D.
// Data: PC (content/computer/pc.py, (uz, ru, en) as {uz, ru, en}). Models: app/computer/models/<name>.js (Sketchfab, CC BY 4.0,
// meshopt + WebP, credited in models/LICENSE.md), loaded as pc/m/<name>.js; each sets window.MQPC[name] to a GLB in base64.
// Modes: Explore (the built PC, click a part to read what it does and what it costs), Lesson (10 steps in the order of the
// owner's specification, with hints of where and how: the target glows, an arrow and a numbered callout point at it), Test
// (no hints at all: build freely in any order, mistakes are not interrupted, used parts leave the list, Complete checks the build).
// World units: centimetres. The case stands at the origin (glass side towards +z, front towards +x); the board starts on the mat.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { OutlineEffect } from 'three/addons/effects/OutlineEffect.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const tx = v => v == null ? '' : (typeof v === 'string' ? v : (v[LANG] || v.uz));
const U = k => tx(PC.ui[k]);
const ZN = k => tx(PC.zones[k]) || k;
const PART = Object.fromEntries(PC.parts.map(p => [p.id, p]));
const COUNT = { ram: 2 };
const FIXED = { case: 1 };                                  // the case stands on the table from the start (its card shows its price)
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const money = n => '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, LANG === 'en' ? ',' : ' ');

// ---------- renderer, scene, camera ----------
const host = $('cv');
const R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.05;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; host.appendChild(R.domElement);
// the illustrated look (owner, 2026-12-24: "like the Arduino reference"): flat cel shading in three tones and dark ink outlines
const FX = new OutlineEffect(R, { defaultThickness: .0055, defaultColor: [.13, .14, .17], defaultAlpha: 1 });
const GRAD = (() => { const d = new Uint8Array([90, 175, 255]), t = new THREE.DataTexture(d, 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const NOLINE = { visible: false };
function toonMat(m, tint) {
  const c = (m.color ? m.color.clone() : new THREE.Color('#888')), hsl = {}; c.getHSL(hsl);
  if (hsl.l < .16) c.setHSL(hsl.h, hsl.s * .6, .16 + hsl.l * .4);                      // no pure black: charcoal, as in the reference
  if (tint) c.set(tint);
  const t = new THREE.MeshToonMaterial({ color: c, map: tint ? null : (m.map || null), gradientMap: GRAD, transparent: !!m.transparent, opacity: m.opacity ?? 1, side: m.side ?? THREE.FrontSide });
  t.name = m.name; return t;
}
function toon(root, tints = {}) { root.traverse(o => { if (o.isMesh && !o.userData.keepMat) { const n = o.material.name || ''; const k = Object.keys(tints).find(r => new RegExp(r).test(n)); o.material = toonMat(o.material, k && tints[k]); } }); }
const SC = new THREE.Scene(); SC.background = new THREE.Color('#f3ecdc');
SC.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture; SC.environmentIntensity = .75;
const CAM = new THREE.PerspectiveCamera(17, 1, 4, 4000);   // a long lens: the near-isometric look of the owner's reference
const CT = new OrbitControls(CAM, R.domElement); CT.enableDamping = true; CT.dampingFactor = .09; CT.minDistance = 30; CT.maxDistance = 380;
CT.maxPolarAngle = Math.PI * .47; CT.enablePan = true; CT.screenSpacePanning = true;
const HOME = { pos: V(185, 170, 250), tgt: V(26, 12, 12) };
CAM.position.copy(HOME.pos); CT.target.copy(HOME.tgt);
SC.add(new THREE.HemisphereLight('#ffffff', '#efe6d2', 1.5));
const KEY = new THREE.DirectionalLight('#ffffff', 1.9); KEY.position.set(60, 120, 80); KEY.castShadow = true; KEY.shadow.mapSize.set(2048, 2048);
Object.assign(KEY.shadow.camera, { left: -80, right: 80, top: 80, bottom: -80, near: 10, far: 400 }); KEY.shadow.bias = -0.0004; KEY.shadow.normalBias = .02; SC.add(KEY);
const FILL = new THREE.DirectionalLight('#fff4e6', .6); FILL.position.set(-80, 40, 60); SC.add(FILL);
const INNER = new THREE.PointLight('#ffffff', 500, 60, 2); INNER.position.set(0, 26, 4); SC.add(INNER);

// the floor: cream blueprint paper with a fine grid and circuit traces (the owner's reference), and a mat for the bench work
function paperTex() {
  const N = 1024, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d');
  g.fillStyle = '#f3ecdc'; g.fillRect(0, 0, N, N);
  for (let i = 0; i <= N; i += 32) { g.strokeStyle = i % 128 ? '#e9e0cb' : '#ddd2b9'; g.lineWidth = i % 128 ? 1 : 1.6; g.beginPath(); g.moveTo(i, 0); g.lineTo(i, N); g.moveTo(0, i); g.lineTo(N, i); g.stroke(); }
  // circuit traces: straight runs with 45-degree bends, ending in round pads (a fixed pattern, so the floor tiles look the same)
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.strokeStyle = '#d6c9ac'; g.fillStyle = '#f3ecdc'; g.lineWidth = 2.2; g.lineCap = 'round';
  for (let k = 0; k < 26; k++) {
    let x = Math.round(rnd() * 32) * 32, y = Math.round(rnd() * 32) * 32; g.beginPath(); g.moveTo(x, y);
    for (let j = 0; j < 3; j++) { const d = [[1, 0], [0, 1], [1, 1], [-1, 0], [0, -1], [1, -1]][Math.floor(rnd() * 6)], L = 32 * (1 + Math.floor(rnd() * 4)); x += d[0] * L; y += d[1] * L; g.lineTo(x, y); }
    g.stroke(); g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(9, 9); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
}
const floor = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200), new THREE.MeshBasicMaterial({ map: paperTex() }));
floor.rotation.x = -Math.PI / 2; floor.material.userData.outlineParameters = NOLINE; SC.add(floor);
const shade = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200), new THREE.ShadowMaterial({ color: '#6b5a3a', opacity: .16 }));
shade.rotation.x = -Math.PI / 2; shade.position.y = .02; shade.receiveShadow = true; shade.material.userData.outlineParameters = NOLINE; SC.add(shade);
const MAT = { x: 58, z: 22 };
const BIG = 1.9;   // on the bench the board is shown at 1.9x, so every slot is easy to see (owner, 2026-12-24); in the case it is its real size
{ const c = document.createElement('canvas'); c.width = 520; c.height = 400; const g = c.getContext('2d');
  g.fillStyle = '#e6dcc4'; g.fillRect(0, 0, 520, 400); g.strokeStyle = '#d8ccb0'; g.lineWidth = 2;
  for (let i = 0; i <= 520; i += 26) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 400); g.stroke(); } for (let i = 0; i <= 400; i += 26) { g.beginPath(); g.moveTo(0, i); g.lineTo(520, i); g.stroke(); }
  g.fillStyle = '#a8977a'; g.font = '700 18px "JetBrains Mono", monospace'; g.fillText('ESD SAFE · ANTI-STATIC MAT', 18, 386);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new RoundedBoxGeometry(56 * BIG, .3, 40 * BIG, 2, .6), new THREE.MeshToonMaterial({ map: t, gradientMap: GRAD }));
  m.position.set(MAT.x, .15, MAT.z); m.receiveShadow = true; SC.add(m); }

// ---------- models ----------
const GL = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const MP = {};
function model(name) {
  return MP[name] || (MP[name] = new Promise((ok, no) => {
    if (window.MQPC && window.MQPC[name]) return ok();
    const e = document.createElement('script'); e.src = `pc/m/${name}.js`; e.onload = ok; e.onerror = no; document.head.appendChild(e);
  }).then(async () => { await MeshoptDecoder.ready; const bin = Uint8Array.from(atob(window.MQPC[name]), c => c.charCodeAt(0)); delete window.MQPC[name];
    const g = await new Promise((r, j) => GL.parse(bin.buffer, '', r, j)); g.scene.updateMatrixWorld(true); return g.scene; }));
}
// merge a model's static meshes by material (hundreds of small meshes -> a few draw calls); keep(m) leaves a mesh alone
function mergeStatic(root, keep = () => false) {
  root.updateMatrixWorld(true); const inv = root.matrixWorld.clone().invert(), groups = new Map(), drop = [];
  root.traverse(m => {
    if (!m.isMesh || keep(m)) return; const g = m.geometry, key = m.material.uuid + '|' + Object.keys(g.attributes).sort().join(',') + '|' + !!g.index;
    const geo = g.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld)); for (const k of Object.keys(geo.morphAttributes)) delete geo.morphAttributes[k];
    if (!groups.has(key)) groups.set(key, { mat: m.material, list: [] }); groups.get(key).list.push(geo); drop.push(m);
  });
  drop.forEach(m => m.parent.remove(m));
  for (const { mat, list } of groups.values()) { const geo = list.length > 1 ? mergeGeometries(list, false) : list[0]; if (!geo) continue; const mm = new THREE.Mesh(geo, mat); root.add(mm); }
  root.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } });
}
// a part's container: the model turned by a basis (columns: where the model's x, y, z axes go), scaled, its anchor point at the origin
function fit(src, s, X, Y, Z, a) {
  const g = new THREE.Group(), inner = new THREE.Group(); inner.add(src);
  const m = new THREE.Matrix4().makeBasis(V(...X), V(...Y), V(...Z)); inner.quaternion.setFromRotationMatrix(m); inner.scale.setScalar(s);
  inner.position.copy(V(...a).multiplyScalar(s).applyQuaternion(inner.quaternion).negate()); g.add(inner); return g;
}
const bl = (u, v, h) => V(u / 10, -v / 10, h / 10);          // a point on the board: mm from its left (rear) edge, from its top edge, above the PCB back

// ---------- the world ----------
const W = { parts: {}, zones: {}, hit: [], anim: [], fans: [], rgb: [] };
const CASE = new THREE.Group(); CASE.position.set(0, 1.56, 0); SC.add(CASE);
const BOARD = new THREE.Group(); SC.add(BOARD);
const BENCH = { s: BIG, pos: V(MAT.x - 12.2 * BIG, .62, MAT.z - 15.25 * BIG), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)) };
const INCASE = { s: 1, pos: V(-20.2, 40.78 + 1.56, -9.2), q: new THREE.Quaternion() };
const glassM = new THREE.MeshBasicMaterial({ color: '#cfe0f0', transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide }); glassM.userData.outlineParameters = NOLINE;
let LEVER = null, CASEGLASS = [], ROCKER = null, PWR = null, COVERS = [];

function tween(dur, fn, done) { W.anim.push({ t0: performance.now(), dur, fn, done }); need(); }
function zone(id, o) { const z = W.zones[id] = Object.assign({ id, accepts: [], need: () => true }, o);
  const box = new THREE.Mesh(new THREE.BoxGeometry(...o.size), new THREE.MeshBasicMaterial({ color: '#2f6fe4', transparent: true, opacity: 0, depthWrite: false }));
  box.material.userData.outlineParameters = NOLINE; box.userData.keepMat = 1; box.position.copy(o.pos); box.userData.zone = id; o.parent.add(box); z.box = box;
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: '#e59a16', transparent: true, opacity: 0 })); box.add(edges); z.edges = edges;
  W.hit.push(box); return z; }
const zw = id => W.zones[id].box.getWorldPosition(V());

async function build() {
  const [mb, gpu, ram, ssd, psu, cool, cs, cpu] = await Promise.all(['mb', 'gpu', 'ram', 'ssd', 'psu', 'cool', 'case', 'cpu'].map(model));
  // the case (Corsair 4000D Airflow model, recoloured white: the owner likes bright scenes)
  cs.traverse(m => { if (!m.isMesh) return; const n = m.material.name || '';
    if (/glass/.test(n)) { m.material = glassM; m.userData.keepMat = 1; m.castShadow = false; CASEGLASS.push(m); m.visible = false; return; }
    m.material = m.material.clone(); m.material.color.set(/dust/.test(n) ? '#8f969e' : /plastic/.test(n) ? '#e6e8ea' : '#f1f2f3'); m.material.metalness = .25; m.material.roughness = .5;
    if (m.material.map && !/dust|d343/.test(n)) m.material.map = null; });
  mergeStatic(cs, m => CASEGLASS.includes(m)); cs.scale.setScalar(100); CASE.add(cs); cs.userData.pid = 'case'; W.parts.case = cs;
  // the power button on the top front, and the two expansion slot covers in front of the top PCIe slot
  PWR = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, .35, 32), new THREE.MeshStandardMaterial({ color: '#30343a', metalness: .6, roughness: .35, emissive: '#000000' }));
  PWR.position.set(18.5, 45.05, 3); CASE.add(PWR);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.9, .09, 8, 40), new THREE.MeshStandardMaterial({ color: '#9fb3c8', emissive: '#000000' })); ring.rotation.x = Math.PI / 2; ring.position.y = .18; PWR.add(ring); PWR.userData.ring = ring;
  for (const [k, y] of [[0, 22.93], [1, 20.88]]) {
    const c = new THREE.Mesh(new THREE.BoxGeometry(.25, 1.75, 10.6), new THREE.MeshStandardMaterial({ color: '#e9ebed', metalness: .5, roughness: .4 }));
    c.position.set(-21.05, y, -3.6); c.castShadow = true; CASE.add(c); COVERS.push(c); }
  // the standoffs (shown once placed): nine brass posts on the tray
  const brass = new THREE.MeshStandardMaterial({ color: '#c9a04a', metalness: .9, roughness: .3 }), so = new THREE.Group();
  for (const [u, v] of [[20, 14], [140, 14], [232, 14], [20, 160], [140, 160], [232, 160], [20, 288], [140, 288], [232, 288]]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, .62, 6), brass); p.rotation.x = Math.PI / 2; p.position.set(-20.2 + u / 10, 40.78 - v / 10, -9.5); so.add(p); }
  so.visible = false; CASE.add(so); W.parts.stand = so; so.userData.pid = 'stand';

  // the motherboard: hide the parts the model came with (memory, processor, an M.2 drive); the socket's load plate and lever open
  const hide = /^(Ram\dM|CPU_BaseM|CPULidM|M2_BaseM|M2_Chip\dm|M2_StickerM)$/;
  const lev = [];
  mb.traverse(m => { if (!m.isMesh) return; const n = m.material.name;
    if (hide.test(n) || (n === 'RGBM' && m.geometry.boundingBox == null && false)) m.visible = false;
    if (n === 'RGBM') { m.geometry.computeBoundingBox(); const bb = new THREE.Box3().setFromObject(m); if (bb.max.z > -7 && bb.getCenter(V()).x > 1.5) m.visible = false; }
    if (n === 'CPUBracketM' || n === 'CPULatch') lev.push(m); });
  const dead = []; mb.traverse(m => { if (m.isMesh && !m.visible) dead.push(m); }); dead.forEach(m => m.parent.remove(m));
  const box = new THREE.Box3().setFromObject(mb), s = 24.4 / (box.max.x - box.min.x);
  mergeStatic(mb, m => lev.includes(m));
  const mbG = new THREE.Group(); mbG.add(mb); mb.position.set(-box.min.x, -box.max.y, -box.min.z); mbG.scale.setScalar(s); BOARD.add(mbG); mbG.userData.pid = 'mb'; W.parts.mb = mbG;
  // the lever and the load plate turn about the plate's hinge (u, v = 123 mm)
  mbG.updateMatrixWorld(true); const piv = new THREE.Group(); piv.position.copy(bl(134, 123, 5)); BOARD.add(piv); BOARD.updateMatrixWorld(true); piv.updateMatrixWorld(true);
  lev.forEach(m => piv.attach(m)); LEVER = { g: piv, open: false, a: 0 };
  // marks that help to set the processor right: a gold triangle in the socket's corner
  const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(.6, 0); tri.lineTo(0, .6); tri.closePath();
  const triM = new THREE.Mesh(new THREE.ShapeGeometry(tri), new THREE.MeshBasicMaterial({ color: '#d7a326' })); triM.position.copy(bl(115.5, 106, 5.2)); BOARD.add(triM);
  BOARD.position.copy(BENCH.pos); BOARD.quaternion.copy(BENCH.q); BOARD.scale.setScalar(BENCH.s);

  // the parts, each fitted to its place (bases: where the model's x, y, z axes go; anchors in the model's own units)
  const P = W.parts;
  P.cpu = fit(cpu, 1.138, [1, 0, 0], [0, 0, 1], [0, -1, 0], [.013, -.2561, -.0344]);
  { const t = new THREE.Mesh(new THREE.ShapeGeometry(tri), new THREE.MeshBasicMaterial({ color: '#d7a326' })); t.scale.setScalar(.5); t.position.set(-1.75, -1.75, .13); P.cpu.add(t); }
  P.ram = [0, 1].map(() => fit(ram.clone(), .5844, [0, -1, 0], [0, 0, 1], [-1, 0, 0], [.353, -.2142, .110]));
  P.ssd = fit(ssd, 100, [1, 0, 0], [0, 0, 1], [0, -1, 0], [.04, -.0011, 0]);
  P.cool = fit(cool, 44.22, [0, 1, 0], [0, 0, 1], [1, 0, 0], [-.0095, .50, -.156]);
  P.gpu = fit(gpu, 7.365, [-1, 0, 0], [0, 0, -1], [0, -1, 0], [1.946, 1.0727, -.05]);
  P.psu = fit(psu, 100, [0, 0, -1], [0, -1, 0], [-1, 0, 0], [0, .086, .0722]);
  P.paste = new THREE.Mesh(new THREE.SphereGeometry(.42, 24, 12), new THREE.MeshStandardMaterial({ color: '#b9bcc0', roughness: .35, metalness: .2 })); P.paste.scale.y = .45;
  // fans and lights for the power-on
  cool.traverse(m => { if (m.isMesh && /fan/.test(m.name) && !/base/.test(m.name)) W.fans.push(pivotOf(m, 'z')); });
  gpu.traverse(m => { if (m.isMesh && /^Fan/.test(m.name)) W.fans.push(pivotOf(m, 'z')); });
  P.ram.forEach(r => r.traverse(m => { if (m.isMesh && m.material.name === 'Material.005') { m.material = m.material.clone(); W.rgb.push(m.material); } }));
  for (const k of ['ssd', 'psu']) mergeStatic(P[k], () => false);
  psu.traverse(m => { if (m.isMesh && /rocker_paddle/.test(m.material.name)) ROCKER = m; }); if (ROCKER) ROCKER = pivotOf(ROCKER, 'x');
  cool.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.set('#34373c'); m.material.metalness = .35; m.material.roughness = .55; } });
  for (const [k, o] of Object.entries(P)) for (const x of [].concat(o)) { x.userData.pid = k; x.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } }); }

  // the illustrated look: every model in flat toon tones; the PCB a deep blue as in the reference, metals light
  toon(cs); toon(mb, { '^BaseBoardM$': '#3e5aa8', 'BoardPlate|BoardChipset|BoardM2Cover|I_O_Cover': '#d3d7de', '^CapacitorsM$': '#b8bec8', 'BasePLasticM|Cubes1M|^ChipM$|Capacitor1M|Audio1m|USB2M|VideoPort': '#30343f', '^RGBM$': '#eef0f4', 'lambert1': '#9aa3ad', 'Pins2M': '#d8b35c' });
  for (const k of ['cpu', 'ssd', 'cool', 'gpu', 'psu']) toon(P[k]); P.ram.forEach(r => toon(r));
  toon(so); [PWR, ...COVERS].forEach(o => toon(o)); toon(P.paste); toon(triM);
  W.rgb.length = 0; P.ram.forEach(r => r.traverse(m => { if (m.isMesh && m.material.name === 'Material.005') W.rgb.push(m.material); }));
  // ---------- zones (where a part can go; a click zone is a thing to press) ----------
  const ramZ = (id, u) => zone(id, { parent: BOARD, pos: bl(u, 87, 16), size: [.75, 13.8, 3.2], accepts: ['ram'], at: bl(u, 87, 6.2) });
  zone('socket', { parent: BOARD, pos: bl(134, 87, 6), size: [4.4, 4.4, 1.2], accepts: ['cpu'], at: bl(134, 87, 3.8) });
  zone('cpu', { parent: BOARD, pos: bl(134, 87, 11), size: [4.6, 4.6, 1.2], accepts: ['paste', 'cool'], need: () => has('cpu'), at: bl(134, 87, 8.3) });
  ramZ('A1', 187); ramZ('A2', 196); ramZ('B1', 205); ramZ('B2', 214);
  zone('m2', { parent: BOARD, pos: bl(117, 159.5, 9), size: [8.4, 2.6, 1], accepts: ['ssd'], at: bl(157, 159.5, 7) });
  zone('pcie1', { parent: BOARD, pos: bl(95.5, 178.5, 10), size: [8.8, 1.3, 1.4], accepts: ['gpu'], at: bl(12, 178.5, 8) });
  zone('pcie2', { parent: BOARD, pos: bl(95.5, 237.5, 10), size: [8.8, 1.3, 1.4], accepts: ['gpu'], at: bl(12, 237.5, 8) });
  zone('atx24', { parent: BOARD, pos: bl(237.5, 102, 12), size: [1.3, 5.3, 1.6], accepts: ['c24'], need: () => has('psu') && inCase(), at: bl(237.5, 102, 12) });
  zone('eps', { parent: BOARD, pos: bl(65.5, 10, 12), size: [2, 1.1, 1.4], accepts: ['c8'], need: () => has('psu') && inCase(), at: bl(65.5, 10, 12) });
  zone('fanhdr', { parent: BOARD, pos: bl(177, 19.5, 6), size: [1.4, .9, 1], accepts: ['cfan'], need: () => has('cool'), at: bl(177, 19.5, 6) });
  zone('fpanel', { parent: BOARD, pos: bl(204, 290, 6), size: [3, 1, 1], accepts: ['cfp'], need: () => inCase(), at: bl(204, 290, 6) });
  zone('tray', { parent: CASE, pos: V(-7.5, 25.8, -9.6), size: [24, 29.5, .6], accepts: ['stand'], need: () => !inCase() });
  zone('case', { parent: CASE, pos: V(-7.5, 25.8, -7.8), size: [24.5, 30, 1.4], accepts: ['mb'] });
  zone('bay', { parent: CASE, pos: V(-13.4, 6.3, -4), size: [14.4, 8.8, 15.2], accepts: ['psu'], at: V(-20.5, 2.0, -4.0) });
  zone('side', { parent: CASE, pos: V(-.15, 22.6, 9.9), size: [41.5, 42.5, .5], accepts: ['glass'] });
  zone('gpupwr', { parent: P.gpu, pos: V(15, 0, 14.6), size: [2.4, 1.6, 1.2], accepts: ['cg'], need: () => has('gpu') && has('psu') && inCase() });
  zone('inlet', { parent: P.psu, pos: V(0, 0, 0), size: [2.6, 2.4, 1.4], accepts: ['ac'], need: () => has('psu') });
  zone('lever', { parent: BOARD, pos: bl(164, 90, 6), size: [1.4, 7, 1.4], click: true });
  zone('cover0', { parent: CASE, pos: COVERS[0].position.clone(), size: [.8, 1.8, 10.6], click: true, need: () => !ST.covers[0] });
  zone('cover1', { parent: CASE, pos: COVERS[1].position.clone(), size: [.8, 1.8, 10.6], click: true, need: () => !ST.covers[1] });
  zone('psusw', { parent: P.psu, pos: V(0, 0, 0), size: [1.4, 2, 1.4], click: true, need: () => has('psu') });
  zone('power', { parent: CASE, pos: PWR.position.clone(), size: [2.2, 1, 2.2], click: true });
  // the inlet and the rocker sit at the PSU's rear (in the PSU's fitted frame: model z max is the rear)
  P.psu.updateMatrixWorld(true); const pr = new THREE.Box3().setFromObject(ROCKER || psu);
  W.zones.psusw.box.position.copy(P.psu.worldToLocal(pr.getCenter(V())));
  W.zones.inlet.box.position.copy(W.zones.psusw.box.position).add(V(0, 0, 3.6));
}
function pivotOf(m, ax) { m.geometry.computeBoundingBox(); const c = m.geometry.boundingBox.getCenter(V()); m.geometry.translate(-c.x, -c.y, -c.z);
  const p = new THREE.Group(); p.position.copy(c); m.parent.add(p); p.add(m); p.userData.ax = ax; return p; }

// ---------- the build state ----------
let ST;
function fresh() { return { at: {}, order: [], ram: [], lever: false, leverAtCpu: null, covers: [false, false], coversAtGpu: null, psusw: false, power: false, booted: false, standAtMb: null, pasteAtCool: null }; }
const has = p => p === 'ram' ? ST.ram.length > 0 : !!ST.at[p];
const inCase = () => ST.at.mb === 'case';
const left = p => p === 'ram' ? 2 - ST.ram.length : (ST.at[p] ? 0 : 1);
const occupied = z => Object.values(ST.at).includes(z) && !['cpu'].includes(z) || ST.ram.includes(z);

function place(p, z, quick) {
  const P = W.parts, Z = W.zones[z];
  ST.order.push(p + '@' + z);
  if (p === 'ram') {
    const k = ST.ram.length; ST.ram.push(z); const o = P.ram[k]; BOARD.add(o); drop(o, Z.at, V(0, 0, 9), quick);
  } else ST.at[p] = z;
  if (p === 'cpu') { ST.leverAtCpu = ST.lever; BOARD.add(P.cpu); drop(P.cpu, Z.at, V(0, 0, 6), quick); }
  if (p === 'paste') { ST.pasteAtCool = !has('cool'); BOARD.add(P.paste); P.paste.position.copy(bl(134, 87, 6.6)); grow(P.paste, quick, .45); }
  if (p === 'cool') { ST.pasteAtCool = ST.pasteAtCool ?? false; BOARD.add(P.cool); drop(P.cool, bl(134, 87, 6.5), V(0, 0, 14), quick); }
  if (p === 'ssd') { BOARD.add(P.ssd); const g = P.ssd; g.position.copy(Z.at); g.rotation.set(0, quick ? 0 : -.52, 0);
    if (!quick) { g.position.add(V(0, 0, 1.2)); tween(700, t => { g.rotation.y = -.52 * (1 - ease(t)); g.position.z = Z.at.z + 1.2 * (1 - ease(t)); }); } }
  if (p === 'gpu') { ST.coversAtGpu = ST.covers.slice(); BOARD.add(P.gpu); drop(P.gpu, Z.at, V(0, 0, 16), quick); }
  if (p === 'stand') { ST.standAtMb = false; const s = P.stand; s.visible = true; grow(s, quick, 1); }
  if (p === 'mb') { if (ST.standAtMb == null) ST.standAtMb = false; ST.standAtMb = has('stand'); moveBoard(INCASE, quick); }
  if (p === 'psu') { CASE.add(P.psu); P.psu.position.copy(Z.at); if (!quick) { const y = Z.at.y; P.psu.position.x += 0; P.psu.position.z += 26; tween(900, t => { P.psu.position.z = Z.at.z + 26 * (1 - ease(t)); P.psu.position.y = y + 4 * Math.sin(Math.PI * t); }); } }
  if (p === 'glass') { CASEGLASS.forEach(m => m.visible = true); if (!quick) { const g = W.parts.case; tween(800, t => CASEGLASS.forEach(m => { m.position.z = .3 * (1 - ease(t)); })); } }
  if (['c24', 'c8', 'cg', 'cfp', 'cfan', 'ac'].includes(p)) cable(p, quick);
  logPlace(p, z);
  need();
}
function drop(o, at, from, quick) { o.position.copy(at); if (quick) return; o.position.add(from); const f = from.clone(); tween(650, t => { o.position.copy(at).addScaledVector(f, 1 - ease(t)); }); }
function grow(o, quick, sy) { if (quick) { o.scale.set(1, sy, 1); return; } tween(500, t => { const k = ease(t); o.scale.set(k, k * sy, k); }); }
function moveBoard(to, quick) {
  if (quick) { BOARD.position.copy(to.pos); BOARD.quaternion.copy(to.q); BOARD.scale.setScalar(to.s); return; }
  const p0 = BOARD.position.clone(), q0 = BOARD.quaternion.clone(), s0 = BOARD.scale.x;
  tween(1600, t => { const k = ease(t); BOARD.scale.setScalar(s0 + (to.s - s0) * k); BOARD.position.lerpVectors(p0, to.pos, k); BOARD.position.y += 18 * Math.sin(Math.PI * k); BOARD.quaternion.slerpQuaternions(q0, to.q, k); });
}
function setLever(open, quick) {
  ST.lever = open; const g = LEVER.g, a0 = g.rotation.x, a1 = open ? 1.9 : 0;
  if (quick) g.rotation.x = a1; else tween(600, t => g.rotation.x = a0 + (a1 - a0) * ease(t));
  log((open ? '[..] ' : '[OK] ') + ZN('socket') + ': ' + (open ? tx({ uz: "richag ko'tarildi", ru: 'рычаг поднят', en: 'lever up' }) : tx({ uz: 'richag yopildi', ru: 'рычаг закрыт', en: 'lever down' })), open ? 'mu' : 'ok');
}
function coverOff(k, quick) {
  ST.covers[k] = true; const c = COVERS[k];
  if (quick) { c.visible = false; return; } const p0 = c.position.clone();
  tween(700, t => { c.position.set(p0.x - 14 * t, p0.y + 6 * Math.sin(Math.PI * t), p0.z + 10 * t); c.rotation.y = 2 * t; }, () => c.visible = false);
  log('[..] ' + U('cover') + ' ' + (k + 1), 'mu');
}
function setSwitch(on, quick) { ST.psusw = on; if (ROCKER) ROCKER.rotation.x = on ? .25 : 0; log((on ? '[OK] ' : '[..] ') + U('psusw') + ': ' + (on ? 'I' : 'O'), on ? 'ok' : 'mu'); need(); }

// cables: tubes along a path, drawn growing from the power supply (or the case front, the cooler fan, the wall) to the socket
const CAB = {};
function cable(p, quick) {
  const P = W.parts; SC.updateMatrixWorld(true); const cw = v => CASE.localToWorld(v.clone());
  const psuS = (dz) => P.psu.localToWorld(V(14.4, 5, dz));
  let pts, r = .42, parent = SC, col = '#24272c';
  const end = id => zw(id);
  if (p === 'c24') { const e = end('atx24'); pts = [psuS(-2), cw(V(4, 9, -6)), cw(V(9, 14, -10.4)), cw(V(9, 28, -10.4)), V(e.x + 3, e.y, e.z), e]; r = .62; }
  if (p === 'c8') { const e = end('eps'); pts = [psuS(-5), cw(V(2, 9, -11.6)), cw(V(-6, 38, -11.6)), cw(V(-13.6, 43.4, -11)), V(e.x, e.y + 2.6, e.z), e]; }
  if (p === 'cg') { const e = end('gpupwr'); pts = [psuS(3), cw(V(6, 9, -2)), cw(V(8, 15, 2)), V(e.x + 2, e.y + 1.4, e.z + .4), e]; r = .5; }
  if (p === 'cfp') { const e = end('fpanel'); pts = [cw(V(21, 40, -6)), cw(V(15, 16, -10.4)), cw(V(6, 10.4, -10)), V(e.x, e.y - 1.6, e.z), e]; r = .22; col = '#3b4048'; }
  if (p === 'ac') { const s = zw('inlet'); pts = [s, s.clone().add(V(-5, -.5, 0)), V(s.x - 10, .4, s.z + 2), V(s.x - 40, .4, s.z + 8)]; r = .45; }
  if (p === 'cfan') { parent = BOARD; pts = [bl(150, 60, 70), bl(165, 35, 40), bl(177, 22, 12), bl(177, 19.5, 6)]; r = .14; col = '#2b2f36'; }
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal'), geo = new THREE.TubeGeometry(curve, 90, r, 10, false);
  const m = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ color: col === '#24272c' ? '#2d3140' : col, gradientMap: GRAD })); m.castShadow = true; parent.add(m);
  const head = new THREE.Mesh(new RoundedBoxGeometry(r * 3.2, r * 3.2, r * 3.2, 2, r * .5), new THREE.MeshToonMaterial({ color: '#1f222b', gradientMap: GRAD })); head.position.copy(pts[pts.length - 1]); parent.add(head);
  CAB[p] = [m, head]; const n = geo.index.count;
  if (!quick) { geo.setDrawRange(0, 0); head.visible = false; tween(900, t => geo.setDrawRange(0, Math.floor(n * ease(t) / 60) * 60), () => { geo.setDrawRange(0, n); head.visible = true; }); }
}

// ---------- the log (serial monitor) ----------
function log(s, cls) { S.log.push([s, cls || '']); if (S.log.length > 160) S.log.shift(); if (S.tab === 'log') renderTab(); }
function logPlace(p, z) {
  const pt = PART[p]; log('[OK] ' + tx(pt.name) + ' → ' + ZN(z) + (p === 'ram' ? ' (' + ST.ram.length + '/2)' : ''), 'ok');
}

// ---------- the UI state ----------
const S = { mode: 'learn', step: 0, act: 0, hold: null, tab: 'ov', sel: 'mb', done: new Set(), log: [], hover: null, labs: [] };
try { const d = JSON.parse(localStorage.getItem('matqalqon-pc') || '{}'); if (Array.isArray(d.done)) S.done = new Set(d.done); } catch (e) {}
const save = () => { try { localStorage.setItem('matqalqon-pc', JSON.stringify({ done: [...S.done] })); } catch (e) {} };

function resetWorld() {
  const P = W.parts;
  for (const k of ['cpu', 'paste', 'cool', 'ssd', 'gpu', 'psu']) if (P[k].parent) P[k].parent.remove(P[k]);
  P.ram.forEach(o => o.parent && o.parent.remove(o)); P.stand.visible = false;
  for (const k of Object.keys(CAB)) { CAB[k].forEach(m => { m.parent.remove(m); m.geometry.dispose(); }); delete CAB[k]; }
  COVERS.forEach(c => { c.visible = true; c.rotation.set(0, 0, 0); }); COVERS[0].position.set(-21.05, 22.93, -3.6); COVERS[1].position.set(-21.05, 20.88, -3.6);
  CASEGLASS.forEach(m => { m.visible = false; m.position.z = 0; }); LEVER.g.rotation.x = 0; if (ROCKER) ROCKER.rotation.x = 0;
  W.anim.length = 0; ST = fresh(); moveBoard(BENCH, true); boot(false);
}
// play actions instantly (to open a lesson in the middle, or to show the finished PC)
function act(a, quick) {
  const [k, rest] = a.split(':');
  if (k === 'place') { const [p, z] = rest.split('@'); place(p, z, quick); }
  if (k === 'click') clickZone(rest, quick);
}
function clickZone(z, quick) {
  if (z === 'lever') setLever(!ST.lever, quick);
  if (z === 'cover0') coverOff(0, quick); if (z === 'cover1') coverOff(1, quick);
  if (z === 'psusw') setSwitch(!ST.psusw, quick);
  if (z === 'power') { ST.power = true; if (S.mode !== 'test') post(true); else log('[..] ' + U('power'), 'mu'); }
}
function allActs(upto) { const out = []; PC.steps.slice(0, upto).forEach(s => s.acts.forEach(a => a !== 'look' && out.push(a))); return out; }

// ---------- checks and POST ----------
function results() {
  const ok = {
    cpu: ST.at.cpu === 'socket' && !ST.lever, lever: ST.at.cpu === 'socket' && ST.leverAtCpu === true,
    ram: ST.ram.length === 2 && ST.ram.includes('A2') && ST.ram.includes('B2'), ssd: has('ssd'),
    stand: inCase() && ST.standAtMb === true, mb: inCase(), paste: has('paste') && ST.pasteAtCool === true, cool: has('cool'), cfan: has('cfan'),
    psu: has('psu'), gpu: ST.at.gpu === 'pcie1', covers: has('gpu') && !!ST.coversAtGpu && ST.coversAtGpu[0] && ST.coversAtGpu[1],
    c24: has('c24'), c8: has('c8'), cg: has('cg'), cfp: has('cfp'), glass: has('glass'), ac: has('ac') && ST.psusw };
  return PC.checks.map(c => ({ id: c.id, ok: !!ok[c.id], t: ok[c.id] ? tx(c.ok) : tx(c.bad) }));
}
function post(show) {
  const r = Object.fromEntries(results().map(x => [x.id, x.ok]));
  const L = [['[POST] ' + tx({ uz: 'Quvvat tugmasi bosildi', ru: 'Нажата кнопка питания', en: 'Power button pressed' }), 'mu']];
  const fatal = !(r.ac && r.psu && r.c24 && r.cfp && r.mb);
  if (!r.ac || !r.psu) L.push(['[ERROR] ' + tx({ uz: "Quvvat yo'q: BP, tarmoq kabeli yoki BP tugmasi", ru: 'Нет питания: БП, сетевой кабель или тумблер', en: 'No power: PSU, mains cable or PSU switch' }), 'er']);
  else if (!r.cfp) L.push(['[ERROR] ' + tx({ uz: "Yoqish tugmasi plataga ulanmagan (F_PANEL)", ru: 'Кнопка не подключена к плате (F_PANEL)', en: 'Power button not wired to the board (F_PANEL)' }), 'er']);
  else if (!r.c24 || !r.mb) L.push(['[ERROR] ' + tx({ uz: "Platada quvvat yo'q (24-pin)", ru: 'Нет питания платы (24-pin)', en: 'No power to the board (24-pin)' }), 'er']);
  else {
    L.push([r.stand ? '[OK] ' + tx({ uz: 'Plata stoykalarda', ru: 'Плата на стойках', en: 'Board on standoffs' }) : '[ERROR] ' + tx({ uz: 'Qisqa tutashuv! Plata korpusga tegmoqda', ru: 'Короткое замыкание! Плата касается корпуса', en: 'Short circuit! The board touches the case' }), r.stand ? 'ok' : 'er']);
    L.push([r.c8 && r.cpu ? '[OK] CPU: Intel Core Ultra 9 285K' : '[ERROR] CPU: ' + tx({ uz: 'topilmadi yoki quvvatsiz', ru: 'не найден или без питания', en: 'not found or unpowered' }), r.c8 && r.cpu ? 'ok' : 'er']);
    L.push([r.cfan ? '[OK] CPU_FAN: 1450 RPM' : '[ERROR] CPU_FAN not detected', r.cfan ? 'ok' : 'er']);
    L.push([r.cool && r.paste ? '[OK] CPU ' + tx({ uz: 'harorati', ru: 'температура', en: 'temperature' }) + ': 38 °C' : '[WARN] CPU ' + tx({ uz: 'harorati', ru: 'температура', en: 'temperature' }) + ': 98 °C — THERMAL SHUTDOWN', r.cool && r.paste ? 'ok' : 'er']);
    L.push([ST.ram.length ? (r.ram ? '[OK] RAM: 32 GB DDR5-6000, dual channel' : '[WARN] RAM: ' + ST.ram.length * 16 + ' GB, single channel (' + ST.ram.join(', ') + ')') : '[ERROR] RAM: no memory detected', ST.ram.length ? (r.ram ? 'ok' : 'wa') : 'er']);
    L.push([has('gpu') && r.cg ? (r.gpu ? '[OK] GPU: NVIDIA RTX 5090, PCIe 5.0 x16' : '[WARN] GPU: RTX 5090, PCIe x4') : '[ERROR] GPU: ' + tx({ uz: "topilmadi yoki quvvatsiz", ru: 'не найдена или без питания', en: 'not found or unpowered' }), has('gpu') && r.cg ? (r.gpu ? 'ok' : 'wa') : 'er']);
    L.push([r.ssd ? '[OK] NVMe: Crucial P510 2 TB' : '[WARN] ' + tx({ uz: 'Disk topilmadi: Windows yuklanmaydi', ru: 'Диск не найден: Windows не загрузится', en: 'No disk found: Windows cannot boot' }), r.ssd ? 'ok' : 'wa']);
  }
  const good = !fatal && r.stand && r.cpu && r.c8 && r.cfan && r.cool && r.paste && ST.ram.length > 0 && has('gpu') && r.cg;
  L.push([good ? '[BIOS] ' + U('boot') : '[POST] ' + U('noboot'), good ? 'ok' : 'er']);
  if (show) L.forEach(([s, c], i) => setTimeout(() => log(s, c), 260 * i));
  else L.forEach(([s, c]) => log(s, c));
  if (good) setTimeout(() => boot(true), show ? 260 * L.length : 0);
  if (show && S.tab !== 'log') { S.tab = 'log'; renderTabs(); renderTab(); }
  return good;
}
function boot(on) {
  ST.booted = on; if (PWR) { PWR.userData.ring.material.emissive.set(on ? '#3fa9ff' : '#000000'); PWR.userData.ring.material.emissiveIntensity = on ? 2 : 0; }
  W.rgb.forEach(m => { m.emissive = m.emissive || new THREE.Color(); m.emissive.set(on ? '#7a5cff' : '#000000'); m.emissiveIntensity = on ? 1.4 : 0; }); need();
}

// ---------- picking ----------
const RC = new THREE.Raycaster(), PT = new THREE.Vector2();
function pickAt(cx, cy, list) { const b = R.domElement.getBoundingClientRect(); PT.set((cx - b.left) / b.width * 2 - 1, -(cy - b.top) / b.height * 2 + 1); RC.setFromCamera(PT, CAM); return RC.intersectObjects(list, true); }
function zoneHits(cx, cy, part) {
  const list = W.hit.filter(b => { const z = W.zones[b.userData.zone]; if (!b.parent || !isLive(b)) return false; if (!z.need()) return false; return part ? (z.accepts.includes(part)) : z.click; });
  // of the boxes under the pointer, the one whose centre is nearest on screen comes first (side-by-side RAM slots overlap on screen)
  const r = R.domElement.getBoundingClientRect(), sd = z => { const p = zw(z).project(CAM); return Math.hypot(r.left + (p.x + 1) / 2 * r.width - cx, r.top + (1 - p.y) / 2 * r.height - cy); };
  return [...new Set(pickAt(cx, cy, list).map(h => h.object.userData.zone).filter(Boolean))].sort((a, b) => sd(a) - sd(b));
}
function isLive(o) { for (let p = o.parent; p; p = p.parent) if (p === SC) return true; return false; }
function partAt(cx, cy) {
  const objs = []; for (const [k, o] of Object.entries(W.parts)) for (const x of [].concat(o)) if (isLive(x) && (x.visible !== false)) objs.push(x);
  const h = pickAt(cx, cy, objs)[0]; if (!h) return null; for (let o = h.object; o; o = o.parent) if (o.userData.pid) return o.userData.pid; return null;
}
// try to put the held part at a zone under the pointer; in a lesson only the current action is accepted
function tryPlace(part, cx, cy) {
  const zs = zoneHits(cx, cy, part);
  if (S.mode === 'learn') {
    const want = curAct(); if (!want) return false; const [k, rest] = want.split(':');
    if (k === 'place') { const [p, z] = rest.split('@'); if (p === part && zs.includes(z)) { doAct(want); return true; } }
    toast(U('wrongspot') + ' — ' + hintText(), true); return false;
  }
  const z = left(part) > 0 && zs.find(z => z === 'cpu' ? !has(part) : !occupied(z));
  if (!z) return false;
  place(part, z); if (left(part) <= 0) setHold(null); renderParts(); return true;
}
function tryClick(cx, cy) {
  const zs = zoneHits(cx, cy, null); if (!zs.length) return false; const z = zs[0];
  if (S.mode === 'learn') { const want = curAct(); if (want === 'click:' + z) { doAct(want); return true; } toast(U('wrongspot') + ' — ' + hintText(), true); return true; }
  clickZone(z); return true;
}

// ---------- the lesson ----------
const curStep = () => PC.steps[S.step];
const curAct = () => { const s = curStep(); return s && s.acts[S.act]; };
function hintText() { const s = curStep(); return s ? tx(s.how[Math.min(S.act, s.how.length - 1)]) : ''; }
function doAct(a) {
  act(a); S.act++; const s = curStep();
  if (S.act >= s.acts.length) { S.done.add(s.id); save(); toast('✓ ' + tx(s.t) + ' — ' + U('done')); }
  const nx = curAct(); if (nx && nx.startsWith('place:')) setHold(nx.split(':')[1].split('@')[0]); else setHold(null);
  renderAll(); focusAct();
}
function openStep(k) {
  S.step = clamp(k, 0, PC.steps.length - 1); S.act = 0; resetWorld(); allActs(S.step).forEach(a => act(a, true)); S.log.length = 0;
  log('[..] ' + tx(curStep().t), 'mu');
  const nx = curAct(); setHold(nx && nx.startsWith('place:') ? nx.split(':')[1].split('@')[0] : null);
  renderAll(); focusAct(true);
}
function focusAct(first) {
  const s = curStep(); if (!s) return; const a = curAct();
  if (s.id === 'meet') return fly(W.parts.mb, 54 * BIG, first);
  if (!a) return;
  const z = a.split(':')[1].split('@').pop(), Z = W.zones[z];
  const d = { socket: 40, cpu: 44, lever: 40, A2: 48, B2: 48, m2: 44, tray: 88, case: 110, bay: 80, cover0: 62, cover1: 62, pcie1: 78, atx24: 66, eps: 66, gpupwr: 72, fpanel: 66, fanhdr: 52, side: 118, inlet: 72, psusw: 72, power: 88 }[z] || 64;
  fly(Z.box, d, first);
}
function fly(obj, dist, quick) {
  SC.updateMatrixWorld(true); const c = new THREE.Box3().setFromObject(obj).getCenter(V());
  const dir = HOME.pos.clone().sub(HOME.tgt).normalize(); if (obj === W.zones.cover0?.box || obj === W.zones.cover1?.box || obj === W.zones.inlet?.box || obj === W.zones.psusw?.box) dir.set(-.75, .45, .5).normalize();
  else if (Math.abs(c.x) < 26 && Math.abs(c.z) < 13 && c.y > 2 && c.y < 50) dir.set(.34, .36, 1).normalize();   // inside the case: through the open glass side, not through the top
  // a narrow (phone) screen: back off so the width fits
  const p1 = c.clone().addScaledVector(dir, dist * 2.05 * Math.max(1, 1.3 / CAM.aspect)), p0 = CAM.position.clone(), t0 = CT.target.clone();
  if (quick) { CAM.position.copy(p1); CT.target.copy(c); return need(); }
  tween(900, t => { const k = ease(t); CAM.position.lerpVectors(p0, p1, k); CT.target.lerpVectors(t0, c, k); });
}

// ---------- labels (callouts) ----------
const LABS = $('labs');
function labels() {
  const out = [];
  if (S.mode === 'learn') {
    const s = curStep();
    if (s && s.id === 'meet') for (const z of ['socket', 'B1', 'm2', 'pcie1', 'pcie2', 'atx24', 'eps', 'fanhdr', 'fpanel']) out.push({ at: () => zw(z), html: `<b>${esc(z === 'B1' ? 'DDR5: A1 · A2 · B1 · B2' : ZN(z))}</b>`, cls: 'tag' });
    const a = curAct();
    if (a && s.id !== 'meet') { const z = a.split(':')[1].split('@').pop(); out.push({ at: () => zw(z), html: `<b><span class="nm">${S.act + 1}</span>${esc(hintText())}</b><small>${esc(ZN(z))}</small>`, cls: 'hint' }); }
  }
  if (S.mode === 'explore' && S.sel && W.parts[S.sel]) { const p = PART[S.sel], o = [].concat(W.parts[S.sel])[0];
    out.push({ at: () => new THREE.Box3().setFromObject(o).getCenter(V()), html: `<b>${esc(tx(p.name))}</b><small>${esc(tx(p.model))} · ${p.price ? money(p.price) : U('free')}</small><button data-zoom="1">${esc(U('zoom'))}</button>` }); }
  if (S.hover && S.hover !== S.sel && S.mode === 'explore') { const o = [].concat(W.parts[S.hover])[0]; out.push({ at: () => new THREE.Box3().setFromObject(o).getCenter(V()), html: `<b>${esc(tx(PART[S.hover].name))}</b>`, cls: 'tag' }); }
  S.labs = out; LABS.innerHTML = out.map((l, i) => `<div class="lb ${l.cls || ''}" data-i="${i}">${l.html}</div>`).join(''); placeLabels();
}
function placeLabels() {
  const b = R.domElement.getBoundingClientRect(), els = LABS.children;
  S.labs.forEach((l, i) => { const p = l.at().project(CAM), e = els[i]; if (!e) return;
    if (p.z > 1) { e.style.opacity = 0; return; } e.style.opacity = 1; e.style.left = ((p.x + 1) / 2 * b.width) + 'px'; e.style.top = ((1 - p.y) / 2 * b.height - (l.cls === 'hint' ? 96 : 8)) + 'px'; });   // a hint stands above its place, on a leader line, so it never covers it
}
LABS.addEventListener('click', e => { if (e.target.closest('[data-zoom]') && S.sel) fly([].concat(W.parts[S.sel])[0], { case: 90, mb: 46, psu: 46, gpu: 50, cool: 34, stand: 60 }[S.sel] || 26); });

// ---------- pointer: orbit, click, drag a part from the list ----------
let down = null, drag = null;
R.domElement.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
R.domElement.addEventListener('pointerup', e => {
  if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6; down = null; if (moved) return;
  if (S.hold && tryPlace(S.hold, e.clientX, e.clientY)) return;
  if (tryClick(e.clientX, e.clientY)) return;
  if (S.hold && S.mode === 'learn') { toast(U('wrongspot') + ' — ' + hintText(), true); return; }
  const p = partAt(e.clientX, e.clientY); if (p) { S.sel = p; S.tab = S.tab === 'log' ? 'ov' : S.tab; renderTabs(); renderTab(); labels(); }
});
R.domElement.addEventListener('pointermove', e => { if (S.mode !== 'explore' || e.buttons) return; const p = partAt(e.clientX, e.clientY); if (p !== S.hover) { S.hover = p; labels(); } });
$('plist').addEventListener('pointerdown', e => {
  const c = e.target.closest('.pt'); if (!c || c.classList.contains('fixed')) return; const p = c.dataset.p;
  drag = { p, x: e.clientX, y: e.clientY, el: null }; c.setPointerCapture(e.pointerId);
});
$('plist').addEventListener('pointermove', e => {
  if (!drag) return; if (!drag.el && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) { if (left(drag.p) <= 0) return; drag.el = document.createElement('div'); drag.el.className = 'lb tag'; drag.el.style.position = 'fixed'; drag.el.style.zIndex = 60; drag.el.style.pointerEvents = 'none'; drag.el.textContent = PART[drag.p].ic + ' ' + tx(PART[drag.p].name); document.body.appendChild(drag.el); }
  if (drag.el) { drag.el.style.left = e.clientX + 'px'; drag.el.style.top = e.clientY + 'px'; }
});
$('plist').addEventListener('pointerup', e => {
  if (!drag) return; const d = drag; drag = null;
  if (d.el) { d.el.remove(); const b = R.domElement.getBoundingClientRect(); if (e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom) { setHold(d.p); tryPlace(d.p, e.clientX, e.clientY); } return; }
  S.sel = d.p; if (left(d.p) > 0) setHold(S.hold === d.p ? null : d.p); renderTabs(); renderTab();
});
function setHold(p) { S.hold = p; const h = $('hold'); if (!p) { h.style.display = 'none'; renderParts(); return; }
  h.style.display = 'flex'; h.innerHTML = `<span>${esc(U('holding'))}: <b>${esc(PART[p].ic + ' ' + tx(PART[p].name))}</b></span><button aria-label="✕">✕</button>`; h.querySelector('button').onclick = () => setHold(null); renderParts(); }
addEventListener('keydown', e => { if (e.key === 'Escape') setHold(null); });

// ---------- rendering the panels ----------
function renderTop() {
  $('sub').textContent = U('sub'); document.title = 'MatQalqon — ' + U('title');
  $('modes').innerHTML = [['explore', 'm_explore'], ['learn', 'm_learn'], ['test', 'm_test']].map(([m, k]) => `<button data-m="${m}" class="${S.mode === m ? 'on' : ''}">${esc(U(k))}</button>`).join('');
  const n = PC.steps.length, d = PC.steps.filter(s => S.done.has(s.id)).length;
  $('progT').textContent = (S.mode === 'learn' ? U('steps') + ' ' + (S.step + 1) + '/' + n : S.mode === 'test' ? U('m_test') : U('m_explore')) ;
  $('progB').style.width = Math.round(d / n * 100) + '%';
  $('partsH').textContent = U('parts'); $('tip').textContent = S.mode === 'test' ? U('tintro') : S.mode === 'explore' ? U('eintro') : U('pick');
}
function renderParts() {
  const want = S.mode === 'learn' && curAct() && curAct().startsWith('place:') ? curAct().split(':')[1].split('@')[0] : null;
  const list = PC.parts.filter(p => S.mode !== 'test' || FIXED[p.id] || left(p.id) > 0);
  $('plist').innerHTML = list.map(p => { const n = FIXED[p.id] ? 0 : left(p.id), used = !FIXED[p.id] && n <= 0;
    return `<button class="pt${FIXED[p.id] ? ' fixed' : ''}${S.hold === p.id ? ' on' : ''}${want === p.id ? ' want' : ''}${used ? ' used' : ''}" data-p="${p.id}"><span class="ic">${p.ic}</span>`
      + `<span><b>${esc(tx(p.name))}</b><small>${esc(tx(p.model))}</small></span>`
      + `<span class="pr${p.price ? '' : ' z'}">${p.price ? (p.p0 ? '' : '≈') + money(p.price) : esc(U('free'))}</span>${COUNT[p.id] && n > 0 ? `<span class="n">×${n}</span>` : ''}</button>`; }).join('')
    || `<p style="color:var(--mut);font-size:13px;padding:6px">${esc(U('used'))}</p>`;
  const tot = PC.parts.reduce((a, p) => a + p.price, 0);
  $('partsN').textContent = S.mode === 'test' ? list.filter(p => !FIXED[p.id]).length + '' : PC.parts.length + '';
  $('total').innerHTML = `<b>${esc(U('total'))} <span>≈${money(tot)}</span></b>${esc(U('pnote'))}`;
}
function renderStep() {
  const el = $('step'); if (S.mode !== 'learn') { el.style.display = 'none'; return; } el.style.display = 'block';
  const s = curStep(), n = PC.steps.length;
  el.innerHTML = `<div class="k">${esc(U('steps'))} ${S.step + 1}/${n}</div><h2>${s.ic} ${esc(tx(s.t))}</h2><p>${esc(tx(s.d))}</p>`
    + `<div class="k" style="margin:8px 0 6px">${esc(U('how'))}</div><ol>${s.how.map((h, i) => `<li class="${i < S.act || (s.id !== 'meet' && S.act >= s.acts.length) ? 'ok' : i === S.act && s.id !== 'meet' ? 'cur' : ''}">${esc(tx(h))}</li>`).join('')}</ol>`
    + `<div class="row"><button class="sec" id="sPrev" ${S.step ? '' : 'disabled'}>‹</button><button id="sNext" ${S.step < n - 1 && (S.act >= s.acts.length || s.id === 'meet') ? '' : 'disabled'}>${esc(U('next'))} ›</button></div>`;
  $('sPrev').onclick = () => openStep(S.step - 1);
  $('sNext').onclick = () => { if (s.id === 'meet') { S.done.add('meet'); save(); } openStep(S.step + 1); };
}
function renderTabs() { $('tabs').innerHTML = [['ov', 'what'], ['sp', 'specs'], ['log', 'log']].map(([k, l]) => `<button data-t="${k}" class="${S.tab === k ? 'on' : ''}">${esc(U(l))}</button>`).join(''); }
function renderTab() {
  const el = $('tab');
  if (S.tab === 'log') { el.innerHTML = `<div id="log">${S.log.map(([s, c]) => `<div class="${c}">${esc(s)}</div>`).join('') || '<span class="mu">&gt; _</span>'}</div>`; el.scrollTop = el.scrollHeight; return; }
  const p = PART[S.sel] || PART.mb;
  if (S.tab === 'ov') el.innerHTML = `<h3>${p.ic} ${esc(tx(p.name))}</h3><div class="md">${esc(tx(p.model))}</div>`
    + `<div class="price"><b>${p.price ? money(p.price) : '—'}</b><span>${esc(p.price ? (p.p0 ? U('launch') : U('approx')) : U('free'))}</span></div><p>${esc(tx(p.what))}</p><div class="note">${esc(U('pnote'))}</div>`;
  else el.innerHTML = `<h3>${p.ic} ${esc(tx(p.name))}</h3><div class="md">${esc(tx(p.model))}</div><ul>${p.specs.map(s => `<li>${esc(tx(s))}</li>`).join('')}</ul><div class="note">${esc(U('sources'))}</div>`;
}
function renderStrip() {
  const st = $('strip'), tb = $('tbar');
  [...st.querySelectorAll('.ls')].forEach(x => x.remove());
  if (S.mode === 'test') { tb.style.display = 'flex'; $('tbarP').textContent = U('tintro'); $('done').textContent = U('complete'); return; }
  tb.style.display = 'none'; if (S.mode !== 'learn') { st.style.display = 'none'; resize(); return; } st.style.display = 'flex';
  st.insertAdjacentHTML('beforeend', PC.steps.map((s, i) => `<button class="ls${i === S.step ? ' on' : ''}${S.done.has(s.id) ? ' ok' : ''}" data-s="${i}"><em>${String(i + 1).padStart(2, '0')}</em><span class="i">${s.ic}</span><b>${esc(tx(s.t))}</b></button>`).join(''));
}
function renderAll() { renderTop(); renderParts(); renderStep(); renderTabs(); renderTab(); renderStrip(); labels(); resize(); }
$('modes').onclick = e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); };
$('tabs').onclick = e => { const b = e.target.closest('button'); if (b) { S.tab = b.dataset.t; renderTabs(); renderTab(); } };
$('strip').onclick = e => { const b = e.target.closest('.ls'); if (b) openStep(+b.dataset.s); };
$('done').onclick = () => complete();
$('vIn').onclick = () => zoomBy(.8); $('vOut').onclick = () => zoomBy(1.25);
$('vHome').onclick = () => { const p0 = CAM.position.clone(), t0 = CT.target.clone(); tween(800, t => { const k = ease(t); CAM.position.lerpVectors(p0, HOME.pos, k); CT.target.lerpVectors(t0, HOME.tgt, k); }); };
function zoomBy(f) { const d = CAM.position.clone().sub(CT.target), n = clamp(d.length() * f, CT.minDistance, CT.maxDistance); CAM.position.copy(CT.target).addScaledVector(d.normalize(), n); need(); }

function setMode(m) {
  S.mode = m; setHold(null); S.log.length = 0; $('res').style.display = 'none'; S.hover = null;
  try { history.replaceState(null, '', '#' + m); } catch (e) {}
  if (m === 'learn') return openStep(S.step);
  resetWorld();
  if (m === 'explore') { allActs(PC.steps.length).forEach(a => act(a, true)); S.log.length = 0; boot(true); S.sel = 'mb'; S.tab = 'ov'; fly(W.parts.case, 96, true); }
  if (m === 'test') { S.tab = 'log'; S.log.length = 0; log('> ' + U('tintro'), 'mu'); const p0 = CAM.position.clone(); CAM.position.copy(HOME.pos); CT.target.copy(HOME.tgt); }
  renderAll();
}
function complete() {
  const r = results(), n = r.filter(x => x.ok).length, good = post(false);
  $('resB').innerHTML = `<h2>${esc(U('result'))}: ${esc(good ? U('boot') : U('noboot'))}</h2><div class="sc">${n}/${r.length}</div><div style="color:var(--mut);font-size:13px">${esc(U('score'))}</div>`
    + `<ul>${r.map(x => `<li class="${x.ok ? '' : 'bad'}">${x.ok ? '✅' : '❌'} ${esc(x.t)}</li>`).join('')}</ul><div class="row"><button class="sec" id="rClose">✕</button><button id="rAgain">${esc(U('again'))}</button></div>`;
  $('res').style.display = 'grid'; $('rClose').onclick = () => $('res').style.display = 'none'; $('rAgain').onclick = () => setMode('test');
  S.tab = 'log'; renderTabs(); renderTab();
  try { localStorage.setItem('matqalqon-pct', n + '/' + r.length); } catch (e) {}
}

// ---------- loop ----------
let dirty = true; function need() { dirty = true; }
CT.addEventListener('change', need);
function resize() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; R.setSize(w, h, false); CAM.aspect = w / h; CAM.updateProjectionMatrix(); need(); }
new ResizeObserver(resize).observe(host);
let last = performance.now();
function loop(now) {
  requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (W.anim.length) { for (const a of W.anim.slice()) { const t = clamp((now - a.t0) / a.dur, 0, 1); a.fn(t); if (t >= 1) { W.anim.splice(W.anim.indexOf(a), 1); a.done && a.done(); } } dirty = true; }
  CT.update();
  const pulse = S.mode === 'learn';
  if (pulse) { const a = curAct(), z = a && a !== 'look' ? a.split(':')[1].split('@').pop() : null, k = .5 + .5 * Math.sin(now / 260);
    for (const [id, Z] of Object.entries(W.zones)) { const on = id === z; Z.box.material.opacity = on ? .12 + .14 * k : 0; Z.edges.material.opacity = on ? .55 + .45 * k : 0; }
    ARROW.visible = !!z; if (z) { const p = zw(z); ARROW.position.copy(p).add(V(0, 5 + 1.2 * k, 0)); } dirty = true; }
  else { if (ARROW.visible) { ARROW.visible = false; for (const Z of Object.values(W.zones)) { Z.box.material.opacity = 0; Z.edges.material.opacity = 0; } dirty = true; } }
  if (ST && ST.booted) { W.fans.forEach(f => f.rotation[f.userData.ax] += dt * 18); const h = (now / 4000) % 1; W.rgb.forEach(m => m.emissive.setHSL(h, .8, .55)); dirty = true; }
  if (dirty) { FX.render(SC, CAM); placeLabels(); dirty = false; }
}
const ARROW = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3.8, 24), new THREE.MeshToonMaterial({ color: '#f0a020', gradientMap: GRAD })); ARROW.rotation.x = Math.PI; ARROW.visible = false; SC.add(ARROW);

// ---------- start ----------
$('load').innerHTML = spinner();
langBar(() => { renderAll(); });
try {
  await build(); ST = fresh(); resetWorld();
  $('load').style.display = 'none';
  const h = (location.hash || '').slice(1); setMode(['explore', 'learn', 'test'].includes(h) ? h : 'learn');
  window.MQPCX = { S, get ST() { return ST; }, W, PC, place, act, openStep, setMode, complete, results, zw, CAM, CT, tryPlace, tryClick, need };
} catch (e) { console.error(e); $('load').textContent = '3D: ' + (e && e.message || e); }
requestAnimationFrame(loop);
