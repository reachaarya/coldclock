// The service worker: a small script the browser keeps running beside the site so ColdClock
// still opens with no internet.
//
// In plain English:
// 1. On the first visit it saves a copy of every file the site needs (the FILES list below).
// 2. After that, pages load from the saved copy first. No connection needed, and it's faster on
//    a weak one. Only a file that isn't saved is fetched from the network.
// 3. Weather, ZIP and alert requests go to other websites, and those are never saved here.
//    js/forecast.js keeps its own copy of the forecast, with the time it was fetched, so an old
//    forecast is always labeled as old.
//
// IMPORTANT: change VERSION on every deploy ("cc-v1" -> "cc-v2"). People who already visited keep
// seeing the old files until this number changes.
// test/offline.test.mjs fails if a file is missing from FILES or no longer exists.

const VERSION = "cc-v3";

const FILES = [
  "./",
  "./index.html",
  "./app.html",
  "./card.html",
  "./how.html",
  "./manifest.webmanifest",
  "./css/tokens.css",
  "./css/base.css",
  "./css/components.css",
  "./css/landing.css",
  "./css/app.css",
  "./css/print.css",
  "./js/alerts.js",
  "./js/app.js",
  "./js/chart.js",
  "./js/checkin.js",
  "./js/demo.js",
  "./js/estimate.js",
  "./js/forecast.js",
  "./js/geo.js",
  "./js/i18n.js",
  "./js/landing.js",
  "./js/model.js",
  "./js/plan.js",
  "./js/sensor.js",
  "./js/store.js",
  "./js/strings/en.js",
  "./js/strings/es.js",
  "./assets/icon.svg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png",
  "./assets/fonts/inter-var.woff2",
];

// While developing on this computer, try the network first so edits show up on reload.
const DEV = ["localhost", "127.0.0.1"].includes(self.location.hostname);

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    // "reload" skips the browser's own cache, so a new version never saves an old file.
    // addAll is all-or-nothing: if one file fails, the previous version stays in charge.
    await cache.addAll(FILES.map((url) => new Request(url, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    // github.io addresses are shared between projects, so only delete our own old caches.
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith("cc-") && n !== VERSION).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return; // other sites: network only
  event.respondWith(DEV ? networkFirst(request) : cacheFirst(request));
});

// ignoreSearch: app.html?demo=1 and card.html?lang=es are the same saved files.
const saved = async (request) => (await caches.open(VERSION)).match(request, { ignoreSearch: true });

async function cacheFirst(request) {
  return (await saved(request)) || fetch(request);
}

async function networkFirst(request) {
  try {
    return await fetch(request);
  } catch (error) {
    const copy = await saved(request);
    if (copy) return copy;
    throw error;
  }
}
