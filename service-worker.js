const CACHE_NAME = 'portfolio-cache-v53';
const PRECACHE_URLS = [
  '/portofolio/',
  '/portofolio/index.html',
  '/portofolio/css/styles.css?v=11',
  '/portofolio/js/data.js?v=11',
  '/portofolio/js/terminal.js?v=9',
  '/portofolio/js/app.js?v=14',
  '/portofolio/site.webmanifest?v=5',
  '/portofolio/favicon.ico?v=5',
  '/portofolio/apple-touch-icon.png?v=5',
  '/portofolio/img/brand-squircle.png?v=5',
  '/portofolio/img/mars-portrait.webp?v=5',
  '/portofolio/img/certs/cert-ccna.webp',
  '/portofolio/img/certs/cert-gcp-engineer.webp',
  '/portofolio/img/certs/cert-gcp-ml.webp',
  '/portofolio/img/certs/cert-pcap-python.webp'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) {
    return;
  }

  const url = new URL(e.request.url);
  const isNetworkFirst = e.request.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.pdf') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css') ||
    url.pathname === '/portofolio/' ||
    url.pathname === '/portofolio';

  if (isNetworkFirst) {
    e.respondWith(
      fetch(e.request)
        .then((networkResponse) => {
          if (networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
          }
          return networkResponse;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      if (cachedResponse) {
        fetch(e.request).then((networkResponse) => {
          if (networkResponse.status === 200) {
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, networkResponse));
          }
        }).catch(() => {});
        return cachedResponse;
      }
      return fetch(e.request).then((networkResponse) => {
        if (networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
        }
        return networkResponse;
      });
    })
  );
});
