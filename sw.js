const CACHE_NAME = 'baronauts7-shell-v2';
const APP_SHELL = [
  './',
  './index.html',
  './humanizer.html',
  './logbook.html',
  './riset-klinis.html',
  './manifest.json',
  './Baronauts7%20Gold%20clear%20logo.png'
];
const BYPASS_HOSTS = [
  'script.google.com',
  'script.googleusercontent.com',
  'generativelanguage.googleapis.com',
  'api.crossref.org',
  'www.ebi.ac.uk',
  'api.open-meteo.com',
  'nominatim.openstreetmap.org',
  'api.bigdatacloud.net'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.allSettled(APP_SHELL.map(url => cache.add(url)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (BYPASS_HOSTS.some(h => url.hostname.endsWith(h))) return;

  // HTML & navigasi: network-first supaya pembaruan GitHub Pages langsung masuk, fallback cache saat offline
  if (req.mode === 'navigate' || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(req).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  // Aset lokal: cache-first lalu perbarui di latar belakang
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then(hit => {
        const net = fetch(req).then(res => {
          if (res.ok) caches.open(CACHE_NAME).then(c => c.put(req, res.clone()));
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
  }
});
