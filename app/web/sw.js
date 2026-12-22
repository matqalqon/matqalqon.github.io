// MatQalqon's service worker: only for homework notifications (Web Push from supabase/functions/hw-push). It caches nothing.
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'MatQalqon', { body: d.body || '', data: { url: d.url || 'homework.html' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || 'homework.html', self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window' }).then(ws => { for (const w of ws) if (w.url === url && 'focus' in w) return w.focus(); return clients.openWindow(url); }));
});
