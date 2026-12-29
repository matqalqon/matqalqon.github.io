  // ================================================================================================ heat (semester 1, M9-M12)
  // a glass cylinder (open tube) with an ink rim: the vessel of the gas experiments
  function glassTube(C, r, h, op = .2) {
    const { THREE } = C; const g = new THREE.Group();
    const gl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 40, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false }));
    gl.position.y = h / 2; g.add(gl); const rim = C.inkOf(new THREE.CylinderGeometry(r, r, h, 40, 1, true), 28); rim.position.y = h / 2; g.add(rim); g.glass = gl; return g;
  }
  // a gas burner with a flickering flame: on(0..1)
  function burner(C) {
    const { THREE, V3 } = C; const g = new THREE.Group();
    g.add(C.at(C.cyl(.35, .45, .25, { c: '#e9e6dc' }), 0, .12, 0), C.at(C.cyl(.12, .14, .7, { c: '#dcdfe4', m: .3 }), 0, .6, 0));
    const fl = new THREE.Mesh(new THREE.ConeGeometry(.22, .8, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0x3a8dff, transparent: true, opacity: .75, depthWrite: false }));
    const fo = new THREE.Mesh(new THREE.ConeGeometry(.3, 1.1, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xff9a2e, transparent: true, opacity: .45, depthWrite: false }));
    fl.position.y = 1.35; fo.position.y = 1.5; g.add(fl, fo); let lv = 0, tg = 0;
    g.on = v => { tg = v; }; g.tick = (T, dt) => { lv += (tg - lv) * Math.min(1, dt * 4); const k = lv * (1 + .12 * Math.sin(T * 23) + .08 * Math.sin(T * 37)); fl.scale.set(lv + .001, k + .001, lv + .001); fo.scale.set(lv + .001, k * 1.05 + .001, lv + .001); fl.visible = fo.visible = lv > .02; };
    g.on(0); return g;
  }
  // blue -> red by a number 0..1 (temperature, speed)
  function heatCol(THREE, u) { const c = new THREE.Color(); c.setHSL(.62 - .62 * Math.max(0, Math.min(1, u)), .82, .52); return c; }
  // Gaussian random number (Box-Muller)
  const gauss = () => { let u = 0, v = 0; while (u === 0) u = Math.random(); v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  // M9: molecules of an ideal gas in a glass cylinder under a piston: chaotic motion, pressure from impacts, heating at
  // constant volume (p grows), at constant pressure (the piston rises, V ∝ T), Maxwell's speed distribution on a card
  // (a live histogram over the curve for the same T) and the mean energy (3/2)kT.
  APP.piston = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, card, axes, curveOn, meter, gauge } = C;
    const X0 = -1.6, Z0 = .6, R = 1.35, H0 = 2.4, N = 150;
    G.add(C.at(box3(3.6, .3, 3.6, { c: '#efe8d8' }), X0, .15, Z0));
    for (const [dx, dz] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) G.add(C.at(cyl(.08, .08, 1.5, { c: '#dcdfe4', m: .3 }), X0 + dx, 1.05, Z0 + dz));
    const plate = box3(3.6, .14, 3.6, { c: '#e9e6dc' }); plate.position.set(X0, 1.8, Z0); G.add(plate);
    const BY = 1.87, tube = glassTube(C, R, 4.0); tube.position.set(X0, BY, Z0); G.add(tube);
    const bur = burner(C); bur.position.set(X0, .3, Z0); G.add(bur);
    const pis = new THREE.Group(); G.add(pis); pis.add(C.at(cyl(R - .02, R - .02, .32, { c: '#f2efe6', seg: 48 }), 0, .16, 0), C.at(cyl(.1, .1, 1.6, { c: '#dcdfe4', m: .3 }), 0, 1.1, 0));
    const wts = new THREE.Group(); pis.add(wts); for (let k = 0; k < 2; k++) wts.add(C.at(cyl(.62, .62, .22, { c: '#c9ccd3', m: .45 }), 0, 1.98 + k * .24, 0));
    const pins = new THREE.Group(); G.add(pins); for (const s of [-1, 1]) pins.add(C.at(box3(.5, .12, .12, { c: '#c0392b' }), X0 + s * (R + .15), 0, Z0));
    const mol = new THREE.InstancedMesh(new THREE.SphereGeometry(.075, 10, 8), new THREE.MeshStandardMaterial({ roughness: .4, emissiveIntensity: .25 }), N); mol.frustumCulled = false; G.add(mol);
    const P = [], Vv = []; for (let i = 0; i < N; i++) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * (R - .12); P.push(V3(Math.cos(a) * r, .1 + Math.random() * (H0 - .2), Math.sin(a) * r)); Vv.push(V3(gauss(), gauss(), gauss())); }
    // impact flashes on the walls and under the piston
    const FL = []; for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.RingGeometry(.03, .12, 16), new THREE.MeshBasicMaterial({ color: 0xffc23a, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); G.add(m); FL.push(m); } let fi = 0;
    const th = gauge('#e74c3c', 3.2, .1); th.position.set(X0 + 2.3, BY, Z0 + 1.0); G.add(th);
    const mp = meter('p'); mp.position.set(X0 + 2.6, 0, Z0 - 1.4); mp.rotation.y = -.5; G.add(mp);
    const hc = card(3.2, 2.4, null); hc.position.set(2.5, 0, -2.6); hc.rotation.y = -.2; G.add(hc);
    const lT = lab('T', () => th.top(), 'sym'), lp = lab('p', () => V3(X0 + 2.6, 1.6, Z0 - 1.4), 'sym');
    const lval = lab('', V3(X0, 6.6, Z0), 'val');
    const t1 = lab('1 ' + tx(W3('porshen', 'поршень', 'piston')), () => pis.position.clone().add(V3(-1.9, .6, 0)), 'tag'), t2 = lab('2 ' + tx(W3('gaz molekulalari', 'молекулы газа', 'gas molecules')), V3(X0 - 2.2, 3.2, Z0 + 1.2), 'tag'),
      t3 = lab('3 ' + tx(W3('termometr', 'термометр', 'thermometer')), () => th.top().add(V3(.9, -.6, 0)), 'tag'), t4 = lab('4 ' + tx(W3('manometr', 'манометр', 'pressure gauge')), V3(X0 + 3.2, 1.3, Z0 - .9), 'tag');
    const M4 = new THREE.Matrix4(), CC = new THREE.Color();
    let step = 0, T = 1, Tt = 1, H = H0, hist = 0, cyc = 0;
    function drawHist() { const bins = new Array(16).fill(0), vmax = 5; for (const v of Vv) { const s = v.length(), b = Math.floor(s / vmax * 16); if (b < 16) bins[b]++; }
      hc.draw((g, w, h) => { const A = axes(g, w, h, 'v', 'f(v)'); const sg = Math.sqrt(T), f = u => { const v = u * vmax; return 4 * Math.PI * v * v * Math.pow(2 * Math.PI * sg * sg, -1.5) * Math.exp(-v * v / (2 * sg * sg)); };
        const fm = .6; g.fillStyle = 'rgba(47,111,181,.28)'; g.strokeStyle = 'rgba(47,111,181,.7)'; g.lineWidth = 2;
        bins.forEach((c, i) => { const hh = c / N / (vmax / 16) / fm; const x0 = A.X(i / 16), x1 = A.X((i + 1) / 16), y = A.Y(Math.min(1, hh)); g.fillRect(x0 + 2, y, x1 - x0 - 4, A.Y(0) - y); g.strokeRect(x0 + 2, y, x1 - x0 - 4, A.Y(0) - y); });
        if (step === 4) curveOn(g, A, u => { const v = u * vmax; return 4 * Math.PI * v * v * Math.pow(2 * Math.PI, -1.5) * Math.exp(-v * v / 2) / fm; }, '#1f5fb5', 4);
        curveOn(g, A, u => f(u) / fm, '#c0392b', 6);
        g.fillStyle = '#2b2b2b'; g.font = 'bold 34px Georgia, serif'; g.fillText(`T = ${C.num(300 * T, 0)} K`, w - 250, 70); }); }
    const t5 = lab('5 ' + tx(W3('gorelka', 'горелка', 'burner')), () => V3(X0 - 1.0, .6, Z0 + 1.6), 'tag');
    C.key(mol, W3("molekula rangi — uning tezligi", 'цвет молекулы — её скорость', 'colour of a molecule — its speed'), W3("Ko'k — sekin, qizil — tez molekula. Qizdirilganda o'rtacha tezlik oshadi va qizillari ko'payadi.", 'Синяя — медленная, красная — быстрая молекула. При нагревании средняя скорость растёт, и красных становится больше.', 'Blue is a slow molecule, red a fast one. When the gas is heated the mean speed grows and there are more red ones.'), { k: 'dot', c: '#d9534f' });
    C.key(() => step === 1 ? FL : [], W3("devorga urilishlar", 'удары о стенки', 'impacts on the walls'), W3("Har bir chaqnash — molekulaning devor yoki porshenga urilishi. Ko'p sonli urilishlar birgalikda gaz bosimini hosil qiladi.", 'Каждая вспышка — удар молекулы о стенку или поршень. Вместе множество ударов создают давление газа.', 'Each flash is a molecule hitting the wall or the piston. Together the many impacts make the pressure of the gas.'), { k: 'ring', c: '#ffc23a' });
    C.key(() => pins.visible ? [pins] : [], W3("to'xtatgichlar", 'упоры', 'stops'), W3("Porshenni joyida ushlab turadi: hajm o'zgarmaydi (V = const), shuning uchun qizdirilganda bosim oshadi.", 'Держат поршень на месте: объём не меняется (V = const), поэтому при нагревании растёт давление.', 'They hold the piston in place: the volume stays the same (V = const), so heating raises the pressure.'), { k: 'band', c: '#c0392b' });
    C.key(hc, W3("Maksvell taqsimoti f(v)", 'распределение Максвелла f(v)', 'Maxwell distribution f(v)'), W3("Ustunlar — idishdagi molekulalarning hozirgi tezliklari; qizil egri chiziq — shu haroratdagi nazariy taqsimot. Harorat oshsa, cho'qqi o'ngga suriladi va pasayadi.", 'Столбики — нынешние скорости молекул в сосуде; красная кривая — теоретическое распределение при этой температуре. С ростом температуры пик сдвигается вправо и опускается.', 'The bars are the present speeds of the molecules in the vessel; the red curve is the theoretical distribution at this temperature. As it warms, the peak moves right and drops.'));
    const api = { n: 6,
      go(i) { step = i; Tt = i === 2 || i === 3 ? 1.9 : 1; if (i === 0 || i === 1 || i === 5) { T = 1; } if (i === 4) { T = 1; Tt = 1; cyc = 0; } bur.on(i === 2 || i === 3 ? 1 : 0); H = H0; },
      tick(t, dt) {
        bur.tick(t, dt);
        if (step === 4) { cyc += dt; Tt = 1 + .9 * (.5 - .5 * Math.cos(cyc * .5)); }
        if (step === 2 || step === 3) { if (T >= 1.88) { T = 1; } }
        const Tp = T; T += (Tt - T) * Math.min(1, dt * (step === 4 ? 2 : .35)); const k = Math.sqrt(T / Tp); for (const v of Vv) v.multiplyScalar(k);
        if (step === 3) H = H0 * T; else H += (H0 - H) * Math.min(1, dt * 3);
        pis.position.set(X0, BY + H, Z0); pins.visible = step === 2; pins.position.y = BY + H + .5;
        // move the molecules, reflect them off the glass, the bottom and the piston
        const vs = .55, Rm = R - .1;
        for (let i = 0; i < N; i++) { const p = P[i], v = Vv[i]; p.addScaledVector(v, dt * vs);
          const rr = Math.hypot(p.x, p.z); if (rr > Rm) { const nx = p.x / rr, nz = p.z / rr, d = v.x * nx + v.z * nz; if (d > 0) { v.x -= 2 * d * nx; v.z -= 2 * d * nz; if (step === 1 && Math.random() < .25) flash(V3(X0 + nx * R, BY + p.y, Z0 + nz * R), V3(nx, 0, nz)); } p.x = nx * Rm; p.z = nz * Rm; }
          if (p.y < .08) { p.y = .08; v.y = Math.abs(v.y); } if (p.y > H - .08) { p.y = H - .08; v.y = -Math.abs(v.y); if (step === 1 && Math.random() < .35) flash(V3(X0 + p.x, BY + H + .01, Z0 + p.z), V3(0, 1, 0)); }
          M4.makeTranslation(X0 + p.x, BY + p.y, Z0 + p.z); mol.setMatrixAt(i, M4); mol.setColorAt(i, heatCol(THREE, (v.length() * Math.sqrt(1 / 1) - .4) / 3.2)); }
        mol.instanceMatrix.needsUpdate = true; if (mol.instanceColor) mol.instanceColor.needsUpdate = true;
        for (const f of FL) { f.material.opacity = Math.max(0, f.material.opacity - dt * 2.2); f.scale.setScalar(1 + (1 - f.material.opacity) * 1.2); }
        th.set(.2 + (T - 1) * .7); const p = T * H0 / H; mp.set(-1 + (p - .6) * 1.2); mp.tick(dt);
        if ((hist += dt) > .25 && (step === 4 || step === 5 || step === 2)) { hist = 0; drawHist(); } hc.visible = step >= 2;
        const f = C.num;
        lval.e.textContent = step === 0 ? 'pV = νRT' : step === 1 ? 'p = ⅓·n·m₀·⟨v²⟩' : step === 2 ? `V = const · T = ${f(300 * T, 0)} K · p = ${f(p, 2)} p₀` : step === 3 ? `p = const · V/T = const · V = ${f(H / H0, 2)} V₀` : step === 4 ? `vₚ = √(2kT/m₀) · T = ${f(300 * T, 0)} K` : `⟨E⟩ = 3/2·kT = ${f(1.5 * 1.380649e-23 * 300 * T * 1e21, 2)}·10⁻²¹ J`;
      } };
    function flash(p, n) { const f = FL[fi++ % FL.length]; f.position.copy(p); f.lookAt(p.clone().add(n)); f.material.opacity = 1; }
    return api;
  };

  // M10: a long glass box with a partition: blue and orange gases; one tagged molecule leaves a zig-zag (the mean free path);
  // the partition lifts and the gases mix (diffusion), the concentration profile flattens on the card; heat spreads from the
  // hot end (heat conduction); a sliding lid drags the layers (viscosity).
  APP.diffusion = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, card, axes, curveOn, line } = C;
    const LX = 8.4, LY = 2.2, LZ = 2.4, X0 = -.6, Y0 = .55, Z0 = .9, N = 220;
    G.add(C.at(box3(LX + .6, .25, LZ + .6, { c: '#efe8d8' }), X0, .12, Z0));
    const gbox = new THREE.Mesh(new THREE.BoxGeometry(LX, LY, LZ), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide }));
    gbox.position.set(X0, Y0 + LY / 2, Z0); G.add(gbox); const ed = C.inkOf(new THREE.BoxGeometry(LX, LY, LZ), 20); ed.position.copy(gbox.position); G.add(ed);
    const part = box3(.08, LY + .5, LZ + .1, { c: '#e9e6dc' }); G.add(part);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(LX + .2, .06, LZ + .2), new THREE.MeshStandardMaterial({ color: 0x9fb4d0, transparent: true, opacity: .35, depthWrite: false })); G.add(lid);
    const lidE = C.inkOf(new THREE.BoxGeometry(LX + .2, .06, LZ + .2), 20); lid.add(lidE);
    const hot = box3(.4, LY, LZ, { c: '#e74c3c', e: '#e74c3c', ei: .3 }), cold = box3(.4, LY, LZ, { c: '#3a7bd5', e: '#3a7bd5', ei: .3 }); hot.position.set(X0 - LX / 2 - .22, Y0 + LY / 2, Z0); cold.position.set(X0 + LX / 2 + .22, Y0 + LY / 2, Z0); G.add(hot, cold);
    const mol = new THREE.InstancedMesh(new THREE.SphereGeometry(.07, 10, 8), new THREE.MeshStandardMaterial({ roughness: .4 }), N); mol.frustumCulled = false; G.add(mol);
    const tr = new THREE.Mesh(new THREE.SphereGeometry(.12, 16, 12), new THREE.MeshStandardMaterial({ color: 0xc0392b, emissive: 0xc0392b, emissiveIntensity: .5 })); G.add(tr);
    const trail = line([V3(), V3()], 0xc0392b, 2.6); G.add(trail);
    const cc = card(3.8, 2.4, null); cc.position.set(1.0, 0, -2.6); G.add(cc);
    const arrs = []; for (let k = 0; k < 5; k++) { const a = C.arrow('#7a3fc4', .05); G.add(a); arrs.push(a); }
    const lval = lab('', V3(X0, Y0 + LY + 1.6, Z0), 'val'), llam = lab('λ', () => step === 1 ? tr.position.clone().add(V3(0, .45, 0)) : null, 'vec r');
    const t1 = lab('1 ' + tx(W3("to'siq", 'перегородка', 'partition')), () => part.visible ? part.position.clone().add(V3(0, LY / 2 + .6, 0)) : null, 'tag');
    const t2 = lab('2 ' + tx(W3('ikki xil gaz', 'два разных газа', 'two different gases')), V3(X0 - 2.6, Y0 + LY + .5, Z0 + 1.3), 'tag');
    const lH = lab(tx(W3('issiq', 'горячо', 'hot')), () => hot.visible ? hot.position.clone().add(V3(0, LY / 2 + .4, 0)) : null, 'vec r nk'), lC = lab(tx(W3('sovuq', 'холодно', 'cold')), () => cold.visible ? cold.position.clone().add(V3(0, LY / 2 + .4, 0)) : null, 'vec b nk');
    const P = [], V = [], S = [], E = []; let step = 0, lift = 0, tpts = [], tnext = 0, lidX = 0, mixT = 0;
    function reset() { P.length = V.length = S.length = E.length = 0; for (let i = 0; i < N; i++) { const left = i < N / 2; P.push(V3((left ? -1 : 1) * (.1 + Math.random() * (LX / 2 - .2)), .1 + Math.random() * (LY - .2), (Math.random() - .5) * (LZ - .2))); V.push(V3(gauss(), gauss(), gauss()).multiplyScalar(.9)); S.push(left ? 0 : 1); E.push(.5); }
      tpts = [V3(-2, LY / 2, 0)]; tnext = 0; lift = 0; mixT = 0; }
    reset(); let trp = V3(-2, LY / 2, 0), trv = V3(1, 0, 0);
    const M4 = new THREE.Matrix4();
    function prof() { const nb = 12, a = new Array(nb).fill(0), c = new Array(nb).fill(0); for (let i = 0; i < N; i++) { const b = Math.min(nb - 1, Math.floor((P[i].x + LX / 2) / LX * nb)); c[b]++; a[b] += step === 3 ? E[i] : S[i] === 0 ? 1 : 0; } return a.map((x, i) => c[i] ? x / c[i] : 0); }
    C.key(() => step <= 2 ? [mol] : [], W3("ikki gaz molekulalari", 'молекулы двух газов', 'molecules of the two gases'), W3("Ko'k — birinchi gaz, to'q sariq — ikkinchi gaz. To'siq ko'tarilgach, ular tartibsiz harakat tufayli o'z-o'zidan aralashadi (diffuziya).", 'Синие — первый газ, оранжевые — второй. Когда перегородку поднимают, они сами перемешиваются из-за хаотического движения (диффузия).', 'Blue is one gas, orange the other. Once the partition lifts they mix by themselves through their random motion (diffusion).'), { k: 'dot', c: '#e67e22' });
    C.key(() => step === 3 ? [mol] : [], W3("molekula rangi — uning energiyasi", 'цвет молекулы — её энергия', 'colour of a molecule — its energy'), W3("Qizil — issiq (tez), ko'k — sovuq (sekin). To'qnashuvlarda energiya qo'shnilarga o'tadi: issiqlik issiq devordan sovuqqa oqadi.", 'Красная — горячая (быстрая), синяя — холодная (медленная). При столкновениях энергия передаётся соседям: тепло течёт от горячей стенки к холодной.', 'Red is hot (fast), blue is cold (slow). In collisions the energy passes to neighbours: heat flows from the hot wall to the cold one.'), { k: 'dot', c: '#c0392b' });
    C.key([tr, trail], W3("belgilangan molekula yo'li", 'путь меченой молекулы', 'path of a tagged molecule'), W3("Har to'qnashuvdan keyin molekula yo'nalishini o'zgartiradi. To'qnashuvlar orasidagi to'g'ri bo'laklarning o'rtacha uzunligi — erkin yugurish yo'li λ.", 'После каждого столкновения молекула меняет направление. Средняя длина прямых участков между столкновениями — длина свободного пробега λ.', 'After every collision the molecule changes direction. The mean length of the straight runs between collisions is the mean free path λ.'));
    C.key(hot, W3('issiq devor', 'горячая стенка', 'hot wall'), W3("Yuqori haroratda ushlab turiladi; unga tekkan molekulalar tezlashadi.", 'Поддерживается при высокой температуре; ударившиеся о неё молекулы ускоряются.', 'Kept at a high temperature; molecules that touch it speed up.'), { k: 'band', c: '#e74c3c' });
    C.key(cold, W3('sovuq devor', 'холодная стенка', 'cold wall'), W3("Past haroratda ushlab turiladi; unga tekkan molekulalar sekinlashadi.", 'Поддерживается при низкой температуре; ударившиеся о неё молекулы замедляются.', 'Kept at a low temperature; molecules that touch it slow down.'), { k: 'band', c: '#3a7bd5' });
    C.key(lid, W3('harakatlanuvchi qopqoq', 'подвижная крышка', 'moving lid'), W3("Yuqori gaz qatlamini sudraydi. Tezroq qatlam sekinroq qatlamni tortadi — ichki ishqalanish (qovushoqlik).", 'Тянет верхний слой газа. Более быстрый слой увлекает более медленный — внутреннее трение (вязкость).', 'It drags the top layer of gas. A faster layer pulls on a slower one: internal friction (viscosity).'), { k: 'band', c: '#9fb4d0' });
    C.key(arrs, W3("qatlamlar tezligi", 'скорости слоёв', 'speeds of the layers'), W3("Qopqoq yonida tez, tubida sekin: tezlik balandlik bo'ylab o'zgaradi (dv/dz).", 'У крышки быстро, у дна медленно: скорость меняется по высоте (dv/dz).', 'Fast by the lid, slow at the bottom: the speed changes with height (dv/dz).'));
    C.key(cc, W3("profil grafigi", 'график профиля', 'profile graph'), W3("Idish bo'ylab birinchi gaz ulushi (yoki harorat). Vaqt o'tishi bilan zinapoya tekislanadi.", 'Доля первого газа (или температура) вдоль сосуда. Со временем ступенька выравнивается.', 'The share of the first gas (or the temperature) along the box. As time goes on the step evens out.'));
    const api = { n: 5,
      go(i) { step = i; reset(); lidX = 0; part.visible = i <= 2; hot.visible = cold.visible = i === 3; lid.visible = i === 4; if (i === 3) for (let k = 0; k < N; k++) { E[k] = .5; } trail.visible = tr.visible = i === 1; },
      tick(T, dt) {
        if (step === 2) { lift = Math.min(1, lift + dt * .5); mixT += dt; }
        part.position.set(X0, Y0 + LY / 2 + lift * (LY + .3), Z0);
        const wall = step <= 1 || (step === 2 && lift < .6);
        lidX = (lidX + dt * .9) % 1; lid.position.set(X0 + (step === 4 ? Math.sin(T * .8) * .0 : 0), Y0 + LY + .06, Z0);
        for (let i = 0; i < N; i++) { const p = P[i], v = V[i];
          // collisions as random scattering: about once per mean free path
          if (Math.random() < dt * 2.2) { const s = v.length(); v.set(gauss(), gauss(), gauss()).normalize().multiplyScalar(step === 3 ? .5 + E[i] * 1.6 : s || 1); if (step === 3) { const b = p.x / LX + .5; E[i] += ((1 - b) - E[i]) * .0 ; } }
          if (step === 4) v.x += ((p.y / LY) * 1.6 - v.x) * Math.min(1, dt * 1.5);
          p.addScaledVector(v, dt * .8);
          const lo = wall ? (S[i] === 0 ? -LX / 2 : .06) : -LX / 2, hi = wall ? (S[i] === 0 ? -.06 : LX / 2) : LX / 2;
          if (p.x < lo + .07) { p.x = lo + .07; v.x = Math.abs(v.x); if (step === 3) E[i] += (1 - E[i]) * .5; } if (p.x > hi - .07) { p.x = hi - .07; v.x = -Math.abs(v.x); if (step === 3) E[i] += (0 - E[i]) * .5; }
          if (p.y < .07) { p.y = .07; v.y = Math.abs(v.y); } if (p.y > LY - .07) { p.y = LY - .07; v.y = -Math.abs(v.y); }
          if (Math.abs(p.z) > LZ / 2 - .07) { p.z = Math.sign(p.z) * (LZ / 2 - .07); v.z = -v.z; }
          M4.makeTranslation(X0 + p.x, Y0 + p.y, Z0 + p.z); mol.setMatrixAt(i, M4);
          mol.setColorAt(i, step === 3 ? heatCol(THREE, E[i]) : step === 4 ? new THREE.Color(0x9aa3ad) : new THREE.Color(S[i] === 0 ? 0x3a7bd5 : 0xe67e22)); }
        // heat conduction: neighbours share energy (each molecule drifts towards the mean of its slice)
        if (step === 3) { const pr = prof(); for (let i = 0; i < N; i++) { const x = P[i].x + LX / 2, b = Math.min(11, Math.floor(x / LX * 12)); E[i] += (pr[b] - E[i]) * Math.min(1, dt * .8); if (x < .7) E[i] += (1 - E[i]) * Math.min(1, dt * 3); if (x > LX - .7) E[i] += (0 - E[i]) * Math.min(1, dt * 3); } }
        mol.instanceMatrix.needsUpdate = true; if (mol.instanceColor) mol.instanceColor.needsUpdate = true;
        // the tagged molecule: straight runs of about λ, then a new direction
        if (step === 1) { tnext -= dt; trp.addScaledVector(trv, dt * 1.4); if (tnext <= 0 || Math.abs(trp.x) > LX / 2 - .3 || trp.y < .2 || trp.y > LY - .2 || Math.abs(trp.z) > LZ / 2 - .2) { trp.x = Math.max(-LX / 2 + .3, Math.min(-.3, trp.x)); trp.y = Math.max(.2, Math.min(LY - .2, trp.y)); trp.z = Math.max(-LZ / 2 + .2, Math.min(LZ / 2 - .2, trp.z));
            trv.set(gauss(), gauss(), gauss()).normalize(); tnext = .3 + Math.random() * .7; tpts.push(trp.clone()); if (tpts.length > 14) tpts.shift(); }
          tr.position.set(X0 + trp.x, Y0 + trp.y, Z0 + trp.z); trail.setPts([...tpts, trp].map(q => V3(X0 + q.x, Y0 + q.y, Z0 + q.z))); }
        // velocity profile arrows (viscosity)
        arrs.forEach((a, k) => { a.visible = step === 4; if (a.visible) { const y = .2 + k * (LY - .4) / 4; a.set(V3(X0 - LX / 2 - 1.2, Y0 + y, Z0 + LZ / 2 + .2), V3((y / LY) * 2.2 + .01, 0, 0)); } });
        if (step === 2 || step === 3) { if ((mixT += 0) >= 0 && Math.floor(T * 4) !== api._f) { api._f = Math.floor(T * 4); const pr = prof(); cc.draw((g, w, h) => { const A = axes(g, w, h, 'x', step === 3 ? 'T' : 'n₁'); g.fillStyle = step === 3 ? 'rgba(231,76,60,.35)' : 'rgba(58,123,213,.35)';
          pr.forEach((y, i) => { const x0 = A.X(i / 12), x1 = A.X((i + 1) / 12), yy = A.Y(y * .92); g.fillRect(x0 + 2, yy, x1 - x0 - 4, A.Y(0) - yy); }); curveOn(g, A, u => pr[Math.min(11, Math.floor(u * 12))] * .92, step === 3 ? '#c0392b' : '#1f5fb5', 5); }); } }
        cc.visible = step === 2 || step === 3;
        lval.e.textContent = step === 0 ? 'p = nkT' : step === 1 ? 'λ = 1 / (√2·π·d²·n)' : step === 2 ? 'J = −D·dn/dx' : step === 3 ? 'q = −κ·dT/dx' : 'F = η·S·dv/dz';
      } };
    return api;
  };

  // M11: a heat engine: a hot block T₁, a cylinder whose piston turns a flywheel through a crank, a cold block T₂. Heat Q₁
  // flows in (red), work A comes out (green), Q₂ goes to the cooler (blue). The p-V card draws a Carnot cycle with a moving
  // dot, the efficiency η = 1 − T₂/T₁, the refrigerator (heat pumped from cold to hot by work) and the T-S rectangle.
  APP.engine = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, card, axes, curveOn, arrow, line } = C;
    const CX = -1.2, CZ = .6, R = .9, HB = 1.1;
    const hotB = box3(2.2, 1.0, 2.2, { c: '#f2b3a8', e: '#e74c3c', ei: .25 }), colB = box3(2.2, 1.0, 2.2, { c: '#b9d3f2', e: '#3a7bd5', ei: .25 }), ins = box3(2.2, 1.0, 2.2, { c: '#efe8d8' });
    hotB.position.set(CX - 2.6, .5, CZ); colB.position.set(CX + 2.6, .5, CZ); ins.position.set(CX, .5, CZ); G.add(hotB, colB, ins);
    const lT1 = lab('T₁', hotB.position.clone().add(V3(0, .85, 0)), 'vec r nk'), lT2 = lab('T₂', colB.position.clone().add(V3(0, .85, 0)), 'vec b nk');
    const cylG = new THREE.Group(); G.add(cylG); const tube = glassTube(C, R, 2.8, .25); tube.position.y = HB; cylG.add(tube); cylG.add(C.at(cyl(R + .06, R + .06, .1, { c: '#dcdfe4', m: .3 }), 0, HB, 0));
    const gas = new THREE.Mesh(new THREE.CylinderGeometry(R - .04, R - .04, 1, 32), new THREE.MeshStandardMaterial({ color: 0xe67e22, transparent: true, opacity: .45, emissive: 0xe67e22, emissiveIntensity: .2, depthWrite: false })); cylG.add(gas);
    const pis = C.at(cyl(R - .03, R - .03, .26, { c: '#f2efe6', seg: 40 }), 0, 0, 0); cylG.add(pis);
    // flywheel on a post behind, connected by a rod
    const FX = CX, FY = 5.6, FZ = CZ - 1.3, FR = .95;
    G.add(C.at(box3(.25, FY, .25, { c: '#efe8d8' }), FX + 1.4, FY / 2, FZ));
    const fw = new THREE.Group(); fw.position.set(FX, FY, FZ); G.add(fw); const rim = []; for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2; rim.push(V3(Math.cos(a) * FR, Math.sin(a) * FR, 0)); }
    fw.add(C.tube(rim, .1, { closed: true, c: '#e6e2d6', seg: 128 })); for (let k = 0; k < 4; k++) { const s = cyl(.04, .04, FR * 2, { c: '#dcdfe4', seg: 8 }); s.rotation.z = k * Math.PI / 4; fw.add(s); }
    const axl = cyl(.08, .08, 1.6, { c: '#dcdfe4', m: .3 }); axl.rotation.x = Math.PI / 2; axl.position.set(FX + .7, FY, FZ); G.add(axl);
    const rod = line([V3(), V3()], 0x2b2b2b, 3); G.add(rod);
    const q1 = arrow('#e74c3c', .1), q2 = arrow('#3a7bd5', .1), aw = arrow('#1f9d55', .1); G.add(q1, q2, aw);
    const lq1 = lab('Q₁', () => q1.visible ? q1.position.clone().add(V3(0, .5, 0)) : null, 'vec r'), lq2 = lab('Q₂', () => q2.visible ? q2.position.clone().add(V3(0, .5, 0)) : null, 'vec b'), lA = lab('A', () => aw.visible ? aw.position.clone().add(V3(.5, .6, 0)) : null, 'vec g');
    const pv = card(3.2, 2.4, null); pv.position.set(2.6, 0, -2.8); pv.rotation.y = -.2; G.add(pv);
    const lval = lab('', V3(CX, 7.2, CZ), 'val');
    const t1 = lab('1 ' + tx(W3('isitgich', 'нагреватель', 'heater')), hotB.position.clone().add(V3(0, -.2, 1.4)), 'tag'), t2 = lab('2 ' + tx(W3('ishchi jism', 'рабочее тело', 'working body')), () => cylG.position.clone().add(V3(-1.4, 2.4, .6)), 'tag'),
      t3 = lab('3 ' + tx(W3('sovutgich', 'холодильник', 'cooler')), colB.position.clone().add(V3(0, -.2, 1.4)), 'tag'), t4 = lab('4 ' + tx(W3('maxovik', 'маховик', 'flywheel')), V3(FX - 1.6, FY + .4, FZ), 'tag');
    // the Carnot cycle in (V, p): isotherm T₁ from V₁ to V₂, adiabat to V₃, isotherm T₂ to V₄, adiabat back (γ = 1.4)
    const g7 = 1.4, T1 = 500, T2 = 300, V1 = 1, V2 = 2, V3c = V2 * Math.pow(T1 / T2, 1 / (g7 - 1)), V4 = V1 * Math.pow(T1 / T2, 1 / (g7 - 1));
    const pOf = (V, Tk) => Tk / V / 100, VMAX = V3c * 1.08;
    function cyc(u) { // u 0..1 around the cycle -> [V, p, stage]
      const q = (u % 1) * 4, s = Math.floor(q), f = q - s;
      if (s === 0) { const V = V1 * Math.pow(V2 / V1, f); return [V, pOf(V, T1), 0]; }
      if (s === 1) { const V = V2 * Math.pow(V3c / V2, f), Tk = T1 * Math.pow(V2 / V, g7 - 1); return [V, pOf(V, Tk), 1]; }
      if (s === 2) { const V = V3c * Math.pow(V4 / V3c, f); return [V, pOf(V, T2), 2]; }
      const V = V4 * Math.pow(V1 / V4, f), Tk = T2 * Math.pow(V4 / V, g7 - 1); return [V, pOf(V, Tk), 3]; }
    let step = 0, u = 0, ang = 0, slide = 0, drawn = -1;
    function drawPV(cur) { pv.draw((g, w, h) => {
      if (step === 5) { const A = axes(g, w, h, 'S', 'T'); g.strokeStyle = '#7a3fc4'; g.lineWidth = 6; g.fillStyle = 'rgba(122,63,196,.18)'; const x0 = A.X(.2), x1 = A.X(.8), y1 = A.Y(T1 / 600), y2 = A.Y(T2 / 600); g.fillRect(x0, y1, x1 - x0, y2 - y1); g.strokeRect(x0, y1, x1 - x0, y2 - y1);
        g.fillStyle = '#2b2b2b'; g.font = 'bold 30px Georgia, serif'; g.fillText('T₁', A.X(0) + 8, y1 + 10); g.fillText('T₂', A.X(0) + 8, y2 + 10); const sx = x0 + (x1 - x0) * (cur[3] || 0); g.fillStyle = '#c0392b'; g.beginPath(); g.arc(cur[4] != null ? cur[4] : sx, cur[5] != null ? cur[5] : y1, 12, 0, 7); g.fill(); return; }
      const A = axes(g, w, h, 'V', 'p'), pm = pOf(V1, T1) * 1.1; const X = V => (V - .6) / (VMAX - .6), Y = p => p / pm;
      g.fillStyle = 'rgba(31,157,85,.15)'; g.beginPath(); for (let i = 0; i <= 200; i++) { const c = cyc(i / 200); const x = A.X(X(c[0])), y = A.Y(Y(c[1])); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill();
      const cols = ['#e74c3c', '#7a6f5c', '#3a7bd5', '#7a6f5c']; for (let s = 0; s < 4; s++) { g.strokeStyle = cols[s]; g.lineWidth = 6; g.beginPath(); for (let i = 0; i <= 50; i++) { const c = cyc((s + i / 50) / 4 - 1e-9 + (i === 50 ? -1e-6 : 0)); const x = A.X(X(c[0])), y = A.Y(Y(c[1])); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
      const x = A.X(X(cur[0])), y = A.Y(Y(cur[1])); g.fillStyle = '#c0392b'; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill();
      g.fillStyle = '#2b2b2b'; g.font = 'bold 30px Georgia, serif'; g.fillText('1', A.X(X(V1)) - 30, A.Y(Y(pOf(V1, T1))) + 8); g.fillText('2', A.X(X(V2)) + 8, A.Y(Y(pOf(V2, T1))) - 8); g.fillText('3', A.X(X(V3c)) - 10, A.Y(Y(pOf(V3c, T2))) - 14); g.fillText('4', A.X(X(V4)) - 20, A.Y(Y(pOf(V4, T2))) + 36); }); }
    const t5 = lab('5 ' + tx(W3('izolyator', 'изолятор', 'insulator')), ins.position.clone().add(V3(0, -.2, 1.4)), 'tag');
    C.key(gas, W3("gaz rangi — harorati", 'цвет газа — его температура', 'colour of the gas — its temperature'), W3("Qizilroq — issiqroq, ko'kroq — sovuqroq. Isitgich ustida gaz T₁ da kengayadi, sovutgich ustida T₂ da siqiladi.", 'Краснее — горячее, синее — холоднее. На нагревателе газ расширяется при T₁, на холодильнике сжимается при T₂.', 'Redder is hotter, bluer is colder. On the heater the gas expands at T₁, on the cooler it is squeezed at T₂.'), { k: 'band', c: '#e67e22' });
    C.key(rod, W3('shatun', 'шатун', 'connecting rod'), W3("Porshenning borib-kelishini maxovikning aylanishiga aylantiradi.", 'Превращает движение поршня туда-сюда во вращение маховика.', 'It turns the to-and-fro motion of the piston into the turning of the flywheel.'));
    C.key(pv, W3("p–V diagrammasi (Karno sikli)", 'p–V диаграмма (цикл Карно)', 'p–V diagram (Carnot cycle)'), W3("Qizil — T₁ izoterma, ko'k — T₂ izoterma, kulrang — adiabatalar. Yashil yuza — bir siklda bajarilgan ish A. Qizil nuqta — gazning hozirgi holati.", 'Красная — изотерма T₁, синяя — изотерма T₂, серые — адиабаты. Зелёная площадь — работа A за цикл. Красная точка — нынешнее состояние газа.', 'Red is the T₁ isotherm, blue the T₂ isotherm, grey the adiabats. The green area is the work A in one cycle. The red dot is the present state of the gas.'));
    const api = { n: 6,
      go(i) { step = i; u = 0; slide = 0; drawn = -1; },
      tick(T, dt) {
        const run = step >= 1; if (run) u = (u + dt * (step === 4 ? -.07 : .07) + 1) % 1; else u = Math.min(.24, u + dt * .05);
        const c = cyc(u), stg = c[2], Vn = (c[0] - V1) / (V3c - V1);
        // where the cylinder stands: on the heater during 1-2, the cooler during 3-4, the insulator during adiabats
        const tgX = step === 0 ? CX - 2.6 : stg === 0 ? CX - 2.6 : stg === 2 ? CX + 2.6 : CX; slide += (tgX - slide - CX + CX) * 0; cylG.position.x += (tgX - cylG.position.x) * Math.min(1, dt * 3); cylG.position.z = CZ;
        const hg = .5 + Vn * 1.9; gas.scale.y = hg; gas.position.y = HB + hg / 2; pis.position.y = HB + hg + .13;
        const Tk = c[1] * c[0] * 100, tu = (Tk - T2) / (T1 - T2); gas.material.color.copy(heatCol(THREE, .25 + tu * .7)); gas.material.emissive.copy(gas.material.color);
        if (run) { ang = -u * Math.PI * 2; fw.rotation.z = ang; } const cp = V3(FX + Math.cos(ang) * FR * .7, FY + Math.sin(ang) * FR * .7, FZ + .2); rod.setPts([cylG.position.clone().add(V3(0, pis.position.y, 0)), cp]);
        hotB.material && 0; hotB.userData.m && (hotB.userData.m.material.emissiveIntensity = stg === 0 || step === 0 ? .55 : .15); colB.userData.m && (colB.userData.m.material.emissiveIntensity = stg === 2 ? .55 : .15);
        const bw = step === 3 || step === 1 || step === 4 ? 1 : 0;
        q1.visible = step === 0 || (stg === 0 && step !== 4) || bw; if (q1.visible) { const L = step === 4 ? .9 : 1.5; step === 4 ? q1.set(V3(CX - .9, 1.6, CZ), V3(-L, 0, 0)) : q1.set(V3(CX - 2.4, 1.6, CZ), V3(L, 0, 0)); }
        q2.visible = (stg === 2 && step >= 1) || bw; if (q2.visible) { step === 4 ? q2.set(V3(CX + 2.4, 1.6, CZ), V3(-1.0, 0, 0)) : q2.set(V3(CX + .9, 1.6, CZ), V3(1.0, 0, 0)); }
        aw.visible = step >= 1 && step <= 4; if (aw.visible) { step === 4 ? aw.set(V3(FX + .9, FY + 1.6, FZ), V3(-.01, -.9, 0)) : aw.set(V3(FX + 1.0, FY - 1.4, FZ + .4), V3(0, .9, 0)); }
        pv.visible = step >= 1; if (pv.visible && (Math.abs(u - drawn) > .01 || step === 5)) { drawn = u; if (step === 5) { const A0 = { x0: .2, x1: .8 }; const q = (u % 1) * 4, s = Math.floor(q), f = q - s; const sx = s === 0 ? f : s === 1 ? 1 : s === 2 ? 1 - f : 0, sy = s === 0 ? 0 : s === 1 ? f : s === 2 ? 1 : 1 - f;
            const w = 512 * 3.6 / 2.7 | 0, h = 512, pad = 70; const X = v => pad + (w - pad - 18) * v, Y = v => h - pad - (h - pad - 18) * v; drawPV([0, 0, 0, 0, X(.2 + .6 * sx), Y((T1 - (T1 - T2) * sy) / 600)]); } else drawPV(c); }
        const f = C.num;
        lval.e.textContent = step === 0 ? 'Q = ΔU + A' : step === 1 ? 'A = ∮ p·dV' : step === 2 ? ['1→2: T₁ = const', '2→3: Q = 0', '3→4: T₂ = const', '4→1: Q = 0'][stg] : step === 3 ? `η = 1 − T₂/T₁ = 1 − ${T2}/${T1} = ${f(1 - T2 / T1, 2)}` : step === 4 ? 'Q₁ = Q₂ + A' : 'ΔS = Q / T ≥ 0';
      } };
    return api;
  };

  // M12: one cylinder, four processes: the gas (its colour is its temperature) with a thermometer and a manometer; the p-V card
  // draws each curve as it happens and a bar chart Q, ΔU, A. Isochoric (pins hold the piston), isobaric (a free weight),
  // isothermal (a water bath, the piston pulled slowly), adiabatic (foam jacket, a fast push).
  APP.isoproc = function (C) {
    const { G, THREE, V3, box3, cyl, lab, tx, W3, card, axes, curveOn, meter, gauge } = C;
    const X0 = -1.6, Z0 = .4, R = 1.0, BY = 2.07;
    G.add(C.at(box3(3.0, .3, 3.0, { c: '#efe8d8' }), X0, .15, Z0), C.at(box3(3.0, .14, 3.0, { c: '#e9e6dc' }), X0, 2.0, Z0));
    for (const [dx, dz] of [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]]) G.add(C.at(cyl(.07, .07, 1.7, { c: '#dcdfe4', m: .3 }), X0 + dx, 1.15, Z0 + dz));
    const tube = glassTube(C, R, 4.2, .22); tube.position.set(X0, BY, Z0); G.add(tube); G.add(C.at(cyl(R + .05, R + .05, .1, { c: '#dcdfe4', m: .3 }), X0, BY, Z0));
    const gas = new THREE.Mesh(new THREE.CylinderGeometry(R - .04, R - .04, 1, 32), new THREE.MeshStandardMaterial({ color: 0x3a7bd5, transparent: true, opacity: .45, emissive: 0x3a7bd5, emissiveIntensity: .25, depthWrite: false })); G.add(gas);
    const pis = new THREE.Group(); G.add(pis); pis.add(C.at(cyl(R - .03, R - .03, .26, { c: '#f2efe6', seg: 40 }), 0, .13, 0), C.at(cyl(.07, .07, 1.4, { c: '#dcdfe4', m: .3 }), 0, .9, 0));
    const wt = C.at(cyl(.5, .5, .4, { c: '#c9ccd3', m: .45 }), 0, 1.8, 0); pis.add(wt);
    const hand = C.at(box3(.7, .16, .16, { c: '#e0a526' }), 0, 1.65, 0); pis.add(hand);
    const pins = new THREE.Group(); G.add(pins); for (const s of [-1, 1]) pins.add(C.at(box3(.45, .12, .12, { c: '#c0392b' }), X0 + s * (R + .12), 0, Z0));
    const bath = new THREE.Mesh(new THREE.CylinderGeometry(R + .55, R + .55, 2.6, 40, 1, true), new THREE.MeshStandardMaterial({ color: 0x7fc4e8, transparent: true, opacity: .32, side: THREE.DoubleSide, depthWrite: false })); bath.position.set(X0, BY + 1.3, Z0); G.add(bath);
    const foam = C.at(C.sk(new THREE.CylinderGeometry(R + .35, R + .35, 3.6, 40, 1, true), { c: '#f3e3b5', ds: true }), X0, BY + 1.8, Z0); G.add(foam);
    const bur = burner(C); bur.position.set(X0, .3, Z0); G.add(bur);
    const th = gauge('#e74c3c', 2.6, .09); th.position.set(X0 + 1.9, 2.07, Z0 + .8); G.add(th);
    const mp = meter('p'); mp.position.set(X0 + 2.1, 0, Z0 - 1.2); mp.rotation.y = -.45; G.add(mp);
    const pv = card(3.2, 2.4, null); pv.position.set(2.4, 0, -2.4); pv.rotation.y = -.2; G.add(pv);
    const bars = card(2.4, 1.9, null); bars.position.set(2.8, 0, 1.6); bars.rotation.y = -.35; G.add(bars);
    const lval = lab('', V3(X0, 8.0, Z0), 'val');
    const lTh = lab('T', () => th.top(), 'sym'), lp = lab('p', V3(X0 + 2.1, 1.6, Z0 - 1.2), 'sym');
    const tag = lab('', V3(X0 - 2.0, 4.6, Z0 + 1.0), 'tag');
    // states in units of p₀, V₀, T₀ (pV = T)
    const PR = [
      { V: u => 1, p: u => 1 + u, heat: 1 }, { V: u => 1 + u, p: u => 1, heat: 1 },
      { V: u => 1 + u, p: u => 1 / (1 + u), heat: 0 }, { V: u => 1 / (1 + .8 * u), p: u => Math.pow(1 + .8 * u, 1.4), heat: 0 }];
    const cols = ['#c0392b', '#1f9d55', '#2f6fb5', '#7a3fc4'];
    let step = 0, u = 0, wait = 0;
    function Qs(k, uu) { const P = PR[k], V = P.V(uu), p = P.p(uu), Tn = p * V, dU = 1.5 * (Tn - 1); let A = 0; const n = 40; for (let i = 0; i < n; i++) { const a = uu * i / n, b = uu * (i + 1) / n; A += (P.p(a) + P.p(b)) / 2 * (P.V(b) - P.V(a)); } return { dU, A, Q: dU + A, Tn, V, p }; }
    function draw() { const k = Math.min(3, step);
      pv.draw((g, w, h) => { const A = axes(g, w, h, 'V', 'p'), X = V => (V - .4) / 2.0, Y = p => p / 2.4;
        const ks = step === 4 ? [0, 1, 2, 3] : [k]; for (const j of ks) { const uu = step === 4 ? 1 : u; curveOn(g, A, t => { const V = PR[j].V(t * uu); return null; }, cols[j], 1); g.strokeStyle = cols[j]; g.lineWidth = 6; g.beginPath(); for (let i = 0; i <= 60; i++) { const t = i / 60 * uu, x = A.X(X(PR[j].V(t))), y = A.Y(Y(PR[j].p(t))); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
        g.fillStyle = '#2b2b2b'; g.beginPath(); g.arc(A.X(X(1)), A.Y(Y(1)), 10, 0, 7); g.fill(); });
      bars.draw((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); const q = Qs(k, step === 4 ? 1 : u); const it = [['Q', q.Q, '#e67e22'], ['ΔU', q.dU, '#c0392b'], ['A', q.A, '#1f9d55']]; const z = h * .55, sc = h * .3;
        g.strokeStyle = '#2b2b2b'; g.lineWidth = 3; g.beginPath(); g.moveTo(20, z); g.lineTo(w - 20, z); g.stroke();
        it.forEach(([n, v, c], i) => { const x = 60 + i * (w - 100) / 3, bw = (w - 160) / 3; g.fillStyle = c; const hh = -Math.max(-1.2, Math.min(1.2, v / 1.5)) * sc; g.fillRect(x, z, bw, hh); g.fillStyle = '#2b2b2b'; g.font = 'italic bold 40px Georgia, serif'; g.fillText(n, x + bw / 2 - 20, h - 24); g.font = '28px Georgia, serif'; g.fillText(Math.abs(v) < .02 ? '0' : (v > 0 ? '+' : '−'), x + bw / 2 - 8, z + (hh < 0 ? hh - 12 : hh + 34)); }); }); }
    const t1 = lab('1 ' + tx(W3('porshen', 'поршень', 'piston')), () => pis.position.clone().add(V3(1.4, .7, .4)), 'tag'), t2 = lab('2 ' + tx(W3('termometr', 'термометр', 'thermometer')), () => th.top().add(V3(.8, -.4, 0)), 'tag'), t3 = lab('3 ' + tx(W3('manometr', 'манометр', 'pressure gauge')), V3(X0 + 2.7, 1.3, Z0 - .7), 'tag'), t4 = lab('4 ' + tx(W3('gorelka', 'горелка', 'burner')), () => step <= 1 ? V3(X0 - 1.0, .6, Z0 + 1.5) : null, 'tag');
    C.key(gas, W3("gaz rangi — harorati", 'цвет газа — его температура', 'colour of the gas — its temperature'), W3("Ko'k — sovuqroq, qizil — issiqroq gaz.", 'Синий — более холодный, красный — более горячий газ.', 'Blue is a colder gas, red a hotter one.'), { k: 'band', c: '#3a7bd5' });
    C.key(() => pins.visible ? [pins] : [], W3("to'xtatgichlar", 'упоры', 'stops'), W3("Porshenni ushlab turadi: V = const, gaz ish bajarmaydi (A = 0).", 'Держат поршень: V = const, газ работы не совершает (A = 0).', 'They hold the piston: V = const, the gas does no work (A = 0).'), { k: 'band', c: '#c0392b' });
    C.key(() => wt.visible ? [wt] : [], W3('erkin yuk', 'свободный груз', 'free weight'), W3("Porshenga doim bir xil kuch bilan bosadi: bosim o'zgarmaydi (p = const).", 'Давит на поршень всегда с одной силой: давление не меняется (p = const).', 'It always presses on the piston with the same force: the pressure stays the same (p = const).'), { k: 'band', c: '#c9ccd3' });
    C.key(() => hand.visible ? [hand] : [], W3('dastak', 'рукоятка', 'handle'), W3("Porshenni tashqaridan tortadi yoki itaradi.", 'Снаружи тянет или толкает поршень.', 'It pulls or pushes the piston from outside.'), { k: 'band', c: '#e0a526' });
    C.key(() => bath.visible ? [bath] : [], W3('suv hammomi', 'водяная баня', 'water bath'), W3("Silindrni o'zgarmas haroratda ushlab turadi (T = const): gaz olgan issiqlik to'liq ishga ketadi.", 'Держит цилиндр при постоянной температуре (T = const): вся полученная газом теплота идёт на работу.', 'It keeps the cylinder at a steady temperature (T = const): all the heat the gas takes goes into work.'), { k: 'band', c: '#7fc4e8' });
    C.key(() => foam.visible ? [foam] : [], W3("ko'pik qobiq", 'пенная оболочка', 'foam jacket'), W3("Issiqlik o'tkazmaydi (Q = 0): tez siqilganda ish gazning ichki energiyasiga o'tadi va u qiziydi.", 'Не пропускает тепло (Q = 0): при быстром сжатии работа идёт во внутреннюю энергию, и газ нагревается.', 'It lets no heat through (Q = 0): squeezed fast, the work goes into the internal energy and the gas warms up.'), { k: 'band', c: '#f3e3b5' });
    C.key(pv, W3("p–V grafigi", 'график p–V', 'p–V graph'), W3("Qizil — izoxora, yashil — izobara, ko'k — izoterma, binafsha — adiabata. Qora nuqta — boshlang'ich holat.", 'Красная — изохора, зелёная — изобара, синяя — изотерма, фиолетовая — адиабата. Чёрная точка — начальное состояние.', 'Red is the isochore, green the isobar, blue the isotherm, purple the adiabat. The black dot is the starting state.'));
    C.key(bars, W3("Q, ΔU va A ustunlari", 'столбики Q, ΔU и A', 'bars of Q, ΔU and A'), W3("To'q sariq — olingan issiqlik Q, qizil — ichki energiya o'zgarishi ΔU, yashil — gaz bajargan ish A; har doim Q = ΔU + A.", 'Оранжевый — полученная теплота Q, красный — изменение внутренней энергии ΔU, зелёный — работа газа A; всегда Q = ΔU + A.', 'Orange is the heat taken in, Q; red the change of internal energy, ΔU; green the work done by the gas, A. Always Q = ΔU + A.'));
    const api = { n: 5,
      go(i) { step = i; u = 0; wait = 0; tag.e.textContent = tx([W3('Izoxorik: V = const', 'Изохорный: V = const', 'Isochoric: V = const'), W3('Izobarik: p = const', 'Изобарный: p = const', 'Isobaric: p = const'), W3('Izotermik: T = const', 'Изотермический: T = const', 'Isothermal: T = const'), W3('Adiabatik: Q = 0', 'Адиабатный: Q = 0', 'Adiabatic: Q = 0'), W3('Hammasi bir grafikda', 'Все на одном графике', 'All on one graph')][i]); },
      tick(T, dt) {
        if (wait > 0) { wait -= dt; if (wait <= 0) u = 0; } else { u = Math.min(1, u + dt * (step === 3 ? .55 : .18)); if (u >= 1) wait = 1.6; }
        // step 5 (MAT-25): the cylinder plays the four processes in turn, 3,2 s each, while the graph shows all four
        const cyc = step === 4, k = cyc ? Math.floor(T / 3.2) % 4 : Math.min(3, step), uu = cyc ? Math.min(1, (T / 3.2 % 1) * 1.25) : u, q = Qs(k, uu), H0 = 1.6, H = H0 * q.V;
        gas.scale.y = H; gas.position.set(X0, BY + H / 2, Z0); pis.position.set(X0, BY + H, Z0);
        gas.material.color.copy(heatCol(THREE, .2 + (q.Tn - 1) * .55)); gas.material.emissive.copy(gas.material.color);
        pins.visible = k === 0; pins.position.y = BY + H + .4; wt.visible = k === 1; hand.visible = k === 2 || k === 3; bath.visible = k === 2; foam.visible = k === 3;
        bur.on(k <= 1 ? (wait && !cyc ? 0 : 1) : 0); bur.tick(T, dt);
        th.set(.25 + (q.Tn - 1) * .45); mp.set(-1 + (q.p - .5) * 1.0); mp.tick(dt);
        if (Math.floor(T * 6) !== api._f) { api._f = Math.floor(T * 6); draw(); }
        lval.e.textContent = cyc ? ['V = const', 'p = const', 'T = const', 'Q = 0'][k] + ':  Q = ΔU + A' : step === 0 ? 'A = 0,  Q = ΔU' : step === 1 ? 'Q = ΔU + p·ΔV' : step === 2 ? 'ΔU = 0,  Q = A' : step === 3 ? 'Q = 0,  A = −ΔU,  p·Vᵞ = const' : 'Q = ΔU + A';
      } };
    return api;
  };
