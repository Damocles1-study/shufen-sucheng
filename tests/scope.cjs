// node tests/scope.cjs  只在内存中模拟 CacheStorage，不访问真实浏览器。
const {readFileSync,existsSync} = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.join(__dirname,'..');
const scope = 'https://demo.invalid/shufen-sucheng/';
const prefix = 'shufen-sucheng:' + scope + ':';
const previous = prefix + '1';
const other = ['other-app', 'shufen-sucheng:https://demo.invalid/another/:4', 'sf-v3'];
const present = new Set([...other, previous]);
const handlers = {};
const context = {
  self: {
    registration: {scope}, addEventListener(k, f) {handlers[k] = f},
    clients: {claim(){}}, skipWaiting(){}
  },
  caches: {
    keys: () => Promise.resolve([...present]),
    delete: async k => present.delete(k),
    async open(k) {
      present.add(k);
      return {
        addAll: async files => files.forEach(f => assert.ok(existsSync(path.join(root,f)),f)),
        match: async () => 'cached',
        put: async () => {}
      }
    }
  },
  fetch: async () => {throw Error('offline')}
};
vm.runInNewContext(readFileSync(path.join(root, 'sw.js'), 'utf8'), context);
(async () => {
  let p, answer;
  const event = {waitUntil(value){p=value}, respondWith(value){answer=value}};
  handlers.install(event); await p;
  handlers.activate(event); await p;
  assert.equal(present.has(previous),false);
  for (const key of other) assert(present.has(key),key);
  assert.equal([...present].filter(k=>k.startsWith(prefix)).length,1);
  handlers.fetch({...event,request:{method:'GET',url:'https://demo.invalid/other-app/'}});
  assert.equal(answer,undefined);
  handlers.fetch({...event,request:{method:'GET',url:scope+'index.html'}});
  assert.equal(await answer,'cached'); await p;
  console.log('通过 · 当前安装路径仅保留一版，其他应用与旧版未命名缓存保留，断网命中可用');
})().catch(e=>{console.error(e);process.exitCode=1});
