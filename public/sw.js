const CACHE_NAME = 'raices-accesorios-v1';
const APP_SHELL = [
  '/',
  '/catalogo',
  '/offline.html',
  '/manifest.json',
  '/images/icon-192-new.png',
  '/images/icon-512-new.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(APP_SHELL.map((asset) => cache.add(asset).catch(() => undefined)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  const isAppRequest = url.origin === self.location.origin;
  const isCatalogApi = url.origin === 'https://dummyjson.com';

  if (!isAppRequest && !isCatalogApi) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const responseCopy = response.clone();
          void caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseCopy));
        }
        return response;
      })
      .catch(async () => {
        const cachedResponse = await caches.match(event.request);
        if (cachedResponse) return cachedResponse;

        if (event.request.mode === 'navigate') {
          return (await caches.match('/offline.html')) ?? Response.error();
        }

        return Response.error();
      })
  );
});
