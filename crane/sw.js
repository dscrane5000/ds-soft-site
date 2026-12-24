/* v2 (2026-12-24): 뒤로가기 종료 확인 즉시 종료 수정, 데이터 파일은 서버에서 바로 받는다 */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(function () { return new Response('', { status: 503 }); })); }
});
