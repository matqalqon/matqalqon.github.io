"""The home page's subject icons, rendered from the project's own 3D models (owner, 2026-12-25: the emoji icons "look very simple
and amateur"; "use better 3D models").

    python3 build/build_site.py && python3 tools/icon/subjects.py

Each icon is a 3D render on a transparent background, 192 x 192 pixels (shown at about 48 px, so sharp on 2x and 3x screens):
  math  a surface z = sin(x) cos(y), the kind of graph the maths scenes draw (made here from the formula);
  bio   the DNA model of the cells page (bio/detail/c_dna.js);
  hist  the Kalon minaret of Bukhara (hist/m/kalon.js);
  phys  the compass (hist/m/compass.js): a magnet needle, the subject of the magnetism lectures;
  comp  the assembled PC of the PC builder (pc.html, explore mode, see-through case), rendered in its own page.
The models are CC BY and already credited in their folders' LICENSE.md. Writes app/icons/<id>.png (for looking at) and
app/subject_icons.js (WebP data URLs, inlined into index.html by build/build_site.py; the page stays one file)."""
import asyncio, base64, io, os, sys
from PIL import Image
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', 'tests'))
from helpers import route, ARGS, ROOT
from playwright.async_api import async_playwright

OUT = os.path.join(ROOT, 'app', 'icons')
N = 192

PAGE = r'''<!DOCTYPE html><html><head><meta charset="utf-8">
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/"}}</script>
</head><body style="margin:0;background:transparent">
<script type="module">
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const N = %d;
const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); R.setSize(N, N); R.setPixelRatio(1);
R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.setClearColor(0, 0);
document.body.appendChild(R.domElement);
const env = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture;
const GL = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const load = (src, store, key) => new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = no; document.head.appendChild(e); })
  .then(async () => { await MeshoptDecoder.ready; const bin = Uint8Array.from(atob(window[store][key]), c => c.charCodeAt(0));
    const g = await new Promise((r, j) => GL.parse(bin.buffer, '', r, j)); return g.scene; });
function shot(obj, dir, fill = .86, rot = [0, 0, 0]) {
  const S = new THREE.Scene(); S.environment = env;
  const key = new THREE.DirectionalLight('#ffffff', 2.2); key.position.set(3, 5, 4); S.add(key, new THREE.HemisphereLight('#ffffff', '#8a93a6', .7));
  const g = new THREE.Group(); g.add(obj); g.rotation.set(...rot); S.add(g); g.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(g), c = box.getCenter(new THREE.Vector3()); g.position.sub(c); g.updateMatrixWorld(true);
  const cam = new THREE.PerspectiveCamera(24, 1, .01, 1e5), d = new THREE.Vector3(...dir).normalize();
  // fit: grow the distance until every corner of the box is inside the frame
  const pts = []; const b2 = new THREE.Box3().setFromObject(g);
  for (const x of [b2.min.x, b2.max.x]) for (const y of [b2.min.y, b2.max.y]) for (const z of [b2.min.z, b2.max.z]) pts.push(new THREE.Vector3(x, y, z));
  let dist = b2.getSize(new THREE.Vector3()).length();
  for (let i = 0; i < 40; i++) { cam.position.copy(d).multiplyScalar(dist); cam.lookAt(0, 0, 0); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    let m = 0; for (const p of pts) { const q = p.clone().project(cam); m = Math.max(m, Math.abs(q.x), Math.abs(q.y)); } dist *= Math.pow(m / fill, .9); }
  key.position.copy(cam.position).add(new THREE.Vector3(dist * .6, dist * .9, 0));
  R.render(S, cam); return R.domElement.toDataURL('image/png');
}
window.ICONS = {
  async math() {
    // z = sin(x) cos(y) on [-pi, pi]^2, coloured by height (teal -> violet), with grid lines like the maths scenes
    const n = 64, geo = new THREE.PlaneGeometry(2 * Math.PI, 2 * Math.PI, n, n), p = geo.attributes.position, col = [];
    const lo = new THREE.Color('#14b8a6'), hi = new THREE.Color('#7c3aed');
    for (let i = 0; i < p.count; i++) { const z = Math.sin(p.getX(i)) * Math.cos(p.getY(i)); p.setZ(i, z * 1.15); const c = lo.clone().lerp(hi, (z + 1) / 2); col.push(c.r, c.g, c.b); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .32, clearcoat: .8, clearcoatRoughness: .2, side: THREE.DoubleSide }));
    const g = new THREE.Group(); g.add(m);
    const lines = new THREE.Group(); const lm = new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: .35 });
    for (let k = 0; k <= 8; k++) { const t = -Math.PI + k * Math.PI / 4, a = [], b = [];
      for (let j = 0; j <= 48; j++) { const s = -Math.PI + j * Math.PI / 24; a.push(new THREE.Vector3(t, s, Math.sin(t) * Math.cos(s) * 1.15 + .02)); b.push(new THREE.Vector3(s, t, Math.sin(s) * Math.cos(t) * 1.15 + .02)); }
      lines.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(a), lm), new THREE.Line(new THREE.BufferGeometry().setFromPoints(b), lm)); }
    g.add(lines); return shot(g, [0, -1, .62], .9, [0, 0, Math.PI / 5]);
  },
  async bio() { const o = await load('bio/detail/c_dna.js', 'MQDETAIL', 'c_dna'); return shot(o, [1, .25, 1.2], .9, [0, 0, -.5]); },
  async hist() {
    // the model has no texture: give it the colour of Bukhara's baked brick
    const o = await load('hist/m/kalon.js', 'MQHM', 'kalon');
    o.traverse(m => { if (m.isMesh) m.material = new THREE.MeshStandardMaterial({ color: '#b9824f', roughness: .78, metalness: 0 }); });
    return shot(o, [1, .22, 1.1], .94);
  },
  async phys() {
    // the compass lies open like a shell; only its bowl with the needle and the dial is shown (the lid half is hidden)
    const o = await load('hist/m/compass.js', 'MQHM', 'compass'); o.updateMatrixWorld(true);
    const all = new THREE.Box3().setFromObject(o), c = all.getCenter(new THREE.Vector3()), sz = all.getSize(new THREE.Vector3());
    const ax = sz.x > sz.z ? 'x' : 'z', side = window.PHYS_SIDE || 1, w = new THREE.Vector3(), q = new THREE.Vector3();
    // keep the triangles on the bowl's side (the model is one shell, so it is cut triangle by triangle)
    o.traverse(m => { if (!m.isMesh) return; const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry, P = g.attributes.position, keep = [];
      for (let i = 0; i < P.count; i += 3) { q.set(0, 0, 0); for (let j = 0; j < 3; j++) q.add(w.fromBufferAttribute(P, i + j).applyMatrix4(m.matrixWorld)); q.divideScalar(3);
        if ((q[ax] - c[ax]) * side > 0) keep.push(i, i + 1, i + 2); }
      const ng = new THREE.BufferGeometry();
      for (const [k, a] of Object.entries(g.attributes)) { const out = new Float32Array(keep.length * a.itemSize);
        keep.forEach((v, n) => { for (let t = 0; t < a.itemSize; t++) out[n * a.itemSize + t] = a.getComponent(v, t); }); ng.setAttribute(k, new THREE.BufferAttribute(out, a.itemSize)); }
      m.geometry = ng; });
    return shot(o, [.2, 1, .75], .9);
  },
};
window.READY = true;
</script></body></html>''' % N


async def comp(b):
    # the PC builder's own scene: the assembled computer with the see-through case, rendered on a transparent canvas
    pg = await b.new_page(viewport={'width': 1200, 'height': 900}); await pg.route('**/*', route)
    await pg.goto('file://' + ROOT + '/dist/pc.html#explore', wait_until='domcontentloaded')
    await pg.wait_for_function('window.MQPCX', timeout=180000); await pg.wait_for_timeout(2500)
    url = await pg.evaluate('''async (N) => {
      const THREE = await import('three'); const X = window.MQPCX; X.setXray(true); X.S.hover = null; X.S.card = null; X.labels();
      let S = X.CASE; while (S.parent) S = S.parent;
      const keep = new Set(); const mark = o => { for (let p = o; p; p = p.parent) keep.add(p); o.traverse(c => keep.add(c)); };
      mark(X.CASE); mark(X.BOARD); Object.values(X.W.parts).forEach(o => [].concat(o).forEach(mark));
      const hidden = []; S.traverse(o => { if (o !== S && (o.isMesh || o.isLine || o.isLineSegments || o.isPoints) && !keep.has(o) && o.visible) { o.visible = false; hidden.push(o); } });
      const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); R.setSize(N, N); R.setPixelRatio(1);
      R.outputColorSpace = THREE.SRGBColorSpace; R.setClearColor(0, 0); const bg = S.background, fog = S.fog; S.background = null; S.fog = null;
      const box = new THREE.Box3().setFromObject(X.W.parts.case), c = box.getCenter(new THREE.Vector3()), r = box.getSize(new THREE.Vector3()).length() / 2;
      const cam = new THREE.PerspectiveCamera(24, 1, .1, 5000); const d = new THREE.Vector3(.62, .38, 1).normalize();
      cam.position.copy(c).addScaledVector(d, r / Math.sin(12 * Math.PI / 180) * .98); cam.lookAt(c); cam.updateProjectionMatrix();
      R.render(S, cam); const u = R.domElement.toDataURL('image/png'); S.background = bg; S.fog = fog; hidden.forEach(o => o.visible = true); return u; }''', N)
    await pg.close(); return url


def crop(png):
    # trim the empty border, then centre the drawing on a square with a small margin
    im = Image.open(io.BytesIO(base64.b64decode(png.split(',')[1]))).convert('RGBA'); bb = im.getbbox()
    if bb: im = im.crop(bb)
    s = max(im.size); sq = Image.new('RGBA', (s, s), (0, 0, 0, 0)); sq.paste(im, ((s - im.width) // 2, (s - im.height) // 2))
    return sq.resize((N, N), Image.LANCZOS)


async def main():
    os.makedirs(OUT, exist_ok=True); open(os.path.join(ROOT, 'dist', '_icons.html'), 'w').write(PAGE)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=ARGS); pg = await b.new_page(viewport={'width': N, 'height': N}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
        await pg.goto('file://' + ROOT + '/dist/_icons.html'); await pg.wait_for_function('window.READY', timeout=60000)
        shots = {}
        for k in ('math', 'bio', 'hist', 'phys'): shots[k] = await pg.evaluate(f'window.ICONS.{k}()')
        shots['comp'] = await comp(b)
        if errs: print('page errors:', errs[:5])
        await b.close()
    os.remove(os.path.join(ROOT, 'dist', '_icons.html'))
    js = ['// The home page subject icons: 3D renders of the project\'s own models, made by tools/icon/subjects.py (do not edit by hand).', 'const SUBJ_ICONS = {']
    for k, u in shots.items():
        im = crop(u); im.save(os.path.join(OUT, k + '.png'), optimize=True)
        buf = io.BytesIO(); im.save(buf, 'WEBP', quality=88, method=6)
        js.append(f"  {k}: 'data:image/webp;base64,{base64.b64encode(buf.getvalue()).decode()}',")
        print(k, len(buf.getvalue()), 'bytes')
    js.append('};'); open(os.path.join(ROOT, 'app', 'subject_icons.js'), 'w').write('\n'.join(js) + '\n')

asyncio.run(main())
