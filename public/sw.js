const CACHE_NAME = "senju-void-shell-v2";
const SHELL = ["/", "/offline.html", "/favicon.svg", "/manifest.webmanifest"];
// Cache the shell plus the hashed build assets the home page references,
// so the page is styled and interactive offline after one visit.
async function precache() {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(SHELL);
  const html = await (await cache.match("/")).text();
  await cache.addAll([...new Set(html.match(/\/_astro\/[^"']+/g) || [])]);
}
async function store(request, response) {
  if (!response.ok) return;
  const copy = response.clone(); // clone before the page consumes the body
  const cache = await caches.open(CACHE_NAME);
  await cache.put(request, copy);
}
self.addEventListener("install", event => event.waitUntil(precache().then(() => self.skipWaiting())));
self.addEventListener("activate", event => event.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith("senju-void-shell-") && k !== CACHE_NAME).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  const network = () => fetch(request).then(response => {
    event.waitUntil(store(request, response));
    return response;
  });
  if (request.mode === "navigate") {
    event.respondWith(network().catch(async () => (await caches.match(request)) || (await caches.match("/offline.html"))));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || network()));
});
