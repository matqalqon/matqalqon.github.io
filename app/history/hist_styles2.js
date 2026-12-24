  // =============================================================================================== STYLES, batch 11
  // The owner's 19 photos of 2026-12-24 asked for new ideas where a look had worn out (cards used twice, jigsaw puzzles twice, the
  // mountain climb, the map of monuments, the railway route twice) and for better models. These looks are new and each is used once
  // or twice in Globallashuv only. Inlined after hist_styles.js, so they share its helpers (stage, mat, lab, tween, camAt, model...).

  // ---------------------------------------------------------------------------------------------- shared pieces
  // a sunny brick wall (baked brick and mortar, as on the monuments of Bukhara and Khiva)
  function brickTex(w = 1024, h = 1024, bw = 64, bh = 24, base = '#c9a77a') {
    return canvasTex(w, h, g => { g.fillStyle = '#e2d3b8'; g.fillRect(0, 0, w, h);
      for (let y = 0, r = 0; y < h; y += bh, r++) for (let x = (r % 2) * -bw / 2; x < w; x += bw) {
        const v = Math.random() * 26 - 13, c = new THREE.Color(base); c.offsetHSL((Math.random() - .5) * .02, 0, v / 255);
        g.fillStyle = '#' + c.getHexString(); g.fillRect(x + 2, y + 2, bw - 4, bh - 4);
        g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x + 2, y + 2, bw - 4, 3); } });
  }
  // a pole with a gilded finial, a halyard and a flag cloth that waves (owner 2026-12-24: "use better models for flag")
  function flagPole(id, H = 9, FW = 3.6, FH = 2.4) {
    const g = new THREE.Group(), steel = mat('#e9edf0', { metalness: .85, roughness: .22 });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.07, .11, H, 20), steel); pole.position.y = H / 2; pole.castShadow = true; g.add(pole);
    const fin = new THREE.Mesh(new THREE.SphereGeometry(.18, 20, 14), mat('#d9b44a', { metalness: .95, roughness: .2 })); fin.position.y = H + .14; g.add(fin);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(.38, .5, .4, 24), mat('#8d9499', { metalness: .4, roughness: .5 })); base.position.y = .2; base.castShadow = base.receiveShadow = true; g.add(base);
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, H - .6, 4), mat('#f4f1ea')); rope.position.set(.11, H / 2 + .2, 0); g.add(rope);
    const geo = new THREE.PlaneGeometry(FW, FH, 30, 16); geo.translate(FW / 2, 0, 0);
    const cl = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: isoFlag(id), side: THREE.DoubleSide, roughness: .85 })); cl.castShadow = true; cl.position.set(.1, H - FH / 2 - .25, 0); g.add(cl);
    const p0 = geo.attributes.position.array.slice();
    g.userData = { cl, H, FH, wave(t, ph = 0) { const p = geo.attributes.position; for (let v = 0; v < p.count; v++) { const x = p0[v * 3], y = p0[v * 3 + 1];
      p.setZ(v, (Math.sin(x * 1.35 - t * 3.1 + ph) * .14 + Math.sin(x * 2.7 + y * 1.3 - t * 4.3 + ph) * .04) * Math.min(1, x / 1.2)); p.setY(v, y - x * x * .008); }
      p.needsUpdate = true; geo.computeVertexNormals(); },
      hoist(v) { cl.position.y = .9 + FH / 2 + (H - FH - 1.15) * v; cl.visible = v > .01; } };
    return g;
  }
  const W3 = (uz, ru, en) => ({ uz, ru, en });

  // ---------------------------------------------------------------------------------------------- glob11: a tiled portal
  // owner 2026-12-24 ("completely redo and remove this concept, come up with different idea"): the four historic centres of Uzbekistan
  // on UNESCO's list, as the four glazed tile panels of one portal, the way the masters of Khiva, Bukhara, Shahrisabz and Samarkand
  // dressed their gates. Each listing glazes its panel: the star pattern (girih) is laid out from the centre, then the glaze comes up
  // in the city's colours and its name and year are fired into the band below. The first step shows the four bare clay panels.
  STY.map.tiles = sc => {
    const s = stage('#f4ead8', 0, 0); s.fog = null; s.background = skyTex('#7fb4e6', '#fbf1df', '#cfe3f3'); dim(s, .95, 2.3);
    s.environment = envMap(); s.environmentIntensity = .5; const sun = s.userData.sun; sun.position.set(-18, 34, 30);
    const sh = sun.shadow.camera; sh.left = -26; sh.right = 26; sh.top = 30; sh.bottom = -6; sh.far = 120; sh.updateProjectionMatrix();
    // the plaza: fired brick laid in a herringbone, sand at its edges
    const pav = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#b99a74'; g.fillRect(0, 0, w, h); const S = 128;
      for (let y = 0; y < h; y += S) for (let x = 0; x < w; x += S) { const c = new THREE.Color('#e0c9a6'); c.offsetHSL(0, 0, (Math.random() - .5) * .08); g.fillStyle = '#' + c.getHexString(); g.fillRect(x + 5, y + 5, S - 10, S - 10);
        g.fillStyle = 'rgba(120,90,60,.08)'; for (let k = 0; k < 30; k++) g.fillRect(x + 5 + Math.random() * (S - 14), y + 5 + Math.random() * (S - 14), 4, 4); } });
    pav.wrapS = pav.wrapT = THREE.RepeatWrapping; pav.repeat.set(36, 36);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshStandardMaterial({ map: pav, roughness: .9 })); ground.rotation.x = -PI / 2; ground.receiveShadow = true; s.add(ground);
    // the portal (peshtaq): a tall brick face with a pointed arch, four panels, a calligraphy band and two minarets
    const PW = 30, PH = 25, PD = 3.2, brick = brickTex(); brick.wrapS = brick.wrapT = THREE.RepeatWrapping; brick.repeat.set(4, 3.4);
    const brickM = new THREE.MeshStandardMaterial({ map: brick, roughness: .92 });
    const face = new THREE.Shape(); face.moveTo(-PW / 2, 0); face.lineTo(PW / 2, 0); face.lineTo(PW / 2, PH); face.lineTo(-PW / 2, PH); face.lineTo(-PW / 2, 0);
    const AW = 9, AH = 17, arch = new THREE.Path(); arch.moveTo(-AW / 2, 0); arch.lineTo(-AW / 2, AH - 5.2); arch.quadraticCurveTo(-AW / 2, AH - 1.2, 0, AH); arch.quadraticCurveTo(AW / 2, AH - 1.2, AW / 2, AH - 5.2); arch.lineTo(AW / 2, 0); arch.lineTo(-AW / 2, 0); face.holes.push(arch);
    const fg = new THREE.ExtrudeGeometry(face, { depth: PD, bevelEnabled: false }); fg.translate(0, 0, -PD);
    { const p = fg.attributes.position, uv = fg.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + p.getZ(i)) / 8, p.getY(i) / 8); }
    brick.repeat.set(1, 1); const portal = new THREE.Mesh(fg, brickM); portal.castShadow = portal.receiveShadow = true; s.add(portal);
    // the niche inside the arch: deep blue tiles with a lattice window of light
    const nicheT = canvasTex(512, 1024, (g, w, h) => { g.fillStyle = '#1f4f8a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,200,230,.55)'; g.lineWidth = 3;
      for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x + 32, y); g.lineTo(x + 64, y + 32); g.lineTo(x + 32, y + 64); g.lineTo(x, y + 32); g.closePath(); g.stroke(); }
      g.fillStyle = '#f6e7c4'; g.fillRect(w * .3, h * .62, w * .4, h * .36); g.fillStyle = 'rgba(31,79,138,.9)'; for (let k = 1; k < 6; k++) g.fillRect(w * .3 + k * w * .4 / 6 - 3, h * .62, 6, h * .36); });
    const nShape = new THREE.Shape(arch.getPoints(40)); const niche = new THREE.Mesh(new THREE.ShapeGeometry(nShape), new THREE.MeshStandardMaterial({ map: nicheT, roughness: .35, metalness: .05 }));
    { const p = niche.geometry.attributes.position, uv = niche.geometry.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + AW / 2) / AW, p.getY(i) / AH); }
    niche.position.z = -PD + .02; s.add(niche);
    const rimC = new THREE.CatmullRomCurve3(arch.getPoints(60).slice(0, -1).filter(p => p.y > .01).map(p => new THREE.Vector3(p.x, p.y, .12)));
    const rim = new THREE.Mesh(new THREE.TubeGeometry(rimC, 120, .32, 10, false), mat('#2aa7b8', { roughness: .25, metalness: .1 })); s.add(rim);
    // the calligraphy band over the arch: white letters on deep blue (a pattern of strokes, not a real inscription)
    const bandT = canvasTex(2048, 256, (g, w, h) => { g.fillStyle = '#183f74'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f3efe2'; g.lineCap = 'round'; g.lineWidth = 9;
      for (let x = 40; x < w - 40; x += 46) { const t = Math.sin(x * .07) * 30; g.beginPath(); g.moveTo(x, h * .78); g.lineTo(x, h * .28 + t * .4); g.stroke(); if (x % 3 === 1) { g.beginPath(); g.arc(x + 20, h * .62, 14, PI, 0); g.stroke(); } }
      g.lineWidth = 6; g.beginPath(); g.moveTo(30, h * .82); g.lineTo(w - 30, h * .82); g.stroke(); g.strokeStyle = '#2aa7b8'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); });
    const band = new THREE.Mesh(new THREE.PlaneGeometry(PW - 2, 2.2), new THREE.MeshStandardMaterial({ map: bandT, roughness: .3 })); band.position.set(0, PH - 2, .03); s.add(band);
    // minarets at both corners: a turned silhouette with tile bands and a lantern
    const minT = canvasTex(512, 2048, (g, w, h) => { g.drawImage(brickTex(512, 512).userData.c, 0, 0, w, h / 4); g.drawImage(g.canvas, 0, 0, w, h / 4, 0, h / 4, w, h / 4); g.drawImage(g.canvas, 0, 0, w, h / 2, 0, h / 2, w, h / 2);
      [[.2, '#2aa7b8'], [.45, '#1f4f8a'], [.7, '#2aa7b8'], [.86, '#1f4f8a']].forEach(([y, c]) => { g.fillStyle = c; g.fillRect(0, h * (1 - y) - 40, w, 80); g.fillStyle = '#f3efe2'; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, h * (1 - y)); g.lineTo(x + 16, h * (1 - y) - 26); g.lineTo(x + 32, h * (1 - y)); g.fill(); } }); });
    const prof = [[0, 0], [2.1, 0], [2.0, 4], [1.75, 20], [1.6, 27], [2.3, 28.2], [2.3, 29.4], [1.45, 29.6], [1.45, 32.2], [1.1, 33.6], [0, 34.4]].map(([r, y]) => new THREE.Vector2(r, y));
    [-1, 1].forEach(sd => { const m = new THREE.Mesh(new THREE.LatheGeometry(prof, 48), new THREE.MeshStandardMaterial({ map: minT, roughness: .8 })); m.position.set(sd * (PW / 2 + 1.6), 0, -PD / 2); m.castShadow = true; s.add(m); });
    // a ribbed turquoise dome on a drum behind the portal, as over the mausoleums of Samarkand
    { const drumT = canvasTex(1024, 256, (g, w, h) => { g.fillStyle = '#1f4f8a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f3efe2'; g.textAlign = 'center'; g.strokeStyle = '#f3efe2'; g.lineWidth = 6;
        for (let x = 20; x < w; x += 40) { g.beginPath(); g.moveTo(x, h * .8); g.lineTo(x, h * .3); g.stroke(); } g.fillStyle = '#2aa7b8'; g.fillRect(0, 0, w, 18); g.fillRect(0, h - 18, w, 18); });
      drumT.wrapS = THREE.RepeatWrapping; drumT.repeat.x = 3;
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(7.5, 7.5, 5, 64, 1, true), new THREE.MeshStandardMaterial({ map: drumT, roughness: .35 })); drum.position.set(0, PH + 1, -11); s.add(drum);
      const dp = []; for (let k = 0; k <= 24; k++) { const a = k / 24 * PI / 2; dp.push(new THREE.Vector2(Math.cos(a) * 8.1 * (1 + .06 * Math.sin(a * 2)), Math.sin(a) * 10.5)); } dp.push(new THREE.Vector2(0, 10.6));
      const domeT = canvasTex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w / 32, 0); gr.addColorStop(0, '#1d8fa6'); gr.addColorStop(.5, '#4cc6d6'); gr.addColorStop(1, '#1d8fa6'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
        for (let x = 0; x < w; x += w / 32) { const q = g.createLinearGradient(x, 0, x + w / 32, 0); q.addColorStop(0, '#17788e'); q.addColorStop(.45, '#56cfdc'); q.addColorStop(1, '#17788e'); g.fillStyle = q; g.fillRect(x, 0, w / 32, h); } });
      const dome = new THREE.Mesh(new THREE.LatheGeometry(dp, 64), new THREE.MeshStandardMaterial({ map: domeT, roughness: .25, metalness: .1 })); dome.position.set(0, PH + 3.4, -11); dome.castShadow = true; s.add(dome);
      const fin = new THREE.Mesh(new THREE.SphereGeometry(.45, 16, 12), mat('#d9b44a', { metalness: .9, roughness: .25 })); fin.position.set(0, PH + 14.4, -11); s.add(fin); }
    // plane trees along the plaza (a real tree model, Sketchfab CC BY), two rows framing the portal
    model('tree').then(m0 => { const b = new THREE.Box3().setFromObject(m0), k = 13 / (b.max.y - b.min.y), c = b.getCenter(new THREE.Vector3());
      [[-30, 4], [-38, -6], [-46, 10], [30, 4], [38, -6], [46, 10], [-24, 16], [24, 16]].forEach(([x, z], j) => { const m = m0.clone(); m.scale.setScalar(k * (.85 + (j % 3) * .12)); m.position.set(x - c.x * k, -b.min.y * k, z - c.z * k); m.rotation.y = j * 1.7;
        m.traverse(q => { if (q.isMesh) q.castShadow = true; }); s.add(m); }); }).catch(() => {});
    // the four panels: clay first; a listing lays its star pattern out from the centre and glazes it
    const CITY = [
      { nm: W3('Xiva', 'Хива', 'Khiva'), y: 1990, pal: ['#1f6f9f', '#3fb6c9', '#f3efe2', '#e0b04a'] },
      { nm: W3('Buxoro', 'Бухара', 'Bukhara'), y: 1993, pal: ['#2f5f9e', '#68c0d8', '#f6f0df', '#c98a3a'] },
      { nm: W3('Shahrisabz', 'Шахрисабз', 'Shahrisabz'), y: 2000, pal: ['#16507f', '#2aa7b8', '#f4ecd8', '#d9a441'] },
      { nm: W3('Samarqand', 'Самарканд', 'Samarkand'), y: 2001, pal: ['#1a3f7a', '#35b0c8', '#f7f1e2', '#e3b346'] }];
    const PS = 6.4, PX = AW / 2 + 1.2 + PS / 2, slot = [[-PX - .4, 15], [-PX - .4, 6.6], [PX + .4, 15], [PX + .4, 6.6]];
    // the girih: a field of eight-pointed stars and crosses, drawn as lines (the layout) and as glazed tiles (the colours)
    function girih(g, w, pal, lines) { const n = 4, c = w / n; g.lineJoin = 'round';
      const star = (x, y, r) => { g.beginPath(); for (let k = 0; k < 16; k++) { const a = k * PI / 8 + PI / 8, rr = k % 2 ? r * .42 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); };
      if (!lines) { g.fillStyle = pal[0]; g.fillRect(0, 0, w, w); }
      for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const x = i * c, y = j * c;
        if (!lines) { g.fillStyle = pal[1]; star(x, y, c * .5); g.fill(); g.fillStyle = pal[2]; star(x, y, c * .26); g.fill(); g.fillStyle = pal[3]; g.beginPath(); g.arc(x, y, c * .07, 0, 7); g.fill();
          g.fillStyle = pal[2]; g.beginPath(); g.moveTo(x + c / 2, y + c * .2); g.lineTo(x + c * .8, y + c / 2); g.lineTo(x + c / 2, y + c * .8); g.lineTo(x + c * .2, y + c / 2); g.closePath(); g.fill(); }
        g.strokeStyle = lines ? '#fff6df' : 'rgba(250,244,228,.9)'; g.lineWidth = lines ? 7 : 5; star(x, y, c * .5); g.stroke(); star(x, y, c * .26); g.stroke();
        g.beginPath(); g.moveTo(x + c / 2, y + c * .2); g.lineTo(x + c * .8, y + c / 2); g.lineTo(x + c / 2, y + c * .8); g.lineTo(x + c * .2, y + c / 2); g.closePath(); g.stroke(); }
      g.lineWidth = lines ? 14 : 22; g.strokeStyle = lines ? '#fff6df' : pal[3]; g.strokeRect(10, 10, w - 20, w - 20); }
    const clayT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#c98f5f'; g.fillRect(0, 0, w, h); for (let k = 0; k < 2500; k++) { g.fillStyle = `rgba(${Math.random() < .5 ? '255,230,200' : '90,50,25'},${Math.random() * .12})`; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); }
      g.strokeStyle = 'rgba(90,50,25,.35)'; g.lineWidth = 3; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(k * w / 4, 0); g.lineTo(k * w / 4, h); g.moveTo(0, k * h / 4); g.lineTo(w, k * h / 4); g.stroke(); } });
    const P = CITY.map((c, k) => { const [x, y] = slot[k], g = new THREE.Group(); g.position.set(x, y, .06); s.add(g);
      const frame = new THREE.Mesh(new THREE.BoxGeometry(PS + .7, PS + .7, .35), mat('#f1e6cf', { roughness: .6 })); frame.position.z = -.12; frame.castShadow = true; g.add(frame);
      const clay = new THREE.Mesh(new THREE.PlaneGeometry(PS, PS), new THREE.MeshStandardMaterial({ map: clayT, roughness: .95 })); clay.position.z = .07; g.add(clay);
      const glazeT = canvasTex(1024, 1024, (q, w) => girih(q, w, c.pal, false)), lineT = canvasTex(1024, 1024, (q, w) => girih(q, w, c.pal, true));
      const glz = new THREE.Mesh(new THREE.PlaneGeometry(PS, PS), new THREE.MeshPhysicalMaterial({ map: glazeT, roughness: .18, clearcoat: 1, clearcoatRoughness: .08, transparent: true, opacity: 0 })); glz.position.z = .09; g.add(glz);
      // the layout lines grow out from the centre: a disc whose texture coordinates stay fixed to the panel, so a bigger disc shows more
      const lineM = new THREE.MeshBasicMaterial({ map: lineT, transparent: true, opacity: .95, depthWrite: false }), lines = new THREE.Mesh(new THREE.BufferGeometry(), lineM); lines.position.z = .11; g.add(lines);
      const setR = r => { const R = Math.min(r, PS * .72), geo = new THREE.CircleGeometry(Math.max(.001, R), 72), p = geo.attributes.position, uv = geo.attributes.uv;
        for (let i = 0; i < p.count; i++) { const px = clamp(p.getX(i), -PS / 2, PS / 2), py = clamp(p.getY(i), -PS / 2, PS / 2); p.setXY(i, px, py); uv.setXY(i, px / PS + .5, py / PS + .5); }
        lines.geometry.dispose(); lines.geometry = geo; lines.visible = r > .01; };
      setR(0);
      const lbT = canvasTex(1024, 220, (q, w, h) => { q.fillStyle = '#183f74'; q.fillRect(0, 0, w, h); q.strokeStyle = '#e3b346'; q.lineWidth = 10; q.strokeRect(5, 5, w - 10, h - 10);
        q.fillStyle = '#fbf6e8'; q.textAlign = 'center'; q.textBaseline = 'middle'; fit(q, tx(c.nm) + ' · ' + c.y, w - 80, 118, 800, SERIF); q.fillText(tx(c.nm) + ' · ' + c.y, w / 2, h / 2 + 4); });
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(PS, PS * 220 / 1024), new THREE.MeshStandardMaterial({ map: lbT, roughness: .35, transparent: true, opacity: .25 })); lb.position.set(0, -PS / 2 - .95, .08); g.add(lb);
      const L = lab(`<b>${esc(tx(c.nm))}</b> · ${c.y}`, () => g.localToWorld(new THREE.Vector3(Math.sign(x) * (PS / 2 + 2.6), 0, .4)), 'nd big'); L.a = 0;
      const shine = glow('#fff2c4', PS * 1.7, 0); shine.position.set(0, 0, .6); g.add(shine);
      return { c, g, glz, lb, L, shine, setR, v: 0 }; });
    const setP = (p, v) => { p.v = v; p.setR(clamp(v / .55, 0, 1) * PS * .72); const gq = clamp((v - .5) / .5, 0, 1); p.glz.material.opacity = gq; p.lb.material.opacity = .25 + .75 * gq; };
    let job = 0;
    function go(i, dur = 1400) { const my = ++job, d = dur ? 1 : 0, cur = i - 1;
      P.forEach((p, k) => { const want = k < cur ? 1 : 0; p.L.a = i === 0 || k === cur ? 1 : 0; p.L.e.classList.toggle('on', k === cur);
        if (k === cur) { setP(p, 0); tween(d ? 4200 : 1, q => { if (my === job) setP(p, q); }, d ? 900 : 0); tween(d ? 1800 : 1, q => { p.shine.material.opacity = Math.sin(q * PI) * .55; }, d ? 3600 : 0); }
        else setP(p, want); });
      if (i === 0) P.forEach(p => { p.L.a = 1; });
      band.material.color.setScalar(i >= P.length ? 1 : .75 + .06 * i);
      if (i === 0 || cur < 0) camAt(new THREE.Vector3(0, 13, 46), new THREE.Vector3(0, 11.5, 0), dur);
      else { const [x, y] = slot[cur]; camAt(new THREE.Vector3(x * .45, y + 2.5, 30), new THREE.Vector3(x * .62, y + .3, 0), dur); }
    }
    return { s, go, tick: null, n: sc.st.length, min: 8, far: 400, max: 70 };
  };

  // ---------------------------------------------------------------------------------------------- glob8: a loom weaving the region
  // owner 2026-12-24 ("these kind of card animation and design was used 2 times, come up with different idea"): peace in Central Asia
  // as one cloth woven on a loom. Each state is a band of warp threads in its colour, wound off its own spool; the talks of 2016 on are the
  // weft the shuttle carries across all five (gold: borders, blue: water, grey: transport); a red spool from China joins beside
  // Kyrgyzstan for the new corridor, and a teal thread runs out west through Turkmenistan to the Caspian.
  STY.map.loom = sc => {
    const s = stage('#f3ede2', 0, 0); s.fog = null; s.background = skyTex('#f7f1e6', '#e6dccb'); dim(s, .95, 1.9); s.environment = envMap(); s.environmentIntensity = .45;
    const sun = s.userData.sun; sun.position.set(-9, 16, 11); const sh = sun.shadow.camera; sh.left = -10; sh.right = 10; sh.top = 10; sh.bottom = -10; sh.far = 60; sh.updateProjectionMatrix();
    const fl = woodTex('#b98d5c', '#7a5531'); fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(3, 3);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: fl, roughness: .6 })); floor.rotation.x = -PI / 2; floor.receiveShadow = true; s.add(floor);
    const wallT = grain(512, 512, '#f1e7d6', ['#e9dcc6', '#f6eee0'], 2500, 2);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 14), new THREE.MeshStandardMaterial({ map: wallT, roughness: .95 })); wall.position.set(0, 7, -11); wall.receiveShadow = true; s.add(wall);
    const winM = new THREE.MeshBasicMaterial({ map: skyTex('#9cc6ea', '#fbf6ea', '#cfe2f2') });
    [-7, 7].forEach(x => { const w = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.4), winM); w.position.set(x, 6.6, -10.95); s.add(w);
      const fr = mat('#efe6d6'); [[0, 2.25, 3.5, .18], [0, -2.25, 3.5, .18], [-1.65, 0, .18, 4.6], [1.65, 0, .18, 4.6], [0, 0, .1, 4.4], [0, .6, 3.2, .1]].forEach(([dx, dy, bw, bh]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, .14), fr); b.position.set(x + dx, 6.6 + dy, -10.9); s.add(b); }); });
    // a hand-knotted rug under the loom
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(13, 9), new THREE.MeshStandardMaterial({ map: canvasTex(1024, 720, (g, w, h) => { g.fillStyle = '#8c2f2a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e2bf72'; g.lineWidth = 16; g.strokeRect(26, 26, w - 52, h - 52);
      g.lineWidth = 5; g.strokeRect(62, 62, w - 124, h - 124); for (let k = 0; k < 6; k++) { const x = 180 + k * 132; g.beginPath(); g.moveTo(x, h / 2 - 90); g.lineTo(x + 54, h / 2); g.lineTo(x, h / 2 + 90); g.lineTo(x - 54, h / 2); g.closePath(); g.stroke(); } }), roughness: 1 }));
    rug.rotation.x = -PI / 2; rug.position.set(0, .012, -1); rug.receiveShadow = true; s.add(rug);
    // the countries, west to east, then China (it joins in step 3)
    const ORDER = ['TKM', 'UZB', 'KAZ', 'TJK', 'KGZ', 'CHN'], HI = {}; sc.st.forEach(st => Object.assign(HI, st.hi || {})); HI.CHN = '#d8342b';
    const NT = 7, TS = .13, BW = NT * TS, GAP = .26, TOT = ORDER.length * BW + (ORDER.length - 1) * GAP, xOf = k => -TOT / 2 + k * (BW + GAP) + BW / 2;
    const ZF = 2.2, ZB = -5.2, YB = 3.1, LMAX = 5.6;
    // the loom: two posts each side, a breast beam at the front, a warp beam at the back, the reed in its swinging frame
    const oak = woodTex('#8a5a32', '#4e301a'), oakM = new THREE.MeshStandardMaterial({ map: oak, roughness: .55 });
    const box = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), oakM); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; s.add(m); return m; };
    const LW = TOT + 1.6;
    [-1, 1].forEach(sd => { box(.32, YB + .5, .32, sd * LW / 2, (YB + .5) / 2, ZF + .2); box(.32, YB + 2.6, .32, sd * LW / 2, (YB + 2.6) / 2, ZB - .3); box(.24, .24, ZF - ZB + .9, sd * LW / 2, .6, (ZF + ZB) / 2 - .05); box(.24, .24, ZF - ZB + .9, sd * LW / 2, YB - .25, (ZF + ZB) / 2 - .05); });
    const beam = (z, r) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, LW, 28), oakM); m.rotation.z = PI / 2; m.position.set(0, YB, z); m.castShadow = true; s.add(m); return m; };
    beam(ZF + .2, .2); beam(ZB - .3, .3);
    const reedZ = { v: ZF - .3 }, reed = new THREE.Group(); s.add(reed);
    { const top = new THREE.Mesh(new THREE.BoxGeometry(LW - .5, .16, .16), oakM), bot = top.clone(); top.position.y = YB + .7; bot.position.y = YB - .45; reed.add(top, bot);
      [-1, 1].forEach(sd => { const a = new THREE.Mesh(new THREE.BoxGeometry(.12, 2.6, .12), oakM); a.position.set(sd * (LW / 2 - .35), YB + .35, 0); reed.add(a); });
      const dents = new THREE.Mesh(new THREE.PlaneGeometry(TOT + .4, 1.1), new THREE.MeshStandardMaterial({ map: canvasTex(512, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(200,205,210,.9)'; for (let x = 0; x < w; x += 6) g.fillRect(x, 0, 2, h); }), transparent: true, metalness: .7, roughness: .35, side: THREE.DoubleSide }));
      dents.position.y = YB + .12; reed.add(dents); }
    // the creel at the back: a rack of spools, one per country, with its flag
    const creel = new THREE.Group(); s.add(creel); box(LW + .4, .18, .5, 0, 1.2, ZB - 2.6); box(LW + .4, .18, .5, 0, 2.7, ZB - 2.6);
    const T = ORDER.map((id, k) => { const c = col(HI[id] || '#999'), x = xOf(k), g = new THREE.Group(); s.add(g);
      const sp = new THREE.Group(); sp.position.set(x, 1.95, ZB - 2.6); g.add(sp);
      const core = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, BW + .1, 32), new THREE.MeshStandardMaterial({ color: c, roughness: .9, map: canvasTex(64, 256, q => { q.fillStyle = '#fff'; q.fillRect(0, 0, 64, 256); q.fillStyle = 'rgba(0,0,0,.12)'; for (let y = 0; y < 256; y += 4) q.fillRect(0, y, 64, 1.5); }) }));
      core.rotation.z = PI / 2; core.castShadow = true; sp.add(core);
      [-1, 1].forEach(sd => { const fl2 = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .06, 32), oakM); fl2.rotation.z = PI / 2; fl2.position.x = sd * (BW / 2 + .08); sp.add(fl2); });
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(.9, .6), new THREE.MeshStandardMaterial({ map: isoFlag(id), roughness: .8, side: THREE.DoubleSide })); flag.position.set(x, 3.55, ZB - 2.6); g.add(flag);
      const fpole = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .8, 8), mat('#c9a43a', { metalness: .8, roughness: .3 })); fpole.position.set(x - .48, 3.45, ZB - 2.6); g.add(fpole);
      // the warp: threads from the spool over the back beam to the breast beam
      const thr = new THREE.InstancedMesh(new THREE.CylinderGeometry(.016, .016, 1, 5), new THREE.MeshStandardMaterial({ color: c, roughness: .8, emissive: c, emissiveIntensity: .12 }), NT * 2);
      const M4 = new THREE.Matrix4(), seg = (j, a, b) => { const d = b.clone().sub(a), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); M4.compose(a.clone().add(b).multiplyScalar(.5), q, new THREE.Vector3(1, d.length(), 1)); thr.setMatrixAt(j, M4); };
      for (let j = 0; j < NT; j++) { const tx0 = x - BW / 2 + (j + .5) * TS; seg(j, new THREE.Vector3(tx0, 2.35, ZB - 2.6), new THREE.Vector3(tx0, YB + .3, ZB - .3)); seg(NT + j, new THREE.Vector3(tx0, YB + .3, ZB - .3), new THREE.Vector3(tx0, YB + .02, ZF + .2)); }
      thr.castShadow = true; g.add(thr);
      const L = lab(`<b>${esc(cName(id))}</b>`, new THREE.Vector3(x, k % 2 ? 5.15 : 4.35, ZB - 2.6), 'nd'); L.a = 0;
      return { id, k, x, g, L, on: 0 }; });
    const show = (t, v) => { t.on = v; t.g.scale.setScalar(Math.max(.001, v)); t.g.position.set(t.x * (1 - v), 0, (ZB - 2.6) * (1 - v)); t.g.visible = v > .01; };
    // the cloth: drawn once; the rows woven so far show from the breast beam back to the fell
    const L1 = 2.4, L2 = 3.7, L3 = LMAX, WEFT = ['#e9b93c', '#3a8fd9', '#8d99ae'], RED = '#d8342b', TEAL = '#1fb5a5';
    const CW = 2048, CH = 2048, cxOf = k => (xOf(k) + TOT / 2 + .2) / (TOT + .4) * CW, vy = L => CH - L / LMAX * CH;
    const clothT = canvasTex(CW, CH, (g, w, h) => { g.fillStyle = '#f3ead8'; g.fillRect(0, 0, w, h);
      ORDER.forEach((id, k) => { const x0 = cxOf(k) - BW / (TOT + .4) * CW / 2, bw = BW / (TOT + .4) * CW, y1 = id === 'CHN' ? vy(L1) : h; g.fillStyle = HI[id]; g.fillRect(x0, 0, bw, y1);
        g.fillStyle = 'rgba(255,255,255,.35)'; for (let x = x0; x < x0 + bw; x += bw / NT) g.fillRect(x, 0, 2, y1); });
      const row = (L, c, k0, k1, th = 14) => { const xa = k0 < 0 ? 0 : cxOf(k0) - BW / (TOT + .4) * CW / 2, xb = cxOf(k1) + BW / (TOT + .4) * CW / 2; g.fillStyle = c; for (let x = xa; x < xb; x += 16) g.fillRect(x, vy(L) - th / 2, 11, th); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(xa, vy(L) + th / 2 - 3, xb - xa, 3); };
      for (let L = .12, j = 0; L < L1; L += .11, j++) row(L, WEFT[Math.floor(j / 2) % 3], 0, 4, 26);
      for (let L = L1 + .1, j = 0; L < L2; L += .11, j++) row(L, j % 3 < 2 ? RED : WEFT[j % 3], j % 3 < 2 ? 1 : 0, 5, 26);
      for (let L = L2 + .1, j = 0; L < L3; L += .11, j++) row(L, j % 3 < 2 ? TEAL : WEFT[j % 3], j % 3 < 2 ? -1 : 0, j % 3 < 2 ? 1 : 5, 26);
      // an ikat motif over the cloth: soft-edged diamonds
      g.globalAlpha = .18; g.fillStyle = '#fff'; for (let y = 120; y < h; y += 260) for (let x = 120; x < w; x += 300) { g.beginPath(); g.moveTo(x, y - 90); g.lineTo(x + 60, y); g.lineTo(x, y + 90); g.lineTo(x - 60, y); g.closePath(); g.fill(); } g.globalAlpha = 1; });
    clothT.anisotropy = 16;
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(TOT + .4, 1), new THREE.MeshStandardMaterial({ map: clothT, roughness: .85, side: THREE.DoubleSide })); cloth.rotation.x = -PI / 2; cloth.receiveShadow = true; s.add(cloth);
    let LL = 0; const setL = L => { LL = L; cloth.visible = L > .02; cloth.scale.y = Math.max(.001, L); cloth.position.set(0, YB + .03, ZF + .2 - L / 2); clothT.repeat.y = L / LMAX; reed.position.z = ZF + .2 - L - .25; };
    setL(0);
    // the shuttle: a boat of polished wood that flies across the shed with its weft
    const shut = new THREE.Group(); s.add(shut);
    { const b = new THREE.Mesh(new THREE.CapsuleGeometry(.11, .9, 6, 16), new THREE.MeshStandardMaterial({ map: woodTex('#c08a52', '#7a5230'), roughness: .3 })); b.rotation.z = PI / 2; b.scale.set(1, 1, .7); b.castShadow = true; shut.add(b);
      const bob = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .5, 12), mat('#ffffff')); bob.rotation.z = PI / 2; bob.position.y = .06; shut.add(bob); shut.userData.bob = bob; }
    const weft = new THREE.Mesh(new THREE.BoxGeometry(1, .02, .02), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: .2 })); s.add(weft);
    shut.visible = weft.visible = false;
    // where the corridor and the sea route go: a red thread into China's spool, a teal one out west to the Caspian
    const sea = new THREE.Group(); s.add(sea); sea.visible = false;
    { const sx = -LW / 2 - 1.7, sp = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .9, 32), mat(TEAL, { roughness: .7 })); sp.position.set(sx, .5, ZF - 4.2); sp.castShadow = true; sea.add(sp);
      const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(xOf(0) - BW / 2, YB + .04, ZF - 3.4), new THREE.Vector3(-LW / 2 - .6, YB - .3, ZF - 3.1), new THREE.Vector3(sx + .2, 1.3, ZF - 4), new THREE.Vector3(sx, 1, ZF - 4.2)]), 40, .03, 6), mat(TEAL, { emissive: col(TEAL), emissiveIntensity: .3 }));
      sea.add(t); sea.userData.L = lab(`<b>${esc(tx(W3('Kaspiy dengizi', 'Каспийское море', 'Caspian Sea')))}</b> · ${esc(tx((sc.st[3] && sc.st[3].pins && sc.st[3].pins[0] && sc.st[3].pins[0][2]) || W3('Turkmanboshi', 'Туркменбаши', 'Turkmenbashi')))}`, new THREE.Vector3(sx, 1.9, ZF - 4.2), 'nd big'); sea.userData.L.a = 0; }
    const KEY = [W3('chegaralar', 'границы', 'borders'), W3('suv', 'вода', 'water'), W3('transport', 'транспорт', 'transport')];
    const keyL = KEY.map((k, j) => { const L = lab(`<span style="display:inline-block;width:14px;height:14px;border-radius:3px;background:${WEFT[j]};margin-right:6px;vertical-align:-2px"></span><b>${esc(tx(k))}</b>`, new THREE.Vector3(LW / 2 + .5, YB - .2, ZF + 1.2 - j * .7), 'nd'); L.a = 0; return L; });
    const corL = lab(`<span style="display:inline-block;width:14px;height:14px;border-radius:3px;background:${RED};margin-right:6px;vertical-align:-2px"></span><b>${esc(((sc.st[2] || {}).pins || []).map(p => tx(p[2])).join(' – ') || 'Andijon – Qashqar')}</b>`, new THREE.Vector3(LW / 2 + .5, YB - .2, ZF - 1.0), 'nd'); corL.a = 0;
    let job = 0, run = null;
    function weave(L0, L1b, colors, k0, k1, dur, my) { const xa = k0 < 0 ? -LW / 2 - .2 : xOf(k0) - BW / 2 - .15, xb = xOf(k1) + BW / 2 + .15, passes = Math.max(4, Math.round(dur / 700));
      shut.visible = weft.visible = true; run = { xa, xb, passes, L0, L1: L1b, colors, t0: performance.now(), dur, my }; }
    function go(i, dur = 1400) { const my = ++job, d = dur ? 1 : 0, st = sc.st[i] || {}, ids = Object.keys(st.hi || {});
      T.forEach(t => { const want = ids.includes(t.id) || (i >= 1 && t.id !== 'CHN') || (i >= 2 && t.id === 'CHN') ? 1 : 0, v0 = t.on; t.L.a = want ? (ids.includes(t.id) ? 1 : .55) : 0; t.L.e.classList.toggle('on', ids.includes(t.id) && i > 0);
        if (Math.abs(want - v0) > .01) tween(d ? 1400 : 1, q => show(t, v0 + (want - v0) * ease(q)), d && want ? 300 + t.k * 160 : 0); else show(t, want); });
      keyL.forEach(L => { L.a = i >= 1 ? 1 : 0; }); corL.a = i >= 2 ? 1 : 0; sea.visible = i >= 3; sea.userData.L.a = i >= 3 ? 1 : 0;
      const tgtL = [0, L1, L2, L3][i] ?? L3, fromL = [0, 0, L1, L2][i] ?? 0;
      run = null; shut.visible = weft.visible = false;
      if (!d || i === 0) setL(tgtL);
      else { setL(fromL); const cs = [null, WEFT, [RED, WEFT[0], RED, WEFT[1]], [TEAL, WEFT[2], TEAL, WEFT[0]]][i];
        setTimeout(() => { if (my === job) weave(fromL, tgtL, cs, i === 3 ? -1 : 0, i === 2 ? 5 : 4, 5200, my); }, 1300); }
      if (i === 3) sea.scale.setScalar(1);
      camAt(new THREE.Vector3(i === 3 ? -2.4 : 1.2, 9.8, 12.8), new THREE.Vector3(i === 3 ? -1.2 : 0, 2.4, -1.2), dur);
    }
    function tick(t) { if (!run) return; const q = (performance.now() - run.t0) / run.dur; if (run.my !== job) { run = null; return; }
      if (q >= 1) { setL(run.L1); run = null; shut.visible = weft.visible = false; return; }
      const p = q * run.passes, j = Math.floor(p), f = p - j, dir = j % 2 ? -1 : 1, x = dir > 0 ? run.xa + (run.xb - run.xa) * f : run.xb - (run.xb - run.xa) * f, L = run.L0 + (run.L1 - run.L0) * q;
      setL(L); const zf = ZF + .2 - L; shut.position.set(x, YB + .1, zf - .08); const c = run.colors[j % run.colors.length];
      weft.material.color.set(c); weft.material.emissive.set(c); const a = dir > 0 ? run.xa : run.xb; weft.scale.x = Math.max(.01, Math.abs(x - a)); weft.position.set((x + a) / 2, YB + .06, zf - .04);
      shut.userData.bob.material.color.set(c); reed.position.z = zf - .25 - Math.max(0, Math.sin(f * PI * 2)) * .25; }
    return { s, go, tick, n: sc.st.length, min: 5, far: 200, max: 30 };
  };

  // ---------------------------------------------------------------------------------------------- glob9: a dastarkhan in a tea house
  // owner 2026-12-24 (the jigsaw: "I don't understand what's going on, animations are not explaining anything, everything is bright"):
  // integration as a shared table, the oldest custom of the region. A low table on a Bukhara carpet (a real carpet, Sketchfab CC BY) in a
  // tea house: every state has its bowl and its little flag. The broad sense pours tea for seven, Mongolia and Afghanistan too; 1993 leaves
  // the five republics at the table and names the region; 1990 shows the five leaders drawing close while the USSR still stood; 2017-18
  // pours a new round in Samarkand and Astana, with the six priorities as six dishes on the table.
  STY.map.tea = sc => {
    const s = stage('#efe3cf', 0, 0); s.fog = null; s.background = skyTex('#a9cdea', '#f6ecd9', '#dcebf3'); dim(s, .9, 1.8); s.environment = envMap(); s.environmentIntensity = .5;
    const sun = s.userData.sun; sun.position.set(-6, 12, 7); const sh = sun.shadow.camera; sh.left = -8; sh.right = 8; sh.top = 8; sh.bottom = -8; sh.far = 50; sh.updateProjectionMatrix();
    // the tea house: a wooden floor, a raised platform (supa), carved columns of an ayvan and a garden behind
    const fl = woodTex('#a27447', '#6b4627'); fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(4, 4);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ map: fl, roughness: .65 })); floor.rotation.x = -PI / 2; floor.receiveShadow = true; s.add(floor);
    const grass = new THREE.Mesh(new THREE.PlaneGeometry(200, 80), new THREE.MeshStandardMaterial({ map: grain(256, 256, '#8fb35a', ['#7fa24c', '#9fc16a'], 3000, 3), roughness: 1 })); grass.rotation.x = -PI / 2; grass.position.set(0, -.02, -48); s.add(grass);
    const walnut = woodTex('#7a4a28', '#43260f'), wM = new THREE.MeshStandardMaterial({ map: walnut, roughness: .5 });
    const supa = new THREE.Mesh(new THREE.BoxGeometry(11, .5, 7.6), wM); supa.position.set(0, .25, 0); supa.castShadow = supa.receiveShadow = true; s.add(supa);
    const colP = [[.32, 0], [.42, .15], [.3, .4], [.26, 1.2], [.24, 3.4], [.3, 3.7], [.22, 3.9], [.5, 4.15], [.62, 4.4], [0, 4.45]].map(([r, y]) => new THREE.Vector2(r, y));
    for (let k = -3; k <= 3; k++) { const c = new THREE.Mesh(new THREE.LatheGeometry(colP, 24), wM); c.position.set(k * 3.2, 0, -5.4); c.castShadow = true; s.add(c); }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(22, .5, .6), wM); lintel.position.set(0, 4.65, -5.4); s.add(lintel);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(22, 12), new THREE.MeshStandardMaterial({ map: canvasTex(1024, 512, (g, w, h) => { g.fillStyle = '#6e3f1f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e2b86a'; g.lineWidth = 6; for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } g.strokeStyle = '#2b7a8c'; g.lineWidth = 10; g.strokeRect(20, 20, w - 40, h - 40); }), roughness: .7, side: THREE.DoubleSide }));
    ceil.rotation.x = PI / 2; ceil.position.set(0, 4.9, -8.6); ceil.scale.y = .25; s.add(ceil);
    model('tree').then(m0 => { const b = new THREE.Box3().setFromObject(m0), k = 9 / (b.max.y - b.min.y), c = b.getCenter(new THREE.Vector3()); [[-12, -14], [-4, -18], [5, -15], [13, -19], [-19, -22], [20, -13]].forEach(([x, z], j) => { const m = m0.clone(); m.scale.setScalar(k * (.8 + (j % 3) * .15)); m.position.set(x - c.x * k, -b.min.y * k, z - c.z * k); m.rotation.y = j * 2.1; s.add(m); }); }).catch(() => {});
    // the carpet and the low round table (xontaxta) with a dastarkhan
    model('bcarpet').then(m => { const b = new THREE.Box3().setFromObject(m), k = 9.6 / (b.max.x - b.min.x), c = b.getCenter(new THREE.Vector3()); m.scale.setScalar(k); m.position.set(-c.x * k, .505 - b.min.y * k, -c.z * k); m.traverse(q => { if (q.isMesh) { q.receiveShadow = true; q.castShadow = false; } }); s.add(m); }).catch(() => {});
    const TY = 1.45, TR = 2.1, table = new THREE.Group(); s.add(table);
    { const top = new THREE.Mesh(new THREE.CylinderGeometry(TR, TR, .14, 64), wM); top.position.y = TY - .07; top.castShadow = top.receiveShadow = true; table.add(top);
      const cloth = new THREE.Mesh(new THREE.CylinderGeometry(TR - .15, TR - .15, .02, 64), new THREE.MeshStandardMaterial({ map: canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#f5efe1'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a63a8'; g.lineWidth = 14;
        g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 20, 0, 7); g.stroke(); g.lineWidth = 6; for (let k = 0; k < 24; k++) { const a = k / 24 * PI * 2; g.beginPath(); g.ellipse(w / 2 + Math.cos(a) * w * .42, h / 2 + Math.sin(a) * h * .42, 22, 12, a, 0, 7); g.stroke(); } }), roughness: .9 }));
      cloth.position.y = TY + .01; cloth.receiveShadow = true; table.add(cloth);
      for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4, l = new THREE.Mesh(new THREE.CylinderGeometry(.1, .13, TY - .62, 12), wM); l.position.set(Math.cos(a) * (TR - .45), (TY - .62) / 2 + .5, Math.sin(a) * (TR - .45)); l.castShadow = true; table.add(l); } }
    // bowls (a real tea bowl, Sketchfab CC BY, glazed here in the blue cotton pattern of Uzbek piyolas)
    const paxta = canvasTex(1024, 512, (g, w, h) => { g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f4fa0'; g.strokeStyle = '#1f4fa0';
      for (let x = 0; x < w; x += 128) { const y = h * .55; g.lineWidth = 6; g.beginPath(); g.arc(x + 64, y, 26, 0, 7); g.stroke(); for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4; g.beginPath(); g.ellipse(x + 64 + Math.cos(a) * 34, y + Math.sin(a) * 34, 16, 9, a, 0, 7); g.fill(); } }
      g.fillRect(0, h * .12, w, 10); g.fillRect(0, h * .86, w, 8); for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, h * .14); g.lineTo(x + 16, h * .24); g.lineTo(x + 32, h * .14); g.fill(); } });
    const IDS = ['UZB', 'KAZ', 'KGZ', 'TJK', 'TKM', 'MNG', 'AFG'], HI = {}; sc.st.forEach(st => Object.assign(HI, st.hi || {}));
    const angOf = (k, n) => PI / 2 + (k + .5) / n * PI * 2;
    const C = IDS.map((id, k) => { const g = new THREE.Group(); s.add(g); const a = angOf(k, IDS.length), r = TR - .55; g.position.set(Math.cos(a) * r, TY + .02, Math.sin(a) * r);
      const tea = new THREE.Mesh(new THREE.CircleGeometry(.2, 32), new THREE.MeshStandardMaterial({ color: 0x9a4a12, roughness: .15, metalness: .1, transparent: true, opacity: .92 })); tea.rotation.x = -PI / 2; tea.visible = false; g.add(tea);
      const fp = new THREE.Group(); fp.position.set(Math.cos(a) * .42, 0, Math.sin(a) * .42); g.add(fp);
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .7, 6), mat('#c9a43a', { metalness: .8, roughness: .3 })); stick.position.y = .35; fp.add(stick);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, .04, 16), stick.material); base.position.y = .02; fp.add(base);
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(.42, .28).translate(.21, 0, 0), new THREE.MeshStandardMaterial({ map: isoFlag(id), roughness: .8, side: THREE.DoubleSide })); flag.position.y = .55; flag.rotation.y = -a + PI / 2; fp.add(flag);
      const L = lab(`<b>${esc(cName(id))}</b>`, () => g.localToWorld(new THREE.Vector3(Math.cos(a) * .5, .95, Math.sin(a) * .5)), 'nd'); L.a = 0;
      return { id, k, g, a, tea, fill: 0, L, out: 0, r }; });
    let bowlH = .2;
    model('piyola').then(m0 => { const b = new THREE.Box3().setFromObject(m0), k = .5 / (b.max.x - b.min.x), c = b.getCenter(new THREE.Vector3()); bowlH = (b.max.y - b.min.y) * k;
      m0.traverse(q => { if (q.isMesh) { q.material = q.material.clone(); q.material.map = paxta; q.material.color.set(0xffffff); q.material.roughness = .18; q.material.needsUpdate = true; } });
      C.forEach(cp => { const m = m0.clone(); m.scale.setScalar(k); m.position.set(-c.x * k, -b.min.y * k, -c.z * k); cp.g.add(m); cp.tea.geometry = new THREE.CircleGeometry(.21, 32); setFill(cp, cp.fill); }); }).catch(() => {});
    const setFill = (cp, v) => { cp.fill = v; cp.tea.visible = v > .02; cp.tea.position.y = bowlH * (.25 + .55 * v); cp.tea.scale.setScalar(.7 + .3 * v); };
    // the teapot on the table; it lifts, tilts over a bowl and pours a stream of tea
    const pot = new THREE.Group(); s.add(pot); const HOME = new THREE.Vector3(0, TY + .02, 0); pot.position.copy(HOME);
    const potIn = new THREE.Group(); pot.add(potIn);
    model('teapot').then(m => { const b = new THREE.Box3().setFromObject(m), k = .72 / (b.max.y - b.min.y), c = b.getCenter(new THREE.Vector3()); m.scale.setScalar(k); m.position.set(-c.x * k, -b.min.y * k, -c.z * k); potIn.add(m); }).catch(() => {});
    const stream = new THREE.Mesh(new THREE.CylinderGeometry(.025, .018, 1, 10), new THREE.MeshStandardMaterial({ color: 0xa65a1a, roughness: .1, transparent: true, opacity: .85 })); stream.visible = false; s.add(stream);
    // plaques for the meetings, and the six dishes of 2017
    const plaqueT = txt => canvasTex(1024, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#e9c46a'); gr.addColorStop(1, '#b8860b'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#7a5a12'; g.lineWidth = 10; g.strokeRect(12, 12, w - 24, h - 24); g.fillStyle = '#3a2a08'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, txt, w - 80, 120, 800, SERIF); g.fillText(txt, w / 2, h / 2 + 6); });
    const plaques = (sc.st.map(st => (st.pins || []).map(p => tx(p[2])))).map(list => list.map((t, j) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.9, .48, .08), [mat('#b8860b'), mat('#b8860b'), mat('#b8860b'), mat('#b8860b'), new THREE.MeshStandardMaterial({ map: plaqueT(t), metalness: .55, roughness: .3 }), mat('#b8860b')]);
      m.position.set((j - (list.length - 1) / 2) * 2.1, TY + .32, TR + .55); m.rotation.x = -.35; m.scale.setScalar(.001); m.castShadow = true; s.add(m); return m; }));
    const dishes = []; for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2 + PI / 6, g = new THREE.Group(); g.position.set(Math.cos(a) * .95, TY + .02, Math.sin(a) * .95); s.add(g);
      const d = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [.2, 0], [.27, .06], [.3, .07]].map(([r, y]) => new THREE.Vector2(r, y)), 24), new THREE.MeshStandardMaterial({ map: paxta, roughness: .2, side: THREE.DoubleSide })); g.add(d);
      const cl = ['#d9a441', '#8b3a2a', '#f1e3c2', '#6f8f3a', '#c9622a', '#e8d6a8'][k]; for (let j = 0; j < 5; j++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.055, 10, 8), mat(cl, { roughness: .5 })); b.position.set((Math.random() - .5) * .22, .08, (Math.random() - .5) * .22); g.add(b); }
      g.scale.setScalar(.001); dishes.push(g); }
    const sixL = lab(`<b>6</b> ${esc(tx(W3("ustuvor yo'nalish", 'приоритетов', 'priorities')))}`, new THREE.Vector3(0, TY + 2.4, -1.4), 'nd big'); sixL.a = 0;
    let job = 0; const tasks = [];
    // pour into each bowl in turn: lift, move over the bowl, tilt, a stream, the bowl fills, on to the next
    function pourAll(list, t0, my) { list.forEach((cp, j) => { const at = t0 + j * 1250;
      tween(500, q => { if (my !== job) return; const p = cp.g.position, dir = new THREE.Vector3(-Math.cos(cp.a), 0, -Math.sin(cp.a)), tgt = p.clone().add(dir.multiplyScalar(.62)).setY(TY + .45);
        if (q === 0 || !pot.userData.from) pot.userData.from = pot.position.clone(); pot.position.lerpVectors(pot.userData.from, tgt, ease(q)); pot.rotation.y = -cp.a + PI; }, at, () => { pot.userData.from = null; });
      tween(650, q => { if (my !== job) return; const tilt = Math.sin(Math.min(1, q * 1.4) * PI / 2) * .75 * (q < .85 ? 1 : (1 - q) / .15); potIn.rotation.z = tilt;
        const spout = potIn.localToWorld(new THREE.Vector3(.42, .45, 0)), end = cp.g.position.clone().setY(TY + bowlH * .6); stream.visible = q > .12 && q < .9;
        if (stream.visible) { const mid = spout.clone().add(end).multiplyScalar(.5), d = end.clone().sub(spout); stream.position.copy(mid); stream.scale.y = d.length(); stream.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); setFill(cp, Math.min(1, cp.fill + .03)); } }, at + 520, () => { stream.visible = false; potIn.rotation.z = 0; }); });
      tween(600, q => { if (my !== job) return; if (q === 0 || !pot.userData.back) pot.userData.back = pot.position.clone(); pot.position.lerpVectors(pot.userData.back, HOME, ease(q)); }, t0 + list.length * 1250 + 200, () => { pot.userData.back = null; }); }
    function go(i, dur = 1400) { const my = ++job, d = dur ? 1 : 0, st = sc.st[i] || {}, ids = Object.keys(st.hi || {});
      stream.visible = false; potIn.rotation.z = 0; pot.position.copy(HOME); pot.userData = {};
      const five = i >= 1, tight = i === 2;
      C.forEach(cp => { const inC = ids.includes(cp.id), r1 = inC ? (tight ? TR - .75 : cp.r) : TR + 1.9, n = five ? 5 : 7, kk = five ? Math.max(0, IDS.slice(0, 5).indexOf(cp.id)) : cp.k, a1 = inC ? angOf(kk, n) : cp.a;
        const p0 = cp.g.position.clone(), p1 = new THREE.Vector3(Math.cos(a1) * r1, inC ? TY + .02 : .53, Math.sin(a1) * r1);
        tween(d ? 1600 : 1, q => { if (my !== job) return; cp.g.position.lerpVectors(p0, p1, ease(q)); if (!inC) cp.g.position.y = p0.y + (p1.y - p0.y) * q + Math.sin(q * PI) * .5; }, d ? 200 : 0);
        cp.L.a = inC ? 1 : (i ? .45 : 0); cp.L.e.classList.toggle('on', inC); setFill(cp, inC ? (i === 0 && d ? 0 : cp.fill || (d ? 0 : 1)) : 0);
        if (!d && inC) setFill(cp, 1); });
      plaques.forEach((ps, j) => ps.forEach((m, k2) => { const want = j === i ? 1 : 0, s0 = m.scale.x; tween(d ? 700 : 1, q => m.scale.setScalar(Math.max(.001, s0 + (want - s0) * q)), d && want ? 1500 + k2 * 400 : 0); }));
      dishes.forEach((g, k) => { const want = i === 3 ? 1 : 0, s0 = g.scale.x; tween(d ? 600 : 1, q => g.scale.setScalar(Math.max(.001, s0 + (want - s0) * q)), d && want ? 2200 + k * 250 : 0); }); sixL.a = i === 3 ? 1 : 0;
      if (d) { const list = C.filter(cp => ids.includes(cp.id)); if (i !== 1) { list.forEach(cp => setFill(cp, i === 0 ? 0 : .35)); setTimeout(() => { if (my === job) pourAll(list, 0, my); }, 1900); } else list.forEach(cp => setFill(cp, Math.max(cp.fill, .9))); }
      camAt(new THREE.Vector3(0, 6.6, 7.6), new THREE.Vector3(0, TY - .1, .3), dur);
    }
    return { s, go, tick: null, n: sc.st.length, min: 3, far: 300, max: 16 };
  };

  // ---------------------------------------------------------------------------------------------- glob9: four hourglasses in a madrasa wall
  // owner 2026-12-24 ("I told you to replace mountain walking many times... come up with a different idea"): how long each foreign rule
  // lasted, as sand. Four antique hourglasses (a real model, Sketchfab CC BY) stand in the arched niches of a madrasa wall; each holds sand
  // in proportion to its years. In turn each is turned over, its sand runs down and the years count up on the plaque below.
  STY.bars.hglass = sc => {
    const s = stage('#f2e9d9', 0, 0); s.fog = null; s.background = skyTex('#f6efe3', '#e6d8c0'); dim(s, 1, 2); s.environment = envMap(); s.environmentIntensity = .55;
    const sun = s.userData.sun; sun.position.set(-8, 16, 14); const sh = sun.shadow.camera; sh.left = -14; sh.right = 14; sh.top = 12; sh.bottom = -4; sh.far = 60; sh.updateProjectionMatrix();
    const n = sc.data.length, mx = Math.max(...sc.data.map(d => d[1])), GAP = 4.6, W = n * GAP;
    // the wall: brick with a tiled dado, an arched niche for each hourglass, a stone shelf
    const br = brickTex(1024, 1024, 72, 26, '#d5b48a'); br.wrapS = br.wrapT = THREE.RepeatWrapping; br.repeat.set(6, 3);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(W + 24, 16), new THREE.MeshStandardMaterial({ map: br, roughness: .9 })); wall.position.set(0, 6, -1.6); wall.receiveShadow = true; s.add(wall);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(W + 30, 20), new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#d9c7a8'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,90,60,.35)'; g.lineWidth = 3; for (let k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(k * w / 4, 0); g.lineTo(k * w / 4, h); g.moveTo(0, k * h / 4); g.lineTo(w, k * h / 4); g.stroke(); } }), roughness: .85 }));
    floor.material.map.wrapS = floor.material.map.wrapT = THREE.RepeatWrapping; floor.material.map.repeat.set(8, 5); floor.rotation.x = -PI / 2; floor.position.set(0, -2.4, 6); floor.receiveShadow = true; s.add(floor);
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(W + 3, .5, 3.2), mat('#efe4cf', { roughness: .6 })); shelf.position.set(0, -.25, 0); shelf.castShadow = shelf.receiveShadow = true; s.add(shelf);
    const dado = new THREE.Mesh(new THREE.PlaneGeometry(W + 24, 1.9), new THREE.MeshStandardMaterial({ map: canvasTex(1024, 96, (g, w, h) => { g.fillStyle = '#1f5f8f'; g.fillRect(0, 0, w, h); g.fillStyle = '#5fc3d1'; for (let x = 0; x < w; x += 48) { g.beginPath(); g.moveTo(x, h / 2); g.lineTo(x + 24, 10); g.lineTo(x + 48, h / 2); g.lineTo(x + 24, h - 10); g.closePath(); g.fill(); } }), roughness: .3 }));
    dado.material.map.wrapS = THREE.RepeatWrapping; dado.material.map.repeat.x = 6; dado.position.set(0, -1.45, -1.58); s.add(dado);
    const nicheM = new THREE.MeshStandardMaterial({ color: 0xf6eedf, roughness: .8 });
    const PAL2 = ['#c0392b', '#2e86c1', '#d68910', '#7d3c98'];
    const H = sc.data.map((d, k) => { const x = (k - (n - 1) / 2) * GAP, c = PAL2[k % PAL2.length];
      const sh2 = new THREE.Shape(); sh2.moveTo(-1.55, 0); sh2.lineTo(-1.55, 5.2); sh2.quadraticCurveTo(-1.55, 6.6, 0, 7.2); sh2.quadraticCurveTo(1.55, 6.6, 1.55, 5.2); sh2.lineTo(1.55, 0); sh2.lineTo(-1.55, 0);
      const ni = new THREE.Mesh(new THREE.ShapeGeometry(sh2, 20), nicheM); ni.position.set(x, 0, -1.55); ni.receiveShadow = true; s.add(ni);
      const rimC = new THREE.CatmullRomCurve3(sh2.getPoints(30).slice(1, -1).map(p => new THREE.Vector3(p.x, p.y, .06))); const rim = new THREE.Mesh(new THREE.TubeGeometry(rimC, 60, .1, 8), mat('#2aa7b8', { roughness: .3 })); rim.position.set(x, 0, -1.55); s.add(rim);
      const g = new THREE.Group(); g.position.set(x, 0, -.1); s.add(g); const inner = new THREE.Group(); g.add(inner);
      // our own sand: a cone in the upper bulb, a heap in the lower, a thin stream between
      const sandM = new THREE.MeshStandardMaterial({ color: col(c).lerp(col('#e8c78a'), .08), roughness: .9, emissive: col(c), emissiveIntensity: .22 });
      const topS = new THREE.Mesh(new THREE.ConeGeometry(.5, 1, 32), sandM), botS = new THREE.Mesh(new THREE.ConeGeometry(.5, 1, 32), sandM), str = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1, 6), sandM);
      topS.rotation.x = PI; inner.add(topS, botS, str);
      const plT = canvasTex(1024, 300, () => {}); const pl = new THREE.Mesh(new THREE.PlaneGeometry(4.1, 1.2), new THREE.MeshStandardMaterial({ map: plT, roughness: .4, metalness: .3 })); pl.position.set(x, -.9, 1.63); s.add(pl);
      const paint = yrs => { const q = plT.userData.c.getContext('2d'), w = 1024, h = 300; const gr = q.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f1d48a'); gr.addColorStop(1, '#c79a3c'); q.fillStyle = gr; q.fillRect(0, 0, w, h);
        q.strokeStyle = '#7a5a12'; q.lineWidth = 12; q.strokeRect(10, 10, w - 20, h - 20); q.fillStyle = '#241603'; q.textAlign = 'center'; fit(q, tx(d[0]), w - 80, 96, 800, FONT); q.fillText(tx(d[0]), w / 2, 116);
        q.fillStyle = c; q.font = `900 120px ${FONT}`; q.fillText(`${yrs} ${tx(sc.unit)}`, w / 2, 250); plT.needsUpdate = true; };
      paint(0);
      const L = lab(`<b>${esc(tx(d[0]))}</b>`, new THREE.Vector3(x, 7.9, -.1), 'nd'); L.a = 1;
      return { d, k, x, g, inner, topS, botS, str, paint, L, frac: d[1] / mx, done: 0, shown: -1 }; });
    let GB = { y0: .35, y1: 2.45, r: .42 };   // the glass bulbs, measured from the model when it loads
    const place = (h, q) => { const a = h.frac, yN = (GB.y0 + GB.y1) / 2, hb = (GB.y1 - GB.y0) / 2 * .92, hTop = hb * a * (1 - q), hBot = hb * a * q;
      h.topS.visible = hTop > .01; h.topS.scale.set(GB.r * 1.6 * Math.sqrt(a * (1 - q) + .02), hTop, GB.r * 1.6 * Math.sqrt(a * (1 - q) + .02)); h.topS.position.y = yN + .12 + hTop / 2;
      h.botS.visible = hBot > .01; h.botS.scale.set(GB.r * 1.7 * Math.sqrt(a * q + .02), hBot, GB.r * 1.7 * Math.sqrt(a * q + .02)); h.botS.position.y = GB.y0 + .08 + hBot / 2;
      h.str.visible = q > .01 && q < .99; h.str.scale.y = yN - GB.y0 - hBot; h.str.position.y = (yN + GB.y0 + hBot) / 2; };
    model('hglass').then(m0 => { const b = new THREE.Box3().setFromObject(m0), k = 4.6 / (b.max.y - b.min.y), c = b.getCenter(new THREE.Vector3());
      let gb = null; m0.traverse(q => { if (q.isMesh && /glass/i.test(q.name)) { gb = new THREE.Box3().setFromObject(q); q.material = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .04, transparent: true, opacity: .1, clearcoat: 1, depthWrite: false }); q.renderOrder = 2; }
        if (q.isMesh && /sand/i.test(q.name)) q.visible = false; });
      if (gb) GB = { y0: (gb.min.y - b.min.y) * k, y1: (gb.max.y - b.min.y) * k, r: (gb.max.x - gb.min.x) / 2 * k };
      H.forEach(h => { const m = m0.clone(); m.scale.setScalar(k); m.position.set(-c.x * k, -b.min.y * k, -c.z * k); h.inner.add(m); place(h, h.done); }); }).catch(() => {});
    H.forEach(h => place(h, 0));
    let job = 0;
    function go(i, dur = 1400) { const my = ++job, d = dur ? 1 : 0;
      H.forEach((h, k) => { h.done = d ? 0 : 1; place(h, h.done); h.paint(d ? 0 : h.d[1]); h.inner.rotation.z = 0; if (!d) return;
        const t0 = 900 + k * 3300;
        tween(900, q => { if (my !== job) return; h.inner.rotation.z = ease(q) * PI; h.inner.position.y = Math.sin(q * PI) * .9 + (q === 1 ? 0 : 0); }, t0, () => { h.inner.rotation.z = 0; h.inner.position.y = 0; });
        tween(2300, q => { if (my !== job) return; h.done = q; place(h, q); const yrs = Math.round(h.d[1] * q); if (yrs !== h.shown) { h.shown = yrs; h.paint(yrs); } }, t0 + 900); });
      camAt(new THREE.Vector3(0, 3.0, 19.5), new THREE.Vector3(0, 1.9, 0), dur);
    }
    return barsOut(s, go, null, sc, { min: 6, far: 200, max: 26 });
  };

  // ---------------------------------------------------------------------------------------------- glob13: the yurt of the Turkic states
  // owner 2026-12-24 (the jigsaw "was used already and I disliked it, come up with something unique"): the Organisation of Turkic States
  // as a yurt, the home every Turkic people shares. Its roof stands on poles that meet in the crown (tunduk, on Kyrgyzstan's flag): each
  // member holds up one sector of poles, painted in its colour, and its flag flies in front. A summit raises the sectors of the states that
  // were there; a state that is not a member leaves a gap in the roof. Hungary, the observer, stands apart; Turkmenistan comes as a guest.
  STY.map.yurt = sc => {
    const s = stage('#e8efe2', 0, 0); s.fog = new THREE.Fog('#e3ecef', 90, 260); s.background = skyTex('#5d9fdc', '#eef3ee', '#b9d6ee'); dim(s, .9, 2.1); s.environment = envMap(); s.environmentIntensity = .4;
    const sun = s.userData.sun; sun.position.set(-14, 26, 18); const sh = sun.shadow.camera; sh.left = -20; sh.right = 20; sh.top = 20; sh.bottom = -14; sh.far = 90; sh.updateProjectionMatrix();
    const gT = grain(512, 512, '#9bbd63', ['#8aae55', '#a9c86f', '#86a84f', '#b5cf7c'], 9000, 3); gT.wrapS = gT.wrapT = THREE.RepeatWrapping; gT.repeat.set(30, 30);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), new THREE.MeshStandardMaterial({ map: gT, roughness: 1 })); ground.rotation.x = -PI / 2; ground.receiveShadow = true; s.add(ground);
    // far low hills of the steppe, soft and green, and white yurts of a camp in the distance
    const hillM = new THREE.MeshStandardMaterial({ color: 0x8fb36a, roughness: 1 });
    for (let k = 0; k < 14; k++) { const a = -PI * .95 + k / 13 * PI * .9, d = 120 + (k % 3) * 25, h = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), hillM); h.scale.set(30 + (k % 4) * 9, 7 + (k % 3) * 4, 22); h.position.set(Math.cos(a) * d, -2, Math.sin(a) * d); s.add(h); }
    const feltT = canvasTex(1024, 512, (g, w, h) => { g.fillStyle = '#f2ece0'; g.fillRect(0, 0, w, h); for (let k = 0; k < 3000; k++) { g.fillStyle = `rgba(150,130,100,${Math.random() * .06})`; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); }
      g.fillStyle = '#a3262a'; g.fillRect(0, h * .72, w, h * .1); g.fillStyle = '#1f4f8a'; g.fillRect(0, h * .69, w, h * .025); g.fillRect(0, h * .83, w, h * .025);
      g.fillStyle = '#f2ece0'; for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, h * .77); g.quadraticCurveTo(x + 16, h * .72, x + 32, h * .77); g.quadraticCurveTo(x + 48, h * .82, x + 64, h * .77); g.lineWidth = 6; g.strokeStyle = '#f2ece0'; g.stroke(); } });
    function felt(R, WH, RH, open = 0) { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ map: feltT, roughness: 1, side: THREE.DoubleSide }), st = open, ln = PI * 2 - open * 2;
      const wall = new THREE.Mesh(new THREE.CylinderGeometry(R, R, WH, 64, 1, true, st, ln), m); wall.position.y = WH / 2; g.add(wall);
      const roof = new THREE.Mesh(new THREE.LatheGeometry([[R + .12, 0], [R * .7, RH * .45], [R * .25, RH * .92], [R * .22, RH]].map(([r, y]) => new THREE.Vector2(r, y)), 64, st, ln), new THREE.MeshStandardMaterial({ color: 0xece4d4, roughness: 1, side: THREE.DoubleSide }));
      roof.position.y = WH; g.add(roof); g.traverse(q => { if (q.isMesh) { q.castShadow = true; q.receiveShadow = true; } }); return g; }
    [[-46, -70, 1.4], [-30, -88, 1.1], [52, -76, 1.3], [70, -60, 1.0]].forEach(([x, z, k]) => { const y = felt(4, 2.2, 2.6); y.scale.setScalar(k); y.position.set(x, 0, z); s.add(y); });
    // the frame: a lattice wall (kerege), the door, roof poles (uuk) in six sectors and the crown (tunduk)
    const R = 5.2, WH = 2.3, CR = 1.05, CH = WH + 3.1, red = '#b8442b';
    const latM = new THREE.MeshStandardMaterial({ color: 0xc98a4a, roughness: .6, map: woodTex('#c98a4a', '#8a5a2a') }), N = 64;
    const lat = new THREE.InstancedMesh(new THREE.BoxGeometry(.06, 1, .04), latM, N * 2), M4 = new THREE.Matrix4(), Y = new THREE.Vector3(0, 1, 0), DOOR = PI / 2, DW = .42;
    let li = 0; for (let k = 0; k < N; k++) for (const sgn of [1, -1]) { const a0 = k / N * PI * 2, a1 = a0 + sgn * .3, mid = (a0 + a1) / 2; if (Math.abs(((mid - DOOR + PI * 3) % (PI * 2)) - PI) < DW + .12) { M4.makeScale(0, 0, 0); lat.setMatrixAt(li++, M4); continue; }
      const p0 = new THREE.Vector3(Math.cos(a0) * R, .05, Math.sin(a0) * R), p1 = new THREE.Vector3(Math.cos(a1) * R, WH, Math.sin(a1) * R), d = p1.clone().sub(p0);
      M4.compose(p0.clone().add(p1).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(Y, d.clone().normalize()), new THREE.Vector3(1, d.length(), 1)); lat.setMatrixAt(li++, M4); }
    lat.castShadow = true; s.add(lat);
    const ringM = new THREE.MeshStandardMaterial({ color: col(red), roughness: .5 });
    const topRing = new THREE.Mesh(new THREE.TorusGeometry(R, .07, 8, 96), ringM); topRing.rotation.x = PI / 2; topRing.position.y = WH; s.add(topRing);
    // the door: carved and painted posts and lintel, two leaves standing open
    const doorG = new THREE.Group(); doorG.position.set(Math.cos(DOOR) * R, 0, Math.sin(DOOR) * R); s.add(doorG);
    const dT = canvasTex(256, 512, (g, w, h) => { g.fillStyle = '#b8442b'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f2c14e'; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
      for (let y = 70; y < h - 40; y += 110) { g.beginPath(); g.moveTo(w / 2, y - 40); g.bezierCurveTo(w - 30, y - 30, w - 30, y + 30, w / 2, y + 40); g.bezierCurveTo(30, y + 30, 30, y - 30, w / 2, y - 40); g.stroke(); } });
    const dM = new THREE.MeshStandardMaterial({ map: dT, roughness: .5 }), DWW = 2 * Math.sin(DW) * R;
    [-1, 1].forEach(sd => { const p = new THREE.Mesh(new THREE.BoxGeometry(.22, WH + .1, .22), ringM); p.position.set(sd * DWW / 2, (WH + .1) / 2, 0); doorG.add(p);
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(DWW / 2 - .1, WH - .2, .08), dM); leaf.geometry.translate(-sd * (DWW / 4 - .05), 0, 0); leaf.position.set(sd * DWW / 2, WH / 2, .12); leaf.rotation.y = sd * -1.1; doorG.add(leaf); });
    const lint = new THREE.Mesh(new THREE.BoxGeometry(DWW + .5, .26, .26), ringM); lint.position.y = WH + .1; doorG.add(lint);
    // the crown: a ring with three arches each way, as on the flag of Kyrgyzstan
    const crown = new THREE.Group(); crown.position.y = CH; s.add(crown);
    crown.add(new THREE.Mesh(new THREE.TorusGeometry(CR, .11, 10, 64), ringM)); crown.children[0].rotation.x = PI / 2;
    [-.45, 0, .45].forEach(o => [0, PI / 2].forEach(rot => { const arc = new THREE.Mesh(new THREE.TorusGeometry(Math.sqrt(CR * CR - o * o), .05, 6, 32, PI), ringM); arc.rotation.y = rot; arc.position.set(rot ? o : 0, 0, rot ? 0 : o); arc.scale.y = .45; crown.add(arc); }));
    crown.traverse(q => { if (q.isMesh) q.castShadow = true; });
    // the back half covered in felt, so it reads as a home; the front open to show the frame
    const fe = felt(R + .02, WH, CH - WH + .1, PI * .5); s.add(fe);
    // sectors: one per member of 1992 (TUR, AZE, KAZ, KGZ, UZB, TKM), poles painted in its colour
    const SEC = ['TUR', 'AZE', 'KAZ', 'KGZ', 'UZB', 'TKM'], HI = {}; sc.st.forEach(st => Object.assign(HI, st.hi || {})); HI.TKM = '#1d6fa5';
    const PER = 10, poleG = new THREE.CylinderGeometry(.045, .06, 1, 6);
    const S = SEC.map((id, k) => { const g = new THREE.Group(); s.add(g); const c = col(HI[id] || '#999'), pm = new THREE.MeshStandardMaterial({ color: c.clone().lerp(col(red), .35), roughness: .5, emissive: c, emissiveIntensity: 0 });
      const poles = []; for (let j = 0; j < PER; j++) { const a = DOOR + PI / 6 + (k * PER + j + .5) / (SEC.length * PER) * PI * 2 * (1 - 1 / 6) + 0, p0 = new THREE.Vector3(Math.cos(a) * R, WH, Math.sin(a) * R), p1 = new THREE.Vector3(Math.cos(a) * CR, CH, Math.sin(a) * CR), d = p1.clone().sub(p0);
        const m = new THREE.Mesh(poleG, pm); m.userData = { p0, d }; m.castShadow = true; g.add(m); poles.push(m); }
      const mid = DOOR + PI / 6 + (k * PER + PER / 2) / (SEC.length * PER) * PI * 2 * (1 - 1 / 6);
      return { id, k, g, poles, pm, mid, v: 0 }; });
    const setS = (q, v) => { q.v = v; q.poles.forEach((m, j) => { const f = clamp(v * 1.6 - j / PER * .6, 0, 1), d = m.userData.d; m.visible = f > .01; m.position.copy(m.userData.p0).addScaledVector(d, f / 2); m.scale.set(1, d.length() * f, 1); m.quaternion.setFromUnitVectors(Y, d.clone().normalize()); }); q.pm.emissiveIntensity = .25 * v; };
    S.forEach(q => setS(q, 0));
    // the flags in front, in a semicircle; Hungary apart, as the observer
    const FL = [...SEC, 'HUN'].map((id, k) => { const isH = id === 'HUN', a = isH ? -.05 : -PI / 2 - 1.05 + k / (SEC.length - 1) * 2.1, d = isH ? R + 10 : R + 3.2, p = flagPole(id, isH ? 7.4 : 9.6, 2.6, 1.7);
      p.position.set(Math.cos(a) * d, 0, Math.sin(a) * d + (isH ? 4 : 0)); p.rotation.y = -.35; s.add(p); p.userData.hoist(0);
      const L = lab(`<b>${esc(cName(id))}</b>`, () => p.localToWorld(new THREE.Vector3(0, p.userData.H + (k % 2 ? 1.7 : .9), 0)), 'nd'); L.a = 0; return { id, p, L, v: 0, k }; });
    const tagL = lab('', new THREE.Vector3(0, 0, 0), 'nd'); tagL.a = 0;
    // a signboard by the door: where the step's summit met
    const signT = canvasTex(1024, 300, () => {}), sign = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.05, .12), [mat('#7a5230'), mat('#7a5230'), mat('#7a5230'), mat('#7a5230'), new THREE.MeshStandardMaterial({ map: signT, roughness: .6 }), mat('#7a5230')]);
    sign.position.set(5.6, 1.55, R + 2.6); sign.rotation.y = -.45; sign.castShadow = true; s.add(sign);
    [-1.4, 1.4].forEach(dx => { const pp = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 1.6, 8), mat('#6b4a2e')); pp.position.set(dx, -.8, -.08); sign.add(pp); });
    const paintSign = t => { const q = signT.userData.c.getContext('2d'), w = 1024, h = 300; q.drawImage(woodTex('#c9a06a', '#8a6236').userData.c, 0, 0, w, h); q.fillStyle = '#2b1a0c'; q.textAlign = 'center'; q.textBaseline = 'middle'; fit(q, t, w - 90, 120, 800, SERIF); q.fillText(t, w / 2, h / 2 + 6); signT.needsUpdate = true; };
    let job = 0;
    function go(i, dur = 1400) { const my = ++job, d = dur ? 1 : 0, st = sc.st[i] || {}, ids = Object.keys(st.hi || {}), guest = i === 4;
      S.forEach(q => { const on = ids.includes(q.id) && !(guest && q.id === 'TKM') ? 1 : 0, v0 = q.v; if (Math.abs(on - v0) < .01) return; tween(d ? 1700 : 1, e => { if (my === job) setS(q, v0 + (on - v0) * e); }, d && on ? 500 + q.k * 260 : 0); });
      FL.forEach(f => { const on = ids.includes(f.id) ? 1 : 0, v0 = f.v; f.L.a = on; f.L.e.classList.toggle('on', on && f.id === 'UZB' && i === 3);
        f.L.e.innerHTML = `<b>${esc(cName(f.id))}</b>` + (on && f.id === 'HUN' ? ` · ${esc(tx(W3('kuzatuvchi', 'наблюдатель', 'observer')))}` : on && guest && f.id === 'TKM' ? ` · ${esc(tx(W3('mehmon', 'гость', 'guest')))}` : '');
        if (Math.abs(on - v0) < .01) return; tween(d ? 1600 : 1, e => { if (my !== job) return; f.v = v0 + (on - v0) * e; f.p.userData.hoist(f.v); }, d && on ? 300 + f.k * 180 : 0); });
      const pins = (st.pins || []).map(p => tx(p[2])); sign.visible = pins.length > 0; if (pins.length) paintSign(pins.join(' → '));
      camAt(new THREE.Vector3(2.5, 11.5, 20.5), new THREE.Vector3(.6, 3.6, 0), dur);
    }
    function tick(t) { FL.forEach((f, k) => { if (f.v > .01) f.p.userData.wave(t, k); }); }
    return { s, go, tick, n: sc.st.length, min: 6, far: 400, max: 40 };
  };

  // ---------------------------------------------------------------------------------------------- shared: a model railway kit
  // a strip along a curve (ballast, road): width w, n pieces, lifted by dy; uv.y runs along the length in metres
  function ribbon(curve, w, n, dy = 0) {
    const P = [], U = [], I = [], up = new THREE.Vector3(0, 1, 0), L = curve.getLength();
    for (let k = 0; k <= n; k++) { const u = k / n, p = curve.getPointAt(u), t = curve.getTangentAt(u), sd = new THREE.Vector3().crossVectors(t, up).normalize().multiplyScalar(w / 2);
      P.push(p.x - sd.x, p.y + dy, p.z - sd.z, p.x + sd.x, p.y + dy, p.z + sd.z); U.push(0, u * L, 1, u * L); if (k < n) { const a = k * 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  const GRAVEL = () => { const t = grain(256, 256, '#9a948a', ['#7f7a72', '#b3ada3', '#8b857c'], 6000, 2); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, .6); return t; };
  const ASPH = () => { const t = canvasTex(128, 512, (g, w, h) => { g.fillStyle = '#4a4d52'; g.fillRect(0, 0, w, h); for (let k = 0; k < 900; k++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .06})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    g.fillStyle = '#f2f2ee'; g.fillRect(4, 0, 5, h); g.fillRect(w - 9, 0, 5, h); g.fillStyle = '#f2c14e'; for (let y = 0; y < h; y += 128) g.fillRect(w / 2 - 3, y, 6, 70); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, .25); return t; };
  // a railway: gravel bed, sleepers and two steel rails following the curve
  function railway(curve, opts = {}) {
    const g = new THREE.Group(), L = curve.getLength(), G = opts.gauge || .2, n = Math.max(8, Math.round(L * 1.6));
    const bed = new THREE.Mesh(ribbon(curve, G * 3.2, n, .02), opts.ghost ? new THREE.MeshBasicMaterial({ color: col(opts.ghost), transparent: true, opacity: .55, depthWrite: false, side: THREE.DoubleSide }) : new THREE.MeshStandardMaterial({ map: GRAVEL(), roughness: 1, side: THREE.DoubleSide }));
    bed.receiveShadow = true; g.add(bed); if (opts.ghost) { g.userData = { bed, L }; return g; }
    const ns = Math.round(L / .22), sl = new THREE.InstancedMesh(new THREE.BoxGeometry(G * 2.2, .05, .09), mat('#5b4634', { roughness: .9 }), ns), M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0);
    for (let k = 0; k < ns; k++) { const u = (k + .5) / ns, p = curve.getPointAt(u), t = curve.getTangentAt(u); q.setFromAxisAngle(Y, Math.atan2(t.x, t.z)); M.compose(p.clone().setY(p.y + .06), q, new THREE.Vector3(1, 1, 1)); sl.setMatrixAt(k, M); }
    sl.receiveShadow = true; g.add(sl);
    const steel = mat('#c7ccd1', { metalness: .9, roughness: .3 });
    [-1, 1].forEach(sd => { const pts = []; for (let k = 0; k <= n; k++) { const u = k / n, p = curve.getPointAt(u), t = curve.getTangentAt(u), s = new THREE.Vector3(t.z, 0, -t.x).normalize().multiplyScalar(sd * G / 2); pts.push(p.clone().add(s).setY(p.y + .11)); }
      const r = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, .022, 5), steel); r.castShadow = true; g.add(r); });
    g.userData = { bed, L }; return g;
  }
  // a road with lane marks
  function road(curve, w = .9) { const m = new THREE.Mesh(ribbon(curve, w, Math.max(8, Math.round(curve.getLength() * 1.2)), .03), new THREE.MeshStandardMaterial({ map: ASPH(), roughness: .85, side: THREE.DoubleSide })); m.material.map.repeat.set(1, .25 / w); m.receiveShadow = true; return m; }
  // a 40-foot shipping container: corrugated sides, doors at one end; one texture per colour
  const CTX = {};
  function container(c, s = 1) {
    if (!CTX[c]) { const side = canvasTex(256, 128, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 8) { g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(x, 0, 3, h); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x + 4, 0, 2, h); }
        g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 6; g.strokeRect(0, 0, w, h); });
      const door = canvasTex(128, 128, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 5; g.strokeRect(3, 3, w - 6, h - 6); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke();
        g.fillStyle = '#d9dde0'; [w * .3, w * .4, w * .6, w * .7].forEach(x => g.fillRect(x - 2, 10, 4, h - 20)); });
      const m = new THREE.MeshStandardMaterial({ map: side, roughness: .6, metalness: .3 }), d = new THREE.MeshStandardMaterial({ map: door, roughness: .6, metalness: .3 }), t = mat(c, { roughness: .7 });
      CTX[c] = [m, m, t, t, d, d]; }
    const b = new THREE.Mesh(new THREE.BoxGeometry(.36 * s, .38 * s, 1.8 * s), CTX[c]); b.castShadow = true; b.receiveShadow = true; return b;
  }
  // places things along a curve by distance: set(d) puts the head at distance d (metres along), the rest behind it
  function convoy(curve, parts) { const L = curve.getLength(), Y = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion();
    return { L, set(d) { let off = 0; parts.forEach(pp => { const c = clamp(d - off - pp.len / 2, 0, L), u = c / L, p = curve.getPointAt(u), t = curve.getTangentAt(u);
      pp.o.position.copy(p).setY(p.y + (pp.dy || 0)); q.setFromAxisAngle(Y, Math.atan2(t.x, t.z)); pp.o.quaternion.copy(q); off += pp.len + (pp.gap || .08); }); } }; }
  // loads a model, keeps only children that pass keep(), scales it so that its length along its long axis is len and turns it to face +z
  function fitModel(name, len, keep, onto) {
    return model(name).then(m => { if (keep) { const root = []; m.traverse(o => { if (o.children && o.children.length >= 6 && !root.length) root.push(o); }); if (root[0]) [...root[0].children].forEach(c => { if (!keep(new THREE.Box3().setFromObject(c))) c.removeFromParent(); }); }
      const b = new THREE.Box3().setFromObject(m), sz = b.getSize(new THREE.Vector3()), alongX = sz.x > sz.z, k = len / (alongX ? sz.x : sz.z), c = b.getCenter(new THREE.Vector3());
      const w = new THREE.Group(); m.position.set(-c.x, -b.min.y, -c.z); w.add(m); if (alongX) w.rotation.y = PI / 2; w.scale.setScalar(k);
      m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); if (onto) onto.add(w); return w; });
  }
  // a station: platform, a canopy and a name board in three languages
  function station(name, c = '#e6dccb') { const g = new THREE.Group();
    const pl = new THREE.Mesh(new THREE.BoxGeometry(1.1, .22, 5), mat('#d8d2c6', { roughness: .9 })); pl.position.set(.75, .11, 0); pl.receiveShadow = pl.castShadow = true; g.add(pl);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.25, .08, 3.4), mat('#2f6f8f', { roughness: .5 })); roof.position.set(.8, 1.25, 0); roof.castShadow = true; g.add(roof);
    for (const z of [-1.4, 0, 1.4]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1.05, 8), mat('#eef0f2', { metalness: .6, roughness: .3 })); p.position.set(1.15, .7, z); g.add(p); }
    const hut = new THREE.Mesh(new THREE.BoxGeometry(1, 1.2, 1.6), mat(c, { roughness: .8 })); hut.position.set(1.9, .6, 0); hut.castShadow = hut.receiveShadow = true; g.add(hut);
    const hr = new THREE.Mesh(new THREE.ConeGeometry(1.15, .55, 4), mat('#a5432c', { roughness: .7 })); hr.rotation.y = PI / 4; hr.scale.set(.75, 1, 1.15); hr.position.set(1.9, 1.48, 0); hr.castShadow = true; g.add(hr);
    return g; }

  // a container train: a VL80 electric locomotive (real model, Sketchfab CC BY) and container wagons (real model, tinted), on a curve
  function cTrain(s, curve, n, cols) {
    const g = new THREE.Group(); s.add(g); const parts = [];
    const loco = new THREE.Group(); g.add(loco); parts.push({ o: loco, len: 4.2, dy: .12 });
    fitModel('vl80', 4.2, b => b.max.x < 3, loco).catch(() => {});
    const W = []; for (let k = 0; k < n; k++) { const w = new THREE.Group(); g.add(w); parts.push({ o: w, len: 2.05, dy: .12, gap: .1 }); W.push(w); }
    model('cwagon').then(m0 => { const b = new THREE.Box3().setFromObject(m0), H = b.max.y - b.min.y;
      W.forEach((w, k) => { const holder = new THREE.Group(); w.add(holder); const m = m0.clone(); const tint = cols[k % cols.length];
        m.traverse(o => { if (!o.isMesh) return; const bb = new THREE.Box3().setFromObject(o); o.material = o.material.clone();
          if (bb.max.y - bb.min.y > H * .6) { o.material.color.set(tint); o.material.roughness = .55; o.material.metalness = .3; } else { o.material.color.set('#3d4045'); } o.castShadow = true; });
        const sz = b.getSize(new THREE.Vector3()), alongX = sz.x > sz.z, kk = 2.05 / (alongX ? sz.x : sz.z), c = b.getCenter(new THREE.Vector3()); m.position.set(-c.x, -b.min.y, -c.z); holder.add(m); if (alongX) holder.rotation.y = PI / 2; holder.scale.setScalar(kk); }); }).catch(() => {});
    const cv = convoy(curve, parts); return Object.assign(cv, { g, W });
  }
  // a semi-trailer truck (real model, Sketchfab CC BY) on a curve
  function cTruck(s, curve) { const g = new THREE.Group(); s.add(g); const o = new THREE.Group(); g.add(o); fitModel('semitruck', 2.6, null, o).catch(() => {}); return Object.assign(convoy(curve, [{ o: g, len: 2.6 }]), { g }); }

  // ---------------------------------------------------------------------------------------------- glob14: the Middle Corridor, a model railway
  // owner 2026-12-24 ("make a better route idea with trucks, trains and use better models for flag, trains, trucks; the background should be
  // more beautiful"): not a map but a landscape you could build on a table: the steppe of Xinjiang, the Tian Shan, the deserts, the
  // Caspian, the Caucasus, the Bosphorus. A real container train (VL80) runs the corridor, a crane loads its boxes onto a ship at
  // Turkmenbashi, the ship crosses the Caspian, a truck carries on from Baku to Istanbul; a truck takes the mountain road south while the
  // planned railway waits beside it; at the dry ports of Bukhara and Navoi cranes sort containers onto a train for Europe.
  STY.map.freight = sc => {
    const s = stage('#cfe3f1', 0, 0); s.fog = new THREE.Fog('#d9e9f3', 70, 190); s.background = skyTex('#4d93d6', '#eef5f8', '#a9cdec'); dim(s, 1, 2.2); s.environment = envMap(); s.environmentIntensity = .35;
    const sun = s.userData.sun; sun.position.set(-20, 40, 26); const sh = sun.shadow.camera; sh.left = -70; sh.right = 70; sh.top = 40; sh.bottom = -40; sh.far = 160; sh.updateProjectionMatrix(); sun.shadow.mapSize.set(2048, 2048);
    // the land: a heightfield coloured by region (steppe, desert, snowy ridges), the Caspian sunk into it
    const nz = (x, z) => Math.sin(x * .31 + z * .17) * Math.cos(z * .27 - x * .11) + .5 * Math.sin(x * .73 - z * .61) + .25 * Math.cos(x * 1.3 + z * 1.7);
    const SPATH = [[16, 6], [15, 9.5], [16.5, 13], [18, 17], [21, 20.5], [23.5, 23.5]];
    const dSeg = (x, z, P) => { let m = 1e9; for (let k = 0; k < P.length - 1; k++) { const [ax, az] = P[k], [bx, bz] = P[k + 1], dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1); m = Math.min(m, Math.hypot(x - ax - t * dx, z - az - t * dz)); } return m; };
    const LINEZ = x => x > 30 ? -3 - (x - 30) * .16 : x > -14 ? -1.5 + (30 - x) * .035 : x > -28 ? 0 : -(x + 28) * .08;
    const sea = (x, z) => { const dx = Math.max(0, Math.abs(x + 21) - 5.2), dz = Math.max(0, Math.abs(z + 1) - 13); return Math.hypot(dx, dz); };
    const H = (x, z) => { let h = .12 * nz(x, z);
      const ridge = (cx, cz, rx, rz, a) => { const d = Math.hypot((x - cx) / rx, (z - cz) / rz); return d < 1 ? a * (1 - d * d) * (.75 + .25 * nz(x * 2, z * 2)) : 0; };
      h += ridge(32, -19, 18, 6, 6.5) + ridge(14, -22, 12, 5, 4.5) + ridge(10, 17, 13, 4.2, 5.5) + ridge(26, 16, 9, 4, 5) + ridge(-38, -13, 14, 4.5, 5.2) + ridge(-46, 10, 8, 4, 2.4) + ridge(44, 12, 10, 5, 3);
      const ln = Math.abs(z - LINEZ(x)); if (ln < 3.4) h *= clamp((ln - 1.6) / 1.8, 0, 1);
      const br = dSeg(x, z, SPATH); if (br < 3) h *= clamp((br - 1.1) / 1.9, 0, 1);
      const sd = sea(x, z); if (sd < 2) h = h * (sd / 2) - (2 - sd) * .45;
      return h; };
    const TW = 150, TD = 86, geo = new THREE.PlaneGeometry(TW, TD, 300, 172); geo.rotateX(-PI / 2); const pa = geo.attributes.position, cA = new Float32Array(pa.count * 3), cc = new THREE.Color();
    const GREEN = col('#8fb45e'), STEPPE = col('#b7b56a'), SAND = col('#e3c88a'), SNOW = col('#f6f8fa'), ROCK = col('#9b8c7a'), SHORE = col('#d9cf9e');
    for (let v = 0; v < pa.count; v++) { const x = pa.getX(v), z = pa.getZ(v), h = H(x, z); pa.setY(v, h);
      const t = x > 26 ? clamp((x - 26) / 10, 0, 1) : 0, des = x < 26 && x > -14 ? clamp(Math.min(x + 14, 26 - x) / 7, 0, 1) * clamp(1 - Math.max(0, z - 6) / 6, 0, 1) : 0;
      cc.copy(GREEN).lerp(STEPPE, t * .8).lerp(SAND, des); if (h > 1.2) cc.lerp(ROCK, clamp((h - 1.2) / 1.4, 0, 1)); if (h > 3) cc.lerp(SNOW, clamp((h - 3) / .8, 0, 1)); const sd = sea(x, z); if (sd < 2.4) cc.lerp(SHORE, clamp(1 - sd / 2.4, 0, 1) * .8);
      cc.offsetHSL(0, 0, nz(x * 3, z * 3) * .02); cA[v * 3] = cc.r; cA[v * 3 + 1] = cc.g; cA[v * 3 + 2] = cc.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(cA, 3)); geo.computeVertexNormals();
    const gm = grain(512, 512, '#ffffff', ['#f0f0f0', '#e4e4e4', '#fafafa'], 9000, 2); gm.wrapS = gm.wrapT = THREE.RepeatWrapping; gm.repeat.set(40, 24);
    const land = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, map: gm, roughness: 1 })); land.receiveShadow = true; s.add(land);
    const water = new THREE.Mesh(new THREE.PlaneGeometry(16, 32), new THREE.MeshPhysicalMaterial({ color: 0x2f86b8, roughness: .12, metalness: .1, transparent: true, opacity: .9, clearcoat: 1 })); water.rotation.x = -PI / 2; water.position.set(-21, -.12, -1); s.add(water);
    const far = new THREE.Mesh(new THREE.PlaneGeometry(400, 300), new THREE.MeshStandardMaterial({ color: 0x9dbb72, roughness: 1 })); far.rotation.x = -PI / 2; far.position.y = -.3; s.add(far);
    // trees as on a model railway: tall poplars along the fields and round bushes (instanced, so hundreds cost one draw call each)
    { const pop = new THREE.LatheGeometry([[0, 0], [.07, 0], [.07, .25], [.22, .45], [.26, .8], [.2, 1.3], [.1, 1.7], [0, 1.85]].map(([r, y]) => new THREE.Vector2(r, y)), 10);
      const bush = new THREE.IcosahedronGeometry(.32, 1); const bp = bush.attributes.position; for (let v = 0; v < bp.count; v++) { const k = 1 + (Math.sin(bp.getX(v) * 9) + Math.cos(bp.getZ(v) * 11)) * .06; bp.setXYZ(v, bp.getX(v) * k, bp.getY(v) * k * .8 + .2, bp.getZ(v) * k); } bush.computeVertexNormals();
      const NP = 260, NB = 200, ip = new THREE.InstancedMesh(pop, mat('#ffffff', { roughness: .9 }), NP), ib = new THREE.InstancedMesh(bush, mat('#ffffff', { roughness: .95 }), NB), M4 = new THREE.Matrix4(), q = new THREE.Quaternion();
      const put = (im, N, ok) => { let n = 0; for (let j = 0; j < N * 8 && n < N; j++) { const x = (Math.random() - .5) * 130, z = (Math.random() - .5) * 64, h = H(x, z); if (!ok(x, z, h)) continue;
          const sc2 = .7 + Math.random() * .6; M4.compose(new THREE.Vector3(x, h, z), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.random() * 6), new THREE.Vector3(sc2, sc2 * (.8 + Math.random() * .5), sc2)); im.setMatrixAt(n, M4);
          im.setColorAt(n, col(['#4f7f35', '#5d8f3c', '#6c9a45', '#3f6e2f'][n % 4])); n++; } im.count = n; im.castShadow = true; s.add(im); };
      const free = (x, z, h) => h < .8 && h > -.02 && Math.abs(z - LINEZ(x)) > 2.1 && dSeg(x, z, SPATH) > 1.8 && sea(x, z) > 1.5;
      put(ip, NP, (x, z, h) => free(x, z, h) && !(x > -14 && x < 26 && z < 7 && Math.abs(z - LINEZ(x)) > 4.5));
      put(ib, NB, (x, z, h) => free(x, z, h) && (x > 26 || x < -14 || z > 7)); }
    // the lines: east from Urumqi to the Turkmenbashi pier, west from Baku to Istanbul; a road beside each; the road and the planned railway south
    const C3 = P => new THREE.CatmullRomCurve3(P.map(([x, z, dz = 0]) => new THREE.Vector3(x, Math.max(0, H(x, z + dz)) , z + dz)), false, 'centripetal');
    const EAST = [[47, -5.7], [40, -4.6], [34, -3.6], [28, -2.6], [22, -2.3], [16, -1.6], [10, -1.0], [5, -.6], [-3, -.3], [-10, -.1], [-14.6, 0]];
    const WEST = [[-27.4, 0], [-33, -.5], [-40, -1.2], [-47, -1.6], [-54, -2]];
    const eL = C3(EAST), wL = C3(WEST), eR = C3(EAST.map(([x, z]) => [x, z + 1.15])), wR = C3(WEST.map(([x, z]) => [x, z + 1.15]));
    s.add(railway(eL), railway(wL), road(eR), road(wR));
    const sR = C3([[16, -1.6 + 1.15], ...SPATH.map(([x, z]) => [x + .7, z])]), sG = C3([[16, -1.6], ...SPATH]);
    s.add(road(sR)); const ghost = railway(sG, { ghost: '#f4a261' }); s.add(ghost);
    // the routes at risk (step 0): two side lines, north and south, that end at barriers with warning signs
    const nR = C3([[35, -3.7], [34, -9], [31.5, -15], [28, -24]]), soR = C3([[35, -3.7], [37, 1], [39, 6], [40, 10.5]]);
    const riskG = new THREE.Group(); s.add(riskG); const riskL = [];
    [[nR, W3("Shimoliy yo'nalish", 'Северное направление', 'The northern route')], [soR, W3("Janubiy yo'nalish", 'Южное направление', 'The southern route')]].forEach(([cv, nm]) => {
      const r = railway(cv, { ghost: '#d62828' }); riskG.add(r); const e = cv.getPointAt(1), t = cv.getTangentAt(1);
      const bar = new THREE.Group(); bar.position.copy(e); bar.rotation.y = Math.atan2(t.x, t.z); riskG.add(bar);
      const st = canvasTex(256, 32, (g, w, h) => { for (let x = 0; x < w; x += 32) { g.fillStyle = (x / 32) % 2 ? '#ffffff' : '#d62828'; g.fillRect(x, 0, 32, h); } });
      const beam = new THREE.Mesh(new THREE.BoxGeometry(2, .16, .1), new THREE.MeshStandardMaterial({ map: st })); beam.position.y = .9; bar.add(beam);
      [-1, 1].forEach(sd => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .9, 8), mat('#eeeeee')); p.position.set(sd * .95, .45, 0); bar.add(p); });
      const sgn = new THREE.Mesh(new THREE.CircleGeometry(.55, 3), new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#ffd23f'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b1b1b'; g.font = `900 150px ${FONT}`; g.textAlign = 'center'; g.fillText('!', w / 2, 190); }), side: THREE.DoubleSide }));
      sgn.rotation.z = PI / 2; sgn.position.set(0, 1.75, 0); bar.add(sgn); const fr = new THREE.Mesh(new THREE.RingGeometry(.5, .62, 3), mat('#d62828', { side: THREE.DoubleSide })); fr.rotation.z = PI / 2; fr.position.set(0, 1.75, -.01); bar.add(fr);
      const L = lab(`<b>⚠ ${esc(tx(nm))}</b><br>${esc(tx(W3('xavf ortdi', 'риски выросли', 'risks grew')))}`, e.clone().setY(e.y + 2.8), 'nd'); L.a = 0; riskL.push(L); });
    // the stations, each with its country's flag on a tall pole beside it
    const NM = id => { const all = []; sc.st.forEach(st => (st.pins || []).forEach(p => all.push(p))); const p = all.find(q => tx(q[2]).toLowerCase().startsWith(id)); return p ? tx(p[2]) : id; };
    const STN = [ // name (from the step's pins where they have one), country, position on a line
      [W3('Urumchi', 'Урумчи', 'Urumqi'), 'CHN', eL, .04], [W3('Toshkent', 'Ташкент', 'Tashkent'), 'UZB', eL, .4], [W3('Navoiy', 'Навои', 'Navoi'), 'UZB', eL, .6], [W3('Buxoro', 'Бухара', 'Bukhara'), 'UZB', eL, .7],
      [W3('Turkmanboshi', 'Туркменбаши', 'Turkmenbashi'), 'TKM', eL, .985], [W3('Boku', 'Баку', 'Baku'), 'AZE', wL, .03], [W3('Istanbul', 'Стамбул', 'Istanbul'), 'TUR', wL, .93],
      [W3('Termiz', 'Термез', 'Termez'), 'UZB', sG, .05], [W3('Kobul', 'Кабул', 'Kabul'), 'AFG', sG, .6], [W3('Peshovar', 'Пешавар', 'Peshawar'), 'PAK', sG, .98]];
    const ST = STN.map(([nm, id, cv, u], k) => { const p = cv.getPointAt(u), t = cv.getTangentAt(u), g = new THREE.Group(); g.position.copy(p); g.rotation.y = Math.atan2(t.x, t.z) + PI; s.add(g);
      const stn = station(); stn.position.x = -.05; g.add(stn); stn.rotation.y = 0; stn.scale.setScalar(.9);
      const fp = flagPole(id, 4.2, 1.6, 1.05); fp.position.set(-1.1, 0, 1.2); g.add(fp); fp.userData.hoist(1);
      const L = lab(`<b>${esc(tx(nm))}</b>`, () => g.localToWorld(new THREE.Vector3(-1.1, 4.9, 1.2)), 'nd'); L.a = 0; return { nm, id, g, fp, L, cv, u, k }; });
    // the Caspian crossing: a quay with a real port crane (Sketchfab CC BY) and containers at Turkmenbashi, a quay at Baku, a real container ship
    const quayM = mat('#c9c4bb', { roughness: .9 });
    [[-15.4, 2.6], [-26.6, 2.6]].forEach(([x, z]) => { const q = new THREE.Mesh(new THREE.BoxGeometry(2.4, .5, 4.2), quayM); q.position.set(x, .05, z); q.castShadow = q.receiveShadow = true; s.add(q); });
    const crane = new THREE.Group(); crane.position.set(-15.2, .3, 3.6); s.add(crane); fitModel('pcrane', 3.2, null, crane).catch(() => {});
    const CC = ['#c0392b', '#1f6fb2', '#e67e22', '#16a085', '#8e44ad', '#d4ac0d'];
    const ship = new THREE.Group(); s.add(ship); const shipIn = new THREE.Group(); ship.add(shipIn); fitModel('cship2', 6.2, null, shipIn).catch(() => {}); shipIn.rotation.y = 0;
    const SH0 = new THREE.Vector3(-17.4, -.12, 3.4), SH1 = new THREE.Vector3(-24.6, -.12, 3.4); ship.position.copy(SH0); ship.rotation.y = PI / 2;
    // the dry ports: two more cranes and container stacks at Bukhara and Navoi
    const DRY = [eL.getPointAt(.6), eL.getPointAt(.7)].map((p, j) => { const g = new THREE.Group(); g.position.copy(p).add(new THREE.Vector3(0, 0, 2.6)); s.add(g);
      const pad = new THREE.Mesh(new THREE.BoxGeometry(4.2, .1, 2.2), mat('#a7a29a', { roughness: .95 })); pad.position.y = .05; pad.receiveShadow = true; g.add(pad);
      const cr = new THREE.Group(); cr.position.set(1.6, .1, -.6); cr.rotation.y = PI; g.add(cr); fitModel('pcrane', 2.6, null, cr).catch(() => {});
      const stack = []; for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) { const c = container(CC[(a * 2 + b + j) % CC.length], .85); c.position.set(-1.6 + a * .42, .26 + b * .33, .3); g.add(c); stack.push(c); }
      for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) { const c = container(CC[(a + b * 2 + j + 3) % CC.length], .85); c.position.set(.2 + a * .42, .26 + b * .33, .5); c.userData.fixed = 1; g.add(c); }
      return { g, cr, stack }; });
    // vehicles
    const train = cTrain(s, eL, 5, CC), truckW = cTruck(s, wR), truckS = cTruck(s, sR), train2 = cTrain(s, eL, 4, CC.slice(2));
    train.g.visible = truckW.g.visible = truckS.g.visible = train2.g.visible = false;
    const boxes = CC.slice(0, 4).map(c => { const b = container(c, .85); b.visible = false; s.add(b); return b; });
    let job = 0, run = null;
    const legend = [
      lab(`<span style="display:inline-block;width:.9em;height:.9em;border-radius:3px;background:#d62828;vertical-align:-1px"></span> ${esc(tx(W3("xavfli yo'nalishlar", 'рискованные направления', 'routes at risk')))}`, new THREE.Vector3(41, 3.2, 6), 'nd'),
      lab(`<span style="display:inline-block;width:.9em;height:.9em;border-radius:3px;background:#f4a261;vertical-align:-1px"></span> ${esc(tx(W3("rejadagi temir yo'l (hozir yuk mashinalari yuradi)", 'планируемая железная дорога (пока ходят грузовики)', 'planned railway (trucks for now)')))}`, new THREE.Vector3(21.5, 2.6, 14), 'nd')];
    legend.forEach(L => { L.a = 0; });
    function go(i, dur = 1400) { const my = ++job, d = dur ? 1 : 0; run = null;
      const showSt = { 0: ['CHN', 'UZB0'], 1: ['CHN', 'UZB0', 'TKM', 'AZE', 'TUR'], 2: ['UZB7', 'AFG', 'PAK'], 3: ['UZB2', 'UZB3'] }[i] || [];
      ST.forEach((q, k) => { const key = q.id + (q.id === 'UZB' ? k : ''), on = showSt.includes(q.id) || showSt.includes(key) || showSt.includes(q.id + k); q.L.a = on ? 1 : .0; });
      riskG.visible = i === 0; riskL.forEach(L => L.a = i === 0 ? 1 : 0); ghost.visible = i === 2;
      legend[0].a = i === 0 ? 1 : 0; legend[1].a = i === 2 ? 1 : 0;
      train.g.visible = i === 0 || i === 1; train2.g.visible = i === 3; truckW.g.visible = i === 1; truckS.g.visible = i === 2; boxes.forEach(b => b.visible = false);
      ship.position.copy(SH0);
      if (i === 0) { train.set(4.6 + 5 * 2.15); camAt(new THREE.Vector3(37, 15, 25), new THREE.Vector3(34, 0, 0), dur); }
      if (i === 1) { train.set(4.6 + 5 * 2.15); truckW.set(1.5);
        const tEnd = train.L - .3, T1 = 9000, T2 = 3600, T3 = 4200, T4 = 6200;
        run = { t0: performance.now() + (d ? 600 : 0), T1, T2, T3, T4, tEnd, my };
        if (!d) { train.set(tEnd); ship.position.copy(SH1); truckW.set(truckW.L - 2); run = null; }
        camAt(new THREE.Vector3(36, 14, 20), new THREE.Vector3(30, 0, -2), dur);
        if (d) [[3500, [14, 14, 20], [8, 0, -1]], [8200, [-12, 11, 16], [-18, 0, 1]], [17000, [-34, 12, 18], [-40, 0, -1]]].forEach(([t, p, q]) => setTimeout(() => { if (my === job) camAt(new THREE.Vector3(...p), new THREE.Vector3(...q), 2600); }, t + 600));
        else camAt(new THREE.Vector3(-34, 12, 18), new THREE.Vector3(-40, 0, -1), 0); }
      if (i === 2) { truckS.set(1); run = { t0: performance.now() + (d ? 700 : 0), my, south: 7500 }; if (!d) { truckS.set(truckS.L - 1.4); run = null; }
        camAt(new THREE.Vector3(26, 15, 37), new THREE.Vector3(17, 0, 10), dur); }
      if (i === 3) { DRY.forEach(D => D.stack.forEach(c => { if (c.userData.home) c.position.copy(c.userData.home); })); const u0 = .6 * eL.getLength() + 4.6 + 4 * 2.15 - 1.5; train2.set(u0); run = { t0: performance.now() + (d ? 700 : 0), my, dry: 7000, u0 }; if (!d) { run = null; train2.set(u0); }
        camAt(new THREE.Vector3(12, 11, 16), new THREE.Vector3(7.5, 0, 1), dur); }
    }
    // the moving parts run in the frame loop, from the step's start time, so they are smooth at any frame rate
    function tick(t) { ST.forEach((q, k) => { if (q.L.a) q.fp.userData.wave(t, k); });
      if (!run || run.my !== job) return; const e = performance.now() - run.t0; if (e < 0) return;
      if (run.T1) { const a = clamp(e / run.T1, 0, 1), start = 4.6 + 5 * 2.15; train.set(start + (run.tEnd - start) * ease(a));
        const e2 = e - run.T1; boxes.forEach((b, k) => { const s0 = e2 - k * (run.T2 / 4); if (s0 < 0 || e2 > run.T2 + run.T3 + run.T4) { b.visible = false; return; } const q = clamp(s0 / (run.T2 / 4), 0, 1);
          const from = train.W[k].getWorldPosition(new THREE.Vector3()), to = ship.position.clone().add(new THREE.Vector3(.4 - k * .5, .7, 0)); b.visible = true; b.rotation.y = PI / 2 * q;
          if (q < 1) { b.position.lerpVectors(from, to, q); b.position.y += Math.sin(q * PI) * 2.2 + .35; } else b.position.copy(to); });
        const e3 = e2 - run.T2; if (e3 > 0) { const q = clamp(e3 / run.T3, 0, 1); ship.position.lerpVectors(SH0, SH1, ease(q)); }
        const e4 = e3 - run.T3; if (e4 > 0) { boxes.forEach(b => b.visible = false); truckW.set(1.5 + (truckW.L - 3.5) * ease(clamp(e4 / run.T4, 0, 1))); } }
      if (run.south) truckS.set(1 + (truckS.L - 2.4) * ease(clamp(e / run.south, 0, 1)));
      if (run.dry) { DRY.forEach((D, j) => D.stack.forEach((c, k) => { const s0 = e - (j * 6 + k) * 360; if (s0 < 0) return; const q = clamp(s0 / 900, 0, 1), w = train2.W[(j * 2 + k) % 4]; if (!w) return;
          if (!c.userData.home) c.userData.home = c.position.clone(); const from = D.g.localToWorld(c.userData.home.clone()), to = w.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, .7 + (k % 2) * .34, 0));
          const p = new THREE.Vector3().lerpVectors(from, to, q); p.y += Math.sin(q * PI) * 1.2; c.position.copy(D.g.worldToLocal(p)); }));
        if (e > 5200) train2.set(run.u0 + Math.min(14, (e - 5200) / 1800 * 6)); }
    }
    return { s, go, tick, n: sc.st.length, min: 6, far: 260, max: 70 };
  };

  // a small town of the oases: flat-roofed houses, a turquoise dome on a drum and a minaret
  function town(seed = 1, n = 9) { const g = new THREE.Group(); let r = seed * 9301 % 233280; const R = () => (r = (r * 9301 + 49297) % 233280) / 233280;
    const wall = mat('#e8d6b3', { roughness: .95 }), roofM = mat('#cdb68f', { roughness: .95 });
    for (let k = 0; k < n; k++) { const w = .5 + R() * .5, d = .5 + R() * .5, h = .35 + R() * .35, a = R() * 6.28, rr = .6 + R() * 1.6; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wall); b.position.set(Math.cos(a) * rr, h / 2, Math.sin(a) * rr); b.rotation.y = R() * .6; b.castShadow = b.receiveShadow = true; g.add(b);
      const t = new THREE.Mesh(new THREE.BoxGeometry(w + .06, .05, d + .06), roofM); t.position.set(b.position.x, h + .02, b.position.z); t.rotation.y = b.rotation.y; g.add(t); }
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .5, 20), wall); drum.position.y = .75; g.add(drum);
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, .5, 1.1), wall); base.position.y = .25; base.castShadow = true; g.add(base);
    const dome = new THREE.Mesh(new THREE.LatheGeometry([[0, .62], [.2, .58], [.36, .45], [.45, .25], [.44, 0]].map(([a, b]) => new THREE.Vector2(a, b)), 24), mat('#2aa7b8', { roughness: .3, metalness: .1 })); dome.position.y = 1; dome.castShadow = true; g.add(dome);
    const mn = new THREE.Mesh(new THREE.CylinderGeometry(.09, .13, 1.9, 12), mat('#d9b98a', { roughness: .8 })); mn.position.set(.9, .95, -.5); mn.castShadow = true; g.add(mn);
    const mt = new THREE.Mesh(new THREE.CylinderGeometry(.14, .1, .14, 12), mat('#2aa7b8')); mt.position.set(.9, 1.95, -.5); g.add(mt);
    return g; }

  // ---------------------------------------------------------------------------------------------- glob15: across the Amu Darya, down to the ocean
  // owner 2026-12-24 (the second railway route in a row: "redo it too, come up with a good idea and good models with animations"): the
  // land seen from the north, the way a traveller from Termez sees it: the Amu Darya in front, the plain of Balkh and Mazar beyond it, the
  // Hindu Kush, the Khyber, the plain of the Indus and the Arabian Sea at the far end. Old oasis towns, then the 19th-century line drawn on
  // the river between two empires with a buffer between them, then the bridge and the 75 km railway of 2010 with a real train on it,
  // then the planned Trans-Afghan line growing to Kabul and Peshawar, then on to the ports, where the delivery time shrinks.
  STY.map.amudarya = sc => {
    const s = stage('#d6e6ef', 0, 0); s.fog = new THREE.Fog('#dde9f0', 120, 260); s.background = skyTex('#4f93d6', '#eef4f2', '#b2d2ee'); dim(s, 1, 2.2); s.environment = envMap(); s.environmentIntensity = .35;
    const sun = s.userData.sun; sun.position.set(18, 40, -20); const sh = sun.shadow.camera; sh.left = -60; sh.right = 60; sh.top = 60; sh.bottom = -60; sh.far = 160; sh.updateProjectionMatrix(); sun.shadow.mapSize.set(2048, 2048);
    const nz = (x, z) => Math.sin(x * .29 + z * .19) * Math.cos(z * .23 - x * .13) + .5 * Math.sin(x * .71 - z * .57) + .25 * Math.cos(x * 1.4 + z * 1.6);
    const RIV = x => -12 + Math.sin(x * .18) * 1.2 + Math.sin(x * .05 + 1) * 1.5;   // the river's middle line, z at x
    const PATH = [[3.2, -10.6], [2.6, -7.2], [1, -2.5], [.5, 0], [2.5, 4.5], [5, 9], [6.5, 13], [7, 16], [10, 19], [13.5, 21], [15, 24.5], [13, 29], [9.5, 34]];
    const GWA = [[13, 29], [6, 31.5], [-2, 33], [-10.5, 34.2]];
    const dSeg = (x, z, P) => { let m = 1e9; for (let k = 0; k < P.length - 1; k++) { const [ax, az] = P[k], [bx, bz] = P[k + 1], dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1); m = Math.min(m, Math.hypot(x - ax - t * dx, z - az - t * dz)); } return m; };
    const SEA = 35.2;
    const H = (x, z) => { let h = .1 * nz(x, z);
      const ridge = (cx, cz, rx, rz, a) => { const d = Math.hypot((x - cx) / rx, (z - cz) / rz); return d < 1 ? a * (1 - d * d) * (.7 + .3 * nz(x * 2.2, z * 2.2)) : 0; };
      h += ridge(-8, 10, 22, 4.6, 7) + ridge(22, 11, 12, 4, 5.5) + ridge(14, 16, 6, 3, 3) + ridge(-26, -2, 9, 6, 3.5) + ridge(-6, -26, 18, 5, 3) + ridge(26, -25, 10, 4, 2.6) + ridge(-20, 24, 9, 5, 2.5);
      const d = Math.min(dSeg(x, z, PATH), dSeg(x, z, GWA)); if (d < 3) h *= clamp((d - 1) / 2, 0, 1);
      const rv = Math.abs(z - RIV(x)); if (rv < 2.6) h = h * clamp((rv - 1.5) / 1.1, 0, 1) - clamp(1.5 - rv, 0, 1) * .5;
      if (z > SEA - 2) h = h * clamp((SEA - z) / 2, 0, 1) - clamp(z - SEA, 0, 2) * .4;
      return h; };
    const geo = new THREE.PlaneGeometry(130, 100, 260, 200); geo.rotateX(-PI / 2); geo.translate(0, 0, 6); const pa = geo.attributes.position, cA = new Float32Array(pa.count * 3), cc = new THREE.Color();
    const GREEN = col('#7fae4e'), DRY = col('#d9b877'), ROCK = col('#9a8570'), SNOW = col('#f6f8fa'), BANK = col('#c9b27a');
    for (let v = 0; v < pa.count; v++) { const x = pa.getX(v), z = pa.getZ(v), h = H(x, z); pa.setY(v, h);
      const oasis = Math.max(clamp(1 - Math.abs(z - RIV(x)) / 6, 0, 1), clamp(1 - Math.hypot(x - 1, z + 1) / 7, 0, 1), clamp(1 - Math.hypot(x - 6, z - 16) / 5, 0, 1), clamp(1 - Math.abs(z - 27) / 7, 0, 1) * .8);
      cc.copy(DRY).lerp(GREEN, oasis); if (h > 1) cc.lerp(ROCK, clamp((h - 1) / 1.6, 0, 1)); if (h > 3.4) cc.lerp(SNOW, clamp((h - 3.4) / .9, 0, 1)); if (Math.abs(z - RIV(x)) < 2.4) cc.lerp(BANK, .5);
      cc.offsetHSL(0, 0, nz(x * 3, z * 3) * .02); cA[v * 3] = cc.r; cA[v * 3 + 1] = cc.g; cA[v * 3 + 2] = cc.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(cA, 3)); geo.computeVertexNormals();
    const gm = grain(512, 512, '#ffffff', ['#f0f0f0', '#e4e4e4', '#fafafa'], 9000, 2); gm.wrapS = gm.wrapT = THREE.RepeatWrapping; gm.repeat.set(36, 28);
    const land = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, map: gm, roughness: 1 })); land.receiveShadow = true; s.add(land);
    const rc = new THREE.CatmullRomCurve3(Array.from({ length: 41 }, (_, k) => { const x = -66 + k * 3.3; return new THREE.Vector3(x, -.18, RIV(x)); }));
    const riverM = new THREE.MeshPhysicalMaterial({ color: 0x3f93b8, roughness: .12, clearcoat: 1, side: THREE.DoubleSide });
    const river = new THREE.Mesh(ribbon(rc, 3.1, 200, 0), riverM); s.add(river);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(200, 40), new THREE.MeshPhysicalMaterial({ color: 0x2c7fb3, roughness: .1, clearcoat: 1, transparent: true, opacity: .94 })); sea.rotation.x = -PI / 2; sea.position.set(0, -.14, SEA + 19); s.add(sea);
    const far = new THREE.Mesh(new THREE.PlaneGeometry(500, 400), new THREE.MeshStandardMaterial({ color: 0xc9b98a, roughness: 1 })); far.rotation.x = -PI / 2; far.position.set(0, -.35, -60); s.add(far);
    // trees: poplars in the oases, along the river and in the valleys
    { const pop = new THREE.LatheGeometry([[0, 0], [.07, 0], [.07, .25], [.22, .45], [.26, .8], [.2, 1.3], [.1, 1.7], [0, 1.85]].map(([r, y]) => new THREE.Vector2(r, y)), 10);
      const N = 320, im = new THREE.InstancedMesh(pop, mat('#ffffff', { roughness: .9 }), N), M4 = new THREE.Matrix4(), q = new THREE.Quaternion(); let n = 0;
      for (let j = 0; j < N * 10 && n < N; j++) { const x = (Math.random() - .5) * 110, z = -30 + Math.random() * 62, h = H(x, z), rv = Math.abs(z - RIV(x));
        const lush = rv < 6 || Math.hypot(x - 1, z + 1) < 6 || Math.hypot(x - 6, z - 16) < 4.5 || Math.abs(z - 27) < 5; if (!lush || h > .7 || h < -.02 || rv < 1.9 || dSeg(x, z, PATH) < 1.5 || dSeg(x, z, GWA) < 1.5) continue;
        const k = .6 + Math.random() * .6; M4.compose(new THREE.Vector3(x, h, z), q, new THREE.Vector3(k, k * (.8 + Math.random() * .5), k)); im.setMatrixAt(n, M4); im.setColorAt(n, col(['#4f7f35', '#5d8f3c', '#6c9a45', '#3f6e2f'][n % 4])); n++; }
      im.count = n; im.castShadow = true; s.add(im); }
    // towns (old oasis cities) with name boards from the steps' pins
    const pinName = (re, fb) => { for (const st of sc.st) for (const p of (st.pins || [])) if (re.test(tx(p[2]))) return tx(p[2]); return tx(fb); };
    const TOWNS = [[/^Term|^Терм/, W3('Termiz', 'Термез', 'Termez'), 2.5, -16, 'UZB', [0, 2, 3, 4]], [/^Bal|^Бал/, W3('Balx', 'Балх', 'Balkh'), -4.5, -2.5, null, [0]],
      [/^Hir|^Гер/, W3('Hirot', 'Герат', 'Herat'), -30, 5, null, [0]], [/^Samar|^Самар/, W3('Samarqand', 'Самарканд', 'Samarkand'), -14, -29, null, [0]],
      [/^Kob|^Каб/, W3('Kobul', 'Кабул', 'Kabul'), 4.5, 16.5, 'AFG', [0, 3, 4]], [/^Hay|^Хай/, W3('Hayraton', 'Хайратон', 'Hairatan'), 5.4, -8.4, 'AFG', [2]],
      [/^Moz|^Маз/, W3('Mozori Sharif', 'Мазари-Шариф', 'Mazar-i-Sharif'), 3, -1, 'AFG', [2, 3]], [/^Pesh|^Пеш/, W3('Peshovar', 'Пешавар', 'Peshawar'), 17.5, 23.5, 'PAK', [3, 4]],
      [/^Kara|^Кара/, W3('Karachi', 'Карачи', 'Karachi'), 12, 33.4, 'PAK', [4]], [/^Gv|^Gw|^Гва/, W3('Gvadar', 'Гвадар', 'Gwadar'), -12.5, 33.6, 'PAK', [4]]];
    const TW = TOWNS.map(([re, fb, x, z, id, on], k) => { const g = town(k + 3, 8); g.position.set(x, Math.max(0, H(x, z)), z); s.add(g);
      const fp = id ? flagPole(id, 3.6, 1.4, .93) : null; if (fp) { fp.position.set(x - 1.7, Math.max(0, H(x, z)), z + .8); s.add(fp); fp.userData.hoist(0); }
      const L = lab(`<b>${esc(pinName(re, fb))}</b>`, new THREE.Vector3(x, Math.max(0, H(x, z)) + 3, z), 'nd'); L.a = 0; return { g, fp, L, on, id, v: 0 }; });
    // 19th century: the border on the river; a band for each power, with a legend
    const zoneG = new THREE.Group(); s.add(zoneG); const zoneM = [];
    const band = (c, z0, z1) => { const pts = []; for (let k = 0; k <= 60; k++) { const x = -60 + k * 2; pts.push(x); } const g = new THREE.BufferGeometry(), P = [], I = [];
      pts.forEach((x, k) => { const a = typeof z0 === 'function' ? z0(x) : z0, b = typeof z1 === 'function' ? z1(x) : z1; P.push(x, 4.5, a, x, 4.5, b); if (k) { const i = k * 2; I.push(i - 2, i, i - 1, i - 1, i, i + 1); } });
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const m = new THREE.MeshBasicMaterial({ color: col(c), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }); zoneM.push(m); const me = new THREE.Mesh(g, m); zoneG.add(me); };
    band('#9b2226', -40, RIV); band('#c9a227', RIV, 18); band('#3a86ff', 18, SEA);
    const posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(.08, .08, 1.3, 8), new THREE.MeshStandardMaterial({ map: canvasTex(16, 128, (g, w, h) => { for (let y = 0; y < h; y += 16) { g.fillStyle = (y / 16) % 2 ? '#ffffff' : '#111111'; g.fillRect(0, y, w, 16); } }) }), 40);
    { const M4 = new THREE.Matrix4(); for (let k = 0; k < 40; k++) { const x = -50 + k * 2.6, sd = k % 2 ? 1.85 : -1.85; M4.makeTranslation(x, .65, RIV(x) + sd); posts.setMatrixAt(k, M4); } } posts.visible = false; s.add(posts);
    const zoneL = [[W3('Rossiya imperiyasi', 'Российская империя', 'Russian Empire'), '#9b2226', -24, -22], [W3("Afg'oniston - bufer", 'Афганистан — буфер', 'Afghanistan, the buffer'), '#c9a227', -24, 4], [W3('Britaniya Hindistoni', 'Британская Индия', 'British India'), '#3a86ff', -24, 20]]
      .map(([t, c, x, z]) => { x = -8; const L = lab(`<span style="display:inline-block;width:.9em;height:.9em;border-radius:3px;background:${c};vertical-align:-1px"></span> <b>${esc(tx(t))}</b>`, new THREE.Vector3(x, 5, z), 'nd'); L.a = 0; return L; });
    // 2010: the bridge over the river and the railway Hairatan - Mazar-i-Sharif; then the planned line (ghost) to Kabul, Peshawar, the ports
    const bz = RIV(3), bridge = new THREE.Group(); bridge.position.set(3.1, 0, bz); s.add(bridge);
    { const deck = new THREE.Mesh(new THREE.BoxGeometry(1.6, .14, 4.4), mat('#a9aeb3', { roughness: .7 })); deck.position.y = .28; deck.castShadow = deck.receiveShadow = true; bridge.add(deck);
      for (const z of [-1.4, 0, 1.4]) { const p = new THREE.Mesh(new THREE.BoxGeometry(1.2, .6, .3), mat('#bfb8aa')); p.position.set(0, -.05, z); bridge.add(p); }
      const truss = mat('#5f7d8c', { metalness: .6, roughness: .4 }); [-.78, .78].forEach(x => { for (let k = 0; k <= 8; k++) { const z = -2.2 + k * .55, b = new THREE.Mesh(new THREE.BoxGeometry(.05, .62, .05), truss); b.position.set(x, .62, z); bridge.add(b);
        if (k < 8) { const dgl = new THREE.Mesh(new THREE.BoxGeometry(.04, .8, .04), truss); dgl.position.set(x, .62, z + .275); dgl.rotation.x = k % 2 ? .72 : -.72; bridge.add(dgl); } }
        const top = new THREE.Mesh(new THREE.BoxGeometry(.07, .07, 4.4), truss); top.position.set(x, .93, 0); bridge.add(top); }); }
    const C3 = P => new THREE.CatmullRomCurve3(P.map(([x, z]) => new THREE.Vector3(x, Math.max(0, H(x, z)) + (Math.abs(z - RIV(x)) < 2.4 ? .3 : 0), z)), false, 'centripetal');
    const L1 = C3([[3, -17.5], [3.1, bz - 2.2], [3.1, bz + 2.2], [3.2, -7.2], [2.6, -4.5], [1.4, -1.3]]), rail1 = railway(L1); s.add(rail1);
    const L2 = C3(PATH.slice(3)), L3 = C3(GWA);
    const g2 = railway(L2, { ghost: '#f4a261' }), g3 = railway(L3, { ghost: '#f4a261' }); s.add(g2, g3);
    const grow = (gr, v) => { const b = gr.userData.bed, n = b.geometry.index.count; b.geometry.setDrawRange(0, Math.floor(n * v / 6) * 6); };
    // ports: quays, real container ships, real cranes
    const ships = [[9.5, 35.6], [-10.5, 35.6]].map(([x, z]) => { const q = new THREE.Mesh(new THREE.BoxGeometry(5, .5, 1.6), mat('#c9c4bb', { roughness: .9 })); q.position.set(x, 0, z - .6); q.castShadow = q.receiveShadow = true; s.add(q);
      const cr = new THREE.Group(); cr.position.set(x + 1.4, .25, z - .9); s.add(cr); fitModel('pcrane', 2.8, null, cr).catch(() => {});
      const sp = new THREE.Group(); sp.position.set(x, -.14, z + 1.4); s.add(sp); fitModel('cship2', 6, null, sp).catch(() => {}); sp.rotation.y = PI / 2; sp.visible = false; return sp; });
    // the days board: the delivery time to the ocean shrinking from 35-40 days to 8-10
    const dT = canvasTex(1024, 512, () => {}), board = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.2, .16), [mat('#2b3a4a'), mat('#2b3a4a'), mat('#2b3a4a'), mat('#2b3a4a'), new THREE.MeshStandardMaterial({ map: dT, roughness: .5 }), mat('#2b3a4a')]);
    board.position.set(-2, 4.2, 28.5); board.rotation.x = -.35; s.add(board); board.visible = false;
    [-2.6, 2.6].forEach(x => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 3, 8), mat('#55606b', { metalness: .6 })); p.position.set(x, -2.6, -.1); board.add(p); });
    const paintDays = (a, b) => { const g = dT.userData.c.getContext('2d'), w = 1024, h = 512; g.fillStyle = '#16324a'; g.fillRect(0, 0, w, h); g.textAlign = 'center';
      g.fillStyle = '#cfe3f2'; g.font = `800 54px ${FONT}`; g.fillText(tx(W3('Yetkazish vaqti', 'Время доставки', 'Delivery time')), w / 2, 78);
      g.fillStyle = '#e76f51'; g.font = `900 124px ${FONT}`; g.fillText(a, w * .24, 300); g.fillStyle = '#2ec4b6'; g.fillText(b, w * .76, 300);
      g.fillStyle = '#ffffff'; g.font = `900 110px ${FONT}`; g.fillText('→', w / 2, 290); g.font = `700 46px ${FONT}`; g.fillStyle = '#cfe3f2';
      g.fillText(tx(W3('kun, hozir', 'дней, сейчас', 'days now')), w * .24, 380); g.fillText(tx(W3("kun, Transafg'on", 'дней, Трансафган', 'days, Trans-Afghan')), w * .76, 380); dT.needsUpdate = true; };
    paintDays('35-40', '8-10');
    const info = lab('', new THREE.Vector3(0, 0, 0), 'nd big'); info.a = 0;
    // the train for 2010: from Termez over the bridge to Mazar-i-Sharif
    const train = cTrain(s, L1, 3, ['#c0392b', '#1f6fb2', '#16a085']); train.g.visible = false;
    let job = 0, run = null;
    function go(i, dur = 1400) { const my = ++job, d = dur ? 1 : 0; run = null;
      TW.forEach(t => { const on = t.on.includes(i); t.L.a = on ? 1 : 0; if (t.fp) { const want = on && i >= 2 ? 1 : 0, v0 = t.v; tween(d ? 1200 : 1, e => { if (my !== job) return; t.v = v0 + (want - v0) * e; t.fp.userData.hoist(t.v); }, d && want ? 500 : 0); } });
      const z = i === 1; zoneM.forEach((m, k) => { const o0 = m.opacity; tween(d ? 1200 : 1, e => { m.opacity = o0 + ((z ? .24 : 0) - o0) * e; }, d && z ? 300 + k * 400 : 0); }); zoneL.forEach(L => L.a = z ? 1 : 0); posts.visible = i === 1;
      bridge.visible = rail1.visible = i >= 2; train.g.visible = i === 2;
      g2.visible = i >= 3; g3.visible = i >= 4; ships.forEach(sp => sp.visible = i === 4); board.visible = i === 4;
      grow(g2, i > 3 || !d ? 1 : 0); grow(g3, !d ? 1 : 0);
      info.a = 0;
      if (i === 2) { info.e.innerHTML = `<b>75 km</b> · ${esc(tx(W3("Afg'oniston yuklarining 40% dan ortig'i", 'более 40% грузов Афганистана', "over 40% of Afghanistan's cargo")))}`; info.p = new THREE.Vector3(-2, 2.6, -6); info.a = 1;
        train.set(2); run = { t0: performance.now() + (d ? 900 : 0), my, tr: 7500 }; if (!d) { train.set(train.L); run = null; } }
      if (i === 3) { info.e.innerHTML = `<b>~573 km</b> · ${esc(tx(W3('15-20 mln tonna yuk yiliga', '15–20 млн тонн в год', '15-20 million tonnes a year')))}`; info.p = new THREE.Vector3(-3, 3, 12); info.a = 1;
        if (d) tween(4200, e => { if (my === job) grow(g2, e); }, 600); }
      if (i === 4) { if (d) { grow(g3, 0); tween(2600, e => { if (my === job) grow(g3, e); }, 500); } }
      const C = [[[0, 40, 50], [0, 0, 0]], [[0, 42, 48], [-4, 0, -2]], [[13, 11, 2], [2.6, 0, -8]], [[24, 26, 34], [7, 0, 6]], [[2, 22, 52], [0, 0, 28]]][i] || [[0, 40, 50], [0, 0, 0]];
      camAt(new THREE.Vector3(...C[0]), new THREE.Vector3(...C[1]), dur);
    }
    function tick(t) { TW.forEach((q, k) => { if (q.fp && q.v > .01) q.fp.userData.wave(t, k); });
      if (!run || run.my !== job) return; const e = performance.now() - run.t0; if (e < 0) return;
      if (run.tr) train.set(2 + (train.L - 2) * ease(clamp(e / run.tr, 0, 1))); }
    return { s, go, tick, n: sc.st.length, min: 5, far: 260, max: 80 };
  };

  // ---------------------------------------------------------------------------------------------- glob5: a container terminal (bars)
  // owner 2026-12-24 ("model of ship, containers and container moving machine are all bad, need to be improved a lot"): a real container
  // ship (RM02), two real port cranes (Domender's "Sokol", whose upper works really slew on the tower) and ribbed 40-foot containers. One
  // container stands for 250 goods. The cranes swing to the ship, lift a box, swing back and set it on the bar's stack, one box after
  // another, while the count on the stack runs up; GSP+ is built by both cranes together.
  STY.bars.terminal = sc => {
    const s = stage('#e7eff4', 0, 0); s.fog = new THREE.Fog('#dbe8f1', 160, 700); s.background = skyTex('#3f8bd2', '#eef3f6', '#a9cdea'); dim(s, .9, 2); s.environment = envMap(); s.environmentIntensity = .45;
    const sun = s.userData.sun; sun.position.set(-40, 90, 60); const sh = sun.shadow.camera; sh.left = -90; sh.right = 90; sh.top = 90; sh.bottom = -90; sh.far = 300; sh.updateProjectionMatrix(); sun.shadow.mapSize.set(2048, 2048);
    const PER_BOX = 250, CW = 12.2, CH = 2.6, CD = 2.44, QZ = -18, R = 24;
    const conc = grain(512, 512, '#c9cac6', ['#bdbeba', '#d4d5d1', '#b3b4b0'], 4000, 4); conc.wrapS = conc.wrapT = THREE.RepeatWrapping; conc.repeat.set(12, 6);
    const quay = new THREE.Mesh(new THREE.BoxGeometry(320, 3, 130), new THREE.MeshStandardMaterial({ map: conc, roughness: .92 })); quay.position.set(0, -1.5, QZ + 65); quay.receiveShadow = true; s.add(quay);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(320, 3.2, 1.2), mat('#2d3238', { roughness: .8 })); edge.position.set(0, -1.6, QZ + .6); s.add(edge);
    for (let x = -150; x < 150; x += 10) { const d = new THREE.Mesh(new THREE.BoxGeometry(5, .03, .35), mat('#ffffff')); d.position.set(x, .02, 30); s.add(d); }
    const yl = mat('#f2c94c', { roughness: .6 }); [QZ + 3, 26].forEach(z => { const l1 = new THREE.Mesh(new THREE.BoxGeometry(320, .03, .45), yl); l1.position.set(0, .02, z); s.add(l1); });
    const bolM = mat('#2b2f35', { metalness: .6, roughness: .45 });
    for (let x = -140; x <= 140; x += 24) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.55, .7, 1.2, 16), bolM); b.position.set(x, .6, QZ + 1.8); b.castShadow = true; s.add(b); }
    const wavT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#3f97c4'; g.fillRect(0, 0, w, h); for (let k = 0; k < 900; k++) { const x = Math.random() * w, y = Math.random() * h, l = 6 + Math.random() * 22;
      g.strokeStyle = `rgba(255,255,255,${.05 + Math.random() * .16})`; g.lineWidth = 1 + Math.random() * 1.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 2, x + l, y); g.stroke(); } });
    wavT.wrapS = wavT.wrapT = THREE.RepeatWrapping; wavT.repeat.set(16, 6);
    const water = new THREE.Mesh(new THREE.PlaneGeometry(1400, 500), new THREE.MeshStandardMaterial({ map: wavT, roughness: .12, metalness: .25 })); water.rotation.x = -PI / 2; water.position.set(0, -2.6, QZ - 250); s.add(water);
    // the ship at the berth, its deck about level with the quay
    const SZ = QZ - 14; const ship = new THREE.Group(); ship.position.set(0, -2.6, SZ); s.add(ship);
    fitModel('cship2', 150, null, ship).then(w => { w.rotation.y = 0; const b = new THREE.Box3().setFromObject(w); if (b.max.x - b.min.x < b.max.z - b.min.z) w.rotation.y = PI / 2; w.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(w); w.position.y -= (b2.max.y - b2.min.y) * .18; }).catch(() => {});
    // the cranes: each one's upper works are put on a pivot at the tower, so the jib can slew
    const CR = [-15, 15].map(x => { const g = new THREE.Group(); g.position.set(x, 0, QZ + 7); s.add(g); const c = { g, piv: null, tip: null, ang: -PI / 2, want: -PI / 2, hook: new THREE.Vector3() };
      fitModel('pcrane', 34, null, g).then(w => { w.updateMatrixWorld(true); let up = null, tower = null; w.traverse(o => { if (!up && /Animated_details/i.test(o.name)) up = o; if (!tower && /Crane_anim_7/i.test(o.name)) tower = o; });
        if (!up) return; const ax = new THREE.Box3().setFromObject(tower || up).getCenter(new THREE.Vector3()); const piv = new THREE.Object3D(); g.worldToLocal(ax); piv.position.set(ax.x, 0, ax.z); g.add(piv); piv.updateMatrixWorld(true); piv.attach(up);
        const bb = new THREE.Box3().setFromObject(up), far = [bb.min.x, bb.max.x, bb.min.z, bb.max.z]; const gp = g.getWorldPosition(new THREE.Vector3());
        // the jib tip: the point of the upper works farthest from the axis, at the top
        const pts = [new THREE.Vector3(bb.min.x, bb.max.y - 1, (bb.min.z + bb.max.z) / 2), new THREE.Vector3(bb.max.x, bb.max.y - 1, (bb.min.z + bb.max.z) / 2), new THREE.Vector3((bb.min.x + bb.max.x) / 2, bb.max.y - 1, bb.min.z), new THREE.Vector3((bb.min.x + bb.max.x) / 2, bb.max.y - 1, bb.max.z)];
        const axw = piv.getWorldPosition(new THREE.Vector3()); let best = pts[0]; pts.forEach(p => { if (Math.hypot(p.x - axw.x, p.z - axw.z) > Math.hypot(best.x - axw.x, best.z - axw.z)) best = p; });
        c.tip = piv.worldToLocal(best.clone()); c.piv = piv; const Hc = bb.max.y;
        up.traverse(o => { if (!o.isMesh) return; const b2 = new THREE.Box3().setFromObject(o); if (b2.max.y < Hc * .62 && Math.hypot((b2.min.x + b2.max.x) / 2 - axw.x, (b2.min.z + b2.max.z) / 2 - axw.z) > Math.hypot(best.x - axw.x, best.z - axw.z) * .45) o.visible = false; }); c.base = Math.atan2(-(best.z - axw.z), best.x - axw.x); c.reach = Math.hypot(best.x - axw.x, best.z - axw.z); c.axw = axw; void far; void gp; }).catch(() => {});
      c.cable = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1, 6), mat('#222')); s.add(c.cable); c.spr = new THREE.Mesh(new THREE.BoxGeometry(CD, .4, CW), mat('#f2c94c', { metalness: .3 })); c.spr.castShadow = true; s.add(c.spr); return c; });
    // the containers: one stack per bar (2 x 2 boxes a layer), each box ribbed in the bar's colour
    const n = sc.data.length, cols = sc.data.map((_, k) => PAL[k % PAL.length]);
    const SX = n === 3 ? [-27, 27, 0] : sc.data.map((_, k) => (k - (n - 1) / 2) * 27), SZs = sc.data.map(() => QZ + 7 + 20);
    const S = sc.data.map((d, k) => { const c = Math.max(1, Math.round(d[1] / PER_BOX)), boxes = []; for (let j = 0; j < c; j++) { const b = container(cols[k], 1); b.scale.set(CD / .36, CH / .38, CW / 1.8); b.rotation.y = PI / 2; b.visible = false; s.add(b); boxes.push(b); }
      return { c, boxes, x: SX[k], z: SZs[k], f: 0, on: false, shown: 0 }; });
    const slot = (st, j) => { const layer = Math.floor(j / 4), r = j % 4; return new THREE.Vector3(st.x + (r % 2 - .5) * (CW + .4), CH / 2 + layer * CH, st.z + (Math.floor(r / 2) - .5) * (CD + .4)); };
    // signs in front of the stacks
    S.forEach((st, k) => { const d = sc.data[k], t = canvasTex(1024, 300, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = cols[k]; g.fillRect(0, 0, 28, h); g.fillRect(0, h - 20, w, 20);
        g.fillStyle = '#1d2b36'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, tx(d[0]), w - 90, 150, 800); g.fillText(tx(d[0]), w / 2 + 14, h / 2 - 8); });
      const sg = new THREE.Mesh(new THREE.BoxGeometry(14, 4.1, .3), [mat('#dde1e4'), mat('#dde1e4'), mat('#dde1e4'), mat('#dde1e4'), new THREE.MeshStandardMaterial({ map: t, roughness: .5 }), mat('#dde1e4')]); sg.position.set(st.x, 3.6, st.z + 8); sg.rotation.x = -.15; sg.castShadow = true; s.add(sg);
      [-5.5, 5.5].forEach(dx => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, 3.4, 10), mat('#8a9096', { metalness: .8 })); p.position.set(st.x + dx, 1.7, st.z + 8.1); s.add(p); }); });
    const Ls = barLabels(sc, k => new THREE.Vector3(S[k].x, Math.ceil(Math.max(1, S[k].shown) / 4) * CH + 4, S[k].z), k => new THREE.Vector3(S[k].x, .1, S[k].z + 11));
    Ls.forEach(l => { l.Ln.e.style.display = 'none'; });
    const unitL = lab(`1 <span style="display:inline-block;width:1.6em;height:.8em;background:#8a94a0;border-radius:2px;vertical-align:-1px"></span> = ${PER_BOX} ${esc(tx(sc.unit))}`, new THREE.Vector3(-30, 6, 30), 'nd'); unitL.a = 1;
    // the work queue: each crane takes boxes in turn; a lift lasts CY ms (swing out, lower, lift, swing back, lower, release)
    const CY = 1150; let job = 0, Q = [];
    const angTo = (c, p) => Math.atan2(-(p.z - c.axw.z), p.x - c.axw.x), lerpA = (a, b, t) => { let d = b - a; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; return a + d * t; };
    function go(i, dur = 1300) { const my = ++job, on = onB(sc, i); Q = [];
      S.forEach((st, k) => { const want = on.has(k); st.on = want; if (!want) { st.boxes.forEach(b => b.visible = false); st.shown = 0; Ls[k].Lv.a = 0; } });
      const todo = S.filter(st => st.on && st.shown < st.c);
      if (!dur) { todo.forEach(st => { st.boxes.forEach((b, j) => { b.visible = true; b.position.copy(slot(st, j)); }); st.shown = st.c; }); S.forEach((st, k) => { if (st.on) { Ls[k].Lv.a = 1; Ls[k].Lv.e.innerHTML = `<b>${esc(numL(sc.data[k][1]))}</b> ${esc(tx(sc.unit))}`; } }); }
      else { const t0 = performance.now() + 700;
        if (todo.length === 1) { const st = todo[0]; for (let j = st.shown; j < st.c; j++) Q.push({ st, j, cr: CR[j % 2], t: t0 + Math.floor((j - st.shown) / 2) * CY + (j % 2) * CY * .5 }); }
        else todo.forEach((st, q) => { for (let j = st.shown; j < st.c; j++) Q.push({ st, j, cr: CR[q % 2], t: t0 + (j - st.shown) * CY }); }); }
      if (i === 0 || !dur) camAt(new THREE.Vector3(-34, 46, 92), new THREE.Vector3(0, 6, 2), dur);
    }
    const V = new THREE.Vector3();
    function tick(t) { wavT.offset.set(t * .006, t * .012); const now = performance.now();
      CR.forEach(c => { if (!c.piv) return; const cur = Q.find(q => q.cr === c && now >= q.t && now < q.t + CY);
        let a = -PI / 2, hookY = 30, box = null, carry = 0;
        if (cur) { const e = (now - cur.t) / CY, src = new THREE.Vector3(cur.st.x * .1 + c.axw.x, 0, SZ + 2), dst = slot(cur.st, cur.j), aS = angTo(c, src), aD = angTo(c, dst);
          // 0-.15 swing to the ship, .15-.3 down and up with the box, .3-.7 swing to the stack, .7-.85 lower, .85-1 back up
          if (e < .15) { a = lerpA(aD, aS, ease(e / .15)); hookY = 26; } else if (e < .3) { a = aS; const q = (e - .15) / .15; hookY = 26 - Math.sin(q * PI) * 18; carry = q > .5 ? 1 : 0; }
          else if (e < .7) { a = lerpA(aS, aD, ease((e - .3) / .4)); hookY = 26; carry = 1; } else if (e < .85) { a = aD; hookY = 26 - (26 - dst.y - CH / 2 - .2) * ease((e - .7) / .15); carry = 1; } else { a = aD; hookY = dst.y + CH / 2 + .2 + (e - .85) / .15 * 10; carry = 0; }
          box = cur.st.boxes[cur.j]; if (carry) { box.visible = true; } }
        else { const last = Q.filter(q => q.cr === c && now >= q.t + CY).pop(); if (last) a = angTo(c, slot(last.st, last.j)); }
        c.piv.rotation.y = a - c.base; c.piv.updateMatrixWorld(true); const tip = c.piv.localToWorld(V.copy(c.tip));
        c.cable.position.set(tip.x, (tip.y + hookY) / 2, tip.z); c.cable.scale.y = Math.max(.1, tip.y - hookY); c.spr.position.set(tip.x, hookY, tip.z); c.spr.rotation.y = PI / 2;
        if (box && carry) { box.position.set(tip.x, hookY - CH / 2 - .2, tip.z); box.rotation.y = PI / 2; } });
      Q.forEach(q => { if (now >= q.t + CY * .86 && !q.done) { q.done = 1; const b = q.st.boxes[q.j]; b.visible = true; b.position.copy(slot(q.st, q.j)); b.rotation.y = PI / 2; q.st.shown = Math.max(q.st.shown, q.j + 1);
          const k = S.indexOf(q.st); Ls[k].Lv.a = 1; Ls[k].Lv.e.innerHTML = `<b>${esc(numL(Math.min(sc.data[k][1], q.st.shown * PER_BOX)))}</b> ${esc(tx(sc.unit))}`;
          if (q.st.shown === q.st.c) Ls[k].Lv.e.innerHTML = `<b>${esc(numL(sc.data[k][1]))}</b> ${esc(tx(sc.unit))}`; } }); }
    return barsOut(s, go, tick, sc, { min: 15, far: 500 });
  };

  // ---------------------------------------------------------------------------------------------- glob10: a summit hall (diagram)
  // owner 2026-12-24 ("improve the background and models of tables, chairs and everything, animations suck too"): a modern summit hall
  // with walnut-slatted walls, a ring of light and a big screen. The region sits at the round table in the middle: the five states, each
  // with its desk flag and a leather chair (a real model, Sketchfab CC BY). The organisations sit at curved desks in a horseshoe round it;
  // a step raises its organisations' desks out of the floor, tags each with the kind of body it is (the step's own title), and runs a
  // light along the floor from the region's table to it. For the Aral fund, a drop of water runs from each of the five seats into the
  // fund's basin, which fills.
  STY.sch.summit = sc => {
    const s = stage('#efe9df', 0, 0); s.fog = null; s.background = skyTex('#3b302a', '#6d5a4a', '#4a3d34'); dim(s, 1.1, 1.6); s.environment = envMap(); s.environmentIntensity = .5;
    const sun = s.userData.sun; sun.position.set(6, 30, 14); const sh = sun.shadow.camera; sh.left = -26; sh.right = 26; sh.top = 26; sh.bottom = -26; sh.far = 80; sh.updateProjectionMatrix();
    const hub = hubOf(sc), sats = sc.nodes.filter(n => n !== hub), n = sats.length, TR = 3.6, TH = 1.25, RIN = 12.5, ROUT = 14.4, DH = 1.1;
    // the hall: a deep-blue carpet with a gold ring, walnut slats all round, a ceiling with a ring of light
    const carpet = new THREE.Mesh(new THREE.CircleGeometry(40, 96), new THREE.MeshStandardMaterial({ map: canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#1f3557'; g.fillRect(0, 0, w, h);
      for (let k = 0; k < 9000; k++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .03})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
      g.strokeStyle = '#c9a44a'; g.lineWidth = 6; [.2, .245, .4].forEach(r => { g.beginPath(); g.arc(w / 2, h / 2, w * r, 0, 7); g.stroke(); });
      g.lineWidth = 3; for (let k = 0; k < 48; k++) { const a = k / 48 * PI * 2; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * .25, h / 2 + Math.sin(a) * h * .25); g.lineTo(w / 2 + Math.cos(a) * w * .27, h / 2 + Math.sin(a) * h * .27); g.stroke(); } }), roughness: 1 }));
    carpet.rotation.x = -PI / 2; carpet.receiveShadow = true; s.add(carpet);
    const slat = canvasTex(1024, 256, (g, w, h) => { g.fillStyle = '#3a2416'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { const c = new THREE.Color('#8a5a34'); c.offsetHSL(0, 0, (Math.random() - .5) * .06); g.fillStyle = '#' + c.getHexString(); g.fillRect(x + 4, 0, 22, h);
      g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x + 4, 0, 3, h); } }); slat.wrapS = THREE.RepeatWrapping; slat.repeat.x = 10;
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(30, 30, 14, 96, 1, true, PI * .62, PI * .76), new THREE.MeshStandardMaterial({ map: slat, roughness: .6, side: THREE.DoubleSide })); wall.position.y = 7; wall.receiveShadow = true; s.add(wall);
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(29.9, 29.9, .5, 96, 1, true, PI * .62, PI * .76), new THREE.MeshStandardMaterial({ color: 0x1b1b1b, side: THREE.DoubleSide })); skirt.position.y = .25; s.add(skirt);
        const fill = new THREE.PointLight(0xfff1d6, 120, 60, 1.6); fill.position.set(0, 12, 0); s.add(fill);
    // the screen at the back: the step's title
    const scrT = canvasTex(2048, 640, () => {}), scr = new THREE.Mesh(new THREE.PlaneGeometry(16, 5), new THREE.MeshBasicMaterial({ map: scrT })); scr.position.set(0, 7.4, -28.9); s.add(scr);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(16.6, 5.6, .3), mat('#111')); frame.position.set(0, 7.4, -29.1); s.add(frame);
    const paintScr = (t, sub, cs) => { const g = scrT.userData.c.getContext('2d'), w = 2048, h = 640; const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#0f2742'); gr.addColorStop(1, '#173d63'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#e9c46a'; g.fillRect(0, h - 26, w, 26); g.textAlign = 'center'; g.fillStyle = '#ffffff'; fit(g, t, w - 160, 170, 800); g.fillText(t, w / 2, 260);
      g.fillStyle = '#cfe3f2'; fit(g, sub, w - 200, 92, 600); g.fillText(sub, w / 2, 430); cs.forEach((c, k) => { g.fillStyle = c; g.beginPath(); g.arc(w / 2 + (k - (cs.length - 1) / 2) * 70, 540, 22, 0, 7); g.fill(); }); scrT.needsUpdate = true; };
    // the region's round table: walnut with a turquoise inlay that names the region; five leather chairs, five desk flags
    const wal = new THREE.MeshStandardMaterial({ map: woodTex('#7a4a28', '#43260f'), roughness: .35 });
    const top = new THREE.Mesh(new THREE.CylinderGeometry(TR, TR, .14, 64), wal); top.position.y = TH; top.castShadow = top.receiveShadow = true; s.add(top);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.6, TH - .1, 32), wal); ped.position.y = (TH - .1) / 2; ped.castShadow = true; s.add(ped);
    const inlT = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#1b8a8f'; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 4, 0, 7); g.fill(); g.strokeStyle = '#e9c46a'; g.lineWidth = 14; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 30, 0, 7); g.stroke();
      g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; const t = tx(hub.t); fit(g, t, w * .78, 120, 800); g.fillText(t, w / 2, h / 2); });
    const inlay = new THREE.Mesh(new THREE.CircleGeometry(TR * .55, 64), new THREE.MeshStandardMaterial({ map: inlT, roughness: .25, transparent: true })); inlay.rotation.x = -PI / 2; inlay.position.y = TH + .075; s.add(inlay);
    const C5 = ['UZB', 'KAZ', 'KGZ', 'TJK', 'TKM'], seatAt = (k, r) => { const a = PI / 2 + k / 5 * PI * 2; return new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r); };
    const deskF = C5.map((id, k) => { const p = seatAt(k, TR - .45), f = flagPole(id, 1.1, .62, .41); f.position.set(p.x, TH + .07, p.z); f.scale.setScalar(1); s.add(f); f.userData.hoist(1); return f; });
    const chairs = []; const chairAt = (p, look) => { const g = new THREE.Group(); g.position.copy(p); g.lookAt(look); s.add(g); chairs.push(g); return g; };
    C5.forEach((_, k) => chairAt(seatAt(k, TR + .9), new THREE.Vector3(0, 0, 0)));
    const HL = lab(ndHTML(hub), new THREE.Vector3(0, TH + 2.4, 0), 'nd big'); HL.a = 1;
    // the organisations' desks in a horseshoe, open towards the reader
    const thOf = k => (k - (n - 1) / 2) * (2.1 / Math.max(1, n - 1)), SPAN = Math.min(.42, 2.1 / Math.max(1, n - 1) * .84);
    const D = sats.map((nd, k) => { const th = thOf(k), c = col(nd.col || '#13a58a'), g = new THREE.Group(); s.add(g);
      const topG = new THREE.RingGeometry(RIN, ROUT, 24, 1, PI / 2 - th - SPAN / 2, SPAN); topG.rotateX(-PI / 2);
      const dt = new THREE.Mesh(topG, wal); dt.position.y = DH; dt.castShadow = dt.receiveShadow = true; g.add(dt);
      const front = new THREE.Mesh(new THREE.CylinderGeometry(RIN, RIN, DH, 24, 1, true, PI - th - SPAN / 2, SPAN), new THREE.MeshStandardMaterial({ color: c, roughness: .45, emissive: c, emissiveIntensity: .05, side: THREE.DoubleSide }));
      front.position.y = DH / 2; front.castShadow = true; g.add(front);
      const back = new THREE.Mesh(new THREE.CylinderGeometry(ROUT, ROUT, DH, 24, 1, true, PI - th - SPAN / 2, SPAN), new THREE.MeshStandardMaterial({ color: 0x3a2416, roughness: .6, side: THREE.DoubleSide })); back.position.y = DH / 2; g.add(back);
      const trim = new THREE.Mesh(new THREE.CylinderGeometry(RIN - .01, RIN - .01, .08, 24, 1, true, PI - th - SPAN / 2, SPAN), new THREE.MeshStandardMaterial({ color: 0xe9c46a, metalness: .8, roughness: .3, side: THREE.DoubleSide })); trim.position.y = DH - .06; g.add(trim);
      // the name plate on the desk, facing the region's table
      const pT = canvasTex(1024, 256, (q, w, h) => { q.fillStyle = '#fbf8f1'; q.fillRect(0, 0, w, h); q.fillStyle = nd.col || '#13a58a'; q.fillRect(0, 0, w, 22); q.fillStyle = '#1d2b36'; q.textAlign = 'center'; q.textBaseline = 'middle'; const t = `${nd.ic || ''} ${tx(nd.t)}`; fit(q, t, w - 60, 110, 800); q.fillText(t, w / 2, h / 2 + 10); });
      const pos = new THREE.Vector3(Math.sin(th) * (RIN + .45), DH + .32, -Math.cos(th) * (RIN + .45)), plate = new THREE.Mesh(new THREE.BoxGeometry(2.6, .62, .06), [mat('#ddd'), mat('#ddd'), mat('#ddd'), mat('#ddd'), new THREE.MeshStandardMaterial({ map: pT, roughness: .5 }), mat('#ddd')]);
      plate.position.copy(pos); plate.rotation.y = -th; plate.rotation.x = -.25; g.add(plate);
      // two chairs behind the desk
      const cs = [-1, 1].map(sd => { const a = th + sd * SPAN * .22, p = new THREE.Vector3(Math.sin(a) * (ROUT + .9), 0, -Math.cos(a) * (ROUT + .9)); const ch = new THREE.Group(); ch.position.copy(p); ch.lookAt(0, 0, 0); g.add(ch); chairs.push(ch); return ch; });
      // the light that runs along the floor from the region's table to the desk
      const dir = new THREE.Vector3(Math.sin(th), 0, -Math.cos(th)), len = RIN - TR - 1.2;
      const lineT = canvasTex(64, 256, (q, w, h) => { const gr = q.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = gr; q.fillRect(0, 0, w, h); });
      lineT.wrapT = THREE.RepeatWrapping; lineT.repeat.y = 3;
      const line = new THREE.Mesh(new THREE.PlaneGeometry(.35, len), new THREE.MeshBasicMaterial({ map: lineT, color: c, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
      line.rotation.x = -PI / 2; line.rotation.z = -th; line.position.copy(dir.clone().multiplyScalar(TR + .6 + len / 2)).setY(.03); s.add(line);
      const L = lab(ndHTML(nd), new THREE.Vector3(Math.sin(th) * (RIN + 1), DH + 2.4, -Math.cos(th) * (RIN + 1)), 'nd'); L.a = 0;
            g.position.y = -DH - .2; g.visible = false;
      return { nd, th, g, front, line, lineT, L, v: 0, on: false, cs }; });
    // one tag per group: the kind of body, as the step that brings the group in names it, on the floor in front of its desks
    const firstOf = id => sc.st.findIndex(st => (st.on || []).includes(id));
    const TAGS = sc.st.map((st, j) => { const grp = D.filter(q => firstOf(q.nd.id) === j); if (!grp.length) return null; const th = grp.reduce((a, q) => a + q.th, 0) / grp.length, r = RIN - 2.6;
      const L = lab(`<b>${esc(tx(st.t))}</b>`, new THREE.Vector3(Math.sin(th) * r, .4, -Math.cos(th) * r), 'nd'); L.a = 0; L.e.style.fontSize = '.82em'; return { L, grp }; });
    // the Aral fund's basin on its desk, and the five drops
    const ifas = D.find(d => d.nd.id === 'ifas') || D[D.length - 1];
    const basin = new THREE.Group(); basin.position.set(Math.sin(ifas.th) * (RIN + .95), DH, -Math.cos(ifas.th) * (RIN + .95)); ifas.g.add(basin);
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(.55, .45, .9, 32, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transparent: true, opacity: .25, side: THREE.DoubleSide })); glass.position.y = .45; basin.add(glass);
    const wtr = new THREE.Mesh(new THREE.CylinderGeometry(.5, .44, 1, 32), new THREE.MeshPhysicalMaterial({ color: 0x2f8fd0, roughness: .1, transparent: true, opacity: .85 })); wtr.scale.y = .01; wtr.position.y = .01; basin.add(wtr);
    const drops = C5.map(() => { const d = new THREE.Mesh(new THREE.SphereGeometry(.16, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0x3fa3e0, roughness: .05, clearcoat: 1 })); d.visible = false; s.add(d); return d; });
    // the leather chair (one of the two in the model), placed in every chair slot
    model('lchair').then(m0 => { const meshes = []; m0.traverse(o => { if (o.isMesh) meshes.push(o); }); m0.updateMatrixWorld(true);
      const pick = meshes.map(o => [o, new THREE.Box3().setFromObject(o)]).sort((a, b) => a[1].min.x - b[1].min.x); if (pick.length > 1) pick.slice(1).forEach(([o]) => o.visible = false);
      const bb = pick[0][1], k = 1.85 / (bb.max.y - bb.min.y), c = bb.getCenter(new THREE.Vector3());
      chairs.forEach(g => { const m = m0.clone(); m.traverse(o => { if (o.isMesh) o.castShadow = true; }); m.scale.setScalar(k); m.position.set(-c.x * k, -bb.min.y * k, -c.z * k); const w = new THREE.Group(); w.add(m); w.rotation.y = PI; g.add(w); }); }).catch(() => {});
    let job = 0, dropRun = 0;
    const firstStep = id => sc.st.findIndex(st => (st.on || []).includes(id));
    function go(i, dur = 1400) { const my = ++job, d = dur ? 1 : 0, on = onAt(sc, i), st = sc.st[i] || {}; let order = 0;
      paintScr(tx(st.t || ''), tx(st.d || ''), D.filter(q => on.has(q.nd.id)).map(q => q.nd.col || '#13a58a'));
      D.forEach(q => { const want = on.has(q.nd.id), fresh = want && !q.on; q.on = want; const v0 = q.v, fs = firstStep(q.nd.id);
        void fs; q.L.e.classList.toggle('on', fresh);
        if (want) q.g.visible = true;
        tween(d ? 1300 : 1, e => { if (my !== job) return; q.v = v0 + ((want ? 1 : 0) - v0) * e; q.g.position.y = (-DH - .2) * (1 - q.v); q.L.a = q.v; q.line.material.opacity = .75 * q.v; q.front.material.emissiveIntensity = fresh ? .35 * q.v : .08; },
          d && fresh ? 300 + (order++) * 500 : 0, () => { if (!want) q.g.visible = false; }); });
      TAGS.forEach((T, j) => { if (T) T.L.a = T.grp.some(q => on.has(q.nd.id)) ? 1 : 0; });
      drops.forEach(dr => dr.visible = false); wtr.scale.y = .01; wtr.position.y = .01;
      if (on.has(ifas.nd.id)) { if (d && !st.__seen) dropRun = performance.now() + 1800; else { dropRun = 0; wtr.scale.y = .8; wtr.position.y = .4; } }
      if (i === 0 || dur === 0) camAt(new THREE.Vector3(0, 13.5, 22), new THREE.Vector3(0, 1.2, -5), dur);
    }
    function tick(t) { D.forEach(q => { if (q.v > .01) q.lineT.offset.y = -t * .6; });
      if (dropRun) { const e = (performance.now() - dropRun) / 2600; if (e < 0) return; const tgt = basin.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 1.1, 0));
        drops.forEach((dr, k) => { const q = clamp(e - k * .12, 0, 1), from = seatAt(k, TR - .9).setY(TH + .3); dr.visible = q > 0 && q < 1; dr.position.lerpVectors(from, tgt, ease(q)); dr.position.y += Math.sin(q * PI) * 3; });
        const fillv = clamp((e - .6) / .9, 0, 1) * .8; wtr.scale.y = Math.max(.01, fillv); wtr.position.y = fillv / 2; if (e > 1.6) dropRun = 0; } }
    return schOut(s, go, tick, sc, { min: 8, far: 80, max: 50 });
  };
