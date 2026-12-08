/* ============ 草稿纸分镜：用很短的描述画出彩色漫画风的考场草图 ============
   规格 spec = { v:[x0,x1,y0,y1], ops:[...], cap:'说明', h:高度比例 }
   ops（每项是一个数组）：
     ['ax', {x:'x',y:'y',o:true}]                坐标轴（o:false 不写原点 O）
     ['f',  'x*x', a, b, st, n]                 画 y=f(x)（n 为采样点数，可省）
     ['xf', 'y*y', c, d, st]                    画 x=g(y)
     ['reg', 'f下', 'f上', a, b, fill]           两条曲线之间的区域（x 从 a 到 b）
     ['hreg','g左', 'g右', c, d, fill]           横向区域（y 从 c 到 d）
     ['pg', [[x,y],...], st, fill]              折线/多边形（st 含 z 表示闭合）
     ['ci', cx, cy, r, st, fill]                圆
     ['arc', cx, cy, r, t0, t1, st]             圆弧（角度用度）
     ['ln', x1, y1, x2, y2, st]                 线段（st 含 a 加箭头）
     ['dot', x, y, st]                          点（st 含 o 为空心）
     ['tx', x, y, '文字', st]                    文字（st：c 居中 R 右对齐 s 小号 b 粗 i 斜体 r 红）
     ['bub', x, y, '台词', st]                   漫画对白气泡（st 含 l 尾巴朝左下）
     ['fx', '唰！']                              右上角效果字
     ['vs', x, 'f下', 'f上', st]                 竖直“穿线”（x 处从下边界穿到上边界，带箭头）
     ['hs', y, 'g左', 'g右', st]                 水平“穿线”
   st 字符：b 粗  d 虚线  g 灰  r 红  a 箭头  z 闭合  o 空心
   fill：tone 蓝网点 / tone2 黄橙密网点 / hatch 绿斜线 / hatch2 品红反斜线 / red 红斜线 / ink 实黑 / paper 纸白 */
(function () {
'use strict';
window.SF = window.SF || {};
SF.SK = SF.SK || {};
const cache = {};
function fn(s, v) {
  if (typeof s === 'function') return s;
  const k = v + ':' + s; if (cache[k]) return cache[k];
  // eslint-disable-next-line no-new-func
  return (cache[k] = new Function(v, 'with(Math){return (' + s + ');}'));
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const FILL = { tone: 'url(#sk-tone)', tone2: 'url(#sk-tone2)', hatch: 'url(#sk-hatch)', hatch2: 'url(#sk-hatch2)', red: 'url(#sk-red)', ink: 'var(--ink)', paper: 'var(--card)' };
function cls(st) {
  st = st || ''; const c = [];
  if (st.includes('b')) c.push('b'); if (st.includes('d')) c.push('d'); if (st.includes('g')) c.push('g'); if (st.includes('r')) c.push('r');
  return c.join(' ');
}
function mk(st) { return st && st.includes('a') ? ` marker-end="url(#${st.includes('r') ? 'sk-arr-r' : 'sk-arr'})"` : ''; }

SF.sk = function (spec) {
  if (typeof spec === 'string') spec = SF.SK[spec];
  if (!spec) return '';
  const W = 240, H = Math.round(240 * (spec.h || 0.75)), pad = 16;
  const [x0, x1, y0, y1] = spec.v || [-1, 1, -1, 1];
  const X = x => (pad + (x - x0) / (x1 - x0) * (W - 2 * pad)).toFixed(1);
  const Y = y => (H - pad - (y - y0) / (y1 - y0) * (H - 2 * pad)).toFixed(1);
  const sample = (f, a, b, n) => { const pts = []; n = n || 80; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; let y; try { y = f(x); } catch (e) { y = NaN; } if (isFinite(y)) pts.push([x, y]); } return pts; };
  const sampleY = (g, c, d, n) => { const pts = []; n = n || 80; for (let i = 0; i <= n; i++) { const y = c + (d - c) * i / n; let x; try { x = g(y); } catch (e) { x = NaN; } if (isFinite(x)) pts.push([x, y]); } return pts; };
  const path = (pts, close) => pts.length ? 'M' + pts.map(p => X(p[0]) + ' ' + Y(p[1])).join('L') + (close ? 'Z' : '') : '';
  let out = '';
  for (const op of spec.ops || []) {
    const t = op[0];
    if (t === 'ax') {
      const o = op[1] || {}; const ax = Math.min(Math.max(0, x0), x1), ay = Math.min(Math.max(0, y0), y1);
      out += `<line class="ax" x1="${X(x0)}" y1="${Y(ay)}" x2="${(+X(x1) + 6).toFixed(1)}" y2="${Y(ay)}" marker-end="url(#sk-arr)"/>`;
      if (o.y !== false) out += `<line class="ax" x1="${X(ax)}" y1="${Y(y0)}" x2="${X(ax)}" y2="${(+Y(y1) - 6).toFixed(1)}" marker-end="url(#sk-arr)"/>`;
      out += `<text class="lab s i" x="${(+X(x1) + 2).toFixed(1)}" y="${(+Y(ay) + 13).toFixed(1)}" text-anchor="end">${esc(o.x || 'x')}</text>`;
      if (o.y !== false) out += `<text class="lab s i" x="${(+X(ax) + 5).toFixed(1)}" y="${(+Y(y1) - 2).toFixed(1)}">${esc(o.y || 'y')}</text>`;
      if (o.o !== false) out += `<text class="lab s i" x="${(+X(ax) - 4).toFixed(1)}" y="${(+Y(ay) + 12).toFixed(1)}" text-anchor="end">O</text>`;
    } else if (t === 'f') {
      out += `<path class="${cls(op[4])}" d="${path(sample(fn(op[1], 'x'), op[2], op[3], op[5]))}"${mk(op[4])}/>`;
    } else if (t === 'xf') {
      out += `<path class="${cls(op[4])}" d="${path(sampleY(fn(op[1], 'y'), op[2], op[3]))}"${mk(op[4])}/>`;
    } else if (t === 'reg') {
      const lo = sample(fn(op[1], 'x'), op[3], op[4]), hi = sample(fn(op[2], 'x'), op[3], op[4]).reverse();
      out += `<path class="fill" style="fill:${FILL[op[5] || 'tone']}" d="${path(lo.concat(hi), true)}"/>`;
    } else if (t === 'hreg') {
      const l = sampleY(fn(op[1], 'y'), op[3], op[4]), r = sampleY(fn(op[2], 'y'), op[3], op[4]).reverse();
      out += `<path class="fill" style="fill:${FILL[op[5] || 'tone']}" d="${path(l.concat(r), true)}"/>`;
    } else if (t === 'pg') {
      const st = op[2] || ''; const f = op[3];
      out += `<path class="${cls(st)}${f ? ' fill' : ''}" ${f ? `style="fill:${FILL[f]}"` : ''} d="${path(op[1], st.includes('z'))}"${mk(st)}/>`;
    } else if (t === 'ci') {
      const rx = Math.abs(X(op[1] + op[3]) - X(op[1])), ry = Math.abs(Y(op[2] + op[3]) - Y(op[2]));
      const f = op[5];
      out += `<ellipse class="${cls(op[4])}${f ? ' fill' : ''}" ${f ? `style="fill:${FILL[f]}"` : ''} cx="${X(op[1])}" cy="${Y(op[2])}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}"/>`;
    } else if (t === 'arc') {
      const [cx, cy, r, a0, a1] = op.slice(1, 6); const pts = []; for (let i = 0; i <= 40; i++) { const a = (a0 + (a1 - a0) * i / 40) * Math.PI / 180; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
      out += `<path class="${cls(op[6])}" d="${path(pts)}"${mk(op[6])}/>`;
    } else if (t === 'ln') {
      out += `<line class="${cls(op[5])}" x1="${X(op[1])}" y1="${Y(op[2])}" x2="${X(op[3])}" y2="${Y(op[4])}"${mk(op[5])}/>`;
    } else if (t === 'dot') {
      const st = op[3] || '';
      out += `<circle class="dot${st.includes('o') ? ' o' : ''}${st.includes('r') ? ' r' : ''}" cx="${X(op[1])}" cy="${Y(op[2])}" r="3.2"/>`;
    } else if (t === 'tx') {
      const st = op[4] || ''; const anc = st.includes('c') ? 'middle' : st.includes('R') ? 'end' : 'start';
      out += `<text class="lab${st.includes('s') ? ' s' : ''}${st.includes('b') ? ' bb' : ''}${st.includes('i') ? ' i' : ''}${st.includes('r') ? ' r' : ''}" x="${X(op[1])}" y="${Y(op[2])}" text-anchor="${anc}">${esc(op[3])}</text>`;
    } else if (t === 'bub') {
      const txt = String(op[3]); const st = op[4] || ''; const w = Math.min(150, 12 + txt.length * 11.5), h = 24;
      let bx = +X(op[1]), by = +Y(op[2]);
      bx = Math.min(W - w / 2 - 3, Math.max(w / 2 + 3, bx));
      const tail = st.includes('l') ? `M${bx - w / 2 + 14} ${by + h / 2 - 1}L${bx - w / 2 + 4} ${by + h / 2 + 10}L${bx - w / 2 + 24} ${by + h / 2 - 1}` : `M${bx + w / 2 - 24} ${by + h / 2 - 1}L${bx + w / 2 - 6} ${by + h / 2 + 10}L${bx + w / 2 - 14} ${by + h / 2 - 1}`;
      out += `<g class="bub"><path d="${tail}"/><rect x="${bx - w / 2}" y="${by - h / 2}" width="${w}" height="${h}" rx="12"/><text x="${bx}" y="${by + 4.5}" text-anchor="middle">${esc(txt)}</text></g>`;
    } else if (t === 'fx') {
      out += `<text class="fxw" x="${W - 10}" y="24" text-anchor="end" transform="rotate(-8 ${W - 10} 24)">${esc(op[1])}</text>`;
    } else if (t === 'vs') {
      const x = op[1]; const a = fn(op[2], 'x')(x), b = fn(op[3], 'x')(x); const st = op[4] || 'r';
      out += `<line class="${cls(st)} b" x1="${X(x)}" y1="${(+Y(a) + 14).toFixed(1)}" x2="${X(x)}" y2="${(+Y(b) - 14).toFixed(1)}" marker-end="url(#${st.includes('r') ? 'sk-arr-r' : 'sk-arr'})"/>`;
      out += `<circle class="dot${st.includes('r') ? ' r' : ''}" cx="${X(x)}" cy="${Y(a)}" r="2.6"/><circle class="dot${st.includes('r') ? ' r' : ''}" cx="${X(x)}" cy="${Y(b)}" r="2.6"/>`;
    } else if (t === 'hs') {
      const y = op[1]; const a = fn(op[2], 'y')(y), b = fn(op[3], 'y')(y); const st = op[4] || 'r';
      out += `<line class="${cls(st)} b" x1="${(+X(a) - 14).toFixed(1)}" y1="${Y(y)}" x2="${(+X(b) + 14).toFixed(1)}" y2="${Y(y)}" marker-end="url(#${st.includes('r') ? 'sk-arr-r' : 'sk-arr'})"/>`;
      out += `<circle class="dot${st.includes('r') ? ' r' : ''}" cx="${X(a)}" cy="${Y(y)}" r="2.6"/><circle class="dot${st.includes('r') ? ' r' : ''}" cx="${X(b)}" cy="${Y(y)}" r="2.6"/>`;
    }
  }
  return `<figure class="sk-fig"><svg class="sk-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(spec.cap || '草图')}">${out}</svg>${spec.cap ? `<figcaption>${spec.cap}</figcaption>` : ''}</figure>`;
};

/* 分镜条：多格连环画，展示“草图怎么一步步变化” */
SF.story = function (list, title) {
  if (typeof list === 'string') list = SF.SK[list];
  if (!list || !list.length) return '';
  return `<div class="story">${title ? `<div class="story-h">${title}</div>` : ''}<div class="story-row">${list.map((s, i) => `<div class="panel"><span class="pno">${i + 1}</span>${SF.sk(s)}</div>`).join('')}</div></div>`;
};

/* 挂载：<div class="sk" data-sk="key"> 或 <div class="story-mount" data-story="key" data-title="..."> */
SF.mountSketch = function (root) {
  (root || document).querySelectorAll('.sk[data-sk]').forEach(el => { if (el._m) return; el._m = 1; el.innerHTML = SF.sk(el.dataset.sk) || ''; });
  (root || document).querySelectorAll('.story-mount[data-story]').forEach(el => { if (el._m) return; el._m = 1; el.innerHTML = SF.story(el.dataset.story, el.dataset.title || ''); });
};

/* 原创吉祥物：墨墨（一滴会说话的墨水） */
SF.mascot = function (mood, size) {
  size = size || 64;
  const eyes = {
    happy: '<path d="M22 40q4-5 8 0M36 40q4-5 8 0" class="mm-eye-l"/>',
    think: '<circle cx="26" cy="40" r="3.2" class="mm-eye"/><circle cx="40" cy="40" r="3.2" class="mm-eye"/>',
    shock: '<circle cx="26" cy="39" r="4.2" class="mm-eye-o"/><circle cx="40" cy="39" r="4.2" class="mm-eye-o"/>',
    calm: '<path d="M22 41h8M36 41h8" class="mm-eye-l"/>'
  }[mood || 'happy'];
  const mouth = { happy: '<path d="M29 48q4 4 8 0" class="mm-eye-l"/>', think: '<path d="M30 49h6" class="mm-eye-l"/>', shock: '<ellipse cx="33" cy="50" rx="3" ry="3.6" class="mm-eye"/>', calm: '<path d="M30 49q3 2 6 0" class="mm-eye-l"/>' }[mood || 'happy'];
  const extra = { think: '<text x="52" y="18" class="mm-q">?</text>', shock: '<path d="M54 22q3 6 0 8q-3-2 0-8z" class="mm-sweat"/>', happy: '<path d="M52 14l3-6M57 19l6-3M49 11l-1-6" class="mm-spark"/>', calm: '' }[mood || 'happy'];
  return `<svg class="mm" width="${size}" height="${size}" viewBox="0 0 66 66" aria-hidden="true"><path class="mm-body" d="M33 5C30 16 12 28 12 44a21 21 0 0 0 42 0C54 28 36 16 33 5z"/><path class="mm-shine" d="M21 40q0-8 6-15"/>${eyes}${mouth}<ellipse cx="20" cy="47" rx="3.5" ry="2" class="mm-blush"/><ellipse cx="46" cy="47" rx="3.5" ry="2" class="mm-blush"/>${extra}</svg>`;
};
})();
