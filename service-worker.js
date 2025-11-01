self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('accountant-cache').then(cache => {
      return cache.addAll([
        '/',
        '/index.html',
        '/manifest.json',
        '/js/jspdf.umd.min.js',
        '/js/jspdf.plugin.autotable.min.js',
        '/icons/icon.png'
      ]);
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request))
  );
});