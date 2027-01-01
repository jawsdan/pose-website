// Nett først, hurtiglager når man er uten dekning.
const CACHE = 'pose-v1';
const FILES = ['./', 'style.css', 'manifest.webmanifest', 'fonts/familjen-grotesk.woff2', 'icons/icon-192.png',
  'js/app.js', 'js/poses.js', 'js/figure.js', 'js/store.js', 'js/camera.js'];
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy))); }
    return r;
  }).catch(async () => (await caches.match(e.request)) ?? Response.error()));
});
