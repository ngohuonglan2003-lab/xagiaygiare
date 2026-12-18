/* Service worker web khách lẻ: chỉ để cài như app + mở được khi mạng chập chờn.
   Luôn lấy bản mới từ mạng trước (giá, size luôn mới); mất mạng mới dùng bản đã lưu. */
const CACHE = 'shop-v1';
const CORE = ['./', './index.html', './products.js', './manifest.webmanifest', './icon-192.png?v=1', './icon-512.png?v=1'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // Sheet, ảnh, Apps Script: để trình duyệt tự xử lý
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
