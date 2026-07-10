const CACHE='mks-v11-cache';
const FILES=['./','index.html','manifest.json','css/main.css','css/cards.css','css/folder.css','js/storage.js','js/zip.js','js/media.js','js/folders.js','js/cards.js','js/review.js','js/search.js','js/statistics.js','js/backup.js','js/app.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
