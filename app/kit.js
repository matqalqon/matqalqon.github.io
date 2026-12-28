// ===== MatQalqon 3D stage: renderer, camera, helpers =====
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

export const COL = { teal:0x13a58a, org:0xff8a3d, pur:0x7c5cff, blue:0x2f80ed, pink:0xe5487f, gold:0xf2b01e,
  grey:0x9aa3b5, dark:0x2b3345, red:0xe5484d, sky:0x11a3c7, light:0xdfe3ea };

const matCache = new Map();
function mat(color, o = {}) {
  const key = color + JSON.stringify(o);
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial(Object.assign({ color, roughness: .45, metalness: .05 }, o));
  matCache.set(key, m); return m;
}

export function createStage(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  host.appendChild(renderer.domElement);
  const lab = new CSS2DRenderer(); lab.domElement.className = 'lblLayer'; host.appendChild(lab.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 200);
  const controls = new OrbitControls(camera, renderer.domElement);
  let moved = false; controls.addEventListener('start', () => { moved = true; });   // the user turned, panned or zoomed: the reset button lights up
  controls.enableDamping = true; controls.dampingFactor = .08; controls.rotateSpeed = .8; if (window.MQ360) MQ360(controls);   // every side, over the top too
  controls.minDistance = 2; controls.maxDistance = 60; controls.autoRotateSpeed = 1.2;
  const NAVE = window.MQNAV ? MQNAV.add(controls).entry : null;   // arrow keys and the arrow pad move the view (app/web/nav3d.js)
  renderer.domElement.style.touchAction = '';   // OrbitControls sets 'none' inline; app/shell.html decides (pan-y on a portrait phone)

  scene.add(new THREE.HemisphereLight(0xffffff, 0xb9c2d3, 1.6));
  const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(6, 12, 8); scene.add(dl);
  const dl2 = new THREE.DirectionalLight(0xffe8d0, .5); dl2.position.set(-8, 4, -6); scene.add(dl2);

  let root = new THREE.Group(); scene.add(root); let tgt = root; let handles = [], layers = [], focusI = null;
  let deco = new THREE.Group(); scene.add(deco);

  let lastAsp = 0;
  function resize() {
    const w = host.clientWidth || 300, h = host.clientHeight || 300;
    renderer.setSize(w, h, false); renderer.domElement.style.width = w + 'px'; renderer.domElement.style.height = h + 'px';
    lab.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
    // the drawing pane changes shape when missions open beside it or a side panel is hidden: fit the scene again
    if (host.clientWidth && host.clientHeight) { if (!lastAsp || Math.abs(w / h / lastAsp - 1) > .15) resetView(); lastAsp = w / h; }   // the first real size too: a scene loaded while its pane was hidden was framed for a square (phones, 2026-12-25)
  }
  new ResizeObserver(resize).observe(host); resize();

  // ---------- kit: helpers bound to the current root ----------
  const K = {
    THREE, COL, mat,
    get root() { return root; },
    V: (x, y, z) => new THREE.Vector3(x, z, -y),        // math (x,y,z) -> three (z up)
    P: (x, y, d = 0) => new THREE.Vector3(x, y, d),     // planar curves (x,y) in a vertical plane at depth d
    add(o) { tgt.add(o); return o; },
    layer(name, color) { const g = new THREE.Group(); root.add(g); layers.push({ g, name, color }); g.userData.layer = layers.length - 1; return g; },
    into(g) { tgt = g || root; },
    byDepth(specs, tol = .2, keepAxes = false) {
      const gs = specs.map(s => K.layer(s.name, s.color)), zOf = o => {
        if (o.isCSS2DObject) return o.position.z; const b = new THREE.Box3().setFromObject(o);
        if (!b.isEmpty()) return (b.min.z + b.max.z) / 2; let z = null; o.traverse(c => { if (z === null && c.isCSS2DObject) z = c.getWorldPosition(new THREE.Vector3()).z; }); return z; };
      root.updateMatrixWorld(true);
      root.children.slice().forEach(o => { if (o.userData.layer !== undefined || o.userData.global || (keepAxes && o.userData.axes)) return; const z = zOf(o); if (z === null) return;
        let best = -1, bd = tol; specs.forEach((s, i) => { const d = Math.abs(z - s.d); if (d <= bd) { bd = d; best = i; } }); if (best >= 0) gs[best].add(o); });
      return gs;
    },
    planeZ: d => new THREE.Plane(new THREE.Vector3(0, 0, 1), -d),
    planeY: h => new THREE.Plane(new THREE.Vector3(0, 1, 0), -h),
    planeX: x => new THREE.Plane(new THREE.Vector3(1, 0, 0), -x),
    // make an object draggable: spec = { plane(P) -> THREE.Plane (parent coords), map(pt, P) -> {k: v} }  or  { screen: [{ k, axis: 'x'|'y', per }] }
    handle(obj, spec) {
      obj.userData.h = spec; handles.push(obj);
      const r = (obj.geometry && obj.geometry.parameters && obj.geometry.parameters.radius) || .1;
      const halo = new THREE.Mesh(new THREE.SphereGeometry(r * 2.2, 20, 14), new THREE.MeshBasicMaterial({ color: obj.material ? obj.material.color : 0x13a58a, transparent: true, opacity: .2, depthWrite: false }));
      halo.userData.halo = true; obj.add(halo); obj.userData.haloM = halo; return obj;
    },
    knob(color, spec, r = .13) { const m = K.sphere(r, color); m.userData.global = true; return K.handle(m, spec); },
    tube(pts, color, r = .035, o = {}) {
      const m = new THREE.Mesh(new THREE.BufferGeometry(), mat(color, o)); m.userData.r = r; tgt.add(m);
      if (pts) K.retube(m, pts); return m;
    },
    retube(m, pts) {
      m.geometry.dispose();
      if (!pts || pts.length < 2) { m.geometry = new THREE.BufferGeometry(); return; }
      const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      m.geometry = new THREE.TubeGeometry(c, Math.min(400, Math.max(8, pts.length * 2)), m.userData.r, 8, false);
    },
    // several tubes for a curve that may break (discontinuities)
    multi(color, r = .035, o = {}) {
      const g = new THREE.Group(); tgt.add(g);
      g.userData.set = segs => {
        g.children.forEach(c => c.geometry.dispose()); g.clear();
        segs.forEach(s => { if (s.length > 1) { const m = new THREE.Mesh(new THREE.BufferGeometry(), mat(color, o)); m.userData.r = r; K.retube(m, s); g.add(m); } });
      };
      return g;
    },
    // sample y=f(x) into segments, splitting at non-finite values or |y|>clip
    sample(f, a, b, n, map, clip = 1e9) {
      const segs = []; let cur = [];
      for (let i = 0; i <= n; i++) {
        const x = a + (b - a) * i / n, y = f(x);
        if (!isFinite(y) || Math.abs(y) > clip) { if (cur.length) segs.push(cur); cur = []; continue; }
        cur.push(map(x, y));
      }
      if (cur.length) segs.push(cur); return segs;
    },
    line(pts, color, dashed = false, o = {}) {
      const g = new THREE.BufferGeometry().setFromPoints(pts || [new THREE.Vector3(), new THREE.Vector3()]);
      const m = dashed ? new THREE.LineDashedMaterial(Object.assign({ color, dashSize: .12, gapSize: .08, transparent: true, opacity: .9 }, o))
                       : new THREE.LineBasicMaterial(Object.assign({ color, transparent: true, opacity: .9 }, o));
      const l = new THREE.Line(g, m); if (dashed) l.computeLineDistances(); tgt.add(l); return l;
    },
    // setLine: no points gives an empty line, never an error
    setLine(l, pts) { l.geometry.dispose(); l.geometry = new THREE.BufferGeometry().setFromPoints(pts || []); if (l.material.isLineDashedMaterial) l.computeLineDistances(); },
    sphere(r, color, o = {}) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), mat(color, o)); tgt.add(m); return m; },
    hollow(r, color) { // open circle marker (a removed point)
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new THREE.SphereGeometry(r * .78, 20, 14), mat(0xffffff, { roughness: .3 })));
      g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat(color, { transparent: true, opacity: .35, depthWrite: false })));
      tgt.add(g); return g;
    },
    arrow(color, r = .03) {
      const g = new THREE.Group();
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 10), mat(color)); const hd = new THREE.Mesh(new THREE.ConeGeometry(r * 2.8, 1, 14), mat(color));
      g.add(sh, hd); tgt.add(g);
      g.userData.set = (from, to) => {
        const d = new THREE.Vector3().subVectors(to, from), L = d.length();
        g.visible = L > 1e-4; if (!g.visible) return;
        const hl = Math.min(L * .35, r * 9);
        g.position.copy(from); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
        sh.scale.set(1, Math.max(L - hl, 1e-4), 1); sh.position.set(0, (L - hl) / 2, 0);
        hd.scale.set(1, hl, 1); hd.position.set(0, L - hl / 2, 0);
      };
      return g;
    },
    label(text, cls = '') {
      const d = document.createElement('div'); d.className = 'lbl ' + cls; d.textContent = fixDec(text);
      const o = new CSS2DObject(d); tgt.add(o); o.userData.set = t => { t = fixDec(t); if (d.textContent !== t) d.textContent = t; }; return o;
    },
    box(color, o = {}) { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat(color, o)); tgt.add(m); return m; },
    inst(count, color, o = {}) {
      const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat(color, Object.assign({ vertexColors: false }, o)), count);
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.count = 0; tgt.add(m); return m;
    },
    setInst(m, list) { // list of [cx,cy,cz,sx,sy,sz,color?]
      const M = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color();
      m.count = Math.min(list.length, m.instanceMatrix.count);
      for (let i = 0; i < m.count; i++) { const b = list[i];
        M.compose(new THREE.Vector3(b[0], b[1], b[2]), q, new THREE.Vector3(Math.max(b[3], 1e-4), Math.max(b[4], 1e-4), Math.max(b[5], 1e-4)));
        m.setMatrixAt(i, M); if (b[6] !== undefined) m.setColorAt(i, c.set(b[6])); }
      m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
    },
    // parametric surface: fn(u,v) -> Vector3 (three coords) or null; colorFn(u,v,pos) -> THREE.Color
    surf(nu, nv, o = {}) {
      const g = new THREE.BufferGeometry();
      const pos = new Float32Array((nu + 1) * (nv + 1) * 3), col = new Float32Array((nu + 1) * (nv + 1) * 3), idx = [];
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        const a = i * (nv + 1) + j, b = a + nv + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
      g.setIndex(idx); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial(Object.assign({ vertexColors: true, side: THREE.DoubleSide, roughness: .55, metalness: .02, transparent: true, opacity: .92 }, o)));
      const wire = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x23304a, transparent: true, opacity: .16 }));
      m.add(wire); tgt.add(m);
      m.userData.set = (fn, colorFn, every = 4) => {
        const c = new THREE.Color(); const wl = []; const full = idx.slice(), keep = [];
        const ok = new Uint8Array((nu + 1) * (nv + 1));
        for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
          const u = i / nu, v = j / nv, k = i * (nv + 1) + j, p = fn(u, v);
          if (p && isFinite(p.x) && isFinite(p.y) && isFinite(p.z)) { ok[k] = 1; pos[k*3] = p.x; pos[k*3+1] = p.y; pos[k*3+2] = p.z; colorFn(u, v, p, c); col[k*3] = c.r; col[k*3+1] = c.g; col[k*3+2] = c.b; }
          else { ok[k] = 0; pos[k*3] = pos[k*3+1] = pos[k*3+2] = 0; }
        }
        for (let t = 0; t < full.length; t += 3) if (ok[full[t]] && ok[full[t+1]] && ok[full[t+2]]) keep.push(full[t], full[t+1], full[t+2]);
        g.setIndex(keep);
        const P = k => new THREE.Vector3(pos[k*3], pos[k*3+1], pos[k*3+2]);
        for (let i = 0; i <= nu; i += every) for (let j = 0; j < nv; j++) { const a = i*(nv+1)+j; if (ok[a] && ok[a+1]) wl.push(P(a), P(a+1)); }
        for (let j = 0; j <= nv; j += every) for (let i = 0; i < nu; i++) { const a = i*(nv+1)+j, b = a + nv + 1; if (ok[a] && ok[b]) wl.push(P(a), P(b)); }
        wire.geometry.dispose(); wire.geometry = new THREE.BufferGeometry().setFromPoints(wl);
        g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
      };
      return m;
    },
    heat(t, c, a = '#13a58a', b = '#f2b01e', mid = '#e9f6f1') { // gradient a -> mid -> b, t in 0..1
      t = Math.max(0, Math.min(1, t)); const A = new THREE.Color(a), M = new THREE.Color(mid), B = new THREE.Color(b);
      return t < .5 ? c.copy(A).lerp(M, t * 2) : c.copy(M).lerp(B, (t - .5) * 2);
    },
    plane(w, h, color, o = {}) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat(color, Object.assign({ transparent: true, opacity: .18, side: THREE.DoubleSide, depthWrite: false }, o))); tgt.add(m); return m; },
    // 2D axes in a vertical plane (depth d)
    axes2(o) {
      const { x = [-3, 3], y = [-2, 2], d = 0, sx = 1, sy = 1, lx = 'x', ly = 'y', step = 1, stepy = step, ticks = true, ox = 0, oy = 0 } = o;
      const g = new THREE.Group(); g.userData.axes = true; tgt.add(g);
      const ax = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, (x[1] - x[0]) * sx, 6), mat(COL.dark)); ax.rotation.z = Math.PI / 2; ax.position.set((x[0] + x[1]) / 2 * sx, oy * sy, d); g.add(ax);
      const ay = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, (y[1] - y[0]) * sy, 6), mat(COL.dark)); ay.position.set(ox * sx, (y[0] + y[1]) / 2 * sy, d); g.add(ay);
      const cx = new THREE.Mesh(new THREE.ConeGeometry(.05, .16, 12), mat(COL.dark)); cx.rotation.z = -Math.PI / 2; cx.position.set(x[1] * sx, oy * sy, d); g.add(cx);
      const cy = new THREE.Mesh(new THREE.ConeGeometry(.05, .16, 12), mat(COL.dark)); cy.position.set(ox * sx, y[1] * sy, d); g.add(cy);
      const L1 = K.label(lx, 'ax'); L1.position.set(x[1] * sx + .22, oy * sy, d); g.add(L1);
      const L2 = K.label(ly, 'ax'); L2.position.set(ox * sx, y[1] * sy + .25, d); g.add(L2);
      if (ticks) {
        for (let v = Math.ceil(x[0] / step) * step; v < x[1] - 1e-9; v += step) if (Math.abs(v - ox) > 1e-9) { const t = K.label(fmtN(v), 'tk'); t.position.set(v * sx, oy * sy - .2, d); g.add(t); }
        for (let v = Math.ceil(y[0] / stepy) * stepy; v < y[1] - 1e-9; v += stepy) if (Math.abs(v - oy) > 1e-9) { const t = K.label(fmtN(v), 'tk'); t.position.set(ox * sx - .22, v * sy, d); g.add(t); }
      }
      return g;
    },
    // 3D axes (math coords: x right, y depth, z up)
    axes3(o) {
      const { x = [-3, 3], y = [-3, 3], z = [0, 3], lx = 'x', ly = 'y', lz = 'z', s = 1, sz = 1 } = o;
      const g = new THREE.Group(); tgt.add(g);
      const A = (a, b, lab) => { const ar = K.arrow(COL.dark, .012); ar.userData.set(a, b); g.add(ar); const L = K.label(lab, 'ax'); L.position.copy(b).add(b.clone().sub(a).normalize().multiplyScalar(.25)); g.add(L); };
      A(K.V(x[0] * s, 0, 0), K.V(x[1] * s, 0, 0), lx); A(K.V(0, y[0] * s, 0), K.V(0, y[1] * s, 0), ly); A(K.V(0, 0, z[0] * sz), K.V(0, 0, z[1] * sz), lz);
      return g;
    },
    floorGrid(x0, x1, y0, y1, step, h = 0, color = 0xb7bfcd) {
      const pts = [];
      for (let x = x0; x <= x1 + 1e-9; x += step) pts.push(K.V(x, y0, h), K.V(x, y1, h));
      for (let y = y0; y <= y1 + 1e-9; y += step) pts.push(K.V(x0, y, h), K.V(x1, y, h));
      const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: true, opacity: .45 })); tgt.add(l); return l;
    },
  };

  // ---------- scene lifecycle ----------
  let SC = null, P = {}, dirty = true, playing = false, phase = 0, playFrom = null, errOnce = false, last = performance.now(), onTick = null, time = 0;
  function clearRoot() {
    root.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.element && o.element.parentNode) o.element.parentNode.removeChild(o.element); });
    scene.remove(root); root = new THREE.Group(); scene.add(root); tgt = root; handles = []; layers = []; focusI = null;
    scene.remove(deco); deco = new THREE.Group(); deco.visible = !flat && !lockR; scene.add(deco);
  }
  function pedestal() {
    const b = bbox(); if (b.isEmpty()) return;
    const c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()), R = Math.max(s.x, s.z) * .62 + .4, y = b.min.y - .35;
    const disc = new THREE.Mesh(new THREE.CircleGeometry(R, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55, depthWrite: false }));
    disc.rotation.x = -Math.PI / 2; disc.position.set(c.x, y, c.z); deco.add(disc);
    [1, .82, .64].forEach((k, i) => { const t = new THREE.Mesh(new THREE.TorusGeometry(R * k, i ? .006 : .012, 6, 96), new THREE.MeshBasicMaterial({ color: i ? 0xf3c79a : 0xff9a52, transparent: true, opacity: i ? .6 : .85 }));
      t.rotation.x = Math.PI / 2; t.position.set(c.x, y + .002, c.z); deco.add(t); });
  }
  function load(sc, params) {
    clearRoot(); SC = sc; P = Object.assign({}, params); playing = false; phase = 0; playFrom = null; time = 0;
    controls.autoRotate = false;
    sc.init(K, P); K.into(null); sc.update(K, P); if (sc.post) sc.post(K, P); K.into(null); root.updateMatrixWorld(true); applyFocus(); pedestal();
    resetView(); dirty = false;
  }
  function bbox() {
    const b = new THREE.Box3();
    root.traverse(o => { if ((o.isMesh || o.isLine) && o.visible !== false && o.geometry && o.geometry.attributes && o.geometry.attributes.position && o.geometry.attributes.position.count) {
      let vis = true; for (let p = o; p; p = p.parent) if (p.visible === false) vis = false; if (!vis) return;
      o.geometry.computeBoundingBox(); const bb = o.geometry.boundingBox; if (bb && isFinite(bb.min.x)) b.union(bb.clone().applyMatrix4(o.matrixWorld)); } });
    return b;
  }
  // 2D for every scene (owner, 2026-12-20): look straight at the drawing (flatDir: front, or from above), a narrow lens so
  // it reads like a flat plot, no rotating (pan and zoom stay), no pedestal. Scenes with their own 2D/3D param keep theirs.
  let flat = false, flatDir = [0, 0, 1];
  let lockR = false;   // a scene's own 2D view (1.1) also stops rotating
  function rotMode() {   // in 2D one finger (or the left mouse button) moves the picture instead of tilting it
    const two = flat || lockR; controls.enableRotate = !two;
    controls.mouseButtons.LEFT = two ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE; controls.touches.ONE = two ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE;
  }
  function flatMode(on, dir) {
    flat = !!on; if (dir) flatDir = dir;
    camera.fov = flat ? 9 : 38; controls.minDistance = flat ? 8 : 2; controls.maxDistance = flat ? 400 : 60;
    deco.visible = !flat; if (flat) controls.autoRotate = false; rotMode();
  }
  function resetView() {
    moved = false; if (!SC) return; if (window.MQ360) MQ360.level(controls); layers.forEach(L => L.g.position.set(0, 0, 0)); const cf = v => typeof v === 'function' ? v(P) : v, c = cf(SC.cam) || [6, 4, 8], t = cf(SC.tgt) || [0, 0, 0];   // cam/tgt may depend on the params (2D/3D view)
    const dir = flat ? new THREE.Vector3(...flatDir).normalize() : new THREE.Vector3(c[0] - t[0], c[1] - t[1], c[2] - t[2]).normalize();
    root.updateMatrixWorld(true); const b = bbox();
    if (b.isEmpty() || SC.fit === false) { camera.position.set(c[0], c[1], c[2]); controls.target.set(t[0], t[1], t[2]); controls.update(); return; }
    const ctr = b.getCenter(new THREE.Vector3()), R = b.getSize(new THREE.Vector3()).length() / 2;
    const vf = camera.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect), f = Math.min(vf, hf);
    const d = R / Math.sin(f / 2) * (SC.zoom || .86);
    controls.target.copy(ctr); camera.position.copy(ctr).addScaledVector(dir, d); camera.near = d / 100; camera.far = d * 10; camera.updateProjectionMatrix(); controls.update();
    // a tall, narrow phone screen (owner, 2026-12-25: smooth on phones): the sphere fit can still cut the sides of a wide
    // drawing, so step back until every corner of the drawing is inside the view (portrait views only, and only ever farther: desktops look the same)
    if (camera.aspect < 1) for (let k = 0, dd = d; k < 4; k++) { camera.updateMatrixWorld(true); let m = 0;
      for (let i = 0; i < 8; i++) { const v = new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(camera); if (v.z < 1) m = Math.max(m, Math.abs(v.x), Math.abs(v.y)); }
      if (m <= .95) break; dd *= m / .95 * 1.02; camera.position.copy(ctr).addScaledVector(dir, dd); camera.near = dd / 100; camera.far = dd * 10; camera.updateProjectionMatrix(); controls.update(); }
  }
  let reframe = false;
  function set(k, v) { P[k] = v; dirty = true; const q = SC && SC.params.find(x => x.k === k); if (q && q.view) reframe = true; }   // a 'view' param (2D/3D) moves the camera
  // ---------- direct manipulation ----------
  const cv = renderer.domElement, ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let drag = null;
  const shown = o => { for (let p = o; p; p = p.parent) if (p.visible === false) return false; return true; };
  function aim(e) { const r = cv.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, camera); }
  function pickHandle() { const hs = handles.filter(shown); if (!hs.length) return null; const hit = ray.intersectObjects(hs, true)[0]; if (!hit) return null; let o = hit.object; while (o && !o.userData.h) o = o.parent; return o; }
  function pickLayer() { if (layers.length < 2) return null; const gs = layers.map(L => L.g).filter(g => g.visible);
    ray.params.Line = { threshold: .08 }; const hit = ray.intersectObjects(gs, true).find(h => !h.object.userData.halo && (h.object.isMesh || h.object.isLine)); if (!hit) return null;
    let o = hit.object; while (o && o.userData.layer === undefined) o = o.parent; return o ? { i: o.userData.layer, pt: hit.point } : null; }
  // On a portrait phone the page scrolls (owner, 2026-12-20): a finger on the drawing itself (inside the scene's outline on
  // screen, the pedestal not counted) works the scene, a finger on the empty stage around it scrolls the page. Four clear
  // strips with touch-action: pan-y cover that empty part (a touchstart cannot always be cancelled, so the browser has to
  // know before the touch); they follow the drawing a few times a second.
  function contentBox() {
    if (!SC) return null; root.updateMatrixWorld(true); const b = bbox(); if (b.isEmpty()) return null;
    const r = cv.getBoundingClientRect(); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i < 8; i++) { const v = new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(camera);
      const x = r.left + (v.x + 1) / 2 * r.width, y = r.top + (1 - v.y) / 2 * r.height; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const pad = 14; return { x0: x0 - pad, y0: y0 - pad, x1: x1 + pad, y1: y1 + pad };
  }
  function overContent(cx, cy) {
    aim({ clientX: cx, clientY: cy }); if (SC && pickHandle()) return true;
    const c = contentBox(); return !!c && cx >= c.x0 && cx <= c.x1 && cy >= c.y0 && cy <= c.y1;
  }
  let scrollable = () => false, padT = -1;
  const pads = [0, 1, 2, 3].map(() => { const d = document.createElement('div'); d.className = 'scrollPad'; d.hidden = true; host.appendChild(d); return d; });
  function updPads() {
    const on = !!SC && scrollable(); pads.forEach(d => { d.hidden = !on; }); if (!on) return;
    const hr = host.getBoundingClientRect(), W = hr.width, H = hr.height, c = contentBox();
    const cl = (v, m) => Math.max(0, Math.min(m, v));
    const x0 = c ? cl(c.x0 - hr.left, W) : W / 2, x1 = c ? cl(c.x1 - hr.left, W) : W / 2, y0 = c ? cl(c.y0 - hr.top, H) : H / 2, y1 = c ? cl(c.y1 - hr.top, H) : H / 2;
    const put = (d, l, t, w, h) => { d.style.left = l + 'px'; d.style.top = t + 'px'; d.style.width = Math.max(0, w) + 'px'; d.style.height = Math.max(0, h) + 'px'; };
    const e = Math.min(30, W * .08);   // the side edges always scroll, even when the drawing fills the stage (2.5, 3.1, ...)
    put(pads[0], 0, 0, W, y0); put(pads[1], 0, y1, W, H - y1); put(pads[2], 0, y0, Math.max(x0, e), y1 - y0); put(pads[3], Math.min(x1, W - e), y0, W - Math.min(x1, W - e), y1 - y0);
  }
  function setP(k, v) {
    const s = SC && SC.params.find(q => q.k === k); if (!s || !isFinite(v)) return;
    v = Math.max(s.min, Math.min(s.max, v)); v = s.step >= 1 ? Math.round(v) : +(Math.round(v / s.step) * s.step).toFixed(6);
    if (v !== P[k]) { P[k] = v; dirty = true; onTick && onTick('param', k, v); }
  }
  cv.addEventListener('pointerdown', e => {
    if (!SC || (e.pointerType === 'mouse' && e.button !== 0)) return; aim(e);
    const h = pickHandle();
    if (h) drag = { type: 'h', o: h, x0: e.clientX, y0: e.clientY, start: Object.assign({}, P) };
    else { const L = pickLayer(); if (L) { const n = camera.getWorldDirection(new THREE.Vector3()); drag = { type: 'l', i: L.i, g: layers[L.i].g, pl: new THREE.Plane().setFromNormalAndCoplanarPoint(n, L.pt), p0: L.pt.clone(), pos0: layers[L.i].g.position.clone(), x0: e.clientX, y0: e.clientY, moved: false }; } }
    if (!drag) return;
    if (playing) { playing = false; controls.autoRotate = false; onTick && onTick('stop'); }
    e.stopImmediatePropagation(); e.preventDefault(); controls.enabled = false; try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    if (drag.type === 'h') { cv.style.cursor = 'grabbing'; }
  }, true);
  cv.addEventListener('pointermove', e => {
    if (!drag) { if (e.pointerType === 'mouse' && SC) { aim(e); const h = pickHandle(); cv.style.cursor = h ? 'pointer' : (pickLayer() ? 'move' : ''); } return; }
    aim(e); e.stopImmediatePropagation();
    if (drag.type === 'h') {
      const sp = drag.o.userData.h;
      if (sp.screen) sp.screen.forEach(a => { const d = a.axis === 'x' ? e.clientX - drag.x0 : drag.y0 - e.clientY; setP(a.k, drag.start[a.k] + d * a.per); });
      else { const par = drag.o.parent; par.updateMatrixWorld(true); const pl = sp.plane(P).clone().applyMatrix4(par.matrixWorld), pt = new THREE.Vector3();
        if (ray.ray.intersectPlane(pl, pt)) { par.worldToLocal(pt); const out = sp.map(pt, P) || {}; for (const k in out) setP(k, out[k]); } }
    } else {
      if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 4) drag.moved = true;
      const pt = new THREE.Vector3(); if (drag.moved && ray.ray.intersectPlane(drag.pl, pt)) { drag.g.position.copy(drag.pos0).add(pt.sub(drag.p0)); moved = true; }
    }
  }, true);
  const up = e => { if (!drag) return; if (drag.type === 'l' && !drag.moved) focus(drag.i); drag = null; controls.enabled = true; cv.style.cursor = ''; try { cv.releasePointerCapture(e.pointerId); } catch (_) {} };
  cv.addEventListener('pointerup', up, true); cv.addEventListener('pointercancel', up, true);
  const dimCache = new Map();
  function applyFocus() {
    layers.forEach((L, i) => { const dim = focusI !== null && i !== focusI; L.g.traverse(o => {
      if (o.material && !o.userData.halo) { if (!o.userData.m0) o.userData.m0 = o.material; const m0 = o.userData.m0;
        if (dim) { let d = dimCache.get(m0); if (!d) { d = m0.clone(); d.transparent = true; d.opacity = .1; d.depthWrite = false; dimCache.set(m0, d); } o.material = d; } else o.material = m0; }
      if (o.element) o.element.style.opacity = dim ? .12 : ''; }); });
  }
  function focus(i) { focusI = (i === null || focusI === i) ? null : i; if (focusI !== null && !layers[focusI].g.visible) layers[focusI].g.visible = true; applyFocus(); onTick && onTick('layers'); }
  function frame(now) {
    requestAnimationFrame(frame);   // first, so nothing below can end the loop
    const dt = Math.min(.05, (now - last) / 1000); last = now; time += dt;
    if (SC && playing && SC.play && SC.play.k) {
      const pl = SC.play, spec = SC.params.find(q => q.k === pl.k);
      phase += dt / (pl.dur || 6);
      const a = pl.from !== undefined ? pl.from : spec.min, b = pl.to !== undefined ? pl.to : spec.max;
      if (phase > 1 && !pl.loop) {   // played once: back to where it started (teacher review 2026-12-23), then stop
        playing = false; phase = 0; const v0 = playFrom !== null ? playFrom : a; playFrom = null;
        if (v0 !== P[pl.k]) { P[pl.k] = v0; dirty = true; onTick && onTick('param', pl.k, v0); }
        onTick && onTick('stop');
      } else {
        if (phase > 1) phase = 0;
        let v = pl.ease === 'exp' ? a * Math.pow(b / a, phase) : a + (b - a) * phase;
        if (spec.step >= 1) v = Math.round(v);
        if (v !== P[pl.k]) { P[pl.k] = v; dirty = true; onTick && onTick('param', pl.k, v); }
      }
    }
    // a scene error must never stop the drawing loop (that froze the app): report it once and go on
    if (SC && dirty) { dirty = false; try { SC.update(K, P); } catch (e) { if (!errOnce) { errOnce = true; console.error(e); } } applyFocus(); onTick && onTick('read'); if (reframe) { reframe = false; root.updateMatrixWorld(true); resetView(); } }
    handles.forEach((h, i) => { const s = h.userData.haloM; if (s) s.scale.setScalar(1 + .14 * Math.sin(time * 3 + i)); });
    if (SC && SC.tick) { try { SC.tick(K, P, dt, time); } catch (e) { if (!errOnce) { errOnce = true; console.error(e); } } }
    if (time - padT > .25 || padT < 0) { padT = time; updPads(); }
    controls.update(); renderer.render(scene, camera); lab.render(scene, camera);
  }
  requestAnimationFrame(frame);
  if (NAVE) NAVE.avoid = () => handles.filter(shown).map(h => { const r = cv.getBoundingClientRect(), v = h.getWorldPosition(new THREE.Vector3()).project(camera); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; });   // the pad keeps off the drag handles
  return {
    load, set, resetView, K, flatMode, get flat() { return flat; },
    lock2D(on) { lockR = !!on; deco.visible = !flat && !lockR; rotMode(); }, scrollMode(f) { scrollable = f; padT = -1; }, overContent, get moved() { return moved; },
    get params() { return P; },
    play(on) {
      if (!SC) return false; playing = on === undefined ? !playing : on;
      if (!(SC.play && SC.play.k)) { controls.autoRotate = playing && !flat; }
      else if (playing) { const pl = SC.play, spec = SC.params.find(q => q.k === pl.k), a = pl.from !== undefined ? pl.from : spec.min, b = pl.to !== undefined ? pl.to : spec.max;
        if (playFrom === null) playFrom = P[pl.k];   // to come back to after one run
        phase = pl.ease === 'exp' ? Math.log(P[pl.k] / a) / Math.log(b / a) : (P[pl.k] - a) / (b - a); if (!(phase >= 0 && phase < .98)) phase = 0; }
      return playing;
    },
    get playing() { return playing; },
    layers() { return layers.map((L, i) => ({ name: L.name, color: L.color, hidden: !L.g.visible, focus: focusI === i, moved: L.g.position.lengthSq() > 1e-6 })); },
    focus, hide(i) { const g = layers[i].g; g.visible = !g.visible; if (!g.visible && focusI === i) focusI = null; applyFocus(); onTick && onTick('layers'); },
    resetLayers() { moved = false; layers.forEach(L => { L.g.position.set(0, 0, 0); L.g.visible = true; }); focusI = null; applyFocus(); onTick && onTick('layers'); },
    setParam(k, v) { setP(k, v); },
    handlePts() { const r = cv.getBoundingClientRect(); return handles.filter(shown).map(h => { const v = h.getWorldPosition(new THREE.Vector3()).project(camera); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height, inside: Math.abs(v.x) < 1 && Math.abs(v.y) < 1 && v.z < 1 }; }); },
    onTick(f) { onTick = f; },
    snapshot() { return renderer.domElement.toDataURL('image/jpeg', .8); },
  };
}

// number formatting (decimal comma for UZ/RU)
export function fmtN(v, d = 2) {
  if (!isFinite(v)) return v > 0 ? '∞' : (v < 0 ? '−∞' : '—');
  let s = (Math.abs(v) < 1e-12 ? 0 : v).toFixed(d);
  if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
  s = s.replace('-', '−');
  return (window.MQ && window.MQ.dec && window.MQ.dec() === ',') ? s.replace('.', ',') : s;
}
// Formulas are shown as people write them (teacher review 2026-12-23: no ^ or * on screen): prettyF turns typed
// text into 1 + 1,5·(−1)ⁿ/n, plainF turns that back into what compileFn and fnTex read. Typing ^ and * still works.
const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', 'n': 'ⁿ', '-': '⁻', '+': '⁺', '(': '⁽', ')': '⁾', 'x': 'ˣ', 'k': 'ᵏ' };
const UNSUP = Object.fromEntries(Object.entries(SUP).map(([a, b]) => [b, a]));
export function plainF(text) {
  return String(text || '').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁻⁺⁽⁾ˣᵏ]+/g, m => { const r = [...m].map(c => UNSUP[c]).join(''); return '^' + (r.length > 1 ? '(' + r + ')' : r); })
    .replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/√/g, 'sqrt').replace(/π/g, 'pi');
}
export function prettyF(text) {
  let t = plainF(text).replace(/\s*\*\s*/g, '·').replace(/-/g, '−').replace(/\bsqrt\b/g, '√').replace(/\bpi\b/g, 'π');
  t = t.replace(/\^\(([0-9nxk+\-−]+)\)|\^([0-9]+|[nxk])/g, (m, a, b) => { const r = (a || b).replace(/−/g, '-'); return [...r].every(c => SUP[c]) ? [...r].map(c => SUP[c]).join('') : m; });
  return t;
}
// A formula typed by the user, e.g. "1 + 1,5*(-1)^n/n" or "(1+1/n)^n", as a JS function of one variable.
// Only digits, the variable, + - * / ^ ( ) , . and the names below are allowed, so nothing else can run.
export function compileFn(text, v = 'n') {
  let t = plainF(text).trim(); if (!t || t.length > 120) return null;
  t = t.replace(/(\d),(\d)/g, '$1.$2').replace(/[−–]/g, '-').replace(/×|·/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/\btg\b/g, 'tan').replace(/\bln\b/g, 'log');
  const names = ['sqrt', 'sin', 'cos', 'tan', 'atan', 'log', 'exp', 'abs', 'pi', 'e', v];
  if (!/^[0-9a-z+\-*/^().\s]*$/i.test(t)) return null;
  const words = t.match(/[a-z]+/gi) || []; if (words.some(w => !names.includes(w))) return null;
  t = t.replace(/(\d|\))\s*(?=[a-z(])/gi, '$1*').replace(/\^/g, '**').replace(/\bpi\b/g, 'PI').replace(/\be\b/g, 'E');
  if (/\*\*\s*-/.test(t)) t = t.replace(/\*\*\s*(-[0-9.]+)/g, '**($1)');
  try { const f = Function(v, 'with(Math){return (' + t + ')}'); const y = f(1); return typeof y === 'number' ? f : null; } catch (e) { return null; }
}
// Simpson integration
export function simpson(f, a, b, n = 400) { if (n % 2) n++; const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }

export const fixDec = t => (window.MQ && window.MQ.dec && window.MQ.dec() === '.') ? String(t).replace(/(\d),(\d)/g, '$1.$2') : String(t);

// ---------- complex expressions typed into the readouts (1.1, teacher review 2026-12-19) ----------
// 3+2i · 2,5−i · (3/2)i · 2(cos π/3 + i sin π/3) · √13·e^(i·33,69°) · (1+i)^4 · arctg(2/3) · "z = …" · "π/3 (60°)"
// Returns { re, im }; throws on anything it cannot read. Decimal comma or dot; ° turns degrees into radians.
const CF = { sqrt: 1, sin: 1, cos: 1, tan: 1, tg: 1, ctg: 1, cot: 1, exp: 1, ln: 1, log: 1, abs: 1, arg: 1, conj: 1, arctg: 1, arctan: 1, atan: 1, arcsin: 1, arccos: 1 };
const CN = ['arctan', 'arctg', 'arcsin', 'arccos', 'atan', 'sqrt', 'conj', 'sin', 'cos', 'tan', 'ctg', 'cot', 'exp', 'abs', 'arg', 'rad', 'log', 'ln', 'tg', 'pi', 'π', 'e', 'i', 'j'];
const cm = (x, y) => [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]];
const cdv = (x, y) => { const d = y[0] * y[0] + y[1] * y[1]; if (!d) throw 'div0'; return [(x[0] * y[0] + x[1] * y[1]) / d, (x[1] * y[0] - x[0] * y[1]) / d]; };
const cexp = z => [Math.exp(z[0]) * Math.cos(z[1]), Math.exp(z[0]) * Math.sin(z[1])];
const clog = z => { if (!z[0] && !z[1]) throw 'log0'; return [Math.log(Math.hypot(z[0], z[1])), Math.atan2(z[1], z[0])]; };
function cpow(z, w) {
  if (!w[1] && Number.isInteger(w[0]) && Math.abs(w[0]) <= 64) { let r = [1, 0]; for (let k = 0; k < Math.abs(w[0]); k++) r = cm(r, z); return w[0] < 0 ? cdv([1, 0], r) : r; }
  if (!z[0] && !z[1]) { if (w[0] > 0) return [0, 0]; throw 'pow0'; }
  return cexp(cm(w, clog(z))); }
const creal = z => { if (Math.abs(z[1]) > 1e-9) throw 'real'; return z[0]; };
function cfun(f, z) {
  const ch = Math.cosh(z[1]), sh = Math.sinh(z[1]);
  if (f === 'sqrt') return cpow(z, [.5, 0]); if (f === 'exp') return cexp(z); if (f === 'ln' || f === 'log') return clog(z);
  if (f === 'sin') return [Math.sin(z[0]) * ch, Math.cos(z[0]) * sh]; if (f === 'cos') return [Math.cos(z[0]) * ch, -Math.sin(z[0]) * sh];
  if (f === 'tan' || f === 'tg') return cdv(cfun('sin', z), cfun('cos', z)); if (f === 'ctg' || f === 'cot') return cdv(cfun('cos', z), cfun('sin', z));
  if (f === 'abs') return [Math.hypot(z[0], z[1]), 0]; if (f === 'arg') return [Math.atan2(z[1], z[0]), 0]; if (f === 'conj') return [z[0], -z[1]];
  if (f === 'arctg' || f === 'arctan' || f === 'atan') return [Math.atan(creal(z)), 0];
  if (f === 'arcsin') return [Math.asin(creal(z)), 0]; if (f === 'arccos') return [Math.acos(creal(z)), 0];
  throw 'fn'; }
export function parseC(text) {
  const s = String(text).replace(/^[^=]*=/, '').replace(/≈.*$/, '').replace(/\s*\(\s*[-+−]?[\d.,]+\s*°\s*\)\s*$/, '')
    .replace(/[−–]/g, '-').replace(/[·×⋅∙]/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/³/g, '^3').trim();
  const T = []; let i = 0;
  while (i < s.length) {
    const c = s[i], rest = s.slice(i);
    if (/\s/.test(c)) { i++; continue; }
    let m = /^(\d+(?:[.,]\d+)?|[.,]\d+)/.exec(rest);
    if (m) { T.push({ t: 'n', v: parseFloat(m[0].replace(',', '.')) }); i += m[0].length; continue; }
    m = /^[a-zA-Zπ]+/.exec(rest);
    if (m) { let w = m[0]; i += w.length;
      while (w) { const k = CN.find(x => w.toLowerCase().startsWith(x)); if (!k) throw 'name'; w = w.slice(k.length);
        T.push(CF[k] ? { t: 'f', v: k } : k === 'rad' ? { t: 'rad' } : { t: 'n', v: k === 'pi' || k === 'π' ? [Math.PI, 0] : k === 'e' ? [Math.E, 0] : [0, 1] }); }
      continue; }
    if (c === '√') T.push({ t: 'f', v: 'sqrt', atom: true }); else if (c === '°') T.push({ t: 'deg' });
    else if ('+-*/^()'.includes(c)) T.push({ t: c }); else throw 'char';
    i++;
  }
  let p = 0; const pk = () => T[p] || {}, eat = t => { if (pk().t !== t) throw 'syntax'; p++; };
  const starts = x => x.t === 'n' || x.t === 'f' || x.t === '(';
  const num = v => Array.isArray(v) ? v : [v, 0];
  function expr() { let v = term(); while (pk().t === '+' || pk().t === '-') { const o = T[p++].t, w = term(); v = o === '+' ? [v[0] + w[0], v[1] + w[1]] : [v[0] - w[0], v[1] - w[1]]; } return v; }
  function term(inFn) { let v = unary();
    for (;;) { const t = pk();
      if (t.t === '*' || t.t === '/') { p++; const w = unary(); v = t.t === '*' ? cm(v, w) : cdv(v, w); }
      else if (starts(t) && !(inFn && t.t === 'f')) v = cm(v, unary());   // implicit product: 2i, 3(1+i), √13(cos …)
      else return v; } }
  function unary() { if (pk().t === '-') { p++; const v = unary(); return [-v[0] || 0, -v[1] || 0]; } if (pk().t === '+') { p++; return unary(); } return power(); }
  function power() { const v = post(); if (pk().t === '^') { p++; return cpow(v, unary()); } return v; }
  function post() { let v = prim(); for (;;) { if (pk().t === 'deg') { p++; v = [v[0] * Math.PI / 180, v[1] * Math.PI / 180]; } else if (pk().t === 'rad') p++; else return v; } }
  function prim() { const t = T[p++] || {};
    if (t.t === 'n') return num(t.v);
    if (t.t === '(') { const v = expr(); eat(')'); return v; }
    if (t.t === 'f') { const a = t.atom || pk().t === '(' ? post() : term(true); return cfun(t.v, a); }   // cos π/3 = cos(π/3); √13(…) = √13·(…)
    throw 'syntax'; }
  if (!T.length) throw 'empty';
  const v = expr(); if (p < T.length) throw 'syntax';
  if (!isFinite(v[0]) || !isFinite(v[1])) throw 'nan';
  return { re: Math.abs(v[0]) < 1e-12 ? 0 : v[0], im: Math.abs(v[1]) < 1e-12 ? 0 : v[1] };
}

// ---------- a typed formula as LaTeX, as it is written in class (teacher review 2026-12-22): (-1)^n → (−1)ⁿ, n/(2n+1) → a fraction ----------
// The same grammar as compileFn: numbers (decimal comma or dot), the variable, + − * / ^, ( ), sqrt sin cos tan atan log exp abs, pi, e.
// Returns null when the text cannot be read (the caller then shows the text as it is).
export function fnTex(text) {
  const s = plainF(text).replace(/[−–]/g, '-').replace(/×|·/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/\btg\b/g, 'tan').replace(/\bln\b/g, 'log');
  const T = s.match(/\d+(?:[.,]\d+)?|[a-z]+|[-+*/^()]|\S/gi) || []; let p = 0;
  const peek = () => T[p], eat = x => { if (T[p] !== x) throw 0; p++; };
  const FN = ['sqrt', 'sin', 'cos', 'tan', 'atan', 'log', 'exp', 'abs'];
  function expr() { let a = term(); while (peek() === '+' || peek() === '-') { const o = T[p++]; a = { k: o, a, b: term() }; } return a; }
  function term() { let a = unary();
    for (;;) { const t = peek();
      if (t === '*' || t === '/') { p++; a = { k: t, a, b: unary() }; }
      else if (t !== undefined && (t === '(' || /^[a-z\d]/i.test(t))) a = { k: '*', a, b: unary(), im: 1 };
      else return a; } }
  function unary() { if (peek() === '-') { p++; return { k: 'neg', a: unary() }; } if (peek() === '+') { p++; return unary(); } return power(); }
  function power() { const a = atom(); if (peek() === '^') { p++; return { k: '^', a, b: unary() }; } return a; }
  function atom() { const t = T[p++]; if (t === undefined) throw 0;
    if (t === '(') { const e = expr(); eat(')'); return { k: '()', a: e }; }
    if (/^\d/.test(t)) return { k: 'num', v: t };
    if (FN.includes(t.toLowerCase())) { const a = atom(); return { k: 'fn', f: t.toLowerCase(), a: a.k === '()' ? a.a : a }; }
    if (/^[a-z]+$/i.test(t)) return { k: 'id', v: t };
    throw 0; }
  const strip = n => n.k === '()' ? n.a : n, par = x => '\\left(' + x + '\\right)';
  const dec = v => (window.MQ && window.MQ.dec && window.MQ.dec() === '.') ? v.replace(',', '.') : v.replace(/[.,]/, '{,}');
  function tx(n) {
    switch (n.k) {
      case 'num': return dec(n.v);
      case 'id': return n.v === 'pi' ? '\\pi' : n.v;
      case '()': return par(tx(n.a));
      case '+': return tx(n.a) + '+' + tx(n.b);
      case '-': { const b = n.b.k === '+' || n.b.k === '-' ? par(tx(n.b)) : tx(n.b); return tx(n.a) + '-' + b; }
      case 'neg': return '-' + (n.a.k === '+' || n.a.k === '-' ? par(tx(n.a)) : tx(n.a));
      case '/': return '\\dfrac{' + tx(strip(n.a)) + '}{' + tx(strip(n.b)) + '}';
      case '*': { const a = tx(n.a), b = tx(n.b), bare = /^[a-z(\\]/i.test(b) && !/^\\dfrac/.test(b) && (n.a.k === 'num' || n.im) && n.b.k !== 'num';
        return a + (bare ? (/^[a-z]/i.test(b) && /[a-z]$/i.test(a) ? '\\,' : '') : '\\cdot ') + b; }
      case '^': { const base = ['+', '-', '*', '/', 'neg', '^'].includes(n.a.k) ? par(tx(n.a)) : tx(n.a); return '{' + base + '}^{' + tx(strip(n.b)) + '}'; }
      case 'fn': { const a = tx(n.a);
        if (n.f === 'sqrt') return '\\sqrt{' + a + '}'; if (n.f === 'abs') return '\\left|' + a + '\\right|';
        if (n.f === 'exp') return 'e^{' + a + '}';
        const nm = { sin: '\\sin', cos: '\\cos', tan: '\\operatorname{tg}', atan: '\\operatorname{arctg}', log: '\\ln' }[n.f];
        return nm + (n.a.k === 'id' || n.a.k === 'num' ? '\\,' + a : par(a)); }
    }
    throw 0;
  }
  try { const n = expr(); if (p < T.length) return null; return tx(n); } catch (e) { return null; }
}
