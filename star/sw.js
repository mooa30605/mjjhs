/* 看過的檔案留在裝置裡：第二次打開不用再下載，斷網也能讀。換版時改 V，舊檔會自動清掉 */
const V = 'mz-star-33452931', FIRST = ['./', 'star.css', 'sky.js', 'star.js', 'a/skydata.js', 'a/links.js', 'a/moon.webp', 'isle/store.js', 'f/title.woff2', 'f/body.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FIRST.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('mz-star-') && n != V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const q = e.request, u = new URL(q.url); if (q.method != 'GET' || u.origin != location.origin || !u.pathname.startsWith(new URL('./', location).pathname)) return;
  e.respondWith(caches.open(V).then(async c => { const h = await c.match(q, { ignoreSearch: true }); if (h) return h; const r = await fetch(q); if (r.ok && r.status == 200) c.put(q, r.clone()); return r; })); });
