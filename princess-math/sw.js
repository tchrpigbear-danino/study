/* 오프라인에서도 열리도록 앱 파일을 기기에 저장해 둔다 (저장본을 먼저 쓰고, 뒤에서 새 파일로 바꿔 둠)
   새 버전은 CACHE 이름을 올리면 받는다. 이때 브라우저에 남은 옛 파일(HTTP 캐시)이 아니라 서버의 새 파일을 받는다 */
const CACHE = 'princess-math-v16';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'assets/fonts/jua-korean-400-normal.woff2', 'assets/fonts/jua-latin-400-normal.woff2', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/icon-180.png',
  'art/doll4.js', 'art/gowns.js', 'art/presets4.js', 'art/scenes.js', 'art/scenes2.js', 'art/pets.js',
  'js/state.js', 'js/catalog.js', 'js/sfx.js', 'js/mathart.js', 'js/mathart2.js', 'js/problems.js', 'js/p11.js', 'js/p12.js', 'js/p21.js', 'js/p22.js', 'js/app.js', 'js/quiz.js', 'js/screens.js', 'js/limit.js', 'js/cloud.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
