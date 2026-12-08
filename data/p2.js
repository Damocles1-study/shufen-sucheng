/* 第二部分：微分学 */
(function () {
const R = SF.R, P = SF.P;

/* ================= 2.1 导数 ================= */
P({ id: 'P0', ch: '2.1', type: 'calc', lv: 1, src: '课件 2.1 例 4', title: R`三个函数的 n 阶导数（先拆再套）`,
  q: R`求下列函数的 $n$ 阶导数：(1) $y=\sin^6x+\cos^6x$；(2) $y=\sin ax\sin bx$；(3) $y=\dfrac{x^2+x+1}{x^2-5x+6}$。`,
  ans: R`(1) $\frac38\cdot4^n\cos(4x+\frac{n\pi}2)$；(2) $\frac12[(a-b)^n\cos((a-b)x+\frac{n\pi}2)-(a+b)^n\cos((a+b)x+\frac{n\pi}2)]$；(3) $(-1)^nn!\big[\frac{13}{(x-3)^{n+1}}-\frac{7}{(x-2)^{n+1}}\big]$`,
  tags: ['高阶导数', '降幂', '积化和差', '部分分式'],
  meaning: R`<p>直接一阶一阶求下去会越来越乱。题目想让你先把函数“变形成好求导的样子”。</p>`,
  point: R`<p>$(\cos ax)^{(n)}=a^n\cos(ax+\frac{n\pi}{2})$；$\big(\frac1{x-c}\big)^{(n)}=\frac{(-1)^nn!}{(x-c)^{n+1}}$；降幂、积化和差、部分分式。</p>`,
  think: R`<p>三角函数的乘积/高次幂 → 化成一次的 $\cos kx$ 之和；有理分式 → 拆成 $\frac{A}{x-c}$ 之和。拆完每一项都能直接套公式。</p>`,
  first: R`<p>(1) 先用 $a^3+b^3$ 公式；(2) 积化和差；(3) 先做多项式除法，再拆部分分式。</p>`,
  steps: [
    ['(1) 降幂', R`$\sin^6x+\cos^6x=(\sin^2x+\cos^2x)^3-3\sin^2x\cos^2x(\sin^2x+\cos^2x)=1-3\sin^2x\cos^2x$。`, '$a^3+b^3=(a+b)^3-3ab(a+b)$。'],
    ['(1) 继续', R`$3\sin^2x\cos^2x=\frac34\sin^22x=\frac38(1-\cos4x)$，所以 $y=\frac58+\frac38\cos4x$。`],
    ['(1) 求导', R`$y^{(n)}=\frac38\cdot4^n\cos\big(4x+\frac{n\pi}{2}\big)$。`],
    ['(2) 积化和差', R`$\sin ax\sin bx=\frac12[\cos(a-b)x-\cos(a+b)x]$，套公式即得。`],
    ['(3) 除法', R`$\frac{x^2+x+1}{x^2-5x+6}=1+\frac{6x-5}{(x-2)(x-3)}$。`],
    ['(3) 部分分式', R`设 $\frac{6x-5}{(x-2)(x-3)}=\frac{A}{x-2}+\frac{B}{x-3}$，令 $x=2$：$A=\frac{7}{-1}=-7$；令 $x=3$：$B=\frac{13}{1}=13$。`, '“遮住法”：求 A 就遮住 $(x-2)$，把 $x=2$ 代入剩下的部分。'],
    ['(3) 求导', R`$y^{(n)}=-7\cdot\frac{(-1)^nn!}{(x-2)^{n+1}}+13\cdot\frac{(-1)^nn!}{(x-3)^{n+1}}$（$n\ge1$）。`]
  ],
  std: R`<p>解：(1) $y=1-3\sin^2x\cos^2x=\frac58+\frac38\cos4x$，故 $y^{(n)}=\frac38\cdot4^n\cos\big(4x+\frac{n\pi}2\big)$。</p>
<p>(2) $y=\frac12[\cos(a-b)x-\cos(a+b)x]$，故 $y^{(n)}=\frac12\big[(a-b)^n\cos\big((a-b)x+\frac{n\pi}2\big)-(a+b)^n\cos\big((a+b)x+\frac{n\pi}2\big)\big]$。</p>
<p>(3) $y=1-\frac7{x-2}+\frac{13}{x-3}$，故 $y^{(n)}=(-1)^nn!\Big[\frac{13}{(x-3)^{n+1}}-\frac{7}{(x-2)^{n+1}}\Big]\ (n\ge1)$。</p>`,
  trap: R`<p>常数 1 和 $\frac58$ 求一次导就没了，$n\ge1$ 时不出现。</p>`, related: ['P3', 'P4'] });

P({ id: 'P1', ch: '2.1', type: 'calc', lv: 1, src: '课件 2.1 练习 2', title: R`分段函数在 0 处可导的条件`,
  q: R`设 $f(x)=\begin{cases}x^2\sin\frac{\pi}{x},&x<0,\\A,&x=0,\\ax^2+b,&x>0.\end{cases}$ 问 $A,a,b$ 满足什么条件时 $f$ 在 $x=0$ 处可导？`,
  ans: R`$A=b=0$，$a$ 任意，此时 $f'(0)=0$`, tags: ['导数定义', '分段函数', '左右导数'], vis: 'deriv-def',
  meaning: R`<p>三段拼起来的函数，问参数取什么值时在拼接点 0 处“光滑”。</p>`,
  point: R`<p>可导 ⇒ 连续；分段点用定义求左右导数。</p>`,
  think: R`<p>先用“连续”定参数（左极限 = 右极限 = 函数值），再用定义算左右导数，看相等的条件。</p>`,
  first: R`<p>算左极限 $\lim_{x\to0^-}x^2\sin\frac\pi x$。</p>`,
  steps: [
    ['连续', R`左极限：$|x^2\sin\frac\pi x|\le x^2\to0$；右极限：$b$；函数值：$A$。连续 ⇔ $A=b=0$。`],
    ['左导数', R`$f'_-(0)=\lim\limits_{h\to0^-}\frac{h^2\sin\frac\pi h-0}{h}=\lim h\sin\frac\pi h=0$。`, '有界函数 × 无穷小 = 无穷小。'],
    ['右导数', R`$f'_+(0)=\lim\limits_{h\to0^+}\frac{ah^2+0-0}{h}=\lim ah=0$。`],
    ['结论', R`左右导数都为 0，相等，所以 $A=b=0$、$a$ 任意时可导，$f'(0)=0$。`]
  ],
  std: R`<p>解：$f$ 在 $0$ 处可导必连续。$f(0^-)=\lim\limits_{x\to0^-}x^2\sin\frac\pi x=0$，$f(0^+)=b$，故需 $A=b=0$。此时</p>
$$f'_-(0)=\lim_{h\to0^-}h\sin\frac\pi h=0,\qquad f'_+(0)=\lim_{h\to0^+}\frac{ah^2}{h}=0,$$
<p>所以当 $A=b=0$、$a$ 为任意实数时 $f$ 在 $0$ 处可导，且 $f'(0)=0$。</p>`,
  trap: R`<p>不能先求 $x<0$ 时的导函数再令 $x\to0$（那个极限根本不存在）。</p>`, related: ['P2', 'P5'] });

P({ id: 'P2', ch: '2.1', type: 'calc', lv: 1, src: '课件 2.1 练习 1', title: R`$\frac1x-\frac1{e^x-1}$ 在 0 处的连续与可导`,
  q: R`设 $f(x)=\dfrac1x-\dfrac1{e^x-1}\ (x\ne0)$，$f(0)=\dfrac12$。讨论 $f$ 在 $x=0$ 处的连续性与可导性。`,
  ans: R`连续，可导，$f'(0)=-\frac1{12}$`, tags: ['导数定义', '泰勒'],
  meaning: R`<p>$x=0$ 处函数值是补定义的 $\frac12$，问这样补是否连续、是否可导。</p>`,
  point: R`<p>通分 + 泰勒展开；导数定义。</p>`,
  think: R`<p>通分：$f=\frac{e^x-1-x}{x(e^x-1)}$。展开到 $x^3$ 就能同时看出极限（常数项）和导数（一次项系数）。</p>`,
  first: R`<p>通分。</p>`,
  steps: [
    ['通分', R`$f(x)=\frac{e^x-1-x}{x(e^x-1)}$。`],
    ['连续', R`分子 $\sim\frac{x^2}2$，分母 $\sim x^2$，所以 $\lim\limits_{x\to0}f=\frac12=f(0)$，连续。`],
    ['导数定义', R`$f'(0)=\lim\limits_{x\to0}\frac{f(x)-\frac12}{x}=\lim\frac{2(e^x-1-x)-x(e^x-1)}{2x^2(e^x-1)}$。`],
    ['泰勒', R`分子：$2(\frac{x^2}2+\frac{x^3}6)-x(x+\frac{x^2}2)+o(x^3)=x^2+\frac{x^3}3-x^2-\frac{x^3}2+o(x^3)=-\frac{x^3}{6}+o(x^3)$；分母 $\sim2x^3$。`],
    ['结果', R`$f'(0)=\frac{-1/6}{2}=-\frac1{12}$。`]
  ],
  std: R`<p>解：$f(x)=\dfrac{e^x-1-x}{x(e^x-1)}$。由 $e^x=1+x+\frac{x^2}2+\frac{x^3}6+o(x^3)$，</p>
$$\lim_{x\to0}f(x)=\lim_{x\to0}\frac{\frac{x^2}{2}+o(x^2)}{x^2+o(x^2)}=\frac12=f(0),$$<p>故 $f$ 在 $0$ 处连续。又</p>
$$f'(0)=\lim_{x\to0}\frac{2(e^x-1-x)-x(e^x-1)}{2x^2(e^x-1)}=\lim_{x\to0}\frac{-\frac{x^3}{6}+o(x^3)}{2x^3+o(x^3)}=-\frac1{12},$$<p>故 $f$ 在 $0$ 处可导，$f'(0)=-\frac1{12}$。</p>`,
  trap: R`<p>泰勒展开要到 $x^3$，否则一次项系数会算错。</p>`, related: ['P1', 'L9'] });

P({ id: 'P3', ch: '2.1', type: 'calc', lv: 2, src: '课件 2.1 练习（高阶导）1', title: R`$\frac{\sin x}x$ 在 0 处的各阶导数`,
  q: R`设 $f(x)=\dfrac{\sin x}{x}\ (x\ne0)$，$f(0)=1$。求 $f^{(k)}(0)$。`, ans: R`$f^{(2n)}(0)=\frac{(-1)^n}{2n+1}$，奇数阶为 0`, tags: ['高阶导数', '泰勒系数'],
  meaning: R`<p>求在 0 处的每一阶导数值。</p>`, point: R`<p>$f^{(k)}(0)=k!\cdot a_k$（$a_k$ 是泰勒展开中 $x^k$ 的系数）。</p>`,
  think: R`<p>直接求导很乱。用 $\sin x$ 的展开式除以 $x$，得到 $f$ 的展开，对系数即可。</p>`, first: R`<p>写 $\sin x=\sum\frac{(-1)^nx^{2n+1}}{(2n+1)!}$。</p>`,
  steps: [['展开', R`$f(x)=\frac{\sin x}{x}=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n+1)!}$（$x=0$ 时为 1，也成立）。`], ['对系数', R`只有偶次项：$x^{2n}$ 系数 $a_{2n}=\frac{(-1)^n}{(2n+1)!}$。`], ['求导数', R`$f^{(2n)}(0)=(2n)!\cdot\frac{(-1)^n}{(2n+1)!}=\frac{(-1)^n}{2n+1}$；奇数阶为 0。`]],
  std: R`<p>解：$f(x)=\displaystyle\sum_{n=0}^\infty\frac{(-1)^n}{(2n+1)!}x^{2n},\ x\in\R$。由幂级数系数与导数的关系 $f^{(k)}(0)=k!a_k$，得</p>$$f^{(2n)}(0)=\frac{(-1)^n(2n)!}{(2n+1)!}=\frac{(-1)^n}{2n+1},\qquad f^{(2n+1)}(0)=0.$$`,
  trap: R`<p>$(2n+1)!=(2n+1)\cdot(2n)!$。</p>`, related: ['P0'] });

P({ id: 'P4', ch: '2.1', type: 'calc', lv: 2, src: '课件 2.1 练习（高阶导）2', title: R`$(x\sin\omega x)^{(2n)}$`,
  q: R`求 $(x\sin\omega x)^{(2n)}$。`, ans: R`$(-1)^n\big(\omega^{2n}x\sin\omega x-2n\omega^{2n-1}\cos\omega x\big)$`, tags: ['高阶导数', '莱布尼茨公式'],
  meaning: R`<p>乘积的高阶导数。</p>`, point: R`<p>莱布尼茨公式 $(uv)^{(m)}=\sum C_m^ku^{(k)}v^{(m-k)}$；$u=x$ 只有前两项非零。</p>`,
  think: R`<p>$x$ 求两次导就是 0，所以莱布尼茨公式只剩两项：$x\cdot(\sin\omega x)^{(2n)}+2n\cdot(\sin\omega x)^{(2n-1)}$。</p>`, first: R`<p>写出 $(\sin\omega x)^{(m)}=\omega^m\sin(\omega x+\frac{m\pi}2)$。</p>`,
  steps: [['莱布尼茨', R`$(x\sin\omega x)^{(2n)}=x(\sin\omega x)^{(2n)}+2n(\sin\omega x)^{(2n-1)}$。`], ['第一项', R`$(\sin\omega x)^{(2n)}=\omega^{2n}\sin(\omega x+n\pi)=(-1)^n\omega^{2n}\sin\omega x$。`], ['第二项', R`$(\sin\omega x)^{(2n-1)}=\omega^{2n-1}\sin(\omega x+n\pi-\frac\pi2)=(-1)^n\omega^{2n-1}\cdot(-\cos\omega x)$。`, R`$\sin(\theta-\frac\pi2)=-\cos\theta$。`], ['合并', R`$=(-1)^n\big(\omega^{2n}x\sin\omega x-2n\omega^{2n-1}\cos\omega x\big)$。`]],
  std: R`<p>解：由莱布尼茨公式，</p>$$(x\sin\omega x)^{(2n)}=x(\sin\omega x)^{(2n)}+2n(\sin\omega x)^{(2n-1)}=(-1)^n\big(\omega^{2n}x\sin\omega x-2n\omega^{2n-1}\cos\omega x\big).$$<p>（亦可用数学归纳法验证。）</p>`,
  trap: R`<p>课件要求“归纳法”时，先算 $n=1$：$(x\sin\omega x)''=2\omega\cos\omega x-\omega^2x\sin\omega x$，与公式吻合，再做归纳。</p>`, related: ['P0'] });

P({ id: 'P5', ch: '2.1', type: 'proof', lv: 3, src: '课件 2.1 练习（高阶导）3', title: R`$|\sin x|^3$：$f'''(0)$ 不存在`,
  q: R`设 $f(x)=|\sin x|^3,\ x\in(-1,1)$。(1) 证明 $f'''(0)$ 不存在；(2) $x=0$ 是不是 $f'''$ 的可去间断点？`, ans: R`(1) 左右三阶导为 $\mp6$，不存在；(2) 不是，是跳跃间断点`, tags: ['导数定义', '高阶导数', '间断点'],
  meaning: R`<p>绝对值让函数在 0 处“拼接”，问能求导到第几阶。</p>`, point: R`<p>分段写出后用定义求分段点处的导数。</p>`,
  think: R`<p>$x>0$ 时 $f=\sin^3x$，$x<0$ 时 $f=-\sin^3x$。$f'$、$f''$ 在 0 处还能拼上（都为 0），三阶就拼不上了。</p>`, first: R`<p>写成分段函数。</p>`,
  steps: [['分段', R`$f(x)=\sin^3x\ (x\ge0)$，$f(x)=-\sin^3x\ (x<0)$。`], ['一、二阶', R`$x>0$：$f'=3\sin^2x\cos x$，$f''=6\sin x\cos^2x-3\sin^3x$。由定义 $f'(0)=\lim\frac{\pm\sin^3h}{h}=0$，$f''(0)=\lim\frac{f'(h)}{h}=0$。$x<0$ 时各式加负号。`], ['三阶左右导数', R`$f'''_+(0)=\lim\limits_{h\to0^+}\frac{f''(h)}{h}=\lim\frac{6\sin h\cos^2h-3\sin^3h}{h}=6$；同理 $f'''_-(0)=-6$。不相等，$f'''(0)$ 不存在。`], ['(2)', R`$x>0$ 时 $f'''(x)=6\cos^3x-21\sin^2x\cos x\to6$，$x<0$ 时 $f'''\to-6$。左右极限存在但不等，是跳跃间断点，不是可去间断点。`]],
  std: R`<p>证：(1) $x>0$ 时 $f''(x)=6\sin x\cos^2x-3\sin^3x$，$x<0$ 时 $f''(x)=-(6\sin x\cos^2x-3\sin^3x)$，且 $f''(0)=0$。于是</p>$$f'''_\pm(0)=\lim_{h\to0^\pm}\frac{f''(h)}{h}=\pm6,$$<p>故 $f'''(0)$ 不存在。(2) $\lim\limits_{x\to0^\pm}f'''(x)=\pm6$，左右极限不相等，所以 $x=0$ 是 $f'''$ 的跳跃间断点，不是可去间断点。</p>`,
  trap: R`<p>类比课件例 1：$|x|^3$ 在 0 处 $f'''$ 不存在，原理相同。</p>`, related: ['P1'] });

P({ id: 'P6', ch: '2.1', type: 'proof', lv: 1, src: '课件 2.1 练习（偏导）1', title: R`$\frac{xy}{\sqrt{x^2+y^2}}$：连续、偏导有界，但不可微`,
  q: R`设 $f(x,y)=\dfrac{xy}{\sqrt{x^2+y^2}}\ ((x,y)\ne(0,0))$，$f(0,0)=0$。证明 $f$ 在 $(0,0)$ 连续，偏导数存在且有界，但在 $(0,0)$ 不可微。`, ans: R`$\frac{\Delta f-0}{\rho}$ 沿 $y=x$ 趋于 $\frac12\ne0$`, tags: ['可微', '偏导数', '多元连续'],
  meaning: R`<p>三件事：连续 ✓、偏导存在且有界 ✓、可微 ✗。这个例子说明“偏导存在 ⇏ 可微”。</p>`,
  point: R`<p>可微的定义：$\lim\frac{f(x,y)-f(0,0)-f_xx-f_yy}{\sqrt{x^2+y^2}}=0$。</p>`,
  think: R`<p>①连续用 $|xy|\le\frac{x^2+y^2}2$；②偏导用定义（在坐标轴上 $f\equiv0$）；其他点直接求导，再放缩；③可微：算那个极限，发现是 $\frac{xy}{x^2+y^2}$，它不存在。</p>`,
  first: R`<p>先算 $f_x(0,0)=\lim\frac{f(h,0)-0}{h}$。</p>`,
  steps: [
    ['连续', R`$|f|=\frac{|xy|}{\sqrt{x^2+y^2}}\le\frac{x^2+y^2}{2\sqrt{x^2+y^2}}=\frac{\sqrt{x^2+y^2}}2\to0=f(0,0)$。`],
    ['原点偏导', R`$f(h,0)=0$，所以 $f_x(0,0)=\lim\frac{0-0}{h}=0$；同理 $f_y(0,0)=0$。`],
    ['其他点偏导', R`$f_x=\frac{y\sqrt{x^2+y^2}-xy\cdot\frac{x}{\sqrt{x^2+y^2}}}{x^2+y^2}=\frac{y^3}{(x^2+y^2)^{3/2}}$，$|f_x|\le\frac{|y|^3}{|y|^3}=1$（$y\neq0$；$y=0$ 时为 0）。同理 $|f_y|\le1$。`],
    ['可微性', R`$\frac{f(x,y)-0-0\cdot x-0\cdot y}{\sqrt{x^2+y^2}}=\frac{xy}{x^2+y^2}$，沿 $y=x$ 趋于 $\frac12$，不是 0。所以不可微。`]
  ],
  std: R`<p>证：(1) $|f(x,y)|\le\frac12\sqrt{x^2+y^2}\to0$，故 $f$ 在 $(0,0)$ 连续。</p>
<p>(2) $f_x(0,0)=\lim\limits_{h\to0}\frac{f(h,0)-f(0,0)}{h}=0$，同理 $f_y(0,0)=0$。当 $(x,y)\ne(0,0)$ 时 $f_x=\dfrac{y^3}{(x^2+y^2)^{3/2}},\ f_y=\dfrac{x^3}{(x^2+y^2)^{3/2}}$，故 $|f_x|\le1,|f_y|\le1$。</p>
<p>(3) 记 $\rho=\sqrt{x^2+y^2}$，$\dfrac{f(x,y)-f(0,0)-f_x(0,0)x-f_y(0,0)y}{\rho}=\dfrac{xy}{x^2+y^2}$，沿 $y=x$ 趋于 $\frac12\neq0$，故 $f$ 在 $(0,0)$ 不可微。</p>`,
  trap: R`<p>原点处偏导要用定义，不能把一般点的偏导公式代 $(0,0)$（分母为 0）。</p>`, related: ['P7'] });

P({ id: 'P7', ch: '2.1', type: 'proof', lv: 2, src: '课件 2.1 练习（偏导）2', title: R`$\frac{x^2y^2}{(x^2+y^2)^{3/2}}$：连续但不可微`,
  q: R`设 $f(x,y)=\dfrac{x^2y^2}{(x^2+y^2)^{3/2}}\ ((x,y)\ne(0,0))$，$f(0,0)=0$。证明 $f$ 在 $(0,0)$ 连续但不可微。`, ans: R`$\frac{f}{\rho}$ 沿 $y=x$ 趋于 $\frac14$`, tags: ['可微', '多元连续'],
  meaning: R`<p>同 P6 套路。</p>`, point: R`<p>可微定义。</p>`, think: R`<p>连续：$x^2y^2\le\frac{(x^2+y^2)^2}{4}$。不可微：$\frac f\rho=\frac{x^2y^2}{(x^2+y^2)^2}$ 沿 $y=x$ 为 $\frac14$。</p>`, first: R`<p>写 $x^2y^2\le\frac{\rho^4}4$。</p>`,
  steps: [['连续', R`$|f|\le\frac{\rho^4/4}{\rho^3}=\frac\rho4\to0$。`], ['偏导', R`$f(x,0)=f(0,y)=0$，所以 $f_x(0,0)=f_y(0,0)=0$。`], ['不可微', R`$\frac{f-0}{\rho}=\frac{x^2y^2}{\rho^4}$，沿 $y=x$：$\frac{x^4}{4x^4}=\frac14\ne0$。`]],
  std: R`<p>证：记 $\rho=\sqrt{x^2+y^2}$。由 $x^2y^2\le\frac{\rho^4}{4}$ 得 $|f|\le\frac\rho4\to0$，故连续。又 $f_x(0,0)=f_y(0,0)=0$，而 $\dfrac{f(x,y)-f(0,0)}{\rho}=\dfrac{x^2y^2}{(x^2+y^2)^2}$ 沿 $y=x$ 趋于 $\frac14\ne0$，所以 $f$ 在 $(0,0)$ 不可微。</p>`,
  trap: R`<p>$\rho^4=(x^2+y^2)^2$，别漏平方。</p>`, related: ['P6'] });

P({ id: 'P8', ch: '2.1', type: 'calc', lv: 1, src: '课件 2.1 练习（复合）1', title: R`$u=x+ay,\ v=x-ay$，求 $z_{uv}$`,
  q: R`设 $z=f(x,y)$ 有二阶连续偏导数，$u=x+ay,\ v=x-ay\ (a\ne0)$，把 $z$ 看成 $u,v$ 的函数，证明 $\dfrac{\partial^2z}{\partial u\partial v}=\dfrac14f_{xx}-\dfrac1{4a^2}f_{yy}$。`, ans: R`$z_{uv}=\frac14f_{xx}-\frac1{4a^2}f_{yy}$`, tags: ['复合求导', '链式法则', '变量替换'],
  meaning: R`<p>换一套坐标 $u,v$，问二阶偏导之间的关系。</p>`, point: R`<p>链式法则；先把 $x,y$ 用 $u,v$ 表示。</p>`,
  think: R`<p>要对 $u,v$ 求导，所以要 $x,y$ 关于 $u,v$ 的表达式：相加相减得 $x=\frac{u+v}2,\ y=\frac{u-v}{2a}$。然后 $z_u=f_x x_u+f_y y_u$，再对 $v$ 求导。</p>`, first: R`<p>解出 $x=\frac{u+v}2$，$y=\frac{u-v}{2a}$。</p>`,
  steps: [['反解', R`$x=\frac{u+v}{2},\ y=\frac{u-v}{2a}$，所以 $x_u=x_v=\frac12$，$y_u=\frac1{2a}$，$y_v=-\frac1{2a}$。`], ['一阶', R`$z_u=f_x\cdot\frac12+f_y\cdot\frac1{2a}$。`], ['二阶', R`$z_{uv}=\frac12\big(f_{xx}\cdot\frac12+f_{xy}\cdot(-\frac1{2a})\big)+\frac1{2a}\big(f_{yx}\cdot\frac12+f_{yy}\cdot(-\frac1{2a})\big)$。`, '$f_x$ 仍是 $x,y$ 的函数，对 $v$ 求导要再链一次。'], ['化简', R`$f_{xy}=f_{yx}$ 两项抵消：$z_{uv}=\frac14f_{xx}-\frac1{4a^2}f_{yy}$。`]],
  std: R`<p>证：由 $u=x+ay,v=x-ay$ 得 $x=\frac{u+v}{2},\ y=\frac{u-v}{2a}$。于是</p>$$z_u=\frac12f_x+\frac1{2a}f_y,$$$$z_{uv}=\frac12\Big(\frac12f_{xx}-\frac1{2a}f_{xy}\Big)+\frac1{2a}\Big(\frac12f_{yx}-\frac1{2a}f_{yy}\Big)=\frac14f_{xx}-\frac1{4a^2}f_{yy},$$<p>其中用到 $f_{xy}=f_{yx}$（二阶偏导连续）。</p>`,
  trap: R`<p>要写出“二阶偏导连续 ⇒ 混合偏导相等”。</p>`, related: ['P9'] });

P({ id: 'P9', ch: '2.1', type: 'proof', lv: 3, src: '课件 2.1 练习（复合）2', title: R`$u=x-2\sqrt y,\ v=x+2\sqrt y$ 化简方程`,
  q: R`设 $z$ 有二阶连续偏导，$y>0$。作变换 $u=x-2\sqrt y,\ v=x+2\sqrt y$，证明方程 $z_{xx}-yz_{yy}=\frac12z_y$ 化为 $z_{uv}=0$。`, ans: R`$z_{xx}-yz_{yy}=4z_{uv}+\frac12z_y$`, tags: ['复合求导', '变量替换'],
  meaning: R`<p>把 $z$ 看成 $u,v$ 的函数，用 $z_u,z_v,z_{uu},\dots$ 表示 $z_{xx},z_{yy}$，代入方程。</p>`, point: R`<p>链式法则（这次直接用 $u,v$ 对 $x,y$ 的偏导）。</p>`,
  think: R`<p>$u_x=v_x=1$，$u_y=-\frac1{\sqrt y}$，$v_y=\frac1{\sqrt y}$。求 $z_{yy}$ 时注意 $\frac1{\sqrt y}$ 本身也要对 $y$ 求导（乘积求导）。</p>`, first: R`<p>列出 $u_x,v_x,u_y,v_y$。</p>`,
  steps: [['x 方向', R`$z_x=z_u+z_v$，$z_{xx}=z_{uu}+2z_{uv}+z_{vv}$。`], ['y 一阶', R`$z_y=-\frac{z_u}{\sqrt y}+\frac{z_v}{\sqrt y}=\frac{z_v-z_u}{\sqrt y}$。`], ['y 二阶', R`$z_{yy}=\frac1{\sqrt y}\Big[(z_{vu}-z_{uu})(-\tfrac1{\sqrt y})+(z_{vv}-z_{uv})\tfrac1{\sqrt y}\Big]-\frac{z_v-z_u}{2y^{3/2}}=\frac{z_{uu}-2z_{uv}+z_{vv}}{y}-\frac{z_v-z_u}{2y^{3/2}}$。`, R`乘积求导：$(z_v-z_u)\cdot y^{-1/2}$，两部分都要求导。`], ['代入', R`$z_{xx}-yz_{yy}=4z_{uv}+\frac{z_v-z_u}{2\sqrt y}=4z_{uv}+\frac12z_y$。`], ['结论', R`原方程变为 $4z_{uv}+\frac12z_y=\frac12z_y$，即 $z_{uv}=0$。`]],
  std: R`<p>证：$u_x=v_x=1,\ u_y=-\frac1{\sqrt y},\ v_y=\frac1{\sqrt y}$。则</p>
$$z_{xx}=z_{uu}+2z_{uv}+z_{vv},\qquad z_y=\frac{z_v-z_u}{\sqrt y},$$
$$z_{yy}=\frac{z_{uu}-2z_{uv}+z_{vv}}{y}-\frac{z_v-z_u}{2y^{3/2}}.$$
<p>所以 $z_{xx}-yz_{yy}=4z_{uv}+\dfrac{z_v-z_u}{2\sqrt y}=4z_{uv}+\dfrac12z_y$。代入原方程得 $z_{uv}=0$。</p>`,
  trap: R`<p>$z_{yy}$ 最容易漏掉 $(y^{-1/2})'=-\frac12y^{-3/2}$ 那一项。</p>`, related: ['P8'] });

/* ================= 2.2 中值定理 ================= */
P({ id: 'M0', ch: '2.2', type: 'proof', lv: 1, src: '补充热身', title: R`拉格朗日证不等式：$\frac{x}{1+x}<\ln(1+x)<x$`,
  q: R`证明：当 $x>0$ 时，$\dfrac{x}{1+x}<\ln(1+x)<x$。`, ans: R`对 $\ln(1+t)$ 在 $[0,x]$ 用拉格朗日`, tags: ['拉格朗日', '不等式'], vis: 'mvt',
  meaning: R`<p>把 $\ln(1+x)$ 夹在两个简单式子中间。</p>`, point: R`<p>拉格朗日中值定理 + 对 ξ 放缩。</p>`,
  think: R`<p>$\ln(1+x)=\ln(1+x)-\ln1$，是“函数值之差”→ 拉格朗日：$=\frac{1}{1+\xi}\cdot x$。$\xi\in(0,x)$，所以 $\frac1{1+\xi}$ 夹在 $\frac1{1+x}$ 和 1 之间。</p>`, first: R`<p>设 $f(t)=\ln(1+t)$，在 $[0,x]$ 上写拉格朗日。</p>`,
  steps: [['拉格朗日', R`$f(t)=\ln(1+t)$ 在 $[0,x]$ 满足条件，$\exists\xi\in(0,x)$：$\ln(1+x)-0=\frac{x}{1+\xi}$。`], ['放缩', R`$0<\xi<x$ ⇒ $1<1+\xi<1+x$ ⇒ $\frac{x}{1+x}<\frac{x}{1+\xi}<x$。`], ['结论', R`即 $\frac{x}{1+x}<\ln(1+x)<x$。`]],
  std: R`<p>证：令 $f(t)=\ln(1+t)$，它在 $[0,x]$ 上连续，在 $(0,x)$ 内可导。由拉格朗日中值定理，存在 $\xi\in(0,x)$ 使 $\ln(1+x)=\dfrac{x}{1+\xi}$。由 $0<\xi<x$ 得 $\dfrac{x}{1+x}<\dfrac{x}{1+\xi}<x$，即证。</p>`,
  trap: R`<p>严格不等号来自 $\xi$ 严格在区间内部。</p>`, related: ['L4', 'M1'] });

P({ id: 'M1', ch: '2.2', type: 'proof', lv: 1, src: '课件 2.2 练习（柯西）1', title: R`$f(2)-f(1)=\frac12\xi^2f'(\xi)$`,
  q: R`设 $f$ 在 $[1,2]$ 上连续，在 $(1,2)$ 内可导。证明存在 $\xi\in(1,2)$，使 $f(2)-f(1)=\dfrac12\xi^2f'(\xi)$。`, ans: R`对 $f$ 与 $g=\frac1x$ 用柯西中值定理`, tags: ['柯西中值', '构造'],
  meaning: R`<p>右边多了个 $\xi^2$，单用拉格朗日凑不出来。</p>`, point: R`<p>柯西中值定理：$\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\xi)}{g'(\xi)}$。</p>`,
  think: R`<p>把式子变成 $\frac{f(2)-f(1)}{?}=\frac{f'(\xi)}{\frac{2}{\xi^2}}$ 的样子：$\xi^2f'(\xi)=\frac{f'(\xi)}{1/\xi^2}$，而 $\frac1{\xi^2}$ 是 $-\frac1x$ 的导数 → 取 $g=\frac1x$。</p>`, first: R`<p>把 $\xi^2f'(\xi)$ 写成 $\frac{f'(\xi)}{1/\xi^2}$。</p>`,
  steps: [['选 g', R`$g(x)=\frac1x$，$g'(x)=-\frac1{x^2}\neq0$ 于 $(1,2)$。`], ['柯西', R`$\exists\xi\in(1,2)$：$\frac{f(2)-f(1)}{\frac12-1}=\frac{f'(\xi)}{-\frac1{\xi^2}}$。`], ['整理', R`左边分母 $-\frac12$，右边 $=-\xi^2f'(\xi)$，所以 $f(2)-f(1)=\frac12\xi^2f'(\xi)$。`]],
  std: R`<p>证：令 $g(x)=\frac1x$，则 $f,g$ 在 $[1,2]$ 上连续，在 $(1,2)$ 内可导，且 $g'(x)=-\frac1{x^2}\ne0$。由柯西中值定理，存在 $\xi\in(1,2)$ 使</p>$$\frac{f(2)-f(1)}{\frac12-1}=\frac{f'(\xi)}{-\frac1{\xi^2}},$$<p>即 $f(2)-f(1)=\frac12\xi^2f'(\xi)$。</p>`,
  trap: R`<p>柯西定理要写 $g'(x)\neq0$。</p>`, related: ['M2', 'M6'] });

P({ id: 'M2', ch: '2.2', type: 'proof', lv: 2, src: '课件 2.2 练习 1', title: R`$ae^b-be^a=(1-\xi)e^\xi(a-b)$`,
  q: R`设 $0<a<b$，证明存在 $\xi\in(a,b)$，使 $ae^b-be^a=(1-\xi)e^\xi(a-b)$。`, ans: R`对 $F=\frac{e^x}{x}$、$G=\frac1x$ 用柯西`, tags: ['柯西中值', '构造'],
  meaning: R`<p>左边 $a,b$ 搅在一起，要先“分离”。</p>`, point: R`<p>两边同除以 $ab$ 分离变量；柯西中值定理。</p>`,
  think: R`<p>①除以 $ab$：$\frac{e^b}{b}-\frac{e^a}{a}=(1-\xi)e^\xi\big(\frac1b-\frac1a\big)$。②左边是 $F(b)-F(a)$（$F=\frac{e^x}{x}$），右边括号是 $G(b)-G(a)$（$G=\frac1x$）。③柯西：比值 $=\frac{F'(\xi)}{G'(\xi)}$，检验它等于 $(1-\xi)e^\xi$。</p>`,
  first: R`<p>两边同除 $ab$。</p>`,
  steps: [['分离', R`原式 ⇔ $\frac{e^b}{b}-\frac{e^a}{a}=(1-\xi)e^\xi\Big(\frac1b-\frac1a\Big)$。`, R`$\frac{a-b}{ab}=\frac1b-\frac1a$。`], ['设函数', R`$F(x)=\frac{e^x}{x}$，$G(x)=\frac1x$，在 $[a,b]$ 上满足柯西条件，$G'=-\frac1{x^2}\ne0$。`], ['求导', R`$F'(x)=\frac{e^x(x-1)}{x^2}$，$\frac{F'(x)}{G'(x)}=\frac{e^x(x-1)/x^2}{-1/x^2}=(1-x)e^x$。`], ['柯西', R`$\exists\xi$：$\frac{F(b)-F(a)}{G(b)-G(a)}=(1-\xi)e^\xi$，乘回 $ab$ 即得。`]],
  ladder: [[R`用拉格朗日证明：$\exists\xi$，$e^b-e^a=e^\xi(b-a)$。`, R`对 $e^x$ 直接用拉格朗日。`], [R`用柯西证明：$\exists\xi$，$\frac{e^b-e^a}{b-a}\cdot$…试着把 $\frac{e^b}{b}-\frac{e^a}{a}$ 表示出来。`, R`$F=\frac{e^x}{x}$，$G=x$ 用拉格朗日得 $F'(\xi)(b-a)$。`], [R`原题：要出现 $\frac1b-\frac1a$，所以 G 取什么？`, R`$G=\frac1x$。`]],
  std: R`<p>证：原式等价于 $\dfrac{\frac{e^b}{b}-\frac{e^a}{a}}{\frac1b-\frac1a}=(1-\xi)e^\xi$。令 $F(x)=\dfrac{e^x}{x},\ G(x)=\dfrac1x$，则 $F,G$ 在 $[a,b]$ 上连续、$(a,b)$ 内可导，$G'(x)=-\frac1{x^2}\ne0$。由柯西中值定理，$\exists\xi\in(a,b)$，</p>$$\frac{F(b)-F(a)}{G(b)-G(a)}=\frac{F'(\xi)}{G'(\xi)}=\frac{e^\xi(\xi-1)/\xi^2}{-1/\xi^2}=(1-\xi)e^\xi,$$<p>两边乘以 $\frac1b-\frac1a=\frac{a-b}{ab}$ 再乘 $ab$，即得 $ae^b-be^a=(1-\xi)e^\xi(a-b)$。</p>`,
  trap: R`<p>也可对 $\varphi(t)=te^{1/t}$ 在 $[\frac1b,\frac1a]$ 上用拉格朗日，结果一样。</p>`, related: ['M1'] });

P({ id: 'M3', ch: '2.2', type: 'proof', lv: 1, src: '课件 2.2 例 2', title: R`$af(\xi)=(b-\xi)f'(\xi)$：积分还原造函数`,
  q: R`设 $f$ 在 $[a,b]$ 上连续，$(a,b)$ 内可导，$a>0$，$f(a)=0$。证明存在 $\xi\in(a,b)$，使 $f(\xi)=\dfrac{b-\xi}{a}f'(\xi)$。`, ans: R`$F(x)=(b-x)^af(x)$ 用罗尔`, tags: ['罗尔', '构造函数', '积分还原'],
  meaning: R`<p>只有一个 ξ，等号两边都含 ξ，经典“造函数 + 罗尔”。</p>`, point: R`<p>罗尔定理；积分还原法造辅助函数。</p>`,
  think: R`<p>把 ξ 换成 $x$：$af=(b-x)f'$ ⇒ $\frac{f'}{f}=\frac{a}{b-x}$ ⇒ 积分 $\ln f=-a\ln(b-x)+C$ ⇒ $(b-x)^af=C$。所以 $F=(b-x)^af(x)$，验证两端相等。</p>`,
  first: R`<p>在草稿纸上做“积分还原”，得到 $F$。</p>`,
  steps: [['造函数', R`$F(x)=(b-x)^af(x)$，在 $[a,b]$ 连续，$(a,b)$ 可导。`], ['端点', R`$F(a)=(b-a)^af(a)=0$，$F(b)=0\cdot f(b)=0$。`], ['罗尔', R`$\exists\xi\in(a,b)$：$F'(\xi)=0$。`], ['求导化简', R`$F'(x)=-a(b-x)^{a-1}f(x)+(b-x)^af'(x)=(b-x)^{a-1}[(b-x)f'(x)-af(x)]$。由 $(b-\xi)^{a-1}\ne0$ 得 $af(\xi)=(b-\xi)f'(\xi)$。`]],
  ladder: [[R`若要证 $f'(\xi)+f(\xi)=0$，造什么函数？`, R`$e^xf(x)$`], [R`若要证 $\xi f'(\xi)+2f(\xi)=0$？`, R`$\frac{f'}f=-\frac2x$ ⇒ $x^2f(x)$`], [R`原题 $(b-\xi)f'(\xi)-af(\xi)=0$？`, R`$\frac{f'}{f}=\frac{a}{b-x}$ ⇒ $(b-x)^af(x)$`]],
  std: R`<p>证：令 $F(x)=(b-x)^af(x)$，则 $F$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且 $F(a)=F(b)=0$。由罗尔定理，存在 $\xi\in(a,b)$ 使 $F'(\xi)=0$，即</p>$$(b-\xi)^{a-1}\big[(b-\xi)f'(\xi)-af(\xi)\big]=0.$$<p>因 $b-\xi>0$，故 $f(\xi)=\dfrac{b-\xi}{a}f'(\xi)$。</p>`,
  trap: R`<p>草稿上的“积分还原”不用写进答卷，答卷直接“令 $F(x)=\cdots$”。</p>`, related: ['M7', 'M4'] });

P({ id: 'M4', ch: '2.2', type: 'proof', lv: 1, src: '课件 2.2 练习 2（第一组）', title: R`$f(a)=f(b)=0$，$f'(a)f'(b)>0$ ⇒ 中间有零点`,
  q: R`设 $f$ 在 $[a,b]$ 上可导，$f(a)=f(b)=0$，$f'(a)f'(b)>0$。证明存在 $\xi\in(a,b)$ 使 $f(\xi)=0$。`, ans: R`导数定义 + 零点定理`, tags: ['零点定理', '导数定义', '保号性'],
  meaning: R`<p>两端都是 0，而且两端“斜率同号”，比如都往上走。那么从 $a$ 出发先上去，到 $b$ 时又是从下面上来的 → 中间穿过 0。</p>`,
  point: R`<p>导数定义 + 极限保号性 + 零点定理。</p>`,
  think: R`<p>不妨 $f'(a)>0,f'(b)>0$。$f'(a)=\lim\frac{f(x)}{x-a}>0$ ⇒ $a$ 右边附近 $f>0$；$f'(b)=\lim\frac{f(x)}{x-b}>0$，$x<b$ 时 $x-b<0$ ⇒ $b$ 左边附近 $f<0$。</p>`, first: R`<p>写“不妨设 $f'(a)>0,f'(b)>0$”。</p>`,
  steps: [['不妨设', R`$f'(a)>0,f'(b)>0$（都小于 0 时考虑 $-f$）。`], ['a 附近', R`$f'(a)=\lim\limits_{x\to a^+}\frac{f(x)-0}{x-a}>0$，由保号性存在 $x_1\in(a,b)$ 使 $f(x_1)>0$。`], ['b 附近', R`$f'(b)=\lim\limits_{x\to b^-}\frac{f(x)}{x-b}>0$，而 $x-b<0$，故存在 $x_2\in(x_1,b)$ 使 $f(x_2)<0$。`], ['零点定理', R`$f$ 在 $[x_1,x_2]$ 连续且两端异号，$\exists\xi\in(x_1,x_2)\subset(a,b)$：$f(\xi)=0$。`]],
  std: R`<p>证：不妨设 $f'(a)>0,f'(b)>0$。由 $f'(a)=\lim\limits_{x\to a^+}\dfrac{f(x)}{x-a}>0$ 及保号性，存在 $x_1\in(a,b)$ 使 $f(x_1)>0$；由 $f'(b)=\lim\limits_{x\to b^-}\dfrac{f(x)}{x-b}>0$，存在 $x_2\in(x_1,b)$ 使 $f(x_2)<0$。$f$ 在 $[x_1,x_2]$ 上连续，由零点定理，存在 $\xi\in(x_1,x_2)\subset(a,b)$ 使 $f(\xi)=0$。</p>`,
  trap: R`<p>$b$ 附近：$x-b<0$，分式 $>0$ 意味着 $f(x)<0$，符号别搞反。</p>`, related: ['M3'] });

P({ id: 'M5', ch: '2.2', type: 'proof', lv: 2, src: '课件 2.2 练习 2（第二组）', title: R`$|f''|\le M$，内部取最大 ⇒ $|f'(0)|+|f'(a)|\le Ma$`,
  q: R`设 $f$ 在 $[0,a]$ 上二阶可导，$|f''(x)|\le M$，且 $f$ 在 $(0,a)$ 内取得最大值。证明 $|f'(0)|+|f'(a)|\le Ma$。`, ans: R`对 $f'$ 在 $[0,c]$、$[c,a]$ 上用拉格朗日`, tags: ['拉格朗日', '费马'],
  meaning: R`<p>最大值点在内部，那里导数为 0。</p>`, point: R`<p>费马引理；对 $f'$ 用拉格朗日。</p>`,
  think: R`<p>设最大值点 $c$，$f'(c)=0$。$f'(0)=f'(0)-f'(c)$ 是 $f'$ 的差 → 拉格朗日 → $f''(\xi)\cdot c$。同理 $f'(a)$。</p>`, first: R`<p>写 $f'(c)=0$。</p>`,
  steps: [['费马', R`设 $f(c)$ 为最大值，$c\in(0,a)$，则 $f'(c)=0$。`], ['左段', R`$|f'(0)|=|f'(c)-f'(0)|=|f''(\xi_1)|c\le Mc$。`], ['右段', R`$|f'(a)|=|f'(a)-f'(c)|=|f''(\xi_2)|(a-c)\le M(a-c)$。`], ['相加', R`$|f'(0)|+|f'(a)|\le Mc+M(a-c)=Ma$。`]],
  std: R`<p>证：设 $f$ 在 $c\in(0,a)$ 处取最大值，由费马引理 $f'(c)=0$。对 $f'$ 分别在 $[0,c],[c,a]$ 上用拉格朗日中值定理：</p>$$|f'(0)|=|f'(c)-f'(0)|=|f''(\xi_1)|c\le Mc,\quad |f'(a)|=|f''(\xi_2)|(a-c)\le M(a-c),$$<p>相加得 $|f'(0)|+|f'(a)|\le Ma$。</p>`,
  trap: R`<p>是对 $f'$（不是 $f$）用拉格朗日。</p>`, related: ['T2'] });

P({ id: 'M6', ch: '2.2', type: 'proof', lv: 3, src: '课件 2.2 练习 2（第三组）', title: R`三个中值点：$g=x^2,\ x^4,\ \ln x$`,
  q: R`设 $0<a<b$，$f$ 在 $[a,b]$ 上连续、$(a,b)$ 内可导。证明存在 $x_1,x_2,x_3\in(a,b)$ 使 $$\frac{f'(x_1)}{2x_1}=(b^2+a^2)\frac{f'(x_2)}{4x_2^3}=\frac{\ln(b/a)}{b^2-a^2}x_3f'(x_3).$$`, ans: R`三者都等于 $\frac{f(b)-f(a)}{b^2-a^2}$`, tags: ['柯西中值'],
  meaning: R`<p>三个式子相等——找一个“共同的值”，分别证明每个都等于它。</p>`, point: R`<p>柯西中值定理三次，$g$ 分别取 $x^2,x^4,\ln x$。</p>`,
  think: R`<p>第一个 $\frac{f'}{2x}$ 是 $f$ 与 $x^2$ 的柯西比值，等于 $\frac{f(b)-f(a)}{b^2-a^2}$。另两个分母 $4x^3$、$\frac1x$ 分别对应 $x^4$、$\ln x$，再凑成同一个值。</p>`, first: R`<p>记 $K=\frac{f(b)-f(a)}{b^2-a^2}$。</p>`,
  steps: [['g=x²', R`$\frac{f(b)-f(a)}{b^2-a^2}=\frac{f'(x_1)}{2x_1}$。`], ['g=x⁴', R`$\frac{f(b)-f(a)}{b^4-a^4}=\frac{f'(x_2)}{4x_2^3}$，两边乘 $b^2+a^2$：$K=(b^2+a^2)\frac{f'(x_2)}{4x_2^3}$。`], ['g=ln x', R`$\frac{f(b)-f(a)}{\ln b-\ln a}=x_3f'(x_3)$，两边乘 $\frac{\ln(b/a)}{b^2-a^2}$：$K=\frac{\ln(b/a)}{b^2-a^2}x_3f'(x_3)$。`]],
  std: R`<p>证：分别取 $g(x)=x^2,\ x^4,\ \ln x$（在 $(a,b)$ 内 $g'\ne0$），由柯西中值定理，存在 $x_1,x_2,x_3\in(a,b)$ 使</p>$$\frac{f(b)-f(a)}{b^2-a^2}=\frac{f'(x_1)}{2x_1},\quad\frac{f(b)-f(a)}{b^4-a^4}=\frac{f'(x_2)}{4x_2^3},\quad\frac{f(b)-f(a)}{\ln b-\ln a}=x_3f'(x_3).$$<p>后两式分别乘以 $b^2+a^2$ 和 $\frac{\ln(b/a)}{b^2-a^2}$，三者都等于 $\frac{f(b)-f(a)}{b^2-a^2}$，即证。</p>`,
  trap: R`<p>$b^4-a^4=(b^2-a^2)(b^2+a^2)$。</p>`, related: ['M1'] });

P({ id: 'M7', ch: '2.2', type: 'proof', lv: 2, src: '课件 2.2 练习 1（第一组）', title: R`$0\le f\le\frac{x}{1+x^2}$ ⇒ $f'(\xi)=\frac{1-\xi^2}{(1+\xi^2)^2}$`,
  q: R`设 $f$ 在 $[0,+\infty)$ 上可导，且 $0\le f(x)\le\dfrac{x}{1+x^2}$。证明存在 $\xi>0$ 使 $f'(\xi)=\dfrac{1-\xi^2}{(1+\xi^2)^2}$。`, ans: R`$F=f-\frac{x}{1+x^2}$ 用广义罗尔`, tags: ['广义罗尔', '差函数', '两边夹'],
  meaning: R`<p>右边正是 $\big(\frac x{1+x^2}\big)'$。题目要你证明 $f$ 与 $\frac{x}{1+x^2}$ 在某点导数相同。</p>`,
  point: R`<p>差函数 + 广义罗尔定理（区间无穷，两端极限相等）。</p>`,
  think: R`<p>①$x=0$ 时夹出 $f(0)=0$；$x\to+\infty$ 时夹出 $f\to0$。②$F=f-\frac{x}{1+x^2}$ 两端都 → 0。③“从 0 出发、最后回到 0”⇒ 中间有导数为 0 的点。</p>`, first: R`<p>写 $0\le f(0)\le0$。</p>`,
  steps: [['端点信息', R`$x=0$：$0\le f(0)\le0$，$f(0)=0$；$x\to+\infty$：$\frac{x}{1+x^2}\to0$，两边夹 $f\to0$。`], ['差函数', R`$F(x)=f(x)-\frac{x}{1+x^2}$，$F(0)=0$，$\lim\limits_{x\to+\infty}F=0$。`], ['广义罗尔', R`若 $F\equiv0$，任取 $\xi$ 即可。否则存在 $x_0$ 使 $F(x_0)\neq0$，不妨 $F(x_0)<0$；取 $X>x_0$ 使 $x>X$ 时 $F(x)>\frac{F(x_0)}{2}$… 于是 $F$ 在 $[0,X]$ 上的最小值在内部取到，该点 $F'=0$。`, '直观：从 0 出发回到 0，中间有最低点。'], ['结论', R`$F'(\xi)=0$ ⇒ $f'(\xi)=\frac{1-\xi^2}{(1+\xi^2)^2}$。`]],
  std: R`<p>证：由 $0\le f(x)\le\frac{x}{1+x^2}$ 得 $f(0)=0$，$\lim\limits_{x\to+\infty}f(x)=0$。令 $F(x)=f(x)-\dfrac{x}{1+x^2}$，则 $F(0)=0=\lim\limits_{x\to+\infty}F(x)$。</p>
<p>若 $F\equiv0$，结论显然。否则 $\exists x_0>0$，$F(x_0)\ne0$，不妨 $F(x_0)<0$。由 $\lim\limits_{x\to+\infty}F=0$，$\exists X>x_0$ 使 $F(X)>F(x_0)$。$F$ 在 $[0,X]$ 上连续，最小值 $\le F(x_0)<\min\{F(0),F(X)\}$，故在内部某点 $\xi$ 取到，由费马引理 $F'(\xi)=0$，即</p>$$f'(\xi)=\Big(\frac{x}{1+x^2}\Big)'\Big|_{x=\xi}=\frac{1-\xi^2}{(1+\xi^2)^2}.$$`,
  trap: R`<p>直接说“由广义罗尔定理”在多数考试中可以，但最好能写出上面的理由。</p>`, related: ['M8', 'M3'] });

P({ id: 'M8', ch: '2.2', type: 'proof', lv: 3, src: '课件 2.2 练习 3（第二组）', title: R`$0\le f\le\ln\frac{2x+1}{x+\sqrt{1+x^2}}$`,
  q: R`设 $f$ 在 $[0,+\infty)$ 上可导，$0\le f(x)\le\ln\dfrac{2x+1}{x+\sqrt{1+x^2}}$。证明存在 $\xi>0$ 使 $f'(\xi)=\dfrac{2}{2\xi+1}-\dfrac1{\sqrt{1+\xi^2}}$。`, ans: R`与 M7 同法：$F=f-g$`, tags: ['广义罗尔', '差函数'],
  meaning: R`<p>M7 的翻版。$g(x)=\ln(2x+1)-\ln(x+\sqrt{1+x^2})$，右边就是 $g'(\xi)$。</p>`, point: R`<p>广义罗尔。</p>`,
  think: R`<p>检查端点：$g(0)=\ln1=0$；$x\to\infty$：$\frac{2x+1}{x+\sqrt{1+x^2}}\to\frac22=1$，$g\to0$。剩下同 M7。</p>`, first: R`<p>算 $g(0)$ 与 $g(+\infty)$。</p>`,
  steps: [['端点', R`$g(0)=0$，$\lim\limits_{x\to+\infty}g=\ln1=0$，两边夹得 $f(0)=0$，$f(+\infty)=0$。`], ['求导', R`$g'(x)=\frac{2}{2x+1}-\frac{1+\frac{x}{\sqrt{1+x^2}}}{x+\sqrt{1+x^2}}=\frac2{2x+1}-\frac1{\sqrt{1+x^2}}$。`], ['广义罗尔', R`$F=f-g$ 两端极限都是 0，存在 $\xi>0$ 使 $F'(\xi)=0$。`]],
  std: R`<p>证：记 $g(x)=\ln\frac{2x+1}{x+\sqrt{1+x^2}}$，则 $g(0)=0,\ \lim\limits_{x\to+\infty}g(x)=0$，由两边夹 $f(0)=0,\ \lim\limits_{x\to+\infty}f(x)=0$。令 $F=f-g$，同 M7 的论证（广义罗尔定理），存在 $\xi>0$ 使 $F'(\xi)=0$，而 $g'(x)=\frac2{2x+1}-\frac1{\sqrt{1+x^2}}$，即证。</p>`,
  trap: R`<p>$(\ln(x+\sqrt{1+x^2}))'=\frac1{\sqrt{1+x^2}}$，记住这个。</p>`, related: ['M7'] });

/* ================= 2.3 泰勒 ================= */
P({ id: 'T0', ch: '2.3', type: 'proof', lv: 2, src: '课件 2.3 例 5', title: R`$|f|\le1,\ |f''|\le2$ ⇒ $|f'|\le3$`,
  q: R`设 $f$ 在 $[0,1]$ 上二阶可导，$|f(x)|\le1$，$|f''(x)|\le2$。证明 $|f'(x)|\le3,\ x\in[0,1]$。`, ans: R`在 $x$ 处展开，代入 0 和 1 相减`, tags: ['泰勒', '估计导数'],
  meaning: R`<p>函数值不大、弯曲不厉害，那么斜率也不会太大。</p>`, point: R`<p>带拉格朗日余项的一阶泰勒公式；两式相减。</p>`,
  think: R`<p>要估计任意点 $x$ 的 $f'(x)$，就在 $x$ 处展开；已知信息在 0、1 两端（$|f|\le1$），代入 $t=0,1$ 得两式，相减消掉 $f(x)$。</p>`, first: R`<p>写出 $f(t)=f(x)+f'(x)(t-x)+\frac{f''(\xi)}2(t-x)^2$。</p>`,
  steps: [['展开', R`$f(0)=f(x)-f'(x)x+\frac{f''(\xi_1)}{2}x^2$，$f(1)=f(x)+f'(x)(1-x)+\frac{f''(\xi_2)}2(1-x)^2$。`], ['相减', R`$f(1)-f(0)=f'(x)+\frac12[f''(\xi_2)(1-x)^2-f''(\xi_1)x^2]$。`], ['取绝对值', R`$|f'(x)|\le|f(1)|+|f(0)|+\frac12\cdot2[(1-x)^2+x^2]\le2+(1-x)^2+x^2$。`], ['最后放缩', R`$x\in[0,1]$ 时 $(1-x)^2+x^2=1-2x(1-x)\le1$，所以 $|f'(x)|\le3$。`]],
  std: R`<p>证：任取 $x\in[0,1]$，由泰勒公式，</p>$$f(0)=f(x)-f'(x)x+\tfrac12f''(\xi_1)x^2,\qquad f(1)=f(x)+f'(x)(1-x)+\tfrac12f''(\xi_2)(1-x)^2,$$<p>两式相减得 $f'(x)=f(1)-f(0)-\frac12f''(\xi_2)(1-x)^2+\frac12f''(\xi_1)x^2$，故</p>$$|f'(x)|\le1+1+(1-x)^2+x^2\le3.$$`,
  trap: R`<p>$\xi_1\in(0,x)$，$\xi_2\in(x,1)$，两个 ξ 不同，要分开写。</p>`, related: ['T2', 'T1'] });

P({ id: 'T1', ch: '2.3', type: 'proof', lv: 2, src: '课件 2.3 练习 1', title: R`$f(0)=f(1)=0$，$\min f=-1$ ⇒ $\max f''\ge8$`,
  q: R`设 $f$ 在 $[0,1]$ 上二阶可导，$f(0)=f(1)=0$，$\min\limits_{[0,1]}f(x)=-1$。证明 $\max\limits_{[0,1]}f''(x)\ge8$。<br><span class="muted small">（课件原文印作“max f(x) = −1”，按课件例 3 应为最小值 −1。）</span>`, ans: R`在最小值点展开`, tags: ['泰勒', '最值点展开'], vis: 'taylor-max',
  meaning: R`<p>函数从 0 降到 −1 再回到 0，“碗”的弯曲程度至少是 8。</p>`, point: R`<p>在最小值点 $c$ 展开（$f'(c)=0$），分别代入 0 和 1。</p>`,
  think: R`<p>最小值点 $c$ 在内部（端点值是 0 &gt; −1），$f'(c)=0$。展开后一阶项消失，代入 0、1 得到 $f''(\xi_1)=\frac2{c^2}$、$f''(\xi_2)=\frac2{(1-c)^2}$。$c$ 与 $1-c$ 必有一个 $\le\frac12$。</p>`, first: R`<p>设最小值点 $c\in(0,1)$，写 $f'(c)=0$。</p>`,
  steps: [['最小值点', R`$f(c)=-1$，端点值 0，所以 $c\in(0,1)$，$f'(c)=0$。`], ['展开', R`$f(x)=-1+\frac{f''(\xi)}2(x-c)^2$。`], ['代入', R`$x=0$：$0=-1+\frac{f''(\xi_1)}2c^2$ ⇒ $f''(\xi_1)=\frac2{c^2}$；$x=1$：$f''(\xi_2)=\frac{2}{(1-c)^2}$。`], ['比较', R`若 $c\le\frac12$，$f''(\xi_1)=\frac2{c^2}\ge8$；若 $c>\frac12$，$f''(\xi_2)\ge8$。故 $\max f''\ge8$。`]],
  std: R`<p>证：设 $f(c)=-1$ 为最小值，因 $f(0)=f(1)=0$，故 $c\in(0,1)$，$f'(c)=0$。由泰勒公式，</p>$$0=f(0)=-1+\tfrac12f''(\xi_1)c^2,\qquad 0=f(1)=-1+\tfrac12f''(\xi_2)(1-c)^2,$$<p>得 $f''(\xi_1)=\frac2{c^2},\ f''(\xi_2)=\frac2{(1-c)^2}$。由于 $\min\{c,1-c\}\le\frac12$，二者中至少有一个 $\ge8$，故 $\max\limits_{[0,1]}f''\ge8$。</p>`,
  trap: R`<p>对照课件例 3（最大值 2 ⇒ $\min f''\le-16$），把符号对应好。</p>`, related: ['T0'] });

P({ id: 'T2', ch: '2.3', type: 'proof', lv: 2, src: '课件 2.3 练习 2', title: R`$f(0)=f(1)$，$|f''|\le M$ ⇒ $|f'|\le\frac M2$`,
  q: R`设 $f$ 在 $[0,1]$ 上二阶可导，$f(0)=f(1)$，$|f''(x)|\le M$。证明 $|f'(x)|\le\dfrac M2,\ x\in[0,1]$。`, ans: R`同 T0 两式相减`, tags: ['泰勒', '估计导数'],
  meaning: R`<p>T0 的变形：这次两端值相等，$f(1)-f(0)=0$。</p>`, point: R`<p>泰勒两式相减。</p>`,
  think: R`<p>完全照搬 T0：相减后 $f(1)-f(0)=0$，所以 $|f'(x)|\le\frac M2[(1-x)^2+x^2]\le\frac M2$。</p>`, first: R`<p>写出 T0 那两式。</p>`,
  steps: [['相减', R`$0=f(1)-f(0)=f'(x)+\frac12[f''(\xi_2)(1-x)^2-f''(\xi_1)x^2]$。`], ['放缩', R`$|f'(x)|\le\frac M2[(1-x)^2+x^2]\le\frac M2$。`]],
  std: R`<p>证：任取 $x\in[0,1]$，由泰勒公式</p>$$f(0)=f(x)-f'(x)x+\tfrac12f''(\xi_1)x^2,\quad f(1)=f(x)+f'(x)(1-x)+\tfrac12f''(\xi_2)(1-x)^2.$$<p>相减并利用 $f(0)=f(1)$ 得 $f'(x)=\frac12f''(\xi_1)x^2-\frac12f''(\xi_2)(1-x)^2$，故 $|f'(x)|\le\frac M2[x^2+(1-x)^2]\le\frac M2$。</p>`,
  trap: R`<p>$x^2+(1-x)^2\le1$ 要说明（$=1-2x(1-x)$）。</p>`, related: ['T0', 'M5'] });
})();
