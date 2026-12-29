// Lets the hub open offline. Only the encrypted index.html is ever stored here,
// never the unlocked page. The newest version is always tried first, so normal
// content edits need no change to this file.
const CACHE = "rs-hub-v1";
const SHELL = ["./", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-180.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "no-cache" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("rs-hub-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Page: newest from the network; saved copy if offline or slower than 5 seconds.
async function page(e) {
  const cache = await caches.open(CACHE);
  const fresh = fetch("./", { cache: "no-cache" }).then(async r => {
    if (r.ok) await cache.put("./", r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  const saved = await cache.match("./");
  if (!saved) return fresh;
  const slow = new Promise(done => setTimeout(done, 5000, saved));
  return Promise.race([fresh.then(r => (r.ok ? r : saved), () => saved), slow]);
}

// Styles, scripts, fonts, pictures: saved copy right away, refreshed in the background.
async function asset(e) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(e.request);
  const fresh = fetch(e.request).then(async r => {
    if (r.status === 200 || r.type === "opaque") await cache.put(e.request, r.clone());
    return r;
  });
  if (!saved) return fresh;
  e.waitUntil(fresh.catch(() => {}));
  return saved;
}

self.addEventListener("fetch", e => {
  const { request: r } = e, url = new URL(r.url), scope = new URL(self.registration.scope);
  if (r.method !== "GET") return;
  if (r.mode === "navigate") {
    if (url.origin === scope.origin && [scope.pathname, scope.pathname + "index.html"].includes(url.pathname)) e.respondWith(page(e));
    return;
  }
  const sameSite = url.origin === scope.origin && url.pathname.startsWith(scope.pathname);
  if (["script", "style", "font"].includes(r.destination) || (sameSite && ["image", "manifest"].includes(r.destination))) e.respondWith(asset(e));
});
