/*
 * Placeholder service worker for the old Vite build.
 * DevElevate does not use a service worker. When a browser requests /sw.js
 * during an update check, this worker installs, clears legacy caches and
 * unregisters itself. Normal fetch requests are left to the network.
 */

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
    })(),
  );
});
