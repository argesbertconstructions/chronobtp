// ChronoBTP © 2026 Adrien Robert — service worker minimal (permet l'installation sur Android)
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { /* réseau uniquement : les données restent toujours à jour */ });
