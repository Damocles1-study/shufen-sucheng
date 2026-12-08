/* 离线缓存：同源文件优先用缓存，后台更新 */
const V = 'sf-v3';
const CORE = ['./', 'index.html', 'assets/css/app.css', 'assets/js/app.js', 'assets/js/vis.js', 'data/meta.js', 'data/learn.js', 'data/p1.js', 'data/p2.js', 'data/p3.js', 'data/p4.js', 'data/p5.js', 'data/exams.js', 'data/cheat.js', 'data/life.js', 'data/enhance.js', 'assets/js/sketch.js', 'assets/img/icon.svg', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(r);
    const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
