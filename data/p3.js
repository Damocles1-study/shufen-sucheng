/* 第三部分：积分学 */
(function () {
const R = SF.R, P = SF.P;

/* ================= 3.1 定积分 ================= */
P({ id: 'I1', ch: '3.1', type: 'calc', lv: 1, src: '课件 3.1 练习（不等式）1', title: R`含变上限积分的极限，求参数 $a,b$`,
  q: R`已知 $\displaystyle\lim_{x\to0}\frac{1}{bx-\sin x}\int_0^x\frac{t^2}{\sqrt{a+t^2}}dt=1$，求常数 $a,b$（$a>0$）。`, ans: R`$a=4,\ b=1$`, tags: ['变上限积分', '洛必达', '求参数'],
  meaning: R`<p>一个含积分的 $\frac00$ 型极限等于 1，反过来定参数。</p>`,
  point: R`<p>变上限积分求导 $\big(\int_0^xf(t)dt\big)'=f(x)$；洛必达法则。</p>`,
  think: R`<p>分子分母都 → 0，直接洛必达：分子导数 $\frac{x^2}{\sqrt{a+x^2}}$（积分消失），分母导数 $b-\cos x$。分子 → 0，要让极限是 1 而不是 0，分母也必须 → 0，所以 $b=1$。</p>`,
  first: R`<p>洛必达一次，写出 $\frac{x^2/\sqrt{a+x^2}}{b-\cos x}$。</p>`,
  steps: [
    ['认型', R`$x\to0$ 时积分 → 0，$bx-\sin x\to0$，是 $\frac00$ 型。`],
    ['洛必达', R`原式 $=\lim\limits_{x\to0}\frac{\frac{x^2}{\sqrt{a+x^2}}}{b-\cos x}$。`, '分子对上限 $x$ 求导，直接把 $t$ 换成 $x$。'],
    ['定 b', R`分子 → 0。若 $b\ne1$，分母 → $b-1\ne0$，极限为 0，矛盾。所以 $b=1$。`],
    ['定 a', R`$b=1$ 时 $1-\cos x\sim\frac{x^2}2$，原式 $=\lim\frac{x^2}{\sqrt a\cdot\frac{x^2}{2}}=\frac2{\sqrt a}=1$，所以 $a=4$。`]
  ],
  ladder: [[R`$\frac{d}{dx}\int_0^x\sin t^2dt=?$`, R`$\sin x^2$`], [R`$\lim\limits_{x\to0}\frac{\int_0^x\sin t^2dt}{x^3}=?$`, R`洛必达：$\frac{\sin x^2}{3x^2}\to\frac13$`], [R`原题`, R`$a=4,b=1$`]],
  std: R`<p>解：由洛必达法则，</p>$$1=\lim_{x\to0}\frac{\int_0^x\frac{t^2}{\sqrt{a+t^2}}dt}{bx-\sin x}=\lim_{x\to0}\frac{x^2}{\sqrt{a+x^2}\,(b-\cos x)}.$$
<p>若 $b\ne1$，右端极限为 $0$，矛盾，故 $b=1$。此时右端 $=\lim\limits_{x\to0}\dfrac{x^2}{\sqrt a\cdot\frac{x^2}{2}}=\dfrac{2}{\sqrt a}=1$，得 $a=4$。</p>`,
  trap: R`<p>“分子 → 0 而极限非零 ⇒ 分母也 → 0”这个推理要写出来。</p>`, related: ['I10'] });

P({ id: 'I2', ch: '3.1', type: 'calc', lv: 1, src: '课件 3.1 例 9', title: R`$\int_0^{+\infty}\frac{\ln x}{1+x^2}dx=0$：倒代换`,
  q: R`计算 $\displaystyle\int_0^{+\infty}\frac{\ln x}{1+x^2}dx$。`, ans: R`$0$`, tags: ['反常积分', '倒代换'],
  meaning: R`<p>积分区间无限长，0 处 $\ln x$ 也无界——两头都是反常的。</p>`, point: R`<p>倒代换 $x=\frac1t$ 把 $[1,+\infty)$ 变成 $(0,1]$。</p>`,
  think: R`<p>$\ln\frac1t=-\ln t$，而 $\frac{dx}{1+x^2}$ 在 $x=\frac1t$ 下形式不变。于是 $[1,\infty)$ 上的积分恰好是 $(0,1]$ 上积分的相反数。</p>`, first: R`<p>从 1 处拆开。</p>`,
  steps: [['收敛', R`$x\to0^+$：$|\frac{\ln x}{1+x^2}|\le|\ln x|$，$\int_0^1|\ln x|dx=1$ 收敛；$x\to+\infty$：$\frac{\ln x}{1+x^2}\le\frac{\ln x}{x^2}$，收敛。`], ['拆开', R`$I=\int_0^1+\int_1^{+\infty}$。`], ['倒代换', R`在 $\int_1^{+\infty}$ 中令 $x=\frac1t$，$dx=-\frac{dt}{t^2}$：$\int_1^{+\infty}\frac{\ln x}{1+x^2}dx=\int_1^0\frac{-\ln t}{1+\frac1{t^2}}\cdot\big(-\frac{1}{t^2}\big)dt=\int_1^0\frac{\ln t}{1+t^2}dt=-\int_0^1\frac{\ln t}{1+t^2}dt$。`], ['相加', R`$I=\int_0^1\frac{\ln x}{1+x^2}dx-\int_0^1\frac{\ln t}{1+t^2}dt=0$。`]],
  std: R`<p>解：易知积分收敛。令 $x=\frac1t$，</p>$$\int_1^{+\infty}\frac{\ln x}{1+x^2}dx=\int_1^0\frac{-\ln t}{1+t^{-2}}\Big(-\frac{dt}{t^2}\Big)=-\int_0^1\frac{\ln t}{1+t^2}dt,$$<p>所以 $\displaystyle\int_0^{+\infty}\frac{\ln x}{1+x^2}dx=\int_0^1\frac{\ln x}{1+x^2}dx-\int_0^1\frac{\ln t}{1+t^2}dt=0$。</p>`,
  trap: R`<p>换元时上下限一起换：$x:1\to\infty$ 对应 $t:1\to0$。</p>`, related: ['I3'] });

P({ id: 'I3', ch: '3.1', type: 'calc', lv: 2, src: '课件 3.1 例 8', title: R`$\int_0^{\pi/2}\ln\sin x\,dx=-\frac\pi2\ln2$`,
  q: R`计算 $\displaystyle\int_0^{\frac\pi2}\ln\sin x\,dx$。`, ans: R`$-\frac\pi2\ln2$`, tags: ['反常积分', '对称代换'],
  meaning: R`<p>$x\to0$ 时 $\ln\sin x\to-\infty$，反常积分；原函数写不出来。</p>`, point: R`<p>$x=\frac\pi2-t$ 得 $\int\ln\sin=\int\ln\cos$；二倍角；“解方程”求积分。</p>`,
  think: R`<p>记 $I$。$I=\int\ln\cos$，两式相加用 $\sin x\cos x=\frac12\sin2x$，又能变回 $I$，得到关于 $I$ 的方程。</p>`, first: R`<p>令 $x=\frac\pi2-t$，证 $I=\int_0^{\pi/2}\ln\cos x\,dx$。</p>`,
  steps: [['对称', R`令 $x=\frac\pi2-t$：$I=\int_0^{\pi/2}\ln\cos t\,dt$。`], ['相加', R`$2I=\int_0^{\pi/2}\ln(\sin x\cos x)dx=\int_0^{\pi/2}\ln\sin2x\,dx-\frac\pi2\ln2$。`], ['再换元', R`令 $t=2x$：$\int_0^{\pi/2}\ln\sin2x\,dx=\frac12\int_0^\pi\ln\sin t\,dt=\frac12\cdot2I=I$。`, R`$\sin t$ 关于 $\frac\pi2$ 对称，$\int_0^\pi=2\int_0^{\pi/2}$。`], ['解方程', R`$2I=I-\frac\pi2\ln2$ ⇒ $I=-\frac\pi2\ln2$。`]],
  std: R`<p>解：积分收敛（$x\to0^+$ 时 $\ln\sin x\sim\ln x$ 可积）。记 $I=\int_0^{\pi/2}\ln\sin x\,dx$，令 $x=\frac\pi2-t$ 得 $I=\int_0^{\pi/2}\ln\cos x\,dx$。于是</p>$$2I=\int_0^{\frac\pi2}\ln\frac{\sin2x}{2}dx=\frac12\int_0^\pi\ln\sin t\,dt-\frac\pi2\ln2=I-\frac\pi2\ln2,$$<p>故 $I=-\dfrac\pi2\ln2$。</p>`,
  trap: R`<p>$\ln\frac{\sin2x}{2}=\ln\sin2x-\ln2$，积分区间长 $\frac\pi2$，所以减 $\frac\pi2\ln2$。</p>`, related: ['I4', 'I2'] });

P({ id: 'I4', ch: '3.1', type: 'calc', lv: 2, src: '课件 3.1 练习（反常）2', title: R`$\int_0^1\frac{\arcsin x}{x}dx=\frac\pi2\ln2$`,
  q: R`计算 $\displaystyle\int_0^1\frac{\arcsin x}{x}dx$。`, ans: R`$\frac\pi2\ln2$`, tags: ['换元', '分部积分', '反常积分'],
  meaning: R`<p>$\arcsin$ 不好直接积，先换元去掉它。</p>`, point: R`<p>$x=\sin t$；分部积分；利用 I3 的结果。</p>`,
  think: R`<p>令 $x=\sin t$：$\frac{\arcsin x}{x}dx=\frac{t}{\sin t}\cos t\,dt=t\cot t\,dt$。$\cot t=(\ln\sin t)'$，分部积分就变成 $\int\ln\sin t$。</p>`, first: R`<p>令 $x=\sin t$。</p>`,
  steps: [['换元', R`$x=\sin t$，$t:0\to\frac\pi2$：$I=\int_0^{\pi/2}t\cot t\,dt$。`], ['分部', R`$I=t\ln\sin t\Big|_0^{\pi/2}-\int_0^{\pi/2}\ln\sin t\,dt$。`], ['边界', R`$t=\frac\pi2$：$\frac\pi2\ln1=0$；$t\to0^+$：$t\ln\sin t\sim t\ln t\to0$。`], ['代入 I3', R`$I=0-\big(-\frac\pi2\ln2\big)=\frac\pi2\ln2$。`]],
  std: R`<p>解：令 $x=\sin t$，</p>$$\int_0^1\frac{\arcsin x}{x}dx=\int_0^{\frac\pi2}t\cot t\,dt=t\ln\sin t\Big|_{0^+}^{\frac\pi2}-\int_0^{\frac\pi2}\ln\sin t\,dt=0+\frac\pi2\ln2=\frac\pi2\ln2.$$<p>其中 $\lim\limits_{t\to0^+}t\ln\sin t=0$，$\int_0^{\pi/2}\ln\sin t\,dt=-\frac\pi2\ln2$。</p>`,
  trap: R`<p>边界项 $t\ln\sin t$ 在 0 处要说明极限为 0。</p>`, related: ['I3'] });

P({ id: 'I5', ch: '3.1', type: 'calc', lv: 3, src: '课件 3.1 练习（反常）1', title: R`$\int_{-1}^1\frac{dx}{(a-x)\sqrt{1-x^2}}$（$a>1$）`,
  q: R`设 $a>1$，计算 $\displaystyle\int_{-1}^1\frac{dx}{(a-x)\sqrt{1-x^2}}$。`, ans: R`$\frac{\pi}{\sqrt{a^2-1}}$`, tags: ['三角换元', '万能代换'],
  meaning: R`<p>两端 $\pm1$ 处 $\sqrt{1-x^2}=0$，是瑕积分。</p>`, point: R`<p>三角换元去根号；万能代换 $u=\tan\frac\theta2$。</p>`,
  think: R`<p>令 $x=\cos\theta$，$\frac{dx}{\sqrt{1-x^2}}=-d\theta$，积分变成 $\int_0^\pi\frac{d\theta}{a-\cos\theta}$。这是标准的“万能代换”题。</p>`, first: R`<p>令 $x=\cos\theta$。</p>`,
  steps: [['三角换元', R`$x=\cos\theta$，$\theta:\pi\to0$，$dx=-\sin\theta\,d\theta$，$\sqrt{1-x^2}=\sin\theta$：$I=\int_0^\pi\frac{d\theta}{a-\cos\theta}$。`], ['万能代换', R`$u=\tan\frac\theta2$，$\cos\theta=\frac{1-u^2}{1+u^2}$，$d\theta=\frac{2du}{1+u^2}$，$u:0\to+\infty$。`], ['化简', R`$I=\int_0^{+\infty}\frac{2du}{a(1+u^2)-(1-u^2)}=\int_0^{+\infty}\frac{2du}{(a+1)u^2+(a-1)}$。`], ['积分', R`$=\frac{2}{\sqrt{(a+1)(a-1)}}\arctan\Big(\sqrt{\tfrac{a+1}{a-1}}u\Big)\Big|_0^{+\infty}=\frac{2}{\sqrt{a^2-1}}\cdot\frac\pi2=\frac{\pi}{\sqrt{a^2-1}}$。`]],
  std: R`<p>解：令 $x=\cos\theta$，则 $I=\displaystyle\int_0^\pi\frac{d\theta}{a-\cos\theta}$。再令 $u=\tan\frac\theta2$，</p>$$I=\int_0^{+\infty}\frac{2\,du}{(a+1)u^2+(a-1)}=\frac{2}{\sqrt{a^2-1}}\arctan\Big(\sqrt{\frac{a+1}{a-1}}\,u\Big)\Big|_0^{+\infty}=\frac{\pi}{\sqrt{a^2-1}}.$$`,
  trap: R`<p>课件给的提示是 $x=\sin t$，也能做，但最后要用 $\arctan A+\arctan\frac1A=\frac\pi2$，更绕。</p>`, related: ['I2'] });

P({ id: 'I6', ch: '3.1', type: 'proof', lv: 1, src: '课件 3.1 练习（反常）3', title: R`$\lim\limits_{x\to+\infty}\int_0^{+\infty}\frac{e^{-tx}}{1+t^2}dt=0$`,
  q: R`证明 $\displaystyle\lim_{x\to+\infty}\int_0^{+\infty}\frac{e^{-tx}}{1+t^2}dt=0$。`, ans: R`$0\le\cdots\le\frac1x$`, tags: ['放缩', '两边夹', '含参积分'],
  meaning: R`<p>$x$ 越大，$e^{-tx}$ 衰减越快，积分越小。</p>`, point: R`<p>放缩 $\frac{1}{1+t^2}\le1$ + 两边夹。</p>`,
  think: R`<p>直接积不出来，就放缩：把 $\frac1{1+t^2}$ 放成 1，剩下 $\int_0^\infty e^{-tx}dt=\frac1x$ 很好算。</p>`, first: R`<p>写 $0\le\frac{e^{-tx}}{1+t^2}\le e^{-tx}$。</p>`,
  steps: [['放缩', R`$x>0$ 时，$0\le\frac{e^{-tx}}{1+t^2}\le e^{-tx}$。`], ['积分', R`$\int_0^{+\infty}e^{-tx}dt=\Big[-\frac{e^{-tx}}{x}\Big]_0^{+\infty}=\frac1x$。`], ['夹', R`$0\le\int\le\frac1x\to0$。`]],
  std: R`<p>证：当 $x>0$ 时，</p>$$0\le\int_0^{+\infty}\frac{e^{-tx}}{1+t^2}dt\le\int_0^{+\infty}e^{-tx}dt=\frac1x,$$<p>令 $x\to+\infty$，由两边夹准则得原极限为 $0$。</p>`,
  trap: R`<p>积分变量是 $t$，$x$ 是参数，别搞混。</p>`, related: ['I7'] });

P({ id: 'I7', ch: '3.1', type: 'proof', lv: 1, src: '课件 3.1 练习 1', title: R`$\lim\int_0^{\pi/2}(1-\sin x)^ndx=0$：拆区间`,
  q: R`证明 $\displaystyle\lim_{n\to\infty}\int_0^{\frac\pi2}(1-\sin x)^ndx=0$。`, ans: R`拆成 $[0,\eps]$ 与 $[\eps,\frac\pi2]$`, tags: ['拆区间', 'ε语言'],
  meaning: R`<p>被积函数在 $x=0$ 处是 1，其他地方 &lt;1，$n$ 次方后几乎处处 → 0。</p>`, point: R`<p>拆区间：坏点附近用“区间短”控制，其余用“底数 &lt;1”控制。</p>`,
  think: R`<p>任给 $\eps$，$[0,\eps]$ 上被积函数 ≤1，积分 ≤ $\eps$；$[\eps,\frac\pi2]$ 上被积函数 ≤ $(1-\sin\eps)^n$，乘以区间长 $\frac\pi2$，$n$ 大时也 < $\eps$。</p>`, first: R`<p>写“任给 $0<\eps<\frac\pi2$”。</p>`,
  steps: [['拆分', R`任给 $\eps\in(0,\frac\pi2)$，$\int_0^{\pi/2}=\int_0^{\eps}+\int_\eps^{\pi/2}$。`], ['前一段', R`$0\le(1-\sin x)^n\le1$，故 $\int_0^\eps\le\eps$。`], ['后一段', R`$x\ge\eps$ 时 $0\le1-\sin x\le1-\sin\eps=:q<1$，故 $\int_\eps^{\pi/2}\le\frac\pi2q^n\to0$，存在 $N$，$n>N$ 时 $<\eps$。`], ['合并', R`$n>N$ 时 $0\le\int_0^{\pi/2}(1-\sin x)^ndx<2\eps$，所以极限为 0。`]],
  std: R`<p>证：$\forall\eps\in(0,\frac\pi2)$，记 $q=1-\sin\eps\in(0,1)$，则</p>$$0\le\int_0^{\frac\pi2}(1-\sin x)^ndx\le\int_0^\eps1\,dx+\int_\eps^{\frac\pi2}q^ndx\le\eps+\frac\pi2q^n.$$<p>因 $q^n\to0$，$\exists N$，$n>N$ 时 $\frac\pi2q^n<\eps$，从而积分 $<2\eps$。故极限为 $0$。</p>`,
  trap: R`<p>不能直接说“$(1-\sin x)^n\to0$ 所以积分 → 0”（在 $x=0$ 处不成立，且需要一致性）。</p>`, related: ['I6', 'I9'] });

P({ id: 'I8', ch: '3.1', type: 'proof', lv: 2, src: '课件 3.1 练习（不等式）2', title: R`$\sin x\le x-\frac{x^3}{3\pi}$（$0\le x\le\frac\pi2$）`,
  q: R`证明：当 $0\le x\le\frac\pi2$ 时，$\sin x\le x-\dfrac{x^3}{3\pi}$。`, ans: R`$g''=\sin x-\frac{2x}{\pi}\ge0$`, tags: ['单调性', '若尔当不等式'],
  meaning: R`<p>证明一个函数不等式。</p>`, point: R`<p>作差求导；若尔当不等式 $\sin x\ge\frac{2x}\pi$（$0\le x\le\frac\pi2$）。</p>`,
  think: R`<p>令 $g=x-\frac{x^3}{3\pi}-\sin x$，$g(0)=0$。求导 $g'(0)=0$，再求导 $g''=\sin x-\frac{2x}{\pi}\ge0$（正弦曲线在弦的上方）。于是 $g'$ 增 ⇒ $g'\ge0$ ⇒ $g$ 增 ⇒ $g\ge0$。</p>`, first: R`<p>设 $g(x)$，算 $g(0),g'(0)$。</p>`,
  steps: [['设函数', R`$g(x)=x-\frac{x^3}{3\pi}-\sin x$，$g(0)=0$。`], ['一阶', R`$g'(x)=1-\frac{x^2}{\pi}-\cos x$，$g'(0)=0$。`], ['二阶', R`$g''(x)=\sin x-\frac{2x}\pi$。`], ['若尔当', R`$\sin x$ 在 $[0,\frac\pi2]$ 上是凹函数（$(\sin x)''=-\sin x\le0$），图像在连接 $(0,0)$、$(\frac\pi2,1)$ 的弦 $y=\frac{2x}\pi$ 上方，所以 $g''\ge0$。`], ['逐层推回', R`$g''\ge0$ ⇒ $g'$ 增 ⇒ $g'(x)\ge g'(0)=0$ ⇒ $g$ 增 ⇒ $g(x)\ge g(0)=0$。`]],
  std: R`<p>证：令 $g(x)=x-\frac{x^3}{3\pi}-\sin x$，则 $g(0)=0$，$g'(x)=1-\frac{x^2}{\pi}-\cos x$，$g'(0)=0$，$g''(x)=\sin x-\frac{2x}{\pi}$。由 $\sin x$ 在 $[0,\frac\pi2]$ 上为凹函数得 $\sin x\ge\frac{2x}{\pi}$，即 $g''\ge0$。故 $g'$ 单调增，$g'(x)\ge g'(0)=0$；从而 $g$ 单调增，$g(x)\ge g(0)=0$，即证。</p>`,
  trap: R`<p>若尔当不等式最好附一句理由（凹函数在弦上方）。</p>`, related: ['M0'] });

P({ id: 'I9', ch: '3.1', type: 'proof', lv: 3, src: '课件 3.1 练习 2', title: R`$\lim\int_0^1\frac{n}{n^2x^2+1}f(x)dx=\frac\pi2f(0)$`,
  q: R`设 $f$ 在 $[0,1]$ 上连续，证明 $\displaystyle\lim_{n\to\infty}\int_0^1\frac{n}{n^2x^2+1}f(x)dx=\frac\pi2f(0)$。`, ans: R`减去 $f(0)$ 后拆区间`, tags: ['拆区间', 'ε语言', '尖峰函数'],
  meaning: R`<p>$\frac{n}{n^2x^2+1}$ 是一个在 0 处越来越尖、总面积 → $\frac\pi2$ 的“尖峰”。</p>`, point: R`<p>$\int_0^1\frac{n}{n^2x^2+1}dx=\arctan n\to\frac\pi2$；拆区间 + 连续性。</p>`,
  think: R`<p>把 $f(x)$ 写成 $f(0)+[f(x)-f(0)]$：第一部分精确算出 $f(0)\arctan n$；第二部分在 0 附近 $|f(x)-f(0)|$ 小，远处尖峰函数小。</p>`, first: R`<p>写 $\int_0^1\frac{n}{n^2x^2+1}dx=\arctan n$。</p>`,
  steps: [['分解', R`$I_n=f(0)\arctan n+\int_0^1\frac{n}{n^2x^2+1}[f(x)-f(0)]dx$。`], ['近处', R`任给 $\eps$，由连续性存在 $\delta$，$0\le x\le\delta$ 时 $|f(x)-f(0)|<\eps$，这部分 $\le\eps\arctan(n\delta)\le\frac{\pi}{2}\eps$。`], ['远处', R`设 $|f|\le M$，$\int_\delta^1\le2M(\arctan n-\arctan n\delta)\to0$。`], ['结论', R`于是 $\limsup|I_n-\frac\pi2f(0)|\le\frac\pi2\eps$，$\eps$ 任意，得证。`]],
  std: R`<p>证：$\int_0^1\frac{n\,dx}{n^2x^2+1}=\arctan n\to\frac\pi2$。设 $|f|\le M$。$\forall\eps>0,\exists\delta\in(0,1)$，当 $0\le x\le\delta$ 时 $|f(x)-f(0)|<\eps$。于是</p>
$$\Big|\int_0^1\frac{n[f(x)-f(0)]}{n^2x^2+1}dx\Big|\le\eps\int_0^\delta\frac{n\,dx}{n^2x^2+1}+2M\int_\delta^1\frac{n\,dx}{n^2x^2+1}\le\frac\pi2\eps+2M(\arctan n-\arctan n\delta),$$
<p>后一项 $\to0$，故 $n$ 充分大时上式 $<\pi\eps$。结合 $f(0)\arctan n\to\frac\pi2f(0)$ 即得结论。</p>`,
  trap: R`<p>也可以令 $t=nx$ 后用控制收敛的思路，但考试按上面写最稳。</p>`, related: ['I7'] });

P({ id: 'I10', ch: '3.1', type: 'calc', lv: 3, src: '课件 3.1 练习 3', title: R`$\lim f(n)\sin\frac1n$，$f$ 为变限积分`,
  q: R`设 $f(x)=\displaystyle\int_x^{x^2}\Big(1+\frac1{2t}\Big)^t\sin\frac1{\sqrt t}\,dt$，求 $\displaystyle\lim_{n\to\infty}f(n)\sin\frac1n$。`, ans: R`$2\sqrt e$`, tags: ['变限积分', '洛必达', '归结原理'],
  meaning: R`<p>上下限都是 $x$ 的函数，求一个 $\infty\cdot0$ 型极限。</p>`, point: R`<p>$\sin\frac1n\sim\frac1n$；归结原理把 $n$ 换成 $x$；变限积分求导（上下限都要）。</p>`,
  think: R`<p>$f(n)\sin\frac1n\sim\frac{f(n)}{n}$，考虑 $\lim\limits_{x\to+\infty}\frac{f(x)}{x}$，是 $\frac\infty\infty$，洛必达，$f'(x)$ 用“上限代入乘上限导数减下限代入乘下限导数”。</p>`, first: R`<p>写出 $f'(x)$。</p>`,
  steps: [['转化', R`$\sin\frac1n\sim\frac1n$，原式 $=\lim\frac{f(n)}{n}$；由归结原理，只需求 $\lim\limits_{x\to+\infty}\frac{f(x)}{x}$。`], ['求导', R`$f'(x)=\Big(1+\frac1{2x^2}\Big)^{x^2}\sin\frac1x\cdot2x-\Big(1+\frac1{2x}\Big)^x\sin\frac1{\sqrt x}$。`], ['各项极限', R`$\big(1+\frac1{2x^2}\big)^{x^2}\to e^{1/2}$，$2x\sin\frac1x\to2$；$\big(1+\frac1{2x}\big)^x\to e^{1/2}$，$\sin\frac1{\sqrt x}\to0$。`], ['洛必达', R`$f(x)\to+\infty$（被积函数 $\sim\frac{\sqrt e}{\sqrt t}$），$\lim\frac{f(x)}{x}=\lim f'(x)=2\sqrt e$。`]],
  std: R`<p>解：因 $\sin\frac1n\sim\frac1n$，原式 $=\lim\limits_{n\to\infty}\frac{f(n)}{n}$。考虑 $\lim\limits_{x\to+\infty}\frac{f(x)}{x}$（$\frac\infty\infty$ 型），由洛必达法则，</p>
$$\lim_{x\to+\infty}\frac{f(x)}{x}=\lim_{x\to+\infty}\Big[2x\Big(1+\frac1{2x^2}\Big)^{x^2}\sin\frac1x-\Big(1+\frac1{2x}\Big)^x\sin\frac1{\sqrt x}\Big]=2\sqrt e-0=2\sqrt e.$$<p>由归结原理，原极限为 $2\sqrt e$。</p>`,
  trap: R`<p>数列不能直接洛必达，必须先换成连续变量 $x$。</p>`, related: ['I1'] });

/* ================= 3.2 重积分 ================= */
P({ id: 'G0', ch: '3.2', type: 'calc', lv: 1, src: '补充热身', title: R`交换次序：$\int_0^1dx\int_x^1e^{y^2}dy$`,
  q: R`计算 $\displaystyle\int_0^1dx\int_x^1e^{y^2}dy$。`, ans: R`$\frac{e-1}{2}$`, tags: ['交换次序', '画区域'], vis: 'region-g0',
  meaning: R`<p>内层对 $y$ 积 $e^{y^2}$，积不出来。</p>`, point: R`<p>交换积分次序：画区域 → 换方向穿线。</p>`,
  think: R`<p>$e^{y^2}$ 只能对 $x$ “积”（此时它是常数），所以换成先对 $x$ 积。区域：$0\le x\le1$，$x\le y\le1$，即三角形 $0\le x\le y\le1$。横着穿：$x$ 从 0 到 $y$。</p>`, first: R`<p>画出直线 $y=x$、$y=1$ 和 $y$ 轴围成的三角形。</p>`,
  steps: [['画区域', R`$D=\{0\le x\le1,\ x\le y\le1\}$：以 $(0,0),(0,1),(1,1)$ 为顶点的三角形。`], ['换序', R`横着穿：$y\in[0,1]$，$x$ 从 0 到 $y$。原式 $=\int_0^1dy\int_0^ye^{y^2}dx$。`], ['内层', R`$\int_0^ye^{y^2}dx=ye^{y^2}$。`], ['外层', R`$\int_0^1ye^{y^2}dy=\frac12e^{y^2}\Big|_0^1=\frac{e-1}2$。`]],
  std: R`<p>解：积分区域 $D=\{(x,y)\mid0\le x\le y\le1\}$，交换积分次序得</p>$$\int_0^1dx\int_x^1e^{y^2}dy=\int_0^1dy\int_0^ye^{y^2}dx=\int_0^1ye^{y^2}dy=\frac12(e-1).$$`,
  trap: R`<p>答卷上最好画出区域草图，阅卷老师会看。</p>`, related: ['G2', 'G3'] });

P({ id: 'G1', ch: '3.2', type: 'calc', lv: 1, src: '课件 3.2 例 9', title: R`$\iint_{x^2+y^2\le x+y}(x+y)\,dxdy$`,
  q: R`计算 $\displaystyle\iint_D(x+y)\,dxdy$，其中 $D:\ x^2+y^2\le x+y$。`, ans: R`$\frac\pi2$`, tags: ['极坐标', '平移', '对称性'], vis: 'region-g1',
  meaning: R`<p>区域是一个圆（配方后看出来）。</p>`, point: R`<p>配方找圆心；平移极坐标；奇函数在对称区间积分为 0。</p>`,
  think: R`<p>配方 $(x-\frac12)^2+(y-\frac12)^2\le\frac12$，圆心 $(\frac12,\frac12)$。以圆心为原点：$x=\frac12+r\cos\theta$，$y=\frac12+r\sin\theta$，$x+y=1+r(\cos\theta+\sin\theta)$，后面那部分对 θ 积一圈为 0。</p>`, first: R`<p>配方。</p>`,
  steps: [['配方', R`$(x-\frac12)^2+(y-\frac12)^2\le\frac12$，圆心 $(\frac12,\frac12)$，半径 $\frac1{\sqrt2}$。`], ['换元', R`$x=\frac12+r\cos\theta,\ y=\frac12+r\sin\theta$，$dxdy=r\,drd\theta$，$0\le r\le\frac1{\sqrt2}$，$0\le\theta\le2\pi$。`], ['积分', R`$\int_0^{2\pi}d\theta\int_0^{1/\sqrt2}[1+r(\cos\theta+\sin\theta)]r\,dr$。`], ['化简', R`含 $\cos\theta+\sin\theta$ 的部分对 θ 积一周为 0，剩 $\int_0^{2\pi}d\theta\int_0^{1/\sqrt2}r\,dr=2\pi\cdot\frac14=\frac\pi2$。`, '也就是“1 × 圆面积”。']],
  std: R`<p>解：$D:(x-\frac12)^2+(y-\frac12)^2\le\frac12$。令 $x=\frac12+r\cos\theta,y=\frac12+r\sin\theta$，则</p>$$\iint_D(x+y)dxdy=\int_0^{2\pi}d\theta\int_0^{\frac{1}{\sqrt2}}\big[1+r(\cos\theta+\sin\theta)\big]r\,dr=2\pi\cdot\frac14+0=\frac\pi2.$$`,
  trap: R`<p>平移极坐标的雅可比还是 $r$。</p>`, related: ['G5'] });

P({ id: 'G2', ch: '3.2', type: 'calc', lv: 1, src: '课件 3.2 练习 1', title: R`$\int_0^1dy\int_1^y(e^{-x^2}+e^x\sin x)dx$`,
  q: R`计算 $\displaystyle\int_0^1dy\int_1^y\big(e^{-x^2}+e^x\sin x\big)dx$。`, ans: R`$\frac12e^{-1}-\frac12e\sin1$`, tags: ['交换次序', '分部积分'], vis: 'region-g2',
  meaning: R`<p>内层对 $x$ 积 $e^{-x^2}$，积不出来，且积分下限 1 &gt; 上限 $y$，先调成正常方向。</p>`,
  point: R`<p>交换积分次序；分部积分 $\int xe^x\sin x\,dx$。</p>`,
  think: R`<p>①$\int_1^y=-\int_y^1$。②区域 $0\le y\le x\le1$。③换成先对 $y$：内层 $\int_0^x f(x)dy=xf(x)$，于是变成一元积分 $-\int_0^1xf(x)dx$，$xe^{-x^2}$ 能积了。</p>`,
  first: R`<p>把 $\int_1^y$ 改写成 $-\int_y^1$，再画区域。</p>`,
  steps: [['调方向', R`记 $f(x)=e^{-x^2}+e^x\sin x$，原式 $=-\int_0^1dy\int_y^1f(x)dx$。`], ['换序', R`区域 $0\le y\le x\le1$，换序：$-\int_0^1dx\int_0^xf(x)dy=-\int_0^1xf(x)dx$。`], ['第一部分', R`$\int_0^1xe^{-x^2}dx=-\frac12e^{-x^2}\Big|_0^1=\frac12(1-e^{-1})$。`], ['第二部分', R`$\int xe^x\sin x\,dx=\frac{x e^x(\sin x-\cos x)}{2}+\frac{e^x\cos x}{2}+C$，所以 $\int_0^1=\frac{e\sin1}{2}-\frac12$。`, R`先记 $\int e^x\sin x=\frac{e^x(\sin x-\cos x)}{2}$，再分部积分。`], ['合并', R`原式 $=-\Big[\frac12-\frac{e^{-1}}2+\frac{e\sin1}2-\frac12\Big]=\frac12e^{-1}-\frac12e\sin1$。`]],
  ladder: [[R`$\int_0^1dy\int_y^1e^{-x^2}dx=?$`, R`换序 $\int_0^1xe^{-x^2}dx=\frac{1-e^{-1}}{2}$`], [R`$\int_0^1xe^x\sin x\,dx=?$`, R`$\frac{e\sin1-1}{2}$`], [R`原题（注意 $\int_1^y$ 带负号）`, R`$-\frac{1-e^{-1}}{2}-\frac{e\sin1-1}{2}=\frac{e^{-1}-e\sin1}{2}$`]],
  std: R`<p>解：记 $f(x)=e^{-x^2}+e^x\sin x$，积分区域 $D=\{0\le y\le x\le1\}$，则</p>
$$\text{原式}=-\int_0^1dy\int_y^1f(x)dx=-\int_0^1dx\int_0^xf(x)dy=-\int_0^1xf(x)dx.$$
<p>而 $\int_0^1xe^{-x^2}dx=\frac12(1-e^{-1})$，$\int_0^1xe^x\sin x\,dx=\Big[\frac{xe^x(\sin x-\cos x)+e^x\cos x}{2}\Big]_0^1=\frac{e\sin1-1}{2}$，故</p>$$\text{原式}=\frac12e^{-1}-\frac12e\sin1.$$`,
  trap: R`<p>最容易丢掉开头的负号（因为原式下限 1 大于上限 $y$）。</p>`, related: ['G0', 'G3'] });

P({ id: 'G3', ch: '3.2', type: 'calc', lv: 2, src: '课件 3.2 练习 2', title: R`两块拼一块：$\sin\frac{\pi x}{2y}$`,
  q: R`计算 $I=\displaystyle\int_1^2dx\int_{\sqrt x}^x\sin\frac{\pi x}{2y}dy+\int_2^4dx\int_{\sqrt x}^2\sin\frac{\pi x}{2y}dy$。`, ans: R`$\frac{4(\pi+2)}{\pi^3}$`, tags: ['交换次序', '分部积分'], vis: 'region-g3',
  meaning: R`<p>两个累次积分加起来，内层对 $y$ 积 $\sin\frac{\pi x}{2y}$ 积不出来。</p>`, point: R`<p>画出两块区域合并成一块，换成先对 $x$ 积分。</p>`,
  think: R`<p>两块区域：$\sqrt x\le y\le x$（$1\le x\le2$）和 $\sqrt x\le y\le2$（$2\le x\le4$），合起来正好是 $1\le y\le2$，$y\le x\le y^2$。对 $x$ 积分时 $y$ 是常数，$\sin\frac{\pi x}{2y}$ 很好积。</p>`, first: R`<p>画 $y=\sqrt x$、$y=x$、$y=2$ 三条线。</p>`,
  steps: [['合并区域', R`$D=\{1\le y\le2,\ y\le x\le y^2\}$。`], ['换序', R`$I=\int_1^2dy\int_y^{y^2}\sin\frac{\pi x}{2y}dx$。`], ['内层', R`$\int_y^{y^2}\sin\frac{\pi x}{2y}dx=-\frac{2y}{\pi}\cos\frac{\pi x}{2y}\Big|_y^{y^2}=-\frac{2y}\pi\cos\frac{\pi y}{2}$。`, R`$x=y$ 时 $\cos\frac\pi2=0$。`], ['外层', R`$I=-\frac2\pi\int_1^2y\cos\frac{\pi y}2dy$，分部积分 $\int y\cos\frac{\pi y}2dy=\frac{2y}{\pi}\sin\frac{\pi y}2+\frac4{\pi^2}\cos\frac{\pi y}2$，代入得 $-\frac4{\pi^2}-\frac2\pi$。`], ['结果', R`$I=-\frac2\pi\Big(-\frac4{\pi^2}-\frac2\pi\Big)=\frac8{\pi^3}+\frac4{\pi^2}=\frac{4(\pi+2)}{\pi^3}\approx0.663$。`]],
  std: R`<p>解：两积分区域合并为 $D=\{(x,y)\mid1\le y\le2,\ y\le x\le y^2\}$，故</p>
$$I=\int_1^2dy\int_y^{y^2}\sin\frac{\pi x}{2y}dx=-\frac2\pi\int_1^2y\cos\frac{\pi y}{2}dy=-\frac2\pi\Big[\frac{2y}{\pi}\sin\frac{\pi y}{2}+\frac{4}{\pi^2}\cos\frac{\pi y}{2}\Big]_1^2=\frac{4(\pi+2)}{\pi^3}.$$`,
  trap: R`<p>课件上印的答案是 $\frac4{\pi^2}\big(1-\frac2\pi\big)\approx0.15$，按上面逐步计算（以及数值验证）应为 $\frac4{\pi^2}\big(1+\frac2\pi\big)=\frac{4(\pi+2)}{\pi^3}\approx0.663$，符号有误，以计算为准。</p>`, related: ['G2', 'G0'] });

P({ id: 'G4', ch: '3.2', type: 'calc', lv: 2, src: '课件 3.2 练习 3', title: R`$\iint_{x+y\le1}e^{\frac{y}{x+y}}dxdy$：换元`,
  q: R`计算 $\displaystyle\iint_De^{\frac{y}{x+y}}dxdy$，$D:\ x+y\le1,\ x\ge0,\ y\ge0$。`, ans: R`$\frac{e-1}2$`, tags: ['二重积分换元', '雅可比'], vis: 'region-g4',
  meaning: R`<p>指数上是 $\frac{y}{x+y}$，直接积不出来。</p>`, point: R`<p>二重积分换元 $dxdy=|J|dudv$。</p>`,
  think: R`<p>“$x+y$”作为整体出现 → 令 $u=x+y$；再令 $v=y$，指数变成 $\frac vu$。边界：$x\ge0\Leftrightarrow v\le u$，$y\ge0\Leftrightarrow v\ge0$，$x+y\le1\Leftrightarrow u\le1$。</p>`, first: R`<p>令 $u=x+y,v=y$，求出 $x=u-v,y=v$。</p>`,
  steps: [['换元', R`$x=u-v,\ y=v$，$J=\begin{vmatrix}1&-1\\0&1\end{vmatrix}=1$。`], ['新区域', R`$0\le v\le u\le1$。`], ['积分', R`$\int_0^1du\int_0^ue^{v/u}dv=\int_0^1u(e-1)du=\frac{e-1}2$。`, R`内层：$\int_0^ue^{v/u}dv=ue^{v/u}\big|_0^u=u(e-1)$。`]],
  std: R`<p>解：令 $u=x+y,\ v=y$，则 $x=u-v,y=v$，$\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|=1$，$D$ 变为 $D'=\{0\le v\le u\le1\}$。故</p>$$\iint_De^{\frac{y}{x+y}}dxdy=\int_0^1du\int_0^ue^{\frac vu}dv=\int_0^1(e-1)u\,du=\frac{e-1}{2}.$$`,
  trap: R`<p>原点处被积函数无定义但有界，不影响积分。</p>`, related: ['G1'] });

P({ id: 'G5', ch: '3.2', type: 'calc', lv: 2, src: '课件 3.2 练习 4', title: R`极坐标：$\iint\frac{dxdy}{(x^2+y^2)^2}$，$x^2+y^2\le2x,x\ge1$`,
  q: R`计算 $\displaystyle\iint_D\frac{dxdy}{(x^2+y^2)^2}$，$D:\ x^2+y^2\le2x,\ x\ge1$。`, ans: R`$\frac\pi8$`, tags: ['极坐标', '穿线'], vis: 'region-g5',
  meaning: R`<p>右半个小圆盘（被 $x=1$ 切下的部分）。</p>`, point: R`<p>极坐标；射线穿线定 $r$ 的上下限。</p>`,
  think: R`<p>被积函数是 $\frac1{r^4}$，极坐标很合适。射线从原点出发先碰直线 $x=1$（$r=\frac1{\cos\theta}$），再碰圆 $r=2\cos\theta$。θ 的范围由交点 $(1,\pm1)$ 决定：$\pm\frac\pi4$。</p>`, first: R`<p>写出圆 $r=2\cos\theta$、直线 $r=\sec\theta$，求交点角 $\pm\frac\pi4$。</p>`,
  steps: [['边界', R`圆：$r^2=2r\cos\theta\Rightarrow r=2\cos\theta$；直线 $x=1$：$r=\frac1{\cos\theta}$。交点 $(1,\pm1)$，$\theta=\pm\frac\pi4$。`], ['设积分', R`$I=\int_{-\pi/4}^{\pi/4}d\theta\int_{\sec\theta}^{2\cos\theta}\frac{1}{r^4}r\,dr$。`], ['内层', R`$\int r^{-3}dr=-\frac1{2r^2}$，代入得 $\frac{\cos^2\theta}{2}-\frac{1}{8\cos^2\theta}$。`], ['外层', R`$\int_{-\pi/4}^{\pi/4}\frac{\cos^2\theta}2d\theta=\frac\pi8+\frac14$；$\int_{-\pi/4}^{\pi/4}\frac{d\theta}{8\cos^2\theta}=\frac18\tan\theta\Big|_{-\pi/4}^{\pi/4}=\frac14$。`], ['结果', R`$I=\frac\pi8+\frac14-\frac14=\frac\pi8$。`]],
  std: R`<p>解：用极坐标，$D=\{(r,\theta)\mid-\frac\pi4\le\theta\le\frac\pi4,\ \sec\theta\le r\le2\cos\theta\}$。</p>
$$I=\int_{-\frac\pi4}^{\frac\pi4}d\theta\int_{\sec\theta}^{2\cos\theta}r^{-3}dr=\int_{-\frac\pi4}^{\frac\pi4}\Big(\frac{\cos^2\theta}{2}-\frac{1}{8\cos^2\theta}\Big)d\theta=\Big(\frac\pi8+\frac14\Big)-\frac14=\frac\pi8.$$`,
  trap: R`<p>别忘了 $dxdy=r\,drd\theta$ 里的 $r$：$\frac{1}{r^4}\cdot r=\frac1{r^3}$。</p>`, related: ['G1'] });

P({ id: 'G6', ch: '3.2', type: 'calc', lv: 2, src: '课件 3.2 例 12', title: R`柱坐标：锥面与抛物面之间`,
  q: R`计算 $\displaystyle\iiint_\Omega x^2\sqrt{x^2+y^2}\,dV$，$\Omega$ 由 $z=\sqrt{x^2+y^2}$ 与 $z=x^2+y^2$ 围成。`, ans: R`$\frac{\pi}{42}$`, tags: ['三重积分', '柱坐标'], vis: 'surf-paraboloid',
  meaning: R`<p>漏斗（锥）和碗（抛物面）之间的立体。</p>`, point: R`<p>柱坐标 $dV=r\,drd\theta dz$；求交线定投影区域。</p>`,
  think: R`<p>交线：$r=r^2\Rightarrow r=1$。在 $0\le r\le1$ 内 $r^2\le r$，所以抛物面在下、锥面在上。被积函数 $x^2\sqrt{x^2+y^2}=r^2\cos^2\theta\cdot r$。</p>`, first: R`<p>求交线 $r=1$，判断上下。</p>`,
  steps: [['范围', R`$0\le\theta\le2\pi$，$0\le r\le1$，$r^2\le z\le r$。`], ['写积分', R`$\int_0^{2\pi}\cos^2\theta\,d\theta\int_0^1r^3\cdot r\,dr\int_{r^2}^rdz$。`, R`$r^2\cos^2\theta\cdot r$ 再乘雅可比 $r$，共 $r^4$。`], ['计算', R`$\int_0^{2\pi}\cos^2\theta\,d\theta=\pi$；$\int_0^1r^4(r-r^2)dr=\frac16-\frac17=\frac1{42}$。`], ['结果', R`$\frac\pi{42}$。`]],
  std: R`<p>解：用柱坐标，$\Omega:\ 0\le\theta\le2\pi,\ 0\le r\le1,\ r^2\le z\le r$。</p>$$I=\int_0^{2\pi}\cos^2\theta\,d\theta\int_0^1r^4\,dr\int_{r^2}^{r}dz=\pi\int_0^1(r^5-r^6)dr=\pi\Big(\frac16-\frac17\Big)=\frac{\pi}{42}.$$`,
  trap: R`<p>先判断哪个曲面在上面。</p>`, related: ['G5'] });

/* ================= 3.3 曲线积分 ================= */
P({ id: 'K0', ch: '3.3', type: 'calc', lv: 1, src: '补充热身', title: R`单位圆上 $\oint(x+y)dx-(x-y)dy$`,
  q: R`计算 $\displaystyle\oint_L(x+y)dx-(x-y)dy$，$L$ 为逆时针单位圆 $x^2+y^2=1$。`, ans: R`$-2\pi$`, tags: ['格林公式', '参数化'],
  meaning: R`<p>闭曲线上的第二型曲线积分。</p>`, point: R`<p>格林公式（或直接参数化，两种都练）。</p>`,
  think: R`<p>闭曲线 + 逆时针 + 函数处处光滑 → 格林：$Q_x-P_y$ 是常数，乘面积即可。</p>`, first: R`<p>写出 $P=x+y$，$Q=-(x-y)=y-x$。</p>`,
  steps: [['P、Q', R`$P=x+y$，$Q=y-x$。`], ['算差', R`$\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=-1-1=-2$。`], ['格林', R`$\oint=\iint_D(-2)dxdy=-2\pi$。`], ['验证（参数化）', R`$x=\cos t,y=\sin t$：被积式 $=(\cos t+\sin t)(-\sin t)-(\cos t-\sin t)\cos t=-1$，$\int_0^{2\pi}(-1)dt=-2\pi$。`]],
  std: R`<p>解：$P=x+y,\ Q=y-x$，$Q_x-P_y=-2$。由格林公式，</p>$$\oint_L(x+y)dx-(x-y)dy=\iint_{x^2+y^2\le1}(-2)\,dxdy=-2\pi.$$`,
  trap: R`<p>$Q$ 带着前面的负号：$-(x-y)=y-x$。</p>`, related: ['K3', 'K4'] });

P({ id: 'K1', ch: '3.3', type: 'calc', lv: 1, src: '课件 3.3 练习 1', title: R`弧长：$y=\ln(1-x^2)$，$0\le x\le\frac12$`,
  q: R`求曲线 $y=\ln(1-x^2)$ 在 $0\le x\le\frac12$ 上的弧长。`, ans: R`$\ln3-\frac12$`, tags: ['弧长', '第一型曲线积分'],
  meaning: R`<p>求一段曲线的长度。</p>`, point: R`<p>弧长公式 $s=\int_a^b\sqrt{1+y'^2}dx$；凑完全平方。</p>`,
  think: R`<p>$y'=\frac{-2x}{1-x^2}$，$1+y'^2=\frac{(1-x^2)^2+4x^2}{(1-x^2)^2}=\frac{(1+x^2)^2}{(1-x^2)^2}$，根号正好开出来。</p>`, first: R`<p>算 $y'$ 和 $1+y'^2$。</p>`,
  steps: [['求导', R`$y'=\frac{-2x}{1-x^2}$。`], ['凑平方', R`$1+y'^2=\frac{1-2x^2+x^4+4x^2}{(1-x^2)^2}=\frac{(1+x^2)^2}{(1-x^2)^2}$。`], ['开根', R`$\sqrt{1+y'^2}=\frac{1+x^2}{1-x^2}=-1+\frac{2}{1-x^2}$。`, R`$\frac{1+x^2}{1-x^2}=\frac{2-(1-x^2)}{1-x^2}$。`], ['积分', R`$s=\int_0^{1/2}\Big(-1+\frac1{1-x}+\frac1{1+x}\Big)dx=-\frac12+\ln\frac{1+x}{1-x}\Big|_0^{1/2}=\ln3-\frac12$。`]],
  std: R`<p>解：$y'=-\dfrac{2x}{1-x^2}$，$\sqrt{1+y'^2}=\dfrac{1+x^2}{1-x^2}$，故</p>$$s=\int_0^{\frac12}\frac{1+x^2}{1-x^2}dx=\int_0^{\frac12}\Big(-1+\frac{2}{1-x^2}\Big)dx=\Big[-x+\ln\frac{1+x}{1-x}\Big]_0^{\frac12}=\ln3-\frac12.$$`,
  trap: R`<p>$\frac{2}{1-x^2}=\frac1{1-x}+\frac1{1+x}$。</p>`, related: ['K0'] });

P({ id: 'K2', ch: '3.3', type: 'calc', lv: 1, src: '课件 3.3 练习 3', title: R`与路径无关，求原函数`,
  q: R`求 $\displaystyle\int_{(0,0)}^{(x,y)}(2x\cos y-y^2\sin x)dx+(2y\cos x-x^2\sin y)dy$。`, ans: R`$y^2\cos x+x^2\cos y$`, tags: ['路径无关', '原函数', '全微分'],
  meaning: R`<p>只给了起点终点，没给路径——说明积分与路径无关。</p>`, point: R`<p>$Q_x=P_y$ ⇒ 路径无关；沿折线积分或凑全微分。</p>`,
  think: R`<p>先验证 $P_y=Q_x=-2x\sin y-2y\sin x$。然后沿折线 $(0,0)\to(x,0)\to(x,y)$：第一段 $y=0$，$P=2x$；第二段 $x$ 固定，积 $Q$。</p>`, first: R`<p>验证 $P_y=Q_x$。</p>`,
  steps: [['验证', R`$P_y=-2x\sin y-2y\sin x$，$Q_x=-2y\sin x-2x\sin y$，相等，全平面单连通，积分与路径无关。`], ['第一段', R`$(0,0)\to(x,0)$：$y=0,dy=0$，$\int_0^x2t\,dt=x^2$。`], ['第二段', R`$(x,0)\to(x,y)$：$dx=0$，$\int_0^y(2t\cos x-x^2\sin t)dt=y^2\cos x+x^2(\cos y-1)$。`], ['相加', R`$x^2+y^2\cos x+x^2\cos y-x^2=y^2\cos x+x^2\cos y$。`]],
  std: R`<p>解：$P=2x\cos y-y^2\sin x,\ Q=2y\cos x-x^2\sin y$，$\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}=-2x\sin y-2y\sin x$，积分与路径无关。取折线 $(0,0)\to(x,0)\to(x,y)$：</p>$$\int=\int_0^x2t\,dt+\int_0^y(2t\cos x-x^2\sin t)\,dt=x^2+y^2\cos x+x^2\cos y-x^2=y^2\cos x+x^2\cos y.$$`,
  trap: R`<p>凑法：$d(x^2\cos y)=2x\cos y\,dx-x^2\sin y\,dy$，$d(y^2\cos x)=2y\cos x\,dy-y^2\sin x\,dx$，加起来正好。</p>`, related: ['K3'] });

P({ id: 'K3', ch: '3.3', type: 'calc', lv: 1, src: '课件 3.3 练习 2', title: R`格林公式：顺时针要加负号`,
  q: R`计算 $\displaystyle\int_C(y+\sin x)dx+\cos y\,dy$，其中 $C$ 为从 $A(0,0)$ 沿 $y=x(\pi-x)$ 到 $B(\pi,0)$，再沿 $x$ 轴回到 $A$ 的闭曲线。`, ans: R`$\frac{\pi^3}{6}$`, tags: ['格林公式', '方向'], vis: 'green-k3',
  meaning: R`<p>闭曲线：上边是抛物线（从左到右），下边是 $x$ 轴（从右到左）。</p>`, point: R`<p>格林公式；判断方向（顺时针取负）。</p>`,
  think: R`<p>闭曲线 → 格林。$Q_x-P_y=0-1=-1$。沿抛物线从左往右走、再沿底边往左回来：区域在右手边 → 顺时针 → 加负号。</p>`, first: R`<p>画图，标箭头，判断顺/逆时针。</p>`,
  steps: [['方向', R`沿上边从左到右，区域在右侧，所以 $C$ 是顺时针（负向）。`], ['算差', R`$P=y+\sin x,\ Q=\cos y$，$Q_x-P_y=0-1=-1$。`], ['格林', R`$\oint_C=-\iint_D(-1)dxdy=\iint_Ddxdy$。`], ['面积', R`$\iint_Ddxdy=\int_0^\pi x(\pi-x)dx=\frac{\pi^3}2-\frac{\pi^3}{3}=\frac{\pi^3}{6}$。`]],
  std: R`<p>解：$C$ 为区域 $D=\{0\le x\le\pi,0\le y\le x(\pi-x)\}$ 的边界，取顺时针方向。$P=y+\sin x,Q=\cos y$，由格林公式，</p>$$\oint_C=-\iint_D\Big(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Big)dxdy=\iint_Ddxdy=\int_0^\pi x(\pi-x)dx=\frac{\pi^3}{6}.$$`,
  trap: R`<p>方向判错，答案就成了 $-\frac{\pi^3}6$。</p>`, related: ['K0', 'K4'] });

P({ id: 'K4', ch: '3.3', type: 'calc', lv: 3, src: '课件 3.3 例 5', title: R`挖洞法：$\oint\frac{xdy-ydx}{4x^2+y^2}$`,
  q: R`计算 $\displaystyle\oint_L\frac{x\,dy-y\,dx}{4x^2+y^2}$，$L$ 是以 $(1,0)$ 为圆心、$R$ 为半径的圆周（$R\ne1$），逆时针。`, ans: R`$R<1$ 时 $0$；$R>1$ 时 $\pi$`, tags: ['格林公式', '挖洞', '奇点'], vis: 'green-hole',
  meaning: R`<p>被积函数在原点无定义。原点在不在圆里，结果不同。</p>`, point: R`<p>格林公式；$Q_x=P_y$；挖小椭圆。</p>`,
  think: R`<p>先算 $Q_x$ 与 $P_y$，发现相等（除原点外）。原点在圈外（$R<1$）：直接格林 = 0。原点在圈内（$R>1$）：挖小椭圆 $4x^2+y^2=\eps^2$（和分母同形，上面分母变常数）。</p>`, first: R`<p>写 $P=\frac{-y}{4x^2+y^2},Q=\frac{x}{4x^2+y^2}$，算偏导。</p>`,
  steps: [['偏导', R`$Q_x=\frac{y^2-4x^2}{(4x^2+y^2)^2}=P_y$（$(x,y)\ne(0,0)$）。`], ['R<1', R`原点在圆外，$P,Q$ 在圆盘上光滑，格林公式：积分 $=\iint0=0$。`], ['R>1：挖洞', R`取 $\eps$ 很小，小椭圆 $L_\eps:4x^2+y^2=\eps^2$（逆时针）在 $L$ 内。在两曲线之间的区域用格林：$\oint_L-\oint_{L_\eps}=0$。`], ['算小椭圆', R`$x=\frac\eps2\cos t,y=\eps\sin t$：$xdy-ydx=\frac{\eps^2}{2}dt$，分母 $=\eps^2$，$\oint_{L_\eps}=\int_0^{2\pi}\frac12dt=\pi$。`]],
  std: R`<p>解：$P=\dfrac{-y}{4x^2+y^2},Q=\dfrac{x}{4x^2+y^2}$，当 $(x,y)\ne(0,0)$ 时 $\dfrac{\partial Q}{\partial x}=\dfrac{\partial P}{\partial y}=\dfrac{y^2-4x^2}{(4x^2+y^2)^2}$。</p>
<p>(1) $R<1$：原点不在 $L$ 所围区域内，由格林公式积分为 $0$。</p>
<p>(2) $R>1$：作小椭圆 $L_\eps:4x^2+y^2=\eps^2$（逆时针，含于 $L$ 内），在 $L$ 与 $L_\eps$ 所夹区域上用格林公式得 $\oint_L=\oint_{L_\eps}$。令 $x=\frac\eps2\cos t,y=\eps\sin t$，</p>$$\oint_{L_\eps}\frac{xdy-ydx}{4x^2+y^2}=\frac{1}{\eps^2}\int_0^{2\pi}\frac{\eps^2}{2}dt=\pi.$$`,
  trap: R`<p>挖的小曲线形状要和分母配合，选圆 $x^2+y^2=\eps^2$ 会很难算。</p>`, related: ['K3'] });

/* ================= 3.4 曲面积分 ================= */
P({ id: 'S1', ch: '3.4', type: 'calc', lv: 1, src: '课件 3.4 练习 1', title: R`上半球面 $\iint(x+y+z)dS$`,
  q: R`计算 $\displaystyle\iint_S(x+y+z)\,dS$，$S$ 为上半球面 $x^2+y^2+z^2=a^2,\ z\ge0$。`, ans: R`$\pi a^3$`, tags: ['第一型曲面积分', '对称性'], vis: 'surf-hemi',
  meaning: R`<p>第一型（对面积 $dS$）曲面积分。</p>`, point: R`<p>对称性去掉 $x,y$；$dS=\frac{a}{z}dxdy$。</p>`,
  think: R`<p>球面关于 $yOz$ 面对称，$x$ 是奇函数 → $\iint xdS=0$；同理 $y$。只剩 $\iint zdS$，投影到圆盘 $x^2+y^2\le a^2$，$dS=\frac az dxdy$，$z$ 正好约掉。</p>`, first: R`<p>写“由对称性 $\iint xdS=\iint ydS=0$”。</p>`,
  steps: [['对称', R`$S$ 关于 $x=0$、$y=0$ 平面对称，$\iint_SxdS=\iint_SydS=0$。`], ['dS', R`$z=\sqrt{a^2-x^2-y^2}$，$z_x=-\frac xz,z_y=-\frac yz$，$dS=\sqrt{1+\frac{x^2+y^2}{z^2}}dxdy=\frac az dxdy$。`], ['计算', R`$\iint_SzdS=\iint_{x^2+y^2\le a^2}z\cdot\frac az dxdy=a\cdot\pi a^2=\pi a^3$。`]],
  std: R`<p>解：由对称性 $\iint_SxdS=\iint_SydS=0$。$S$ 在 $xOy$ 面投影为 $D:x^2+y^2\le a^2$，$dS=\frac{a}{z}dxdy$，故</p>$$\iint_S(x+y+z)dS=\iint_Sz\,dS=\iint_Dz\cdot\frac az\,dxdy=a\cdot\pi a^2=\pi a^3.$$`,
  trap: R`<p>第一型曲面积分的对称性只看“被积函数奇偶 + 曲面对称”，不用管侧。</p>`, related: ['S2'] });

P({ id: 'S2', ch: '3.4', type: 'calc', lv: 1, src: '课件 3.4 练习 2', title: R`球面上 $\oiint\frac{xdydz+ydzdx+zdxdy}{r^3}$`,
  q: R`计算 $\displaystyle\oiint_S\frac{x\,dydz+y\,dzdx+z\,dxdy}{(x^2+y^2+z^2)^{3/2}}$，$S$ 为球面 $x^2+y^2+z^2=R^2$ 外侧。`, ans: R`$4\pi$`, tags: ['高斯公式', '先代入'],
  meaning: R`<p>封闭曲面、外侧，第二型曲面积分。</p>`, point: R`<p>在曲面上可以先把方程代入被积函数；高斯公式。</p>`,
  think: R`<p>原点没定义，不能直接高斯。但在球面上分母 $=R^3$ 是常数！先代入，被积函数变成 $\frac1{R^3}(xdydz+ydzdx+zdxdy)$，此时处处光滑，可以高斯。</p>`, first: R`<p>把分母换成 $R^3$。</p>`,
  steps: [['先代入', R`在 $S$ 上 $(x^2+y^2+z^2)^{3/2}=R^3$，原式 $=\frac1{R^3}\oiint_Sx\,dydz+y\,dzdx+z\,dxdy$。`], ['高斯', R`$=\frac1{R^3}\iiint_{\Omega}(1+1+1)dV=\frac{3}{R^3}\cdot\frac43\pi R^3$。`], ['结果', R`$4\pi$。`]],
  std: R`<p>解：在 $S$ 上 $x^2+y^2+z^2=R^2$，故</p>$$\text{原式}=\frac1{R^3}\oiint_Sx\,dydz+y\,dzdx+z\,dxdy=\frac1{R^3}\iiint_{x^2+y^2+z^2\le R^2}3\,dV=\frac{3}{R^3}\cdot\frac43\pi R^3=4\pi.$$`,
  trap: R`<p>不先代入直接高斯：散度在原点外为 0，会错得到 0。</p>`, related: ['S3', 'S1'] });

P({ id: 'S3', ch: '3.4', type: 'calc', lv: 2, src: '课件 3.4 练习 3', title: R`锥面：补顶盖用高斯`,
  q: R`计算 $\displaystyle\iint_\Sigma x^2dydz+y^2dzdx+z^2dxdy$，$\Sigma$ 为锥面 $x^2+y^2=z^2\ (0\le z\le h)$ 的外侧。`, ans: R`$-\frac{\pi h^4}{2}$`, tags: ['高斯公式', '补面'], vis: 'surf-cone',
  meaning: R`<p>锥面不封闭（顶上开口）。</p>`, point: R`<p>补面 + 高斯 + 对称性。</p>`,
  think: R`<p>补上顶盖 $\Sigma_1:z=h,x^2+y^2\le h^2$，取上侧，和锥面外侧一起构成封闭曲面外侧。高斯得散度 $2(x+y+z)$，$x,y$ 部分由对称性为 0。最后减去顶盖。</p>`, first: R`<p>写出补的面 $\Sigma_1$ 及其方向（上侧）。</p>`,
  steps: [['补面', R`$\Sigma_1:z=h\ (x^2+y^2\le h^2)$，取上侧。$\Sigma+\Sigma_1$ 封闭、外侧，围成锥体 $\Omega$。`], ['高斯', R`$\oiint=\iiint_\Omega2(x+y+z)dV=2\iiint_\Omega z\,dV$（对称性）。`], ['算体积分', R`用截面法：高 $z$ 处截面是半径 $z$ 的圆，$\iiint zdV=\int_0^hz\cdot\pi z^2dz=\frac{\pi h^4}{4}$，所以 $\oiint=\frac{\pi h^4}{2}$。`], ['顶盖', R`$\Sigma_1$ 上 $dz=0$，只有 $z^2dxdy$ 项：$\iint_{\Sigma_1}=h^2\cdot\pi h^2=\pi h^4$。`], ['相减', R`$\iint_\Sigma=\frac{\pi h^4}2-\pi h^4=-\frac{\pi h^4}{2}$。`]],
  std: R`<p>解：补 $\Sigma_1:z=h\ (x^2+y^2\le h^2)$，取上侧。由高斯公式及对称性，</p>$$\oiint_{\Sigma+\Sigma_1}=\iiint_\Omega2(x+y+z)dV=2\int_0^hz\cdot\pi z^2dz=\frac{\pi h^4}{2}.$$<p>又 $\iint_{\Sigma_1}x^2dydz+y^2dzdx+z^2dxdy=\iint_{x^2+y^2\le h^2}h^2dxdy=\pi h^4$，故</p>$$\iint_\Sigma=\frac{\pi h^4}{2}-\pi h^4=-\frac{\pi h^4}{2}.$$`,
  trap: R`<p>顶盖取上侧才能和锥面外侧组成“外侧”；平面 $z=h$ 上 $dydz=dzdx=0$。</p>`, related: ['S2'] });
})();
