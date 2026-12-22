// The History subject's scenes (dist/history.html). Inlined into the page's module script, which imports THREE, OrbitControls and
// RoundedBoxGeometry. One WebGL canvas; each scene is a list of steps that animate in turn, in 3D (three.js) and in 2D (SVG).
// Kinds (content/history/base.py): tl (timeline road), map (views 'world', 'globe', 'ca', 'uz'), sch (diagram), bars (chart),
// parl (hemicycle), bat (battle choreographies, BATS below). Text never goes inside the picture's way: captions are the page's.
// histStage(o): o.geo (content/history/geo.json), o.lang() -> 'uz'|'ru'|'en', o.onStep(i, n), o.cnames {ISO: {uz, ru, en}}.
function histStage(o) {
  let R;
  try { R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  if (!R.getContext()) return null;
  R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const CV = R.domElement; CV.className = 'h3d';
  const tx = v => v == null ? '' : (typeof v === 'string' ? v : (v[o.lang()] || v.uz || ''));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const col = c => new THREE.Color(c);
  // ---------------------------------------------------------------------------------------------------- the frame loop
  let box = null, ov = null, flat = null, cam = null, ctl = null, SC = null, scene = null, raf = 0, last = 0, tw = [], busy = 0, cost = 16, skip = 0, T0 = performance.now();
  const tween = (dur, fn, delay = 0, done) => { const t = { s: performance.now() + delay, d: Math.max(1, dur), fn, done }; tw.push(t); busy = Math.max(busy, t.s + dur); return t; };
  function size() { if (!box) return; const w = box.clientWidth || 600, h = box.clientHeight || 400; R.setSize(w, h, false); if (cam) { cam.aspect = w / h; cam.updateProjectionMatrix(); } }
  const RO = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => size()) : null;
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!box || !box.isConnected) { stop(); return; }
    if (box.dataset.v === '2' || document.hidden) return;
    // slow devices (software WebGL): draw less often rather than freeze the page
    if (cost > 40 && (skip = (skip + 1) % Math.min(4, Math.ceil(cost / 33))) !== 0) return;
    const t0 = performance.now(), dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    tw = tw.filter(t => { const k = clamp((now - t.s) / t.d, 0, 1); if (now < t.s) return true; t.fn(ease(k), k); if (k >= 1) { if (t.done) t.done(); return false; } return true; });
    if (ctl) ctl.update();
    if (SC && SC.tick) SC.tick((now - T0) / 1000, dt);
    R.render(scene, cam); labels();
    cost = cost * .9 + (performance.now() - t0) * .1;
  }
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
      V.copy(p).project(cam); const vis = L.on && V.z < 1 && V.x > -1.15 && V.x < 1.15 && V.y > -1.15 && V.y < 1.15;
      L.x = (V.x + 1) / 2 * w; L.y = (1 - V.y) / 2 * h; L.vis = vis && L.a > .05;
    }
    const sh = LB.filter(L => L.vis && /\b(unit|pin|ctry|place)\b/.test(L.e.className)).sort((a, b) => a.y - b.y), done = [];
    for (const L of sh) { if (!L.w || !(L.n = (L.n || 0) + 1) || L.n % 30 === 0) { L.w = L.e.offsetWidth || 60; L.h = L.e.offsetHeight || 18; }
      let y = L.y; for (let pass = 0; pass < 4; pass++) { let moved = false; for (const M of done) { if (Math.abs(M.x - L.x) < (M.w + L.w) / 2 && Math.abs(M.y2 - y) < (M.h + L.h) / 2) { y = M.y2 + (M.h + L.h) / 2 + 1; moved = true; } } if (!moved) break; }
      L.y2 = y; done.push(L); }
    for (const L of LB) { const y = L.y2 != null && L.vis ? L.y2 : L.y; L.y2 = null;
      L.e.style.transform = `translate(${L.x.toFixed(1)}px,${y.toFixed(1)}px)`; L.e.style.opacity = L.vis ? L.a : 0; }
  }
  // ---------------------------------------------------------------------------------------------------- shared look
  function stage(bg, fogNear, fogFar) {
    const s = new THREE.Scene(); s.background = col(bg); if (fogFar) s.fog = new THREE.Fog(bg, fogNear, fogFar);
    s.add(new THREE.HemisphereLight(0xffffff, 0x8a7a5a, 1.15));
    const sun = new THREE.DirectionalLight(0xfff1dc, 2.1); sun.position.set(30, 60, 25); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    const c = sun.shadow.camera; c.left = -70; c.right = 70; c.top = 50; c.bottom = -50; c.far = 200; sun.shadow.bias = -.0004; s.add(sun); s.userData.sun = sun;
    return s;
  }
  function camAt(pos, tgt, dur = 1400) {
    if (!dur) { cam.position.copy(pos); ctl.target.copy(tgt); return; }
    const p0 = cam.position.clone(), t0 = ctl.target.clone();
    tween(dur, k => { cam.position.lerpVectors(p0, pos, k); ctl.target.lerpVectors(t0, tgt, k); });
  }
  const mat = (c, o2 = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: col(c), roughness: .75, metalness: .05 }, o2));
  function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData.c = c; return t; }
  // =============================================================================================== MAP
  const UZN = o.cnames || {};
  const GEO = o.geo;
  function views(v) {
    if (v === 'world' || v === 'globe') return { lon0: -180, lon1: 180, lat0: -58, lat1: 84, kx: 1 / 3, ky: 1 / 3, cx: 0, cy: 13, layer: GEO.world };
    const [a, b, c, d] = GEO.frame, k = Math.cos(40 * Math.PI / 180); return { lon0: a, lon1: c, lat0: b, lat1: d, kx: k, ky: 1, cx: 68, cy: 40, layer: GEO.ca, fine: true };
  }
  function mapScene(sc) {
    const v = views(sc.view), globe = sc.view === 'globe', uz = sc.view === 'uz';
    const P = (lon, lat) => new THREE.Vector2((lon - v.cx) * v.kx, (lat - v.cy) * v.ky);
    const W3 = (lon, lat, h = 0) => { if (globe) { const r = 10 + h, a = lon * Math.PI / 180, b = lat * Math.PI / 180; return new THREE.Vector3(r * Math.cos(b) * Math.cos(a), r * Math.sin(b), -r * Math.cos(b) * Math.sin(a)); } const p = P(lon, lat); return new THREE.Vector3(p.x, h, -p.y); };
    const s = stage(globe ? '#0b1726' : '#cfe3ee', globe ? 0 : 60, globe ? 0 : (sc.view === 'world' ? 420 : 160));
    // the base map: land, borders, rivers and lakes painted on a canvas
    const TW = 4096, TH = globe ? 2048 : Math.round(4096 * ((v.lat1 - v.lat0) * v.ky) / ((v.lon1 - v.lon0) * v.kx));
    const bx = globe ? { l0: -180, l1: 180, a0: -90, a1: 90 } : { l0: v.lon0, l1: v.lon1, a0: v.lat0, a1: v.lat1 };
    const cx = lon => (lon - bx.l0) / (bx.l1 - bx.l0) * TW, cy = lat => (bx.a1 - lat) / (bx.a1 - bx.a0) * TH;
    const ring = (g, pts) => { g.moveTo(cx(pts[0][0]), cy(pts[0][1])); for (let i = 1; i < pts.length; i++) g.lineTo(cx(pts[i][0]), cy(pts[i][1])); g.closePath(); };
    let hiNow = {};
    function paint(g, w, h) {
      const sea = g.createLinearGradient(0, 0, 0, h); sea.addColorStop(0, globe ? '#2d6a9f' : '#a9d3ea'); sea.addColorStop(1, globe ? '#1d4f80' : '#8cc0dd'); g.fillStyle = sea; g.fillRect(0, 0, w, h);
      const layer = globe ? GEO.world : v.layer;
      for (const c of layer) { g.beginPath(); c.r.forEach(r => ring(g, r)); g.fillStyle = (globe && hiNow[c.id]) || (uz && c.id === 'UZB' ? '#f3ead2' : '#e9e1c8'); g.fill(); }
      // relief hint for the regional maps: the high mountains east of the Fergana valley
      if (v.fine) { const mt = [[73, 39.4, 3.2], [71, 39, 1.8], [75.5, 41.8, 3.4], [80, 42.5, 4], [86, 43, 3.4], [70.5, 36.5, 2.6], [76, 36, 3.8], [82, 35, 5], [88, 33, 5]];
        for (const [lo, la, r] of mt) { const gr = g.createRadialGradient(cx(lo), cy(la), 0, cx(lo), cy(la), r * TW / (bx.l1 - bx.l0)); gr.addColorStop(0, 'rgba(176,150,112,.22)'); gr.addColorStop(.6, 'rgba(176,150,112,.08)'); gr.addColorStop(1, 'rgba(176,150,112,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }
      g.lineJoin = 'round'; g.strokeStyle = 'rgba(110,95,70,.75)'; g.lineWidth = v.fine ? 3 : 2.2;
      for (const c of layer) { g.beginPath(); c.r.forEach(r => ring(g, r)); g.stroke(); }
      if (uz) { g.strokeStyle = 'rgba(120,110,90,.55)'; g.lineWidth = 1.6; g.setLineDash([8, 6]); for (const c of GEO.uzr) { g.beginPath(); c.r.forEach(r => ring(g, r)); g.stroke(); } g.setLineDash([]); }
      if (v.fine || globe) {
        g.strokeStyle = '#4f9fd1'; g.lineCap = 'round';
        for (const k in GEO.rivers) { g.lineWidth = ['amu', 'syr', 'indus'].includes(k) ? 5 : 3; for (const ln of GEO.rivers[k]) { g.beginPath(); g.moveTo(cx(ln[0][0]), cy(ln[0][1])); ln.slice(1).forEach(p => g.lineTo(cx(p[0]), cy(p[1]))); g.stroke(); } }
        g.fillStyle = '#7fbde0'; for (const lk of GEO.lakes) { g.beginPath(); ring(g, lk.r); g.fill(); }
      }
      // a faint graticule
      g.strokeStyle = globe ? 'rgba(255,255,255,.10)' : 'rgba(255,255,255,.35)'; g.lineWidth = 1.2;
      for (let lo = -180; lo <= 180; lo += 10) { g.beginPath(); g.moveTo(cx(lo), 0); g.lineTo(cx(lo), h); g.stroke(); }
      for (let la = -80; la <= 80; la += 10) { g.beginPath(); g.moveTo(0, cy(la)); g.lineTo(w, cy(la)); g.stroke(); }
    }
    const tex = canvasTex(TW, TH, paint);
    let base;
    if (globe) {
      base = new THREE.Mesh(new THREE.SphereGeometry(10, 96, 64), new THREE.MeshStandardMaterial({ map: tex, roughness: .85 })); s.add(base);
      const atm = new THREE.Mesh(new THREE.SphereGeometry(10.6, 64, 48), new THREE.MeshBasicMaterial({ color: 0x6fb7ff, transparent: true, opacity: .12, side: THREE.BackSide })); s.add(atm);
      const st = new THREE.BufferGeometry(), sp = []; for (let i = 0; i < 1500; i++) { const a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1), r = 160; sp.push(r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a)); }
      st.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); s.add(new THREE.Points(st, new THREE.PointsMaterial({ color: 0xffffff, size: .5, sizeAttenuation: true })));
    } else {
      const w = (v.lon1 - v.lon0) * v.kx, h = (v.lat1 - v.lat0) * v.ky;
      base = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: .95 }));
      base.rotation.x = -Math.PI / 2; const c = P((v.lon0 + v.lon1) / 2, (v.lat0 + v.lat1) / 2); base.position.set(c.x, 0, -c.y); base.receiveShadow = true; s.add(base);
      // a thick slab under the map, like a museum table model
      const slab = new THREE.Mesh(new THREE.BoxGeometry(w, 1.2, h), mat('#8b7a5c')); slab.position.set(c.x, -.61, -c.y); s.add(slab);
    }
    // raised countries / regions: built when first lit
    const EX = {}, exH = v.fine ? .6 : 1.2;
    function shapeOf(c) {
      const shapes = []; for (const r of c.r) { if (r.length < 3) continue; const sh = new THREE.Shape(); r.forEach((p, i) => { const q = P(p[0], p[1]); i ? sh.lineTo(q.x, q.y) : sh.moveTo(q.x, q.y); }); shapes.push(sh); }
      const g = new THREE.ExtrudeGeometry(shapes, { depth: 1, bevelEnabled: false }); g.rotateX(-Math.PI / 2); return g;
    }
    function feat(id) {
      if (EX[id] !== undefined) return EX[id];
      const c = (uz && id.startsWith('UZ-') ? GEO.uzr : v.layer).find(x => x.id === id) || (!v.fine ? null : GEO.world.find(x => x.id === id));
      if (!c || globe) return (EX[id] = null);
      const m = new THREE.Mesh(shapeOf(c), mat('#13a58a', { roughness: .5, metalness: .1 })); m.castShadow = true; m.scale.y = .001; m.visible = false; s.add(m);
      const nm = uz && id.startsWith('UZ-') && sc.names && sc.names[id] ? sc.names[id] : UZN[id] || { uz: c.en, ru: c.ru, en: c.en };
      return (EX[id] = { m, c, nm, h: 0, L: null });
    }
    const allReg = () => GEO.uzr.map(c => c.id);
    let PINS = [], ARCS = [];
    function pin(lon, lat, t, i) {
      const g = new THREE.Group(), red = new THREE.MeshStandardMaterial({ color: 0xd1495b, roughness: .35, metalness: .2, emissive: 0x3a0a10 });
      const sz = globe ? .22 : v.fine ? .32 : .75;
      const head = new THREE.Mesh(new THREE.SphereGeometry(sz, 24, 16), red); head.position.y = sz * 4.2; g.add(head);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(sz * .18, sz * .05, sz * 4, 10), mat('#5b5f66', { metalness: .6, roughness: .3 })); stem.position.y = sz * 2; g.add(stem);
      const ring = new THREE.Mesh(new THREE.RingGeometry(sz * .6, sz * .9, 40), new THREE.MeshBasicMaterial({ color: 0xd1495b, transparent: true, opacity: .7, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = .03; g.add(ring);
      const top = (globe ? 0 : (EX_H(lon, lat))) ; const p = W3(lon, lat, top);
      g.position.copy(p); if (globe) g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().normalize());
      s.add(g); g.scale.setScalar(.001);
      tween(700, k => { g.scale.setScalar(Math.max(.001, k)); }, 180 * i);
      const L = lab(`<b>${esc(tx(t))}</b>`, () => g.localToWorld(new THREE.Vector3(0, sz * 5.4, 0)), 'pin'); L.a = 0; tween(500, k => { L.a = k; }, 180 * i + 400);
      return { g, ring, L, lon, lat };
    }
    function EX_H(lon, lat) { // the top of a raised country under a point, so pins stand on it
      let h = 0; for (const id in EX) { const e = EX[id]; if (!e || !e.m.visible || e.h < .05) continue; if (inside(lon, lat, e.c)) h = Math.max(h, e.h * exH); } return h;
    }
    function inside(lon, lat, c) { for (const r of c.r) { let o2 = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) o2 = !o2; } if (o2) return true; } return false; }
    function arc(a, i) {
      const [l1, b1, l2, b2] = a; let pts = [];
      if (globe) { const A = W3(l1, b1).normalize(), B = W3(l2, b2).normalize(), ang = A.angleTo(B);
        for (let k = 0; k <= 64; k++) { const t = k / 64, q = new THREE.Vector3().copy(A).multiplyScalar(Math.sin((1 - t) * ang)).add(B.clone().multiplyScalar(Math.sin(t * ang))).divideScalar(Math.sin(ang) || 1);
          pts.push(q.normalize().multiplyScalar(10.05 + Math.sin(Math.PI * t) * (.6 + ang * 2.2))); } }
      else { const A = W3(l1, b1, EX_H(l1, b1) + .05), B = W3(l2, b2, EX_H(l2, b2) + .05), d = A.distanceTo(B);
        for (let k = 0; k <= 64; k++) { const t = k / 64, q = A.clone().lerp(B, t); q.y += Math.sin(Math.PI * t) * d * .28; pts.push(q); } }
      const cur = new THREE.CatmullRomCurve3(pts), r = globe ? .045 : v.fine ? .07 : .25;
      const geo = new THREE.TubeGeometry(cur, 96, r, 8, false), m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xf4a261, emissive: 0x7a3a00, roughness: .4 }));
      const n = geo.index.count; geo.setDrawRange(0, 0); s.add(m);
      tween(1100, k => geo.setDrawRange(0, Math.floor(n * k / 6) * 6), 250 * i + 300);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(r * 2.4, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffe6a8 })); dot.visible = false; s.add(dot);
      return { m, dot, cur, ph: Math.random(), t0: performance.now() + 250 * i + 1400 };
    }
    let camDist = globe ? 30 : sc.view === 'world' ? 80 : 25;
    function focus(f, dur) {
      const [lo, la, z] = f || (globe ? [64, 41, 1] : [(v.lon0 + v.lon1) / 2, (v.lat0 + v.lat1) / 2, 1]);
      if (globe) { const d = (22 / (z || 1) + 9) * Math.max(1, Math.min(1.8, 1.1 / cam.aspect)), dir = W3(lo, la).normalize(); camAt(dir.multiplyScalar(d).add(new THREE.Vector3(0, d * .12, 0)), new THREE.Vector3(), dur); return; }
      const t = W3(lo, la), d = camDist / (z || 1) * Math.max(1, Math.min(2, 1.3 / cam.aspect)); camAt(new THREE.Vector3(t.x, d * .82, t.z + d * .62), t, dur);
    }
    function go(i, dur = 1400) {
      const st = sc.st[i] || {}; let hi = Object.assign({}, st.hi || {});
      if (hi['*']) { const c = hi['*']; delete hi['*']; allReg().forEach(id => { if (!hi[id]) hi[id] = c; }); }
      const order = Array.isArray(st.seq) ? st.seq : Object.keys(hi);
      // the globe colours its countries on the painted texture; flat maps raise them
      if (globe) { hiNow = hi; paint(tex.userData.c.getContext('2d'), TW, TH); tex.needsUpdate = true; }
      for (const id in EX) { const e = EX[id]; if (!e || hi[id]) continue; if (e.h > 0) { const h0 = e.h; tween(600, k => { e.h = h0 * (1 - k); e.m.scale.y = Math.max(.001, e.h * exH); if (e.h < .01) e.m.visible = false; }); } if (e.L) { e.L.e.remove(); LB = LB.filter(L => L !== e.L); e.L = null; } }
      order.forEach((id, n) => { if (!hi[id]) return; const e = feat(id); if (!e) return; const was = e.h > .5, c = col(hi[id]);
        e.m.visible = true; const c0 = e.m.material.color.clone(), h0 = e.h, delay = st.seq && !was ? n * 260 : 0;
        tween(900, k => { e.h = h0 + (1 - h0) * k; e.m.scale.y = Math.max(.001, e.h * exH); e.m.material.color.lerpColors(c0, c, k); }, delay);
        if (!e.L) { const ll = e.c.lx, la = e.c.ly; const L2 = e.L = lab(esc(tx(e.nm)), () => W3(ll, la, e.h * exH + .1), 'ctry'); L2.a = 0; tween(400, k => { L2.a = k; }, delay + 500); } });
      // pins and arcs: kept if the next step has the same ones
      const key = p => p[0].toFixed(2) + ',' + p[1].toFixed(2);
      const want = (st.pins || []).map(p => ({ p, k: key(p) }));
      PINS = PINS.filter(q => { if (want.some(w => w.k === key([q.lon, q.lat]))) return true; s.remove(q.g); q.L.e.remove(); LB = LB.filter(L => L !== q.L); return false; });
      want.forEach((w, n) => { if (!PINS.some(q => key([q.lon, q.lat]) === w.k)) PINS.push(pin(w.p[0], w.p[1], w.p[2], n)); });
      ARCS.forEach(a => { s.remove(a.m); s.remove(a.dot); }); ARCS = (st.arcs || []).map(arc);
      if (st.focus || i === 0) focus(st.focus, dur);
    }
    function tick(t) {
      for (const q of PINS) { const k = (t * .8 + q.lon * .01) % 1; q.ring.scale.setScalar(1 + k * 2.2); q.ring.material.opacity = .7 * (1 - k); }
      const now = performance.now(); for (const a of ARCS) { if (now < a.t0) continue; a.dot.visible = true; a.dot.position.copy(a.cur.getPoint(((now - a.t0) / 2200 + a.ph) % 1)); }
    }
    return { s, go, tick, n: sc.st.length, flat: i => mapSVG(sc, i), cam: [new THREE.Vector3(0, 60, 60), new THREE.Vector3()], far: globe ? 400 : 900, min: globe ? 13 : 4 };
  }
  // the 2D map: the same data drawn as SVG, the view moving to each step's focus
  const svgPath = (rs, X, Y) => rs.map(r => 'M' + r.map(p => X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('L') + 'Z').join('');
  const SVGC = {};
  function mapSVG(sc, i) {
    const view = sc.view === 'globe' ? 'world' : sc.view, v = views(view), uz = view === 'uz';
    const X = lon => (lon - v.cx) * v.kx * 10, Y = lat => -(lat - v.cy) * v.ky * 10;
    const st = sc.st[i] || {}; let hi = Object.assign({}, st.hi || {}); if (hi['*']) { const c = hi['*']; delete hi['*']; GEO.uzr.forEach(r => { if (!hi[r.id]) hi[r.id] = c; }); }
    const key = view; if (!SVGC[key]) {
      const layer = v.layer, w = (v.lon1 - v.lon0) * v.kx * 10, h = (v.lat1 - v.lat0) * v.ky * 10;
      let g = `<rect x="${X(v.lon0)}" y="${Y(v.lat1)}" width="${w}" height="${h}" fill="#a9d3ea"/>`;
      g += layer.filter(c => c.id !== 'ATA').map(c => `<path data-id="${c.id}" d="${svgPath(c.r, X, Y)}"/>`).join('');
      if (uz) g += GEO.uzr.map(c => `<path class="rg" data-id="${c.id}" d="${svgPath(c.r, X, Y)}"/>`).join('');
      if (v.fine) { for (const k in GEO.rivers) g += GEO.rivers[k].map(ln => `<path class="rv" d="M${ln.map(p => X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('L')}"/>`).join('');
        g += GEO.lakes.map(l => `<path class="lk" d="${svgPath([l.r], X, Y)}"/>`).join(''); }
      SVGC[key] = { g, vb: [X(v.lon0), Y(v.lat1), w, h] };
    }
    const C = SVGC[key];
    const order = Array.isArray(st.seq) ? st.seq : Object.keys(hi), names = sc.names || {};
    const css = Object.keys(hi).map(id => `path[data-id="${id}"]{fill:${hi[id]};${st.seq ? `transition-delay:${order.indexOf(id) * .22}s` : ''}}`).join('');
    const lbl = Object.keys(hi).map(id => { const c = (uz && id.startsWith('UZ-') ? GEO.uzr : v.layer).find(x => x.id === id); if (!c) return '';
      const nm = id.startsWith('UZ-') ? names[id] : UZN[id] || { uz: c.en, ru: c.ru, en: c.en }; return `<text class="cn" x="${X(c.lx)}" y="${Y(c.ly)}">${esc(tx(nm))}</text>`; }).join('');
    const pins = (st.pins || []).map((p, n) => `<g class="pn" style="animation-delay:${n * .15}s" transform="translate(${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)})"><circle r="${v.fine ? 4 : 6}"/><text y="${v.fine ? -9 : -12}">${esc(tx(p[2]))}</text></g>`).join('');
    const arcs = (st.arcs || []).map((a, n) => { const x1 = X(a[0]), y1 = Y(a[1]), x2 = X(a[2]), y2 = Y(a[3]), mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * .25;
      return `<path class="ar" style="animation-delay:${.3 + n * .2}s" pathLength="1" d="M${x1.toFixed(1)} ${y1.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"/>`; }).join('');
    let vb = C.vb; const f = st.focus; if (f) { const z = f[2] || 1, w = Math.min(C.vb[2], C.vb[2] / z * (view === 'world' ? .55 : .9)), h = Math.min(C.vb[3], w * .62);
      vb = [clamp(X(f[0]) - w / 2, C.vb[0], C.vb[0] + C.vb[2] - w), clamp(Y(f[1]) - h / 2, C.vb[1], C.vb[1] + C.vb[3] - h), w, h]; }
    return { html: `<svg class="map ${view}" viewBox="${vb.map(x => x.toFixed(1)).join(' ')}" preserveAspectRatio="xMidYMid meet"><style>${css}</style><g class="ctr">${C.g}</g>${arcs}${lbl}${pins}</svg>`, vb };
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
      const L = lab(`<span class="ic">${esc(e.ic || '•')}</span><b>${esc(e.date)}</b><span class="tt">${esc(tx(e.t))}</span>`, pts[i].clone().add(new THREE.Vector3(0, 5.2, 0)), 'tlc');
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
    return { html: `<div class="tl2">${sc.ev.map((e, k) => `<div class="tlx${k === i ? ' on' : k < i ? ' past' : ''}" data-go="${k}" style="--c:${e.col || '#13a58a'}"><span class="dt">${esc(e.date)}</span><span class="dot">${esc(e.ic || '•')}</span><b>${esc(tx(e.t))}</b><span class="dd">${esc(tx(e.d))}</span></div>`).join('')}</div>` };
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
  function parlScene(sc) {
    const s = stage('#efe9df', 30, 120), seats = parlLayout(sc.seats);
    const fl = new THREE.Mesh(new THREE.CircleGeometry(30, 64, 0, Math.PI), mat('#a7341f', { roughness: .95 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; s.add(fl);
    const tri = new THREE.Mesh(new THREE.BoxGeometry(6, 1.2, 2.2), mat('#6b4a2b')); tri.position.set(0, .6, 2); tri.castShadow = true; s.add(tri);
    const g = new RoundedBoxGeometry(.62, .8, .62, 2, .12), im = new THREE.InstancedMesh(g, mat('#ffffff', { roughness: .5 }), seats.length); im.castShadow = true; s.add(im);
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), grey = col('#cbc5ba');
    seats.forEach((p, j) => { const x = Math.cos(p.a) * p.r, z = -Math.sin(p.a) * p.r; q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), p.a - Math.PI / 2); M.compose(new THREE.Vector3(x, .4 + p.k * .35, z), q, new THREE.Vector3(1, 1, 1)); im.setMatrixAt(j, M); im.setColorAt(j, grey); });
    im.instanceColor.needsUpdate = true;
    const legend = lab('', new THREE.Vector3(0, 0, 6), 'leg');
    let cur = [];
    function cols(i) { const out = []; ((sc.st[i] || {}).g || []).forEach(([c, h]) => { for (let k = 0; k < c; k++) out.push(h); }); return out; }
    function go(i, dur = 1200) {
      const want = cols(i), was = cur.slice(); cur = want; const C0 = new THREE.Color(), C1 = new THREE.Color();
      tween(1600, k => { const m = Math.floor(k * seats.length); for (let j = 0; j < seats.length; j++) { const a = was[j] || '#cbc5ba', b = want[j] || '#cbc5ba'; im.setColorAt(j, j <= m ? C1.set(b) : C0.set(a)); } im.instanceColor.needsUpdate = true; });
      legend.e.innerHTML = ((sc.st[i] || {}).g || []).map(([c, h, t]) => `<span><i style="background:${h}"></i>${esc(tx(t))}${tx(t).includes(String(c)) ? '' : ` <b>${c}</b>`}</span>`).join('');
      if (i === 0) camAt(new THREE.Vector3(0, 21, 25), new THREE.Vector3(0, 0, -4.5), dur);
    }
    return { s, go, n: sc.st.length, flat: i => parlSVG(sc, i), min: 6, far: 200 };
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
  const BATS = {
    polytimetus: { nm: W2('Politimet', 'Политимет', 'Polytimetus'), terr: 'valley', river: [[-60, 20], [-30, 17], [0, 19], [25, 15], [60, 18]], city: [-32, -12, W2('Marokanda', 'Мараканда', 'Maracanda')], thicket: [[18, 11], [34, 15]],
      sides: { a: W2("So'g'd va sak otliqlari", 'Согдийцы и саки', 'Sogdians and Saka'), b: W2('Makedonlar', 'Македонцы', 'Macedonians') },
      units: [
        { u: 'a', k: 'cav', n: 36, t: W2('Spitamen otliqlari', 'Конница Спитамена', "Spitamenes' horse"), at: [[-24, -2, 200], [16, -14, 90], [0, 1, 0, 'circle'], [22, 7, 0, 'circle'], [26, 12, 210], [30, 9, 210]] },
        { u: 'a', k: 'arch', n: 30, t: W2('Sak kamonchilari', 'Сакские лучники', 'Saka archers'), at: [null, [26, -18, 90], [0, 1, 180, 'circle'], [22, 7, 180, 'circle'], [30, 22, 320], [33, 20, 320]] },
        { u: 'b', k: 'inf', n: 16, t: W2('Garnizon', 'Гарнизон', 'Garrison'), at: [[-32, -12, 0], [-32, -12, 0], [-32, -12, 0], [-32, -12, 0], [-32, -12, 0], [-32, -12, 0]] },
        { u: 'b', k: 'cav', n: 24, t: W2('Farnux otliqlari', 'Конница Фарнуха', "Pharnuches' horse"), at: [[-62, 6, 90], [-40, 3, 90], [-1, 1, 90], [17, 9, 60], [24, 17, 40, 'rout'], [24, 18, 40, 'thin']] },
        { u: 'b', k: 'inf', n: 48, t: W2('Makedon piyodalari', 'Македонская пехота', 'Macedonian foot'), at: [[-64, 8, 90], [-44, 6, 90], [-3, 3, 90], [15, 11, 60], [22, 14, 40, 'rout'], [22, 14, 40, 'thin']] },
      ],
      arrows: [[['b', -60, 7, -44, 5]], [['b', -44, 5, -6, 3], ['a', -24, -2, 14, -12]], [['a', 10, -6, 2, -1], ['a', -8, 9, -2, 3]], [['b', 0, 2, 16, 10]], [['a', 30, 9, 25, 15], ['a', 32, 21, 25, 16], ['a', 14, 4, 21, 12]], []] },
    indus: { nm: W2('Sind daryosi', 'Река Инд', 'The Indus'), terr: 'bank', river: [[38, -40], [35, -10], [37, 10], [34, 40]], cliff: 31,
      sides: { a: W2('Jaloliddin qo\'shini', 'Войско Джалолиддина', "Jaloliddin's army"), b: W2("Mo'g'ullar", 'Монголы', 'The Mongols') },
      units: [
        { u: 'a', k: 'inf', n: 40, t: W2('Markaz', 'Центр', 'Centre'), at: [[20, 0, 270], [8, 0, 270], [24, 0, 270], [27, 0, 270, 'thin'], [27, 0, 270, 'thin']] },
        { u: 'a', k: 'cav', n: 20, t: W2("O'ng qanot", 'Правое крыло', 'Right wing'), at: [[22, 14, 270], [18, 13, 270], [26, 9, 270, 'rout'], [27, 8, 270, 'thin'], [27, 8, 270, 'thin']] },
        { u: 'a', k: 'cav', n: 20, t: W2('Chap qanot', 'Левое крыло', 'Left wing'), at: [[22, -14, 270], [18, -13, 270], [26, -9, 270], [27, -8, 270, 'thin'], [27, -8, 270, 'thin']] },
        { u: 'a', k: 'hero', n: 1, t: W2('Jaloliddin', 'Джалолиддин', 'Jaloliddin'), at: [[24, 0, 270], [10, 0, 270], [26, 1, 270], [44, 5, 90, 'leap'], [47, 7, 90]] },
        { u: 'b', k: 'cav', n: 60, t: W2("Mo'g'ul markazi", 'Монгольский центр', 'Mongol centre'), at: [[-12, 0, 90], [-4, 0, 90], [14, 0, 90], [20, 0, 90], [24, 0, 90]] },
        { u: 'b', k: 'cav', n: 30, t: W2("Mo'g'ul qanotlari", 'Монгольские крылья', 'Mongol wings'), at: [[-10, 22, 70], [12, 18, 70], [20, 12, 70], [22, 6, 70], [24, 6, 70]] },
        { u: 'b', k: 'cav', n: 30, t: W2('Qanot', 'Крыло', 'Wing'), at: [[-10, -22, 110], [12, -18, 110], [20, -12, 110], [22, -6, 110], [24, -6, 110]] },
        { u: 'b', k: 'cav', n: 26, t: W2('Pistirma', 'Засада', 'Ambush'), at: [null, null, [18, 20, 30], [22, 14, 60], [24, 12, 60]] },
      ],
      arrows: [[], [['b', -8, 22, 10, 17], ['b', -8, -22, 10, -17], ['a', 18, 0, 6, 0]], [['b', -10, 34, 16, 20], ['b', 14, 0, 22, 0]], [['a', 27, 1, 44, 5]], []] },
    shiroq: { nm: W2('Shiroq', 'Ширак', 'Shirak'), terr: 'desert', sunset: true,
      sides: { a: W2('Shiroq', 'Ширак', 'Shirak'), b: W2('Fors qo\'shini', 'Персидское войско', 'The Persian army') },
      units: [
        { u: 'b', k: 'inf', n: 70, t: W2('Doro I qo\'shini', 'Войско Дария I', "Darius I's army"), at: [[-36, 0, 90], [-30, 0, 90], [14, 2, 90, 'thin'], [20, 3, 90, 'thin']] },
        { u: 'b', k: 'cav', n: 24, t: W2('Fors otliqlari', 'Персидская конница', 'Persian horse'), at: [[-40, -8, 90], [-34, -8, 90], [10, -6, 90, 'thin'], [16, -6, 90, 'thin']] },
        { u: 'a', k: 'hero', n: 1, t: W2('Shiroq', 'Ширак', 'Shirak'), at: [null, [-22, 0, 270], [22, 0, 90], [24, 0, 90, 'fall']] },
      ],
      arrows: [[['b', -48, 0, -38, 0]], [['a', -12, 0, -21, 0]], [['b', -26, 0, 12, 1]], []] },
    ankara: { nm: W2('Anqara', 'Анкара', 'Ankara'), terr: 'plain', stream: [[-6, -32], [2, -22], [8, -14], [10, -4]],
      sides: { a: W2('Amir Temur', 'Амир Темур', 'Amir Temur'), b: W2('Boyazid I', 'Баязид I', 'Bayezid I') },
      units: [
        { u: 'a', k: 'cav', n: 40, t: W2('Temur markazi', 'Центр Темура', "Temur's centre"), at: [[24, 0, 270], [22, 0, 270], [20, 0, 270], [6, 0, 270]] },
        { u: 'a', k: 'cav', n: 26, t: W2('Suv yonidagi qism', 'Отряд у воды', 'The force at the water'), at: [[26, -16, 270], [9, -12, 300], [9, -12, 300], [0, -10, 270]] },
        { u: 'a', k: 'cav', n: 26, t: W2("O'ng qanot", 'Правое крыло', 'Right wing'), at: [[24, 18, 270], [22, 18, 270], [18, 16, 270], [4, 12, 250]] },
        { u: 'b', k: 'inf', n: 48, t: W2('Yangicherilar', 'Янычары', 'Janissaries'), at: [[-20, 0, 90], [-20, 0, 90], [-18, 0, 90], [-6, 2, 90, 'thin']] },
        { u: 'b', k: 'cav', n: 24, t: W2('Tatar otliqlari', 'Татарская конница', 'Tatar horse'), at: [[-18, 16, 90], [-18, 16, 90], [14, 24, 270, 'swap'], [10, 22, 270, 'swap']] },
        { u: 'b', k: 'cav', n: 24, t: W2('Serb otliqlari', 'Сербская конница', 'Serbian horse'), at: [[-18, -16, 90], [-18, -16, 90], [-22, -14, 90], [-40, -22, 120, 'rout']] },
        { u: 'b', k: 'hero', n: 1, t: W2('Boyazid I', 'Баязид I', 'Bayezid I'), at: [[-26, 0, 90], [-26, 0, 90], [-24, 0, 90], [16, -2, 270]] },
        { u: 'a', k: 'hero', n: 1, t: W2('Amir Temur', 'Амир Темур', 'Amir Temur'), at: [[30, 0, 270], [30, 0, 270], [28, 0, 270], [20, 0, 270]] },
      ],
      arrows: [[], [['a', 26, -16, 11, -12]], [['b', -16, 16, 12, 23]], [['a', 18, 16, 0, 6], ['a', 20, 0, -2, 1], ['a', 8, -12, -4, -4]]] },
  };
  const SIDE = { a: { c: '#1f8f68', b: '#e9c46a' }, b: { c: '#b23a3a', b: '#f1f1f1' } };
  function noise(x, z) { return Math.sin(x * .13) * Math.cos(z * .17) * 1.2 + Math.sin(x * .41 + z * .23) * .45 + Math.cos(z * .37 - x * .19) * .35; }
  function distSeg(p, a, b) { const vx = b[0] - a[0], vz = b[1] - a[1], wx = p[0] - a[0], wz = p[1] - a[1], t = clamp((wx * vx + wz * vz) / (vx * vx + vz * vz), 0, 1); return Math.hypot(wx - vx * t, wz - vz * t); }
  function distLine(p, ln) { let d = 1e9; for (let i = 1; i < ln.length; i++) d = Math.min(d, distSeg(p, ln[i - 1], ln[i])); return d; }
  function batScene(sc) {
    const B = BATS[sc.b]; if (!B) return schScene({ nodes: [], links: [], st: sc.st });
    const sky = B.terr === 'desert' ? '#f3d9a8' : B.terr === 'bank' ? '#cfd9d2' : '#cfe0ea', s = stage(sky, 70, 200);
    // the terrain: a height field with colours for the kind of land, lowered along rivers
    const tg = new THREE.PlaneGeometry(140, 100, 140, 100); tg.rotateX(-Math.PI / 2);
    const pa = tg.attributes.position, cl = [], river = B.river || B.stream;
    const H = (x, z) => { let h;
      if (B.terr === 'desert') h = Math.sin(x * .09 + Math.sin(z * .07) * 2) * 1.6 + Math.sin(x * .23 - z * .11) * .5;
      else if (B.terr === 'bank') h = noise(x, z) * .5 + 3.2 * (1 - clamp((x - B.cliff + 1) / 2.5, 0, 1)) - .4;   // the high bank Jaloliddin leapt from
      else h = noise(x, z) * (B.terr === 'plain' ? .5 : 1);
      if (river) { const d = distLine([x, z], river), w = B.stream ? 1.4 : 5; if (d < w + 4) h = Math.min(h, -1.2 + (d / (w + 4)) * (h + 1.2)); }
      return h; };
    for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), z = pa.getZ(i), h = H(x, z); pa.setY(i, h);
      let c; if (B.terr === 'desert') c = col('#e3c38b').lerp(col('#c99b5c'), clamp(.5 - h * .25, 0, 1));
      else if (B.terr === 'bank') c = Math.abs(x - B.cliff) < 1.8 ? col('#8a7a63') : col('#b7a77a').lerp(col('#8fa46a'), clamp(.5 + noise(x * 2, z * 2) * .4, 0, 1));
      else c = col(B.terr === 'plain' ? '#c8c27a' : '#9fb06a').lerp(col('#7d8f52'), clamp(.5 + noise(x * 1.7, z * 1.3) * .35, 0, 1));
      cl.push(c.r, c.g, c.b); }
    tg.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); tg.computeVertexNormals();
    const ter = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 })); ter.receiveShadow = true; s.add(ter);
    // water: rivers and the stream as ribbons
    const waters = [];
    if (river) { const cur = new THREE.CatmullRomCurve3(river.map(p => new THREE.Vector3(p[0], -.7, p[1]))); const wm = new THREE.MeshStandardMaterial({ color: 0x3f86b8, roughness: .15, metalness: .2, transparent: true, opacity: .9 });
      wm.side = THREE.DoubleSide; const m = new THREE.Mesh(ribbon(cur, B.stream ? 2.4 : 9, 200), wm); s.add(m); waters.push(m); }
    // places: a walled city, a thicket by the river, a desert sun
    if (B.city) { const [x, z, nm] = B.city, g = new THREE.Group(); g.position.set(x, H(x, z), z);
      const wall = new THREE.Mesh(new THREE.CylinderGeometry(7, 7.2, 2.2, 10, 1, true), mat('#c8a77a', { side: THREE.DoubleSide })); wall.position.y = 1.1; wall.castShadow = true; g.add(wall);
      for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283, tw2 = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1, 3.2, 10), mat('#b8966a')); tw2.position.set(Math.cos(a) * 7, 1.6, Math.sin(a) * 7); tw2.castShadow = true; g.add(tw2); }
      for (let k = 0; k < 14; k++) { const hs = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1 + Math.random(), 1.4), mat('#d9c39b')); hs.position.set((Math.random() - .5) * 9, .6, (Math.random() - .5) * 9); hs.castShadow = true; g.add(hs); }
      s.add(g); lab(`🏰 ${esc(tx(nm))}`, new THREE.Vector3(x, 5, z), 'place'); }
    if (B.thicket) { const [[x0, z0], [x1, z1]] = B.thicket, n = 90, tm = new THREE.InstancedMesh(new THREE.ConeGeometry(.9, 2.6, 8), mat('#3f6b35'), n), M = new THREE.Matrix4();
      for (let k = 0; k < n; k++) { const x = x0 + Math.random() * (x1 - x0), z = z0 + Math.random() * (z1 - z0), sc2 = .6 + Math.random() * .7; M.compose(new THREE.Vector3(x, H(x, z) + 1.2 * sc2, z), new THREE.Quaternion(), new THREE.Vector3(sc2, sc2, sc2)); tm.setMatrixAt(k, M); }
      tm.castShadow = true; s.add(tm); }
    if (B.terr === 'desert') { const sun = new THREE.Mesh(new THREE.SphereGeometry(5, 32, 16), new THREE.MeshBasicMaterial({ color: 0xfff1b0 })); sun.position.set(40, 30, -70); s.add(sun); s.fog.color.set('#f3d9a8'); }
    if (B.terr === 'plain') { const n = 40, tm = new THREE.InstancedMesh(new THREE.SphereGeometry(1.2, 10, 8), mat('#5e7f3a'), n), M = new THREE.Matrix4();
      for (let k = 0; k < n; k++) { const x = (Math.random() - .5) * 120, z = (Math.random() > .5 ? 1 : -1) * (30 + Math.random() * 15); M.compose(new THREE.Vector3(x, H(x, z) + .8, z), new THREE.Quaternion(), new THREE.Vector3(1, .8, 1)); tm.setMatrixAt(k, M); } s.add(tm); }
    // the armies: one instanced mesh per unit (riders and horses, or foot soldiers), a banner and a label
    const horseG = new THREE.BoxGeometry(.55, .55, 1.3), riderG = new THREE.CylinderGeometry(.16, .22, .9, 8), footG = new THREE.CylinderGeometry(.2, .26, 1.15, 8), headG = new THREE.SphereGeometry(.17, 10, 8), spearG = new THREE.CylinderGeometry(.025, .025, 2, 4);
    const U = B.units.map(u => {
      const side = u.u, sd = SIDE[side], g = new THREE.Group(); s.add(g);
      const n = u.n, cols2 = u.k === 'hero' ? 1 : Math.ceil(Math.sqrt(n * (u.k === 'inf' ? 2.2 : 1.6))), sp = u.k === 'inf' ? .75 : 1.25;
      const off = []; for (let k = 0; k < n; k++) { const r = Math.floor(k / cols2), c = k % cols2; off.push([(c - (cols2 - 1) / 2) * sp + (Math.random() - .5) * .25, (r - Math.ceil(n / cols2) / 2) * sp * 1.1 + (Math.random() - .5) * .25]); }
      const body = new THREE.InstancedMesh(u.k === 'inf' ? footG : riderG, new THREE.MeshStandardMaterial({ color: col(sd.c), roughness: .6 }), n), head = new THREE.InstancedMesh(headG, mat('#e0b48c'), n);
      const horse = u.k === 'inf' ? null : new THREE.InstancedMesh(horseG, mat(u.k === 'hero' ? '#f5f1e6' : '#6b4a2f'), n), spear = new THREE.InstancedMesh(spearG, mat('#7a6a55'), n);
      [body, head, horse, spear].forEach(m => { if (m) { m.castShadow = true; m.frustumCulled = false; g.add(m); } });   // men move far from where the mesh began: never cull
      if (u.k === 'hero') { body.material.color.set(side === 'a' ? '#d4a017' : '#7b1e3a'); body.material.metalness = .5; body.material.roughness = .3; }
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 4.5, 6), mat('#4a3b2a')); pole.position.y = 2.6; g.add(pole);
      const ban = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.1, 10, 3), new THREE.MeshStandardMaterial({ color: col(u.k === 'hero' ? '#f2c94c' : sd.c), side: THREE.DoubleSide, roughness: .6 })); ban.position.set(.95, 4.2, 0); g.add(ban); ban.userData.p0 = ban.geometry.attributes.position.array.slice();
      const x = { u, g, body, head, horse, spear, ban, off, n, cur: null, side, alive: 1, fall: 0, x: 0, z: 0, r: 0, mode: '' };
      x.L = lab(`<i style="background:${sd.c}"></i>${esc(tx(u.t))}`, () => new THREE.Vector3(x.x, H(x.x, x.z) + 6.5 + g.position.y, x.z), 'unit ' + side);
      return x;
    });
    const Mx = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), Vv = new THREE.Vector3(), S1 = new THREE.Vector3(1, 1, 1);
    function place(x, t) { // draw every man of unit x
      const ry = x.r * Math.PI / 180, cs = Math.cos(ry), sn = Math.sin(ry), circ = x.mode === 'circle', alive = x.mode === 'fall' ? (x.alive > .5 ? 1 : 0) : Math.max(1, Math.round(x.n * x.alive));
      for (let k = 0; k < x.n; k++) {
        let px, pz, rot = ry; const [ox, oz] = x.off[k];
        if (circ) { const R = 8 + (k % 3) * 1.3, a = t * .5 + k / x.n * 6.2832 + (x.u.k === 'arch' ? .35 : 0); px = x.x + Math.cos(a) * R; pz = x.z + Math.sin(a) * R; rot = -a; }
        else if (x.mode === 'rout') { px = x.x + ox * (1 + x.fall * 1.6) + Math.sin(k * 7.1) * x.fall * 4; pz = x.z + oz * (1 + x.fall * 1.6) + Math.cos(k * 3.7) * x.fall * 4; rot = ry + Math.sin(k) * x.fall; }
        else { px = x.x + ox * cs + oz * sn; pz = x.z - ox * sn + oz * cs; }
        const dead = k >= alive, bob = x.moving && !dead ? Math.abs(Math.sin(t * 9 + k)) * .12 : 0, y = H(px, pz), hs = x.u.k === 'hero' ? 1.5 : 1;
        if (dead) { // the fallen lie on their side where they fell
          Q.setFromEuler(E.set(0, rot, 1.45));
          if (x.horse) { Mx.compose(Vv.set(px, y + .3, pz), Q, S1.set(1, 1, 1)); x.horse.setMatrixAt(k, Mx); }
          Mx.compose(Vv.set(px + .55, y + .2, pz + .2), Q, S1.set(1, 1, 1)); x.body.setMatrixAt(k, Mx);
          Mx.compose(Vv.set(px + 1.05, y + .18, pz + .2), Q, S1.set(1, 1, 1)); x.head.setMatrixAt(k, Mx);
          Mx.compose(Vv.set(px, y + .06, pz - .4), Q.setFromEuler(E.set(Math.PI / 2, rot + .7, 0)), S1.set(1, 1, 1)); x.spear.setMatrixAt(k, Mx);
          continue; }
        const sink = 0; Q.setFromEuler(E.set(0, rot, 0));
        if (x.horse) { Mx.compose(Vv.set(px, y + .55 + bob + sink, pz), Q, S1.set(hs, hs, hs)); x.horse.setMatrixAt(k, Mx); }
        const by = y + (x.horse ? 1.25 : .6) + bob + sink; Mx.compose(Vv.set(px, by, pz), Q, S1.set(hs, hs, hs)); x.body.setMatrixAt(k, Mx);
        Mx.compose(Vv.set(px, by + .62 * hs, pz), Q, S1.set(hs, hs, hs)); x.head.setMatrixAt(k, Mx);
        Mx.compose(Vv.set(px + .3, by + .4, pz), Q, S1.set(1, dead ? .01 : 1, 1)); x.spear.setMatrixAt(k, Mx);
      }
      [x.body, x.head, x.horse, x.spear].forEach(m => { if (m) m.instanceMatrix.needsUpdate = true; });
      x.g.children.slice(-2).forEach(c => { c.position.x = x.x + (c.geometry.type === 'PlaneGeometry' ? .95 : 0); c.position.z = x.z; c.position.y = H(x.x, x.z) + (c.geometry.type === 'PlaneGeometry' ? 4.2 : 2.6); });
    }
    // arrows on the ground, and arrow volleys in the air
    let AR = [], VO = [];
    function groundArrow(side, x1, z1, x2, z2, delay) {
      const pts = []; for (let k = 0; k <= 30; k++) { const t = k / 30, x = x1 + (x2 - x1) * t, z = z1 + (z2 - z1) * t + Math.sin(t * Math.PI) * (x2 - x1) * .08; pts.push(new THREE.Vector3(x, H(x, z) + .35, z)); }
      const cur = new THREE.CatmullRomCurve3(pts), c = SIDE[side].c, m = new THREE.Mesh(ribbon(cur, .9, 60), new THREE.MeshBasicMaterial({ color: col(c), transparent: true, opacity: .85, side: THREE.DoubleSide }));
      const head = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.2, 3), new THREE.MeshBasicMaterial({ color: col(c) })); head.rotation.x = Math.PI / 2;
      const end = pts[pts.length - 1], dir = end.clone().sub(pts[pts.length - 3]).normalize(); head.position.copy(end); head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      s.add(m); s.add(head); head.visible = false; const n = m.geometry.index.count; m.geometry.setDrawRange(0, 0);
      tween(900, k => { m.geometry.setDrawRange(0, Math.floor(n * k / 6) * 6); head.visible = k > .95; }, delay);
      return [m, head];
    }
    let step = -1;
    function go(i, dur = 1600) {
      const prev = step; step = i;
      U.forEach(x => {
        const a = x.u.at[i], vis = !!a; x.L.on = vis;
        if (!vis) { x.g.visible = false; x.cur = null; return; }
        const [tx2, tz2, tr, mode = ''] = a, was = x.g.visible ? [x.x, x.z, x.r] : [tx2 + (x.side === 'a' ? 10 : -10), tz2, tr];
        x.g.visible = true; x.mode = mode === 'swap' ? '' : mode; const a0 = x.alive, a1 = mode === 'thin' ? (x.u.k === 'hero' ? 1 : .18) : mode === 'fall' ? 0 : mode === 'rout' ? .6 : 1;
        const f0 = x.fall, f1 = mode === 'rout' ? 1 : 0;
        // the Tatars change sides at Ankara: their colour turns
        const sideNow = mode === 'swap' ? 'a' : x.u.u, c0 = x.body.material.color.clone(), c1 = col(x.u.k === 'hero' ? (sideNow === 'a' ? '#d4a017' : '#7b1e3a') : SIDE[sideNow].c);
        x.moving = true; const leap = mode === 'leap', fall = mode === 'fall';
        tween(dur, k => { x.x = was[0] + (tx2 - was[0]) * k; x.z = was[1] + (tz2 - was[1]) * k; let dr = ((tr - was[2] + 540) % 360) - 180; x.r = was[2] + dr * Math.min(1, k * 2);
          x.alive = a0 + (a1 - a0) * k; x.fall = f0 + (f1 - f0) * k; x.body.material.color.lerpColors(c0, c1, k); x.ban.material.color.lerpColors(c0, c1, k);
          if (leap) x.g.position.y = Math.sin(Math.min(1, k * 2.2) * Math.PI) * 6 - (k > .45 ? 1.2 : 0);
          if (fall) x.g.position.y = -k * 1.2; }, 0, () => { x.moving = false; x.g.position.y = leap ? 0 : x.g.position.y; });
        x.L.e.classList.toggle('swap', mode === 'swap');
      });
      AR.forEach(m => s.remove(m)); AR = []; (B.arrows[i] || []).forEach(([sd, x1, z1, x2, z2], k) => AR.push(...groundArrow(sd, x1, z1, x2, z2, 400 + k * 250)));
      VO = []; U.forEach(x => { const a = x.u.at[i]; if (!a) return; const shoot = x.u.k === 'arch' || (a[3] === 'circle'); if (shoot) { const foe = U.filter(y => y.side !== x.side && y.u.at[i] && y.u.k !== 'hero'); if (foe.length) VO.push([x, foe]); } });
      const P2 = []; U.forEach(x => { const a = x.u.at[i]; if (a) P2.push([a[0], a[1]]); }); if (B.city && i < 2) P2.push([B.city[0], B.city[1]]);
      (B.arrows[i] || []).forEach(a => { P2.push([a[1], a[2]], [a[3], a[4]]); });
      const xs = P2.map(p => p[0]), zs = P2.map(p => p[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2;
      const r = (Math.max(22, (Math.max(...xs) - Math.min(...xs)) * .62, (Math.max(...zs) - Math.min(...zs)) * .9) + 8) * Math.max(1, Math.min(2.2, 1.45 / cam.aspect));   // a tall phone screen: step back
      camAt(new THREE.Vector3(cx - r * .3, r * 1.05, cz + r * 1.25), new THREE.Vector3(cx, 0, cz), prev < 0 ? 0 : dur);
    }
    // volleys: little arrows flying in arcs from the archers to the nearest enemy
    const vg = new THREE.CylinderGeometry(.03, .03, .9, 4); vg.rotateZ(Math.PI / 2); const vm = new THREE.InstancedMesh(vg, new THREE.MeshBasicMaterial({ color: 0x222222 }), 160); vm.count = 0; vm.frustumCulled = false; s.add(vm);
    function tick(t) {
      U.forEach(x => { if (x.g.visible) place(x, t); const pa2 = x.ban.geometry.attributes.position, p0 = x.ban.userData.p0; for (let j = 0; j < pa2.count; j++) { const xx = p0[j * 3] + .9; pa2.array[j * 3 + 2] = Math.sin(xx * 3 - t * 5) * .1 * xx; } pa2.needsUpdate = true; });
      waters.forEach(w => { w.material.color.setHSL(.57, .48, .44 + Math.sin(t * 1.3) * .02); });
      let c = 0; for (const [x, foe] of VO) { for (let k = 0; k < 14 && c < 160; k++, c++) { const f = foe[k % foe.length], ph = (t * .7 + k / 14) % 1;
        const sx = x.mode === 'circle' ? x.x + Math.cos(t * .55 + k) * 9 : x.x, sz2 = x.mode === 'circle' ? x.z + Math.sin(t * .55 + k) * 9 : x.z, ex = f.x + Math.sin(k * 5) * 2, ez = f.z + Math.cos(k * 3) * 2;
        const px = sx + (ex - sx) * ph, pz = sz2 + (ez - sz2) * ph, py = H(px, pz) + 2 + Math.sin(ph * Math.PI) * 7;
        Mx.compose(Vv.set(px, py, pz), Q.setFromEuler(E.set(0, -Math.atan2(ez - sz2, ex - sx), Math.cos(ph * Math.PI) * .8)), S1.set(1, 1, 1)); vm.setMatrixAt(c, Mx); } }
      vm.count = c; vm.instanceMatrix.needsUpdate = true;
    }
    return { s, go, tick, n: sc.st.length, flat: i => batSVG(sc, i), min: 10, far: 400 };
  }
  // the 2D battle: a staff map seen from above, units as blocks with the usual symbols, arrows for the moves
  function batSVG(sc, i) {
    const B = BATS[sc.b]; if (!B) return { html: '' };
    const X = x => x * 8, Z = z => z * 8, bg = B.terr === 'desert' ? '#ead2a2' : B.terr === 'plain' ? '#d9d6a0' : '#c7d3a4';
    let g = `<rect x="-560" y="-400" width="1120" height="800" fill="${bg}"/>`;
    const rv = B.river || B.stream; if (rv) g += `<path class="wt" style="stroke-width:${B.stream ? 14 : 56}" d="M${rv.map(p => X(p[0]) + ' ' + Z(p[1])).join('L')}"/>`;
    if (B.terr === 'bank') g += `<line x1="${X(B.cliff)}" x2="${X(B.cliff)}" y1="-400" y2="400" class="cl"/>`;
    if (B.city) g += `<g transform="translate(${X(B.city[0])} ${Z(B.city[1])})"><circle r="58" class="ct"/><text y="80" class="pt">🏰 ${esc(tx(B.city[2]))}</text></g>`;
    if (B.thicket) { const [[x0, z0], [x1, z1]] = B.thicket; g += `<rect x="${X(x0)}" y="${Z(z0)}" width="${X(x1 - x0)}" height="${Z(z1 - z0)}" rx="20" class="th"/>`; }
    const ar = (B.arrows[i] || []).map(([sd, x1, z1, x2, z2], k) => `<path class="ma ${sd}" style="animation-delay:${.3 + k * .2}s" pathLength="1" marker-end="url(#ah${sd})" d="M${X(x1)} ${Z(z1)}Q${(X(x1) + X(x2)) / 2} ${(Z(z1) + Z(z2)) / 2 + (X(x2) - X(x1)) * .08} ${X(x2)} ${Z(z2)}"/>`).join('');
    const un = B.units.map(u => { const a = u.at[i]; if (!a) return ''; const [x, z, r, m = ''] = a, sd = m === 'swap' ? 'a' : u.u, hero = u.k === 'hero', w = hero ? 30 : 70, h = hero ? 30 : 40;
      const sym = hero ? `<text class="hs" y="9">★</text>` : u.k === 'inf' ? `<path d="M-${w / 2} -${h / 2}L${w / 2} ${h / 2}M${w / 2} -${h / 2}L-${w / 2} ${h / 2}"/>` : u.k === 'arch' ? `<path d="M${w / 2} -${h / 2}L-${w / 2} ${h / 2}"/><path d="M-12 0a12 12 0 0 1 24 0"/>` : `<path d="M${w / 2} -${h / 2}L-${w / 2} ${h / 2}"/>`;
      const cls = `un ${sd}${m === 'rout' ? ' rout' : ''}${m === 'thin' || m === 'fall' ? ' thin' : ''}`;
      return `<g class="${cls}" style="transform:translate(${X(x)}px,${Z(z)}px)"><g style="transform:rotate(${90 - r}deg)">${m === 'circle' ? `<circle r="70" class="orb"/>` : ''}<rect x="-${w / 2}" y="-${h / 2}" width="${w}" height="${h}" rx="4"/>${sym}</g><text class="ul" y="${hero ? -h / 2 - 10 : h / 2 + 22}">${esc(tx(u.t))}</text></g>`; }).join('');
    const defs = `<defs>${['a', 'b'].map(sd => `<marker id="ah${sd}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${SIDE[sd].c}"/></marker>`).join('')}</defs>`;
    const P2 = []; B.units.forEach(u => u.at.forEach(a => { if (a) P2.push([a[0], a[1]]); })); if (B.city) P2.push([B.city[0], B.city[1]]);
    const xs = P2.map(p => p[0]), zs = P2.map(p => p[1]), x0 = X(Math.min(...xs)) - 110, x1 = X(Math.max(...xs)) + 110, z0 = Z(Math.min(...zs)) - 90, z1 = Z(Math.max(...zs)) + 110;
    return { html: `<svg class="bat" viewBox="${x0} ${z0} ${x1 - x0} ${z1 - z0}" preserveAspectRatio="xMidYMid meet">${defs}${g}${ar}${un}</svg>`, keep: 'bat:' + sc.b };
  }
  // ---------------------------------------------------------------------------------------------------- the stage API
  const MAKE = { map: mapScene, tl: tlScene, sch: schScene, bars: barScene, parl: parlScene, bat: batScene };
  let cur = -1;
  function draw2D(i) {
    if (!flat || !SC) return; const out = SC.flat(i);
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
    box = el; box.__sc = sc; stop(); tw = []; LB = []; cur = -1;
    if (scene) scene.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) [].concat(m.material).forEach(x => { if (x.map) x.map.dispose(); x.dispose(); }); });
    box.querySelectorAll('.h3d,.hls,.h2d').forEach(e => e.remove());
    box.appendChild(CV); ov = document.createElement('div'); ov.className = 'hls'; box.appendChild(ov); flat = document.createElement('div'); flat.className = 'h2d'; box.appendChild(flat);
    cam = new THREE.PerspectiveCamera(40, 1.6, .1, 1000); if (ctl) ctl.dispose(); ctl = new OrbitControls(cam, CV); ctl.enableDamping = true; ctl.dampingFactor = .08; ctl.maxPolarAngle = Math.PI * .49;
    const mk = MAKE[sc.k] || schScene; SC = mk(sc); SC.view = sc.view; scene = SC.s; cam.far = SC.far || 600; ctl.minDistance = SC.min || 4; ctl.maxDistance = (SC.far || 600) * .6;
    if (sc.view === 'globe') ctl.maxPolarAngle = Math.PI;
    cam.position.set(0, 40, 60); size(); if (RO) { RO.disconnect(); RO.observe(box); }
    api.go(0, 0); last = 0; raf = requestAnimationFrame(frame);
  }
  const api = {
    mount, get n() { return SC ? SC.n : 0; }, get i() { return cur; },
    go(i, dur) { if (!SC) return; i = clamp(i, 0, SC.n - 1); cur = i; SC.go(i, dur == null ? 1500 : dur); draw2D(i); if (o.onStep) o.onStep(i, SC.n); },
    relabel() { if (SC && box) { const sc = box.__sc; if (sc) { const i = cur; mount(box, sc); api.go(i, 0); } } },
    stop
  };
  api.dbg = () => ({ cam, ctl, scene, R });
  return api;
}
