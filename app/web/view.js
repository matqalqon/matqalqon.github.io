// The clearest view of a crowded step, on every 3D page with HTML labels (owner 2026-12-29, Jira MAT-17: "it starts becoming
// messy … teach our app to understand that and change the camera view, so the class will be visible from above").
// MQVIEW.best({ cam, ctl, labels, els, box }) measures the labels as the reader sees them (two that cover each other, a label
// that leaves the picture, a label that disappears), then tries the camera higher (up to a view from above) and turned a little
// to either side, at the same distance (the reader's zoom is kept). It returns the camera position of the clearest view, or
// null when the current one is already the clearest. The page then moves the camera there smoothly.
(function () {
  if (window.MQVIEW) return;
  function measure(els, box) {
    const B = box.getBoundingClientRect(), R = [];
    for (const e of els()) {
      if (!e.isConnected || e.style.display === 'none' || +(e.style.opacity || 1) < .5 || !e.textContent.trim()) continue;
      const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue; R.push(r);
    }
    let over = 0, out = 0;
    for (let i = 0; i < R.length; i++) {
      const a = R[i]; if (a.left < B.left - 2 || a.right > B.right + 2 || a.top < B.top - 2 || a.bottom > B.bottom + 2) out++;
      for (let j = i + 1; j < R.length; j++) { const c = R[j]; const w = Math.min(a.right, c.right) - Math.max(a.left, c.left), h = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top); if (w > 4 && h > 4) over++; }
    }
    return { n: R.length, over, out };
  }
  const score = (m, base) => m.over * 4 + m.out * 1.5 + Math.max(0, base.n - m.n) * 3;
  // the last word on labels, after the page has placed them: a label kept inside the picture, and one that still covers another
  // moves a little up or down to a free place, or, with no free place, is hidden. list: [{ e, fixed }] most important first;
  // a fixed one (a label at the end of a leader line) stays put and only counts as taken room. Moves use top/left, so the
  // page's own transform and translate stay as they are.
  function declutter(list, box) {
    const B = box.getBoundingClientRect(), acc = [], hit = (a, c) => Math.min(a.r, c.r) - Math.max(a.l, c.l) > 3 && Math.min(a.b, c.b) - Math.max(a.t, c.t) > 3;
    const items = [];
    for (const it of list) { const e = it.e; if (!e.isConnected || e.style.display === 'none' || +(e.style.opacity || 1) < .05) continue;
      const r = e.getBoundingClientRect(); if (!r.width) continue; const ox = parseFloat(e.style.left) || 0, oy = parseFloat(e.style.top) || 0;
      items.push({ e, fixed: it.fixed, r: { l: r.left - ox, r: r.right - ox, t: r.top - oy, b: r.bottom - oy } }); }
    items.sort((a, b) => (b.fixed ? 1 : 0) - (a.fixed ? 1 : 0));   // the fixed ones first: the others make room for them
    for (const { e, fixed, r } of items) {
      let dx = 0, dy = 0;
      if (!fixed) { if (r.r > B.right - 4) dx = B.right - 4 - r.r; if (r.l + dx < B.left + 4) dx = B.left + 4 - r.l; if (r.b > B.bottom - 4) dy = B.bottom - 4 - r.b; if (r.t + dy < B.top + 4) dy = B.top + 4 - r.t; }
      const h = r.b - r.t + 4, at = (x, y) => ({ l: r.l + x, r: r.r + x, t: r.t + y, b: r.b + y });
      let q = at(dx, dy);
      if (acc.some(a => hit(a, q))) {
        let ok = null; if (!fixed) for (const s of [-h, h, -2 * h, 2 * h]) { const c = at(dx, dy + s); if (c.t >= B.top + 2 && c.b <= B.bottom - 2 && !acc.some(a => hit(a, c))) { ok = c; dy += s; break; } }
        if (!ok) { e.style.transition = 'none'; e.style.opacity = 0; continue; }
        q = ok; }
      const L = dx ? dx.toFixed(0) + 'px' : '', T = dy ? dy.toFixed(0) + 'px' : '';
      if (e.style.left !== L) e.style.left = L; if (e.style.top !== T) e.style.top = T;
      acc.push(q);
    }
  }
  window.MQVIEW = {
    measure, declutter,
    best(o) {
      const { cam, ctl, labels, els, box } = o, THREE = o.THREE;
      if (!cam || !ctl || !box || !box.isConnected) return null;
      const t = ctl.target, p0 = cam.position.clone(), q0 = cam.quaternion.clone();
      labels(); const base = measure(els, box), s0 = score(base, base);
      if (!s0) return null;
      const off = p0.clone().sub(t), r = off.length(); if (r < 1e-6) return null;
      const phi = Math.acos(Math.max(-1, Math.min(1, off.y / r))), th = Math.atan2(off.x, off.z);
      const pMin = Math.max(.08, ctl.minPolarAngle || 0), pMax = Math.min(Math.PI - .08, ctl.maxPolarAngle == null ? Math.PI : ctl.maxPolarAngle);
      const aMin = ctl.minAzimuthAngle, aMax = ctl.maxAzimuthAngle;
      let best = null;
      for (const dp of [0, .18, .36, .55, .75]) for (const da of [0, -.3, .3]) {
        if (!dp && !da) continue;
        let P = Math.max(pMin, Math.min(pMax, phi - dp)), A = th + da;
        if (Number.isFinite(aMin) && Number.isFinite(aMax)) A = Math.max(aMin, Math.min(aMax, A));
        const pen = dp * 1.1 + Math.abs(da) * 2; if (best && pen >= best.tot) continue;
        cam.position.set(t.x + r * Math.sin(P) * Math.sin(A), t.y + r * Math.cos(P), t.z + r * Math.sin(P) * Math.cos(A));
        cam.lookAt(t); cam.updateMatrixWorld(); labels();
        const m = measure(els, box), tot = score(m, base) + pen;
        if (!best || tot < best.tot) best = { tot, p: cam.position.clone(), m };
      }
      cam.position.copy(p0); cam.quaternion.copy(q0); cam.updateMatrixWorld(); labels();
      const res = best && best.tot < s0 - .5 ? best.p : null;
      MQVIEW.last = { base, s0, best: best && { tot: best.tot, ...best.m }, moved: !!res };
      return res;
    },
    last: null
  };
})();
