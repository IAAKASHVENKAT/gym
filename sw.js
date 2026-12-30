// Keeps the site working in a gym with weak signal.
const CACHE = 'gym-v1';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'data.js', 'plan.js', 'muscles.js', 'firebase-config.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const own = url.origin === location.origin, asset = url.hostname === 'cdn.jsdelivr.net' || url.hostname === 'www.gstatic.com';
  if (e.request.method !== 'GET' || (!own && !asset) || url.pathname.startsWith('/__/')) return;
  const net = () => fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; });
  // Own files: newest first. Photos and libraries: saved copy first.
  e.respondWith(own ? net().catch(() => caches.match(e.request)) : caches.match(e.request).then(hit => hit || net()));
});
