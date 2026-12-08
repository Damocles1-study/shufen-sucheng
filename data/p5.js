/* 课件例题精选：原来题库没收录的经典例题，同样分步精讲 */
(function () {
const R = SF.R, P = SF.P;
const cob = (f, x0, k) => { const pts = [[x0, 0]]; let x = x0; for (let i = 0; i < k; i++) { const y = f(x); pts.push([x, y]); pts.push([y, y]); x = y; } return pts; };
const curve = (fx, fy, t0, t1, n) => { const pts = []; n = n || 30; for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n; pts.push([fx(t), fy(t)]); } return pts; };

/* ================= 1.2 例 2 ================= */
const f4 = x => 4 * (1 + x) / (4 + x);
const r5base = [['ax'], ['f', 'x', 0, 4.9, 'g'], ['f', '4*(1+x)/(4+x)', 0, 4.9, 'b'], ['tx', 4.2, 4.6, 'y=x', 's'], ['tx', 3.0, 2.95, 'y=f(x)', 's'], ['dot', 2, 2]];
P({ id: 'R5', ch: '1.2', type: 'proof', lv: 2, cw: true, src: '课件 1.2 例 2', title: R`$x_{n+1}=\frac{c(1+x_n)}{c+x_n}$：分三种起点讨论`,
  q: R`设 $c>1$，$x_1>0$，$x_{n+1}=\dfrac{c(1+x_n)}{c+x_n}$。证明 $\{x_n\}$ 收敛并求 $\lim\limits_{n\to\infty}x_n$。`,
  ans: R`$\sqrt c$`, tags: ['递推', '单调有界', '分类讨论', '课件例题'],
  meaning: R`<p>每一项都由上一项“喂”进函数 $f(x)=\frac{c(1+x)}{c+x}$ 得到。问：不管第一项从哪里出发，最后都会停在哪？</p><div class="say"><i class="mm-slot" data-mood="think"></i><div class="bubble"><b>墨墨：</b>像调热水器：水温高了往下调、低了往上调，最后总会停在你设定的温度 $\sqrt c$。起点不同，只是“从上往下”还是“从下往上”靠近而已。</div></div>`,
  point: R`<p>递推数列四步模板（有界→单调→收敛→取极限）；<b>$f$ 单调递增</b>时数列一定单调；需要按 $x_1$ 和不动点的大小<b>分类讨论</b>。</p>`,
  think: R`<p>①先猜：$A=f(A)\Rightarrow A(c+A)=c(1+A)\Rightarrow A^2=c$，正根 $\sqrt c$。②分离常数 $f(x)=1+\frac{(c-1)x}{c+x}$ 或直接求导 $f'(x)=\frac{c(c-1)}{(c+x)^2}>0$：$f$ 递增。③$f$ 递增的递推，<span class="hl">起点在不动点上方就一直在上方、并且往下走</span>；在下方就一直在下方、往上走。所以分三种情况写。</p>`,
  first: R`<p>草稿纸上先写 $f'(x)=\frac{c(c-1)}{(c+x)^2}>0$ 和 $x_{n+1}-x_n=\frac{c-x_n^2}{c+x_n}$，这两行是整题的发动机。</p>`,
  story: [
    { v: [0, 5, 0, 5], cap: '画 y=x 与 y=f(x)（以 c=4 为例），交点 (2,2) 就是 √c', ops: r5base.concat([['tx', 2.1, 1.6, '(√c,√c)', 's']]) },
    { v: [0, 5, 0, 5], cap: '起点在上方（x₁=4.5）：台阶往左下走，单调减、被 √c 挡住', ops: r5base.concat([['pg', cob(f4, 4.5, 4), 'r']]) },
    { v: [0, 5, 0, 5], cap: '起点在下方（x₁=0.3）：台阶往右上走，单调增、被 √c 挡住', ops: r5base.concat([['pg', cob(f4, 0.3, 4), 'r']]) }
  ],
  steps: [
    ['准备两个式子', R`$f(x)=\frac{c(1+x)}{c+x}$，$f'(x)=\frac{c(c+x)-c(1+x)}{(c+x)^2}=\frac{c(c-1)}{(c+x)^2}>0$，$f$ 在 $(0,+\infty)$ 递增；且 $x>0\Rightarrow f(x)>0$，所以 $x_n>0$。另有 $$x_{n+1}-x_n=\frac{c+cx_n-cx_n-x_n^2}{c+x_n}=\frac{c-x_n^2}{c+x_n}.$$`, R`商的求导法则；$c>1$ 保证 $f'>0$。“作差看符号”是判断单调最直接的方法。`],
    ['情况 1：x₁=√c', R`$f(\sqrt c)=\frac{c(1+\sqrt c)}{c+\sqrt c}=\sqrt c$，所以 $x_n\equiv\sqrt c$，极限就是 $\sqrt c$。`, R`不动点：$f(A)=A$ 时数列是常数列。`],
    ['情况 2：x₁>√c（有界）', R`归纳：若 $x_n>\sqrt c$，由 $f$ 递增，$x_{n+1}=f(x_n)>f(\sqrt c)=\sqrt c$。所以对一切 $n$，$x_n>\sqrt c$（有下界）。`, R`数学归纳法 + 单调函数保持大小关系：$a>b\Rightarrow f(a)>f(b)$。`, { v: [0, 5, 0, 5], cap: '上方出发：永远落在 √c 上方', ops: r5base.concat([['pg', cob(f4, 4.5, 4), 'r'], ['ln', 0, 2, 4.9, 2, 'rd']]) }],
    ['情况 2：单调 + 收敛', R`$x_n>\sqrt c\Rightarrow c-x_n^2<0\Rightarrow x_{n+1}-x_n<0$，数列单调递减。单调递减有下界 ⇒ 收敛，设极限为 $A\ge\sqrt c>0$。`, R`单调有界定理。不等式取极限：$x_n>\sqrt c\Rightarrow A\ge\sqrt c$（严格号变不严格）。`],
    ['情况 3：0<x₁<√c', R`同理归纳得 $0<x_n<\sqrt c$，于是 $x_{n+1}-x_n=\frac{c-x_n^2}{c+x_n}>0$，单调递增有上界 ⇒ 收敛，$A\in(0,\sqrt c]$。`, R`与情况 2 完全对称，考场上可以写“同理”，但要写出结论的方向（递增、有上界）。`, { v: [0, 5, 0, 5], cap: '下方出发：永远在 √c 下方往上爬', ops: r5base.concat([['pg', cob(f4, 0.3, 4), 'r'], ['ln', 0, 2, 4.9, 2, 'rd']]) }],
    ['取极限求值', R`在递推式两边令 $n\to\infty$：$A=\frac{c(1+A)}{c+A}\Rightarrow A^2=c$，又 $A>0$，故 $A=\sqrt c$。三种情况结论一致：$\lim x_n=\sqrt c$。`, R`极限的四则运算（分母 $c+A\ne0$）；舍去负根。`]
  ],
  ladder: [
    [R`热身：$x_1=1$，$x_{n+1}=\frac{2(1+x_n)}{2+x_n}$（$c=2$），猜极限。`, R`$A^2=2$，$A=\sqrt2$。$x_1=1<\sqrt2$，数列递增。`],
    [R`若 $x_1=3$、$c=4$，数列是增还是减？`, R`$x_1=3>\sqrt4=2$，$x_2-x_1=\frac{4-9}{7}<0$，递减，极限 2。`],
    [R`原题：一般的 $c>1$ 和任意 $x_1>0$。`, R`按 $x_1$ 与 $\sqrt c$ 的大小分三种情况，见分步详解。`]
  ],
  std: R`<p>证：记 $f(x)=\frac{c(1+x)}{c+x}$（$x>0$），则 $f(x)>0$，$f'(x)=\frac{c(c-1)}{(c+x)^2}>0$，$f$ 单调递增；且 $x_{n+1}-x_n=\frac{c-x_n^2}{c+x_n}$。</p>
<p>(1) 若 $x_1=\sqrt c$，则 $x_n\equiv\sqrt c$。</p>
<p>(2) 若 $x_1>\sqrt c$：设 $x_n>\sqrt c$，则 $x_{n+1}=f(x_n)>f(\sqrt c)=\sqrt c$，由归纳法 $x_n>\sqrt c\ (\forall n)$；从而 $x_{n+1}-x_n<0$，$\{x_n\}$ 单调递减且有下界，故收敛。</p>
<p>(3) 若 $0<x_1<\sqrt c$：同理 $0<x_n<\sqrt c$，$\{x_n\}$ 单调递增且有上界，故收敛。</p>
<p>设 $\lim x_n=A$，则 $A>0$。对递推式两边取极限得 $A=\frac{c(1+A)}{c+A}$，即 $A^2=c$，所以 $\lim\limits_{n\to\infty}x_n=\sqrt c$。</p>`,
  trap: R`<ul><li>只写“设极限为 $A$，解得 $\sqrt c$”而不证存在，至少扣一半。</li><li>忘了讨论 $x_1=\sqrt c$ 这种情况（虽然简单，也要写一句）。</li><li>若 $0<c<1$，$f$ 变成递减，数列会左右摆动，这个模板就不适用了（要用压缩映像）。</li></ul>`,
  related: ['R1', 'R2', 'R3'] });

/* ================= 1.4 例 3 ================= */
P({ id: 'C8', ch: '1.4', type: 'proof', lv: 3, cw: true, src: '课件 1.4 例 3', title: R`$f(f(x))=x$ 且 $f(0)=0,f(1)=1$ ⇒ $f(x)=x$`,
  q: R`设 $f:[0,1]\to[0,1]$ 连续，$f(0)=0$，$f(1)=1$，且 $f(f(x))=x$ 对一切 $x\in[0,1]$ 成立。证明 $f(x)=x$。`,
  ans: R`先证 $f$ 一一对应 ⇒ 严格单调（递增），再用反证法`, tags: ['连续函数', '介值定理', '单调', '反证法', '课件例题'],
  meaning: R`<p>“做两次 $f$ 就回到原地”——$f$ 是自己的逆。题目要你证明：在这些条件下，$f$ 只能是“什么都不做”的那个函数 $y=x$。</p><div class="say"><i class="mm-slot" data-mood="think"></i><div class="bubble"><b>墨墨：</b>像一个开关：按两下回到原状。如果它是“只会往一个方向拧”的旋钮（单调递增），那按一下不可能拧到别处去——不然按第二下会拧得更远，回不来。</div></div>`,
  point: R`<p>①$f(f(x))=x$ ⇒ $f$ 是单射（一一对应）；②<b>连续 + 单射 ⇒ 严格单调</b>（用介值定理反证）；③递增函数保持大小关系，配合反证法。</p>`,
  think: R`<p>①要证 $f(x)=x$，反面是“某点 $f(x_0)>x_0$ 或 $<x_0$”，想推出矛盾，需要一个“保持大小”的工具 → 单调性。②单调性从哪来？$f(f(x))=x$ 说明 $f$ 不会把两个点送到同一处（单射）；连续的单射函数不能“先升后降”，否则介值定理会给出两个点同一个值。③$f(0)<f(1)$ 定下方向：递增。</p>`,
  first: R`<p>先写一行：若 $f(x_1)=f(x_2)$，则 $x_1=f(f(x_1))=f(f(x_2))=x_2$。单射到手。</p>`,
  steps: [
    ['单射', R`若 $f(x_1)=f(x_2)$，则两边再作用 $f$：$x_1=f(f(x_1))=f(f(x_2))=x_2$。所以 $x_1\ne x_2\Rightarrow f(x_1)\ne f(x_2)$。`, R`单射的定义；把 $f$ 作用在等式两边是常用技巧。`],
    ['连续单射 ⇒ 严格单调', R`若 $f$ 不单调，存在 $x_1<x_2<x_3$ 使 $f(x_2)$ 比两边都大（或都小）。不妨设 $f(x_2)>\max\{f(x_1),f(x_3)\}$，取 $r$ 满足 $\max\{f(x_1),f(x_3)\}<r<f(x_2)$。由介值定理，$\exists s\in(x_1,x_2)$、$t\in(x_2,x_3)$ 使 $f(s)=f(t)=r$，与单射矛盾。`, R`介值定理：连续函数取到两个值之间的一切值。“山峰”两侧必有等高点。`, { v: [0, 3.3, 0, 1.3], cap: '不单调 = 有个“山峰”：同一高度 r 会被碰到两次', ops: [['ax'], ['f', '0.3+0.8*sin(PI*x/3)', 0.2, 2.9, 'b'], ['ln', 0, 0.85, 3.2, 0.85, 'rd'], ['dot', 0.75, 0.3 + 0.8 * Math.sin(Math.PI * 0.75 / 3), 'r'], ['dot', 2.25, 0.3 + 0.8 * Math.sin(Math.PI * 2.25 / 3), 'r'], ['tx', 3.1, 0.92, 'r', 'ri'], ['bub', 1.5, 1.22, '两点同值 ⇒ 非单射']] }],
    ['确定方向', R`$f(0)=0<1=f(1)$，所以 $f$ 严格单调递增。`, R`严格单调只有增、减两种，看两个端点就能定。`],
    ['反证：f(x₀)>x₀', R`假设存在 $x_0$ 使 $f(x_0)>x_0$。$f$ 递增，两边作用 $f$：$f(f(x_0))>f(x_0)$，即 $x_0>f(x_0)$，矛盾。`, R`递增函数保持不等号方向：$a>b\Rightarrow f(a)>f(b)$。`, { v: [0, 1.1, 0, 1.1], cap: '若点在 y=x 上方，再走一次 f 会更往上，回不到原点', ops: [['ax'], ['f', 'x', 0, 1.05, 'g'], ['dot', 0.4, 0.62, 'r'], ['ln', 0.4, 0.4, 0.4, 0.62, 'r'], ['tx', 0.45, 0.66, 'f(x₀)>x₀ ?', 'sr'], ['fx', '矛盾！']] }],
    ['反证：f(x₀)<x₀', R`同理，若 $f(x_0)<x_0$，则 $x_0=f(f(x_0))<f(x_0)$，矛盾。所以对一切 $x$，$f(x)=x$。`, R`两个方向都排除，只剩相等。`]
  ],
  std: R`<p>证：(1) 若 $f(x_1)=f(x_2)$，则 $x_1=f(f(x_1))=f(f(x_2))=x_2$，故 $f$ 为单射。</p>
<p>(2) 若 $f$ 不是单调函数，则存在 $x_1<x_2<x_3$，使 $f(x_2)>\max\{f(x_1),f(x_3)\}$ 或 $f(x_2)<\min\{f(x_1),f(x_3)\}$。以前者为例，取 $r$ 满足 $\max\{f(x_1),f(x_3)\}<r<f(x_2)$，由介值定理存在 $s\in(x_1,x_2)$，$t\in(x_2,x_3)$ 使 $f(s)=f(t)=r$，与单射矛盾。后者同理。故 $f$ 严格单调；又 $f(0)<f(1)$，所以 $f$ 严格递增。</p>
<p>(3) 若存在 $x_0$ 使 $f(x_0)>x_0$，则 $x_0=f(f(x_0))>f(x_0)$，矛盾；若 $f(x_0)<x_0$，则 $x_0=f(f(x_0))<f(x_0)$，矛盾。所以 $f(x)=x,\ \forall x\in[0,1]$。</p>`,
  trap: R`<ul><li>“连续单射 ⇒ 单调”这一步是整题的核心，不能只写“显然”。</li><li>反证时两种情况都要写。</li></ul>`,
  related: ['C3', 'C4'] });

/* ================= 2.2 例 1 ================= */
P({ id: 'M9', ch: '2.2', type: 'proof', lv: 2, cw: true, src: '课件 2.2 例 1', title: R`广义罗尔：两端极限相等 ⇒ $f'(\xi)=0$`,
  q: R`设 $(a,b)$ 为有限或无限区间，$f$ 在 $(a,b)$ 内可微，且 $\lim\limits_{x\to a^+}f(x)=\lim\limits_{x\to b^-}f(x)=A$（$A$ 有限或为 $\pm\infty$）。证明：存在 $\xi\in(a,b)$ 使 $f'(\xi)=0$。`,
  ans: R`$f\equiv A$ 时显然；否则取 $f(x_0)\ne A$，用介值定理找两点等高，再用罗尔`, tags: ['罗尔定理', '介值定理', '广义罗尔', '课件例题'],
  meaning: R`<p>普通罗尔定理要求“闭区间、两端函数值相等”。这里区间可能是开的、甚至无穷长，两端只有<b>极限</b>相等。结论照样成立。</p><div class="say"><i class="mm-slot" data-mood="happy"></i><div class="bubble"><b>墨墨：</b>早上从山脚出发、晚上回到同样的高度（哪怕是“无限远处才回到”），中途一定有一刻在“平地”上走（斜率为 0）。</div></div>`,
  point: R`<p>罗尔定理；连续函数的介值定理；函数极限的定义（“靠近端点时函数值接近 $A$”）。这是 M7、M8 用到的“广义罗尔定理”本体。</p>`,
  think: R`<p>①想用罗尔，缺的是“两个函数值相等的点”。②如果 $f$ 不恒等于 $A$，找一个点 $x_0$ 使 $f(x_0)>A$（不妨）。③两端都趋于 $A$，比 $f(x_0)$ 低；取一个夹在中间的高度 $\mu$，左右两段各用一次介值定理，就得到两个等高点 $x_1<x_0<x_2$。④在 $[x_1,x_2]$ 上用罗尔。</p>`,
  first: R`<p>分类：$f\equiv A$（直接 $f'\equiv0$）和 $f\not\equiv A$；后者写“不妨设 $f(x_0)>A$”。</p>`,
  steps: [
    ['平凡情况', R`若 $f(x)\equiv A$（$A$ 有限），则 $f'(x)\equiv0$，任取 $\xi$ 即可。`, R`常数函数导数为 0。`],
    ['找一个“高点”', R`否则存在 $x_0\in(a,b)$ 使 $f(x_0)\ne A$，不妨设 $f(x_0)>A$（$A=-\infty$ 时任取 $x_0$ 即可）。`, R`“不妨设”：$f(x_0)<A$ 时考虑 $-f$，完全对称。`],
    ['夹一个高度 μ', R`任取 $\mu$ 满足 $A<\mu<f(x_0)$。由 $\lim\limits_{x\to a^+}f=A<\mu$，存在 $x'\in(a,x_0)$ 使 $f(x')<\mu$；同理存在 $x''\in(x_0,b)$ 使 $f(x'')<\mu$。`, R`函数极限的保号性：极限小于 $\mu$ ⇒ 足够靠近端点时函数值也小于 $\mu$。`, { v: [0, 4, 0, 1.4], cap: '两端都往 A 靠，中间有个高点；横线 y=μ 夹在中间', ops: [['ax', { o: false }], ['f', '0.25+1*exp(-(x-1.6)*(x-1.6)*1.3)', 0.05, 3.95, 'b'], ['ln', 0, 0.25, 4, 0.25, 'gd'], ['tx', 3.95, 0.12, 'A', 'iR'], ['ln', 0, 0.75, 4, 0.75, 'rd'], ['tx', 3.95, 0.82, 'μ', 'riR'], ['dot', 1.6, 1.25], ['tx', 1.6, 1.33, 'x₀', 'sc']] }],
    ['介值定理找等高点', R`$f$ 在 $[x',x_0]$ 和 $[x_0,x'']$ 上连续（可微 ⇒ 连续），由介值定理存在 $x_1\in(x',x_0)$、$x_2\in(x_0,x'')$ 使 $f(x_1)=f(x_2)=\mu$。`, R`介值定理；可导一定连续。`, { v: [0, 4, 0, 1.4], cap: '横线与曲线左右各交一次：得到等高的 x₁、x₂', ops: [['ax', { o: false }], ['f', '0.25+1*exp(-(x-1.6)*(x-1.6)*1.3)', 0.05, 3.95, 'b'], ['ln', 0, 0.75, 4, 0.75, 'rd'], ['dot', 1.6 - Math.sqrt(Math.log(2) / 1.3), 0.75, 'r'], ['dot', 1.6 + Math.sqrt(Math.log(2) / 1.3), 0.75, 'r'], ['tx', 1.6 - Math.sqrt(Math.log(2) / 1.3), 0.58, 'x₁', 'sc'], ['tx', 1.6 + Math.sqrt(Math.log(2) / 1.3), 0.58, 'x₂', 'sc']] }],
    ['罗尔定理', R`$f$ 在 $[x_1,x_2]$ 上满足罗尔定理条件，存在 $\xi\in(x_1,x_2)\subset(a,b)$ 使 $f'(\xi)=0$。`, R`罗尔定理：闭区间连续、开区间可导、端点等值。`]
  ],
  std: R`<p>证：若 $f(x)\equiv A$，结论显然。否则存在 $x_0\in(a,b)$ 使 $f(x_0)\ne A$，不妨设 $f(x_0)>A$。任取 $\mu$ 满足 $A<\mu<f(x_0)$。由 $\lim\limits_{x\to a^+}f(x)=\lim\limits_{x\to b^-}f(x)=A<\mu$，存在 $x'\in(a,x_0)$，$x''\in(x_0,b)$，使 $f(x')<\mu$，$f(x'')<\mu$。由 $f$ 的连续性及介值定理，存在 $x_1\in(x',x_0)$，$x_2\in(x_0,x'')$，使 $f(x_1)=f(x_2)=\mu$。对 $f$ 在 $[x_1,x_2]$ 上应用罗尔定理，存在 $\xi\in(x_1,x_2)\subset(a,b)$，使 $f'(\xi)=0$。（$A=\pm\infty$ 时同样可取 $x_0$ 与 $\mu$，推理不变。）</p>`,
  trap: R`<ul><li>不能直接说“$f(a)=f(b)$，由罗尔定理”——端点处可能没有定义。</li><li>“可微 ⇒ 连续”要点明，介值定理才能用。</li></ul>`,
  related: ['M7', 'M8', 'M3'] });

/* ================= 2.2 例 4 ================= */
P({ id: 'M10', ch: '2.2', type: 'proof', lv: 3, cw: true, src: '课件 2.2 例 4', title: R`$f(b)-2f(\frac{a+b}2)+f(a)=\frac{(b-a)^2}{4}f''(c)$`,
  q: R`设 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内二阶可导。证明：存在 $c\in(a,b)$，使 $$f(b)-2f\Big(\frac{a+b}2\Big)+f(a)=\frac{(b-a)^2}{4}f''(c).$$`,
  ans: R`令 $h=\frac{b-a}2$，$\varphi(x)=f(x+h)-f(x)$，对 $\varphi$ 用一次拉格朗日，再对 $f'$ 用一次`, tags: ['拉格朗日中值定理', '二阶差分', '辅助函数', '课件例题'],
  meaning: R`<p>左边是“二阶差分”：等距三个点 $a,\ \frac{a+b}2,\ b$ 上，(右段的增量) − (左段的增量)。右边是二阶导数乘步长平方。它说：<b>增量的增量 ≈ 二阶导 × 步长²</b>。</p><div class="say"><i class="mm-slot" data-mood="happy"></i><div class="bubble"><b>墨墨：</b>开车时，前半小时走的路和后半小时走的路之差，取决于你“踩了多少油门”（加速度 = 二阶导）。</div></div>`,
  point: R`<p>两次拉格朗日中值定理（一次对差函数 $\varphi$，一次对 $f'$）；把左边拆成两段增量之差是关键观察。</p>`,
  think: R`<p>①把左边拆开：$[f(b)-f(m)]-[f(m)-f(a)]$，$m=\frac{a+b}2$，两段等长 $h$。②两段写成同一个形式：$f(x+h)-f(x)$ 分别在 $x=m$ 和 $x=a$ 处取值。③于是设 $\varphi(x)=f(x+h)-f(x)$，左边 $=\varphi(m)-\varphi(a)$，对 $\varphi$ 用拉格朗日得 $\varphi'(\xi)h$。④$\varphi'(\xi)=f'(\xi+h)-f'(\xi)$ 又是增量，再用一次拉格朗日。</p>`,
  first: R`<p>写 $h=\frac{b-a}2$，$m=a+h$，把左边改写成 $[f(m+h)-f(m)]-[f(a+h)-f(a)]$。</p>`,
  steps: [
    ['拆成两段增量', R`记 $h=\frac{b-a}2$，$m=\frac{a+b}2=a+h$，则 $$\text{左边}=[f(m+h)-f(m)]-[f(a+h)-f(a)].$$`, R`代数改写：$b=m+h$，$m=a+h$。看到“$-2f(\text{中点})$”就拆成两个差。`, { v: [-0.1, 2.3, -0.1, 1.6], cap: '三个等距点，左段增量与右段增量', ops: [['ax', { o: false }], ['f', '0.1+0.3*x*x', 0, 2.1, 'b'], ['dot', 0.2, 0.112], ['dot', 1.1, 0.463], ['dot', 2.0, 1.3], ['ln', 0.2, 0.112, 1.1, 0.112, 'gd'], ['ln', 1.1, 0.112, 1.1, 0.463, 'r'], ['ln', 1.1, 0.463, 2.0, 0.463, 'gd'], ['ln', 2.0, 0.463, 2.0, 1.3, 'rb'], ['tx', 0.2, -0.05, 'a', 'ic'], ['tx', 1.1, -0.05, 'm', 'ic'], ['tx', 2.0, -0.05, 'b', 'ic']] }],
    ['造辅助函数', R`令 $\varphi(x)=f(x+h)-f(x)$，$x\in[a,m]$。则 $\varphi$ 在 $[a,m]$ 上连续、在 $(a,m)$ 内可导，且左边 $=\varphi(m)-\varphi(a)$。`, R`把“相同形式”的两个式子看成同一个函数在两点的值；$x\in(a,m)$ 时 $x+h\in(m,b)$，都在可导范围内。`],
    ['第一次拉格朗日', R`存在 $\xi\in(a,m)$，使 $\varphi(m)-\varphi(a)=\varphi'(\xi)\,h=[f'(\xi+h)-f'(\xi)]\,h$。`, R`拉格朗日中值定理：$\varphi(m)-\varphi(a)=\varphi'(\xi)(m-a)$，$m-a=h$。`],
    ['第二次拉格朗日', R`$f'$ 在 $[\xi,\xi+h]$ 上可导（$f$ 二阶可导），存在 $c\in(\xi,\xi+h)\subset(a,b)$，使 $f'(\xi+h)-f'(\xi)=f''(c)\,h$。`, R`对导函数 $f'$ 再用一次拉格朗日。`],
    ['合起来', R`左边 $=f''(c)h^2=\frac{(b-a)^2}{4}f''(c)$。`, R`$h^2=\big(\frac{b-a}2\big)^2$。`]
  ],
  std: R`<p>证：记 $h=\frac{b-a}{2}$，令 $\varphi(x)=f(x+h)-f(x)$，$x\in[a,a+h]$，则 $\varphi$ 在 $[a,a+h]$ 上连续，在 $(a,a+h)$ 内可导，且</p>$$f(b)-2f\Big(\frac{a+b}2\Big)+f(a)=\varphi(a+h)-\varphi(a).$$<p>由拉格朗日中值定理，存在 $\xi\in(a,a+h)$，使</p>$$\varphi(a+h)-\varphi(a)=\varphi'(\xi)h=[f'(\xi+h)-f'(\xi)]h.$$<p>再对 $f'$ 在 $[\xi,\xi+h]$ 上应用拉格朗日中值定理，存在 $c\in(\xi,\xi+h)\subset(a,b)$，使 $f'(\xi+h)-f'(\xi)=f''(c)h$。所以</p>$$f(b)-2f\Big(\frac{a+b}2\Big)+f(a)=f''(c)h^2=\frac{(b-a)^2}{4}f''(c).$$`,
  trap: R`<ul><li>$\varphi$ 的定义域只能取 $[a,a+h]$，否则 $x+h$ 会跑出 $[a,b]$。</li><li>两次中值点不同（$\xi$ 和 $c$），别用同一个字母。</li></ul>`,
  related: ['M5', 'T0', 'T2'] });

/* ================= 3.2 例 1 ================= */
const g7base = [['ax'], ['reg', 'sqrt(max(0,2*x-x*x))', 'sqrt(2*x)', 0, 2, 'tone'], ['f', 'sqrt(2*x)', 0, 2.25, 'b'], ['f', 'sqrt(max(0,2*x-x*x))', 0, 2, 'b', 120], ['ln', 2, 0, 2, 2, 'b'], ['tx', 1.2, 1.85, 'y=√(2ax)', 's'], ['tx', 2.02, -0.12, '2a', 's'], ['tx', 1, -0.12, 'a', 's']];
const yA = 0.85, pl = yA * yA / 2, cl = 1 - Math.sqrt(1 - yA * yA), cr = 1 + Math.sqrt(1 - yA * yA);
P({ id: 'G7', ch: '3.2', type: 'calc', lv: 2, cw: true, src: '课件 3.2 例 1', title: R`换序：圆与抛物线之间，要切成三块`,
  q: R`改变二次积分的次序：$\displaystyle\int_0^{2a}dx\int_{\sqrt{2ax-x^2}}^{\sqrt{2ax}}f(x,y)\,dy$（$a>0$，$f$ 连续）。`,
  ans: R`$\int_0^a dy\int_{\frac{y^2}{2a}}^{a-\sqrt{a^2-y^2}}f\,dx+\int_0^a dy\int_{a+\sqrt{a^2-y^2}}^{2a}f\,dx+\int_a^{2a}dy\int_{\frac{y^2}{2a}}^{2a}f\,dx$`, tags: ['交换积分次序', '画区域', '分块', '课件例题'],
  meaning: R`<p>现在是“先 $y$ 后 $x$”（竖着穿）：下边界是上半圆 $y=\sqrt{2ax-x^2}$，上边界是抛物线 $y=\sqrt{2ax}$。要改成“先 $x$ 后 $y$”（横着穿）。</p><div class="say"><i class="mm-slot" data-mood="think"></i><div class="bubble"><b>墨墨：</b>像切一块中间挖了个半圆洞的蛋糕：竖着切每刀都是一整条；横着切，低处的刀会被洞截成两段，所以要分块。</div></div>`,
  point: R`<p>交换积分次序的通法：<b>画区域 → 换方向穿线 → 在“进出边界变化”的地方分块</b>。圆 $y=\sqrt{2ax-x^2}$ 解出 $x=a\pm\sqrt{a^2-y^2}$，抛物线解出 $x=\frac{y^2}{2a}$。</p>`,
  think: R`<p>①边界化成标准形：$y=\sqrt{2ax-x^2}\iff(x-a)^2+y^2=a^2\ (y\ge0)$，是以 $(a,0)$ 为心的上半圆；$y=\sqrt{2ax}\iff x=\frac{y^2}{2a}$。②画图看横线：$y$ 从 0 到 $2a$。③$y\in[a,2a]$ 时横线在圆的上方，只碰抛物线和直线 $x=2a$；$y\in[0,a]$ 时横线穿过半圆，被切成左、右两段。所以一共三块。</p>`,
  first: R`<p>先画图：半圆（圆心 $(a,0)$，半径 $a$）、抛物线 $x=\frac{y^2}{2a}$、直线 $x=2a$，标出三个交点 $(0,0)$、$(2a,0)$、$(2a,2a)$。</p>`,
  steps: [
    ['画区域', R`$D=\{0\le x\le2a,\ \sqrt{2ax-x^2}\le y\le\sqrt{2ax}\}$：半圆上方、抛物线下方、直线 $x=2a$ 左侧。`, R`二重积分换序第一步：把内外层限翻译成不等式组，再画图。`, { v: [-0.2, 2.45, -0.25, 2.25], cap: '原次序：竖线从半圆进、从抛物线出', ops: g7base.concat([['vs', 1.4, 'sqrt(2*x-x*x)', 'sqrt(2*x)', 'g']]) }],
    ['边界改写成 x=…', R`抛物线：$x=\frac{y^2}{2a}$；半圆：$(x-a)^2=a^2-y^2\Rightarrow x=a\pm\sqrt{a^2-y^2}$（左半 “−”，右半 “+”）。`, R`横着穿时要用“$x$ 是 $y$ 的函数”表示左右边界；圆解出来有两支。`],
    ['上块：a≤y≤2a', R`横线在半圆上方，从抛物线 $x=\frac{y^2}{2a}$ 进，从 $x=2a$ 出：$\int_a^{2a}dy\int_{y^2/(2a)}^{2a}f\,dx$。`, R`分块的位置：进出边界“换人”的地方（这里是 $y=a$，半圆最高点）。`, { v: [-0.2, 2.45, -0.25, 2.25], cap: 'y>a：一刀到底，从抛物线到 x=2a', ops: g7base.concat([['ln', 0, 1, 2.3, 1, 'd'], ['hs', 1.5, 'y*y/2', '2', 'r']]) }],
    ['下面两块：0≤y≤a', R`横线被半圆截成两段：左段从 $x=\frac{y^2}{2a}$ 到 $x=a-\sqrt{a^2-y^2}$；右段从 $x=a+\sqrt{a^2-y^2}$ 到 $x=2a$。`, R`同一条横线穿过“挖洞”的区域时会进出两次，就要拆成两个积分。`, { v: [-0.2, 2.45, -0.25, 2.25], cap: 'y<a：被半圆截成左右两段', ops: g7base.concat([['ln', 0, 1, 2.3, 1, 'd'], ['ln', pl - 0.08, yA, cl + 0.08, yA, 'rb'], ['ln', cr - 0.05, yA, 2.1, yA, 'rba'], ['dot', pl, yA, 'r'], ['dot', cl, yA, 'r'], ['dot', cr, yA, 'r'], ['dot', 2, yA, 'r']]) }],
    ['写出结果', R`$$\text{原式}=\int_0^a dy\int_{\frac{y^2}{2a}}^{a-\sqrt{a^2-y^2}}f\,dx+\int_0^a dy\int_{a+\sqrt{a^2-y^2}}^{2a}f\,dx+\int_a^{2a}dy\int_{\frac{y^2}{2a}}^{2a}f\,dx.$$`, R`区域可加性：$\iint_D=\iint_{D_1}+\iint_{D_2}+\iint_{D_3}$。`]
  ],
  std: R`<p>解：积分区域 $D=\{(x,y)\mid0\le x\le2a,\ \sqrt{2ax-x^2}\le y\le\sqrt{2ax}\}$，它由上半圆 $(x-a)^2+y^2=a^2$、抛物线 $y^2=2ax$ 及直线 $x=2a$ 围成。用直线 $y=a$ 将 $D$ 分为三块：</p>
<p>$D_1=\{a\le y\le2a,\ \frac{y^2}{2a}\le x\le2a\}$，$D_2=\{0\le y\le a,\ \frac{y^2}{2a}\le x\le a-\sqrt{a^2-y^2}\}$，$D_3=\{0\le y\le a,\ a+\sqrt{a^2-y^2}\le x\le2a\}$。故</p>
$$\text{原式}=\int_0^a dy\int_{\frac{y^2}{2a}}^{a-\sqrt{a^2-y^2}}f(x,y)dx+\int_0^a dy\int_{a+\sqrt{a^2-y^2}}^{2a}f(x,y)dx+\int_a^{2a}dy\int_{\frac{y^2}{2a}}^{2a}f(x,y)dx.$$`,
  trap: R`<ul><li>漏掉右下那一小块（半圆右边到 $x=2a$）。</li><li>圆解出 $x$ 时左右两支的正负号搞反。</li><li>答卷一定要画图，阅卷老师按图给过程分。</li></ul>`,
  related: ['G0', 'G2', 'G3'] });

/* ================= 3.2 例 6 ================= */
const g8poly = [].concat(
  curve(y => y * y, y => y, 1, Math.cbrt(3)),
  curve(y => 3 / y, y => y, Math.cbrt(3), Math.cbrt(9)),
  curve(y => y * y / 3, y => y, Math.cbrt(9), Math.cbrt(3)),
  curve(y => 1 / y, y => y, Math.cbrt(3), 1));
const g8curves = [['ax'], ['f', '1/x', 0.35, 2.6, 'g'], ['f', '3/x', 1.15, 2.6, 'g'], ['f', 'sqrt(x)', 0, 2.6, 'g'], ['f', 'sqrt(3*x)', 0, 2.25, 'g'], ['tx', 2.35, 0.32, 'xy=1', 's'], ['tx', 2.3, 1.45, 'xy=3', 's'], ['tx', 2.2, 1.75, 'y²=x', 's'], ['tx', 1.0, 2.25, 'y²=3x', 's']];
P({ id: 'G8', ch: '3.2', type: 'calc', lv: 2, cw: true, src: '课件 3.2 例 6', title: R`换元把“曲边四边形”变成正方形：$\iint\frac{3x}{y^2+xy^3}$`,
  q: R`计算 $\displaystyle I=\iint_D\frac{3x}{y^2+xy^3}\,dxdy$，其中 $D$ 是由曲线 $xy=1$，$xy=3$，$y^2=x$，$y^2=3x$ 所围成的有界闭区域。`,
  ans: R`$\frac23\ln2$`, tags: ['二重积分换元', '雅可比行列式', '课件例题'],
  meaning: R`<p>区域四条边是两条双曲线、两条抛物线，用直角坐标写上下限会非常痛苦。但四条边恰好两两是“$xy=$常数”和“$\frac{y^2}{x}=$常数”。</p><div class="say"><i class="mm-slot" data-mood="happy"></i><div class="bubble"><b>墨墨：</b>换一副“眼镜”看世界：戴上 $u=xy,\ v=\frac{y^2}x$ 这副眼镜，弯弯曲曲的四边形就变成了规规矩矩的正方形。</div></div>`,
  point: R`<p>二重积分换元公式 $\iint_Df\,dxdy=\iint_{D'}f\cdot|J|\,dudv$；技巧：$J=\frac{\partial(x,y)}{\partial(u,v)}=\dfrac1{\frac{\partial(u,v)}{\partial(x,y)}}$，不必反解 $x,y$。</p>`,
  think: R`<p>①边界“成对”出现：$xy=1,3$ 与 $\frac{y^2}{x}=1,3$ ⇒ 令 $u=xy$，$v=\frac{y^2}x$，新区域就是 $[1,3]\times[1,3]$。②反解 $x,y$ 麻烦，就先算 $\frac{\partial(u,v)}{\partial(x,y)}$ 再取倒数。③被积函数也要用 $u,v$ 表示：分母 $y^2+xy^3=y^2(1+xy)$。</p>`,
  first: R`<p>写下 $u=xy$，$v=\frac{y^2}x$，立刻标出 $D'=\{1\le u\le3,\ 1\le v\le3\}$。</p>`,
  steps: [
    ['看出换元', R`边界 $xy=1,xy=3$；$y^2=x\iff\frac{y^2}x=1$，$y^2=3x\iff\frac{y^2}{x}=3$。令 $u=xy,\ v=\frac{y^2}x$，则 $D\to D'=\{1\le u\le3,\ 1\le v\le3\}$。`, R`换元的选取：让每对边界变成“$u$=常数”“$v$=常数”。`, { v: [0, 2.6, 0, 2.6], cap: '原区域：四条曲线围成的“曲边四边形”', ops: g8curves.concat([['pg', g8poly, 'bz', 'tone']]) }],
    ['算雅可比', R`$$\frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}y&x\\-\frac{y^2}{x^2}&\frac{2y}{x}\end{vmatrix}=\frac{2y^2}{x}+\frac{y^2}{x}=\frac{3y^2}{x}=3v,$$ 所以 $|J|=\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac{1}{3v}$。`, R`反函数的雅可比互为倒数：$\frac{\partial(x,y)}{\partial(u,v)}\cdot\frac{\partial(u,v)}{\partial(x,y)}=1$。`],
    ['被积函数换掉', R`$$\frac{3x}{y^2+xy^3}=\frac{3x}{y^2(1+xy)}=\frac{3}{\frac{y^2}{x}(1+xy)}=\frac{3}{v(1+u)}.$$`, R`分母提公因式 $y^2$，再凑出 $\frac{y^2}{x}$。`],
    ['在正方形上积分', R`$$I=\iint_{D'}\frac{3}{v(1+u)}\cdot\frac{1}{3v}\,dudv=\int_1^3\frac{du}{1+u}\int_1^3\frac{dv}{v^2}=\ln\frac42\cdot\Big(1-\frac13\Big)=\frac23\ln2.$$`, R`矩形区域上被积函数可分离 ⇒ 二重积分 = 两个定积分之积。`, { v: [0, 3.6, 0, 3.6], cap: '新区域：正方形 1≤u≤3、1≤v≤3', ops: [['ax', { x: 'u', y: 'v' }], ['pg', [[1, 1], [3, 1], [3, 3], [1, 3]], 'bz', 'tone'], ['tx', 1, 0.75, '1', 'sc'], ['tx', 3, 0.75, '3', 'sc'], ['tx', 0.75, 2.95, '3', 'sc'], ['fx', '变方了！']] }]
  ],
  std: R`<p>解：作变换 $u=xy,\ v=\frac{y^2}{x}$，则 $D$ 变为 $D'=\{(u,v)\mid1\le u\le3,\ 1\le v\le3\}$。且</p>$$\frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}y&x\\-\frac{y^2}{x^2}&\frac{2y}{x}\end{vmatrix}=\frac{3y^2}{x}=3v,\qquad\text{故 }J=\frac{1}{3v}.$$<p>又 $\frac{3x}{y^2+xy^3}=\frac{3}{v(1+u)}$，所以</p>$$I=\iint_{D'}\frac{3}{v(1+u)}\cdot\frac1{3v}dudv=\int_1^3\frac{du}{1+u}\int_1^3\frac{dv}{v^2}=\ln2\cdot\frac23=\frac23\ln2.$$`,
  trap: R`<ul><li>$J$ 是 $\frac{\partial(x,y)}{\partial(u,v)}$，算的是另一个就要取倒数，别直接乘 $3v$。</li><li>雅可比要取绝对值（这里 $v>0$ 不影响）。</li></ul>`,
  related: ['G4', 'G1'] });

/* ================= 3.3 例 2 ================= */
P({ id: 'K5', ch: '3.3', type: 'calc', lv: 1, cw: true, src: '课件 3.3 例 2', title: R`轮换对称：$\oint_Lx^2ds$，$L$ 为球面与平面的交线`,
  q: R`计算 $\displaystyle\oint_Lx^2\,ds$，其中 $L$：$x^2+y^2+z^2=a^2$，$x+y+z=0$。`,
  ans: R`$\frac{2\pi a^3}{3}$`, tags: ['第一类曲线积分', '轮换对称', '课件例题'],
  meaning: R`<p>$L$ 是过球心的平面切球得到的<b>大圆</b>，半径 $a$，周长 $2\pi a$。要把 $x^2$ 沿这个圆“加起来”。</p><div class="say"><i class="mm-slot" data-mood="happy"></i><div class="bubble"><b>墨墨：</b>三个人平分一块披萨：$x,y,z$ 在这条曲线上地位完全一样，所以 $x^2,y^2,z^2$ 各分到三分之一，而它们的和恰好是常数 $a^2$。</div></div>`,
  point: R`<p>轮换对称性：曲线方程把 $x,y,z$ 互换后不变 ⇒ $\oint x^2ds=\oint y^2ds=\oint z^2ds$；第一类曲线积分里可以把曲线方程代入被积函数；$\oint_Lds$ = 弧长。</p>`,
  think: R`<p>①直接参数化这个倾斜的圆很麻烦。②观察：两个方程都关于 $x,y,z$ 轮换对称。③于是 $\oint x^2=\frac13\oint(x^2+y^2+z^2)$，而在 $L$ 上 $x^2+y^2+z^2=a^2$，一下子变成求弧长。</p>`,
  first: R`<p>写：由轮换对称性 $\oint_Lx^2ds=\oint_Ly^2ds=\oint_Lz^2ds$。</p>`,
  steps: [
    ['轮换对称', R`把 $x,y,z$ 互换，$L$ 的两个方程都不变，所以 $\oint_Lx^2ds=\oint_Ly^2ds=\oint_Lz^2ds$。`, R`积分区域（曲线）关于变量轮换对称时，被积函数换名积分值不变。`],
    ['凑成常数', R`$\oint_Lx^2ds=\frac13\oint_L(x^2+y^2+z^2)ds=\frac13\oint_La^2ds$。`, R`第一类曲线积分的被积函数只在曲线上取值，可以用曲线方程 $x^2+y^2+z^2=a^2$ 代入。`],
    ['弧长', R`平面 $x+y+z=0$ 过球心，$L$ 是半径为 $a$ 的大圆，$\oint_Lds=2\pi a$。故原式 $=\frac{a^2}{3}\cdot2\pi a=\frac{2\pi a^3}{3}$。`, R`$\oint_Lds$ = 曲线长度；过球心的截面圆半径等于球半径。`, { v: [-1.3, 1.3, -1.1, 1.1], cap: '平面过球心 ⇒ 交线是大圆，半径 a', ops: [['ci', 0, 0, 1, 'b'], ['pg', (function () { const p = []; for (let i = 0; i <= 48; i++) { const t = i / 48 * Math.PI * 2; p.push([Math.cos(t), 0.38 * Math.sin(t)]); } return p; })(), 'r'], ['dot', 0, 0], ['ln', 0, 0, 1, 0, 'd'], ['tx', 0.45, 0.08, 'a', 'i'], ['tx', -0.95, 0.5, 'L', 'rbi']] }]
  ],
  std: R`<p>解：由于 $L$ 的方程关于 $x,y,z$ 具有轮换对称性，有 $\oint_Lx^2ds=\oint_Ly^2ds=\oint_Lz^2ds$，故</p>$$\oint_Lx^2ds=\frac13\oint_L(x^2+y^2+z^2)ds=\frac{a^2}{3}\oint_Lds=\frac{a^2}{3}\cdot2\pi a=\frac{2\pi a^3}{3}.$$<p>（$L$ 为过球心的平面截球面所得的大圆，周长 $2\pi a$。）</p>`,
  trap: R`<ul><li>轮换对称要两个方程都对称才能用。</li><li>把 $a^2$ 代入只对第一类曲线积分成立（被积函数在曲线上取值）。</li></ul>`,
  related: ['K1', 'S1'] });

/* ================= 3.4 例 3 ================= */
P({ id: 'S4', ch: '3.4', type: 'calc', lv: 2, cw: true, src: '课件 3.4 例 3', title: R`球坐标算 $\iint_\Sigma\frac{dS}{\sqrt{x^2+y^2+(z+a)^2}}$`,
  q: R`计算 $\displaystyle I=\iint_\Sigma\frac{dS}{\sqrt{x^2+y^2+(z+a)^2}}$，其中 $\Sigma$ 是以原点为中心、$a\ (a>0)$ 为半径的上半球面。`,
  ans: R`$2\pi a(2-\sqrt2)$`, tags: ['第一类曲面积分', '球面参数化', '课件例题'],
  meaning: R`<p>分母是球面上的点到“南极” $(0,0,-a)$ 的距离。题目要把“$\frac1{\text{距离}}$”在上半球面上加起来。</p><div class="say"><i class="mm-slot" data-mood="think"></i><div class="bubble"><b>墨墨：</b>站在南极看北半球：每一小块“离你多远”，就按 $\frac1{\text{距离}}$ 记分。球面上用“纬度 $\varphi$、经度 $\theta$”标位置最方便——就像地球仪。</div></div>`,
  point: R`<p>球面参数方程 $x=a\sin\varphi\cos\theta,\ y=a\sin\varphi\sin\theta,\ z=a\cos\varphi$；面积元 $dS=a^2\sin\varphi\,d\varphi d\theta$；在球面上 $x^2+y^2+z^2=a^2$ 可代入化简。</p>`,
  think: R`<p>①分母里的 $x^2+y^2$ 可以用球面方程换成 $a^2-z^2$：$x^2+y^2+(z+a)^2=2a^2+2az$，只和 $z$ 有关。②只和 $z$（也就是 $\varphi$）有关 ⇒ 用球坐标，$\theta$ 方向直接得 $2\pi$。③剩下关于 $\varphi$ 的积分用换元 $t=\cos\varphi$。</p>`,
  first: R`<p>写出上半球面的参数范围：$0\le\varphi\le\frac\pi2$，$0\le\theta\le2\pi$，以及 $dS=a^2\sin\varphi\,d\varphi d\theta$。</p>`,
  steps: [
    ['参数化', R`$\Sigma$：$x=a\sin\varphi\cos\theta,\ y=a\sin\varphi\sin\theta,\ z=a\cos\varphi$，$\varphi\in[0,\frac\pi2]$，$\theta\in[0,2\pi]$；$dS=a^2\sin\varphi\,d\varphi d\theta$。`, R`球面面积元 $dS=\sqrt{EG-F^2}\,d\varphi d\theta=a^2\sin\varphi\,d\varphi d\theta$（课件公式）。`, { v: [-1.4, 1.4, -1.2, 1.3], cap: '侧视：上半球面 + 南极点 (0,0,−a)', ops: [['ln', -1.3, 0, 1.3, 0, 'g'], ['arc', 0, 0, 1, 0, 180, 'b'], ['arc', 0, 0, 1, 180, 360, 'gd'], ['dot', 0, -1, 'r'], ['tx', 0.08, -1.1, '(0,0,−a)', 'sr'], ['dot', 0.6, 0.8], ['ln', 0, -1, 0.6, 0.8, 'rd'], ['ln', 0, 0, 0.6, 0.8, 'g'], ['arc', 0, 0, 0.3, 53, 90, ''], ['tx', 0.1, 0.42, 'φ', 'i'], ['tx', 0.4, -0.1, '距离', 'sr']] }],
    ['化简分母', R`$x^2+y^2+(z+a)^2=(x^2+y^2+z^2)+2az+a^2=2a^2+2a^2\cos\varphi$。`, R`曲面积分中被积函数只在曲面上取值，可用 $x^2+y^2+z^2=a^2$ 代入。`],
    ['写成二次积分', R`$$I=\int_0^{2\pi}d\theta\int_0^{\pi/2}\frac{a^2\sin\varphi}{a\sqrt{2+2\cos\varphi}}d\varphi=2\pi a\int_0^{\pi/2}\frac{\sin\varphi}{\sqrt{2+2\cos\varphi}}d\varphi.$$`, R`被积函数与 $\theta$ 无关，$\theta$ 方向积分直接得 $2\pi$。`],
    ['算定积分', R`令 $t=\cos\varphi$，$dt=-\sin\varphi\,d\varphi$，$\varphi:0\to\frac\pi2$ 对应 $t:1\to0$：$$\int_0^1\frac{dt}{\sqrt{2+2t}}=\sqrt{2+2t}\,\Big|_0^1=2-\sqrt2.$$ 所以 $I=2\pi a(2-\sqrt2)$。`, R`凑微分 / 换元：$\int\frac{dt}{\sqrt{2+2t}}=\sqrt{2+2t}+C$。`]
  ],
  std: R`<p>解：上半球面 $\Sigma$：$x=a\sin\varphi\cos\theta,\ y=a\sin\varphi\sin\theta,\ z=a\cos\varphi$，$0\le\varphi\le\frac\pi2,\ 0\le\theta\le2\pi$，$dS=a^2\sin\varphi\,d\varphi d\theta$。在 $\Sigma$ 上 $x^2+y^2+(z+a)^2=2a^2+2a^2\cos\varphi$，故</p>$$I=\int_0^{2\pi}d\theta\int_0^{\frac\pi2}\frac{a^2\sin\varphi}{\sqrt{2a^2+2a^2\cos\varphi}}d\varphi=2\pi a\int_0^{\frac\pi2}\frac{\sin\varphi\,d\varphi}{\sqrt{2+2\cos\varphi}}=-2\pi a\sqrt{2+2\cos\varphi}\,\Big|_0^{\frac\pi2}=2\pi a(2-\sqrt2).$$`,
  trap: R`<ul><li>$dS$ 漏掉 $\sin\varphi$ 或 $a^2$。</li><li>上半球面 $\varphi$ 只到 $\frac\pi2$，不是 $\pi$。</li></ul>`,
  related: ['S1', 'S2'] });

/* ================= 4.1 例 4 ================= */
P({ id: 'Q4', ch: '4.1', type: 'calc', lv: 3, cw: true, src: '课件 4.1 例 4', title: R`$a_n=\big(1-\frac{p\ln n}{n}\big)^n$：$a_n\sim\frac1{n^p}$`,
  q: R`设 $a_n=\Big(1-\dfrac{p\ln n}{n}\Big)^n$，讨论级数 $\sum\limits_{n=1}^\infty a_n$ 的敛散性。`,
  ans: R`$p>1$ 收敛，$p\le1$ 发散`, tags: ['极限比较判别法', 'p 级数', '等价无穷小', '课件例题'],
  meaning: R`<p>通项长得像 $(1-\frac{\text{小量}}{n})^n$，很像 $e^{-\text{某个东西}}$。如果能看出它“差不多等于” $\frac1{n^p}$，就能和 p 级数比较。</p><div class="say"><i class="mm-slot" data-mood="think"></i><div class="bubble"><b>墨墨：</b>认亲戚：$a_n$ 穿了件复杂的外套，脱掉一看，原来就是 p 级数家的 $\frac1{n^p}$。证明“它俩是亲戚”，就是证 $n^pa_n\to1$。</div></div>`,
  point: R`<p>极限形式的比较判别法：$\lim\frac{a_n}{b_n}=1$ ⇒ 同敛散；p 级数 $\sum\frac1{n^p}$：$p>1$ 收敛；$\ln(1+t)=t+O(t^2)$。</p>`,
  think: R`<p>①粗看：$\big(1-\frac{p\ln n}{n}\big)^n\approx e^{-p\ln n}=n^{-p}$。②要严格：证 $\lim n^pa_n=1$，取对数：$\ln(n^pa_n)=p\ln n+n\ln\big(1-\frac{p\ln n}n\big)$。③记 $t=\frac{p\ln n}{n}\to0$，$n\ln(1-t)=-nt+O(nt^2)=-p\ln n+O\big(\frac{\ln^2n}{n}\big)$，两项抵消后余下 → 0。</p>`,
  first: R`<p>写目标：证明 $\lim\limits_{n\to\infty}n^pa_n=1$，然后用比较判别法。</p>`,
  steps: [
    ['取对数', R`$\ln(n^pa_n)=p\ln n+n\ln\Big(1-\frac{p\ln n}{n}\Big)$（$n$ 充分大时括号内为正）。`, R`证 $b_n\to1$ 常转化为证 $\ln b_n\to0$；$\frac{\ln n}n\to0$，所以 $n$ 大时底数为正。`],
    ['泰勒展开', R`记 $t_n=\frac{p\ln n}{n}\to0$。$\ln(1-t)=-t-\frac{t^2}{2}+o(t^2)$，所以 $$n\ln(1-t_n)=-p\ln n-\frac{p^2\ln^2n}{2n}+o\Big(\frac{\ln^2 n}{n}\Big).$$`, R`$\ln(1+u)$ 的二阶展开；$nt_n^2=\frac{p^2\ln^2n}{n}$。`],
    ['极限为 0', R`$\ln(n^pa_n)=-\frac{p^2\ln^2n}{2n}+o\Big(\frac{\ln^2n}{n}\Big)\to0$，因为 $\frac{\ln^2n}{n}\to0$。所以 $n^pa_n\to1$，即 $a_n\sim\frac{1}{n^p}$。`, R`“对数比幂函数慢”：$\frac{\ln^kn}{n^\alpha}\to0$（$\alpha>0$）。`],
    ['比较判别', R`由极限比较判别法，$\sum a_n$ 与 $\sum\frac1{n^p}$ 同敛散：$p>1$ 时收敛，$p\le1$ 时发散。`, R`极限比较判别法 + p 级数结论。（$p\le0$ 时 $a_n\not\to0$，更是发散。）`, { v: [0, 12, 0, 1.1], cap: 'aₙ 与 1/nᵖ 的点几乎重合（图中 p=1.5）', ops: [['ax', { x: 'n', y: '' }], ['f', 'pow(x,-1.5)', 1, 12, 'g'], ['dot', 3, Math.pow(1 - 1.5 * Math.log(3) / 3, 3), 'r'], ['dot', 5, Math.pow(1 - 1.5 * Math.log(5) / 5, 5), 'r'], ['dot', 8, Math.pow(1 - 1.5 * Math.log(8) / 8, 8), 'r'], ['dot', 11, Math.pow(1 - 1.5 * Math.log(11) / 11, 11), 'r'], ['tx', 4.5, 0.7, '灰线 1/nᵖ，红点 aₙ', 's']] }]
  ],
  std: R`<p>解：当 $n$ 充分大时 $0<\frac{p\ln n}{n}<1$。由 $\ln(1-t)=-t-\frac{t^2}{2}+o(t^2)\ (t\to0)$，得</p>$$\ln(n^pa_n)=p\ln n+n\ln\Big(1-\frac{p\ln n}{n}\Big)=-\frac{p^2\ln^2n}{2n}+o\Big(\frac{\ln^2n}{n}\Big)\to0\quad(n\to\infty),$$<p>故 $\lim\limits_{n\to\infty}n^pa_n=1$，即 $a_n\sim\frac1{n^p}$。由比较判别法的极限形式，$\sum a_n$ 当 $p>1$ 时收敛，当 $p\le1$ 时发散。</p>`,
  trap: R`<ul><li>不能直接写“$\big(1-\frac{p\ln n}{n}\big)^n\to e^{-p\ln n}$”——右边还依赖 $n$，这不是极限式，要用 $n^pa_n\to1$ 表达。</li><li>展开只到一阶会得到 $0+$“看不清的余项”，要展到二阶说明余项 → 0。</li></ul>`,
  related: ['Q0', 'Q1'] });

/* ================= 4.1 例 2 ================= */
P({ id: 'Q5', ch: '4.1', type: 'proof', lv: 3, cw: true, src: '课件 4.1 例 2', title: R`$\sum a_n$ 发散 ⇒ $\sum\frac{a_n}{S_n}$ 也发散（柯西准则）`,
  q: R`设 $a_n>0$，$S_n=\sum\limits_{k=1}^na_k$，级数 $\sum\limits_{n=1}^\infty a_n=+\infty$。证明 $\sum\limits_{n=1}^\infty\dfrac{a_n}{S_n}$ 发散。`,
  ans: R`$\sum_{k=n+1}^{n+p}\frac{a_k}{S_k}\ge1-\frac{S_n}{S_{n+p}}>\frac12$（$p$ 充分大），违反柯西准则`, tags: ['柯西收敛准则', '正项级数', '放缩', '课件例题'],
  meaning: R`<p>$\frac{a_n}{S_n}$ 是“第 $n$ 项占到目前为止总和的比例”。总和会无限变大，每一项占的比例越来越小——但这些比例加起来依然是无穷大。</p><div class="say"><i class="mm-slot" data-mood="think"></i><div class="bubble"><b>墨墨：</b>存钱罐：每天往里放一点，记下“今天放的占罐子总额的百分比”。罐子越来越满，百分比越来越小，可是只要罐子能无限变满，这些百分比加起来也会无限大。</div></div>`,
  point: R`<p>级数的柯西收敛准则（否定形式）：存在 $\eps_0>0$，对任意 $N$，都有一段 $\sum_{k=n+1}^{n+p}$ 的和 $\ge\eps_0$ ⇒ 发散；放缩技巧：把每个分母换成最大的 $S_{n+p}$。</p>`,
  think: R`<p>①直接比较找不到合适的对象 → 想到用柯西准则看“一段的和”。②一段 $\sum_{k=n+1}^{n+p}\frac{a_k}{S_k}$ 里分母各不相同，统一放成最大的 $S_{n+p}$（分数变小）。③分子加起来正好是 $S_{n+p}-S_n$，结果是 $1-\frac{S_n}{S_{n+p}}$，而 $S_{n+p}\to\infty$ 时它 → 1。</p>`,
  first: R`<p>写下：$\sum\limits_{k=n+1}^{n+p}\frac{a_k}{S_k}\ge\frac{a_{n+1}+\cdots+a_{n+p}}{S_{n+p}}$。</p>`,
  steps: [
    ['分母统一放大', R`$S_k$ 随 $k$ 递增（$a_k>0$），所以对 $n+1\le k\le n+p$ 有 $S_k\le S_{n+p}$，$$\sum_{k=n+1}^{n+p}\frac{a_k}{S_k}\ge\frac{\sum_{k=n+1}^{n+p}a_k}{S_{n+p}}=\frac{S_{n+p}-S_n}{S_{n+p}}=1-\frac{S_n}{S_{n+p}}.$$`, R`放缩：分母变大，分数变小；部分和之差 $S_{n+p}-S_n$ 正好是这一段的和。`],
    ['取 p 充分大', R`固定 $n$，因 $S_{n+p}\to+\infty\ (p\to\infty)$，存在 $p$ 使 $\frac{S_n}{S_{n+p}}<\frac12$，于是这一段的和 $>\frac12$。`, R`发散到 $+\infty$ 的定义：可以超过任何给定的数（这里超过 $2S_n$）。`],
    ['柯西准则否定', R`取 $\eps_0=\frac12$：对任意 $N$，取 $n>N$ 再取上述 $p$，都有 $\sum_{k=n+1}^{n+p}\frac{a_k}{S_k}>\eps_0$。由柯西准则，$\sum\frac{a_n}{S_n}$ 发散。`, R`柯西准则：级数收敛 ⇔ $\forall\eps,\exists N$，$n>N$ 时任意一段和 $<\eps$。`]
  ],
  std: R`<p>证：因 $a_n>0$，$S_n$ 单调递增且 $S_n\to+\infty$。对任意 $n,p\in\mathbb N^+$，</p>$$\sum_{k=n+1}^{n+p}\frac{a_k}{S_k}\ge\frac{1}{S_{n+p}}\sum_{k=n+1}^{n+p}a_k=\frac{S_{n+p}-S_n}{S_{n+p}}=1-\frac{S_n}{S_{n+p}}.$$<p>对任意 $n$，由 $\lim\limits_{p\to\infty}S_{n+p}=+\infty$，可取 $p$ 使 $\frac{S_n}{S_{n+p}}<\frac12$，此时 $\sum\limits_{k=n+1}^{n+p}\frac{a_k}{S_k}>\frac12$。取 $\eps_0=\frac12$，由柯西收敛准则知 $\sum\frac{a_n}{S_n}$ 发散。</p>`,
  trap: R`<ul><li>放缩方向：要证“和很大”，必须把分数往小里放（分母放大）。</li><li>$p$ 依赖于 $n$，这在柯西准则的否定里是允许的。</li></ul>`,
  related: ['Q1', 'Q3'] });

/* ================= 4.3 例 3 ================= */
P({ id: 'W5', ch: '4.3', type: 'calc', lv: 2, cw: true, src: '课件 4.3 例 3', title: R`$\sum\frac{x^{n^2}}{2^n}$ 的收敛域：用根值法`,
  q: R`求级数 $\sum\limits_{n=1}^\infty\dfrac{x^{n^2}}{2^n}$ 的收敛域。`,
  ans: R`$[-1,1]$`, tags: ['收敛域', '根值判别法', '缺项幂级数', '课件例题'],
  meaning: R`<p>$x$ 的指数是 $n^2$（1、4、9、16……），中间大量的项是空的——这是“缺项”级数，不能直接套 $R=\lim|\frac{a_n}{a_{n+1}}|$。</p><div class="say"><i class="mm-slot" data-mood="shock"></i><div class="bubble"><b>墨墨：</b>指数是 $n^2$，涨得比 $2^n$ 的“分母保护”快太多：只要 $|x|$ 比 1 大一丁点，$|x|^{n^2}$ 就会把 $2^n$ 碾碎。</div></div>`,
  point: R`<p>函数项级数用根值判别法求收敛域：对通项（带着 $x$）开 $n$ 次方；缺项级数的通用处理方法；端点单独判断。</p>`,
  think: R`<p>①系数公式失效 → 直接对 $|u_n(x)|$ 用根值法。②$\sqrt[n]{|u_n|}=\frac{|x|^{n}}{2}$，指数 $n^2$ 开 $n$ 次方变成 $n$。③看 $|x|^n$：$|x|<1$ 趋于 0，$|x|>1$ 趋于无穷，$|x|=1$ 时等于 $\frac12<1$。</p>`,
  first: R`<p>写 $\sqrt[n]{|u_n(x)|}=\sqrt[n]{\frac{|x|^{n^2}}{2^n}}=\frac{|x|^n}{2}$。</p>`,
  steps: [
    ['开 n 次方', R`$\sqrt[n]{|u_n(x)|}=\frac{|x|^{n^2/n}}{2}=\frac{|x|^n}{2}$。`, R`根值判别法；$(a^{n^2})^{1/n}=a^n$。`],
    ['分三种情况', R`$$\lim_{n\to\infty}\frac{|x|^n}2=\begin{cases}0,&|x|<1\\[2pt]\frac12,&|x|=1\\[2pt]+\infty,&|x|>1\end{cases}$$`, R`几何数列 $q^n$：$|q|<1$ 趋于 0，$|q|>1$ 趋于无穷。`],
    ['下结论', R`$|x|\le1$ 时根值极限 $<1$，级数（绝对）收敛；$|x|>1$ 时极限 $>1$，发散。收敛域为 $[-1,1]$。`, R`根值判别法：$\rho<1$ 收敛，$\rho>1$ 发散。端点 $|x|=1$ 也被这一步直接判掉了（$\rho=\frac12$）。`, { v: [-2.5, 2.5, -1, 1], h: 0.42, cap: '收敛域 [−1,1]：两个端点都收敛（实心）', ops: [['ln', -2.4, 0, 2.4, 0, 'a'], ['ln', -1, 0, 1, 0, 'b'], ['dot', -1, 0], ['dot', 1, 0], ['tx', -1, -0.45, '−1', 'sc'], ['tx', 1, -0.45, '1', 'sc'], ['tx', 0, 0.35, 'ρ<1 收敛', 'sc'], ['tx', 1.9, 0.35, '发散', 'sc'], ['tx', -1.9, 0.35, '发散', 'sc']] }]
  ],
  std: R`<p>解：记 $u_n(x)=\frac{x^{n^2}}{2^n}$，则</p>$$\lim_{n\to\infty}\sqrt[n]{|u_n(x)|}=\lim_{n\to\infty}\frac{|x|^n}{2}=\begin{cases}0,&|x|<1,\\\frac12,&|x|=1,\\+\infty,&|x|>1.\end{cases}$$<p>由根值判别法，级数在 $|x|\le1$ 时收敛，在 $|x|>1$ 时发散，故收敛域为 $[-1,1]$。</p>`,
  trap: R`<ul><li>套用 $\lim|\frac{a_n}{a_{n+1}}|$ 会出错（大部分系数是 0）。</li><li>别忘了端点：这里根值法在 $|x|=1$ 时给出 $\frac12$，已经说明收敛。</li></ul>`,
  related: ['W0', 'W1'] });

/* ================= 4.3 例 6 ================= */
P({ id: 'W6', ch: '4.3', type: 'calc', lv: 2, cw: true, src: '课件 4.3 例 6', title: R`$\sum\limits_{n\ge2}(-1)^n\frac{x^n}{n(n-1)}$：两次逐项积分求和`,
  q: R`求级数 $\dfrac{x^2}{2\cdot1}-\dfrac{x^3}{3\cdot2}+\cdots+(-1)^n\dfrac{x^n}{n(n-1)}+\cdots$ 在 $|x|<1$ 内的和函数。`,
  ans: R`$S(x)=(1+x)\ln(1+x)-x$`, tags: ['和函数', '逐项积分', '等比级数', '课件例题'],
  meaning: R`<p>分母 $n(n-1)$ 像是“被积分了两次”留下的痕迹（$\int x^{n-2}\to\frac{x^{n-1}}{n-1}\to\frac{x^n}{n(n-1)}$）。所以从一个会求和的等比级数出发，积分两次就能凑出来。</p><div class="say"><i class="mm-slot" data-mood="happy"></i><div class="bubble"><b>墨墨：</b>倒着看更清楚：把 $S(x)$ 求两次导，分母就被“吃掉”了，只剩一个等比级数 $\frac1{1+x}$。所以反过来积分两次就行。</div></div>`,
  point: R`<p>幂级数在收敛区间内可以逐项积分、逐项求导；等比级数 $\sum(-1)^nx^n=\frac{1}{1+x}$；$\int\ln(1+t)dt=(1+t)\ln(1+t)-t$。</p>`,
  think: R`<p>①求导两次：$S''(x)=\sum_{n\ge2}(-1)^nx^{n-2}=\frac{1}{1+x}$。②$S(0)=0,\ S'(0)=0$。③积分一次 $S'(x)=\ln(1+x)$，再积一次 $S(x)=(1+x)\ln(1+x)-x$。课件的写法是从等比级数出发正着积两次，本质一样。</p>`,
  first: R`<p>写出起点：$\sum\limits_{n=0}^\infty(-1)^nx^n=\frac{1}{1+x}\ (|x|<1)$。</p>`,
  steps: [
    ['起点：等比级数', R`$\sum\limits_{n=0}^\infty(-1)^nx^n=\frac1{1+x}$，$|x|<1$。`, R`等比级数求和公式 $\sum q^n=\frac1{1-q}$，$q=-x$。`],
    ['第一次逐项积分', R`两边从 0 积到 $x$：$\sum\limits_{n=0}^\infty(-1)^n\frac{x^{n+1}}{n+1}=\ln(1+x)$。`, R`幂级数在收敛区间内可以逐项积分，收敛半径不变。`],
    ['第二次逐项积分', R`再从 0 积到 $x$：$$\sum_{n=0}^\infty(-1)^n\frac{x^{n+2}}{(n+1)(n+2)}=\int_0^x\ln(1+t)dt=(1+x)\ln(1+x)-x.$$`, R`分部积分：$\int\ln(1+t)dt=t\ln(1+t)-\int\frac{t}{1+t}dt=(1+t)\ln(1+t)-t+C$。`],
    ['对上原级数', R`令 $m=n+2$：$(-1)^n=(-1)^{m-2}=(-1)^m$，$(n+1)(n+2)=(m-1)m$，左边正是 $\sum\limits_{m=2}^\infty(-1)^m\frac{x^m}{m(m-1)}$。所以 $S(x)=(1+x)\ln(1+x)-x$，$|x|<1$。`, R`下标平移：换元后检查首项 $m=2$ 时是 $\frac{x^2}{2\cdot1}$，与原题一致。`]
  ],
  ladder: [
    [R`热身：$\sum\limits_{n=1}^\infty(-1)^{n-1}\frac{x^n}{n}=?$`, R`$\ln(1+x)$（等比级数积分一次）。`],
    [R`验证：$S(x)=(1+x)\ln(1+x)-x$ 的泰勒展开前两项是不是 $\frac{x^2}2-\frac{x^3}6$？`, R`$(1+x)(x-\frac{x^2}2+\frac{x^3}3)-x=\frac{x^2}2-\frac{x^3}6+\cdots$ ✓，与原级数前两项一致。`]
  ],
  std: R`<p>解：当 $|x|<1$ 时，$\sum\limits_{n=0}^\infty(-1)^nx^n=\frac1{1+x}$。逐项积分得</p>$$\sum_{n=0}^\infty(-1)^n\frac{x^{n+1}}{n+1}=\ln(1+x),\qquad|x|<1.$$<p>再逐项积分一次得</p>$$\sum_{n=0}^\infty(-1)^n\frac{x^{n+2}}{(n+1)(n+2)}=\int_0^x\ln(1+t)dt=(1+x)\ln(1+x)-x,\qquad|x|<1.$$<p>左边即原级数，故和函数 $S(x)=(1+x)\ln(1+x)-x\ (|x|<1)$。</p>`,
  trap: R`<ul><li>下标平移后符号 $(-1)^n$ 要重新核对。</li><li>补充：端点 $x=\pm1$ 处级数也收敛（通项绝对值 $\le\frac{1}{n(n-1)}$），由阿贝尔定理和函数可延拓：$S(1)=2\ln2-1$，$S(-1)=1$。</li></ul>`,
  related: ['W2', 'W3', 'W4'] });

})();
