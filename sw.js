const CACHE_NAME = 'soundlab-mobile-v4';
const ASSETS = [
  './',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

async function cleanResponse(res) {
  if (!res.redirected) return res;
  const body = await res.arrayBuffer();
  return new Response(body, {
    status: res.status,
    statusText: res.statusText,
    headers: new Headers(res.headers)
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of ASSETS) {
        const res = await fetch(url, { cache: 'no-cache' });
        if (res.ok) await cache.put(url, await cleanResponse(res));
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch('./', { cache: 'no-cache' })
        .then(async (res) => {
          const clean = await cleanResponse(res);
          const cache = await caches.open(CACHE_NAME);
          cache.put('./', clean.clone());
          return clean;
        })
        .catch(() => caches.match('./'))
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(async (res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clean = await cleanResponse(res.clone());
          const cache = await caches.open(CACHE_NAME);
          cache.put(event.request, clean);
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});

        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
