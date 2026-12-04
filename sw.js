const CACHE_NAME = 'scripture-web-swinger-v4-2026.12.05f';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './bda-seasonal-theme.js',
  './bda-logos-scholarly-bar.js',
  './data/xref-webs-bsb.js',
  './manifest.json',
  './icons/icon.svg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return null;
        })
      );
    })
  );
  return self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(function (networkRes) {
          if (networkRes && networkRes.ok) {
            var copy = networkRes.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put('./index.html', copy).catch(function () {});
            });
          }
          return networkRes;
        })
        .catch(function () {
          return caches.match('./index.html') || caches.match(event.request);
        })
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(function (networkRes) {
        if (networkRes && networkRes.ok && event.request.url.indexOf(self.location.origin) === 0) {
          var clone = networkRes.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, clone).catch(function () {});
          });
        }
        return networkRes;
      })
      .catch(function () {
        return caches.match(event.request);
      })
  );
});
