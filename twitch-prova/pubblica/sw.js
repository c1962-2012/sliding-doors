// Save That Second: tiene nel computer la versione installata dell'app.
// Il cliente usa sempre la versione che ha finché non sceglie "Aggiorna" (l'app allora svuota la copia e ricarica).
// version.json arriva sempre da internet: serve a sapere se c'è una versione nuova.
// Sul computer di prova (localhost) la copia è spenta, a meno che la pagina non la accenda (per i test).
const CACHE = "sts-app";
let useCache = null; // null = non ancora deciso

async function cacheOn() {
  if (useCache !== null) return useCache;
  if (self.location.hostname !== "localhost" && self.location.hostname !== "127.0.0.1") return (useCache = true);
  try { const c = await caches.open(CACHE); const r = await c.match("__sts_mode"); useCache = !!(r && (await r.text()) === "on"); } catch (e) { useCache = false; }
  return useCache;
}

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("message", e => {
  if (e.data && e.data.cmd === "mode") {
    useCache = !!e.data.on;
    e.waitUntil(caches.open(CACHE).then(c => c.put("__sts_mode", new Response(useCache ? "on" : "off"))));
  }
});

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  if (/\/(version\.json|sw\.js|log)$/.test(url.pathname)) return; // sempre da internet
  e.respondWith((async () => {
    if (!(await cacheOn())) return fetch(req);
    const c = await caches.open(CACHE);
    const hit = await c.match(req);
    if (hit) return hit;
    const res = await fetch(req.url, { cache: "reload" });
    if (res && res.ok) c.put(req, res.clone());
    return res;
  })());
});
