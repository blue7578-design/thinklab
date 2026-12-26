// 생각을 키워요 PWA 서비스 워커
// 수정 후 앱에 새 버전을 반영하려면 아래 CACHE_VERSION 숫자만 올려주세요 (예: v1 -> v2)
const CACHE_VERSION = 'thinklab-main-watercolor-5-journal-park-09-navB1-today1';

const CORE_ASSETS = [
  './playground/wash/pad.webp','./playground/wash/boulder.webp',
  './playground/wash/heart.webp','./playground/wash/oak.webp','./playground/wash/rider0.webp','./playground/wash/rider1.webp','./playground/wash/rider2.webp','./playground/wash/rider3.webp','./playground/wash/rider4.webp','./playground/wash/rider5.webp',
  './playground/wash/cabin.webp','./playground/wash/plank.webp','./playground/wash/pony.webp','./playground/wash/rim.webp','./playground/wash/rose.webp','./playground/wash/sky.webp','./playground/wash/spokes.webp','./playground/wash/stand.webp','./playground/wash/track.webp','./playground/wash/wagon.webp',
  './playground/wash/apple.webp','./playground/wash/basket.webp','./playground/wash/bear.webp','./playground/wash/cat.webp','./playground/wash/chest.webp','./playground/wash/chick.webp','./playground/wash/dog.webp','./playground/wash/frog.webp','./playground/wash/home.webp','./playground/wash/horse.webp','./playground/wash/meadow.webp','./playground/wash/panda.webp','./playground/wash/paper.webp','./playground/wash/plane.webp','./playground/wash/pond.webp','./playground/wash/rabbit.webp','./playground/wash/train.webp','./playground/wash/tree.webp',
  './playground/park.css','./playground/park.js','./playground/park-title.woff','./playground/park-grain.svg','./playground/park-background.webp','./playground/rides.webp','./playground/activity1.html','./playground/activity2.html','./playground/activity3.html','./playground/activity4.html','./playground/activity5.html','./playground/activity6.html','./playground/activity7.html','./playground/activity8.html','./playground/activity9.html','./playground/activity10.html','./playground/activity11.html','./playground/activity12.html',
  './journal-art/0.webp','./journal-art/1.webp','./journal-art/2.webp','./journal-art/title.woff','./journal-art/grain.svg',
  './arcade-link.js','./arcade-link.css',
  './awards/main.js','./awards/play.js','./playground/home.html',
  './shape/banner.webp',
  './images/treehouse.webp',
  './math/banner.webp',
  './images/clock.webp',
  './logic/banner.webp',
  './images/attic.webp',
  './images/meadow.webp',

  './',
  './index.html',
  './tablet-board.js', './study.css', './study.js', './shape/guides.js', './logic/guides.js', './math/guides.js', './journal.js','./journal.js?v=21', './book.js', './book.css',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './images/banner.jpg',
  './images/card-shape.png',
  './images/card-math.png',
  './images/card-logic.png',
  './shape/home.html',
  './shape/common.css',
  './shape/catalog.js',
  './shape/common.js',
  './math/home.html',
  './math/common.css',
  './math/common.js',
  './logic/home.html',
  './logic/common.css',
  './logic/common.js'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => {
      return Promise.allSettled(
        CORE_ASSETS.map((url) => cache.add(url).catch(() => null))
      );
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => (key.startsWith('thinking-series-') || key === 'thinklab-math48-thinklab-main-1' || key.startsWith('thinklab-main-watercolor-')) && key !== CACHE_VERSION).map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// 네트워크 우선(Network-First) 전략: 온라인이면 항상 최신 수정본을 받아오고, 오프라인이면 캐시 사용
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
