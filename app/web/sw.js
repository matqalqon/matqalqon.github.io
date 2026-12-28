// MatQalqon's service worker: homework notifications (Web Push from supabase/functions/hw-push) and, since Jira MAT-8,
// the pages offline. Each page saves what it loaded into the cache after a visit (app/web/offline.js), so a page seen once
// opens again with flight mode on.
//   pages (HTML), config.js, locks.json: the network first (a new deploy shows at once), the cached copy when offline;
//   three.js, KaTeX, supabase-js and fonts (pinned versions on the CDNs): the cache first;
//   the site's own files (models, pictures): the cache first, refreshed in the background;
//   Supabase (accounts, locks, progress) and anything else: never cached.
const CACHE = 'matqalqon-v1';
const CDN = /^https:\/\/(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('matqalqon-') && k !== CACHE).map(k => caches.delete(k))))));
const keep = (req, res) => { if (res && (res.ok || res.type === 'opaque')) { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)).catch(() => {}); } return res; };
self.addEventListener('fetch', e => {
  const req = e.request, url = req.url;
  if (req.method !== 'GET') return;
  const same = url.startsWith(self.location.origin + '/'), cdn = CDN.test(url);
  if (!same && !cdn) return;
  const page = req.mode === 'navigate' || /\.html?(\?|$)|\/(\?|$)|\/(config\.js|locks\.json)(\?|$)/.test(new URL(url).pathname + new URL(url).search);
  if (same && page) {
    e.respondWith(fetch(req).then(r => keep(req, r)).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match(new URL('index.html', self.registration.scope).href)).then(r => r || Response.error())));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => keep(req, r));
    if (hit) { if (same) e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'MatQalqon', { body: d.body || '', data: { url: d.url || 'homework.html' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || 'homework.html', self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window' }).then(ws => { for (const w of ws) if (w.url === url && 'focus' in w) return w.focus(); return clients.openWindow(url); }));
});
