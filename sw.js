/* DAC Hub service worker assets/index-C62qIpUD.js+icons-5735ce35 — generated, do not edit. */
const VERSION = "assets/index-C62qIpUD.js+icons-5735ce35";
const CACHE = 'dac-hub-' + VERSION;
const PRECACHE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/index-C62qIpUD.js",
  "./assets/index-hFsEhtJL.css",
  "./icons/app-192-maskable.png",
  "./icons/app-192.png",
  "./icons/app-512-maskable.png",
  "./icons/app-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function sameOrigin(url) {
  return url.origin === self.location.origin;
}
// Encrypted admin status must always be fresh. Never cache data/ (or the SW itself).
function bypass(url) {
  const path = url.pathname;
  if (path.includes('/data/')) return true;
  if (/(?:^|\/)status\.enc\.json$/.test(path) || /(?:^|\/)status\.json$/.test(path)) return true;
  if (path.endsWith('/sw.js') || path.endsWith('sw.js')) return true;
  return false;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!sameOrigin(url) || bypass(url)) return; // network only (default)

  const nav = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')
    || url.pathname.endsWith('manifest.webmanifest');
  if (nav) {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
