const CACHE_NAME = 'gomodo-dday-v2';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './korean-lunar-calendar.min.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((k) => {
          if (k !== CACHE_NAME) return caches.delete(k);
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    // 네트워크 우선, 오프라인일 때만 캐시
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
