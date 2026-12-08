/* 三套模拟卷：选择 5×4 + 填空 5×4 + 计算 4×10 + 证明 2×10 = 100
   sol 为对象：k 考点 / opts 逐项分析 / idea 思路 / steps 详细步骤（[步骤, 背后的知识点]）/ sk 草图 / score 评分细则 / trap 易错 */
(function () {
const R = SF.R;
const ch = (q, opts, ans, sol, ref) => ({ type: 'choice', q, opts, ans, sol, pts: 4, ref });
const fi = (q, ans, sol, ref) => ({ type: 'fill', q, ans, sol, pts: 4, ref });
const ca = (q, ans, sol, ref) => ({ type: 'calc', q, ans, sol, pts: 10, ref });
const pr = (q, ans, sol, ref) => ({ type: 'proof', q, ans, sol, pts: 10, ref });

/* ---------- 草图 ---------- */
const skTri = (cap, ops) => ({ v: [-0.12, 1.3, -0.12, 1.25], cap, ops: [['ax'], ['reg', 'x', '1', 0, 1, 'tone'], ['f', 'x', 0, 1.15, 'b'], ['ln', 0, 1, 1, 1, 'b']].concat(ops || []) });
const skLow = (cap, ops, ax) => ({ v: [-0.12, 1.3, -0.12, 1.25], cap, ops: [['ax', ax || {}], ['reg', '0', 'x', 0, 1, 'tone'], ['f', 'x', 0, 1.15, 'b'], ['ln', 1, 0, 1, 1, 'b']].concat(ops || []) });

SF.exams = [
{ id: 'A', title: '模拟卷 A · 基础稳分卷', desc: '全是“必拿分”题型，目标 80+。', time: 120, total: 100, secs: [
  { name: '一、选择题（每题 4 分，共 20 分）', qs: [
    ch(R`$\lim\limits_{n\to\infty}\big(1+\frac2n\big)^n=$`, ['$e$', '$e^2$', '$2$', '$1$'], 'B', {
      k: R`$1^\infty$ 型极限：$\lim(1+\alpha)^{\beta}=e^{\lim\alpha\beta}$（$\alpha\to0,\beta\to\infty$）。`,
      opts: [R`错。$e$ 是 $(1+\frac1n)^n$ 的极限，这里底数里是 $\frac2n$，指数没跟着配成 $\frac n2$。`, R`对。$\alpha\beta=\frac2n\cdot n=2$，所以极限是 $e^2$。也可以写成 $\big[(1+\frac2n)^{\frac n2}\big]^2\to e^2$。`, R`错。把“$1+\frac2n$ 的 $n$ 次方”当成了“$n$ 个 $\frac2n$ 相加再加 1”的直觉，这是二项式只取前两项，丢掉了后面的项。`, R`错。底数 → 1 不代表结果 → 1，$1^\infty$ 是未定式。`],
      trap: R`看到“底数 → 1、指数 → ∞”立刻想到 $e^{\lim\alpha\beta}$，不要凭感觉写 1。`
    }, 'L1'),
    ch(R`下列极限（$(x,y)\to(0,0)$）存在的是`, [R`$\frac{xy}{x^2+y^2}$`, R`$\frac{x^2y}{x^2+y^2}$`, R`$\frac{x^2}{x^2+y^2}$`, R`$\frac{x^3-y^3}{x^3+y^3}$`], 'B', {
      k: R`二重极限：存在用“夹逼”证；不存在找“两条路径给出不同值”。`,
      opts: [R`沿 $y=kx$：$\frac{k}{1+k^2}$，随 $k$ 变 ⇒ 不存在。`, R`$\big|\frac{x^2y}{x^2+y^2}\big|\le|y|\cdot\frac{x^2}{x^2+y^2}\le|y|\to0$，夹逼得极限为 0 ⇒ 存在。分子次数 3 > 分母次数 2，是“能压下去”的信号。`, R`沿 $y=kx$：$\frac{1}{1+k^2}$，随 $k$ 变 ⇒ 不存在。`, R`先 $y\to0$ 再 $x\to0$ 得 1；先 $x\to0$ 再 $y\to0$ 得 $-1$。两个累次极限都存在却不相等 ⇒ 二重极限不存在。`],
      trap: R`分子分母同次（A、C、D 都是）一般不存在；分子次数更高才有希望夹逼到 0。`
    }, 'D0'),
    ch(R`$f$ 在闭区间 $[a,b]$ 上连续是 $f$ 在 $[a,b]$ 上一致连续的`, ['充分非必要条件', '必要非充分条件', '充要条件', '既不充分也不必要'], 'C', {
      k: R`Cantor 定理：闭区间上连续 ⇒ 一致连续；一致连续本身就蕴含连续。`,
      opts: [R`错在“非必要”：一致连续 ⇒ 连续永远成立，所以连续也是必要的。`, R`错在“非充分”：区间是闭的，Cantor 定理保证充分。`, R`对。两个方向都成立。`, R`错。`],
      trap: R`如果题目改成开区间 $(a,b)$，答案就变成“必要非充分”（反例 $\frac1x$ 在 $(0,1)$）。一定看清区间开闭。`
    }, 'C6'),
    ch(R`级数 $\sum\limits_{n=1}^\infty\frac1{n^p}$ 收敛的充要条件是`, [R`$p>0$`, R`$p\ge1$`, R`$p>1$`, R`$p<1$`], 'C', {
      k: R`p 级数：$p>1$ 收敛，$p\le1$ 发散（可用积分判别法 $\int_1^\infty x^{-p}dx$ 记）。`,
      opts: [R`错。$p=\frac12$ 时 $\sum\frac1{\sqrt n}$ 发散。`, R`错。$p=1$ 是调和级数，发散。`, R`对。`, R`错。$p<1$ 恰好全部发散。`],
      trap: R`分界点 $p=1$ 属于发散那一边。`
    }, 'Q0'),
    ch(R`若 $z=f(x,y)$ 在 $(0,0)$ 处两个偏导数都存在，则 $f$ 在 $(0,0)$ 处`, ['一定连续', '一定可微', '不一定连续', '偏导数一定连续'], 'C', {
      k: R`多元函数的关系链：偏导连续 ⇒ 可微 ⇒ 连续且偏导存在；反过来都不成立，“偏导存在”和“连续”之间互不推出。`,
      opts: [R`错。反例 $f=\frac{xy}{x^2+y^2}$（补 $f(0,0)=0$）：在坐标轴上恒为 0，偏导都是 0，但沿 $y=x$ 趋于 $\frac12\ne0$，不连续。`, R`错。可微必连续，A 都不成立，B 更不成立。`, R`对。偏导只看“沿两个坐标轴方向”，管不住斜着走的方向。`, R`错。偏导连续是比可微还强的条件。`],
      trap: R`一元里“可导 ⇒ 连续”，到了多元“偏导存在”不再推出连续，这是最常考的陷阱。`
    }, 'P6')
  ] },
  { name: '二、填空题（每题 4 分，共 20 分）', qs: [
    fi(R`$\lim\limits_{x\to0^+}(\cos\sqrt x)^{\frac1x}=$ ______`, R`$e^{-\frac12}$`, {
      k: R`$1^\infty$ 型 + 等价无穷小 $1-\cos u\sim\frac{u^2}2$。`,
      idea: R`底数 → 1、指数 → ∞，先写成 $e^{\lim(\text{底}-1)\times\text{指数}}$。`,
      steps: [[R`原式 $=\exp\Big(\lim\limits_{x\to0^+}\frac{\cos\sqrt x-1}{x}\Big)$`, R`$1^\infty$ 型：$\ln(1+\alpha)\sim\alpha$，所以 $\frac1x\ln\cos\sqrt x\sim\frac{\cos\sqrt x-1}{x}$。`], [R`$\cos\sqrt x-1\sim-\frac{(\sqrt x)^2}{2}=-\frac x2$，所以指数极限为 $-\frac12$`, R`把 $u=\sqrt x$ 整体代进 $1-\cos u\sim\frac{u^2}2$。`], R`答案 $e^{-\frac12}$。`],
      trap: R`$(\sqrt x)^2=x$，别写成 $\frac{x^2}{2}$。`
    }, 'L3'),
    fi(R`$\lim\limits_{n\to\infty}\Big(\frac1{n+1}+\frac1{n+2}+\cdots+\frac1{2n}\Big)=$ ______`, R`$\ln2$`, {
      k: R`定积分定义求和式极限：$\frac1n\sum f(\frac kn)\to\int_0^1f(x)dx$。`,
      idea: R`$n$ 项相加、每项都像 $\frac1n\times$ 某个东西 ⇒ 想到黎曼和。`,
      steps: [[R`$\frac1{n+k}=\frac1n\cdot\frac{1}{1+\frac kn}$，原式 $=\frac1n\sum\limits_{k=1}^n\frac1{1+\frac kn}$`, R`提出 $\frac1n$ 当“小矩形宽度”，剩下的 $\frac kn$ 当取样点。`], [R`$\to\int_0^1\frac{dx}{1+x}=\ln2$`, R`$k$ 从 1 到 $n$，$\frac kn$ 从接近 0 走到 1，所以积分区间 $[0,1]$。`]],
      trap: R`别用“每项 → 0 所以和 → 0”：项数也在增加。`
    }, 'L6'),
    fi(R`设 $a_1=\sqrt6$，$a_n=\sqrt{6+a_{n-1}}$，则 $\lim\limits_{n\to\infty}a_n=$ ______`, R`$3$`, {
      k: R`递推数列：单调有界定理 + 对递推式两边取极限。`,
      idea: R`填空题可以先“假设极限存在”直接解方程，但要知道它确实存在（单调递增且 $<3$）。`,
      steps: [[R`归纳：$a_1<3$，若 $a_{n-1}<3$ 则 $a_n<\sqrt9=3$；又 $a_2=\sqrt{6+\sqrt6}>a_1$，归纳得单调增`, R`单调有界必收敛，保证下一步取极限合法。`], [R`设极限为 $A$，$A=\sqrt{6+A}$，$A^2-A-6=0$，$A=3$ 或 $-2$`, R`对递推式两边同时取极限。`], [R`$a_n>0$ ⇒ $A\ge0$，取 $A=3$`, R`保号性：正数列的极限非负。`]],
      trap: R`解出两个根要说明舍去负根的理由。`
    }, 'R1'),
    fi(R`$\int_0^1dx\int_x^1e^{y^2}dy=$ ______`, R`$\frac{e-1}{2}$`, {
      k: R`交换积分次序：$e^{y^2}$ 没有初等原函数，必须先对 $x$ 积。`,
      idea: R`内层积不出来 ⇒ 换序。换序第一步永远是画区域。`,
      steps: [[R`区域 $D:\ 0\le x\le1,\ x\le y\le1$，是以 $(0,0),(0,1),(1,1)$ 为顶点的三角形`, R`把内外层的上下限翻译成不等式组，再画出来。`], [R`换成横着穿：$D:\ 0\le y\le1,\ 0\le x\le y$，原式 $=\int_0^1dy\int_0^ye^{y^2}dx$`, R`区域不变，换个方向读上下限：横线从 $x=0$ 进、从 $x=y$ 出。`], [R`$=\int_0^1ye^{y^2}dy=\frac12e^{y^2}\Big|_0^1=\frac{e-1}2$`, R`内层对 $x$ 积分时 $e^{y^2}$ 是常数；外层凑微分。`]],
      sk: skTri('三角形区域：横线从 x=0 穿到 x=y', [['hs', 0.6, '0', 'y', 'r'], ['tx', 0.64, 0.52, 'x=y', 'sr']]),
      trap: R`换序后内层上限写成 $1$ 是最常见的错误，一定对照图看横线从哪里出去。`
    }, 'G0'),
    fi(R`幂级数 $\sum\limits_{n=1}^\infty\frac{x^n}{n\cdot3^n}$ 的收敛域为 ______`, R`$[-3,3)$`, {
      k: R`收敛半径 $R=\lim\big|\frac{a_n}{a_{n+1}}\big|$，端点单独判断。`,
      idea: R`先求半径，再把 $x=\pm3$ 代回去看是不是熟悉的级数。`,
      steps: [[R`$\big|\frac{a_n}{a_{n+1}}\big|=\frac{(n+1)3^{n+1}}{n\cdot3^n}\to3$，$R=3$`, R`比值法求收敛半径。`], [R`$x=3$：$\sum\frac1n$ 发散`, R`调和级数。`], [R`$x=-3$：$\sum\frac{(-1)^n}{n}$ 收敛`, R`莱布尼茨判别法：交错、绝对值单调减到 0。`]],
      trap: R`收敛域要写区间并带上端点情况，只写 $R=3$ 不给分。`
    }, 'W0')
  ] },
  { name: '三、计算题（每题 10 分，共 40 分）', qs: [
    ca(R`求 $\lim\limits_{x\to0^+}\dfrac{e^x-1-x}{\sqrt{1-x}-\cos\sqrt x}$。`, R`$-3$`, {
      k: R`泰勒公式求极限：分子分母都展开到“第一个不抵消的项”。`,
      idea: R`$\frac00$ 型，分母两项的一阶项 $-\frac x2$ 会抵消，所以必须展开到 $x^2$。洛必达会出现 $\frac{1}{\sqrt x}$ 很乱，泰勒最干净。`,
      steps: [[R`分子：$e^x-1-x=\frac{x^2}{2}+o(x^2)$`, R`$e^x=1+x+\frac{x^2}2+o(x^2)$，前两项被减掉。`], [R`$\sqrt{1-x}=1-\frac x2-\frac{x^2}{8}+o(x^2)$`, R`$(1+u)^{\frac12}=1+\frac u2-\frac{u^2}8+o(u^2)$，$u=-x$。`], [R`$\cos\sqrt x=1-\frac x2+\frac{x^2}{24}+o(x^2)$`, R`$\cos u=1-\frac{u^2}2+\frac{u^4}{24}+o(u^4)$，$u=\sqrt x$，$u^4=x^2$。`], [R`分母 $=-\frac{x^2}8-\frac{x^2}{24}+o(x^2)=-\frac{x^2}{6}+o(x^2)$`, R`常数项、一阶项都抵消，第一个留下的是二阶项。`], [R`原式 $=\lim\frac{\frac{x^2}2}{-\frac{x^2}6}=-3$`, R`分子分母同阶，比较系数。`]],
      score: [['判断 0/0 型并选用泰勒展开', 1], ['分子展开正确', 2], [R`$\sqrt{1-x}$ 展到二阶`, 2], [R`$\cos\sqrt x$ 展到二阶`, 2], ['相减得分母主部', 2], ['结果', 1]],
      trap: R`只展到一阶，分母变成 $0+o(x)$，什么也得不出；$\cos\sqrt x$ 的二阶项来自 $\frac{u^4}{24}$，常被漏掉。`
    }, 'L5'),
    ca(R`设 $f(x)=\frac1x-\frac1{e^x-1}\ (x\ne0)$，$f(0)=\frac12$，讨论 $f$ 在 $x=0$ 处的连续性与可导性。`, R`连续，$f'(0)=-\frac1{12}$`, {
      k: R`分段函数在分段点：连续看 $\lim f=f(0)$，可导必须用导数定义。`,
      idea: R`先通分变成一个分式，再用泰勒展开。求导数时不能对 $x\ne0$ 的表达式求导再取极限（那需要额外论证），直接写差商最稳。`,
      steps: [[R`通分：$f(x)=\frac{e^x-1-x}{x(e^x-1)}$`, R`两个都 → ∞ 的项相减（$\infty-\infty$），先通分化成 $\frac00$。`], [R`$e^x-1-x\sim\frac{x^2}2$，$x(e^x-1)\sim x^2$，所以 $\lim\limits_{x\to0}f(x)=\frac12=f(0)$，连续`, R`等价无穷小替换（乘除因子才可替换）。`], [R`$\frac{f(x)-f(0)}{x}=\frac{2(e^x-1-x)-x(e^x-1)}{2x^2(e^x-1)}$`, R`导数定义：$f'(0)=\lim\frac{f(x)-f(0)}{x-0}$。`], [R`分子 $=2\big(\frac{x^2}2+\frac{x^3}6\big)-x\big(x+\frac{x^2}2\big)+o(x^3)=-\frac{x^3}{6}+o(x^3)$`, R`分子 $x^2$ 项抵消了，所以要展开到 $x^3$。`], [R`分母 $\sim2x^3$，故 $f'(0)=-\frac1{12}$，可导`, R`同阶比较系数。`]],
      score: [['通分化简', 2], ['证明连续', 2], ['写出导数定义的差商', 2], [R`分子展开到 $x^3$`, 3], ['结论', 1]],
      trap: R`分子展开只到 $x^2$ 会得到 0，误判导数为 0 或不存在。`
    }, 'P2'),
    ca(R`计算 $\int_C(y+\sin x)dx+\cos y\,dy$，$C$ 为从 $A(0,0)$ 沿 $y=x(\pi-x)$ 到 $B(\pi,0)$、再沿 $x$ 轴回到 $A$ 的闭曲线。`, R`$\frac{\pi^3}{6}$`, {
      k: R`格林公式 $\oint_{L^+}Pdx+Qdy=\iint_D(Q_x-P_y)dxdy$，注意边界方向。`,
      idea: R`闭曲线 + 被积式直接参数化很麻烦（$\sin x$ 沿抛物线积分）⇒ 格林公式。关键是判断方向：先走上面的抛物线从左到右，再从下面回来，是顺时针。`,
      steps: [[R`画图：抛物线拱在 $x$ 轴上方，先上后下、从左往右再回来 ⇒ 顺时针，是负向`, R`正向：沿边界走，区域在左手边。这里区域在右手边。`], [R`$P=y+\sin x$，$Q=\cos y$，$Q_x-P_y=0-1=-1$`, R`读出 $P,Q$ 再求偏导。`], [R`$\oint_C=-\iint_D(-1)dxdy=\iint_D1\,dxdy$`, R`负向边界要在格林公式前加负号。`], [R`$=\int_0^\pi x(\pi-x)dx=\frac{\pi^3}2-\frac{\pi^3}3=\frac{\pi^3}{6}$`, R`$\iint_D1$ 就是 $D$ 的面积，用定积分算曲边面积。`]],
      sk: { v: [-0.3, 3.5, -0.5, 2.9], cap: '先沿抛物线从左往右，再沿 x 轴回来：顺时针 ⇒ 加负号', ops: [['ax'], ['reg', '0', 'x*(PI-x)', 0, Math.PI, 'tone'], ['f', 'x*(PI-x)', 0, Math.PI, 'b'], ['ln', 0.9, 2.02, 1.3, 2.39, 'ra'], ['ln', 2.4, 0, 1.2, 0, 'ra'], ['tx', 1.57, 1.0, 'D', 'c'], ['tx', 3.14, -0.32, 'π', 'cs']] },
      score: [['判断曲线方向（顺时针）', 2], [R`算出 $Q_x-P_y=-1$`, 2], ['正确写出带负号的格林公式', 2], ['面积积分', 3], ['结果', 1]],
      trap: R`忘记方向直接用格林，结果差一个负号，得 $-\frac{\pi^3}6$，一般扣 3～4 分。`
    }, 'K3'),
    ca(R`求 $\sum\limits_{n=1}^\infty nx^{n-1}$ 的和函数，并求 $\sum\limits_{n=1}^\infty\frac{n}{2^n}$。`, R`$\frac1{(1-x)^2}\ (|x|<1)$；$2$`, {
      k: R`幂级数在收敛区间内可逐项求导；用已知的几何级数“倒推”。`,
      idea: R`$nx^{n-1}$ 正好是 $x^n$ 的导数，而 $\sum x^n$ 会求和 ⇒ 先求和再求导。数项级数则找一个 $x$ 代进去。`,
      steps: [[R`$R=\lim\frac{n+1}{n}=1$；$x=\pm1$ 时通项 $n(\pm1)^{n-1}\not\to0$，发散。收敛域 $(-1,1)$`, R`先确定收敛域，和函数只在收敛域内成立。`], [R`$|x|<1$ 时 $\sum\limits_{n=0}^\infty x^n=\frac1{1-x}$`, R`几何级数。`], [R`逐项求导：$S(x)=\sum\limits_{n=1}^\infty nx^{n-1}=\Big(\frac1{1-x}\Big)'=\frac1{(1-x)^2}$`, R`收敛区间内部逐项求导合法，半径不变。`], [R`$\sum\frac{n}{2^n}=\frac12\sum n\big(\frac12\big)^{n-1}=\frac12S\big(\frac12\big)=\frac12\cdot4=2$`, R`凑出 $x^{n-1}$ 的形式：$\frac{n}{2^n}=\frac12\cdot n\cdot(\frac12)^{n-1}$，且 $\frac12$ 在收敛域内。`]],
      score: [['收敛半径', 1], ['端点讨论', 1], ['识别为几何级数的导数', 2], ['说明逐项求导合法', 1], ['和函数', 2], [R`代入 $x=\frac12$ 并凑系数`, 2], ['结果', 1]],
      trap: R`$\frac{n}{2^n}$ 直接代 $x=\frac12$ 会漏掉系数 $\frac12$，得 4。`
    }, 'W2')
  ] },
  { name: '四、证明题（每题 10 分，共 20 分）', qs: [
    pr(R`设 $x_1=1$，$x_{n+1}=\sqrt{2+x_n}$，证明 $\{x_n\}$ 收敛并求其极限。`, R`$\lim x_n=2$`, {
      k: R`单调有界定理；数学归纳法证有界、作差（或作商）证单调。`,
      idea: R`先猜极限：$A=\sqrt{2+A}$ 得 $A=2$。这个 2 就是上界的候选。再看 $x_1=1<x_2=\sqrt3$，猜单调增。`,
      steps: [[R`有界：$x_1=1<2$；若 $x_k<2$，则 $x_{k+1}=\sqrt{2+x_k}<\sqrt4=2$。由归纳法 $0<x_n<2$`, R`上界取猜出来的极限值，归纳最好写。`], [R`单调：$x_{n+1}^2-x_n^2=2+x_n-x_n^2=(2-x_n)(1+x_n)>0$，又 $x_n>0$，故 $x_{n+1}>x_n$`, R`带根号的递推，比较平方更方便；因式分解后用到上一步的 $x_n<2$。`], [R`由单调有界定理，$\{x_n\}$ 收敛，记 $\lim x_n=A$`, R`单调递增且有上界 ⇒ 收敛。先证存在，才能取极限。`], [R`递推式两边取极限：$A=\sqrt{2+A}$，$A^2-A-2=0$，$A=2$ 或 $-1$；由 $x_n\ge1$ 知 $A\ge1$，故 $A=2$`, R`保号性排除负根。`]],
      score: [['有界（归纳法完整）', 3], ['单调', 3], ['引用单调有界定理', 1], ['取极限、解方程、舍根', 3]],
      trap: R`没证收敛就对递推式取极限，后面再对也只给 3 分左右。`
    }, 'R1'),
    pr(R`设 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，$f(a)=f(b)=0$。证明存在 $\xi\in(a,b)$ 使 $f'(\xi)+f(\xi)=0$。`, R`$F(x)=e^xf(x)$ 用罗尔`, {
      k: R`罗尔定理 + 构造辅助函数（“乘 $e^x$”法）。`,
      idea: R`结论 $f'+f=0$ 看起来像“某个乘积求导的结果”。$(e^xf)'=e^x(f'+f)$，正好多一个永不为 0 的因子 $e^x$。口诀：$f'+\lambda f$ 型就乘 $e^{\lambda x}$。`,
      steps: [[R`令 $F(x)=e^xf(x)$`, R`构造辅助函数，使 $F'$ 含有 $f'+f$。`], [R`$F$ 在 $[a,b]$ 连续、$(a,b)$ 可导，$F(a)=e^af(a)=0=F(b)$`, R`逐条验证罗尔定理的三个条件。`], [R`由罗尔定理，$\exists\xi\in(a,b)$ 使 $F'(\xi)=0$`, R`罗尔定理。`], [R`$F'(\xi)=e^\xi\big[f'(\xi)+f(\xi)\big]=0$，因 $e^\xi\ne0$，得 $f'(\xi)+f(\xi)=0$`, R`乘积求导法则；说明因子不为零。`]],
      score: [['构造辅助函数', 4], ['验证罗尔条件', 3], ['求导并得出结论', 3]],
      trap: R`漏写“$e^\xi\ne0$”或不验证条件，各扣 1 分。`
    }, 'M3')
  ] }
] },

{ id: 'B', title: '模拟卷 B · 稳中求进卷', desc: '必拿分为主，混入几道“争取分”。', time: 120, total: 100, secs: [
  { name: '一、选择题（每题 4 分，共 20 分）', qs: [
    ch(R`当 $x\to0$ 时，$\sqrt{1+x^2}-1$ 是 $x^2$ 的`, ['高阶无穷小', '低阶无穷小', '同阶但不等价的无穷小', '等价无穷小'], 'C', {
      k: R`无穷小比较：看比值的极限；$(1+u)^\alpha-1\sim\alpha u$。`,
      opts: [R`错。高阶需要比值 → 0。`, R`错。低阶需要比值 → ∞。`, R`对。$\sqrt{1+x^2}-1\sim\frac{x^2}2$，比值 → $\frac12$，是非零常数但不是 1。`, R`错。等价要求比值 → 1，这里是 $\frac12$。`],
      trap: R`同阶与等价的区别就在于常数是不是 1。`
    }, 'L5'),
    ch(R`$f(x,y)=\frac{xy}{x^2+y^2}$ 沿直线 $y=x$ 趋于原点时的极限为`, ['$0$', R`$\frac12$`, '$1$', '不存在'], 'B', {
      k: R`沿特定路径的极限：把路径代入化成一元极限。`,
      opts: [R`错。沿坐标轴才是 0。`, R`对。代入 $y=x$：$\frac{x^2}{2x^2}=\frac12$。`, R`错。分母是 $x^2+y^2=2x^2$，不是 $x^2$。`, R`错。题目问的是沿这条直线的极限，它存在；不存在的是二重极限。`],
      trap: R`“沿某路径极限存在”和“二重极限存在”是两回事。`
    }, 'N0'),
    ch(R`对 $f(x)=|x|$ 在 $[-1,1]$ 上应用罗尔定理，正确的是`, [R`适用，$\xi=0$`, R`不适用，因为 $f$ 在 $x=0$ 不可导`, R`不适用，因为 $f$ 不连续`, R`不适用，因为 $f(-1)\ne f(1)$`], 'B', {
      k: R`罗尔定理三个条件：闭区间连续、开区间可导、端点值相等。`,
      opts: [R`错。$f'(x)=\pm1$，根本找不到导数为 0 的点，而且 $f'(0)$ 不存在。`, R`对。$|x|$ 在 0 处有尖角，左导数 $-1$、右导数 $1$。`, R`错。$|x|$ 处处连续。`, R`错。$f(-1)=f(1)=1$。`],
      trap: R`条件不满足时，结论可能不成立——这题就是例子。`
    }, 'M3'),
    ch(R`级数 $\sum\limits_{n=1}^\infty\frac{(-1)^{n-1}}{n}$`, ['绝对收敛', '条件收敛', '发散', '敛散性不能确定'], 'B', {
      k: R`交错级数：莱布尼茨判别法；绝对/条件收敛看 $\sum|a_n|$。`,
      opts: [R`错。$\sum\big|\frac{(-1)^{n-1}}{n}\big|=\sum\frac1n$ 发散。`, R`对。$\frac1n$ 单调减且 → 0，莱布尼茨保证收敛；加绝对值后发散 ⇒ 条件收敛。`, R`错。`, R`错。两个判别法都能用。`],
      trap: R`它的和是 $\ln2$，常和 $\ln(1+x)$ 的展开一起出现。`
    }, 'Q2'),
    ch(R`格林公式 $\oint_LPdx+Qdy=\iint_D(Q_x-P_y)dxdy$ 中，$L$ 的方向应取`, ['顺时针', '正向（沿 L 走时区域在左侧）', '任意方向', '沿 L 走时区域在右侧'], 'B', {
      k: R`边界正向：沿边界走，区域始终在左手边。`,
      opts: [R`错。对有洞的区域，内边界正向恰好是顺时针，但外边界是逆时针，不能一概说顺时针。`, R`对。这一句话同时管住外边界和内边界。`, R`错。方向反了结果差负号。`, R`错。这是负向。`],
      trap: R`“逆时针”只对单连通区域的外边界成立，“区域在左手边”才是通用说法。`
    }, 'K3')
  ] },
  { name: '二、填空题（每题 4 分，共 20 分）', qs: [
    fi(R`设 $a,b,c>0$，$\lim\limits_{n\to\infty}\Big(\frac{\sqrt[n]a+\sqrt[n]b+\sqrt[n]c}{3}\Big)^n=$ ______`, R`$\sqrt[3]{abc}$`, {
      k: R`$1^\infty$ 型；$a^{\frac1n}-1\sim\frac{\ln a}{n}$。`,
      idea: R`$\sqrt[n]a\to1$，底数 → 1，指数 $n\to\infty$ ⇒ 求 $n\times(\text{底}-1)$。`,
      steps: [[R`底数 $-1=\frac13\big[(a^{\frac1n}-1)+(b^{\frac1n}-1)+(c^{\frac1n}-1)\big]$`, R`把“底 − 1”拆成三个熟悉的小量。`], [R`$n\cdot(\text{底}-1)\to\frac13(\ln a+\ln b+\ln c)=\ln\sqrt[3]{abc}$`, R`$a^{\frac1n}-1=e^{\frac{\ln a}{n}}-1\sim\frac{\ln a}{n}$。`], [R`原式 $=e^{\ln\sqrt[3]{abc}}=\sqrt[3]{abc}$`, R`$1^\infty$ 型公式 $e^{\lim\alpha\beta}$。`]],
      trap: R`结论很好记：$m$ 个数的“$n$ 次根平均”的 $n$ 次方 → 几何平均。`
    }, 'L1'),
    fi(R`$\lim\limits_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}=$ ______`, R`$0$`, {
      k: R`二重极限的夹逼法。`,
      idea: R`分子 3 次、分母 2 次，多出来的一次能把它压到 0。`,
      steps: [[R`$\frac{x^2}{x^2+y^2}\le1$，所以 $\Big|\frac{x^2y}{x^2+y^2}\Big|\le|y|$`, R`把“同次的那部分”用 1 放大。`], [R`$|y|\to0$，夹逼得极限为 0`, R`夹逼准则。`]],
      trap: R`只沿几条直线算出 0 不能说明极限存在，要给出夹逼。`
    }, 'D0'),
    fi(R`若 $\lim\limits_{x\to0}\frac{1}{bx-\sin x}\int_0^x\frac{t^2}{\sqrt{a+t^2}}dt=1$，则 $a=$ ___，$b=$ ___`, R`$a=4,\ b=1$`, {
      k: R`变上限积分的阶；极限存在非零 ⇒ 分子分母同阶。`,
      idea: R`分子 $\approx\int_0^x\frac{t^2}{\sqrt a}dt=\frac{x^3}{3\sqrt a}$ 是三阶小量，所以分母也必须是三阶，这就逼出 $b=1$。`,
      steps: [[R`分子 $\sim\frac{x^3}{3\sqrt a}$`, R`被积函数 $\sim\frac{t^2}{\sqrt a}$，积分后升一阶。`], [R`若 $b\ne1$，分母 $\sim(b-1)x$，极限为 0，矛盾；故 $b=1$，分母 $x-\sin x\sim\frac{x^3}6$`, R`$\sin x=x-\frac{x^3}6+o(x^3)$。`], [R`$\frac{x^3/(3\sqrt a)}{x^3/6}=\frac{2}{\sqrt a}=1$，$a=4$`, R`同阶比较系数。`]],
      trap: R`也可以洛必达：$\frac{x^2/\sqrt{a+x^2}}{b-\cos x}$，同样要先让分母 → 0 得 $b=1$。`
    }, 'I1'),
    fi(R`$\iint_{x^2+y^2\le x+y}(x+y)\,dxdy=$ ______`, R`$\frac\pi2$`, {
      k: R`配方识别圆域 + 对称性（奇函数在对称区域积分为 0）。`,
      idea: R`区域是圆心 $(\frac12,\frac12)$ 的圆。把被积函数也“以圆心为原点”改写，奇数部分一律消掉。`,
      steps: [[R`配方：$(x-\frac12)^2+(y-\frac12)^2\le\frac12$，圆心 $(\frac12,\frac12)$，半径 $\frac{\sqrt2}2$`, R`二次项系数相同、无 $xy$ 项 ⇒ 圆，配方找圆心半径。`], [R`$x+y=(x-\frac12)+(y-\frac12)+1$`, R`以圆心为新原点改写被积函数。`], [R`$(x-\frac12)$ 关于圆心是奇函数，积分为 0；$(y-\frac12)$ 同理`, R`区域关于直线 $x=\frac12$ 对称，被积函数关于它反号。`], [R`原式 $=\iint_D1=\pi\cdot\frac12=\frac\pi2$`, R`常数 1 的积分 = 面积。`]],
      sk: { v: [-0.4, 1.5, -0.4, 1.5], h: 0.9, cap: '圆心 (½,½)：关于圆心的奇函数部分正负抵消', ops: [['ax'], ['ci', 0.5, 0.5, Math.SQRT1_2, 'b', 'tone'], ['dot', 0.5, 0.5], ['ln', 0.5, -0.3, 0.5, 1.3, 'gd'], ['ln', -0.3, 0.5, 1.3, 0.5, 'gd'], ['tx', 0.95, 0.95, '+', 'c'], ['tx', 0.05, 0.05, '−', 'c']] },
      trap: R`半径是 $\frac{\sqrt2}{2}$，面积是 $\frac\pi2$，不是 $\frac{\pi}{4}$。`
    }, 'G1'),
    fi(R`曲线 $y=\ln(1-x^2)$ 上 $0\le x\le\frac12$ 一段的弧长为 ______`, R`$\ln3-\frac12$`, {
      k: R`弧长公式 $s=\int_a^b\sqrt{1+y'^2}dx$。`,
      idea: R`这类题 $1+y'^2$ 一定能凑成完全平方，开根号后是有理函数。`,
      steps: [[R`$y'=\frac{-2x}{1-x^2}$，$1+y'^2=\frac{(1-x^2)^2+4x^2}{(1-x^2)^2}=\frac{(1+x^2)^2}{(1-x^2)^2}$`, R`通分后分子 $1+2x^2+x^4$ 是完全平方。`], [R`$s=\int_0^{\frac12}\frac{1+x^2}{1-x^2}dx=\int_0^{\frac12}\Big(-1+\frac{2}{1-x^2}\Big)dx$`, R`假分式先做多项式除法。`], [R`$=-\frac12+\ln\frac{1+x}{1-x}\Big|_0^{\frac12}=\ln3-\frac12$`, R`$\int\frac{2}{1-x^2}dx=\ln\frac{1+x}{1-x}$。`]],
      trap: R`开根号前确认 $\frac{1+x^2}{1-x^2}>0$（在 $[0,\frac12]$ 上成立）。`
    }, 'K1')
  ] },
  { name: '三、计算题（每题 10 分，共 40 分）', qs: [
    ca(R`求 $y=\sin^6x+\cos^6x$ 的 $n$ 阶导数。`, R`$\frac38\cdot4^n\cos(4x+\frac{n\pi}{2})$`, {
      k: R`三角函数降次 + 公式 $(\cos kx)^{(n)}=k^n\cos\big(kx+\frac{n\pi}2\big)$。`,
      idea: R`高次幂直接求导越求越乱。先把它降成“常数 + $\cos$ 一个角”，$n$ 阶导就一步出来。`,
      steps: [[R`$\sin^6x+\cos^6x=(\sin^2x+\cos^2x)^3-3\sin^2x\cos^2x(\sin^2x+\cos^2x)=1-3\sin^2x\cos^2x$`, R`立方和：$a^3+b^3=(a+b)^3-3ab(a+b)$，取 $a=\sin^2x,b=\cos^2x$。`], [R`$3\sin^2x\cos^2x=\frac34\sin^22x=\frac38(1-\cos4x)$`, R`二倍角 $\sin x\cos x=\frac12\sin2x$，降幂 $\sin^2u=\frac{1-\cos2u}2$。`], [R`$y=\frac58+\frac38\cos4x$`, R`常数求一次导就没了。`], [R`$y^{(n)}=\frac38\cdot4^n\cos\Big(4x+\frac{n\pi}{2}\Big)\quad(n\ge1)$`, R`$\cos$ 每求一次导相当于相位加 $\frac\pi2$，并乘一个 4。`]],
      score: [['立方和降次', 3], ['二倍角与降幂', 3], ['套用 n 阶导公式', 2], ['结果并注明 n ≥ 1', 2]],
      trap: R`把 $\frac58$ 也带进 $n$ 阶导，或忘记链式法则的 $4^n$。`
    }, 'P0'),
    ca(R`计算 $\iint_De^{\frac{y}{x+y}}dxdy$，$D:x+y\le1,x\ge0,y\ge0$。`, R`$\frac{e-1}2$`, {
      k: R`二重积分换元：$dxdy=|J|dudv$，新区域要重新画。`,
      idea: R`被积函数里 $x+y$ 是一个“整体”，令 $u=x+y$ 能让分母变简单；再配一个 $v=y$，分子也简单。`,
      steps: [[R`令 $u=x+y,\ v=y$，即 $x=u-v,\ y=v$`, R`换元把难看的组合变成单个字母。`], [R`$J=\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}1&-1\\0&1\end{vmatrix}=1$`, R`雅可比行列式：用“旧变量对新变量”求偏导。`], [R`新区域：$x\ge0\Rightarrow v\le u$，$y\ge0\Rightarrow v\ge0$，$x+y\le1\Rightarrow u\le1$，即 $D':0\le v\le u\le1$`, R`把每条边界逐条翻译到 $uv$ 平面。`], [R`原式 $=\int_0^1du\int_0^ue^{\frac vu}dv=\int_0^1u\big(e^{\frac vu}\big)\Big|_{v=0}^{u}du=\int_0^1(e-1)u\,du$`, R`内层对 $v$ 积分时 $u$ 是常数。`], [R`$=\frac{e-1}2$`, R`外层是简单的多项式积分。`]],
      sk: skLow('新区域 D′：0≤v≤u≤1，竖着穿，v 从 0 到 u', [['vs', 0.6, '0', 'x', 'r'], ['tx', 0.7, 0.8, 'v=u', 'sr']], { x: 'u', y: 'v' }),
      score: [['选择合适换元', 2], ['雅可比行列式', 2], ['新区域', 2], ['内层积分', 2], ['结果', 2]],
      trap: R`忘记乘 $|J|$（这里恰好是 1，但要写出来）；新区域上下限仍按旧区域写。`
    }, 'G4'),
    ca(R`计算 $\iint_D\frac{dxdy}{(x^2+y^2)^2}$，$D:x^2+y^2\le2x,\ x\ge1$。`, R`$\frac\pi8$`, {
      k: R`极坐标下的二重积分：先定 $\theta$ 范围，再沿射线读 $r$ 的进出。`,
      idea: R`被积函数只和 $x^2+y^2=r^2$ 有关 ⇒ 极坐标。区域是圆 $(x-1)^2+y^2\le1$ 被直线 $x=1$ 截下的右半块。`,
      steps: [[R`边界：圆 $r=2\cos\theta$，直线 $x=1$ 即 $r=\sec\theta$。交点 $\sec\theta=2\cos\theta$，$\cos^2\theta=\frac12$，$\theta=\pm\frac\pi4$`, R`先求交点定 $\theta$ 的范围。`], [R`从原点出发的射线：先碰到直线（进），再碰到圆（出）：$\sec\theta\le r\le2\cos\theta$`, R`沿射线“穿线”读 $r$ 的上下限。`], [R`原式 $=\int_{-\frac\pi4}^{\frac\pi4}d\theta\int_{\sec\theta}^{2\cos\theta}\frac{r\,dr}{r^4}=\int_{-\frac\pi4}^{\frac\pi4}\Big(\frac{\cos^2\theta}{2}-\frac{1}{8\cos^2\theta}\Big)d\theta$`, R`别忘了 $dxdy=r\,drd\theta$；$\int r^{-3}dr=-\frac{1}{2r^2}$。`], [R`$\int_{-\frac\pi4}^{\frac\pi4}\frac{\cos^2\theta}2d\theta=\frac\pi8+\frac14$，$\int_{-\frac\pi4}^{\frac\pi4}\frac{d\theta}{8\cos^2\theta}=\frac18\tan\theta\Big|_{-\frac\pi4}^{\frac\pi4}=\frac14$`, R`降幂 $\cos^2\theta=\frac{1+\cos2\theta}{2}$；$\sec^2$ 的原函数是 $\tan$。`], [R`原式 $=\frac\pi8$`, R`两部分相减。`]],
      sk: { v: [-0.3, 2.3, -1.2, 1.2], h: 0.9, cap: '射线先穿过直线 x=1（进），再碰到圆（出）', ops: [['ax'], ['reg', '-sqrt(max(0,1-(x-1)*(x-1)))', 'sqrt(max(0,1-(x-1)*(x-1)))', 1, 2, 'tone'], ['ci', 1, 0, 1, 'b'], ['ln', 1, -1.1, 1, 1.1, 'b'], ['ln', 0, 0, 1.15, 1.15, 'gd'], ['ln', 0, 0, 1.15, -1.15, 'gd'], ['ln', 0, 0, 1.825, 0.565, 'ra'], ['tx', 1.25, 1.0, 'θ=π/4', 's']] },
      score: [['画区域、求交点', 2], ['极坐标上下限', 3], ['内层积分', 2], ['外层积分', 2], ['结果', 1]],
      trap: R`$r$ 的下限写成 0（忘了 $x\ge1$ 挖掉了左边），或漏掉雅可比 $r$。`
    }, 'G5'),
    ca(R`计算 $\oiint_S\frac{xdydz+ydzdx+zdxdy}{(x^2+y^2+z^2)^{3/2}}$，$S$ 为球面 $x^2+y^2+z^2=R^2$ 外侧。`, R`$4\pi$`, {
      k: R`曲面积分可先把曲面方程代入被积函数；高斯公式要求被积函数在整个立体内光滑。`,
      idea: R`被积函数在原点没定义，原点又在球内，不能直接用高斯。但在球面上分母恒等于 $R^3$，先代进去，问题就变成很普通的 $\oiint xdydz+ydzdx+zdxdy$。`,
      steps: [[R`在 $S$ 上 $x^2+y^2+z^2=R^2$，原式 $=\frac{1}{R^3}\oiint_Sx\,dydz+y\,dzdx+z\,dxdy$`, R`曲面积分只用到曲面上的点，可以用曲面方程化简被积函数。`], [R`现在被积函数 $(x,y,z)$ 处处光滑，可用高斯：$=\frac1{R^3}\iiint_\Omega(1+1+1)dV$`, R`高斯公式：$\oiint_{\text{外}}=\iiint(P_x+Q_y+R_z)dV$。`], [R`$=\frac{3}{R^3}\cdot\frac43\pi R^3=4\pi$`, R`球体积 $\frac43\pi R^3$。`]],
      score: [['代入曲面方程化简', 3], ['指出原点奇点、不能直接用高斯', 2], ['正确使用高斯公式', 3], ['结果', 2]],
      trap: R`直接对原式用高斯会算出 $\operatorname{div}=0$，得 0，这是错的。`
    }, 'S2')
  ] },
  { name: '四、证明题（每题 10 分，共 20 分）', qs: [
    pr(R`证明 $f(x)=\sin\frac1x$ 在 $(0,1)$ 内不一致连续。`, R`取 $x_n=\frac1{2n\pi+\frac\pi2},y_n=\frac1{2n\pi}$`, {
      k: R`不一致连续的序列刻画：存在 $\varepsilon_0>0$ 和两列点 $x_n,y_n$，$|x_n-y_n|\to0$ 但 $|f(x_n)-f(y_n)|\ge\varepsilon_0$。`,
      idea: R`$\sin\frac1x$ 在 0 附近疯狂振荡：两个挨得越来越近的点，一个取到 1、一个取到 0。`,
      steps: [[R`取 $x_n=\frac{1}{2n\pi+\frac\pi2}$，$y_n=\frac1{2n\pi}$，都在 $(0,1)$ 内`, R`让 $\frac1{x_n}$ 落在 $\sin$ 的最高点，$\frac1{y_n}$ 落在零点。`], [R`$|x_n-y_n|=\frac{\frac\pi2}{2n\pi(2n\pi+\frac\pi2)}\to0$`, R`两点距离趋于 0。`], [R`$|f(x_n)-f(y_n)|=|1-0|=1$`, R`函数值差始终是 1。`], [R`取 $\varepsilon_0=\frac12$：对任意 $\delta>0$，$n$ 充分大时 $|x_n-y_n|<\delta$，而 $|f(x_n)-f(y_n)|=1\ge\varepsilon_0$，故不一致连续`, R`把序列结论翻译回“$\varepsilon$-$\delta$ 定义的否定”。`]],
      score: [['写出不一致连续的否定定义', 3], ['构造两列点', 3], ['验证距离 → 0', 2], ['函数值差并下结论', 2]],
      trap: R`只说“在 0 附近振荡”而不构造点列，最多给 2～3 分。`
    }, 'C5'),
    pr(R`设 $f$ 在 $[0,1]$ 上二阶可导，$f(0)=f(1)$，$|f''(x)|\le M$。证明 $|f'(x)|\le\frac M2$。`, R`在 $x$ 处展开，代入 0、1 相减`, {
      k: R`带拉格朗日余项的泰勒公式；“已知二阶导、估一阶导”就在任意点 $x$ 展开，代入端点。`,
      idea: R`要估的是任意点 $x$ 处的 $f'(x)$，所以以 $x$ 为中心展开；两个端点的信息 $f(0)=f(1)$ 恰好能让 $f(x)$ 抵消。`,
      steps: [[R`$f(0)=f(x)-f'(x)x+\frac12f''(\xi_1)x^2$，$\xi_1\in(0,x)$`, R`在 $x$ 处展开到二阶，代入 $t=0$。`], [R`$f(1)=f(x)+f'(x)(1-x)+\frac12f''(\xi_2)(1-x)^2$，$\xi_2\in(x,1)$`, R`同样代入 $t=1$。`], [R`两式相减并用 $f(0)=f(1)$：$f'(x)=\frac12\big[f''(\xi_1)x^2-f''(\xi_2)(1-x)^2\big]$`, R`$f(x)$ 抵消，只剩 $f'(x)$ 和二阶导。`], [R`$|f'(x)|\le\frac M2\big[x^2+(1-x)^2\big]$`, R`三角不等式 + $|f''|\le M$。`], [R`$x\in[0,1]$ 时 $x^2+(1-x)^2\le1$（端点取最大），故 $|f'(x)|\le\frac M2$`, R`二次函数在闭区间上的最大值在端点。`]],
      score: [['选择在 x 处展开', 2], ['写出两个展开式', 3], ['相减消去 f(x)', 2], ['放缩', 2], ['求最大值得结论', 1]],
      trap: R`$\xi_1,\xi_2$ 是两个不同的点，不能合并成一个 $f''(\xi)$。`
    }, 'T2')
  ] }
] },

{ id: 'C', title: '模拟卷 C · 冲刺拔高卷', desc: '难度略高于考试，做完 C 卷心里就有底了。', time: 120, total: 100, secs: [
  { name: '一、选择题（每题 4 分，共 20 分）', qs: [
    ch(R`$\lim\limits_{n\to\infty}\frac{5^nn!}{(2n)^n}=$`, ['$0$', '$1$', R`$\frac{5}{2e}$`, R`$+\infty$`], 'A', {
      k: R`数列极限的比值法：若 $\frac{a_{n+1}}{a_n}\to q<1$，则 $a_n\to0$。`,
      opts: [R`对。$\frac{a_{n+1}}{a_n}=\frac{5(n+1)(2n)^n}{(2n+2)^{n+1}}=\frac52\Big(\frac{n}{n+1}\Big)^n\to\frac{5}{2e}<1$，所以 $a_n\to0$。`, R`错。`, R`错。这是相邻项之比的极限，不是数列本身的极限——最常见的混淆。`, R`错。比值极限 $<1$，数列越来越小。`],
      trap: R`$e\approx2.718$，$\frac{5}{2e}\approx0.92<1$。如果换成 $6^n$，比值 $\frac3e>1$，结果就是 $+\infty$。`
    }, 'L8'),
    ch(R`$f(x)=\lim\limits_{n\to\infty}\frac{x^n-1}{x^n+1}$ 在 $x=1$ 处`, ['连续', '是可去间断点', '是跳跃间断点', '是第二类间断点'], 'C', {
      k: R`极限定义的函数：按 $|x|<1,\ x=1,\ x>1$ 分段求出表达式，再看左右极限。`,
      opts: [R`错。左右极限不相等。`, R`错。可去要求左右极限相等。`, R`对。$0\le x<1$ 时 $x^n\to0$，$f=-1$；$x>1$ 时 $x^n\to\infty$，$f=1$；$f(1)=0$。左 $-1$ 右 $1$，跳跃。`, R`错。左右极限都存在（有限），是第一类。`],
      trap: R`先把 $f$ 写成分段函数再判断，别对 $n$ 和 $x$ 同时取极限。`
    }, 'C1'),
    ch(R`$f(x,y)=\frac{xy}{\sqrt{x^2+y^2}}$，$f(0,0)=0$，则 $f$ 在 $(0,0)$ 处`, ['不连续', '连续但偏导数不存在', '偏导数存在但不可微', '可微'], 'C', {
      k: R`可微的定义：$\Delta f-f_x\Delta x-f_y\Delta y=o(\rho)$。`,
      opts: [R`错。$|f|\le\frac{|xy|}{\rho}\le\frac\rho2\to0$，连续。`, R`错。$f(x,0)\equiv0$，$f_x(0,0)=0$；同理 $f_y(0,0)=0$。`, R`对。若可微，则 $\frac{\Delta f}{\rho}=\frac{xy}{x^2+y^2}\to0$，但沿 $y=x$ 它是 $\frac12$，矛盾。`, R`错。见 C。`],
      trap: R`判可微的标准动作：先求偏导，再看 $\frac{\Delta f-f_x\Delta x-f_y\Delta y}{\rho}$ 是否 → 0。`
    }, 'P6'),
    ch(R`级数 $\sum\limits_{n=2}^\infty\frac{1}{n\ln n}$`, ['收敛', '发散', '条件收敛', '绝对收敛'], 'B', {
      k: R`积分判别法：正项单调减的 $f(n)$，$\sum f(n)$ 与 $\int^\infty f(x)dx$ 同敛散。`,
      opts: [R`错。`, R`对。$\int_2^\infty\frac{dx}{x\ln x}=\ln\ln x\Big|_2^\infty=+\infty$。`, R`错。正项级数谈不上条件收敛。`, R`错。`],
      trap: R`$\frac1{n\ln n}$ 比 $\frac1n$ 小，但小得不够，仍发散；$\frac{1}{n\ln^2n}$ 才收敛。`
    }, 'Q1'),
    ch(R`若幂级数 $\sum a_nx^n$ 在 $x=-2$ 处条件收敛，则其收敛半径 $R$`, [R`$R<2$`, R`$R=2$`, R`$R>2$`, '不能确定'], 'B', {
      k: R`阿贝尔定理：收敛区间内部绝对收敛，区间外发散；条件收敛只能发生在端点上。`,
      opts: [R`错。在 $x=-2$ 收敛说明 $R\ge2$。`, R`对。$R\ge2$；若 $R>2$，$-2$ 在区间内部，应绝对收敛，与“条件收敛”矛盾。`, R`错。理由同上。`, R`错。可以确定。`],
      trap: R`“条件收敛的点一定是端点”这个结论很好用。`
    }, 'W0')
  ] },
  { name: '二、填空题（每题 4 分，共 20 分）', qs: [
    fi(R`$\lim\limits_{n\to\infty}\frac{\sqrt[n]{n(n+1)\cdots(2n-1)}}{n}=$ ______`, R`$\frac4e$`, {
      k: R`连乘积 + $n$ 次根 ⇒ 取对数变成黎曼和。`,
      idea: R`$\frac1n$ 能塞进根号里，每个因子除以 $n$ 后变成 $1+\frac kn$。`,
      steps: [[R`原式 $=\Big[\prod\limits_{k=0}^{n-1}\Big(1+\frac kn\Big)\Big]^{\frac1n}$`, R`$n$ 个因子各除以一个 $n$，正好用掉 $n^n$ 开 $n$ 次方后的 $n$。`], [R`取对数：$\frac1n\sum\limits_{k=0}^{n-1}\ln\Big(1+\frac kn\Big)\to\int_0^1\ln(1+x)dx$`, R`积变和：取对数；再识别黎曼和。`], [R`$\int_0^1\ln(1+x)dx=(1+x)\ln(1+x)-x\Big|_0^1=2\ln2-1$`, R`分部积分。`], [R`原式 $=e^{2\ln2-1}=\frac4e$`, R`再取指数回去。`]],
      trap: R`最后要指数回去，不要停在 $2\ln2-1$。`
    }, 'L7'),
    fi(R`设 $u_1=3$，$u_{n+1}=3+\frac4{u_n}$，则 $\lim\limits_{n\to\infty}u_n=$ ______`, R`$4$`, {
      k: R`压缩映射法：$|u_{n+1}-A|\le q|u_n-A|$（$0<q<1$）⇒ $u_n\to A$。`,
      idea: R`这个数列不单调（摆动），单调有界用不了；先猜极限 4，再估计到 4 的距离每步至少缩小到 $\frac13$。`,
      steps: [[R`猜极限：$A=3+\frac4A$，$A^2-3A-4=0$，$A=4$（负根舍去）`, R`先求候选值。`], [R`$u_n\ge3$（归纳显然）`, R`为下一步的放缩准备一个下界。`], [R`$|u_{n+1}-4|=\Big|\frac{4}{u_n}-1\Big|=\frac{|u_n-4|}{u_n}\le\frac13|u_n-4|$`, R`通分后分母用下界 3 放大。`], [R`$|u_n-4|\le\big(\frac13\big)^{n-1}|u_1-4|\to0$`, R`反复迭代，等比收缩到 0。`]],
      trap: R`先写 $3,\frac{13}3,\frac{51}{13},\cdots$ 能看出它在 4 两侧来回摆，所以别硬证单调。`
    }, 'R3'),
    fi(R`$\int_0^{\frac\pi2}\ln\sin x\,dx=$ ______`, R`$-\frac\pi2\ln2$`, {
      k: R`区间再现 $x\to\frac\pi2-x$ + 二倍角，得到关于 $I$ 的方程。`,
      idea: R`$\ln\sin x$ 没有初等原函数，只能用对称性“绕一圈回到自己”。`,
      steps: [[R`令 $x=\frac\pi2-t$：$I=\int_0^{\frac\pi2}\ln\cos x\,dx$`, R`区间再现：$\sin$ 和 $\cos$ 在 $[0,\frac\pi2]$ 上积分相同。`], [R`$2I=\int_0^{\frac\pi2}\ln(\sin x\cos x)dx=\int_0^{\frac\pi2}\ln\frac{\sin2x}{2}dx=-\frac\pi2\ln2+\int_0^{\frac\pi2}\ln\sin2x\,dx$`, R`二倍角 $\sin x\cos x=\frac12\sin2x$。`], [R`令 $t=2x$：$\int_0^{\frac\pi2}\ln\sin2x\,dx=\frac12\int_0^\pi\ln\sin t\,dt=I$`, R`$\sin t$ 关于 $\frac\pi2$ 对称，$[0,\pi]$ 上的积分是 $[0,\frac\pi2]$ 上的两倍。`], [R`$2I=-\frac\pi2\ln2+I$，$I=-\frac\pi2\ln2$`, R`解方程。`]],
      trap: R`这是瑕积分（$x\to0$ 时 $\ln\sin x\to-\infty$），但收敛，可以放心做。`
    }, 'I3'),
    fi(R`$\Omega$ 由 $z=\sqrt{x^2+y^2}$ 与 $z=x^2+y^2$ 围成，$\iiint_\Omega x^2\sqrt{x^2+y^2}\,dV=$ ______`, R`$\frac{\pi}{42}$`, {
      k: R`柱坐标：$dV=r\,dr\,d\theta\,dz$；先 $z$ 后 $(r,\theta)$。`,
      idea: R`锥面 $z=r$ 与抛物面 $z=r^2$ 在 $r=1$ 相交；$0<r<1$ 时 $r^2<r$，抛物面在下、锥面在上。`,
      steps: [[R`交线 $r=r^2\Rightarrow r=1$；$\Omega:\ 0\le\theta\le2\pi,\ 0\le r\le1,\ r^2\le z\le r$`, R`竖线从抛物面进、从锥面出。`], [R`被积函数 $x^2\sqrt{x^2+y^2}=r^3\cos^2\theta$，乘 $r$ 得 $r^4\cos^2\theta$`, R`别忘柱坐标雅可比 $r$。`], [R`原式 $=\int_0^{2\pi}\cos^2\theta d\theta\int_0^1r^4(r-r^2)dr=\pi\Big(\frac16-\frac17\Big)=\frac{\pi}{42}$`, R`$\int_0^{2\pi}\cos^2\theta d\theta=\pi$；内层对 $z$ 积分给出长度 $r-r^2$。`]],
      trap: R`上下谁在上谁在下要在 $0<r<1$ 内取一个值检验，例如 $r=\frac12$。`
    }, 'G6'),
    fi(R`$\sum\limits_{n=1}^\infty\frac{(-1)^{n-1}}{(2n-1)(2n+1)}=$ ______`, R`$\frac{\pi-2}{4}$`, {
      k: R`裂项 + 已知级数 $1-\frac13+\frac15-\cdots=\frac\pi4$（$\arctan1$ 的展开）。`,
      idea: R`分母是两个相差 2 的因子相乘 ⇒ 裂项；带 $(-1)^{n-1}$ 的奇数倒数和就是 $\frac\pi4$。`,
      steps: [[R`$\frac{1}{(2n-1)(2n+1)}=\frac12\Big(\frac1{2n-1}-\frac1{2n+1}\Big)$`, R`裂项。`], [R`$\sum\frac{(-1)^{n-1}}{2n-1}=\frac\pi4$；$\sum\limits_{n=1}^\infty\frac{(-1)^{n-1}}{2n+1}=\frac13-\frac15+\cdots=1-\frac\pi4$`, R`$\arctan x=\sum\frac{(-1)^{n-1}x^{2n-1}}{2n-1}$，代 $x=1$。两个级数都收敛，可以拆开。`], [R`原式 $=\frac12\Big[\frac\pi4-\Big(1-\frac\pi4\Big)\Big]=\frac{\pi-2}{4}$`, R`合并。`]],
      trap: R`交错号不能像正项级数那样直接“相邻相消”，要分成两个级数各自求和。`
    }, 'W3')
  ] },
  { name: '三、计算题（每题 10 分，共 40 分）', qs: [
    ca(R`计算 $\int_0^1\frac{\arcsin x}{x}dx$。`, R`$\frac\pi2\ln2$`, {
      k: R`反三角换元 + 分部积分 + 已知结论 $\int_0^{\frac\pi2}\ln\sin t\,dt=-\frac\pi2\ln2$。`,
      idea: R`$\arcsin x$ 难看就令 $x=\sin t$ 把它变成 $t$；出现 $\cot t$ 时分部，$\cot t$ 的原函数是 $\ln\sin t$，正好连上上一题的结论。`,
      steps: [[R`令 $x=\sin t$，$dx=\cos t\,dt$：原式 $=\int_0^{\frac\pi2}\frac{t\cos t}{\sin t}dt=\int_0^{\frac\pi2}t\cot t\,dt$`, R`换元同时换上下限：$x=0\to t=0$，$x=1\to t=\frac\pi2$。`], [R`分部：$=t\ln\sin t\Big|_0^{\frac\pi2}-\int_0^{\frac\pi2}\ln\sin t\,dt$`, R`$u=t$，$dv=\cot t\,dt$，$v=\ln\sin t$。`], [R`边界项：$t=\frac\pi2$ 处为 0；$t\to0^+$ 时 $t\ln\sin t\sim t\ln t\to0$`, R`瑕点处的边界项要算极限。`], [R`原式 $=0-\Big(-\frac\pi2\ln2\Big)=\frac\pi2\ln2$`, R`引用 $\int_0^{\frac\pi2}\ln\sin t\,dt=-\frac\pi2\ln2$（考试中最好附上推导）。`]],
      score: [['换元', 2], ['分部积分', 2], ['边界项的极限', 2], [R`$\int\ln\sin t$ 的结果（含推导）`, 3], ['结果', 1]],
      trap: R`边界项在 $t=0$ 处直接代入是 $0\cdot(-\infty)$，必须写极限。`
    }, 'I4'),
    ca(R`计算 $\int_0^1dy\int_1^y\big(e^{-x^2}+e^x\sin x\big)dx$。`, R`$\frac12e^{-1}-\frac12e\sin1$`, {
      k: R`交换积分次序（内层上限小于下限时先提负号）+ 分部积分。`,
      idea: R`$e^{-x^2}$ 对 $x$ 积不出来 ⇒ 换序，先对 $y$ 积。但内层是从 1 积到 $y\le1$，方向是反的，先翻过来提一个负号再画区域。`,
      steps: [[R`$y\in[0,1]$，$\int_1^yf\,dx=-\int_y^1f\,dx$，原式 $=-\int_0^1dy\int_y^1f(x)dx$`, R`积分上下限交换要变号；这样区域才是“正常”的。`], [R`区域 $0\le y\le x\le1$（对角线下方的三角形）；换成先 $y$：$=-\int_0^1dx\int_0^xf(x)dy=-\int_0^1xf(x)dx$`, R`画图后竖着穿：$y$ 从 0 到 $x$。`], [R`$\int_0^1xe^{-x^2}dx=-\frac12e^{-x^2}\Big|_0^1=\frac{1-e^{-1}}{2}$`, R`凑微分。`], [R`$\int xe^x\sin x\,dx=\frac{xe^x(\sin x-\cos x)}2+\frac{e^x\cos x}2+C$，故 $\int_0^1xe^x\sin x\,dx=\frac{e\sin1-1}{2}$`, R`分部：$\int e^x\sin x\,dx=\frac{e^x(\sin x-\cos x)}2$，$\int e^x(\sin x-\cos x)dx=-e^x\cos x$。`], [R`原式 $=-\Big[\frac{1-e^{-1}}2+\frac{e\sin1-1}{2}\Big]=\frac12e^{-1}-\frac12e\sin1$`, R`合并。`]],
      sk: skLow('先翻成 ∫_y^1，区域在对角线下方；换序后竖着穿：y 从 0 到 x', [['vs', 0.6, '0', 'x', 'r'], ['tx', 0.55, 0.85, 'y=x', 'sr']]),
      score: [['处理上下限颠倒、提负号', 2], ['画区域', 2], ['交换次序', 2], [R`$\int xe^{-x^2}$`, 1], [R`$\int xe^x\sin x$ 分部积分`, 2], ['结果', 1]],
      trap: R`没注意 $\int_1^y$ 的方向，区域画成对角线上方，结果全错。`
    }, 'G2'),
    ca(R`验证 $(2x\cos y-y^2\sin x)dx+(2y\cos x-x^2\sin y)dy$ 是某函数的全微分，求原函数 $u(x,y)$（$u(0,0)=0$），并计算该式沿任意路径从 $(0,0)$ 到 $(\frac\pi2,\pi)$ 的积分。`, R`$u=y^2\cos x+x^2\cos y$；积分值 $-\frac{\pi^2}{4}$`, {
      k: R`单连通区域上 $P_y=Q_x$ ⇔ 全微分 ⇔ 积分与路径无关；沿折线积分求原函数。`,
      idea: R`先验证条件。求 $u$ 就选最省事的路径：先沿 $x$ 轴走到 $(x,0)$，再竖直走到 $(x,y)$。`,
      steps: [[R`$P_y=-2x\sin y-2y\sin x$，$Q_x=-2y\sin x-2x\sin y$，$P_y=Q_x$ 在全平面（单连通）成立，故是全微分`, R`条件要写“在单连通区域上”。`], [R`沿 $(0,0)\to(x,0)$：$y=0$，$P(t,0)=2t$，积分 $x^2$`, R`横线段上 $dy=0$，只积 $P$。`], [R`沿 $(x,0)\to(x,y)$：$\int_0^y(2s\cos x-x^2\sin s)ds=y^2\cos x+x^2(\cos y-1)$`, R`竖线段上 $dx=0$，只积 $Q$。`], [R`$u=x^2+y^2\cos x+x^2\cos y-x^2=y^2\cos x+x^2\cos y$`, R`验算：$u_x=-y^2\sin x+2x\cos y=P$ ✓。`], [R`积分值 $=u\big(\frac\pi2,\pi\big)-u(0,0)=\pi^2\cdot0+\frac{\pi^2}4\cdot(-1)=-\frac{\pi^2}4$`, R`与路径无关时，积分 = 原函数终点值 − 起点值。`]],
      score: [[R`验证 $P_y=Q_x$ 并说明单连通`, 3], ['折线积分求出 u', 4], ['代入端点', 2], ['结果', 1]],
      trap: R`$\cos\frac\pi2=0$、$\cos\pi=-1$，代值时最容易算错符号。`
    }, 'K2'),
    ca(R`计算 $\iint_\Sigma x^2dydz+y^2dzdx+z^2dxdy$，$\Sigma$ 为锥面 $x^2+y^2=z^2\ (0\le z\le h)$ 的外侧。`, R`$-\frac{\pi h^4}{2}$`, {
      k: R`曲面不封闭 ⇒ 补面用高斯公式，再减去补上那块的积分；对称性消去奇函数。`,
      idea: R`锥面直接投影要分三块，太麻烦。补一个顶盖 $z=h$ 就封闭了。外侧的锥面法向朝外下方，配上朝上的顶盖，整体是外侧。`,
      steps: [[R`补 $\Sigma_1:\ z=h,\ x^2+y^2\le h^2$，取上侧。$\Sigma+\Sigma_1$ 围成锥体 $\Omega$，取外侧`, R`补面方向要和原曲面一起构成“整体外侧”。`], [R`高斯：$\oiint=\iiint_\Omega(2x+2y+2z)dV=2\iiint_\Omega z\,dV$`, R`$\Omega$ 关于 $yOz$、$xOz$ 平面对称，$x,y$ 是奇函数，积分为 0。`], [R`柱坐标：$\iiint_\Omega z\,dV=\int_0^{2\pi}d\theta\int_0^hr\,dr\int_r^hz\,dz=2\pi\int_0^h\frac{h^2-r^2}{2}r\,dr=\frac{\pi h^4}{4}$`, R`竖线从锥面 $z=r$ 进、从顶盖 $z=h$ 出。`], [R`所以 $\oiint=\frac{\pi h^4}2$；顶盖上 $dz=0$，只剩 $\iint_{\Sigma_1}z^2dxdy=h^2\cdot\pi h^2=\pi h^4$`, R`水平面上 $dydz,dzdx$ 两项为 0；上侧取正号。`], [R`$\iint_\Sigma=\frac{\pi h^4}2-\pi h^4=-\frac{\pi h^4}2$`, R`原曲面 = 封闭曲面 − 补面。`]],
      sk: { v: [-1.5, 1.5, -0.25, 1.45], cap: '侧视图：锥面外法向朝外下方；补的顶盖取上侧', ops: [['ax', { x: 'r', y: 'z' }], ['reg', 'abs(x)', '1', -1, 1, 'tone'], ['pg', [[-1, 1], [0, 0], [1, 1]], 'b'], ['ln', -1, 1, 1, 1, 'rb'], ['ln', 0.55, 0.55, 0.85, 0.25, 'a'], ['ln', 0.3, 1, 0.3, 1.3, 'ra'], ['tx', 0.36, 1.32, 'Σ₁ 上侧', 'sr'], ['tx', 0.9, 0.18, 'n', 'si']] },
      score: [['补面并说明方向', 2], ['高斯公式', 2], ['对称性消去', 1], ['三重积分', 2], ['顶盖积分', 2], ['相减得结果', 1]],
      trap: R`忘记减去顶盖，得 $\frac{\pi h^4}2$；或顶盖取了下侧导致符号错。`
    }, 'S3')
  ] },
  { name: '四、证明题（每题 10 分，共 20 分）', qs: [
    pr(R`设 $0<a<b$，证明存在 $\xi\in(a,b)$ 使 $ae^b-be^a=(1-\xi)e^\xi(a-b)$。`, R`对 $\frac{e^x}{x}$ 与 $\frac1x$ 用柯西`, {
      k: R`柯西中值定理：$\frac{F(b)-F(a)}{G(b)-G(a)}=\frac{F'(\xi)}{G'(\xi)}$；关键是把式子变形出“两个函数的差商”。`,
      idea: R`左边 $ae^b-be^a$ 里 $a,b$ 和 $e^a,e^b$ 交叉在一起，两边同除以 $ab$ 就能把 $a$、$b$ 分开：$\frac{e^b}b-\frac{e^a}a$。右边的 $a-b$ 除以 $ab$ 正好是 $\frac1b-\frac1a$。`,
      steps: [[R`两边除以 $ab>0$：原式 ⇔ $\frac{e^b}{b}-\frac{e^a}{a}=(1-\xi)e^\xi\Big(\frac1b-\frac1a\Big)$ ⇔ $\frac{\frac{e^b}b-\frac{e^a}a}{\frac1b-\frac1a}=(1-\xi)e^\xi$`, R`把“$a$ 的东西”和“$b$ 的东西”分到两边，形成差商。`], [R`令 $F(x)=\frac{e^x}{x}$，$G(x)=\frac1x$`, R`差商的分子分母分别读出两个函数。`], [R`$F,G$ 在 $[a,b]$ 连续、$(a,b)$ 可导（$0\notin[a,b]$），$G'(x)=-\frac1{x^2}\ne0$`, R`柯西中值定理的条件，特别是 $G'\ne0$。`], [R`由柯西中值定理 $\exists\xi$：$\frac{F'(\xi)}{G'(\xi)}=\frac{\frac{(\xi-1)e^\xi}{\xi^2}}{-\frac1{\xi^2}}=(1-\xi)e^\xi$，得证`, R`求导后 $\xi^2$ 约掉。`]],
      score: [['恒等变形出差商', 3], ['构造 F、G', 3], ['验证条件（含 G′ ≠ 0）', 2], ['求导得结论', 2]],
      trap: R`不先变形，直接对 $ae^x-xe^a$ 之类用拉格朗日，往往凑不出 $(1-\xi)e^\xi$。`
    }, 'M2'),
    pr(R`证明 $\sum\limits_{n=1}^\infty\frac{(-1)^{n-1}}{n+x}$ 在 $[0,+\infty)$ 上一致收敛。`, R`$\sup|R_n(x)|\le\frac{1}{n+1}\to0$`, {
      k: R`一致收敛的余项判别法：$\sup\limits_x|R_n(x)|\to0$；莱布尼茨级数余项估计 $|R_n|\le|a_{n+1}|$。`,
      idea: R`不能用 M 判别法：加绝对值后 $\sum\frac1{n+x}$ 发散。但对每个 $x$ 它都是莱布尼茨级数，余项不超过下一项，而下一项对所有 $x$ 都 $\le\frac1{n+1}$。`,
      steps: [[R`固定 $x\ge0$，$\frac{1}{n+x}$ 关于 $n$ 单调减且 → 0，级数是莱布尼茨型，收敛`, R`莱布尼茨判别法。`], [R`余项 $|R_n(x)|\le\frac{1}{n+1+x}\le\frac1{n+1}$`, R`莱布尼茨级数余项不超过第一个被舍去的项的绝对值。`], [R`$\sup\limits_{x\ge0}|R_n(x)|\le\frac1{n+1}\to0$`, R`上界与 $x$ 无关，这是“一致”的关键。`], [R`故级数在 $[0,+\infty)$ 上一致收敛`, R`一致收敛的定义（余项的上确界 → 0）。`]],
      score: [['说明对每个 x 是莱布尼茨型', 3], ['余项估计', 3], ['上界与 x 无关', 2], ['结论', 2]],
      trap: R`用 M 判别法是错的（找不到收敛的优级数）；也可以用狄利克雷判别法：$\sum(-1)^{n-1}$ 部分和有界，$\frac1{n+x}$ 关于 $n$ 单调且一致趋于 0。`
    }, 'U2')
  ] }
] }
];
})();
