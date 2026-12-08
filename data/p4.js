/* 第四部分：级数 */
(function () {
const R = SF.R, P = SF.P;

/* ================= 4.1 数项级数 ================= */
P({ id: 'Q0', ch: '4.1', type: 'judge', lv: 1, src: '补充热身', title: R`判别法热身：四个级数判敛散`,
  q: R`判断下列级数的敛散性：(1) $\sum\limits_{n=1}^\infty\frac{n^2}{2^n}$；(2) $\sum\limits_{n=1}^\infty\frac{1}{n^2+1}$；(3) $\sum\limits_{n=1}^\infty\Big(\frac{n}{2n+1}\Big)^n$；(4) $\sum\limits_{n=1}^\infty\sin\frac1n$。`,
  ans: R`(1) 收敛；(2) 收敛；(3) 收敛；(4) 发散`, tags: ['比值', '根值', '比较', '判断'], vis: 'series',
  meaning: R`<p>四个正项级数，各用一种判别法。</p>`, point: R`<p>比值法、比较法、根值法、极限形式比较法。</p>`,
  think: R`<p>(1) 有 $2^n$ → 比值；(2) 像 $\frac1{n^2}$ → 比较；(3) 整体 $n$ 次方 → 根值；(4) $\sin\frac1n\sim\frac1n$ → 极限比较。</p>`, first: R`<p>先看每个通项“长得像什么”。</p>`,
  steps: [['(1) 比值', R`$\frac{a_{n+1}}{a_n}=\frac{(n+1)^2}{2n^2}\to\frac12<1$，收敛。`], ['(2) 比较', R`$\frac{1}{n^2+1}<\frac1{n^2}$，$\sum\frac1{n^2}$ 收敛，故收敛。`], ['(3) 根值', R`$\sqrt[n]{a_n}=\frac{n}{2n+1}\to\frac12<1$，收敛。`], ['(4) 极限比较', R`$\lim\frac{\sin\frac1n}{\frac1n}=1$，$\sum\frac1n$ 发散，故发散。`]],
  std: R`<p>解：(1) $\lim\frac{a_{n+1}}{a_n}=\frac12<1$，由比值判别法收敛。(2) $0<\frac{1}{n^2+1}<\frac1{n^2}$，由比较判别法收敛。(3) $\lim\sqrt[n]{a_n}=\frac12<1$，由根值判别法收敛。(4) $\lim\frac{\sin(1/n)}{1/n}=1$，而 $\sum\frac1n$ 发散，由比较判别法的极限形式知发散。</p>`,
  trap: R`<p>比值/根值极限 $=1$ 时判别法失效，要换方法。</p>`, related: ['Q1', 'L8'] });

P({ id: 'Q1', ch: '4.1', type: 'proof', lv: 1, src: '课件 4.1 练习 1', title: R`$\sum\frac{1}{\ln(n+1)}\sin\frac1n$ 发散`,
  q: R`判断级数 $\displaystyle\sum_{n=1}^\infty\frac{1}{\ln(n+1)}\sin\frac1n$ 的敛散性。`, ans: R`发散（与 $\sum\frac1{n\ln n}$ 同敛散）`, tags: ['比较判别法', '积分判别法'],
  meaning: R`<p>正项级数，通项 → 0，但收不收敛要看趋于 0 的速度。</p>`, point: R`<p>等价无穷小 + 极限比较；积分判别法 $\int\frac{dx}{x\ln x}=\ln\ln x$。</p>`,
  think: R`<p>$\sin\frac1n\sim\frac1n$，通项 $\sim\frac{1}{n\ln(n+1)}$，比 $\frac1n$ 小一点点，但 $\sum\frac{1}{n\ln n}$ 仍然发散（积分判别法）。</p>`, first: R`<p>写出 $a_n\sim\frac{1}{n\ln(n+1)}$。</p>`,
  steps: [['等价', R`$\sin\frac1n\sim\frac1n$，所以 $\lim\frac{a_n}{\frac{1}{n\ln(n+1)}}=1$。`], ['比较对象', R`$\frac{1}{n\ln(n+1)}>\frac{1}{(n+1)\ln(n+1)}$，而 $\sum\frac{1}{(n+1)\ln(n+1)}$ 由积分判别法发散：$\int_2^{+\infty}\frac{dx}{x\ln x}=\ln\ln x\Big|_2^{+\infty}=+\infty$。`], ['结论', R`由比较判别法，原级数发散。`]],
  std: R`<p>解：$a_n=\frac{\sin(1/n)}{\ln(n+1)}>0$，且 $\lim\limits_{n\to\infty}\dfrac{a_n}{\frac{1}{n\ln(n+1)}}=1$。由积分判别法，$\int_2^{+\infty}\frac{dx}{x\ln x}=+\infty$，故 $\sum\frac{1}{(n+1)\ln(n+1)}$ 发散，从而 $\sum\frac{1}{n\ln(n+1)}$ 发散。由比较判别法，原级数发散。</p>`,
  trap: R`<p>别把 $\frac1{n\ln n}$ 当成 $p>1$ 的 p 级数——它发散。</p>`, related: ['Q0', 'Q2'] });

P({ id: 'Q2', ch: '4.1', type: 'proof', lv: 1, src: '课件 4.1 练习 2', title: R`$\sum(-1)^{n-1}\frac{\ln n}{\sqrt n}$：莱布尼茨`,
  q: R`判断级数 $\displaystyle\sum_{n=1}^\infty(-1)^{n-1}\frac{\ln n}{\sqrt n}$ 的敛散性。`, ans: R`收敛（条件收敛）`, tags: ['莱布尼茨', '交错级数'],
  meaning: R`<p>正负交替的级数。</p>`, point: R`<p>莱布尼茨判别法：$u_n$ 单调递减且 → 0。</p>`,
  think: R`<p>$u_n=\frac{\ln n}{\sqrt n}\to0$（对数比幂慢）。单调性：令 $u(x)=\frac{\ln x}{\sqrt x}$，求导看何时 $<0$。另外 $\frac{\ln n}{\sqrt n}>\frac1{\sqrt n}$，绝对值级数发散，所以是条件收敛。</p>`, first: R`<p>求 $u'(x)$。</p>`,
  steps: [['趋于 0', R`$\lim\limits_{x\to+\infty}\frac{\ln x}{\sqrt x}=\lim\frac{1/x}{1/(2\sqrt x)}=\lim\frac{2}{\sqrt x}=0$。`], ['单调', R`$u'(x)=\frac{\frac1x\sqrt x-\ln x\cdot\frac1{2\sqrt x}}{x}=\frac{2-\ln x}{2x^{3/2}}<0$（$x>e^2$），所以 $n\ge8$ 时 $u_n$ 单调递减。`], ['莱布尼茨', R`从第 8 项起满足莱布尼茨条件，级数收敛（前面有限项不影响敛散）。`], ['绝对收敛吗', R`$n\ge3$ 时 $\frac{\ln n}{\sqrt n}>\frac1{\sqrt n}$，$\sum\frac1{\sqrt n}$ 发散，故条件收敛。`]],
  std: R`<p>解：令 $u(x)=\dfrac{\ln x}{\sqrt x}$，$u'(x)=\dfrac{2-\ln x}{2x^{3/2}}<0\ (x>e^2)$，故 $n\ge8$ 时 $u_n=\frac{\ln n}{\sqrt n}$ 单调递减；又 $\lim u_n=0$。由莱布尼茨判别法，级数收敛。因 $\frac{\ln n}{\sqrt n}>\frac{1}{\sqrt n}\ (n\ge3)$，$\sum|a_n|$ 发散，所以原级数条件收敛。</p>`,
  trap: R`<p>“从某项起单调”就够了，要写出从哪一项起。</p>`, related: ['Q1'] });

P({ id: 'Q3', ch: '4.1', type: 'proof', lv: 3, src: '课件 4.1 练习 3', title: R`$\sum\Big[\frac1{\sqrt n}-\sqrt{\ln\frac{n+1}{n}}\Big]$ 收敛且和 $<1$`,
  q: R`证明级数 $\displaystyle\sum_{n=1}^\infty\Big[\frac1{\sqrt n}-\sqrt{\ln\frac{n+1}{n}}\Big]$ 收敛，且其和小于 1。`, ans: R`$0<a_n<\frac1{\sqrt n}-\frac1{\sqrt{n+1}}$，裂项求和`, tags: ['正项级数', '放缩', '裂项'],
  meaning: R`<p>既要证收敛，还要估计和的大小。</p>`, point: R`<p>$\frac{x}{1+x}<\ln(1+x)<x$（M0）；正项级数部分和有界 ⇒ 收敛；裂项相消。</p>`,
  think: R`<p>用 $\frac1{n+1}<\ln(1+\frac1n)<\frac1n$，开根号：$\frac1{\sqrt{n+1}}<\sqrt{\ln\frac{n+1}n}<\frac1{\sqrt n}$，所以 $0<a_n<\frac1{\sqrt n}-\frac1{\sqrt{n+1}}$，右边是裂项，和是 1。</p>`, first: R`<p>写出 $\frac1{n+1}<\ln(1+\frac1n)<\frac1n$。</p>`,
  steps: [['不等式', R`由 M0（$x=\frac1n$）：$\frac{1}{n+1}<\ln\frac{n+1}{n}<\frac1n$。`], ['开根', R`$\frac1{\sqrt{n+1}}<\sqrt{\ln\frac{n+1}n}<\frac1{\sqrt n}$，所以 $0<a_n<\frac1{\sqrt n}-\frac1{\sqrt{n+1}}$。`], ['部分和', R`$S_n<\sum_{k=1}^n\Big(\frac1{\sqrt k}-\frac1{\sqrt{k+1}}\Big)=1-\frac1{\sqrt{n+1}}<1$。`], ['收敛', R`正项级数部分和有上界 ⇒ 收敛，且 $S\le1$。`], ['严格小于', R`$\sum\big(\frac1{\sqrt n}-\frac1{\sqrt{n+1}}-a_n\big)$ 每项都 $>0$，和 $>0$，所以 $S<1$。`]],
  std: R`<p>证：由 $\frac{x}{1+x}<\ln(1+x)<x\ (x>0)$，取 $x=\frac1n$ 得 $\frac1{n+1}<\ln\frac{n+1}{n}<\frac1n$，故</p>$$0<a_n=\frac1{\sqrt n}-\sqrt{\ln\frac{n+1}{n}}<\frac1{\sqrt n}-\frac1{\sqrt{n+1}}=:b_n.$$<p>$\sum b_n$ 的部分和为 $1-\frac1{\sqrt{n+1}}\to1$。由比较判别法 $\sum a_n$ 收敛，且 $\sum a_n=\sum b_n-\sum(b_n-a_n)<1$（因 $b_n-a_n>0$）。</p>`,
  trap: R`<p>“$S_n<1$ ⇒ $S\le1$”只能得到 ≤，严格小于要补最后一步。</p>`, related: ['M0'] });

/* ================= 4.2 函数项级数 ================= */
P({ id: 'U0', ch: '4.2', type: 'proof', lv: 1, src: '补充热身', title: R`$\sum\frac{\sin nx}{n^2}$ 在 $\R$ 上一致收敛`,
  q: R`证明 $\displaystyle\sum_{n=1}^\infty\frac{\sin nx}{n^2}$ 在 $(-\infty,+\infty)$ 上一致收敛。`, ans: R`$\left|\frac{\sin nx}{n^2}\right|\le\frac1{n^2}$，M 判别法`, tags: ['M判别法', '一致收敛'],
  meaning: R`<p>证明所有 $x$ 的“尾巴”可以同时变小。</p>`, point: R`<p>魏尔斯特拉斯 M 判别法。</p>`,
  think: R`<p>$|\sin nx|\le1$ 对所有 $x$ 成立，直接放掉，得到与 $x$ 无关的 $\frac1{n^2}$。</p>`, first: R`<p>写 $|u_n(x)|\le\frac1{n^2}$。</p>`,
  steps: [['放缩', R`$\forall x\in\R$，$\left|\frac{\sin nx}{n^2}\right|\le\frac1{n^2}$。`], ['优级数', R`$\sum\frac1{n^2}$ 收敛（$p=2>1$）。`], ['M 判别法', R`故原级数在 $\R$ 上一致收敛（且绝对收敛）。`]],
  std: R`<p>证：对一切 $x\in\R$，$\left|\dfrac{\sin nx}{n^2}\right|\le\dfrac{1}{n^2}$，而 $\sum\frac1{n^2}$ 收敛，由魏尔斯特拉斯 M 判别法，原级数在 $(-\infty,+\infty)$ 上一致收敛。</p>`,
  trap: R`<p>$M_n$ 必须与 $x$ 无关。</p>`, related: ['U1'] });

P({ id: 'U1', ch: '4.2', type: 'proof', lv: 2, src: '课件 4.2 例题', title: R`$\sum x^n(1-x)^2$ 在 $[0,1]$ 上一致收敛`,
  q: R`证明 $\displaystyle\sum_{n=1}^\infty x^n(1-x)^2$ 在 $[0,1]$ 上一致收敛。`, ans: R`$\max x^n(1-x)^2\le\frac{4}{(n+2)^2}$`, tags: ['M判别法', '求最大值'], vis: 'uniform-xn',
  meaning: R`<p>每一项是一个“小鼓包”，鼓包高度 → 0 得足够快就行。</p>`, point: R`<p>求导找 $u_n(x)$ 的最大值作为 $M_n$。</p>`,
  think: R`<p>$|u_n|$ 不能简单放缩成与 $x$ 无关（放成 1 太粗）。就老老实实求最大值：$u_n'=0$ ⇒ $x=\frac{n}{n+2}$。</p>`, first: R`<p>求 $u_n'(x)$。</p>`,
  steps: [['求导', R`$u_n'=x^{n-1}(1-x)[n(1-x)-2x]$，令其为 0，内部驻点 $x_n=\frac{n}{n+2}$。`], ['最大值', R`$u_n(x_n)=\Big(\frac{n}{n+2}\Big)^n\cdot\frac{4}{(n+2)^2}\le\frac4{(n+2)^2}<\frac4{n^2}$；端点处 $u_n=0$。`], ['M 判别法', R`$0\le u_n(x)\le\frac4{n^2}$，$\sum\frac4{n^2}$ 收敛，故一致收敛。`]],
  std: R`<p>证：$u_n(x)=x^n(1-x)^2\ge0$，$u_n'(x)=x^{n-1}(1-x)[n-(n+2)x]$，在 $[0,1]$ 上的最大值为</p>$$u_n\Big(\frac{n}{n+2}\Big)=\Big(\frac{n}{n+2}\Big)^n\frac{4}{(n+2)^2}<\frac{4}{n^2}.$$<p>而 $\sum\frac4{n^2}$ 收敛，由 M 判别法，原级数在 $[0,1]$ 上一致收敛。</p>`,
  trap: R`<p>对比：$\sum x^n(1-x)$ 在 $[0,1]$ 上就不一致收敛（最大值 $\sim\frac{1}{en}$）。</p>`, related: ['U0'] });

P({ id: 'U2', ch: '4.2', type: 'proof', lv: 2, src: '课件 4.2 练习 1', title: R`$\sum\frac{(-1)^{n-1}}{n+x}$ 在 $[0,+\infty)$ 上一致收敛`,
  q: R`证明 $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n+x}$ 在 $x\ge0$ 上一致收敛。`, ans: R`$|R_n(x)|\le\frac1{n+1+x}\le\frac1{n+1}$`, tags: ['一致收敛', '莱布尼茨余项'],
  meaning: R`<p>交错级数，M 判别法用不了（$\sum\frac1{n}$ 发散）。</p>`, point: R`<p>莱布尼茨型级数的余项估计 $|R_n|\le u_{n+1}$；一致收敛的定义 $\sup|R_n|\to0$。</p>`,
  think: R`<p>对每个固定 $x$，$\frac1{n+x}$ 递减趋于 0，是莱布尼茨型，余项不超过第一个被丢掉的项 $\frac1{n+1+x}$，而它 $\le\frac1{n+1}$ 与 $x$ 无关。</p>`, first: R`<p>写出余项估计。</p>`,
  steps: [['莱布尼茨型', R`对每个 $x\ge0$，$u_n(x)=\frac1{n+x}$ 关于 $n$ 单调递减且 → 0，级数收敛。`], ['余项', R`$|R_n(x)|\le u_{n+1}(x)=\frac{1}{n+1+x}\le\frac1{n+1}$。`], ['一致', R`$\sup\limits_{x\ge0}|R_n(x)|\le\frac{1}{n+1}\to0$，故一致收敛。`]],
  std: R`<p>证：对任意 $x\ge0$，$\left\{\frac1{n+x}\right\}$ 单调递减趋于 $0$，由莱布尼茨判别法级数收敛，且余项满足</p>$$|R_n(x)|\le\frac{1}{n+1+x}\le\frac{1}{n+1}.$$<p>于是 $\sup\limits_{x\ge0}|R_n(x)|\le\frac{1}{n+1}\to0$，所以级数在 $[0,+\infty)$ 上一致收敛。</p>`,
  trap: R`<p>这个级数一致收敛但不绝对收敛，所以不能用 M 判别法。</p>`, related: ['U3'] });

P({ id: 'U3', ch: '4.2', type: 'proof', lv: 3, src: '课件 4.2 练习 2', title: R`$\sum\frac1{n^x}$ 在 $(1,+\infty)$ 上不一致收敛`,
  q: R`证明 $\displaystyle\sum_{n=1}^\infty\frac1{n^x}$ 在 $x>1$ 上不一致收敛。`, ans: R`$\sup\limits_{x>1}R_n(x)=+\infty$`, tags: ['不一致收敛', '余项', '柯西准则'],
  meaning: R`<p>每个 $x>1$ 都收敛，但 $x$ 越靠近 1 收敛越慢，“慢”到无法一致。</p>`, point: R`<p>一致收敛 ⇔ $\sup|R_n(x)|\to0$；或柯西准则的否定。</p>`,
  think: R`<p>固定 $n$，让 $x\to1^+$，余项 $R_n(x)=\sum_{k>n}\frac1{k^x}$ 会接近调和级数的尾巴，那是无穷大。所以 $\sup R_n=+\infty$，不可能 → 0。</p>`, first: R`<p>写 $R_n(x)\ge\sum_{k=n+1}^{m}\frac1{k^x}$。</p>`,
  steps: [['取一段', R`对任意 $m>n$，$R_n(x)\ge\sum_{k=n+1}^{m}\frac1{k^x}$。`], ['令 x→1⁺', R`有限和关于 $x$ 连续，$\lim\limits_{x\to1^+}\sum_{k=n+1}^m\frac1{k^x}=\sum_{k=n+1}^m\frac1k$。`], ['上确界', R`所以 $\sup\limits_{x>1}R_n(x)\ge\sum_{k=n+1}^m\frac1k$ 对任意 $m$，而右边随 $m\to\infty$ 无界，故 $\sup R_n=+\infty$。`], ['结论', R`$\sup|R_n|\not\to0$，不一致收敛。`]],
  std: R`<p>证：对任意 $n$ 及 $m>n$，有 $\sup\limits_{x>1}R_n(x)\ge\lim\limits_{x\to1^+}\sum\limits_{k=n+1}^{m}\dfrac{1}{k^x}=\sum\limits_{k=n+1}^{m}\dfrac1k$。由调和级数发散，右端当 $m\to\infty$ 时无界，故 $\sup\limits_{x>1}|R_n(x)|=+\infty$，不趋于 $0$，所以级数在 $(1,+\infty)$ 上不一致收敛。</p>
<p>（柯西准则写法：$\sum\limits_{k=n+1}^{2n}\frac1{k^x}\ge\frac{n}{(2n)^x}$，取 $x_n=1+\frac1n$，则 $\frac{n}{(2n)^{x_n}}=\frac12(2n)^{-1/n}\to\frac12$。）</p>`,
  trap: R`<p>在 $[a,+\infty)$（$a>1$）上它是一致收敛的（M 判别法 $\frac1{n^a}$），问题只出在 1 附近。</p>`, related: ['U2'] });

/* ================= 4.3 幂级数 ================= */
P({ id: 'W0', ch: '4.3', type: 'calc', lv: 1, src: '补充热身', title: R`$\sum\frac{x^n}{n\cdot3^n}$ 的收敛域`,
  q: R`求幂级数 $\displaystyle\sum_{n=1}^\infty\frac{x^n}{n\cdot3^n}$ 的收敛域。`, ans: R`$[-3,3)$`, tags: ['收敛半径', '收敛域', '端点'], vis: 'power-line',
  meaning: R`<p>问 $x$ 取哪些值时级数收敛。</p>`, point: R`<p>$R=\lim\left|\frac{a_n}{a_{n+1}}\right|$；端点单独代入判断。</p>`,
  think: R`<p>先比值求 $R=3$；再把 $x=3$（得 $\sum\frac1n$，发散）和 $x=-3$（得 $\sum\frac{(-1)^n}{n}$，收敛）代入。</p>`, first: R`<p>写 $a_n=\frac{1}{n3^n}$。</p>`,
  steps: [['半径', R`$R=\lim\frac{a_n}{a_{n+1}}=\lim\frac{(n+1)3^{n+1}}{n3^n}=3$。`], ['x=3', R`$\sum\frac{3^n}{n3^n}=\sum\frac1n$，发散。`], ['x=−3', R`$\sum\frac{(-1)^n}{n}$，莱布尼茨收敛。`], ['结论', R`收敛域 $[-3,3)$。`]],
  ladder: [[R`$\sum x^n$ 的收敛域？`, R`$(-1,1)$，端点都发散。`], [R`$\sum\frac{x^n}{n}$ 的收敛域？`, R`$[-1,1)$`], [R`原题：把 $x$ 换成 $\frac x3$`, R`$\frac x3\in[-1,1)$ ⇒ $x\in[-3,3)$`]],
  std: R`<p>解：$R=\lim\limits_{n\to\infty}\left|\dfrac{a_n}{a_{n+1}}\right|=\lim\limits_{n\to\infty}\dfrac{3(n+1)}{n}=3$。当 $x=3$ 时级数为 $\sum\frac1n$，发散；当 $x=-3$ 时级数为 $\sum\frac{(-1)^n}{n}$，由莱布尼茨判别法收敛。故收敛域为 $[-3,3)$。</p>`,
  trap: R`<p>收敛域（含端点情况）和收敛区间（开区间）不同，看清题目问哪个。</p>`, related: ['W1'] });

P({ id: 'W1', ch: '4.3', type: 'calc', lv: 2, src: '课件 4.3 练习 1', title: R`缺项幂级数 $\sum n2^{\frac\pi2}x^{3n-1}$ 的收敛域`,
  q: R`求级数 $\displaystyle\sum_{n=1}^\infty n\,2^{\frac\pi2}x^{3n-1}$ 的收敛域。`, ans: R`$(-1,1)$`, tags: ['缺项', '比值法', '收敛域'],
  meaning: R`<p>只有 $x^2,x^5,x^8,\dots$ 这些次数，是“缺项”幂级数。</p>`, point: R`<p>缺项时对整个通项用比值法。</p>`,
  think: R`<p>系数公式 $\frac{a_n}{a_{n+1}}$ 不能直接用（很多系数是 0）。对 $u_n(x)=n2^{\pi/2}x^{3n-1}$ 算 $\left|\frac{u_{n+1}}{u_n}\right|=\frac{n+1}{n}|x|^3\to|x|^3$。</p>`, first: R`<p>写 $\left|\frac{u_{n+1}(x)}{u_n(x)}\right|$。</p>`,
  steps: [['比值', R`$\left|\frac{u_{n+1}}{u_n}\right|=\frac{n+1}{n}|x|^3\to|x|^3$。`], ['区间', R`$|x|^3<1$ 即 $|x|<1$ 时收敛；$|x|>1$ 时发散。`], ['端点', R`$x=\pm1$：$|u_n|=n2^{\pi/2}\not\to0$，发散。`], ['结论', R`收敛域 $(-1,1)$。`]],
  std: R`<p>解：记 $u_n(x)=n2^{\frac\pi2}x^{3n-1}$，则 $\lim\left|\dfrac{u_{n+1}(x)}{u_n(x)}\right|=|x|^3$。当 $|x|<1$ 时绝对收敛，$|x|>1$ 时发散；$x=\pm1$ 时通项不趋于 $0$，发散。故收敛域为 $(-1,1)$。</p>`,
  trap: R`<p>课件印的是 $2^{\frac\pi2}$（常数）。如果你的题目实际是 $2^{\frac n2}$，同样方法得 $\sqrt2|x|^3<1$，即 $|x|<2^{-\frac16}$，端点同样发散。</p>`, related: ['W0'] });

P({ id: 'W2', ch: '4.3', type: 'calc', lv: 1, src: '补充热身', title: R`求和函数 $\sum nx^{n-1}$`,
  q: R`求 $\displaystyle\sum_{n=1}^\infty nx^{n-1}$ 的和函数，并求 $\displaystyle\sum_{n=1}^\infty\frac{n}{2^{n}}$。`, ans: R`$\frac{1}{(1-x)^2}\ (|x|<1)$；$\sum\frac n{2^n}=2$`, tags: ['和函数', '逐项求导'],
  meaning: R`<p>把无穷级数写成一个简单函数。</p>`, point: R`<p>$\sum x^n=\frac1{1-x}$；逐项求导。</p>`,
  think: R`<p>$nx^{n-1}=(x^n)'$，所以 $\sum nx^{n-1}=\big(\sum x^n\big)'=\big(\frac1{1-x}\big)'$。第二问：$\sum\frac{n}{2^n}=\frac12\sum n\big(\frac12\big)^{n-1}$。</p>`, first: R`<p>认出 $nx^{n-1}=(x^n)'$。</p>`,
  steps: [['收敛域', R`$R=1$，$x=\pm1$ 时通项不 → 0，收敛域 $(-1,1)$。`], ['逐项求导', R`$S(x)=\sum_{n=1}^\infty(x^n)'=\Big(\sum_{n=0}^\infty x^n\Big)'=\Big(\frac1{1-x}\Big)'=\frac1{(1-x)^2}$。`], ['代值', R`$\sum\frac{n}{2^n}=\frac12S\big(\frac12\big)=\frac12\cdot4=2$。`]],
  std: R`<p>解：收敛域为 $(-1,1)$。在 $(-1,1)$ 内逐项求导，</p>$$S(x)=\sum_{n=1}^\infty nx^{n-1}=\Big(\sum_{n=0}^\infty x^n\Big)'=\Big(\frac1{1-x}\Big)'=\frac{1}{(1-x)^2}.$$<p>于是 $\sum\limits_{n=1}^\infty\dfrac{n}{2^n}=\dfrac12S\Big(\dfrac12\Big)=2$。</p>`,
  trap: R`<p>逐项求导后求和从 $n=0$ 还是 $n=1$ 开始要注意（常数项导数为 0）。</p>`, related: ['W3'] });

P({ id: 'W3', ch: '4.3', type: 'calc', lv: 2, src: '课件 4.3 练习 2', title: R`$\sum\frac{(-1)^{n-1}}{(2n-1)(2n+1)}$ 的和`,
  q: R`求级数 $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n-1}}{(2n-1)(2n+1)}$ 的和。`, ans: R`$\frac{\pi-2}{4}$`, tags: ['裂项', 'arctan展开', '数项级数求和'],
  meaning: R`<p>求一个具体的数。</p>`, point: R`<p>裂项；$\arctan1=\frac\pi4=\sum\frac{(-1)^n}{2n+1}$（arctan 展开式在 $x=1$ 处成立）。</p>`,
  think: R`<p>分母两个因子相差 2 → 裂项 $\frac12\big(\frac1{2n-1}-\frac1{2n+1}\big)$。拆成两个交错级数，都和 $1-\frac13+\frac15-\cdots=\frac\pi4$ 有关。</p>`, first: R`<p>裂项。</p>`,
  steps: [['裂项', R`$\frac{1}{(2n-1)(2n+1)}=\frac12\Big(\frac1{2n-1}-\frac1{2n+1}\Big)$。`], ['已知和', R`$\arctan x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{2n+1}$ 在 $x=1$ 处收敛，得 $1-\frac13+\frac15-\cdots=\frac\pi4$。`], ['第一部分', R`$\sum_{n=1}^\infty\frac{(-1)^{n-1}}{2n-1}=1-\frac13+\frac15-\cdots=\frac\pi4$。`], ['第二部分', R`$\sum_{n=1}^\infty\frac{(-1)^{n-1}}{2n+1}=\frac13-\frac15+\cdots=1-\frac\pi4$。`], ['合并', R`$S=\frac12\Big[\frac\pi4-\big(1-\frac\pi4\big)\Big]=\frac12\Big(\frac\pi2-1\Big)=\frac{\pi-2}{4}$。`]],
  std: R`<p>解：由 $\arctan x=\sum\limits_{n=0}^\infty\dfrac{(-1)^nx^{2n+1}}{2n+1}\ (|x|\le1)$ 得 $\sum\limits_{n=1}^\infty\dfrac{(-1)^{n-1}}{2n-1}=\dfrac\pi4$，$\sum\limits_{n=1}^\infty\dfrac{(-1)^{n-1}}{2n+1}=1-\dfrac\pi4$。两个级数都收敛，故</p>$$\sum_{n=1}^\infty\frac{(-1)^{n-1}}{(2n-1)(2n+1)}=\frac12\Big[\frac\pi4-\Big(1-\frac\pi4\Big)\Big]=\frac{\pi-2}{4}.$$`,
  trap: R`<p>拆成两个级数前要说明两个都收敛，才能相减。</p>`, related: ['W4', 'W2'] });

P({ id: 'W4', ch: '4.3', type: 'calc', lv: 2, src: '课件 4.3 练习 3', title: R`$\arctan\frac{2x}{1-x^2}$ 展开成幂级数`,
  q: R`将 $f(x)=\arctan\dfrac{2x}{1-x^2}$ 在 $x=0$ 处展开为幂级数。`, ans: R`$2\sum\limits_{n=0}^\infty\frac{(-1)^n}{2n+1}x^{2n+1}\ (|x|<1)$`, tags: ['函数展开', '先求导再积分'],
  meaning: R`<p>把函数写成 $\sum a_nx^n$。</p>`, point: R`<p>先求导得到能展开的 $\frac1{1+x^2}$，再逐项积分。</p>`,
  think: R`<p>直接展开很难。求导：$f'(x)=\frac{2}{1+x^2}$（化简后很干净），而 $\frac1{1+x^2}=\sum(-1)^nx^{2n}$，积分回去，$f(0)=0$。</p>`, first: R`<p>求 $f'(x)$。</p>`,
  steps: [['求导', R`$u=\frac{2x}{1-x^2}$，$u'=\frac{2(1+x^2)}{(1-x^2)^2}$，$1+u^2=\frac{(1+x^2)^2}{(1-x^2)^2}$，所以 $f'=\frac{u'}{1+u^2}=\frac{2}{1+x^2}$。`], ['展开', R`$f'(x)=2\sum_{n=0}^\infty(-1)^nx^{2n}$，$|x|<1$。`], ['积分', R`$f(x)=f(0)+\int_0^xf'(t)dt=2\sum_{n=0}^\infty\frac{(-1)^n}{2n+1}x^{2n+1}$，$|x|<1$。`]],
  std: R`<p>解：$f'(x)=\dfrac{2}{1+x^2}=2\sum\limits_{n=0}^\infty(-1)^nx^{2n}\ (|x|<1)$，又 $f(0)=0$，逐项积分得</p>$$f(x)=\int_0^xf'(t)\,dt=2\sum_{n=0}^\infty\frac{(-1)^n}{2n+1}x^{2n+1},\quad|x|<1.$$`,
  trap: R`<p>$x=\pm1$ 时 $f$ 无定义，所以范围是开区间 $|x|<1$（也就是 $f(x)=2\arctan x$ 在 $|x|<1$ 上）。</p>`, related: ['W3'] });
})();
