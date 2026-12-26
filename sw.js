// Keeps the site opening when the internet is weak or off. Online visitors always get the newest page.
const CACHE = "techhub-v2";
const FILES = ["/", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png", "/app.js?v=b922132a", "/app.css?v=082899ad", "/img-f09f335d.webp", "/img-c85ab6f6.webp"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
async function keep(key, res) {
  const c = await caches.open(CACHE);
  // drop older versions of the same file
  const path = new URL(key, location.origin).pathname;
  for (const r of await c.keys()) if (new URL(r.url).pathname === path) await c.delete(r);
  await c.put(key, res);
}
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/")) return;
  const page = url.pathname === "/" || url.pathname === "/index.html";
  const asset = /^\/(app\.(js|css)|pdf-fonts\.js|img-\w+\.\w+|font-\w+\.woff2)$/.test(url.pathname);
  if (!page && !asset && !FILES.includes(url.pathname)) return;
  const key = page ? "/" : url.pathname + url.search;
  const net = () => fetch(e.request).then((res) => { if (res.ok) e.waitUntil(keep(key, res.clone())); return res; });
  // versioned files never change, so use the saved copy and save the visitor's data
  if (asset) e.respondWith(caches.match(key).then((hit) => hit || net()));
  else e.respondWith(net().catch(() => caches.match(key)));
});
