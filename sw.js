/* Офлайн-режим. Файлы тренажёра берутся из сети (так всегда свежая версия), а без сети или при медленной сети —
   из копии на устройстве. Список файлов для первой копии берётся из index.html, так что при новых data/*.js
   этот файл править не нужно. Запросы к api.github.com (синхронизация) не трогаем. Файл одинаковый у обоих тренажёров. */
const CACHE = 'app:' + new URL(self.registration.scope).pathname;
const WAIT = 3000; // столько ждём сеть, потом отдаём копию

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  const r = await fetch('./', { cache: 'no-cache' });
  if (r.ok) {
    const html = await r.clone().text();
    await c.put('./', r);
    const own = [...html.matchAll(/(?:src|href)="([^":?#]+\.(?:js|css|png|webmanifest|json|svg))"/g)].map(m => m[1]);
    await Promise.all([...new Set(own)].map(u => fetch(u, { cache: 'no-cache' }).then(x => x.ok ? c.put(u, x) : null).catch(() => null)));
  }
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) e.respondWith(fresh(req, url));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(kept(req));
});

async function fresh(req, url) {
  const c = await caches.open(CACHE);
  const key = req.mode === 'navigate' ? './' : url.origin + url.pathname;
  const net = fetch(req.mode === 'navigate' ? url.origin + url.pathname : req, { cache: 'no-cache' })
    .then(r => { if (r.ok) c.put(key, r.clone()); return r; });
  const hit = await c.match(key);
  if (!hit) return net.catch(async () => (await c.match('./')) || Response.error());
  return Promise.race([net.catch(() => hit), new Promise(res => setTimeout(() => res(hit), WAIT))]);
}

async function kept(req) {
  const c = await caches.open(CACHE);
  const hit = await c.match(req);
  if (hit) return hit;
  try { const r = await fetch(req); if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }
  catch (e) { return Response.error(); }
}
