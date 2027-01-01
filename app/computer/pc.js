// The PC builder (app/computer/pc.js, inlined into pc.html as a module). Kompyuter savodxonligi: build a real PC in 3D.
// Data: PC (content/computer/pc.py, (uz, ru, en) as {uz, ru, en}). Models: app/computer/models/<name>.js (Sketchfab, CC BY 4.0,
// meshopt + WebP, credited in models/LICENSE.md), loaded as pc/m/<name>.js; each sets window.MQPC[name] to a GLB in base64.
// Modes: Explore (the built PC: point at or click any part or port to read what it is; See inside makes the case see-through),
// Lesson (18 steps in the order of a real build; the student drags each part from the list at the bottom onto its place and clicks
// levers and screws; progress is kept per step; key steps open only after the steps they need; hints can be closed and brought
// back), Test (no hints: build freely in any order, mistakes are not interrupted, used parts leave the list, Complete checks the build).
// Pointing at anything lights it in its own colour (a legend dot on its label). World units: centimetres. The case stands at
// x = CX (glass side towards +z, front towards +x), away from the anti-static mat where the board is assembled first.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const tx = v => v == null ? '' : (typeof v === 'string' ? v : (v[LANG] || v.uz));
const U = k => tx(PC.ui[k]);
const ZN = k => tx(PC.zones[k]) || k;
const PART = Object.fromEntries(PC.parts.map(p => [p.id, p]));
const COUNT = { ram: 2 };
const FIXED = { case: 1 };                                  // the case is not dragged: it is there when a step needs it (its card shows its price)
const FEAT = PC.feat;
// each part and each place has its own highlight colour (shown as the dot on its label)
const HL = { mb: '#2f6fe4', cpu: '#f0a020', ram: '#a855f7', ssd: '#10b981', cool: '#06b6d4', gpu: '#ef4444', psu: '#f97316', case: '#64748b', stand: '#d4a017',
  paste: '#94a3b8', mount: '#0ea5e9', glass: '#38bdf8', c24: '#e11d48', c8: '#db2777', cg: '#dc2626', cfan: '#0891b2', cfp: '#7c3aed', cusb: '#2563eb', cusbc: '#4f46e5', caud: '#16a34a', csys: '#0d9488', ac: '#57534e' };
const PAL = ['#e11d48', '#f59e0b', '#10b981', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6', '#f97316', '#6366f1', '#84cc16', '#06b6d4', '#ef4444'];
const FCOL = Object.fromEntries(Object.keys(FEAT).map((k, i) => [k, PAL[i % PAL.length]]));
// a port whose colour is its name lights up in that colour (owner, 2026-12-25: "this hole is black but the highlight is green"):
// the audio jacks, the coloured USB ports, the gold antenna sockets; a dark one gets a white outline so it still shows
Object.assign(FCOL, { io_black: '#26282d', io_orange: '#f28c28', io_pink: '#c9333d', io_green: '#2fb35a', io_blue: '#5a8bc4', io_opt: '#33363c',
  io_usbred: '#e03a3a', io_usb2: '#26282d', io_usb3: '#2f6fe4', io_wifi: '#d4a634' });
const FEDGE = id => new THREE.Color(FCOL[id]).getHSL({}).l < .25 ? '#ffffff' : FCOL[id];
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const money = n => '$' + (n < 10000 ? String(n) : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, LANG === 'en' ? ',' : '\u202f'));

// ---------- renderer, scene, camera ----------
const host = $('cv');
const R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.12;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; host.appendChild(R.domElement);
// (shadows are redrawn only when something in the scene moves, not when the view turns: owner, 2026-12-30, "not smooth")
// the datasheet look (owner, 2026-12-29: "more precise, looks more real and mature", from the owner's video):
// physically based materials, soft studio light and real shadows; no cel shading and no ink outlines
// soft contact shading where parts meet the board and each other (ambient occlusion, GTAO), as in the owner's video; only on a real
// graphics chip of a computer (a phone, or the software renderer of the tests, draws without it); ?ao=1 / ?ao=0 forces it
const AO = (() => { const q = new URLSearchParams(location.search).get('ao'); if (q) return q === '1';
  try { const gl = R.getContext(), x = gl.getExtension('WEBGL_debug_renderer_info'), n = x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : '';
    return !/swiftshader|llvmpipe|software/i.test(n) && !matchMedia('(pointer:coarse)').matches; } catch (e) { return false; } })();
let COMP = null;
const FX = { render: (s, c, mv) => { if (!AO || mv) return R.render(s, c);   // while the view moves, no ambient occlusion: one plain pass; it comes back when the view rests
  if (!COMP) { COMP = new EffectComposer(R); COMP.addPass(new RenderPass(s, c)); const ao = new GTAOPass(s, c, 8, 8); ao.blendIntensity = .75;
    ao.updateGtaoMaterial({ radius: .9, distanceExponent: 1.2, thickness: .6, scale: 1, samples: 16 }); COMP.addPass(ao); COMP.addPass(new OutputPass()); COMP.ao = ao; }
  const sz = R.getDrawingBufferSize(new THREE.Vector2()); if (COMP.w !== sz.x || COMP.h !== sz.y) { COMP.w = sz.x; COMP.h = sz.y; COMP.setPixelRatio(1); COMP.setSize(sz.x, sz.y); }
  COMP.render(); } };
const GRAD = null;
const NOLINE = { visible: false };
// metal or plastic from the colour: a light, nearly grey colour is brushed metal (heatsinks, brackets, screws); copper is copper
function surf(c) { const h = {}; c.getHSL(h);
  if (h.s < .16 && h.l > .45 && h.l < .9) return { metalness: .6, roughness: .42 };   // brushed aluminium, steel
  if (h.h > .04 && h.h < .14 && h.s > .4 && h.s < .72 && h.l > .45 && h.l < .68) return { metalness: .9, roughness: .3 };   // copper, gold
  return { metalness: .05, roughness: h.l < .25 ? .48 : .58 }; }
function realMat(o = {}) { const p = Object.assign({}, o); delete p.gradientMap; const c = new THREE.Color(p.color ?? (p.map ? '#ffffff' : '#888'));
  return new THREE.MeshStandardMaterial(Object.assign(surf(c), p, { color: c })); }
function toonMat(m, tint) {
  const c = (m.color ? m.color.clone() : new THREE.Color('#888'));
  if (tint) c.set(tint);
  const keep = !tint && m.isMeshStandardMaterial, s0 = surf(c);
  const t = new THREE.MeshStandardMaterial({ color: c, map: tint ? null : (m.map || null), normalMap: keep ? m.normalMap : null, roughnessMap: keep ? m.roughnessMap : null, metalnessMap: keep ? m.metalnessMap : null,
    metalness: keep ? m.metalness : s0.metalness, roughness: keep ? Math.max(.22, m.roughness) : s0.roughness, transparent: !!m.transparent, opacity: m.opacity ?? 1, side: m.side ?? THREE.FrontSide });
  t.name = m.name; return t;
}
function toon(root, tints = {}) { root.traverse(o => { if (o.isMesh && !o.userData.keepMat) { const n = o.material.name || ''; const k = Object.keys(tints).find(r => new RegExp(r).test(n)); o.material = toonMat(o.material, k && tints[k]); } }); }
const SC = new THREE.Scene(); SC.background = new THREE.Color('#f4f4f1');
SC.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture; SC.environmentIntensity = 1.05;
const CAM = new THREE.PerspectiveCamera(17, 1, 4, 4000);   // a long lens: the near-isometric look of the owner's reference
const CT = new OrbitControls(CAM, R.domElement); CT.enableDamping = true; CT.dampingFactor = .09; CT.minDistance = 30; CT.maxDistance = 480;
CT.maxPolarAngle = Math.PI * .56; CT.enablePan = true; CT.screenSpacePanning = true; CT.zoomToCursor = true; if (window.MQ360) MQ360(CT, { sides: true });   // look from below the floor line, zoom where the pointer is (owner, 2026-12-25)
const CX = -46;                                             // the case stands well away from the mat (owner, 2026-12-25: "too close to the motherboard")
const HOME = { pos: V(150, 230, 380), tgt: V(4, 8, 14) };
CAM.position.copy(HOME.pos); CT.target.copy(HOME.tgt);
SC.add(new THREE.HemisphereLight('#ffffff', '#e4e6e2', 1.1));
const KEY = new THREE.DirectionalLight('#ffffff', 2.4); KEY.position.set(60, 120, 80); KEY.castShadow = true; KEY.shadow.mapSize.set(2048, 2048);
KEY.target.position.set(8, 0, 10); SC.add(KEY.target);
Object.assign(KEY.shadow.camera, { left: -120, right: 120, top: 110, bottom: -110, near: 10, far: 450 }); KEY.shadow.bias = -0.0004; KEY.shadow.normalBias = .02; SC.add(KEY);
const FILL = new THREE.DirectionalLight('#f4f7ff', .7); FILL.position.set(-80, 40, 60); SC.add(FILL);
const INNER = new THREE.PointLight('#ffffff', 90, 60, 2); INNER.position.set(CX, 38, -2); SC.add(INNER);

// the floor: a white datasheet with a fine dot grid (owner's video, 2026-12-29)
function paperTex() {
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d');
  g.fillStyle = '#f4f4f1'; g.fillRect(0, 0, N, N); g.fillStyle = '#d9dbd6';
  for (let x = 16; x < N; x += 32) for (let y = 16; y < N; y += 32) { g.beginPath(); g.arc(x, y, 1.6, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(36, 36); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
}
const floor = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200), new THREE.MeshBasicMaterial({ map: paperTex(), side: THREE.DoubleSide }));
floor.rotation.x = -Math.PI / 2; floor.material.toneMapped = false; floor.material.userData.outlineParameters = NOLINE; SC.add(floor);
const shade = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200), new THREE.ShadowMaterial({ color: '#2a2e33', opacity: .2 }));
shade.rotation.x = -Math.PI / 2; shade.position.y = .02; shade.receiveShadow = true; shade.material.userData.outlineParameters = NOLINE; SC.add(shade);
const MAT = { x: 58, z: 22 };
const BIG = 1.9;   // on the bench the board is shown at 1.9x, so every slot is easy to see (owner, 2026-12-24); in the case it is its real size
{ const c = document.createElement('canvas'); c.width = 520; c.height = 400; const g = c.getContext('2d');
  g.fillStyle = '#bfc4c6'; g.fillRect(0, 0, 520, 400); g.strokeStyle = '#b3b8bb'; g.lineWidth = 2;
  for (let i = 0; i <= 520; i += 26) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 400); g.stroke(); } for (let i = 0; i <= 400; i += 26) { g.beginPath(); g.moveTo(0, i); g.lineTo(520, i); g.stroke(); }
  g.fillStyle = '#9aa0a4'; g.font = '700 18px "JetBrains Mono", monospace'; g.fillText('ESD SAFE · ANTI-STATIC MAT', 18, 386);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new RoundedBoxGeometry(56 * BIG, .3, 40 * BIG, 2, .6), realMat({ map: t, gradientMap: GRAD }));
  m.position.set(MAT.x, .15, MAT.z); m.receiveShadow = true; SC.add(m); }

// ---------- models ----------
const GL = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const MP = {};
function model(name) {
  return MP[name] || (MP[name] = new Promise((ok, no) => {
    if (window.MQPC && window.MQPC[name]) return ok();
    const e = document.createElement('script'); e.src = `pc/m/${name}.js`; e.onload = ok; e.onerror = no; document.head.appendChild(e);
  }).then(async () => { await MeshoptDecoder.ready; // the browser decodes the base64 itself (owner 2026-12-29, MAT-26: the page froze while loading; a char-by-char copy took ~1 s)
    const buf = await (await fetch('data:application/octet-stream;base64,' + window.MQPC[name])).arrayBuffer(); delete window.MQPC[name];
    await new Promise(r => setTimeout(r, 0));   // let the loading animation draw a frame between models
    const g = await new Promise((r, j) => GL.parse(buf, '', r, j)); g.scene.updateMatrixWorld(true); return g.scene; }));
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
const W = { parts: {}, zones: {}, hit: [], anim: [], fans: [], rgb: [], rgbF: [], feat: [], marks: {} };
const CASE = new THREE.Group(); CASE.position.set(CX, 1.56, 0); SC.add(CASE);
const BOARD = new THREE.Group(); SC.add(BOARD);
const BENCH = { s: BIG, pos: V(MAT.x - 12.2 * BIG, .62, MAT.z - 15.25 * BIG), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)) };
const PZ = -2.55;                                          // the power supply's centre across the case: the middle of its rear opening (owner, 2026-12-25)
const DY = .45;                                             // the board sits this much higher in the case so its rear ports fit the case's I/O opening (owner, 2026-12-25)
const INCASE = { s: 1, pos: V(CX - 20.2, 40.78 + DY + 1.56, -9.2), q: new THREE.Quaternion() };
const glassM = new THREE.MeshBasicMaterial({ color: '#cfe0f0', transparent: true, opacity: .12, depthWrite: false, side: THREE.DoubleSide }); glassM.userData.outlineParameters = NOLINE;
let FIOPLUG = {}, LEVER = null, CASEGLASS = [], CASEMESH = [], ROCKER = null, PWR = null, COVERS = [], SLOTC = null;

function tween(dur, fn, done) { W.anim.push({ t0: performance.now(), dur, fn, done }); need(); }
function invisBox(size) { const b = new THREE.Mesh(new THREE.BoxGeometry(...size), new THREE.MeshBasicMaterial({ color: '#2f6fe4', transparent: true, opacity: 0, depthWrite: false }));
  b.material.userData.outlineParameters = NOLINE; b.userData.keepMat = 1; b.castShadow = false; return b; }
function zone(id, o) { const z = W.zones[id] = Object.assign({ id, accepts: [], need: () => true }, o);
  const box = invisBox(o.size); box.position.copy(o.pos); box.userData.zone = id; o.parent.add(box); z.box = box;
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: '#e59a16', transparent: true, opacity: 0 })); box.add(edges); z.edges = edges;
  W.hit.push(box); return z; }
// a feature: a place that explains itself on hover (socket, slots, headers, ports, buttons); several boxes may share one id
function feat(id, parent, pos, size) {
  const box = invisBox(size); box.position.copy(pos); box.userData.feat = id; parent.add(box); box.material.color.set(FCOL[id]);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: FEDGE(id), transparent: true, opacity: 0 })); box.add(edges); box.userData.edges = edges;
  W.feat.push(box); return box; }
const zw = id => W.zones[id].box.getWorldPosition(V());
const CHIPS = [];
// the printed circuit board (owner, 2026-12-29: "look like the 2nd one", a real board with traces and markings): a canvas drawn in
// millimetres of the ATX board (244 x 305 mm, the frame of bl()): green solder mask, copper buses under it, vias, small parts,
// and the white silkscreen with the standard names printed on real boards (CPU1, DIMM_A1, PCIEX16_1, ATX_PWR ...); a second canvas
// lifts the traces and pads a little (bumpMap); the board mesh gets its UVs from where each point lies on the board
// the lettering on the packages (owner, 2026-12-29, the video's board: every chip has its print): laser-etched grey text on the dark
// moulding and a pin-1 dot; the chokes of the processor's power stage carry their value code. The names say what each chip does
// on a board like this one (audio, network, the I/O controller, the BIOS memory ...); they are generic, not real part numbers.
function chipPrint(mbG, s) {
  const G = new THREE.Group(); G.scale.setScalar(1 / s); mbG.add(G); const cache = {};
  const name = c => { const A = c.w * c.d;
    if (c.k === 'Cubes1M') return ['R22', ''];
    if (c.k === 'Chip2M') return c.top > 9 ? ['R47', ''] : ['560', '16V'];
    if (Math.abs(c.u - 31) < 3 && Math.abs(c.v - 218) < 3) return ['AUDIO', 'CODEC 7.1'];
    if (Math.abs(c.u - 44) < 3 && Math.abs(c.v - 240) < 3) return ['LAN', '2.5 GbE'];
    if (Math.abs(c.u - 220) < 3 && Math.abs(c.v - 166) < 3) return ['SUPER I/O', 'FAN · LPC'];
    if (Math.abs(c.u - 109) < 3 && Math.abs(c.v - 255) < 3) return ['BIOS', 'SPI FLASH'];
    if (c.w > 8 && c.d < 4.5) return ['PCIe', 'SWITCH'];
    const sm = ['PWM', 'LDO', 'CLK', 'TPM', 'USB', 'RTC', 'EEPROM', 'DrMOS', 'LED'];
    return [sm[Math.round(c.u * 7 + c.v * 3) % sm.length], A > 18 ? '2551' : '']; };
  const tex = (a, b, choke) => { const k = a + '|' + b + choke; if (cache[k]) return cache[k];
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.fillStyle = choke ? '#3b3f45' : '#1e2024'; g.fillRect(0, 0, 256, 256);
    if (!choke) { const gr = g.createLinearGradient(0, 0, 256, 256); gr.addColorStop(0, 'rgba(255,255,255,.06)'); gr.addColorStop(1, 'rgba(0,0,0,.08)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
      g.fillStyle = '#5b5f66'; g.beginPath(); g.arc(34, 34, 13, 0, 7); g.fill(); }
    g.fillStyle = choke ? '#e2e4e6' : '#b9bdc3'; g.textAlign = 'center'; g.textBaseline = 'middle';
    let f = 86; g.font = `700 ${f}px "JetBrains Mono", monospace`; while (g.measureText(a).width > 220 && f > 20) { f -= 4; g.font = `700 ${f}px "JetBrains Mono", monospace`; }
    g.fillText(a, 128, b ? 108 : 128); if (b) { g.font = `500 ${Math.min(f * .6, 46)}px "JetBrains Mono", monospace`; g.fillText(b, 128, 178); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return cache[k] = new THREE.MeshStandardMaterial({ map: t, roughness: .55, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2 }); };
  for (const c of CHIPS) { if (c.w * c.d < 9 || c.k === 'Chip1M') continue;   /* (Chip1M is the audio part's metal shield: no print) */ const [a, b] = name(c), m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), tex(a, b, c.k === 'Cubes1M'));
    const side = Math.min(c.w, c.d) * .92, sq = c.w / c.d > 1.6 || c.d / c.w > 1.6;   // a long chip gets its print along its length
    m.scale.set((sq ? Math.max(c.w, c.d) * .9 : side) / 10, side / 10, 1); if (sq && c.d > c.w) m.rotation.z = Math.PI / 2;
    m.position.copy(bl(c.u, c.v, c.top + .03)); G.add(m); }
  G.traverse(o => { if (o.isMesh) o.userData.pid = 'mb'; });
}
function pcbLook(root) {
  const K = 8, Wm = 244, Hm = 305, c = document.createElement('canvas'), cb = document.createElement('canvas'); c.width = cb.width = Wm * K; c.height = cb.height = Hm * K;
  const g = c.getContext('2d'), h = cb.getContext('2d'); let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.fillStyle = '#1a6b39'; g.fillRect(0, 0, c.width, c.height); h.fillStyle = '#5a5a5a'; h.fillRect(0, 0, c.width, c.height);
  // copper under the mask: a slightly lighter green, raised
  const run = (pts, w, col = '#2a8a4e') => { for (const [cx, hv] of [[g, col], [h, '#9a9a9a']]) { cx.strokeStyle = hv; cx.lineWidth = w * K; cx.lineJoin = cx.lineCap = 'round'; cx.beginPath(); pts.forEach(([x, y], i) => i ? cx.lineTo(x * K, y * K) : cx.moveTo(x * K, y * K)); cx.stroke(); } };
  const bus = (x0, y0, x1, y1, n, gap = .7) => { for (let i = 0; i < n; i++) { const o = (i - n / 2) * gap, mx = x0 + (x1 - x0) * .5;
    run([[x0, y0 + o], [mx - Math.abs(y1 - y0) * .15 + o, y0 + o], [mx + Math.abs(y1 - y0) * .15 + o, y1 + o], [x1, y1 + o]], .32); } };
  bus(157, 70, 192, 40, 14); bus(157, 100, 192, 130, 14); bus(130, 112, 100, 172, 12); bus(150, 112, 120, 155, 8); bus(196, 214, 236, 228, 6); bus(190, 205, 150, 170, 8); bus(180, 222, 120, 236, 8);
  for (let k = 0; k < 420; k++) { let x = 6 + rnd() * 232, y = 6 + rnd() * 293; const pts = [[x, y]];
    for (let j = 0; j < 3; j++) { const d = [[1, 0], [0, 1], [.7, .7], [-1, 0], [0, -1], [.7, -.7]][Math.floor(rnd() * 6)], L = 3 + rnd() * 16; x = clamp(x + d[0] * L, 3, 241); y = clamp(y + d[1] * L, 3, 302); pts.push([x, y]); }
    run(pts, .25); const [ex, ey] = pts[pts.length - 1];
    for (const [cx, a, b] of [[g, '#c7cdc2', '#123d24'], [h, '#ffffff', '#444444']]) { cx.fillStyle = a; cx.beginPath(); cx.arc(ex * K, ey * K, .5 * K, 0, 7); cx.fill(); cx.fillStyle = b; cx.beginPath(); cx.arc(ex * K, ey * K, .2 * K, 0, 7); cx.fill(); } }
  // small surface-mount parts: resistors (black, tinned ends) and capacitors (beige), in clusters as round a processor and its power stage
  const smd = (x, y, rot) => { const cap = rnd() < .45, w = 1.6, t = .8; g.save(); g.translate(x * K, y * K); g.rotate(rot);
    g.fillStyle = '#c9cdd1'; g.fillRect(-w / 2 * K, -t / 2 * K, w * K, t * K); g.fillStyle = cap ? '#b49a74' : '#202225'; g.fillRect(-w * .3 * K, -t / 2 * K, w * .6 * K, t * K); g.restore();
    h.fillStyle = '#ffffff'; h.fillRect((x - .8) * K, (y - .4) * K, 1.6 * K, .8 * K); };
  for (const [cx, cy, r, n] of [[134, 87, 34, 90], [40, 70, 22, 50], [80, 26, 22, 40], [196, 214, 22, 40], [117, 160, 16, 24], [60, 250, 30, 40], [215, 260, 20, 24]])
    for (let i = 0; i < n; i++) { const a = rnd() * 7, d = r * (.55 + .45 * rnd()); smd(cx + Math.cos(a) * d, cy + Math.sin(a) * d, rnd() < .5 ? 0 : Math.PI / 2); }
  // the white silkscreen: outlines and the names printed on real boards (generic names, no maker's lettering)
  g.strokeStyle = g.fillStyle = '#eef2ee'; g.lineWidth = .3 * K;
  const box = (x, y, w, hh) => { g.strokeRect((x - w / 2) * K, (y - hh / 2) * K, w * K, hh * K); };
  const txt = (t, x, y, sz = 2.4, rot = 0) => { g.save(); g.translate(x * K, y * K); g.rotate(rot); g.font = `600 ${sz * K}px "JetBrains Mono", monospace`; g.fillText(t, 0, 0); g.restore(); };
  box(134, 87, 52, 52); txt('CPU1', 109, 58); txt('LGA1851', 141, 58, 2);
  box(200.5, 87, 40, 142); ['DIMM_A1', 'DIMM_A2', 'DIMM_B1', 'DIMM_B2'].forEach((t, i) => txt(t, 183 + i * 9.4, 160, 1.8, -Math.PI / 2));
  txt('PCIEX16_1', 52, 172); txt('PCIEX16_2', 52, 231); txt('M2_1', 95, 154); txt('ATX_PWR', 214, 76, 2, -Math.PI / 2); txt('ATX12V', 56, 18, 2);
  txt('SATA6G', 222, 246, 2); txt('BAT1', 152, 192, 2); txt('F_PANEL', 197, 284, 2); txt('CPU_FAN', 168, 13, 2); txt('SYS_FAN1', 150, 286, 2); txt('HD_AUDIO', 34, 286, 2); txt('USB3_F', 222, 176, 2, 0);
  // under every chip its pads (tinned gold, showing round its edges) and round it a silkscreen outline with its designator
  let nU = 1, nL = 1;
  for (const c of CHIPS) { const m = c.k === 'Cubes1M' ? .8 : .7, big = Math.min(c.w, c.d) > 6;
    g.fillStyle = '#c9a54e'; g.fillRect((c.u - c.w / 2 - m) * K, (c.v - c.d / 2 - m) * K, (c.w + 2 * m) * K, (c.d + 2 * m) * K);
    h.fillStyle = '#ffffff'; h.fillRect((c.u - c.w / 2 - m) * K, (c.v - c.d / 2 - m) * K, (c.w + 2 * m) * K, (c.d + 2 * m) * K);
    if (big && c.k !== 'Cubes1M') { g.fillStyle = '#1a6b39'; for (let t = c.u - c.w / 2 - m + .5; t < c.u + c.w / 2 + m - .3; t += .65) { g.fillRect(t * K, (c.v - c.d / 2 - m) * K, .2 * K, (c.d + 2 * m) * K); } }   // the gaps between the pads
    g.strokeStyle = '#eef2ee'; g.lineWidth = .25 * K; const o = m + .9; g.strokeRect((c.u - c.w / 2 - o) * K, (c.v - c.d / 2 - o) * K, (c.w + 2 * o) * K, (c.d + 2 * o) * K);
    g.fillStyle = '#eef2ee'; g.beginPath(); g.arc((c.u - c.w / 2 - o - .6) * K, (c.v - c.d / 2 - o - .6) * K, .35 * K, 0, 7); g.fill();   // the pin-1 mark
    txt(c.k === 'Cubes1M' ? 'L' + nL++ : 'U' + nU++, c.u - c.w / 2 - o, c.v + c.d / 2 + o + 2.2, 1.6); }
  txt('Z890 ATX', 150, 268, 4.2); txt('REV 1.0', 150, 274, 2.2);
  for (const [x, y] of [[6.4, 10.2], [163, 10.2], [228, 10.2], [6.4, 165], [163, 165], [228, 165], [6.4, 290], [163, 290], [228, 290]]) {   // the nine mounting holes of ATX, ringed in tin
    g.strokeStyle = '#d7dbd2'; g.lineWidth = 1.6 * K; g.beginPath(); g.arc(x * K, y * K, 3.2 * K, 0, 7); g.stroke(); }
  const tex = new THREE.CanvasTexture(c), bump = new THREE.CanvasTexture(cb); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = bump.anisotropy = 8;
  root.updateMatrixWorld(true); BOARD.updateMatrixWorld(true); const inv = BOARD.matrixWorld.clone().invert(), q = V();
  root.traverse(m => { if (!m.isMesh || m.material.name !== 'BaseBoardM') return; const M = new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld), pa = m.geometry.attributes.position;
    const uv = new Float32Array(pa.count * 2); for (let i = 0; i < pa.count; i++) { q.fromBufferAttribute(pa, i).applyMatrix4(M); uv[2 * i] = q.x * 10 / Wm; uv[2 * i + 1] = 1 - (-q.y * 10) / Hm; }
    m.geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    m.material = new THREE.MeshStandardMaterial({ name: 'BaseBoardM', map: tex, bumpMap: bump, bumpScale: 1.2, metalness: .05, roughness: .42 }); });
}
const toonC = (c, o = {}) => realMat(Object.assign({ color: c }, o));

async function build() {
  const [mb, gpu, ram, ssd, psu, cs, cpu] = await Promise.all(['mb', 'gpu', 'ram', 'ssd', 'psu', 'case', 'cpu'].map(k => model(k).then(g => { loadTick(); return g; })));
  // the case (Corsair 4000D Airflow model, recoloured dark grey: the owner, 2026-12-30: "my eyesight is hurting by looking at it. Make it black or dark grey")
  cs.traverse(m => { if (!m.isMesh) return; const n = m.material.name || '';
    if (/glass/.test(n)) { m.material = glassM; m.userData.keepMat = 1; m.userData.noPick = 1; m.castShadow = false; CASEGLASS.push(m); return; }
    m.material = m.material.clone(); m.material.color.set(/dust/.test(n) ? '#1b1e22' : /plastic/.test(n) ? '#2a2e33' : '#3a3f45'); m.material.metalness = .35; m.material.roughness = .55;
    if (m.material.map && !/dust|d343/.test(n)) m.material.map = null; });
  mergeStatic(cs, m => CASEGLASS.includes(m)); cs.scale.setScalar(100); CASE.add(cs); cs.userData.pid = 'case'; W.parts.case = cs;
  // the glass panel once it is off: it lies flat on the desk beside the case, where it can be seen and picked up again (owner,
  // 2026-12-26: "I still can't move the window"; the empty side, lit as the place to put it, looked like the glass itself)
  { const gp = new THREE.Group(), gm = new THREE.MeshStandardMaterial({ color: '#bcd6e6', transparent: true, opacity: .42, roughness: .08, metalness: .1, depthWrite: false });
    const clear = new THREE.Mesh(new THREE.BoxGeometry(41.5, 42.5, .4), gm); clear.userData.keepMat = 1; gp.add(clear);
    const bm = toonC('#1d2026');                                                   // the black border printed on tempered glass
    for (const [w, h, x, y] of [[41.5, 1.6, 0, 20.45], [41.5, 1.6, 0, -20.45], [1.6, 42.5, 19.95, 0], [1.6, 42.5, -19.95, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .44), bm); b.position.set(x, y, 0); gp.add(b); }
    for (const [x, y] of [[18.6, 19.1], [-18.6, 19.1], [18.6, -19.1], [-18.6, -19.1]]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, .6, 16), toonC('#c9ced6')); t.rotation.x = Math.PI / 2; t.position.set(x, y, .1); gp.add(t); }   // thumb screws
    gp.rotation.x = -Math.PI / 2; gp.position.set(10, .25, 14); gp.visible = false;   // on the desk beside the case, as it was laid down
    gp.userData.pid = 'glass'; SC.add(gp); W.parts.glass = gp; }
  // the front I/O on the top front (owner, 2026-12-25: "there are usually USB, microphone and many other holes"): power, reset,
  // USB-C, two USB-A and the headphone and microphone jacks
  PWR = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, .35, 32), new THREE.MeshStandardMaterial({ color: '#30343a', metalness: .6, roughness: .35, emissive: '#000000' }));
  PWR.position.set(18.5, 45.05, 3.4); CASE.add(PWR);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.9, .09, 8, 40), new THREE.MeshStandardMaterial({ color: '#9fb3c8', emissive: '#000000' })); ring.rotation.x = Math.PI / 2; ring.position.y = .18; PWR.add(ring); PWR.userData.ring = ring;
  const io = new THREE.Group(); io.position.set(18.5, 44.92, 0); CASE.add(io);
  const ioM = toonC('#22252b'), ioIn = toonC('#3a6fd8'), metal = toonC('#c9ced6');
  const rst = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .3, 24), toonC('#30343a')); rst.position.set(0, .12, 6.0); io.add(rst);
  const usbc = new THREE.Mesh(new RoundedBoxGeometry(.38, .2, .95, 2, .12), ioM); usbc.position.set(0, .02, 1.1); io.add(usbc);
  for (const z of [-.9, -2.7]) { const a = new THREE.Mesh(new THREE.BoxGeometry(.55, .2, 1.3), metal); a.position.set(0, .02, z); io.add(a);
    const t = new THREE.Mesh(new THREE.BoxGeometry(.22, .22, 1.1), ioIn); t.position.set(-.08, .03, z); io.add(t); }
  for (const [z, c] of [[-4.6, '#22a45d'], [-6.0, '#e0559a']]) { const j = new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, .2, 20), ioM); j.position.set(0, .02, z); io.add(j);
    const r = new THREE.Mesh(new THREE.TorusGeometry(.42, .07, 6, 24), toonC(c)); r.rotation.x = Math.PI / 2; r.position.set(0, .1, z); io.add(r); }
  // the front I/O board under the top panel (owner, 2026-12-26: the wires were "not connected nor coming or going anywhere"): a small
  // green board held by a steel bracket, the ports soldered on its top, and on its underside the plugs the cables leave from: the
  // power/reset pins, USB-C (Key-A), USB 3 (19-pin) and HD audio, as on a real case
  { const fio = new THREE.Group(); fio.position.set(18.2, 44.28, 0); CASE.add(fio); W.fio = fio;
    const pcb = new THREE.Mesh(new THREE.BoxGeometry(2.3, .14, 13.6), toonC('#1f6a45')); fio.add(pcb);
    const br = new THREE.Mesh(new THREE.BoxGeometry(2.7, .07, 14.4), toonC('#aeb4bc')); br.position.y = .16; fio.add(br);
    for (const z of [-6.9, 6.9]) { const t = new THREE.Mesh(new THREE.BoxGeometry(2.7, .5, .07), toonC('#aeb4bc')); t.position.set(0, -.1, z); fio.add(t); }
    FIOPLUG = {};
    for (const [k, z, w] of [['cfp', 4.7, 1.2], ['cusbc', 1.1, .8], ['cusb', -1.8, 1.5], ['caud', -5.3, 1.1]]) {
      const pl = new THREE.Mesh(new THREE.BoxGeometry(.9, .42, w), toonC('#1b1d22')); pl.position.set(-.2, -.28, z); fio.add(pl); FIOPLUG[k] = z; }
    fio.traverse(m => { if (m.isMesh) m.userData.pid = 'case'; }); }
  // three 12 cm ARGB intake fans behind the front mesh (owner, 2026-12-25: "make them RGB", then "RGB lights suck, they need to look
  // more real"). Built like a real ARGB fan: a rounded square frame with a round throat, nine curved frosted blades on a hub, and
  // two rings of addressable LEDs (front and back) whose colours chase around the ring; a soft halo and a coloured light spill
  // onto the case and the blades, as the light of a real fan does. Off: the rings are milky white and nothing glows.
  { const frameM = toonC('#25282e'), hubM = toonC('#30343b');
    const halo = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 18, 64, 64, 64);
      r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(.62, 'rgba(255,255,255,.0)'); r.addColorStop(.8, 'rgba(255,255,255,.85)'); r.addColorStop(.88, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const sq = new THREE.Shape(); { const a = 6, rr = 1.1; sq.moveTo(-a + rr, -a); sq.lineTo(a - rr, -a); sq.quadraticCurveTo(a, -a, a, -a + rr); sq.lineTo(a, a - rr); sq.quadraticCurveTo(a, a, a - rr, a);
      sq.lineTo(-a + rr, a); sq.quadraticCurveTo(-a, a, -a, a - rr); sq.lineTo(-a, -a + rr); sq.quadraticCurveTo(-a, -a, -a + rr, -a);
      const h = new THREE.Path(); h.absarc(0, 0, 5.75, 0, Math.PI * 2, true); sq.holes.push(h);
      for (const [x, y] of [[4.95, 4.95], [-4.95, 4.95], [4.95, -4.95], [-4.95, -4.95]]) { const sh = new THREE.Path(); sh.absarc(x, y, .3, 0, Math.PI * 2, true); sq.holes.push(sh); } }
    const frameG = new THREE.ExtrudeGeometry(sq, { depth: 2.5, bevelEnabled: false, curveSegments: 40 }); frameG.translate(0, 0, -1.25); frameG.rotateY(Math.PI / 2);
    const bladeS = new THREE.Shape(); bladeS.moveTo(-.55, 1.85); bladeS.quadraticCurveTo(1.6, 2.9, 1.9, 5.45); bladeS.quadraticCurveTo(.4, 5.75, -.9, 5.35); bladeS.quadraticCurveTo(-.05, 3.4, -1.45, 1.95); bladeS.closePath();
    const bladeG = new THREE.ExtrudeGeometry(bladeS, { depth: .1, bevelEnabled: false, curveSegments: 10 }); bladeG.rotateY(Math.PI / 2);
    const ringG = new THREE.TorusGeometry(5.5, .2, 8, 120);
    { const pos = ringG.attributes.position, col = new Float32Array(pos.count * 3); ringG.setAttribute('color', new THREE.BufferAttribute(col, 3)); col.fill(.86);
      ringG.userData.ang = Float32Array.from({ length: pos.count }, (_, k) => (Math.atan2(pos.getY(k), pos.getX(k)) / (Math.PI * 2) + 1) % 1); }
    for (const [i, y] of [10.5, 23, 35.5].entries()) {
      const f = new THREE.Group(); f.position.set(19.7, y, -1); CASE.add(f);
      f.add(new THREE.Mesh(frameG, frameM));
      const g = ringG.clone(); g.userData.ang = ringG.userData.ang;
      const ringM = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); ringM.userData.outlineParameters = NOLINE;
      for (const x of [1.1, -1.1]) { const r = new THREE.Mesh(g, ringM); r.rotation.y = Math.PI / 2; r.position.x = x; f.add(r); }
      const glowM = new THREE.MeshBasicMaterial({ map: halo, color: '#000000', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
      glowM.userData.outlineParameters = NOLINE;
      for (const x of [1.35, -1.35]) { const gl = new THREE.Mesh(new THREE.PlaneGeometry(14.5, 14.5), glowM); gl.rotation.y = Math.PI / 2; gl.position.x = x; gl.renderOrder = 3; f.add(gl); }
      const rot = new THREE.Group(); rot.userData.ax = 'x'; f.add(rot);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.95, 1.95, 1.5, 32), hubM); hub.rotation.z = Math.PI / 2; rot.add(hub);
      const cap = new THREE.Mesh(new THREE.CircleGeometry(1.55, 32), toonC('#3b3f47')); cap.rotation.y = Math.PI / 2; cap.position.x = .76; rot.add(cap); const cap2 = cap.clone(); cap2.rotation.y = -Math.PI / 2; cap2.position.x = -.76; rot.add(cap2);
      const bladeM = new THREE.MeshStandardMaterial({ color: '#f2f4f8', roughness: .35, transparent: true, opacity: .62, emissive: '#000000', side: THREE.DoubleSide, depthWrite: false });
      bladeM.userData.outlineParameters = NOLINE;
      for (let k = 0; k < 9; k++) { const bl = new THREE.Group(); bl.rotation.x = k / 9 * Math.PI * 2; rot.add(bl);
        const b = new THREE.Mesh(bladeG, bladeM); b.rotation.y = .42; b.renderOrder = 2; bl.add(b); }
      const light = new THREE.PointLight('#ffffff', 0, 26, 2); light.position.set(-3, 0, 0); f.add(light);
      W.fans.push(rot); W.rgbF.push({ g, glowM, bladeM, light, k: i / 3 }); } }
  // the expansion slot covers in front of the top PCIe slot
  for (const [k, y] of [[0, 22.93 + DY], [1, 20.88 + DY]]) {
    const c = new THREE.Mesh(new THREE.BoxGeometry(.25, 1.75, 10.6), new THREE.MeshStandardMaterial({ color: '#e9ebed', metalness: .5, roughness: .4 }));
    c.position.set(-21.05, y, -3.6); c.castShadow = true; CASE.add(c); COVERS.push(c); }
  // the case model has its own vented plate over these two slots (one mesh, in the rear wall): it goes with the covers, so the
  // video card's ports show at the back (owner, 2026-12-26: "why is the video card not out here?")
  SC.updateMatrixWorld(true); { const ys = COVERS.map(c => c.getWorldPosition(V()).y), cb = new THREE.Box3().setFromObject(W.parts.case);
    W.parts.case.traverse(m => { if (!m.isMesh || SLOTC) return; const b = new THREE.Box3().setFromObject(m);
      if (b.max.x - b.min.x < 1.6 && b.min.x < cb.min.x + 3 && b.max.y - b.min.y < 5.5 && ys.every(y => y > b.min.y && y < b.max.y)) SLOTC = m; }); }
  // the standoffs (shown once placed): nine brass posts on the tray
  const brass = new THREE.MeshStandardMaterial({ color: '#c9a04a', metalness: .9, roughness: .3 }), so = new THREE.Group();
  for (const [u, v] of [[20, 14], [140, 14], [232, 14], [20, 160], [140, 160], [232, 160], [20, 288], [140, 288], [232, 288]]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, .62, 6), brass); p.rotation.x = Math.PI / 2; p.position.set(-20.2 + u / 10, 40.78 + DY - v / 10, -9.5); so.add(p); }
  so.visible = false; CASE.add(so); W.parts.stand = so; so.userData.pid = 'stand';

  // the motherboard: hide the parts the model came with (memory, processor, an M.2 drive); the socket's load plate and lever open
  const hide = /^(Ram\dM|CPU_BaseM|CPULidM|M2_BaseM|M2_Chip\dm|M2_StickerM)$/;
  const lev = [];
  mb.traverse(m => { if (!m.isMesh) return; const n = m.material.name;
    if (hide.test(n)) m.visible = false;
    if (n === 'RGBM') { m.geometry.computeBoundingBox(); const bb = new THREE.Box3().setFromObject(m); if (bb.max.z > -7 && bb.getCenter(V()).x > 1.5) m.visible = false; }
    if (n === 'CPUBracketM' || n === 'CPULatch') lev.push(m); });
  const dead = []; mb.traverse(m => { if (m.isMesh && !m.visible) dead.push(m); }); dead.forEach(m => m.parent.remove(m));
  const box = new THREE.Box3().setFromObject(mb), s = 24.4 / (box.max.x - box.min.x);
  mb.updateMatrixWorld(true); mb.traverse(m => { if (!m.isMesh || !/^(ChipM|Chip1M|Chip2M|Cubes1M)$/.test(m.material.name)) return; const b = new THREE.Box3().setFromObject(m);   // every chip and choke, in board millimetres
    CHIPS.push({ k: m.material.name, u: ((b.min.x + b.max.x) / 2 - box.min.x) * s * 10, v: (box.max.y - (b.min.y + b.max.y) / 2) * s * 10, w: (b.max.x - b.min.x) * s * 10, d: (b.max.y - b.min.y) * s * 10, top: (b.max.z - box.min.z) * s * 10 }); });
  mergeStatic(mb, m => lev.includes(m));
  const mbG = new THREE.Group(); mbG.add(mb); mb.position.set(-box.min.x, -box.max.y, -box.min.z); mbG.scale.setScalar(s); BOARD.add(mbG); mbG.userData.pid = 'mb'; W.parts.mb = mbG;
  mbG.updateMatrixWorld(true); const piv = new THREE.Group(); piv.position.copy(bl(134, 123, 5)); BOARD.add(piv); BOARD.updateMatrixWorld(true); piv.updateMatrixWorld(true);
  lev.forEach(m => piv.attach(m)); LEVER = { g: piv, open: false, a: 0 };
  const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(.6, 0); tri.lineTo(0, .6); tri.closePath();
  const triM = new THREE.Mesh(new THREE.ShapeGeometry(tri), new THREE.MeshBasicMaterial({ color: '#d7a326' })); triM.position.copy(bl(115.5, 106, 5.2)); BOARD.add(triM);
  BOARD.position.copy(BENCH.pos); BOARD.quaternion.copy(BENCH.q); BOARD.scale.setScalar(BENCH.s);
  // the M.2 screw at the end of the slot (it comes out before the SSD goes in)
  const scr = new THREE.Group(); scr.position.copy(bl(161, 159.5, 5.6)); BOARD.add(scr);
  { const hd = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, .12, 20), metal); hd.rotation.x = Math.PI / 2; hd.position.z = .1; scr.add(hd);
    const sl = new THREE.Mesh(new THREE.BoxGeometry(.36, .05, .05), toonC('#555b66')); sl.position.z = .17; scr.add(sl); }
  W.marks.m2 = scr;

  // the parts, each fitted to its place (bases: where the model's x, y, z axes go; anchors in the model's own units)
  const P = W.parts;
  P.cpu = fit(cpu, 1.138, [1, 0, 0], [0, 0, 1], [0, -1, 0], [.013, -.2561, -.0344]);
  { const t = new THREE.Mesh(new THREE.ShapeGeometry(tri), new THREE.MeshBasicMaterial({ color: '#d7a326' })); t.scale.setScalar(.5); t.position.set(-1.75, -1.75, .13); P.cpu.add(t); }
  P.ram = [0, 1].map(() => fit(ram.clone(), .5844, [0, -1, 0], [0, 0, 1], [-1, 0, 0], [.353, -.2142, .110]));
  P.ssd = fit(ssd, 100, [1, 0, 0], [0, 0, 1], [0, -1, 0], [.04, -.0011, 0]);
  // 14 cm fans as on a real twin-tower cooler (the model's were 17 cm and went into the graphics card, owner 2026-12-25), offset 2 cm up
  P.cool = makeCooler();   // drawn here, part by part (owner, 2026-12-28: the old model was a grey blob)
  P.gpu = fit(gpu, 7.365, [-1, 0, 0], [0, 0, -1], [0, -1, 0], [1.946, 1.0727, -.05]);
  P.psu = fit(psu, 100, [0, 0, -1], [0, -1, 0], [-1, 0, 0], [0, .086, .0722]);
  P.paste = new THREE.Mesh(new THREE.SphereGeometry(.42, 24, 12), new THREE.MeshStandardMaterial({ color: '#b9bcc0', roughness: .35, metalness: .2 })); P.paste.scale.y = .45;
  // the cooler mount: two black bars across the socket on four spacers (the cooler screws into them)
  P.mount = new THREE.Group();
  for (const dv of [-3.9, 3.9]) { const b = new THREE.Mesh(new RoundedBoxGeometry(9.6, .9, .3, 2, .1), toonC('#2b2e35')); b.position.set(0, dv, .9); P.mount.add(b);
    for (const du of [-3.9, 3.9]) { const sp = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .9, 12), metal); sp.rotation.x = Math.PI / 2; sp.position.set(du, dv, .45); P.mount.add(sp); } }
  // fans spin about their own hub axis: the thinnest side of each blade set (owner, 2026-12-25: the old fans wobbled in and out)
  gpu.traverse(m => { if (m.isMesh && /^Fan/.test(m.name)) W.fans.push(pivotOf(m)); });
  P.ram.forEach(r => r.traverse(m => { if (m.isMesh && m.material.name === 'Material.005') { m.material = m.material.clone(); W.rgb.push(m.material); } }));
  for (const k of ['ssd', 'psu']) mergeStatic(P[k], () => false);
  // the rocker switch (owner, 2026-12-31: "how it is getting solved, i genuinely dont understand"): it is found in the merged power
  // supply (looking in the model before it was merged found nothing, so the switch never moved and its click box sat at the
  // supply's middle, under the grille); its I and O sit one above the other, so it rocks about the across axis
  P.psu.traverse(m => { if (m.isMesh && /rocker_paddle/.test(m.material.name)) ROCKER = m; }); if (ROCKER) ROCKER = pivotOf(ROCKER, 'z');
  for (const [k, o] of Object.entries(P)) for (const x of [].concat(o)) { if (x.userData.pid == null) x.userData.pid = k; x.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } }); }

  // the real look: the PCB solder-mask green as in the owner's video (2026-12-29), metals brushed
  toon(cs); toon(mb, { '^BaseBoardM$': '#1f6a3d', 'BoardPlate|BoardChipset|BoardM2Cover|I_O_Cover': '#3a4458', '^CapacitorsM$': '#b8bec8', 'BasePLasticM|Cubes1M|^ChipM$|Capacitor1M|Audio1m|USB2M|VideoPort': '#30343f', '^RGBM$': '#eef0f4', 'lambert1': '#9aa3ad', 'Pins2M': '#d8b35c' });
  pcbLook(mb); chipPrint(mbG, s);
  { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); let sd = 5; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    g.fillStyle = '#808080'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rn() < .5 ? '255,255,255' : '0,0,0'},${.04 + rn() * .08})`; g.fillRect(0, rn() * 512, 512, 1 + rn() * 1.5); }   // brushing
    for (let y = 0; y < 512; y += 32) { g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, y, 512, 7); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, y + 7, 512, 2); }   // milled grooves, as on real heatsinks
    const bump = new THREE.CanvasTexture(c); bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
    const rough = bump.clone(); rough.needsUpdate = true;
    mb.updateMatrixWorld(true); const inv = mb.matrixWorld.clone().invert(), q = V();
    mb.traverse(m => { if (!m.isMesh || !/BoardPlate|BoardChipset|BoardM2Cover|I_O_Cover/.test(m.material.name)) return;
      const M = new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld), pa = m.geometry.attributes.position, uv = new Float32Array(pa.count * 2);
      for (let i = 0; i < pa.count; i++) { q.fromBufferAttribute(pa, i).applyMatrix4(M); uv[2 * i] = q.x * .45 + q.z * .3; uv[2 * i + 1] = q.y * .45 + q.z * .3; }
      m.geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      m.material = new THREE.MeshStandardMaterial({ name: m.material.name, color: '#6c7487', metalness: .85, roughness: .38, bumpMap: bump, bumpScale: 1.2, roughnessMap: rough, envMapIntensity: 1.25 }); }); }   // brushed gunmetal aluminium   // dark anodised aluminium with a blue tint (bright blue looked like plastic on these blocky covers)
  for (const k of ['cpu', 'ssd', 'psu']) toon(P[k]); P.ram.forEach(r => toon(r));
  // the graphics card in plain dark grey (the owner did not recognise the washed-out silver; no maker's lettering)
  toon(P.gpu); P.gpu.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.map = null; m.material.color.set(/^Fan/.test(m.name) ? '#2a2d33' : '#41454d'); if (!/^Fan/.test(m.name)) Object.assign(m.material, { metalness: .72, roughness: .36 }); } });   // gunmetal aluminium shroud
  toon(so); [PWR, ...COVERS].forEach(o => toon(o)); toon(P.paste); toon(triM);
  cs.traverse(m => { if (m.isMesh && !CASEGLASS.includes(m)) CASEMESH.push(m); });
  W.rgb.length = 0; P.ram.forEach(r => r.traverse(m => { if (m.isMesh && m.material.name === 'Material.005') W.rgb.push(m.material); }));

  // ---------- zones (where a part can go; a click zone is a thing to press) ----------
  const ramZ = (id, u) => zone(id, { parent: BOARD, pos: bl(u, 87, 16), size: [.75, 13.8, 3.2], accepts: ['ram'], at: bl(u, 87, 6.2) });
  zone('socket', { parent: BOARD, pos: bl(134, 87, 6), size: [4.4, 4.4, 1.2], accepts: ['cpu'], need: () => ST.lever, at: bl(134, 87, 3.8) });
  zone('cpu', { parent: BOARD, pos: bl(134, 87, 11), size: [5.2, 5.2, 1.6], accepts: ['mount', 'paste', 'cool'], need: () => has('cpu') && !ST.lever, at: bl(134, 87, 8.3) });
  ramZ('A1', 187); ramZ('A2', 196); ramZ('B1', 205); ramZ('B2', 214);
  zone('m2', { parent: BOARD, pos: bl(117, 159.5, 9), size: [8.4, 2.6, 1], accepts: ['ssd'], need: () => ST.m2out, at: bl(157, 159.5, 7) });
  zone('pcie1', { parent: BOARD, pos: bl(95.5, 178.5, 10), size: [8.8, 1.3, 1.4], accepts: ['gpu'], need: () => inCase(), at: bl(12, 178.5, 8) });
  zone('pcie2', { parent: BOARD, pos: bl(95.5, 237.5, 10), size: [8.8, 1.3, 1.4], accepts: ['gpu'], need: () => inCase(), at: bl(12, 237.5, 8) });
  // where each plug goes: the socket as the board model has it (board cm: x0, y0, x1, y1, the height of its top), read from
  // the model's own meshes (owner, 2026-12-31: "fix all cables and they should fit to what they are connecting"; the plugs
  // used to end beside their sockets); the video card's 12V-2x6 socket is drawn on its top edge (the model has none)
  for (const [k, sk] of Object.entries(SOCK)) { if (k === 'cg') continue; const s = sk; const pos = V((s[0] + s[2]) / 2, (s[1] + s[3]) / 2, s[4] / 2 + .3); SOCKPOS[k] = pos; }
  zone('atx24', { parent: BOARD, pos: SOCKPOS.c24, size: SOCKSZ('c24'), accepts: ['c24'], need: () => has('psu') && inCase(), at: SOCKPOS.c24 });
  zone('eps', { parent: BOARD, pos: SOCKPOS.c8, size: SOCKSZ('c8'), accepts: ['c8'], need: () => has('psu') && inCase(), at: SOCKPOS.c8 });
  zone('fanhdr', { parent: BOARD, pos: bl(177, 19.5, 6), size: [1.4, .9, 1], accepts: ['cfan'], need: () => has('cool'), at: bl(177, 19.5, 6) });
  zone('fpanel', { parent: BOARD, pos: SOCKPOS.cfp, size: SOCKSZ('cfp'), accepts: ['cfp'], need: () => inCase(), at: SOCKPOS.cfp });
  zone('usb3', { parent: BOARD, pos: SOCKPOS.cusb, size: SOCKSZ('cusb'), accepts: ['cusb'], need: () => inCase(), at: SOCKPOS.cusb });
  zone('usbc', { parent: BOARD, pos: SOCKPOS.cusbc, size: SOCKSZ('cusbc'), accepts: ['cusbc'], need: () => inCase(), at: SOCKPOS.cusbc });
  zone('hdaudio', { parent: BOARD, pos: SOCKPOS.caud, size: SOCKSZ('caud'), accepts: ['caud'], need: () => inCase(), at: SOCKPOS.caud });
  zone('sysfan', { parent: BOARD, pos: SOCKPOS.csys, size: SOCKSZ('csys'), accepts: ['csys'], need: () => inCase(), at: SOCKPOS.csys });
  zone('tray', { parent: CASE, pos: V(-7.5, 25.8, -9.6), size: [24, 29.5, .6], accepts: ['stand'], need: () => !inCase() && !has('glass') });
  zone('case', { parent: CASE, pos: V(-7.5, 25.8, -7.8), size: [24.5, 30, 1.4], accepts: ['mb'], need: () => !has('glass') });
  zone('bay', { parent: CASE, pos: V(-13.4, 6.3, PZ), size: [14.4, 8.8, 15.2], accepts: ['psu'], need: () => !has('glass'), at: V(-20.5, 2.0, PZ) });
  zone('side', { parent: CASE, pos: V(-.15, 22.6, 9.9), size: [41.5, 42.5, .5], accepts: ['glass'], need: () => !has('glass'), flat: true });   // flat: lit by its outline only, a fill would look like glass
  { const g = new THREE.Mesh(new RoundedBoxGeometry(1.9, .72, .6, 2, .08), toonC('#15171c')); g.position.set(15, 0, 13.55); P.gpu.add(g); }   // the 12V-2x6 socket
  zone('gpupwr', { parent: P.gpu, pos: V(15, 0, 14.1), size: [2.5, 1.3, 1.4], accepts: ['cg'], need: () => has('gpu') && has('psu') && inCase() });
  zone('inlet', { parent: P.psu, pos: V(0, 0, 0), size: [2.6, 2.4, 1.4], accepts: ['ac'], need: () => has('psu') });
  zone('lever', { parent: BOARD, pos: bl(164, 90, 6), size: [1.4, 7, 1.4], click: true, need: () => !has('mount') });
  zone('m2screw', { parent: BOARD, pos: bl(161, 159.5, 6.5), size: [1.2, 1.2, 1.2], click: true });
  zone('panel', { parent: CASE, pos: V(-.15, 22.6, 10.6), size: [41.5, 42.5, .8], click: true, need: () => has('glass') });
  zone('psuscrew', { parent: CASE, pos: V(-21.6, 6.3, PZ), size: [.8, 8.8, 15.2], click: true, need: () => has('psu') });
  zone('mbscrew', { parent: BOARD, pos: bl(140, 160, 7), size: [3, 3, 1.4], click: true, need: () => inCase() });
  zone('gpuscrew', { parent: CASE, pos: V(-21.1, 23.6 + DY, -3.6), size: [.9, 2.6, 2], click: true, need: () => has('gpu') });
  zone('tidy', { parent: CASE, pos: V(9.5, 18, -6), size: [3.2, 12, 4], click: true, need: () => inCase() });
  zone('cover0', { parent: CASE, pos: COVERS[0].position.clone(), size: [.8, 1.8, 10.6], click: true, need: () => !ST.covers[0] && !has('glass') });
  zone('cover1', { parent: CASE, pos: COVERS[1].position.clone(), size: [.8, 1.8, 10.6], click: true, need: () => !ST.covers[1] && !has('glass') });
  zone('psusw', { parent: P.psu, pos: V(0, 0, 0), size: [1.4, 2, 1.4], click: true, need: () => has('psu') });
  zone('power', { parent: CASE, pos: PWR.position.clone(), size: [2.2, 1, 2.2], click: true });
  // the inlet and the rocker sit at the PSU's rear (in the PSU's fitted frame: model z max is the rear)
  P.psu.updateMatrixWorld(true); const pr = new THREE.Box3().setFromObject(ROCKER || psu);
  W.zones.psusw.box.position.copy(P.psu.worldToLocal(pr.getCenter(V())));
  // the mains inlet (IEC C14) is the nylon frame beside the rocker: its centre is read from the model's own vertices on the rear
  // face (owner, 2026-12-28: "how is the PC working if the power cable is not connected here?" - the plug used to end beside it)
  // (the PSU's meshes are merged into P.psu, whose frame has the rear face at x = 0.35 and the outside towards -x)
  { const ib = new THREE.Box3(), v = V(); P.psu.traverse(m => { if (!m.isMesh || !/connector_nylon/.test(m.material.name)) return; const a = m.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld); const l = P.psu.worldToLocal(v.clone()); if (l.x < 1.3) ib.expandByPoint(l); } });
    const c = ib.isEmpty() ? W.zones.psusw.box.position.clone().add(V(0, 0, -2.6)) : ib.getCenter(V());
    W.zones.inlet.box.position.set(.3, c.y, c.z); }   // on the socket's face
  // screw marks (a ring that turns green once the screws are in) and the cable tie
  for (const [k, par, pos, r] of [['psuscrew', CASE, V(-21.5, 6.3, PZ), 1.4], ['mbscrew', BOARD, bl(140, 160, 6.2), .7], ['gpuscrew', CASE, V(-21.3, 23.7 + DY, -3.6), .55]]) {
    const g = new THREE.Group(); g.position.copy(pos); par.add(g);
    const pts = k === 'mbscrew' ? [[20, 14], [140, 14], [232, 14], [20, 160], [140, 160], [232, 160], [20, 288], [140, 288], [232, 288]].map(([u, v]) => bl(u, v, 6.2).sub(pos)) : k === 'psuscrew' ? [V(0, 3.4, 6.4), V(0, -3.4, 6.4), V(0, 3.4, -6.4), V(0, -3.4, -6.4)] : [V(0, 0, 0)];
    for (const p of pts) { const h = new THREE.Mesh(new THREE.CylinderGeometry(r * .2, r * .2, .16, 16), metal.clone()); h.position.copy(p); if (k !== 'mbscrew') h.rotation.z = Math.PI / 2; else h.rotation.x = Math.PI / 2; g.add(h); }
    g.visible = false; W.marks[k] = g; }
  { const t = new THREE.Group(); for (const y of [13, 17, 21]) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.1, .12, 6, 20), toonC('#1f2329')); r.position.set(9.5, y, -11.2); r.rotation.y = Math.PI / 2; t.add(r); }
    t.visible = false; CASE.add(t); W.marks.tidy = t; }

  // ---------- features: every place explains itself on hover (owner, 2026-12-25: "everything needs to be explained") ----------
  feat('socket', BOARD, bl(134, 87, 6), [4.6, 4.6, 1.2]); feat('lever', BOARD, bl(164, 90, 6), [1.2, 6.6, 1.2]);
  feat('dimm', BOARD, bl(200.5, 87, 7.5), [3.6, 13.8, 1.4]); feat('pcie1', BOARD, bl(95.5, 178.5, 8), [8.8, 1.2, 1.4]); feat('pcie2', BOARD, bl(95.5, 237.5, 8), [8.8, 1.2, 1.4]);
  feat('m2', BOARD, bl(117, 159.5, 6.5), [8.4, 2.4, .9]); feat('atx24', BOARD, bl(237.5, 102, 8), [1.3, 5.3, 1.6]); feat('eps', BOARD, bl(65.5, 10, 8), [2, 1.1, 1.4]);
  feat('fanhdr', BOARD, bl(177, 19.5, 6), [1.4, .9, 1]); feat('sysfan', BOARD, bl(160, 293, 6), [1.4, 1.2, 1]); feat('fpanel', BOARD, bl(205, 292, 6), [2.6, 1.2, 1]);
  feat('usb3', BOARD, bl(238, 182, 6), [1.2, 2.6, 1]); feat('usbc', BOARD, bl(238, 150, 6), [1.2, 1.6, 1]); feat('hdaudio', BOARD, bl(45, 293, 6), [2, 1.2, 1]);
  feat('usb2', BOARD, bl(128, 293, 6), [2, 1.2, 1]); feat('sata', BOARD, bl(238, 228, 6), [1.4, 4.6, 1.4]);
  feat('vrm', BOARD, bl(30, 70, 14), [4.2, 9, 2.6]); feat('vrm', BOARD, bl(80, 18, 14), [6, 3, 2.6]); feat('chipset', BOARD, bl(196, 214, 8), [6.4, 6, 1.2]); feat('cmos', BOARD, bl(160, 201, 6.5), [2.1, 2.1, .8]);
  // the rear ports, one box each, measured on the board model (owner, 2026-12-25: every port explained on its own)
  feat('io_wifi', BOARD, bl(4, 24.5, 19), [1.6, .8, 2.9]); feat('io_usbc', BOARD, bl(4, 36.6, 5.4), [1.6, 1.1, .55]); feat('io_usbred', BOARD, bl(4, 36, 13.8), [1.6, 1.1, .65]);
  feat('io_hdmi', BOARD, bl(4, 59.6, 7.4), [1.6, 1.95, .75]); feat('io_dp', BOARD, bl(4, 81, 7.4), [1.6, 1.95, .75]); feat('io_dvi', BOARD, bl(4, 69, 22), [1.6, 3.7, 1.15]);
  feat('io_usb2', BOARD, bl(4, 96, 10.2), [1.6, 1.1, 1.3]); feat('io_usb3', BOARD, bl(4, 114.4, 10.2), [1.6, 1.1, 1.3]); feat('io_lan', BOARD, bl(4, 115, 24), [1.6, 1.05, .95]);
  [['io_opt', 132.7, 8], ['io_black', 132.7, 18], ['io_orange', 132.7, 28], ['io_pink', 143.7, 8], ['io_green', 143.7, 18], ['io_blue', 143.7, 28]].forEach(([k, v, h]) => feat(k, BOARD, bl(4, v, h), [1.6, .95, .95]));
  feat('f_pwr', CASE, PWR.position.clone(), [2.2, .8, 2.2]); feat('f_reset', CASE, V(18.5, 45, 6), [1.2, .7, 1.2]); feat('f_usbc', CASE, V(18.5, 45, 1.1), [1, .7, 1.3]);
  feat('f_usba', CASE, V(18.5, 45, -1.8), [1.1, .7, 3.4]); feat('f_audio', CASE, V(18.5, 45, -5.3), [1.2, .7, 2.6]);
  feat('f_fans', CASE, V(21.6, 23, 0), [1, 36, 21]); feat('f_slots', CASE, V(-21.2, 15.8, -3.6), [.8, 15.6, 11.4]);
  feat('gpu_out', P.gpu, V(-1.3, 0, 6.4), [1.2, 3, 11]); feat('psu_in', P.psu, W.zones.inlet.box.position.clone().add(V(0, 0, -1.8)), [3.2, 3.2, 7.4]);
}
// a fan's blades turn about their thinnest bounding-box axis, through their centre
function pivotOf(m, ax) { m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox, c = bb.getCenter(V()), sz = bb.getSize(V()); m.geometry.translate(-c.x, -c.y, -c.z);
  if (!ax) ax = sz.x <= sz.y && sz.x <= sz.z ? 'x' : sz.y <= sz.z ? 'y' : 'z';
  const p = new THREE.Group(); p.position.copy(c); m.parent.add(p); p.add(m); p.userData.ax = ax; return p; }

// ---------- the build state ----------
let ST;
function fresh() { return { at: { glass: 'side' }, order: [], ram: [], lever: false, leverAtCpu: null, covers: [false, false], coversAtGpu: null, psusw: false, power: false, booted: false,
  standAtMb: null, pasteAtCool: null, mountAtCool: null, m2out: false, m2fixed: false, psuscrew: false, mbscrew: false, gpuscrew: false, tidy: false }; }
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
  if (p === 'mount') { ST.mountAtCool = !has('cool'); BOARD.add(P.mount); P.mount.position.copy(bl(134, 87, 5.4)); drop(P.mount, bl(134, 87, 5.4), V(0, 0, 5), quick); }
  if (p === 'paste') { ST.pasteAtCool = !has('cool'); BOARD.add(P.paste); P.paste.position.copy(bl(134, 87, 6.6)); grow(P.paste, quick, .45); }
  if (p === 'cool') { ST.pasteAtCool = ST.pasteAtCool ?? false; ST.mountAtCool = ST.mountAtCool ?? false; BOARD.add(P.cool); coolerOn(quick); coolerClear(); }
  if (p === 'ssd') { BOARD.add(P.ssd); const g = P.ssd; g.position.copy(Z.at); g.rotation.set(0, quick ? 0 : -.52, 0);
    if (!quick) { g.position.add(V(0, 0, 1.2)); tween(700, t => { g.rotation.y = -.52 * (1 - ease(t)); g.position.z = Z.at.z + 1.2 * (1 - ease(t)); }); } }
  if (p === 'gpu') { ST.coversAtGpu = ST.covers.slice(); BOARD.add(P.gpu); gpuBracket(Z.at); drop(P.gpu, Z.at, V(0, 0, 16), quick); }
  if (p === 'stand') { ST.standAtMb = false; const s = P.stand; s.visible = true; grow(s, quick, 1); }
  if (p === 'mb') { ST.standAtMb = has('stand'); moveBoard(INCASE, quick); }
  if (p === 'psu') { CASE.add(P.psu); P.psu.position.copy(Z.at); if (!quick) { const y = Z.at.y; P.psu.position.z += 26; tween(900, t => { P.psu.position.z = Z.at.z + 26 * (1 - ease(t)); P.psu.position.y = y + 4 * Math.sin(Math.PI * t); }); } }
  if (p === 'glass') setGlass(true, quick);
  if (['c24', 'c8', 'cg', 'cfp', 'cfan', 'ac', 'cusb', 'cusbc', 'caud', 'csys'].includes(p)) cable(p, quick);
  // a part that comes after the cables (the video card) makes them go round it: they are drawn again once it sits in place
  if (['gpu', 'cool', 'ram'].includes(p) && Object.keys(CAB).some(k => k !== 'cfan' && k !== 'ac')) { if (quick) recable(); else setTimeout(recable, 1000); }
  logPlace(p, z);
  need();
}
function setGlass(on, quick) {
  if (on) ST.at.glass = 'side'; else delete ST.at.glass;
  if (W.parts.glass) W.parts.glass.visible = !on;   // off the case, it lies on the desk
  const z0 = on ? 14 : 0, z1 = on ? 0 : 14;
  if (on) CASEGLASS.forEach(m => m.visible = true);
  if (quick) { CASEGLASS.forEach(m => { m.position.z = z1 / 100; m.visible = on; }); }
  else tween(800, t => CASEGLASS.forEach(m => { m.position.z = (z0 + (z1 - z0) * ease(t)) / 100; }), () => CASEGLASS.forEach(m => m.visible = on));
  if (!on) log('[..] ' + U('panel') + ': ' + tx({ uz: 'olindi', ru: 'снята', en: 'off' }), 'mu');
}
// the cooler's front fan ran through the memory sticks (owner, 2026-12-25): as builders do with tall memory, that fan (blades and
// its half of the frame) is slid up its clips by 4.9 cm, so its lower edge clears the sticks (4.5 cm tall) with room to spare
let COOLFIX = false;
function coolerClear() {
  if (COOLFIX || W.parts.cool.userData.drawn) return;   // the drawn cooler has its front fan above the memory already COOLFIX = true; BOARD.updateMatrixWorld(true);
  const toB = o => new THREE.Matrix4().copy(BOARD.matrixWorld).invert().multiply(o.matrixWorld), UP = 4.9, DIMM = 20.05;
  const off = o => { const m = toB(o).invert(); return V(0, 0, UP).applyMatrix4(m).sub(V(0, 0, 0).applyMatrix4(m)); };
  const piv = []; W.parts.cool.traverse(o => { if (o.userData.ax && o.children.some(c => c.isMesh && /fan/.test(c.name))) piv.push(o); });
  if (piv.length < 2) return;
  const bx = o => V().setFromMatrixPosition(toB(o)).x; piv.sort((a, b) => Math.abs(bx(a) - DIMM) - Math.abs(bx(b) - DIMM));
  const front = piv[0], mid = (bx(piv[0]) + bx(piv[1])) / 2, side = Math.sign(bx(front) - mid);
  front.position.add(off(front.parent));
  W.parts.cool.traverse(m => { if (!m.isMesh || !/fan/.test(m.name) || !/base/.test(m.name)) return;
    const g = m.geometry, pos = g.attributes.position, M = toB(m), d = off(m), v = V();
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(M); if (Math.sign(v.x - mid) === side) pos.setXYZ(i, pos.getX(i) + d.x, pos.getY(i) + d.y, pos.getZ(i) + d.z); }
    pos.needsUpdate = true; g.computeBoundingBox(); g.computeBoundingSphere(); });
}
// the video card's metal bracket: the model has none, so its end showed as an empty hole in the back (owner, 2026-12-26). It fills
// the two slots whose covers came off and carries the card's outputs: on the RTX 5090 Founders Edition 3 DisplayPort and 1 HDMI
function gpuBracket(at) {
  if (W.gbr) return; const P = W.parts, keep = P.gpu.position.clone(), bk = [BOARD.position.clone(), BOARD.quaternion.clone(), BOARD.scale.clone()];
  P.gpu.position.copy(at); BOARD.position.copy(INCASE.pos); BOARD.quaternion.copy(INCASE.q); BOARD.scale.setScalar(INCASE.s); SC.updateMatrixWorld(true);   // as it sits in the case
  const ys = COVERS.map(c => c.getWorldPosition(V()).y), z0 = COVERS[0].getWorldPosition(V()).z, x0 = (SLOTC ? new THREE.Box3().setFromObject(SLOTC).min.x : COVERS[0].getWorldPosition(V()).x) - .06;
  const g = new THREE.Group(), steel = new THREE.MeshStandardMaterial({ color: '#b9bec4', metalness: .7, roughness: .35 }), hole = new THREE.MeshStandardMaterial({ color: '#15171b', roughness: .8 });
  const box = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); g.add(o); return o; };
  const top = Math.max(...ys) + .9, bot = Math.min(...ys) - .9, yr = ys[0];
  box(.1, top - bot, 10.6, steel, x0, (top + bot) / 2, z0);
  [[-3.4, 1.62, .52], [-1.4, 1.62, .52], [.6, 1.62, .52], [2.7, 1.42, .46]].forEach(([dz, w, h]) => box(.06, h, w, hole, x0 - .07, yr, z0 + dz));   // DP, DP, DP, HDMI
  for (let i = 0; i < 9; i++) box(.06, .16, 8.6, hole, x0 - .07, Math.min(...ys) - .6 + i * .23, z0);                                       // the vent slots in the lower slot
  P.gpu.updateMatrixWorld(true); g.applyMatrix4(P.gpu.matrixWorld.clone().invert()); P.gpu.add(g); g.userData.pid = 'gpu'; g.traverse(m => { m.castShadow = true; });
  P.gpu.position.copy(keep); BOARD.position.copy(bk[0]); BOARD.quaternion.copy(bk[1]); BOARD.scale.copy(bk[2]); SC.updateMatrixWorld(true); W.gbr = g;
}
function drop(o, at, from, quick) { o.position.copy(at); if (quick) return; o.position.add(from); const f = from.clone(); tween(650, t => { o.position.copy(at).addScaledVector(f, 1 - ease(t)); }); }
function grow(o, quick, sy) { if (quick) { o.scale.set(1, sy, 1); return; } tween(500, t => { const k = ease(t); o.scale.set(k, k * sy, k); }); }
function moveBoard(to, quick) {
  if (quick) { BOARD.position.copy(to.pos); BOARD.quaternion.copy(to.q); BOARD.scale.setScalar(to.s); return; }
  const p0 = BOARD.position.clone(), q0 = BOARD.quaternion.clone(), s0 = BOARD.scale.x;
  tween(1800, t => { const k = ease(t); BOARD.scale.setScalar(s0 + (to.s - s0) * k); BOARD.position.lerpVectors(p0, to.pos, k); BOARD.position.y += 22 * Math.sin(Math.PI * k); BOARD.quaternion.slerpQuaternions(q0, to.q, k); });
}
function setLever(open, quick) {
  ST.lever = open; const g = LEVER.g, a0 = g.rotation.x, a1 = open ? 1.9 : 0;
  if (quick) g.rotation.x = a1; else tween(600, t => g.rotation.x = a0 + (a1 - a0) * ease(t));
  log((open ? '[..] ' : '[OK] ') + ZN('socket') + ': ' + (open ? tx({ uz: "richag ko'tarildi", ru: 'рычаг поднят', en: 'lever up' }) : tx({ uz: 'richag yopildi', ru: 'рычаг закрыт', en: 'lever down' })), open ? 'mu' : 'ok');
}
function coverOff(k, quick) {
  ST.covers[k] = true; const c = COVERS[k]; if (SLOTC) SLOTC.visible = false;
  if (quick) { c.visible = false; return; } const p0 = c.position.clone();
  tween(700, t => { c.position.set(p0.x - 14 * t, p0.y + 6 * Math.sin(Math.PI * t), p0.z + 10 * t); c.rotation.y = 2 * t; }, () => c.visible = false);
  log('[..] ' + U('cover') + ' ' + (k + 1), 'mu');
}
function setSwitch(on) { ST.psusw = on; if (ROCKER) ROCKER.rotation.z = on ? -.2 : .2; log((on ? '[OK] ' : '[..] ') + U('psusw') + ': ' + (on ? 'I' : 'O'), on ? 'ok' : 'mu'); need(); }
function m2Screw(quick) {
  const s = W.marks.m2, out = !ST.m2out; ST.m2out = out; if (!out) ST.m2fixed = has('ssd');
  const z0 = s.position.z, z1 = out ? bl(0, 0, 14).z : bl(0, 0, has('ssd') ? 7.6 : 5.6).z, x0 = s.position.x, x1 = bl(out ? 168 : 161, 0, 0).x;
  if (quick) { s.position.z = z1; s.position.x = x1; } else tween(700, t => { const k = ease(t); s.position.z = z0 + (z1 - z0) * k; s.position.x = x0 + (x1 - x0) * k; s.rotation.z = (out ? 1 : -1) * 8 * k; });
  log((out ? '[..] ' : '[OK] ') + ZN('m2screw') + (out ? ': ' + tx({ uz: 'chiqarildi', ru: 'выкручен', en: 'out' }) : ': ' + tx({ uz: 'burab qo\'yildi', ru: 'закручен', en: 'in' })), out ? 'mu' : 'ok');
}
function screws(k, quick) {
  ST[k] = true; const g = W.marks[k]; g.visible = true;
  g.children.forEach((h, i) => { h.material.color.set('#8fd19e'); if (!quick) { const p = h.position.clone(); h.scale.setScalar(.01); tween(300 + 90 * i, t => h.scale.setScalar(Math.max(.01, ease(t)))); } });
  log('[OK] ' + ZN(k), 'ok');
}
function tidyUp(quick) {
  ST.tidy = true; W.marks.tidy.visible = true;
  for (const k of Object.keys(CAB)) if (CAB[k].tidy) { const g = CAB[k][0].geometry; CAB[k][0].geometry = CAB[k].tidy; g.dispose(); }
  log('[OK] ' + tx({ uz: 'Kabellar devor orqasida bog\'landi', ru: 'Кабели стянуты за стенкой', en: 'Cables tied behind the wall' }), 'ok'); need();
}

// cables: tubes along a path from the power supply (or the case front, the cooler fan, the wall) to the socket; most run behind the
// board wall (z = -11.4) and come forward through a grommet next to their socket, as in a real build
const CAB = {};
// the sockets, by cable (board cm: x0, y0, x1, y1, top; 'cg' is in the video card's frame)
const SOCK = { c24: [23.28, -12.75, 24.18, -7.68, 1.86], c8: [5.72, -1.4, 7.43, -.57, 1.79], cusbc: [23.31, -14.44, 23.89, -13.17, 1.5],
  cusb: [23.42, -21.27, 24.36, -18.98, .87], caud: [6.82, -29.52, 8.78, -28.73, .93], cfp: [19.2, -29.43, 20.68, -28.64, 1.03],
  csys: [15.15, -29.28, 17.34, -28.64, .69], cfan: [17.25, -2.18, 18.16, -1.67, 1.02], cg: [14.05, -.36, 15.95, .36, 13.85] };
const SOCKPOS = {}, SOCKSZ = k => { const s = SOCK[k]; return [s[2] - s[0] + .5, s[3] - s[1] + .5, s[4] + .8]; };
// the plug on socket k: its frame, centre, size, and the point where the cable leaves its back (with the way out)
function plugOf(k, local) { const s = SOCK[k], F = k === 'cg' ? W.parts.gpu : BOARD, big = ['c24', 'c8', 'cg'].includes(k), ph = big ? 1.15 : .75;
  const w = s[2] - s[0] + .14, h = s[3] - s[1] + .14, cx = (s[0] + s[2]) / 2, cy = (s[1] + s[3]) / 2, z0 = s[4] - .3;
  const L = v => local ? v : F.localToWorld(v); F.updateMatrixWorld(true);
  return { F, w, h, ph, c: L(V(cx, cy, z0 + ph / 2)), e: L(V(cx, cy, z0 + ph)), out: L(V(cx, cy, z0 + ph + 1.5)) }; }

function recable() { for (const k of Object.keys(CAB)) { if (k === 'cfan' || k === 'ac') continue; CAB[k].slice(0, 2).forEach(m => { m.parent && m.parent.remove(m); m.geometry.dispose(); }); if (CAB[k].tidy) CAB[k].tidy.dispose(); delete CAB[k]; cable(k, true); } need(); }
function cable(p, quick) {
  const P = W.parts; SC.updateMatrixWorld(true); const cw = v => CASE.localToWorld(v.clone());
  const psuS = (dz) => P.psu.localToWorld(V(14.4, 5, dz));
  let pts, r = .42, parent = SC, col = '#2d3140', loose = null;
  const end = id => zw(id), back = -11.4;
  const fioS = k => [cw(V(18.0, 43.8, FIOPLUG[k])), cw(V(17.7, 42.7, FIOPLUG[k]))];   // out of its plug under the front I/O board, then down
  if (p === 'c24') { const e = end('atx24'); pts = [psuS(-2), cw(V(4, 9, -6)), cw(V(8.4, 12, back)), cw(V(8.4, 26, back)), cw(V(7.2, 30, -9.4)), V(e.x + 2.2, e.y, e.z), e]; r = .5; loose = [psuS(-2), cw(V(6, 12, 2)), cw(V(9, 26, 1)), V(e.x + 3, e.y, e.z + 2), e]; }
  if (p === 'c8') { const e = end('eps'); pts = [psuS(-5), cw(V(2, 9, back)), cw(V(-2, 38, back)), cw(V(-13.6, 44, back)), cw(V(-14.2, 44.2, -9.6)), V(e.x, e.y + 1.6, e.z), e]; loose = [psuS(-5), cw(V(4, 14, 3)), cw(V(-4, 38, 2)), V(e.x, e.y + 2.6, e.z + 1.6), e]; }
  if (p === 'cg') { const e = end('gpupwr'); pts = [psuS(3), cw(V(6, 9, back)), cw(V(7.6, 16, back)), cw(V(7.6, 17, -7)), V(e.x + 1.6, e.y + 1.6, e.z), e]; r = .5; loose = [psuS(3), cw(V(6, 12, 4)), V(e.x + 2, e.y + 2, e.z + 1.4), e]; }
  if (p === 'cfp') { const e = end('fpanel'); pts = [...fioS('cfp'), cw(V(16, 40, back)), cw(V(16, 9.6, back)), cw(V(e.x - CX, 9.6, back)), cw(V(e.x - CX, 9.6, -8.6)), V(e.x, e.y - 1.2, e.z), e]; r = .22; col = '#6d4cc2'; }
  if (p === 'caud') { const e = end('hdaudio'); pts = [...fioS('caud'), cw(V(16, 40, back)), cw(V(15, 9.4, back)), cw(V(e.x - CX, 9.4, back)), cw(V(e.x - CX, 9.4, -8.6)), V(e.x, e.y - 1.2, e.z), e]; r = .24; col = '#2f3a2f'; }
  if (p === 'csys') { const e = end('sysfan'); pts = [cw(V(20.4, 30, -6)), cw(V(19, 24, back)), cw(V(15, 9.2, back)), cw(V(e.x - CX, 9.2, back)), cw(V(e.x - CX, 9.2, -8.6)), V(e.x, e.y - 1.2, e.z), e]; r = .2; col = '#1d1f24'; }
  if (p === 'cusb') { const e = end('usb3'); pts = [...fioS('cusb'), cw(V(16, 40, back)), cw(V(7.2, e.y - CASE.position.y, back)), cw(V(6.6, e.y - CASE.position.y, -9.4)), V(e.x + 1.6, e.y, e.z), e]; r = .38; col = '#2e5fb8'; }
  if (p === 'cusbc') { const e = end('usbc'); pts = [...fioS('cusbc'), cw(V(16, 40, back)), cw(V(7.2, e.y - CASE.position.y, back)), cw(V(6.6, e.y - CASE.position.y, -9.4)), V(e.x + 1.6, e.y, e.z), e]; r = .26; col = '#3b3f8f'; }
  let plug = null;
  if (p === 'ac') {   // the C13 plug sits in the inlet; the cord leaves its back straight out, then bends down to the floor and away
    const s = zw('inlet'), n = rearOf(P.psu, s), q = k => s.clone().addScaledVector(n, k);
    plug = [s, n]; const f = q(9), S = V(f.x - 40, 0, f.z + 12);   // S: the strip's first socket, on the floor (owner, 2026-12-28: "plug it to a socket too")
    pts = [q(2.5), q(4.2), V(f.x, Math.max(.4, s.y * .45), f.z), V(f.x - 6, .4, f.z + 4), V(f.x - 26, .4, f.z + 11), V(S.x + 5.5, .9, S.z), V(S.x + 3.4, 2.7, S.z), V(S.x + 2.05, 2.75, S.z)]; r = .45; col = '#24272c'; plug.push(S); }
  if (p === 'cfan') { parent = BOARD; pts = [bl(150, 60, 70), bl(165, 35, 40), bl(177, 22, 12), bl(177, 19.5, 6)]; r = .14; col = '#2b2f36'; }
  if (!inCase() && parent === SC && p !== 'ac') return;
  // the cable ends straight out of the back of its plug, and the plug sits on its socket
  const pk = SOCK[p] ? plugOf(p, parent !== SC) : null;
  if (pk) for (const a of [pts, loose]) if (a) { a[a.length - 1] = pk.e; a[a.length - 2] = pk.out; }
  // the curve may swing out between its points; a cable in the case never goes through the solid side panel (z = -12.5)
  const tube = pts => { const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    // nor through the cooler, the memory or the video card (owner, 2026-12-26: "it is going through the fan"): where the path
    // crosses one of them it is lifted in front of it, softly at the edges, and only away from its two ends (the plugs stay put)
    const obst = parent === SC && p !== 'ac' ? ['cool', 'gpu', 'ram'].flatMap(k => [].concat(P[k] || [])).filter(o => shown(o)).map(o => { const b = new THREE.Box3().setFromObject(o); b.z0 = b.min.z; return b.expandByScalar(r + .35); }) : [];
    if (parent === SC && p !== 'ac') { const g = c.getPoint.bind(c); c.getPoint = (t, o) => { const v = g(t, o); v.z = Math.max(v.z, -12.15 + r);
      const w = Math.min(1, t / .05, (1 - t) / .035);
      for (const b of obst) { if (v.z > b.max.z || v.z < b.z0) continue;   // in front of it, or behind the board wall: clear
        const dx = Math.max(b.min.x - v.x, v.x - b.max.x, 0), dy = Math.max(b.min.y - v.y, v.y - b.max.y, 0), out = Math.hypot(dx, dy), soft = 2.2;
        if (out < soft) { const k = (1 - out / soft) ** 2 * (3 - 2 * (1 - out / soft)) * w; v.z += (b.max.z - v.z) * k; } }
      return v; }; }
    return new THREE.TubeGeometry(c, 120, r, 10, false); };
  // until the cables are tied, the power cables hang loose in front of the board; tidying swaps them for the routed path
  const geo = tube(loose && !ST.tidy ? loose : pts);
  const m = new THREE.Mesh(geo, toonC(col)); m.castShadow = true; parent.add(m); m.userData.pid = p;
  const head = plug ? acPlug(plug[0], plug[1]) : pk ? new THREE.Mesh(new RoundedBoxGeometry(pk.w, pk.h, pk.ph, 2, .06), toonC('#1f222b'))
    : new THREE.Mesh(new RoundedBoxGeometry(r * 3.2, r * 3.2, r * 3.2, 2, r * .5), toonC('#1f222b'));
  if (pk) { head.position.copy(pk.c); if (parent === SC) head.quaternion.copy(pk.F.getWorldQuaternion(new THREE.Quaternion())); }
  else if (!plug) head.position.copy(pts[pts.length - 1]);
  parent.add(head); head.userData.pid = p;
  CAB[p] = [m, head]; if (plug) { const st = powerStrip(plug[2]); parent.add(st); CAB[p].push(st); }
  if (loose && !ST.tidy) CAB[p].tidy = tube(pts); const n = geo.index.count;
  if (!quick) { geo.setDrawRange(0, 0); head.visible = !!plug; tween(900, t => geo.setDrawRange(0, Math.floor(n * ease(t) / 60) * 60), () => { geo.setDrawRange(0, n); head.visible = true; }); }
}

// the outward normal of the PSU face that holds point s: the main axis from the PSU's centre towards s
function rearOf(o, s) { const b = new THREE.Box3().setFromObject(o), c = b.getCenter(V()), h = b.getSize(V()).multiplyScalar(.5), d = s.clone().sub(c);
  const k = ['x', 'y', 'z'].reduce((m, a) => Math.abs(d[a]) / h[a] > Math.abs(d[m]) / h[m] ? a : m, 'x'), n = V(0, 0, 0); n[k] = Math.sign(d[k]) || 1; return n; }
// the mains plug (IEC C13) pushed into the PSU's inlet: a body that fits the socket, a grip and a strain relief, along n
function acPlug(s, n) {
  const g = new THREE.Group(), mat = toonC('#1f222b');
  const body = new THREE.Mesh(new RoundedBoxGeometry(1.8, 1.5, 2.3, 2, .25), mat); body.position.set(.9, 0, 0); g.add(body);
  const grip = new THREE.Mesh(new RoundedBoxGeometry(.9, 1.8, 2.6, 2, .3), mat); grip.position.set(2.0, 0, 0); g.add(grip);
  const relief = new THREE.Mesh(new THREE.CylinderGeometry(.5, .62, .9, 14), mat); relief.rotation.z = Math.PI / 2; relief.position.set(2.75, 0, 0); g.add(relief);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  g.position.copy(s); g.quaternion.setFromUnitVectors(V(1, 0, 0), n); return g;
}

// the other end of the mains cord: a floor power strip with four Type F (Schuko) sockets and a lit switch, as used in Uzbekistan
// (220 V, 50 Hz; plug types C and F), its own lead running off towards the wall; the cord's round plug sits in the first socket S
function powerStrip(S) {
  const g = new THREE.Group(); g.position.copy(S); g.userData.pid = 'ac';
  const white = toonC('#eceae4'), dark = toonC('#3a3d44'), pin = toonC('#b9bec4');
  const body = new THREE.Mesh(new RoundedBoxGeometry(5.4, 2.4, 22, 3, .7), white); body.position.set(0, 1.2, 7.8); g.add(body);
  for (let i = 0; i < 4; i++) { const z = i * 4.6;
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.85, .14, 28), dark); cup.position.set(0, 2.42, z); g.add(cup);
    if (i) for (const dx of [-.95, .95]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .16, 10), toonC('#15171b')); h.position.set(dx, 2.5, z); g.add(h); } }
  const sw = new THREE.Mesh(new RoundedBoxGeometry(2.2, .7, 2.6, 2, .25), toonC('#d23b2f')); sw.position.set(0, 2.55, 17.2); sw.rotation.x = -.12; g.add(sw);
  sw.material.emissive = new THREE.Color('#7a1a12');
  // the Schuko plug in socket 1: a round body, a grip, the cord leaves it towards the PC
  const pb = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.8, 1.3, 28), dark); pb.position.set(0, 3.1, 0); g.add(pb);
  const pg = new THREE.Mesh(new RoundedBoxGeometry(2.6, 1.6, 1.7, 2, .5), dark); pg.position.set(.5, 4.3, 0); g.add(pg);
  // the strip's own lead to the wall
  const lc = new THREE.CatmullRomCurve3([V(0, 1.0, 18.8), V(0, .5, 21.5), V(-3, .4, 30), V(-14, .4, 52)]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(lc, 40, .42, 8, false), white));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.userData.pid = 'ac'; } });
  W.feat = W.feat.filter(b => b.userData.feat !== 'wall'); feat('wall', g, V(0, 2.4, 7.8), [6, 5.6, 23]);
  return g;
}

// ---------- the CPU cooler, drawn: a Noctua NH-D15 (twin tower, 6 heatpipes, two 140 mm fans) ----------
// In the board's frame (cm; x along the board towards the memory, y up the board, z out of it), origin on the CPU, base at z = .52.
// The parts follow the real cooler (noctua.at, NH-D15: 165 x 150 x 161 mm, 6 heatpipes, NF-A15 fans), scaled to fit the case.
// The colours are Noctua's own: silver fins, nickel-plated copper, beige frames and brown blades, so that each part reads apart.
function makeCooler() {
  const g = new THREE.Group(); g.userData.drawn = true; g.userData.screws = [];
  const keep = (m, thin) => { m.userData.keepMat = true; m.castShadow = true; if (thin) m.material.userData.outlineParameters = { thickness: thin }; g.add(m); return m; };
  const nickel = toonC('#c9ccd1'), copper = toonC('#c87a48'), fin = toonC('#dfe2e6'), cover = toonC('#3a3e46'), beige = toonC('#dcc6a6'), brown = toonC('#7b4a35'), dark = toonC('#2b2e35');
  const Y0 = 1.3, FW = 12.4;                                  // the towers' centre on y, the fin width
  const T = [{ x: -3.2, w: 3.5 }, { x: 3.1, w: 3.5 }];       // rear and front tower
  // base: copper contact plate, nickel cap over the pipes, and the SecuFirm2 bar that screws into the mount
  keep(new THREE.Mesh(new RoundedBoxGeometry(4.2, 4.0, .45, 2, .06), copper)).position.set(0, 0, .75);
  keep(new THREE.Mesh(new RoundedBoxGeometry(4.6, 4.4, .7, 2, .14), nickel)).position.set(0, 0, 1.3);
  keep(new THREE.Mesh(new RoundedBoxGeometry(1.1, 9.4, .32, 2, .1), dark)).position.set(0, 0, 1.82);
  for (const sy of [-3.9, 3.9]) { const sc = new THREE.Group(); sc.position.set(0, sy, 2.0); g.add(sc); g.userData.screws.push(sc);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .3, 16), nickel); h.rotation.x = Math.PI / 2; h.position.z = .15; sc.add(h); h.userData.keepMat = true;
    const slot = new THREE.Mesh(new THREE.BoxGeometry(.6, .1, .06), dark); slot.position.z = .31; sc.add(slot); slot.userData.keepMat = true;
    const spr = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, 1.1, 10), nickel); spr.rotation.x = Math.PI / 2; spr.position.z = -.55; sc.add(spr); spr.userData.keepMat = true; }
  // six U-shaped heatpipes: across the base side by side, then up both towers, staggered in two rows
  const pipes = [];
  for (let i = 0; i < 6; i++) {
    const by = -1.55 + i * .62, ly = Y0 + (i - 2.5) * 1.75, dx = i % 2 ? .7 : -.7, top = 17.05;
    const c = new THREE.CatmullRomCurve3([V(T[0].x + dx, ly, top), V(T[0].x + dx, ly, 4.6), V(T[0].x + dx * .6, ly * .55 + by * .45, 2.4), V(-1.3, by, 1.3), V(1.3, by, 1.3),
      V(T[1].x - dx * .6, ly * .55 + by * .45, 2.4), V(T[1].x - dx, ly, 4.6), V(T[1].x - dx, ly, top)], false, 'centripetal');
    pipes.push(c); keep(new THREE.Mesh(new THREE.TubeGeometry(c, 90, .3, 10, false), nickel), .002);
  }
  // the fin stacks: thin aluminium plates, 32 per tower (the real one has about 45), each under a dark cover with the pipe ends
  const fg = new THREE.BoxGeometry(1, FW, .05);
  for (const t of T) {
    const n = 32, im = new THREE.InstancedMesh(fg, fin, n), m4 = new THREE.Matrix4();
    for (let k = 0; k < n; k++) { m4.makeScale(t.w, 1, 1).setPosition(t.x, Y0, 4.15 + k * .395); im.setMatrixAt(k, m4); }
    keep(im, .0016);
    keep(new THREE.Mesh(new RoundedBoxGeometry(t.w + .25, FW + .3, .36, 2, .12), cover)).position.set(t.x, Y0, 17.05);
    for (let i = 0; i < 6; i++) { const dx = i % 2 ? .7 : -.7, cap = keep(new THREE.Mesh(new THREE.CylinderGeometry(.33, .33, .14, 14), nickel)); cap.rotation.x = Math.PI / 2; cap.position.set(t.x + (t.x < 0 ? dx : -dx), Y0 + (i - 2.5) * 1.75, 17.27); }
  }
  // two NF-A15 fans: a beige frame with a round duct, brown corner pads, a hub and seven swept brown blades; between the towers
  // and in front (raised 2 cm, as the real clips allow, so that it clears the memory)
  const fan = (x, z, d) => {
    const S = FW, r0 = S / 2 - .55, sh = new THREE.Shape(); const q = S / 2, rr = .9;
    sh.moveTo(-q + rr, -q); sh.lineTo(q - rr, -q); sh.quadraticCurveTo(q, -q, q, -q + rr); sh.lineTo(q, q - rr); sh.quadraticCurveTo(q, q, q - rr, q); sh.lineTo(-q + rr, q); sh.quadraticCurveTo(-q, q, -q, q - rr); sh.lineTo(-q, -q + rr); sh.quadraticCurveTo(-q, -q, -q + rr, -q);
    const hole = new THREE.Path(); hole.absarc(0, 0, r0, 0, Math.PI * 2, true); sh.holes.push(hole);
    const fr = new THREE.Group(); fr.position.set(x, Y0, z); fr.rotation.y = Math.PI / 2; g.add(fr);
    const frame = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 2, curveSegments: 40 }), beige); frame.position.z = -d / 2; fr.add(frame);
    for (const [px, py] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const pad = new THREE.Mesh(new RoundedBoxGeometry(1.25, 1.25, d + .3, 2, .25), brown); pad.position.set(px * (q - .55), py * (q - .55), 0); fr.add(pad); }
    for (let k = 0; k < 4; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(r0, .22, .25), beige); st.position.set(Math.cos(k * Math.PI / 2 + Math.PI / 4) * r0 / 2, Math.sin(k * Math.PI / 2 + Math.PI / 4) * r0 / 2, d / 2 - .15); st.rotation.z = k * Math.PI / 2 + Math.PI / 4; fr.add(st); }
    const rot = new THREE.Group(); rot.userData.ax = 'z'; fr.add(rot);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, d * .85, 32), beige); hub.rotation.x = Math.PI / 2; rot.add(hub);
    const badge = new THREE.Mesh(new THREE.CircleGeometry(1.35, 32), brown); badge.position.z = d * .43 + .01; rot.add(badge);
    const bs = new THREE.Shape(), r1 = 1.9, r2 = r0 - .2, N = 14;
    for (let k = 0; k <= N; k++) { const r = r1 + (r2 - r1) * k / N, a = .55 * (k / N) ** 1.3 + .35; bs.lineTo !== undefined && (k ? bs.lineTo(r * Math.cos(a), r * Math.sin(a)) : bs.moveTo(r * Math.cos(a), r * Math.sin(a))); }
    for (let k = N; k >= 0; k--) { const r = r1 + (r2 - r1) * k / N, a = .55 * (k / N) ** 1.3 - .38 - .12 * k / N; bs.lineTo(r * Math.cos(a), r * Math.sin(a)); }
    const bg = new THREE.ExtrudeGeometry(bs, { depth: .07, bevelEnabled: false, curveSegments: 4 });
    for (let k = 0; k < 7; k++) { const arm = new THREE.Group(); arm.rotation.z = k * Math.PI * 2 / 7; rot.add(arm); const bl_ = new THREE.Mesh(bg, brown); bl_.rotation.x = .5; arm.add(bl_); }
    fr.traverse(m => { if (m.isMesh) { m.userData.keepMat = true; m.castShadow = true; } });
    W.fans.push(rot); return fr;
  };
  g.userData.fans = [fan(-.05, 10.3, 2.4), fan(6.15, 11.2, 2.4)];
  return g;
}
// the cooler goes on: it comes down onto the CPU, the two spring screws turn down into the mount, the fans give a turn
function coolerOn(quick) {
  const c = W.parts.cool, at = bl(134, 87, 6.5); c.position.copy(at); if (quick || !c.userData.drawn) return;
  const sc = c.userData.screws; sc.forEach(s => { s.position.z = 2.6; });
  c.position.z += 14; c.rotation.z = .35;
  tween(900, t => { const k = ease(t); c.position.z = at.z + 14 * (1 - k); c.rotation.z = .35 * (1 - k) * (1 - k); }, () => {
    tween(700, t => { const k = ease(t); sc.forEach(s => { s.position.z = 2.6 - .6 * k; s.rotation.z = k * Math.PI * 6; }); }, () => {
      tween(1400, t => { W.fans.filter(f => c.getObjectById(f.id)).forEach(f => { f.rotation.z += .5 * Math.sin(Math.PI * t); }); }); }); });
}

// ---------- the log (serial monitor) ----------
function log(s, cls) { S.log.push([s, cls || '']); if (S.log.length > 200) S.log.shift(); if (S.tab === 'log') renderTab(); }
function logPlace(p, z) { log('[OK] ' + tx(PART[p].name) + ' → ' + ZN(z) + (p === 'ram' ? ' (' + ST.ram.length + '/2)' : ''), 'ok'); }

// ---------- the UI state ----------
// prog: actions done in each step; hist: every lesson action in the order done (replayed on load and when coming back from the test)
const S = { mode: 'learn', step: 0, tab: 'ov', sel: 'mb', done: new Set(), prog: {}, hist: [], log: [], hover: null, card: null, labs: [], hints: true, tip: true, xray: false, drag: null };
try { const d = JSON.parse(localStorage.getItem('matqalqon-pc2') || '{}');
  if (Array.isArray(d.done)) S.done = new Set(d.done); if (d.prog) S.prog = d.prog; if (Array.isArray(d.hist)) S.hist = d.hist; if (d.hints === false) S.hints = false; if (d.tip === false) S.tip = false; } catch (e) {}   // owner 2026-12-29 (MAT-26): Dars always opens at step 01
const save = () => { try { localStorage.setItem('matqalqon-pc2', JSON.stringify({ done: [...S.done], prog: S.prog, hist: S.hist, hints: S.hints, tip: S.tip, step: S.step })); } catch (e) {} };

function resetWorld() {
  const P = W.parts;
  for (const k of ['cpu', 'paste', 'cool', 'ssd', 'gpu', 'psu', 'mount']) if (P[k].parent) P[k].parent.remove(P[k]);
  P.ram.forEach(o => o.parent && o.parent.remove(o)); P.stand.visible = false;
  for (const k of Object.keys(CAB)) { CAB[k].slice(0, 2).forEach(m => { m.parent && m.parent.remove(m); m.traverse(o => o.geometry && o.geometry.dispose()); }); delete CAB[k]; }
  if (SLOTC) SLOTC.visible = true;
  COVERS.forEach(c => { c.visible = true; c.rotation.set(0, 0, 0); }); COVERS[0].position.set(-21.05, 22.93, -3.6); COVERS[1].position.set(-21.05, 20.88, -3.6);
  CASEGLASS.forEach(m => { m.visible = true; m.position.z = 0; }); LEVER.g.rotation.x = 0; if (ROCKER) ROCKER.rotation.z = .2;
  for (const k of ['psuscrew', 'mbscrew', 'gpuscrew', 'tidy']) W.marks[k].visible = false;
  W.marks.m2.position.copy(bl(161, 159.5, 5.6)); W.marks.m2.rotation.set(0, 0, 0);
  W.anim.length = 0; ST = fresh(); moveBoard(BENCH, true); boot(false);
}
// play an action (quick: at once, to rebuild the state)
function act(a, quick) {
  const [k, rest] = a.split(':');
  if (k === 'place') { const [p, z] = rest.split('@'); place(p, z, quick); }
  if (k === 'click') clickZone(rest, quick);
}
function clickZone(z, quick) {
  if (z === 'lever') setLever(!ST.lever, quick);
  if (z === 'cover0') coverOff(0, quick); if (z === 'cover1') coverOff(1, quick);
  if (z === 'psusw') setSwitch(!ST.psusw);
  if (z === 'm2screw') m2Screw(quick);
  if (z === 'panel') setGlass(false, quick);
  if (['psuscrew', 'mbscrew', 'gpuscrew'].includes(z)) screws(z, quick);
  if (z === 'tidy') tidyUp(quick);
  if (z === 'power') { ST.power = true; if (S.mode !== 'test' && !quick) post(true); else if (!quick) log('[..] ' + U('power'), 'mu'); }
  need();
}
function allActs() { const out = []; PC.steps.forEach(s => s.acts.forEach(a => a !== 'look' && out.push(a))); return out; }

// ---------- checks and POST ----------
function results() {
  const ok = {
    cpu: ST.at.cpu === 'socket' && !ST.lever, lever: ST.at.cpu === 'socket' && ST.leverAtCpu === true,
    ram: ST.ram.length === 2 && ST.ram.includes('A2') && ST.ram.includes('B2'), ssd: has('ssd'),
    stand: inCase() && ST.standAtMb === true, mb: inCase(), paste: has('paste') && ST.pasteAtCool === true, cool: has('cool'), cfan: has('cfan'),
    psu: has('psu'), gpu: ST.at.gpu === 'pcie1', covers: has('gpu') && !!ST.coversAtGpu && ST.coversAtGpu[0] && ST.coversAtGpu[1],
    c24: has('c24'), c8: has('c8'), cg: has('cg'), cfp: has('cfp'), glass: has('glass') && inCase(), ac: has('ac') && ST.psusw,
    mount: has('mount') && ST.mountAtCool === true, m2screw: has('ssd') && ST.m2fixed && !ST.m2out, psuscrew: ST.psuscrew, mbscrew: ST.mbscrew, gpuscrew: ST.gpuscrew,
    cusb: has('cusb'), cusbc: has('cusbc'), caud: has('caud'), csys: has('csys'), tidy: ST.tidy };
  return PC.checks.map(c => ({ id: c.id, ok: !!ok[c.id], t: ok[c.id] ? tx(c.ok) : tx(c.bad) }));
}
function post(show) {
  const r = Object.fromEntries(results().map(x => [x.id, x.ok]));
  const L = [['[POST] ' + tx({ uz: 'Quvvat tugmasi bosildi', ru: 'Нажата кнопка питания', en: 'Power button pressed' }), 'mu']];
  const fatal = !(r.ac && r.psu && r.c24 && r.cfp && r.mb);
  if (!r.ac || !r.psu) L.push(['[ERROR] ' + tx({ uz: "Tok yo'q: blok pitaniya, rozetka simi yoki uning tugmasi", ru: 'Нет тока: блок питания, сетевой провод или тумблер', en: 'No power: the power supply, the wall cable or its switch' }), 'er']);
  else if (!r.cfp) L.push(['[ERROR] ' + tx({ uz: "Yoqish tugmasi plataga ulanmagan (korpus tugmalari simlari)", ru: 'Кнопка не подключена к плате (провода кнопок корпуса)', en: 'The power button is not wired to the board (case button wires)' }), 'er']);
  else if (!r.c24 || !r.mb) L.push(['[ERROR] ' + tx({ uz: "Plataga tok kelmayapti (plataning tok simi)", ru: 'Плата без тока (провод питания платы)', en: "No power to the board (the board's power wire)" }), 'er']);
  else {
    L.push([r.stand ? '[OK] ' + tx({ uz: 'Plata oyoqchalarda', ru: 'Плата на ножках', en: 'Board on its feet' }) : '[ERROR] ' + tx({ uz: 'Qisqa tutashuv! Plata korpusga tegmoqda', ru: 'Короткое замыкание! Плата касается корпуса', en: 'Short circuit! The board touches the case' }), r.stand ? 'ok' : 'er']);
    L.push([r.c8 && r.cpu ? '[OK] CPU: Intel Core Ultra 9 285K' : '[ERROR] CPU: ' + tx({ uz: 'topilmadi yoki quvvatsiz', ru: 'не найден или без питания', en: 'not found or unpowered' }), r.c8 && r.cpu ? 'ok' : 'er']);
    L.push([r.cfan ? '[OK] CPU_FAN: 1450 RPM' : '[ERROR] CPU_FAN not detected', r.cfan ? 'ok' : 'er']);
    L.push([r.cool && r.paste && r.mount ? '[OK] CPU ' + tx({ uz: 'harorati', ru: 'температура', en: 'temperature' }) + ': 38 °C' : '[WARN] CPU ' + tx({ uz: 'harorati', ru: 'температура', en: 'temperature' }) + ': 98 °C — THERMAL SHUTDOWN', r.cool && r.paste && r.mount ? 'ok' : 'er']);
    L.push([ST.ram.length ? (r.ram ? '[OK] RAM: 32 GB DDR5, dual channel' : '[WARN] RAM: ' + ST.ram.length * 16 + ' GB, single channel (' + ST.ram.join(', ') + ')') : '[ERROR] RAM: no memory detected', ST.ram.length ? (r.ram ? 'ok' : 'wa') : 'er']);
    L.push([has('gpu') && r.cg ? (r.gpu ? '[OK] GPU: NVIDIA RTX 5090, PCIe 5.0 x16' : '[WARN] GPU: RTX 5090, PCIe x4') : '[ERROR] GPU: ' + tx({ uz: "topilmadi yoki quvvatsiz", ru: 'не найдена или без питания', en: 'not found or unpowered' }), has('gpu') && r.cg ? (r.gpu ? 'ok' : 'wa') : 'er']);
    L.push([r.ssd ? '[OK] NVMe: Crucial P510 2 TB' : '[WARN] ' + tx({ uz: 'Disk topilmadi: Windows yuklanmaydi', ru: 'Диск не найден: Windows не загрузится', en: 'No disk found: Windows cannot boot' }), r.ssd ? 'ok' : 'wa']);
    L.push([r.csys ? '[OK] SYS_FAN: 900 RPM' : '[WARN] SYS_FAN: 0 RPM', r.csys ? 'ok' : 'wa']);
    if (!r.cusb || !r.cusbc || !r.caud) L.push(['[WARN] ' + tx({ uz: "Old panel: USB yoki audio ulanmagan", ru: 'Передняя панель: USB или звук не подключены', en: 'Front panel: USB or audio not connected' }), 'wa']);
  }
  const good = !fatal && r.stand && r.cpu && r.c8 && r.cfan && r.cool && r.paste && r.mount && ST.ram.length > 0 && has('gpu') && r.cg;
  L.push([good ? '[BIOS] ' + U('boot') : '[POST] ' + U('noboot'), good ? 'ok' : 'er']);
  if (show) L.forEach(([s, c], i) => setTimeout(() => log(s, c), 260 * i));
  else L.forEach(([s, c]) => log(s, c));
  if (good) setTimeout(() => boot(true), show ? 260 * L.length : 0);
  if (show && S.tab !== 'log') { S.tab = 'log'; renderTabs(); renderTab(); }
  return good;
}
// the BIOS report of the last lesson step (the kit's default JEDEC profile is DDR5-4800 until XMP is turned on)
function bios() {
  [['[BIOS] UEFI · Z890', 'mu'], ['CPU: Intel Core Ultra 9 285K · 24 cores', 'ok'], ['Memory: 32768 MB DDR5 · 4800 MT/s (JEDEC)', 'wa'],
   ['XMP: ' + tx({ uz: "o'chiq → yoqing: 6000 MT/s", ru: 'выключен → включите: 6000 MT/s', en: 'disabled → enable it: 6000 MT/s' }), 'wa'],
   ['Storage: Crucial P510 2 TB (M.2, PCIe 5.0 x4)', 'ok'], ['GPU: NVIDIA GeForce RTX 5090 · PCIe 5.0 x16', 'ok'], ['CPU temp: 36 °C · CPU_FAN 1450 RPM · SYS_FAN 900 RPM', 'ok'],
   ['Boot: ' + tx({ uz: 'USB fleshka → Windows o\'rnatish', ru: 'USB-флешка → установка Windows', en: 'USB stick → install Windows' }), 'mu']].forEach(([s, c]) => log(s, c));
  S.tab = 'log'; renderTabs(); renderTab();
}
// the ARGB fans: t = seconds (a rainbow chases around each ring, the three fans a third of the wheel apart), or null = off
const FC = new THREE.Color(), FC2 = new THREE.Color();
function rgbFans(t) {
  W.rgbF.forEach(r => { const col = r.g.attributes.color, a = r.g.userData.ang;
    if (t === null) { col.array.fill(.86); col.needsUpdate = true; r.glowM.color.set('#000000'); r.bladeM.emissive.set('#000000'); r.light.intensity = 0; return; }
    const base = (t * .18 + r.k) % 1;
    for (let k = 0; k < a.length; k++) { FC.setHSL((base + a[k] + t * .35) % 1, 1, .55); col.setXYZ(k, FC.r, FC.g, FC.b); }
    col.needsUpdate = true; FC2.setHSL((base + .25 + t * .35) % 1, 1, .5);
    r.glowM.color.copy(FC2).multiplyScalar(.9); r.bladeM.emissive.copy(FC2).multiplyScalar(.45); r.light.color.copy(FC2); r.light.intensity = 55; });
}
function boot(on) {
  ST.booted = on; if (PWR) { PWR.userData.ring.material.emissive.set(on ? '#3fa9ff' : '#000000'); PWR.userData.ring.material.emissiveIntensity = on ? 2 : 0; }
  W.rgb.forEach(m => { m.emissive = m.emissive || new THREE.Color(); m.emissive.set(on ? '#7a5cff' : '#000000'); m.emissiveIntensity = on ? 1.4 : 0; });  rgbFans(on ? 0 : null); need();
}

// ---------- the case: shown when a step needs it, see-through on demand ----------
const CASE_FROM = PC.steps.findIndex(s => s.id === 'open');
function caseVisible() { return S.mode !== 'learn' || inCase() || has('psu') || !has('glass') || ST.at.stand || S.step >= CASE_FROM || S.sel === 'case' || (S.drag && ['stand', 'psu', 'mb', 'glass'].includes(S.drag.p)) || ['stand', 'psu', 'mb', 'glass'].includes(S.hold); }
function syncCase() { if (!ST) return; const v = caseVisible(); if (CASE.visible !== v) { CASE.visible = v; need(); } }
function setXray(on) {
  S.xray = on;
  CASEMESH.forEach(m => { const mt = m.material; mt.transparent = on; mt.opacity = on ? .22 : 1; mt.depthWrite = !on; mt.userData.outlineParameters = on ? NOLINE : undefined; mt.needsUpdate = true; m.castShadow = !on; });
  CASEGLASS.forEach(m => m.material.opacity = on ? .04 : .12);
  renderVc(); need();
}

// ---------- glow: the part or place under the pointer lights up in its own colour ----------
const GLOW = { pid: null, feat: null };
function glowPart(pid, on) {
  const o = W.parts[pid]; if (!o) { if (CAB[pid]) CAB[pid].slice(0, 2).forEach(m => { m.material.emissive.set(on ? HL[pid] : '#000'); m.material.emissiveIntensity = on ? .7 : 0; }); return; }
  for (const x of [].concat(o)) x.traverse(m => { if (!m.isMesh || !m.material || W.rgb.includes(m.material) || m.userData.keepMat) return;
    if (!m.material.emissive) return; if (!m.userData.own) { m.material = m.material.clone(); m.userData.own = 1; if (CASEMESH.includes(m) && S.xray) {} }
    m.material.emissive.set(on ? HL[pid] : '#000000'); m.material.emissiveIntensity = on ? (pid === 'case' ? .25 : .55) : 0; });
  if (pid === 'case') { const i = CASEMESH.length; }
}
function glowFeat(id, on) { for (const b of W.feat) if (b.userData.feat === id) { b.material.opacity = on ? .38 : 0; b.userData.edges.material.opacity = on ? 1 : 0; } }
function setGlow(kind, id) {
  if (GLOW.pid && !(kind === 'part' && id === GLOW.pid)) { glowPart(GLOW.pid, false); GLOW.pid = null; }
  if (GLOW.feat && !(kind === 'feat' && id === GLOW.feat)) { glowFeat(GLOW.feat, false); GLOW.feat = null; }
  if (kind === 'part' && id && GLOW.pid !== id) { glowPart(id, true); GLOW.pid = id; }
  if (kind === 'feat' && id && GLOW.feat !== id) { glowFeat(id, true); GLOW.feat = id; }
  need();
}

// ---------- picking ----------
const RC = new THREE.Raycaster(), PT = new THREE.Vector2();
function shown(o) { for (let p = o; p; p = p.parent) { if (p.visible === false) return false; if (p === SC) return true; } return false; }
function pickAt(cx, cy, list) { const b = R.domElement.getBoundingClientRect(); PT.set((cx - b.left) / b.width * 2 - 1, -(cy - b.top) / b.height * 2 + 1); RC.setFromCamera(PT, CAM); return RC.intersectObjects(list, true).filter(h => h.object.isMesh); }
function zoneHits(cx, cy, part, any) {
  const list = W.hit.filter(b => { const z = W.zones[b.userData.zone]; if (!shown(b.parent)) return false; if (!any && !z.need()) return false; return part ? (z.accepts.includes(part)) : z.click; });
  const r = R.domElement.getBoundingClientRect(), sd = z => { const p = zw(z).project(CAM); return Math.hypot(r.left + (p.x + 1) / 2 * r.width - cx, r.top + (1 - p.y) / 2 * r.height - cy); };
  return [...new Set(pickAt(cx, cy, list).map(h => h.object.userData.zone).filter(Boolean))].sort((a, b) => sd(a) - sd(b));
}
// what is under the pointer: a feature (a port, slot or button) or a part; the case is see-through to the pointer in x-ray
function thingAt(cx, cy) {
  const objs = []; for (const [k, o] of Object.entries(W.parts)) for (const x of [].concat(o)) if (shown(x) && !(k === 'case' && S.xray)) objs.push(x);
  for (const k of Object.keys(CAB)) CAB[k].slice(0, 2).forEach(m => shown(m) && objs.push(m));
  const fb = W.feat.filter(b => shown(b.parent) && !(b.parent === CASE && !CASE.visible));
  const hits = pickAt(cx, cy, objs.concat(fb)).filter(h => h.object.isMesh && !h.object.userData.noPick && shown(h.object) && !(h.object.userData.zone));
  // in x-ray the case lets the pointer through to the parts; where nothing else is under the pointer, the case itself answers
  if (!hits.length) { if (S.xray && shown(W.parts.case) && pickAt(cx, cy, [W.parts.case]).some(h => !h.object.userData.noPick)) { const h = pickAt(cx, cy, [W.parts.case]).find(h => !h.object.userData.noPick); return { kind: 'part', id: 'case', at: h.point }; } return null; }
  const pidOf = o => { for (let p = o; p; p = p.parent) if (p.userData.pid) return p.userData.pid; return null; };
  const h0 = hits[0];
  const rear = h => { const f = h.object.userData.feat; if (f && /^io_/.test(f)) return true; if (!f && pidOf(h.object) !== 'mb') return false; return (f ? h.object.parent === BOARD : true) && BOARD.worldToLocal(h.point.clone()).x < 1.3; };
  if (rear(h0)) { const f = hits.find(h => h.object.userData.feat && /^io_/.test(h.object.userData.feat) && h.distance < h0.distance + 1.5); return f ? { kind: 'feat', id: f.object.userData.feat, at: f.point } : null; }
  if (h0.object.userData.feat) return { kind: 'feat', id: h0.object.userData.feat, at: h0.point };
  const pid = pidOf(h0.object);
  // on the board or the case, a feature just behind the surface wins (the boxes sit on the board)
  if (pid === 'mb' || pid === 'case' || pid === 'gpu' || pid === 'psu') { const f = hits.find(h => h.object.userData.feat && !/^io_/.test(h.object.userData.feat) && h.distance < h0.distance + 4); if (f) return { kind: 'feat', id: f.object.userData.feat, at: f.point }; }
  return pid ? { kind: 'part', id: pid, at: h0.point } : null;
}

// ---------- the lesson ----------
const curStep = () => PC.steps[S.step];
const progOf = s => S.prog[s.id] || 0;
const curAct = () => { const s = curStep(); return s && s.acts[progOf(s)]; };
const stepDone = s => S.done.has(s.id);
const unlocked = s => (s.req || []).every(r => S.done.has(r));
function hintText() { const s = curStep(); return s ? tx(s.how[Math.min(progOf(s), s.how.length - 1)]) : ''; }
function doStepAct(s, a) {
  act(a); S.prog[s.id] = progOf(s) + 1; S.hist.push(a);
  if (progOf(s) >= s.acts.length) { S.done.add(s.id); toast('✓ ' + tx(s.t) + ' — ' + U('done')); }
  save(); renderAll(); focusAct();
}
// an action the student made: the current step's next action, or the next action of another open step (free order)
function lessonTry(a) {
  const s = curStep();
  if (s && curAct() === a) { doStepAct(s, a); return true; }
  const k = PC.steps.findIndex(t => !stepDone(t) && unlocked(t) && t.acts[progOf(t)] === a);
  if (k >= 0) { S.step = k; doStepAct(PC.steps[k], a); return true; }
  return false;
}
function openStep(k, quiet) {
  k = clamp(k, 0, PC.steps.length - 1); const s = PC.steps[k];
  if (!unlocked(s)) { const miss = s.req.filter(r => !S.done.has(r)).map(r => PC.steps.find(t => t.id === r));
    popup(U('locked'), `<p>${esc(U('needfirst'))}</p><ul>${miss.map(t => `<li>${t.ic} ${esc(tx(t.t))}</li>`).join('')}</ul>`); return; }
  S.step = k; S.card = null; save();
  if (window.MQLAST) MQLAST.set({ s: 'pc', t: s.t, c: { uz: 'Dars', ru: 'Урок', en: 'Lesson' }, p: (k + 1) / PC.steps.length, h: 'pc.html' });
  if (s.id === 'bios' && ST.booted) bios();
  renderAll(); focusAct(!quiet ? false : true);
}
function popup(title, html) { $('popB').innerHTML = `<h3>🔒 ${esc(title)}</h3>${html}<button id="popOk">${esc(U('ok'))}</button>`; $('pop').style.display = 'grid'; $('popOk').onclick = () => $('pop').style.display = 'none'; }
function focusAct(quick) {
  const s = curStep(); if (!s || S.mode !== 'learn') return; const a = curAct();
  if (s.id === 'meet' || (!a && !inCase())) return fly(W.parts.mb, 54 * BIG, quick);
  if (!a || a === 'look') return fly(W.parts.case, 96, quick);
  const z = a.split(':')[1].split('@').pop(), Z = W.zones[z];
  const d = { socket: 40, cpu: 44, lever: 40, A2: 48, B2: 48, m2: 44, m2screw: 40, tray: 88, case: 110, bay: 80, cover0: 62, cover1: 62, pcie1: 78, atx24: 66, eps: 66, gpupwr: 72, fpanel: 60, fanhdr: 52,
    side: 118, inlet: 72, psusw: 72, power: 88, panel: 118, psuscrew: 72, mbscrew: 100, gpuscrew: 60, usb3: 60, usbc: 60, hdaudio: 60, sysfan: 60, tidy: 90 }[z] || 64;
  // putting the glass on: the view takes in both the case and the glass lying beside it on the desk
  if (z === 'side' && W.parts.glass && W.parts.glass.visible) { const bx = new THREE.Box3().setFromObject(W.parts.case).union(new THREE.Box3().setFromObject(W.parts.glass)); return fly(bx, 140, quick); }
  fly(Z.box, d, quick);
}
// the whole table: the case and the board on its mat, framed for the canvas's shape
function homeView(quick) {
  SC.updateMatrixWorld(true); const bx = new THREE.Box3().setFromObject(BOARD); if (CASE.visible) bx.union(new THREE.Box3().setFromObject(W.parts.case));
  const c = bx.getCenter(V()), r = bx.getBoundingSphere(new THREE.Sphere()).radius, dir = HOME.pos.clone().sub(HOME.tgt).normalize();
  const fov = CAM.fov * Math.PI / 360, d = r / Math.sin(Math.min(fov, Math.atan(Math.tan(fov) * CAM.aspect))) * .72;
  const p1 = c.clone().addScaledVector(dir, d), p0 = CAM.position.clone(), t0 = CT.target.clone();
  if (quick) { CAM.position.copy(p1); CT.target.copy(c); return need(); }
  tween(800, t => { const k = ease(t); CAM.position.lerpVectors(p0, p1, k); CT.target.lerpVectors(t0, c, k); });
}
function fly(obj, dist, quick) {
  SC.updateMatrixWorld(true); const c = (obj.isBox3 ? obj : new THREE.Box3().setFromObject(obj)).getCenter(V());   // a part, or a box around several
  const dir = HOME.pos.clone().sub(HOME.tgt).normalize(); const rear = ['cover0', 'cover1', 'inlet', 'psusw', 'psuscrew', 'gpuscrew'].some(k => obj === W.zones[k]?.box);
  if (rear) dir.set(-.75, .45, .5).normalize();
  else if (Math.abs(c.x - CX) < 26 && Math.abs(c.z) < 13 && c.y > 2 && c.y < 50 && obj !== W.parts.case) dir.set(.34, .36, 1).normalize();   // inside the case: through the open glass side
  const p1 = c.clone().addScaledVector(dir, dist * 2.05 * Math.max(1, 1.3 / CAM.aspect)), p0 = CAM.position.clone(), t0 = CT.target.clone();
  if (quick) { CAM.position.copy(p1); CT.target.copy(c); return need(); }
  tween(900, t => { const k = ease(t); CAM.position.lerpVectors(p0, p1, k); CT.target.lerpVectors(t0, c, k); });
}

// ---------- labels: the hover tag, a clicked card (closable), the lesson hint (closable; Hints brings it back) ----------
const LABS = $('labs');
function info(kind, id) {
  if (kind === 'feat') return { name: tx(FEAT[id].n), text: tx(FEAT[id].d), col: FCOL[id] };
  const p = PART[id]; return { name: tx(p.name), sub: tx(p.model) + ' · ' + (p.price ? money(p.price) : U('free')), text: tx(p.what), col: HL[id] || '#64748b' };
}
function firstSentence(t) { const m = t.match(/^.*?[.!?](\s|$)/); return m ? m[0].trim() : t; }
function labels() {
  const out = [];
  if (S.mode === 'learn' && S.hints) {
    const s = curStep(), a = curAct();
    if (a && a !== 'look' && s) { const z = a.split(':')[1].split('@').pop();
      out.push({ at: () => zw(z), html: `<button class="x" data-x="hint" title="${esc(U('close'))}">✕</button><b><span class="nm">${progOf(s) + 1}</span>${esc(hintText())}</b><small>${esc(ZN(z))}</small>`, cls: 'hint' }); }
  }
  if (S.card) { const c = S.card, I = info(c.kind, c.id), at = c.at.clone();
    out.push({ at: () => at, html: `<button class="x" data-x="card" title="${esc(U('close'))}">✕</button><b><span class="dot" style="background:${I.col}"></span>${esc(I.name)}</b>${I.sub ? `<small style="font-family:var(--mono)">${esc(I.sub)}</small>` : ''}<small>${esc(I.text)}</small>`
      + (c.kind === 'part' ? `<button class="bt" data-zoom="1">${esc(U('zoom'))}</button>` : ''), cls: 'card', col: I.col }); }
  if (S.hover && !S.hold && !(S.card && S.card.kind === S.hover.kind && S.card.id === S.hover.id)) { const h = S.hover, I = info(h.kind, h.id), at = h.at.clone();
    out.push({ at: () => at, html: `<b><span class="dot" style="background:${I.col}"></span>${esc(I.name)}</b>${S.mode === 'test' ? '' : `<small>${esc(firstSentence(I.text))}</small>`}`, cls: 'tag', col: I.col }); }
  // seen from behind, every opening names what plugs into it (owner, 2026-12-26: "why holes are not being shown for which and what
  // wires are for?"); not in the test, which gives no hints
  if (S.mode !== 'test' && (S.rear = rearView())) for (const r of rearTags()) out.push({ at: () => r.at, html: `<b><span class="dot" style="background:${r.col}"></span>${esc(U(r.k + '_n'))}</b><small>${esc(U(r.k + '_t'))}</small>`, cls: 'tag rear', col: r.col });
  // callouts as in the owner's video (2026-12-29): a green code, the name and what it is, on a thin leader line; three for the view
  // (the bare board: the socket, the memory slots, the graphics slot; the built PC: the cooler, the graphics card, the power supply)
  if (S.mode !== 'test' && !S.card && !S.hold && !out.some(l => l.cls === 'hint')) {
    const hv = S.hover ? S.hover.kind + S.hover.id : '', P = W.parts; let n = 0;
    const add = (kind, id, at, sub) => { if (hv === kind + id) { n++; return; } const I = info(kind, id);
      out.push({ at: () => at, html: `<i class="cd">U${++n}</i><b>${esc(I.name)}</b><small>${esc(sub)}</small>`, cls: 'call' }); };
    if (inCase()) { for (const k of ['cool', 'gpu', 'psu']) { const o = [].concat(P[k])[0]; if (o && shown(o) && has(k)) add('part', k, new THREE.Box3().setFromObject(o).getCenter(V()), tx(PART[k].model)); } }
    else if (P.mb && shown(P.mb)) for (const [k, sub] of [['socket', 'LGA 1851'], ['dimm', 'DDR5 · 4×'], ['pcie1', 'PCIe 5.0 ×16']]) { const bx = W.feat.find(f => f.userData.feat === k); if (bx && shown(bx)) add('feat', k, bx.getWorldPosition(V()), sub); }
  }
  S.labs = out; LABS.innerHTML = out.map((l, i) => `<div class="lb ${l.cls || ''}" data-i="${i}"${l.col ? ` style="border-left-color:${l.col}"` : ''}>${l.html}</div>`).join(''); placeLabels();
}
// labels: each one sits next to the thing it names and never covers another label or a control over the scene (owner, 2026-12-25:
// "why do you place 2 different texts in 1 place? Don't do it anywhere"): around its point, nearest first, it takes the first spot
// that is inside the view and free; the toolbar, the hint box and the panel buttons count as taken
function rearView() {
  if (!shown(CASE) || !CASE.visible) return false; const c = CASE.localToWorld(V(0, 23, 0)), d = CAM.position.clone().sub(c);
  return d.x < -.55 * d.length() && d.length() < 160;
}
function rearTags() {
  const P = W.parts, out = [];
  if (has('gpu') && shown(P.gpu)) out.push({ k: 'rg', col: '#dc2626', at: P.gpu.localToWorld(V(-1.3, 0, 6.4)) });
  if (inCase()) out.push({ k: 'ri', col: '#2563eb', at: BOARD.localToWorld(bl(4, 70, 12)) });
  if (P.psu && shown(P.psu) && W.zones.inlet) out.push({ k: 'rp', col: '#57534e', at: zw('inlet') });
  const cv = COVERS.find((c, k) => c.visible && !ST.covers[k] && shown(c)); if (cv) out.push({ k: 'rs', col: '#0d9488', at: cv.getWorldPosition(V()) });
  return out;
}
function placeLabels() {
  const b = LABS.getBoundingClientRect(), els = LABS.children, W0 = b.width, H0 = b.height;
  const taken = [...document.querySelectorAll('#hud .tg, #hud #tip, #vc, #fig, #azel')].filter(e => e.offsetParent && getComputedStyle(e).visibility !== 'hidden').map(e => { const r = e.getBoundingClientRect(); return { l: r.left - b.left - 4, t: r.top - b.top - 4, r: r.right - b.left + 4, b: r.bottom - b.top + 4 }; }).filter(r => r.r > r.l && r.b > r.t);
  const hit = (q, rs) => rs.reduce((a, r) => a + Math.max(0, Math.min(q.r, r.r) - Math.max(q.l, r.l)) * Math.max(0, Math.min(q.b, r.b) - Math.max(q.t, r.t)), 0);
  let lines = '';
  // the callouts float clear of the object they name, as in the owner's video: the object's outline on screen counts as taken for them
  let obj = null; if (S.labs.some(l => l.cls === 'call')) { const o = inCase() ? CASE : W.parts.mb;   // the object's box is measured once per scene change, not every frame
    if (!OBJBOX || OBJBOX.o !== o) OBJBOX = { o, bx: new THREE.Box3().setFromObject(o) }; const bx = OBJBOX.bx; obj = { l: 1e9, t: 1e9, r: -1e9, b: -1e9 };
    for (let k = 0; k < 8; k++) { const p = V(k & 1 ? bx.max.x : bx.min.x, k & 2 ? bx.max.y : bx.min.y, k & 4 ? bx.max.z : bx.min.z).project(CAM), x = (p.x + 1) / 2 * W0, y = (1 - p.y) / 2 * H0;
      obj.l = Math.min(obj.l, x); obj.r = Math.max(obj.r, x); obj.t = Math.min(obj.t, y); obj.b = Math.max(obj.b, y); }
    const sh = (obj.r - obj.l) * .1, sv = (obj.b - obj.t) * .1; obj.l += sh; obj.r -= sh; obj.t += sv; obj.b -= sv; }
  S.labs.forEach((l, i) => { const e = els[i]; if (!e) return; const p = l.at().clone().project(CAM);
    if (p.z > 1) { e.style.opacity = 0; return; } e.style.opacity = 1; e.style.visibility = '';
    const ax = (p.x + 1) / 2 * W0, ay = (1 - p.y) / 2 * H0, w = e.offsetWidth, h = e.offsetHeight, g0 = l.cls === 'hint' ? 40 : l.cls === 'call' ? 44 : 22;
    let best = null;
    const call = l.cls === 'call';
    for (const g of call ? [g0, g0 + 40, g0 + 90, g0 + 150, g0 + 220, g0 + 300] : [g0, g0 + 26, g0 + 60, g0 + 110]) {
      for (const [dx, dy] of [[0, -1], [0, 1], [1, 0], [-1, 0], [1, -1], [-1, -1], [1, 1], [-1, 1]]) {
        // the spot as the label's centre-bottom (how .lb is anchored), kept inside the view
        let x = ax + dx * (g + w / 2), y = dy < 0 ? ay - g : dy > 0 ? ay + g + h : ay + h / 2;
        x = clamp(x, w / 2 + 6, W0 - w / 2 - 6); y = clamp(y, h + 6, H0 - 6);
        const q = { l: x - w / 2, t: y - h, r: x + w / 2, b: y }, bad = hit(q, taken) * 4 + hit(q, PLACED) + (call && obj ? hit(q, [obj]) * .5 : 0), d = Math.hypot(x - ax, y - h / 2 - ay);
        const score = bad * 1000 + d; if (!best || score < best.score) best = { x, y, q, score }; if (!bad) break; }
      if (best && best.score < 1000) break; }
    // a rear name is only extra help: where it would cover something, or its opening is out of sight, it is left out
    if (l.cls === 'call' && (ax < 0 || ay < 0 || ax > W0 || ay > H0 || hit(best.q, PLACED) > 0 || hit(best.q, taken) > 0)) { e.style.visibility = 'hidden'; return; }   // out of sight, or no free spot: left out, never on top of another   // a callout whose part is out of sight
    if (/rear/.test(l.cls) && (best.score >= 1000 || ax < 0 || ay < 0 || ax > W0 || ay > H0)) { e.style.visibility = 'hidden'; return; }   // (its fade-in animation would undo an opacity)
    e.style.left = best.x + 'px'; e.style.top = best.y + 'px'; PLACED.push(best.q);
    if (l.cls !== 'hint') { const q = best.q, nx = clamp(ax, q.l, q.r), ny = clamp(ay, q.t, q.b);   // the leader line, from the thing to the label's nearest edge
      lines += `<line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}"/><circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="3"/>`; } });
  PLACED.length = 0; const ld = document.getElementById('lead'); if (ld && ld.dataset.v !== lines) { ld.dataset.v = lines; ld.innerHTML = lines; }
}
const PLACED = [];
LABS.addEventListener('click', e => {
  const x = e.target.closest('[data-x]');
  if (x && x.dataset.x === 'hint') { S.hints = false; save(); renderVc(); labels(); return; }
  if (x && x.dataset.x === 'card') { S.card = null; labels(); return; }
  if (e.target.closest('[data-zoom]') && S.card) { const id = S.card.id; fly([].concat(W.parts[id])[0], { case: 90, mb: 46, psu: 46, gpu: 50, cool: 34, stand: 60 }[id] || 26); }
});

// ---------- pointer: orbit, hover, click; drag a part from the list at the bottom ----------
let down = null;
R.domElement.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; });
R.domElement.addEventListener('pointerup', e => {
  if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6; down = null; if (moved) return;
  if (S.hold) { const p = S.hold;
    // a part in the hand does not block the scene's own clicks (owner, 2026-12-26: with the paste in hand the lever could not be
    // clicked): a click that is due (the lesson) or that works a lid or lever (the test) still happens, and the part stays in the hand
    if (S.mode === 'learn' && zoneHits(e.clientX, e.clientY, null).some(z => lessonTry('click:' + z))) { need(); return; }
    if (S.mode === 'test' && !zoneHits(e.clientX, e.clientY, p).length) { const cz = zoneHits(e.clientX, e.clientY, null); if (cz.length) { clickZone(cz[0]); renderParts(); return; } }
    if (tryPlace(p, e.clientX, e.clientY)) holdPart(left(p) > 0 ? p : null); return; }
  if (glassClick(e.clientX, e.clientY) || glassBack(e.clientX, e.clientY) || tryClick(e.clientX, e.clientY)) return;
  const lift = liftAt(e.clientX, e.clientY); if (lift) { holdPart(lift, e); S.sel = lift; renderTab(); return; }
  const t = S.mode === 'test' ? null : thingAt(e.clientX, e.clientY);
  if (t) { S.card = t; if (t.kind === 'part' && PART[t.id]) { S.sel = t.id; if (S.tab === 'log') S.tab = 'ov'; renderTabs(); renderTab(); renderParts(); } labels(); }
  else if (S.card) { S.card = null; labels(); }
});
R.domElement.addEventListener('pointermove', e => {
  // the test gives no hints: nothing lights up or names itself under the pointer (owner, 2026-12-25)
  if (e.buttons) return;
  // the glass names itself and lights up in every mode, the test too (owner, 2026-12-27)
  if (!S.hold && glassAt(e.clientX, e.clientY)) { if (S.hover) { S.hover = null; setGlow(null); labels(); } glassHover(true, e.clientX, e.clientY); R.domElement.style.cursor = 'pointer'; return; }
  if (GLIT) { glassHover(false); R.domElement.style.cursor = ''; }
  const t = S.mode === 'test' ? null : thingAt(e.clientX, e.clientY);
  const same = (a, b) => (!a && !b) || (a && b && a.kind === b.kind && a.id === b.id);
  if (!same(t, S.hover)) { S.hover = t; setGlow(t && t.kind, t && t.id); labels(); R.domElement.style.cursor = t ? 'pointer' : ''; }
  else if (t && S.hover) { S.hover.at = t.at; placeLabels(); }
});
R.domElement.addEventListener('pointerleave', () => { glassHover(false); if (S.hover) { S.hover = null; setGlow(null); labels(); } });
// a part that lies in the scene can be taken into the hand right there (owner, 2026-12-26: "I can't press on the motherboard and
// bring it to the case"): in the test any part that still has to be placed, in the lesson only the one the step asks to place
function liftAt(cx, cy) {
  if (S.mode === 'explore') return null;
  const objs = []; for (const [k, o] of Object.entries(W.parts)) if (!FIXED[k] && PART[k] && left(k) > 0) for (const x of [].concat(o)) if (shown(x)) objs.push(x);
  if (!objs.length) return null;
  const h = pickAt(cx, cy, objs).find(h => h.object.isMesh && !h.object.userData.noPick && shown(h.object)); if (!h) return null;
  let pid = null; for (let q = h.object; q; q = q.parent) if (q.userData.pid) { pid = q.userData.pid; break; }
  if (!pid || !PART[pid]) return null;
  if (S.mode === 'learn') { const a = curAct(); if (!a || !a.startsWith('place:' + pid + '@')) return null; }
  return pid;
}
// fly to a part: to it when it is in the scene, else to the place it goes (owner, 2026-12-26: "when I press on items two times,
// take me to that thing")
function focusPart(p) {
  const o = [].concat(W.parts[p] || []).find(x => shown(x));
  if (o) { const r = new THREE.Box3().setFromObject(o).getBoundingSphere(new THREE.Sphere()).radius || 5; return fly(o, clamp(r * .95, 3, 90)); }
  // where it goes: a place that takes it now first, else any free place for it (the socket while its lever is still closed)
  const zs = Object.values(W.zones).filter(z => z.accepts.includes(p) && !occupied(z.id) && shown(z.box.parent));
  const z = zs.find(z => z.need()) || zs[0];
  if (z) return fly(z.box, 9);
  if (CASE.visible) fly(W.parts.case, 90); else fly(W.parts.mb, 54 * BIG);
}
// move the view without the mouse (owner, 2026-12-26: "moving around is very hard: let me use the arrow keys, and on the phone
// too", then "it should move smoothly until the user stops pressing, and not under the surface"): app/web/nav3d.js, the desk is the floor
// the view stays on the desk around the case and the mat (owner, 2026-12-31: "i am going inside and down and above out of script
// and borders"): the point looked at stays in this box, the camera above the desk
const DESK = { min: { x: CX - 45, y: 0, z: -40 }, max: { x: 75, y: 60, z: 40 } };
const NAV = window.MQNAV ? MQNAV.add(CT, { floor: 0, keys: 'always', pad: false, box: () => DESK, onmove: () => need() }) : null;
// Repair: the place the fault needs, when the pointer is on it or within 36 px of it on the screen (owner, 2026-12-31: "I tried to do
// everything here, but nothing is working": the PSU's small switch sat inside the box of the PSU screws, which took the click)
function fixNear(cx, cy, zs) {
  const want = RP.rem.filter(a => a.startsWith('click:')).map(a => a.slice(6)); const hit = zs.find(z => want.includes(z)); if (hit) return hit;
  const r = R.domElement.getBoundingClientRect();
  for (const z of want) { const Z = W.zones[z]; if (!Z || !shown(Z.box.parent)) continue; const p = zw(z).project(CAM);
    if (p.z < 1 && Math.hypot(r.left + (p.x + 1) / 2 * r.width - cx, r.top + (1 - p.y) / 2 * r.height - cy) < 36) return z; }
  return null;
}
function tryClick(cx, cy) {
  let zs = zoneHits(cx, cy, null);
  if (S.mode === 'fix' && !RP.ok) { const n = fixNear(cx, cy, zs); if (n) zs = [n]; }
  if (!zs.length) return false; const z = zs[0];
  if (S.mode === 'learn') { if (lessonTry('click:' + z)) return true; toast(U('notnow') + (S.hints ? ' — ' + hintText() : ''), true); return true; }
  if (S.mode === 'test') { clickZone(z); renderParts(); return true; }
  if (S.mode === 'fix') { if (z === 'power') { S.log.length = 0; post(true); return true; } return fixTry('click:' + z); }
  // explore (owner, 2026-12-27: "make it possible to remove it in O'rganish too"): a click on the glass takes it off, onto the desk
  if (S.mode === 'explore' && z === 'panel') { setGlass(false); toast(U('glass_off')); labels(); need(); return true; }
  return false;
}
// the glass on the case, under the pointer and nearest of the case (owner, 2026-12-27: "why is it so difficult to remove the glass?
// Hover the glass too on all 3 pages, and when pressed on the glass remove it")
function glassAt(cx, cy) {
  if (!has('glass') || S.xray || !W.parts.case || !shown(W.parts.case)) return false;
  const h = pickAt(cx, cy, [W.parts.case]).find(h => h.object.visible && shown(h.object));
  return !!h && CASEGLASS.includes(h.object);
}
let GTAG = null, GLIT = false;
function glassHover(on, cx, cy) {
  if (on !== GLIT) { GLIT = on; glassM.color.set(on ? '#7cc8f5' : '#cfe0f0'); glassM.opacity = on ? .3 : .12; need(); }
  if (on && !GTAG) { GTAG = document.createElement('div'); GTAG.className = 'lb tag'; Object.assign(GTAG.style, { position: 'fixed', zIndex: 60, pointerEvents: 'none', borderLeftColor: HL.glass || '#38bdf8', transform: 'translate(14px, -50%)' }); document.body.appendChild(GTAG); }
  if (GTAG) { GTAG.style.display = on ? '' : 'none'; if (on) { GTAG.innerHTML = `<b><span class="dot" style="background:${HL.glass || '#38bdf8'}"></span>${esc((PART.glass ? PART.glass.ic + ' ' + tx(PART.glass.name) : '') )}</b><br><span>${esc(U('glass_click'))}</span>`; GTAG.style.left = cx + 'px'; GTAG.style.top = cy + 'px'; } }
}
// a click on the glass takes it off, in every mode; in the lesson it counts as the "open the case" step when that is still to do
function glassClick(cx, cy) {
  if (S.hold || !glassAt(cx, cy)) return false;
  glassHover(false);
  if (S.mode === 'learn' && lessonTry('click:panel')) return true;
  if (S.mode === 'test') { clickZone('panel'); renderParts(); return true; }
  setGlass(false); if (S.mode === 'explore') toast(U('glass_off')); labels(); renderParts(); need(); return true;
}
// explore: a click on the glass lying on the desk puts it back on the case
function glassBack(cx, cy) {
  if (S.mode !== 'explore' || has('glass') || !W.parts.glass || !W.parts.glass.visible || !pickAt(cx, cy, [W.parts.glass]).length) return false;
  setGlass(true); toast(U('glass_on')); labels(); need(); return true;
}
// drop a dragged part: in the lesson only an action that is due is accepted; in the test anywhere it fits
// the right place, not ready yet (owner, 2026-12-25: the processor over its socket said only "Not here"): say what is missing
function notReady(part, cx, cy) {
  const z = zoneHits(cx, cy, part, true)[0]; if (!z) return null;
  if (z === 'socket') return U('nr_socket'); if (z === 'cpu') return U('nr_cpu'); if (z === 'm2') { if (S.mode === 'fix' && !RP.ok) { RP.hint = true; fixPoint(); renderSteps(); } return U('nr_m2'); }
  if (['tray', 'case', 'bay', 'side'].includes(z) && has('glass')) return U('nr_glass');
  if (z === 'fanhdr') return U('nr_cool'); if (['atx24', 'eps', 'gpupwr'].includes(z) && !has('psu')) return U('nr_psu');
  if (/^(pcie|atx24|eps|fpanel|usb|hdaudio|sysfan|gpupwr)/.test(z) && !inCase()) return U('nr_case');
  return U('nr_any');
}
function tryPlace(part, cx, cy) {
  const zs = zoneHits(cx, cy, part);
  if (S.mode === 'learn') {
    for (const z of zs) if (lessonTry('place:' + part + '@' + z)) return true;
    const nr = !zs.length && notReady(part, cx, cy); toast(nr || (U('wrongspot') + (S.hints ? ' — ' + hintText() : '')), true); return false;
  }
  if (S.mode === 'fix') { const z = left(part) > 0 && zs.find(z => !occupied(z)); if (!z) { toast((!zs.length && notReady(part, cx, cy)) || U('wrongspot'), true); return false; } return fixTry('place:' + part + '@' + z); }
  if (S.mode !== 'test') return false;
  const z = left(part) > 0 && zs.find(z => z === 'cpu' ? !has(part) : !occupied(z));
  if (!z) { toast((!zs.length && notReady(part, cx, cy)) || U('wrongspot'), true); return false; }
  place(part, z); renderParts();
  if (!S.tCase && ['cpu', 'ssd', 'cool', 'cfan'].every(has) && ST.ram.length === 2) { S.tCase = true; toast(U('tocase')); setTimeout(() => fly(W.parts.case, 90), 700); }
  return true;
}
// the drag: a ghost card follows the pointer; over the scene the place it would go lights up (when hints are on)
let DZ = null, LASTC = { p: null, t: 0 };
$('plist').addEventListener('pointerdown', e => {
  const c = e.target.closest('.pt'); if (!c) return; const p = c.dataset.p;
  S.drag = { p, x: e.clientX, y: e.clientY, el: null }; try { c.setPointerCapture(e.pointerId); } catch (er) {}
});
$('plist').addEventListener('pointermove', e => {
  const d = S.drag; if (!d) return;
  if (!d.el && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) {
    if (S.mode === 'explore' || FIXED[d.p] || left(d.p) <= 0) return;
    d.el = document.createElement('div'); d.el.className = 'lb tag'; Object.assign(d.el.style, { position: 'fixed', zIndex: 60, pointerEvents: 'none', borderLeftColor: HL[d.p] || '#888' });
    d.el.innerHTML = `<b><span class="dot" style="background:${HL[d.p] || '#888'}"></span>${esc(PART[d.p].ic + ' ' + tx(PART[d.p].name))}</b>`; document.body.appendChild(d.el); syncCase(); }
  if (!d.el) return; d.el.style.left = e.clientX + 'px'; d.el.style.top = e.clientY + 'px';
  const zs = zoneHits(e.clientX, e.clientY, d.p), z = (S.mode === 'learn' && S.hints) ? zs[0] || null : null;
  if (z !== DZ) { DZ = z; need(); }
});
$('plist').addEventListener('pointerup', e => {
  const d = S.drag; if (!d) return; S.drag = null; DZ = null;
  if (d.el) { d.el.remove(); const b = R.domElement.getBoundingClientRect();
    if (e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom) tryPlace(d.p, e.clientX, e.clientY);
    syncCase(); renderParts(); return; }
  // a click on a card: show the part (it lights up in the scene) and its card in the inspector
  // in the lesson and the test a click takes the part into the hand: the next click on its place puts it there (owner, 2026-12-25:
  // "how do I put parts here?"); a second click on the card, or Esc, puts it back
  const now = performance.now(), dbl = LASTC.p === d.p && now - LASTC.t < 380; LASTC = dbl ? { p: null, t: 0 } : { p: d.p, t: now };
  if (dbl) {   // a double click: the part stays in the hand (the second click does not put it back) and the view flies to it
    if (S.mode !== 'explore' && !FIXED[d.p] && left(d.p) > 0 && S.hold !== d.p) holdPart(d.p, e);
    S.sel = d.p; renderTab(); focusPart(d.p); return; }
  if (S.mode !== 'explore' && !FIXED[d.p] && left(d.p) > 0) { holdPart(S.hold === d.p ? null : d.p, e); if (S.hold) { S.sel = d.p; renderTab(); } return; }
  S.sel = d.p; if (S.tab === 'log') S.tab = 'ov'; renderTabs(); renderTab(); renderParts(); syncCase();
  const o = W.parts[d.p], live = o && [].concat(o).some(x => shown(x));
  if (live) { setGlow('part', d.p); setTimeout(() => { if (!S.hover) setGlow(null); }, 1600); }
  else if (CAB[d.p]) { setGlow('part', d.p); setTimeout(() => { if (!S.hover) setGlow(null); }, 1600); }
  if (S.mode === 'learn' && left(d.p) > 0) toast(U('nodrag'));
});
addEventListener('keydown', e => { if (e.key === 'Escape') { S.card = null; holdPart(null); $('pop').style.display = 'none'; labels(); } });
// a right click puts the part in the hand back (owner, 2026-12-26: "I need to be able to cancel that by pressing the right mouse
// button"); a right drag still pans the view, so only a click that did not move counts
let rdown = null;
addEventListener('pointerdown', e => { if (e.button === 2) rdown = { x: e.clientX, y: e.clientY }; }, true);
addEventListener('pointerup', e => {   // on the release, not on contextmenu: Linux and macOS send that on the press, before a drag
  if (e.button !== 2 || !rdown) return; const still = Math.hypot(e.clientX - rdown.x, e.clientY - rdown.y) < 6; rdown = null;
  if (!S.hold || !still) return; const p = S.hold; holdPart(null); toast(PART[p].ic + ' ' + tx(PART[p].name) + ' ' + U('unhold'));
}, true);
addEventListener('contextmenu', e => { if (S.hold) e.preventDefault(); });
// the part in the hand: a tag follows the pointer; over the scene its place lights up (in the lesson, when hints are on)
let HOLD = null;
function holdPart(p, e) {
  S.hold = p || null; if (W.parts.glass && !has('glass')) W.parts.glass.visible = S.hold !== 'glass';   // taken from the desk
  if (HOLD) { if (HOLD.pd) HOLD.pd.remove(); HOLD.remove(); HOLD = null; } DZ = null; document.body.classList.remove('holding'); handDrop();
  if (p) { HOLD = document.createElement('div'); HOLD.className = 'lb tag hold'; Object.assign(HOLD.style, { position: 'fixed', zIndex: 60, pointerEvents: 'none', borderLeftColor: HL[p] || '#888' });
    HOLD.innerHTML = `<small>✋ ${esc(U('inhand'))}</small><b><span class="dot" style="background:${HL[p] || '#888'}"></span>${esc(tx(PART[p].name))}</b>`; document.body.appendChild(HOLD);
    handMake(p);
    document.body.classList.add('holding');
    if (e) { HOLD.style.left = e.clientX + 'px'; HOLD.style.top = e.clientY + 'px'; }
    toast(PART[p].ic + ' ' + tx(PART[p].name) + ' ' + U('hold'));
    // a touch board has no right button: a button puts the part back (owner, 2026-12-28: everything must work by touch)
    const pd = document.createElement('button'); pd.id = 'putdown'; pd.type = 'button'; pd.textContent = U('putdown');
    pd.onclick = ev => { ev.stopPropagation(); const q = S.hold; holdPart(null); if (q) toast(PART[q].ic + ' ' + tx(PART[q].name) + ' ' + U('unhold')); };
    HOLD.pd = pd; document.body.appendChild(pd); }
  syncCase(); renderParts(); need();
}
// the part in the hand is its real 3D model (owner, 2026-12-25: "not a picture, I want a real 3D model"): a copy of the part, turned
// as it will sit, hovers just above whatever the pointer is over and follows it; it never takes the clicks
let HAND = null; const HQ = new THREE.Quaternion();
function handMake(p) {
  handDrop(); const src = pvSource(p); if (!src) return; SC.updateMatrixWorld(true);
  const zid = Object.keys(W.zones).find(k => W.zones[k].accepts.includes(p)), par = zid && W.zones[zid].parent || src.parent || SC;
  const c = src.clone(true); c.position.set(0, 0, 0); if (p === 'glass') c.quaternion.identity();
  c.traverse(m => { m.visible = !(m.userData.zone || m.userData.feat); m.userData.noPick = true; m.raycast = () => {};
    if (m.isMesh && m.material) { m.material = [].concat(m.material).map(x => { const y = x.clone(); if (y.emissive) y.emissive.set('#000000'); return y; }); if (m.material.length === 1) m.material = m.material[0]; } });
  par.updateMatrixWorld(true); const pq = new THREE.Quaternion(); par.matrixWorld.decompose(V(), pq, V()); HQ.copy(pq); if (p !== 'glass') HQ.multiply(src.quaternion);   // the glass is held upright, as it will go on, not flat as it lies
  const ps = V(); par.matrixWorld.decompose(V(), new THREE.Quaternion(), ps);
  HAND = new THREE.Group(); HAND.add(c); HAND.quaternion.copy(HQ); HAND.scale.copy(ps).multiply(src.scale); c.scale.set(1, 1, 1);
  const bb = new THREE.Box3().setFromObject(c); c.position.sub(bb.getCenter(V())); HAND.userData.r = bb.getBoundingSphere(new THREE.Sphere()).radius * Math.max(ps.x, ps.y, ps.z) * Math.max(src.scale.x, src.scale.y, src.scale.z);
  HAND.visible = false; HAND.userData.noPick = true; SC.add(HAND); need();
}
function handDrop() { if (HAND) { SC.remove(HAND); HAND = null; need(); } }
function handMove(cx, cy) {
  if (!HAND) return; const objs = SC.children.filter(o => o !== HAND && o.isObject3D);
  const h = pickAt(cx, cy, objs).find(h => h.object.isMesh && shown(h.object) && !h.object.userData.zone && !h.object.userData.feat && !h.object.userData.noPick);
  const toCam = CAM.position.clone().sub(h ? h.point : CT.target).normalize();
  let at; if (h) at = h.point.clone().addScaledVector(toCam, HAND.userData.r * .8 + 1.2);
  else { const b = R.domElement.getBoundingClientRect(); PT.set((cx - b.left) / b.width * 2 - 1, -(cy - b.top) / b.height * 2 + 1); RC.setFromCamera(PT, CAM);
    at = RC.ray.at(CAM.position.distanceTo(CT.target) * .8, V()); }
  HAND.position.copy(at); HAND.visible = true; need();
}
addEventListener('pointermove', e => { if (!HOLD) return; HOLD.style.left = e.clientX + 'px'; HOLD.style.top = (e.clientY - 6) + 'px';
  const b = R.domElement.getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) { if (HAND) { HAND.visible = false; need(); } return; }
  handMove(e.clientX, e.clientY);
  const zs = zoneHits(e.clientX, e.clientY, S.hold), z = (S.mode === 'learn' && S.hints) ? zs[0] || null : null; if (z !== DZ) { DZ = z; need(); } });

// ---------- rendering the panels ----------
function renderTop() {
  $('sub').textContent = U('sub'); document.title = 'MatQalqon — ' + U('title');
  $('modes').innerHTML = [['learn', 'm_learn'], ['fix', 'm_fix'], ['test', 'm_test']].map(([m, k]) => `<button data-m="${m}" class="${S.mode === m ? 'on' : ''}">${esc(U(k))}</button>`).join('');
  const n = PC.steps.length, d = PC.steps.filter(s => S.done.has(s.id)).length;
  $('progT').textContent = S.mode === 'learn' ? U('steps2') + ' ' + d + '/' + n : S.mode === 'test' ? U('m_test') : U('m_fix') + ' ' + RP.fixed.size + '/' + PC.faults.length;
  $('progB').style.width = Math.round(d / n * 100) + '%';
  $('partsH').textContent = U('parts');
  const tip = $('tip'); tip.style.display = S.tip ? '' : 'none';
  tip.innerHTML = `<button class="x" title="${esc(U('close'))}">✕</button>${esc(S.mode === 'test' ? U('tintro') : S.mode === 'fix' ? U('fx_intro') : U('drag') + ' ' + U('hover'))}`;
  tip.querySelector('.x').onclick = () => { S.tip = false; save(); renderTop(); };
  $('tgL').title = U('lpanel'); $('tgR').title = U('rpanel');
}
function renderVc() {
  const h = $('vHint'); h.textContent = '💡 ' + U('hints'); h.className = 'w' + (S.hints && S.mode === 'learn' ? ' on' : ''); h.style.display = S.mode === 'learn' ? '' : 'none';
  const x = $('vXray'); x.textContent = '👁 ' + U('xray'); x.className = 'w' + (S.xray ? ' on' : ''); x.style.display = CASE.visible ? '' : 'none';
}
const ORDER = ['mb', 'cpu', 'ram', 'ssd', 'mount', 'paste', 'cool', 'cfan', 'case', 'stand', 'psu', 'c24', 'c8', 'cfp', 'cusb', 'cusbc', 'caud', 'csys', 'gpu', 'cg', 'glass', 'ac'];
function renderParts() {
  const want = S.mode === 'learn' && S.hints && curAct() && curAct().startsWith('place:') ? curAct().split(':')[1].split('@')[0] : null;
  const all = ORDER.map(k => PART[k]).filter(Boolean).concat(PC.parts.filter(p => !ORDER.includes(p.id)));
  const list = all.filter(p => S.mode !== 'test' || FIXED[p.id] || left(p.id) > 0);
  $('plist').innerHTML = list.map(p => { const n = FIXED[p.id] ? 0 : left(p.id), used = S.mode !== 'explore' && !FIXED[p.id] && n <= 0;
    return `<button class="pt${S.sel === p.id ? ' on' : ''}${want === p.id ? ' want' : ''}${used ? ' used' : ''}${S.hold === p.id ? ' held' : ''}" data-p="${p.id}"><span class="cl" style="background:${HL[p.id] || '#999'}"></span><span class="ic">${p.ic}</span>`
      + `<b>${esc(tx(p.name))}</b><span class="pr${p.price ? '' : ' z'}">${p.price ? (p.p0 ? '' : '≈') + money(p.price) : esc(U('free'))}</span>${COUNT[p.id] && n > 0 && S.mode !== 'explore' ? `<span class="n">×${n}</span>` : ''}</button>`; }).join('')
    || `<p style="color:var(--mut);font-size:13px;padding:6px">${esc(U('used'))}</p>`;
  // the part the step needs scrolls into sight in the list (owner, 2026-12-26: the glass card was far off to the side)
  if (want && want !== S.lastWant) { const L = $('plist'), c = L.querySelector(`[data-p="${want}"]`);
    if (c) { const r = c.getBoundingClientRect(), b = L.getBoundingClientRect(); if (r.left < b.left || r.right > b.right) L.scrollBy({ left: r.left - b.left - (b.width - r.width) / 2, behavior: 'smooth' }); } }
  S.lastWant = want;
  const tot = PC.parts.reduce((a, p) => a + p.price, 0);
  $('partsN').textContent = S.mode === 'test' ? list.filter(p => !FIXED[p.id]).length + '' : PC.parts.length + '';
  $('total').innerHTML = `<b>${esc(U('total'))} <span>≈${money(tot)}</span></b>${esc(U('pnote'))}`;
}
// the left sidebar: the lesson steps (the open one expanded), the test's Complete button, or the explore list
function renderSteps() {
  const el = $('slist'), ft = $('sfoot'); $('stepsH').textContent = S.mode === 'learn' ? U('steps2') : S.mode === 'test' ? U('m_test') : U('m_fix');
  $('sReset').style.display = S.mode === 'learn' ? '' : 'none'; $('sReset').textContent = '↺ ' + U('restart');
  if (S.mode === 'learn') {
    const n = PC.steps.length; $('stepsN').textContent = PC.steps.filter(stepDone).length + '/' + n;
    el.innerHTML = PC.steps.map((s, i) => { const on = i === S.step, ok = stepDone(s), lock = !unlocked(s), pg = progOf(s);
      let body = '';
      if (on) { const look = s.acts[0] === 'look';
        body = `<div class="bd"><p>${esc(tx(s.d))}</p><div class="k">${esc(U('how'))}</div><ol>${s.how.map((h, j) => `<li class="${look ? 'tip' : j < pg || ok ? 'ok' : j === pg ? 'cur' : ''}">${esc(tx(h))}</li>`).join('')}</ol>`
          + `<div class="row"><button class="sec" data-prev="1" ${i ? '' : 'disabled'}>‹</button>${look && !ok ? `<button data-look="1">✓ ${esc(U('done'))}</button>` : ''}${i === n - 1 && ok ? `<button data-show="1">${SHOW ? '■ ' + esc(U('sh_stop')) : '▶ ' + esc(U('sh_btn'))}</button>` : ''}<button data-next="1" ${i < n - 1 ? '' : 'disabled'}>${esc(U('next'))} ›</button></div></div>`; }
      return `<div class="si${on ? ' on' : ''}${ok ? ' ok' : ''}${lock ? ' lock' : ''}" data-s="${i}"><button class="hd"><em>${String(i + 1).padStart(2, '0')}</em><span class="i">${s.ic}</span><b>${esc(tx(s.t))}</b><span class="st">${ok ? '✓' : lock ? '🔒' : pg ? pg + '/' + s.acts.length : ''}</span></button>${body}</div>`; }).join('');
    ft.innerHTML = ''; ft.style.display = 'none'; return;
  }
  $('stepsN').textContent = ''; ft.style.display = '';
  if (S.mode === 'test') { el.innerHTML = `<p style="font-size:13.5px;line-height:1.5;color:#3a3f4b;margin:4px 6px">${esc(U('tintro'))}</p>`; ft.innerHTML = `<button class="cbtn" id="done">${esc(U('complete'))}</button>`; $('done').onclick = () => complete(); return; }
  // Ta'mirlash (Repair): the list of faults, the open one with its signs, a hint and, once fixed, why
  const F = PC.faults[RP.i], n = PC.faults.length;
  $('stepsN').textContent = RP.fixed.size + '/' + n;
  el.innerHTML = PC.faults.map((f, i) => { const on = i === RP.i, ok = RP.fixed.has(f.id);
    let body = '';
    if (on) body = `<div class="bd"><div class="k">${esc(U('fx_sym'))}</div><p>${esc(tx(f.sym))}</p>`
      + (RP.ok ? `<div class="k">✅ ${esc(U('fx_ok'))}</div><p>${esc(tx(f.why))}</p>` : (RP.hint ? `<div class="k fxk">💡 ${esc(U('fx_hint'))}</div><p class="fxh">${esc(tx(f.hint))}</p>` : '')
        + (RP.how ? `<div class="k fxk">🛠 ${esc(U('fx_how'))}</div><ol class="fxs">${f.fix.map(t => `<li>${esc(tx(t))}</li>`).join('')}</ol>` : ''))
      + `<div class="row">${RP.ok ? '' : !RP.hint ? `<button class="sec" data-fxh="1">💡 ${esc(U('fx_hint'))}</button>` : `<button class="sec" data-fxs="1"${RP.how ? ' disabled' : ''}>🛠 ${esc(U('fx_how'))}</button>`}${RP.ok ? '' : `<button class="sec" data-fxp="1">⏻ ${esc(U('fx_retry'))}</button>`}`
      + `<button data-fxn="1"${i < n - 1 || !RP.ok ? '' : ' disabled'}>${esc(U('fx_next'))} ›</button></div></div>`;
    return `<div class="si${on ? ' on' : ''}${ok ? ' ok' : ''}" data-fx="${i}"><button class="hd"><em>${String(i + 1).padStart(2, '0')}</em><span class="i">${ok ? f.ic : '🔧'}</span><b>${esc(U('fx_case'))} ${i + 1}</b><span class="st">${ok ? '✓' : ''}</span></button>${body}</div>`; }).join('');
  ft.innerHTML = esc(RP.fixed.size === n ? '🏆 ' + U('fx_all') : U('fx_intro'));
}
$('slist').addEventListener('click', e => {
  const b = e.target;
  if (b.closest('[data-show]')) return SHOW ? stopShow() : startShow();
  if (S.mode === 'fix') {
    if (b.closest('[data-fxh]')) { RP.hint = true; fixPoint(); return renderSteps(); }
    if (b.closest('[data-fxs]')) { RP.how = true; fixPoint(); return renderSteps(); }
    if (b.closest('[data-fxp]')) { S.log.length = 0; post(true); return; }
    if (b.closest('[data-fxn]')) return fixOpen((RP.i + 1) % PC.faults.length);
    const h = b.closest('.si .hd'); if (h) { const i = +h.parentElement.dataset.fx; if (i !== RP.i) fixOpen(i); }
    return;
  }
  if (b.closest('[data-prev]')) return openStep(S.step - 1);
  if (b.closest('[data-next]')) return openStep(S.step + 1);
  if (b.closest('[data-look]')) { const s = curStep(); S.prog[s.id] = 1; S.done.add(s.id); save(); toast('✓ ' + tx(s.t));
    if (PC.steps.every(t => S.done.has(t.id))) { renderSteps(); return startShow(); }
    return openStep(Math.min(S.step + 1, PC.steps.length - 1)); }
  const xp = b.closest('[data-xp]'), xf = b.closest('[data-xf]');
  if (xp) { const k = xp.dataset.xp, o = [].concat(W.parts[k])[0]; SC.updateMatrixWorld(true); S.sel = k; S.card = { kind: 'part', id: k, at: new THREE.Box3().setFromObject(o).getCenter(V()) };
    if (k !== 'case' && !S.xray) setXray(true); fly(o, { case: 90, mb: 46, psu: 46, gpu: 50, cool: 34 }[k] || 26); renderTabs(); renderTab(); renderSteps(); labels(); return; }
  if (xf) { const k = xf.dataset.xf, bx = W.feat.find(f => f.userData.feat === k); SC.updateMatrixWorld(true); S.card = { kind: 'feat', id: k, at: bx.getWorldPosition(V()) };
    if (bx.parent !== CASE && !S.xray) setXray(true); fly(bx, 30); setGlow('feat', k); renderSteps(); labels(); return; }
  const si = b.closest('.si .hd'); if (si) { const i = +si.parentElement.dataset.s; if (i !== S.step) openStep(i); }
});
$('sReset').onclick = () => { S.prog = {}; S.hist = []; S.done = new Set(); S.step = 0; save(); resetWorld(); S.log.length = 0; openStep(0); };
function renderTabs() { $('tabs').innerHTML = [['ov', 'what'], ['sp', 'specs'], ['log', 'log']].map(([k, l]) => `<button data-t="${k}" class="${S.tab === k ? 'on' : ''}">${esc(U(l))}</button>`).join(''); }
function renderTab() {
  const el = $('tab');
  if (S.tab === 'log') { el.innerHTML = `<div id="log">${S.log.map(([s, c]) => `<div class="${c}">${esc(typeof s === 'function' ? s() : s)}</div>`).join('') || '<span class="mu">&gt; _</span>'}</div>`; el.scrollTop = el.scrollHeight; return; }
  const p = PART[S.sel] || PART.mb;
  if (S.tab === 'ov') { el.innerHTML = `<h3>${p.ic} ${esc(tx(p.name))}</h3><div class="md">${esc(tx(p.model))}</div>`
    + `<div class="price"><b>${p.price ? money(p.price) : '—'}</b><span>${esc(p.price ? (p.p0 ? U('launch') : U('approx')) : U('free'))}</span></div><p>${esc(tx(p.what))}</p>`
    + `<div class="pvw${PV.on ? '' : ' off'}"><div class="pvh"><b>🧊 ${esc(U('v3d'))}</b><small>${esc(U('v3dh'))}</small><button id="pvT" title="${esc(U('v3d'))}">${PV.on ? '✕' : '▸'}</button></div><div id="pv"></div></div>`
    + `<div class="note">${esc(U('pnote'))}</div>`;
    $('pvT').onclick = () => { PV.on = !PV.on; try { localStorage.setItem('matqalqon-pc-3d', PV.on ? '1' : '0'); } catch (e) {} renderTab(); };
    pvShow(PV.on ? (PART[S.sel] ? S.sel : 'mb') : null); return; }
  pvShow(null);
  el.innerHTML = `<h3>${p.ic} ${esc(tx(p.name))}</h3><div class="md">${esc(tx(p.model))}</div><ul>${p.specs.map(s => `<li>${esc(tx(s))}</li>`).join('')}</ul><div class="note">${esc(U('sources'))}</div>`;
}
// ---------- the chosen part in 3D in the right panel (owner, 2026-12-25: "fit 3D models of those parts in the right sidebar"):
// a copy of the part as it is in the scene, turning slowly; drag to turn it, scroll to zoom; ✕ turns the view off (remembered)
const PV = { on: (() => { try { return localStorage.getItem('matqalqon-pc-3d') !== '0'; } catch (e) { return true; } })(), id: null, obj: null, r: null };
function pvInit() {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.toneMapping = THREE.NeutralToneMapping;
  const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#ffffff', '#e4e6e2', 1.3)); sc.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture; const k = new THREE.DirectionalLight('#ffffff', 1.6); k.position.set(3, 5, 4); sc.add(k);
  const cam = new THREE.PerspectiveCamera(28, 1, .1, 1000), ct = new OrbitControls(cam, r.domElement);
  ct.enableDamping = true; ct.enablePan = false; ct.autoRotate = true; ct.autoRotateSpeed = 1.6; if (window.MQ360) MQ360(ct);   // turns over too (app/web/turn360.js)
  Object.assign(PV, { r, sc, cam, ct, fx: { render: (s, c) => r.render(s, c) } });
  const tick = () => { requestAnimationFrame(tick); const box = r.domElement.parentElement; if (!PV.obj || !box || !document.body.contains(box) || document.body.classList.contains('noR')) return;
    const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; if (r.domElement.width !== Math.round(w * r.getPixelRatio()) || r.domElement.height !== Math.round(h * r.getPixelRatio())) { r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    ct.update(); PV.fx.render(sc, cam); };
  tick();
}
// a flat part (the processor, a disk, a memory stick) is seen face-on and a little from the side, never edge-on
function pvDir(bb) { const s = bb.getSize(V()), a = ['x', 'y', 'z'].sort((p, q) => s[p] - s[q])[0], d = V(.5, .42, .5); d[a] = s[a] < .5 * Math.max(s.x, s.y, s.z) ? 1.25 : .9; return d.normalize(); }
function pvSource(id) { const o = W.parts[id]; if (o) return [].concat(o)[0]; if (CAB[id]) return CAB[id][0]; return null; }
function pvShow(id) {
  const box = $('pv'); if (!id || !box) { if (PV.obj) { PV.sc.remove(PV.obj); PV.obj = null; PV.id = null; } return; }
  if (!PV.r) pvInit(); box.appendChild(PV.r.domElement);
  if (PV.id === id && PV.obj) return; if (PV.obj) PV.sc.remove(PV.obj);
  const src = pvSource(id); PV.id = id; PV.obj = null; const wrap = box.closest('.pvw'); if (!src) { if (wrap) wrap.style.display = 'none'; return; } if (wrap) wrap.style.display = '';
  SC.updateMatrixWorld(true); const c = src.clone(true), q = new THREE.Quaternion(); src.matrixWorld.decompose(V(), q, V());
  c.position.set(0, 0, 0); c.quaternion.copy(q); c.scale.setScalar(src.matrixWorld.getMaxScaleOnAxis() / (c.parent ? 1 : 1) || 1); c.visible = true;
  c.traverse(m => { m.visible = !(m.userData.zone || m.userData.feat); if (m.isMesh && m.material) { m.material = m.material.clone(); if (m.material.emissive && !W.rgb.includes(m.material)) { m.material.emissive.set('#000000'); } if (m.material.transparent && m.material.opacity < .5 && !m.userData.keepMat) { m.material.opacity = 1; m.material.transparent = false; m.material.depthWrite = true; } } });
  const g = new THREE.Group(); g.add(c); g.updateMatrixWorld(true); const bb = new THREE.Box3(); c.traverse(m => { if (m.isMesh && m.visible) bb.expandByObject(m); });
  const ctr = bb.getCenter(V()), rad = bb.getBoundingSphere(new THREE.Sphere()).radius || 1; c.position.sub(ctr); g.scale.setScalar(1 / rad);
  PV.sc.add(g); PV.obj = g; window.MQ360 && MQ360.level(PV.ct); PV.cam.position.copy(pvDir(bb)).multiplyScalar(4.1); PV.ct.target.set(0, 0, 0); PV.ct.minDistance = 1.4; PV.ct.maxDistance = 7; PV.ct.update();
}
function renderAll() { syncCase(); renderTop(); renderParts(); renderSteps(); renderTabs(); renderTab(); renderVc(); labels(); resize(); }
$('modes').onclick = e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); };
$('tabs').onclick = e => { const b = e.target.closest('button'); if (b) { S.tab = b.dataset.t; renderTabs(); renderTab(); } };
$('vIn').onclick = () => zoomBy(.8); $('vOut').onclick = () => zoomBy(1.25);
// the arrows in the view bar: held, the view keeps moving smoothly (a phone has no arrow keys)
[['vL', -1, 0], ['vU', 0, 1], ['vD', 0, -1], ['vR', 1, 0]].forEach(([id, dx, dy]) => {
  const b = $(id), stop = () => { b.classList.remove('on'); NAV && NAV.release(id); };
  b.title = U('pan'); b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.add('on'); NAV && NAV.hold(dx, dy, id); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => b.addEventListener(t, stop));
});
$('vHome').onclick = () => homeView();
$('vHint').onclick = () => { S.hints = !S.hints; save(); renderVc(); renderParts(); labels(); };
$('vXray').onclick = () => setXray(!S.xray);
$('tgL').onclick = () => { document.body.classList.toggle('noL'); setTimeout(resize, 280); };
$('tgR').onclick = () => { document.body.classList.toggle('noR'); setTimeout(resize, 280); };
function zoomBy(f) { const d = CAM.position.clone().sub(CT.target), n = clamp(d.length() * f, CT.minDistance, CT.maxDistance); CAM.position.copy(CT.target).addScaledVector(d.normalize(), n); need(); }

// the lesson world is rebuilt from the saved actions; the test starts from a closed, empty case; explore shows the built PC
function lessonWorld() { resetWorld(); S.hist.forEach(a => act(a, true)); S.log.length = 0; if (S.done.has('boot')) boot(true); }
function setMode(m) {
  S.mode = m; S.log.length = 0; if (S.hold) holdPart(null); S.hover = null; setGlow(null); $('res').style.display = 'none'; S.hover = null; S.card = null; setGlow(null); if (S.xray) setXray(false);
  try { history.replaceState(null, '', '#' + m); } catch (e) {}
  stopShow();
  if (m === 'fix') { fixWorld(); return; }
  if (m === 'learn') { lessonWorld(); log('[..] ' + tx(curStep().t), 'mu'); renderAll(); return focusAct(true); }
  resetWorld();
  if (m === 'explore') { setGlass(false, true); allActs().forEach(a => act(a, true)); S.log.length = 0; boot(true); S.sel = 'mb'; S.tab = 'ov'; renderAll(); fly(W.parts.case, 96, true); return; }
  if (m === 'test') { S.tab = 'log'; log(() => '> ' + U('tintro'), 'mu'); }
  S.tCase = false; holdPart(null); renderAll(); if (m === 'test') fly(W.parts.mb, 74, true);
}
function complete() {
  const r = results(), n = r.filter(x => x.ok).length, good = post(false);
  $('resB').innerHTML = `<h2>${esc(U('result'))}: ${esc(good ? U('boot') : U('noboot'))}</h2><div class="sc">${n}/${r.length}</div><div style="color:var(--mut);font-size:13px">${esc(U('score'))}</div>`
    + `<ul>${r.map(x => `<li class="${x.ok ? '' : 'bad'}">${x.ok ? '✅' : '❌'} ${esc(x.t)}</li>`).join('')}</ul><div class="row"><button class="sec" id="rClose">✕</button><button id="rAgain">${esc(U('again'))}</button></div>`;
  $('res').style.display = 'grid'; $('rClose').onclick = () => $('res').style.display = 'none'; $('rAgain').onclick = () => setMode('test');
  S.tab = 'log'; renderTabs(); renderTab();
  try { localStorage.setItem('matqalqon-pct', n + '/' + r.length); } catch (e) {}
}

// ---------- Ta'mirlash (Repair, owner 2026-12-29, MAT-26) ----------
// the built PC with one fault (content/computer/pc.py FAULTS): every lesson action but the fault's, the glass off, then the power
// button; the POST log and the card show the signs, and only the fault's own actions are taken
const RP = { i: 0, rem: [], fixed: new Set(), ok: false, hint: false };
try { const d = JSON.parse(localStorage.getItem('matqalqon-pcfix') || '{}'); if (Array.isArray(d.fixed)) RP.fixed = new Set(d.fixed); if (d.i > 0 && d.i < PC.faults.length) RP.i = d.i; } catch (e) {}
const fxSave = () => { try { localStorage.setItem('matqalqon-pcfix', JSON.stringify({ fixed: [...RP.fixed], i: RP.i })); } catch (e) {} };
function fixWorld() {
  const F = PC.faults[RP.i]; resetWorld(); RP.rem = F.acts.slice(); RP.ok = false; RP.hint = false; RP.how = false;
  const skip = F.acts.concat(['place:glass@side', 'click:power']);
  allActs().forEach(a => { const k = skip.indexOf(a); if (k >= 0) skip.splice(k, 1); else act(a, true); });
  S.log.length = 0; S.tab = 'log'; S.sel = 'mb'; renderAll(); fly(W.parts.case, 96, true);
  setTimeout(() => { if (S.mode === 'fix' && !RP.ok) post(true); }, 500);
}
// a hint shows the place in the scene too: the view flies to it (the case see-through when it is inside) and it pulses, with the arrow
function fixZone() { const a = RP.rem[0]; return a ? a.split(':')[1].split('@').pop() : null; }
function fixPoint() { const z = fixZone(); if (!z || !W.zones[z]) return; const bx = W.zones[z].box;
  if (bx.parent !== CASE && !S.xray && !['psusw', 'inlet', 'power'].includes(z)) setXray(true); fly(bx, z === 'psusw' ? 40 : 30); need(); }
function fixOpen(i) { RP.i = i; fxSave(); fixWorld(); }
function fixTry(a) {
  if (RP.ok) { toast(U('fx_done')); return true; }
  const k = RP.rem.indexOf(a); if (k < 0) { toast(U('fx_no'), true); return true; }
  RP.rem.splice(k, 1); act(a); renderParts(); need();
  if (!RP.rem.length) { RP.ok = true; RP.fixed.add(PC.faults[RP.i].id); fxSave();
    setTimeout(() => { S.log.length = 0; post(true); renderTop(); renderSteps(); toast('✅ ' + U('fx_ok')); }, 700); }
  renderSteps(); return true;
}

// ---------- the show at the end of the lesson (owner 2026-12-29: "in the end they will see how the case is working") ----------
// six scenes: the mains to the power supply, the power wires, the data path, the air through the case, the cooler, all running
const SHOWS = [
  { p: 'psu', d: 60, t: { uz: "⚡ Blok pitaniya rozetkadagi 220 V o'zgaruvchan tokni 12 V, 5 V va 3,3 V o'zgarmas tokka aylantiradi.", ru: '⚡ Блок питания превращает переменный ток 220 В из розетки в постоянный 12 В, 5 В и 3,3 В.', en: '⚡ The power supply turns the 220 V alternating current from the socket into 12 V, 5 V and 3.3 V direct current.' } },
  { p: 'c24', glow: ['c24', 'c8', 'cg'], d: 80, t: { uz: "🔌 Simlar tokni tarqatadi: 24 kontaktli sim platani, 8 kontaktli sim protsessorni, alohida sim videokartani quvvatlaydi.", ru: '🔌 Кабели разносят ток: 24-контактный питает плату, 8-контактный — процессор, отдельный — видеокарту.', en: '🔌 The cables carry the power: the 24-pin feeds the board, the 8-pin the processor, its own cable the graphics card.' } },
  { p: 'ssd', glow: ['ssd', 'ram', 'cpu', 'gpu'], d: 46, t: { uz: "💾 Dastur diskdan (SSD) operativ xotiraga (RAM) yuklanadi, protsessor uni bajaradi, videokarta natijani ekranga chizadi.", ru: '💾 Программа загружается с диска (SSD) в оперативную память (RAM), процессор её выполняет, видеокарта рисует результат на экране.', en: '💾 A program loads from the drive (SSD) into memory (RAM), the processor runs it and the graphics card draws the result on the screen.' } },
  { p: 'case', air: true, d: 100, t: { uz: "🌬 Old ventilyatorlar sovuq havoni ichkariga tortadi; qizigan havo orqa va yuqori panjaralardan chiqib ketadi.", ru: '🌬 Передние вентиляторы втягивают холодный воздух; нагретый воздух выходит через заднюю и верхнюю решётки.', en: '🌬 The front fans pull cool air in; the warmed air leaves through the rear and top grilles.' } },
  { p: 'cool', air: true, d: 40, t: { uz: "🌀 Termopasta protsessor issiqligini radiatorga uzatadi, kuller ventilyatori uni havoga haydaydi.", ru: '🌀 Термопаста передаёт тепло процессора радиатору, вентилятор кулера уносит его в воздух.', en: "🌀 The thermal paste passes the processor's heat to the heatsink, and the cooler fan blows it into the air." } },
  { p: 'case', air: true, d: 110, t: { uz: "✅ Kompyuter yig'ildi va ishlayapti!", ru: '✅ Компьютер собран и работает!', en: '✅ The computer is built and running!' } },
];
let SHOW = null, AIR = null;
function airInit() {
  const N = 320, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.PointsMaterial({ size: 2.1, vertexColors: true, transparent: true, opacity: .85, depthWrite: false, toneMapped: false });
  m.userData.outlineParameters = NOLINE;
  AIR = new THREE.Points(g, m); AIR.frustumCulled = false; AIR.userData.noPick = 1; AIR.visible = false; SC.add(AIR);
  AIR.userData.v = Array.from({ length: N }, () => airSpawn({}, true));
}
// the case runs from x = -23 (front, three intake fans) to x = -68 (rear); the air drifts up as it warms
function airSpawn(o, any) { const B = new THREE.Box3().setFromObject(W.parts.case); o.x = B.max.x + 1 - (any ? Math.random() * (B.max.x - B.min.x) : 0); o.y = B.min.y + 6 + Math.random() * (B.max.y - B.min.y - 12);
  o.z = B.min.z + 3 + Math.random() * (B.max.z - B.min.z - 6); o.s = 14 + Math.random() * 10; o.x0 = B.max.x; o.x1 = B.min.x; o.top = B.max.y; return o; }
function airTick(dt) {
  const P = AIR.geometry.attributes.position, C = AIR.geometry.attributes.color, c0 = new THREE.Color('#38bdf8'), c1 = new THREE.Color('#f97316'), c = new THREE.Color();
  AIR.userData.v.forEach((o, i) => { o.x -= o.s * dt; const u = clamp((o.x0 - o.x) / (o.x0 - o.x1), 0, 1); o.y += dt * (2 + 10 * u * u);
    if (o.x < o.x1 - 3 || o.y > o.top + 4) airSpawn(o, false);
    P.setXYZ(i, o.x, o.y, o.z); c.copy(c0).lerp(c1, u); C.setXYZ(i, c.r, c.g, c.b); });
  P.needsUpdate = true; C.needsUpdate = true;
}
let SHCAP = null;
function startShow() {
  // the whole PC, built and running (the lesson's own world comes back when the show ends)
  resetWorld(); allActs().forEach(a => a !== 'click:power' && a !== 'place:glass@side' && act(a, true)); S.log.length = 0; boot(true); syncCase();
  if (!AIR) airInit(); if (S.xray) setXray(false);   // the side panel lies on the desk: the inside is in plain sight
  SHOW = { k: -1, t0: 0 }; if (!SHCAP) { SHCAP = document.createElement('div'); SHCAP.className = 'shcap'; host.appendChild(SHCAP); }
  SHCAP.style.display = ''; showScene(0); renderSteps();
}
function showScene(k) {
  SHOW.k = k; SHOW.t0 = performance.now(); const sc = SHOWS[k], o = W.parts[sc.p];
  SHCAP.innerHTML = `<b>${k + 1}/${SHOWS.length}</b> ${esc(tx(sc.t))}`; AIR.visible = !!sc.air;
  if (o) fly([].concat(o)[0], sc.d); SHOW.g = sc.glow ? 0 : -1; setGlow('part', sc.glow ? sc.glow[0] : sc.p);
}
function tickShow(now, dt) {
  if (AIR && AIR.visible) airTick(dt);
  const sc = SHOWS[SHOW.k], t = now - SHOW.t0;
  if (sc.glow) { const g = Math.min(sc.glow.length - 1, Math.floor(t / 1500)); if (g !== SHOW.g) { SHOW.g = g; setGlow('part', sc.glow[g]); } }
  if (t > 6500) { if (SHOW.k + 1 < SHOWS.length) showScene(SHOW.k + 1); else if (t > 9000) stopShow(); }
}
function stopShow() {
  if (!SHOW) return; SHOW = null; if (AIR) AIR.visible = false; if (SHCAP) SHCAP.style.display = 'none'; setGlow(null); need();
  if (S.mode === 'learn') { lessonWorld(); renderAll(); syncCase(); }
}

// ---------- loop ----------
// two kinds of change: the scene (parts moved, so the shadows are redrawn) and only the view (the camera turned: the same shadows)
let dirty = true, sceneDirty = true, camT = -1e9, lastMv = false, OBJBOX = null;
function need() { dirty = true; sceneDirty = true; OBJBOX = null; }
CT.addEventListener('change', () => { dirty = true; camT = performance.now(); if (S.mode !== 'test' && !!S.rear !== rearView()) labels(); });   // the rear names show when the view turns to the back
function resize() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; R.setSize(w, h, false); CAM.aspect = w / h; CAM.updateProjectionMatrix(); need(); }
new ResizeObserver(resize).observe(host);
let last = performance.now();
function loop(now) {
  requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (W.anim.length) { for (const a of W.anim.slice()) { const t = clamp((now - a.t0) / a.dur, 0, 1); a.fn(t); if (t >= 1) { W.anim.splice(W.anim.indexOf(a), 1); a.done && a.done(); } } need(); }
  CT.update();
  // the lesson target pulses (when hints are on); while dragging, the place under the pointer
  const a = S.mode === 'learn' && S.hints ? curAct() : null, z = DZ || (a && a !== 'look' ? a.split(':')[1].split('@').pop() : null) || (S.mode === 'fix' && RP.hint && !RP.ok ? fixZone() : null), k = .5 + .5 * Math.sin(now / 260);
  if (z || ARROW.visible) {
    for (const [id, Z] of Object.entries(W.zones)) { const on = id === z; Z.box.material.opacity = on && !Z.flat ? .12 + .14 * k : 0; Z.edges.material.opacity = on ? .55 + .45 * k : 0; }
    ARROW.visible = !!z && shown(W.zones[z].box.parent); if (ARROW.visible) { const p = zw(z); ARROW.position.copy(p).add(V(0, 5 + 1.2 * k, 0)); } dirty = true; }   // a pulse: no shadow redraw
  { const cs = S.sel === 'cool' && shown(W.parts.cool);   // the chosen cooler's fans turn slowly (only fans, no heat or air marks: owner, 2026-12-28)
    if (cs && !(ST && ST.booted)) { W.fans.forEach(f => { if (W.parts.cool.getObjectById(f.id)) f.rotation.z += dt * 6; }); dirty = true; } }
  if (SHOW) { tickShow(now, dt); need(); }
  if (ST && ST.booted) { W.fans.forEach(f => f.rotation[f.userData.ax] += dt * 14); const h = (now / 4000) % 1; W.rgb.forEach(m => m.emissive.setHSL(h, .8, .55)); rgbFans(now / 1000); dirty = true; }   // spinning fans and colours: the shadows stay
  // moving: the view turned in the last 150 ms, or something animates every frame (the show, a running PC); then the cheap pass
  const mv = now - camT < 150 || !!SHOW || !!(ST && ST.booted) || W.anim.length > 0;
  if (!dirty && lastMv && !mv) dirty = true;   // the view came to rest: one full frame with the soft contact shading
  // the click boxes and hover boxes (79, each with an outline) are see-through until lit: drawing them cost two draw calls
  // each on every frame for nothing (owner, 2026-12-31: "app again is not smooth"); a box that shows nothing is skipped
  // (material.visible only stops the drawing; clicks still find it)
  if (dirty) { for (const b of W.hit.concat(W.feat)) { b.material.visible = b.material.opacity > .001; const e = b.userData.edges || (b.children[0] && b.children[0].isLineSegments ? b.children[0] : null); if (e) e.material.visible = e.material.opacity > .001; } }
  if (dirty) { if (sceneDirty) { R.shadowMap.needsUpdate = true; sceneDirty = false; } FX.render(SC, CAM, mv); lastMv = mv; placeLabels(); sheetHud(); dirty = false; }
}
// the datasheet frame on the stage (owner's video, 2026-12-29): the figure caption bottom left, the camera readout bottom right
const HOMED = HOME.pos.distanceTo(HOME.tgt);
function sheetHud() {
  const d = CAM.position.clone().sub(CT.target), r = d.length() || 1;
  const az = (Math.round(THREE.MathUtils.radToDeg(Math.atan2(d.x, d.z))) + 360) % 360, el = Math.round(THREE.MathUtils.radToDeg(Math.asin(d.y / r)));
  const ro = $('azel'); if (ro) ro.textContent = `AZ ${az}°   EL ${el}°   ZOOM ${(HOMED / r).toFixed(1)}x`;
  const fg = $('fig'); if (!fg) return;
  const st = document.querySelector('.si.on'), sb = st && st.querySelector('b'), n = st && st.querySelector('em');
  const sel = S.sel && W.parts && document.querySelector('#tab h3');
  const t = sel ? sel.textContent.replace(/^\S+\s/, '') : sb ? sb.textContent : '';
  const k = 'FIG. ' + (n ? n.textContent : '01'); if (fg.dataset.k !== k + t) { fg.dataset.k = k + t; fg.querySelector('small').textContent = k; fg.querySelector('b').textContent = t; fg.style.display = t ? '' : 'none'; }
}
const ARROW = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3.8, 24), realMat({ color: '#f0a020', gradientMap: GRAD })); ARROW.rotation.x = Math.PI; ARROW.visible = false; SC.add(ARROW);

// ---------- start ----------
// the loading screen: the PC builder's own animation from app/web/loader.js (a motherboard builds itself); its bar counts the 7 models
if (window.MQLOAD) MQLOAD.mount($('load'), 'pc'); else $('load').textContent = U('loading');
let LOADED = 0; const loadTick = () => { LOADED++; if (window.MQLOAD) MQLOAD.set(LOADED / 7, $('load')); };
langBar(() => { renderAll(); });
try {
  await build(); ST = fresh(); resetWorld();
  // warm up before the loading screen goes (MAT-26): textures go to the GPU one per frame and the shaders compile in the
  // background, so the first frames after loading do not freeze the page
  { const seen = new Set(); SC.traverse(o => { if (!o.material) return; (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { for (const k in m) { const t = m[k]; if (t && t.isTexture && !seen.has(t)) seen.add(t); } }); });
    for (const t of seen) { R.initTexture(t); await new Promise(r => requestAnimationFrame(r)); }
    // every part's shader, the hidden ones too (they show up later in the lesson)
    const hid = []; SC.traverse(o => { if (!o.visible) { hid.push(o); o.visible = true; } });
    try { await R.compileAsync(SC, CAM); } catch (e) {} hid.forEach(o => o.visible = false); }
  $('load').style.display = 'none';
  const h = (location.hash || '').slice(1); setMode(['fix', 'learn', 'test'].includes(h) ? h : 'learn');
  window.MQPCX = { R, FX, S, get ST() { return ST; }, W, PC, RP, fixTry, fixOpen, startShow, stopShow, get SHOW() { return SHOW; }, place, act, openStep, setMode, complete, results, zw, CAM, CT, tryPlace, tryClick, lessonTry, need, setXray, thingAt, fly, labels, renderAll, CASE, BOARD, bl, setGlow, pickAt, boot, THREE };
} catch (e) { console.error(e); $('load').textContent = '3D: ' + (e && e.message || e); }
requestAnimationFrame(loop);
