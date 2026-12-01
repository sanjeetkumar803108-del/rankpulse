// RankPulse Offline Asset Caching Service Worker (Web HTTPS only)
const CACHE_NAME = 'rankpulse-offline-v2';

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(['/']).catch(() => {}))
  );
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

function isCacheableAsset(url) {
  if (url.origin !== self.location.origin) return false;
  const p = url.pathname;
  if (p.startsWith('/api/')) return false;
  if (p.startsWith('/assets/')) return true;
  if (p.startsWith('/feature_icons/')) return true;
  if (p.startsWith('/chapter_questions/')) return true;
  if (p.startsWith('/neet_pyqs_json/') || p.startsWith('/jee_main_pyqs_json/')) return true;
  if (/\.(png|webp|jpe?g|svg|woff2?|css|js|json)$/i.test(p)) return true;
  return false;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!isCacheableAsset(url)) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(req);
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            cache.put(req, res.clone()).catch(() => {});
          }
          return res;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(networkFetch);
        return cached;
      }
      const net = await networkFetch;
      if (net) return net;
      return fetch(req);
    })
  );
});
