/* Movement on the theory pictures (the owner, 2026-12-28: "add some kind of animation and movement, so students understand what is going on;
   students or the tutor can stop it; by default non-stop").
   A canvas lies over every theory picture (figure img[data-zoom]) and draws:
   - for a picture with a spec in MQPM.spec[key] (key = the file name without .webp): moving parts that show what the picture is about,
     in % of the picture's width (x) and height (y): gas molecules flying in their vessel, a gauge needle, a ball on its path, a pendulum,
     a graph drawn from its start, formula boxes lit one after another;
   - for a picture without one (the History photographs): the picture itself, slowly moved and zoomed (a "Ken Burns" pan), clipped to its frame.
   Every picture gets a round ⏸/▶ button; the choice is kept per picture while the page is open. Only pictures on screen are drawn.
   Values from the specs are numbers and colours; nothing here is markup from data. */
(function () {
  if (window.MQPM) return;
  var spec = {}, items = [], raf = 0, last = 0;
  var L = function () { var l = (document.documentElement.lang || 'uz').slice(0, 2); return l === 'ru' || l === 'en' ? l : 'uz'; };
  var T = { stop: { uz: "Harakatni to'xtatish", ru: 'Остановить движение', en: 'Stop the movement' },
            play: { uz: 'Harakatni davom ettirish', ru: 'Продолжить движение', en: 'Play the movement' } };
  var css = '.pmc{position:absolute;pointer-events:none;border-radius:10px}' +
    '.pmb{position:absolute;width:30px;height:30px;border-radius:50%;border:1px solid rgba(0,0,0,.18);background:rgba(255,255,255,.92);color:#333;' +
    'font:14px/28px system-ui,sans-serif;font-weight:700;text-align:center;cursor:pointer;padding:0;box-shadow:0 1px 5px rgba(0,0,0,.2);z-index:2;touch-action:manipulation}' +
    'figure[data-pm]>figcaption{padding-right:40px;min-height:34px}@media (pointer:coarse){figure[data-pm]>figcaption{padding-right:50px;min-height:44px}}' +
    '.pmb:hover,.pmb:focus-visible{background:#fff;outline:2px solid #2a7bd8}@media (pointer:coarse){.pmb{width:40px;height:40px;line-height:38px;font-size:18px}}';
  function addCss() { if (document.getElementById('pmcss')) return; var s = document.createElement('style'); s.id = 'pmcss'; s.textContent = css; document.head.appendChild(s); }
  function key(img) { var m = (img.getAttribute('src') || '').match(/([\w-]+)\.(webp|png|jpe?g)(\?|$)/); return m ? m[1] : ''; }
  // a little seeded random, so each picture moves the same way every time it opens
  function rnd(seed) { var s = 0; for (var i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function pathPt(p, u) {   // a point at fraction u (0..1) along a polyline, by length
    var segs = [], tot = 0, i;
    for (i = 1; i < p.length; i++) { var d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); segs.push(d); tot += d; }
    var want = u * tot;
    for (i = 0; i < segs.length; i++) { if (want <= segs[i] || i === segs.length - 1) { var f = segs[i] ? Math.min(1, want / segs[i]) : 0;
      return [p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } want -= segs[i]; }
    return [p[0][0], p[0][1], 0];
  }
  function smooth(p, n) {   // Catmull-Rom through the points, n steps per piece
    if (p.length < 3) return p; var out = [], i, k;
    for (i = 0; i < p.length - 1; i++) { var p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
      for (k = 0; k < n; k++) { var t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map(function (j) { return .5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3); })); } }
    out.push(p[p.length - 1]); return out;
  }
  function ball(g, x, y, r, c) {
    var gr = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
    gr.addColorStop(0, '#fff'); gr.addColorStop(.28, c); gr.addColorStop(1, shade(c));
    g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fillStyle = gr; g.fill();
  }
  function shade(c) { var m = c.match(/^#(\w\w)(\w\w)(\w\w)$/); if (!m) return c; return 'rgb(' + [1, 2, 3].map(function (i) { return Math.round(parseInt(m[i], 16) * .45); }).join(',') + ')'; }
  function arrowHead(g, x, y, a, s, c) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.lineTo(-s, -s * .55); g.lineTo(-s, s * .55); g.closePath(); g.fillStyle = c; g.fill(); g.restore(); }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

  // the parts a spec is made of; each gets (g, it, part, t seconds, W, H, X(x%), Y(y%))
  var DRAW = {
    gas: function (g, it, o, t, W, H, X, Y, dt) {   // molecules flying and bouncing inside a box [x, y, w, h]
      var r = o.r, x0 = X(r[0]), y0 = Y(r[1]), x1 = X(r[0] + r[2]), y1 = Y(r[1] + r[3]), sz = (o.sz || .9) * W / 100;
      if (!o._m) { var R = rnd(it.key + r.join()), cols = o.c || ['#2f6fdc']; o._m = [];
        for (var i = 0; i < (o.n || 10); i++) { var a = R() * 6.2832; o._m.push({ x: R(), y: R(), vx: Math.cos(a), vy: Math.sin(a), c: cols[i % cols.length] }); } }
      var bw = Math.max(1, x1 - x0 - 2 * sz), bh = Math.max(1, y1 - y0 - 2 * sz), sp = (o.sp || 1) * 14 * W / 100 * dt;   // o.sp 1 = 14 % of the width a second
      g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip();
      o._m.forEach(function (m) { m.x += m.vx * sp / bw; m.y += m.vy * sp / bh;
        if (m.x < 0) { m.x = -m.x; m.vx = -m.vx; } if (m.x > 1) { m.x = 2 - m.x; m.vx = -m.vx; }
        if (m.y < 0) { m.y = -m.y; m.vy = -m.vy; } if (m.y > 1) { m.y = 2 - m.y; m.vy = -m.vy; }
        ball(g, x0 + sz + m.x * bw, y0 + sz + m.y * bh, sz, m.c); });
      g.restore();
    },
    needle: function (g, it, o, t, W, H, X, Y) {   // a gauge needle swinging between a0 and a1 degrees (0 = up, clockwise)
      var a = (o.a0 + (o.a1 - o.a0) * (.5 - .5 * Math.cos(t * 6.2832 / (o.t || 3)))) * Math.PI / 180, x = X(o.p[0]), y = Y(o.p[1]), l = o.l * W / 100;
      g.save(); g.lineCap = 'round'; g.strokeStyle = o.c || '#c0262d'; g.lineWidth = Math.max(1.5, W / 420);
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(a) * l, y - Math.cos(a) * l); g.stroke();
      g.beginPath(); g.arc(x, y, Math.max(2, W / 300), 0, 6.2832); g.fillStyle = '#333'; g.fill(); g.restore();
    },
    move: function (g, it, o, t, W, H, X, Y) {   // a ball, block or arrow going along a path (loop, there and back, or swinging)
      var per = o.t || 3, ph = ((t + (o.d || 0)) % per) / per, u;
      if (o.win) { if (o.hide && (ph < o.win[0] || ph > o.win[1])) return; ph = Math.max(0, Math.min(1, (ph - o.win[0]) / (o.win[1] - o.win[0]))); }   // moving only in part of the cycle
      u = o.mode === 'bounce' ? (ph < .5 ? ph * 2 : 2 - ph * 2) : o.mode === 'sine' ? .5 - .5 * Math.cos(ph * 6.2832) : ph;
      if (o.ease === 'acc') u = u * u; if (o.ease === 'dec') u = 1 - (1 - u) * (1 - u);
      var P = o.p.map(function (q) { return [X(q[0]), Y(q[1])]; }), q = pathPt(P, u), s = (o.sz || 1.2) * W / 100;
      var fade = o.mode === 'bounce' || o.mode === 'sine' || o.win ? 1 : Math.min(1, ph * 12, (1 - ph) * 12);
      g.save(); g.globalAlpha = fade;
      if (o.from) { g.strokeStyle = o.fc || '#555'; g.lineWidth = Math.max(1.5, W / 330); g.beginPath(); g.moveTo(X(o.from[0]), Y(o.from[1])); g.lineTo(q[0], q[1]); g.stroke(); }
      if (o.hang) o.hang.forEach(function (h) { g.strokeStyle = '#333'; g.lineWidth = Math.max(1.2, W / 420); g.beginPath(); g.moveTo(X(h[0]), Y(h[1])); g.lineTo(q[0] + h[2] * W / 100, q[1] - s * (o.h || 1)); g.stroke(); });
      if (o.trail) { g.strokeStyle = o.c || '#e8542a'; g.globalAlpha = .35 * fade; g.lineWidth = Math.max(2, W / 260); g.setLineDash([W / 120, W / 160]);
        g.beginPath(); var k, steps = 30; for (k = 0; k <= steps; k++) { var pp = pathPt(P, u * k / steps); k ? g.lineTo(pp[0], pp[1]) : g.moveTo(pp[0], pp[1]); } g.stroke(); g.setLineDash([]); g.globalAlpha = fade; }
      if (o.shape === 'arrow') { g.strokeStyle = o.c || '#e8542a'; g.lineWidth = Math.max(2, W / 240); g.beginPath(); g.moveTo(q[0] - Math.cos(q[2]) * s * 2.2, q[1] - Math.sin(q[2]) * s * 2.2); g.lineTo(q[0], q[1]); g.stroke(); arrowHead(g, q[0] + Math.cos(q[2]) * s * .6, q[1] + Math.sin(q[2]) * s * .6, q[2], s * 1.1, o.c || '#e8542a'); }
      else if (o.shape === 'box') { g.translate(q[0], q[1]); g.rotate(o.rot ? q[2] : 0); rr(g, -s * (o.w || 1.6), -s * (o.h || 1), s * 2 * (o.w || 1.6), s * 2 * (o.h || 1), s * .25);
        g.fillStyle = o.c || '#4b8de0'; g.fill(); g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 1; g.stroke(); }
      else ball(g, q[0], q[1], s, o.c || '#e8542a');
      g.restore();
    },
    pend: function (g, it, o, t, W, H, X, Y) {   // a pendulum: pivot p, length l (% of width), amplitude amp degrees
      var a = (o.amp || 20) * Math.PI / 180 * Math.sin(t * 6.2832 / (o.t || 2.4)), x = X(o.p[0]), y = Y(o.p[1]), l = o.l * W / 100, bx = x + Math.sin(a) * l, by = y + Math.cos(a) * l;
      g.save(); g.strokeStyle = '#555'; g.lineWidth = Math.max(1.2, W / 500); g.beginPath(); g.moveTo(x, y); g.lineTo(bx, by); g.stroke(); g.restore();
      if (o.shape === 'box') { var s = (o.sz || 2) * W / 100; g.save(); g.translate(bx, by); g.rotate(-a); rr(g, -s * 1.4, -s * .2, s * 2.8, s * 1.6, s * .2); g.fillStyle = o.c || '#e9c13c'; g.fill(); g.strokeStyle = '#555'; g.stroke(); g.restore(); }
      else ball(g, bx, by, (o.sz || 1.4) * W / 100, o.c || '#d33');
    },
    orbit: function (g, it, o, t, W, H, X, Y) {   // a point going round an ellipse (centre, radii in % of width/height), with a fading trail
      var dir = o.dir || 1, a0 = (o.a || 0) * Math.PI / 180, w = t * 6.2832 / (o.t || 4) * dir, k;
      if (o.range) { var ra = o.range; w = (ra[0] + (ra[1] - ra[0]) * (.5 - .5 * Math.cos(t * 6.2832 / (o.t || 4)))) * Math.PI / 180 - a0; dir = ra[1] > ra[0] ? 1 : -1; }   // to and fro between two angles
      if (o.acc) { var cyc = o.cyc || 8, tau = t % cyc, w0 = 6.2832 / (o.t || 4); w = dir * (w0 * tau + .5 * o.acc * w0 / cyc * tau * tau); }   // speeding up (acc > 0) or slowing down, again each cycle
      var at = function (a) { return [X(o.c[0]) + Math.cos(a + a0) * o.rx * W / 100, Y(o.c[1]) + Math.sin(a + a0) * o.ry * W / 100]; };
      g.save(); g.lineCap = 'round';
      for (k = 0; k < 16; k++) { var p1 = at(w - dir * k * .07), p2 = at(w - dir * (k + 1) * .07); g.strokeStyle = o.col || '#e8542a'; g.globalAlpha = .5 * (1 - k / 16);
        g.lineWidth = Math.max(2, W / 200); g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.stroke(); }
      g.globalAlpha = 1; var p = at(w); ball(g, p[0], p[1], (o.sz || 1.1) * W / 100, o.col || '#e8542a');
      if (o.from) { g.strokeStyle = o.col || '#e8542a'; g.lineWidth = Math.max(2, W / 260); g.beginPath(); g.moveTo(X(o.from[0]), Y(o.from[1])); g.lineTo(p[0], p[1]); g.stroke(); }
      if (o.ray) { g.strokeStyle = o.col || '#e8542a'; g.lineWidth = Math.max(1.5, W / 320); g.globalAlpha = .8; g.beginPath(); g.moveTo(X(o.c[0]), Y(o.c[1])); g.lineTo(p[0], p[1]); g.stroke(); }
      g.restore();
    },
    trace: function (g, it, o, t, W, H, X, Y) {   // a line drawn from its start (a graph or a path), held, then drawn again
      var per = o.t || 4, ph = ((t + (o.d || 0)) % per) / per, u = Math.min(1, ph / .7), al = ph < .9 ? 1 : (1 - ph) * 10;
      var P = (o.smooth ? smooth(o.p, 12) : o.p).map(function (q) { return [X(q[0]), Y(q[1])]; });
      g.save(); g.globalAlpha = al; g.strokeStyle = o.c || '#e8542a'; g.lineWidth = (o.w || 1) * Math.max(2.5, W / 220); g.lineCap = g.lineJoin = 'round';
      g.beginPath(); var k, steps = Math.max(2, P.length * 4), last; for (k = 0; k <= steps; k++) { last = pathPt(P, u * k / steps); k ? g.lineTo(last[0], last[1]) : g.moveTo(last[0], last[1]); } g.stroke();
      if (o.head) arrowHead(g, last[0], last[1], last[2], Math.max(7, W / 70), o.c || '#e8542a'); else ball(g, last[0], last[1], Math.max(3, W / 160), o.c || '#e8542a');
      g.restore();
    },
    pulse: function (g, it, o, t, W, H, X, Y) {   // a box lit in turn: the cycle is T seconds, this box is lit from d to d + l
      var per = o.T || 6, ph = (t % per) - (o.d || 0), len = o.l || 1.6; if (ph < 0 || ph > len) return;
      var k = Math.sin(ph / len * Math.PI), r = o.r, x = X(r[0]), y = Y(r[1]), w = X(r[0] + r[2]) - x, h = Y(r[1] + r[3]) - y;
      g.save(); g.globalAlpha = .9 * k; g.strokeStyle = o.c || '#ff9c1a'; g.lineWidth = Math.max(2.5, W / 200); g.shadowColor = o.c || '#ff9c1a'; g.shadowBlur = W / 50;
      rr(g, x, y, w, h, Math.min(w, h) * .18); g.stroke(); g.globalAlpha = .12 * k; g.fillStyle = o.c || '#ff9c1a'; g.fill(); g.restore();
    },
    flow: function (g, it, o, t, W, H, X, Y) {   // chevrons marching along a path (a force, a flow, the way something moves)
      var P = o.p.map(function (q) { return [X(q[0]), Y(q[1])]; }), n = o.n || 4, s = Math.max(6, (o.sz || 1) * W / 90), k;
      for (k = 0; k < n; k++) { var u = ((t / (o.t || 2)) + k / n) % 1, q = pathPt(P, u); g.save(); g.globalAlpha = Math.sin(u * Math.PI);
        g.translate(q[0], q[1]); g.rotate(q[2]); g.strokeStyle = o.c || '#e8542a'; g.lineWidth = Math.max(2, W / 260); g.lineCap = 'round';
        g.beginPath(); g.moveTo(-s * .5, -s * .5); g.lineTo(0, 0); g.lineTo(-s * .5, s * .5); g.stroke(); g.restore(); }
    },
    spring: function (g, it, o, t, W, H, X, Y) {   // a spring from a fixed end a to an end that moves along the line a→b, with a block on it
      var u = .5 - .5 * Math.cos(t * 6.2832 / (o.t || 2)), ax = X(o.a[0]), ay = Y(o.a[1]), bx = X(o.b[0]), by = Y(o.b[1]), L0 = o.l0 || .55, f = L0 + (1 - L0) * u;
      var ex = ax + (bx - ax) * f, ey = ay + (by - ay) * f, len = Math.hypot(ex - ax, ey - ay), ang = Math.atan2(ey - ay, ex - ax), n = o.n || 10, amp = (o.amp || 1.2) * W / 100, k;
      g.save(); g.translate(ax, ay); g.rotate(ang); g.strokeStyle = o.c || '#555'; g.lineWidth = Math.max(1.5, W / 380); g.beginPath(); g.moveTo(0, 0);
      for (k = 1; k < 2 * n; k++) g.lineTo(len * k / (2 * n), k % 2 ? -amp : amp); g.lineTo(len, 0); g.stroke();
      if (o.box) { var s = o.box * W / 100; rr(g, len, -s * .7, s * 1.6, s * 1.4, s * .2); g.fillStyle = o.bc || '#4b8de0'; g.fill(); g.strokeStyle = 'rgba(0,0,0,.45)'; g.stroke(); }
      g.restore();
    },
    heat: function (g, it, o, t, W, H, X, Y) {   // wavy lines rising from a box (heat, steam)
      var r = o.r, n = o.n || 4, k, j;
      g.save(); g.strokeStyle = o.c || 'rgba(255,120,40,.8)'; g.lineWidth = Math.max(1.5, W / 330); g.lineCap = 'round';
      for (k = 0; k < n; k++) { var u = ((t / (o.t || 2.5)) + k / n) % 1, x = X(r[0] + r[2] * (k + .5) / n), y0 = Y(r[1] + r[3]), y1 = Y(r[1]);
        g.globalAlpha = Math.sin(u * Math.PI) * .85; g.beginPath();
        for (j = 0; j <= 12; j++) { var v = j / 12, yy = y0 + (y1 - y0) * (u * .6 + v * .4); var xx = x + Math.sin(v * 6 + t * 4 + k) * W / 160; j ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
      g.restore();
    },
    walk: function (g, it, o, t, W, H, X, Y, dt) {   // Brownian motion: a grain pushed at random, its path fading behind it, inside a box
      var r = o.r; if (!o._w) { o._R = rnd(it.key + 'w' + r.join()); o._w = { x: .5, y: .5, vx: 0, vy: 0, tr: [] }; }
      var w = o._w, R = o._R, k; for (k = 0; k < 2; k++) { w.vx = w.vx * .9 + (R() - .5) * .9; w.vy = w.vy * .9 + (R() - .5) * .9; }
      w.x += w.vx * dt * .06 * (o.sp || 1); w.y += w.vy * dt * .06 * (o.sp || 1) * r[2] / r[3] * W / H;
      if (w.x < .05 || w.x > .95) { w.vx = -w.vx; w.x = Math.max(.05, Math.min(.95, w.x)); } if (w.y < .05 || w.y > .95) { w.vy = -w.vy; w.y = Math.max(.05, Math.min(.95, w.y)); }
      var px = X(r[0] + r[2] * w.x), py = Y(r[1] + r[3] * w.y); w.tr.push([px / W, py / H]); if (w.tr.length > 140) w.tr.shift();
      g.save(); g.lineCap = g.lineJoin = 'round'; g.lineWidth = Math.max(1.5, W / 330);
      for (k = 1; k < w.tr.length; k++) { g.globalAlpha = k / w.tr.length * .8; g.strokeStyle = o.c || '#b5651d'; g.beginPath(); g.moveTo(w.tr[k - 1][0] * W, w.tr[k - 1][1] * H); g.lineTo(w.tr[k][0] * W, w.tr[k][1] * H); g.stroke(); }
      g.restore(); ball(g, px, py, (o.sz || 1) * W / 100, o.c || '#b5651d');
    },
    cover: function (g, it, o, t, W, H, X, Y) {   // a printed still body hidden under the background colour, so only its moving copy is seen
      g.save(); g.fillStyle = o.c; (o.o || []).forEach(function (c) { g.beginPath(); g.arc(X(c[0]), Y(c[1]), c[2] * W / 100, 0, 6.2832); g.fill(); }); g.restore();
    },
    poly: function (g, it, o, t, W, H, X, Y) {   // a shape changing between two outlines a and b (a bar stretched, a block sheared)
      var u = .5 - .5 * Math.cos(t * 6.2832 / (o.t || 4)), k;
      g.save(); g.beginPath(); for (k = 0; k < o.a.length; k++) { var x = X(o.a[k][0] + (o.b[k][0] - o.a[k][0]) * u), y = Y(o.a[k][1] + (o.b[k][1] - o.a[k][1]) * u); k ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.closePath(); g.fillStyle = o.fill || 'rgba(42,123,216,.28)'; g.fill(); g.strokeStyle = o.c || '#1f5fbf'; g.lineWidth = Math.max(2, W / 260); g.stroke(); g.restore();
    },
    col: function (g, it, o, t, W, H, X, Y) {   // a thermometer's column (or any bar) rising and falling between lo and hi of its box
      var u = (o.lo || .2) + ((o.hi || .9) - (o.lo || .2)) * (.5 - .5 * Math.cos(t * 6.2832 / (o.t || 6))), r = o.r, x = X(r[0]), w = X(r[0] + r[2]) - x, y1 = Y(r[1] + r[3]), h = (Y(r[1] + r[3]) - Y(r[1])) * u;
      g.save(); if (o.bg) { rr(g, x - 1, Y(r[1]), w + 2, y1 - Y(r[1]), w / 2); g.fillStyle = o.bg; g.fill(); }   // the printed column hidden under the tube's colour
      rr(g, x, y1 - h, w, h, w / 2); g.fillStyle = o.c || '#e0262b'; g.fill(); g.restore();
    },
    spin: function (g, it, o, t, W, H, X, Y) {   // a curved arrow turning round a centre (rotation)
      var a = t * 6.2832 / (o.t || 3) * (o.dir || 1), x = X(o.c[0]), y = Y(o.c[1]), r = o.r * W / 100;
      g.save(); g.strokeStyle = o.col || '#e8542a'; g.lineWidth = Math.max(2, W / 230); g.lineCap = 'round';
      g.beginPath(); g.ellipse(x, y, r, r * (o.flat || 1), 0, a, a + 4.2 * (o.dir || 1), (o.dir || 1) < 0); g.stroke();
      var e = a + 4.2 * (o.dir || 1); arrowHead(g, x + Math.cos(e) * r, y + Math.sin(e) * r * (o.flat || 1), e + (o.dir || 1) * Math.PI / 2, Math.max(7, W / 80), o.col || '#e8542a');
      g.restore();
    }
  };

  function kenBurns(g, it, t, W, H) {   // the picture itself, panned and zoomed slowly inside its frame
    var im = it.img; if (!im.complete || !im.naturalWidth) return;
    var R = rnd(it.key), per = 18 + R() * 6, ph = (t % per) / per, u = .5 - .5 * Math.cos(ph * 6.2832), z = 1 + .09 * u;
    var nw = im.naturalWidth, nh = im.naturalHeight, sw = nw / z, sh = nh / z, ax = R(), ay = R();
    g.drawImage(im, (nw - sw) * (ax * .8 + .1), (nh - sh) * (ay * .8 + .1), sw, sh, 0, 0, W, H);
  }

  function frame(now) {
    raf = 0; var dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now; var any = false;
    items = items.filter(function (it) { return it.cv.isConnected; });
    items.forEach(function (it) {
      if (!it.on || !it.vis) return; any = true; it.t += dt;
      var cv = it.cv, W = cv.width, H = cv.height, g = it.g; if (!W || !H) return;
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
      if (!it.parts) { kenBurns(g, it, it.t, W, H); return; }
      var X = function (x) { return x * W / 100; }, Y = function (y) { return y * H / 100; };
      it.parts.forEach(function (o) { var f = DRAW[o.k]; if (f) f(g, it, o, it.t, W, H, X, Y, dt); });
    });
    if (any) raf = requestAnimationFrame(frame); else last = 0;
  }
  function kick() { if (!raf && !document.hidden) raf = requestAnimationFrame(frame); }

  function place(it) {   // the canvas and the button sit exactly over the picture
    var im = it.img, fg = it.fg, cv = it.cv; if (!im.offsetWidth) return;
    var x = im.offsetLeft, y = im.offsetTop, w = im.offsetWidth, h = im.offsetHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.style.left = x + 'px'; cv.style.top = y + 'px'; cv.style.width = w + 'px'; cv.style.height = h + 'px';
    var cw = Math.round(w * dpr), ch = Math.round(h * dpr); if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
    var cap = fg.querySelector('figcaption'), bw = it.btn.offsetWidth || 30;   // on the caption line under the picture, so it hides nothing in it
    it.btn.style.left = (x + w - bw - 2) + 'px'; it.btn.style.top = (cap ? y + h + 3 : y + 6) + 'px';
  }
  function setOn(it, on) {
    it.on = on; it.btn.textContent = on ? '⏸' : '▶'; var l = L(); it.btn.title = it.btn.ariaLabel = (on ? T.stop : T.play)[l];
    it.btn.setAttribute('aria-pressed', on ? 'false' : 'true'); it.fg.setAttribute('data-pm', on ? 'on' : 'off');
    if (!on && !it.parts) it.g.clearRect(0, 0, it.cv.width, it.cv.height);   // a stopped photo shows the picture itself again
    if (on) kick();
  }
  var stopped = {};   // the pictures stopped by the reader on this page, by key
  var io = window.IntersectionObserver ? new IntersectionObserver(function (es) { es.forEach(function (e) { var it = e.target._pm; if (it) { it.vis = e.isIntersecting; if (it.vis) { place(it); kick(); } } }); }, { rootMargin: '80px' }) : null;
  var ro = window.ResizeObserver ? new ResizeObserver(function (es) { es.forEach(function (e) { var it = e.target._pm; if (it) place(it); }); }) : null;

  function attach(im) {
    var fg = im.closest('figure'); if (!fg || im._pm) return;
    var k = key(im), parts = spec[k] ? JSON.parse(JSON.stringify(spec[k])) : null;
    if (getComputedStyle(fg).position === 'static') fg.style.position = 'relative';
    var cv = document.createElement('canvas'); cv.className = 'pmc'; cv.setAttribute('aria-hidden', 'true');
    var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'pmb';
    im.insertAdjacentElement('afterend', cv); cv.insertAdjacentElement('afterend', bt);
    var it = { img: im, fg: fg, cv: cv, btn: bt, g: cv.getContext('2d'), key: k, parts: parts, t: 0, on: true, vis: !io };
    im._pm = it; items.push(it);
    bt.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); setOn(it, !it.on); if (it.on) delete stopped[k]; else stopped[k] = 1; });
    setOn(it, !stopped[k]);
    var go = function () { place(it); kick(); }; if (im.complete) go(); else im.addEventListener('load', go, { once: true });
    if (io) io.observe(im); if (ro) ro.observe(im);
  }
  function scan(root) { (root || document).querySelectorAll('figure img[data-zoom]').forEach(attach); }

  window.MQPM = { add: function (s) { for (var k in s) spec[k] = s[k];   // a spec that arrives after its picture was found still applies
      items.forEach(function (it) { if (!it.parts && spec[it.key]) { it.parts = JSON.parse(JSON.stringify(spec[it.key])); it.t = 0; } }); kick(); }, spec: spec, scan: scan, items: function () { return items; },
    stopAll: function () { items.forEach(function (it) { setOn(it, false); stopped[it.key] = 1; }); } };
  function start() { addCss(); scan(); new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length) { scan(); break; } })
    .observe(document.body, { childList: true, subtree: true }); }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) kick(); });
  window.addEventListener('resize', function () { items.forEach(place); });
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
