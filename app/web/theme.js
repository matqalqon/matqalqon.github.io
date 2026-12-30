/* Light and dark theme on every page (owner, 2026-12-30: "Where are dark and light theme toggles? I dont see them throughout the app").
   A plain script, inline at the top of every page (build/build_site.py), like chev.js. The reader's choice is kept on the device
   (localStorage "matqalqon-theme": "light" or "dark"; light is the default, as the owner prefers bright pages).
   - The IT course pages (arch.html, security.html) have their own dark palette (app/it/it.js, html.dark) and their own ☾ button,
     which reads and writes the same key; this script leaves them alone.
   - Every other page gets dark by inverting the page's colours (html.mq-dark: invert + hue-rotate, so hues stay roughly the same)
     and inverting pictures, videos and 3D views back, so photos and 3D scenes keep their real colours.
   - The ☾ / ☀ button sits in the page's own UZ RU EN switch, after EN, in the same style, so it covers nothing. A page without
     that switch gets no button; the choice made elsewhere still applies there. */
(function () {
  if (window.MQTHEME) return;
  var KEY = 'matqalqon-theme', root = document.documentElement;
  var own = /\/(arch|security)\.html$/.test(location.pathname);   // pages with their own dark palette
  function get() { try { return localStorage.getItem(KEY) === 'dark'; } catch (e) { return false; } }
  var css = document.createElement('style');
  css.textContent = 'html.mq-dark{filter:invert(1) hue-rotate(180deg);background:#fff}' +
    'html.mq-dark img,html.mq-dark video,html.mq-dark canvas,html.mq-dark picture,html.mq-dark iframe,html.mq-dark .mq-noinv{filter:invert(1) hue-rotate(180deg)}' +
    'html.mq-dark .sjb .ic{filter:invert(1) hue-rotate(180deg)}html.mq-dark .sjb .ic img{filter:drop-shadow(0 4px 5px rgba(15,23,42,.22))}' +   // the home page's subject icons keep their light tiles (some icons are see-through)
    'html.mq-dark picture img,html.mq-dark .mq-noinv img,html.mq-dark .mq-noinv canvas{filter:none}' +
    '.mq-themeb{min-width:2.2em}';
  (document.head || root).appendChild(css);
  function apply(d) { if (!own) root.classList.toggle('mq-dark', d); sync(); }
  var LBL = { uz: ['Tungi rejim', 'Kunduzgi rejim'], ru: ['Тёмная тема', 'Светлая тема'], en: ['Dark mode', 'Light mode'] };
  function lang() { var l = (root.lang || '').slice(0, 2); return LBL[l] ? l : 'uz'; }
  var btn = null;
  function sync() {
    if (!btn) return; var d = get(); btn.textContent = d ? '☀' : '☾';
    btn.title = LBL[lang()][d ? 1 : 0]; btn.setAttribute('aria-label', btn.title); btn.setAttribute('aria-pressed', d ? 'true' : 'false');
  }
  function toggle(e) { if (e) { e.preventDefault(); e.stopPropagation(); }
    var d = !get(); try { localStorage.setItem(KEY, d ? 'dark' : 'light'); } catch (er) {} apply(d); }
  // the UZ RU EN switch: an element whose text is exactly "EN", with "UZ" and "RU" beside it
  function findEN() {
    var l = document.querySelectorAll('button,a,span,div,label');
    for (var i = 0; i < l.length; i++) {
      var el = l[i]; if (el.children.length || el.textContent.trim() !== 'EN') continue;
      var p = el.parentElement; if (!p) continue;
      var t = [], k = p.children; for (var j = 0; j < k.length; j++) t.push(k[j].textContent.trim());
      if (t.indexOf('UZ') >= 0 && t.indexOf('RU') >= 0 && el.getClientRects().length) return el;
    }
    return null;
  }
  function place() {
    if (btn && btn.isConnected) return true;
    if (own || document.getElementById('themeB')) return true;   // the page has its own button
    var en = findEN(); if (!en) return false;
    var sib = en.parentElement.children, model = en;
    // copy an unselected button: the selected one is the one whose class no sibling shares
    for (var i = 0; i < sib.length; i++) { var c = sib[i].className; var n = 0;
      for (var j = 0; j < sib.length; j++) if (sib[j].className === c) n++;
      if (n > 1 && /^(UZ|RU|EN)$/.test(sib[i].textContent.trim())) { model = sib[i]; break; } }
    btn = document.createElement(model.tagName === 'A' ? 'button' : model.tagName);
    btn.className = (typeof model.className === 'string' ? model.className : '') + ' mq-themeb';
    btn.setAttribute('style', model.getAttribute('style') || ''); btn.style.cursor = 'pointer';
    if (btn.tagName === 'BUTTON') btn.type = 'button';
    btn.setAttribute('role', 'button'); btn.tabIndex = 0;
    btn.addEventListener('click', toggle);
    btn.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') toggle(e); });
    en.parentElement.appendChild(btn); sync(); return true;
  }
  window.MQTHEME = { get: get, toggle: toggle };
  apply(get());
  // the language can change on the page: keep the button's label in the page's language
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['lang'] });
  // keep the button there: some pages redraw their header (a language change, a new topic); look again only when it is gone,
  // and give up looking on a page that has no UZ RU EN switch after a few hundred changes
  function start() {
    var miss = 0, wait = false;
    place();
    new MutationObserver(function () {
      if (wait || (btn && btn.isConnected) || miss > 300) return;
      wait = true; (window.requestAnimationFrame || setTimeout)(function () { wait = false; if (!place()) miss++; });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  // another tab changed it
  window.addEventListener('storage', function (e) { if (e.key === KEY) apply(get()); });
})();
