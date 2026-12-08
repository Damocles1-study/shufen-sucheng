/* 第一部分：极限与连续 */
(function () {
const R = SF.R, P = SF.P;

/* ================= 1.1 求极限 ================= */
P({ id: 'L1', ch: '1.1', type: 'calc', lv: 1, src: '课件 1.1 练习 1', title: R`$1^\infty$ 型：三个 n 次根的平均再 n 次方`,
  q: R`设 $a,b,c>0$，求 $\displaystyle\lim_{n\to\infty}\Big(\frac{\sqrt[n]a+\sqrt[n]b+\sqrt[n]c}{3}\Big)^n$。`,
  ans: R`$\sqrt[3]{abc}$`, tags: ['1^∞', '取对数', '等价无穷小', '凑e'],
  meaning: R`<p>括号里是三个数的平均。$n$ 很大时 $\sqrt[n]a\to1$，所以括号 → 1；外面又是 $n$ 次方 → ∞。题目问：一个“快到 1 的数”被乘方无穷多次，最后是多少。</p>`,
  point: R`<p>$1^\infty$ 型极限；公式 $\lim u^v=e^{\lim v(u-1)}$；等价无穷小 $a^{t}-1\sim t\ln a$（$t\to0$）。</p>`,
  think: R`<p>①代入看型号：底 → $\frac{1+1+1}{3}=1$，指数 → ∞，是 $1^\infty$。②$1^\infty$ 的唯一钥匙就是“取对数 / 用 $e^{v(u-1)}$”。③于是只需算 $n\cdot(u-1)$，而 $u-1=\frac{(\sqrt[n]a-1)+(\sqrt[n]b-1)+(\sqrt[n]c-1)}{3}$，每一项都能用等价无穷小。</p>`,
  first: R`<p>在草稿纸上写下 $u=\frac{\sqrt[n]a+\sqrt[n]b+\sqrt[n]c}{3}$，$v=n$，先算 $v(u-1)$。</p>`,
  steps: [
    ['认型', R`$n\to\infty$ 时 $\sqrt[n]a=a^{1/n}\to a^0=1$，同理 $\sqrt[n]b,\sqrt[n]c\to1$，所以底数 → 1，指数 $n\to\infty$，是 $1^\infty$ 型。`],
    ['写成 e 的形式', R`$$\Big(\frac{\sqrt[n]a+\sqrt[n]b+\sqrt[n]c}{3}\Big)^n=e^{\,n\ln u},\quad u=\frac{\sqrt[n]a+\sqrt[n]b+\sqrt[n]c}{3}$$`, R`任何 $u^v$ 都等于 $e^{v\ln u}$，这是恒等式。`],
    ['把 ln 换成 u−1', R`因为 $u\to1$，有 $\ln u=\ln(1+(u-1))\sim u-1$，所以 $n\ln u$ 与 $n(u-1)$ 极限相同。`, R`等价无穷小 $\ln(1+t)\sim t$。`],
    ['拆开 u−1', R`$$n(u-1)=\frac13\Big[n(a^{1/n}-1)+n(b^{1/n}-1)+n(c^{1/n}-1)\Big]$$`, '把 3 个 1 分给 3 项，每项各减一个 1。'],
    ['每一项用等价无穷小', R`$a^{1/n}-1=e^{\frac{\ln a}{n}}-1\sim\frac{\ln a}{n}$，所以 $n(a^{1/n}-1)\to\ln a$。同理得 $\ln b,\ln c$。`, R`$e^t-1\sim t$，这里 $t=\frac{\ln a}{n}\to0$。`],
    ['算出结果', R`$$n(u-1)\to\frac{\ln a+\ln b+\ln c}{3}=\ln\sqrt[3]{abc}$$ 所以原式 $=e^{\ln\sqrt[3]{abc}}=\sqrt[3]{abc}$。`]
  ],
  ladder: [
    [R`热身：$\lim\limits_{n\to\infty}n(\sqrt[n]2-1)=?$`, R`$\sqrt[n]2-1=e^{\frac{\ln2}{n}}-1\sim\frac{\ln2}{n}$，所以答案 $\ln2$。`],
    [R`$\lim\limits_{n\to\infty}\Big(1+\frac{3}{n}\Big)^n=?$（用 $e^{v(u-1)}$）`, R`$v(u-1)=n\cdot\frac3n=3$，答案 $e^3$。`],
    [R`$\lim\limits_{n\to\infty}\Big(\frac{\sqrt[n]a+\sqrt[n]b}{2}\Big)^n=?$（课件例 1）`, R`$n(u-1)=\frac12[n(a^{1/n}-1)+n(b^{1/n}-1)]\to\frac{\ln a+\ln b}{2}$，答案 $\sqrt{ab}$。`],
    [R`原题：三个数的版本。`, R`照搬上一题，分母换成 3，答案 $\sqrt[3]{abc}$。`]
  ],
  std: R`<p>解：当 $n\to\infty$ 时 $\sqrt[n]a,\sqrt[n]b,\sqrt[n]c\to1$，原式为 $1^\infty$ 型。记 $u_n=\frac{\sqrt[n]a+\sqrt[n]b+\sqrt[n]c}{3}$，则</p>
$$\lim_{n\to\infty}n(u_n-1)=\frac13\lim_{n\to\infty}\Big[\frac{a^{1/n}-1}{1/n}+\frac{b^{1/n}-1}{1/n}+\frac{c^{1/n}-1}{1/n}\Big]=\frac{\ln a+\ln b+\ln c}{3}.$$
<p>由 $\ln u_n\sim u_n-1$，得 $\lim n\ln u_n=\ln\sqrt[3]{abc}$，故</p>
$$\text{原式}=\lim_{n\to\infty}e^{n\ln u_n}=e^{\ln\sqrt[3]{abc}}=\sqrt[3]{abc}.$$`,
  trap: R`<ul><li>不能直接写“括号 → 1，所以 $1^n=1$”，$1^\infty$ 是未定式。</li><li>$\frac{a^{1/n}-1}{1/n}\to\ln a$ 这一步要写出来，别跳。</li></ul>`,
  related: ['L2', 'L3'] });

P({ id: 'L2', ch: '1.1', type: 'calc', lv: 1, src: '课件 1.1 练习 2', title: R`$1^\infty$ 型：$(\cos\frac xn+\lambda\sin\frac xn)^n$`,
  q: R`求 $\displaystyle\lim_{n\to\infty}\Big(\cos\frac xn+\lambda\sin\frac xn\Big)^n$（$x\neq0$）。`,
  ans: R`$e^{\lambda x}$`, tags: ['1^∞', '等价无穷小'],
  meaning: R`<p>$x$ 是固定的数，$n\to\infty$。括号里 $\cos\frac xn\to1$、$\sin\frac xn\to0$，括号 → 1，外面 $n$ 次方。</p>`,
  point: R`<p>$1^\infty$ 型；$\cos t-1\sim-\frac{t^2}{2}$，$\sin t\sim t$。</p>`,
  think: R`<p>又是“底 → 1，指数 → ∞”。用 $e^{\lim n(u-1)}$，$u-1=(\cos\frac xn-1)+\lambda\sin\frac xn$，两项分别等价。</p>`,
  first: R`<p>写 $u-1=\big(\cos\frac xn-1\big)+\lambda\sin\frac xn$，分别乘 $n$ 求极限。</p>`,
  steps: [
    ['认型', R`$\cos\frac xn\to1,\ \sin\frac xn\to0$，底数 → 1，指数 $n\to\infty$：$1^\infty$ 型。`],
    ['转化', R`原式 $=e^{\lim n\ln u}$，且 $\ln u\sim u-1$，只需求 $\lim n(u-1)$。`],
    ['第一部分', R`$n\big(\cos\frac xn-1\big)\sim n\cdot\Big(-\frac{x^2}{2n^2}\Big)=-\frac{x^2}{2n}\to0$。`, R`$1-\cos t\sim\frac{t^2}{2}$。`],
    ['第二部分', R`$n\lambda\sin\frac xn\sim n\lambda\cdot\frac xn=\lambda x$。`, R`$\sin t\sim t$。`],
    ['合起来', R`$n(u-1)\to0+\lambda x=\lambda x$，原式 $=e^{\lambda x}$。`]
  ],
  std: R`<p>解：$n\to\infty$ 时底数 $\to1$，为 $1^\infty$ 型。记 $u_n=\cos\frac xn+\lambda\sin\frac xn$，则</p>
$$n(u_n-1)=n\Big(\cos\frac xn-1\Big)+\lambda n\sin\frac xn\to0+\lambda x=\lambda x,$$
<p>（因 $n(\cos\frac xn-1)\sim-\frac{x^2}{2n}\to0$，$n\sin\frac xn\to x$。）又 $\ln u_n\sim u_n-1$，故原式 $=e^{\lim n\ln u_n}=e^{\lambda x}$。</p>`,
  trap: R`<p>$\cos\frac xn-1$ 是二阶小量，乘 $n$ 后仍 → 0，不要算成 $-\frac{x^2}{2}$。</p>`, related: ['L1', 'L3'] });

P({ id: 'L3', ch: '1.1', type: 'calc', lv: 1, src: '课件 1.1 练习 3', title: R`$1^\infty$ 型：$(\cos\sqrt x)^{1/x}$`,
  q: R`求 $\displaystyle\lim_{x\to0^+}(\cos\sqrt x)^{\frac1x}$。`, ans: R`$e^{-\frac12}$`, tags: ['1^∞', '等价无穷小', '入门'],
  meaning: R`<p>$x$ 从右边靠近 0，$\cos\sqrt x\to1$，指数 $\frac1x\to+\infty$。</p>`,
  point: R`<p>$1^\infty$ 型；$1-\cos t\sim\frac{t^2}{2}$。这是最标准的入门题。</p>`,
  think: R`<p>底 → 1、指数 → ∞，取对数。$u-1=\cos\sqrt x-1\sim-\frac{(\sqrt x)^2}{2}=-\frac x2$，乘 $v=\frac1x$ 得 $-\frac12$。</p>`,
  first: R`<p>直接写 $\lim\frac{\cos\sqrt x-1}{x}$。</p>`,
  steps: [
    ['认型', R`$x\to0^+$ 时 $\cos\sqrt x\to1$，$\frac1x\to+\infty$，为 $1^\infty$ 型。`],
    ['取对数', R`原式 $=\lim e^{\frac{\ln\cos\sqrt x}{x}}$，只要求 $\lim\frac{\ln\cos\sqrt x}{x}$。`],
    ['等价替换', R`$\ln\cos\sqrt x=\ln(1+(\cos\sqrt x-1))\sim\cos\sqrt x-1\sim-\frac{(\sqrt x)^2}{2}=-\frac x2$。`],
    ['求值', R`$\frac{\ln\cos\sqrt x}{x}\to-\frac12$，原式 $=e^{-1/2}=\frac1{\sqrt e}$。`]
  ],
  ladder: [[R`$\lim\limits_{x\to0}(\cos x)^{1/x^2}$`, R`$\frac{\cos x-1}{x^2}\to-\frac12$，答案 $e^{-1/2}$。`], [R`原题 $\lim\limits_{x\to0^+}(\cos\sqrt x)^{1/x}$`, R`把上一题的 $x$ 换成 $\sqrt x$ 即可，答案相同 $e^{-1/2}$。`]],
  std: R`<p>解：原式为 $1^\infty$ 型。由于 $x\to0^+$ 时</p>
$$\frac{\ln\cos\sqrt x}{x}\sim\frac{\cos\sqrt x-1}{x}\sim\frac{-\frac12(\sqrt x)^2}{x}=-\frac12,$$
<p>故 $\displaystyle\lim_{x\to0^+}(\cos\sqrt x)^{\frac1x}=\lim_{x\to0^+}e^{\frac{\ln\cos\sqrt x}{x}}=e^{-\frac12}$。</p>`,
  trap: R`<p>$(\sqrt x)^2=x$，别写成 $x^2$。</p>`, related: ['L1', 'L2'] });

P({ id: 'L4', ch: '1.1', type: 'proof', lv: 2, src: '课件 1.1 练习 4', title: R`$(n+1)^k-n^k\to0$（$0<k<1$）`,
  q: R`设 $0<k<1$，证明 $\displaystyle\lim_{n\to\infty}\big[(n+1)^k-n^k\big]=0$。`, ans: R`极限为 0`, tags: ['拉格朗日', '两边夹', '∞−∞'],
  meaning: R`<p>两个都趋于 ∞ 的数相减（$\infty-\infty$），要证差趋于 0。直观：$k<1$ 时 $x^k$ 越往后越“平”，相邻两项差越来越小。</p>`,
  point: R`<p>拉格朗日中值定理（或泰勒/提公因式）+ 两边夹。</p>`,
  think: R`<p>“$f(n+1)-f(n)$”正好是拉格朗日的样子：$=f'(\xi)\cdot1$，$f(x)=x^k$，$f'(\xi)=k\xi^{k-1}$。因为 $k-1<0$，$\xi$ 越大它越小，夹到 0。</p>`,
  first: R`<p>令 $f(x)=x^k$，在 $[n,n+1]$ 上写拉格朗日。</p>`,
  steps: [
    ['设函数', R`令 $f(x)=x^k$，它在 $[n,n+1]$ 上连续、在 $(n,n+1)$ 内可导，$f'(x)=kx^{k-1}$。`],
    ['用拉格朗日', R`存在 $\xi_n\in(n,n+1)$，使 $(n+1)^k-n^k=f'(\xi_n)\cdot1=k\xi_n^{k-1}$。`],
    ['放缩', R`因 $k-1<0$，$x^{k-1}$ 单调递减，$\xi_n>n$，所以 $0<k\xi_n^{k-1}<kn^{k-1}=\frac{k}{n^{1-k}}$。`, '负指数：底越大，值越小。'],
    ['两边夹', R`$1-k>0$，$\frac{k}{n^{1-k}}\to0$，由两边夹 $(n+1)^k-n^k\to0$。`]
  ],
  std: R`<p>证：令 $f(x)=x^k$，则 $f$ 在 $[n,n+1]$ 上满足拉格朗日中值定理条件，存在 $\xi_n\in(n,n+1)$ 使</p>
$$(n+1)^k-n^k=k\xi_n^{k-1}.$$
<p>由 $0<k<1$ 知 $k-1<0$，故 $0<k\xi_n^{k-1}<kn^{k-1}=\dfrac{k}{n^{1-k}}\to0\ (n\to\infty)$。由两边夹准则，$\lim\limits_{n\to\infty}[(n+1)^k-n^k]=0$。</p>`,
  trap: R`<p>放缩方向：$\xi_n>n$ 且指数为负，所以 $\xi_n^{k-1}<n^{k-1}$，别写反。</p>`, related: ['M0'] });

P({ id: 'L5', ch: '1.1', type: 'calc', lv: 1, src: '课件 1.1 例 8（练习）', title: R`$\frac00$ 型：泰勒展开`,
  q: R`求 $\displaystyle\lim_{x\to0^+}\frac{e^x-1-x}{\sqrt{1-x}-\cos\sqrt x}$。`, ans: R`$-3$`, tags: ['0/0', '泰勒', '等价无穷小'],
  meaning: R`<p>分子分母都 → 0，问它们“谁趋于 0 更快、快多少倍”。</p>`,
  point: R`<p>泰勒展开：$e^x$、$\sqrt{1+x}$、$\cos x$ 的二阶展开。“上下同阶”原则。</p>`,
  think: R`<p>①分子 $e^x-1-x$：$e^x=1+x+\frac{x^2}2+\cdots$，所以分子 $\sim\frac{x^2}{2}$，是 2 阶。②分母也展开到 $x^2$：$\sqrt{1-x}=1-\frac x2-\frac{x^2}8$，$\cos\sqrt x=1-\frac x2+\frac{x^2}{24}$。③1 和 $\frac x2$ 都抵消，剩 $x^2$ 项。</p>`,
  first: R`<p>先展开分子，看是几阶（2 阶），再把分母展开到同样的阶。</p>`,
  steps: [
    ['分子展开', R`$e^x=1+x+\frac{x^2}{2}+o(x^2)$，所以 $e^x-1-x=\frac{x^2}{2}+o(x^2)$。`],
    ['分母第一项', R`$\sqrt{1+t}=1+\frac t2-\frac{t^2}{8}+o(t^2)$，令 $t=-x$：$\sqrt{1-x}=1-\frac x2-\frac{x^2}{8}+o(x^2)$。`],
    ['分母第二项', R`$\cos t=1-\frac{t^2}{2}+\frac{t^4}{24}+o(t^4)$，令 $t=\sqrt x$：$\cos\sqrt x=1-\frac x2+\frac{x^2}{24}+o(x^2)$。`, R`$(\sqrt x)^2=x$，$(\sqrt x)^4=x^2$。`],
    ['分母相减', R`$\sqrt{1-x}-\cos\sqrt x=-\frac{x^2}{8}-\frac{x^2}{24}+o(x^2)=-\frac{x^2}{6}+o(x^2)$。`, R`$\frac18+\frac1{24}=\frac{3+1}{24}=\frac16$。`],
    ['相除', R`$$\lim\frac{\frac{x^2}2+o(x^2)}{-\frac{x^2}6+o(x^2)}=\frac{1/2}{-1/6}=-3$$`]
  ],
  ladder: [[R`$\lim\limits_{x\to0}\frac{e^x-1-x}{x^2}$`, R`$\frac12$`], [R`$\lim\limits_{x\to0^+}\frac{\sqrt{1-x}-\cos\sqrt x}{x^2}$`, R`$-\frac16$`], [R`原题`, R`两个结果相除：$\frac{1/2}{-1/6}=-3$。`]],
  std: R`<p>解：当 $x\to0^+$ 时，</p>
$$e^x-1-x=\tfrac{x^2}{2}+o(x^2),$$
$$\sqrt{1-x}=1-\tfrac x2-\tfrac{x^2}{8}+o(x^2),\quad \cos\sqrt x=1-\tfrac x2+\tfrac{x^2}{24}+o(x^2),$$
<p>故 $\sqrt{1-x}-\cos\sqrt x=-\frac{x^2}{6}+o(x^2)$，从而</p>
$$\text{原式}=\lim_{x\to0^+}\frac{\frac{x^2}{2}+o(x^2)}{-\frac{x^2}{6}+o(x^2)}=-3.$$`,
  trap: R`<ul><li>分母只展开到一阶会得到 $0$，就错了。</li><li>注意 $\sqrt{1-x}$ 的二阶项是 $-\frac{(-x)^2}{8}=-\frac{x^2}8$（平方后是正的 $x^2$，前面系数负）。</li></ul>`, related: ['L9'] });

P({ id: 'L6', ch: '1.1', type: 'calc', lv: 1, src: '课件 1.1 例 9', title: R`和式极限：$\sum\frac1{n+k}$ 化积分`,
  q: R`求 $\displaystyle\lim_{n\to\infty}\Big(\frac1{n+1}+\frac1{n+2}+\cdots+\frac1{2n}\Big)$。`, ans: R`$\ln2$`, tags: ['和式', '定积分定义', '黎曼和'],
  vis: 'riemann',
  meaning: R`<p>$n$ 个分数相加，每个都很小，但个数很多。问总和趋于多少。</p>`,
  point: R`<p>定积分定义：$\lim\frac1n\sum_{k=1}^nf(\frac kn)=\int_0^1f(x)dx$。</p>`,
  think: R`<p>项数随 $n$ 变、每项里有 $n$ 和 $k$ → 想到积分。把 $\frac1{n+k}$ 里提出 $\frac1n$：$\frac1{n+k}=\frac1n\cdot\frac1{1+\frac kn}$，于是 $f(x)=\frac1{1+x}$。</p>`,
  first: R`<p>写成 $\sum_{k=1}^n\frac1{n+k}$，再提 $\frac1n$。</p>`,
  steps: [
    ['写成求和号', R`原式 $=\lim\sum_{k=1}^{n}\frac1{n+k}$。`],
    ['提出 1/n', R`$\frac1{n+k}=\frac1n\cdot\frac{1}{1+\frac kn}$，所以和 $=\frac1n\sum_{k=1}^n\frac1{1+\frac kn}$。`, '分子分母同除以 $n$。'],
    ['认出积分', R`这是 $f(x)=\frac1{1+x}$ 在 $[0,1]$ 上的黎曼和（$n$ 等分、取右端点）。`],
    ['计算', R`$$\lim=\int_0^1\frac{dx}{1+x}=\ln(1+x)\Big|_0^1=\ln2$$`]
  ],
  ladder: [[R`$\lim\frac1n\sum_{k=1}^n\frac kn=?$`, R`$\int_0^1x\,dx=\frac12$`], [R`$\lim\sum_{k=1}^n\frac{1}{n}\cdot\frac{1}{1+(k/n)^2}=?$`, R`$\int_0^1\frac{dx}{1+x^2}=\frac\pi4$`], [R`原题`, R`$\ln2$`]],
  std: R`<p>解：</p>$$\lim_{n\to\infty}\sum_{k=1}^n\frac1{n+k}=\lim_{n\to\infty}\frac1n\sum_{k=1}^n\frac{1}{1+\frac kn}=\int_0^1\frac{dx}{1+x}=\ln2.$$
<p>（这里用到 $f(x)=\frac1{1+x}$ 在 $[0,1]$ 上连续从而可积，和式为其 $n$ 等分的黎曼和。）</p>`,
  trap: R`<p>必须写一句“$f$ 在 $[0,1]$ 上可积，上式为其积分和”，否则步骤分会扣。</p>`, related: ['L7', 'L10'] });

P({ id: 'L7', ch: '1.1', type: 'calc', lv: 2, src: '课件 1.1 例 10', title: R`连乘开 n 次方：取对数化积分`,
  q: R`求 $\displaystyle\lim_{n\to\infty}\frac{\sqrt[n]{n(n+1)\cdots(2n-1)}}{n}$。`, ans: R`$\frac4e$`, tags: ['和式', '取对数', '定积分定义'],
  meaning: R`<p>$n$ 个数连乘，开 $n$ 次方（几何平均），再除以 $n$。</p>`,
  point: R`<p>取对数把连乘变求和；定积分定义；分部积分 $\int\ln(1+x)dx$。</p>`,
  think: R`<p>先把 $\frac1n$ 放进根号：$\sqrt[n]{\frac{n}{n}\cdot\frac{n+1}{n}\cdots\frac{2n-1}{n}}=\sqrt[n]{\prod_{k=0}^{n-1}(1+\frac kn)}$。取对数：$\frac1n\sum\ln(1+\frac kn)$ → $\int_0^1\ln(1+x)dx$。</p>`,
  first: R`<p>记原式为 $y_n$，写出 $\ln y_n$。</p>`,
  steps: [
    ['把 n 放进根号', R`$y_n=\sqrt[n]{\frac{n}{n}\cdot\frac{n+1}{n}\cdots\frac{2n-1}{n}}=\Big(\prod_{k=0}^{n-1}\big(1+\frac kn\big)\Big)^{1/n}$。`, R`分母 $n=\sqrt[n]{n^n}$，正好每个因子分一个 $n$。`],
    ['取对数', R`$\ln y_n=\frac1n\sum_{k=0}^{n-1}\ln\big(1+\frac kn\big)$。`],
    ['化积分', R`$\ln y_n\to\int_0^1\ln(1+x)dx$。`],
    ['算积分', R`分部积分：$\int_0^1\ln(1+x)dx=x\ln(1+x)\Big|_0^1-\int_0^1\frac{x}{1+x}dx=\ln2-(1-\ln2)=2\ln2-1$。`, R`$\frac x{1+x}=1-\frac1{1+x}$，积分为 $1-\ln2$。`],
    ['还原', R`$y_n\to e^{2\ln2-1}=\frac{4}{e}$。`]
  ],
  std: R`<p>解：记 $y_n=\dfrac{\sqrt[n]{n(n+1)\cdots(2n-1)}}{n}=\Big(\prod_{k=0}^{n-1}(1+\frac kn)\Big)^{\frac1n}$，则</p>
$$\ln y_n=\frac1n\sum_{k=0}^{n-1}\ln\Big(1+\frac kn\Big)\to\int_0^1\ln(1+x)\,dx=2\ln2-1,$$
<p>故 $\lim y_n=e^{2\ln2-1}=\dfrac4e$。</p>`,
  trap: R`<p>$k$ 从 0 到 $n-1$（取左端点）也一样是积分和，不影响结果。</p>`, related: ['L6'] });

P({ id: 'L8', ch: '1.1', type: 'calc', lv: 2, src: '课件 1.1 例 12', title: R`$\frac{5^nn!}{(2n)^n}\to0$：比值法`,
  q: R`求 $\displaystyle\lim_{n\to\infty}\frac{5^n\,n!}{(2n)^n}$。`, ans: R`$0$`, tags: ['比值', '阶乘', '级数通项'],
  meaning: R`<p>有阶乘、有 $n^n$，直接看不出谁大。</p>`, point: R`<p>相邻两项之比的极限 $<1$ ⇒ 数列 → 0（或：对应级数比值法收敛 ⇒ 通项 → 0）。重要极限 $(1+\frac1n)^n\to e$。</p>`,
  think: R`<p>阶乘最适合算比值 $\frac{a_{n+1}}{a_n}$，因为 $(n+1)!/n!=n+1$ 一下就约掉了。</p>`, first: R`<p>写 $\frac{a_{n+1}}{a_n}$ 并约分。</p>`,
  steps: [
    ['写比值', R`$$\frac{a_{n+1}}{a_n}=\frac{5^{n+1}(n+1)!}{(2n+2)^{n+1}}\cdot\frac{(2n)^n}{5^nn!}=\frac{5(n+1)(2n)^n}{(2n+2)^{n+1}}$$`],
    ['化简', R`$(2n+2)^{n+1}=2(n+1)\cdot(2n+2)^n$，所以比值 $=\frac52\Big(\frac{2n}{2n+2}\Big)^n=\frac52\cdot\frac{1}{(1+\frac1n)^n}$。`],
    ['求极限', R`$\frac{a_{n+1}}{a_n}\to\frac{5}{2e}$。因 $e\approx2.718$，$2e\approx5.44>5$，所以 $\frac5{2e}<1$。`],
    ['结论', R`由比值判别法，级数 $\sum a_n$ 收敛，故通项 $a_n\to0$。`]
  ],
  std: R`<p>解：记 $a_n=\frac{5^nn!}{(2n)^n}>0$，则</p>
$$\frac{a_{n+1}}{a_n}=\frac52\Big(\frac{n}{n+1}\Big)^n=\frac52\cdot\frac{1}{(1+\frac1n)^n}\to\frac{5}{2e}<1.$$
<p>由比值判别法，$\sum a_n$ 收敛，从而 $\lim\limits_{n\to\infty}a_n=0$。</p>`,
  trap: R`<p>要说明 $\frac5{2e}<1$（因为 $2e>5$）。</p>`, related: ['Q0'] });

P({ id: 'L9', ch: '1.1', type: 'calc', lv: 2, src: '课件 1.1 例 7', title: R`泰勒：分子是四阶小量`,
  q: R`求 $\displaystyle\lim_{x\to0}\frac{\frac{x^2}{2}+1-\sqrt{1+x^2}}{(\cos x-e^{x^2})\sin x^2}$。`, ans: R`$-\frac1{12}$`, tags: ['0/0', '泰勒'],
  meaning: R`<p>分子分母都 → 0。</p>`, point: R`<p>泰勒；分母用等价无穷小因式分开处理。</p>`,
  think: R`<p>分母是乘积：$\sin x^2\sim x^2$，$\cos x-e^{x^2}\sim-\frac32x^2$，分母 4 阶。分子把 $\sqrt{1+x^2}$ 展开到 $x^4$。</p>`, first: R`<p>先处理分母（乘积因子可以直接等价替换）。</p>`,
  steps: [
    ['分母', R`$\cos x=1-\frac{x^2}2+o(x^2)$，$e^{x^2}=1+x^2+o(x^2)$，相减 $=-\frac32x^2+o(x^2)$；$\sin x^2\sim x^2$。分母 $\sim-\frac32x^4$。`],
    ['分子', R`$\sqrt{1+t}=1+\frac t2-\frac{t^2}8+o(t^2)$，$t=x^2$：$\sqrt{1+x^2}=1+\frac{x^2}{2}-\frac{x^4}{8}+o(x^4)$。分子 $=\frac{x^4}{8}+o(x^4)$。`],
    ['相除', R`$\frac{x^4/8}{-3x^4/2}=-\frac1{12}$。`]
  ],
  std: R`<p>解：$x\to0$ 时 $\sin x^2\sim x^2$，$\cos x-e^{x^2}=-\frac32x^2+o(x^2)$，$\sqrt{1+x^2}=1+\frac{x^2}2-\frac{x^4}8+o(x^4)$，所以</p>
$$\text{原式}=\lim_{x\to0}\frac{\frac{x^4}{8}+o(x^4)}{-\frac32x^2\cdot x^2}=-\frac1{12}.$$`,
  trap: R`<p>分子是加减，不能直接用等价无穷小替换 $\sqrt{1+x^2}-1\sim\frac{x^2}2$（会得 0），必须泰勒到 4 阶。</p>`, related: ['L5'] });

P({ id: 'L10', ch: '1.1', type: 'calc', lv: 1, src: '课件 1.1 例 13', title: R`两边夹：$\frac1{n^2}+\cdots+\frac1{(2n)^2}$`,
  q: R`求 $\displaystyle\lim_{n\to\infty}\Big[\frac1{n^2}+\frac1{(n+1)^2}+\cdots+\frac1{(2n)^2}\Big]$。`, ans: R`$0$`, tags: ['两边夹', '和式'], vis: 'squeeze',
  meaning: R`<p>共 $n+1$ 项，每项都很小。</p>`, point: R`<p>两边夹：项数 × 最小项 ≤ 和 ≤ 项数 × 最大项。</p>`,
  think: R`<p>最大项是第一项 $\frac1{n^2}$，共 $n+1$ 项，上界 $\frac{n+1}{n^2}\to0$；下界 0。</p>`, first: R`<p>数项数：从 $n$ 到 $2n$ 共 $n+1$ 项。</p>`,
  steps: [['数项数', R`分母从 $n^2$ 到 $(2n)^2$，共 $2n-n+1=n+1$ 项。`], ['放缩', R`每项 $\le\frac1{n^2}$，所以 $0<\text{和}\le\frac{n+1}{n^2}$。`], ['夹', R`$\frac{n+1}{n^2}\to0$，由两边夹，极限为 0。`]],
  std: R`<p>解：$0<\displaystyle\sum_{k=n}^{2n}\frac1{k^2}\le(n+1)\cdot\frac1{n^2}\to0$，由两边夹准则，原极限为 $0$。</p>`,
  trap: R`<p>项数是 $n+1$ 不是 $n$（不影响结果但要写对）。</p>`, related: ['L6'] });

/* ================= 1.2 递推数列 ================= */
P({ id: 'R0', ch: '1.2', type: 'proof', lv: 1, src: '课件 1.2 例 1（补充热身）', title: R`$x_{n+1}=\sqrt{2x_n}$，单调有界`,
  q: R`设 $x_0=1$，$x_{n+1}=\sqrt{2x_n}$，证明 $\{x_n\}$ 收敛并求极限。`, ans: R`$2$`, tags: ['单调有界', '数学归纳', '模板'], vis: 'cobweb-sqrt2',
  meaning: R`<p>$1\to\sqrt2\to\sqrt{2\sqrt2}\to\cdots$，每项由上一项算出。问是否有极限、是多少。</p>`,
  point: R`<p>单调有界定理；数学归纳法。</p>`,
  think: R`<p>①猜极限：$A=\sqrt{2A}\Rightarrow A=2$（$A=0$ 舍去，因为数列 ≥1）。②蛛网图显示数列从 1 往 2 爬台阶：单调增、上界 2。③于是套模板：归纳证 $1\le x_n<2$，再证单调增。</p>`,
  first: R`<p>先在草稿上解 $A=\sqrt{2A}$ 得 $A=2$，确定“上界是 2”。</p>`,
  steps: [
    ['有界（归纳法）', R`$x_0=1<2$。设 $1\le x_k<2$，则 $x_{k+1}=\sqrt{2x_k}<\sqrt{4}=2$，且 $x_{k+1}\ge\sqrt2>1$。所以对一切 $n$，$1\le x_n<2$。`],
    ['单调', R`$\frac{x_{n+1}}{x_n}=\frac{\sqrt{2x_n}}{x_n}=\sqrt{\frac{2}{x_n}}>1$（因 $x_n<2$），故 $x_{n+1}>x_n$，单调增。`],
    ['收敛', R`单调增且有上界，由单调有界定理，$\lim x_n$ 存在，记为 $A$，且 $1\le A\le2$。`],
    ['求值', R`在 $x_{n+1}=\sqrt{2x_n}$ 两边令 $n\to\infty$：$A=\sqrt{2A}$，得 $A=0$ 或 $2$，因 $A\ge1$，$A=2$。`]
  ],
  std: R`<p>证：(1) 有界：$x_0=1$；若 $1\le x_k<2$，则 $x_{k+1}=\sqrt{2x_k}\in[\sqrt2,2)$。由归纳法，$1\le x_n<2$ 对一切 $n$ 成立。</p>
<p>(2) 单调：$\dfrac{x_{n+1}}{x_n}=\sqrt{\dfrac2{x_n}}>1$，故 $\{x_n\}$ 单调递增。</p>
<p>(3) 由单调有界定理，$\{x_n\}$ 收敛，设 $\lim x_n=A$，则 $A\ge1$。对递推式取极限得 $A=\sqrt{2A}$，解得 $A=2$。所以 $\lim\limits_{n\to\infty}x_n=2$。</p>`,
  trap: R`<p>必须先证存在再取极限，顺序不能反；解出 $A=0$ 时要说明为何舍去。</p>`, related: ['R1', 'R2'] });

P({ id: 'R1', ch: '1.2', type: 'proof', lv: 1, src: '课件 1.2 练习 1', title: R`$a_n=\sqrt{6+a_{n-1}}$`,
  q: R`设 $a_1=\sqrt6$，$a_n=\sqrt{6+a_{n-1}}$（$n\ge2$），证明 $\{a_n\}$ 收敛并求其极限。`, ans: R`$3$`, tags: ['单调有界', '数学归纳'], vis: 'cobweb-sqrt6',
  meaning: R`<p>$\sqrt6,\ \sqrt{6+\sqrt6},\ \sqrt{6+\sqrt{6+\sqrt6}},\dots$，根号一层层套下去。</p>`,
  point: R`<p>单调有界定理 + 数学归纳法 + 解不动点方程。</p>`,
  think: R`<p>猜极限 $A=\sqrt{6+A}\Rightarrow A^2-A-6=0\Rightarrow A=3$。$a_1=\sqrt6\approx2.45<3$，猜测单调增、上界 3。</p>`,
  first: R`<p>草稿：解 $A^2-A-6=0$，得 3。然后写“归纳证 $a_n<3$”。</p>`,
  steps: [
    ['有界', R`$a_1=\sqrt6<3$。设 $a_k<3$，则 $a_{k+1}=\sqrt{6+a_k}<\sqrt{9}=3$。故 $0<a_n<3$。`],
    ['单调', R`$a_{n+1}^2-a_n^2=(6+a_n)-a_n^2=(3-a_n)(2+a_n)>0$，又 $a_n>0$，所以 $a_{n+1}>a_n$。`, '把 $-a^2+a+6$ 因式分解成 $(3-a)(2+a)$。'],
    ['收敛', R`单调增有上界 ⇒ 收敛，设 $\lim a_n=A$，$A>0$。`],
    ['求值', R`$A=\sqrt{6+A}\Rightarrow A^2-A-6=0\Rightarrow A=3$ 或 $-2$，舍负得 $A=3$。`]
  ],
  ladder: [[R`$x_1=1,\ x_{n+1}=\sqrt{2+x_n}$ 的极限？`, R`$A^2-A-2=0$，$A=2$。`], [R`证明上题的 $x_n<2$。`, R`归纳：$x_{k+1}=\sqrt{2+x_k}<\sqrt4=2$。`], [R`原题`, R`同样套路，上界 3，极限 3。`]],
  std: R`<p>证：(1) $a_1=\sqrt6<3$；若 $a_k<3$，则 $a_{k+1}=\sqrt{6+a_k}<3$。由归纳法 $0<a_n<3$。</p>
<p>(2) $a_{n+1}^2-a_n^2=6+a_n-a_n^2=(3-a_n)(2+a_n)>0$，故 $a_{n+1}>a_n$，$\{a_n\}$ 单调递增。</p>
<p>(3) 由单调有界定理，$\{a_n\}$ 收敛。设 $\lim a_n=A$，则 $A>0$，对递推式取极限：$A=\sqrt{6+A}$，即 $A^2-A-6=0$，得 $A=3$（舍去 $-2$）。故 $\lim\limits_{n\to\infty}a_n=3$。</p>`,
  trap: R`<p>证单调时别忘了用到“$a_n<3$”这个界，这就是为什么先证有界。</p>`, related: ['R0', 'R2'] });

P({ id: 'R2', ch: '1.2', type: 'proof', lv: 2, src: '课件 1.2 练习 2', title: R`$x_{n+1}=\frac{1+2x_n}{1+x_n}$`,
  q: R`设 $x_1=1$，$x_{n+1}=\dfrac{1+2x_n}{1+x_n}$，证明 $\{x_n\}$ 收敛并求极限。`, ans: R`$\frac{1+\sqrt5}{2}$`, tags: ['单调有界', '递推'], vis: 'cobweb-frac',
  meaning: R`<p>$1\to\frac32\to\frac85\to\cdots$。</p>`, point: R`<p>单调有界；把分式改写成 $2-\frac1{1+x}$ 看单调性。</p>`,
  think: R`<p>$f(x)=\frac{1+2x}{1+x}=2-\frac{1}{1+x}$，是增函数且 $<2$。增函数迭代：只要 $x_2>x_1$，就一直增。上界直接是 2。</p>`,
  first: R`<p>把 $f$ 改写成 $2-\frac1{1+x}$。</p>`,
  steps: [
    ['改写', R`$x_{n+1}=2-\frac1{1+x_n}$。由 $x_1=1>0$ 归纳可知 $x_n>0$，故 $1\le x_n<2$。`],
    ['单调', R`$x_2=\frac32>x_1$。若 $x_{k+1}>x_k$，则 $\frac1{1+x_{k+1}}<\frac1{1+x_k}$，从而 $x_{k+2}>x_{k+1}$。故单调增。`, '$f$ 是增函数，会“保持大小顺序”。'],
    ['收敛', R`单调增有上界 2，收敛，设极限 $A\ge1$。`],
    ['求值', R`$A=\frac{1+2A}{1+A}\Rightarrow A+A^2=1+2A\Rightarrow A^2-A-1=0\Rightarrow A=\frac{1+\sqrt5}{2}$（舍负根）。`]
  ],
  std: R`<p>证：$x_{n+1}=2-\dfrac{1}{1+x_n}$。由 $x_1=1$ 归纳得 $1\le x_n<2$。</p>
<p>又 $x_2=\frac32>x_1$；若 $x_{k+1}>x_k$，则 $x_{k+2}-x_{k+1}=\dfrac1{1+x_k}-\dfrac1{1+x_{k+1}}>0$。由归纳法 $\{x_n\}$ 单调递增。</p>
<p>由单调有界定理，$\{x_n\}$ 收敛，设极限为 $A\ (\ge1)$。取极限得 $A=\frac{1+2A}{1+A}$，即 $A^2-A-1=0$，所以 $A=\frac{1+\sqrt5}{2}$。</p>`,
  trap: R`<p>负根 $\frac{1-\sqrt5}2<0$ 要说明舍去。</p>`, related: ['R1', 'R3'] });

P({ id: 'R3', ch: '1.2', type: 'proof', lv: 2, src: '课件 1.2 练习 3', title: R`$u_{n+1}=3+\frac4{u_n}$（摆动型，压缩）`,
  q: R`设 $u_1=3$，$u_{n+1}=3+\dfrac4{u_n}$，证明 $\{u_n\}$ 收敛并求极限。`, ans: R`$4$`, tags: ['压缩映像', '摆动数列'], vis: 'cobweb-34u',
  meaning: R`<p>$3\to\frac{13}{3}\approx4.33\to3.92\to4.02\to\cdots$，一会大于 4 一会小于 4。</p>`,
  point: R`<p>数列不单调 → 用“压缩”：证明到不动点的距离每次至少缩小固定比例。</p>`,
  think: R`<p>①猜极限 $A=3+\frac4A\Rightarrow A^2-3A-4=0\Rightarrow A=4$。②算几项发现左右摆，不单调，单调有界走不通。③直接看 $u_{n+1}-4=\frac4{u_n}-1=\frac{4-u_n}{u_n}$，只要 $u_n\ge3$，距离就缩小到 $\frac13$ 以下。</p>`,
  first: R`<p>写出 $u_{n+1}-4$ 并化简。</p>`,
  steps: [
    [R`先证 $u_n\ge3$`, R`$u_1=3$；若 $u_k>0$ 则 $u_{k+1}=3+\frac4{u_k}>3$。所以 $u_n\ge3$ 对一切 $n$。`],
    ['算距离', R`$$u_{n+1}-4=\frac4{u_n}-1=\frac{4-u_n}{u_n}$$`],
    ['压缩', R`$|u_{n+1}-4|=\frac{|u_n-4|}{u_n}\le\frac13|u_n-4|$。`, R`分母 $u_n\ge3$。`],
    ['反复使用', R`$|u_n-4|\le\frac13|u_{n-1}-4|\le\cdots\le\Big(\frac13\Big)^{n-1}|u_1-4|=\Big(\frac13\Big)^{n-1}\to0$。`],
    ['结论', R`所以 $\lim u_n=4$。`]
  ],
  std: R`<p>证：由归纳法易知 $u_n\ge3\ (n\ge1)$。于是</p>
$$|u_{n+1}-4|=\Big|\frac4{u_n}-1\Big|=\frac{|u_n-4|}{u_n}\le\frac13|u_n-4|,$$
<p>反复使用得 $0\le|u_n-4|\le\big(\frac13\big)^{n-1}|u_1-4|=\big(\frac13\big)^{n-1}\to0$，故 $\lim\limits_{n\to\infty}u_n=4$。</p>
<p>（也可用压缩映像：$f(u)=3+\frac4u$ 在 $[3,+\infty)$ 上 $|f'(u)|=\frac4{u^2}\le\frac49<1$。）</p>`,
  trap: R`<p>这个数列不单调！强行证单调会卡住。</p>`, related: ['R2', 'R4'] });

P({ id: 'R4', ch: '1.2', type: 'proof', lv: 3, src: '课件 1.2 练习 4', title: R`$c=e^{-c}$ 与迭代 $x_{n+1}=e^{-x_n}$`,
  q: R`证明：存在唯一的 $c\in(0,1)$ 使 $c=e^{-c}$；且对任意 $x_1\in(0,1)$，由 $x_{n+1}=e^{-x_n}$ 定义的数列收敛于 $c$。`, ans: R`$\lim x_n=c$`, tags: ['零点定理', '压缩映像', '拉格朗日'], vis: 'cobweb-exp',
  meaning: R`<p>两问：①方程 $x=e^{-x}$ 在 $(0,1)$ 里恰好一个根；②迭代数列收敛到这个根。</p>`,
  point: R`<p>零点定理 + 单调性证唯一；拉格朗日中值定理证压缩。</p>`,
  think: R`<p>①令 $g(x)=x-e^{-x}$，两端异号 → 有根；$g'>0$ → 唯一。②$f(x)=e^{-x}$，$|f'(x)|=e^{-x}$，在 $(0,1)$ 上 $<1$ 但上确界是 1，不够；所以先说明从第二项起 $x_n\in[\frac1e,1)$，在这里 $|f'|\le e^{-1/e}<1$。</p>`,
  first: R`<p>写 $g(0)=-1<0$，$g(1)=1-\frac1e>0$。</p>`,
  steps: [
    ['存在', R`$g(x)=x-e^{-x}$ 在 $[0,1]$ 连续，$g(0)=-1<0$，$g(1)=1-e^{-1}>0$，由零点定理存在 $c\in(0,1)$ 使 $g(c)=0$。`],
    ['唯一', R`$g'(x)=1+e^{-x}>0$，$g$ 严格增，零点唯一。`],
    ['数列范围', R`$x_1\in(0,1)$ ⇒ $x_2=e^{-x_1}\in(e^{-1},1)$；归纳可得 $n\ge2$ 时 $x_n\in(e^{-1},1)$。又 $c=e^{-c}\in(e^{-1},1)$。`],
    ['压缩', R`由拉格朗日，$|x_{n+1}-c|=|e^{-x_n}-e^{-c}|=e^{-\xi_n}|x_n-c|$，$\xi_n$ 介于 $x_n,c$ 之间，$\xi_n>e^{-1}$，所以 $e^{-\xi_n}<r:=e^{-1/e}<1$。`],
    ['收敛', R`$|x_{n}-c|\le r^{n-2}|x_2-c|\to0$，故 $x_n\to c$。`]
  ],
  std: R`<p>证：(1) 令 $g(x)=x-e^{-x}$，$g(0)=-1<0$，$g(1)=1-e^{-1}>0$，由零点定理知存在 $c\in(0,1)$ 使 $c=e^{-c}$；又 $g'(x)=1+e^{-x}>0$，故 $c$ 唯一。</p>
<p>(2) 由 $x_1\in(0,1)$ 归纳得 $x_n\in(e^{-1},1)\ (n\ge2)$，且 $c\in(e^{-1},1)$。由拉格朗日中值定理，</p>
$$|x_{n+1}-c|=|e^{-x_n}-e^{-c}|=e^{-\xi_n}|x_n-c|\le r|x_n-c|,\quad r=e^{-1/e}<1,$$
<p>于是 $|x_n-c|\le r^{n-2}|x_2-c|\to0$，即 $\lim x_n=c$。</p>`,
  trap: R`<p>直接说“$|f'|<1$ 所以压缩”不严谨，要找到一个固定的 $r<1$。</p>`, related: ['R3'] });

/* ================= 1.3 二重极限 ================= */
P({ id: 'D0', ch: '1.3', type: 'proof', lv: 1, src: '补充热身', title: R`$\frac{x^2y}{x^2+y^2}\to0$`,
  q: R`证明 $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}=0$。`, ans: R`$0$`, tags: ['放缩', '两边夹', '入门'], vis: 'surf-x2y2',
  meaning: R`<p>$(x,y)$ 从任何方向走向原点，函数值都 → 0。</p>`, point: R`<p>放缩 $\frac{x^2}{x^2+y^2}\le1$；两边夹。</p>`,
  think: R`<p>分子 3 次 &gt; 分母 2 次，猜极限 0。把分子拆成 $x^2\cdot y$，$\frac{x^2}{x^2+y^2}$ 是一个 ≤1 的“打折系数”，剩下 $|y|\to0$。</p>`, first: R`<p>写 $|f(x,y)-0|=\frac{x^2}{x^2+y^2}|y|$。</p>`,
  steps: [['取绝对值', R`$\left|\frac{x^2y}{x^2+y^2}\right|=\frac{x^2}{x^2+y^2}\cdot|y|$。`], ['放缩', R`$0\le\frac{x^2}{x^2+y^2}\le1$，所以 $\le|y|$。`], ['夹', R`$(x,y)\to(0,0)$ 时 $|y|\to0$，由两边夹得极限 0。`]],
  std: R`<p>证：当 $(x,y)\neq(0,0)$ 时，$0\le\left|\dfrac{x^2y}{x^2+y^2}\right|=\dfrac{x^2}{x^2+y^2}|y|\le|y|$，而 $\lim\limits_{(x,y)\to(0,0)}|y|=0$，由两边夹准则，原极限为 $0$。</p>`,
  trap: R`<p>别用 $y=kx$ 代入证明“存在”——路径法只能证不存在！</p>`, related: ['D1', 'D2', 'D3'] });

P({ id: 'D1', ch: '1.3', type: 'calc', lv: 1, src: '课件 1.3 练习 1', title: R`$(x^2+y^2)e^{-(x^2+y^2)}$ 趋于无穷`,
  q: R`求 $\displaystyle\lim_{\substack{x\to\infty\\y\to\infty}}(x^2+y^2)e^{-(x^2+y^2)}$。`, ans: R`$0$`, tags: ['换元', '一元化'],
  meaning: R`<p>$x,y$ 都跑到无穷远。</p>`, point: R`<p>整体换元化成一元极限；$\lim_{t\to+\infty}te^{-t}=0$。</p>`,
  think: R`<p>函数只和 $x^2+y^2$ 有关！令 $t=x^2+y^2\to+\infty$。</p>`, first: R`<p>令 $t=x^2+y^2$。</p>`,
  steps: [['换元', R`令 $t=x^2+y^2$，当 $x\to\infty,y\to\infty$ 时 $t\to+\infty$。`], ['一元极限', R`$\lim\limits_{t\to+\infty}te^{-t}=\lim\frac{t}{e^t}=\lim\frac1{e^t}=0$（洛必达）。`]],
  std: R`<p>解：令 $t=x^2+y^2$，则当 $x\to\infty,y\to\infty$ 时 $t\to+\infty$，故</p>$$\text{原式}=\lim_{t\to+\infty}\frac{t}{e^t}=\lim_{t\to+\infty}\frac1{e^t}=0.$$`,
  trap: R`<p>写清楚“$t\to+\infty$”。</p>`, related: ['D0'] });

P({ id: 'D2', ch: '1.3', type: 'calc', lv: 2, src: '课件 1.3 练习 2', title: R`$\frac{\arctan(x^3+y^3)}{x^2+y^2}$`,
  q: R`求 $\displaystyle\lim_{(x,y)\to(0,0)}\frac{\arctan(x^3+y^3)}{x^2+y^2}$。`, ans: R`$0$`, tags: ['放缩', '极坐标'],
  meaning: R`<p>分子 3 阶，分母 2 阶，猜 0。</p>`, point: R`<p>$|\arctan u|\le|u|$；$|x|\le r=\sqrt{x^2+y^2}$。</p>`,
  think: R`<p>先去掉 arctan：$|\arctan u|\le|u|$。再 $|x^3|=|x|\cdot x^2\le r\,x^2$，同理 $y$，加起来 $\le r(x^2+y^2)$，与分母约掉剩 $r$。</p>`, first: R`<p>写出 $|\arctan u|\le|u|$。</p>`,
  steps: [['去 arctan', R`$|\arctan(x^3+y^3)|\le|x^3+y^3|\le|x|^3+|y|^3$。`], ['放缩', R`记 $r=\sqrt{x^2+y^2}$，$|x|\le r$，$|y|\le r$，所以 $|x|^3+|y|^3\le r(x^2+y^2)$。`], ['夹', R`$|f|\le\frac{r(x^2+y^2)}{x^2+y^2}=r\to0$。`]],
  std: R`<p>解：记 $r=\sqrt{x^2+y^2}$，由 $|\arctan u|\le|u|$ 得</p>
$$0\le\left|\frac{\arctan(x^3+y^3)}{x^2+y^2}\right|\le\frac{|x|^3+|y|^3}{x^2+y^2}\le\frac{r(x^2+y^2)}{x^2+y^2}=r\to0,$$<p>由两边夹，极限为 $0$。</p>`,
  trap: R`<p>$|\arctan u|\le|u|$ 对所有 $u$ 成立，可直接用。</p>`, related: ['D0', 'D3'] });

P({ id: 'D3', ch: '1.3', type: 'calc', lv: 2, src: '课件 1.3 练习 3', title: R`$\frac{x^2y^{3/2}}{x^4+y^2}$：均值不等式放缩`,
  q: R`求 $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y^{3/2}}{x^4+y^2}$（$y>0$）。`, ans: R`$0$`, tags: ['放缩', '均值不等式'],
  meaning: R`<p>分母里 $x^4$ 和 $y^2$ 次数不同，不能直接用极坐标。</p>`, point: R`<p>均值不等式 $x^4+y^2\ge2x^2y$。</p>`,
  think: R`<p>分子有 $x^2y^{3/2}=x^2y\cdot\sqrt y$，分母正好能放缩出 $2x^2y$，约掉后剩 $\frac{\sqrt y}2\to0$。</p>`, first: R`<p>写出 $x^4+y^2\ge2x^2y$。</p>`,
  steps: [['均值不等式', R`$x^4+y^2\ge2\sqrt{x^4y^2}=2x^2y$（$y>0$）。`], ['放缩', R`$x\neq0$ 时，$0\le\frac{x^2y^{3/2}}{x^4+y^2}\le\frac{x^2y\sqrt y}{2x^2y}=\frac{\sqrt y}{2}$；$x=0$ 时函数值为 0，也满足。`], ['夹', R`$\frac{\sqrt y}2\to0$，极限为 0。`]],
  std: R`<p>解：因 $x^4+y^2\ge2x^2y$，当 $x\ne0,\ y>0$ 时</p>$$0\le\frac{x^2y^{3/2}}{x^4+y^2}\le\frac{x^2y^{3/2}}{2x^2y}=\frac{\sqrt y}{2},$$<p>$x=0$ 时函数值为 $0$，不等式亦成立。又 $\frac{\sqrt y}2\to0$，由两边夹，极限为 $0$。</p>`,
  trap: R`<p>$x=0$ 时不能除以 $x^2$，补一句。</p>`, related: ['D2', 'I0'] });

P({ id: 'I0', ch: '1.3', type: 'judge', lv: 1, src: '课件 1.3 练习（累次极限）', title: R`四个函数的两个累次极限`,
  q: R`求下列函数在 $(0,0)$ 处的两个累次极限 $\lim\limits_{y\to0}\lim\limits_{x\to0}f$ 与 $\lim\limits_{x\to0}\lim\limits_{y\to0}f$：<br>(1) $\frac{|x|+|y|}{x^2+y^2}$；(2) $\frac{x^3-y^3}{x^3+y^3}$；(3) $\frac{x^2y^{3/2}}{x^4+y^2}$；(4) $\frac{x^2}{x^2+y^2}$。`,
  ans: R`(1) 都不存在（$+\infty$）；(2) $-1,\ 1$；(3) $0,\ 0$；(4) $0,\ 1$`, tags: ['累次极限', '填空'],
  meaning: R`<p>累次极限 = 一个变量一个变量地取极限。$\lim_{y\to0}\lim_{x\to0}$ 是“先让 x→0，再让 y→0”。</p>`,
  point: R`<p>累次极限的定义；内层取极限时另一个变量当常数。</p>`,
  think: R`<p>内层：把另一个字母当成固定的非零常数，直接代 0 就行。</p>`, first: R`<p>每个函数写两行：先 x 后 y，先 y 后 x。</p>`,
  steps: [
    ['(1)', R`固定 $y\ne0$，$\lim\limits_{x\to0}\frac{|x|+|y|}{x^2+y^2}=\frac{|y|}{y^2}=\frac1{|y|}$，再 $y\to0$ 得 $+\infty$，不存在。由对称性另一个也不存在。`],
    ['(2)', R`先 $x\to0$：$\frac{-y^3}{y^3}=-1$，再 $y\to0$ 仍为 $-1$。先 $y\to0$：$\frac{x^3}{x^3}=1$，再 $x\to0$ 得 1。`],
    ['(3)', R`先 $x\to0$：$\frac{0}{y^2}=0$，结果 0。先 $y\to0$：$\frac{0}{x^4}=0$，结果 0。`],
    ['(4)', R`先 $x\to0$：$\frac{0}{y^2}=0$，结果 0。先 $y\to0$：$\frac{x^2}{x^2}=1$，结果 1。`],
    ['顺便', R`(2)(4) 两个累次极限不相等 ⇒ 二重极限不存在；(3) 二重极限为 0（见 D3）。`]
  ],
  std: R`<p>解：(1) $\lim\limits_{y\to0}\lim\limits_{x\to0}f=\lim\limits_{y\to0}\frac1{|y|}=+\infty$，同理另一累次极限亦为 $+\infty$，均不存在。</p>
<p>(2) $\lim\limits_{y\to0}\lim\limits_{x\to0}f=\lim\limits_{y\to0}(-1)=-1$；$\lim\limits_{x\to0}\lim\limits_{y\to0}f=\lim\limits_{x\to0}1=1$。</p>
<p>(3) 两个累次极限均为 $0$。 (4) $\lim\limits_{y\to0}\lim\limits_{x\to0}f=0$；$\lim\limits_{x\to0}\lim\limits_{y\to0}f=1$。</p>`,
  trap: R`<p>两个累次极限的记号顺序：写在里面的先算。</p>`, related: ['N1', 'D3'] });

P({ id: 'N0', ch: '1.3', type: 'proof', lv: 1, src: '课件 1.3 例 4(1)', title: R`$\frac{xy}{x^2+y^2}$ 极限不存在`,
  q: R`证明 $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}$ 不存在。`, ans: R`沿 $y=kx$ 得 $\frac{k}{1+k^2}$，与 k 有关，不存在`, tags: ['路径法', '不存在'], vis: 'paths-xy',
  meaning: R`<p>要证明从不同方向走向原点，会得到不同的值。</p>`, point: R`<p>二重极限存在 ⇒ 沿任何路径极限都相同。逆否：找两条路径值不同 ⇒ 不存在。</p>`,
  think: R`<p>分子分母都是 2 次，猜不存在。沿 $y=kx$ 代入，$x$ 约掉剩一个和 $k$ 有关的数。</p>`, first: R`<p>代 $y=kx$。</p>`,
  steps: [['代入路径', R`令 $y=kx$（$x\to0$），$f=\frac{kx^2}{x^2+k^2x^2}=\frac{k}{1+k^2}$。`], ['取两条', R`$k=0$ 得 0；$k=1$ 得 $\frac12$。`], ['结论', R`两条路径极限不同，所以二重极限不存在。`]],
  std: R`<p>证：令点 $(x,y)$ 沿直线 $y=kx$ 趋于 $(0,0)$，则</p>$$\lim_{\substack{x\to0\\y=kx}}\frac{xy}{x^2+y^2}=\frac{k}{1+k^2},$$<p>其值随 $k$ 不同而不同（如 $k=0$ 时为 $0$，$k=1$ 时为 $\frac12$），故原极限不存在。</p>`,
  trap: R`<p>只算一条路径不够，必须两条不同值。</p>`, related: ['N1', 'N2'] });

P({ id: 'N1', ch: '1.3', type: 'proof', lv: 1, src: '课件 1.3 练习（不存在）1', title: R`$\frac{x^2}{x^2+y^2}$ 极限不存在`,
  q: R`证明 $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2}{x^2+y^2}$ 不存在。`, ans: R`沿 $y=kx$ 得 $\frac1{1+k^2}$`, tags: ['路径法', '不存在'],
  meaning: R`<p>同 N0。</p>`, point: R`<p>路径法。</p>`, think: R`<p>分子分母同次，代 $y=kx$。</p>`, first: R`<p>代 $y=kx$。</p>`,
  steps: [['代入', R`$y=kx$：$f=\frac{x^2}{x^2(1+k^2)}=\frac1{1+k^2}$。`], ['结论', R`$k=0$ 得 1，$k=1$ 得 $\frac12$，不同，所以不存在。`]],
  ladder: [[R`沿 $y=0$ 走，极限是？`, R`$\frac{x^2}{x^2}=1$`], [R`沿 $x=0$ 走，极限是？`, R`$\frac0{y^2}=0$`], [R`由此写出证明。`, R`两条路径极限 1 和 0 不同，所以二重极限不存在。`]],
  std: R`<p>证：沿 $y=kx$ 趋于原点时，$\dfrac{x^2}{x^2+k^2x^2}=\dfrac1{1+k^2}$，随 $k$ 变化而变化，故极限不存在。</p>`,
  trap: R`<p>也可以直接用 I0(4) 两累次极限 0≠1 说明不存在。</p>`, related: ['N0', 'I0'] });

P({ id: 'N2', ch: '1.3', type: 'proof', lv: 3, src: '课件 1.3 练习（不存在）2', title: R`$\frac{x^2y^2}{x^3+y^3}$：要用曲线路径`,
  q: R`证明 $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y^2}{x^3+y^3}$ 不存在。`, ans: R`$y=x$ 得 0；$y=-x+x^2$ 得 $\frac13$`, tags: ['路径法', '曲线路径'],
  meaning: R`<p>分子 4 次分母 3 次，直线代入都是 0，看起来像存在，其实不存在。</p>`,
  point: R`<p>选让分母变得很小的曲线路径：让 $x+y$ 很小。</p>`,
  think: R`<p>$x^3+y^3=(x+y)(x^2-xy+y^2)$。如果 $x+y$ 接近 0 但不等于 0，分母就被“压小”。取 $y=-x+x^2$，则 $x+y=x^2$。</p>`, first: R`<p>分解 $x^3+y^3$。</p>`,
  steps: [['路径一', R`$y=x$：$\frac{x^4}{2x^3}=\frac x2\to0$。`], ['路径二', R`$y=-x+x^2$：$x+y=x^2$，$x^2-xy+y^2=x^2+x^2-x^3+(x-x^2)^2=3x^2-3x^3+x^4$，所以 $x^3+y^3=x^2(3x^2-3x^3+x^4)\sim3x^4$。`], ['分子', R`$x^2y^2=x^2\cdot x^2(1-x)^2\sim x^4$。比值 $\to\frac13$。`], ['结论', R`$0\ne\frac13$，不存在。`]],
  std: R`<p>证：沿 $y=x$，$f=\frac x2\to0$；沿 $y=-x+x^2$，</p>$$f=\frac{x^4(1-x)^2}{x^2(3x^2-3x^3+x^4)}=\frac{(1-x)^2}{3-3x+x^2}\to\frac13.$$<p>两路径极限不同，故原极限不存在。</p>`,
  trap: R`<p>计算 $x^3+y^3$ 时用因式分解最不容易错。</p>`, related: ['N3'] });

P({ id: 'N3', ch: '1.3', type: 'proof', lv: 2, src: '课件 1.3 练习（不存在）3', title: R`$\frac{x^4y^4}{(x^3+y^6)^2}$：沿 $x=y^2$`,
  q: R`证明 $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^4y^4}{(x^3+y^6)^2}$ 不存在。`, ans: R`$x=y^2$ 得 $\frac14$；$y=0$ 得 0`, tags: ['路径法', '曲线路径'],
  meaning: R`<p>分母里 $x^3$ 与 $y^6$，让它们“同阶”就要 $x\sim y^2$。</p>`, point: R`<p>选路径让分子分母次数相同。</p>`,
  think: R`<p>令 $x=y^2$：$x^3=y^6$，分母 $(2y^6)^2=4y^{12}$；分子 $y^8y^4=y^{12}$。</p>`, first: R`<p>观察 $x^3$ 和 $y^6$，取 $x=y^2$。</p>`,
  steps: [['路径一', R`$x=y^2$：$\frac{y^{8}\cdot y^4}{(y^6+y^6)^2}=\frac{y^{12}}{4y^{12}}=\frac14$。`], ['路径二', R`$y=0$（$x\ne0$）：函数值恒为 0。`], ['结论', R`$\frac14\neq0$，不存在。`]],
  std: R`<p>证：沿 $y=0$ 时函数值恒为 $0$，极限为 $0$；沿 $x=y^2$ 时函数值恒为 $\dfrac{y^{12}}{4y^{12}}=\dfrac14$。两者不同，故极限不存在。</p>`,
  trap: R`<p>直线 $y=kx$ 代进去是 0，迷惑你以为存在。</p>`, related: ['N2'] });

P({ id: 'N4', ch: '1.3', type: 'proof', lv: 3, src: '课件 1.3 练习（不存在）4', title: R`$\frac{xy}{\sqrt{x+y+1}-1}$`,
  q: R`证明 $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{\sqrt{x+y+1}-1}$ 不存在。`, ans: R`沿 $y=kx^2-x$ 得 $-\frac2k$`, tags: ['路径法', '有理化'],
  meaning: R`<p>分母含根号，先有理化。</p>`, point: R`<p>分母有理化后得 $\frac{xy(\sqrt{x+y+1}+1)}{x+y}$；选让 $x+y$ 很小的路径。</p>`,
  think: R`<p>有理化后关键是 $\frac{xy}{x+y}$。取 $y=kx^2-x$ 让 $x+y=kx^2$。</p>`, first: R`<p>分子分母同乘 $\sqrt{x+y+1}+1$。</p>`,
  steps: [['有理化', R`$f=\frac{xy(\sqrt{x+y+1}+1)}{x+y}$，且 $\sqrt{x+y+1}+1\to2$。`], ['路径', R`$y=kx^2-x$：$x+y=kx^2$，$xy=kx^3-x^2$，$\frac{xy}{x+y}=x-\frac1k\to-\frac1k$。`], ['结论', R`$f\to-\frac2k$，随 $k$ 改变，不存在。`]],
  std: R`<p>证：$f(x,y)=\dfrac{xy(\sqrt{x+y+1}+1)}{x+y}$。沿 $y=kx^2-x\ (k\ne0)$ 趋于原点时，</p>$$f=\Big(x-\frac1k\Big)(\sqrt{kx^2+1}+1)\to-\frac2k,$$<p>其值依赖于 $k$，故极限不存在。</p>`,
  trap: R`<p>路径要在定义域内（$x+y\ne0$），$k\ne0$。</p>`, related: ['N2'] });

/* ================= 1.4 连续 ================= */
P({ id: 'C1', ch: '1.4', type: 'calc', lv: 1, src: '课件 1.4 练习 1', title: R`极限函数 $\lim\frac{x^n-1}{x^n+1}$ 的连续性`,
  q: R`研究 $f(x)=\displaystyle\lim_{n\to\infty}\frac{x^n-1}{x^n+1}$ 的连续性。`, ans: R`$|x|<1$ 时 $-1$，$x=1$ 时 $0$，$|x|>1$ 时 $1$，$x=-1$ 无定义；$x=\pm1$ 为间断点（$x=1$ 跳跃）`, tags: ['分段函数', '间断点'],
  meaning: R`<p>先对每个固定的 $x$ 算出极限（得到一个分段函数），再看它哪里断开。</p>`, point: R`<p>$|x|<1$ 时 $x^n\to0$；$|x|>1$ 时 $|x^n|\to\infty$；间断点分类。</p>`,
  think: R`<p>$x^n$ 的行为按 $|x|<1$、$x=1$、$x=-1$、$|x|>1$ 四种情况分开。</p>`, first: R`<p>列四种情况。</p>`,
  steps: [['|x|<1', R`$x^n\to0$，$f(x)=\frac{0-1}{0+1}=-1$。`], ['x=1', R`$x^n=1$，$f(1)=\frac{0}{2}=0$。`], ['|x|>1', R`分子分母同除 $x^n$：$\frac{1-x^{-n}}{1+x^{-n}}\to1$。`], ['x=−1', R`$n$ 为奇数时分母 $(-1)^n+1=0$，无意义，所以 $f$ 在 $-1$ 处无定义。`],
    ['判断', R`$f$ 在 $|x|<1$、$|x|>1$ 内是常数，连续。$x=1$：左极限 $-1$，右极限 $1$，跳跃间断点。$x=-1$：无定义，左极限 $1$、右极限 $-1$，也是跳跃型间断点。`]],
  std: R`<p>解：$f(x)=\begin{cases}-1,&|x|<1,\\0,&x=1,\\1,&|x|>1,\end{cases}$ 且 $x=-1$ 时极限式无意义。</p><p>故 $f$ 在 $(-\infty,-1),(-1,1),(1,+\infty)$ 内连续；$x=1$ 处 $f(1^-)=-1\ne f(1^+)=1$，为跳跃间断点；$x=-1$ 处无定义，$f(-1^-)=1,f(-1^+)=-1$，为（第一类）跳跃间断点。</p>`,
  trap: R`<p>$x=-1$ 别算成 0：$(-1)^n$ 不收敛，而且奇数项分母为 0。</p>`, related: ['C2'] });

P({ id: 'C2', ch: '1.4', type: 'proof', lv: 1, src: '课件 1.4 练习 2', title: R`ε-δ 证 $\frac1f$ 连续`,
  q: R`设 $f$ 在 $[a,b]$ 上连续且 $f(x)>0$，用 $\eps$-$\delta$ 语言证明 $\frac1{f}$ 在 $[a,b]$ 上连续。`, ans: R`取 $\delta$ 使 $|f(x)-f(x_0)|<m^2\eps$`, tags: ['ε-δ', '最值定理'],
  meaning: R`<p>已知 $f$ 连续且恒正，证 $\frac1f$ 也连续，但要用定义写。</p>`, point: R`<p>连续的 ε-δ 定义；闭区间上连续函数有最小值 $m>0$。</p>`,
  think: R`<p>$\left|\frac1{f(x)}-\frac1{f(x_0)}\right|=\frac{|f(x)-f(x_0)|}{f(x)f(x_0)}$。分子用 $f$ 的连续性控制；分母要有正的下界——闭区间最值定理给出 $m=\min f>0$，于是分母 $\ge m^2$。</p>`, first: R`<p>写出 $m=\min_{[a,b]}f>0$。</p>`,
  steps: [['取下界', R`$f$ 在 $[a,b]$ 连续，由最值定理取到最小值 $m=f(x^*)>0$。所以 $f(x)\ge m$。`], ['化简差', R`$\left|\frac1{f(x)}-\frac1{f(x_0)}\right|=\frac{|f(x)-f(x_0)|}{f(x)f(x_0)}\le\frac{|f(x)-f(x_0)|}{m^2}$。`], ['用 f 的连续性', R`任给 $\eps>0$，由 $f$ 在 $x_0$ 连续，存在 $\delta>0$，当 $|x-x_0|<\delta$（$x\in[a,b]$）时 $|f(x)-f(x_0)|<m^2\eps$。`, R`我们需要分子小于 $m^2\eps$，所以把这个数当成给 $f$ 的“误差要求”。`], ['收尾', R`此时 $\left|\frac1{f(x)}-\frac1{f(x_0)}\right|<\frac{m^2\eps}{m^2}=\eps$。由 $x_0$ 任意，$\frac1f$ 在 $[a,b]$ 上连续。`]],
  std: R`<p>证：由 $f$ 在 $[a,b]$ 上连续且 $f>0$，存在 $m=\min\limits_{[a,b]}f>0$。任取 $x_0\in[a,b]$，$\forall\eps>0$，由 $f$ 在 $x_0$ 处连续，$\exists\delta>0$，当 $x\in[a,b],|x-x_0|<\delta$ 时，$|f(x)-f(x_0)|<m^2\eps$。于是</p>
$$\left|\frac1{f(x)}-\frac1{f(x_0)}\right|=\frac{|f(x)-f(x_0)|}{f(x)f(x_0)}\le\frac{|f(x)-f(x_0)|}{m^2}<\eps.$$<p>故 $\frac1f$ 在 $x_0$ 处连续，由 $x_0$ 的任意性，$\frac1f$ 在 $[a,b]$ 上连续。</p>`,
  trap: R`<p>没有 $m>0$ 这一步，分母可能很小，证明不成立。</p>`, related: ['C3'] });

P({ id: 'C3', ch: '1.4', type: 'proof', lv: 2, src: '课件 1.4 练习（续）1', title: R`$[a,+\infty)$ 上连续且有极限 ⇒ 有界`,
  q: R`设 $f$ 在 $[a,+\infty)$ 上连续，且 $\lim\limits_{x\to+\infty}f(x)=A$（有限），证明 $f$ 在 $[a,+\infty)$ 上有界。`, ans: R`远处用极限、近处用闭区间有界性`, tags: ['极限定义', '有界性定理'],
  meaning: R`<p>无穷区间上没有“闭区间特权”，要自己拼。</p>`, point: R`<p>极限的 ε-X 定义；闭区间上连续函数有界。</p>`,
  think: R`<p>极限存在说明“远处”函数值都挨着 $A$；剩下的 $[a,X]$ 是闭区间，自动有界。两段的界取大的。</p>`, first: R`<p>在极限定义里取 $\eps=1$。</p>`,
  steps: [['远处', R`取 $\eps=1$，存在 $X>a$，当 $x>X$ 时 $|f(x)-A|<1$，故 $|f(x)|<|A|+1$。`], ['近处', R`$f$ 在闭区间 $[a,X]$ 上连续，故有界：$|f(x)|\le M_1$。`], ['合并', R`令 $M=\max\{M_1,|A|+1\}$，则 $|f(x)|\le M$ 对所有 $x\ge a$。`]],
  std: R`<p>证：由 $\lim\limits_{x\to+\infty}f(x)=A$，对 $\eps=1$，$\exists X>a$，当 $x>X$ 时 $|f(x)-A|<1$，从而 $|f(x)|<|A|+1$。又 $f$ 在 $[a,X]$ 上连续，故有界，即 $\exists M_1>0$ 使 $|f(x)|\le M_1,\ x\in[a,X]$。取 $M=\max\{M_1,|A|+1\}$，则 $|f(x)|\le M,\ \forall x\in[a,+\infty)$。</p>`,
  trap: R`<p>$|f|<|A|+1$ 来自三角不等式 $|f|\le|f-A|+|A|$。</p>`, related: ['C4'] });

P({ id: 'C4', ch: '1.4', type: 'proof', lv: 2, src: '课件 1.4 练习（续）2', title: R`两端趋于 $-\infty$ ⇒ 有最大值`,
  q: R`设 $f$ 在 $(a,b)$ 内连续，且 $\lim\limits_{x\to a^+}f(x)=\lim\limits_{x\to b^-}f(x)=-\infty$，证明 $f$ 在 $(a,b)$ 内取到最大值。`, ans: R`缩到闭区间用最值定理`, tags: ['最值定理', '极限定义'],
  meaning: R`<p>两头都往下掉到负无穷，中间一定有个“山顶”。</p>`, point: R`<p>负无穷极限的定义；闭区间最值定理。</p>`,
  think: R`<p>随便取一个中间点 $x_0$，靠近两端的地方函数值都比 $f(x_0)$ 小，所以最大值只能在中间某个闭区间里找，而闭区间上一定有最大值。</p>`, first: R`<p>取 $x_0\in(a,b)$，记 $M_0=f(x_0)$。</p>`,
  steps: [['选参照点', R`任取 $x_0\in(a,b)$。`], ['两端变小', R`由 $\lim_{x\to a^+}f=-\infty$，存在 $\delta_1>0$，$x\in(a,a+\delta_1)$ 时 $f(x)<f(x_0)$；同理存在 $\delta_2$，$x\in(b-\delta_2,b)$ 时 $f(x)<f(x_0)$。可取 $\delta_1,\delta_2$ 足够小使 $a+\delta_1<x_0<b-\delta_2$。`], ['闭区间', R`$f$ 在 $[a+\delta_1,b-\delta_2]$ 上连续，有最大值 $f(\xi)$，且 $f(\xi)\ge f(x_0)$。`], ['比较', R`在两端小区间上 $f(x)<f(x_0)\le f(\xi)$，所以 $f(\xi)$ 是 $(a,b)$ 上的最大值。`]],
  std: R`<p>证：任取 $x_0\in(a,b)$。由条件，$\exists\delta_1,\delta_2>0$ 且 $a+\delta_1<x_0<b-\delta_2$，使当 $x\in(a,a+\delta_1]$ 或 $x\in[b-\delta_2,b)$ 时 $f(x)<f(x_0)$。$f$ 在 $[a+\delta_1,b-\delta_2]$ 上连续，故存在 $\xi$ 使 $f(\xi)=\max\limits_{[a+\delta_1,b-\delta_2]}f\ge f(x_0)$。于是对任意 $x\in(a,b)$ 都有 $f(x)\le f(\xi)$，即 $f$ 在 $\xi$ 处取得最大值。</p>`,
  trap: R`<p>要保证 $x_0$ 落在中间的闭区间里，才能得到 $f(\xi)\ge f(x_0)$。</p>`, related: ['C3'] });

P({ id: 'C5', ch: '1.4', type: 'proof', lv: 1, src: '课件 1.4 练习（一致连续）1', title: R`$\sin\frac1x$ 在 $(0,1)$ 不一致连续`,
  q: R`证明 $f(x)=\sin\frac1x$ 在 $(0,1)$ 内不一致连续。`, ans: R`取 $x_n=\frac1{2n\pi+\frac\pi2}$，$y_n=\frac1{2n\pi}$`, tags: ['一致连续', '数列法'], vis: 'sin1x',
  meaning: R`<p>“不一致连续”就是：不管 δ 多小，总能找到相距不到 δ 的两点，函数值差得很大。</p>`, point: R`<p>不一致连续的数列刻画：$|x_n-y_n|\to0$ 但 $|f(x_n)-f(y_n)|\ge\eps_0$。</p>`,
  think: R`<p>让 $\frac1x$ 分别等于 $2n\pi+\frac\pi2$（sin=1）和 $2n\pi$（sin=0），两点函数值永远差 1，而两点距离 → 0。</p>`, first: R`<p>写出两个点列。</p>`,
  steps: [['取点', R`$x_n=\frac1{2n\pi+\frac\pi2}$，$y_n=\frac1{2n\pi}$，都在 $(0,1)$ 内。`], ['距离', R`$|x_n-y_n|=\frac1{2n\pi}-\frac1{2n\pi+\frac\pi2}=\frac{\pi/2}{2n\pi(2n\pi+\frac\pi2)}\to0$。`], ['函数值', R`$f(x_n)=\sin(2n\pi+\frac\pi2)=1$，$f(y_n)=\sin2n\pi=0$，差为 1。`], ['用定义否定', R`取 $\eps_0=\frac12$，对任意 $\delta>0$，取 $n$ 充分大使 $|x_n-y_n|<\delta$，但 $|f(x_n)-f(y_n)|=1\ge\eps_0$。所以不一致连续。`]],
  std: R`<p>证：取 $\eps_0=\frac12$。令 $x_n=\dfrac1{2n\pi+\frac\pi2},\ y_n=\dfrac1{2n\pi}\in(0,1)$，则 $|x_n-y_n|\to0$。对任意 $\delta>0$，取 $n$ 充分大使 $|x_n-y_n|<\delta$，但</p>$$|f(x_n)-f(y_n)|=|1-0|=1>\eps_0,$$<p>故 $\sin\frac1x$ 在 $(0,1)$ 内不一致连续。</p>`,
  trap: R`<p>点一定要在给定区间内（$n\ge1$ 时都在 $(0,1)$）。</p>`, related: ['C6'] });

P({ id: 'C6', ch: '1.4', type: 'proof', lv: 3, src: '课件 1.4 练习（一致连续）2', title: R`有限开区间：一致连续 ⇔ 端点单侧极限存在`,
  q: R`设 $f$ 在有限开区间 $(a,b)$ 内连续，证明 $f$ 在 $(a,b)$ 内一致连续 $\iff$ $f(a^+)$ 与 $f(b^-)$ 都存在。`, ans: R`⇒ 用柯西准则；⇐ 延拓后用 Cantor 定理`, tags: ['一致连续', 'Cantor', '柯西准则'],
  meaning: R`<p>两个方向都要证。</p>`, point: R`<p>函数极限的柯西准则；Cantor 定理（闭区间连续 ⇒ 一致连续）。</p>`,
  think: R`<p>⇐ 方向简单：把端点值补上，变成闭区间上的连续函数，Cantor 定理直接给出一致连续。⇒ 方向：一致连续说明“端点附近任意两点函数值很接近”，正好是柯西准则。</p>`, first: R`<p>先写简单的 ⇐ 方向。</p>`,
  steps: [['⇐ 延拓', R`定义 $F(a)=f(a^+)$，$F(b)=f(b^-)$，$F=f$ 于 $(a,b)$，则 $F$ 在 $[a,b]$ 上连续。`], ['⇐ Cantor', R`由 Cantor 定理 $F$ 在 $[a,b]$ 上一致连续，所以在 $(a,b)$ 上也一致连续。`], ['⇒ 一致连续', R`任给 $\eps>0$，存在 $\delta>0$，$x',x''\in(a,b)$、$|x'-x''|<\delta$ 时 $|f(x')-f(x'')|<\eps$。`], ['⇒ 柯西', R`于是当 $x',x''\in(a,a+\delta)$ 时，$|x'-x''|<\delta$，故 $|f(x')-f(x'')|<\eps$。由柯西准则 $f(a^+)$ 存在，$f(b^-)$ 同理。`]],
  std: R`<p>证：(⇐) 令 $F(x)=f(x)\ (a<x<b)$，$F(a)=f(a^+)$，$F(b)=f(b^-)$，则 $F\in C[a,b]$，由 Cantor 定理 $F$ 在 $[a,b]$ 上一致连续，从而 $f$ 在 $(a,b)$ 内一致连续。</p>
<p>(⇒) $\forall\eps>0,\exists\delta>0$，当 $x',x''\in(a,b),|x'-x''|<\delta$ 时 $|f(x')-f(x'')|<\eps$。于是对 $x',x''\in(a,a+\delta)$ 有 $|f(x')-f(x'')|<\eps$，由柯西收敛准则 $f(a^+)$ 存在；同理 $f(b^-)$ 存在。</p>`,
  trap: R`<p>区间必须有限，否则 ⇒ 不成立（如 $x$ 在 $(0,+\infty)$）。</p>`, related: ['C5'] });

P({ id: 'C7', ch: '1.4', type: 'proof', lv: 3, src: '课件 1.4 练习（二元）', title: R`对 x 连续、对 y 满足 Lipschitz ⇒ 二元连续`,
  q: R`设 $f(x,y)$ 对每个固定的 $y$ 关于 $x$ 连续，且存在常数 $L$ 使 $|f(x,y')-f(x,y'')|\le L|y'-y''|$ 对一切 $x,y',y''$ 成立。证明 $f$ 是二元连续函数。`, ans: R`插项 $f(x,y_0)$ 后分两段估计`, tags: ['二元连续', '插项', 'Lipschitz'],
  meaning: R`<p>“对 y Lipschitz”：y 变一点，函数值最多变 $L$ 倍那么多，而且这个 $L$ 和 $x$ 无关。</p>`, point: R`<p>插项（加一项减一项）+ 三角不等式。</p>`,
  think: R`<p>从 $(x_0,y_0)$ 走到 $(x,y)$，分两步：先竖着走 $(x,y)\to(x,y_0)$（用 Lipschitz），再横着走 $(x,y_0)\to(x_0,y_0)$（用对 x 连续）。</p>`, first: R`<p>写 $f(x,y)-f(x_0,y_0)=[f(x,y)-f(x,y_0)]+[f(x,y_0)-f(x_0,y_0)]$。</p>`,
  steps: [['插项', R`$|f(x,y)-f(x_0,y_0)|\le|f(x,y)-f(x,y_0)|+|f(x,y_0)-f(x_0,y_0)|$。`], ['第一项', R`$\le L|y-y_0|$。`], ['第二项', R`$f(\cdot,y_0)$ 在 $x_0$ 连续：任给 $\eps$，存在 $\delta_1$，$|x-x_0|<\delta_1$ 时 $<\frac\eps2$。`], ['取 δ', R`取 $\delta=\min\{\delta_1,\frac{\eps}{2L+1}\}$，当 $|x-x_0|<\delta,|y-y_0|<\delta$ 时总和 $<\eps$。`]],
  std: R`<p>证：任取 $(x_0,y_0)$，$\forall\eps>0$，由 $f(x,y_0)$ 关于 $x$ 在 $x_0$ 处连续，$\exists\delta_1>0$，当 $|x-x_0|<\delta_1$ 时 $|f(x,y_0)-f(x_0,y_0)|<\frac\eps2$。取 $\delta=\min\{\delta_1,\frac{\eps}{2L+1}\}$，当 $|x-x_0|<\delta,|y-y_0|<\delta$ 时，</p>
$$|f(x,y)-f(x_0,y_0)|\le L|y-y_0|+|f(x,y_0)-f(x_0,y_0)|<\frac{L\eps}{2L+1}+\frac\eps2<\eps.$$<p>故 $f$ 在 $(x_0,y_0)$ 连续。</p>`,
  trap: R`<p>分母写 $2L+1$ 是为了防止 $L=0$。</p>`, related: ['C2'] });
})();
