// The History subject's scenes (dist/history.html). Inlined into the page's module script, which imports THREE, OrbitControls and
// RoundedBoxGeometry. One WebGL canvas; each scene is a list of steps that animate in turn, in 3D (three.js) and in 2D (SVG).
// Kinds (content/history/base.py): tl (timeline road), map (views 'world', 'globe', 'ca', 'uz'), sch (diagram), bars (chart),
// parl (hemicycle), bat (battle choreographies, BATS below). Text never goes inside the picture's way: captions are the page's.
// histStage(o): o.geo (content/history/geo.json), o.lang() -> 'uz'|'ru'|'en', o.onStep(i, n), o.cnames {ISO: {uz, ru, en}}.
function histStage(o) {
  let R;
  try { R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  if (!R.getContext()) return null;
  R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const CV = R.domElement; CV.className = 'h3d';
  const tx = v => v == null ? '' : (typeof v === 'string' ? v : (v[o.lang()] || v.uz || ''));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const col = c => new THREE.Color(c);
  // ---------------------------------------------------------------------------------------------------- the frame loop
  let box = null, ov = null, flat = null, cam = null, ctl = null, SC = null, scene = null, raf = 0, last = 0, tw = [], busy = 0, cost = 16, skip = 0, T0 = performance.now(), HT = 0, RUN = false, SETTLE = 0;
  const tween = (dur, fn, delay = 0, done) => { const t = { s: performance.now() + delay, d: Math.max(1, dur), fn, done }; tw.push(t); busy = Math.max(busy, t.s + dur); return t; };
  function size() { if (!box) return; const w = box.clientWidth || 600, h = box.clientHeight || 400; R.setSize(w, h, false); if (cam) { cam.aspect = w / h; cam.updateProjectionMatrix(); } }
  const RO = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => size()) : null;
  const DQ = { n: 0, s: 0, iv: 16 };
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!box || !box.isConnected) { stop(); return; }
    if (box.dataset.v === '2' || document.hidden) return;
    // smooth, not jumpy (teacher 2026-12-24: "lagging, not smooth"): every frame is drawn; a slow computer gets a lower drawing
    // resolution (down to 0.6 px per CSS px) instead of skipped frames; very slow software WebGL still skips some frames
    DQ.iv = DQ.iv * .9 + Math.min(100, now - (last || now)) * .1;
    if (++DQ.n > 30) { DQ.n = 0; const pr = R.getPixelRatio(), top = Math.min(window.devicePixelRatio || 1, 1.5);
      if ((cost > 24 || DQ.iv > 28) && pr > .6) { R.setPixelRatio(Math.max(.6, pr - .2)); size(); }
      else if (cost < 9 && DQ.iv < 19 && pr < top) { R.setPixelRatio(Math.min(top, pr + .2)); size(); } }
    if (cost > 60 && (skip = (skip + 1) % 2) !== 0) return;
    const t0 = performance.now(), dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    { const run = tw; tw = []; const keep = run.filter(t => { const k = clamp((now - t.s) / t.d, 0, 1); if (now < t.s) return true; t.fn(ease(k), k); if (k >= 1) { if (t.done) t.done(); return false; } return true; }); tw = keep.concat(tw); }   // a tween started inside another one (tw gets new entries while this runs) is kept, not lost
    if (ctl) ctl.update();
    // the scene moves only while Play is on (owner 2027-01-01: "Only if the button play presses show animations"); after a step change
    // it has a moment to settle into that step, then it stands still until Play
    const live = RUN || now < SETTLE; if (live) HT += dt;
    if (SC && SC.tick && (live || HT === 0)) SC.tick(HT, live ? dt : 0);
    // a crowded step turns the camera to its clearest view, higher up if needed, once the step has settled (app/web/view.js, MAT-17)
    if (VQ && now > VQ && now > busy && !tw.length && window.MQVIEW && (!window.MQSTILL || MQSTILL.idle)) { VQ = 0;
      const d = MQVIEW.best({ cam, ctl, labels, els: () => LB.map(L => L.e), box });
      if (d) { const a = cam.position.clone(), t = ctl.target.clone(), r = a.distanceTo(t), P = new THREE.Vector3();
        tween(900, k => { P.lerpVectors(a, d, k).sub(t).setLength(r).add(t); cam.position.copy(P); cam.lookAt(t); }); } }
    let lk = LB.length; for (const L of LB) lk += (L.on ? 7 : 1) + L.e.innerHTML.length * 3;   // a label added, removed or rewritten counts as a change
    const lch = lk !== LKEY; LKEY = lk;
    if (!window.MQSTILL || MQSTILL.need('hist', scene, cam, tw.length > 0 || now < busy || lch)) { R.render(scene, cam); labels(); }   // drawn only when something changed (app/web/still.js)
    cost = cost * .9 + (performance.now() - t0) * .1;
  }
  let LKEY = -1, VQ = 0;
  function stop() { cancelAnimationFrame(raf); raf = 0; }
  // labels: HTML over the canvas, so text stays sharp and in the reader's language
  let LB = [];
  function lab(html, pos, cls = '') { const e = document.createElement('div'); e.className = 'hl ' + cls; e.innerHTML = html; ov.appendChild(e); const L = { e, p: pos.clone ? pos.clone() : pos, on: true, a: 1 }; LB.push(L); return L; }
  function dropLabels(keep) { LB = LB.filter(L => { if (keep && keep(L)) return true; L.e.remove(); return false; }); }
  const V = new THREE.Vector3();
  function labels() {
    if (!ov) return; const w = box.clientWidth, h = box.clientHeight;
    for (const L of LB) {
      const p = typeof L.p === 'function' ? L.p() : L.p; if (!p) { L.e.style.opacity = 0; continue; }
      // a country's name on the far side of the globe is hidden (it showed over the near side)
      const back = L.gl && p.x * cam.position.x + p.y * cam.position.y + p.z * cam.position.z < .15 * p.length() * cam.position.length();
      V.copy(p).project(cam); const vis = !back && L.on && V.z < 1 && V.x > -1.15 && V.x < 1.15 && V.y > -1.15 && V.y < 1.15;
      L.x = (V.x + 1) / 2 * w; L.y = (1 - V.y) / 2 * h; L.vis = vis && L.a > .05;
    }
    const sh = LB.filter(L => L.vis && /\b(unit|pin|ctry|place)\b/.test(L.e.className)).sort((a, b) => a.y - b.y), done = [];
    for (const L of sh) { if (!L.w || !(L.n = (L.n || 0) + 1) || L.n % 30 === 0) { L.w = L.e.offsetWidth || 60; L.h = L.e.offsetHeight || 18; }
      let y = L.y; for (let pass = 0; pass < 4; pass++) { let moved = false; for (const M of done) { if (Math.abs(M.x - L.x) < (M.w + L.w) / 2 && Math.abs(M.y2 - y) < (M.h + L.h) / 2) { y = M.y2 + (M.h + L.h) / 2 + 1; moved = true; } } if (!moved) break; }
      // a country's name that would be pushed far from its country is left out instead (owner 2026-12-24: on the globe with 70 countries
      // the names stacked into one long column); names are placed top to bottom, so the one higher on the screen keeps its place
      if (/\bctry\b/.test(L.e.className) && y - L.y > L.h * 1.1) { L.vis = false; continue; }
      L.y2 = y; done.push(L); }
    for (const L of LB) { const y = L.y2 != null && L.vis ? L.y2 : L.y; L.y2 = null;
      L.e.style.transform = `translate(${L.x.toFixed(1)}px,${y.toFixed(1)}px)`; L.e.style.transition = L.vis ? '' : 'none'; L.e.style.opacity = L.vis ? L.a : 0; }   // a hidden label goes at once (fading, it was covered by the next)
    if (window.MQVIEW) MQVIEW.declutter(LB.filter(L => L.vis).reverse().map(L => ({ e: L.e })), box);   // none covers another, none leaves the picture (app/web/view.js)
  }
  // ---------------------------------------------------------------------------------------------------- real models
  // app/history/models/<name>.js (Sketchfab, CC BY 4.0, meshopt + WebP) sets window.MQHM[name] to a GLB in base64; loaded
  // only when a scene asks for it. model(name) gives a fresh copy (people keep their own skeleton, so each can take a pose).
  // a soft room reflected in metal (brass and steel are black without something to reflect); made once, on first use
  let ENV = null; const envMap = () => ENV || (ENV = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture);
  // the dove of the peace look (glob8): the rigged model's pose baked once into a plain white mesh of length 1, nose along +z
  // (its skinned mesh and clip did not draw reliably on the map)
  let DOVEG = null; const DOVEM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .5 });
  const doveGeo = () => DOVEG || (DOVEG = model('dove').then(D => { D.updateMatrixWorld(true); const pos = [], idx = []; let base = 0; const v = new THREE.Vector3();
    D.traverse(o => { if (!o.isMesh) return; const ga = o.geometry.attributes.position, n = ga.count;
      for (let k = 0; k < n; k++) { v.fromBufferAttribute(ga, k); if (o.isSkinnedMesh) { o.applyBoneTransform(k, v); v.applyMatrix4(o.bindMatrix.clone().invert()).applyMatrix4(o.matrixWorld); } else v.applyMatrix4(o.matrixWorld); pos.push(v.x, v.y, v.z); }
      const ix = o.geometry.index; if (ix) for (let k = 0; k < ix.count; k++) idx.push(base + ix.getX(k)); else for (let k = 0; k < n; k++) idx.push(base + k); base += n; });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeBoundingBox();
    const b = g.boundingBox, sz = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3()); g.translate(-c.x, -c.y, -c.z); g.scale(1 / Math.max(sz.x, sz.y, sz.z), 1 / Math.max(sz.x, sz.y, sz.z), 1 / Math.max(sz.x, sz.y, sz.z)); g.computeVertexNormals(); return g; }));
  const GL = new GLTFLoader(); GL.setMeshoptDecoder(MeshoptDecoder); const HM = {}, HA = {};   // HA[name]: the model's animations
  function model(name) {
    if (!HM[name]) HM[name] = new Promise((ok, no) => {
      if (window.MQHM && window.MQHM[name]) return ok();
      const e = document.createElement('script'); e.src = `hist/m/${name}.js`; e.onload = ok; e.onerror = no; document.head.appendChild(e);
    }).then(async () => { await MeshoptDecoder.ready; const bin = Uint8Array.from(atob(window.MQHM[name]), c => c.charCodeAt(0)); delete window.MQHM[name];
      const g = await new Promise((r, j) => GL.parse(bin.buffer, '', r, j)); HA[name] = g.animations; g.scene.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } }); return g.scene; });
    return HM[name].then(sc => SkeletonUtils.clone(sc));
  }
  // a packed data file (models/<name>.js holds base64), e.g. the real Tashkent: the bytes, loaded once
  const HR = {};
  function rawData(name) {
    if (!HR[name]) HR[name] = new Promise((ok, no) => {
      if (window.MQHM && window.MQHM[name]) return ok();
      const e = document.createElement('script'); e.src = `hist/m/${name}.js`; e.onload = ok; e.onerror = no; document.head.appendChild(e);
    }).then(() => { const b = atob(window.MQHM[name]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); delete window.MQHM[name]; return u; });
    return HR[name];
  }
  // pose a Renderpeople figure: rot = {bone-name start: [x, y, z]} added to the rest pose (the bones' axes, found by trial:
  // upperarm y+ lowers the arm from the A-pose, z- swings it forward; lowerarm z- bends the elbow; upperleg z+ lifts the thigh, lowerleg z- bends the knee)
  function pose(fig, rot) { if (!fig.userData.rest) { fig.userData.rest = {}; fig.traverse(b => { if (b.isBone) fig.userData.rest[b.name] = b.quaternion.clone(); }); }
    fig.traverse(b => { if (!b.isBone) return; const r0 = fig.userData.rest[b.name]; b.quaternion.copy(r0); for (const k in rot) if (b.name.startsWith(k)) b.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot[k]))); }); }
  // ---------------------------------------------------------------------------------------------------- shared look
  function stage(bg, fogNear, fogFar) {
    const s = new THREE.Scene(); s.background = col(bg); if (fogFar) s.fog = new THREE.Fog(bg, fogNear, fogFar);
    s.add(new THREE.HemisphereLight(0xffffff, 0x8a7a5a, 1.15));
    const sun = new THREE.DirectionalLight(0xfff1dc, 2.1); sun.position.set(30, 60, 25); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    const c = sun.shadow.camera; c.left = -70; c.right = 70; c.top = 50; c.bottom = -50; c.far = 200; sun.shadow.bias = -.0004; s.add(sun); s.userData.sun = sun;
    return s;
  }
  // the camera each step asks for, a little further out than the scene says (owner 2026-12-23: slides open zoomed out, so what is on
  // the desk is seen), times the zoom the reader chose: once they zoom in or out, the next steps keep that zoom
  // owner 2026-12-23: "don't let the users go outside the borders of the world": on every slide the reader may zoom out to 1.45 times
  // the step's own view at most, and may move the view no further than 0.7 of that distance from what the step shows (a scene with
  // its own limits, SC.lim, or a field box, SC.box, keeps those instead)
  let ZOOM = 1, WANT = 0, MX0 = 1e9, ANCH = null, ANR = 0, CAMMOVE = 0;
  function camAt(pos, tgt, dur = 1400) {
    const z = SC && SC.zoom != null ? SC.zoom : 1.15, f = z * ZOOM, d = pos.clone().sub(tgt), L = d.length(), mn = ctl.minDistance || 0;
    if (SC && !SC.lim) { ctl.maxDistance = Math.min(MX0, Math.max(L * z * 1.45, mn * 1.5)); ANCH = SC.box ? null : tgt.clone(); ANR = L * z * .7; }
    const mx = ctl.maxDistance || 1e9;
    WANT = clamp(L * f, mn, mx); pos = tgt.clone().add(d.setLength(WANT));
    if (!dur) { cam.position.copy(pos); ctl.target.copy(tgt); return; }
    const p0 = cam.position.clone(), t0 = ctl.target.clone(); CAMMOVE++;
    tween(dur, k => { cam.position.lerpVectors(p0, pos, k); ctl.target.lerpVectors(t0, tgt, k); }, 0, () => { CAMMOVE = Math.max(0, CAMMOVE - 1); });
  }
  const mat = (c, o2 = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: col(c), roughness: .75, metalness: .05 }, o2));
  function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData.c = c; return t; }
  // =============================================================================================== MAP
  // countries are labelled with their two-letter ISO code (owner 2027-01-01: "rename countries to their 2 letter names, Uzbekistan
  // to UZ"; content/history/iso2.json, tools/history/iso2.py); the few disputed areas with no code keep their names
  const UZN = Object.assign({}, o.cnames || {}); for (const k in (o.iso2 || {})) UZN[k] = { uz: o.iso2[k], ru: o.iso2[k], en: o.iso2[k] };
  const GEO = o.geo;
  function views(v) {
    if (v === 'world' || v === 'globe') return { lon0: -180, lon1: 180, lat0: -58, lat1: 84, kx: 1 / 3, ky: 1 / 3, cx: 0, cy: 13, layer: GEO.world };
    const [a, b, c, d] = GEO.frame, k = Math.cos(40 * Math.PI / 180); return { lon0: a, lon1: c, lat0: b, lat1: d, kx: k, ky: 1, cx: 68, cy: 40, layer: GEO.ca, fine: true };
  }
  // a step that lists regions in seq without colours: each gets its own colour, so all of them light up in turn
  const SEQC = ['#e76f51', '#f4a261', '#e9c46a', '#2a9d8f', '#3a86ff', '#7c5cff', '#e05d7b', '#13a58a', '#c9a227', '#1d6fa5', '#b07d2b', '#5e60ce', '#ff8a3d', '#43aa8b'];
  function seqHi(st) { const hi = Object.assign({}, st.hi || {}); if (Array.isArray(st.seq)) st.seq.forEach((id, n) => { if (!hi[id]) hi[id] = SEQC[n % SEQC.length]; }); return hi; }
  function mapScene(sc) {
    const globe = sc.view === 'globe' || sc.style === 'globe', v = views(globe ? 'globe' : sc.view), uz = sc.view === 'uz', L = LOOK[sc.style] || LOOK[globe ? 'globe' : 'table'];
    const P = (lon, lat) => new THREE.Vector2((lon - v.cx) * v.kx, (lat - v.cy) * v.ky);
    const W3 = (lon, lat, h = 0) => { if (globe) { const r = 10 + h, a = lon * Math.PI / 180, b = lat * Math.PI / 180; return new THREE.Vector3(r * Math.cos(b) * Math.cos(a), r * Math.sin(b), -r * Math.cos(b) * Math.sin(a)); } const p = P(lon, lat); return new THREE.Vector3(p.x, h, -p.y); };
    const s = stage(L.bg, 60, sc.view === 'world' ? 420 : 160); if (globe || L.noFog) s.fog = null; if (L.dim) dim(s, L.dim[0], L.dim[1]);
    const layer = globe ? GEO.world : v.layer;
    // the base map: land, borders, rivers and lakes painted on a canvas, in the look's colours
    const TW = 4096, TH = globe ? 2048 : Math.round(4096 * ((v.lat1 - v.lat0) * v.ky) / ((v.lon1 - v.lon0) * v.kx));
    const bx = globe ? { l0: -180, l1: 180, a0: -90, a1: 90 } : { l0: v.lon0, l1: v.lon1, a0: v.lat0, a1: v.lat1 };
    const cx = lon => (lon - bx.l0) / (bx.l1 - bx.l0) * TW, cy = lat => (bx.a1 - lat) / (bx.a1 - bx.a0) * TH;
    const ring = (g, pts) => { g.moveTo(cx(pts[0][0]), cy(pts[0][1])); for (let i = 1; i < pts.length; i++) g.lineTo(cx(pts[i][0]), cy(pts[i][1])); g.closePath(); };
    let hiNow = {}, lights = null, realBase = null, NASA = false, TWK = null, CUR = -1; const SHOOT = [], SUNV = { value: new THREE.Vector3(0, 0, 1) };
    function paint(g, w, h) {   // (owner 2026-12-23: on paper maps the sea is washed blue so it reads as water)
      const sea = g.createLinearGradient(0, 0, 0, h); sea.addColorStop(0, L.sea[0]); sea.addColorStop(1, L.sea[1]); g.fillStyle = sea; g.fillRect(0, 0, w, h);
      if (L.paper) { paperNoise(g, w, h); g.fillStyle = 'rgba(60,130,190,.3)'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(90,60,30,.10)'; g.lineWidth = 2; for (let y = 20; y < h; y += 26) { g.beginPath(); for (let x = 0; x <= w; x += 40) g.lineTo(x, y + Math.sin(x * .02 + y) * 3); g.stroke(); } }
      if (L.real) { if (!realBase && !NASA) { realBase = document.createElement('canvas'); realBase.width = w; realBase.height = h; realEarth(realBase.getContext('2d'), w, h, layer, ring, cx, cy); } g.drawImage(realBase, 0, 0);
        // a lit country keeps its relief: its colour is laid over the land, not instead of it
        g.globalAlpha = .72; for (const c of layer.concat(uz ? GEO.uzr : [])) { if (!hiNow[c.id]) continue; g.beginPath(); c.r.forEach(r => ring(g, r)); g.fillStyle = hiNow[c.id]; g.fill(); } g.globalAlpha = 1;
        // owner 2026-12-24: each lit country painted in its own flag (flag-icons, MIT), the flag stretched over the country's largest part
        if (globe) for (const c of layer) { const im = hiNow[c.id] && flagImg(c.id); if (!im) continue; const big = c.r.reduce((a2, r) => r.length > a2.length ? r : a2, c.r[0]);
          let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; big.forEach(([lo, la]) => { x0 = Math.min(x0, cx(lo)); x1 = Math.max(x1, cx(lo)); y0 = Math.min(y0, cy(la)); y1 = Math.max(y1, cy(la)); });
          g.save(); g.beginPath(); c.r.forEach(r => ring(g, r)); g.clip(); g.globalAlpha = .95; g.drawImage(im, x0, y0, Math.max(2, x1 - x0), Math.max(2, y1 - y0)); g.restore(); } }
      else for (const c of layer) { g.beginPath(); c.r.forEach(r => ring(g, r)); g.fillStyle = (globe && hiNow[c.id]) || L.land(c.id, uz); g.fill(); }
      if (L.lights) { if (!lights) { lights = document.createElement('canvas'); lights.width = w; lights.height = h; cityLights(lights.getContext('2d'), layer, cx, cy, globe ? 6000 : 4000); } g.drawImage(lights, 0, 0); }
      if (v.fine && !L.lights) { const mt = [[73, 39.4, 3.2], [71, 39, 1.8], [75.5, 41.8, 3.4], [80, 42.5, 4], [86, 43, 3.4], [70.5, 36.5, 2.6], [76, 36, 3.8], [82, 35, 5], [88, 33, 5]];
        for (const [lo, la, r] of mt) { const gr = g.createRadialGradient(cx(lo), cy(la), 0, cx(lo), cy(la), r * TW / (bx.l1 - bx.l0)); gr.addColorStop(0, 'rgba(150,125,90,.24)'); gr.addColorStop(.6, 'rgba(150,125,90,.08)'); gr.addColorStop(1, 'rgba(150,125,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }
      g.lineJoin = 'round'; g.strokeStyle = L.border; g.lineWidth = v.fine ? 3 : globe ? 1.6 : 2.2; if (L.glowB) { g.shadowColor = L.border; g.shadowBlur = 10; }
      if (globe) for (const c of layer.concat(uz ? GEO.uzr : [])) { if (!hiNow[c.id]) continue; g.save(); g.shadowColor = 'rgba(255,255,255,.9)'; g.shadowBlur = 14; g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.beginPath(); c.r.forEach(r => ring(g, r)); g.stroke(); g.restore(); }
      const ERA = sc.era && GEO.era && GEO.era.eras[sc.era];
      if (ERA) { // the borders of that year (CShapes 2.0): each state tinted, its border drawn strong, its name written on it; today's borders faint
        g.save(); g.globalAlpha = .18; for (const c of layer) { g.beginPath(); c.r.forEach(r => ring(g, r)); g.stroke(); } g.restore();
        const tint = { '7020': 'rgba(201,120,40,.42)', '7030': 'rgba(40,140,120,.42)', '365': 'rgba(150,60,60,.22)', '700': 'rgba(110,120,60,.25)', '630': 'rgba(90,90,150,.22)', '710': 'rgba(160,140,60,.22)' };
        for (const u of ERA) { g.beginPath(); u.r.forEach(r => ring(g, r)); g.fillStyle = tint[u.id] || 'rgba(120,110,100,.16)'; g.fill('evenodd'); }
        g.strokeStyle = L.paper ? '#5a3a1c' : L.border; g.lineWidth = 6; for (const u of ERA) { g.beginPath(); u.r.forEach(r => ring(g, r)); g.stroke(); }
        g.textAlign = 'center'; g.textBaseline = 'middle';
        for (const u of ERA) { const big = u.r.reduce((a, r) => r.length > a.length ? r : a, []); let x = 0, y = 0; big.forEach(p => { x += p[0]; y += p[1]; }); x /= big.length; y /= big.length;
          const prot = u.st === 'protectorate' && ['7020', '7030'].includes(u.id), at = prot ? [x * .5 + u.cap[0] * .5, y * .5 + u.cap[1] * .5 - .6] : u.id === '365' ? [67.5, 44.2] : [x, y];
          if (at[0] < bx.l0 + 1 || at[0] > bx.l1 - 1 || at[1] < bx.a0 + 1 || at[1] > bx.a1 - 1) continue;
          const nm = u.n[{ uz: 0, ru: 1, en: 2 }[o.lang()] || 0], fs = prot || u.id === '365' ? 56 : 40; g.font = `italic 700 ${fs}px Georgia, serif`;
          g.lineWidth = 10; g.strokeStyle = 'rgba(250,240,215,.85)'; g.strokeText(nm, cx(at[0]), cy(at[1])); g.fillStyle = prot ? '#3b1d08' : 'rgba(60,40,25,.8)'; g.fillText(nm, cx(at[0]), cy(at[1])); }
        g.font = `700 70px Georgia, serif`; g.textAlign = 'left'; g.fillStyle = 'rgba(70,40,20,.75)'; g.fillText(sc.era, cx(bx.l0) + 60, cy(bx.a1) + 90);
      } else for (const c of layer) { g.beginPath(); c.r.forEach(r => ring(g, r)); g.stroke(); }
      g.shadowBlur = 0;
      if (uz && !ERA) { g.strokeStyle = L.paper ? 'rgba(84,56,28,.55)' : 'rgba(120,110,90,.55)'; g.lineWidth = 1.6; g.setLineDash([8, 6]); for (const c of GEO.uzr) { g.beginPath(); c.r.forEach(r => ring(g, r)); g.stroke(); } g.setLineDash([]); }
      if (v.fine || globe) { g.strokeStyle = L.river; g.lineCap = 'round';
        for (const k in GEO.rivers) { g.lineWidth = ['amu', 'syr', 'indus'].includes(k) ? 5 : 3; for (const ln of GEO.rivers[k]) { g.beginPath(); g.moveTo(cx(ln[0][0]), cy(ln[0][1])); ln.slice(1).forEach(p => g.lineTo(cx(p[0]), cy(p[1]))); g.stroke(); } }
        g.fillStyle = L.lake; for (const lk of GEO.lakes) { g.beginPath(); ring(g, lk.r); g.fill(); } }
      g.strokeStyle = L.grat; g.lineWidth = 1.2;
      for (let lo = -180; lo <= 180; lo += 10) { g.beginPath(); g.moveTo(cx(lo), 0); g.lineTo(cx(lo), h); g.stroke(); }
      for (let la = -80; la <= 80; la += 10) { g.beginPath(); g.moveTo(0, cy(la)); g.lineTo(w, cy(la)); g.stroke(); }
      // the seas by name (owner 2026-12-23: "Caspian Sea named")
      if (!globe && bx.l0 < 49 && bx.l1 > 53 && bx.a0 < 40 && bx.a1 > 44) { const li = { uz: 0, ru: 1, en: 2 }[o.lang()] || 0, t = ["Kaspiy dengizi", 'Каспийское море', 'Caspian Sea'][li];
        g.save(); g.translate(cx(50.6), cy(42.2)); g.rotate(-1.2); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `italic 700 ${v.fine ? 70 : 50}px Georgia, serif`;
        g.lineWidth = 8; g.strokeStyle = 'rgba(255,255,255,.7)'; g.strokeText(t, 0, 0); g.fillStyle = '#1f5f8a'; g.fillText(t, 0, 0); g.restore(); }
      if (L.compass && !globe) compass(g, w * .9, h * .8, Math.min(w, h) * .07);
      if (L.vign && !globe) vignette(g, w, h, L.vign);
    }
    const tex = canvasTex(TW, TH, paint);
    let base, clouds = null, scan = null;
    if (globe) {
      base = new THREE.Mesh(new THREE.SphereGeometry(10, 128, 80), new THREE.MeshStandardMaterial({ map: tex, roughness: .78, metalness: .05 })); s.add(base);
      // the sea shines where the sun falls on it, the land does not: a roughness map from the land shapes
      if (L.real) { base.material.roughnessMap = canvasTex(1024, 512, (g, w, h) => { g.fillStyle = '#4a4a4a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; for (const c of layer) { g.beginPath(); c.r.forEach(r => { g.moveTo((r[0][0] + 180) / 360 * w, (90 - r[0][1]) / 180 * h); r.forEach(p => g.lineTo((p[0] + 180) / 360 * w, (90 - p[1]) / 180 * h)); g.closePath(); }); g.fill(); } });
        base.material.roughness = 1; base.material.metalness = 0; }
      // the atmosphere: a soft blue rim, brighter at the edge of the disc
      const atm = new THREE.Mesh(new THREE.SphereGeometry(10.9, 64, 48), new THREE.ShaderMaterial({ transparent: true, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
        fragmentShader: 'varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.2); gl_FragColor = vec4(0.35, 0.65, 1.0, f * 0.9); }' })); if (!L.real) s.add(atm);   // owner 2026-12-24: no blue ring round the real Earth
      stars(s, 1800, 160);
      s.userData.sun.position.set(-40, 25, 50); s.userData.sun.intensity = 2.4;
      // owner, 2026-12-23 (photos 15-16): the Earth as it looks from space (NASA Blue Marble, public domain; tools/history/earth.py), its
      // night side lit by the cities (NASA Earth at night), a deep sky with the Milky Way, twinkling stars and shooting stars
      if (L.real) {
        const img = n => rawData(n).then(u => new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = URL.createObjectURL(new Blob([u], { type: 'image/jpeg' })); })).catch(() => null);
        img('earth').then(im => { if (!im) return; realBase = document.createElement('canvas'); realBase.width = TW; realBase.height = TH; realBase.getContext('2d').drawImage(im, 0, 0, TW, TH); NASA = true;
          if (clouds) clouds.visible = false; paint(tex.userData.c.getContext('2d'), TW, TH); tex.needsUpdate = true; });
        img('earthnight').then(im => { if (!im) return; const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; const m = base.material; m.emissiveMap = t; m.emissive = new THREE.Color(0xffd9a0); m.emissiveIntensity = 1.4;
          m.onBeforeCompile = sh => { sh.uniforms.sunV = SUNV; sh.fragmentShader = 'uniform vec3 sunV;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= smoothstep(0.05, -0.3, dot(normal, sunV));'); }; m.needsUpdate = true; });
      }
      const sky = canvasTex(2048, 1024, (g, w, h) => { g.fillStyle = '#01020a'; g.fillRect(0, 0, w, h);
        // the Milky Way: a soft band of light with dust lanes, then thousands of faint stars thickest along it
        for (let k = 0; k < 900; k++) { const x = Math.random() * w, y = h * .5 + Math.sin(x / w * 6.283) * h * .18 + (Math.random() - .5) * h * .16, r = 20 + Math.random() * 70, gr = g.createRadialGradient(x, y, 0, x, y, r);
          gr.addColorStop(0, `rgba(${170 + Math.random() * 60 | 0},${160 + Math.random() * 50 | 0},${200 + Math.random() * 55 | 0},.05)`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
        for (let k = 0; k < 9000; k++) { const band = Math.random() < .55, x = Math.random() * w, y = band ? h * .5 + Math.sin(x / w * 6.283) * h * .18 + (Math.random() - .5) * h * .22 : Math.random() * h, a = Math.random();
          g.fillStyle = `rgba(255,${235 + Math.random() * 20 | 0},${220 + Math.random() * 35 | 0},${.25 + a * .6})`; g.fillRect(x, y, a > .97 ? 2 : 1, a > .97 ? 2 : 1); } });
      const skyM = new THREE.Mesh(new THREE.SphereGeometry(190, 48, 32), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, depthWrite: false, fog: false })); skyM.rotation.z = .5; s.add(skyM);
      // the real sky: ESO's 360-degree photograph of the Milky Way (ESO/S. Brunier, CC BY 4.0), in place of the drawn one once loaded
      if (L.real) rawData('milkyway').then(u => { const im = new Image(); im.onload = () => { const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; skyM.material.map = t; skyM.material.color.setScalar(.85); skyM.material.needsUpdate = true; }; im.src = URL.createObjectURL(new Blob([u], { type: 'image/jpeg' })); }).catch(() => {});
      // bright stars that twinkle
      { const n = 160, g2 = new THREE.BufferGeometry(), p = [], c = []; for (let k = 0; k < n; k++) { const a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1), r = 150; p.push(r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a)); const t = [[1, .9, .8], [.8, .9, 1], [1, 1, 1]][k % 3]; c.push(...t); }
        g2.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g2.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
        TWK = new THREE.Points(g2, new THREE.PointsMaterial({ size: 2.6, map: canvasTex(64, 64, (g, w) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.2, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true })); s.add(TWK); }
      // shooting stars: a bright head and a fading tail that cross the sky now and then
      const tailT = canvasTex(256, 16, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.85, 'rgba(200,225,255,.7)'); gr.addColorStop(1, 'rgba(255,255,255,1)'); g.fillStyle = gr; g.fillRect(0, h * .35, w, h * .3); });
      for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(14, .35), new THREE.MeshBasicMaterial({ map: tailT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); m.visible = false; s.add(m); SHOOT.push({ m, t0: 2 + k * 3.7 + Math.random() * 2, a: null, b: null }); }

    } else {
      const w = (v.lon1 - v.lon0) * v.kx, h = (v.lat1 - v.lat0) * v.ky, c = P((v.lon0 + v.lon1) / 2, (v.lat0 + v.lat1) / 2);
      base = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: L.paper ? 1 : .92 }));
      base.rotation.x = -Math.PI / 2; base.position.set(c.x, 0, -c.y); base.receiveShadow = true; s.add(base);
      if (L.slab) { const slab = new THREE.Mesh(new THREE.BoxGeometry(w, 1.2, h), mat(L.slab)); slab.position.set(c.x, -.61, -c.y); s.add(slab); }
      // owner 2026-12-23: name the Kokand khanate. It was abolished in 1876 and became Russia's Fergana province, so on a map of a later
      // year the province is named with what it had been (an HTML label: painted on the map it showed twice under the raised regions)
      { const yr = parseInt(sc.era, 10); if (!globe && yr >= 1876 && yr <= 1924 && v.lon0 < 71 && v.lon1 > 73) lab(`<b>${esc(tx({ uz: "Farg'ona viloyati", ru: 'Ферганская область', en: 'Fergana province' }))}</b><br><small>${esc(tx({ uz: "(1876 yilgacha Qo'qon xonligi)", ru: '(до 1876 г. Кокандское ханство)', en: '(the Kokand khanate until 1876)' }))}</small>`, W3(72.8, 42.1, .2), 'place'); }
      if (L.desk) { const d = new THREE.Mesh(new THREE.PlaneGeometry(w * 3, h * 3), new THREE.MeshStandardMaterial({ map: woodTex(...(L.deskC || ['#3e2a1a', '#1d120a'])), roughness: .6 })); d.material.map.repeat.set(4, 3); d.rotation.x = -Math.PI / 2; d.position.set(c.x, -.3, -c.y); d.receiveShadow = true; s.add(d); /* .3 under the paper: closer, the desk showed through it when zoomed in */ }
      if (L.platform) { const r = Math.hypot(w, h) * .56, pf = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.02, 1.4, 96), mat('#0b1a22', { metalness: .8, roughness: .35 })); pf.position.set(c.x, -.72, -c.y); s.add(pf);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(r, .18, 8, 128), new THREE.MeshBasicMaterial({ color: 0x40ffe0 })); rim.rotation.x = Math.PI / 2; rim.position.set(c.x, 0, -c.y); s.add(rim);
        scan = new THREE.Mesh(new THREE.PlaneGeometry(w, .5), new THREE.MeshBasicMaterial({ color: 0x80fff0, transparent: true, opacity: .25, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); scan.position.set(c.x, .6, 0); s.add(scan); scan.userData = { z0: -c.y - h / 2, h }; }
      if (L.clouds) { const ct = canvasTex(1024, 512, g => { for (let k = 0; k < 120; k++) { const x = Math.random() * 1024, y = Math.random() * 512, r = 20 + Math.random() * 70, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
          g.globalCompositeOperation = 'destination-out'; [[0, 0, 140, 0], [1024, 0, 884, 0], [0, 0, 0, 110], [0, 512, 0, 402]].forEach(([x0, y0, x1, y1]) => { const e = g.createLinearGradient(x0, y0, x1, y1); e.addColorStop(0, 'rgba(0,0,0,1)'); e.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = e; g.fillRect(0, 0, 1024, 512); }); g.globalCompositeOperation = 'source-over'; });
        ct.wrapS = THREE.ClampToEdgeWrapping; clouds = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: ct, transparent: true, opacity: .55, depthWrite: false })); clouds.rotation.x = -Math.PI / 2; clouds.position.set(c.x, (v.fine ? 3 : 6), -c.y); s.add(clouds); }
    }
    if (globe && L.clouds) { const ct = canvasTex(2048, 1024, g => { for (let k = 0; k < 420; k++) { const x = Math.random() * 2048, y = 120 + Math.random() * 784, r = 14 + Math.random() * 60, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); } });
      clouds = new THREE.Mesh(new THREE.SphereGeometry(10.25, 96, 64), new THREE.MeshStandardMaterial({ map: ct, transparent: true, opacity: .55, depthWrite: false })); s.add(clouds); }
    // raised countries / regions (or hexagon tiles), built when first lit
    const EX = {}, exH = (v.fine ? .6 : 1.2) * (L.exK || 1);
    function shapeOf(c) {
      const shapes = []; for (const r of c.r) { if (r.length < 3) continue; const sh = new THREE.Shape(); r.forEach((p, i) => { const q = P(p[0], p[1]); i ? sh.lineTo(q.x, q.y) : sh.moveTo(q.x, q.y); }); shapes.push(sh); }
      const g = new THREE.ExtrudeGeometry(shapes, { depth: 1, bevelEnabled: false }); g.rotateX(-Math.PI / 2); return g;
    }
    const nameOf = (id, c) => uz && id.startsWith('UZ-') && sc.names && sc.names[id] ? sc.names[id] : UZN[id] || { uz: c.en, ru: c.ru, en: c.en };
    function feat(id) {
      if (EX[id] !== undefined) return EX[id];
      const c = (uz && id.startsWith('UZ-') ? GEO.uzr : layer).find(x => x.id === id) || (!v.fine ? null : GEO.world.find(x => x.id === id));
      if (!c) return (EX[id] = null);
      if (globe || L.hex) return (EX[id] = { m: null, c, nm: nameOf(id, c), h: 0, L: null });
      const m = new THREE.Mesh(shapeOf(c), L.ex()); m.castShadow = !L.edges; m.scale.y = .001; m.visible = false; s.add(m);
      if (L.edges) m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 25), new THREE.LineBasicMaterial({ color: 0x9ffff2, transparent: true, opacity: .9 })));
      return (EX[id] = { m, c, nm: nameOf(id, c), h: 0, L: null });
    }
    // hexagon tiles: each cell knows its country (or region) and rises when that country is lit
    let HX = null;
    if (L.hex && !globe) {
      const w = (v.lon1 - v.lon0) * v.kx, h = (v.lat1 - v.lat0) * v.ky, R = v.fine ? Math.max(.32, w / 70) : 1.05, dx = R * 1.5, dz = R * Math.sqrt(3), cells = [];
      const ids = (uz ? GEO.uzr : []).concat(layer.filter(c => c.id !== 'ATA'));
      for (let ix = 0; ix * dx <= w; ix++) for (let iz = 0; iz * dz <= h + dz; iz++) { const x = (v.lon0 - v.cx) * v.kx + ix * dx, zz = (v.lat0 - v.cy) * v.ky + iz * dz + (ix % 2 ? dz / 2 : 0), lon = x / v.kx + v.cx, lat = zz / v.ky + v.cy;
        if (lat > v.lat1 || lon > v.lon1) continue; const c = countryAt(ids, lon, lat); if (c) cells.push({ x, z: -zz, id: c.id, k: 0, t: 0 }); }
      const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(R * .93, R * .93, 1, 6), new THREE.MeshStandardMaterial({ roughness: .55, metalness: .05 }), cells.length); im.castShadow = true; im.receiveShadow = true; s.add(im);
      const base0 = col('#cfd6de'), tmp = new THREE.Color(); cells.forEach((q, j) => { q.c0 = base0.clone().offsetHSL(0, 0, (Math.sin(j * 7.3) * .03)); q.c = q.c0.clone(); im.setColorAt(j, q.c); });
      HX = { im, cells, R, H: v.fine ? 1.2 : 2.4, M: new THREE.Matrix4(), Q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 6, 0)), tmp };
      HX.put = () => { cells.forEach((q, j) => { const hh = .25 + q.k * HX.H; HX.M.compose(new THREE.Vector3(q.x, hh / 2, q.z), HX.Q, new THREE.Vector3(1, hh, 1)); im.setMatrixAt(j, HX.M); im.setColorAt(j, q.c); }); im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; };
      HX.put();
    }
    const allReg = () => GEO.uzr.map(c => c.id);
    let PINS = [], ARCS = [];
    const pinSz = () => globe ? .22 : v.fine ? .32 : .75;
    function pin(lon, lat, t, i) {
      const g = new THREE.Group(), sz = pinSz(), kind = L.pin; let ring, top = sz * 5.4;
      if (kind === 'beam') { const c = globe ? 0xffd27a : 0x6fd3ff, bh = sz * (globe ? 9 : 7);
        const beam = new THREE.Mesh(new THREE.CylinderGeometry(sz * .16, sz * .3, bh, 12, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .75, blending: THREE.AdditiveBlending, depthWrite: false })); beam.position.y = bh / 2; g.add(beam);
        const core = new THREE.Mesh(new THREE.SphereGeometry(sz * .45, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff })); g.add(core); const gl = glow(globe ? '#ffd27a' : '#6fd3ff', sz * 5, .9); gl.position.y = sz * .3; g.add(gl); top = bh + sz;
        ring = new THREE.Mesh(new THREE.RingGeometry(sz * .7, sz, 40), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .8, side: THREE.DoubleSide })); }
      else if (kind === 'ring') { const st = new THREE.Mesh(new THREE.CylinderGeometry(sz * .05, sz * .05, sz * 5, 6), new THREE.MeshBasicMaterial({ color: 0x80fff0 })); st.position.y = sz * 2.5; g.add(st);
        [1, 1.6].forEach((k, j) => { const r = new THREE.Mesh(new THREE.TorusGeometry(sz * k * .7, sz * .06, 6, 32), new THREE.MeshBasicMaterial({ color: 0x40ffe0 })); r.position.y = sz * (4 + j * .8); r.rotation.x = Math.PI / 2; g.add(r); g.userData.spin = (g.userData.spin || []).concat(r); });
        ring = new THREE.Mesh(new THREE.RingGeometry(sz * .7, sz, 6), new THREE.MeshBasicMaterial({ color: 0x40ffe0, transparent: true, opacity: .8, side: THREE.DoubleSide })); top = sz * 6; }
      else if (kind === 'seal') { const wax = new THREE.Mesh(new THREE.CylinderGeometry(sz * .95, sz * 1.05, sz * .3, 24), new THREE.MeshStandardMaterial({ color: 0x9e1b1b, roughness: .35, metalness: .1 })); wax.position.y = sz * .15; g.add(wax);
        const em = new THREE.Mesh(new THREE.TorusGeometry(sz * .55, sz * .08, 6, 24), new THREE.MeshStandardMaterial({ color: 0x7a1010, roughness: .4 })); em.rotation.x = Math.PI / 2; em.position.y = sz * .31; g.add(em); wax.castShadow = true;
        ring = new THREE.Mesh(new THREE.RingGeometry(sz * 1.1, sz * 1.3, 32), new THREE.MeshBasicMaterial({ color: 0x9e1b1b, transparent: true, opacity: .5, side: THREE.DoubleSide })); top = sz * 2.2; }
      else { const red = new THREE.MeshStandardMaterial({ color: 0xd1495b, roughness: .35, metalness: .2, emissive: 0x3a0a10 });
        const head = new THREE.Mesh(new THREE.SphereGeometry(sz, 24, 16), red); head.position.y = sz * 4.2; g.add(head);
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(sz * .18, sz * .05, sz * 4, 10), mat('#5b5f66', { metalness: .6, roughness: .3 })); stem.position.y = sz * 2; g.add(stem); head.castShadow = stem.castShadow = true;
        ring = new THREE.Mesh(new THREE.RingGeometry(sz * .6, sz * .9, 40), new THREE.MeshBasicMaterial({ color: 0xd1495b, transparent: true, opacity: .7, side: THREE.DoubleSide })); }
      ring.rotation.x = -Math.PI / 2; ring.position.y = .03; g.add(ring);
      const p = W3(lon, lat, globe ? 0 : EX_H(lon, lat));
      g.position.copy(p); if (globe) g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().normalize());
      s.add(g); g.scale.setScalar(.001);
      tween(700, k => { g.scale.setScalar(Math.max(.001, k)); if (kind === 'seal') g.position.copy(p).add(new THREE.Vector3(0, (1 - k) * sz * 8, 0)); }, 180 * i);
      const Lb = lab(`<b>${esc(tx(t))}</b>`, () => g.localToWorld(new THREE.Vector3(0, top, 0)), 'pin' + (L.paper ? ' ink' : '')); Lb.a = 0; tween(500, k => { Lb.a = k; }, 180 * i + 400);
      return { g, ring, L: Lb, lon, lat };
    }
    function EX_H(lon, lat) { // the top of a raised country (or hexagon) under a point, so pins stand on it
      if (HX) { const c = countryAt((uz ? GEO.uzr : []).concat(layer), lon, lat); if (!c) return .25; const q = HX.cells.find(q => q.id === c.id); return q ? .25 + q.t * HX.H : .25; }
      let h = 0; for (const id in EX) { const e = EX[id]; if (!e || !e.m || !e.m.visible || e.h < .05) continue; if (inPoly(lon, lat, e.c)) h = Math.max(h, e.h * exH); } return h;
    }
    function arc(a, i) {
      const [l1, b1, l2, b2] = a; let pts = [];
      if (globe) { const A = W3(l1, b1).normalize(), B = W3(l2, b2).normalize(), ang = A.angleTo(B);
        for (let k = 0; k <= 64; k++) { const t = k / 64, q = new THREE.Vector3().copy(A).multiplyScalar(Math.sin((1 - t) * ang)).add(B.clone().multiplyScalar(Math.sin(t * ang))).divideScalar(Math.sin(ang) || 1);
          pts.push(q.normalize().multiplyScalar(10.08 + Math.sin(Math.PI * t) * (.5 + ang * 2.4))); } }
      else if (L.rail) { for (let k = 0; k <= 64; k++) { const t = k / 64, lo = l1 + (l2 - l1) * t, la = b1 + (b2 - b1) * t; pts.push(W3(lo, la, EX_H(lo, la) + .06)); } }
      else { const A = W3(l1, b1, EX_H(l1, b1) + .05), B = W3(l2, b2, EX_H(l2, b2) + .05), d = A.distanceTo(B);
        for (let k = 0; k <= 64; k++) { const t = k / 64, q = A.clone().lerp(B, t); q.y += Math.sin(Math.PI * t) * d * (L.arc === 'ink' ? .06 : L.rail ? .012 : .28); pts.push(q); } }
      const cur = new THREE.CatmullRomCurve3(pts), r = globe ? .05 : v.fine ? .07 : .25, out = { cur, ph: Math.random(), t0: performance.now() + 250 * i + 1400, parts: [] };
      if (L.arc === 'ink') { const n = 46, im = new THREE.InstancedMesh(new THREE.CylinderGeometry(r * .45, r * .45, 1, 6), new THREE.MeshStandardMaterial({ color: L.arcC, roughness: .9 }), n), M = new THREE.Matrix4(), Q = new THREE.Quaternion();
        for (let k = 0; k < n; k++) { const t = (k + .25) / n, p = cur.getPointAt(t), d = cur.getTangentAt(t); Q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); M.compose(p, Q, new THREE.Vector3(1, cur.getLength() / n * .55, 1)); im.setMatrixAt(k, M); }
        im.count = 0; s.add(im); out.parts.push(im); tween(1300, k => { im.count = Math.floor(n * k); }, 250 * i + 300);
        const tipG = new THREE.ConeGeometry(r * 1.6, r * 4, 8); tipG.rotateX(Math.PI / 2); const tip = new THREE.Mesh(tipG, new THREE.MeshStandardMaterial({ color: L.arcC })); tip.position.copy(pts[pts.length - 1]); tip.lookAt(pts[pts.length - 1].clone().add(cur.getTangentAt(1))); tip.visible = false; s.add(tip); out.parts.push(tip); tween(1, () => { tip.visible = true; }, 250 * i + 1600);
        out.dot = null; return out; }
      // the railway look (glob15, owner 2026-12-24: "remake it in a completely different, reactive way"): every route is laid as a
      // track, sleeper by sleeper, and a real locomotive (CHS2, CC BY) then runs along it
      if (L.rail) { const len = cur.getLength(), n = Math.max(12, Math.floor(len / (r * 2.2))), w = r * 4.2, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
        const sl = new THREE.InstancedMesh(new THREE.BoxGeometry(w, r * .5, r * .9), new THREE.MeshStandardMaterial({ color: 0x6b4a2e, roughness: .9 }), n); sl.castShadow = true;
        for (let k = 0; k < n; k++) { const t = (k + .5) / n, p = cur.getPointAt(t), tg = cur.getTangentAt(t); Q.setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(), tg, up)); M.compose(p, Q, new THREE.Vector3(1, 1, 1)); sl.setMatrixAt(k, M); }
        sl.count = 0; s.add(sl); out.parts.push(sl); tween(1500, k => { sl.count = Math.floor(n * k); }, 250 * i + 300);
        const rails = [-1, 1].map(sd => { const P = []; for (let k = 0; k <= 96; k++) { const t = k / 96, p = cur.getPointAt(t), tg = cur.getTangentAt(t), side = new THREE.Vector3().crossVectors(up, tg).normalize(); P.push(p.clone().addScaledVector(side, sd * w * .32).add(new THREE.Vector3(0, r * .4, 0))); }
          const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 96, r * .14, 5, false), m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x9aa3ad, metalness: .8, roughness: .35, envMap: envMap() })); const c = g.index.count; g.setDrawRange(0, 0); s.add(m); out.parts.push(m);
          tween(1500, k => g.setDrawRange(0, Math.floor(c * k / 6) * 6), 250 * i + 300); return m; });
        model('chs2').then(T => { if (!out.parts[0].parent) return; const b = new THREE.Box3().setFromObject(T), lz = Math.max(b.max.x - b.min.x, b.max.z - b.min.z), k = Math.min(len * .22, r * 30) / lz, along = (b.max.x - b.min.x) > (b.max.z - b.min.z);
          const g = new THREE.Group(), c = b.getCenter(new THREE.Vector3()); T.scale.setScalar(k); T.position.set(-c.x * k, -b.min.y * k + r * .55, -c.z * k); if (along) { const h = new THREE.Group(); h.add(T); h.rotation.y = -Math.PI / 2; g.add(h); } else g.add(T); g.visible = false; s.add(g); out.parts.push(g); out.loco = g; }).catch(() => {});
        out.dots = null; return out; }
      const glowA = L.arc === 'glow', geo = new THREE.TubeGeometry(cur, 96, r, 8, false);
      const m = new THREE.Mesh(geo, glowA ? new THREE.MeshBasicMaterial({ color: L.arcC, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false }) : new THREE.MeshStandardMaterial({ color: L.arcC, emissive: 0x7a3a00, roughness: .4 }));
      const n = geo.index.count; geo.setDrawRange(0, 0); s.add(m); out.parts.push(m);
      if (glowA) { const halo = new THREE.Mesh(new THREE.TubeGeometry(cur, 96, r * 2.6, 8, false), new THREE.MeshBasicMaterial({ color: L.arcC, transparent: true, opacity: .18, blending: THREE.AdditiveBlending, depthWrite: false })); halo.geometry.setDrawRange(0, 0); s.add(halo); out.parts.push(halo);
        tween(1100, k => halo.geometry.setDrawRange(0, Math.floor(halo.geometry.index.count * k / 6) * 6), 250 * i + 300); }
      tween(1100, k => geo.setDrawRange(0, Math.floor(n * k / 6) * 6), 250 * i + 300);
      out.dots = [0, 1, 2].map(k => { const d = glowA ? glow('#ffffff', r * 9, .95) : new THREE.Mesh(new THREE.SphereGeometry(r * 2.4, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffe6a8 })); d.visible = false; s.add(d); out.parts.push(d); return d; });
      // the peace look (glob8, owner 2026-12-24: "peace and security are not represented"): a white dove flies each route
      if (L.doves) doveGeo().then(G => { if (!out.parts.length || !out.parts[0].parent) return;
        const m = new THREE.Mesh(G, DOVEM), g = new THREE.Group(); m.scale.setScalar(v.fine ? 2.4 : 4.6); m.castShadow = true; g.add(m); g.visible = false; s.add(g); out.parts.push(g); out.dove = g; }).catch(() => {});
      const end = new THREE.Mesh(new THREE.RingGeometry(r * 2, r * 3.2, 32), new THREE.MeshBasicMaterial({ color: L.arcC, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); end.position.copy(pts[pts.length - 1]); if (globe) end.lookAt(0, 0, 0); else end.rotation.x = -Math.PI / 2; s.add(end); out.parts.push(end); out.end = end;
      return out;
    }
    let camDist = globe ? 30 : sc.view === 'world' ? 80 : 25;
    function focus(f, dur) {
      const [lo, la, z] = f || (globe ? [64, 41, 1] : [(v.lon0 + v.lon1) / 2, (v.lat0 + v.lat1) / 2, 1]);
      if (globe) { const d = (22 / (z || 1) + 9) * Math.max(1, Math.min(1.8, 1.1 / cam.aspect)), dir = W3(lo, la).normalize(); camAt(dir.multiplyScalar(d).add(new THREE.Vector3(0, d * .12, 0)), new THREE.Vector3(), dur); return; }
      // a flat map never shows its edge: the view stays inside the painted map
      const t = W3(clamp(lo, v.lon0 + 8 / (z || 1), v.lon1 - 8 / (z || 1)), clamp(la, v.lat0 + 4 / (z || 1), v.lat1 - 4 / (z || 1))), d = camDist / (z || 1) * Math.max(1, Math.min(2, 1.3 / cam.aspect)); camAt(new THREE.Vector3(t.x, d * .82, t.z + d * .62), t, dur);
    }
    // flags on poles at the capitals of the countries a step lights (photo 16: "pinpoint the countries as their flags"); flag-icons (MIT)
    const CAP = { UZB: [69.28, 41.31], TUR: [32.85, 39.93], CHN: [116.4, 39.9], KOR: [126.98, 37.57], USA: [-77.04, 38.9], DEU: [13.4, 52.52], FRA: [2.35, 48.86], GBR: [-.13, 51.5], JPN: [139.7, 35.7],
      ITA: [12.5, 41.9], RUS: [37.62, 55.75], IND: [77.2, 28.6], PAK: [73.05, 33.7], IRN: [51.4, 35.7], AUT: [16.37, 48.21], BEL: [4.35, 50.85], DNK: [12.57, 55.68], FIN: [24.94, 60.17], GRC: [23.73, 37.98],
      IRL: [-6.26, 53.35], LUX: [6.13, 49.61], NLD: [4.9, 52.37], PRT: [-9.14, 38.72], ESP: [-3.7, 40.42], SWE: [18.07, 59.33], EGY: [31.24, 30.04], DZA: [3.06, 36.75], MAR: [-6.84, 34.02], TUN: [10.18, 36.8],
      LBY: [13.19, 32.89], ZAF: [28.19, -25.75], NGA: [7.49, 9.06], AUS: [149.13, -35.28], NZL: [174.78, -41.29], BRA: [-47.88, -15.79], CAN: [-75.7, 45.42] };
    const FIM = {}; let FPAINT = 0;
    function flagImg(id) { if (!FSVG || !FSVG[id]) return null; let f = FIM[id]; if (!f) { f = FIM[id] = { ok: false, im: new Image() }; f.im.onload = () => { f.ok = true; clearTimeout(FPAINT); FPAINT = setTimeout(() => { paint(tex.userData.c.getContext('2d'), TW, TH); tex.needsUpdate = true; }, 60); }; f.im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(FSVG[id]); } return f.ok ? f.im : null; }
    const FLG = {}, FS = 2.2; let FSVG = null;   // FS: the flags' size on the globe (seen from the default distance)
    if (globe && L.real) rawData('flags').then(u => { FSVG = JSON.parse(new TextDecoder().decode(u)); paint(tex.userData.c.getContext('2d'), TW, TH); tex.needsUpdate = true; }).catch(() => { });   // the flags are painted on the land, not on poles (owner 2026-12-24)
    function flagMesh(id) { const g = new THREE.Group(), tex2 = canvasTex(240, 180, (c, w, h) => { c.fillStyle = '#ddd'; c.fillRect(0, 0, w, h); });
      const im = new Image(); im.onload = () => { const c = tex2.userData.c.getContext('2d'); c.drawImage(im, 0, 0, 240, 180); tex2.needsUpdate = true; }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(FSVG[id]);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.012, .016, .95, 8), mat('#e8e8e8', { metalness: .8, roughness: .3 })); pole.position.y = .475;
      const fg = new THREE.PlaneGeometry(.5, .375, 10, 4); fg.translate(.25, 0, 0); const cloth = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ map: tex2, side: THREE.DoubleSide, roughness: .8, emissive: 0xffffff, emissiveMap: tex2, emissiveIntensity: .35 })); cloth.position.set(.012, .76, 0);
      cloth.userData.p0 = fg.attributes.position.array.slice(); g.add(pole, cloth); const p = W3(CAP[id][0], CAP[id][1]); g.position.copy(p); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().normalize()); g.scale.setScalar(.001); s.add(g);
      return { g, cloth, on: false, k: 0 }; }
    function flagsFor(st) { if (!FSVG) return; const hi = st.hi || {}, want = new Set(Object.keys(hi).filter(id => CAP[id] && FSVG[id]));
      Object.keys(FLG).forEach(id => { if (!want.has(id) && FLG[id].on) { const f = FLG[id]; f.on = false; const k0 = f.k; tween(500, q => { f.k = k0 * (1 - q); f.g.scale.setScalar(Math.max(.001, f.k * FS)); }); } });
      [...want].forEach((id, n) => { const f = FLG[id] || (FLG[id] = flagMesh(id)); if (f.on) return; f.on = true; const k0 = f.k; tween(700, q => { f.k = k0 + (1 - k0) * ease(q); f.g.scale.setScalar(Math.max(.001, f.k * FS)); }, 400 + n * 90); }); }
    function go(i, dur = 1400) {
      const st = sc.st[i] || {}; let hi = seqHi(st); CUR = i;
      if (hi['*']) { const c = hi['*']; delete hi['*']; allReg().forEach(id => { if (!hi[id]) hi[id] = c; }); }
      const ends = arcEnds(st, layer, hi); Object.assign(hi, ends);
      const order = Array.isArray(st.seq) ? st.seq.concat(Object.keys(ends)) : Object.keys(hi);
      // the globe colours its countries on the painted texture; flat maps raise them (or their hexagons)
      if (globe) { hiNow = hi; paint(tex.userData.c.getContext('2d'), TW, TH); tex.needsUpdate = true; }
      if (HX) { const C2 = new THREE.Color(); HX.cells.forEach(q => { q.t = hi[q.id] ? (ends[q.id] ? .45 : 1) : 0; q.k0 = q.k; q.ca = q.c.clone(); q.cb = hi[q.id] ? C2.set(hi[q.id]).clone() : q.c0; });
        tween(1100, k => { HX.cells.forEach(q => { q.k = q.k0 + (q.t - q.k0) * k; q.c.lerpColors(q.ca, q.cb, k); }); HX.put(); }); }
      for (const id in EX) { const e = EX[id]; if (!e || hi[id]) continue; if (e.m && e.h > 0) { const h0 = e.h; tween(600, k => { e.h = h0 * (1 - k); e.m.scale.y = Math.max(.001, e.h * exH); if (e.h < .01) e.m.visible = false; }); } if (e.L) { e.L.e.remove(); LB = LB.filter(x => x !== e.L); e.L = null; } }
      order.forEach((id, n) => { if (!hi[id]) return; const e = feat(id); if (!e) return; const was = e.h > .5, c = col(hi[id]), soft = !!ends[id];
        const delay = st.seq && !was ? n * 260 : 0, h1 = soft ? .45 : 1;
        if (e.m) { e.m.visible = true; const c0 = e.m.material.color.clone(), h0 = e.h;
          tween(900, k => { e.h = h0 + (h1 - h0) * k; e.m.scale.y = Math.max(.001, e.h * exH); e.m.material.color.lerpColors(c0, c, k); if (L.exGlow && e.m.material.emissive) e.m.material.emissive.copy(e.m.material.color).multiplyScalar(L.exGlow); }, delay); }
        else e.h = h1;
        // owner 2026-12-24 (twice): no country names on the globe, only the flags painted on their territories
        if (!e.L && !globe) { const ll = e.c.lx, la = e.c.ly; const L2 = e.L = lab(esc(tx(e.nm)), () => W3(ll, la, globe ? .25 : HX ? .3 + e.h * HX.H : e.h * exH + .1), 'ctry' + (L.paper ? ' ink' : '') + (L.noFog ? ' dk' : '')); L2.gl = globe; L2.a = 0; tween(400, k => { L2.a = k; }, delay + 500); } });
      // pins and arcs: kept if the next step has the same ones
      const key = p => p[0].toFixed(2) + ',' + p[1].toFixed(2);
      const want = (st.pins || []).map(p => ({ p, k: key(p) }));
      PINS = PINS.filter(q => { if (want.some(w => w.k === key([q.lon, q.lat]))) return true; s.remove(q.g); q.L.e.remove(); LB = LB.filter(x => x !== q.L); return false; });
      want.forEach((w, n) => { if (!PINS.some(q => key([q.lon, q.lat]) === w.k)) PINS.push(pin(w.p[0], w.p[1], w.p[2], n)); });
      ARCS.forEach(a => a.parts.forEach(p => s.remove(p))); ARCS = (st.arcs || []).map(arc);
      if (st.focus || i === 0) focus(st.focus, dur);
    }
    function tick(t) {
      for (const q of PINS) { const k = (t * .8 + q.lon * .01) % 1; q.ring.scale.setScalar(1 + k * 2.2); q.ring.material.opacity = .7 * (1 - k); if (q.g.userData.spin) q.g.userData.spin.forEach((r, j) => { r.rotation.z = t * (j ? -1.5 : 2); }); }
      const now = performance.now(); for (const a of ARCS) { if (a.loco && now >= a.t0 + 1300) { const u = Math.min(1, ((now - a.t0 - 1300) / 7000) % 1.15), p = a.cur.getPointAt(Math.min(.999, u)), n2 = a.cur.getPointAt(Math.min(1, u + .01));
        a.loco.visible = u < 1; a.loco.position.copy(p); a.loco.lookAt(n2); continue; }
        if (a.dove && now >= a.t0) { const u = ((now - a.t0) / 5200 + a.ph) % 1, p = a.cur.getPointAt(u), n2 = a.cur.getPointAt(Math.min(1, u + .01));
        a.dove.visible = true; a.dove.position.copy(p).add(new THREE.Vector3(0, .6, 0)); a.dove.lookAt(n2.x, n2.y + .6, n2.z); a.dove.rotateZ(Math.sin(now / 700 + a.ph * 6) * .18);
        a.dots && a.dots.forEach(d => d.visible = false); continue; }
        if (now < a.t0 || !a.dots) continue; a.dots.forEach((d, k) => { d.visible = true; d.position.copy(a.cur.getPoint(((now - a.t0) / 2400 + a.ph + k / 3) % 1)); }); if (a.end) { const f = ((now - a.t0) / 1200) % 1; a.end.scale.setScalar(1 + f * 1.6); a.end.material.opacity = .8 * (1 - f); } }
      if (clouds) { if (globe) clouds.rotation.y = t * .01; else clouds.position.x += Math.sin(t * .2) * .002; }
      if (globe && L.real) {
        SUNV.value.copy(s.userData.sun.position).normalize().transformDirection(cam.matrixWorldInverse);
        if (TWK) TWK.material.size = 2.4 + Math.sin(t * 3.1) * .5;
        for (const f of Object.values(FLG)) { if (!f.on) continue; const pa = f.cloth.geometry.attributes.position, p0 = f.cloth.userData.p0; for (let j = 0; j < pa.count; j++) { const x = p0[j * 3]; pa.setZ(j, Math.sin(x * 14 - t * 5) * .03 * x * 3); } pa.needsUpdate = true; }
        for (const q of SHOOT) { if (t < q.t0) { q.m.visible = false; continue; } const f = (t - q.t0) / 1.1; if (f > 1) { q.t0 = t + 3 + Math.random() * 6; q.a = null; q.m.visible = false; continue; }
          if (!q.a) { const d = new THREE.Vector3().subVectors(cam.position, ctl.target).normalize(), up = new THREE.Vector3(0, 1, 0), side = new THREE.Vector3().crossVectors(d, up).normalize(), c = ctl.target.clone().addScaledVector(d, -60);
            q.a = c.clone().addScaledVector(side, (Math.random() - .5) * 90).addScaledVector(up, 15 + Math.random() * 30); q.b = q.a.clone().addScaledVector(side, (Math.random() < .5 ? -1 : 1) * (30 + Math.random() * 20)).addScaledVector(up, -18); }
          // the tail faces the camera and points back along the way the star came (worked out on the screen)
          q.m.visible = true; q.m.position.lerpVectors(q.a, q.b, f); const o0 = q.a.clone().project(cam), o1 = q.b.clone().project(cam);
          q.m.quaternion.copy(cam.quaternion); q.m.rotateZ(Math.atan2((o1.y - o0.y) / cam.aspect, o1.x - o0.x)); q.m.material.opacity = Math.sin(f * Math.PI); }
      }
      if (scan) { const f = (t * .12) % 1; scan.position.z = scan.userData.z0 + f * scan.userData.h; }
    }
    return { s, go, tick, n: sc.st.length, flat: i => mapSVG(sc, i), cam: [new THREE.Vector3(0, 60, 60), new THREE.Vector3()], far: globe ? 400 : 900, min: globe ? 13 : 4 };
  }
  // the 2D map: the same data drawn as SVG, the view moving to each step's focus
  const svgPath = (rs, X, Y) => rs.map(r => 'M' + r.map(p => X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('L') + 'Z').join('');
  const SVGC = {};
  function mapSVG(sc, i) {
    const view = sc.view === 'globe' ? 'world' : sc.view, v = views(view), uz = view === 'uz';
    const X = lon => (lon - v.cx) * v.kx * 10, Y = lat => -(lat - v.cy) * v.ky * 10;
    const st = sc.st[i] || {}; let hi = seqHi(st); if (hi['*']) { const c = hi['*']; delete hi['*']; GEO.uzr.forEach(r => { if (!hi[r.id]) hi[r.id] = c; }); }
    const ends = arcEnds(st, v.layer, hi); Object.assign(hi, ends);
    const key = view; if (!SVGC[key]) {
      const layer = v.layer, w = (v.lon1 - v.lon0) * v.kx * 10, h = (v.lat1 - v.lat0) * v.ky * 10;
      let g = `<rect x="${X(v.lon0)}" y="${Y(v.lat1)}" width="${w}" height="${h}" fill="#a9d3ea"/>`;
      g += layer.filter(c => c.id !== 'ATA').map(c => `<path data-id="${c.id}" d="${svgPath(c.r, X, Y)}"/>`).join('');
      if (uz) g += GEO.uzr.map(c => `<path class="rg" data-id="${c.id}" d="${svgPath(c.r, X, Y)}"/>`).join('');
      if (v.fine) { for (const k in GEO.rivers) g += GEO.rivers[k].map(ln => `<path class="rv" d="M${ln.map(p => X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('L')}"/>`).join('');
        g += GEO.lakes.map(l => `<path class="lk" d="${svgPath([l.r], X, Y)}"/>`).join(''); }
      SVGC[key] = { g, vb: [X(v.lon0), Y(v.lat1), w, h] };
    }
    const C = SVGC[key], ERA = sc.era && GEO.era && GEO.era.eras[sc.era];
    let eraG = ''; if (ERA) { // the borders of that year over today's map, with the states' names (as on the 3D map)
      const tint = { '7020': 'rgba(201,120,40,.45)', '7030': 'rgba(40,140,120,.45)', '365': 'rgba(150,60,60,.18)' }, li = { uz: 0, ru: 1, en: 2 }[o.lang()] || 0;
      eraG = ERA.map(u => `<path d="${svgPath(u.r, X, Y)}" style="fill:${tint[u.id] || 'rgba(120,110,100,.1)'};stroke:#5a3a1c;stroke-width:1.6;fill-rule:evenodd;pointer-events:none"/>`).join('')
        + ERA.filter(u => ['7020', '7030', '365'].includes(u.id)).map(u => { const at = u.id === '365' ? [67.5, 44.2] : [u.cap[0], u.cap[1] - .7]; return `<text x="${X(at[0]).toFixed(1)}" y="${Y(at[1]).toFixed(1)}" text-anchor="middle" style="font:italic 700 9px Georgia,serif;fill:#3b1d08;paint-order:stroke;stroke:#faf0d7;stroke-width:3px;pointer-events:none">${esc(u.n[li])}</text>`; }).join('')
        + `<text x="${(X(v.lon0) + 8).toFixed(1)}" y="${(Y(v.lat1) + 22).toFixed(1)}" style="font:700 18px Georgia,serif;fill:rgba(70,40,20,.75)">${sc.era}</text>`; }
    const order = Array.isArray(st.seq) ? st.seq.concat(Object.keys(ends)) : Object.keys(hi), names = sc.names || {};
    const css = Object.keys(hi).map(id => `path[data-id="${id}"]{fill:${hi[id]};${st.seq ? `transition-delay:${order.indexOf(id) * .22}s` : ''}}`).join('');
    const lbl = Object.keys(hi).map(id => { const c = (uz && id.startsWith('UZ-') ? GEO.uzr : v.layer).find(x => x.id === id); if (!c) return '';
      const nm = id.startsWith('UZ-') ? names[id] : UZN[id] || { uz: c.en, ru: c.ru, en: c.en }; return `<text class="cn" x="${X(c.lx)}" y="${Y(c.ly)}">${esc(tx(nm))}</text>`; }).join('');
    const pins = (st.pins || []).map((p, n) => `<g class="pn" style="animation-delay:${n * .15}s" transform="translate(${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)})"><circle r="${v.fine ? 4 : 6}"/><text y="${v.fine ? -9 : -12}">${esc(tx(p[2]))}</text></g>`).join('');
    const arcs = (st.arcs || []).map((a, n) => { const x1 = X(a[0]), y1 = Y(a[1]), x2 = X(a[2]), y2 = Y(a[3]), mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * .25;
      return `<path class="ar" style="animation-delay:${.3 + n * .2}s" pathLength="1" d="M${x1.toFixed(1)} ${y1.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"/>`; }).join('');
    let vb = C.vb; const f = st.focus; if (f) { const z = f[2] || 1, w = Math.min(C.vb[2], C.vb[2] / z * (view === 'world' ? .55 : .9)), h = Math.min(C.vb[3], w * .62);
      vb = [clamp(X(f[0]) - w / 2, C.vb[0], C.vb[0] + C.vb[2] - w), clamp(Y(f[1]) - h / 2, C.vb[1], C.vb[1] + C.vb[3] - h), w, h]; }
    return { html: `<svg class="map ${view} lk-${sc.style || 'table'}" viewBox="${vb.map(x => x.toFixed(1)).join(' ')}" preserveAspectRatio="xMidYMid meet"><style>${css}</style><g class="ctr">${C.g}</g>${eraG}${arcs}${lbl}${pins}</svg>`, vb };
  }
  // =============================================================================================== TIMELINE
  function tlScene(sc) {
    const s = stage('#f2ede3', 30, 120), ev = sc.ev, n = ev.length, gap = 9;
    const pts = ev.map((e, i) => new THREE.Vector3(i * gap, 0, Math.sin(i * .9) * 5));
    const road = new THREE.CatmullRomCurve3([pts[0].clone().add(new THREE.Vector3(-gap, 0, 0)), ...pts, pts[n - 1].clone().add(new THREE.Vector3(gap, 0, 0))]);
    // the ground and the road (a ribbon with a glowing centre line)
    const gr = new THREE.Mesh(new THREE.CircleGeometry(400, 64), mat('#e6dcc6', { roughness: 1 })); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; s.add(gr);
    const rg = ribbon(road, 2.6, 300); const rd = new THREE.Mesh(rg, mat('#8d7b62', { roughness: .9, side: THREE.DoubleSide })); rd.position.y = .02; rd.receiveShadow = true; s.add(rd);
    const lg = ribbon(road, .18, 300), lm = new THREE.MeshBasicMaterial({ color: 0xffd27a, side: THREE.DoubleSide }); const ln = new THREE.Mesh(lg, lm); ln.position.y = .04; s.add(ln);
    const lit = new THREE.Mesh(ribbon(road, .3, 300), new THREE.MeshBasicMaterial({ color: 0x13a58a, side: THREE.DoubleSide })); lit.position.y = .05; s.add(lit); const ln2 = lit.geometry.index.count; lit.geometry.setDrawRange(0, 0);
    const M = ev.map((e, i) => {
      const g = new THREE.Group(); g.position.copy(pts[i]); s.add(g);
      const c = col(e.col || '#13a58a');
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.45, .5, 40), mat('#d9cfb8')); base.position.y = .25; base.castShadow = base.receiveShadow = true; g.add(base);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, .12, 40), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .05, roughness: .4 })); disc.position.y = .56; g.add(disc);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 3.6, 12), mat('#6b5b45')); post.position.y = 2.2; post.castShadow = true; g.add(post);
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1, 12, 4), new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide, roughness: .6 })); flag.position.set(.85, 3.4, 0); flag.castShadow = true; g.add(flag);
      flag.userData.p0 = flag.geometry.attributes.position.array.slice();
      const L = lab(`<span class="ic">${esc(e.ic || '•')}</span><b>${esc(dateL(e.date))}</b><span class="tt">${esc(tx(e.t))}</span>`, pts[i].clone().add(new THREE.Vector3(0, 5.2, 0)), 'tlc');
      return { g, disc, flag, L, c };
    });
    const orb = new THREE.Mesh(new THREE.SphereGeometry(.45, 24, 16), new THREE.MeshStandardMaterial({ color: 0xffe08a, emissive: 0xffb000, emissiveIntensity: 1.2 })); s.add(orb);
    const glow = new THREE.PointLight(0xffc860, 40, 14); orb.add(glow);
    let u = 0;
    const uAt = i => (i + 1) / (n + 1);
    function go(i, dur = 1500) {
      const a = u, b = uAt(i); cur = i;
      tween(dur, k => { u = a + (b - a) * k; orb.position.copy(road.getPointAt(u)).add(new THREE.Vector3(0, .9 + Math.sin(k * Math.PI) * .8, 0)); lit.geometry.setDrawRange(0, Math.floor(ln2 * u / 6) * 6); });
      M.forEach((m, k) => { const on = k === i, past = k < i; m.L.e.classList.toggle('on', on); m.L.e.classList.toggle('past', past); m.L.a = on ? 1 : past ? .8 : .45;
        m.disc.material.emissiveIntensity = on ? .9 : past ? .25 : .05; const s0 = m.g.scale.x, s1 = on ? 1.25 : 1; tween(600, q => m.g.scale.setScalar(s0 + (s1 - s0) * q)); });
      const p = pts[i]; camAt(new THREE.Vector3(p.x - 4, 9, p.z + 17), new THREE.Vector3(p.x + 2, 2.4, p.z), dur);
    }
    function tick(t) { M.forEach((m, k) => { const pa = m.flag.geometry.attributes.position, p0 = m.flag.userData.p0;
      for (let j = 0; j < pa.count; j++) { const x = p0[j * 3] + .8; pa.array[j * 3 + 2] = Math.sin(x * 3 - t * 4 + k) * .12 * x; } pa.needsUpdate = true; }); }
    orb.position.copy(road.getPointAt(uAt(0)));
    return { s, go, tick, n, flat: i => tlSVG(sc, i), min: 6, far: 300 };
  }
  function ribbon(curve, w, segs) {
    const pos = [], idx = [], up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i <= segs; i++) { const t = i / segs, p = curve.getPointAt(t), d = curve.getTangentAt(t), s = new THREE.Vector3().crossVectors(d, up).normalize().multiplyScalar(w / 2);
      pos.push(p.x + s.x, p.y, p.z + s.z, p.x - s.x, p.y, p.z - s.z); if (i) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  function tlSVG(sc, i) {
    return { html: `<div class="tl2 lk-${sc.style || 'road'}">${sc.ev.map((e, k) => `<div class="tlx${k === i ? ' on' : k < i ? ' past' : ''}" data-go="${k}" style="--c:${e.col || '#13a58a'}"><span class="dt">${esc(dateL(e.date))}</span><span class="dot">${esc(e.ic || '•')}</span><b>${esc(tx(e.t))}</b><span class="dd">${esc(tx(e.d))}</span></div>`).join('')}</div>` };
  }
  // =============================================================================================== DIAGRAM
  function schScene(sc) {
    const s = stage('#eef2f6', 40, 140), K = 3.2;
    const back = new THREE.Mesh(new THREE.PlaneGeometry(300, 200), mat('#e9edf2', { roughness: 1 })); back.position.z = -2.5; back.receiveShadow = true; s.add(back);
    const pos = id => { const nd = sc.nodes.find(x => x.id === id); return new THREE.Vector3(nd.x * K, nd.y * K, 0); };
    const N = {}; sc.nodes.forEach(nd => {
      const c = col(nd.col || '#13a58a'), m = new THREE.Mesh(new RoundedBoxGeometry(6.2, 2.4, 1, 4, .35), new THREE.MeshStandardMaterial({ color: 0xcfd5dd, roughness: .45, metalness: .05, emissive: c, emissiveIntensity: 0 }));
      m.position.copy(pos(nd.id)); m.castShadow = true; s.add(m);
      const L = lab(`<span class="ic">${esc(nd.ic || '')}</span><b>${esc(tx(nd.t))}</b>`, m.position.clone().add(new THREE.Vector3(0, 0, .6)), 'nd'); L.a = .45;
      N[nd.id] = { m, c, L, on: false };
    });
    const LK = sc.links.map(([a, b]) => {
      const A = pos(a), B = pos(b), cur = new THREE.LineCurve3(A, B), m = new THREE.Mesh(new THREE.TubeGeometry(cur, 8, .09, 8), new THREE.MeshStandardMaterial({ color: 0xb8c0cb, transparent: true, opacity: .6 })); m.position.z = -.3; s.add(m);
      const dots = []; for (let k = 0; k < 3; k++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.2, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); d.visible = false; s.add(d); dots.push(d); }
      return { a, b, cur, m, dots, on: false };
    });
    const bb = new THREE.Box3(); Object.values(N).forEach(x => bb.expandByObject(x.m)); const ctr = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3());
    function go(i, dur = 1200) {
      const on = new Set((sc.st[i] || {}).on || []);
      Object.entries(N).forEach(([id, x]) => { const want = on.has(id); if (want === x.on) return; x.on = want; const c0 = x.m.material.color.clone(), c1 = want ? x.c : col('#cfd5dd'), e0 = x.m.material.emissiveIntensity, e1 = want ? .35 : 0;
        tween(700, k => { x.m.material.color.lerpColors(c0, c1, k); x.m.material.emissiveIntensity = e0 + (e1 - e0) * k; const p = want ? 1 + Math.sin(k * Math.PI) * .18 : 1; x.m.scale.setScalar(p); x.L.a = want ? .45 + .55 * k : 1 - .55 * k; });
        x.L.e.classList.toggle('on', want); });
      LK.forEach(l => { l.on = on.has(l.a) && on.has(l.b); l.m.material.color.set(l.on ? '#f4a261' : '#b8c0cb'); l.m.material.opacity = l.on ? 1 : .45; l.dots.forEach(d => d.visible = l.on); });
      if (i === 0) { const d = Math.max(sz.x / (2 * Math.tan(cam.fov * Math.PI / 360) * cam.aspect), sz.y / (2 * Math.tan(cam.fov * Math.PI / 360))) * 1.25 + 6; camAt(new THREE.Vector3(ctr.x + d * .15, ctr.y + d * .18, d), ctr, dur); }
    }
    function tick(t) { LK.forEach((l, j) => { if (!l.on) return; l.dots.forEach((d, k) => d.position.copy(l.cur.getPoint((t * .45 + k / 3 + j * .13) % 1)).add(new THREE.Vector3(0, 0, -.3))); }); }
    return { s, go, tick, n: sc.st.length, flat: i => schSVG(sc, i), min: 6, far: 300 };
  }
  function schSVG(sc, i) {
    const on = new Set((sc.st[i] || {}).on || []), xs = sc.nodes.map(n => n.x), ys = sc.nodes.map(n => n.y), K = 60;
    const x0 = Math.min(...xs) * K - 100, x1 = Math.max(...xs) * K + 100, y0 = -Math.max(...ys) * K - 50, y1 = -Math.min(...ys) * K + 50;
    const P = id => { const n = sc.nodes.find(x => x.id === id); return [n.x * K, -n.y * K]; };
    const lk = sc.links.map(([a, b]) => { const [ax, ay] = P(a), [bx, by] = P(b); return `<line class="${on.has(a) && on.has(b) ? 'on' : ''}" x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}"/>`; }).join('');
    const nd = sc.nodes.map(n => `<foreignObject x="${n.x * K - 88}" y="${-n.y * K - 26}" width="176" height="52"><div xmlns="http://www.w3.org/1999/xhtml" class="nb${on.has(n.id) ? ' on' : ''}" style="--c:${n.col || '#13a58a'}"><i>${esc(n.ic || '')}</i><span>${esc(tx(n.t))}</span></div></foreignObject>`).join('');
    return { html: `<svg class="sch" viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" preserveAspectRatio="xMidYMid meet">${lk}${nd}</svg>` };
  }
  // =============================================================================================== BARS
  function barScene(sc) {
    const s = stage('#eef1f5', 40, 160), n = sc.data.length, mx = Math.max(...sc.data.map(d => d[1])), H = 14, gap = 4.6, w = 2.4;
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(n * gap + 12, 22), mat('#f7f8fa', { roughness: .9 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; s.add(fl);
    for (let k = 1; k <= 4; k++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(n * gap + 6, .05), new THREE.MeshBasicMaterial({ color: 0xc9d0da })); l.position.set(0, H * k / 4, -2.2); s.add(l); }
    const back = new THREE.Mesh(new THREE.PlaneGeometry(n * gap + 6, H + 3), mat('#ffffff', { roughness: 1 })); back.position.set(0, (H + 3) / 2, -2.3); back.receiveShadow = true; s.add(back);
    const pal = ['#13a58a', '#3a86ff', '#f4a261', '#e05d7b', '#7c5cff', '#c9a227', '#2a9d8f', '#e76f51', '#8ab17d', '#577590'];
    const B = sc.data.map((d, k) => {
      const x = (k - (n - 1) / 2) * gap, c = col(pal[k % pal.length]), m = new THREE.Mesh(new RoundedBoxGeometry(w, 1, w, 3, .18), new THREE.MeshStandardMaterial({ color: c, roughness: .35, metalness: .1 }));
      m.position.set(x, 0, 0); m.scale.y = .001; m.castShadow = true; s.add(m);
      const h = Math.max(.15, d[1] / mx * H), val = String(d[1]).replace('.', o.lang() === 'en' ? '.' : ',');
      const Lv = lab(`<b>${esc(val)}</b>`, () => new THREE.Vector3(x, m.scale.y + .6, 0), 'val'); Lv.a = 0;
      const Ln = lab(esc(tx(d[0])), new THREE.Vector3(x, -.2, 1.8), 'bn'); Ln.a = .5;
      return { m, h, Lv, Ln, on: false };
    });
    lab(esc(tx(sc.unit)), new THREE.Vector3(-(n * gap) / 2 - 1.5, H + 1.6, -2.2), 'unit');
    function go(i, dur = 1300) {
      const on = new Set((sc.st[i] || {}).on || []);
      B.forEach((b, k) => { const want = on.has(k); if (want === b.on) return; b.on = want; const a = b.m.scale.y, z = want ? b.h : .001;
        tween(1000, q => { b.m.scale.y = a + (z - a) * q; b.m.position.y = b.m.scale.y / 2; b.Lv.a = want ? q : 1 - q; b.Ln.a = want ? .5 + .5 * q : 1 - .5 * q; }, want ? 120 * k : 0); });
      if (i === 0) { const t = Math.tan(cam.fov * Math.PI / 360), Wd = n * gap + 8, d = Math.max((H + 6) / (2 * t), Wd / (2 * t * cam.aspect)) * 1.12 + 4;
        camAt(new THREE.Vector3(Wd * .1, H * .5 + d * .2, d), new THREE.Vector3(0, H * .5, 0), dur); }
    }
    return { s, go, n: sc.st.length, flat: i => barSVG(sc, i), min: 6, far: 300 };
  }
  function barSVG(sc, i) {
    const on = new Set((sc.st[i] || {}).on || []), n = sc.data.length, mx = Math.max(...sc.data.map(d => d[1])), W = Math.max(520, n * 90), H = 300, bw = Math.min(60, W / n * .55);
    const pal = ['#13a58a', '#3a86ff', '#f4a261', '#e05d7b', '#7c5cff', '#c9a227', '#2a9d8f', '#e76f51', '#8ab17d', '#577590'];
    const bars = sc.data.map((d, k) => { const x = (k + .5) * W / n, h = on.has(k) ? Math.max(3, d[1] / mx * (H - 40)) : 0, v = String(d[1]).replace('.', o.lang() === 'en' ? '.' : ',');
      return `<g class="bg${on.has(k) ? ' on' : ''}" style="--d:${k * .08}s"><rect x="${x - bw / 2}" y="${H - h}" width="${bw}" height="${h}" rx="6" fill="${pal[k % pal.length]}"/><text class="v" x="${x}" y="${H - h - 8}">${esc(v)}</text>`
        + `<foreignObject x="${x - W / n / 2}" y="${H + 6}" width="${W / n}" height="54"><div xmlns="http://www.w3.org/1999/xhtml" class="bl">${esc(tx(d[0]))}</div></foreignObject></g>`; }).join('');
    const grid = [1, 2, 3, 4].map(k => `<line class="gl" x1="0" x2="${W}" y1="${H - (H - 40) * k / 4}" y2="${H - (H - 40) * k / 4}"/>`).join('');
    return { html: `<svg class="bars" viewBox="-10 -30 ${W + 20} ${H + 100}" preserveAspectRatio="xMidYMid meet"><text class="un" x="0" y="-12">${esc(tx(sc.unit))}</text>${grid}<line class="ax" x1="0" x2="${W}" y1="${H}" y2="${H}"/>${bars}</svg>` };
  }
  // =============================================================================================== PARLIAMENT
  function parlLayout(N) {
    const rows = Math.max(4, Math.round(Math.sqrt(N / 4))), r0 = 5, r1 = 12, seats = [];
    const lens = []; let tot = 0; for (let k = 0; k < rows; k++) { const r = r0 + (r1 - r0) * k / (rows - 1); lens.push(r); tot += r; }
    let left = N; lens.forEach((r, k) => { const c = k === rows - 1 ? left : Math.round(N * r / tot); left -= c; for (let j = 0; j < c; j++) { const a = Math.PI * (1 - (j + .5) / c); seats.push({ r, a, k }); } });
    return seats.sort((p, q) => q.a - p.a || p.r - q.r);
  }
  // the parliament: a chamber with tiers of desks round the presidium (owner: "look more like real"); each step seats the
  // deputies row by row in their group's colour, and ballots drop into the box by the rostrum
  function parlScene(sc) {
    const s = stage('#e9e1d2', 60, 160), seats = parlLayout(sc.seats); s.background = skyTex('#f1ebdf', '#d9cdb8');
    const rows = {}; seats.forEach(p => { rows[p.k] = p.r; }); const RK = Object.keys(rows).map(Number).sort((a, b) => a - b), RMAX = Math.max(...Object.values(rows));
    const TH = .42, tierY = k => .25 + k * TH;
    const wood = new THREE.MeshStandardMaterial({ map: woodTex('#8a5a32', '#5a3a1e'), roughness: .5 }), woodL = new THREE.MeshStandardMaterial({ map: woodTex('#b07b48', '#7a5230'), roughness: .45 });
    // the floor: parquet and a red carpet in the middle
    const fl = new THREE.Mesh(new THREE.CircleGeometry(RMAX + 9, 80), new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#7d5634'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = -48; x < w; x += 96) { g.fillStyle = ((x / 96 + y / 32) % 2) ? '#9a6b3f' : '#a8794a'; g.fillRect(x + (y / 32 % 2) * 48, y, 94, 30); } }), roughness: .6 }));
    fl.material.map.wrapS = fl.material.map.wrapT = THREE.RepeatWrapping; fl.material.map.repeat.set(6, 6); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; s.add(fl);
    const carpet = new THREE.Mesh(new THREE.CircleGeometry(rows[RK[0]] - 1.2, 64, 0, Math.PI), new THREE.MeshStandardMaterial({ map: canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#8e1f24'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d4a845'; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28); for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(w / 2, h, 40 + k * 26, Math.PI, 0); g.strokeStyle = k % 2 ? 'rgba(212,168,69,.35)' : 'rgba(120,20,25,.6)'; g.stroke(); } }), roughness: .95 }));
    carpet.rotation.x = -Math.PI / 2; carpet.position.y = .02; s.add(carpet);
    // tiers and curved desks, one per row
    RK.forEach(k => { const r = rows[k], y = tierY(k);
      const tier = new THREE.Mesh(annulus(r - .95, r + .95, .02, Math.PI - .02, y, 90), wood); tier.receiveShadow = tier.castShadow = true; s.add(tier);
      const desk = new THREE.Mesh(annulus(r - 1.05, r - .78, .03, Math.PI - .03, .55, 90), woodL); desk.position.y = y; desk.castShadow = true; s.add(desk);
      const top = new THREE.Mesh(annulus(r - 1.2, r - .7, .03, Math.PI - .03, .06, 90), mat('#e9dfc9', { roughness: .4 })); top.position.y = y + .55; s.add(top); });
    // chairs (upholstery in the group's colour) and the deputies
    const chairG = mergeG([[new THREE.BoxGeometry(.56, .12, .5), 0, .42, 0], [new THREE.BoxGeometry(.56, .62, .1), 0, .74, -.24], [new THREE.CylinderGeometry(.04, .04, .4, 6), 0, .2, 0]]);
    const chairs = new THREE.InstancedMesh(chairG, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .65 }), seats.length); chairs.castShadow = true; s.add(chairs);
    const depB = new THREE.InstancedMesh(mergeG([[new THREE.CylinderGeometry(.17, .22, .62, 10), 0, .78, -.02], [new THREE.BoxGeometry(.4, .14, .42), 0, .52, .14]]), mat('#262b36', { roughness: .7 }), seats.length);
    const depH = new THREE.InstancedMesh(new THREE.SphereGeometry(.14, 12, 10), mat('#d4a27e'), seats.length); [depB, depH].forEach(m => { m.castShadow = true; s.add(m); });
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), grey = col('#b8b0a2'), C = new THREE.Color();
    const P = seats.map(p => ({ x: Math.cos(p.a) * (p.r + .25), z: -Math.sin(p.a) * (p.r + .25), y: tierY(p.k), rot: p.a - Math.PI / 2 + Math.PI, f: 0, c: grey.clone() }));
    // chairs face the presidium (the centre): rotation turns the chair's front (+z) towards the middle
    P.forEach((p, j) => { p.rot = Math.atan2(-p.x, -p.z); q.setFromAxisAngle(Y, p.rot); M.compose(V.set(p.x, p.y, p.z), q, S.set(1, 1, 1)); chairs.setMatrixAt(j, M); chairs.setColorAt(j, grey); });
    function putDep(j) { const p = P[j], k = p.f; q.setFromAxisAngle(Y, p.rot); M.compose(V.set(p.x, p.y + (1 - k) * 1.6, p.z), q, S.set(k || .001, k || .001, k || .001)); depB.setMatrixAt(j, M); M.compose(V.set(p.x, p.y + 1.24 + (1 - k) * 1.6, p.z), q, S.set(k || .001, k || .001, k || .001)); depH.setMatrixAt(j, M); }
    P.forEach((p, j) => putDep(j)); chairs.instanceColor.needsUpdate = true;
    // the presidium, the rostrum, the flag; a colonnade behind the tiers
    const pres = new THREE.Mesh(new THREE.BoxGeometry(10, 1.1, 3), wood); pres.position.set(0, .55, 5.2); pres.castShadow = pres.receiveShadow = true; s.add(pres);
    const pdesk = new THREE.Mesh(new THREE.BoxGeometry(8, 1, .7), woodL); pdesk.position.set(0, 1.6, 4.5); pdesk.castShadow = true; s.add(pdesk);
    [-2.2, 0, 2.2].forEach(x => { const ch = new THREE.Mesh(chairG, mat('#7a1f24')); ch.position.set(x, 1.1, 5.6); ch.rotation.y = Math.PI; ch.scale.setScalar(1.25); s.add(ch); });
    const ros = new THREE.Mesh(mergeG([[new THREE.BoxGeometry(1.6, 1.3, 1), 0, .65, 0], [new THREE.BoxGeometry(1.8, .1, 1.1), 0, 1.33, -.05, -.25]]), woodL); ros.position.set(0, 0, 2.6); ros.castShadow = true; s.add(ros);
    const mic = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .5, 6), mat('#222')); mic.position.set(0, 1.6, 2.3); mic.rotation.x = -.5; s.add(mic);
    const flagT = canvasTex(400, 200, FLAGS.uz), flag = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2, 16, 4), new THREE.MeshStandardMaterial({ map: flagT, side: THREE.DoubleSide, roughness: .8 }));
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 5, 8), mat('#c9a227', { metalness: .8, roughness: .3 })); pole.position.set(-6, 2.5, 5.4); flag.position.set(-4.8, 4.2, 5.4); flag.userData.p0 = flag.geometry.attributes.position.array.slice(); s.add(pole, flag);
    const RW = RMAX + 3.2, colM = new THREE.MeshStandardMaterial({ map: marbleTex(), roughness: .35 });
    for (let k = 0; k <= 12; k++) { const a = k / 12 * Math.PI, c2 = new THREE.Mesh(new THREE.CylinderGeometry(.42, .5, 8, 20), colM); c2.position.set(Math.cos(a) * RW, 4, -Math.sin(a) * RW); c2.castShadow = true; s.add(c2); }
    const corn = new THREE.Mesh(annulus(RW - .8, RW + .8, -.05, Math.PI + .05, .9, 100), colM); corn.position.y = 8; s.add(corn);
    const wall = new THREE.Mesh(annulus(RW + 1.2, RW + 1.7, -.1, Math.PI + .1, 9, 100), mat('#e6dccb', { roughness: .9 })); s.add(wall);
    for (let k = 0; k < 12; k++) { const a = (k + .5) / 12 * Math.PI, win = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 4.4), new THREE.MeshBasicMaterial({ color: 0xfff4d6 })); win.position.set(Math.cos(a) * (RW + 1.15), 4.6, -Math.sin(a) * (RW + 1.15)); win.lookAt(0, 4.6, 0); s.add(win); }
    // the ballot box by the rostrum: ballots drop in while a step plays
    const glass = new THREE.MeshStandardMaterial({ color: 0xe6f2ff, transparent: true, opacity: .3, roughness: .05 }), bx = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), glass); bx.position.set(4.2, .75, 2.4); s.add(bx);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(1.15, .08, 1.15), mat('#1d6fa5')); lid.position.set(4.2, 1.34, 2.4); s.add(lid); const stand = new THREE.Mesh(new THREE.BoxGeometry(1.2, .2, 1.2), woodL); stand.position.set(4.2, .1, 2.4); s.add(stand);
    const bal = new THREE.InstancedMesh(new THREE.PlaneGeometry(.32, .44), new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide }), 40); bal.count = 0; s.add(bal); let drop = 0;
    const legend = lab('', new THREE.Vector3(0, 10.4, -RW), 'leg');
    let cur = [];
    function cols(i) { const out = []; ((sc.st[i] || {}).g || []).forEach(([c, h]) => { for (let k = 0; k < c; k++) out.push(h); }); return out; }
    function go(i, dur = 1200) {
      const want = cols(i); cur = want; drop = performance.now();
      const order = P.map((p, j) => j).sort((a, b) => seats[a].k - seats[b].k || seats[a].a - seats[b].a);   // row by row from the front
      const c0 = P.map(p => p.c.clone()), f0 = P.map(p => p.f), D = dur ? 3600 : 1;
      tween(D, k => { order.forEach((j, n) => { const t = clamp(k * 1.6 - n / order.length * .9 * 1.6 / 1.6, 0, 1), on = !!want[j];
          P[j].c.lerpColors(c0[j], on ? C.set(want[j]) : grey, t); chairs.setColorAt(j, P[j].c); P[j].f = f0[j] + ((on ? 1 : 0) - f0[j]) * ease(t); putDep(j); });
        chairs.instanceColor.needsUpdate = true; depB.instanceMatrix.needsUpdate = depH.instanceMatrix.needsUpdate = true; });
      legend.e.innerHTML = ((sc.st[i] || {}).g || []).map(([c, h, t]) => `<span><i style="background:${h}"></i>${esc(tx(t))}${tx(t).includes(String(c)) ? '' : ` <b>${c}</b>`}</span>`).join('');
      if (i === 0) camAt(new THREE.Vector3(0, 17, 22), new THREE.Vector3(0, 1, -5), dur);
    }
    function tick(t) { const pa = flag.geometry.attributes.position, p0 = flag.userData.p0; for (let j = 0; j < pa.count; j++) { const x = p0[j * 3] + 1.2; pa.array[j * 3 + 2] = Math.sin(x * 2.5 - t * 3) * .07 * x; } pa.needsUpdate = true;
      const e = (performance.now() - drop) / 1000; let n = 0; for (let k = 0; k < 40; k++) { const f = e * 1.2 - k * .09; if (f < 0) break; const y = Math.max(.35 + (k % 8) * .02, 3.4 - f * 3.2); M.compose(V.set(4.2 + Math.sin(k * 3) * .25, y, 2.4 + Math.cos(k * 5) * .25), q.setFromEuler(new THREE.Euler(-1.2 + Math.sin(k) * .3, k, 0)), S.set(1, 1, 1)); bal.setMatrixAt(n++, M); }
      bal.count = n; bal.instanceMatrix.needsUpdate = true; }
    return { s, go, tick, n: sc.st.length, flat: i => parlSVG(sc, i), min: 6, far: 200 };
  }
  function parlSVG(sc, i) {
    const seats = parlLayout(sc.seats), out = []; ((sc.st[i] || {}).g || []).forEach(([c, h]) => { for (let k = 0; k < c; k++) out.push(h); });
    const dots = seats.map((p, j) => `<circle cx="${(Math.cos(p.a) * p.r * 22).toFixed(1)}" cy="${(-Math.sin(p.a) * p.r * 22).toFixed(1)}" r="9" style="fill:${out[j] || '#d8d2c6'};transition-delay:${(j / seats.length * .9).toFixed(2)}s"/>`).join('');
    const leg = ((sc.st[i] || {}).g || []).map(([c, h, t]) => `<span><i style="background:${h}"></i>${esc(tx(t))}${tx(t).includes(String(c)) ? '' : ` <b>${c}</b>`}</span>`).join('');
    return { html: `<div class="pl2d"><svg class="parl" viewBox="-290 -290 580 310">${dots}</svg><div class="leg2">${leg}</div></div>` };
  }
  // =============================================================================================== BATTLES
  // Each battle: a field (100 x 60, x east, z south), a terrain kind, rivers, places, and units with a position for every step.
  // u: side 'a' (the hero's side, green and gold) or 'b' (the enemy, red); k: 'cav' | 'inf' | 'arch' (horse archers) | 'hero';
  // at[step] = [x, z, facing in degrees, mode] or null (not on the field); modes: 'circle' (rides round x,z), 'rout' (scatters and
  // falls), 'thin' (loses most of its men), 'leap' (the Indus leap), 'swap' (changes sides). Positions are a schematic reading of
  // the sources the steps cite, not a survey: the page says so.
  const W2 = (uz, ru, en) => ({ uz, ru, en });
  // Each battle: the land, the places, the armies and where every unit stands at each step: at[step] = [x, z, facing°, mode, radius].
  // Modes: circle (horse archers ride round the enemy at radius r, owner: never through the river or the enemy), rout, thin (few left),
  // leap (Jaloliddin's leap), swap (changes side), fall, wall (on the city walls). sh: the unit shoots (bow range BOW only, nearest enemy, never the city).
  // Colours: what each army wore, from the sources in docs/CONTENT.md (c tunic/body, l legs, b shield, m helmet, bn banner, map the 2D colour):
  //   Macedonians: linen corselet (linothorax) over a red tunic, the most common tunic colour; bronze helmet and shield;
  //   Sogdians and Saka: red kaftans and trousers dyed with madder (Pazyryk, Shilikty), pointed caps;
  //   Persians of Darius I: yellow, blue and brown robes (the glazed-brick archers of Susa);
  //   Khwarazmians: iron lamellar and mail, large shields; Mongols: leather lamellar lacquered dark;
  //   Temur: each unit in its banner's colour (red, yellow, white: Yazdi, Samarqandi, Mirkhond); Ottomans: red Janissary flags
  //   (their 1402 dress is not known; blue is one of the corps' colours, undated).
  const BATS = {
    // owner 2026-12-23: every step does what its caption says, in order; armies keep their ranks and never pass through each other
    // (a fight is two fronts meeting); the Macedonians on the left, Spitamenes on the right; few of them come back to the city
    polytimetus: { nm: W2('Politimet', 'Политимет', 'Polytimetus'), terr: 'valley', river: [[-110, 31], [-50, 28], [0, 30], [40, 27], [110, 29]], thicket: [[20, 8], [42, 19]],
      city: [-44, -20, W2('Marokanda', 'Мараканда', 'Maracanda'), W2('makedon garnizoni', 'македонский гарнизон', 'Macedonian garrison')],
      col: { a: { c: '#a3262a', b: '#8a6a44', m: '#6b4a2b', h: 'cone', l: '#5a2a22', f: '#b3262c', f2: '#f2d27a' }, b: { c: '#e6dcc4', b: '#b8873a', m: '#c08a3e', h: 'dome', l: '#3a3a44', f: '#2a4d9b', f2: '#f4efe2' } },
      sides: { a: W2("Spitamen qo'shini: so'g'dlar va saklar", 'Войско Спитамена: согдийцы и саки', "Spitamenes' army: Sogdians and Saka"), b: W2("Makedonlar: Farnux qo'shini", 'Македонцы: отряд Фарнуха', "The Macedonians: Pharnuches' force") },
      cam: [[-38, -20, 24], [-12, -4, 56], [4, 4, 34], [14, 14, 36], [16, 22, 30], [-8, 8, 50]],
      units: [
        { u: 'b', k: 'inf', n: 20, city: 1, t: W2('Makedon garnizoni', 'Македонский гарнизон', 'Macedonian garrison'), at: [[-44, -20, 0, 'wall'], [-44, -20, 0, 'wall'], [-44, -20, 0, 'wall'], [-44, -20, 0, 'wall'], [-44, -20, 0, 'wall'], [-44, -20, 0, 'wall']] },
        { u: 'b', k: 'cav', n: 24, gear: 'lance', t: W2('Makedon otliqlari', 'Македонская конница', 'Macedonian horse'), at: [null, [-62, 3, 90, '', 9, 1, [], [-100, 3]], [-4, -7, 90, '', 9, .9], [-2, 5, 90, '', 9, .82],
          [20, 30, 0, 'fight', 9, .35, [[12, 16, .35]]], [-38, -4, 270, 'rout', 9, .08, [[14, 16, .3]]]] },
        { u: 'b', k: 'inf', n: 40, gear: 'pike', t: W2('Makedon falangasi', 'Македонская фаланга', 'Macedonian phalanx'), at: [null, [-70, 12, 90, '', 9, 1, [], [-102, 12]], [0, 6, 90, '', 9, .9], [5, 13, 90, '', 9, .82],
          [5, 13, 90, 'fight', 9, .4], [-36, 2, 270, 'rout', 9, .12]] },
        { u: 'b', k: 'inf', n: 16, gear: 'pelt', t: W2('Peltastlar (yengil piyoda)', 'Пельтасты (лёгкая пехота)', 'Peltasts (light foot)'), at: [null, [-60, 20, 90, '', 9, 1, [], [-98, 20]], [9, 14, 90, '', 9, .9], [13, 21, 90, '', 9, .82],
          [13, 21, 90, 'fight', 9, .35], [-40, 8, 270, 'rout', 9, .1]] },
        { u: 'a', k: 'inf', n: 30, t: W2("So'g'd piyodalari", 'Согдийская пехота', 'Sogdian foot'), at: [[-27, -20, 270], [88, -14, 90], null, null, null, null] },
        { u: 'a', k: 'cav', n: 36, t: W2("So'g'd otliqlari (Spitamen)", 'Согдийская конница (Спитамен)', "Sogdian horse (Spitamenes)"), at: [[-25, -3, 300], [42, -6, 270], [46, -4, 270],
          [30, 41, 180, '', 9, 1, [[52, 8, .35], [52, 40, .75]]], [20, 41, 180, 'fight', 9, .85], [12, 40, 270, '', 9, .8]] },
        { u: 'a', k: 'arch', n: 18, sh: 1, t: W2('Sak otliq kamonchilari', 'Сакские конные лучники', 'Saka horse archers'), at: [[-28, -38, 240], [48, -22, 270], [3, 5, 0, 'circle', 19],
          [31, 13, 270, 'hide', 9, 1, [[34, -4, .4]]], [22, 16, 270, 'fight', 9, .9], [6, 14, 270, '', 9, .88]] },
        { u: 'a', k: 'arch', n: 18, sh: 1, t: W2('Sak otliqlari (shimoldan)', 'Сакская конница (с севера)', 'Saka horse (from the north)'), at: [[-14, -28, 260], [52, 8, 270], [3, 5, 0, 'circle', 22],
          [5, -22, 0], [5, -2, 0, 'fight', 9, .9], [-6, -6, 270, '', 9, .88]] },
      ],
      arrows: [[['a', -20, -3, -34, -14]], [['b', -96, 8, -66, 8], ['a', -22, -8, 38, -6]], [], [['a', 46, -4, 52, 30], ['b', -2, 8, 6, 14]], [['b', 4, 18, 18, 28], ['a', 34, 13, 24, 16], ['a', 5, -18, 5, -4], ['a', 30, 40, 22, 38]], [['b', 2, 8, -32, -2]]] },
    indus: { nm: W2('Sind daryosi', 'Река Инд', 'The Indus'), terr: 'bank', river: [[40, -90], [38, -30], [40, 10], [37, 90]], cliff: 31,
      col: { a: { c: '#7c8590', b: '#8a6a44', m: '#aab3bd', h: 'dome', l: '#3a3530', f: '#1f7a4d', f2: '#f2d27a' }, b: { c: '#4a3424', b: '#5e4430', m: '#3a2a1c', h: 'cone', l: '#2e241b', f: '#2b2b2e', f2: '#e9e2cf' } },
      sides: { a: W2('Jaloliddin qo\'shini', 'Войско Джалолиддина', "Jaloliddin's army"), b: W2("Mo'g'ullar", 'Монголы', 'The Mongols') },
      cam: [[2, 0, 40], [6, 0, 40], [16, -8, 34], [34, 0, 22], [38, 4, 22]],
      units: [
        { u: 'a', k: 'inf', n: 40, t: W2('Markaz', 'Центр', 'Centre'), at: [[22, 0, 270], [3, 0, 270, 'fight', 9, .85], [15, 0, 270, 'fight', 9, .55], [24, 0, 270, 'fight', 9, .2], [26, 0, 270, 'hold', 9, .06]] },
        { u: 'a', k: 'cav', n: 20, t: W2("O'ng qanot", 'Правое крыло', 'Right wing'), at: [[22, -18, 270], [20, -20, 180, 'fight', 9, .8], [25, -12, 180, 'rout', 9, .25], [27, -8, 180, 'hold', 9, .12], [27, -8, 180, 'hold', 9, .05]] },
        { u: 'a', k: 'cav', n: 20, t: W2('Chap qanot', 'Левое крыло', 'Left wing'), at: [[22, 18, 270], [20, 20, 0, 'fight', 9, .8], [22, 14, 0, 'fight', 9, .5], [26, 9, 0, 'fight', 9, .18], [27, 9, 0, 'hold', 9, .05]] },
        { u: 'a', k: 'hero', n: 1, t: W2('Jaloliddin', 'Джалолиддин', 'Jaloliddin'), at: [[28, 0, 270], [9, 0, 270], [24, 3, 270], [50, 6, 90, 'leap', 9, 1, [[30, 3, .22], [38.5, 4, .42], [44, 5, .82]]], [52, 8, 270]] },
        { u: 'b', k: 'cav', n: 60, t: W2("Mo'g'ul markazi", 'Монгольский центр', 'Mongol centre'), at: [[-22, 0, 90], [-9, 0, 90, 'fight', 9, .8], [4, 0, 90, 'fight', 9, .65], [13, 0, 90, 'fight', 9, .6], [16, 0, 90, 'hold', 9, .6]] },
        { u: 'b', k: 'cav', n: 30, sh: 1, t: W2("Mo'g'ul chap qanoti", 'Левое крыло монголов', 'Mongol left wing'), at: [[-18, -28, 90], [18, -31, 0, 'fight', 9, .85, [[0, -34, .5]]], [11, -24, 90, 'fight', 9, .7], [16, -16, 135, 'fight', 9, .62], [18, -16, 135, 'hold', 9, .62]] },
        { u: 'b', k: 'cav', n: 30, sh: 1, t: W2("Mo'g'ul o'ng qanoti", 'Правое крыло монголов', 'Mongol right wing'), at: [[-18, 28, 90], [18, 31, 180, 'fight', 9, .85, [[0, 34, .5]]], [20, 24, 180, 'fight', 9, .65], [18, 18, 140, 'fight', 9, .6], [19, 18, 140, 'hold', 9, .6]] },
        { u: 'b', k: 'cav', n: 26, t: W2('Pistirma', 'Засада', 'The ambush'), at: [null, null, [25, -32, 180, 'fight', 9, .9, [[27, -62, .35]], [26, -92]], [24, -22, 180, 'fight', 9, .85], [24, -22, 180, 'hold', 9, .85]] },
        { u: 'b', k: 'hero', n: 1, t: W2('Chingizxon', 'Чингисхан', 'Genghis Khan'), at: [[-36, 0, 90], [-26, 0, 90], [-12, 0, 90], [4, 4, 90], [27, 5, 90]] },
      ],
      arrows: [[], [['a', 20, 0, 6, 0], ['b', -16, -30, 14, -32], ['b', -16, 30, 14, 32]], [['b', 27, -80, 25, -38]], [['a', 28, 3, 46, 5]], []] },
    shiroq: { nm: W2('Shiroq', 'Ширак', 'Shirak'), terr: 'desert',
      col: { a: { c: '#e8742a', b: '#8a6a44', m: '#6b4a2b', h: 'cone', l: '#5a2a22', f: '#e8742a', f2: '#fff3d6' }, b: { c: '#c9a03a', b: '#2c4f9e', m: '#e9e0c8', h: 'cap', l: '#2c4f9e', f: '#2a4d9b', f2: '#e8c45a' } },
      sides: { a: W2('Shiroq', 'Ширак', 'Shirak'), b: W2('Fors qo\'shini', 'Персидское войско', 'The Persian army') },
      cam: [[-30, -4, 30], [-20, -2, 24], [14, -2, 36], [28, -2, 22]],
      units: [
        { u: 'b', k: 'inf', n: 70, t: W2('Doro I qo\'shini', 'Войско Дария I', "Darius I's army"), at: [[-30, 4, 90, '', 9, 1, [], [-92, 4]], [-30, 4, 90], [16, 4, 90, '', 9, .72], [22, 4, 90, 'hold', 9, .25]] },
        { u: 'b', k: 'cav', n: 24, t: W2('Fors otliqlari', 'Персидская конница', 'Persian horse'), at: [[-34, -13, 90, '', 9, 1, [], [-96, -13]], [-34, -13, 90], [12, -13, 90, '', 9, .7], [23, -4, 90, 'fight', 9, .3, [[14, -10, .2], [21, -5, .4, 'fight']]]] },
        // owner 2026-12-25: Shiroq is an ordinary horse-herd (Polyaenus), not a commander: a plain figure, no hero ring; the Persian horse rides him down
        { u: 'a', k: 'inf', n: 1, t: W2('Shiroq (otboqar)', 'Ширак (конюх)', 'Shirak (horse-herd)'), at: [null, [-12, -2, 270, '', 9, 1, [], [30, -2]], [32, -2, 90], [30, -2, 270, 'fall', 9, 0]] },
      ],
      arrows: [[['b', -70, 0, -38, 0]], [['a', 20, -2, -8, -2]], [['b', -18, 0, 12, 1]], [['b', 14, -11, 24, -4]]] },
    // Ankara: Temur on a long hill (Çubuk), the lake and the stream he held behind him; Bayezid's army climbs; the Tatars change sides
    // (owner 2026-12-25: the Tatars stand where the Serbs stood before, then wheel round behind the Ottoman centre and strike it from behind)
    ankara: { nm: W2('Anqara', 'Анкара', 'Ankara'), terr: 'plain', hill: [42, 0, 30, 62, 6.5], lake: [76, 0, 8, 56], stream: [[70, -54], [40, -50], [10, -47], [-20, -51], [-80, -48]],
      col: { a: { c: '#3f6b4f', b: '#8a6a44', m: '#b8bec6', h: 'cone', l: '#3a3530', f: '#1f7a4d', f2: '#f2d27a' }, b: { c: '#2f4f8f', b: '#d8d2c2', m: '#b8bec6', h: 'cap', l: '#3a3530', f: '#b3262c', f2: '#f4efe2' } },
      sides: { a: W2('Amir Temur', 'Амир Темур', 'Amir Temur'), b: W2('Boyazid I', 'Баязид I', 'Bayezid I') },
      cam: [[6, 0, 50], [14, -10, 46], [16, -10, 38], [4, 4, 38]],
      units: [
        { u: 'a', k: 'cav', n: 40, sh: 1, t: W2('Temur markazi', 'Центр Темура', "Temur's centre"), at: [[36, 0, 270], [36, 0, 270], [22, 1, 270, 'fight', 9, .9], [15, 2, 270, 'fight', 9, .8]] },
        { u: 'a', k: 'cav', n: 26, sh: 1, t: W2("O'ng qanot", 'Правое крыло', 'Right wing'), at: [[34, -24, 270], [34, -24, 270], [22, -30, 250, 'fight', 9, .9], [-8, -8, 120, 'fight', 9, .85, [[6, -20, .5]]]] },
        { u: 'a', k: 'cav', n: 26, t: W2('Chap qanot', 'Левое крыло', 'Left wing'), at: [[34, 24, 270], [34, 24, 270], [25, 24, 270, 'fight', 9, .88], [4, 15, 180, 'fight', 9, .8, [[22, 24, .45, 'fight']]]] },
        { u: 'a', k: 'cav', n: 20, t: W2('Suv yonidagi qism', 'Отряд у воды', 'The force at the water'), at: [[46, -40, 270], [8, -40, 270, '', 9, 1, [[30, -44, .5]]], [8, -40, 270], [8, -40, 270]] },
        { u: 'b', k: 'inf', n: 56, sh: 1, t: W2('Yangicherilar', 'Янычары', 'Janissaries'), at: [[-24, 2, 90], [2, 2, 90], [12, 2, 90, 'fight', 9, .82], [8, 2, 90, 'fight', 9, .22]] },
        { u: 'b', k: 'cav', n: 26, t: W2('Tatar otliqlari', 'Татарская конница', 'Tatar horse'), at: [[-22, 20, 90], [4, 20, 90], [-6, 9, 90, 'swap', 9, 1, [[-2, 26, .2], [-14, 18, .5]]], [0, 3, 90, 'swap fight', 9, .9, [[-6, 7, .3]]]] },
        { u: 'b', k: 'cav', n: 26, t: W2('Anadolu sipohiylari', 'Анатолийские сипахи', 'Anatolian sipahis'), at: [[-26, 36, 90], [-2, 36, 90], [8, 34, 90, 'fight', 9, .7], [-52, 44, 250, 'rout', 9, .3]] },
        { u: 'b', k: 'cav', n: 26, t: W2('Serb otliqlari', 'Сербская конница', 'Serbian horse'), at: [[-22, -22, 90], [4, -22, 90], [15, -24, 90, 'fight', 9, .85], [-62, -40, 290, 'rout', 9, .35, [[15, -24, .45, 'fight'], [0, -28, .6, 'rout']]]] },
        { u: 'b', k: 'hero', n: 1, t: W2('Boyazid I', 'Баязид I', 'Bayezid I'), at: [[-38, 0, 90], [-14, 0, 90], [-16, -4, 90], [-20, -6, 90]] },
        { u: 'a', k: 'hero', n: 1, t: W2('Amir Temur', 'Амир Темур', 'Amir Temur'), at: [[50, 0, 270], [50, 0, 270], [40, 0, 270], [26, 2, 270]] },
      ],
      arrows: [[], [['a', 44, -42, 12, -40], ['b', -20, 0, -2, 2]], [['a', 2, 24, -12, 17], ['a', -13, 16, -7, 10]], [['b', 15, -26, -50, -38], ['a', -6, 7, -1, 4], ['a', 16, -34, 4, -12], ['a', 22, 24, 6, 16]]] },
  };
  const BOW = 40, NEAR = 31, STEP = 4500;   // bow range (scene units), the distance at which shooting starts while units move, and one step of a battle (owner: 4-5 s)
  const SIDE = { a: { c: '#1f8f68', b: '#e9c46a' }, b: { c: '#b23a3a', b: '#f1f1f1' } };
  const bcol = (B, sd) => (B.col || SIDE)[sd];
  const bmap = (B, sd) => bcol(B, sd).f || bcol(B, sd).c;   // the 2D staff map: the same colour as the side's banners   // the 2D staff map's colour
  function noise(x, z) { return Math.sin(x * .13) * Math.cos(z * .17) * 1.2 + Math.sin(x * .41 + z * .23) * .45 + Math.cos(z * .37 - x * .19) * .35; }
  function distSeg(p, a, b) { const vx = b[0] - a[0], vz = b[1] - a[1], wx = p[0] - a[0], wz = p[1] - a[1], t = clamp((wx * vx + wz * vz) / (vx * vx + vz * vz), 0, 1); return Math.hypot(wx - vx * t, wz - vz * t); }
  function distLine(p, ln) { let d = 1e9; for (let i = 1; i < ln.length; i++) d = Math.min(d, distSeg(p, ln[i - 1], ln[i])); return d; }
  // one geometry from many parts: [geometry, x, y, z, rx, ry, rz, sx, sy, sz]
  function mergeG(parts) {
    const pos = [], nrm = [], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
    for (const [g0, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1] of parts) { const g = (g0.index ? g0.toNonIndexed() : g0.clone());
      g.applyMatrix4(M.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), new THREE.Vector3(sx, sy, sz))); pos.push(...g.attributes.position.array); nrm.push(...g.attributes.normal.array); }
    const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3)); return out;
  }
  // the figures (origin at the feet, facing +z). Legs swing, so each leg is its own part hanging from its pivot (the hip, the shoulder of a horse)
  const FIG = (() => {
    const cyl = (a, b, h, n = 8) => new THREE.CylinderGeometry(a, b, h, n), box = (a, b, c) => new THREE.BoxGeometry(a, b, c), sph = (r, a = 10, b = 8) => new THREE.SphereGeometry(r, a, b);
    const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 4, 10), cone = (r, h, n = 8) => new THREE.ConeGeometry(r, h, n);
    const helm = { cone: [[cone(.155, .38, 10), 0, .2, 0], [cyl(.17, .17, .05, 12), 0, .02, 0], [cyl(.012, .012, .14, 4), 0, .43, 0]],
      dome: [[new THREE.SphereGeometry(.165, 12, 6, 0, 6.283, 0, 1.6), 0, 0, 0], [box(.025, .08, .28), 0, .17, -.02], [cyl(.172, .172, .04, 12), 0, -.01, 0]],
      cap: [[cyl(.15, .165, .2, 12), 0, .05, 0], [sph(.165, 12, 6), 0, .14, 0, 0, 0, 0, 1, .6, 1], [box(.3, .04, .04), 0, .0, 0]] };
    const at = (list, dx, dy, dz) => list.map(([g, x = 0, y = 0, z = 0, ...r]) => [g, x + dx, y + dy, z + dz, ...r]);
    const leg = mergeG([[box(.13, .6, .14), 0, -.3, 0], [box(.15, .12, .24), 0, -.6, .04]]);           // thigh to boot, from the hip
    const foot = {
      legL: leg, legR: leg, hip: .64,
      body: mergeG([[cyl(.18, .29, .46, 12), 0, .68, 0], [cyl(.215, .18, .5, 12), 0, 1.13, 0], [sph(.095), -.23, 1.31, 0], [sph(.095), .23, 1.31, 0],
        [cyl(.058, .052, .36), -.27, 1.14, .05, -.35, 0, .12], [cyl(.05, .045, .32), -.26, 1.0, .22, -1.3], [cyl(.058, .052, .36), .27, 1.14, .05, -.35, 0, -.12], [cyl(.05, .045, .32), .26, 1.0, .22, -1.3]]),
      trim: mergeG([[cyl(.2, .2, .07, 12), 0, .9, 0], [box(.05, .62, .03), .05, 1.12, .19, 0, 0, .62], [sph(.05), -.25, .98, .38], [sph(.05), .25, .98, .38]]),   // belt, strap, hands
      cape: mergeG([[box(.44, .78, .035), 0, 1.0, -.23, .1]]),
      head: mergeG([[cyl(.06, .065, .12), 0, 1.4, 0], [sph(.13, 12, 10), 0, 1.53, .01], [sph(.1, 8, 6), 0, 1.47, .06, 0, 0, 0, 1, .8, .9]]),   // neck, head, beard
      shield: mergeG([[cyl(.28, .28, .05, 18), -.33, 1.02, .2, Math.PI / 2, 0, .1, 1, 1, 1.3]]), boss: mergeG([[sph(.065, 8, 6), -.33, 1.02, .24]]),
      spear: mergeG([[cyl(.02, .02, 2.5, 5), .26, 1.3, .36, .12], [cone(.045, .24, 5), .26, 2.57, .51, .12]]),
      bow: mergeG([[new THREE.TorusGeometry(.45, .02, 4, 16, Math.PI * .85), -.27, 1.05, .34, 0, Math.PI / 2, -Math.PI * .42], [cyl(.006, .006, .82, 3), -.27, 1.05, .32]]),
      quiver: mergeG([[cyl(.07, .06, .55, 8), .14, 1.12, -.2, .35, 0, -.3]]) };
    const R = {
      legL: mergeG([[box(.12, .5, .13), 0, -.25, 0, .9]]), legR: mergeG([[box(.12, .5, .13), 0, -.25, 0, .9]]), hip: 1.62,   // the rider's legs, bent on the horse's sides
      body: mergeG([[cyl(.2, .18, .52, 12), 0, 1.95, 0], [cyl(.24, .28, .3, 12), 0, 1.62, 0], [cyl(.055, .05, .5), -.27, 1.86, .12, -.9], [cyl(.055, .05, .5), .27, 1.86, .12, -.9]]),
      trim: mergeG([[cyl(.2, .2, .07, 12), 0, 1.72, 0], [sph(.05), -.27, 1.72, .32], [sph(.05), .27, 1.72, .32]]),
      cape: mergeG([[box(.42, .6, .035), 0, 1.92, -.24, .45]]),
      head: mergeG([[cyl(.06, .065, .12), 0, 2.26, 0], [sph(.13, 12, 10), 0, 2.38, .01], [sph(.1, 8, 6), 0, 2.32, .06, 0, 0, 0, 1, .8, .9]]),
      shield: mergeG([[cyl(.26, .26, .05, 18), -.34, 1.92, 0, 0, 0, Math.PI / 2]]), boss: mergeG([[sph(.06, 8, 6), -.37, 1.92, 0]]),
      spear: mergeG([[cyl(.02, .02, 2.9, 5), .3, 1.95, .55, 1.15], [cone(.045, .24, 5), .3, 2.55, 1.9, 1.15]]),
      bow: mergeG([[new THREE.TorusGeometry(.42, .02, 4, 16, Math.PI * .85), -.3, 1.95, .35, 0, Math.PI / 2, -Math.PI * .42]]),
      quiver: mergeG([[cyl(.07, .06, .5, 8), .2, 1.95, -.25, .4, 0, -.3]]),
      // the horse: barrel, chest, neck, head, ears; mane and tail; front and hind legs; the saddle cloth in the side's colour
      horse: mergeG([[cap(.33, .95), 0, 1.18, -.02, Math.PI / 2, 0, 0, .82, 1, 1], [sph(.33, 12, 8), 0, 1.22, .48, 0, 0, 0, .85, .95, .9], [cyl(.13, .21, .68, 10), 0, 1.6, .7, .6],
        [cyl(.075, .13, .5, 10), 0, 1.78, .98, 2.05], [cone(.04, .12, 5), -.06, 2.0, .86, -.3], [cone(.04, .12, 5), .06, 2.0, .86, -.3]]),
      hair: mergeG([[box(.05, .55, .1), 0, 1.68, .62, .6], [cyl(.035, .1, .65, 6), 0, 1.0, -.78, .45]]),
      legF: mergeG([[cyl(.065, .045, .55, 6), -.15, -.27, 0], [cyl(.045, .04, .45, 6), -.15, -.75, 0], [box(.09, .08, .11), -.15, -.99, .02], [cyl(.065, .045, .55, 6), .15, -.27, 0], [cyl(.045, .04, .45, 6), .15, -.75, 0], [box(.09, .08, .11), .15, -.99, .02]]),
      legB: mergeG([[cyl(.08, .05, .55, 6), -.15, -.27, 0], [cyl(.045, .04, .45, 6), -.15, -.75, -.04], [box(.09, .08, .11), -.15, -.99, -.02], [cyl(.08, .05, .55, 6), .15, -.27, 0], [cyl(.045, .04, .45, 6), .15, -.75, -.04], [box(.09, .08, .11), .15, -.99, -.02]]),
      pvF: [0, 1.02, .5], pvB: [0, 1.02, -.5],
      cloth: mergeG([[box(.62, .05, .66), 0, 1.52, -.05], [box(.03, .38, .6), -.29, 1.34, -.05], [box(.03, .38, .6), .29, 1.34, -.05]]) };
    const helmG = {}, helmR = {}; for (const k in helm) { helmG[k] = mergeG(at(helm[k], 0, 1.6, 0)); helmR[k] = mergeG(at(helm[k], 0, 2.45, 0)); }
    return { foot, R, helmG, helmR };
  })();
  // TW-style unit icons (white on the side's colour): spear for foot, horse head for riders, bow, star for a commander
  const UICON = {
    inf: '<path d="M12 2l2.4 5H13v15h-2V7H9.6z"/><path d="M5 11h14v2H5z" opacity=".55"/>',
    cav: '<path d="M7 21c0-4 1-6 3-8l-4-1 2-3 4 0 3-6 2 1 1 3 3 2-1 2-3-1-2 5 1 6z"/>',
    arch: '<path d="M6 3c7 2 11 6 12 15l-2 .5C15 11 12 7 5.5 5z"/><path d="M5 4l13 15" stroke="#fff" stroke-width="1.2" fill="none"/><path d="M4 17l9-9 1 1-9 9z"/>',
    hero: '<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21.1l1.5-7L2 9.3l7-.8z"/>' };
  const ukind = (u, ride) => u.k === 'hero' ? 'hero' : u.k === 'arch' || (u.sh && !ride) ? 'arch' : ride ? 'cav' : 'inf';
  const flagTex = {};
  function flagOf(B, sd, kind) {   // the banner: the side's field and border, the unit's icon in the middle (a marker of the side, not a historical flag)
    const f = bcol(B, sd), key = (f.f || f.c) + (f.f2 || '#fff') + kind; if (flagTex[key]) return flagTex[key];
    return flagTex[key] = canvasTex(256, 160, (g, w, h) => { g.fillStyle = f.f || f.c; g.fillRect(0, 0, w, h); g.strokeStyle = f.f2 || '#fff'; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
      g.fillStyle = 'rgba(0,0,0,.18)'; for (let k = 0; k < 7; k++) g.fillRect(28 + k * 30, 18, 3, h - 36);
      const p = new Path2D(UICON[kind].replace(/<path d="([^"]+)"[^>]*\/>/g, '$1 ')); g.save(); g.translate(w / 2 - 48, h / 2 - 48); g.scale(4, 4); g.fillStyle = f.f2 || '#fff'; g.fill(p); g.restore(); });
  }
  // a soft grey detail map for the ground: grass strokes or sand ripples, multiplied with the land's colours
  const groundTex = {};
  function groundDetail(kind) {
    if (groundTex[kind]) return groundTex[kind];
    const t = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#d9d9d9'; g.fillRect(0, 0, w, h);
      if (kind === 'desert') { for (let y = 0; y < h; y += 7) { g.strokeStyle = `rgba(255,255,255,${.25 + Math.random() * .2})`; g.lineWidth = 2; g.beginPath(); for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x * .05 + y) * 3); g.stroke(); }
        for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '90,70,40' : '255,255,255'},${.08 + Math.random() * .12})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } }
      else { for (let i = 0; i < 5200; i++) { const x = Math.random() * w, y = Math.random() * h, l = 4 + Math.random() * 9, a = -1.9 + Math.random() * .8; g.strokeStyle = Math.random() < .55 ? `rgba(40,60,20,${.12 + Math.random() * .2})` : `rgba(255,255,230,${.12 + Math.random() * .22})`; g.lineWidth = 1 + Math.random(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
        for (let i = 0; i < 26; i++) { const x = Math.random() * w, y = Math.random() * h, r = 10 + Math.random() * 30, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(120,95,60,.32)'); gr.addColorStop(1, 'rgba(120,95,60,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); } } });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(26, 19); return groundTex[kind] = t;
  }
  // the far ridges around the field: hills or mountains painted in haze, on a ring that ignores the fog
  function ridges(s, kind, fogc) {
    const t = canvasTex(2048, 256, (g, w, h) => { g.clearRect(0, 0, w, h);
      const layers = kind === 'desert' ? [['#e3cfa6', .55, 10], ['#d9c093', .72, 6]] : kind === 'plain' ? [['#a9b7a9', .5, 14], ['#8fa08a', .7, 8]] : [['#9fb2c4', .12, 70], ['#8199a8', .35, 40], ['#6f876f', .62, 18]];
      layers.forEach(([c, y0, amp], L) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) { const y = h * y0 + Math.sin(x * .004 + L * 2) * amp + Math.sin(x * .013 + L) * amp * .5 + Math.sin(x * .041) * amp * .18 + (kind === 'valley' && L === 0 ? -Math.pow(Math.max(0, Math.sin(x * .0031 + 1)), 3) * 40 : 0); g.lineTo(x, y); } g.lineTo(w, h); g.fill();
        if (kind === 'valley' && L === 0) { g.fillStyle = 'rgba(255,255,255,.75)'; for (let x = 0; x <= w; x += 8) { const y = h * y0 + Math.sin(x * .004) * amp + Math.sin(x * .013) * amp * .5 + Math.sin(x * .041) * amp * .18 - Math.pow(Math.max(0, Math.sin(x * .0031 + 1)), 3) * 40; if (y < h * .12) g.fillRect(x, y, 8, 5 + (h * .12 - y) * .3); } } });
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, fogc); g.globalCompositeOperation = 'source-atop'; g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    t.wrapS = THREE.RepeatWrapping; t.repeat.x = 2;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(330, 330, 70, 64, 1, true), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.BackSide, fog: false, depthWrite: false }));
    m.position.y = 22; s.add(m);
    const far = new THREE.Mesh(new THREE.CircleGeometry(340, 48), new THREE.MeshBasicMaterial({ color: col(fogc), fog: false })); far.rotation.x = -Math.PI / 2; far.position.y = -2.2; s.add(far);
  }
  // swaying grass: the blades bend with a time uniform in the vertex shader
  const SWAY = { value: 0 };
  // ---------------------------------------------------------------------------------------------------- real soldiers and horses
  // soldier.js (a low-poly soldier with a walk cycle) and horse.js (a horse with walk, trot, gallop and rest cycles), Sketchfab
  // CC BY 4.0 (models/LICENSE.md). Each kind of man is baked once into frames (plain meshes, no skinning): a unit of 50 men then
  // costs a few instanced draws, every man showing the frame of his own step. Weapons, shields, the saddle cloth and the rider
  // (seated) are added in each frame where the bones stand. Groups: 0 the tunic (side colour), 1 shield and saddle cloth (flag
  // colour), 2 the rest (own colours), 3 the horse (its texture).
  const KITS = {}, V3 = new THREE.Vector3();
  const rigOf = root => { root.updateMatrixWorld(true); const ms = [], bn = {}; root.traverse(o => { if (o.isMesh) ms.push(o); if (o.isBone) bn[o.name.replace(/_\d+$/, '')] = o; }); return { root, ms, bn, mix: new THREE.AnimationMixer(root) }; };
  function poseAt(r, clip, t, fix) { r.mix.stopAllAction(); r.mix.clipAction(clip).reset().play(); r.mix.setTime(t); if (fix) fix(r.bn); r.root.updateMatrixWorld(true); }
  function snapParts(r, T, grp) {
    return r.ms.map(m => { const g = m.geometry, pa = g.attributes.position, n = pa.count, P = new Float32Array(n * 3), mt = [].concat(m.material)[0], gi = grp(mt.name);
      for (let i = 0; i < n; i++) { V3.fromBufferAttribute(pa, i); if (m.isSkinnedMesh) m.applyBoneTransform(i, V3); V3.applyMatrix4(m.matrixWorld).applyMatrix4(T); P[i * 3] = V3.x; P[i * 3 + 1] = V3.y; P[i * 3 + 2] = V3.z; }
      return { P, idx: g.index && g.index.array, g: gi, col: gi === 2 && !mt.map ? mt.color : null, uv: mt.map ? g.attributes.uv : null }; });
  }
  const MX = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(s, s, s));
  function partOf(geo, M, gi, c) { const pa = geo.attributes.position, P = new Float32Array(pa.count * 3);
    for (let i = 0; i < pa.count; i++) { V3.fromBufferAttribute(pa, i).applyMatrix4(M); P[i * 3] = V3.x; P[i * 3 + 1] = V3.y; P[i * 3 + 2] = V3.z; }
    return { P, idx: geo.index && geo.index.array, g: gi, col: c ? col(c) : null }; }
  const shift = (p, d) => { const P = p.P.slice(); for (let i = 0; i < P.length; i += 3) { P[i] += d.x; P[i + 1] += d.y; P[i + 2] += d.z; } return { ...p, P }; };
  function bakeG(parts) {
    let nv = 0; for (const p of parts) nv += p.P.length / 3;
    const P = new Float32Array(nv * 3), C = new Float32Array(nv * 3).fill(1), UV = new Float32Array(nv * 2), I = [[], [], [], []]; let o = 0;
    for (const p of parts) { const n = p.P.length / 3; P.set(p.P, o * 3);
      if (p.col) for (let i = 0; i < n; i++) { C[(o + i) * 3] = p.col.r; C[(o + i) * 3 + 1] = p.col.g; C[(o + i) * 3 + 2] = p.col.b; }
      if (p.uv) for (let i = 0; i < n; i++) { UV[(o + i) * 2] = p.uv.getX(i); UV[(o + i) * 2 + 1] = p.uv.getY(i); }
      const L = I[p.g]; if (p.idx) for (let i = 0; i < p.idx.length; i++) L.push(p.idx[i] + o); else for (let i = 0; i < n; i++) L.push(i + o); o += n; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.BufferAttribute(UV, 2));
    const idx = new Uint32Array(I.reduce((a, l) => a + l.length, 0)); let st = 0; I.forEach((l, gi) => { idx.set(l, st); g.addGroup(st, l.length, gi); st += l.length; });
    g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeVertexNormals(); g.computeBoundingSphere(); return g;
  }
  const GEAR = (() => { const cyl = (a, b, h, n = 6) => new THREE.CylinderGeometry(a, b, h, n);
    return { shaft: cyl(.022, .026, 2.7), tip: new THREE.ConeGeometry(.05, .26, 5), shield: cyl(.34, .34, .05, 18), boss: new THREE.SphereGeometry(.07, 8, 6),
      bow: new THREE.TorusGeometry(.58, .02, 4, 16, Math.PI * .85), string: cyl(.006, .006, 1.12, 3), quiver: cyl(.07, .06, .6, 8), blade: new THREE.BoxGeometry(.05, .9, .014), guard: new THREE.BoxGeometry(.22, .04, .04),
      spike: new THREE.ConeGeometry(.12, .34, 8), cloth: new THREE.BoxGeometry(1, 1, 1),
      sarissa: cyl(.022, .028, 5.8), pelte: new THREE.CylinderGeometry(.33, .33, .04, 20, 1, false, .5, Math.PI * 1.55), jav: cyl(.015, .018, 1.7), crest: new THREE.BoxGeometry(.05, .16, .42) }; })();
  // the weapons of one man, from where his bones are now (b: bone name -> position in the kit's space)
  function gearOf(kind, cone, b, ride, gear) { const out = [], R = b('mixamorigRightHand'), L = b('mixamorigLeftHand'), Lf = b('mixamorigLeftForeArm'), Le = b('mixamorigLeftArm'), Bk = b('mixamorigSpine2'), Hd = b('mixamorigHeadTop_End');
    if (cone) out.push(partOf(GEAR.spike, MX(Hd.x, Hd.y + .06, Hd.z), 2, '#b9bfc7'));
    if (kind === 'arch') { const M = MX(L.x + .03, L.y + .04, L.z + .06).multiply(MX(0, 0, 0, 0, -Math.PI / 2)).multiply(MX(-.58, 0, 0)).multiply(MX(0, 0, 0, 0, 0, -Math.PI * .425));
      out.push(partOf(GEAR.bow, M, 2, '#5a3c22'), partOf(GEAR.string, MX(L.x + .03, L.y + .04, L.z + .06 - .45), 2, '#d9cfb8'), partOf(GEAR.quiver, MX(Bk.x - .14, Bk.y - .08, Bk.z - .2, .35, 0, .3), 2, '#4a3522'));
      return out; }
    const mid = Lf.clone().lerp(L, .45), sx = Math.sign(L.x - Bk.x) || 1, nrm = new THREE.Vector3(sx * .78, 0, .62);   // the shield on the left forearm, facing out and forward
    out.push(partOf(GEAR.shield, MX(mid.x + sx * .1, mid.y + .02, mid.z + .05).multiply(new THREE.Matrix4().makeRotationY(sx * .9)).multiply(MX(0, 0, 0, Math.PI / 2)), 1));
    out.push(partOf(GEAR.boss, MX(mid.x + sx * .1 + nrm.x * .04, mid.y + .02, mid.z + .05 + nrm.z * .04), 2, '#a8adb3'));
    // the Macedonian phalanx (owner's picture): the sarissa, a pike of about 5.5 m held slanting forward over the ranks, a small bronze shield
    if (gear === 'pike') { const tl = .62, y1 = R.y - 1.1; out.length = 0; if (cone) out.push(partOf(GEAR.spike, MX(Hd.x, Hd.y + .06, Hd.z), 2, '#b9bfc7'));
      out.push(partOf(GEAR.shield, MX(mid.x + sx * .06, mid.y + .1, mid.z + .12).multiply(new THREE.Matrix4().makeRotationY(sx * .35)).multiply(MX(0, 0, 0, Math.PI / 2)).multiply(new THREE.Matrix4().makeScale(.85, 1, .85)), 2, '#b8873a'));
      out.push(partOf(GEAR.crest, MX(Hd.x, Hd.y + .08, Hd.z - .02), 2, '#9b2c2c'));
      out.push(partOf(GEAR.sarissa, MX(R.x, y1 + 2.9 * Math.cos(tl), R.z + .1 + 2.9 * Math.sin(tl), tl), 2, '#8a6d48'), partOf(GEAR.tip, MX(R.x, y1 + 5.8 * Math.cos(tl), R.z + .1 + 5.8 * Math.sin(tl), tl), 2, '#c9ced4'));
      return out; }
    // peltasts: the crescent wicker shield (pelte) and a bundle of javelins
    if (gear === 'pelt') { out.length = 0; out.push(partOf(GEAR.pelte, MX(mid.x + sx * .1, mid.y + .02, mid.z + .05).multiply(new THREE.Matrix4().makeRotationY(sx * .9)).multiply(MX(0, 0, 0, Math.PI / 2)), 1));
      for (let j = 0; j < 3; j++) out.push(partOf(GEAR.jav, MX(R.x + (j - 1) * .04, R.y - .2 + .85 * Math.cos(.15), R.z + .1 + .85 * Math.sin(.15) + j * .03, .15), 2, '#7a6347'));
      return out; }
    if (kind === 'hero') { out.push(partOf(GEAR.blade, MX(R.x, R.y + .5, R.z + .14, -.3), 2, '#d7dbe0'), partOf(GEAR.guard, MX(R.x, R.y + .06, R.z + .02, -.3), 2, '#c9a227')); return out; }
    const tilt = gear === 'lance' ? 1.05 : ride ? .32 : .1, y0 = R.y - (ride ? .7 : .95), L1 = gear === 'lance' ? 1.6 : 1, sc = new THREE.Matrix4().makeScale(1, L1, 1);   // lance: the xyston, couched forward
    out.push(partOf(GEAR.shaft, MX(R.x, y0 + 1.35 * L1 * Math.cos(tilt), R.z + .1 + 1.35 * L1 * Math.sin(tilt), tilt).multiply(sc), 2, '#6e5a42'), partOf(GEAR.tip, MX(R.x, y0 + 2.75 * L1 * Math.cos(tilt), R.z + .1 + 2.75 * L1 * Math.sin(tilt), tilt), 2, '#b5bac0'));
    return out; }
  // kit(key): key = 'f' | 'r' (on foot, riding) + ':' + 'inf' | 'arch' | 'hero' + ':' + (1 for a pointed helmet)
  function troopKit(key) {
    if (KITS[key]) return KITS[key];
    const [fr, kind, cone, gear] = key.split(':'), ride = fr === 'r';
    return KITS[key] = Promise.all([model('soldier'), ride ? model('horse') : null]).then(([sol, hor]) => {
      const S = rigOf(sol), walk = HA.soldier[0], grpS = n => n === 'Material.003' ? 0 : 2;
      poseAt(S, walk, 0); const bb = new THREE.Box3(); snapParts(S, new THREE.Matrix4(), () => 2).forEach(p => { for (let i = 0; i < p.P.length; i += 3) bb.expandByPoint(V3.set(p.P[i], p.P[i + 1], p.P[i + 2])); });
      const k = 1.75 / (bb.max.y - bb.min.y), Ts = new THREE.Matrix4().makeScale(k, k, k).multiply(new THREE.Matrix4().makeTranslation(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2));
      const bp = n => new THREE.Vector3().setFromMatrixPosition(S.bn[n].matrixWorld).applyMatrix4(Ts);
      const base = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 }), frames = [];
      if (!ride) { const nw = 12, d = walk.duration;
        for (let f = 0; f < nw; f++) { poseAt(S, walk, d * f / nw); frames.push(bakeG([...snapParts(S, Ts, grpS), ...gearOf(kind, cone === '1', bp, false, gear)])); }
        let best = 0, bd = 1e9; for (let f = 0; f < 24; f++) { poseAt(S, walk, d * f / 24); const q = bp('mixamorigLeftFoot').distanceTo(bp('mixamorigRightFoot')); if (q < bd) { bd = q; best = f; } }
        poseAt(S, walk, d * best / 24); frames.push(bakeG([...snapParts(S, Ts, grpS), ...gearOf(kind, cone === '1', bp, false, gear)]));
        return { frames, nw, rate: 1 / d, base, horse: null }; }
      // the rider: seated (thighs forward and apart, knees bent), then put in the saddle of every frame of the horse
      const sit = bn => { for (const s of ['Left', 'Right']) { const sg = s === 'Left' ? 1 : -1; bn['mixamorig' + s + 'UpLeg'].quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(1.3, 0, sg * .35))); bn['mixamorig' + s + 'Leg'].quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.5, 0, 0))); } };
      poseAt(S, walk, 0, sit); const rider = [...snapParts(S, Ts, grpS), ...gearOf(kind, cone === '1', bp, true, gear)], hip = bp('mixamorigHips');
      const H = rigOf(hor), hc = n => HA.horse.find(a => a.name === n), gal = hc('Gallop') || HA.horse[0], rest = hc('Rest') || gal;
      poseAt(H, rest, 0); const hb = new THREE.Box3(), h0 = snapParts(H, new THREE.Matrix4(), () => 3); h0.forEach(p => { for (let i = 0; i < p.P.length; i += 3) hb.expandByPoint(V3.set(p.P[i], p.P[i + 1], p.P[i + 2])); });
      const kh = 1.95 / (hb.max.y - hb.min.y), Th = new THREE.Matrix4().makeScale(kh, kh, kh).multiply(new THREE.Matrix4().makeTranslation(-(hb.min.x + hb.max.x) / 2, -hb.min.y, -(hb.min.z + hb.max.z) / 2));
      const zc = 0; let top = -1e9, wide = 0; snapParts(H, Th, () => 3).forEach(p => { for (let i = 0; i < p.P.length; i += 3) if (Math.abs(p.P[i + 2] - zc) < .15) top = Math.max(top, p.P[i + 1]); });
      snapParts(H, Th, () => 3).forEach(p => { for (let i = 0; i < p.P.length; i += 3) if (Math.abs(p.P[i + 2] - zc) < .2 && p.P[i + 1] > top - .45) wide = Math.max(wide, Math.abs(p.P[i])); });
      const seat = new THREE.Vector3(0, top, zc), hbp = n => new THREE.Vector3().setFromMatrixPosition(H.bn[n].matrixWorld).applyMatrix4(Th);
      let anc = null, ad = 1e9; for (const n in H.bn) { const q = hbp(n).distanceTo(seat); if (q < ad) { ad = q; anc = n; } } const a0 = hbp(anc);
      const sat = rider.map(p => shift(p, new THREE.Vector3(seat.x - hip.x, seat.y + .1 - hip.y, seat.z - .05 - hip.z)));
      const w2 = Math.min(wide, .34), cloth = [partOf(GEAR.cloth, MX(0, top - .07, zc - .12).multiply(new THREE.Matrix4().makeScale(w2 * 2 + .04, .025, .62)), 1),
        ...[-1, 1].map(sd => partOf(GEAR.cloth, MX(sd * (w2 + .03), top - .24, zc - .12, 0, 0, sd * .1).multiply(new THREE.Matrix4().makeScale(.02, .34, .62)), 1))];
      const one = () => { const d = hbp(anc).sub(a0); return bakeG([...snapParts(H, Th, () => 3), ...sat.map(p => shift(p, d)), ...cloth.map(p => shift(p, d))]); };
      const nw = 10, d = gal.duration; for (let f = 0; f < nw; f++) { poseAt(H, gal, d * f / nw); frames.push(one()); }
      poseAt(H, rest, 0); frames.push(one());
      const hm = H.ms.map(m => [].concat(m.material)[0]).find(m => m.map);
      return { frames, nw, rate: 1 / d, base, horse: new THREE.MeshStandardMaterial({ map: hm && hm.map, vertexColors: true, roughness: .75 }) };
    });
  }
  function swayMat(m, amt) { m.onBeforeCompile = sh => { sh.uniforms.uT = SWAY; sh.vertexShader = 'uniform float uT;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n#ifdef USE_INSTANCING\n vec4 ip = instanceMatrix[3];\n transformed.x += sin(uT * 1.6 + ip.x * .35 + ip.z * .21) * max(position.y, 0.) * ${amt};\n transformed.z += cos(uT * 1.3 + ip.x * .2) * max(position.y, 0.) * ${amt} * .5;\n#endif`); }; return m; }
  // a geometry shaded darker at the bottom (crowns of trees)
  function shadeY(g, lo = .55) { g.computeBoundingBox(); const b = g.boundingBox, p = g.attributes.position, c = []; for (let i = 0; i < p.count; i++) { const k = lo + (1 - lo) * clamp((p.getY(i) - b.min.y) / (b.max.y - b.min.y || 1), 0, 1); c.push(k, k, k); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g; }
  function batScene(sc) {
    const B = BATS[sc.b]; if (!B) return schScene({ nodes: [], links: [], st: sc.st });
    const C = sd => bcol(B, sd);
    const desert = B.terr === 'desert', fogc = desert ? '#f1dfb8' : B.terr === 'plain' ? '#dfe3d2' : '#d7e3e6', s = stage(fogc, 170, 760);
    s.background = desert ? skyTex('#6fa3d6', '#f6e2b5', '#bcd3e6') : skyTex('#5d97d1', fogc, '#b9d3ea');
    const sun = s.userData.sun; sun.intensity = 2.5; sun.color.set(desert ? '#fff0d0' : '#fff4e0'); sun.position.set(-40, 55, 30); 
    const sc2 = sun.shadow.camera; sc2.left = -95; sc2.right = 95; sc2.top = 70; sc2.bottom = -70; sc2.far = 240; sc2.updateProjectionMatrix();
    // (no painted ridges: the land outside the field now goes on to the haze)
    // the terrain: a height field coloured for the kind of land, lowered along rivers, with a detail map on top
    const RIM = 8, smooth = t => t * t * (3 - 2 * t); let OUTH = null;
    const tg = new THREE.PlaneGeometry(240, 180, 240, 180); tg.rotateX(-Math.PI / 2);
    const pa = tg.attributes.position, cl = [], river = B.river || B.stream;
    const H = (x, z) => { let h;
      if (desert) h = Math.sin(x * .09 + Math.sin(z * .07) * 2) * 1.6 + Math.sin(x * .23 - z * .11) * .5;
      else if (B.terr === 'bank') h = noise(x, z) * .5 + 3.2 * (1 - clamp((x - B.cliff + 1) / 2.5, 0, 1)) - .4;   // the high bank Jaloliddin leapt from
      else h = noise(x, z) * (B.terr === 'plain' ? .5 : 1);
      const e = Math.max(Math.abs(x) - 85, Math.abs(z) - 58, 0), et = smooth(clamp(e / 32, 0, 1)); h = h * (1 - et) + RIM * et;   // the land rises gently towards the edges, to RIM at the edge, where the land outside goes on
      if (B.hill) { const [hx, hz, rx, rz, hh] = B.hill, q = 1 - ((x - hx) / rx) ** 2 - ((z - hz) / rz) ** 2; if (q > 0) h += hh * Math.min(1, q * 2) ** 1.5; }   // Temur's long hill
      if (B.city) { const d = Math.hypot(x - B.city[0], z - B.city[1]); if (d < 17) h += 3.2 * (1 - clamp((d - 10) / 7, 0, 1)) ** 1.4; }   // the rock the citadel stands on
      if (B.lake) { const [lx, lz, lrx, lrz] = B.lake, q = Math.sqrt(((x - lx) / lrx) ** 2 + ((z - lz) / lrz) ** 2); if (q < 1.35) h = Math.min(h, -1.6 + clamp((q - .8) / .55, 0, 1) * (h + 1.6)); }
      if (river) { const d = distLine([x, z], river), w = B.stream ? 1.4 : 5; if (d < w + 4) h = Math.min(h, -1.2 + (d / (w + 4)) * (h + 1.2)); }
      if (e > 0) h = h * (1 - et) + RIM * et;   // a river or a lake does not cut the rim
      return h; };
    const wet = (x, z) => (river && distLine([x, z], river) < (B.stream ? 2.6 : 6.5)) || (B.lake && ((x - B.lake[0]) / B.lake[2]) ** 2 + ((z - B.lake[1]) / B.lake[3]) ** 2 < 1.05);
    const colAt = (x, z, h) => {
      let c; const n2 = clamp(.5 + noise(x * 1.9, z * 1.6) * .35, 0, 1), n3 = clamp(.5 + noise(x * 4.3 + 7, z * 3.7) * .3, 0, 1);
      if (desert) c = col('#ecd09a').lerp(col('#cf9f60'), clamp(.5 - h * .25, 0, 1)).lerp(col('#f3dfb2'), n3 * .3);
      else if (B.terr === 'bank') c = Math.abs(x - B.cliff) < 1.8 ? col('#8f7c62') : x > B.cliff + 2 ? col('#b3a97f') : col('#7fa04e').lerp(col('#a9b46c'), n2);
      else c = col(B.terr === 'plain' ? '#c3bf72' : '#86a84f').lerp(col(B.terr === 'plain' ? '#a2a85b' : '#5d8a3a'), n2).lerp(col(B.terr === 'plain' ? '#d6c98a' : '#9cb663'), n3 * .35);
      if (river && h < -.3) c.lerp(col('#7d6a4a'), .6);
      if (river && !wet(x, z) && distLine([x, z], river) < 9) c.lerp(col(desert ? '#b9a27a' : '#4f7a35'), .35);   // greener banks
      return c.multiplyScalar(1.13); };
    for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), z = pa.getZ(i), h = H(x, z); pa.setY(i, h); const c = colAt(x, z, h); cl.push(c.r, c.g, c.b); }
    tg.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); tg.computeVertexNormals();
    const ter = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, map: groundDetail(desert ? 'desert' : 'grass') })); ter.receiveShadow = true; s.add(ter);
    // owner 2026-12-27: "don't show the edge and those white areas": the land goes on past the field, hills and then mountains,
    // fading into the haze; inside the field it sinks out of sight under the terrain
    { const og = new THREE.PlaneGeometry(1800, 1800, 180, 180); og.rotateX(-Math.PI / 2); const op = og.attributes.position, oc = [];
      OUTH = (x, z) => { const e = Math.max(Math.abs(x) - 120, Math.abs(z) - 90); return RIM + noise(x * .05, z * .05) * 3 * clamp(e / 20, 0, 1) + Math.max(0, e - 60) * .09 + noise(x * .013, z * .013) * Math.max(0, e - 120) * .12; };
      const far = desert ? col('#d9b98a') : col('#6f8a5a');
      for (let i = 0; i < op.count; i++) { const x = op.getX(i), z = op.getZ(i), e = Math.max(Math.abs(x) - 120, Math.abs(z) - 90);
        const h = e < 0 ? -30 : OUTH(x, z);
        op.setY(i, h); const ex = clamp(x, -119, 119), ez = clamp(z, -89, 89), c = colAt(ex, ez, RIM).lerp(far, clamp((e - 30) / 500, 0, .6)); oc.push(c.r, c.g, c.b); }   // the colour of the field's own edge, going over to the far land's
      og.setAttribute('color', new THREE.Float32BufferAttribute(oc, 3)); og.computeVertexNormals(); const ou = og.attributes.uv; for (let i = 0; i < ou.count; i++) ou.setXY(i, ou.getX(i) * 7.5, ou.getY(i) * 7.5);   // the same grain as the field
      const out = new THREE.Mesh(og, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, map: groundDetail(desert ? 'desert' : 'grass') })); out.receiveShadow = true; s.add(out);
      out.userData.noFloor = true; }
    // water: a moving ripple texture on the river
    const waters = [];
    if (river) { const cur = new THREE.CatmullRomCurve3(river.map(p => new THREE.Vector3(p[0], -.75, p[1]))), g = ribbon(cur, B.stream ? 2.6 : 10, 240), uv = [];
      const n = g.attributes.position.count / 2; for (let i = 0; i < n; i++) uv.push(i / 6, 0, i / 6, 1); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      const rt = canvasTex(256, 64, (q, w, h) => { const gr = q.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3d7fa6'); gr.addColorStop(.5, '#4f9cc4'); gr.addColorStop(1, '#3d7fa6'); q.fillStyle = gr; q.fillRect(0, 0, w, h);
        for (let i = 0; i < 160; i++) { q.strokeStyle = `rgba(255,255,255,${.12 + Math.random() * .3})`; q.lineWidth = 1 + Math.random() * 1.5; const x = Math.random() * w, y = 6 + Math.random() * (h - 12); q.beginPath(); q.moveTo(x, y); q.lineTo(x + 8 + Math.random() * 18, y + (Math.random() - .5) * 2); q.stroke(); } });
      rt.wrapS = rt.wrapT = THREE.RepeatWrapping;
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: rt, roughness: .12, metalness: .3, transparent: true, opacity: .93, side: THREE.DoubleSide })); m.receiveShadow = true; s.add(m); waters.push(m); }
    if (B.lake) { const [lx, lz, lrx, lrz] = B.lake, g = new THREE.CircleGeometry(1, 96); g.rotateX(-Math.PI / 2); g.scale(lrx * 1.08, 1, lrz * 1.05);
      const m = new THREE.Mesh(g, (waters[0] ? waters[0].material : new THREE.MeshStandardMaterial({ color: '#3f86b0', roughness: .15, metalness: .3, transparent: true, opacity: .93 })));
      if (!waters[0]) { m.material.map = canvasTex(256, 256, (q, w, h) => { q.fillStyle = '#4a92bb'; q.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { q.strokeStyle = `rgba(255,255,255,${.1 + Math.random() * .25})`; q.beginPath(); const x0 = Math.random() * w, y0 = Math.random() * h; q.moveTo(x0, y0); q.lineTo(x0 + 6 + Math.random() * 14, y0); q.stroke(); } }); m.material.map.wrapS = m.material.map.wrapT = THREE.RepeatWrapping; m.material.map.repeat.set(4, 12); waters.push(m); }
      m.position.set(lx, -.75, lz); m.receiveShadow = true; s.add(m);
      const shore = new THREE.Mesh(new THREE.RingGeometry(1, 1.12, 96), new THREE.MeshStandardMaterial({ color: '#cdbb8a', roughness: 1 })); shore.rotation.x = -Math.PI / 2; shore.scale.set(lrx * 1.08, lrz * 1.05, 1); shore.position.set(lx, -.72, lz); s.add(shore); }
    // where the armies stand or walk: no trees or grass there
    const busy = []; B.units.forEach(u => u.at.forEach(a => a && !/hide/.test(a[3] || '') && busy.push([a[0], a[1], a[3] === 'circle' ? (a[4] || 9) + 3 : 8])));
    const free = (x, z, m = 0) => !wet(x, z) && !busy.some(([bx, bz, r]) => Math.hypot(x - bx, z - bz) < r + m) && !(B.city && Math.hypot(x - B.city[0], z - B.city[1]) < 12);
    const M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), V4 = new THREE.Vector3(), S4 = new THREE.Vector3(), E4 = new THREE.Euler();
    // grass: tufts of blades that sway; desert scrub and camel-thorn
    { const n = desert ? 900 : 9000, bl = []; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI, h = .45 + (k % 3) * .15; bl.push([new THREE.PlaneGeometry(.07, h, 1, 2), Math.cos(a) * .05, h / 2, Math.sin(a) * .05, (k - 2) * .12, a, (k - 2) * .1]); }
      const g = desert ? mergeG([[new THREE.IcosahedronGeometry(.4, 0), 0, .2, 0, 0, 0, 0, 1, .55, 1], [new THREE.IcosahedronGeometry(.28, 0), .3, .15, .1, 0, 0, 0, 1, .5, 1]]) : mergeG(bl);
      const im = new THREE.InstancedMesh(g, swayMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, side: THREE.DoubleSide }), desert ? .02 : .16), n); let k = 0; const c = new THREE.Color();
      for (let t = 0; t < n * 3 && k < n; t++) { const x = (Math.random() - .5) * 200, z = (Math.random() - .5) * 150; if (wet(x, z) || (B.terr === 'bank' && x > B.cliff + 1)) continue;
        const sz = .7 + Math.random() * .9; M4.compose(V4.set(x, H(x, z) - .05, z), Q4.setFromEuler(E4.set(0, Math.random() * 6, 0)), S4.set(sz, sz * (desert ? .7 : 1), sz)); im.setMatrixAt(k, M4);
        im.setColorAt(k, c.set(desert ? '#8d8456' : B.terr === 'plain' ? '#9a9a48' : '#5d8f34').offsetHSL((Math.random() - .5) * .06, 0, (Math.random() - .5) * .14)); k++; }
      im.count = k; im.receiveShadow = true; s.add(im);
      if (!desert) { // flowers here and there
        const fl = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.08, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), 700); let j = 0;
        for (let t = 0; t < 3000 && j < 700; t++) { const x = (Math.random() - .5) * 200, z = (Math.random() - .5) * 150; if (wet(x, z)) continue; M4.compose(V4.set(x, H(x, z) + .35, z), Q4.identity(), S4.set(1, 1, 1)); fl.setMatrixAt(j, M4); fl.setColorAt(j, c.set(['#f4e04d', '#ffffff', '#e86a6a', '#c58be0'][j % 4])); j++; }
        fl.count = j; s.add(fl); } }
    // rocks
    { const rk = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.6, 0), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true }), 120); let j = 0; const c = new THREE.Color();
      for (let t = 0; t < 1200 && j < 120; t++) { const x = (Math.random() - .5) * 210, z = (Math.random() - .5) * 160; if (!free(x, z, 2)) continue; const sz = .4 + Math.random() * (B.terr === 'bank' ? 2.2 : 1.2);
        M4.compose(V4.set(x, H(x, z) + sz * .15, z), Q4.setFromEuler(E4.set(Math.random(), Math.random() * 6, Math.random())), S4.set(sz * (1 + Math.random()), sz * .7, sz)); rk.setMatrixAt(j, M4); rk.setColorAt(j, c.set(desert ? '#b79a70' : '#8d8a80').offsetHSL(0, 0, (Math.random() - .5) * .1)); j++; }
      rk.count = j; rk.castShadow = rk.receiveShadow = true; s.add(rk); }
    // trees: broad trees (elm, mulberry-like crowns), poplars on the banks, a wood (the thicket) by the river, saxaul in the desert
    function trees(spots) { if (!spots.length) return; const n = spots.length,
        trunk = new THREE.InstancedMesh(mergeG([[new THREE.CylinderGeometry(.16, .3, 3.2, 7), 0, 1.6, 0], [new THREE.CylinderGeometry(.07, .12, 1.6, 5), .45, 2.9, 0, 0, 0, -.7], [new THREE.CylinderGeometry(.07, .12, 1.5, 5), -.4, 3.0, .2, .3, 0, .6]]), mat('#5a4330', { roughness: 1 }), n),
        broad = shadeY(mergeG([[new THREE.IcosahedronGeometry(1.6, 2), 0, 4.6, 0], [new THREE.IcosahedronGeometry(1.25, 1), 1.2, 4.1, .3], [new THREE.IcosahedronGeometry(1.2, 1), -1.1, 4.2, -.4], [new THREE.IcosahedronGeometry(1.1, 1), .2, 5.6, .5], [new THREE.IcosahedronGeometry(1.0, 1), -.3, 3.8, 1.1], [new THREE.IcosahedronGeometry(1.0, 1), .4, 3.9, -1.1]])),
        pop = shadeY(mergeG([[new THREE.IcosahedronGeometry(.9, 1), 0, 3.2, 0, 0, 0, 0, 1, 1.6, 1], [new THREE.IcosahedronGeometry(.85, 1), 0, 5.0, .1, 0, 0, 0, 1, 1.9, 1], [new THREE.IcosahedronGeometry(.7, 1), 0, 7.0, 0, 0, 0, 0, 1, 1.8, 1], [new THREE.IcosahedronGeometry(.45, 1), 0, 8.6, 0, 0, 0, 0, 1, 1.6, 1]])),
        cm = () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .85, vertexColors: true }),
        cb = new THREE.InstancedMesh(broad, cm(), n), cp = new THREE.InstancedMesh(pop, cm(), n), c = new THREE.Color(); let nb = 0, np = 0;
      spots.forEach(([x, z, sz, isPop], k) => { const y = H(x, z) - .1, ry = Math.random() * 6; M4.compose(V4.set(x, y, z), Q4.setFromEuler(E4.set(0, ry, 0)), S4.set(sz * (isPop ? .7 : 1), sz * (isPop ? 1.5 : 1), sz * (isPop ? .7 : 1))); trunk.setMatrixAt(k, M4);
        M4.compose(V4.set(x, y, z), Q4.setFromEuler(E4.set(0, ry, 0)), S4.set(sz, sz * (isPop ? 1.1 : 1), sz));
        if (isPop) { cp.setMatrixAt(np, M4); cp.setColorAt(np++, c.set('#4f8a36').offsetHSL((Math.random() - .5) * .04, 0, (Math.random() - .5) * .08)); }
        else { cb.setMatrixAt(nb, M4); cb.setColorAt(nb++, c.set(desert ? '#7d8a4a' : '#3f7a2c').offsetHSL((Math.random() - .5) * .05, 0, (Math.random() - .5) * .1)); } });
      cb.count = nb; cp.count = np; [trunk, cb, cp].forEach(m => { m.castShadow = true; m.receiveShadow = true; s.add(m); }); }
    const sp = [];
    if (!desert) { for (let t = 0; t < 2000 && sp.length < 120; t++) { const x = (Math.random() - .5) * 220, z = (Math.random() - .5) * 165; if (Math.abs(z) < 32 && Math.abs(x) < 58) continue; if (!free(x, z, 4) || (B.terr === 'bank' && x > B.cliff - 2)) continue; sp.push([x, z, .9 + Math.random() * .5, Math.random() < .35]); }
      if (B.river) for (let t = 0; t < 600 && sp.length < 175; t++) { const x = (Math.random() - .5) * 200, z = (Math.random() - .5) * 150, d = distLine([x, z], river); if (d > 7 && d < 10.5 && free(x, z, 1) && B.terr !== 'bank') sp.push([x, z, .9 + Math.random() * .35, true]); }
      if (B.thicket) { const [[x0, z0], [x1, z1]] = B.thicket; for (let k = 0; k < 46; k++) { const x = x0 + Math.random() * (x1 - x0), z = z0 + Math.random() * (z1 - z0); if (!wet(x, z)) sp.push([x, z, .7 + Math.random() * .4, false]); } } }
    else for (let t = 0; t < 900 && sp.length < 40; t++) { const x = (Math.random() - .5) * 210, z = (Math.random() - .5) * 160; if (Math.abs(z) < 30 && Math.abs(x) < 60) continue; if (free(x, z, 4)) sp.push([x, z, .45 + Math.random() * .3, false]); }   // saxaul: low, grey-green
    trees(sp);
    if (desert) { const sunG = glow('#fff3c4', 24, .9); sunG.position.set(-90, 40, -150); s.add(sunG); }
    // the city: mud-brick walls with square towers and battlements, a gate, a citadel on its mound and flat-roofed houses round courtyards (Sogdian Maracanda, Afrasiab)
    if (B.city) { const [x, z, nm, who] = B.city, g = new THREE.Group(); g.position.set(x, H(x, z) - .1, z); s.add(g);
      const brick = new THREE.MeshStandardMaterial({ map: grain(256, 256, '#c9a676', ['#b8935f', '#d6b88a', '#a9865a', '#9c7a50'], 2600, 3), roughness: 1 }), brick2 = new THREE.MeshStandardMaterial({ map: grain(256, 256, '#b99468', ['#a8845a', '#cfae80'], 1800, 2), roughness: 1 });
      const add = (geo, m, px, py, pz, ry = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(px, py, pz); o.rotation.y = ry; o.castShadow = o.receiveShadow = true; g.add(o); return o; };
      const R0 = 8, NS = 16;
      for (let k = 0; k < NS; k++) { if (k === 3) continue; const a0 = k / NS * 6.283, a1 = (k + 1) / NS * 6.283, am = (a0 + a1) / 2, L2 = 2 * R0 * Math.sin(Math.PI / NS), ry = -am + Math.PI / 2;
        add(new THREE.BoxGeometry(L2, 3, 1.1), brick, Math.cos(am) * R0, 1.5, Math.sin(am) * R0, ry);
        add(new THREE.BoxGeometry(L2 + .2, .5, 1.5), brick2, Math.cos(am) * R0, .25, Math.sin(am) * R0, ry);   // the batter at the foot of the wall
        for (let b = 0; b < 5; b++) { const f = (b + .5) / 5 - .5; add(new THREE.BoxGeometry(.38, .45, 1.15), brick, Math.cos(am) * R0 + Math.cos(am + Math.PI / 2) * f * L2, 3.2, Math.sin(am) * R0 + Math.sin(am + Math.PI / 2) * f * L2, ry); } }
      for (let k = 0; k < NS; k += 2) { if (k === 4) continue; const a = k / NS * 6.283; add(new THREE.BoxGeometry(1.9, 4.4, 1.9), brick, Math.cos(a) * R0, 2.2, Math.sin(a) * R0, -a);
        for (let b = 0; b < 4; b++) { const q = b * Math.PI / 2; add(new THREE.BoxGeometry(.5, .5, .5), brick, Math.cos(a) * R0 + Math.cos(q - a) * .75, 4.65, Math.sin(a) * R0 + Math.sin(q - a) * .75); } }
      const ga = (3.5 / NS) * 6.283; [-1, 1].forEach(sd => add(new THREE.BoxGeometry(1.8, 5, 1.8), brick, Math.cos(ga + sd * .2) * R0, 2.5, Math.sin(ga + sd * .2) * R0));
      add(new THREE.BoxGeometry(1.6, 2.2, .3), mat('#4a3220'), Math.cos(ga) * R0, 1.1, Math.sin(ga) * R0, -ga + Math.PI / 2);   // the wooden gate
      add(new THREE.CylinderGeometry(2.6, 3.6, 1.8, 14), brick2, -3, .9, -2.5); add(new THREE.BoxGeometry(3, 3.2, 3), brick, -3, 3.4, -2.5); add(new THREE.BoxGeometry(1.2, 1.6, 1.2), brick, -3.9, 5.8, -3.4);
      for (let b = 0; b < 8; b++) { const q = b / 8 * 6.283; add(new THREE.BoxGeometry(.4, .45, .4), brick, -3 + Math.cos(q) * 1.35, 5.2, -2.5 + Math.sin(q) * 1.35); }
      const roofM = mat('#9c7e55', { roughness: 1 }), wood = mat('#6b4c30');
      for (let k = 0, tries = 0; k < 34 && tries < 400; tries++) { const r = Math.random() * 6.4, a = Math.random() * 6.283, hx = Math.cos(a) * r, hz = Math.sin(a) * r; if (Math.hypot(hx + 3, hz + 2.5) < 3.9 || Math.hypot(hx - Math.cos(ga) * 6, hz - Math.sin(ga) * 6) < 1.6) continue; k++;
        const hh = .9 + Math.random() * 1.1, w = .9 + Math.random() * 1, d = w * (.8 + Math.random() * .5), ry = Math.random();
        add(new THREE.BoxGeometry(w, hh, d), Math.random() < .5 ? brick : brick2, hx, hh / 2, hz, ry); add(new THREE.BoxGeometry(w + .12, .1, d + .12), roofM, hx, hh + .05, hz, ry);
        if (Math.random() < .3) add(new THREE.BoxGeometry(.5, .5, .06), wood, hx, hh + .3, hz, ry); }   // an awning on some roofs
      const tr = []; for (let k = 0; k < 7; k++) { const a = Math.random() * 6.283, r = 2 + Math.random() * 4; tr.push([x + Math.cos(a) * r, z + Math.sin(a) * r, .45, Math.random() < .5]); } trees(tr);
      // owner 2026-12-23: a castle on a rock that fits the land: grey crags round the mound, boulders at its foot, a stone path up to the gate
      { const rm = new THREE.MeshStandardMaterial({ color: '#8b8478', roughness: 1, flatShading: true }), y0 = H(x, z) - .1;
        for (let k = 0; k < 46; k++) { const a = k / 46 * 6.283 + Math.random() * .1, r = 9.2 + Math.random() * 5, px = Math.cos(a) * r, pz = Math.sin(a) * r, sz = 1 + Math.random() * 1.8 * (1 - (r - 9) / 7);
          const o = new THREE.Mesh(new THREE.DodecahedronGeometry(sz, 0), rm); o.position.set(px, H(x + px, z + pz) - y0 - sz * .25, pz); o.scale.set(1 + Math.random() * .6, .6 + Math.random() * .7, 1 + Math.random() * .5); o.rotation.set(Math.random(), Math.random() * 6, Math.random()); o.castShadow = o.receiveShadow = true; g.add(o); }
        for (let k = 0; k < 14; k++) { const t = k / 13, px = Math.cos(ga) * (8.6 + t * 8), pz = Math.sin(ga) * (8.6 + t * 8); const o = new THREE.Mesh(new THREE.BoxGeometry(1.6, .15, .9), mat('#a59d8c', { roughness: 1 })); o.position.set(px, H(x + px, z + pz) - y0 + .05, pz); o.rotation.y = -ga; o.receiveShadow = true; g.add(o); } }
      lab(`🏰 ${esc(tx(nm))}`, new THREE.Vector3(x, H(x, z) + 10, z), 'place big'); }
    // the armies: per unit, instanced figures (legs that walk, tunic, cape in the side's colour, head, helmet, shield, spear or bow; horses that gallop), a banner and a TW-style marker
    const FIG_PARTS = ride => ride ? FIG.R : FIG.foot;
    const U = B.units.map(u => {
      const side = u.u, sd = C(side), hero = u.k === 'hero', ride = u.k === 'cav' || (hero && !(sc.b === 'shiroq')) || (u.k === 'arch' && sc.b === 'polytimetus'), g = new THREE.Group(); s.add(g);
      const n = u.n, depth = u.k === 'inf' ? 2.2 : 1.6, cols2 = hero ? 1 : Math.ceil(Math.sqrt(n * depth)), spc = ride ? 1.6 : .9, kind = ukind(u, ride);
      const off = []; for (let k = 0; k < n; k++) { const r = Math.floor(k / cols2), c = k % cols2; off.push([(c - (cols2 - 1) / 2) * spc + (Math.random() - .5) * .25, -(r - Math.ceil(n / cols2) / 2) * spc * 1.15 + (Math.random() - .5) * .25]); }
      const F = FIG_PARTS(ride), bowman = kind === 'arch' || (u.sh && ride);
      const tunic = new THREE.MeshStandardMaterial({ color: col(hero ? (side === 'a' ? '#d4a017' : '#7b1e3a') : sd.c), roughness: .8, metalness: hero ? .35 : 0 });
      const capeM = new THREE.MeshStandardMaterial({ color: col(sd.f || sd.c), roughness: .85 }), skin = mat('#c99170', { roughness: .9 }), leather = mat('#4a3522', { roughness: .9 });
      const metal = new THREE.MeshStandardMaterial({ color: col(sd.m || '#9aa0a6'), metalness: .65, roughness: .35 });
      const parts = [[F.legL, mat(sd.l || '#3a3128'), 'L'], [F.legR, mat(sd.l || '#3a3128'), 'R'], [F.body, tunic], [F.trim, leather], [F.cape, capeM], [F.head, skin], [(ride ? FIG.helmR : FIG.helmG)[sd.h || 'dome'], metal]];
      if (!bowman) parts.push([F.shield, new THREE.MeshStandardMaterial({ color: col(sd.b), roughness: .5, metalness: .2 })], [F.boss, metal]);
      else parts.push([F.quiver, leather]);
      parts.push([bowman ? F.bow : F.spear, mat(bowman ? '#5a3c22' : '#7a6a55')]);
      if (ride) parts.push([FIG.R.horse, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .7 }), 'H'], [FIG.R.legF, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .7 }), 'F'], [FIG.R.legB, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .7 }), 'B'], [FIG.R.hair, mat('#2a1d14', { roughness: 1 })], [FIG.R.cloth, capeM]);
      const meshes = parts.map(([geo, m, sw]) => { const im = new THREE.InstancedMesh(geo, m, n); im.castShadow = true; im.frustumCulled = false; im.userData.sw = sw || ''; g.add(im); return im; });   // men move far from where the mesh began: never cull
      if (ride) { const cc = new THREE.Color(); meshes.filter(m => /[HFB]/.test(m.userData.sw)).forEach(hm => { for (let k = 0; k < n; k++) hm.setColorAt(k, cc.set(hero ? '#f3eee2' : ['#6b4a2f', '#4e3522', '#8a6a48', '#3b2a1e', '#a07a50', '#2e2620'][k % 6])); }); }
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, hero ? 6.5 : 5.5, 6), mat('#4a3b2a')), top = new THREE.Mesh(new THREE.ConeGeometry(.12, .4, 6), metal);
      const ban = new THREE.Mesh(new THREE.PlaneGeometry(hero ? 2.4 : 1.9, hero ? 1.5 : 1.2, 12, 3), new THREE.MeshStandardMaterial({ map: flagOf(B, side, kind), side: THREE.DoubleSide, roughness: .7 }));
      ban.castShadow = true; g.add(pole, top, ban); ban.userData.p0 = ban.geometry.attributes.position.array.slice();
      let ring = null; if (hero) { ring = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.8, 40), new THREE.MeshBasicMaterial({ color: 0xffd54a, transparent: true, opacity: .8, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; g.add(ring); }
      const rank = off.map((o, k) => [k, Math.random() + (o[1] > 0 ? .35 : 0)]).sort((p, q) => q[1] - p[1]).reduce((r, [k], i) => (r[k] = i, r), []);
      const x = { u, g, meshes, tunic, capeM, ban, pole, top, ring, off, n, side, ride, kind, rank, dead: {}, alive: 1, fall: 0, x: 0, z: 0, r: 0, mode: '', hero, key: `${ride ? 'r' : 'f'}:${hero ? 'hero' : bowman ? 'arch' : 'inf'}:${(ride ? sd.hr || sd.h : sd.h) === 'cone' ? 1 : 0}:${u.gear || ''}` };
      x.L = lab(`<span class="ub" style="--f:${sd.f || sd.c};--f2:${sd.f2 || '#fff'}"><svg viewBox="0 0 24 24">${UICON[kind]}</svg></span><b>${esc(tx(u.t))}</b>`, () => new THREE.Vector3(x.x, H(x.x, x.z) + (u.city ? 9.5 : hero ? 9 : 8) + g.position.y, x.z), 'unit ' + side);
      return x;
    });
    // the real soldiers and horses take the place of the drawn figures as soon as they are baked (the drawn ones stay if loading fails)
    U.forEach(x => troopKit(x.key).then(kit => { if (!cards.isConnected) return;
      x.meshes.forEach(m => { x.g.remove(m); m.dispose(); }); x.meshes = [];
      x.K = kit.frames.map(geo => { const im = new THREE.InstancedMesh(geo, [x.tunic, x.capeM, kit.base, kit.horse || kit.base], x.n); im.castShadow = true; im.frustumCulled = false; im.count = 0; x.g.add(im); return im; });
      x.kit = kit; place(x, performance.now() / 1000); }).catch(e => console.warn('troops', e)));
    // the unit cards (bottom) and the minimap (top left), as in a strategy game
    const cards = document.createElement('div'); cards.className = 'bcards';
    cards.innerHTML = ['a', 'b'].map(sd => `<div class="bside ${sd}" style="--f:${C(sd).f || C(sd).c};--f2:${C(sd).f2 || '#fff'}"><div class="bsn"><i></i>${esc(tx(B.sides[sd]))}</div><div class="bcs">${U.map((x, k) => x.side === sd ? `<div class="bc" data-k="${k}" title="${esc(tx(x.u.t))}"><svg viewBox="0 0 24 24">${UICON[x.kind]}</svg><span>${esc(tx(x.u.t))}</span><em>${x.hero ? '★' : '×' + x.n}</em><u><s></s></u></div>` : '').join('')}</div></div>`).join('');
    ov.appendChild(cards);
    { const mx = sd => { const v = B.units.filter(u => u.u === sd && u.at[0]).map(u => u.at[0][0]); return v.length ? v.reduce((p, q) => p + q, 0) / v.length : 0; }; if (mx('a') > mx('b')) cards.classList.add('flip'); }   // owner: each side's panel on the side its army stands
    const CE = [...cards.querySelectorAll('.bc')].map(e => ({ e, k: +e.dataset.k, s: e.querySelector('s'), em: e.querySelector('em') }));
    const mm = document.createElement('canvas'); mm.className = 'bmini'; mm.width = 280; mm.height = 200; ov.appendChild(mm); const mg = mm.getContext('2d');
    const MX = x => (x + 90) / 180 * 280, MZ = z => (z + 64) / 128 * 200;
    function mini() { mg.fillStyle = desert ? '#e7cf9c' : B.terr === 'plain' ? '#cbc78a' : '#a9c17d'; mg.fillRect(0, 0, 280, 200);
      if (river) { mg.strokeStyle = '#4f93bd'; mg.lineWidth = B.stream ? 3 : 9; mg.lineCap = 'round'; mg.beginPath(); river.forEach((p, k) => k ? mg.lineTo(MX(p[0]), MZ(p[1])) : mg.moveTo(MX(p[0]), MZ(p[1]))); mg.stroke(); }
      if (B.terr === 'bank') { mg.fillStyle = 'rgba(120,100,70,.5)'; mg.fillRect(MX(B.cliff) - 2, 0, 4, 200); }
      if (B.thicket) { const [[x0, z0], [x1, z1]] = B.thicket; mg.fillStyle = '#4c7a34'; mg.fillRect(MX(x0), MZ(z0), MX(x1) - MX(x0), MZ(z1) - MZ(z0)); }
      if (B.lake) { mg.fillStyle = '#4f93bd'; mg.beginPath(); mg.ellipse(MX(B.lake[0]), MZ(B.lake[1]), B.lake[2] / 180 * 280, B.lake[3] / 128 * 200, 0, 0, 6.283); mg.fill(); }
      if (B.hill) { mg.fillStyle = 'rgba(120,100,60,.25)'; mg.beginPath(); mg.ellipse(MX(B.hill[0]), MZ(B.hill[1]), B.hill[2] / 180 * 280, B.hill[3] / 128 * 200, 0, 0, 6.283); mg.fill(); }
      if (B.city) { mg.fillStyle = '#b9925f'; mg.beginPath(); mg.arc(MX(B.city[0]), MZ(B.city[1]), 9, 0, 6.283); mg.fill(); }
      U.forEach(x => { if (!x.g.visible) return; const f = x.u.at[step] && /swap/.test(x.u.at[step][3] || '') ? C('a') : C(x.side); mg.save(); mg.translate(MX(x.x), MZ(x.z)); mg.rotate(-x.r * Math.PI / 180);
        mg.fillStyle = f.f || f.c; mg.strokeStyle = f.f2 || '#fff'; mg.lineWidth = 2; if (x.hero) { mg.beginPath(); mg.arc(0, 0, 5, 0, 6.283); mg.fill(); mg.stroke(); } else { const w = Math.max(10, Math.sqrt(x.n) * 2.2) * (x.alive * .5 + .5); mg.fillRect(-w / 2, -4, w, 8); mg.strokeRect(-w / 2, -4, w, 8); } mg.restore(); });
      const cp = ctl.target; mg.strokeStyle = 'rgba(255,255,255,.9)'; mg.lineWidth = 1.5; mg.strokeRect(MX(cp.x) - 34, MZ(cp.z) - 22, 68, 44);
      mg.strokeStyle = 'rgba(60,45,25,.6)'; mg.lineWidth = 3; mg.strokeRect(1.5, 1.5, 277, 197); }
    let hudT = 0;
    function hud(now) { if (now - hudT < 200) return; hudT = now; mini();
      CE.forEach(c => { const x = U[c.k], on = x.g.visible, sw = on && x.u.at[step] && /swap/.test(x.u.at[step][3] || ''); c.e.classList.toggle('off', !on); if (sw !== !!c.sw) { c.sw = sw; c.e.style.cssText = sw ? `--f:${C('a').f};--f2:${C('a').f2}` : ''; } c.e.classList.toggle('rout', on && x.mode === 'rout'); c.s.style.width = (on ? Math.round(x.alive * 100) : 0) + '%';
        // owner 2026-12-25: the cards count the living, and a unit all but wiped out greys out with its banner
        if (!x.hero && c.em) { const left = on ? Math.max(0, Math.round(x.n * x.alive)) : x.n; if (c.left !== left) { c.left = left; c.em.textContent = '×' + left; } }
        const gone = on && !x.hero && x.alive < .12; c.e.classList.toggle('gone', gone); x.L.e.classList.toggle('gone', gone); }); }
    const DEADC = new THREE.Color(.5, .47, .44), LIVEC = new THREE.Color(1, 1, 1);
    const Mx = new THREE.Matrix4(), M2 = new THREE.Matrix4(), PV = new THREE.Matrix4(), RX = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), Vv = new THREE.Vector3(), S1 = new THREE.Vector3(1, 1, 1);
    const manPos = (x, k, t) => { const [ox, oz] = x.off[k];
      if (x.mode === 'circle') { const R = x.cr + (k % 3) * 1.4, a = t * .22 + k / x.n * 6.2832; return [x.x + Math.cos(a) * R, x.z + Math.sin(a) * R * .62, Math.atan2(-Math.sin(a) * .62, Math.cos(a))]; }
      if (x.mode === 'wall') { const a = k / x.n * 6.283 + .1; return [x.x + Math.cos(a) * 8, x.z + Math.sin(a) * 8, Math.PI / 2 - a]; }
      const ry = x.r * Math.PI / 180, cs = Math.cos(ry), sn = Math.sin(ry);
      if (x.mode === 'rout') return [x.x + ox * (1 + x.fall * 1.4) + Math.sin(k * 7.1) * x.fall * 3, x.z + oz * (1 + x.fall * 1.4) + Math.cos(k * 3.7) * x.fall * 3, ry + Math.sin(k) * x.fall];
      // fight: the men stay in their ranks, the front ranks lunge forward and step back (never into the enemy's ranks)
      const push = x.mode === 'fight' ? Math.max(0, Math.sin(t * 2.6 + k * 1.93)) * (oz > 0 ? .55 : .2) : 0;
      return [x.x + ox * cs + (oz + push) * sn, x.z - ox * sn + (oz + push) * cs, ry]; };
    function place(x, t) { // draw every man of unit x; legs swing while the unit moves
      if (x.K) { const kit = x.kit, nw = kit.nw, cnt = x.K.map(() => 0), alive = x.mode === 'fall' ? (x.alive > .5 ? 1 : 0) : x.hero ? 1 : Math.max(1, Math.round(x.n * x.alive)), sc2 = x.hero ? 1.3 : 1;
        // owner 2026-12-23: the dead do not walk on with the army or come back in the next step: a man who dies falls where he
        // stands (a stagger, then down: backwards on foot, the horse on its side) and stays there, darker; the living keep their ranks
        for (let k = 0; k < x.n; k++) { const dead = x.rank[k] >= alive; let px, pz, rot, y, dk = x.dead[k];
          if (dead) { if (!dk) { const [a1, b1, c1] = manPos(x, k, t); let y1 = x.mode === 'wall' ? H(x.x, x.z) + 3.4 : H(a1, b1); if (y1 < -.6) y1 = -.6;
              dk = x.dead[k] = { x: a1, z: b1, y: y1 + x.g.position.y, r: c1 + (Math.random() - .5) * .8, t0: x.instant ? t - 9 : t + Math.random() * .25, s: Math.random() < .5 ? 1 : -1 }; }
            const f = clamp((t - dk.t0) / .9, 0, 1), ang = f < .25 ? f / .25 * .18 : .18 + Math.pow((f - .25) / .75, 2) * 1.37;
            if (x.ride) E.set(0, dk.r, dk.s * ang * 1.02, 'YXZ'); else E.set(-ang, dk.r, 0, 'YXZ');
            Q.setFromEuler(E); Mx.compose(Vv.set(dk.x, dk.y - (x.ride ? f * .3 : f * .05), dk.z), Q, S1.set(sc2, sc2, sc2)); E.order = 'XYZ';
            const fi = f < 1 ? Math.min(nw - 1, Math.floor(f * 3)) : nw; x.K[fi].setColorAt(cnt[fi], f >= 1 ? DEADC : LIVEC); x.K[fi].setMatrixAt(cnt[fi]++, Mx); continue; }
          if (dk) delete x.dead[k];
          [px, pz, rot] = manPos(x, k, t); const mv = (x.moving || x.mode === 'fight');
          if (x.mode === 'circle') rot = Math.atan2(Math.cos(t * .22 + k / x.n * 6.2832 + Math.PI / 2), Math.sin(t * .22 + k / x.n * 6.2832 + Math.PI / 2) * .62);
          y = x.mode === 'wall' ? H(x.x, x.z) + 3.4 : H(px, pz); if (y < -.6 && !x.ride) y = -.6;
          Q.setFromEuler(E.set(0, rot, 0)); Mx.compose(Vv.set(px, y, pz), Q, S1.set(sc2, sc2, sc2));
          const rate = x.mode === 'fight' && !x.moving ? .45 : 1, f = mv ? Math.floor((((t * kit.rate * rate * (x.ride ? 1 : 1.15) + k * .618) % 1) + 1) % 1 * nw) : nw; x.K[f].setColorAt(cnt[f], LIVEC); x.K[f].setMatrixAt(cnt[f]++, Mx); }
        x.instant = false;
        x.K.forEach((m, i) => { m.count = cnt[i]; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
      } else {
      const alive = x.mode === 'fall' ? (x.alive > .5 ? 1 : 0) : Math.max(1, Math.round(x.n * x.alive)), sc2 = x.hero ? 1.3 : 1, hip = x.ride ? FIG.R.hip : FIG.foot.hip;
      for (let k = 0; k < x.n; k++) {
        let [px, pz, rot] = manPos(x, k, t); const dead = k >= alive;
        if (x.mode === 'circle') rot = Math.atan2(Math.cos(t * .22 + k / x.n * 6.2832 + Math.PI / 2), Math.sin(t * .22 + k / x.n * 6.2832 + Math.PI / 2) * .62);
        let y = x.mode === 'wall' ? H(x.x, x.z) + 3.4 : H(px, pz); if (y < -.6 && !x.ride) y = -.6;
        const ph = t * (x.ride ? 10 : 7) + k * 1.7, mv = x.moving && !dead;
        if (dead) { Q.setFromEuler(E.set(0, rot, 1.5)); Mx.compose(Vv.set(px, y + .15, pz), Q, S1.set(sc2, sc2, sc2)); }
        else { const bob = mv ? Math.abs(Math.sin(ph)) * (x.ride ? .14 : .06) : 0; Q.setFromEuler(E.set(x.ride && mv ? Math.sin(ph) * .05 : 0, rot, 0)); Mx.compose(Vv.set(px, y + bob, pz), Q, S1.set(sc2, sc2, sc2)); }
        for (const m of x.meshes) { const sw = m.userData.sw;
          if (!sw || sw === 'H') { m.setMatrixAt(k, Mx); continue; }
          let a = 0, pv;
          if (sw === 'L' || sw === 'R') { pv = [sw === 'L' ? (x.ride ? -.3 : -.1) : (x.ride ? .3 : .1), hip, x.ride ? .1 : 0]; if (!x.ride && mv) a = Math.sin(ph) * .55 * (sw === 'L' ? 1 : -1); }
          else { pv = sw === 'F' ? FIG.R.pvF : FIG.R.pvB; if (mv) a = Math.sin(ph + (sw === 'F' ? 0 : 2.4)) * .65; }
          PV.makeTranslation(pv[0], pv[1], pv[2]); RX.makeRotationX(a); M2.multiplyMatrices(Mx, PV).multiply(RX); m.setMatrixAt(k, M2); }
      }
      x.meshes.forEach(m => { m.instanceMatrix.needsUpdate = true; }); }
      const by = x.mode === 'wall' ? H(x.x, x.z) + 4.5 : H(x.x, x.z), ph2 = x.hero ? 6.5 : 5.5; x.pole.position.set(x.x - .6, by + ph2 / 2, x.z); x.top.position.set(x.x - .6, by + ph2 + .2, x.z);
      x.ban.position.set(x.x - .6 + (x.hero ? 1.2 : .95), by + ph2 - (x.hero ? .75 : .6), x.z); if (x.ring) x.ring.position.set(x.x, H(x.x, x.z) + .08, x.z);
    }
    // arrows drawn on the ground for the moves
    let AR = [];
    function groundArrow(side, x1, z1, x2, z2, delay) {
      const pts = []; for (let k = 0; k <= 30; k++) { const t = k / 30, x = x1 + (x2 - x1) * t, z = z1 + (z2 - z1) * t + Math.sin(t * Math.PI) * (x2 - x1) * .08; pts.push(new THREE.Vector3(x, Math.max(H(x, z), -.6) + .4, z)); }
      const cur = new THREE.CatmullRomCurve3(pts), c = C(side).f || C(side).c, m = new THREE.Mesh(ribbon(cur, .9, 60), new THREE.MeshBasicMaterial({ color: col(c), transparent: true, opacity: .8, side: THREE.DoubleSide, depthWrite: false }));
      const head = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.2, 3), new THREE.MeshBasicMaterial({ color: col(c) }));
      const end = pts[pts.length - 1], dir = end.clone().sub(pts[pts.length - 3]).normalize(); head.position.copy(end); head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      s.add(m); s.add(head); head.visible = false; const n = m.geometry.index.count; m.geometry.setDrawRange(0, 0);
      tween(1400, k => { m.geometry.setDrawRange(0, Math.floor(n * k / 6) * 6); head.visible = k > .95; }, delay);
      return [m, head];
    }
    // who shoots at whom: only bowmen, only within bow range, at the nearest enemy in the field (never into the city)
    let VO = [], shootTo = 0;
    function aims(i) { VO = []; U.forEach(x => { const a = x.u.at[i]; if (!a || !x.u.sh && x.u.k !== 'arch') return; const side0 = /swap/.test(a[3] || '') ? 'a' : x.side; if (/rout|thin|fall|hold|hide/.test(a[3] || '')) return;
      let best = null, bd = 1e9; U.forEach(y => { const b = y.u.at[i]; if (!b || y.u.city || (/swap/.test(b[3] || '') ? 'a' : y.u.u) === side0) return; const d = Math.hypot(b[0] - a[0], b[1] - a[1]) - (a[3] === 'circle' ? (a[4] || 9) : 0); if (d < bd) { bd = d; best = y; } });
      if (best && bd <= BOW) VO.push([x, best]); }); }
    let step = -1;
    // at[step] = [x, z, facing°, mode, radius, alive, path, from]: alive is the share of the unit still alive (losses only grow:
    // the share at a step is the least of this and every earlier step); path = [[x, z, when (0-1 of the step), mode], ...] the
    // points the unit passes on the way (a planned march, a fight and then a flight in one step); from = [x, z] where it comes in
    const spec = (u, a) => a[5] != null ? a[5] : a[3] === 'thin' ? (u.k === 'hero' ? 1 : .16) : a[3] === 'fall' ? 0 : a[3] === 'rout' ? .55 : 1;
    const aliveAt = (u, i) => { let m = 1; for (let j = 0; j <= i; j++) if (u.at[j]) m = Math.min(m, spec(u, u.at[j])); return m; };
    function go(i, dur = 1600) {
      const prev = step; step = i; const D = dur ? STEP : 0;
      shootTo = dur ? performance.now() + STEP + 400 : 0;   // the bowmen shoot only while the step plays (owner, 2026-12-23)
      U.forEach(x => {
        const a = x.u.at[i], vis = !!a; x.L.on = vis && !x.u.city;
        if (!vis) { x.g.visible = false; return; }
        const [tx2, tz2, tr, mraw = '', cr = 9, , path = [], from] = a, came = !x.g.visible, FL = mraw.split(' '), SW = FL.includes('swap'), mode = FL.find(f => f && !['swap', 'hide', 'hold'].includes(f)) || '';
        const was = came ? (from ? [from[0], from[1], tr] : [tx2 + (x.side === 'a' ? 12 : -12), tz2, tr]) : [x.x, x.z, x.r];
        if (!dur || Math.abs(i - prev) > 1) x.instant = true;
        x.g.visible = true; x.cr = cr; const a0 = x.alive, a1 = aliveAt(x.u, i);
        const m0 = path.length && path[0][3] ? path[0][3] : mode; x.mode = D ? m0 : (mode);
        const f0 = x.fall, f1 = mode === 'rout' ? 1 : 0, sideNow = SW ? 'a' : x.u.u, c0 = x.tunic.color.clone(), c1 = col(x.hero ? (sideNow === 'a' ? '#d4a017' : '#7b1e3a') : C(sideNow).c), k0 = x.capeM.color.clone(), k1 = col(C(sideNow).f || C(sideNow).c);
        const flagNow = flagOf(B, sideNow, x.kind);
        // the way: from where the unit is, through the path's points, to where the step puts it
        const pts = [[was[0], was[1], 0], ...path.map(p => [p[0], p[1], p[2] != null ? p[2] : .5, p[3]]), [tx2, tz2, 1, mode]];
        const posAt = raw => { let j = 1; while (j < pts.length - 1 && raw > pts[j][2]) j++; const p = pts[j - 1], q = pts[j], k = q[2] > p[2] ? clamp((raw - p[2]) / (q[2] - p[2]), 0, 1) : 1, e = ease(k);
          return [p[0] + (q[0] - p[0]) * e, p[1] + (q[1] - p[1]) * e, p[3] !== undefined && k < 1 ? p[3] : q[3]]; };
        const leap = mode === 'leap', fall = mode === 'fall', T = came ? D * .8 : D;
        const lerpA = (p, q, k) => p + ((((q - p) % 360) + 540) % 360 - 180) * k;
        let lx = was[0], lz = was[1];
        tween(T, (k, raw) => { const [px, pz, md] = posAt(raw); x.x = px; x.z = pz; if (md !== undefined && raw < 1) x.mode = md;
          const d = Math.hypot(px - lx, pz - lz); x.moving = d > .004 || x.mode === 'circle';
          x.r = d > .02 ? lerpA(x.r, Math.atan2(px - lx, pz - lz) * 180 / Math.PI, .14) : lerpA(x.r, tr, raw > .8 ? .1 : .04); lx = px; lz = pz;
          x.alive = a0 + (a1 - a0) * clamp(raw * 1.15, 0, 1); x.fall = f0 + (f1 - f0) * raw; x.tunic.color.lerpColors(c0, c1, raw); x.capeM.color.lerpColors(k0, k1, raw); if (raw > .5 && x.ban.material.map !== flagNow) { x.ban.material.map = flagNow; x.ban.material.needsUpdate = true; }
          if (leap) { // owner: the leap goes into the water, not into the ground: off the high bank in an arc, down into the river, the
            // swim across with the horse up to its back in the water, and out on the far bank (the path's points give the timing)
            const g0 = H(px, pz), yA = H(pts[1][0], pts[1][1]), yW = -1.6, t1 = pts[1][2], t2 = pts[2] ? pts[2][2] : .45, t3 = pts[3] ? pts[3][2] : .8;
            const q = clamp((raw - t1) / (t2 - t1), 0, 1), yAbs = raw < t1 ? g0 : raw < t2 ? yA + (yW - yA) * q * q + Math.sin(q * Math.PI) * 2.6 : raw < t3 ? yW + Math.sin(raw * 40) * .05 : g0;
            x.g.position.y = yAbs - g0; if (raw > t2 - .02 && raw < t2 + .05 && !x.spl) { x.spl = 1; splash(px, pz); } if (raw < t1) x.spl = 0; }
          if (fall) x.g.position.y = -raw * .2; }, 0, () => { x.mode = mode; x.moving = mode === 'circle'; x.x = tx2; x.z = tz2; x.r = tr; x.alive = a1; if (leap) x.g.position.y = 0; });
        if (!D) { x.x = tx2; x.z = tz2; x.r = tr; x.alive = a1; x.fall = f1; x.mode = mode; }
        x.L.e.classList.toggle('swap', SW); x.L.e.querySelector('.ub').style.cssText = SW ? `--f:${C('a').f || C('a').c};--f2:${C('a').f2 || '#fff'}` : `--f:${C(x.side).f || C(x.side).c};--f2:${C(x.side).f2 || '#fff'}`;
        // a unit that changes sides: its card moves to the other side's panel
        const card = cards.querySelector(`.bc[data-k="${U.indexOf(x)}"]`), home = cards.querySelector(`.bside.${SW ? 'a' : x.side} .bcs`); if (card && card.parentNode !== home) home.appendChild(card);
      });
      AR.forEach(m => s.remove(m)); AR = []; (B.arrows[i] || []).forEach(([sd, x1, z1, x2, z2], k) => AR.push(...groundArrow(sd, x1, z1, x2, z2, 300 + k * 300)));
      aims(i);
      const P2 = []; U.forEach(x => { const a = x.u.at[i]; if (a) { P2.push([a[0], a[1]]); if (a[3] === 'circle') { P2.push([a[0] - a[4], a[1]], [a[0] + a[4], a[1]]); } } }); if (B.city && i < 2) P2.push([B.city[0], B.city[1]]);
      (B.arrows[i] || []).forEach(a => { P2.push([a[1], a[2]], [a[3], a[4]]); });
      let xs = P2.map(p => p[0]), zs = P2.map(p => p[1]); const fc = B.cam && B.cam[i]; if (fc) { xs = [fc[0] - fc[2], fc[0] + fc[2]]; zs = [fc[1] - fc[2] * .6, fc[1] + fc[2] * .6]; }   // the step's main event in the middle
      const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2;
      const r = (Math.max(20, (Math.max(...xs) - Math.min(...xs)) * .6, (Math.max(...zs) - Math.min(...zs)) * .85) + 7) * 1.4 * Math.max(1, Math.min(2.2, 1.45 / cam.aspect));   // a tall phone screen: step back; owner 2026-12-24: the default view was too close
      camAt(new THREE.Vector3(cx - r * .3, r * .62, cz + r * 1.22), new THREE.Vector3(cx, 0, cz + 2), prev < 0 ? 0 : 3200);
    }
    // a splash: white drops that fly up and fall back where something hits the water
    function splash(px, pz) { const n = 60, g = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.13, 0), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .9 }), n), v = [];
      for (let k = 0; k < n; k++) { const a = Math.random() * 6.283, sp = 1 + Math.random() * 3; v.push([Math.cos(a) * sp, 4 + Math.random() * 5, Math.sin(a) * sp]); } s.add(g);
      const ring = new THREE.Mesh(new THREE.RingGeometry(.5, .9, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.set(px, -.7, pz); s.add(ring);
      const M = new THREE.Matrix4(); tween(1400, (k, raw) => { const tt = raw * 1.4; for (let j = 0; j < n; j++) { const [vx, vy, vz] = v[j]; M.makeTranslation(px + vx * tt, Math.max(-.75, -.75 + vy * tt - 4.9 * tt * tt), pz + vz * tt); g.setMatrixAt(j, M); }
        g.instanceMatrix.needsUpdate = true; g.material.opacity = .9 * (1 - raw); ring.scale.setScalar(1 + raw * 6); ring.material.opacity = .8 * (1 - raw); }, 0, () => { s.remove(g); s.remove(ring); }); }
    // volleys: arrows flying in arcs from the bowmen to the enemy they aim at (only while the step plays)
    const vg = mergeG([[new THREE.CylinderGeometry(.025, .025, 1, 4), 0, 0, 0, 0, 0, Math.PI / 2], [new THREE.ConeGeometry(.05, .14, 4), .55, 0, 0, 0, 0, -Math.PI / 2]]);
    const vm = new THREE.InstancedMesh(vg, new THREE.MeshBasicMaterial({ color: 0x1c1712 }), 300); vm.count = 0; vm.name = 'volley'; vm.frustumCulled = false; s.add(vm);
    function tick(t) {
      const now = performance.now(); SWAY.value = t;
      U.forEach(x => { if (x.g.visible) place(x, t); const pa2 = x.ban.geometry.attributes.position, p0 = x.ban.userData.p0, hw = x.hero ? 1.2 : .95; for (let j = 0; j < pa2.count; j++) { const xx = p0[j * 3] + hw; pa2.array[j * 3 + 2] = Math.sin(xx * 3 - t * 4.5) * .1 * xx + Math.sin(xx * 7 - t * 7) * .02 * xx; } pa2.needsUpdate = true;
        if (x.ring) x.ring.scale.setScalar(1 + Math.sin(t * 3) * .1); });
      waters.forEach(w => { w.material.map.offset.x = -t * .12; });
      let c = 0; const on = now < shootTo, fade = clamp((shootTo - now) / 600, 0, 1);
      if (on) for (const [x, f] of VO) { if (!x.g.visible || !f.g.visible) continue;
        // owner 2026-12-25: no shooting from far off: only once the riders are near (a circle's edge counts, not its centre)
        if (Math.hypot(x.x - f.x, x.z - f.z) + (x.mode === 'circle' ? x.cr : 0) > NEAR) continue; for (let k = 0; k < 22 && c < 300; k++) { const ph = (t * .75 + k / 22) % 1; if (fade < 1 && ph < 1 - fade) continue; const j = (k * 7) % x.n, [sx, sz2] = manPos(x, j, t - ph / .75);
        const ex = f.x + Math.sin(k * 5.3) * 2.5, ez = f.z + Math.cos(k * 3.1) * 2.5, d = Math.hypot(ex - sx, ez - sz2), px = sx + (ex - sx) * ph, pz = sz2 + (ez - sz2) * ph, py = Math.max(H(px, pz), -.6) + 1.8 + Math.sin(ph * Math.PI) * d * .28;
        Mx.compose(Vv.set(px, py, pz), Q.setFromEuler(E.set(0, -Math.atan2(ez - sz2, ex - sx), Math.cos(ph * Math.PI) * .9)), S1.set(2.4, 2.4, 2.4)); vm.setMatrixAt(c++, Mx); } }   // owner 2026-12-24: "the riders are not shooting": the counter never moved, so no arrow was drawn
      vm.count = c; vm.instanceMatrix.needsUpdate = true;
      hud(now);
    }
    // owner 2026-12-27: the view stays over the field (not so far out that its end shows), looks down on it, and never goes under the hills
    return { s, go, tick, n: sc.st.length, flat: i => batSVG(sc, i), min: 10, far: 1000, max: 175, box: [-65, 65, -48, 48], pol: [.12, 1.22], ground: (x, z) => (Math.abs(x) < 120 && Math.abs(z) < 90 ? H(x, z) : OUTH(x, z)) };
  }
  // the 2D battle: a staff map seen from above, units as blocks with the usual symbols, arrows for the moves
  function batSVG(sc, i) {
    const B = BATS[sc.b]; if (!B) return { html: '' };
    const X = x => x * 8, Z = z => z * 8, bg = B.terr === 'desert' ? '#ead2a2' : B.terr === 'plain' ? '#d9d6a0' : '#c7d3a4';
    let g = `<rect x="-560" y="-400" width="1120" height="800" fill="${bg}"/>`;
    const rv = B.river || B.stream; if (rv) g += `<path class="wt" style="stroke-width:${B.stream ? 14 : 56}" d="M${rv.map(p => X(p[0]) + ' ' + Z(p[1])).join('L')}"/>`;
    if (B.terr === 'bank') g += `<line x1="${X(B.cliff)}" x2="${X(B.cliff)}" y1="-400" y2="400" class="cl"/>`;
    if (B.city) g += `<g transform="translate(${X(B.city[0])} ${Z(B.city[1])})"><circle r="58" class="ct"/><text y="80" class="pt">🏰 ${esc(tx(B.city[2]))}</text>${B.city[3] ? `<text y="104" class="pt sm">${esc(tx(B.city[3]))}</text>` : ''}</g>`;
    if (B.thicket) { const [[x0, z0], [x1, z1]] = B.thicket; g += `<rect x="${X(x0)}" y="${Z(z0)}" width="${X(x1 - x0)}" height="${Z(z1 - z0)}" rx="20" class="th"/>`; }
    const ar = (B.arrows[i] || []).map(([sd, x1, z1, x2, z2], k) => `<path class="ma ${sd}" style="animation-delay:${.3 + k * .2}s" pathLength="1" marker-end="url(#ah${sd})" d="M${X(x1)} ${Z(z1)}Q${(X(x1) + X(x2)) / 2} ${(Z(z1) + Z(z2)) / 2 + (X(x2) - X(x1)) * .08} ${X(x2)} ${Z(z2)}"/>`).join('');
    const un = B.units.map(u => { const a = u.at[i]; if (!a) return ''; const [x, z, r, m = ''] = a, sd = /swap/.test(m) ? 'a' : u.u, hero = u.k === 'hero', w = hero ? 30 : 70, h = hero ? 30 : 40;
      const sym = hero ? `<text class="hs" y="9">★</text>` : u.k === 'inf' ? `<path d="M-${w / 2} -${h / 2}L${w / 2} ${h / 2}M${w / 2} -${h / 2}L-${w / 2} ${h / 2}"/>` : u.k === 'arch' ? `<path d="M${w / 2} -${h / 2}L-${w / 2} ${h / 2}"/><path d="M-12 0a12 12 0 0 1 24 0"/>` : `<path d="M${w / 2} -${h / 2}L-${w / 2} ${h / 2}"/>`;
      const cls = `un ${sd}${m === 'rout' ? ' rout' : ''}${m === 'thin' || m === 'fall' ? ' thin' : ''}`;
      return `<g class="${cls}" style="transform:translate(${X(x)}px,${Z(z)}px)"><g style="transform:rotate(${90 - r}deg)">${m === 'circle' ? `<circle r="70" class="orb"/>` : ''}<rect x="-${w / 2}" y="-${h / 2}" width="${w}" height="${h}" rx="4"/>${sym}</g><text class="ul" y="${hero ? -h / 2 - 10 : h / 2 + 22}">${esc(tx(u.t))}</text></g>`; }).join('');
    const defs = `<defs>${['a', 'b'].map(sd => `<marker id="ah${sd}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${bmap(B, sd)}"/></marker>`).join('')}</defs>`;
    const P2 = []; B.units.forEach(u => u.at.forEach(a => { if (a) P2.push([a[0], a[1]]); })); if (B.city) P2.push([B.city[0], B.city[1]]);
    const xs = P2.map(p => p[0]), zs = P2.map(p => p[1]), x0 = X(Math.min(...xs)) - 110, x1 = X(Math.max(...xs)) + 110, z0 = Z(Math.min(...zs)) - 90, z1 = Z(Math.max(...zs)) + 110;
    return { html: `<svg class="bat" style="--ca:${bmap(B, 'a')};--cb:${bmap(B, 'b')}" viewBox="${x0} ${z0} ${x1 - x0} ${z1 - z0}" preserveAspectRatio="xMidYMid meet">${defs}${g}${ar}${un}</svg>`, keep: 'bat:' + sc.b };
  }
  // ---------------------------------------------------------------------------------------------------- the stage API
/*HSTYLES*/
  const MAKE = { map: mapScene, tl: tlScene, sch: schScene, bars: barScene, parl: parlScene, bat: batScene };
  let cur = -1;
  function draw2D(i) {
    if (!flat || !SC || !SC.flat || box.dataset.v !== '2') return; const out = SC.flat(i);   // 2D only where WebGL is missing
    // keep the battle map and let its units slide; anything else is redrawn and animates in
    const old = flat.firstElementChild;
    if (out.keep && old && old.dataset.keep === out.keep) { const tmp = document.createElement('div'); tmp.innerHTML = out.html; const nw = tmp.firstElementChild;
      const ou = old.querySelectorAll('g.un'), nu = nw.querySelectorAll('g.un');
      if (ou.length === nu.length) { ou.forEach((g, k) => { g.setAttribute('class', nu[k].getAttribute('class')); g.setAttribute('style', nu[k].getAttribute('style')); g.innerHTML = nu[k].innerHTML; });
        old.querySelectorAll('path.ma').forEach(p => p.remove()); nw.querySelectorAll('path.ma').forEach(p => old.insertBefore(p, old.querySelector('g.un'))); return; } }
    if (out.vb && old && old.tagName === 'svg' && old.classList.contains('map') && old.dataset.view === (SC.view || '')) {
      // the map glides to the new view
      const a = old.getAttribute('viewBox').split(' ').map(Number), b = out.vb, t0 = performance.now();
      const tmp = document.createElement('div'); tmp.innerHTML = out.html; const nw = tmp.firstElementChild; nw.setAttribute('viewBox', a.join(' ')); nw.dataset.view = SC.view || ''; flat.replaceChildren(nw);
      const st = () => { const k = ease(clamp((performance.now() - t0) / 1200, 0, 1)); nw.setAttribute('viewBox', a.map((x, j) => (x + (b[j] - x) * k).toFixed(1)).join(' ')); if (k < 1 && nw.isConnected) requestAnimationFrame(st); }; requestAnimationFrame(st); return; }
    flat.innerHTML = out.html; const e = flat.firstElementChild; if (e) { if (out.keep) e.dataset.keep = out.keep; if (out.vb) e.dataset.view = SC.view || ''; }
    flat.querySelectorAll('[data-go]').forEach(el => el.addEventListener('click', () => api.go(+el.dataset.go)));
    const on = flat.querySelector('.tlx.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }
  function mount(el, sc) {
    box = el; box.__sc = sc; stop(); tw = []; LB = []; cur = -1; HT = 0; SETTLE = performance.now() + 4000;
    if (scene) scene.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) [].concat(m.material).forEach(x => { if (x.map) x.map.dispose(); x.dispose(); }); });
    box.querySelectorAll('.h3d,.hls,.h2d').forEach(e => e.remove());
    box.appendChild(CV); ov = document.createElement('div'); ov.className = 'hls'; box.appendChild(ov); flat = document.createElement('div'); flat.className = 'h2d'; box.appendChild(flat);
    cam = new THREE.PerspectiveCamera(40, 1.6, .1, 1000); if (ctl) ctl.dispose(); ctl = new OrbitControls(cam, CV); ctl.enableDamping = true; ctl.dampingFactor = .08; ctl.maxPolarAngle = Math.PI * .49;
    ctl.addEventListener('end', () => setTimeout(() => { if (!WANT) return; const r = cam.position.distanceTo(ctl.target) / WANT; if (Math.abs(r - 1) > .04) { ZOOM = clamp(ZOOM * r, .25, 1.45); WANT = cam.position.distanceTo(ctl.target); } }, 300));
    const mk = (STY[sc.k] && STY[sc.k][sc.style]) || MAKE[sc.k] || schScene; SC = mk(sc); SC.view = sc.view; scene = SC.s; cam.far = SC.far || 600; ctl.minDistance = SC.min || 4; ctl.maxDistance = MX0 = SC.max || (SC.far || 600) * .6; ANCH = null; CAMMOVE = 0;
    ctl.addEventListener('change', () => { if (!ANCH || CAMMOVE || SC.lim) return; const t = ctl.target, dv = t.clone().sub(ANCH); if (dv.length() <= ANR) return; dv.setLength(ANR); const nt = ANCH.clone().add(dv), sh = nt.clone().sub(t); t.copy(nt); cam.position.add(sh); });
    // a scene may keep the view on its field: the target stays in box [x0, x1, z0, z1] (owner 2026-12-23: no zooming out of the battle)
    if (SC.box) { const [x0, x1, z0, z1] = SC.box; ctl.addEventListener('change', () => { const t = ctl.target, cx = clamp(t.x, x0, x1), cz = clamp(t.z, z0, z1); if (cx !== t.x || cz !== t.z) { const dx = cx - t.x, dz = cz - t.z; t.x = cx; t.z = cz; cam.position.x += dx; cam.position.z += dz; } }); }
    // a scene with land under it: the camera stays above the ground (owner 2026-12-27: no seeing under the hills)
    if (SC.ground) ctl.addEventListener('change', () => { const c = cam.position, g = SC.ground(c.x, c.z) + 3; if (c.y < g) c.y = g; });
    // a scene inside a room: the camera stays in it (owner 2026-12-27: the gallery's view went through its ceiling)
    if (SC.room) { const [x0, x1, y0, y1, z0, z1] = SC.room; ctl.addEventListener('change', () => { for (const c of [cam.position, ctl.target]) { c.x = clamp(c.x, x0, x1); c.y = clamp(c.y, y0, y1); c.z = clamp(c.z, z0, z1); } }); }
    if (sc.view === 'globe' || sc.style === 'globe') ctl.maxPolarAngle = Math.PI;
    // a scene may bound the view's angles (owner 2026-12-24: turning the puzzle room showed the sky behind its walls)
    if (SC.pol) { ctl.minPolarAngle = SC.pol[0]; ctl.maxPolarAngle = SC.pol[1]; }
    // all the way round every scene (owner, 2026-12-28); the globe also over its poles (app/web/turn360.js)
    if (window.MQ360) MQ360(ctl, { sides: !(sc.view === 'globe' || sc.style === 'globe') });
    if (window.MQNAV) MQNAV.add(ctl, { floor: (sc.view === 'globe' || sc.style === 'globe') ? null : 'auto', THREE, scene });   // arrows move the view, never under the ground (app/web/nav3d.js)
    // labels on a dark scene are light (night map, hologram, space, the blueprint, the dusk city...)
    let lum = 1; const bg = scene.background; if (bg && bg.isColor) lum = .3 * bg.r + .59 * bg.g + .11 * bg.b;
    else if (bg && bg.userData && bg.userData.c) { const d = bg.userData.c.getContext('2d').getImageData(2, bg.userData.c.height * .6 | 0, 1, 1).data; lum = (.3 * d[0] + .59 * d[1] + .11 * d[2]) / 255; }
    ov.classList.toggle('dk', SC.dark != null ? SC.dark : lum < .35);
    cam.position.set(0, 40, 60); size(); if (RO) { RO.disconnect(); RO.observe(box); }
    api.go(0, 0); last = 0; raf = requestAnimationFrame(frame);
  }
  const api = {
    run(on) { if (on !== undefined) { RUN = !!on; SETTLE = Math.max(SETTLE, performance.now() + 300); } return RUN; },
    mount, get n() { return SC ? SC.n : 0; }, get i() { return cur; }, get info() { return { calls: R.info.render.calls, tris: R.info.render.triangles, geo: R.info.memory.geometries, tex: R.info.memory.textures, cost, pr: R.getPixelRatio() }; },
    go(i, dur) { if (!SC) return; i = clamp(i, 0, SC.n - 1); cur = i; VQ = performance.now() + 400; SETTLE = performance.now() + (dur == null ? 1500 : dur) + 2500; SC.go(i, dur == null ? 1500 : dur); draw2D(i); if (o.onStep) o.onStep(i, SC.n); },
    relabel() { if (SC && box) { const sc = box.__sc; if (sc) { const i = cur; mount(box, sc); api.go(i, 0); } } },
    stop
  };
  api.dbg = () => ({ cam, ctl, scene, R });
  return api;
}
