// Offline cache. Bump VERSION on every release so devices pick up the new files.
const VERSION = 'goalrush-v11';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png',
  './fonts/bungee-latin-400-normal.woff2',
  './fonts/lexend-latin-400-normal.woff2',
  './fonts/lexend-latin-600-normal.woff2',
  './fonts/lexend-latin-800-normal.woff2'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Cache first, fall back to network; works with no connection.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request)));
});
