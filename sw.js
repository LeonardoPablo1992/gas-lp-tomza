/* Service worker de Gas TOMZA: la página abre rápido y funciona sin conexión. */
const VERSION = 'tomza-v6';
const CORE = [
  './', 'index.html', 'manifest.webmanifest',
  'assets/logo-tomza.png', 'assets/hero-pipa.jpg', 'assets/logo-figra-gas.jpg', 'assets/logo-gas-conin.png',
  'assets/fonts/montserrat-latin-500-normal.woff2', 'assets/fonts/montserrat-latin-700-normal.woff2', 'assets/fonts/montserrat-latin-800-normal.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // Página: primero la red (siempre lo más nuevo); si no hay señal, la copia guardada.
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put('index.html', copy)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  // Imágenes, fuentes e iconos: copia guardada y se actualiza en segundo plano.
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
