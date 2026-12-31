// NEXERA — çevrimdışı ve hız için hizmet çalışanı.
// Sayfalar: önce ağ (her zaman en güncel), ağ yoksa son kaydedilen hâli, o da yoksa çevrimdışı sayfası.
// Görsel/kod/yazı tipi: hemen kayıttan göster, arka planda yenile. Büyük 3B/video dosyaları ve /api/ kaydedilmez.
const SURUM = 'nx-v1';
const SAYFA = SURUM + '-sayfa', DOSYA = SURUM + '-dosya';
const ON = ['/cevrimdisi/', '/ikon/ikon-192.png', '/manifest.webmanifest'];
const SINIR = { [SAYFA]: 30, [DOSYA]: 120 };

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SAYFA).then(c => c.addAll(ON)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => !k.startsWith(SURUM)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function kirp(ad) {
  const c = await caches.open(ad); const ks = await c.keys();
  for (let i = 0; i < ks.length - SINIR[ad]; i++) await c.delete(ks[i]);
}
const BUYUK = /\.(glb|mp4|webm|wasm|usdz|pdf)$|^\/(sekans|3d|daire\/m|model|medya)\//;

self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const ayni = u.origin === self.location.origin;
  const font = /^https:\/\/fonts\.(gstatic|googleapis)\.com$/.test(u.origin);
  if (!ayni && !font) return;
  if (ayni && (u.pathname.startsWith('/api/') || u.pathname === '/sw.js' || u.pathname === '/port/durum.json' || BUYUK.test(u.pathname))) return;
  if (r.mode === 'navigate' || (r.headers.get('accept') || '').includes('text/html')) {
    e.respondWith((async () => {
      try {
        const yanit = await fetch(r);
        if (yanit.ok && ayni) { const c = await caches.open(SAYFA); c.put(u.pathname, yanit.clone()).then(() => kirp(SAYFA)); }
        return yanit;
      } catch (_) {
        return (await caches.match(u.pathname, { cacheName: SAYFA })) || (await caches.match('/cevrimdisi/')) || Response.error();
      }
    })());
    return;
  }
  if (/\.(webp|jpg|jpeg|png|avif|svg|ico|js|css|woff2|json|webmanifest)$/.test(u.pathname) || font) {
    e.respondWith((async () => {
      const c = await caches.open(DOSYA); const kayit = await c.match(r);
      const ag = fetch(r).then(y => { if (y.ok || y.type === 'opaque') c.put(r, y.clone()).then(() => kirp(DOSYA)); return y; }).catch(() => kayit);
      return kayit || ag;
    })());
  }
});
