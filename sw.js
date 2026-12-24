// Service Worker giúp ứng dụng hoạt động ngoại tuyến (Offline PWA) trên Máy tính, iPad & iPhone
// Chiến lược thông minh:
// - Mã nguồn (HTML/JS/CSS/JSON): Network-First -> luôn lấy bản cập nhật mới nhất ngay khi mở web có mạng, mất mạng dùng cache!
// - Thư viện nặng & tài liệu PDF: Cache-First -> tải siêu nhanh sau lần mở đầu tiên!

const CACHE_NAME = 'bmx-support-hub-v44';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon.svg',
  './assets/apple-touch-icon.png',
  './assets/icon-512.png',
  './css/styles.css',
  './assets/vendor/pdf.min.js',
  './assets/vendor/pdf.worker.min.js',
  './assets/vendor/xlsx.full.min.js',
  './assets/vendor/supabase.min.js',
  './js/app.js',
  './js/data/products.js',
  './js/data/library-manifest.js',
  './js/data/official-clsi-eucast.js',
  './js/data/bta3d-error-codes.js',
  './js/data/vitek2-error-codes.js',
  './js/data/vitek-compact-pro-error-codes.js',
  './js/data/virtuo-error-codes.js',
  './js/data/filmarray-error-codes.js',
  './js/data/filmarray-20-error-codes.js',
  './js/data/vidas-kube-error-codes.js',
  './js/data/vitekms-error-codes.js',
  './js/data/maestria-error-codes.js',
  './js/data/seed-troubleshooting.js',
  './js/data/seed-fsca.js',
  './js/data/seed-clsi-eucast.js',
  './js/data/seed-logs.js',
  './js/data/installed-base.js',
  './js/services/db.js',
  './js/services/pdf-service.js',
  './js/services/translate-service.js',
  './js/services/excel-service.js',
  './js/services/ai-service.js',
  './js/services/auth-service.js',
  './js/services/gcs-links.js',
  './js/services/gemini-export-service.js',
  './js/services/github-sync-service.js',
  './js/services/cloud-service.js',
  './js/components/icons.js',
  './js/components/toast.js',
  './js/components/pdf-viewer.js',
  './js/components/translate-modal.js',
  './js/views/auth.js',
  './js/views/dashboard.js',
  './js/views/troubleshooting.js',
  './js/views/fsca-csn.js',
  './js/views/manuals.js',
  './js/views/service-logs.js',
  './js/views/installed-base.js',
  './js/views/clsi-eucast.js',
  './js/views/ai-assistant.js',
  './js/views/settings.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Không cache API gọi ra Supabase hoặc dịch thuật / AI
  if (url.origin !== self.location.origin) return;

  const isHeavyStatic =
    url.pathname.toLowerCase().endsWith('.pdf') ||
    url.pathname.includes('/assets/vendor/') ||
    url.pathname.endsWith('.png') ||
    url.pathname.endsWith('.svg');

  if (isHeavyStatic) {
    // Cache-First cho PDF & thư viện nặng để mở nhanh trên iPhone/Máy tính
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // Network-First + no-cache cho HTML, JS, CSS -> vượt qua bộ đệm 10 phút của GitHub Pages để nhận bản cập nhật ngay lập tức
  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
