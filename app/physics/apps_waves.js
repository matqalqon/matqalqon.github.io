  // ================================================================================================ oscillations, waves and optics (semester 2, M1-M6)
  // a beam of light between two points (a glowing rod): set(a, b), color(c)
  function beam(C, c = '#ff3b30', r = .05, op = .85) { const { THREE, V3 } = C;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 12, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(c), transparent: true, opacity: op, depthWrite: false }));
    const Y = V3(0, 1, 0); m.frustumCulled = false;
    m.set = (a, b) => { const d = b.clone().sub(a), L = d.length(); m.visible = L > 1e-3; if (!m.visible) return m; m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(Y, d.normalize()); m.scale.y = L; return m; };
    m.color = c2 => m.material.color.set(c2); return m; }
  // a wave packet (a photon) drawn as a wavy ink line from a to b, wiggling across the page
  function photon(C, c = '#e0a526', w = 3) { const { V3 } = C; const l = C.line(Array.from({ length: 41 }, (_, i) => V3(i * .01, 0, 0)), c, w);
    l.set = (a, b, ph = 0, amp = .16, k = 5) => { const d = b.clone().sub(a), L = d.length(); if (L < 1e-3) { l.visible = false; return l; } l.visible = true; const u = d.clone().normalize();
      let n = u.clone().cross(V3(0, 1, 0)); if (n.length() < .1) n = V3(1, 0, 0); n.normalize(); const pts = [];
      for (let i = 0; i <= 40; i++) { const s = i / 40; pts.push(a.clone().addScaledVector(u, L * s).addScaledVector(n, amp * Math.sin(Math.PI * s) * Math.sin(k * Math.PI * 2 * s - ph))); }
      l.setPts(pts); return l; }; return l; }
  // a glowing spot (a dot of light on a screen)
  function spot(C, c, r = .12) { const { THREE } = C; const m = new THREE.Mesh(new THREE.CircleGeometry(r, 28), new THREE.MeshBasicMaterial({ color: new THREE.Color(c), transparent: true, opacity: 1, side: THREE.DoubleSide, depthWrite: false })); m.renderOrder = 3; return m; }
  // the colour of light of wavelength l (nm), as CSS rgb
  function lamCol(l, k = 1) { let r = 0, g = 0, b = 0;
    if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; } else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else r = 1;
    const f = l < 420 ? .3 + .7 * (l - 380) / 40 : l > 700 ? .3 + .7 * (780 - l) / 80 : 1; const c = x => Math.round(255 * Math.pow(Math.max(0, Math.min(1, x * f * k)), .8));
    return `rgb(${c(r)},${c(g)},${c(b)})`; }

  // M1: a kymograph. A mass on a spring carries a pen; a paper band runs past and records x(t). Then the velocity and the
  // acceleration, a pendulum beside it, two oscillations added (beats), damping in a beaker of water, and a motor that drives
  // the top of the spring (resonance).
  APP.springpen = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, arrow, dashed, line, card, axes, curveOn, num } = C;
    const HX = -.4, HY = 5.4, Z0 = .2, Y0 = 2.5, PX0 = -.4, PX1 = 4.0, PY0 = 1.2, PY1 = 3.8, PZ = Z0 - .78, VP = .9;
    G.add(C.at(box3(2.4, .2, 1.8, { c: '#8a6a45' }), -2.6, .1, Z0));
    G.add(C.at(cyl(.08, .08, HY + .3, { c: '#cfd3da', m: .5 }), -2.9, (HY + .3) / 2, Z0));
    const arm = cyl(.07, .07, 2.8, { c: '#cfd3da', m: .5 }); arm.rotation.z = Math.PI / 2; arm.position.set(-1.6, HY, Z0); G.add(arm);
    const hook = box3(.24, .3, .24, { c: '#2b2b2b' }); G.add(hook);
    const spr = C.spring(.28, 14, .035); G.add(spr);
    const mass = cyl(.42, .42, .7, { c: '#c9a24a', m: .6, r: .3 }); G.add(mass);
    const pen = cyl(0, .06, .5, { c: '#2b2b2b' }); pen.rotation.x = -Math.PI / 2; pen.position.set(0, 0, -.53); mass.add(pen);
    // the paper band and its rollers
    const PW = PX1 - PX0, PH = PY1 - PY0, tex = C.canvasTex(1024, Math.round(1024 * PH / PW));
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshStandardMaterial({ map: tex, roughness: .95, side: THREE.DoubleSide })); paper.position.set((PX0 + PX1) / 2, (PY0 + PY1) / 2, PZ); G.add(paper);
    const rolls = [PX0 - .1, PX1 + .1].map(x => { const r = cyl(.14, .14, PH + .3, { c: '#e9e6dc' }); r.position.set(x, (PY0 + PY1) / 2, PZ - .1); G.add(r); return r; });
    G.add(C.at(box3(PW + .8, .16, .5, { c: '#8a6a45' }), (PX0 + PX1) / 2, PY0 - .3, PZ - .1));
    [PX0 - .1, PX1 + .1].forEach(x => G.add(C.at(cyl(.05, .05, PY0 - .3, { c: '#cfd3da' }), x, (PY0 - .3) / 2, PZ - .1)));
    G.add(dashed([V3(PX0, Y0, PZ + .03), V3(PX1, Y0, PZ + .03)], 0x1f8f68, 1.2));
    const va = arrow('#1f8d4e', .05), aa = arrow('#c0392b', .05); G.add(va, aa);
    // the pendulum (step 2)
    const PL = 2.9, PXp = -2.0, str = line([V3(PXp, HY, Z0), V3(PXp, HY - PL, Z0)], 0x2b2b2b, 1.6), bob = C.ball(.3, { c: '#7f8c9a', m: .5 }); G.add(str, bob);
    // the beaker of water and the vane (step 4)
    const bk = new THREE.Group(); G.add(bk); const glass = cyl(.72, .72, 2.1, { c: '#ffffff', op: .18, open: true }); glass.position.set(HX, 1.2, Z0); bk.add(glass);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(.68, .68, 1.85, 32), new THREE.MeshStandardMaterial({ color: 0x6fb7e6, transparent: true, opacity: .35, depthWrite: false })); water.position.set(HX, 1.1, Z0); bk.add(water);
    const rod = cyl(.03, .03, 1.5, { c: '#2b2b2b' }), vane = cyl(.5, .5, .05, { c: '#cfd3da', m: .4 }); G.add(rod, vane);
    // the motor that drives the top (step 5)
    const wheel = cyl(.45, .45, .12, { c: '#cfd3da', m: .5 }); wheel.rotation.x = Math.PI / 2; wheel.position.set(HX + 1.2, HY + .6, Z0 + .1); G.add(wheel);
    const crank = line([V3(), V3(0, 1, 0)], 0x2b2b2b, 2.4); G.add(crank);
    const cd = card(2.5, 1.8); cd.position.set(2.7, 0, 2.5); cd.rotation.y = -.2; G.add(cd);
    const lval = lab('', V3(1.6, 6.5, Z0), 'val');
    lab('k', () => spr.position.clone().add(V3(.55, spr.scale.y * .5, 0)), 'sym'); lab('m', () => mass.position.clone().add(V3(0, .1, .5)), 'sym');
    lab('x(t)', V3(PX1 - .4, PY1 + .25, PZ), 'sym');
    lab('v', () => step === 1 && va.visible ? mass.position.clone().add(V3(.75, .3, 0)) : null, 'vec g'); lab('a', () => step === 1 && aa.visible ? mass.position.clone().add(V3(-.75, .3, 0)) : null, 'vec r');
    lab('l', () => step === 2 ? V3(PXp - .25, HY - PL / 2, Z0) : null, 'sym');
    lab('1 ' + tx(W3('prujina', 'пружина', 'spring')), V3(HX - .9, HY - .9, Z0 + .3), 'tag'); lab('2 ' + tx(W3("qog'oz tasma", 'бумажная лента', 'paper band')), V3(PX1 - 1.2, PY1 + .6, PZ), 'tag');
    lab('3 ' + tx(W3('mayatnik', 'маятник', 'pendulum')), () => step === 2 ? bob.position.clone().add(V3(-.2, .55, 0)) : null, 'tag');
    lab('3 ' + tx(W3('suv', 'вода', 'water')), () => step === 4 ? V3(HX - .9, 1.9, Z0 + .6) : null, 'tag'); lab('3 ' + tx(W3('motor', 'мотор', 'motor')), () => step === 5 ? wheel.position.clone().add(V3(.4, .6, 0)) : null, 'tag');
    const W0 = 2 * Math.PI / 1.6, A = .85, B = .35; let step = 0, t = 0, x = 0, v = 0, hist = [], Om = W0, hy = 0;
    function draw() { tex.userData.c && C.redraw(tex, (g, w, h) => { g.fillStyle = '#fffdf4'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(31,143,104,.18)'; g.lineWidth = 1;
      for (let i = 1; i < 16; i++) { g.beginPath(); g.moveTo(i * w / 16, 0); g.lineTo(i * w / 16, h); g.stroke(); } for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(0, i * h / 8); g.lineTo(w, i * h / 8); g.stroke(); }
      const Y = d => h / 2 - d / (PH / 2) * h / 2, X = age => age * VP / PW * w;
      if (step === 4) { g.strokeStyle = '#c56a12'; g.setLineDash([12, 10]); g.lineWidth = 3; for (const s of [1, -1]) { g.beginPath(); for (let i = 0; i <= 60; i++) { const age = i / 60 * PW / VP, tt = t - age; if (tt < 0) break; const y = Y(s * A * Math.exp(-B * tt)); i ? g.lineTo(X(age), y) : g.moveTo(X(age), y); } g.stroke(); } g.setLineDash([]); }
      g.strokeStyle = '#1d3f8f'; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath(); hist.forEach((p, i) => { const xx = X(t - p[0]), yy = Y(p[1]); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); }); g.stroke(); }); }
    function drawRes() { cd.draw((g, w, h) => { const Ax = axes(g, w, h, 'Ω', 'A'); const f = u => { const O = u * 2 * W0, a = 1 / Math.sqrt(Math.pow(W0 * W0 - O * O, 2) + 4 * .25 * .25 * O * O) * W0 * W0 * .12; return Math.min(1, a); };
      curveOn(g, Ax, f, '#c0392b', 5); const u = Om / (2 * W0); g.fillStyle = '#1d3f8f'; g.beginPath(); g.arc(Ax.X(u), Ax.Y(f(u)), 12, 0, 7); g.fill();
      g.strokeStyle = '#999'; g.setLineDash([8, 8]); g.beginPath(); g.moveTo(Ax.X(.5), Ax.Y(0)); g.lineTo(Ax.X(.5), 18); g.stroke(); g.setLineDash([]); g.fillStyle = '#2b2b2b'; g.font = 'italic 34px Georgia'; g.fillText('ω₀', Ax.X(.5) - 18, h - 18); }); }
    C.key(str, W3("ip", 'нить', 'string'), W3("Mayatnik ipi; uzunligi l davrni belgilaydi: T = 2π√(l/g).", 'Нить маятника; её длина l задаёт период: T = 2π√(l/g).', 'The string of the pendulum; its length l sets the period: T = 2π√(l/g).'));
    C.key(cd, W3("x(t) grafigi", 'график x(t)', 'graph of x(t)'), W3("Tebranuvchi yukning siljishi vaqtga bog'liq ravishda — sinusoida.", 'Смещение груза в зависимости от времени — синусоида.', 'The displacement of the mass against time: a sine curve.'));
    const api = { n: 6,
      go(i) { step = i; t = 0; hist = []; x = A; v = 0; Om = .3 * W0; hy = 0; bk.visible = rod.visible = vane.visible = i === 4; str.visible = bob.visible = i === 2; wheel.visible = crank.visible = i === 5; cd.visible = i === 5; },
      tick(T, dt) { t += dt;
        if (step === 0 || step === 1 || step === 2) { x = A * Math.cos(W0 * t); v = -A * W0 * Math.sin(W0 * t); }
        else if (step === 3) { x = A * .5 * (Math.cos(W0 * t) + Math.cos(W0 * 1.12 * t)); v = 0; }
        else if (step === 4) { if (t > 10) { t = 0; hist = []; } x = A * Math.exp(-B * t) * Math.cos(W0 * t); }
        else { Om = W0 * (.3 + 1.4 * (.5 - .5 * Math.cos(t * 2 * Math.PI / 36))); const h0 = .14; const n = 8; for (let k = 0; k < n; k++) { const ddt = dt / n, tt = t - dt + ddt * k; hy = h0 * Math.cos(Om * tt); const acc = -W0 * W0 * (x - hy * 4.2) - 2 * .25 * v; v += acc * ddt; x += v * ddt; } x = Math.max(-1.1, Math.min(1.1, x)); }
        hist.push([t, x]); while (hist.length && t - hist[0][0] > PW / VP) hist.shift();
        const my = Y0 + x, top = HY - .15 + (step === 5 ? hy : 0); mass.position.set(HX, my, Z0); hook.position.set(HX, top + .1, Z0);
        spr.position.set(HX, my + .35, Z0); spr.scale.y = Math.max(.2, top - (my + .35));
        rolls.forEach(r => r.rotation.y += dt * VP / .14);
        va.set(V3(HX + .62, my, Z0), V3(0, v * .3, 0)); va.visible = step === 1 && va.visible; aa.set(V3(HX - .62, my, Z0), V3(0, -W0 * W0 * x * .12, 0)); aa.visible = step === 1 && aa.visible;
        if (step === 2) { const th = .38 * Math.cos(2 * Math.PI * t / 2.6); const p = V3(PXp, HY - PL * Math.cos(th), Z0 + PL * Math.sin(th)); bob.position.copy(p); str.setPts([V3(PXp, HY, Z0), p]); }
        if (step === 4) { rod.position.set(HX, my - .35 - .75, Z0); vane.position.set(HX, my - 1.5, Z0); }
        if (step === 5) { wheel.rotation.y = 0; wheel.rotation.z = Om * t; const pin = V3(HX + 1.2 + .35 * Math.cos(Om * t + Math.PI), HY + .6 + .35 * Math.sin(Om * t + Math.PI), Z0 + .2); crank.setPts([pin, hook.position.clone()]); drawRes(); }
        draw();
        const f = num; lval.e.textContent = step === 0 ? 'x = A·cos(ωt) · T = 2π√(m/k)' : step === 1 ? `x = ${f(x, 2)} · v = ${f(v * .3, 2)} · a = −ω²x` : step === 2 ? 'T = 2π√(l/g)'
          : step === 3 ? 'x = x₁ + x₂ · ω₂ ≈ ω₁' : step === 4 ? `A = A₀·exp(−βt) · A/A₀ = ${f(Math.exp(-B * t), 2)}` : `Ω/ω₀ = ${f(Om / W0, 2)}`; } };
    return api;
  };

  // M2: an LC circuit on the page. A charged capacitor (plates with charges and a field) and a coil: the charge swings back and
  // forth, the energy passes from the electric field (an orange tube) to the magnetic field (a blue tube); an oscilloscope card
  // draws q(t). Then a resistor (damping), an AC source swept in frequency (resonance), and alternating current values.
  APP.lc = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, arrow, flow, gauge, card, axes, curveOn, num } = C;
    const Z0 = .2, XA = -2.9, XB = -2.1, PYc = 1.3, CX0 = .4, CX1 = 2.4, CY = 1.1, CR = .55;
    const pA = box3(.1, 1.9, 1.9, { c: '#cfd3da', m: .5 }), pB = box3(.1, 1.9, 1.9, { c: '#cfd3da', m: .5 }); pA.position.set(XA, PYc, Z0); pB.position.set(XB, PYc, Z0); G.add(pA, pB);
    const hp = []; for (let i = 0; i <= 360; i++) { const s = i / 360, a = s * 10 * Math.PI * 2; hp.push(V3(CX0 + (CX1 - CX0) * s, CY + CR * Math.cos(a), Z0 + CR * Math.sin(a))); }
    const coil = C.tube(hp, .05, { c: '#c77d3a', m: .4, seg: 720 }); G.add(coil);
    const wA = [V3(XA, PYc - .95, Z0), V3(XA, .3, Z0), V3(XA, .3, -1.5), V3(CX0, .3, -1.5), V3(CX0, .3, Z0), V3(CX0, CY + CR, Z0)], wB = [V3(XB, PYc - .95, Z0), V3(XB, .3, Z0), V3(XB, .3, 1.9), V3(CX1, .3, 1.9), V3(CX1, .3, Z0), V3(CX1, CY + CR, Z0)];
    G.add(wire(C, wA), wire(C, wB)); const fa = flow(new THREE.CatmullRomCurve3(wA, false, 'catmullrom', 0), 12, '#1f5fb5', .06), fb = flow(new THREE.CatmullRomCurve3(wB, false, 'catmullrom', 0), 14, '#1f5fb5', .06); G.add(fa, fb);
    const res = resistor(C, 1.2); res.position.set(-.6, .45, 1.9); G.add(res);
    const src = cyl(.45, .45, .5, { c: '#f4f1e8' }); src.position.set(.9, .55, 1.9); G.add(src);
    const srcF = new THREE.Mesh(new THREE.CircleGeometry(.38, 28), new THREE.MeshBasicMaterial({ map: C.canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2b2b2b'; g.lineWidth = 8; g.beginPath(); for (let x = 14; x <= 114; x++) { const y = 64 - 30 * Math.sin((x - 14) / 100 * Math.PI * 2); x === 14 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }) }));
    srcF.rotation.x = -Math.PI / 2; srcF.position.set(.9, .81, 1.9); G.add(srcF);
    const qs = []; for (let i = 0; i < 18; i++) { const s = signMesh(C, 1, 0xc0392b, .6); s.rotation.y = Math.PI / 2; G.add(s); qs.push(s); }
    const ea = []; for (let i = 0; i < 9; i++) { const a = arrow('#7a3fc4', .04); G.add(a); ea.push(a); }
    const ba = []; for (let i = 0; i < 3; i++) { const a = arrow('#1f5fb5', .06); G.add(a); ba.push(a); }
    const gE = gauge('#e0a526', 2.4, .18), gB = gauge('#1f5fb5', 2.4, .18); gE.position.set(3.7, 0, -1.1); gB.position.set(3.7, 0, .2); G.add(gE, gB);
    const cd = card(3.6, 1.8); cd.position.set(-.4, 0, -2.7); G.add(cd);
    const lval = lab('', V3(.2, 5.2, Z0), 'val');
    lab('C', V3((XA + XB) / 2, PYc + 1.3, Z0), 'sym'); lab('L', V3((CX0 + CX1) / 2, CY + 1.0, Z0), 'sym'); lab('R', () => step === 2 ? res.position.clone().add(V3(0, .6, 0)) : null, 'sym');
    lab('Wₑ', () => gE.top(), 'vec o'); lab('Wₘ', () => gB.top(), 'vec b'); lab('E', () => ea[4].visible ? V3((XA + XB) / 2, PYc + .25, Z0 + .3) : null, 'vec p'); lab('B', () => ba[1].visible ? V3((CX0 + CX1) / 2, CY + .2, Z0 + .9) : null, 'vec b');
    lab('1 ' + tx(W3('kondensator', 'конденсатор', 'capacitor')), V3(XA - .6, PYc + 1.0, Z0 - 1), 'tag'); lab('2 ' + tx(W3("g'altak", 'катушка', 'coil')), V3(CX1 + .2, CY + .9, Z0 - .9), 'tag');
    lab('3 ' + tx(W3('generator', 'генератор', 'AC source')), () => step >= 3 ? src.position.clone().add(V3(0, .9, .4)) : null, 'tag');
    const W0 = 2 * Math.PI / 3.2; let step = 0, t = 0, q = 1, i = 0, hist = [], Om = W0;
    const Qres = O => W0 * W0 / Math.sqrt(Math.pow(W0 * W0 - O * O, 2) + 4 * .3 * .3 * O * O) * .3;
    function scope() { cd.draw((g, w, h) => {
      if (step === 3) { const Ax = axes(g, w, h, 'Ω', 'I₀'); const f = u => Math.min(1, Qres(u * 2 * W0) * u * 2 * W0 / W0 * .9); curveOn(g, Ax, f, '#c0392b', 5); const u = Om / (2 * W0); g.fillStyle = '#1d3f8f'; g.beginPath(); g.arc(Ax.X(u), Ax.Y(f(u)), 12, 0, 7); g.fill(); g.fillStyle = '#2b2b2b'; g.font = 'italic 32px Georgia'; g.fillText('ω₀ = 1/√(LC)', Ax.X(.52), 60); return; }
      g.fillStyle = '#10241c'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,255,180,.15)'; g.lineWidth = 1; for (let k = 1; k < 10; k++) { g.beginPath(); g.moveTo(k * w / 10, 0); g.lineTo(k * w / 10, h); g.stroke(); } for (let k = 1; k < 6; k++) { g.beginPath(); g.moveTo(0, k * h / 6); g.lineTo(w, k * h / 6); g.stroke(); }
      const X = s => w - (t - s) / 6 * w, Y = v => h / 2 - v * h * .4;
      const tr = (j, c) => { g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); hist.forEach((p, k) => { k ? g.lineTo(X(p[0]), Y(p[j])) : g.moveTo(X(p[0]), Y(p[j])); }); g.stroke(); };
      if (step === 4) { g.strokeStyle = '#ffd34d'; g.setLineDash([14, 10]); g.lineWidth = 3; for (const s of [1, -1]) { g.beginPath(); g.moveTo(0, Y(s / Math.SQRT2)); g.lineTo(w, Y(s / Math.SQRT2)); g.stroke(); } g.setLineDash([]); g.fillStyle = '#ffd34d'; g.font = 'italic bold 30px Georgia'; g.fillText('I = I₀/√2', 16, Y(1 / Math.SQRT2) - 10); }
      if (step !== 4) tr(1, '#ff6b5a'); tr(2, '#6fd3ff'); g.font = 'bold 30px Georgia'; g.fillStyle = '#ff6b5a'; if (step !== 4) g.fillText('q', 16, 40); g.fillStyle = '#6fd3ff'; g.fillText('i', 50, 40); }); }
    C.key([fa, fb], W3("tok (elektronlar)", 'ток (электроны)', 'current (electrons)'), W3("Ko'k nuqtalar kondensator va g'altak orasida borib-keladi; tok yo'nalishi har yarim davrda almashinadi.", 'Синие точки бегают между конденсатором и катушкой; направление тока меняется каждые полпериода.', 'The blue dots run to and fro between the capacitor and the coil; the current reverses every half period.'));
    C.key(ea, W3("E — kondensatordagi elektr maydon", 'E — электрическое поле конденсатора', 'E — the electric field in the capacitor'), W3("Kondensator zaryadlanganda paydo bo'ladi: energiya Wₑ = q²/2C.", 'Появляется, когда конденсатор заряжен: энергия Wₑ = q²/2C.', 'It appears when the capacitor is charged: energy Wₑ = q²/2C.'));
    C.key(ba, W3("B — g'altakdagi magnit maydon", 'B — магнитное поле катушки', 'B — the magnetic field in the coil'), W3("Tok o'tganda paydo bo'ladi: energiya Wₘ = LI²/2.", 'Появляется при токе: энергия Wₘ = LI²/2.', 'It appears when current flows: energy Wₘ = LI²/2.'));
    C.key(gE, W3("elektr energiyasi Wₑ", 'энергия электрического поля Wₑ', 'electric energy Wₑ'), W3("Sariq ustun.", 'Жёлтый столбик.', 'The yellow column.'), { k: 'band', c: '#e0a526' });
    C.key(gB, W3("magnit energiyasi Wₘ", 'энергия магнитного поля Wₘ', 'magnetic energy Wₘ'), W3("Ko'k ustun. Ikkala ustun yig'indisi (qarshilik bo'lmasa) o'zgarmaydi.", 'Синий столбик. Сумма столбиков (без сопротивления) постоянна.', 'The blue column. Without resistance the two together stay the same.'), { k: 'band', c: '#1f5fb5' });
    C.key(cd, W3("q(t) va i(t) grafiklari", 'графики q(t) и i(t)', 'graphs of q(t) and i(t)'), W3("Zaryad va tok garmonik tebranadi; ular chorak davrga siljigan.", 'Заряд и ток колеблются гармонически со сдвигом на четверть периода.', 'The charge and current swing harmonically, a quarter period apart.'));
    const api = { n: 5,
      go(k) { step = k; t = 0; hist = []; res.visible = k === 2; src.visible = srcF.visible = k >= 3; Om = .3 * W0; },
      tick(T, dt) { t += dt;
        if (step === 0) { q = 1; i = 0; }
        else if (step === 1) { q = Math.cos(W0 * t); i = -Math.sin(W0 * t); }
        else if (step === 2) { if (t > 12) { t = 0; hist = []; } const e = Math.exp(-.28 * t); q = e * Math.cos(W0 * t); i = -e * Math.sin(W0 * t); }
        else if (step === 3) { Om = W0 * (.3 + 1.4 * (.5 - .5 * Math.cos(t * 2 * Math.PI / 30))); const Q = Math.min(1.1, Qres(Om)); q = Q * Math.cos(Om * t); i = -Math.min(1, Q * Om / W0) * Math.sin(Om * t); }
        else { q = 0; i = Math.sin(W0 * t); }
        hist.push([t, q, i]); while (hist.length && t - hist[0][0] > 6) hist.shift();
        const n = Math.round(Math.abs(q) * 9); qs.forEach((s, k) => { const pos = k < 9, kk = k % 9, on = kk < n; s.visible = on && step !== 4; const left = pos === (q > 0); s.children.forEach(c => c.material.color.set(pos ? 0xc0392b : 0x1f5fb5)); s.children[1] && (s.children[1].visible = pos);
          s.position.set(left ? XA - .1 : XB + .1, PYc - .6 + (kk % 3) * .6, Z0 - .6 + Math.floor(kk / 3) * .6); });
        // step 1 (MAT-25): no current, but the field lines shimmer from + to −, so the class sees where E points
        const sh = step === 0 ? .12 : 0; ea.forEach((a, k) => { a.set(V3(XA + .08, PYc - .6 + (k % 3) * .6, Z0 - .6 + Math.floor(k / 3) * .6), V3(.64 * q * (1 - sh + sh * Math.sin(T * 4 - k * .9)), 0, 0)); a.visible = step !== 4 && Math.abs(q) > .08; });
        ba.forEach((a, k) => { a.set(V3(CX0 + .2 + k * .6, CY, Z0), V3(1.0 * i, 0, 0)); a.visible = Math.abs(i) > .08; });
        fa.speed = fb.speed = i * 2.2; fa.visible = fb.visible = Math.abs(i) > .03; fa.step(dt); fb.step(dt);
        gE.set(step === 4 ? 0 : q * q); gB.set(i * i); scope();
        const f = num; lval.e.textContent = step === 0 ? 'Wₑ = q²/(2C) · i = 0' : step === 1 ? `q = q₀·cos(ωt) · ω = 1/√(LC) · Wₑ + Wₘ = const` : step === 2 ? `q = q₀·exp(−βt)·cos(ωt) · β = R/(2L)`
          : step === 3 ? `Ω/ω₀ = ${f(Om / W0, 2)} · I₀ = U₀/√(R² + (ΩL − 1/(ΩC))²)` : 'I = I₀/√2 · U = U₀/√2'; } };
    return api;
  };

  // M3: waves along two rows of beads (a rope and a spring of beads): a transverse wave, a longitudinal one, the wavelength and the
  // speed, two pulses passing through each other, a standing wave with its nodes, and a ripple tank with two coherent sources.
  APP.waves = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, arrow, dashed, line, num } = C;
    const LAM0 = 2.7, N = 44, X0 = -4.2, X1 = 3.9, ZT = 1.5, ZL = -1.3, YB = .95, dx = (X1 - X0) / (N - 1);
    G.add(C.at(box3(X1 - X0 + 1.2, .12, .6, { c: '#8a6a45' }), (X0 + X1) / 2, .06, ZT), C.at(box3(X1 - X0 + 1.2, .12, .6, { c: '#8a6a45' }), (X0 + X1) / 2, .06, ZL));
    const bT = [], bL = []; for (let k = 0; k < N; k++) { const a = C.ball(.1, { c: k === 20 ? '#c0392b' : '#3b6fb5' }), b = C.ball(.1, { c: k === 20 ? '#c0392b' : '#3b6fb5' }); G.add(a, b); bT.push(a); bL.push(b); }
    const rope = line(bT.map(() => V3()), 0x2b2b2b, 2), sprL = line(Array.from({ length: (N - 1) * 6 + 1 }, () => V3()), 0x555555, 1.4); G.add(rope, sprL);
    const pad = box3(.12, .9, .6, { c: '#c9a24a' }); G.add(pad);
    const nodes = []; for (let k = 0; k < 9; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(.17, .03, 8, 24), new THREE.MeshBasicMaterial({ color: 0x2b2b2b })); G.add(r); nodes.push(r); }
    const lamL = line([V3(0, 0, 0), V3(LAM0, 0, 0)], 0xc56a12, 3.2), vA = arrow('#1f8d4e', .05); G.add(lamL, vA);
    // the ripple tank (step 5)
    const tank = new THREE.Group(); G.add(tank); const NX = 96, NZ = 64, TW = 8.0, TD = 5.4;
    const wg = new THREE.PlaneGeometry(TW, TD, NX, NZ); wg.rotateX(-Math.PI / 2); const wm = new THREE.Mesh(wg, new THREE.MeshStandardMaterial({ color: 0x7cc4ef, roughness: .25, metalness: .1, transparent: true, opacity: .92 })); wm.position.set(-.1, .55, .1); tank.add(wm);
    tank.add(C.at(box3(TW + .3, .5, TD + .3, { c: '#ffffff', op: .15 }), -.1, .35, .1));
    const S1 = V3(-3.6, 0, -.8), S2 = V3(-3.6, 0, 1.0), dip = [S1, S2].map(s => { const d = cyl(.05, .05, 1.0, { c: '#2b2b2b' }); d.position.set(s.x - .1, 1.1, s.z + .1); tank.add(d); return d; });
    const pos0 = wg.attributes.position.array.slice();
    const lval = lab('', V3(0, 4.6, .2), 'val');
    lab('1 ' + tx(W3("ko'ndalang", 'поперечная', 'transverse')), () => step < 5 ? V3(X0 + .6, 2.1, ZT + .2) : null, 'tag'); lab('2 ' + tx(W3("bo'ylama", 'продольная', 'longitudinal')), () => step === 1 || step === 0 ? V3(X0 + .6, 1.8, ZL) : null, 'tag');
    lab('λ', () => step === 2 ? lamL.position.clone().add(V3(lamW / 2, .3, 0)) : null, 'vec o'); lab('v', () => step === 2 ? vA.position.clone().add(V3(.4, .35, 0)) : null, 'vec g');
    lab(tx(W3('tugun', 'узел', 'node')), () => step === 4 ? nodes[2].position.clone().add(V3(0, -.45, .3)) : null, 'sym'); lab(tx(W3("do'nglik", 'пучность', 'antinode')), () => step === 4 ? V3(X0 + 3 * Lh / 2, YB + 1.25, ZT) : null, 'sym');
    lab(tx(W3('siqilish', 'сжатие', 'compression')), () => step === 1 ? V3(compX, 1.6, ZL) : null, 'sym');
    lab('S₁', () => step === 5 ? V3(S1.x, 1.8, S1.z) : null, 'sym'); lab('S₂', () => step === 5 ? V3(S2.x, 1.8, S2.z) : null, 'sym');
    const A = .55, LAM = 2.7, V = 1.6, K = 2 * Math.PI / LAM, W = K * V, Lh = (X1 - X0) / 4; let step = 0, t = 0, lamW = LAM, compX = 0;
    C.key(rope, W3("ko'ndalang to'lqin", 'поперечная волна', 'transverse wave'), W3("Zarralar to'lqin yo'nalishiga tik tebranadi.", 'Частицы колеблются поперёк направления волны.', 'The particles swing across the direction of the wave.'));
    C.key(sprL, W3("bo'ylama to'lqin", 'продольная волна', 'longitudinal wave'), W3("Prujina o'ramlari to'lqin bo'ylab siqiladi va kengayadi.", 'Витки пружины сжимаются и расходятся вдоль волны.', 'The coils of the spring crowd and spread along the wave.'));
    const api = { n: 6,
      go(i) { step = i; t = 0; const rows = i < 5; bT.concat(bL).forEach(b => b.visible = rows); rope.visible = sprL.visible = pad.visible = rows; tank.visible = i === 5; lamL.visible = i === 2; nodes.forEach(n => n.visible = i === 4); vA.visible = false; },
      tick(T, dt) { t += dt; const f = num;
        if (step < 5) {
          const yT = bT.map((b, k) => { const x = X0 + k * dx; let y = 0;
            if (step === 0 || step === 2) { const ph = W * t - K * (x - X0); y = ph > 0 ? A * Math.sin(ph) : 0; }
            else if (step === 3) { const c = (t % 8) * V * 1.1, g = s => Math.exp(-s * s / .35); y = A * 1.1 * (g(x - (X0 - 1) - c) + g(x - (X1 + 1) + c)); }
            else if (step === 4) y = A * Math.sin(Math.PI * (x - X0) / Lh) * Math.cos(W * t);
            b.position.set(x, YB + y, ZT); return b.position; });
          rope.setPts(yT.map(p => p.clone()));
          pad.position.set(X0 - .3, YB + (step === 0 || step === 2 ? A * Math.sin(Math.max(0, W * t)) : 0), ZT);
          const xs = bL.map((b, k) => { const x0 = X0 + k * dx, ph = W * t - K * (x0 - X0), s = step === 1 ? (ph > 0 ? .24 * Math.sin(ph) : 0) : 0; b.position.set(x0 + s, YB, ZL); return x0 + s; });
          const sp = []; for (let k = 0; k < N - 1; k++) for (let j = 0; j < 6; j++) { const u = j / 6, x = xs[k] + (xs[k + 1] - xs[k]) * u; sp.push(V3(x, YB + (j % 2 ? .13 : -.13) * (j === 0 ? 0 : 1), ZL)); } sp.push(V3(xs[N - 1], YB, ZL)); sprL.setPts(sp);
          if (step === 1) { let best = 0, bi = 1; for (let k = 1; k < N - 1; k++) { const d = xs[k + 1] - xs[k - 1]; if (k > 2 && (best === 0 || d < best)) { best = d; bi = k; } } compX = xs[bi]; }
          if (step === 2) { const front = Math.min(X0 + V * t, X1); const P2 = 2 * Math.PI, ph = ((W * t - Math.PI / 2) % P2 + P2) % P2; let xc = X0 + ph / K; while (xc + 2 * LAM < front) xc += LAM;
            const ok = xc + LAM < front; lamL.visible = ok; lamW = LAM; lamL.position.set(xc, YB + A + .25, ZT);
            vA.set(V3(xc, YB + A + .7, ZT), V3(.9, 0, 0)); vA.visible = ok; }
          if (step === 4) nodes.forEach((n, k) => { n.visible = k <= 4; n.position.set(X0 + k * Lh, YB, ZT); n.rotation.y = Math.PI / 2; });
        } else {
          const p = wg.attributes.position, k = 2 * Math.PI / .85, w = 2 * Math.PI * .9;
          for (let j = 0; j < p.count; j++) { const x = pos0[j * 3] - .1, z = pos0[j * 3 + 2] + .1; let h = 0; for (const s of [S1, S2]) { const r = Math.hypot(x - s.x, z - s.z); h += .09 * Math.sin(k * r - w * t) / Math.sqrt(r + .3); } p.setY(j, h); }
          p.needsUpdate = true; wg.computeVertexNormals(); dip.forEach(d => d.position.y = 1.1 + .06 * Math.sin(w * t));
        }
        lval.e.textContent = step === 0 ? 'y = A·sin(ωt − kx) · k = 2π/λ' : step === 1 ? tx(W3("zarralar to'lqin bo'ylab tebranadi", 'частицы колеблются вдоль волны', 'particles oscillate along the wave')) : step === 2 ? `v = λ·ν · λ = ${f(LAM, 1)} · v = ${f(V, 1)}`
          : step === 3 ? 'y = y₁ + y₂' : step === 4 ? 'y = 2A·sin(kx)·cos(ωt)' : 'Δ = r₂ − r₁ = m·λ'; } };
    return api;
  };

  // M4: a dipole antenna sends an electromagnetic wave along the page: E (red) and B (blue) arrows, in phase and at right angles;
  // the displacement current in a capacitor (a changing E makes a ring of B), the Umov–Poynting vector, and the scale of waves.
  APP.antenna = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, arrow, dashed, line, card, flow, num } = C;
    const AX = -3.7, AY = 2.3, Z0 = .4, NP = 28, WX0 = -3.0, WX1 = 4.1;
    G.add(C.at(cyl(.06, .06, 1.6, { c: '#cfd3da', m: .5 }), AX, AY + 1.05, Z0), C.at(cyl(.06, .06, 1.6, { c: '#cfd3da', m: .5 }), AX, AY - 1.05, Z0));
    const gen = box3(.6, .5, .6, { c: '#f4f1e8' }); gen.position.set(AX, AY, Z0); G.add(gen); G.add(C.at(cyl(.05, .05, AY - 1.85, { c: '#2b2b2b' }), AX, (AY - 1.85) / 2, Z0));
    G.add(C.at(box3(1.2, .12, 1.2, { c: '#8a6a45' }), AX, .06, Z0));
    const qp = C.ball(.17, { c: '#c0392b' }), qm = C.ball(.17, { c: '#1f5fb5' }); G.add(qp, qm);
    const axis = dashed([V3(WX0, AY, Z0), V3(WX1 + .3, AY, Z0)], 0x2b2b2b, 1.2); G.add(axis);
    const eA = [], bA = [], sA = []; for (let k = 0; k < NP; k++) { const e = arrow('#c0392b', .035), b = arrow('#1f5fb5', .035); G.add(e, b); eA.push(e); bA.push(b); } for (let k = 0; k < 6; k++) { const s = arrow('#1f8d4e', .06); G.add(s); sA.push(s); }
    const eL = line(eA.map(() => V3()), 0xc0392b, 2.2), bL = line(bA.map(() => V3()), 0x1f5fb5, 2.2); G.add(eL, bL);
    // the capacitor with the displacement current (step 2)
    const cap = new THREE.Group(); G.add(cap); const D1 = cyl(1.0, 1.0, .08, { c: '#cfd3da', m: .5 }), D2 = cyl(1.0, 1.0, .08, { c: '#cfd3da', m: .5 }); D1.rotation.z = D2.rotation.z = Math.PI / 2; D1.position.set(-.5, AY, Z0); D2.position.set(.5, AY, Z0); cap.add(D1, D2);
    const cw1 = [V3(-3.2, AY, Z0), V3(-.54, AY, Z0)], cw2 = [V3(.54, AY, Z0), V3(3.6, AY, Z0)]; cap.add(wire(C, cw1), wire(C, cw2)); const cf1 = flow(new THREE.CatmullRomCurve3(cw1), 8, '#1f5fb5', .06), cf2 = flow(new THREE.CatmullRomCurve3(cw2), 8, '#1f5fb5', .06); cap.add(cf1, cf2);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.45, .03, 8, 60), new THREE.MeshBasicMaterial({ color: 0x1f5fb5 })); ring.rotation.y = Math.PI / 2; ring.position.set(0, AY, Z0); cap.add(ring);
    const rA = []; for (let k = 0; k < 6; k++) { const a = arrow('#1f5fb5', .05); cap.add(a); rA.push(a); } const cE = []; for (let k = 0; k < 5; k++) { const a = arrow('#c0392b', .04); cap.add(a); cE.push(a); }
    const spec = card(7.6, 1.5, null, { stand: false, tilt: -1.2 }); spec.position.set(.2, .3, -2.7); G.add(spec);
    const BANDS = [[tx(W3("radio", 'радио', 'radio')), '#9aa7b8'], [tx(W3('mikroto\'lqin', 'СВЧ', 'microwave')), '#a9b8a0'], [tx(W3('infraqizil', 'ИК', 'infrared')), '#c98c7a'], ['', ''], [tx(W3('ultrabinafsha', 'УФ', 'ultraviolet')), '#a58bd6'], [tx(W3('rentgen', 'рентген', 'X-ray')), '#8fa3c9'], ['γ', '#7d8a9e']];
    let specU = 0;
    function drawSpec() { spec.draw((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); const bw = w / 7;
      BANDS.forEach(([n, c], k) => { if (k === 3) { const gr = g.createLinearGradient(k * bw, 0, (k + 1) * bw, 0); for (let i = 0; i <= 6; i++) gr.addColorStop(i / 6, lamCol(700 - i * 50)); g.fillStyle = gr; } else g.fillStyle = c; g.fillRect(k * bw + 4, 60, bw - 8, h - 170);
        g.fillStyle = '#2b2b2b'; g.font = 'bold 34px Outfit, Arial'; g.textAlign = 'center'; g.fillText(k === 3 ? tx(W3("ko'rinadigan", 'видимый', 'visible')) : n, k * bw + bw / 2, h - 60); });
      g.font = 'italic 30px Georgia'; ['10³ m', '10⁻² m', '10⁻⁵ m', '0,5 μm', '10⁻⁸ m', '10⁻¹⁰ m', '10⁻¹² m'].forEach((s, k) => g.fillText(k === 3 ? '0,4–0,76 μm' : s, k * bw + bw / 2, 44));
      g.textAlign = 'left'; const x = specU * w; g.fillStyle = '#c0392b'; g.beginPath(); g.moveTo(x, 60); g.lineTo(x - 16, 20 + 40); g.lineTo(x + 16, 60); g.fill(); g.fillRect(x - 3, 60, 6, h - 170); }); }
    const lval = lab('', V3(.4, 5.4, Z0), 'val');
    lab('E', () => eA[10].visible ? eA[10].position.clone().add(V3(0, 1.35, 0)) : null, 'vec r'); lab('B', () => bA[12].visible && step !== 2 ? bA[12].position.clone().add(V3(0, .2, 1.3)) : null, 'vec b');
    lab('c', () => step === 1 ? V3(WX1 + .2, AY + .4, Z0) : null, 'vec k'); lab('S', () => step === 3 ? sA[4].position.clone().add(V3(.4, .3, 0)) : null, 'vec g');
    lab('1 ' + tx(W3('antenna', 'антенна', 'antenna')), V3(AX - .2, AY + 2.2, Z0), 'tag'); lab(tx(W3('siljish toki', 'ток смещения', 'displacement current')), () => step === 2 ? V3(0, AY + 1.8, Z0) : null, 'tag');
    const W = 2 * Math.PI * .45; let step = 0, t = 0, LAMv = 3.6;
    C.key(eL, W3("E — elektr maydon to'lqini", 'E — волна электрического поля', 'E — the electric field wave'), W3("Qizil — elektr maydon; u B ga va tarqalish yo'nalishiga tik.", 'Красная — электрическое поле; оно перпендикулярно B и направлению распространения.', 'Red is the electric field; it is at right angles to B and to the direction of travel.'));
    C.key(bL, W3("B — magnit maydon to'lqini", 'B — волна магнитного поля', 'B — the magnetic field wave'), W3("Ko'k — magnit maydon; E bilan bir fazada tebranadi.", 'Синяя — магнитное поле; колеблется в одной фазе с E.', 'Blue is the magnetic field; it swings in step with E.'));
    C.key(sA, W3("S — energiya oqimi", 'S — поток энергии', 'S — energy flow'), W3("Yashil strelkalar to'lqin energiyani tashiydigan yo'nalish (Umov–Poynting vektori).", 'Зелёные стрелки — направление переноса энергии волной (вектор Умова–Пойнтинга).', 'The green arrows show which way the wave carries energy (the Poynting vector).'));
    C.key(axis, W3("tarqalish o'qi", 'ось распространения', 'axis of travel'), W3("To'lqin shu chiziq bo'ylab c tezlikda yuradi.", 'Волна бежит вдоль этой линии со скоростью c.', 'The wave runs along this line at speed c.'), { k: 'dash', c: '#2b2b2b' });
    const api = { n: 5,
      go(i) { step = i; t = 0; cap.visible = i === 2; spec.visible = i === 4; axis.visible = i !== 2; sA.forEach(s => s.visible = false); specU = .05; },
      tick(T, dt) { t += dt; const f = num;
        if (step === 4) { specU = .06 + .88 * (.5 - .5 * Math.cos(t * 2 * Math.PI / 24)); LAMv = 6 * Math.pow(.08, specU); drawSpec(); } else LAMv = 3.6;
        const K = 2 * Math.PI / LAMv, front = step === 0 ? WX0 + 1.9 * t : 1e9, ec = step === 4 ? (specU > 3 / 7 && specU < 4 / 7 ? lamCol(700 - (specU - 3 / 7) * 7 * 320) : '#c0392b') : '#c0392b';
        const cq = Math.cos(W * t); qp.position.set(AX, AY + (cq > 0 ? 1 : -1) * (.3 + .9 * Math.abs(cq)), Z0 + .12); qm.position.set(AX, AY - (cq > 0 ? 1 : -1) * (.3 + .9 * Math.abs(cq)), Z0 + .12);
        const showW = step !== 2, eP = [], bP = [];
        for (let k = 0; k < NP; k++) { const x = WX0 + (WX1 - WX0) * k / (NP - 1), ph = K * (x - WX0) - W * t, E = Math.sin(-ph) * 1.1, on = showW && x < front;
          eA[k].set(V3(x, AY, Z0), V3(0, E, 0)); eA[k].visible = on && eA[k].visible; eA[k].mat.color.set(ec); eA[k].mat.emissive.set(ec);
          bA[k].set(V3(x, AY, Z0), V3(0, 0, E)); bA[k].visible = on && step > 0 && bA[k].visible;
          eP.push(V3(x, AY + (on ? E : 0), Z0)); bP.push(V3(x, AY, Z0 + (on && step > 0 ? E : 0))); }
        eL.setPts(eP); bL.setPts(bP); eL.visible = showW; bL.visible = showW && step > 0;
        sA.forEach((s, k) => { const x = -1.6 + k * .95, E = Math.sin(W * t - K * (x - WX0)); s.set(V3(x, AY + .02, Z0 - .02), V3(1.0 * E * E + .001, 0, 0)); s.visible = step === 3 && E * E > .05; });
        if (step === 2) { const Ev = Math.cos(W * t), dE = -Math.sin(W * t); cE.forEach((a, k) => { a.set(V3(-.44, AY - .6 + k * .3, Z0), V3(.88 * Ev, 0, 0)); a.visible = Math.abs(Ev) > .08; });
          rA.forEach((a, k) => { const th = k / 6 * Math.PI * 2, p = V3(0, AY + 1.45 * Math.cos(th), Z0 + 1.45 * Math.sin(th)), tg = V3(0, -Math.sin(th), Math.cos(th)).multiplyScalar(.7 * dE); a.set(p, tg); a.visible = Math.abs(dE) > .08; });
          cf1.speed = cf2.speed = dE * 2; cf1.step(dt); cf2.step(dt); }
        lval.e.textContent = step === 0 ? tx(W3('tebranayotgan zaryadlar to\'lqin chiqaradi', 'колеблющиеся заряды излучают волну', 'oscillating charges radiate a wave')) : step === 1 ? 'E ⊥ B ⊥ c · c = 1/√(ε₀μ₀) ≈ 3·10⁸ m/s'.replace('m/s', C.un('m/s'))
          : step === 2 ? 'j = ε₀·∂E/∂t' : step === 3 ? 'S = E × H' : `λ ≈ ${['10³ m', '10⁻² m', '10⁻⁵ m', '0,5 μm', '10⁻⁸ m', '10⁻¹⁰ m', '10⁻¹² m'][Math.min(6, Math.floor(specU * 7))]}`; } };
    return api;
  };

  // M5: interference. A laser, two slits and a screen: circular wavelets from both slits, the fringes on the screen, the path
  // difference to a point P, the colour of the light changing the fringe spacing, a soap film in a wire loop, and Newton's rings.
  APP.young = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, line, dashed, num } = C;
    const LX = -4.3, SX = -2.4, KX = 3.9, Y = 1.3, Z0 = .2, D = .5, L = KX - SX;
    const bench = new THREE.Group(); G.add(bench);
    bench.add(C.at(box3(8.8, .14, .9, { c: '#5b5f66', m: .4 }), -.2, .07, Z0));
    const laser = cyl(.22, .22, 1.2, { c: '#2b2b2b' }); laser.rotation.z = Math.PI / 2; laser.position.set(LX, Y, Z0); bench.add(laser); bench.add(C.at(box3(.3, Y - .2, .3, { c: '#5b5f66' }), LX, (Y - .2) / 2 + .14, Z0));
    const bm = beam(C, '#ff3b30', .045); bench.add(bm);
    const segs = [[-1.4, Z0 - D / 2 - .04], [Z0 - D / 2 + .04, Z0 + D / 2 - .04], [Z0 + D / 2 + .04, 1.8]];
    segs.forEach(([a, b]) => bench.add(C.at(box3(.08, 2.0, b - a, { c: '#3b352c' }), SX, Y, (a + b) / 2)));
    const scrT = C.canvasTex(1024, 128), scr = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.2), new THREE.MeshBasicMaterial({ map: scrT, side: THREE.DoubleSide })); scr.rotation.y = -Math.PI / 2; scr.position.set(KX, Y, Z0); bench.add(scr);
    bench.add(C.at(box3(.06, 2.4, 3.8, { c: '#f4f1e8' }), KX + .05, Y, Z0));
    const arcs = []; for (let s = 0; s < 2; s++) for (let j = 0; j < 9; j++) { const l = line(Array.from({ length: 41 }, () => V3()), s ? 0x1f8d4e : 0xc56a12, 1.3, .55); bench.add(l); arcs.push(l); }
    const P = C.ball(.1, { c: '#2b2b2b' }), r1 = line([V3(), V3()], 0xc56a12, 2.6), r2 = line([V3(), V3()], 0x1f8d4e, 2.6); bench.add(P, r1, r2);
    // the soap film (step 3) and Newton's rings (step 4)
    const film = new THREE.Group(); G.add(film); const fT = C.canvasTex(256, 256), fd = new THREE.Mesh(new THREE.CircleGeometry(1.7, 64), new THREE.MeshBasicMaterial({ map: fT, transparent: true, opacity: .95, side: THREE.DoubleSide }));
    fd.position.set(-.2, 2.4, 0); fd.rotation.x = -.35; film.add(fd); const loop = new THREE.Mesh(new THREE.TorusGeometry(1.72, .05, 10, 64), new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: .6, roughness: .3 })); loop.position.copy(fd.position); loop.rotation.x = -.35; film.add(loop);
    film.add(C.at(cyl(.05, .05, .7, { c: '#9aa0a8' }), -.2, .35 + .1, .55), C.at(box3(1.6, .14, 1.0, { c: '#8a6a45' }), -.2, .07, .6));
    const lamp = C.ball(.35, { c: '#fff7d6', e: '#ffd34d', ei: .7 }); lamp.position.set(-3.6, 3.4, 1.8); film.add(lamp);
    const rings = new THREE.Group(); G.add(rings); const nT = C.canvasTex(512, 512), plate = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, .12, 64), [new THREE.MeshStandardMaterial({ color: 0xcfe6ee, transparent: true, opacity: .6 }), new THREE.MeshBasicMaterial({ map: nT }), new THREE.MeshStandardMaterial({ color: 0xcfe6ee })]);
    plate.position.set(.2, .5, .3); rings.add(plate);
    const lens = new THREE.Mesh(new THREE.SphereGeometry(4.0, 64, 16, 0, Math.PI * 2, 0, .42), new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, transparent: true, opacity: .35, roughness: .05, depthWrite: false })); lens.rotation.x = Math.PI; lens.position.set(.2, .56 + 4.0, .3); rings.add(lens);
    rings.add(C.at(box3(4.6, .4, 4.6, { c: '#5b5f66' }), .2, .2 - .02, .3));
    const nl = C.ball(.3, { c: '#fff7d6', e: '#ffcf33', ei: .8 }); nl.position.set(-3.4, 3.6, -1.8); rings.add(nl);
    const lval = lab('', V3(0, 4.8, Z0), 'val');
    lab('1 ' + tx(W3('lazer', 'лазер', 'laser')), () => bench.visible ? V3(LX, Y + .7, Z0) : null, 'tag'); lab('2 ' + tx(W3('ikki tirqish', 'две щели', 'two slits')), () => bench.visible ? V3(SX, Y + 1.4, Z0 - .8) : null, 'tag'); lab('3 ' + tx(W3('ekran', 'экран', 'screen')), () => bench.visible ? V3(KX, Y + 1.5, Z0 - 1.2) : null, 'tag');
    lab('P', () => step === 1 ? P.position.clone().add(V3(-.35, .3, 0)) : null, 'sym'); lab('r₁', () => step === 1 ? V3((SX + KX) / 2, Y + .25, (Z0 - D / 2 + P.position.z) / 2 - .2) : null, 'vec o'); lab('r₂', () => step === 1 ? V3((SX + KX) / 2, Y + .25, (Z0 + D / 2 + P.position.z) / 2 + .2) : null, 'vec g');
    lab('d', () => step === 0 || step === 2 ? V3(SX - .35, Y + 1.2, Z0) : null, 'sym'); lab('L', () => step === 2 ? V3((SX + KX) / 2, Y - .9, Z0 + 1.6) : null, 'sym');
    lab(tx(W3('sovun pardasi', 'мыльная плёнка', 'soap film')), () => step === 3 ? V3(-.2, 4.5, -.4) : null, 'tag'); lab(tx(W3('linza', 'линза', 'lens')), () => step === 4 ? V3(.2, 1.6, .3) : null, 'tag'); lab(tx(W3('Nyuton halqalari', 'кольца Ньютона', "Newton's rings")), () => step === 4 ? V3(2.3, 1.0, 2.2) : null, 'tag');
    let step = 0, t = 0, lnm = 650, zP = Z0;
    const LE0 = .5 * D / L / 650;   // fringe period 0.5 units at 650 nm
    const I = (z, ln) => { const a = Math.hypot(L, z - (Z0 - D / 2)), b = Math.hypot(L, z - (Z0 + D / 2)); return Math.pow(Math.cos(Math.PI * (b - a) / (LE0 * ln)), 2); };
    function drawScr() { C.redraw(scrT, (g, w, h) => { g.fillStyle = '#050505'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 2) { const z = Z0 + 1.8 - x / w * 3.6, v = I(z, lnm) * Math.exp(-Math.pow((z - Z0) / 1.6, 2)); g.fillStyle = lamCol(lnm, v); g.fillRect(x, 0, 2, h); } }); }
    function drawFilm() { C.redraw(fT, (g, w, h) => { const im = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = y / h, th = 60 + 1100 * Math.pow(u, 1.6) + 50 * Math.sin(x / 30 + t * .8 + u * 6); const ch = [650, 540, 450].map(l => Math.pow(Math.sin(2 * Math.PI * 1.33 * th / l), 2));
      const k = (y * w + x) * 4; im.data[k] = 255 * (.25 + .75 * ch[0]); im.data[k + 1] = 255 * (.25 + .75 * ch[1]); im.data[k + 2] = 255 * (.25 + .75 * ch[2]); im.data[k + 3] = u < .03 ? 60 : 200; } g.putImageData(im, 0, 0); }); }
    function drawRings() { C.redraw(nT, (g, w, h) => { const im = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const r = Math.hypot(x - w / 2, y - h / 2) / (w / 2), v = Math.pow(Math.sin(Math.PI * r * r * 12), 2);
      const k = (y * w + x) * 4; im.data[k] = 40 + 215 * v; im.data[k + 1] = 30 + 170 * v; im.data[k + 2] = 10 + 20 * v; im.data[k + 3] = 255; } g.putImageData(im, 0, 0); }); }
    C.key(() => arcs.filter((a, i) => i < 9), W3("1-tirqishdan to'lqin o'rkachlari", 'гребни волн от 1-й щели', 'wave crests from slit 1'), W3("To'q sariq yoylar. Ikki yoy kesishgan joyda to'lqinlar kuchayadi.", 'Оранжевые дуги. Там, где пересекаются дуги, волны усиливаются.', 'Orange arcs. Where they cross the crests of the other slit, the waves add up.'), { k: 'line', c: '#c56a12' });
    C.key(() => arcs.filter((a, i) => i >= 9), W3("2-tirqishdan to'lqin o'rkachlari", 'гребни волн от 2-й щели', 'wave crests from slit 2'), W3("Yashil yoylar.", 'Зелёные дуги.', 'Green arcs.'), { k: 'line', c: '#1f8d4e' });
    const api = { n: 5,
      go(i) { step = i; t = 0; bench.visible = i <= 2; film.visible = i === 3; rings.visible = i === 4; lnm = 650; P.visible = r1.visible = r2.visible = i === 1; if (i <= 2) drawScr(); if (i === 4) drawRings(); },
      tick(T, dt) { t += dt; const f = num;
        if (step <= 2) {
          if (step === 2) { const c = (t / 4) % 3; const tg = c < 1 ? 650 : c < 2 ? 532 : 450; if (Math.abs(lnm - tg) > .5) { lnm += (tg - lnm) * Math.min(1, dt * 3); drawScr(); } }
          const col = lamCol(lnm); bm.set(V3(LX + .6, Y, Z0), V3(SX, Y, Z0)); bm.color(col);
          const lv = .42 * lnm / 650; arcs.forEach((l, j) => { const s = j < 9 ? 0 : 1, k = j % 9, sz = s ? Z0 + D / 2 : Z0 - D / 2, R = (k + (t * .6) % 1) * lv; const pts = [];
            for (let a = 0; a <= 40; a++) { const th = -1.25 + 2.5 * a / 40; pts.push(V3(SX + R * Math.cos(th), Y, sz + R * Math.sin(th))); } l.setPts(pts); l.visible = R > .05 && R < L - .1; l.material.color.set(col); });
          if (step === 1) { zP = Z0 + 1.45 * Math.sin(t * .35); P.position.set(KX - .06, Y, zP); r1.setPts([V3(SX, Y + .02, Z0 - D / 2), P.position.clone()]); r2.setPts([V3(SX, Y + .02, Z0 + D / 2), P.position.clone()]);
            const a = Math.hypot(L, zP - (Z0 - D / 2)), b = Math.hypot(L, zP - (Z0 + D / 2)), m = (a - b) / (LE0 * lnm), v = I(zP, lnm); P.userData.m && P.userData.m.material.emissive.set(v > .8 ? 0xffd34d : 0x000000);
            lval.e.textContent = `Δ = |r₂ − r₁| = ${f(Math.abs(m), 2)} λ · ${v > .85 ? tx(W3('yorug\'', 'максимум', 'bright')) : v < .15 ? tx(W3("qorong'i", 'минимум', 'dark')) : '…'}`; }
          else lval.e.textContent = step === 0 ? 'Δ = d·sinθ = m·λ' : `Δx = L·λ/d · λ = ${Math.round(lnm)} ${C.un('nm')}`;
        } else if (step === 3) { if ((t * 10 | 0) % 3 === 0) drawFilm(); lval.e.textContent = '2d·n = (m + ½)·λ'; }
        else { lens.rotation.y += dt * .1; lval.e.textContent = 'r = √(m·R·λ)'; } } };
    return api;
  };

  // M6: diffraction on a spectrometer table: a collimator, a slit, a grating and a telescope on an arm over a scale; the spots fall on a
  // curved screen. A single slit, Fresnel zones on a zone plate, a grating with green light, with white light (spectra), and X-rays
  // reflected by the planes of a crystal (Bragg).
  APP.grating = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, line, dashed, card, axes, curveOn, num } = C;
    const OX = .4, OY = 1.15, OZ = .3, RS = 3.4;
    const table = new THREE.Group(); G.add(table);
    const scaleT = C.canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#e9e4d6'; g.beginPath(); g.arc(256, 256, 252, 0, 7); g.fill(); g.strokeStyle = '#2b2b2b'; g.fillStyle = '#2b2b2b'; g.font = 'bold 22px Arial'; g.textAlign = 'center';
      for (let a = 0; a < 360; a += 5) { const r = a % 30 ? 236 : 222, th = a * Math.PI / 180; g.lineWidth = a % 30 ? 2 : 4; g.beginPath(); g.moveTo(256 + 250 * Math.cos(th), 256 + 250 * Math.sin(th)); g.lineTo(256 + r * Math.cos(th), 256 + r * Math.sin(th)); g.stroke(); if (a % 30 === 0) g.fillText(String(a > 180 ? 360 - a : a) + '°', 256 + 200 * Math.cos(th), 256 + 200 * Math.sin(th) + 8); } });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.3, .2, 64), [new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: .5 }), new THREE.MeshStandardMaterial({ map: scaleT }), new THREE.MeshStandardMaterial({ color: 0x9aa0a8 })]); disc.position.set(OX, .4, OZ); table.add(disc);
    const coll = cyl(.2, .2, 2.2, { c: '#2b2b2b' }); coll.rotation.z = Math.PI / 2; coll.position.set(OX - 3.4, OY, OZ); table.add(coll); table.add(C.at(cyl(.06, .06, OY - .2, { c: '#5b5f66' }), OX - 3.4, (OY - .2) / 2 + .2, OZ));
    const lampB = C.ball(.32, { c: '#fff7d6', e: '#ffd34d', ei: .8 }); lampB.position.set(OX - 4.85, OY, OZ); table.add(lampB);
    const bm = beam(C, '#7dff6a', .05); table.add(bm);
    const plate = box3(.06, 1.2, 1.2, { c: '#d6e4ea', op: .7 }); plate.position.set(OX, OY, OZ); table.add(plate);
    const arm = new THREE.Group(); arm.position.set(OX, 0, OZ); table.add(arm); const tel = cyl(.2, .16, 1.6, { c: '#3b352c' }); tel.rotation.z = Math.PI / 2; tel.position.set(1.7, OY, 0); arm.add(tel); arm.add(C.at(box3(2.2, .06, .22, { c: '#9aa0a8', m: .5 }), 1.2, .55, 0));
    const scrn = new THREE.Mesh(new THREE.CylinderGeometry(RS, RS, 1.5, 64, 1, true, Math.PI / 2 - 1.3, 2.6), new THREE.MeshStandardMaterial({ color: 0x1b1d22, side: THREE.DoubleSide, roughness: .9 })); scrn.position.set(OX, OY, OZ); table.add(scrn);
    const spots = []; for (let k = 0; k < 50; k++) { const s = spot(C, '#7dff6a', .12); table.add(s); spots.push(s); }
    // teacher 2026-12-24 ("where does the light go? it is not shown"): each spot gets its ray from the slit or grating, in its colour,
    // and the ray the telescope is turned to is drawn brighter, all the way into the eyepiece
    const rays = []; for (let k = 0; k < 50; k++) { const r = beam(C, '#7dff6a', .022, .5); table.add(r); r.visible = false; rays.push(r); }
    const telRay = beam(C, '#ffffff', .045, .9); table.add(telRay);
    C.key(() => rays.filter(r => r.visible), W3("yorug'lik nurlari", 'лучи света', 'light rays'), W3("Rangli chiziqlar — tirqish yoki panjaradan ekrandagi har bir dog'ga boradigan yorug'lik; teleskop burilgan nur yorqinroq ko'rinadi.", 'Цветные линии — свет, идущий от щели или решётки к каждому пятну на экране; луч, на который повёрнута труба, ярче.', 'Coloured lines: the light going from the slit or grating to each spot on the screen; the ray the telescope points at is brighter.'), { k: 'line', c: '#5fd35a' });
    const putSpot = (s, phi, c, r) => { const ry = rays[spots.indexOf(s)]; if (ry) { ry.visible = true; ry.set(V3(OX + .05, OY, OZ), V3(OX + (RS - .05) * Math.cos(phi), OY, OZ + (RS - .05) * Math.sin(phi))); ry.color(c); ry.userData.phi = phi; ry.material.opacity = Math.min(.75, .25 + .5 * r); } s.visible = true; s.position.set(OX + (RS - .03) * Math.cos(phi), OY, OZ + (RS - .03) * Math.sin(phi)); s.rotation.set(0, Math.atan2(-Math.cos(phi), -Math.sin(phi)), 0); s.material.color.set(c); s.scale.setScalar(r); };
    const cd = card(2.2, 1.4); cd.position.set(-3.5, 0, 2.7); cd.rotation.y = .3; G.add(cd);
    // the zone plate (step 1)
    const zone = new THREE.Group(); G.add(zone); const zT = C.canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); for (let m = 12; m >= 1; m--) { const r = Math.sqrt(m / 12) * 250; g.fillStyle = m % 2 ? '#2b2b2b' : '#fff'; g.beginPath(); g.arc(256, 256, r, 0, 7); g.fill(); } });
    const zp = new THREE.Mesh(new THREE.CircleGeometry(1.4, 64), new THREE.MeshBasicMaterial({ map: zT, side: THREE.DoubleSide })); zp.rotation.y = Math.PI / 2; zp.position.set(-1.6, 1.9, OZ); zone.add(zp); zone.add(C.at(cyl(.05, .05, 1.9, { c: '#5b5f66' }), -1.6, .95, OZ));
    const zP = C.ball(.13, { c: '#ffd34d', e: '#ffcf33', ei: .9 }); zP.position.set(2.9, 1.9, OZ); zone.add(zP);
    // light from the middle of each open (odd) zone travels to P; the pulses leave together and arrive in step (MAT-25)
    const zf = [1, 3, 5].map(m => { const f = C.flow(new THREE.LineCurve3(V3(-1.6, 1.9 + 1.4 * Math.sqrt((m - .5) / 12), OZ), V3(2.9, 1.9, OZ)), 4, '#ffcf33', .06); f.speed = 1.6; zone.add(f); return f; });
    const zl = []; for (let m = 0; m <= 5; m++) { const l = line([V3(-1.6, 1.9 + 1.4 * Math.sqrt(m / 12) * 1, OZ), V3(2.9, 1.9, OZ)], m % 2 ? 0x2b2b2b : 0xc56a12, 1.5, .8); zone.add(l); zl.push(l); }
    // the crystal (step 4)
    const cry = new THREE.Group(); G.add(cry); for (let r = 0; r < 4; r++) for (let k = 0; k < 11; k++) { const b = C.ball(.13, { c: '#7d8fb0' }); b.position.set(-2.5 + k * .55, .7 + r * .75, -.3); cry.add(b); }
    for (let r = 0; r < 4; r++) cry.add(dashed([V3(-2.9, .7 + r * .75, -.3), V3(3.4, .7 + r * .75, -.3)], 0x7d8fb0, 1.1));
    const xin = [beam(C, '#9b7dff', .04), beam(C, '#9b7dff', .04)], xout = [beam(C, '#9b7dff', .04), beam(C, '#9b7dff', .04)]; xin.concat(xout).forEach(b => cry.add(b)); const xtra = beam(C, '#ff8a1f', .07), xtra2 = beam(C, '#ff8a1f', .07); cry.add(xtra, xtra2);
    const det = C.ball(.3, { c: '#3b352c' }); cry.add(det);
    const lval = lab('', V3(.3, 4.8, OZ), 'val');
    lab('1 ' + tx(W3('kollimator', 'коллиматор', 'collimator')), () => table.visible ? V3(OX - 3.4, OY + .6, OZ) : null, 'tag'); lab('2 ' + tx(W3('teleskop', 'зрительная труба', 'telescope')), () => table.visible ? G.worldToLocal(tel.localToWorld(V3(0, .5, 0))) : null, 'tag');
    lab(step0Name(), () => table.visible && step <= 3 ? V3(OX, OY + .95, OZ) : null, 'tag');
    function step0Name() { return '3 ' + tx(W3('tirqish / panjara', 'щель / решётка', 'slit / grating')); }
    lab('m = 0', () => table.visible && step >= 2 ? V3(OX + RS, OY + 1.0, OZ) : null, 'sym'); lab('m = 1', () => table.visible && step >= 2 ? V3(OX + RS * Math.cos(.337), OY + 1.0, OZ + RS * Math.sin(.337)) : null, 'sym'); lab('m = 2', () => table.visible && step >= 2 ? V3(OX + RS * Math.cos(.72), OY + 1.0, OZ + RS * Math.sin(.72)) : null, 'sym');
    lab(tx(W3('Frenel zonalari', 'зоны Френеля', 'Fresnel zones')), () => step === 1 ? V3(-1.6, 3.6, OZ) : null, 'tag'); lab('P', () => step === 1 ? V3(3.15, 2.3, OZ) : null, 'sym');
    lab('d', () => step === 4 ? V3(-2.9, 1.07, -.1) : null, 'sym'); lab('θ', () => step === 4 ? V3(-.9, 3.3, -.3) : null, 'sym'); lab('2d·sinθ', () => step === 4 ? V3(.2, 2.4, -.1) : null, 'vec o');
    let step = 0, t = 0, th = .3;
    const sinc2 = x => x === 0 ? 1 : Math.pow(Math.sin(x) / x, 2);
    C.key(zl, W3("Frenel zonalari chegaralari", 'границы зон Френеля', 'edges of the Fresnel zones'), W3("Qo'shni zonalardan kelgan to'lqinlar yarim to'lqin farq qiladi va bir-birini so'ndiradi.", 'Волны от соседних зон отличаются на полволны и гасят друг друга.', 'Waves from neighbouring zones differ by half a wave and cancel each other.'), { k: 'line', c: '#c56a12' });
    const api = { n: 5,
      go(i) { step = i; t = 0; table.visible = i !== 1 && i !== 4; zone.visible = i === 1; cry.visible = i === 4; cd.visible = i === 0; spots.forEach(s => s.visible = false); rays.forEach(r => r.visible = false); telRay.visible = false;
        if (i === 0) { const a = 2.0, l = .55; [[0, 1, .26], [Math.asin(1.43 * l / a), .047, .1], [-Math.asin(1.43 * l / a), .047, .1], [Math.asin(2.46 * l / a), .016, .07], [-Math.asin(2.46 * l / a), .016, .07]].forEach(([p, I, r], k) => putSpot(spots[k], p, lamCol(532, .4 + .6 * Math.sqrt(I) * 1.5), r / .12));
          cd.draw((g, w, h) => { const A = axes(g, w, h, 'sinθ', 'I'); curveOn(g, A, u => sinc2((u - .5) * 6 * Math.PI) * .95, '#1f8d4e', 5, 300); }); }
        if (i === 2) [0, 1, -1, 2, -2].forEach((m, k) => putSpot(spots[k], Math.asin(m * .55 / 1.667), lamCol(532, 1 - Math.abs(m) * .15), .9));
        if (i === 3) { let k = 0; putSpot(spots[k++], 0, '#ffffff', 1.1); for (const m of [1, -1, 2, -2]) for (let l = 420; l <= 680; l += 26) putSpot(spots[k++], Math.asin(m * l / 1000 / 1.667), lamCol(l), .65); } },
      tick(T, dt) { t += dt; const f = num;
        if (table.visible) { bm.set(V3(OX - 2.3, OY, OZ), V3(OX, OY, OZ)); bm.color(step === 3 ? '#f0a92b' : lamCol(532));
          const tg = step === 2 ? [0, .337, .72, -.337, -.72][Math.floor(t / 2.5) % 5] : step === 3 ? [.33, .7, -.33, -.7][Math.floor(t / 3) % 4] : .4 * Math.sin(t * .4); arm.rotation.y += (-tg - arm.rotation.y) * Math.min(1, dt * 2.5);
          { const ph = -arm.rotation.y; let best = null; rays.forEach(r => { if (r.visible && (best == null || Math.abs(r.userData.phi - ph) < Math.abs(best.userData.phi - ph))) best = r; });
            telRay.visible = !!best && Math.abs(best.userData.phi - ph) < .06; if (telRay.visible) { telRay.color(best.material.color); telRay.set(V3(OX + .05, OY, OZ), V3(OX + 2.5 * Math.cos(ph), OY, OZ + 2.5 * Math.sin(ph))); } }
          lval.e.textContent = step === 0 ? 'a·sinθ = m·λ (min)' : step === 2 ? `d·sinθ = m·λ · d = 1/600 ${C.un('mm')} · θ₁ = ${f(19.3, 1)}°` : 'd·sinθ = m·λ · θ(λ)'; }
        if (step === 1) { zp.rotation.x = t * .2; zf.forEach(f => f.step(dt)); zP.scale.setScalar(1 + .35 * Math.max(0, Math.sin(t * 2.2))); lval.e.textContent = 'rₘ = √(m·b·λ)'; }
        if (step === 4) { th = (12 + 40 * (.5 - .5 * Math.cos(t * 2 * Math.PI / 14))) * Math.PI / 180; const d = .75, lam = .75 * 2 * Math.sin(26 * Math.PI / 180);
          const hit = [V3(-.3, .7 + 3 * d, -.3), V3(-.3, .7 + 2 * d, -.3)], u = V3(Math.cos(th), -Math.sin(th), 0), o = V3(Math.cos(th), Math.sin(th), 0);
          hit.forEach((p, k) => { xin[k].set(p.clone().addScaledVector(u, -4), p); xout[k].set(p, p.clone().addScaledVector(o, 4)); });
          xtra.set(hit[1].clone().addScaledVector(u, -d * Math.sin(th)), hit[1]); xtra2.set(hit[1], hit[1].clone().addScaledVector(o, d * Math.sin(th)));
          const m = 2 * d * Math.sin(th) / lam, br = Math.exp(-Math.pow((m - Math.round(m)) * 6, 2)) * (Math.round(m) >= 1 ? 1 : 0); det.position.copy(hit[0].clone().addScaledVector(o, 4.2)); det.userData.m.material.emissive.set(new THREE.Color(br > .5 ? 0xff8a1f : 0x000000)); det.userData.m.material.emissiveIntensity = br;
          lval.e.textContent = `2d·sinθ = m·λ · θ = ${f(th * 180 / Math.PI, 0)}° · ${br > .5 ? tx(W3('maksimum', 'максимум', 'maximum')) + ' m = ' + Math.round(m) : ''}`; } } };
    return api;
  };
