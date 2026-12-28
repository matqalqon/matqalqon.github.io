// The full-screen picture viewer of the theory slides (History, Physics; owner, 2026-12-28: "I can't zoom in with the mouse and with
// Ctrl zoom in and out, and the same on the touch screen"). MQZOOM.open(src, caption) shows a picture over the page:
//   mouse wheel, Ctrl + wheel, a touchpad pinch, Ctrl + "+"/"-"/"0" and the + / − / 1:1 buttons zoom (towards the pointer);
//   two fingers pinch-zoom and move it on a touch board; a drag (mouse, pen or one finger) moves a zoomed picture;
//   a double-click or double-tap zooms in to 2.5x there, or back; Esc, ✕ or a tap beside the picture closes it.
// Ctrl + wheel and Ctrl + "+" zoom the picture, not the page, while the viewer is open.
(function () {
  var T = {
    zin: { uz: 'Kattalashtirish', ru: 'Увеличить', en: 'Zoom in' }, zout: { uz: 'Kichiklashtirish', ru: 'Уменьшить', en: 'Zoom out' },
    fit: { uz: 'Butun rasm', ru: 'Весь рисунок', en: 'Whole picture' }, close: { uz: 'Yopish', ru: 'Закрыть', en: 'Close' },
    hint: { uz: 'G\'ildirak yoki ikki barmoq bilan kattalashtiring, sudrab suring', ru: 'Колесом или двумя пальцами увеличьте, перетаскивайте', en: 'Wheel or two fingers to zoom, drag to move' }
  };
  function tx(k) { var l = (document.documentElement.lang || 'uz').slice(0, 2); return (T[k][l] || T[k].uz); }
  var css = '#zoomV{position:fixed;inset:0;z-index:9999;background:rgba(20,14,6,.9);overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;cursor:zoom-out}' +
    '#zoomV .zw{position:absolute;inset:0 0 54px 0;display:flex;align-items:center;justify-content:center}' +
    '#zoomV img{max-width:96vw;max-height:calc(100vh - 90px);object-fit:contain;border-radius:8px;background:#fff;transform-origin:0 0;cursor:grab;will-change:transform;-webkit-user-drag:none}' +
    '#zoomV.drag img{cursor:grabbing}#zoomV p{position:absolute;left:0;right:0;bottom:12px;color:#f3e6cf;margin:0;font-size:14px;text-align:center;padding:0 180px;pointer-events:none}' +
    '#zoomV .zb{position:absolute;right:14px;bottom:10px;display:flex;gap:6px}#zoomV .zb button{min-width:42px;height:38px;border-radius:10px;border:0;background:rgba(255,255,255,.92);color:#2a2116;font:600 17px system-ui,sans-serif;cursor:pointer;padding:0 10px}' +
    '#zoomV .zb button:hover{background:#fff}#zoomV .zk{position:absolute;left:14px;bottom:18px;color:#cdbb9c;font-size:12px;pointer-events:none}' +
    '@media (max-width:700px){#zoomV p{padding:0 12px;bottom:58px}#zoomV .zk{display:none}#zoomV .zw{inset:0 0 100px 0}}';
  var V = null;
  function close() { if (!V) return; V.el.remove(); removeEventListener('keydown', key, true); V = null; }
  function apply() { V.img.style.transform = 'translate(' + V.x + 'px,' + V.y + 'px) scale(' + V.s + ')'; V.el.querySelector('.zf').textContent = Math.round(V.s * 100) + '%'; }
  // zoom by factor f around the screen point (cx, cy): the point under it stays where it is
  function zoomAt(f, cx, cy) {
    var s = Math.max(1, Math.min(8, V.s * f)); f = s / V.s; if (f === 1) return;
    var r = V.img.getBoundingClientRect(), ox = r.left - V.x, oy = r.top - V.y;   // where the untransformed picture sits
    var px = cx - ox, py = cy - oy; V.x = px - (px - V.x) * f; V.y = py - (py - V.y) * f; V.s = s; clampXY(); apply();
  }
  function centre() { var r = V.el.querySelector('.zw').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
  // a zoomed picture moves only as far as its edges reach the screen (a 40 px margin); smaller than the screen, it stays centred
  function clampXY() {
    if (V.s <= 1.0001) { V.s = 1; V.x = 0; V.y = 0; return; }
    var r = V.img.getBoundingClientRect(), ox = r.left - V.x, oy = r.top - V.y, w = V.img.offsetWidth, h = V.img.offsetHeight, W = innerWidth, H = innerHeight - 54, m = 40;
    var ax = function (o, len, S) { var L = len * V.s; return L <= S - 2 * m ? [(len - L) / 2, (len - L) / 2] : [S - m - o - L, m - o]; };
    var X = ax(ox, w, W), Y = ax(oy, h, H); V.x = Math.max(X[0], Math.min(X[1], V.x)); V.y = Math.max(Y[0], Math.min(Y[1], V.y));
  }
  function key(e) {
    if (!V) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    var c = centre();
    if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '=')) { e.preventDefault(); zoomAt(1.25, c[0], c[1]); }
    else if ((e.ctrlKey || e.metaKey) && e.key === '-') { e.preventDefault(); zoomAt(.8, c[0], c[1]); }
    else if ((e.ctrlKey || e.metaKey) && e.key === '0') { e.preventDefault(); V.s = 1; clampXY(); apply(); }
    else if (e.key === '+' || e.key === '=') zoomAt(1.25, c[0], c[1]); else if (e.key === '-') zoomAt(.8, c[0], c[1]);
  }
  function open(src, cap) {
    close();
    if (!document.getElementById('zoomVcss')) { var st = document.createElement('style'); st.id = 'zoomVcss'; st.textContent = css; document.head.append(st); }
    var el = document.createElement('div'); el.id = 'zoomV'; el.setAttribute('role', 'dialog');
    var zw = document.createElement('div'); zw.className = 'zw'; var img = document.createElement('img'); img.src = src; img.alt = cap || ''; img.draggable = false; zw.append(img);
    var p = document.createElement('p'); p.textContent = cap || '';
    var zk = document.createElement('div'); zk.className = 'zk'; zk.textContent = tx('hint');
    var zb = document.createElement('div'); zb.className = 'zb';
    [['−', 'zout', function () { var c = centre(); zoomAt(.8, c[0], c[1]); }], ['100%', 'fit', function () { V.s = 1; clampXY(); apply(); }], ['+', 'zin', function () { var c = centre(); zoomAt(1.25, c[0], c[1]); }], ['✕', 'close', close]]
      .forEach(function (b) { var x = document.createElement('button'); x.type = 'button'; x.textContent = b[0]; x.title = tx(b[1]); x.setAttribute('aria-label', tx(b[1])); if (b[1] === 'fit') x.className = 'zf';
        x.addEventListener('click', function (e) { e.stopPropagation(); b[2](); }); zb.append(x); });
    el.append(zw, p, zk, zb); document.body.append(el);
    V = { el: el, img: img, s: 1, x: 0, y: 0, pts: {}, moved: 0, last: 0 }; apply();
    addEventListener('keydown', key, true);
    // the wheel (with or without Ctrl; a touchpad pinch comes as Ctrl + wheel) zooms the picture, never the page
    el.addEventListener('wheel', function (e) { e.preventDefault(); var k = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1;
      zoomAt(Math.exp(-e.deltaY * k * (e.ctrlKey ? .01 : .0022)), e.clientX, e.clientY); }, { passive: false });
    var g0 = null;   // a two-finger gesture: start distance, scale and midpoint
    el.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.zb')) return; V.pts[e.pointerId] = [e.clientX, e.clientY]; try { el.setPointerCapture(e.pointerId); } catch (_) {}
      var ids = Object.keys(V.pts); V.moved = 0; V.down = [e.clientX, e.clientY, V.x, V.y, e.target === img];
      if (ids.length === 2) { var a = V.pts[ids[0]], b = V.pts[ids[1]]; g0 = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, s: V.s, m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; V.moved = 99; }
      if (V.s > 1) el.classList.add('drag');
    });
    el.addEventListener('pointermove', function (e) {
      if (!V.pts[e.pointerId]) return; V.pts[e.pointerId] = [e.clientX, e.clientY]; var ids = Object.keys(V.pts);
      if (ids.length >= 2 && g0) { var a = V.pts[ids[0]], b = V.pts[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        V.x += m[0] - g0.m[0]; V.y += m[1] - g0.m[1]; g0.m = m; zoomAt(g0.s * d / g0.d / V.s, m[0], m[1]); clampXY(); apply(); return; }
      var dx = e.clientX - V.down[0], dy = e.clientY - V.down[1]; if (Math.abs(dx) + Math.abs(dy) > 6) V.moved = Math.max(V.moved, 1);
      if (V.s > 1 && V.moved) { V.x = V.down[2] + dx; V.y = V.down[3] + dy; clampXY(); apply(); }
    });
    var up = function (e) {
      if (!V || !V.pts[e.pointerId]) return; delete V.pts[e.pointerId]; var n = Object.keys(V.pts).length; if (n < 2) g0 = null;
      if (n) { var r = V.pts[Object.keys(V.pts)[0]]; V.down = [r[0], r[1], V.x, V.y, false]; return; }
      el.classList.remove('drag'); if (V.moved || e.type === 'pointercancel') return;
      var now = performance.now(), onImg = V.down[4];
      if (onImg && now - V.last < 330) { V.last = 0; if (V.s > 1) { V.s = 1; clampXY(); apply(); } else zoomAt(2.5, e.clientX, e.clientY); return; }   // double-tap
      V.last = now; if (!onImg) close();   // a tap beside the picture closes it
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('dblclick', function (e) { e.preventDefault(); });
    img.addEventListener('load', function () { if (V) { clampXY(); apply(); } });
  }
  window.MQZOOM = { open: open, close: close };
  // every page: a click on a picture marked data-zoom opens it
  document.addEventListener('click', function (e) { if (document.getElementById('zoomV')) return; var im = e.target.closest && e.target.closest('img[data-zoom]'); if (!im) return; e.preventDefault(); open(im.src, im.alt); });
})();
