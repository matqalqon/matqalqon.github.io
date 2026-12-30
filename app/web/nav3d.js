/* MQNAV: moving a 3D view without the mouse, the same on every page (owner, 2026-12-26: "it should move smoothly until the user
   stops pressing, not by some pixels; where there is no place to go down it goes under the surface; apply these navigation and
   buttons to all subjects and topics").
   MQNAV.add(controls, { floor, pad, keys }) registers a three.js OrbitControls:
   - the arrow keys move the view smoothly for as long as they are held (it speeds up over a quarter of a second);
   - on a phone screen, a small pad of four arrows sits in the view's corner (hold to keep moving); computers use the arrow keys;
   - with floor (a world height, or 'auto' with THREE and scene: the lowest surface under the view), the view never goes under it: the point looked at stays on or above it and the camera above it.
   keys: 'hover' (default) takes the arrows only while the pointer is over the view or it was clicked last, so pages whose arrows
   turn slides keep them elsewhere; 'always' takes them on the whole page. pad: false leaves the buttons out (a page with its own).
   The handle it returns has hold(dx, dy) and release(), for a page's own buttons. Plain script, inlined on every page by the build. */
(function () {
  if (window.MQNAV) return;
  var REG = [], held = {}, raf = 0, last = 0, t0 = 0, active = null;
  var css = '.mqnav{position:absolute;right:10px;bottom:10px;z-index:6;display:grid;grid-template-columns:repeat(3,30px);grid-template-rows:repeat(3,26px);gap:2px;' +
    'user-select:none;-webkit-user-select:none;touch-action:none;opacity:.88}.mqnav button{all:unset;cursor:pointer;display:flex;align-items:center;justify-content:center;' +
    'background:rgba(255,255,255,.92);border:1px solid rgba(40,40,30,.18);border-radius:8px;color:#4a463c;font:11px/1 system-ui,sans-serif;box-shadow:0 2px 6px rgba(0,0,0,.08);touch-action:none}' +
    '.mqnav button:hover{background:#f2efe6}.mqnav button.on{background:#2b2a26;color:#fff}.mqnav .u{grid-area:1/2}.mqnav .l{grid-area:2/1}.mqnav .r{grid-area:2/3}.mqnav .d{grid-area:3/2}' +
    '@media (max-width:760px){.mqnav{grid-template-columns:repeat(3,34px);grid-template-rows:repeat(3,30px)}}';
  function style() { if (document.getElementById('mqnav-css')) return; var s = document.createElement('style'); s.id = 'mqnav-css'; s.textContent = css; document.head.appendChild(s); }
  function visible(el) { if (!el || !el.isConnected) return false; var r = el.getBoundingClientRect(); return r.width > 40 && r.height > 40 && el.getClientRects().length > 0; }
  // floor 'auto': the lowest surface under the point looked at (the ground, the desk, the map board), found by a ray from above
  function ground(e) {
    var T = e.THREE, c = e.ctl; if (!T || !e.scene) return null;
    var now = performance.now(); if (!e.box || now - e.boxT > 2000) { e.box = new T.Box3().setFromObject(e.scene); e.boxT = now; }   // the scene's own extent
    var B = e.box; if (B.isEmpty()) return null; var W = Math.max(B.max.x - B.min.x, B.max.z - B.min.z);
    var rc = new T.Raycaster(new T.Vector3(c.target.x, B.max.y + 1, c.target.z), new T.Vector3(0, -1, 0));
    rc.camera = c.object; var hs; try { hs = rc.intersectObject(e.scene, true); } catch (er) { return B.min.y; }
    var bb = new T.Box3();
    hs = hs.filter(function (h) { var m = h.object; if (!m.isMesh || !m.visible || (m.material && m.material.side === T.BackSide)) return false;
      bb.setFromObject(m); return Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z) > .3 * W; });   // a ground: wide, not a hand or a leaf
    return hs.length ? hs[hs.length - 1].point.y : B.min.y;   // no ground under it: the bottom of the scene
  }
  // the floor: a fixed height, or for 'auto' the ground under the point looked at, asked again when that point has moved on
  function floorY(e) {
    if (e.floor !== 'auto') return e.floor;
    var c = e.ctl, q = e.gq, d = c.object.position.distanceTo(c.target);
    if (!q || Math.hypot(c.target.x - q.x, c.target.z - q.z) > .2 * d) e.gq = { x: c.target.x, z: c.target.z, y: ground(e) };
    return e.gq.y;
  }
  // only: the point looked at stays on or above the floor. A turn (drag) that takes the camera under the floor must not lift the
  // view: views that turn over (turn360.js) go under on purpose, and lifting both moved the point the view turns about a little
  // more on every turn, until the model left the picture and could no longer be turned (owner's video, 2026-12-29, MAT-21)
  function clampFloor(e, only) {
    var f = floorY(e); if (f == null) return; var c = e.ctl, T = c.target, P = c.object.position, m = Math.max(.02 * P.distanceTo(T), .05);
    var lift = only ? Math.max(f - T.y, 0) : Math.max(f - T.y, f + m - P.y, 0); if (lift > 0) { T.y += lift; P.y += lift; }
  }
  // the border: the arrows move the view about the thing it showed when they started, never so far that it leaves the picture
  // (owner: "no need to go under the surface if there is border")
  function home(e) {
    var c = e.ctl, T = c.target, L = e.lastT;
    if (!e.home || !L || Math.abs(L.x - T.x) + Math.abs(L.y - T.y) + Math.abs(L.z - T.z) > 1e-6) e.home = { x: T.x, y: T.y, z: T.z, r: c.object.position.distanceTo(T) };
  }
  function clampHome(e) {
    var c = e.ctl, T = c.target, P = c.object.position, H = e.home; if (!H) return;
    var dx = T.x - H.x, dy = T.y - H.y, dz = T.z - H.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz), R = H.r * .38;   // what it showed stays in the picture (a 45° view is about 0.4 of the distance high)
    if (d > R) { var k = R / d - 1; dx *= k; dy *= k; dz *= k; T.x += dx; T.y += dy; T.z += dz; P.x += dx; P.y += dy; P.z += dz; }
  }
  function pan(e, dx, dy) {
    var c = e.ctl, cam = c.object; home(e); cam.updateMatrixWorld();
    var me = cam.matrixWorld.elements, d = cam.position.distanceTo(c.target);
    var ox = me[0] * dx + me[4] * dy, oy = me[1] * dx + me[5] * dy, oz = me[2] * dx + me[6] * dy;
    ox *= d; oy *= d; oz *= d;
    cam.position.x += ox; cam.position.y += oy; cam.position.z += oz; c.target.x += ox; c.target.y += oy; c.target.z += oz;
    clampHome(e); clampFloor(e); e.panning = true; c.update(); e.panning = false; e.lastT = { x: c.target.x, y: c.target.y, z: c.target.z }; if (e.onmove) e.onmove();
  }
  function dir() { var x = 0, y = 0; for (var k in held) { x += held[k][0]; y += held[k][1]; } return [Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y))]; }
  function tick(now) {
    var d = dir(); if (!active || (!d[0] && !d[1]) || !visible(active.ctl.domElement)) { raf = 0; return; }
    var dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    var ramp = Math.min(1, .25 + (now - t0) / 330);                    // starts gently and speeds up
    pan(active, d[0] * .55 * dt * ramp, d[1] * .55 * dt * ramp);      // about half the view's distance a second
    raf = requestAnimationFrame(tick);
  }
  function start(e, key, v) { active = e; if (!Object.keys(held).length) { t0 = performance.now(); last = 0; } held[key] = v; if (!raf) raf = requestAnimationFrame(tick); }
  function stop(key) { delete held[key]; }
  function stopAll() { held = {}; }
  function find(el) { for (var i = 0; i < REG.length; i++) if (REG[i].ctl.domElement === el) return REG[i]; return null; }
  function current() {
    var live = REG.filter(function (e) { return visible(e.ctl.domElement); }); if (!live.length) return null;
    for (var i = 0; i < live.length; i++) if (live[i].hover || live[i].focus) return live[i];
    var al = live.filter(function (e) { return e.keys === 'always'; }); return al[0] || null;
  }
  var KEYS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
  addEventListener('keydown', function (ev) {
    var v = KEYS[ev.key]; if (!v || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var t = ev.target; if (t && (/INPUT|SELECT|TEXTAREA/.test(t.tagName) || t.isContentEditable)) return;
    var e = current(); if (!e) return;
    ev.preventDefault(); ev.stopImmediatePropagation(); if (!held['k' + ev.key]) start(e, 'k' + ev.key, v);
  }, true);
  addEventListener('keyup', function (ev) { if (KEYS[ev.key]) stop('k' + ev.key); }, true);
  addEventListener('blur', stopAll);
  addEventListener('pointerdown', function (ev) { REG.forEach(function (e) { e.focus = e.ctl.domElement.contains(ev.target) || (e.padEl && e.padEl.contains(ev.target)); }); }, true);
  function makePad(e) {
    var host = e.ctl.domElement.parentElement; if (!host) return;
    if (e.padEl && e.padEl.isConnected && e.padEl.parentElement === host) return;
    if (e.padEl) e.padEl.remove();   // the view moved to another place in the page
    style(); if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    var p = document.createElement('div'); p.className = 'mqnav'; p.setAttribute('aria-label', 'move the view');
    [['u', '▲', 0, 1], ['l', '◀', -1, 0], ['r', '▶', 1, 0], ['d', '▼', 0, -1]].forEach(function (b) {
      var el = document.createElement('button'); el.className = b[0]; el.textContent = b[1]; el.type = 'button';
      var key = 'p' + b[0], go = function (ev) { ev.preventDefault(); ev.stopPropagation(); el.classList.add('on'); var r = find(e.ctl.domElement) || e; start(r, key, [b[2], b[3]]); };
      var end = function () { el.classList.remove('on'); stop(key); };
      el.addEventListener('pointerdown', go); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) { el.addEventListener(t, end); });
      el.addEventListener('click', function (ev) { ev.stopPropagation(); }); p.appendChild(el);
    });
    host.appendChild(p); e.padEl = p; place(p);
  }
  // the pad takes the lower right corner of its view, as phone apps do (owner, 2026-12-26), lifted above anything already there, or else another free corner (or the middle of a side): one where it covers nothing of the page, no text, button
  // or label (owner: nothing may cover another thing), looked at again when the page changes size and every second and a half (panels open, buttons appear)
  var CORNERS = [0, 24, 48, 72, 96, 120, 144, 168, 192, 216, 240, 264, 288].map(function (b) { return ['', '10px', '', (10 + b) + 'px']; }).concat([['10px', '', '', '10px'], ['', '10px', '10px', ''], ['10px', '', '10px', ''], ['10px', '', 'calc(50% - 40px)', ''], ['', '10px', 'calc(50% - 40px)', ''], ['calc(50% - 47px)', '', '', '10px']]);   // left right top bottom: the corners, then the middles of the sides
  // what the pad would hide: anything drawn under it that is not its own view (text, buttons, labels), sampled on a 6 x 6 grid (a small credit line too)
  function cover(p) {
    var r = p.getBoundingClientRect(), n = 0; if (!r.width) return 0;
    var host = p.parentElement, cv = host && host.querySelector('canvas'); p.style.visibility = 'hidden';
    for (var i = 0; i < 6; i++) for (var j = 0; j < 6; j++) {
      var x = r.left + (i + .5) * r.width / 6, y = r.top + (j + .5) * r.height / 6;
      if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) { n += 3; continue; }
      var st = document.elementsFromPoint(x, y);
      for (var k = 0; k < st.length; k++) { var el = st[k]; if (el === cv || el.tagName === 'CANVAS' || el.contains(p)) break; n++; break; }
    }
    p.style.visibility = '';
    // the scene's own labels let the pointer through, so the sampling above misses them: look at their boxes
    var ls = host ? host.querySelectorAll('*') : [];
    for (var m = 0; m < ls.length && m < 600; m++) { var l = ls[m]; if (l === cv || p.contains(l) || l.contains(p) || l.children.length || !l.textContent.trim()) continue;
      var b = l.getBoundingClientRect(); if (b.width && b.right > r.left - 4 && b.left < r.right + 4 && b.bottom > r.top - 4 && b.top < r.bottom + 4) n += 4; }
    var e = REG.find(function (x) { return x.padEl === p; });   // nor a drag handle of the scene (maths: the points you pull)
    if (e && e.avoid) try { e.avoid().forEach(function (q) { if (q[0] > r.left - 16 && q[0] < r.right + 16 && q[1] > r.top - 16 && q[1] < r.bottom + 16) n += 6; }); } catch (er) {}
    return n;
  }
  function setC(p, c) { p.style.left = c[0] || 'auto'; p.style.right = c[1] || 'auto'; p.style.top = c[2] || 'auto'; p.style.bottom = c[3] || 'auto'; }
  function place(p) {
    if (!p.isConnected || !p.getBoundingClientRect().width) return; if (p.dataset.c && cover(p) === 0) return;
    var best = 0, bn = Infinity; for (var i = 0; i < CORNERS.length; i++) { setC(p, CORNERS[i]); var n = cover(p); if (n < bn) { bn = n; best = i; } if (!n) break; }
    setC(p, CORNERS[best]); p.dataset.c = best;
  }
  addEventListener('resize', function () { REG.forEach(function (e) { if (e.padEl) { delete e.padEl.dataset.c; place(e.padEl); } }); });
  // the on-screen arrows are for phone screens only (owner, 2026-12-27: "add it only for mobile resolutions"); a computer has the arrow keys
  var MOB = window.matchMedia ? matchMedia('(max-width: 900px), (max-height: 500px)') : { matches: false };
  setInterval(function () { REG.forEach(function (e) { if (e.wantPad && MOB.matches) makePad(e); if (e.padEl) { e.padEl.style.display = MOB.matches ? '' : 'none'; if (MOB.matches) place(e.padEl); } }); }, 400);
  // the border of every view (owner, 2026-12-31: "make border with ground and sky, dont let users cross that border"): a drag or a
  // pan keeps the point looked at near the thing the page showed (its own home, set by the page's camera moves, not the user's), the
  // zoom inside the page's range or 3 times the home distance, and on a page with a floor the camera above it: the lowest angle the
  // turn may reach is worked out from the camera's height over the floor, so the point the view turns about does not move.
  // the user's move: a drag, a wheel step, the arrows, or the slowing down (damping) after a drag, read from the controls' own state;
  // anything else that moves the camera is the page's own (a fly to a part, a step's view), which becomes the new home
  function userMoving(e) {
    var c = e.ctl; if (e.drag || e.panning || performance.now() - (e.dragEnd || 0) < 250) return true;
    var sd = c._sphericalDelta, po = c._panOffset;
    return !!((c.state != null && c.state !== -1) || (sd && Math.abs(sd.theta) + Math.abs(sd.phi) > 1e-8) || (po && po.lengthSq() > 1e-12));
  }
  function bound(e) {
    var c = e.ctl, T = c.target, P = c.object.position;
    if (!userMoving(e)) { e.bh = { x: T.x, y: T.y, z: T.z, r: Math.max(P.distanceTo(T), 1e-3) }; }
    var H = e.bh; if (!H) return;
    var R = H.r * .45, dx = T.x - H.x, dy = T.y - H.y, dz = T.z - H.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (d > R) { var k = R / d - 1; dx *= k; dy *= k; dz *= k; T.x += dx; T.y += dy; T.z += dz; P.x += dx; P.y += dy; P.z += dz; }
    if (e.bbox) { var b = e.bbox(), sx = Math.min(Math.max(T.x, b.min.x), b.max.x) - T.x, sy = Math.min(Math.max(T.y, b.min.y), b.max.y) - T.y, sz = Math.min(Math.max(T.z, b.min.z), b.max.z) - T.z;   // a page's own box for the point looked at
      if (sx || sy || sz) { T.x += sx; T.y += sy; T.z += sz; P.x += sx; P.y += sy; P.z += sz; } }
    var mx = Math.min(isFinite(c.maxDistance) ? c.maxDistance : 1e9, H.r * 3), r = P.distanceTo(T);
    if (r > mx) { P.sub(T).multiplyScalar(mx / r).add(T); r = mx; }
    if (e.floor != null && c.object.up.y > .99) {
      var f = floorY(e); if (f == null) return; var m = Math.max(.04 * r, .05), q = (f + m - T.y) / r;
      if (e.pol0 == null) e.pol0 = c.maxPolarAngle;
      c.maxPolarAngle = Math.min(e.pol0, Math.acos(Math.max(-1, Math.min(1, q))));
    }
  }
  window.MQNAV = {
    add: function (ctl, o) {
      o = o || {}; var e = find(ctl.domElement);
      if (e) { e.ctl = ctl; } else { e = { ctl: ctl, hover: false, focus: false }; REG.push(e);
        ctl.domElement.addEventListener('pointerenter', function () { e.hover = true; }); ctl.domElement.addEventListener('pointerleave', function () { e.hover = false; }); }
      e.floor = o.floor; e.bbox = o.box; e.keys = o.keys || 'hover'; e.onmove = o.onmove; e.THREE = o.THREE; e.scene = o.scene;
      ctl.addEventListener('change', function () { if (e.padEl && e.avoid) { clearTimeout(e.pt); e.pt = setTimeout(function () { place(e.padEl); }, 250); } });
      if (e.floor != null) ctl.addEventListener('change', function () { if (e.ctl === ctl && !e.panning) clampFloor(e, true); });
      if (!e.bounded) { e.bounded = true;
        ctl.addEventListener('start', function () { e.drag = true; }); ctl.addEventListener('end', function () { e.drag = false; e.dragEnd = performance.now(); });
        ctl.addEventListener('change', function () { if (e.ctl === ctl) bound(e); }); }   // a drag-pan stops at the floor too (the point looked at only)
      e.wantPad = o.pad !== false; if (e.wantPad && MOB.matches) makePad(e);   // a canvas not yet in the page gets its pad once it is (the check below)
      return { hold: function (dx, dy, key) { start(e, key || 'h', [dx, dy]); }, release: function (key) { stop(key || 'h'); }, entry: e };
    },
    floor: function (ctl, y) { var e = find(ctl.domElement); if (e) e.floor = y; },
    views: REG   // for the checks (tests/check_site.py)
  };
})();
