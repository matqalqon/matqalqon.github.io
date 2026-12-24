  // =============================================================================================== STYLES
  // The owner (2026-12-22): every topic its own kind of picture, of the quality of the biology scenes; a style may repeat, but no
  // more than twice in a course (tests/check_site.py counts them). A scene names its style (sc.style, set in content/history/*.py
  // with styles()); each kind's first look stays as one of its styles. Inlined inside histStage(), so it shares its helpers.
  const STY = { tl: {}, sch: {}, bars: {} }, PI = Math.PI;
  // dates are written the Uzbek way in the data ("mil. avv. VII-VI asr", "1830 yillar", "bugun"); Russian and English get their own
  const ROMN = { I: 1, V: 5, X: 10, L: 50, C: 100 };
  const rom = r => { let n = 0; for (let i = 0; i < r.length; i++) { const a = ROMN[r[i]], b = ROMN[r[i + 1]] || 0; n += a < b ? -a : a; } return n; };
  const ord = n => n + ((n % 100 >= 11 && n % 100 <= 13) ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th');
  // a date written out in full for signs: 1991.11.18 -> 18 noyabr 1991 / 18 ноября 1991 / 18 November 1991; a year alone keeps "yil" / "год"
  function longDate(s) { const m = /^(\d{4})(?:\.(\d{2}))?(?:\.(\d{2}))?$/.exec(String(s || '')); if (!m) return dateL(s); const L = o.lang(), y = m[1], mo = m[2] ? +m[2] : 0, d = m[3] ? +m[3] : 0;
    const MN = { uz: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'],
      ru: d ? ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'] : ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'],
      en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] }[L] || [];
    if (!mo) return L === 'uz' ? y + ' yil' : L === 'ru' ? y + ' год' : y;
    return (d ? d + ' ' : '') + MN[mo - 1] + ' ' + y + (L === 'uz' ? ' yil' : L === 'ru' ? ' г.' : ''); }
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
  // the state emblem of Uzbekistan (Wikimedia Commons, Emblem_of_Uzbekistan.svg; a state symbol, public domain): drawn where an event's icon is 'gerb'
  const GERB_SRC = 'data:image/webp;base64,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', GERB = new Image(); GERB.src = GERB_SRC;
  const icHTML = ic => ic === 'gerb' ? `<img src="${GERB_SRC}" alt="" style="height:1.3em;vertical-align:middle">` : esc(ic || '•');
  const cardHTML = e => `<span class="ic">${icHTML(e.ic)}</span><b>${esc(longDate(e.date))}</b><span class="tt">${esc(tx(e.t))}</span>`;
  const tlLabels = (ev, pos, cls = 'tlc') => ev.map((e, i) => lab(cardHTML(e), pos(i), cls));
  function tlMark(Ls, i) { Ls.forEach((L, k) => { L.e.classList.toggle('on', k === i); L.e.classList.toggle('past', k < i); L.a = k === i ? 1 : k < i ? .72 : .4; }); }
  const tlOut = (s, go, tick, sc, x = {}) => Object.assign({ s, go, tick, n: sc.ev.length, flat: i => tlSVG(sc, i), min: 4, far: 400 }, x);
  // a picture of one event on a canvas: the sign, the date and the name (used by the calendar, the gallery and the scroll)
  function paintEvent(g, e, x, y, w, h, o2 = {}) {
    const ink = o2.ink || '#2a2118';
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    if (e.ic === 'gerb') { const S = h * .25; g.drawImage(GERB, x + w / 2 - S / 2, y + h * (o2.icY || .34) - S * .85, S, S * GERB.naturalHeight / (GERB.naturalWidth || 1)); }
    else { g.font = `${Math.round(h * .2)}px ${EMO}`; g.fillText(e.ic || '•', x + w / 2, y + h * (o2.icY || .34)); }
    g.fillStyle = o2.dateC || ink; fit(g, dateL(e.date), w * .9, Math.round(h * (o2.dateS || .1)), 900, o2.fam || FONT); g.fillText(dateL(e.date), x + w / 2, y + h * (o2.dateY || .5));
    g.fillStyle = ink; g.font = `700 ${Math.round(h * .052)}px ${o2.fam || FONT}`; wrap(g, tx(e.t), x + w / 2, y + h * (o2.titleY || .62), w * .86, h * .066, 3);
    if (o2.desc !== false) { g.fillStyle = o2.descC || 'rgba(40,30,20,.75)'; g.font = `500 ${Math.round(h * .036)}px ${o2.fam || FONT}`; wrap(g, tx(e.d), x + w / 2, y + h * (o2.descY || .82), w * .84, h * .047, 3); }
  }

  // ------------------------------------------------------------------------------------------- timeline: a tear-off calendar
  // a wall calendar on a desk: each step tears off the page before and it drifts onto the pile
  STY.tl.calendar = sc => {
    const ev = sc.ev, n = ev.length, s = stage('#6a5a4c', 60, 160); s.background = skyTex('#8a7766', '#4a3c30'); dim(s, .9, 1.7);
    // a walnut desk with a rounded edge, a leather writing mat and a plaster wall with a skirting board
    const wood = woodTex('#6b4423', '#3a2212'); wood.repeat.set(2, 1);
    const desk = new THREE.Mesh(new RoundedBoxGeometry(60, 1.6, 26, 4, .55), new THREE.MeshStandardMaterial({ map: wood, roughness: .38, metalness: .04 })); desk.position.set(0, -.8, 2); desk.receiveShadow = true; s.add(desk);
    const matT = new THREE.Mesh(new RoundedBoxGeometry(18, .1, 11, 2, .05), new THREE.MeshStandardMaterial({ map: grain(256, 256, '#24323f', ['#1c2833', '#30404f'], 900, 2), roughness: .75 })); matT.position.set(-4, .05, 4.5); matT.receiveShadow = true; s.add(matT);
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(90, 1.2, .3), mat('#3b2c22')); skirt.position.set(0, .6, -8.85); s.add(skirt);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(90, 50), mat('#9b8572', { roughness: 1 })); wall.position.set(0, 20, -9); s.add(wall);
    const PW = 7, PH = 9.2, top = PH + 1.2;
    const board = new THREE.Mesh(new RoundedBoxGeometry(PW + 1, PH + 2.2, .5, 3, .2), mat('#8a2b22', { roughness: .45 })); board.position.set(0, PH / 2 + .9, -.55); board.castShadow = true; s.add(board);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(PW + 1.4, .5, 3.4), mat('#5a1c16')); stand.position.set(0, .25, -.6); stand.castShadow = true; s.add(stand);
    for (let k = -2; k <= 2; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(.34, .08, 10, 24), mat('#d8d8d8', { metalness: .95, roughness: .2 })); r.position.set(k * 1.35, top + .05, -.15); r.rotation.y = PI / 2; s.add(r); }
    const lang = o.lang(), months = { uz: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'], ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] }[lang];
    const backM = new THREE.MeshStandardMaterial({ color: '#ece6d8', roughness: .95, side: THREE.BackSide });
    const P = ev.map((e, k) => {
      const m = /^(\d{3,4})(?:\.(\d\d))?(?:\.(\d\d))?$/.exec(e.date || ''), yr = m ? m[1] : '', mo = m && m[2] ? months[+m[2] - 1] : '', dy = m && m[3] ? String(+m[3]) : '';
      // twice the pixels of before, so the small text stays sharp on a projector (owner 2026-12-24: "why is the text blurry")
      const t = canvasTex(1440, 1880, (g, w, h) => { g.scale(2, 2); w /= 2; h /= 2;
        g.fillStyle = '#fbf8f1'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.035)'; for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 1);
        g.fillStyle = e.col || '#b23a3a'; g.fillRect(0, 0, w, 160); g.fillStyle = '#fff'; g.textAlign = 'center';
        fit(g, yr ? (mo ? mo + ' ' + yr : yr) : dateL(e.date), w * .86, 70, 800); g.fillText(yr ? (mo ? mo + ' ' + yr : yr) : dateL(e.date), w / 2, 108);
        g.fillStyle = '#1e2430'; g.font = `900 ${dy ? 250 : 120}px ${FONT}`; if (dy) g.fillText(dy, w / 2, 410);
        g.font = `${dy ? 80 : 160}px ${EMO}`; g.fillText(e.ic || '•', w / 2, dy ? 505 : 400);
        g.fillStyle = '#1e2430'; g.font = `800 42px ${FONT}`; const tl = wrap(g, tx(e.t), w / 2, dy ? 585 : 520, w * .86, 50, 2);
        // the story: the largest size that fits the rest of the page
        const y0 = (dy ? 585 : 520) + tl * 50 + 18, room = h - 40 - y0, words = tx(e.d).split(/\s+/); let fs = 30;
        for (fs = 34; fs > 22; fs -= 2) { g.font = `500 ${fs}px ${FONT}`; let ln = 1, cur = ''; words.forEach(wd => { const q = cur ? cur + ' ' + wd : wd; if (g.measureText(q).width > w * .86 && cur) { ln++; cur = wd; } else cur = q; }); if (ln * fs * 1.28 <= room) break; }
        g.fillStyle = 'rgba(22,26,36,.92)'; g.font = `600 ${fs}px ${FONT}`; wrap(g, tx(e.d), w / 2, y0 + fs, w * .86, fs * 1.28, 12);
        for (let x = 40; x < w; x += 36) { g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.arc(x, 172, 5, 0, 6.283); g.fill(); }
      }); t.anisotropy = 16; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
      const geo = new THREE.PlaneGeometry(PW, PH, 18, 24); geo.translate(0, -PH / 2, 0);
      const pv = new THREE.Group(), pg = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, roughness: .9, side: THREE.FrontSide }));
      // the back of a page is plain paper, not the print seen through a mirror
      const back = new THREE.Mesh(geo, backM); back.castShadow = true; pv.add(back);
      pg.castShadow = true; pg.receiveShadow = true; pv.add(pg); s.add(pv); pg.userData.base = geo.attributes.position.array.slice();
      const hang = new THREE.Vector3(0, top, -.2 + (n - k) * .012), pile = new THREE.Vector3(7.5 + Math.sin(k * 2.3) * 1, .03 + k * .03, -6 + Math.cos(k * 1.7) * .7);
      return { pv, pg, hang, pile, rz: (Math.random() - .5) * .7, u: 0 };
    });
    // a tear-off page: the hand takes its lower right corner and peels it up and away round a curl (a cylinder whose axis runs
    // across the page and moves up it); the page comes free at the perforation, drifts down to the desk swaying like paper
    // and lies flat on the pile (owner 2026-12-24: "the animation of the calendar being torn away is bad")
    const CN = new THREE.Vector2(.5, -1).normalize(), DMIN = Math.min(0, -PW / 2 * CN.x), DMAX = PW / 2 * CN.x + PH * -CN.y;
    function curl(p, c) { const g = p.pg.geometry, P = g.attributes.position, B = p.pg.userData.base, R = .9, dl = DMAX - c * (DMAX - DMIN) * 1.05;
      if (p.c === c) return; p.c = c;
      for (let v = 0; v < P.count; v++) { const x = B[3 * v], y = B[3 * v + 1], d = x * CN.x + y * CN.y; let nd = d, z = 0;
        if (c > 0 && d > dl) { const a = (d - dl) / R; if (a < PI) { nd = dl + R * Math.sin(a); z = R * (1 - Math.cos(a)); } else { nd = dl - (d - dl - PI * R); z = 2 * R; } }
        P.setXYZ(v, x + CN.x * (nd - d), y + CN.y * (nd - d), z); }
      P.needsUpdate = true; g.computeVertexNormals(); }
    // owner 2026-12-24 ("why is the page going inside the calendar? just a normal tearing down of a paper"): the page is pulled
    // forward from its bottom edge, hinged at the perforation, its corner bending a little; it tears off, comes away towards the
    // reader (never back into the board), sways down and lies on the pile
    function put(p) { const u = p.u;
      if (u < .4) { const k = ease(u / .4); curl(p, k * .22); p.pv.position.copy(p.hang); p.pv.rotation.set(-k * .5, 0, 0); }
      else { const k = (u - .4) / .6, e = ease(k); curl(p, .22 * (1 - ease(Math.min(1, k * 2))));
        p.pv.position.lerpVectors(p.hang, p.pile, e); p.pv.position.z += Math.sin(k * PI) * 5 + (1 - e) * .6; p.pv.position.y += Math.sin(k * PI) * .8 * (1 - k); p.pv.position.x += Math.sin(k * PI * 2) * 1.0 * (1 - k);
        p.pv.rotation.set(-.5 + (-PI / 2 + .5) * e + Math.sin(k * PI * 3) * .25 * (1 - k), 0, p.rz * e + Math.sin(k * PI * 2) * .25 * (1 - k)); } }
    P.forEach(put);
    // owner 2026-12-24: "better lamp, cup, pen and notebook; the lamp must light what it points at": a real banker's lamp (Noah), a real
    // cup of coffee (JoeDev) and real fountain pens (Kai Xiang), all Sketchfab CC BY. The lamp stands at the left with its green shade
    // over the desk; a spot from under the shade lights the calendar and the notepaper, and the light pool shows on the desk
    const LP = new THREE.Vector3(-9.8, 0, -4.6), CUP = new THREE.Vector3(-9.6, 0, 5.4);
    const lamp = new THREE.SpotLight(0xffe2b0, 420, 70, .62, .5, 1.3); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.bias = -.0004; s.add(lamp, lamp.target);
    lamp.position.copy(LP).add(new THREE.Vector3(0, 9, 0)); lamp.target.position.copy(LP);
    const bulb = glow('#ffe7b0', 4, .9); s.add(bulb); bulb.position.copy(lamp.position);
    model('dlamp').then(m => { const b0 = new THREE.Box3().setFromObject(m), k = 11 / (b0.max.y - b0.min.y); m.scale.multiplyScalar(k); m.rotation.y = -.35; m.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(m), c = bb.getCenter(new THREE.Vector3()); m.position.set(LP.x - c.x, -bb.min.y, LP.z - c.z); m.traverse(q => { if (q.isMesh) q.castShadow = true; }); s.add(m);
      // the light sits inside the green shade (the top quarter of the model) and points straight down, as a banker's lamp does:
      // its pool lies on the desk under the shade (owner 2026-12-24: "the lamp is not pointed there at all")
      m.updateMatrixWorld(true); const b1 = new THREE.Box3().setFromObject(m), Ht = b1.max.y - b1.min.y, sh = new THREE.Box3();
      m.traverse(q => { if (!q.isMesh) return; const bq = new THREE.Box3().setFromObject(q); if (bq.min.y > b1.min.y + Ht * .7) sh.union(bq); });
      if (sh.isEmpty()) sh.copy(b1); const c1 = sh.getCenter(new THREE.Vector3());
      lamp.position.set(c1.x, sh.min.y + .15, c1.z); lamp.target.position.set(c1.x, 0, c1.z + .4); lamp.angle = .78; lamp.penumbra = .6; lamp.distance = 30;
      bulb.position.copy(lamp.position); bulb.scale.multiplyScalar(.5); }).catch(() => {});
    model('dcup').then(m => { const b0 = new THREE.Box3().setFromObject(m), k = 4.6 / Math.max(b0.max.x - b0.min.x, b0.max.z - b0.min.z); m.scale.multiplyScalar(k); m.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(m), c = bb.getCenter(new THREE.Vector3()); m.position.set(CUP.x - c.x, -bb.min.y + .02, CUP.z - c.z); m.traverse(q => { if (q.isMesh) { q.castShadow = q.receiveShadow = true; } }); s.add(m); }).catch(() => {});
    const steamT = canvasTex(64, 64, (g, w, h) => { const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    const steam = Array.from({ length: 7 }, () => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamT, transparent: true, depthWrite: false, opacity: 0 })); s.add(m); return m; });
    // no pens on the desk any more (owner 2026-12-24: "remove the 2 pens")
    function go(i, dur = 1500) {
      const ch = P.map((p, k) => (k < i ? 1 : 0) !== p.u ? k : -1).filter(k => k >= 0), lo = Math.min(...ch), hi = Math.max(...ch);
      P.forEach((p, k) => { const want = k < i ? 1 : 0; if (p.u === want) return; const a = p.u, delay = dur ? (want ? k - lo : hi - k) * 280 : 0;
        tween(dur ? 2600 : 1, q => { p.u = a + (want - a) * q; put(p); }, delay); });
      camAt(new THREE.Vector3(-1.5 + (i % 2 ? .6 : -.6), PH * .7, 19), new THREE.Vector3(.5, PH * .5, 0), dur ? 1400 : 0);
    }
    function tick(t) { steam.forEach((m, k) => { const q = (t * .25 + k / steam.length) % 1; m.position.set(CUP.x + Math.sin(t * 1.3 + k * 2) * .25 * q, CUP.y + 2.2 + q * 3, CUP.z + Math.cos(t + k) * .2 * q); m.material.opacity = .22 * Math.sin(q * PI); m.scale.setScalar(.6 + q * 1.6); }); }
    return tlOut(s, go, tick, sc, { min: 6, far: 200 });
  };

  // ------------------------------------------------------------------------------------------- timeline: a museum gallery
  // a long hall with a painting for each event; the visitor walks to the next frame and a spotlight finds it
  STY.tl.gallery = sc => {
    // a museum hall: marble floor, panelled walls, a coffered ceiling, velvet ropes; each event is a painting in a carved gilt frame
    // with a brass picture light, and its label is a card on the wall beside it. The painting is a painted scene with the event's
    // emblem: no face is drawn, as no true likeness survives for most of these people (a real portrait is used where one is given).
    const ev = sc.ev, n = ev.length, gap = 11, s = stage('#1a1614', 34, 120); s.background = col('#1a1614'); dim(s, .42, .3); s.environment = envMap(); s.environmentIntensity = .25;
    const len = n * gap + 26, z0 = 9, W = 16, Hh = 10;
    const marble = canvasTex(512, 512, (g, w, h) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#e9e3d6' : '#2c2622'; g.fillRect(x * 128, y * 128, 128, 128);
        g.strokeStyle = (x + y) % 2 ? 'rgba(150,140,125,.35)' : 'rgba(200,190,170,.18)'; g.lineWidth = 1; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(x * 128 + Math.random() * 128, y * 128); g.bezierCurveTo(x * 128 + Math.random() * 128, y * 128 + 40, x * 128 + Math.random() * 128, y * 128 + 90, x * 128 + Math.random() * 128, y * 128 + 128); g.stroke(); } } });
    marble.wrapS = marble.wrapT = THREE.RepeatWrapping; marble.repeat.set(W / 4, len / 4);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(W, len), new THREE.MeshStandardMaterial({ map: marble, roughness: .18, metalness: .05 })); fl.rotation.x = -PI / 2; fl.position.z = z0 - len / 2; fl.receiveShadow = true; s.add(fl);
    const wallT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#5a2430'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) { g.fillStyle = 'rgba(255,215,160,.06)'; g.beginPath(); g.moveTo(x + 16, y + 4); g.lineTo(x + 28, y + 16); g.lineTo(x + 16, y + 28); g.lineTo(x + 4, y + 16); g.fill(); } });   // damask
    wallT.wrapS = wallT.wrapT = THREE.RepeatWrapping; wallT.repeat.set(len / 4, 2);
    const wood = mat('#3a2418', { roughness: .45 }), goldM = new THREE.MeshStandardMaterial({ color: 0xc9a23a, metalness: .95, roughness: .28 }), gold2 = new THREE.MeshStandardMaterial({ color: 0x9c7a26, metalness: .9, roughness: .4 });
    [-1, 1].forEach(sd => { const w = new THREE.Mesh(new THREE.PlaneGeometry(len, Hh), new THREE.MeshStandardMaterial({ map: wallT, roughness: .9 })); w.position.set(sd * W / 2, Hh / 2, z0 - len / 2); w.rotation.y = -sd * PI / 2; w.receiveShadow = true; s.add(w);
      const dado = new THREE.Mesh(new THREE.BoxGeometry(.25, 2.2, len), wood); dado.position.set(sd * (W / 2 - .12), 1.1, z0 - len / 2); s.add(dado);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(.4, .14, len), wood); cap.position.set(sd * (W / 2 - .2), 2.25, z0 - len / 2); s.add(cap);
      for (let z = z0 - 2; z > z0 - len; z -= 2.4) { const p = new THREE.Mesh(new THREE.BoxGeometry(.06, 1.4, 1.8), mat('#4a2e1e', { roughness: .5 })); p.position.set(sd * (W / 2 - .27), 1.1, z); s.add(p); }   // the wainscot's panels
      const corn = new THREE.Mesh(new THREE.BoxGeometry(.6, .35, len), mat('#e8dfcc', { roughness: .6 })); corn.position.set(sd * (W / 2 - .3), Hh - .18, z0 - len / 2); s.add(corn); });
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, len), mat('#efe7d6', { roughness: .8 })); ceil.rotation.x = PI / 2; ceil.position.set(0, Hh, z0 - len / 2); s.add(ceil);
    for (let z = z0 - 3; z > z0 - len; z -= 6) { const beam = new THREE.Mesh(new THREE.BoxGeometry(W, .45, .5), mat('#e2d8c2', { roughness: .7 })); beam.position.set(0, Hh - .22, z); s.add(beam);
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(.5, .7, .25, 20), new THREE.MeshBasicMaterial({ color: 0xfff1d6 })); lamp.position.set(0, Hh - .5, z - 3); s.add(lamp); }
    // velvet ropes on brass posts along both sides of the walk
    const postG = new THREE.LatheGeometry([[0, 0], [.32, 0], [.3, .08], [.08, .14], [.06, 1.0], [.12, 1.05], [.1, 1.12], [0, 1.16]].map(([x, y]) => new THREE.Vector2(x, y)), 18), ropeM = mat('#7a1020', { roughness: .7 });
    [-1, 1].forEach(sd => { const xs = sd * (W / 2 - 2.6); let prev = null; for (let z = z0 - 1; z > z0 - len + 4; z -= 3.6) { const p = new THREE.Mesh(postG, goldM); p.position.set(xs, 0, z); p.castShadow = true; s.add(p);
      if (prev !== null) { const a = new THREE.Vector3(xs, 1.05, prev), b = new THREE.Vector3(xs, 1.05, z), m = a.clone().lerp(b, .5); m.y = .72; s.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, m, b), 16, .05, 6), ropeM)); } prev = z; } });
    // a bench in the middle of the hall
    const bench = new THREE.Group(); bench.add(new THREE.Mesh(new RoundedBoxGeometry(3.4, .35, 1.1, 3, .1), mat('#6b1a24', { roughness: .8 }))); bench.children[0].position.y = .75;
    [[-1.4, -.4], [1.4, -.4], [-1.4, .4], [1.4, .4]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(.06, .05, .6, 8), goldM); l.position.set(x, .3, z); bench.add(l); }); bench.position.set(0, 0, z0 - len / 2); s.add(bench);
    const paintCanvas = (e, k) => canvasTex(600, 760, (c, w, h) => {   // a painted scene: sky, far hills, land, the emblem in a medallion, brush strokes and craquelure
      const base = col(e.col || '#3a6ea5'), hsl = {}; base.getHSL(hsl); const tone = (l, s2 = 0) => `hsl(${Math.round(hsl.h * 360)},${Math.round(clamp(hsl.s * 100 * .7 + s2, 10, 80))}%,${Math.round(l)}%)`;
      const sky = c.createLinearGradient(0, 0, 0, h * .62); sky.addColorStop(0, tone(28)); sky.addColorStop(1, '#e9d6a8'); c.fillStyle = sky; c.fillRect(0, 0, w, h);
      c.globalAlpha = .5; for (let i = 0; i < 18; i++) { c.fillStyle = 'rgba(255,248,230,.5)'; c.beginPath(); c.ellipse(Math.random() * w, h * (.08 + Math.random() * .3), 40 + Math.random() * 80, 10 + Math.random() * 16, 0, 0, 6.283); c.fill(); } c.globalAlpha = 1;
      [[.5, tone(38, -10), 30], [.58, tone(30, -15), 22], [.66, '#6b5a3a', 14]].forEach(([y0, cc, amp], L) => { c.fillStyle = cc; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 10) c.lineTo(x, h * y0 + Math.sin(x * .012 + L * 2 + k) * amp + Math.sin(x * .041 + L) * amp * .4); c.lineTo(w, h); c.fill(); });
      const gr = c.createLinearGradient(0, h * .66, 0, h); gr.addColorStop(0, '#7a6a42'); gr.addColorStop(1, '#3d3220'); c.fillStyle = gr; c.fillRect(0, h * .74, w, h * .26);
      for (let i = 0; i < 2200; i++) { const x = Math.random() * w, y = Math.random() * h; c.strokeStyle = `rgba(${Math.random() < .5 ? '255,245,220' : '40,30,20'},.06)`; c.lineWidth = 2 + Math.random() * 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 6 + Math.random() * 10, y + (Math.random() - .5) * 5); c.stroke(); }   // brush strokes
      const cx = w / 2, cy = h * .42, R = w * .22; c.fillStyle = 'rgba(20,16,12,.35)'; c.beginPath(); c.arc(cx + 6, cy + 8, R, 0, 6.283); c.fill();
      const md = c.createRadialGradient(cx - R * .3, cy - R * .3, 4, cx, cy, R); md.addColorStop(0, '#fff6dc'); md.addColorStop(1, tone(60, 10)); c.fillStyle = md; c.beginPath(); c.arc(cx, cy, R, 0, 6.283); c.fill();
      c.strokeStyle = '#b8902a'; c.lineWidth = 9; c.stroke(); c.strokeStyle = '#f2d77a'; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, R - 8, 0, 6.283); c.stroke();
      c.font = `${Math.round(R * 1.05)}px ${EMO}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(e.ic || '•', cx, cy + R * .06);
      c.strokeStyle = 'rgba(60,40,20,.12)'; c.lineWidth = .8; for (let i = 0; i < 160; i++) { const x = Math.random() * w, y = Math.random() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (Math.random() - .5) * 30, y + (Math.random() - .5) * 30); c.stroke(); }   // craquelure
      const vg = c.createRadialGradient(w / 2, h / 2, h * .3, w / 2, h / 2, h * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(30,18,8,.45)'); c.fillStyle = vg; c.fillRect(0, 0, w, h); });
    const card = e => canvasTex(520, 360, (c, w, h) => { c.fillStyle = '#f4efe2'; c.fillRect(0, 0, w, h); c.strokeStyle = '#b9ad94'; c.lineWidth = 4; c.strokeRect(8, 8, w - 16, h - 16);
      c.fillStyle = '#7a1f12'; c.textAlign = 'center'; fit(c, dateL(e.date), w * .8, 46, 800, SERIF); c.fillText(dateL(e.date), w / 2, 70);
      c.fillStyle = '#2a2118'; c.font = `700 30px ${SERIF}`; wrap(c, tx(e.t), w / 2, 122, w * .84, 34, 2); c.fillStyle = 'rgba(40,30,20,.8)'; c.font = `500 23px ${FONT}`; wrap(c, tx(e.d), w / 2, 210, w * .84, 28, 4); });
    // the carved gilt frame: an outer moulding, a beaded inner moulding and a dark liner, all mitred boxes
    const frame = (g, w, h) => { [[.5, .34, goldM, .0], [.22, .48, gold2, .24], [.12, .2, mat('#1c1410', { roughness: .9 }), .4]].forEach(([b, d, m, inset]) => { const W2 = w + 2 * (.62 - inset), H2 = h + 2 * (.62 - inset);
      [[0, H2 / 2 - b / 2, W2, b], [0, -H2 / 2 + b / 2, W2, b], [W2 / 2 - b / 2, 0, b, H2], [-W2 / 2 + b / 2, 0, b, H2]].forEach(([x, y, ww, hh]) => { const bar = new THREE.Mesh(new RoundedBoxGeometry(ww, hh, d, 2, Math.min(b, d) * .35), m); bar.position.set(x, y, d / 2 - .05); bar.castShadow = true; g.add(bar); }); });
      for (const [x, y] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const r = new THREE.Mesh(new THREE.SphereGeometry(.26, 14, 10), goldM); r.position.set(x * (w / 2 + .62 - .25), y * (h / 2 + .62 - .25), .38); r.scale.z = .6; g.add(r); } };   // rosettes at the corners
    const F = ev.map((e, k) => {
      const sd = k % 2 ? 1 : -1, z = -k * gap, g = new THREE.Group(); g.position.set(sd * (W / 2 - .02), 5.1, z); g.rotation.y = -sd * PI / 2; s.add(g);
      // a real picture (e.img: a painting or a photo from Wikimedia Commons, models/p_<k>.js) takes the frame in its own shape, with a
      // brass plaque under it saying what it shows; until it loads (or without one) the frame holds the painted emblem
      const im = e.img, ph = im ? (im.a > 1.1 ? 4.3 : 4.94) : 4.94, pw = im ? Math.min(7.6, ph * im.a) : 3.9, t = paintCanvas(e, k);
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), new THREE.MeshStandardMaterial({ map: t, roughness: .55, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .05 })); pic.position.z = .06; g.add(pic); frame(g, pw, ph);
      if (im) {
        rawData('p_' + im.k).then(bin => createImageBitmap(new Blob([bin], { type: 'image/webp' }), { imageOrientation: 'flipY' })).then(bm => {
          const T = new THREE.Texture(bm); T.flipY = false; T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 8; T.needsUpdate = true;
          pic.material.map = pic.material.emissiveMap = T; pic.material.needsUpdate = true; pic.userData.real = true; }).catch(() => {});
        const pq = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(pw, 4.6), .62), new THREE.MeshStandardMaterial({ map: canvasTex(900, 120, (c, w, h) => {
          const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#d9b968'); gr.addColorStop(1, '#a8842e'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#6e531a'; c.lineWidth = 4; c.strokeRect(6, 6, w - 12, h - 12); c.fillStyle = '#2a1e0a'; c.textAlign = 'center'; c.font = `600 25px ${SERIF}`; wrap(c, tx(im.cap), w / 2, 48, w * .92, 30, 3); }), metalness: .5, roughness: .35 }));
        pq.position.set(0, -ph / 2 - 1.05, .04); g.add(pq); }
      const lampG = new THREE.Group(); const arm = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .9, 6), goldM); arm.rotation.x = PI / 2; arm.position.set(0, 0, .45); const hood = new THREE.Mesh(new THREE.CylinderGeometry(.16, .2, 2.4, 14, 1, false, 0, PI), goldM); hood.rotation.z = PI / 2; hood.position.set(0, 0, .9);
      const glowS = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .12), new THREE.MeshBasicMaterial({ color: 0xfff1c9, transparent: true, opacity: .15 })); glowS.rotation.x = PI / 2; glowS.position.set(0, -.12, .9); lampG.add(arm, hood, glowS); lampG.position.set(0, ph / 2 + .95, 0); g.add(lampG);
      const lab2 = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.18), new THREE.MeshStandardMaterial({ map: card(e), roughness: .8 })); lab2.position.set(pw / 2 + 1.75, -1.4, .03); g.add(lab2);
      return { g, pic, glowS, sd, z }; });
    if (ev.some(e => e.img)) { const c = document.createElement('div'); c.className = 'hcr'; c.textContent = tx({ uz: 'Rasmlar: Wikimedia Commons (jamoat mulki, CC BY-SA 4.0; hist/m/LICENSE.md)', ru: 'Изображения: Wikimedia Commons (общественное достояние, CC BY-SA 4.0; hist/m/LICENSE.md)', en: 'Pictures: Wikimedia Commons (public domain, CC BY-SA 4.0; hist/m/LICENSE.md)' }); ov.appendChild(c); }
    const spot = new THREE.SpotLight(0xfff0d6, 120, 30, .42, .7, 1.2); spot.castShadow = true;   // owner 2026-12-23: softer, so the light does not wash out the picture
    s.add(spot, spot.target);
    const fill = new THREE.PointLight(0xffd9a0, 40, 30); s.add(fill);
    const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 600 }, () => [(Math.random() - .5) * W * .8, Math.random() * Hh, z0 - Math.random() * len]).flat(), 3)), new THREE.PointsMaterial({ color: 0xfff1d6, size: .05, transparent: true, opacity: .5, depthWrite: false })); s.add(dust);
    function go(i, dur = 2600) {
      const f = F[i], cx = -f.sd * 2.2, p = new THREE.Vector3(cx, 4.6, f.z + 7.8), tg = new THREE.Vector3(f.sd * (W / 2 - .6), 4.7, f.z + .4);
      camAt(p, tg, dur);
      const a = spot.position.clone(), b = new THREE.Vector3(f.sd * 2.5, Hh - .6, f.z + 2), at = spot.target.position.clone();
      tween(dur, k => { spot.position.lerpVectors(a, b, k); spot.target.position.lerpVectors(at, new THREE.Vector3(f.sd * (W / 2), 5.1, f.z), k); fill.position.set(0, 7, spot.position.z + 3); });
      F.forEach((x, k) => { const e0 = x.pic.material.emissiveIntensity, e1 = k === i ? .22 : .04, o0 = x.glowS.material.opacity, o1 = k === i ? .95 : .15; tween(1200, q => { x.pic.material.emissiveIntensity = e0 + (e1 - e0) * q; x.glowS.material.opacity = o0 + (o1 - o0) * q; }, k === i ? dur * .6 : 0); });
    }
    return tlOut(s, go, t => { dust.rotation.y = Math.sin(t * .05) * .02; dust.position.y = Math.sin(t * .3) * .2; }, sc, { min: 2, far: 200 });
  };


  // ------------------------------------------------------------------------------------------- timeline: a spiral tower
  STY.tl.helix = sc => {
    const ev = sc.ev, n = ev.length, s = stage('#dce7f2', 60, 220); s.background = skyTex('#8fb6dc', '#f3efe6', '#cfe0ee');
    const step = 2.6, R = 6.5, H = n * step + 6;
    // a park: hills of grass, real trees round a paved square, mountains far off, clouds; the column stands on three steps
    s.userData.sun.position.set(-30, 70, 40); s.userData.sun.intensity = 2.3; const hg = parkland(s, 340, 30); const clouds = cloudsOver(s, 9, 80, 160);
    const plaza = new THREE.Mesh(new THREE.CircleGeometry(16, 64), new THREE.MeshStandardMaterial({ map: grain(512, 512, '#d9cfbd', ['#bfb39c', '#e8e0cf'], 1500, 4), roughness: .9 })); plaza.rotation.x = -PI / 2; plaza.position.y = .03; plaza.receiveShadow = true; s.add(plaza);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(16, .25, 8, 90), mat('#b9a98c')); ring.rotation.x = PI / 2; s.add(ring);
    [0, 1, 2].forEach(k => { const st = new THREE.Mesh(new THREE.CylinderGeometry(4.2 - k * .7, 4.4 - k * .7, .35, 48), new THREE.MeshStandardMaterial({ map: marbleTex(), roughness: .4 })); st.position.y = .17 + k * .35; st.receiveShadow = st.castShadow = true; s.add(st); });
    for (let k = 0; k < 14; k++) { const a = k / 14 * PI * 2 + .1, r = 31 + (k % 3) * 5, x = Math.cos(a) * r, z = Math.sin(a) * r, t = realTree(9 + (k % 4) * 1.6, k + 1); t.position.set(x, hg(x, z) - .2, z); s.add(t); }
    const colm = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 2.1, H, 48, 1), new THREE.MeshStandardMaterial({ map: marbleTex(), roughness: .35 })); { const cp = colm.geometry.attributes.position; for (let k = 0; k < cp.count; k++) { const x = cp.getX(k), z = cp.getZ(k), a = Math.atan2(z, x), f = 1 - .035 * Math.pow(Math.abs(Math.cos(a * 12)), 3); cp.setX(k, x * f); cp.setZ(k, z * f); } colm.geometry.computeVertexNormals(); } colm.position.y = H / 2 + 1; colm.castShadow = true; s.add(colm);   // fluted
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
    function go(i, dur = 2400) {
      const a = u, b = n > 1 ? i / (n - 1) : 0; tlMark(Ls, i);
      tween(dur, k => { u = a + (b - a) * k; orb.position.copy(cur.getPointAt(Math.min(.9999, u))).add(new THREE.Vector3(0, .7, 0)); lit.geometry.setDrawRange(0, Math.floor(ln * u / 6) * 6); });
      D.forEach((d, k) => { const e1 = k === i ? .9 : k < i ? .3 : .04; d.disc.material.emissiveIntensity = e1; const s0 = d.g.scale.x, s1 = k === i ? 1.18 : 1; tween(600, q => d.g.scale.setScalar(s0 + (s1 - s0) * q)); });
      const p = D[i].p, dir = new THREE.Vector3(p.x, 0, p.z).normalize(); camAt(p.clone().add(dir.multiplyScalar(17)).add(new THREE.Vector3(0, 4.5, 0)), new THREE.Vector3(p.x * .45, p.y + .6, p.z * .45), dur);
    }
    orb.position.copy(cur.getPointAt(0));
    return tlOut(s, go, t => { SWAY.value = t; cap.rotation.y = t * .4; orb.position.y += Math.sin(t * 2.2) * .004; }, sc, { min: 5, far: 700 });
  };

  // ------------------------------------------------------------------------------------------- timeline: an unrolling scroll
  STY.tl.scroll = sc => {
    const ev = sc.ev, n = ev.length, SW = 6.2, Wt = n * SW, SH = 6.4, s = stage('#2a2018', 50, 160); s.background = skyTex('#3c2f24', '#140e0a'); dim(s, .6, 1.3);
    const tbl = new THREE.Mesh(new THREE.BoxGeometry(Wt + 40, 1, 30), new THREE.MeshStandardMaterial({ map: woodTex('#5a3a22', '#2e1b0c'), roughness: .55 })); tbl.material.map.repeat.set(3, 1); tbl.position.y = -.5; tbl.receiveShadow = true; s.add(tbl);
    const PX = 640, tex = canvasTex(Math.min(8192, PX * n), 660, (g, w, h) => {
      const sw = w / n; g.fillStyle = '#ead7aa'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 2600; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(120,80,30,.06)' : 'rgba(255,250,230,.08)'; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 2 + Math.random() * 14, 0, 6.283); g.fill(); }
      const ed = g.createLinearGradient(0, 0, 0, h); ed.addColorStop(0, 'rgba(110,70,25,.35)'); ed.addColorStop(.08, 'rgba(110,70,25,0)'); ed.addColorStop(.92, 'rgba(110,70,25,0)'); ed.addColorStop(1, 'rgba(110,70,25,.35)'); g.fillStyle = ed; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { const x = Math.random() * w, y = Math.random() * h, r = 6 + Math.random() * 30, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(150,100,40,.10)'); gr.addColorStop(1, 'rgba(150,100,40,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }   // foxing
      g.strokeStyle = 'rgba(120,85,40,.12)'; g.lineWidth = .8; for (let i = 0; i < 900; i++) { const x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 6 + Math.random() * 14, y + (Math.random() - .5) * 3); g.stroke(); }   // fibres
      for (const top of [true, false]) { g.fillStyle = 'rgba(92,58,22,.55)'; g.beginPath(); g.moveTo(0, top ? 0 : h); for (let x = 0; x <= w; x += 6) g.lineTo(x, top ? 3 + Math.abs(Math.sin(x * .05) * 4 + Math.sin(x * .013) * 5) : h - 3 - Math.abs(Math.sin(x * .047) * 4 + Math.sin(x * .011) * 5)); g.lineTo(w, top ? 0 : h); g.fill(); }   // worn, darker edges
      g.strokeStyle = '#7a4b1c'; g.lineWidth = 3; g.strokeRect(10, 14, w - 20, h - 28); g.lineWidth = 1.2; g.strokeRect(20, 24, w - 40, h - 48);
      ev.forEach((e, k) => { const x = k * sw; if (k) { g.strokeStyle = 'rgba(122,75,28,.6)'; g.setLineDash([6, 8]); g.beginPath(); g.moveTo(x, 50); g.lineTo(x, h - 50); g.stroke(); g.setLineDash([]); }
        g.fillStyle = '#7a1f12'; g.beginPath(); g.arc(x + sw / 2, 70, 26, 0, 6.283); g.fill(); g.fillStyle = '#ead7aa'; g.font = `800 26px ${SERIF}`; g.textAlign = 'center'; g.fillText(String(k + 1), x + sw / 2, 79);
        g.fillStyle = '#3b2412'; paintEvent(g, e, x, 30, sw, h - 40, { ink: '#3b2412', dateC: '#7a1f12', fam: SERIF, icY: .3, dateY: .45, titleY: .56, descY: .78 }); });
    });
    tex.wrapS = THREE.ClampToEdgeWrapping;
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(1, SH, 1, 24), new THREE.MeshStandardMaterial({ map: tex, roughness: .95, side: THREE.DoubleSide })); strip.rotation.x = -PI / 2; strip.position.y = .55; strip.receiveShadow = true; s.add(strip);
    { const sp = strip.geometry.attributes.position; for (let k = 0; k < sp.count; k++) { const y = sp.getY(k) / (SH / 2); sp.setZ(k, Math.pow(Math.abs(y), 6) * .35); } strip.geometry.computeVertexNormals(); }   // the long edges curl up a little, as old paper does
    const x0 = -Wt / 2;
    // a roller: the paper wound on it (the edge of each turn shows), a dark wooden rod with turned handles and brass caps
    const rollT = canvasTex(256, 64, (g, w, h) => { g.fillStyle = '#e2cc98'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 3) { g.fillStyle = `rgba(120,85,40,${(.08 + Math.random() * .12).toFixed(2)})`; g.fillRect(x, 0, 1, h); } }); rollT.wrapS = rollT.wrapT = THREE.RepeatWrapping;
    const knobG = new THREE.LatheGeometry([[0, 0], [.32, 0], [.36, .12], [.26, .3], [.3, .5], [.42, .72], [.34, .95], [.16, 1.08], [0, 1.12]].map(([x, y]) => new THREE.Vector2(x, y)), 24);
    function roller(c) { const g = new THREE.Group(), r = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, SH + .3, 40), new THREE.MeshStandardMaterial({ map: rollT, roughness: .85 }));
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, SH + 1.6, 14), mat(c, { roughness: .35 })); g.add(r, rod);
      [-1, 1].forEach(sd => { const k = new THREE.Mesh(knobG, mat(c, { roughness: .3, metalness: .1 })); k.position.y = sd * (SH / 2 + .75); k.scale.y = sd; g.add(k);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(.17, 12, 8), new THREE.MeshStandardMaterial({ color: 0xc9a23a, metalness: .9, roughness: .3 })); cap.position.y = sd * (SH / 2 + 1.9); g.add(cap); });
      g.rotation.x = PI / 2; g.position.y = .6; g.children.forEach(m => { m.castShadow = true; }); g.userData.roll = r; s.add(g); return g; }
    const left = roller('#3e1f0c'), right = roller('#3e1f0c'); left.position.x = x0 - .5;
    // a red silk cord with a tassel, tied to the left roller
    const cord = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, .9, SH / 2 - .4), new THREE.Vector3(-.6, .4, SH / 2 + .4), new THREE.Vector3(-1.2, .05, SH / 2 + 1.4)]), 20, .06, 6), mat('#9b1c1c', { roughness: .6 }));
    const tas = new THREE.Mesh(new THREE.ConeGeometry(.22, .7, 10), mat('#9b1c1c', { roughness: .8 })); tas.position.set(-1.25, .08, SH / 2 + 1.7); tas.rotation.x = PI / 2; [cord, tas].forEach(m => { m.position.x += x0 - .5; m.castShadow = true; s.add(m); });
    const ink = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1.1, 1.6, 20), mat('#1c2330', { roughness: .2, metalness: .3 })); ink.position.set(x0 - 4, .8, -SH / 2 - 2); s.add(ink);
    const quill = new THREE.Mesh(new THREE.ConeGeometry(.35, 6, 8), mat('#f2efe8', { roughness: .8 })); quill.position.set(x0 - 3.6, 3, -SH / 2 - 2); quill.rotation.z = -.35; s.add(quill);
    const candle = new THREE.Mesh(new THREE.CylinderGeometry(.5, .55, 3, 16), mat('#efe3c8')); candle.position.set(x0 - 5, 1.5, SH / 2 + 3); s.add(candle);
    const flame = glow('#ffb347', 2.2, .9); flame.position.set(x0 - 5, 3.4, SH / 2 + 3); s.add(flame); const cl = new THREE.PointLight(0xffb347, 60, 26); cl.position.copy(flame.position); s.add(cl);
    let rev = 0;
    function put() { const w = Math.max(.001, rev) * Wt, rr = .32 + .4 * (1 - rev), rl = .36 + .12 * rev; strip.scale.x = w; strip.position.x = x0 + w / 2; tex.repeat.x = Math.max(.001, rev); tex.offset.x = 0; right.position.x = x0 + w + rr * .9; right.userData.roll.scale.set(rr, 1, rr); left.userData.roll.scale.set(rl, 1, rl); right.userData.roll.rotation.y = -w / rr; rollT.offset.x = -w * .2; }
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
    // a railway across the Uzbek countryside: rows of poplars, cotton fields, villages, the mountains far behind. Up to the last
    // stop it is a 1990s diesel train; at the high-speed event (🚄) it becomes a white Afrosiyob-like train (owner, 2026-12-23)
    const ev = sc.ev, n = ev.length, gap = 36, s = stage('#dfe9ef', 90, 330); s.background = skyTex('#5d9fd6', '#f6efe0', '#b9d6ea');
    s.userData.sun.position.set(60, 70, 40); s.userData.sun.color.set('#fff1d6'); s.userData.sun.intensity = 2.2; s.environment = envMap(); s.environmentIntensity = .9;
    const sunG = glow('#fff4d0', 60, .55); sunG.position.set(220, 90, -260); s.add(sunG);
    const fast = ev.findIndex(e => e.ic === '🚄'), NEW = fast < 0 ? n : fast;
    const st = ev.map((e, k) => new THREE.Vector3(k * gap, 0, Math.sin(k * .6) * 5));
    const path = new THREE.CatmullRomCurve3([st[0].clone().add(new THREE.Vector3(-gap * 1.5, 0, 0)), ...st, st[n - 1].clone().add(new THREE.Vector3(gap * 1.5, 0, 0))]);
    const L = path.getLength(), up = new THREE.Vector3(0, 1, 0), X0 = -gap * 2, X1 = n * gap + gap;
    // ground: soft green-brown fields
    const gt = grain(512, 512, '#9bb36e', ['#8aa55e', '#b0c27f', '#7f9a55', '#c2b58a'], 3000, 6); gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(16, 8);
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(900, 500), new THREE.MeshStandardMaterial({ map: gt, roughness: 1 })); gr.rotation.x = -PI / 2; gr.position.set(n * gap / 2, 0, 0); gr.receiveShadow = true; s.add(gr);
    // cotton fields: green rows dotted with white bolls, beside the track
    const cot = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#7a6a4c'; g.fillRect(0, 0, w, h); for (let y = 8; y < h; y += 32) { g.fillStyle = '#4f7a35'; g.fillRect(0, y, w, 18); for (let x = 0; x < w; x += 9) { g.fillStyle = Math.random() < .55 ? '#f7f5ee' : '#3f6a2c'; g.beginPath(); g.arc(x + Math.random() * 4, y + 4 + Math.random() * 10, 2.6, 0, 6.283); g.fill(); } } });
    cot.wrapS = cot.wrapT = THREE.RepeatWrapping;
    for (let k = 0; k < 9; k++) { const w = 26 + Math.random() * 18, d = 14 + Math.random() * 10, f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: cot.clone(), roughness: 1 })); f.material.map.repeat.set(w / 8, d / 8); f.material.map.needsUpdate = true;
      f.rotation.x = -PI / 2; f.position.set(X0 + 10 + k * (X1 - X0) / 9, .03, (k % 2 ? 1 : -1) * (16 + d / 2 + Math.random() * 6)); f.receiveShadow = true; s.add(f); }
    // ballast, sleepers and two rails
    const bal = new THREE.Mesh(ribbon(path, 3.6, 500), mat('#a39a8c', { roughness: 1 })); bal.position.y = .04; bal.receiveShadow = true; s.add(bal);
    const ns = Math.floor(L / .9), sl = new THREE.InstancedMesh(new THREE.BoxGeometry(.45, .16, 2.9), mat('#4a3a2e'), ns), M = new THREE.Matrix4(), Q = new THREE.Quaternion();
    for (let k = 0; k < ns; k++) { const u = k / ns, p = path.getPointAt(u), d = path.getTangentAt(u); Q.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(d.x, 0, d.z).normalize()); M.compose(p.clone().setY(.13), Q, new THREE.Vector3(1, 1, 1)); sl.setMatrixAt(k, M); } sl.receiveShadow = true; s.add(sl);
    const off = (sd, y = .3) => { const pp = []; for (let k = 0; k <= 400; k++) { const u = k / 400, p = path.getPointAt(u), d = path.getTangentAt(u), nr = new THREE.Vector3().crossVectors(d, up).normalize(); pp.push(p.clone().add(nr.multiplyScalar(sd)).setY(y)); } return new THREE.CatmullRomCurve3(pp); };
    [-.72, .72].forEach(sd => s.add(new THREE.Mesh(new THREE.TubeGeometry(off(sd), 800, .08, 6), mat('#c9ced4', { metalness: .9, roughness: .25 }))));
    // catenary poles and the wire, on one side
    const poleM = mat('#7d858c', { metalness: .6, roughness: .5 });
    for (let k = 0; k < Math.floor(L / 9); k++) { const u = k * 9 / L, p = path.getPointAt(u), d = path.getTangentAt(u), nr = new THREE.Vector3().crossVectors(d, up).normalize(), g = new THREE.Group(); g.position.copy(p.clone().add(nr.multiplyScalar(-2.6))); g.rotation.y = Math.atan2(-d.z, d.x);
      const po = new THREE.Mesh(new THREE.CylinderGeometry(.09, .12, 4.4, 6), poleM); po.position.y = 2.2; const arm = new THREE.Mesh(new THREE.BoxGeometry(.08, .08, 2.8), poleM); arm.position.set(0, 4.05, 1.3); g.add(po, arm); s.add(g); }
    s.add(new THREE.Mesh(new THREE.TubeGeometry(off(0, 3.95), 600, .025, 4), mat('#3a3f44')));
    // poplars (terak) in long rows, round mulberries and fruit trees, flat-roofed village houses
    const trunkM = mat('#6b5a45'), popM = mat('#3d6b33', { roughness: .9 }), popM2 = mat('#4c7d3a', { roughness: .9 }), mulM = mat('#5b8c3f', { roughness: .9 });
    const pop = new THREE.InstancedMesh(new THREE.CylinderGeometry(.01, .9, 9, 7), popM, 420), popT = new THREE.InstancedMesh(new THREE.CylinderGeometry(.12, .16, 2.2, 5), trunkM, 420); let pn = 0;
    [13, 44].forEach((z, r) => { for (let x = X0; x < X1 && pn < 420; x += 2.2 + Math.random() * 1.2) { if (Math.random() < .12) { x += 6; continue; } const h = .8 + Math.random() * .45, zz = z + (Math.random() - .5) * 1.2 + (r < 2 ? Math.sin(x * .6 / gap) * 5 : 0);
      M.compose(new THREE.Vector3(x, 1.6 + 4.5 * h, zz), new THREE.Quaternion(), new THREE.Vector3(1, h, 1)); pop.setMatrixAt(pn, M); M.compose(new THREE.Vector3(x, 1.1, zz), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1)); popT.setMatrixAt(pn, M); pn++; } });
    pop.count = popT.count = pn; pop.visible = popT.visible = false;
    // owner 2026-12-23: real trees, not cones: the oak model (Sketchfab, CC BY), in a row behind the line and scattered further back
    model('tree').then(m0 => { const b = new THREE.Box3().setFromObject(m0), H0 = b.max.y - b.min.y;
      for (let k = 0; k < 34; k++) { const x = X0 + 4 + k * (X1 - X0 - 8) / 33 + (Math.random() - .5) * 3, z = k % 3 ? 15 + Math.random() * 4 : 34 + Math.random() * 30, hh = 7 + Math.random() * 4, m = k ? m0.clone() : m0;
        m.scale.setScalar(hh / H0); m.position.set(x, gy(x, z) - b.min.y * hh / H0 - hh * .11, z); m.rotation.y = Math.random() * 6; s.add(m); } }).catch(() => {});
    const mul = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.7, 1), mulM, 120), mulT = new THREE.InstancedMesh(new THREE.CylinderGeometry(.2, .28, 1.8, 6), trunkM, 120);
    for (let k = 0; k < 120; k++) { const x = X0 + Math.random() * (X1 - X0), z = 24 + Math.random() * 60, sc2 = .7 + Math.random() * .7;
      M.compose(new THREE.Vector3(x, 2.4 * sc2, z), new THREE.Quaternion(), new THREE.Vector3(sc2, sc2 * .85, sc2)); mul.setMatrixAt(k, M); M.compose(new THREE.Vector3(x, .9 * sc2, z), new THREE.Quaternion(), new THREE.Vector3(sc2, sc2, sc2)); mulT.setMatrixAt(k, M); }
    mul.visible = mulT.visible = false;
    const wall = mat('#d9c3a0', { roughness: 1 }), roof = mat('#8d7656', { roughness: 1 }), door = mat('#2f6f8f');
    for (let k = 0; k < 26; k++) { const g = new THREE.Group(), w = 3 + Math.random() * 3, d = 3 + Math.random() * 2; g.position.set(X0 + Math.random() * (X1 - X0), 0, (k % 2 ? 1 : -1) * (30 + Math.random() * 30)); g.rotation.y = Math.random() * PI;
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, 2.2, d), wall); b.position.y = 1.1; const r = new THREE.Mesh(new THREE.BoxGeometry(w + .4, .25, d + .4), roof); r.position.y = 2.3; const dr = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1.4), door); dr.position.set(0, .7, d / 2 + .01);
      [b, r].forEach(m => { m.castShadow = m.receiveShadow = true; }); g.add(b, r, dr); s.add(g); }
    // the mountains: three layers, fading into the haze, snow on the far peaks
    [[170, 30, '#7f9bb0', true], [130, 20, '#8eaa9a', false], [100, 12, '#9db58f', false]]   /* in front of the camera, behind the stations (owner 2026-12-24: the background was empty) */.forEach(([z, hh, c, snow], li) => { for (let k = 0; k < 11; k++) { const h = hh * (.7 + Math.random() * .6), r = h * (1.3 + Math.random() * .6), x = X0 - 40 + k * (X1 - X0 + 80) / 10 + Math.random() * 12;
      const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 9), mat(c, { roughness: 1, flatShading: true })); m.position.set(x, h / 2 - 1, z - Math.random() * 15); s.add(m);
      if (snow) { const cap = new THREE.Mesh(new THREE.ConeGeometry(r * .32, h * .32, 9), mat('#f4f7fa', { roughness: .8, flatShading: true })); cap.position.set(x, h - h * .16 - 1, m.position.z); s.add(cap); } } });
    // stations: a platform, a building with arched windows and a blue dome-like roof, the event's board
    const U = k => (k + 1.5) / (n + 2), STROT = 0;
    const arch = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#efe4cc'; g.fillRect(0, 0, w, h); g.fillStyle = '#c9b48a'; g.fillRect(0, h - 26, w, 26); for (let k = 0; k < 4; k++) { const x = 40 + k * 120; g.fillStyle = '#2f5f7a'; g.beginPath(); g.moveTo(x, h - 40); g.lineTo(x, 110); g.arc(x + 40, 110, 40, PI, 0); g.lineTo(x + 80, h - 40); g.closePath(); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke(); } });
    const SN = ev.map((e, k) => { const u = U(k), p = path.getPointAt(u), d = path.getTangentAt(u), nr = new THREE.Vector3().crossVectors(d, up).normalize(), g = new THREE.Group(); g.position.copy(p.clone().add(nr.clone().multiplyScalar(4.4))); g.rotation.y = Math.atan2(-d.z, d.x); s.add(g);
      const pf = new THREE.Mesh(new THREE.BoxGeometry(11, .75, 3), mat('#cfc8ba')); pf.position.y = .37; pf.receiveShadow = pf.castShadow = true; g.add(pf);
      const edge = new THREE.Mesh(new THREE.BoxGeometry(11, .06, .3), mat('#f1c40f')); edge.position.set(0, .78, -1.35); g.add(edge);
      // the station building: a real classical station (Sketchfab, CC BY; hist/m/LICENSE.md), behind the platform (owner 2026-12-24: bigger stations)
      model('station').then(m => { const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3()), k = 14 / Math.max(sz.x, sz.z); m.scale.setScalar(k); m.rotation.y = STROT;
        const b2 = new THREE.Box3().setFromObject(m), c = b2.getCenter(new THREE.Vector3()); m.position.set(-c.x, .75 - b2.min.y, 1.5 + (b2.max.z - b2.min.z) / 2 - c.z); g.add(m); }).catch(() => {});
      // the topic of the stop as a big icon over the dome (owner 2026-12-23: what each stop is about, at a glance)
      const icT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(w / 2, h / 2, w * .46, 0, PI * 2); c.fill(); c.lineWidth = 12; c.strokeStyle = e.col || '#1d6fa5'; c.stroke();
        c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '150px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; c.fillText(e.ic || '•', w / 2, h / 2 + 8); });
      const icon = new THREE.Sprite(new THREE.SpriteMaterial({ map: icT })); icon.scale.setScalar(2.6); icon.position.set(0, 8.4, 6); g.add(icon);
      const can = new THREE.Mesh(new THREE.BoxGeometry(9, .15, 2.4), mat('#5a6670')); can.position.set(0, 3.2, .2); g.add(can); [-4, 0, 4].forEach(x => { const c2 = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 2.4, 6), mat('#5a6670')); c2.position.set(x, 2, .2); g.add(c2); });
      const sign = canvasTex(512, 160, (c, w, h) => { c.fillStyle = '#1f3b5c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#fff'; c.textAlign = 'center'; fit(c, longDate(e.date), w * .88, 70, 800); c.fillText(longDate(e.date), w / 2, 104); });
      [0, PI].forEach(r => { const sb = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.44), new THREE.MeshBasicMaterial({ map: sign })); sb.rotation.y = r; sb.position.set(-2.6, 3.95, .2 + (r ? -.02 : .02)); g.add(sb); });
      g.scale.setScalar(1.45); return { g, p, top: g.position.clone().add(new THREE.Vector3(0, 12.2, 0)) }; });
    const Ls = tlLabels(ev, i => SN[i].top, 'tlc big');
    // the trains
    const cabGlass = new THREE.MeshStandardMaterial({ color: 0x1b2a36, roughness: .15, metalness: .6 }), dark = mat('#22262b', { roughness: .6, metalness: .4 }), bogieM = mat('#2b2e33', { roughness: .7, metalness: .5 });
    function wheels(g, xs, z = .78, r = .42) { xs.forEach(x => [-z, z].forEach(zz => { const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .16, 18), bogieM); w.rotation.x = PI / 2; w.position.set(x, r + .12, zz); g.add(w); })); }
    function oldLoco() { const g = new THREE.Group(), green = mat('#2f5d3a', { roughness: .55, metalness: .2 }), yel = mat('#e9c46a', { roughness: .5 }), red = mat('#a33b2f', { roughness: .5 });
      const body = new THREE.Mesh(new RoundedBoxGeometry(6.4, 2.5, 2.2, 2, .14), green); body.position.y = 2.15; g.add(body);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(6.42, .24, 2.22), yel); stripe.position.y = 1.55; g.add(stripe);
      [3.2, -3.2].forEach(x => { const f = new THREE.Mesh(new THREE.BoxGeometry(.1, .8, 1.7), cabGlass); f.position.set(x + Math.sign(x) * .02, 2.75, 0); g.add(f); const bb = new THREE.Mesh(new THREE.BoxGeometry(.25, .5, 2.2), red); bb.position.set(x + Math.sign(x) * .1, 1.05, 0); g.add(bb); });
      for (let k = 0; k < 5; k++) { const v = new THREE.Mesh(new THREE.BoxGeometry(.6, .5, 2.24), dark); v.position.set(-1.8 + k * .9, 2.65, 0); g.add(v); }
      const rf = new THREE.Mesh(new THREE.BoxGeometry(5.6, .2, 1.8), dark); rf.position.y = 3.5; g.add(rf); const ex = new THREE.Mesh(new THREE.CylinderGeometry(.18, .22, .5, 10), dark); ex.position.set(.6, 3.8, 0); g.add(ex); g.userData.ex = ex;
      const fr = new THREE.Mesh(new THREE.BoxGeometry(6.6, .4, 1.9), dark); fr.position.y = .85; g.add(fr); wheels(g, [-2.4, -1.6, 1.6, 2.4]); g.userData.len = 6.8; return g; }
    function oldCoach() { const g = new THREE.Group(), green = mat('#3c6e47', { roughness: .6, metalness: .15 });
      const body = new THREE.Mesh(new RoundedBoxGeometry(7.6, 2.4, 2.2, 2, .12), green); body.position.y = 2.1; g.add(body);
      const win = new THREE.Mesh(new THREE.BoxGeometry(6.8, .55, 2.24), new THREE.MeshStandardMaterial({ color: 0xf3e2b3, emissive: 0xffd27a, emissiveIntensity: .25, roughness: .3 })); win.position.y = 2.5; g.add(win);
      const st2 = new THREE.Mesh(new THREE.BoxGeometry(7.62, .12, 2.22), mat('#e9c46a')); st2.position.y = 1.7; g.add(st2); const rf = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 7.6, 16, 1, false, 0, PI), mat('#6c7a72')); rf.rotation.z = PI / 2; rf.rotation.x = -PI / 2; rf.scale.set(1, .35, 1); rf.position.y = 3.3; g.add(rf);
      const fr = new THREE.Mesh(new THREE.BoxGeometry(7.4, .35, 1.9), dark); fr.position.y = .85; g.add(fr); wheels(g, [-2.9, -2.2, 2.2, 2.9], .78, .38); g.userData.len = 8; return g; }
    function fastHead() { const g = new THREE.Group(), white = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: .22, metalness: .35 }), blue = mat('#1d6fa5', { roughness: .3, metalness: .3 });
      const body = new THREE.Mesh(new RoundedBoxGeometry(6, 2.3, 2.3, 4, .5), white); body.position.set(-.6, 2, 0); g.add(body);
      const nose = new THREE.Mesh(new THREE.SphereGeometry(1.15, 32, 20), white); nose.scale.set(3.1, .95, 1); nose.position.set(2.4, 1.88, 0); g.add(nose);
      const glass = new THREE.Mesh(new THREE.SphereGeometry(1.16, 24, 16, 0, PI * 2, 0, PI * .42), cabGlass); glass.scale.set(1.5, .8, .82); glass.rotation.z = -1.05; glass.position.set(3.2, 2.3, 0); g.add(glass);
      const band = new THREE.Mesh(new THREE.BoxGeometry(6, .5, 2.33), cabGlass); band.position.set(-.8, 2.45, 0); g.add(band);
      const sb = new THREE.Mesh(new THREE.BoxGeometry(9.2, .22, 2.34), blue); sb.position.set(.2, 1.5, 0); g.add(sb); const sb2 = new THREE.Mesh(new THREE.BoxGeometry(8.6, .08, 2.35), mat('#2ec4b6')); sb2.position.set(0, 1.3, 0); g.add(sb2);
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(8.4, .5, 2.1), dark); skirt.position.set(.4, .85, 0); g.add(skirt); wheels(g, [-2.6, -1.8, 1.6, 2.4], .78, .36); g.userData.len = 8.8; return g; }
    function fastCoach() { const g = new THREE.Group(), white = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: .22, metalness: .35 });
      const body = new THREE.Mesh(new RoundedBoxGeometry(5.6, 2.1, 2.3, 4, .45), white); body.position.y = 1.9; g.add(body);
      const band = new THREE.Mesh(new THREE.BoxGeometry(5.2, .5, 2.33), cabGlass); band.position.y = 2.3; g.add(band);
      const sb = new THREE.Mesh(new THREE.BoxGeometry(5.62, .22, 2.34), mat('#1d6fa5')); sb.position.y = 1.5; g.add(sb); const sb2 = new THREE.Mesh(new THREE.BoxGeometry(5.62, .08, 2.35), mat('#2ec4b6')); sb2.position.y = 1.3; g.add(sb2);
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(5.4, .45, 2.1), dark); skirt.position.y = .82; g.add(skirt); wheels(g, [2.4], .78, .34); g.userData.len = 5.8; return g; }
    // a real model laid along the track: scaled to its length, turned so its length runs along x, centred, wheels on the rails
    function realCar(name, len) { const g = new THREE.Group(); g.userData.len = len;
      model(name).then(m => { const box = new THREE.Box3().setFromObject(m), sz = box.getSize(new THREE.Vector3()), inner = new THREE.Group(); inner.add(m);
        m.scale.setScalar(len / Math.max(sz.x, sz.z)); if (sz.z > sz.x) inner.rotation.y = PI / 2;
        const b2 = new THREE.Box3().setFromObject(inner), c2 = b2.getCenter(new THREE.Vector3()); inner.position.set(-c2.x, -b2.min.y + .12, -c2.z);
        m.traverse(o => { if (o.isMesh) { o.castShadow = true; } }); g.add(inner); }).catch(() => {});
      return g; }
    function makeTrain(isNew) { const cars = isNew ? [fastHead(), fastCoach(), fastCoach(), fastCoach(), fastCoach()] : [realCar('chs2', 10.5), realCar('pcar', 11), realCar('pcar', 11)];
      cars.forEach(c => { c.traverse(m => { if (m.isMesh) { m.castShadow = true; } }); s.add(c); }); return cars; }
    const trains = [makeTrain(false), makeTrain(true)]; let era = 0; trains[1].forEach(c => { c.visible = false; });
    const flash = glow('#ffffff', 1, 0); s.add(flash);
    const puffs = []; for (let k = 0; k < 22; k++) { const p = glow('#ffffff', 1, 0); p.material.blending = THREE.NormalBlending; p.material.color.set('#9a9a9a'); s.add(p); puffs.push({ p, t: -1 }); }
    let u = U(0), moving = false;
    function put() { const cars = trains[era]; let back = 0; cars.forEach((c, k) => { if (k) back += (cars[k - 1].userData.len + c.userData.len) / 2 + .25; const q = clamp(u - back / L, .001, .999), p = path.getPointAt(q), d = path.getTangentAt(q); c.position.copy(p).setY(.2); c.rotation.y = Math.atan2(-d.z, d.x); }); }
    function setEra(e2) { if (e2 === era) return; const from = trains[era], to = trains[e2]; era = e2; put();
      const c0 = from[0].position.clone(); flash.position.copy(c0).add(new THREE.Vector3(0, 2, 0));
      tween(900, k => { flash.material.opacity = Math.sin(k * PI) * .95; flash.scale.setScalar(6 + k * 26); from.forEach(c => c.scale.setScalar(Math.max(.01, 1 - k))); to.forEach(c => { c.visible = true; c.scale.setScalar(Math.max(.01, k)); }); }, 0, () => { from.forEach(c => { c.visible = false; c.scale.setScalar(1); }); to.forEach(c => c.scale.setScalar(1)); }); }
    function go(i, dur) { dur = dur === 0 ? 0 : 2300; /* owner, 2026-12-24: about 2-2.5 s from station to station, smooth */ const a = u, b = U(i); tlMark(Ls, i); moving = a !== b; const want = i >= NEW ? 1 : 0;
      if (want !== era && b < a) setEra(want);   // going back in time: the old train returns at once
      tween(dur, k => { u = a + (b - a) * ease(k); put(); if (want !== era && k > .55) setEra(want); }, 0, () => { moving = false; });
      const p = path.getPointAt(b), d = path.getTangentAt(b), nr = new THREE.Vector3().crossVectors(d, up).normalize();
      camAt(p.clone().add(nr.clone().multiplyScalar(-34)).add(new THREE.Vector3(-8, 12, 0)), p.clone().add(new THREE.Vector3(0, 4.2, 0)).add(nr.multiplyScalar(5)), dur); }
    let pk = 0;
    function tick(t, dt) { dt = dt || .016; const ex = era ? null : trains[0][0].userData.ex;
      if (ex && moving && Math.random() < .45) { const q = puffs[pk++ % puffs.length]; q.t = 0; q.p.position.copy(ex.getWorldPosition(new THREE.Vector3())).add(new THREE.Vector3(0, .4, 0)); }
      puffs.forEach(q => { if (q.t < 0) return; q.t += dt; q.p.position.y += dt * 1.3; q.p.scale.setScalar(.6 + q.t * 2); q.p.material.opacity = Math.max(0, .4 - q.t * .25); if (q.t > 1.8) { q.t = -1; q.p.material.opacity = 0; } });
      sunG.material.opacity = .5 + Math.sin(t * .6) * .05; }
    put();
    return tlOut(s, go, tick, sc, { min: 6, far: 700 });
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

  // ------------------------------------------------------------------------------------------- timeline: an old history book
  // a large book on a desk by candlelight: each step turns a page; the left page shows the era's sign and date, the right one
  // its story and where it stands among all the eras (owner, 2026-12-23: instead of the layers of earth)
  function parchment(g, w, h) { g.fillStyle = '#f1e4c4'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1600; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(140,100,50,.05)' : 'rgba(255,250,235,.08)'; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 2 + Math.random() * 18, 0, 6.283); g.fill(); }
    const gr = g.createRadialGradient(w / 2, h / 2, h * .3, w / 2, h / 2, h * .75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(110,70,20,.28)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#8b5e2b'; g.lineWidth = 6; g.strokeRect(40, 40, w - 80, h - 80); g.lineWidth = 2; g.strokeRect(54, 54, w - 108, h - 108);
    g.fillStyle = '#8b5e2b'; [[54, 54], [w - 54, 54], [54, h - 54], [w - 54, h - 54]].forEach(([x, y]) => { g.save(); g.translate(x, y); g.rotate(PI / 4); g.fillRect(-11, -11, 22, 22); g.restore(); }); }
  STY.tl.book = sc => {
    const ev = sc.ev, n = ev.length, s = stage('#2a1a10', 0, 0); s.fog = null; s.background = skyTex('#3a2414', '#120a05'); dim(s, .35, .6);
    const W = 6, H = 8, PW = 768, PH = 1024, R2 = Math.random;
    // one parchment, drawn once; every page starts from a copy of it (owner, 2026-12-23: the page lagged while it turned)
    const PARCH = document.createElement('canvas'); PARCH.width = PW; PARCH.height = PH; parchment(PARCH.getContext('2d'), PW, PH);
    const page = draw => { const t = canvasTex(PW, PH, (g, w, h) => { g.drawImage(PARCH, 0, 0); draw(g, w, h); }); try { R.initTexture(t); } catch (e) { } return t; };
    const LC = {}, RC = {};
    function leftPage(k) { if (LC[k]) return LC[k]; return LC[k] = page((g, w, h) => { if (k < 0) return; const e = ev[k], c = e.col || '#8b5e2b';
      g.strokeStyle = c; g.lineWidth = 10; g.beginPath(); g.arc(w / 2, 400, 200, 0, 6.283); g.stroke(); g.lineWidth = 3; g.beginPath(); g.arc(w / 2, 400, 222, 0, 6.283); g.stroke();
      for (let i = 0; i < 24; i++) { const a = i * PI / 12; g.fillStyle = c; g.beginPath(); g.arc(w / 2 + Math.cos(a) * 240, 400 + Math.sin(a) * 240, 7, 0, 6.283); g.fill(); }
      g.textAlign = 'center';
      // the flag of Uzbekistan is drawn (a flag emoji shows as two letters on Windows)
      // whole, in its true 1 : 2 proportion, inside the medallion (owner 2026-12-24: "the flag doesn't fit")
      if (e.ic === '🇺🇿') { g.save(); g.shadowColor = 'rgba(60,40,20,.35)'; g.shadowBlur = 10; g.shadowOffsetY = 4; g.fillStyle = '#fff'; g.fillRect(w / 2 - 150, 325, 300, 150); g.restore();
        g.save(); g.translate(w / 2 - 150, 325); FLAGS.uz(g, 300, 150); g.restore(); g.strokeStyle = 'rgba(60,40,20,.55)'; g.lineWidth = 2; g.strokeRect(w / 2 - 150, 325, 300, 150); }
      else { g.font = `190px ${EMO}`; g.fillText(e.ic || '•', w / 2, 470); }
      g.fillStyle = '#4a2c10'; fit(g, dateL(e.date), w - 160, 84, 800, SERIF); g.fillText(dateL(e.date), w / 2, 760);
      g.font = `italic 30px ${SERIF}`; g.fillStyle = '#7a5530'; g.fillText(`${k + 1} / ${n}`, w / 2, 900); }); }
    function rightPage(k) { if (RC[k]) return RC[k]; return RC[k] = page((g, w, h) => { if (k < 0 || k >= n) return; const e = ev[k];
      g.fillStyle = '#3a2410'; g.textAlign = 'center'; g.font = `800 58px ${SERIF}`; const lines = wrap(g, tx(e.t), w / 2, 175, w - 150, 66, 3);
      const y0 = 175 + lines * 66 - 20; g.strokeStyle = '#8b5e2b'; g.lineWidth = 3; g.beginPath(); g.moveTo(180, y0); g.lineTo(w - 180, y0); g.stroke(); g.fillStyle = '#8b5e2b'; g.beginPath(); g.arc(w / 2, y0, 8, 0, 6.283); g.fill();
      // the story: the largest size whose lines fit above the line of eras
      const room = 790 - (y0 + 60); let fs = 48; for (; fs > 28; fs -= 2) { g.font = `500 ${fs}px ${SERIF}`; const words = tx(e.d).split(/\s+/); let ln = 1, cur = ''; words.forEach(wd => { const t = cur ? cur + ' ' + wd : wd; if (g.measureText(t).width > w - 170 && cur) { ln++; cur = wd; } else cur = t; }); if (ln * fs * 1.32 <= room) break; }
      g.fillStyle = '#4a3420'; g.font = `500 ${fs}px ${SERIF}`; wrap(g, tx(e.d), w / 2, y0 + 60, w - 170, fs * 1.32, 14);
      const x0 = 110, x1 = w - 110, yy = 850; g.strokeStyle = '#8b5e2b'; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, yy); g.lineTo(x1, yy); g.stroke();
      ev.forEach((q, j) => { const x = x0 + (x1 - x0) * j / Math.max(1, n - 1); g.fillStyle = j === k ? (e.col || '#b23a3a') : j < k ? '#8b5e2b' : '#d8c49a'; g.beginPath(); g.arc(x, yy, j === k ? 16 : 9, 0, 6.283); g.fill(); });
      g.font = `600 22px ${SERIF}`; g.fillStyle = '#7a5530'; g.textAlign = 'left'; g.fillText(dateL(ev[0].date), x0 - 20, yy + 48); g.textAlign = 'right'; g.fillText(dateL(ev[n - 1].date), x1 + 20, yy + 48); }); }
    // draw the pages ahead, a few at a time, so no turn waits for one
    { let k = -1; const ahead = () => { if (k >= n) return; leftPage(k); rightPage(k); k++; setTimeout(ahead, 30); }; setTimeout(ahead, 200); }
    // the desk: a thick top with a rounded edge, a leather writing mat
    const wood = woodTex('#5a3518', '#2a170a'); wood.repeat.set(2, 1);
    const desk = new THREE.Mesh(new RoundedBoxGeometry(46, 1.6, 30, 4, .5), new THREE.MeshStandardMaterial({ map: wood, roughness: .45, metalness: .05 })); desk.position.y = -.8; desk.receiveShadow = true; s.add(desk);
    const inlay = new THREE.Mesh(new THREE.BoxGeometry(44.4, .02, 28.4), new THREE.MeshStandardMaterial({ map: woodTex('#6b4020', '#3a200d'), roughness: .5 })); inlay.position.y = .005; inlay.receiveShadow = true; s.add(inlay);
    const matTop = new THREE.Mesh(new RoundedBoxGeometry(22, .12, 14, 2, .05), new THREE.MeshStandardMaterial({ map: grain(256, 256, '#2f4a32', ['#263d29', '#3a5a3d'], 900, 2), roughness: .8 })); matTop.position.set(0, .06, .3); matTop.receiveShadow = true; s.add(matTop);
    // the open book: leather boards, a page block and the two open pages
    // owner 2026-12-23: the wide board under the book looked like a wooden frame; thin covers that just show at the edges now
    const leather = mat('#5b1f17', { roughness: .6 }); [-1, 1].forEach(k => { const cv = new THREE.Mesh(new RoundedBoxGeometry(W + .12, .1, H + .24, 2, .04), leather); cv.position.set(k * (W / 2 + .05), .26, 0); cv.castShadow = true; s.add(cv); });
    const block = new THREE.Mesh(new THREE.BoxGeometry(2 * W + .2, .5, H + .1), mat('#e8dbb8', { roughness: .9 })); block.position.y = .55; block.castShadow = true; s.add(block);
    const pageMat = t => new THREE.MeshStandardMaterial({ map: t, roughness: .9 });
    const L0 = new THREE.Mesh(new THREE.PlaneGeometry(W, H), pageMat(leftPage(-1))), R0 = new THREE.Mesh(new THREE.PlaneGeometry(W, H), pageMat(rightPage(0)));
    [[L0, -W / 2], [R0, W / 2]].forEach(([m, x]) => { m.rotation.set(-PI / 2, 0, 0); m.position.set(x, .81, 0); m.receiveShadow = true; s.add(m); });
    // the page that turns: bent along its width as it goes over the spine
    const SEG = 30, fg = new THREE.PlaneGeometry(W, H, SEG, 1); fg.translate(W / 2, 0, 0); const base = fg.attributes.position.array.slice();
    const bgeo = new THREE.BufferGeometry(); bgeo.setIndex(fg.index); bgeo.setAttribute('position', fg.attributes.position); bgeo.setAttribute('normal', fg.attributes.normal);
    { const uv = fg.attributes.uv.array.slice(); for (let v = 0; v < uv.length; v += 2) uv[v] = 1 - uv[v]; bgeo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); }   // the back is seen mirrored
    const front = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ map: leftPage(-1), side: THREE.FrontSide, roughness: .9 })), back = new THREE.Mesh(bgeo, new THREE.MeshStandardMaterial({ map: leftPage(-1), side: THREE.BackSide, roughness: .9 }));   /* a map from the start: a later swap needs no shader rebuild (the white flash) */
    const flip = new THREE.Group(); flip.add(front, back); flip.position.y = .83; flip.visible = false; s.add(flip);
    function bend(th) { const ps = fg.attributes.position; for (let v = 0; v < ps.count; v++) { const u = base[v * 3], z = base[v * 3 + 1], a = th - .55 * Math.sin(th) * (u / W); ps.setXYZ(v, u * Math.cos(a), u * Math.sin(a), -z); } ps.needsUpdate = true; fg.computeVertexNormals(); }
    // a stack of books behind, each with a coloured cover, a page block and gold bands on the spine
    [['#2d4a6b', 4.6, 6.2], ['#6b2d2d', 4.2, 5.8], ['#2f5a3a', 4.8, 6.6], ['#7a5a2a', 4, 5.4]].reduce((y, [c, w2, d2], k) => { const t = .9 + k * .1, g = new THREE.Group(); g.position.set(-10.5 + (k % 2) * .4, y + t / 2, -6 + k * .2); g.rotation.y = (R2() - .5) * .3; s.add(g);
      const cv = new THREE.Mesh(new RoundedBoxGeometry(w2, t, d2, 2, .08), mat(c, { roughness: .55 })), pg = new THREE.Mesh(new THREE.BoxGeometry(w2 - .25, t - .16, d2 - .1), mat('#ece0c2', { roughness: .9 })); pg.position.x = .14;
      [-.3, .3].forEach(z => { const b = new THREE.Mesh(new THREE.BoxGeometry(.03, t * .9, .18), mat('#d4af37', { metalness: .9, roughness: .25 })); b.position.set(-w2 / 2 - .005, 0, z * d2 * .7); g.add(b); });
      [cv, pg].forEach(m => { m.castShadow = m.receiveShadow = true; g.add(m); }); return y + t; }, 0);
    // a brass candelabra with three candles, and a short candle in a dish; wax runs down each candle
    const brass = mat('#b08d57', { metalness: .85, roughness: .28 }), wax = mat('#f4ead2', { roughness: .5 }), flames = [];
    function candle(x, y, z, h) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.32, .34, h, 20), wax); c.position.set(x, y + h / 2, z); c.castShadow = true; s.add(c);
      for (let d = 0; d < 5; d++) { const a = R2() * PI * 2, l = .3 + R2() * h * .45, dr = new THREE.Mesh(new THREE.CapsuleGeometry(.06, l, 3, 6), wax); dr.position.set(x + Math.cos(a) * .32, y + h - l / 2 - .05, z + Math.sin(a) * .32); s.add(dr); }
      const wick = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .25, 6), mat('#222')); wick.position.set(x, y + h + .1, z); s.add(wick);
      const f = new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffd27a })); f.scale.set(1, 2.4, 1); f.position.set(x, y + h + .38, z); s.add(f);
      const gl = glow('#ffcf70', 1.6, .95), g2 = glow('#ff9a3c', 6, .3); gl.position.copy(f.position); g2.position.copy(f.position); s.add(gl, g2); flames.push({ f, gl, g2, ph: R2() * 6 }); }
    { const X = 10, Z = -4.2; const foot = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.5, .35, 32), brass); foot.position.set(X, .18, Z); const stem = new THREE.Mesh(new THREE.CylinderGeometry(.16, .22, 3.6, 16), brass); stem.position.set(X, 2.1, Z);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(.38, 16, 12), brass); knob.position.set(X, 1.2, Z); const arm = new THREE.Mesh(new THREE.TorusGeometry(1.6, .11, 10, 32, PI), brass); arm.position.set(X, 3.9, Z); arm.rotation.set(0, 0, PI);
      [foot, stem, knob, arm].forEach(m => { m.castShadow = true; s.add(m); });
      [[-1.6, 3.9, 2.6], [0, 3.9, 3.2], [1.6, 3.9, 2.3]].forEach(([dx, y, h]) => { const cup = new THREE.Mesh(new THREE.CylinderGeometry(.48, .3, .35, 20), brass); cup.position.set(X + dx, y + .17, Z); s.add(cup); candle(X + dx, y + .3, Z, h); }); }
    { const X = -9.2, Z = 5; const dish = new THREE.Mesh(new THREE.CylinderGeometry(1.1, .9, .18, 32), brass); dish.position.set(X, .09, Z); const ring = new THREE.Mesh(new THREE.TorusGeometry(.35, .07, 8, 20), brass); ring.position.set(X + 1.15, .2, Z); ring.rotation.y = PI / 2; s.add(dish, ring); candle(X, .18, Z, 1.2); }
    const light = new THREE.PointLight(0xffb866, 90, 60, 1.5); light.position.set(10, 8.5, -4.2); light.castShadow = true; s.add(light);
    const light2 = new THREE.PointLight(0xffa850, 25, 25, 1.6); light2.position.set(-9.2, 2.6, 5); s.add(light2);
    // a glass inkwell with ink, and a feather quill standing in it
    { const X = -9.6, Z = .6; const glass = new THREE.Mesh(new THREE.CylinderGeometry(.75, .9, 1.1, 8), new THREE.MeshPhysicalMaterial({ color: 0xcfe0e6, roughness: .05, transmission: .6, transparent: true, opacity: .55, thickness: .5 })); glass.position.set(X, .55, Z);
      const inkM = new THREE.Mesh(new THREE.CylinderGeometry(.65, .8, .7, 8), new THREE.MeshStandardMaterial({ color: 0x0c1420, roughness: .15 })); inkM.position.set(X, .4, Z); const cap = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .25, 16), brass); cap.position.set(X, 1.2, Z); s.add(inkM, glass, cap);
      const fT = canvasTex(64, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#f3efe6'; g.lineWidth = 1.5; for (let y = 40; y < h - 10; y += 3) { const half = Math.sin((y - 40) / (h - 50) * PI) * w * .48 + 3; g.beginPath(); g.moveTo(w / 2, y); g.lineTo(w / 2 - half, y - 10); g.moveTo(w / 2, y); g.lineTo(w / 2 + half * .8, y - 9); g.stroke(); } g.strokeStyle = '#cfc6b4'; g.lineWidth = 3; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke(); });
      const quill = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 6), new THREE.MeshStandardMaterial({ map: fT, transparent: true, alphaTest: .1, side: THREE.DoubleSide, roughness: .8 })); quill.position.set(X + .9, 3.6, Z - .3); quill.rotation.set(0, .6, -.35); quill.castShadow = true; s.add(quill); }
    // a rolled scroll with a ribbon, loose papers and a red wax seal
    { const sc2 = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, 5.5, 24), mat('#e9dcb8', { roughness: .85 })); sc2.rotation.z = PI / 2; sc2.rotation.y = .4; sc2.position.set(9, .45, 5.6); sc2.castShadow = true; s.add(sc2);
      const rb = new THREE.Mesh(new THREE.TorusGeometry(.47, .07, 8, 24), mat('#8a1f1f')); rb.position.copy(sc2.position); rb.rotation.y = .4 + PI / 2; s.add(rb);
      [[-3, 7.6, .2], [-.5, 8.2, -.25], [3.5, 7.8, .5]].forEach(([x, z, r]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(4.2, .02, 5.4), mat('#efe3c4', { roughness: .9 })); p.position.set(x, .03 + R2() * .02, z); p.rotation.y = r; p.receiveShadow = true; s.add(p); });
      const seal = new THREE.Mesh(new THREE.CylinderGeometry(.5, .55, .12, 20), mat('#9b1c1c', { roughness: .35 })); seal.position.set(-.2, .1, 8.3); s.add(seal); }
    let at = -1;
    function go(i, dur = 1600) {
      if (!dur || at < 0) { at = i; L0.material.map = leftPage(i); R0.material.map = rightPage(i); L0.material.needsUpdate = R0.material.needsUpdate = true; if (dur || at === i) camAt(new THREE.Vector3(0, 13, 8.6), new THREE.Vector3(0, .4, .5), dur); return; }
      if (i === at) return; const fwd = i > at, from = at; at = i;
      // forward: the right page turns to the left (its back is the new left page); backward: the other way
      front.material.map = fwd ? rightPage(from) : leftPage(i); back.material.map = fwd ? leftPage(i) : rightPage(from);
      
      if (fwd) R0.material.map = rightPage(i); else L0.material.map = leftPage(i);
      flip.visible = true; let swapped = false;
      tween(1300, k => { const th = fwd ? PI * ease(k) : PI * (1 - ease(k)); bend(th);
        // once the page is past the spine, the page under it already shows what it will land on: nothing changes when it lands
        if (!swapped && k > .5) { swapped = true; if (fwd) L0.material.map = leftPage(i); else R0.material.map = rightPage(i); } },
      0, () => { flip.visible = false; });
      if (!fwd) bend(PI);
    }
    // the back of the turning page is mirrored on the way forward
    return tlOut(s, go, t => { flames.forEach(x => { const f = 1 + Math.sin(t * 13 + x.ph) * .07 + Math.sin(t * 7.3 + x.ph) * .05; x.f.scale.set(f, 2.4 * f, f); x.gl.scale.setScalar(1.6 * f); }); light.intensity = 90 * (1 + Math.sin(t * 11) * .05); light2.intensity = 25 * (1 + Math.sin(t * 9 + 1) * .06); }, sc, { min: 5, far: 200 });
  };

  // ------------------------------------------------------------------------------------------- timeline: a stamp album
  // an album on a desk: each step a stamp is laid into its place and a magnifying glass moves over it
  STY.tl.stamps = sc => {
    const ev = sc.ev, n = ev.length, s = stage('#e9e4dc', 0, 0); s.fog = null; s.background = skyTex('#d9d2c6', '#a99f90');
    const cols = Math.min(5, n), rows = Math.ceil(n / cols), SW = 3.2, SH = 4, GX = 4.2, GY = 5.2, AW = cols * GX + 2.4, AH = rows * GY + 2.6;
    const desk = new THREE.Mesh(new THREE.BoxGeometry(70, 1, 50), new THREE.MeshStandardMaterial({ map: woodTex('#7a5534', '#3e2812'), roughness: .5 })); desk.material.map.repeat.set(3, 2); desk.position.y = -.5; desk.receiveShadow = true; s.add(desk);
    const album = new THREE.Mesh(new RoundedBoxGeometry(AW + 1, .6, AH + 1, 3, .25), mat('#1f4d3a', { roughness: .7 })); album.position.y = .3; album.castShadow = true; s.add(album);
    const page = canvasTex(1024, Math.round(1024 * AH / AW), (g, w, h) => { g.fillStyle = '#f4efe2'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(31,77,58,.25)'; g.lineWidth = 1;
      for (let y = 0; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      ev.forEach((e, k) => { const cx = (1.2 + GX / 2 + (k % cols) * GX) / AW * w, cy = (1.6 + GY / 2 + Math.floor(k / cols) * GY) / AH * h, sw = SW / AW * w * 1.06, shh = SH / AH * h * 1.06;
        g.setLineDash([8, 6]); g.strokeStyle = 'rgba(60,50,40,.45)'; g.lineWidth = 2; g.strokeRect(cx - sw / 2, cy - shh / 2, sw, shh); g.setLineDash([]); g.fillStyle = 'rgba(60,50,40,.6)'; g.textAlign = 'center'; g.font = `600 ${Math.round(w * .016)}px ${FONT}`; g.fillText(dateL(e.date), cx, cy + shh / 2 + w * .022); }); });
    const pg = new THREE.Mesh(new THREE.PlaneGeometry(AW, AH), new THREE.MeshStandardMaterial({ map: page, roughness: .85 })); pg.rotation.x = -PI / 2; pg.position.y = .61; pg.receiveShadow = true; s.add(pg);
    const stampTex = e => canvasTex(400, 500, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); const m = 26; g.fillStyle = e.col || '#1d6fa5'; g.fillRect(m, m, w - 2 * m, h - 2 * m);
      const gr = g.createLinearGradient(0, m, 0, h - m); gr.addColorStop(0, 'rgba(255,255,255,.25)'); gr.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = gr; g.fillRect(m, m, w - 2 * m, h - 2 * m);
      g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 4; g.strokeRect(m + 12, m + 12, w - 2 * m - 24, h - 2 * m - 24);
      g.textAlign = 'center'; g.font = `150px ${EMO}`; g.fillText(e.ic || '•', w / 2, 230); g.fillStyle = '#ffffff'; fit(g, dateL(e.date), w - 90, 54, 900); g.fillText(dateL(e.date), w / 2, 320);
      g.font = `700 26px ${FONT}`; wrap(g, tx(e.t), w / 2, 368, w - 90, 30, 3);
      // the perforated edge
      g.globalCompositeOperation = 'destination-out'; for (let x = 0; x <= w; x += 25) { [0, h].forEach(y => { g.beginPath(); g.arc(x, y, 9, 0, 6.283); g.fill(); }); } for (let y = 0; y <= h; y += 25) { [0, w].forEach(x => { g.beginPath(); g.arc(x, y, 9, 0, 6.283); g.fill(); }); } });
    const slot = k => new THREE.Vector3(-AW / 2 + 1.2 + GX / 2 + (k % cols) * GX, .63, -AH / 2 + 1.6 + GY / 2 + Math.floor(k / cols) * GY);
    // owner 2026-12-24: no magnifying glass; each sticker appears over its empty place, the place shines with glue, and the sticker
    // comes down and is smoothed on from one edge to the other, then lies flat (bent paper: the plane's rows lift by a curl that runs off)
    const ST2 = ev.map((e, k) => { const g = new THREE.PlaneGeometry(SW, SH, 6, 20), m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: stampTex(e), alphaTest: .5, roughness: .55, side: THREE.DoubleSide }));
      m.rotation.x = -PI / 2; m.castShadow = true; m.visible = false; s.add(m);
      const glue = new THREE.Mesh(new THREE.PlaneGeometry(SW * 1.02, SH * 1.02), new THREE.MeshStandardMaterial({ color: 0xfff6d8, roughness: .05, metalness: .2, transparent: true, opacity: 0, depthWrite: false }));
      glue.rotation.x = -PI / 2; glue.position.copy(slot(k)).setY(.615); s.add(glue);
      const shine = glow('#fff3c4', 3, 0); shine.position.copy(slot(k)).setY(1.2); s.add(shine);
      return { m, g, p0: g.attributes.position.array.slice(), glue, shine, on: false, rz: (Math.random() - .5) * .08, tok: 0 }; });
    function bend(st, f, lift) { const p = st.g.attributes.position, p0 = st.p0;   // f: 0 = all curled up, 1 = flat; the far edge goes down first
      for (let v = 0; v < p.count; v++) { const y = p0[v * 3 + 1], sN = (SH / 2 - y) / SH, d = Math.max(0, sN - f); p.setZ(v, lift + d * d * 6 + d * .6); }
      p.needsUpdate = true; st.g.computeVertexNormals(); }
    const Ls = tlLabels(ev, i => slot(i).clone().add(new THREE.Vector3(0, .4, SH / 2 + 1.5)), 'tlc');   // under its own stamp, over the year line
    function glueOn(st, k, dur) { const to = slot(k), tk = ++st.tok; st.m.visible = true; st.m.position.copy(to); st.m.rotation.z = st.rz;
      if (!dur) { bend(st, 1, 0); st.glue.material.opacity = 0; return; }
      st.m.scale.setScalar(.01); bend(st, 0, 3.2);
      tween(500, q => { if (tk !== st.tok) return; st.glue.material.opacity = .55 * q; st.shine.material.opacity = .5 * q; });             // the glue shines on the empty place
      tween(450, q => { if (tk !== st.tok) return; st.m.scale.setScalar(Math.max(.01, ease(q))); st.m.rotation.z = st.rz + (1 - q) * .5; }, 250);   // the sticker appears above it
      tween(1300, q => { if (tk !== st.tok) return; const e2 = ease(q); bend(st, e2, 3.2 * (1 - Math.min(1, q * 1.6))); }, 750, () => {   // comes down and is smoothed on
        if (tk !== st.tok) return; bend(st, 1, 0); tween(500, q => { st.glue.material.opacity = .55 * (1 - q); st.shine.material.opacity = .9 * Math.sin(q * PI); st.shine.scale.setScalar(3 + q * 3); }); });
    }
    function go(i, dur = 1500) { tlMark(Ls, i); Ls.forEach((L2, k) => { L2.a = k === i ? 1 : 0; });
      ST2.forEach((st, k) => { const want = k <= i; if (want === st.on) return; st.on = want;
        if (want) glueOn(st, k, dur && k === i ? dur : 0); else { st.tok++; st.m.visible = false; st.glue.material.opacity = 0; st.shine.material.opacity = 0; } });
      // close over the stamp just laid, looking down on its row (owner 2026-12-24: the old view was too far to read)
      const p = slot(i); camAt(new THREE.Vector3(p.x * .75, 11, p.z + 7.5), new THREE.Vector3(p.x * .75, 0, p.z - .2), dur);
    }
    return tlOut(s, go, () => {}, sc, { min: 5, far: 300 });
  };

  // ------------------------------------------------------------------------------------------- chart: medals
  // data = [gold, silver, bronze]: each kind is a column of medals laid one by one; the step with tot shows the sum and the rank
  STY.bars.medals = sc => {
    // owner, 2026-12-23: the coin stacks lagged, did not look like medals, the hall was dark and empty, and a circle on top said nothing.
    // Now: a bright hall, three medals on ribbons in the flag's colours hung on a stand; each swings in and its count runs up under it;
    // the last step shows the total and the place on a board.
    const s = stage('#eaf1f7', 0, 0); s.fog = null; s.background = skyTex('#f6f9fc', '#cfdceb', '#e6eef6'); dim(s, 1, 1.6); s.environment = envMap(); s.environmentIntensity = .9;
    const C = ['#e8b923', '#c8ccd4', '#c07a3a'], D = sc.data.map(d => d[1]), N = D.length, X = k => (k - (N - 1) / 2) * 6.4;
    const fl = new THREE.Mesh(new THREE.CircleGeometry(60, 96), mat('#dde6ee', { roughness: .45 })); fl.rotation.x = -PI / 2; fl.receiveShadow = true; s.add(fl);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(80, 34), new THREE.MeshStandardMaterial({ map: canvasTex(1024, 436, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0b4f8a'); gr.addColorStop(1, '#1a73b8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 2; for (let r = 40; r < 900; r += 36) { g.beginPath(); g.arc(w / 2, h * 1.3, r, PI, 2 * PI); g.stroke(); }
      g.fillStyle = 'rgba(255,255,255,.9)'; g.textAlign = 'center'; g.font = `900 46px ${FONT}`; g.fillText(tx({ uz: 'XIV Osiyo o\'yinlari · Pusan, 2002', ru: 'XIV Азиатские игры · Пусан, 2002', en: '14th Asian Games · Busan, 2002' }), w / 2, 70); }), roughness: .8 }));
    back.position.set(0, 15, -8); s.add(back);
    // the stand: two posts and a bar
    const brass = mat('#c9a227', { metalness: .85, roughness: .3 }), bar = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, N * 6.4 + 2, 16), brass); bar.rotation.z = PI / 2; bar.position.set(0, 12, -1); s.add(bar);
    [-1, 1].forEach(k => { const post = new THREE.Mesh(new THREE.CylinderGeometry(.22, .3, 12, 16), brass); post.position.set(k * (N * 3.2 + 1), 6, -1); post.castShadow = true; const ft = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.2, .3, 24), brass); ft.position.set(k * (N * 3.2 + 1), .15, -1); s.add(post, ft); });
    // a medal face (owner 2026-12-23: bright metal, no black rim): rim, laurel, the games and the year (embossed with the same picture as a bump map)
    const face = (c, rev) => canvasTex(512, 512, (g, w, h) => { const r = w / 2; g.translate(r, r); g.rotate(-PI / 2); g.translate(-r, -r); const gr = g.createRadialGradient(r * .7, r * .6, r * .1, r, r, r); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.45, c); gr.addColorStop(1, { '#e8b923': '#a98612', '#c8ccd4': '#8c9098', '#c07a3a': '#86542a' }[c] || c); g.fillStyle = gr; g.beginPath(); g.arc(r, r, r, 0, 6.283); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 14; g.beginPath(); g.arc(r, r, r - 22, 0, 6.283); g.stroke(); g.lineWidth = 4; g.beginPath(); g.arc(r, r, r - 60, 0, 6.283); g.stroke();
      g.fillStyle = 'rgba(0,0,0,.28)'; for (let sd = -1; sd <= 1; sd += 2) for (let k = 0; k < 11; k++) { const a = PI / 2 + sd * (.35 + k * .2), x = r + Math.cos(a) * (r - 95), y = r + Math.sin(a) * (r - 95); g.save(); g.translate(x, y); g.rotate(a + sd * .9); g.beginPath(); g.ellipse(0, 0, 22, 9, 0, 0, 6.283); g.fill(); g.restore(); }
      g.textAlign = 'center'; g.fillStyle = 'rgba(0,0,0,.45)'; g.font = `900 64px ${FONT}`; g.fillText(rev ? '2002' : 'BUSAN', r, r - 4); g.font = `800 34px ${FONT}`; g.fillText(rev ? 'ASIAN GAMES' : '2002', r, r + 50); });
    const ribbonT = canvasTex(96, 256, (g, w, h) => { [['#1eb5e6', 0, .3], ['#ce1126', .3, .04], ['#ffffff', .34, .32], ['#ce1126', .66, .04], ['#1eb53a', .7, .3]].forEach(([c, a, b]) => { g.fillStyle = c; g.fillRect(a * w, 0, b * w + 1, h); }); });
    const M = D.map((v, k) => { const g = new THREE.Group(), t = face(C[k]);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, .28, 72), [new THREE.MeshStandardMaterial({ color: col(C[k]), metalness: .95, roughness: .25 }), new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 2, color: col(C[k]), metalness: .8, roughness: .3 }), new THREE.MeshStandardMaterial({ map: t, color: col(C[k]), metalness: .8, roughness: .3 })]);
      disc.rotation.x = PI / 2; disc.castShadow = true; const loop = new THREE.Mesh(new THREE.TorusGeometry(.35, .09, 10, 24), mat(C[k], { metalness: .9, roughness: .3 })); loop.position.y = 2.3;
      const rib = [-1, 1].map(sd => { const r = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 6), new THREE.MeshStandardMaterial({ map: ribbonT, side: THREE.DoubleSide, roughness: .7 })); r.position.set(sd * .55, 5.3, -.05); r.rotation.z = sd * .16; return r; });
      const piv = new THREE.Group(); piv.position.set(X(k), 12, -1); g.position.y = -8.3; g.add(disc, loop, ...rib); piv.add(g); piv.visible = false; s.add(piv);
      const L2 = lab('', new THREE.Vector3(X(k), -1.6, 3), 'val huge'); L2.a = 0; L2.e.style.color = ['#8a6a00', '#5e6670', '#8a4a18'][k] || '#333'; L2.e.style.textShadow = 'none';
      const Ln = { a: 0 }, nm = esc(tx(sc.data[k][0]));
      return { piv, g, L2, Ln, nm, v, n: 0, on: false, sw: 0 }; });
    const board = lab('', new THREE.Vector3(0, 15.9, -1), 'val huge'); board.a = 0; board.e.style.color = '#fff';
    // which games, where and when, always in view (owner 2026-12-23: "what year and competition?")
    const ttl = lab(`<b>${esc(tx({ uz: "XIV Osiyo o'yinlari", ru: 'XIV Азиатские игры', en: '14th Asian Games' }))}</b><br><small>${esc(tx({ uz: 'Pusan (Koreya), 29.09–14.10.2002', ru: 'Пусан (Корея), 29.09–14.10.2002', en: 'Busan (Korea), 29 Sep – 14 Oct 2002' }))}</small>`, new THREE.Vector3(0, 13.1, -1), 'place big'); ttl.a = 1;
    function go(i, dur = 1300) { const on = onB(sc, i), st = sc.st[i] || {};
      M.forEach((m, k) => { const want = on.has(k); if (want === m.on) return; m.on = want; m.Ln.a = want ? 1 : 0; m.L2.a = want ? 1 : 0;
        if (want) { m.piv.visible = true; m.sw = 1; tween(dur ? 900 : 1, q => { m.piv.rotation.x = (1 - ease(q)) * -1.4; }, 0);
          tween(dur ? 2200 : 1, q => { m.n = Math.round(m.v * q); m.L2.e.innerHTML = `<small style="display:block;font-size:.42em;opacity:.8">${m.nm}</small>${m.n}`; }, dur ? 500 : 0); }
        else { m.piv.visible = false; m.n = 0; } });
      board.e.innerHTML = st.tot ? `${D.reduce((x, y) => x + y, 0)} ${esc(tx({ uz: 'medal', ru: 'медаль', en: 'medals' }))} · 5-${esc(tx({ uz: "o'rin", ru: 'е место', en: 'th place' }))}` : ''; board.a = st.tot ? 1 : 0;
      camAt(new THREE.Vector3(0, 7, 30), new THREE.Vector3(0, 6, 0), dur); }
    return barsOut(s, go, t => { M.forEach((m, k) => { if (m.on) m.piv.rotation.z = Math.sin(t * 1.3 + k) * .03; m.g.rotation.y = Math.sin(t * .7 + k * 2) * .35; }); }, sc, { min: 8, far: 200 });
  };


  // =============================================================================================== DIAGRAM STYLES
  // shared: the step's lit nodes, a node's position, and the node with the most links (the hub)
  const onAt = (sc, i) => new Set((sc.st[i] || {}).on || []);
  const hubOf = sc => { const d = {}; sc.links.forEach(([a, b]) => { d[a] = (d[a] || 0) + 1; d[b] = (d[b] || 0) + 1; }); return sc.nodes.slice().sort((p, q) => (d[q.id] || 0) - (d[p.id] || 0))[0]; };
  const ndHTML = nd => `<span class="ic">${esc(nd.ic || '')}</span><b>${esc(tx(nd.t))}</b>`;
  const schOut = (s, go, tick, sc, x = {}) => Object.assign({ s, go, tick, n: sc.st.length, flat: i => schSVG(sc, i), min: 5, far: 400 }, x);
  function fitCam(ctr, rx, ry, k = 1.2, tilt = .18) { const t = Math.tan(cam.fov * PI / 360), d = Math.max(ry / t, rx / (t * cam.aspect)) * k + 4; return [new THREE.Vector3(ctr.x + d * .08, ctr.y + d * tilt, ctr.z + d), ctr]; }

  // ------------------------------------------------------------------------------------------- the vote, through the voter's eyes
  // st[i].ph: arrive, desk, booth, box, count, route, cec; a step with g = [(count, colour, label)] seats the chamber.
  // Real models (owner, 2026-12-23: "high scale… well built buildings and people"; only buildings of Uzbekistan): a post-Soviet
  // school as the polling station, a real classroom inside, scanned people (Renderpeople), curtains, the Tashkent TV Tower and the
  // Oliy Majlis building. The box, the booths' panels, the flag and the papers are drawn here.
  const VT = { lc: W3L("O'ZBEKISTON RESPUBLIKASI OLIY MAJLISI QONUNCHILIK PALATASI", "ЗАКОНОДАТЕЛЬНАЯ ПАЛАТА ОЛИЙ МАЖЛИСА РЕСПУБЛИКИ УЗБЕКИСТАН", "LEGISLATIVE CHAMBER OF THE OLIY MAJLIS OF UZBEKISTAN"), st: W3L("SAYLOV UCHASTKASI", "ИЗБИРАТЕЛЬНЫЙ УЧАСТОК", "POLLING STATION"), bl: W3L("SAYLOV BYULLETENI", "ИЗБИРАТЕЛЬНЫЙ БЮЛЛЕТЕНЬ", "BALLOT PAPER"),
    c: W3L("Nomzod", "Кандидат", "Candidate"), pr: W3L("Saylov uchastkasi", "Избирательный участок", "Polling station"), ok: W3L("Okrug saylov komissiyasi", "Окружная избирательная комиссия", "District election commission"),
    mk: W3L("Markaziy saylov komissiyasi", "Центральная избирательная комиссия", "Central Election Commission"), om: W3L("Oliy Majlis", "Олий Мажлис", "Oliy Majlis"),
    pt: W3L("Bayonnoma", "Протокол", "Protocol"), ld: W3L("Modellar yuklanmoqda…", "Загрузка моделей…", "Loading the models…") };
  // trees: the real oak model (Sketchfab, CC BY) at each point, about 6 m tall times sc (owner 2026-12-23: no ball-and-stick trees)
  function trees(grp, pts, sc = 1, gy = () => 0) {
    model('tree').then(m0 => { const b = new THREE.Box3().setFromObject(m0), H0 = b.max.y - b.min.y;
      pts.forEach(([x, z], i) => { const hh = 6 * sc * (.8 + Math.random() * .5), m = i ? m0.clone() : m0; m.scale.setScalar(hh / H0); m.position.set(x, gy(x, z) - b.min.y * hh / H0 - hh * .11, z); m.rotation.y = Math.random() * 6; grp.add(m); });
      /* leaves are cut-out textures: keep them at a distance (mipmaps fade the cut-outs to nothing) */ m0.traverse(q => { if (q.isMesh && q.material.map && (q.material.alphaTest || q.material.transparent)) { q.material.alphaTest = .12; q.material.transparent = false; q.material.alphaToCoverage = true; q.material.needsUpdate = true; } }); }).catch(() => {});
  }
  const flagCloth = (w, h) => { const g = new THREE.PlaneGeometry(w, h, 24, 12); g.translate(w / 2, 0, 0); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: canvasTex(600, 300, FLAGS.uz), side: THREE.DoubleSide, roughness: .85 }));
    m.userData.p0 = g.attributes.position.array.slice(); m.castShadow = true; m.userData.wave = t => { const p = g.attributes.position, p0 = m.userData.p0; for (let v = 0; v < p.count; v++) { const x = p0[v * 3]; p.setZ(v, Math.sin(x * 2.2 - t * 3) * .06 * x); p.setY(v, p0[v * 3 + 1] - x * x * .01); } p.needsUpdate = true; g.computeVertexNormals(); }; return m; };
  // the real Tashkent (tools/history/tashkent.py): a Sentinel-2 image of 10 August 2025 and the Overture buildings (OpenStreetMap and
  // others), in metres, x east, z south, round the city's centre. Roofs take their colour from the same image; walls get windows by floors.
  const RP = { om: [-846.0, -542.5], cec: [1083.1, 420.5], tv: [753.1, -3988.0], pr: [-5897.4, 2640.7] };   // same as the file's points
  function realCity(bin, ex) {   // ex = [x, z, r]: no buildings or trees within r of (x, z) (the drawn school stands there)
    const far = (x, z) => !ex || Math.hypot(x - ex[0], z - ex[1]) > ex[2];
    const dv = new DataView(bin.buffer, bin.byteOffset, bin.byteLength); let o = 4;
    const n1 = dv.getUint32(o, true), n2 = dv.getUint32(o + 4, true); o += 8;
    const S = dv.getFloat32(o, true), ox0 = dv.getFloat32(o + 4, true), oz0 = dv.getFloat32(o + 8, true), ox1 = dv.getFloat32(o + 12, true), oz1 = dv.getFloat32(o + 16, true); o += 20;
    o += 4 + dv.getUint32(o, true) * 12;
    const img = (a, b) => { const t = new THREE.TextureLoader().load(URL.createObjectURL(new Blob([bin.subarray(a, b)], { type: 'image/jpeg' }))); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    const T1 = img(o, o + n1), T2 = img(o + n1, o + n1 + n2); o += n1 + n2;
    const g = new THREE.Group();
    const inner = new THREE.Mesh(new THREE.PlaneGeometry(S, S), new THREE.MeshBasicMaterial({ map: T1 })); inner.rotation.x = -PI / 2; inner.position.y = -.08; g.add(inner);
    const outer = new THREE.Mesh(new THREE.PlaneGeometry(ox1 - ox0, oz1 - oz0), new THREE.MeshBasicMaterial({ map: T2, polygonOffset: true, polygonOffsetFactor: 6, polygonOffsetUnits: 6 }));
    outer.rotation.x = -PI / 2; outer.position.set((ox0 + ox1) / 2, -4, (oz0 + oz1) / 2); g.add(outer);
    const earth = new THREE.Mesh(new THREE.PlaneGeometry(900000, 900000), new THREE.MeshBasicMaterial({ color: 0xa49a7c, polygonOffset: true, polygonOffsetFactor: 12, polygonOffsetUnits: 12 })); earth.rotation.x = -PI / 2; earth.position.y = -14; g.add(earth);
    const cnt = dv.getUint32(o, true); o += 4;
    const wp = [], wu = [], wc = [], rp = [], ru = [], C = new THREE.Color();
    const TONES = ['#e9e3d6', '#ded6c6', '#d4d2cc', '#efece4', '#c9b8a0', '#d8cbb3', '#bfc4c6', '#e4d9c3'];
    for (let b = 0; b < cnt; b++) {
      const n = bin[o], h = dv.getUint16(o + 1, true) / 4; o += 3; const pts = [];
      for (let k = 0; k < n; k++) { pts.push(new THREE.Vector2(dv.getInt16(o, true) / 2, dv.getInt16(o + 2, true) / 2)); o += 4; }
      if (!far(pts[0].x, pts[0].y)) continue;
      if (!THREE.ShapeUtils.isClockWise(pts)) pts.reverse();
      C.set(TONES[b % TONES.length]).multiplyScalar(.9 + ((b * 7919) % 100) / 1000);
      let run = 0;
      for (let k = 0; k < n; k++) { const a = pts[k], c = pts[(k + 1) % n], L = a.distanceTo(c), u0 = run / 14, u1 = (run + L) / 14, v1 = h / 12.8; run += L;
        wp.push(a.x, 0, a.y, c.x, 0, c.y, c.x, h, c.y, a.x, 0, a.y, c.x, h, c.y, a.x, h, a.y); wu.push(u0, 0, u1, 0, u1, v1, u0, 0, u1, v1, u0, v1);
        for (let q = 0; q < 6; q++) wc.push(C.r, C.g, C.b); }
      const tri = THREE.ShapeUtils.triangulateShape(pts, []);
      for (const t of tri) for (const i of t) { const p = pts[i]; rp.push(p.x, h, p.y); ru.push(.5 + p.x / S, .5 - p.y / S); } }
    const winTex = canvasTex(512, 512, (q, w, hh) => { q.fillStyle = '#fff'; q.fillRect(0, 0, w, hh);   // 4 bays x 4 floors: 14 m x 12.8 m
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * w / 4, y = j * hh / 4; q.fillStyle = '#5f7286'; q.fillRect(x + 30, y + 34, w / 4 - 60, hh / 4 - 58); q.fillStyle = 'rgba(255,255,255,.25)'; q.fillRect(x + 30, y + 34, w / 4 - 60, 8); q.fillStyle = '#cfc8ba'; q.fillRect(x + 22, y + hh / 4 - 26, w / 4 - 44, 6); } });
    winTex.wrapS = winTex.wrapT = THREE.RepeatWrapping;
    const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wp, 3)); wg.setAttribute('uv', new THREE.Float32BufferAttribute(wu, 2)); wg.setAttribute('color', new THREE.Float32BufferAttribute(wc, 3)); wg.computeVertexNormals();
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3)); rg.setAttribute('uv', new THREE.Float32BufferAttribute(ru, 2)); rg.computeVertexNormals();
    const walls = new THREE.Mesh(wg, new THREE.MeshStandardMaterial({ map: winTex, vertexColors: true, roughness: .85 })), roofs = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: T1, roughness: .9, side: THREE.DoubleSide, color: 0xf2f2f2 }));
    g.add(walls, roofs);
    // the streets: asphalt ribbons with their edge and centre lines (width by the road's class)
    const nr = dv.getUint32(o, true); o += 4; const qp = [], qu = [];
    for (let r = 0; r < nr; r++) { const w = bin[o], n = dv.getUint16(o + 1, true); o += 3; const P = [];
      for (let k = 0; k < n; k++) { P.push([dv.getInt16(o, true) / 2, dv.getInt16(o + 2, true) / 2]); o += 4; }
      let run = 0;
      for (let k = 0; k < n - 1; k++) { const [x0, z0] = P[k], [x1, z1] = P[k + 1], L = Math.hypot(x1 - x0, z1 - z0) || 1, nx = -(z1 - z0) / L * w / 2, nz = (x1 - x0) / L * w / 2, v0 = run / 14, v1 = (run + L) / 14; run += L;
        qp.push(x0 + nx, 0, z0 + nz, x1 + nx, 0, z1 + nz, x1 - nx, 0, z1 - nz, x0 + nx, 0, z0 + nz, x1 - nx, 0, z1 - nz, x0 - nx, 0, z0 - nz);
        qu.push(0, v0, 0, v1, 1, v1, 0, v0, 1, v1, 1, v0);
        const cap = new THREE.CircleGeometry(w / 2, 8).rotateX(-PI / 2).translate(x1, 0, z1).toNonIndexed().attributes.position.array; for (let i = 0; i < cap.length; i += 3) { qp.push(cap[i], 0, cap[i + 2]); qu.push(.5, .02); } } }
    const roadTex = canvasTex(128, 256, (q, w, h) => { q.fillStyle = '#55595e'; q.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const v = 70 + Math.random() * 30; q.fillStyle = `rgb(${v},${v + 2},${v + 5})`; q.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
      q.fillStyle = 'rgba(240,240,235,.85)'; q.fillRect(4, 0, 4, h); q.fillRect(w - 8, 0, 4, h); q.fillRect(w / 2 - 2, 0, 4, h * .55); });
    roadTex.wrapS = roadTex.wrapT = THREE.RepeatWrapping; roadTex.anisotropy = 8;
    const qg = new THREE.BufferGeometry(); qg.setAttribute('position', new THREE.Float32BufferAttribute(qp, 3)); qg.setAttribute('uv', new THREE.Float32BufferAttribute(qu, 2));
    const roads = new THREE.Mesh(qg, new THREE.MeshBasicMaterial({ map: roadTex, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); roads.position.y = .12; roads.renderOrder = 1; g.add(roads);
    // the trees where the image is green: a trunk and a full crown each, sized by how dense the green is
    const nt = dv.getUint32(o, true); o += 4; const xs = new Int16Array(bin.buffer.slice(bin.byteOffset + o, bin.byteOffset + o + nt * 4)); o += nt * 4;
    const crownG = new THREE.IcosahedronGeometry(1, 0), trunkG = new THREE.CylinderGeometry(.18, .26, 1, 6).translate(0, .5, 0);
    const crown = new THREE.InstancedMesh(crownG, new THREE.MeshStandardMaterial({ roughness: .9, flatShading: true }), nt), trunk = new THREE.InstancedMesh(trunkG, mat('#5a4330', { roughness: .9 }), nt);
    const M = new THREE.Matrix4(), Qn = new THREE.Quaternion(), V = new THREE.Vector3(), Sc = new THREE.Vector3(), CC = new THREE.Color();
    // only the trees that are drawn go in (a hidden tree as a zero-scaled instance still costs the GPU its vertices: yot.5 had 35 000)
    let j = 0, k = 0;
    for (let i = 0; i < nt; i++) { const x = xs[i * 2] / 2, z = xs[i * 2 + 1] / 2, d = far(x, z) ? bin[o + i] / 255 : -1;
      if (d < 0) continue;
      const r = 2.6 + d * 2.6 + ((i * 2654435761) % 100) / 100 * 1.2, hT = 2.2 + d * 2;
      // a trunk only near the middle: far off it is under a pixel, and 35 000 of them cost more than all the rest of the scene
      if (!ex || Math.hypot(x - ex[0], z - ex[1]) < 360) { M.compose(V.set(x, 0, z), Qn, Sc.set(r * .55, hT + r * .4, r * .55)); trunk.setMatrixAt(k++, M); }
      M.compose(V.set(x, hT + r * .75, z), Qn.setFromAxisAngle(V.clone().set(0, 1, 0), i), Sc.set(r, r * .9, r)); crown.setMatrixAt(j, M); Qn.identity();
      crown.setColorAt(j, CC.setHSL(.24 + ((i * 7) % 10) / 160, .42, .2 + ((i * 13) % 10) / 90)); j++; }
    trunk.count = k; crown.count = j; o += nt; g.add(trunk, crown);
    return { g, n: cnt };
  }
  // the hair of the Renderpeople woman made black (owner 2026-12-23); used in the vote and the summit scenes
  function darkHair(m) { m.traverse(o => { if (!o.isMesh || !o.material.map || o.userData.dark) return; o.userData.dark = 1; const img = o.material.map.image, W = img.width, H = img.height;
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'); c.drawImage(img, 0, 0);
      [[.775, .36, .945, .56, 0], [.556, .493, .704, .674, 0], [.17, .77, .5, 1, 1]].forEach(([a, b, e, f, face]) => {
        const x0 = Math.round(a * W), y0 = Math.round(b * H), D = c.getImageData(x0, y0, Math.round((e - a) * W), Math.round((f - b) * H)), d = D.data;
        for (let i = 0; i < d.length; i += 4) { const r = d[i], gg = d[i + 1], bb = d[i + 2], mx = Math.max(r, gg, bb), mn = Math.min(r, gg, bb); if (mx < 25 || mx === mn) continue;
          const h = mx === r ? 60 * (((gg - bb) / (mx - mn)) % 6) : mx === gg ? 60 * ((bb - r) / (mx - mn) + 2) : 60 * ((r - gg) / (mx - mn) + 4), sat = (mx - mn) / mx, l = (r + gg + bb) / 765;
          if (h < 12 || h > 62 || sat < (face ? .25 : .1) || (face && l > .42)) continue; d[i] = 14 + l * 34; d[i + 1] = 13 + l * 32; d[i + 2] = 16 + l * 34; }
        c.putImageData(D, x0, y0); });
      const T = new THREE.CanvasTexture(cv), M0 = o.material.map; T.flipY = M0.flipY; T.colorSpace = M0.colorSpace; T.wrapS = M0.wrapS; T.wrapT = M0.wrapT; o.material = o.material.clone(); o.material.map = T; }); }
  STY.sch.vote = sc => {
    const s = stage('#cfd9e2', 0, 0); s.fog = null; s.background = skyTex('#7fb2e0', '#e7eef4', '#bcd6ec'); s.userData.sun.castShadow = false;
    // the school stands at its place in the real city (RP.pr), at the origin; the classroom is inside it, so the voter walks in
    const SX = 0, RW = k => new THREE.Vector3(SX + RP[k][0] - RP.pr[0], 0, RP[k][1] - RP.pr[1]), OMP = RW('om'), OX = OMP.x, OZ = OMP.z;
    { const c = document.createElement('div'); c.className = 'hcr'; c.textContent = '3D: Sketchfab, CC BY (hist/m/LICENSE.md) · Copernicus Sentinel-2, 2025 · © OpenStreetMap contributors, Overture Maps'; ov.appendChild(c); }
    const TK = new THREE.Group(); TK.position.set(SX - RP.pr[0], 0, -RP.pr[1]); s.add(TK);
    // owner 2026-12-24: "it takes too much time to load". The first step stands outside in the city: the city is loaded and built
    // first and the banner goes as soon as it is in; the room and its people (12 MB more) follow while the camera comes down from space,
    // or at once when a step inside is opened first
    let goIn; const inGate = new Promise(r => { goIn = r; });
    rawData('tashkent').then(bin => { TK.add(realCity(bin, [RP.pr[0], RP.pr[1], 80]).g); ready.tashkent = true; setTimeout(goIn, 150); }).catch(() => goIn());
    const ready = {}, waits = [], parts = {};
    const load = (name, fn) => inGate.then(() => model(name)).then(m => { fn(m); ready[name] = true; waits.splice(0).forEach(f => f()); }).catch(() => {});
    const LD = lab(`<b>${esc(tx(VT.ld))}</b>`, () => cam.position.clone().add(cam.getWorldDirection(new THREE.Vector3()).multiplyScalar(3)), 'bn'); LD.a = 1;
    // ---- inside: the classroom on polling day
    const room = new THREE.Group(); s.add(room);
    [[1.2, 2.9, 1.2], [-1.6, 2.9, -1.6], [1.6, 2.9, -2.6], [-1.2, 2.9, 1.8]].forEach(p => { const L2 = new THREE.PointLight(0xfff4e0, 6, 9, 1.4); L2.position.set(...p); room.add(L2); });
    load('classroom', m => { m.traverse(o => { if (!o.isMesh) return; o.castShadow = o.receiveShadow = false; const b = new THREE.Box3().setFromObject(o);
      // the room's own chairs and tables (one mesh each) make way for the polling station
      if (/Object_4002|Object_4004/.test(o.name) || (b.max.y < 1.3 && b.max.x - b.min.x > 4)) o.visible = false; }); room.add(m); });
    // the commission's table: two desks under a blue cloth with the station's name
    const cloth = canvasTex(1024, 256, (g, w, h) => { g.fillStyle = '#1a5e94'; g.fillRect(0, 0, w, h); g.fillStyle = '#13a58a'; g.fillRect(0, h - 26, w, 26); g.fillStyle = '#fff'; g.fillRect(0, h - 32, w, 6);
      g.fillStyle = '#ffffff'; g.textAlign = 'center'; fit(g, tx(VT.st) + ' № 117', w * .86, 78, 900); g.fillText(tx(VT.st) + ' № 117', w / 2, 122); for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * .05})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
    const DX = 1.55, DZ = .7;
    load('desk', m => { [DX - .72, DX + .72].forEach(x => { const d = m.clone(); d.position.set(x, 0, DZ); d.rotation.y = PI; room.add(d); }); });
    const skirt = new THREE.Mesh(new THREE.PlaneGeometry(2.96, .74), new THREE.MeshStandardMaterial({ map: cloth, roughness: .9 })); skirt.position.set(DX, .4, DZ + .33); room.add(skirt);
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.98, .012, .68), new THREE.MeshStandardMaterial({ color: 0x1a5e94, roughness: .9 })); top.position.set(DX, .77, DZ); top.receiveShadow = true; room.add(top);
    const list = new THREE.Mesh(new THREE.BoxGeometry(.42, .025, .3), new THREE.MeshStandardMaterial({ map: canvasTex(256, 180, (g, w, h) => { g.fillStyle = '#f7f5ef'; g.fillRect(0, 0, w, h); g.fillStyle = '#9aa3ad'; for (let y = 22; y < h; y += 12) g.fillRect(14, y, w - 28, 2); g.fillStyle = '#1a5e94'; g.fillRect(0, 0, w, 12); }) }));
    list.position.set(DX - .4, .79, DZ + .05); room.add(list);
    const pile = new THREE.Mesh(new THREE.BoxGeometry(.21, .06, .3), mat('#fbfaf5')); pile.position.set(DX + .45, .81, DZ + .02); room.add(pile);
    const stamp = new THREE.Mesh(new THREE.CylinderGeometry(.03, .035, .09, 16), mat('#262b33')); stamp.position.set(DX + 1.3, .82, DZ - .15); room.add(stamp);
    // chairs behind the table
    [DX - .72, DX + .72].forEach(x => { const c = new THREE.Group(); c.position.set(x, 0, DZ - .78); room.add(c); const seat = new THREE.Mesh(new RoundedBoxGeometry(.5, .08, .48, 2, .03), mat('#2a2e35', { roughness: .5 })); seat.position.y = .47;
      const back = new THREE.Mesh(new RoundedBoxGeometry(.48, .55, .07, 2, .03), mat('#2a2e35', { roughness: .5 })); back.position.set(0, .8, -.24); const leg = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .42, 10), mat('#9aa2ab', { metalness: .8, roughness: .3 })); leg.position.y = .22; c.add(seat, back, leg); });
    // the people: two members of the commission at the table, an observer, a voter at a booth
    // seated: thighs level, shins down; the arms were solved on screen (2026-12-23) so the elbows rest on the table beside the body and
    // the forearms meet in front, hands together, as people sit at a desk. Each figure has its own proportions, so its own angles.
    const LEGS = { upperleg_l: [0, 0, 1.55], upperleg_r: [0, 0, 1.55], lowerleg_l_0: [0, 0, -1.55], lowerleg_r_0: [0, 0, -1.55] };
    const SIT = { claudia: Object.assign({ upperarm_l_024: [0, .803, -.5], lowerarm_l_025: [1.061, -.388, -.688], upperarm_r_049: [0, .775, -.492], lowerarm_r_050: [.495, .122, -.802] }, LEGS),
      eric: Object.assign({ upperarm_l_024: [-.037, .827, -.5], lowerarm_l_025: [.662, .037, -.699], upperarm_r_049: [0, .803, -.5], lowerarm_r_050: [.578, .065, -.709] }, LEGS) };
    const STAND = { upperarm_l_024: [0, 1.2, .05], upperarm_r_049: [0, 1.2, .05], lowerarm_l_025: [0, 0, -.25], lowerarm_r_050: [0, 0, -.25] };   // arms down by the sides
    const people = [];
    // owner 2026-12-23: the commission member's hair black, not blonde. The figure has one texture; the parts that the head bone uses were
    // found by painting them (2026-12-23): the scalp (right, middle), the ponytail (centre) and the face (bottom left). The warm hair
    // colours there are darkened; in the face only the dark brown of the hairline, so the skin keeps its colour.

    const person = (name, x, z, ry, p, y = 0) => load(name, m => { m.scale.setScalar(.01); m.position.set(x, y, z); m.rotation.y = ry; pose(m, p); if (name === 'claudia') darkHair(m); room.add(m); people.push(m); parts[name + x] = m; });
    person('claudia', DX - .72, DZ - .7, 0, SIT.claudia, -.42); person('eric', DX + .72, DZ - .7, 0, SIT.eric, -.42);
    person('eric', -1.2, 2.6, 2.5, STAND);
    // the booths: three along the whiteboard wall, open to the room, each with real curtains
    const panelM = new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: .6 }), alu = mat('#b9c0c8', { metalness: .85, roughness: .3 });
    const BZ = [-2.3, -1.2, -.1], BX = -3.0; let curt = [], mixers = [];
    BZ.forEach((z, k) => { const g = new THREE.Group(); g.position.set(BX, 0, z); room.add(g);
      [[-.5], [.5]].forEach(([dz]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(.9, 1.85, .025), panelM); p.position.set(0, 1.0, dz); p.castShadow = p.receiveShadow = true; g.add(p); });
      for (const [dx, dz] of [[-.45, -.5], [-.45, .5], [.45, -.5], [.45, .5]]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, 2.0, 10), alu); post.position.set(dx, 1.0, dz); g.add(post); }
      const rail = new THREE.Mesh(new THREE.BoxGeometry(.03, .03, 1.0), alu); rail.position.set(.45, 1.98, 0); g.add(rail);
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(.5, .025, .9), mat('#d9cdb8', { roughness: .5 })); shelf.position.set(-.2, 1.0, 0); shelf.castShadow = true; g.add(shelf);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(.5, .16), new THREE.MeshBasicMaterial({ map: canvasTex(300, 96, (q, w, h) => { q.fillStyle = '#1a5e94'; q.fillRect(0, 0, w, h); q.fillStyle = '#fff'; q.font = `800 56px ${FONT}`; q.textAlign = 'center'; q.fillText(String(k + 1), w / 2, 68); }) })); sign.position.set(.46, 2.1, 0); sign.rotation.y = PI / 2; g.add(sign); });
    load('curtains', m => { BZ.forEach((z, k) => { const c = SkeletonUtils.clone(m); c.scale.set(.46, .92, .6); c.position.set(BX + .47, 0, z); c.rotation.y = PI / 2; room.add(c); curt.push(c); }); });
    // the ballot box: clear acrylic on a stand, sealed, with the emblem's colours
    const boxG = new THREE.Group(); boxG.position.set(.1, 0, -2.3); room.add(boxG);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(.62, .72, .52), new THREE.MeshStandardMaterial({ map: woodTex('#8b6a47', '#5a4024'), roughness: .5 })); stand.position.y = .36; stand.castShadow = true; boxG.add(stand);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(.56, .5, .46), new THREE.MeshPhysicalMaterial({ color: 0xf4faff, roughness: .04, metalness: 0, transmission: .9, transparent: true, opacity: .3, thickness: .02, ior: 1.49 })); glass.position.y = .97; boxG.add(glass);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(glass.geometry), new THREE.LineBasicMaterial({ color: 0xcfe0ee, transparent: true, opacity: .8 })); edges.position.copy(glass.position); boxG.add(edges);
    const lid = new THREE.Group(); lid.position.set(0, 1.22, -.23); boxG.add(lid); const lidM = new THREE.Mesh(new THREE.BoxGeometry(.58, .02, .48), new THREE.MeshPhysicalMaterial({ color: 0xeaf4ff, transmission: .8, transparent: true, opacity: .45, roughness: .05 })); lidM.position.z = .23; lid.add(lidM);
    const slotM = new THREE.Mesh(new THREE.BoxGeometry(.25, .024, .018), mat('#0c0f13')); slotM.position.set(0, .002, .23); lid.add(slotM);
    const band = new THREE.Mesh(new THREE.PlaneGeometry(.56, .09), new THREE.MeshBasicMaterial({ map: canvasTex(256, 40, (g, w, h) => { [['#1eb5e6', 0], ['#ffffff', 1], ['#1eaa3a', 2]].forEach(([c, k]) => { g.fillStyle = c; g.fillRect(0, k * h / 3, w, h / 3); }); g.fillStyle = '#ce1126'; g.fillRect(0, h / 3 - 1, w, 2); g.fillRect(0, 2 * h / 3 - 1, w, 2); }) })); band.position.set(0, .78, .262); boxG.add(band);
    const inside = []; for (let k = 0; k < 40; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.21, .004, .1485), mat('#f6f4ec'));   /* folded ballots */ b.position.set((Math.random() - .5) * .3, .73 + Math.random() * .12, (Math.random() - .5) * .22); b.rotation.set((Math.random() - .5) * .16, Math.random() * 3, (Math.random() - .5) * .16); boxG.add(b); inside.push(b); }
    // the flag on a pole by the box
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.02, .025, 2.6, 12), mat('#c9a227', { metalness: .9, roughness: .25 })); pole.position.set(1.0, 1.3, -3.5); room.add(pole);
    const fl = flagCloth(1.2, .6); fl.position.set(1.02, 2.25, -3.5); room.add(fl); fl.userData.wave(.6);   // indoors the flag hangs still
    // the ballot: three candidates; the voter's tick in the second box. It folds in half (the marks inside) before the box.
    const BW = .21, BH = .297, TK3 = [[0, 0], [11, 14], [33, -14]];   // the tick's three points, from the box's corner (+6, +20)
    function drawB(g, c, t) { const w = 384, h = 540; g.fillStyle = '#fbfaf5'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(30,181,230,.14)'; for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 1);
      g.fillStyle = '#1eb5e6'; g.fillRect(0, 0, w, 10); g.fillStyle = '#1eaa3a'; g.fillRect(0, h - 10, w, 10); g.fillStyle = '#1b2633'; g.textAlign = 'center'; fit(g, tx(VT.bl), w - 60, 30, 900); g.fillText(tx(VT.bl), w / 2, 62);
      g.font = `600 16px ${FONT}`; g.fillStyle = '#56606b'; g.fillText('№ 117', w / 2, 88); g.textAlign = 'left';
      for (let k = 0; k < 3; k++) { const y = 120 + k * 118; g.strokeStyle = '#1b2633'; g.lineWidth = 2; g.strokeRect(28, y, w - 56, 96); g.strokeRect(w - 98, y + 26, 44, 44); g.fillStyle = '#1b2633'; g.font = `700 24px ${FONT}`; g.fillText(tx(VT.c) + ' ' + (k + 1), 46, y + 42); g.fillStyle = '#7a838d'; g.font = `400 16px ${FONT}`; g.fillText('— — — — — —', 46, y + 70); }
      if (t > 0) { const P = TK3.map(([x, y]) => [w - 98 + 6 + x, 120 + c * 118 + 26 + 20 + y]); g.strokeStyle = '#1d3fbf'; g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(...P[0]);
        const t1 = Math.min(1, t * 2), t2 = Math.max(0, t * 2 - 1); g.lineTo(P[0][0] + (P[1][0] - P[0][0]) * t1, P[0][1] + (P[1][1] - P[0][1]) * t1); if (t2) g.lineTo(P[1][0] + (P[2][0] - P[1][0]) * t2, P[1][1] + (P[2][1] - P[1][1]) * t2); g.stroke(); } }
    const tickXY = t => { const P = TK3.map(([x, y]) => [384 - 98 + 6 + x, 120 + 118 + 26 + 20 + y]), t1 = Math.min(1, t * 2), t2 = Math.max(0, t * 2 - 1), q = t < .5 ? [P[0], P[1], t1] : [P[1], P[2], t2];
      return [q[0][0] + (q[1][0] - q[0][0]) * q[2], q[0][1] + (q[1][1] - q[0][1]) * q[2]]; };
    const bc = document.createElement('canvas'); bc.width = 384; bc.height = 540; const btex = new THREE.CanvasTexture(bc); btex.colorSpace = THREE.SRGBColorSpace; btex.anisotropy = 8; let tick = 0;
    function drawBallot() { drawB(bc.getContext('2d'), 1, tick); btex.needsUpdate = true; }
    drawBallot();
    const backTex = canvasTex(192, 136, (g, w, h) => { g.fillStyle = '#f6f4ec'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.05)'; for (let i = 0; i < 300; i++) g.fillRect(Math.random() * w, Math.random() * h, 1, 1); });
    const half = (top) => { const gm = new THREE.PlaneGeometry(BW, BH / 2), uv = gm.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * .5 + (top ? .5 : 0)); gm.translate(0, top ? BH / 4 : -BH / 4, 0);
      const f = new THREE.Mesh(gm, new THREE.MeshStandardMaterial({ map: btex, roughness: .85 })), b = new THREE.Mesh(gm.clone(), new THREE.MeshStandardMaterial({ map: backTex, roughness: .9 })); b.rotation.y = PI; b.position.z = -.0004; f.castShadow = true; const g = new THREE.Group(); g.add(f, b); return g; };
    const ballot = new THREE.Group(), lowH = half(false), hinge = new THREE.Group(), topH = half(true); hinge.add(topH); ballot.add(lowH, hinge); s.add(ballot);
    // the fold line is the middle: the top half turns over onto the face, so only the back shows
    const fold = k => { hinge.rotation.x = k * (PI - .03); hinge.position.z = k * .0012; };
    // a ballpoint pen: barrel, grip, metal tip and ball, clip and end cap (14 cm), drawn with its tip at the origin
    const pen = new THREE.Group(); { const P = (geo, m, y) => { const o = new THREE.Mesh(geo, m); o.position.y = y; o.castShadow = true; pen.add(o); return o; };
      const blue = mat('#163a8a', { roughness: .25, metalness: .1 }), rub = mat('#22262c', { roughness: .8 }), chr = mat('#d9dee4', { metalness: .95, roughness: .18 });
      P(new THREE.ConeGeometry(.0042, .014, 20), chr, .007).rotation.x = PI; P(new THREE.SphereGeometry(.0006, 8, 6), chr, .0002);
      P(new THREE.CylinderGeometry(.0048, .0042, .032, 20), rub, .03); P(new THREE.CylinderGeometry(.0045, .0048, .085, 20), blue, .088);
      P(new THREE.CylinderGeometry(.0042, .0045, .012, 20), chr, .136); P(new THREE.SphereGeometry(.0042, 16, 8, 0, PI * 2, 0, PI / 2), chr, .142);
      const clip = P(new THREE.BoxGeometry(.0028, .046, .0016), chr, .118); clip.position.z = .0055; }
    pen.visible = false; s.add(pen);
    const PENLEAN = new THREE.Vector3(.5, 1, .35).normalize();
    // the counted ballots: unfolded on the table, each with its tick, into the candidates' piles
    const CNT = [1, 0, 1, 2, 1, 0, 1, 1, 2, 0, 1, 0, 2, 1, 0, 1, 1, 0, 2, 1, 0, 1, 2, 1], NCOUNT = CNT.length;   // an illustration: 11, 8 and 5
    const markTex = [0, 1, 2].map(c => canvasTex(384, 540, (g) => drawB(g, c, 1)));
    const counted = CNT.map(c => { const m = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), new THREE.MeshStandardMaterial({ map: backTex, roughness: .85, side: THREE.DoubleSide })); m.rotation.x = -PI / 2; m.visible = false; m.castShadow = true; s.add(m); m.userData.c = c; return m; });
    const PILE = [0, 1, 2].map(c => new THREE.Vector3(DX - .82 + c * .82, .786, DZ + .02));
    const TALLY = PILE.map((p, c) => { const L = lab('', p.clone().add(new THREE.Vector3(0, .3, 0)), 'bn'); L.a = 0; return L; });
    // ---- outside: the polling station is a school (drawn: clean plaster, big windows, a porch); the classroom is inside it, behind the lobby
    const out = new THREE.Group(); out.position.set(SX, 0, 0); s.add(out);
    const FZ = 10, SW = 52, SB = -8, FH = 4.6, NF = 3, SH = FH * NF, DW = 1.6, DH = 3.1;   // the front at z = 10, 52 m wide, three floors
    const bay = canvasTex(360, 460, (g, w, h) => { g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '255,255,255' : '120,100,70'},${Math.random() * .06})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
      g.fillStyle = '#f8f4ea'; g.fillRect(0, h - 26, w, 26); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, h - 27, w, 2);
      const x = 70, y = 110, ww = 220, wh = 250, gr = g.createLinearGradient(x, y, x + ww, y + wh); gr.addColorStop(0, '#9fc3dc'); gr.addColorStop(.45, '#d9e9f3'); gr.addColorStop(.55, '#7ea5c2'); gr.addColorStop(1, '#5b7f9c');
      g.fillStyle = '#d8d0bf'; g.fillRect(x - 10, y + wh, ww + 20, 14); g.fillStyle = gr; g.fillRect(x, y, ww, wh); g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.strokeRect(x, y, ww, wh);
      g.lineWidth = 7; g.beginPath(); g.moveTo(x + ww / 2, y); g.lineTo(x + ww / 2, y + wh); g.moveTo(x, y + 70); g.lineTo(x + ww, y + 70); g.stroke(); });
    bay.wrapS = bay.wrapT = THREE.RepeatWrapping;
    const plaster = new THREE.MeshStandardMaterial({ color: 0xefe6d2, roughness: .9 }), wallM = (wd, y0, y1) => { const t = bay.clone(); t.needsUpdate = true; t.repeat.set(wd / 3.6, (y1 - y0) / FH); t.offset.set(0, y0 / FH); return new THREE.MeshStandardMaterial({ map: t, roughness: .88 }); };
    const box = (w, h, d, x, y, z, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; out.add(o); return o; };
    const facade = (x0, x1, y0, y1, z, m2) => box(x1 - x0, y1 - y0, .4, (x0 + x1) / 2, (y0 + y1) / 2, z, [plaster, plaster, plaster, plaster, m2 || wallM(x1 - x0, y0, y1), plaster]);
    facade(-SW / 2, -DW, 0, SH, FZ); facade(DW, SW / 2, 0, SH, FZ); facade(-DW, DW, DH, SH, FZ);
    box(SW, SH, .4, 0, SH / 2, SB, [plaster, plaster, plaster, plaster, plaster, wallM(SW, 0, SH)]);
    [-1, 1].forEach(k => box(.4, SH, FZ - SB, k * SW / 2, SH / 2, (FZ + SB) / 2, [wallM(FZ - SB, 0, SH), wallM(FZ - SB, 0, SH), plaster, plaster, plaster, plaster]));
    const roofM = mat('#b9b4aa', { roughness: .95 }), trimM = mat('#f8f5ee', { roughness: .7 }), stoneM2 = mat('#8f8a80', { roughness: .9 });
    box(SW + .3, .5, FZ - SB + .3, 0, SH + .25, (FZ + SB) / 2, roofM); box(SW + .6, .9, .3, 0, SH + .7, FZ + .15, trimM); box(SW + .6, .9, .3, 0, SH + .7, SB - .15, trimM);
    [-1, 1].forEach(k => { box(.3, .9, FZ - SB + .6, k * (SW / 2 + .15), SH + .7, (FZ + SB) / 2, trimM); box(SW / 2 - DW, .7, .5, k * (SW / 4 + DW / 2), .35, FZ + .1, stoneM2); });
    for (let f = 1; f < NF; f++) box(SW + .2, .18, .5, 0, f * FH, FZ + .05, trimM);
    // the porch: steps, a platform, four columns and a canopy
    const PZ = FZ + 4.2; box(8.4, .32, 4.4, 0, .16, FZ + 2.2, mat('#c9c3b6', { roughness: .8 })); box(8.8, .16, 1.0, 0, .08, PZ + .5, mat('#bdb7aa', { roughness: .8 }));
    box(8.2, .4, 4.6, 0, DH + .7, FZ + 2.3, trimM); [-3.4, -1.7, 1.7, 3.4].forEach(x => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.2, .23, DH + .5, 20), trimM); c.position.set(x, .32 + (DH + .5) / 2 - .02, PZ - .2); c.castShadow = true; out.add(c); });
    // the doors: two glass leaves that open as the voter comes in
    const glassM = new THREE.MeshPhysicalMaterial({ color: 0xcfe3ef, roughness: .05, metalness: .2, transparent: true, opacity: .4, depthWrite: false })   /* no transmission: it draws the whole scene again each frame */, aluM = mat('#a9b0b8', { metalness: .85, roughness: .3 });
    const doors = [-1, 1].map(k => { const h = new THREE.Group(); h.position.set(k * DW, 0, FZ + .05); out.add(h); const lf = new THREE.Mesh(new THREE.BoxGeometry(DW, DH, .05), glassM); lf.position.set(-k * DW / 2, DH / 2, 0); h.add(lf);
      const fr = new THREE.LineSegments(new THREE.EdgesGeometry(lf.geometry), new THREE.LineBasicMaterial({ color: 0x7d858e })); fr.position.copy(lf.position); h.add(fr); const hd = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, .5, 8), aluM); hd.position.set(-k * (DW - .15), 1.1, .06); h.add(hd); return h; });
    const doorTo = (k, dur) => { const a0 = doors[1].rotation.y; tween(dur, q => { doors[1].rotation.y = a0 + (k * 1.45 - a0) * q; doors[0].rotation.y = -doors[1].rotation.y; }); };
    // the banner over the porch and one flag by the path
    const bann = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.4), new THREE.MeshStandardMaterial({ map: canvasTex(1200, 168, (g, w, h) => { g.fillStyle = '#1a5e94'; g.fillRect(0, 0, w, h); g.fillStyle = '#1eaa3a'; g.fillRect(0, h - 16, w, 16); g.fillStyle = '#fff'; g.textAlign = 'center'; fit(g, tx(VT.st) + ' № 117', w * .9, 96, 900); g.fillText(tx(VT.st) + ' № 117', w / 2, 112); }) }));
    bann.position.set(0, DH + 2.0, FZ + .22); out.add(bann);
    const opole = new THREE.Mesh(new THREE.CylinderGeometry(.07, .1, 10, 12), mat('#d0d4d8', { metalness: .8, roughness: .3 })); opole.position.set(-9, 5, FZ + 9); out.add(opole);
    const oflag = flagCloth(3.0, 1.5); oflag.position.set(-8.93, 9.1, FZ + 9); out.add(oflag);
    // the grounds: lawns round the school, a paved path to the gate, flowerbeds under the windows, trees and a low fence
    const grass = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#5f8f3a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26000; i++) { const v = Math.random(); g.fillStyle = `hsl(${88 + v * 20},${40 + v * 20}%,${26 + Math.random() * 18}%)`; g.fillRect(Math.random() * w, Math.random() * h, 1.5, 3); } });
    grass.wrapS = grass.wrapT = THREE.RepeatWrapping; grass.repeat.set(40, 40);
    { const gm = new THREE.MeshStandardMaterial({ map: grass, roughness: 1 }), strip = (x0, x1, z0, z1) => { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (x0 + uv.getX(i) * (x1 - x0)) / 160, (z0 + uv.getY(i) * (z1 - z0)) / 160);
        const m = new THREE.Mesh(g, gm); m.rotation.x = -PI / 2; m.position.set((x0 + x1) / 2, .05, (z0 + z1) / 2); m.receiveShadow = true; out.add(m); };
      strip(-80, 80, FZ, 80); strip(-80, 80, -60, SB); strip(-80, -SW / 2, SB, FZ); strip(SW / 2, 80, SB, FZ); }
    const tiles = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#c9c1b2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a39a8a'; g.lineWidth = 3; for (let x = 0; x <= w; x += 64) for (let y = 0; y <= h; y += 32) g.strokeRect(x + (y % 64 ? 32 : 0), y, 64, 32); }); tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(2, 34);
    const path = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 66), new THREE.MeshStandardMaterial({ map: tiles, roughness: .9 })); path.rotation.x = -PI / 2; path.position.set(0, .07, PZ + 33); path.receiveShadow = true; out.add(path);
    { const soil = mat('#5a3e2b', { roughness: 1 }), fl = [], C = ['#d61f45', '#f2557a', '#ffd23f', '#ffffff', '#e8742a', '#c0399a'];
      [-1, 1].forEach(k => { const bed = new THREE.Mesh(new THREE.BoxGeometry(SW / 2 - 6, .16, 1.6), soil); bed.position.set(k * (SW / 4 + 2.5), .08, FZ + 1.3); out.add(bed);
        for (let i = 0; i < 380; i++) fl.push([k * (5.6 + Math.random() * (SW / 2 - 6.4)), FZ + .6 + Math.random() * 1.4]); });
      const fm = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.09, 0), new THREE.MeshStandardMaterial({ roughness: .6 }), fl.length), lv = new THREE.InstancedMesh(new THREE.ConeGeometry(.12, .3, 5), mat('#3d6b2a', { roughness: .9 }), fl.length), Mm = new THREE.Matrix4();
      fl.forEach(([x, z], i) => { Mm.makeTranslation(x, .42 + Math.random() * .1, z); fm.setMatrixAt(i, Mm); fm.setColorAt(i, col(C[i % C.length])); Mm.makeTranslation(x, .28, z); lv.setMatrixAt(i, Mm); }); out.add(fm, lv); }
    { const pts = []; for (let x = -40; x <= 40; x += 8) { if (Math.abs(x) > 15) { pts.push([x + (Math.random() - .5) * 2, FZ + 16 + Math.random() * 3], [x + (Math.random() - .5) * 2, FZ + 32 + Math.random() * 3]); } }
      for (let z = SB - 4; z < FZ + 40; z += 9) pts.push([-SW / 2 - 7, z], [SW / 2 + 7, z]); trees(out, pts, 1.25); }
    { const fz = FZ + 44, pm = mat('#3c4a3f', { metalness: .5, roughness: .5 }); for (let x = -60; x <= 60; x += 2.5) { if (Math.abs(x) < 3) continue; box(.08, 1.3, .08, x, .65, fz, pm); }
      [-1, 1].forEach(k => { box(57, .06, .06, k * 31.5, 1.15, fz, pm); box(57, .06, .06, k * 31.5, .45, fz, pm); }); }
    // the sun (shadows for the school and its grounds)
    const sun2 = new THREE.DirectionalLight(0xfff1dc, 2.4); sun2.position.set(SX + 60, 90, 80); sun2.target.position.set(SX, 0, 0); sun2.castShadow = true; sun2.shadow.mapSize.set(2048, 2048); Object.assign(sun2.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, far: 300 }); s.add(sun2, sun2.target);
    // ---- the lobby between the door and the classroom: tiled floor, painted walls, ceiling lights, the station's signs
    { const lw = 5.6, lz0 = 4.62, lz1 = FZ - .2, lh = 3.4, fl = canvasTex(512, 512, (g, w, h) => { for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) { g.fillStyle = (x + y) % 2 ? '#d8d2c6' : '#c4bcae'; g.fillRect(x * 64, y * 64, 64, 64); } g.strokeStyle = 'rgba(0,0,0,.15)'; for (let x = 0; x <= w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.moveTo(0, x); g.lineTo(w, x); g.stroke(); } });
      fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(3, 2);
      const lf = new THREE.Mesh(new THREE.PlaneGeometry(2 * lw, lz1 - lz0), new THREE.MeshStandardMaterial({ map: fl, roughness: .35 })); lf.rotation.x = -PI / 2; lf.position.set(0, .01, (lz0 + lz1) / 2); out.add(lf);
      const ce = new THREE.Mesh(new THREE.PlaneGeometry(2 * lw, lz1 - lz0), mat('#f4f2ec')); ce.rotation.x = PI / 2; ce.position.set(0, lh, (lz0 + lz1) / 2); out.add(ce);
      const wl = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f3efe6'; g.fillRect(0, 0, w, h); g.fillStyle = '#9fc4b0'; g.fillRect(0, h * .62, w, h * .38); g.fillStyle = '#7da893'; g.fillRect(0, h * .62, w, 5); });
      [-1, 1].forEach(k => { const m = new THREE.Mesh(new THREE.PlaneGeometry(lz1 - lz0, lh), new THREE.MeshStandardMaterial({ map: wl, roughness: .9 })); m.rotation.y = -k * PI / 2; m.position.set(k * lw, lh / 2, (lz0 + lz1) / 2); out.add(m); });
      [-1, 1].forEach(k => { const m = new THREE.Mesh(new THREE.PlaneGeometry(lw - DW, lh), new THREE.MeshStandardMaterial({ map: wl, roughness: .9 })); m.rotation.y = PI; m.position.set(k * (lw + DW) / 2, lh / 2, lz1); out.add(m); });
      [lz0 + 1.3, lz1 - 1.3].forEach(z => { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .6), new THREE.MeshBasicMaterial({ color: 0xffffff })); p.rotation.x = PI / 2; p.position.set(0, lh - .01, z); out.add(p); const L = new THREE.PointLight(0xfff6e6, 5, 8, 1.4); L.position.set(0, lh - .3, z); out.add(L); });
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .5), new THREE.MeshBasicMaterial({ map: canvasTex(640, 200, (g, w, h) => { g.fillStyle = '#1a5e94'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.textAlign = 'center'; fit(g, tx(VT.pr) + ' ↓', w * .9, 64, 800); g.fillText(tx(VT.pr) + ' ↓', w / 2, 122); }) }));
      sign.position.set(0, lh - .45, lz0 + 2.2); sign.rotation.y = PI; out.add(sign); }
    // the protocol's way: the precinct, the district commission, the CEC by the TV Tower
    const TV = RW('tv'), CEC = RW('cec'), toReal = (m, hgt, wid) => { const b = new THREE.Box3().setFromObject(m), k = wid ? wid / (b.max.x - b.min.x) : hgt / (b.max.y - b.min.y); m.scale.multiplyScalar(k); m.position.y -= b.min.y * k; };
    load('tvtower', m => { m.position.copy(TV); toReal(m, 375); m.traverse(q => { if (q.isMesh) q.castShadow = false; }); s.add(m); });   // 375 m
    // the district commission's pin is an illustration on the way; the precinct and the CEC are at their real places
    const pins = [[new THREE.Vector3(SX, 0, 0), VT.pr, '#1a5e94'], [new THREE.Vector3(SX, 0, 0).lerp(CEC, .42), VT.ok, '#13a58a'], [CEC, VT.mk, '#c9a227']].map(([p, t, c]) => {
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(14, 14, 520, 32, 1, true), new THREE.MeshBasicMaterial({ color: col(c), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.copy(p).add(new THREE.Vector3(0, 260, 0)); beam.visible = false; s.add(beam);
      // a white card edged in its beam's colour: the satellite picture under it is busy (owner 2026-12-24: "black text barely visible")
      const L2 = lab(`<b style="border-color:${c}">${esc(tx(t))}</b>`, p.clone().add(new THREE.Vector3(0, 560, 0)), 'pinx'); L2.a = 0; return { p, beam, L2 }; });
    const up = (v, y) => v.clone().setY(y), mid = (a, b, f, y) => a.clone().lerp(b, f).setY(y);
    const arc = new THREE.CatmullRomCurve3([up(pins[0].p, 40), mid(pins[0].p, pins[1].p, .5, 700), up(pins[1].p, 260), mid(pins[1].p, pins[2].p, .5, 900), up(pins[2].p, 260)]);
    const arcM = new THREE.Mesh(new THREE.TubeGeometry(arc, 400, 9, 10), new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: .95 })); arcM.geometry.setDrawRange(0, 0); arcM.visible = false; s.add(arcM);   // owner 2026-12-23: no yellow line; the envelope alone flies the way
    const env = new THREE.Group(), envB = new THREE.Mesh(new THREE.BoxGeometry(110, 72, 4), mat('#f1e2b8', { emissive: col('#ffcf66'), emissiveIntensity: .3 })), envS = new THREE.Mesh(new THREE.CircleGeometry(14, 32), mat('#b3202e')); envS.position.z = 2.1; env.add(envB, envS); env.visible = false; s.add(env);
    const envG = glow('#ffd166', 320, 0); s.add(envG);
    // the CEC's board at the end of the way
    const board = canvasTex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0d1b2e'); gr.addColorStop(1, '#071019'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#1eb5e6'; g.fillRect(0, 0, w, 10); g.fillStyle = '#1eaa3a'; g.fillRect(0, h - 10, w, 10); g.textAlign = 'center'; g.fillStyle = '#ffffff'; fit(g, tx(VT.mk), w * .9, 46, 800); g.fillText(tx(VT.mk), w / 2, 96);
      g.fillStyle = '#4ade80'; g.font = `900 150px ${FONT}`; g.fillText('✓', w / 2 - 230, 320); g.fillStyle = '#ffffff'; g.font = `900 96px ${FONT}`; g.fillText(tx(VT.pt), w / 2 + 70, 300); g.fillStyle = '#9fb3c8'; fit(g, '150 / 150', w * .5, 56, 700); g.fillText('150 / 150', w / 2 + 70, 380); });
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(400, 200), new THREE.MeshBasicMaterial({ map: board, transparent: true, opacity: 0, side: THREE.DoubleSide })); scr.position.copy(pins[2].p).add(new THREE.Vector3(0, 330, 60)); s.add(scr);
    // ---- the Oliy Majlis, and its 150 seats on the square before it
    const om = new THREE.Group(); om.position.set(OX, 0, OZ); s.add(om);
    const sq = new THREE.Mesh(new THREE.CircleGeometry(170, 96), new THREE.MeshStandardMaterial({ map: canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#d9d2c3'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,110,95,.35)'; g.lineWidth = 2; for (let r = 30; r < w / 2; r += 30) { g.beginPath(); g.arc(w / 2, h / 2, r, 0, 6.283); g.stroke(); } for (let a = 0; a < 64; a++) { g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 + Math.cos(a / 64 * 6.283) * w, h / 2 + Math.sin(a / 64 * 6.283) * w); g.stroke(); } }), roughness: .9 }));
    sq.rotation.x = -PI / 2; sq.position.y = .5; sq.receiveShadow = true; om.add(sq);
    load('oliymajlis', m => { m.position.set(0, 0, -80); toReal(m, 0, 107); om.add(m); });   // the building is about 107 m across (its footprint in the map)
    { const pts = [];
      for (let x = -150; x <= 150; x += 16) { pts.push([x, 175]); } for (let z = -160; z <= 150; z += 16) { pts.push([-180, z], [180, z]); } trees(om, pts, 1.6);
      const sun3 = new THREE.DirectionalLight(0xfff1dc, 2.2); sun3.position.set(OX + 150, 260, OZ + 220); sun3.target.position.set(OX, 0, OZ); sun3.castShadow = true; sun3.shadow.mapSize.set(2048, 2048); Object.assign(sun3.shadow.camera, { left: -260, right: 260, top: 260, bottom: -260, far: 800 }); s.add(sun3, sun3.target); }
    // ---- the hall of the Legislative Chamber: tiered desks round the presidium, 150 chairs whose backs take the factions' colours
    const CX = -40000, CH = new THREE.Group(); CH.position.set(CX, 0, 0); s.add(CH);
    const NS = sc.seats || 150, ROWS = 6, seats = []; { const rr = k => 9 + k * 2.3, tot = Array.from({ length: ROWS }, (_, k) => rr(k)).reduce((a, b) => a + b, 0);
      let left = NS; for (let k = 0; k < ROWS; k++) { const n = k === ROWS - 1 ? left : Math.round(NS * rr(k) / tot); left -= n; for (let j = 0; j < n; j++) { const a = PI * (.08 + .84 * (j + .5) / n); seats.push({ k, a, r: rr(k) }); } } }
    seats.sort((p, q) => q.a - p.a || p.k - q.k);   // left to right, front to back: each faction is one wedge
    const carpet = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#1c3f73'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26000; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '255,255,255' : '0,0,0'},${Math.random() * .05})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
      g.strokeStyle = 'rgba(201,162,39,.35)'; g.lineWidth = 3; for (let x = 0; x < w; x += 128) for (let y = 0; y < h; y += 128) { g.beginPath(); g.moveTo(x + 64, y + 30); g.lineTo(x + 98, y + 64); g.lineTo(x + 64, y + 98); g.lineTo(x + 30, y + 64); g.closePath(); g.stroke(); } });
    carpet.wrapS = carpet.wrapT = THREE.RepeatWrapping; carpet.repeat.set(10, 10);
    const carM = new THREE.MeshStandardMaterial({ map: carpet, roughness: .95 }), woodM = new THREE.MeshStandardMaterial({ map: woodTex('#7a4a26', '#4a2a12'), roughness: .45 }), stoneM = mat('#e9e2d2', { roughness: .6 });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(36, 96), carM); floor.rotation.x = -PI / 2; floor.receiveShadow = true; CH.add(floor);
    for (let k = 0; k < ROWS; k++) { const r0 = 9 + k * 2.3 - 1.25, y = k * .42;   // the tiers: a wooden riser and a carpeted step
      const riser = new THREE.Mesh(new THREE.CylinderGeometry(r0, r0, y + .42, 96, 1, true, PI * .55, PI * .9), woodM); riser.position.y = (y + .42) / 2 - .01; riser.rotation.y = PI; CH.add(riser);
      const step = new THREE.Mesh(new THREE.RingGeometry(r0, r0 + 2.3, 96, 1, PI * 1.05, PI * .9), carM); step.rotation.x = -PI / 2; step.position.y = y + .42; step.receiveShadow = true; CH.add(step); }
    const deskG = new RoundedBoxGeometry(1.05, .74, .5, 2, .04), backG = new RoundedBoxGeometry(.56, .78, .1, 2, .04), cushG = new RoundedBoxGeometry(.56, .12, .54, 2, .04), micG = new THREE.CylinderGeometry(.008, .008, .36, 6);
    const deskI = new THREE.InstancedMesh(deskG, woodM, seats.length), backI = new THREE.InstancedMesh(backG, new THREE.MeshStandardMaterial({ roughness: .7 }), seats.length), cushI = new THREE.InstancedMesh(cushG, mat('#3a2418', { roughness: .7 }), seats.length), micI = new THREE.InstancedMesh(micG, mat('#20242a', { metalness: .6 }), seats.length);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1), at = (r, a, y) => V.set(Math.cos(a) * r, y, Math.sin(a) * r);
    seats.forEach((p, j) => { const y = p.k * .42 + .42; Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -p.a - PI / 2);
      M.compose(at(p.r - .55, p.a, y + .37), Q, ONE); deskI.setMatrixAt(j, M); M.compose(at(p.r + .25, p.a, y + .45), Q, ONE); cushI.setMatrixAt(j, M);
      M.compose(at(p.r + .5, p.a, y + .9), Q, ONE); backI.setMatrixAt(j, M); backI.setColorAt(j, col('#8a6a52'));
      const mq = Q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), .5)); M.compose(at(p.r - .5, p.a, y + .9), mq, ONE); micI.setMatrixAt(j, M); });
    [deskI, backI, cushI].forEach(m => { m.castShadow = m.receiveShadow = true; CH.add(m); }); CH.add(micI);
    const colNow = seats.map(() => col('#8a6a52'));
    // owner 2026-12-23: the chamber's steps must move. Each seat keeps its place; a seat that the step's law does not have yet is sunk
    // into the floor and rises when it comes (120 in 2004, 150 from 2008); a lamp on each desk lights in its faction's colour
    const base = [deskI, backI, cushI, micI].map(m => seats.map((_, j) => { const mm = new THREE.Matrix4(); m.getMatrixAt(j, mm); return mm; }));
    const lampI = new THREE.InstancedMesh(new THREE.BoxGeometry(.6, .07, .22), new THREE.MeshBasicMaterial({ color: 0xffffff }), seats.length); CH.add(lampI);
    seats.forEach((p, j) => { const y = p.k * .42 + .42; Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -p.a - PI / 2); M.compose(at(p.r - .5, p.a, y + .77), Q, ONE); lampI.setMatrixAt(j, M); lampI.setColorAt(j, col('#3a2a20')); });
    base.push(seats.map((_, j) => { const mm = new THREE.Matrix4(); lampI.getMatrixAt(j, mm); return mm; }));
    const seatF = seats.map(() => 1), P0 = new THREE.Vector3(), Q0 = new THREE.Quaternion(), S0 = new THREE.Vector3();
    function seatAt(j, f) { seatF[j] = f; [deskI, backI, cushI, micI, lampI].forEach((m, q) => { base[q][j].decompose(P0, Q0, S0); P0.y -= (1 - f) * 1.6; S0.multiplyScalar(Math.max(.001, f)); M.compose(P0, Q0, S0); m.setMatrixAt(j, M); m.instanceMatrix.needsUpdate = true; }); }
    // the board on the wall: how many seats, and whose
    const tallyC = document.createElement('canvas'); tallyC.width = 1024; tallyC.height = 512; const tallyT = new THREE.CanvasTexture(tallyC); tallyT.colorSpace = THREE.SRGBColorSpace;
    const tally = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), new THREE.MeshBasicMaterial({ map: tallyT })); tally.position.set(15.5, 5.2, -4.5); tally.rotation.y = -.95; CH.add(tally);   // on the side wall, away from the flag (owner, 2026-12-24)
    function drawTally(g) { const c = tallyC.getContext('2d'), w = 1024, h = 512, tot = (g || []).reduce((a, [n]) => a + n, 0); c.fillStyle = '#0b1726'; c.fillRect(0, 0, w, h); c.fillStyle = '#1eb5e6'; c.fillRect(0, 0, w, 10); c.fillStyle = '#1eaa3a'; c.fillRect(0, h - 10, w, 10);
      c.textAlign = 'center'; c.fillStyle = '#fff'; c.font = `900 190px ${FONT}`; c.fillText(String(tot || ''), w / 2, 200);
      (g || []).forEach(([n, cc, t], k) => { const y = 310 + k * 100; c.fillStyle = cc; c.fillRect(60, y - 52, 68, 68); c.textAlign = 'left'; c.fillStyle = '#e6eef7'; fit(c, tx(t), w - 190, 76, 800); c.fillText(tx(t), 150, y + 6); });
      tallyT.needsUpdate = true; }
    drawTally([]);
    // the presidium and the rostrum, the flag, the chamber's name over them
    const pres = new THREE.Mesh(new THREE.BoxGeometry(16, 1.1, 5), stoneM); pres.position.set(0, .55, -6.5); CH.add(pres);
    const pdesk = new THREE.Mesh(new RoundedBoxGeometry(9, 1.0, 1.0, 2, .08), woodM); pdesk.position.set(0, 1.6, -6.2); pdesk.castShadow = true; CH.add(pdesk);
    [-3, 0, 3].forEach(x => { const b = new THREE.Mesh(new RoundedBoxGeometry(.75, 1.2, .14, 2, .05), mat('#5a1f1f', { roughness: .6 })); b.position.set(x, 2.0, -7.2); CH.add(b); });
    const ros = new THREE.Mesh(new RoundedBoxGeometry(1.3, 1.25, .8, 2, .08), woodM); ros.position.set(0, .63, -2.6); ros.castShadow = true; CH.add(ros);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(34, 34, 15, 128, 1, true), new THREE.MeshStandardMaterial({ side: THREE.BackSide, roughness: .8, map: canvasTex(2048, 512, (g, w, h) => {
      g.fillStyle = '#efe7d6'; g.fillRect(0, 0, w, h); g.fillStyle = '#6b3f1f'; g.fillRect(0, h * .72, w, h * .28); g.fillStyle = 'rgba(0,0,0,.18)'; for (let x = 0; x < w; x += 32) g.fillRect(x, h * .72, 2, h * .28);
      for (let x = 0; x < w; x += 128) { const gr = g.createLinearGradient(0, h * .08, 0, h * .62); gr.addColorStop(0, '#cfe3f3'); gr.addColorStop(1, '#f7f1e3'); g.fillStyle = gr; g.fillRect(x + 34, h * .08, 60, h * .54); g.strokeStyle = '#c9a227'; g.lineWidth = 4; g.strokeRect(x + 34, h * .08, 60, h * .54); } }) }));
    wall.position.y = 7.5; CH.add(wall);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(22, 12), new THREE.MeshStandardMaterial({ map: woodTex('#6b3f1f', '#3f2210'), roughness: .5 })); back.position.set(0, 6, -10.5); CH.add(back);
    const name = new THREE.Mesh(new THREE.PlaneGeometry(16, 1.3), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(1600, 130, (g, w, h) => { g.fillStyle = '#e8c766'; g.textAlign = 'center'; fit(g, tx(VT.lc), w * .96, 70, 800); g.fillText(tx(VT.lc), w / 2, 90); }) }));
    name.position.set(0, 10.6, -10.45); CH.add(name);
    const chFlag = flagCloth(5.2, 2.6); chFlag.position.set(-2.6, 7.6, -10.3); CH.add(chFlag); chFlag.userData.wave(.4);   // on the wall it hangs still (owner 2026-12-23)
    const dome = new THREE.Mesh(new THREE.SphereGeometry(34, 96, 32, 0, PI * 2, 0, PI / 2), new THREE.MeshStandardMaterial({ side: THREE.BackSide, roughness: .7, map: canvasTex(1024, 512, (g, w, h) => {
      g.fillStyle = '#f4efe4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a227'; g.lineWidth = 3; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 60; y < h; y += 70) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      const gr = g.createLinearGradient(0, 0, 0, 90); gr.addColorStop(0, '#bfe4ff'); gr.addColorStop(1, 'rgba(191,228,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, 90); }) }));
    dome.position.y = 15; CH.add(dome);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(10, .25, 12, 120), new THREE.MeshBasicMaterial({ color: 0xfff1c8 })); halo.rotation.x = PI / 2; halo.position.y = 27; CH.add(halo);
    CH.add(new THREE.HemisphereLight(0xfff6e8, 0x3a2a20, .85)); [[0, 26, 0, 170], [-14, 12, 8, 60], [14, 12, 8, 60], [0, 9, -4, 70]].forEach(([x, y, z, i]) => { const L = new THREE.PointLight(0xfff1dc, i, 60, 1.2); L.position.set(x, y, z); CH.add(L); });

    // ---- the steps
    const PH = i => { const st = sc.st[i] || {}; return st.ph || (st.g ? 'parl' : 'arrive'); };
    const V3 = (...a) => new THREE.Vector3(...a), IN = { desk: 1, booth: 1, box: 1, count: 1 };
    const VIEW = { arrive: [V3(SX - 9, 5.5, 52), V3(SX, 5, 2)], desk: [V3(DX, 1.62, DZ + 1.55), V3(DX, .95, DZ - .1)], booth: [V3(BX + .42, 1.62, BZ[1] + .05), V3(BX - .2, 1.0, BZ[1])],
      box: [V3(.62, 1.62, -1.55), V3(.1, 1.12, -2.3)], count: [V3(DX + .1, 2.45, DZ + 1.45), V3(DX, .76, DZ - .1)], route: [mid(pins[0].p, CEC, .5, 8600).add(V3(-300, 0, 7600)), mid(pins[0].p, CEC, .5, 0)], cec: [CEC.clone().add(V3(-420, 520, 1250)), CEC.clone().add(V3(0, 260, -300))], parl: [V3(CX, 13, 30), V3(CX, 2.5, -3)] };
    // how near and far the reader may zoom at each step: inside, never out through the walls (owner 2026-12-23)
    const LIM = { arrive: [3, 9000], desk: [.35, 2.4], booth: [.2, .95], box: [.3, 1.7], count: [.4, 2.6], route: [300, 40000], cec: [150, 9000], parl: [4, 30] };
    // the way in: from the yard, up the porch, through the doors, along the lobby, into the classroom
    const WAY = new THREE.CatmullRomCurve3([VIEW.arrive[0].clone(), V3(-3, 2.4, FZ + 20), V3(-.6, 1.75, FZ + 9), V3(0, 2.0, FZ + 3.6), V3(0, 1.9, FZ + .2), V3(0, 1.75, FZ - 2.6), V3(.7, 1.68, 5.5), V3(1.3, 1.64, 3.6), V3(DX, 1.62, DZ + 1.55)]);
    let ph = '', held = null, cur = -1, tok = 0;
    const limits = (p, t) => { if (t !== tok) return; ctl.minDistance = LIM[p][0]; ctl.maxDistance = LIM[p][1]; };
    function walk(back, endP, endT, dur, done) {   // along the way (or back out); the view looks ahead, then turns to what the step shows
      doorTo(1, 900); ctl.minDistance = .01; ctl.maxDistance = 1e6; const L = WAY.getLength(), t0 = ctl.target.clone(), p0 = cam.position.clone();
      tween(dur, k => { const e = k * k * (3 - 2 * k), u = back ? 1 - e : e, p = WAY.getPointAt(u), ahead = WAY.getPointAt(clamp(u + (back ? -1 : 1) * 2.5 / L, 0, 1)).setY(back ? 3.5 : 1.45);
        const f0 = clamp(e * 6, 0, 1); p.lerp(p0, 1 - f0);
        cam.position.copy(p); const tail = clamp((e - .78) / .22, 0, 1); ctl.target.copy(ahead).lerp(endT, tail * tail); if (e < .12) ctl.target.lerp(t0, 1 - e / .12);
        if (tail > 0) cam.position.lerp(endP, tail * tail); }, 0, () => { doorTo(0, 900); WANT = endP.distanceTo(endT); done && done(); });
    }
    function go(i, dur = 1800) { const p = PH(i), st = sc.st[i] || {}, was = ph; ph = p; cur = i; const [a, b] = VIEW[p], t = ++tok; if (IN[p]) goIn();
      tw.length = 0; ctl.minDistance = .01; ctl.maxDistance = 1e6;
      const T = p === 'route' || p === 'cec' ? Math.max(dur, 3000) : dur;
      // the first step comes down from space onto the real city, to the school's door
      if (p === 'arrive' && dur && !IN[was]) { const A0 = V3(SX + 2500, 26000, 9000), T0 = V3(SX, 0, 0);
        tween(Math.max(dur, 7500), k => { const e = k * k * (3 - 2 * k), hh = Math.exp(Math.log(A0.y) + (Math.log(a.y) - Math.log(A0.y)) * e), f = 1 - (hh - a.y) / (A0.y - a.y);
          cam.position.set(A0.x + (a.x - A0.x) * f, hh, A0.z + (a.z - A0.z) * f); ctl.target.lerpVectors(T0, b, f * f); }, 0, () => { WANT = a.distanceTo(b); limits(p, t); }); }
      else if (dur && ((IN[p] && !IN[was]) || (p === 'arrive' && IN[was]))) {   // walking in or out, never a jump
        const back = p === 'arrive'; if (!back && was !== 'arrive') { cam.position.copy(VIEW.arrive[0]); ctl.target.copy(VIEW.arrive[1]); }
        walk(back, a.clone(), b.clone(), 6200, () => { if (IN[p] && p !== 'desk') camAt(a.clone(), b.clone(), 1200); limits(p, t); }); }
      else { camAt(a.clone(), b.clone(), T); setTimeout(() => limits(p, t), (dur ? T : 0) + 60); }
      held = p === 'desk' ? 'take' : p === 'booth' ? 'mark' : p === 'box' ? 'drop' : null;
      tick = p === 'box' ? 1 : 0; drawBallot(); fold(p === 'box' ? 1 : 0);
      ballot.visible = ['desk', 'booth', 'box'].includes(p); pen.visible = false;
      if (p === 'desk') { const from = V3(DX + .45, .86, DZ + .02), to = V3(DX + .25, 1.3, DZ + 1.05); ballot.position.copy(from); ballot.rotation.set(-PI / 2, 0, 0); held = 'hand';
        tween(1500, k => { ballot.position.lerpVectors(from, to, k); ballot.rotation.x = -PI / 2 + k * 1.15; }, 700); }
      if (p === 'booth') { ballot.position.set(BX - .2, 1.0135, BZ[1]); ballot.rotation.set(-PI / 2, 0, PI / 2); ballot.updateMatrixWorld(true); pen.visible = true;
        const at = (x, y, lift) => ballot.localToWorld(V3((x / 384 - .5) * BW, (.5 - y / 540) * BH, 0)).add(V3(0, lift, 0)), rest = at(470, 420, .004);
        const place = (q, lift) => { const [x, y] = tickXY(q); pen.position.copy(at(x, y, lift)); };
        pen.quaternion.setFromUnitVectors(V3(0, 1, 0), PENLEAN); pen.position.copy(rest);
        tween(3400, k => { if (k < .25) { const q = k / .25, s0 = tickXY(0); pen.position.lerpVectors(rest, at(s0[0], s0[1], .03 * (1 - q)), q * q * (3 - 2 * q)); }
          else if (k < .75) { const q = (k - .25) / .5; tick = q; drawBallot(); place(q, Math.sin(q * PI) * .0006); }
          else { if (tick < 1) { tick = 1; drawBallot(); } const q = (k - .75) / .25, e = tickXY(1); pen.position.lerpVectors(at(e[0], e[1], 0), rest, q); } }, 900,
          () => tween(900, k => fold(k * k * (3 - 2 * k)), 300)); }
      if (p === 'box') { // the folded ballot over the slot, edge down, slid through it, then down onto the others
        const from = V3(.45, 1.42, -1.75), over = V3(.1, 1.232 + .02, -2.3), inBox = V3(.1, 1.232 - .03, -2.3), rest = V3(.06, .9, -2.32);
        ballot.position.copy(from); ballot.rotation.set(-.5, .4, 0);
        tween(3600, k => { if (k < .35) { const q = k / .35, e = q * q * (3 - 2 * q); ballot.position.lerpVectors(from, over, e); ballot.position.y += BH / 2 * e + Math.sin(e * PI) * .06; ballot.rotation.set(-.5 * (1 - e), .4 * (1 - e), 0); }
          else if (k < .7) { const q = (k - .35) / .35; ballot.position.copy(over).setY(over.y + BH / 2 * (1 - q) + (inBox.y - over.y) * q); ballot.rotation.set(0, 0, 0); }
          else { const q = (k - .7) / .3; ballot.position.lerpVectors(inBox, rest, q * q); ballot.rotation.set(-PI / 2 * q, 0, .3 * q); } }, 700); }
      // the count: the lid opens, the ballots come out folded, each is opened on the table and laid on its candidate's pile
      const n3 = [0, 0, 0]; TALLY.forEach((L, c) => { L.a = p === 'count' ? 1 : 0; L.e.innerHTML = `<b>${esc(tx(VT.c))} ${c + 1}</b><br><span style="font-size:22px">0</span>`; });
      counted.forEach((m, k) => { m.visible = false; if (p !== 'count') return; const c = m.userData.c, from = V3(.1, 1.2, -2.3), open = V3(DX + .05, .80, DZ + .22), to = PILE[c].clone(), h = [...CNT.slice(0, k)].filter(x => x === c).length;
        to.y += h * .0025; m.material.map = backTex; m.material.needsUpdate = true; m.scale.set(1, .5, 1);
        tween(1500, q => { m.visible = true; if (q < .45) { const e = q / .45; m.position.lerpVectors(from, open, e); m.position.y += Math.sin(e * PI) * .55; m.rotation.set(-PI / 2, 0, e * 3); }
          else if (q < .65) { const e = (q - .45) / .2; if (m.material.map === backTex && e > .5) { m.material.map = markTex[c]; m.material.needsUpdate = true; } m.scale.y = .5 + .5 * e; m.position.copy(open); m.rotation.set(-PI / 2, 0, 0); }
          else { const e = (q - .65) / .35; if (m.material.map !== markTex[c]) { m.material.map = markTex[c]; m.material.needsUpdate = true; } m.scale.y = 1; m.rotation.set(-PI / 2, 0, 0); m.position.lerpVectors(open, to, e * (2 - e)); m.position.y += Math.sin(e * PI) * .06; } }, 700 + k * 230,
          () => { n3[c]++; TALLY[c].e.innerHTML = `<b>${esc(tx(VT.c))} ${c + 1}</b><br><span style="font-size:22px">${n3[c]}</span>`; }); });
      inside.forEach(b => { b.visible = p !== 'count'; });
      tween(dur ? 700 : 1, k => { lid.rotation.x = (p === 'count' ? -1.6 : 0) * k + lid.rotation.x * (1 - k); });
      pins.forEach((q, k) => { const on = p === 'route' || (p === 'cec' && k === 2); q.L2.a = on ? 1 : 0; tween(600, t => { q.beam.material.opacity = on ? .35 * t : .35 * (1 - t) * q.beam.material.opacity; }); });
      env.visible = p === 'route'; envG.material.opacity = p === 'route' ? .9 : 0; arcM.geometry.setDrawRange(0, 0);
      if (p === 'route') tween(4200, k => { const q = arc.getPointAt(Math.min(.999, k)), q2 = arc.getPointAt(Math.min(1, k + .01)); env.position.copy(q); env.lookAt(q2); envG.position.copy(q); arcM.geometry.setDrawRange(0, Math.floor(arcM.geometry.index.count * k / 6) * 6); }, 600);
      scr.material.opacity = 0; if (p === 'cec') tween(1000, k => { scr.material.opacity = k; }, 700);
      if (p === 'parl') { const outc = []; (st.g || []).forEach(([c, h]) => { for (let k = 0; k < c; k++) outc.push(h); }); drawTally(st.g);
        // seats the law has not created yet stay sunk; new ones rise one after another; each lamp lights in its group's colour
        const order = seats.map((_, j) => j).sort((x, y) => Math.abs(seats[x].a - PI / 2) - Math.abs(seats[y].a - PI / 2) || seats[x].k - seats[y].k), want = new Array(seats.length).fill(0); order.slice(0, outc.length).forEach(j => { want[j] = 1; });
        let ci = 0; const colOf = seats.map(() => null); seats.forEach((_, j) => { if (want[j]) colOf[j] = outc[ci++]; });
        seats.forEach((q, j) => { const f0 = seatF[j], f1 = want[j], c0 = colNow[j].clone(), c1 = col(colOf[j] || '#8a6a52'), lc = col(colOf[j] || '#3a2a20'), l0 = new THREE.Color(); lampI.getColorAt(j, l0);
          const d = (f1 > f0 ? 600 : 0) + (j % 40) * 22; if (dur === 0) { seatAt(j, f1); colNow[j].copy(c1); backI.setColorAt(j, c1); lampI.setColorAt(j, lc); backI.instanceColor.needsUpdate = lampI.instanceColor.needsUpdate = true; return; }
          tween(700, k => { if (f0 !== f1) seatAt(j, f0 + (f1 - f0) * k); colNow[j].lerpColors(c0, c1, k); backI.setColorAt(j, colNow[j]); l0.lerp(lc, k); lampI.setColorAt(j, l0); backI.instanceColor.needsUpdate = lampI.instanceColor.needsUpdate = true; }, d); }); }
    }
    const fwd = new THREE.Vector3(), rt = new THREE.Vector3(), upv = new THREE.Vector3();
    let lastT = 0;
    function tickF(t, dt) {
      LD.a = ready[IN[ph] ? 'classroom' : 'tashkent'] ? 0 : 1;   // only what this step shows
      // near and far follow the height, so the city is sharp from space and the room from a step away
      { const hh = Math.max(1, cam.position.y), nn = clamp(hh * .0015, .1, 60); if (Math.abs(cam.near - nn) > .02 || cam.far < hh * 8) { cam.near = nn; cam.far = Math.max(4000, hh * 8); cam.updateProjectionMatrix(); } }
      oflag.userData.wave(t * .6);
      // the voter holds the ballot low in the view while walking to the booth
      if (ph === 'desk' && held === 'hand' && !tw.length) { cam.getWorldDirection(fwd); rt.crossVectors(fwd, cam.up).normalize(); upv.crossVectors(rt, fwd).normalize();
        ballot.position.copy(cam.position).add(fwd.clone().multiplyScalar(.5)).add(upv.clone().multiplyScalar(-.24 + Math.sin(t * 2.2) * .004)).add(rt.clone().multiplyScalar(.2)); ballot.quaternion.copy(cam.quaternion); ballot.rotateX(-.65); }
      // a breath of air in the curtains; the people breathe
      curt.forEach((c, k) => { c.traverse(b => { if (b.isBone && /Curtain00[123]/.test(b.name)) b.rotation.z = Math.sin(t * .9 + k + b.id) * .03; }); });
      people.forEach((m, k) => { m.traverse(b => { if (b.isBone && /^spine_03/.test(b.name)) { b.userData.q0 = b.userData.q0 || b.quaternion.clone(); b.quaternion.copy(b.userData.q0).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.sin(t * 1.3 + k * 2) * .012))); } }); });
    }
    // 2D: the voter's way as stations; the chamber's seats for the last steps
    const ICON = { arrive: '🏫', desk: '🪪', booth: '🚪', box: '🗳️', count: '🔢', route: '📨', cec: '🏛️' }, ORD = ['arrive', 'desk', 'booth', 'box', 'count', 'route', 'cec'];
    const flat = i => { const p = PH(i); if (p === 'parl') return parlSVG(sc, i); const at = ORD.indexOf(p);
      const nodes = ORD.map((q, k) => { const x = 70 + k * 143, on = k === at, past = k < at; return `<g style="opacity:${on || past ? 1 : .45}"><circle cx="${x}" cy="120" r="${on ? 46 : 34}" fill="${on ? '#1a5e94' : past ? '#cfe3f3' : '#eef1f4'}" stroke="#1a5e94" stroke-width="3"/><text x="${x}" y="${on ? 136 : 131}" font-size="${on ? 42 : 30}" text-anchor="middle">${ICON[q]}</text><text x="${x}" y="200" font-size="15" font-weight="700" text-anchor="middle" fill="#1b2633">${esc(tx((sc.st[ORD.indexOf(q)] || {}).t || ''))}</text></g>`; }).join('');
      return { html: `<svg class="vote" viewBox="0 0 1000 240" style="width:100%;height:100%;background:#f7f9fb"><line x1="70" y1="120" x2="928" y2="120" stroke="#cfd8e3" stroke-width="6"/><line x1="70" y1="120" x2="${70 + at * 143}" y2="120" stroke="#1a5e94" stroke-width="6"/>${nodes}</svg>` }; };
    const O = schOut(s, go, tickF, sc, { min: .2, far: 120000, flat }); O.zoom = 1; O.lim = true; return O;   // its own zoom limits per phase (LIM)
  };

  // ------------------------------------------------------------------------------------------- diagram: planets round a sun
  // textures for the solar system: a granular sun, planets of four kinds tinted by the node's colour, a nebula sky
  function planetTex(kind, base) {
    const c0 = col(base), hsl = {}; c0.getHSL(hsl); const tone = (dl, ds = 0, dh = 0) => '#' + new THREE.Color().setHSL((hsl.h + dh + 1) % 1, clamp(hsl.s + ds, 0, 1), clamp(hsl.l + dl, 0, 1)).getHexString();
    return canvasTex(512, 256, (g, w, h) => {
      if (kind === 'gas') { for (let y = 0; y < h; y += 2) { const b = Math.sin(y * .09) * .5 + Math.sin(y * .23 + 1) * .3 + Math.sin(y * .031) * .4; g.fillStyle = tone(b * .12 - .02, -.05 + b * .05, b * .02); g.fillRect(0, y, w, 2); }
        for (let i = 0; i < 90; i++) { const y = Math.random() * h, x = Math.random() * w; g.fillStyle = tone(Math.random() * .2 - .1); g.globalAlpha = .35; g.beginPath(); g.ellipse(x, y, 20 + Math.random() * 60, 1.5 + Math.random() * 3, 0, 0, 6.283); g.fill(); }
        g.globalAlpha = .8; g.fillStyle = tone(-.12, .1, -.02); g.beginPath(); g.ellipse(w * .62, h * .62, 26, 12, 0, 0, 6.283); g.fill(); g.globalAlpha = 1; return; }
      if (kind === 'earth') { g.fillStyle = '#1d4f8a'; g.fillRect(0, 0, w, h);
        for (let i = 0; i < 26; i++) { const x = Math.random() * w, y = h * (.15 + Math.random() * .7); g.fillStyle = i % 3 ? tone(-.08, -.1) : '#6b7d3a'; g.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, r = 14 + Math.random() * 26; g.lineTo(x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r); } g.fill(); }
        g.fillStyle = '#f2f5f8'; g.fillRect(0, 0, w, 12); g.fillRect(0, h - 12, w, 12);
        g.globalAlpha = .55; for (let i = 0; i < 60; i++) { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 12 + Math.random() * 40, 2 + Math.random() * 4, Math.random() * .4 - .2, 0, 6.283); g.fill(); } g.globalAlpha = 1; return; }
      g.fillStyle = tone(kind === 'ice' ? .18 : -.05, kind === 'ice' ? -.25 : -.15); g.fillRect(0, 0, w, h);
      for (let i = 0; i < 1600; i++) { g.fillStyle = tone(Math.random() * .16 - .08, -.1); g.globalAlpha = .4; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); }
      for (let i = 0; i < (kind === 'ice' ? 20 : 70); i++) { const x = Math.random() * w, y = Math.random() * h, r = 2 + Math.pow(Math.random(), 3) * 16; g.globalAlpha = .55; g.fillStyle = tone(-.14); g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill(); g.fillStyle = tone(.08); g.beginPath(); g.arc(x - r * .25, y - r * .25, r * .7, 0, 6.283); g.fill(); }
      if (kind === 'ice') { g.globalAlpha = .5; g.strokeStyle = tone(-.2, .1); for (let i = 0; i < 40; i++) { g.lineWidth = 1 + Math.random() * 1.5; g.beginPath(); g.moveTo(Math.random() * w, Math.random() * h); g.lineTo(Math.random() * w, Math.random() * h); g.stroke(); } }
      g.globalAlpha = 1; });
  }
  let SUNT = null, NEBT = null;
  const sunTex = () => SUNT || (SUNT = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#ff9a1f'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) { const x = Math.random() * w, y = Math.random() * h, r = 1 + Math.random() * 3.5; g.fillStyle = Math.random() < .5 ? '#ffd27a' : '#e8650c'; g.globalAlpha = .35; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill(); }
    for (let i = 0; i < 9; i++) { g.globalAlpha = .6; g.fillStyle = '#7a2a05'; g.beginPath(); g.arc(Math.random() * w, h * (.3 + Math.random() * .4), 2 + Math.random() * 4, 0, 6.283); g.fill(); } g.globalAlpha = 1; }));
  const nebTex = () => NEBT || (NEBT = canvasTex(1024, 512, (g, w, h) => { g.fillStyle = '#03050c'; g.fillRect(0, 0, w, h);
    const blob = (x, y, r, c, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
    for (let i = 0; i < 40; i++) { const t = i / 40, x = w * (.15 + .7 * t) + Math.sin(i * 1.7) * 80, y = h * .5 + Math.sin(t * 6 + 1) * h * .18; blob(x, y, 60 + Math.random() * 120, ['#3a2a7a', '#7a2a6a', '#1f4f8a', '#8a4a2a'][i % 4], .22); }
    for (let i = 0; i < 2600; i++) { g.globalAlpha = Math.random() * .9; g.fillStyle = ['#ffffff', '#cfe0ff', '#ffe9c9'][i % 3]; const r = Math.random() < .97 ? .7 : 1.6; g.fillRect(Math.random() * w, Math.random() * h, r, r); } g.globalAlpha = 1; }));
  // ------------------------------------------------------------------------------------------- yot.8: the organisations' flag plaza
  // owner 2026-12-23: "the organisations without maps or planets". A granite plaza in the real Tashkent (tools/history/tashkent.py),
  // the Uzbek flag on the tall pole in the middle; one pole per organisation in an arc. When Uzbekistan joins one, its banner (the
  // organisation's name and the date, in its colour; no emblem is drawn) is hoisted up the pole and unfurls, the Uzbek flag beneath it.
  STY.sch.flags = sc => {
    const s = stage('#d7e3ee', 400, 4200); s.background = skyTex('#5d9ad8', '#f7f1e6', '#b3cfee'); s.environment = envMap(); s.environmentIntensity = .8;
    s.userData.sun.position.set(50, 80, 60); s.userData.sun.intensity = 2.6; const sh = s.userData.sun.shadow.camera; sh.left = -60; sh.right = 60; sh.top = 60; sh.bottom = -60; sh.far = 300; sh.updateProjectionMatrix();
    cloudsOver(s, 12, 120, 240);
    const SP = [RP.om[0] + 380, RP.om[1] - 240], TK = new THREE.Group(); TK.position.set(-SP[0], 0, -SP[1]); s.add(TK);
    rawData('tashkent').then(bin => { TK.add(realCity(bin, [SP[0], SP[1], 70]).g); }).catch(() => {});
    model('tvtower').then(m => { const b0 = new THREE.Box3().setFromObject(m), k = 375 / (b0.max.y - b0.min.y); m.scale.multiplyScalar(k); m.position.set(RP.tv[0] - SP[0], -b0.min.y * k, RP.tv[1] - SP[1]); m.traverse(q => { if (q.isMesh) q.castShadow = false; }); s.add(m); }).catch(() => {});
    { const c = document.createElement('div'); c.className = 'hcr'; c.textContent = '3D: Sketchfab, CC BY (hist/m/LICENSE.md) · Copernicus Sentinel-2, 2025 · © OpenStreetMap contributors, Overture Maps'; ov.appendChild(c); }
    // the plaza: polished granite rings, a lawn round it, trees behind
    const gT = grain(1024, 1024, '#c7c2bb', ['#b3ada6', '#d9d4cd', '#9e9891', '#e7e2db'], 9000, 2);
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(34, 34.6, .6, 128), new THREE.MeshStandardMaterial({ map: gT, roughness: .35, metalness: .05 })); plaza.position.y = .3; plaza.receiveShadow = true; s.add(plaza);
    [12, 24].forEach(r => { const rg = new THREE.Mesh(new THREE.RingGeometry(r - .35, r + .35, 160), new THREE.MeshStandardMaterial({ color: 0x6f6a64, roughness: .3 })); rg.rotation.x = -PI / 2; rg.position.y = .62; rg.receiveShadow = true; s.add(rg); });
    const lawnT = grain(256, 256, '#7fae5a', ['#6f9c4c', '#93bf6c'], 2500, 3); lawnT.wrapS = lawnT.wrapT = THREE.RepeatWrapping; lawnT.repeat.set(10, 10);
    const lawn = new THREE.Mesh(new THREE.CylinderGeometry(60, 60, .3, 96), new THREE.MeshStandardMaterial({ map: lawnT, roughness: 1 })); lawn.position.y = .15; lawn.receiveShadow = true; s.add(lawn);
    { const pts = []; for (let k = 0; k < 14; k++) { const a = PI * (1.05 + k / 13 * .9); pts.push([Math.cos(a) * 48, Math.sin(a) * 48]); } trees(s, pts, 1.4, () => .3); }
    const steel = new THREE.MeshStandardMaterial({ color: 0xe9ecef, metalness: .9, roughness: .22 });
    function pole(h, x, z) { const g = new THREE.Group(); g.position.set(x, .6, z); s.add(g);
      const p = new THREE.Mesh(new THREE.CylinderGeometry(.16, .26, h, 24), steel); p.position.y = h / 2; p.castShadow = true; g.add(p);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1.1, .5, 32), new THREE.MeshStandardMaterial({ color: 0x55504a, roughness: .4 })); base.position.y = .25; base.receiveShadow = base.castShadow = true; g.add(base);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(.32, 20, 14), new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 1, roughness: .25 })); ball.position.y = h + .25; g.add(ball);
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, h, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .8 })); rope.position.set(.24, h / 2, 0); g.add(rope); return g; }
    const hub = hubOf(sc), sats = sc.nodes.filter(n => n !== hub), N = sats.length;
    // the hub: the Uzbek flag on a 30 m pole
    const hp = pole(30, 0, -6), hf = flagCloth(9, 4.5); hf.position.set(.26, 27.6, 0); hp.add(hf);
    const HL = lab(ndHTML(hub), () => hp.localToWorld(new THREE.Vector3(0, 32, 0)), 'nd big'); HL.e.classList.add('on');
    const banner = nd => { const t = tx(nd.t), m = /^(.*?)\s*\((.*)\)\s*$/.exec(t) || [t, t, ''];
      return canvasTex(800, 400, (g, w, h) => { g.fillStyle = nd.col || '#1d6fa5'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 14; g.strokeRect(22, 22, w - 44, h - 44);
        g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, m[1], w - 90, 150, 900); g.fillText(m[1], w / 2, h * .44); g.font = `700 58px ${FONT}`; g.fillText(m[2], w / 2, h * .8); }); };
    const P = sats.map((nd, j) => { const a = PI * (1.12 + (N < 2 ? .38 : j / (N - 1) * .76)), x = Math.cos(a) * 22, z = Math.sin(a) * 22 + 6, H = 18, g = pole(H, x, z);
      const f = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 3.8, 24, 12).translate(3.8, 0, 0), new THREE.MeshStandardMaterial({ map: banner(nd), side: THREE.DoubleSide, roughness: .85 })); f.castShadow = true; f.position.set(.26, 2.2, 0); f.scale.set(.08, 1, 1); g.add(f);
      const p0 = f.geometry.attributes.position.array.slice();
      const uf = flagCloth(4, 2); uf.position.set(.26, 1.4, 0); uf.scale.set(.08, 1, 1); g.add(uf);
      const L = lab(ndHTML(nd), () => g.localToWorld(new THREE.Vector3(3.8, H + 1.4, 0)), 'nd big'); L.a = 0;
      return { nd, g, f, uf, p0, L, H, k: 0, on: false, ph: j * 1.3 }; });
    function go(i, dur = 1400) { const on = onAt(sc, i), newly = [];
      P.forEach(p => { const want = on.has(p.nd.id); if (want === p.on) return; p.on = want; if (want) newly.push(p); const k0 = p.k;
        tween(dur ? 2600 : 1, q => { p.k = k0 + ((want ? 1 : 0) - k0) * q; const y = 2.6 + (p.H - 4.6) * p.k; p.f.position.y = y; p.uf.position.y = Math.max(1.3, y - 3.4);
          const u = clamp((p.k - .55) / .45, 0, 1); p.f.scale.x = .08 + .92 * u; p.uf.scale.x = .08 + .92 * u; }, want && dur ? 300 : 0);
        p.L.e.classList.toggle('on', want); });
      const last = newly[newly.length - 1] || null; P.forEach(p => { p.L.a = last === p ? 1 : 0; }); HL.a = newly.length ? .5 : 1;
      const tgt = last, base = new THREE.Vector3(0, 12, 2);
      if (tgt) { const w = tgt.g.position, d = new THREE.Vector3(w.x, 0, w.z).normalize(); camAt(new THREE.Vector3(w.x * .55, 15, 44), new THREE.Vector3(w.x * .7, 11, w.z * .5), dur ? 2400 : 0); }
      else camAt(new THREE.Vector3(4, 17, 52), base, dur ? 2400 : 0); }
    function tick(t) { hf.userData.wave(t); P.forEach(p => { if (p.k < .02) return; const ps = p.f.geometry.attributes.position; for (let v = 0; v < ps.count; v++) { const x = p.p0[v * 3]; ps.setZ(v, Math.sin(x * 1.5 - t * 2.8 + p.ph) * .05 * x * p.k); ps.setY(v, p.p0[v * 3 + 1] - x * x * .008); } ps.needsUpdate = true; p.f.geometry.computeVertexNormals(); p.uf.userData.wave(t + p.ph); }); }
    return schOut(s, go, tick, sc, { min: 14, far: 3800, max: 120 });
  };
  STY.sch.orbit = sc => {
    // a solar system: the hub is the sun (granular, with a corona), the others are planets of different kinds on tilted orbits;
    // a planet that turns on takes its colour, a beam of light reaches it from the sun and pulses run along it
    const s = stage('#050812', 0, 0); s.fog = null; dim(s, .18, .4);
    const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 40, 20), new THREE.MeshBasicMaterial({ map: nebTex(), side: THREE.BackSide, depthWrite: false })); s.add(sky); s.background = col('#03050c');
    const hub = hubOf(sc), sats = sc.nodes.filter(n => n !== hub), sys = new THREE.Group(); sys.rotation.x = .38; s.add(sys);
    const sun = new THREE.Mesh(new THREE.SphereGeometry(2.4, 64, 40), new THREE.MeshBasicMaterial({ map: sunTex(), color: 0xdddddd })); sys.add(sun);
    const cor = glow(hub.col || '#ffb347', 9, .5), cor2 = glow('#ff7a1a', 16, .25); sys.add(cor, cor2); const sl = new THREE.PointLight(0xffe2b0, 420, 80, 1.6); sys.add(sl);
    const HL = lab(ndHTML(hub), () => sun.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, -3.6, 0)), 'nd dk'); HL.a = .6;
    // an asteroid belt between the inner and outer orbits
    { const n = 700, im = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.09, 0), new THREE.MeshStandardMaterial({ color: 0x8a8278, roughness: 1, flatShading: true }), n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
      for (let k = 0; k < n; k++) { const a = Math.random() * PI * 2, r = 11.6 + (Math.random() - .5) * 1.6, sz = .4 + Math.random() * 1.4; M.compose(new THREE.Vector3(Math.cos(a) * r, (Math.random() - .5) * .5, Math.sin(a) * r), Q.setFromEuler(E.set(Math.random() * 6, Math.random() * 6, 0)), new THREE.Vector3(sz, sz, sz)); im.setMatrixAt(k, M); }
      sys.add(im); sys.userData.belt = im; }
    const kinds = ['rock', 'gas', 'earth', 'ice', 'gas', 'rock', 'earth', 'gas'];
    const P = sats.map((nd, j) => { const r = 6.2 + j * (14 / Math.max(1, sats.length - 1)) + (j > sats.length / 2 ? 1.6 : 0), a0 = j / sats.length * PI * 2 + j * .7, c = col(nd.col || '#13a58a'), kind = kinds[j % kinds.length], sz = kind === 'gas' ? 1.25 : kind === 'earth' ? .95 : .8;
      const orbit = new THREE.Mesh(new THREE.TorusGeometry(r, .02, 6, 200), new THREE.MeshBasicMaterial({ color: 0x3b4d70, transparent: true, opacity: .45 })); orbit.rotation.x = PI / 2; sys.add(orbit);
      const pl = new THREE.Mesh(new THREE.SphereGeometry(sz, 48, 32), new THREE.MeshStandardMaterial({ map: planetTex(kind, nd.col || '#13a58a'), color: 0x555a66, roughness: kind === 'ice' ? .35 : .85, emissive: c, emissiveIntensity: 0 })); pl.rotation.z = .3; sys.add(pl);
      let rg = null; if (kind === 'gas' && j % 2 === 1) { rg = new THREE.Mesh(new THREE.RingGeometry(sz * 1.4, sz * 2.2, 64), new THREE.MeshBasicMaterial({ map: canvasTex(256, 8, (g, w) => { for (let x = 0; x < w; x++) { g.fillStyle = `rgba(230,210,170,${(.3 + .5 * Math.abs(Math.sin(x * .21)) * (x % 23 < 3 ? .2 : 1)).toFixed(2)})`; g.fillRect(x, 0, 1, 8); } }), color: 0xffffff, transparent: true, opacity: .25, side: THREE.DoubleSide, depthWrite: false }));
        const uv = rg.geometry.attributes.uv, ps = rg.geometry.attributes.position; for (let k = 0; k < uv.count; k++) { const d = Math.hypot(ps.getX(k), ps.getY(k)); uv.setXY(k, (d - sz * 1.4) / (sz * .8), .5); } rg.rotation.x = PI / 2.3; pl.add(rg); }
      const halo = glow(nd.col || '#13a58a', sz * 4.2, 0); pl.add(halo);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(.03, .16, 1, 10, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); sys.add(beam);
      const dots = [0, 1, 2, 3].map(() => { const d = glow(nd.col || '#ffffff', .9, 0); sys.add(d); return d; });
      const L = lab(ndHTML(nd), () => pl.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, sz + 1, 0)), 'nd dk'); L.a = .4;
      return { nd, r, sz, a: a0, w: .14 / Math.sqrt(r / 6), pl, rg, halo, beam, dots, L, c, on: false, k: 0, orbit }; });
    const grey = col('#555a66'), white = col('#ffffff');
    function go(i, dur = 1400) { const on = onAt(sc, i);
      const hOn = on.has(hub.id), c0 = cor.material.opacity; tween(1200, q => { cor.material.opacity = c0 + ((hOn ? .95 : .5) - c0) * q; sl.intensity = 300 + (hOn ? 220 : 0) * q; }); HL.a = hOn ? 1 : .6; HL.e.classList.toggle('on', hOn);
      P.forEach(p => { const want = on.has(p.nd.id); if (want === p.on) return; p.on = want; const k0 = p.k;
        tween(1600, q => { p.k = k0 + ((want ? 1 : 0) - k0) * q; p.pl.material.color.lerpColors(grey, white, p.k); p.pl.material.emissiveIntensity = .12 * p.k; p.halo.material.opacity = .55 * p.k; if (p.rg) p.rg.material.opacity = .25 + .6 * p.k;
          p.beam.material.opacity = .5 * p.k; p.dots.forEach(d => d.material.opacity = p.k); p.orbit.material.color.lerpColors(col('#3b4d70'), p.c, p.k * .8); p.orbit.material.opacity = .45 + .4 * p.k;
          p.pl.scale.setScalar(.85 + .15 * p.k + Math.sin(q * PI) * .2 * (want ? 1 : 0)); p.L.a = .4 + .6 * p.k; }); p.L.e.classList.toggle('on', want); });
      if (i === 0 || dur === 0) { const [cp, ct] = fitCam(new THREE.Vector3(), 22, 12, 1.1, .5); camAt(cp, ct, dur ? 2600 : 0); }
    }
    const V1 = new THREE.Vector3(), Y1 = new THREE.Vector3(0, 1, 0);
    function tick(t, dt) { sun.rotation.y = t * .05; cor.scale.setScalar(9 + Math.sin(t * 1.3) * .5); cor2.scale.setScalar(16 + Math.sin(t * .7 + 1) * 1.2); sky.rotation.y = t * .004; if (sys.userData.belt) sys.userData.belt.rotation.y = t * .02;
      P.forEach((p, j) => { p.a += p.w * Math.min(dt || .016, .05) * (p.on ? 1 : .4); p.pl.position.set(Math.cos(p.a) * p.r, 0, Math.sin(p.a) * p.r); p.pl.rotation.y = t * .3;
        V1.copy(p.pl.position); const len = V1.length() - 2.4 - p.sz, grow = p.k; p.beam.position.copy(V1).setLength(2.4 + len * grow / 2); p.beam.scale.set(1, Math.max(.001, len * grow), 1); p.beam.quaternion.setFromUnitVectors(Y1, V1.clone().normalize());
        p.dots.forEach((d, k) => { const f = (t * .35 + k / 4 + j * .17) % 1; d.position.copy(V1).setLength(2.4 + len * grow * f); d.scale.setScalar(.9 * (1 - Math.abs(f - .5))); }); }); }
    return schOut(s, go, tick, sc, { dark: true, min: 8, far: 700 });
  };

  // ------------------------------------------------------------------------------------------- diagram: a summit hall of organisations
  // The owner (2026-12-23): the organisations as flags and emblems, not planets. A bright hall with a horseshoe table: Uzbekistan
  // (the hub) at the head; each organisation has a seat, a desk flag and a tall banner behind it that unrolls when it joins. The UN
  // and EU banners carry their emblems (the UN's globe and olive branches, the EU's twelve gold stars); the others their name.
  // owner 2026-12-24 ("these organisations don't have their own flags?"): the UN and EU flags are drawn as they are; for the OSCE,
  // the WTO, the SCO and UN Tourism the banner is a field in the colour of the organisation's flag with its name in full: their
  // emblems are registered marks, so they are not copied here
  const orgBanner = (bg, ac, full) => (g, w, h) => { const gg = g.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, bg); gg.addColorStop(1, '#' + col(bg).multiplyScalar(.75).getHexString()); g.fillStyle = gg; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(w * .12, h * .12, w * .76, w * .012); g.fillRect(w * .12, h * .62, w * .76, w * .012); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
    fit(g, ac, w * .8, w * .3, 900); g.fillText(ac, w / 2, h * .3); g.font = `700 ${w * .07}px ${FONT}`; wrap(g, tx(full), w / 2, h * .42, w * .78, w * .085, 3); g.textBaseline = 'alphabetic'; };
  const ORGF = {
    os: orgBanner('#0b3b6e', 'OSCE', { uz: "Yevropada xavfsizlik va hamkorlik tashkiloti", ru: 'Организация по безопасности и сотрудничеству в Европе', en: 'Organization for Security and Co-operation in Europe' }),
    wto: orgBanner('#1f5fa8', 'WTO', { uz: 'Jahon savdo tashkiloti', ru: 'Всемирная торговая организация', en: 'World Trade Organization' }),
    sco: orgBanner('#2e86c1', 'SCO', { uz: 'Shanxay hamkorlik tashkiloti', ru: 'Шанхайская организация сотрудничества', en: 'Shanghai Cooperation Organisation' }),
    tw: orgBanner('#0d6e8a', 'UN Tourism', { uz: 'BMT Jahon sayyohlik tashkiloti', ru: 'Всемирная туристская организация ООН', en: 'World Tourism Organization' }),
    un: (g, w, h) => { g.fillStyle = '#4b92db'; g.fillRect(0, 0, w, h); const cx = w / 2, cy = h * .42, r = w * .26; g.strokeStyle = '#fff'; g.lineWidth = w * .012;
      for (let k = 1; k <= 4; k++) { g.beginPath(); g.arc(cx, cy, r * k / 4, 0, 6.283); g.stroke(); }
      for (let k = 0; k < 8; k++) { g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(k * PI / 4) * r, cy + Math.sin(k * PI / 4) * r); g.stroke(); }
      g.fillStyle = '#fff'; for (const sd of [-1, 1]) for (let k = 0; k < 9; k++) { const a = PI / 2 + sd * (.35 + k * .28), x = cx + Math.cos(a) * r * 1.28, y = cy + Math.sin(a) * r * 1.28; g.save(); g.translate(x, y); g.rotate(a + sd * .6); g.beginPath(); g.ellipse(0, 0, w * .035, w * .014, 0, 0, 6.283); g.fill(); g.restore(); } },
    eu: (g, w, h) => { g.fillStyle = '#003399'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffcc00'; const cx = w / 2, cy = h * .42, r = w * .3;
      for (let k = 0; k < 12; k++) { const a = k * PI / 6, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; g.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? w * .022 : w * .055, b = -PI / 2 + j * PI / 5; g.lineTo(x + Math.cos(b) * rr, y + Math.sin(b) * rr); } g.fill(); } },
  };
  STY.sch.assembly = sc => {
    const s = stage('#f2ede4', 0, 0); s.fog = null; s.background = col('#efe8dc'); dim(s, .75, 1.3);
    const hub = hubOf(sc), sats = sc.nodes.filter(n => n !== hub), n = sats.length, R = 11, A0 = PI * .86, A1 = PI * .14;
    // the hall: a parquet floor, a curved panelled wall, a ceiling light ring
    const fl = new THREE.Mesh(new THREE.CircleGeometry(40, 64), new THREE.MeshStandardMaterial({ map: (() => { const t = woodTex('#b98a5a', '#7a5432'); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(8, 8); return t; })(), roughness: .5 })); fl.rotation.x = -PI / 2; fl.receiveShadow = true; s.add(fl);
    const carpet = new THREE.Mesh(new THREE.RingGeometry(R - 3.6, R + 3.2, 64, 1, 0, PI), mat('#2f5b8a', { roughness: 1 })); carpet.rotation.x = -PI / 2; carpet.position.y = .02; s.add(carpet);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(24, 24, 31, 72, 1, true, PI / 2 + .1, PI - .2), new THREE.MeshStandardMaterial({ map: (() => { const t = canvasTex(1024, 256, (g, w, h) => { g.fillStyle = '#e9dfcf'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(140,110,70,.35)'; g.lineWidth = 4; for (let x = 0; x < w; x += 64) { g.strokeRect(x + 6, 20, 52, h - 40); } }); t.wrapS = THREE.RepeatWrapping; t.repeat.set(4, 1); return t; })(), side: THREE.BackSide, roughness: .9 }));
    wall.position.y = 15.5; s.add(wall);
    // the horseshoe table
    const wood = new THREE.MeshStandardMaterial({ map: woodTex('#8b5a32', '#5a3a1e'), roughness: .35 });
    const top = new THREE.Mesh(new THREE.RingGeometry(R - 1.3, R + 1.3, 96, 1, 0, PI), wood); top.rotation.x = -PI / 2; top.position.y = 1.5; top.castShadow = top.receiveShadow = true; s.add(top);
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(R - 1.2, R - 1.2, 1.45, 96, 1, true, PI / 2, PI), wood); skirt.position.y = .75; s.add(skirt);
    const posOf = k => { const a = n > 1 ? A0 + (A1 - A0) * k / (n - 1) : PI / 2; return new THREE.Vector3(Math.cos(a) * R, 0, -Math.sin(a) * R); };
    const chairM = mat('#24364f', { roughness: .6 });
    const seat = (p, face) => { const g = new THREE.Group(); g.position.copy(p); g.lookAt(face); s.add(g); const sb = new THREE.Mesh(new THREE.BoxGeometry(1.2, .2, 1.1), chairM); sb.position.set(0, .95, -2.1); const bk = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.5, .18), chairM); bk.position.set(0, 1.75, -2.65); g.add(sb, bk); return g; };
    const flagTex = (nd, W = 512, H = 1024) => canvasTex(W, H, (g, w, h) => { const f = ORGF[nd.id]; if (f) f(g, w, h); else if (nd.id === 'uz') { FLAGS.uz(g, w, h * .5); g.fillStyle = '#1eb53a'; g.fillRect(0, h * .5, w, h * .5); } else { const c = nd.col || '#13a58a', gg = g.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, c); gg.addColorStop(1, '#' + col(c).multiplyScalar(.7).getHexString()); g.fillStyle = gg; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(w * .1, h * .7, w * .8, 6); }
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = `140px ${FONT}`; if (!ORGF[nd.id] && nd.id !== 'uz') g.fillText(nd.ic || '', w / 2, h * .45);
      fit(g, tx(nd.t), w * .84, 92, 900); g.fillText(tx(nd.t), w / 2, h * .86); });
    const mk = (nd, p, isHub) => { const c = col(nd.col || '#13a58a'), out = p.clone().setLength(isHub ? 0 : 22.5), g = new THREE.Group(); s.add(g);
      // the tall banner on the wall, unrolled by scaling from the rod down
      const bw = isHub ? 7 : 4.4, bh = isHub ? 3.5 : bw * 2, ban = new THREE.Mesh(new THREE.PlaneGeometry(bw, bh).translate(0, -bh / 2, 0), new THREE.MeshStandardMaterial({ map: isHub && nd.id === 'uz' ? canvasTex(600, 300, FLAGS.uz) : flagTex(nd), roughness: .8, side: THREE.DoubleSide }));
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, bw + .6, 8), mat('#c9a646', { metalness: .8, roughness: .3 })); rod.rotation.z = PI / 2;
      const bg = new THREE.Group(); bg.add(ban, rod); // owner 2026-12-24: Uzbekistan's flag hangs at the top of the hall, above every other banner, so nothing overlaps it
      if (isHub) bg.position.set(0, 25.2, -19); else { bg.position.set(out.x, 17.5, out.z); bg.lookAt(0, 17.5, 0); } s.add(bg); ban.scale.y = .02;
      // the desk flag and the name plaque on the table
      const dp = p.clone().setLength(isHub ? 0 : R - .5); if (isHub) dp.set(0, 0, 3.5);
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.4, 6), mat('#cfd3d8', { metalness: .8 })); stick.position.set(dp.x + .5, 2.2, dp.z); s.add(stick);
      const df = new THREE.Mesh(new THREE.PlaneGeometry(.8, .5), new THREE.MeshStandardMaterial({ map: nd.id === 'uz' ? canvasTex(300, 150, FLAGS.uz) : flagTex(nd, 256, 160), side: THREE.DoubleSide, roughness: .8 })); df.position.set(dp.x + .9, 2.65, dp.z); df.lookAt(df.position.clone().add(new THREE.Vector3(0, 0, 1))); s.add(df);
      const plq = new THREE.Mesh(new THREE.BoxGeometry(1.6, .45, .12), new THREE.MeshStandardMaterial({ color: 0xf6f1e6, emissive: c, emissiveIntensity: 0, roughness: .4 })); plq.position.set(dp.x - .3, 1.75, dp.z); plq.lookAt(isHub ? new THREE.Vector3(0, 1.75, 20) : new THREE.Vector3(0, 1.75, 0)); s.add(plq);
      if (!isHub) seat(p.clone().setLength(R + 2.4), new THREE.Vector3(0, 0, 0)); else { const pod = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.4, 1.4), wood); pod.position.set(0, 1.2, 4.2); s.add(pod); }
      const spot = glow(nd.col || '#ffd166', 5, 0); spot.position.set(bg.position.x, 13, bg.position.z); s.add(spot);
      // owner 2026-12-24: no Uzbek flag in the hall (neither banner nor desk flag); Uzbekistan is the name at the podium
      if (isHub) { bg.visible = false; stick.visible = false; df.visible = false; }
      const L = lab(isHub ? `<b>${esc(tx(nd.t))}</b>` : ndHTML(nd), isHub ? new THREE.Vector3(0, 4.6, 4.2) : bg.position.clone().add(new THREE.Vector3(0, -bh - 1.4, 0)), 'nd big'); L.a = .45;
      return { nd, ban, df, plq, spot, L, k: 0, on: false }; };
    const H = mk(hub, new THREE.Vector3(), true), P = sats.map((nd, k) => mk(nd, posOf(k), false)), all = [H, ...P];
    // the first slide unrolls its banners too (owner 2026-12-24: "the UN flag is not animating, it just stays")
    let first = true;
    function go(i, dur = 1400) { const on = onAt(sc, i); let order = 0; const intro = first && !dur; first = false; if (intro) dur = 1400;
      all.forEach(p => { const want = on.has(p.nd.id); if (want === p.on) return; p.on = want; const k0 = p.k;
        tween(dur ? 1500 : 1, q => { p.k = k0 + ((want ? 1 : 0) - k0) * q; p.ban.scale.y = Math.max(.02, p.k); p.plq.material.emissiveIntensity = .6 * p.k; p.spot.material.opacity = .5 * p.k; p.df.scale.setScalar(.4 + .6 * p.k); p.L.a = .45 + .55 * p.k; }, dur && want ? (intro ? 700 : 0) + (order++) * 250 : 0);
        p.L.e.classList.toggle('on', want); });
      if (i === 0 || intro) camAt(new THREE.Vector3(0, 15, 40), new THREE.Vector3(0, 12, -8), intro ? 0 : dur);
    }
    function tick(t) { all.forEach((p, j) => { if (p.on) p.df.rotation.y = Math.sin(t * 2 + j) * .15; }); }
    return schOut(s, go, tick, sc, { min: 8, far: 70, max: 60 });
  };

  // ------------------------------------------------------------------------------------------- diagram: a council at a round table
  // owner 2026-12-24 ("this won't work, change the idea of a castle"): the organisations meet at one round table in a bright hall.
  // The hub (the region) is the inlay in the middle of the table; every other node has a seat: a real leather chair (Sketchfab,
  // CC BY), a desk flag in its colour and a nameplate. A seat that turns on lights up, its flag rises and a band of light runs to
  // it across the table from the centre.
  STY.sch.council = sc => {
    const s = stage('#f3efe6', 0, 0); s.fog = null; s.background = skyTex('#e9eef4', '#fbf8f2', '#f2ece2');
    const hub = hubOf(sc), sats = sc.nodes.filter(n => n !== hub), n = sats.length, R = 7, TH = 2.05, RS = 9.2;
    // the hall: a light marble floor, a wine carpet under the table, a ring of columns and tall windows of light behind them
    const marble = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#ece6da'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 128) for (let x = 0; x < w; x += 128) { g.fillStyle = (x + y) / 128 % 2 ? '#e4dccd' : '#f1ece2'; g.fillRect(x, y, 128, 128); }
      g.strokeStyle = 'rgba(150,135,110,.25)'; g.lineWidth = 2; for (let k = 0; k < 40; k++) { g.beginPath(); let x = Math.random() * w, y = Math.random() * h; g.moveTo(x, y); for (let j = 0; j < 6; j++) { x += (Math.random() - .5) * 120; y += Math.random() * 60; g.lineTo(x, y); } g.stroke(); } });
    marble.wrapS = marble.wrapT = THREE.RepeatWrapping; marble.repeat.set(8, 8);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(60, 64), new THREE.MeshStandardMaterial({ map: marble, roughness: .35 })); floor.rotation.x = -PI / 2; floor.receiveShadow = true; s.add(floor);
    const carpet = new THREE.Mesh(new THREE.CircleGeometry(RS + 3.4, 64), new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#7c1f2b'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#d9b45a'; g.lineWidth = 10; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 14, 0, 6.283); g.stroke(); g.lineWidth = 3; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 34, 0, 6.283); g.stroke(); }), roughness: 1 }));
    carpet.rotation.x = -PI / 2; carpet.position.y = .02; carpet.receiveShadow = true; s.add(carpet);
    const colM = mat('#f6f1e7', { roughness: .5 });
    for (let k = 0; k < 12; k++) { const a = k / 12 * PI * 2, c = new THREE.Mesh(new THREE.CylinderGeometry(.75, .85, 16, 24), colM); c.position.set(Math.cos(a) * 30, 8, Math.sin(a) * 30); c.castShadow = true; s.add(c);
      const w = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 12), new THREE.MeshBasicMaterial({ color: 0xfff8e6 })); w.position.set(Math.cos(a + PI / 12) * 34, 7, Math.sin(a + PI / 12) * 34); w.lookAt(0, 7, 0); s.add(w); }
    { const ring = new THREE.Mesh(new THREE.TorusGeometry(30, .8, 10, 96), colM); ring.rotation.x = PI / 2; ring.position.y = 16.2; s.add(ring); }
    // the table: a drawn round top until the real one loads
    const top = new THREE.Mesh(new THREE.CylinderGeometry(R, R, .25, 64), mat('#5a3a22', { roughness: .4 })); top.position.y = TH; top.castShadow = top.receiveShadow = true; s.add(top);
    const inlay = new THREE.Mesh(new THREE.CircleGeometry(2.2, 48), new THREE.MeshStandardMaterial({ color: col(hub.col || '#13a58a'), emissive: col(hub.col || '#13a58a'), emissiveIntensity: .25, roughness: .4 }));
    inlay.rotation.x = -PI / 2; inlay.position.y = TH + .14; s.add(inlay); const iglow = glow(hub.col || '#13a58a', 7, .2); iglow.position.y = TH + .5; s.add(iglow);
    const HL = lab(ndHTML(hub), new THREE.Vector3(0, TH + 3.2, 0), 'nd big'); HL.a = .6;
    const posOf = (k, r) => { const a = PI / 2 + (k + .5) / n * PI * 2; return new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r); };
    const T = sats.map((nd, k) => { const c = col(nd.col || '#13a58a'), pc = posOf(k, RS), pe = posOf(k, R - .9), g = new THREE.Group(); g.position.copy(pc); g.lookAt(0, 0, 0); s.add(g);
      // a drawn chair until the real one loads
      const ch = new THREE.Group(), seat = new THREE.Mesh(new THREE.BoxGeometry(1.6, .3, 1.6), mat('#222')), back = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, .3), mat('#222')); seat.position.y = 1.3; back.position.set(0, 2.5, -.7); ch.add(seat, back); g.add(ch);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.5, 6), mat('#c9a43a', { metalness: .8, roughness: .3 })); pole.position.set(pe.x, TH + .85, pe.z); s.add(pole);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(.16, .2, .08, 16), pole.material); base.position.set(pe.x, TH + .16, pe.z); s.add(base);
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(.95, .6, 8, 2).translate(.475, 0, 0), new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide, roughness: .7 })); fl.position.set(pe.x, TH + .3, pe.z); fl.scale.y = .1; fl.rotation.y = Math.atan2(-pe.x, -pe.z) + PI / 2; s.add(fl);
      const pn = posOf(k, R - .35), plate = new THREE.Mesh(new THREE.BoxGeometry(1.2, .32, .06), new THREE.MeshStandardMaterial({ color: 0xf4ead0, emissive: c, emissiveIntensity: 0, roughness: .5 })); plate.position.set(pn.x, TH + .3, pn.z); plate.lookAt(pc.x * 2, TH + .3, pc.z * 2); plate.rotation.x = -.35; s.add(plate);
      const band = new THREE.Mesh(new THREE.PlaneGeometry(.45, 1), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
      band.rotation.x = -PI / 2; band.rotation.z = -Math.atan2(pe.z, pe.x) + PI / 2; const len = R - 3.2; band.scale.y = len; band.position.copy(posOf(k, 2.2 + len / 2)).setY(TH + .15); s.add(band);
      const spot = glow(nd.col || '#ffd27a', 5, 0); spot.position.set(pc.x * .93, 3.2, pc.z * .93); s.add(spot);
      const L = lab(ndHTML(nd), new THREE.Vector3(pc.x * 1.05, 5.6, pc.z * 1.05), 'nd'); L.a = .4;
      return { nd, g, ch, fl, plate, band, spot, L, k: 0, on: false }; });
    // the real table and chairs (CC BY): the table scaled to the drawn top, the chair to a seat height that fits it
    model('rtable').then(F => { const b = new THREE.Box3().setFromObject(F), w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z), hgt = b.max.y - b.min.y, k = 2 * R / w;
      F.scale.set(k, (TH + .12) / hgt, k); F.position.set(-(b.min.x + b.max.x) / 2 * k, -b.min.y * (TH + .12) / hgt, -(b.min.z + b.max.z) / 2 * k); F.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); s.add(F); top.visible = false; }).catch(() => {});
    model('ochair').then(C => { const b = new THREE.Box3().setFromObject(C), k = 3.3 / (b.max.y - b.min.y), cx = (b.min.x + b.max.x) / 2, cz = (b.min.z + b.max.z) / 2;
      // the chair model faces +z; turn it to the table (the group looks at the centre along its +z)
      T.forEach(t => { const m = C.clone(); m.scale.setScalar(k); m.position.set(-cx * k, -b.min.y * k, -cz * k); m.traverse(o => { if (o.isMesh) o.castShadow = true; }); t.g.add(m); t.ch.visible = false; }); }).catch(() => {});
    function go(i, dur = 1400) { const on = onAt(sc, i), d = dur ? 1 : 0; let order = 0;
      const hOn = on.has(hub.id); HL.a = hOn ? 1 : .6; HL.e.classList.toggle('on', hOn); inlay.material.emissiveIntensity = hOn ? .2 : .08; iglow.material.opacity = hOn ? .25 : .08;
      T.forEach(t => { const want = on.has(t.nd.id); if (want === t.on) return; t.on = want; const k0 = t.k;
        tween(d ? 1500 : 1, q => { t.k = k0 + ((want ? 1 : 0) - k0) * q; t.fl.scale.y = Math.max(.1, t.k); t.fl.position.y = TH + .3 + 1.05 * t.k; t.plate.material.emissiveIntensity = .5 * t.k; t.band.material.opacity = .55 * t.k; t.spot.material.opacity = .75 * t.k; t.L.a = .4 + .6 * t.k; }, d && want ? (order++) * 350 : 0);
        t.L.e.classList.toggle('on', want); });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(0, 17, 25), new THREE.Vector3(0, 1.5, 0), dur);
    }
    function tick(t) { T.forEach((q, j) => { if (q.k > .05) { q.fl.rotation.x = Math.sin(t * 2.2 + j) * .08; q.band.material.opacity = .55 * q.k * (.75 + .25 * Math.sin(t * 3 + j)); } }); }
    return schOut(s, go, tick, sc, { min: 8, far: 120, max: 70 });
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
  // ---------------------------------------------------------------------------------------------- realistic trees and parkland
  // bark with grooves, crowns of leaf cards (a cut-out leaf texture) in thousands, grassy ground that rises in soft hills
  let LEAFT = null, BARKT = null;
  const leafTex = () => LEAFT || (LEAFT = canvasTex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h);
    [[40, 44, .5], [86, 50, -.6], [62, 88, .1], [30, 92, .9], [96, 94, -.3]].forEach(([x, y, a]) => { g.save(); g.translate(x, y); g.rotate(a); const gr = g.createLinearGradient(-20, 0, 20, 0); gr.addColorStop(0, '#2f6a2a'); gr.addColorStop(1, '#6aa84a'); g.fillStyle = gr;
      g.beginPath(); g.moveTo(0, -26); g.quadraticCurveTo(17, -6, 0, 24); g.quadraticCurveTo(-17, -6, 0, -26); g.fill(); g.strokeStyle = 'rgba(210,235,170,.5)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, -22); g.lineTo(0, 22); g.stroke(); g.restore(); }); }));
  const barkTex = () => { if (BARKT) return BARKT; BARKT = canvasTex(128, 256, (g, w, h) => { g.fillStyle = '#5e4330'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 70; i++) { const x = Math.random() * w; g.strokeStyle = Math.random() < .6 ? 'rgba(30,20,12,.55)' : 'rgba(140,110,80,.35)'; g.lineWidth = 1 + Math.random() * 3; g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= h; y += 16) g.lineTo(x + Math.sin(y * .05 + i) * 3, y); g.stroke(); } });
    BARKT.wrapS = BARKT.wrapT = THREE.RepeatWrapping; return BARKT; };
  const leafMat = () => swayMat(new THREE.MeshStandardMaterial({ map: leafTex(), alphaTest: .45, side: THREE.DoubleSide, roughness: .8 }), .05);
  // crown(n, rx, ry): an instanced cloud of leaf cards in an ellipsoid (denser outside, as real crowns are), each tinted a little
  function crown(n, rx, ry, rz = rx, tint = '#ffffff', card = .9) { const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(card, card), leafMat(), n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), c = new THREE.Color();
    for (let k = 0; k < n; k++) { const u = Math.random() * 2 - 1, a = Math.random() * PI * 2, rr = Math.pow(Math.random(), .35), q = Math.sqrt(1 - u * u) * rr;
      M.compose(new THREE.Vector3(Math.cos(a) * q * rx, u * rr * ry, Math.sin(a) * q * rz), Q.setFromEuler(E.set(Math.random() * 3, Math.random() * 6, Math.random() * 3)), new THREE.Vector3(1, 1, 1).multiplyScalar(.7 + Math.random() * .6)); im.setMatrixAt(k, M);
      im.setColorAt(k, c.set(tint).offsetHSL((Math.random() - .5) * .04, 0, (Math.random() - .5) * .18)); }
    im.castShadow = true; return im; }
  // a whole tree (trunk, two or three limbs, crowns at their ends), height h; returns a group
  function realTree(h = 9, seed = 0) { const g = new THREE.Group(), bark = new THREE.MeshStandardMaterial({ map: barkTex(), roughness: .95 }), r = (k) => Math.abs(Math.sin(seed * 12.9898 + k * 78.233) * 43758.5453) % 1;
    const limb = (a, b, r0, r1) => { const cur = new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, .5).add(new THREE.Vector3(0, h * .05, 0)), b), tg = new THREE.TubeGeometry(cur, 12, 1, 8, false), p = tg.attributes.position, nr = tg.attributes.normal;
      for (let j = 0; j < p.count; j++) { const t = Math.floor(j / 9) / 12, rad = r0 + (r1 - r0) * t, c = cur.getPoint(t); p.setXYZ(j, c.x + nr.getX(j) * rad, c.y + nr.getY(j) * rad, c.z + nr.getZ(j) * rad); } tg.computeVertexNormals(); const m = new THREE.Mesh(tg, bark); m.castShadow = true; g.add(m); };
    const fork = new THREE.Vector3(0, h * .45, 0); limb(new THREE.Vector3(0, -.3, 0), fork, h * .055, h * .042);
    const n = 3 + Math.floor(r(1) * 2); for (let k = 0; k < n; k++) { const a = k / n * PI * 2 + r(k + 2) * 1.2, tip = new THREE.Vector3(Math.cos(a) * h * .22, h * (.68 + r(k + 5) * .14), Math.sin(a) * h * .22); limb(fork, tip, h * .036, h * .012);
      const cr = crown(110, h * .2, h * .16, h * .2); cr.position.copy(tip).add(new THREE.Vector3(0, h * .05, 0)); g.add(cr); }
    const top = crown(150, h * .26, h * .2, h * .26); top.position.set(0, h * .82, 0); g.add(top); return g; }
  // parkland: soft hills of grass with a detail map, swaying tufts and flowers; fl(x, z) = the height
  function parkland(s, size = 200, flat = 20) { const hgt = (x, z) => { const d = Math.hypot(x, z); return clamp((d - flat) / 40, 0, 1) * (Math.sin(x * .05) * 2.4 + Math.cos(z * .045 + 1) * 2.2 + 2.2) + Math.sin(x * .3 + z * .2) * .08; };
    const tg = new THREE.PlaneGeometry(size, size, 140, 140); tg.rotateX(-PI / 2); const pa = tg.attributes.position, cl = [];
    for (let j = 0; j < pa.count; j++) { const x = pa.getX(j), z = pa.getZ(j); pa.setY(j, hgt(x, z)); const n2 = clamp(.5 + Math.sin(x * .13 + Math.cos(z * .11) * 2) * .35, 0, 1), c = col('#5f8f3c').lerp(col('#97b866'), n2); cl.push(c.r, c.g, c.b); }
    tg.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); tg.computeVertexNormals();
    const m = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, map: groundDetail('grass') })); m.receiveShadow = true; s.add(m);
    const blade = shadeY(mergeG([[new THREE.PlaneGeometry(.08, .55), 0, .27, 0, 0, 0, .15], [new THREE.PlaneGeometry(.08, .45), .05, .22, 0, 0, 1.2, -.2], [new THREE.PlaneGeometry(.08, .5), -.04, .25, 0, 0, 2.2, .1]]), .45);
    const n = 6000, im = new THREE.InstancedMesh(blade, swayMat(new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 1, side: THREE.DoubleSide }), .14), n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), c = new THREE.Color();
    for (let k = 0; k < n; k++) { const a = Math.random() * PI * 2, d = 4 + Math.sqrt(Math.random()) * size * .42, x = Math.cos(a) * d, z = Math.sin(a) * d, sz = .8 + Math.random() * .9;
      M.compose(new THREE.Vector3(x, hgt(x, z), z), Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.random() * 6), new THREE.Vector3(sz, sz, sz)); im.setMatrixAt(k, M); im.setColorAt(k, c.set('#5e9a3a').offsetHSL((Math.random() - .5) * .05, 0, (Math.random() - .5) * .15)); }
    s.add(im);
    const fl = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.09, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), 600);
    for (let k = 0; k < 600; k++) { const a = Math.random() * PI * 2, d = 6 + Math.random() * size * .4, x = Math.cos(a) * d, z = Math.sin(a) * d; M.makeTranslation(x, hgt(x, z) + .35, z); fl.setMatrixAt(k, M); fl.setColorAt(k, c.set(['#f4f1e8', '#f2d64b', '#e06c8a', '#b48ad8'][k % 4])); } s.add(fl);
    return hgt; }
  function cloudsOver(s, n = 10, y = 60, r = 140) { const t = canvasTex(256, 128, (g, w, h) => { for (let k = 0; k < 14; k++) { const x = 40 + Math.random() * 176, yy = 50 + Math.random() * 34, rr = 22 + Math.random() * 30, gr = g.createRadialGradient(x, yy, 0, x, yy, rr); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } });
    return Array.from({ length: n }, (_, k) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, opacity: .85, depthWrite: false, fog: false })); const a = k / n * PI * 2; sp.position.set(Math.cos(a) * r, y + (k % 3) * 8, Math.sin(a) * r); sp.scale.set(70, 32, 1); s.add(sp); return sp; }); }

  STY.sch.tree = sc => {
    // owner 2026-12-24: "start with a seed being planted to earth ... with each step the tree should grow bigger and bigger ... a normal
    // fruit, a normal tree". Step one: a seed (a real germinating seed, Sketchfab, CC BY) drops into a patch of dug earth, the soil closes
    // over it and the shoot comes up. Then a real tree (Realistic Tree Models For Games, MegaTree, CC BY) rises from that spot and is a
    // little bigger at every step; each idea ripens on it as a real pomegranate (Sketchfab, CC BY), the fruit Uzbekistan is known for.
    const s = stage('#dfeaf0', 90, 330); s.background = skyTex('#5f9bd0', '#eef0e6', '#a9cbe8'); s.userData.sun.position.set(-30, 60, 40); s.userData.sun.intensity = 2.4;
    const sc2 = s.userData.sun.shadow.camera; sc2.left = -40; sc2.right = 40; sc2.top = 50; sc2.bottom = -20; sc2.far = 200; sc2.updateProjectionMatrix();
    parkland(s, 320, 26); const clouds = cloudsOver(s);
    // the dug earth: a dark, crumbly patch with a little rim of soil
    const soilT = grain(512, 512, '#5a3d27', ['#4a321f', '#6b4a30', '#3d2a1a', '#7a5638'], 9000, 4);
    const soil = new THREE.Mesh(new THREE.CircleGeometry(2.6, 48), new THREE.MeshStandardMaterial({ map: soilT, roughness: 1 })); soil.rotation.x = -PI / 2; soil.position.y = .06; soil.receiveShadow = true; s.add(soil);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(2.5, .28, 10, 48), new THREE.MeshStandardMaterial({ map: soilT, roughness: 1 })); rim.rotation.x = -PI / 2; rim.scale.z = .6; rim.position.y = .05; s.add(rim);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(.55, 32), new THREE.MeshStandardMaterial({ color: 0x24170d, roughness: 1 })); hole.rotation.x = -PI / 2; hole.position.y = .07; s.add(hole);
    const cover = new THREE.Mesh(new THREE.SphereGeometry(.62, 24, 10, 0, PI * 2, 0, PI / 2), new THREE.MeshStandardMaterial({ map: soilT, roughness: 1 })); cover.scale.set(1, .001, 1); cover.position.y = .06; s.add(cover);
    // the seed (its shoot grows out of it)
    const SEED = new THREE.Group(); s.add(SEED); let seedK = 1;
    model('sprout').then(m => { const b = new THREE.Box3().setFromObject(m), k = 1.6 / (b.max.y - b.min.y); m.scale.setScalar(k); const c = b.getCenter(new THREE.Vector3()); m.position.set(-c.x * k, -b.min.y * k, -c.z * k);
      m.traverse(o => { if (o.isMesh) o.castShadow = true; }); SEED.add(m); }).catch(() => {});
    // the tree
    const H = 30, T = new THREE.Group(); s.add(T); let tk = .001; T.scale.setScalar(tk); let BOX = new THREE.Box3(new THREE.Vector3(-21, 0, -20), new THREE.Vector3(21, 30, 20));
    const N = {}, SPOT = { h: [-.42, .66], l: [0, .9], s: [.42, .66], g: [-.12, .5], p: [.2, .38] };
    const place = () => { const c = BOX.getCenter(new THREE.Vector3()), r = BOX.getSize(new THREE.Vector3()).multiplyScalar(.5), y0 = BOX.min.y;
      sc.nodes.forEach((nd, k) => { const f = SPOT[nd.id] || [(k - 2) * .2, .6], x = c.x + f[0] * r.x, y = y0 + f[1] * (BOX.max.y - y0), cy = y0 + (BOX.max.y - y0) * .62, ry = (BOX.max.y - y0) * .42;
        const q = 1 - (f[0] * r.x / r.x) ** 2 - ((y - cy) / ry) ** 2, z = c.z + r.z * Math.sqrt(Math.max(.05, q)) * .9; if (N[nd.id]) N[nd.id].g.position.set(x, y, z); }); };
    model('ftree').then(m => { const b = new THREE.Box3().setFromObject(m), k = H / (b.max.y - b.min.y); m.scale.setScalar(k); const c = b.getCenter(new THREE.Vector3()); m.position.set(-c.x * k, -b.min.y * k - .2, -c.z * k);
      m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); T.add(m); T.updateMatrixWorld(true); const s0 = T.scale.x; T.scale.setScalar(1); T.updateMatrixWorld(true); BOX = new THREE.Box3().setFromObject(m); T.scale.setScalar(s0); place(); }).catch(() => {});
    let FR = null; const fruitP = model('pomegranate').then(m => { FR = m; return m; }).catch(() => null);
    sc.nodes.forEach(nd => { const g = new THREE.Group(); T.add(g); g.scale.setScalar(.001);
      const hl = glow(nd.col || '#ffd27a', 6, 0); g.add(hl);
      fruitP.then(m => { if (!m) { g.add(new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), mat('#b3242e', { roughness: .5 }))); return; } const f = m.clone(true), b = new THREE.Box3().setFromObject(f), k = 3.1 / (b.max.y - b.min.y), c = b.getCenter(new THREE.Vector3());
        f.scale.setScalar(k); f.position.set(-c.x * k, -c.y * k, -c.z * k); f.rotation.z = PI; f.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.add(f); });
      const L = lab(ndHTML(nd), () => g.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 1.9 * tk + .9, 0)), 'nd bld'); L.a = 0;
      N[nd.id] = { g, hl, L, on: false }; });
    place();
    const ease2 = q => q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
    let tok = 0, seedState = -1;
    function go(i, dur = 1400) { const on = onAt(sc, i), my = ++tok, D = dur ? 1 : 0;
      // the tree's size: 0 before anything is on, then a little bigger at every step
      const n = on.size, want = n ? .3 + .7 * n / Math.max(1, sc.nodes.length) : .001, k0 = tk;
      tween(D ? 2600 : 1, q => { if (my === tok) { tk = Math.max(.001, k0 + (want - k0) * ease2(q)); T.scale.setScalar(tk); } }, n && k0 < .01 && D ? 600 : 0);
      // the seed: planted on the first step, then gone as the tree takes over
      if (!n) { SEED.visible = true; if (D) { SEED.position.y = 6; SEED.scale.setScalar(.35); cover.scale.y = .001; hole.visible = true;
          tween(1300, q => { if (my === tok) SEED.position.y = 6 * (1 - q * q) - .25 * q; }, 200);
          tween(900, q => { if (my === tok) { cover.scale.y = .001 + .38 * q; } }, 1600, () => { if (my === tok) hole.visible = false; });
          tween(2200, q => { if (my === tok) SEED.scale.setScalar(.35 + .85 * ease2(q)); }, 2500); }
        else { SEED.position.y = -.25; SEED.scale.setScalar(1.2); cover.scale.y = .38; hole.visible = false; } }
      else { hole.visible = false; cover.scale.y = .38; const s0 = SEED.scale.x; tween(D ? 900 : 1, q => { if (my === tok) { SEED.scale.setScalar(Math.max(.001, s0 * (1 - q))); if (q >= 1) SEED.visible = false; } }); }
      Object.entries(N).forEach(([id, x], k) => { const w = on.has(id); if (w === x.on) return; x.on = w; const s0 = x.g.scale.x;
        tween(D ? 1500 : 1, q => { x.g.scale.setScalar(Math.max(.001, s0 + ((w ? 1 : .001) - s0) * ease2(q))); x.L.a = w ? q : 1 - q; x.hl.material.opacity = w ? .55 * q : 0; }, w && D ? 2200 : 0); x.L.e.classList.toggle('on', w); });
      // the camera: close to the soil for the seed, then back as the tree grows
      if (!n) camAt(new THREE.Vector3(2.2, 3.2, 7.5), new THREE.Vector3(0, .8, 0), D ? 2000 : 0);
      else { const h = H * (.62 + .38 * want), [cp, ct] = fitCam(new THREE.Vector3(0, h * .52, 0), Math.max(8, h * .75), h * .55 + 2, 1.05, .1); camAt(cp, ct, D ? 2600 : 0); }
    }
    function tick(t) { SWAY.value = t; T.rotation.z = Math.sin(t * .5) * .004; Object.values(N).forEach((x, k) => { x.g.rotation.z = Math.sin(t * 1.3 + k) * .05; }); clouds.forEach((c, k) => { c.position.x += Math.sin(k) * .01; }); }
    return schOut(s, go, tick, sc, { min: 3, far: 120 });
  };




  // ------------------------------------------------------------------------------------------- an ancient coast behind the temple
  // The owner (2026-12-23): "mountainous area and below sea, birds are flying and green grass, all animated", then: real historic
  // places of Uzbekistan. The temple stands on a grassy plateau over the water; an old town climbs a hill to the Kalon minaret,
  // trees cover a headland, mountains close the bay; the grass sways, the water moves, birds circle and flap.
  function greekLand(s, keep) {
    const marble = new THREE.MeshStandardMaterial({ map: marbleTex(), roughness: .35 }), SEA = -14, R = Math.random;
    // the plateau: grass on top, rock below, its edge 45 units behind the temple
    const gtx = grain(512, 512, '#6f9a45', ['#5d8a3a', '#86ad55', '#4f7a32', '#93b860'], 2600, 5); gtx.wrapS = gtx.wrapT = THREE.RepeatWrapping; gtx.repeat.set(10, 4);
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(500, 150), new THREE.MeshStandardMaterial({ map: gtx, roughness: 1 })); gr.rotation.x = -PI / 2; gr.position.z = 30; gr.receiveShadow = true; s.add(gr);
    const rtx = grain(512, 256, '#9b8a6e', ['#7d6d55', '#b3a385', '#6a5c48'], 1800, 7); rtx.wrapS = rtx.wrapT = THREE.RepeatWrapping; rtx.repeat.set(12, 1);
    const cg = new THREE.PlaneGeometry(500, -SEA + 1, 200, 6), cp = cg.attributes.position; for (let v = 0; v < cp.count; v++) cp.setZ(v, (Math.sin(cp.getX(v) * .37) + Math.sin(cp.getX(v) * 1.3 + cp.getY(v))) * .9 + R() * .6);
    cg.computeVertexNormals(); const cliff = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ map: rtx, roughness: 1 })); cliff.position.set(0, SEA / 2, -45); s.add(cliff);
    // grass that moves in the wind, poppies and daisies among it
    const keepOut = (x, z) => keep && Math.abs(x) < keep[0] && Math.abs(z) < keep[1];
    const bg = new THREE.PlaneGeometry(.14, 1.1, 1, 3); bg.translate(0, .55, 0); { const p = bg.attributes.position; for (let v = 0; v < p.count; v++) p.setX(v, p.getX(v) * (1 - p.getY(v) / 1.15)); }
    const NB = 16000, blades = new THREE.InstancedMesh(bg, swayMat(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .9 }), .28), NB), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), C = new THREE.Color();
    for (let i = 0; i < NB; i++) { let x, z; do { x = (R() - .5) * 200; z = -44 + R() * 110; } while (keepOut(x, z)); const k = .35 + R() * .4;
      M.compose(new THREE.Vector3(x, 0, z), Q.setFromEuler(E.set((R() - .5) * .3, R() * PI, (R() - .5) * .3)), new THREE.Vector3(k * 1.3, k * (.8 + R() * .7), k)); blades.setMatrixAt(i, M); blades.setColorAt(i, C.setHSL(.24 + R() * .07, .5, .28 + R() * .16)); }
    s.add(blades);
    const NF = 700, fl = new THREE.InstancedMesh(new THREE.SphereGeometry(.11, 6, 4), new THREE.MeshStandardMaterial({ roughness: .6 }), NF);
    for (let i = 0; i < NF; i++) { let x, z; do { x = (R() - .5) * 180; z = -42 + R() * 100; } while (keepOut(x, z)); M.compose(new THREE.Vector3(x, .38 + R() * .22, z), Q.identity(), new THREE.Vector3(1, .6, 1)); fl.setMatrixAt(i, M); fl.setColorAt(i, C.set(['#d7322a', '#f2f0e6', '#f2c230', '#c8325a'][i % 4])); }
    s.add(fl);
    // the sea: a moving surface, lighter near the shore
    const wtx = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#1f6f9e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.strokeStyle = R() < .5 ? 'rgba(255,255,255,.16)' : 'rgba(10,50,90,.25)'; g.lineWidth = 1 + R() * 2; const x = R() * w, y = R() * h, l = 6 + R() * 22; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 3, x + l, y); g.stroke(); } });
    wtx.wrapS = wtx.wrapT = THREE.RepeatWrapping; wtx.repeat.set(40, 18);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(2400, 1100), new THREE.MeshStandardMaterial({ map: wtx, roughness: .18, metalness: .25 })); sea.rotation.x = -PI / 2; sea.position.set(0, SEA, -560); s.add(sea);
    const foam = []; const ring = (x, z, r) => { const m = new THREE.Mesh(new THREE.RingGeometry(r, r + 2.2, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .5, depthWrite: false })); m.rotation.x = -PI / 2; m.position.set(x, SEA + .15, z); s.add(m); foam.push(m); return m; };
    { const m = new THREE.Mesh(new THREE.PlaneGeometry(500, 3), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .45, depthWrite: false })); m.rotation.x = -PI / 2; m.position.set(0, SEA + .15, -46.5); s.add(m); foam.push(m); }
    // a hill rising from the sea: a squashed half-sphere with an uneven slope
    function hill(x, z, r, h, base, spots) { const g = new THREE.SphereGeometry(1, 64, 24, 0, PI * 2, 0, PI / 2), p = g.attributes.position;
      for (let v = 0; v < p.count; v++) { const a = Math.atan2(p.getZ(v), p.getX(v)), j = 1 + Math.sin(a * 5) * .06 + Math.sin(a * 11) * .03; p.setXYZ(v, p.getX(v) * r * j, p.getY(v) * h, p.getZ(v) * r * j); }
      g.computeVertexNormals(); const t = grain(512, 512, base, spots, 2400, 6); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, roughness: 1 })); m.position.set(x, SEA - 1, z); m.receiveShadow = true; s.add(m); ring(x, z, r * .99);
      return (px, pz) => { const d = Math.hypot(px - x, pz - z) / r; return d >= 1 ? SEA : SEA - 1 + h * Math.sqrt(1 - d * d); }; }
    // the old town on its hill, as in Bukhara: flat-roofed mud-brick houses, brick domes and a few blue ones, poplars, and on the top
    // the Kalon minaret (1127, about 46 m; a scan from Sketchfab, CC BY) by its mosque with the blue dome (owner 2026-12-23: real
    // historic places of Uzbekistan, not a Greek city)
    const CX = -95, CZ = -175, CR = 58, hy = hill(CX, CZ, CR, 34, '#b39a72', ['#9c8560', '#c4ab82', '#8d8a5a']);
    const NH = 260, hb = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: .95 }), NH), dm = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 10, 0, PI * 2, 0, PI / 2), new THREE.MeshStandardMaterial({ roughness: .7 }), NH);
    let nd = 0; for (let i = 0; i < NH; i++) { const a = R() * PI * 2, d = 16 + Math.sqrt(R()) * (CR - 20), x = CX + Math.cos(a) * d, z = CZ + Math.sin(a) * d * .8, y = hy(x, z), w = 2.6 + R() * 3, hh = 2 + R() * 2.2, dd = 2.6 + R() * 3, ry = Math.round(R() * 2) * PI / 2 + (R() - .5) * .2;
      M.compose(new THREE.Vector3(x, y + hh / 2 - .3, z), Q.setFromEuler(E.set(0, ry, 0)), new THREE.Vector3(w, hh, dd)); hb.setMatrixAt(i, M); hb.setColorAt(i, C.setHSL(.085 + R() * .02, .32 + R() * .12, .6 + R() * .14));
      if (R() < .22) { const r = Math.min(w, dd) * .42; M.compose(new THREE.Vector3(x, y + hh - .3, z), Q.identity(), new THREE.Vector3(r, r * .8, r)); dm.setMatrixAt(nd, M); dm.setColorAt(nd++, R() < .2 ? C.set('#2a9db0') : C.setHSL(.08, .35, .58 + R() * .1)); } }
    dm.count = nd; hb.castShadow = dm.castShadow = true; s.add(hb, dm);
    const cyp = new THREE.InstancedMesh(new THREE.ConeGeometry(.7, 9, 8), new THREE.MeshStandardMaterial({ color: 0x3f6a2e, roughness: .9 }), 60);
    for (let i = 0; i < 60; i++) { const a = R() * PI * 2, d = 14 + R() * (CR - 18), x = CX + Math.cos(a) * d, z = CZ + Math.sin(a) * d * .8; M.compose(new THREE.Vector3(x, hy(x, z) + 4, z), Q.identity(), new THREE.Vector3(1, .8 + R() * .5, 1)); cyp.setMatrixAt(i, M); }
    s.add(cyp);
    { const top = hy(CX, CZ), g = new THREE.Group(); g.position.set(CX, top - .6, CZ); s.add(g); const brick = new THREE.MeshStandardMaterial({ color: 0xc9a274, roughness: .85 }), blue = new THREE.MeshStandardMaterial({ color: 0x2a9db0, roughness: .35, metalness: .1 });
      const add = (geo, m, x, y, z) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; g.add(q); return q; };
      // the mosque: a walled court, a tall portal facing the sea, the blue dome behind it
      add(new THREE.BoxGeometry(34, 6, 24), brick, 6, 3, -4); add(new THREE.BoxGeometry(12, 13, 3), brick, 6, 6.5, 8.6);
      add(new THREE.BoxGeometry(6, 9, .4), new THREE.MeshStandardMaterial({ color: 0x1f6f86, roughness: .4 }), 6, 5.2, 10.15);
      add(new THREE.CylinderGeometry(6, 6, 4, 32), brick, 6, 8, -8); add(new THREE.SphereGeometry(6.2, 32, 16, 0, PI * 2, 0, PI / 2), blue, 6, 10, -8);
      model('kalon').then(m => { const b = new THREE.Box3().setFromObject(m), k = 46 / (b.max.y - b.min.y); m.scale.setScalar(k); m.position.set(-12 - (b.min.x + b.max.x) / 2 * k, -b.min.y * k, 4 - (b.min.z + b.max.z) / 2 * k);
        m.traverse(q => { if (q.isMesh) { q.material = brick; q.castShadow = true; } }); g.add(m); }).catch(() => {});
      const L = lab(`<b>${esc(tx({ uz: 'Minorai Kalon, Buxoro (1127)', ru: 'Минарет Калян, Бухара (1127)', en: 'Kalon Minaret, Bukhara (1127)' }))}</b>`, new THREE.Vector3(CX + 4, top + 52, CZ + 4), 'place'); L.a = 1; }
    // a headland of olive trees on the right
    const OX = 120, OZ = -150, OR = 52, oy = hill(OX, OZ, OR, 24, '#8f9a5a', ['#7a8a48', '#a3aa6c', '#6c7a3f']);
    { const g = new THREE.Group(); s.add(g); const pts = []; for (let i = 0; i < 70; i++) { const a = R() * PI * 2, d = Math.sqrt(R()) * (OR - 8); pts.push([OX + Math.cos(a) * d, OZ + Math.sin(a) * d]); } trees(g, pts, 1.3, oy); }
    // the mountains across the bay: a ridge with green slopes, grey rock and snow on the peaks
    const mg = new THREE.PlaneGeometry(2400, 320, 220, 40); mg.rotateX(-PI / 2); const mp = mg.attributes.position, mc = [];
    for (let v = 0; v < mp.count; v++) { const x = mp.getX(v), z = mp.getZ(v), f = 1 - Math.abs(z) / 160;
      let y = (Math.sin(x * .011 + 1.3) * .5 + .5) * 70 + (Math.sin(x * .031 + .4) * .5 + .5) * 45 + Math.sin(x * .09) * 8 + Math.sin(x * .2 + z * .1) * 4 + R() * 3; y = SEA + Math.max(0, y * Math.max(0, f) * 1.4 - 8);
      mp.setY(v, y); const hgt = y - SEA; C.set(hgt > 112 ? '#f4f6f8' : hgt > 70 ? '#8d8a85' : hgt > 25 ? '#6f7d4e' : '#8a9a5c'); C.offsetHSL(0, 0, (R() - .5) * .05); mc.push(C.r, C.g, C.b); }
    mg.setAttribute('color', new THREE.Float32BufferAttribute(mc, 3)); mg.computeVertexNormals();
    const mtn = new THREE.Mesh(mg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true })); mtn.position.z = -560; s.add(mtn);
    const clouds = cloudsOver(s, 9, 95, 330); clouds.forEach(c => { c.position.z -= 200; c.scale.set(110, 46, 1); });
    // birds: a body and two wings that beat, flying wide loops over the coast
    const wingS = new THREE.Shape(); wingS.moveTo(0, 0); wingS.lineTo(1.8, .35); wingS.lineTo(2.3, -.15); wingS.lineTo(.4, -.45); wingS.closePath();
    const wg = new THREE.ShapeGeometry(wingS), bm = new THREE.MeshStandardMaterial({ color: 0x3a3a40, side: THREE.DoubleSide, roughness: .8 });
    const birds = Array.from({ length: 22 }, (_, k) => { const b = new THREE.Group(), body = new THREE.Mesh(new THREE.CapsuleGeometry(.2, .9, 3, 6), bm); body.rotation.z = PI / 2; b.add(body);
      const wl = new THREE.Mesh(wg, bm), wr = new THREE.Mesh(wg, bm); wl.rotation.x = -PI / 2; wr.rotation.x = -PI / 2; wr.scale.x = -1; const pl = new THREE.Group(), pr = new THREE.Group(); pl.add(wl); pr.add(wr); pl.rotation.y = PI / 2; pr.rotation.y = PI / 2; b.add(pl, pr);
      const fl2 = k % 3, sc2 = .9 + R() * .5; b.scale.setScalar(sc2); s.add(b);
      return { b, pl, pr, r: 35 + fl2 * 30 + R() * 14, cx: [-20, 60, -80][fl2], cz: [-70, -140, -110][fl2], y: 30 + fl2 * 9 + R() * 8, w: (.12 + R() * .06) * (k % 2 ? 1 : -1), ph: R() * PI * 2, fq: 7 + R() * 3 }; });
    return t => { wtx.offset.set(t * .006, t * .011); foam.forEach((m, k) => m.material.opacity = .3 + .2 * Math.sin(t * 1.4 + k));
      clouds.forEach((c, k) => { c.position.x += .03 + k % 3 * .01; if (c.position.x > 600) c.position.x = -600; });
      birds.forEach(x => { const a = x.ph + t * x.w, px = x.cx + Math.cos(a) * x.r, pz = x.cz + Math.sin(a) * x.r * .6; x.b.position.set(px, x.y + Math.sin(t * .7 + x.ph) * 3, pz); x.b.rotation.set(0, -a - (x.w > 0 ? 0 : PI), Math.sin(t * .5 + x.ph) * .25);
        const f = Math.sin(t * x.fq + x.ph) * .7 * (Math.sin(t * .4 + x.ph) > -.3 ? 1 : .15); x.pl.rotation.x = f; x.pr.rotation.x = -f; }); };
  }

  // ------------------------------------------------------------------------------------------- diagram: a temple of principles
  // the hub is the roof; each principle raises a column under it
  // ------------------------------------------------------------------------------------------- diagram: a jigsaw on a table
  // The owner (2026-12-24, batch 10): the temple and the prism bench "won't work": a jigsaw puzzle on a real wooden table in a real
  // living room (Sketchfab, CC BY). The picture is the outline of Uzbekistan (Natural Earth) in the colours of its flag; each principle
  // is one piece, printed with its name. Each step lifts that piece from the table and lays it into its place; the picture, objective
  // history, is whole only when all six are in.
  STY.sch.puzzle = sc => {
    const s = stage('#efe9df', 300, 1600); s.fog = null; s.background = new THREE.Color('#d9c9b2'); s.environment = envMap(); s.environmentIntensity = .45;
    s.add(new THREE.HemisphereLight(0xfffaf0, 0x8a7a66, .55)); s.userData.sun.position.set(30, 60, 25); s.userData.sun.intensity = 1.5;
    { const sn = s.userData.sun.shadow, c = sn.camera; sn.bias = -.0005; sn.normalBias = .04; c.left = -20; c.right = 20; c.top = 20; c.bottom = -20; c.near = 1; c.far = 160; c.updateProjectionMatrix(); }
    const hub = hubOf(sc), side = sc.nodes.filter(n => n !== hub);
    // the order the pieces come in: the order of the steps
    const order = []; sc.st.forEach(st => (st.on || []).forEach(id => { const nd = side.find(n => n.id === id); if (nd && !order.includes(nd)) order.push(nd); })); side.forEach(n => { if (!order.includes(n)) order.push(n); });
    const S = 4, N = 3, PW = S * N, T = { y: 10 }, title = tx(sc.st[0].t);
    // the cells: the hub in the middle, the two halves of the title in the top corners, the principles in the rest
    const cells = [[0, 2], [2, 2], [1, 1], [1, 2], [0, 1], [2, 1], [0, 0], [1, 0], [2, 0]], who = {};
    const words = title.split(/\s+/), half = Math.ceil(words.length / 2), tl = [words.slice(0, half).join(' '), words.slice(half).join(' ')];
    who['0,2'] = { t: tl[0], fixed: true }; who['2,2'] = { t: tl[1], fixed: true }; who['1,1'] = { nd: hub, t: tx(hub.t), ic: hub.ic, hub: true, fixed: true };
    order.slice(0, 6).forEach((nd, k) => { const [c, r] = cells[3 + k]; who[c + ',' + r] = { nd, t: tx(nd.t), ic: nd.ic }; });
    // the picture, 2048 px square: paper, Uzbekistan in its flag's stripes, a card for each piece
    const CW = 2048, cv = document.createElement('canvas'); cv.width = cv.height = CW; const g = cv.getContext('2d');
    { const gr = g.createLinearGradient(0, 0, 0, CW); gr.addColorStop(0, '#ead7b0'); gr.addColorStop(1, '#d9bf8f'); g.fillStyle = gr; g.fillRect(0, 0, CW, CW);
      const uz = (o.geo.world || []).find(q => q.id === 'UZB');
      if (uz) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; uz.r.forEach(r => r.forEach(([lo, la]) => { x0 = Math.min(x0, lo); x1 = Math.max(x1, lo); y0 = Math.min(y0, la); y1 = Math.max(y1, la); }));
        const ky = 1 / Math.cos((y0 + y1) / 2 * PI / 180), k = CW * .92 / Math.max(x1 - x0, (y1 - y0) * ky), ox = (CW - (x1 - x0) * k) / 2, oy = (CW - (y1 - y0) * ky * k) / 2;
        const X = lo => ox + (lo - x0) * k, Y = la => oy + (y1 - la) * ky * k, path = () => { g.beginPath(); uz.r.forEach(r => r.forEach(([lo, la], q) => g[q ? 'lineTo' : 'moveTo'](X(lo), Y(la)))); };
        g.save(); g.shadowColor = 'rgba(60,40,20,.35)'; g.shadowBlur = 30; g.shadowOffsetY = 12; path(); g.fillStyle = '#fff'; g.fill(); g.restore();
        g.save(); path(); g.clip(); const top = oy, h = (y1 - y0) * ky * k, b = [['#1eb5e0', 0, .33], ['#ce1126', .33, .35], ['#ffffff', .35, .65], ['#ce1126', .65, .67], ['#1eb53a', .67, 1]];
        b.forEach(([c, a, z]) => { g.fillStyle = c; g.fillRect(0, top + h * a, CW, h * (z - a) + 1); }); g.restore();
        path(); g.lineJoin = 'round'; g.strokeStyle = '#3c2a16'; g.lineWidth = 7; g.stroke(); }
      Object.entries(who).forEach(([key, w]) => { const [c, r] = key.split(',').map(Number), cx = (c + .5) * CW / N, cy = (N - r - .5) * CW / N, bw = CW / N * .6, bh = w.hub ? 290 : 260;
        g.save(); g.shadowColor = 'rgba(0,0,0,.25)'; g.shadowBlur = 18; g.fillStyle = w.hub ? 'rgba(255,248,226,.95)' : 'rgba(255,255,255,.92)'; g.beginPath(); g.roundRect(cx - bw / 2, cy - bh / 2, bw, bh, 34); g.fill(); g.restore();
        g.strokeStyle = w.nd ? (w.nd.col || '#8b5e2b') : '#8b5e2b'; g.lineWidth = 10; g.beginPath(); g.roundRect(cx - bw / 2, cy - bh / 2, bw, bh, 34); g.stroke();
        g.fillStyle = '#120c06'; g.textAlign = 'center'; g.textBaseline = 'middle'; const line = (w.ic ? w.ic + ' ' : '') + w.t;
        let px = w.hub ? 100 : 92; g.font = `900 ${px}px ${FONT}`; const lines = []; { let cur = ''; line.split(/\s+/).forEach(wd => { const t2 = cur ? cur + ' ' + wd : wd; if (g.measureText(t2).width > bw - 60 && cur) { lines.push(cur); cur = wd; } else cur = t2; }); lines.push(cur); }
        while (lines.some(l => g.measureText(l).width > bw - 44) || lines.length * px * 1.12 > bh - 34) { px -= 4; g.font = `900 ${px}px ${FONT}`; }
        lines.forEach((l, q) => g.fillText(l, cx, cy + (q - (lines.length - 1) / 2) * px * 1.12)); }); }
    const pic = new THREE.CanvasTexture(cv); pic.colorSpace = THREE.SRGBColorSpace; pic.anisotropy = 8;
    const topM = new THREE.MeshStandardMaterial({ map: pic, roughness: .62, emissive: '#ffffff', emissiveMap: pic, emissiveIntensity: 0 }), sideM = new THREE.MeshStandardMaterial({ color: '#cbb894', roughness: .9 });
    // real jigsaw cuts: knobs and sockets on every inner edge, flat outer edges
    const RN = (a => () => (a = (a * 9301 + 49297) % 233280) / 233280)(7), vt = [], hz = [];
    for (let r = 0; r < N; r++) { vt[r] = []; hz[r] = []; for (let c = 0; c < N; c++) { vt[r][c] = RN() < .5 ? 1 : -1; hz[r][c] = RN() < .5 ? 1 : -1; } }
    const TAB = [[.36, 0], [.41, 0, .41, .06, .38, .11], [.32, .18, .41, .23, .50, .23], [.59, .23, .68, .18, .62, .11], [.59, .06, .59, 0, .64, 0], [1, 0]];
    function edge(sh, ax, ay, bx, by, sg) { const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy), nx = dy / L, ny = -dx / L, P = (u, v) => [ax + dx * u + nx * v * L * sg, ay + dy * u + ny * v * L * sg];
      if (!sg) { sh.lineTo(bx, by); return; } TAB.forEach(q => { if (q.length === 2) sh.lineTo(...P(q[0], q[1])); else sh.bezierCurveTo(...P(q[0], q[1]), ...P(q[2], q[3]), ...P(q[4], q[5])); }); }
    function pieceGeo(c, r) { const x0 = c * S, y0 = r * S, x1 = x0 + S, y1 = y0 + S, sh = new THREE.Shape(); sh.moveTo(x0, y0);
      edge(sh, x0, y0, x1, y0, r === 0 ? 0 : -hz[r][c]); edge(sh, x1, y0, x1, y1, c === N - 1 ? 0 : vt[r][c + 1]); edge(sh, x1, y1, x0, y1, r === N - 1 ? 0 : hz[r + 1][c]); edge(sh, x0, y1, x0, y0, c === 0 ? 0 : -vt[r][c]);
      const ge = new THREE.ExtrudeGeometry(sh, { depth: .28, bevelEnabled: true, bevelSize: .035, bevelThickness: .035, bevelSegments: 2, curveSegments: 10 });
      const ps = ge.attributes.position, uv = new Float32Array(ps.count * 2); for (let v = 0; v < ps.count; v++) { uv[v * 2] = ps.getX(v) / PW; uv[v * 2 + 1] = ps.getY(v) / PW; } ge.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      ge.rotateX(-PI / 2); ge.translate(-(c + .5) * S, 0, (r + .5) * S); return ge; }
    const P = {}, pz = new THREE.Group(); s.add(pz); let TK = 15;
    const home = (c, r) => new THREE.Vector3((c + .5) * S - PW / 2, T.y + .3, PW / 2 - (r + .5) * S);
    // a thin board under the puzzle, with its frame
    const board = new THREE.Mesh(new THREE.BoxGeometry(PW + .9, .3, PW + .9), new THREE.MeshStandardMaterial({ color: '#efe6d2', roughness: .85 })); board.position.y = T.y + .15; board.receiveShadow = true; pz.add(board);
    Object.entries(who).forEach(([key, w], n) => { const [c, r] = key.split(',').map(Number), m = new THREE.Mesh(pieceGeo(c, r), [topM, sideM]); m.castShadow = m.receiveShadow = true; pz.add(m);
      const k = Object.values(who).filter(q => !q.fixed).indexOf(w), at = home(c, r);
      const off = w.fixed ? at.clone() : new THREE.Vector3((k % 2 ? 1 : -1) * (PW / 2 + 4.4 + (k >> 1) % 2 * .5), T.y + .02, -5.5 + (k >> 1) * 5.5), ry = w.fixed ? 0 : (RN() - .5) * .45;
      m.position.copy(off); m.rotation.y = ry; P[w.nd ? w.nd.id : key] = { m, w, at, off, ry, k: w.fixed ? 1 : 0, placed: !!w.fixed }; });
    // the current piece's name as a card above it
    let curP = null; const LB = lab('', () => curP ? curP.m.position.clone().add(new THREE.Vector3(0, 2.6, 0)) : new THREE.Vector3(0, -99, 0), 'nd pr'); LB.a = 0;
    // the table (FlukierJupiter) and the living room (Oxygen3D), both Sketchfab, CC BY
    model('ptab').then(m => { const b0 = new THREE.Box3().setFromObject(m), k = 30 / Math.max(b0.max.x - b0.min.x, b0.max.z - b0.min.z); m.scale.multiplyScalar(k); TK = k; m.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(m), c = b.getCenter(new THREE.Vector3());
      m.position.set(-c.x, -b.min.y, -c.z); T.y = b.max.y - b.min.y; m.traverse(q => { if (q.isMesh) { q.castShadow = q.receiveShadow = true; } }); s.add(m);
      board.position.y = T.y + .15; Object.values(P).forEach(p => { p.at.y = T.y + .3; p.off.y = p.w.fixed ? T.y + .3 : T.y + .02; if (p.placed) p.m.position.copy(p.at); else p.m.position.copy(p.off); }); if (cur != null) go(cur, 0); loadRoom(); }).catch(() => {});
    const loadRoom = () => model('vroom').then(m => { const b0 = new THREE.Box3().setFromObject(m), k = TK; m.scale.multiplyScalar(k); m.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(m), c = b.getCenter(new THREE.Vector3());
      m.position.set(-c.x, -b.min.y, -c.z); m.updateMatrixWorld(true);
      // the room's armchairs and side tables stand close round the puzzle table: from above they hid the picture (owner 2026-12-24,
      // "what is this brown stick"), so every triangle of the room above the floor within reach of the table is cut away
      const v = new THREE.Vector3(), cut = (x, y, z) => Math.abs(x) < 24 && Math.abs(z) < 21 && y > .6 && y < 16;
      m.traverse(q => { if (!q.isMesh) return; q.castShadow = false; q.receiveShadow = true; const g = q.geometry, P = g.attributes.position, ix = g.index ? g.index.array : null, n = ix ? ix.length / 3 : P.count / 3, keep = [];
        for (let t = 0; t < n; t++) { let sx = 0, sy = 0, sz = 0; for (let j = 0; j < 3; j++) { v.fromBufferAttribute(P, ix ? ix[3 * t + j] : 3 * t + j).applyMatrix4(q.matrixWorld); sx += v.x; sy += v.y; sz += v.z; }
          if (!cut(sx / 3, sy / 3, sz / 3)) for (let j = 0; j < 3; j++) keep.push(ix ? ix[3 * t + j] : 3 * t + j); }
        g.setIndex(keep); });
      s.add(m); }).catch(() => {});
    let cur = null;
    function go(i, dur = 1400) { cur = i; const want = new Set(); for (let q = 0; q <= i; q++) (sc.st[q].on || []).forEach(id => want.add(id));
      const last = i === sc.st.length - 1, now = (sc.st[i].on || []).map(id => P[id]).filter(p => p && !p.w.fixed);
      Object.values(P).forEach(p => { if (p.w.fixed) return; const on = want.has(p.w.nd.id); if (on === p.placed) return; p.placed = on;
        const a = p.m.position.clone(), b = on ? p.at : p.off, r0 = p.m.rotation.y, r1 = on ? 0 : p.ry;
        if (!dur) { p.m.position.copy(b); p.m.rotation.y = r1; return; }
        tween(1500, q => { const e = q < .5 ? 2 * q * q : 1 - (-2 * q + 2) ** 2 / 2; p.m.position.lerpVectors(a, b, e); p.m.position.y += Math.sin(PI * e) * 4.5 + (q > .9 ? Math.sin((q - .9) * 10 * PI) * .12 : 0); p.m.rotation.y = r0 + (r1 - r0) * e; p.m.rotation.z = Math.sin(PI * e) * .25; }); });
      curP = now.length === 1 ? now[0] : null; LB.a = curP ? 1 : 0; if (curP) { LB.e.innerHTML = ndHTML(curP.w.nd); LB.e.classList.add('on'); }
      topM.emissiveIntensity = 0; if (last) tween(1800, q => { topM.emissiveIntensity = .18 * Math.sin(PI * q); }, 1500);
      // close and steep enough to read every piece (owner 2026-12-24: "the default view is very bad, I can't see the text")
      if (last) camAt(new THREE.Vector3(0, T.y + 17, 9.5), new THREE.Vector3(0, T.y, .3), dur);
      else camAt(new THREE.Vector3(0, T.y + 18.5, 11.5), new THREE.Vector3(0, T.y, .8), dur);
    }
    // the view stays inside the room, looking down on the table: not under it, not out through the walls
    return schOut(s, go, () => {}, sc, { min: 6, far: 120, max: 28, pol: [.05, 1.05] });
  };

  STY.sch.temple = sc => {
    const s = stage('#dfe9f1', 160, 1000); s.background = skyTex('#6fa8dc', '#e8f0f4'); s.userData.sun.position.set(25, 50, 40);
    const hub = hubOf(sc), cols = sc.nodes.filter(n => n !== hub).sort((p, q) => p.x - q.x || q.y - p.y), m = cols.length, gap = 6, W = m * gap + 2.4, CH = 9;
    const marble = new THREE.MeshStandardMaterial({ map: marbleTex(), roughness: .32 });
    const land = greekLand(s, [W / 2 + 3, 6.5]);
    [0, 1, 2].forEach(k => { const st = new THREE.Mesh(new THREE.BoxGeometry(W + 4 - k * 1.3, .6, 9 - k * 1.3), marble); st.position.y = .3 + k * .6; st.receiveShadow = st.castShadow = true; s.add(st); });
    const y0 = 1.8;
    const C = cols.map((nd, j) => { const x = (j - (m - 1) / 2) * gap, g = new THREE.Group(); g.position.set(x, y0, 0); s.add(g); const c = col(nd.col || '#c9a227');
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, .5, 24), marble); base.position.y = .25;
      const sh = new THREE.CylinderGeometry(.8, .92, CH, 24, 1); const shaft = new THREE.Mesh(sh, marble); shaft.position.y = CH / 2 + .5;
      const capc = new THREE.Mesh(new THREE.CylinderGeometry(1.25, .85, .7, 24), new THREE.MeshStandardMaterial({ color: c, metalness: .5, roughness: .3, emissive: c, emissiveIntensity: .2 })); capc.position.y = CH + .85;
      const ab = new THREE.Mesh(new THREE.BoxGeometry(2.4, .4, 2.4), marble); ab.position.y = CH + 1.4; [base, shaft, capc, ab].forEach(q => { q.castShadow = q.receiveShadow = true; g.add(q); });
      g.scale.y = .02; const L = lab(ndHTML(nd), new THREE.Vector3(x, y0 + (j % 2 ? 7.6 : 1.4), 3.4), 'nd big'); L.a = .6;
      return { nd, g, L, on: false }; });
    const roof = new THREE.Group(); s.add(roof); const RY = y0 + CH + 1.6;
    const arch = new THREE.Mesh(new THREE.BoxGeometry(W + 1.2, 1.3, 6.4), marble); arch.position.y = .65; roof.add(arch);
    const frz = new THREE.Mesh(new THREE.BoxGeometry(W + 1.4, .9, 6.6), new THREE.MeshStandardMaterial({ color: col(hub.col || '#c9a227'), metalness: .4, roughness: .35, emissive: col(hub.col || '#c9a227'), emissiveIntensity: .1 })); frz.position.y = 1.75; roof.add(frz);
    const sh = new THREE.Shape(); sh.moveTo(-(W + 1.6) / 2, 0); sh.lineTo((W + 1.6) / 2, 0); sh.lineTo(0, 3.2); sh.closePath();
    const ped = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 6.8, bevelEnabled: false }), marble); ped.position.set(0, 2.2, -3.4); roof.add(ped); roof.traverse(q => { if (q.isMesh) q.castShadow = true; });
    const HL = lab(ndHTML(hub), () => roof.position.clone().add(new THREE.Vector3(0, 3.6, 3.6)), 'nd big'); HL.a = .7;
    let ry = RY + 8; roof.position.y = ry;
    function go(i, dur = 1400) { const on = onAt(sc, i); let up = 0;
      C.forEach(c => { const want = on.has(c.nd.id); c.L.a = want ? 1 : .6; c.L.e.classList.toggle('on', want); if (want === c.on) return; c.on = want; const s0 = c.g.scale.y; tween(1400, q => { c.g.scale.y = Math.max(.02, s0 + ((want ? 1 : .02) - s0) * q); }, want ? (up++) * 220 : 0); });
      const lit = C.filter(c => on.has(c.nd.id)).length, hOn = on.has(hub.id), r0 = ry, r1 = RY + (m - lit) / m * 7 + (hOn ? 0 : 3);
      tween(1600, q => { ry = r0 + (r1 - r0) * q; roof.position.y = ry; }, 300); frz.material.emissiveIntensity = hOn ? .45 : .05; HL.a = hOn ? 1 : .5; HL.e.classList.toggle('on', hOn);
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(-W * .12, 12, W * .9 + 30), new THREE.Vector3(-4, 8.5, -16), dur);
    }
    return schOut(s, go, land, sc, { min: 8, far: 900 });
  };

  // ------------------------------------------------------------------------------------------- diagram: chalk on a classroom board
  // The owner (2026-12-23): a real school with a chalkboard where the ideas are written one by one. A classroom (Sketchfab, CC BY);
  // on its own board a piece of chalk writes each lit node, then the arrows: the four paths lead to the hub, the hub to the last node.
  STY.sch.chalk = sc => {
    const s = stage('#e9e4da', 0, 0); s.fog = null; s.background = new THREE.Color('#d9d2c4'); s.environment = envMap(); s.add(new THREE.HemisphereLight(0xfff7ea, 0x6b5a48, 1.1));
    const hub = hubOf(sc), last = sc.nodes.find(n => n !== hub && sc.links.some(([a, b]) => a === hub.id && b === n.id)) || null;
    const left = sc.nodes.filter(n => n !== hub && n !== last);
    const BWc = 2048, BHc = 1024, cv = document.createElement('canvas'); cv.width = BWc; cv.height = BHc; const g = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const CHF = `600 VARpx "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`, cf = px => CHF.replace('VAR', px);
    // what is on the board: each item has a reveal 0..1
    const P = {}; sc.nodes.forEach(n => { P[n.id] = 0; }); const AR = {}; left.forEach(n => { AR[n.id] = 0; }); let AL = 0;
    const title = { uz: "Jadidlar g'oyalari", ru: 'Идеи джадидов', en: "The Jadids' ideas" }, sub = { uz: '1917: muxtoriyat  →  1991: mustaqillik', ru: '1917: автономия  →  1991: независимость', en: '1917: autonomy  →  1991: independence' };
    // the layout: the four paths in two rows at the top, the hub in the middle, the last idea at the bottom; arrows run down
    const IP = j => [left.length > 2 ? (j % 2 ? 1530 : 520) : 1024, left.length > 2 ? 300 + Math.floor(j / 2) * 130 : 300 + j * 130], HX = 1024, HY = 650, LX = 1024, LY = 860;
    let head = null;
    const smudge = document.createElement('canvas'); smudge.width = BWc; smudge.height = BHc; { const q = smudge.getContext('2d'), gr = q.createLinearGradient(0, 0, BWc, BHc); gr.addColorStop(0, '#263d31'); gr.addColorStop(1, '#1c2d25'); q.fillStyle = gr; q.fillRect(0, 0, BWc, BHc);
      q.fillStyle = 'rgba(255,255,255,.018)'; for (let k = 0; k < 30; k++) { q.beginPath(); q.ellipse(Math.random() * BWc, Math.random() * BHc, 160 + Math.random() * 120, 40 + Math.random() * 30, Math.random() * 3, 0, 6.3); q.fill(); } }
    const grainC = document.createElement('canvas'); grainC.width = BWc; grainC.height = BHc; { const q = grainC.getContext('2d'); q.fillStyle = 'rgba(0,0,0,.8)'; for (let k = 0; k < 3000; k++) q.fillRect(Math.random() * BWc, Math.random() * BHc, 2, 2); }
    const reveal = (p, x0, x1, draw, y) => { if (p <= 0) return; g.save(); g.beginPath(); g.rect(x0 - 10, 0, (x1 - x0 + 20) * p, BHc); g.clip(); draw(); g.restore(); if (p < 1) head = [x0 + (x1 - x0) * p, y - 24]; };
    function size(t, px, maxW) { g.font = cf(px); const w = g.measureText(t).width; return w > maxW ? [px * maxW / w, maxW] : [px, w]; }
    function txt(t, x, y, px, maxW) { const [p2, w] = size(t, px, maxW); g.font = cf(p2); g.textAlign = 'center'; g.fillText(t, x, y); return w; }
    // an arrow along a path of points (owner 2026-12-24: the arrows crossed the text, so they now run in the empty gutter
    // between the two columns and down to the hub's box)
    function arrow(pts, p) { if (p <= 0) return; const seg = []; let L = 0; for (let k = 1; k < pts.length; k++) { const d = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); seg.push(d); L += d; }
      let left = L * p; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); let ex = pts[0][0], ey = pts[0][1], a = 0;
      for (let k = 1; k < pts.length && left > 0; k++) { const f = Math.min(1, left / seg[k - 1]); ex = pts[k - 1][0] + (pts[k][0] - pts[k - 1][0]) * f; ey = pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * f; a = Math.atan2(pts[k][1] - pts[k - 1][1], pts[k][0] - pts[k - 1][0]); g.lineTo(ex, ey); left -= seg[k - 1]; }
      g.stroke(); if (p > .97) { g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex - 30 * Math.cos(a - .45), ey - 30 * Math.sin(a - .45)); g.moveTo(ex, ey); g.lineTo(ex - 30 * Math.cos(a + .45), ey - 30 * Math.sin(a + .45)); g.stroke(); } }
    function draw() { head = null; g.drawImage(smudge, 0, 0);
      g.fillStyle = '#f4f1e8'; g.strokeStyle = '#f4f1e8'; g.lineWidth = 6; g.lineCap = 'round';
      const tw = txt(tx(title), BWc / 2, 130, 96, 1400); g.fillRect(BWc / 2 - tw / 2 - 20, 160, tw + 40, 5);
      left.forEach((n, j) => { const [x, y] = IP(j), t = `${j + 1}. ${tx(n.t)}`, [, w] = size(t, 70, 860); reveal(P[n.id], x - w / 2, x + w / 2, () => txt(t, x, y, 70, 860), y); });
      const [, hw] = size(tx(hub.t), 80, 900);
      left.forEach((n, j) => { const [x, y] = IP(j), t = `${j + 1}. ${tx(n.t)}`, [, w] = size(t, 70, 860), sd = x < HX ? -1 : x > HX ? 1 : 0, row = left.length > 2 ? Math.floor(j / 2) : j;
        if (!sd) { arrow([[x, y + 30], [x, HY - 84]], AR[n.id]); return; }
        const gx = HX + sd * (18 + row * 36); arrow([[sd < 0 ? x + w / 2 + 16 : x - w / 2 - 16, y - 22], [gx, y - 22], [gx, HY - 84]], AR[n.id]); });
      reveal(P[hub.id], HX - hw / 2, HX + hw / 2, () => { txt(tx(hub.t), HX, HY, 80, 900); g.strokeRect(HX - hw / 2 - 30, HY - 80, hw + 60, 112); }, HY);
      if (last) { const st = `${tx(last.t)}  (${tx(sub)})`, [, lw] = size(st, 66, 1700); arrow([[HX, HY + 36], [LX, LY - 70]], AL);
        reveal(P[last.id], LX - lw / 2, LX + lw / 2, () => { txt(st, LX, LY, 66, 1700); g.fillRect(LX - lw / 2, LY + 22, lw, 6); }, LY); }
      // chalk grain: tiny holes in the strokes (the same every frame, so nothing flickers)
      g.globalCompositeOperation = 'destination-out'; g.drawImage(grainC, 0, 0); g.globalCompositeOperation = 'source-over';
      g.globalCompositeOperation = 'destination-over'; g.drawImage(smudge, 0, 0); g.globalCompositeOperation = 'source-over';
      tex.needsUpdate = true; }
    draw();
    let board = null, chalk = null, B = null;
    model('jclass').then(m => { s.add(m); let bb = null; m.traverse(q => { if (q.isMesh && /chalkboard/i.test(q.material.name || '')) { const b = new THREE.Box3().setFromObject(q); bb = bb ? bb.union(b) : b; } });
      const all = new THREE.Box3().setFromObject(m); if (!bb) bb = new THREE.Box3(new THREE.Vector3(all.max.x - .2, 1, -1.6), new THREE.Vector3(all.max.x - .1, 2.2, 1.6));
      const c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3()), w = Math.max(sz.z, sz.x) * .94, h = sz.y * .9;
      board = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: .9 })); board.rotation.y = -PI / 2; board.position.set(bb.min.x - .012, c.y, c.z); s.add(board);
      B = { c, w, h, x: bb.min.x - .03 };
      chalk = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .09, 10), mat('#f6f3ea', { roughness: .9 })); chalk.rotation.z = PI / 2; chalk.visible = false; s.add(chalk);
      const L = new THREE.PointLight(0xfff4e0, 14, 12, 1.4); L.position.set(bb.min.x - 3, 3.2, c.z); s.add(L);
      go(cur, 0); }).catch(() => {});
    let cur = 0, tok = 0, dirty = false, lastDraw = 0;   // the 2048 px board is redrawn at most 20 times a second (owner: it lagged)
    function go(i, dur = 1400) { cur = i; const on = onAt(sc, i), t = ++tok;
      // erase what is no longer lit, then write the new items one after another
      sc.nodes.forEach(n => { if (!on.has(n.id)) P[n.id] = 0; }); left.forEach(n => { if (!on.has(hub.id)) AR[n.id] = 0; }); if (!last || !on.has(last.id)) AL = 0;
      const todo = []; left.forEach(n => { if (on.has(n.id) && P[n.id] < 1) todo.push(k => { P[n.id] = k; }); });
      if (on.has(hub.id)) { left.forEach(n => { if (on.has(n.id) && AR[n.id] < 1) todo.push(k => { AR[n.id] = k; }); }); if (P[hub.id] < 1) todo.push(k => { P[hub.id] = k; }); }
      if (last && on.has(last.id)) { if (AL < 1) todo.push(k => { AL = k; }); if (P[last.id] < 1) todo.push(k => { P[last.id] = k; }); }
      if (!dur) { todo.forEach(f => f(1)); draw(); }
      else todo.forEach((f, k) => tween(900, q => { if (t !== tok) return; f(q); dirty = true; }, 300 + k * 950, () => { if (t === tok) { f(1); dirty = true; } }));
      if (B && (i === 0 || dur === 0)) camAt(new THREE.Vector3(B.x - 4.4, 1.5, B.c.z + .5), new THREE.Vector3(B.x, B.c.y - .05, B.c.z), dur);
    }
    function tick() { const now = performance.now(); if (dirty && now - lastDraw > 50) { dirty = false; lastDraw = now; draw(); } if (!chalk || !B) return; chalk.visible = !!head; if (!head) return; const u = head[0] / BWc - .5, v = .5 - head[1] / BHc;
      chalk.position.set(B.x - .02, B.c.y + v * B.h, B.c.z - u * B.w); }
    return schOut(s, go, tick, sc, { min: 1.2, far: 7.5 });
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
  function gearGeo(r, teeth, depth = .8, spokes = 5) { const sh = new THREE.Shape(), th = Math.min(.55, r * .18), n = teeth * 4;
    // involute-like teeth: a short flank, a flat top, a flank, a flat root
    for (let k = 0; k <= n; k++) { const a = k / n * PI * 2, ph = k % 4, rr = ph === 1 || ph === 2 ? r + th : r - th * .25; const da = ph === 1 ? PI / n * .35 : ph === 2 ? -PI / n * .35 : 0, x = Math.cos(a + da) * rr, y = Math.sin(a + da) * rr; k ? sh.lineTo(x, y) : sh.moveTo(x, y); }
    const hole = new THREE.Path(); hole.absarc(0, 0, r * .12, 0, PI * 2, true); sh.holes.push(hole);
    // windows between the spokes: a rim, spokes and a hub, as on a cast wheel
    const ri = r * .78, ro = r * .3, half = PI / spokes * .62;
    for (let k = 0; k < spokes; k++) { const a = k / spokes * PI * 2 + PI / spokes, w = new THREE.Path(); w.moveTo(Math.cos(a - half * .55) * ro, Math.sin(a - half * .55) * ro);
      for (let q = 0; q <= 8; q++) { const b = a - half + q / 8 * half * 2; w.lineTo(Math.cos(b) * ri, Math.sin(b) * ri); } w.lineTo(Math.cos(a + half * .55) * ro, Math.sin(a + half * .55) * ro); w.closePath(); sh.holes.push(w); }
    const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: .06, bevelSize: .05, bevelSegments: 2, curveSegments: 8 }); g.translate(0, 0, -depth / 2); return g; }
  // a working machine in a workshop: the hub is the main gear on its crankshaft; each principle is a gear that slides into mesh and turns;
  // the crank drives a piston, a belt turns the flywheel, a governor spins on top and a gauge counts the gears at work
  // ------------------------------------------------------------------------------------------- not a mountain: the building site
  STY.sch.build = sc => {
    // owner 2026-12-24: "the models of building and design and background is bad". A real office tower (Singapore Office Skyscraper,
    // 99.Miles, CC BY) rises out of its foundation one fifth per area (a clipping plane climbs it, a glowing work band at the edge), a
    // real tower crane (KB-674, Randonavt, CC BY) beside it lowers a steel beam to the band.
    const s = stage('#cfdceb', 500, 5200); s.background = skyTex('#4f8fd6', '#f6efe2', '#a8c8ea'); s.environment = envMap(); s.environmentIntensity = .8;
    s.userData.sun.position.set(-60, 90, 70); s.userData.sun.intensity = 2.6; const sh = s.userData.sun.shadow.camera; sh.left = -70; sh.right = 70; sh.top = 90; sh.bottom = -50; sh.far = 320; sh.updateProjectionMatrix();
    R.localClippingEnabled = true;
    const clouds = cloudsOver(s, 14, 110, 260);
    // owner 2026-12-24: "background looks empty". The site stands in the real Tashkent (tools/history/tashkent.py: Sentinel-2 ground,
    // Overture/OpenStreetMap buildings, cleared round the site), with the real TV Tower (375 m) on the skyline; 1 unit = 1 m.
    const SP = [RP.om[0] - 520, RP.om[1] + 60], TK = new THREE.Group(); TK.position.set(-SP[0], 0, -SP[1]); s.add(TK);
    rawData('tashkent').then(bin => { TK.add(realCity(bin, [SP[0], SP[1], 75]).g); }).catch(() => {});
    model('tvtower').then(m => { const b0 = new THREE.Box3().setFromObject(m), k = 375 / (b0.max.y - b0.min.y); m.scale.multiplyScalar(k); m.position.set(RP.tv[0] - SP[0], -b0.min.y * k, RP.tv[1] - SP[1]); m.traverse(q => { if (q.isMesh) q.castShadow = false; }); s.add(m); }).catch(() => {});
    { const c = document.createElement('div'); c.className = 'hcr'; c.textContent = '3D: Sketchfab, CC BY (hist/m/LICENSE.md) · Copernicus Sentinel-2, 2025 · © OpenStreetMap contributors, Overture Maps'; ov.appendChild(c); }
    const pav = grain(512, 512, '#c9c4ba', ['#b7b2a8', '#d8d3c9', '#aaa59b'], 5000, 3); pav.wrapS = pav.wrapT = THREE.RepeatWrapping; pav.repeat.set(8, 8);
    const gr = new THREE.Mesh(new THREE.BoxGeometry(110, .4, 100), new THREE.MeshStandardMaterial({ map: pav, roughness: .95 })); gr.position.y = .2; gr.receiveShadow = true; s.add(gr);
    const lawnT = grain(256, 256, '#7fae5a', ['#6f9c4c', '#93bf6c'], 2500, 3); lawnT.wrapS = lawnT.wrapT = THREE.RepeatWrapping; lawnT.repeat.set(4, 4);
    [[-38, 34], [38, 34]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(28, .3, 22), new THREE.MeshStandardMaterial({ map: lawnT, roughness: 1 })); l.position.set(x, .5, z); l.receiveShadow = true; s.add(l); });
    { const pts = []; for (let k = 0; k < 8; k++) pts.push([-50 + k * 14 + (k > 3 ? 2 : 0), 46]); trees(s, pts, 1.3, () => .4); }
    const hub = sc.nodes.find(n => !/^s\d/.test(n.id)) || sc.nodes[0], areas = sc.nodes.filter(n => n !== hub), NA = areas.length;
    // the foundation pit's concrete slab and the hub's corner stone
    const conc = new THREE.MeshStandardMaterial({ map: grain(512, 512, '#d9d4ca', ['#c9c3b8', '#e6e1d8'], 3000, 2), roughness: .8 });
    const fnd = new THREE.Mesh(new THREE.BoxGeometry(40, 1, 38), conc); fnd.position.y = .9; fnd.receiveShadow = true; s.add(fnd);
    const LH = lab(ndHTML(hub), () => new THREE.Vector3(-26, 4, 22), 'nd bld'); LH.a = 1; LH.e.classList.add('on');
    // the tower: its height split into NA bands, one per area
    const TH = 64, clipP = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1.2); let Y0 = 1, H1 = TH, cur = 1.2, TW2 = 16;
    const band = new THREE.Group(); s.add(band); band.visible = false;
    const bandGlow = new THREE.Mesh(new THREE.BoxGeometry(1, .5, 1), new THREE.MeshBasicMaterial({ color: 0xffc94a, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false })); band.add(bandGlow);
    const scafT = canvasTex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#c9a227'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.lineWidth = 6; g.stroke(); }); scafT.wrapS = scafT.wrapT = THREE.RepeatWrapping;
    const scaf = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ map: scafT, transparent: true, alphaTest: .4, side: THREE.DoubleSide, metalness: .4, roughness: .5 })); band.add(scaf);
    const LS = areas.map((nd, k) => { const L = lab(ndHTML(nd), () => new THREE.Vector3(TW2 + 22, Y0 + H1 * (k + .5) / NA, 4), 'nd bld'); L.a = 0; return { nd, L, on: false }; });
    const ticks = areas.map((nd, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(5, .35, .35), new THREE.MeshStandardMaterial({ color: col(nd.col || '#c9a227'), emissive: col(nd.col || '#c9a227'), emissiveIntensity: .5 })); m.visible = false; s.add(m); return m; });
    model('tower').then(m => { const b0 = new THREE.Box3().setFromObject(m), k = TH / (b0.max.y - b0.min.y); m.scale.setScalar(k); const c = b0.getCenter(new THREE.Vector3()); m.position.set(-c.x * k, Y0 - b0.min.y * k, -c.z * k);
      m.traverse(q => { if (q.isMesh) { q.castShadow = q.receiveShadow = true; (Array.isArray(q.material) ? q.material : [q.material]).forEach(mt => { mt.clippingPlanes = [clipP]; mt.clipShadows = true; mt.side = THREE.DoubleSide; }); } });
      s.add(m); m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3()); H1 = sz.y; TW2 = Math.max(sz.x, sz.z) / 2;
      band.scale.set(sz.x + 1.6, 1, sz.z + 1.6); scaf.scale.set(1, 2.4, 1); scafT.repeat.set(Math.round(sz.x / 2.4), 1);
      ticks.forEach((t, j) => t.position.set(sz.x / 2 + 2.6, Y0 + H1 * (j + 1) / NA, sz.z / 2 - 1)); }).catch(() => {});
    // the crane beside the tower; a steel beam on its cable is lowered to the work band at each step
    let HOOK = new THREE.Vector3(-20, 70, 10);
    const cable = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: 0x222222 })); s.add(cable); cable.visible = false;
    const beam = new THREE.Mesh(new THREE.BoxGeometry(10, .7, .7), mat('#c0392b', { metalness: .6, roughness: .4 })); beam.castShadow = true; beam.visible = false; s.add(beam);
    model('crane').then(m => { const b0 = new THREE.Box3().setFromObject(m), k = 92 / (b0.max.y - b0.min.y); m.scale.setScalar(k); m.updateMatrixWorld(true);
      const nodeC = nm => { let o = null; m.traverse(q => { if (!o && (q.name || '').startsWith(nm)) o = q; }); return o ? new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()) : null; };
      const mast = nodeC('tower_1') || new THREE.Vector3(), hook = nodeC('hook') || new THREE.Vector3(0, 40, 20), d = new THREE.Vector2(hook.x - mast.x, hook.z - mast.z), r = d.length();
      const want = new THREE.Vector2(.9, -.15).normalize(), ang = Math.atan2(d.y, d.x) - Math.atan2(want.y, want.x); m.rotation.y = ang;
      const mp = new THREE.Vector3(mast.x, 0, mast.z).applyAxisAngle(new THREE.Vector3(0, 1, 0), ang), tgt = new THREE.Vector2(-2, 4);
      m.position.set(tgt.x - want.x * r - mp.x, -b0.min.y * k, tgt.y - want.y * r - mp.z); m.traverse(q => { if (q.isMesh) q.castShadow = true; });
      m.updateMatrixWorld(true); HOOK = nodeC('hook') || HOOK; s.add(m); }).catch(() => {});
    const roofFlag = flagCloth(6, 3); roofFlag.visible = false; s.add(roofFlag);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.15, .18, 8, 10), mat('#d8d8d8', { metalness: .7, roughness: .3 })); pole.visible = false; s.add(pole);
    let tok = 0;
    function setClip(y) { cur = y; clipP.constant = y; band.position.y = y; band.visible = y > Y0 + .5 && y < Y0 + H1 - .2; }
    function go(i, dur = 1400) { const on = onAt(sc, i), my = ++tok; let top = 0;
      LS.forEach((x, k) => { const w = on.has(x.nd.id); if (w) top = k + 1; x.on = w; x.L.e.classList.toggle('on', w); });
      const all = top === NA, want = all ? Y0 + H1 + 2 : Y0 + H1 * top / NA + (top ? 0 : .2), y0 = cur;
      LS.forEach((x, k) => { const w = k < top; if (!dur) { x.L.a = w ? 1 : 0; ticks[k].visible = w; return; } if (!w) { x.L.a = 0; ticks[k].visible = false; } });
      const fin = () => { if (my !== tok) return; LS.forEach((x, k) => { if (k < top) { x.L.a = 1; ticks[k].visible = true; } }); [pole, roofFlag].forEach(o => { o.visible = all; }); };
      pole.position.set(TW2 * .5, Y0 + H1 + 4, 0); roofFlag.position.set(TW2 * .5 + .1, Y0 + H1 + 6.6, 0);
      if (!dur) { setClip(want); beam.visible = cable.visible = false; fin(); }
      else { [pole, roofFlag].forEach(o => { o.visible = false; });
        // the beam comes down on the cable, then the tower grows up to the new band
        beam.visible = cable.visible = top > 0 && want > y0; const yb = Math.min(want, Y0 + H1) + .8;
        tween(1400, q => { if (my !== tok) return; const e2 = ease(q), p = new THREE.Vector3(HOOK.x + (0 - HOOK.x) * e2, HOOK.y - 3 + (yb - HOOK.y + 3) * e2, HOOK.z + (4 - HOOK.z) * e2); beam.position.copy(p); beam.rotation.y = .6 * (1 - e2);
          const a = cable.geometry.attributes.position; a.setXYZ(0, p.x, HOOK.y + 2, p.z); a.setXYZ(1, p.x, p.y + .4, p.z); a.needsUpdate = true; }, 0, () => { if (my === tok) beam.visible = cable.visible = false; });
        tween(2400, q => { if (my !== tok) return; setClip(y0 + (want - y0) * ease(q)); }, want > y0 ? 1200 : 0, fin); }
      const h = Y0 + H1 * Math.max(1, top) / NA; camAt(new THREE.Vector3(44, 16 + h * .55, 96), new THREE.Vector3(8, 6 + h * .5, 0), dur ? 2200 : 0); }
    function tick(t) { roofFlag.userData.wave(t); bandGlow.material.opacity = .6 + .3 * Math.sin(t * 4); clouds.forEach((c, k) => { c.position.x += .02 + Math.sin(k) * .01; if (c.position.x > 260) c.position.x = -260; }); }
    return schOut(s, go, tick, sc, { min: 20, far: 6000, max: 260 });
  };

  // ------------------------------------------------------------------------------------------- a mountain climbed in five camps
  // owner 2026-12-23: the five priority areas as a climb, not gears: a real-looking mountain under a cloudy sky, a path winding up it,
  // a camp with its flag for each area, two people climbing step by step, trees on the lower slopes and the flag of Uzbekistan on the summit.
  STY.sch.summit = sc => {
    const s = stage('#cfe0ee', 90, 420); s.background = skyTex('#4f8fd0', '#f2f2ea', '#9fc4e6'); s.userData.sun.position.set(-40, 80, 50); s.userData.sun.intensity = 2.6;
    const sh = s.userData.sun.shadow.camera; sh.left = -80; sh.right = 80; sh.top = 80; sh.bottom = -60; sh.far = 260; sh.updateProjectionMatrix();
    const clouds = cloudsOver(s, 16, 74, 190);
    const PZ = -36, H = 48, R = Math.random;
    const hgt = (x, z) => { const d2 = x * x + (z - PZ) * (z - PZ), a = Math.atan2(z - PZ, x); const rr = Math.sqrt(d2), ang = clamp(rr / 14, 0, 1); let h = H * Math.exp(-d2 / (2 * 27 * 27)) * (1 + ang * (.1 * Math.sin(a * 5) + .05 * Math.sin(a * 11)));
      h += 9 * Math.exp(-((x + 46) ** 2 + (z - PZ + 8) ** 2) / 500) + 12 * Math.exp(-((x - 50) ** 2 + (z - PZ + 14) ** 2) / 600); return h + Math.sin(x * .21) * Math.cos(z * .17) * .7; };
    const g = new THREE.PlaneGeometry(260, 220, 200, 170); g.rotateX(-PI / 2); g.translate(0, 0, -20); const p = g.attributes.position, cl = [], C = new THREE.Color();
    for (let v = 0; v < p.count; v++) { const x = p.getX(v), z = p.getZ(v), y = hgt(x, z); p.setY(v, y); const n = R() * .06;
      if (y > 40) C.setRGB(.96 - n, .97 - n, .99 - n, THREE.SRGBColorSpace); else if (y > 27) C.setRGB(.55 + n, .5 + n, .45 + n, THREE.SRGBColorSpace); else if (y > 14) C.setRGB(.42 + n, .5 + n, .3, THREE.SRGBColorSpace); else C.setRGB(.36 + n, .58 + n, .25, THREE.SRGBColorSpace); cl.push(C.r, C.g, C.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); g.computeVertexNormals();
    const land = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, flatShading: false })); land.receiveShadow = true; land.castShadow = true; s.add(land);
    // the path: from the meadow in front, round the mountain twice, up to the summit
    const pts = []; for (let k = 0; k <= 160; k++) { const t = k / 160, a = PI * .5 + t * PI * 3.1, r = 44 * (1 - t) + 1.2; const x = Math.cos(a) * r, z = PZ + Math.sin(a) * r; pts.push(new THREE.Vector3(x, hgt(x, z) + .15, z)); }
    const path = new THREE.CatmullRomCurve3(pts); // a flat trail of packed earth lying on the slope: each edge takes the ground's own height, so it never floats or sinks
    { const N = 900, pos = [], idx = [], wd = .8; for (let k = 0; k <= N; k++) { const q = path.getPointAt(k / N), tg = path.getTangentAt(k / N), sx = -tg.z, sz = tg.x, l = Math.hypot(sx, sz) || 1;
        [-1, 1].forEach(sg => { const x = q.x + sg * sx / l * wd, z = q.z + sg * sz / l * wd; pos.push(x, hgt(x, z) + .12, z); }); if (k) { const v = k * 2; idx.push(v - 2, v - 1, v, v - 1, v + 1, v); } }
      const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); rg.setIndex(idx); rg.computeVertexNormals();
      const road = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ color: 0xa8774a, roughness: 1, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })); road.receiveShadow = true; s.add(road); }
    const at = t => path.getPointAt(t);
    // trees: the real oak (Sketchfab, CC BY), small, on the lower slopes and the meadow, never on the path
    model('tree').then(m0 => { for (let k = 0; k < 16; k++) { let x, z, tries = 0; do { x = (R() - .5) * 170; z = -70 + R() * 95; tries++; } while ((hgt(x, z) > 10 || Math.abs(x) < 14 && z > 0) && tries < 40);
      const m = k ? m0.clone() : m0, b = new THREE.Box3().setFromObject(m0), sc2 = (6 + R() * 4) / (b.max.y - b.min.y); m.scale.setScalar(sc2); m.position.set(x, hgt(x, z) - b.min.y * sc2 - .2, z); m.rotation.y = R() * 6; s.add(m); } }).catch(() => {});
    // the summit flag
    const top = at(1), pole = new THREE.Mesh(new THREE.CylinderGeometry(.16, .18, 9, 10), mat('#d8d8d8', { metalness: .7, roughness: .3 })); pole.position.set(top.x, top.y + 4.5, top.z); pole.castShadow = true; s.add(pole);
    const flag = flagCloth(7, 3.5); flag.position.set(top.x + .1, top.y + 7.2, top.z); s.add(flag);
    const hub = sc.nodes.find(n => !/^s\d/.test(n.id)) || sc.nodes[0], areas = sc.nodes.filter(n => n !== hub), TS = [.14, .31, .48, .65, .82];
    const LH = lab(ndHTML(hub), () => top.clone().add(new THREE.Vector3(0, 12, 0)), 'nd'); LH.a = 1; LH.e.classList.add('on');
    const camps = areas.map((nd, k) => { const t = TS[k] || .9, q = at(t), c = col(nd.col || '#e05d7b'), grp = new THREE.Group(); grp.position.copy(q); s.add(grp);
      const pl = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 3.4, 6), mat('#6b5a44')); pl.position.set(1.4, 1.7, 0); grp.add(pl);
      const pn = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1, 8, 2), new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide, roughness: .7 })); pn.geometry.translate(.85, 0, 0); pn.position.set(1.45, 2.9, 0); grp.add(pn);
      const tent = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.5, 4), new THREE.MeshStandardMaterial({ color: c, roughness: .8 })); tent.position.set(-1.3, .75, .4); tent.rotation.y = PI / 4; tent.castShadow = true; grp.add(tent);
      const glowM = glow(nd.col || '#ffd27a', 6, 0); glowM.position.y = 1.5; grp.add(glowM); grp.scale.setScalar(.001);
      const L = lab(ndHTML(nd), () => grp.position.clone().add(new THREE.Vector3(0, 4.4, 0)), 'nd'); L.a = 0; return { nd, t, grp, pn, glowM, L, on: false }; });
    // two climbers (Renderpeople, CC BY), arms down, walking up the path from camp to camp
    const STAND = { upperarm_l_024: [0, 1.2, .05], upperarm_r_049: [0, 1.2, .05], lowerarm_l_025: [0, 0, -.25], lowerarm_r_050: [0, 0, -.25] };
    const walkers = []; let wt = .02;
    ['eric', 'claudia'].forEach((nm, k) => model(nm).then(m => { m.scale.setScalar(.018); pose(m, STAND); if (nm === 'claudia') darkHair(m); s.add(m); walkers.push({ m, off: k * .012 }); place(); }).catch(() => {}));
    const place = () => walkers.forEach(w => { const t = clamp(wt - w.off, 0, 1), q = at(t), q2 = at(clamp(t + .005, 0, 1)); w.m.position.copy(q); w.m.lookAt(q2.x, q.y, q2.z); });
    let camK = 0;
    function go(i, dur = 1400) { const on = onAt(sc, i), n = camps.filter(c => on.has(c.nd.id)).length, last = i === sc.st.length - 1 && n === camps.length;
      camps.forEach((c, k) => { const w = on.has(c.nd.id); if (w === c.on) return; c.on = w; const s0 = c.grp.scale.x; c.L.e.classList.toggle('on', w);
        tween(dur ? 1200 : 1, q => { c.grp.scale.setScalar(Math.max(.001, s0 + ((w ? 1 : .001) - s0) * q)); c.L.a = w ? q : 1 - q; c.glowM.material.opacity = w ? .55 * q : 0; }, w && dur ? 2200 : 0); });
      const w0 = wt, want = last ? 1 : n ? camps[n - 1].t : .02;
      tween(dur ? 3200 : 1, q => { wt = w0 + (want - w0) * ease(q); place(); });
      const foc = n ? at(want) : at(.3), d = last ? 70 : n ? 40 : 120, ck = ++camK;
      // the camera stands outside the mountain, on the line from its axis through the climbers, so it never ends up inside the slope
      const out = new THREE.Vector3(foc.x, 0, foc.z - PZ); if (out.lengthSq() < 1) out.set(0, 0, 1); out.normalize();
      const fp = last ? new THREE.Vector3(0, 70, PZ + 105) : n ? foc.clone().addScaledVector(out, d).add(new THREE.Vector3(0, d * .4, 0)) : new THREE.Vector3(0, 52, 118);
      camAt(fp, last ? new THREE.Vector3(0, 30, PZ) : n ? foc.clone().add(new THREE.Vector3(0, 3, 0)) : new THREE.Vector3(0, 20, PZ), dur ? 3000 : 0); }
    function tick(t) { SWAY.value = t; flag.userData.wave(t); camps.forEach((c, k) => { c.pn.rotation.y = Math.sin(t * 2 + k) * .25; }); clouds.forEach((c, k) => { c.position.x += .02 + Math.sin(k) * .01; if (c.position.x > 200) c.position.x = -200; }); }
    return schOut(s, go, tick, sc, { min: 10, far: 200 });
  };

  STY.sch.gears = sc => {
    const s = stage('#2a2119', 60, 160); s.background = skyTex('#3b2e22', '#14100c', '#2a2119'); dim(s, .8, 1.3); s.environment = envMap(); s.environmentIntensity = .55; s.userData.sun.position.set(-18, 30, 26);
    const hub = hubOf(sc), K = 3.6, R0 = 3.4, hp = new THREE.Vector3(hub.x * K, hub.y * K, 0), fy = hp.y - 14;
    const brass = () => new THREE.MeshStandardMaterial({ color: 0xc9a23a, metalness: .92, roughness: .3 }), steel = () => new THREE.MeshStandardMaterial({ color: 0x7d8792, metalness: .9, roughness: .38 });
    const iron = new THREE.MeshStandardMaterial({ color: 0x2c3034, metalness: .7, roughness: .55 }), add = (m, p) => { if (p) m.position.copy(p); m.castShadow = m.receiveShadow = true; s.add(m); return m; };
    // the workshop: plank floor, brick wall, a window of daylight
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(120, 80), new THREE.MeshStandardMaterial({ map: woodTex('#5a3c22', '#2c1c10'), roughness: .7 })); fl.material.map.repeat.set(6, 4); fl.rotation.x = -PI / 2; fl.position.y = fy; fl.receiveShadow = true; s.add(fl);
    const brick = canvasTex(1024, 512, (g, w, h) => { g.fillStyle = '#4a2c22'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = -64; x < w; x += 96) { const ox = (y / 32) % 2 ? 48 : 0; g.fillStyle = `hsl(${12 + Math.random() * 8},${38 + Math.random() * 12}%,${24 + Math.random() * 10}%)`; g.fillRect(x + ox + 3, y + 3, 90, 26); } });
    brick.wrapS = brick.wrapT = THREE.RepeatWrapping; brick.repeat.set(4, 2);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(120, 50), new THREE.MeshStandardMaterial({ map: brick, roughness: 1 })); wall.position.set(hp.x, fy + 25, -9); wall.receiveShadow = true; s.add(wall);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(12, 9), new THREE.MeshBasicMaterial({ map: canvasTex(256, 192, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#fff3d6'); gr.addColorStop(1, '#f0c890'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1f16'; g.fillRect(w / 2 - 4, 0, 8, h); g.fillRect(0, h / 2 - 4, w, 8); g.fillRect(0, 0, w, 8); g.fillRect(0, h - 8, w, 8); g.fillRect(0, 0, 8, h); g.fillRect(w - 8, 0, 8, h); }) }));
    win.position.set(hp.x - 22, hp.y + 6, -8.9); s.add(win); const shaft = new THREE.SpotLight(0xffe2b0, 500, 90, .5, .6, 1.3); shaft.position.set(hp.x - 22, hp.y + 8, -6); shaft.target.position.copy(hp); s.add(shaft, shaft.target);
    // the frame: a cast-iron back plate with bolts, standing on two feet
    const pl = new THREE.Shape(); { const w = 17, h = 15, r = 2.4; pl.moveTo(-w + r, -h); pl.lineTo(w - r, -h); pl.quadraticCurveTo(w, -h, w, -h + r); pl.lineTo(w, h - r); pl.quadraticCurveTo(w, h, w - r, h); pl.lineTo(-w + r, h); pl.quadraticCurveTo(-w, h, -w, h - r); pl.lineTo(-w, -h + r); pl.quadraticCurveTo(-w, -h, -w + r, -h); }
    const plate = add(new THREE.Mesh(new THREE.ExtrudeGeometry(pl, { depth: .6, bevelEnabled: true, bevelThickness: .15, bevelSize: .15, bevelSegments: 2 }), iron)); plate.position.set(hp.x, hp.y - 1, -2.2);
    for (let a = 0; a < 16; a++) { const t = a / 16 * PI * 2, b = add(new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, .3, 6), steel())); b.rotation.x = PI / 2; b.position.set(hp.x + Math.cos(t) * 16, hp.y - 1 + Math.sin(t) * 14, -1.4); }
    [-1, 1].forEach(sd => add(new THREE.Mesh(new THREE.BoxGeometry(4, 1.4, 6), iron), new THREE.Vector3(hp.x + sd * 12, fy + .7, -1.5)));
    const G = [];
    const hg = add(new THREE.Mesh(gearGeo(R0, 24, 1.1, 6), brass()), hp); const axle = add(new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, 3.6, 20), steel()), hp.clone().add(new THREE.Vector3(0, 0, .2))); axle.rotation.x = PI / 2;
    G.push({ nd: hub, m: hg, r: R0, w: 1, ph: 0, on: false, L: lab(ndHTML(hub), hp.clone().add(new THREE.Vector3(0, 0, 2.2)), 'nd dk') });
    const sat = sc.nodes.filter(n => n !== hub).map(nd => [nd, Math.atan2(nd.y - hub.y, nd.x - hub.x)]).sort((p, q) => p[1] - q[1]), a00 = sat.length ? sat[0][1] : 0;
    sat.forEach(([nd], j) => { const aa = a00 + j / sat.length * PI * 2, dir = new THREE.Vector3(Math.cos(aa), Math.sin(aa), 0), r = Math.min(2.3, (R0 + 2.4) * Math.sin(PI / sat.length) * .82), teeth = Math.round(24 * r / R0), d = R0 + r + .1, p = hp.clone().add(dir.clone().multiplyScalar(d));
      const g = add(new THREE.Mesh(gearGeo(r, teeth, .9, 5), steel()), p); const ax = add(new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, 3, 16), steel()), p.clone().add(new THREE.Vector3(0, 0, -.6))); ax.rotation.x = PI / 2;
      const nut = add(new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .35, 6), brass()), p.clone().add(new THREE.Vector3(0, 0, .65))); nut.rotation.x = PI / 2;
      const a = Math.atan2(p.y - hp.y, p.x - hp.x); G.push({ nd, m: g, nut, r, w: -R0 / r, ph: PI / teeth + a * (R0 / r + 1), on: false, out: dir.clone().multiplyScalar(1.6), p, L: lab(ndHTML(nd), p.clone().add(dir.clone().multiplyScalar(r + 1.9)).add(new THREE.Vector3(0, 0, 1)), 'nd dk') }); });
    G.forEach((x, k) => { x.L.a = .4; if (k) { x.m.position.add(x.out); x.nut.position.add(x.out); } });   // gears out of mesh until their principle is at work
    // the crank on the main shaft, the connecting rod and the piston in its cylinder below
    const crank = add(new THREE.Mesh(new THREE.BoxGeometry(3.4, .7, .4), steel())); crank.position.set(hp.x, hp.y, 1.6); const cpin = add(new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .9, 12), brass())); cpin.rotation.x = PI / 2;
    const cylY = hp.y - 11.5, cylH = add(new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 4.2, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0x3a4046, metalness: .8, roughness: .4, side: THREE.DoubleSide })), new THREE.Vector3(hp.x, cylY, 1.6));
    const cylT = add(new THREE.Mesh(new THREE.TorusGeometry(1.25, .14, 8, 28), brass()), new THREE.Vector3(hp.x, cylY + 2.1, 1.6)); cylT.rotation.x = PI / 2;
    const piston = add(new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 1.4, 28), steel())), rod = add(new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, 1, 10), steel()));
    // the flywheel on the right, driven by a leather belt from a pulley on the main shaft
    const fwP = new THREE.Vector3(hp.x + 13.5, hp.y - 4, 2.6), fwR = 3.4, pulR = 1.1;
    const pul = add(new THREE.Mesh(new THREE.CylinderGeometry(pulR, pulR, .7, 28), iron), hp.clone().add(new THREE.Vector3(0, 0, 2.6))); pul.rotation.x = PI / 2;
    const fw = new THREE.Group(); fw.position.copy(fwP); s.add(fw);
    const rimG = add(new THREE.Mesh(new THREE.TorusGeometry(fwR, .38, 12, 48), iron)); fw.add(rimG); for (let k = 0; k < 6; k++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(.3, fwR * 2, .25), iron); sp.rotation.z = k / 6 * PI; sp.castShadow = true; fw.add(sp); }
    const fhub = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, .8, 16), brass()); fhub.rotation.x = PI / 2; fw.add(fhub);
    const stand = add(new THREE.Mesh(new THREE.BoxGeometry(.8, fwP.y - fy, .8), iron), new THREE.Vector3(fwP.x, (fwP.y + fy) / 2, fwP.z - .6));
    { const d = fwP.clone().sub(hp), L = Math.hypot(d.x, d.y), ang = Math.atan2(d.y, d.x), beta = Math.asin((fwR - pulR) / L), lm = new THREE.MeshStandardMaterial({ color: 0x3b2414, roughness: .8 });
      [1, -1].forEach(sd => { const t = ang + sd * (PI / 2 + beta), p1 = hp.clone().add(new THREE.Vector3(Math.cos(t) * pulR, Math.sin(t) * pulR, 2.6)), p2 = fwP.clone().add(new THREE.Vector3(Math.cos(t) * fwR, Math.sin(t) * fwR, 0)), b = add(new THREE.Mesh(new THREE.BoxGeometry(p1.distanceTo(p2), .12, .6), lm));
        b.position.copy(p1).lerp(p2, .5); b.rotation.z = Math.atan2(p2.y - p1.y, p2.x - p1.x); }); }
    // the flyball governor on top
    const gov = new THREE.Group(); gov.position.set(hp.x, hp.y + 11.2, .4); s.add(gov);
    const spn = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, 4, 10), brass()); spn.position.y = 1; gov.add(spn); const gtop = new THREE.Mesh(new THREE.SphereGeometry(.35, 16, 10), brass()); gtop.position.y = 3; gov.add(gtop);
    const arms = [0, 1].map(k => { const a = new THREE.Group(); a.position.y = 2.8; a.rotation.y = k * PI; gov.add(a); const bar = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 2.4, 6), steel()); bar.position.y = -1.2; a.add(bar); const ball = new THREE.Mesh(new THREE.SphereGeometry(.45, 20, 14), brass()); ball.position.y = -2.4; ball.castShadow = true; a.add(ball); return a; });
    const gbase = add(new THREE.Mesh(new THREE.CylinderGeometry(.9, 1.1, .7, 20), iron), new THREE.Vector3(hp.x, hp.y + 10.6, .4));
    // the gauge: how many principles are at work
    const gauge = new THREE.Group(); gauge.position.set(hp.x - 13, hp.y + 6, -1); s.add(gauge);
    const face = new THREE.Mesh(new THREE.CircleGeometry(2.2, 40), new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f3ead2'; g.beginPath(); g.arc(128, 128, 126, 0, 6.283); g.fill(); g.strokeStyle = '#2a2118'; g.lineWidth = 3;
      const N = sat.length; for (let k = 0; k <= N; k++) { const a = PI * .75 + k / Math.max(1, N) * PI * 1.5; g.beginPath(); g.moveTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100); g.lineTo(128 + Math.cos(a) * 118, 128 + Math.sin(a) * 118); g.stroke(); g.fillStyle = '#2a2118'; g.font = '700 22px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(k), 128 + Math.cos(a) * 82, 128 + Math.sin(a) * 82); }
      g.strokeStyle = '#b3262c'; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 110, PI * .75 + PI * 1.2, PI * .75 + PI * 1.5); g.stroke(); }), roughness: .5 }));
    gauge.add(face); const bezel = new THREE.Mesh(new THREE.TorusGeometry(2.25, .2, 10, 40), brass()); gauge.add(bezel);
    const needle = new THREE.Mesh(new THREE.BoxGeometry(1.7, .1, .05), new THREE.MeshStandardMaterial({ color: 0xb3262c })); needle.geometry.translate(.85, 0, .06); gauge.add(needle);
    const pipe = add(new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, 5, 10), brass()), new THREE.Vector3(hp.x - 13, hp.y + 1.5, -1));
    // steam: soft puffs from the cylinder while the engine runs
    const puffT = canvasTex(64, 64, (g, w, h) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    const puffs = Array.from({ length: 14 }, (_, k) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, transparent: true, opacity: 0, depthWrite: false })); s.add(sp); return { sp, ph: k / 14 }; });
    let ang = 0, spd = 0, target = 0, nOn = 0, gN = 0;
    function go(i, dur = 1400) { const on = onAt(sc, i), hOn = on.has(hub.id); target = hOn ? .9 : 0; nOn = G.filter((x, k) => k && on.has(x.nd.id)).length;
      G.forEach((x, k) => { const want = on.has(x.nd.id); x.L.a = want ? 1 : .4; x.L.e.classList.toggle('on', want); if (want === x.on) return; x.on = want; const c0 = x.m.material.color.clone(), c1 = want ? (k ? col(x.nd.col || '#c9a227').lerp(col('#d9b44a'), .45) : col('#d6b04a')) : (k ? col('#7d8792') : col('#c9a23a'));
        const p0 = x.m.position.clone(), p1 = k ? (want ? x.p.clone() : x.p.clone().add(x.out)) : p0;
        tween(1300, q => { x.m.material.color.lerpColors(c0, c1, q); x.m.material.emissive.copy(c1).multiplyScalar(want ? .12 * q : 0); if (k) { x.m.position.lerpVectors(p0, p1, q); x.nut.position.copy(x.m.position).add(new THREE.Vector3(0, 0, .65)); } }, k * 120); });
      if (i === 0 || dur === 0) { const [cp, ct] = fitCam(new THREE.Vector3(hp.x + 1, hp.y, 0), 21, 17, 1.05, .1); cp.x -= 10; camAt(cp, ct, dur); }
    }
    const V = new THREE.Vector3();
    function tick(t, dt) { dt = dt || .016; spd += (target - spd) * Math.min(1, dt * 1.6); ang += spd * dt;
      G.forEach((x, k) => { x.m.rotation.z = k === 0 ? ang : (x.on && x.m.position.distanceTo(x.p) < .2 ? x.ph + ang * x.w : x.m.rotation.z); if (x.nut) x.nut.rotation.y = 0; });
      // crank, rod, piston
      const pin = V.set(hp.x + Math.cos(ang) * 1.4, hp.y + Math.sin(ang) * 1.4, 2.1); crank.rotation.z = ang; crank.position.set(hp.x + Math.cos(ang) * .7, hp.y + Math.sin(ang) * .7, 1.6); cpin.position.copy(pin);
      const Lr = 10.5, py = pin.y - Math.sqrt(Lr * Lr - Math.pow(pin.x - hp.x, 2)); piston.position.set(hp.x, py - .7, 1.6);
      rod.position.set((pin.x + hp.x) / 2, (pin.y + py) / 2, 2.1); rod.scale.y = Math.hypot(pin.x - hp.x, pin.y - py); rod.rotation.z = Math.atan2(pin.y - py, pin.x - hp.x) - PI / 2;
      fw.rotation.z = ang * pulR / fwR; pul.rotation.y = ang;
      gov.rotation.y = ang * 2.2; arms.forEach((a, k) => { a.rotation.z = (k ? -1 : 1) * (.25 + spd * .7); });
      gN += ((nOn / Math.max(1, sat.length)) - gN) * Math.min(1, dt * 2); needle.rotation.z = -(PI * .75 + gN * PI * 1.5) + Math.sin(t * 9) * .01 * spd;
      puffs.forEach(p => { const f = (t * .35 + p.ph) % 1; p.sp.position.set(hp.x + .6 + f * 3 + Math.sin(f * 6 + p.ph * 9) * .4, cylY + 2.3 + f * 6, 1.6); p.sp.scale.setScalar(.8 + f * 3.2); p.sp.material.opacity = spd > .1 ? (1 - f) * .45 * Math.min(1, spd) : 0; }); }
    return schOut(s, go, tick, sc, { dark: true, min: 8, far: 300 });
  };

  // ------------------------------------------------------------------------------------------- diagram: streams that meet
  // the top nodes are springs in the hills; their streams join in a lake and flow on to the sea
  STY.sch.rivers = sc => {
    // a river system in real relief: the higher nodes are springs in snowy mountains, the lowest is a lake; every link is a river
    // that carves its valley, fills in from its spring when both ends turn on, and flows (moving water and foam)
    const s = stage('#dfe8ee', 110, 340); s.background = skyTex('#6fa6d6', '#eef0ea', '#b8d3ea'); s.userData.sun.position.set(-30, 50, 30); s.userData.sun.intensity = 2.4;
    const K = 4.2, ys = sc.nodes.map(n => n.y), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const nz = (x, z) => Math.sin(x * .2) * Math.cos(z * .25) * .9 + Math.sin(x * .07 + z * .05) * 1.4 + Math.sin(x * .5 + z * .37) * .25;
    const base = (x, z) => { const f = clamp((-z + 18) / 36, 0, 1); let h = f * 9 - 1 + nz(x, z); const far = clamp((-z - 34) / 22, 0, 1); h += far * far * (26 + Math.abs(Math.sin(x * .09) + Math.sin(x * .23 + 1) * .5) * 16); return h; };
    const P = {}; sc.nodes.forEach(n => { const x = n.x * K, z = -(n.y - (y0 + y1) / 2) * K * 1.6; P[n.id] = new THREE.Vector3(x, base(x, z), z); });
    const downOf = id => !sc.links.some(([a, b]) => (a === id && P[b].y < P[a].y) || (b === id && P[a].y < P[b].y));
    // the rivers' paths (a gentle bend), then the valleys they carve and the lake's basin
    const paths = sc.links.map(([a, b]) => { const [hi, lo] = P[a].y > P[b].y ? [a, b] : [b, a], A = P[hi], B2 = P[lo], mid = A.clone().lerp(B2, .5); mid.x += (A.x - B2.x) * .18 + (B2.z - A.z) * .08;
      const pts = []; for (let k = 0; k <= 48; k++) { const t = k / 48; pts.push(new THREE.Vector3().copy(A).multiplyScalar((1 - t) * (1 - t)).add(mid.clone().multiplyScalar(2 * t * (1 - t))).add(B2.clone().multiplyScalar(t * t))); } return { hi, lo, pts }; });
    const SAMP = paths.flatMap(p => p.pts), lakes = sc.nodes.filter(n => downOf(n.id)).map(n => P[n.id]);
    const carve = (x, z) => { let d2 = 1e9; for (const q of SAMP) { const dx = q.x - x, dz = q.z - z, d = dx * dx + dz * dz; if (d < d2) d2 = d; } let c = 1.6 * Math.exp(-d2 / 5.5);
      for (const L of lakes) { const d = Math.hypot(L.x - x, L.z - z); c = Math.max(c, 2.2 * clamp(1 - Math.pow(d / 7.5, 3), 0, 1)); } return c; };
    const ground = (x, z) => base(x, z) - carve(x, z);
    const tg = new THREE.PlaneGeometry(220, 160, 170, 124); tg.rotateX(-PI / 2); const pa = tg.attributes.position;
    for (let j = 0; j < pa.count; j++) pa.setY(j, ground(pa.getX(j), pa.getZ(j)));
    tg.computeVertexNormals(); const nr = tg.attributes.normal, cl = [];
    for (let j = 0; j < pa.count; j++) { const x = pa.getX(j), z = pa.getZ(j), h = pa.getY(j), sl = 1 - nr.getY(j), cv = carve(x, z), n2 = clamp(.5 + nz(x * 2, z * 2) * .35, 0, 1);
      const c = col('#6f9447').lerp(col('#a5bb72'), n2); c.lerp(col('#b9a57a'), clamp(cv * 1.4 - .4, 0, 1) * .8); c.lerp(col('#7b7265'), clamp((h - 9) / 8 + sl * 2, 0, 1)); c.lerp(col('#f3f6f9'), clamp((h - 17) / 4 - sl, 0, 1)); cl.push(c.r, c.g, c.b); }
    tg.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); const ter = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, map: groundDetail('grass') })); ter.receiveShadow = true; s.add(ter);
    Object.values(P).forEach(p => { p.y = ground(p.x, p.z); });
    // trees along the banks
    { const n = 110, g = shadeY(mergeG([[new THREE.ConeGeometry(.9, 2.6, 7), 0, 2.2, 0], [new THREE.ConeGeometry(.65, 2, 7), 0, 3.3, 0]]), .5), tr = new THREE.CylinderGeometry(.1, .16, 1.2, 5); tr.translate(0, .6, 0);
      const cm = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9 }), n), tm = new THREE.InstancedMesh(tr, mat('#5a4330'), n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), c = new THREE.Color(); let k = 0;
      for (let t = 0; t < 9000 && k < n; t++) { const x = (Math.random() - .5) * 120, z = (Math.random() - .5) * 80, cv = carve(x, z), h = ground(x, z); if (cv > .35 || cv < .04 || h > 10) continue; const sz = .5 + Math.random() * .45;
        M.compose(new THREE.Vector3(x, h, z), Q.setFromEuler(new THREE.Euler(0, Math.random() * 6, 0)), new THREE.Vector3(sz, sz * (1 + Math.random() * .5), sz)); cm.setMatrixAt(k, M); tm.setMatrixAt(k, M); cm.setColorAt(k, c.set('#3f6b34').offsetHSL((Math.random() - .5) * .05, 0, (Math.random() - .5) * .12)); k++; }
      cm.count = tm.count = k; [cm, tm].forEach(m => { m.castShadow = true; s.add(m); }); }
    // the water: a ribbon in the valley floor with moving ripples; a ribbon of foam moves on top
    const strT = canvasTex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#2d6e98'); gr.addColorStop(.5, '#3f93c4'); gr.addColorStop(1, '#2d6e98'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let k = 0; k < 70; k++) { g.fillStyle = 'rgba(225,244,255,.35)'; g.fillRect(6 + Math.random() * (w - 12), Math.random() * h, 1 + Math.random() * 4, 6 + Math.random() * 22); } }); strT.wrapS = strT.wrapT = THREE.RepeatWrapping;
    const R = paths.map(({ hi, lo, pts }) => { const wp = pts.map(q => new THREE.Vector3(q.x, ground(q.x, q.z) + .55, q.z)), cur = new THREE.CatmullRomCurve3(wp), t2 = strT.clone(); t2.needsUpdate = true; t2.repeat.set(1, cur.getLength() / 3);
      const m = new THREE.Mesh(ribbon(cur, 1.7, 160), new THREE.MeshStandardMaterial({ map: t2, roughness: .12, metalness: .25, side: THREE.DoubleSide, transparent: true, opacity: .92, emissive: 0x123e5e, emissiveIntensity: .3, polygonOffset: true, polygonOffsetFactor: -2 }));
      const uv = m.geometry.attributes.uv; if (!uv) { const n = m.geometry.attributes.position.count, a = new Float32Array(n * 2); for (let k = 0; k < n; k++) { a[k * 2] = k % 2; a[k * 2 + 1] = Math.floor(k / 2) / (n / 2); } m.geometry.setAttribute('uv', new THREE.BufferAttribute(a, 2)); }
      s.add(m); const n = m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count; m.geometry.setDrawRange(0, 0);
      const foam = Array.from({ length: 6 }, () => { const d = glow('#ffffff', .9, 0); s.add(d); return d; });
      return { a: hi, b: lo, m, n, t2, k: 0, cur, foam }; });
    // springs (a pool of meltwater ringed by stones) and the lake (a wide basin with a sandy shore)
    const N = {}; sc.nodes.forEach(nd => { const p = P[nd.id], sea = downOf(nd.id), c = col(nd.col || '#3b8ac0'), r = sea ? 6.4 : 1.7;
      const pool = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshStandardMaterial({ color: 0x2f7fb4, roughness: .08, metalness: .35, emissive: c, emissiveIntensity: 0, transparent: true, opacity: .93 })); pool.rotation.x = -PI / 2; pool.position.set(p.x, p.y + (sea ? 1.25 : .6), p.z); pool.scale.setScalar(.01); s.add(pool);
      const stones = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.32, 0), new THREE.MeshStandardMaterial({ color: 0x8d867b, roughness: 1, flatShading: true }), sea ? 0 : 14); const M = new THREE.Matrix4();
      for (let k = 0; k < stones.count; k++) { const a = k / 14 * PI * 2, x = p.x + Math.cos(a) * (r + .15), z = p.z + Math.sin(a) * (r + .15); M.compose(new THREE.Vector3(x, ground(x, z) + .2, z), new THREE.Quaternion(), new THREE.Vector3(1, .7, 1).multiplyScalar(.7 + Math.random() * .6)); stones.setMatrixAt(k, M); } stones.castShadow = true; s.add(stones);
      const L = lab(ndHTML(nd), p.clone().add(new THREE.Vector3(0, sea ? 4 : 3.2, 0)), 'nd'); L.a = .45; N[nd.id] = { pool, L, on: false, sea }; });
    function go(i, dur = 1400) { const on = onAt(sc, i);
      Object.entries(N).forEach(([id, x]) => { const want = on.has(id); x.L.a = want ? 1 : .45; x.L.e.classList.toggle('on', want); if (want === x.on) return; x.on = want; const s0 = x.pool.scale.x; tween(1600, q => { x.pool.scale.setScalar(Math.max(.01, s0 + ((want ? 1 : .01) - s0) * q)); x.pool.material.emissiveIntensity = want ? .25 * q : 0; }, want && x.sea ? 1400 : 0); });
      R.forEach(r => { const want = on.has(r.a) && on.has(r.b), k0 = r.k; if ((k0 > .5) === want) return; tween(2400, q => { r.k = k0 + ((want ? 1 : 0) - k0) * q; r.m.geometry.setDrawRange(0, Math.floor(r.n * r.k / 6) * 6); }, 400); });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(6, 34, 44), new THREE.Vector3(0, 3, -4), dur ? 2600 : 0);
    }
    function tick(t) { R.forEach((r, j) => { r.t2.offset.y = -t * .5; r.foam.forEach((d, k) => { const f = ((t * .08 + k / r.foam.length + j * .13) % 1) * r.k; d.material.opacity = r.k > .05 ? .7 : 0; d.position.copy(r.cur.getPointAt(Math.max(0, f))).add(new THREE.Vector3(0, .12, 0)); }); }); }
    return schOut(s, go, tick, sc, { min: 8, far: 600 });
  };

  // =============================================================================================== CHART STYLES
  const PAL = ['#13a58a', '#3a86ff', '#f4a261', '#e05d7b', '#7c5cff', '#c9a227', '#2a9d8f', '#e76f51', '#8ab17d', '#577590'];
  const numL = v => String(v).replace('.', o.lang() === 'en' ? '.' : ',');
  const barsOut = (s, go, tick, sc, x = {}) => Object.assign({ s, go, tick, n: sc.st.length, flat: i => barSVG(sc, i), min: 5, far: 300 }, x);
  const onB = (sc, i) => new Set((sc.st[i] || {}).on || []);
  // the unit stands with each number (owner 2026-12-24: "why is 17,2 in one place and mlrd $ in another")
  function barLabels(sc, top, base) { return sc.data.map((d, k) => { const Lv = lab(`<b>${esc(numL(d[1]))}</b> ${esc(tx(sc.unit))}`, () => top(k), 'val'), Ln = lab(esc(tx(d[0])), base(k), 'bn'); Lv.a = 0; Ln.a = .5; return { Lv, Ln }; }); }
  const unitLab = () => null;   // the unit is written beside each number (barLabels)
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
    // owner 2026-12-24 ("if it is euro, why are you not using euro currency"): two-tone euro coins (a nickel-brass ring round a
    // cupronickel centre, as on the 2-euro coin) with the € sign, on a bright counter
    const s = stage('#eef0ea', 0, 0); s.fog = null; s.background = skyTex('#dfe8ee', '#f7f4ec'); dim(s, .8, 1.5);
    const n = sc.data.length, mx = Math.max(...sc.data.map(d => d[1])), CMAX = 26, gap = 5.6, W = n * gap, th = .36;
    const felt = new THREE.Mesh(new THREE.PlaneGeometry(W + 30, 30), new THREE.MeshStandardMaterial({ map: grain(256, 256, '#2f6fa3', ['#2a6496', '#3779ad'], 1800, 2), roughness: 1 })); felt.rotation.x = -PI / 2; felt.receiveShadow = true; s.add(felt);
    const lamp = new THREE.SpotLight(0xfff0cf, 500, 80, .7, .5, 1.2); lamp.position.set(0, 26, 10); lamp.castShadow = true; s.add(lamp, lamp.target);
    const face = canvasTex(512, 512, (g, w) => { const c = w / 2; g.fillStyle = '#c9a646'; g.beginPath(); g.arc(c, c, c, 0, 6.283); g.fill();
      const gr = g.createRadialGradient(c * .8, c * .8, 10, c, c, c * .66); gr.addColorStop(0, '#f2f3f5'); gr.addColorStop(1, '#b9bdc4'); g.fillStyle = gr; g.beginPath(); g.arc(c, c, c * .66, 0, 6.283); g.fill();
      g.strokeStyle = 'rgba(90,70,20,.5)'; g.lineWidth = 6; g.beginPath(); g.arc(c, c, c * .97, 0, 6.283); g.stroke(); g.beginPath(); g.arc(c, c, c * .66, 0, 6.283); g.stroke();
      g.fillStyle = '#6b5a24'; g.font = `800 ${w * .07}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let k = 0; k < 12; k++) { const a = k * PI / 6; g.fillText('★', c + Math.cos(a) * c * .83, c + Math.sin(a) * c * .83); }
      g.fillStyle = '#4a4e57'; g.font = `900 ${w * .42}px ${FONT}`; g.fillText('€', c, c + w * .02); });
    const gold = [new THREE.MeshStandardMaterial({ color: 0xc9a646, metalness: .9, roughness: .3 }), new THREE.MeshStandardMaterial({ map: face, metalness: .6, roughness: .35 }), new THREE.MeshStandardMaterial({ map: face, metalness: .6, roughness: .35 })], cg = new THREE.CylinderGeometry(1.5, 1.5, th, 48);
    const edge = new THREE.TorusGeometry(1.5, .06, 6, 40);
    const S = sc.data.map((d, k) => { const c = Math.max(1, Math.round(d[1] / mx * CMAX)), x = (k - (n - 1) / 2) * gap, im = new THREE.InstancedMesh(cg, gold, c), rim = new THREE.InstancedMesh(edge, gold[0], c); im.castShadow = rim.castShadow = true; im.receiveShadow = true; s.add(im, rim);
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
    return barsOut(s, go, null, sc);
  };

  // ------------------------------------------------------------------------------------------- chart: bundles of dollar notes
  // Banded bundles of green notes (a plain "$100" design, no portrait) drop one by one onto a bright marble bank counter; the top
  // note of each stack riffles as if counted.
  STY.bars.cash = sc => {
    const s = stage('#f4f0e8', 0, 0); s.fog = null; s.background = skyTex('#e8eef3', '#fbf8f2'); dim(s, .8, 1.5);
    const n = sc.data.length, mx = Math.max(...sc.data.map(d => d[1])), BMAX = 22, gap = 8.4, W = n * gap, th = .42, BW = 6.2, BD = 2.64;
    const marble = canvasTex(1024, 512, (g, w, h) => { g.fillStyle = '#f3f1ec'; g.fillRect(0, 0, w, h); g.lineCap = 'round';
      for (let k = 0; k < 60; k++) { g.strokeStyle = `rgba(${150 + Math.random() * 40},${150 + Math.random() * 40},${160 + Math.random() * 40},${.08 + Math.random() * .18})`; g.lineWidth = .6 + Math.random() * 2.4; g.beginPath(); let x = Math.random() * w, y = Math.random() * h; g.moveTo(x, y);
        for (let j = 0; j < 8; j++) { x += 40 + Math.random() * 90; y += (Math.random() - .5) * 70; g.lineTo(x, y); } g.stroke(); } });
    const desk = new THREE.Mesh(new THREE.BoxGeometry(W + 16, 1.2, 18), new THREE.MeshStandardMaterial({ map: marble, roughness: .25, metalness: .05 })); desk.position.y = -.6; desk.receiveShadow = true; s.add(desk);
    const edgeB = new THREE.Mesh(new THREE.BoxGeometry(W + 16.4, .3, 18.4), mat('#b48a3c', { metalness: .8, roughness: .3 })); edgeB.position.y = -1.3; s.add(edgeB);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(W + 80, 60), new THREE.MeshStandardMaterial({ map: woodTex('#c79a68', '#8f6540'), roughness: .7 })); wall.position.set(0, 18, -14); s.add(wall);
    // a dark parquet floor below the table, so no empty white shows under it
    { const ft = woodTex('#6e4a2c', '#4a2f1a'); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(6, 6); const fl = new THREE.Mesh(new THREE.PlaneGeometry(W + 120, 120), new THREE.MeshStandardMaterial({ map: ft, roughness: .55 })); fl.rotation.x = -PI / 2; fl.position.set(0, -9, 30); fl.receiveShadow = true; s.add(fl);
      const leg = mat('#b48a3c', { metalness: .8, roughness: .3 }); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b2]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 7.6, 12), leg); l.position.set(a * (W / 2 + 6), -5.2, b2 * 7.6); s.add(l); }); }
    const note = canvasTex(512, 218, (g, w, h) => { g.fillStyle = '#d9e6cf'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3f6b45'; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16); g.lineWidth = 2; g.strokeRect(22, 22, w - 44, h - 44);
      for (let k = 0; k < 40; k++) { g.strokeStyle = `rgba(63,107,69,${.05 + Math.random() * .08})`; g.beginPath(); g.ellipse(w / 2, h / 2, 40 + k * 5, 20 + k * 2.5, 0, 0, 6.283); g.stroke(); }
      g.fillStyle = '#2f5636'; g.font = `900 46px ${FONT}`; g.textAlign = 'left'; g.fillText('100', 34, 70); g.textAlign = 'right'; g.fillText('100', w - 34, h - 34);
      g.textAlign = 'center'; g.font = `900 92px ${FONT}`; g.fillText('$', w / 2, h / 2 + 32); });
    const side = canvasTex(64, 64, (g, w, h) => { g.fillStyle = '#e8eee2'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 2) { g.fillStyle = `rgba(80,110,80,${.12 + Math.random() * .2})`; g.fillRect(0, y, w, 1); } });
    const bundleM = [new THREE.MeshStandardMaterial({ map: side, roughness: .9 }), new THREE.MeshStandardMaterial({ map: side, roughness: .9 }), new THREE.MeshStandardMaterial({ map: note, roughness: .8 }), mat('#cfdcc4'), new THREE.MeshStandardMaterial({ map: side, roughness: .9 }), new THREE.MeshStandardMaterial({ map: side, roughness: .9 })];
    const bg = new THREE.BoxGeometry(BW, th, BD), bandG = new THREE.BoxGeometry(.9, th + .03, BD + .03), bandM = mat('#e8c66a', { roughness: .6 });
    const S = sc.data.map((d, k) => { const c = Math.max(1, Math.round(d[1] / mx * BMAX)), x = (k - (n - 1) / 2) * gap, im = new THREE.InstancedMesh(bg, bundleM, c), band = new THREE.InstancedMesh(bandG, bandM, c); im.castShadow = true; im.receiveShadow = true; s.add(im, band);
      const jit = Array.from({ length: c }, () => [(Math.random() - .5) * .3, (Math.random() - .5) * .25, (Math.random() - .5) * .14]); im.count = band.count = 0;
      const top = new THREE.Mesh(new THREE.PlaneGeometry(BW, BD), new THREE.MeshStandardMaterial({ map: note, roughness: .8, side: THREE.DoubleSide })); top.visible = false; s.add(top);
      return { im, band, top, c, x, jit, f: 0, on: false }; });
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), O = new THREE.Vector3(1, 1, 1);
    function put(st) { const full = Math.floor(st.f), frac = st.f - full, nn = Math.min(st.c, Math.ceil(st.f)); st.im.count = st.band.count = nn;
      for (let j = 0; j < nn; j++) { const [dx, dz, r] = st.jit[j], drop = j === full ? (1 - frac) : 0, y = th / 2 + j * th + drop * drop * 10; V.set(st.x + dx, y, dz); Q.setFromEuler(E.set(0, r + drop * 1.2, 0)); M.compose(V, Q, O); st.im.setMatrixAt(j, M); st.band.setMatrixAt(j, M); }
      st.im.instanceMatrix.needsUpdate = st.band.instanceMatrix.needsUpdate = true; st.top.visible = false; }
    // owner 2026-12-24 ("what kind of money models and designs... they suck"): a real $100 bundle with its paper band (Sketchfab,
    // CC BY) replaces the drawn bundle; its geometry is baked to the bundle's size and drawn instanced, one per layer of a stack
    let real = false;
    model('cashb').then(M => { let mesh = null; M.updateMatrixWorld(true); M.traverse(o => { if (o.isMesh && !mesh) mesh = o; }); if (!mesh) return;
      const geo = new THREE.BufferGeometry();
      for (const [nm, a] of Object.entries(mesh.geometry.attributes)) { const f = new Float32Array(a.count * a.itemSize); for (let i = 0; i < a.count; i++) for (let j = 0; j < a.itemSize; j++) f[i * a.itemSize + j] = a.getComponent(i, j); geo.setAttribute(nm, new THREE.BufferAttribute(f, a.itemSize)); }
      if (mesh.geometry.index) geo.setIndex(Array.from(mesh.geometry.index.array));
      geo.applyMatrix4(mesh.matrixWorld); geo.computeBoundingBox(); const bb = geo.boundingBox, sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
      const swap = sz.z > sz.x; geo.translate(-c.x, -c.y, -c.z); if (swap) geo.rotateY(PI / 2); geo.scale(BW / Math.max(sz.x, sz.z), th / sz.y, BD / Math.min(sz.x, sz.z)); geo.computeVertexNormals();
      const mt = [].concat(mesh.material)[0]; mt.roughness = .75; real = true;
      S.forEach(st => { st.im.geometry = geo; st.im.material = mt; st.band.visible = false; st.top.visible = false; }); }).catch(() => {});
    const Ls = barLabels(sc, k => new THREE.Vector3(S[k].x, S[k].f * th + 2, 0), k => new THREE.Vector3(S[k].x, .1, 3.4));
    unitLab(sc, new THREE.Vector3(-W / 2 - 1, BMAX * th + 3.5, 0));
    function go(i, dur = 1300) { const on = onB(sc, i);
      S.forEach((st, k) => { const want = on.has(k); if (want === st.on) return; st.on = want; const a = st.f, z = want ? st.c : 0; tween(want ? 700 + st.c * 90 : 700, q => { st.f = a + (z - a) * q; put(st); Ls[k].Lv.a = want ? q : 1 - q; Ls[k].Ln.a = want ? .5 + .5 * q : 1 - .5 * q; }, want ? 220 * k : 0); });
      if (i === 0 || dur === 0) { const [p, t] = frontCam(W * .9, BMAX * th * .8, 0, .62); camAt(p, t, dur); }
    }
    // no note flying up and landing again and again (owner 2026-12-24): the stacks stand still once counted
    const tick = null;
    return barsOut(s, go, tick, sc);
  };

  // ------------------------------------------------------------------------------------------- chart: containers on a dock
  // Goods shipped: each bar is a block of 20-foot containers (6.1 × 2.6 × 2.4 m) on a sunny quay by the water; a gantry crane
  // runs along the quay and lowers them one by one, so the block grows as the number does.
  STY.bars.port = sc => {
    // owner 2026-12-24 ("too simple and poor design, improve the models"): a sunny container terminal. A real ship-to-shore crane
    // (JakeBradley), real 20-foot containers (Mozhet_Moroz) and a container ship at the berth (LavaWave), all Sketchfab CC BY. Each bar
    // is a stack of containers in its own colour; the crane rolls along its rails to the stack and lowers each box on its cable. The
    // bar's name is painted on a sign in front of its stack, the number with its unit stands above it.
    const s = stage('#e7eff4', 0, 0); s.fog = new THREE.Fog('#dbe8f1', 260, 1100); s.background = skyTex('#3f8bd2', '#eef3f6', '#a9cdea'); dim(s, .8, 1.7);
    s.environment = envMap(); s.environmentIntensity = .5;
    const n = sc.data.length, mx = Math.max(...sc.data.map(d => d[1])), CMAX = 36, PER = 6, CW = 6.1, CH = 2.6, CD = 2.44, gap = 26, W = n * gap, QZ = -16;
    const conc = grain(512, 512, '#c9cac6', ['#bdbeba', '#d4d5d1', '#b3b4b0'], 4000, 4); conc.wrapS = conc.wrapT = THREE.RepeatWrapping; conc.repeat.set(10, 6);
    const quay = new THREE.Mesh(new THREE.BoxGeometry(W + 260, 3, 150), new THREE.MeshStandardMaterial({ map: conc, roughness: .92 })); quay.position.set(0, -1.5, QZ + 75); quay.receiveShadow = true; s.add(quay);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(W + 260, 3.2, 1.2), mat('#2d3238', { roughness: .8 })); edge.position.set(0, -1.6, QZ + .6); s.add(edge);
    const yl = mat('#f2c94c', { roughness: .6 });
    { const l1 = new THREE.Mesh(new THREE.BoxGeometry(W + 260, .03, .5), yl); l1.position.set(0, .02, QZ + 3); s.add(l1);
      for (let x = -W / 2 - 100; x < W / 2 + 100; x += 9) { const d = new THREE.Mesh(new THREE.BoxGeometry(4.5, .03, .35), mat('#ffffff')); d.position.set(x, .02, 18); s.add(d); } }
    // bollards on the quay edge
    const bolM = mat('#2b2f35', { metalness: .6, roughness: .45 });
    for (let x = -W / 2 - 90; x <= W / 2 + 90; x += 30) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.55, .7, 1.2, 16), bolM); b.position.set(x, .6, QZ + 1.8); const cap = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, .25, 16), bolM); cap.position.set(x, 1.3, QZ + 1.8); b.castShadow = true; s.add(b, cap); }
    // the water, its ripples drifting
    const wavT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#3f97c4'; g.fillRect(0, 0, w, h); for (let k = 0; k < 900; k++) { const x = Math.random() * w, y = Math.random() * h, l = 6 + Math.random() * 22;
      g.strokeStyle = `rgba(255,255,255,${.05 + Math.random() * .16})`; g.lineWidth = 1 + Math.random() * 1.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 2, x + l, y); g.stroke(); } });
    wavT.wrapS = wavT.wrapT = THREE.RepeatWrapping; wavT.repeat.set(16, 6);
    const water = new THREE.Mesh(new THREE.PlaneGeometry(1600, 500), new THREE.MeshStandardMaterial({ map: wavT, roughness: .12, metalness: .25 })); water.rotation.x = -PI / 2; water.position.set(0, -2.6, QZ - 250); s.add(water);
    // the ship at the berth
    model('cship').then(m => { const b0 = new THREE.Box3().setFromObject(m), sz = b0.getSize(new THREE.Vector3()); if (sz.z > sz.x) m.rotation.y = PI / 2; m.updateMatrixWorld(true);
      const b1 = new THREE.Box3().setFromObject(m), L = b1.max.x - b1.min.x, k = Math.max(W * 1.25, 100) / L; m.scale.multiplyScalar(k); m.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(m), c = b2.getCenter(new THREE.Vector3()), hz = b2.max.z - b2.min.z, hy = b2.max.y - b2.min.y;
      m.position.set(-c.x + 10, -2.6 - b2.min.y - hy * .16, -c.z + QZ - 34 - hz / 2); m.traverse(q => { if (q.isMesh) { q.castShadow = true; q.receiveShadow = true; } }); s.add(m); }).catch(() => {});
    // the containers: the real box, baked to 6.1 × 2.6 × 2.44 m and drawn instanced, one stack per bar
    let cg = new THREE.BoxGeometry(CW, CH, CD), cmat = null;
    const ribs = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 10) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x, 0, 4, h); } });
    const slot = j => { const layer = Math.floor(j / PER), r = j % PER, cx = (r % 3 - 1) * (CW + .3), cz = (Math.floor(r / 3) - .5) * (CD + .3); return [cx, CH / 2 + layer * CH, cz]; };
    const S = sc.data.map((d, k) => { const c = Math.max(1, Math.round(d[1] / mx * CMAX)), x = (k - (n - 1) / 2) * gap, colr = col(PAL[k % PAL.length]);
      const im = new THREE.InstancedMesh(cg, new THREE.MeshStandardMaterial({ map: ribs, color: colr, roughness: .55, metalness: .25 }), c); im.castShadow = im.receiveShadow = true; im.count = 0; s.add(im);
      return { im, c, x, f: 0, on: false, colr }; });
    model('scont').then(M => { let mesh = null; M.updateMatrixWorld(true); M.traverse(o => { if (o.isMesh && !mesh) mesh = o; }); if (!mesh) return;
      const geo = new THREE.BufferGeometry(); for (const [nm, a] of Object.entries(mesh.geometry.attributes)) { const f = new Float32Array(a.count * a.itemSize); for (let i = 0; i < a.count; i++) for (let q = 0; q < a.itemSize; q++) f[i * a.itemSize + q] = a.getComponent(i, q); geo.setAttribute(nm, new THREE.BufferAttribute(f, a.itemSize)); }
      if (mesh.geometry.index) geo.setIndex(Array.from(mesh.geometry.index.array));
      geo.applyMatrix4(mesh.matrixWorld); geo.computeBoundingBox(); const bb = geo.boundingBox, sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
      geo.translate(-c.x, -c.y, -c.z); if (sz.z > sz.x) geo.rotateY(PI / 2); geo.scale(CW / Math.max(sz.x, sz.z), CH / sz.y, CD / Math.min(sz.x, sz.z)); geo.computeVertexNormals();
      const m0 = [].concat(mesh.material)[0]; S.forEach(st => { const mt = m0.clone(); mt.map = null; mt.color = st.colr.clone(); mt.roughness = .55; mt.metalness = .25; st.im.geometry = geo; st.im.material = mt; }); }).catch(() => {});
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), O = new THREE.Vector3(1, 1, 1);
    let craneX = 0, craneTo = 0, hookY = 22, hookZ = 0;
    function put(st) { const full = Math.floor(st.f), frac = st.f - full, nn = Math.min(st.c, Math.ceil(st.f)); st.im.count = nn;
      for (let j = 0; j < nn; j++) { const [cx, cy, cz] = slot(j), drop = j === full ? (1 - frac) : 0; V.set(st.x + cx, cy + drop * 18, cz); M.compose(V, Q, O); st.im.setMatrixAt(j, M);
        if (j === full && frac > 0) { craneTo = st.x + cx; hookY = cy + drop * 18 + CH / 2; hookZ = cz; } }
      st.im.instanceMatrix.needsUpdate = true; }
    // the crane on its rails: the real model; its trolley's cable and the yellow spreader that holds the box are drawn here
    const crane = new THREE.Group(); s.add(crane); let TOP = 30;
    [-1, 1].forEach(z => { const rail = new THREE.Mesh(new THREE.BoxGeometry(W + 260, .25, .5), mat('#6a6e74', { metalness: .8, roughness: .3 })); rail.position.set(0, .12, z * 11 - 2); s.add(rail); });
    model('stscrane').then(m => { const b0 = new THREE.Box3().setFromObject(m), sz = b0.getSize(new THREE.Vector3()); if (sz.x > sz.z) m.rotation.y = PI / 2; m.updateMatrixWorld(true);
      const b1 = new THREE.Box3().setFromObject(m), k = 52 / (b1.max.y - b1.min.y); m.scale.multiplyScalar(k); m.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(m), c = b2.getCenter(new THREE.Vector3());
      // the boom reaches out over the water (-z); the land end of the crane stands behind the stacks
      m.position.set(-c.x, -b2.min.y, -b2.max.z + 16); m.updateMatrixWorld(true); const b3 = new THREE.Box3().setFromObject(m); if ((b3.max.z + b3.min.z) / 2 > 0) { m.rotation.y += PI; m.updateMatrixWorld(true); const b4 = new THREE.Box3().setFromObject(m); m.position.z += 16 - b4.max.z; }
      TOP = (b2.max.y - b2.min.y) * .6; m.traverse(q => { if (q.isMesh) { q.castShadow = true; q.receiveShadow = true; } }); crane.add(m); }).catch(() => {});
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1, 6), mat('#222')); crane.add(cable);
    const cable2 = cable.clone(); crane.add(cable2);
    const spreader = new THREE.Mesh(new THREE.BoxGeometry(CW, .35, CD), mat('#f2c94c', { metalness: .3 })); spreader.castShadow = true; crane.add(spreader);
    // the painted signs
    S.forEach((st, k) => { const d = sc.data[k], t = canvasTex(1024, 300, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = PAL[k % PAL.length]; g.fillRect(0, 0, 28, h); g.fillRect(0, h - 20, w, 20);
        g.fillStyle = '#1d2b36'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, tx(d[0]), w - 90, 170, 800); g.fillText(tx(d[0]), w / 2 + 14, h / 2 - 8); });
      const sg = new THREE.Mesh(new THREE.BoxGeometry(14, 4.1, .3), [mat('#dde1e4'), mat('#dde1e4'), mat('#dde1e4'), mat('#dde1e4'), new THREE.MeshStandardMaterial({ map: t, roughness: .5 }), mat('#dde1e4')]); sg.position.set(st.x, 3.6, 8.5); sg.rotation.x = -.12; sg.castShadow = true; s.add(sg);
      [-5.5, 5.5].forEach(dx => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, 3.4, 10), mat('#8a9096', { metalness: .8 })); p.position.set(st.x + dx, 1.7, 8.6); s.add(p); }); });
    const Ls = barLabels(sc, k => new THREE.Vector3(S[k].x, Math.ceil(S[k].f / PER) * CH + 3, 0), k => new THREE.Vector3(S[k].x, .1, 6));
    Ls.forEach(l => { l.Ln.e.style.display = 'none'; });
    function go(i, dur = 1300) { const on = onB(sc, i); let order = 0;
      S.forEach((st, k) => { const want = on.has(k); if (want === st.on) return; st.on = want; const a = st.f, z = want ? st.c : 0;
        tween(want ? 900 + st.c * 300 : 700, q => { st.f = a + (z - a) * q; put(st); Ls[k].Lv.a = want ? q : 1 - q; }, want ? (order++) * 400 : 0); });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(-W * .12, 30, W * .55 + 70), new THREE.Vector3(4, 10, -8), dur);
    }
    function tick(t, dt) { craneX += (craneTo - craneX) * Math.min(1, (dt || .016) * 4); crane.position.x = craneX; const hy = clamp(hookY, 2, TOP - 2);
      [cable, cable2].forEach((c, k) => { c.scale.y = Math.max(.1, TOP - hy - .3); c.position.set((k ? 1 : -1) * CW * .35, (TOP + hy + .3) / 2, hookZ); }); spreader.position.set(0, hy + .17, hookZ);
      wavT.offset.set(t * .006, t * .012); }
    return barsOut(s, go, tick, sc, { min: 15, far: 500 });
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

  // ------------------------------------------------------------------------------------------- chart: an election-night results board
  // owner, 2026-12-23: the rings were poor, the glass columns looked like capsules and the flag did not fit. A bright studio and a
  // white board: a row for each number, its name and of whom it is (sc.sub), a bar that fills while its number counts; the date and a
  // small flag in the board's corner, inside the view.
  STY.bars.board = sc => {
    const s = stage('#eef4f9', 0, 0); s.fog = null; s.background = skyTex('#f4f8fc', '#d6e4f0', '#e8f0f7'); dim(s, 1, 1.5);
    const n = sc.data.length, BW = 34, RH = 4.4, BH = 7 + n * RH, C = ['#0099b5', '#1eb53a', '#d4a017', '#ce1126'], X0 = -6, BL = 15;
    const fl = new THREE.Mesh(new THREE.CircleGeometry(60, 96), mat('#dfe7ee', { roughness: .4 })); fl.rotation.x = -PI / 2; fl.receiveShadow = true; s.add(fl);
    const boardT = canvasTex(2040, Math.round(2040 * BH / BW), (g, w, h) => { const u = w / BW, Y = y => (BH - y) * u;
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#0b4f8a'; g.fillRect(0, 0, w, 3.6 * u); g.fillStyle = '#1eb53a'; g.fillRect(0, 3.6 * u, w, .14 * u);
      g.fillStyle = '#ffffff'; g.textAlign = 'left'; fit(g, sc.date ? tx(sc.date) : '', w * .55, 1.9 * u, 900); g.fillText(sc.date ? tx(sc.date) : '', 7.4 * u, 2.45 * u);
      // the scale: 0 … 100 %
      g.textAlign = 'center'; g.font = `600 ${Math.round(.75 * u)}px ${FONT}`;
      for (let k = 0; k <= 4; k++) { const x = (BW / 2 + X0 + BL * k / 4) * u; g.fillStyle = 'rgba(11,79,138,.12)'; g.fillRect(x - 2, 4.6 * u, 4, h - 6.2 * u); g.fillStyle = '#6b7a88'; g.fillText(sc.rank ? String(k === 4 ? 1 : Math.round(sc.rank - sc.rank * k / 4) || 1) : k * 25 + '%', x, h - .5 * u); }
      sc.data.forEach((d, k) => { const yc = BH - 5.6 - k * RH - RH / 2 + .6; g.textAlign = 'left'; g.fillStyle = '#14212e'; fit(g, tx(d[0]), 9.6 * u, 1.15 * u, 800); g.fillText(tx(d[0]), 1.0 * u, Y(yc) - .1 * u);
        if (sc.sub && sc.sub[k]) { g.fillStyle = '#5b6875'; fit(g, tx(sc.sub[k]), 9.6 * u, .8 * u, 600); g.fillText(tx(sc.sub[k]), 1.0 * u, Y(yc) + 1.0 * u); }
        g.fillStyle = '#eef2f6'; g.fillRect((BW / 2 + X0) * u, Y(yc) - 1.1 * u, BL * u, 2.2 * u); }); });
    const board = new THREE.Mesh(new RoundedBoxGeometry(BW + .8, BH + .8, .7, 3, .3), [0, 1, 2, 3, 4, 5].map(k => k === 4 ? new THREE.MeshStandardMaterial({ map: boardT, roughness: .6 }) : mat('#0b4f8a', { roughness: .4, metalness: .2 })));
    board.position.set(0, BH / 2 + 1.6, 0); board.castShadow = board.receiveShadow = true; s.add(board);
    [-1, 1].forEach(k => { const leg = new THREE.Mesh(new THREE.CylinderGeometry(.25, .3, 1.8, 16), mat('#9aa6b2', { metalness: .7, roughness: .3 })); leg.position.set(k * BW * .38, .9, -.1); s.add(leg); });
    const flag = flagCloth(4.6, 2.3); flag.position.set(-BW / 2 + 1.0, BH + 1.6 - 1.8, .9); flag.userData.wave(.3); s.add(flag);   // in the board's corner, inside the view, hanging still
    const ROWS = sc.data.map((d, k) => { const yc = 1.6 + BH - 5.6 - k * RH - RH / 2 + .6, c = col(C[k % C.length]);
      const bar = new THREE.Mesh(new RoundedBoxGeometry(BL, 2.2, .5, 3, .22).translate(BL / 2, 0, 0), new THREE.MeshPhysicalMaterial({ color: c, roughness: .25, clearcoat: 1, emissive: c, emissiveIntensity: .08 }));
      bar.position.set(X0, yc, .58); bar.scale.x = .001; bar.castShadow = true; s.add(bar);
      const L = lab('', new THREE.Vector3(X0 + BL + 4.4, yc - 1.15, .9), 'val huge');   // owner 2026-12-23: the numbers in one column right of the 100 % line, never on the bar L.a = 0; L.e.style.color = C[k % C.length]; L.e.style.textShadow = 'none';
      return { bar, L, v: 0, want: d[1], on: false }; });
    // sc.rank (owner 2026-12-24, Doing Business): a place among sc.rank countries, not a percentage; the bar is how far up the list
    const RK = W3L("-o'rin", "-е место", " place");
    function show(r, v) { r.v = v; if (sc.rank) { const pl = Math.round(v), f = v ? (sc.rank - v + 1) / sc.rank : 0; r.bar.scale.x = Math.max(.001, f); r.L.e.innerHTML = v ? esc(pl + (o.lang() === 'en' ? ['th', 'st', 'nd', 'rd'][(pl % 100 > 10 && pl % 100 < 14) || pl % 10 > 3 ? 0 : pl % 10] : tx(RK))) : ''; return; }
      r.bar.scale.x = Math.max(.001, v / 100); r.L.e.innerHTML = `${esc(numL(v.toFixed(1)))}%`; }
    function go(i, dur = 1300) { const on = onB(sc, i);
      ROWS.forEach((r, k) => { const want = on.has(k); if (want === r.on) return; r.on = want; const a = r.v, b = want ? r.want : 0; r.L.a = want ? 1 : 0;
        tween(dur ? 2000 : 1, q => show(r, sc.rank && !a ? (want ? sc.rank + (b - sc.rank) * (1 - Math.pow(1 - q, 3)) : 0) : a + (b - a) * (1 - Math.pow(1 - q, 3))), dur && want ? 200 : 0); });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(0, BH / 2 + 2.6, BH * 1.5 + 7), new THREE.Vector3(0, BH / 2 + 1.6, 0), dur);
    }
    function tick(t) { ROWS.forEach((r, k) => { r.bar.material.emissiveIntensity = .08 + (r.on ? .06 * (1 + Math.sin(t * 2 + k)) : 0); }); }
    return barsOut(s, go, tick, sc, { min: 10, far: 300 });
  };

  // ------------------------------------------------------------------------------------------- chart: an analyst's board
  // data = [(A 1991), (A 2003), (B 1991), (B 2003)]: two quantities in two years. The board draws them as KPI cards, grouped bars
  // and a line, then works out the growth (times, average a year) and the share of B in A; the 3D bars stand in front of it.
  const DT = { title: W3L("Tahlil paneli", "Аналитическая панель", "Analytics board"), kpi: W3L("Ko'rsatkichlar", "Показатели", "Indicators"),
    bars: W3L("Taqqoslash", "Сравнение", "Comparison"), line: W3L("O'sish", "Рост", "Growth"), cagr: W3L("O'rtacha yillik o'sish", "Средний годовой рост", "Average growth a year"),
    share: W3L("Bug'doyning dondagi ulushi", "Доля пшеницы в зерне", "Wheat's share of the grain"), times: W3L("marta", "раза", "times"), yr: W3L("yilda", "лет", "years"), calc: W3L("hisoblangan", "расчёт", "calculated") };
  function W3L(uz, ru, en) { return { uz, ru, en }; }
  STY.bars.dash = sc => {
    const s = stage('#0b1220', 0, 0); s.fog = null; s.background = skyTex('#16233a', '#070b14'); dim(s, .5, 1.1);
    const D = sc.data.map(d => d[1]), [a0, a1, b0, b1] = D, yrs = 12, gA = a1 / a0, gB = b1 / b0, cA = Math.pow(gA, 1 / yrs) - 1, cB = Math.pow(gB, 1 / yrs) - 1, sh0 = b0 / a0, sh1 = b1 / a1;
    const C = ['#3a86ff', '#13a58a'], unit = tx(sc.unit), nm = k => tx(sc.data[k][0]), f1 = (v, d = 1) => numL(v.toFixed(d)), pc = v => f1(v * 100) + '%';
    const name = k => nm(k).replace(/\s*\d{4}$/, ''), year = k => (nm(k).match(/\d{4}$/) || [''])[0];
    let P = { y0: 0, y1: 0, an: 0, sh: 0 };
    // ---- the board, drawn on a canvas for the 3D screen and the 2D view alike
    function board(g, w, h) {
      g.fillStyle = '#0d1626'; g.fillRect(0, 0, w, h); const S = w / 1600, R = (x, y, ww, hh, r = 14) => { g.beginPath(); g.roundRect(x * S, y * S, ww * S, hh * S, r * S); };
      const card = (x, y, ww, hh) => { R(x, y, ww, hh); g.fillStyle = '#132238'; g.fill(); g.strokeStyle = 'rgba(120,160,220,.18)'; g.lineWidth = 2 * S; g.stroke(); };
      const T = (t, x, y, sz, c = '#e8eef7', wt = 700, al = 'left') => { g.fillStyle = c; g.font = `${wt} ${sz * S}px ${FONT}`; g.textAlign = al; g.fillText(t, x * S, y * S); };
      T('📊 ' + tx(DT.title), 40, 62, 34, '#ffffff', 800); T(name(0) + ' · ' + name(2) + ' · ' + unit, 1560, 60, 22, '#8fa6c6', 600, 'right');
      // KPI cards
      [[0, P.y0], [1, P.y1], [2, P.y0], [3, P.y1]].forEach(([k, on], j) => { const x = 40 + j * 385; card(x, 92, 365, 150); g.globalAlpha = .25 + .75 * on;
        T(nm(k), x + 22, 136, 22, '#8fa6c6', 600); T(f1(D[k] * on, D[k] < 1 ? 2 : 1), x + 22, 206, 58, C[k < 2 ? 0 : 1], 800); T(unit, x + 22 + g.measureText(f1(D[k] * on, D[k] < 1 ? 2 : 1)).width / S + 12, 206, 22, '#8fa6c6', 600);
        if (k % 2 && P.an) { g.globalAlpha = P.an; T('▲ ×' + f1(k === 1 ? gA : gB), x + 343, 136, 24, '#4ade80', 800, 'right'); } g.globalAlpha = 1; });
      // grouped bars
      card(40, 262, 750, 500); T(tx(DT.bars), 64, 302, 24, '#cfd9e8', 700); const bx = 110, by = 720, bh = 360, mx = Math.max(...D) * 1.15;
      for (let k = 0; k <= 4; k++) { const y = by - bh * k / 4; g.strokeStyle = 'rgba(140,170,210,.12)'; g.lineWidth = 2 * S; g.beginPath(); g.moveTo(bx * S, y * S); g.lineTo(760 * S, y * S); g.stroke(); T(f1(mx * k / 4), bx - 12, y + 7, 18, '#6f86a6', 500, 'right'); }
      [0, 1].forEach(gi => { const x0 = bx + 60 + gi * 320; [0, 1].forEach(yi => { const k = gi * 2 + yi, v = D[k] * (yi ? P.y1 : P.y0), hh = bh * v / mx, x = x0 + yi * 110;
        const gr = g.createLinearGradient(0, (by - hh) * S, 0, by * S); gr.addColorStop(0, C[gi]); gr.addColorStop(1, C[gi] + '55'); g.fillStyle = gr; g.globalAlpha = yi ? 1 : .6; R(x, by - hh, 90, Math.max(hh, .1), 8); g.fill(); g.globalAlpha = 1;
        if (v > 0) T(f1(v, D[k] < 1 ? 2 : 1), x + 45, by - hh - 12, 22, '#ffffff', 800, 'center'); T(year(k), x + 45, by + 30, 18, '#8fa6c6', 600, 'center'); }); T(name(gi * 2), x0 + 100, by + 58, 22, C[gi], 800, 'center'); });
      // the line: 1991 -> 2003
      card(810, 262, 750, 300); T(tx(DT.line), 834, 302, 24, '#cfd9e8', 700); const lx0 = 880, lx1 = 1480, ly = 530, lh = 190;
      [0, 1].forEach(gi => { const v0 = D[gi * 2], v1 = D[gi * 2 + 1], y0 = ly - lh * v0 / mx, y1 = ly - lh * v1 / mx, t = P.y1; if (!P.y0) return;
        g.strokeStyle = C[gi]; g.lineWidth = 5 * S; g.beginPath(); g.moveTo(lx0 * S, y0 * S); g.lineTo((lx0 + (lx1 - lx0) * t) * S, (y0 + (y1 - y0) * t) * S); g.stroke();
        g.fillStyle = C[gi]; g.beginPath(); g.arc(lx0 * S, y0 * S, 8 * S, 0, 6.283); g.fill(); if (t > .99) { g.beginPath(); g.arc(lx1 * S, y1 * S, 8 * S, 0, 6.283); g.fill(); }
        if (P.an) { g.globalAlpha = P.an; T('×' + f1(gi ? gB : gA), lx1 - 16, y1 - 18, 26, C[gi], 800, 'right'); g.globalAlpha = 1; } });
      T(year(0), lx0, ly + 30, 18, '#8fa6c6', 600, 'center'); T(year(1), lx1, ly + 30, 18, '#8fa6c6', 600, 'center');
      // average growth a year and the share
      card(810, 582, 365, 180); g.globalAlpha = .25 + .75 * P.an; T(tx(DT.cagr), 830, 620, 20, '#cfd9e8', 700); T(name(0) + ': ' + pc(cA), 830, 672, 30, C[0], 800); T(name(2) + ': ' + pc(cB), 830, 716, 30, C[1], 800);
      T(`(${tx(DT.calc)}: ${yrs} ${tx(DT.yr)})`, 830, 748, 16, '#6f86a6', 500); g.globalAlpha = 1;
      card(1195, 582, 365, 180); g.globalAlpha = .25 + .75 * P.sh; T(tx(DT.share), 1215, 620, 20, '#cfd9e8', 700);
      [[sh0, year(0), 1290], [sh1, year(1), 1470]].forEach(([v, y, x]) => { const r = 46; g.lineWidth = 14 * S; g.strokeStyle = '#22324a'; g.beginPath(); g.arc(x * S, 690 * S, r * S, 0, 6.283); g.stroke();
        g.strokeStyle = C[1]; g.beginPath(); g.arc(x * S, 690 * S, r * S, -PI / 2, -PI / 2 + 6.283 * v * P.sh); g.stroke(); T(Math.round(v * P.sh * 100) + '%', x, 698, 22, '#ffffff', 800, 'center'); T(y, x, 754, 16, '#8fa6c6', 600, 'center'); }); g.globalAlpha = 1;
    }
    const cv = document.createElement('canvas'); cv.width = 1600; cv.height = 800; const scr = new THREE.CanvasTexture(cv); scr.colorSpace = THREE.SRGBColorSpace; scr.anisotropy = 8;
    const redraw = () => { board(cv.getContext('2d'), 1600, 800); scr.needsUpdate = true; };
    // ---- the room: a large display on a stand, a desk, the bars on a glass plinth in front
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: 0x0e1726, roughness: .35, metalness: .4 })); fl.rotation.x = -PI / 2; fl.receiveShadow = true; s.add(fl);
    const bez = new THREE.Mesh(new RoundedBoxGeometry(33, 17, .8, 4, .3), mat('#05080e', { roughness: .4, metalness: .6 })); bez.position.set(0, 11.5, -6); s.add(bez);
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(32, 16), new THREE.MeshBasicMaterial({ map: scr, toneMapped: false })); panel.position.set(0, 11.5, -5.58); s.add(panel);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(2, 3, .6), mat('#1a2230', { metalness: .7, roughness: .3 })); leg.position.set(0, 1.5, -6); s.add(leg);
    const halo = glow('#3a86ff', 60, .18); halo.position.set(0, 11, -8); s.add(halo);
    const pl = new THREE.Mesh(new THREE.BoxGeometry(18, .5, 7), new THREE.MeshPhysicalMaterial({ color: 0x9fc3ff, roughness: .05, metalness: 0, transmission: .6, transparent: true, opacity: .55 })); pl.position.set(0, .25, 6); s.add(pl);
    const BAR = D.map((v, k) => { const g2 = new THREE.Mesh(new RoundedBoxGeometry(2.2, 1, 2.2, 3, .2), new THREE.MeshStandardMaterial({ color: col(C[k < 2 ? 0 : 1]), roughness: .3, metalness: .2, emissive: col(C[k < 2 ? 0 : 1]), emissiveIntensity: k % 2 ? .35 : .12, transparent: true, opacity: k % 2 ? 1 : .7 }));
      g2.position.set(-6.3 + k * 3.6 + (k > 1 ? 1.2 : 0), .5, 6); g2.scale.y = .01; g2.castShadow = true; s.add(g2); return { m: g2, h: 0, H: 9 * v / Math.max(...D) }; });
    const vl = sc.data.map((d, k) => { const L2 = lab(`<b>${esc(f1(d[1], d[1] < 1 ? 2 : 1))}</b>`, () => BAR[k].m.position.clone().setY(.6 + BAR[k].h + .6), 'val'); L2.a = 0; return L2; });
    const nl = sc.data.map((d, k) => { const L2 = lab(esc(tx(d[0])), new THREE.Vector3(BAR[k].m.position.x, .1, 9.9), 'bn'); L2.a = .7; return L2; });
    function go(i, dur = 1300) { const st = sc.st[i] || {}, on = onB(sc, i), T2 = { y0: on.has(0) ? 1 : 0, y1: on.has(1) ? 1 : 0, an: st.an ? 1 : 0, sh: st.share ? 1 : 0 }, F = Object.assign({}, P);
      tween(Math.max(1, dur ? 1500 : 1), k => { for (const q in T2) P[q] = F[q] + (T2[q] - F[q]) * ease(k); redraw(); });
      BAR.forEach((b, k) => { const want = on.has(k) ? b.H : 0, h0 = b.h; tween(1400, q => { b.h = h0 + (want - h0) * ease(q); b.m.scale.y = Math.max(.01, b.h); b.m.position.y = .5 + b.h / 2; vl[k].a = b.h > .05 ? 1 : 0; }, k * 120); });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(0, 13, 34), new THREE.Vector3(0, 8, 0), dur); }
    redraw();
    // the 2D view is the same board
    const flat = i => { const c2 = document.createElement('canvas'); c2.width = 1600; c2.height = 800; const keep = P, st = sc.st[i] || {}, on = onB(sc, i); P = { y0: on.has(0) ? 1 : 0, y1: on.has(1) ? 1 : 0, an: st.an ? 1 : 0, sh: st.share ? 1 : 0 }; board(c2.getContext('2d'), 1600, 800); P = keep;
      return { html: `<svg class="dash" viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;background:#0d1626"><image href="${c2.toDataURL('image/png')}" x="0" y="0" width="1600" height="800"/></svg>` }; };
    return barsOut(s, go, t => { halo.material.opacity = .16 + Math.sin(t * 1.3) * .04; }, sc, { min: 10, far: 300, flat });
  };

  // ------------------------------------------------------------------------------------------- chart: a climb to the summit (a ranking)
  // lower is better: first place is the summit; each value is a camp on the path and the flag climbs to it
  STY.bars.rank = sc => {
    // a real mountain: the higher the camp, the better the rank (1 is the summit). A climber walks the trail from camp to camp and the camera follows.
    const s = stage('#dbe6ee', 220, 700); s.background = skyTex('#4f8fd0', '#e9eef0', '#a9c9e6'); const sun = s.userData.sun; sun.position.set(-40, 70, 50); sun.intensity = 2.6;
    const sc2 = sun.shadow.camera; sc2.left = -70; sc2.right = 70; sc2.top = 70; sc2.bottom = -70; sc2.far = 260; sc2.updateProjectionMatrix();
    ridges(s, 'valley', '#e3ebef');
    const vals = sc.data.map(d => d[1]), lo = 1, hi = Math.ceil((Math.max(...vals) + 30) / 10) * 10, MH = 34, RR = 30;
    const hOf = r => MH * (1 - (r - lo) / (hi - lo));
    const nz = (x, z) => Math.sin(x * .21 + Math.sin(z * .13) * 1.7) * Math.cos(z * .19 - x * .07) + Math.sin(x * .53 - z * .41) * .35 + Math.sin(x * 1.1 + z * .9) * .12;
    const H = (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x), ridge = 1 + Math.abs(Math.sin(a * 2.5 + 1)) * .18 - .09; let h = MH * Math.exp(-Math.pow(d / (RR * ridge), 1.7));
      h += nz(x, z) * (1.2 + h * .06) + Math.exp(-Math.pow(Math.hypot(x + 34, z + 26) / 16, 2)) * 13 + Math.exp(-Math.pow(Math.hypot(x - 38, z + 30) / 14, 2)) * 10;   // two lower peaks behind
      return h; };
    const tg = new THREE.PlaneGeometry(260, 260, 220, 220); tg.rotateX(-PI / 2); const pa = tg.attributes.position, cl = [];
    for (let j = 0; j < pa.count; j++) { const x = pa.getX(j), z = pa.getZ(j), h = H(x, z); pa.setY(j, h); }
    tg.computeVertexNormals(); const nr = tg.attributes.normal;
    for (let j = 0; j < pa.count; j++) { const h = pa.getY(j), slope = 1 - nr.getY(j), n2 = clamp(.5 + nz(pa.getX(j) * 3, pa.getZ(j) * 3) * .3, 0, 1);
      let c = col('#6f9a45').lerp(col('#a3b56a'), n2);   // meadow
      c.lerp(col('#6b6255').lerp(col('#8a8276'), n2), clamp((h - 9) / 9 + slope * 1.8, 0, 1));   // rock above the meadow and on steep ground
      c.lerp(col('#f4f7fa'), clamp((h - MH * .7) / 5 - slope * .8, 0, 1));   // snow on the top, not on cliffs
      cl.push(c.r, c.g, c.b); }
    tg.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3));
    const mtn = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, map: groundDetail('grass') })); mtn.castShadow = mtn.receiveShadow = true; s.add(mtn);
    // the trail: winds round the mountain, each turn higher; found where the slope has the wanted height
    const dAt = (y, a) => { let l = 0, r = 120; for (let k = 0; k < 30; k++) { const m = (l + r) / 2; if (H(Math.cos(a) * m, Math.sin(a) * m) > y) l = m; else r = m; } return l; };
    const pts = []; for (let k = 0; k <= 320; k++) { const t = k / 320, y = MH * t * .985, a = PI * .3 + t * PI * 2.6, d = dAt(y, a) + .6; const x = Math.cos(a) * d, z = Math.sin(a) * d; pts.push(new THREE.Vector3(x, H(x, z) + .45, z)); }
    const trail = new THREE.CatmullRomCurve3(pts), tr = new THREE.Mesh(ribbon(trail, 1.5, 640), new THREE.MeshStandardMaterial({ color: 0x8a6a44, roughness: 1, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 })); tr.receiveShadow = true; s.add(tr);
    const tAt = y => clamp(y / (MH * .985), 0, 1), atRank = r => trail.getPointAt(tAt(hOf(r)));
    // pines on the lower slopes, rocks higher up
    { const n = 420, cone = shadeY(mergeG([[new THREE.ConeGeometry(1.3, 3.2, 8), 0, 3.0, 0], [new THREE.ConeGeometry(1.0, 2.6, 8), 0, 4.4, 0], [new THREE.ConeGeometry(.65, 2, 8), 0, 5.6, 0]]), .5), trunk = new THREE.CylinderGeometry(.15, .25, 2, 6); trunk.translate(0, 1, 0);
      const cm = new THREE.InstancedMesh(cone, new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: .9 }), n), tm = new THREE.InstancedMesh(trunk, mat('#5a4330'), n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), c = new THREE.Color(); let k = 0;
      for (let t = 0; t < 6000 && k < n; t++) { const x = (Math.random() - .5) * 230, z = (Math.random() - .5) * 230, h = H(x, z); if (h > 13 || h < -1 || pts.some(p => Math.abs(p.x - x) + Math.abs(p.z - z) < 3)) continue; const sz = .7 + Math.random() * .7;
        M.compose(new THREE.Vector3(x, h - .1, z), Q.setFromEuler(new THREE.Euler(0, Math.random() * 6, 0)), new THREE.Vector3(sz, sz * (1 + Math.random() * .4), sz)); cm.setMatrixAt(k, M); tm.setMatrixAt(k, M); cm.setColorAt(k, c.set('#2f5f34').offsetHSL((Math.random() - .5) * .04, 0, (Math.random() - .5) * .1)); k++; }
      cm.count = tm.count = k; [cm, tm].forEach(m => { m.castShadow = true; s.add(m); }); }
    // clouds drifting round the mountain
    const cT = canvasTex(128, 64, (g, w, h) => { for (let k = 0; k < 9; k++) { const x = 20 + Math.random() * 88, y = 24 + Math.random() * 16, r = 14 + Math.random() * 14, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } });
    const clouds = Array.from({ length: 7 }, (_, k) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cT, transparent: true, opacity: .6, depthWrite: false })); sp.scale.set(18, 8, 1); s.add(sp); return { sp, a: k / 7 * PI * 2, r: 70 + (k % 3) * 12, y: MH * .9 + (k % 4) * 3 }; });
    // the camps: an A-frame tent and a pennant at each rank; the summit flag at rank 1
    const tentG = (() => { const g = new THREE.SphereGeometry(1.25, 18, 8, 0, PI * 2, 0, PI / 2); g.scale(1.25, .85, 1); return g; })(), fireG = mergeG([[new THREE.CylinderGeometry(.06, .06, .9, 5), 0, .1, 0, 0, 0, PI / 2], [new THREE.CylinderGeometry(.06, .06, .9, 5), 0, .1, 0, PI / 2, 0, 0]]);
    const flames = [];
    const C = sc.data.map((d, k) => { const p = atRank(d[1]), g = new THREE.Group(); g.position.copy(p); g.position.y = H(p.x, p.z); s.add(g); const c = col(PAL[k % PAL.length]), out = new THREE.Vector3(p.x, 0, p.z).normalize();
      const tent = new THREE.Mesh(tentG, new THREE.MeshStandardMaterial({ color: c, roughness: .7, emissive: c, emissiveIntensity: 0 })); tent.position.copy(out.clone().multiplyScalar(1.6)); tent.rotation.y = Math.atan2(out.x, out.z); tent.castShadow = true; g.add(tent); const door = new THREE.Mesh(new THREE.CircleGeometry(.45, 12, 0, PI), mat('#2a2018')); door.position.copy(tent.position).add(out.clone().multiplyScalar(-1.5)); door.position.y = .02; door.rotation.y = Math.atan2(-out.x, -out.z); g.add(door); const fire = new THREE.Mesh(fireG, mat('#5a3c22')); fire.position.copy(out.clone().multiplyScalar(-1.2)).add(new THREE.Vector3(1.6, 0, 0)); g.add(fire); const fl2 = new THREE.Mesh(new THREE.ConeGeometry(.22, .6, 7), new THREE.MeshBasicMaterial({ color: 0xffa62b })); fl2.position.copy(fire.position).add(new THREE.Vector3(0, .4, 0)); g.add(fl2); flames.push(fl2);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 3.2, 6), mat('#555')); pole.position.set(out.x * -.4 + .8, 1.6, out.z * -.4); g.add(pole);
      const pen = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .8, 8, 2), new THREE.MeshStandardMaterial({ map: canvasTex(128, 72, FLAGS.uz), side: THREE.DoubleSide })); pen.position.set(out.x * -.4 + .8 + .7, 2.8, out.z * -.4); g.add(pen); pen.userData.p0 = pen.geometry.attributes.position.array.slice();
      g.scale.setScalar(.001); return { g, tent, pen, p, on: false }; });
    const Ls = barLabels(sc, k => C[k].p.clone().add(new THREE.Vector3(0, 4.2, 0)), k => C[k].p.clone().add(new THREE.Vector3(0, -.6, 0)));
    unitLab(sc, new THREE.Vector3(0, MH + 7, 0));
    const top = new THREE.Group(); top.position.set(0, H(0, 0), 0); s.add(top); const fp = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 4, 6), mat('#555')); fp.position.y = 2; top.add(fp);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.3, 10, 3), new THREE.MeshStandardMaterial({ color: 0xffd23f, side: THREE.DoubleSide, emissive: 0xffb000, emissiveIntensity: .3 })); fl.position.set(1.1, 3.4, 0); top.add(fl); fl.userData.p0 = fl.geometry.attributes.position.array.slice();
    lab('<b>1</b>', new THREE.Vector3(0, H(0, 0) + 6, 0), 'val');
    // the climber: jacket, backpack, head, legs that walk, a trekking pole
    const climber = new THREE.Group(); s.add(climber);
    const jk = mat('#d1495b', { roughness: .7 }), body = new THREE.Mesh(new THREE.CapsuleGeometry(.32, .6, 4, 10), jk); body.position.y = 1.25; climber.add(body);
    const pack = new THREE.Mesh(new RoundedBoxGeometry(.55, .7, .35, 2, .08), mat('#2f5d8a')); pack.position.set(0, 1.35, -.33); climber.add(pack);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(.24, 14, 10), mat('#e0b48c')); hd.position.y = 1.92; climber.add(hd); const hat = new THREE.Mesh(new THREE.SphereGeometry(.26, 14, 8, 0, PI * 2, 0, PI / 2), mat('#f2c14e')); hat.position.y = 1.95; climber.add(hat);
    const legs = [-1, 1].map(sd => { const l = new THREE.Group(); l.position.set(sd * .14, .85, 0); const m = new THREE.Mesh(new THREE.CylinderGeometry(.1, .09, .85, 8), mat('#3a3f4a')); m.position.y = -.42; m.castShadow = true; l.add(m); climber.add(l); return l; });
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.5, 5), mat('#999')); stick.position.set(.38, .8, .2); stick.rotation.x = .25; climber.add(stick);
    climber.traverse(m => { if (m.isMesh) m.castShadow = true; });
    let u = 0, walking = false;
    const place = q => { const p = trail.getPointAt(q), d = trail.getTangentAt(Math.min(.999, q + .001)); climber.position.copy(p); climber.position.y = H(p.x, p.z); climber.rotation.y = Math.atan2(d.x, d.z); };
    const camFor = p => { const out = new THREE.Vector3(p.x, 0, p.z).normalize(); return [p.clone().add(out.multiplyScalar(42)).add(new THREE.Vector3(0, 17, 0)), new THREE.Vector3(p.x * .5, p.y + 2, p.z * .5)]; };
    place(0);
    function go(i, dur = 1600) { const on = onB(sc, i); let last = -1;
      C.forEach((c, k) => { const want = on.has(k); if (want) last = k; if (want === c.on) return; c.on = want; tween(1100, q => { c.g.scale.setScalar(Math.max(.001, want ? q : 1 - q)); Ls[k].Lv.a = want ? q : 1 - q; Ls[k].Ln.a = want ? .5 + .5 * q : 1 - .5 * q; }, want ? 1800 : 0); });
      C.forEach((c, k) => { c.tent.material.emissiveIntensity = k === last ? .35 : 0; });
      const a = u, b = last >= 0 ? tAt(hOf(sc.data[last][1])) : 0, T = dur ? Math.max(2200, Math.abs(b - a) * 9000) : 1;
      const c0 = cam.position.clone(), t0 = ctl.target.clone();
      walking = a !== b; tween(T, (e, raw) => { const k = raw < .5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2; u = a + (b - a) * k; place(u);
        const [cp, ct] = camFor(climber.position), w = Math.min(1, raw * 3); cam.position.lerpVectors(c0, cp, w); ctl.target.lerpVectors(t0, ct, w); }, 0, () => { walking = false; });
    }
    function tick(t) { fl.rotation.y = Math.sin(t * 2) * .2;
      [fl, ...C.map(c => c.pen)].forEach(m => { const g = m.geometry.attributes.position, p0 = m.userData.p0; for (let j = 0; j < g.count; j++) { const x = p0[j * 3] + .7; g.array[j * 3 + 2] = Math.sin(x * 4 - t * 6) * .08 * x; } g.needsUpdate = true; });
      legs.forEach((l, k) => { l.rotation.x = walking ? Math.sin(t * 9 + k * PI) * .55 : 0; }); stick.rotation.x = walking ? .25 + Math.sin(t * 9) * .3 : .25;
      flames.forEach((f, k) => { f.scale.set(1, .8 + Math.sin(t * 13 + k) * .25, 1); });
      clouds.forEach(c => { c.a += .0006; c.sp.position.set(Math.cos(c.a) * c.r, c.y, Math.sin(c.a) * c.r); }); }
    return barsOut(s, go, tick, sc, { min: 6, far: 700 });
  };

  // =============================================================================================== MAP: Uzbekistan in wood
  // owner, 2026-12-23 (photos of a backlit wooden map and a political map): each region is its own piece of wood, cut along its
  // border and lit from below, so light leaks through the seams; a step lifts its regions, their light turns to their own colour
  // and a spark runs round their border. Steps can show the republic of another year: st.show lists the pieces that were the
  // republic then (plus 'TJK' for 1924-29), st.cap puts its capital. look 'pop' is the bright political map, 'wood' the wooden one.
  STY.map = {};
  function uzBoard(sc, look) {
    const pop = look === 'pop', S = 2, K = Math.cos(41 * PI / 180), C0 = [64.5, 41.2];
    const X = lon => (lon - C0[0]) * K * S, Z = lat => -(lat - C0[1]) * S, W3 = (lon, lat, y = 0) => new THREE.Vector3(X(lon), y, Z(lat));
    const s = stage(pop ? '#bfe1f2' : '#e9dcc6', 0, 0); s.fog = null;   // owner 2026-12-23: the dark board was too dark; a light workshop now
    s.background = pop ? skyTex('#d9eef8', '#9fcde6') : skyTex('#fbf3e6', '#d9c2a0'); if (!pop) dim(s, .9, 1.55); else dim(s, .75, 1.6);
    const lang = { uz: 0, ru: 1, en: 2 }[o.lang()] || 0, nm = id => { const n = sc.names && sc.names[id]; return n ? tx(n) : (UZN[id] ? tx(UZN[id]) : id); };
    // the board: neighbours engraved on it (dark wood) or painted (pale)
    const B = { l0: 51.5, l1: 77.5, a0: 34.2, a1: 48.2 }, BW = X(B.l1) - X(B.l0), BH = Z(B.a0) - Z(B.a1);
    const boardT = canvasTex(2048, Math.round(2048 * BH / BW), (g, w, h) => {
      const cx = lon => (lon - B.l0) / (B.l1 - B.l0) * w, cy = lat => (B.a1 - lat) / (B.a1 - B.a0) * h;
      if (pop) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#a8d5ec'); gr.addColorStop(1, '#86c1e0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
      else { g.drawImage(woodTex('#6b4a2e', '#4a3220').userData.c, 0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, 0, w, h); }
      for (const c of GEO.ca) { if (c.id === 'UZB') continue; g.beginPath(); c.r.forEach(r => { g.moveTo(cx(r[0][0]), cy(r[0][1])); r.forEach(p => g.lineTo(cx(p[0]), cy(p[1]))); g.closePath(); });
        g.fillStyle = pop ? ({ KAZ: '#fbe7a1', KGZ: '#cfe8c2', TJK: '#f7d3da', TKM: '#ddd3f2', AFG: '#f6dcc0', IRN: '#d7ecf0', CHN: '#f3d6c6', RUS: '#e3e8d0' }[c.id] || '#e9eef1') : 'rgba(150,110,70,.35)'; g.fill(); g.strokeStyle = pop ? '#9aa5ad' : 'rgba(255,200,130,.25)'; g.lineWidth = 3; g.stroke(); }
      g.strokeStyle = pop ? 'rgba(80,140,190,.6)' : 'rgba(120,170,230,.35)'; g.lineCap = 'round';
      for (const k in GEO.rivers) { g.lineWidth = ['amu', 'syr'].includes(k) ? 6 : 3; for (const ln of GEO.rivers[k]) { g.beginPath(); ln.forEach((p, i) => i ? g.lineTo(cx(p[0]), cy(p[1])) : g.moveTo(cx(p[0]), cy(p[1]))); g.stroke(); } }
      g.fillStyle = pop ? '#7fbde0' : 'rgba(60,110,170,.45)'; for (const lk of GEO.lakes) { g.beginPath(); lk.r.forEach((p, i) => i ? g.lineTo(cx(p[0]), cy(p[1])) : g.moveTo(cx(p[0]), cy(p[1]))); g.fill(); }
      // the neighbours' names, cut into the board
      g.textAlign = 'center'; g.font = `700 ${Math.round(w * .022)}px ${pop ? FONT : SERIF}`; g.fillStyle = pop ? 'rgba(60,70,80,.55)' : 'rgba(255,215,160,.35)';
      [['KAZ', 66, 46.4], ['KGZ', 74.8, 41.6], ['TJK', 70.6, 38.4], ['TKM', 59.2, 39.2], ['AFG', 66.5, 35.6]].forEach(([id, lo, la]) => g.fillText((UZN[id] ? tx(UZN[id]) : id).toUpperCase(), cx(lo), cy(la)));
    });
    const board = new THREE.Mesh(new RoundedBoxGeometry(BW + 1.2, .6, BH + 1.2, 3, .25), [0, 1, 2, 3, 4, 5].map(k => k === 2 ? new THREE.MeshStandardMaterial({ map: boardT, roughness: .7 }) : mat(pop ? '#e7e2d6' : '#5a3d26', { roughness: .6 })));
    board.position.set(X((B.l0 + B.l1) / 2), -.3, Z((B.a0 + B.a1) / 2)); board.receiveShadow = true; s.add(board);
    // the pieces
    const TONES = pop ? ['#f6bd60', '#84a59d', '#f28482', '#90be6d', '#f9c74f', '#577590', '#e76f51', '#43aa8b', '#bc6c25', '#7b9acc', '#f4a261', '#b5838d', '#2a9d8f', '#e9c46a', '#9d4edd']
      : ['#d9a66b', '#c48c55', '#e3b47c', '#b98352', '#d19c63', '#e8bf8c', '#c0905c', '#dcaa70', '#c99560', '#edc896', '#bd8a58', '#d7a46c', '#c79563', '#e6bb84', '#d2a271'];   // light woods (owner: too dark)
    const LED = ['#ffb347', '#6fd3ff', '#ff6b8b', '#9dff7a', '#ffd166', '#7c9cff', '#ff8a3d', '#3dffc8', '#f7a1ff', '#ffe066', '#66e0ff', '#ff9f68', '#b4ff66', '#ff7aa8', '#8affd6'];
    const grain = woodTex('#a8743f', '#5a3a1e'); grain.wrapS = grain.wrapT = THREE.RepeatWrapping; grain.repeat.set(.09, .09);
    const IDS = GEO.uzr.map(c => c.id).concat(['TJK']), PC = {};
    IDS.forEach((id, k) => {
      const c = id === 'TJK' ? GEO.ca.find(x => x.id === 'TJK') : GEO.uzr.find(x => x.id === id); if (!c) return;
      const shapes = []; let big = [];
      c.r.forEach(r => { if (r.length < 3) return; if (r.length > big.length) big = r; const sh = new THREE.Shape(); r.forEach((p, i) => { const x = X(p[0]), y = -Z(p[1]); i ? sh.lineTo(x, y) : sh.moveTo(x, y); }); shapes.push(sh); });
      const tall = id === 'UZ-TK' ? .95 : .55, geo = new THREE.ExtrudeGeometry(shapes, { depth: tall, bevelEnabled: true, bevelThickness: .05, bevelSize: .04, bevelSegments: 2, curveSegments: 1 }); geo.rotateX(-PI / 2);
      geo.computeBoundingBox(); const bb = geo.boundingBox, cxm = (bb.min.x + bb.max.x) / 2, czm = (bb.min.z + bb.max.z) / 2;
      const sh = id === 'UZ-TK' ? .9 : .975; geo.translate(-cxm, 0, -czm); geo.scale(sh, 1, sh); geo.translate(cxm, 0, czm);
      const m = pop ? new THREE.MeshStandardMaterial({ color: col(TONES[k % TONES.length]), roughness: .45, emissive: 0x000000 })
        : new THREE.MeshStandardMaterial({ map: grain, color: col(TONES[k % TONES.length]), roughness: .5, emissive: 0x000000 });
      const mesh = new THREE.Mesh(geo, m); mesh.castShadow = mesh.receiveShadow = true; s.add(mesh);
      // the light under it, seen through the seams
      const ug = new THREE.Mesh(new THREE.ShapeGeometry(shapes), new THREE.MeshBasicMaterial({ color: col('#2a1a08'), transparent: true, opacity: 1 })); ug.geometry.rotateX(-PI / 2); ug.position.y = .02; s.add(ug);
      const at = c.lx != null ? [c.lx, c.ly] : id === 'TJK' ? [70.6, 38.7] : (() => { let x = 0, y = 0; big.forEach(p => { x += p[0]; y += p[1]; }); return [x / big.length, y / big.length]; })();
      const path = big.map(p => W3(p[0], p[1])), L = lab(`<b>${esc(nm(id))}</b>`, W3(at[0], at[1], 1.4), 'rg'); L.a = 0;
      PC[id] = { mesh, ug, m, at, path, L, led: LED[k % LED.length], y: 0, on: false, gone: id === 'TJK', base: m.color.clone() };
      if (id === 'TJK') { mesh.visible = ug.visible = false; }
    });
    // sparks that run round the borders of the lit regions
    const sparks = Array.from({ length: 4 }, () => { const g2 = glow('#ffffff', 1.1, .95); g2.visible = false; s.add(g2); return { g: g2, p: null, ph: Math.random() }; });
    // the capital: a gold star on a pin
    const starSh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .22 : .5, a = PI / 2 + i * PI / 5; i ? starSh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : starSh.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    const star = new THREE.Mesh(new THREE.ExtrudeGeometry(starSh, { depth: .12, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: 0xffd34d, metalness: .8, roughness: .25, emissive: 0x664400 })); star.visible = false; s.add(star);
    const capL = lab('', new THREE.Vector3(), 'rg cap'); capL.a = 0;
    // Tashkent: gold rings that spread round the lifted city (owner 2026-12-23: no tower, no beam)
    const TK = W3(69.28, 41.31);
    const rings = [0, 1, 2].map(() => { const r = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 48), new THREE.MeshBasicMaterial({ color: 0xffd34d, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); r.rotation.x = -PI / 2; r.position.copy(TK).add(new THREE.Vector3(0, 1.05, 0)); s.add(r); return r; });
    const GL = lab('', new THREE.Vector3(), 'rg grp'); GL.a = 0;   // a group's name (Farg'ona vodiysi, ...)
    let cur = -1, tkOn = 0, live = [], pinsNow = [];
    const pinMesh = () => { const g = new THREE.Group(), h = new THREE.Mesh(new THREE.SphereGeometry(.28, 16, 12), mat('#e63946', { roughness: .3, emissive: 0x440000 })), n = new THREE.Mesh(new THREE.ConeGeometry(.12, .9, 10), mat('#e63946')); h.position.y = 1; n.rotation.x = PI; n.position.y = .45; g.add(h, n); g.traverse(m => { m.castShadow = true; }); return g; };
    function go(i, dur = 1500) {
      const st = Object.assign({}, sc.st[i] || {}), d = dur ? 1 : 0; cur = i;
      // steps written for the older map: hi colours regions ('*' = all), pins mark places
      if (!st.lift && st.hi) { st.lift = Object.keys(st.hi).filter(k => k !== '*'); if (st.hi['*']) st.all = true; }
      const show = st.show ? new Set(st.show) : null, lift = new Set(st.lift || (st.seq ? [].concat(st.seq) : []));
      pinsNow.forEach(q => { s.remove(q.m); q.L.a = 0; q.L.on = false; }); pinsNow = (st.pins || []).map(([lo, la, n2]) => { const m = pinMesh(); m.position.copy(W3(lo, la, 1)); s.add(m); const L = lab(`📍 ${esc(tx(n2))}`, W3(lo, la, 2.2), 'pin'); return { m, L }; });
      Object.entries(PC).forEach(([id, p]) => {
        const inn = show ? show.has(id) : id !== 'TJK', up = lift.has(id) || (st.all && inn);
        const y0 = p.y, y1 = !inn ? -1.2 : up ? (id === 'UZ-TK' && st.city ? .9 : .45) : 0, c0 = p.m.emissive.clone(), lc = col(p.led), wantE = up && !st.all ? lc.clone().multiplyScalar(pop ? .1 : .07) : new THREE.Color(0);
        const g0 = p.ug.material.color.clone(), g1 = !inn ? col('#000000') : up ? lc : col(pop ? '#ffffff' : (st.all ? p.led : '#3a2a10')).multiplyScalar(st.all && !up ? .45 : 1);
        if (inn) { p.mesh.visible = p.ug.visible = true; }
        // a step about some regions lights only them: every other region goes dark (owner 2026-12-24: "highlight the chosen region and
        // turn off the others"); a step about the whole country keeps them all lit
        const dimC = lift.size && inn && !lift.has(id) ? p.base.clone().multiplyScalar(.28) : p.base, cc0 = p.m.color.clone();
        tween(d ? 1100 : 1, k => { p.y = y0 + (y1 - y0) * k; p.mesh.position.y = p.y; p.m.emissive.lerpColors(c0, wantE, k); p.m.color.lerpColors(cc0, dimC, k); p.ug.material.color.lerpColors(g0, g1, k); p.ug.material.opacity = inn ? 1 : 1 - k; }, d ? (st.seqd ? [...lift].indexOf(id) * 250 : 0) : 0,
          () => { if (!inn) { p.mesh.visible = p.ug.visible = false; } });
        p.L.a = (lift.has(id) && !st.nolab) || (st.allnames && inn && id !== 'UZ-TK') ? 1 : 0; p.L.p = W3(p.at[0], p.at[1], 1.4 + (up ? .5 : 0)); p.L.e.classList.toggle('on', up);
      });
      live = [...lift].filter(id => PC[id]).slice(0, 4); sparks.forEach((sp, k) => { sp.p = live[k] ? PC[live[k]] : null; sp.g.visible = !!sp.p; if (sp.p) sp.g.material.color = col(sp.p.led); });
      // the capital of that year
      if (st.cap) { const [lo, la, n2] = st.cap; star.visible = true; const to = W3(lo, la, 1.8); if (d && capL.a) { const fr = star.position.clone(); tween(1200, k => { star.position.lerpVectors(fr, to, k); star.position.y = to.y + Math.sin(k * PI) * 2; }); } else star.position.copy(to);
        capL.e.innerHTML = `⭐ ${esc(tx(n2))}`; capL.p = () => star.position.clone().add(new THREE.Vector3(0, .9, 0)); capL.a = 1; } else { star.visible = false; capL.a = 0; }
      if (st.grp) { GL.e.innerHTML = esc(tx(st.grp[2])); GL.p = W3(st.grp[0], st.grp[1], 2); GL.a = 1; } else GL.a = 0;
      // Tashkent's reveal
      const tw0 = tkOn, tw1 = st.city ? 1 : 0; if (tw0 !== tw1) tween(d ? 1400 : 1, k => { tkOn = tw0 + (tw1 - tw0) * k; });
      // the camera: the whole country, or the step's focus (lon, lat, zoom)
      const f = st.focus || [64.5, 40.8, 1], tg = W3(f[0], f[1]), dist = 25 / Math.pow(f[2] || 1, pop ? .45 : .7);
      camAt(tg.clone().add(new THREE.Vector3(0, dist * .9, dist * .45)), tg, dur ? 1500 : 0);
    }
    function tick(t) {
      sparks.forEach((sp, k) => { if (!sp.p) return; const P2 = sp.p.path, n2 = P2.length; if (n2 < 2) return; const q = ((t * .12 + k * .25 + sp.ph) % 1) * n2, a = Math.floor(q), b = (a + 1) % n2, f = q - a;
        sp.g.position.lerpVectors(P2[a], P2[b], f); sp.g.position.y = sp.p.y + .7; sp.g.scale.setScalar(1 + Math.sin(t * 9) * .15); });
      if (star.visible) star.rotation.y = t * 1.2;
      if (tkOn > .01) rings.forEach((r, k) => { const q = (t * .45 + k / 3) % 1; r.scale.setScalar(.3 + q * 2.6); r.material.opacity = (1 - q) * .8 * tkOn; }); else rings.forEach(r => { r.material.opacity = 0; });
    }
    star.rotation.x = -PI / 2;
    return { s, go, tick, n: sc.st.length, min: 6, far: 220, dark: !pop };
  }
  // ------------------------------------------------------------------------------------------- not a map: a square of banners
  // The owner (2026-12-23): too many maps in Globallashuv. Here each country of the scene is a tall banner on a pole round a sunny
  // stone square, west on the left and east on the right; a step raises its countries' banners in their colours, its arcs fly as
  // glowing comets from banner to banner, its pins are lit stones with the city's name in front of their country.
  function geoPt(id) { const c = (o.geo.world || []).find(q => q.id === id); return c ? [c.lx, c.ly] : null; }
  STY.map.plaza = sc => {
    const s = stage('#dfeaf2', 0, 0); s.fog = null; s.background = skyTex('#6fa9dd', '#eef3f6', '#c5dcee'); s.environment = envMap();
    const ids = [...new Set(sc.st.flatMap(st => Object.keys(st.hi || {})))].filter(geoPt).sort((a, b) => geoPt(a)[0] - geoPt(b)[0]), n = ids.length;
    const R = Math.max(16, n * 3.2), A0 = -PI * .8, A1 = -PI * .2, posOf = k => { const a = n > 1 ? A0 + (A1 - A0) * k / (n - 1) : -PI / 2; return new THREE.Vector3(Math.cos(a) * R, 0, Math.sin(a) * R * .75 + R * .35); };
    const nm = id => UZN[id] ? tx(UZN[id]) : id;
    // the square: pale stone in rings, a low border, oaks round it
    const flT = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#e8e1d3'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,105,85,.35)'; g.lineWidth = 3; for (let r = 40; r < w * .72; r += 46) { g.beginPath(); g.arc(w / 2, h / 2, r, 0, 6.283); g.stroke(); }
      for (let a = 0; a < 48; a++) { g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 + Math.cos(a * PI / 24) * w, h / 2 + Math.sin(a * PI / 24) * w); g.stroke(); }
      for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '255,255,255' : '90,80,60'},${Math.random() * .06})`; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); } });
    const fl = new THREE.Mesh(new THREE.CircleGeometry(R * 1.6, 96), new THREE.MeshStandardMaterial({ map: flT, roughness: .8 })); fl.rotation.x = -PI / 2; fl.receiveShadow = true; s.add(fl);
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshStandardMaterial({ map: (() => { const t = grain(512, 512, '#6f9a45', ['#5d8a3a', '#86ad55', '#4f7a32'], 2600, 5); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(30, 30); return t; })(), roughness: 1 })); gr.rotation.x = -PI / 2; gr.position.y = -.02; s.add(gr);
    { const pts = []; for (let k = 0; k < 18; k++) { const a = PI * 1.02 + k / 17 * PI * .96; pts.push([Math.cos(a) * R * 1.7, Math.sin(a) * R * 1.3 - R * .1]); } trees(s, pts, R / 12); }
    // the banners
    const B = ids.map((id, k) => { const p = posOf(k), g = new THREE.Group(); g.position.copy(p); g.lookAt(0, 0, R * 2.2); s.add(g);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.13, .16, 13, 12), mat('#cfd3d8', { metalness: .8, roughness: .25 })); pole.position.y = 6.5; pole.castShadow = true; g.add(pole);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(.3, 16, 12), mat('#d9b44a', { metalness: .8, roughness: .3 })); ball.position.y = 13.1; g.add(ball);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1.1, .5, 20), mat('#cbbfa8', { roughness: .7 })); base.position.y = .25; g.add(base);
      const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
      const geo = new THREE.PlaneGeometry(2.8, 5.6, 10, 20), cloth = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: .75 })); cloth.castShadow = true; g.add(cloth);
      const p0 = geo.attributes.position.array.slice();
      const paint = c => { const q = cv.getContext('2d'), gg = q.createLinearGradient(0, 0, 0, 512); gg.addColorStop(0, c); gg.addColorStop(1, '#' + col(c).multiplyScalar(.72).getHexString()); q.fillStyle = gg; q.fillRect(0, 0, 256, 512);
        q.fillStyle = 'rgba(255,255,255,.9)'; q.fillRect(0, 20, 256, 6); q.fillRect(0, 486, 256, 6); q.save(); q.translate(128, 256); q.rotate(-PI / 2); q.fillStyle = '#fff'; q.textAlign = 'center'; q.textBaseline = 'middle'; fit(q, nm(id), 440, 96, 900); q.fillText(nm(id), 0, 0); q.restore(); t.needsUpdate = true; };
      paint('#9aa3ad'); const L = lab(`<b>${esc(nm(id))}</b>`, p.clone().add(new THREE.Vector3(0, 14.6, 0)), 'nd'); L.a = .35;
      return { id, g, p, cloth, geo, p0, paint, L, h: .35, c: '#9aa3ad', ph: k * .7 }; });
    // comets for the arcs, stones for the pins
    const nearest = (lo, la) => { let best = null, bd = 1e9; B.forEach(b => { const q = geoPt(b.id), d = (q[0] - lo) ** 2 + (q[1] - la) ** 2; if (d < bd) { bd = d; best = b; } }); return best; };
    let comets = [], stones = [];
    const top = b => b.p.clone().add(new THREE.Vector3(0, 4 + b.h * 7.5, 0));
    function go(i, dur = 1400) { const st = sc.st[i] || {}, hi = st.hi || {}, d = dur ? 1 : 0, order = Object.keys(hi);
      B.forEach(b => { const on = b.id in hi, h0 = b.h, h1 = on ? 1 : .35, c1 = on ? hi[b.id] : '#9aa3ad'; if (c1 !== b.c) { b.c = c1; b.paint(c1); } b.L.a = on ? 1 : .35; b.L.e.classList.toggle('on', on);
        tween(d ? 1300 : 1, k => { b.h = h0 + (h1 - h0) * k; }, d && on && st.seq ? order.indexOf(b.id) * 260 : 0); });
      comets.forEach(c => { s.remove(c.m); s.remove(c.tr); }); comets = (st.arcs || []).map(([a, b2, c2, d2], k) => { const fA = nearest(a, b2), fB = nearest(c2, d2); if (!fA || !fB || fA === fB) return null;
        const m = glow(hi[fB.id] || '#ffd166', 2.4, .95); s.add(m); const tr = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([top(fA), top(fA).lerp(top(fB), .5).add(new THREE.Vector3(0, 6, 4)), top(fB)]), 60, .08, 6), new THREE.MeshBasicMaterial({ color: col(hi[fB.id] || '#ffd166'), transparent: true, opacity: .5 })); s.add(tr);
        return { m, tr, A: fA, B: fB, ph: k * .3 }; }).filter(Boolean);
      stones.forEach(q => { s.remove(q.m); q.L.a = 0; }); stones = (st.pins || []).map(([lo, la, n2], k) => { const b = nearest(lo, la), p = b ? b.p.clone().multiplyScalar(.62) : new THREE.Vector3(0, 0, R * .3); p.x += (k % 2 ? 1 : -1) * Math.floor((k + 1) / 2) * 2.6;
        const m = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, .5, 24), new THREE.MeshStandardMaterial({ color: 0xf2ead8, emissive: col(b ? hi[b.id] || '#ffd166' : '#ffd166'), emissiveIntensity: .5, roughness: .4 })); m.position.copy(p).setY(.25); s.add(m);
        const L = lab(`📍 ${esc(tx(n2))}`, p.clone().setY(1.6), 'pin'); return { m, L }; });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(0, R * .55, R * 1.75), new THREE.Vector3(0, 5, R * .05), dur);
    }
    function tick(t) {
      B.forEach(b => { const a = b.geo.attributes.position; for (let v = 0; v < a.count; v++) { const x = b.p0[v * 3], y = b.p0[v * 3 + 1], f = (x + 1.4) / 2.8; a.setXYZ(v, x, y, Math.sin(t * 2.2 + x * 1.6 + y * .3 + b.ph) * .28 * f); } a.needsUpdate = true; b.cloth.position.set(1.55, 1 + b.h * 9.2, 0); });
      comets.forEach(c => { const f = (t * .35 + c.ph) % 1, a = top(c.A), b = top(c.B), m = a.clone().lerp(b, .5).add(new THREE.Vector3(0, 6, 4)); c.m.position.set((1 - f) ** 2 * a.x + 2 * (1 - f) * f * m.x + f * f * b.x, (1 - f) ** 2 * a.y + 2 * (1 - f) * f * m.y + f * f * b.y, (1 - f) ** 2 * a.z + 2 * (1 - f) * f * m.z + f * f * b.z); });
    }
    return { s, go, tick, n: sc.st.length, min: 10, far: R * 4 };
  };
  // ------------------------------------------------------------------------------------------- not a map: a railway diorama
  // The owner (2026-12-23): fewer maps. A sunny steppe where only the things of the story stand: each country of a step is a tall
  // roadside sign at its place, each pin a station with a platform, each arc a railway laid sleeper by sleeper while a real train
  // (Sketchfab, CC BY) runs it. look 'amu' adds the Amu Darya and the Friendship Bridge at Termez (1982).
  function railCar(name, len) { const g = new THREE.Group();
    model(name).then(m => { const box = new THREE.Box3().setFromObject(m), sz = box.getSize(new THREE.Vector3()), inner = new THREE.Group(); inner.add(m);
      m.scale.setScalar(len / Math.max(sz.x, sz.z)); if (sz.z > sz.x) inner.rotation.y = PI / 2;
      const b2 = new THREE.Box3().setFromObject(inner), c2 = b2.getCenter(new THREE.Vector3()); inner.position.set(-c2.x, -b2.min.y + .3, -c2.z); g.add(inner); }).catch(() => {});
    return g; }
  function railScene(sc, look) {
    const amu = look === 'amu', s = stage('#e6eef2', 0, 0); s.fog = new THREE.Fog('#cfe0ec', 900, 2600); s.background = skyTex('#4f93d4', '#e9f1f6', '#a9cbe6'); dim(s, .75, 1.7);
    const all = sc.st.flatMap(st => [...Object.keys(st.hi || {}).map(geoPt).filter(Boolean), ...(st.pins || []).map(p => [p[0], p[1]]), ...(st.arcs || []).flatMap(a => [[a[0], a[1]], [a[2], a[3]]])]);
    const lo0 = all.reduce((a, p) => a + p[0], 0) / all.length, la0 = all.reduce((a, p) => a + p[1], 0) / all.length, K = 6, CK = Math.cos(la0 * PI / 180);
    const W3 = (lo, la, y = 0) => new THREE.Vector3((lo - lo0) * K * CK, y, -(la - la0) * K);
    const SPAN = Math.max(...all.map(p => p[0])) - Math.min(...all.map(p => p[0])), SS = clamp(SPAN * K * CK / 170, 1, 3);   // signs, stations and trains grow with the scene
    const gt = grain(1024, 1024, '#8ea25a', ['#7d9a4c', '#a6ad6a', '#6f8f45', '#b5ad78', '#94a85e'], 9000, 9); gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(24, 24);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshStandardMaterial({ map: gt, roughness: 1 })); ground.rotation.x = -PI / 2; ground.receiveShadow = true; s.add(ground);
    const nm = id => UZN[id] ? tx(UZN[id]) : id;
    // far hills all round, and trees scattered on the steppe
    { const g = new THREE.CylinderGeometry(1500, 1500, 1, 240, 12, true), p = g.attributes.position, c = [];
      for (let v = 0; v < p.count; v++) { const a = Math.atan2(p.getZ(v), p.getX(v)), yy = p.getY(v) + .5, h = (60 + Math.sin(a * 7) * 40 + Math.sin(a * 19 + 1) * 22 + Math.sin(a * 41) * 9) * yy; p.setY(v, h);
        const q = new THREE.Color(h > 95 ? '#eef2f4' : h > 55 ? '#8b8f86' : '#7c9454'); c.push(q.r, q.g, q.b); }
      g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.BackSide, roughness: 1, flatShading: true, fog: false })); s.add(m); }
    { const pts = []; for (let k = 0; k < 60; k++) { const a = Math.random() * PI * 2, r = 60 + Math.random() * 600; pts.push([Math.cos(a) * r, Math.sin(a) * r]); } trees(s, pts, 1.6); }
    // the Amu Darya and the bridge
    let river = null; if (amu) { const RV = [[71.5, 37.05], [70, 37.3], [68.6, 37.15], [67.28, 37.22], [66.2, 37.45], [65.3, 37.9], [64.2, 38.6], [63.2, 39.4], [62.2, 40.3], [61.2, 41.2], [60.2, 42.3], [59.5, 43.5]];
      const cv = new THREE.CatmullRomCurve3(RV.map(([a, b]) => W3(a, b, .06))); river = new THREE.Mesh(ribbon(cv, 7, 300), new THREE.MeshStandardMaterial({ color: 0x3f86a8, roughness: .12, metalness: .3, side: THREE.DoubleSide })); s.add(river);
      const bank = new THREE.Mesh(ribbon(cv, 13, 300), mat('#7f9a55', { roughness: 1, side: THREE.DoubleSide })); bank.position.y = -.03; s.add(bank);
      const b0 = W3(67.42, 37.18, 0), br = new THREE.Group(); br.position.copy(b0); s.add(br);
      const deck = new THREE.Mesh(new THREE.BoxGeometry(2.6, .5, 16), mat('#b8b2a6', { roughness: .7 })); deck.position.y = 1.6; br.add(deck);
      for (let k = -2; k <= 2; k++) { const pier = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, .9), mat('#cfc8ba')); pier.position.set(0, .8, k * 3.4); br.add(pier); }
      [-1.2, 1.2].forEach(x => { for (let k = -7; k <= 7; k++) { const tr = new THREE.Mesh(new THREE.BoxGeometry(.12, 1.2, .12), mat('#5d6a74', { metalness: .6 })); tr.position.set(x, 2.4, k); br.add(tr); } });
      const L = lab(`🌉 <b>${esc(tx({ uz: "Do'stlik ko'prigi, Termiz (1982)", ru: 'Мост Дружбы, Термез (1982)', en: 'Friendship Bridge, Termez (1982)' }))}</b>`, b0.clone().setY(6), 'place'); L.a = 1;
      const L2 = lab(`<b>${esc(tx({ uz: 'Amudaryo', ru: 'Амударья', en: 'Amu Darya' }))}</b>`, W3(64.6, 38.4, 3), 'place'); L2.a = 1; }
    // roadside signs, one per country
    const ids = [...new Set(sc.st.flatMap(st => Object.keys(st.hi || {})))].filter(geoPt), SG = {};
    ids.forEach(id => { const [lo, la] = geoPt(id), g0 = new THREE.Group(), g = new THREE.Group(); g0.position.copy(W3(lo, la)); g0.scale.setScalar(SS); g0.add(g); g.scale.y = .02; s.add(g0);
      const cv = document.createElement('canvas'); cv.width = 768; cv.height = 256; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
      const brd = new THREE.Mesh(new THREE.BoxGeometry(15, 5, .4), [mat('#ddd'), mat('#ddd'), mat('#ddd'), mat('#ddd'), new THREE.MeshStandardMaterial({ map: t, roughness: .5 }), mat('#d9dde2')]); brd.position.y = 9.5; brd.castShadow = true; g.add(brd);
      [-5.5, 5.5].forEach(x => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, 9.5, 10), mat('#8a9097', { metalness: .7 })); p.position.set(x, 4.75, -.3); g.add(p); });
      SG[id] = { g, paint: c => { const q = cv.getContext('2d'); q.fillStyle = '#fbfaf6'; q.fillRect(0, 0, 768, 256); q.fillStyle = c; q.fillRect(0, 0, 768, 46); q.fillRect(0, 210, 768, 46); q.fillStyle = '#1b2430'; q.textAlign = 'center'; fit(q, nm(id), 700, 104, 900); q.fillText(nm(id), 384, 165); t.needsUpdate = true; }, c: null, on: 0 }; });
    // railways: ballast, sleepers and two rails along a curve, laid over time
    const RAILS = {}, key = a => a.map(v => v.toFixed(2)).join(',');
    function railway(a) { const A = W3(a[0], a[1]), B = W3(a[2], a[3]), mid = A.clone().lerp(B, .5), side = new THREE.Vector3(-(B.z - A.z), 0, B.x - A.x).normalize().multiplyScalar(A.distanceTo(B) * .06);
      const cv = new THREE.CatmullRomCurve3([A, mid.add(side), B].map(v => v.setY(.12))), L = cv.getLength(), g = new THREE.Group(); s.add(g);
      const bal = new THREE.Mesh(ribbon(cv, 3.2, Math.ceil(L)), mat('#8c8478', { roughness: 1, side: THREE.DoubleSide })); bal.position.y = .02; g.add(bal);
      const ns = Math.ceil(L / .9), sl = new THREE.InstancedMesh(new THREE.BoxGeometry(2.6, .18, .4), mat('#6b4a32', { roughness: .9 }), ns), M = new THREE.Matrix4(), Q = new THREE.Quaternion();
      for (let k = 0; k < ns; k++) { const u = k / ns, p = cv.getPointAt(u), t = cv.getTangentAt(u); Q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), t.setY(0).normalize()); M.compose(p.clone().setY(.24), Q, new THREE.Vector3(1, 1, 1)); sl.setMatrixAt(k, M); } g.add(sl);
      const rails = [-.72, .72].map(o2 => { const pts = cv.getSpacedPoints(Math.ceil(L / 2)).map((p, k, arr) => { const t = cv.getTangentAt(k / (arr.length - 1)); return p.clone().add(new THREE.Vector3(-t.z, 0, t.x).normalize().multiplyScalar(o2)).setY(.4); });
        const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, .09, 5), mat('#c8ccd1', { metalness: .9, roughness: .25 })); g.add(m); return m; });
      const r = { g, cv, L, bal, sl, rails, ns, k: 0, set(k) { r.k = k; bal.geometry.setDrawRange(0, Math.floor(bal.geometry.index.count * k / 6) * 6); sl.count = Math.floor(ns * k); rails.forEach(m => m.geometry.setDrawRange(0, Math.floor(m.geometry.index.count * k / 6) * 6)); } };
      r.set(0); return r; }
    const trains = [];
    function train(r) { const cars = [railCar('chs2', 14 * SS), railCar('pcar', 15 * SS), railCar('pcar', 15 * SS)]; cars.forEach(c => s.add(c)); return { r, cars, ph: Math.random() }; }
    let stations = [];
    function go(i, dur = 1400) { const st = sc.st[i] || {}, hi = st.hi || {}, d = dur ? 1 : 0, order = Object.keys(hi);
      Object.entries(SG).forEach(([id, q]) => { const on = id in hi ? 1 : 0; if (on && q.c !== hi[id]) { q.c = hi[id]; q.paint(hi[id]); } const y0 = q.g.scale.y; tween(d ? 1100 : 1, k => { q.g.scale.y = Math.max(.02, y0 + (on - y0) * k); }, d && on && st.seq ? order.indexOf(id) * 250 : 0); });
      const want = new Set((st.arcs || []).map(key)); Object.entries(RAILS).forEach(([k2, r]) => { if (!want.has(k2)) { s.remove(r.g); delete RAILS[k2]; } });
      trains.splice(0).forEach(t => t.cars.forEach(c => s.remove(c)));
      (st.arcs || []).forEach((a, j) => { const k2 = key(a); let r = RAILS[k2]; if (!r) { r = RAILS[k2] = railway(a); if (d) tween(1800, q => r.set(q), j * 600); else r.set(1); } if (r.L > 50 * SS) trains.push(train(r)); });
      stations.forEach(q => { s.remove(q.g); q.L.a = 0; }); stations = (st.pins || []).map(([lo, la, n2]) => { const g = new THREE.Group(); g.position.copy(W3(lo, la)); g.scale.setScalar(SS); s.add(g);
        const pl = new THREE.Mesh(new THREE.BoxGeometry(5, 1, 12), mat('#d8d2c4', { roughness: .8 })); pl.position.set(3.4, .5, 0); g.add(pl);
        const rf = new THREE.Mesh(new THREE.BoxGeometry(5.4, .3, 8), mat('#2d6a8f', { roughness: .5 })); rf.position.set(3.4, 4.2, 0); g.add(rf);
        [-3, 3].forEach(z => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, 3.2, 8), mat('#9aa1a8', { metalness: .7 })); c.position.set(3.4, 2.6, z); g.add(c); });
        g.traverse(q => { if (q.isMesh) q.castShadow = true; }); const L = lab(`🚉 ${esc(tx(n2))}`, g.position.clone().setY(7 * SS), 'pin'); return { g, L }; });
      const f = st.focus || [lo0, la0, 1], tg = W3(f[0], f[1]), ext = Math.max(40, ...[...(st.pins || []), ...(st.arcs || []).flatMap(a2 => [[a2[0], a2[1]], [a2[2], a2[3]]])].map(p2 => W3(p2[0], p2[1]).distanceTo(tg))), dist = clamp(ext * 1.5, 70, 520);
      camAt(tg.clone().add(new THREE.Vector3(0, dist * .38, dist * .92)), tg.clone().setY(4), dur ? 1600 : 0);
    }
    const V = new THREE.Vector3();
    function tick(t) { trains.forEach(tr => { if (tr.r.k < .999) { tr.cars.forEach(c => { c.visible = false; }); return; } const sp = 14 * SS / tr.r.L;
      tr.cars.forEach((c, k) => { c.visible = true; const u = ((t * .05 + tr.ph) % 1) * (1 - 3 * sp) + (2 - k) * sp * 1.02; const uu = clamp(u, 0, .995), p = tr.r.cv.getPointAt(uu), p2 = tr.r.cv.getPointAt(uu + .004); c.position.copy(p).setY(.3); V.subVectors(p2, p); c.rotation.y = Math.atan2(-V.z, V.x); }); });
      if (river) river.material.color.setHSL(.55, .45, .44 + Math.sin(t) * .01); }
    return { s, go, tick, n: sc.st.length, min: 12, far: 3400, max: 620 };
  }
  STY.map.route = sc => railScene(sc, 'route');
  STY.map.amu = sc => railScene(sc, 'amu');
  // ------------------------------------------------------------------------------------------- not a map: a heritage courtyard
  // A brick courtyard by a pool (a hovuz, as at Lyabi-hauz), the Kalon minaret (Sketchfab scan, CC BY) behind it; each listed site
  // is a carved stone stele that rises in its year with the city's name, the year and a turquoise tile band.
  STY.map.heritage = sc => {
    const s = stage('#efe6d6', 0, 0); s.fog = null; s.background = skyTex('#4f93d4', '#eef0ea', '#b4d2ec'); dim(s, .55, 1.25);
    const brick = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#b98d62'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 64) { const o = (y / 32) % 2 ? 32 : 0, l = 30 + Math.random() * 18;
      g.fillStyle = `hsl(${24 + Math.random() * 8},${38 + Math.random() * 10}%,${l + 18}%)`; if ((x / 64 + y / 32) % 2) g.fillRect(x + o + 2, y + 2, 60, 28); else g.fillRect(x + o + 2, y + 2, 28, 60 > h - y ? 28 : 28); } });
    brick.wrapS = brick.wrapT = THREE.RepeatWrapping; brick.repeat.set(14, 14);
    const yard = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ map: brick, roughness: .9 })); yard.rotation.x = -PI / 2; yard.receiveShadow = true; s.add(yard);
    // the pool with its stone rim and moving water
    const rim = new THREE.Mesh(new THREE.BoxGeometry(26, .7, 12), mat('#d8cbb2', { roughness: .7 })); rim.position.set(0, .35, 14); s.add(rim);
    const water = new THREE.Mesh(new THREE.PlaneGeometry(24.4, 10.4), new THREE.MeshStandardMaterial({ color: 0x2f7f93, roughness: .05, metalness: .5 })); water.rotation.x = -PI / 2; water.position.set(0, .72, 14); s.add(water);
    // the minaret behind
    const brickM = new THREE.MeshStandardMaterial({ color: 0xcaa475, roughness: .85 });
    model('kalon').then(m => { const b = new THREE.Box3().setFromObject(m), k = 46 / (b.max.y - b.min.y); m.scale.setScalar(k); m.position.set(-(b.min.x + b.max.x) / 2 * k, -b.min.y * k, -34 - (b.min.z + b.max.z) / 2 * k); m.traverse(q => { if (q.isMesh) { q.material = brickM; q.castShadow = true; } }); s.add(m); }).catch(() => {});
    const KL = lab(`<b>${esc(tx({ uz: 'Minorai Kalon, Buxoro (1127)', ru: 'Минарет Калян, Бухара (1127)', en: 'Kalon Minaret, Bukhara (1127)' }))}</b>`, new THREE.Vector3(9, 30, -34), 'place'); KL.a = 1;
    { const pts = []; for (let k = 0; k < 14; k++) { const a = PI * 1.08 + k / 13 * PI * .84; pts.push([Math.cos(a) * 52, Math.sin(a) * 40 - 6]); } trees(s, pts, 1.4); }
    // the steles
    const N = Math.max(...sc.st.map(st => (st.pins || []).length), 1), X = k => (k - (N - 1) / 2) * 11;
    const ST2 = Array.from({ length: N }, (_, k) => { const g = new THREE.Group(); g.position.set(X(k) * 1.15, 0, 3 - Math.abs(k - (N - 1) / 2) * 3); g.scale.setScalar(1.3); g.rotation.y = -(k - (N - 1) / 2) * .16; s.add(g);
      const cv = document.createElement('canvas'); cv.width = 384; cv.height = 768; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
      const st = new THREE.Mesh(new THREE.BoxGeometry(4.2, 8.4, 1), [mat('#d9c9a8'), mat('#d9c9a8'), mat('#e4d6b8'), mat('#d9c9a8'), new THREE.MeshStandardMaterial({ map: t, roughness: .8 }), mat('#d9c9a8')]); st.position.y = 4.2; st.castShadow = true; g.add(st);
      const band = new THREE.Mesh(new THREE.BoxGeometry(4.4, .5, 1.1), new THREE.MeshStandardMaterial({ color: 0x2a9db0, roughness: .3, metalness: .1 })); band.position.y = 8.6; g.add(band);
      const base = new THREE.Mesh(new THREE.BoxGeometry(5.2, .6, 2), mat('#cbbb98')); base.position.y = .3; g.add(base);
      const beam = glow('#ffe8a8', 9, 0); beam.position.set(0, 5, .8); g.add(beam);
      const paint = (name, year) => { const q = cv.getContext('2d'); q.fillStyle = '#e8dcc2'; q.fillRect(0, 0, 384, 768); for (let i = 0; i < 2500; i++) { q.fillStyle = `rgba(120,95,60,${Math.random() * .12})`; q.fillRect(Math.random() * 384, Math.random() * 768, 2, 2); }
        q.strokeStyle = '#8a6a44'; q.lineWidth = 6; q.strokeRect(22, 22, 340, 724); q.beginPath(); q.arc(192, 200, 92, 0, 6.283); q.stroke();
        const cut = (txt, y, px) => { q.textAlign = 'center'; fit(q, txt, 320, px, 900, 'Georgia, serif'); q.fillStyle = 'rgba(255,255,255,.6)'; q.fillText(txt, 194, y + 3); q.fillStyle = '#5c4126'; q.fillText(txt, 192, y); };
        cut(year, 228, 84); cut(name, 420, 64); q.fillStyle = '#2a9db0'; q.fillRect(80, 470, 224, 8); cut(tx({ uz: 'Jahon merosi', ru: 'Всемирное наследие', en: 'World Heritage' }), 560, 40); cut('UNESCO', 630, 44); t.needsUpdate = true; };
      const L = lab('', g.position.clone().setY(13.4), 'nd big'); L.a = 0; g.scale.y = .026; return { g, paint, beam, L, on: 0, key: '' }; });
    function go(i, dur = 1400) { const st = sc.st[i] || {}, pins = st.pins || [], d = dur ? 1 : 0;
      ST2.forEach((q, k) => { const p = pins[k], on = p ? 1 : 0; if (p) { const full = tx(p[2]), m = full.match(/^(.*)\s(\d{4})$/), key = full; if (key !== q.key) { q.key = key; q.paint(m ? m[1] : full, m ? m[2] : ''); q.L.e.innerHTML = `<span class="ic">🏛️</span><b>${esc(full)}</b>`; } }
        // owner 2026-12-24 ("show each historical building one by one, the texts are overlapping"): the step's newest site stands
        // alone, big, in the middle; the ones already listed step back into a low row behind it, without their floating labels
        const last = k === pins.length - 1, P0 = q.g.position.clone(), R0 = q.g.rotation.y, S0 = q.g.scale.x,
          P1 = last ? new THREE.Vector3(0, 0, 8) : new THREE.Vector3((k - (pins.length - 2) / 2) * 7.5, 0, -8), S1 = last ? 1.75 : .8;
        q.L.a = on && last ? 1 : 0; q.L.p.copy(P1).setY(last ? 17.4 : 8);
        const y0 = q.g.scale.y / S0, fresh = on && !q.on; q.on = on; tween(d ? 1500 : 1, t2 => { const sx = S0 + (S1 - S0) * t2; q.g.scale.set(sx, sx * Math.max(.02, y0 + (on - y0) * t2), sx); q.g.position.lerpVectors(P0, P1, t2); q.g.rotation.y = R0 * (1 - t2); q.beam.material.opacity = fresh ? Math.sin(t2 * PI) * .9 : 0; }, d && fresh ? 300 : 0); });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(0, 11, 46), new THREE.Vector3(0, 9, 0), dur);
    }
    function tick(t) { water.material.color.setHSL(.53, .5, .37 + Math.sin(t * 1.3) * .015); }
    return { s, go, tick, n: sc.st.length, min: 10, far: 900, max: 80 };
  };
  // ------------------------------------------------------------------------------------------- not a map: the airport
  // Tashkent airport: a split-flap departures board lists the step's countries, letter by letter; for each arc a real airliner
  // (Sketchfab, CC BY, plain white) runs down the runway and climbs away west or east, towards where its partner lies.
  STY.map.flights = sc => {
    const s = stage('#dfe8ef', 0, 0); s.fog = new THREE.Fog('#d6e4ee', 400, 1500); s.background = skyTex('#4f92d6', '#eef2f5', '#b2d0ea'); dim(s, .6, 1.5);
    const conc = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#b9bcbf'; g.fillRect(0, 0, w, h); for (let i = 0; i < 14000; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '255,255,255' : '60,60,60'},${Math.random() * .07})`; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); }
      g.strokeStyle = 'rgba(80,80,80,.35)'; g.lineWidth = 2; for (let x = 0; x <= w; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(w, x); g.stroke(); } });
    conc.wrapS = conc.wrapT = THREE.RepeatWrapping; conc.repeat.set(20, 20);
    const apron = new THREE.Mesh(new THREE.PlaneGeometry(1200, 600), new THREE.MeshStandardMaterial({ map: conc, roughness: .9 })); apron.rotation.x = -PI / 2; apron.receiveShadow = true; s.add(apron);
    const grassT = grain(512, 512, '#7f9c4e', ['#6f8f45', '#93a95e', '#88a052'], 3000, 6); grassT.wrapS = grassT.wrapT = THREE.RepeatWrapping; grassT.repeat.set(60, 30);
    const grs = new THREE.Mesh(new THREE.PlaneGeometry(4000, 2000), new THREE.MeshStandardMaterial({ map: grassT, roughness: 1 })); grs.rotation.x = -PI / 2; grs.position.y = -.05; s.add(grs);
    // the runway with its markings
    const RZ = -90, rwT = canvasTex(2048, 128, (g, w, h) => { g.fillStyle = '#3d4044'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2f2f2'; for (let x = 60; x < w - 60; x += 70) g.fillRect(x, h / 2 - 3, 36, 6); g.fillRect(0, 6, w, 4); g.fillRect(0, h - 10, w, 4);
      for (let k = 0; k < 8; k++) { g.fillRect(14, 18 + k * 12, 34, 6); g.fillRect(w - 48, 18 + k * 12, 34, 6); } });
    const rw = new THREE.Mesh(new THREE.PlaneGeometry(1000, 46), new THREE.MeshStandardMaterial({ map: rwT, roughness: .8 })); rw.rotation.x = -PI / 2; rw.position.set(0, .04, RZ); s.add(rw);
    // the terminal: a long glass hall behind the board
    const glassM = new THREE.MeshPhysicalMaterial({ color: 0x9fc3da, roughness: .08, metalness: .3, transmission: .2, transparent: true, opacity: .85 });
    // owner 2026-12-24 ("the airport is on the road"): the terminal stands behind the runway, parallel to it, never across it
    const TG = new THREE.Group(); TG.position.set(-40, 0, -175); s.add(TG);
    const hall = new THREE.Mesh(new THREE.BoxGeometry(150, 16, 26), glassM); hall.position.set(0, 8, 0); TG.add(hall);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(158, 1.6, 32), mat('#e9ecef', { roughness: .4 })); roof.position.set(0, 16.8, 0); TG.add(roof);
    for (let x = -72; x <= 72; x += 12) { const c = new THREE.Mesh(new THREE.BoxGeometry(.8, 16, .8), mat('#d0d5da', { metalness: .6 })); c.position.set(x, 8, 13.4); TG.add(c); }
    const tName = new THREE.Mesh(new THREE.PlaneGeometry(60, 5), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(1200, 100, (g, w, h) => { g.fillStyle = '#1d6fa5'; g.textAlign = 'center'; fit(g, tx({ uz: 'TOSHKENT XALQARO AEROPORTI', ru: 'МЕЖДУНАРОДНЫЙ АЭРОПОРТ ТАШКЕНТ', en: 'TASHKENT INTERNATIONAL AIRPORT' }), w * .95, 70, 900); g.fillText(tx({ uz: 'TOSHKENT XALQARO AEROPORTI', ru: 'МЕЖДУНАРОДНЫЙ АЭРОПОРТ ТАШКЕНТ', en: 'TASHKENT INTERNATIONAL AIRPORT' }), w / 2, 74); }) }));
    tName.position.set(0, 20.5, 13.5); TG.add(tName);
    // the departures board
    const BW = 2048, BH = 1024, cv = document.createElement('canvas'); cv.width = BW; cv.height = BH; const bt = new THREE.CanvasTexture(cv); bt.colorSpace = THREE.SRGBColorSpace; bt.anisotropy = 8;
    const board = new THREE.Mesh(new THREE.BoxGeometry(44, 22, 1.2), [mat('#222'), mat('#222'), mat('#222'), mat('#222'), new THREE.MeshBasicMaterial({ map: bt }), mat('#333')]); board.position.set(-12, 14, 44); board.rotation.y = .56; s.add(board);
    [-16, 16].forEach(x => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, 6, 12), mat('#5b6168', { metalness: .7 })); p.position.set(x, 3, 0); board.add(p); p.position.y = -14; });
    const nm = id => UZN[id] ? tx(UZN[id]) : id, FLAP = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', HEAD = { uz: "JO'NASH", ru: 'ВЫЛЕТ', en: 'DEPARTURES' }, COLS = [{ uz: "Yo'nalish", ru: 'Направление', en: 'Destination' }, { uz: 'Holat', ru: 'Статус', en: 'Status' }];
    // owner 2026-12-24: the board lists what each slide did ("Florensiya 1996: hamkorlik tuzildi"), a tick and "done" once it is done
    const ST = { uz: '✓ BAJARILDI', ru: '✓ ВЫПОЛНЕНО', en: '✓ DONE' }, BOARD = { uz: 'JARAYONDA', ru: 'В ПРОЦЕССЕ', en: 'IN PROGRESS' };
    let rows = [];   // {name, f (0..1 revealed), sent}
    function drawBoard(t = 0) { const g = cv.getContext('2d'); g.fillStyle = '#111418'; g.fillRect(0, 0, BW, BH); g.fillStyle = '#1b2026'; g.fillRect(0, 0, BW, 150);
      g.fillStyle = '#ffd23f'; g.font = `900 92px ${FONT}`; g.textAlign = 'left'; g.fillText('✈  ' + tx(HEAD), 50, 108); g.textAlign = 'right'; g.fillStyle = '#e9edf2'; g.font = `700 62px ${FONT}`; g.fillText(tx({ uz: 'Toshkent', ru: 'Ташкент', en: 'Tashkent' }), BW - 50, 100);
      g.fillStyle = '#8b96a3'; g.font = `700 44px ${FONT}`; g.textAlign = 'left'; g.fillText(tx(COLS[0]).toUpperCase(), 60, 215); g.fillText(tx(COLS[1]).toUpperCase(), 1480, 215);
      rows.slice(0, 7).forEach((r, k) => { const y = 250 + k * 108; g.fillStyle = k % 2 ? '#161a1f' : '#1a1f25'; g.fillRect(30, y, BW - 60, 100);
        const txt = r.name.toUpperCase(), n = Math.floor(txt.length * r.f); let shown = txt.slice(0, n); if (r.f < 1) shown += FLAP[Math.floor(t * 30 + k * 7) % 26];
        fit(g, txt, 1340, 66, 800); g.fillStyle = '#f5f2e8'; g.textAlign = 'left'; g.fillText(shown, 60, y + 74);
        if (r.f >= 1) { g.fillStyle = r.sent ? '#4ade80' : '#ffd23f'; g.font = `800 52px ${FONT}`; g.fillText(tx(r.sent ? ST : BOARD), 1480, y + 70); } });
      bt.needsUpdate = true; }
    // the planes: each one parked at a stand until its arc sends it
    const planes = [], PT = new THREE.Vector3();
    function plane() { const g = new THREE.Group(); g.name = 'plane'; s.add(g); model('a320').then(m => { const b = new THREE.Box3().setFromObject(m), sz = b.getSize(new THREE.Vector3()), k = 38 / Math.max(sz.x, sz.z), inner = new THREE.Group(); inner.add(m); m.scale.setScalar(k);
      if (sz.z > sz.x) inner.rotation.y = PI / 2; const b2 = new THREE.Box3().setFromObject(inner), c2 = b2.getCenter(new THREE.Vector3()); inner.position.set(-c2.x, -b2.min.y, -c2.z); m.traverse(q => { if (q.isMesh) q.castShadow = true; }); g.add(inner); }).catch(() => {}); return g; }
    function go(i, dur = 1400) { const st = sc.st[i] || {}, hi = st.hi || {}, arcs = st.arcs || [];
      rows = sc.st.slice(0, i + 1).map((q, k) => ({ name: tx(q.board || q.t), f: k < i || !dur ? 1 : 0, sent: k < i || !dur }));
      const cur = rows[i]; if (dur) { tween(1200, q => { cur.f = q; }, 300); setTimeout(() => { if (rows[i] === cur) cur.sent = true; }, 3600); }
      planes.splice(0).forEach(p => s.remove(p.g));
      arcs.slice(0, 5).forEach((a, k) => { const west = a[2] < 64, g = plane(); planes.push({ g, west, ph: k * .22 }); });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(46, 24, 136), new THREE.Vector3(-22, 12, -30), dur);
    }
    function tick(t) { drawBoard(t);
      planes.forEach((p, k) => { const T = 14, q = ((t / T + p.ph) % 1), dir = p.west ? -1 : 1, x0 = -dir * 170;
        // taxi to the line (q < .1), roll and lift (q < .45), climb and turn away, then out of sight
        let x, y, z = RZ, yaw = 0, pitch = 0;
        if (q < .55) { const u = q / .55; x = x0 + dir * 300 * u * u; y = u > .7 ? (u - .7) / .3 * 12 : 0; pitch = u > .7 ? .14 : 0; }
        else { const u = (q - .55) / .45; x = x0 + dir * (300 + 520 * u); y = 12 + u * 190; z = RZ - u * u * 300; pitch = .2; yaw = u * .5 * dir; }
        p.g.position.set(x, y, z); p.g.rotation.set(0, (p.west ? PI : 0) + yaw, 0); p.g.rotateZ(pitch);
        });
    }
    return { s, go, tick, n: sc.st.length, min: 20, far: 2000, max: 160 };
  };
  // =========================================================================================== no maps: six designs for Globallashuv
  // owner 2026-12-24: "stop using maps... NO MAPS EVER AGAIN... use different designs". A step's countries (hi) and places (pins)
  // become things of their own: playing cards, visa stamps, letters in a post office, jigsaw pieces, gears; the Aral Sea is its shore.
  const cName = id => UZN[id] ? tx(UZN[id]) : id;
  const FLI = {};
  const flagImg = id => FLI[id] || (FLI[id] = flagJSON().then(F => new Promise((ok, no) => { if (!F[id]) return no(new Error('no flag')); const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(F[id]); })));
  const stIds = st => Object.keys((st && st.hi) || {});
  // roughly how far east each country lies (degrees), only to put a chain of them in their west-to-east order
  const LONW = { USA: -98, BRA: -48, GBR: -2, ESP: -4, FRA: 2, BEL: 4, NLD: 5, DEU: 10, ITA: 12, AUT: 14, HUN: 19, POL: 19, GRC: 22, TUR: 35, GEO: 43, AZE: 48, IRN: 53,
    TKM: 59, UZB: 64, AFG: 66, KAZ: 67, TJK: 69, PAK: 70, KGZ: 75, IND: 78, RUS: 90, MYS: 102, SGP: 104, MNG: 104, CHN: 104, VNM: 106, IDN: 113, KOR: 128, AUS: 134, JPN: 138 };
  function drawCover(g, im, x, y, w, h) { const iw0 = im.width || 640, ih0 = im.height || 480, k = Math.max(w / iw0, h / ih0), iw = iw0 * k, ih = ih0 * k; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.drawImage(im, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih); g.restore(); }
  function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  // every country and place of a scene, in the order they first appear
  function actors(sc, pins = true) { const A = [], seen = {}; sc.st.forEach(st => { stIds(st).forEach(id => { if (!seen['c' + id]) { seen['c' + id] = 1; A.push({ key: 'c' + id, id, name: cName(id) }); } });
    if (pins) (st.pins || []).forEach(p => { const nm = tx(p[2]); if (!seen['p' + nm]) { seen['p' + nm] = 1; A.push({ key: 'p' + nm, name: nm, pin: p }); } }); }); return A; }
  const keysAt = (st, pins = true) => [...stIds(st).map(id => 'c' + id), ...(pins ? (st.pins || []).map(p => 'p' + tx(p[2])) : [])];
  const bright = (s, a = .85, b = 1.35) => { s.fog = null; dim(s, a, b); s.environment = envMap(); s.environmentIntensity = .45; };
  const lerpAng = (a, b, q) => a + (b - a) * q;

  // ------------------------------------------------------------------------------------------- cards dealt on a round table
  // Uzbekistan's card lies in the middle of a green baize table; each step deals its countries face down from the deck, turns them
  // up in a fan beyond it and runs a gold thread to each; the cards of earlier steps go to a pile on the right.
  STY.map.cards = sc => {
    const s = stage('#efe7da', 0, 0); s.background = skyTex('#f6efe3', '#e2d5c0'); bright(s);
    const wood = woodTex('#7a4a26', '#43260f');
    const top = new THREE.Mesh(new THREE.CylinderGeometry(31, 31, 1.6, 96), new THREE.MeshStandardMaterial({ map: wood, roughness: .3, metalness: .05 })); top.position.y = -.8; top.receiveShadow = true; s.add(top);
    const felt = new THREE.Mesh(new THREE.CircleGeometry(27.6, 96), new THREE.MeshStandardMaterial({ map: grain(512, 512, '#1f6b4f', ['#1a5e45', '#247a5a', '#1c644a'], 5000, 2), roughness: 1 })); felt.rotation.x = -PI / 2; felt.position.y = .01; felt.receiveShadow = true; s.add(felt);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(27.7, .28, 10, 160), mat('#c9a646', { metalness: .9, roughness: .3 })); ring.rotation.x = PI / 2; ring.position.y = .06; s.add(ring);
    { const ft = woodTex('#b08458', '#75502e'); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(10, 10); const fl = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), new THREE.MeshStandardMaterial({ map: ft, roughness: .6 })); fl.rotation.x = -PI / 2; fl.position.y = -22; fl.receiveShadow = true; s.add(fl);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(3, 7, 21, 40), new THREE.MeshStandardMaterial({ map: wood, roughness: .4 })); ped.position.y = -11.6; s.add(ped); }
    const lamp = new THREE.SpotLight(0xfff1d6, 900, 130, .62, .55, 1.2); lamp.position.set(0, 48, 8); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.bias = -.0004; s.add(lamp, lamp.target);
    const CW = 4.4, CH = 6.2, HUB = 'UZB', TW = 512, TH = 720;
    const backT = canvasTex(TW, TH, (g, w, h) => { rrect(g, 4, 4, w - 8, h - 8, 38); g.fillStyle = '#fbf7ee'; g.fill(); rrect(g, 28, 28, w - 56, h - 56, 22); g.fillStyle = '#0f6e78'; g.fill();
      g.save(); rrect(g, 28, 28, w - 56, h - 56, 22); g.clip(); g.strokeStyle = 'rgba(236,206,128,.5)'; g.lineWidth = 3; for (let k = -h; k < w + h; k += 30) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + h, h); g.stroke(); g.beginPath(); g.moveTo(k + h, 0); g.lineTo(k, h); g.stroke(); } g.restore();
      g.fillStyle = '#fbf7ee'; g.beginPath(); g.arc(w / 2, h / 2, 78, 0, 6.283); g.fill(); g.font = `100px ${EMO}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('🤝', w / 2, h / 2 + 6); });
    const backM = new THREE.MeshStandardMaterial({ map: backT, transparent: true, alphaTest: .5, roughness: .55 }), pg = new THREE.PlaneGeometry(CW, CH);
    const A = actors(sc), C = {};
    A.forEach((a, k) => {
      const t = canvasTex(TW, TH, () => {}), paint = im => { const g = t.userData.c.getContext('2d'), w = TW, h = TH; g.clearRect(0, 0, w, h);
        rrect(g, 4, 4, w - 8, h - 8, 38); g.fillStyle = '#fffdf8'; g.fill(); g.strokeStyle = '#d3c39f'; g.lineWidth = 6; g.stroke();
        if (im) { g.save(); rrect(g, 42, 74, w - 84, 316, 16); g.clip(); drawCover(g, im, 42, 74, w - 84, 316); g.restore(); g.strokeStyle = 'rgba(0,0,0,.16)'; g.lineWidth = 3; rrect(g, 42, 74, w - 84, 316, 16); g.stroke(); }
        else { g.fillStyle = '#efe7d6'; rrect(g, 42, 74, w - 84, 316, 16); g.fill(); if (!a.id) { g.font = `190px ${EMO}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('📍', w / 2, 236); } }
        g.fillStyle = '#1d2b36'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = `800 64px ${FONT}`; wrap(g, a.name, w / 2, 492, w - 70, 70, 2);
        g.fillStyle = '#8a6a2a'; g.font = `800 34px ${FONT}`; g.textAlign = 'left'; g.fillText(a.id || '•', 30, 56); g.save(); g.translate(w - 30, h - 30); g.rotate(PI); g.fillText(a.id || '•', 0, 0); g.restore();
        t.needsUpdate = true; };
      paint(null); if (a.id) flagImg(a.id).then(paint).catch(() => {});
      const g = new THREE.Group(), f = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: .5, roughness: .45 })), b = new THREE.Mesh(pg, backM);
      f.rotation.x = -PI / 2; f.position.y = .012; b.rotation.x = PI / 2; f.castShadow = b.castShadow = true; g.add(f, b); s.add(g);
      const isHub = a.key === 'c' + HUB, L = lab(`<b>${esc(a.name)}</b>`, () => g.position.clone().add(new THREE.Vector3(0, .8, -CH * g.scale.z / 2 - .4)), isHub ? 'nd big' : 'nd'); L.a = 0;
      const deck = { p: new THREE.Vector3(-20, .1 + k * .06, 13), flip: PI, yaw: .15, sc: 1 };
      C[a.key] = { a, g, L, k, isHub, deck, cur: { p: deck.p.clone(), flip: PI, yaw: .15, sc: 1 } }; });
    const put = c => { c.g.position.copy(c.cur.p); c.g.rotation.set(0, c.cur.yaw, c.cur.flip); c.g.scale.setScalar(c.cur.sc); };
    Object.values(C).forEach(put);
    // the deck's own box of cards, so the deck is there even when every card is dealt
    const dk = new THREE.Mesh(new RoundedBoxGeometry(CW, .9, CH, 2, .2), [mat('#e9e1cf'), mat('#e9e1cf'), new THREE.MeshStandardMaterial({ map: backT, roughness: .55 }), mat('#e9e1cf'), mat('#e9e1cf'), mat('#e9e1cf')]);
    dk.position.set(-20, -.35 + .45, 13); dk.rotation.y = .15; dk.castShadow = true; s.add(dk); { const p = C[Object.keys(C)[0]]; }
    const pileAt = k => ({ p: new THREE.Vector3(19 + Math.sin(k * 2.1) * .5, .1 + k * .05, 12 + Math.cos(k * 1.3) * .4), flip: 0, yaw: Math.sin(k * 3.7) * .35, sc: .9 });
    const threads = [], goldM = new THREE.MeshStandardMaterial({ color: 0xe3bf5a, emissive: 0x6b4c10, metalness: .9, roughness: .25 });
    function go(i, dur = 1400) {
      const st = sc.st[i] || {}, ids = stIds(st); let keys = ids.filter(id => id !== HUB).map(id => 'c' + id); if (!keys.length) keys = (st.pins || []).map(p => 'p' + tx(p[2]));
      const before = new Set(); sc.st.slice(0, i).forEach(q => { keysAt(q).forEach(k => before.add(k)); });
      const m = keys.length, span = Math.min(1.25, .3 * m), hasHub = !!C['c' + HUB];
      threads.splice(0).forEach(t => { s.remove(t); t.geometry.dispose(); });
      Object.values(C).forEach(c => { let T;
        if (c.isHub) T = { p: new THREE.Vector3(0, .1, 3), flip: 0, yaw: 0, sc: 1.4 };
        else if (keys.includes(c.a.key)) { const j = keys.indexOf(c.a.key), an = m > 1 ? -span + 2 * span * j / (m - 1) : 0; T = { p: new THREE.Vector3(Math.sin(an) * 14, .1 + j * .01, 3 - Math.cos(an) * 14), flip: 0, yaw: -an * .6, sc: 1.08 }; }
        else if (before.has(c.a.key)) T = pileAt(c.k); else T = c.deck;
        const on = c.isHub || keys.includes(c.a.key); c.L.a = on && dur === 0 ? 1 : c.L.a;
        const a0 = { p: c.cur.p.clone(), flip: c.cur.flip, yaw: c.cur.yaw, sc: c.cur.sc }, same = a0.p.distanceTo(T.p) < .01 && Math.abs(a0.flip - T.flip) < .01 && Math.abs(a0.sc - T.sc) < .01;
        if (same) { c.L.a = on ? 1 : 0; return; }
        if (!on) c.L.a = 0;
        const delay = dur && keys.includes(c.a.key) ? 300 + keys.indexOf(c.a.key) * 320 : 0, d = dur ? 1300 : 1, far = a0.p.distanceTo(T.p);
        tween(d, q => { const e = ease(q); c.cur.p.lerpVectors(a0.p, T.p, e); c.cur.p.y += Math.sin(q * PI) * Math.min(6, far * .35); c.cur.flip = lerpAng(a0.flip, T.flip, ease(Math.min(1, q * 1.3))); c.cur.yaw = lerpAng(a0.yaw, T.yaw, e); c.cur.sc = a0.sc + (T.sc - a0.sc) * e; put(c); if (q > .85 && on) c.L.a = (q - .85) / .15; }, delay);
      });
      // gold threads from Uzbekistan's card to the step's cards, drawn out after the cards land
      if (hasHub && (st.arcs || []).length) keys.forEach((k, j) => { const an = m > 1 ? -span + 2 * span * j / (m - 1) : 0, a = new THREE.Vector3(0, .25, 3), b = new THREE.Vector3(Math.sin(an) * 14, .25, 3 - Math.cos(an) * 14).add(new THREE.Vector3(Math.sin(an), 0, -Math.cos(an)).multiplyScalar(-CH * .55));
        const mid = a.clone().lerp(b, .5); mid.y = 2.4; const tb = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, mid, b), 48, .08, 6), goldM); tb.castShadow = true; s.add(tb); threads.push(tb);
        const N = tb.geometry.index.count; tb.geometry.setDrawRange(0, dur ? 0 : N); if (dur) tween(800, q => tb.geometry.setDrawRange(0, Math.floor(N * q / 6) * 6), 1500 + j * 320); });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(0, 34, 34), new THREE.Vector3(0, 0, -1), dur);
    }
    return { s, go, tick: null, n: sc.st.length, min: 10, far: 400, max: 95 };
  };

  // ------------------------------------------------------------------------------------------- a passport and its visa stamps
  // An open passport on a desk. Each step turns a page: the left page says what the step is, and on the right page a rubber stamp
  // comes down once for each country (a visa: its flag and name) and each place (a round stamp).
  STY.map.passport = sc => {
    const s = stage('#ece4d6', 0, 0); s.background = skyTex('#f2ebdf', '#dccfb9'); bright(s, .9, 1.3);
    { const dt = woodTex('#c79b6b', '#8f6844'); dt.wrapS = dt.wrapT = THREE.RepeatWrapping; dt.repeat.set(3, 2); const desk = new THREE.Mesh(new THREE.BoxGeometry(90, 1, 60), new THREE.MeshStandardMaterial({ map: dt, roughness: .45 })); desk.position.y = -.5; desk.receiveShadow = true; s.add(desk); }
    const lamp = new THREE.SpotLight(0xfff2da, 700, 100, .6, .6, 1.2); lamp.position.set(-10, 40, 14); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.bias = -.0004; s.add(lamp, lamp.target);
    const PW = 12, PH = 17, CWp = 768, CHp = 1088, n = sc.st.length, Y0 = .62, EP = .014;
    const cover = mat('#1f3352', { roughness: .6 });
    [-1, 1].forEach(sd => { const c = new THREE.Mesh(new RoundedBoxGeometry(PW + .5, .3, PH + .7, 2, .12), cover); c.position.set(sd * (PW / 2 + .15), .15, 0); c.castShadow = c.receiveShadow = true; s.add(c);
      const blk = new THREE.Mesh(new THREE.BoxGeometry(PW - .1, .3, PH - .1), mat('#f3efe4', { roughness: .9 })); blk.position.set(sd * (PW / 2 + .02), .45, 0); blk.receiveShadow = true; s.add(blk); });
    const spine = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, PH + .7, 16, 1, false, 0, PI), cover); spine.rotation.x = PI / 2; spine.rotation.z = PI; spine.position.y = .2; s.add(spine);
    const guil = (g, w, h, hue) => { g.fillStyle = '#f6f3ea'; g.fillRect(0, 0, w, h); g.lineWidth = 1.4;
      for (let k = 0; k < 46; k++) { g.strokeStyle = `hsla(${hue},45%,62%,.22)`; g.beginPath(); for (let x = 0; x <= w; x += 8) { const y = h * (k + .5) / 46 + Math.sin(x / 38 + k * .7) * 14 + Math.sin(x / 13 + k) * 3; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
      g.strokeStyle = `hsla(${hue},40%,45%,.35)`; g.lineWidth = 3; g.strokeRect(26, 26, w - 52, h - 52); };
    const PT = { uz: 'VIZALAR', ru: 'ВИЗЫ', en: 'VISAS' };
    const newPage = (hue, num, back) => { const t = canvasTex(CWp, CHp, (g, w, h) => { guil(g, w, h, hue); g.fillStyle = 'rgba(40,60,90,.55)'; g.font = `800 30px ${FONT}`; g.textAlign = 'center'; g.fillText(tx(PT), w / 2, 70); g.fillText(String(num), w / 2, h - 44); });
      t.anisotropy = 8; if (back) { t.center.set(.5, .5); t.rotation = PI; } return t; };
    const pageGeo = new THREE.PlaneGeometry(PW, PH, 1, 1); pageGeo.translate(PW / 2, 0, 0);
    // what a step is, on the left page
    const textPage = (t, i) => { const st = sc.st[i] || {}, g = t.userData.c.getContext('2d'), w = CWp; g.fillStyle = '#1d2b36'; g.textAlign = 'left';
      g.font = `900 56px ${FONT}`; const nl = wrap(g, tx(st.t), 64, 190, w - 128, 64, 3); g.fillStyle = '#c0392b'; g.fillRect(64, 190 + nl * 64 - 30, 120, 8);
      g.fillStyle = '#26323d'; g.font = `600 38px ${FONT}`; wrap(g, tx(st.d), 64, 250 + nl * 64, w - 128, 50, 8);
      const its = [...stIds(st).filter(id => id !== 'UZB').map(cName), ...(st.pins || []).map(p => tx(p[2]))]; g.fillStyle = '#1f3352'; g.font = `800 36px ${FONT}`; its.slice(0, 7).forEach((nm, k) => g.fillText('✈  ' + nm, 64, 720 + k * 50)); t.needsUpdate = true; };
    const base = new THREE.Mesh(pageGeo, new THREE.MeshStandardMaterial({ map: newPage(205, 1), roughness: .9 })); base.rotation.set(-PI / 2, 0, 0); base.position.y = Y0; base.scale.x = -1; s.add(base);
    // the base left page: mirrored geometry would mirror the texture, so it is its own plane
    s.remove(base); const baseL = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshStandardMaterial({ map: newPage(205, 1), roughness: .9 })); baseL.rotation.x = -PI / 2; baseL.position.set(-PW / 2, Y0, 0); baseL.receiveShadow = true; s.add(baseL); textPage(baseL.material.map, 0);
    const leaves = Array.from({ length: n }, (_, j) => { const piv = new THREE.Group(); s.add(piv);
      const fT = newPage(200 + j * 25, 2 + j * 2), bT = newPage(200 + j * 25, 3 + j * 2, true);
      const f = new THREE.Mesh(pageGeo, new THREE.MeshStandardMaterial({ map: fT, roughness: .9 })); f.rotation.x = -PI / 2; f.position.y = .004; f.receiveShadow = true; f.castShadow = true;
      const b = new THREE.Mesh(pageGeo, new THREE.MeshStandardMaterial({ map: bT, roughness: .9 })); b.rotation.x = PI / 2; piv.add(f, b);
      if (j + 1 < n) textPage(bT, j + 1); else b.visible = true;
      return { piv, fT, bT, ang: 0, done: {} }; });
    const leafY = (j, ang) => { const yr = Y0 + (n - j) * EP, yl = Y0 + (j + 1) * EP; return yr + (yl - yr) * (ang / PI); };
    const setLeaf = (L, j) => { L.piv.rotation.z = L.ang; L.piv.position.y = leafY(j, L.ang) + Math.sin(L.ang) * 1.2; };
    leaves.forEach(setLeaf);
    // the stamps
    const INK = ['#b0283a', '#1d4f91', '#2a7a3b', '#6b2d8a', '#b85a12', '#0f6e78'];
    const SLOT = [[.28, .3], [.72, .33], [.3, .56], [.7, .6], [.3, .82], [.7, .84]];
    function stampCanvas(item, ink, st) { const c = document.createElement('canvas'); c.width = 340; c.height = 240; const g = c.getContext('2d'); g.strokeStyle = g.fillStyle = ink; g.textAlign = 'center';
      const finish = () => { g.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 500; k++) { g.globalAlpha = Math.random() * .35; g.fillRect(Math.random() * 340, Math.random() * 240, 2 + Math.random() * 3, 2); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; return c; };
      if (item.pin) { g.lineWidth = 7; g.beginPath(); g.arc(170, 120, 108, 0, 6.283); g.stroke(); g.lineWidth = 3; g.beginPath(); g.arc(170, 120, 92, 0, 6.283); g.stroke(); g.font = `800 26px ${FONT}`; g.fillText('★  ★  ★', 170, 64);
        fit(g, item.name.toUpperCase(), 170, 40, 900); g.fillText(item.name.toUpperCase(), 170, 136); g.font = `700 20px ${FONT}`; fit(g, tx(st.t), 150, 20, 700); g.fillText(tx(st.t), 170, 176); return Promise.resolve(finish()); }
      g.lineWidth = 7; rrect(g, 8, 8, 324, 224, 24); g.stroke(); g.lineWidth = 2.5; rrect(g, 20, 20, 300, 200, 16); g.stroke();
      fit(g, item.name.toUpperCase(), 190, 40, 900); g.textAlign = 'left'; g.fillText(item.name.toUpperCase(), 130, 92); g.font = `700 20px ${FONT}`; fit(g, tx(st.t), 180, 21, 700); g.fillText(tx(st.t), 130, 132);
      g.font = `800 22px ${FONT}`; g.fillText('✈ ' + tx({ uz: 'HAMKOR', ru: 'ПАРТНЁР', en: 'PARTNER' }), 130, 180);
      return flagImg(item.id).then(im => { g.save(); g.globalAlpha = .9; drawCover(g, im, 34, 60, 84, 63); g.restore(); g.lineWidth = 2; g.strokeRect(34, 60, 84, 63); return finish(); }).catch(() => finish()); }
    const stamper = new THREE.Group(); s.add(stamper);
    { const wd = new THREE.MeshStandardMaterial({ map: woodTex('#8a5a32', '#5a3a1e'), roughness: .4 }); const h = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [.9, 0], [.9, .5], [.35, .9], [.35, 2.6], [.8, 3.1], [.75, 3.7], [0, 3.9]].map(([x, y]) => new THREE.Vector2(x, y)), 32), wd); h.position.y = .5; h.castShadow = true;
      const blk = new THREE.Mesh(new THREE.BoxGeometry(3.4, .5, 2.4), mat('#3b3f46', { roughness: .5 })); blk.position.y = .25; blk.castShadow = true; stamper.add(h, blk); }
    const REST = new THREE.Vector3(PW + 5, .6, PH / 2 - 3); stamper.position.copy(REST);
    function itemsAt(st) { return [...stIds(st).filter(id => id !== 'UZB').map(id => ({ id, name: cName(id) })), ...(st.pins || []).map(p => ({ pin: p, name: tx(p[2]) }))].slice(0, 6); }
    const inkAt = (L, k, cv, rot) => { const g = L.fT.userData.c.getContext('2d'), [u, v] = SLOT[k]; g.save(); g.translate(u * CWp, v * CHp); g.rotate(rot); g.globalAlpha = 1; g.drawImage(cv, -170, -120); g.restore(); L.fT.needsUpdate = true; };
    let job = 0;
    function stampAll(i, anim) { const L = leaves[i]; if (!L) return; const st = sc.st[i] || {}, its = itemsAt(st), my = ++job;
      its.forEach((it, k) => { if (L.done[k]) return; L.done[k] = 1; const rot = (Math.sin(i * 7 + k * 3) * .18), cvP = stampCanvas(it, INK[(i + k) % INK.length], st);
        if (!anim) { cvP.then(cv => inkAt(L, k, cv, rot)); return; }
        const [u, v] = SLOT[k], P = new THREE.Vector3(u * PW, 0, -PH / 2 + v * PH), d0 = 900 + k * 1100;
        tween(1000, q => { if (my !== job) return; const from = k ? new THREE.Vector3(SLOT[k - 1][0] * PW, 0, -PH / 2 + SLOT[k - 1][1] * PH) : REST; const e = ease(Math.min(1, q / .6)); stamper.position.lerpVectors(from, P, e); stamper.position.y = Y0 + 4 * (1 - Math.max(0, (q - .6) / .4)) + (q < .6 ? 0 : 0); stamper.rotation.y = rot; }, d0);
        let inked = 0; const doInk = () => { if (inked) return; inked = 1; cvP.then(cv => inkAt(L, k, cv, rot)); }; (L.pend = L.pend || []).push(doInk); tween(200, q => { if (my !== job) return; stamper.position.y = Y0 + .05 + q * 3; doInk(); }, d0 + 1000);
        if (k === its.length - 1) tween(900, q => { if (my !== job) return; stamper.position.lerpVectors(P, REST, ease(q)); stamper.position.y = Y0 + 3 * (1 - q) + .1; }, d0 + 1250); }); }
    let cur = 0;
    function go(i, dur = 1400) { leaves.forEach(L => { if (L.pend) { L.pend.forEach(f => f()); L.pend = null; } }); job++; stamper.position.copy(REST);
      leaves.forEach((L, j) => { const want = j < i ? PI : 0; if (Math.abs(L.ang - want) < .001) return; const a0 = L.ang, dl = dur ? Math.abs(j - cur) > 1 ? 0 : 0 : 0;
        tween(dur ? 1100 : 1, q => { L.ang = a0 + (want - a0) * ease(q); setLeaf(L, j); }, dl); });
      cur = i; stampAll(i, !!dur);
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(2, 27, 15), new THREE.Vector3(1, 0, .8), dur);
    }
    return { s, go, tick: null, n: sc.st.length, min: 8, far: 300, max: 70 };
  };

  // ------------------------------------------------------------------------------------------- a post office: letters in pigeonholes
  // A wooden pigeonhole cabinet: each country and place gets its cell with a brass name plate (flag and name) when it first appears;
  // every step a letter with that flag on its stamp flies from the counter into each of the step's cells, and those cells light up.
  STY.map.post = sc => {
    const s = stage('#efe8dc', 0, 0); s.background = skyTex('#f4efe6', '#e2d7c5'); bright(s, .85, 1.3);
    const A = actors(sc), N = A.length, cols = Math.min(5, Math.max(3, Math.ceil(N / 2))), rows = Math.ceil(N / cols), CWc = 5.6, CHc = 4, DEP = 3.4, Wc = cols * CWc, Hc = rows * CHc, Y0 = 4.5;
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(160, 60), new THREE.MeshStandardMaterial({ map: grain(512, 512, '#e9dfcc', ['#e2d6c0', '#efe6d6'], 2500, 4), roughness: 1 })); wall.position.set(0, 25, -DEP - .2); s.add(wall);
    { const ft = woodTex('#9b6c43', '#5e3d22'); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(8, 6); const fl = new THREE.Mesh(new THREE.PlaneGeometry(160, 90), new THREE.MeshStandardMaterial({ map: ft, roughness: .55 })); fl.rotation.x = -PI / 2; fl.receiveShadow = true; s.add(fl); }
    const wd = new THREE.MeshStandardMaterial({ map: woodTex('#8a5a32', '#4f3119'), roughness: .42 }), back = new THREE.MeshStandardMaterial({ color: 0x3b2a1c, roughness: .8 });
    const cab = new THREE.Group(); cab.position.set(0, Y0, 0); s.add(cab);
    const bk = new THREE.Mesh(new THREE.BoxGeometry(Wc + .6, Hc + .6, .3), back); bk.position.set(0, Hc / 2, -DEP); cab.add(bk);
    for (let c = 0; c <= cols; c++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.3, Hc + .6, DEP), wd); b.position.set(-Wc / 2 + c * CWc, Hc / 2, -DEP / 2); b.castShadow = true; cab.add(b); }
    for (let r = 0; r <= rows; r++) { const b = new THREE.Mesh(new THREE.BoxGeometry(Wc + .6, .3, DEP), wd); b.position.set(0, r * CHc, -DEP / 2); b.castShadow = b.receiveShadow = true; cab.add(b); }
    const crown = new THREE.Mesh(new THREE.BoxGeometry(Wc + 1.6, .8, DEP + .8), wd); crown.position.set(0, Hc + .7, -DEP / 2); cab.add(crown);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(Wc + 1, Y0, DEP), wd); leg.position.set(0, -Y0 / 2, -DEP / 2); cab.add(leg);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.2), new THREE.MeshStandardMaterial({ roughness: .4, map: canvasTex(1024, 160, (g, w, h) => { g.fillStyle = '#1f3352'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a646'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = '#f3d27a'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, tx({ uz: 'XALQARO POCHTA', ru: 'МЕЖДУНАРОДНАЯ ПОЧТА', en: 'INTERNATIONAL POST' }), w - 80, 80, 900, SERIF); g.fillText(tx({ uz: 'XALQARO POCHTA', ru: 'МЕЖДУНАРОДНАЯ ПОЧТА', en: 'INTERNATIONAL POST' }), w / 2, h / 2 + 4); }) }));
    sign.position.set(0, Hc + 2.6, -DEP / 2 + .2); cab.add(sign);
    // the counter, with a pile of letters
    const counter = new THREE.Mesh(new RoundedBoxGeometry(18, 4, 4.5, 3, .25), wd); counter.position.set(0, 2, 13); counter.castShadow = counter.receiveShadow = true; s.add(counter);
    const ctop = new THREE.Mesh(new THREE.BoxGeometry(18.4, .25, 4.9), mat('#e8e2d4', { roughness: .4 })); ctop.position.set(0, 4.1, 13); s.add(ctop);
    const EW = 2.6, EH = 1.7, envBase = (g, w, h) => { g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, w, h); for (let x = -h; x < w; x += 36) { g.fillStyle = (x / 36) % 2 ? '#c0392b' : '#1d4f91'; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 18, 0); g.lineTo(x + 18 - 14, 14); g.lineTo(x - 14, 14); g.fill(); g.beginPath(); g.moveTo(x, h); g.lineTo(x + 18, h); g.lineTo(x + 32, h - 14); g.lineTo(x + 14, h - 14); g.fill(); } };
    const pileT = canvasTex(512, 334, envBase); { for (let k = 0; k < 6; k++) { const e = new THREE.Mesh(new THREE.BoxGeometry(EW, .05, EH), [mat('#f2eee3'), mat('#f2eee3'), new THREE.MeshStandardMaterial({ map: pileT }), mat('#f2eee3'), mat('#f2eee3'), mat('#f2eee3')]); e.position.set(-6 + Math.sin(k) * .2, 4.25 + k * .06, 13 + Math.cos(k * 2) * .2); e.rotation.y = Math.sin(k * 3) * .3; s.add(e); } }
    const cellPos = k => { const r = Math.floor(k / cols), c = k % cols; return new THREE.Vector3(-Wc / 2 + (c + .5) * CWc, Y0 + Hc - (r + .5) * CHc, 0); };
    const cells = A.map((a, k) => { const P = cellPos(k);
      const glowP = new THREE.Mesh(new THREE.PlaneGeometry(CWc - .4, CHc - .4), new THREE.MeshStandardMaterial({ color: 0x2a1d12, emissive: 0xffc46b, emissiveIntensity: 0, roughness: .9 })); glowP.position.set(P.x, P.y, -DEP + .17); s.add(glowP);
      const pt = canvasTex(640, 150, () => {}), paint = im => { const g = pt.userData.c.getContext('2d'), w = 640, h = 150; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f1d98a'); gr.addColorStop(.5, '#c9a646'); gr.addColorStop(1, '#a8862e'); g.fillStyle = gr; rrect(g, 0, 0, w, h, 26); g.fill();
        g.fillStyle = 'rgba(60,40,10,.35)'; g.beginPath(); g.arc(24, h / 2, 7, 0, 6.283); g.arc(w - 24, h / 2, 7, 0, 6.283); g.fill();
        if (im) { drawCover(g, im, 46, 26, 132, 98); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 3; g.strokeRect(46, 26, 132, 98); } else { g.font = `80px ${EMO}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('📍', 110, h / 2 + 4); }
        g.fillStyle = '#2b1d0a'; g.textAlign = 'left'; g.textBaseline = 'middle'; fit(g, a.name, w - 230, 66, 900); g.fillText(a.name, 200, h / 2 + 3); pt.needsUpdate = true; };
      paint(null); if (a.id) flagImg(a.id).then(paint).catch(() => {});
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.08), new THREE.MeshStandardMaterial({ map: pt, metalness: .55, roughness: .35 })); plate.position.set(P.x, P.y - CHc / 2 + .78, .06); plate.scale.setScalar(.001); s.add(plate);
      const L = lab(`<b>${esc(a.name)}</b>`, P.clone().add(new THREE.Vector3(0, 1.2, .5)), 'nd'); L.a = 0;
      const lt = canvasTex(512, 334, (g, w, h) => envBase(g, w, h)), lpaint = im => { const g = lt.userData.c.getContext('2d'); envBase(g, 512, 334); g.fillStyle = '#fff'; g.fillRect(380, 40, 96, 80); g.strokeStyle = '#999'; g.setLineDash([6, 4]); g.strokeRect(380, 40, 96, 80); g.setLineDash([]);
        if (im) drawCover(g, im, 386, 46, 84, 68); else { g.font = `50px ${EMO}`; g.textAlign = 'center'; g.fillText('📍', 428, 100); }
        g.fillStyle = '#1d2b36'; g.textAlign = 'left'; g.font = `800 44px ${FONT}`; fit(g, a.name, 320, 46, 800); g.fillText(a.name, 50, 200); g.fillStyle = 'rgba(30,40,50,.35)'; g.fillRect(50, 230, 300, 4); g.fillRect(50, 268, 240, 4); lt.needsUpdate = true; };
      lpaint(null); if (a.id) flagImg(a.id).then(lpaint).catch(() => {});
      const lm = [mat('#f2eee3'), mat('#f2eee3'), mat('#f2eee3'), mat('#f2eee3'), new THREE.MeshStandardMaterial({ map: lt, roughness: .7 }), mat('#f2eee3')];
      const letters = Array.from({ length: sc.st.length }, (_, j) => { const e = new THREE.Mesh(new THREE.BoxGeometry(EW, EH, .05), lm); e.castShadow = true; e.visible = false; s.add(e); return e; });
      return { a, P, glowP, plate, L, letters, shown: 0, on: 0, open: 0 }; });
    const inCell = (c, j) => new THREE.Vector3(c.P.x - .9 + j * .45, c.P.y - CHc / 2 + .15 + EH / 2, -DEP + .9 + j * .35);
    const SRC = new THREE.Vector3(-6, 4.6, 13);
    function go(i, dur = 1400) { const st = sc.st[i] || {}, keys = keysAt(st); let order = 0;
      cells.forEach(c => { const want = sc.st.slice(0, i + 1).filter(q => keysAt(q).includes(c.a.key)).length, open = want > 0 || sc.st.slice(0, i + 1).some(q => keysAt(q).includes(c.a.key)) ? 1 : 0, on = keys.includes(c.a.key) ? 1 : 0;
        if (open !== c.open) { const o0 = c.open; c.open = open; tween(dur ? 600 : 1, q => c.plate.scale.setScalar(Math.max(.001, o0 + (open - o0) * ease(q))), 0); }
        if (on !== c.on) { const g0 = c.glowP.material.emissiveIntensity; c.on = on; tween(dur ? 900 : 1, q => { c.glowP.material.emissiveIntensity = g0 + (on * .55 - g0) * q; }, 0); }
        c.L.a = 0;   // the brass plate names the cell
        c.letters.forEach((e, j) => { if (j >= want) { e.visible = false; return; } e.visible = true; const P = inCell(c, j);
          if (j < c.shown || !dur) { e.position.copy(P); e.rotation.set(-.25, .1, 0); return; }
          const d0 = 300 + (order++) * 450; e.position.copy(SRC); e.rotation.set(-PI / 2, 0, 0); e.visible = false;
          tween(1300, q => { e.visible = true; const k = ease(q); e.position.lerpVectors(SRC, P, k); e.position.y += Math.sin(q * PI) * 5; e.position.z += Math.sin(q * PI) * 2; e.rotation.set(lerpAng(-PI / 2, -.25, k), Math.sin(q * PI * 2) * .5 + .1 * k, Math.sin(q * PI) * .6); }, d0); });
        c.shown = want; });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(3, Y0 + Hc * .55 + 3, Hc + 26), new THREE.Vector3(0, Y0 + Hc * .45, 0), dur);
    }
    return { s, go, tick: null, n: sc.st.length, min: 8, far: 300, max: 80 };
  };

  // ------------------------------------------------------------------------------------------- a jigsaw of flags
  // Each country is a jigsaw piece with its flag; a step's members fly in and click into the tray, the others lift out and wait beside
  // it. The last piece in the tray is plain and says where the step happened (its places) or what it is.
  STY.map.jigsaw = sc => {
    const s = stage('#eef1f4', 0, 0); s.background = skyTex('#e8f0f6', '#f7f4ee'); bright(s, .9, 1.35);
    { const ft = woodTex('#d8b98d', '#a9865d'); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(4, 3); const t = new THREE.Mesh(new THREE.BoxGeometry(120, 1, 80), new THREE.MeshStandardMaterial({ map: ft, roughness: .5 })); t.position.y = -.5; t.receiveShadow = true; s.add(t); }
    const lamp = new THREE.SpotLight(0xffffff, 800, 120, .65, .6, 1.2); lamp.position.set(-8, 46, 18); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.bias = -.0004; s.add(lamp, lamp.target);
    const A = actors(sc, false), N = A.length + 1, cols = Math.ceil(Math.sqrt(N * 1.6)), rows = Math.ceil(N / cols), P = 6.4, TWd = cols * P, THd = rows * P;
    const tray = new THREE.Mesh(new RoundedBoxGeometry(TWd + 2.4, .6, THd + 2.4, 3, .3), mat('#2f4a63', { roughness: .7 })); tray.position.y = .3; tray.receiveShadow = true; s.add(tray);
    const inset = new THREE.Mesh(new THREE.PlaneGeometry(TWd, THd), new THREE.MeshStandardMaterial({ color: 0x24394d, roughness: .95 })); inset.rotation.x = -PI / 2; inset.position.y = .61; inset.receiveShadow = true; s.add(inset);
    // the edges: +1 a tab, -1 a socket, 0 the tray's border; neighbours share each edge with opposite signs
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const H = Array.from({ length: rows }, () => Array.from({ length: cols }, () => rnd() < .5 ? 1 : -1)), Vv = Array.from({ length: rows }, () => Array.from({ length: cols }, () => rnd() < .5 ? 1 : -1));
    function pieceGeo(r, c) { const h = P / 2, sh = new THREE.Shape(), right = c < cols - 1 ? H[r][c] : 0, left = c > 0 ? -H[r][c - 1] : 0, bottom = r < rows - 1 ? Vv[r][c] : 0, top = r > 0 ? -Vv[r - 1][c] : 0;
      const edge = (ax, ay, bx, by, t) => { if (!t) { sh.lineTo(bx, by); return; } const dx = bx - ax, dy = by - ay, nx = dy, ny = -dx, Q = (u, v) => [ax + dx * u + nx * v * t, ay + dy * u + ny * v * t];
        sh.lineTo(...Q(.36, 0)); sh.bezierCurveTo(...Q(.42, .1), ...Q(.26, .3), ...Q(.5, .3)); sh.bezierCurveTo(...Q(.74, .3), ...Q(.58, .1), ...Q(.64, 0)); sh.lineTo(bx, by); };
      // counter-clockwise in the shape's plane (y up = towards the far side of the tray once laid flat)
      sh.moveTo(-h, -h); edge(-h, -h, h, -h, bottom); edge(h, -h, h, h, right); edge(h, h, -h, h, top); edge(-h, h, -h, -h, left);
      const g = new THREE.ExtrudeGeometry(sh, { depth: .45, bevelEnabled: true, bevelThickness: .08, bevelSize: .08, bevelSegments: 2, curveSegments: 10 });
      const p = g.attributes.position, uv = g.attributes.uv; for (let k = 0; k < p.count; k++) uv.setXY(k, (p.getX(k) + h) / P, (p.getY(k) + h) / P); uv.needsUpdate = true; g.computeVertexNormals(); return g; }
    const slotPos = k => { const r = Math.floor(k / cols), c = k % cols; return { r, c, p: new THREE.Vector3(-TWd / 2 + (c + .5) * P, .62, -THd / 2 + (r + .5) * P) }; };
    const side = mat('#e9e3d6', { roughness: .6 });
    const mkPiece = (k, paint) => { const { r, c, p } = slotPos(k), t = canvasTex(512, 512, () => {}); paint(t); const m = new THREE.Mesh(pieceGeo(r, c), [new THREE.MeshStandardMaterial({ map: t, roughness: .45 }), side]);
      m.rotation.x = -PI / 2; m.castShadow = true; m.receiveShadow = true; const g = new THREE.Group(); g.add(m); s.add(g); return { g, t, home: p, r, c }; };
    const out = k => { const a = (k / Math.max(1, A.length)) * PI * 2 + .4, R = Math.max(TWd, THd) / 2 + 9; return new THREE.Vector3(Math.cos(a) * R * 1.25, .1, Math.sin(a) * R * .9 + 2); };
    const pieces = A.map((a, k) => { const pc = mkPiece(k, t => { const g = t.userData.c.getContext('2d'); g.fillStyle = '#ddd'; g.fillRect(0, 0, 512, 512); });
      const paint = im => { const g = pc.t.userData.c.getContext('2d'); g.fillStyle = '#e6e1d6'; g.fillRect(0, 0, 512, 512); if (im) drawCover(g, im, 0, 0, 512, 512);
        g.fillStyle = 'rgba(255,255,255,.92)'; rrect(g, 30, 330, 452, 130, 24); g.fill(); g.fillStyle = '#1d2b36'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, a.name, 420, 86, 900); g.fillText(a.name, 256, 397); pc.t.needsUpdate = true; };
      paint(null); flagImg(a.id).then(paint).catch(() => {});
      const L = { a: 0 };
      Object.assign(pc, { a, L, cur: out(k), in: false, k, yaw: (k % 3 - 1) * .4 }); pc.g.position.copy(pc.cur); pc.g.rotation.y = pc.yaw; return pc; });
    const title = mkPiece(A.length, t => {}); title.g.position.copy(title.home);
    const paintTitle = st => { const g = title.t.userData.c.getContext('2d'); g.fillStyle = '#fbf7ec'; g.fillRect(0, 0, 512, 512); g.fillStyle = '#c9a646'; g.fillRect(0, 0, 512, 22); g.fillRect(0, 490, 512, 22);
      const lines = (st.pins || []).length ? st.pins.map(p => tx(p[2])) : [tx(st.t)]; g.fillStyle = '#1d2b36'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `120px ${EMO}`; g.fillText((st.pins || []).length ? '📍' : '🧩', 256, 140);
      g.font = `900 58px ${FONT}`; lines.slice(0, 3).forEach((ln, k) => { fit(g, ln, 440, 58, 900); g.fillText(ln, 256, 270 + k * 74); }); title.t.needsUpdate = true; };
    function go(i, dur = 1400) { const st = sc.st[i] || {}, ids = stIds(st); let order = 0; paintTitle(st);
      pieces.forEach(pc => { const want = ids.includes(pc.a.id); pc.L.a = want ? 1 : 0; if (want === pc.in && dur) return; pc.in = want; const a = pc.g.position.clone(), b = want ? pc.home : out(pc.k), y0 = pc.g.rotation.y, y1 = want ? 0 : pc.yaw;
        tween(dur ? 1200 : 1, q => { const e = ease(q); pc.g.position.lerpVectors(a, b, e); pc.g.position.y += Math.sin(q * PI) * 5; pc.g.rotation.y = y0 + (y1 - y0) * e; pc.g.rotation.z = Math.sin(q * PI) * .25; }, dur && want ? 200 + (order++) * 260 : 0); });
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(0, THd + 20, THd + 15), new THREE.Vector3(0, 0, 2), dur);
    }
    return { s, go, tick: null, n: sc.st.length, min: 10, far: 300, max: 90 };
  };

  // ------------------------------------------------------------------------------------------- a railway route with big flags
  // owner 2026-12-24: "make flags bigger, gears not needed, make some kind of route idea". One railway runs west to east through a
  // station for each country (a real passenger car, Sketchfab CC BY, pulls the train). A step raises its countries' flags up their
  // poles, the train runs from one end of the step's stretch to the other while the track behind it turns gold, and the step's places
  // stand as signposts along that stretch.
  STY.map.route = sc => {
    const s = stage('#eef2ec', 0, 0); s.background = skyTex('#9cc8ec', '#f4f1e8', '#d8e8f2'); bright(s, .85, 1.5);
    const A = actors(sc, false).sort((p, q) => (LONW[p.id] ?? 60) - (LONW[q.id] ?? 60)), n = A.length, GAP = 23, LEN = (n - 1) * GAP;
    const gT = grain(512, 512, '#c9d6a3', ['#bccb92', '#d3deaf', '#b5c48a'], 6000, 3); gT.wrapS = gT.wrapT = THREE.RepeatWrapping; gT.repeat.set(40, 20);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(LEN + 400, 300), new THREE.MeshStandardMaterial({ map: gT, roughness: 1 })); ground.rotation.x = -PI / 2; ground.receiveShadow = true; s.add(ground);
    const sun = s.userData.sun; if (sun) { sun.position.set(-30, 60, 40); sun.intensity = 2.2; const c = sun.shadow.camera; c.left = -LEN / 2 - 30; c.right = LEN / 2 + 30; c.top = 40; c.bottom = -40; c.far = 200; c.updateProjectionMatrix(); sun.castShadow = true; }
    const X0 = -LEN / 2 - 26, X1 = LEN / 2 + 26, zAt = x => Math.sin(x * .06) * 5;
    const pts = []; for (let x = X0; x <= X1 + .01; x += 4) pts.push(new THREE.Vector3(x, 0, zAt(x)));
    const cur = new THREE.CatmullRomCurve3(pts), TL = cur.getLength(), uAtX = x => { let lo = 0, hi = 1; for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; cur.getPointAt(m).x < x ? lo = m : hi = m; } return (lo + hi) / 2; };
    // ballast, sleepers and two rails
    const ball = new THREE.Mesh(new THREE.TubeGeometry(cur, 300, 2.2, 4, false), new THREE.MeshStandardMaterial({ map: grain(256, 256, '#9a948a', ['#8a847a', '#aaa49a', '#7d776e'], 4000, 2), roughness: 1 }));
    ball.geometry.scale(1, .18, 1); ball.receiveShadow = true; s.add(ball);
    const NS = Math.floor(TL / 1.1), sl = new THREE.InstancedMesh(new THREE.BoxGeometry(.5, .22, 3.4), new THREE.MeshStandardMaterial({ map: woodTex('#6e5038', '#4a3524'), roughness: .9 }), NS), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0);
    for (let k = 0; k < NS; k++) { const u = (k + .5) / NS, p = cur.getPointAt(u), t = cur.getTangentAt(u); Q.setFromAxisAngle(Y, Math.atan2(-t.z, t.x)); M4.compose(p.clone().setY(.45), Q, new THREE.Vector3(1, 1, 1)); sl.setMatrixAt(k, M4); }
    sl.receiveShadow = true; s.add(sl);
    const railM = new THREE.MeshStandardMaterial({ color: 0x9aa3ab, metalness: .9, roughness: .3 });
    const side = d => new THREE.CatmullRomCurve3(pts.map((p, k) => { const t = cur.getTangentAt(Math.min(1, k / (pts.length - 1))); return p.clone().add(new THREE.Vector3(-t.z, 0, t.x).normalize().multiplyScalar(d)).setY(.68); }));
    [-1.1, 1.1].forEach(d => { const r = new THREE.Mesh(new THREE.TubeGeometry(side(d), 300, .09, 5, false), railM); r.castShadow = true; s.add(r); });
    // the gold line of the step's stretch, drawn behind the train
    const gold = new THREE.Mesh(new THREE.TubeGeometry(cur, 600, .45, 6, false), new THREE.MeshStandardMaterial({ color: 0xf2c24b, emissive: 0x8a5a00, emissiveIntensity: .7, metalness: .6, roughness: .3 }));
    gold.geometry.scale(1, .3, 1); gold.position.y = .58; gold.geometry.setDrawRange(0, 0); s.add(gold); const GN = gold.geometry.index.count, gAt = u => Math.floor(GN * u / 6) * 6;
    // stations: a platform, a tall pole with a big waving flag, a name board
    const plat = mat('#e8e4dc', { roughness: .8 }), poleM = mat('#dfe3e7', { metalness: .8, roughness: .3 }), FW = 10.5, FH = 7, PH = 21;
    const S = A.map((a, k) => { const x = -LEN / 2 + k * GAP, u = uAtX(x), p = cur.getPointAt(u), t = cur.getTangentAt(u), nrm = new THREE.Vector3(-t.z, 0, t.x).normalize(), g = new THREE.Group(); g.position.copy(p.clone().add(nrm.clone().multiplyScalar(-5.2))); g.rotation.y = Math.atan2(-t.z, t.x); s.add(g);
      const pl = new THREE.Mesh(new RoundedBoxGeometry(12, 1, 4.2, 2, .15), plat); pl.position.y = .5; pl.castShadow = pl.receiveShadow = true; g.add(pl);
      const edge = new THREE.Mesh(new THREE.BoxGeometry(12, .06, .35), mat('#f2c230')); edge.position.set(0, 1.03, 1.9); g.add(edge);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.16, .22, PH, 12), poleM); pole.position.set(-4.6, 1 + PH / 2, -.6); pole.castShadow = true; g.add(pole);
      const ball2 = new THREE.Mesh(new THREE.SphereGeometry(.35, 16, 12), mat('#d9b44a', { metalness: .9, roughness: .25 })); ball2.position.set(-4.6, 1 + PH + .3, -.6); g.add(ball2);
      const cl = clothOf(isoFlag(a.id), FW, FH); cl.position.set(-4.45, 3.2, -.6); g.add(cl);
      const bt = plate(a.name, '#1f6b8f'), bd = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.6), new THREE.MeshStandardMaterial({ map: bt, roughness: .5 })); bd.position.set(1.6, 3.6, -.9); g.add(bd);
      const bk = new THREE.Mesh(new THREE.BoxGeometry(6.6, 1.8, .15), mat('#2b3a46')); bk.position.set(1.6, 3.6, -1); g.add(bk);
      [-1.2, 4.4].forEach(dx => { const pp = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 3, 8), mat('#2b3a46')); pp.position.set(dx, 2.2, -1); g.add(pp); });
      const L = lab(`<b>${esc(a.name)}</b>`, () => g.localToWorld(new THREE.Vector3(-1, 3.2 + cl.position.y - 3.2 + FH + .6, -.6)), 'nd big'); L.a = 0;
      return { a, k, u, g, cl, L, up: 0, x }; });
    const putFlag = (st, v) => { st.up = v; st.cl.position.y = 3.2 + v * (PH - FH - 2.6); st.cl.material.color.setScalar(.45 + .55 * v); };
    S.forEach(st => putFlag(st, 0));
    // the train: three passenger cars
    const train = new THREE.Group(); s.add(train); const cars = []; let CARL = 9;
    const fitCar = (m, L) => { const b = new THREE.Box3().setFromObject(m), sz = b.getSize(new THREE.Vector3()), longX = sz.x >= sz.z; m.scale.multiplyScalar(L / Math.max(sz.x, sz.z)); m.updateMatrixWorld(true);
      const b1 = new THREE.Box3().setFromObject(m), c = b1.getCenter(new THREE.Vector3()); m.position.set(-c.x, -b1.min.y, -c.z); m.traverse(q => { if (q.isMesh) q.castShadow = true; });
      const w = new THREE.Group(), inner = new THREE.Group(); inner.add(m); if (!longX) inner.rotation.y = PI / 2; w.add(inner); s.add(w); return w; };
    // the CHS2 locomotive at the head, two passenger cars behind it
    Promise.all([model('chs2').catch(() => null), model('pcar')]).then(([loco, car]) => { CARL = 9.4; if (loco) cars.push(fitCar(loco, 9)); [0, 1].forEach(j => cars.push(fitCar(j ? car.clone() : car, 9))); placeTrain(tu, tdir); }).catch(() => {});
    let tu = uAtX(-LEN / 2) , tdir = 1;
    function placeTrain(u, dir) { tu = u; tdir = dir; cars.forEach((w, j) => { const uj = clamp(u - dir * j * CARL / TL, 0, 1), p = cur.getPointAt(uj), t = cur.getTangentAt(uj); w.position.copy(p).setY(.72); w.rotation.y = Math.atan2(-t.z, t.x) + (dir < 0 ? PI : 0); }); }
    // signposts for the step's places
    const posts = [];
    const signpost = (name, u) => { const p = cur.getPointAt(u), t = cur.getTangentAt(u), nrm = new THREE.Vector3(-t.z, 0, t.x).normalize(), g = new THREE.Group(); g.position.copy(p.clone().add(nrm.multiplyScalar(4.2))); s.add(g);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 5, 8), mat('#6b4a2e')); pole.position.y = 2.5; g.add(pole);
      const bd = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.4, .18), [mat('#f4efe2'), mat('#f4efe2'), mat('#f4efe2'), mat('#f4efe2'), new THREE.MeshStandardMaterial({ map: plate(name, '#c0392b') }), mat('#f4efe2')]); bd.position.y = 4.6; bd.rotation.y = Math.atan2(-t.z, t.x); bd.castShadow = true; g.add(bd);
      g.scale.setScalar(.001); posts.push(g); return g; };
    let job = 0;
    function go(i, dur = 1400) { const st = sc.st[i] || {}, ids = stIds(st), my = ++job;
      posts.splice(0).forEach(g => s.remove(g));
      S.forEach(q => { const on = ids.includes(q.a.id) ? 1 : 0; q.L.a = on; const v0 = q.up; if (Math.abs(v0 - on) < .01) return; tween(dur ? 1800 : 1, e => putFlag(q, v0 + (on - v0) * ease(e)), on && dur ? 200 + q.k * 90 : 0); });
      const act = S.filter(q => ids.includes(q.a.id)); if (!act.length) return;
      let a = act[0], b = act[act.length - 1]; const uz = act.find(q => q.a.id === 'UZB');
      if (uz && uz === b && act.length > 1) { const t = a; a = b; b = t; } else if (!uz || (uz !== a)) { const t = a; a = b; b = t; }   // from Uzbekistan when it is an end, otherwise east to west
      const ua = a.u, ub = b.u, dir = ub >= ua ? 1 : -1, moving = act.length > 1 && ((st.arcs || []).length || (st.pins || []).length);
      // the places along the stretch, in their order
      const pins = (st.pins || []).map(p => tx(p[2])); pins.forEach((nm, k) => { const uu = act.length > 1 ? ua + (ub - ua) * (k + .5) / pins.length : clamp(ua + (k - (pins.length - 1) / 2) * 7 / TL + 4 / TL, 0, 1); const g = signpost(nm, uu); tween(dur ? 600 : 1, e => g.scale.setScalar(Math.max(.001, ease(e))), dur ? 900 + k * 500 : 0); });
      const lo = Math.min(ua, ub), hi = Math.max(ua, ub);
      if (moving) { gold.geometry.setDrawRange(gAt(dir > 0 ? lo : lo), 0); placeTrain(ua, dir);
        tween(dur ? 5200 : 1, e => { if (my !== job) return; const q = ease(e), u = ua + (ub - ua) * q; placeTrain(u, dir); const s0 = Math.min(ua, u), s1 = Math.max(ua, u); gold.geometry.setDrawRange(gAt(s0), Math.max(0, gAt(s1) - gAt(s0))); }, dur ? 600 : 0);
      } else { gold.geometry.setDrawRange(0, 0); placeTrain(clamp(a.u + 6 / TL, 0, 1), 1); }
      const mid = cur.getPointAt((lo + hi) / 2), span = Math.max(30, cur.getPointAt(hi).x - cur.getPointAt(lo).x + 26);
      camAt(new THREE.Vector3(mid.x, span * .14 + 9, mid.z + span * .6 + 12), new THREE.Vector3(mid.x, 10, mid.z - 3), dur);
    }
    function tick(t) { S.forEach(q => q.cl.userData.wave(t, q.k)); }
    return { s, go, tick, n: sc.st.length, min: 12, far: 900, max: 160 };
  };

  // ------------------------------------------------------------------------------------------- the Aral Sea as a cut-open diorama
  // owner 2026-12-24: "what is this? swimming pool? use a different idea". A geologist's model of the Aral basin on a table, cut open
  // at the front so the water's depth shows against the layers of the seabed. The Amu Darya and the Syr Darya flow into it; then they
  // are led off into cotton fields, the water drops to the bottom and the fishing boat of Mo'ynoq (a real model, Sketchfab CC BY) is left
  // on the dry, salty seabed; at the end the flags of the five states of the Aral fund rise behind it.
  STY.map.aral = sc => {
    const s = stage('#efe9de', 0, 0); s.background = skyTex('#f5f0e6', '#e0d4bf'); bright(s, .7, 1.1);
    { const ft = woodTex('#8a5a32', '#4f3119'); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(3, 2); const tb = new THREE.Mesh(new RoundedBoxGeometry(96, 2, 70, 3, .6), new THREE.MeshStandardMaterial({ map: ft, roughness: .35 })); tb.position.y = -5; tb.receiveShadow = true; s.add(tb); }
    const lamp = new THREE.SpotLight(0xfff3dc, 650, 160, .7, .6, 1.1); lamp.position.set(-14, 62, 30); lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.bias = -.0004; s.add(lamp, lamp.target);
    const BW = 64, BD = 44, NX = 128, NZ = 88, YB = -4, TOP = 5, FULL = 3.6, LOW = -1.6;
    // the basin: an oval bowl, deepest towards the west as the real sea was, cut by the front edge
    const CX = -2, CZ = 6, RX = 25, RZ = 17;
    const hAt = (x, z) => { const dx = (x - CX) / RX, dz = (z - CZ) / RZ, r = Math.sqrt(dx * dx + dz * dz), w = Math.sin(x * .31) * Math.cos(z * .27) * .35 + Math.sin(x * .9 + z * .7) * .12;
      const bowl = r < 1 ? Math.pow(Math.cos(r * PI / 2), .7) : 0, deep = 1 + .35 * clamp(-(x - CX) / RX, -1, 1); return TOP + w * (1 - bowl * .6) - bowl * 7.6 * deep; };
    const geo = new THREE.PlaneGeometry(BW, BD, NX, NZ); geo.rotateX(-PI / 2); const P = geo.attributes.position, col = new Float32Array(P.count * 3), cSand = new THREE.Color('#c9a66e'), cBed = new THREE.Color('#a8977a'), cSalt = new THREE.Color('#f1ece2');
    for (let k = 0; k < P.count; k++) { const x = P.getX(k), z = P.getZ(k), h = hAt(x, z); P.setY(k, h); (h > FULL + .3 ? cSand : cBed).toArray(col, k * 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
    const crackT = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(90,70,45,.45)'; g.lineWidth = 2; let r = 3; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
      for (let k = 0; k < 340; k++) { let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 4; j++) { x += (rnd() - .5) * 70; y += (rnd() - .5) * 70; g.lineTo(x, y); } g.stroke(); } });
    crackT.wrapS = crackT.wrapT = THREE.RepeatWrapping; crackT.repeat.set(6, 4);
    const land = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: crackT, vertexColors: true, roughness: 1 })); land.castShadow = land.receiveShadow = true; s.add(land);
    // the cut faces with the layers of the ground
    const strata = canvasTex(256, 512, (g, w, h) => { const B = ['#c9a878', '#b28c5e', '#d8bf92', '#9c7a52', '#c3a273', '#8d6c49', '#b89a6c', '#7a5c3e']; let y = 0, k = 0; while (y < h) { const t = 18 + (k * 37 % 40); g.fillStyle = B[k % B.length]; g.fillRect(0, y, w, t); y += t; k++; }
      for (let j = 0; j < 1500; j++) { g.fillStyle = `rgba(0,0,0,${Math.random() * .12})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
    strata.wrapS = THREE.RepeatWrapping; const stM = new THREE.MeshStandardMaterial({ map: strata, roughness: .95 });
    const wallAlong = (pts) => { const pos = [], uv = [], idx = []; pts.forEach(([x, z], k) => { const h = hAt(x, z), u = k / 8; pos.push(x, YB, z, x, h, z); uv.push(u, 0, u, (h - YB) / (TOP - YB + 1)); if (k) { const a = k * 2 - 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const m = new THREE.Mesh(g, stM); m.material.side = THREE.DoubleSide; m.receiveShadow = true; s.add(m); };
    const line = (x0, z0, x1, z1, N) => Array.from({ length: N + 1 }, (_, k) => [x0 + (x1 - x0) * k / N, z0 + (z1 - z0) * k / N]);
    wallAlong(line(-BW / 2, BD / 2, BW / 2, BD / 2, NX)); wallAlong(line(BW / 2, BD / 2, BW / 2, -BD / 2, NZ)); wallAlong(line(BW / 2, -BD / 2, -BW / 2, -BD / 2, NX)); wallAlong(line(-BW / 2, -BD / 2, -BW / 2, BD / 2, NZ));
    const base = new THREE.Mesh(new THREE.BoxGeometry(BW + .6, .5, BD + .6), mat('#2e2a26')); base.position.y = YB - .25; s.add(base);
    // the water: a surface and, at the cut, its front face down to the seabed
    const wavT = canvasTex(512, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2f86b5'); gr.addColorStop(1, '#3fa3c9'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let k = 0; k < 700; k++) { const x = Math.random() * w, y = Math.random() * h, l = 6 + Math.random() * 18; g.strokeStyle = `rgba(255,255,255,${.06 + Math.random() * .16})`; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 2, x + l, y); g.stroke(); } });
    wavT.wrapS = wavT.wrapT = THREE.RepeatWrapping; wavT.repeat.set(4, 3);
    const water = new THREE.Mesh(new THREE.PlaneGeometry(BW - .2, BD - .2), new THREE.MeshStandardMaterial({ map: wavT, roughness: .12, metalness: .15, transparent: true, opacity: .9 })); water.rotation.x = -PI / 2; s.add(water);
    const FN = NX, fpos = new Float32Array((FN + 1) * 6), fgeo = new THREE.BufferGeometry(); fgeo.setAttribute('position', new THREE.BufferAttribute(fpos, 3)); { const idx = []; for (let k = 0; k < FN; k++) { const a = k * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } fgeo.setIndex(idx); }
    const front = new THREE.Mesh(fgeo, new THREE.MeshStandardMaterial({ color: 0x2a7fb0, transparent: true, opacity: .78, roughness: .1, side: THREE.DoubleSide })); s.add(front);
    let LV = FULL;
    const putWater = () => { water.position.y = LV; const zf = BD / 2 + .02; for (let k = 0; k <= FN; k++) { const x = -BW / 2 + BW * k / FN, h = hAt(x, BD / 2), top = Math.max(h, LV); fpos.set([x, h, zf, x, top, zf], k * 6); } fgeo.attributes.position.needsUpdate = true; fgeo.computeBoundingSphere(); };
    putWater();
    // the rivers: blue ribbons on the land from the south-east (Amu Darya) and the east (Syr Darya) to the shore
    const flowT = canvasTex(256, 64, (g, w, h) => { g.fillStyle = '#3d98c6'; g.fillRect(0, 0, w, h); for (let k = 0; k < 60; k++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .35})`; g.fillRect(Math.random() * w, Math.random() * h, 10 + Math.random() * 20, 2); } });
    flowT.wrapS = flowT.wrapT = THREE.RepeatWrapping; flowT.repeat.set(10, 1);
    const ribbon = (xz, w) => { const c = new THREE.CatmullRomCurve3(xz.map(([x, z]) => new THREE.Vector3(x, hAt(x, z) + .12, z))), N = 90, pos = [], uv = [], idx = [];
      for (let k = 0; k <= N; k++) { const u = k / N, p = c.getPointAt(u), t = c.getTangentAt(u), nx = -t.z, nz = t.x, l = Math.hypot(nx, nz) || 1; [-1, 1].forEach(sd => { const x = p.x + sd * nx / l * w, z = p.z + sd * nz / l * w; pos.push(x, Math.max(hAt(x, z), p.y - .1) + .4, z); uv.push(u * 6, sd > 0 ? 1 : 0); }); if (k) { const a = k * 2 - 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: flowT, roughness: .15, metalness: .1 })); m.receiveShadow = true; s.add(m); return { m, c, N: idx.length }; };
    const amu = ribbon([[31, 19], [26, 16], [21, 15], [17, 12.5], [13, 11]], 1.5), syr = ribbon([[31, -17], [26, -13], [21, -10], [16, -6], [13, -3]], 1.3);
    const LA = lab(`<b>${esc(tx({ uz: 'Amudaryo', ru: 'Амударья', en: 'Amu Darya' }))}</b>`, new THREE.Vector3(27, 7.5, 17), 'place'), LSy = lab(`<b>${esc(tx({ uz: 'Sirdaryo', ru: 'Сырдарья', en: 'Syr Darya' }))}</b>`, new THREE.Vector3(27, 7.5, -15), 'place');
    // cotton fields and their canals, for step 3
    const rowT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#8c6b45'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { g.fillStyle = '#4f8f3a'; g.fillRect(0, y, w, 9); for (let x = 0; x < w; x += 12) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + (y % 32 ? 6 : 0) + 2, y + 4, 2.4, 0, 6.283); g.fill(); } } });
    rowT.wrapS = rowT.wrapT = THREE.RepeatWrapping;
    const fields = [[25, 8, 9, 7], [24, -7, 8, 6], [28, 1, 6, 6], [19, 19, 7, 4.5]].map(([x, z, w, d]) => { const t = rowT.clone(); t.needsUpdate = true; t.repeat.set(w / 3, d / 3); const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: t, roughness: 1 })); f.rotation.x = -PI / 2; f.position.set(x, hAt(x, z) + .16, z); f.scale.setScalar(.001); f.receiveShadow = true; s.add(f); return f; });
    const canals = [ribbon([[26, 16], [26, 12], [25, 8]], .35), ribbon([[26, -13], [25, -10], [24, -7]], .35), ribbon([[21, 15], [20, 18], [19, 19]], .3)]; canals.forEach(c => c.m.geometry.setDrawRange(0, 0));
    const LF = lab(`<b>${esc(tx({ uz: "Paxta dalalari", ru: 'Хлопковые поля', en: 'Cotton fields' }))}</b>`, new THREE.Vector3(26, 8, 3), 'place'); LF.a = 0;
    // Mo'ynoq: a few houses and a pier on the southern shore, and its fishing boats
    const MO = new THREE.Vector3(-8, 0, 21);
    for (let k = 0; k < 9; k++) { const x = MO.x - 4 + (k % 3) * 1.6 + Math.sin(k) * .3, z = MO.z - .4 + Math.floor(k / 3) * 1.2, h = hAt(x, z); const hs = new THREE.Mesh(new THREE.BoxGeometry(1, .7, .8), mat(['#f2ead9', '#e8d9bd', '#f6f0e4'][k % 3])); hs.position.set(x, h + .35, z); hs.castShadow = true; s.add(hs); const rf = new THREE.Mesh(new THREE.ConeGeometry(.75, .45, 4), mat(['#5f7f9a', '#8a5a3c', '#6b8f5a'][k % 3])); rf.rotation.y = PI / 4; rf.position.set(x, h + .92, z); s.add(rf); }
    const LM = lab(`<b>${esc(tx({ uz: "Mo'ynoq", ru: 'Муйнак', en: 'Moynaq' }))}</b>`, MO.clone().add(new THREE.Vector3(-2.5, hAt(MO.x, MO.z) + 2.6, 0)), 'place');
    const BOATS = [[-3, 13, .4], [2, 15.5, -.5]].map(([x, z, yaw]) => { const g = new THREE.Group(); g.rotation.y = yaw; s.add(g); return { x, z, g, bed: hAt(x, z) }; });
    model('rboat').then(m => { const b0 = new THREE.Box3().setFromObject(m), sz = b0.getSize(new THREE.Vector3()), k = 4.4 / Math.max(sz.x, sz.z); m.scale.multiplyScalar(k); m.updateMatrixWorld(true);
      const b1 = new THREE.Box3().setFromObject(m), c = b1.getCenter(new THREE.Vector3()); m.position.set(-c.x, -b1.min.y - (b1.max.y - b1.min.y) * .25, -c.z); m.traverse(q => { if (q.isMesh) q.castShadow = true; }); BOATS.forEach((b, j) => b.g.add(j ? m.clone() : m)); putBoats(0); }).catch(() => {});
    const putBoats = t => BOATS.forEach((b, j) => { const fl = Math.max(LV, b.bed + .45), y = LV > b.bed + .5 ? LV + Math.sin(t * 1.3 + j) * .05 : b.bed + .5; b.g.position.set(b.x, y, b.z); b.g.rotation.z = LV > b.bed + .5 ? Math.sin(t + j) * .03 : (j ? .2 : -.16); });
    // the depth gauge at the cut and the sizes
    const ruler = new THREE.Mesh(new THREE.BoxGeometry(.5, TOP - YB, .3), new THREE.MeshStandardMaterial({ map: canvasTex(64, 512, (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? '#ffffff' : '#c0392b'; g.fillRect(0, k * 32, w, 32); } }) }));
    const RX0 = CX - 9, zr = BD / 2 + .6; ruler.position.set(RX0, (TOP + YB) / 2, zr); s.add(ruler);
    const LD = lab(`<b>68 m</b> ${esc(tx({ uz: 'chuqurlik', ru: 'глубина', en: 'depth' }))}`, new THREE.Vector3(RX0 - 3, 1, zr + .5), 'val'); LD.a = 0;
    const LW = lab('<b>426 km</b>', new THREE.Vector3(CX, TOP + 1, CZ - RZ - 2), 'val'), LH = lab('<b>284 km</b>', new THREE.Vector3(CX - RX - 2, TOP + 1, CZ), 'val'), LAr = lab(`<b>68,9 ${esc(tx({ uz: 'ming km²', ru: 'тыс. км²', en: 'thousand km²' }))}</b>`, new THREE.Vector3(CX, 6, CZ), 'val'); LW.a = LH.a = LAr.a = 0;
    const LV56 = lab(`<b>56 km³</b> ${esc(tx({ uz: 'suv yiliga', ru: 'воды в год', en: 'water a year' }))}`, new THREE.Vector3(20, 6, 2), 'val'); LV56.a = 0;
    const LS = lab(`<b>${esc(tx({ uz: 'Orol dengizi', ru: 'Аральское море', en: 'Aral Sea' }))}</b>`, () => new THREE.Vector3(CX - 6, LV + 1.6, CZ - 4), 'place');
    const LN = lab(`<b>${esc(tx({ uz: 'Nukus', ru: 'Нукус', en: 'Nukus' }))}</b>`, new THREE.Vector3(14, hAt(14, 20) + 2, 20), 'place'); LN.a = 0;
    // the flags of the five states, behind the model
    const FL = ['KAZ', 'KGZ', 'TJK', 'TKM', 'UZB'].map((id, k) => { const x = -20 + k * 10, z = -BD / 2 - 5, pole = new THREE.Mesh(new THREE.CylinderGeometry(.16, .2, 18, 12), mat('#dfe3e7', { metalness: .8, roughness: .3 })); pole.position.set(x, YB - 1 + 9, z); pole.visible = false; s.add(pole);
      const cl = clothOf(isoFlag(id), 6, 4); cl.position.set(x + .15, YB + 1, z); s.add(cl); const L = lab(`<b>${esc(cName(id))}</b>`, () => new THREE.Vector3(x + 3, cl.position.y + 2.8, z), 'nd'); L.a = 0; return { cl, L, k, up: 0, pole }; });
    const putFlag = (f, v) => { f.up = v; f.cl.position.y = YB + 1 + v * 11.5; f.cl.visible = f.pole.visible = v > .02; };
    FL.forEach(f => putFlag(f, 0));
    let job = 0;
    function go(i, dur = 1400) { const my = ++job, dry = i >= 2, L1 = dry ? LOW : FULL, L0 = LV;
      LA.a = LSy.a = 1; LN.a = i === 0 ? 1 : 0; LV56.a = i === 0 || i === 1 ? 1 : 0; LW.a = LH.a = LAr.a = LD.a = i === 1 ? 1 : 0; LF.a = dry ? 1 : 0;
      // rivers: whole until step 3, then they stop short of the sea and turn into the canals
      [amu, syr].forEach(r => { const full = r.N, short = Math.floor(full * .45 / 6) * 6, from = r.m.geometry.drawRange.count === Infinity ? full : Math.min(full, r.m.geometry.drawRange.count), to = dry ? short : full; tween(dur ? 2200 : 1, e => { if (my !== job) return; r.m.geometry.setDrawRange(0, Math.floor((from + (to - from) * ease(e)) / 6) * 6); }); });
      canals.forEach((c, k) => { const to = dry ? c.N : 0; tween(dur ? 1400 : 1, e => { if (my !== job) return; c.m.geometry.setDrawRange(0, Math.floor(to * (dry ? ease(e) : 1) / 6) * 6); }, dur && dry ? 600 + k * 300 : 0); });
      fields.forEach((f, k) => { const a0 = f.scale.x, a1 = dry ? 1 : .001; tween(dur ? 900 : 1, e => f.scale.setScalar(Math.max(.001, a0 + (a1 - a0) * ease(e))), dur && dry ? 900 + k * 250 : 0); });
      if (Math.abs(L0 - L1) > .01) tween(dur ? 5200 : 1, e => { if (my !== job) return; LV = L0 + (L1 - L0) * ease(e); putWater(); putBoats(0); }, dur && dry ? 1600 : 0);
      FL.forEach(f => { const on = i >= 3 ? 1 : 0; f.L.a = on; const v0 = f.up; if (Math.abs(v0 - on) < .01) return; tween(dur ? 1800 : 1, e => putFlag(f, v0 + (on - v0) * ease(e)), on && dur ? 200 + f.k * 260 : 0); });
      camAt(i >= 3 ? new THREE.Vector3(6, 34, 62) : new THREE.Vector3(10, 30, 58), i >= 3 ? new THREE.Vector3(0, 2, -6) : new THREE.Vector3(2, -1, 4), dur);
    }
    function tick(t) { wavT.offset.set(t * .005, t * .009); flowT.offset.x = -t * .25; FL.forEach(f => f.cl.userData.wave(t, f.k)); putBoats(t); }
    return { s, go, tick, n: sc.st.length, min: 14, far: 600, max: 120 };
  };

  // ------------------------------------------------------------------------------------------- not a map: the council of neighbours
  // owner 2026-12-24: "do something else than pillars", "don't use this kind of maps". A bright round hall: Uzbekistan's flag over
  // the round table in the middle; the five neighbours' flags (flag-icons, MIT) rise around it, each on the side where that country
  // lies; then the floor shows why the sea is far: all five neighbours have no sea, a second country lies beyond them, then the ocean.
  const BEAR = { KAZ: 0, KGZ: 68, TJK: 118, AFG: 175, TKM: 238, CHN: 90, IRN: 215, RUS: 330 };   // where each lies from Uzbekistan, degrees from north
  let FLJ = null; const flagJSON = () => FLJ || (FLJ = rawData('flags').then(u => JSON.parse(new TextDecoder().decode(u))));
  function isoFlag(id) { const t = canvasTex(640, 480, g => { g.fillStyle = '#ddd'; g.fillRect(0, 0, 640, 480); });
    flagJSON().then(F => { if (!F[id]) return; const im = new Image(); im.onload = () => { t.userData.c.getContext('2d').drawImage(im, 0, 0, 640, 480); t.needsUpdate = true; }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(F[id]); }).catch(() => {});
    return t; }
  function clothOf(tex, w, h) { const g = new THREE.PlaneGeometry(w, h, 24, 12); g.translate(w / 2, 0, 0); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: .8 }));
    const p0 = g.attributes.position.array.slice(); m.castShadow = true;
    m.userData.wave = (t, ph = 0) => { const p = g.attributes.position; for (let v = 0; v < p.count; v++) { const x = p0[v * 3]; p.setZ(v, Math.sin(x * 1.6 - t * 2.6 + ph) * .07 * x); p.setY(v, p0[v * 3 + 1] - x * x * .012); } p.needsUpdate = true; g.computeVertexNormals(); }; return m; }
  function plate(text, c) { return canvasTex(768, 192, (g, w, h) => { g.fillStyle = '#fbf8f1'; g.fillRect(0, 0, w, h); g.fillStyle = c; g.fillRect(0, h - 22, w, 22); g.fillStyle = '#1d2b36'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, text, w - 60, 92, 800); g.fillText(text, w / 2, h / 2 - 8); }); }
  // ------------------------------------------------------------------------------------------- glob.1: the diplomat's globe
  // owner 2026-12-24: the council table and the compass "won't work, too simple, use better models". A real antique floor globe
  // (Okapiguy, Sketchfab, CC BY) in a sunlit study; its ball is repainted with today's countries (Natural Earth) as an old map. Step 1
  // turns it to Central Asia and paints Uzbekistan in its flag; step 2 paints the five neighbours in their own flags, a flag pin at each
  // capital; step 3 draws the way to the sea: across Afghanistan and Pakistan to the Arabian Sea at Karachi.
  const CAPS = { UZB: [69.28, 41.31], KAZ: [71.45, 51.17], KGZ: [74.6, 42.87], TJK: [68.78, 38.56], TKM: [58.38, 37.95], AFG: [69.17, 34.53], PAK: [73.05, 33.69] };
  STY.map.study = sc => {
    const s = stage('#efe6d6', 0, 0); s.fog = null; s.background = new THREE.Color('#e9dfcc'); s.environment = envMap(); s.environmentIntensity = .55;
    s.userData.sun.position.set(-6, 7, 5); s.userData.sun.intensity = 2.4; const sh = s.userData.sun.shadow.camera; sh.left = -4; sh.right = 4; sh.top = 4; sh.bottom = -4; sh.near = .5; sh.far = 30; sh.updateProjectionMatrix();
    // the study: an oak floor, plaster walls, a tall window the sun comes through, a rug
    const fl = woodTex('#9a6a3c', '#5e3b1e', 6); fl.repeat.set(4, 4);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshStandardMaterial({ map: fl, roughness: .55 })); floor.rotation.x = -PI / 2; floor.receiveShadow = true; s.add(floor);
    const wallT = grain(512, 512, '#efe4cf', ['#e6d9c0', '#f4ead8'], 3000, 2);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(20, 7), new THREE.MeshStandardMaterial({ map: wallT, roughness: .95 })); wall.position.set(0, 3.5, -3.2); wall.receiveShadow = true; s.add(wall);
    const wall2 = wall.clone(); wall2.rotation.y = PI / 2; wall2.position.set(-4.2, 3.5, 0); s.add(wall2);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 3), new THREE.MeshBasicMaterial({ map: skyTex('#9cc6ea', '#fbf6ea', '#cfe2f2') })); win.rotation.y = PI / 2; win.position.set(-4.18, 2.6, -.6); s.add(win);
    { const fr = mat('#f3eee4'); [[-1.55, 0], [1.55, 0]].forEach(([dz]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(.12, 3.2, .1), fr); b.position.set(-4.15, 2.6, -.6 + dz * .6); s.add(b); });
      [1.05, 4.15].forEach(y => { const b = new THREE.Mesh(new THREE.BoxGeometry(.14, .1, 2), fr); b.position.set(-4.15, y, -.6); s.add(b); }); const m = new THREE.Mesh(new THREE.BoxGeometry(.08, 3, .06), fr); m.position.set(-4.14, 2.6, -.6); s.add(m); }
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 9), new THREE.MeshBasicMaterial({ color: 0xfff1cf, transparent: true, opacity: .05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.set(-1.6, 2.4, 1); beam.rotation.set(0, .5, .62); s.add(beam);
    const rugT = canvasTex(1024, 640, (g, w, h) => { g.fillStyle = '#7a2a26'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d8b56a'; g.lineWidth = 18; g.strokeRect(30, 30, w - 60, h - 60); g.lineWidth = 6; g.strokeRect(70, 70, w - 140, h - 140);
      for (let k = 0; k < 7; k++) { g.save(); g.translate(w / 2, h / 2); g.rotate(k * PI / 7); g.strokeStyle = 'rgba(216,181,106,.55)'; g.lineWidth = 5; g.strokeRect(-150, -80, 300, 160); g.restore(); } });
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.8), new THREE.MeshStandardMaterial({ map: rugT, roughness: 1 })); rug.rotation.x = -PI / 2; rug.position.set(0, .01, .4); rug.receiveShadow = true; s.add(rug);
    model('curtains').then(m => { const b = new THREE.Box3().setFromObject(m), k = 3.6 / (b.max.y - b.min.y); m.scale.multiplyScalar(k); m.rotation.y = PI / 2; m.position.set(-4.05, -b.min.y * k + .4, -.6); s.add(m); }).catch(() => {});
    // the ball: the countries painted as an old map, the lit ones in their flags
    const TW = 4096, TH = 2048, cx = lo => (lo + 180) / 360 * TW, cy = la => (90 - la) / 180 * TH;
    const ring = (g, pts) => { g.moveTo(cx(pts[0][0]), cy(pts[0][1])); for (let i = 1; i < pts.length; i++) g.lineTo(cx(pts[i][0]), cy(pts[i][1])); g.closePath(); };
    const W0 = o.geo.world, FI = {}; let FL = null, lit = {}, route = 0;
    flagJSON().then(F => { FL = F; Object.keys(CAPS).forEach(id => { if (!F[id]) return; const im = new Image(); im.onload = () => { FI[id] = im; repaint(); }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(F[id]); }); }).catch(() => {});
    const tex = canvasTex(TW, TH, () => {}); tex.anisotropy = 8;
    function paintBall(g) {
      g.fillStyle = '#9fb8b0'; g.fillRect(0, 0, TW, TH);   // the sea: a faded green-blue, as on old globes
      for (let k = 0; k < 2600; k++) { g.fillStyle = `rgba(120,100,60,${Math.random() * .05})`; g.fillRect(Math.random() * TW, Math.random() * TH, 6 + Math.random() * 30, 2 + Math.random() * 8); }
      g.strokeStyle = 'rgba(120,96,60,.32)'; g.lineWidth = 2; for (let lo = -180; lo <= 180; lo += 15) { g.beginPath(); g.moveTo(cx(lo), 0); g.lineTo(cx(lo), TH); g.stroke(); } for (let la = -75; la <= 75; la += 15) { g.beginPath(); g.moveTo(0, cy(la)); g.lineTo(TW, cy(la)); g.stroke(); }
      const tint = ['#ead8a8', '#e6c9a0', '#dcd3a2', '#e9c7b0', '#d9cfae'];
      W0.forEach((c, k) => { g.beginPath(); c.r.forEach(r => ring(g, r)); g.fillStyle = tint[(c.id.charCodeAt(0) + c.id.charCodeAt(1) * 3) % tint.length]; g.fill(); });
      W0.forEach(c => { const im = lit[c.id] && FI[c.id]; if (!im) return; const big = c.r.reduce((a, r) => r.length > a.length ? r : a, c.r[0]); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; big.forEach(([lo, la]) => { x0 = Math.min(x0, cx(lo)); x1 = Math.max(x1, cx(lo)); y0 = Math.min(y0, cy(la)); y1 = Math.max(y1, cy(la)); });
        g.save(); g.beginPath(); c.r.forEach(r => ring(g, r)); g.clip(); g.globalAlpha = lit[c.id]; g.drawImage(im, x0, y0, x1 - x0, y1 - y0); g.restore(); });
      g.lineJoin = 'round'; g.strokeStyle = '#6b4a2a'; g.lineWidth = 2.4; W0.forEach(c => { g.beginPath(); c.r.forEach(r => ring(g, r)); g.stroke(); });
      W0.forEach(c => { if (!lit[c.id]) return; g.save(); g.strokeStyle = '#3a2510'; g.lineWidth = 6; g.beginPath(); c.r.forEach(r => ring(g, r)); g.stroke(); g.restore(); });
      if (route > 0) { const P = [[69.28, 41.31], [67.28, 37.22], [69.17, 34.53], [71.58, 34.0], [69.3, 29.4], [67.0, 24.86]]; g.save(); g.strokeStyle = '#b8860b'; g.lineWidth = 12; g.setLineDash([26, 16]); g.lineCap = 'round'; g.beginPath();
        let L = 0; const seg = []; for (let k = 1; k < P.length; k++) { const d = Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]); seg.push(d); L += d; } let left = L * route; g.moveTo(cx(P[0][0]), cy(P[0][1]));
        for (let k = 1; k < P.length && left > 0; k++) { const f = Math.min(1, left / seg[k - 1]); g.lineTo(cx(P[k - 1][0] + (P[k][0] - P[k - 1][0]) * f), cy(P[k - 1][1] + (P[k][1] - P[k - 1][1]) * f)); left -= seg[k - 1]; } g.stroke();
        if (route >= 1) { g.setLineDash([]); g.lineWidth = 8; g.beginPath(); g.arc(cx(67.0), cy(24.86), 34, 0, 7); g.stroke(); } g.restore(); }
      g.fillStyle = 'rgba(90,64,30,.55)'; g.font = 'italic 64px Georgia, serif'; g.textAlign = 'center'; [['OCEANUS INDICUS', 75, -18], ['MARE ARABICUM', 64, 15], ['OCEANUS ATLANTICUS', -35, 10], ['OCEANUS PACIFICUS', -150, 5]].forEach(([t, lo, la]) => g.fillText(t, cx(lo), cy(la))); }
    // the ball is 4096 x 2048: paint it at most every 160 ms while a fade runs (every frame made the page lag, owner 2026-12-24)
    let rpT = 0, rpQ = 0; function repaint(now) { const t = performance.now(); if (!now && t - rpT < 160) { if (!rpQ) rpQ = setTimeout(() => { rpQ = 0; repaint(1); }, 170); return; } rpT = t; paintBall(tex.userData.c.getContext('2d')); tex.needsUpdate = true; }
    repaint(1);
    const G = new THREE.Group(); s.add(G); const ball = new THREE.Group(); let R0 = .3;
    const BM = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), new THREE.MeshStandardMaterial({ map: tex, roughness: .5, metalness: 0, envMapIntensity: .6 })); BM.castShadow = true; ball.add(BM); G.add(ball);
    // owner 2026-12-24: the first globe "is bad": a Victorian floor globe (Rylae Shylna, CC BY) with turned legs, a brass meridian
    // and a horizon ring. Its ball is part of one mesh, so ours is laid a hair over it: measured from the model's vertices, the ball's
    // radius is 0.3384 (the meridian ring 0.3638) and its centre 0.6352 of the whole height, on the axis through the middle of the stand
    model('vglobe').then(m => { m.rotation.y = -1.25; m.updateMatrixWorld(true); const b0 = new THREE.Box3().setFromObject(m), H = b0.max.y - b0.min.y, k = 1.9 / H; m.scale.multiplyScalar(k); m.position.y -= b0.min.y * k; m.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(m), c = bb.getCenter(new THREE.Vector3()); m.traverse(q => { if (q.isMesh) { q.castShadow = true; q.receiveShadow = true; } });
      R0 = .3384 * 1.9 * 1.008; ball.position.set(c.x, bb.min.y + .6352 * 1.9, c.z); ball.scale.setScalar(R0);
      G.add(m); place(); if (cur != null) go(cur, 0); }).catch(() => {});
    ball.scale.setScalar(R0); ball.position.set(0, 1.25, 0);
    // a point on the ball (lon, lat) in the ball's frame (three's sphere UVs: lon 0 on +x, east towards -z)
    const P3 = (lo, la, r = 1) => { const a = lo * PI / 180, b = la * PI / 180; return new THREE.Vector3(Math.cos(b) * Math.cos(a), Math.sin(b), -Math.cos(b) * Math.sin(a)).multiplyScalar(r); };
    const W = (lo, la, r) => ball.localToWorld(P3(lo, la, r));
    // flag pins at the capitals
    const pins = {}; Object.keys(CAPS).forEach(id => { const g = new THREE.Group(); const st = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .16, 8), mat('#c9c9c9', { metalness: .8, roughness: .3 })); st.position.y = .08; g.add(st);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(.012, 12, 8), mat('#c0392b', { roughness: .4 })); hd.position.y = .16; g.add(hd);
      g.visible = false; g.userData.f = { userData: { wave() {} } }; g.scale.setScalar(.001); ball.add(g);   // owner 2026-12-24: no pinned flags, the countries wear their flags
      const p = P3(CAPS[id][0], CAPS[id][1], 1.0); g.position.copy(p); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().normalize());
      const wc = W0.find(c => c.id === id) || {}, nm = tx(UZN[id] || { uz: wc.en || id, ru: wc.ru || id, en: wc.en || id }); const L = lab(`<b>${esc(nm)}</b>`, () => g.localToWorld(new THREE.Vector3(0, .02, 0)), 'pin'); L.a = 0; pins[id] = { g, L, on: false }; });
    G.add(ball);
    let spin = { lo: 20, la: 10 }, want = { lo: 64, la: 40 };
    /* the ball turns only about its axis, as a real globe does; the camera stands at the place's latitude and looks at it */
    const PHI = 1.05; function place() { ball.rotation.set(0, PHI - PI / 2 - spin.lo * PI / 180, 0); }
    const camFor = (la, k = 3) => { const c = ball.position, e = la * PI / 180, D = R0 * k; return [new THREE.Vector3(c.x + D * Math.cos(e) * Math.sin(PHI), c.y + D * Math.sin(e), c.z + D * Math.cos(e) * Math.cos(PHI)), c.clone()]; };
    place();
    const seaL = lab(`<b>${esc(tx({ uz: 'Arab dengizi', ru: 'Аравийское море', en: 'Arabian Sea' }))}</b>`, () => W(66, 22, 1.05), 'nd'); seaL.a = 0;
    let cur = null; function go(i, dur = 1400) { cur = i; const st = sc.st[i] || {}, hi = st.hi || {}, far = !!st.sea, d = dur ? 1 : 0;
      const ids = Object.keys(hi).filter(id => CAPS[id]); if (far) ids.push('AFG', 'PAK');
      const target = { lo: far ? 67 : 64, la: 0 }, s0 = { ...spin };
      tween(dur ? 2200 : 1, q => { spin.lo = s0.lo + (target.lo - s0.lo) * q; spin.la = s0.la + (target.la - s0.la) * q; place(); });
      const want2 = {}; ids.forEach(id => want2[id] = id === 'UZB' || !far ? 1 : .8); const order = ids.filter(id => id !== 'UZB');
      Object.keys(pins).forEach(id => { const p = pins[id], on = !!want2[id]; if (on === p.on) return; p.on = on; const dl = on && dur ? (id === 'UZB' ? 900 : 1500 + order.indexOf(id) * 650) : 0, s1 = p.g.scale.x;
        tween(dur ? 700 : 1, q => { p.g.scale.setScalar(Math.max(.001, s1 + ((on ? 1 : .001) - s1) * q)); p.L.a = on ? q : 1 - q; }, dl);
        if (on) { setTimeout(() => { lit[id] = 0; }, dl); tween(dur ? 900 : 1, q => { lit[id] = want2[id] * q; repaint(); }, dl); } else { delete lit[id]; repaint(); } });
      Object.keys(lit).forEach(id => { if (!want2[id]) delete lit[id]; });
      const r0 = route; tween(dur ? 2600 : 1, q => { route = far ? r0 + (1 - r0) * q : 0; repaint(); }, far && dur ? 2800 : 0); seaL.a = 0; if (far) setTimeout(() => { seaL.a = 1; }, dur ? 5200 : 0);
      const C = i === 0 ? camFor(36, 4.2) : far ? camFor(30, 2.9) : camFor(40, 2.7);
      camAt(C[0], C[1], dur ? 2200 : 0); }
    function tick(t) { Object.values(pins).forEach((p, k) => { if (p.on) p.g.userData.f.userData.wave(t, k); }); beam.material.opacity = .045 + Math.sin(t * .7) * .01; }
    return { s, go, tick, n: sc.st.length, min: .5, far: 60, max: 6 };
  };

  // ------------------------------------------------------------------------------------------- timeline: the navigator's compass
  // owner 2026-12-24 (no pillars): foreign policy as a course being set. A brass mariner's compass on a leather desk; each event is a
  // mark on its dial and the needle swings, smoothly, to the event's mark; its card stands over the mark.
  STY.tl.compass = sc => {
    const ev = sc.ev, n = ev.length, s = stage('#f2e9da', 0, 0); s.fog = null; s.background = skyTex('#e9dcc6', '#fbf6ec'); s.environment = envMap(); s.environmentIntensity = 1;
    s.userData.sun.position.set(-18, 40, 22); s.userData.sun.intensity = 2.2;
    const desk = new THREE.Mesh(new THREE.BoxGeometry(90, 1, 60), new THREE.MeshStandardMaterial({ map: woodTex('#7a4f2c', '#3e2612'), roughness: .45 })); desk.material.map.repeat.set(3, 2); desk.position.y = -.5; desk.receiveShadow = true; s.add(desk);
    const leather = new THREE.Mesh(new RoundedBoxGeometry(34, .3, 30, 3, .12), new THREE.MeshStandardMaterial({ map: grain(512, 512, '#21483b', ['#1a3c31', '#2a5546', '#163328'], 5000, 2), roughness: .85 })); leather.position.y = .15; leather.receiveShadow = true; s.add(leather);
    const brass = new THREE.MeshStandardMaterial({ color: 0xc8a24a, metalness: 1, roughness: .28 }), R = 10;
    const prof = [[0, 0], [11.6, 0], [12.2, .35], [12.3, 1.8], [11.9, 2.4], [11.1, 2.45], [10.9, 2.1], [10.7, 1.2], [0, 1.2]].map(([x, y]) => new THREE.Vector2(x, y));
    const bowl = new THREE.Mesh(new THREE.LatheGeometry(prof, 128), brass); bowl.position.y = .3; bowl.castShadow = bowl.receiveShadow = true; s.add(bowl);
    /* owner 2026-12-24: "too simple, use better models": the real Victorian brass compass (Sketchfab, CC BY) holds the dial, its lid open
       beside it; the real antique globe stands at the back of the desk; books and a lamp light from the window side */
    model('compass').then(m => { let gb = null; m.traverse(q => { if (q.isMesh) { q.castShadow = q.receiveShadow = true; if (/glass/i.test(q.material.name || '')) { gb = q; q.material = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .03, transparent: true, opacity: .08, envMapIntensity: 1.4 }); } } });
      m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(gb || m), c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3()), r = Math.max(sz.x, sz.z) / 2, k = 11.0 / r;
      const all = new THREE.Box3().setFromObject(m); m.scale.multiplyScalar(k); m.position.set(-c.x * k, -all.min.y * k + .3, -c.z * k); s.add(m); bowl.visible = false; glass.visible = false;
      const top = (bb.max.y - all.min.y) * k + .3; face.position.y = top - .9; nd.position.y = top - .45; studs.forEach(st => { st.m.position.y = top - .82; st.p.y = top - .82; }); }).catch(() => {});
    model('vglobe').then(m => { const b0 = new THREE.Box3().setFromObject(m), k = 30 / (b0.max.y - b0.min.y); m.scale.multiplyScalar(k); m.position.set(-28, -b0.min.y * k - 1, -24); m.traverse(q => { if (q.isMesh) q.castShadow = true; }); s.add(m); }).catch(() => {});
    { const BK = [['#6b2a22', 3.4], ['#1f3a5a', 2.8], ['#3e5a2c', 3.1], ['#7a5a2a', 2.6]]; let y = 0; BK.forEach(([c, h], k) => { const b = new THREE.Mesh(new RoundedBoxGeometry(14 - k, h, 10 - k * .6, 2, .25), new THREE.MeshStandardMaterial({ color: col(c), roughness: .7 })); b.position.set(27, y + h / 2, -14 + k * .4); b.rotation.y = .12 * (k % 2 ? 1 : -1); b.castShadow = b.receiveShadow = true; s.add(b);
        const pg = new THREE.Mesh(new THREE.BoxGeometry(13.4 - k, h * .8, .2), new THREE.MeshStandardMaterial({ color: 0xf1e8d2, roughness: .9 })); pg.position.set(0, 0, (10 - k * .6) / 2 - .05); b.add(pg); y += h; }); }
    const A = k => n < 2 ? 0 : -PI * .78 + k * (PI * 1.56) / (n - 1);   // each event's bearing on the dial
    const dial = canvasTex(2048, 2048, (g, w) => { const c = w / 2, r = w / 2 - 8; const gr = g.createRadialGradient(c, c, 0, c, c, r); gr.addColorStop(0, '#fbf5e4'); gr.addColorStop(1, '#ecdfc0'); g.fillStyle = gr; g.beginPath(); g.arc(c, c, r, 0, 2 * PI); g.fill();
      g.strokeStyle = '#3b2f22'; g.lineWidth = 6; g.beginPath(); g.arc(c, c, r * .97, 0, 2 * PI); g.stroke(); g.beginPath(); g.arc(c, c, r * .86, 0, 2 * PI); g.stroke();
      for (let d = 0; d < 360; d += 2) { const a = d * PI / 180, l = d % 10 ? r * .03 : r * .06; g.lineWidth = d % 10 ? 2 : 4; g.beginPath(); g.moveTo(c + Math.sin(a) * r * .97, c - Math.cos(a) * r * .97); g.lineTo(c + Math.sin(a) * (r * .97 - l), c - Math.cos(a) * (r * .97 - l)); g.stroke(); }
      g.fillStyle = '#3b2f22'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 34px ${SERIF}`;
      for (let d = 0; d < 360; d += 30) { const a = d * PI / 180; g.save(); g.translate(c + Math.sin(a) * r * .88, c - Math.cos(a) * r * .88); g.rotate(a); g.fillText(String(d), 0, 0); g.restore(); }
      // the 16-point rose
      for (let k = 0; k < 16; k++) { const a = k * PI / 8, L = k % 4 === 0 ? r * .62 : k % 2 ? r * .3 : r * .44, wd = k % 4 === 0 ? .13 : .09;
        [[1, k % 4 === 0 ? '#1f3550' : '#8a6a2a'], [-1, k % 4 === 0 ? '#c9a227' : '#e6cf8f']].forEach(([sd, cc]) => { g.fillStyle = cc; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.sin(a) * L, c - Math.cos(a) * L); g.lineTo(c + Math.sin(a + sd * wd * 3) * L * .22, c - Math.cos(a + sd * wd * 3) * L * .22); g.fill(); }); }
      // owner 2026-12-24: no N, E, S, W letters on the dial (the marks are the events, not the cardinal points)
      // the events' marks: a coloured dot and the year, on the outer band
      ev.forEach((e, k) => { const a = A(k), x = c + Math.sin(a) * r * .79, y = c - Math.cos(a) * r * .79; g.fillStyle = e.col || '#13a58a'; g.beginPath(); g.arc(x, y, 30, 0, 2 * PI); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke();
        g.save(); g.translate(c + Math.sin(a) * r * .7, c - Math.cos(a) * r * .7); g.rotate(a); g.fillStyle = '#3b2f22'; g.font = `800 50px ${FONT}`; g.fillText(String(e.date).slice(0, 4), 0, 0); g.restore(); }); });
    const face = new THREE.Mesh(new THREE.CircleGeometry(10.75, 128), new THREE.MeshStandardMaterial({ map: dial, roughness: .6 })); face.rotation.x = -PI / 2; face.position.y = 1.52; face.receiveShadow = true; s.add(face);
    // the marks' studs (they light when the needle reaches them)
    const studs = ev.map((e, k) => { const a = A(k), m = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .18, 24), new THREE.MeshStandardMaterial({ color: col(e.col || '#13a58a'), emissive: col(e.col || '#13a58a'), emissiveIntensity: 0, metalness: .3, roughness: .3 }));
      m.position.set(Math.sin(a) * R * .845, 1.62, -Math.cos(a) * R * .845); s.add(m); const gl = glow(e.col || '#ffd27a', 3.4, 0); gl.position.copy(m.position).setY(2); s.add(gl); return { m, gl, p: m.position.clone() }; });
    // the needle: a long diamond, red to the event, navy behind, on a brass cap
    const nd = new THREE.Group(); nd.position.y = 2.05; s.add(nd);
    const half = (len, c) => { const sh = new THREE.Shape(); sh.moveTo(0, -.55); sh.lineTo(len, 0); sh.lineTo(0, .55); sh.lineTo(-.2, 0); const g = new THREE.ExtrudeGeometry(sh, { depth: .14, bevelEnabled: true, bevelSize: .05, bevelThickness: .04, bevelSegments: 2 });
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: col(c), metalness: .5, roughness: .3 })); m.rotation.x = -PI / 2; m.castShadow = true; return m; };
    const red = half(8.2, '#b8322a'); red.rotation.z = PI / 2; const blu = half(6.4, '#1f3550'); blu.rotation.z = -PI / 2; nd.add(red, blu);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(.75, .9, .5, 32), brass); cap.position.y = .2; nd.add(cap); const capT = new THREE.Mesh(new THREE.SphereGeometry(.5, 24, 12, 0, PI * 2, 0, PI / 2), brass); capT.position.y = .45; nd.add(capT);
    // the glass over the dial
    const glass = new THREE.Mesh(new THREE.CircleGeometry(11.1, 96), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .02, metalness: 0, transparent: true, opacity: .1, envMapIntensity: 1.4 })); glass.rotation.x = -PI / 2; glass.position.y = 2.6; s.add(glass);
    const Ls = tlLabels(ev, i => studs[i].p.clone().setY(3.2), 'tlc big');
    let ang = A(0) - .6, want = A(0);
    function go(i, dur = 1600) { tlMark(Ls, i); Ls.forEach((L, k) => { L.a = k === i ? 1 : 0; }); want = A(i); const a0 = ang, d = dur === 0 ? 0 : 2200;
      if (!d) ang = want; else tween(d, q => { const e2 = 1 - Math.pow(1 - q, 3), wob = Math.sin(q * PI * 3) * (1 - q) * .12; ang = a0 + (want - a0) * e2 + wob; });
      studs.forEach((st, k) => { const on = k === i ? 1 : 0, e0 = st.m.material.emissiveIntensity; tween(d || 1, q => { st.m.material.emissiveIntensity = e0 + (on * .9 - e0) * q; st.gl.material.opacity = on * .9 * q + (1 - on) * (1 - q) * st.gl.material.opacity; }, on && d ? d * .6 : 0); });
      const a = want; camAt(new THREE.Vector3(Math.sin(a) * 5, 21, 17 - Math.cos(a) * 3), new THREE.Vector3(Math.sin(a) * 3.2, 1.5, -Math.cos(a) * 3.2), dur);
    }
    function tick(t) { nd.rotation.y = -ang + Math.sin(t * 2.1) * .006; }
    return tlOut(s, go, tick, sc, { min: 8, far: 300, max: 45 });
  };
  STY.map.wood = sc => uzBoard(sc, 'wood');
  STY.map.pop = sc => uzBoard(sc, 'pop');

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
    // the railway (glob15): a bright relief table on which every route is laid as a track with a locomotive running on it
    rail: { bg: '#e4eedb', sea: ['#9fd0ea', '#7dbbe0'], land: (id, uz) => uz && id === 'UZB' ? '#f3ead2' : '#eadfbf', border: 'rgba(110,95,70,.75)', grat: 'rgba(255,255,255,.35)', river: '#4f9fd1', lake: '#7fbde0', slab: '#8b7a5c', ex: () => mat('#13a58a', { roughness: .5, metalness: .1 }), pin: 'pin', arc: 'tube', arcC: 0x6b4a2e, rail: true },
    // peace (glob8): the light museum table in sky blues, with a white dove flying each route
    peace: { bg: '#eaf4fb', sea: ['#cfe8f6', '#b9dcf0'], land: (id, uz) => uz && id === 'UZB' ? '#f3ead2' : '#e9e1c8', border: 'rgba(110,95,70,.75)', grat: 'rgba(255,255,255,.35)', river: '#4f9fd1', lake: '#7fbde0', slab: '#8b7a5c', ex: () => mat('#13a58a', { roughness: .5, metalness: .1 }), pin: 'pin', arc: 'tube', arcC: 0x7fc4ea, doves: true },
    atlas: { bg: '#0f2b43', sea: ['#1f6391', '#123f63'], land: id => hashC(id, ['#e8dcb5', '#d9e4bb', '#f1d7b7', '#d6dfc9', '#e9d3c6', '#dfe7c5', '#f0e2c2']), border: 'rgba(255,255,255,.85)', grat: 'rgba(255,255,255,.10)', river: '#6db6e6', lake: '#4d9bd0', vign: '#0f2b43', clouds: true,
      ex: () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .35, metalness: .15 }), exGlow: .12, pin: 'pin', arc: 'glow', arcC: 0xffc857 },
    night: { bg: '#02050c', sea: ['#061226', '#02060f'], land: () => '#131b29', border: 'rgba(110,180,255,.55)', grat: 'rgba(90,140,220,.07)', river: 'rgba(90,160,255,.45)', lake: '#0a1a33', vign: '#02050c', lights: true, noFog: true, dim: [.35, .5],
      ex: () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .4, transparent: true, opacity: .92 }), exGlow: .7, pin: 'beam', arc: 'glow', arcC: 0x6fd3ff },
    holo: { bg: '#031118', sea: ['#05222c', '#03141b'], land: () => 'rgba(0,255,220,.10)', border: 'rgba(80,255,230,.95)', grat: 'rgba(0,220,255,.13)', river: 'rgba(80,255,230,.35)', lake: 'rgba(80,255,230,.15)', vign: '#031118', noFog: true, dim: [.3, .4], platform: true, scan: true, glowB: true,
      ex: () => new THREE.MeshBasicMaterial({ color: 0x40ffe0, transparent: true, opacity: .32, depthWrite: false, blending: THREE.AdditiveBlending }), edges: true, pin: 'ring', arc: 'glow', arcC: 0x40ffe0 },
    parch: { bg: '#8a6a48', deskC: ['#a5774c', '#6e4a2c'], sea: ['#dcc89c', '#cfb987'], land: () => '#efe1ba', border: 'rgba(84,56,28,.9)', grat: 'rgba(120,80,40,.14)', river: 'rgba(70,100,140,.7)', lake: 'rgba(120,150,170,.6)', vign: 'parch', paper: true, compass: true, desk: true, dim: [1.15, 2.1], exK: .35,
      ex: () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .9, transparent: true, opacity: .85 }), pin: 'seal', arc: 'ink', arcC: 0x5a3a1a },
    hex: { bg: '#e6ecf2', sea: ['#c7dbea', '#b6cee0'], land: () => '#dfe4ea', border: 'rgba(0,0,0,0)', grat: 'rgba(255,255,255,.25)', river: 'rgba(79,159,209,.0)', lake: '#9cc4df', vign: '#e6ecf2', hex: true, pin: 'pin', arc: 'tube', arcC: 0xe76f51 },
    globe: { bg: '#02040a', sea: ['#0d3b66', '#0a2a4c'], real: true, land: () => '#7f9a5a', border: 'rgba(255,255,255,.28)', grat: 'rgba(255,255,255,.05)', river: 'rgba(90,170,230,.8)', lake: '#1d5a8c', clouds: true, pin: 'beam', arc: 'glow', arcC: 0xffc857 },
  };
  // the Earth as seen from space, painted once: the land coloured by its climate belt (ice, tundra, taiga, steppe, desert,
  // savanna, rain forest), the great deserts and highlands on top, shallow seas lighter along the coasts
  function realEarth(g, w, h, layer, ring, cx, cy) {
    const sea = g.createLinearGradient(0, 0, 0, h); sea.addColorStop(0, '#16324f'); sea.addColorStop(.18, '#0f4470'); sea.addColorStop(.5, '#0b3d6b'); sea.addColorStop(.82, '#0f4470'); sea.addColorStop(1, '#1b3550'); g.fillStyle = sea; g.fillRect(0, 0, w, h);
    const land = new Path2D(); for (const c of layer) { const p = new Path2D(); c.r.forEach(r => { p.moveTo(cx(r[0][0]), cy(r[0][1])); for (let i = 1; i < r.length; i++) p.lineTo(cx(r[i][0]), cy(r[i][1])); p.closePath(); }); land.addPath(p); }
    g.save(); g.filter = 'blur(10px)'; g.strokeStyle = 'rgba(70,170,200,.55)'; g.lineWidth = 22; g.stroke(land); g.filter = 'none'; g.restore();
    g.save(); g.clip(land);
    const belt = g.createLinearGradient(0, 0, 0, h), B = [[90, '#f2f5f7'], [74, '#e3e8ea'], [66, '#8d9677'], [58, '#476a3e'], [48, '#3f6b38'], [42, '#6e8a4a'], [37, '#b3a26c'], [28, '#d4bd85'], [18, '#c9b27a'], [11, '#86934a'], [4, '#2f6a2a'], [-6, '#2f6a2a'], [-14, '#7a8f45'], [-24, '#c7ad76'], [-34, '#8f9a5d'], [-46, '#5f7d47'], [-58, '#a7b0a0'], [-70, '#eef2f4'], [-90, '#f6f8fa']];
    B.forEach(([la, c]) => belt.addColorStop(clamp((90 - la) / 180, 0, 1), c)); g.fillStyle = belt; g.fillRect(0, 0, w, h);
    const blob = (lo, la, rx, ry, c, a) => { const x = cx(lo), y = cy(la), R = Math.max(rx, ry) * w / 360; g.save(); g.translate(x, y); g.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry)); const gr = g.createRadialGradient(0, 0, 0, 0, 0, R); gr.addColorStop(0, c.replace('A', a)); gr.addColorStop(.6, c.replace('A', a * .6)); gr.addColorStop(1, c.replace('A', 0)); g.fillStyle = gr; g.fillRect(-R, -R, 2 * R, 2 * R); g.restore(); };
    const SAND = 'rgba(222,196,140,A)', RED = 'rgba(196,132,82,A)', GREEN = 'rgba(34,92,34,A)', ROCK = 'rgba(128,108,88,A)', SNOW = 'rgba(245,248,250,A)';
    [[10, 23, 30, 9, SAND, .95], [-5, 22, 14, 8, RED, .45], [45, 23, 13, 9, SAND, .9], [62, 41, 10, 5, SAND, .8], [84, 39, 10, 4, SAND, .85], [104, 43, 12, 4, SAND, .7], [71, 27, 5, 3, SAND, .7], [133, -25, 16, 9, RED, .75],
     [20, -24, 7, 6, SAND, .6], [-70, -24, 3, 9, SAND, .6], [-112, 34, 8, 5, SAND, .6], [55, 32, 8, 4, SAND, .55], [-62, -5, 16, 9, GREEN, .7], [22, 0, 10, 7, GREEN, .7], [110, 2, 14, 7, GREEN, .5], [-90, 60, 20, 8, GREEN, .25]].forEach(b => blob(...b));
    [[87, 32, 14, 5, ROCK, .7], [84, 30, 9, 2, SNOW, .5], [72, 38, 5, 3, ROCK, .55], [-70, -20, 3, 14, ROCK, .55], [-112, 45, 6, 10, ROCK, .45], [10, 46, 4, 1.5, SNOW, .45], [44, 42, 4, 1.4, ROCK, .4], [-45, 72, 16, 9, SNOW, 1], [100, 75, 40, 4, SNOW, .4]].forEach(b => blob(...b));
    for (let i = 0; i < 9000; i++) { const x = Math.random() * w, y = Math.random() * h; g.fillStyle = Math.random() < .5 ? 'rgba(0,0,0,.07)' : 'rgba(255,255,255,.05)'; g.fillRect(x, y, 2 + Math.random() * 6, 2 + Math.random() * 4); }
    g.restore();
  }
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
