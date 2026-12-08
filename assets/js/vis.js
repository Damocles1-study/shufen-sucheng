/* ============ 可视化引擎：2D 函数图 / 蛛网图 / 积分区域 / 3D 曲面 ============ */
(function () {
'use strict';
const SFv = {};
const live = new Set();
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const colors = () => ({ ink: css('--ink'), ink2: css('--ink2'), muted: css('--muted'), line: css('--line'), line2: css('--line2'), accent: css('--accent'), pink: css('--pink'), green: css('--green'), blue: css('--blue'), red: css('--red'), card: css('--card'), card2: css('--card2'), mark: css('--mark') });
const KT = s => (window.katex ? katex.renderToString(s, { throwOnError: false }) : s);

/* ---------- 基础画布 ---------- */
function makeBox(el, P) {
  el.innerHTML = `<div class="vis-head"><b>${P.title}</b><span>${P.sub || ''}</span></div>
    <div class="vis-canvas" style="height:${P.h || 300}px"><canvas></canvas>${P.hint ? `<div class="vis-hint">${P.hint}</div>` : ''}</div>
    <div class="vis-ctrl"></div><div class="vis-read"></div>${P.sketch ? `<div class="vis-sketch">${P.sketch}</div>` : ''}`;
  const cv = el.querySelector('canvas'); const ctx = cv.getContext('2d');
  const box = { el, cv, ctx, P, W: 0, H: 0, ctrl: el.querySelector('.vis-ctrl'), read: el.querySelector('.vis-read'), vals: {} };
  if (!P.sliders && !P.buttons) box.ctrl.style.display = 'none';
  (P.sliders || []).forEach(s => {
    box.vals[s.k] = s.v;
    const lab = document.createElement('label');
    lab.innerHTML = `<span>${s.label}</span><input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.v}"><output>${fmtv(s.v, s)}</output>`;
    const inp = lab.querySelector('input'); inp.oninput = () => { box.vals[s.k] = +inp.value; lab.querySelector('output').textContent = fmtv(+inp.value, s); draw(box); };
    box.ctrl.appendChild(lab);
  });
  if (P.buttons) {
    const seg = document.createElement('div'); seg.className = 'seg';
    box.vals[P.buttons.k] = P.buttons.v;
    seg.innerHTML = P.buttons.items.map(([v, t]) => `<button data-v="${v}" class="${v === P.buttons.v ? 'on' : ''}">${t}</button>`).join('');
    seg.onclick = e => { const b = e.target.closest('button'); if (!b) return; box.vals[P.buttons.k] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; [...seg.children].forEach(x => x.classList.toggle('on', x === b)); draw(box); };
    box.ctrl.prepend(seg);
  }
  const ro = new ResizeObserver(() => resize(box)); ro.observe(cv.parentElement); box.ro = ro;
  live.add(box); resize(box);
  if (P.drag) bindDrag(box);
  return box;
}
function fmtv(v, s) { return s.fmt ? s.fmt(v) : (Math.abs(v) >= 100 || Number.isInteger(v) ? String(v) : (+v).toFixed(2)); }
function resize(b) {
  const r = b.cv.parentElement.getBoundingClientRect(); const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  b.W = r.width; b.H = r.height; b.cv.width = Math.round(r.width * dpr); b.cv.height = Math.round(r.height * dpr);
  b.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw(b);
}
function draw(b) { if (!b.W) return; b.C = colors(); b.ctx.clearRect(0, 0, b.W, b.H); b.P.draw(b, b.ctx, b.vals); }
SFv.redrawAll = () => live.forEach(b => { if (!document.body.contains(b.el)) { b.ro.disconnect(); live.delete(b); } else draw(b); });

/* ---------- 坐标系 ---------- */
function frame(b, xr, yr, pad) {
  pad = pad || { l: 34, r: 14, t: 14, b: 26 };
  const W = b.W - pad.l - pad.r, H = b.H - pad.t - pad.b;
  const X = x => pad.l + (x - xr[0]) / (xr[1] - xr[0]) * W;
  const Y = y => pad.t + (yr[1] - y) / (yr[1] - yr[0]) * H;
  const iX = px => xr[0] + (px - pad.l) / W * (xr[1] - xr[0]);
  return { X, Y, iX, xr, yr, pad, W, H };
}
function axes(b, F, o) {
  o = o || {}; const c = b.ctx, C = b.C;
  c.save(); c.font = '11px -apple-system,PingFang SC,sans-serif'; c.fillStyle = C.muted; c.lineWidth = 1;
  const step = (r) => { const s = (r[1] - r[0]) / 6; const p = Math.pow(10, Math.floor(Math.log10(s))); const m = s / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
  const sx = o.sx || step(F.xr), sy = o.sy || step(F.yr);
  c.strokeStyle = C.line; c.globalAlpha = .6;
  if (o.grid !== false) {
    for (let x = Math.ceil(F.xr[0] / sx) * sx; x <= F.xr[1] + 1e-9; x += sx) { c.beginPath(); c.moveTo(F.X(x), F.Y(F.yr[0])); c.lineTo(F.X(x), F.Y(F.yr[1])); c.stroke(); }
    for (let y = Math.ceil(F.yr[0] / sy) * sy; y <= F.yr[1] + 1e-9; y += sy) { c.beginPath(); c.moveTo(F.X(F.xr[0]), F.Y(y)); c.lineTo(F.X(F.xr[1]), F.Y(y)); c.stroke(); }
  }
  c.globalAlpha = 1; c.strokeStyle = C.muted;
  const x0 = Math.min(Math.max(0, F.xr[0]), F.xr[1]), y0 = Math.min(Math.max(0, F.yr[0]), F.yr[1]);
  c.beginPath(); c.moveTo(F.X(F.xr[0]), F.Y(y0)); c.lineTo(F.X(F.xr[1]), F.Y(y0)); c.moveTo(F.X(x0), F.Y(F.yr[0])); c.lineTo(F.X(x0), F.Y(F.yr[1])); c.stroke();
  c.textAlign = 'center'; c.textBaseline = 'top';
  for (let x = Math.ceil(F.xr[0] / sx) * sx; x <= F.xr[1] + 1e-9; x += sx) { if (Math.abs(x) < 1e-9) continue; c.fillText(o.fx ? o.fx(x) : +x.toFixed(3), F.X(x), F.Y(y0) + 4); }
  c.textAlign = 'right'; c.textBaseline = 'middle';
  for (let y = Math.ceil(F.yr[0] / sy) * sy; y <= F.yr[1] + 1e-9; y += sy) { if (Math.abs(y) < 1e-9) continue; c.fillText(+y.toFixed(3), F.X(x0) - 5, F.Y(y)); }
  c.textAlign = 'right'; c.textBaseline = 'top'; c.fillText('O', F.X(x0) - 4, F.Y(y0) + 3);
  c.restore();
}
function curve(b, F, f, col, o) {
  o = o || {}; const c = b.ctx; c.save(); c.strokeStyle = col; c.lineWidth = o.w || 2.2; if (o.dash) c.setLineDash(o.dash); c.globalAlpha = o.alpha || 1;
  const a = o.from != null ? o.from : F.xr[0], z = o.to != null ? o.to : F.xr[1]; const n = o.n || Math.max(200, Math.round(F.W * 1.5));
  c.beginPath(); let pen = false, lastY = null;
  for (let i = 0; i <= n; i++) { const x = a + (z - a) * i / n; const y = f(x);
    if (!isFinite(y) || Math.abs(y) > 1e6) { pen = false; continue; }
    const py = F.Y(y); if (pen && lastY != null && Math.abs(py - lastY) > F.H * 1.5) pen = false;
    if (!pen) { c.moveTo(F.X(x), py); pen = true; } else c.lineTo(F.X(x), py); lastY = py; }
  c.stroke(); c.restore();
}
function dot(b, x, y, col, r, label, pos) { const c = b.ctx; c.save(); c.fillStyle = col; c.beginPath(); c.arc(x, y, r || 4, 0, 7); c.fill(); if (label) { c.font = '12px -apple-system,PingFang SC,sans-serif'; c.fillStyle = col; c.textAlign = pos === 'l' ? 'right' : 'left'; c.textBaseline = 'bottom'; c.fillText(label, x + (pos === 'l' ? -6 : 6), y - 4); } c.restore(); }
function text(b, s, x, y, col, o) { const c = b.ctx; o = o || {}; c.save(); c.font = (o.bold ? '600 ' : '') + (o.size || 12) + 'px -apple-system,PingFang SC,sans-serif'; c.fillStyle = col; c.textAlign = o.align || 'left'; c.textBaseline = o.base || 'middle'; c.fillText(s, x, y); c.restore(); }
function line(b, x1, y1, x2, y2, col, o) { const c = b.ctx; o = o || {}; c.save(); c.strokeStyle = col; c.lineWidth = o.w || 1.5; if (o.dash) c.setLineDash(o.dash); c.globalAlpha = o.alpha || 1; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); if (o.arrow) { const a = Math.atan2(y2 - y1, x2 - x1), s = 7; c.setLineDash([]); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - s * Math.cos(a - .4), y2 - s * Math.sin(a - .4)); c.moveTo(x2, y2); c.lineTo(x2 - s * Math.cos(a + .4), y2 - s * Math.sin(a + .4)); c.stroke(); } c.restore(); }
function legend(b, items) { let x = b.W - 12; const c = b.ctx; c.save(); c.font = '12px -apple-system,PingFang SC,sans-serif'; items.slice().reverse().forEach(([t, col]) => { const w = c.measureText(t).width; x -= w; c.fillStyle = b.C.ink2; c.textBaseline = 'middle'; c.fillText(t, x, 14); x -= 18; c.fillStyle = col; c.fillRect(x, 12, 12, 3); x -= 14; }); c.restore(); }
function bindDrag(b) {
  let on = false;
  const pos = e => { const r = b.cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  b.cv.addEventListener('pointerdown', e => { on = true; b.cv.setPointerCapture(e.pointerId); b.P.drag(b, ...pos(e), 'down'); draw(b); });
  b.cv.addEventListener('pointermove', e => { if (!on) return; b.P.drag(b, ...pos(e), 'move'); draw(b); });
  b.cv.addEventListener('pointerup', () => { on = false; });
}

/* ---------- 3D 曲面 ---------- */
function surface3D(P) {
  return Object.assign({ h: 340, hint: '拖动旋转', drag(b, x, y, t) { if (t === 'down') { b._d = [x, y, b.vals.az, b.vals.el]; return; } const [x0, y0, a0, e0] = b._d; b.vals.az = a0 + (x - x0) * .01; b.vals.el = Math.max(-1.45, Math.min(1.45, e0 + (y - y0) * .01)); } }, P, {
    draw(b, c, v) {
      if (v.az == null) { v.az = P.az != null ? P.az : -0.9; v.el = P.el != null ? P.el : 0.55; }
      const C = b.C; const S = Math.min(b.W, b.H) * (P.scale || 0.34);
      const ca = Math.cos(v.az), sa = Math.sin(v.az), ce = Math.cos(v.el), se = Math.sin(v.el);
      const prj = (x, y, z) => { const X = x * ca - y * sa; const Y = x * sa + y * ca; const Z = z; const yy = Y * se + Z * ce; const dd = Y * ce - Z * se; return [b.W / 2 + X * S, b.H * 0.56 - yy * S, dd]; };
      const quads = [];
      (P.surfaces(v)).forEach(sf => {
        const N = sf.n || 34, M = sf.m || N; const pts = [];
        for (let i = 0; i <= N; i++) { pts[i] = []; for (let j = 0; j <= M; j++) { const u = sf.u[0] + (sf.u[1] - sf.u[0]) * i / N, w = sf.v[0] + (sf.v[1] - sf.v[0]) * j / M; const p = sf.f(u, w); pts[i][j] = p && isFinite(p[2]) ? p : null; } }
        for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = pts[i][j], bb = pts[i + 1][j], cc = pts[i + 1][j + 1], d = pts[i][j + 1]; if (!a || !bb || !cc || !d) continue;
          const pa = prj(...a), pb = prj(...bb), pc = prj(...cc), pd = prj(...d); const zc = (a[2] + bb[2] + cc[2] + d[2]) / 4;
          quads.push({ p: [pa, pb, pc, pd], depth: (pa[2] + pb[2] + pc[2] + pd[2]) / 4, z: zc, col: sf.col, alpha: sf.alpha }); }
      });
      // 坐标轴
      const L = P.axisLen || 1.25;
      const axs = [[[-L, 0, 0], [L, 0, 0], 'x'], [[0, -L, 0], [0, L, 0], 'y'], [[0, 0, P.zmin != null ? P.zmin : -0.2], [0, 0, P.zmax || 1.3], 'z']];
      quads.sort((q1, q2) => q2.depth - q1.depth);
      axs.forEach(([p1, p2]) => { const a = prj(...p1), bb = prj(...p2); line(b, a[0], a[1], bb[0], bb[1], C.muted, { w: 1, alpha: .55, dash: [3, 3] }); });
      const zr = P.zrange || [-1, 1];
      quads.forEach(q => { c.beginPath(); c.moveTo(q.p[0][0], q.p[0][1]); for (let k = 1; k < 4; k++) c.lineTo(q.p[k][0], q.p[k][1]); c.closePath();
        const t = Math.max(0, Math.min(1, (q.z - zr[0]) / (zr[1] - zr[0])));
        c.fillStyle = q.col || mix(C.blue, C.accent, t); c.globalAlpha = q.alpha || .78; c.fill(); c.globalAlpha = .35; c.strokeStyle = C.card; c.lineWidth = .6; c.stroke(); c.globalAlpha = 1; });
      axs.forEach(([p1, p2, n]) => { const bb = prj(...p2); line(b, prj(...p1)[0], prj(...p1)[1], bb[0], bb[1], C.ink2, { w: 1.2, alpha: .0 }); text(b, n, bb[0] + 4, bb[1], C.ink2, { bold: true, size: 13 }); });
      if (P.extra) P.extra(b, c, v, prj);
    }
  });
}
function mix(c1, c2, t) { const p = s => { s = s.replace('#', ''); if (s.length === 3) s = s.split('').map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(s.substr(i, 2), 16)); }; try { const a = p(c1), b = p(c2); return 'rgb(' + a.map((x, i) => Math.round(x + (b[i] - x) * t)).join(',') + ')'; } catch (e) { return c2; } }

/* ---------- 二重积分区域 ---------- */
function region(P) {
  return Object.assign({ h: 320, buttons: { k: 'mode', v: 'x', items: [['x', 'X 型：竖着穿线'], ['y', 'Y 型：横着穿线']] } }, P, {
    draw(b, c, v) {
      const F = frame(b, P.xr, P.yr, { l: 34, r: 16, t: 16, b: 26 }); axes(b, F, { sx: P.sx, sy: P.sy }); const C = b.C;
      // 区域着色（采样）
      c.save(); c.fillStyle = C.accent; c.globalAlpha = .18;
      const step = 2;
      for (let px = F.pad.l; px < F.pad.l + F.W; px += step) for (let py = F.pad.t; py < F.pad.t + F.H; py += step) {
        const x = F.xr[0] + (px - F.pad.l) / F.W * (F.xr[1] - F.xr[0]); const y = F.yr[1] - (py - F.pad.t) / F.H * (F.yr[1] - F.yr[0]);
        if (P.inside(x, y)) c.fillRect(px, py, step, step); }
      c.restore();
      (P.curves || []).forEach(k => curve(b, F, k.f, C[k.c || 'ink2'], { w: 1.8, from: k.from, to: k.to }));
      (P.vlines || []).forEach(k => line(b, F.X(k.x), F.Y(k.y0 != null ? k.y0 : F.yr[0]), F.X(k.x), F.Y(k.y1 != null ? k.y1 : F.yr[1]), C[k.c || 'ink2'], { w: 1.8 }));
      (P.labels || []).forEach(k => text(b, k.t, F.X(k.x), F.Y(k.y), C[k.c || 'ink2'], { size: 12, bold: true }));
      if (v.mode === 'polar' && P.polar) { P.polar(b, F, c); }
      else if (v.mode === 'x') {
        const xs = P.xLines || []; xs.forEach(x => { const [lo, hi] = P.xRange(x); line(b, F.X(x), F.Y(F.yr[0]) - 2, F.X(x), F.Y(lo), C.green, { w: 1.4, dash: [4, 3] }); line(b, F.X(x), F.Y(lo), F.X(x), F.Y(hi), C.green, { w: 2.2, arrow: true }); dot(b, F.X(x), F.Y(lo), C.green, 3.5); dot(b, F.X(x), F.Y(hi), C.red, 3.5); });
        b.read.innerHTML = P.xText || '';
      } else {
        const ys = P.yLines || []; ys.forEach(y => { const [lo, hi] = P.yRange(y); line(b, F.X(F.xr[0]) + 2, F.Y(y), F.X(lo), F.Y(y), C.blue, { w: 1.4, dash: [4, 3] }); line(b, F.X(lo), F.Y(y), F.X(hi), F.Y(y), C.blue, { w: 2.2, arrow: true }); dot(b, F.X(lo), F.Y(y), C.green, 3.5); dot(b, F.X(hi), F.Y(y), C.red, 3.5); });
        b.read.innerHTML = P.yText || '';
      }
      if (b.read.innerHTML && window.katex) b.read.innerHTML = b.read.innerHTML.replace(/\$([^$]+)\$/g, (m, s) => KT(s));
    }
  });
}

/* ================= 预设 ================= */
const PRE = {};
/* 1.1 两边夹 */
PRE.squeeze = {
  title: '两边夹：两个保镖夹着中间的人', sub: '下界 ≤ 目标 ≤ 上界，两个保镖都走向同一点 → 中间的人也只能去那儿', h: 290,
  sliders: [{ k: 'n', label: '看到第 n 项', min: 2, max: 60, step: 1, v: 8 }],
  sketch: '画一条水平虚线代表极限值，上下各画一条往它靠拢的曲线，中间画一串点被夹住。',
  draw(b, c, v) {
    const F = frame(b, [0, 61], [-0.05, 1.05]); axes(b, F, { sx: 10, sy: 0.25 }); const C = b.C;
    const up = n => 1 / Math.sqrt(n), lo = n => 0, mid = n => { let s = 0; for (let k = n; k <= 2 * n; k++) s += 1 / (k * k); return s; };
    curve(b, F, x => x >= 1 ? up(x) : NaN, C.red, { w: 1.8, dash: [6, 4] }); curve(b, F, x => 0, C.green, { w: 1.8, dash: [6, 4] });
    for (let n = 1; n <= v.n; n++) dot(b, F.X(n), F.Y(mid(n) * 1.0), C.accent, 3.2);
    legend(b, [['上界 1/√n', C.red], ['目标 Σ1/k²（k=n..2n）', C.accent], ['下界 0', C.green]]);
    b.read.innerHTML = `第 ${v.n} 项：下界 <b>0</b> ≤ 目标 <b>${mid(v.n).toFixed(4)}</b> ≤ 上界 <b>${up(v.n).toFixed(4)}</b>（两边都 → 0，所以中间 → 0）`;
  }
};
/* 1.1 / 3.1 黎曼和 */
PRE.riemann = {
  title: '和式极限 = 定积分：把细长条加起来', sub: '1/(n+k) = (1/n)·1/(1+k/n)，每一项就是一个宽 1/n 的小长条', h: 300,
  sliders: [{ k: 'n', label: '切成 n 条', min: 2, max: 60, step: 1, v: 6 }],
  sketch: '画 y=1/(1+x) 在 [0,1] 上，底下画几个等宽矩形，标“宽 1/n，高 f(k/n)”。',
  draw(b, c, v) {
    const F = frame(b, [-0.05, 1.12], [-0.05, 1.08]); axes(b, F, { sx: 0.25, sy: 0.25 }); const C = b.C; const f = x => 1 / (1 + x);
    let s = 0; c.save();
    for (let k = 1; k <= v.n; k++) { const x0 = (k - 1) / v.n, x1 = k / v.n, h = f(x1); s += h / v.n; c.fillStyle = C.accent; c.globalAlpha = .22; c.fillRect(F.X(x0), F.Y(h), F.X(x1) - F.X(x0), F.Y(0) - F.Y(h)); c.globalAlpha = .7; c.strokeStyle = C.accent; c.lineWidth = 1; c.strokeRect(F.X(x0), F.Y(h), F.X(x1) - F.X(x0), F.Y(0) - F.Y(h)); }
    c.restore(); curve(b, F, f, C.blue, { from: 0, to: 1 });
    text(b, 'y = 1/(1+x)', F.X(0.55), F.Y(0.72), C.blue, { bold: true });
    b.read.innerHTML = `长条面积之和 = <b>${s.toFixed(5)}</b>　→　积分 ln2 = <b>${Math.log(2).toFixed(5)}</b>（n 越大越接近）`;
  }
};
/* 泰勒逼近 */
PRE.taylor = {
  title: '泰勒公式：用多项式“模仿”函数', sub: '阶数越高，在 x=0 附近模仿得越像', h: 300,
  buttons: { k: 'fn', v: 'cos', items: [['cos', 'cos x'], ['exp', 'eˣ'], ['sqrt', '√(1+x)'], ['ln', 'ln(1+x)']] },
  sliders: [{ k: 'n', label: '展开到 n 阶', min: 1, max: 8, step: 1, v: 2 }],
  sketch: '画原函数和二阶近似（一条抛物线），在 x=0 处两条曲线贴在一起。',
  draw(b, c, v) {
    const D = { cos: [Math.cos, k => k % 2 ? 0 : (k % 4 === 0 ? 1 : -1), [-4, 4], [-2, 2]], exp: [Math.exp, () => 1, [-3, 2.5], [-1, 6]], sqrt: [x => Math.sqrt(1 + x), k => { let a = 1; for (let i = 0; i < k; i++) a *= (0.5 - i); return a; }, [-1, 3], [-0.5, 2.5]], ln: [x => Math.log(1 + x), k => k === 0 ? 0 : (k % 2 ? 1 : -1) * fact(k - 1), [-0.95, 3], [-3, 2]] }[v.fn];
    const F = frame(b, D[2], D[3]); axes(b, F); const C = b.C;
    const T = x => { let s = 0; for (let k = 0; k <= v.n; k++) s += D[1](k) / fact(k) * Math.pow(x, k); return s; };
    curve(b, F, D[0], C.blue, { w: 2.6 }); curve(b, F, T, C.accent, { w: 2.2, dash: [7, 4] });
    legend(b, [['原函数', C.blue], [`${v.n} 阶泰勒多项式`, C.accent]]);
    const terms = []; for (let k = 0; k <= v.n; k++) { const a = D[1](k) / fact(k); if (Math.abs(a) < 1e-12) continue; terms.push(fracTex(a, k)); }
    b.read.innerHTML = '近似式：' + KT((v.fn === 'cos' ? '\\cos x' : v.fn === 'exp' ? 'e^x' : v.fn === 'sqrt' ? '\\sqrt{1+x}' : '\\ln(1+x)') + '\\approx ' + terms.join('').replace(/^\+/, '') + ' + o(x^{' + v.n + '})');
  }
};
function fact(n) { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }
function fracTex(a, k) { const sgn = a < 0 ? '-' : '+'; a = Math.abs(a); const pw = k === 0 ? '' : k === 1 ? 'x' : 'x^{' + k + '}'; const fr = toFrac(a); if (k === 0) return sgn + fr; return sgn + (fr === '1' ? '' : fr) + pw; }
function toFrac(a) { for (let d = 1; d <= 50000; d++) { const n = Math.round(a * d); if (Math.abs(n / d - a) < 1e-9) return d === 1 ? String(n) : '\\tfrac{' + n + '}{' + d + '}'; } return a.toFixed(4); }

/* 1.2 蛛网图 */
function cobweb(o) {
  return { title: o.title, sub: o.sub, h: 320, sketch: o.sketch || '画 y=x 和 y=f(x) 两条线，从 x₁ 出发：竖着走到曲线 → 横着走到 y=x → 再竖着……台阶一路爬向交点。',
    sliders: [{ k: 'x0', label: '起点 x₁', min: o.x0r[0], max: o.x0r[1], step: 0.01, v: o.x0 }, { k: 'n', label: '迭代次数', min: 1, max: 25, step: 1, v: 6 }],
    draw(b, c, v) {
      const F = frame(b, o.xr, o.yr); axes(b, F); const C = b.C;
      curve(b, F, x => x, C.muted, { w: 1.4, dash: [5, 4] }); curve(b, F, o.f, C.blue, { w: 2.4, from: o.dom ? o.dom[0] : undefined, to: o.dom ? o.dom[1] : undefined });
      let x = v.x0; const seq = [x];
      c.save(); c.strokeStyle = C.accent; c.lineWidth = 1.6; c.beginPath(); c.moveTo(F.X(x), F.Y(0));
      for (let i = 0; i < v.n; i++) { const y = o.f(x); c.lineTo(F.X(x), F.Y(y)); c.lineTo(F.X(y), F.Y(y)); x = y; seq.push(x); }
      c.stroke(); c.restore();
      dot(b, F.X(v.x0), F.Y(0), C.accent, 4, 'x₁'); dot(b, F.X(o.L), F.Y(o.L), C.red, 5, '不动点 ' + o.Ls);
      text(b, 'y = x', F.X(o.xr[1] * 0.9), F.Y(o.xr[1] * 0.9) - 10, C.muted, { align: 'right' });
      text(b, o.flabel, F.X(o.lx), F.Y(o.f(o.lx)) - 12, C.blue, { bold: true });
      b.read.innerHTML = '数列：' + seq.slice(0, 8).map(t => t.toFixed(4)).join(' → ') + (seq.length > 8 ? ' → …' : '') + `　（极限 <b>${o.Ls}</b>）`;
    } };
}
PRE['cobweb-sqrt2'] = cobweb({ title: '蛛网图：x₍ₙ₊₁₎ = √(2xₙ)', sub: '数列像爬台阶，一路爬向 y=x 与曲线的交点', f: x => Math.sqrt(2 * x), dom: [0, 3], xr: [0, 3], yr: [0, 3], x0: 1, x0r: [0.05, 2.9], L: 2, Ls: '2', flabel: 'y=√(2x)', lx: 0.6 });
PRE['cobweb-sqrt6'] = cobweb({ title: '蛛网图：aₙ = √(6 + aₙ₋₁)', sub: '从 √6≈2.449 出发，台阶一路爬到 3', f: x => Math.sqrt(6 + x), dom: [0, 4.2], xr: [0, 4.2], yr: [0, 4.2], x0: Math.sqrt(6), x0r: [0, 4], L: 3, Ls: '3', flabel: 'y=√(6+x)', lx: 0.5 });
PRE['cobweb-frac'] = cobweb({ title: '蛛网图：xₙ₊₁ = (1+2xₙ)/(1+xₙ)', sub: '曲线在交点附近很平（|f′|<1），所以台阶会收拢', f: x => (1 + 2 * x) / (1 + x), dom: [0, 3], xr: [0, 3], yr: [0, 3], x0: 1, x0r: [0, 2.9], L: (1 + Math.sqrt(5)) / 2, Ls: '(1+√5)/2≈1.618', flabel: 'y=(1+2x)/(1+x)', lx: 0.3 });
PRE['cobweb-34u'] = cobweb({ title: '蛛网图：uₙ₊₁ = 3 + 4/uₙ（来回摆动型）', sub: '这个数列不单调！它绕着 4 左右横跳，越跳越近——所以要用压缩映像', f: x => 3 + 4 / x, dom: [2, 6], xr: [2, 6], yr: [2, 6], x0: 3, x0r: [2.2, 5.8], L: 4, Ls: '4', flabel: 'y=3+4/x', lx: 2.4, sketch: '画 y=x 和 y=3+4/x，台阶变成“回”字形螺旋，绕着交点 (4,4) 转圈收紧。' });
PRE['cobweb-exp'] = cobweb({ title: '蛛网图：xₙ₊₁ = e^(−xₙ)', sub: '同样是螺旋收紧型，交点 c≈0.567 满足 c = e^(−c)', f: x => Math.exp(-x), dom: [0, 1.2], xr: [0, 1.2], yr: [0, 1.2], x0: 0.1, x0r: [0, 1], L: 0.567143, Ls: 'c≈0.5671', flabel: 'y=e^(−x)', lx: 0.15 });

/* 1.3 二重极限：路径 */
PRE['paths-xy'] = {
  title: '沿不同直线 y = kx 走向原点', sub: '颜色 = 函数值。f = xy/(x²+y²) 在原点附近每条射线上颜色固定、但不同射线颜色不同', h: 330,
  sliders: [{ k: 'k', label: '斜率 k', min: -3, max: 3, step: 0.05, v: 1 }],
  sketch: '画坐标轴，从原点画两条射线 y=x 和 y=0，旁边标“沿 y=x 得 1/2，沿 y=0 得 0，不相等 ⇒ 极限不存在”。',
  draw(b, c, v) {
    const s = Math.min(b.W, b.H); const R = 1.6; const F = frame(b, [-R * b.W / s, R * b.W / s], [-R, R], { l: 10, r: 10, t: 10, b: 10 }); const C = b.C;
    const f = (x, y) => (x === 0 && y === 0) ? NaN : x * y / (x * x + y * y);
    const img = c.createImageData(Math.ceil(b.W / 3), Math.ceil(b.H / 3)); const dpr = 1;
    for (let i = 0; i < img.width; i++) for (let j = 0; j < img.height; j++) { const x = F.xr[0] + (i * 3 - F.pad.l) / F.W * (F.xr[1] - F.xr[0]); const y = F.yr[1] - (j * 3 - F.pad.t) / F.H * (F.yr[1] - F.yr[0]); const val = f(x, y); const t = (val + 0.5); const col = heat(t); const o = (j * img.width + i) * 4; img.data[o] = col[0]; img.data[o + 1] = col[1]; img.data[o + 2] = col[2]; img.data[o + 3] = 120; }
    const tmp = document.createElement('canvas'); tmp.width = img.width; tmp.height = img.height; tmp.getContext('2d').putImageData(img, 0, 0);
    c.save(); c.imageSmoothingEnabled = true; c.drawImage(tmp, 0, 0, b.W, b.H); c.restore();
    axes(b, F, { grid: false, sx: 1, sy: 1 });
    const dx = 1 / Math.sqrt(1 + v.k * v.k) * R * 0.95;
    line(b, F.X(dx), F.Y(v.k * dx), F.X(0.06 * dx / R), F.Y(v.k * 0.06 * dx / R), C.ink, { w: 2.4, arrow: true });
    line(b, F.X(-dx), F.Y(-v.k * dx), F.X(-0.06 * dx / R), F.Y(-v.k * 0.06 * dx / R), C.ink, { w: 2.4, arrow: true });
    const val = v.k / (1 + v.k * v.k);
    b.read.innerHTML = `沿 y = ${v.k.toFixed(2)}x 走：f = k/(1+k²) = <b>${val.toFixed(3)}</b>。拖动 k 你会看到值一直在变 ⇒ 不同路径极限不同 ⇒ <b>二重极限不存在</b>`;
  }
};
function heat(t) { t = Math.max(0, Math.min(1, t)); const a = [79, 120, 148], m = [245, 236, 214], z = [192, 96, 52]; const L = (p, q, s) => p.map((x, i) => Math.round(x + (q[i] - x) * s)); return t < .5 ? L(a, m, t * 2) : L(m, z, (t - .5) * 2); }
PRE['surf-xy'] = surface3D({ title: '立体图：z = xy/(x²+y²)', sub: '原点处像一个“扭曲的马鞍”：不同方向走过去高度不同', scale: .3, zrange: [-.5, .5], zmin: -.7, zmax: 1,
  sketch: '不用画立体图！考场只要写两条路径的计算，图只是帮你理解为什么不存在。',
  surfaces: () => [{ u: [0.02, 1.4], v: [0, 2 * Math.PI], n: 20, m: 48, f: (r, t) => [r * Math.cos(t), r * Math.sin(t), Math.cos(t) * Math.sin(t)] }] });
PRE['surf-x2y2'] = surface3D({ title: '对比：z = x²y²/(x²+y²)（极限存在）', sub: '越靠近原点越贴近地面，四面八方都 → 0', scale: .32, zrange: [0, .4], zmin: -.2, zmax: 1,
  surfaces: () => [{ u: [0.0001, 1.3], v: [0, 2 * Math.PI], n: 18, m: 48, f: (r, t) => [r * Math.cos(t), r * Math.sin(t), r * r * Math.cos(t) ** 2 * Math.sin(t) ** 2] }] });

/* 1.4 一致连续 */
PRE.sin1x = {
  title: 'sin(1/x) 为什么不一致连续', sub: '越靠近 0 摆得越疯：两个点挨得再近，函数值也能差 1', h: 300,
  sliders: [{ k: 'n', label: '取第 n 对点', min: 1, max: 12, step: 1, v: 2 }],
  sketch: '画一段在 0 附近越来越密的波浪线，标出两个很近的点 xₙ（波峰）和 yₙ（零点）。',
  draw(b, c, v) {
    const F = frame(b, [0, 0.42], [-1.3, 1.3]); axes(b, F, { sx: 0.1, sy: 0.5 }); const C = b.C;
    curve(b, F, x => x > 0.004 ? Math.sin(1 / x) : NaN, C.blue, { w: 1.4, n: 4000 });
    const xn = 1 / (2 * v.n * Math.PI + Math.PI / 2), yn = 1 / (2 * v.n * Math.PI);
    dot(b, F.X(xn), F.Y(1), C.red, 5, 'xₙ', 'l'); dot(b, F.X(yn), F.Y(0), C.green, 5, 'yₙ');
    line(b, F.X(xn), F.Y(1), F.X(xn), F.Y(0), C.red, { dash: [3, 3] });
    b.read.innerHTML = `|xₙ − yₙ| = <b>${Math.abs(xn - yn).toExponential(2)}</b>（→0），但 |f(xₙ) − f(yₙ)| = <b>1</b>（永远是 1）`;
  }
};
/* 2.1 导数定义 */
PRE['deriv-def'] = {
  title: '导数 = 割线斜率的极限', sub: '分段点处只能用定义：左边割线、右边割线，斜率都要趋于同一个数', h: 300,
  sliders: [{ k: 'h', label: '步长 h', min: -1, max: 1, step: 0.01, v: 0.6 }],
  sketch: '画函数图像，在点 x₀ 处画一条切线，再画一条过 x₀ 和 x₀+h 的割线。',
  draw(b, c, v) {
    const F = frame(b, [-1.6, 1.6], [-0.4, 1.6]); axes(b, F, { sx: 0.5, sy: 0.5 }); const C = b.C;
    const f = x => x < 0 ? x * x * Math.sin(Math.PI / x) * 0 + x * x : x * x; const h = Math.abs(v.h) < 0.01 ? 0.01 : v.h;
    curve(b, F, f, C.blue, { w: 2.4 });
    const k = (f(h) - f(0)) / h; line(b, F.X(-1.6), F.Y(-1.6 * k), F.X(1.6), F.Y(1.6 * k), C.accent, { w: 1.8 });
    line(b, F.X(-1.6), F.Y(0), F.X(1.6), F.Y(0), C.green, { w: 1.4, dash: [6, 4] });
    dot(b, F.X(0), F.Y(0), C.ink, 4, 'x₀'); dot(b, F.X(h), F.Y(f(h)), C.accent, 4, 'x₀+h');
    b.read.innerHTML = `割线斜率 [f(x₀+h) − f(x₀)]/h = <b>${k.toFixed(3)}</b>；h → 0 时 → 切线斜率 <b>0</b>（绿色虚线）`;
  }
};
/* 2.2 拉格朗日 */
PRE.mvt = {
  title: '拉格朗日中值定理：平均速度 = 某一刻的瞬时速度', sub: '拖动 b 改变区间，红点 ξ 处切线永远和割线平行', h: 310,
  sliders: [{ k: 'b', label: '右端点 b', min: 0.6, max: 3.1, step: 0.01, v: 2.6 }],
  sketch: '画一段光滑曲线，连接两端点成割线，再在中间画一条和割线平行的切线，切点标 ξ。',
  draw(b, c, v) {
    const F = frame(b, [-0.2, 3.3], [-0.3, 2.6]); axes(b, F, { sx: 0.5, sy: 0.5 }); const C = b.C;
    const f = x => 0.3 + 0.9 * x - 0.55 * x * x + 0.12 * x * x * x + 0.35 * Math.sin(2 * x), fp = x => 0.9 - 1.1 * x + 0.36 * x * x + 0.7 * Math.cos(2 * x);
    const a = 0.2, B = v.b; curve(b, F, f, C.blue, { w: 2.4, from: -0.1, to: 3.25 });
    const k = (f(B) - f(a)) / (B - a);
    line(b, F.X(a), F.Y(f(a)), F.X(B), F.Y(f(B)), C.accent, { w: 2 });
    let best = null; for (let i = 1; i < 600; i++) { const x = a + (B - a) * i / 600; const d = Math.abs(fp(x) - k); if (!best || d < best[1]) best = [x, d]; }
    const xi = best[0]; const L = 0.8;
    line(b, F.X(xi - L), F.Y(f(xi) - k * L), F.X(xi + L), F.Y(f(xi) + k * L), C.red, { w: 1.8, dash: [6, 4] });
    dot(b, F.X(a), F.Y(f(a)), C.ink, 4, 'a'); dot(b, F.X(B), F.Y(f(B)), C.ink, 4, 'b'); dot(b, F.X(xi), F.Y(f(xi)), C.red, 5, 'ξ');
    b.read.innerHTML = `割线斜率 (f(b)−f(a))/(b−a) = <b>${k.toFixed(3)}</b>　=　f′(ξ) = <b>${fp(xi).toFixed(3)}</b>，ξ ≈ ${xi.toFixed(3)}`;
  }
};
/* 2.3 泰勒证明：最大值点展开 */
PRE['taylor-max'] = {
  title: '“在最值点展开”的画面', sub: 'f(0)=f(1)=0，最大值 2 在 x₀ 处取到，此处 f′(x₀)=0：从顶点往两边各展开一次', h: 290,
  sliders: [{ k: 'x0', label: '最大值点 x₀', min: 0.2, max: 0.8, step: 0.01, v: 0.5 }],
  sketch: '画一个从 (0,0) 升到最高点 (x₀,2) 再落回 (1,0) 的拱形，顶点处画水平切线。',
  draw(b, c, v) {
    const F = frame(b, [-0.08, 1.08], [-0.3, 2.5]); axes(b, F, { sx: 0.25, sy: 0.5 }); const C = b.C; const x0 = v.x0;
    const f = x => x <= x0 ? 2 * (1 - Math.pow((x0 - x) / x0, 2)) : 2 * (1 - Math.pow((x - x0) / (1 - x0), 2));
    curve(b, F, f, C.blue, { w: 2.4, from: 0, to: 1 });
    line(b, F.X(x0 - .25), F.Y(2), F.X(x0 + .25), F.Y(2), C.green, { w: 1.6, dash: [5, 4] });
    dot(b, F.X(x0), F.Y(2), C.red, 5, '(x₀, 2)'); dot(b, F.X(0), F.Y(0), C.ink, 4, '0'); dot(b, F.X(1), F.Y(0), C.ink, 4, '1');
    const m = Math.min(4 / (x0 * x0), 4 / ((1 - x0) ** 2));
    b.read.innerHTML = `两次展开得 f″ 某处 ≤ −4/x₀² 和 −4/(1−x₀)²，较小者 = <b>−${(Math.max(4 / (x0 * x0), 4 / ((1 - x0) ** 2))).toFixed(2)}</b> ≤ −16（x₀=0.5 时恰好等于 −16）`;
  }
};

/* 3.2 区域 */
PRE['region-g0'] = region({ title: '积分区域：0 ≤ x ≤ y ≤ 1（三角形）', sub: '同一块区域，竖着切和横着切，上下限完全不同', xr: [-0.15, 1.25], yr: [-0.15, 1.2], sx: .5, sy: .5,
  inside: (x, y) => x >= 0 && y <= 1 && y >= x, curves: [{ f: x => x, c: 'ink2', from: 0, to: 1.05 }, { f: x => 1, c: 'ink2', from: 0, to: 1 }], labels: [{ t: 'y = x', x: 0.82, y: 0.68 }, { t: 'y = 1', x: 0.35, y: 1.07 }],
  xLines: [0.2, 0.5, 0.8], xRange: x => [x, 1], yLines: [0.3, 0.6, 0.9], yRange: y => [0, y],
  xText: 'X 型：x 从 0 到 1；竖线从 $y=x$ 穿入、从 $y=1$ 穿出 ⇒ $\\int_0^1dx\\int_x^1 \\cdots dy$', yText: 'Y 型：y 从 0 到 1；横线从 $x=0$ 穿入、从 $x=y$ 穿出 ⇒ $\\int_0^1dy\\int_0^y \\cdots dx$',
  sketch: '画正方形 [0,1]²，连对角线 y=x，涂上半个三角形；再画一条竖线（或横线）标出“穿入/穿出”。' });
PRE['region-g2'] = region({ title: '积分区域：0 ≤ y ≤ x ≤ 1', sub: '原式是先对 x（横线），换成先对 y（竖线）', xr: [-0.15, 1.25], yr: [-0.15, 1.2], sx: .5, sy: .5,
  inside: (x, y) => y >= 0 && x <= 1 && y <= x, curves: [{ f: x => x, from: 0, to: 1.05 }], vlines: [{ x: 1, y0: 0, y1: 1 }], labels: [{ t: 'y = x', x: 0.5, y: 0.62 }, { t: 'x = 1', x: 1.04, y: 0.4 }],
  xLines: [0.25, 0.55, 0.85], xRange: x => [0, x], yLines: [0.2, 0.5, 0.8], yRange: y => [y, 1], buttons: { k: 'mode', v: 'y', items: [['y', '原来：横着穿（先对 x）'], ['x', '换序后：竖着穿（先对 y）']] },
  xText: '换序后：$\\int_0^1 dx\\int_0^x \\cdots dy$，内层对 y 积分时 $f(x)$ 是常数，直接乘以 $x$', yText: '原来：$\\int_0^1dy\\int_y^1\\cdots dx$（注意原题写成 $\\int_1^y$，差一个负号）',
  sketch: '画对角线 y=x 和竖线 x=1，涂右下三角形。' });
PRE['region-g3'] = region({ title: '积分区域：两块拼成一块', sub: '原式两块分别是 1≤x≤2 和 2≤x≤4；换成先对 x 后，变成 1≤y≤2、y≤x≤y² 一整块', xr: [0.6, 4.4], yr: [0.6, 2.3], sx: 1, sy: .5,
  inside: (x, y) => y >= 1 && y <= 2 && x >= y && x <= y * y, curves: [{ f: x => Math.sqrt(x), from: 1, to: 4.3 }, { f: x => x, from: 0.8, to: 2.2 }, { f: x => 2, from: 2, to: 4 }], vlines: [{ x: 2, y0: 1.414, y1: 2 }],
  labels: [{ t: 'y = √x', x: 3.3, y: 1.62 }, { t: 'y = x', x: 1.55, y: 1.85 }, { t: 'y = 2', x: 3.4, y: 2.1 }],
  xLines: [1.5, 3], xRange: x => x <= 2 ? [Math.sqrt(x), x] : [Math.sqrt(x), 2], yLines: [1.3, 1.7], yRange: y => [y, y * y],
  xText: '原来（X 型）：要分两块 $\\int_1^2dx\\int_{\\sqrt x}^{x}+\\int_2^4dx\\int_{\\sqrt x}^{2}$，且 $\\sin\\frac{\\pi x}{2y}$ 对 y 积不出来', yText: '换序（Y 型）：一块搞定 $\\int_1^2dy\\int_y^{y^2}\\sin\\frac{\\pi x}{2y}dx$，对 x 积分很容易',
  buttons: { k: 'mode', v: 'x', items: [['x', '原来：竖着（两块）'], ['y', '换序：横着（一块）']] },
  sketch: '画 y=√x、y=x、y=2 三条线，区域是夹在 y=√x（下）和 y=x、y=2（上）之间的弯月形。' });
PRE['region-g4'] = region({ title: '积分区域：x + y ≤ 1，x,y ≥ 0', sub: '换元 u = x+y, v = y 后，三角形变成 0 ≤ v ≤ u ≤ 1', xr: [-0.15, 1.25], yr: [-0.15, 1.2], sx: .5, sy: .5,
  inside: (x, y) => x >= 0 && y >= 0 && x + y <= 1, curves: [{ f: x => 1 - x, from: 0, to: 1 }], labels: [{ t: 'x + y = 1', x: 0.55, y: 0.6 }],
  xLines: [0.2, 0.5, 0.8], xRange: x => [0, 1 - x], yLines: [0.2, 0.5, 0.8], yRange: y => [0, 1 - y],
  xText: '直接做很难：$e^{y/(x+y)}$ 对 y 积分积不出来 ⇒ 要换元', yText: '令 $u=x+y,\\ v=y$：$|J|=1$，区域变成 $0\\le v\\le u\\le 1$',
  sketch: '画直线 x+y=1 和两条坐标轴围成的三角形。' });
PRE['region-g5'] = region({ title: '极坐标区域：x² + y² ≤ 2x 且 x ≥ 1', sub: '从原点发出射线：先穿过直线 x=1（r = 1/cosθ），再穿出圆（r = 2cosθ）', xr: [-0.3, 2.3], yr: [-1.2, 1.2], sx: .5, sy: .5,
  inside: (x, y) => x * x + y * y <= 2 * x && x >= 1, curves: [{ f: x => Math.sqrt(Math.max(0, 2 * x - x * x)), from: 0, to: 2 }, { f: x => -Math.sqrt(Math.max(0, 2 * x - x * x)), from: 0, to: 2 }], vlines: [{ x: 1, y0: -1.1, y1: 1.1 }],
  labels: [{ t: 'x²+y²=2x', x: 0.15, y: 0.95 }, { t: 'x = 1', x: 1.05, y: -1.05 }],
  buttons: { k: 'mode', v: 'polar', items: [['polar', '极坐标：射线穿线']] },
  polar(b, F, c) { const C = b.C; [-0.6, -0.3, 0, 0.3, 0.6].forEach(t => { const r1 = 1 / Math.cos(t), r2 = 2 * Math.cos(t); line(b, F.X(0), F.Y(0), F.X(r1 * Math.cos(t)), F.Y(r1 * Math.sin(t)), C.blue, { w: 1.2, dash: [4, 3] }); line(b, F.X(r1 * Math.cos(t)), F.Y(r1 * Math.sin(t)), F.X(r2 * Math.cos(t)), F.Y(r2 * Math.sin(t)), C.green, { w: 2.2, arrow: true }); dot(b, F.X(r1 * Math.cos(t)), F.Y(r1 * Math.sin(t)), C.green, 3); dot(b, F.X(r2 * Math.cos(t)), F.Y(r2 * Math.sin(t)), C.red, 3); });
    line(b, F.X(0), F.Y(0), F.X(2), F.Y(2), C.muted, { dash: [2, 3] }); line(b, F.X(0), F.Y(0), F.X(2), F.Y(-2), C.muted, { dash: [2, 3] });
    b.read.innerHTML = KT('\\theta\\in[-\\tfrac{\\pi}{4},\\tfrac{\\pi}{4}],\\quad \\tfrac{1}{\\cos\\theta}\\le r\\le 2\\cos\\theta') + '　（边界 θ=±π/4 是直线 x=1 与圆的交点 (1,±1) 的方向）'; },
  sketch: '画圆心 (1,0) 半径 1 的圆，再画竖线 x=1，涂右半圆；从原点画一条射线，标“先碰直线 r=1/cosθ，后碰圆 r=2cosθ”。' });
PRE['region-g1'] = region({ title: '极坐标（平移）：x² + y² ≤ x + y', sub: '配方：(x−½)² + (y−½)² ≤ ½，圆心 (½,½)，以圆心为原点用极坐标', xr: [-0.5, 1.5], yr: [-0.5, 1.5], sx: .5, sy: .5,
  inside: (x, y) => (x - .5) ** 2 + (y - .5) ** 2 <= .5, curves: [], labels: [{ t: '圆心(½,½)', x: 0.52, y: 0.45 }],
  buttons: { k: 'mode', v: 'polar', items: [['polar', '以圆心为极点']] },
  polar(b, F, c) { const C = b.C; const R = Math.SQRT1_2; c.save(); c.strokeStyle = C.ink2; c.lineWidth = 1.8; c.beginPath(); for (let i = 0; i <= 100; i++) { const t = i / 100 * 2 * Math.PI; const x = .5 + R * Math.cos(t), y = .5 + R * Math.sin(t); i ? c.lineTo(F.X(x), F.Y(y)) : c.moveTo(F.X(x), F.Y(y)); } c.stroke(); c.restore();
    [0, 1.2, 2.4, 3.6, 4.8].forEach(t => line(b, F.X(.5), F.Y(.5), F.X(.5 + R * Math.cos(t)), F.Y(.5 + R * Math.sin(t)), C.green, { w: 2, arrow: true })); dot(b, F.X(.5), F.Y(.5), C.red, 4);
    b.read.innerHTML = KT('x=\\tfrac12+r\\cos\\theta,\\ y=\\tfrac12+r\\sin\\theta,\\quad 0\\le\\theta\\le2\\pi,\\ 0\\le r\\le\\tfrac{1}{\\sqrt2},\\ J=r'); },
  sketch: '画一个圆心在 (½,½)、经过原点的圆。' });

/* 3.3 格林公式 */
PRE['green-k3'] = {
  title: '格林公式：边界绕一圈 = 内部面积分', sub: '曲线 C：沿抛物线从 A 到 B，再沿 x 轴回到 A —— 是顺时针！', h: 290,
  sketch: '画抛物线拱 y=x(π−x) 和 x 轴围成的区域，在边界上画箭头：上面从左往右、底边从右往左（顺时针），旁边写“顺时针 ⇒ 前面加负号”。',
  draw(b, c, v) {
    const F = frame(b, [-0.3, 3.5], [-0.4, 2.8]); axes(b, F, { sx: 1, sy: 1 }); const C = b.C; const P = Math.PI; const f = x => x * (P - x);
    c.save(); c.fillStyle = C.accent; c.globalAlpha = .16; c.beginPath(); c.moveTo(F.X(0), F.Y(0)); for (let i = 0; i <= 80; i++) { const x = P * i / 80; c.lineTo(F.X(x), F.Y(f(x))); } c.closePath(); c.fill(); c.restore();
    curve(b, F, f, C.blue, { from: 0, to: P }); line(b, F.X(0), F.Y(0), F.X(P), F.Y(0), C.blue, { w: 2.2 });
    [[0.5, 1], [1.2, 1], [2.3, 1]].forEach(([x]) => { const d = 0.15; line(b, F.X(x), F.Y(f(x)), F.X(x + d), F.Y(f(x + d)), C.red, { w: 2.4, arrow: true }); });
    line(b, F.X(2.2), F.Y(0), F.X(1.6), F.Y(0), C.red, { w: 2.4, arrow: true });
    dot(b, F.X(0), F.Y(0), C.ink, 4, 'A(0,0)'); dot(b, F.X(P), F.Y(0), C.ink, 4, 'B(π,0)', 'l');
    text(b, 'D', F.X(1.5), F.Y(1), C.accent, { size: 18, bold: true });
    b.read.innerHTML = '沿边界顺时针 ⇒ ' + KT('\\oint_{C}=-\\iint_D\\Big(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\Big)dxdy');
  }
};
PRE['green-hole'] = {
  title: '挖洞法：被积函数在原点没定义怎么办', sub: '在原点周围挖一个小椭圆 Γε，大圈与小圈之间的环形区域里可以放心用格林', h: 300,
  sliders: [{ k: 'R', label: '大圆半径 R', min: 0.5, max: 1.8, step: 0.01, v: 1.5 }],
  sketch: '画大圆（逆时针箭头），里面画一个小椭圆（顺时针箭头）包住原点，中间环形区域涂色写“这里用格林 = 0”。',
  draw(b, c, v) {
    const s = Math.min(b.W, b.H); const F = frame(b, [-1.2 * b.W / s * 1.1, 3.2], [-2, 2], { l: 10, r: 10, t: 10, b: 10 }); axes(b, F, { grid: false, sx: 1, sy: 1 }); const C = b.C;
    const R = v.R; const inside = R > 1; const e = 0.25;
    const ell = (cx, cy, a, bb, col, w, dash) => { c.save(); c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash); c.beginPath(); for (let i = 0; i <= 120; i++) { const t = i / 120 * 2 * Math.PI; const x = cx + a * Math.cos(t), y = cy + bb * Math.sin(t); i ? c.lineTo(F.X(x), F.Y(y)) : c.moveTo(F.X(x), F.Y(y)); } c.stroke(); c.restore(); };
    c.save(); c.fillStyle = C.accent; c.globalAlpha = .14; c.beginPath(); for (let i = 0; i <= 120; i++) { const t = i / 120 * 2 * Math.PI; const x = 1 + R * Math.cos(t), y = R * Math.sin(t); i ? c.lineTo(F.X(x), F.Y(y)) : c.moveTo(F.X(x), F.Y(y)); } c.fill(); c.restore();
    ell(1, 0, R, R, C.blue, 2.2); line(b, F.X(1 + R), F.Y(-0.1), F.X(1 + R), F.Y(0.12), C.blue, { w: 2.4, arrow: true });
    if (inside) { ell(0, 0, e / 2, e, C.red, 2); line(b, F.X(-e / 2), F.Y(0.06), F.X(-e / 2), F.Y(-0.08), C.red, { w: 2, arrow: true }); text(b, 'Γε', F.X(0.18), F.Y(-0.32), C.red, { bold: true }); }
    dot(b, F.X(0), F.Y(0), C.ink, 3.5, 'O'); dot(b, F.X(1), F.Y(0), C.muted, 3, '(1,0)');
    b.read.innerHTML = inside ? `R=${R.toFixed(2)} &gt; 1：原点在圈内 ⇒ 挖掉小椭圆 4x²+y²=ε²，答案 = 小椭圆上的积分 = <b>π</b>` : `R=${R.toFixed(2)} &lt; 1：原点在圈外 ⇒ 直接格林，Q′ₓ = P′ᵧ ⇒ 答案 <b>0</b>`;
  }
};

/* 3.4 曲面 */
PRE['surf-cone'] = surface3D({ title: '高斯公式“补面”：锥面 + 顶盖 = 封闭曲面', sub: '锥面 x²+y²=z²（0≤z≤h）不封闭，盖上一个圆盘 z=h 才能用高斯', scale: .3, zrange: [0, 1], zmin: -.1, zmax: 1.5, az: -0.8, el: 0.35,
  sketch: '画一个倒立的冰淇淋筒（锥面），顶上画一个椭圆盖子，盖子上画向上的箭头（上侧），锥面上画向外斜下的箭头（外侧）。',
  surfaces: () => [{ u: [0, 1], v: [0, 2 * Math.PI], n: 12, m: 40, f: (r, t) => [r * Math.cos(t), r * Math.sin(t), r] }, { u: [0, 1], v: [0, 2 * Math.PI], n: 6, m: 40, col: null, alpha: .45, f: (r, t) => [r * Math.cos(t), r * Math.sin(t), 1] }] });
PRE['surf-hemi'] = surface3D({ title: '上半球面 x²+y²+z²=a²（z≥0）', sub: '关于 yOz、zOx 平面都对称 ⇒ x、y 的“奇函数部分”积分为 0', scale: .3, zrange: [0, 1], zmin: -.1, zmax: 1.4, el: .4,
  sketch: '画一个碗倒扣（半球），标出 x、y 两个方向的对称。',
  surfaces: () => [{ u: [0, Math.PI / 2], v: [0, 2 * Math.PI], n: 14, m: 40, f: (p, t) => [Math.sin(p) * Math.cos(t), Math.sin(p) * Math.sin(t), Math.cos(p)] }] });
PRE['surf-paraboloid'] = surface3D({ title: '柱坐标区域：z = r²（下）与 z = r（上）之间', sub: '在 0≤r≤1 上，r² ≤ z ≤ r：一个“碗”套在“漏斗”里', scale: .34, zrange: [0, 1], zmin: -.1, zmax: 1.4, el: .3,
  surfaces: () => [{ u: [0, 1], v: [0, 2 * Math.PI], n: 10, m: 40, f: (r, t) => [r * Math.cos(t), r * Math.sin(t), r], alpha: .45 }, { u: [0, 1], v: [0, 2 * Math.PI], n: 10, m: 40, f: (r, t) => [r * Math.cos(t), r * Math.sin(t), r * r] }] });

/* 4.1 级数部分和 */
PRE.series = {
  title: '级数 = 一直往上加：部分和稳不稳？', sub: '点上面切换不同级数，看部分和 Sₙ 是停在某个高度，还是一直涨', h: 300,
  buttons: { k: 's', v: 'h', items: [['h', 'Σ1/n'], ['p2', 'Σ1/n²'], ['alt', 'Σ(−1)ⁿ⁻¹/n'], ['geo', 'Σ1/2ⁿ'], ['nln', 'Σ1/(n ln n)']] },
  sketch: '画横轴 n、纵轴 Sₙ，收敛的画成“越涨越慢、贴着一条水平虚线”；发散的画成一直往上爬。',
  draw(b, c, v) {
    const D = { h: [n => 1 / n, '调和级数：发散（涨得很慢但没有天花板）', null], p2: [n => 1 / (n * n), 'p=2 > 1：收敛到 π²/6 ≈ 1.645', Math.PI * Math.PI / 6], alt: [n => (n % 2 ? 1 : -1) / n, '交错调和：条件收敛到 ln2 ≈ 0.693（左右摆动收紧）', Math.log(2)], geo: [n => Math.pow(.5, n), '等比 q=1/2：收敛到 1', 1], nln: [n => n < 2 ? 0 : 1 / (n * Math.log(n)), '比调和级数还慢，但仍然发散', null] }[v.s];
    const N = 80; const S = []; let s = 0; for (let n = 1; n <= N; n++) { s += D[0](n); S.push(s); }
    const ymax = Math.max(...S, D[2] || 0) * 1.15, ymin = Math.min(0, ...S);
    const F = frame(b, [0, N + 2], [ymin, ymax]); axes(b, F, { sx: 10 }); const C = b.C;
    if (D[2] != null) line(b, F.X(0), F.Y(D[2]), F.X(N + 2), F.Y(D[2]), C.green, { dash: [6, 4] });
    S.forEach((y, i) => dot(b, F.X(i + 1), F.Y(y), C.accent, 2.6));
    b.read.innerHTML = `${D[1]}；S₈₀ = <b>${S[N - 1].toFixed(4)}</b>`;
  }
};
/* 4.2 一致收敛 */
PRE['uniform-xn'] = {
  title: '一致收敛 vs 不一致：看“最大误差”会不会 → 0', sub: '切换 fₙ。红色竖线是最大误差 sup|fₙ − f| 的位置', h: 300,
  buttons: { k: 'f', v: 'xn', items: [['xn', 'xⁿ 在 [0,1)'], ['xn1x', 'xⁿ(1−x)² 的项'], ['nx', 'nx/(1+n²x²)']] },
  sliders: [{ k: 'n', label: 'n', min: 1, max: 40, step: 1, v: 5 }],
  sketch: '画几条 fₙ 曲线和极限函数；不一致收敛的画一个“始终跑不掉的尖峰”。',
  draw(b, c, v) {
    const n = v.n; const C = b.C;
    const D = { xn: [x => Math.pow(x, n), x => 0, '在 [0,1) 上极限是 0，但 x 靠近 1 时 xⁿ 仍接近 1：sup = 1 不趋于 0 ⇒ <b>不一致收敛</b>', 1], xn1x: [x => Math.pow(x, n) * (1 - x) ** 2, x => 0, '最大值 ≤ 4/(n+2)² → 0 ⇒ 一致收敛（这就是 M 判别法里的 Mₙ）', 0.3], nx: [x => n * x / (1 + n * n * x * x), x => 0, '尖峰在 x=1/n 处，高度永远是 1/2 ⇒ <b>不一致收敛</b>', 0.6] }[v.f];
    const F = frame(b, [0, 1.02], [-0.05, D[3] * 1.15]); axes(b, F, { sx: .25 });
    for (let k = 1; k < n; k += Math.max(1, Math.floor(n / 6))) curve(b, F, x => D[0] === undefined ? 0 : (v.f === 'xn' ? Math.pow(x, k) : v.f === 'nx' ? k * x / (1 + k * k * x * x) : Math.pow(x, k) * (1 - x) ** 2), C.line2, { w: 1, from: 0, to: 0.999 });
    curve(b, F, D[0], C.accent, { w: 2.4, from: 0, to: 0.999 }); curve(b, F, D[1], C.green, { w: 1.6, dash: [6, 4] });
    let mx = [0, 0]; for (let i = 0; i <= 2000; i++) { const x = i / 2000 * 0.999; const y = Math.abs(D[0](x)); if (y > mx[1]) mx = [x, y]; }
    line(b, F.X(mx[0]), F.Y(0), F.X(mx[0]), F.Y(mx[1]), C.red, { w: 2 }); dot(b, F.X(mx[0]), F.Y(mx[1]), C.red, 4, 'sup≈' + mx[1].toFixed(3));
    b.read.innerHTML = D[2];
  }
};
/* 4.3 幂级数 */
PRE['power-line'] = {
  title: '收敛域 = 收敛区间 + 单独检查两个端点', sub: '例：Σ xⁿ/(n·3ⁿ)，R = 3', h: 170, sketch: '画数轴，标 −R 和 R，中间涂实线（绝对收敛），两端点画实心（收敛）或空心（发散）圆。',
  draw(b, c, v) {
    const F = frame(b, [-5, 5], [-1, 1], { l: 20, r: 20, t: 10, b: 10 }); const C = b.C; const y = F.Y(0);
    line(b, F.X(-5), y, F.X(5), y, C.muted, { w: 1.4, arrow: true });
    for (let x = -4; x <= 4; x++) { line(b, F.X(x), y - 4, F.X(x), y + 4, C.muted); text(b, String(x), F.X(x), y + 16, C.muted, { align: 'center' }); }
    c.save(); c.strokeStyle = C.accent; c.lineWidth = 6; c.globalAlpha = .7; c.beginPath(); c.moveTo(F.X(-3), y); c.lineTo(F.X(3), y); c.stroke(); c.restore();
    c.save(); c.fillStyle = C.green; c.beginPath(); c.arc(F.X(-3), y, 7, 0, 7); c.fill(); c.strokeStyle = C.red; c.lineWidth = 2.4; c.fillStyle = C.card; c.beginPath(); c.arc(F.X(3), y, 7, 0, 7); c.fill(); c.stroke(); c.restore();
    text(b, 'x=−3：Σ(−1)ⁿ/n 收敛 ✓', F.X(-3), y - 26, C.green, { align: 'center', bold: true });
    text(b, 'x=3：Σ1/n 发散 ✗', F.X(3), y - 26, C.red, { align: 'center', bold: true });
    b.read.innerHTML = '收敛域 <b>[−3, 3)</b>：|x|&lt;3 里面一定绝对收敛；|x|&gt;3 一定发散；只有 x=±3 要代进去单独判断。';
  }
};

SFv.presets = PRE;
SFv.mountAll = function (root) {
  (root || document).querySelectorAll('.vis[data-vis]').forEach(el => {
    if (el._m) return; const P = PRE[el.dataset.vis]; if (!P) { el.innerHTML = '<div class="vis-read">（图示缺失：' + el.dataset.vis + '）</div>'; return; }
    el._m = true; makeBox(el, P);
  });
  live.forEach(b => { if (!document.body.contains(b.el)) { b.ro.disconnect(); live.delete(b); } });
};
window.SF = window.SF || {}; SF.vis = SFv;
})();
