const prefix = 'me-too-' + self.registration.scope + ':'
const cacheName = prefix + 'f0a53059966ee6'
const files = ["app.css","app.js","icon-180.png","icon-192.png","icon-512.png","index.html","italic.woff2","manifest.webmanifest","manrope-license.txt","manrope.woff2","mark.svg","newsreader-license.txt","roman.woff2","images/andes.webp","images/camp.webp","images/clouds.webp","images/creditos.txt","images/forest.webp","images/hero.webp","images/lobitos.webp","images/loom.webp","images/mirador.webp","images/portrait.webp","images/quito.webp","images/sea.webp","images/volcan.webp"]
self.addEventListener('install', (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName)
      await cache.addAll(
        files.map((path) => new Request(new URL(path, self.registration.scope), { cache: 'reload' })),
      )
      await self.skipWaiting()
    })(),
  ),
)
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      await Promise.all(
        (await caches.keys())
          .filter((k) => k.startsWith(prefix) && k !== cacheName)
          .map((k) => caches.delete(k)),
      )
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (event) => {
  const r = event.request
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName)
      const hit = await cache.match(
        r.mode === 'navigate' && new URL(r.url).pathname === new URL(self.registration.scope).pathname
          ? 'index.html'
          : r,
        { ignoreSearch: true },
      )
      return hit || fetch(r)
    })(),
  )
})
