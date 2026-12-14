self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await caches.delete('dsbeef-bc3c70d92b26');
    await self.registration.unregister();
  })());
});
