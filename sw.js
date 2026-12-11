// Cache les fichiers de l'app pour qu'elle s'ouvre même hors connexion.
// Changer VERSION à chaque mise en ligne pour forcer la mise à jour sur les téléphones.
const VERSION = "ml-v25";
const EXT = "ml-ext"; // bibliothèques (cdnjs) et tuiles de carte déjà affichées : disponibles hors connexion
const FILES = ["./", "index.html", "style.css", "app.js", "routes.js", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "logo-mark.png", "logo-word.png", "bracelet.png", "ob-1.jpg", "ob-2.jpg", "ob-3.jpg", "ob-4.jpg"];
// cache:"reload" / "no-cache" : GitHub Pages garde les fichiers 10 min dans le cache du navigateur,
// ce qui mélangeait l'ancien app.js et le nouveau index.html. On revérifie toujours auprès du serveur.
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== EXT).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = e.request.url;
  // Leaflet, QR code et tuiles OpenStreetMap : cache d'abord (ouvrir les cartes une fois avant une démo sans réseau)
  if (/^https:\/\/(cdnjs\.cloudflare\.com|tile\.openstreetmap\.org)\//.test(u)) {
    e.respondWith(caches.open(EXT).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok || r.type === "opaque") c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (!u.startsWith(self.location.origin)) return;
  // Fichiers de l'app : réseau d'abord (pour voir les nouvelles versions), cache si hors ligne.
  e.respondWith(fetch(u, { cache: "no-cache" }).then(r => { const c = r.clone(); caches.open(VERSION).then(k => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
