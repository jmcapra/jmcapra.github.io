const VERSION = "87467d9f5bf049a1";
const FILES = ["assets/index-DqtjSoCu.css","assets/index-EMsyKfSV.js","fonts/cormorant-garamond-500.ttf","fonts/cormorant-garamond-600.ttf","fonts/dm-sans-400.ttf","fonts/dm-sans-600.ttf","fonts/licenses/Cormorant-Garamond.txt","fonts/licenses/DM-Sans.txt","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
/* VERSION and FILES are generated from the production build by Vite. */
const scope = self.registration.scope;
const prefix = 'boxcar-bonanza:' + scope + ':';
const cacheName = prefix + VERSION;
const index = new URL('index.html', scope).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(FILES.map(file => new Request(new URL(file, scope), { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key =>
      (key.startsWith(prefix) && key !== cacheName) ||
      (new URL(scope).pathname === '/' && /^boxcar-bonanza-v\d+$/.test(key)));
    await Promise.all(old.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (request.mode === 'navigate') {
      try {
        return await fetch(request);
      } catch {
        return await cache.match(index, { ignoreVary: true }) ?? Response.error();
      }
    }
    return await cache.match(request, { ignoreVary: true }) ?? fetch(request);
  })());
});
