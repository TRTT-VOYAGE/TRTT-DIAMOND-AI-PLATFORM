"use strict";
const CACHE_NAME = "iqra-offline-v1";
const PRECACHE_URLS = [
  "./", "./index.html", "./manifest.webmanifest",
  "./assets/icons/iqra-icon-192.svg", "./assets/icons/iqra-icon-512.svg",
  "./assets/app.css", "./assets/app.js",
  "./assets/iqra-gate.css", "./assets/iqra-gate.js", "./assets/iqra-gate-content.html",
  "./assets/workflow-studio.css", "./assets/ecosystem-portal.css",
  "./assets/workflow-engine.js", "./assets/workflow-studio.js",
  "./assets/iqra-reader.js", "./assets/TRTT-DIAMOND-LOGO-01.png",
  "./iqra-reader.json", "./TANZIL-NOTICE.md"
];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME)
    .then((cache) => cache.addAll(PRECACHE_URLS))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys
      .filter((key) => key.startsWith("iqra-offline-") && key !== CACHE_NAME)
      .map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(caches.match(request).then((cached) => {
    if (cached) return cached;
    return fetch(request).then((response) => {
      if (response.ok && response.type === "basic") {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
      }
      return response;
    }).catch(() => {
      if (request.mode === "navigate") return caches.match("./index.html");
      throw new Error("This resource is not available offline.");
    });
  }));
});
