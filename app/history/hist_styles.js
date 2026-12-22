  // =============================================================================================== STYLES
  // The owner (2026-12-22): every topic its own kind of picture, of the quality of the biology scenes; a style may repeat, but no
  // more than twice in a course (tests/check_site.py counts them). A scene names its style (sc.style, set in content/history/*.py
  // with styles()); each kind's first look stays as one of its styles. Inlined inside histStage(), so it shares its helpers.
  const STY = { tl: {}, sch: {}, bars: {} }, PI = Math.PI;
  // dates are written the Uzbek way in the data ("mil. avv. VII-VI asr", "1830 yillar", "bugun"); Russian and English get their own
  const ROMN = { I: 1, V: 5, X: 10, L: 50, C: 100 };
  const rom = r => { let n = 0; for (let i = 0; i < r.length; i++) { const a = ROMN[r[i]], b = ROMN[r[i + 1]] || 0; n += a < b ? -a : a; } return n; };
  const ord = n => n + ((n % 100 >= 11 && n % 100 <= 13) ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th');
  function dateL(s) {
    const L = o.lang(); s = s == null ? '' : String(s); if (L === 'uz' || !s) return s;
    return s.split(/\s+-\s+/).map(p => {
      const bc = /mil\. avv\./.test(p), ad = !bc && /^mil\.\s/.test(p); p = p.replace(/mil\. avv\.\s*/, '').replace(/^mil\.\s*/, '');
      const late = /oxiri/.test(p); p = p.replace(/\s*oxiri/, '').trim();
      const cent = /asr/.test(p) || (late && /^[IVXLC]+$/.test(p)); p = p.replace(/\s*asr/, '').trim();
      const yrs = /yillar/.test(p); p = p.replace(/\s*yillar/, '').trim();
      if (p === 'bugun') return L === 'ru' ? 'сегодня' : 'today';
      const many = /-/.test(p); p = p.replace(/-/g, '–');
      if (cent) p = L === 'en' ? p.replace(/[IVXLC]+/g, r => ord(rom(r))) + ' c.' : p + (many ? ' вв.' : ' в.');
      if (yrs) p = L === 'en' ? p + 's' : p + '-е';
      if (late) p = L === 'en' ? 'late ' + p : 'конец ' + p;
      if (bc) p += L === 'en' ? ' BC' : ' до н. э.';
      if (ad) p += L === 'en' ? ' AD' : ' н. э.';
      return p; }).join(' – ');
  }
  const skyTex = (top, bot, mid) => canvasTex(8, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); if (mid) gr.addColorStop(.55, mid); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', SERIF = 'Georgia, "Times New Roman", serif', EMO = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
  function wrap(g, text, x, y, maxW, lh, maxLines = 4) {
    const words = String(text || '').split(/\s+/); let line = '', n = 0;
    for (const w of words) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { g.fillText(n === maxLines - 1 ? line + '…' : line, x, y + n * lh); line = w; if (++n >= maxLines) return n; } else line = t; }
    if (line) { g.fillText(line, x, y + n * lh); n++; } return n;
  }
  function fit(g, text, maxW, size, weight = 800, fam = FONT) { let s = size; do { g.font = `${weight} ${s}px ${fam}`; s -= 3; } while (g.measureText(text).width > maxW && s > 14); }
  let GLOWT = null;
  function glow(c, size, op = 1) {
    if (!GLOWT) GLOWT = canvasTex(128, 128, g => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.22, 'rgba(255,255,255,.55)'); gr.addColorStop(.6, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOWT, color: col(c), transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })); m.scale.setScalar(size); return m;
  }
  function stars(s, n = 1400, r = 220) { const g = new THREE.BufferGeometry(), p = []; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1); p.push(r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a)); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); const m = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: .7, sizeAttenuation: true, transparent: true, opacity: .8 })); s.add(m); return m; }
  function dim(s, hemi = .4, sun = .6) { s.children.forEach(c => { if (c.isHemisphereLight) c.intensity = hemi; }); s.userData.sun.intensity = sun; }
  function grain(w, h, base, spots, n = 900, rmax = 3) { return canvasTex(w, h, g => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = spots[i % spots.length]; g.globalAlpha = .15 + Math.random() * .35; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, .5 + Math.random() * rmax, 0, 6.283); g.fill(); } g.globalAlpha = 1; }); }
  function woodTex(base = '#6b4423', dark = '#3d2512') { const t = canvasTex(1024, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { g.strokeStyle = dark; g.globalAlpha = .08 + Math.random() * .22; g.lineWidth = 1 + Math.random() * 3; g.beginPath(); const y = Math.random() * h, f = .004 + Math.random() * .01, a = 2 + Math.random() * 8; for (let x = 0; x <= w; x += 24) g.lineTo(x, y + Math.sin(x * f + i) * a); g.stroke(); } g.globalAlpha = 1; });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
  function marbleTex() { return canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#f1ede4'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { g.strokeStyle = i % 3 ? 'rgba(150,140,125,.22)' : 'rgba(120,110,100,.35)'; g.lineWidth = .8 + Math.random() * 2; g.beginPath(); let x = Math.random() * w, y = 0; g.moveTo(x, y); while (y < h) { x += (Math.random() - .5) * 40; y += 12 + Math.random() * 20; g.lineTo(x, y); } g.stroke(); } }); }
  const cardHTML = e => `<span class="ic">${esc(e.ic || '•')}</span><b>${esc(dateL(e.date))}</b><span class="tt">${esc(tx(e.t))}</span>`;
  const tlLabels = (ev, pos, cls = 'tlc') => ev.map((e, i) => lab(cardHTML(e), pos(i), cls));
  function tlMark(Ls, i) { Ls.forEach((L, k) => { L.e.classList.toggle('on', k === i); L.e.classList.toggle('past', k < i); L.a = k === i ? 1 : k < i ? .72 : .4; }); }
  const tlOut = (s, go, tick, sc, x = {}) => Object.assign({ s, go, tick, n: sc.ev.length, flat: i => tlSVG(sc, i), min: 4, far: 400 }, x);
  // a picture of one event on a canvas: the sign, the date and the name (used by the calendar, the gallery and the scroll)
  function paintEvent(g, e, x, y, w, h, o2 = {}) {
    const ink = o2.ink || '#2a2118';
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.font = `${Math.round(h * .2)}px ${EMO}`; g.fillText(e.ic || '•', x + w / 2, y + h * (o2.icY || .34));
    g.fillStyle = o2.dateC || ink; fit(g, dateL(e.date), w * .9, Math.round(h * (o2.dateS || .1)), 900, o2.fam || FONT); g.fillText(dateL(e.date), x + w / 2, y + h * (o2.dateY || .5));
    g.fillStyle = ink; g.font = `700 ${Math.round(h * .052)}px ${o2.fam || FONT}`; wrap(g, tx(e.t), x + w / 2, y + h * (o2.titleY || .62), w * .86, h * .066, 3);
    if (o2.desc !== false) { g.fillStyle = o2.descC || 'rgba(40,30,20,.75)'; g.font = `500 ${Math.round(h * .036)}px ${o2.fam || FONT}`; wrap(g, tx(e.d), x + w / 2, y + h * (o2.descY || .82), w * .84, h * .047, 3); }
  }

  // ------------------------------------------------------------------------------------------- timeline: a tear-off calendar
  // a wall calendar on a desk: each step tears off the page before and it drifts onto the pile
  STY.tl.calendar = sc => {
    const ev = sc.ev, n = ev.length, s = stage('#2b2420', 40, 120); s.background = skyTex('#4a3b30', '#1a1410'); dim(s, .55, 1.4);
    const desk = new THREE.Mesh(new THREE.BoxGeometry(70, 1, 34), new THREE.MeshStandardMaterial({ map: woodTex(), roughness: .5 })); desk.material.map.repeat.set(2, 1); desk.position.y = -.5; desk.receiveShadow = true; s.add(desk);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(90, 50), mat('#5b4a3c', { roughness: 1 })); wall.position.set(0, 20, -9); s.add(wall);
    const PW = 7, PH = 9.2, top = PH + 1.2;
    const board = new THREE.Mesh(new RoundedBoxGeometry(PW + 1, PH + 2.2, .5, 3, .2), mat('#8a2b22', { roughness: .45 })); board.position.set(0, PH / 2 + .9, -.55); board.castShadow = true; s.add(board);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(PW + 1.4, .5, 3.4), mat('#5a1c16')); stand.position.set(0, .25, -.6); stand.castShadow = true; s.add(stand);
    for (let k = -2; k <= 2; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(.34, .08, 10, 24), mat('#d8d8d8', { metalness: .95, roughness: .2 })); r.position.set(k * 1.35, top + .05, -.15); r.rotation.y = PI / 2; s.add(r); }
    const lang = o.lang(), months = { uz: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'], ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] }[lang];
    const P = ev.map((e, k) => {
      const m = /^(\d{3,4})(?:\.(\d\d))?(?:\.(\d\d))?$/.exec(e.date || ''), yr = m ? m[1] : '', mo = m && m[2] ? months[+m[2] - 1] : '', dy = m && m[3] ? String(+m[3]) : '';
      const t = canvasTex(720, 940, (g, w, h) => {
        g.fillStyle = '#fbf8f1'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.035)'; for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 1);
        g.fillStyle = e.col || '#b23a3a'; g.fillRect(0, 0, w, 160); g.fillStyle = '#fff'; g.textAlign = 'center';
        fit(g, yr ? (mo ? mo + ' ' + yr : yr) : dateL(e.date), w * .86, 70, 800); g.fillText(yr ? (mo ? mo + ' ' + yr : yr) : dateL(e.date), w / 2, 108);
        g.fillStyle = '#1e2430'; g.font = `900 ${dy ? 330 : 120}px ${FONT}`; g.fillText(dy || (yr ? '' : ''), w / 2, 500);
        g.font = `${dy ? 96 : 220}px ${EMO}`; g.fillText(e.ic || '•', w / 2, dy ? 620 : 470);
        g.fillStyle = '#1e2430'; g.font = `800 44px ${FONT}`; wrap(g, tx(e.t), w / 2, dy ? 712 : 640, w * .86, 54, 3);
        g.fillStyle = 'rgba(30,36,48,.62)'; g.font = `500 30px ${FONT}`; wrap(g, tx(e.d), w / 2, dy ? 860 : 820, w * .84, 38, dy ? 2 : 3);
        for (let x = 40; x < w; x += 36) { g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.arc(x, 172, 5, 0, 6.283); g.fill(); }
      });
      const pv = new THREE.Group(), pg = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH, 1, 8), new THREE.MeshStandardMaterial({ map: t, roughness: .9, side: THREE.DoubleSide }));
      pg.position.y = -PH / 2; pg.castShadow = true; pg.receiveShadow = true; pv.add(pg); s.add(pv);
      const hang = new THREE.Vector3(0, top, -.2 + (n - k) * .012), pile = new THREE.Vector3(13 + Math.sin(k * 2.3) * 1.2, .03 + k * .03, 1.2 + Math.cos(k * 1.7) * .8);
      return { pv, pg, hang, pile, rz: (Math.random() - .5) * .7, u: 0 };
    });
    function put(p) { const u = p.u;
      if (u < .5) { const k = ease(u / .5); p.pv.position.copy(p.hang).add(new THREE.Vector3(0, 0, k * .6)); p.pv.rotation.set(-PI * .9 * k, 0, 0); }
      else { const k = ease((u - .5) / .5); p.pv.position.lerpVectors(p.hang, p.pile, k); p.pv.position.y += Math.sin(k * PI) * 4; p.pv.rotation.set(-PI * .9 + (PI * .4) * k, 0, p.rz * k); } }
    P.forEach(put);
    const lamp = new THREE.SpotLight(0xffe2b0, 260, 60, .6, .5, 1.4); lamp.position.set(-10, 18, 10); lamp.target.position.set(0, 5, 0); s.add(lamp, lamp.target);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(1.1, .9, 2.2, 28), mat('#e9e4da', { roughness: .3 })); cup.position.set(-10, 1.1, 3); cup.castShadow = true; s.add(cup);
    const pen = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 6, 10), mat('#1b2a44', { metalness: .4, roughness: .3 })); pen.rotation.set(PI / 2, 0, .6); pen.position.set(-6, .15, 5); s.add(pen);
    function go(i, dur = 1500) {
      const ch = P.map((p, k) => (k < i ? 1 : 0) !== p.u ? k : -1).filter(k => k >= 0), lo = Math.min(...ch), hi = Math.max(...ch);
      P.forEach((p, k) => { const want = k < i ? 1 : 0; if (p.u === want) return; const a = p.u, delay = dur ? (want ? k - lo : hi - k) * 280 : 0;
        tween(dur ? 1500 : 1, q => { p.u = a + (want - a) * q; put(p); }, delay); });
      camAt(new THREE.Vector3(-2 + (i % 2 ? 1.5 : -1.5), PH * .62, 17.5), new THREE.Vector3(1.5, PH * .55, 0), dur ? 1400 : 0);
    }
    function tick(t) { lamp.intensity = 260 + Math.sin(t * 2.1) * 4; }
    return tlOut(s, go, tick, sc, { min: 6, far: 200 });
  };

  // ------------------------------------------------------------------------------------------- timeline: a museum gallery
  // a long hall with a painting for each event; the visitor walks to the next frame and a spotlight finds it
  STY.tl.gallery = sc => {
    const ev = sc.ev, n = ev.length, gap = 9.5, s = stage('#141218', 30, 110); s.background = col('#141218'); dim(s, .35, .35);
    const len = n * gap + 24, z0 = 8;
    const parq = canvasTex(512, 512, (g, w, h) => { for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 128) { const off = (y / 32) % 2 ? 64 : 0; g.fillStyle = `hsl(28, 45%, ${26 + Math.random() * 10}%)`; g.fillRect((x + off) % w, y, 126, 30); } });
    parq.wrapS = parq.wrapT = THREE.RepeatWrapping; parq.repeat.set(2, len / 7);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, len), new THREE.MeshStandardMaterial({ map: parq, roughness: .35, metalness: .1 })); fl.rotation.x = -PI / 2; fl.position.z = z0 - len / 2; fl.receiveShadow = true; s.add(fl);
    const run = new THREE.Mesh(new THREE.PlaneGeometry(4, len), mat('#6e1f2a', { roughness: 1 })); run.rotation.x = -PI / 2; run.position.set(0, .01, z0 - len / 2); s.add(run);
    [-1, 1].forEach(sd => { const w = new THREE.Mesh(new THREE.PlaneGeometry(len, 9), mat('#3b2c3e', { roughness: .95 })); w.position.set(sd * 7, 4.5, z0 - len / 2); w.rotation.y = -sd * PI / 2; w.receiveShadow = true; s.add(w);
      const dado = new THREE.Mesh(new THREE.BoxGeometry(.2, 1.6, len), mat('#2a1f2c')); dado.position.set(sd * 6.9, .8, z0 - len / 2); s.add(dado);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(.25, .12, len), mat('#c9a227', { metalness: .8, roughness: .3 })); rail.position.set(sd * 6.85, 7.6, z0 - len / 2); s.add(rail); });
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(14, len), mat('#1d1820')); ceil.rotation.x = PI / 2; ceil.position.set(0, 9, z0 - len / 2); s.add(ceil);
    for (let z = z0 - 4; z > z0 - len; z -= 6) { const l = new THREE.Mesh(new THREE.BoxGeometry(4, .08, .5), new THREE.MeshBasicMaterial({ color: 0xffe9c4 })); l.position.set(0, 8.95, z); s.add(l); }
    const goldM = mat('#c9a227', { metalness: .85, roughness: .28 });
    const F = ev.map((e, k) => {
      const sd = k % 2 ? 1 : -1, z = -k * gap, g = new THREE.Group(); g.position.set(sd * 6.75, 4.4, z); g.rotation.y = -sd * PI / 2; s.add(g);
      const t = canvasTex(600, 760, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, e.col || '#3a6ea5'); gr.addColorStop(1, '#14161c'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
        c.fillStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.arc(Math.random() * w, Math.random() * h, 20 + Math.random() * 60, 0, 6.283); c.fill(); }
        c.fillStyle = '#fff'; paintEvent(c, e, 0, 0, w, h, { ink: '#fff', dateC: '#ffe08a', descC: 'rgba(255,255,255,.78)', icY: .36, dateY: .5, titleY: .61, descY: .82 }); });
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 4.7), new THREE.MeshStandardMaterial({ map: t, roughness: .7, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .12 })); g.add(pic);
      [[0, 2.55, 4.3, .4], [0, -2.55, 4.3, .4], [2.05, 0, .4, 5.5], [-2.05, 0, .4, 5.5]].forEach(([x, y, w, h]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .3), goldM); b.position.set(x, y, .05); b.castShadow = true; g.add(b); });
      const pl = new THREE.Mesh(new THREE.BoxGeometry(1.6, .5, .08), goldM); pl.position.set(0, -3.3, .05); g.add(pl);
      return { g, pic, sd, z };
    });
    const spot = new THREE.SpotLight(0xfff0d6, 380, 30, .42, .45, 1.2); spot.castShadow = true; s.add(spot, spot.target);
    const fill = new THREE.PointLight(0xffd9a0, 30, 26); s.add(fill);
    let sx = 0;
    function go(i, dur = 1700) {
      const f = F[i], cx = -f.sd * 1.6, p = new THREE.Vector3(cx, 3.9, f.z + 6.2), tg = new THREE.Vector3(f.sd * 6.7, 4.2, f.z);
      camAt(p, tg, dur);
      const a = spot.position.clone(), b = new THREE.Vector3(f.sd * 1.2, 8.6, f.z + 1.5), at = spot.target.position.clone();
      tween(dur, k => { spot.position.lerpVectors(a, b, k); spot.target.position.lerpVectors(at, tg, k); fill.position.set(0, 6, spot.position.z + 2); });
      F.forEach((x, k) => { const e0 = x.pic.material.emissiveIntensity, e1 = k === i ? .35 : .1; tween(800, q => { x.pic.material.emissiveIntensity = e0 + (e1 - e0) * q; }); });
      sx = i;
    }
    return tlOut(s, go, null, sc, { min: 2, far: 200 });
  };

  // ------------------------------------------------------------------------------------------- timeline: a spiral tower
  STY.tl.helix = sc => {
    const ev = sc.ev, n = ev.length, s = stage('#dce7f2', 60, 220); s.background = skyTex('#8fb6dc', '#f3efe6', '#cfe0ee');
    const step = 2.6, R = 6.5, H = n * step + 6;
    const plaza = new THREE.Mesh(new THREE.CircleGeometry(34, 64), new THREE.MeshStandardMaterial({ map: grain(512, 512, '#d9cfbd', ['#bfb39c', '#e8e0cf'], 1500, 4), roughness: .9 })); plaza.rotation.x = -PI / 2; plaza.receiveShadow = true; s.add(plaza);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(30, .4, 8, 90), mat('#b9a98c')); ring.rotation.x = PI / 2; s.add(ring);
    const colm = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 2.1, H, 40), new THREE.MeshStandardMaterial({ map: marbleTex(), roughness: .35 })); colm.position.y = H / 2; colm.castShadow = true; s.add(colm);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(2.4, 3, 40), mat('#c9a227', { metalness: .8, roughness: .3 })); cap.position.y = H + 1.5; s.add(cap);
    const pos = k => { const a = k * .92 - PI / 2; return new THREE.Vector3(Math.cos(a) * R, 2 + k * step, Math.sin(a) * R); };
    const pts = []; for (let q = 0; q <= (n - 1) * 12; q++) { const k = q / 12, a = k * .92 - PI / 2; pts.push(new THREE.Vector3(Math.cos(a) * (R - .2), 1.7 + k * step, Math.sin(a) * (R - .2))); }
    const cur = new THREE.CatmullRomCurve3(pts);
    const rail = new THREE.Mesh(new THREE.TubeGeometry(cur, 400, .16, 8), mat('#a8b4c2', { metalness: .6, roughness: .3 })); s.add(rail);
    const lit = new THREE.Mesh(new THREE.TubeGeometry(cur, 400, .24, 8), new THREE.MeshStandardMaterial({ color: 0xffc95a, emissive: 0xffa31a, emissiveIntensity: 1.1 })); s.add(lit); const ln = lit.geometry.index.count; lit.geometry.setDrawRange(0, 0);
    const D = ev.map((e, k) => { const p = pos(k), c = col(e.col || '#13a58a'), g = new THREE.Group(); g.position.copy(p); s.add(g);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.7, .4, 40), new THREE.MeshStandardMaterial({ color: c, roughness: .35, metalness: .2, emissive: c, emissiveIntensity: .05 })); disc.castShadow = true; g.add(disc);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1.68, .09, 8, 48), mat('#f2e6c8', { metalness: .6, roughness: .3 })); rim.rotation.x = PI / 2; rim.position.y = .2; g.add(rim);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(R - 2.2, .25, .5), mat('#cdbfa6')); const a = k * .92 - PI / 2; arm.position.set(-Math.cos(a) * (R - 2.2) / 2 - Math.cos(a) * .4, -.1, -Math.sin(a) * (R - 2.2) / 2 - Math.sin(a) * .4); arm.rotation.y = -a; g.add(arm);
      return { g, disc, p }; });
    const Ls = tlLabels(ev, i => D[i].p.clone().add(new THREE.Vector3(0, 1.4, 0)));
    const orb = new THREE.Mesh(new THREE.SphereGeometry(.5, 24, 16), new THREE.MeshStandardMaterial({ color: 0xfff1b0, emissive: 0xffb000, emissiveIntensity: 1.4 })); s.add(orb); orb.add(glow('#ffc04a', 4, .8)); const pl = new THREE.PointLight(0xffc860, 40, 14); orb.add(pl);
    let u = 0;
    function go(i, dur = 1600) {
      const a = u, b = n > 1 ? i / (n - 1) : 0; tlMark(Ls, i);
      tween(dur, k => { u = a + (b - a) * k; orb.position.copy(cur.getPointAt(Math.min(.9999, u))).add(new THREE.Vector3(0, .7, 0)); lit.geometry.setDrawRange(0, Math.floor(ln * u / 6) * 6); });
      D.forEach((d, k) => { const e1 = k === i ? .9 : k < i ? .3 : .04; d.disc.material.emissiveIntensity = e1; const s0 = d.g.scale.x, s1 = k === i ? 1.18 : 1; tween(600, q => d.g.scale.setScalar(s0 + (s1 - s0) * q)); });
      const p = D[i].p, dir = new THREE.Vector3(p.x, 0, p.z).normalize(); camAt(p.clone().add(dir.multiplyScalar(17)).add(new THREE.Vector3(0, 4.5, 0)), new THREE.Vector3(p.x * .45, p.y + .6, p.z * .45), dur);
    }
    orb.position.copy(cur.getPointAt(0));
    return tlOut(s, go, t => { cap.rotation.y = t * .4; }, sc, { min: 5, far: 400 });
  };

  // ------------------------------------------------------------------------------------------- timeline: an unrolling scroll
  STY.tl.scroll = sc => {
    const ev = sc.ev, n = ev.length, SW = 6.2, Wt = n * SW, SH = 6.4, s = stage('#2a2018', 50, 160); s.background = skyTex('#3c2f24', '#140e0a'); dim(s, .6, 1.3);
    const tbl = new THREE.Mesh(new THREE.BoxGeometry(Wt + 40, 1, 30), new THREE.MeshStandardMaterial({ map: woodTex('#5a3a22', '#2e1b0c'), roughness: .55 })); tbl.material.map.repeat.set(3, 1); tbl.position.y = -.5; tbl.receiveShadow = true; s.add(tbl);
    const PX = 640, tex = canvasTex(Math.min(8192, PX * n), 660, (g, w, h) => {
      const sw = w / n; g.fillStyle = '#ead7aa'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 2600; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(120,80,30,.06)' : 'rgba(255,250,230,.08)'; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 2 + Math.random() * 14, 0, 6.283); g.fill(); }
      const ed = g.createLinearGradient(0, 0, 0, h); ed.addColorStop(0, 'rgba(110,70,25,.35)'); ed.addColorStop(.08, 'rgba(110,70,25,0)'); ed.addColorStop(.92, 'rgba(110,70,25,0)'); ed.addColorStop(1, 'rgba(110,70,25,.35)'); g.fillStyle = ed; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#7a4b1c'; g.lineWidth = 3; g.strokeRect(10, 14, w - 20, h - 28); g.lineWidth = 1.2; g.strokeRect(20, 24, w - 40, h - 48);
      ev.forEach((e, k) => { const x = k * sw; if (k) { g.strokeStyle = 'rgba(122,75,28,.6)'; g.setLineDash([6, 8]); g.beginPath(); g.moveTo(x, 50); g.lineTo(x, h - 50); g.stroke(); g.setLineDash([]); }
        g.fillStyle = '#7a1f12'; g.beginPath(); g.arc(x + sw / 2, 70, 26, 0, 6.283); g.fill(); g.fillStyle = '#ead7aa'; g.font = `800 26px ${SERIF}`; g.textAlign = 'center'; g.fillText(String(k + 1), x + sw / 2, 79);
        g.fillStyle = '#3b2412'; paintEvent(g, e, x, 30, sw, h - 40, { ink: '#3b2412', dateC: '#7a1f12', fam: SERIF, icY: .3, dateY: .45, titleY: .56, descY: .78 }); });
    });
    tex.wrapS = THREE.ClampToEdgeWrapping;
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(1, SH), new THREE.MeshStandardMaterial({ map: tex, roughness: .95, side: THREE.DoubleSide })); strip.rotation.x = -PI / 2; strip.position.y = .55; strip.receiveShadow = true; s.add(strip);
    const x0 = -Wt / 2;
    function roller(c) { const g = new THREE.Group(), r = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, SH + .3, 24), mat('#d9c18e', { roughness: .8 }));
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, SH + 2.4, 12), mat(c, { roughness: .4 })); g.add(r, rod);
      [-1, 1].forEach(sd => { const k = new THREE.Mesh(new THREE.SphereGeometry(.42, 16, 12), mat(c, { roughness: .35, metalness: .2 })); k.position.y = sd * (SH / 2 + 1.25); g.add(k); });
      g.rotation.x = PI / 2; g.position.y = .6; g.children.forEach(m => { m.castShadow = true; }); s.add(g); return g; }
    const left = roller('#5a2e12'), right = roller('#5a2e12'); left.position.x = x0 - .5;
    const ink = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1.1, 1.6, 20), mat('#1c2330', { roughness: .2, metalness: .3 })); ink.position.set(x0 - 4, .8, -SH / 2 - 2); s.add(ink);
    const quill = new THREE.Mesh(new THREE.ConeGeometry(.35, 6, 8), mat('#f2efe8', { roughness: .8 })); quill.position.set(x0 - 3.6, 3, -SH / 2 - 2); quill.rotation.z = -.35; s.add(quill);
    const candle = new THREE.Mesh(new THREE.CylinderGeometry(.5, .55, 3, 16), mat('#efe3c8')); candle.position.set(x0 - 5, 1.5, SH / 2 + 3); s.add(candle);
    const flame = glow('#ffb347', 2.2, .9); flame.position.set(x0 - 5, 3.4, SH / 2 + 3); s.add(flame); const cl = new THREE.PointLight(0xffb347, 60, 26); cl.position.copy(flame.position); s.add(cl);
    let rev = 0;
    function put() { const w = Math.max(.001, rev) * Wt; strip.scale.x = w; strip.position.x = x0 + w / 2; tex.repeat.x = Math.max(.001, rev); tex.offset.x = 0; right.position.x = x0 + w + .5; right.children[0].rotation.y = -w / .55; }
    function go(i, dur = 1800) {
      const a = rev, b = (i + 1) / n; tween(dur, k => { rev = a + (b - a) * k; put(); });
      const cx = x0 + (i + .5) * SW; camAt(new THREE.Vector3(cx, 11.5, 8.8), new THREE.Vector3(cx, .4, -.3), dur);
    }
    put();
    return tlOut(s, go, t => { flame.scale.setScalar(2.2 + Math.sin(t * 13) * .12); cl.intensity = 60 + Math.sin(t * 17) * 6; }, sc, { min: 4, far: 300 });
  };

  // ------------------------------------------------------------------------------------------- timeline: stepping stones over water
  STY.tl.stones = sc => {
    const ev = sc.ev, n = ev.length, gap = 7.5, s = stage('#bcdde6', 60, 200); s.background = skyTex('#7fb2d6', '#e6f1ec');
    const pts = ev.map((e, k) => new THREE.Vector3(k * gap - (n - 1) * gap / 2, 0, Math.sin(k * .85) * 4));
    const wg = new THREE.PlaneGeometry(220, 120, 70, 40); wg.rotateX(-PI / 2); const wp = wg.attributes.position, w0 = wp.array.slice();
    const water = new THREE.Mesh(wg, new THREE.MeshStandardMaterial({ color: 0x2f7d9a, roughness: .12, metalness: .35, transparent: true, opacity: .93 })); water.position.y = -.4; s.add(water);
    const bed = new THREE.Mesh(new THREE.PlaneGeometry(220, 120), mat('#2c4b40')); bed.rotation.x = -PI / 2; bed.position.y = -3; s.add(bed);
    [-1, 1].forEach(sd => { const sh = new THREE.Mesh(new THREE.SphereGeometry(16, 40, 20, 0, 6.283, 0, PI / 2), mat('#6f9a4e', { roughness: 1 })); sh.scale.set(1, .18, 1.5); sh.position.set(sd * ((n - 1) * gap / 2 + 16), -.6, 0); sh.receiveShadow = true; s.add(sh); });
    const S = ev.map((e, k) => { const g0 = new THREE.DodecahedronGeometry(2, 1), p = g0.attributes.position; for (let j = 0; j < p.count; j++) { const f = 1 + (Math.sin(j * 12.9898 + k) * 43758.5453 % 1) * .12; p.setXYZ(j, p.getX(j) * f, p.getY(j) * f, p.getZ(j) * f); } g0.computeVertexNormals();
      const m = new THREE.Mesh(g0, mat('#8d8a80', { roughness: .95 })); m.scale.set(1, .38, 1); m.position.copy(pts[k]).add(new THREE.Vector3(0, -.1, 0)); m.castShadow = m.receiveShadow = true; s.add(m);
      const moss = new THREE.Mesh(new THREE.CircleGeometry(1.3, 24), new THREE.MeshStandardMaterial({ color: col(e.col || '#13a58a'), roughness: .6, emissive: col(e.col || '#13a58a'), emissiveIntensity: .05 })); moss.rotation.x = -PI / 2; moss.position.copy(pts[k]).add(new THREE.Vector3(0, .68, 0)); s.add(moss);
      return { m, moss }; });
    const reed = new THREE.InstancedMesh(new THREE.CylinderGeometry(.04, .07, 2.6, 5), mat('#5e7f3a'), 220), pad = new THREE.InstancedMesh(new THREE.CircleGeometry(.8, 14), mat('#4f8a3a', { side: THREE.DoubleSide }), 60), M = new THREE.Matrix4(), Q = new THREE.Quaternion();
    for (let k = 0; k < 220; k++) { const b = pts[k % n], x = b.x + (Math.random() - .5) * 12, z = b.z + (Math.random() > .5 ? 1 : -1) * (5 + Math.random() * 9); Q.setFromEuler(new THREE.Euler((Math.random() - .5) * .3, 0, (Math.random() - .5) * .3)); M.compose(new THREE.Vector3(x, .6, z), Q, new THREE.Vector3(1, .6 + Math.random() * .8, 1)); reed.setMatrixAt(k, M); }
    for (let k = 0; k < 60; k++) { const x = (Math.random() - .5) * (n * gap + 10), z = (Math.random() - .5) * 30; if (Math.abs(z) < 3) continue; Q.setFromEuler(new THREE.Euler(-PI / 2, 0, Math.random() * 6)); M.compose(new THREE.Vector3(x, -.3, z), Q, new THREE.Vector3(1, 1, 1)); pad.setMatrixAt(k, M); }
    s.add(reed, pad);
    const Ls = tlLabels(ev, i => pts[i].clone().add(new THREE.Vector3(0, 3.4, 0)));
    const lan = new THREE.Group(), core = new THREE.Mesh(new THREE.SphereGeometry(.42, 20, 14), new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xffc04a, emissiveIntensity: 1.5 })); lan.add(core, glow('#ffcf6a', 4.5, .8)); const ll = new THREE.PointLight(0xffc860, 50, 16); lan.add(ll); s.add(lan);
    let at = 0; lan.position.copy(pts[0]).add(new THREE.Vector3(0, 1.6, 0));
    function go(i, dur = 1500) {
      const a = at, b = i; at = i; tlMark(Ls, i);
      tween(dur, k => { const f = a + (b - a) * k, j = Math.min(n - 2, Math.floor(f)), q = f - j, p = pts[j].clone().lerp(pts[Math.min(n - 1, j + 1)], q); p.y = 1.6 + Math.abs(Math.sin(q * PI)) * 2.6 * (a === b ? 0 : 1); lan.position.copy(p); });
      S.forEach((x, k) => { x.moss.material.emissiveIntensity = k === i ? 1 : k < i ? .3 : .04; });
      const p = pts[i]; camAt(new THREE.Vector3(p.x - 5, 9, p.z + 18), new THREE.Vector3(p.x + 2, .8, p.z), dur);
    }
    function tick(t) { for (let j = 0; j < wp.count; j++) { const x = w0[j * 3], z = w0[j * 3 + 2]; wp.array[j * 3 + 1] = Math.sin(x * .35 + t * 1.4) * .12 + Math.cos(z * .4 + t * 1.1) * .1; } wp.needsUpdate = true; wg.computeVertexNormals(); core.scale.setScalar(1 + Math.sin(t * 5) * .06); }
    return tlOut(s, go, tick, sc, { min: 5, far: 300 });
  };

  // ------------------------------------------------------------------------------------------- timeline: a railway with stations
  STY.tl.train = sc => {
    const ev = sc.ev, n = ev.length, gap = 15, s = stage('#cfe3ea', 70, 240); s.background = skyTex('#86b9dd', '#eef3e6');
    const st = ev.map((e, k) => new THREE.Vector3(k * gap, 0, Math.sin(k * .7) * 7));
    const path = new THREE.CatmullRomCurve3([st[0].clone().add(new THREE.Vector3(-gap, 0, 0)), ...st, st[n - 1].clone().add(new THREE.Vector3(gap, 0, 0))]);
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(600, 300), new THREE.MeshStandardMaterial({ map: grain(512, 512, '#8fb26a', ['#7da35a', '#a3c27a', '#6f9450'], 2400, 5), roughness: 1 })); gr.material.map.wrapS = gr.material.map.wrapT = THREE.RepeatWrapping; gr.material.map.repeat.set(12, 6); gr.rotation.x = -PI / 2; gr.position.x = n * gap / 2; gr.receiveShadow = true; s.add(gr);
    const bal = new THREE.Mesh(ribbon(path, 3.4, 400), mat('#9a8f80', { roughness: 1 })); bal.position.y = .03; bal.receiveShadow = true; s.add(bal);
    const L = path.getLength(), ns = Math.floor(L / 1.1), sl = new THREE.InstancedMesh(new THREE.BoxGeometry(.5, .18, 2.8), mat('#5a4030'), ns), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
    for (let k = 0; k < ns; k++) { const u = k / ns, p = path.getPointAt(u), d = path.getTangentAt(u); Q.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(d.x, 0, d.z).normalize()); M.compose(p.clone().setY(.12), Q, new THREE.Vector3(1, 1, 1)); sl.setMatrixAt(k, M); } sl.receiveShadow = true; s.add(sl);
    const off = sd => { const pp = []; for (let k = 0; k <= 300; k++) { const u = k / 300, p = path.getPointAt(u), d = path.getTangentAt(u), nr = new THREE.Vector3().crossVectors(d, up).normalize(); pp.push(p.clone().add(nr.multiplyScalar(sd * .72)).setY(.3)); } return new THREE.CatmullRomCurve3(pp); };
    [-1, 1].forEach(sd => { const r = new THREE.Mesh(new THREE.TubeGeometry(off(sd), 600, .08, 6), mat('#c7ccd2', { metalness: .9, roughness: .25 })); s.add(r); });
    const U = k => (k + 1) / (n + 1);
    const SN = ev.map((e, k) => { const u = U(k), p = path.getPointAt(u), d = path.getTangentAt(u), nr = new THREE.Vector3().crossVectors(d, up).normalize(), g = new THREE.Group(); g.position.copy(p.clone().add(nr.clone().multiplyScalar(4.2))); g.rotation.y = Math.atan2(-d.z, d.x); s.add(g);
      const pf = new THREE.Mesh(new THREE.BoxGeometry(8, .7, 2.6), mat('#c9c2b4')); pf.position.y = .35; pf.receiveShadow = pf.castShadow = true; g.add(pf);
      const hs = new THREE.Mesh(new THREE.BoxGeometry(4, 2.6, 2.4), mat('#efe6d2')); hs.position.set(0, 2, 1.8); hs.castShadow = true; g.add(hs);
      const rf = new THREE.Mesh(new THREE.CylinderGeometry(0, 2.2, 1.4, 4, 1), mat(e.col || '#b23a3a')); rf.rotation.y = PI / 4; rf.scale.set(1.45, 1, .85); rf.position.set(0, 4, 1.8); rf.castShadow = true; g.add(rf);
      const sign = canvasTex(512, 160, (c, w, h) => { c.fillStyle = '#1f3b5c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#fff'; c.textAlign = 'center'; fit(c, dateL(e.date), w * .86, 84, 800); c.fillText(dateL(e.date), w / 2, 108); });
      const sb = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1), new THREE.MeshBasicMaterial({ map: sign })); sb.position.set(-2.8, 2.4, .2); g.add(sb); const sb2 = sb.clone(); sb2.rotation.y = PI; g.add(sb2);
      [-4.1, -1.5].forEach(x => { const po = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 2.2, 6), mat('#333')); po.position.set(x, 1.6, .2); g.add(po); });
      return { g, p, top: g.position.clone().add(new THREE.Vector3(0, 6, 0)) }; });
    const Ls = tlLabels(ev, i => SN[i].top);
    for (let k = 0; k < 140; k++) { const x = (Math.random() - .1) * n * gap * 1.3, z = (Math.random() > .5 ? 1 : -1) * (13 + Math.random() * 50), tr = new THREE.Group();
      const tk = new THREE.Mesh(new THREE.CylinderGeometry(.18, .25, 1.6, 6), mat('#6b4a2f')); tk.position.y = .8; const cr = new THREE.Mesh(k % 3 ? new THREE.ConeGeometry(1.3, 3.4, 8) : new THREE.SphereGeometry(1.4, 10, 8), mat(k % 3 ? '#3f6b35' : '#5d8a3c')); cr.position.y = k % 3 ? 3 : 2.6; cr.castShadow = true; tr.add(tk, cr); tr.position.set(x, 0, z); tr.scale.setScalar(.8 + Math.random() * .8); s.add(tr); }
    for (let k = 0; k < 7; k++) { const h = new THREE.Mesh(new THREE.ConeGeometry(18 + Math.random() * 14, 10 + Math.random() * 10, 7), mat('#8aa6a0', { roughness: 1 })); h.position.set(k * n * gap / 6, 0, -95 - Math.random() * 20); s.add(h); }
    // the train: an engine and two coaches that follow it along the track
    const red = mat('#b23a3a', { roughness: .45, metalness: .2 }), dark = mat('#26292e', { roughness: .5, metalness: .4 }), gold = mat('#c9a227', { metalness: .8, roughness: .3 });
    function car(engine) { const g = new THREE.Group();
      if (engine) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, 3.4, 20), dark); b.rotation.z = PI / 2; b.position.set(.6, 1.6, 0); g.add(b);
        const cab = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.2, 1.9), red); cab.position.set(-1.6, 1.9, 0); g.add(cab); const rf = new THREE.Mesh(new THREE.BoxGeometry(2.2, .2, 2.3), dark); rf.position.set(-1.6, 3.1, 0); g.add(rf);
        const ch = new THREE.Mesh(new THREE.CylinderGeometry(.25, .35, 1.1, 12), dark); ch.position.set(1.7, 2.8, 0); g.add(ch); g.userData.ch = ch; const bnd = new THREE.Mesh(new THREE.TorusGeometry(.92, .06, 6, 24), gold); bnd.rotation.y = PI / 2; bnd.position.set(1.2, 1.6, 0); g.add(bnd); }
      else { const b = new THREE.Mesh(new RoundedBoxGeometry(3.6, 1.8, 1.9, 2, .15), red); b.position.y = 1.7; g.add(b); const rf = new THREE.Mesh(new THREE.BoxGeometry(3.8, .18, 2.1), dark); rf.position.y = 2.7; g.add(rf);
        const win = new THREE.Mesh(new THREE.BoxGeometry(3, .55, 1.95), new THREE.MeshStandardMaterial({ color: 0xfff2c0, emissive: 0xffd27a, emissiveIntensity: .4 })); win.position.y = 2; g.add(win); }
      const base = new THREE.Mesh(new THREE.BoxGeometry(3.8, .35, 1.7), dark); base.position.y = .75; g.add(base);
      [-1.2, 0, 1.2].forEach(x => [-.8, .8].forEach(z => { const w = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .18, 16), dark); w.rotation.x = PI / 2; w.position.set(x, .5, z); g.add(w); }));
      g.traverse(m => { if (m.isMesh) m.castShadow = true; }); s.add(g); return g; }
    const cars = [car(true), car(false), car(false)], dl = 4.3 / L;
    const puffs = []; for (let k = 0; k < 18; k++) { const p = glow('#ffffff', 1, 0); p.material.blending = THREE.NormalBlending; p.material.color.set('#e8e8e8'); s.add(p); puffs.push({ p, t: -1 }); }
    let u = U(0), moving = false;
    function put() { cars.forEach((c, k) => { const q = clamp(u - k * dl, .001, .999), p = path.getPointAt(q), d = path.getTangentAt(q); c.position.copy(p).setY(.18); c.rotation.y = Math.atan2(-d.z, d.x); }); }
    function go(i, dur = 2200) { const a = u, b = U(i); tlMark(Ls, i); moving = a !== b; tween(dur, k => { u = a + (b - a) * k; put(); }, 0, () => { moving = false; });
      const p = path.getPointAt(b), d = path.getTangentAt(b), nr = new THREE.Vector3().crossVectors(d, up).normalize(); camAt(p.clone().add(nr.multiplyScalar(-21)).add(new THREE.Vector3(-4, 10, 0)), p.clone().add(new THREE.Vector3(0, 2.2, 0)).add(new THREE.Vector3().crossVectors(d, up).normalize().multiplyScalar(2)), dur); }
    let pk = 0;
    function tick(t, dt) { const ch = cars[0].userData.ch, wp = ch.getWorldPosition(new THREE.Vector3());
      if (moving && Math.random() < .5) { const q = puffs[pk++ % puffs.length]; q.t = 0; q.p.position.copy(wp).add(new THREE.Vector3(0, .6, 0)); }
      puffs.forEach(q => { if (q.t < 0) return; q.t += dt || .016; q.p.position.y += (dt || .016) * 1.6; q.p.scale.setScalar(.8 + q.t * 2.4); q.p.material.opacity = Math.max(0, .55 - q.t * .3); if (q.t > 2) { q.t = -1; q.p.material.opacity = 0; } }); }
    put();
    return tlOut(s, go, tick, sc, { min: 6, far: 500 });
  };

  // ------------------------------------------------------------------------------------------- timeline: layers of the earth
  // the oldest event lies deepest, as an archaeologist digs: each step draws the next layer out of the cut
  STY.tl.strata = sc => {
    const ev = sc.ev, n = ev.length, LH = 1.9, W = 28, D = 12, s = stage('#d9e6ee', 60, 220); s.background = skyTex('#7ea8cc', '#f0eadf');
    const earth = ['#5b4636', '#6e553f', '#7d6348', '#8a6f4f', '#94795a', '#9c8463', '#a68d6b', '#ae9775', '#b6a07f', '#bfa989', '#c7b394'];
    const Y = k => k * LH + LH / 2;
    const Ly = ev.map((e, k) => { const c = earth[Math.round(k * (earth.length - 1) / Math.max(1, n - 1))], t = grain(512, 128, c, ['#3a2a1e', '#d8c7a6', '#6b5a48', '#e7d9bb'], 700, k % 3 ? 3 : 6);
      const m = new THREE.Mesh(new THREE.BoxGeometry(W, LH, D), new THREE.MeshStandardMaterial({ map: t, roughness: .95, emissive: col(e.col || '#c9a227'), emissiveIntensity: 0 })); m.position.y = Y(k); m.castShadow = m.receiveShadow = true; s.add(m);
      const band = new THREE.Mesh(new THREE.BoxGeometry(W + .02, .07, D + .02), mat(e.col || '#c9a227', { emissive: col(e.col || '#c9a227'), emissiveIntensity: .25 })); band.position.y = Y(k) + LH / 2 - .04; s.add(band);
      return { m, band, z: 0 }; });
    const top = n * LH, grass = new THREE.Mesh(new THREE.BoxGeometry(W, .45, D), mat('#6f9a4e', { roughness: 1 })); grass.position.y = top + .22; s.add(grass);
    const tufts = new THREE.InstancedMesh(new THREE.ConeGeometry(.18, .9, 5), mat('#5c8a3c'), 300), M = new THREE.Matrix4();
    for (let k = 0; k < 300; k++) { M.compose(new THREE.Vector3((Math.random() - .5) * W, top + .8, (Math.random() - .5) * D), new THREE.Quaternion(), new THREE.Vector3(1, .6 + Math.random(), 1)); tufts.setMatrixAt(k, M); } s.add(tufts);
    const field = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), mat('#9cb878', { roughness: 1 })); field.rotation.x = -PI / 2; field.position.y = top + .02; field.position.z = -D / 2 - 150; s.add(field);
    const shovel = new THREE.Group(), hd = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.5, .1), mat('#8d949c', { metalness: .9, roughness: .3 })), hn = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 4, 8), mat('#7a5230')); hn.position.y = 2.7; shovel.add(hd, hn); shovel.position.set(W / 2 + 2, top + .8, 2); shovel.rotation.z = -.25; s.add(shovel);
    const Ls = tlLabels(ev, i => new THREE.Vector3((i % 2 ? 1 : -1) * W * .28, Y(i) + .6, D / 2 + Ly[i].z + .3));
    const lamp = new THREE.SpotLight(0xfff0d6, 300, 60, .5, .5, 1.3); s.add(lamp, lamp.target);
    function go(i, dur = 1600) { tlMark(Ls, i);
      Ly.forEach((l, k) => { const z0 = l.z, z1 = k === i ? 3 : 0, e0 = l.m.material.emissiveIntensity, e1 = k === i ? .18 : 0; tween(dur * .8, q => { l.z = z0 + (z1 - z0) * q; l.m.position.z = l.z; l.band.position.z = l.z; l.m.material.emissiveIntensity = e0 + (e1 - e0) * q; }, k === i ? dur * .25 : 0); });
      const y = Y(i); camAt(new THREE.Vector3(W * .12, y + 3.2, 24), new THREE.Vector3(0, y, 0), dur);
      lamp.position.set(-6, y + 10, 18); lamp.target.position.set(0, y, 3);
    }
    return tlOut(s, go, null, sc, { min: 6, far: 400 });
  };

  // ------------------------------------------------------------------------------------------- timeline: a colonnade that rises
  // each event raises its column; the current one is crowned with light
  STY.tl.pillars = sc => {
    const ev = sc.ev, n = ev.length, gap = 6.2, s = stage('#f0d9c4', 60, 220); s.background = skyTex('#5f7fb3', '#f7c99a', '#e8b8a8'); s.userData.sun.position.set(-40, 30, 30); s.userData.sun.color.set('#ffd2a1');
    const tiles = canvasTex(512, 512, (g, w, h) => { for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { g.fillStyle = `hsl(36, 22%, ${70 + Math.random() * 10}%)`; g.fillRect(x + 1, y + 1, 62, 62); } }); tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(20, 12);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(400, 240), new THREE.MeshStandardMaterial({ map: tiles, roughness: .8 })); pl.rotation.x = -PI / 2; pl.receiveShadow = true; s.add(pl);
    const W = n * gap + 4; [0, 1, 2].forEach(k => { const st = new THREE.Mesh(new THREE.BoxGeometry(W + 3 - k * 1.2, .45, 7 - k * 1.2), mat('#e9dfcc', { roughness: .7 })); st.position.y = .22 + k * .45; st.receiveShadow = st.castShadow = true; s.add(st); });
    const marble = new THREE.MeshStandardMaterial({ map: marbleTex(), roughness: .35 }), y0 = 1.35;
    const C = ev.map((e, k) => { const g = new THREE.Group(), x = k * gap - (n - 1) * gap / 2; g.position.set(x, y0, 0); s.add(g);
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, .5, 2.4), marble), shaft = new THREE.Mesh(new THREE.CylinderGeometry(.82, .95, 7.4, 20), marble), ring = new THREE.Mesh(new THREE.TorusGeometry(.95, .12, 8, 24), marble);
      base.position.y = .25; shaft.position.y = 4.2; ring.rotation.x = PI / 2; ring.position.y = .6;
      const capc = new THREE.Mesh(new THREE.CylinderGeometry(1.25, .9, .7, 20), new THREE.MeshStandardMaterial({ color: col(e.col || '#c9a227'), roughness: .35, metalness: .4, emissive: col(e.col || '#c9a227'), emissiveIntensity: 0 })); capc.position.y = 8.25;
      const abac = new THREE.Mesh(new THREE.BoxGeometry(2.6, .4, 2.6), marble); abac.position.y = 8.8; [base, shaft, ring, capc, abac].forEach(m => { m.castShadow = m.receiveShadow = true; g.add(m); });
      const halo = glow(e.col || '#ffd27a', 6, 0); halo.position.y = 9.6; g.add(halo); g.scale.y = .02;
      return { g, capc, halo, x, h: 0 }; });
    const Ls = tlLabels(ev, i => new THREE.Vector3(C[i].x, y0 + 9.4 * Math.max(.05, C[i].h) + .8, 0));
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(W, .9, 2.8), marble); lintel.position.y = y0 + 9.45; lintel.castShadow = true; lintel.visible = false; s.add(lintel);
    function go(i, dur = 1600) { tlMark(Ls, i);
      C.forEach((c, k) => { const h0 = c.h, h1 = k <= i ? 1 : 0; if (h0 !== h1) tween(1400, q => { c.h = h0 + (h1 - h0) * q; c.g.scale.y = Math.max(.02, c.h); }, h1 ? (k - Math.max(0, i - 1)) * 200 : 0);
        c.capc.material.emissiveIntensity = k === i ? .8 : 0; const a0 = c.halo.material.opacity, a1 = k === i ? .9 : 0; tween(800, q => { c.halo.material.opacity = a0 + (a1 - a0) * q; }); });
      lintel.visible = i === n - 1; if (lintel.visible) { lintel.scale.x = .01; tween(1200, q => { lintel.scale.x = Math.max(.01, q); }, 900); }
      const x = C[i].x; camAt(new THREE.Vector3(x - 7, 7.5, 19), new THREE.Vector3(x + 1, 5, 0), dur);
    }
    return tlOut(s, go, t => { C.forEach(c => { c.halo.scale.setScalar(6 + Math.sin(t * 2.4) * .5); }); }, sc, { min: 5, far: 400 });
  };

  // =============================================================================================== DIAGRAM STYLES
  // shared: the step's lit nodes, a node's position, and the node with the most links (the hub)
  const onAt = (sc, i) => new Set((sc.st[i] || {}).on || []);
  const hubOf = sc => { const d = {}; sc.links.forEach(([a, b]) => { d[a] = (d[a] || 0) + 1; d[b] = (d[b] || 0) + 1; }); return sc.nodes.slice().sort((p, q) => (d[q.id] || 0) - (d[p.id] || 0))[0]; };
  const ndHTML = nd => `<span class="ic">${esc(nd.ic || '')}</span><b>${esc(tx(nd.t))}</b>`;
  const schOut = (s, go, tick, sc, x = {}) => Object.assign({ s, go, tick, n: sc.st.length, flat: i => schSVG(sc, i), min: 5, far: 400 }, x);
  function fitCam(ctr, rx, ry, k = 1.2, tilt = .18) { const t = Math.tan(cam.fov * PI / 360), d = Math.max(ry / t, rx / (t * cam.aspect)) * k + 4; return [new THREE.Vector3(ctr.x + d * .08, ctr.y + d * tilt, ctr.z + d), ctr]; }

  // ------------------------------------------------------------------------------------------- diagram: planets round a sun
  STY.sch.orbit = sc => {
    const s = stage('#050812', 0, 0); s.fog = null; s.background = col('#050812'); dim(s, .25, .8); stars(s);
    const hub = hubOf(sc), sats = sc.nodes.filter(n => n !== hub), sys = new THREE.Group(); sys.rotation.x = .42; s.add(sys);
    const hc = col(hub.col || '#f4a261'), sun = new THREE.Mesh(new THREE.SphereGeometry(2.3, 48, 32), new THREE.MeshStandardMaterial({ color: hc, emissive: hc, emissiveIntensity: .25, roughness: .4 })); sys.add(sun);
    const cor = glow(hub.col || '#ffb347', 11, 0); sys.add(cor); const sl = new THREE.PointLight(0xffe2b0, 300, 60); sys.add(sl);
    const HL = lab(ndHTML(hub), () => sun.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, -3.4, 0)), 'nd dk'); HL.a = .5;
    const P = sats.map((nd, j) => { const r = 6.5 + (j % 2) * 3.4 + Math.floor(j / 6) * 2, a0 = j / sats.length * PI * 2, c = col(nd.col || '#13a58a');
      const orbit = new THREE.Mesh(new THREE.TorusGeometry(r, .025, 6, 160), new THREE.MeshBasicMaterial({ color: 0x3b4d70, transparent: true, opacity: .55 })); orbit.rotation.x = PI / 2; sys.add(orbit);
      const pl = new THREE.Mesh(new THREE.SphereGeometry(.95, 32, 20), new THREE.MeshStandardMaterial({ color: 0x5a6070, roughness: .5, metalness: .1, emissive: c, emissiveIntensity: 0 })); sys.add(pl);
      let rg = null; if (j % 3 === 1) { rg = new THREE.Mesh(new THREE.RingGeometry(1.3, 1.9, 40), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .0, side: THREE.DoubleSide })); rg.rotation.x = PI / 2.4; pl.add(rg); }
      const halo = glow(nd.col || '#13a58a', 4.2, 0); pl.add(halo);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1, 6, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); sys.add(beam);
      const dots = [0, 1, 2].map(() => { const d = glow('#ffffff', .7, 0); sys.add(d); return d; });
      const L = lab(ndHTML(nd), () => pl.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 1.7, 0)), 'nd dk'); L.a = .35;
      return { nd, r, a: a0, w: .16 / Math.sqrt(r / 6), pl, rg, halo, beam, dots, L, c, on: false, k: 0, orbit }; });
    function go(i, dur = 1400) { const on = onAt(sc, i);
      const hOn = on.has(hub.id); tween(900, q => { cor.material.opacity = hOn ? .85 * q + cor.material.opacity * (1 - q) : cor.material.opacity * (1 - q); sun.material.emissiveIntensity = hOn ? .25 + .75 * q : .25; }); HL.a = hOn ? 1 : .5; HL.e.classList.toggle('on', hOn);
      P.forEach(p => { const want = on.has(p.nd.id); if (want === p.on) return; p.on = want; const k0 = p.k; tween(1100, q => { p.k = k0 + ((want ? 1 : 0) - k0) * q; p.pl.material.color.lerpColors(col('#5a6070'), p.c, p.k); p.pl.material.emissiveIntensity = .45 * p.k; p.halo.material.opacity = .8 * p.k; if (p.rg) p.rg.material.opacity = .55 * p.k; p.beam.material.opacity = .55 * p.k; p.dots.forEach(d => d.material.opacity = p.k); p.orbit.material.color.lerpColors(col('#3b4d70'), p.c, p.k * .7); p.pl.scale.setScalar(.75 + .25 * p.k + Math.sin(q * PI) * .25 * (want ? 1 : 0)); p.L.a = .35 + .65 * p.k; }); p.L.e.classList.toggle('on', want); });
      if (i === 0 || dur === 0) { const [cp, ct] = fitCam(new THREE.Vector3(), 15, 9, 1.15, .55); camAt(cp, ct, dur); }
    }
    const V0 = new THREE.Vector3(), V1 = new THREE.Vector3(), Y1 = new THREE.Vector3(0, 1, 0);
    function tick(t, dt) { sun.rotation.y = t * .15; cor.scale.setScalar(11 + Math.sin(t * 1.7) * .6);
      P.forEach((p, j) => { p.a += p.w * (dt || .016) * (p.on ? 1 : .35); p.pl.position.set(Math.cos(p.a) * p.r, 0, Math.sin(p.a) * p.r); p.pl.rotation.y = t * .6;
        V0.set(0, 0, 0); V1.copy(p.pl.position); const len = V1.length(); p.beam.position.copy(V1).multiplyScalar(.5); p.beam.scale.set(1, len - 3.2, 1); p.beam.quaternion.setFromUnitVectors(Y1, V1.clone().normalize());
        p.dots.forEach((d, k) => { const f = (t * .5 + k / 3 + j * .17) % 1; d.position.copy(V1).multiplyScalar(.12 + f * .76); }); }); }
    return schOut(s, go, tick, sc, { dark: true, min: 8, far: 400 });
  };

  // ------------------------------------------------------------------------------------------- diagram: a bridge between two countries
  // the two most-linked nodes are the towers; the others are the spans laid one by one between them
  const FLAGS = {
    uz: (g, w, h) => { g.fillStyle = '#1eb5e6'; g.fillRect(0, 0, w, h / 3); g.fillStyle = '#fff'; g.fillRect(0, h / 3, w, h / 3); g.fillStyle = '#1eb53a'; g.fillRect(0, 2 * h / 3, w, h / 3); g.fillStyle = '#ce1126'; g.fillRect(0, h / 3 - h * .02, w, h * .02); g.fillRect(0, 2 * h / 3, w, h * .02);
      g.fillStyle = '#fff'; g.beginPath(); g.arc(w * .14, h * .165, h * .11, 0, 6.283); g.fill(); g.fillStyle = '#1eb5e6'; g.beginPath(); g.arc(w * .165, h * .165, h * .1, 0, 6.283); g.fill();
      g.fillStyle = '#fff'; const st = [[3, 0], [4, 0], [5, 0], [2, 1], [3, 1], [4, 1], [5, 1], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2]]; st.forEach(([c, r]) => { const x = w * (.245 + c * .045), y = h * (.07 + r * .085); g.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? h * .012 : h * .03, a = -PI / 2 + k * PI / 5; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.fill(); }); },
    ru: (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h / 3); g.fillStyle = '#0039a6'; g.fillRect(0, h / 3, w, h / 3); g.fillStyle = '#d52b1e'; g.fillRect(0, 2 * h / 3, w, h / 3); },
  };
  STY.sch.bridge = sc => {
    const s = stage('#dbe8f1', 80, 260); s.background = skyTex('#7fb0d8', '#f4efe2');
    const deg = {}; sc.links.forEach(([a, b]) => { deg[a] = (deg[a] || 0) + 1; deg[b] = (deg[b] || 0) + 1; });
    const ends = sc.nodes.slice().sort((p, q) => (deg[q.id] || 0) - (deg[p.id] || 0)).slice(0, 2).sort((p, q) => p.x - q.x), spans = sc.nodes.filter(n => !ends.includes(n)).sort((p, q) => q.y - p.y);
    const SP = 32, m = spans.length, sw = SP / m, DY = 7;
    const wg = new THREE.PlaneGeometry(300, 120, 60, 30); wg.rotateX(-PI / 2); const wp = wg.attributes.position, w0 = wp.array.slice();
    const water = new THREE.Mesh(wg, new THREE.MeshStandardMaterial({ color: 0x3b84a8, roughness: .15, metalness: .3 })); water.position.y = -1; s.add(water);
    [-1, 1].forEach(sd => { const bank = new THREE.Mesh(new THREE.BoxGeometry(60, 8, 120), mat('#7d9a55', { roughness: 1 })); bank.position.set(sd * (SP / 2 + 30 - 2), 2.5, 0); bank.receiveShadow = true; s.add(bank);
      const rd = new THREE.Mesh(new THREE.BoxGeometry(60, .3, 5), mat('#5d6168')); rd.position.set(sd * (SP / 2 + 30 - 2), 6.62, 0); s.add(rd); });
    const T = ends.map((nd, k) => { const sd = k ? 1 : -1, x = sd * SP / 2, g = new THREE.Group(); g.position.set(x, 0, 0); s.add(g); const c = col(nd.col || '#13a58a');
      [-1.9, 1.9].forEach(z => { const leg = new THREE.Mesh(new THREE.BoxGeometry(1.5, 22, 1.5), mat('#e9e4d8', { roughness: .6 })); leg.position.set(0, 11, z); leg.castShadow = true; g.add(leg); });
      [9, 20].forEach(y => { const cb = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 5.3), new THREE.MeshStandardMaterial({ color: c, roughness: .4, emissive: c, emissiveIntensity: 0 })); cb.position.y = y; g.add(cb); g.userData.cb = (g.userData.cb || []).concat(cb); });
      const f = FLAGS[nd.id]; if (f) { const fl = new THREE.Mesh(new THREE.PlaneGeometry(4, 2, 12, 4), new THREE.MeshStandardMaterial({ map: canvasTex(400, 200, f), side: THREE.DoubleSide, roughness: .7 })); fl.position.set(2, 24.5, 0); fl.userData.p0 = fl.geometry.attributes.position.array.slice(); g.add(fl); g.userData.fl = fl;
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 4, 6), mat('#888')); pole.position.y = 23.5; g.add(pole); }
      const L = lab(ndHTML(nd), new THREE.Vector3(x, 27.5, 0), 'nd'); L.a = .5;
      return { nd, g, L, x, on: false }; });
    const deckM = mat('#5f6670', { roughness: .7 });
    const S = spans.map((nd, j) => { const x = -SP / 2 + sw * (j + .5), c = col(nd.col || '#13a58a'), g = new THREE.Group(); s.add(g);
      const slab = new THREE.Mesh(new THREE.BoxGeometry(sw - .15, .8, 5), deckM), stripe = new THREE.Mesh(new THREE.BoxGeometry(sw - .2, .82, .5), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .35 }));
      [slab, stripe].forEach(q => { q.castShadow = true; g.add(q); }); [-2.6, 2.6].forEach(z => { const r = new THREE.Mesh(new THREE.BoxGeometry(sw - .15, .7, .12), mat('#c9ced4', { metalness: .7, roughness: .3 })); r.position.set(0, .75, z); g.add(r); });
      const cab = [-1, 1].map(sd => { const tw = sd < 0 ? -SP / 2 : SP / 2, a = new THREE.Vector3(tw, 21, 0), b = new THREE.Vector3(x, DY + .4, 0), len = a.distanceTo(b), cm = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, len, 5), mat('#d8dde3', { metalness: .8, roughness: .3 }));
        cm.position.copy(a).add(b).multiplyScalar(.5); cm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); cm.visible = false; s.add(cm); return cm; });
      g.position.set(x, -4, 0); g.visible = false;
      const L = lab(ndHTML(nd), () => new THREE.Vector3(x, g.position.y + (j % 2 ? -2.6 : 2.6), 2.6), 'nd'); L.a = 0;
      return { nd, g, x, cab, L, on: false }; });
    function go(i, dur = 1400) { const on = onAt(sc, i);
      T.forEach(t => { const want = on.has(t.nd.id); t.L.a = want ? 1 : .5; t.L.e.classList.toggle('on', want); t.g.userData.cb.forEach(cb => cb.material.emissiveIntensity = want ? .5 : 0); });
      let n = 0; S.forEach(p => { const want = on.has(p.nd.id); if (want === p.on) return; p.on = want; const y0 = p.g.position.y, y1 = want ? DY : -4, d = want ? (n++) * 380 : 0; p.g.visible = true;
        tween(1500, q => { p.g.position.y = y0 + (y1 - y0) * q; p.g.rotation.z = (1 - q) * (want ? .25 : 0); p.L.a = want ? q : 1 - q; }, d, () => { p.g.visible = want; p.cab.forEach(c => c.visible = want); });
        if (!want) p.cab.forEach(c => c.visible = false); p.L.e.classList.toggle('on', want); });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(-8, 15, 44), new THREE.Vector3(0, 9, 0), dur);
    }
    function tick(t) { for (let j = 0; j < wp.count; j++) { const x = w0[j * 3], z = w0[j * 3 + 2]; wp.array[j * 3 + 1] = Math.sin(x * .2 + t * 1.2) * .2 + Math.cos(z * .3 + t) * .15; } wp.needsUpdate = true;
      T.forEach(tw => { const fl = tw.g.userData.fl; if (!fl) return; const pa = fl.geometry.attributes.position, p0 = fl.userData.p0; for (let j = 0; j < pa.count; j++) { const x = p0[j * 3] + 2; pa.array[j * 3 + 2] = Math.sin(x * 2 - t * 4) * .15 * x; } pa.needsUpdate = true; }); }
    return schOut(s, go, tick, sc, { min: 8, far: 400 });
  };

  // ------------------------------------------------------------------------------------------- diagram: a growing tree
  // the nodes low in the diagram are the trunk, the high ones the crown; each step grows a branch and its fruit
  STY.sch.tree = sc => {
    const s = stage('#e3eef3', 60, 220); s.background = skyTex('#8cc0e4', '#f2f0df');
    const ys = sc.nodes.map(n => n.y), top = Math.max(...ys), K = 3.4, pos = {}; sc.nodes.forEach(n => { pos[n.id] = new THREE.Vector3(n.x * K, (top - n.y) * K * 1.15 + 4.5, (n.x % 2) * .8); });
    const gr = new THREE.Mesh(new THREE.CircleGeometry(60, 64), new THREE.MeshStandardMaterial({ map: grain(512, 512, '#86ac5c', ['#6f9a4e', '#9cc06e', '#a7c77d'], 2600, 4), roughness: 1 })); gr.rotation.x = -PI / 2; gr.receiveShadow = true; s.add(gr);
    const bark = new THREE.MeshStandardMaterial({ map: grain(256, 256, '#6b4a2f', ['#4e3420', '#80603f'], 900, 3), roughness: .95 });
    const lowest = sc.nodes.filter(n => !sc.links.some(([a, b]) => { const o2 = a === n.id ? b : b === n.id ? a : null; return o2 && pos[o2].y < pos[n.id].y; }));
    const branch = (a, b, r0, r1) => { const mid = new THREE.Vector3(a.x, (a.y + b.y) / 2 + 1, (a.z + b.z) / 2), cur = new THREE.QuadraticBezierCurve3(a, mid, b), g = new THREE.TubeGeometry(cur, 40, 1, 10, false), p = g.attributes.position, nrm = g.attributes.normal;
      for (let j = 0; j < p.count; j++) { const seg = Math.floor(j / 11) / 40, r = r0 + (r1 - r0) * seg, c = cur.getPoint(seg); p.setXYZ(j, c.x + nrm.getX(j) * r, c.y + nrm.getY(j) * r, c.z + nrm.getZ(j) * r); } g.computeVertexNormals();
      const m = new THREE.Mesh(g, bark); m.castShadow = true; s.add(m); const n = g.index.count; g.setDrawRange(0, 0); return { m, n, k: 0 }; };
    const trunks = lowest.map(nd => ({ nd, b: branch(new THREE.Vector3(pos[nd.id].x * .6, 0, 0), pos[nd.id], 1.1, .8) }));
    const B = sc.links.map(([a, b]) => { const [lo, hi] = pos[a].y < pos[b].y ? [a, b] : [b, a]; return { a: lo, b: hi, br: branch(pos[lo], pos[hi], .7, .35) }; });
    const leafM = ['#3f7d3a', '#4f9a45', '#2f6b34', '#5aa64e'].map(c => mat(c, { roughness: .8 }));
    const N = {}; sc.nodes.forEach(nd => { const g = new THREE.Group(); g.position.copy(pos[nd.id]); s.add(g); const c = col(nd.col || '#e05d7b');
      for (let k = 0; k < 7; k++) { const l = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1 + Math.random() * .6, 0), leafM[k % 4]); l.position.set((Math.random() - .5) * 2.8, (Math.random() - .3) * 1.6, (Math.random() - .5) * 2); l.castShadow = true; g.add(l); }
      const fr = new THREE.Mesh(new THREE.SphereGeometry(.75, 24, 16), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .25, roughness: .3 })); fr.position.set(0, -.4, 1.4); g.add(fr); const hl = glow(nd.col || '#ffd27a', 3.6, .0); fr.add(hl);
      g.scale.setScalar(.001); const L = lab(ndHTML(nd), () => g.position.clone().add(new THREE.Vector3(0, 2.6, 0)), 'nd'); L.a = 0;
      N[nd.id] = { g, fr, hl, L, on: false }; });
    const grow = (br, want, d) => { const k0 = br.k; tween(1300, q => { br.k = k0 + ((want ? 1 : 0) - k0) * q; br.m.geometry.setDrawRange(0, Math.floor(br.n * br.k / 6) * 6); }, d); };
    function go(i, dur = 1400) { const on = onAt(sc, i);
      trunks.forEach(t => { const want = on.has(t.nd.id); if ((t.b.k > .5) !== want) grow(t.b, want, 0); });
      B.forEach(b => { const want = on.has(b.a) && on.has(b.b); if ((b.br.k > .5) !== want) grow(b.br, want, 500); });
      Object.entries(N).forEach(([id, x]) => { const want = on.has(id); if (want === x.on) return; x.on = want; const s0 = x.g.scale.x; tween(1200, q => { const v = s0 + ((want ? 1 : .001) - s0) * q; x.g.scale.setScalar(Math.max(.001, v * (1 + Math.sin(q * PI) * .15 * (want ? 1 : 0)))); x.L.a = want ? q : 1 - q; x.hl.material.opacity = want ? .7 * q : 0; }, want ? 900 : 0); x.L.e.classList.toggle('on', want); });
      if (i === 0 || dur === 0) { const b = new THREE.Box3(); Object.values(pos).forEach(p => b.expandByPoint(p)); b.expandByPoint(new THREE.Vector3(0, 0, 0)); const c = b.getCenter(new THREE.Vector3()), z = b.getSize(new THREE.Vector3()); const [cp, ct] = fitCam(c, z.x / 2 + 4, z.y / 2 + 3, 1.1, .12); camAt(cp, ct, dur); }
    }
    function tick(t) { Object.values(N).forEach((x, k) => { x.g.rotation.z = Math.sin(t * 1.1 + k) * .03; x.g.rotation.x = Math.cos(t * .9 + k) * .02; }); }
    return schOut(s, go, tick, sc, { min: 8, far: 400 });
  };

  // ------------------------------------------------------------------------------------------- diagram: a temple of principles
  // the hub is the roof; each principle raises a column under it
  STY.sch.temple = sc => {
    const s = stage('#efe6d6', 70, 240); s.background = skyTex('#9cc3e6', '#f6efe0'); s.userData.sun.position.set(25, 50, 40);
    const hub = hubOf(sc), cols = sc.nodes.filter(n => n !== hub).sort((p, q) => p.x - q.x || q.y - p.y), m = cols.length, gap = 4.6, W = m * gap + 2.4, CH = 9;
    const marble = new THREE.MeshStandardMaterial({ map: marbleTex(), roughness: .32 });
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(300, 200), new THREE.MeshStandardMaterial({ map: grain(512, 512, '#d8ccb2', ['#c4b493', '#e6dcc6'], 1600, 4), roughness: 1 })); gr.rotation.x = -PI / 2; gr.receiveShadow = true; s.add(gr);
    [0, 1, 2].forEach(k => { const st = new THREE.Mesh(new THREE.BoxGeometry(W + 4 - k * 1.3, .6, 9 - k * 1.3), marble); st.position.y = .3 + k * .6; st.receiveShadow = st.castShadow = true; s.add(st); });
    const y0 = 1.8;
    const C = cols.map((nd, j) => { const x = (j - (m - 1) / 2) * gap, g = new THREE.Group(); g.position.set(x, y0, 0); s.add(g); const c = col(nd.col || '#c9a227');
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, .5, 24), marble); base.position.y = .25;
      const sh = new THREE.CylinderGeometry(.8, .92, CH, 24, 1); const shaft = new THREE.Mesh(sh, marble); shaft.position.y = CH / 2 + .5;
      const capc = new THREE.Mesh(new THREE.CylinderGeometry(1.25, .85, .7, 24), new THREE.MeshStandardMaterial({ color: c, metalness: .5, roughness: .3, emissive: c, emissiveIntensity: .2 })); capc.position.y = CH + .85;
      const ab = new THREE.Mesh(new THREE.BoxGeometry(2.4, .4, 2.4), marble); ab.position.y = CH + 1.4; [base, shaft, capc, ab].forEach(q => { q.castShadow = q.receiveShadow = true; g.add(q); });
      g.scale.y = .02; const L = lab(ndHTML(nd), new THREE.Vector3(x, y0 + (j % 2 ? 6.2 : 1.6), 3.4), 'nd'); L.a = .35;
      return { nd, g, L, on: false }; });
    const roof = new THREE.Group(); s.add(roof); const RY = y0 + CH + 1.6;
    const arch = new THREE.Mesh(new THREE.BoxGeometry(W + 1.2, 1.3, 6.4), marble); arch.position.y = .65; roof.add(arch);
    const frz = new THREE.Mesh(new THREE.BoxGeometry(W + 1.4, .9, 6.6), new THREE.MeshStandardMaterial({ color: col(hub.col || '#c9a227'), metalness: .4, roughness: .35, emissive: col(hub.col || '#c9a227'), emissiveIntensity: .1 })); frz.position.y = 1.75; roof.add(frz);
    const sh = new THREE.Shape(); sh.moveTo(-(W + 1.6) / 2, 0); sh.lineTo((W + 1.6) / 2, 0); sh.lineTo(0, 3.2); sh.closePath();
    const ped = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 6.8, bevelEnabled: false }), marble); ped.position.set(0, 2.2, -3.4); roof.add(ped); roof.traverse(q => { if (q.isMesh) q.castShadow = true; });
    const HL = lab(ndHTML(hub), () => roof.position.clone().add(new THREE.Vector3(0, 3.6, 3.6)), 'nd'); HL.a = .6;
    let ry = RY + 8; roof.position.y = ry;
    function go(i, dur = 1400) { const on = onAt(sc, i); let up = 0;
      C.forEach(c => { const want = on.has(c.nd.id); c.L.a = want ? 1 : .35; c.L.e.classList.toggle('on', want); if (want === c.on) return; c.on = want; const s0 = c.g.scale.y; tween(1400, q => { c.g.scale.y = Math.max(.02, s0 + ((want ? 1 : .02) - s0) * q); }, want ? (up++) * 220 : 0); });
      const lit = C.filter(c => on.has(c.nd.id)).length, hOn = on.has(hub.id), r0 = ry, r1 = RY + (m - lit) / m * 7 + (hOn ? 0 : 3);
      tween(1600, q => { ry = r0 + (r1 - r0) * q; roof.position.y = ry; }, 300); frz.material.emissiveIntensity = hOn ? .45 : .05; HL.a = hOn ? 1 : .5; HL.e.classList.toggle('on', hOn);
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(-W * .18, 10, W * .9 + 18), new THREE.Vector3(0, 7.5, 0), dur);
    }
    return schOut(s, go, null, sc, { min: 8, far: 400 });
  };

  // ------------------------------------------------------------------------------------------- diagram: a path through stations
  // a process (the voter, the booth, the box, the commission, the CEC): a ballot walks the lit part of the path
  STY.sch.flow = sc => {
    const s = stage('#eef0f3', 60, 200); s.background = skyTex('#e7ecf2', '#cfd6df');
    const nd = sc.nodes.slice().sort((p, q) => p.x - q.x), m = nd.length, P = nd.map((n, j) => new THREE.Vector3((j - (m - 1) / 2) * 8, 0, -n.y * 2.2));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(200, 120), new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (g, w, h) => { for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { g.fillStyle = (x + y) / 64 % 2 ? '#d9dde3' : '#e9ecf0'; g.fillRect(x, y, 64, 64); } }), roughness: .5 })); fl.material.map.wrapS = fl.material.map.wrapT = THREE.RepeatWrapping; fl.material.map.repeat.set(25, 15); fl.rotation.x = -PI / 2; fl.receiveShadow = true; s.add(fl);
    const path = new THREE.CatmullRomCurve3(P.map(p => p.clone().setY(.05))), carpet = new THREE.Mesh(ribbon(path, 2.2, 200), mat('#9aa3ad', { roughness: .9, side: THREE.DoubleSide })); carpet.position.y = .02; s.add(carpet);
    const lit = new THREE.Mesh(ribbon(path, 2.3, 200), new THREE.MeshStandardMaterial({ color: 0x1d6fa5, emissive: 0x1d6fa5, emissiveIntensity: .3, side: THREE.DoubleSide })); lit.position.y = .04; s.add(lit); const ln = lit.geometry.index.count; lit.geometry.setDrawRange(0, 0);
    const white = mat('#f4f5f7', { roughness: .4 }), wood = mat('#8a6240', { roughness: .6 }), blue = mat('#1d6fa5', { roughness: .4 }), glass = new THREE.MeshStandardMaterial({ color: 0xdfefff, transparent: true, opacity: .35, roughness: .05, metalness: .1 });
    function person(c) { const g = new THREE.Group(), b = new THREE.Mesh(new THREE.CylinderGeometry(.42, .5, 1.8, 14), mat(c)), h = new THREE.Mesh(new THREE.SphereGeometry(.36, 16, 12), mat('#e0b48c')); b.position.y = .9; h.position.y = 2.1; g.add(b, h); return g; }
    const MODELS = [
      () => person('#2f5d8a'),
      () => { const g = new THREE.Group(); const fr = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.4, 2.4), white); fr.position.y = 1.7; const cu = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.6, 8, 1), new THREE.MeshStandardMaterial({ color: 0x1d6fa5, side: THREE.DoubleSide })); cu.position.set(0, 1.9, 1.22); g.add(fr, cu); g.userData.cu = cu; return g; },
      () => { const g = new THREE.Group(); const bx = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2, 2.2), glass); bx.position.y = 2; const lid = new THREE.Mesh(new THREE.BoxGeometry(2.3, .2, 2.3), blue); lid.position.y = 3.05; const st = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1, 2.4), wood); st.position.y = .5; g.add(bx, lid, st); return g; },
      () => { const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.BoxGeometry(4.6, .25, 1.8), wood); t.position.y = 1.3; const cl = new THREE.Mesh(new THREE.BoxGeometry(4.6, .1, 1.82), new THREE.MeshStandardMaterial({ color: 0x1eb53a })); cl.position.y = 1.43; g.add(t, cl); [-1.5, 0, 1.5].forEach(x => { const p = person('#3a3f48'); p.position.set(x, 0, -1.2); p.scale.setScalar(.85); g.add(p); }); return g; },
      () => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.2, 3.6), white); b.position.y = 2.2; const st = new THREE.Mesh(new THREE.BoxGeometry(6.4, .6, 4.4), mat('#d6d0c4')); st.position.y = .3; g.add(b, st); [-2, -.7, .7, 2].forEach(x => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, 3.2, 12), white); c.position.set(x, 2.2, 2); g.add(c); }); const rf = new THREE.Mesh(new THREE.BoxGeometry(6, .5, 4.2), mat('#c9c2b4')); rf.position.y = 4; g.add(rf); return g; },
    ];
    const N = nd.map((n, j) => { const g = new THREE.Group(); g.position.copy(P[j]); s.add(g); const pad = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.8, .3, 40), new THREE.MeshStandardMaterial({ color: col(n.col || '#13a58a'), roughness: .5, emissive: col(n.col || '#13a58a'), emissiveIntensity: 0 })); pad.position.y = .15; pad.receiveShadow = true; g.add(pad);
      const mdl = (MODELS[j] || MODELS[MODELS.length - 1])(); mdl.position.y = .3; mdl.traverse(q => { if (q.isMesh) q.castShadow = true; }); g.add(mdl);
      const L = lab(ndHTML(n), new THREE.Vector3(P[j].x, 6.2, P[j].z), 'nd'); L.a = .35; return { n, g, pad, mdl, L, on: false }; });
    const ballot = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.2), new THREE.MeshStandardMaterial({ map: canvasTex(180, 240, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#1d6fa5'; g.fillRect(0, 0, w, 30); g.strokeStyle = '#333'; g.lineWidth = 3; for (let k = 0; k < 4; k++) { g.strokeRect(20, 50 + k * 44, 24, 24); g.fillStyle = '#999'; g.fillRect(56, 58 + k * 44, 100, 8); } g.strokeStyle = '#1eb53a'; g.lineWidth = 7; g.beginPath(); g.moveTo(22, 108); g.lineTo(32, 120); g.lineTo(50, 92); g.stroke(); }), side: THREE.DoubleSide, roughness: .8 }));
    ballot.castShadow = true; s.add(ballot); ballot.visible = false;
    let reach = 0;
    function go(i, dur = 1400) { const on = onAt(sc, i); let last = -1;
      N.forEach((x, j) => { const want = on.has(x.n.id); if (want) last = j; x.L.a = want ? 1 : .35; x.L.e.classList.toggle('on', want); if (want !== x.on) { x.on = want; const e0 = x.pad.material.emissiveIntensity; tween(800, q => { x.pad.material.emissiveIntensity = e0 + ((want ? .45 : 0) - e0) * q; x.mdl.position.y = .3 + Math.sin(q * PI) * (want ? .8 : 0); }); } });
      const a = reach, b = m > 1 ? Math.max(0, last) / (m - 1) : 0; tween(1500, q => { reach = a + (b - a) * q; lit.geometry.setDrawRange(0, Math.floor(ln * reach / 6) * 6); });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(0, 18, m * 6 + 10), new THREE.Vector3(0, 1.5, 0), dur);
    }
    function tick(t) { ballot.visible = reach > .02; if (!ballot.visible) return; const f = (t * .22) % 1 * reach, p = path.getPointAt(Math.min(.999, f)); ballot.position.set(p.x, 3.2 + Math.abs(Math.sin(t * 3)) * .6, p.z); ballot.rotation.set(-.3, t * 1.5, Math.sin(t * 2) * .2);
      N.forEach(x => { if (x.mdl.userData.cu) { const pa = x.mdl.userData.cu.geometry.attributes.position; for (let j = 0; j < pa.count; j++) pa.setZ(j, Math.sin(pa.getX(j) * 4 + t * 2) * .06); pa.needsUpdate = true; } }); }
    return schOut(s, go, tick, sc, { min: 8, far: 300 });
  };

  // ------------------------------------------------------------------------------------------- diagram: meshing gears
  // the hub is the big gear; each lit area is a gear that starts turning with it
  function gearGeo(r, teeth, depth = .8) { const sh = new THREE.Shape(), th = Math.min(.55, r * .18), n = teeth * 4;
    for (let k = 0; k <= n; k++) { const a = k / n * PI * 2, ph = k % 4, rr = ph === 1 || ph === 2 ? r + th : r; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; k ? sh.lineTo(x, y) : sh.moveTo(x, y); }
    const hole = new THREE.Path(); hole.absarc(0, 0, r * .28, 0, PI * 2, true); sh.holes.push(hole);
    for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2 + .3, cx = Math.cos(a) * r * .62, cy = Math.sin(a) * r * .62, w = new THREE.Path(); w.absarc(cx, cy, r * .17, 0, PI * 2, true); sh.holes.push(w); }
    const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: .08, bevelSize: .06, bevelSegments: 2, curveSegments: 10 }); g.translate(0, 0, -depth / 2); return g; }
  STY.sch.gears = sc => {
    const s = stage('#16202c', 0, 0); s.fog = null; s.background = col('#16202c'); dim(s, .5, 1.6);
    const bp = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#1b3550'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(160,200,240,.14)'; g.lineWidth = 1; for (let k = 0; k <= w; k += 32) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, h); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(w, k); g.stroke(); } g.strokeStyle = 'rgba(160,200,240,.28)'; for (let k = 0; k <= w; k += 160) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, h); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(w, k); g.stroke(); } });
    const board = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), new THREE.MeshStandardMaterial({ map: bp, roughness: .9 })); board.position.z = -1.2; board.receiveShadow = true; s.add(board);
    const hub = hubOf(sc), K = 3.6, R0 = 3.4, hp = new THREE.Vector3(hub.x * K, hub.y * K, 0);
    const steel = () => new THREE.MeshStandardMaterial({ color: 0x6f7a86, metalness: .85, roughness: .35, emissive: 0x000000 });
    const G = [];
    const hg = new THREE.Mesh(gearGeo(R0, 22, 1.1), steel()); hg.position.copy(hp); hg.castShadow = true; s.add(hg); const axle = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, 2, 20), mat('#c9a227', { metalness: .9, roughness: .25 })); axle.rotation.x = PI / 2; axle.position.copy(hp); s.add(axle);
    G.push({ nd: hub, m: hg, r: R0, w: 1, ph: 0, on: false, L: lab(ndHTML(hub), hp.clone().add(new THREE.Vector3(0, 0, 1.4)), 'nd dk') });
    const sat = sc.nodes.filter(n => n !== hub).map(nd => [nd, Math.atan2(nd.y - hub.y, nd.x - hub.x)]).sort((p, q) => p[1] - q[1]), a00 = sat.length ? sat[0][1] : 0;
    sat.forEach(([nd], j) => { const aa = a00 + j / sat.length * PI * 2, dir = new THREE.Vector3(Math.cos(aa), Math.sin(aa), 0), r = Math.min(2.1, (R0 + 2.4) * Math.sin(PI / sat.length) * .82), teeth = Math.round(22 * r / R0), d = R0 + r + .2, p = hp.clone().add(dir.multiplyScalar(d));
      const g = new THREE.Mesh(gearGeo(r, teeth, .9), steel()); g.position.copy(p); g.castShadow = true; s.add(g); const ax = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 1.6, 16), mat('#c9ced4', { metalness: .9, roughness: .25 })); ax.rotation.x = PI / 2; ax.position.copy(p); s.add(ax);
      const a = Math.atan2(p.y - hp.y, p.x - hp.x); G.push({ nd, m: g, r, w: -R0 / r, ph: PI / teeth + a * (R0 / r + 1), on: false, L: lab(ndHTML(nd), p.clone().add(new THREE.Vector3(0, -r - 1.2, 1)), 'nd dk') }); });
    G.forEach(x => { x.L.a = .4; });
    let ang = 0, spd = 0, target = 0;
    function go(i, dur = 1400) { const on = onAt(sc, i), hOn = on.has(hub.id); target = hOn ? .55 : 0;
      G.forEach(x => { const want = on.has(x.nd.id); x.L.a = want ? 1 : .4; x.L.e.classList.toggle('on', want); if (want === x.on) return; x.on = want; const c0 = x.m.material.color.clone(), c1 = want ? col(x.nd.col || '#c9a227').lerp(col('#d9b44a'), .35) : col('#6f7a86');
        tween(900, q => { x.m.material.color.lerpColors(c0, c1, q); x.m.material.emissive.copy(c1).multiplyScalar(want ? .18 * q : 0); x.m.position.z = Math.sin(q * PI) * (want ? .8 : 0); }); });
      if (i === 0 || dur === 0) { const [cp, ct] = fitCam(new THREE.Vector3(hp.x, hp.y - .5, 0), 15, 11, 1.08, .05); camAt(cp, ct, dur); }
    }
    function tick(t, dt) { spd += (target - spd) * Math.min(1, (dt || .016) * 2); ang += spd * (dt || .016); G.forEach(x => { x.m.rotation.z = x === G[0] ? ang : (x.on ? x.ph + ang * x.w : x.ph); }); }
    return schOut(s, go, tick, sc, { dark: true, min: 8, far: 300 });
  };

  // ------------------------------------------------------------------------------------------- diagram: streams that meet
  // the top nodes are springs in the hills; their streams join in a lake and flow on to the sea
  STY.sch.rivers = sc => {
    const s = stage('#dfeaf0', 80, 260); s.background = skyTex('#89b8dd', '#f1efe4');
    const K = 4.2, ys = sc.nodes.map(n => n.y), y0 = Math.min(...ys), y1 = Math.max(...ys), Hh = y => 1 + (y - y0) / Math.max(.1, y1 - y0) * 7;
    const P = {}; sc.nodes.forEach(n => { P[n.id] = new THREE.Vector3(n.x * K, Hh(n.y), -(n.y - (y0 + y1) / 2) * K * 1.6); });
    const tg = new THREE.PlaneGeometry(120, 90, 90, 70); tg.rotateX(-PI / 2); const pa = tg.attributes.position, cl = [];
    const hz = z => { const f = clamp((-z + 18) / 36, 0, 1); return f * 9 - 1; };
    for (let j = 0; j < pa.count; j++) { const x = pa.getX(j), z = pa.getZ(j); let h = hz(z) + Math.sin(x * .2) * Math.cos(z * .25) * .9 + Math.sin(x * .07 + z * .05) * 1.4; pa.setY(j, h); const c = h > 7 ? col('#9a9284') : col('#7ea05a').lerp(col('#a8c07c'), clamp(.5 + Math.sin(x * .3 + z * .2) * .4, 0, 1)); cl.push(c.r, c.g, c.b); }
    tg.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); tg.computeVertexNormals(); const ter = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 })); ter.receiveShadow = true; s.add(ter);
    const ground = (x, z) => hz(z) + Math.sin(x * .2) * Math.cos(z * .25) * .9 + Math.sin(x * .07 + z * .05) * 1.4;
    Object.values(P).forEach(p => { p.y = ground(p.x, p.z) + .3; });
    for (let k = 0; k < 6; k++) { const mt = new THREE.Mesh(new THREE.ConeGeometry(9 + Math.random() * 6, 12 + Math.random() * 8, 6), mat('#8f8a80', { roughness: 1, flatShading: true })); mt.position.set(-50 + k * 20, 6, -44 - Math.random() * 8); s.add(mt); const cap = new THREE.Mesh(new THREE.ConeGeometry(3.5, 4.4, 6), mat('#f4f6f8', { flatShading: true })); cap.position.set(mt.position.x, mt.position.y + mt.geometry.parameters.height / 2 - 2, mt.position.z); s.add(cap); }
    const strT = canvasTex(64, 256, (g, w, h) => { g.fillStyle = '#3b8ac0'; g.fillRect(0, 0, w, h); for (let k = 0; k < 40; k++) { g.fillStyle = 'rgba(220,240,255,.35)'; g.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 6, 8 + Math.random() * 20); } }); strT.wrapS = strT.wrapT = THREE.RepeatWrapping;
    const R = sc.links.map(([a, b]) => { const [hi, lo] = P[a].y > P[b].y ? [a, b] : [b, a], A = P[hi], Bp = P[lo], mid = A.clone().lerp(Bp, .5); mid.x += (A.x - Bp.x) * .15;
      const pts = []; for (let k = 0; k <= 40; k++) { const t = k / 40, q = new THREE.Vector3().copy(A).multiplyScalar((1 - t) * (1 - t)).add(mid.clone().multiplyScalar(2 * t * (1 - t))).add(Bp.clone().multiplyScalar(t * t)); q.y = ground(q.x, q.z) + .25; pts.push(q); }
      const cur = new THREE.CatmullRomCurve3(pts), t2 = strT.clone(); t2.needsUpdate = true; t2.repeat.set(1, cur.getLength() / 4);
      const m = new THREE.Mesh(ribbon(cur, 1.3, 120), new THREE.MeshStandardMaterial({ map: t2, roughness: .15, metalness: .2, side: THREE.DoubleSide, emissive: 0x1a4f78, emissiveIntensity: .25 })); m.position.y = .05; s.add(m); const n = m.geometry.index.count; m.geometry.setDrawRange(0, 0);
      return { a: hi, b: lo, m, n, t2, k: 0 }; });
    const N = {}; sc.nodes.forEach(nd => { const p = P[nd.id], isSea = !sc.links.some(([a, b]) => (a === nd.id && P[b].y < p.y) || (b === nd.id && P[a].y < p.y)), c = col(nd.col || '#3b8ac0');
      const pool = new THREE.Mesh(new THREE.CircleGeometry(isSea ? 5 : 1.6, 40), new THREE.MeshStandardMaterial({ color: 0x3b8ac0, roughness: .1, metalness: .3, emissive: c, emissiveIntensity: 0 })); pool.rotation.x = -PI / 2; pool.position.copy(p).add(new THREE.Vector3(0, .08, 0)); pool.scale.setScalar(.01); s.add(pool);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(isSea ? 5.1 : 1.7, .22, 8, 40), mat('#8f8678')); ring.rotation.x = PI / 2; ring.position.copy(pool.position); s.add(ring);
      const L = lab(ndHTML(nd), p.clone().add(new THREE.Vector3(0, isSea ? 2.5 : 2.4, 0)), 'nd'); L.a = .35; N[nd.id] = { pool, L, on: false, sea: isSea }; });
    function go(i, dur = 1400) { const on = onAt(sc, i);
      Object.entries(N).forEach(([id, x]) => { const want = on.has(id); x.L.a = want ? 1 : .35; x.L.e.classList.toggle('on', want); if (want === x.on) return; x.on = want; const s0 = x.pool.scale.x; tween(1200, q => { x.pool.scale.setScalar(Math.max(.01, s0 + ((want ? 1 : .01) - s0) * q)); x.pool.material.emissiveIntensity = want ? .35 * q : 0; }, want && x.sea ? 900 : 0); });
      R.forEach(r => { const want = on.has(r.a) && on.has(r.b), k0 = r.k; if ((k0 > .5) === want) return; tween(1600, q => { r.k = k0 + ((want ? 1 : 0) - k0) * q; r.m.geometry.setDrawRange(0, Math.floor(r.n * r.k / 6) * 6); }, 300); });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(0, 30, 36), new THREE.Vector3(0, 2, -2), dur);
    }
    function tick(t) { R.forEach(r => { r.t2.offset.y = -t * .6; }); }
    return schOut(s, go, tick, sc, { min: 8, far: 400 });
  };

  // =============================================================================================== CHART STYLES
  const PAL = ['#13a58a', '#3a86ff', '#f4a261', '#e05d7b', '#7c5cff', '#c9a227', '#2a9d8f', '#e76f51', '#8ab17d', '#577590'];
  const numL = v => String(v).replace('.', o.lang() === 'en' ? '.' : ',');
  const barsOut = (s, go, tick, sc, x = {}) => Object.assign({ s, go, tick, n: sc.st.length, flat: i => barSVG(sc, i), min: 5, far: 300 }, x);
  const onB = (sc, i) => new Set((sc.st[i] || {}).on || []);
  function barLabels(sc, top, base) { return sc.data.map((d, k) => { const Lv = lab(`<b>${esc(numL(d[1]))}</b>`, () => top(k), 'val'), Ln = lab(esc(tx(d[0])), base(k), 'bn'); Lv.a = 0; Ln.a = .5; return { Lv, Ln }; }); }
  const unitLab = (sc, p) => lab(esc(tx(sc.unit)), p, 'unit u');
  function frontCam(W, H, y = 0, tilt = .22) { const t = Math.tan(cam.fov * PI / 360), d = Math.max((H + 6) / (2 * t), (W + 6) / (2 * t * cam.aspect)) * 1.08 + 3; return [new THREE.Vector3(W * .06, y + H * .5 + d * tilt, d), new THREE.Vector3(0, y + H * .45, 0)]; }

  // ------------------------------------------------------------------------------------------- chart: bubbles
  STY.bars.bubbles = sc => {
    const s = stage('#eef3f8', 0, 0); s.fog = null; s.background = skyTex('#dfe9f5', '#f7f4ee');
    const n = sc.data.length, mx = Math.max(...sc.data.map(d => d[1])), R = sc.data.map(d => .9 + 3.6 * Math.sqrt(d[1] / mx)), W = R.reduce((a, r) => a + 2 * r + 1.6, 0);
    const fl = new THREE.Mesh(new THREE.CircleGeometry(60, 64), mat('#f2f0ea', { roughness: .9 })); fl.rotation.x = -PI / 2; fl.receiveShadow = true; s.add(fl);
    let x = -W / 2; const B = sc.data.map((d, k) => { const r = R[k]; x += r + .8; const c = col(PAL[k % PAL.length]), g = new THREE.Group(); g.position.set(x, r + .6, 0); x += r + .8; s.add(g);
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), new THREE.MeshPhysicalMaterial({ color: c, roughness: .12, metalness: .05, clearcoat: 1, clearcoatRoughness: .1, transparent: true, opacity: .92 })); m.castShadow = true; g.add(m);
      const hi = new THREE.Mesh(new THREE.SphereGeometry(r * .22, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55 })); hi.position.set(-r * .45, r * .5, r * .62); g.add(hi);
      const sh = new THREE.Mesh(new THREE.CircleGeometry(r * .9, 40), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .12 })); sh.rotation.x = -PI / 2; sh.position.set(g.position.x, .02, 0); s.add(sh);
      g.scale.setScalar(.001); return { g, sh, r, k: 0, on: false }; });
    const Ls = barLabels(sc, k => B[k].g.position.clone().add(new THREE.Vector3(0, B[k].r * B[k].k + .9, 0)), k => new THREE.Vector3(B[k].g.position.x, .1, B[k].r + 1.2));
    unitLab(sc, new THREE.Vector3(-W / 2, Math.max(...R) * 2 + 3, 0));
    function go(i, dur = 1300) { const on = onB(sc, i);
      B.forEach((b, k) => { const want = on.has(k); if (want === b.on) return; b.on = want; const a = b.k; tween(1300, q => { const e = want ? 1 - Math.pow(1 - q, 3) * Math.cos(q * 9) * (1 - q) : 1 - q; b.k = want ? a + (1 - a) * e : a * e; b.g.scale.setScalar(Math.max(.001, b.k)); b.sh.scale.setScalar(Math.max(.001, b.k)); Ls[k].Lv.a = want ? q : 1 - q; Ls[k].Ln.a = want ? .5 + .5 * q : 1 - .5 * q; }, want ? 160 * k : 0); });
      if (i === 0 || dur === 0) { const [p, t] = frontCam(W, Math.max(...R) * 2 + 2, 0, .3); camAt(p, t, dur); }
    }
    return barsOut(s, go, t => { B.forEach((b, k) => { b.g.position.y = b.r * Math.max(.001, b.k) + .6 + Math.sin(t * 1.3 + k) * .25; }); }, sc);
  };

  // ------------------------------------------------------------------------------------------- chart: a city skyline at dusk
  STY.bars.city = sc => {
    const s = stage('#2a2440', 60, 220); s.background = skyTex('#1d1d3f', '#f29e6b', '#8a5a8f'); dim(s, .45, .7); s.userData.sun.color.set('#ffb48a'); s.userData.sun.position.set(-40, 20, 30);
    const n = sc.data.length, mx = Math.max(...sc.data.map(d => d[1])), H = 16, gap = 6.2, W = n * gap;
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(300, 200), mat('#2b2d36', { roughness: .9 })); gr.rotation.x = -PI / 2; gr.receiveShadow = true; s.add(gr);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(W + 30, 4), mat('#3a3d47')); road.rotation.x = -PI / 2; road.position.set(0, .01, 5); s.add(road);
    for (let x = -W / 2 - 14; x < W / 2 + 14; x += 3) { const d = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .15), new THREE.MeshBasicMaterial({ color: 0xe9d38a })); d.rotation.x = -PI / 2; d.position.set(x, .02, 5); s.add(d); }
    const winT = canvasTex(128, 256, (g, w, h) => { g.fillStyle = '#3a4150'; g.fillRect(0, 0, w, h); for (let y = 6; y < h; y += 18) for (let x = 8; x < w; x += 20) { g.fillStyle = Math.random() < .62 ? `hsl(45, 90%, ${60 + Math.random() * 25}%)` : '#262b36'; g.fillRect(x, y, 12, 11); } }); winT.wrapS = winT.wrapT = THREE.RepeatWrapping;
    const moon = glow('#fff6d8', 10, .9); moon.position.set(W / 2 + 10, 34, -60); s.add(moon);
    for (let k = 0; k < 26; k++) { const h = 4 + Math.random() * 12, b = new THREE.Mesh(new THREE.BoxGeometry(3 + Math.random() * 3, h, 3), mat('#1c2030')); b.position.set((Math.random() - .5) * (W + 50), h / 2, -14 - Math.random() * 16); s.add(b); }
    const B = sc.data.map((d, k) => { const x = (k - (n - 1) / 2) * gap, h = Math.max(.6, d[1] / mx * H), c = col(PAL[k % PAL.length]), t = winT.clone(); t.needsUpdate = true; t.repeat.set(1, h / 5);
      const mtl = [mat('#2d3442'), mat('#2d3442'), mat('#2d3442'), mat('#2d3442'), new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .7, roughness: .4 }), new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .55, roughness: .4 })];
      const m = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1, 3.6), mtl); m.castShadow = true; s.add(m); m.scale.y = .001;
      const crown = new THREE.Mesh(new THREE.BoxGeometry(3.9, .4, 3.9), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .8 })); s.add(crown);
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 2, 6), mat('#999')), bl = new THREE.Mesh(new THREE.SphereGeometry(.18, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff3b30 })); s.add(ant, bl);
      return { m, crown, ant, bl, x, h, y: .001, on: false, t }; });
    const put = b => { b.m.scale.y = Math.max(.001, b.y); b.m.position.set(b.x, b.m.scale.y / 2, 0); b.crown.position.set(b.x, b.m.scale.y + .2, 0); b.ant.position.set(b.x, b.m.scale.y + 1.4, 0); b.bl.position.set(b.x, b.m.scale.y + 2.4, 0); b.t.repeat.y = Math.max(.05, b.m.scale.y / 5); };
    B.forEach(put);
    const Ls = barLabels(sc, k => new THREE.Vector3(B[k].x, B[k].y + 3.2, 0), k => new THREE.Vector3(B[k].x, .1, 3.2));
    unitLab(sc, new THREE.Vector3(-W / 2 - 2, H + 4, 0));
    function go(i, dur = 1300) { const on = onB(sc, i);
      B.forEach((b, k) => { const want = on.has(k); if (want === b.on) return; b.on = want; const a = b.y, z = want ? b.h : .001; tween(1600, q => { b.y = a + (z - a) * q; put(b); Ls[k].Lv.a = want ? q : 1 - q; Ls[k].Ln.a = want ? .5 + .5 * q : 1 - .5 * q; }, want ? 180 * k : 0); });
      if (i === 0 || dur === 0) { const [p, t] = frontCam(W, H, 0, .18); camAt(p, t, dur); }
    }
    return barsOut(s, go, t => { B.forEach((b, k) => { b.bl.visible = Math.sin(t * 3 + k) > 0; }); }, sc, { dark: true });
  };

  // ------------------------------------------------------------------------------------------- chart: stacks of coins
  STY.bars.coins = sc => {
    const s = stage('#1c2a22', 0, 0); s.fog = null; s.background = skyTex('#2c3e33', '#101a14'); dim(s, .5, 1.6);
    const n = sc.data.length, mx = Math.max(...sc.data.map(d => d[1])), CMAX = 26, gap = 5.6, W = n * gap, th = .36;
    const felt = new THREE.Mesh(new THREE.PlaneGeometry(W + 30, 30), new THREE.MeshStandardMaterial({ map: grain(256, 256, '#1f5c3a', ['#1a4f32', '#256b44'], 1800, 2), roughness: 1 })); felt.rotation.x = -PI / 2; felt.receiveShadow = true; s.add(felt);
    const lamp = new THREE.SpotLight(0xfff0cf, 500, 80, .7, .5, 1.2); lamp.position.set(0, 26, 10); lamp.castShadow = true; s.add(lamp, lamp.target);
    const gold = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: .95, roughness: .28 }), cg = new THREE.CylinderGeometry(1.5, 1.5, th, 40);
    const edge = new THREE.TorusGeometry(1.5, .06, 6, 40);
    const S = sc.data.map((d, k) => { const c = Math.max(1, Math.round(d[1] / mx * CMAX)), x = (k - (n - 1) / 2) * gap, im = new THREE.InstancedMesh(cg, gold, c), rim = new THREE.InstancedMesh(edge, gold, c); im.castShadow = rim.castShadow = true; im.receiveShadow = true; s.add(im, rim);
      const jit = Array.from({ length: c }, () => [(Math.random() - .5) * .22, (Math.random() - .5) * .22, Math.random() * 6]); im.count = rim.count = 0;
      return { im, rim, c, x, jit, shown: 0, f: 0, on: false }; });
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), O = new THREE.Vector3(1, 1, 1), QR = new THREE.Quaternion().setFromEuler(new THREE.Euler(PI / 2, 0, 0));
    function put(st) { const full = Math.floor(st.f), frac = st.f - full, nn = Math.min(st.c, Math.ceil(st.f)); st.im.count = st.rim.count = nn;
      for (let j = 0; j < nn; j++) { const [dx, dz, r] = st.jit[j], drop = j === full ? (1 - frac) : 0, y = th / 2 + j * th + drop * drop * 9; V.set(st.x + dx, y, dz); Q.setFromEuler(E.set(0, r, 0)); M.compose(V, Q, O); st.im.setMatrixAt(j, M); M.compose(V, QR, O); st.rim.setMatrixAt(j, M); }
      st.im.instanceMatrix.needsUpdate = st.rim.instanceMatrix.needsUpdate = true; }
    const Ls = barLabels(sc, k => new THREE.Vector3(S[k].x, S[k].f * th + 1.4, 0), k => new THREE.Vector3(S[k].x, .1, 2.6));
    unitLab(sc, new THREE.Vector3(-W / 2 - 1, CMAX * th + 3, 0));
    function go(i, dur = 1300) { const on = onB(sc, i);
      S.forEach((st, k) => { const want = on.has(k); if (want === st.on) return; st.on = want; const a = st.f, z = want ? st.c : 0; tween(want ? 600 + st.c * 70 : 700, q => { st.f = a + (z - a) * (want ? q : q); put(st); Ls[k].Lv.a = want ? q : 1 - q; Ls[k].Ln.a = want ? .5 + .5 * q : 1 - .5 * q; }, want ? 200 * k : 0); });
      if (i === 0 || dur === 0) { const [p, t] = frontCam(W, CMAX * th, 0, .4); camAt(p, t, dur); }
    }
    return barsOut(s, go, null, sc, { dark: true });
  };

  // ------------------------------------------------------------------------------------------- chart: glass jars filling
  STY.bars.jars = sc => {
    const s = stage('#eef1f4', 0, 0); s.fog = null; s.background = skyTex('#e9eef4', '#f8f6f1');
    const n = sc.data.length, mx = Math.max(...sc.data.map(d => d[1])), H = 11, gap = 5, W = n * gap;
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(W + 6, .8, 7), new THREE.MeshStandardMaterial({ map: woodTex('#a77a4f', '#6b4a2b'), roughness: .5 })); shelf.position.y = -.4; shelf.receiveShadow = true; s.add(shelf);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(W + 40, 40), mat('#f1ede6', { roughness: 1 })); wall.position.set(0, 10, -4); wall.receiveShadow = true; s.add(wall);
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, metalness: 0, transparent: true, opacity: .22, side: THREE.DoubleSide, clearcoat: 1 });
    const J = sc.data.map((d, k) => { const x = (k - (n - 1) / 2) * gap, c = col(PAL[k % PAL.length]), lvl = Math.max(.25, d[1] / mx * H);
      const jar = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, H + .8, 40, 1, true), glass); jar.position.set(x, (H + .8) / 2, 0); s.add(jar);
      const bot = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, .2, 40), glass); bot.position.set(x, .1, 0); s.add(bot);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(1.78, .1, 8, 40), glass); lip.rotation.x = PI / 2; lip.position.set(x, H + .8, 0); s.add(lip);
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 1, 40), new THREE.MeshPhysicalMaterial({ color: c, roughness: .15, transparent: true, opacity: .88, emissive: c, emissiveIntensity: .12 })); liq.position.set(x, .2, 0); liq.scale.y = .001; s.add(liq);
      const top = new THREE.Mesh(new THREE.CircleGeometry(1.6, 40), new THREE.MeshStandardMaterial({ color: c.clone().lerp(col('#ffffff'), .3), roughness: .1 })); top.rotation.x = -PI / 2; s.add(top);
      for (let t = 1; t <= 4; t++) { const tk = new THREE.Mesh(new THREE.BoxGeometry(.5, .06, .05), mat('#8a94a0')); tk.position.set(x - 1.2, t * H / 4, 1.72); s.add(tk); }
      const bub = Array.from({ length: 8 }, () => { const b = new THREE.Mesh(new THREE.SphereGeometry(.08 + Math.random() * .08, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6 })); b.userData.o = [Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random()]; s.add(b); return b; });
      return { x, liq, top, bub, lvl, y: 0, on: false }; });
    const put = j => { j.liq.scale.y = Math.max(.001, j.y); j.liq.position.y = .2 + j.y / 2; j.top.position.set(j.x, .21 + j.y, 0); j.top.visible = j.y > .05; };
    J.forEach(put);
    const Ls = barLabels(sc, k => new THREE.Vector3(J[k].x, H + 2, 0), k => new THREE.Vector3(J[k].x, .15, 3.9));
    unitLab(sc, new THREE.Vector3(-W / 2 - 1, H + 4, 0));
    function go(i, dur = 1300) { const on = onB(sc, i);
      J.forEach((j, k) => { const want = on.has(k); if (want === j.on) return; j.on = want; const a = j.y, z = want ? j.lvl : 0; tween(1800, q => { j.y = a + (z - a) * q; put(j); Ls[k].Lv.a = want ? q : 1 - q; Ls[k].Ln.a = want ? .5 + .5 * q : 1 - .5 * q; }, want ? 200 * k : 0); });
      if (i === 0 || dur === 0) { const [p, t] = frontCam(W, H, 0, .22); camAt(p, t, dur); }
    }
    function tick(t) { J.forEach(j => { j.top.rotation.z = Math.sin(t * 2) * .02; j.bub.forEach((b, k) => { const [ox, oz, ph] = b.userData.o, f = (t * .35 + ph) % 1; b.visible = j.y > .3; b.position.set(j.x + ox * 1.1, .3 + f * j.y, oz * 1.1); }); }); }
    return barsOut(s, go, tick, sc);
  };

  // ------------------------------------------------------------------------------------------- chart: rings (shares, or percent gauges)
  function annulus(r0, r1, a0, a1, h, segs) { const pos = [], idx = []; let v = 0;
    const P = (r, a, y) => [Math.cos(a) * r, y, -Math.sin(a) * r];
    for (let k = 0; k < segs; k++) { const aa = a0 + (a1 - a0) * k / segs, ab = a0 + (a1 - a0) * (k + 1) / segs;
      const quads = [[P(r0, aa, h), P(r1, aa, h), P(r1, ab, h), P(r0, ab, h)], [P(r1, aa, 0), P(r0, aa, 0), P(r0, ab, 0), P(r1, ab, 0)], [P(r1, aa, 0), P(r1, ab, 0), P(r1, ab, h), P(r1, aa, h)], [P(r0, ab, 0), P(r0, aa, 0), P(r0, aa, h), P(r0, ab, h)]];
      if (k === 0) quads.push([P(r0, aa, 0), P(r1, aa, 0), P(r1, aa, h), P(r0, aa, h)]);
      if (k === segs - 1) quads.push([P(r1, ab, 0), P(r0, ab, 0), P(r0, ab, h), P(r1, ab, h)]);
      for (const q of quads) { q.forEach(p => pos.push(...p)); idx.push(v, v + 1, v + 2, v, v + 2, v + 3); v += 4; } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
  STY.bars.donut = sc => {
    const s = stage('#f1eee9', 0, 0); s.fog = null; s.background = skyTex('#f6f2ea', '#e3e8ee');
    const n = sc.data.length, pct = /%/.test(tx(sc.unit)), tot = sc.data.reduce((a, d) => a + d[1], 0);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(15, 15.6, .8, 80), mat('#ffffff', { roughness: .6 })); base.position.y = -.4; base.receiveShadow = true; s.add(base);
    let acc = 0; const SEG = sc.data.map((d, k) => { const c = col(PAL[k % PAL.length]);
      let r0, r1, a0, a1; if (pct) { r0 = 3.2 + k * 2.6; r1 = r0 + 2; a0 = PI / 2; a1 = PI / 2 - 2 * PI * d[1] / 100;
        const track = new THREE.Mesh(annulus(r0, r1, 0, 2 * PI, .25, 90), mat('#dcdfe4', { roughness: .8 })); s.add(track); }
      else { r0 = 4; r1 = 12; a0 = PI / 2 - 2 * PI * acc / tot; acc += d[1]; a1 = PI / 2 - 2 * PI * acc / tot; }
      const segs = Math.max(6, Math.round(Math.abs(a1 - a0) / (2 * PI) * 120)), g = annulus(r0, r1, a0, a1, pct ? 1.2 : 1.6, segs);
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: c, roughness: .35, metalness: .1, emissive: c, emissiveIntensity: .05, side: THREE.DoubleSide })); m.castShadow = true; s.add(m);
      const nIdx = g.index.count; g.setDrawRange(0, 0); const am = (a0 + a1) / 2, rm = (r0 + r1) / 2;
      return { m, nIdx, k: 0, on: false, am, rm, mid: new THREE.Vector3(Math.cos(am) * rm, 0, -Math.sin(am) * rm), end: new THREE.Vector3(Math.cos(a1) * rm, 0, -Math.sin(a1) * rm) }; });
    const Ls = sc.data.map((d, k) => { const sg = SEG[k], Lv = lab(`<b>${esc(numL(d[1]))}${pct ? '%' : ''}</b>`, () => (pct ? new THREE.Vector3(-(3.2 + k * 2.6 + 1), -2, 0) : sg.mid).clone().add(new THREE.Vector3(0, 2.6, 0)).add(pct ? new THREE.Vector3() : sg.mid.clone().normalize().multiplyScalar(sg.m.position.length())), 'val'),
      Ln = lab(esc(tx(d[0])), pct ? new THREE.Vector3(0, 1.6, 3.2 + k * 2.6 + 1) : sg.mid.clone().multiplyScalar(1.55).add(new THREE.Vector3(0, .4, 0)), 'bn'); Lv.a = 0; Ln.a = .5; return { Lv, Ln }; });
    unitLab(sc, new THREE.Vector3(-14, 2, 12));
    function go(i, dur = 1300) { const on = onB(sc, i);
      SEG.forEach((sg, k) => { const want = on.has(k); if (want === sg.on) return; sg.on = want; const a = sg.k; tween(1500, q => { sg.k = a + ((want ? 1 : 0) - a) * q; sg.m.geometry.setDrawRange(0, Math.floor(sg.nIdx * sg.k / 6) * 6); if (!pct) sg.m.position.copy(sg.mid).normalize().multiplyScalar(.8 * sg.k).setY(.0); Ls[k].Lv.a = want ? q : 1 - q; Ls[k].Ln.a = want ? .5 + .5 * q : 1 - .5 * q; }, want ? 220 * k : 0); });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(0, 26, 22), new THREE.Vector3(0, 0, 1), dur);
    }
    return barsOut(s, go, null, sc, { min: 8 });
  };

  // ------------------------------------------------------------------------------------------- chart: medals on a podium
  STY.bars.medals = sc => {
    const s = stage('#101826', 0, 0); s.fog = null; s.background = skyTex('#1f3150', '#0b111c'); dim(s, .45, 1.2);
    const n = sc.data.length, gap = 7.4, W = n * gap;
    const metal = d => { const t = tx(d[0]).toLowerCase() + ' ' + (d[0].en || d[0][2] || '').toLowerCase(); return /gold|oltin|золот/.test(t) ? '#d4af37' : /silver|kumush|серебр/.test(t) ? '#c4c8ce' : /bronze|bronza|бронз/.test(t) ? '#c27c3e' : null; };
    const fl = new THREE.Mesh(new THREE.CircleGeometry(60, 64), mat('#182234', { roughness: .4, metalness: .3 })); fl.rotation.x = -PI / 2; fl.receiveShadow = true; s.add(fl);
    const spot = new THREE.SpotLight(0xffffff, 700, 90, .55, .5, 1.1); spot.position.set(0, 30, 16); spot.castShadow = true; s.add(spot, spot.target);
    const PH = [2.6, 3.6, 1.8], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), O = new THREE.Vector3(1, 1, 1);
    const G = sc.data.map((d, k) => { const x = (k - (n - 1) / 2) * gap, h = PH[k % 3], c = col(metal(d) || PAL[k % PAL.length]);
      const pod = new THREE.Mesh(new RoundedBoxGeometry(6.4, h, 4.6, 3, .2), mat('#e9edf2', { roughness: .4 })); pod.position.set(x, h / 2, 0); pod.castShadow = pod.receiveShadow = true; s.add(pod);
      const cnt = Math.min(48, Math.round(d[1])), cols2 = 6, med = new THREE.InstancedMesh(new THREE.CylinderGeometry(.42, .42, .1, 28), new THREE.MeshStandardMaterial({ color: c, metalness: .95, roughness: .22 }), cnt), rib = new THREE.InstancedMesh(new THREE.PlaneGeometry(.36, .7), new THREE.MeshStandardMaterial({ color: 0x1d6fa5, side: THREE.DoubleSide }), cnt);
      med.castShadow = true; med.count = rib.count = 0; s.add(med, rib);
      const at = j => new THREE.Vector3(x + ((j % cols2) - (cols2 - 1) / 2) * 1, h + .6 + Math.floor(j / cols2) * 1.25, .6);
      return { med, rib, cnt, at, x, h, f: 0, on: false }; });
    const QM = new THREE.Quaternion().setFromEuler(new THREE.Euler(PI / 2, 0, 0));
    function put(g) { const nn = Math.min(g.cnt, Math.ceil(g.f)); g.med.count = g.rib.count = nn; for (let j = 0; j < nn; j++) { const p = g.at(j), drop = j === Math.floor(g.f) ? 1 - (g.f - j) : 0; V.copy(p).add(new THREE.Vector3(0, drop * 5, drop * 3)); M.compose(V, QM, O); g.med.setMatrixAt(j, M); M.compose(V.clone().add(new THREE.Vector3(0, .6, -.02)), Q.identity(), O); g.rib.setMatrixAt(j, M); } g.med.instanceMatrix.needsUpdate = g.rib.instanceMatrix.needsUpdate = true; }
    const Ls = barLabels(sc, k => G[k].at(Math.max(0, Math.ceil(G[k].f) - 1)).clone().add(new THREE.Vector3(0, 1.3, 0)).setX(G[k].x), k => new THREE.Vector3(G[k].x, .2, 3.2));
    unitLab(sc, new THREE.Vector3(-W / 2, 12, 0));
    function go(i, dur = 1300) { const on = onB(sc, i);
      G.forEach((g, k) => { const want = on.has(k); if (want === g.on) return; g.on = want; const a = g.f, z = want ? g.cnt : 0; tween(want ? 400 + g.cnt * 60 : 600, q => { g.f = a + (z - a) * q; put(g); Ls[k].Lv.a = want ? q : 1 - q; Ls[k].Ln.a = want ? .5 + .5 * q : 1 - .5 * q; }, want ? 300 * k : 0); });
      if (i === 0 || dur === 0) { const [p, t] = frontCam(W, 11, 0, .25); camAt(p, t, dur); }
    }
    return barsOut(s, go, t => { G.forEach(g => { g.med.rotation.y = 0; }); spot.intensity = 700 + Math.sin(t * 1.5) * 40; }, sc, { dark: true });
  };

  // ------------------------------------------------------------------------------------------- chart: a climb to the summit (a ranking)
  // lower is better: first place is the summit; each value is a camp on the path and the flag climbs to it
  STY.bars.rank = sc => {
    const s = stage('#dfe9f2', 80, 260); s.background = skyTex('#7aa9d6', '#f3efe6');
    const vals = sc.data.map(d => d[1]), lo = 1, hi = Math.ceil((Math.max(...vals) + 30) / 10) * 10, MH = 22, MR = 26;
    const hOf = r => MH * (1 - (r - lo) / (hi - lo));
    const prof = []; for (let k = 0; k <= 40; k++) { const t = k / 40; prof.push(new THREE.Vector2(MR * Math.pow(1 - t, 1.25) + .01, MH * t)); }
    const mg = new THREE.LatheGeometry(prof, 90), pa = mg.attributes.position, cl = [];
    for (let j = 0; j < pa.count; j++) { const x = pa.getX(j), y = pa.getY(j), z = pa.getZ(j), a = Math.atan2(z, x), r = Math.hypot(x, z), b = 1 + Math.sin(a * 5 + y * .4) * .06 + Math.sin(a * 13) * .03; pa.setX(j, x * b); pa.setZ(j, z * b); const c = y > MH * .8 ? col('#f5f7fa') : y > MH * .45 ? col('#8d8a84').lerp(col('#a19c94'), Math.random()) : col('#6f9a4e').lerp(col('#8aae5f'), Math.random()); cl.push(c.r, c.g, c.b); }
    mg.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); mg.computeVertexNormals(); const mtn = new THREE.Mesh(mg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true })); mtn.castShadow = mtn.receiveShadow = true; s.add(mtn);
    const gr = new THREE.Mesh(new THREE.CircleGeometry(140, 64), mat('#9cb878', { roughness: 1 })); gr.rotation.x = -PI / 2; gr.receiveShadow = true; s.add(gr);
    const rAt = y => MR * Math.pow(1 - y / MH, 1.25) * 1.02 + .3;
    const pathP = []; for (let k = 0; k <= 200; k++) { const t = k / 200, y = MH * t * .995, a = PI * .35 + t * PI * 2.2; pathP.push(new THREE.Vector3(Math.cos(a) * rAt(y), y + .25, Math.sin(a) * rAt(y))); }
    const trail = new THREE.CatmullRomCurve3(pathP), tm = new THREE.Mesh(new THREE.TubeGeometry(trail, 400, .14, 6), mat('#e9d6a8', { roughness: 1 })); s.add(tm);
    const atRank = r => { const y = hOf(r), t = y / MH; return trail.getPointAt(clamp(t, 0, 1)); };
    const top = new THREE.Group(), fp = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 3, 6), mat('#555')); fp.position.y = 1.5; const fl = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1), new THREE.MeshStandardMaterial({ color: 0xffd700, side: THREE.DoubleSide, emissive: 0xffb000, emissiveIntensity: .4 })); fl.position.set(.8, 2.6, 0); top.add(fp, fl); top.position.set(0, MH, 0); s.add(top);
    const sumL = lab(`<b>1</b>`, new THREE.Vector3(0, MH + 3.6, 0), 'val');
    const C = sc.data.map((d, k) => { const p = atRank(d[1]), g = new THREE.Group(); g.position.copy(p); s.add(g); const c = col(PAL[k % PAL.length]);
      const tent = new THREE.Mesh(new THREE.ConeGeometry(.9, 1.3, 4), new THREE.MeshStandardMaterial({ color: c, roughness: .6, emissive: c, emissiveIntensity: 0 })); tent.position.y = .65; tent.castShadow = true; g.add(tent); g.scale.setScalar(.001);
      return { g, tent, p, on: false }; });
    const Ls = barLabels(sc, k => C[k].p.clone().add(new THREE.Vector3(0, 2.4, 0)), k => C[k].p.clone().add(new THREE.Vector3(0, -.4, 0)));
    unitLab(sc, new THREE.Vector3(-MR, MH + 2, 0));
    const climber = new THREE.Group(), cb = new THREE.Mesh(new THREE.CapsuleGeometry(.35, .7, 4, 10), mat('#d1495b')), chh = new THREE.Mesh(new THREE.SphereGeometry(.28, 12, 10), mat('#e0b48c')); cb.position.y = .7; chh.position.y = 1.5; climber.add(cb, chh, glow('#ffd27a', 3, .6)); s.add(climber);
    let u = 0; climber.position.copy(trail.getPointAt(0));
    function go(i, dur = 1600) { const on = onB(sc, i); let last = -1;
      C.forEach((c, k) => { const want = on.has(k); if (want) last = k; if (want === c.on) return; c.on = want; tween(900, q => { c.g.scale.setScalar(Math.max(.001, want ? q : 1 - q)); Ls[k].Lv.a = want ? q : 1 - q; Ls[k].Ln.a = want ? .5 + .5 * q : 1 - .5 * q; }, want ? 150 * k : 0); });
      C.forEach((c, k) => { c.tent.material.emissiveIntensity = k === last ? .5 : 0; });
      const a = u, b = last >= 0 ? clamp(hOf(sc.data[last][1]) / MH, 0, 1) : 0; tween(2200, q => { u = a + (b - a) * q; climber.position.copy(trail.getPointAt(u)); climber.position.y += Math.abs(Math.sin(q * 20)) * .15 * (a === b ? 0 : 1); });
      const p = last >= 0 ? C[last].p : new THREE.Vector3(0, 6, 0), dir = new THREE.Vector3(p.x, 0, p.z).normalize(); camAt(p.clone().add(dir.multiplyScalar(30)).add(new THREE.Vector3(0, 12, 0)), new THREE.Vector3(0, Math.max(6, p.y), 0), dur);
    }
    return barsOut(s, go, t => { fl.rotation.y = Math.sin(t * 2) * .2; }, sc, { min: 8, far: 500 });
  };

  // =============================================================================================== MAP LOOKS
  // one map engine (mapScene), six looks: the museum table, a modern atlas, the Earth at night, a hologram, an old parchment,
  // hexagon tiles, and the globe. A look sets the paint, the raised countries, the pins and the arcs.
  function inPoly(lon, lat, c) { for (const r of c.r) { let a = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) a = !a; } if (a) return true; } return false; }
  function countryAt(layer, lon, lat) { for (const c of layer) { if (c.id === 'ATA') continue; if (!c.bb) { let x0 = 999, x1 = -999, y0 = 999, y1 = -999; c.r.forEach(r => r.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); })); c.bb = [x0, x1, y0, y1]; }
      if (lon < c.bb[0] || lon > c.bb[1] || lat < c.bb[2] || lat > c.bb[3]) continue; if (inPoly(lon, lat, c)) return c; } return null; }
  // arcs never end "nowhere" (owner, glob 7): a country at either end of an arc is coloured and named
  function arcEnds(st, layer, hi) { const add = {}; (st.arcs || []).forEach(a => [[a[2], a[3]], [a[0], a[1]]].forEach(([lo, la]) => { const c = countryAt(layer, lo, la); if (c && !hi[c.id] && !add[c.id]) add[c.id] = '#f6bd60'; })); return add; }
  const hashC = (id, list) => { let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return list[h % list.length]; };
  const LOOK = {
    table: { bg: '#cfe3ee', sea: ['#a9d3ea', '#8cc0dd'], land: (id, uz) => uz && id === 'UZB' ? '#f3ead2' : '#e9e1c8', border: 'rgba(110,95,70,.75)', grat: 'rgba(255,255,255,.35)', river: '#4f9fd1', lake: '#7fbde0', slab: '#8b7a5c', ex: () => mat('#13a58a', { roughness: .5, metalness: .1 }), pin: 'pin', arc: 'tube', arcC: 0xf4a261 },
    atlas: { bg: '#0f2b43', sea: ['#1f6391', '#123f63'], land: id => hashC(id, ['#e8dcb5', '#d9e4bb', '#f1d7b7', '#d6dfc9', '#e9d3c6', '#dfe7c5', '#f0e2c2']), border: 'rgba(255,255,255,.85)', grat: 'rgba(255,255,255,.10)', river: '#6db6e6', lake: '#4d9bd0', vign: '#0f2b43', clouds: true,
      ex: () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .35, metalness: .15 }), exGlow: .12, pin: 'pin', arc: 'glow', arcC: 0xffc857 },
    night: { bg: '#02050c', sea: ['#061226', '#02060f'], land: () => '#131b29', border: 'rgba(110,180,255,.55)', grat: 'rgba(90,140,220,.07)', river: 'rgba(90,160,255,.45)', lake: '#0a1a33', vign: '#02050c', lights: true, noFog: true, dim: [.35, .5],
      ex: () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .4, transparent: true, opacity: .92 }), exGlow: .7, pin: 'beam', arc: 'glow', arcC: 0x6fd3ff },
    holo: { bg: '#031118', sea: ['#05222c', '#03141b'], land: () => 'rgba(0,255,220,.10)', border: 'rgba(80,255,230,.95)', grat: 'rgba(0,220,255,.13)', river: 'rgba(80,255,230,.35)', lake: 'rgba(80,255,230,.15)', vign: '#031118', noFog: true, dim: [.3, .4], platform: true, scan: true, glowB: true,
      ex: () => new THREE.MeshBasicMaterial({ color: 0x40ffe0, transparent: true, opacity: .32, depthWrite: false, blending: THREE.AdditiveBlending }), edges: true, pin: 'ring', arc: 'glow', arcC: 0x40ffe0 },
    parch: { bg: '#2a1e14', sea: ['#dcc89c', '#cfb987'], land: () => '#efe1ba', border: 'rgba(84,56,28,.9)', grat: 'rgba(120,80,40,.14)', river: 'rgba(70,100,140,.7)', lake: 'rgba(120,150,170,.6)', vign: 'parch', paper: true, compass: true, desk: true, dim: [.7, 1.4], exK: .35,
      ex: () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .9, transparent: true, opacity: .85 }), pin: 'seal', arc: 'ink', arcC: 0x5a3a1a },
    hex: { bg: '#e6ecf2', sea: ['#c7dbea', '#b6cee0'], land: () => '#dfe4ea', border: 'rgba(0,0,0,0)', grat: 'rgba(255,255,255,.25)', river: 'rgba(79,159,209,.0)', lake: '#9cc4df', vign: '#e6ecf2', hex: true, pin: 'pin', arc: 'tube', arcC: 0xe76f51 },
    globe: { bg: '#04080f', sea: ['#1b4f7c', '#0e3358'], land: id => hashC(id, ['#cbbf95', '#b9c28f', '#d2c4a0', '#bfb68c', '#c9c79a']), border: 'rgba(60,50,30,.55)', grat: 'rgba(255,255,255,.07)', river: '#4f9fd1', lake: '#2f6fa3', clouds: true, pin: 'beam', arc: 'glow', arcC: 0xffc857 },
  };
  function vignette(g, w, h, c) {
    if (c === 'parch') { const e = Math.min(w, h) * .09; [[0, 0, e, 0], [w, 0, w - e, 0], [0, 0, 0, e], [0, h, 0, h - e]].forEach(([x0, y0, x1, y1]) => { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, 'rgba(70,40,15,.95)'); gr.addColorStop(.35, 'rgba(110,70,30,.45)'); gr.addColorStop(1, 'rgba(110,70,30,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
      g.fillStyle = 'rgba(80,45,15,.55)'; for (let k = 0; k < 90; k++) { const side = k % 4, t = Math.random(), x = side < 2 ? t * w : side === 2 ? 0 : w, y = side >= 2 ? t * h : side === 0 ? 0 : h; g.beginPath(); g.arc(x, y, 10 + Math.random() * 50, 0, 6.283); g.fill(); } return; }
    const e = Math.min(w, h) * .08, rgb = col(c), s2 = `${Math.round(rgb.r * 255)},${Math.round(rgb.g * 255)},${Math.round(rgb.b * 255)}`;
    [[0, 0, e, 0], [w, 0, w - e, 0], [0, 0, 0, e], [0, h, 0, h - e]].forEach(([x0, y0, x1, y1]) => { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, `rgba(${s2},1)`); gr.addColorStop(1, `rgba(${s2},0)`); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  }
  function paperNoise(g, w, h) { for (let i = 0; i < 2600; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(120,80,30,.05)' : 'rgba(255,250,230,.07)'; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 4 + Math.random() * 30, 0, 6.283); g.fill(); } }
  function compass(g, x, y, r) { g.save(); g.translate(x, y); g.strokeStyle = 'rgba(84,56,28,.85)'; g.fillStyle = 'rgba(84,56,28,.85)'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, r, 0, 6.283); g.stroke(); g.beginPath(); g.arc(0, 0, r * .82, 0, 6.283); g.stroke();
    for (let k = 0; k < 8; k++) { const a = k * PI / 4, l = k % 2 ? r * .55 : r * 1.05; g.beginPath(); g.moveTo(Math.cos(a - .12) * r * .12, Math.sin(a - .12) * r * .12); g.lineTo(Math.cos(a) * l, Math.sin(a) * l); g.lineTo(Math.cos(a + .12) * r * .12, Math.sin(a + .12) * r * .12); g.closePath(); k % 2 ? g.stroke() : g.fill(); }
    g.font = `700 ${r * .32}px ${SERIF}`; g.textAlign = 'center'; g.fillText('N', 0, -r * 1.15); g.restore(); }
  function cityLights(g, layer, cx, cy, n = 5000) { const big = layer.filter(c => c.id !== 'ATA'); let k = 0, tries = 0;
    while (k < n && tries++ < n * 6) { const c = big[Math.floor(Math.random() * big.length)]; if (!c.bb) countryAt([c], 0, 0); const [x0, x1, y0, y1] = c.bb, lo = x0 + Math.random() * (x1 - x0), la = y0 + Math.random() * (y1 - y0);
      if (la > 70 || !inPoly(lo, la, c)) continue; const x = cx(lo), y = cy(la), r = Math.random() < .08 ? 3.4 : 1.4; const gr = g.createRadialGradient(x, y, 0, x, y, r * 3); gr.addColorStop(0, 'rgba(255,214,140,.95)'); gr.addColorStop(1, 'rgba(255,170,60,0)'); g.fillStyle = gr; g.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); k++; } }
