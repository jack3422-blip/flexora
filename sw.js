const V = 'flexora-v25';
const CORE = ['./', 'index.html', 'exercises.js', 'bank.js', 'bank-loader.js', 'lang-loader.js', 'lang-ar.js', 'lang-ru.js', 'lang-es.js', 'lang-fr.js', 'lang-de.js', 'figures.js', 'fig.js?v=7', 'poses-data.js?v=5', 'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const isVideo = /\.mp4$/.test(r.url);
  if (isVideo) return; // let the browser stream videos (range requests)
  // network first for the app shell so updates arrive, fall back to cache offline
  e.respondWith(
    fetch(r).then(res => {
      const copy = res.clone();
      caches.open(V).then(c => c.put(r, copy));
      return res;
    }).catch(() => caches.match(r).then(m => m || caches.match('index.html')))
  );
});
