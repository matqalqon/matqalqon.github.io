/* The old-browser guard (owner's tutor, 2026-12-22: "on the university's big touch screens the app does not answer").
   The pages run as ES modules with an import map (three.js). A browser without them (old Chrome or Android browsers on
   classroom boards) draws the page but runs none of it, so every button looks dead. This plain script (old JavaScript on
   purpose: no let, no arrows) runs first on every page; when modules or import maps are missing, or a page script fails
   to load for that reason, it shows a bar in three languages that says so and links to the screen check (check.html).
   The build puts it inline at the top of each page (build/build_site.py). */
(function () {
  var L = 0; try { L = Math.max(0, ['uz', 'ru', 'en'].indexOf(localStorage.getItem('matqalqon-lang'))); } catch (e) {}
  var T = [
    ['Bu brauzer sahifani ishga tushira olmadi', 'Этот браузер не смог запустить страницу', 'This browser could not run the page'],
    ['tugmalar va 3D chizma ishlamaydi. Google Chrome yoki Microsoft Edge\'ning yangi versiyasini o\'rnating (yoki yangilang) va sahifani shu brauzerda oching.',
     'кнопки и 3D-чертёж не работают. Установите (или обновите) Google Chrome или Microsoft Edge и откройте страницу в нём.',
     'buttons and the 3D drawing will not work. Install (or update) Google Chrome or Microsoft Edge and open the page there.'],
    ['Ekran tekshiruvi', 'Проверка экрана', 'Screen check'], ['Yopish', 'Закрыть', 'Close']
  ];
  var shown = false;
  function show(why) {
    if (shown) return; shown = true;
    var m = navigator.userAgent.match(/(Edg|OPR|YaBrowser|Firefox|Chrome)\/(\d+)/), b = m ? ' (' + (m[1] === 'Edg' ? 'Edge' : m[1]) + ' ' + m[2] + ')' : '';
    var d = document.createElement('div'); d.id = 'mqOld'; d.setAttribute('data-why', why);
    d.setAttribute('style', 'position:fixed;left:0;right:0;top:0;z-index:2147483647;background:#fff3cd;color:#4d3900;font:17px/1.45 system-ui,Segoe UI,Arial,sans-serif;padding:14px 18px;border-bottom:3px solid #e0b100;box-shadow:0 4px 18px rgba(0,0,0,.18)');
    var s = document.createElement('b'); s.textContent = T[0][L] + b + ': '; d.appendChild(s);
    d.appendChild(document.createTextNode(T[1][L] + ' '));
    var a = document.createElement('a'); a.href = 'check.html'; a.textContent = T[2][L]; a.setAttribute('style', 'color:#0e6b59;font-weight:700'); d.appendChild(a);
    var x = document.createElement('button'); x.textContent = '× ' + T[3][L];
    x.setAttribute('style', 'margin-left:14px;font:700 15px system-ui,Arial,sans-serif;border:1px solid #c9a100;background:#fff;border-radius:10px;padding:6px 12px');
    x.onclick = function () { d.parentNode.removeChild(d); }; d.appendChild(x);
    document.body.appendChild(d);
  }
  function later(why) { if (document.body) show(why); else document.addEventListener('DOMContentLoaded', function () { show(why); }); }
  document.addEventListener('DOMContentLoaded', function () {
    var sc = document.createElement('script');
    if (!('noModule' in sc)) return show('no ES modules');
    var map = document.querySelector('script[type=importmap]');
    if (map && !(window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('importmap'))) show('no import maps');
  });
  // a page script that cannot even be read or linked by this browser (new syntax, or "three" not resolved without an import map)
  window.addEventListener('error', function (e) {
    var s = String((e && e.message) || '');
    if (/SyntaxError|Unexpected token|Unexpected identifier|resolve module specifier|Cannot use import/i.test(s)) later(s);
  }, true);
})();
