const NEW_ORIGIN = "https://werrad.io/?from=rad";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      } catch {}
      try {
        await self.clients.claim();
        const clientsList = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
        for (const client of clientsList) {
          client.postMessage({ type: "WERRADIO_MOVED", url: NEW_ORIGIN });
        }
      } catch {}
      try {
        await self.registration.unregister();
      } catch {}
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.mode === "navigate") {
    event.respondWith(fetch(req).catch(() => caches.match(req)));
  }
});
