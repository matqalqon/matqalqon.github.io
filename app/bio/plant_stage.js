// The biology explorer's 3D drawings (owner, 2026-12-21: "Botanika with 2-3D animations and designs"). One three.js canvas,
// moved into the drawing pane of the open topic. Every scene is built in code from simple shapes (no model files), animated
// in a loop that follows the topic's theory, and labelled: each label is pinned to its part and follows it as the scene turns.
// The build inlines this file into biology.html's module script (/*PSTAGE*/), where THREE and OrbitControls are imported.
// plantStage(lab, opt) : lab(key) gives a label's text in the current language (content/bio/course.py LAB).
// opt.load(name) -> Promise of a real plant model (a glTF scene, content/bio/plants3d.py); opt.env: an environment map for it;
// opt.name(name) its plant name; opt.wait() the "loading" text. showReal(box, name, labels, turn) shows one ("Haqiqiy" view).
function plantStage(lab, opt = {}) {
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0 }, o));
  const T = (c, op, o = {}) => M(c, Object.assign({ transparent: true, opacity: op, depthWrite: false }, o));
  const mesh = (g, m) => new THREE.Mesh(g, m);
  const sph = (r, m, seg = 20) => mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg * 0.75 | 0)), m);
  const cyl = (r1, r2, h, m, seg = 18, open = false) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg, 1, open), m);
  const cap = (r, h, m) => mesh(new THREE.CapsuleGeometry(r, h, 6, 12), m);
  const tube = (pts, r, m, seg = 40) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, 8), m);
  const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
  const put = (p, o) => { p.add(o); return o; };   // adds o to p and returns o (p.add returns p)
  const loop = (t, p) => (t % p) / p;
  const seg = (u, a, b) => Math.min(1, Math.max(0, (u - a) / (b - a)));
  const ease = u => u * u * (3 - 2 * u);
  const rnd = (() => { let s = 7; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();
  const lines = (m) => { const g = new THREE.BufferGeometry(); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: m, transparent: true, opacity: 0.7 })); return l; };
  const setLines = (l, pairs) => { const a = new Float32Array(pairs.length * 3); pairs.forEach((p, i) => a.set([p.x, p.y, p.z], i * 3)); l.geometry.setAttribute('position', new THREE.BufferAttribute(a, 3)); l.geometry.computeBoundingSphere(); };
  // a flat leaf blade: an ellipse bent a little, with its veins drawn on it
  const blade = (w, h, col, veins) => {
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(w, h * 0.25, w * 0.8, h * 0.8, 0, h); sh.bezierCurveTo(-w * 0.8, h * 0.8, -w, h * 0.25, 0, 0);
    const g = new THREE.Group(), m = mesh(new THREE.ShapeGeometry(sh, 16), M(col, { side: THREE.DoubleSide })); g.add(m);
    if (veins) { const l = lines('#2f6b2a'); const p = [];
      if (veins === 'par') for (let k = -2; k <= 2; k++) { for (let i = 0; i < 8; i++) { const y0 = h * i / 8, y1 = h * (i + 1) / 8, f = y => Math.sin(Math.PI * y / h) * k * w * 0.18; p.push(V3(f(y0), y0, 0.002), V3(f(y1), y1, 0.002)); } }
      else { p.push(V3(0, 0, 0.002), V3(0, h * 0.95, 0.002)); for (let i = 1; i < 6; i++) { const y = h * i / 6.5, x = w * 0.55 * Math.sin(Math.PI * y / h); p.push(V3(0, y, 0.002), V3(x, y + h * 0.1, 0.002), V3(0, y, 0.002), V3(-x, y + h * 0.1, 0.002)); } }
      setLines(l, p); g.add(l); }
    return g;
  };
  // ---------------------------------------------------------------- the scenes: SC[key](S, A) -> update(t); A(labelKey, object or point)
  const SC = {
    cell(S, A) {
      const wall = mesh(new THREE.BoxGeometry(2.4, 1.5, 1.3), T('#7cc36b', 0.18)); S.add(wall);
      const ed = new THREE.LineSegments(new THREE.EdgesGeometry(wall.geometry), new THREE.LineBasicMaterial({ color: '#3f8f35' })); S.add(ed);
      const mem = mesh(new THREE.BoxGeometry(2.28, 1.38, 1.18), T('#d9f2c8', 0.16)); S.add(mem);
      const vac = at(sph(1, T('#8fc9ff', 0.45, { roughness: 0.1 })), 0.25, -0.02, 0); vac.scale.set(0.78, 0.5, 0.4); S.add(vac);
      const nuc = at(sph(0.24, M('#8e6bbf')), -0.78, 0.25, 0.15); S.add(nuc); nuc.add(at(sph(0.09, M('#5b3e86')), 0.06, 0.05, 0.14));
      const chl = []; for (let i = 0; i < 16; i++) { const c = sph(1, M('#3e9b3a', { roughness: 0.4 }), 14); c.scale.set(0.11, 0.055, 0.075); S.add(c); chl.push({ c, a: i / 16 * Math.PI * 2, z: (rnd() - 0.5) * 0.8 }); }
      const mit = []; for (let i = 0; i < 5; i++) { const m = cap(0.04, 0.12, M('#e9893a')); m.rotation.z = rnd() * 3; S.add(m); mit.push({ m, a: rnd() * 6.3, z: (rnd() - 0.5) * 0.7 }); }
      A('wall', V3(1.2, 0.75, 0.65)); A('memb', V3(1.14, -0.69, 0.59)); A('vac', vac); A('nuc', nuc); A('chl', chl[3].c); A('mito', mit[0].m); A('cyto', V3(-0.9, -0.5, 0.4));
      return t => { chl.forEach((o, i) => { const a = o.a + t * 0.35; o.c.position.set(0.98 * Math.cos(a) + 0.05, 0.56 * Math.sin(a), o.z); o.c.rotation.z = a; });
        mit.forEach(o => { const a = o.a - t * 0.2; o.m.position.set(0.9 * Math.cos(a), 0.5 * Math.sin(a), o.z); }); nuc.rotation.y = t * 0.3; };
    },
    acell(S, A) {
      const mem = sph(1, T('#f6b8c4', 0.28, { roughness: 0.2 }), 40); mem.scale.set(1.35, 0.95, 0.85); S.add(mem);
      const nuc = sph(0.33, M('#7f5bb5')); S.add(nuc); nuc.add(at(sph(0.12, M('#4c3277')), 0.08, 0.06, 0.24));
      const er = new THREE.Group(); for (let i = 0; i < 4; i++) { const tr = mesh(new THREE.TorusGeometry(0.42 + i * 0.07, 0.018, 8, 40, Math.PI * 1.1), M('#d77fa1')); tr.rotation.z = 0.4; er.add(tr); } S.add(er);
      const golgi = new THREE.Group(); for (let i = 0; i < 5; i++) { const d = cyl(0.22 - i * 0.02, 0.22 - i * 0.02, 0.025, M('#f2c14e')); d.position.y = i * 0.05; d.scale.z = 0.5; golgi.add(d); } at(golgi, 0.7, 0.15, 0.1); golgi.rotation.z = -0.5; S.add(golgi);
      const lys = []; for (let i = 0; i < 4; i++) { const l = sph(0.06, M('#9b5de5')); S.add(l); lys.push({ l, a: rnd() * 6.3 }); }
      const cen = new THREE.Group(); const c1 = cyl(0.03, 0.03, 0.14, M('#2a9d8f')), c2 = c1.clone(); c2.rotation.z = Math.PI / 2; cen.add(c1, c2); at(cen, -0.55, -0.45, 0.2); S.add(cen);
      const mit = []; for (let i = 0; i < 5; i++) { const m = cap(0.05, 0.16, M('#e9893a')); S.add(m); mit.push({ m, a: i * 1.25 }); }
      A('memb', V3(1.3, 0.3, 0.3)); A('nuc', nuc); A('er', V3(-0.2, 0.5, 0.1)); A('golgi', golgi); A('lyso', lys[0].l); A('centr', cen); A('mito', mit[1].m); A('cyto', V3(0.3, -0.6, 0.4));
      return t => { mem.scale.set(1.35 + 0.02 * Math.sin(t * 1.3), 0.95 + 0.02 * Math.cos(t * 1.1), 0.85);
        lys.forEach((o, i) => o.l.position.set(0.85 * Math.cos(o.a + t * 0.25), 0.5 * Math.sin(o.a + t * 0.25), 0.25));
        mit.forEach(o => { const a = o.a + t * 0.15; o.m.position.set(0.95 * Math.cos(a), 0.62 * Math.sin(a), -0.15); o.m.rotation.z = a; }); };
    },
    mitosis(S, A) { return divide(S, A, false); },
    meiosis(S, A) { return divide(S, A, true); },
    tissue(S, A) {
      const g = new THREE.Group(); S.add(g);
      const ep = M('#cdeac0'), xs = [-1.05, -0.75, -0.45, -0.15, 0.15, 0.45, 0.75, 1.05];
      xs.forEach((x, i) => [-0.3, 0, 0.3].forEach(z => { if (i === 3 && z === 0 || i === 4 && z === 0) return; g.add(at(mesh(new THREE.BoxGeometry(0.29, 0.14, 0.29), ep), x, 0.62, z)); }));
      const gc = [-1, 1].map(s => { const c = mesh(new THREE.TorusGeometry(0.11, 0.05, 10, 20, Math.PI), M('#5cb85c')); c.rotation.set(Math.PI / 2, 0, s > 0 ? 0 : Math.PI); c.position.set(0, 0.64, 0); g.add(c); return c; });
      const cut = mesh(new THREE.BoxGeometry(2.45, 0.03, 0.92), T('#b6e3a8', 0.5)); at(cut, 0, 0.7, 0); g.add(cut);
      const pm = M('#e8f5d0'); for (let i = 0; i < 7; i++) for (let k = 0; k < 2; k++) for (let z = -1; z <= 1; z++) g.add(at(sph(0.13, pm, 14), -0.9 + i * 0.3 + (k % 2) * 0.12, 0.38 - k * 0.24, z * 0.3));
      const cm = M('#bfe08a'); for (let i = 0; i < 3; i++) for (let z = -1; z <= 1; z++) { const b = mesh(new THREE.BoxGeometry(0.24, 0.22, 0.24), cm); at(b, -1.05 + i * 0.26 * 0, -0.15 - i * 0.24, z * 0.3); g.add(b);
        const e = new THREE.LineSegments(new THREE.EdgesGeometry(b.geometry), new THREE.LineBasicMaterial({ color: '#6c8f2e' })); e.position.copy(b.position); g.add(e); }
      const sm = M('#c9a46a', { roughness: 0.8 }); for (let i = 0; i < 9; i++) put(g, at(cyl(0.05, 0.05, 0.75, sm, 10), 0.35 + (i % 3) * 0.12, -0.4, -0.15 + (i / 3 | 0) * 0.12)).rotation.z = Math.PI / 2;
      const mer = []; const mm = M('#f0a6b5'); for (let i = 0; i < 10; i++) for (let z = -1; z <= 1; z++) { const c = mesh(new THREE.BoxGeometry(0.11, 0.11, 0.11), mm); at(c, -0.5 + i * 0.12, -0.78, z * 0.12); g.add(c); mer.push(c); }
      A('epi', V3(-0.9, 0.7, 0.3)); A('stoma', V3(0, 0.72, 0)); A('guard', gc[1]); A('par', V3(0.6, 0.3, 0.3)); A('coll', V3(-1.05, -0.4, 0.3)); A('scl', V3(0.6, -0.4, 0.2)); A('mer', V3(0, -0.8, 0.15));
      return t => { const o = 0.5 + 0.5 * Math.sin(t * 0.9); gc[0].position.z = -0.03 - 0.05 * o; gc[1].position.z = 0.03 + 0.05 * o;
        mer.forEach((c, i) => c.scale.setScalar(0.85 + 0.15 * Math.sin(t * 3 + i))); };
    },
    xylem(S, A) {
      const H = 2.6, up = [], dn = [];
      [-0.75, -0.45, -0.15].forEach((x, i) => { const v = cyl(0.12, 0.12, H, T('#e3c48c', 0.35, { side: THREE.DoubleSide }), 20, true); at(v, x, 0, 0); S.add(v);
        for (let k = 0; k < 13; k++) put(S, at(mesh(new THREE.TorusGeometry(0.12, 0.012, 6, 24), M('#a8743a')), x, -H / 2 + 0.1 + k * 0.2, 0)).rotation.x = Math.PI / 2;
        for (let k = 0; k < 6; k++) { const d = sph(0.035, M('#3a86ff', { emissive: '#1d4ed8', emissiveIntensity: 0.3 }), 10); S.add(d); up.push({ d, x, o: k / 6 + i * 0.1 }); } });
      const plates = []; [0.35, 0.7].forEach((x, i) => { S.add(at(cyl(0.11, 0.11, H, T('#9ed27a', 0.35, { side: THREE.DoubleSide }), 20, true), x, 0, 0));
        for (let k = 0; k < 4; k++) { const p = cyl(0.11, 0.11, 0.015, M('#4f8a2b')); at(p, x, -H / 2 + 0.3 + k * 0.65, 0); S.add(p); plates.push(p); }
        const cc = cyl(0.04, 0.04, H, M('#c7e9a8'), 10); at(cc, x + 0.16, 0, 0); S.add(cc); for (let k = 0; k < 4; k++) S.add(at(sph(0.03, M('#6a4c93'), 8), x + 0.16, -H / 2 + 0.6 + k * 0.65, 0.03));
        for (let k = 0; k < 5; k++) { const s = mesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), M('#ffb703', { emissive: '#fb8500', emissiveIntensity: 0.3 })); S.add(s); dn.push({ s, x, o: k / 5 + i * 0.1 }); } });
      A('xyl', V3(-0.45, 1.2, 0.12)); A('phl', V3(0.52, 1.2, 0.12)); A('sieve', plates[1]); A('comp', V3(0.51, -0.3, 0.05));
      S.userData.cam = { pos: [1.6, 0.4, 4.4], target: [0, 0, 0] };
      return t => { up.forEach(o => { const u = loop(t * 0.25 + o.o, 1); o.d.position.set(o.x, -H / 2 + H * u, 0); });
        dn.forEach(o => { const u = loop(t * 0.18 + o.o, 1); o.s.position.set(o.x, H / 2 - H * u, 0); o.s.rotation.y = t; }); };
    },
    root(S, A) {
      const prof = []; for (let i = 0; i <= 30; i++) { const y = -1.3 + i * 0.09; prof.push(new THREE.Vector2(Math.min(0.24, 0.05 + 0.6 * Math.sqrt(Math.max(0, y + 1.3)) * 0.3), y)); }
      const zones = [[-1.3, -1.05, '#c48b5a'], [-1.05, -0.7, '#f2a7b8'], [-0.7, -0.2, '#f6e7c8'], [-0.2, 0.55, '#efe3c2'], [0.55, 1.4, '#d9c39c']];
      const root = new THREE.Group(); S.add(root);
      zones.forEach(([a, b, c]) => { const p = prof.filter(v => v.y >= a - 0.001 && v.y <= b + 0.001); if (p.length > 1) root.add(mesh(new THREE.LatheGeometry(p, 28), M(c, { side: THREE.DoubleSide }))); });
      const hairs = []; for (let i = 0; i < 70; i++) { const y = -0.15 + rnd() * 0.65, a = rnd() * 6.3, l = 0.25 + rnd() * 0.3; const h = cyl(0.008, 0.008, l, M('#fff8e6'), 5); h.position.set(Math.cos(a) * (0.24 + l / 2), y, Math.sin(a) * (0.24 + l / 2)); h.rotation.set(0, -a, Math.PI / 2); root.add(h); hairs.push(h); }
      root.add(tube([V3(0.2, 0.9, 0), V3(0.5, 0.8, 0.1), V3(0.85, 0.55, 0.15)], 0.05, M('#d9c39c'), 20));
      const W = []; for (let i = 0; i < 18; i++) { const d = sph(0.025, M('#3a86ff', { emissive: '#1d4ed8', emissiveIntensity: 0.3 }), 8); S.add(d); W.push({ d, a: rnd() * 6.3, y: -0.1 + rnd() * 0.55, o: rnd() }); }
      A('cap', V3(0.08, -1.25, 0.08)); A('zdiv', V3(0.2, -0.88, 0.1)); A('zel', V3(0.24, -0.45, 0.1)); A('zabs', hairs[5]); A('zcon', V3(0.24, 1.0, 0.1));
      S.userData.cam = { pos: [1.4, 0.3, 4.2], target: [0, -0.1, 0] };
      return t => { W.forEach(o => { const u = loop(t * 0.4 + o.o, 1), r = 0.75 - 0.75 * u; o.d.position.set(Math.cos(o.a) * r, o.y + (u > 0.7 ? (u - 0.7) * 2 : 0), Math.sin(o.a) * r); o.d.visible = u < 0.95; });
        root.position.y = -0.04 * Math.sin(t * 0.5); };
    },
    stem(S, A) {
      const L = [[0.95, 1.1, '#7a5230', 'bark'], [0.82, 1.3, '#a8c27a', 'bast'], [0.76, 1.38, '#3fbf5f', 'camb'], [0.72, 1.6, '#f1d9a0', 'wood'], [0.2, 1.85, '#fff4dc', 'pith']];
      const parts = {}; L.forEach(([r, h, c, k]) => { const m = cyl(r, r, h, M(c, k === 'camb' ? { emissive: '#1f9d45', emissiveIntensity: 0.25 } : {}), 48); m.position.y = h / 2 - 0.8; S.add(m); parts[k] = m; });
      const top = 1.6 - 0.8; for (let i = 1; i <= 5; i++) { const ring = mesh(new THREE.TorusGeometry(0.2 + i * 0.1, 0.006, 6, 64), M('#b98b4a')); ring.rotation.x = Math.PI / 2; ring.position.y = top + 0.003; S.add(ring); }
      const W = [], Sg = []; for (let i = 0; i < 16; i++) { const d = sph(0.028, M('#3a86ff', { emissive: '#1d4ed8', emissiveIntensity: 0.3 }), 8); S.add(d); W.push({ d, a: i / 16 * 6.3, o: rnd() }); }
      for (let i = 0; i < 12; i++) { const s = mesh(new THREE.BoxGeometry(0.04, 0.04, 0.04), M('#ffb703', { emissive: '#fb8500', emissiveIntensity: 0.3 })); S.add(s); Sg.push({ s, a: i / 12 * 6.3 + 0.2, o: rnd() }); }
      A('bark', V3(0.95, -0.2, 0.2)); A('bast', V3(0.6, 0.5, 0.55)); A('camb', parts.camb.position.clone().setY(0.58).setX(0.76 * 0.7).setZ(0.76 * 0.7)); A('wood', V3(0.3, top, 0.55)); A('pith', V3(0, 1.05, 0)); A('rings', V3(-0.45, top, -0.2));
      S.userData.cam = { pos: [2.2, 2.2, 3.2], target: [0, 0.1, 0] };
      return t => { W.forEach(o => { const u = loop(t * 0.3 + o.o, 1); o.d.position.set(Math.cos(o.a) * 0.735, -0.8 + 1.6 * u, Math.sin(o.a) * 0.735); });
        Sg.forEach(o => { const u = loop(t * 0.22 + o.o, 1); o.s.position.set(Math.cos(o.a) * 0.835, 0.5 - 1.3 * u, Math.sin(o.a) * 0.835); });
        parts.camb.material.emissiveIntensity = 0.2 + 0.2 * Math.sin(t * 2); };
    },
    leaf(S, A) {
      const D = 0.9, g = new THREE.Group(); S.add(g);
      const epm = M('#d9f0c9'); for (let i = 0; i < 12; i++) { g.add(at(mesh(new THREE.BoxGeometry(0.22, 0.1, D), epm), -1.21 + i * 0.22, 0.62, 0)); }
      g.add(at(mesh(new THREE.BoxGeometry(2.65, 0.025, D + 0.02), T('#f6f3b0', 0.6)), 0, 0.685, 0));
      const pal = M('#5fae4f'); for (let i = 0; i < 16; i++) for (let z = -1; z <= 1; z++) g.add(at(cap(0.06, 0.26, pal), -1.2 + i * 0.16, 0.36, z * 0.28));
      for (let i = 0; i < 26; i++) put(g, at(sph(0.11, M('#9fd18a'), 12), -1.15 + rnd() * 2.3, -0.12 - rnd() * 0.3, (rnd() - 0.5) * 0.7)).scale.set(1, 0.8, 1);
      const vein = new THREE.Group(); vein.add(at(sph(0.14, M('#6aa9e9'), 16), 0, 0.03, 0), at(sph(0.14, M('#f5c26b'), 16), 0, -0.2, 0)); vein.children.forEach(c => c.scale.z = D / 0.28); at(vein, 0.75, -0.05, 0); g.add(vein);
      for (let i = 0; i < 12; i++) { if (i === 6 || i === 7) continue; g.add(at(mesh(new THREE.BoxGeometry(0.22, 0.09, D), epm), -1.21 + i * 0.22, -0.62, 0)); }
      const gcs = [-1, 1].map(s => put(g, at(cap(0.035, 0.1, M('#5cb85c')), 0.12 + s * 0.07, -0.62, 0))); gcs.forEach(c => c.rotation.x = Math.PI / 2);
      const rays = []; for (let i = 0; i < 5; i++) { const r = cyl(0.015, 0.015, 1.2, T('#ffd166', 0.6, { emissive: '#ffb703', emissiveIntensity: 0.6 }), 6); r.rotation.z = 0.35; at(r, -0.9 + i * 0.4, 1.35, 0); S.add(r); rays.push(r); }
      const gas = []; for (let i = 0; i < 10; i++) { const inn = i % 2 === 0, d = sph(0.035, M(inn ? '#8d99ae' : '#90e0ef', { emissive: inn ? '#000' : '#48cae4', emissiveIntensity: 0.3 }), 8); S.add(d); gas.push({ d, inn, o: i / 10 }); }
      A('upep', V3(-1.0, 0.68, 0.45)); A('pal', V3(-0.7, 0.4, 0.45)); A('spg', V3(-0.6, -0.25, 0.45)); A('vein', vein); A('stoma', V3(0.12, -0.66, 0.1)); A('co2', V3(-0.35, -1.05, 0)); A('o2', V3(0.55, -0.85, 0)); A('sun', rays[1]);
      S.userData.badge = '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂'; S.userData.cam = { pos: [1.2, 0.5, 4.2], target: [0, 0.05, 0] };
      return t => { rays.forEach((r, i) => r.material.opacity = 0.35 + 0.3 * Math.sin(t * 2 + i));
        gas.forEach(o => { const u = loop(t * 0.3 + o.o, 1); if (o.inn) o.d.position.set(0.12 + 0.1 * Math.sin(u * 9), -1.1 + 1.3 * u, 0); else o.d.position.set(0.12 + 0.3 * u, 0.15 - 1.3 * u, 0.05); o.d.visible = u < 0.97; });
        const op = 0.5 + 0.5 * Math.sin(t * 0.8); gcs[0].position.x = 0.12 - 0.05 - 0.03 * op; gcs[1].position.x = 0.12 + 0.05 + 0.03 * op; };
    },
    flower(S, A) {
      const g = new THREE.Group(); S.add(g); g.position.y = -0.6;
      g.add(at(cyl(0.05, 0.06, 0.9, M('#4e9a3a')), 0, -0.45, 0)); put(g, at(sph(0.16, M('#6fae4a'), 18), 0, 0, 0)).scale.y = 0.6;
      for (let i = 0; i < 5; i++) { const s = blade(0.13, 0.42, '#6fae4a'); s.rotation.set(0, i / 5 * 6.28 + 0.6, 0); s.children[0].rotation.x = -1.15; g.add(s); }
      const pets = []; for (let i = 0; i < 5; i++) { const pv = new THREE.Group(), p = blade(0.3, 0.85, '#f08cb2'); p.rotation.x = -0.85; pv.add(p); pv.rotation.y = i / 5 * 6.28; g.add(pv); pets.push(p); }
      const ov = at(sph(0.17, T('#b7e4a0', 0.55, { roughness: 0.2 }), 20), 0, 0.2, 0); ov.scale.y = 1.2; g.add(ov);
      const ovl = [0, 1, 2].map(i => put(g, at(sph(0.04, M('#fff1c1', { emissive: '#ffd166', emissiveIntensity: 0 }), 10), -0.06 + i * 0.06, 0.18 + (i % 2) * 0.05, 0)));
      const sty = at(cyl(0.025, 0.03, 0.55, M('#9ccc65')), 0, 0.6, 0); g.add(sty); const stg = at(sph(0.07, M('#7cb342'), 14), 0, 0.9, 0); stg.scale.y = 0.5; g.add(stg);
      const anth = []; for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + 0.3, x = Math.cos(a) * 0.22, z = Math.sin(a) * 0.22;
        const f = tube([V3(x * 0.4, 0.1, z * 0.4), V3(x, 0.45, z), V3(x * 1.2, 0.7, z * 1.2)], 0.012, M('#fff3c4'), 12); g.add(f); const an = at(sph(0.05, M('#ffc300'), 10), x * 1.2, 0.74, z * 1.2); an.scale.y = 1.6; g.add(an); anth.push(an); }
      const pol = []; for (let i = 0; i < 8; i++) { const p = sph(0.022, M('#ffd60a', { emissive: '#ffb703', emissiveIntensity: 0.4 }), 8); g.add(p); pol.push({ p, a: anth[i % 6], o: i / 8 }); }
      const curve = new THREE.CatmullRomCurve3([V3(0, 0.92, 0), V3(0.01, 0.7, 0.01), V3(-0.01, 0.45, 0), V3(0, 0.28, 0.02), V3(0, 0.22, 0)]);
      const tb = mesh(new THREE.TubeGeometry(curve, 40, 0.012, 6), M('#ff7b00', { emissive: '#ff7b00', emissiveIntensity: 0.4 })); g.add(tb);
      A('sep', V3(0.32, -0.1, 0.3)); A('pet', pets[1]); A('stam', anth[0]); A('stig', stg); A('sty', V3(0, 0.6, 0.03)); A('ova', ov); A('tube', V3(0.01, 0.45, 0.02));
      S.userData.cam = { pos: [1.4, 1.6, 3.2], target: [0, 0, 0] };
      return t => { const u = loop(t, 9);
        pol.forEach(o => { const k = seg(u, 0.05 + o.o * 0.15, 0.3 + o.o * 0.15), a = o.a.position; o.p.visible = k > 0 && k < 1 && u < 0.5;
          o.p.position.set(a.x * (1 - k), a.y + (0.92 - a.y) * k + Math.sin(k * Math.PI) * 0.35, a.z * (1 - k)); });
        const gr = seg(u, 0.4, 0.75); tb.geometry.setDrawRange(0, Math.floor(gr * tb.geometry.index.count / 3) * 3); tb.visible = u > 0.4 && u < 0.97;
        ovl[1].material.emissiveIntensity = u > 0.75 && u < 0.97 ? 0.6 + 0.4 * Math.sin(t * 8) : 0;
        pets.forEach((p, i) => p.rotation.x = -0.85 - 0.05 * Math.sin(t + i)); };
    },
    seed(S, A) {
      const soil = mesh(new THREE.BoxGeometry(3, 1.4, 1.2), T('#8d6748', 0.35)); at(soil, 0, -0.75, 0); S.add(soil);
      S.add(at(mesh(new THREE.BoxGeometry(3, 0.02, 1.2), M('#6b4a2f')), 0, -0.05, 0));
      const sd = new THREE.Group(); at(sd, 0, -0.3, 0); S.add(sd);
      const coat = [-1, 1].map(s => { const c = mesh(new THREE.SphereGeometry(0.3, 24, 16, s > 0 ? 0 : Math.PI, Math.PI), M('#7b3f22', { side: THREE.DoubleSide })); c.scale.set(1, 0.65, 0.55); sd.add(c); return c; });
      const cots = [-1, 1].map(s => { const c = mesh(new THREE.SphereGeometry(0.26, 24, 16, s > 0 ? 0 : Math.PI, Math.PI), M('#f3e3b3')); c.scale.set(1, 0.6, 0.5); sd.add(c); return c; });
      const rc = new THREE.CatmullRomCurve3([V3(-0.2, -0.05, 0), V3(-0.3, -0.3, 0.02), V3(-0.25, -0.6, 0), V3(-0.3, -0.95, 0.02)]);
      const rad = mesh(new THREE.TubeGeometry(rc, 40, 0.035, 8), M('#fff5dc')); sd.add(rad);
      const sc = new THREE.CatmullRomCurve3([V3(0.05, 0.1, 0), V3(0.1, 0.4, 0), V3(0, 0.75, 0), V3(0.05, 1.0, 0)]);
      const sh = mesh(new THREE.TubeGeometry(sc, 40, 0.03, 8), M('#8bc34a')); sd.add(sh);
      const lv = [-1, 1].map(s => { const l = blade(0.12, 0.3, '#6abf4b', 'net'); l.position.set(0.05, 1.0, 0); l.rotation.z = -s * 1.0; sd.add(l); return l; });
      const mR = new THREE.Object3D(), mS = new THREE.Object3D(); sd.add(mR, mS);   // the labels ride on the growing tips
      A('coat', coat[1]); A('cot', cots[0]); A('rad', mR); A('plu', mS);
      S.userData.cam = { pos: [0.8, 0.4, 3.6], target: [0, -0.15, 0] };
      return t => { const u = loop(t, 10), sw = ease(seg(u, 0.05, 0.2)), r = seg(u, 0.15, 0.5), s = seg(u, 0.45, 0.8), l = ease(seg(u, 0.75, 0.9));
        coat.forEach((c, i) => c.rotation.z = (i ? -1 : 1) * 0.5 * seg(u, 0.12, 0.25)); sd.scale.setScalar(0.9 + 0.12 * sw);
        rad.geometry.setDrawRange(0, Math.floor(r * rad.geometry.index.count / 3) * 3); rad.visible = r > 0;
        sh.geometry.setDrawRange(0, Math.floor(s * sh.geometry.index.count / 3) * 3); sh.visible = s > 0; mR.position.copy(rc.getPoint(Math.max(0.05, r))); mR.visible = r > 0.2; mS.position.copy(sc.getPoint(Math.max(0.05, s))); mS.visible = s > 0.2; lv.forEach(x => { x.scale.setScalar(Math.max(0.001, l)); x.visible = l > 0; }); };
    },
    algae(S, A) {
      const ch = new THREE.Group(); S.add(ch);
      const body = sph(0.4, T('#a7e3a1', 0.45, { roughness: 0.2 }), 28); body.scale.set(1, 1.3, 1); ch.add(body);
      const cup = mesh(new THREE.SphereGeometry(0.36, 24, 16, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.65), M('#2f8f2f', { side: THREE.DoubleSide })); cup.scale.set(1, 1.3, 1); ch.add(cup);
      const eye = at(sph(0.05, M('#e63946', { emissive: '#e63946', emissiveIntensity: 0.4 }), 10), 0.32, 0.25, 0.12); ch.add(eye);
      ch.add(at(sph(0.1, M('#8e6bbf'), 12), 0, 0.12, 0));
      const fl = [-1, 1].map(() => { const m = mesh(new THREE.BufferGeometry(), M('#4d7c0f')); ch.add(m); return m; });
      const sp = new THREE.Group(); at(sp, 0, -1.2, 0); S.add(sp);
      for (let i = 0; i < 4; i++) { put(sp, at(cyl(0.16, 0.16, 0.58, T('#c6f0b8', 0.4, { side: THREE.DoubleSide }), 20, true), -0.9 + i * 0.6, 0, 0)).rotation.z = Math.PI / 2;
        const pts = []; for (let k = 0; k <= 40; k++) { const a = k / 40 * Math.PI * 4; pts.push(V3(-1.18 + i * 0.6 + k / 40 * 0.56, 0.13 * Math.cos(a), 0.13 * Math.sin(a))); } sp.add(tube(pts, 0.022, M('#2d8a2d'), 60)); }
      A('flag', V3(0, 0.85, 0)); A('eye', eye); A('cupc', V3(-0.3, -0.25, 0.2)); A('spir', V3(0.3, -1.2, 0.15));
      S.userData.cam = { pos: [0.6, 0.2, 4.4], target: [0, -0.3, 0] };
      return t => { ch.position.set(0.5 * Math.sin(t * 0.4), 0.35 + 0.15 * Math.sin(t * 0.8), 0.2 * Math.cos(t * 0.4)); ch.rotation.z = 0.25 * Math.sin(t * 0.4);
        fl.forEach((m, i) => { const s = i ? 1 : -1, pts = []; for (let k = 0; k <= 12; k++) { const q = k / 12, ph = t * 9 + q * 4; pts.push(V3(s * (0.04 + 0.45 * q * Math.abs(Math.cos(ph * 0.25)) ), 0.5 + 0.55 * q - 0.2 * q * Math.sin(t * 9 * 0.5 + i * 3), 0.05 * Math.sin(ph))); }
          m.geometry.dispose(); m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.012, 5); }); sp.rotation.x = t * 0.3; };
    },
    fungi(S, A) {
      const soil = mesh(new THREE.BoxGeometry(3.2, 1, 1.4), T('#7a5636', 0.35)); at(soil, 0, -0.9, 0); S.add(soil);
      S.add(at(mesh(new THREE.BoxGeometry(3.2, 0.02, 1.4), M('#5c4128')), 0, -0.4, 0));
      const st = at(cyl(0.12, 0.16, 0.9, M('#f4ead5')), 0, 0.05, 0); S.add(st);
      const cp = mesh(new THREE.SphereGeometry(0.6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M('#9c5a2e')); cp.scale.y = 0.55; at(cp, 0, 0.45, 0); S.add(cp);
      const under = mesh(new THREE.CircleGeometry(0.6, 32), M('#e9d7b9', { side: THREE.DoubleSide })); under.rotation.x = Math.PI / 2; at(under, 0, 0.449, 0); S.add(under);
      for (let i = 0; i < 40; i++) { const a = i / 40 * 6.28, gl = mesh(new THREE.PlaneGeometry(0.45, 0.08), M('#d9c09a', { side: THREE.DoubleSide })); gl.position.set(Math.cos(a) * 0.36, 0.41, Math.sin(a) * 0.36); gl.rotation.y = -a; S.add(gl); }
      for (let i = 0; i < 26; i++) { const a = rnd() * 6.3, r = 0.3 + rnd() * 1.1; S.add(tube([V3(0, -0.4, 0), V3(Math.cos(a) * r * 0.4, -0.55 - rnd() * 0.2, Math.sin(a) * r * 0.3), V3(Math.cos(a) * r, -0.6 - rnd() * 0.6, Math.sin(a) * r * 0.5)], 0.008, M('#fdf8ec'), 12)); }
      const spo = []; for (let i = 0; i < 24; i++) { const s = sph(0.015, M('#6d4c2f'), 6); S.add(s); spo.push({ s, a: rnd() * 6.3, r: 0.15 + rnd() * 0.4, o: rnd() }); }
      const rock = at(mesh(new THREE.DodecahedronGeometry(0.35), M('#9aa0a6', { flatShading: true })), 1.15, -0.2, 0.2); S.add(rock);
      for (let i = 0; i < 9; i++) { const p = sph(0.08, M(i % 2 ? '#c5d86d' : '#e9c46a'), 10); p.scale.set(1, 0.35, 1); const a = rnd() * 6.3; p.position.set(1.15 + Math.cos(a) * 0.2, -0.02 + rnd() * 0.12, 0.2 + Math.sin(a) * 0.2 + 0.1); S.add(p); }
      A('capf', V3(0.3, 0.7, 0.2)); A('gill', V3(-0.35, 0.4, 0.2)); A('stalk', st); A('myc', V3(-0.9, -0.75, 0.3)); A('lich', V3(1.15, 0.1, 0.35));
      S.userData.cam = { pos: [0.8, 0.9, 4.2], target: [0, 0, 0] };
      return t => spo.forEach(o => { const u = loop(t * 0.3 + o.o, 1); o.s.position.set(Math.cos(o.a + u) * (o.r + u * 0.6), 0.4 - u * 0.9, Math.sin(o.a + u) * (o.r + u * 0.6)); o.s.visible = u < 0.9; });
    },
    fern(S, A) {
      const rh = tube([V3(-1.2, -0.8, 0), V3(-0.3, -0.85, 0.1), V3(0.4, -0.8, -0.05), V3(1.0, -0.82, 0)], 0.06, M('#7a5230'), 30); S.add(rh);
      const pin = M('#3f8f35', { side: THREE.DoubleSide }), fronds = [];
      [[-0.6, 0.3], [-0.2, -0.25], [0.25, 0.4]].forEach(([x, lean], fi) => { const f = new THREE.Group(); f.position.set(x, -0.8, 0); f.rotation.z = lean; S.add(f);
        const pts = [V3(0, 0, 0), V3(0.05, 0.5, 0), V3(0.2, 1.0, 0), V3(0.45, 1.35, 0)]; f.add(tube(pts, 0.018, M('#55802f'), 20)); const c = new THREE.CatmullRomCurve3(pts);
        for (let i = 2; i < 18; i++) { const q = i / 18, p = c.getPoint(q), L = 0.38 * Math.sin(Math.PI * q) + 0.05; [-1, 1].forEach(s => { const b = mesh(new THREE.PlaneGeometry(L, 0.06), pin); b.position.set(p.x + s * L / 2, p.y, p.z); b.rotation.z = s * 0.25; f.add(b);
          if (fi === 2 && s > 0 && i % 2 === 0) { const so = at(sph(0.018, M('#8b4513'), 6), p.x + L * 0.5, p.y - 0.035, 0.012); f.add(so); fronds.push(so); } }); } });
      const fd = mesh(new THREE.BufferGeometry(), M('#7cb342')); at(fd, 0.8, -0.8, 0.1); S.add(fd);
      const moss = new THREE.Group(); at(moss, 1.25, -0.85, 0.2); S.add(moss); const caps = [];
      for (let i = 0; i < 22; i++) { const x = (rnd() - 0.5) * 0.5, z = (rnd() - 0.5) * 0.4, s = cyl(0.005, 0.03, 0.16, M('#4caf50'), 6); s.position.set(x, 0.08, z); moss.add(s);
        if (i % 4 === 0) { const st = cyl(0.004, 0.004, 0.32, M('#c08b5c'), 5); st.position.set(x, 0.3, z); moss.add(st); const cp = sph(0.025, M('#8d6e63'), 8); cp.scale.y = 1.5; cp.position.set(x, 0.48, z); moss.add(cp); caps.push(cp); } }
      A('frond', V3(-0.5, 0.2, 0)); A('fidd', fd); A('sori', fronds[2] || V3(0.6, 0.2, 0)); A('rhiz', V3(-0.9, -0.82, 0.05)); A('moss', V3(1.25, -0.72, 0.25)); A('caps', caps[0]);
      S.userData.cam = { pos: [0.4, 0.5, 4.2], target: [0.1, -0.1, 0] };
      return t => { const u = ease(loop(t, 8) < 0.85 ? seg(loop(t, 8), 0, 0.85) : 1 - seg(loop(t, 8), 0.85, 1)), pts = [];
        for (let k = 0; k <= 40; k++) { const q = k / 40, h = 0.9 * q; if (q < u) pts.push(V3(0.02 * Math.sin(q * 3), h, 0)); else { const a = (q - u) * 14, r = 0.12 * (1 - (q - u) / (1 - u + 1e-3)) + 0.01; const b = V3(0, 0.9 * u, 0); pts.push(V3(b.x + r * Math.sin(a), b.y + r * (1 - Math.cos(a)) * 0.9 + 0.001 * k, 0)); } }
        fd.geometry.dispose(); fd.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.018, 6); caps.forEach((c, i) => c.position.x += 0.0006 * Math.sin(t * 2 + i)); };
    },
    pine(S, A) {
      const br = tube([V3(-1.5, -0.2, 0), V3(-0.5, 0.0, 0.05), V3(0.5, 0.15, 0), V3(1.4, 0.35, 0)], 0.05, M('#6d4c2f'), 30); S.add(br);
      const nm = M('#2e7d32'), c = new THREE.CatmullRomCurve3([V3(-1.5, -0.2, 0), V3(-0.5, 0.0, 0.05), V3(0.5, 0.15, 0), V3(1.4, 0.35, 0)]);
      for (let i = 0; i < 46; i++) { const p = c.getPoint(0.05 + i / 46 * 0.9), a = i * 2.4; [-0.18, 0.18].forEach(d => { const n = cyl(0.006, 0.004, 0.42, nm, 4); const dir = V3(Math.cos(a) * 0.4, 0.5 + 0.4 * Math.sin(a), Math.sin(a) * 0.6 + d).normalize(); n.position.copy(p).addScaledVector(dir, 0.21); n.quaternion.setFromUnitVectors(V3(0, 1, 0), dir); S.add(n); }); }
      const cone = new THREE.Group(); at(cone, 0.1, -0.35, 0.15); S.add(cone); const sc = [];
      for (let i = 0; i < 60; i++) { const q = i / 60, y = -0.45 + q * 0.6, r = 0.2 * Math.sin(Math.PI * (0.15 + q * 0.75)); const s = mesh(new THREE.BoxGeometry(0.11, 0.02, 0.09), M('#8d5a32')); const pv = new THREE.Group(); pv.position.y = y; pv.rotation.y = i * 2.4; s.position.x = r; pv.add(s); cone.add(pv); sc.push(s); }
      cone.add(at(cyl(0.02, 0.02, 0.25, M('#6d4c2f')), 0, 0.2, 0));
      const ws = []; for (let i = 0; i < 5; i++) { const g = new THREE.Group(), sd = sph(0.025, M('#4e342e'), 8), wg = mesh(new THREE.PlaneGeometry(0.12, 0.05), T('#d7b98e', 0.85, { side: THREE.DoubleSide })); wg.position.x = 0.07; g.add(sd, wg); S.add(g); ws.push({ g, o: i / 5 }); }
      const mc = []; for (let i = 0; i < 6; i++) { const m = cap(0.03, 0.08, M('#f4d35e')); const p = c.getPoint(0.82 + (i % 3) * 0.04); m.position.set(p.x + (i > 2 ? 0.05 : -0.05), p.y + 0.12, p.z + (i % 2 ? 0.06 : -0.06)); S.add(m); mc.push(m); }
      const pol = []; for (let i = 0; i < 20; i++) { const s = sph(0.012, M('#ffe066', { emissive: '#ffd60a', emissiveIntensity: 0.5 }), 6); S.add(s); pol.push({ s, o: rnd(), m: mc[i % 6] }); }
      A('needle', V3(-0.9, 0.3, 0.2)); A('fcone', cone); A('mcone', mc[0]); A('wseed', ws[0].g);
      S.userData.cam = { pos: [0.4, 0.4, 4.3], target: [0, -0.05, 0] };
      return t => { const u = loop(t, 10), op = ease(seg(u, 0.1, 0.4)) * (1 - seg(u, 0.92, 1));
        sc.forEach(s => s.rotation.z = -0.5 * op);
        ws.forEach(o => { const k = seg(u, 0.4 + o.o * 0.1, 0.85 + o.o * 0.05); o.g.visible = k > 0 && k < 1; o.g.position.set(0.1 + 0.9 * k + 0.1 * Math.sin(k * 12 + o.o * 6), -0.35 - 1.2 * k, 0.15 + 0.3 * Math.sin(o.o * 6)); o.g.rotation.y = t * 6 + o.o * 6; });
        pol.forEach(o => { const k = loop(t * 0.3 + o.o, 1); o.s.position.copy(o.m.position).add(V3(-1.2 * k, 0.15 * Math.sin(k * 8) - 0.2 * k, 0.3 * Math.sin(o.o * 9) * k)); o.s.visible = k < 0.9; }); };
    },
    monodi(S, A) {
      const side = (x, mono) => { const g = new THREE.Group(); g.position.x = x; S.add(g);
        g.add(at(mesh(new THREE.BoxGeometry(1.3, 0.02, 0.7), M('#8d6748')), 0, -0.4, 0));
        if (mono) { for (let i = 0; i < 4; i++) { const l = blade(0.09, 1.1, '#66bb6a', 'par'); l.position.set(-0.08 + i * 0.05, -0.4, 0); l.rotation.set(0, i * 0.8, (i - 1.5) * 0.25); g.add(l); }
          for (let i = 0; i < 14; i++) { const a = i / 14 * 6.3; g.add(tube([V3(0, -0.4, 0), V3(Math.cos(a) * 0.15, -0.6, Math.sin(a) * 0.1), V3(Math.cos(a) * 0.3, -0.95 - rnd() * 0.15, Math.sin(a) * 0.2)], 0.008, M('#efe0c0'), 10)); }
          const fl = new THREE.Group(); for (let i = 0; i < 3; i++) { const p = blade(0.12, 0.3, '#ffffff'); p.rotation.set(-1.0, 0, 0); const pv = new THREE.Group(); pv.rotation.y = i / 3 * 6.28; pv.add(p); fl.add(pv); } at(fl, 0, 0.85, 0); g.add(fl); g.add(at(cyl(0.012, 0.012, 1.25, M('#66bb6a')), 0.02, 0.22, 0)); }
        else { g.add(at(cyl(0.02, 0.025, 0.9, M('#7cb342')), 0, 0.05, 0)); [-1, 1].forEach((s, i) => { const l = blade(0.28, 0.45, '#7cb342', 'net'); l.position.set(0, 0.05 + i * 0.25, 0); l.rotation.set(0, i * 1.2, -s * 1.0); g.add(l); });
          g.add(tube([V3(0, -0.4, 0), V3(0.02, -0.7, 0), V3(-0.01, -1.1, 0)], 0.04, M('#efe0c0'), 12)); for (let i = 0; i < 6; i++) { const y = -0.5 - i * 0.09, s = i % 2 ? 1 : -1; g.add(tube([V3(0, y, 0), V3(s * 0.12, y - 0.05, 0.03), V3(s * 0.22, y - 0.12, 0.05)], 0.007, M('#efe0c0'), 8)); }
          const fl = new THREE.Group(); for (let i = 0; i < 5; i++) { const p = blade(0.12, 0.25, '#ffd166'); p.rotation.set(-1.1, 0, 0); const pv = new THREE.Group(); pv.rotation.y = i / 5 * 6.28; pv.add(p); fl.add(pv); } fl.add(sph(0.06, M('#f4a261'), 10)); at(fl, 0, 0.55, 0); g.add(fl); }
        return g; };
      const m = side(-0.85, true), d = side(0.85, false);
      A('mono', V3(-0.85, 0.35, 0.1)); A('dico', V3(0.85, 0.2, 0.15)); A('f3', V3(-0.85, 0.9, 0)); A('f5', V3(0.85, 0.6, 0));
      S.userData.cam = { pos: [0, 0.4, 4.5], target: [0, -0.05, 0] };
      return t => { m.rotation.y = 0.3 * Math.sin(t * 0.4); d.rotation.y = -0.3 * Math.sin(t * 0.4); };
    },
    dna(S, A) {
      const g = new THREE.Group(); S.add(g); const N = 22, H = 2.6, R = 0.42;
      const cols = { A: '#e63946', T: '#457b9d', G: '#2a9d8f', C: '#f4a261' }, pair = { A: 'T', T: 'A', G: 'C', C: 'G' };
      const seq = 'ATGCGTACCGATTAGCCGTAAG'.split('');
      const bb = [M('#6c757d'), M('#adb5bd')], rungs = [], beads = [[], []];
      seq.forEach((b, i) => { const y = -H / 2 + i * H / (N - 1), a = i * 0.6;
        const h1 = cyl(0.035, 0.035, R, M(cols[b]), 8), h2 = cyl(0.035, 0.035, R, M(cols[pair[b]]), 8); h1.rotation.z = h2.rotation.z = Math.PI / 2;
        const r = new THREE.Group(); h1.position.x = -R / 2; h2.position.x = R / 2; r.add(h1, h2); r.position.y = y; r.rotation.y = a; g.add(r); rungs.push({ r, h1, h2, b, y, a });
        [0, 1].forEach(s => { const k = sph(0.06, bb[s], 10); g.add(k); beads[s].push(k); }); });
      const tubes = [0, 1].map(s => { const m = mesh(new THREE.BufferGeometry(), bb[s]); g.add(m); return m; });
      const at1 = rungs.find(x => x.b === 'A' || x.b === 'T'), gc1 = rungs.find(x => x.b === 'G' || x.b === 'C');
      A('helix', V3(0.5, 1.1, 0)); A('at', at1.h1); A('gc', gc1.h2); A('back', beads[1][12]); A('fork', V3(0, 1.0, 0.4));
      S.userData.cam = { pos: [0, 0.2, 4.6], target: [0, 0, 0] };
      return t => { const u = loop(t, 12), open = seg(u, 0.25, 0.75) * (1 - seg(u, 0.9, 1)), fy = H / 2 - open * H * 0.55;
        const P = [[], []];
        rungs.forEach(o => { const sep = o.y > fy ? Math.min(1, (o.y - fy) * 1.5) : 0; o.r.rotation.y = o.a; o.h1.position.x = -R / 2 - sep * 0.35; o.h2.position.x = R / 2 + sep * 0.35;
          o.h2.visible = true;
          [0, 1].forEach(s => { const x = (s ? 1 : -1) * (R + sep * 0.7), p = V3(Math.cos(o.a) * x, o.y, -Math.sin(o.a) * x); beads[s][rungs.indexOf(o)].position.copy(p); P[s].push(p); }); });
        tubes.forEach((m, s) => { m.geometry.dispose(); m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P[s]), 120, 0.03, 6); });
        g.rotation.y = t * 0.35; };
    },
  };
  // mitosis / meiosis: chromosomes in a plant cell (mitosis) or a pair of homologues (meiosis), phase by phase, with the spindle
  function divide(S, A, meio) {
    const cell = mesh(new THREE.BoxGeometry(2.6, 1.5, 1.1), T('#a5d68f', 0.16)); S.add(cell);
    S.add(new THREE.LineSegments(new THREE.EdgesGeometry(cell.geometry), new THREE.LineBasicMaterial({ color: '#5f9e4d' })));
    const nuc = sph(0.45, T('#b39ddb', 0.35), 24); S.add(nuc);
    const nn = [-1, 1].map(s => { const n = sph(0.3, T('#b39ddb', 0.35), 20); n.position.x = s * 0.85; S.add(n); return n; });
    const plate = mesh(new THREE.BoxGeometry(0.04, 1.5, 1.1), T('#7cb342', 0.7)); S.add(plate);
    const walls = meio ? [-1, 1].map(s => { const p = mesh(new THREE.BoxGeometry(1.25, 0.03, 1.08), T('#7cb342', 0.7)); p.position.x = s * 0.65; S.add(p); return p; }) : [];
    const cols = meio ? ['#e63946', '#e63946', '#457b9d', '#457b9d'] : ['#e63946', '#457b9d', '#f4a261', '#2a9d8f'];
    const ch = cols.map((c, i) => { const g = new THREE.Group(), a = cap(0.035, 0.26, M(c)), b = cap(0.035, 0.26, M(c)); a.position.x = -0.04; b.position.x = 0.04; g.add(a, b, sph(0.045, M('#333'), 8)); S.add(g);
      return { g, a, b, home: V3((rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.4), rot: rnd() * 3, i }; });
    const sp = lines('#7f8c8d'); S.add(sp);
    A('chrom', ch[0].g); A('spin', V3(-0.6, 0.35, 0)); if (!meio) A('plate', plate);
    const P = meio ? ['ph_pro1', 'ph_meta1', 'ph_ana1', 'ph_telo1', 'ph_meta2', 'ph_ana2', 'ph_four'] : ['ph_inter', 'ph_pro', 'ph_meta', 'ph_ana', 'ph_telo'];
    S.userData.cam = { pos: [0.3, 0.7, 4.1], target: [0, 0, 0] };
    return t => {
      const u = loop(t, meio ? 16 : 12), lerp = (a, b, k) => a + (b - a) * k; let ph, pts = [];
      if (!meio) {
        ph = u < 0.15 ? 0 : u < 0.35 ? 1 : u < 0.5 ? 2 : u < 0.72 ? 3 : 4;
        const cond = ease(seg(u, 0.12, 0.3)), line = ease(seg(u, 0.35, 0.48)), sep = ease(seg(u, 0.5, 0.7));
        nuc.material.opacity = 0.35 * (1 - seg(u, 0.15, 0.3)); nuc.visible = nuc.material.opacity > 0.01;
        nn.forEach(n => { n.material.opacity = 0.35 * seg(u, 0.74, 0.86); n.visible = u > 0.74; });
        plate.scale.y = plate.scale.z = Math.max(0.01, seg(u, 0.78, 0.95)); plate.visible = u > 0.78;
        ch.forEach(o => { const y = -0.42 + o.i * 0.28; o.g.position.set(lerp(o.home.x, 0, line), lerp(o.home.y, y, line), lerp(o.home.z, 0, line)); o.g.rotation.z = o.rot * (1 - line);
          o.g.scale.setScalar(0.5 + 0.5 * cond); o.g.children.forEach(c => c.material.opacity = 1);
          o.a.position.x = -0.04 - 0.85 * sep; o.b.position.x = 0.04 + 0.85 * sep; o.g.children[2].visible = sep < 0.05;
          if (u > 0.35 && u < 0.75) { const w = V3(); o.g.updateMatrixWorld(); pts.push(V3(-1.2, 0, 0), o.a.getWorldPosition(w).clone(), V3(1.2, 0, 0), o.b.getWorldPosition(V3())); } });
      } else {
        ph = u < 0.14 ? 0 : u < 0.26 ? 1 : u < 0.4 ? 2 : u < 0.52 ? 3 : u < 0.64 ? 4 : u < 0.78 ? 5 : 6;
        const pair = ease(seg(u, 0.02, 0.14)), line = ease(seg(u, 0.14, 0.24)), s1 = ease(seg(u, 0.26, 0.4)), line2 = ease(seg(u, 0.52, 0.62)), s2 = ease(seg(u, 0.64, 0.78));
        nuc.material.opacity = 0.35 * (1 - seg(u, 0.02, 0.12)); nuc.visible = u < 0.13; nn.forEach(n => n.visible = false);
        plate.visible = u > 0.4; plate.scale.y = plate.scale.z = Math.max(0.01, seg(u, 0.4, 0.5));
        walls.forEach(w => { w.visible = u > 0.78; w.scale.x = Math.max(0.01, seg(u, 0.78, 0.9)); });
        ch.forEach(o => { const hom = o.i % 2, grp = o.i < 2 ? 0 : 1, side = hom ? 1 : -1;   // homologues 0/1 (red) and 2/3 (blue)
          const yP = grp ? 0.25 : -0.25, xPair = side * 0.06;
          let x = lerp(o.home.x, xPair, pair), y = lerp(o.home.y, yP, pair), z = lerp(o.home.z, 0, pair);
          x = lerp(x, xPair, line); x += side * 0.75 * s1;
          const ax = x, ay = y; x = lerp(ax, side * 0.75, line2); y = lerp(ay, 0, line2) + (grp ? 0.06 : -0.06) * (1 - line2);
          o.g.position.set(x, y, z); o.g.rotation.z = (o.rot * (1 - pair)) + line2 * Math.PI / 2;
          o.a.position.x = -0.04 - 0.4 * s2; o.b.position.x = 0.04 + 0.4 * s2; o.g.children[2].visible = s2 < 0.05; });
      }
      setLines(sp, pts); sp.visible = pts.length > 0;
      S.userData.badge = lab(P[ph]);
    };
  }
  // ---------------------------------------------------------------- the renderer, shared by every topic
  let r; try { r = new THREE.WebGLRenderer({ antialias: (devicePixelRatio || 1) < 1.5, alpha: true }); } catch (e) { return null; }
  r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xffffff, 0xcfd8c8, 1.5)); const key = new THREE.DirectionalLight(0xfffaf0, 1.6); key.position.set(-2, 4, 3); scene.add(key);
  const fill = new THREE.DirectionalLight(0xe8f4ff, 0.5); fill.position.set(3, 0, 2); scene.add(fill);
  const cam = new THREE.PerspectiveCamera(34, 1, 0.05, 60), ctl = new OrbitControls(cam, r.domElement); ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = 1.5; ctl.maxDistance = 10;
  let root = null, upd = null, cur = '', el = null, vis = false, held = 0, t0 = performance.now(), anchors = [], lbox = null;
  ctl.addEventListener('start', () => { held = 1; }); ctl.addEventListener('end', () => { held = performance.now(); });
  // the camera looks from the scene's own direction, far enough back that the whole scene fits the pane (wide or narrow)
  const home = () => { const c = (root && root.userData.cam) || { pos: [0.6, 0.5, 4.3], target: [0, 0, 0] }, tg = V3(...c.target), dir = V3(...c.pos).sub(tg), d0 = dir.length();
    let d = d0; if (root) { const sp = new THREE.Box3().setFromObject(root).getBoundingSphere(new THREE.Sphere()), vf = cam.fov * Math.PI / 360, hf = Math.atan(Math.tan(vf) * cam.aspect);
      d = Math.max(c.real ? 1.2 : d0 * 0.8, (sp.radius + sp.center.distanceTo(tg) * 0.5) * (c.real ? 0.9 : 1.08) / Math.sin(Math.min(vf, hf))); }
    cam.position.copy(tg).addScaledVector(dir.normalize(), d); ctl.target.copy(tg); ctl.update(); };
  function clear() {
    if (root) { scene.remove(root); root.traverse(o => { if (o.geometry) o.geometry.dispose(); const ms = o.material ? [].concat(o.material) : []; ms.forEach(m => { for (const t of Object.values(m)) if (t && t.isTexture) t.dispose(); m.dispose(); }); }); }
    root = new THREE.Group(); scene.add(root); anchors = []; upd = null;
  }
  function set(id) {
    if (id === cur || !id) return; tok++; clear(); cur = id; scene.environment = null;
    const Afn = (k, o) => anchors.push({ k, o });
    upd = SC[id] ? SC[id](root, Afn) : null; home(); t0 = performance.now(); labels();
  }
  function labels() {
    if (!lbox) return; lbox.innerHTML = '';
    anchors.forEach(a => { a.w = 0; const d = document.createElement('span'); d.className = 'pl'; d.textContent = a.k === 'name' ? (opt.name ? opt.name(cur.slice(5)) : '') : lab(a.k); d.dataset.k = a.k; lbox.appendChild(d); a.el = d; });
  }
  // ---------------------------------------------------------------- the real plants (Sketchfab models, CC BY 4.0)
  // The model is centred and scaled to the stage; each label's dot is a point of the model itself (plants3d.py: n, d, p).
  let tok = 0;
  function anchorAt(model, A) {
    const pts = [], v = new THREE.Vector3(), want = A.n ? A.n.toLowerCase() : '';
    model.traverse(o => { if (!o.isMesh) return;
      if (want) { let x = o, hit = false; while (x && !hit) { hit = (x.name || '').toLowerCase().includes(want); x = x.parent; } if (!hit) return; }
      const P = o.geometry.attributes.position, st = Math.max(1, Math.floor(P.count / 20000));
      for (let i = 0; i < P.count; i += st) pts.push(v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld).clone()); });
    if (!pts.length) return null;
    if (A.d) { const d = V3(...A.d).normalize(); return pts.reduce((b, q) => q.dot(d) > b.dot(d) ? q : b); }
    let t; if (A.p) { const bx = new THREE.Box3().setFromPoints(pts), sz = bx.getSize(V3(0, 0, 0)); t = bx.min.clone().add(V3(sz.x * A.p[0], sz.y * A.p[1], sz.z * A.p[2])); }
    else t = pts.reduce((m, q) => m.add(q), V3(0, 0, 0)).multiplyScalar(1 / pts.length);
    return pts.reduce((b, q) => q.distanceToSquared(t) < b.distanceToSquared(t) ? q : b);
  }
  function showReal(box, name, spec, turn, camAt) {
    if (el !== box) mountIn(box, null);
    if (cur === 'real:' + name) return; const my = ++tok; clear(); cur = 'real:' + name; scene.environment = opt.env || null;
    root.userData.badge = opt.wait ? opt.wait() : '…'; labels(); resize();
    opt.load(name).then(model => {
      if (my !== tok) return;
      const sp = new THREE.Box3().setFromObject(model).getBoundingSphere(new THREE.Sphere()), k = 1.25 / (sp.radius || 1);
      const g = new THREE.Group(); g.add(model); model.position.copy(sp.center).multiplyScalar(-1); g.scale.setScalar(k); g.rotation.y = turn || 0;
      root.add(g); root.userData.badge = ''; root.userData.cam = { pos: camAt || [0.3, 0.55, 2.7], target: [0, 0, 0], real: 1 }; root.updateMatrixWorld(true);
      spec.forEach(([key, A]) => { const q = anchorAt(model, A); if (q) anchors.push({ k: key, o: q }); });
      home(); labels();
    }).catch(() => { if (my === tok) root.userData.badge = '⚠'; });
  }
  function resize() { if (!el) return; const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; const a0 = cam.aspect; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (Math.abs(a0 - cam.aspect) > 0.05 && !held) home(); }
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.target === el) vis = e.isIntersecting; })) : null;
  function mountIn(box, id) {
    if (el !== box) { if (io && el) io.unobserve(el); el = box; box.insertBefore(r.domElement, box.firstChild); vis = !io; if (io) io.observe(box);
      lbox = box.querySelector('.pls'); if (!lbox) { lbox = document.createElement('div'); lbox.className = 'pls'; box.appendChild(lbox); } cur = ''; }
    set(id); resize();
  }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, _v = new THREE.Vector3();
  function frame(now) {
    requestAnimationFrame(frame); if (!el || !vis || !el.isConnected || !root) return;
    const tt = (now - t0) / 1000; if (upd) upd(calm ? 3 : tt);
    if (!held || (held > 1 && now - held > 5000)) { held = 0; root.rotation.y = 0.3 * Math.sin(tt * 0.25); }
    ctl.update(); r.render(scene, cam);
    const w = el.clientWidth, h = el.clientHeight; root.updateMatrixWorld();
    anchors.forEach(a => { if (!a.el) return; if (a.o.isObject3D) a.o.getWorldPosition(_v); else _v.copy(a.o).applyMatrix4(root.matrixWorld);
      _v.project(cam); const ok = _v.z < 1 && (!a.o.isObject3D || a.o.visible);
      const x = (_v.x + 1) / 2 * w, y = (1 - _v.y) / 2 * h, fl = x + (a.w || (a.w = a.el.offsetWidth)) + 14 > w;   // near the right edge the label goes to the left of its dot
      const lx = Math.max(-6, Math.min(fl ? x - a.w - 16 : x, w - a.w - 14)), ly = Math.max(root.userData.cam && root.userData.cam.real ? 58 : 12, Math.min(y, h - 12));   // never past the pane's edges
      a.el.classList.toggle('fl', fl); a.el.style.transform = `translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px)`; a.el.style.opacity = ok ? '' : '0'; });
    const bd = el.querySelector('.bdg'); if (bd) { bd.textContent = root.userData.badge || ''; bd.hidden = !root.userData.badge; }
  }
  requestAnimationFrame(frame); addEventListener('resize', resize);
  return { mountIn, showReal, resize, set, relabel: labels, renderer: r, ids: Object.keys(SC), get cur() { return cur; }, canvas: r.domElement };
}
