/* Service worker web CTV: chỉ để cài như app + mở được khi mạng chập chờn.
   Luôn lấy bản mới từ mạng trước (đơn/kho luôn mới); mất mạng mới dùng bản đã lưu. */
const CACHE = 'ctv-v2';
const CORE = ['./', './index.html', './config.js', './manifest.webmanifest', './icon-192.png?v=2', './icon-512.png?v=2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // API Google, ảnh, GHTK: để trình duyệt tự xử lý
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
