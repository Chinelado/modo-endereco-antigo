/* Endereço antigo do MODO: substitui o service worker do app antigo, apaga o cache e se desliga.
   Depois recarrega as janelas abertas, que caem na página de mudança de endereço (index.html). */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
