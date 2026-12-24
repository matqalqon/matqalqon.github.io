// The 3D cells of the "Cell architecture" section (app/bio/cells.html; text in content/bio/cells.py). Five scenes built in
// code: a plant cell, an animal cell, a white blood cell (neutrophil, eating a bacterium), a neuron (an impulse jumping node to
// node) and DNA (a turning double helix with a replication fork). The owner's video: glossy, cut open, the cell large in the
// centre, leader-line labels on both sides, slow turning and gentle movement.
// window.MQCELLS(THREE, OrbitControls, RoomEnvironment) -> mount(el, {lab, onPick}) -> {show(id), pick(key), resize()}.
window.MQCELLS = function (THREE, OrbitControls, RoomEnvironment) {
  const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const seg = (u, a, b) => Math.min(1, Math.max(0, (u - a) / (b - a))), ease = u => u * u * (3 - 2 * u), loop = (t, p) => (t % p) / p;
  // the knife: two planes in world space take out the quarter that faces the viewer (x > 0 and z > 0), on the shells only
  const CUT = [new THREE.Plane(V3(-1, 0, 0), 0), new THREE.Plane(V3(0, 0, -1), 0)];
  const G = (c, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color: c, roughness: 0.28, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.18, sheen: 0.4, sheenColor: new THREE.Color('#ffffff') }, o));
  const shell = (c, o = {}) => G(c, Object.assign({ side: THREE.DoubleSide, clippingPlanes: CUT, clipIntersection: true, clipShadows: true }, o));
  const glass = (c, op, o = {}) => G(c, Object.assign({ transparent: true, opacity: op, depthWrite: false }, o));
  const mesh = (g, m) => { const x = new THREE.Mesh(g, m); x.castShadow = true; x.receiveShadow = true; return x; };
  const sph = (r, m, n = 32) => mesh(new THREE.SphereGeometry(r, n, Math.max(8, n * 0.6 | 0)), m);
  const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
  const tube = (pts, r, m, n = 48, rs = 10) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, r, rs), m);
  const cap = (r, l, m) => mesh(new THREE.CapsuleGeometry(r, l, 8, 20), m);
  // a lumpy sphere (organelles and blood cells are never perfect balls)
  const lumpy = (r, m, amp = 0.06, f = 3, n = 64) => { const g = new THREE.SphereGeometry(r, n, n * 0.6 | 0), p = g.attributes.position, s = rnd() * 10;
    for (let i = 0; i < p.count; i++) { const v = V3(p.getX(i), p.getY(i), p.getZ(i)), k = 1 + amp * (Math.sin(v.x * f / r + s) * Math.sin(v.y * f / r + 2 * s) + 0.6 * Math.sin(v.z * f * 1.7 / r + s)); v.multiplyScalar(k); p.setXYZ(i, v.x, v.y, v.z); }
    g.computeVertexNormals(); return mesh(g, m); };
  const mito = (len, col = '#f08a3c') => { const g = new THREE.Group(); g.add(cap(0.11, len, glass(col, 0.55, { side: THREE.DoubleSide })));
    const pts = []; for (let k = 0; k <= 22; k++) pts.push(V3(0.07 * Math.sin(k * 1.7), -len / 2 - 0.05 + k * (len + 0.1) / 22, 0.03 * Math.cos(k * 1.7))); g.add(tube(pts, 0.018, G('#c4501a'), 90, 6)); return g; };
  const golgi = (col = '#f4c542') => { const g = new THREE.Group(); for (let i = 0; i < 5; i++) { const d = mesh(new THREE.TorusGeometry(0.32 - i * 0.025, 0.04, 10, 40, Math.PI * 0.85), G(col)); d.position.y = i * 0.085; d.rotation.x = Math.PI / 2; d.rotation.z = Math.PI * 0.075; d.scale.z = 0.7; g.add(d); }
    for (let i = 0; i < 5; i++) g.add(at(sph(0.035, G(col), 12), 0.35 * Math.cos(i * 0.5 - 1), i * 0.07, 0.25 * Math.sin(i * 0.5 - 1))); return g; };
  const chloro = () => { const c = new THREE.Group(), lens = sph(1, glass('#4caf50', 0.75), 28); lens.scale.set(0.28, 0.12, 0.17); c.add(lens);
    const gm = G('#1b5e20', { roughness: 0.4 }); for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) { const d = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.011, 16), gm); d.position.set(-0.17 + k * 0.11, -0.025 + j * 0.016, (k % 2 - 0.5) * 0.05); c.add(d); } return c; };
  const er = (R0, n, col, ribos) => { const g = new THREE.Group(), m = G(col); for (let i = 0; i < n; i++) { const pts = [], r = R0 + i * 0.1; for (let k = 0; k <= 30; k++) { const a = -1.4 + k * 0.095; pts.push(V3(Math.cos(a) * r, Math.sin(a) * r, 0.08 * Math.sin(k * 0.8 + i))); }
      g.add(tube(pts, 0.03, m, 90, 8)); if (ribos) pts.forEach((q, k) => { if (k % 2 === 0) g.add(at(sph(0.018, G('#7a2a4f'), 8), q.x * 1.03, q.y * 1.03, q.z + 0.03)); }); } return g; };

  // ---------------------------------------------------------------- the scenes: S(root, P) -> update(t); P(key, object) marks a part
  const SC = {
    plant(S, P) {
      const W = 3.6, H = 2.4, D = 2.4, box = (w, h, d, r) => { const g = new THREE.BoxGeometry(w, h, d, 24, 16, 16), p = g.attributes.position;
        for (let i = 0; i < p.count; i++) { const v = V3(p.getX(i), p.getY(i), p.getZ(i)), c = V3(Math.max(-w / 2 + r, Math.min(w / 2 - r, v.x)), Math.max(-h / 2 + r, Math.min(h / 2 - r, v.y)), Math.max(-d / 2 + r, Math.min(d / 2 - r, v.z)));
          const n = v.clone().sub(c); if (n.length() > 1e-6) n.setLength(r); v.copy(c.add(n)); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };
      const wall = mesh(box(W, H, D, 0.4), shell('#7cc76a', { roughness: 0.45 })); S.add(wall); P('wall', wall);
      const memb = mesh(box(W - 0.16, H - 0.16, D - 0.16, 0.34), shell('#eaf7d8', { roughness: 0.2 })); S.add(memb); P('memb', memb);
      const vac = lumpy(1, glass('#8fd0f7', 0.55, { roughness: 0.05 }), 0.04, 2); vac.scale.set(1.2, 0.72, 0.75); at(vac, 0.35, -0.05, -0.1); S.add(vac); P('vac', vac);
      const nuc = new THREE.Group(); at(nuc, -1.0, 0.35, 0.2); S.add(nuc);
      const env = sph(0.48, shell('#9a7cc9', { roughness: 0.3 }), 48); nuc.add(env); nuc.add(at(sph(0.17, G('#4b2a7a'), 24), 0.05, 0.04, 0.05)); P('nuc', env);
      for (let i = 0; i < 6; i++) { const pts = []; for (let k = 0; k < 6; k++) pts.push(V3((rnd() - 0.5) * 0.6, (rnd() - 0.5) * 0.6, (rnd() - 0.5) * 0.6)); nuc.add(tube(pts, 0.012, G('#7b5bb0'), 40, 6)); }
      const chl = []; for (let i = 0; i < 14; i++) { const c = chloro(), a = i / 14 * Math.PI * 2; c.position.set(1.45 * Math.cos(a), 0.88 * Math.sin(a), -0.8 + (i % 3) * 0.8); c.rotation.set(rnd() * 3, rnd() * 3, 0); S.add(c); chl.push({ c, a, z: c.position.z }); } P('chl', chl[1].c);
      const mt = []; for (let i = 0; i < 5; i++) { const m = mito(0.3); m.position.set(-0.5 + i * 0.45, -0.85, 0.6 - (i % 2) * 0.9); m.rotation.set(rnd() * 3, 0, rnd() * 3); S.add(m); mt.push(m); } P('mito', mt[2]);
      const e = er(0.62, 3, '#ec8fb5', true); at(e, -1.0, 0.35, 0.2); S.add(e); P('er', e);
      const gl = golgi(); at(gl, -0.4, -0.55, 0.75); gl.rotation.z = 0.4; S.add(gl); P('golgi', gl);
      return t => { chl.forEach(o => { const a = o.a + t * 0.12; o.c.position.set(1.45 * Math.cos(a), 0.88 * Math.sin(a), o.z); });
        vac.scale.x = 1.2 + 0.015 * Math.sin(t * 0.8); nuc.rotation.y = t * 0.1; };
    },
    animal(S, P) {
      const memb = lumpy(1.75, shell('#f6a9bd', { roughness: 0.22, sheenColor: new THREE.Color('#ffd6e2') }), 0.035, 2.2, 96); memb.scale.set(1.08, 0.88, 0.95); S.add(memb); P('memb', memb);
      S.add(lumpy(1.71, glass('#fde3ea', 0.12, { side: THREE.BackSide }), 0.035, 2.2, 64));
      const nuc = new THREE.Group(); at(nuc, -0.25, 0.1, -0.05); S.add(nuc);
      const env = sph(0.62, shell('#8e5fc6', { roughness: 0.25 }), 64), env2 = sph(0.57, shell('#b493e0', { roughness: 0.3 }), 48); nuc.add(env, env2); P('nuc', env);
      for (let i = 0; i < 60; i++) { const ph = Math.acos(1 - 2 * (i + 0.5) / 60), th = Math.PI * (1 + Math.sqrt(5)) * i, n = V3(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th));
        const d = mesh(new THREE.TorusGeometry(0.028, 0.01, 6, 14), G('#4b2a7a')); d.position.copy(n.multiplyScalar(0.625)); d.lookAt(0, 0, 0); d.material.clippingPlanes = CUT; d.material.clipIntersection = true; nuc.add(d); }
      const nucl = sph(0.2, G('#3d1f66', { roughness: 0.5 }), 24); at(nucl, 0.1, 0.05, 0.1); nuc.add(nucl); P('nucl', nucl);
      for (let i = 0; i < 8; i++) { const pts = []; for (let k = 0; k < 6; k++) pts.push(V3((rnd() - 0.5) * 0.8, (rnd() - 0.5) * 0.8, (rnd() - 0.5) * 0.8)); nuc.add(tube(pts, 0.014, G('#6d45a8'), 40, 6)); }
      const e = er(0.78, 4, '#e88fb0', true); at(e, -0.25, 0.1, -0.05); e.rotation.z = 0.3; S.add(e); P('rer', e);
      const e2 = er(0.85, 2, '#f2b6cb', false); at(e2, -0.25, 0.1, -0.05); e2.rotation.z = Math.PI + 0.4; S.add(e2);
      const gl = golgi(); at(gl, 0.95, -0.45, 0.35); gl.rotation.set(0.3, 0, -0.6); S.add(gl); P('golgi', gl);
      const mt = []; [[1.0, 0.6, 0.3], [-1.2, -0.6, 0.4], [0.3, -0.95, -0.4], [-0.9, 0.85, -0.3], [1.3, 0.05, -0.5], [0.6, 0.95, 0.6]].forEach(([x, y, z], i) => { const m = mito(0.42); at(m, x, y, z); m.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); S.add(m); mt.push(m); }); P('mito', mt[0]);
      const ly = []; for (let i = 0; i < 7; i++) { const l = sph(0.1 + rnd() * 0.05, G('#9b5de5', { roughness: 0.2 }), 20); const a = rnd() * 6.3; at(l, 1.15 * Math.cos(a), 0.7 * Math.sin(a), (rnd() - 0.5) * 1.2); S.add(l); ly.push({ l, a, o: rnd() }); } P('lyso', ly[0].l);
      const cen = new THREE.Group(), cm = G('#2a9d8f'); const c1 = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.26, 9), cm), c2 = c1.clone(); c2.rotation.z = Math.PI / 2; c2.position.x = 0.12; cen.add(c1, c2); at(cen, 0.6, 0.35, 0.95); S.add(cen); P('centr', cen);
      const ves = []; for (let i = 0; i < 10; i++) { const v = sph(0.045, glass('#ffd166', 0.85), 12); S.add(v); ves.push({ v, o: i / 10 }); }
      return t => { memb.rotation.y = 0.05 * Math.sin(t * 0.4); nuc.rotation.y = t * 0.08;
        ly.forEach(o => { const a = o.a + t * 0.08; o.l.position.x = 1.15 * Math.cos(a); o.l.position.y = 0.7 * Math.sin(a); });
        // vesicles bud from the Golgi and travel to the membrane
        ves.forEach(o => { const u = loop(t * 0.12 + o.o, 1), a = o.o * 6.283; o.v.position.set(0.95 + 0.75 * u * Math.cos(a), -0.45 + 0.45 * u * Math.sin(a) + 0.2 * u, 0.35 + 0.6 * u); o.v.visible = u < 0.95; }); };
    },
    wbc(S, P) {
      const memb = lumpy(1.55, shell('#e9e1f7', { roughness: 0.32, sheenColor: new THREE.Color('#f4eeff') }), 0.07, 5, 128); S.add(memb); P('memb', memb);
      S.add(lumpy(1.5, glass('#f3efff', 0.15, { side: THREE.BackSide }), 0.06, 5, 64));
      const lobes = new THREE.Group(); S.add(lobes); const lm = G('#6a3fb0', { roughness: 0.3 });
      [[-0.55, 0.3, 0], [0.0, 0.5, 0.1], [0.55, 0.25, -0.05], [0.25, -0.35, 0.05]].forEach(([x, y, z], i, a) => { const l = lumpy(0.36, lm, 0.08, 3); at(l, x, y, z); lobes.add(l); if (i) lobes.add(tube([V3(...a[i - 1]), V3(x, y, z)], 0.1, lm, 12, 10)); }); P('lobes', lobes.children[0]);
      const gm = [G('#f2a1c4'), G('#c79bf0'), G('#f6c1d9')]; const gr = []; for (let i = 0; i < 140; i++) { const r = 0.5 + rnd() * 0.9, ph = Math.acos(2 * rnd() - 1), th = rnd() * 6.283;
        const g = sph(0.035 + rnd() * 0.02, gm[i % 3], 10); g.position.set(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.9, r * Math.sin(ph) * Math.sin(th)); S.add(g); gr.push(g); } P('gran', gr[5]);
      // phagocytosis: a rod bacterium drifts in, two pseudopods reach around it, it is pulled into a vesicle and digested
      const bact = new THREE.Group(); bact.add(cap(0.13, 0.42, G('#4fae7e', { roughness: 0.35 }))); for (let k = 0; k < 3; k++) { const pts = []; for (let j = 0; j <= 10; j++) pts.push(V3(0.05 * Math.sin(j + k), -0.34 - j * 0.04, 0.05 * Math.cos(j * 1.3 + k))); bact.add(tube(pts, 0.008, G('#2f7d55'), 30, 5)); }
      bact.rotation.z = 1.2; S.add(bact); P('bact', bact);
      const pm = G('#e4d9f5', { roughness: 0.3 }), pods = [-1, 1].map(s => { const p = cap(0.2, 0.7, pm); S.add(p); return { p, s }; }); P('pseudo', pods[0].p);
      const vac = sph(0.28, glass('#c9b8ef', 0.45), 24); S.add(vac);
      const B0 = V3(3.0, 0.9, 0.8), B1 = V3(1.95, 0.55, 0.6), B2 = V3(0.95, 0.35, 0.45);
      return t => { const u = loop(t, 14), app = ease(seg(u, 0, 0.3)), wrap = ease(seg(u, 0.25, 0.5)), pull = ease(seg(u, 0.5, 0.75)), dig = seg(u, 0.75, 0.98);
        bact.position.copy(B0).lerp(B1, app).lerp(B2, pull); bact.scale.setScalar(1 - 0.85 * dig); bact.visible = dig < 0.98; bact.rotation.y = t * 0.6;
        pods.forEach(({ p, s }) => { const ang = s * (0.55 - 0.45 * wrap), r = 1.5 + 0.35 * wrap * (1 - pull); p.position.set(r * Math.cos(ang) * 0.95 + 0.2 * wrap, 0.5 + r * Math.sin(ang) * 0.5, 0.55); p.rotation.z = Math.PI / 2 + ang * (1 + wrap); p.scale.set(1, 0.4 + 0.9 * wrap * (1 - pull), 1); p.visible = wrap > 0.02 && pull < 0.98; });
        vac.position.copy(bact.position); vac.visible = pull > 0.2; vac.scale.setScalar(0.5 + 0.6 * pull - 0.4 * dig);
        memb.rotation.y = 0.08 * Math.sin(t * 0.3); memb.scale.set(1 + 0.02 * Math.sin(t * 0.9), 1 - 0.015 * Math.sin(t * 0.9), 1); lobes.rotation.y = 0.2 * Math.sin(t * 0.25); };
    },
    neuron(S, P) {
      const g = new THREE.Group(); g.position.x = -0.6; S.add(g);
      const soma = lumpy(0.75, shell('#f3a64a', { roughness: 0.3 }), 0.12, 2.5, 96); g.add(soma); P('soma', soma);
      const nuc = sph(0.3, G('#7b4fbf', { roughness: 0.3 }), 32); at(nuc, -0.05, 0.05, 0); g.add(nuc); g.add(at(sph(0.11, G('#3d1f66'), 16), 0.05, 0.08, 0.12)); P('nuc', nuc);
      // dendrites: branching tapering tubes all round the cell body except the axon side
      const dm = G('#f0b463', { roughness: 0.32 }); let dend0 = null;
      const branch = (p0, dir, len, r, depth) => { const p1 = p0.clone().addScaledVector(dir, len), mid = p0.clone().lerp(p1, 0.5).add(V3((rnd() - 0.5) * 0.15, (rnd() - 0.5) * 0.15, (rnd() - 0.5) * 0.15));
        const tb = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p0, mid, p1]), 16, r, 8), dm); g.add(tb); if (!dend0) dend0 = tb;
        if (depth > 0) for (let k = 0; k < 2; k++) { const d2 = dir.clone().add(V3((rnd() - 0.5) * 0.9, (rnd() - 0.5) * 0.9, (rnd() - 0.5) * 0.9)).normalize(); branch(p1, d2, len * 0.7, r * 0.62, depth - 1); } };
      for (let i = 0; i < 7; i++) { const a = Math.PI * 0.55 + i / 6 * Math.PI * 0.9, d = V3(Math.cos(a), Math.sin(a) * 0.9, (rnd() - 0.5) * 0.8).normalize(); branch(d.clone().multiplyScalar(0.6), d, 0.75, 0.085, 3); } P('dend', dend0);
      // the axon: hillock, then myelin segments with nodes of Ranvier between them, then terminals
      const ax0 = 0.7, segL = 0.62, gap = 0.1, n = 6, axM = G('#f0b463', { roughness: 0.3 }), my = [], nodes = [];
      const hill = at(mesh(new THREE.CylinderGeometry(0.06, 0.16, 0.3, 16), axM), ax0 + 0.05, 0, 0); hill.rotation.z = Math.PI / 2; g.add(hill);
      const axon = mesh(new THREE.CylinderGeometry(0.055, 0.055, n * (segL + gap) + 0.2, 16), axM); axon.rotation.z = Math.PI / 2; axon.position.x = ax0 + 0.2 + (n * (segL + gap)) / 2; g.add(axon); P('axon', axon);
      const myM = G('#fbfbf7', { roughness: 0.18, emissive: '#5ec8ff', emissiveIntensity: 0 });
      for (let i = 0; i < n; i++) { const x = ax0 + 0.3 + i * (segL + gap) + segL / 2, m = cap(0.14, segL - 0.2, myM.clone()); m.rotation.z = Math.PI / 2; m.position.x = x; g.add(m); my.push(m); nodes.push(x + segL / 2 + gap / 2); }
      P('myel', my[1]); const nd = new THREE.Object3D(); nd.position.x = nodes[1]; g.add(nd); P('node', nd);
      const xe = ax0 + 0.3 + n * (segL + gap), tm = G('#f2a541'), terms = [];
      for (let k = 0; k < 4; k++) { const a = (k - 1.5) * 0.45, p1 = V3(xe + 0.55 * Math.cos(a), 0.55 * Math.sin(a), (k % 2 - 0.5) * 0.3); g.add(tube([V3(xe, 0, 0), V3(xe + 0.25, 0.25 * Math.sin(a), 0), p1], 0.035, tm, 16, 8)); const b = sph(0.1, G('#ef8a2a', { emissive: '#ffd166', emissiveIntensity: 0 }), 16); b.position.copy(p1); g.add(b); terms.push(b); } P('term', terms[1]);
      const imp = sph(0.12, G('#5ec8ff', { emissive: '#5ec8ff', emissiveIntensity: 1.4, transparent: true, opacity: 0.9 }), 16); g.add(imp);
      S.userData.fit = 1.12; S.userData.view = [0.12, 0.3, 1];
      // the impulse: it starts at the hillock and jumps node to node (saltatory conduction), then the terminals light up
      return t => { const u = loop(t, 5), stops = [ax0 + 0.15, ...nodes.slice(0, n - 1), xe], k = u * (stops.length + 1); const i = Math.min(stops.length - 1, Math.floor(k)), f = k - Math.floor(k);
        const x = i + 1 < stops.length ? stops[i] + (stops[i + 1] - stops[i]) * ease(Math.min(1, f * 3)) : stops[stops.length - 1]; imp.position.set(x, 0, 0); imp.visible = k < stops.length;
        my.forEach((m, j) => m.material.emissiveIntensity = Math.max(0, 0.6 - 0.6 * Math.abs(j - (i - 0.5)))); terms.forEach(b => b.material.emissiveIntensity = k >= stops.length - 1 ? 0.9 * (1 - (k - stops.length + 1) / 2) : 0);
        soma.scale.setScalar(1 + 0.01 * Math.sin(t * 1.5)); };
    },
    dna(S, P) {
      const g = new THREE.Group(); S.add(g); const N = 26, R = 0.75, rise = 0.17, tw = 2 * Math.PI / 10.5, y0 = -N * rise / 2;
      const col = { A: '#e63946', T: '#f4c430', G: '#2a9d8f', C: '#3d7cc9' }, mats = {}; Object.keys(col).forEach(k => mats[k] = G(col[k], { roughness: 0.25 }));
      const bb = [G('#f6f1ea', { roughness: 0.2 }), G('#ffd8c2', { roughness: 0.2 })], phos = G('#ff9f43');
      const seq = 'ATGCGTACCGATTGCAAGTCGGATCC', FORK = 6, rails = [[], []], pairs = [], open = [];
      for (let i = 0; i < N; i++) { const y = y0 + i * rise, a = i * tw, b = seq[i], c = { A: 'T', T: 'A', G: 'C', C: 'G' }[b];
        const p0 = V3(R * Math.cos(a), y, R * Math.sin(a)), p1 = V3(R * Math.cos(a + Math.PI * 0.8), y, R * Math.sin(a + Math.PI * 0.8)); rails[0].push(p0); rails[1].push(p1);
        const grp = new THREE.Group(); g.add(grp); const mid = p0.clone().lerp(p1, 0.5), L = p0.distanceTo(p1) / 2;
        [[p0, b], [p1, c]].forEach(([p, base]) => { const cy = mesh(new THREE.CylinderGeometry(0.065, 0.065, L, 12), mats[base]); cy.position.copy(p.clone().lerp(mid, 0.5)); cy.quaternion.setFromUnitVectors(V3(0, 1, 0), mid.clone().sub(p).normalize()); grp.add(cy);
          grp.add(at(sph(0.075, phos, 12), p.x, p.y, p.z)); });
        pairs.push({ grp, b, i, p0, p1 }); if (i >= N - FORK) open.push(pairs[i]); }
      const K0 = N - FORK - 1, rail = [0, 1].map(s => { const m = tube(rails[s].slice(0, K0 + 1), 0.07, bb[s], K0 * 8, 12); g.add(m); return m; });
      const forkR = [0, 1].map(s => { const m = tube(rails[s].slice(K0), 0.07, bb[s], FORK * 8, 12); g.add(m); return m; });
      P('back', rail[0]); P('at', pairs.find(p => p.b === 'A' && p.i > 3 && p.i < N - FORK).grp); P('gc', pairs.find(p => p.b === 'G' && p.i > 8 && p.i < N - FORK).grp);
      const turnA = new THREE.Object3D(); turnA.position.set(-R - 0.1, y0 + 10.5 * rise * 0.5, 0); g.add(turnA); P('turn', turnA);
      const forkA = new THREE.Object3D(); forkA.position.set(0, y0 + (N - 3) * rise, 0); g.add(forkA); P('fork', forkA);
      S.userData.fit = 1.0;
      // the top of the helix opens like a zip (the replication fork) and closes again; the whole helix turns slowly
      return t => { g.rotation.y = t * 0.35; const o = 0.5 - 0.5 * Math.cos(t * 0.6);
        const off = [[V3()], [V3()]];
        open.forEach((p, j) => { const k = Math.max(0, o * (0.4 + j * 0.2)); [p.p0, p.p1].forEach((side, s) => { off[s].push(V3(side.x, 0, side.z).normalize().multiplyScalar(0.5 * k)); });
          p.grp.children.forEach((c, ci) => { const s = ci < 2 ? 0 : 1; if (!c.userData.home) c.userData.home = c.position.clone(); c.position.copy(c.userData.home).add(off[s][j + 1]); }); });
        forkR.forEach((m, s) => { m.geometry.dispose(); m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rails[s].slice(K0).map((q, i) => q.clone().add(off[s][i]))), FORK * 8, 0.07, 12); }); };
    },
  };

  return function mount(el, opt = {}) {
    let r; try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return null; }
    r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.0;
    r.localClippingEnabled = true; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    const scene = new THREE.Scene(); scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.75;
    scene.add(new THREE.HemisphereLight(0xffffff, 0xf2d6dc, 0.9)); const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-3, 5, 4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); scene.add(key);
    const rim = new THREE.DirectionalLight(0xffe4ec, 0.8); rim.position.set(4, 1, -4); scene.add(rim);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 64), new THREE.ShadowMaterial({ opacity: 0.12 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -2.1; floor.receiveShadow = true; scene.add(floor);
    const cam = new THREE.PerspectiveCamera(32, 1, 0.05, 80), ctl = new OrbitControls(cam, r.domElement);
    ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = 3; ctl.maxDistance = 14; ctl.minPolarAngle = 0.25; ctl.maxPolarAngle = Math.PI * 0.62;
    el.appendChild(r.domElement); r.domElement.className = 'c3';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'lead'); el.appendChild(svg);
    const box = document.createElement('div'); box.className = 'labs'; el.appendChild(box);
    let root = null, upd = null, parts = [], sel = '', t0 = performance.now(), cur = '';
    const glow = (o, k) => o.traverse(x => { if (x.isMesh && x.material && x.material.emissive) { if (!x.userData.em) { x.material = x.material.clone(); x.userData.em = x.material.emissive.clone(); x.userData.ei = x.material.emissiveIntensity; }
      x.material.emissive.set(k ? '#ff4d8d' : x.userData.em); x.material.emissiveIntensity = k ? 0.35 : x.userData.ei; } });
    function show(id) { if (root) { scene.remove(root); root.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } seed = 7;
      root = new THREE.Group(); scene.add(root); parts = []; sel = ''; cur = id; const Pf = (k, o) => parts.push({ k, o });
      upd = SC[id] ? SC[id](root, Pf) : null; root.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(root), c = b.getCenter(V3()), s = b.getSize(V3()), rad = Math.max(s.x, s.y * 1.25, s.z) * 0.62 * (root.userData.fit || 1);
      root.position.sub(c); const d = rad / Math.tan(cam.fov * Math.PI / 360) * 1.05, vw = V3(...(root.userData.view || [0.55, 0.32, 0.78])).normalize(); cam.position.copy(vw.multiplyScalar(d)); ctl.target.set(0, 0, 0); ctl.update();
      ctl.minDistance = d * 0.45; ctl.maxDistance = d * 1.8; floor.position.y = -s.y / 2 - 0.15;
      box.innerHTML = parts.map(p => `<button class="lb" data-k="${p.k}"><i></i><span></span></button>`).join(''); relabel(); t0 = performance.now();
      if (opt.onThumbs) opt.onThumbs(id, thumbs()); }
    // a small picture of each structure alone (the card's list): every other mesh hidden, the camera framed on the part
    function thumbs() { const out = {}, tc = new THREE.PerspectiveCamera(30, 1, 0.01, 60), sz = new THREE.Vector2(); r.getSize(sz); r.setSize(112, 112, false); floor.visible = false;
      const all = []; root.traverse(o => { if (o.isMesh || o.isPoints) all.push([o, o.visible]); });
      parts.forEach(p => { all.forEach(([o]) => o.visible = false); let any = false; p.o.traverse(o => { if (o.isMesh) { o.visible = true; any = true; } });
        if (any) { const b = new THREE.Box3().setFromObject(p.o), c = b.getCenter(V3()), rad = Math.max(0.05, b.getSize(V3()).length() / 2);
          tc.position.copy(c).add(V3(0.5, 0.45, 1).normalize().multiplyScalar(rad / Math.tan(15 * Math.PI / 180) * 1.05)); tc.near = rad * 0.05; tc.far = rad * 12; tc.lookAt(c); tc.updateProjectionMatrix();
          try { r.render(scene, tc); out[p.k] = r.domElement.toDataURL('image/png'); } catch (e) {} } });
      all.forEach(([o, v]) => o.visible = v); floor.visible = true; r.setSize(sz.x, sz.y, false); return out; }
    function relabel() { box.querySelectorAll('.lb').forEach(b => b.querySelector('span').textContent = opt.lab ? opt.lab(cur, b.dataset.k) : b.dataset.k); }
    function pick(k) { sel = sel === k ? '' : k; parts.forEach(p => glow(p.o, p.k === sel)); box.querySelectorAll('.lb').forEach(b => b.classList.toggle('on', b.dataset.k === sel)); }
    box.addEventListener('click', e => { const b = e.target.closest('.lb'); if (!b) return; pick(b.dataset.k); if (opt.onPick) opt.onPick(sel); });
    function resize() { const w = el.clientWidth || 1, h = el.clientHeight || 1; r.setSize(w, h, false); r.domElement.style.width = w + 'px'; r.domElement.style.height = h + 'px'; cam.aspect = w / h; cam.updateProjectionMatrix(); svg.setAttribute('viewBox', `0 0 ${w} ${h}`); }
    new ResizeObserver(resize).observe(el); resize();
    // leader lines: each label sits in a column on the side its part is on, the columns spread so no two labels overlap
    const pv = V3();
    function lead() { const w = el.clientWidth, h = el.clientHeight, L = [], R = [], els = box.querySelectorAll('.lb'), narrow = w < 560;
      parts.forEach((p, i) => { p.o.getWorldPosition(pv); pv.project(cam); const x = (pv.x * 0.5 + 0.5) * w, y = (-pv.y * 0.5 + 0.5) * h; (x < w / 2 ? L : R).push({ i, x, y, e: els[i] }); });
      let path = '';
      [[L, 0], [R, 1]].forEach(([arr, side]) => { arr.sort((a, b) => (a.y + (side ? -0.35 : 0.35) * a.x) - (b.y + (side ? -0.35 : 0.35) * b.x)); /* parts on one line: the outermost gets the top label, so leaders do not cross */ const gapY = narrow ? 30 : 38; let yy = 40;
        arr.forEach(o => { o.ly = Math.max(o.y, yy); yy = o.ly + gapY; }); const over = yy - gapY - (h - 30); if (over > 0) arr.forEach(o => o.ly -= over);
        arr.forEach(o => { const e = o.e, ew = e.offsetWidth, eh = e.offsetHeight, lx = side ? w - ew - (narrow ? 6 : 18) : (narrow ? 6 : 18);
          e.style.transform = `translate(${lx}px,${o.ly - eh / 2}px)`; const ax = side ? lx - 4 : lx + ew + 4, bx = side ? Math.min(ax - 14, o.x + 30) : Math.max(ax + 14, o.x - 30);
          path += `M${ax},${o.ly}L${bx},${o.ly}L${o.x},${o.y}`; e.dataset.dot = `${o.x},${o.y}`; }); });
      svg.innerHTML = `<path d="${path}"/>` + [...els].map(e => { const [x, y] = (e.dataset.dot || '0,0').split(','); return `<circle cx="${x}" cy="${y}" r="4"/>`; }).join(''); }
    const still = matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    (function frame() { requestAnimationFrame(frame); if (!el.isConnected || !root) return; const t = (performance.now() - t0) / 1000;
      if (upd) upd(still ? 0 : t); if (!still) root.rotation.y = 0.35 * Math.sin(t * 0.18); ctl.update(); r.render(scene, cam); lead(); })();
    return { show, pick, resize, relabel, get cur() { return cur; }, get parts() { return parts.map(p => p.k); }, canvas: r.domElement };
  };
};
