/* Centred arrows (owner, 2026-12-29, MAT-22: "the < and > are placed incorrectly, not centered, fix everywhere").
   The ‹ › characters are small and sit low and to one side in every font, so a button could be centred and its arrow still
   look off. This plain script, inline on every page (build/build_site.py), finds each button or link whose whole text is one
   ‹ or › and draws the arrow instead as a chevron in the exact middle of the button, in the button's own colour. The text
   stays the same (screen readers and the checks still read "‹"). */
(function () {
  if (window.MQCHEV) return;
  var ARR = /^[‹›]$/;
  var SVG = function (r) { return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="' + (r ? 'M3.3 1.6 6.7 5 3.3 8.4' : 'M6.7 1.6 3.3 5 6.7 8.4') + '" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>') + '")'; };
  var M = { '‹': SVG(0), '›': SVG(1) };
  function fix(el) {
    if (!el || el.nodeType !== 1 || el.children.length > 1) return;
    var sp = el.children[0];
    if (sp && !(sp.tagName === 'SPAN' && sp.className === 'mqchev')) return;
    var t = el.textContent.trim(); if (!ARR.test(t)) return;
    var cs = getComputedStyle(el), fs = parseFloat(cs.fontSize) || 14, z = Math.max(10, Math.round(fs * .95));
    if (!sp) { sp = document.createElement('span'); sp.className = 'mqchev'; sp.textContent = t; el.textContent = ''; el.appendChild(sp); }
    var d = cs.display; if (d === 'inline' || d === 'inline-block') el.style.display = 'inline-flex'; else if (d === 'block') el.style.display = 'flex';
    if (el.style.display || /flex|grid/.test(d)) { el.style.alignItems = 'center'; el.style.justifyContent = 'center'; }
    sp.style.cssText = 'display:block;flex:none;margin:auto;width:' + z + 'px;height:' + z + 'px;font-size:0;line-height:0;color:transparent;overflow:hidden;pointer-events:none;' +
      'background-color:' + cs.color + ';-webkit-mask:' + M[t] + ' center/contain no-repeat;mask:' + M[t] + ' center/contain no-repeat';
  }
  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    if (root.matches && root.matches('button,a')) fix(root);
    var l = root.querySelectorAll('button,a'); for (var i = 0; i < l.length; i++) fix(l[i]);
  }
  var q = [], on = false;
  function flush() { on = false; var a = q; q = []; for (var i = 0; i < a.length; i++) scan(a[i]); }
  function later(n) { q.push(n); if (!on) { on = true; (window.requestAnimationFrame || setTimeout)(flush); } }
  function start() {
    scan(document.body);
    if (window.MutationObserver) new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) { var m = ms[i], p = m.target;
        if (m.type === 'characterData') p = p.parentElement;
        if (p && p.closest) { var b = p.closest('button,a'); if (b) { later(b); continue; } }
        for (var j = 0; j < m.addedNodes.length; j++) if (m.addedNodes[j].nodeType === 1) later(m.addedNodes[j]);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  window.MQCHEV = { scan: scan };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
