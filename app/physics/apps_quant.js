  // ================================================================================================ optics of matter, quanta, solids, the nucleus (semester 2, M7-M12)
  // a cluster of nucleons (protons red, neutrons grey) packed in a ball: returns a group with .balls
  function nucleus(C, Z, N, r = .17, seed = 7) { const { THREE, V3 } = C; const g = new THREE.Group(); const A = Z + N, R = r * 1.05 * Math.cbrt(A) * 1.05; let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const pts = []; for (let i = 0; i < A; i++) { const k = i + .5, phi = Math.acos(1 - 2 * k / A), th = Math.PI * (1 + Math.sqrt(5)) * k, rr = R * Math.cbrt((i + 1) / A); pts.push(V3(rr * Math.sin(phi) * Math.cos(th), rr * Math.cos(phi), rr * Math.sin(phi) * Math.sin(th))); }
    const idx = pts.map((_, i) => i).sort(() => rnd() - .5); const mP = new THREE.MeshStandardMaterial({ color: 0xd2453a, roughness: .35 }), mN = new THREE.MeshStandardMaterial({ color: 0x9aa3ad, roughness: .35 }), geo = new THREE.SphereGeometry(r, 18, 12);
    g.balls = pts.map((p, i) => { const m = new THREE.Mesh(geo, idx[i] < Z ? mP : mN); m.position.copy(p); m.userData.p = idx[i] < Z; m.userData.home = p.clone(); g.add(m); return m; }); g.R = R; return g; }

  // M7: a glass prism splits white light into a fan of colours (n depends on λ); a tank of cloudy water scatters blue to the side
  // and lets orange through; a polarizer and an analyzer (Malus's law); Brewster's angle at a glass plate; a calcite crystal that
  // doubles a dot.
  APP.prism = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, arrow, line, card, axes, curveOn, num } = C;
    const Y = 1.2, Z0 = .4;
    const disp = new THREE.Group(); G.add(disp);
    const pr = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 1.6, 3), new THREE.MeshPhysicalMaterial({ color: 0xdff3ff, transparent: true, opacity: .45, roughness: .05, depthWrite: false })); pr.position.set(-.8, Y, Z0); pr.rotation.y = Math.PI / 2; disp.add(pr); disp.add(C.inkOf(pr.geometry.clone().rotateY(Math.PI / 2).translate(-.8, Y, Z0)));
    const lampP = C.ball(.35, { c: '#fff7d6', e: '#ffd34d', ei: .8 }); lampP.position.set(-4.2, Y, Z0 + 1.4); disp.add(lampP);
    const inB = beam(C, '#f0a92b', .07); disp.add(inB); const LS = [410, 450, 490, 540, 580, 620, 680], fan = LS.map(l => { const b = beam(C, lamCol(l), .05); disp.add(b); return b; }), fanIn = LS.map(l => { const b = beam(C, lamCol(l), .03, .6); disp.add(b); return b; });
    const scr = box3(.08, 1.8, 3.6, { c: '#ffffff' }); scr.position.set(3.9, Y, -.6); disp.add(scr);
    const cd = card(2.4, 1.6); cd.position.set(-3.0, 0, -2.4); cd.rotation.y = .2; disp.add(cd);
    // scattering tank (step 1)
    const tank = new THREE.Group(); G.add(tank); const tk = box3(4.4, 1.6, 1.6, { c: '#f2f5f7', op: .35 }); tk.position.set(0, Y, Z0); tank.add(tk);
    const milk = []; for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), new THREE.MeshBasicMaterial({ color: 0x5f9bff })); m.userData.p = V3(-2 + Math.random() * 4, Y - .6 + Math.random() * 1.2, Z0 - .6 + Math.random() * 1.2); tank.add(m); milk.push(m); }
    const tIn = beam(C, '#f0a92b', .09), tOut = beam(C, '#ffa040', .08); tank.add(tIn, tOut); const side = []; for (let i = 0; i < 5; i++) { const b = beam(C, '#5f9bff', .03, .55); tank.add(b); side.push(b); }
    // polarizers (step 2) and Brewster (step 3)
    const pol = new THREE.Group(); G.add(pol); const pTex = C.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#3a4250'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; for (let x = 20; x < 240; x += 14) { g.beginPath(); g.moveTo(x, 10); g.lineTo(x, 246); g.stroke(); } });
    const mkP = x => { const d = new THREE.Mesh(new THREE.CircleGeometry(.95, 48), new THREE.MeshBasicMaterial({ map: pTex, transparent: true, opacity: .8, side: THREE.DoubleSide })); d.rotation.y = Math.PI / 2; d.position.set(x, Y + .4, Z0); pol.add(d); pol.add(C.at(cyl(.05, .05, Y - .55, { c: '#5b5f66' }), x, (Y - .55) / 2 + .1, Z0)); return d; };
    const P1 = mkP(-1.6), P2 = mkP(1.1); const pB = [beam(C, '#f0a92b', .07), beam(C, '#f0a92b', .07), beam(C, '#f0a92b', .07)]; pB.forEach(b => pol.add(b));
    const ev = []; for (let k = 0; k < 14; k++) { const a = arrow('#c0392b', .03); pol.add(a); ev.push(a); }
    const glow = new THREE.Mesh(new THREE.CircleGeometry(.6, 40), new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true })); glow.rotation.y = -Math.PI / 2; glow.position.set(3.85, Y + .4, Z0); pol.add(glow); pol.add(C.at(box3(.08, 2, 2, { c: '#2b2b2b' }), 3.92, Y + .4, Z0));
    const brew = new THREE.Group(); G.add(brew); const gp = box3(3.4, .14, 2.2, { c: '#cfe6ee', op: .6 }); gp.position.set(0, .7, Z0); brew.add(gp); const bI = beam(C, '#f0a92b', .07), bR = beam(C, '#f0a92b', .06), bT = beam(C, '#f0a92b', .05, .5); brew.add(bI, bR, bT);
    const dots = []; for (let i = 0; i < 5; i++) { const d = C.ball(.07, { c: '#1f5fb5' }); brew.add(d); dots.push(d); }
    // calcite (step 4)
    const cal = new THREE.Group(); G.add(cal); const cg = new THREE.BoxGeometry(2.2, 1.0, 1.8); cg.applyMatrix4(new THREE.Matrix4().makeShear(0, 0, .35, 0, 0, 0)); const cm = new THREE.Mesh(cg, new THREE.MeshPhysicalMaterial({ color: 0xf7f1e0, transparent: true, opacity: .4, roughness: .05, depthWrite: false })); cm.position.set(0, .62, Z0); cal.add(cm); cal.add(C.at(C.inkOf(cg), 0, .62, Z0));
    const dO = C.ball(.13, { c: '#2b2b2b' }), dE = C.ball(.13, { c: '#2b2b2b' }); cal.add(dO, dE); const dot0 = new THREE.Mesh(new THREE.CircleGeometry(.12, 20), new THREE.MeshBasicMaterial({ color: 0x2b2b2b })); dot0.rotation.x = -Math.PI / 2; dot0.position.set(-.1, .11, Z0); cal.add(dot0);
    const lval = lab('', V3(0, 4.5, Z0), 'val');
    lab('1 ' + tx(W3('prizma', 'призма', 'prism')), () => step === 0 ? V3(-.8, Y + 1.3, Z0) : null, 'tag'); lab('2 ' + tx(W3('spektr', 'спектр', 'spectrum')), () => step === 0 ? V3(3.9, Y + 1.3, -.6) : null, 'tag');
    lab(tx(W3('loyqa suv', 'мутная вода', 'cloudy water')), () => step === 1 ? V3(0, Y + 1.2, Z0) : null, 'tag'); lab(tx(W3('polyarizator', 'поляризатор', 'polarizer')), () => step === 2 ? V3(-1.6, Y + 1.7, Z0) : null, 'tag'); lab(tx(W3('analizator', 'анализатор', 'analyzer')), () => step === 2 ? V3(1.1, Y + 1.7, Z0) : null, 'tag');
    lab('φ', () => step === 2 ? V3(1.1, Y + .4, Z0 + 1.15) : null, 'sym'); lab('θ_B'.replace('_B', 'ʙ'), () => step === 3 ? V3(-.9, 1.4, Z0) : null, 'sym'); lab(tx(W3('kalsit', 'кальцит', 'calcite')), () => step === 4 ? V3(0, 1.6, Z0 - .7) : null, 'tag'); lab('o', () => step === 4 ? dO.position.clone().add(V3(0, .3, .2)) : null, 'sym'); lab('e', () => step === 4 ? dE.position.clone().add(V3(0, .3, .2)) : null, 'sym');
    const nOf = l => 1.5046 + 4200 / (l * l);   // Cauchy fit of crown glass (BK7)
    let step = 0, t = 0;
    C.key(ev, W3("E — yorug'likning elektr vektori", 'E — электрический вектор света', 'E — the electric vector of the light'), W3("Qizil strelkalar to'lqindagi E tebranish yo'nalishini ko'rsatadi. Tabiiy yorug'likda u har tomonga, qutblangan yorug'likda bir tekislikda.", 'Красные стрелки показывают направление колебаний E в волне. В естественном свете — во все стороны, в поляризованном — в одной плоскости.', 'The red arrows show which way E swings in the wave: every way in natural light, in one plane in polarised light.'));
    const api = { n: 5,
      go(i) { step = i; t = 0; disp.visible = i === 0; tank.visible = i === 1; pol.visible = i === 2; brew.visible = i === 3; cal.visible = i === 4;
        if (i === 0) cd.draw((g, w, h) => { const A = axes(g, w, h, 'λ', 'n'); curveOn(g, A, u => (nOf(400 + u * 300) - 1.51) / .02, '#7a3fc4', 5); g.fillStyle = '#2b2b2b'; g.font = 'italic 30px Georgia'; g.fillText('400', A.X(0) - 10, h - 14); g.fillText('700 nm', A.X(1) - 110, h - 14); }); },
      tick(T, dt) { t += dt; const f = num;
        if (step === 0) { const E = V3(-1.25, Y, Z0 + .25), X = V3(-.35, Y, Z0 + .1); inB.set(lampP.position, E);
          LS.forEach((l, k) => { const n = nOf(l), r1 = Math.asin(Math.sin(50 * Math.PI / 180) / n), e = Math.asin(n * Math.sin(Math.PI / 3 - r1)), dev = 50 * Math.PI / 180 + e - Math.PI / 3; const ang = -dev + .62;
            const p = X.clone().add(V3(0, 0, -(k - 3) * .04)); fanIn[k].set(E, p); fan[k].set(p, p.clone().add(V3(Math.cos(ang), 0, -Math.sin(ang)).multiplyScalar(4.4 / Math.cos(ang)))); });
          lval.e.textContent = `n = f(λ) · n(400) = ${f(nOf(400), 3)} · n(700) = ${f(nOf(700), 3)}`; }
        if (step === 1) { tIn.set(V3(-4.2, Y, Z0), V3(-2.2, Y, Z0)); tOut.set(V3(2.2, Y, Z0), V3(4.2, Y, Z0)); tank.children.filter(o => o === tIn).forEach(() => {});
          milk.forEach((m, k) => { m.position.copy(m.userData.p).add(V3(.04 * Math.sin(t * 2 + k), .04 * Math.cos(t * 1.7 + k), 0)); });
          side.forEach((b, k) => { const x = -1.6 + k * .8; b.set(V3(x, Y, Z0), V3(x + .3 * Math.sin(k), Y + .2, Z0 + 2.2)); b.material.opacity = .3 + .3 * (.5 + .5 * Math.sin(t * 3 + k)); });
          lval.e.textContent = 'I = I₀·exp(−αx) · I(soch.) ∝ 1/λ⁴'.replace('soch.', tx(W3('soch.', 'расс.', 'scat.'))); }
        if (step === 2) { const phi = (t * 18) % 360 * Math.PI / 180, I = Math.pow(Math.cos(phi), 2); P2.rotation.x = phi; P1.rotation.x = 0;
          pB[0].set(V3(-4.2, Y + .4, Z0), V3(-1.6, Y + .4, Z0)); pB[1].set(V3(-1.6, Y + .4, Z0), V3(1.1, Y + .4, Z0)); pB[2].set(V3(1.1, Y + .4, Z0), V3(3.85, Y + .4, Z0)); pB[2].material.opacity = .1 + .8 * I;
          ev.forEach((a, k) => { if (k < 6) { const x = -3.8 + k * .4, an = k * 1.1 + t * 3; a.set(V3(x, Y + .4, Z0), V3(0, .5 * Math.cos(an), .5 * Math.sin(an))); } else if (k < 10) { const x = -1.2 + (k - 6) * .55; a.set(V3(x, Y + .4, Z0), V3(0, .55 * Math.sin(t * 6 - k), 0)); } else { const x = 1.5 + (k - 10) * .55, A0 = .55 * Math.cos(phi); a.set(V3(x, Y + .4, Z0), V3(0, A0 * Math.cos(phi) * Math.sin(t * 6 - k), A0 * Math.sin(phi) * Math.sin(t * 6 - k))); } });
          glow.material.opacity = I; lval.e.textContent = `I = I₀·cos²φ · φ = ${f(phi * 180 / Math.PI, 0)}° · I/I₀ = ${f(I, 2)}`; }
        if (step === 3) { const tb = Math.atan(1.5), O = V3(0, .78, Z0); const u = V3(Math.sin(tb), -Math.cos(tb), 0); bI.set(O.clone().addScaledVector(u, -3.2), O); bR.set(O, O.clone().add(V3(Math.sin(tb), Math.cos(tb), 0).multiplyScalar(3.2)));
          const rt = Math.asin(Math.sin(tb) / 1.5); bT.set(O, O.clone().add(V3(Math.sin(rt), -Math.cos(rt), 0).multiplyScalar(.7)));
          dots.forEach((d, k) => { const s = .5 + k * .55; d.position.copy(O.clone().add(V3(Math.sin(tb), Math.cos(tb), 0).multiplyScalar(s))).add(V3(0, 0, .12 * Math.sin(t * 6 + k))); });
          lval.e.textContent = `tgθʙ = n · n = 1,5 · θʙ = ${f(tb * 180 / Math.PI, 1)}°`; }
        if (step === 4) { const a = t * .5; cal.rotation.y = 0; cm.rotation.y = a; cal.children[1].rotation.y = a; dO.position.set(-.1, 1.2, Z0); dE.position.set(-.1 + .42 * Math.cos(a), 1.2, Z0 + .42 * Math.sin(a)); lval.e.textContent = 'nₒ = 1,658 · nₑ = 1,486'; } } };
    return api;
  };

  // M8: quantum optics. A glowing cavity (black-body radiation and Planck's curves), a photocell with photons knocking out electrons,
  // the red limit, a photon scattered by an electron (Compton), electrons building a two-slit pattern one by one, and Bohr's atom.
  APP.photo = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, line, card, axes, curveOn, meter, num } = C;
    const Y = 1.3, Z0 = .4;
    const cd = card(2.8, 1.8); cd.position.set(2.4, 0, 2.2); cd.rotation.y = -.25; G.add(cd);
    // the black body (step 0)
    const bb = new THREE.Group(); G.add(bb); const oven = new THREE.Mesh(new THREE.SphereGeometry(1.1, 40, 28), new THREE.MeshStandardMaterial({ color: 0x3b2b22, emissive: 0xff4000, emissiveIntensity: .4, roughness: .6 })); oven.position.set(-1.6, Y + .3, Z0 - .4); bb.add(oven);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(.22, 24), new THREE.MeshBasicMaterial({ color: 0xffffff })); hole.position.set(-1.6, Y + .3, Z0 + .72); bb.add(hole); bb.add(C.at(box3(1.4, .5, 1.4, { c: '#5b5f66' }), -1.6, .25, Z0 - .4));
    // the photocell (steps 1-2)
    const pc = new THREE.Group(); G.add(pc); const tube = new THREE.Mesh(new THREE.CylinderGeometry(.95, .95, 4.0, 40, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .18, roughness: .05, side: THREE.DoubleSide, depthWrite: false })); tube.rotation.z = Math.PI / 2; tube.position.set(-.4, Y, Z0); pc.add(tube); pc.add(C.at(C.inkOf(new THREE.CylinderGeometry(.95, .95, 4.0, 40, 1, true).rotateZ(Math.PI / 2), 28), -.4, Y, Z0));
    const cath = box3(.08, 1.3, 1.3, { c: '#8a8f98', m: .6 }); cath.position.set(-2.0, Y, Z0); pc.add(cath); const anode = box3(.08, 1.0, 1.0, { c: '#c77d3a', m: .5 }); anode.position.set(1.3, Y, Z0); pc.add(anode);
    const lampC = C.ball(.35, { c: '#fff7d6', e: '#ffd34d', ei: .8 }); lampC.position.set(-3.4, Y + 1.6, Z0 + 1.8); pc.add(lampC);
    pc.add(wire(C, [V3(-2.0, Y - .65, Z0), V3(-2.0, .3, Z0), V3(-2.0, .3, Z0 + 2.2), V3(1.3, .3, Z0 + 2.2), V3(1.3, .3, Z0), V3(1.3, Y - .5, Z0)]));
    const am = meter('μA'); am.position.set(-.4, .2, Z0 + 2.2); pc.add(am);
    const ph = []; for (let k = 0; k < 6; k++) { const p = photon(C, '#e0a526'); pc.add(p); ph.push(p); }
    const el = []; for (let k = 0; k < 10; k++) { const e = C.ball(.08, { c: '#1f5fb5', e: '#1f5fb5', ei: .4 }); pc.add(e); e.userData.t = -1; el.push(e); }
    // Compton (step 3)
    const cp = new THREE.Group(); G.add(cp); const ce = C.ball(.22, { c: '#1f5fb5' }); cp.add(ce); const pIn = photon(C, '#7a3fc4', 3.4), pOut = photon(C, '#c0392b', 3.4); cp.add(pIn, pOut);
    // electrons through two slits (step 4)
    const ds = new THREE.Group(); G.add(ds); const gun = cyl(.25, .25, 1.0, { c: '#2b2b2b' }); gun.rotation.z = Math.PI / 2; gun.position.set(-4.0, Y, Z0); ds.add(gun);
    [[-1.6, -.2], [-.04, .04], [.2, 1.8]].forEach(([a, b]) => ds.add(C.at(box3(.08, 1.6, b - a, { c: '#3b352c' }), -1.6, Y, Z0 + (a + b) / 2)));
    const dT = C.canvasTex(512, 256), dsS = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.7), new THREE.MeshBasicMaterial({ map: dT, side: THREE.DoubleSide })); dsS.rotation.y = -Math.PI / 2; dsS.position.set(3.6, Y, Z0); ds.add(dsS);
    const eFly = C.ball(.07, { c: '#1f5fb5', e: '#1f5fb5', ei: .8 }); ds.add(eFly);
    // Bohr's atom (step 5)
    const at = new THREE.Group(); G.add(at); at.add(C.at(C.ball(.2, { c: '#d2453a' }), -.8, Y, Z0)); const orbR = n => .2 * n * n;   // Bohr: r ∝ n²
    for (let n = 1; n <= 3; n++) { const r = new THREE.Mesh(new THREE.TorusGeometry(orbR(n), .012, 6, 90), new THREE.MeshBasicMaterial({ color: 0x555555 })); r.rotation.x = Math.PI / 2; r.position.set(-.8, Y, Z0); at.add(r); }
    const ae = C.ball(.1, { c: '#1f5fb5', e: '#1f5fb5', ei: .5 }); at.add(ae); const aph = photon(C, '#c0392b', 3.4); at.add(aph);
    const lval = lab('', V3(0, 4.6, Z0), 'val');
    lab(tx(W3('qora jism', 'чёрное тело', 'black body')), () => step === 0 ? V3(-1.6, Y + 1.7, Z0) : null, 'tag'); lab(tx(W3('katod', 'катод', 'cathode')), () => step === 1 || step === 2 ? V3(-2.0, Y + 1.0, Z0 - .4) : null, 'tag'); lab(tx(W3('anod', 'анод', 'anode')), () => step === 1 || step === 2 ? V3(1.3, Y + .9, Z0 - .4) : null, 'tag');
    lab('hν', () => step >= 1 && step <= 2 ? V3(-2.9, Y + 1.2, Z0 + 1.0) : null, 'vec o'); lab('e⁻', () => step === 3 ? ce.position.clone().add(V3(0, .4, 0)) : null, 'vec b'); lab('λ', () => step === 3 ? V3(-2.4, Y + .5, Z0) : null, 'vec p'); lab("λ'", () => step === 3 && pOut.visible ? V3(1.6, Y + .5, Z0 - 1.6) : null, 'vec r'); lab('θ', () => step === 3 ? V3(.9, Y + .3, Z0 - .25) : null, 'sym');
    [1, 2, 3].forEach(n => lab('n = ' + n, () => step === 5 ? V3(-.8 + (n === 1 ? .75 : 0), Y + .15, Z0 + orbR(n) + .12) : null, 'sym'));
    let step = 0, t = 0, Tk = 1500, lnm = 650, hits = [], cur = 0;
    const planck = (l, T) => 1 / (Math.pow(l, 5) * (Math.exp(1.4388e7 / (l * T)) - 1));
    function drawPlanck() { cd.draw((g, w, h) => { const A = axes(g, w, h, 'λ', 'r'); const mx = planck(2.898e6 / 6000, 6000); [3000, 4500, 6000].forEach((T, k) => curveOn(g, A, u => Math.min(1.05, planck(100 + u * 2400, T) / mx), ['#c0392b', '#e0a526', '#3b6fb5'][k], 3));
      curveOn(g, A, u => Math.min(1.05, planck(100 + u * 2400, Tk) / mx * (Tk < 3000 ? 8 : 1)), '#2b2b2b', 6); const lm = 2.898e6 / Tk, u = (lm - 100) / 2400; g.strokeStyle = '#2b2b2b'; g.setLineDash([8, 8]); g.beginPath(); g.moveTo(A.X(u), A.Y(0)); g.lineTo(A.X(u), 18); g.stroke(); g.setLineDash([]);
      const x0 = A.X((380 - 100) / 2400), x1 = A.X((780 - 100) / 2400), gr = g.createLinearGradient(x0, 0, x1, 0); for (let i = 0; i <= 6; i++) gr.addColorStop(i / 6, lamCol(380 + i * 66)); g.fillStyle = gr; g.globalAlpha = .35; g.fillRect(x0, 18, x1 - x0, A.Y(0) - 18); g.globalAlpha = 1; }); }
    function drawEk() { cd.draw((g, w, h) => { const A = axes(g, w, h, 'ν', 'Eₖ'); const u0 = .4; curveOn(g, A, u => u < u0 ? null : (u - u0) * 1.5, '#1f5fb5', 6); g.fillStyle = '#2b2b2b'; g.font = 'italic 32px Georgia'; g.fillText('ν₀', A.X(u0) - 14, h - 18);
      const u = 3e8 / (lnm * 1e-9) / 1e15 / 1.0; const uu = Math.min(1, u * .55); g.fillStyle = lamCol(lnm); g.beginPath(); g.arc(A.X(uu), A.Y(Math.max(0, (uu - u0) * 1.5)), 14, 0, 7); g.fill(); }); }
    const nu = () => Math.min(1, 3e8 / (lnm * 1e-9) / 1e15 * .55);
    function drawDots() { C.redraw(dT, (g, w, h) => { g.fillStyle = '#0c0f14'; g.fillRect(0, 0, w, h); g.fillStyle = '#9fd0ff'; hits.forEach(([x, y]) => { g.fillRect(x, y, 4, 4); }); }); }
    const api = { n: 6,
      go(i) { step = i; t = 0; bb.visible = i === 0; pc.visible = i === 1 || i === 2; cp.visible = i === 3; ds.visible = i === 4; at.visible = i === 5; cd.visible = i <= 2 || i === 5; el.forEach(e => { e.visible = false; e.userData.t = -1; }); lnm = i === 2 ? 700 : 400; hits = []; if (i === 4) drawDots();
        if (i === 5) cd.draw((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); const E = n => -13.6 / (n * n), Y0 = k => 40 + (E(k) + 13.6) / 13.6 * (h - 80); g.strokeStyle = '#2b2b2b'; g.lineWidth = 4; g.font = 'italic 28px Georgia'; g.fillStyle = '#2b2b2b';
          [1, 2, 3, 4, 5].forEach(n => { const y = h - Y0(n); g.beginPath(); g.moveTo(140, y); g.lineTo(w - 30, y); g.stroke(); g.fillText(`n=${n}  ${num(E(n), 2)} eV`.replace('eV', C.un('eV')), 10 + 0 * n, y - 6 > 30 ? y - 6 : y + 26); });
          [[3, '#d0312d', 656], [4, '#2bb3c0', 486], [5, '#5a3fd0', 434]].forEach(([n, c, l], k) => { const x = 300 + k * 140; g.strokeStyle = c; g.lineWidth = 7; g.beginPath(); g.moveTo(x, h - Y0(n)); g.lineTo(x, h - Y0(2) - 14); g.stroke(); g.fillStyle = c; g.fillText(l + ' nm', x - 40, h - Y0(2) + 34); }); }); },
      tick(T, dt) { t += dt; const f = num;
        if (step === 0) { Tk = 1000 + 5000 * (.5 - .5 * Math.cos(t * 2 * Math.PI / 16)); const c = new THREE.Color(Tk < 2000 ? '#ff3a00' : Tk < 3500 ? '#ff8a1f' : Tk < 5000 ? '#ffd9a0' : '#ffffff'); oven.material.emissive.copy(c); oven.material.emissiveIntensity = Math.min(1.4, Math.pow(Tk / 6000, 4) * 1.4 + .15); hole.material.color.copy(c);
          if ((t * 8 | 0) % 2 === 0) drawPlanck(); lval.e.textContent = `T = ${Math.round(Tk)} K · λₘₐₓ = b/T = ${f(2898 / Tk, 2)} μm · R = σT⁴`.replace('μm', C.un('μm')); }
        if (step === 1 || step === 2) { if (step === 2) lnm = 400 + 300 * (.5 + .5 * Math.cos(t * 2 * Math.PI / 14)); const col = lamCol(lnm), above = lnm < 540; lampC.userData.m.material.emissive.set(new THREE.Color(col));
          ph.forEach((p, k) => { const s = (t * .8 + k / ph.length) % 1, a = lampC.position, b = V3(-1.95, Y + (k % 3 - 1) * .4, Z0 + (k % 2 - .5) * .5), q = a.clone().lerp(b, s); p.set(q, q.clone().add(b.clone().sub(a).normalize().multiplyScalar(.7)), t * 8, .12, 3); p.material.color.set(col);
            if (s > .96 && above) { const e = el.find(e => e.userData.t < 0); if (e) { e.userData.t = 0; e.userData.y = b.y; e.userData.z = b.z; e.visible = true; } } });
          el.forEach(e => { if (e.userData.t < 0) return; e.userData.t += dt * (step === 1 ? .7 : .7 + (540 - lnm) / 300); const s = e.userData.t; e.position.set(-1.9 + 3.15 * s, e.userData.y + (Y - e.userData.y) * s, e.userData.z + (Z0 - e.userData.z) * s); if (s >= 1) { e.userData.t = -1; e.visible = false; } });
          cur += ((above ? 1 : 0) * .8 - cur) * Math.min(1, dt * 2); am.set(-1 + cur * 1.6); am.tick(dt); if ((t * 8 | 0) % 2 === 0) step === 2 ? drawEk() : drawPlanck();
          lval.e.textContent = step === 1 ? 'hν = A + mv²/2' : `λ = ${Math.round(lnm)} ${C.un('nm')} · ${above ? tx(W3('elektronlar chiqadi', 'электроны вылетают', 'electrons fly out')) : tx(W3("chiqmaydi: hν < A", 'не вылетают: hν < A', 'none: hν < A'))}`; }
        if (step === 3) { const c = (t % 5) / 5, O = V3(.2, Y, Z0), th = 1.1; if (c < .45) { const s = c / .45, a = V3(-3.6, Y, Z0), q = a.clone().lerp(O, s); pIn.set(q.clone().add(V3(-1.2, 0, 0)), q, t * 10, .2, 3.5); pIn.visible = true; pOut.visible = false; ce.position.copy(O); }
          else { const s = (c - .45) / .55; pIn.visible = false; const dir = V3(Math.cos(th), 0, -Math.sin(th)), q = O.clone().addScaledVector(dir, 3.6 * s); pOut.set(q.clone().addScaledVector(dir, -1.2), q, t * 10, .2, 2.4); pOut.visible = true; ce.position.copy(O.clone().add(V3(Math.cos(-.9), 0, Math.sin(.9)).multiplyScalar(2.2 * s))); }
          lval.e.textContent = "Δλ = λ' − λ = λc·(1 − cosθ) · λc = 2,43 pm"; }
        if (step === 4) { const c = (t * 2.5) % 1; eFly.position.set(-3.5 + 7.0 * c, Y, Z0); if (c > .97 && !eFly.userData.done) { eFly.userData.done = true; let y; for (;;) { y = Math.random(); const z = (y - .5) * 3.4, I = Math.pow(Math.cos(z * 4.6), 2) * Math.exp(-z * z / 1.2); if (Math.random() < I) break; } hits.push([y * 512, Math.random() * 252]); drawDots(); } if (c < .5) eFly.userData.done = false;
          lval.e.textContent = `λ = h/p · ${hits.length} e⁻`; }
        if (step === 5) { const c = (t % 6) / 6, n = c < .45 ? 3 : 2, a = t * (n === 3 ? 1.2 : 2.4); ae.position.set(-.8 + orbR(n) * Math.cos(a), Y, Z0 + orbR(n) * Math.sin(a)); aph.visible = c > .45 && c < .9;
          if (aph.visible) { const s = (c - .45) / .45, d = V3(1, 0, -.3).normalize(), p0 = V3(-.8 + orbR(2), Y, Z0); aph.set(p0.clone().addScaledVector(d, 4 * s), p0.clone().addScaledVector(d, 4 * s + 1.1), t * 10, .18, 3); }
          lval.e.textContent = `hν = E₃ − E₂ = ${f(13.6 * (1 / 4 - 1 / 9), 2)} ${C.un('eV')} · λ = 656 ${C.un('nm')}`; } } };
    return api;
  };

  // M9: a crystal of table salt (Na⁺ and Cl⁻ in a cube), the binding curve U(r), levels of many atoms spreading into bands, the band
  // pictures of a metal, a semiconductor and an insulator, and an electron leaving a hole behind.
  APP.crystal = function (C) {
    const { G, THREE, V3, box3, lab, tx, W3, line, dashed, card, axes, curveOn, num } = C;
    const Z0 = .3;
    const lat = new THREE.Group(); lat.position.set(-1.6, 1.9, Z0); G.add(lat); const a = .62;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) { const na = (i + j + k) % 2 === 0, b = C.ball(na ? .13 : .22, { c: na ? '#8e6bd6' : '#3fb06b' }); b.position.set((i - 1.5) * a, (j - 1.5) * a, (k - 1.5) * a); lat.add(b); }
    const ed = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { ed.push([V3((i - 1.5) * a, (j - 1.5) * a, -1.5 * a), V3((i - 1.5) * a, (j - 1.5) * a, 1.5 * a)], [V3((i - 1.5) * a, -1.5 * a, (j - 1.5) * a), V3((i - 1.5) * a, 1.5 * a, (j - 1.5) * a)], [V3(-1.5 * a, (i - 1.5) * a, (j - 1.5) * a), V3(1.5 * a, (i - 1.5) * a, (j - 1.5) * a)]); }
    ed.forEach(([p, q]) => lat.add(line([p, q], 0x777777, 1, .5))); const cell = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2 * a, 2 * a, 2 * a)), new THREE.LineBasicMaterial({ color: 0xc56a12 })); cell.position.set(-.5 * a, -.5 * a, -.5 * a); lat.add(cell);
    const cd = card(2.6, 1.7); cd.position.set(2.2, 0, 2.2); cd.rotation.y = -.25; G.add(cd);
    // two atoms (step 1)
    const pair = new THREE.Group(); G.add(pair); const A1 = C.ball(.35, { c: '#8e6bd6' }), A2 = C.ball(.5, { c: '#3fb06b' }); pair.add(A1, A2);
    // levels -> bands (step 2)
    const bands = new THREE.Group(); G.add(bands); const atoms = []; for (let k = 0; k < 6; k++) { const b = C.ball(.2, { c: '#9aa3ad' }); bands.add(b); atoms.push(b); }
    const lv = []; for (let L = 0; L < 2; L++) for (let k = 0; k < 6; k++) { const l = line([V3(), V3(1, 0, 0)], L ? 0x1f5fb5 : 0xc0392b, 2.4); bands.add(l); lv.push(l); }
    // the atoms ride on a rail with a small cup under each, so they stand on the page instead of floating; an energy axis beside the levels
    bands.add(C.at(box3(5.4, .08, .3, { c: '#c9b48a' }), -.8, .2, Z0)); const cups = atoms.map(() => { const c = C.cyl(.1, .14, .25, { c: '#8a8f96' }); bands.add(c); return c; });
    bands.add(C.arrow('#2b2b2b', .04).set(V3(-3.7, .4, Z0), V3(0, 3.0, 0))); lab('E', () => step === 2 ? V3(-3.7, 3.6, Z0) : null, 'sym');
    // band pictures (steps 3-4)
    const bp = new THREE.Group(); G.add(bp); const mkB = (x, gap, fillC, name) => { const g = new THREE.Group(); g.position.set(x, 0, Z0); bp.add(g); const v = box3(1.5, .9, .7, { c: '#f4c9a8', op: .85 }); v.position.set(0, 1.0, 0); const c = box3(1.5, .9, .7, { c: '#cfe0f5', op: .85 }); c.position.set(0, 1.9 + gap, 0); g.add(v, c);
      const es = []; for (let k = 0; k < 10; k++) { const e = C.ball(.07, { c: '#1f5fb5', e: '#1f5fb5', ei: .3 }); e.position.set(-.6 + (k % 5) * .3, .75 + Math.floor(k / 5) * .45 + (fillC ? .1 : 0), .4); g.add(e); es.push(e); } g.es = es; g.c = c; g.v = v; g.gap = gap; g.name = name; return g; };
    const B3 = [mkB(-2.6, -.55, true, W3('metall', 'металл', 'metal')), mkB(0, .45, false, W3("yarimo'tkazgich", 'полупроводник', 'semiconductor')), mkB(2.6, 1.6, false, W3('dielektrik', 'диэлектрик', 'insulator'))];
    const hole = new THREE.Mesh(new THREE.TorusGeometry(.08, .02, 6, 18), new THREE.MeshBasicMaterial({ color: 0x2b2b2b })); bp.add(hole);
    // the three band diagrams stand on one base plate with an energy axis, as on a classroom display board
    const bbase = C.at(box3(8.2, .12, 1.3, { c: '#d9cdb4' }), 0, .45, Z0); bp.add(bbase); const legs = [-3.7, 3.7].map(x => { const l = C.at(C.cyl(.08, .08, .42, { c: '#8a8f96' }), x, .22, Z0); bp.add(l); return l; }); const bax = C.arrow('#2b2b2b', .04).set(V3(-3.75, .5, Z0 + .5), V3(0, 3.6, 0)); bp.add(bax); lab('E', () => step === 3 ? V3(-3.43, 3.05, (Z0 + .5) * .7) : null, 'sym');
    const lval = lab('', () => V3(-.6, step === 4 ? 4.4 : 4.2, Z0), 'val');
    lab('Na⁺', () => step === 0 ? V3(-1.6 + .93, 1.9 + 1.2, Z0 + .93) : null, 'vec p'); lab('Cl⁻', () => step === 0 ? V3(-1.6 - .93, 1.9 + 1.2, Z0 + .93) : null, 'vec g'); lab('a', () => step === 0 ? V3(-1.6 - .31, 1.9 - 1.3, Z0 + .95) : null, 'sym');
    lab('r', () => step === 1 ? V3((A1.position.x + A2.position.x) / 2, 1.4, Z0) : null, 'sym');
    B3.forEach((g, k) => { lab(tx(g.name), () => step === 3 ? V3(g.position.x * .7 - .8, [2.0, 2.65, 3.4][k], Z0 * .7) : null, 'tag'); });
    lab(tx(W3("o'tkazuvchanlik zonasi", 'зона проводимости', 'conduction band')), () => step === 4 ? V3(-2.7, 3.1, Z0) : null, 'tag'); lab(tx(W3('valent zona', 'валентная зона', 'valence band')), () => step === 4 ? V3(-2.7, 1.05, Z0) : null, 'tag');
    lab('ΔE', () => step === 3 ? V3(-.13, 1.18, Z0 * .7) : step === 4 ? V3(1.45, 2.06, Z0) : null, 'sym');
    lab(tx(W3('kovak', 'дырка', 'hole')), () => step === 4 ? hole.position.clone().add(V3(0, -.45, .2)) : null, 'vec k'); lab('e⁻', () => { if (step !== 4) return null; const p = B3[1].es[2].position; return V3(p.x * 1.5, -.45 + p.y * 1.5 + .4, Z0 + p.z * 1.5); }, 'vec b');
    let step = 0, t = 0;
    const U = r => 4 * (Math.pow(1 / r, 12) - Math.pow(1 / r, 6));
    C.key(cell, W3("elementar yacheyka", 'элементарная ячейка', 'unit cell'), W3("To'q sariq kub — takrorlanib butun kristallni hosil qiladigan eng kichik bo'lak.", 'Оранжевый куб — наименьшая часть, повторением которой строится весь кристалл.', 'The orange cube is the smallest piece that, repeated, builds the whole crystal.'), { k: 'line', c: '#c56a12' });
    C.key(() => lv.filter((l, i) => i < 6), W3("energiya sathlari (to'ldirilgan)", 'уровни энергии (заполненные)', 'energy levels (filled)'), W3("Qizil chiziqlar — atomlar yaqinlashganda ajralgan sathlar; ular valent zonani hosil qiladi.", 'Красные линии — уровни, расщепившиеся при сближении атомов; из них складывается валентная зона.', 'The red lines are levels that split as the atoms come close; together they make the valence band.'), { k: 'line', c: '#c0392b' });
    C.key(() => lv.filter((l, i) => i >= 6), W3("energiya sathlari (bo'sh)", 'уровни энергии (свободные)', 'energy levels (empty)'), W3("Ko'k chiziqlar — yuqoriroq sathlar; ular o'tkazuvchanlik zonasini hosil qiladi.", 'Синие линии — более высокие уровни; из них складывается зона проводимости.', 'The blue lines are the higher levels; together they make the conduction band.'), { k: 'line', c: '#1f5fb5' });
    const api = { n: 5, fitAll: true,
      go(i) { step = i; t = 0; lat.visible = i === 0; pair.visible = i === 1; bands.visible = i === 2; bp.visible = i >= 3; cd.visible = i === 1 || i === 2; hole.visible = i === 4; bbase.visible = bax.visible = legs[0].visible = legs[1].visible = i === 3; bp.position.x = i === 3 ? -.8 : 0; bp.scale.setScalar(i === 3 ? .7 : 1); B3.forEach((g, k) => { g.visible = i === 3 || k === 1; g.position.set([-2.6, 0, 2.6][k], i === 4 && k === 1 ? -.45 : 0, Z0); g.scale.setScalar(i === 4 && k === 1 ? 1.5 : 1); }); },
      tick(T, dt) { t += dt; const f = num;
        if (step === 0) { lat.rotation.y = t * .25; lval.e.textContent = 'NaCl · a = 0,564 nm'.replace('nm', C.un('nm')); }
        if (step === 1) { const r = 1.122 + .12 * Math.sin(t * 2.2) + .5 * Math.max(0, Math.cos(t * .3)) * 0; A1.position.set(-.6 - r * .8, 1.2, Z0); A2.position.set(-.6 + r * .8, 1.2, Z0);
          if ((t * 8 | 0) % 2 === 0) cd.draw((g, w, h) => { const Ax = axes(g, w, h, 'r', 'U'); curveOn(g, Ax, u => { const rr = .9 + u * 1.6; return .55 - U(rr) * .5; }, '#c0392b', 5); g.strokeStyle = '#999'; g.setLineDash([8, 8]); g.beginPath(); g.moveTo(Ax.X(0), Ax.Y(.55)); g.lineTo(w, Ax.Y(.55)); g.stroke(); g.setLineDash([]);
            const u = (r - .9) / 1.6; g.fillStyle = '#1d3f8f'; g.beginPath(); g.arc(Ax.X(u), Ax.Y(.55 - U(r) * .5), 12, 0, 7); g.fill(); g.fillStyle = '#2b2b2b'; g.font = 'italic 30px Georgia'; g.fillText('r₀', Ax.X((1.122 - .9) / 1.6) - 10, h - 16); });
          lval.e.textContent = 'F = −dU/dr = 0 · r = r₀'; }
        if (step === 2) { const s = .5 - .5 * Math.cos(t * 2 * Math.PI / 10), d = .85 - .45 * s; atoms.forEach((b, k) => { b.position.set(-.8 + (k - 2.5) * d, .55, Z0); cups[k].position.set(-.8 + (k - 2.5) * d, .32, Z0); });
          lv.forEach((l, j) => { const L = Math.floor(j / 6), k = j % 6, y0 = L ? 2.6 : 1.5, w = L ? .55 : .3, y = y0 + (k - 2.5) / 2.5 * w * s * (L ? 1 : .6); l.setPts([V3(-.8 - 2.5 * d - .3, y, Z0), V3(-.8 + 2.5 * d + .3, y, Z0)]); });
          if ((t * 8 | 0) % 2 === 0) cd.draw((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2b2b2b'; g.font = 'italic 32px Georgia'; g.fillText('E', 20, 40); g.fillText('1/r', w - 70, h - 20); for (let L = 0; L < 2; L++) for (let k = 0; k < 9; k++) { const yy = L ? 140 : 340; g.strokeStyle = L ? '#1f5fb5' : '#c0392b'; g.lineWidth = 3; g.beginPath(); g.moveTo(60, yy); for (let x = 60; x < w - 20; x += 6) { const u = (x - 60) / (w - 80); g.lineTo(x, yy + (k - 4) / 4 * (L ? 70 : 40) * Math.max(0, u - .3) / .7); } g.stroke(); } });
          lval.e.textContent = `N ${tx(W3('ta sath → soha', 'уровней → зона', 'levels → a band'))} · d = ${f(d, 2)}`; }
        if (step === 3) { B3.forEach((g, k) => g.es.forEach((e, j) => { if (k === 0 && j >= 5) { const x = -.6 + ((j - 5) * .3 + t * .5 * (j % 2 ? 1 : -1)) % 1.4; e.position.set(x < -.7 ? x + 1.4 : x, 1.25, .4); } if (k === 1 && j === 9) { const up = Math.sin(t * 1.5) > .6; e.position.set(.6, up ? 1.9 + g.gap + .1 : 1.2, .4); } }));
          lval.e.textContent = `ΔE: ${tx(W3('metall', 'металл', 'metal'))} 0 · Si 1,12 eV · ${tx(W3('olmos', 'алмаз', 'diamond'))} 5,5 eV`.replace(/eV/g, C.un('eV')); }
        if (step === 4) { const g = B3[1], e = g.es[2], c = (t % 8) / 8, S = 1.5, dr = Math.min(.6, Math.max(0, (c - .3) * 1.3)); e.position.set(c < .2 ? 0 : -dr, c < .2 ? .75 : 1.9 + g.gap + .2, .4); hole.position.set(dr * S, -.45 + .75 * S, Z0 + .4 * S + .05);
          lval.e.textContent = `e⁻ + ${tx(W3('kovak', 'дырка', 'hole'))} · E ≥ ΔE`; } } };
    return api;
  };

  // M10: a flat silicon lattice: thermal generation of electron-hole pairs (more as it warms), the conductivity curve, a phosphorus
  // atom with its fifth electron (n-type), a boron atom with a hole that wanders (p-type), and where the Fermi level sits.
  APP.silicon = function (C) {
    const { G, THREE, V3, box3, lab, tx, W3, line, gauge, card, axes, curveOn, num } = C;
    const NX = 7, NZ = 5, S = .95, X0 = -3.6, Z0 = -1.6, Y = .55;
    G.add(C.at(box3(NX * S + .3, .1, NZ * S + .3, { c: '#e7ebf0' }), X0 + (NX - 1) * S / 2, .05, Z0 + (NZ - 1) * S / 2));
    const at = []; for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { const b = C.ball(.24, { c: '#8f9aa8' }); b.position.set(X0 + i * S, Y, Z0 + j * S); G.add(b); at.push(b); }
    const bonds = []; for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { if (i < NX - 1) bonds.push([i, j, 1, 0]); if (j < NZ - 1) bonds.push([i, j, 0, 1]); }
    const P = (i, j) => V3(X0 + i * S, Y, Z0 + j * S);
    bonds.forEach(([i, j, di, dj]) => G.add(line([P(i, j), P(i + di, j + dj)], 0xb0b8c4, 1.4)));
    const be = bonds.map(([i, j, di, dj]) => [0, 1].map(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshStandardMaterial({ color: 0x1f5fb5, emissive: 0x1f5fb5, emissiveIntensity: .3 })); const m = P(i, j).lerp(P(i + di, j + dj), .5); e.position.copy(m).add(V3(dj * (s ? .1 : -.1), 0, di * (s ? .1 : -.1))); e.userData.home = e.position.clone(); G.add(e); return e; }));
    const holes = []; for (let k = 0; k < 8; k++) { const h = new THREE.Mesh(new THREE.TorusGeometry(.09, .025, 6, 18), new THREE.MeshBasicMaterial({ color: 0x2b2b2b })); h.rotation.x = -Math.PI / 2; G.add(h); holes.push(h); }
    const free = []; for (let k = 0; k < 8; k++) { const e = C.ball(.08, { c: '#1f5fb5', e: '#1f5fb5', ei: .7 }); G.add(e); free.push(e); }
    const th = gauge('#e74c3c', 2.0, .14); th.position.set(3.4, 0, 1.9); G.add(th);
    const cd = card(2.6, 1.6); cd.position.set(2.5, 0, -2.6); G.add(cd);
    const dI = 17, dJ = 2, aI = 9, ai = at[dI], aa = at[aI];   // the donor (P) and acceptor (B) sites
    const lval = lab('', V3(0, 4.2, .3), 'val');
    lab('Si', () => V3(X0, Y + .45, Z0), 'sym'); lab('P', () => step === 2 || step === 4 ? ai.position.clone().add(V3(0, .5, 0)) : null, 'vec o'); lab('B', () => step === 3 || step === 4 ? aa.position.clone().add(V3(0, .5, 0)) : null, 'vec r');
    lab('T', () => th.top(), 'sym'); lab(tx(W3('kovak', 'дырка', 'hole')), () => holes[0].visible ? holes[0].position.clone().add(V3(0, .4, 0)) : null, 'vec k'); lab('e⁻', () => free[0].visible ? free[0].position.clone().add(V3(0, .35, 0)) : null, 'vec b');
    let step = 0, t = 0, Tn = .2, pairs = [], acc = 0;
    C.key(th, W3("harorat", 'температура', 'temperature'), W3("Qizdirilganda bog'lanishlar uzilib, erkin elektron va kovak juftlari ko'payadi — qarshilik kamayadi.", 'При нагревании связи рвутся, пар «электрон — дырка» становится больше, сопротивление падает.', 'When heated, bonds break and more electron–hole pairs appear, so the resistance falls.'), { k: 'band', c: '#e74c3c' });
    C.key(free, W3("erkin elektronlar", 'свободные электроны', 'free electrons'), W3("Ko'k nuqtalar — bog'lanishdan chiqqan elektronlar; ular kristall bo'ylab yuradi (n-tur o'tkazuvchanlik).", 'Синие точки — вырвавшиеся из связей электроны; они движутся по кристаллу (проводимость n-типа).', 'The blue dots are electrons freed from their bonds; they wander through the crystal (n-type conduction).'), { k: 'dot', c: '#1f5fb5' });
    C.key(holes, W3("kovaklar", 'дырки', 'holes'), W3("Qora halqalar — elektroni yo'q bog'lanish joylari; ular musbat zaryad kabi qarama-qarshi tomonga ko'chadi (p-tur).", 'Чёрные кольца — места связей без электрона; они смещаются в обратную сторону, как положительный заряд (p-тип).', 'The black rings are bond sites missing an electron; they drift the other way, like a positive charge (p-type).'), { k: 'ring', c: '#2b2b2b' });
    const api = { n: 5,
      go(i) { step = i; t = 0; pairs = []; be.flat().forEach(e => { e.visible = true; e.position.copy(e.userData.home); }); holes.forEach(h => h.visible = false); free.forEach(e => e.visible = false);
        ai.userData.m.material.color.set(i === 2 || i === 4 ? 0xe08a2b : 0x8f9aa8); aa.userData.m.material.color.set(i === 3 || i === 4 ? 0xd2547a : 0x8f9aa8);
        cd.draw((g, w, h) => { if (i === 1) { const A = axes(g, w, h, 'T', 'σ'); curveOn(g, A, u => Math.min(1, Math.exp(-6 / (u + .25)) * 20), '#c0392b', 5); return; }
          g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); const cols = [[tx(W3('xususiy', 'собств.', 'intrinsic')), .5], ['n', .82], ['p', .18]]; cols.forEach(([n, ef], k) => { const x = 40 + k * (w - 60) / 3, bw = (w - 60) / 3 - 30; g.fillStyle = '#cfe0f5'; g.fillRect(x, 30, bw, 110); g.fillStyle = '#f4c9a8'; g.fillRect(x, h - 170, bw, 110);
            const yF = h - 60 - 110 - (h - 140 - 170 + 110) * ef + 0; const y = (h - 170) - ((h - 170) - 140) * ef; g.strokeStyle = '#2b2b2b'; g.setLineDash([10, 8]); g.lineWidth = 4; g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + bw + 6, y); g.stroke(); g.setLineDash([]);
            g.fillStyle = '#2b2b2b'; g.font = 'bold 30px Outfit, Arial'; g.fillText(n, x + 6, h - 20); g.font = 'italic 28px Georgia'; g.fillText('E_F'.replace('_F', 'ꜰ'), x + bw - 46, y - 8); }); }); },
      tick(T, dt) { t += dt; const f = num;
        if (step <= 1) { Tn = step === 0 ? .25 + .2 * Math.sin(t * .4) : .2 + .75 * (.5 - .5 * Math.cos(t * 2 * Math.PI / 14)); th.set(Tn); acc += dt * Tn * Tn * 3;
          if (acc > 1 && pairs.length < 8) { acc = 0; const b = Math.floor(Math.random() * be.length), e = be[b][0]; if (e.visible && b !== 0) { e.visible = false; pairs.push({ b, h: e.position.clone(), p: e.position.clone(), v: V3(Math.random() - .5, 0, Math.random() - .5).normalize(), age: 0 }); } }
          pairs = pairs.filter(q => { q.age += dt; q.p.addScaledVector(q.v, dt * .8); if (q.p.x < X0 || q.p.x > X0 + (NX - 1) * S) q.v.x *= -1; if (q.p.z < Z0 || q.p.z > Z0 + (NZ - 1) * S) q.v.z *= -1; if (q.age > 3 + 3 * (1 - Tn)) { be[q.b][0].visible = true; return false; } return true; });
          free.forEach((e, k) => { const q = pairs[k]; e.visible = !!q; if (q) e.position.copy(q.p).setY(Y + .25); }); holes.forEach((h, k) => { const q = pairs[k]; h.visible = !!q; if (q) h.position.copy(q.h).setY(Y + .1); });
          lval.e.textContent = step === 0 ? `nₑ = nₚ · ${pairs.length} ${tx(W3('juft', 'пар', 'pairs'))}` : `σ ∝ exp(−ΔE/2kT) · T = ${Math.round(250 + Tn * 250)} K`; }
        if (step === 2 || step === 4) { const e = free[0], c = (t % 6) / 6; e.visible = true; const o = ai.position; e.position.set(c < .4 ? o.x + .5 * Math.cos(t * 4) : o.x + .5 + (c - .4) * 4.5, Y + .3, c < .4 ? o.z + .5 * Math.sin(t * 4) : o.z + .5 * Math.sin(t * 3) * .3);
          if (step === 2) lval.e.textContent = `n: P⁵⁺ · Eᴅ ≈ ${num(.045, 3)} ${C.un('eV')}`; }
        if (step === 3 || step === 4) { const bi = bonds.findIndex(b => b[0] === Math.floor(aI / NZ) && b[1] === aI % NZ && b[2] === 1); const path = [bi, bi + 1, bi + 3, bi + 5].filter(k => k >= 0 && k < be.length); const k = Math.floor(t / 1.2) % path.length;
          be.forEach((p, j) => p[1].visible = !path.includes(j) || j !== path[k]); const h = holes[0]; h.visible = true; h.position.copy(be[path[k]][1].userData.home).setY(Y + .1);
          if (step === 3) lval.e.textContent = `p: B³⁺ · Eₐ ≈ ${num(.045, 3)} ${C.un('eV')}`; }
        if (step === 4) lval.e.textContent = 'Eꜰ(n) > Eꜰ(i) > Eꜰ(p)'; } };
    return api;
  };

  // M11: contacts. A metal block whose electrons need the work function A to leave, two metals in contact (electrons cross until
  // the Fermi levels match), a p-n junction with its depletion layer and field, forward bias (a lamp lights), reverse bias.
  APP.diode = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, arrow, flow, card, axes, curveOn, num } = C;
    const Y = .85, Z0 = .2;
    const cd = card(2.6, 1.6); cd.position.set(2.3, 0, -2.5); G.add(cd);
    const m1 = box3(2.4, 1.4, 1.6, { c: '#d9a066', m: .5, r: .35 }), m2 = box3(2.4, 1.4, 1.6, { c: '#b8c0c8', m: .5, r: .35 }); G.add(m1, m2);
    const pB = box3(2.6, 1.3, 1.7, { c: '#f3c4cf', op: .32 }), nB = box3(2.6, 1.3, 1.7, { c: '#c6dcf5', op: .32 }); pB.position.set(-1.3, Y, Z0); nB.position.set(1.3, Y, Z0); G.add(pB, nB);
    const car = []; for (let k = 0; k < 36; k++) { const isE = k >= 18; const o = isE ? C.ball(.12, { c: '#1f5fb5', e: '#1f5fb5', ei: .5 }) : new THREE.Mesh(new THREE.TorusGeometry(.11, .035, 8, 20), new THREE.MeshBasicMaterial({ color: 0x2b2b2b })); o.userData.e = isE; o.userData.p = V3(isE ? .4 + Math.random() * 2.0 : -2.4 + Math.random() * 2.0, Y - .45 + Math.random() * .9, Z0 - .6 + Math.random() * 1.2); o.userData.v = V3(Math.random() - .5, (Math.random() - .5) * .6, Math.random() - .5).normalize().multiplyScalar(.5); o.userData.r = 0; G.add(o); car.push(o); }
    const ions = []; for (let k = 0; k < 12; k++) { const s = signMesh(C, k < 6 ? -1 : 1, k < 6 ? 0x1f5fb5 : 0xc0392b, .7); G.add(s); ions.push(s); }
    const Ef = arrow('#7a3fc4', .07); G.add(Ef);
    const bat = cell(C, 1.4); bat.position.set(0, .35, Z0 + 2.4); G.add(bat); const lamp = bulb(C); lamp.position.set(2.9, 0, Z0 + 2.4); G.add(lamp);
    const wp = [V3(-2.6, Y, Z0), V3(-3.2, .3, Z0), V3(-3.2, .3, Z0 + 2.4), V3(-.75, .35, Z0 + 2.4)], wn = [V3(2.6, Y, Z0), V3(3.3, .3, Z0), V3(3.3, .3, Z0 + 1.6), V3(2.9, .3, Z0 + 2.2)], wl = [V3(2.7, .3, Z0 + 2.4), V3(.75, .35, Z0 + 2.4)];
    const circ = new THREE.Group(); G.add(circ); [wp, wn, wl].forEach(p => circ.add(wire(C, p))); circ.add(bat, lamp); const fl = flow(new THREE.CatmullRomCurve3(wp, false, 'catmullrom', 0), 10, '#1f5fb5', .06); circ.add(fl);
    const esc = C.ball(.1, { c: '#1f5fb5', e: '#1f5fb5', ei: .7 }); G.add(esc); const ph = photon(C, '#7a3fc4', 3); G.add(ph);
    const lval = lab('', V3(0, 4.3, Z0), 'val');
    lab('A', () => step === 0 ? V3(.3, Y + 1.8, Z0) : null, 'vec k'); lab('Cu', () => step === 1 ? m1.position.clone().add(V3(0, 1.0, 0)) : null, 'tag'); lab('Zn', () => step === 1 ? m2.position.clone().add(V3(0, 1.0, 0)) : null, 'tag');
    lab('p', () => step >= 2 ? V3(-1.3, Y + 1.0, Z0 - .6) : null, 'tag'); lab('n', () => step >= 2 ? V3(1.3, Y + 1.0, Z0 - .6) : null, 'tag'); lab('E', () => Ef.visible ? V3(0, Y + 1.25, Z0) : null, 'vec p');
    lab(tx(W3('kambag\'allashgan qatlam', 'обеднённый слой', 'depletion layer')), () => step >= 2 ? V3(0, Y - .95, Z0 + 1.2) : null, 'sym');
    let step = 0, t = 0, w = .3;
    C.key(car.filter(o => o.userData.e), W3("elektronlar (n-soha)", 'электроны (n-область)', 'electrons (n region)'), W3("Ko'k sharchalar — erkin elektronlar, n-sohadagi asosiy tashuvchilar. Ular kristall ichida tartibsiz harakat qiladi.", 'Синие шарики — свободные электроны, основные носители n-области. Они хаотично движутся внутри кристалла.', 'Blue balls: free electrons, the majority carriers of the n region. They move at random inside the crystal.'), { k: 'dot', c: '#1f5fb5' });
    C.key(car.filter(o => !o.userData.e), W3("kovaklar (p-soha)", 'дырки (p-область)', 'holes (p region)'), W3("Qora halqalar — kovaklar: elektron yetishmaydigan joylar, o'zini musbat zaryad kabi tutadi; p-sohadagi asosiy tashuvchilar.", 'Чёрные кольца — дырки: места, где не хватает электрона, ведут себя как положительный заряд; основные носители p-области.', 'Black rings: holes, places missing an electron that act as positive charges; the majority carriers of the p region.'), { k: 'ring', c: '#2b2b2b' });
    C.key(ions, W3("qo'zg'almas ionlar", 'неподвижные ионы', 'fixed ions'), W3("Kambag'allashgan qatlamdagi ionlar: p tomonda manfiy (ko'k −), n tomonda musbat (qizil +). Ular joyidan siljimaydi va E maydonni hosil qiladi.", 'Ионы обеднённого слоя: со стороны p — отрицательные (синий −), со стороны n — положительные (красный +). Они не движутся и создают поле E.', 'Ions of the depletion layer: negative on the p side (blue −), positive on the n side (red +). They stay in place and make the field E.'), { k: 'dot', c: '#c0392b' });
    C.key(Ef, W3("ichki maydon E", 'внутреннее поле E', 'built-in field E'), W3("Binafsha strelka n dan p ga qaragan maydon: u elektronlarni n da, kovaklarni p da ushlab turadi.", 'Фиолетовая стрелка — поле, направленное от n к p: оно удерживает электроны в n, а дырки в p.', 'Purple arrow: the field pointing from n to p; it holds the electrons in n and the holes in p.'));
    C.key(() => step === 0 ? [m1] : [], W3("foton va chiqqan elektron", 'фотон и вылетевший электрон', 'photon and escaping electron'), W3("Binafsha to'lqin — energiyasi hν ≥ A bo'lgan foton; u metalldan bitta elektronni urib chiqaradi (ko'k sharcha).", 'Фиолетовая волна — фотон с энергией hν ≥ A; он выбивает из металла один электрон (синий шарик).', 'Purple wave: a photon with energy hν ≥ A; it knocks one electron (blue ball) out of the metal.'), { k: 'line', c: '#7a3fc4' });
    C.key(fl, W3("elektronlar oqimi", 'поток электронов', 'flow of electrons'), W3("Ko'k nuqtalar zanjirdagi elektronlar yo'lini ko'rsatadi; to'g'ri ulanganda diod ularni o'tkazadi, teskarisida — yo'q.", 'Синие точки показывают путь электронов по цепи; при прямом включении диод их пропускает, при обратном — нет.', 'The blue dots show the electrons going round the circuit; connected forwards the diode lets them through, backwards it does not.'));
    const api = { n: 5,
      go(i) { step = i; t = 0; const pn = i >= 2; pB.visible = nB.visible = pn; car.forEach(o => { o.visible = pn; o.position.copy(o.userData.p); o.userData.r = 0; o.scale.setScalar(1); }); ions.forEach(s => s.visible = pn); m1.visible = i <= 1; m2.visible = i === 1; circ.visible = i >= 3; Ef.visible = pn; esc.visible = ph.visible = i === 0; w = i === 2 ? .05 : .3;
        if (i === 3) bat.rotation.y = 0; if (i === 4) bat.rotation.y = Math.PI;
        cd.draw((g, W, h) => { if (i >= 2) { const A = axes(g, W, h, 'U', 'I'); const x0 = .42; curveOn(g, A, u => u < x0 ? .04 : Math.min(1, .04 + (Math.exp((u - x0) * 9) - 1) * .02), '#c0392b', 5); g.fillStyle = '#1d3f8f'; const u = i === 3 ? .75 : i === 4 ? .15 : x0; g.beginPath(); g.arc(A.X(u), A.Y(u < x0 ? .04 : Math.min(1, .04 + (Math.exp((u - x0) * 9) - 1) * .02)), 12, 0, 7); g.fill(); g.strokeStyle = '#999'; g.beginPath(); g.moveTo(A.X(x0), 18); g.lineTo(A.X(x0), h - 70); g.stroke(); return; }
          g.fillStyle = '#fff'; g.fillRect(0, 0, W, h); g.strokeStyle = '#2b2b2b'; g.lineWidth = 5; g.beginPath(); g.moveTo(40, 60); g.lineTo(40, h - 40); g.lineTo(i === 1 ? W / 2 : W - 160, h - 40); g.lineTo(i === 1 ? W / 2 : W - 160, 60); g.stroke(); g.setLineDash([10, 8]); g.beginPath(); g.moveTo(40, 150); g.lineTo(W - 20, 150); g.stroke(); g.setLineDash([]);
          g.fillStyle = 'rgba(31,95,181,.25)'; g.fillRect(44, 200, (i === 1 ? W / 2 : W - 160) - 48, h - 244); g.fillStyle = '#2b2b2b'; g.font = 'italic 32px Georgia'; g.fillText('E_F'.replace('_F', 'ꜰ'), 60, 194); g.fillText('A', W - 150, 180);
          if (i === 1) { g.fillStyle = 'rgba(31,95,181,.25)'; g.fillRect(W / 2 + 4, 230, W / 2 - 40, h - 274); g.strokeRect(W / 2, 60, W / 2 - 30, h - 100); } }); },
      tick(T, dt) { t += dt; const f = num;
        if (step === 0) { m1.position.set(-.6, Y, Z0); const c = (t % 4) / 4; const s = Math.max(0, (c - .35) / .65); esc.position.set(.2 + s * .8, Y + .4 + s * 2.2, Z0); const a = V3(-2.6, 3.6, Z0 + 1.6), b = V3(.2, Y + .5, Z0); const q = a.clone().lerp(b, Math.min(1, c / .35)); ph.set(q.clone().add(a.clone().sub(b).normalize().multiplyScalar(.8)), q, t * 9, .16, 3); ph.visible = c < .35;
          lval.e.textContent = `A = e·φ · Cu ≈ ${num(4.7, 1)} ${C.un('eV')}`; }
        if (step === 1) { const s = Math.min(1, t * .5); m1.position.set(-1.25 - (1 - s) * .8, Y, Z0); m2.position.set(1.25 + (1 - s) * .8, Y, Z0); lval.e.textContent = 'Δφ = (A₁ − A₂)/e'; }
        if (step >= 2) { const tw = step === 3 ? .12 : step === 4 ? .75 : .05 + Math.min(.35, t * .12); w += (tw - w) * Math.min(1, dt * 2);
          // the carriers move inside the crystal and bounce off its faces (teacher 2026-12-24: "bouncing incorrectly"); without bias the
          // electrons (blue balls) stay in n and the holes (black rings) in p, kept back by the field of the depletion layer; forwards
          // (step 4) the battery pushes them to the junction, where an electron falls into a hole and both vanish (a flash: recombination),
          // and the wires bring new ones in at the ends; backwards (step 5) the layer widens and almost nothing crosses
          car.forEach((o, k) => { const p = o.position, v = o.userData.v, E = o.userData.e;
            if (o.userData.r > 0) { o.userData.r -= dt; o.scale.setScalar(Math.max(.01, o.userData.r / .35) * 1.8); if (o.userData.r <= 0) { o.scale.setScalar(1); p.set(E ? 2.45 : -2.45, Y - .4 + Math.random() * .8, Z0 - .6 + Math.random() * 1.2); } return; }
            p.addScaledVector(v, dt * 1.6); if (step === 3) p.x += (E ? -1 : 1) * .75 * dt;
            const lo = E ? (step === 3 ? -.9 : w + .08) : -2.5, hi = E ? 2.5 : (step === 3 ? .9 : -w - .08);
            if (p.x < lo) { if (step === 3 && E) { o.userData.r = .35; return; } p.x = lo; v.x = Math.abs(v.x); }
            if (p.x > hi) { if (step === 3 && !E) { o.userData.r = .35; return; } p.x = hi; v.x = -Math.abs(v.x); }
            if (step === 3 && Math.abs(p.x) < .9 && ((E && p.x < -.1) || (!E && p.x > .1)) && Math.random() < dt * 2.5) { o.userData.r = .35; return; }
            if (p.y < Y - .5) { p.y = Y - .5; v.y = Math.abs(v.y); } if (p.y > Y + .5) { p.y = Y + .5; v.y = -Math.abs(v.y); }
            if (p.z < Z0 - .7) { p.z = Z0 - .7; v.z = Math.abs(v.z); } if (p.z > Z0 + .7) { p.z = Z0 + .7; v.z = -Math.abs(v.z); } });
          ions.forEach((s, k) => { const L = k < 6, kk = k % 6; s.position.set((L ? -1 : 1) * (w * .5 + .05), Y + .7, Z0 - .6 + kk * .24); s.visible = w > .08; });
          Ef.set(V3(w * .6 + .05, Y + .95, Z0), V3(-(w * 1.2 + .1), 0, 0)); Ef.visible = true;
          if (step >= 3) { fl.speed = step === 3 ? 2.2 : .15; fl.step(dt); lamp.glow(step === 3 ? .9 : 0); }
          lval.e.textContent = step === 2 ? 'U₀ = (kT/e)·ln(nₙ·nₚ/nᵢ²)' : step === 3 ? 'I = I₀·(exp(eU/kT) − 1)' : `I ≈ −I₀ · ${tx(W3('teskari', 'обратное', 'reverse'))}`; } } };
    return api;
  };

  // M12: the nucleus. Carbon-12 packed of protons and neutrons, a balance that shows the mass defect, alpha decay, beta decay with a
  // gamma ray, a tray of 100 nuclei decaying (half-life) and the fission of uranium-235 by a neutron.
  APP.nucleus = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, line, card, axes, curveOn, num } = C;
    const Y = 1.6, Z0 = .3;
    // teacher 2026-12-24 ("the board is hiding the animation"): the card stands at the back of the page, behind the apparatus,
    // and the balance sits in the middle with room around it
    const cd = card(2.4, 1.5); cd.position.set(2.5, 0, -2.7); cd.rotation.y = -.15; G.add(cd);
    const c12 = nucleus(C, 6, 6, .24); c12.position.set(-.6, Y, Z0); G.add(c12);
    // the balance (step 1)
    const bal = new THREE.Group(); G.add(bal); bal.add(C.at(cyl(.08, .1, 2.6, { c: '#9aa0a8', m: .5 }), 0, 1.3, Z0), C.at(box3(1.4, .15, 1.0, { c: '#5b5f66' }), 0, .08, Z0));
    const beamB = new THREE.Group(); beamB.position.set(0, 2.6, Z0); bal.add(beamB); beamB.add(C.at(box3(5.0, .1, .12, { c: '#9aa0a8', m: .5 }), 0, 0, 0));
    const pans = [-2.3, 2.3].map(x => { const g = new THREE.Group(); g.add(C.at(cyl(.85, .7, .1, { c: '#c9a24a', m: .6 }), 0, -1.3, 0)); g.add(C.line([V3(0, 0, 0), V3(-.7, -1.25, 0)], 0x555555, 1.2), C.line([V3(0, 0, 0), V3(.7, -1.25, 0)], 0x555555, 1.2)); bal.add(g); return g; });
    const nB = nucleus(C, 2, 2, .2); const free = []; for (let k = 0; k < 4; k++) { const b = C.ball(.2, { c: k < 2 ? '#d2453a' : '#9aa3ad' }); free.push(b); bal.add(b); } bal.add(nB);
    // decays (steps 2-3)
    const U = nucleus(C, 26, 34, .17, 11); U.position.set(-1.2, Y, Z0); G.add(U); const alpha = nucleus(C, 2, 2, .17, 3); G.add(alpha);
    const eB = C.ball(.09, { c: '#1f5fb5', e: '#1f5fb5', ei: .6 }), nuB = C.ball(.06, { c: '#ffffff', e: '#ffffff', ei: .3 }); G.add(eB, nuB); const gam = photon(C, '#7a3fc4', 3.4); G.add(gam);
    // the tray (step 4)
    const tray = new THREE.Group(); G.add(tray); const cells = []; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8), new THREE.MeshStandardMaterial({ color: 0x2fb36b })); b.position.set(-3.2 + i * .42, .3, -1.4 + j * .42); b.userData.T = -Math.log(Math.random()) / Math.LN2 * 4; tray.add(b); cells.push(b); }
    // fission (step 5)
    const U5 = nucleus(C, 30, 40, .16, 5); U5.position.set(-.2, Y, Z0); G.add(U5); const frags = [nucleus(C, 14, 18, .16, 2), nucleus(C, 12, 16, .16, 9)]; frags.forEach(f => G.add(f)); const neu = []; for (let k = 0; k < 4; k++) { const b = C.ball(.16, { c: '#9aa3ad' }); G.add(b); neu.push(b); }
    const lval = lab('', V3(0, 4.7, Z0), 'val');
    lab('p', () => step === 0 ? c12.position.clone().add(V3(-.9, .6, 0)) : null, 'vec r'); lab('n', () => step === 0 ? c12.position.clone().add(V3(.9, .6, 0)) : null, 'vec k'); lab('¹²C', () => step === 0 ? c12.position.clone().add(V3(0, 1.1, 0)) : null, 'tag');
    lab('⁴He', () => step === 1 ? nB.position.clone().add(V3(0, .6, 0)) : null, 'tag'); lab('2p + 2n', () => step === 1 ? V3(2.3 + pans[1].position.x - 2.3, pans[1].position.y - .2, Z0 + .3) : null, 'tag'); lab('Δm', () => step === 1 ? V3(0, 3.2, Z0) : null, 'vec o');
    lab('α', () => step === 2 && alpha.visible ? alpha.position.clone().add(V3(0, .5, 0)) : null, 'vec r'); lab('β⁻', () => step === 3 && eB.visible ? eB.position.clone().add(V3(0, .35, 0)) : null, 'vec b'); lab('ν̃', () => step === 3 && nuB.visible ? nuB.position.clone().add(V3(0, .3, 0)) : null, 'sym'); lab('γ', () => step === 3 && gam.visible ? V3(1.8, Y + .6, Z0 - 1.6) : null, 'vec p');
    lab('n', () => step === 5 && neu[0].visible ? neu[0].position.clone().add(V3(0, .35, 0)) : null, 'vec k'); lab('²³⁵U', () => step === 5 && U5.visible ? U5.position.clone().add(V3(0, 1.3, 0)) : null, 'tag');
    let step = 0, t = 0, hit = -1;
    // every colour gets its legend line (teacher 2026-12-24: "no colour explanations")
    const nucs = () => [c12, nB, U, U5, alpha].concat(frags);
    C.key(() => nucs().flatMap(n => n.balls.filter(b => b.userData.p && b.material.color.getHex() === 0xd2453a)).concat(free.slice(0, 2)), W3('proton', 'протон', 'proton'), W3("Qizil shar — proton: musbat zaryadli nuklon, massasi 1,00728 u.", 'Красный шар — протон: положительно заряженный нуклон, масса 1,00728 а. е. м.', 'Red ball: a proton, the positively charged nucleon, mass 1.00728 u.'), { k: 'dot', c: '#d2453a' });
    C.key(() => nucs().flatMap(n => n.balls.filter(b => !b.userData.p || b.material.color.getHex() !== 0xd2453a)).concat(free.slice(2), neu), W3('neytron', 'нейтрон', 'neutron'), W3("Kulrang shar — neytron: zaryadsiz nuklon, massasi 1,00866 u.", 'Серый шар — нейтрон: нуклон без заряда, масса 1,00866 а. е. м.', 'Grey ball: a neutron, the uncharged nucleon, mass 1.00866 u.'), { k: 'dot', c: '#9aa3ad' });
    C.key(() => step === 3 ? [U] : [], W3('elektron (β⁻ zarra)', 'электрон (β⁻-частица)', 'electron (β⁻ particle)'), W3("Ko'k sharcha — β⁻ yemirilishda neytron protonga aylanganda chiqadigan elektron.", 'Синий шарик — электрон, вылетающий при β⁻-распаде, когда нейтрон превращается в протон.', 'Blue ball: the electron sent out in β⁻ decay, when a neutron turns into a proton.'), { k: 'dot', c: '#1f5fb5' });
    C.key(() => step === 3 ? [U] : [], W3('antineytrino ν̃', 'антинейтрино ν̃', 'antineutrino ν̃'), W3("Oq kichik sharcha — antineytrino: energiyaning bir qismini olib ketadi, deyarli hech narsa bilan ta'sirlashmaydi.", 'Маленький белый шарик — антинейтрино: уносит часть энергии и почти ни с чем не взаимодействует.', 'Small white ball: the antineutrino; it carries away part of the energy and hardly interacts with anything.'), { k: 'dot', c: '#ffffff' });
    C.key(() => step === 3 ? [U] : [], W3('γ kvant', 'γ-квант', 'γ ray'), W3("Binafsha to'lqin — γ nurlanish: uyg'ongan yadro ortiqcha energiyasini foton qilib chiqaradi.", 'Фиолетовая волна — γ-излучение: возбуждённое ядро отдаёт лишнюю энергию в виде фотона.', 'Purple wave: γ radiation, the excited nucleus giving off its extra energy as a photon.'), { k: 'line', c: '#7a3fc4' });
    C.key(() => cells.filter(c => c.material.color.getHex() === 0x2fb36b), W3("hali yemirilmagan yadro", 'ещё не распавшееся ядро', 'nucleus not yet decayed'), W3("Yashil sharlar — hali yemirilmagan yadrolar; har biri istalgan paytda tasodifan yemiriladi.", 'Зелёные шары — ещё не распавшиеся ядра; каждое распадается случайно в любой момент.', 'Green balls: nuclei that have not decayed yet; each one decays at a random moment.'), { k: 'dot', c: '#2fb36b' });
    C.key(() => cells.filter(c => c.material.color.getHex() !== 0x2fb36b), W3("yemirilgan yadro", 'распавшееся ядро', 'decayed nucleus'), W3("Kulrang sharlar — yemirilgan yadrolar. Har T½ vaqtda yashillarning yarmi kulrangga aylanadi.", 'Серые шары — распавшиеся ядра. За каждое T½ половина зелёных становится серыми.', 'Grey balls: decayed nuclei. Every T½ half of the green ones turn grey.'), { k: 'dot', c: '#c9cdd3' });
    const api = { n: 6,
      go(i) { step = i; t = 0; hit = -1; c12.visible = i === 0; bal.visible = i === 1; U.visible = i === 2 || i === 3; alpha.visible = i === 2; eB.visible = nuB.visible = gam.visible = i === 3; tray.visible = i === 4; U5.visible = i === 5; frags.forEach(f => f.visible = false); neu.forEach(n => n.visible = i === 5);
        cd.visible = i === 1 || i === 4; U.balls.forEach(b => { b.position.copy(b.userData.home); b.material = b.userData.p ? U.balls.find(x => x.userData.p).material : b.material; }); cells.forEach(c => c.material.color.set(0x2fb36b));
        if (i === 1) cd.draw((g, w, h) => { const A = axes(g, w, h, 'A', 'E/A'); const f = u => { const a = 2 + u * 236; const B = 15.75 * a - 17.8 * Math.pow(a, 2 / 3) - .711 * (a / 2.2) * (a / 2.2) / Math.cbrt(a) - 23.7 * Math.pow(a - 2 * a / 2.2, 2) / a; return Math.max(0, B / a / 9); }; curveOn(g, A, f, '#c0392b', 5); g.fillStyle = '#2b2b2b'; g.font = 'italic 30px Georgia'; g.fillText('Fe', A.X(54 / 236), A.Y(f(54 / 236)) - 16); g.fillText('U', A.X(234 / 236) - 30, A.Y(f(1)) - 16); });
        if (i === 4) cd.draw((g, w, h) => { const A = axes(g, w, h, 't', 'N'); curveOn(g, A, u => Math.pow(.5, u * 4), '#2fb36b', 5); g.strokeStyle = '#999'; g.setLineDash([8, 8]); g.beginPath(); g.moveTo(A.X(.25), A.Y(0)); g.lineTo(A.X(.25), A.Y(.5)); g.lineTo(A.X(0), A.Y(.5)); g.stroke(); g.setLineDash([]); g.fillStyle = '#2b2b2b'; g.font = 'italic 30px Georgia'; g.fillText('T½', A.X(.25) - 10, h - 16); }); },
      tick(T, dt) { t += dt; const f = num;
        if (step === 0) { c12.rotation.y = t * .4; c12.balls.forEach((b, k) => b.position.copy(b.userData.home).multiplyScalar(1 + .03 * Math.sin(t * 5 + k))); lval.e.textContent = 'A = Z + N · R = R₀·∛A · R₀ ≈ 1,2 fm'; }
        if (step === 1) { const tilt = -.12 * Math.min(1, t * .6); beamB.rotation.z = tilt; [-2.3, 2.3].forEach((x, k) => { pans[k].position.set(x * Math.cos(tilt), 2.6 + x * Math.sin(tilt), Z0); });
          nB.position.copy(pans[0].position).add(V3(0, -1.0, 0)); free.forEach((b, k) => b.position.copy(pans[1].position).add(V3(-.3 + (k % 2) * .6, -1.05 + Math.floor(k / 2) * .38, 0)));
          lval.e.textContent = `Eʙ = Δm·c² · ⁴He: 28,3 ${C.un('MeV')}`; }
        if (step === 2) { const c = (t % 5) / 5; U.rotation.y = t * .3; alpha.position.set(-1.2 + (c < .3 ? 1.1 : 1.1 + (c - .3) * 6), Y, Z0 - (c < .3 ? 0 : (c - .3) * 1.5)); lval.e.textContent = '²³⁸U → ²³⁴Th + ⁴He (α) · T½ = 4,47·10⁹ yil'.replace('yil', tx(W3('yil', 'лет', 'years'))); }
        if (step === 3) { const c = (t % 5) / 5; const nb = U.balls.find(b => !b.userData.p && b.userData.home.x > .2); if (nb) nb.material = c > .3 ? U.balls.find(x => x.userData.p).material : U.balls.find(x => !x.userData.p).material;
          const s = Math.max(0, c - .3) / .7, o = U.position; eB.position.set(o.x + 1 + s * 4, Y + .2, Z0 + s * 1.2); nuB.position.set(o.x + .8 + s * 3.5, Y - .3, Z0 + 1.0 + s * 1.8); eB.visible = nuB.visible = c > .3; gam.visible = c > .55; if (gam.visible) { const u = (c - .55) / .45; gam.set(V3(o.x + .8 + u * 4, Y + .2, Z0 - .6 - u * 1.3), V3(o.x + 1.9 + u * 4, Y + .2, Z0 - .8 - u * 1.3), t * 12, .15, 4); }
          lval.e.textContent = 'n → p + e⁻ + ν̃ · γ: hν'; }
        if (step === 4) { const tt = t % 20; let n = 0; cells.forEach(c => { const dec = tt > c.userData.T; c.material.color.set(dec ? 0xc9cdd3 : 0x2fb36b); if (!dec) n++; }); lval.e.textContent = `N = N₀·2^(−t/T½)`.replace('2^(−t/T½)', 'exp(−λt)') + ` · T½ = 4 s · N = ${n}`.replace(' s ', ' ' + C.un('s') + ' '); }
        if (step === 5) { const c = (t % 7) / 7; const nIn = neu[0]; if (c < .3) { U5.visible = true; frags.forEach(f => f.visible = false); nIn.position.set(-3.8 + c / .3 * 2.9, Y, Z0); neu.slice(1).forEach(b => b.visible = false); U5.scale.set(1, 1, 1); }
          else if (c < .45) { nIn.visible = false; const s = (c - .3) / .15; U5.scale.set(1 + .35 * s, 1 - .15 * s, 1 - .15 * s); }
          else { U5.visible = false; nIn.visible = true; const s = (c - .45) / .55; frags.forEach((fr, k) => { fr.visible = true; fr.position.set(-.2 + (k ? 1 : -1) * (.6 + s * 2.2), Y, Z0 + (k ? -1 : 1) * s * .8); fr.rotation.y = s * 3; });
            neu.forEach((b, k) => { b.visible = true; const a = k * 2.1 + .5; b.position.set(-.2 + Math.cos(a) * s * 3.4, Y + (k % 2 ? .3 : -.2) * s, Z0 + Math.sin(a) * s * 2.4); }); }
          if (c < .3) nIn.visible = true; lval.e.textContent = `²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n + ≈ 200 ${C.un('MeV')}`; } } };
    return api;
  };
