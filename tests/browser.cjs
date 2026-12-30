const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const root = (process.env.DEMO_ROOT || 'http://127.0.0.1:8080/').replace(/\/?$/, '/')

async function main() {
  const browser = await chromium.launch({ channel:'chrome' })
  try {
    const page = await browser.newPage({ viewport:{width:1280,height:900} })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    const go = async url => {
      const res = await page.goto(root+url, {waitUntil:'domcontentloaded'})
      if (res) assert.equal(res.status(), 200, url)
      else assert.equal(page.url(), new URL(url,root).href)
    }
    // 只在新的浏览器上下文里写演示存档。
    await go('manifest.webmanifest')
    await page.evaluate(async () => {
      localStorage.setItem('sf.stickers', 'demo-before')
      for (const k of ['another-demo','shufen-sucheng:https://demo.invalid/other/:1']) {
        const store = await caches.open(k)
        await store.put('probe', new Response('unrelated'))
      }
      const reg = await navigator.serviceWorker.register('sw.js')
      await navigator.serviceWorker.ready
      return reg.scope
    })
    await go('#/p/L6')
    await page.waitForSelector('.katex')
    await page.locator('[data-vis="riemann"] input').press('ArrowRight')
    await page.click('#btn-note')
    await page.fill('#qnote textarea', '先分成等宽矩形')
    await page.locator('[data-mark="wrong"]').first().click()
    await page.reload()
    await page.waitForSelector('#qnote textarea')
    assert.equal(await page.inputValue('#qnote textarea'), '先分成等宽矩形')
    const snapshot = () => page.evaluate(async () => {
      const stores = await caches.keys()
      const values = await Promise.all(['another-demo','shufen-sucheng:https://demo.invalid/other/:1'].map(async k => {
        const v = await (await caches.open(k)).match('probe')
        return v && v.text()
      }))
      return { values, stores, mark:JSON.parse(localStorage.getItem('sf.progress')).L6, old:localStorage.getItem('sf.stickers') }
    })
    const s = await snapshot()
    assert.deepEqual(s.values, ['unrelated','unrelated'])
    assert.equal(s.old, 'demo-before')
    assert.equal(s.mark,'wrong')
    assert(s.stores.some(k=>k.startsWith('shufen-sucheng:'+root)))
    await go('#/wrong')
    await page.waitForSelector('#app a[href*="/L6"]')
    await page.locator('#app a[href*="/L6"]').first().click()
    await page.locator('[data-mark="ok"]').first().click()
    assert.equal((await snapshot()).mark,'ok')
    console.log('通过 · 两个其他缓存、旧版键、笔记恢复和错题重练')
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
