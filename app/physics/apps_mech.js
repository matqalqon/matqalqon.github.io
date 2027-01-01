  // ===================================================================================== MECHANICS (semester 1, lectures 1-8)
  // Each apparatus stands on the right page (its group G: x across the page -5.3..5.3, z from the top edge -7..5, y up).
  // go(i, dur, first) shows step i exactly as the caption says; tick(t, dt) animates. n = how many steps it expects.

  // M1: a cart on a track pulls a paper tape through a ticker timer (a dot every 0.1 s): equal gaps = uniform motion,
  // growing gaps = acceleration; an x–t graph card draws the motion; finally there and back: path versus displacement.
  APP.track = function (C) {
    const { G, THREE, V3, box3, cyl, at, arrow, card, axes, curveOn, lab, tx, W3, tween, line, screw, post, foot, cable, knob, vents } = C;
    const X0 = -3.2, X1 = 4.4, TZ = 1.2;
    const rig = new THREE.Group(); G.add(rig);   // the track and all on it (tilts in step 5)
    rig.add(at(box3(9.6, .28, 1.3, { c: '#eceef1' }), .2, .14, TZ));
    rig.add(at(box3(9.6, .1, .12, { c: '#d3d7dd' }), .2, .33, TZ - .45), at(box3(9.6, .1, .12, { c: '#d3d7dd' }), .2, .33, TZ + .45));
    // the track's hardware: levelling feet under both ends, rubber-faced end stops, the rails screwed down every 1.2
    for (const x of [-4.4, 4.8]) for (const dz of [-.5, .5]) rig.add(at(foot(.12, .12), x, -.2, TZ + dz));
    { const st = box3(.22, .42, 1.2, { c: '#7d8590' }); rig.add(at(st, 4.92, .45, TZ)); rig.add(at(box3(.06, .3, .9, { c: '#2f3135', r: .9 }), 4.78, .45, TZ));
      rig.add(at(screw(.05, 'x'), 5.03, .5, TZ - .4), at(screw(.05, 'x'), 5.03, .5, TZ + .4)); }
    for (let x = -4.2; x <= 4.7; x += 1.2) for (const dz of [-.45, .45]) rig.add(at(screw(.035), x, .38, TZ + dz));
    // the scale with marks every 1 unit (metres in the caption)
    const scl = C.canvasTex(2048, 128, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#2b2b2b'; g.strokeStyle = '#2b2b2b'; g.font = 'bold 44px Georgia, serif'; g.textAlign = 'center';
      for (let i = 0; i <= 40; i++) { const x = 40 + (w - 80) * i / 40; g.lineWidth = i % 5 ? 2 : 4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, i % 5 ? 30 : 52); g.stroke(); if (i % 5 === 0) g.fillText(String(i / 5), x, 104); } });
    const sm = new THREE.Mesh(new THREE.BoxGeometry(9.0, .04, .6), [0, 0, 1, 0, 0, 0].map(k => k ? new THREE.MeshStandardMaterial({ map: scl, roughness: .9 }) : new THREE.MeshStandardMaterial({ color: '#fffdf6' })));
    sm.position.set(.2 + (X0 + X1) / 2 - .6, .3, TZ + 1.0); sm.scale.x = (X1 - X0 + .9) / 9; rig.add(sm);
    const U = (X1 - X0) / 8;   // world units per metre on the scale
    // the ticker timer at the left end
    // the ticker timer: a housing on a base plate with four screws, vent slots, a name plate; on top a striker arm on a pivot over
    // a carbon-paper disc; two terminals at the back, cabled to a low-voltage supply (a box with a dial, a switch and a lamp)
    const tim = new THREE.Group(); tim.add(at(box3(1.3, .08, 1.3, { c: '#5b6068' }), 0, .04, 0)); tim.add(at(box3(1.1, .62, 1.1, { c: '#f1e9d6' }), 0, .39, 0));
    for (const [x, z] of [[-.55, -.55], [.55, -.55], [-.55, .55], [.55, .55]]) tim.add(at(screw(.04), x, .08, z));
    tim.add(at(vents(.5, .3, 5), -.15, .4, .56)); tim.add(at(box3(.42, .14, .02, { c: '#c9a14a', m: .5, r: .35, ink: false }), .22, .58, .56));
    tim.add(at(cyl(.24, .24, .03, { c: '#1d1d1f', r: .6, seg: 28 }), .2, .72, 0));                       // the carbon-paper disc
    tim.add(at(cyl(.06, .06, .3, { c: '#7d8590', seg: 12 }), -.32, .85, 0));                             // the pivot post
    const ham = new THREE.Group(); ham.add(at(box3(.66, .07, .12, { c: '#c0392b' }), .25, 0, 0)); ham.add(at(cyl(.04, .03, .16, { c: '#d6d9de', m: .5, seg: 10 }), .52, -.1, 0));
    ham.position.set(-.3, 1.0, 0); tim.add(ham); ham.userData.y0 = 1.0;
    tim.add(at(post('#c0392b', .8), -.3, .7, -.42), at(post('#2b2b2b', .8), .05, .7, -.42));
    tim.position.set(X0 - 1.35, .28, TZ); rig.add(tim);
    const PS = new THREE.Group(); PS.add(at(box3(1.3, .8, .9, { c: '#e9e4d8' }), 0, .4, 0)); PS.add(at(knob(.15), -.25, .45, .45), at(box3(.1, .2, .08, { c: '#2f3135' }), .25, .5, .47));
    const lamp = C.ball(.06, { c: '#ffb347', e: '#ff8a00', ei: .9 }); lamp.position.set(.42, .62, .45); PS.add(lamp); PS.add(at(vents(.9, .22, 4), 0, .62, -.46));
    PS.add(at(post('#c0392b', .8), -.3, .8, -.15), at(post('#2b2b2b', .8), .1, .8, -.15)); PS.position.set(-4.3, 0, TZ - 2.4); G.add(PS);
    G.add(cable(V3(-4.6, 1.05, TZ - 2.55), V3(X0 - 1.65, 1.2, TZ - .42), .55, '#c0392b'), cable(V3(-4.2, 1.05, TZ - 2.55), V3(X0 - 1.3, 1.2, TZ - .42), .5, '#2b2b2b'));

    // the cart: a body, four wheels, a stand for the tape
    const cart = new THREE.Group(); cart.add(at(box3(1.3, .45, .9, { c: '#fbfaf5' }), 0, .5, 0));
    for (const [x, z] of [[-.42, -.47], [.42, -.47], [-.42, .47], [.42, .47]]) { const wh = cyl(.2, .2, .12, { c: '#e3e5ea' }); wh.rotation.x = Math.PI / 2; wh.position.set(x, .25, z); cart.add(wh); }
    cart.add(at(box3(.7, .22, .6, { c: '#9aa0a8' }), .05, .83, 0));                                    // a slotted load on top
    for (const [x, z] of [[-.25, -.22], [.35, -.22], [-.25, .22], [.35, .22]]) cart.add(at(screw(.035), x, .94, z));
    for (const [x, z] of [[-.42, -.54], [.42, -.54], [-.42, .54], [.42, .54]]) { const hb = cyl(.07, .07, .04, { c: '#7d8590', seg: 12, ink: false }); hb.rotation.x = Math.PI / 2; hb.position.set(x, .25, z); cart.add(hb); }
    cart.add(at(cyl(.03, .03, .2, { c: '#d6d9de', m: .5, seg: 8, ink: false }), -.72, .5, 0));        // the hook the tape is clipped to
    rig.add(cart); const ptX = V3(); cart.position.set(X0, .2, TZ);
    // the paper tape from the timer to the cart, and its dots
    const tape = new THREE.Mesh(new THREE.BoxGeometry(1, .012, .34), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .9 })); tape.position.set(0, .43, TZ); rig.add(tape);
    const DOTS = 60, dm = new THREE.InstancedMesh(new THREE.CylinderGeometry(.045, .045, .02, 10), new THREE.MeshBasicMaterial({ color: 0x1b1b1b }), DOTS); dm.frustumCulled = false; rig.add(dm);
    const M4 = new THREE.Matrix4();
    // the x axis and the origin
    const ax = arrow('#2b2b2b', .035); rig.add(ax); ax.set(V3(X0 - .2, .2, TZ + 1.55), V3(X1 - X0 + 1.1, 0, 0)); ax.visible = false;
    const lO = lab('O', () => C.lw(rig, V3(X0, .3, TZ + 1.7)), 'sym'), lX = lab('x, m', () => C.lw(rig, V3(X1 + 1.05, .3, TZ + 1.7)), 'sym');
    // the velocity vector over the cart
    const va = arrow('#1f9d55', .06); rig.add(va); va.visible = false;
    const lv = lab('v', () => va.visible ? C.lw(cart, V3(.3, 1.45, 0)) : null, 'vec g');
    // the path and the displacement (step 6)
    const pathL = line([V3(0, 0, 0), V3(0, 0, 0)], 0xe07b20, 5); rig.add(pathL); pathL.visible = false;
    const disp = arrow('#7a3fc4', .06); rig.add(disp); disp.visible = false;
    const lS = lab(tx(W3("yo'l s", 'путь s', 'path s')), () => pathL.visible ? C.lw(rig, V3(X0 + 2.2, 1.55, TZ - .2)) : null, 'vec o'), lD = lab(tx(W3("ko'chish Δr", 'перемещение Δr', 'displacement Δr')), () => disp.visible ? C.lw(rig, V3(X0 + 1.8, .9, TZ + 2.2)) : null, 'vec p');
    // the graph card behind the track: x against t
    const gc = card(5.2, 3.2, null); gc.position.set(-.6, 0, -3.4); G.add(gc);
    const lCart = lab('1 ' + tx(W3('arava', 'тележка', 'cart')), () => C.lw(cart, V3(.3, 1.0, -.5)), 'tag'), lTim = lab('2 ' + tx(W3('taymer', 'таймер', 'timer')), () => C.lw(tim, V3(-.3, 1.4, -.3)), 'tag');
    const lTape = lab('3 ' + tx(W3('lenta', 'лента', 'tape')), () => C.lw(rig, V3(X0 + .1, .45, TZ + .5)), 'tag'), lG = lab('4 ' + tx(W3('x(t) grafigi', 'график x(t)', 'x(t) graph')), () => C.lw(gc, V3(2.2, 3.6, 0)), 'tag');
    const lMP = lab(tx(W3('moddiy nuqta', 'материальная точка', 'material point')), () => mp.visible ? C.lw(cart, V3(0, 1.25, 0)) : null, 'vec r');
    const mp = C.ball(.13, { c: '#e74c3c', e: '#e74c3c', ei: .5 }); mp.position.set(0, .75, 0); cart.add(mp); mp.visible = false;
    // the motion: mode 'rest' | 'uni' (v = 1 m/s) | 'acc' (a = 0.5 m/s² from rest) | 'back' (out to 6 m, back to 3 m)
    let mode = 'rest', t = 0, ticks = [], hist = [], pause = 0;
    const xOf = tt => mode === 'uni' ? Math.min(7.6, tt * 1.0) : mode === 'acc' ? Math.min(7.6, .25 * tt * tt) : mode === 'back' ? (tt < 6 ? tt : Math.max(3, 6 - (tt - 6))) : 0;
    const vOf = tt => mode === 'uni' ? 1 : mode === 'acc' ? .5 * tt : mode === 'back' ? (tt < 6 ? 1 : tt < 9 ? -1 : 0) : 0;
    const tEnd = () => mode === 'uni' ? 7.6 : mode === 'acc' ? Math.sqrt(7.6 / .25) : mode === 'back' ? 9 : 0;
    function plot() { gc.draw((g, w, h) => { const Ax = axes(g, w, h, 't, s', 'x, m'); const te = Math.max(tEnd(), 1);
      g.fillStyle = '#2b2b2b'; g.font = '30px Georgia, serif'; for (let i = 1; i <= 4; i++) { g.fillText(String(i * 2), Ax.X(0) - 40, Ax.Y(i * 2 / 8) + 10); }
      if (mode === 'rest') curveOn(g, Ax, u => shown === 1 ? (1 - Math.cos(.7 * u * 9)) / 2 * 3 / 8 : .02, '#1f6fd1', 10, 160);   // at rest x stays the same: a level line (owner 2027-01-01: the board showed nothing)
      if (hist.length > 1) curveOn(g, Ax, null || (u => { const tt = u * te; if (tt > t + 1e-6) return null; return xOf(tt) / 8; }), mode === 'acc' ? '#c0392b' : mode === 'back' ? '#e07b20' : '#1f6fd1', 10, 200);
      g.fillStyle = '#4b4438'; g.font = 'italic bold 44px Georgia, serif'; g.fillText(mode === 'uni' ? 'x = v·t' : mode === 'acc' ? 'x = at²/2' : mode === 'back' ? 's ≠ |Δr|' : shown === 1 ? 'x(t)' : 'x = const', w - 290, 70); }); }
    const wedge = box3(1.0, 1, 1.2, { c: '#e9d9b8' }); wedge.position.set(X0 - 1.0, 0, TZ); G.add(wedge); wedge.visible = false;
    let shown = -1, tilt = 0, plotT = 0;
    function setTilt(a, dur) { const a0 = tilt; tween(dur, k => { tilt = a0 + (a - a0) * k; rig.rotation.z = -tilt; rig.position.y = Math.sin(tilt) * 5.2; const hh = Math.sin(tilt) * 10.3; wedge.visible = hh > .05; wedge.scale.y = Math.max(.01, hh); wedge.position.y = hh / 2; }); }
    C.key(gc, W3('x(t) grafigi', 'график x(t)', 'graph of x(t)'), W3("Aravaning koordinatasi vaqtga bog'liq ravishda. Tekis harakatda — to'g'ri chiziq, tezlanuvchan harakatda — parabola.", 'Координата тележки в зависимости от времени. При равномерном движении — прямая, при ускоренном — парабола.', 'The position of the cart against time: a straight line for steady motion, a parabola for accelerated motion.'));
    C.key(pathL, W3("bosib o'tilgan yo'l s", 'пройденный путь s', 'path travelled, s'), W3("Jism haqiqatda yurgan izning uzunligi; har doim musbat.", 'Длина следа, который тело действительно прошло; всегда положительна.', 'The length of the track the body actually covered; always positive.'));
    const api = { n: 6,
      go(i, dur) { shown = i; t = 0; ticks = []; hist = []; pause = 0;
        mode = i <= 1 ? 'rest' : i <= 3 ? 'uni' : i === 4 ? 'acc' : 'back';
        ax.visible = true; mp.visible = i === 1; va.visible = i === 3 || i === 4; pathL.visible = disp.visible = false; dm.count = 0;
        setTilt(i === 4 ? .05 : 0, Math.min(dur, 900)); plot(); },
      tick(T, dt) {
        // step 2 (MAT-25: every step moves): the cart rolls slowly to and fro and its material point rides with it
        if (mode === 'rest') { const u = shown === 1 ? (1 - Math.cos(T * .7)) / 2 : 0; cart.position.x = X0 + u * 3 * U; mp.scale.setScalar(shown === 1 ? 1 + .25 * Math.sin(T * 4) : 1);
          tape.visible = false; dm.count = 0; ham.rotation.z = 0; return; }
        if (pause > 0) { pause -= dt; if (pause <= 0) { t = 0; ticks = []; hist = []; } return; }
        t += dt; const te = tEnd(); if (t >= te) { t = te; pause = 1.6; }
        const x = xOf(t); cart.position.x = X0 + x * U;
        // the timer strikes every 0.1 s
        if (!ticks.length || t - ticks[ticks.length - 1].t >= .1) ticks.push({ t, x });
        ham.rotation.z = (((t * 10) % 1) < .3 ? -.14 : 0);   // the striker taps the disc every 0.1 s
        const tl = cart.position.x - .65 - (tim.position.x + .55); tape.visible = tl > .02; tape.scale.x = Math.max(.01, tl); tape.position.x = tim.position.x + .55 + tl / 2;
        let k = 0; for (const tk of ticks) { const dx = (x - tk.x) * U; const px = tim.position.x + .55 + dx; if (px > cart.position.x - .65 || k >= DOTS) continue; M4.makeTranslation(px, .445, TZ); dm.setMatrixAt(k++, M4); } dm.count = k; dm.instanceMatrix.needsUpdate = true;
        hist.push(t); if (T - plotT > .12) { plotT = T; plot(); }
        if (va.visible) va.set(cart.position.clone().add(V3(-.2, 1.05, 0)), V3(Math.max(.05, vOf(t)) * 1.2, 0, 0));
        if (mode === 'back') { const s = t < 6 ? t : 6 + (t - 6); const xe = xOf(t);
          pathL.visible = true; const pts = [V3(X0, 1.3, TZ - .2), V3(X0 + Math.min(6, s) * U, 1.3, TZ - .2)]; if (s > 6) pts.push(V3(X0 + 6 * U, 1.55, TZ - .2), V3(X0 + (6 - Math.min(3, s - 6)) * U, 1.55, TZ - .2)); pathL.setPts(pts);
          disp.visible = xe > .05; if (disp.visible) disp.set(V3(X0, .75, TZ + 1.9), V3(xe * U, 0, 0)); }
      } };
    return api;
  };

  // M2: a ball rolls along a curved channel on a board (two bends of different radius): v along the tangent, aₙ = v²/R
  // toward the centre of curvature (the dashed circle), aτ along v when it speeds up, and a = aτ + aₙ.
  APP.curve = function (C) {
    const { G, THREE, V3, box3, ball, tube, arrow, lab, tx, W3, dashed } = C;
    G.add(C.at(box3(10, .16, 9.4, { c: '#f3eee2' }), 0, .08, -.6));
    // the centre line by arc length: [length, curvature]; heading θ: direction (cos θ, 0, −sin θ)
    const SEG = [[5.0, 0], [Math.PI * 2.3, 1 / 2.3], [2.4, 0], [Math.PI * 1.1, -1 / 1.1], [4.2, 0]], Y = .36;
    const P0 = V3(-4.4, Y, 3.0), pts = [], kap = [], hd = [], DS = .02; let p = P0.clone(), th = 0, S = 0;
    for (const [len, k] of SEG) { const n = Math.round(len / DS); for (let i = 0; i < n; i++) { pts.push(p.clone()); kap.push(k); hd.push(th); th += k * DS; p.add(V3(Math.cos(th) * DS, 0, -Math.sin(th) * DS)); } S += len; }
    pts.push(p.clone()); kap.push(0); hd.push(th); const N = pts.length;
    const at = s => { const i = Math.max(0, Math.min(N - 1, Math.round(s / DS))); return { p: pts[i], k: kap[i], t: V3(Math.cos(hd[i]), 0, -Math.sin(hd[i])), n: V3(-Math.sin(hd[i]), 0, -Math.cos(hd[i])) }; };
    // the channel: two rails beside the centre line
    for (const o of [-.24, .24]) { const r = []; for (let i = 0; i < N; i += 8) { const q = at(i * DS); r.push(q.p.clone().addScaledVector(q.n, o).setY(.24)); } G.add(tube(r, .06, { c: '#e7e9ee', seg: 600 })); }
    const b = ball(.2, { c: '#dfe3ea', m: .5, r: .3 }); G.add(b);
    const vA = arrow('#1f9d55', .055), nA = arrow('#1f5fb5', .055), tA = arrow('#d4741c', .055), aA = arrow('#7a3fc4', .065); G.add(vA, nA, tA, aA);
    const lv = lab('v', () => vA.visible ? vA.tip : null, 'vec g'), ln = lab('aₙ', () => nA.visible ? nA.tip : null, 'vec b'), lt = lab('aτ', () => tA.visible ? tA.tip : null, 'vec o'), la = lab('a', () => aA.visible ? aA.tip : null, 'vec p');
    // the circle of curvature at the ball
    const circ = new THREE.Group(); G.add(circ); let circK = 0;
    function setCirc(c0, R) { circ.clear(); if (!R) return; const ps = []; for (let i = 0; i <= 96; i++) { const a = i / 96 * Math.PI * 2; ps.push(V3(c0.x + Math.cos(a) * R, Y + .01, c0.z + Math.sin(a) * R)); } circ.add(dashed(ps, 0x1f5fb5, 1.6, .2)); circ.add(dashed([c0.clone().setY(Y), b.position.clone()], 0x1f5fb5, 1.4, .14)); }
    const lR = lab('R', () => circK ? circ.userData.mid : null, 'sym');
    const par = new THREE.Group(); G.add(par);
    const lval = lab('', () => step >= 2 ? b.position.clone().add(V3(0, 1.6, 0)) : null, 'val');
    const lC = lab('1 ' + tx(W3('kanal', 'жёлоб', 'channel')), V3(-3.2, .5, 3.6), 'tag'), lB = lab('2 ' + tx(W3('sharcha', 'шарик', 'ball')), () => b.position.clone().add(V3(0, .7, 0)), 'tag');
    let step = 0, s = 0, v = 2.2, aT = 0, wait = 0;
    const VS = .45, AS = .32;
    C.key(circ, W3("egrilik aylanasi va radiusi R", 'окружность кривизны и радиус R', 'circle of curvature and its radius R'), W3("Ko'k uzuq chiziqlar — shu nuqtada traektoriyaga eng yaqin aylana va uning radiusi. aₙ = v²/R.", 'Синие пунктиры — окружность, ближе всего прилегающая к траектории в этой точке, и её радиус. aₙ = v²/R.', 'The blue dashed lines are the circle that best fits the path at this point, and its radius. aₙ = v²/R.'), { k: 'dash', c: '#1f5fb5' });
    C.key(par, W3("tezlanishlar parallelogrammi", 'параллелограмм ускорений', 'parallelogram of accelerations'), W3("Binafsha uzuq chiziqlar aₙ va aτ ni qo'shib to'liq tezlanish a ni hosil qiladi: a = √(aₙ² + aτ²).", 'Фиолетовые пунктиры складывают aₙ и aτ в полное ускорение a: a = √(aₙ² + aτ²).', 'The purple dashed lines add aₙ and aτ into the total acceleration a: a = √(aₙ² + aτ²).'), { k: 'dash', c: '#7a3fc4' });
    const api = { n: 6, go(i) { step = i; s = 0; wait = 0; v = i >= 3 && i <= 4 ? 1.0 : 2.2; aT = i >= 3 && i <= 4 ? .3 : 0; },
      tick(T, dt) {
        if (wait > 0) { wait -= dt; if (wait <= 0) { s = 0; v = step >= 3 && step <= 4 ? 1.0 : 2.2; } return; }
        v += aT * dt; s += v * dt; if (s >= S - .05) { s = S - .05; wait = 1.2; }
        const q = at(s); b.position.copy(q.p).setY(Y); b.rotation.z -= v * dt / .2;
        const an = v * v * Math.abs(q.k), nd = q.n.clone().multiplyScalar(Math.sign(q.k) || 1), up = V3(0, .02, 0);
        const P = b.position.clone().add(up);
        vA.visible = step >= 1; if (vA.visible) { vA.set(P, q.t.clone().multiplyScalar(v * VS)); vA.tip = P.clone().addScaledVector(q.t, v * VS + .3); }
        nA.visible = step >= 2 && an > .01 && step !== 3; if (nA.visible) { nA.set(P, nd.clone().multiplyScalar(an * AS)); nA.tip = P.clone().addScaledVector(nd, an * AS + .3); }
        tA.visible = (step === 3 || step === 4) && aT > 0; if (tA.visible) { tA.set(P.clone().add(V3(0, .05, 0)), q.t.clone().multiplyScalar(aT * AS * 4)); tA.tip = P.clone().addScaledVector(q.t, aT * AS * 4 + .25).add(V3(0, .3, 0)); }
        aA.visible = step === 4 && an > .01; par.clear();
        if (aA.visible) { const at4 = q.t.clone().multiplyScalar(aT * AS * 4), an4 = nd.clone().multiplyScalar(an * AS), tot = at4.clone().add(an4); aA.set(P.clone().add(V3(0, .1, 0)), tot); aA.tip = P.clone().add(tot).add(V3(0, .35, 0));
          par.add(dashed([P.clone().add(at4), P.clone().add(tot)], 0x7a3fc4, 1.2, .1), dashed([P.clone().add(an4), P.clone().add(tot)], 0x7a3fc4, 1.2, .1)); }
        // the circle of curvature (steps 3 and 6) and the numbers
        const k = (step === 2 || step === 5) && q.k ? q.k : 0;
        if (k !== circK || (k && Math.abs(s - (circ.userData.s || 0)) > .15)) { circK = k; if (k) { const R = 1 / Math.abs(k), c0 = q.p.clone().addScaledVector(nd, R); setCirc(c0, R); circ.userData.mid = c0.clone().add(b.position).multiplyScalar(.5).setY(Y + .3); circ.userData.s = s; } else setCirc(null, 0); }
        if (step >= 2) { const R = q.k ? C.num(1 / Math.abs(q.k), 1) : '∞'; lval.e.textContent = step === 5 || step === 2 ? `R = ${R} ${C.un('m')} · aₙ = v²/R = ${C.num(an, 1)} ${C.un('m/s²')}` : step === 4 ? `a = √(aτ² + aₙ²) = ${C.num(Math.hypot(aT, an), 2)} ${C.un('m/s²')}` : `v = ${C.num(v, 1)} ${C.un('m/s')}`; }
      } };
    return api;
  };

  // M3: a wheel turns about a fixed axle: angle φ (the sector), arc s = φR, ω on the axle (right-hand rule), v = ωr at two
  // points, ε when it speeds up with aτ = εr, and the centripetal aₙ = ω²r.
  APP.wheel = function (C) {
    const { G, THREE, V3, box3, cyl, ball, tube, arrow, lab, tx, W3, dashed } = C;
    const H = 3.0, Rw = 2.4, Z = -.6, ctr = V3(.2, H, Z);
    // the stand
    G.add(C.at(box3(5.2, .25, 2.2, { c: '#efe8d8' }), .2, .12, Z));
    for (const s of [-1, 1]) { const leg = box3(.22, H + .3, .22, { c: '#efe8d8' }); leg.position.set(.2 + s * .9, H / 2, Z - .7); leg.rotation.z = -s * .2; G.add(leg); }
    const axle = cyl(.09, .09, 2.2, { c: '#dcdfe4', m: .3 }); axle.rotation.x = Math.PI / 2; axle.position.copy(ctr); G.add(axle);
    const W = new THREE.Group(); W.position.copy(ctr); G.add(W);
    const rimPts = []; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2; rimPts.push(V3(Math.cos(a) * Rw, Math.sin(a) * Rw, 0)); }
    W.add(tube(rimPts, .12, { closed: true, c: '#f4f1e8', seg: 240 }));
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, sp = cyl(.035, .035, Rw, { c: '#e9e6dc', seg: 8 }); sp.rotation.z = a - Math.PI / 2; sp.position.set(Math.cos(a) * Rw / 2, Math.sin(a) * Rw / 2, 0); W.add(sp); }
    const hub = cyl(.32, .32, .4, { c: '#e6e2d6' }); hub.rotation.x = Math.PI / 2; W.add(hub);
    const pA = ball(.16, { c: '#e74c3c', e: '#e74c3c', ei: .35 }), pB = ball(.18, { c: '#2f6fd1', e: '#2f6fd1', ei: .35 }); pA.position.set(Rw / 2, 0, .12); pB.position.set(Rw, 0, .16); W.add(pA, pB);
    // the swept angle: a sector and the arc on the rim
    const sec = new THREE.Mesh(new THREE.CircleGeometry(Rw * .96, 64, 0, .001), new THREE.MeshBasicMaterial({ color: 0xf2b134, transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false })); sec.position.copy(ctr).add(V3(0, 0, .05)); G.add(sec);
    const arcG = new THREE.Group(); G.add(arcG);
    const zero = dashed([ctr.clone().add(V3(0, 0, .1)), ctr.clone().add(V3(Rw + .6, 0, .1))], 0x3b3b3b, 1.4); G.add(zero);
    const axisL = dashed([ctr.clone().add(V3(0, 0, -2.0)), ctr.clone().add(V3(0, 0, 2.6))], 0x3b3b3b, 1.6, .2); G.add(axisL);
    const wA = arrow('#c0392b', .08), eA = arrow('#d4741c', .07); G.add(wA, eA);
    // the sense of turning (owner, 2026-12-25: "shouldn't it turn the other way?"): a curved red arrow round the hub; seen from the
    // tip of ω (the viewer) the wheel turns counter-clockwise, which is the right-hand rule
    const turn = new THREE.Group(); turn.position.copy(ctr).add(V3(0, 0, .42)); G.add(turn);
    { const m = new THREE.MeshStandardMaterial({ color: '#c0392b', emissive: '#c0392b', emissiveIntensity: .25, roughness: .5 }), Rt = 1.05, A0 = -.15, A1 = Math.PI * 1.08;
      const t = new THREE.Mesh(new THREE.TorusGeometry(Rt, .045, 8, 64, A1 - A0), m); t.rotation.z = A0; turn.add(t);
      const hd = new THREE.Mesh(new THREE.ConeGeometry(.13, .32, 16), m), a = A1; hd.position.set(Math.cos(a) * Rt, Math.sin(a) * Rt, 0); hd.rotation.z = a; turn.add(hd); }
    C.key(turn, W3("aylanish yo'nalishi", 'направление вращения', 'sense of rotation'), W3("ω strelkasi uchidan qaraganda g'ildirak soat strelkasiga qarshi aylanadi: o'ng qo'l barmoqlari aylanish bo'ylab bukilsa, bosh barmoq ω ni ko'rsatadi.", 'Если смотреть с конца стрелки ω, колесо вращается против часовой стрелки: согните пальцы правой руки по вращению — большой палец покажет ω.', "Seen from the tip of the ω arrow, the wheel turns counter-clockwise: curl the fingers of your right hand along the turning and your thumb shows ω."));
    const vAa = arrow('#1f9d55', .05), vBa = arrow('#1f9d55', .055), nAa = arrow('#1f5fb5', .05), nBa = arrow('#1f5fb5', .055), tAa = arrow('#d4741c', .045), tBa = arrow('#d4741c', .05); G.add(vAa, vBa, nAa, nBa, tAa, tBa);
    const lw = lab('ω', () => wA.visible ? wA.tip : null, 'vec r'), le = lab('ε', () => eA.visible ? ctr.clone().add(V3(-.55, -.35, 1.2)) : null, 'vec o');
    const lA = lab('A', () => C.lw(pA, V3(.25, .32, 0)), 'sym'), lB = lab('B', () => C.lw(pB, V3(.3, .32, 0)), 'sym');
    const lphi = lab('φ', () => step >= 1 ? ctr.clone().add(V3(Math.cos(phi / 2) * 1.3, Math.sin(phi / 2) * 1.3, .2)) : null, 'sym');
    const lval = lab('', () => ctr.clone().add(V3(0, Rw + 1.0, 0)), 'val');
    let step = 0, phi = 0, w = 0, eps = 0, wait = 0;
    function arc() { arcG.clear(); if (step !== 1) return; const ps = []; const n = Math.max(2, Math.round(phi * 30)); for (let i = 0; i <= n; i++) { const a = phi * i / n; ps.push(ctr.clone().add(V3(Math.cos(a) * (Rw + .18), Math.sin(a) * (Rw + .18), .1))); } arcG.add(tube(ps, .06, { c: '#e07b20', e: '#e07b20', ei: .3, hull: 0 })); }
    const tan = (a, r) => V3(-Math.sin(a) * r, Math.cos(a) * r, 0), rad = (a, r) => V3(Math.cos(a) * r, Math.sin(a) * r, 0);
    C.key(pA, W3("A nuqta — o'qdan r masofada", 'точка A — на расстоянии r от оси', 'point A — at distance r from the axis'), W3("Gardishning yarim radiusidagi nuqta. Burchak tezligi B bilan bir xil, chiziqli tezligi esa ikki marta kichik: v = ωr.", 'Точка на половине радиуса. Угловая скорость та же, что у B, а линейная вдвое меньше: v = ωr.', 'A point at half the radius. Its angular speed is the same as B’s, its linear speed half: v = ωr.'), { k: 'dot', c: '#e74c3c' });
    C.key(pB, W3("B nuqta — gardishda, R masofada", 'точка B — на ободе, на расстоянии R', 'point B — on the rim, at distance R'), W3("Gardishdagi nuqta: bir aylanishda eng uzun yo'lni bosadi, shuning uchun eng tez yuradi.", 'Точка на ободе: за оборот проходит самый длинный путь, поэтому движется быстрее всех.', 'A point on the rim: it covers the longest path in a turn, so it moves fastest.'), { k: 'dot', c: '#2f6fd1' });
    C.key(axisL, W3("aylanish o'qi", 'ось вращения', 'axis of rotation'), W3("G'ildirak shu to'g'ri chiziq atrofida aylanadi; ω va ε vektorlari shu o'q bo'ylab yo'nalgan (o'ng vint qoidasi).", 'Колесо вращается вокруг этой прямой; векторы ω и ε направлены вдоль неё (правило буравчика).', 'The wheel turns about this line; the vectors ω and ε lie along it (right-hand screw rule).'), { k: 'dash', c: '#3b3b3b' });
    C.key(zero, W3("hisob boshi (φ = 0)", 'начало отсчёта (φ = 0)', 'zero line (φ = 0)'), W3("Burilish burchagi shu chiziqdan o'lchanadi.", 'Угол поворота отсчитывается от этой линии.', 'The angle of turn is measured from this line.'), { k: 'line', c: '#3b3b3b' });
    C.key(sec, W3("burilish burchagi φ", 'угол поворота φ', 'angle of turn φ'), W3("Sariq sektor — radius burilgan burchak; to'q sariq yoy — gardish nuqtasi bosgan yo'l s = φR.", 'Жёлтый сектор — угол, на который повернулся радиус; оранжевая дуга — путь точки обода s = φR.', 'The yellow sector is the angle the radius has turned; the orange arc is the path of a rim point, s = φR.'), { k: 'band', c: '#f2b134' });
    C.key([vAa, vBa], W3("v — chiziqli tezlik", 'v — линейная скорость', 'v — linear speed'), W3("Aylanaga urinma; uzunligi o'qdan masofaga proporsional: v = ωr.", 'По касательной к окружности; длина пропорциональна расстоянию до оси: v = ωr.', 'Along the tangent; its length grows with the distance from the axis: v = ωr.'));
    C.key([nAa, nBa], W3("aₙ — markazga intilma tezlanish", 'aₙ — центростремительное ускорение', 'aₙ — centripetal acceleration'), W3("Markazga yo'nalgan: aₙ = ω²r.", 'Направлено к центру: aₙ = ω²r.', 'Points to the centre: aₙ = ω²r.'));
    C.key([tAa, tBa], W3("aτ — tangensial tezlanish", 'aτ — тангенциальное ускорение', 'aτ — tangential acceleration'), W3("Tezlik kattaligini o'zgartiradi: aτ = εr.", 'Меняет величину скорости: aτ = εr.', 'It changes the size of the speed: aτ = εr.'));
    const api = { n: 6,
      go(i) { step = i; phi = 0; wait = 0; w = i === 2 || i === 3 ? .8 : i === 5 ? 1.1 : 0; eps = i === 4 ? .22 : 0; if (i === 4) w = .15; W.rotation.z = 0; arc(); },
      tick(T, dt) {
        if (step === 0) { W.rotation.z = 0; } else if (step === 1) { if (wait > 0) { wait -= dt; if (wait <= 0) phi = 0; } else { phi = Math.min(1, phi + dt * .35); if (phi >= 1) wait = 2; } W.rotation.z = phi; arc(); }
        else { if (step === 4) { w += eps * dt; if (w > 2.2) w = .15; } phi += w * dt; W.rotation.z = phi; }
        sec.geometry.dispose(); sec.geometry = new THREE.CircleGeometry(Rw * .96, 64, 0, Math.max(.001, step === 1 ? phi : 0)); sec.visible = step === 1;
        turn.visible = step >= 2; wA.visible = step >= 2; if (wA.visible) wA.set(ctr.clone().add(V3(0, 0, .3)), V3(0, 0, .6 + w * 1.1));
        eA.visible = step === 4; if (eA.visible) eA.set(ctr.clone().add(V3(-.25, 0, .3)), V3(0, 0, .5 + eps * 4));
        const a = W.rotation.z, PA = ctr.clone().add(rad(a, Rw / 2)).add(V3(0, 0, .25)), PB = ctr.clone().add(rad(a, Rw)).add(V3(0, 0, .3));
        const vs = .9; vAa.visible = vBa.visible = step === 3 || step === 4; if (vAa.visible) { vAa.set(PA, tan(a, w * Rw / 2 * vs)); vBa.set(PB, tan(a, w * Rw * vs)); }
        nAa.visible = nBa.visible = step === 5; if (nAa.visible) { nAa.set(PA, rad(a, -w * w * Rw / 2 * .55)); nBa.set(PB, rad(a, -w * w * Rw * .55)); }
        tAa.visible = tBa.visible = step === 4; if (tAa.visible) { tAa.set(PA.clone().add(V3(0, 0, .1)), tan(a, eps * Rw / 2 * 3)); tBa.set(PB.clone().add(V3(0, 0, .1)), tan(a, eps * Rw * 3)); }
        const f = x => C.num(x, 2), U = C.un;
        lval.e.textContent = step === 1 ? `φ = ${f(phi)} ${U('rad')} · s = φR` : step === 2 ? `ω = ${f(w)} ${U('rad/s')} · T = 2π/ω = ${f(2 * Math.PI / w)} ${U('s')}` : step === 3 ? `v_B = ωR = 2 · v_A` : step === 4 ? `ε = ${f(eps)} ${U('rad/s²')} · ω = ${f(w)} ${U('rad/s')}` : step === 5 ? `aₙ = ω²r` : '';
        lval.on = step >= 1;
      } };
    return api;
  };

  // M4: an air track with gliders (no friction): inertia; F = ma with a thread over a pulley and a hanging weight
  // (one glider, then a twice heavier one); a compressed spring pushes two gliders apart (F₁₂ = −F₂₁, p₁ + p₂ = 0);
  // an elastic and a sticky collision with the momenta drawn as arrows over the track and the centre of mass.
  APP.carts = function (C) {
    const { G, THREE, V3, box3, cyl, ball, tube, arrow, lab, tx, W3, spring, line } = C;
    const TZ = 1.0, XL = -4.4, XR = 4.2, TY = .62;
    G.add(C.at(box3(9.4, .45, .9, { c: '#e9ecf0' }), -.1, .4, TZ));
    for (let i = 0; i < 30; i++) G.add(C.at(cyl(.035, .035, .02, { c: '#9aa3ad', ink: false, seg: 8 }), XL + .3 + i * .29, .64, TZ));
    for (const x of [XL + .2, XR - .2]) { const st = box3(.5, .4, 1.1, { c: '#efe8d8' }); st.position.set(x, .2, TZ); G.add(st); }
    // the blower and its hose
    G.add(C.at(box3(1.2, .9, 1.0, { c: '#f1e9d6' }), XL - .7, .45, TZ - 1.8));
    G.add(tube([V3(XL - .7, .7, TZ - 1.3), V3(XL - .5, .5, TZ - .6), V3(XL + .1, .45, TZ)], .09, { c: '#d9dce2' }));
    // bumpers (springs) at both ends
    const bL = spring(.12, 5, .025); bL.rotation.z = -Math.PI / 2; bL.position.set(XL + .2, TY + .2, TZ); bL.scale.y = .5; G.add(bL);
    const bR = spring(.12, 5, .025); bR.rotation.z = Math.PI / 2; bR.position.set(XR - .2, TY + .2, TZ); bR.scale.y = .5; G.add(bR);
    // the pulley at the right end with the thread and the hanging weight
    const pul = cyl(.28, .28, .12, { c: '#e6e2d6' }); pul.rotation.x = Math.PI / 2; pul.position.set(XR + .35, TY + .25, TZ); G.add(pul);
    const thr = line([V3(0, 0, 0), V3(0, 0, 0)], 0x2b2b2b, 1.6); G.add(thr);
    const hang = cyl(.22, .22, .5, { c: '#c9ccd3', m: .4 }); G.add(hang);
    function glider(c, n) { const g = new THREE.Group(); g.add(C.at(box3(1.2, .18, 1.05, { c }), 0, .09, 0));
      for (const s of [-1, 1]) { const w = box3(1.2, .45, .06, { c }); w.position.set(0, -.12, s * .48); g.add(w); }
      for (let k = 0; k < n; k++) g.add(C.at(cyl(.2, .2, .14, { c: '#c9ccd3', m: .4 }), 0, .25 + k * .15, 0)); g.position.y = TY + .02; return g; }
    const g1 = glider('#fbfaf5', 1), g2 = glider('#f6efe0', 2); g1.position.z = g2.position.z = TZ; G.add(g1, g2);
    const sp = spring(.14, 6, .03, { c: '#e0a526' }); sp.rotation.z = -Math.PI / 2; G.add(sp);
    const p1 = arrow('#1f5fb5', .07), p2 = arrow('#c0392b', .07), pT = arrow('#7a3fc4', .08), f1 = arrow('#d4741c', .06), f2 = arrow('#d4741c', .06), aA = arrow('#7a3fc4', .06); G.add(p1, p2, pT, f1, f2, aA);
    const cm = ball(.12, { c: '#f1c40f', e: '#f1c40f', ei: .5 }); G.add(cm);
    const l1 = lab('p₁ = m₁v₁', () => p1.visible ? p1.tip : null, 'vec b'), l2 = lab('p₂ = m₂v₂', () => p2.visible ? p2.tip : null, 'vec r'), lT = lab('p₁ + p₂', () => pT.visible ? pT.tip : null, 'vec p');
    const lF1 = lab('F₂₁', () => f1.visible ? f1.tip : null, 'vec o'), lF2 = lab('F₁₂', () => f2.visible ? f2.tip : null, 'vec o'), lA = lab('a', () => aA.visible ? aA.tip : null, 'vec p'), lCM = lab(tx(W3('massa markazi', 'центр масс', 'centre of mass')), () => cm.visible ? cm.position.clone().add(V3(0, .45, 0)) : null, 'sym');
    const lm1 = lab('m', () => g1.visible ? g1.position.clone().add(V3(0, 1.0, -.2)) : null, 'tag'), lm2 = lab('2m', () => g2.visible ? g2.position.clone().add(V3(0, 1.15, -.2)) : null, 'tag');
    const lval = lab('', V3(0, 2.6, TZ - 1.0), 'val');
    const M1 = 1, M2 = 2; let step = 0, t = 0, x1 = 0, x2 = 0, v1 = 0, v2 = 0, m1 = 1, m2 = 1, stuck = false, wait = 0, hold = 0, run = 0;
    const PS = .9;
    function setArrow(A, x, v, y) { A.visible = Math.abs(v) > .01; if (A.visible) { const P = V3(x, y, TZ - .9); A.set(P, V3(v * PS, 0, 0)); A.tip = P.clone().add(V3(v * PS + Math.sign(v) * .3, .25, 0)); } }
    function reset() { t = 0; wait = 0; stuck = false; hold = 0;
      if (step === 0) { x1 = -2.5; v1 = 1.2; m1 = M1; }
      if (step === 1) { x1 = -3.4; v1 = 0; m1 = run % 2 ? M2 : M1; }
      if (step === 2 || step === 3) { x1 = -.75; x2 = .9; v1 = v2 = 0; m1 = M1; m2 = M2; hold = 1.2; }
      if (step === 4) { x1 = -3.2; v1 = 1.4; x2 = .8; v2 = 0; m1 = m2 = M1; }
      if (step === 5) { x1 = -3.2; v1 = 1.4; x2 = .8; v2 = 0; m1 = m2 = M1; } }
    C.key(cm, W3("massa markazi", 'центр масс', 'centre of mass'), W3("Sariq nuqta. Tashqi kuch bo'lmasa, aravalar to'qnashsa ham u tekis harakatlanadi.", 'Жёлтая точка. Без внешних сил она движется равномерно, даже когда тележки сталкиваются.', 'The yellow dot. With no outside force it moves steadily, even when the carts collide.'), { k: 'dot', c: '#f1c40f' });
    C.key(thr, W3("ip", 'нить', 'thread'), W3("Blok orqali osilgan yukni aravaga ulaydi: yukning og'irligi aravani tortadi.", 'Связывает тележку через блок с висящим грузом: вес груза тянет тележку.', 'It joins the cart over the pulley to the hanging weight: the weight pulls the cart.'));
    const api = { n: 6,
      go(i) { step = i; run = 0; reset(); },
      tick(T, dt) {
        if (wait > 0) { wait -= dt; if (wait <= 0) { run++; reset(); } }
        else {
          t += dt;
          if (step === 0) { x1 += v1 * dt; if (x1 > XR - 1.0 || x1 < XL + 1.0) { v1 = -v1; x1 = clampX(x1); } }
          if (step === 1) { const a = .55 / m1; v1 += a * dt; x1 += v1 * dt; if (x1 > XR - 1.1) { x1 = XR - 1.1; v1 = 0; wait = 1.4; } }
          if (step === 2 || step === 3) { if (hold > 0) { hold -= dt; } else { if (v1 === 0 && v2 === 0) { v1 = -1.2; v2 = .6; } x1 += v1 * dt; x2 += v2 * dt; if (x1 < XL + 1.0 || x2 > XR - 1.0) wait = 1.3; } }
          if (step === 4 || step === 5) { x1 += v1 * dt; x2 += v2 * dt;
            if (!stuck && x2 - x1 < 1.25 && v1 > v2) { if (step === 4) { const u1 = ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2), u2 = ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2); v1 = u1; v2 = u2; } else { const u = (m1 * v1 + m2 * v2) / (m1 + m2); v1 = v2 = u; stuck = true; } }
            if (x2 > XR - 1.0) wait = 1.3; }
        }
        g1.position.x = x1; g2.position.x = x2; g2.visible = step >= 2; g1.children.slice(3).forEach((w, k) => { w.visible = k < (step === 1 && m1 === M2 ? 2 : 1); });
        // the thread and the hanging weight (step 2)
        thr.visible = hang.visible = step === 1; if (step === 1) { const hy = Math.max(-1.6, TY - .4 - (x1 + 3.4) * .2); thr.setPts([V3(x1 + .6, TY + .25, TZ), V3(XR + .35, TY + .53, TZ), V3(XR + .63, TY + .25, TZ), V3(XR + .63, hy + .25, TZ)]); hang.position.set(XR + .63, hy, TZ); }
        sp.visible = (step === 2 || step === 3) && hold > 0; if (sp.visible) { sp.position.set(x1 + .6, TY + .2, TZ); sp.scale.y = Math.max(.1, x2 - x1 - 1.2); }
        // arrows
        const show = step === 3 || step === 4 || step === 5;
        setArrow(p1, x1, show || step === 0 ? m1 * v1 : 0, 1.5); p1.visible = p1.visible && (show || step === 0); setArrow(p2, x2, show ? m2 * v2 : 0, 1.5);
        const P = (step >= 3 ? m1 * v1 + m2 * v2 : 0); pT.visible = show && step !== 3; if (pT.visible) { const c = (m1 * x1 + m2 * x2) / (m1 + m2); pT.set(V3(c, 2.1, TZ - .9), V3(P * PS, 0, 0)); pT.tip = V3(c + P * PS + .4, 2.35, TZ - .9); }
        f1.visible = f2.visible = step === 2 && hold <= 0 && t < 1.6 + .5; if (f1.visible) { f1.set(V3(x1 - .6, TY + .3, TZ), V3(-1.2, 0, 0)); f1.tip = V3(x1 - 2.0, TY + .55, TZ); f2.set(V3(x2 + .6, TY + .3, TZ), V3(1.2, 0, 0)); f2.tip = V3(x2 + 2.0, TY + .55, TZ); }
        aA.visible = step === 1 && !wait; if (aA.visible) { const a = .55 / m1; aA.set(V3(x1, 1.7, TZ), V3(a * 2.2, 0, 0)); aA.tip = V3(x1 + a * 2.2 + .3, 1.95, TZ); }
        cm.visible = step >= 4; if (cm.visible) cm.position.set((m1 * x1 + m2 * x2) / (m1 + m2), TY + .95, TZ + .6);
        lm2.e.textContent = step >= 4 ? 'm' : '2m'; lm1.e.textContent = step === 1 && m1 === M2 ? '2m' : 'm';
        lval.e.textContent = step === 1 ? `a = F/m = ${C.num(.55 / m1, 2)}` : step === 3 ? `p₁ + p₂ = ${C.num(m1 * v1 + m2 * v2, 1)}` : step >= 4 ? `p₁ + p₂ = ${C.num(m1 * v1 + m2 * v2, 2)} = const` : step === 0 ? 'v = const' : '';
        lval.on = step !== 2;
      } };
    function clampX(x) { return Math.max(XL + 1.0, Math.min(XR - 1.0, x)); }
    return api;
  };

  // M5: Oberbeck's pendulum: a cross with four weights on a vertical axle; a thread wound on its pulley runs over a fixed
  // pulley to a falling load. The torque M = T·r spins the cross up (ε = M/I); weights moved out make I larger and ε smaller;
  // a free spin with the weights pulled in shows L = Iω conserved (ω grows).
  APP.oberbeck = function (C) {
    const { G, THREE, V3, box3, cyl, ball, tube, arrow, lab, tx, W3, line } = C;
    const AX = V3(-1.4, 0, -.4), HY = 3.0, RP = .36, RR = 2.0;
    G.add(C.at(box3(4.2, .3, 3.4, { c: '#efe8d8' }), AX.x, .15, AX.z));
    G.add(C.at(cyl(.12, .12, HY + .8, { c: '#dcdfe4', m: .3 }), AX.x, (HY + .8) / 2, AX.z));
    const X = new THREE.Group(); X.position.set(AX.x, HY, AX.z); G.add(X);
    X.add(C.at(cyl(.34, .34, .42, { c: '#e6e2d6' }), 0, 0, 0));
    const pulley = cyl(RP, RP, .3, { c: '#efe9da' }); pulley.position.y = -.55; X.add(pulley);
    [0, Math.PI / 2].forEach(a => { const rod = cyl(.05, .05, RR * 2, { c: '#dcdfe4', m: .3, seg: 10 }); rod.rotation.z = Math.PI / 2; const rg = new THREE.Group(); rg.rotation.y = a; rg.add(rod); X.add(rg); });
    // only two rods drawn as full diameters (each rod spans both sides): the four weights sit at ±r on them
    const W4 = []; [0, Math.PI / 2].forEach(a => [-1, 1].forEach(s => { const w = cyl(.3, .3, .42, { c: '#c9ccd3', m: .45 }); w.rotation.z = Math.PI / 2; const wg = new THREE.Group(); wg.rotation.y = a; wg.add(w); w.userData.s = s; X.add(wg); W4.push(w); }));
    // the second pulley on a post and the load
    const PX = AX.x + 3.9, PYy = HY - .55;
    G.add(C.at(box3(.8, .2, .8, { c: '#efe8d8' }), PX + .2, .1, AX.z));
    G.add(C.at(box3(.14, PYy, .14, { c: '#efe8d8' }), PX + .2, PYy / 2, AX.z));
    const p2 = cyl(.3, .3, .12, { c: '#e6e2d6' }); p2.rotation.x = Math.PI / 2; p2.position.set(PX, PYy, AX.z); G.add(p2);
    const thr = line([V3(), V3()], 0x2b2b2b, 1.6); G.add(thr);
    const load = cyl(.3, .3, .6, { c: '#c9ccd3', m: .45 }); G.add(load);
    const tA = arrow('#c0392b', .075), lA = arrow('#7a3fc4', .08); G.add(tA, lA);
    const lM = lab('M = T·r', () => tA.visible ? V3(AX.x + .35, HY + 2.3, AX.z) : null, 'vec r'), lL = lab('L = Iω', () => lA.visible ? V3(AX.x - .45, HY + 2.6, AX.z) : null, 'vec p');
    const lr = lab('r', () => C.lw(W4[0].parent, V3(r * .5, .55, 0)), 'sym');
    const lval = lab('', V3(AX.x, HY + 3.4, AX.z), 'val');
    const t1 = lab('1 ' + tx(W3('krestovina', 'крестовина', 'cross')), () => C.lw(X, V3(-RR - .1, .4, 0)), 'tag'), t2 = lab('2 ' + tx(W3('yuklar m₀', 'грузы m₀', 'weights m₀')), () => C.lw(W4[1].parent, V3(r, .6, 0)), 'tag'),
      t3 = lab('3 ' + tx(W3('shkiv', 'шкив', 'pulley')), () => C.lw(X, V3(.6, -.55, .5)), 'tag'), t4 = lab('4 ' + tx(W3('tushuvchi yuk m', 'падающий груз m', 'falling load m')), () => load.position.clone().add(V3(.7, .3, 0)), 'tag');
    let step = 0, r = 1.0, rT = 1.0, w = 0, ang = 0, y = 0, wait = 0, I = 0;
    const I0 = .35, m0 = .25, MT = .6;
    const Iof = rr => I0 + 4 * m0 * rr * rr;
    C.key(thr, W3("ip", 'нить', 'thread'), W3("Shkivga o'ralgan; tushayotgan yuk uni tortib, krestovinaga M = T·r moment beradi.", 'Намотана на шкив; падающий груз тянет её и создаёт момент M = T·r.', 'Wound on the pulley; the falling load pulls it and gives the cross a torque M = T·r.'));
    const api = { n: 5,
      go(i) { step = i; wait = 0; ang = X.rotation.y; y = 0; w = i === 4 ? 2.2 : 0; rT = i === 2 ? 2.3 : i === 4 ? 2.3 : 1.0; if (i !== 4) r = rT; else r = 2.3; },
      tick(T, dt) {
        r += (rT - r) * Math.min(1, dt * (step === 4 ? 1.2 : 4)); I = Iof(r);
        if (step === 4) { if (wait > 0) { wait -= dt; if (wait <= 0) { r = 2.3; rT = .7; w = 2.2 * Iof(2.3) / Iof(2.3); } } else if (Math.abs(r - rT) < .02 && rT < 1) { wait = 1.6; rT = 2.3; }
          // L = Iω stays the same while r changes
          if (!wait) { const L = 2.2 * Iof(2.3); w = L / Iof(r); } }
        else if (step >= 1) { if (wait > 0) { wait -= dt; if (wait <= 0) { y = 0; w = 0; } } else { const eps = MT * RP / I; w += eps * dt; y += w * RP * dt; if (y > 1.8) wait = 1.2; } }
        ang += w * dt; X.rotation.y = ang;
        W4.forEach(m => m.position.x = m.userData.s * r);
        const ly = PYy - .3 - (step >= 1 && step < 4 ? y : 0) - .2; load.position.set(PX + .3, Math.max(.6, ly), AX.z);
        thr.setPts([V3(AX.x + RP * .0, HY - .55, AX.z + RP), V3(PX, PYy + .3, AX.z), V3(PX + .3, PYy, AX.z), V3(PX + .3, load.position.y + .3, AX.z)]);
        thr.visible = load.visible = step < 4; t4.on = step < 4;
        tA.visible = step >= 1 && step < 4 && !wait; if (tA.visible) tA.set(V3(AX.x + .2, HY + .5, AX.z), V3(0, 1.6, 0));
        lA.visible = step === 4; if (lA.visible) lA.set(V3(AX.x - .2, HY + .5, AX.z), V3(0, 1.9, 0));
        const f = C.num;
        lval.e.textContent = step === 0 ? `I = I₀ + 4m₀r²` : step === 3 ? `mgh = mv²/2 + Iω²/2` : step === 4 ? `I = ${f(I, 2)} · ω = ${f(w, 2)} · L = Iω = ${f(I * w, 2)}` : `I = ${f(I, 2)} · ε = M/I = ${f(MT * RP / I, 2)} · ω = ${f(w, 1)}`;
      } };
    return api;
  };

  // M6: a ball on a U-shaped track (as in the reference video) with three glass gauges on a rack: Eₚ (purple), Eₖ (blue)
  // and the heat Q made by friction (orange). Lifted, released, at the bottom, back up to the same height; with friction
  // the heights shrink and Q grows, the sum stays the same; finally the winch does the work A = mgh to lift it again.
  APP.coaster = function (C) {
    const { G, THREE, V3, box3, cyl, ball, tube, arrow, lab, tx, W3, gauge, dashed, line } = C;
    const TZ = 1.6, HB = .9, K = .24, XM = 3.5;   // the track: y = HB + K x² for |x| <= XM
    const f = x => HB + K * x * x, df = x => 2 * K * x;
    G.add(C.at(box3(9.6, .22, 2.0, { c: '#efe8d8' }), 0, .11, TZ));
    // the track: a ribbon with its rims and posts
    const rib = new THREE.PlaneGeometry(2 * XM, 1.0, 120, 1); rib.rotateX(-Math.PI / 2); { const p = rib.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setY(i, f(x)); p.setZ(i, p.getZ(i) + TZ); } rib.computeVertexNormals(); }
    G.add(C.sk(rib, { c: '#f2f3f5', ds: true }));
    for (const z of [-.5, .5]) { const pts = []; for (let i = 0; i <= 60; i++) { const x = -XM + 2 * XM * i / 60; pts.push(V3(x, f(x) + .06, TZ + z)); } G.add(tube(pts, .045, { c: '#e3e5ea' })); }
    for (const x of [-3.6, -2.2, 0, 2.2, 3.6]) G.add(C.at(box3(.12, f(x) - .2, .12, { c: '#efe8d8' }), x, (f(x) - .2) / 2 + .2, TZ - .55));
    const b = ball(.26, { c: '#dfe3ea', m: .6, r: .25 }); G.add(b);
    // the rack with three gauges
    const RX = -1.5, RZ = -3.0; G.add(C.at(box3(4.6, .2, 1.3, { c: '#efe8d8' }), RX, 1.6, RZ)); G.add(C.at(box3(.15, 1.6, .15, { c: '#efe8d8' }), RX - 2.0, .8, RZ), C.at(box3(.15, 1.6, .15, { c: '#efe8d8' }), RX + 2.0, .8, RZ));
    const gP = gauge('#8e44ad'), gK = gauge('#2f80ed'), gQ = gauge('#e67e22'); [gP, gK, gQ].forEach((g, k) => { g.position.set(RX - 1.4 + k * 1.4, 1.72, RZ); G.add(g); });
    const lP = lab('Eₚ = mgh', () => gP.top(), 'vec p'), lK = lab('Eₖ = mv²/2', () => gK.top(), 'vec b'), lQ = lab('Q', () => gQ.top(), 'vec o');
    const hL = new THREE.Group(); G.add(hL); const lh = lab('h', () => hL.visible ? V3(-XM - .5, (f(-XM) + HB) / 2, TZ + .2) : null, 'sym');
    const vA = arrow('#1f9d55', .06); G.add(vA); const lv = lab('v', () => vA.visible ? vA.tip : null, 'vec g');
    // a winch on the left tower lifts the ball back (the work A = mgh)
    const tw = box3(.5, 5.2, .5, { c: '#efe8d8' }); tw.position.set(-XM - .9, 2.6, TZ); G.add(tw); const drum = cyl(.25, .25, .6, { c: '#e6e2d6' }); drum.rotation.x = Math.PI / 2; drum.position.set(-XM - .9, 5.3, TZ + .45); G.add(drum);
    const rope = line([V3(), V3()], 0x2b2b2b, 1.6); G.add(rope);
    const lval = lab('', V3(1.8, 5.6, TZ), 'val');
    const g0 = 4.0, X0 = -3.2, E0 = g0 * (f(X0) - HB);
    let step = 0, x = X0, v = 0, Q = 0, mu = 0, wait = 0, lift = 0, held = 0;
    function hline(on) { hL.clear(); hL.visible = on; if (on) hL.add(dashed([V3(-XM - .5, f(X0), TZ + .7), V3(XM + .5, f(X0), TZ + .7)], 0x8e44ad, 1.4, .2), dashed([V3(-XM - .5, HB, TZ + .7), V3(-XM - .5, f(X0), TZ + .7)], 0x8e44ad, 1.4, .12)); }
    C.key(gP, W3("potensial energiya Eₚ", 'потенциальная энергия Eₚ', 'potential energy Eₚ'), W3("Binafsha ustun: balandlik bilan oshadi.", 'Фиолетовый столбик: растёт с высотой.', 'Purple column: it grows with height.'), { k: 'band', c: '#8e44ad' });
    C.key(gK, W3("kinetik energiya Eₖ", 'кинетическая энергия Eₖ', 'kinetic energy Eₖ'), W3("Ko'k ustun: tezlik bilan oshadi. Ishqalanish bo'lmasa Eₚ + Eₖ o'zgarmaydi.", 'Синий столбик: растёт со скоростью. Без трения Eₚ + Eₖ не меняется.', 'Blue column: it grows with speed. Without friction Eₚ + Eₖ stays the same.'), { k: 'band', c: '#2f80ed' });
    C.key(gQ, W3("issiqlik Q", 'теплота Q', 'heat Q'), W3("To'q sariq ustun: ishqalanishda mexanik energiyaning issiqlikka aylangan qismi.", 'Оранжевый столбик: часть механической энергии, перешедшая в тепло при трении.', 'Orange column: the part of the mechanical energy turned into heat by friction.'), { k: 'band', c: '#e67e22' });
    C.key(hL, W3("balandlik h", 'высота h', 'height h'), W3("Binafsha uzuq chiziqlar sharning boshlang'ich balandligini ko'rsatadi.", 'Фиолетовые пунктиры показывают начальную высоту шарика.', 'The purple dashed lines show the starting height of the ball.'), { k: 'dash', c: '#8e44ad' });
    const api = { n: 5,
      go(i) { step = i; wait = 0; Q = 0; lift = 0; mu = i === 3 ? .35 : 0; x = X0; v = 0; hline(i === 0 || i === 2 || i === 4); if (i === 4 || i === 0) { x = 0; } },
      tick(T, dt) {
        // steps 1 and 5 (MAT-25): the rope lifts the ball again and again, so Eₚ = mgh keeps growing in front of the class
        if (step === 0 || step === 4) { if (wait > 0) { wait -= dt; if (wait <= 0) { lift = 0; } } else { lift = Math.min(1, lift + dt * (step === 0 ? .4 : .3)); x = lerp(0, X0, ease(lift)); v = 0; if (lift >= 1) wait = 1.5; } }
        else { if (wait > 0) { wait -= dt; if (wait <= 0) { x = X0; v = 0; Q = 0; } }
          else { const n = 16, sl = step === 1 ? .3 + .7 * Math.min(1, Math.abs(x) / 1.2) : 1; for (let k = 0; k < n; k++) { const h = dt * sl / n, s = df(x), c = 1 / Math.sqrt(1 + s * s); let a = -g0 * s * c * c; if (mu && Math.abs(v) > 1e-3) { const fr = mu * Math.sign(v) * c; a -= fr; Q += Math.abs(fr * v) * h; } v += a * h; x += v * h; }
            // owner 2026-12-24 ("animations freeze in the middle"): the ball no longer stops dead at the bottom; it passes the lowest
            // point in slow motion (all Eₚ is now Eₖ) and climbs to the same height on the other side, then the run starts again
            if (step === 1 && v < 0 && x > 0) { x = -X0 * .999; v = 0; wait = 1.6; }
            if (step === 3 && (g0 * (f(x) - HB) + v * v / 2) < .04 * E0) { wait = 1.8; } } }
        const y = f(x); b.position.set(x, y + .26 + .02, TZ); b.rotation.z -= v * dt / .26;
        const Ep = g0 * (y - HB), Ek = step === 0 || step === 4 ? 0 : Math.max(0, step === 3 ? E0 - Ep - Q : E0 - Ep);
        gP.set(Ep / E0 * .92); gK.set(Ek / E0 * .92); gQ.set(Math.min(E0, Q) / E0 * .92); gQ.visible = step === 3; lQ.on = step === 3;
        vA.visible = step >= 1 && step <= 3 && Math.abs(v) > .05; if (vA.visible) { const t = V3(1, df(x), 0).normalize().multiplyScalar(Math.sign(v) * Math.sqrt(2 * Math.max(0, Ek)) * .35); vA.set(b.position.clone().add(V3(0, .1, -.6)), t); vA.tip = b.position.clone().add(t).add(V3(0, .5, -.6)); }
        rope.visible = step === 4 || step === 0; if (rope.visible) rope.setPts([V3(-XM - .9, 5.3, TZ + .7), b.position.clone().add(V3(0, .26, 0))]);
        drum.rotation.y = lift * 8;
        const fx = C.num, U = C.un;
        lval.e.textContent = step === 0 ? `Eₚ = mgh` : step === 4 ? `A = mgh = ΔEₚ · N = A/t` : step === 3 ? `Eₚ + Eₖ + Q = const` : step === 1 ? `mgh = mv²/2 · v = √(2gh)` : `Eₚ + Eₖ = const`;
      } };
    return api;
  };

  // M7: an orrery: the Sun at a focus of an elliptical brass rail; a planet runs along it by Kepler's equation. The force
  // of gravity, the two foci (r₁ + r₂ = 2a), equal areas in equal times, faster near the Sun, an inner planet (T² ∝ a³),
  // and the gravitational field around the Sun.
  APP.orbit = function (C) {
    const { G, THREE, V3, box3, cyl, ball, tube, arrow, lab, tx, W3, dashed } = C;
    const Y = 2.2, CX = .4, CZ = -1.4, A1 = 3.7, E1 = .55, B1 = A1 * Math.sqrt(1 - E1 * E1), FX = CX + A1 * E1;
    G.add(C.at(cyl(4.8, 4.9, .25, { c: '#efe8d8', seg: 64 }), CX, .12, CZ));
    G.add(C.at(cyl(.14, .14, Y - .2, { c: '#dcdfe4', m: .3 }), FX, (Y - .2) / 2 + .2, CZ));
    const sun = ball(.6, { c: '#f6c344', e: '#f39c12', ei: .55 }); sun.position.set(FX, Y, CZ); G.add(sun);
    const ell = (a, e, cx) => { const b = a * Math.sqrt(1 - e * e), ps = []; for (let i = 0; i <= 160; i++) { const t = i / 160 * Math.PI * 2; ps.push(V3(cx + a * Math.cos(t), Y, CZ + b * Math.sin(t))); } return ps; };
    G.add(tube(ell(A1, E1, CX), .045, { closed: true, c: '#e3d7b0', seg: 320 }));
    // a planet on Kepler's equation: E − e sin E = M; the planet at (a cos E, b sin E) from the centre, the Sun at the focus (ae, 0)
    const kep = (Mm, e) => { let E = Mm; for (let k = 0; k < 8; k++) E -= (E - e * Math.sin(E) - Mm) / (1 - e * Math.cos(E)); return E; };
    const pl = ball(.26, { c: '#5b9bd5', e: '#2f6fb5', ei: .2 }); G.add(pl);
    const pl2 = ball(.2, { c: '#d98c5f', e: '#b5562b', ei: .2 }); G.add(pl2); const A2 = 1.8, E2 = .2, CX2 = FX - A2 * E2; const ring2 = tube(ell(A2, E2, CX2), .035, { closed: true, c: '#e3d7b0', seg: 240 }); G.add(ring2);
    const fA = arrow('#c0392b', .06), vA = arrow('#1f9d55', .06); G.add(fA, vA);
    const lF = lab('F = Gm₁m₂/r²', () => fA.visible ? fA.tip : null, 'vec r'), lv = lab('v', () => vA.visible ? vA.tip : null, 'vec g');
    const lS = lab(tx(W3('Quyosh', 'Солнце', 'Sun')), V3(FX, Y + 1.0, CZ), 'tag'), lPl = lab(tx(W3('sayyora', 'планета', 'planet')), () => pl.position.clone().add(V3(0, .6, 0)), 'tag');
    const foc = new THREE.Group(); G.add(foc); const F2 = V3(CX - A1 * E1, Y, CZ);
    const lF1 = lab('F₁', () => foc.visible ? V3(FX + .2, Y - .4, CZ + .45) : null, 'sym'), lF2 = lab('F₂', () => foc.visible ? F2.clone().add(V3(0, .3, .35)) : null, 'sym');
    const secs = new THREE.Group(); G.add(secs);
    const field = new THREE.Group(); G.add(field);
    const lval = lab('', V3(CX, Y + 3.2, CZ), 'val');
    const T1 = 9.0, T2 = T1 * Math.pow(A2 / A1, 1.5);
    let step = 0, t = 0, rec = [];
    const pos = (tt, a, e, cx, Tp) => { const E = kep(2 * Math.PI * ((tt / Tp) % 1), e), b = a * Math.sqrt(1 - e * e); return V3(cx + a * Math.cos(E), Y, CZ + b * Math.sin(E)); };
    function sector(t0, t1, c) { const ps = [V3(FX, Y, CZ)]; for (let i = 0; i <= 24; i++) ps.push(pos(t0 + (t1 - t0) * i / 24, A1, E1, CX, T1)); const sh = new THREE.BufferGeometry(); const v = []; for (let i = 1; i < ps.length - 1; i++) v.push(...ps[0].toArray(), ...ps[i].toArray(), ...ps[i + 1].toArray()); sh.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
      const m = new THREE.Mesh(sh, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .45, side: THREE.DoubleSide, depthWrite: false })); m.position.y = .01; return m; }
    function makeField() { field.clear(); for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) { const p = V3(FX + i * 1.05, Y, CZ + j * 1.05), d = V3(FX, Y, CZ).sub(p), r = d.length(); if (r < 1.1 || p.x < -5 || p.x > 5.2) continue; const L = Math.min(.9, 1.8 / (r * r)); const a = arrow('#1f5fb5', .03); a.set(p, d.normalize().multiplyScalar(L)); field.add(a); } }
    C.key(field, W3("tortishish maydoni", 'поле тяготения', 'gravitational field'), W3("Ko'k strelkalar har nuqtada Quyosh tortishish kuchini ko'rsatadi; uzoqlashgan sari 1/r² kabi kamayadi.", 'Синие стрелки показывают силу притяжения Солнца в каждой точке; она убывает как 1/r².', 'The blue arrows show the pull of the Sun at each point; it falls off as 1/r².'), { k: 'arrow', c: '#1f5fb5' });
    C.key(foc, W3("fokuslar F₁, F₂", 'фокусы F₁, F₂', 'foci F₁, F₂'), W3("Quyosh ellipsning bir fokusida. Binafsha chiziqlar: fokuslargacha masofalar yig'indisi har doim bir xil.", 'Солнце в одном из фокусов эллипса. Фиолетовые линии: сумма расстояний до фокусов всегда одинакова.', 'The Sun sits at one focus of the ellipse. The purple lines: the sum of the distances to the foci is always the same.'), { k: 'dot', c: '#2b2b2b' });
    C.key(ring2, W3("ikkinchi sayyora orbitasi", 'орбита второй планеты', 'orbit of a second planet'), W3("Kichik orbita — qisqa davr: T² ∝ a³ (Keplerning uchinchi qonuni).", 'Меньшая орбита — меньший период: T² ∝ a³ (третий закон Кеплера).', 'A smaller orbit means a shorter period: T² ∝ a³ (Kepler’s third law).'), { k: 'ring', c: '#e3d7b0' });
    const api = { n: 6,
      go(i) { step = i; t = i === 0 ? T1 / 2 : 0; secs.clear(); foc.clear(); field.clear();
        if (i === 2) { secs.add(sector(-.6, .6, 0xe67e22), sector(T1 / 2 - .6, T1 / 2 + .6, 0x8e44ad)); }
        if (i === 1) { foc.add(ball(.08, { c: '#2b2b2b' })); foc.children[0].position.copy(F2); }
        if (i === 5) makeField(); },
      tick(T, dt) {
        if (step !== 0) t += dt;
        const P = pos(t, A1, E1, CX, T1); pl.position.copy(P);
        pl2.visible = ring2.visible = step === 4; if (step === 4) pl2.position.copy(pos(t, A2, E2, CX2, T2));
        const d = V3(FX, Y, CZ).sub(P), r = d.length();
        fA.visible = step === 0 || step === 3; if (fA.visible) { const L = Math.min(2.2, 6 / (r * r)); fA.set(P, d.clone().normalize().multiplyScalar(L)); fA.tip = P.clone().add(d.clone().normalize().multiplyScalar(L)).add(V3(0, .45, 0)); }
        vA.visible = step === 3 || step === 2; if (vA.visible) { const P2 = pos(t + .02, A1, E1, CX, T1), vv = P2.sub(P).divideScalar(.02).multiplyScalar(.45); vA.set(P.clone().add(V3(0, .05, 0)), vv); vA.tip = P.clone().add(vv).add(V3(0, .4, 0)); }
        if (step === 1) { foc.children.slice(1).forEach(c => foc.remove(c)); foc.add(C.line([V3(FX, Y + .02, CZ), P.clone().setY(Y + .02), F2.clone().setY(Y + .02)], 0x7a3fc4, 2)); }
        const f = C.num;
        lval.e.textContent = step === 0 ? 'F = G·m₁m₂ / r²' : step === 1 ? `r₁ + r₂ = 2a = ${f(2 * A1, 1)}` : step === 2 ? 'S₁ = S₂ (Δt₁ = Δt₂)' : step === 3 ? 'vₚ/vₐ = rₐ/rₚ' : step === 4 ? `T₁²/a₁³ = T₂²/a₂³ · T₂/T₁ = ${f(T2 / T1, 2)}` : 'g = GM/r²';
      } };
    return api;
  };

  // M8: two identical light clocks: one on the platform, one on a flatcar moving at v = 0,6c. The light pulse runs between
  // two mirrors at the same speed c in both; on the moving car its path is a zig-zag, so the car's clock ticks slower
  // (γ = 1,25); the car is shorter (l = l₀/γ); speeds add by Einstein's rule and never pass c.
  APP.lightclock = function (C) {
    const { G, THREE, V3, box3, cyl, ball, tube, arrow, lab, tx, W3, line, dashed } = C;
    const RZ = 1.8, Lm = 2.6, cS = 2.4, VV = .6 * cS, GAM = 1.25;
    for (const z of [-.45, .45]) G.add(C.at(box3(10.4, .1, .12, { c: '#d3d7dd' }), 0, .25, RZ + z));
    for (let i = 0; i < 14; i++) G.add(C.at(box3(.18, .06, 1.3, { c: '#e9dcc4' }), -5 + i * .76, .18, RZ));
    function clock() { const g = new THREE.Group(); g.add(C.at(box3(.12, Lm + .4, .12, { c: '#efe8d8' }), -.55, (Lm + .4) / 2, 0), C.at(box3(.12, Lm + .4, .12, { c: '#efe8d8' }), .55, (Lm + .4) / 2, 0));
      g.add(C.at(box3(1.3, .1, .7, { c: '#cfe3f2', m: .4, r: .15 }), 0, .25, 0), C.at(box3(1.3, .1, .7, { c: '#cfe3f2', m: .4, r: .15 }), 0, Lm + .25, 0)); return g; }
    const car = new THREE.Group(); car.add(C.at(box3(3.0, .3, 1.2, { c: '#f6efe0' }), 0, .55, 0)); for (const x of [-1.0, 1.0]) for (const z of [-.45, .45]) { const w = cyl(.22, .22, .1, { c: '#e3e5ea' }); w.rotation.x = Math.PI / 2; w.position.set(x, .32, z); car.add(w); }
    const ck2 = clock(); ck2.position.y = .7; car.add(ck2); car.position.z = RZ; G.add(car);
    const ck1 = clock(); ck1.position.set(-3.0, .2, -2.4); G.add(ck1); G.add(C.at(box3(2.0, .2, 1.4, { c: '#efe8d8' }), -3.0, .1, -2.4));
    const ph1 = ball(.12, { c: '#f1c40f', e: '#f1c40f', ei: 1 }), ph2 = ball(.12, { c: '#f1c40f', e: '#f1c40f', ei: 1 }); G.add(ph1, ph2);
    const tr = line([V3(), V3()], 0xe0a526, 3); G.add(tr);
    const ghost = new THREE.Group(); G.add(ghost);
    const vA = arrow('#1f9d55', .07), uA = arrow('#2f6fd1', .06); G.add(vA, uA); const lvv = lab('v = 0,6c', () => vA.visible ? vA.tip : null, 'vec g'), lu = lab('', () => uA.visible ? uA.tip : null, 'vec b');
    const n1 = lab('', V3(-3.0, Lm + 1.2, -2.4), 'val'), n2 = lab('', () => car.position.clone().add(V3(0, Lm + 1.9, 0)), 'val');
    const t1 = lab('1 ' + tx(W3('tinch soat', 'неподвижные часы', 'clock at rest')), V3(-1.6, 1.6, -2.2), 'tag'), t2 = lab('2 ' + tx(W3('platformadagi soat', 'часы на платформе', 'clock on the car')), () => car.position.clone().add(V3(1.6, 1.6, .6)), 'tag');
    const lval = lab('', V3(1.8, 4.6, -1.0), 'val');
    let step = 0, t = 0, k1 = 0, k2 = 0, trail = [], x0 = -3.4;
    C.key([ph1, ph2], W3("yorug'lik impulsi", 'световой импульс', 'light pulse'), W3("Ikki ko'zgu orasida boradi-keladi; bir borib kelish — soatning bir 'tiq'i.", 'Бегает между двумя зеркалами; один проход туда-обратно — один «тик» часов.', 'It runs to and fro between two mirrors; one round trip is one tick of the clock.'), { k: 'dot', c: '#f1c40f' });
    C.key(tr, W3("impuls yo'li", 'путь импульса', 'path of the pulse'), W3("Harakatlanayotgan soatda yorug'lik qiya yo'l bosadi — uzunroq, shuning uchun tiq sekinroq: t = t₀/√(1 − v²/c²).", 'В движущихся часах свет идёт по косой — длиннее, поэтому тик медленнее: t = t₀/√(1 − v²/c²).', 'In the moving clock the light runs on a slant, a longer path, so its tick is slower: t = t₀/√(1 − v²/c²).'));
    C.key(ghost, W3("tinch holatdagi uzunlik", 'длина в покое', 'length at rest'), W3("Binafsha uzuq chiziq — platformaning tinch holatdagi o'lchami; harakatda u qisqaradi: l = l₀·√(1 − v²/c²).", 'Фиолетовый пунктир — размер платформы в покое; в движении она короче: l = l₀·√(1 − v²/c²).', 'The purple dashed outline is the size of the car at rest; moving, it is shorter: l = l₀·√(1 − v²/c²).'), { k: 'dash', c: '#7a3fc4' });
    const api = { n: 6,
      go(i) { step = i; t = 0; k1 = k2 = 0; trail = []; ghost.clear(); car.scale.x = 1; if (i === 4) { ghost.add(dashed([V3(-1.5, .75, -.62), V3(1.5, .75, -.62), V3(1.5, .75, .62), V3(-1.5, .75, .62), V3(-1.5, .75, -.62)].map(p => p.add(V3(0, 0, RZ))), 0x7a3fc4, 1.6, .15)); } },
      tick(T, dt) {
        t += dt; const moving = step !== 2, v = moving ? VV : 0;
        const span = 7.0, tc = span / VV; const tt = moving ? t % tc : t; car.position.x = moving ? x0 + v * tt : 0.8;
        if (moving && tt < dt) trail = [];
        // the pulse: up and down between the mirrors; on the car it takes γ times longer per tick (seen from the platform)
        const per = 2 * Lm / cS, ph = (t % per) / per, yy = ph < .5 ? ph * 2 : 2 - ph * 2; ph1.position.set(-3.0, .45 + yy * (Lm - .25) * .97, -1.6); ph1.visible = step !== 4 && step !== 0;
        const per2 = moving ? per * GAM : per, q = (t % per2) / per2, y2 = q < .5 ? q * 2 : 2 - q * 2; ph2.position.copy(car.position).add(V3(0, 1.45 + y2 * (Lm - .25) * .97, 0)); ph2.visible = step !== 0 && step !== 4;
        k1 = Math.floor(t / per); k2 = Math.floor(t / per2);
        trail.push(ph2.position.clone()); if (trail.length > 400) trail.shift(); tr.visible = step === 3 || step === 1; if (tr.visible && trail.length > 1) tr.setPts(trail);
        car.scale.x = step === 4 ? 1 / GAM : 1; if (step === 4) ghost.position.x = car.position.x;
        vA.visible = moving; if (vA.visible) { vA.set(car.position.clone().add(V3(-1.4, 1.1, -.9)), V3(v * .9, 0, 0)); vA.tip = car.position.clone().add(V3(-1.4 + v * .9 + .3, 1.4, -.9)); }
        uA.visible = step === 0 || step === 5; if (uA.visible) { const u = step === 0 ? 1.6 : 1.0; uA.set(car.position.clone().add(V3(.2, 1.35, .9)), V3(u * 1.2, 0, 0)); uA.tip = car.position.clone().add(V3(.2 + u * 1.2 + .3, 1.7, .9)); lu.e.textContent = step === 0 ? "u = u' + v" : 'u = (u\' + v)/(1 + u\'v/c²) = c'; }
        n1.e.textContent = `Δt₀ · ${k1}`; n2.e.textContent = `Δt · ${k2}`; n1.on = n2.on = step >= 1 && step <= 3;
        lval.e.textContent = step === 0 ? "u = u' + v" : step === 1 ? 'c = const' : step === 2 ? 'Δt₀ = 2L/c' : step === 3 ? 'Δt = γΔt₀ = 1,25 Δt₀' : step === 4 ? 'l = l₀/γ = 0,8 l₀' : "c + 0,6c → c";
        if (C.tx(C.W3('uz', 'ru', 'en')) === 'en') lval.e.textContent = lval.e.textContent.replace(/(\d),(\d)/g, '$1.$2');
      } };
    return api;
  };
