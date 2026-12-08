/* ============ 数分考试速成 · 应用逻辑 ============ */
(function () {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const app = $('#app');
const html = document.documentElement;
const isApple = /Mac|iPhone|iPad|iPod/.test(navigator.platform || '') || /iPhone|iPad|Macintosh/.test(navigator.userAgent);
if (isApple) html.classList.add('apple');

/* ---------------- 存储 ---------------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('sf.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('sf.' + k, JSON.stringify(v)); } catch (e) { toast('浏览器存储空间不足'); } }
};
const DEF = { theme: 'manga', warm: 0, fs: 17, lh: 1.85, font: 'sans', motion: true, glass: true, qmode: 'auto', reveal: false, stars: true, pop: true, autoTimer: false };
let S = Object.assign({}, DEF, store.get('settings', {}));
if (!['manga', 'tone', 'night'].includes(S.theme)) S.theme = S.theme === 'night' ? 'night' : 'manga';
delete S.sticker;
let PROG = store.get('progress', {});   // id -> ok | wrong | seen
let NOTES = store.get('notes', {});
try { localStorage.removeItem('sf.stickers'); } catch (e) {}
const saveS = () => store.set('settings', S);
const saveP = () => { store.set('progress', PROG); updateBadges(); };

function applySettings() {
  html.dataset.theme = S.theme;
  html.style.setProperty('--fs', S.fs + 'px');
  html.style.setProperty('--lh', S.lh);
  html.dataset.font = S.font;
  if (S.motion) delete html.dataset.motion; else html.dataset.motion = 'off';
  html.classList.toggle('glass', !!S.glass);
  $('#warm-filter').style.opacity = (S.warm / 100).toFixed(2);
  const tc = getComputedStyle(html).getPropertyValue('--theme-color').trim();
  const m = $('meta[name=theme-color]'); if (m && tc) m.setAttribute('content', tc);
}
applySettings();

/* ---------------- 公式渲染 ---------------- */
const MATH_RE = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\$([^$\n]+?)\$/g;
function tex(str) {
  if (!str) return '';
  if (!window.katex) return str.replace(MATH_RE, (m) => '<span class="math-pending">' + esc(m) + '</span>');
  return str.replace(MATH_RE, (m, d1, d2, inl) => {
    const src = d1 || d2 || inl; const display = !!(d1 || d2);
    try { return katex.renderToString(src, { displayMode: display, throwOnError: false, strict: 'ignore', trust: false, macros: MACROS }); }
    catch (e) { return '<code>' + esc(src) + '</code>'; }
  });
}
const MACROS = { '\\d': '\\mathrm{d}', '\\e': '\\mathrm{e}', '\\R': '\\mathbb{R}', '\\N': '\\mathbb{N}', '\\eps': '\\varepsilon' };
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
const PL = { int: '∫', iint: '∬', iiint: '∭', oint: '∮', oiint: '∯', sum: 'Σ', infty: '∞', to: '→', le: '≤', ge: '≥', leq: '≤', geq: '≥', ne: '≠', neq: '≠', pi: 'π', eps: 'ε', varepsilon: 'ε', xi: 'ξ', eta: 'η', lambda: 'λ', alpha: 'α', beta: 'β', theta: 'θ', varphi: 'φ', phi: 'φ', psi: 'ψ', rho: 'ρ', omega: 'ω', Omega: 'Ω', Sigma: 'Σ', gamma: 'γ', delta: 'δ', cdot: '·', partial: '∂', pm: '±', mp: '∓', approx: '≈', sim: '~', times: '×', cdots: '…', ldots: '…', Rightarrow: '⇒', iff: '⇔', in: '∈', subset: '⊂', sin: 'sin', cos: 'cos', tan: 'tan', cot: 'cot', ln: 'ln', lim: 'lim', arctan: 'arctan', arcsin: 'arcsin', max: 'max', min: 'min', sup: 'sup', R: 'ℝ' };
function plain(s) { return String(s || '').replace(/<[^>]+>/g, ' ').replace(/\\[,;!: ]/g, ' ').replace(/\\(left|right|big|Big|bigg|Bigg|limits|displaystyle|quad|qquad)(?![a-zA-Z])/g, '').replace(/\\(mathrm|text|operatorname|mathbb)\{([^}]*)\}/g, '$2').replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/\\[dt]?frac(\w)(\w)/g, '$1/$2').replace(/\\sqrt\{([^{}]*)\}/g, '√($1)').replace(/\\sqrt\[(\w)\]\{([^{}]*)\}/g, '$1√($2)').replace(/\\([a-zA-Z]+)/g, (m, w) => PL[w] != null ? PL[w] + ' ' : ' ').replace(/\^\{([^{}]*)\}/g, '^$1').replace(/_\{([^{}]*)\}/g, '$1').replace(/[${}\\]/g, '').replace(/\(([\w.]+)\)\/\(([\w.]+)\)/g, '$1/$2').replace(/\s+/g, ' ').trim(); }
document.addEventListener('katex-ready', () => render());
document.addEventListener('katex-failed', () => toast('公式库加载失败：请检查网络后刷新'));

/* ---------------- 工具 ---------------- */
document.addEventListener('click', e => { const m = e.target.closest('.ans-mask'); if (m) m.classList.toggle('show'); });
let toastT;
function toast(msg, ms = 1800) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms); }
const byId = {}; SF.problems.forEach((p, i) => { p._i = i; byId[p.id] = p; });
const chName = id => (SF.chapters.find(c => c.id === id) || {}).title || id;
const stars = n => S.stars ? '<span class="stars" title="难度">' + '★'.repeat(n) + '<span class="off">' + '★'.repeat(3 - n) + '</span></span>' : '';
const typeChip = t => `<span class="chip ${t === 'calc' ? 'calc' : t === 'proof' ? 'proof' : 'judge'}">${SF.types[t] || t}</span>`;
const tierChip = n => `<span class="chip t${n}">${SF.tiers[n]}</span>`;
function daysLeft() { const d = new Date(SF.examDate + 'T09:00:00+08:00') - new Date(); return Math.max(0, Math.ceil(d / 86400000)); }
function chProblems(ch) { return SF.problems.filter(p => p.ch === ch); }
function stats(list) { list = list || SF.problems; let ok = 0, wrong = 0, seen = 0; list.forEach(p => { const s = PROG[p.id]; if (s === 'ok') ok++; else if (s === 'wrong') wrong++; else if (s === 'seen') seen++; }); return { ok, wrong, seen, total: list.length }; }
function updateBadges() { const w = stats().wrong; $('#wrong-count').textContent = w || ''; }
/* 漫画效果：答对、打勾、交卷时弹出“拿下！”爆炸框 + 墨墨 */
const POP_WORDS = ['拿下！', '稳了！', '搞定！', '漂亮！', '会了！'];
function popSticker(word) {
  if (!S.pop) return;
  let el = $('.pop-burst');
  if (!el) {
    el = document.createElement('div'); el.className = 'pop-burst'; el.setAttribute('aria-hidden', 'true');
    let pts = []; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, rr = i % 2 ? 36 : 50; pts.push((50 + rr * Math.cos(a) * 1.25).toFixed(1) + ',' + (50 + rr * Math.sin(a)).toFixed(1)); }
    let lines = ''; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + .1; lines += `<line x1="${(50 + 54 * Math.cos(a) * 1.25).toFixed(1)}" y1="${(50 + 54 * Math.sin(a)).toFixed(1)}" x2="${(50 + 64 * Math.cos(a) * 1.25).toFixed(1)}" y2="${(50 + 64 * Math.sin(a)).toFixed(1)}"/>`; }
    el.innerHTML = `<svg class="burst" viewBox="-30 -20 160 140" preserveAspectRatio="none"><g class="lines">${lines}</g><polygon class="b1" points="${pts.join(' ')}"/></svg><div class="pop-in">${SF.mascot('happy', 54)}<span class="pop-t"></span></div>`;
    document.body.appendChild(el);
  }
  $('.pop-t', el).textContent = word || POP_WORDS[Math.floor(Math.random() * POP_WORDS.length)];
  el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
}
function stickerImg(mood, size) { return SF.mascot(mood || 'happy', size || 72); }
function say(mood, html, cls) { return `<div class="say ${cls || ''}">${SF.mascot(mood, 52)}<div class="bubble">${html}</div></div>`; }
function mountMascots(root) { $$('.mm-slot', root).forEach(el => { el.outerHTML = SF.mascot(el.dataset.mood || 'happy', +el.dataset.size || 52); }); }

/* ---------------- 路由 ---------------- */
const routes = [];
const route = (re, fn) => routes.push([re, fn]);
let current = '';
function render() {
  const h = location.hash.slice(1) || '/home';
  const [path, qs] = h.split('?');
  const params = new URLSearchParams(qs || '');
  for (const [re, fn] of routes) {
    const m = path.match(re);
    if (m) { fn(m, params); break; }
  }
  if (window.katex) $$('.math-pending', app).length && 0;
  mountMascots(app); SF.mountSketch && SF.mountSketch(app);
  SF.vis && SF.vis.mountAll(app);
  markNav(path);
  current = h;
}
function go(h) { location.hash = h; }
function onHash() {
  const prev = current;
  sessionStorage.setItem('sf.scroll.' + prev, String(window.scrollY));
  const doIt = () => { render(); const y = +sessionStorage.getItem('sf.scroll.' + current) || 0; const keep = /^\/(bank|wrong|learn\/)/.test(current.replace(/\?.*/, '')) && navBack; window.scrollTo({ top: keep ? y : 0, behavior: 'instant' }); navBack = false; };
  closeNav();
  if (document.startViewTransition && S.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(doIt); else doIt();
}
let navBack = false;
window.addEventListener('popstate', () => { navBack = true; });
window.addEventListener('hashchange', onHash);

function markNav(path) {
  const key = path.split('/')[1] || 'home';
  $$('.sidenav a').forEach(a => {
    const href = a.getAttribute('href').slice(1);
    a.classList.toggle('on', href === path || (key === 'p' && href === '/bank') || (key === 'learn' && href === path));
  });
  const tabKey = { home: 'home', plan: 'home', learn: 'learn', bank: 'bank', p: 'bank', cheat: 'cheat', me: 'me', wrong: 'me', exam: 'me', settings: 'me' }[key] || '';
  $$('.tabbar a').forEach(a => a.classList.toggle('on', a.dataset.tab === tabKey));
}
function setCrumb(t) { $('#crumb').textContent = t || ''; document.title = (t ? t + ' · ' : '') + '数分考试速成'; }

/* ---------------- 侧栏 ---------------- */
function buildNav() {
  $('#nav-learn').innerHTML = SF.chapters.map(c => `<a href="#/learn/${c.id}" data-nav="learn-${c.id}"><span class="sec-no">${c.id}</span>${c.short}<span class="pct" data-pct="${c.id}"></span></a>`).join('');
  updatePct();
}
function updatePct() { $$('[data-pct]').forEach(el => { const s = stats(chProblems(el.dataset.pct)); el.textContent = s.total ? `${s.ok}/${s.total}` : ''; }); }
const openNav = () => document.body.classList.add('nav-open');
const closeNav = () => document.body.classList.remove('nav-open');
$('#btn-menu').onclick = openNav; $('#scrim').onclick = closeNav;
window.addEventListener('scroll', () => { $('#topbar').classList.toggle('scrolled', window.scrollY > 4); }, { passive: true });

/* =============== 页面：首页 =============== */
route(/^\/home$/, () => {
  setCrumb('');
  const st = stats(); const pct = Math.round(st.ok / st.total * 100) || 0;
  const today = SF.plan.find(d => d.date === fmtToday()) || SF.plan[0];
  app.innerHTML = `<div class="page">
  <section class="hero">
    <div class="card hero-main">
      <div class="speed" aria-hidden="true"></div>
      <p class="eyebrow">数学分析选讲 · 考察课</p>
      <h1>把会的题<em>拿稳</em>，<br>把能拿的分<em>拿到</em>。</h1>
      <p class="lead">按课件 14 节整理：每节一句话讲明白在干嘛，每道练习题拆到不跳步，最后给你能直接抄上卷子的<b>标准答题格式</b>。</p>
      <div class="hero-actions">
        <a class="btn primary" href="#/plan">从今天的任务开始</a>
        <a class="btn" href="#/bank">直接刷题</a>
        <a class="btn ghost" href="#manual">先看说明书 ↓</a>
      </div>
      <div class="doodle">${SF.mascot('happy', 86)}</div>
    </div>
    <div class="card count-card">
      <div>
        <p class="eyebrow">距离 12 月 22 日考试</p>
        <div class="count-num">${daysLeft()}<small>天</small></div>
      </div>
      <div>
        <div class="row" style="justify-content:space-between;font-size:14px"><span>题库掌握度</span><b>${pct}%</b></div>
        <div class="progress-bar" style="margin-top:6px"><i style="width:${pct}%"></i></div>
        <div class="stat-row"><span><b>${st.ok}</b>会了</span><span><b>${st.wrong}</b>错题</span><span><b>${st.total - st.ok - st.wrong}</b>待攻克</span></div>
      </div>
      ${say(daysLeft() > 7 ? 'calm' : 'shock', daysLeft() > 7 ? '<b>墨墨：</b>时间够用，按路线一天一节，稳稳来。' : '<b>墨墨：</b>冲刺期！先刷错题和速查表，别再开新坑。')}
    </div>
  </section>

  <section class="card" style="margin-bottom:18px">
    <div class="row wrap"><div><p class="eyebrow">今天的任务 · Day ${today.d}（${today.date}）</p><h3 style="margin:.2em 0">${today.title}</h3><p class="muted" style="margin:0">${today.goal}</p></div><span class="spacer"></span><a class="btn sm" href="#/plan">完整路线 →</a></div>
    <div class="related" style="margin-top:12px">${todoLinks(today.todo)}</div>
  </section>

  <section class="grid g4 quick-grid">
    <a class="card" href="#/learn"><div class="q-ico">讲</div><h4>知识讲解</h4><p>14 节，生活例子开场，再给工具、图和课件例题</p></a>
    <a class="card" href="#/bank"><div class="q-ico">题</div><h4>题库精讲</h4><p>${SF.problems.length} 道，按章节/题型/难度筛</p></a>
    <a class="card" href="#/cheat"><div class="q-ico">查</div><h4>速查表</h4><p>考前一页过完的公式和套路</p></a>
    <a class="card" href="#/exam"><div class="q-ico">考</div><h4>模拟卷</h4><p>3 套，带计时，交卷后自动批改</p></a>
  </section>

  <h2 id="manual">说明书 · 这个网站怎么用</h2>
  <div class="grid g2">
    <div class="card manual">
      <h3 style="margin-top:4px">推荐用法（基础薄弱也能跟上）</h3>
      <div class="manual-step"><div class="no"></div><div><h4>每天打开「速成路线」</h4><p>14 天，每天只有 4～6 道题。先吃“必拿分”，“冲刺分”有空再看。</p></div></div>
      <div class="manual-step"><div class="no"></div><div><h4>先读该节「知识讲解」的“说人话”</h4><p>只要 3 分钟。看懂这一节到底在干嘛、有哪几个工具，就够做题了，不用彻底弄懂定义。</p></div></div>
      <div class="manual-step"><div class="no"></div><div><h4>做题：先自己想 2 分钟，再看解析</h4><p>解析按“题目在说啥 → 考什么 → 怎么想到 → 考场草图 → 第一步 → 分步详解（每一格都写清背后的知识点，配草稿图怎么变）→ 标准答题格式”排好。打开「逐步揭示」，一格一格点开，像看连环画。</p></div></div>
      <div class="manual-step"><div class="no"></div><div><h4>看不懂就点「拆成小题」</h4><p>部分难题拆成 3～4 个台阶，从最简单的小问题一步步变成原题。</p></div></div>
      <div class="manual-step"><div class="no"></div><div><h4>做完一定点「会了」或「还不会」</h4><p>“还不会”的题自动进错题集，考前回炉。</p></div></div>
      <div class="manual-step"><div class="no"></div><div><h4>最后三天做模拟卷</h4><p>限时 120 分钟，像真考试一样写在纸上。交卷后每题都有考点、思路、分步解答、评分细则和易错点，照着细则给自己打分。</p></div></div>
    </div>
    <div class="card">
      <h3 style="margin-top:4px">按钮和开关是干嘛的</h3>
      <table class="switch-table">
        <tr><td>🔍 搜索</td><td>右上角放大镜，或按 <kbd>/</kbd>。可以搜题目、知识点、公式名（如“格林”“两边夹”“e^x”）。</td></tr>
        <tr><td>◐ 纸张</td><td>右上角月牙。3 种漫画纸（漫画白 / 单行本米白 / 夜读反白）、暖光滤镜强度、字号、行距、字体，随时切换。</td></tr>
        <tr><td>⏱ 计时器</td><td>右上角闹钟。正计时（做一道题用了多久）、倒计时（模拟考试）、番茄钟（25 分钟专注 + 5 分钟休息）。可拖动。</td></tr>
        <tr><td>逐步揭示</td><td>题目解析页顶部。打开后解析一段一段出现，每段都可以先自己想再点“下一步”。</td></tr>
        <tr><td>题目固定</td><td>看解析时题目不会跑掉：电脑上题目固定在左边；平板/手机上题目缩成一条吸在顶部，点一下展开。在「设置」里可以改成别的方式。</td></tr>
        <tr><td>会了 / 还不会</td><td>标记掌握情况。侧栏数字、首页进度、错题集都会跟着更新。</td></tr>
        <tr><td>笔记</td><td>每道题可以写几句自己的话，只保存在本机浏览器里。</td></tr>
        <tr><td>墨墨</td><td>本站的小吉祥物（一滴墨水）。答对、打勾、交卷时会带着“拿下！”爆炸框跳出来；不想看可以在「设置」里关掉。</td></tr>
        <tr><td>草稿纸分镜</td><td>重点题有一组彩色小图，告诉你考场上草图该怎么一笔笔画、每一步图上发生了什么变化。</td></tr>
      </table>
      <div class="tip blue"><b>数据保存在哪？</b><p>网站内容（讲解、题目、图、墨墨）所有设备打开都一样；只有你的<b>做题进度、错题、笔记</b>存在当前浏览器里。换设备时在「设置」里导出备份、到新设备导入即可。</p></div>
    </div>
  </div>

  <h2>总评估算器</h2>
  <div class="card calc-box">
    <p class="muted" style="margin-top:0">平时和期末按比例算总评。填上平时成绩，看看期末要考多少。</p>
    <div class="row wrap">
      <label>平时成绩 <input id="c-ps" type="number" min="0" max="100" value="${store.get('calc', {}).ps ?? 85}"></label>
      <label>平时占比 <input id="c-pw" type="number" min="0" max="100" value="${store.get('calc', {}).pw ?? 60}">%</label>
      <label>目标总评 <input id="c-goal" type="number" min="0" max="100" value="${store.get('calc', {}).goal ?? 60}"></label>
    </div>
    <p style="margin-bottom:0">期末至少要考 <span class="calc-out" id="c-out"></span> <span class="muted small" id="c-note"></span></p>
  </div>
  ${footer()}
  </div>`;
  const upd = () => {
    const ps = +$('#c-ps').value || 0, pw = Math.min(100, Math.max(0, +$('#c-pw').value || 0)) / 100, goal = +$('#c-goal').value || 0;
    store.set('calc', { ps, pw: pw * 100, goal });
    const need = pw >= 1 ? 0 : (goal - ps * pw) / (1 - pw);
    $('#c-out').textContent = need <= 0 ? '0 分' : need > 100 ? '超过 100 分' : Math.ceil(need) + ' 分';
    $('#c-note').textContent = need > 100 ? '（目标太高了，调低一点）' : need <= 0 ? '（平时分已经够了，但还是要好好考）' : `（期末卷面 ${Math.ceil(need)} 分 ≈ 拿稳全部“必拿分”题型）`;
  };
  $$('.calc-box input').forEach(i => i.oninput = upd); upd();
});
function fmtToday() { const d = new Date(); return String(d.getMonth() + 1).padStart(2, '0') + '/' + String(d.getDate()).padStart(2, '0'); }
function todoLinks(todo) {
  return todo.map(t => {
    if (t.startsWith('exam:')) return `<a href="#/exam/${t.slice(5)}">◷ 模拟卷 ${t.slice(5)}</a>`;
    if (t === 'wrong') return `<a href="#/wrong">✗ 错题回炉</a>`;
    if (t === 'cheat') return `<a href="#/cheat">≡ 速查表</a>`;
    const p = byId[t]; if (!p) return '';
    const s = PROG[t]; const mk = s === 'ok' ? '✓ ' : s === 'wrong' ? '✗ ' : '';
    return `<a href="#/p/${t}">${mk}<b style="font-family:var(--mono);font-size:12px;color:var(--muted)">${t}</b> ${tex(p.title)}</a>`;
  }).join('');
}
function footer() {
  return `<footer class="footer">
  内容依据课程课件（§1.1–§4.3）整理，题目答案已逐一验算；如与老师课堂讲法不一致，以老师为准。<br>
  公式渲染：KaTeX（MIT License）。</footer>`;
}

/* =============== 页面：路线 =============== */
route(/^\/plan$/, () => {
  setCrumb('速成路线');
  const done = store.get('planDone', {});
  app.innerHTML = `<div class="page narrow">
  <p class="eyebrow">14 天 · 按分值性价比排序</p>
  <h1>速成路线</h1>
  <p class="lead">先把“必拿分”的计算和证明模板练熟（这部分题型固定、套路明确），再去碰“争取分”。每天做完点右边的圆圈打勾。</p>
  <div class="tier-legend">${tierChip(1)} 题型固定，套模板就能拿分 ${tierChip(2)} 需要一点技巧 ${tierChip(3)} 有余力再看</div>
  <div style="margin-top:10px">${SF.plan.map(d => `<div class="plan-day ${done[d.d] ? 'done' : ''}">
    <div class="d"><b>Day ${d.d}</b>${d.date}</div>
    <div><div class="row"><h3 style="flex:1">${d.title}</h3><button class="toggle ${done[d.d] ? 'on' : ''}" data-day="${d.d}" aria-label="完成"></button></div>
      <p class="muted" style="margin:0">${d.goal}</p>
      ${d.ch.length ? `<div class="todo">${d.ch.map(c => `<a class="chip" href="#/learn/${c}">读 §${c} ${chName(c)}</a>`).join('')}</div>` : ''}
      <div class="related" style="margin-top:8px">${todoLinks(d.todo)}</div></div>
  </div>`).join('')}</div>
  ${footer()}</div>`;
  $$('[data-day]').forEach(b => b.onclick = () => { const k = b.dataset.day; done[k] = !done[k]; store.set('planDone', done); b.classList.toggle('on'); b.closest('.plan-day').classList.toggle('done'); if (done[k]) popSticker(); });
});

/* =============== 页面：知识讲解 =============== */
route(/^\/learn$/, () => {
  setCrumb('知识讲解');
  const parts = { 一: '第一章 · 极限与连续', 二: '第二章 · 微分学', 三: '第三章 · 积分学', 四: '第四章 · 级数' };
  let out = `<div class="page"><p class="eyebrow">14 节 · 每节先看生活例子和“说人话”</p><h1>知识讲解</h1>`;
  for (const k of Object.keys(parts)) {
    out += `<h2>${parts[k]}</h2><div class="grid g3 quick-grid">` + SF.chapters.filter(c => c.part === k).map(c => {
      const L = SF.learn[c.id] || {}; const s = stats(chProblems(c.id));
      return `<a class="card" href="#/learn/${c.id}"><div class="row"><div class="q-ico">${c.ico}</div><span class="spacer"></span><span class="muted small">§${c.id}</span></div><h4>${c.title}</h4><p>${L.tagline || ''}</p><div class="progress-bar" style="margin-top:10px;height:5px"><i style="width:${s.total ? s.ok / s.total * 100 : 0}%"></i></div></a>`;
    }).join('') + '</div>';
  }
  app.innerHTML = out + footer() + '</div>';
});
route(/^\/learn\/([\d.]+)$/, (m) => {
  const id = m[1]; const c = SF.chapters.find(x => x.id === id); const L = SF.learn[id];
  if (!c || !L) return notFound();
  setCrumb(`§${id} ${c.title}`);
  const idx = SF.chapters.indexOf(c); const prev = SF.chapters[idx - 1], next = SF.chapters[idx + 1];
  const plist = chProblems(id);
  app.innerHTML = `<div class="page">
  <div class="learn-head"><div class="sec">§${id}</div><div><p class="eyebrow">第${c.part}章 · 知识讲解</p><h1 style="margin:0">${c.title}</h1></div></div>
  <div class="learn-layout"><article class="prose" id="learn-body">
    <div class="one-line" style="margin-top:22px">${tex(L.one)}</div>
    ${L.blocks.map((b, i) => `<section class="tool ${b.cls || ''}" id="b${i}"><div class="tool-h" data-fold><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${tex(b.h)}</h3><svg class="arrow" viewBox="0 0 24 24" width="18" height="18"><path d="M6 9l6 6 6-6"/></svg></div><div class="tool-b">${tex(b.html)}</div></section>`).join('')}
    <h2 id="b-p">这一节的题</h2>
    <div class="plist">${plist.map(pcard).join('') || '<div class="empty">本节暂无题目</div>'}</div>
    <div class="prob-foot">${prev ? `<a class="btn" href="#/learn/${prev.id}">← §${prev.id} ${prev.short}</a>` : '<span></span>'}${next ? `<a class="btn" href="#/learn/${next.id}">§${next.id} ${next.short} →</a>` : ''}</div>
  </article>
  <aside class="learn-toc" id="learn-toc"><div class="muted small" style="margin-bottom:6px">本节目录</div>${L.blocks.map((b, i) => `<a href="javascript:void(0)" data-to="b${i}">${plain(tex(b.h)).slice(0, 18) || b.h}</a>`).join('')}<a href="javascript:void(0)" data-to="b-p">这一节的题</a></aside></div>
  ${footer()}</div>`;
  $$('[data-fold]').forEach(h => h.onclick = () => h.parentElement.classList.toggle('closed'));
  $$('[data-to]').forEach(a => a.onclick = () => { const t = document.getElementById(a.dataset.to); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  spyToc();
});
function spyToc() {
  const links = $$('#learn-toc a'); if (!links.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.dataset.to === e.target.id)); }); }, { rootMargin: '-20% 0px -70% 0px' });
  links.forEach(a => { const t = document.getElementById(a.dataset.to); t && io.observe(t); });
}
function pcard(p) {
  const st = PROG[p.id];
  return `<a class="pcard ${p.cw ? 'cw' : ''}" href="#/p/${p.id}">${st ? `<i class="st ${st}" title="${st === 'ok' ? '会了' : st === 'wrong' ? '错题' : '看过'}"></i>` : ''}
    <div class="top"><span class="id">${p.id}</span>${typeChip(p.type)}${tierChip(p.lv)}${stars(p.lv)}</div>
    <div class="t">${tex(p.title)}</div><div class="q">${tex(p.q)}</div></a>`;
}

/* =============== 页面：题库 =============== */
let BANK = store.get('bank', { ch: 'all', type: 'all', lv: 'all', st: 'all', sort: 'ch' });
route(/^\/bank$/, () => {
  setCrumb('题库');
  const seg = (key, items) => `<div class="seg" data-key="${key}">${items.map(([v, t]) => `<button data-v="${v}" class="${BANK[key] === v ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  app.innerHTML = `<div class="page"><p class="eyebrow">课件练习题 + 精选例题 · 每题都有分步精讲</p><h1>题库</h1>
  <div class="card filters">
    <div class="filter-row"><span class="lbl">章节</span><select id="f-ch" class="btn sm" style="padding-right:8px">${[['all', '全部章节'], ...SF.chapters.map(c => [c.id, `§${c.id} ${c.title}`])].map(([v, t]) => `<option value="${v}" ${BANK.ch === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
    <div class="filter-row"><span class="lbl">题型</span>${seg('type', [['all', '全部'], ['calc', '计算'], ['proof', '证明'], ['judge', '判断/填空']])}</div>
    <div class="filter-row"><span class="lbl">难度</span>${seg('lv', [['all', '全部'], ['1', '必拿 ★'], ['2', '争取 ★★'], ['3', '冲刺 ★★★']])}</div>
    <div class="filter-row"><span class="lbl">状态</span>${seg('st', [['all', '全部'], ['new', '没做过'], ['wrong', '错题'], ['ok', '会了']])}</div>
    <div class="filter-row"><span class="lbl">排序</span>${seg('sort', [['ch', '按章节'], ['lv', '由易到难'], ['type', '按题型']])}<span class="spacer"></span><span class="muted small" id="f-count"></span></div>
  </div><div id="bank-list"></div>${footer()}</div>`;
  $('#f-ch').onchange = e => { BANK.ch = e.target.value; store.set('bank', BANK); drawBank(); };
  $$('.seg[data-key]').forEach(sg => sg.onclick = e => { const b = e.target.closest('button'); if (!b) return; BANK[sg.dataset.key] = b.dataset.v; store.set('bank', BANK); $$('button', sg).forEach(x => x.classList.toggle('on', x === b)); drawBank(); });
  drawBank();
});
function bankFiltered() {
  let l = SF.problems.filter(p => (BANK.ch === 'all' || p.ch === BANK.ch) && (BANK.type === 'all' || p.type === BANK.type) && (BANK.lv === 'all' || String(p.lv) === BANK.lv) &&
    (BANK.st === 'all' || (BANK.st === 'new' ? !PROG[p.id] || PROG[p.id] === 'seen' : PROG[p.id] === BANK.st)));
  if (BANK.sort === 'lv') l = l.slice().sort((a, b) => a.lv - b.lv || a._i - b._i);
  if (BANK.sort === 'type') l = l.slice().sort((a, b) => a.type.localeCompare(b.type) || a.lv - b.lv || a._i - b._i);
  return l;
}
function drawBank() {
  const l = bankFiltered(); $('#f-count').textContent = `共 ${l.length} 题`;
  let out = '';
  if (!l.length) out = `<div class="empty">${stickerImg('think', 90)}这个筛选条件下没有题目，换个条件试试。</div>`;
  else if (BANK.sort === 'ch') {
    SF.chapters.forEach(c => { const g = l.filter(p => p.ch === c.id); if (!g.length) return; out += `<div class="group-title"><h2>§${c.id} ${c.title}</h2><a class="small" href="#/learn/${c.id}">先看讲解 →</a></div><div class="plist">${g.map(pcard).join('')}</div>`; });
  } else if (BANK.sort === 'lv') {
    [1, 2, 3].forEach(n => { const g = l.filter(p => p.lv === n); if (!g.length) return; out += `<div class="group-title"><h2>${SF.tiers[n]}</h2>${stars(n)}</div><div class="plist">${g.map(pcard).join('')}</div>`; });
  } else {
    Object.keys(SF.types).forEach(t => { const g = l.filter(p => p.type === t); if (!g.length) return; out += `<div class="group-title"><h2>${SF.types[t]}题</h2></div><div class="plist">${g.map(pcard).join('')}</div>`; });
  }
  $('#bank-list').innerHTML = out;
}

/* =============== 页面：题目详情 =============== */
let revealIdx = 0, qMiniLock = false;
route(/^\/p\/([\w-]+)$/, (m, params) => {
  const p = byId[m[1]]; if (!p) return notFound();
  setCrumb(`${p.id} · ${(SF.chapters.find(c => c.id === p.ch) || {}).short || ''} · ${SF.types[p.type]}`);
  if (!PROG[p.id]) { PROG[p.id] = 'seen'; saveP(); }
  const from = params.get('from');
  const list = from === 'wrong' ? SF.problems.filter(x => PROG[x.id] === 'wrong') : from === 'bank' ? bankFiltered() : SF.problems;
  const i = list.indexOf(p); const prev = list[i - 1], next = list[i + 1];
  const fq = from ? '?from=' + from : '';
  const narrow = matchMedia('(max-width:1100px)').matches;
  const mode = S.qmode === 'auto' ? (narrow ? 'top' : 'split') : S.qmode;
  const secs = [];
  const add = (cls, ic, title, body) => body && secs.push({ cls, ic, title, body });
  add('s-meaning', '?', '题目在说啥', p.meaning);
  add('s-point', '◎', '背后考什么 · 用哪个知识点', p.point);
  add('s-think', '💡', '怎么一步步想到这个方法', p.think + (p.vis ? `<div class="vis" data-vis="${p.vis}"></div>` : ''));
  if (p.story && p.story.length) add('s-draw', '✎', '考场草图分镜：图是怎么一步步画出来的', `<p class="muted small" style="margin-top:0">${p.storyTip || '照着这几格在草稿纸上画一遍：每一格只多画一样东西，看清楚它对应解题的哪一步。'}</p>${SF.story(p.story)}`);
  add('s-first', '①', '考场上先干什么', p.first);
  if (p.steps && p.steps.length) add('s-steps', '≡', '分步详解（一步一格，不跳步）', `<div class="steps">${p.steps.map(s => { const sk = s[3] ? SF.sk(s[3]) : ''; return `<div class="step ${sk ? 'has-sk' : ''}"><h4>${s[0]}</h4><div class="step-body"><div>${s[1]}${s[2] ? `<span class="why">${s[2]}</span>` : ''}</div>${sk ? `<div class="step-sk">${sk}</div>` : ''}</div></div>`; }).join('')}</div>`);
  if (p.ladder && p.ladder.length) add('s-ladder', '⇡', '拆成小题：从简单到原题', `<p class="muted small" style="margin-top:0">每个台阶先自己想，想不出再点“看答案”。最后一级就是原题。</p><div class="ladder">${p.ladder.map(r => `<div class="rung"><div>${r[0]}</div><button class="text-btn show-a">看答案</button><div class="a closed">${r[1]}</div></div>`).join('')}</div>`);
  add('s-std', '✍', '标准答题格式（照这个写在卷子上）', `<div class="std-paper">${p.std}</div>`);
  add('s-trap', '!', '易错点 · 扣分点', p.trap);
  const qInner = `<div class="qmeta"><span class="chip">§${p.ch}</span>${typeChip(p.type)}${tierChip(p.lv)}${stars(p.lv)}</div>
    <div class="qtitle">${p.id} · ${tex(p.title)}</div><div class="qbody">${tex(p.q)}</div>
    ${p.src ? `<div class="qsrc">来源：${p.src}</div>` : ''}`;
  app.innerHTML = `<div class="page"><div class="prob-wrap ${mode === 'top' ? 'mode-top' : ''} ${mode === 'fab' ? 'mode-top' : ''}">
    <div class="qpane" ${mode === 'fab' ? 'style="position:static"' : ''}><div class="qcard" id="qcard">${qInner}
      <div class="qtools">
        <button class="btn sm ok ${PROG[p.id] === 'ok' ? 'on' : ''}" data-mark="ok">✓ 会了</button>
        <button class="btn sm bad ${PROG[p.id] === 'wrong' ? 'on' : ''}" data-mark="wrong">✗ 还不会</button>
        <button class="btn sm" id="btn-note">✎ 笔记</button>
        <button class="btn sm ghost" id="btn-qtimer">⏱ 计时</button>
      </div>
      <div class="qnote" id="qnote" ${NOTES[p.id] ? '' : 'hidden'}><textarea placeholder="写下你自己的理解、卡住的地方…（只存在本机）">${esc(NOTES[p.id] || '')}</textarea></div>
    </div></div>
    <div class="apane" id="apane">
      <div class="ana-bar"><div class="row" style="gap:8px"><button class="toggle ${S.reveal ? 'on' : ''}" id="tg-reveal" aria-label="逐步揭示"></button><span class="small">逐步揭示</span></div>
        <span class="spacer"></span><span class="answer-line" style="margin:0">答案：<span class="ans-mask" role="button" tabindex="0" title="先自己做，点一下再看">${tex(p.ans)}</span></span></div>
      <nav class="step-nav no-print">${secs.map((s, k) => `<a href="javascript:void(0)" data-jump="${k}">${s.title.split(' ')[0].replace(/（.*/, '')}</a>`).join('')}</nav>
      <div id="secs" class="${S.reveal ? 'reveal-mode' : ''}">${secs.map((s, k) => `<section class="sec-block ${s.cls}" id="sec${k}"><h3><span class="ic">${s.ic}</span>${s.title}</h3><div class="prose">${tex(s.body)}</div></section>`).join('')}</div>
      <div class="reveal-next" id="reveal-next" ${S.reveal ? '' : 'hidden'}><button class="btn primary" id="btn-next-step">下一步 ↓</button></div>
      <div class="self-check"><b>这题你现在…</b><button class="btn sm ok ${PROG[p.id] === 'ok' ? 'on' : ''}" data-mark="ok">✓ 会了</button><button class="btn sm bad ${PROG[p.id] === 'wrong' ? 'on' : ''}" data-mark="wrong">✗ 还不会，放进错题集</button></div>
      ${p.related ? `<h3>同类题</h3><div class="related">${p.related.map(r => byId[r] ? `<a href="#/p/${r}${fq}"><b style="font-family:var(--mono);font-size:12px">${r}</b> ${tex(byId[r].title)}</a>` : '').join('')}</div>` : ''}
      <div class="prob-foot">${prev ? `<a class="btn" href="#/p/${prev.id}${fq}">← ${prev.id}</a>` : '<span></span>'}<a class="btn ghost" href="#/learn/${p.ch}">回 §${p.ch} 讲解</a>${next ? `<a class="btn" href="#/p/${next.id}${fq}">${next.id} →</a>` : '<span></span>'}</div>
    </div></div>
    ${mode === 'fab' ? `<button class="btn primary qpin-fab" id="qfab" style="display:flex;position:fixed;right:16px;bottom:calc(var(--tab-h) + 16px + env(safe-area-inset-bottom));z-index:30;border-radius:22px;height:44px;box-shadow:var(--shadow)">看题</button>` : ''}
  </div>`;
  // 标记
  $$('[data-mark]').forEach(b => b.onclick = () => {
    const v = b.dataset.mark; PROG[p.id] = PROG[p.id] === v ? 'seen' : v; saveP(); updatePct();
    $$('[data-mark]').forEach(x => x.classList.toggle('on', PROG[p.id] === x.dataset.mark));
    if (PROG[p.id] === 'ok') { toast('这题拿下 ✓'); popSticker(); } else if (PROG[p.id] === 'wrong') toast('已放进错题集，考前回来再做一遍');
  });
  $('#btn-note').onclick = () => { const n = $('#qnote'); n.hidden = !n.hidden; if (!n.hidden) $('textarea', n).focus(); };
  $('#qnote textarea').oninput = e => { NOTES[p.id] = e.target.value; store.set('notes', NOTES); };
  $('#btn-qtimer').onclick = () => { openTimer(); timerSet('up'); timerReset(); timerStart(); $('#timer-sub').textContent = '正在做 ' + p.id; };
  if (S.autoTimer) { openTimer(); timerSet('up'); timerReset(); timerStart(); $('#timer-sub').textContent = '正在做 ' + p.id; }
  // 阶梯
  $$('.show-a').forEach(b => b.onclick = () => { const a = b.nextElementSibling; a.classList.toggle('closed'); b.textContent = a.classList.contains('closed') ? '看答案' : '收起'; });
  // 跳转
  $$('[data-jump]').forEach(a => a.onclick = () => { const k = +a.dataset.jump; if (S.reveal) revealTo(k); const t = $('#sec' + k); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  // 逐步揭示
  revealIdx = 0;
  const units = () => { const u = []; $$('#secs .sec-block').forEach(sec => { u.push(sec); $$('.step', sec).forEach(st => u.push(st)); }); return u; };
  function applyReveal() { const u = units(); u.forEach((el, k) => el.classList.toggle('hidden', k > revealIdx)); const done = revealIdx >= u.length - 1; $('#btn-next-step').textContent = done ? '已全部展开 ✓' : '下一步 ↓'; $('#btn-next-step').disabled = done; }
  function revealTo(k) { const u = units(); const target = $('#sec' + k); const idx = u.indexOf(target); if (idx > revealIdx) { revealIdx = idx; applyReveal(); } }
  window.__sfNextStep = () => { if (!S.reveal) return; const u = units(); if (revealIdx < u.length - 1) { revealIdx++; applyReveal(); const el = u[revealIdx]; el.style.opacity = 0; el.style.transform = 'translateY(8px)'; requestAnimationFrame(() => { el.style.opacity = ''; el.style.transform = ''; }); el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } };
  if (S.reveal) applyReveal();
  $('#btn-next-step').onclick = window.__sfNextStep;
  $('#tg-reveal').onclick = e => { S.reveal = !S.reveal; saveS(); e.currentTarget.classList.toggle('on', S.reveal); $('#secs').classList.toggle('reveal-mode', S.reveal); $('#reveal-next').hidden = !S.reveal; if (S.reveal) { revealIdx = 0; applyReveal(); } else units().forEach(el => el.classList.remove('hidden')); toast(S.reveal ? '逐步揭示：点“下一步”一段段看' : '已展开全部解析'); };
  // 题目固定：顶部模式下滚动收起
  const qc = $('#qcard');
  if (mode === 'top') {
    qMiniLock = false; let openAt = 0;
    const onS = () => { if (!document.body.contains(qc)) { window.removeEventListener('scroll', onS); return; } const y = window.scrollY; if (qMiniLock) { if (Math.abs(y - openAt) > 260) { qMiniLock = false; } else return; } qc.classList.toggle('mini', y > 140); };
    window.addEventListener('scroll', onS, { passive: true });
    qc.addEventListener('click', e => { if (qc.classList.contains('mini')) { qc.classList.remove('mini'); qMiniLock = true; openAt = window.scrollY; e.preventDefault(); } });
  }
  if (mode === 'fab') { $('#qfab').onclick = () => openQSheet(qInner); }
});
function openQSheet(inner) { $('#qsheet').innerHTML = `<div class="grab"></div><div class="qcard" style="box-shadow:none;border:0;padding:6px 2px">${inner}</div><div style="text-align:center;margin-top:10px"><button class="btn" onclick="document.getElementById('qsheet-layer').hidden=true">收起</button></div>`; $('#qsheet-layer').hidden = false; }
$('#qsheet-layer').onclick = e => { if (e.target.id === 'qsheet-layer') e.currentTarget.hidden = true; };

/* =============== 页面：错题集 =============== */
route(/^\/wrong$/, () => {
  setCrumb('错题集');
  const l = SF.problems.filter(p => PROG[p.id] === 'wrong');
  app.innerHTML = `<div class="page"><p class="eyebrow">点了“还不会”的题都在这</p><h1>错题集</h1>
  <p class="lead">回炉方法：先只看题目自己做（打开逐步揭示），卡住了再一步步点开；做出来了就点“会了”，它会从这里离开。</p>
  ${l.length ? `<div class="row wrap" style="margin:10px 0"><a class="btn primary" href="#/p/${l[0].id}?from=wrong">从第一题开始回炉</a><button class="btn" id="w-print">打印错题（含标准答案）</button></div>
  <div class="plist">${l.map(p => pcard(p).replace(`href="#/p/${p.id}"`, `href="#/p/${p.id}?from=wrong"`) + (NOTES[p.id] ? '' : '')).join('')}</div>
  <div id="w-printarea" hidden>${l.map(p => `<div class="card flat" style="margin:10px 0"><b>${p.id} ${tex(p.title)}</b><div>${tex(p.q)}</div><hr><div class="prose">${tex(p.std)}</div>${NOTES[p.id] ? `<p class="muted">我的笔记：${esc(NOTES[p.id])}</p>` : ''}</div>`).join('')}</div>`
    : `<div class="empty">${stickerImg('happy', 90)}<p>错题集是空的。</p><p class="small">做题时点“还不会”，题目就会到这里来。</p><a class="btn" href="#/bank">去题库</a></div>`}
  ${footer()}</div>`;
  const pb = $('#w-print'); if (pb) pb.onclick = () => { const a = $('#w-printarea'); a.hidden = false; $('.plist').hidden = true; window.print(); setTimeout(() => { a.hidden = true; $('.plist').hidden = false; }, 500); };
});

/* =============== 页面：速查表 =============== */
route(/^\/cheat$/, () => {
  setCrumb('速查表');
  app.innerHTML = `<div class="page"><div class="row wrap"><div><p class="eyebrow">考前一页过完</p><h1>速查表</h1></div><span class="spacer"></span><button class="btn no-print" onclick="window.print()">打印 / 存成 PDF</button></div>
  <div class="row wrap no-print" style="margin:6px 0 14px;gap:8px">${SF.cheat.map((c, i) => `<a class="chip" href="javascript:void(0)" data-cj="${i}">${tex(c.t)}</a>`).join('')}</div>
  <div class="cheat-grid">${SF.cheat.map((c, i) => `<section class="cheat-card prose" id="cj${i}"><h3>${tex(c.t)}${c.ch ? `<small>§${c.ch}</small>` : ''}</h3>${c.items.map(it => `<div class="cheat-item">${tex(it)}</div>`).join('')}</section>`).join('')}</div>${footer()}</div>`;
  $$('[data-cj]').forEach(a => a.onclick = () => $('#cj' + a.dataset.cj).scrollIntoView({ behavior: 'smooth', block: 'start' }));
});

/* =============== 页面：模拟卷 =============== */
route(/^\/exam$/, () => {
  setCrumb('模拟卷');
  const res = store.get('examRes', {});
  app.innerHTML = `<div class="page narrow"><p class="eyebrow">按“选择 + 填空 + 计算 + 证明”出题，题目都从课件练习题改编</p><h1>模拟卷</h1>
  <p class="lead">建议：找一个安静的 2 小时，手机静音，题目写在纸上。选择题在网页上点选（自动判分）；交卷后每道题都会展开<b>考点 → 思路 → 详细解答 → 评分细则 → 易错点</b>，照细则给自己打分，比只看答案更能知道自己丢在哪。</p>
  ${SF.exams.map(e => `<div class="card" style="margin-top:14px"><div class="row wrap"><div style="flex:1;min-width:220px"><h3 style="margin:0">${e.title}</h3><p class="muted" style="margin:.2em 0 0">${e.desc}</p></div>
  ${res[e.id] ? `<div style="text-align:center"><div class="muted small">上次得分</div><div class="calc-out">${res[e.id].score}/${e.total}</div></div>` : ''}<a class="btn primary" href="#/exam/${e.id}">${res[e.id] ? '再做一次' : '开始'}</a></div></div>`).join('')}
  <div class="tip"><b>怎么给自己打分</b><p>每道大题下面都有<b>评分细则表</b>：逐行对照，你写到了哪一行就拿那一行的分。一般规律：计算题“方法对、过程完整、结果对”才满分；证明题关键一步（造的函数 / 用的定理）写对就有一半分，条件验证写全才满分。</p></div>${footer()}</div>`;
});
route(/^\/exam\/(\w+)$/, (m) => {
  const e = SF.exams.find(x => x.id === m[1]); if (!e) return notFound();
  setCrumb(e.title);
  const key = 'exam.' + e.id; let st = store.get(key, { ans: {}, self: {}, submitted: false, start: null });
  let qn = 0;
  const body = e.secs.map(sec => `<div class="paper-sec">${sec.name}</div>` + sec.qs.map(q => { qn++; const k = 'q' + qn; q._k = k; q._n = qn;
    return `<div class="eq" data-k="${k}"><div class="eq-q"><span class="no">${qn}.</span><div style="min-width:0;flex:1">${tex(q.q)} <span class="muted small">（${q.pts} 分）</span></div></div>
    ${q.type === 'choice' ? `<div class="opts">${q.opts.map((o, j) => { const L = 'ABCD'[j]; return `<button data-opt="${L}">${L}. ${tex(o)}</button>`; }).join('')}</div>` : ''}
    <div class="sol" hidden><span class="sol-ans">答案：${tex(q.ans)}</span>${solHTML(q)}${q.ref && byId[q.ref] ? `<p class="small" style="margin-bottom:0">同类题精讲：<a href="#/p/${q.ref}">${q.ref} ${tex(byId[q.ref].title)}</a></p>` : ''}</div>
    ${q.type !== 'choice' ? `<div class="self" hidden><span class="muted">对照细则给自己打分：</span><button class="btn sm" data-self="1">满分 ${q.pts}</button>${q.pts >= 10 ? `<button class="btn sm" data-self="0.7">7 分</button>` : ''}<button class="btn sm" data-self="0.5">一半 ${q.pts / 2}</button>${q.pts >= 10 ? `<button class="btn sm" data-self="0.3">3 分</button>` : ''}<button class="btn sm" data-self="0">0 分</button></div>` : ''}
    </div>`; }).join('')).join('');
  app.innerHTML = `<div class="page"><div class="paper">
    <div class="exam-bar no-print"><span class="clock" id="ex-clock">${fmt(e.time * 60)}</span><span class="muted small" id="ex-state">未开始</span><span class="spacer"></span>
      <button class="btn sm" id="ex-start">开始计时</button><button class="btn sm primary" id="ex-submit">交卷看答案</button><button class="btn sm ghost" id="ex-reset">清空重做</button></div>
    <div class="paper-head"><h1>${e.title}</h1><div class="sub">数学分析选讲 · 考试时间 ${e.time} 分钟 · 满分 ${e.total} 分</div></div>
    ${body}
    <div class="card" id="ex-result" hidden style="margin-top:20px;text-align:center"></div>
  </div>${footer()}</div>`;
  const allQs = e.secs.flatMap(s => s.qs);
  const paint = () => {
    allQs.forEach(q => { const box = $(`.eq[data-k="${q._k}"]`); const a = st.ans[q._k];
      if (q.type === 'choice') $$('[data-opt]', box).forEach(b => { b.classList.toggle('sel', a === b.dataset.opt && !st.submitted); b.classList.toggle('right', st.submitted && b.dataset.opt === q.ans.replace(/[^A-D]/g, '')); b.classList.toggle('wrongsel', st.submitted && a === b.dataset.opt && b.dataset.opt !== q.ans.replace(/[^A-D]/g, '')); });
      $('.sol', box).hidden = !st.submitted; const sf = $('.self', box); if (sf) { sf.hidden = !st.submitted; $$('[data-self]', sf).forEach(b => b.classList.toggle('primary', String(st.self[q._k]) === b.dataset.self)); }
    });
    $('#ex-state').textContent = st.submitted ? '已交卷' : st.start ? '作答中' : '未开始';
    if (st.submitted) showResult();
  };
  const showResult = () => {
    let auto = 0, self = 0, pending = 0;
    allQs.forEach(q => { if (q.type === 'choice') { if (st.ans[q._k] === q.ans.replace(/[^A-D]/g, '')) auto += q.pts; } else if (st.self[q._k] != null) self += q.pts * st.self[q._k]; else pending++; });
    const score = Math.round((auto + self) * 10) / 10; const r = $('#ex-result'); r.hidden = false;
    r.innerHTML = `<div class="muted">本卷得分</div><div class="score-big">${score}<span class="muted" style="font-size:22px">/${e.total}</span></div><p class="muted">选择题自动判分 ${auto} 分 · 自评 ${self} 分${pending ? ` · 还有 ${pending} 题没自评` : ''}</p>
    <div class="row wrap" style="justify-content:center"><button class="btn" id="ex-towrong">把丢分题的同类题加入错题集</button><a class="btn" href="#/exam">返回</a></div>`;
    const res = store.get('examRes', {}); res[e.id] = { score, at: Date.now() }; store.set('examRes', res);
    $('#ex-towrong').onclick = () => { let n = 0; allQs.forEach(q => { const lost = q.type === 'choice' ? st.ans[q._k] !== q.ans.replace(/[^A-D]/g, '') : (st.self[q._k] ?? 0) < 1; if (lost && q.ref && byId[q.ref]) { PROG[q.ref] = 'wrong'; n++; } }); saveP(); toast(n ? `已加入 ${n} 道同类题` : '没有需要加入的题'); };
  };
  app.onclick = ev => {
    const ob = ev.target.closest('[data-opt]'); if (ob && !st.submitted) { const k = ob.closest('.eq').dataset.k; st.ans[k] = ob.dataset.opt; store.set(key, st); paint(); return; }
    const sb = ev.target.closest('[data-self]'); if (sb) { const k = sb.closest('.eq').dataset.k; st.self[k] = +sb.dataset.self; store.set(key, st); paint(); }
  };
  let iv;
  const tick = () => { if (!document.body.contains($('#ex-clock'))) { clearInterval(iv); app.onclick = null; return; } const left = e.time * 60 - Math.floor((Date.now() - st.start) / 1000); $('#ex-clock').textContent = fmt(Math.max(0, left)); $('#ex-clock').style.color = left < 600 ? 'var(--red)' : ''; if (left <= 0) { clearInterval(iv); toast('时间到！可以交卷了'); } };
  if (st.start && !st.submitted) { iv = setInterval(tick, 1000); tick(); }
  $('#ex-start').onclick = () => { if (!st.start) { st.start = Date.now(); store.set(key, st); } clearInterval(iv); iv = setInterval(tick, 1000); tick(); toast('开始计时，加油'); };
  $('#ex-submit').onclick = () => { if (!st.submitted && !confirm('确定交卷？交卷后会显示答案。')) return; st.submitted = true; clearInterval(iv); store.set(key, st); paint(); $('#ex-result').scrollIntoView({ behavior: 'smooth' }); popSticker('交卷！'); };
  $('#ex-reset').onclick = () => { if (!confirm('清空这套卷子的作答记录？')) return; st = { ans: {}, self: {}, submitted: false, start: null }; store.set(key, st); clearInterval(iv); $('#ex-clock').textContent = fmt(e.time * 60); $('#ex-result').hidden = true; paint(); };
  paint();
});
function solHTML(q) {
  const o = q.sol; if (!o) return '';
  if (typeof o === 'string') return `<div class="prose">${tex(o)}</div>`;
  const part = (cls, lbl, body) => body ? `<div class="sol-part ${cls}"><span class="lbl">${lbl}</span><div class="prose">${body}</div></div>` : '';
  let h = '';
  h += part('k', '考点', o.k && tex(o.k));
  if (o.opts) h += part('opts-why', '逐个选项看', `<ul>${o.opts.map((t, j) => `<li><b>${'ABCD'[j]}</b>　${tex(t)}</li>`).join('')}</ul>`);
  h += part('idea', '思路：怎么想到', o.idea && tex(o.idea));
  if (o.steps) h += part('steps', '详细解答', `<div class="sol-steps">${o.steps.map(s => Array.isArray(s) ? `<div>${tex(s[0])}${s[1] ? `<span class="why">${tex(s[1])}</span>` : ''}</div>` : `<div>${tex(s)}</div>`).join('')}</div>`);
  if (o.sk) h += `<div class="sk">${SF.sk(o.sk)}</div>`;
  if (o.score) h += part('score', `评分细则（共 ${q.pts} 分）`, `<table>${o.score.map(r => `<tr><td>${tex(r[0])}</td><td>${r[1]} 分</td></tr>`).join('')}</table>`);
  h += part('trap', '易错 · 扣分点', o.trap && tex(o.trap));
  return h;
}
const fmt = s => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0'); };

/* =============== 页面：我的（手机） =============== */
route(/^\/me$/, () => {
  setCrumb('我的');
  const st = stats();
  app.innerHTML = `<div class="page narrow"><h1>我的</h1>
  <div class="card"><div class="row"><div style="flex:1"><div class="muted small">掌握度</div><div class="calc-out">${Math.round(st.ok / st.total * 100)}%</div></div>${SF.mascot(st.ok ? 'happy' : 'think', 64)}</div>
  <div class="stat-row"><span><b>${st.ok}</b>会了</span><span><b>${st.wrong}</b>错题</span><span><b>${daysLeft()}</b>天后考试</span></div></div>
  <div class="grid quick-grid" style="margin-top:14px">
    <a class="card" href="#/plan"><h4 style="margin:0">☰ 速成路线</h4><p>14 天每日任务</p></a>
    <a class="card" href="#/wrong"><h4 style="margin:0">✗ 错题集 ${st.wrong ? `<span class="badge" style="margin-left:6px">${st.wrong}</span>` : ''}</h4><p>点了“还不会”的题</p></a>
    <a class="card" href="#/exam"><h4 style="margin:0">◷ 模拟卷</h4><p>3 套限时模拟</p></a>
    <a class="card" href="#/settings"><h4 style="margin:0">⚙ 设置</h4><p>纸张颜色、字号、题目固定方式、漫画效果</p></a>
    <a class="card" href="#/home#manual" onclick="setTimeout(()=>document.getElementById('manual')?.scrollIntoView(),300)"><h4 style="margin:0">? 说明书</h4><p>各功能怎么用</p></a>
  </div>${footer()}</div>`;
});

/* =============== 页面：设置 =============== */
const THEMES = [['manga', '彩漫日光', '#fff4dc', ['#1f6fe0', '#e8352b', '#ffd23f'], 'rgba(31,111,224,.25)'], ['tone', '复古美漫', '#efe3c6', ['#2a5d9f', '#c8372d', '#f2c230'], 'rgba(200,55,45,.25)'], ['night', '霓虹夜读', '#12131c', ['#5ea8ff', '#ff5c5c', '#ffd84d'], 'rgba(94,168,255,.3)']];
function themePanel(full) {
  const sw = THEMES.map(([k, n, bg, cs, dot]) => `<div class="swatch ${S.theme === k ? 'on' : ''}" data-theme="${k}"><div class="sw" style="background-color:${bg};background-image:radial-gradient(${dot} 1.1px,transparent 1.5px)"><i style="background:${cs[0]}"></i><i style="background:${cs[1]};width:10px"></i><i style="background:${cs[2]};width:26px"></i></div>${n}</div>`).join('');
  const r = (key, lbl, sub, min, max, step, unit) => `<div class="set-row"><div class="txt"><b>${lbl}</b><span>${sub}</span></div><div class="ctl wide"><input type="range" min="${min}" max="${max}" step="${step}" value="${S[key]}" data-range="${key}"><output>${S[key]}${unit}</output></div></div>`;
  const tg = (key, lbl, sub) => `<div class="set-row"><div class="txt"><b>${lbl}</b><span>${sub}</span></div><div class="ctl"><button class="toggle ${S[key] ? 'on' : ''}" data-tg="${key}"></button></div></div>`;
  const sg = (key, lbl, sub, items) => `<div class="set-row"><div class="txt"><b>${lbl}</b><span>${sub}</span></div><div class="ctl"><div class="seg" data-sg="${key}">${items.map(([v, t]) => `<button data-v="${v}" class="${S[key] === v ? 'on' : ''}">${t}</button>`).join('')}</div></div></div>`;
  return `<h3>彩漫配色</h3><div class="theme-swatches">${sw}</div>
  ${r('warm', '暖光滤镜', '给整个屏幕加一层暖黄色，晚上看更不刺眼', 0, 30, 1, '%')}
  ${r('fs', '字号', '正文文字大小', 14, 22, 1, 'px')}
  ${r('lh', '行距', '行与行之间的空隙，大一点更好读', 1.5, 2.2, 0.05, '')}
  ${sg('font', '正文字体', '黑体清楚；宋体像书；楷体温柔', [['sans', '黑体'], ['serif', '宋体'], ['kai', '楷体']])}
  ${full ? `
  ${sg('qmode', '看解析时题目怎么固定', '自动：电脑左右分栏，平板手机吸顶', [['auto', '自动'], ['split', '左右分栏'], ['top', '吸在顶部'], ['fab', '浮动按钮']])}
  ${tg('reveal', '默认打开“逐步揭示”', '解析一段一段出现，适合先自己想')}
  ${tg('autoTimer', '打开题目自动计时', '每道题自动开始正计时，看自己用了多久')}
  ${tg('stars', '显示难度星级', '★ 必拿 / ★★ 争取 / ★★★ 冲刺')}
  ${tg('motion', '过渡动画', '页面切换、展开收起的动画；关掉更省电')}
  ${isApple ? tg('glass', '苹果设备毛玻璃材质', '顶栏、底栏、弹出面板使用系统同款半透明模糊') : ''}
  ${tg('pop', '漫画效果字', '答对、打勾、交卷时弹出墨墨和“拿下！”爆炸框')}` : `<div style="text-align:center;margin-top:12px"><a class="btn" href="#/settings" onclick="document.getElementById('theme-layer').hidden=true">更多设置 →</a></div>`}`;
}
function bindPanel(root) {
  $$('[data-theme]', root).forEach(el => el.onclick = () => { S.theme = el.dataset.theme; saveS(); applySettings(); $$('[data-theme]', root).forEach(x => x.classList.toggle('on', x === el)); SF.vis && SF.vis.redrawAll(); });
  $$('[data-range]', root).forEach(el => el.oninput = () => { const k = el.dataset.range; S[k] = +el.value; el.nextElementSibling.textContent = el.value + (k === 'warm' ? '%' : k === 'fs' ? 'px' : ''); saveS(); applySettings(); });
  $$('[data-tg]', root).forEach(el => el.onclick = () => { const k = el.dataset.tg; S[k] = !S[k]; el.classList.toggle('on', S[k]); saveS(); applySettings(); });
  $$('[data-sg]', root).forEach(sg => sg.onclick = e => { const b = e.target.closest('button'); if (!b) return; S[sg.dataset.sg] = b.dataset.v; saveS(); applySettings(); $$('button', sg).forEach(x => x.classList.toggle('on', x === b)); });
}
route(/^\/settings$/, () => {
  setCrumb('设置');
  app.innerHTML = `<div class="page narrow"><h1>设置</h1>
  <div class="card">${themePanel(true)}</div>
  <h2>数据</h2>
  ${say('think', '<b>墨墨：</b>讲解、题目、图片在任何设备上打开都一样；只有你的进度、错题、笔记存在这个浏览器里。换设备前先“导出备份”，到新设备“导入备份”就接上了。')}
  <div class="card"><div class="set-row"><div class="txt"><b>导出备份</b><span>进度、错题、笔记、设置打包成一个文件</span></div><div class="ctl"><button class="btn sm" id="d-exp">导出</button></div></div>
  <div class="set-row"><div class="txt"><b>导入备份</b><span>在新设备上恢复</span></div><div class="ctl"><label class="btn sm">导入<input type="file" id="d-imp" accept=".json,application/json" hidden></label></div></div>
  <div class="set-row"><div class="txt"><b>清空做题记录</b><span>所有“会了/错题”状态和笔记清零（设置保留）</span></div><div class="ctl"><button class="btn sm bad" id="d-clr">清空</button></div></div></div>
  ${footer()}</div>`;
  bindPanel(app);
  $('#d-exp').onclick = () => { const data = { v: 1, settings: S, progress: PROG, notes: NOTES, plan: store.get('planDone', {}), exams: store.get('examRes', {}) }; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' })); a.download = '数分速成-备份.json'; a.click(); };
  $('#d-imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const d = JSON.parse(t); if (d.settings) { S = Object.assign({}, DEF, d.settings); if (!['manga', 'tone', 'night'].includes(S.theme)) S.theme = 'manga'; delete S.sticker; saveS(); } if (d.progress) { PROG = d.progress; saveP(); } if (d.notes) { NOTES = d.notes; store.set('notes', NOTES); } if (d.plan) store.set('planDone', d.plan); if (d.exams) store.set('examRes', d.exams); applySettings(); updatePct(); toast('导入成功'); render(); } catch (err) { toast('文件格式不对'); } }); };
  $('#d-clr').onclick = () => { if (confirm('确定清空全部做题记录和笔记？这个操作不能撤销。')) { PROG = {}; NOTES = {}; saveP(); store.set('notes', NOTES); updatePct(); toast('已清空'); } };
});

function notFound() { setCrumb('没找到'); app.innerHTML = `<div class="page narrow"><div class="empty">${stickerImg('shock', 90)}<h2>这个页面不存在</h2><a class="btn" href="#/home">回首页</a></div></div>`; }

/* ---------------- 主题快捷面板 ---------------- */
$('#btn-theme').onclick = () => { const sh = $('#theme-sheet'); sh.innerHTML = '<div class="grab"></div>' + themePanel(false); bindPanel(sh); $('#theme-layer').hidden = false; };
$('#theme-layer').onclick = e => { if (e.target.id === 'theme-layer') e.currentTarget.hidden = true; };

/* ---------------- 搜索 ---------------- */
let IDX = null;
function buildIndex() {
  IDX = [];
  SF.problems.forEach(p => IDX.push({ g: '题目', t: `${p.id} · ${plain(p.title)}`, d: plain(p.q), k: (p.title + ' ' + p.q + ' ' + (p.tags || []).join(' ') + ' ' + chName(p.ch) + ' ' + SF.types[p.type]).toLowerCase().replace(/\\/g, ''), h: '#/p/' + p.id }));
  SF.chapters.forEach(c => { const L = SF.learn[c.id]; if (!L) return; IDX.push({ g: '知识讲解', t: `§${c.id} ${c.title}`, d: plain(L.one), k: (c.title + ' ' + L.one + ' ' + (L.tagline || '')).toLowerCase(), h: '#/learn/' + c.id });
    L.blocks.forEach((b, i) => IDX.push({ g: '知识讲解', t: `§${c.id} · ${plain(b.h)}`, d: plain(b.html).slice(0, 80), k: (b.h + ' ' + plain(b.html)).toLowerCase(), h: '#/learn/' + c.id, anchor: 'b' + i })); });
  SF.cheat.forEach((c, i) => IDX.push({ g: '速查表', t: c.t, d: plain(c.items.join(' ')).slice(0, 80), k: (c.t + ' ' + c.items.join(' ')).toLowerCase().replace(/\\/g, ''), h: '#/cheat', anchor: 'cj' + i }));
  [['首页 · 说明书', '#/home'], ['速成路线', '#/plan'], ['错题集', '#/wrong'], ['模拟卷', '#/exam'], ['设置 · 纸张颜色 · 备份', '#/settings'], ['总评估算器', '#/home']].forEach(([t, h]) => IDX.push({ g: '页面', t, d: '', k: t.toLowerCase(), h }));
}
let srSel = 0, srItems = [];
function openSearch() { if (!IDX) buildIndex(); $('#search-layer').hidden = false; const i = $('#search-input'); i.value = ''; doSearch(''); setTimeout(() => i.focus(), 30); }
function closeSearch() { $('#search-layer').hidden = true; }
function doSearch(q) {
  q = q.trim().toLowerCase();
  const box = $('#search-results');
  if (!q) { box.innerHTML = `<div class="sr-group">试试这些</div>` + ['两边夹', '递推', '格林公式', '泰勒', '交换积分次序', '收敛半径', '中值定理', '一致连续'].map(w => `<a class="sr-item" data-w="${w}"><div class="sr-t">${w}</div></a>`).join(''); srItems = $$('.sr-item', box); srSel = -1; $$('[data-w]', box).forEach(a => a.onclick = () => { $('#search-input').value = a.dataset.w; doSearch(a.dataset.w); }); return; }
  const toks = q.split(/\s+/).filter(Boolean);
  const hits = IDX.map(it => { let sc = 0; for (const t of toks) { const i = it.k.indexOf(t); if (i < 0) return null; sc += (it.t.toLowerCase().includes(t) ? 10 : 1); } return [sc, it]; }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 40).map(x => x[1]);
  if (!hits.length) { box.innerHTML = `<div class="empty small">没找到“${esc(q)}”。换个说法，比如“二重极限”“格林”。</div>`; srItems = []; return; }
  const mk = s => { let r = esc(s); toks.forEach(t => { r = r.replace(new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => `<mark>${m}</mark>`); }); return r; };
  let out = '', g = '';
  hits.forEach(h => { if (h.g !== g) { g = h.g; out += `<div class="sr-group">${g}</div>`; } out += `<a class="sr-item" href="${h.h}" ${h.anchor ? `data-anchor="${h.anchor}"` : ''}><div class="sr-t">${mk(h.t)}</div>${h.d ? `<div class="sr-d">${mk(h.d)}</div>` : ''}</a>`; });
  box.innerHTML = out; srItems = $$('.sr-item', box); srSel = 0; paintSel();
  srItems.forEach(a => a.onclick = () => { closeSearch(); const an = a.dataset.anchor; if (an) setTimeout(() => { const t = document.getElementById(an); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 450); });
}
function paintSel() { srItems.forEach((a, i) => a.classList.toggle('on', i === srSel)); const a = srItems[srSel]; a && a.scrollIntoView({ block: 'nearest' }); }
$('#btn-search').onclick = openSearch;
$('#search-close').onclick = closeSearch;
$('#search-layer').onclick = e => { if (e.target.id === 'search-layer') closeSearch(); };
$('#search-input').oninput = e => doSearch(e.target.value);
$('#search-input').onkeydown = e => {
  if (e.key === 'ArrowDown') { srSel = Math.min(srItems.length - 1, srSel + 1); paintSel(); e.preventDefault(); }
  else if (e.key === 'ArrowUp') { srSel = Math.max(0, srSel - 1); paintSel(); e.preventDefault(); }
  else if (e.key === 'Enter') { const a = srItems[srSel]; if (a) a.click(); if (a && a.href) location.hash = a.getAttribute('href'); }
  else if (e.key === 'Escape') closeSearch();
};

/* ---------------- 计时器 ---------------- */
const T = { mode: 'up', running: false, base: 0, acc: 0, target: 25 * 60, phase: 'work', iv: null };
function openTimer() { $('#timer').hidden = false; }
function timerSet(mode) { T.mode = mode; $$('#timer-modes button').forEach(b => b.classList.toggle('on', b.dataset.mode === mode)); $('#timer-presets').hidden = mode !== 'down'; if (mode === 'tomato') { T.phase = 'work'; T.target = 25 * 60; } if (mode === 'down' && !T.target) T.target = 120 * 60; timerReset(); }
function elapsed() { return T.acc + (T.running ? (Date.now() - T.base) / 1000 : 0); }
function timerPaint() {
  const e = Math.floor(elapsed()); let show = e, sub = '';
  if (T.mode === 'up') { sub = T.running ? '专心中…' : (e ? '已暂停' : '点开始，专心做一道题'); }
  else { const left = Math.max(0, T.target - e); show = left; sub = T.mode === 'tomato' ? (T.phase === 'work' ? '专注 25 分钟' : '休息 5 分钟，起来走走') : '倒计时'; if (left === 0 && T.running) { timerPause(); if (T.mode === 'tomato') { T.phase = T.phase === 'work' ? 'rest' : 'work'; T.target = (T.phase === 'work' ? 25 : 5) * 60; T.acc = 0; toast(T.phase === 'rest' ? '番茄完成！休息 5 分钟' : '休息结束，继续'); popSticker(); timerStart(); return; } else { toast('时间到！'); $('#timer-face').classList.add('alert'); } } }
  $('#timer-face').textContent = fmt(show); if (sub) $('#timer-sub').textContent = sub;
  $('#btn-timer').classList.toggle('running', T.running);
}
function timerStart() { if (T.running) return; T.running = true; T.base = Date.now(); $('#timer-face').classList.remove('alert'); $('#timer-start').textContent = '暂停'; clearInterval(T.iv); T.iv = setInterval(timerPaint, 250); timerPaint(); }
function timerPause() { if (!T.running) return; T.acc = elapsed(); T.running = false; $('#timer-start').textContent = '继续'; clearInterval(T.iv); timerPaint(); }
function timerReset() { T.running = false; T.acc = 0; clearInterval(T.iv); $('#timer-start').textContent = '开始'; $('#timer-face').classList.remove('alert'); timerPaint(); }
$('#btn-timer').onclick = () => { const t = $('#timer'); t.hidden = !t.hidden; };
$('#timer-close').onclick = () => { $('#timer').hidden = true; };
$('#timer-start').onclick = () => T.running ? timerPause() : timerStart();
$('#timer-reset').onclick = timerReset;
$('#timer-modes').onclick = e => { const b = e.target.closest('button'); if (b) timerSet(b.dataset.mode); };
$('#timer-presets').onclick = e => { const b = e.target.closest('button'); if (b) { T.target = +b.dataset.min * 60; timerReset(); } };
(function drag() {
  const el = $('#timer'), h = $('#timer-drag'); let sx, sy, ox, oy, on = false;
  h.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; on = true; const r = el.getBoundingClientRect(); sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top; h.setPointerCapture(e.pointerId); });
  h.addEventListener('pointermove', e => { if (!on) return; const x = Math.min(innerWidth - el.offsetWidth - 4, Math.max(4, ox + e.clientX - sx)), y = Math.min(innerHeight - el.offsetHeight - 4, Math.max(4, oy + e.clientY - sy)); Object.assign(el.style, { left: x + 'px', top: y + 'px', right: 'auto', bottom: 'auto' }); });
  h.addEventListener('pointerup', () => on = false);
})();

/* ---------------- 键盘 ---------------- */
document.addEventListener('keydown', e => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); openSearch(); return; }
  if (e.key === 'Escape') { closeSearch(); $('#theme-layer').hidden = true; $('#qsheet-layer').hidden = true; closeNav(); return; }
  if (typing) return;
  if (location.hash.startsWith('#/p/')) {
    if (e.key === 'ArrowRight') { const a = $$('.prob-foot a').pop(); a && a.getAttribute('href').startsWith('#/p/') && a.click(); }
    if (e.key === 'ArrowLeft') { const a = $$('.prob-foot a')[0]; a && a.getAttribute('href') && a.getAttribute('href').startsWith('#/p/') && a.click(); }
    if (e.key === 'n' || e.key === 'N') window.__sfNextStep && window.__sfNextStep();
  }
});

/* ---------------- 启动 ---------------- */
buildNav(); updateBadges();
if (!location.hash) history.replaceState(null, '', '#/home');
render();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
