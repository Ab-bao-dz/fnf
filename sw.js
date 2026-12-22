var CACHE_NAME = 'fnf-garcello-v1';
var ASSETS = [
  './',
  './index.html',
  './style.css',
  './game.js',
  './chart-data.js',
  './note-atlas-data.js',
  './char-atlas-data.js',
  './audio-headache.js',
  './audio-nerves.js',
  './audio-release.js',
  './audio-fading.js',
  './assets/icons/iconGrid.png',
  './assets/img/garStage.png',
  './assets/img/fading.png',
  './assets/img/menuBG.png',
  './assets/notes/NOTE_assets.png',
  './assets/notes/NOTE_assets.xml',
  './assets/characters/garcello/normal.png',
  './assets/characters/garcello/normal.xml',
  './assets/characters/garcello/weak.png',
  './assets/characters/garcello/weak.xml',
  './assets/characters/garcello/dead.png',
  './assets/characters/garcello/dead.xml',
  './assets/characters/bf/bf.png',
  './assets/characters/bf/bf.xml'
];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('fetch', function(e) {
  e.respondWith(
    caches.match(e.request).then(function(res) {
      return res || fetch(e.request).then(function(fetchRes) {
        return caches.open(CACHE_NAME).then(function(cache) {
          cache.put(e.request, fetchRes.clone());
          return fetchRes;
        });
      });
    })
  );
});
