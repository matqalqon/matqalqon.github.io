// The biology explorer's 3D drawings (owner, 2026-12-21: "Botanika with 2-3D animations and designs"). One three.js canvas,
// moved into the drawing pane of the open topic. Every scene is built in code from simple shapes (no model files), animated
// in a loop that follows the topic's theory, and labelled: each label is pinned to its part and follows it as the scene turns.
// The build inlines this file into biology.html's module script (/*PSTAGE*/), where THREE and OrbitControls are imported.
// plantStage(lab, opt) : lab(key) gives a label's text in the current language (content/bio/course.py LAB).
// opt.load(name) -> Promise of a real plant model (a glTF scene, content/bio/plants3d.py); opt.env: an environment map for it;
// opt.name(name) its plant name; opt.wait() the "loading" text. showReal(box, name, labels, turn) shows one ("Haqiqiy" view).
function plantStage(lab, opt = {}) {
  let tok = 0;
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const M = (c, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color: c, roughness: 0.42, metalness: 0, clearcoat: 0.3, clearcoatRoughness: 0.4 }, o));
  const T = (c, op, o = {}) => M(c, Object.assign({ transparent: true, opacity: op, depthWrite: false }, o));
  const mesh = (g, m) => new THREE.Mesh(g, m);
  const sph = (r, m, seg = 20) => mesh(new THREE.SphereGeometry(r, Math.max(seg, 24), Math.max(16, seg * 0.75 | 0)), m);
  const cyl = (r1, r2, h, m, seg = 18, open = false) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg, 1, open), m);
  const cap = (r, h, m) => mesh(new THREE.CapsuleGeometry(r, h, 6, 12), m);
  const tube = (pts, r, m, seg = 40) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, 8), m);
  const blob = (r, m, amp = 0.06, f = 3, seed = 1) => { const g = new THREE.SphereGeometry(r, 48, 32), P = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const n = v.clone().normalize(); const k = 1 + amp * (Math.sin(f * n.x + seed) * Math.cos(f * 1.3 * n.y + seed * 2) + 0.6 * Math.sin(f * 2.1 * n.z + seed * 3) * Math.sin(f * 1.7 * n.x));
      P.setXYZ(i, n.x * r * k, n.y * r * k, n.z * r * k); } g.computeVertexNormals(); return mesh(g, m); };
  // a texture drawn on a canvas (cut faces: wood rings, cells), and a leaf/petal bent like a real one
  const ctex = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const petal = (w, h, cup, curl, m) => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(w * 0.9, h * 0.15, w * 1.05, h * 0.75, 0, h); sh.bezierCurveTo(-w * 1.05, h * 0.75, -w * 0.9, h * 0.15, 0, 0);
    const g = new THREE.ShapeGeometry(sh, 24), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i); P.setZ(i, cup * (y / h) ** 2 * h + curl * (x / w) ** 2 * w); }
    g.computeVertexNormals(); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, P.getX(i) / (2 * w) + 0.5, P.getY(i) / h); return mesh(g, m); };
  const noiseTex = (base, dark, n = 900, w = 256, h = 256, streak = 0) => ctex(w, h, (c) => { c.fillStyle = base; c.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { c.globalAlpha = 0.08 + rnd() * 0.18; c.fillStyle = dark; const x = rnd() * w, y = rnd() * h; if (streak) c.fillRect(x, y, 1 + rnd() * 2, streak * (0.4 + rnd())); else { c.beginPath(); c.arc(x, y, 1 + rnd() * 3, 0, 7); c.fill(); } } c.globalAlpha = 1; });
  const rbox = (w, h, d, rad, m) => mesh(new RoundedBoxGeometry(w, h, d, 6, rad), m);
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
      // a living plant cell as seen in a textbook model: the wall and membrane cut open at the front, the big vacuole,
      // the nucleus (envelope with pores, the nucleolus inside), chloroplasts with grana, mitochondria, the ER and Golgi
      const W = 2.7, H = 1.7, D = 1.4;
      const wall = rbox(W, H, D, 0.22, M('#9bd27e', { transparent: true, opacity: 0.55, roughness: 0.6, side: THREE.BackSide, depthWrite: false, clearcoat: 0 })); S.add(wall);
      const edge = new THREE.LineSegments(new THREE.EdgesGeometry(wall.geometry, 30), new THREE.LineBasicMaterial({ color: '#4f8f3a', transparent: true, opacity: 0.6 })); S.add(edge);
      const mem = rbox(W - 0.1, H - 0.1, D - 0.1, 0.18, M('#e7f6d6', { transparent: true, opacity: 0.35, depthWrite: false, side: THREE.BackSide })); S.add(mem);
      const cyt = rbox(W - 0.14, H - 0.14, D - 0.14, 0.16, M('#f3f9e4', { transparent: true, opacity: 0.08, depthWrite: false, side: THREE.BackSide })); S.add(cyt);
      const vac = blob(1, M('#9fd3f5', { transparent: true, opacity: 0.5, roughness: 0.08, clearcoat: 1, depthWrite: false }), 0.05, 2.4, 2); vac.scale.set(0.82, 0.5, 0.44); at(vac, 0.28, -0.04, 0); S.add(vac);
      const nuc = new THREE.Group(); at(nuc, -0.86, 0.22, 0.12); S.add(nuc);
      const env = blob(0.3, M('#9a7cc9', { transparent: true, opacity: 0.72, roughness: 0.3 }), 0.04, 4, 5); nuc.add(env);
      const pore = M('#4b3170'); for (let i = 0; i < 36; i++) { const ph = Math.acos(1 - 2 * (i + 0.5) / 36), th = Math.PI * (1 + Math.sqrt(5)) * i, n = V3(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th));
        const d = mesh(new THREE.TorusGeometry(0.017, 0.006, 6, 12), pore); d.position.copy(n.multiplyScalar(0.305)); d.lookAt(0, 0, 0); nuc.add(d); }
      const chrom = M('#6f4fa3'); for (let i = 0; i < 7; i++) { const pts = []; for (let k = 0; k < 7; k++) pts.push(V3((rnd() - 0.5) * 0.36, (rnd() - 0.5) * 0.36, (rnd() - 0.5) * 0.36)); nuc.add(tube(pts, 0.008, chrom, 30)); }
      const nucl = at(blob(0.09, M('#3d2463', { roughness: 0.5 }), 0.12, 5, 3), 0.06, 0.05, 0.08); nuc.add(nucl);
      // chloroplasts: a lens with the grana inside (stacked thylakoid discs)
      const chl = [], gm = M('#1f6b24', { roughness: 0.5 }), cm = M('#4caf50', { transparent: true, opacity: 0.68, roughness: 0.25 });
      for (let i = 0; i < 18; i++) { const c = new THREE.Group(), lens = sph(1, cm, 24); lens.scale.set(0.15, 0.07, 0.095); c.add(lens);
        for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) { const d = cyl(0.022, 0.022, 0.006, gm, 14); d.position.set(-0.09 + k * 0.06, -0.012 + j * 0.009, (k % 2 - 0.5) * 0.03); c.add(d); }
        S.add(c); chl.push({ c, a: i / 18 * Math.PI * 2, z: (rnd() - 0.5) * 0.9, r: 1 + (rnd() - 0.5) * 0.08 }); }
      // mitochondria: a capsule with its inner folds (cristae) showing through
      const mit = [], mo = M('#ef8f3c', { transparent: true, opacity: 0.8 }), mi = M('#b4561a');
      for (let i = 0; i < 6; i++) { const g = new THREE.Group(); g.add(cap(0.045, 0.14, mo)); const pts = []; for (let k = 0; k <= 16; k++) pts.push(V3(0.028 * Math.sin(k * 1.9), -0.1 + k * 0.0125, 0)); g.add(tube(pts, 0.006, mi, 40));
        S.add(g); mit.push({ m: g, a: rnd() * 6.3, z: (rnd() - 0.5) * 0.8 }); }
      // the endoplasmic reticulum around the nucleus, ribosomes on it, the Golgi stack
      const er = new THREE.Group(); at(er, -0.86, 0.22, 0.12); S.add(er); const erm = M('#e58fb1', { roughness: 0.35 }), rib = M('#7a2a4f');
      for (let i = 0; i < 4; i++) { const pts = []; for (let k = 0; k <= 24; k++) { const a = -1.2 + k * 0.11; pts.push(V3(Math.cos(a) * (0.4 + i * 0.06), Math.sin(a) * (0.4 + i * 0.06), 0.05 * Math.sin(k * 0.9 + i))); }
        er.add(tube(pts, 0.016, erm, 60)); if (i < 2) pts.forEach((q, k) => { if (k % 3 === 0) er.add(at(sph(0.011, rib, 8), q.x, q.y + 0.02, q.z + 0.012)); }); }
      const gol = new THREE.Group(); at(gol, -0.35, -0.45, 0.35); gol.rotation.z = 0.5; S.add(gol);
      for (let i = 0; i < 5; i++) { const d = mesh(new THREE.TorusGeometry(0.16 - i * 0.012, 0.02, 8, 24, Math.PI * 0.9), M('#f2c14e')); d.position.y = i * 0.04; d.rotation.x = Math.PI / 2; d.rotation.z = 0.15 * Math.PI; gol.add(d); }
      const ribF = []; for (let i = 0; i < 40; i++) ribF.push(put(S, at(sph(0.011, rib, 8), (rnd() - 0.5) * 2.2, (rnd() - 0.5) * 1.3, (rnd() - 0.5) * 1.1)));
      A('wall', V3(W / 2, H / 2 - 0.25, D / 2 - 0.1)); A('memb', V3(W / 2 - 0.08, -H / 2 + 0.2, D / 2 - 0.08)); A('vac', V3(0.4, 0.05, 0.4)); A('nuc', env); A('nucl', nucl); A('chl', chl[4].c); A('mito', mit[0].m);
      A('er', V3(-0.5, 0.55, 0.15)); A('golgi', gol); A('ribo', ribF[3]); A('cyto', V3(-1.0, -0.55, 0.5));
      S.userData.cam = { pos: [0.6, 1.3, 4.0], target: [0, 0, 0] };
      // the cell at work, step by step (STEPS.cell in content/bio/plant_parts.py): each step lights its organelle and moves
      // the real cargo — mRNA out of a nuclear pore, a protein vesicle ER -> Golgi -> membrane, light into a chloroplast and
      // sugar out, sugar into a mitochondrion and ATP out, water into the vacuole (turgor), then the streaming cytoplasm
      const P = ['c_wall', 'c_nuc', 'c_prot', 'c_photo', 'c_resp', 'c_vac', 'c_stream'], at0 = [0, 0.14, 0.28, 0.43, 0.57, 0.71, 0.85];
      S.userData.steps = P; S.userData.at = at0; S.userData.dur = 42;
      const tag = (txt, col, h) => { const tx = ctex(256, 96, (g, w, hh) => { g.font = '700 54px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
          g.lineWidth = 10; g.strokeStyle = '#ffffff'; g.strokeText(txt, w / 2, hh / 2); g.fillStyle = col; g.fillText(txt, w / 2, hh / 2); });
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthTest: false })); sp.scale.set(h * 2.67, h, 1); sp.renderOrder = 5; sp.visible = false; S.add(sp); return sp; };
      const glow = (o, col) => { const ms = []; o.traverse(x => { if (x.material && x.material.emissive) ms.push(x.material); }); const c = new THREE.Color(col); return k => ms.forEach(m => { m.emissive.copy(c); m.emissiveIntensity = k; }); };
      const gWall = glow(wall, '#5fbf3a'), gMem = glow(mem, '#ffffff'), gNuc = glow(env, '#b48cff'), gEr = glow(er, '#ff7fb0'), gGol = glow(gol, '#ffcc33'), gVac = glow(vac, '#3fa9f5');
      const mrna = []; const rnaM = M('#e63946', { roughness: 0.3 }); for (let i = 0; i < 7; i++) { const b = sph(0.03, rnaM, 10); b.visible = false; S.add(b); mrna.push(b); }
      const ves = sph(0.085, M('#f2c14e', { roughness: 0.2, clearcoat: 1 }), 14); ves.visible = false; S.add(ves);
      const ray = lines('#ffd23f'); ray.material.opacity = 0.9; ray.visible = false; S.add(ray);
      const sug = [0, 1, 2].map(() => tag('C₆H₁₂O₆', '#c77d00', 0.2)), o2 = [0, 1].map(() => tag('O₂', '#1f78b4', 0.19)), atp = [0, 1, 2].map(() => tag(lab('c_atp'), '#d1495b', 0.2)), h2o = [0, 1, 2, 3].map(() => tag('H₂O', '#1f78b4', 0.19));
      const sp = lines('#2a9d8f'); sp.material.opacity = 0.8; sp.visible = false; S.add(sp);
      const path = (pts, k) => new THREE.CatmullRomCurve3(pts).getPoint(Math.min(1, Math.max(0, k)));
      cm.emissive.set('#7cff6b'); const c4m = cm.clone(); chl[4].c.children[0].material = c4m;
      const NUC = V3(-0.86, 0.22, 0.12), w = V3(); let ca = 0, ma = 0, last = 0;
      return t => { const dt = Math.min(0.1, Math.max(0, t - last)); last = t; const u = loop(t, S.userData.dur); let ph = 0; at0.forEach((x, i) => { if (u >= x) ph = i; });
        const lo = at0[ph], hi = ph + 1 < at0.length ? at0[ph + 1] : 1, k = seg(u, lo, hi), pulse = 0.35 + 0.35 * Math.sin(t * 4);
        // streaming: the chloroplasts and mitochondria ride the cytoplasm; much faster in the last step
        const fast = ph === 6 ? 1 + 4 * ease(seg(k, 0, 0.25)) : 1; ca += dt * 0.3 * fast; ma -= dt * 0.18 * fast;
        chl.forEach(o => { const a = o.a + ca; o.c.position.set((0.98 * Math.cos(a) + 0.12) * o.r, 0.58 * Math.sin(a) * o.r, o.z); o.c.rotation.set(0.3, a, a * 0.5); });
        mit.forEach(o => { const a = o.a + ma; o.m.position.set(0.92 * Math.cos(a), 0.52 * Math.sin(a), o.z); o.m.rotation.set(a, 0, a + 1); });
        ribF.forEach((r, i) => { r.position.x += 0.0008 * Math.sin(t + i); r.position.y += 0.0008 * Math.cos(t * 1.3 + i); });
        nuc.rotation.y = t * 0.15;
        gWall(ph === 0 ? pulse : 0); gMem(ph === 0 ? pulse * 0.6 : 0); gNuc(ph === 1 ? pulse : 0); gEr(ph === 2 && k < 0.45 ? pulse : 0); gGol(ph === 2 && k >= 0.35 && k < 0.75 ? pulse : 0); gVac(ph === 5 ? pulse * 0.6 : 0);
        // 1: an mRNA strand leaves the nucleus through a pore and reaches the ribosomes of the rough ER
        mrna.forEach((b, i) => { const kk = ease(seg(k, 0.15, 0.85)) - i * 0.03; b.visible = ph === 1 && kk > 0;
          b.position.copy(path([V3(0, 0, 0), V3(0.2, 0.12, 0.2), V3(0.31, 0.2, 0.2), V3(0.42, 0.32, 0.18)], kk)).add(NUC); });
        // 2: a protein vesicle buds off the ER, passes through the Golgi stack and fuses with the membrane
        ves.visible = ph === 2; if (ph === 2) { gol.getWorldPosition(w); S.worldToLocal(w); ves.position.copy(path([V3(-0.5, 0.5, 0.2), V3(-0.45, 0, 0.35), w.clone(), V3(0.2, -0.65, 0.45), V3(0.6, -H / 2 + 0.1, 0.5)], ease(k))); ves.scale.setScalar(k > 0.92 ? 1 - seg(k, 0.92, 1) : 1); }
        // 3: light falls on a chloroplast; sugar and oxygen come out (6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂)
        const c3 = chl[4].c.position; ray.visible = ph === 3 && k < 0.85;
        if (ray.visible) { const pts = []; for (let i = -2; i <= 2; i++) { const s = V3(c3.x + i * 0.08 - 0.3, c3.y + 1.6, c3.z + 0.3); pts.push(s, s.clone().lerp(c3, Math.min(1, k * 3))); } setLines(ray, pts); }
        cm.emissiveIntensity = ph === 3 ? 0.12 : 0; c4m.emissiveIntensity = ph === 3 ? pulse * 1.4 : 0;
        sug.forEach((sp, i) => { const kk = seg(k, 0.3 + i * 0.15, 0.6 + i * 0.15); sp.visible = ph === 3 && kk > 0; sp.position.copy(c3).add(V3(0.1 + 0.25 * kk, 0.1 + 0.35 * kk, 0.15)); sp.material.opacity = 1 - seg(kk, 0.8, 1); });
        o2.forEach((sp, i) => { const kk = seg(k, 0.35 + i * 0.2, 0.75 + i * 0.2); sp.visible = ph === 3 && kk > 0; sp.position.copy(c3).add(V3(-0.2 - 0.3 * kk, 0.15 + 0.4 * kk, 0.2)); });
        // 4: sugar enters a mitochondrion and the energy comes out as ATP
        const m0 = mit[0].m.position; mo.emissive.set('#ff9a3c'); mo.emissiveIntensity = ph === 4 ? pulse : 0;
        if (ph === 4) { sug.forEach((sp, i) => { const kk = seg(k, i * 0.12, 0.4 + i * 0.12); sp.visible = kk > 0 && kk < 1; sp.position.copy(m0).add(V3(0.6 * (1 - kk) + 0.05, 0.5 * (1 - kk) + 0.05, 0.15)); sp.material.opacity = 1; });
          atp.forEach((sp, i) => { const kk = seg(k, 0.45 + i * 0.12, 0.8 + i * 0.12); sp.visible = kk > 0; const a = i * 2.1; sp.position.copy(m0).add(V3(Math.cos(a) * 0.4 * kk, Math.sin(a) * 0.35 * kk + 0.08, 0.2)); }); }
        else atp.forEach(sp => sp.visible = false);
        // 5: water comes in by osmosis; the vacuole swells and presses the membrane against the wall (turgor)
        const sw = ph === 5 ? ease(seg(k, 0.1, 0.7)) : ph === 6 ? 1 - ease(seg(k, 0, 0.3)) : 0;
        vac.scale.set(0.82 + 0.16 * sw, 0.5 + 0.12 * sw, 0.44 + 0.1 * sw); mem.scale.setScalar(1 + 0.025 * sw);
        h2o.forEach((sp, i) => { const kk = seg(k, i * 0.12, 0.45 + i * 0.12), a = i * 1.6 + 0.4; sp.visible = ph === 5 && kk > 0 && kk < 1;
          sp.position.set(0.28 + Math.cos(a) * (1.5 - 1.1 * kk), Math.sin(a) * (0.95 - 0.6 * kk), 0.45); });
        // 6: arrows of the streaming cytoplasm (cyclosis) around the vacuole
        sp.visible = ph === 6; if (ph === 6) { const pts = []; for (let i = 0; i < 6; i++) { const a0 = i / 6 * 6.283 + ca, a1 = a0 + 0.5, p0 = V3(1.12 * Math.cos(a0), 0.7 * Math.sin(a0), 0.55), p1 = V3(1.12 * Math.cos(a1), 0.7 * Math.sin(a1), 0.55);
            const d = p1.clone().sub(p0).normalize(), n = V3(-d.y, d.x, 0).multiplyScalar(0.05); pts.push(p0, p1, p1, p1.clone().sub(d.clone().multiplyScalar(0.08)).add(n), p1, p1.clone().sub(d.clone().multiplyScalar(0.08)).sub(n)); } setLines(sp, pts); }
        S.userData.step = ph; S.userData.badge = lab(P[ph]); };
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
    mitosis(S, A) { return mitosis(S, A); },
    meiosis(S, A) { return divide(S, A, true); },
    tissue(S, A) {
      // one block of plant tissue, every tissue where it really lies: skin with a pore on top, collenchyma and parenchyma inside,
      // a bundle of fibres cut across (their thick walls face the viewer) and the small dividing cells of the meristem at the bottom
      const g = new THREE.Group(); S.add(g); const Z = [-0.3, 0, 0.3];
      const front = (arr) => arr.reduce((m, o) => (!m || o.position.z > m.position.z + 0.01 || (Math.abs(o.position.z - m.position.z) < 0.01 && o.position.x < m.position.x)) ? o : m, null);
      // epidermis: flat, tightly fitting, see-through cells under a waxy cuticle
      const epM = M('#e3f4d6', { transparent: true, opacity: 0.85, roughness: 0.25, clearcoat: 0.6 }), epi = [];
      for (let i = 0; i < 8; i++) for (const z of Z) { const x = -1.05 + i * 0.3; if (Math.abs(x) < 0.2 && z === 0) continue; const c = rbox(0.28, 0.12, 0.28, 0.035, epM); at(c, x, 0.68, z); g.add(c); epi.push(c); }
      g.add(at(rbox(2.44, 0.02, 0.9, 0.01, M('#f4ffe0', { transparent: true, opacity: 0.35, roughness: 0.1, clearcoat: 1 })), 0, 0.755, 0));
      // the stoma: two bean-shaped guard cells with chloroplasts; the pore between them opens and closes
      const gcM = M('#63b84f', { roughness: 0.45 }), gc = [-1, 1].map(sx => { const c = mesh(new THREE.TorusGeometry(0.1, 0.045, 12, 24, Math.PI), gcM); c.rotation.set(Math.PI / 2, 0, sx > 0 ? 0 : Math.PI); c.scale.set(1, 1.6, 1); c.position.set(0, 0.69, 0); g.add(c);
        for (let k = 0; k < 4; k++) { const d = sph(0.014, M('#2e7d32'), 6); const an = (k + 0.5) / 4 * Math.PI; d.position.set(Math.cos(an) * 0.1, Math.sin(an) * 0.1, -0.04); c.add(d); } return c; });
      const pore = at(mesh(new THREE.CircleGeometry(0.06, 24), M('#2b3a24')), 0, 0.66, 0); pore.rotation.x = -Math.PI / 2; g.add(pore);
      // collenchyma (left): living support cells with thickened corners
      const coM = M('#c3e38f', { roughness: 0.5 }), coll = [];
      for (let i = 0; i < 3; i++) for (let r = 0; r < 2; r++) for (const z of Z) { const c = rbox(0.27, 0.22, 0.27, 0.07, coM); at(c, -1.05 + i * 0.29, 0.46 - r * 0.24, z); g.add(c); coll.push(c);
        const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.24, 0.19, 0.24)), new THREE.LineBasicMaterial({ color: '#5f8a2c' })); e.position.copy(c.position); g.add(e); }
      // parenchyma (middle): big, thin-walled, rounded cells with air spaces; each with a nucleus and chloroplasts
      const paM = M('#eef8dc', { transparent: true, opacity: 0.9, roughness: 0.35 }), par = [];
      for (let i = 0; i < 6; i++) for (let r = 0; r < 4; r++) for (const z of Z) { const x = -0.18 + i * 0.25 + (r % 2) * 0.12, y = 0.46 - r * 0.25; if (x > 1.12 || (x > 0.3 && y < 0.05 && y > -0.35)) continue;
        const c = blob(0.125, paM, 0.07, 2, i * 7 + r * 3 + z * 10 + 1); c.scale.set(1, 0.95, 1); at(c, x, y, z); g.add(c); par.push(c);
        const n = sph(0.03, M('#9b7bd0'), 8); n.position.set(0.04, 0.02, 0.07); c.add(n);
        for (let k = 0; k < 3; k++) { const d = sph(0.018, M('#43a047'), 6); d.scale.set(1, 0.5, 1); d.position.set(-0.07 + k * 0.05, -0.05 + k * 0.03, 0.08); c.add(d); } }
      for (let i = 0; i < 3; i++) for (let r = 0; r < 2; r++) for (const z of Z) { const c = blob(0.125, paM, 0.07, 2, 50 + i + r * 3); at(c, -1.05 + i * 0.29, -0.06 - r * 0.25, z); g.add(c); par.push(c); }
      // sclerenchyma (right): a bundle of long dead fibres, walls so thick the hollow inside is a pinhole; cut across, facing us
      const scM = M('#c9a46a', { roughness: 0.75 }), luM = M('#5a4128'), scl = [];
      for (let i = 0; i < 6; i++) for (let r = 0; r < 4; r++) { const x = 0.42 + i * 0.12 + (r % 2) * 0.06, y = -0.02 - r * 0.1; if (x > 1.15) continue;
        const f = cyl(0.058, 0.058, 0.9, scM, 6); f.rotation.x = Math.PI / 2; at(f, x, y, 0); g.add(f); scl.push(f);
        const lu = cyl(0.014, 0.014, 0.905, luM, 6); lu.rotation.x = Math.PI / 2; at(lu, x, y, 0); g.add(lu); }
      // meristem (bottom): small, cube-like cells packed tight, each with a big nucleus; some are dividing
      const meM = M('#f4a9b8', { roughness: 0.5 }), mer = [];
      for (let i = 0; i < 18; i++) for (let r = 0; r < 2; r++) for (const z of [-0.33, -0.2, -0.07, 0.07, 0.2, 0.33]) { const c = rbox(0.12, 0.12, 0.12, 0.025, meM); at(c, -1.1 + i * 0.13, -0.66 - r * 0.13, z); g.add(c); mer.push(c);
        if (z > 0.3) { const n = sph(0.035, M('#7b1fa2'), 10); n.position.z = 0.04; c.add(n); } }
      const divs = mer.filter((c, i) => c.position.z > 0.3 && i % 5 === 0).map(c => { const w = mesh(new THREE.PlaneGeometry(0.002, 0.11), M('#8e244d')); w.scale.x = 0; w.rotation.y = Math.PI / 2; w.position.set(0, 0, 0.061); c.add(w); return { c, w }; });
      A('epi', front(epi.filter(c => c.position.x < -0.5))); A('stoma', pore); A('guard', gc[1]); A('par', front(par.filter(c => c.position.x > 0 && c.position.y > 0.2))); A('coll', front(coll)); A('scl', front(scl)); A('mer', front(mer.filter(c => c.position.x > -0.2)));
      S.userData.cam = { pos: [0.9, 1.1, 3.4], target: [0, 0, 0] };
      // the tissues one by one (STEPS.tissue), from where they are made to what they do: each lights up in turn
      const PK = ['t_mer', 't_epi', 't_par', 't_coll', 't_scl'], at0 = [0, 0.2, 0.4, 0.6, 0.8];
      S.userData.steps = PK; S.userData.at = at0; S.userData.dur = 32;
      const hl = [[meM, '#ff4d8d'], [epM, '#9be15d'], [paM, '#7cff6b'], [coM, '#c6f432'], [scM, '#ffb347']]; hl.forEach(([m, c]) => m.emissive.set(c)); gcM.emissive.set('#7cff6b');
      return t => { const u = loop(t, S.userData.dur); let ph = 0; at0.forEach((x, i) => { if (u >= x) ph = i; }); const pulse = 0.5 + 0.5 * Math.sin(t * 4);
        hl.forEach(([m], i) => m.emissiveIntensity = i === ph ? 0.25 + 0.3 * pulse : 0); gcM.emissiveIntensity = ph === 1 ? 0.25 + 0.3 * pulse : 0;
        // the stoma opens and closes while the skin is shown; the meristem cells divide while it is shown
        const o = ph === 1 ? 0.5 + 0.5 * Math.sin(t * 1.6) : 0.4; gc[0].position.z = -0.012 - 0.03 * o; gc[1].position.z = 0.012 + 0.03 * o; pore.scale.set(0.35 + 0.75 * o, 0.35 + 0.75 * o, 1);
        divs.forEach((d, i) => { const v = ph === 0 ? loop(t * 0.5 + i * 0.37, 1) : 0, k = seg(v, 0.2, 0.6); d.c.scale.set(1 + 0.25 * Math.sin(k * Math.PI), 1, 1); d.w.visible = v > 0.45 && v < 0.95; d.w.scale.y = Math.max(0.01, seg(v, 0.45, 0.7)); });
        S.userData.step = ph; S.userData.badge = lab(PK[ph]); };
    },
    xylem(S, A) {
      // a vascular bundle opened lengthwise: on the left the xylem (vessel elements stacked into an open pipe, their walls
      // thickened by rings and a spiral, pits in the wall; narrow tapered tracheids beside them), on the right the phloem
      // (sieve-tube elements joined by sieve plates, each with its companion cell and nucleus). Water rises, sugar sinks.
      const H = 2.8, y0 = -H / 2, up = [], dn = [];
      const wall = ctex(256, 512, (c, w, h) => { c.fillStyle = '#efd9a6'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 160; i++) { const x = rnd() * w, y = rnd() * h; c.fillStyle = 'rgba(150,105,45,.55)'; c.beginPath(); c.ellipse(x, y, 5, 3, 0, 0, 7); c.fill(); c.fillStyle = '#f7e7c0'; c.beginPath(); c.ellipse(x, y, 2.2, 1.2, 0, 0, 7); c.fill(); } });
      wall.wrapS = wall.wrapT = THREE.RepeatWrapping; wall.repeat.set(2, 3);
      const wallM = M('#ffffff', { map: wall, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false, roughness: 0.6 });
      const lig = M('#9c6a2c', { roughness: 0.5, clearcoat: 0.4, emissive: '#ffb347' }), trM = wallM.clone(); trM.emissive.set('#ffd166');
      // vessels: three elements each, end walls dissolved (only a rim left), so the pipe is open
      const vx = [-1.15, -0.72];
      vx.forEach((x, vi) => { const r = 0.19, n = 3, L = H / n;
        for (let e = 0; e < n; e++) { const yc = y0 + L * (e + 0.5);
          S.add(at(cyl(r, r, L - 0.02, wallM, 32, true), x, yc, 0));
          if (e) put(S, at(mesh(new THREE.TorusGeometry(r, 0.022, 8, 32), lig), x, y0 + L * e, 0)).rotation.x = Math.PI / 2;   // the perforation rim
          if ((e + vi) % 2) { const pts = []; for (let k = 0; k <= 120; k++) { const q = k / 120, a = q * Math.PI * 2 * 7; pts.push(V3(x + Math.cos(a) * r * 0.97, yc - L / 2 + 0.03 + q * (L - 0.06), Math.sin(a) * r * 0.97)); } S.add(tube(pts, 0.012, lig, 240)); }
          else for (let k = 0; k < 6; k++) put(S, at(mesh(new THREE.TorusGeometry(r * 0.97, 0.013, 6, 32), lig), x, yc - L / 2 + 0.08 + k * (L - 0.16) / 5, 0)).rotation.x = Math.PI / 2; }
        for (let k = 0; k < 9; k++) { const d = sph(0.04, M('#3a86ff', { emissive: '#1d4ed8', emissiveIntensity: 0.35, roughness: 0.15, clearcoat: 1 }), 16); S.add(d); up.push({ d, x, r: r * 0.5, o: k / 9 + vi * 0.05, a: k * 2.1 }); } });
      // tracheids: long narrow cells with tapered ends, side by side behind the vessels
      for (let k = 0; k < 2; k++) { const x = -0.45 + k * 0.0, z = -0.18 + k * 0.36, prof = [];
        for (let i = 0; i <= 24; i++) { const q = i / 24, rr = 0.075 * Math.min(1, Math.sin(Math.PI * q) * 3); prof.push(new THREE.Vector2(Math.max(0.004, rr), y0 + 0.1 + q * (H - 0.2))); }
        S.add(at(mesh(new THREE.LatheGeometry(prof, 20), trM), x, 0, z));
        for (let i = 0; i < 10; i++) put(S, at(mesh(new THREE.TorusGeometry(0.07, 0.008, 6, 20), lig), x, y0 + 0.4 + i * 0.22, z)).rotation.x = Math.PI / 2; }
      // phloem: sieve tubes (living, green-grey) with sieve plates; companion cells beside them
      const plateT = ctex(256, 256, (c, w, h) => { c.fillStyle = '#5f8f3a'; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, 7); c.fill(); c.fillStyle = '#e9f5d8';
        for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const x = w / 2 + i * 26 + (j % 2) * 13, y = h / 2 + j * 24; if ((x - w / 2) ** 2 + (y - h / 2) ** 2 < (w / 2 - 16) ** 2) { c.beginPath(); c.arc(x, y, 8, 0, 7); c.fill(); } } });
      const plateM = M('#ffffff', { map: plateT, alphaTest: 0, side: THREE.DoubleSide, roughness: 0.5 });
      const sieveM = M('#b9dc95', { transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false, roughness: 0.35, clearcoat: 0.6 });
      const plates = [], comps = [], compM = M('#7fb24f', { transparent: true, opacity: 0.85, roughness: 0.4, emissive: '#b5ff6b' }); plateM.emissive.set('#9be15d');
      [0.3, 0.82].forEach((x, i) => { const r = 0.16;
        S.add(at(cyl(r, r, H, sieveM, 32, true), x, 0, 0));
        for (let k = 1; k < 4; k++) { const p = mesh(new THREE.CircleGeometry(r, 32), plateM); p.rotation.x = -Math.PI / 2; at(p, x, y0 + k * H / 4, 0); S.add(p); plates.push(p); }
        for (let k = 0; k < 4; k++) { const yc = y0 + (k + 0.5) * H / 4, cc = cap(0.055, H / 4 - 0.2, compM); at(cc, x + r + 0.06, yc, 0.04); S.add(cc); comps.push(cc);
          S.add(at(sph(0.035, M('#6a4c93', { roughness: 0.3, clearcoat: 0.5 }), 12), x + r + 0.07, yc + 0.05, 0.085)); }
        for (let k = 0; k < 8; k++) { const s = mesh(new THREE.OctahedronGeometry(0.04), M('#ffb703', { emissive: '#fb8500', emissiveIntensity: 0.35, roughness: 0.2, clearcoat: 1 })); S.add(s); dn.push({ s, x, o: k / 8 + i * 0.07, a: k * 1.7 }); } });
      // the boundary between them: a strip of dividing cambium cells
      const cambM = M('#d8e9b0', { roughness: 0.6, emissive: '#5fd06a' }); for (let k = 0; k < 9; k++) S.add(at(rbox(0.09, 0.28, 0.22, 0.03, cambM), 0.02, y0 + 0.17 + k * 0.31, 0));
      A('xyl', V3(-0.93, -0.75, 0.2)); A('phl', V3(0.56, 1.05, 0.18)); A('sieve', plates[4] || plates[1]); A('comp', comps[2] || comps[0]);
      S.userData.cam = { pos: [1.7, 0.9, 4.2], target: [-0.15, 0, 0] };
      // the bundle part by part (STEPS.xylem): vessels carry water up, tracheids too, sieve tubes carry sugar down, the companion cells run them, the cambium makes new ones
      const PK = ['x_vessel', 'x_trach', 'x_sieve', 'x_comp', 'x_camb'], at0 = [0, 0.2, 0.4, 0.6, 0.8];
      S.userData.steps = PK; S.userData.at = at0; S.userData.dur = 32;
      return t => { const uu = loop(t, S.userData.dur); let ph = 0; at0.forEach((x, i) => { if (uu >= x) ph = i; }); const pulse = 0.5 + 0.5 * Math.sin(t * 4);
        [lig, trM, plateM, compM, cambM].forEach((m, i) => m.emissiveIntensity = i === ph ? 0.25 + 0.35 * pulse : 0);
        up.forEach(o => { const u = loop(t * 0.22 + o.o, 1), a = o.a + t * 1.5; o.d.position.set(o.x + Math.cos(a) * o.r, y0 + H * u, Math.sin(a) * o.r); o.d.visible = (ph === 0 || ph === 1) && u > 0.02 && u < 0.98; });
        dn.forEach(o => { const u = loop(t * 0.15 + o.o, 1), a = o.a + t; o.s.position.set(o.x + Math.cos(a) * 0.06, -y0 - H * u, Math.sin(a) * 0.06); o.s.rotation.set(t, t * 1.3, 0); o.s.visible = (ph === 2 || ph === 3) && u > 0.02 && u < 0.98; });
        S.userData.step = ph; S.userData.badge = lab(PK[ph]); };
    },
    root(S, A) {
      // one root tip, as under a microscope: cap, dividing cells, stretching cells, root hairs, the conducting part with a side root.
      // The texture draws the cells: tiny and dense in the meristem, longer and longer in the elongation zone.
      const Y0 = -1.3, Y1 = 1.4, L = Y1 - Y0, R = 0.24, dome = k => Math.sqrt(Math.max(0, 1 - (1 - k) * (1 - k))), zs = { cap: -1.12, div: -0.85, el: -0.3, abs: 0.55 };
      const vOf = y => (y - Y0) / L;
      const tex = ctex(256, 1024, (c, w, h) => {
        const band = (y0, y1, col) => { c.fillStyle = col; c.fillRect(0, (1 - vOf(y1)) * h, w, (vOf(y1) - vOf(y0)) * h + 1); };
        band(Y0, zs.div, '#f4b6c2'); band(zs.div, zs.el, '#f7e2c4'); band(zs.el, zs.abs, '#f3e8cc'); band(zs.abs, Y1, '#e3cfa6');
        const g2 = c.createLinearGradient(0, (1 - vOf(zs.div + 0.12)) * h, 0, (1 - vOf(zs.div - 0.12)) * h); g2.addColorStop(0, 'rgba(247,226,196,0)'); g2.addColorStop(1, 'rgba(244,182,194,1)');
        c.fillStyle = g2; c.fillRect(0, (1 - vOf(zs.div + 0.12)) * h, w, (0.24 / L) * h);
        let v = 0; const cw = w / 26;
        while (v < 1) { const y = Y0 + v * L, rh = y < zs.div ? 5 : y < zs.el ? 5 + 18 * ((y - zs.div) / (zs.el - zs.div)) : 23; const py = (1 - v) * h - rh;
          for (let i = 0; i < 26; i++) { const ox = (Math.floor(v * 400) % 2) * cw / 2; c.strokeStyle = 'rgba(120,70,40,.28)'; c.lineWidth = 1; c.beginPath(); c.roundRect(i * cw + ox + 0.6, py + 0.6, cw - 1.2, rh - 1.2, 2); c.stroke();
            if (y < zs.div && y > zs.cap - 0.02) { c.fillStyle = 'rgba(120,30,70,.55)'; c.beginPath(); c.arc(i * cw + ox + cw / 2, py + rh / 2, 1.6, 0, 7); c.fill(); } }
          v += rh / h; } });
      tex.wrapS = THREE.RepeatWrapping;
      const prof = []; for (let i = 0; i <= 90; i++) { const y = Y0 + i / 90 * L, k = Math.min(1, (y - Y0) / 0.8); prof.push(new THREE.Vector2(i ? R * dome(k) : 0, y)); }
      const root = new THREE.Group(); S.add(root);
      const body = mesh(new THREE.LatheGeometry(prof, 48), M('#ffffff', { map: tex, roughness: 0.55, clearcoat: 0.2 })); root.add(body);
      // the central cylinder (xylem and phloem) inside: the cut shows it
      const sp = []; for (let i = 0; i <= 40; i++) { const y = zs.div + 0.1 + i / 40 * (Y1 - zs.div - 0.1), k = Math.min(1, (y - zs.div - 0.1) / 0.25); sp.push(new THREE.Vector2(i ? 0.075 * dome(k) : 0, y)); }
      const stele = mesh(new THREE.LatheGeometry(sp, 32), M('#d9a93a', { roughness: 0.5, emissive: '#ffb703', emissiveIntensity: 0 })); root.add(stele);
      // the root cap: a translucent hood over the tip that wears away and is renewed
      const cp = []; for (let i = 0; i <= 24; i++) { const y = Y0 - 0.04 + i / 24 * (zs.cap - Y0 + 0.06), k = Math.min(1, (y - Y0 + 0.04) / 0.84); cp.push(new THREE.Vector2(i ? (R + 0.02) * dome(k) : 0, y)); }
      const capM = mesh(new THREE.LatheGeometry(cp, 40), M('#b9784a', { transparent: true, opacity: 0.7, roughness: 0.8, side: THREE.DoubleSide, depthWrite: false })); root.add(capM);
      const shed = []; for (let i = 0; i < 6; i++) { const c = sph(0.025, M('#b9784a', { transparent: true }), 10); root.add(c); shed.push({ c, a: rnd() * 6.3, o: i / 6 }); }
      // root hairs: outgrowths of single skin cells, longer the higher (older) they are
      const hairM = M('#fffaf0', { roughness: 0.4, transparent: true, opacity: 0.92 }); const hairs = [];
      for (let i = 0; i < 140; i++) { const y = zs.el + 0.04 + rnd() * (zs.abs - zs.el - 0.06), a = rnd() * 6.283, l = 0.06 + 0.42 * ((y - zs.el) / (zs.abs - zs.el)) * (0.7 + rnd() * 0.3);
        const d = V3(Math.cos(a), 0, Math.sin(a)), p0 = d.clone().multiplyScalar(R * 0.96).setY(y);
        const h = tube([p0, p0.clone().addScaledVector(d, l * 0.5).setY(y - 0.015), p0.clone().addScaledVector(d, l).setY(y - 0.05 * l)], 0.0055, hairM, 6); root.add(h); hairs.push({ h, a, y, l }); }
      // a side root: it starts inside, at the central cylinder, and breaks out through the cortex
      const latM = M('#e3cfa6', { roughness: 0.6, emissive: '#ff8c42', emissiveIntensity: 0 }); root.add(tube([V3(0.04, 0.85, 0), V3(0.26, 0.78, 0.05), V3(0.55, 0.62, 0.1), V3(0.85, 0.42, 0.14)], 0.045, latM, 24));
      const W = []; for (let i = 0; i < 22; i++) { const d = sph(0.022, M('#3a86ff', { emissive: '#1d4ed8', emissiveIntensity: 0.35 }), 8); root.add(d); const hh = hairs[Math.floor(rnd() * hairs.length)]; W.push({ d, hh, o: rnd() }); }
      const mk = (y, k = 1) => { const o = new THREE.Object3D(); o.position.set(R * 0.72 * k, y, R * 0.72 * k); root.add(o); return o; };
      A('cap', mk(Y0 + 0.06, 0.6)); A('zdiv', mk((zs.cap + zs.div) / 2)); A('zel', mk((zs.div + zs.el) / 2)); A('zabs', hairs.reduce((m, o) => (o.a > 0.3 && o.a < 1.2 && o.l > (m ? m.l : 0)) ? o : m, null).h); A('zcon', mk(1.05));
      S.userData.cam = { pos: [1.2, 0.2, 3.6], target: [0, 0, 0] };
      // the root at work, step by step (STEPS.root): each zone is lit in turn by a glowing sleeve over it
      const P = ['r_cap', 'r_div', 'r_el', 'r_abs', 'r_con', 'r_lat'], at0 = [0, 0.16, 0.33, 0.5, 0.68, 0.85];
      S.userData.steps = P; S.userData.at = at0; S.userData.dur = 36;
      const sleeve = (y0, y1, col) => { const q = []; for (let i = 0; i <= 30; i++) { const y = y0 + i / 30 * (y1 - y0), k = Math.min(1, (y - Y0) / 0.8); q.push(new THREE.Vector2((R + 0.03) * Math.max(0.05, dome(k)), y)); }
        const m = mesh(new THREE.LatheGeometry(q, 48), M(col, { transparent: true, opacity: 0, emissive: col, emissiveIntensity: 0.6, depthWrite: false, side: THREE.DoubleSide })); m.visible = false; root.add(m); return m; };
      const sl = [sleeve(Y0 - 0.06, zs.cap, '#ff9f1c'), sleeve(zs.cap, zs.div, '#ff4d6d'), sleeve(zs.div, zs.el, '#ffd166'), sleeve(zs.el, zs.abs, '#4cc9f0')];
      // growth arrows under the tip (the dividing and stretching cells push the tip down through the soil)
      const arw = lines('#c1121f'); arw.material.opacity = 0.9; root.add(arw);
      return t => { const u = loop(t, S.userData.dur); let ph = 0; at0.forEach((x, i) => { if (u >= x) ph = i; });
        const lo = at0[ph], hi = ph + 1 < at0.length ? at0[ph + 1] : 1, k = seg(u, lo, hi), pulse = 0.5 + 0.5 * Math.sin(t * 4);
        sl.forEach((m, i) => { m.visible = i === ph; m.material.opacity = 0.14 + 0.14 * pulse; });
        stele.material.emissiveIntensity = ph === 4 ? 0.25 + 0.4 * pulse : 0; latM.emissiveIntensity = ph === 5 ? 0.3 + 0.5 * pulse : 0;
        arw.visible = ph === 1 || ph === 2; if (arw.visible) { const y = Y0 - 0.12 - 0.12 * k, pts = []; for (const x of [-0.12, 0, 0.12]) pts.push(V3(x, y + 0.1, 0.3), V3(x, y - 0.1, 0.3), V3(x, y - 0.1, 0.3), V3(x - 0.04, y - 0.05, 0.3), V3(x, y - 0.1, 0.3), V3(x + 0.04, y - 0.05, 0.3)); setLines(arw, pts); }
        // the stretching cells: the zone grows longer and the tip moves down
        root.scale.y = ph === 2 ? 1 + 0.06 * ease(k) : 1;
        W.forEach(o => { const u = ph === 3 ? Math.min(0.69, loop(t * 0.35 + o.o, 1)) : ph === 4 ? 0.7 + 0.3 * loop(t * 0.35 + o.o, 1) : -1, { a, y, l } = o.hh; let r, yy;
          o.d.visible = u >= 0; if (u < 0) return;
          if (u < 0.45) { r = R + l * (1 - u / 0.45); yy = y; } else if (u < 0.7) { r = R - (R - 0.06) * (u - 0.45) / 0.25; yy = y; } else { r = 0.04; yy = y + (u - 0.7) * 2.6; }
          o.d.position.set(Math.cos(a) * r, yy, Math.sin(a) * r); o.d.visible = yy < Y1 - 0.05; });
        shed.forEach(o => { const u = loop(t * 0.3 + o.o, 1); o.c.visible = ph === 0; o.c.position.set(Math.cos(o.a) * (0.16 + u * 0.25), Y0 + 0.08 - u * 0.25, Math.sin(o.a) * (0.16 + u * 0.25)); o.c.material.opacity = 0.8 * (1 - u); });
        S.userData.step = ph; S.userData.badge = lab(P[ph]); };
    },
    stem(S, A) {
      // a piece of a tree trunk with a wedge cut out: on the cut faces the layers as they look on a real cut
      const R = 1, Hh = 1.7, y0 = -0.85, th0 = 1.45, thL = 1.5 * Math.PI;
      const rad = { pith: 0.14, wood: 0.7, camb: 0.725, bast: 0.81, bark: 1 };
      const ringsR = [0.2, 0.27, 0.33, 0.4, 0.46, 0.52, 0.57, 0.62, 0.66, 0.7];
      const drawLayers = (c, w, h, rOf, horiz) => {   // horiz: a cut through the axis (stripes); else the top (circles)
        const band = (r0, r1, col) => { c.fillStyle = col; if (horiz) c.fillRect(rOf(r0), 0, rOf(r1) - rOf(r0), h); else { c.beginPath(); c.arc(w / 2, h / 2, rOf(r1), 0, 7); c.arc(w / 2, h / 2, rOf(r0), 0, 7, true); c.fill(); } };
        band(0, rad.pith, '#f6e9c8'); band(rad.pith, rad.wood, '#e9cd95'); band(rad.wood, rad.camb, '#5fbf62'); band(rad.camb, rad.bast, '#b9c98a'); band(rad.bast, rad.bark, '#6b4428');
        ringsR.forEach((r, i) => { const r0 = i ? ringsR[i - 1] : rad.pith, g = horiz ? c.createLinearGradient(rOf(r0), 0, rOf(r), 0) : c.createRadialGradient(w / 2, h / 2, rOf(r0), w / 2, h / 2, rOf(r));
          g.addColorStop(0, '#f1d9a6'); g.addColorStop(0.7, '#e3c084'); g.addColorStop(1, '#b8874c'); c.fillStyle = g;
          if (horiz) c.fillRect(rOf(r0), 0, rOf(r) - rOf(r0), h); else { c.beginPath(); c.arc(w / 2, h / 2, rOf(r), 0, 7); c.arc(w / 2, h / 2, rOf(r0), 0, 7, true); c.fill(); } });
        c.globalAlpha = 0.25; c.strokeStyle = '#9a6a3a'; for (let i = 0; i < 70; i++) { c.lineWidth = 1; c.beginPath();
          if (horiz) { const y = rnd() * h; c.moveTo(rOf(rad.pith), y); c.lineTo(rOf(rad.wood), y + (rnd() - 0.5) * 6); } else { const a = rnd() * 6.283; c.moveTo(w / 2 + Math.cos(a) * rOf(rad.pith), h / 2 + Math.sin(a) * rOf(rad.pith)); c.lineTo(w / 2 + Math.cos(a) * rOf(rad.wood), h / 2 + Math.sin(a) * rOf(rad.wood)); } c.stroke(); }
        c.globalAlpha = 0.35; c.fillStyle = '#3b2414'; for (let i = 0; i < 500; i++) { const r = rad.bast + rnd() * (rad.bark - rad.bast); if (horiz) c.fillRect(rOf(r), rnd() * h, 2, 4 + rnd() * 10); else { const a = rnd() * 6.283; c.fillRect(w / 2 + Math.cos(a) * rOf(r), h / 2 + Math.sin(a) * rOf(r), 2, 2); } } c.globalAlpha = 1; };
      const top = ctex(512, 512, (c, w, h) => drawLayers(c, w, h, r => r * w / 2, false));
      const side = ctex(512, 256, (c, w, h) => drawLayers(c, w, h, r => r * w, true));
      const bark = noiseTex('#6b4428', '#2b170b', 700, 512, 256, 26); bark.wrapS = THREE.RepeatWrapping; bark.repeat.set(3, 1);
      const g = new THREE.Group(); g.position.y = y0 + Hh / 2; S.add(g);
      const cylG = new THREE.CylinderGeometry(R, R, Hh, 96, 8, true, th0, thL), P = cylG.attributes.position;
      for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), a = Math.atan2(z, x), k = 1 + 0.025 * Math.sin(a * 23) + 0.012 * Math.sin(a * 57 + P.getY(i) * 3); P.setX(i, x * k); P.setZ(i, z * k); }
      cylG.computeVertexNormals(); g.add(mesh(cylG, M('#ffffff', { map: bark, roughness: 0.95, clearcoat: 0 })));
      const capG = new THREE.CircleGeometry(R, 96, th0 - Math.PI / 2, thL); capG.rotateX(-Math.PI / 2); const uv = capG.attributes.uv, CP = capG.attributes.position;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, CP.getX(i) / (2 * R) + 0.5, -CP.getZ(i) / (2 * R) + 0.5);
      const topM = mesh(capG, M('#ffffff', { map: top, roughness: 0.7, clearcoat: 0.1 })); topM.position.y = Hh / 2; g.add(topM);
      const botM = mesh(capG.clone(), M('#d9bb85')); botM.rotation.x = Math.PI; botM.position.y = -Hh / 2; g.add(botM);
      // the two cut faces of the wedge
      [th0, th0 + thL].forEach((th, i) => { const pl = mesh(new THREE.PlaneGeometry(R, Hh), M('#ffffff', { map: side, side: THREE.DoubleSide, roughness: 0.75, clearcoat: 0.1 }));
        pl.geometry.translate(R / 2, 0, 0); pl.rotation.y = th - Math.PI / 2; g.add(pl); });
      const camb = mesh(new THREE.CylinderGeometry(rad.camb, rad.camb, 0.01, 96, 1, true, th0, thL), M('#5fd06a', { emissive: '#1f9d45', emissiveIntensity: 0.3 })); camb.position.y = Hh / 2 + 0.006; camb.scale.set(1, 1, 1); g.add(camb);
      // water rises in the young wood, sugar sinks in the bast (in the open wedge)
      const W = [], Sg = [], wedge = th0 + thL + 0.03;
      for (let i = 0; i < 18; i++) { const d = sph(0.022, M('#3a86ff', { emissive: '#1d4ed8', emissiveIntensity: 0.5 }), 10); g.add(d); W.push({ d, a: (i % 2 ? th0 - 0.03 : wedge), r: 0.5 + rnd() * 0.18, o: rnd() }); }
      for (let i = 0; i < 12; i++) { const d = mesh(new THREE.OctahedronGeometry(0.024), M('#ffb703', { emissive: '#fb8500', emissiveIntensity: 0.5 })); g.add(d); Sg.push({ d, a: (i % 2 ? th0 - 0.03 : wedge), r: 0.76 + rnd() * 0.04, o: rnd() }); }
      const pA = (r, a, y) => V3(Math.sin(a) * r, y, Math.cos(a) * r), aT = th0 + thL - 0.3;
      const yT = y0 + Hh; A('bark', pA(1.0, th0 + 0.25, yT - 0.6)); A('bast', pA(0.77, th0 + 0.02, yT - 0.9)); A('camb', pA(0.72, th0 + 0.02, yT - 0.35)); A('wood', pA(0.45, th0 + thL - 0.02, yT - 0.5)); A('pith', V3(0, yT, 0)); A('rings', pA(0.5, th0 + thL * 0.75, yT));
      S.userData.cam = { pos: [2.4, 2.4, 3.0], target: [0, 0, 0] };
      // the stem at work, step by step (STEPS.stem): bark, water up the wood, sugar down the bast, the cambium, a year's ring
      const PK = ['st_bark', 'st_water', 'st_sugar', 'st_camb', 'st_rings'], at0 = [0, 0.2, 0.4, 0.6, 0.8];
      S.userData.steps = PK; S.userData.at = at0; S.userData.dur = 32;
      const band = (r0, r1, col) => { const m = mesh(new THREE.RingGeometry(r0, r1, 96, 1, th0 - Math.PI / 2, thL), M(col, { transparent: true, opacity: 0, emissive: col, emissiveIntensity: 0.7, depthWrite: false, side: THREE.DoubleSide }));
        m.rotation.x = -Math.PI / 2; m.position.y = Hh / 2 + 0.012; m.visible = false; g.add(m); return m; };
      const bd = [band(rad.bast, rad.bark, '#ff9f1c'), band(rad.pith, rad.wood, '#4cc9f0'), band(rad.camb, rad.bast, '#ffd166'), band(rad.wood - 0.005, rad.camb + 0.01, '#5fd06a')];
      const ring = band(0.2, 0.215, '#e63946'); ring.material.emissiveIntensity = 1;
      return t => { const u = loop(t, S.userData.dur); let ph = 0; at0.forEach((x, i) => { if (u >= x) ph = i; });
        const lo = at0[ph], hi = ph + 1 < at0.length ? at0[ph + 1] : 1, k = seg(u, lo, hi), pulse = 0.5 + 0.5 * Math.sin(t * 4);
        bd.forEach((m, i) => { m.visible = i === ph; m.material.opacity = 0.25 + 0.25 * pulse; });
        W.forEach(o => { const v = loop(t * 0.25 + o.o, 1); o.d.visible = ph === 1 || ph === 4; o.d.position.copy(pA(o.r, o.a, -Hh / 2 + Hh * v)); });
        Sg.forEach(o => { const v = loop(t * 0.18 + o.o, 1); o.d.visible = ph === 2 || ph === 4; o.d.position.copy(pA(o.r, o.a, Hh / 2 - Hh * v)); o.d.rotation.y = t; });
        camb.material.emissiveIntensity = ph === 3 ? 0.4 + 0.6 * pulse : 0.2;
        // one ring a year: the cambium lays down wood ring after ring, from the pith outward
        ring.visible = ph === 4; if (ring.visible) { const n = Math.min(ringsR.length - 1, Math.floor(ease(k) * ringsR.length)), r1 = ringsR[n];
          ring.scale.setScalar(r1 / 0.215); ring.material.opacity = 0.9; }
        S.userData.step = ph; S.userData.badge = lab(PK[ph]); };
    },
    leaf(S, A) {
      // a block cut out of a leaf: rounded cells with chloroplasts, as under a microscope
      const D = 0.9, g = new THREE.Group(); S.add(g);
      const chlM = M('#2f8f2f', { roughness: 0.5 }), cellM = (c, o = 0.55) => M(c, { transparent: true, opacity: o, roughness: 0.35, depthWrite: false });
      const cellBox = (w, h, d, x, y, z, col, nChl, o) => { const b = rbox(w, h, d, Math.min(w, h, d) * 0.3, cellM(col, o)); at(b, x, y, z); g.add(b);
        for (let i = 0; i < nChl; i++) { const c = sph(0.022, chlM, 10); c.scale.set(1.5, 0.7, 1); at(c, x + (rnd() - 0.5) * w * 0.8, y + (rnd() - 0.5) * h * 0.85, z + (rnd() - 0.5) * d * 0.8); g.add(c); } return b; };
      for (let i = 0; i < 12; i++) for (let z = -1; z <= 1; z++) cellBox(0.21, 0.1, 0.28, -1.21 + i * 0.22, 0.62, z * 0.3, '#dff3cf', 0, 0.75);
      g.add(at(rbox(2.68, 0.03, D + 0.02, 0.012, M('#f6f3b0', { transparent: true, opacity: 0.7, clearcoat: 0.9, clearcoatRoughness: 0.05 })), 0, 0.685, 0));
      for (let i = 0; i < 16; i++) for (let z = -1; z <= 1; z++) { const c = cap(0.065, 0.24, cellM('#7cc263', 0.6)); at(c, -1.2 + i * 0.16, 0.37, z * 0.28); g.add(c);
        for (let k = 0; k < 9; k++) { const q = sph(0.02, chlM, 8); q.scale.set(1.4, 0.7, 1); at(q, c.position.x + Math.cos(k * 2.1) * 0.05, 0.25 + k * 0.028, c.position.z + Math.sin(k * 2.1) * 0.05); g.add(q); } }
      for (let i = 0; i < 26; i++) { const b = blob(0.11, cellM('#a6d98f', 0.6), 0.25, 3, i); at(b, -1.15 + rnd() * 2.3, -0.12 - rnd() * 0.3, (rnd() - 0.5) * 0.7); b.scale.set(1.1, 0.8, 1); g.add(b);
        for (let k = 0; k < 4; k++) { const q = sph(0.02, chlM, 8); at(q, b.position.x + (rnd() - 0.5) * 0.14, b.position.y + (rnd() - 0.5) * 0.1, b.position.z + (rnd() - 0.5) * 0.14); g.add(q); } }
      const vein = new THREE.Group(); vein.add(at(blob(0.15, M('#6aa9e9'), 0.15, 4, 2), 0, 0.03, 0), at(blob(0.13, M('#f5c26b'), 0.15, 4, 5), 0, -0.2, 0)); vein.children.forEach(c => c.scale.z = D / 0.28);
      vein.add(at(blob(0.24, cellM('#cfe8b8', 0.35), 0.1, 3, 7), 0, -0.08, 0)); vein.children[2].scale.set(1, 1.15, D / 0.45); at(vein, 0.75, -0.05, 0); g.add(vein);
      for (let i = 0; i < 12; i++) { if (i === 6 || i === 7) continue; for (let z = -1; z <= 1; z++) cellBox(0.21, 0.09, 0.28, -1.21 + i * 0.22, -0.62, z * 0.3, '#dff3cf', 0, 0.75); }
      const gcs = [-1, 1].map(s => { const c = mesh(new THREE.TorusGeometry(0.075, 0.035, 12, 24, Math.PI), M('#4fae4f')); c.rotation.set(Math.PI / 2, 0, s > 0 ? Math.PI / 2 : -Math.PI / 2); at(c, 0.12, -0.62, 0); g.add(c); return c; });
      const rays = []; for (let i = 0; i < 5; i++) { const r = cyl(0.015, 0.015, 1.2, T('#ffd166', 0.6, { emissive: '#ffb703', emissiveIntensity: 0.6 }), 6); r.rotation.z = 0.35; at(r, -0.9 + i * 0.4, 1.35, 0); S.add(r); rays.push(r); }
      const gas = []; for (let i = 0; i < 10; i++) { const inn = i % 2 === 0, d = sph(0.035, M(inn ? '#8d99ae' : '#90e0ef', { emissive: inn ? '#000' : '#48cae4', emissiveIntensity: 0.3 }), 8); S.add(d); gas.push({ d, inn, o: i / 10 }); }
      A('upep', V3(-1.0, 0.68, 0.45)); A('pal', V3(-0.7, 0.4, 0.45)); A('spg', V3(-0.6, -0.25, 0.45)); A('vein', vein); A('stoma', V3(0.12, -0.66, 0.1)); A('co2', V3(-0.35, -1.05, 0)); A('o2', V3(0.55, -0.85, 0)); A('sun', rays[1]);
      S.userData.cam = { pos: [1.4, 0.9, 3.9], target: [0, 0.05, 0] };
      // photosynthesis in the leaf, step by step (STEPS.leaf): light, CO₂ in, sugar made and sent to the vein, O₂ and water out, the stoma closes
      const PK = ['l_light', 'l_co2', 'l_sugar', 'l_o2', 'l_close'], at0 = [0, 0.2, 0.4, 0.6, 0.8];
      S.userData.steps = PK; S.userData.at = at0; S.userData.dur = 32; chlM.emissive.set('#7cff6b');
      const sug = []; for (let i = 0; i < 10; i++) { const d = mesh(new THREE.OctahedronGeometry(0.026), M('#ffb703', { emissive: '#fb8500', emissiveIntensity: 0.5 })); d.visible = false; g.add(d); sug.push({ d, x: -1.1 + i * 0.2, o: i / 10 }); }
      const wat = []; for (let i = 0; i < 8; i++) { const d = sph(0.022, M('#3a86ff', { emissive: '#1d4ed8', emissiveIntensity: 0.5 }), 8); d.visible = false; g.add(d); wat.push({ d, x: -1.1 + i * 0.25, o: i / 8 }); }
      return t => { const u = loop(t, S.userData.dur); let ph = 0; at0.forEach((x, i) => { if (u >= x) ph = i; });
        const lo = at0[ph], hi = ph + 1 < at0.length ? at0[ph + 1] : 1, k = seg(u, lo, hi), pulse = 0.5 + 0.5 * Math.sin(t * 4);
        rays.forEach((r, i) => { r.visible = ph < 4; r.material.opacity = ph === 0 ? 0.55 + 0.35 * Math.sin(t * 3 + i) : 0.3; });
        chlM.emissiveIntensity = ph === 0 || ph === 2 ? 0.25 + 0.35 * pulse : 0;
        gas.forEach(o => { const v = loop(t * 0.3 + o.o, 1); if (o.inn) o.d.position.set(0.12 + 0.1 * Math.sin(v * 9), -1.1 + 1.3 * v, 0); else o.d.position.set(0.12 + 0.3 * v, 0.15 - 1.3 * v, 0.05);
          o.d.visible = v < 0.97 && (o.inn ? ph === 1 || ph === 2 : ph === 3); });
        // sugar from the palisade cells runs to the phloem of the vein; water comes out of the xylem to the cells
        sug.forEach(o => { const v = loop(t * 0.35 + o.o, 1); o.d.visible = ph === 2; o.d.position.set(o.x + (0.75 - o.x) * v, 0.3 - 0.55 * v, 0.46); o.d.rotation.y = t; });
        wat.forEach(o => { const v = loop(t * 0.3 + o.o, 1); o.d.visible = ph === 0 || ph === 3; o.d.position.set(0.75 + (o.x - 0.75) * v, -0.02 + 0.35 * v, 0.46); });
        // the guard cells: open in light, closed in the last step (heat or night: the leaf keeps its water)
        const op = ph === 4 ? 1 - ease(seg(k, 0, 0.4)) : 0.7 + 0.3 * Math.sin(t * 0.8); gcs[0].position.x = 0.12 - 0.02 - 0.03 * op; gcs[1].position.x = 0.12 + 0.02 + 0.03 * op;
        S.userData.step = ph; S.userData.badge = lab(PK[ph]); };
    },
    flower(S, A) {
      // a lily-like flower cut lengthwise (as in a textbook): the back half solid, the front half a faint ghost, so the inside reads as part of a whole flower
      const g = new THREE.Group(); S.add(g); g.position.y = -0.3;
      const mk = (x, y, z) => { const o = new THREE.Object3D(); o.position.set(x, y, z); g.add(o); return o; };   // label anchors ride in the flower's own frame
      const stemM = M('#4f9a3a', { roughness: 0.55 });
      const petMap = ctex(128, 256, (c, w, h) => { const gr = c.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, '#fff6c9'); gr.addColorStop(0.22, '#ffd0e2'); gr.addColorStop(0.7, '#f06aa2'); gr.addColorStop(1, '#d63a7e'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
        c.strokeStyle = 'rgba(150,20,80,.30)'; c.lineWidth = 1.1; for (let i = -7; i <= 7; i++) { c.beginPath(); c.moveTo(w / 2, h); c.quadraticCurveTo(w / 2 + i * 5, h * 0.55, w / 2 + i * 8.5, 0); c.stroke(); }
        c.fillStyle = 'rgba(160,30,90,.55)'; for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(w / 2 + (rnd() - 0.5) * w * 0.45, h * (0.55 + rnd() * 0.3), 1.2 + rnd() * 1.6, 0, 7); c.fill(); } });
      const petM = M('#ffffff', { map: petMap, side: THREE.DoubleSide, roughness: 0.45, clearcoat: 0.15 });
      const ghostM = M('#f7a8c8', { side: THREE.DoubleSide, transparent: true, opacity: 0.13, depthWrite: false, roughness: 0.4 });
      const back = a => Math.cos(a) < 0.02;   // (sin a, cos a): the camera looks from +z, so the back half is cos a < 0
      g.add(at(cyl(0.05, 0.065, 0.42, stemM, 18), 0, -0.23, 0));
      const rec = at(sph(0.15, M('#73b04c', { roughness: 0.6 }), 28), 0, 0.0, 0); rec.scale.set(1.15, 0.6, 1.15); g.add(rec);
      // sepals: green, under the petals, bent outwards and down
      let sep0 = null;
      for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283 + Math.PI; const bk = back(a); const sp = petal(0.11, 0.42, 0.18, 0.2, bk ? M('#5f9f3d', { side: THREE.DoubleSide, roughness: 0.6 }) : M('#7fbf5a', { side: THREE.DoubleSide, transparent: true, opacity: 0.14, depthWrite: false }));
        const pv = new THREE.Group(); sp.rotation.x = 2.05; sp.position.z = 0.12; pv.add(sp); pv.rotation.y = a; pv.position.y = -0.02; g.add(pv); if (bk && !sep0) sep0 = sp; }
      // six petals in two rings: a cup that opens at the tips
      const pets = [];
      for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + Math.PI / 2, bk = back(a); const pt = petal(i % 2 ? 0.26 : 0.3, 0.92, 0.3, 0.28, bk ? petM : ghostM);
        const pv = new THREE.Group(); pt.rotation.x = 0.42 + (i % 2) * 0.08; pt.position.z = 0.1; pv.add(pt); pv.rotation.y = a; pv.position.y = 0.05; g.add(pv); if (bk) pets.push(pt); }
      // the pistil cut open: green wall, cream inside, ovules on the central line; the style see-through, so the pollen tube shows inside it
      const OVY = 0.25, OVR = 0.17, OVK = 1.45;
      const ovW = new THREE.Mesh(new THREE.SphereGeometry(OVR, 40, 24, Math.PI, Math.PI), M('#8cc65a', { side: THREE.DoubleSide, roughness: 0.5 })); at(ovW, 0, OVY, 0); ovW.scale.set(1, OVK, 1); g.add(ovW);
      const face = new THREE.Mesh(new THREE.CircleGeometry(OVR, 48), M('#b8df8e', { roughness: 0.7 })); at(face, 0, OVY, 0.001); face.scale.set(1, OVK, 1); g.add(face);
      const loc = new THREE.Mesh(new THREE.CircleGeometry(OVR * 0.72, 48), M('#f3f9e6', { roughness: 0.8 })); at(loc, 0, OVY, 0.003); loc.scale.set(0.8, OVK, 1); g.add(loc);
      g.add(at(mesh(new THREE.PlaneGeometry(0.018, OVR * 2 * OVK * 0.68), M('#9ccc65')), 0, OVY, 0.005));   // the placenta
      const ovl = []; for (let i = 0; i < 6; i++) { const s2 = i % 2 ? 1 : -1, y = OVY - 0.15 + Math.floor(i / 2) * 0.13;
        const o = at(sph(0.034, M('#fff1c1', { emissive: '#ffd166', emissiveIntensity: 0 }), 16), s2 * 0.05, y, 0.03); o.scale.set(1, 1.2, 0.6); g.add(o); ovl.push(o);
        g.add(tube([V3(0, y, 0.012), V3(s2 * 0.03, y, 0.02)], 0.006, M('#8bbf5a'), 6)); }
      const STY0 = OVY + OVR * OVK - 0.02, STY1 = 0.98;
      const sty = tube([V3(0, STY0, 0), V3(0.01, (STY0 + STY1) / 2, 0), V3(0, STY1, 0)], 0.032, M('#a5d36f', { transparent: true, opacity: 0.5, depthWrite: false, roughness: 0.3 }), 18); g.add(sty);
      const stg = at(blob(0.08, M('#7cb342', { roughness: 0.9 }), 0.3, 6, 3), 0, STY1 + 0.04, 0); stg.scale.set(1.1, 0.6, 1.1); g.add(stg);
      // six stamens: thin filaments, anthers that swing on their tips
      const anth = []; for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + Math.PI / 2 + Math.PI / 6; if (!back(a) && Math.abs(Math.sin(a)) < 0.9) continue; const x = Math.sin(a), z = Math.cos(a);
        g.add(tube([V3(x * 0.07, 0.06, z * 0.07), V3(x * 0.17, 0.42, z * 0.17), V3(x * 0.25, 0.8, z * 0.25)], 0.009, M('#f7f0d0'), 16));
        const an = at(cap(0.032, 0.13, M('#e8a10f', { roughness: 0.85 })), x * 0.26, 0.84, z * 0.26); an.rotation.set(0, a, 1.35); g.add(an); anth.push(an); }
      const pol = []; for (let i = 0; i < 12; i++) { const p = blob(0.018, M('#ffd60a', { emissive: '#ffb703', emissiveIntensity: 0.5 }), 0.3, 6, i); g.add(p); pol.push({ p, a: anth[i % anth.length], o: i / 12 }); }
      const curve = new THREE.CatmullRomCurve3([V3(0, STY1 + 0.03, 0), V3(0.006, 0.8, 0), V3(0, STY0 + 0.05, 0), V3(-0.01, OVY + 0.12, 0.02), V3(ovl[4].position.x * 0.6, ovl[4].position.y + 0.02, 0.035)]);
      const tb = mesh(new THREE.TubeGeometry(curve, 80, 0.009, 8), M('#ff6a00', { emissive: '#ff6a00', emissiveIntensity: 0.7 })); g.add(tb);
      const tTip = mk(0, 0, 0);
      A('sep', sep0); A('pet', pets[1] || pets[0]); A('stam', anth[0]); A('stig', stg); A('sty', mk(0.02, 0.8, 0.03)); A('ova', ovl[2]); A('tube', tTip);
      S.userData.cam = { pos: [0.3, 0.42, 1.75], target: [0, 0.12, 0], fit: 0.72 };
      // from flower to seed, step by step (STEPS.flower): the parts, pollination, the pollen tube, double fertilisation, the ovule becomes a seed
      const PK = ['f_parts', 'f_pol', 'f_tube', 'f_fert', 'f_seed'], at0 = [0, 0.16, 0.36, 0.6, 0.8];
      S.userData.steps = PK; S.userData.at = at0; S.userData.dur = 30;
      const spM = M('#d62828', { emissive: '#ff3b3b', emissiveIntensity: 0.6 }), sperm = [0, 1].map(() => { const q = sph(0.014, spM, 10); q.visible = false; g.add(q); return q; });
      const ov4 = ovl[4], ovHome = ov4.position.clone(), ovC = ov4.material.color.clone(), seedC = new THREE.Color('#c58b4a'), pM = petM.clone(); pets.forEach(p => p.traverse(x => { if (x.material === petM) x.material = pM; }));
      return t => { const u = loop(t, S.userData.dur); let ph = 0; at0.forEach((x, i) => { if (u >= x) ph = i; }); const k = seg(u, at0[ph], ph < 4 ? at0[ph + 1] : 1);
        pol.forEach(o => { const kk = seg(u, 0.17 + o.o * 0.1, 0.3 + o.o * 0.1), a = o.a.position; o.p.visible = kk > 0 && kk < 1 && ph === 1;
          o.p.position.set(a.x * (1 - kk), a.y + (STY1 + 0.07 - a.y) * kk + Math.sin(kk * Math.PI) * 0.25, a.z * (1 - kk) + 0.02); });
        const gr = ph < 2 ? 0 : ph === 2 ? ease(k) : 1; tb.geometry.setDrawRange(0, Math.floor(gr * tb.geometry.index.count / 3) * 3); tb.visible = ph === 2 || ph === 3;
        tTip.position.copy(curve.getPoint(Math.max(0.15, gr))); tTip.visible = tb.visible;
        // two sperm cells run down the tube; at the ovule one meets the egg (-> embryo), the other the central cell (-> endosperm)
        sperm.forEach((q, i) => { q.visible = ph === 3; if (!q.visible) return; const run = seg(k, 0, 0.55), sp = seg(k, 0.55, 0.85);
          q.position.copy(curve.getPoint(Math.min(1, run - i * 0.06))); if (sp > 0) q.position.add(V3((i ? 1 : -1) * 0.02 * sp, (i ? 0.02 : -0.02) * sp, 0)); });
        ov4.material.emissiveIntensity = ph === 3 && k > 0.55 ? 0.6 + 0.4 * Math.sin(t * 8) : 0;
        // the ovule swells into a seed and turns brown; the ovary grows into the fruit; the petals wilt
        const gs = ph === 4 ? ease(seg(k, 0, 0.7)) : 0; ov4.scale.set(1 + 0.6 * gs, 1.2 * (1 + 0.6 * gs), 0.6 * (1 + 0.6 * gs)); ov4.material.color.copy(ovC).lerp(seedC, gs);
        ovW.scale.set(1 + 0.18 * gs, OVK * (1 + 0.12 * gs), 1 + 0.18 * gs); pM.opacity = 1 - 0.7 * gs; pM.transparent = gs > 0;
        anth.forEach((an, i) => an.rotation.z = 1.35 + 0.06 * Math.sin(t * 1.3 + i));
        pets.forEach((p, i) => p.rotation.x = 0.42 + 0.03 * Math.sin(t * 0.8 + i) + 0.5 * gs);
        S.userData.step = ph; S.userData.badge = lab(PK[ph]); };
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
      // germination step by step (STEPS.seed): water in, the coat splits, the radicle, the shoot, the first leaves
      const PK = ['s_swell', 's_coat', 's_rad', 's_sh', 's_leaf'], at0 = [0, 0.16, 0.32, 0.56, 0.8];
      S.userData.steps = PK; S.userData.at = at0; S.userData.dur = 26;
      const drops = []; for (let i = 0; i < 10; i++) { const d = sph(0.025, M('#3a86ff', { emissive: '#1d4ed8', emissiveIntensity: 0.4 }), 8); d.visible = false; S.add(d); drops.push({ d, a: i / 10 * 6.283, o: i / 10 }); }
      return t => { const u = loop(t, S.userData.dur); let ph = 0; at0.forEach((x, i) => { if (u >= x) ph = i; });
        const sw = ease(seg(u, 0.02, 0.16)), r = seg(u, 0.32, 0.56), s = seg(u, 0.56, 0.8), l = ease(seg(u, 0.8, 0.95));
        drops.forEach(o => { const v = loop(t * 0.5 + o.o, 1); o.d.visible = ph === 0; o.d.position.set(Math.cos(o.a) * 0.75 * (1 - v), -0.3 + Math.sin(o.a) * 0.45 * (1 - v), 0.3); });
        coat.forEach((c, i) => c.rotation.z = (i ? -1 : 1) * 0.5 * seg(u, 0.17, 0.3)); sd.scale.setScalar(0.9 + 0.12 * sw);
        rad.geometry.setDrawRange(0, Math.floor(r * rad.geometry.index.count / 3) * 3); rad.visible = r > 0;
        sh.geometry.setDrawRange(0, Math.floor(s * sh.geometry.index.count / 3) * 3); sh.visible = s > 0; mR.position.copy(rc.getPoint(Math.max(0.05, r))); mR.visible = r > 0.2; mS.position.copy(sc.getPoint(Math.max(0.05, s))); mS.visible = s > 0.2; lv.forEach(x => { x.scale.setScalar(Math.max(0.001, l)); x.visible = l > 0; }); S.userData.step = ph; S.userData.badge = lab(PK[ph]); };
    },
    algae(S, A) {
      // Chlamydomonas (one cell, swims with two flagella) above, a Spirogyra filament (ribbon chloroplasts) below
      const ch = new THREE.Group(); S.add(ch);
      const wallC = sph(0.42, T('#d9f2d0', 0.28, { roughness: 0.1, clearcoat: 1, side: THREE.DoubleSide }), 40); wallC.scale.set(1, 1.3, 1); ch.add(wallC);
      // the cup: a thick shell open at the top (its rim inside the wall), grainy green
      const chlT = noiseTex('#3d9a3a', '#1f5f1f', 1400);
      const prof = []; for (let k = 0; k <= 20; k++) { const a = Math.PI * (0.38 + 0.62 * k / 20); prof.push(new THREE.Vector2(Math.sin(a) * 0.37, Math.cos(a) * 0.37)); }
      for (let k = 20; k >= 0; k--) { const a = Math.PI * (0.38 + 0.62 * k / 20); prof.push(new THREE.Vector2(Math.max(0.001, Math.sin(a) * 0.37 - 0.09 * Math.sin(Math.PI * k / 20) - 0.02), Math.cos(a) * 0.37 * 0.8)); }
      const cup = mesh(new THREE.LatheGeometry(prof, 48), M('#ffffff', { map: chlT, side: THREE.DoubleSide, roughness: 0.45, emissive: '#7cff6b', emissiveIntensity: 0 })); cup.scale.set(1, 1.3, 1); ch.add(cup);
      const pyr = at(sph(0.075, M('#c9e7a0', { roughness: 0.3, clearcoat: 0.6 }), 16), 0, -0.36, 0); ch.add(pyr);
      const nuc = at(sph(0.1, M('#8e6bbf', { roughness: 0.3, clearcoat: 0.5 }), 20), 0, 0.08, 0); ch.add(nuc); ch.add(at(sph(0.035, M('#5b3f8c'), 10), 0.02, 0.1, 0.06));
      const eye = at(sph(0.045, M('#e63946', { emissive: '#e63946', emissiveIntensity: 0.4 }), 12), 0.3, 0.2, 0.17); eye.scale.set(1, 1.5, 0.5); ch.add(eye);
      const cv = [-1, 1].map(s => { const v = at(sph(0.04, T('#e8f4ff', 0.75, { roughness: 0.05, clearcoat: 1 }), 12), s * 0.09, 0.44, 0.05); ch.add(v); return v; });
      ch.add(at(sph(0.05, M('#cfe9c4', { roughness: 0.3 }), 12), 0, 0.54, 0));   // the papilla, where the flagella leave the wall
      const fl = [-1, 1].map(() => { const m = mesh(new THREE.BufferGeometry(), M('#5f8f2a', { roughness: 0.4 })); ch.add(m); return m; });
      // Spirogyra: cylindrical cells with end walls, two ribbon chloroplasts each, a nucleus held in the middle
      const sp = new THREE.Group(); at(sp, 0, -1.25, 0); S.add(sp);
      const ribM = M('#2d8a2d', { side: THREE.DoubleSide, roughness: 0.4, clearcoat: 0.3 }), wallS = T('#c6f0b8', 0.32, { side: THREE.DoubleSide, roughness: 0.1, clearcoat: 1 });
      const ribbon = (x0, L, r, turns, ph) => { const n = 160, pos = [], idx = []; for (let k = 0; k <= n; k++) { const q = k / n, a = ph + q * Math.PI * 2 * turns, x = x0 + q * L, w = 0.035 * (1 + 0.25 * Math.sin(q * 60));
          const cy = Math.cos(a), cz = Math.sin(a); pos.push(x - w, r * cy, r * cz, x + w, r * cy, r * cz); if (k) idx.push(2 * k - 2, 2 * k - 1, 2 * k, 2 * k - 1, 2 * k + 1, 2 * k); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return mesh(g, ribM); };
      for (let i = 0; i < 4; i++) { const x0 = -1.2 + i * 0.6;
        put(sp, at(cyl(0.17, 0.17, 0.58, wallS, 32, true), x0 + 0.3, 0, 0)).rotation.z = Math.PI / 2;
        put(sp, at(mesh(new THREE.CircleGeometry(0.17, 32), T('#a7d89a', 0.45, { side: THREE.DoubleSide })), x0, 0, 0)).rotation.y = Math.PI / 2;
        sp.add(ribbon(x0 + 0.02, 0.56, 0.145, 1.6, i), ribbon(x0 + 0.02, 0.56, 0.145, 1.6, i + Math.PI));
        sp.add(at(sph(0.045, M('#8e6bbf', { roughness: 0.3 }), 12), x0 + 0.3, 0, 0));
        for (let k = 0; k < 6; k++) sp.add(at(sph(0.018, M('#e2f4c4'), 8), x0 + 0.06 + k * 0.09, 0.145 * Math.cos(i + k * 1.7), 0.145 * Math.sin(i + k * 1.7))); }
      put(sp, at(mesh(new THREE.CircleGeometry(0.17, 32), T('#a7d89a', 0.45, { side: THREE.DoubleSide })), 1.2, 0, 0)).rotation.y = Math.PI / 2;
      A('flag', V3(0, 0.95, 0)); A('eye', eye); A('cupc', V3(-0.3, -0.25, 0.25)); A('spir', V3(0.3, -1.1, 0.15));
      S.userData.cam = { pos: [0.6, 0.25, 4.4], target: [0, -0.35, 0] };
      // the algae step by step (STEPS.algae): swimming, the eyespot steers to the light, the cup chloroplast, Spirogyra
      const PK = ['a_swim', 'a_eye', 'a_cup', 'a_spir']; S.userData.steps = PK; S.userData.at = [0, 0.25, 0.5, 0.75]; S.userData.dur = 28;
      const sun = at(sph(0.16, M('#ffd23f', { emissive: '#ffb703', emissiveIntensity: 1 }), 20), 1.7, 0.75, 0.2); S.add(sun); const sunR = lines('#ffd23f'); sunR.material.opacity = 0.8; S.add(sunR);
      const pyrM = pyr.material; pyrM.emissive.set('#fff3a0'); ribM.emissive.set('#7cff6b');
      return t => { const u0 = loop(t, S.userData.dur); let ph = 0; S.userData.at.forEach((x, i) => { if (u0 >= x) ph = i; }); const k = seg(u0, S.userData.at[ph], ph + 1 < S.userData.at.length ? S.userData.at[ph + 1] : 1), pulse = 0.5 + 0.5 * Math.sin(t * 4);
        const go = ph === 1 ? ease(seg(k, 0.1, 0.8)) : 0; sun.visible = sunR.visible = ph === 1;
        if (sun.visible) { const pts = []; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + t * 0.5; pts.push(V3(1.7 + 0.22 * Math.cos(a), 0.75 + 0.22 * Math.sin(a), 0.2), V3(1.7 + 0.36 * Math.cos(a), 0.75 + 0.36 * Math.sin(a), 0.2)); } setLines(sunR, pts); }
        ch.position.set(0.45 * Math.sin(t * 0.4) * (1 - go) + 0.9 * go, 0.4 + 0.12 * Math.sin(t * 0.8) + 0.2 * go, 0.2 * Math.cos(t * 0.4) * (1 - go)); ch.rotation.z = 0.2 * Math.sin(t * 0.4) * (1 - go) - 0.9 * go; ch.rotation.y = t * 0.3 * (1 - go);
        eye.material.emissiveIntensity = ph === 1 ? 0.6 + 0.6 * pulse : 0.3; cup.material.emissiveIntensity = ph === 2 ? 0.2 + 0.3 * pulse : 0; pyrM.emissiveIntensity = ph === 2 ? 0.3 + 0.4 * pulse : 0; ribM.emissiveIntensity = ph === 3 ? 0.2 + 0.35 * pulse : 0;
        const beat = (t * 3) % 1;   // breaststroke: a stiff power stroke backwards, then a curled recovery
        cv.forEach((v, i) => v.scale.setScalar(0.6 + 0.4 * Math.abs(Math.sin(t * 1.2 + i * 1.6))));
        fl.forEach((m, i) => { const s = i ? 1 : -1, pts = [], sw = beat < 0.4 ? beat / 0.4 : 1 - (beat - 0.4) / 0.6, curl = beat < 0.4 ? 0.2 : 1;
          for (let k = 0; k <= 14; k++) { const q = k / 14, a = (0.25 + 2.1 * sw) * q + curl * 1.2 * q * q * (1 - sw);
            pts.push(V3(s * (0.03 + 0.9 * q * Math.sin(0.15 + sw * 1.3) * (1 - 0.3 * curl * q)), 0.56 + 0.9 * q * Math.cos(0.15 + sw * 1.3) - 0.25 * curl * q * q, 0.05 * Math.sin(a))); }
          m.geometry.dispose(); m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.012, 6); });
        sp.rotation.x = t * 0.3; S.userData.step = ph; S.userData.badge = lab(PK[ph]); };
    },
    fungi(S, A) {
      const soil = mesh(new THREE.BoxGeometry(3.2, 1, 1.4), T('#7a5636', 0.35)); at(soil, 0, -0.9, 0); S.add(soil);
      S.add(at(mesh(new THREE.BoxGeometry(3.2, 0.02, 1.4), M('#5c4128')), 0, -0.4, 0));
      const body = new THREE.Group(); body.position.y = -0.4; S.add(body); const bodyM = M('#f4ead5', { emissive: '#fff3c4', emissiveIntensity: 0 }), capM = M('#9c5a2e', { emissive: '#ff9f5a', emissiveIntensity: 0 });
      const st = at(cyl(0.12, 0.16, 0.9, bodyM), 0, 0.45, 0); body.add(st);
      const cp = mesh(new THREE.SphereGeometry(0.6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), capM); cp.scale.y = 0.55; at(cp, 0, 0.85, 0); body.add(cp);
      const under = mesh(new THREE.CircleGeometry(0.6, 32), M('#e9d7b9', { side: THREE.DoubleSide })); under.rotation.x = Math.PI / 2; at(under, 0, 0.849, 0); body.add(under);
      const gillM = M('#d9c09a', { side: THREE.DoubleSide, emissive: '#ffe08a', emissiveIntensity: 0 });
      for (let i = 0; i < 40; i++) { const a = i / 40 * 6.28, gl = mesh(new THREE.PlaneGeometry(0.45, 0.08), gillM); gl.position.set(Math.cos(a) * 0.36, 0.81, Math.sin(a) * 0.36); gl.rotation.y = -a; body.add(gl); }
      const hyM = M('#fdf8ec', { emissive: '#ffffff', emissiveIntensity: 0 }), hy = [];
      for (let i = 0; i < 26; i++) { const a = rnd() * 6.3, r = 0.3 + rnd() * 1.1; hy.push(put(S, tube([V3(0, -0.4, 0), V3(Math.cos(a) * r * 0.4, -0.55 - rnd() * 0.2, Math.sin(a) * r * 0.3), V3(Math.cos(a) * r, -0.6 - rnd() * 0.6, Math.sin(a) * r * 0.5)], 0.008, hyM, 12))); }
      const spo = []; for (let i = 0; i < 24; i++) { const s = sph(0.015, M('#6d4c2f'), 6); S.add(s); spo.push({ s, a: rnd() * 6.3, r: 0.15 + rnd() * 0.4, o: rnd() }); }
      const rock = at(mesh(new THREE.DodecahedronGeometry(0.35), M('#9aa0a6', { flatShading: true })), 1.15, -0.2, 0.2); S.add(rock);
      const lichM = [M('#c5d86d', { emissive: '#d9ff6b', emissiveIntensity: 0 }), M('#e9c46a', { emissive: '#ffd166', emissiveIntensity: 0 })];
      for (let i = 0; i < 9; i++) { const p = sph(0.08, lichM[i % 2], 10); p.scale.set(1, 0.35, 1); const a = rnd() * 6.3; p.position.set(1.15 + Math.cos(a) * 0.2, -0.02 + rnd() * 0.12, 0.2 + Math.sin(a) * 0.2 + 0.1); S.add(p); }
      A('capf', V3(0.3, 0.7, 0.2)); A('gill', V3(-0.35, 0.4, 0.2)); A('stalk', st); A('myc', V3(-0.9, -0.75, 0.3)); A('lich', V3(1.15, 0.1, 0.35));
      S.userData.cam = { pos: [0.8, 0.9, 4.2], target: [0, 0, 0] };
      // the fungus step by step (STEPS.fungi): the mycelium spreads, the fruit body rises, spores fall from the gills, the lichen
      const PK = ['g_myc', 'g_body', 'g_spore', 'g_lich']; S.userData.steps = PK; S.userData.at = [0, 0.25, 0.5, 0.75]; S.userData.dur = 28;
      return t => { const u0 = loop(t, S.userData.dur); let ph = 0; S.userData.at.forEach((x, i) => { if (u0 >= x) ph = i; }); const k = seg(u0, S.userData.at[ph], ph + 1 < S.userData.at.length ? S.userData.at[ph + 1] : 1), pulse = 0.5 + 0.5 * Math.sin(t * 4);
        const gm = ph === 0 ? ease(seg(k, 0, 0.8)) : 1; hy.forEach((h, i) => h.geometry.setDrawRange(0, Math.floor(Math.min(1, gm * (1.2 - (i % 5) * 0.05)) * h.geometry.index.count / 3) * 3)); hyM.emissiveIntensity = ph === 0 ? 0.3 + 0.4 * pulse : 0;
        const rise = ph === 0 ? 0 : ph === 1 ? ease(seg(k, 0, 0.7)) : 1; body.scale.set(0.3 + 0.7 * rise, Math.max(0.01, rise), 0.3 + 0.7 * rise); body.visible = rise > 0.01;
        bodyM.emissiveIntensity = capM.emissiveIntensity = ph === 1 ? 0.15 + 0.25 * pulse : 0; gillM.emissiveIntensity = ph === 2 ? 0.3 + 0.4 * pulse : 0; lichM.forEach(m => m.emissiveIntensity = ph === 3 ? 0.25 + 0.4 * pulse : 0);
        spo.forEach(o => { const u = loop(t * 0.3 + o.o, 1); o.s.position.set(Math.cos(o.a + u) * (o.r + u * 0.6), 0.4 - u * 0.9, Math.sin(o.a + u) * (o.r + u * 0.6)); o.s.visible = ph === 2 && u < 0.9; });
        S.userData.step = ph; S.userData.badge = lab(PK[ph]); };
    },
    fern(S, A) { return fernCycle(S, A); },
    pine(S, A) {
      const br = tube([V3(-1.5, -0.2, 0), V3(-0.5, 0.0, 0.05), V3(0.5, 0.15, 0), V3(1.4, 0.35, 0)], 0.05, M('#6d4c2f'), 30); S.add(br);
      const nm = M('#2e7d32', { emissive: '#7cff6b', emissiveIntensity: 0 }), c = new THREE.CatmullRomCurve3([V3(-1.5, -0.2, 0), V3(-0.5, 0.0, 0.05), V3(0.5, 0.15, 0), V3(1.4, 0.35, 0)]);
      for (let i = 0; i < 46; i++) { const p = c.getPoint(0.05 + i / 46 * 0.9), a = i * 2.4; [-0.18, 0.18].forEach(d => { const n = cyl(0.006, 0.004, 0.42, nm, 4); const dir = V3(Math.cos(a) * 0.4, 0.5 + 0.4 * Math.sin(a), Math.sin(a) * 0.6 + d).normalize(); n.position.copy(p).addScaledVector(dir, 0.21); n.quaternion.setFromUnitVectors(V3(0, 1, 0), dir); S.add(n); }); }
      const cone = new THREE.Group(); at(cone, 0.1, -0.35, 0.15); S.add(cone); const sc = [], scM = M('#8d5a32', { emissive: '#ffb37a', emissiveIntensity: 0 });
      for (let i = 0; i < 60; i++) { const q = i / 60, y = -0.45 + q * 0.6, r = 0.2 * Math.sin(Math.PI * (0.15 + q * 0.75)); const s = mesh(new THREE.BoxGeometry(0.11, 0.02, 0.09), scM); const pv = new THREE.Group(); pv.position.y = y; pv.rotation.y = i * 2.4; s.position.x = r; pv.add(s); cone.add(pv); sc.push(s); }
      cone.add(at(cyl(0.02, 0.02, 0.25, M('#6d4c2f')), 0, 0.2, 0));
      const ws = []; for (let i = 0; i < 5; i++) { const g = new THREE.Group(), sd = sph(0.025, M('#4e342e'), 8), wg = mesh(new THREE.PlaneGeometry(0.12, 0.05), T('#d7b98e', 0.85, { side: THREE.DoubleSide })); wg.position.x = 0.07; g.add(sd, wg); S.add(g); ws.push({ g, o: i / 5 }); }
      const mcM = M('#f4d35e', { emissive: '#ffe066', emissiveIntensity: 0 }), mc = []; for (let i = 0; i < 6; i++) { const m = cap(0.03, 0.08, mcM); const p = c.getPoint(0.82 + (i % 3) * 0.04); m.position.set(p.x + (i > 2 ? 0.05 : -0.05), p.y + 0.12, p.z + (i % 2 ? 0.06 : -0.06)); S.add(m); mc.push(m); }
      const pol = []; for (let i = 0; i < 20; i++) { const s = sph(0.012, M('#ffe066', { emissive: '#ffd60a', emissiveIntensity: 0.5 }), 6); S.add(s); pol.push({ s, o: rnd(), m: mc[i % 6] }); }
      A('needle', V3(-0.9, 0.3, 0.2)); A('fcone', cone); A('mcone', mc[0]); A('wseed', ws[0].g);
      S.userData.cam = { pos: [0.4, 0.4, 4.3], target: [0, -0.05, 0] };
      // a conifer step by step (STEPS.pine): needles, pollen from the male cones, the female cone, winged seeds
      const PK = ['p_needle', 'p_male', 'p_female', 'p_seed']; S.userData.steps = PK; S.userData.at = [0, 0.25, 0.5, 0.75]; S.userData.dur = 28;
      return t => { const u0 = loop(t, S.userData.dur); let ph = 0; S.userData.at.forEach((x, i) => { if (u0 >= x) ph = i; }); const k = seg(u0, S.userData.at[ph], ph + 1 < S.userData.at.length ? S.userData.at[ph + 1] : 1), pulse = 0.5 + 0.5 * Math.sin(t * 4);
        nm.emissiveIntensity = ph === 0 ? 0.12 + 0.2 * pulse : 0; mcM.emissiveIntensity = ph === 1 ? 0.3 + 0.4 * pulse : 0; scM.emissiveIntensity = ph === 2 ? 0.2 + 0.3 * pulse : 0;
        const op = ph === 2 ? ease(seg(k, 0.1, 0.6)) : ph === 3 ? 1 : 0, u = ph === 3 ? 0.4 + 0.55 * k : 0;
        sc.forEach(s => s.rotation.z = -0.5 * op);
        ws.forEach(o => { const k = ph === 3 ? seg(u, 0.4 + o.o * 0.1, 0.85 + o.o * 0.05) : 0; o.g.visible = k > 0 && k < 1; o.g.position.set(0.1 + 0.9 * k + 0.1 * Math.sin(k * 12 + o.o * 6), -0.35 - 1.2 * k, 0.15 + 0.3 * Math.sin(o.o * 6)); o.g.rotation.y = t * 6 + o.o * 6; });
        pol.forEach(o => { const k = loop(t * 0.3 + o.o, 1); o.s.position.copy(o.m.position).add(V3(-1.2 * k, 0.15 * Math.sin(k * 8) - 0.2 * k, 0.3 * Math.sin(o.o * 9) * k)); o.s.visible = ph === 1 && k < 0.9; });
        S.userData.step = ph; S.userData.badge = lab(PK[ph]); };
    },
    monodi(S, A) {
      const grp = { root: [], leaf: [], flow: [] }, tag = (kind, o) => { grp[kind].push(o); return o; };
      const side = (x, mono) => { const g = new THREE.Group(); g.position.x = x; S.add(g);
        g.add(soilCut(1.3, 0.75, 0.7, -0.4));
        if (mono) { for (let i = 0; i < 4; i++) { const l = blade(0.09, 1.1, '#66bb6a', 'par'); l.position.set(-0.08 + i * 0.05, -0.4, 0); l.rotation.set(0, i * 0.8, (i - 1.5) * 0.25); g.add(tag('leaf', l)); }
          for (let i = 0; i < 14; i++) { const a = i / 14 * 6.3; g.add(tube([V3(0, -0.4, 0), V3(Math.cos(a) * 0.15, -0.6, Math.sin(a) * 0.1), V3(Math.cos(a) * 0.3, -0.95 - rnd() * 0.15, Math.sin(a) * 0.2)], 0.008, M('#efe0c0'), 10)); grp.root.push(g.children[g.children.length - 1]); }
          const fl = new THREE.Group(); for (let i = 0; i < 3; i++) { const p = blade(0.2, 0.42, '#fbfbf7'); p.rotation.set(-1.0, 0, 0); const pv = new THREE.Group(); pv.rotation.y = i / 3 * 6.28; pv.add(p); fl.add(pv); } (fl.rotation.x = 0.75, at(fl, 0, 0.85, 0)); g.add(tag('flow', fl)); g.add(at(cyl(0.012, 0.012, 1.25, M('#66bb6a')), 0.02, 0.22, 0)); }
        else { g.add(at(cyl(0.02, 0.025, 0.9, M('#7cb342')), 0, 0.05, 0)); [-1, 1].forEach((s, i) => { const l = blade(0.28, 0.45, '#7cb342', 'net'); l.position.set(0, 0.05 + i * 0.25, 0); l.rotation.set(0, i * 1.2, -s * 1.0); g.add(tag('leaf', l)); });
          g.add(tag('root', tube([V3(0, -0.4, 0), V3(0.02, -0.7, 0), V3(-0.01, -1.1, 0)], 0.04, M('#efe0c0'), 12))); for (let i = 0; i < 6; i++) { const y = -0.5 - i * 0.09, s = i % 2 ? 1 : -1; g.add(tag('root', tube([V3(0, y, 0), V3(s * 0.12, y - 0.05, 0.03), V3(s * 0.22, y - 0.12, 0.05)], 0.007, M('#efe0c0'), 8))); }
          const fl = new THREE.Group(); for (let i = 0; i < 5; i++) { const p = blade(0.2, 0.36, '#ffd166'); p.rotation.set(-1.1, 0, 0); const pv = new THREE.Group(); pv.rotation.y = i / 5 * 6.28; pv.add(p); fl.add(pv); } fl.add(sph(0.08, M('#f4a261'), 12)); (fl.rotation.x = 0.75, at(fl, 0, 0.55, 0)); g.add(tag('flow', fl)); }
        return g; };
      const m = side(-0.85, true), d = side(0.85, false); skyBack(S, -3.2, -1.3, 9, 6.2);
      A('mono', V3(-0.85, 0.35, 0.1)); A('dico', V3(0.85, 0.2, 0.15)); A('f3', V3(-0.85, 0.9, 0)); A('f5', V3(0.85, 0.6, 0));
      S.userData.cam = { pos: [0, 0.3, 4.5], target: [0, -0.15, 0], fit: 0.9 }; S.userData.still = 1;
      // monocots against dicots, feature by feature (STEPS.monodi): roots, leaf veins, flower parts
      const PK = ['md_root', 'md_leaf', 'md_flow']; S.userData.steps = PK; S.userData.at = [0, 0.34, 0.67]; S.userData.dur = 24;
      const mats = {}; Object.entries(grp).forEach(([kk, arr]) => { mats[kk] = []; arr.forEach(o => o.traverse(x => { if (x.material && x.material.emissive) { x.material = x.material.clone(); x.material.emissive.set('#ffe066'); mats[kk].push(x.material); } })); });
      const order = ['root', 'leaf', 'flow'];
      return t => { const u0 = loop(t, S.userData.dur); let ph = 0; S.userData.at.forEach((x, i) => { if (u0 >= x) ph = i; }); const k = seg(u0, S.userData.at[ph], ph + 1 < S.userData.at.length ? S.userData.at[ph + 1] : 1), pulse = 0.5 + 0.5 * Math.sin(t * 4);
        order.forEach((kk, i) => mats[kk].forEach(mm => mm.emissiveIntensity = i === ph ? 0.25 + 0.35 * pulse : 0));
        m.rotation.y = 0.3 * Math.sin(t * 0.4); d.rotation.y = -0.3 * Math.sin(t * 0.4);
        S.userData.step = ph; S.userData.badge = lab(PK[ph]); };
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
  // a cut-away block of real soil for plants drawn with their roots (owner, 2026-12-24: "plant them to the soil and add
  // background"): turf with grass on top, dark topsoil, browner subsoil with stones, cut open at the front so the roots show,
  // and behind it a soft sky with far hills
  function soilCut(w, h, d, top) {
    const g = new THREE.Group();
    const soilT = ctex(512, 512, (c, W, H) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#3b2a1d'); gr.addColorStop(0.35, '#4d3524'); gr.addColorStop(0.7, '#7a5636'); gr.addColorStop(1, '#8f6a45'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 9000; i++) { const y = rnd() * H; c.fillStyle = `rgba(${rnd() < 0.5 ? '20,12,6' : '170,130,90'},${0.12 + 0.2 * rnd()})`; c.fillRect(rnd() * W, y, 1 + rnd() * 3, 1 + rnd() * 2); }
      for (let i = 0; i < 26; i++) { const x = rnd() * W, y = H * (0.45 + 0.5 * rnd()), r = 4 + rnd() * 11; c.fillStyle = ['#9a8f84', '#b5a898', '#7f756c'][i % 3]; c.beginPath(); c.ellipse(x, y, r, r * 0.7, rnd() * 3, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(x - r * 0.3, y - r * 0.3, r * 0.35, r * 0.2, 0, 0, 7); c.fill(); }
      c.strokeStyle = 'rgba(230,210,170,.35)'; c.lineWidth = 1; for (let i = 0; i < 30; i++) { let x = rnd() * W, y = rnd() * H * 0.5; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (rnd() - 0.5) * 30; y += 8 + rnd() * 14; c.lineTo(x, y); } c.stroke(); } });
    const soil = new THREE.MeshStandardMaterial({ map: soilT, roughness: 0.95, side: THREE.DoubleSide });
    const back = mesh(new THREE.PlaneGeometry(w, h), soil); back.position.set(0, top - h / 2, -d / 2); g.add(back);
    [-1, 1].forEach(sg => { const sd = mesh(new THREE.PlaneGeometry(d, h), soil); sd.rotation.y = Math.PI / 2; sd.position.set(sg * w / 2, top - h / 2, 0); g.add(sd); });
    const fl = mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ color: '#7d5a39', roughness: 1 })); fl.rotation.x = -Math.PI / 2; fl.position.y = top - h; g.add(fl);
    const turfT = ctex(512, 256, (c, W, H) => { c.fillStyle = '#5d8a3a'; c.fillRect(0, 0, W, H); for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '40,80,25' : '150,190,90'},${0.3 * rnd()})`; c.fillRect(rnd() * W, rnd() * H, 1, 2 + rnd() * 4); } });
    const turf = mesh(new THREE.BoxGeometry(w, 0.05, d), [soil, soil, new THREE.MeshStandardMaterial({ map: turfT, roughness: 0.9 }), soil, new THREE.MeshStandardMaterial({ color: '#3b2a1d', roughness: 1 }), soil]); turf.position.y = top - 0.025; g.add(turf);
    const bl = M('#6a9a3c'); for (let i = 0; i < 90; i++) { const x = (rnd() - 0.5) * w * 0.96, z = (rnd() - 0.5) * d * 0.9; if (Math.abs(x) < 0.18 && Math.abs(z) < 0.18) continue; const hh = 0.04 + rnd() * 0.07;
      const b = mesh(new THREE.ConeGeometry(0.008, hh, 3), bl); b.position.set(x, top + hh / 2, z); b.rotation.set((rnd() - 0.5) * 0.5, rnd() * 3, (rnd() - 0.5) * 0.5); g.add(b); }
    return g;
  }
  function skyBack(S, y0 = -0.8, z = -1.4, w = 5.4, h = 3.2) {
    const t = ctex(1024, 512, (c, W, H) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#bfe0f5'); gr.addColorStop(0.62, '#eef6f2'); gr.addColorStop(0.63, '#c9dcb2'); gr.addColorStop(1, '#a9c48d'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
      [['#a8c1cf', 0.5, 70], ['#9fb79a', 0.58, 45]].forEach(([col, base, amp]) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 8) c.lineTo(x, H * base - amp * (0.5 + 0.5 * Math.sin(x / 110 + amp)) * (0.6 + 0.4 * Math.sin(x / 47))); c.lineTo(W, H); c.fill(); });
      c.fillStyle = 'rgba(255,255,255,.75)'; [[180, 90], [640, 60], [880, 120]].forEach(([x, y]) => { for (let k = 0; k < 5; k++) { c.beginPath(); c.ellipse(x + k * 26 - 50, y + Math.sin(k) * 6, 40, 16, 0, 0, 7); c.fill(); } }); });
    const m = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t })); m.position.set(0, y0 + h / 2, z); m.userData.nofit = 1; S.add(m); return m;
  }
  // Ferns and mosses as a vintage botanical plate (owner's reference, 2026-12-24: "Fern & Moss Spore Life Cycle"): an aged
  // parchment with an engraved border; on the left the two life cycles drawn as rings of numbered stages (olive: the 2n
  // sporophyte generation, ochre: the n gametophyte generation; meiosis and fertilisation marked where the generations change);
  // on the right the stage itself in 3D, engraved in sepia and olive, one slide per stage (STEPS.fern, texts in plant_parts.py).
  function fernCycle(S, A) {
    S.userData.still = 1;
    const W = 4.6, H = 3.0, CW = 2048, CH = Math.round(CW * H / W), X = x => (x + W / 2) / W * CW, Y = y => (H / 2 - y) / H * CH;
    const hatch = (base, line, gap = 7, ang = 0.6) => ctex(256, 256, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); c.strokeStyle = line; c.globalAlpha = 0.45; c.lineWidth = 1.3;
      c.save(); c.translate(w / 2, h / 2); c.rotate(ang); for (let x = -w; x < w; x += gap) { c.beginPath(); c.moveTo(x, -h); c.lineTo(x + rnd() * 2, h); c.stroke(); } c.restore(); });
    const E = (base, line, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: '#ffffff', map: hatch(base, line), roughness: 0.92, metalness: 0, side: THREE.DoubleSide }, o));
    const olive = E('#7d8a45', '#3b4320'), dolive = E('#5f6d33', '#2b3217'), sepia = E('#8a5f36', '#3e2a16'), ochre = E('#c49a4a', '#6b4e1f'), pale = E('#a9b763', '#4b5626'), cream = E('#e7d7ae', '#8a7650');
    const rust = E('#8e4a2a', '#3d1d0f'), glow = new THREE.MeshStandardMaterial({ color: '#d9a441', emissive: '#ffb347', emissiveIntensity: 0.6, roughness: 0.6 });
    const water = new THREE.MeshPhysicalMaterial({ color: '#9cc3c9', transparent: true, opacity: 0.45, roughness: 0.15, depthWrite: false });
    const STEPS = ['fc_spo', 'fc_sori', 'fc_rel', 'fc_pro', 'fc_gam', 'fc_fert', 'fc_young', 'mc_gam', 'mc_fert', 'mc_spo', 'mc_rel', 'mc_proto'];
    const GEN = [2, 2, 2, 1, 1, 1, 2, 1, 1, 2, 2, 1];   // the generation of each stage: 2 = sporophyte (2n), 1 = gametophyte (n)
    // ---- the parchment, redrawn when the stage changes
    const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH; const g2 = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const stains = []; for (let i = 0; i < 26; i++) stains.push([rnd() * CW, rnd() * CH, 40 + rnd() * 200, 0.03 + rnd() * 0.05]);
    const ringF = { c: [-1.42, 0.33], r: 0.62, n: [0, 1, 2, 3, 4, 5, 6] }, ringM = { c: [-1.42, -0.86], r: 0.44, n: [7, 8, 9, 10, 11] };
    const nodeXY = i => { const R = i < 7 ? ringF : ringM, j = R.n.indexOf(i), a = Math.PI / 2 - j / R.n.length * Math.PI * 2; return [R.c[0] + R.r * Math.cos(a), R.c[1] + R.r * Math.sin(a), a, R]; };
    const draw = cur => { const c = g2; const gr = c.createRadialGradient(CW / 2, CH / 2, CW * 0.1, CW / 2, CH / 2, CW * 0.65); gr.addColorStop(0, '#f3e8cc'); gr.addColorStop(1, '#d6bd8c'); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
      stains.forEach(([x, y, r, a]) => { c.globalAlpha = a; c.fillStyle = '#8a6a3a'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }); c.globalAlpha = 1;
      c.strokeStyle = '#5a3d20'; c.lineWidth = 7; c.strokeRect(34, 34, CW - 68, CH - 68); c.lineWidth = 2; c.strokeRect(54, 54, CW - 108, CH - 108);
      [[54, 54], [CW - 54, 54], [54, CH - 54], [CW - 54, CH - 54]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 16, 0, 7); c.fillStyle = '#5a3d20'; c.fill(); c.beginPath(); c.arc(x, y, 28, 0, 7); c.stroke(); });
      c.fillStyle = '#3e2a16'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'italic 700 70px Georgia, "Times New Roman", serif'; c.fillText(lab('v_title'), CW / 2, 120);
      c.font = 'italic 34px Georgia, serif'; c.fillText(lab('v_sub'), CW / 2, 182);
      [ringF, ringM].forEach((R, ri) => { c.strokeStyle = '#7a5a34'; c.lineWidth = 3; c.setLineDash([10, 8]); c.beginPath(); c.arc(X(R.c[0]), Y(R.c[1]), R.r / W * CW, 0, 7); c.stroke(); c.setLineDash([]);
        c.font = 'italic 700 44px Georgia, serif'; c.fillStyle = '#3e2a16'; c.fillText(lab(ri ? 'v_moss' : 'v_fern'), X(R.c[0]), Y(R.c[1])); });
      // where the generation changes: meiosis (2n -> n) and fertilisation (n -> 2n)
      const mark = (i, key) => { const [x0, y0] = nodeXY(i), [x1, y1] = nodeXY(i + 1 < 12 && (i < 6 || i > 6) ? i + 1 : i < 7 ? 0 : 7), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, R = i < 7 ? ringF : ringM, dx = mx - R.c[0], dy = my - R.c[1], L = Math.hypot(dx, dy);
        c.font = 'italic 700 30px Georgia, serif'; c.fillStyle = '#8b2a1c'; c.textAlign = dx < -0.05 ? 'left' : dx > 0.05 ? 'right' : 'center'; c.fillText(lab(key), Math.max(80, Math.min(CW - 80, X(R.c[0] + dx / L * (R.r + 0.12)))), Y(R.c[1] + dy / L * (R.r + 0.12))); c.textAlign = 'center'; };
      mark(2, 'v_meio'); mark(5, 'v_fert'); mark(10, 'v_meio'); mark(8, 'v_fert');
      for (let i = 0; i < 12; i++) { const [x, y] = nodeXY(i), on = i === cur, r = (on ? 0.12 : 0.085) / W * CW; c.beginPath(); c.arc(X(x), Y(y), r, 0, 7); c.fillStyle = GEN[i] === 2 ? '#6b7d3a' : '#b8862b'; c.fill();
        c.lineWidth = on ? 9 : 3; c.strokeStyle = on ? '#8b2a1c' : '#3e2a16'; c.stroke(); c.fillStyle = '#fff8e6'; c.font = `700 ${on ? 52 : 38}px Georgia, serif`; c.fillText(String(i + 1), X(x), Y(y) + 2); }
      // the legend, under the stage
      const ly = Y(-1.3); [['#6b7d3a', 'v_2n'], ['#b8862b', 'v_1n']].forEach(([col, k], i) => { const lx = X(0.15 + i * 1.35); c.beginPath(); c.arc(lx, ly, 18, 0, 7); c.fillStyle = col; c.fill(); c.strokeStyle = '#3e2a16'; c.lineWidth = 2; c.stroke();
        c.textAlign = 'left'; c.fillStyle = '#3e2a16'; c.font = 'italic 32px Georgia, serif'; c.fillText(lab(k), lx + 32, ly + 2); c.textAlign = 'center'; });
      c.font = 'italic 700 46px Georgia, serif'; c.fillStyle = '#3e2a16'; c.fillText(`${cur + 1}. ${lab(STEPS[cur])}`, X(0.95), Y(0.86));
      tex.needsUpdate = true; };
    draw(0);
    const board = rbox(W, H, 0.06, 0.02, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 })); S.add(board);
    // ---- the 3D stages, one group each, in front of the right part of the plate
    const ST = STEPS.map(() => { const g = new THREE.Group(); g.position.set(0.95, -0.12, 0.32); g.visible = false; S.add(g); return g; });
    const pin = (g, x, y, z) => { const o = new THREE.Object3D(); o.position.set(x, y, z); g.add(o); return o; };
    const pinna = (w, h, m) => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(w, h * 0.2, w * 0.7, h * 0.85, 0, h); sh.bezierCurveTo(-w * 0.7, h * 0.85, -w, h * 0.2, 0, 0); return mesh(new THREE.ShapeGeometry(sh, 10), m); };
    const frond = (len, wid, m, n = 16, sori) => { const f = new THREE.Group(), pts = [V3(0, 0, 0), V3(0.03, len * 0.4, 0.02), V3(0.12, len * 0.8, 0), V3(0.28, len, -0.02)], cu = new THREE.CatmullRomCurve3(pts);
      f.add(tube(pts, 0.012 * len, sepia, 16)); const so = [];
      for (let i = 1; i < n; i++) { const q = i / n, p = cu.getPoint(q), L = wid * Math.sin(Math.PI * Math.min(1, q * 1.15)) + 0.03; [-1, 1].forEach(s => { const b = pinna(L * 0.28, L, m); b.position.copy(p); b.rotation.z = -s * (1.25 - 0.3 * q); f.add(b);
        if (sori && i % 2 === 0) for (let j = 1; j < 4; j++) { const d = sph(0.012 * len, rust, 6); d.position.copy(p).add(V3(-s * Math.sin(1.25 - 0.3 * q) * L * j / 4.2, Math.cos(1.25 - 0.3 * q) * L * j / 4.2, -0.01)); f.add(d); so.push(d); } }); }
      f.userData.so = so; return f; };
    const sperm = m => { const p = []; for (let i = 0; i <= 24; i++) { const a = i * 0.7; p.push(V3(Math.cos(a) * 0.012, i * 0.004, Math.sin(a) * 0.012)); } const s = tube(p, 0.004, m, 24); return s; };
    const spores = (g, n, col) => { const a = []; for (let i = 0; i < n; i++) { const s = sph(0.016, col, 6); g.add(s); a.push({ s, d: V3(rnd() - 0.5, rnd() * 0.8 + 0.2, rnd() - 0.5).normalize(), o: rnd() }); } return a; };
    const soil = (g, w = 1.7) => { const s = rbox(w, 0.12, 0.7, 0.04, sepia); s.position.y = -0.85; g.add(s); return s; };
    // 1. the sporophyte: fronds from a rhizome, with roots
    { const g = ST[0]; soil(g); const rh = tube([V3(-0.8, -0.74, 0), V3(-0.2, -0.78, 0.05), V3(0.4, -0.75, -0.03), V3(0.8, -0.77, 0)], 0.05, sepia, 24); g.add(rh);
      for (let i = 0; i < 14; i++) { const x = -0.7 + i * 0.11; g.add(tube([V3(x, -0.76, 0), V3(x + 0.05, -0.86, 0.05), V3(x - 0.03, -0.98, 0.1)], 0.008, sepia, 6)); }
      const fr = []; [[-0.45, 0.35, 1.5], [-0.1, 0.1, 1.75], [0.25, -0.2, 1.6], [0.55, -0.45, 1.3]].forEach(([x, lean, L]) => { const f = frond(L, 0.42, olive); f.position.set(x, -0.74, 0); f.rotation.z = lean; f.rotation.y = lean * 0.6; g.add(f); fr.push(f); });
      const fd = tube([V3(0.75, -0.74, 0.05), V3(0.78, -0.5, 0.05), V3(0.86, -0.36, 0.05), V3(0.92, -0.42, 0.05), V3(0.86, -0.47, 0.05)], 0.025, pale, 20); g.add(fd);
      A('v_spo', fr[1]); A('rhiz', rh); A('fidd', fd); g.userData.u = (k, t) => fr.forEach((f, i) => f.rotation.x = 0.04 * Math.sin(t * 1.2 + i)); }
    // 2. the sori under a pinna (the leaf turned over)
    { const g = ST[1]; const f = frond(2.0, 0.6, dolive, 12, true); f.position.set(-0.15, -1.0, 0); f.rotation.z = -0.15; g.add(f); const ind = f.userData.so;
      A('sori', ind[Math.floor(ind.length / 2)]); A('v_under', pin(g, -0.4, 0.4, 0)); g.userData.u = (k, t) => { f.rotation.y = Math.PI * (0.15 + 0.85 * ease(seg(k, 0, 0.35))); ind.forEach((d, i) => d.scale.setScalar(1 + 0.25 * ease(seg(k, 0.3 + (i % 9) * 0.03, 0.6)))); }; }
    // 3. a sporangium: meiosis makes the spores; the annulus dries, bends back and snaps, throwing them out
    { const g = ST[2]; const st = cyl(0.03, 0.04, 0.6, sepia, 8); st.position.y = -0.4; g.add(st);
      const body = new THREE.Group(); body.position.y = 0.05; g.add(body); const lo = sph(0.34, ochre, 24), hi = sph(0.34, ochre, 24); lo.scale.set(1, 0.75, 0.6); hi.scale.set(1, 0.75, 0.6);
      lo.geometry = new THREE.SphereGeometry(0.34, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); hi.geometry = new THREE.SphereGeometry(0.34, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
      const lid = new THREE.Group(); lid.position.x = -0.34; hi.position.x = 0.34; lid.add(hi); body.add(lo, lid);
      const an = []; for (let i = 0; i < 15; i++) { const a = Math.PI * (0.1 + i / 14 * 0.85), c = rbox(0.07, 0.09, 0.2, 0.015, rust); c.position.set(0.34 * Math.cos(a), 0.34 * 0.75 * Math.sin(a), 0); c.rotation.z = a; hi.add(c); an.push(c); c.position.x -= 0; }
      hi.children.forEach(c => { if (c !== hi) c.position.x += 0; });
      const sp = spores(g, 40, ochre); A('v_sporang', lo); A('v_annul', an[7]); A('v_spore', sp[0].s);
      g.userData.u = (k, t) => { const o = ease(seg(k, 0.25, 0.5)), snap = seg(k, 0.55, 0.6), back = o * (1 - snap) + snap * 0.35; lid.rotation.z = 1.9 * back;
        sp.forEach(q => { const v = seg(k, 0.55 + q.o * 0.05, 0.98); q.s.visible = k > 0.08; if (v <= 0) { const r = 0.18 * q.o; q.s.position.set(q.d.x * r, 0.05 + q.d.y * 0.1 - 0.05, q.d.z * r * 0.5); q.s.material = k < 0.25 ? glow : ochre; }
          else q.s.position.set(q.d.x * 1.6 * v, 0.05 + q.d.y * 1.2 * v - 1.1 * v * v, q.d.z * 0.6 * v); }); }; }
    // 4. a spore on wet soil grows a thread, then the heart-shaped prothallus (the gametophyte), held by rhizoids
    const heart = m => { const sh = new THREE.Shape(); sh.moveTo(0, -0.5); sh.bezierCurveTo(0.6, -0.3, 0.75, 0.35, 0.35, 0.45); sh.bezierCurveTo(0.15, 0.5, 0.05, 0.38, 0, 0.28); sh.bezierCurveTo(-0.05, 0.38, -0.15, 0.5, -0.35, 0.45); sh.bezierCurveTo(-0.75, 0.35, -0.6, -0.3, 0, -0.5);
      return mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 20 }), m); };
    { const g = ST[3]; const sl = soil(g); const wf = rbox(1.7, 0.02, 0.7, 0.01, water); wf.position.y = -0.78; g.add(wf);
      const spo = sph(0.04, ochre, 10); spo.position.set(0, -0.72, 0.1); g.add(spo); const th = mesh(new THREE.BufferGeometry(), pale); g.add(th);
      const pr = heart(pale); pr.rotation.x = -1.25; pr.position.set(0, -0.62, 0.1); g.add(pr); const rz = []; for (let i = 0; i < 12; i++) { const r = tube([V3(0, 0, 0), V3((rnd() - 0.5) * 0.15, -0.08, 0), V3((rnd() - 0.5) * 0.25, -0.2, (rnd() - 0.5) * 0.1)], 0.004, cream, 6); r.position.set((rnd() - 0.5) * 0.3, -0.66, 0.1 + (rnd() - 0.2) * 0.3); g.add(r); rz.push(r); }
      A('v_spore', spo); A('v_proth', pr); A('v_rhizoid', rz[3]);
      g.userData.u = k => { const a = ease(seg(k, 0.1, 0.35)), b = ease(seg(k, 0.3, 0.85)); th.visible = a > 0 && b < 0.3; if (th.visible) { th.geometry.dispose(); th.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, -0.72, 0.1), V3(0.02, -0.7 + 0.1 * a, 0.1), V3(0.03, -0.66 + 0.18 * a, 0.12)]), 8, 0.012, 6); }
        pr.scale.setScalar(0.05 + 0.95 * b); pr.visible = b > 0; rz.forEach(r => { r.visible = b > 0.4; r.scale.setScalar(seg(b, 0.4, 1)); }); spo.visible = b < 0.5; }; }
    // 5. under the prothallus: antheridia among the rhizoids, archegonia (flask necks) near the notch
    { const g = ST[4]; const pr = heart(pale); pr.scale.setScalar(1.75); pr.position.set(0, -0.1, 0); g.add(pr);
      const ant = [], arc = []; for (let i = 0; i < 16; i++) { const d = sph(0.05, ochre, 10); d.scale.z = 0.6; d.position.set((rnd() - 0.5) * 0.7, -0.8 + rnd() * 0.45, 0.12); g.add(d); ant.push(d); }
      for (let i = 0; i < 5; i++) { const n = cyl(0.025, 0.045, 0.16, rust, 8); n.rotation.x = Math.PI / 2; n.position.set(-0.24 + i * 0.12, 0.3 - Math.abs(i - 2) * 0.04, 0.16); g.add(n); arc.push(n); }
      for (let i = 0; i < 18; i++) g.add(at(tube([V3(0, 0, 0), V3((rnd() - 0.5) * 0.1, -0.15, 0.1), V3((rnd() - 0.5) * 0.2, -0.3, 0.2)], 0.004, cream, 6), (rnd() - 0.5) * 0.6, -0.75, 0.08));
      A('v_anther', ant[2]); A('v_archeg', arc[2]); A('v_notch', pin(g, 0, 0.48, 0.1));
      g.userData.u = (k, t) => { ant.forEach((d, i) => d.material = (k > 0.2 && k < 0.55 && i % 2 === 0) ? glow : ochre); arc.forEach(n => n.material = k > 0.55 ? glow : rust); pr.rotation.y = 0.15 * Math.sin(t * 0.6); }; }
    // 6. fertilisation: the sperm swim through a film of water to an archegonium; the egg becomes the zygote (2n)
    { const g = ST[5]; const pr = heart(pale); pr.scale.setScalar(1.75); pr.position.set(0, -0.1, 0); g.add(pr); const wf = rbox(1.5, 1.3, 0.02, 0.2, water); wf.position.set(0, -0.15, 0.14); g.add(wf);
      const neck = cyl(0.03, 0.05, 0.18, rust, 8); neck.rotation.x = Math.PI / 2; neck.position.set(0, 0.3, 0.18); g.add(neck); const egg = sph(0.07, cream, 16); egg.position.set(0, 0.3, 0.06); g.add(egg);
      const sp = []; for (let i = 0; i < 10; i++) { const s = sperm(sepia); g.add(s); sp.push({ s, a: V3((rnd() - 0.5) * 1.2, -0.7 + rnd() * 0.3, 0.2), o: rnd() }); }
      A('v_sperm', sp[0].s); A('v_water', pin(g, 0.6, -0.6, 0.16)); A('v_zyg', egg); A('v_archeg', neck);
      g.userData.u = (k, t) => { sp.forEach((q, i) => { const v = ease(seg(k, 0.05 + q.o * 0.15, 0.6 + q.o * 0.1)); q.s.visible = !(i === 0 && k > 0.7); q.s.position.lerpVectors(q.a, V3(q.a.x * 0.12, 0.32, 0.2), v).add(V3(0.03 * Math.sin(t * 9 + i), 0.03 * Math.cos(t * 7 + i), 0)); q.s.rotation.z = t * 6 + i; });
        egg.material = k > 0.7 ? glow : cream; egg.scale.setScalar(k > 0.7 ? 1 + 0.15 * Math.sin(t * 4) : 1); }; }
    // 7. the young sporophyte: its first leaf and root grow out of the prothallus, which then withers
    { const g = ST[6]; soil(g); const prM = pale.clone(); const pr = heart(prM); pr.rotation.x = -1.25; pr.scale.setScalar(1.6); pr.position.set(0, -0.72, 0.1); g.add(pr);
      const lf = new THREE.Group(); lf.position.set(0, -0.7, 0.2); g.add(lf); lf.add(tube([V3(0, 0, 0), V3(0.02, 0.3, 0), V3(0.08, 0.55, 0)], 0.015, olive, 10)); [-1, 1].forEach(s => { const b = pinna(0.12, 0.35, olive); b.position.set(0.08, 0.55, 0); b.rotation.z = -s * 0.9; lf.add(b); }); lf.add(at(pinna(0.14, 0.4, olive), 0.08, 0.55, 0));
      const rt = tube([V3(0, -0.72, 0.2), V3(0.03, -0.85, 0.2), V3(-0.02, -1.0, 0.25)], 0.012, cream, 8); g.add(rt);
      A('v_young', lf); A('v_proth', pr); A('v_root', rt);
      g.userData.u = k => { const a = ease(seg(k, 0.05, 0.6)), b = seg(k, 0.6, 1); lf.scale.setScalar(0.05 + 0.95 * a); rt.scale.setScalar(0.05 + 0.95 * a); prM.color.setRGB(1 - 0.35 * b, 1 - 0.5 * b, 1 - 0.7 * b); pr.scale.setScalar(1.6 * (1 - 0.35 * b)); }; }
    // the moss: leafy shoots (gametophytes, n); a male shoot ends in a rosette (antheridia), a female shoot hides archegonia
    const shoot = (h, m, top) => { const s = new THREE.Group(); s.add(at(cyl(0.012, 0.016, h, sepia, 6), 0, h / 2, 0));
      for (let i = 0; i < 24; i++) { const q = i / 24, l = pinna(0.025, 0.11 * (1 - 0.4 * q), m); const pv = new THREE.Group(); pv.position.y = 0.05 + q * h * 0.92; pv.rotation.y = i * 2.4; l.rotation.z = -0.9; pv.add(l); s.add(pv); }
      if (top === 'male') { const r = new THREE.Group(); r.position.y = h; for (let i = 0; i < 10; i++) { const l = pinna(0.04, 0.12, rust); const pv = new THREE.Group(); pv.rotation.y = i / 10 * 6.28; l.rotation.z = -1.3; pv.add(l); r.add(pv); } r.add(at(sph(0.04, ochre, 10), 0, 0.02, 0)); s.add(r); s.userData.top = r; }
      else s.userData.top = at(new THREE.Object3D(), 0, h, 0), s.add(s.userData.top); return s; };
    const mossBed = (g, n = 9) => { soil(g); const sh = []; for (let i = 0; i < n; i++) { const male = i % 3 === 0, s = shoot(0.55 + rnd() * 0.25, i % 2 ? olive : dolive, male ? 'male' : 'f'); s.position.set(-0.8 + i * 0.2, -0.79, (rnd() - 0.5) * 0.3); s.rotation.z = (rnd() - 0.5) * 0.15; g.add(s); s.userData.male = male; sh.push(s); } return sh; };
    { const g = ST[7]; const sh = mossBed(g); const m = sh.find(s => s.userData.male), f = sh.find(s => !s.userData.male);
      A('v_mgam', sh[4]); A('v_male', m.userData.top); A('v_female', f.userData.top); A('rhizm', pin(g, 0, -0.8, 0.2)); g.userData.u = (k, t) => sh.forEach((s, i) => s.rotation.x = 0.03 * Math.sin(t + i)); }
    { const g = ST[8]; const sh = mossBed(g); const m = sh[3], f = sh[4]; const drop = sph(0.09, water, 16); g.add(drop); const film = rbox(1.7, 0.02, 0.7, 0.01, water); film.position.y = -0.77; g.add(film);
      const fp = V3(), mp = V3(); const sp = []; for (let i = 0; i < 8; i++) { const s = sperm(sepia); s.scale.setScalar(0.8); g.add(s); sp.push({ s, o: rnd() }); }
      A('v_drop', drop); A('v_sperm', sp[0].s); A('v_female', f.userData.top);
      g.userData.u = (k, t) => { m.userData.top.getWorldPosition(mp); g.worldToLocal(mp); f.userData.top.getWorldPosition(fp); g.worldToLocal(fp);
        const fall = seg(k, 0.02, 0.25); drop.visible = fall < 1; drop.position.set(mp.x, mp.y + 1.2 * (1 - fall), mp.z + 0.05);
        sp.forEach((q, i) => { const v = ease(seg(k, 0.25 + q.o * 0.1, 0.8)); q.s.visible = k > 0.24 && !(i === 0 && k > 0.85); q.s.position.copy(mp).lerp(fp, v).add(V3(0.02 * Math.sin(t * 8 + i), 0.18 * Math.sin(Math.PI * v) + 0.02 * Math.cos(t * 7 + i), 0.04 * Math.sin(i))); q.s.rotation.z = t * 6 + i; }); }; }
    // 10. the sporophyte (2n) grows on the female shoot: a stalk (seta) and a capsule under its cap (calyptra)
    const capsule = () => { const c = new THREE.Group(), body = cap(0.045, 0.13, ochre); body.rotation.z = 1.2; c.add(body); const lid = cyl(0.02, 0.05, 0.05, rust, 10); lid.rotation.z = 1.2 - Math.PI / 2; lid.position.set(-0.1, 0.04, 0); c.add(lid); c.userData.lid = lid; c.userData.body = body; return c; };
    { const g = ST[9]; const sh = mossBed(g, 7); const f = sh[2]; const fp = V3(); f.userData.top.getWorldPosition(fp); g.worldToLocal(fp);
      const seta = mesh(new THREE.BufferGeometry(), rust); g.add(seta); const cp = capsule(); g.add(cp); const cal = cyl(0.005, 0.05, 0.12, cream, 10); g.add(cal);
      A('v_seta', seta); A('v_capsule', cp.userData.body); A('v_calyptra', cal); A('v_female', f.userData.top);
      g.userData.u = k => { const a = ease(seg(k, 0.05, 0.7)), h = 0.05 + 0.75 * a, tip = V3(fp.x + 0.06 * a, fp.y + h, fp.z); seta.geometry.dispose(); seta.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([fp.clone(), V3(fp.x + 0.02, fp.y + h * 0.5, fp.z), tip]), 12, 0.008, 6);
        cp.position.copy(tip); cp.scale.setScalar(0.2 + 0.8 * a); cal.position.copy(tip).add(V3(-0.07, 0.06, 0)); cal.rotation.z = 1.2 - Math.PI / 2; cal.visible = k < 0.85; cal.scale.setScalar(0.2 + 0.8 * a); }; }
    // 11. the capsule opens: the lid (operculum) falls, the peristome teeth bend open in dry air, the spores (n) drift away
    { const g = ST[10]; const cp = capsule(); cp.scale.setScalar(4); cp.position.set(0.1, 0.1, 0); g.add(cp); g.add(at(cyl(0.03, 0.03, 1.3, rust, 8), 0.45, -0.6, 0)); g.children[1].rotation.z = 0.35;
      const teeth = []; for (let i = 0; i < 16; i++) { const tt = mesh(new THREE.ConeGeometry(0.018, 0.08, 4), cream); const pv = new THREE.Group(); pv.position.set(-0.36, 0.2, 0); pv.rotation.z = 1.2 - Math.PI / 2 + Math.PI; const r = new THREE.Group(); r.rotation.y = i / 16 * 6.28; tt.position.set(0.15, 0.03, 0); r.add(tt); pv.add(r); g.add(pv); teeth.push(tt); }
      const lid = cp.userData.lid, sp = spores(g, 40, ochre); A('v_oper', lid); A('v_peri', teeth[4]); A('v_spore', sp[3].s); A('v_capsule', cp.userData.body);
      g.userData.u = (k, t) => { const o = seg(k, 0.1, 0.35); lid.position.set(-0.1 - 0.3 * o, 0.04 - 0.5 * o * o, 0); lid.rotation.x = 4 * o; lid.visible = o < 1;
        teeth.forEach(tt => tt.rotation.z = -0.9 * ease(seg(k, 0.3, 0.5)));
        sp.forEach(q => { const v = seg(k, 0.45 + q.o * 0.25, 1); q.s.visible = v > 0 && v < 1; q.s.position.set(-0.4 - 1.0 * v + 0.1 * Math.sin(t * 2 + q.o * 9), 0.22 + 0.6 * v * q.d.y + 0.05 * Math.sin(t * 3 + q.o * 5), q.d.z * 0.6 * v); }); }; }
    // 12. a spore grows into the protonema (branching green threads); buds on it become new leafy moss shoots
    { const g = ST[11]; soil(g); const th = []; const P = [[V3(0, -0.78, 0.1)]];
      for (let b = 0; b < 7; b++) { const s = V3(-0.6 + b * 0.2, -0.78, 0.1 + (rnd() - 0.5) * 0.3), e = s.clone().add(V3(0.22 + rnd() * 0.12, 0.03, (rnd() - 0.5) * 0.2)); const t1 = tube([V3(0, 0, 0), e.clone().sub(s).multiplyScalar(0.5).add(V3(0, 0.05, 0)), e.clone().sub(s)], 0.012, pale, 8); t1.position.copy(s); g.add(t1); th.push(t1); }
      const spo = sph(0.04, ochre, 10); spo.position.set(-0.6, -0.76, 0.1); g.add(spo); const buds = [], kids = [];
      [-0.35, 0.05, 0.45].forEach(x => { const b = sph(0.035, olive, 10); b.position.set(x, -0.74, 0.1); g.add(b); buds.push(b); const s = shoot(0.45, olive, 'f'); s.position.set(x, -0.78, 0.1); g.add(s); kids.push(s); });
      A('v_spore', spo); A('v_proto', th[2]); A('v_bud', buds[1]); A('v_new', kids[2]);
      g.userData.u = k => { th.forEach((t1, i) => { const v = seg(k, 0.05 + i * 0.05, 0.4 + i * 0.04); t1.visible = v > 0; t1.scale.setScalar(Math.max(0.01, v)); });
        buds.forEach((b, i) => { const v = seg(k, 0.45 + i * 0.05, 0.6); b.visible = v > 0 && k < 0.65; b.scale.setScalar(Math.max(0.01, v)); }); kids.forEach((s, i) => { const v = ease(seg(k, 0.62 + i * 0.04, 0.95)); s.visible = v > 0; s.scale.setScalar(Math.max(0.01, v)); }); }; }
    S.userData.cam = { pos: [0, 0.05, 4.6], target: [0, 0, 0], fit: 0.6 };
    [1.1, 1.15, 1.25, 1.2, 1, 1, 1.15, 1.1, 1.1, 1.1, 1.05, 1.2].forEach((k, i) => ST[i].userData.s = k);
    S.userData.steps = STEPS; S.userData.at = STEPS.map((_, i) => i / STEPS.length); S.userData.dur = STEPS.length * 6.5;
    let last = -1;
    return t => { const u0 = loop(t, S.userData.dur); let ph = 0; S.userData.at.forEach((x, i) => { if (u0 >= x) ph = i; }); const k = seg(u0, S.userData.at[ph], ph + 1 < STEPS.length ? S.userData.at[ph + 1] : 1);
      if (ph !== last) { last = ph; draw(ph); ST.forEach((g, i) => g.visible = i === ph); }
      const g = ST[ph], pop = ease(seg(k, 0, 0.08)); g.scale.setScalar((g.userData.s || 1) * (0.9 + 0.1 * pop)); g.rotation.y = 0.12 * Math.sin(t * 0.5); if (g.userData.u) g.userData.u(k, t);
      S.userData.step = ph; S.userData.badge = ''; };
  }
  // mitosis / meiosis in a plant cell, phase by phase (STEPS in content/bio/plant_parts.py). The chromosomes are drawn as
  // two sister chromatids joined at the centromere; spindle fibres run from the two polar caps (plants have no centrioles)
  // to the centromeres; at telophase the cell plate grows from the centre out of merging vesicles (the phragmoplast).
  // Mitosis as in the owner's video (2026-12-24): a glossy see-through plant cell that fills the view; the nucleus with its pores,
  // nucleolus and chromatin; X-shaped chromosomes (each two sister chromatids held at the centromere; two colours for the two sets
  // of chromosomes, one from each parent); the nuclear envelope breaking into pieces; spindle fibres from two broad poles (plant
  // cells have no centrioles) to the kinetochores; chromatids pulled apart into V shapes; two new nuclei; a cell plate of vesicles
  // that grows from the middle to the side walls (the phragmoplast) and becomes the new wall.
  function mitosis(S, A) {
    const W = 3.3, H = 2.15, D = 1.7, N = 8;
    const glass = (c, op, o = {}) => M(c, Object.assign({ transparent: true, opacity: op, depthWrite: false, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08, sheen: 0.6, sheenColor: new THREE.Color('#ffffff') }, o));
    const wall = rbox(W, H, D, 0.32, glass('#7cc66a', 0.28, { side: THREE.BackSide })); S.add(wall);
    const wallF = rbox(W, H, D, 0.32, glass('#a8e08f', 0.1, { side: THREE.FrontSide })); S.add(wallF);
    const memb = rbox(W - 0.14, H - 0.14, D - 0.14, 0.26, glass('#dff3c8', 0.16, { side: THREE.BackSide })); S.add(memb);
    // the cytoplasm: chloroplasts and mitochondria near the walls, ribosome specks, all drifting slowly
    const drift = [], chlM = M('#3f9a3a', { roughness: 0.3, clearcoat: 0.8 }), grM = M('#2c6e2a'), mitM = M('#e0895a', { roughness: 0.35, clearcoat: 0.6 });
    for (let i = 0; i < 14; i++) { const g = new THREE.Group(), b = sph(0.13, chlM, 18); b.scale.set(1.5, 0.75, 0.9); g.add(b);
      for (let k = -2; k <= 2; k++) { const gr = cyl(0.05, 0.05, 0.05, grM, 12); gr.rotation.z = Math.PI / 2; gr.position.x = k * 0.07; g.add(gr); }
      const sx = rnd() < 0.5 ? -1 : 1, x = sx * (0.9 + rnd() * 0.55), y = (rnd() - 0.5) * (H - 0.5), z = (rnd() - 0.5) * (D - 0.45); at(g, x, y, z); g.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); S.add(g); drift.push([g, g.position.clone(), rnd() * 6]); }
    for (let i = 0; i < 8; i++) { const m = cap(0.05, 0.16, mitM); at(m, (rnd() - 0.5) * (W - 0.6), (rnd() < 0.5 ? -1 : 1) * (0.55 + rnd() * 0.3), (rnd() - 0.5) * (D - 0.5)); m.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); S.add(m); drift.push([m, m.position.clone(), rnd() * 6]); }
    const riboG = new THREE.SphereGeometry(0.014, 6, 4), riboM = M('#7d5aa8'), ribo = new THREE.InstancedMesh(riboG, riboM, 260), q = new THREE.Object3D();
    for (let i = 0; i < 260; i++) { q.position.set((rnd() - 0.5) * (W - 0.4), (rnd() - 0.5) * (H - 0.4), (rnd() - 0.5) * (D - 0.4)); q.updateMatrix(); ribo.setMatrixAt(i, q.matrix); } S.add(ribo);
    // the nucleus: envelope with pores, nucleolus, chromatin threads
    const nucG = new THREE.Group(); S.add(nucG);
    const env = blob(0.62, glass('#9b7fd9', 0.42, { roughness: 0.2 }), 0.035, 4, 2); nucG.add(env);
    const poreM = M('#5a3f93'); for (let i = 0; i < 70; i++) { const ph = Math.acos(1 - 2 * (i + 0.5) / 70), th = Math.PI * (1 + Math.sqrt(5)) * i, n = V3(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th));
      const pr = mesh(new THREE.TorusGeometry(0.028, 0.009, 6, 12), poreM); pr.position.copy(n.clone().multiplyScalar(0.63)); pr.lookAt(n.clone().multiplyScalar(2)); nucG.add(pr); }
    const nucl = at(blob(0.15, M('#6b2f8f', { roughness: 0.3, clearcoat: 0.8 }), 0.12, 5, 4), 0.18, 0.14, 0.12); nucG.add(nucl);
    const chrM = [M('#e2508a', { transparent: true, opacity: 1, roughness: 0.4 }), M('#4b7fe0', { transparent: true, opacity: 1, roughness: 0.4 })], chrT = new THREE.Group(); nucG.add(chrT);
    for (let i = 0; i < 22; i++) { const pts = []; let v = V3((rnd() - 0.5) * 0.7, (rnd() - 0.5) * 0.7, (rnd() - 0.5) * 0.7); for (let k = 0; k < 10; k++) { v = v.clone().add(V3((rnd() - 0.5) * 0.25, (rnd() - 0.5) * 0.25, (rnd() - 0.5) * 0.25)); if (v.length() > 0.5) v.setLength(0.5); pts.push(v); } chrT.add(tube(pts, 0.012, chrM[i % 2], 50)); }
    // the envelope breaking up: curved pieces of a sphere that drift out and fade
    const frag = [], fragM = glass('#9b7fd9', 0.5, { side: THREE.DoubleSide, roughness: 0.2 });
    for (let i = 0; i < 26; i++) { const ph = Math.acos(1 - 2 * (i + 0.5) / 26), th = Math.PI * (1 + Math.sqrt(5)) * i, g = new THREE.SphereGeometry(0.62, 8, 6, th, 0.5, ph - 0.25, 0.5), f = mesh(g, fragM); S.add(f); frag.push([f, V3(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th))]); }
    // two new nuclei (telophase)
    const nn = [-1, 1].map(s => { const g = new THREE.Group(), e = blob(0.42, glass('#9b7fd9', 0.42, { roughness: 0.2 }), 0.04, 4, s + 3), nl = at(sph(0.09, M('#6b2f8f')), 0.06, 0.05, 0.05); g.add(e, nl); g.position.x = s * 0.95; S.add(g); return g; });
    // chromosomes: each sister chromatid is two banded arms that turn about the centromere, so an X in metaphase becomes a V in anaphase
    const band = (c) => ctex(64, 256, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,0.28)'; for (let y = 0; y < h; y += 22 + (y * 7) % 17) x.fillRect(0, y, w, 6 + (y % 3) * 2); x.fillStyle = 'rgba(0,0,0,0.12)'; for (let y = 11; y < h; y += 31) x.fillRect(0, y, w, 4); });
    const tex = [band('#e2508a'), band('#4b7fe0')], kinM = M('#2b2440', { roughness: 0.3 });
    const armG = (len) => { const g = new THREE.CapsuleGeometry(0.062, len, 8, 14); g.translate(0, len / 2 + 0.03, 0); return g; };
    const ch = [];
    for (let i = 0; i < N; i++) { const c = i % 2, m = M(c ? '#ffffff' : '#ffffff', { map: tex[c], roughness: 0.32, clearcoat: 0.7, transparent: true, opacity: 1 }), g = new THREE.Group(), len = 0.2 + (i >> 1) * 0.035;
      const sis = [-1, 1].map(sd => { const sg = new THREE.Group(), up = mesh(armG(len), m), dn = mesh(armG(len * 0.8), m); dn.rotation.z = Math.PI; sg.add(up, dn); sg.userData = { up, dn }; sg.position.x = sd * 0.055; g.add(sg); return sg; });
      const kin = [-1, 1].map(sd => at(sph(0.04, kinM, 12), sd * 0.1, 0, 0)); g.add(...kin); S.add(g);
      const ang = (i / N) * Math.PI * 2, rr = 0.3 + 0.12 * (i % 3);
      ch.push({ g, sis, kin, home: V3((rnd() - 0.5) * 0.55, (rnd() - 0.5) * 0.55, (rnd() - 0.5) * 0.5), rot: V3(rnd() * 3, rnd() * 3, rnd() * 3), eq: V3(0, Math.sin(ang) * rr * 1.6, Math.cos(ang) * rr * 1.2), i }); }
    // spindle fibres: glowing tubes rebuilt each frame from the poles to the kinetochores, plus polar fibres between the poles
    const fibM = new THREE.MeshBasicMaterial({ color: '#f6d77a', transparent: true, opacity: 0.85 }), fib = new THREE.Group(); S.add(fib);
    const poleCaps = [-1, 1].map(s => { const p = sph(0.22, glass('#fff2c2', 0.35), 20); p.scale.set(0.35, 1.5, 1.3); p.position.x = s * 1.3; S.add(p); return p; });
    // the cell plate: vesicles that fuse from the centre outwards, then the new wall
    const plate = new THREE.Group(); S.add(plate); const vm = M('#b6e37d', { roughness: 0.25, clearcoat: 0.8 }), pv = [];
    for (let i = 0; i < 220; i++) { const r = Math.sqrt(rnd()), a = rnd() * 6.283, v = sph(0.034, vm, 10); v.position.set((rnd() - 0.5) * 0.05, r * Math.sin(a) * (H / 2 - 0.12), r * Math.cos(a) * (D / 2 - 0.12)); v.userData.r = r; plate.add(v); pv.push(v); }
    const pwall = rbox(0.05, H - 0.14, D - 0.14, 0.02, M('#6fbf57', { roughness: 0.4, clearcoat: 0.5, transparent: true, opacity: 0.9 })); plate.add(pwall);
    const plL = at(new THREE.Object3D(), 0, 0.55, 0.45); plate.add(plL);
    const wallL = at(new THREE.Object3D(), -W / 2 + 0.05, H / 2 - 0.25, D / 2 - 0.1); S.add(wallL);
    A('wall', wallL); A('nuc', env); A('nucl', nucl); A('chrom', ch[2].sis[1].userData.up); A('spin', V3(-0.75, 0.42, 0.1)); A('plate', plL);
    const P = ['ph_inter', 'ph_pro', 'ph_meta', 'ph_ana', 'ph_telo'], at0 = [0, 0.16, 0.38, 0.56, 0.74];
    S.userData.steps = P; S.userData.at = at0; S.userData.dur = 26; S.userData.cam = { pos: [0.35, 0.55, 4.0], target: [0, 0, 0], fit: 0.78 };
    const lerp = (a, b, k) => a + (b - a) * k, w = V3(), w2 = V3();
    const fiber = (p, q, bow) => { const m = p.clone().lerp(q, 0.5); m.y += bow * 0.12; m.z += bow * 0.05; const t = mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(p, m, q), 10, 0.007, 4), fibM); fib.add(t); };
    return t => {
      const u = loop(t, S.userData.dur); let ph = 0; at0.forEach((a, i) => { if (u >= a) ph = i; });
      const cond = ease(seg(u, 0.14, 0.32)), brk = ease(seg(u, 0.24, 0.36)), spin = ease(seg(u, 0.24, 0.4)), line = ease(seg(u, 0.38, 0.52)), sep = ease(seg(u, 0.56, 0.72)), re = ease(seg(u, 0.74, 0.86)), pl = ease(seg(u, 0.76, 0.96));
      drift.forEach(([o, p0, k]) => { o.position.set(p0.x + 0.03 * Math.sin(t * 0.5 + k), p0.y + 0.025 * Math.cos(t * 0.4 + k), p0.z); o.rotation.y += 0.002; });
      // interphase: the nucleus whole; prophase: the threads thicken into chromosomes and the envelope breaks
      nucG.visible = brk < 0.02; env.material.opacity = 0.42; chrT.visible = cond < 0.6; chrM.forEach(m => m.opacity = 1 - cond / 0.6); nucl.scale.setScalar(Math.max(0.01, 1 - cond));
      frag.forEach(([f, n]) => { f.visible = brk > 0.02 && brk < 0.99; f.position.copy(n).multiplyScalar(0.25 * brk); f.material.opacity = 0.5 * (1 - brk); });
      nn.forEach(g => { g.visible = re > 0.02; g.scale.setScalar(0.3 + 0.7 * re); });
      poleCaps.forEach(p => { p.visible = spin > 0.02 && re < 0.98; p.material.opacity = 0.35 * spin * (1 - re); });
      plate.visible = pl > 0; pv.forEach(v => { v.visible = pl * 1.15 > v.userData.r && pl < 0.995; }); pwall.visible = pl > 0.7; pwall.scale.set(1, Math.max(0.01, seg(pl, 0.7, 1)), Math.max(0.01, seg(pl, 0.7, 1)));
      while (fib.children.length) { const c = fib.children.pop(); c.geometry.dispose(); }
      ch.forEach(o => { const show = cond > 0.02 && re < 0.97; o.g.visible = show; if (!show) return;
        const s0 = 0.35 + 0.65 * cond, fade = 1 - seg(re, 0.4, 1); o.g.scale.setScalar(s0 * (1 - 0.5 * re));
        o.g.position.set(lerp(o.home.x, o.eq.x, line), lerp(o.home.y, o.eq.y, line), lerp(o.home.z, o.eq.z, line));
        o.g.rotation.set(o.rot.x * (1 - line), o.rot.y * (1 - line), o.rot.z * (1 - line));
        // anaphase: the sisters part towards the poles, their arms trailing back to the middle (a V with its point to the pole)
        const dx = 1.0 * sep + 0.1 * re;
        o.sis.forEach((sg, j) => { const sd = j ? 1 : -1; sg.position.x = sd * (0.055 + dx); const v = 0.75 * seg(sep, 0, 0.35) * (1 - re);
          sg.userData.up.rotation.z = -sd * (0.18 * (1 - sep) + v * 1.0) ; sg.userData.dn.rotation.z = Math.PI + sd * (0.18 * (1 - sep) + v * 1.0);
          sg.children.forEach(m => m.material.opacity = fade); });
        o.kin.forEach((k, j) => { k.position.x = (j ? 1 : -1) * (0.1 + dx); k.visible = re < 0.5; });
        if (spin > 0.1 && re < 0.7) { o.g.updateMatrixWorld(); o.kin.forEach((k, j) => { k.getWorldPosition(w); S.worldToLocal(w); const sd = j ? 1 : -1;
          w2.set(sd * 1.28 * spin, w.y * 0.18, w.z * 0.18); fiber(w2, w.clone(), 0); }); } });
      if (spin > 0.1 && re < 0.7) for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283, y = Math.sin(a) * 0.5, z = Math.cos(a) * 0.38; fiber(V3(-1.28 * spin, y * 0.25, z * 0.25), V3(1.28 * spin, y * 0.25, z * 0.25), Math.sin(a) * 3); }
      fibM.opacity = 0.85 * spin * (1 - seg(re, 0, 0.7));
      S.userData.step = ph; S.userData.badge = lab(P[ph]);
    };
  }
  function divide(S, A, meio) {
    const W = 2.8, H = 1.6, D = 1.2;
    const wall = rbox(W, H, D, 0.2, M('#9bd27e', { transparent: true, opacity: 0.5, side: THREE.BackSide, depthWrite: false, clearcoat: 0 })); S.add(wall);
    S.add(new THREE.LineSegments(new THREE.EdgesGeometry(wall.geometry, 30), new THREE.LineBasicMaterial({ color: '#4f8f3a', transparent: true, opacity: 0.55 })));
    S.add(rbox(W - 0.12, H - 0.12, D - 0.12, 0.16, M('#eef8e2', { transparent: true, opacity: 0.12, depthWrite: false })));
    const envM = () => M('#a58bd6', { transparent: true, opacity: 0.4, depthWrite: false, roughness: 0.25 });
    const nuc = blob(0.5, envM(), 0.03, 4, 2); S.add(nuc);
    const nucl = at(blob(0.1, M('#3d2463', { transparent: true, opacity: 1 }), 0.1, 5, 4), 0.1, 0.08, 0.1); S.add(nucl);
    const nn = [-1, 1].map(s => { const n = blob(0.32, envM(), 0.03, 4, s + 3); n.position.x = s * 0.88; S.add(n); return n; });
    const poles = [-1, 1].map(s => { const p = sph(0.16, M('#c9e7f2', { transparent: true, opacity: 0.35, depthWrite: false }), 20); p.scale.set(0.5, 1.4, 1.2); p.position.x = s * 1.18; S.add(p); return p; });
    // the chromatin of interphase: fine threads inside the nucleus
    const chrM = M('#6f4fa3', { transparent: true, opacity: 1 }), chr = new THREE.Group(); S.add(chr);
    for (let i = 0; i < 9; i++) { const pts = []; for (let k = 0; k < 8; k++) pts.push(V3((rnd() - 0.5) * 0.7, (rnd() - 0.5) * 0.7, (rnd() - 0.5) * 0.6)); chr.add(tube(pts, 0.009, chrM, 40)); }
    // the cell plate: a disc of vesicles that grows from the centre to the walls
    const plate = new THREE.Group(); S.add(plate); const vm = M('#8fd16a', { roughness: 0.3 }), pv = [];
    for (let i = 0; i < 160; i++) { const r = Math.sqrt(rnd()), a = rnd() * 6.283, v = sph(0.032, vm, 10); v.position.set((rnd() - 0.5) * 0.04, r * Math.sin(a) * (H / 2 - 0.1), r * Math.cos(a) * (D / 2 - 0.1)); v.userData.r = r; plate.add(v); pv.push(v); }
    const pwall = mesh(new THREE.BoxGeometry(0.035, H - 0.12, D - 0.12), M('#6aa84f', { transparent: true, opacity: 0.85 })); plate.add(pwall);
    const walls = meio ? [-1, 1].map(s => { const p = mesh(new THREE.BoxGeometry(1.3, 0.035, D - 0.12), M('#6aa84f', { transparent: true, opacity: 0.85 })); p.position.x = s * 0.7; S.add(p); return p; }) : [];
    // chromosomes: two chromatids (a gently bent tube each) and the centromere
    const cols = meio ? ['#e63946', '#f4a3a8', '#3d7cc9', '#9cc3ee'] : ['#e63946', '#3d7cc9', '#f4a261', '#2a9d8f'];
    const chrom = (c) => { const g = new THREE.Group(), m = M(c, { roughness: 0.35, clearcoat: 0.6 }), arm = s => { const q = new THREE.Group(),
        pts = [V3(0, -0.2, 0), V3(s * 0.025, -0.1, 0.01), V3(0, 0, 0), V3(s * 0.025, 0.1, -0.01), V3(0, 0.2, 0)];
        q.add(tube(pts, 0.038, m, 24), at(sph(0.038, m, 12), 0, -0.2, 0), at(sph(0.038, m, 12), 0, 0.2, 0)); return q; };
      const a = arm(-1), b = arm(1); a.position.x = -0.045; b.position.x = 0.045; const cen = sph(0.035, M('#2b2b33'), 12); g.add(a, b, cen); return { g, a, b, cen }; };
    const ch = cols.map((c, i) => { const o = chrom(c); S.add(o.g); return Object.assign(o, { home: V3((rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.4), rot: rnd() * 3, i }); });
    const sp = lines('#5d7d8a'); sp.material.opacity = 0.55; S.add(sp);
    const plL = at(new THREE.Object3D(), 0, 0.45, 0.3); plate.add(plL); A('chrom', ch[0].g); A('spin', V3(-0.62, 0.32, 0)); if (!meio) A('plate', plL);
    const P = meio ? ['ph_pro1', 'ph_meta1', 'ph_ana1', 'ph_telo1', 'ph_meta2', 'ph_ana2', 'ph_four'] : ['ph_inter', 'ph_pro', 'ph_meta', 'ph_ana', 'ph_telo'];
    const at0 = meio ? [0, 0.14, 0.26, 0.4, 0.52, 0.64, 0.78] : [0, 0.14, 0.32, 0.48, 0.66];
    S.userData.steps = P; S.userData.at = at0; S.userData.dur = meio ? 18 : 14;
    S.userData.cam = { pos: [0.3, 0.8, 4.1], target: [0, 0, 0] };
    const lerp = (a, b, k) => a + (b - a) * k, w = V3(), arc = (p, q, n) => { const out = [], m = p.clone().add(q).multiplyScalar(0.5); m.z += 0.12 * Math.sign(p.y - q.y + 0.001);
      const c = new THREE.QuadraticBezierCurve3(p, m, q); for (let k = 0; k < n; k++) out.push(c.getPoint(k / n), c.getPoint((k + 1) / n)); return out; };
    return t => {
      const u = loop(t, S.userData.dur); let ph = 0, pts = []; at0.forEach((a, i) => { if (u >= a) ph = i; });
      if (!meio) {
        const cond = ease(seg(u, 0.12, 0.28)), env = 1 - ease(seg(u, 0.18, 0.3)), spin = ease(seg(u, 0.2, 0.34)), line = ease(seg(u, 0.32, 0.46)), sep = ease(seg(u, 0.48, 0.64)), re = ease(seg(u, 0.68, 0.82)), pl = ease(seg(u, 0.7, 0.95));
        nuc.material.opacity = 0.4 * env; nuc.visible = env > 0.02; nucl.material.opacity = env; nucl.visible = env > 0.02;
        chr.visible = cond < 0.99; chrM.opacity = 1 - cond; chr.scale.setScalar(1 - 0.4 * cond);
        nn.forEach(n => { n.material.opacity = 0.4 * re; n.visible = re > 0.02; }); poles.forEach(p => { p.visible = spin > 0.02 && re < 0.98; p.material.opacity = 0.35 * spin * (1 - re); });
        pv.forEach(v => { v.visible = pl * 1.15 > v.userData.r; }); plate.visible = pl > 0; pwall.scale.set(1, Math.max(0.01, seg(pl, 0.75, 1)), Math.max(0.01, seg(pl, 0.75, 1))); pwall.visible = pl > 0.75;
        ch.forEach(o => { const y = -0.45 + o.i * 0.3; o.g.visible = cond > 0.02 && re < 0.95; o.g.scale.setScalar(0.4 + 0.6 * cond);
          o.g.position.set(lerp(o.home.x, 0, line), lerp(o.home.y, y, line), lerp(o.home.z, 0, line)); o.g.rotation.z = o.rot * (1 - line);
          const dx = 0.88 * sep; o.a.position.x = -0.045 - dx; o.b.position.x = 0.045 + dx; o.a.rotation.z = -0.6 * sep * (1 - seg(u, 0.62, 0.7)); o.b.rotation.z = 0.6 * sep * (1 - seg(u, 0.62, 0.7)); o.cen.visible = sep < 0.03;
          if (spin > 0.1 && re < 0.6) { o.g.updateMatrixWorld(); [o.a, o.b].forEach((h, s) => { h.getWorldPosition(w); S.worldToLocal(w); pts.push(...arc(V3((s ? 1 : -1) * 1.15 * spin, 0, 0), w.clone(), 6)); }); } });
        if (spin > 0.1 && re < 0.6) for (let k = -2; k <= 2; k++) pts.push(...arc(V3(-1.15 * spin, 0.06 * k, 0), V3(1.15 * spin, 0.06 * k, 0), 10));
      } else {
        const pair = ease(seg(u, 0.02, 0.14)), env = 1 - ease(seg(u, 0.06, 0.14)), line = ease(seg(u, 0.14, 0.24)), s1 = ease(seg(u, 0.26, 0.4)), pl1 = ease(seg(u, 0.4, 0.5)), line2 = ease(seg(u, 0.52, 0.62)), s2 = ease(seg(u, 0.64, 0.78)), pl2 = ease(seg(u, 0.78, 0.9));
        nuc.material.opacity = 0.4 * env; nuc.visible = env > 0.02; nucl.visible = env > 0.02; chr.visible = env > 0.02; chrM.opacity = env; nn.forEach(n => n.visible = false);
        poles.forEach(p => { p.visible = u > 0.1 && u < 0.78; p.material.opacity = 0.3; });
        plate.visible = u > 0.4; pv.forEach(v => v.visible = pl1 * 1.15 > v.userData.r); pwall.visible = pl1 > 0.75; pwall.scale.set(1, Math.max(0.01, pl1), Math.max(0.01, pl1));
        walls.forEach(x => { x.visible = pl2 > 0.02; x.scale.x = Math.max(0.01, pl2); });
        ch.forEach(o => { const hom = o.i % 2, grp = o.i < 2 ? 0 : 1, side = hom ? 1 : -1, yP = grp ? 0.25 : -0.25, xPair = side * 0.07;
          o.g.visible = true; o.g.scale.setScalar(0.6 + 0.4 * pair);
          let x = lerp(o.home.x, xPair, pair), y = lerp(o.home.y, yP, pair), z = lerp(o.home.z, 0, pair); x += side * 0.75 * s1;
          const ax = x, ay = y; x = lerp(ax, side * 0.75, line2); y = lerp(ay, 0, line2) + (grp ? 0.08 : -0.08) * (1 - line2);
          o.g.position.set(x, y, z); o.g.rotation.z = (o.rot * (1 - pair)) + line2 * Math.PI / 2;
          o.a.position.x = -0.045 - 0.4 * s2; o.b.position.x = 0.045 + 0.4 * s2; o.cen.visible = s2 < 0.03;
          if (u > 0.12 && u < 0.4 || u > 0.52 && u < 0.78) { o.g.updateMatrixWorld(); o.cen.getWorldPosition(w); S.worldToLocal(w);
            const px = u < 0.4 ? side * 1.15 : (w.y > 0 ? 1 : -1) * 0; pts.push(...arc(u < 0.4 ? V3(px, 0, 0) : V3(side * 0.75, w.y > 0 ? 0.7 : -0.7, 0), w.clone(), 6)); } });
      }
      setLines(sp, pts.length ? pts : [V3(), V3()]); sp.visible = pts.length > 0;
      S.userData.step = ph; S.userData.badge = lab(P[ph]);
    };
  }
  // ---------------------------------------------------------------- the renderer, shared by every topic
  let r; try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return null; }
  r.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 0.9;
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.localClippingEnabled = true;
  const scene = new THREE.Scene(); const hemi = new THREE.HemisphereLight(0xffffff, 0x8a9a80, 0.55); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff4e2, 2.1); key.position.set(-2.5, 5, 3.5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; key.shadow.bias = -0.0008;
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 15 }); scene.add(key);
  const fill = new THREE.DirectionalLight(0xe8f4ff, 0.55); fill.position.set(3, 0.5, 2); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 0.7); rim.position.set(0, 2, -4); scene.add(rim);
  let ENV = null; try { ENV = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture; } catch (e) {}
  scene.environment = ENV; scene.environmentIntensity = 0.45;
  // the soft shadow under the scene (a "contact shadow"), placed under whatever is shown
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: 0.16 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const cam = new THREE.PerspectiveCamera(34, 1, 0.05, 60), ctl = new OrbitControls(cam, r.domElement); if (window.MQ360) MQ360(ctl); ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = 0.8; ctl.maxDistance = 10;
  if (window.MQNAV) MQNAV.add(ctl, { floor: 'auto', THREE, scene });   // arrows move the view (app/web/nav3d.js)
  const ocam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.05, 60);
  let root = null, upd = null, cur = '', el = null, vis = false, held = 0, t0 = performance.now(), anchors = [], lbox = null, flat = false, cutK = null, focusK = '', lastStep = -1;
  ctl.addEventListener('start', () => { held = 1; }); ctl.addEventListener('end', () => { held = performance.now(); });
  // the camera looks from the scene's own direction, far enough back that the whole scene fits the pane (wide or narrow)
  // the bounds of a scene without its backdrop (objects marked userData.nofit: a sky, a far wall)
  const boundsOf = o => { const out = []; o.traverse(x => { if (x.userData.nofit) out.push(x); }); const ps = out.map(x => [x, x.parent]); ps.forEach(([x, p]) => p.remove(x));
    const b = new THREE.Box3().setFromObject(o); ps.forEach(([x, p]) => p.add(x)); return b; };
  const home = () => { const c = (root && root.userData.cam) || { pos: [0.6, 0.5, 4.3], target: [0, 0, 0] }, tg = V3(...c.target), dir = V3(...c.pos).sub(tg), d0 = dir.length();
    let d = d0; if (root) { const sp = boundsOf(root).getBoundingSphere(new THREE.Sphere()), vf = cam.fov * Math.PI / 360, hf = Math.atan(Math.tan(vf) * cam.aspect);
      d = Math.max(c.real ? 1.2 : d0 * 0.8, (sp.radius + sp.center.distanceTo(tg) * 0.5) * (c.real ? 0.9 : 1.08) * (c.fit || 1) / Math.sin(Math.min(vf, hf))); }   // c.fit: a scene whose faint parts reach far frames closer
    ctl.maxDistance = Math.max(10, d * 1.4); if (window.MQ360) MQ360.level(ctl); cam.position.copy(tg).addScaledVector(dir.normalize(), d); ctl.target.copy(tg); ctl.update(); fitFlat(); placeGround(); };
  const placeGround = () => { if (!root) return; root.updateMatrixWorld(true); const b = boundsOf(root); ground.position.y = isFinite(b.min.y) ? b.min.y - 0.02 : -1.5; ground.visible = !flat; };
  function shadowsOn(o) { o.traverse(m => { if (m.isMesh) { m.castShadow = !(m.material && m.material.transparent && m.material.opacity < 0.5); m.receiveShadow = false; } }); }
  function clear() {
    if (root) { scene.remove(root); root.traverse(o => { if (o.geometry) o.geometry.dispose(); const ms = o.material ? [].concat(o.material) : []; ms.forEach(m => { for (const t of Object.values(m)) if (t && t.isTexture && t !== ENV) t.dispose(); m.dispose(); }); }); }
    caps.forEach(c => { scene.remove(c); c.geometry.dispose(); c.material.dispose(); });
    root = new THREE.Group(); scene.add(root); anchors = []; upd = null; flatMats = null; caps = []; lastStep = -1; focusK = '';
  }
  function set(id) {
    if (id === cur || !id) return; tok++; clear(); cur = id;
    const Afn = (k, o) => anchors.push({ k, o });
    upd = SC[id] ? SC[id](root, Afn) : null; shadowsOn(root); if (cutK != null) applyCut(); if (flat) toFlat(true); home(); t0 = performance.now(); labels(); if (opt.onParts) opt.onParts();
  }
  function labels() {
    if (!lbox) return; lbox.innerHTML = '';
    anchors.forEach(a => { a.w = 0; const d = document.createElement('button'); d.type = 'button'; d.className = 'pl' + (a.k === focusK ? ' on' : ''); d.textContent = a.k === 'name' ? (opt.name ? opt.name(cur.slice(5)) : '') : a.k.startsWith('name:') ? (opt.name ? opt.name(a.k.slice(5)) : '') : lab(a.k); d.dataset.k = a.k;
      d.addEventListener('click', e => { e.stopPropagation(); focus(a.k); if (opt.onPick) opt.onPick(a.k); }); lbox.appendChild(d); a.el = d; });
  }
  // a part chosen (its label or the side list): its label is marked and the camera turns a little toward it
  function focus(k) { focusK = k; anchors.forEach(a => a.el && a.el.classList.toggle('on', a.k === k)); }
  // the stages of an animated scene (mitosis …): jump to one
  function seek(i) { const U = root && root.userData; if (!U || !U.steps) return; const a = U.at[i] || 0, b = i + 1 < U.at.length ? U.at[i + 1] : 1; t0 = performance.now() - ((a + (b - a) * 0.08) * U.dur) * 1000; }
  // ---------------------------------------------------------------- the cut-away (as in a scan): a plane through the model
  let caps = [];
  const cutPlane = new THREE.Plane(V3(0, 0, -1), 0);
  function applyCut() { if (!root) return; const b = new THREE.Box3().setFromObject(root); const z0 = b.min.z, z1 = b.max.z;
    cutPlane.constant = cutK == null ? 1e6 : z1 - (z1 - z0) * cutK;
    root.traverse(o => { if (!o.isMesh || !o.material) return; [].concat(o.material).forEach(m => { m.clippingPlanes = cutK == null ? null : [cutPlane]; m.clipShadows = true; if (cutK != null && !m.userData.side0) { m.userData.side0 = m.side + 1; m.side = THREE.DoubleSide; } if (cutK == null && m.userData.side0) { m.side = m.userData.side0 - 1; delete m.userData.side0; } m.needsUpdate = true; }); });
    caps.forEach(c => { c.visible = cutK != null; c.position.set(0, 0, cutPlane.constant); }); }
  function setCut(k) { cutK = k; applyCut(); }
  // ---------------------------------------------------------------- the flat (2D) view: front, no perspective, drawn as a diagram
  let flatMats = null; const ink = new THREE.MeshBasicMaterial({ color: '#23372b', side: THREE.BackSide });
  function toFlat(on) {
    if (!root) return;
    if (on && !flatMats) { flatMats = new Map(); const add = [];
      root.traverse(o => { if (!o.isMesh || o.userData.ol) return; const m0 = o.material; flatMats.set(o, m0); const c = m0.color ? m0.color.clone() : new THREE.Color('#999');
        o.material = new THREE.MeshToonMaterial({ color: c, map: m0.map || null, transparent: m0.transparent, opacity: m0.opacity, side: m0.side, depthWrite: m0.depthWrite, clippingPlanes: m0.clippingPlanes });
        if (!m0.transparent && m0.side !== THREE.DoubleSide && m0.side !== THREE.BackSide) add.push(o); });
      add.forEach(o => { const h = new THREE.Mesh(o.geometry, ink); h.userData.ol = 1; h.scale.setScalar(1.035); h.renderOrder = -1; o.add(h); }); }
    if (!on && flatMats) { flatMats.forEach((m0, o) => { o.material.dispose(); o.material = m0; }); const rm = []; root.traverse(o => { if (o.userData.ol) rm.push(o); }); rm.forEach(o => o.parent.remove(o)); flatMats = null; }
  }
  function fitFlat() { if (!root) return; const b = new THREE.Box3().setFromObject(root), c = b.getCenter(V3()), sz = b.getSize(V3()), asp = cam.aspect || 1, h = Math.max(sz.y, sz.x / asp) * 0.62;
    Object.assign(ocam, { left: -h * asp, right: h * asp, top: h, bottom: -h }); ocam.position.set(c.x, c.y, c.z + 10); ocam.lookAt(c); ocam.updateProjectionMatrix(); }
  function set2D(on) { flat = !!on; toFlat(flat); hemi.intensity = flat ? 2 : 0.55; key.intensity = flat ? 1.2 : 2.1; scene.environment = flat ? null : ENV; ground.visible = !flat; ctl.enabled = !flat; if (root) root.rotation.y = 0; fitFlat(); }
  function anchorAt(model, A) {
    const pts = [], v = new THREE.Vector3(), want = A.n ? A.n.toLowerCase() : '';
    model.traverse(o => { if (!o.isMesh && !o.isPoints) return;
      if (want) { let x = o, hit = false; while (x && !hit) { hit = (x.name || '').toLowerCase().includes(want); x = x.parent; } if (!hit) return; }
      const P = o.geometry.attributes.position, st = Math.max(1, Math.floor(P.count / 20000));
      for (let i = 0; i < P.count; i += st) pts.push(v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld).clone()); });
    if (!pts.length) return null;
    if (A.d) { const d = V3(...A.d).normalize(); return pts.reduce((b, q) => q.dot(d) > b.dot(d) ? q : b); }
    let t; if (A.p) { const bx = new THREE.Box3().setFromPoints(pts), sz = bx.getSize(V3(0, 0, 0)); t = bx.min.clone().add(V3(sz.x * A.p[0], sz.y * A.p[1], sz.z * A.p[2])); }
    else t = pts.reduce((m, q) => m.add(q), V3(0, 0, 0)).multiplyScalar(1 / pts.length);
    return pts.reduce((b, q) => q.distanceToSquared(t) < b.distanceToSquared(t) ? q : b);
  }
  // the cut face of a solid model: stencil caps (three.js "clipping stencil"), so a cut through a carrot looks solid
  function capsFor(model, color) {
    const base = new THREE.MeshBasicMaterial({ depthWrite: false, depthTest: false, colorWrite: false, stencilWrite: true, stencilFunc: THREE.AlwaysStencilFunc, clippingPlanes: [cutPlane] });
    const back = base.clone(), front = base.clone(); back.side = THREE.BackSide; front.side = THREE.FrontSide;
    back.stencilFail = back.stencilZFail = back.stencilZPass = THREE.IncrementWrapStencilOp; front.stencilFail = front.stencilZFail = front.stencilZPass = THREE.DecrementWrapStencilOp;
    const add = []; model.traverse(o => { if (o.isMesh) add.push(o); });
    add.forEach(o => { [back, front].forEach(m => { const c = new THREE.Mesh(o.geometry, m); c.renderOrder = 1; c.userData.ol = 1; o.add(c); }); });
    const cap = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), M(color, { roughness: 0.7, clearcoat: 0, sheen: 0, stencilWrite: true, stencilRef: 0, stencilFunc: THREE.NotEqualStencilFunc,
      stencilFail: THREE.ReplaceStencilOp, stencilZFail: THREE.ReplaceStencilOp, stencilZPass: THREE.ReplaceStencilOp }));
    cap.renderOrder = 2; cap.onAfterRender = rr => rr.clearStencil(); cap.visible = false; cap.userData.cap = 1; scene.add(cap); caps.push(cap); return cap;
  }
  // scans often have faces that point inward (owner, 2026-12-24: "the cotton is see-through"): draw both sides of every surface
  const solid = m => m.traverse(o => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach(x => { if (x) x.side = THREE.DoubleSide; }); });
  function showReal(box, name, spec, turn, camAt, capCol) {
    if (el !== box) mountIn(box, null);
    if (cur === 'real:' + name) return; const my = ++tok; clear(); cur = 'real:' + name; if (flat) set2D(false);
    root.userData.badge = opt.wait ? opt.wait() : '…'; labels(); resize();
    opt.load(name).then(model => {
      if (my !== tok) return; solid(model);
      const sp = new THREE.Box3().setFromObject(model).getBoundingSphere(new THREE.Sphere()), k = 1.25 / (sp.radius || 1);
      const g = new THREE.Group(); g.add(model); model.position.copy(sp.center).multiplyScalar(-1); g.scale.setScalar(k); g.rotation.y = turn || 0;
      root.add(g); root.userData.badge = ''; root.userData.cam = { pos: camAt || [0.3, 0.55, 2.7], target: [0, 0, 0], real: 1 }; root.updateMatrixWorld(true);
      spec.forEach(([key, A]) => { const q = anchorAt(model, A); if (q) anchors.push({ k: key, o: q }); });
      shadowsOn(root); if (capCol) capsFor(model, capCol); if (cutK != null) applyCut(); home(); labels(); if (opt.onParts) opt.onParts();
    }).catch(() => { if (my === tok) root.userData.badge = '⚠'; });
  }
  // several real models of one topic side by side on one stage (owner, 2026-12-24: "see all of them in one place"): each is
  // brought to the same height, they stand in a row on the ground, each with its name label and its own labels
  function showRealSet(box, list) {
    if (el !== box) mountIn(box, null);
    const id = 'real:' + list.map(m => m.name).join('+'); if (cur === id) return; const my = ++tok; clear(); cur = id; if (flat) set2D(false);
    root.userData.badge = opt.wait ? opt.wait() : '…'; labels(); resize();
    Promise.all(list.map(m => opt.load(m.name))).then(models => {
      if (my !== tok) return; models.forEach(solid); const gs = []; let w = 0; const H = 2.0, GAP = 0.35;
      models.forEach((model, i) => { const m = list[i], g = new THREE.Group(), inner = new THREE.Group(); inner.add(model); inner.rotation.y = m.turn || 0; g.add(inner); g.updateMatrixWorld(true);
        const b = new THREE.Box3().setFromObject(g), sz = b.getSize(V3(0, 0, 0)), c = b.getCenter(V3(0, 0, 0)), k = H / Math.max(sz.y, sz.x * 0.9, sz.z * 0.9, 1e-6);
        inner.position.set(-c.x, -b.min.y, -c.z); g.scale.setScalar(k); gs.push({ g, wd: sz.x * k, model, m }); w += sz.x * k; });
      w += GAP * (gs.length - 1); let x = -w / 2;
      gs.forEach(({ g, wd, model, m }) => { g.position.set(x + wd / 2, -H / 2, 0); x += wd + GAP; root.add(g); });
      root.userData.badge = ''; const tf = Math.tan(cam.fov * Math.PI / 360), z = Math.max(H * 0.56 / tf, (w * 0.54) / (tf * Math.max(cam.aspect, 0.5)));
      root.userData.cam = { pos: [0.1, z * 0.32, z], target: [0, -0.1, 0], real: 1, fit: 1.02 }; root.updateMatrixWorld(true);
      gs.forEach(({ model, m }) => (m.labels || []).forEach(([key, A]) => { const q = anchorAt(model, A); if (q) anchors.push({ k: key === 'name' ? 'name:' + m.name : key, o: q }); }));
      shadowsOn(root); home(); labels(); if (opt.onParts) opt.onParts();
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
  const ray = new THREE.Raycaster(); let occT = 0;
  function frame(now) {
    requestAnimationFrame(frame); if (!el || !vis || !el.isConnected || !root) return;
    const tt = (now - t0) / 1000; if (upd) upd(calm ? 3 : tt);
    if (flat || cutK != null) root.rotation.y = 0; else if (root.userData.still) root.rotation.y = 0; else if (!held || (held > 1 && now - held > 5000)) { held = 0; root.rotation.y = 0.3 * Math.sin(tt * 0.25); }
    const C = flat ? ocam : cam; if (!flat) ctl.update(); if (!window.MQSTILL || MQSTILL.need(el, scene, C)) r.render(scene, C);
    const st = root.userData.step; if (st !== undefined && st !== lastStep) { lastStep = st; if (opt.onStep) opt.onStep(st); }
    const w = el.clientWidth, h = el.clientHeight; root.updateMatrixWorld();
    // real models: a label whose point is hidden behind the model (or cut away) fades out
    const real = root.userData.cam && root.userData.cam.real, occ = real && now - occT > 250; if (occ) occT = now;
    anchors.forEach(a => { if (!a.el) return; if (a.o.isObject3D) a.o.getWorldPosition(_v); else _v.copy(a.o).applyMatrix4(root.matrixWorld);
      if (occ) { if (cutK != null) a.hid = _v.z > cutPlane.constant + 0.01; else { const d = _v.clone().sub(C.position), L = d.length(); ray.set(C.position, d.normalize()); ray.far = L - 0.03;
        const hit = ray.intersectObject(root, true).find(x => !x.object.userData.ol); a.hid = !!hit; } }
      _v.project(C); let sh = true; if (a.o.isObject3D) for (let q = a.o; q; q = q.parent) if (!q.visible) { sh = false; break; } const ok = _v.z < 1 && sh && !a.hid;
      const x = (_v.x + 1) / 2 * w, y = (1 - _v.y) / 2 * h, fl = x + (a.w || (a.w = a.el.offsetWidth)) + 14 > w;   // near the right edge the label goes to the left of its dot
      const lx = Math.max(-6, Math.min(fl ? x - a.w - 16 : x, w - a.w - 14)), ly = Math.max(real ? 58 : 12, Math.min(y, h - 12));   // never past the pane's edges
      a.el.classList.toggle('fl', fl); a.el.style.transform = `translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px)`; a.el.style.opacity = ok ? '' : (a.k === focusK ? '0.55' : '0'); a.el.style.pointerEvents = ok || a.k === focusK ? '' : 'none'; });
    const bd = el.querySelector('.bdg'); if (bd) { bd.textContent = root.userData.badge || ''; bd.hidden = !root.userData.badge; }
  }
  requestAnimationFrame(frame); addEventListener('resize', resize);
  return { mountIn, showReal, showRealSet, resize, set, relabel: labels, renderer: r, focus, seek, setCut, set2D, get parts() { return anchors.map(a => a.k); }, get steps() { return root && root.userData.steps || null; }, get step() { return root ? root.userData.step : undefined; }, get flat() { return flat; }, ids: Object.keys(SC), get cur() { return cur; }, canvas: r.domElement };
}
