const CACHE_NAME = 'qumen-math-v3';

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Cache-first for immutable hashed assets & cover image
  if (url.pathname.startsWith('/assets/') || url.pathname === '/og-cover.jpg' || url.pathname === '/loading.gif') {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // Stale-While-Revalidate for JSON datasets & single-question API:
  // Instant 0ms response from cache if available, while refreshing in the background
  if (url.pathname.startsWith('/data/') || url.pathname.startsWith('/api/questions/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          const networkUpdate = fetch(req)
            .then((res) => {
              if (res.ok) {
                cache.put(req, res.clone());
              }
              return res;
            })
            .catch(() => cached);

          if (cached) {
            event.waitUntil(networkUpdate);
            return cached;
          }
          return networkUpdate;
        })
      )
    );
    return;
  }

  // Network-first with cache fallback for HTML navigation
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match('/index.html'))
    );
  }
});
