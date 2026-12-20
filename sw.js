/* Service worker de Volvete Dirigente. Version de la compilacion: af9765ed90 */
const CACHE = 'vd-af9765ed90';
const PRECACHE = ['./', 'volvete-dirigente.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).catch(() => {}));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('vd-') === 0 && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);
  // paginas: red primero, copia guardada si no hay conexion
  if(req.mode === 'navigate'){
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match('volvete-dirigente.html') || caches.match('./'))));
    return;
  }
  // mismo origen y recursos externos (tipografias, banderas): usar copia y refrescar en segundo plano
  if(url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com|flagcdn\.com/.test(url.hostname)){
    e.respondWith(caches.match(req).then(hit => {
      const red = fetch(req).then(r => { if(r && (r.ok || r.type === 'opaque')){ const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; }).catch(() => hit);
      return hit || red;
    }));
  }
});
