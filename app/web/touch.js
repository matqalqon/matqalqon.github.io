/* Touch boards (owner, 2026-12-28: "the whole app and all subjects must work by touch, it will be used on digital boards").
   Every page already uses pointer events, so taps and drags work. Two things a finger still misses, fixed here for every page
   (the build puts this script inline at the top of each one, next to guard.js):
   1. Small controls (the "?" beside a readout, an eye, a heart, a dot on a model) are 17-24 px. A tap that lands on nothing
      clickable but within SLOP px of exactly one nearest control goes to that control. Taps on a 3D canvas are left alone:
      there a tap picks a part of the drawing.
   2. A long press on a board opens the browser's menu or selects text. Inside the app's controls and 3D views it does not.
   Plain old JavaScript (no let, no arrows), like guard.js, so an old board browser still runs it. */
(function () {
  var SLOP = 14, HIT = 'button, a[href], input, select, textarea, label, summary, [role=button], [data-zoom], .ti, .ms';
  var coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  function hitOf(el) { return el && el.closest ? el.closest(HIT) : null; }
  function near(x, y) {
    var best = null, bd = SLOP + 1, all = document.querySelectorAll(HIT), i, e, r, dx, dy, d;
    for (i = 0; i < all.length; i++) {
      e = all[i]; if (e.disabled) continue; r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
      dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0; dy = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0;
      d = Math.max(dx, dy); if (d > SLOP) continue;
      var top = document.elementFromPoint(Math.min(Math.max(x, r.left + 1), r.right - 1), Math.min(Math.max(y, r.top + 1), r.bottom - 1));
      if (!top || (top !== e && !e.contains(top))) continue;   // covered by an overlay or a panel: not reachable
      if (d < bd) { bd = d; best = e; } else if (d === bd) best = null;   // two equally near: do not guess
    }
    return best;
  }
  var down = null;
  addEventListener('pointerdown', function (e) { down = e.pointerType === 'mouse' ? null : { x: e.clientX, y: e.clientY, t: e.target }; }, true);
  addEventListener('click', function (e) {
    if (!down || e.__mqNear) return; var d = down; down = null;
    if (Math.abs(e.clientX - d.x) > 10 || Math.abs(e.clientY - d.y) > 10) return;
    var t = e.target; if (hitOf(t) || (t && t.tagName === 'CANVAS')) return;
    var n = near(e.clientX, e.clientY); if (!n) return;
    e.preventDefault(); e.stopPropagation();
    if (n.focus && /INPUT|SELECT|TEXTAREA/.test(n.tagName)) n.focus();
    var c = document.createEvent('MouseEvents'); c.initMouseEvent('click', true, true, window, 1, e.screenX, e.screenY, e.clientX, e.clientY, false, false, false, false, 0, null);
    c.__mqNear = true; n.dispatchEvent(c);
  }, true);
  // a long press opens the browser's menu: not on the app's controls or its 3D views (text and pictures keep it)
  addEventListener('contextmenu', function (e) {
    if (!coarse) return; var t = e.target;
    if (t && (t.tagName === 'CANVAS' || (hitOf(t) && !t.closest('a[href]')))) e.preventDefault();
  });
  if (coarse) {
    var s = document.createElement('style');
    s.textContent = 'button,[role=button],.ti,.ms,canvas{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}';
    (document.head || document.documentElement).appendChild(s);
  }
})();
