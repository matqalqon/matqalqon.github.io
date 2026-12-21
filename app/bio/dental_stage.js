// The dentistry page's 3D stage (owner, 2026-12-21: "3D designs with proper animations" for every disease and treatment).
// One three.js canvas, shared: it moves into the disease or treatment card that is open. Each scene is built in code from
// the same tooth outline as the 2D pictures (dental_anim.js): the tooth cut through the middle (enamel, dentin, pulp) in
// its gum and bone, extruded into 3D, and animated in a loop that follows the card's text. The build inlines this file
// into dental.html's module script (/*DSTAGE*/), where THREE, OrbitControls and SVGLoader are imported.
function dentalStage(COL) {
  const OUT = 'M10 40C8 15 25 2 35 8C42 12 58 12 65 8C75 2 92 15 90 40C89 55 86 62 84 70L80 160C79 168 68 168 66 160L58 95C55 88 45 88 42 95L34 160C32 168 21 168 20 160L16 70C14 62 11 55 10 40Z';
  const ENAM = 'M10 40C8 15 25 2 35 8C42 12 58 12 65 8C75 2 92 15 90 40C89 52 87 58 85 66C70 62 30 62 15 66C13 58 11 52 10 40Z';
  const INNER = 'M20 42C19 25 30 18 38 22C45 25 55 25 62 22C70 18 81 25 80 42C79 52 78 58 77 64C60 62 40 62 23 64C22 58 21 52 20 42Z';
  const PULP = 'M32 50C32 38 40 36 44 42C47 46 53 46 56 42C60 36 68 38 68 50L66 78L72 150C72 154 70 154 69 150L60 93C56 85 44 85 40 93L31 150C30 154 28 154 28 150L34 78Z';
  const CAV = 'M42 10C47 6 55 6 60 10L60 44C56 52 46 52 42 44Z', DEEP = 'M43 16C47 13 53 13 57 16L62 46C58 56 42 56 38 46Z', SPOT = 'M40 14C45 10 55 10 60 14L58 22C54 25 46 25 42 22Z';
  const PLAQ = 'M15 64C30 60 70 60 85 64L84 72C70 68 30 68 16 72Z', INC = 'M30 10C40 4 80 4 90 10C94 40 92 80 86 100C80 110 40 110 34 100C28 80 26 40 30 10Z';
  const K = 0.01, FZ = 0.115;   // 100 drawing units = 1 scene unit; the cut face's z
  const svg = new SVGLoader(), shapeCache = {};
  const shapes = d => shapeCache[d] || (shapeCache[d] = SVGLoader.createShapes(svg.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths[0]));
  // drawing units (x right, y down; the tooth's box is 0..100 x 0..170, the gum line near y = 62) to scene units
  const conv = g => { g.translate(-50, -62, 0); g.scale(K, -K, -K); g.computeVertexNormals(); return g; };
  const P = (x, y, z = FZ) => new THREE.Vector3((x - 50) * K, -(y - 62) * K, z);
  const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0 }, o));
  const flatG = d => conv(new THREE.ShapeGeometry(shapes(d), 12));
  const extG = (d, depth, bev) => { const g = new THREE.ExtrudeGeometry(shapes(d), { depth, bevelEnabled: true, bevelThickness: bev, bevelSize: bev * 0.6, bevelSegments: 4, curveSegments: 14 }); return conv(g); };
  const flat = (d, c, dz = 0, o) => { const m = new THREE.Mesh(flatG(d), M(c, Object.assign({ side: THREE.DoubleSide }, o))); m.position.z = FZ + dz; return m; };
  // ---------- the tooth: a rounded body, an enamel cap, and the cut face's layers in front ----------
  function tooth(o = {}) {
    const g = new THREE.Group(), body = new THREE.Mesh(extG(OUT, 14, 9), M(COL.cementum, { roughness: 0.6 })), cap = new THREE.Mesh(extG(ENAM, 14, 11), M(o.enamel || COL.enamel, { roughness: 0.25 }));
    body.position.z = FZ - 0.092; cap.position.z = FZ - 0.111;   // their fronts just behind the cut face
    const fOut = flat(OUT, COL.dentin, 0), fEn = flat(ENAM, o.enamel || '#f4f7fb', 0.002, { roughness: 0.3 }), fIn = flat(INNER, COL.dentin, 0.004), fPulp = flat(PULP, o.pulp || COL.pulp, 0.006);
    g.add(body, cap, fOut, fEn, fIn, fPulp); Object.assign(g.userData, { body, cap, fOut, fEn, fIn, fPulp }); return g;
  }
  function incisor(c = '#f6f1e2') { const g = new THREE.Group(), b = new THREE.Mesh(extG(INC, 16, 10), M(c, { roughness: 0.3 })); b.position.z = -0.02; g.add(b); g.userData.body = b; return g; }
  // gum and bone around one tooth: a block cut through at the same plane as the tooth
  function jaw(o = {}) {
    const g = new THREE.Group(), w = o.w || 2.6, gy = o.gumY == null ? 0.02 : o.gumY, by = o.boneY == null ? -0.4 : o.boneY, D = 0.64;
    // bone: a box from the bone level down to the bottom; its front face just behind the tooth's cut face
    const bone = new THREE.Mesh(new THREE.BoxGeometry(w, 1, D), M(COL.bone, { roughness: 0.9 })); bone.geometry.translate(0, -0.5, -D / 2 + FZ - 0.006);
    // gum: a profile 1 unit tall (base at 0, rounded top hugging the tooth's neck), stretched from the bone to the gum line
    const gs = new THREE.Shape(); gs.moveTo(-w / 2, 0); gs.lineTo(-w / 2, 0.86); gs.bezierCurveTo(-w / 4, 0.9, -0.75, 0.96, -0.5, 1); gs.lineTo(0.5, 1); gs.bezierCurveTo(0.75, 0.96, w / 4, 0.9, w / 2, 0.86); gs.lineTo(w / 2, 0); gs.closePath();
    const gum = new THREE.Mesh(new THREE.ExtrudeGeometry(gs, { depth: D - 0.04, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 }), M(o.gumCol || COL.gum, { roughness: 0.5 }));
    gum.geometry.translate(0, 0, -D + FZ + 0.004);
    g.add(bone, gum); Object.assign(g.userData, { bone, gum }); setGum(g, gy, by); return g;
  }
  function setGum(j, gy, by) {   // the gum line and the bone level (periodontitis, recession)
    const { bone, gum } = j.userData; bone.position.y = by; bone.scale.y = by + 1.4;
    gum.position.y = by - 0.04; gum.scale.y = Math.max(0.05, gy - by + 0.04);
  }
  const sph = (r, c, o) => new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), M(c, o));
  const loop = (t, T) => (t % T) / T;
  const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
  const seg = (u, a, b) => ease((u - a) / (b - a));   // 0 before a, 1 after b
  const bug = c => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.04, 4, 8), M(c || '#6aa84f')); m.rotation.z = Math.PI / 2; return m; };
  const ring = c => new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 48), M(c, { transparent: true, emissive: c, emissiveIntensity: 0.6 }));
  // ---------- the scenes: each builds its objects and returns update(t) ----------
  const base = (S, o = {}) => { const j = jaw(o), t = tooth(o); S.add(j, t); return { j, t }; };
  const SC = {
    caries(S) { const { t } = base(S), spot = flat(SPOT, '#7a5530', 0.009, { transparent: true }), deep = flat(DEEP, '#5b3a1e', 0.01, { transparent: true });
      t.add(spot, deep); const bugs = [[28, 6], [52, 3], [72, 7]].map(([x, y]) => { const b = bug(); b.position.copy(P(x, y - 4, FZ - 0.05)); t.add(b); return b; });
      const candy = sph(0.045, '#ff7eb6'), drops = [0, 1].map(() => sph(0.02, '#f4a261', { transparent: true })); t.add(candy, ...drops);
      return tt => { const u = loop(tt, 8); spot.material.opacity = 0.2 + 0.8 * seg(u, 0.1, 0.4); deep.material.opacity = seg(u, 0.4, 0.75) * (1 - seg(u, 0.93, 1));
        spot.scale.setScalar(0.6 + 0.4 * seg(u, 0.1, 0.4)); bugs.forEach((b, i) => { b.position.x += Math.sin(tt * 3 + i) * 0.0008; b.position.y = P(0, 2 - Math.abs(Math.sin(tt * 2 + i)) * 4).y; });
        const c = loop(tt, 3); candy.position.copy(P(-30 + c * 70, -40 + 50 * c * c, 0.05)); candy.visible = c < 0.95;
        drops.forEach((d, i) => { const k = loop(tt + i * 0.8, 1.6); d.position.copy(P(40 + i * 20, -6 + k * 16, 0.12)); d.material.opacity = 1 - k; }); }; },
    pulpitis(S) { const { t } = base(S), cav = flat(CAV, '#4a2f17', 0.009); t.add(cav); const pm = t.userData.fPulp.material;
      const rings = [0, 1].map(() => { const r = ring('#d62828'); r.position.copy(P(50, 50, FZ + 0.03)); t.add(r); return r; });
      return tt => { const k = 0.5 + 0.5 * Math.sin(tt * 4); pm.color.set(COL.pulp).lerp(new THREE.Color('#b00000'), k); pm.emissive.set('#ff1a1a'); pm.emissiveIntensity = 0.15 + 0.5 * k;
        rings.forEach((r, i) => { const v = loop(tt + i * 0.8, 1.6); r.scale.setScalar(0.05 + 0.5 * v); r.material.opacity = 1 - v; }); }; },
    abscess(S) { const { j, t } = base(S, { pulp: '#8a6f68' }); t.add(flat(CAV, '#4a2f17', 0.009));
      const pus = sph(0.09, '#f2c94c', { emissive: '#d9a400', emissiveIntensity: 0.3 }); pus.position.copy(P(28, 156, FZ + 0.01)); t.add(pus);
      const bump = sph(0.12, '#e0707f'); bump.scale.set(1, 0.6, 0.6); bump.position.set(0.62, 0.0, FZ - 0.05); S.add(bump);
      return tt => { const k = 0.5 + 0.5 * Math.sin(tt * 2.2); pus.scale.setScalar(0.8 + 0.6 * k); bump.scale.set(1 + 0.3 * k, 0.6 + 0.35 * k, 0.6 + 0.2 * k); }; },
    gingivitis(S) { const { j, t } = base(S), gm = j.userData.gum.material; t.add(flat(PLAQ, '#e8d46a', 0.009));
      const drops = [0, 1].map(() => sph(0.028, '#c1121f')); drops.forEach(d => S.add(d));
      const brush = new THREE.Group(), head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.09, 0.14), M('#4ea8de')), bristle = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.12), M('#ffffff'));
      head.position.x = 0.25; bristle.position.y = -0.09; brush.add(head, bristle); brush.position.set(0.9, 0.95, 0.15); S.add(brush);
      return tt => { const k = 0.5 + 0.5 * Math.sin(tt * 1.5); gm.color.set(COL.gum).lerp(new THREE.Color('#d6334f'), k); j.userData.gum.scale.z = 1 + 0.05 * k;
        brush.position.x = 0.75 + 0.18 * Math.sin(tt * 6);
        drops.forEach((d, i) => { const v = loop(tt + i, 2); d.position.set(i ? 0.55 : -0.55, 0.0 - v * 0.42, FZ + 0.03); d.visible = k > 0.4; }); }; },
    perio(S) { const { j, t } = base(S), tart = [-0.5, 0.5].map(x => { const s = sph(0.05, '#b08968'); s.position.set(x * 0.98, -0.05, FZ - 0.02); S.add(s); return s; });
      const pockets = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.4, 0.02), M('#6d2b35', { transparent: true })); m.position.set(s * 0.37, -0.22, FZ + 0.006); S.add(m); return m; });
      return tt => { const u = loop(tt, 9), d = seg(u, 0.05, 0.6) * (1 - seg(u, 0.9, 1)); setGum(j, 0.02 - 0.3 * d, -0.4 - 0.32 * d);
        pockets.forEach(p => { p.material.opacity = d * 0.8; p.scale.y = 0.3 + d; p.position.y = -0.1 - 0.25 * d; }); tart.forEach(s => s.position.y = -0.05 - 0.28 * d);
        t.rotation.z = d > 0.8 ? 0.04 * Math.sin(tt * 9) : 0; }; },
    malocc(S) { const up = new THREE.Group(), lo = new THREE.Group(), gm = M(COL.gum);
      const gUp = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.3, 0.5), gm); gUp.position.y = 0.62; up.add(gUp); const gLo = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.3, 0.5), gm); gLo.position.y = -0.62; lo.add(gLo);
      const tooth3 = (x, y, rz, ry, h) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, h, 6, 12), M('#fbf7ec', { roughness: 0.3 })); m.scale.z = 0.6; m.position.set(x, y, 0.1); m.rotation.set(0, ry, rz); return m; };
      [-0.84, -0.6, -0.36, -0.12, 0.12, 0.36, 0.6, 0.84].forEach((x, i) => up.add(tooth3(x, 0.32, i === 3 ? 0.25 : i === 5 ? -0.12 : 0, i === 2 ? 0.5 : 0, 0.32)));
      [-0.7, -0.46, -0.22, 0.02, 0.26, 0.5, 0.74].forEach((x, i) => lo.add(tooth3(x * 0.98, -0.34, i === 2 ? -0.3 : 0, i === 4 ? -0.6 : 0, 0.26)));
      up.position.z = 0.08; S.add(up, lo);
      return tt => { const u = loop(tt, 3.2), o = 1 - seg(u, 0.05, 0.4) + seg(u, 0.7, 1); lo.position.y = -0.3 * o; lo.rotation.x = 0.2 * o; }; },
    sens(S) { const { j, t } = base(S); setGum(j, -0.3, -0.52);
      const path = [P(14, 96), P(26, 90), P(34, 84)], dots = [0, 1, 2].map(() => sph(0.018, '#4ea8de', { emissive: '#4ea8de', emissiveIntensity: 0.5 })); dots.forEach(d => t.add(d));
      const tub = [0, 6, 12].map(dy => { const c = new THREE.LineCurve3(P(12, 98 + dy, FZ + 0.012), P(33, 84 + dy, FZ + 0.012)); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 2, 0.004, 6), M('#8a6a4a')); t.add(m); return c; });
      const ice = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 0), M('#bde0fe', { roughness: 0.1, transparent: true, opacity: 0.9 })); S.add(ice);
      const pm = t.userData.fPulp.material;
      return tt => { const v = loop(tt, 1.6); dots.forEach((d, i) => d.position.copy(tub[i].getPoint(loop(tt + i * 0.5, 1.6)))); ice.position.set(-0.85 + 0.08 * Math.sin(tt * 2), -0.32, 0.25); ice.rotation.y = tt;
        pm.emissive.set('#ff4d4d'); pm.emissiveIntensity = v > 0.85 ? 0.7 : 0.05; }; },
    erosion(S) { const { t } = base(S), cap = t.userData.cap, fEn = t.userData.fEn, drops = [0, 1, 2].map(() => sph(0.024, '#f4a261', { transparent: true })); drops.forEach(d => S.add(d));
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.38, 24), M('#e63946')); cup.position.set(-1.0, 0.9, 0.1); cup.rotation.z = -0.6; S.add(cup);
      return tt => { const u = loop(tt, 9), d = seg(u, 0.05, 0.75) * (1 - seg(u, 0.92, 1)); cap.scale.set(1 - 0.05 * d, 1 - 0.07 * d, 1); fEn.material.color.set('#f4f7fb').lerp(new THREE.Color('#f0dca0'), d); cap.material.color.set(COL.enamel).lerp(new THREE.Color('#f0dca0'), d);
        drops.forEach((p, i) => { const k = loop(tt + i * 0.4, 1.2); p.position.set(-0.3 + i * 0.3, 1.05 - k * 0.5, FZ - 0.04); p.material.opacity = 1 - k; }); }; },
    brux(S) { S.userData.bg = '#26324a'; const lo = tooth(), up = tooth(); lo.scale.setScalar(0.55); up.scale.setScalar(0.55); lo.position.y = -0.4; up.rotation.z = Math.PI; up.position.y = 0.6;
      const lo2 = tooth(), up2 = tooth(); [lo2, up2].forEach(m => m.scale.setScalar(0.55)); lo2.position.set(0.6, -0.4, 0); up2.rotation.z = Math.PI; up2.position.set(0.6, 0.6, 0); lo.position.x = up.position.x = -0.05;
      const ug = new THREE.Group(); ug.add(up, up2); S.add(lo, lo2, ug); const sparks = [0, 1].map(() => sph(0.015, '#ffd166', { emissive: '#ffd166', emissiveIntensity: 1, transparent: true })); sparks.forEach(s => S.add(s));
      return tt => { ug.position.x = 0.06 * Math.sin(tt * 6); sparks.forEach((s, i) => { const k = loop(tt + i * 0.5, 1); s.position.set(0.25 + k * 0.4, 0.1, 0.2); s.material.opacity = 1 - k; }); }; },
    wisdom(S) { const j = jaw({ boneY: -0.05, gumY: 0.18, w: 3 }); S.add(j); const ts = [-1.05, -0.3].map(x => { const m = tooth(); m.scale.setScalar(0.7); m.position.set(x, 0.21, FZ * 0.3); S.add(m); return m; });
      const w = tooth(); w.scale.setScalar(0.7); w.position.set(0.72, -0.42, FZ * 0.3 + 0.004); S.add(w); const r = ring('#c1121f'); r.position.set(0.12, -0.05, FZ + 0.05); S.add(r);
      return tt => { w.rotation.z = 0.95 + 0.1 * Math.sin(tt * 2.5); const v = loop(tt, 1.25); r.scale.setScalar(0.04 + 0.16 * v); r.material.opacity = 1 - v; }; },
    fluorosis(S) { const j = jaw({ gumY: -0.42, boneY: -0.8 }); S.add(j); const t = incisor(); t.position.y = 0.1; S.add(t);
      const streaks = [30, 54].map(y => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.035, 0.02), M('#ffffff', { transparent: true, emissive: '#ffffff', emissiveIntensity: 0.2 })); m.position.copy(P(60, y, 0.2)); m.position.y += 0.1; S.add(m); return m; });
      const spots = [[50, 44], [70, 70], [58, 84]].map(([x, y]) => { const m = sph(0.035, '#a47148', { transparent: true }); m.scale.z = 0.3; m.position.copy(P(x, y, 0.2)); m.position.y += 0.1; S.add(m); return m; });
      const dropG = sph(0.1, '#8ecae6', { transparent: true, opacity: 0.85 }); dropG.scale.y = 1.3; dropG.position.set(1.0, 0.6, 0.1); S.add(dropG);
      return tt => { const u = loop(tt, 9); streaks.forEach(m => m.material.opacity = seg(u, 0.05, 0.3) * (1 - seg(u, 0.9, 1))); spots.forEach(m => m.material.opacity = seg(u, 0.45, 0.6) * (1 - seg(u, 0.9, 1))); dropG.position.y = 0.6 + 0.04 * Math.sin(tt * 3); }; },
    cancer(S) { const tg = sph(1, '#e47e8d', { roughness: 0.7 }); tg.scale.set(1.1, 0.28, 0.85); S.add(tg);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.12, 12, 48, Math.PI), M('#b5485a')); lip.rotation.x = Math.PI / 2; lip.rotation.z = Math.PI; lip.position.y = -0.05; S.add(lip);
      const patch = sph(0.2, '#c1121f', { roughness: 0.9 }); patch.scale.set(1, 0.25, 0.7); patch.position.set(0.72, 0.18, 0.3); S.add(patch); const wht = sph(0.1, '#f1f1e6'); wht.scale.set(1, 0.25, 0.7); wht.position.set(0.76, 0.2, 0.33); S.add(wht);
      const r = ring('#ffb703'); r.rotation.x = Math.PI / 2; r.position.set(0.72, 0.24, 0.3); S.add(r);
      return tt => { const v = loop(tt, 2); r.scale.setScalar(0.15 + 0.3 * v); r.material.opacity = 1 - v; S.userData.badge = '📅 ' + [7, 14, 21][Math.floor(loop(tt, 6) * 3)]; }; },
    halitosis(S) { const tg = sph(1, '#e47e8d', { roughness: 0.7 }); tg.scale.set(1.1, 0.28, 0.85); S.add(tg);
      const coat = [[-0.3, -0.35], [0, -0.45], [0.3, -0.35], [-0.15, -0.2], [0.15, -0.2]].map(([x, z]) => { const m = sph(0.14, '#f0ead2', { roughness: 0.9 }); m.scale.y = 0.3; m.position.set(x, 0.22, z); S.add(m); return m; });
      [[-0.2, -0.3], [0.2, -0.35], [0, -0.2]].forEach(([x, z]) => { const b = bug(); b.position.set(x, 0.29, z); S.add(b); });
      const wisps = [0, 1, 2].map(i => { const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.08, 0.2, 0), new THREE.Vector3(-0.08, 0.4, 0), new THREE.Vector3(0.05, 0.6, 0)]);
        const m = new THREE.Mesh(new THREE.TubeGeometry(c, 24, 0.025, 8), M('#7cb342', { transparent: true })); m.position.set(-0.3 + i * 0.3, 0.3, -0.3); S.add(m); return m; });
      return tt => wisps.forEach((m, i) => { const v = loop(tt + i * 0.8, 2.4); m.position.y = 0.3 + v * 0.5; m.material.opacity = Math.sin(v * Math.PI) * 0.9; }); },
    // a healthy tooth in its gum and bone (the dentistry course's first topic)
    tooth(S) { base(S); return () => {}; },
    // ---------- treatments ----------
    filling(S) { const { t } = base(S), dec = flat(DEEP, '#5b3a1e', 0.01, { transparent: true }), hole = flat(DEEP, '#3a3a40', 0.009, { transparent: true }), fill = flat(DEEP, '#fdfcf6', 0.011, { transparent: true });
      t.add(dec, hole, fill); const drill = new THREE.Group(), bit = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.012, 0.3, 12), M('#b8c0cc', { metalness: 0.8, roughness: 0.25 })), hand = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.5, 20), M('#e6edf3', { metalness: 0.3 }));
      hand.position.y = 0.4; drill.add(bit, hand); drill.rotation.z = -0.25; S.add(drill);
      const light = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.6, 32, 1, true), M('#4d7cff', { transparent: true, opacity: 0.35, emissive: '#4d7cff', emissiveIntensity: 1, side: THREE.DoubleSide, depthWrite: false })); light.position.set(0, 0.85, 0.1); S.add(light);
      return tt => { const u = loop(tt, 10); dec.material.opacity = 1 - seg(u, 0.18, 0.4); hole.material.opacity = seg(u, 0.18, 0.3) * (1 - seg(u, 0.55, 0.6));
        fill.material.opacity = seg(u, 0.45, 0.62); fill.scale.y = 0.3 + 0.7 * seg(u, 0.45, 0.62); fill.position.y = (1 - fill.scale.y) * 0.0;
        const dIn = seg(u, 0.05, 0.18) * (1 - seg(u, 0.4, 0.48)); drill.position.set(0.05, 1.3 - 0.75 * dIn, FZ + 0.02); drill.visible = u < 0.5; bit.rotation.y = tt * 40;
        light.visible = u > 0.68 && u < 0.95; light.material.opacity = 0.25 + 0.15 * Math.sin(tt * 20); }; },
    rct(S) { const { t } = base(S), pm = t.userData.fPulp.material, acc = flat(CAV, '#3a3a40', 0.009, { transparent: true }); t.add(acc);
      const files = [-1, 1].map(s => { const f = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.9, 10), M('#8d99a8', { metalness: 0.7, roughness: 0.3 })), h = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 14), M(s < 0 ? '#f2c94c' : '#e63946'));
        h.position.y = -0.5; f.add(h); f.rotation.z = Math.PI + s * 0.12; t.add(f); return f; });
      return tt => { const u = loop(tt, 10); acc.material.opacity = seg(u, 0.02, 0.12);
        pm.color.set(COL.pulp).lerp(new THREE.Color('#fff4e8'), seg(u, 0.15, 0.5)).lerp(new THREE.Color('#f08a24'), seg(u, 0.6, 0.75)); pm.emissiveIntensity = 0;
        files.forEach((f, i) => { const on = u > 0.12 && u < 0.55; f.visible = on; f.position.copy(P(i ? 70 : 30, 70 + 30 * Math.abs(Math.sin(tt * 3 + i)), FZ + 0.03)); }); }; },
    extract(S) { const { j, t } = base(S), sock = flat(OUT, '#5e2a32', -0.003, { transparent: true }); sock.position.z = FZ - 0.004; S.add(sock);
      const forc = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.7, 0.07), M('#b8c0cc', { metalness: 0.8, roughness: 0.25 })); m.position.set(s * 0.55, 0.55, 0.2); m.rotation.z = -s * 0.25; S.add(m); return m; });
      return tt => { const u = loop(tt, 8), up = seg(u, 0.4, 0.8); t.rotation.z = u > 0.15 && u < 0.45 ? 0.06 * Math.sin(tt * 10) : 0; t.position.y = 1.2 * up;
        forc.forEach((f, i) => { f.position.y = 0.55 + 1.2 * up; f.position.x = (i ? 1 : -1) * (0.55 - 0.05 * seg(u, 0.05, 0.15)); }); sock.material.opacity = seg(u, 0.5, 0.8); t.visible = u < 0.95; }; },
    scaling(S) { const { j } = base(S), gm = j.userData.gum.material, tart = [-0.46, -0.38, 0.38, 0.46, -0.42, 0.42].map((x, i) => { const s = sph(0.035, '#b08968'); s.position.set(x, 0.0 + (i > 3 ? 0.05 : 0), FZ - 0.01 + (i % 2) * 0.03); S.add(s); return s; });
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.5, 10), M('#c0c7d2', { metalness: 0.8, roughness: 0.3 })); tip.rotation.z = Math.PI * 0.85; S.add(tip);
      return tt => { const u = loop(tt, 8), x = -0.6 + 1.2 * seg(u, 0.05, 0.6); tip.position.set(x, 0.2, FZ + 0.06); tip.visible = u < 0.65; tart.forEach(s => s.visible = u < 0.05 || s.position.x > x);
        gm.color.set('#d6334f').lerp(new THREE.Color(COL.gum), seg(u, 0.6, 0.95)); }; },
    crown(S) { const { t } = base(S), cap = t.userData.cap, en = t.userData.fEn, cr = new THREE.Mesh(extG(ENAM, 16, 12), M('#fdfbf5', { roughness: 0.2 })); cr.position.z = FZ - 0.105; S.add(cr);
      return tt => { const u = loop(tt, 9), prep = seg(u, 0.08, 0.35); cap.scale.set(1 - 0.1 * prep, 1 - 0.12 * prep, 1); cap.material.color.set(COL.enamel).lerp(new THREE.Color(COL.dentin), prep); en.material.color.set('#f4f7fb').lerp(new THREE.Color(COL.dentin), prep);
        const d = seg(u, 0.45, 0.75); cr.position.y = 1.0 * (1 - d); cr.visible = u > 0.4 && u < 0.97; }; },
    bridge(S) { const j = jaw({ w: 3 }); S.add(j); const L = tooth(), R = tooth(); [L, R].forEach((m, i) => { m.scale.setScalar(0.75); m.position.set(i ? 0.85 : -0.85, 0, FZ * 0.25); S.add(m); });
      const br = new THREE.Group(); [-0.85, 0, 0.85].forEach(x => { const c = new THREE.Mesh(extG(ENAM, 16, 12), M('#fdfbf5', { roughness: 0.2 })); c.scale.setScalar(0.8); c.position.set(x, -0.01, FZ - 0.084); br.add(c); }); S.add(br);
      return tt => { const u = loop(tt, 8), d = seg(u, 0.2, 0.6); br.position.y = 0.9 * (1 - d) - 0.03; br.visible = u > 0.1 && u < 0.97; }; },
    implant(S) { const j = jaw(); S.add(j); const scr = new THREE.Group(), core = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.07, 0.8, 24), M('#a9b4c2', { metalness: 0.9, roughness: 0.3 }));
      scr.add(core); for (let k = 0; k < 7; k++) { const th = new THREE.Mesh(new THREE.TorusGeometry(0.1 - k * 0.004, 0.018, 8, 24), M('#9aa6b4', { metalness: 0.9, roughness: 0.3 })); th.rotation.x = Math.PI / 2; th.position.y = 0.32 - k * 0.11; scr.add(th); }
      const ab = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.2, 20), M('#c9d2dc', { metalness: 0.8 })); const cr = new THREE.Mesh(extG(ENAM, 16, 12), M('#fdfbf5', { roughness: 0.2 })); cr.scale.setScalar(0.85); cr.position.z = FZ - 0.1; S.add(scr, ab, cr);
      return tt => { const u = loop(tt, 10), d = seg(u, 0.05, 0.45); scr.position.set(0, 0.9 - 1.42 * d, FZ - 0.03); scr.rotation.y = d < 1 ? tt * 6 : 0;
        ab.visible = u > 0.5; ab.position.set(0, 0.6 - 0.5 * seg(u, 0.5, 0.6), FZ - 0.03); cr.visible = u > 0.65 && u < 0.97; cr.position.set(0.06, 0.9 * (1 - seg(u, 0.65, 0.85)) + 0.02, FZ - 0.1); }; },
    ortho(S) { const g = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.4, 0.5), M(COL.gum)); g.position.y = 0.5; S.add(g);
      const xs = [-0.9, -0.54, -0.18, 0.18, 0.54, 0.9], off = [[0.05, 0.3], [-0.04, -0.35], [0.08, 0.25], [-0.06, -0.3], [0.03, 0.35], [-0.05, -0.2]];
      const T = xs.map(x => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.42, 6, 12), M('#fbf7ec', { roughness: 0.3 })); m.scale.z = 0.55; S.add(m); const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.05), M('#c0c7d2', { metalness: 0.8, roughness: 0.25 })); S.add(b); return { m, b, x }; });
      let wire = null; const wm = M('#9aa6b4', { metalness: 0.9, roughness: 0.2 });
      return tt => { const u = loop(tt, 8), s = 1 - seg(u, 0.1, 0.8) + seg(u, 0.93, 1);
        const pts = T.map(({ m, b, x }, i) => { m.position.set(x + off[i][0] * s, 0.05 + off[i][0] * s, 0.05); m.rotation.y = off[i][1] * s; b.position.set(m.position.x, 0.02 + off[i][0] * s, 0.18); b.rotation.y = m.rotation.y; return b.position.clone().add(new THREE.Vector3(0, 0, 0.03)); });
        if (wire) { S.remove(wire); wire.geometry.dispose(); } wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.012, 6), wm); S.add(wire); }; },
    sealant(S) { const { t } = base(S), fiss = flat(SPOT, '#4a2f17', 0.009), seal = flat(SPOT, '#fdfdfd', 0.011, { transparent: true, emissive: '#ffffff', emissiveIntensity: 0.2 }); t.add(fiss, seal);
      const sp = [0, 1, 2].map(() => sph(0.02, '#fff7b0', { emissive: '#fff7b0', emissiveIntensity: 1, transparent: true })); sp.forEach(s => S.add(s));
      return tt => { const u = loop(tt, 7); seal.material.opacity = seg(u, 0.15, 0.5) * (1 - seg(u, 0.92, 1)); sp.forEach((s, i) => { const k = loop(tt + i * 0.4, 1.2); s.position.set(-0.3 + i * 0.3, 0.75 + 0.1 * k, FZ + 0.05); s.material.opacity = u > 0.55 ? 1 - k : 0; }); }; },
    whiten(S) { const j = jaw({ gumY: -0.42, boneY: -0.8 }); S.add(j); const t = incisor('#e2c27a'); t.position.y = 0.1; S.add(t);
      const tray = new THREE.Mesh(extG(INC, 22, 13), M('#7fc8ff', { transparent: true, opacity: 0.3, roughness: 0.1, depthWrite: false })); tray.scale.setScalar(1.06); S.add(tray);
      const sp = [0, 1, 2].map(() => sph(0.02, '#ffffff', { emissive: '#ffffff', emissiveIntensity: 1, transparent: true })); sp.forEach(s => S.add(s));
      return tt => { const u = loop(tt, 9), w = seg(u, 0.25, 0.75) * (1 - seg(u, 0.93, 1)); t.userData.body.material.color.set('#e2c27a').lerp(new THREE.Color('#fbfbf6'), w);
        tray.visible = u > 0.1 && u < 0.8; tray.position.set(-0.03, 0.12 + 0.8 * (1 - seg(u, 0.1, 0.25)) + 0.8 * seg(u, 0.75, 0.8), 0.01);
        sp.forEach((s, i) => { const k = loop(tt + i * 0.5, 1.5); s.position.set(-0.2 + i * 0.25, 0.9 + 0.2 * k, 0.2); s.material.opacity = u > 0.78 ? 1 - k : 0; }); }; },
  };
  // ---------- the renderer, shared by all cards ----------
  let r; try { r = new THREE.WebGLRenderer({ antialias: (devicePixelRatio || 1) < 1.5, alpha: true }); } catch (e) { return null; }
  r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xffffff, 0xd8c4b0, 1.4)); const key = new THREE.DirectionalLight(0xfff4e8, 1.8); key.position.set(-2, 3, 4); scene.add(key);
  const fill2 = new THREE.DirectionalLight(0xffe6d6, 0.6); fill2.position.set(3, 1, 2); scene.add(fill2);
  const cam = new THREE.PerspectiveCamera(32, 1, 0.05, 50), ctl = new OrbitControls(cam, r.domElement); ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = 2; ctl.maxDistance = 9;
  ctl.minAzimuthAngle = -1.2; ctl.maxAzimuthAngle = 1.2; ctl.minPolarAngle = 0.4; ctl.maxPolarAngle = 2.0;
  const home = () => { cam.position.set(1.2, 0.6, 4.7); ctl.target.set(0, -0.1, 0); ctl.update(); };
  let root = null, upd = null, cur = '', el = null, vis = false, held = 0, t0 = performance.now();
  ctl.addEventListener('start', () => { held = 1; }); ctl.addEventListener('end', () => { held = performance.now(); });
  function set(id) { if (id === cur) return; cur = id; if (root) { scene.remove(root); root.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); }
    root = new THREE.Group(); upd = SC[id] ? SC[id](root) : null; scene.add(root); home(); t0 = performance.now(); root.updateMatrixWorld(true); }
  function resize() { if (!el) return; const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.target === el) vis = e.isIntersecting; })) : null;
  function mountIn(box, id) { if (el !== box) { if (io && el) io.unobserve(el); el = box; box.insertBefore(r.domElement, box.firstChild); vis = !io; if (io) io.observe(box); } set(id); resize(); }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function frame(now) { requestAnimationFrame(frame); if (!el || !vis || !el.isConnected || !root) return;
    const tt = (now - t0) / 1000; if (upd) upd(calm ? 2.5 : tt);
    if (!held || (held > 1 && now - held > 4000)) { held = 0; root.rotation.y = 0.35 * Math.sin(tt * 0.35); }   // a slow sway until the student turns it
    const bd = el.querySelector('.bdg'); if (bd) { bd.textContent = root.userData.badge || ''; bd.hidden = !root.userData.badge; }
    el.style.background = root.userData.bg || ''; ctl.update(); r.render(scene, cam); }
  requestAnimationFrame(frame); addEventListener('resize', resize);
  return { mountIn, resize, set, ids: Object.keys(SC), get cur() { return cur; }, get el() { return el; }, canvas: r.domElement };
}
