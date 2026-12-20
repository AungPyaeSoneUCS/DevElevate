"use client";

import { useEffect } from "react";

/**
 * DevElevate does not use a service worker. Older Vite builds did, and a
 * stale registration can keep serving cached login pages after a rebuild.
 * Remove any leftover registration and cache once the app loads.
 */
export default function ServiceWorkerCleanup() {
  useEffect(() => {
    if (!("serviceWorker" in navigator) || !("caches" in window)) return;

    async function cleanup() {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((registration) => registration.unregister()));

        const cacheKeys = await caches.keys();
        await Promise.all(cacheKeys.map((key) => caches.delete(key)));
      } catch {
        // Ignore cleanup failures; the app still loads normally over the network.
      }
    }

    void cleanup();
  }, []);

  return null;
}
