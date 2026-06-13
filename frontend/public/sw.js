const CACHE_NAME = 'krishi-mitra-v4';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/static/js/main.chunk.js',
  '/static/js/bundle.js',
  '/static/css/main.chunk.css',
  '/manifest.json',
];

// Crop data to cache for offline use
const OFFLINE_FALLBACK = `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><title>Krishi Mitra — Offline</title>
<style>
  body { font-family: sans-serif; display:flex; align-items:center; justify-content:center; min-height:100vh; margin:0; background:#f0fdf4; }
  .card { background:#fff; border-radius:20px; padding:40px; text-align:center; max-width:400px; box-shadow:0 4px 24px rgba(0,0,0,.10); }
  h1 { color:#1b4332; font-size:24px; margin-bottom:8px; }
  p { color:#6b7280; line-height:1.6; }
  .icon { font-size:60px; margin-bottom:16px; }
  button { margin-top:20px; padding:12px 28px; background:#2d6a4f; color:#fff; border:none; border-radius:10px; font-size:15px; cursor:pointer; }
</style>
</head>
<body>
<div class="card">
  <div class="icon">🌱</div>
  <h1>Krishi Mitra</h1>
  <p>You are currently offline. Some features require internet connection.</p>
  <p style="margin-top:12px">Basic crop information is available offline. Connect to internet for AI chat, weather & live prices.</p>
  <button onclick="window.location.reload()">Try Again</button>
</div>
</body>
</html>`;

// Install — cache static assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(STATIC_ASSETS).catch(() => {});
    })
  );
  self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch — network first, cache fallback
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET and API requests (always network)
  if (request.method !== 'GET' || url.pathname.startsWith('/api/')) return;

  event.respondWith(
    fetch(request)
      .then(response => {
        // Cache successful responses
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
        }
        return response;
      })
      .catch(() =>
        caches.match(request).then(cached => {
          if (cached) return cached;
          if (request.headers.get('accept')?.includes('text/html')) {
            return new Response(OFFLINE_FALLBACK, { headers: { 'Content-Type': 'text/html' } });
          }
        })
      )
  );
});

// Background sync for offline messages
self.addEventListener('sync', event => {
  if (event.tag === 'sync-messages') {
    // Could sync offline messages when back online
  }
});

// Push notifications
self.addEventListener('push', event => {
  const data = event.data?.json() || { title: 'Krishi Mitra', body: 'Farming reminder!' };
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: '/icon-192.svg',
      badge: '/icon-192.svg',
      tag: 'krishi-notification',
      data: { url: data.url || '/' }
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data.url || '/'));
});
