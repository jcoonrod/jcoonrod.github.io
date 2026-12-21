cacheName='j1';
const URLS = [
	'./',
	"./freecell2.js",
	"./index.html",
	"./help.html",
	"./mahjong/index.html",
	"./mahjong/mahjong.js",
	"./mahjong/mahjong.css",
	"./mahjong/help.html",
	"./pyramid/index.html",
	"./pyramid/pyramid2.js",
	"./pyramid/help.html",
	"./spider/index.html",
	"./spider/spider2.js",
	"./spider/help.html",
  "./classic/index.html",
  "./classic/classic2.js",
  "./classic/help.html",
  "./back192.png",
  "./back512.png",
  "./back.jpg",
  "./manifest.json",
  './style.css',
  './sw.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(URLS);
  })());
});

self.addEventListener('fetch', function (e) {
  e.respondWith(
      fetch(e.request).catch(function() {
          return caches.match(e.request,{'ignoreSearch':true})
      })
  )
})

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keyList) => {
    Promise.all(keyList.map((key) => {
      if (key === cacheName) { return; }
      caches.delete(key);
    }))
  }));
});
