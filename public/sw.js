/* Minimal service worker so Burger Hunger meets Chromium installability.
   Empty fetch listener keeps network browser-default (no failed respondWith). */
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  /* Intentionally empty — do not call respondWith. */
});
