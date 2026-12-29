  // ================================================================================================ electricity and magnetism (semester 1, M13-M18)
  // a charge sign (+ or −) as a little sprite-free mesh: two crossed bars or one
  function signMesh(C, s, col, k = 1) { const { THREE } = C; const g = new THREE.Group(); const m = new THREE.MeshBasicMaterial({ color: col });
    const a = new THREE.Mesh(new THREE.BoxGeometry(.32 * k, .07 * k, .07 * k), m); g.add(a); if (s > 0) { const b = new THREE.Mesh(new THREE.BoxGeometry(.07 * k, .07 * k, .32 * k), m); g.add(b); } return g; }
  // field lines of point charges in the plane y = Y (xz): trace E from each positive charge (or from far away for negative ones)
  function fieldLines(C, Q, Y, opts = {}) {
    const { V3 } = C; const E = (x, z) => { let ex = 0, ez = 0; for (const q of Q) { const dx = x - q.x, dz = z - q.z, r2 = dx * dx + dz * dz + 1e-4, r3 = r2 * Math.sqrt(r2); ex += q.q * dx / r3; ez += q.q * dz / r3; } return [ex, ez]; };
    const lines = [], n = opts.n || 12, B = opts.box || [-5, 5, -4, 4];
    for (const q of Q) { const sgn = Math.sign(q.q); for (let k = 0; k < n; k++) { const a = (k + .5) / n * Math.PI * 2; let x = q.x + Math.cos(a) * .42, z = q.z + Math.sin(a) * .42; const pts = [V3(x, Y, z)];
      for (let i = 0; i < 600; i++) { const [ex, ez] = E(x, z), L = Math.hypot(ex, ez) || 1; x += sgn * ex / L * .06; z += sgn * ez / L * .06; if (i % 2) pts.push(V3(x, Y, z));
        if (x < B[0] || x > B[1] || z < B[2] || z > B[3]) break; if (Q.some(o => o !== q && Math.hypot(x - o.x, z - o.z) < .4)) break; }
      if (sgn < 0) pts.reverse(); if (pts.length > 3 && (sgn > 0 || !Q.some(o => o.q > 0))) lines.push(pts); } }
    return { lines, E };
  }
  // a wire along points with ink
  // owner 2026-12-24 (reference videos): a wire is a clear sheath with the current glowing inside it, so the electrons are seen
  // running; a wire given its own colour (p.c) stays solid
  const wire = (C, pts, p = {}) => p.c ? C.tube(pts, p.r || .05, Object.assign({ m: .4, r: .35, ten: 0 }, p))
    : C.tube(pts, Math.max(.085, (p.r || .05) * 1.6), Object.assign({ c: '#eef4fb', op: .34, r: .15, m: 0, hull: 0, ten: 0, sh: false }, p));
  // a battery cell lying on the page: + end at +x
  function cell(C, L = 1.4) { const { THREE } = C; const g = new THREE.Group(); const b = C.cyl(.32, .32, L, { c: '#2b2b2b', e: '#000' }); b.rotation.z = Math.PI / 2; g.add(b);
    const w = C.cyl(.33, .33, L * .3, { c: '#e0a526' }); w.rotation.z = Math.PI / 2; w.position.x = L * .35; g.add(w); const t = C.cyl(.12, .12, .12, { c: '#cfd3da', m: .5 }); t.rotation.z = Math.PI / 2; t.position.x = L / 2 + .06; g.add(t);
    const s = signMesh(C, 1, 0xc0392b, .8); s.position.set(L * .35, .36, 0); g.add(s); const s2 = signMesh(C, -1, 0xffffff, .8); s2.position.set(-L * .3, .36, 0); g.add(s2); return g; }
  // a resistor (a ceramic body with colour bands) along x
  function resistor(C, L = 1.2, bands = ['#8a5a2b', '#2b2b2b', '#c0392b', '#e0a526']) { const { THREE } = C; const g = new THREE.Group(); const b = C.cyl(.2, .2, L, { c: '#e9d8b4' }); b.rotation.z = Math.PI / 2; g.add(b);
    bands.forEach((c, i) => { const r = C.cyl(.205, .205, .08, { c, ink: false }); r.rotation.z = Math.PI / 2; r.position.x = -L * .3 + i * L * .18; g.add(r); }); g.body = b; return g; }
  // a lamp bulb on a socket: glow(0..1)
  function bulb(C) { const { THREE } = C; const g = new THREE.Group(); g.add(C.at(C.cyl(.22, .26, .35, { c: '#cfd3da', m: .5 }), 0, .18, 0));
    const gl = new THREE.Mesh(new THREE.SphereGeometry(.42, 28, 20), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffc23a, emissiveIntensity: 0, transparent: true, opacity: .55, roughness: .1 })); gl.position.y = .75; g.add(gl);
    const f = new THREE.Mesh(new THREE.TorusGeometry(.09, .015, 6, 18), new THREE.MeshBasicMaterial({ color: 0x7a5c2b })); f.position.y = .75; g.add(f); const li = new THREE.PointLight(0xffc860, 0, 4); li.position.y = .8; g.add(li);
    g.glow = v => { gl.material.emissiveIntensity = v * 1.6; f.material.color.setHex(v > .2 ? 0xffe9a0 : 0x7a5c2b); li.intensity = v * 3; }; g.glow(0); return g; }

  // M13: two metal spheres on glass stands: Coulomb forces (∝ 1/r²), the dipole's field lines with a test charge riding along,
  // like charges, superposition of E at a point, equipotential lines and the work-free path, and Gauss's flux through a sphere.
  APP.coulomb = function (C) {
    const { G, THREE, V3, cyl, ball, lab, tx, W3, arrow, line, dashed, flow, card, axes, curveOn } = C;
    const Y = 1.6, Z0 = .4;
    const stand = x => { const g = new THREE.Group(); g.add(C.at(cyl(.45, .55, .15, { c: '#e9e6dc' }), 0, .08, 0), C.at(cyl(.06, .06, Y - .35, { c: '#dff1fb', op: .5 }), 0, (Y - .35) / 2 + .15, 0)); G.add(g); return g; };
    const sA = stand(), sB = stand();
    const bA = ball(.36, { c: '#d9dbe0', m: .6, r: .25 }), bB = ball(.36, { c: '#d9dbe0', m: .6, r: .25 }); G.add(bA, bB);
    const gA = signMesh(C, 1, 0xc0392b, 1.7), gB = signMesh(C, -1, 0x1f5fb5, 1.7); G.add(gA, gB);
    // owner 2026-12-29 (MAT-25): the sign is on the sphere too: a red-tinted sphere is positive, a blue-tinted one negative
    const tint = (b, q) => b.traverse(o => { if (o.isMesh && o.material && o.material.color && !o.material.isLineBasicMaterial) o.material.color.set(q > 0 ? '#eab3aa' : '#b3c6ea'); });
    const fA = arrow('#c0392b', .07), fB = arrow('#c0392b', .07); G.add(fA, fB);
    const LG = new THREE.Group(); G.add(LG); let flows = [];
    const tq = ball(.12, { c: '#e0a526', e: '#e0a526', ei: .5 }); G.add(tq);
    const eP = [arrow('#c0392b', .05), arrow('#1f5fb5', .05), arrow('#7a3fc4', .07)]; eP.forEach(a => G.add(a));
    const gs = new THREE.Mesh(new THREE.SphereGeometry(1.3, 32, 20), new THREE.MeshStandardMaterial({ color: 0x7fc4e8, transparent: true, opacity: .2, depthWrite: false, side: THREE.DoubleSide })); G.add(gs); const gsE = C.inkOf(new THREE.IcosahedronGeometry(1.3, 2), 1); gs.add(gsE);
    const fl = []; for (let i = 0; i < 26; i++) { const a = arrow('#1f9d55', .04); G.add(a); fl.push(a); }
    const cd = card(3.0, 2.2, null); cd.position.set(2.9, 0, -2.6); cd.rotation.y = -.2; G.add(cd);
    const lval = lab('', V3(0, 5.4, Z0), 'val'), lP = lab('P', () => step === 3 ? V3(P.x, Y + .4, P.z) : null, 'sym'), lE = lab('E', () => step === 3 ? V3(P.x + Et.x * .5, Y + .5, P.z + Et.z * .5) : null, 'vec p');
    const lF = lab('F', () => step <= 2 && step !== 1 ? fA.position.clone().add(V3(-.4, .5, 0)) : null, 'vec r'), lq1 = lab('q₁ > 0', () => bA.position.clone().add(V3(0, .9, 0)), 'sym'), lq2 = lab('q₂ < 0', () => bB.visible ? bB.position.clone().add(V3(0, .75, 0)) : null, 'sym');
    const t1 = lab('1 ' + tx(W3("metall shar", 'металлический шар', 'metal sphere')), () => step !== 4 ? bA.position.clone().add(V3(-1.1, -.7, .9)) : null, 'tag'), t2 = lab('2 ' + tx(W3("izolyator ustun", 'изолирующая стойка', 'insulating stand')), () => sB.visible && step !== 4 ? sB.position.clone().add(V3(1.0, .5, .9)) : null, 'tag');
    const t3 = lab('3 ' + tx(W3("sinov zaryadi", 'пробный заряд', 'test charge')), () => tq.visible ? tq.position.clone().add(V3(.3, .5, 0)) : null, 'tag');
    let eqC = null, step = 0, r = 3, rT = 3, qB = -1, P = V3(0, Y, -1.6), Et = V3(), ph = 0, rB = 0;
    function build() { LG.clear(); flows = [];
      const Q = [{ x: -r / 2, z: Z0, q: 1 }]; if (step !== 5) Q.push({ x: r / 2, z: Z0, q: qB });
      // step 5 (MAT-25, "very messy"): half the field lines, drawn fainter, so the three equipotentials stand out
      const { lines, E } = fieldLines(C, Q, Y, { n: step === 5 ? 14 : step === 4 ? 6 : 12, box: [-5.2, 5.2, -3.4, 4.2] });
      if (step >= 1) for (const pts of lines) { const l = line(pts, 0xc0392b, step === 4 ? 1.6 : 2.2, step === 4 ? .4 : .75); LG.add(l); if (step === 1 && flows.length < 6 && pts.length > 20) { const c = new THREE.CatmullRomCurve3(pts); const f = flow(c, 3, '#e0a526', .06); f.speed = 1.3; LG.add(f); flows.push(f); } }
      // the equipotentials as exact contours of φ = Σ q/r (MAT-25: the traced ones drifted and wound round many times, a dense
      // band): around each charge, along 120 rays, bisection finds where φ equals its value 0,8 from the charge; between two
      // opposite equal charges φ = 0 on the straight line half-way
      eqC = null; if (step === 4) { const phi = (x, z) => Q.reduce((S, q) => S + q.q / Math.max(1e-3, Math.hypot(x - q.x, z - q.z)), 0);
        Q.forEach((q, k) => { const p0 = phi(q.x + (k ? -.8 : .8), q.z), pts = []; for (let j = 0; j < 120; j++) { const a = j / 120 * Math.PI * 2, cx = Math.cos(a), cz = Math.sin(a); let lo = .05, hi = 1.5;
            for (let it = 0; it < 30; it++) { const m = (lo + hi) / 2, v = phi(q.x + cx * m, q.z + cz * m); if ((v - p0) * Math.sign(q.q) > 0) lo = m; else hi = m; } const m = (lo + hi) / 2; pts.push(V3(q.x + cx * m, Y, q.z + cz * m)); }
          pts.push(pts[0].clone()); LG.add(dashed(pts, 0x1f5fb5, 3, .16)); if (k === 0) eqC = new THREE.CatmullRomCurve3(pts.slice(0, -1), true); });
        if (Q.length === 2 && Q[0].q === -Q[1].q) LG.add(dashed([V3(0, Y, -3.2), V3(0, Y, 4.0)], 0x1f5fb5, 3, .16)); }
      return E; }
    let Ef = null;
    // the key under the figure (owner 2026-12-24: every coloured mark is named)
    C.key({ in: LG, k: 'line', c: 0xc0392b }, W3('elektr maydon kuch chiziqlari', 'силовые линии электрического поля', 'electric field lines'), W3("Har nuqtada E vektori chiziqqa urinma bo'ylab yo'nalgan. Chiziqlar musbat zaryaddan chiqib manfiy zaryadga kiradi; ular zich joyda maydon kuchli.", 'В каждой точке вектор E направлен по касательной к линии. Линии выходят из положительного заряда и входят в отрицательный; где они гуще, там поле сильнее.', 'At every point E points along the line. The lines leave the positive charge and end on the negative one; where they crowd, the field is strong.'));
    C.key({ in: LG, k: 'flow' }, W3("maydon yo'nalishi", 'направление поля', 'direction of the field'), W3("Sariq nuqtalar maydon musbat sinov zaryadini itaradigan tomonga yuradi: + dan − ga.", 'Жёлтые точки бегут туда, куда поле толкает положительный пробный заряд: от + к −.', 'The yellow dots run the way the field pushes a positive test charge: from + to −.'));
    C.key({ in: LG, k: 'dash' }, W3('ekvipotensial chiziqlar', 'эквипотенциальные линии', 'equipotential lines'), W3("Potensiali bir xil nuqtalar. Ular kuch chiziqlariga tik; zaryad shu chiziq bo'ylab ko'chsa, maydon ish bajarmaydi (A = 0).", 'Точки с одинаковым потенциалом. Они перпендикулярны силовым линиям; при перемещении заряда вдоль такой линии поле не совершает работы (A = 0).', 'Points of equal potential. They cross the field lines at right angles; when a charge moves along one, the field does no work (A = 0).'));
    C.key(eP[0], W3('E₁ — q₁ zaryadning maydoni', 'E₁ — поле заряда q₁', 'E₁ — the field of q₁'), W3("P nuqtada faqat birinchi zaryad hosil qiladigan maydon kuchlanganligi.", 'Напряжённость, которую в точке P создаёт только первый заряд.', 'The field strength at P made by the first charge alone.'));
    C.key(eP[1], W3('E₂ — q₂ zaryadning maydoni', 'E₂ — поле заряда q₂', 'E₂ — the field of q₂'), W3("P nuqtada faqat ikkinchi zaryad hosil qiladigan maydon kuchlanganligi. Ikkalasining vektor yig'indisi — E.", 'Напряжённость, которую в точке P создаёт только второй заряд. Векторная сумма обоих — E.', 'The field strength at P made by the second charge alone. The vector sum of the two is E.'));
    C.key(gs, W3('Gauss sirti', 'поверхность Гаусса', 'Gaussian surface'), W3("Zaryadni o'rab olgan xayoliy yopiq sfera. Undan o'tuvchi oqim Φ = q/ε₀ sferaning kattaligiga bog'liq emas.", 'Воображаемая замкнутая сфера вокруг заряда. Поток через неё Φ = q/ε₀ не зависит от её размера.', 'An imagined closed sphere round the charge. The flux through it, Φ = q/ε₀, does not depend on its size.'), { k: 'ring', c: '#7fc4e8' });
    C.key(fl, W3("sirtdan o'tuvchi maydon", 'поле через поверхность', 'the field through the surface'), W3("Yashil strelkalar sirtning har bir bo'lagidan tashqariga chiqayotgan E ni ko'rsatadi; ularning yig'indisi — oqim Φ.", 'Зелёные стрелки показывают E, выходящее через каждый участок поверхности; их сумма — поток Φ.', 'The green arrows show E leaving through each patch of the surface; together they make the flux Φ.'));
    C.key([gA, gB], W3('zaryad ishorasi', 'знак заряда', 'sign of the charge'), W3("Qizil + — musbat zaryad, ko'k − — manfiy zaryad.", 'Красный + — положительный заряд, синий − — отрицательный.', 'A red + is a positive charge, a blue − a negative one.'), { k: 'dot', c: '#c0392b' });
    C.key(cd, W3('F(r) grafigi', 'график F(r)', 'graph of F(r)'), W3("Kuch masofa kvadratiga teskari kamayadi: r ikki marta oshsa, F to'rt marta kamayadi. Qizil nuqta — hozirgi masofa.", 'Сила убывает обратно пропорционально квадрату расстояния: при удвоении r она уменьшается в 4 раза. Красная точка — нынешнее расстояние.', 'The force falls as the inverse square of the distance: double r and F drops four times. The red dot is the present distance.'));
    const api = { n: 6,
      go(i) { step = i; rT = i === 0 ? 3.4 : 3.2; r = rT; rB = r; qB = i === 2 ? 1 : -1; gB.clear(); gB.add(signMesh(C, qB, qB > 0 ? 0xc0392b : 0x1f5fb5, 1.7)); tint(bA, 1); tint(bB, qB);
        lq2.e.textContent = qB > 0 ? 'q₂ > 0' : 'q₂ < 0'; Ef = build(); ph = 0; },
      tick(T, dt) {
        if (step === 0) { r = 2.4 + 1.6 * (.5 + .5 * Math.sin(T * .9)); }
        // like charges repel (MAT-25): the two positive spheres are let go close together and push each other apart, again and again;
        // the force arrows shrink as 1/r², the field lines follow
        if (step === 2) { const u = (T * .3) % 1, e = 1 - Math.pow(1 - Math.min(1, u / .8), 3); r = 1.7 + 2.9 * e; if (Math.abs(r - rB) > .15 || (u < .05 && rB > 2.5)) { rB = r; Ef = build(); } }
        const xA = -r / 2, xB = r / 2; sA.position.set(xA, 0, Z0); bA.position.set(xA, Y, Z0); gA.position.set(xA, Y + .5, Z0); sB.position.set(xB, 0, Z0); bB.position.set(xB, Y, Z0); gB.position.set(xB, Y + .5, Z0);
        const two = step !== 5; sB.visible = bB.visible = gB.visible = two;
        const F = 3.2 / (r * r); fA.visible = fB.visible = two && step !== 1 && step !== 4 && step !== 3; if (fA.visible) { const d = qB < 0 ? 1 : -1; fA.set(V3(xA, Y, Z0), V3(d * F * 2.2 + .01, 0, 0)); fB.set(V3(xB, Y, Z0), V3(-d * F * 2.2 - .01, 0, 0)); }
        for (const f of flows) f.step(dt);
        tq.visible = step === 1 || step === 4; if (step === 4) { ph += dt * .5; const R = .7; let x = xA + .7, z = Z0; // a test charge walking along the first equipotential (approximated by a circle around q₁)
          if (eqC) tq.position.copy(eqC.getPointAt((ph * .12) % 1)); else tq.position.set(xA + Math.cos(ph) * R, Y, Z0 + Math.sin(ph) * R); } else if (step === 1) tq.position.set(xA + .5 + ((T * .6) % 1) * (r - 1), Y + Math.sin(((T * .6) % 1) * Math.PI) * 0, Z0 - .0);
        eP.forEach(a => a.visible = step === 3); if (step === 3) { P.set(Math.sin(T * .4) * 1.4, Y, -1.4 + Math.cos(T * .4) * .5); const e = (q, x) => { const d = V3(P.x - x, 0, P.z - Z0), L = d.length(); return d.multiplyScalar(q * 2.4 / (L * L * L)); };
          const e1 = e(1, xA), e2 = e(qB, xB); Et = e1.clone().add(e2); eP[0].set(P, e1); eP[1].set(P, e2); eP[2].set(P, Et); }
        gs.visible = step === 5; fl.forEach((a, i) => { a.visible = step === 5; if (a.visible) { const u = (i + .5) / fl.length, th = Math.acos(1 - 2 * u), phi = i * 2.399 + T * .3; const n = V3(Math.sin(th) * Math.cos(phi), Math.cos(th), Math.sin(th) * Math.sin(phi)); a.set(bA.position.clone().addScaledVector(n, 1.3), n.multiplyScalar(.55)); } });
        cd.visible = step === 0; if (step === 0 && Math.floor(T * 5) !== api._f) { api._f = Math.floor(T * 5); cd.draw((g, w, h) => { const A = axes(g, w, h, 'r', 'F'); curveOn(g, A, u => { const rr = 1.2 + u * 4; return Math.min(1, 1.9 / (rr * rr) * 1.6); }, '#c0392b', 6);
          const u = (r - 1.2) / 4, v = Math.min(1, 1.9 / (r * r) * 1.6); g.fillStyle = '#c0392b'; g.beginPath(); g.arc(A.X(u), A.Y(v), 13, 0, 7); g.fill(); g.fillStyle = '#2b2b2b'; g.font = 'italic bold 34px Georgia, serif'; g.fillText('F ∝ 1/r²', w - 200, 70); }); }
        const f = C.num;
        lval.e.textContent = step === 0 ? `F = k·|q₁q₂|/r² · r = ${f(r * .1, 2)} m` : step === 1 ? 'E = F / q₀' : step === 2 ? tx(W3('bir xil zaryadlar itarishadi', 'одноимённые заряды отталкиваются', 'like charges repel')) : step === 3 ? 'E = E₁ + E₂' : step === 4 ? 'A = q₀·(φ₁ − φ₂) = 0' : 'Φ = ∮E·dS = q/ε₀';
      } };
    return api;
  };

  // M14: a parallel-plate capacitor wired to a battery through a switch: charging (electrons run along the wires and pile up on
  // a plate), the uniform field between the plates, pulling the plates apart (C falls, U rises), a dielectric slab whose
  // molecular dipoles turn along the field, and the energy: a gauge fills and the capacitor lights a lamp as it discharges.
  APP.capacitor = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, arrow, line, flow, gauge, meter } = C;
    const PY = 1.4, PH = 2.4, PD = 2.4, X0 = .6, Z0 = .5;
    const pA = box3(.12, PH, PD, { c: '#cfd3da', m: .5, r: .3 }), pB = box3(.12, PH, PD, { c: '#cfd3da', m: .5, r: .3 }); G.add(pA, pB);
    for (const p of [pA, pB]) p.add(C.at(cyl(.05, .05, 1.0, { c: '#e9e6dc' }), 0, -PH / 2 - .5, 0));
    const bat = cell(C, 1.5); bat.position.set(X0 - .2, .35, Z0 + 3.0); G.add(bat);
    const lamp = bulb(C); lamp.position.set(X0 - 3.6, 0, Z0 + .3); G.add(lamp);
    const vm = meter('U'); vm.position.set(X0 + 3.4, 0, Z0 + 1.6); vm.rotation.y = -.5; G.add(vm);
    const gE = gauge('#e0a526', 2.6, .16); gE.position.set(X0 + 3.2, 0, Z0 - 1.6); G.add(gE);
    const W = new THREE.Group(); G.add(W); let wa, wb, fa, fb, d = 1.4;
    const qs = []; for (let i = 0; i < 28; i++) { const s = signMesh(C, i < 14 ? 1 : -1, i < 14 ? 0xc0392b : 0x1f5fb5, .75); G.add(s); qs.push(s); }
    const ea = []; for (let i = 0; i < 9; i++) { const a = arrow('#7a3fc4', .045); G.add(a); ea.push(a); }
    const slab = box3(1.0, PH * .92, PD * .92, { c: '#f3e3b5', op: .55 }); G.add(slab);
    // step 2 (teacher 2026-12-24: "the uniform field is not doing anything"): a test charge +q is let go at the + plate at three
    // heights; the force qE is the same everywhere between the plates, so all three speed up alike (x = a·t²/2) and arrive together
    const probes = [0, 1, 2].map(k => { const m = new THREE.Mesh(new THREE.SphereGeometry(.14, 20, 14), new THREE.MeshStandardMaterial({ color: 0xe67e22, emissive: 0xe67e22, emissiveIntensity: .35 })); G.add(m); return m; });
    const pF = probes.map(() => { const a = arrow('#e67e22', .03); G.add(a); return a; });
    const dip = []; for (let i = 0; i < 12; i++) { const m = new THREE.Group(); const a = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), new THREE.MeshStandardMaterial({ color: 0xc0392b })), b = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), new THREE.MeshStandardMaterial({ color: 0x1f5fb5 })); a.position.x = .13; b.position.x = -.13; m.add(a, b); m.add(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .26, 6).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x777777 }))); m.userData.a0 = Math.random() * 6.28; G.add(m); dip.push(m); }
    const lval = lab('', V3(X0, 5.6, Z0), 'val'), lE = lab('E', () => ea[4].visible ? ea[4].position.clone().add(V3(0, .5, 0)) : null, 'vec p'), ld = lab('d', () => V3(X0, PY - PH / 2 - .35, Z0 + PD / 2 + .3), 'sym');
    const t1 = lab('1 ' + tx(W3('qoplamalar', 'обкладки', 'plates')), () => pA.position.clone().add(V3(-.9, PH / 2 + .3, -.6)), 'tag'), t2 = lab('2 ' + tx(W3('batareya', 'батарея', 'battery')), () => bat.position.clone().add(V3(-1.3, .5, .4)), 'tag'),
      t3 = lab('3 ' + tx(W3('dielektrik', 'диэлектрик', 'dielectric')), () => slab.visible ? slab.position.clone().add(V3(0, PH / 2 + .5, 0)) : null, 'tag'), t4 = lab('4 ' + tx(W3('lampa', 'лампа', 'lamp')), () => step === 4 ? lamp.position.clone().add(V3(0, 1.6, 0)) : null, 'tag');
    function wires() { W.clear(); const xa = X0 - d / 2, xb = X0 + d / 2, bz = Z0 + 3.0, bx0 = X0 - .2 - .82, bx1 = X0 - .2 + .82;
      const A = step === 4 ? [V3(xa, PY - PH / 2 - .9, Z0), V3(xa - .4, .3, Z0 + .3), V3(X0 - 3.4, .3, Z0 + .3)] : [V3(xa, PY - PH / 2 - .9, Z0), V3(xa, .3, Z0 + 1.4), V3(xa, .3, bz), V3(bx0, .35, bz)];
      const B = step === 4 ? [V3(xb, PY - PH / 2 - .9, Z0), V3(xb, .25, Z0 - 1.4), V3(X0 - 3.6, .25, Z0 - 1.4), V3(X0 - 3.6, .2, Z0 + .2)] : [V3(xb, PY - PH / 2 - .9, Z0), V3(xb, .3, Z0 + 1.4), V3(xb, .3, bz), V3(bx1 + .1, .35, bz)];
      wa = wire(C, A); wb = wire(C, B); W.add(wa, wb); fa = flow(wa.userData.curve, 7, '#1f5fb5', .07); fb = flow(wb.userData.curve, 7, '#1f5fb5', .07); W.add(fa, fb); }
    let step = 0, q = 0, sl = 0, t0 = 0;
    const t5 = lab('5 ' + tx(W3('voltmetr', 'вольтметр', 'voltmeter')), () => vm.position.clone().add(V3(.9, 1.5, 0)), 'tag');
    C.key(qs, W3('qoplamalardagi zaryadlar', 'заряды на обкладках', 'charges on the plates'), W3("Batareya elektronlarni bir qoplamadan olib ikkinchisiga beradi: biri musbat (qizil +), biri manfiy (ko'k −) bo'lib, teng zaryad oladi.", 'Батарея забирает электроны с одной обкладки и отдаёт другой: одна становится положительной (красные +), другая отрицательной (синие −), заряды равны.', 'The battery takes electrons off one plate and gives them to the other: one turns positive (red +), the other negative (blue −), with equal charges.'), { k: 'dot', c: '#c0392b' });
    C.key(dip, W3('dipollar — dielektrik molekulalari', 'диполи — молекулы диэлектрика', 'dipoles — molecules of the dielectric'), W3("Har bir molekulaning musbat (qizil) va manfiy (ko'k) uchi bor. Maydonda ular E bo'ylab buriladi va ichkaridagi maydonni ε marta susaytiradi.", 'У каждой молекулы есть положительный (красный) и отрицательный (синий) конец. В поле они поворачиваются вдоль E и ослабляют поле внутри в ε раз.', 'Each molecule has a positive (red) and a negative (blue) end. In the field they turn along E and weaken the field inside ε times.'), { k: 'dot', c: '#1f5fb5' });
    C.key(probes, W3('sinov zaryadi +q', 'пробный заряд +q', 'test charge +q'), W3("Uchala zaryadga bir xil kuch F = qE ta'sir qiladi (to'q sariq strelka): maydon bir jinsli, shuning uchun ular bir xil tezlanib, qarama-qarshi qoplamaga birga yetadi.", 'На все три заряда действует одна и та же сила F = qE (оранжевая стрелка): поле однородно, поэтому они ускоряются одинаково и вместе достигают другой обкладки.', 'The same force F = qE (orange arrow) acts on all three charges: the field is uniform, so they speed up alike and reach the other plate together.'), { k: 'dot', c: '#e67e22' });
    C.key(gE, W3('maydon energiyasi', 'энергия поля', 'energy of the field'), W3("Sariq suyuqlik kondensatordagi elektr maydon energiyasini ko'rsatadi: W = C·U²/2.", 'Жёлтая жидкость показывает энергию электрического поля конденсатора: W = C·U²/2.', 'The yellow liquid shows the energy of the electric field in the capacitor: W = C·U²/2.'), { k: 'band', c: '#e0a526' });
    const api = { n: 5,
      go(i) { step = i; d = 1.4; q = i === 0 ? 0 : 1; sl = 0; t0 = 0; wires(); },
      tick(T, dt) { t0 += dt;
        if (step === 0) q = Math.min(1, q + dt * .25 * (1.1 - q)); if (step === 2) d = 1.4 + 1.2 * (.5 - .5 * Math.cos(t0 * .6)); if (step === 3) sl = Math.min(1, t0 * .35); if (step === 4) q = Math.exp(-t0 * .35);
        const xa = X0 - d / 2, xb = X0 + d / 2; pA.position.set(xa, PY, Z0); pB.position.set(xb, PY, Z0); if (step === 2) wires();
        const I = step === 0 ? (1 - q) : step === 4 ? q : 0; fa.speed = (step === 4 ? 1 : -1) * I * 2.4; fb.speed = (step === 4 ? -1 : 1) * I * 2.4; fa.visible = fb.visible = I > .02; fa.step(dt); fb.step(dt);
        const nq = Math.round(q * 14); qs.forEach((s, i) => { const k = i % 14, on = k < nq; s.visible = on; const row = k % 7, col = Math.floor(k / 7); s.position.set(i < 14 ? xa - .18 : xb + .18, PY - PH / 2 + .35 + row * (PH - .7) / 6, Z0 - .5 + col * 1.0); s.rotation.y = Math.PI / 2; });
        const eps = 1 + 1.5 * sl, E = q * (step === 2 ? 1 : 1) / eps;
        ea.forEach((a, i) => { const vis = step >= 1 && step <= 3 && E > .05; const row = i % 3, col = Math.floor(i / 3); const inside = sl > .5 && col === 1; a.set(V3(xa + .12, PY - .7 + row * .7, Z0 - .7 + col * .7), V3((d - .3) * (inside ? 1 / eps : 1) * Math.max(.2, E), 0, 0)); a.visible = vis; });
        { const u = (t0 * .45) % 1.15, k = Math.min(1, u); probes.forEach((m, j) => { const on = step === 1; m.visible = on; pF[j].visible = on && k < 1;
            if (!on) return; const x = xa + .3 + (d - .6) * k * k, y = PY - .7 + j * .7; m.position.set(x, y, Z0 + .75); pF[j].set(V3(x + .16, y, Z0 + .75), V3(.45, 0, 0)); }); }
        slab.visible = step === 3; slab.position.set(X0, PY, Z0 - (1 - sl) * 3.2);
        dip.forEach((m, i) => { m.visible = step === 3; const row = i % 3, col = Math.floor(i / 3); m.position.set(X0 - .25 + (col % 2) * .5, PY - .7 + row * .7, slab.position.z - .8 + Math.floor(col / 2) * 1.6 * .5 + (col > 1 ? .4 : 0)); const al = Math.min(1, Math.max(0, (sl - .6) / .4)); m.rotation.y = (1 - al) * (m.userData.a0 + Math.sin(T * 3 + i) * .6); m.rotation.z = (1 - al) * Math.cos(T * 2 + i) * .8; });
        const U = step === 2 ? q * d / 1.4 : step === 3 ? q / eps : q; vm.set(-1 + U * 1.2); vm.tick(dt);
        gE.visible = step === 4 || step === 0; gE.set(step === 0 ? q * q : q * q); lamp.glow(step === 4 ? Math.min(1, I * 1.4) : 0);
        const f = C.num; const Cn = 1.4 / d * eps;
        lval.e.textContent = step === 0 ? `q = C·U · q = ${f(q * 100, 0)} %` : step === 1 ? 'E = U / d = σ / ε₀' : step === 2 ? `C = ε₀S/d · C = ${f(Cn, 2)} C₀ · U = ${f(U, 2)} U₀` : step === 3 ? `C = ε·ε₀S/d · E = E₀/ε · ε = ${f(eps, 1)}` : `W = C·U²/2 · W = ${f(q * q * 100, 0)} %`;
      } };
    return api;
  };

  // M15: a circuit board: a cell, a rheostat, an ammeter and wires with electrons drifting at a speed ∝ I. Ohm's law, a series and
  // parallel network (Kirchhoff's junction rule: the electrons split), the loop rule as a potential landscape (the cell lifts the
  // charges, resistors let them down), EMF with internal resistance (the U(I) line), and Joule heating (a resistor glows).
  APP.circuit = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, line, flow, card, axes, curveOn, meter, gauge } = C;
    const Yb = .3, X0 = -.8, Z0 = .6;
    G.add(C.at(box3(8.2, .2, 5.6, { c: '#f4efe0' }), X0, .1, Z0));
    const LA = new THREE.Group(), LB = new THREE.Group(); G.add(LA, LB);
    const xL = X0 - 3.4, xR = X0 + 3.4, zF = Z0 + 2.2, zB = Z0 - 2.2;
    // the board's hardware: a screw in each corner, a brass terminal where each wire turns a corner (the wire is clamped under it),
    // and the cell in a holder with two spring clips
    G.add(C.screws4(8.2, 5.6, .2, .22, .06, V3(X0, 0, Z0)));
    for (const [x, z] of [[xL, zB], [xR, zB], [xR, zF], [xL, zF]]) G.add(C.at(C.post('#c9a14a', .7), x, Yb - .1, z));
    { const hl = box3(.8, .14, 2.0, { c: '#3d3f44' }); G.add(C.at(hl, xL, Yb + .02, Z0)); for (const dz of [-.95, .95]) G.add(C.at(box3(.5, .5, .06, { c: '#c9a14a', m: .5, r: .3, ink: false }), xL, Yb + .3, Z0 + dz)); }
    // layout A: one loop
    const cA = cell(C); cA.rotation.y = Math.PI / 2; cA.position.set(xL, Yb + .3, Z0); LA.add(cA);
    const rh = resistor(C, 1.8, ['#2b2b2b', '#2b2b2b']); rh.position.set(X0 + .4, Yb + .25, zB); LA.add(rh); const slider = box3(.16, .3, .5, { c: '#e0a526' }); LA.add(slider);
    const am = meter('A'); am.position.set(xR - .1, Yb, Z0 + .2); am.rotation.y = -Math.PI / 2; LA.add(am);
    const pathA = [V3(xL, Yb + .3, Z0 - .8), V3(xL, Yb + .2, zB), V3(xR, Yb + .2, zB), V3(xR, Yb + .2, Z0 - .6), V3(xR, Yb + .2, Z0 + 1.0), V3(xR, Yb + .2, zF), V3(xL, Yb + .2, zF), V3(xL, Yb + .3, Z0 + .8)];
    const wA = wire(C, pathA, { ten: 0, seg: 400 }); LA.add(wA); const fA = flow(new THREE.CatmullRomCurve3(pathA, false, 'catmullrom', 0), 34, '#1f5fb5', .06); LA.add(fA);
    const heat = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, 1.85, 24).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff5a1f, transparent: true, opacity: 0, depthWrite: false })); heat.position.copy(rh.position); LA.add(heat);
    const hg = gauge('#e74c3c', 2.0, .14); hg.position.set(X0 + .4, Yb, zB - .9); LA.add(hg);
    const vA = meter('V'); vA.position.set(xL + 1.3, Yb, Z0 + .2); vA.rotation.y = Math.PI / 2; LA.add(vA);
    // layout B: R1 in series, then R2 ∥ R3
    const cB = cell(C); cB.rotation.y = Math.PI / 2; cB.position.set(xL, Yb + .3, Z0); LB.add(cB);
    const r1 = resistor(C); r1.position.set(X0 - 1.6, Yb + .25, zB); LB.add(r1);
    const r2 = resistor(C, 1.2, ['#c0392b', '#c0392b', '#8a5a2b', '#e0a526']); r2.position.set(X0 + 1.6, Yb + .25, zB); LB.add(r2);
    const r3 = resistor(C, 1.2, ['#e67e22', '#2b2b2b', '#8a5a2b', '#e0a526']); r3.position.set(X0 + 1.6, Yb + .25, Z0); LB.add(r3);
    const xJ = X0 + .2, xK = X0 + 3.0;
    const pMain1 = [V3(xL, Yb + .3, Z0 - .8), V3(xL, Yb + .2, zB), V3(xJ, Yb + .2, zB)], pTop = [V3(xJ, Yb + .2, zB), V3(xK, Yb + .2, zB)], pBot = [V3(xJ, Yb + .2, zB), V3(xJ, Yb + .2, Z0), V3(xK, Yb + .2, Z0), V3(xK, Yb + .2, zB)];
    const pMain2 = [V3(xK, Yb + .2, zB), V3(xR, Yb + .2, zB), V3(xR, Yb + .2, zF), V3(xL, Yb + .2, zF), V3(xL, Yb + .3, Z0 + .8)];
    const mk = (p, n) => { LB.add(wire(C, p, { ten: 0, seg: 300 })); const f = flow(new THREE.CatmullRomCurve3(p, false, 'catmullrom', 0), n, '#1f5fb5', .06); LB.add(f); return f; };
    const fB = [mk(pMain1, 12), mk(pTop, 6), mk(pBot, 12), mk(pMain2, 22)];
    const jn = [xJ, xK].map(x => { const b = C.ball(.12, { c: '#2b2b2b' }); b.position.set(x, Yb + .2, zB); LB.add(b); return b; });
    // the potential landscape: the same loop drawn at height = φ
    const PL = new THREE.Group(); G.add(PL); const plL = line([V3(), V3()], 0xc0392b, 4); PL.add(plL); const posts = []; for (let i = 0; i < 18; i++) { const l = line([V3(), V3()], 0xc0392b, 1.2, .5); PL.add(l); posts.push(l); }
    const cdUI = card(2.8, 2.1, null); cdUI.position.set(X0 + 1.2, Yb, Z0 + .6); cdUI.rotation.y = -.15; G.add(cdUI);
    const lval = lab('', V3(X0, 5.0, Z0), 'val');
    const lI = lab('I', () => step === 2 ? V3(xJ - .6, Yb + .7, zB) : null, 'sym'), lI1 = lab('I₁', () => step === 2 ? V3(X0 + 1.6, Yb + .9, zB - .3) : null, 'sym'), lI2 = lab('I₂', () => step === 2 ? V3(X0 + 1.6, Yb + .9, Z0 + .3) : null, 'sym');
    const lR = lab('R', () => LA.visible ? rh.position.clone().add(V3(0, .7, 0)) : null, 'sym'), lR1 = lab('R₁', () => LB.visible ? r1.position.clone().add(V3(0, .7, 0)) : null, 'sym'), lR2 = lab('R₂', () => LB.visible ? r2.position.clone().add(V3(0, .7, 0)) : null, 'sym'), lR3 = lab('R₃', () => LB.visible ? r3.position.clone().add(V3(0, .7, 0)) : null, 'sym');
    const lEMF = lab('ℰ, r', () => V3(xL - .7, Yb + 1.2, Z0), 'sym');
    const t1 = lab('1 ' + tx(W3('reostat', 'реостат', 'rheostat')), () => LA.visible ? rh.position.clone().add(V3(-1.6, .4, -.5)) : null, 'tag'), t2 = lab('2 ' + tx(W3('ampermetr', 'амперметр', 'ammeter')), () => LA.visible ? am.position.clone().add(V3(.4, 1.6, 0)) : null, 'tag'),
      t3 = lab('3 ' + tx(W3('tugun', 'узел', 'junction')), () => step === 2 ? jn[0].position.clone().add(V3(-.3, .6, .6)) : null, 'tag');
    // R1 = 2, R2 = 3, R3 = 6 (R23 = 2), ℰ = 12, r = 0 -> I = 3, I1 = 2 through R2? I2 = 12/... (U23 = 6: I_R2 = 2, I_R3 = 1)
    let step = 0, R = 1, t0 = 0;
    function drawPL() { // heights: start at the cell's − (0), cell lifts to ℰ, R1 drops 6, the parallel pair drops 6
      const h = 2.6 / 12, pts = [], up = (p, phi) => V3(p.x, Yb + .3 + phi * h, p.z);
      const seq = [[V3(xL, 0, Z0 + .8), 0], [V3(xL, 0, Z0 - .8), 12], [V3(xL, 0, zB), 12], [V3(X0 - 2.3, 0, zB), 12], [V3(X0 - .9, 0, zB), 6], [V3(xJ, 0, zB), 6], [V3(X0 + .9, 0, zB), 6], [V3(X0 + 2.3, 0, zB), 0], [V3(xK, 0, zB), 0], [V3(xR, 0, zB), 0], [V3(xR, 0, zF), 0], [V3(xL, 0, zF), 0], [V3(xL, 0, Z0 + .8), 0]];
      for (const [p, f] of seq) pts.push(up(p, f)); plL.setPts(pts); posts.forEach((l, i) => { const s = seq[i % seq.length]; l.visible = i < seq.length; l.setPts([V3(s[0].x, Yb + .2, s[0].z), up(s[0], s[1])]); }); }
    const t4 = lab('4 ' + tx(W3('batareya', 'батарея', 'battery')), () => V3(xL - .3, Yb + .5, Z0 + 1.9), 'tag'), t5 = lab('5 ' + tx(W3('voltmetr', 'вольтметр', 'voltmeter')), () => LA.visible ? vA.position.clone().add(V3(.3, 1.6, .6)) : null, 'tag');
    C.key(() => step === 5 ? [heat] : [], W3('Joul issiqligi', 'джоулево тепло', 'Joule heat'), W3("Elektronlar panjara ionlariga urilib ularni tebratadi: rezistor qiziydi va qizarib yonadi. Q = I²·R·t.", 'Электроны сталкиваются с ионами решётки и раскачивают их: резистор нагревается и раскаляется. Q = I²·R·t.', 'The electrons strike the ions of the lattice and set them shaking: the resistor heats up and glows. Q = I²·R·t.'), { k: 'band', c: '#ff5a1f' });
    C.key(hg, W3('ajralgan issiqlik Q', 'выделившаяся теплота Q', 'the heat given off, Q'), W3("Qizil suyuqlik rezistorda vaqt o'tishi bilan ajralgan issiqlik miqdorini ko'rsatadi.", 'Красная жидкость показывает количество теплоты, выделившейся в резисторе за это время.', 'The red liquid shows how much heat the resistor has given off so far.'), { k: 'band', c: '#e74c3c' });
    C.key({ in: PL, k: 'line' }, W3('potensial φ', 'потенциал φ', 'the potential φ'), W3("Qizil chiziqning balandligi — zanjirning shu nuqtasidagi potensial. Batareya zaryadlarni ℰ ga ko'taradi, har bir rezistorda potensial I·R ga tushadi; konturni aylanib chiqqanda yig'indi nolga teng.", 'Высота красной линии — потенциал в этой точке цепи. Батарея поднимает заряды на ℰ, на каждом резисторе потенциал падает на I·R; при обходе контура сумма равна нулю.', 'The height of the red line is the potential at that point of the circuit. The cell lifts the charges by ℰ, each resistor lets them down by I·R; round the loop the sum is zero.'));
    C.key(cdUI, W3('U(I) grafigi', 'график U(I)', 'graph of U(I)'), W3("Manba qutblaridagi kuchlanish tok oshgan sari kamayadi: U = ℰ − I·r. Qizil nuqta — hozirgi tok.", 'Напряжение на полюсах источника падает с ростом тока: U = ℰ − I·r. Красная точка — нынешний ток.', 'The voltage across the source falls as the current rises: U = ℰ − I·r. The red dot is the present current.'));
    const api = { n: 6,
      go(i) { step = i; t0 = 0; LA.visible = !(i >= 1 && i <= 3); LB.visible = !LA.visible; PL.visible = i === 3; if (i === 3) drawPL(); cdUI.visible = i === 4; R = 1; },
      tick(T, dt) { t0 += dt;
        if (step === 0 || step === 4) R = 1 + 1.5 * (.5 - .5 * Math.cos(t0 * .5)); if (step === 5) R = 1;
        const r = step === 4 ? .5 : 0, I = 1 / (R + r);
        slider.position.set(X0 + .4 - .8 + (R - 1) / 1.5 * 1.6, Yb + .55, zB);
        fA.speed = I * 2.2; fA.step(dt); am.set(-1 + I * 1.6); am.tick(dt); vA.set(-1 + (1 - I * r) * 1.6); vA.tick(dt);
        heat.material.opacity = step === 5 ? .3 + .25 * Math.sin(T * 6) : 0; rh.body.userData.m.material.emissive.setHex(step === 5 ? 0x8a1f00 : 0x000000); hg.visible = step === 5; if (step === 5) hg.set(Math.min(1, t0 * .12));
        const sp = [3, 2, 1, 3]; fB.forEach((f, i) => { f.speed = sp[i] * .8; f.step(dt); });
        if (step === 4 && Math.floor(T * 5) !== api._f) { api._f = Math.floor(T * 5); cdUI.draw((g, w, h) => { const A = axes(g, w, h, 'I', 'U'); curveOn(g, A, u => .92 - u * .5, '#1f5fb5', 6); const u = I / 2.0 * 1; g.fillStyle = '#c0392b'; g.beginPath(); g.arc(A.X(u), A.Y(.92 - u * .5), 13, 0, 7); g.fill();
          g.fillStyle = '#2b2b2b'; g.font = 'italic bold 32px Georgia, serif'; g.fillText('U = ℰ − I·r', w - 230, 70); }); }
        const f = C.num;
        lval.e.textContent = step === 0 ? `I = U / R · R = ${f(R * 4, 1)} Ω · I = ${f(12 / (R * 4), 2)} A` : step === 1 ? 'R = R₁ + R₂₃ ,  1/R₂₃ = 1/R₂ + 1/R₃' : step === 2 ? 'I = I₁ + I₂ :  3 A = 2 A + 1 A' : step === 3 ? 'Σ ℰ = Σ I·R :  12 V = 6 V + 6 V' : `I = ℰ / (R + r) · I = ${f(12 / (R * 4 + 2), 2)} A`;
        if (step === 5) lval.e.textContent = 'Q = I²·R·t ,  P = I²·R';
      } };
    return api;
  };

  // M16: a horseshoe magnet: its field (compass needles line up), the Ampère force on a rod with current rolling on rails, an
  // electron beam in a glass bulb bent into a circle (Lorentz force), a helix when v has a part along B, the Hall effect in a
  // thin plate (electrons pushed aside, a voltage across), and a loop turning in the field (the electric motor).
  APP.motor = function (C) {
    const { G, THREE, V3, box3, cyl, ball, lab, tx, W3, arrow, line, flow, meter } = C;
    const X0 = -.6, Z0 = .6, GAP = 2.6, PY = 1.5;
    // the magnet: two pole blocks joined behind
    const M = new THREE.Group(); G.add(M); const N = box3(1.0, 2.2, 2.4, { c: '#d9534f' }), S = box3(1.0, 2.2, 2.4, { c: '#4a7fd0' }); N.position.set(X0 - GAP / 2 - .5, PY, Z0); S.position.set(X0 + GAP / 2 + .5, PY, Z0);
    const yoke = box3(GAP + 2, .8, 2.4, { c: '#b9bcc4', m: .4 }); yoke.position.set(X0, .4, Z0); M.add(N, S, yoke);
    const lN = lab('N', () => N.position.clone().add(V3(0, 1.4, 0)), 'sym'), lS = lab('S', () => S.position.clone().add(V3(0, 1.4, 0)), 'sym');
    const BA = []; for (let i = 0; i < 9; i++) { const a = arrow('#7a3fc4', .035); G.add(a); BA.push(a); }
    const comp = []; for (let i = 0; i < 14; i++) { const g = new THREE.Group(); const a = new THREE.Mesh(new THREE.ConeGeometry(.08, .32, 10).rotateZ(-Math.PI / 2).translate(.16, 0, 0), new THREE.MeshStandardMaterial({ color: 0xd9534f })), b = new THREE.Mesh(new THREE.ConeGeometry(.08, .32, 10).rotateZ(Math.PI / 2).translate(-.16, 0, 0), new THREE.MeshStandardMaterial({ color: 0x4a7fd0 })); g.add(a, b, C.at(cyl(.24, .24, .03, { c: '#fff', op: .6 }), 0, -.05, 0)); G.add(g); comp.push(g); }
    // rails and a rod
    const rails = new THREE.Group(); G.add(rails); for (const z of [Z0 - 1.0, Z0 + 1.0]) rails.add(C.at(box3(4.6, .06, .08, { c: '#cfd3da', m: .5 }), X0, PY - .95, z));
    const rod = cyl(.07, .07, 2.3, { c: '#c77d3a', m: .4 }); rod.rotation.x = Math.PI / 2; G.add(rod); const fR = arrow('#c0392b', .07); G.add(fR); const iR = arrow('#e0a526', .05); G.add(iR);
    // the glass bulb with the beam
    const bulbG = new THREE.Mesh(new THREE.SphereGeometry(1.15, 32, 24), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transparent: true, opacity: .16, depthWrite: false })); G.add(bulbG); const bInk = C.inkOf(new THREE.SphereGeometry(1.15, 16, 10), 1); bulbG.add(bInk);
    const beam = line([V3(), V3()], 0x2fd06a, 4); G.add(beam); const el = ball(.07, { c: '#2fd06a', e: '#2fd06a', ei: .9 }); G.add(el); const fL = arrow('#c0392b', .05); G.add(fL); const vL = arrow('#1f9d55', .05); G.add(vL);
    // the Hall plate
    const hall = box3(2.0, .12, 1.4, { c: '#e9d8b4' }); G.add(hall); const he = flow(new THREE.LineCurve3(V3(-1, 0, 0), V3(1, 0, 0)), 1, '#1f5fb5', .05); const hel = []; for (let i = 0; i < 24; i++) { const b = ball(.05, { c: '#1f5fb5', e: '#1f5fb5', ei: .6 }); G.add(b); b.userData.u = Math.random(); b.userData.z = (Math.random() - .5) * 1.2; hel.push(b); }
    const hm = meter('Uₕ'); hm.position.set(X0, 0, Z0 + 2.4); G.add(hm); const hs = []; for (let i = 0; i < 6; i++) { const s = signMesh(C, i < 3 ? -1 : 1, i < 3 ? 0x1f5fb5 : 0xc0392b, .6); G.add(s); hs.push(s); }
    // the motor loop
    const loop = new THREE.Group(); G.add(loop); const lw = 2.0, lh = 1.4; loop.add(wire(C, [V3(0, -lh / 2, -lw / 2), V3(0, lh / 2, -lw / 2), V3(0, lh / 2, lw / 2), V3(0, -lh / 2, lw / 2)], { ten: 0, r: .06, seg: 120 }));
    const fM1 = arrow('#c0392b', .06), fM2 = arrow('#c0392b', .06); G.add(fM1, fM2); const comm = cyl(.18, .18, .5, { c: '#e0a526', m: .5 }); comm.rotation.x = Math.PI / 2; G.add(comm);
    const lval = lab('', V3(X0, 5.2, Z0), 'val'), lB = lab('B', () => BA[4].visible ? BA[4].position.clone().add(V3(0, .45, 0)) : null, 'vec p'), lF = lab('F', () => fR.visible ? fR.position.clone().add(V3(0, .4, -.9)) : fL.visible ? fL.position.clone().add(V3(0, .3, 0)) : null, 'vec r'), lv = lab('v', () => vL.visible ? vL.position.clone().add(V3(.4, .3, 0)) : null, 'vec g');
    const t1 = lab('1 ' + tx(W3('taqa magnit', 'подковообразный магнит', 'horseshoe magnet')), () => yoke.position.clone().add(V3(-3.4, .2, .9)), 'tag'), t2 = lab('2 ' + tx(W3('kompas', 'компас', 'compass')), () => step === 0 ? comp[0].position.clone().add(V3(0, .5, 0)) : null, 'tag'),
      t3 = lab('3 ' + tx(W3('elektron dastasi', 'электронный пучок', 'electron beam')), () => step === 2 || step === 3 ? bulbG.position.clone().add(V3(-.6, 1.4, .6)) : null, 'tag'), t4 = lab('4 ' + tx(W3('Xoll plastinkasi', 'пластина Холла', 'Hall plate')), () => step === 4 ? hall.position.clone().add(V3(-1.4, .5, .9)) : null, 'tag');
    let step = 0, t0 = 0, rx = 0, trail = [];
    const t5 = lab('5 ' + tx(W3('tokli ramka', 'рамка с током', 'loop with current')), () => step === 5 ? V3(X0 - 1.2, PY + 1.3, Z0 + .8) : null, 'tag');
    C.key([N, S], W3("magnit qutblari: qizil N, ko'k S", 'полюсы магнита: красный N, синий S', 'magnet poles: red N, blue S'), W3("Magnit induksiya chiziqlari shimoliy (N) qutbdan chiqib janubiy (S) qutbga kiradi; qutblar orasida maydon deyarli bir jinsli.", 'Линии магнитной индукции выходят из северного полюса (N) и входят в южный (S); между полюсами поле почти однородно.', 'The lines of magnetic induction leave the north pole (N) and enter the south pole (S); between the poles the field is almost uniform.'), { k: 'band', c: '#d9534f' });
    C.key(iR, W3("I — tok yo'nalishi", 'I — направление тока', 'I — direction of the current'), W3("Sterjendagi tok yo'nalishi. Chap qo'l qoidasi: B kaftga kirsa, to'rt barmoq tok bo'ylab bo'lsa, bosh barmoq F kuchini ko'rsatadi.", 'Направление тока в стержне. Правило левой руки: B входит в ладонь, четыре пальца по току — большой палец показывает силу F.', 'The direction of the current in the rod. Left-hand rule: B into the palm, four fingers along the current, and the thumb shows the force F.'));
    C.key(beam, W3('elektron izi', 'след электронов', 'track of the electrons'), W3("Gazli kolbada elektronlar yo'li yorug'lanib ko'rinadi. Lorens kuchi tezlikka tik bo'lgani uchun dasta aylanaga egiladi.", 'В колбе с газом путь электронов светится. Сила Лоренца перпендикулярна скорости, поэтому пучок изгибается в окружность.', 'In the gas-filled bulb the path of the electrons glows. The Lorentz force is at right angles to the velocity, so the beam bends into a circle.'));
    C.key(hel, W3('plastinkadagi elektronlar', 'электроны в пластине', 'electrons in the plate'), W3("Lorens kuchi harakatlanayotgan elektronlarni plastinkaning bir chetiga suradi; chetlar orasida Xoll kuchlanishi Uₕ paydo bo'ladi.", 'Сила Лоренца сдвигает движущиеся электроны к одному краю пластины; между краями возникает напряжение Холла Uₕ.', 'The Lorentz force pushes the moving electrons to one edge of the plate; a Hall voltage Uₕ appears across the edges.'), { k: 'dot', c: '#1f5fb5' });
    C.key(hs, W3("chetlarda yig'ilgan zaryadlar", 'заряды, скопившиеся на краях', 'charges gathered at the edges'), W3("Bir chetda elektronlar ko'payadi (−), ikkinchisida kamayadi (+); ular hosil qilgan maydon Lorens kuchini muvozanatlaydi.", 'У одного края электронов становится больше (−), у другого меньше (+); их поле уравновешивает силу Лоренца.', 'One edge gains electrons (−), the other loses them (+); their field balances the Lorentz force.'), { k: 'dot', c: '#c0392b' });
    C.key([fM1, fM2], W3('ramka tomonlariga Amper kuchi', 'сила Ампера на стороны рамки', 'Ampère force on the sides of the loop'), W3("Ikki tomondagi tok qarama-qarshi yo'nalgan, shuning uchun kuchlar ham qarama-qarshi: ular ramkani aylantiruvchi moment hosil qiladi.", 'Токи в двух сторонах направлены противоположно, поэтому и силы противоположны: они создают вращающий момент.', 'The currents in the two sides run opposite ways, so the forces are opposite too: they make a turning moment.'));
    C.key(comm, W3('kollektor', 'коллектор', 'commutator'), W3("Har yarim aylanishda ramkadagi tok yo'nalishini almashtiradi, shuning uchun motor bir tomonga aylanaveradi.", 'Каждые пол-оборота меняет направление тока в рамке, поэтому мотор вращается в одну сторону.', 'Every half turn it reverses the current in the loop, so the motor keeps turning the same way.'), { k: 'band', c: '#e0a526' });
    const api = { n: 6,
      go(i) { step = i; t0 = 0; rx = -1.2; trail = []; },
      tick(T, dt) { t0 += dt;
        BA.forEach((a, i) => { const r = i % 3, c = Math.floor(i / 3); a.set(V3(X0 - GAP / 2 + .1, PY - .6 + r * .6, Z0 - .8 + c * .8), V3(GAP - .3, 0, 0)); a.visible = step !== 2 && step !== 3; });
        // step 1 (MAT-25): the compasses are carried slowly around the magnet and each needle keeps turning along B where it is
        comp.forEach((g, i) => { g.visible = step === 0; const a = i / comp.length * Math.PI * 2 + (step === 0 ? t0 * .12 : 0), R = 2.6 + (i % 2) * .6; g.position.set(X0 + Math.cos(a) * (R + .4), .2, Z0 + Math.sin(a) * R * .9); // direction of a dipole field around the magnet: roughly from N to S around
          const px = g.position.x - X0, pz = g.position.z - Z0, dN = V3(px + GAP / 2 + .5, 0, pz), dS = V3(px - GAP / 2 - .5, 0, pz); const b = dN.clone().multiplyScalar(1 / Math.pow(dN.length(), 3)).sub(dS.clone().multiplyScalar(1 / Math.pow(dS.length(), 3)));
          const ang = Math.atan2(-b.z, b.x); g.rotation.y += ((ang - g.rotation.y + Math.PI * 3) % (Math.PI * 2) - Math.PI) * Math.min(1, dt * 3) + Math.sin(T * 7 + i) * .004; });
        rails.visible = rod.visible = fR.visible = iR.visible = step === 1; if (step === 1) { rx = Math.min(1.4, rx + dt * .5 * (1 + t0 * .3)); if (rx >= 1.4) { rx = -1.2; t0 = 0; } rod.position.set(X0 + rx, PY - .85, Z0); fR.set(V3(X0 + rx, PY - .85, Z0), V3(1.2, 0, 0)); iR.set(V3(X0 + rx + .05, PY - .55, Z0 + 1.0), V3(0, 0, -2.0)); }
        const bm = step === 2 || step === 3; bulbG.visible = beam.visible = el.visible = fL.visible = vL.visible = bm; bulbG.position.set(X0, PY, Z0);
        if (bm) { const R = .7, w = 1.6, s = t0 * w; // B along +x: the beam circles in the y-z plane, with drift along x in step 3
          const P = (u) => V3(X0 + (step === 3 ? -1.0 + (u % 8) * .25 : 0), PY + Math.sin(u) * R - 0, Z0 + R - Math.cos(u) * R - R);
          const u = s % (step === 3 ? 8 : 100); const p = P(u); el.position.copy(p); trail.push(p.clone()); if (trail.length > 140) trail.shift(); if (trail.length > 1) beam.setPts(trail);
          const v = V3(step === 3 ? .25 * w : 0, Math.cos(u) * R * w, Math.sin(u) * R * w).normalize().multiplyScalar(.7); vL.set(p, v); const c = V3(X0 + (step === 3 ? p.x - X0 : 0), PY, Z0 - R); fL.set(p, c.sub(p).setX(0).normalize().multiplyScalar(.6)); if (step === 3 && u < .05) trail = []; }
        hall.visible = hm.visible = step === 4; hel.forEach(b => b.visible = step === 4); hs.forEach(s => s.visible = step === 4);
        if (step === 4) { hall.position.set(X0, PY, Z0); const sh = Math.min(1, t0 * .4); hel.forEach(b => { b.userData.u = (b.userData.u + dt * .35) % 1; const z = b.userData.z + (.65 - b.userData.z) * sh * (1 - Math.abs(b.userData.u - .5)) * .6; b.position.set(X0 + .95 - b.userData.u * 1.9, PY + .1, Z0 + Math.max(-.65, Math.min(.65, z))); });
          hs.forEach((s, i) => { const k = i % 3; s.visible = sh > .3; s.position.set(X0 - .6 + k * .6, PY + .12, Z0 + (i < 3 ? .78 : -.78)); }); hm.set(-1 + sh * 1.4); hm.tick(dt); }
        loop.visible = fM1.visible = fM2.visible = comm.visible = step === 5; if (step === 5) { const a = t0 * 1.6; loop.position.set(X0, PY, Z0); loop.rotation.set(0, 0, a); comm.position.set(X0, PY, Z0 + lw / 2 + .45); comm.rotation.set(Math.PI / 2, a, 0);
          const f = -Math.sign(Math.sin(a) || 1) * .9, top = V3(X0 - lh / 2 * Math.sin(a), PY + lh / 2 * Math.cos(a), Z0), bot = V3(X0 + lh / 2 * Math.sin(a), PY - lh / 2 * Math.cos(a), Z0); fM1.set(top, V3(0, f, 0)); fM2.set(bot, V3(0, -f, 0)); }
        lval.e.textContent = step === 0 ? 'B = Fₘₐₓ / (I·L)' : step === 1 ? 'F = I·B·L·sin α' : step === 2 ? 'F = q·v·B ,  r = m·v / (q·B)' : step === 3 ? 'T = 2π·m / (q·B)' : step === 4 ? 'Uₕ = I·B / (n·q·d)' : 'M = pₘ·B·sin α';
      } };
    return api;
  };

  // M17: a straight current through a card: compass needles circle it (B = μ₀I/2πr); one current loop with a current element dl
  // and the dB it makes at a point (Biot–Savart); a solenoid with a uniform field inside; an iron core whose domains line up;
  // and the hysteresis loop B(H) drawn live as the current swings.
  APP.solenoid = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, arrow, line, flow, card, axes } = C;
    const X0 = -.8, Z0 = .5, PY = 1.6;
    const plate = box3(5.0, .08, 4.0, { c: '#fffdf6' }); plate.position.set(X0, PY - .9, Z0); G.add(plate);
    const sw = cyl(.07, .07, 4.2, { c: '#c77d3a', m: .4 }); sw.position.set(X0, PY, Z0); G.add(sw); const sfl = flow(new THREE.LineCurve3(V3(X0, PY - 2, Z0), V3(X0, PY + 2, Z0)), 10, '#e0a526', .06); sfl.speed = 1.2; G.add(sfl);
    const nd = []; for (let i = 0; i < 16; i++) { const g = new THREE.Group(); const a = new THREE.Mesh(new THREE.ConeGeometry(.07, .3, 10).rotateZ(-Math.PI / 2).translate(.15, 0, 0), new THREE.MeshStandardMaterial({ color: 0xd9534f })), b = new THREE.Mesh(new THREE.ConeGeometry(.07, .3, 10).rotateZ(Math.PI / 2).translate(-.15, 0, 0), new THREE.MeshStandardMaterial({ color: 0x4a7fd0 })); g.add(a, b); G.add(g); g.userData.r = i < 8 ? .9 : 1.6; g.userData.a = (i % 8) / 8 * Math.PI * 2; nd.push(g); }
    const rings = [0.9, 1.6].map(r => { const pts = []; for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2; pts.push(V3(X0 + Math.cos(a) * r, PY - .84, Z0 + Math.sin(a) * r)); } const l = C.dashed(pts, 0x7a3fc4, 2, .12); G.add(l); return l; });
    // one loop (a ring in the xy plane at the centre)
    const ringW = C.tube(new THREE.EllipseCurve(0, 0, 1.2, 1.2).getPoints(64).map(p => V3(p.x, p.y, 0)), .06, { c: '#c77d3a', closed: true, m: .4 }); ringW.position.set(X0, PY, Z0); G.add(ringW);
    const dl = arrow('#e0a526', .06), dB = arrow('#7a3fc4', .06), rv = C.dashed([V3(), V3()], 0x2b2b2b, 1.6); G.add(dl, dB, rv); const rlines = []; for (let k = 0; k < 6; k++) { const l = line([V3(), V3()], 0x7a3fc4, 2, .7); G.add(l); rlines.push(l); }
    // the solenoid coil along x
    const coilG = new THREE.Group(); G.add(coilG); const RS = .8, LS = 4.0, turns = 14; { const pts = []; for (let i = 0; i <= turns * 32; i++) { const a = i / 32 * Math.PI * 2; pts.push(V3(-LS / 2 + LS * i / (turns * 32), Math.sin(a) * RS, Math.cos(a) * RS)); } coilG.add(C.tube(pts, .05, { c: '#c77d3a', m: .4, seg: turns * 64 })); }
    coilG.position.set(X0, PY, Z0);
    // the current runs along the coil's wire (MAT-25: the solenoid steps move); the helix in world coordinates, a little outside the wire
    const cfl = (() => { const pts = []; for (let i = 0; i <= turns * 24; i++) { const a = i / 24 * Math.PI * 2; pts.push(V3(X0 - LS / 2 + LS * i / (turns * 24), PY + Math.sin(a) * (RS + .02), Z0 + Math.cos(a) * (RS + .02))); } return flow(new THREE.CatmullRomCurve3(pts), 90, '#e0a526', .045); })(); cfl.speed = 3; G.add(cfl);
    const sB = []; for (let i = 0; i < 5; i++) { const a = arrow('#7a3fc4', .05); G.add(a); sB.push(a); }
    const outL = []; for (let k = 0; k < 4; k++) { const pts = []; const R = 1.4 + k * .45; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI; pts.push(V3(X0 + Math.cos(a) * (LS / 2 + R * .5) * 1.0, PY + Math.sin(a) * R * .9, Z0)); } const l = line(pts, 0x7a3fc4, 1.6, .55); G.add(l); outL.push(l); const l2 = line(pts.map(p => V3(p.x, 2 * PY - p.y, p.z)), 0x7a3fc4, 1.6, .55); G.add(l2); outL.push(l2); }
    const core = cyl(.55, .55, LS + .6, { c: '#9aa0aa', m: .6, r: .3 }); core.rotation.z = Math.PI / 2; G.add(core);
    const dom = []; for (let i = 0; i < 18; i++) { const a = arrow('#c0392b', .03); G.add(a); a.userData.d = V3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(); dom.push(a); }
    const hc = card(3.0, 2.3, null); hc.position.set(2.6, 0, -2.4); hc.rotation.y = -.25; G.add(hc);
    const lval = lab('', V3(X0, 5.2, Z0), 'val'), lI = lab('I', () => step === 0 ? V3(X0 + .25, PY + 1.8, Z0) : null, 'sym'), lB = lab('B', () => step === 0 ? nd[2].position.clone().add(V3(0, .4, 0)) : step >= 2 ? sB[2].position.clone().add(V3(.5, .45, 0)) : null, 'vec p'),
      ldl = lab('dl', () => step === 1 ? dl.position.clone().add(V3(0, .4, 0)) : null, 'vec o'), ldB = lab('dB', () => step === 1 ? dB.position.clone().add(V3(0, .9, 0)) : null, 'vec p');
    const t1 = lab('1 ' + tx(W3("tokli o'tkazgich", 'проводник с током', 'wire with current')), () => step === 0 ? V3(X0 - 1.6, PY + 1.6, Z0 + .5) : null, 'tag'), t2 = lab('2 ' + tx(W3('solenoid', 'соленоид', 'solenoid')), () => step >= 2 ? V3(X0 - 2.2, PY + 1.3, Z0 + .8) : null, 'tag'), t3 = lab('3 ' + tx(W3('temir o\'zak', 'железный сердечник', 'iron core')), () => step >= 3 ? V3(X0 + 2.8, PY + .2, Z0 + .6) : null, 'tag');
    let step = 0, t0 = 0, hist = [], Hp = 0, Mg = -1;
    C.key(sfl, W3("tok yo'nalishi", 'направление тока', 'direction of the current'), W3("Sariq nuqtalar tokning (shartli) yo'nalishini ko'rsatadi. O'ng vint qoidasi: vint tok bo'ylab burab kiritilsa, dastasi B chiziqlari bo'ylab aylanadi.", 'Жёлтые точки показывают (условное) направление тока. Правило буравчика: если буравчик ввинчивать по току, его ручка вращается вдоль линий B.', 'The yellow dots show the (conventional) direction of the current. Right-hand screw rule: turn a screw in along the current and its handle turns along the lines of B.'));
    C.key(nd, W3('kompas strelkalari', 'стрелки компасов', 'compass needles'), W3("Strelkaning qizil uchi maydon yo'nalishini ko'rsatadi; strelkalar sim atrofida aylana bo'ylab tiziladi.", 'Красный конец стрелки показывает направление поля; стрелки выстраиваются по окружности вокруг провода.', 'The red end of each needle points along the field; the needles line up in a circle round the wire.'), { k: 'dot', c: '#d9534f' });
    C.key([rings[0], rings[1], ...rlines, ...outL], W3('magnit induksiya chiziqlari', 'линии магнитной индукции', 'lines of magnetic induction'), W3("Binafsha chiziqlar — B chiziqlari: ular yopiq, boshi va oxiri yo'q. Har nuqtada B chiziqqa urinma; zich joyda maydon kuchli. Solenoid ichida ular parallel — maydon bir jinsli.", 'Фиолетовые линии — линии B: они замкнуты, без начала и конца. В каждой точке B направлен по касательной; где линии гуще, поле сильнее. Внутри соленоида они параллельны — поле однородно.', 'The purple lines are lines of B: they are closed, with no start or end. At every point B lies along the line; where they crowd the field is strong. Inside the solenoid they run parallel: the field is uniform.'));
    C.key(rv, W3('r — tok elementidan nuqtagacha', 'r — от элемента тока до точки', 'r — from the current element to the point'), W3("Bio–Savar qonunida dl dan maydon o'lchanadigan nuqtagacha bo'lgan vektor; dB ∝ 1/r².", 'Вектор от dl до точки, где ищут поле, в законе Био–Савара; dB ∝ 1/r².', 'The vector from dl to the point where the field is found, in the Biot–Savart law; dB ∝ 1/r².'), { k: 'dash', c: '#3b3b3b' });
    C.key(dom, W3('domenlar', 'домены', 'domains'), W3("Temirdagi kichik sohalar, har biri o'zicha magnitlangan. Tashqi maydonda ular bir tomonga buriladi va maydonni yuzlab marta kuchaytiradi.", 'Маленькие области в железе, каждая намагничена сама по себе. Во внешнем поле они поворачиваются в одну сторону и усиливают поле в сотни раз.', 'Tiny regions in the iron, each magnetised on its own. In an outside field they turn one way and make the field hundreds of times stronger.'));
    C.key(hc, W3("gisterezis sirtmog'i B(H)", 'петля гистерезиса B(H)', 'hysteresis loop B(H)'), W3("H ko'tarilib tushganda B orqada qoladi: H = 0 da ham temir magnitlangan qoladi (qoldiq induksiya).", 'При росте и спаде H индукция B отстаёт: даже при H = 0 железо остаётся намагниченным (остаточная индукция).', 'As H rises and falls, B lags behind: even at H = 0 the iron stays magnetised (remanence).'));
    const api = { n: 5,
      go(i) { step = i; t0 = 0; hist = []; Mg = -1; },
      tick(T, dt) { t0 += dt;
        // step 1 (MAT-25): the current is switched on for 3,2 s and off for 1,8 s; with it the needles line up around the wire,
        // without it they all turn back to one direction (the Earth's field), as in Oersted's experiment
        const s0 = step === 0, cy0 = t0 % 5, on0 = cy0 < 3.2, k0 = on0 ? Math.min(1, cy0 * .9) : Math.max(0, 1 - (cy0 - 3.2) * 1.4);
        plate.visible = sw.visible = s0; sfl.visible = s0 && on0; rings.forEach(r => r.visible = s0 && on0); sfl.step(dt);
        nd.forEach(g => { g.visible = s0; const r = g.userData.r, a = g.userData.a; g.position.set(X0 + Math.cos(a) * r, PY - .8, Z0 + Math.sin(a) * r); let tgt = -a - Math.PI / 2 + Math.PI; tgt -= Math.round(tgt / (2 * Math.PI)) * 2 * Math.PI; g.rotation.y = k0 * tgt + (1 - k0) * Math.sin(T * 5 + a) * .06 * (1 - k0); });
        const s1 = step === 1; ringW.visible = dl.visible = dB.visible = rv.visible = s1; rlines.forEach(l => l.visible = s1);
        if (s1) { const a = t0 * .6, p = V3(X0 + Math.cos(a) * 1.2, PY + Math.sin(a) * 1.2, Z0), tg = V3(-Math.sin(a), Math.cos(a), 0).multiplyScalar(.6); dl.set(p, tg); const P = V3(X0, PY, Z0 + 1.8); rv.setPts([p, P]); const rr = P.clone().sub(p); const b = tg.clone().cross(rr).normalize().multiplyScalar(.9); dB.set(P, b);
          rlines.forEach((l, k) => { const ang = k / 6 * Math.PI * 2 + 0, pts = []; const R0 = 1.2; for (let i = 0; i <= 40; i++) { const u = i / 40 * Math.PI * 2; const rr2 = .35 + k * .0; pts.push(V3(X0 + Math.cos(ang) * (R0 + rr2 * Math.cos(u)), PY + Math.sin(ang) * (R0 + rr2 * Math.cos(u)), Z0 + rr2 * Math.sin(u))); } l.setPts(pts); }); }
        const cy3 = t0 % 9, cx3 = cy3 < 6.5 ? Math.max(0, 4.5 - cy3 * 1.5) : Math.min(4.5, (cy3 - 6.5) * 2.2);
        const s2 = step >= 2; coilG.visible = s2; cfl.visible = s2; if (s2) cfl.step(dt); sB.forEach((a, i) => { a.set(V3(X0 - LS / 2 + .2, PY + (i - 2) * .28, Z0 + (i % 2 ? .2 : -.2)), V3(LS - .4, 0, 0).multiplyScalar(step === 3 ? .85 + .15 * (1 - cx3 / 4.5) : step >= 3 ? 1 : .85 + .04 * Math.sin(T * 3 + i))); a.visible = s2; }); outL.forEach(l => l.visible = s2);
        // step 4 (MAT-25): the core slides in, the domains line up and B grows; then it slides out and the cycle repeats (9 s)
        core.visible = step >= 3; core.position.set(X0 + (step === 3 ? cx3 : 0), PY, Z0);
        let H = 1; if (step === 4) { Hp += dt * .8; H = Math.sin(Hp); const up = Math.cos(Hp) > 0; const Hc = .35; if (up && H > Hc) Mg = Math.min(1, Mg + dt * 2.4); if (!up && H < -Hc) Mg = Math.max(-1, Mg - dt * 2.4); hist.push([H, Math.tanh(2.2 * (H)) * .25 + Mg * .7]); if (hist.length > 400) hist.shift(); }
        const al = step === 3 ? (cy3 < 6.5 ? Math.min(1, Math.max(0, (cy3 - 2.4) * .6)) : 0) : step === 4 ? (Mg + 1) / 2 : 0;
        dom.forEach((a, i) => { const vis = step >= 3 && core.position.x - X0 < .5; const r = i % 3, c = Math.floor(i / 3); const p = V3(X0 - LS / 2 + .5 + c * .65, PY - .25 + r * .25, Z0 + .58); const d = a.userData.d.clone().lerp(V3(step === 4 ? (Mg >= 0 ? 1 : -1) : 1, 0, 0), step === 4 ? Math.abs(Mg) : al).normalize().multiplyScalar(.3); a.set(p.clone().addScaledVector(d, -.5), d); a.visible = vis; });
        hc.visible = step === 4; if (step === 4 && Math.floor(T * 6) !== api._f) { api._f = Math.floor(T * 6); hc.draw((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); const cx = w / 2, cy = h / 2; g.strokeStyle = '#2b2b2b'; g.lineWidth = 4; g.beginPath(); g.moveTo(30, cy); g.lineTo(w - 20, cy); g.moveTo(cx, h - 20); g.lineTo(cx, 20); g.stroke();
          g.fillStyle = '#2b2b2b'; g.font = 'italic bold 40px Georgia, serif'; g.fillText('H', w - 60, cy - 14); g.fillText('B', cx + 14, 52); g.strokeStyle = '#c0392b'; g.lineWidth = 6; g.beginPath(); hist.forEach(([x, y], i) => { const X = cx + x * (w / 2 - 40), Y = cy - y * (h / 2 - 40); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke();
          const lst = hist[hist.length - 1]; if (lst) { g.fillStyle = '#c0392b'; g.beginPath(); g.arc(cx + lst[0] * (w / 2 - 40), cy - lst[1] * (h / 2 - 40), 12, 0, 7); g.fill(); } }); }
        lval.e.textContent = step === 0 ? 'B = μ₀·I / (2π·r)' : step === 1 ? 'dB = μ₀/4π · I·[dl × r] / r³' : step === 2 ? 'B = μ₀·n·I' : step === 3 ? 'B = μ·μ₀·n·I' : tx(W3('gisterezis: B(H)', 'гистерезис: B(H)', 'hysteresis: B(H)'));
      } };
    return api;
  };

  // M18: a bar magnet pushed into a coil (the galvanometer swings), pulled out (the other way: Lenz), the graphs Φ(t) and ℰ(t),
  // a rod sliding on rails in a field lighting a lamp (ℰ = BLv), a turning coil (a generator, a sine on the card), and
  // self-induction: after the switch closes, the lamp in series with a coil lights slowly.
  APP.induction = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, arrow, line, flow, card, axes, curveOn, meter } = C;
    const X0 = -1.2, Z0 = .6, PY = 1.3;
    const coil = new THREE.Group(); G.add(coil); const RC = .85, LC = 2.0; { const pts = []; const n = 10; for (let i = 0; i <= n * 32; i++) { const a = i / 32 * Math.PI * 2; pts.push(V3(-LC / 2 + LC * i / (n * 32), Math.sin(a) * RC, Math.cos(a) * RC)); } coil.add(C.tube(pts, .055, { c: '#c77d3a', m: .4, seg: n * 64 })); }
    coil.add(C.at(cyl(RC - .08, RC - .08, LC + .2, { c: '#f3e3b5', op: .35, open: true, ds: true }), 0, 0, 0)); coil.children[1].rotation.z = Math.PI / 2; coil.position.set(X0, PY, Z0);
    const mag = new THREE.Group(); G.add(mag); const mN = box3(1.1, .5, .5, { c: '#d9534f' }), mS = box3(1.1, .5, .5, { c: '#4a7fd0' }); mN.position.x = -.55; mS.position.x = .55; mag.add(mN, mS);
    const gal = meter('G', { zero: 'mid' }); gal.position.set(X0, 0, Z0 + 2.6); G.add(gal);
    const gw = wire(C, [V3(X0 + LC / 2, PY - RC, Z0), V3(X0 + LC / 2 + .2, .3, Z0 + 1.6), V3(X0 + .55, .3, Z0 + 2.6)]); const gw2 = wire(C, [V3(X0 - LC / 2, PY - RC, Z0), V3(X0 - LC / 2 - .2, .3, Z0 + 1.6), V3(X0 - .55, .3, Z0 + 2.6)]); G.add(gw, gw2);
    const ia = arrow('#e0a526', .05), ba = arrow('#7a3fc4', .06), bi = arrow('#1f9d55', .06); G.add(ia, ba, bi);
    // rails, rod, lamp
    const RA = new THREE.Group(); G.add(RA); for (const z of [Z0 - 1.1, Z0 + 1.1]) RA.add(C.at(box3(5.0, .06, .08, { c: '#cfd3da', m: .5 }), X0 + .6, .35, z)); RA.add(C.at(box3(.08, .06, 2.3, { c: '#cfd3da', m: .5 }), X0 - 1.9, .35, Z0));
    const lampR = bulb(C); lampR.position.set(X0 - 2.3, .3, Z0); RA.add(lampR); const rodR = cyl(.06, .06, 2.4, { c: '#c77d3a', m: .4 }); rodR.rotation.x = Math.PI / 2; RA.add(rodR);
    const Bdots = []; for (let i = 0; i < 15; i++) { const a = arrow('#7a3fc4', .03); RA.add(a); Bdots.push(a); } const vR = arrow('#1f9d55', .06); RA.add(vR); const iflow = flow(new THREE.LineCurve3(V3(0, 0, 0), V3(0, 0, 1)), 1, '#e0a526', .05); RA.add(iflow);
    // generator: a loop turning between poles
    const GN = new THREE.Group(); G.add(GN); const pN = box3(.8, 1.8, 2.0, { c: '#d9534f' }), pS = box3(.8, 1.8, 2.0, { c: '#4a7fd0' }); pN.position.set(X0 - 2.0, PY, Z0); pS.position.set(X0 + 2.0, PY, Z0); GN.add(pN, pS);
    const gl = new THREE.Group(); GN.add(gl); gl.add(wire(C, [V3(0, -.7, -.9), V3(0, .7, -.9), V3(0, .7, .9), V3(0, -.7, .9)], { ten: 0, r: .06, seg: 120 })); gl.position.set(X0, PY, Z0);
    // self-induction: a cell, a switch, a coil and a lamp
    const SI = new THREE.Group(); G.add(SI); const cS = cell(C); cS.position.set(X0 - .5, .35, Z0 + 2.2); SI.add(cS); const lampS = bulb(C); lampS.position.set(X0 + 2.4, .3, Z0 - .4); SI.add(lampS);
    const knife = box3(1.0, .06, .12, { c: '#cfd3da', m: .5 }); knife.geometry && 0; const kp = new THREE.Group(); kp.add(C.at(knife, .5, 0, 0)); kp.position.set(X0 + 1.4, .45, Z0 + 2.2); SI.add(kp);
    SI.add(wire(C, [V3(X0 + .4, .35, Z0 + 2.2), V3(X0 + 1.4, .4, Z0 + 2.2)]), wire(C, [V3(X0 + 2.4, .4, Z0 + 2.2), V3(X0 + 2.4, .3, Z0 + .3)]), wire(C, [V3(X0 + 2.4, .3, Z0 - .7), V3(X0 + 2.4, .3, Z0 - 1.6), V3(X0 + LC / 2 + .2, .3, Z0 - 1.6), V3(X0 + LC / 2, PY - RC, Z0)]), wire(C, [V3(X0 - LC / 2, PY - RC, Z0), V3(X0 - 2.2, .3, Z0 + .4), V3(X0 - 2.2, .3, Z0 + 2.2), V3(X0 - 1.3, .35, Z0 + 2.2)]));
    const cd = card(3.0, 2.2, null); cd.position.set(2.8, 0, -2.6); cd.rotation.y = -.25; G.add(cd);
    const lval = lab('', V3(X0, 5.2, Z0), 'val'), lI = lab('I', () => ia.visible ? ia.position.clone().add(V3(0, .45, 0)) : null, 'vec o'), lBi = lab('Bᵢ', () => bi.visible ? bi.position.clone().add(V3(.6, .4, 0)) : null, 'vec g'), lv = lab('v', () => RA.visible && vR.visible ? vR.position.clone().add(V3(.4, .35, 0)) : null, 'vec g');
    const t1 = lab('1 ' + tx(W3("g'altak", 'катушка', 'coil')), () => coil.visible ? coil.position.clone().add(V3(-.6, 1.3, .7)) : null, 'tag'), t2 = lab('2 ' + tx(W3('galvanometr', 'гальванометр', 'galvanometer')), () => gal.visible ? gal.position.clone().add(V3(1.6, 1.0, 0)) : null, 'tag'),
      t3 = lab('3 ' + tx(W3('magnit', 'магнит', 'magnet')), () => mag.visible ? mag.position.clone().add(V3(0, .6, 0)) : null, 'tag'), t4 = lab('4 ' + tx(W3('kalit', 'ключ', 'switch')), () => SI.visible ? kp.position.clone().add(V3(.5, .6, .4)) : null, 'tag');
    let step = 0, t0 = 0, hist = [], mx = 3, vm = 0;
    const t5 = lab('5 ' + tx(W3('lampa', 'лампа', 'lamp')), () => step === 3 ? lampR.position.clone().add(V3(0, 1.4, .3)) : step === 5 ? lampS.position.clone().add(V3(0, 1.4, .3)) : null, 'tag'), t6 = lab('6 ' + tx(W3('ramka', 'рамка', 'loop')), () => step === 4 ? V3(X0 - .6, PY + 1.3, Z0 + .9) : null, 'tag');
    C.key([mN, mS, pN, pS], W3("magnit qutblari: qizil N, ko'k S", 'полюсы магнита: красный N, синий S', 'magnet poles: red N, blue S'), W3("Magnit induksiya chiziqlari shimoliy (N) qutbdan chiqib janubiy (S) qutbga kiradi.", 'Линии магнитной индукции выходят из северного полюса (N) и входят в южный (S).', 'The lines of magnetic induction leave the north pole (N) and enter the south pole (S).'), { k: 'band', c: '#d9534f' });
    C.key([ba, ...Bdots], W3('B — magnit maydoni', 'B — магнитное поле', 'B — the magnetic field'), W3("Magnit (yoki qutblar) hosil qilgan maydon. G'altakdan o'tuvchi oqim Φ = B·S·cos α.", 'Поле, созданное магнитом (или полюсами). Поток через катушку Φ = B·S·cos α.', 'The field made by the magnet (or the poles). The flux through the coil is Φ = B·S·cos α.'));
    C.key(cd, W3('Φ(t) va ℰ(t) grafiklari', 'графики Φ(t) и ℰ(t)', 'graphs of Φ(t) and ℰ(t)'), W3("Binafsha — magnit oqimi Φ, qizil — induksiya EYuK ℰ. ℰ oqim eng tez o'zgarganda eng katta, oqim eng katta yoki eng kichik bo'lganda nol.", 'Фиолетовая — магнитный поток Φ, красная — ЭДС индукции ℰ. ℰ наибольшая, когда поток меняется быстрее всего, и равна нулю при наибольшем или наименьшем потоке.', 'Purple is the magnetic flux Φ, red the induced EMF ℰ. ℰ is largest where the flux changes fastest, and zero where the flux is at its largest or smallest.'));
    const api = { n: 6,
      go(i) { step = i; t0 = 0; hist = []; },
      tick(T, dt) { t0 += dt;
        const s01 = step <= 2; coil.visible = step <= 2 || step === 5; mag.visible = gal.visible = gw.visible = gw2.visible = s01; RA.visible = step === 3; GN.visible = step === 4; SI.visible = step === 5;
        let emf = 0, flux = 0;
        if (s01) { const per = step === 2 ? 3.2 : 6; const u = (t0 % per) / per; const xp = step === 0 ? 3.6 - 2.6 * Math.min(1, u * 1.6) : step === 1 ? 1.0 + 2.6 * Math.min(1, u * 1.6) : 1.0 + 2.6 * (.5 + .5 * Math.cos(u * Math.PI * 2)); const old = mx; mx = xp; vm = (mx - old) / Math.max(dt, 1e-3);
          mag.position.set(X0 + mx, PY, Z0); flux = 1 / (1 + Math.pow(Math.max(0, mx - .3) * .9, 2)); const d = 1 / (1 + Math.pow(Math.max(0, mx - .3) * .9, 2)); const dfdx = -2 * Math.max(0, mx - .3) * .81 * d * d; emf = -dfdx * vm * .9; }
        if (s01) { gal.set(Math.max(-1, Math.min(1, emf * .8))); gal.tick(dt); ia.visible = Math.abs(emf) > .05; if (ia.visible) { const s = Math.sign(emf); ia.set(V3(X0, PY + RC + .15, Z0 - .4 * s), V3(0, 0, .8 * s)); } ba.visible = true; ba.set(V3(X0 + mx - .6, PY, Z0 - .0), V3(-1.2, 0, 0)); ba.position.z = Z0 - .0; bi.visible = Math.abs(emf) > .05; if (bi.visible) bi.set(V3(X0 - LC / 2 + .2, PY + .0, Z0), V3(emf > 0 ? 1.4 : -1.4, 0, 0)); }
        else { ia.visible = ba.visible = bi.visible = false; }
        if (step === 3) { const xr = X0 - 1.2 + ((t0 * .8) % 4.4); rodR.position.set(xr, .45, Z0); vR.set(V3(xr, .6, Z0 + 1.3), V3(.9, 0, 0)); Bdots.forEach((a, i) => { const r = i % 3, c = Math.floor(i / 3); a.set(V3(X0 - 1.4 + c * 1.1, .4, Z0 - .7 + r * .7), V3(0, .6, 0)); }); lampR.glow(.6 + .2 * Math.sin(T * 9) * 0); iflow.visible = false; emf = .8; }
        if (step === 4) { const a = t0 * 1.5; gl.rotation.y = a; emf = Math.sin(a); flux = Math.cos(a); }
        // step 6 (MAT-25): close the switch, the lamp brightens slowly; after 7 s it opens, the lamp goes out, and again (9 s)
        if (step === 5) { if (t0 > 9) { t0 = 0; hist = []; } if (t0 > 7) { kp.rotation.z = .6; lampS.glow(Math.max(0, (1 - Math.exp(-6 / 1.4)) * (1 - (t0 - 7) * 3))); emf = 0; } else { const on = t0 > 1.0; kp.rotation.z = on ? 0 : .6; const I = on ? 1 - Math.exp(-(t0 - 1.0) / 1.4) : 0; lampS.glow(I); emf = I; } }
        if (step === 2 || step === 4 || step === 5) { hist.push([flux, emf]); if (hist.length > 260) hist.shift(); }
        cd.visible = step === 2 || step === 4 || step === 5; if (cd.visible && Math.floor(T * 6) !== api._f) { api._f = Math.floor(T * 6); cd.draw((g, w, h) => { const A = axes(g, w, h, 't', step === 5 ? 'I' : 'Φ, ℰ'); const n = hist.length;
          if (step !== 5) { g.strokeStyle = '#7a3fc4'; g.lineWidth = 5; g.beginPath(); hist.forEach(([f], i) => { const x = A.X(i / 260), y = A.Y(.5 + f * .42 * (step === 2 ? 1.0 : 1)); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); }
          g.strokeStyle = step === 5 ? '#e0a526' : '#c0392b'; g.lineWidth = 6; g.beginPath(); hist.forEach(([, e], i) => { const x = A.X(i / 260), y = A.Y(step === 5 ? e * .9 : .5 + Math.max(-1.1, Math.min(1.1, e * (step === 2 ? .35 : 1))) * .42); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
          g.font = 'italic bold 30px Georgia, serif'; if (step !== 5) { g.fillStyle = '#7a3fc4'; g.fillText('Φ', w - 120, 60); g.fillStyle = '#c0392b'; g.fillText('ℰ', w - 70, 60); } }); }
        lval.e.textContent = step === 0 ? 'ℰ = −dΦ/dt' : step === 1 ? tx(W3('Lens qoidasi: induksion tok sababga qarshi', 'правило Ленца: индукционный ток противодействует причине', 'Lenz’s rule: the induced current opposes its cause')) : step === 2 ? 'Φ = B·S·cos α' : step === 3 ? 'ℰ = B·L·v' : step === 4 ? 'ℰ = B·S·ω·sin ωt' : 'ℰₛ = −L·dI/dt ,  W = L·I²/2';
      } };
    return api;
  };
