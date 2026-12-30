/* 同一账号的多个项目共享一个来源。只维护本安装路径下的缓存。 */
const ROOT = self.registration.scope;
const PREFIX = 'shufen-sucheng:' + ROOT + ':';
const V = PREFIX + '4';
const CORE = ['./', 'index.html', 'assets/css/app.css', 'assets/js/app.js', 'assets/js/vis.js', 'data/meta.js', 'data/learn.js', 'data/p1.js', 'data/p2.js', 'data/p3.js', 'data/p4.js', 'data/p5.js', 'data/exams.js', 'data/cheat.js', 'data/life.js', 'data/enhance.js', 'assets/js/sketch.js', 'assets/img/icon.svg', 'manifest.webmanifest'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(V).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const MATH = [
  'https://cdn.staticfile.net/KaTeX/0.16.9/',
  'https://cdn.bootcdn.net/ajax/libs/KaTeX/0.16.9/',
  'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/',
  'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/',
  'https://unpkg.com/katex@0.16.9/dist/'
];
self.addEventListener('fetch', event => {
  const r = event.request;
  if (r.method !== 'GET' || !(r.url.startsWith(ROOT) || MATH.some(base => r.url.startsWith(base)))) return;
  // 命中时优先返回本地副本，后台刷新失败也不丢掉已缓存的版本。
  const cache = caches.open(V);
  const hit = cache.then(c => c.match(r));
  const net = fetch(r);
  event.waitUntil(net.then(async res => {
    if (res.ok || res.type === 'opaque') {
      const clone = res.clone();
      await (await cache).put(r, clone);
    }
  }).catch(() => {}));
  event.respondWith(hit.then(saved => saved || net));
});
