// Cache les fichiers de l'app pour qu'elle s'ouvre même hors connexion.
// Changer VERSION à chaque mise en ligne pour forcer la mise à jour sur les téléphones.
const VERSION = "ml-v4";
const FILES = ["./", "index.html", "style.css", "app.js", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "logo-mark.png", "logo-word.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
// Réseau d'abord (pour voir les nouvelles versions), cache si hors ligne.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(k => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
