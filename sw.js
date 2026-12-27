// Offline-Betrieb. Bei jeder Veröffentlichung VERSION hochzählen, dann laden alle Geräte die neue Fassung.
const VERSION = 'pruefstand-1.0.2';
const DATEIEN = ['./', 'index.html', 'css/app.css', 'manifest.webmanifest', 'data/inhalte.json', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/korrekturrand-192.png', 'icons/tinte-192.png', 'icons/eins-192.png', 'icons/rack-192.png',
  ...['app', 'ansichten', 'pruefung', 'sitzung', 'plan', 'inhalt', 'store', 'sync', 'fsrs', 'rechnen', 'md', 'ui', 'util', 'willkommen'].map((x) => `js/${x}.js`)];
self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(DATEIEN.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
// Nur eigene Caches löschen: Auf github.io teilen sich alle Apps eines Kontos denselben Speicher
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('pruefstand-') && x !== VERSION).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async (c) => { const da = await c.match(e.request, { ignoreSearch: true }); if (da) return da; try { return await fetch(e.request); } catch { return e.request.mode === 'navigate' ? c.match('index.html') : Response.error(); } }));
});
