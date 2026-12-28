// Offline after one visit (Jira MAT-8): registers sw.js and, once the page has loaded, saves the page and everything it
// loaded (its scripts from the CDNs, fonts, models, pictures) into the cache the service worker answers from when there is
// no network. Only on the website (http/https); the Android copy (file://) and claude.ai skip it. Inline on every page.
(function () {
  if (!/^https?:$/.test(location.protocol) || !('serviceWorker' in navigator) || !window.caches) return;
  var CACHE = 'matqalqon-v1', CDN = /^https:\/\/(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
  try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) { return; }
  function warm() {
    var here = location.href.split('#')[0], urls = [here];
    if (/\/$/.test(here)) urls.push(here + 'index.html');
    ['config.js', 'locks.json'].forEach(function (f) { urls.push(new URL(f, here).href); });
    (performance.getEntriesByType('resource') || []).forEach(function (r) { urls.push(r.name.split('#')[0]); });
    var mine = location.origin + '/';
    urls = urls.filter(function (u, i) { return urls.indexOf(u) === i && (u.indexOf(mine) === 0 || CDN.test(u)) && !/supabase\.co/.test(u); });
    caches.open(CACHE).then(function (c) {
      return Promise.all(urls.map(function (u) {
        return c.match(u).then(function (hit) {
          if (hit && !/\.html?$|\/$|config\.js$|locks\.json$/.test(u)) return;
          return fetch(u, { mode: 'cors', credentials: 'omit' }).catch(function () { return fetch(u, { mode: 'no-cors' }); })
            .then(function (r) { if (r && (r.ok || r.type === 'opaque')) return c.put(u, r); }).catch(function () {});
        });
      }));
    }).then(function () { window.MQOFF = urls.length; }).catch(function () {});
  }
  // after the page and its models have loaded; again later for what a scene loads when it is opened
  addEventListener('load', function () { setTimeout(warm, 3000); setTimeout(warm, 20000); });
})();
