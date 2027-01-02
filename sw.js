// Nett først, hurtiglager når man er uten dekning.
// Ved endringer: øk V her og ?v= i index.html og js/app.js, så gammel og ny kode aldri blandes.
const V = 6;
const CACHE = `pose-v${V}`;
// Posene som har scene: true i js/poses.js
const SCENES = ['kors', 'trapp', 'kant', 'park', 'benk', 'caps', 'vifte', 'bro', 'ettben'];
const FILES = ['./', `style.css?v=${V}`, 'manifest.webmanifest', 'fonts/familjen-grotesk.woff2', 'icons/icon-192.png',
  ...['app', 'poses', 'store', 'camera'].map((f) => `js/${f}.js?v=${V}`),
  ...[
    'paris', 'vifte', 'nakke', 'kafe', 'kors', 'kyss', 'trapp', 'hold', 'bord', 'park',
    'tennis', 'kant', 'omfavn', 'capskyss', 'hvile', 'kopp', 'bro', 'benk', 'speil', 'handihand',
    'caps', 'tett', 'skulder', 'fang', 'sitt', 'ettben', 'ovenfra',
  ].flatMap((p) => [`poses/${p}-${SCENES.includes(p) ? 'scene' : 'dukke'}.webp`, `poses/${p}.webp`])];
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'no-cache' })))));
});
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('pose-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy))); }
    return r;
  }).catch(async () => (await caches.match(e.request)) ?? Response.error()));
});
