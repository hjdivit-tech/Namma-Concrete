/* Namma Concrete service worker (PWA / browser install only).
 * The Android app bundles everything, so app.js skips registering this there.
 * Bump CACHE_VERSION whenever any site file changes. */
const CACHE_VERSION = "nc-v11";
const CORE = [
  "./",
  "./index.html",
  "./nc.css",
  "./icons.js",
  "./portal.js",
  "./portal-config.js",
  "./orderform.js",
  "./home.js",
  "./app.js",
  "./drum.js",
  "./manifest.webmanifest",
  "./vendor/fonts/fonts.css",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./Assests/logo-trim.png",
  "./Assests/logo-hassan.png",
  "./Assests/logo-drum.png",
  "./Assests/desi-machines-mr-70c-transit-mixer-featured.webp",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // maps, wa.me, etc. go straight to network

  // Pages: network first, fall back to cache so the app opens offline
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match("./index.html")))
    );
    return;
  }

  // Everything else: cache first, then network (and remember it)
  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
    )
  );
});
