const CACHE_NAME = 'seeds-cache-v11';
const ASSETS = [
  './',
  './index.html',
  './trip.html',
  './style.css?v=11',
  './app.js?v=10',
  './firebase-config.js?v=2',
  './manifest.json',
  './logo-basket.png',
  './icon-192.png',
  './icon-512.png'
];

// Install event - Cache core files
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate event - Cleanup old caches
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - Bypass localhost/staging for fresh dev & demos; network-first otherwise
self.addEventListener('fetch', (e) => {
  if (
    e.request.url.includes('staging') ||
    e.request.url.includes(':3000') ||
    e.request.url.includes('localhost') ||
    e.request.url.includes('127.0.0.1')
  ) {
    return;
  }
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
        return res;
      })
      .catch(() => caches.match(e.request).then((c) => c || (e.request.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
