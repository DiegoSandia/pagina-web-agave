/* El Agave — service worker.
 *
 * Pages are always fetched from the network first, so menu, prices and hours
 * are never stale while online; the cached copy is only a fallback when the
 * phone has no signal. Hashed build files and images are cached as they are
 * used. Bump VERSION to drop every old cache.
 */
const VERSION = 'v2';
const PAGES = `agave-pages-${VERSION}`;
const ASSETS = `agave-assets-${VERSION}`;
const OFFLINE = '/offline';
const PRECACHE = [OFFLINE, '/', '/menu', '/sucursales', '/icons/icon-192.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((cache) => Promise.allSettled(PRECACHE.map((url) => cache.add(new Request(url, { cache: 'reload' })))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('agave-') && k !== PAGES && k !== ASSETS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/_vercel')) return;

  // Pages: network first, cached copy if offline, offline screen as last resort.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok && res.type === 'basic') {
            const copy = res.clone();
            const key = url.origin + url.pathname;
            caches.open(PAGES).then((c) => c.put(key, copy)).then(() => trim(PAGES, 30));
          }
          return res;
        })
        .catch(async () => (await caches.match(url.origin + url.pathname)) || (await caches.match(OFFLINE)) || Response.error()),
    );
    return;
  }

  // Hashed build files never change: cache first.
  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(ASSETS).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
    return;
  }

  // Images and icons: show the cached one at once, refresh it in the background.
  if (url.pathname.startsWith('/_next/image') || url.pathname.startsWith('/icons/') || /\.(png|jpe?g|webp|avif|svg)$/.test(url.pathname)) {
    event.respondWith(
      caches.open(ASSETS).then(async (cache) => {
        const hit = await cache.match(req);
        const fresh = fetch(req)
          .then((res) => {
            if (res.ok) cache.put(req, res.clone()).then(() => trim(ASSETS, 160));
            return res;
          })
          .catch(() => hit);
        return hit || fresh;
      }),
    );
  }
});

// Notices sent from /avisos or the automatic ones (karaoke, domingo de birria).
self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { body: event.data ? event.data.text() : '' };
  }
  const title = data.title || 'El Agave';
  event.waitUntil(
    self.registration.showNotification(title, {
      body: data.body || '',
      icon: '/icons/icon-192.png',
      badge: '/icons/badge-96.png',
      lang: 'es-MX',
      data: { url: data.url || '/' },
    }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || '/', self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((wins) => {
      const win = wins.find((w) => new URL(w.url).origin === self.location.origin);
      if (win) return win.navigate(target).then((w) => (w || win).focus());
      return self.clients.openWindow(target);
    }),
  );
});
