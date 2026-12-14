/* Prompt Saver service worker — scope /app/ only.
   Caches the app shell/assets; never prompt content (IndexedDB), backups,
   analytics or advertising. Bump CACHE_VERSION on shell changes. */
const CACHE_VERSION = 'prompt-saver-v1';
const SHELL = ['/app/', '/app/manifest.webmanifest', '/app/icon-192.png', '/app/icon-512.png', '/favicon.svg'];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  // App shell + hashed assets: cache-first, refresh in background.
  if (url.pathname.startsWith('/app/') || url.pathname.startsWith('/_astro/')) {
    event.respondWith(caches.match(event.request).then((hit) => {
      const network = fetch(event.request).then((res) => {
        if (res.ok) caches.open(CACHE_VERSION).then((c) => c.put(event.request, res.clone()));
        return res;
      }).catch(() => hit);
      return hit || network;
    }));
  }
});
