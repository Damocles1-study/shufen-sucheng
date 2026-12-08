/* 知识讲解：只讲做题用得上的，说人话 */
(function () {
const R = SF.R;
SF.learn = {};

/* ============ 1.1 求极限 ============ */
SF.learn['1.1'] = {
  tagline: '考试送分大户：先认“型”，再套招',
  one: R`求极限就像开锁：先看锁的“型号”（$1^\infty$、$\frac00$、和式），再拿对应的钥匙。90% 的题只需要三把钥匙：<b>取对数</b>、<b>泰勒展开</b>、<b>化成定积分</b>。`,
  blocks: [
    { h: '第一步永远是：认型号', html: R`
<p>拿到一个极限，先把 $n\to\infty$（或 $x\to0$）直接代进去，看看它“长什么样”：</p>
<table><tr><th>你看到的样子</th><th>型号</th><th>用哪把钥匙</th></tr>
<tr><td>底数 → 1，指数 → ∞，例如 $(\cos\sqrt x)^{1/x}$</td><td>$1^\infty$</td><td>取对数 / 凑 $e$</td></tr>
<tr><td>分子分母都 → 0，而且有 $e^x,\cos x,\sqrt{1+x}$</td><td>$\frac00$</td><td>泰勒展开（比洛必达稳）</td></tr>
<tr><td>一长串 $\frac1n\sum f(\frac kn)$，项数随 n 变</td><td>和式</td><td>化成定积分</td></tr>
<tr><td>一长串，但不好化成积分</td><td>和式</td><td>两边夹</td></tr>
<tr><td>$\frac{n!}{n^n}$、$\frac{5^n}{n!}$ 这种阶乘、幂次</td><td>$\frac\infty\infty$</td><td>比值 / 看成级数通项</td></tr></table>
<div class="tip"><b>口诀</b>先代入，认型号；一型一招，别乱套。</div>` },
    { h: R`钥匙①：$1^\infty$ 型 —— 取对数`, html: R`
<p>底数快到 1、指数很大，这种东西你直接算不出来。办法是“取对数把指数拉下来”：</p>
$$\lim u^v = e^{\lim v\ln u}=e^{\lim v(u-1)}$$
<p>最后一步用的是：$u\to1$ 时 $\ln u\sim u-1$（$\ln(1+t)\sim t$）。所以<span class="hl">只要算 $v\cdot(u-1)$ 的极限 $A$，答案就是 $e^A$</span>。</p>
<div class="tip ok"><b>举个最简单的</b>$\lim\limits_{x\to0^+}(\cos\sqrt x)^{1/x}$：$u-1=\cos\sqrt x-1\sim-\frac{x}{2}$，乘以 $v=\frac1x$ 得 $-\frac12$，答案 $e^{-1/2}$。三行搞定。</div>
<p>数列的 $n$ 不能直接用等价无穷小时，就把 $n$ 换成连续的 $x$（这叫“归结原理”），算完再换回来。</p>` },
    { h: R`钥匙②：$\frac00$ 型 —— 泰勒展开`, html: R`
<p>泰勒展开就是“把复杂函数换成多项式”。你只需要背 5 个（$x\to0$）：</p>
$$e^x=1+x+\tfrac{x^2}{2}+o(x^2),\qquad \cos x=1-\tfrac{x^2}{2}+\tfrac{x^4}{24}+o(x^4)$$
$$\sin x=x-\tfrac{x^3}{6}+o(x^3),\qquad \ln(1+x)=x-\tfrac{x^2}{2}+o(x^2)$$
$$\sqrt{1+x}=1+\tfrac{x}{2}-\tfrac{x^2}{8}+o(x^2)$$
<div class="vis" data-vis="taylor"></div>
<div class="tip"><b>展开到第几项？</b>“上下同阶”：先看简单的那边是几阶（比如分子 $e^x-1-x\sim\frac{x^2}2$ 是 2 阶），复杂那边也展开到 2 阶就够了。展开多了不错，只是累。</div>
<div class="tip warn"><b>坑</b>$\cos\sqrt x$ 要把 $\sqrt x$ 整个代进去：$\cos\sqrt x=1-\frac{x}{2}+\frac{x^2}{24}+\cdots$（$(\sqrt x)^4=x^2$）。</div>` },
    { h: '钥匙③：和式 —— 化成定积分', html: R`
<p>看到 $\sum_{k=1}^n$ 而且每项里有 $n$，就试着凑成这个样子：</p>
$$\lim_{n\to\infty}\frac1n\sum_{k=1}^{n} f\Big(\frac kn\Big)=\int_0^1 f(x)\,dx$$
<p>操作三步：①提出一个 $\frac1n$；②剩下的全部写成 $\frac kn$ 的函数；③把 $\frac kn$ 换成 $x$、$\frac1n\sum$ 换成 $\int_0^1$。</p>
<div class="vis" data-vis="riemann"></div>
<p>如果是<b>连乘</b>（比如 $\sqrt[n]{n(n+1)\cdots(2n-1)}$），先取对数，连乘就变成了和，再用这招。</p>` },
    { h: '备用：两边夹', html: R`
<p>和式不好化成积分时（比如 $\frac1{n^2}+\cdots+\frac1{(2n)^2}$），就把每一项都放大成最大的、缩小成最小的：</p>
$$\text{项数}\times\text{最小项}\ \le\ \text{和}\ \le\ \text{项数}\times\text{最大项}$$
<div class="vis" data-vis="squeeze"></div>
<p>两边都趋于同一个数，中间就只能也趋于它。<span class="hl">写证明时一定要把“两边都趋于 A”写出来</span>，再写“由两边夹准则”。</p>
<div class="tip"><b>阶乘类</b>$\frac{5^nn!}{(2n)^n}$ 这种，算相邻两项之比 $\frac{a_{n+1}}{a_n}\to\frac{5}{2e}<1$，说明它像等比数列一样越来越小 → 0。</div>` }
  ]
};

/* ============ 1.2 递推数列 ============ */
SF.learn['1.2'] = {
  tagline: '一套模板吃遍：有界 → 单调 → 取极限',
  one: R`递推数列就是“下一项由上一项算出来”。证明它有极限的标准套路就四步：<b>先证有界、再证单调、得出收敛、两边取极限解方程</b>。数列来回摆动时，换用“压缩映像”。`,
  blocks: [
    { h: '先猜答案：解不动点方程', html: R`
<p>如果 $x_{n+1}=f(x_n)$ 有极限 $A$，两边让 $n\to\infty$ 就得到 $A=f(A)$。所以<span class="hl">先解方程 $A=f(A)$，答案就出来了</span>（舍掉不合理的根，比如负数）。</p>
<div class="tip ok"><b>例</b>$a_n=\sqrt{6+a_{n-1}}$：$A=\sqrt{6+A}\Rightarrow A^2-A-6=0\Rightarrow A=3$ 或 $-2$，数列是正的，所以 $A=3$。</div>
<div class="tip warn"><b>注意</b>这一步只是“猜”，因为你还没证明极限存在。考试时必须先证存在，最后才能写这一步。</div>` },
    { h: '画一张蛛网图，一眼看出单调还是摆动', html: R`
<p>在同一张图上画 $y=x$ 和 $y=f(x)$，从 $x_1$ 出发：竖着走到曲线，横着走到直线，再竖着走……这就是数列的轨迹。</p>
<div class="vis" data-vis="cobweb-sqrt6"></div>
<ul><li>走出来是<b>台阶</b>：数列单调 → 用<b>单调有界</b>。</li><li>走出来是<b>螺旋</b>：数列左右摆 → 用<b>压缩映像</b>。</li></ul>
<div class="vis" data-vis="cobweb-34u"></div>` },
    { h: '套路 A：单调有界（四步模板）', html: R`
<ol><li><b>有界</b>：用数学归纳法证 $x_n<A$（或 $>A$）。“假设 $x_k<3$，则 $x_{k+1}=\sqrt{6+x_k}<\sqrt{9}=3$。”</li>
<li><b>单调</b>：算 $x_{n+1}-x_n$ 或 $\frac{x_{n+1}}{x_n}$，利用第 1 步的界判断正负。</li>
<li><b>收敛</b>：写一句“单调有界数列必有极限，设 $\lim x_n=A$”。</li>
<li><b>求值</b>：递推式两边取极限，解方程，舍根。</li></ol>
<div class="tip"><b>小技巧</b>证单调时常用“平方差”：$x_{n+1}^2-x_n^2=(6+x_n)-x_n^2=(3-x_n)(2+x_n)>0$。</div>` },
    { h: '套路 B：压缩映像（数列摆动时用）', html: R`
<p>如果 $|f'(x)|\le r<1$（在数列待的区间里），那么每走一步，到不动点的距离至少缩小成原来的 $r$ 倍：</p>
$$|x_{n+1}-A|=|f(x_n)-f(A)|=|f'(\xi)|\,|x_n-A|\le r|x_n-A|\le\cdots\le r^n|x_1-A|\to0$$
<p>中间那个等号是<b>拉格朗日中值定理</b>。所以这招三步：①找到数列待的区间；②在区间上估计 $|f'|\le r<1$；③写上面那串不等式。</p>
<div class="tip warn"><b>坑</b>$|f'|<1$ 不够，要找到一个具体的 $r<1$ 使 $|f'|\le r$。比如 $u_{n+1}=3+\frac4{u_n}$，先说明 $u_n\ge3$，于是 $|f'(u)|=\frac4{u^2}\le\frac49$。</div>` }
  ]
};

/* ============ 1.3 二重极限 ============ */
SF.learn['1.3'] = {
  tagline: '存在：放缩夹到 0；不存在：找两条路',
  one: R`二元函数的极限，是“从四面八方、沿任何路线”走向那个点都得到同一个数。<b>证存在</b>就把它放缩成只和 $\sqrt{x^2+y^2}$ 有关的东西夹到 0；<b>证不存在</b>就找两条路线，算出两个不同的值。`,
  blocks: [
    { h: '先判断：它大概存在还是不存在？', html: R`
<p>看分子分母的“总次数”（$x^ay^b$ 的次数是 $a+b$）：</p>
<ul><li>分子次数 &gt; 分母次数（如 $\frac{x^2y}{x^2+y^2}$：3 &gt; 2）→ 多半<b>存在</b>且等于 0。</li>
<li>分子次数 = 分母次数（如 $\frac{xy}{x^2+y^2}$：2 = 2）→ 多半<b>不存在</b>。</li></ul>
<p>这只是“猜”，不能写进答案，但能让你知道往哪个方向努力。</p>
<div class="vis" data-vis="surf-xy"></div>
<div class="vis" data-vis="surf-x2y2"></div>` },
    { h: '证存在：放缩 + 两边夹', html: R`
<p>最常用的三个放缩，背下来：</p>
$$|x|\le\sqrt{x^2+y^2},\qquad |xy|\le\frac{x^2+y^2}{2},\qquad x^4+y^2\ge2x^2|y|$$
<p>目标：把 $|f(x,y)-A|$ 放大成一个“明显趋于 0”的东西。</p>
<div class="tip ok"><b>例</b>$\left|\frac{x^2y}{x^2+y^2}\right|=\frac{x^2}{x^2+y^2}\cdot|y|\le1\cdot|y|\to0$。（$\frac{x^2}{x^2+y^2}\le1$ 永远成立。）</div>
<p><b>极坐标</b>也很好用：令 $x=r\cos\theta,y=r\sin\theta$，如果能放缩成 $|f|\le(\text{只和 }r\text{ 有关})\to0$，且<span class="hl">与 $\theta$ 无关</span>，就证完了。</p>
<p><b>趋于无穷</b>的题（如 $(x^2+y^2)e^{-(x^2+y^2)}$）：令 $t=x^2+y^2\to+\infty$，变成一元的 $te^{-t}\to0$。</p>` },
    { h: '证不存在：找两条路线', html: R`
<p>最常用的路线是直线 $y=kx$。代进去如果结果和 $k$ 有关，说明不同直线得到不同值 → 不存在。</p>
<div class="vis" data-vis="paths-xy"></div>
<p>直线不够用时（代进去都是 0），试试曲线：$y=x^2$、$x=y^2$、$y=-x+x^2$……原则是<span class="hl">让分子分母次数变得一样</span>。</p>
<div class="tip"><b>考场草图</b>不用画立体图，在答卷上写清楚两条路线和算出的两个不同值就行。</div>` },
    { h: '累次极限：一个一个来', html: R`
<p>累次极限 $\lim\limits_{y\to0}\lim\limits_{x\to0}f(x,y)$：<b>先把 y 当常数，让 x→0</b>，得到一个关于 y 的函数；<b>再让 y→0</b>。</p>
<div class="tip ok"><b>例</b>$f=\frac{x^2}{x^2+y^2}$：先 $x\to0$ 得 $\frac{0}{y^2}=0$，再 $y\to0$ 得 0；先 $y\to0$ 得 $\frac{x^2}{x^2}=1$，再 $x\to0$ 得 1。两个累次极限不相等。</div>
<p>两个重要结论：</p>
<ul><li>两个累次极限都存在但<b>不相等</b> ⇒ 二重极限<b>不存在</b>。</li><li>二重极限存在，不代表累次极限存在（例如 $x\sin\frac1y+y\sin\frac1x$）。</li></ul>` }
  ]
};

/* ============ 1.4 连续性 ============ */
SF.learn['1.4'] = {
  tagline: '连续=极限值等于函数值；一致连续=不怕挤',
  one: R`连续就是“函数图像不断开”：$\lim\limits_{x\to x_0}f(x)=f(x_0)$。一致连续更强：<b>整个区间用同一个 δ</b>。证明不一致连续，就找两串挨得越来越近、函数值却总差一截的点。`,
  blocks: [
    { h: '连续的定义怎么写（ε-δ）', html: R`
<p>$f$ 在 $x_0$ 连续：对任意 $\eps>0$，存在 $\delta>0$，当 $|x-x_0|<\delta$ 时，$|f(x)-f(x_0)|<\eps$。</p>
<p>翻译成人话：<span class="hl">你给我一个误差要求 ε，我总能找到一个范围 δ，在这个范围里函数值的误差不超过 ε。</span></p>
<p><b>写证明的套路</b>：从 $|f(x)-f(x_0)|$ 出发，放缩成 $C\cdot|x-x_0|$ 或 $C\cdot|g(x)-g(x_0)|$（$g$ 已知连续），然后“取 δ=…”。</p>` },
    { h: '间断点分类（判断题常考）', html: R`
<table><tr><th>类型</th><th>左右极限</th><th>例子</th></tr>
<tr><td>可去间断点</td><td>都存在且相等，但 ≠ 函数值（或没定义）</td><td>$\frac{\sin x}{x}$ 在 0</td></tr>
<tr><td>跳跃间断点</td><td>都存在但不相等</td><td>$\mathrm{sgn}\,x$ 在 0</td></tr>
<tr><td>第二类</td><td>至少一个不存在</td><td>$\sin\frac1x$ 在 0</td></tr></table>
<p>极限函数 $f(x)=\lim\limits_{n\to\infty}\frac{x^n-1}{x^n+1}$ 这类题：按 $|x|<1$、$x=1$、$|x|>1$、$x=-1$ 分情况算，算出分段函数后再看分段点。</p>` },
    { h: '闭区间连续函数的三大“特权”', html: R`
<ul><li><b>有界、有最大最小值</b>（最值定理）</li><li><b>介值定理 / 零点定理</b>：$f(a)f(b)<0\Rightarrow$ 中间有零点</li><li><b>一致连续</b>（Cantor 定理）</li></ul>
<p>开区间、无穷区间没有这些特权。所以遇到“$[a,+\infty)$ 上连续且有极限，证有界”这类题，思路是：<span class="hl">远处用极限管住，近处是闭区间用最值定理</span>，拼起来。</p>` },
    { h: '一致连续：不一致连续怎么证', html: R`
<p>一致连续：一个 δ 管整个区间。不一致连续的标准证法：</p>
<div class="tip"><b>模板</b>找两列点 $x_n,y_n$，使 $|x_n-y_n|\to0$，但 $|f(x_n)-f(y_n)|\ge\eps_0$（固定正数）。</div>
<div class="vis" data-vis="sin1x"></div>
<p>判断一致连续的捷径：</p>
<ul><li>闭区间上连续 ⇒ 一致连续</li><li>导数有界 ⇒ 一致连续（拉格朗日：$|f(x)-f(y)|\le M|x-y|$）</li><li>有限开区间 $(a,b)$ 上连续：一致连续 ⇔ $f(a^+)$、$f(b^-)$ 都存在</li></ul>` }
  ]
};

/* ============ 2.1 导数偏导 ============ */
SF.learn['2.1'] = {
  tagline: '分段点只认定义；高阶导先拆后套',
  one: R`导数就是“瞬时变化率”，图上是切线斜率。<b>分段函数的分界点</b>只能用定义 $\lim\frac{f(x_0+h)-f(x_0)}{h}$ 算，左右分开；<b>高阶导数</b>先拆成简单函数再套公式；<b>多元可微</b>要看“误差除以距离是否 → 0”。`,
  blocks: [
    { h: '分段点求导：老老实实用定义', html: R`
$$f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$$
<div class="vis" data-vis="deriv-def"></div>
<p>分段点处步骤固定：</p>
<ol><li>先看<b>连续</b>（不连续一定不可导），这一步常常能定出参数；</li><li>算<b>左导数</b>（$h\to0^-$）和<b>右导数</b>（$h\to0^+$）；</li><li>相等才可导。</li></ol>
<div class="tip warn"><b>坑</b>分段点不能先对两段分别求导函数再代值！要用定义。</div>` },
    { h: '高阶导数：先拆，再套公式', html: R`
<p>记住这几个“n 阶导公式”：</p>
$$(\sin ax)^{(n)}=a^n\sin\!\big(ax+\tfrac{n\pi}{2}\big),\quad (\cos ax)^{(n)}=a^n\cos\!\big(ax+\tfrac{n\pi}{2}\big)$$
$$\Big(\frac{1}{x-a}\Big)^{(n)}=\frac{(-1)^n n!}{(x-a)^{n+1}},\qquad (e^{ax})^{(n)}=a^ne^{ax}$$
<p>拆法：三角函数用积化和差/降幂；有理分式拆成部分分式。</p>
<p><b>在 0 处的各阶导</b>：用泰勒展开对系数最快，$f^{(k)}(0)=k!\times(x^k\text{ 的系数})$。</p>` },
    { h: '多元：连续、偏导、可微的关系', html: R`
<p>记住这张“谁推谁”的图（箭头反过来都不成立）：</p>
$$\text{偏导连续}\ \Rightarrow\ \text{可微}\ \Rightarrow\ \text{连续 且 偏导存在}$$
<p><b>判断可微的标准做法</b>（考试最常考）：</p>
<ol><li>用定义算 $f_x(0,0)$、$f_y(0,0)$；</li><li>看极限 $\lim\limits_{(x,y)\to(0,0)}\dfrac{f(x,y)-f(0,0)-f_x x-f_y y}{\sqrt{x^2+y^2}}$ 是否为 0；</li><li>是 0 就可微；找到一条路线不是 0 就不可微。</li></ol>` },
    { h: '复合函数求偏导（变量替换题）', html: R`
<p>链式法则：$z=f(u,v)$，$u,v$ 又是 $x,y$ 的函数，则</p>
$$z_x=f_u\,u_x+f_v\,v_x,\qquad z_y=f_u\,u_y+f_v\,v_y$$
<p>画一张“树状图”：$z$ 分叉到 $u,v$，$u,v$ 再分叉到 $x,y$。求 $z_x$ 就是把所有从 $z$ 走到 $x$ 的路径加起来，每条路径上的偏导相乘。</p>
<div class="tip"><b>二阶时注意</b>$f_u$ 仍然是 $u,v$ 的函数，对 $x$ 求导时还要再链一次：$(f_u)_x=f_{uu}u_x+f_{uv}v_x$。</div>` }
  ]
};

/* ============ 2.2 中值定理 ============ */
SF.learn['2.2'] = {
  tagline: '看到 ξ 就造函数：罗尔是万能钥匙',
  one: R`中值定理的证明题，本质就一件事：<b>把要证的式子变形成 “某个函数的导数 = 0”，然后对这个函数用罗尔定理</b>。会造函数，这类题就拿下了。`,
  blocks: [
    { h: '三个定理，一张图', html: R`
<ul><li><b>罗尔</b>：$f(a)=f(b)\Rightarrow\exists\xi,\ f'(\xi)=0$（两端一样高，中间有平顶）</li>
<li><b>拉格朗日</b>：$\exists\xi,\ f'(\xi)=\dfrac{f(b)-f(a)}{b-a}$（平均速度 = 某一刻的瞬时速度）</li>
<li><b>柯西</b>：$\exists\xi,\ \dfrac{f'(\xi)}{g'(\xi)}=\dfrac{f(b)-f(a)}{g(b)-g(a)}$（两个函数一起用拉格朗日）</li></ul>
<div class="vis" data-vis="mvt"></div>
<p>条件都一样：<b>$[a,b]$ 上连续，$(a,b)$ 内可导</b>。写证明时第一句就写这个。</p>` },
    { h: '怎么选定理：看式子长相', html: R`
<table><tr><th>要证的式子</th><th>用什么</th></tr>
<tr><td>只有一个 ξ，等号右边是 0 或能移成 0</td><td>罗尔（造函数）</td></tr>
<tr><td>出现 $\frac{f(b)-f(a)}{b-a}$ 或 $f(b)-f(a)$</td><td>拉格朗日</td></tr>
<tr><td>出现两个不同函数之差的比，或 $\xi^2f'(\xi)$ 这种</td><td>柯西（把 ξ 的那部分看成 $g'$）</td></tr>
<tr><td>证不等式 $\frac{x}{1+x}<\ln(1+x)<x$</td><td>拉格朗日 + 放缩 ξ</td></tr></table>` },
    { h: '造函数三大套路', html: R`
<p><b>① 积分还原法</b>：把要证的式子里 ξ 换成 $x$，移项让一边是 0，然后想“这是谁求导得来的”。</p>
<div class="tip ok"><b>例</b>要证 $af(\xi)=(b-\xi)f'(\xi)$。变形 $\frac{f'}{f}=\frac{a}{b-x}$，两边积分 $\ln f=-a\ln(b-x)$，即 $(b-x)^af(x)=C$。所以造 $F(x)=(b-x)^af(x)$。</div>
<p><b>② 常见“乘积求导”模板</b>（背下来直接认）：</p>
$$f'+f\to e^xf,\quad f'-f\to e^{-x}f,\quad xf'+f\to xf,\quad xf'-f\to\frac fx$$
<p><b>③ 差函数</b>：给了 $0\le f(x)\le g(x)$ 之类的条件，要证 $f'(\xi)=g'(\xi)$，就造 $F=f-g$。</p>` },
    { h: '广义罗尔：区间无限长也能用', html: R`
<p>如果 $F$ 在 $(a,+\infty)$ 可导，且 $\lim\limits_{x\to a^+}F=\lim\limits_{x\to+\infty}F=A$，那么也存在 $\xi$ 使 $F'(\xi)=0$。</p>
<p>直观理解：从 A 出发、最后又回到 A，中间要么一直是 A，要么有最高点或最低点，那里导数是 0。</p>
<div class="tip"><b>用法</b>$0\le f(x)\le\frac{x}{1+x^2}$ 这类题：两边夹出 $f(0)=0$、$f(+\infty)=0$，于是 $F=f-\frac{x}{1+x^2}$ 两端都是 0，套广义罗尔。</div>` }
  ]
};

/* ============ 2.3 泰勒 ============ */
SF.learn['2.3'] = {
  tagline: '证明题：在“特殊点”展开，再相加相减',
  one: R`泰勒公式的证明题套路非常固定：<b>选一个“信息最多”的点展开</b>（导数为 0 的点、中点、端点），把已知的点代进去，<b>两式相加或相减消掉不要的项</b>，最后用已知的界去放缩。`,
  blocks: [
    { h: '带拉格朗日余项的泰勒公式', html: R`
$$f(x)=f(x_0)+f'(x_0)(x-x_0)+\frac{f''(\xi)}{2}(x-x_0)^2$$
<p>这是“展开到一阶，余项用二阶导”的版本，考试 90% 用这个就够。$\xi$ 在 $x$ 与 $x_0$ 之间。</p>
<div class="tip"><b>记法</b>前面是“切线”，最后一项是“弯曲带来的误差”。$|f''|\le M$ 就是在说“弯得不厉害”。</div>` },
    { h: '在哪里展开？', html: R`
<table><tr><th>题目给了什么</th><th>在哪展开</th></tr>
<tr><td>最大值/最小值在内部某点 $x_0$</td><td>在 $x_0$（因为 $f'(x_0)=0$，一阶项消失）</td></tr>
<tr><td>端点值 $f(0),f(1)$，要估计 $f'(x)$</td><td>在任意点 $x$ 处展开，把 0 和 1 代进去</td></tr>
<tr><td>出现中点 $\frac{a+b}{2}$</td><td>在中点展开</td></tr></table>
<div class="vis" data-vis="taylor-max"></div>` },
    { h: '标准动作：两式相减', html: R`
<p>估计 $|f'(x)|$ 的经典写法：在 $x$ 处展开，分别代入 $t=0$ 和 $t=1$：</p>
$$f(0)=f(x)-f'(x)x+\tfrac12f''(\xi_1)x^2$$
$$f(1)=f(x)+f'(x)(1-x)+\tfrac12f''(\xi_2)(1-x)^2$$
<p>下式减上式，$f(x)$ 消掉，得到 $f'(x)$ 的表达式，再取绝对值、用 $|f|\le\cdots$、$|f''|\le\cdots$ 放缩，最后用 $x^2+(1-x)^2\le1$。</p>` }
  ]
};

/* ============ 3.1 定积分 ============ */
SF.learn['3.1'] = {
  tagline: '变限积分求导 + 洛必达，积分极限靠拆和夹',
  one: R`定积分这章考三样：<b>①含积分的极限</b>（变上限积分 + 洛必达）；<b>②积分号里带 n 的极限</b>（拆区间 / 两边夹）；<b>③反常积分计算</b>（换元、对称）。`,
  blocks: [
    { h: '变上限积分求导（最高频）', html: R`
$$\frac{d}{dx}\int_{a}^{\varphi(x)}f(t)\,dt=f(\varphi(x))\,\varphi'(x)$$
$$\frac{d}{dx}\int_{\psi(x)}^{\varphi(x)}f(t)\,dt=f(\varphi(x))\varphi'(x)-f(\psi(x))\psi'(x)$$
<p>口诀：<span class="hl">“上限代进去乘上限导数，减去下限代进去乘下限导数”</span>。</p>
<p>含积分的 $\frac00$ 极限：直接洛必达，分子分母分别求导，积分就消失了。</p>` },
    { h: '积分号里有 n：拆区间', html: R`
<p>比如 $\lim\int_0^{\pi/2}(1-\sin x)^ndx$：被积函数在大部分地方 &lt; 1，n 次方后 → 0，只有 $x=0$ 附近是 1。</p>
<div class="tip"><b>套路</b>任给小 $\eps$，拆成 $[0,\eps]$ 和 $[\eps,\frac\pi2]$：
<br>前一段：被积函数 ≤ 1，积分 ≤ $\eps$（区间短）；
<br>后一段：被积函数 ≤ $(1-\sin\eps)^n$，n 大时很小（底数 &lt; 1）。</div>
<p>两段加起来可以任意小，所以极限是 0。</p>` },
    { h: '积分号里有 n：变量替换后用已知积分', html: R`
<p>$\lim\int_0^1\frac{n}{n^2x^2+1}f(x)dx$：令 $t=nx$，变成 $\int_0^n\frac{f(t/n)}{1+t^2}dt$，而 $\int_0^\infty\frac{dt}{1+t^2}=\frac\pi2$。</p>
<p>直观：$\frac{n}{n^2x^2+1}$ 是一个越来越尖、面积始终约 $\frac\pi2$ 的“尖峰”，挤在 $x=0$ 处，所以积分 → $\frac\pi2f(0)$。</p>` },
    { h: '反常积分的两个绝招', html: R`
<p><b>① 倒代换 $x=\frac1t$</b>：$\int_0^\infty\frac{\ln x}{1+x^2}dx$，令 $x=\frac1t$ 后发现等于自己的相反数，所以 = 0。</p>
<p><b>② 对称 $x=\frac\pi2-t$</b>：$\int_0^{\pi/2}\ln\sin x\,dx=\int_0^{\pi/2}\ln\cos x\,dx$，两个加起来用二倍角 $\sin x\cos x=\frac12\sin2x$，可以解出来。</p>
<div class="tip warn"><b>记得</b>反常积分要先说它收敛（或在计算中体现），比如 $|\ln\sin x|$ 在 0 附近像 $|\ln x|$，可积。</div>` }
  ]
};

/* ============ 3.2 重积分 ============ */
SF.learn['3.2'] = {
  tagline: '第一步：画区域！第二步：选穿线方向',
  one: R`重积分 = 在一块区域上“铺满小方块再加起来”。所有题<b>第一步都是画区域</b>，然后决定用“竖线穿”（先 y 后 x）、“横线穿”（先 x 后 y）还是“射线穿”（极坐标）。`,
  blocks: [
    { h: '穿线法：定上下限的唯一方法', html: R`
<p><b>X 型（竖着穿）</b>：x 在 $[a,b]$ 上走，每个 x 处画一条竖线，<span class="hl">从下面那条曲线穿入、上面那条穿出</span>，就是 y 的上下限：</p>
$$\iint_Df\,dxdy=\int_a^bdx\int_{y_1(x)}^{y_2(x)}f(x,y)\,dy$$
<div class="vis" data-vis="region-g0"></div>
<p><b>Y 型（横着穿）</b>同理，从左边曲线穿入、右边曲线穿出。</p>` },
    { h: '什么时候要交换积分次序？', html: R`
<p>当内层积分<b>积不出来</b>时！典型的积不出来的函数：</p>
$$e^{x^2},\ e^{-x^2},\ \frac{\sin x}{x},\ \sin x^2,\ e^{y/x}$$
<p>步骤：①根据原来的上下限画出区域；②换个方向重新穿线；③写出新上下限。</p>
<div class="vis" data-vis="region-g3"></div>` },
    { h: '极坐标：区域是圆，或被积函数有 $x^2+y^2$', html: R`
$$x=r\cos\theta,\ y=r\sin\theta,\qquad dxdy=r\,drd\theta$$
<p>别忘了多出来的那个 <b>$r$</b>！定限也是穿线：从原点发射线，看射线从哪穿入（r 下限）、从哪穿出（r 上限）；θ 的范围是区域张开的角度。</p>
<p>常用：圆 $x^2+y^2=2ax$ 写成 $r=2a\cos\theta$；直线 $x=a$ 写成 $r=\frac{a}{\cos\theta}$。</p>
<div class="vis" data-vis="region-g5"></div>` },
    { h: '一般换元：找 u、v，算雅可比', html: R`
<p>区域边界是 $x+y=c$、$xy=c$、$y=kx$ 这种“一族族的线”时，就把它们设成新变量：</p>
$$dxdy=|J|\,dudv,\qquad J=\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}x_u&x_v\\y_u&y_v\end{vmatrix}$$
<div class="tip"><b>小技巧</b>如果从 u,v 解出 x,y 很麻烦，可以先算 $\frac{\partial(u,v)}{\partial(x,y)}$，再取倒数。</div>` },
    { h: '三重积分：柱坐标', html: R`
<p>区域由 $z=\sqrt{x^2+y^2}$（锥）、$z=x^2+y^2$（抛物面）围成时，用柱坐标：</p>
$$x=r\cos\theta,\ y=r\sin\theta,\ z=z,\qquad dV=r\,drd\theta dz$$
<p>步骤：先求两个曲面的交线（投影到 xOy 面上的圆），定 r、θ 的范围；再在每个 (r,θ) 处竖着穿，定 z 的范围。</p>
<div class="vis" data-vis="surf-paraboloid"></div>` }
  ]
};

/* ============ 3.3 曲线积分 ============ */
SF.learn['3.3'] = {
  tagline: '闭曲线想格林；积分与路径无关就找原函数',
  one: R`第二型曲线积分 $\int_LPdx+Qdy$ 可以理解成“力沿路径做的功”。三条路：<b>直接参数化代入</b>；<b>闭曲线用格林公式</b>变成二重积分；<b>满足 $Q_x=P_y$ 就与路径无关</b>，随便换条好走的路或者直接找原函数。`,
  blocks: [
    { h: '直接算：参数化', html: R`
<p>把曲线写成 $x=x(t),y=y(t)$，$t$ 从起点走到终点：</p>
$$\int_LPdx+Qdy=\int_{t_{\text{起}}}^{t_{\text{终}}}\big[P\,x'(t)+Q\,y'(t)\big]dt$$
<p><b>第一型</b>（对弧长，如求弧长）：$ds=\sqrt{x'(t)^2+y'(t)^2}\,dt$，下限一定小于上限。曲线是 $y=f(x)$ 时，$ds=\sqrt{1+f'(x)^2}\,dx$。</p>` },
    { h: '格林公式（闭曲线的首选）', html: R`
$$\oint_{L}P\,dx+Q\,dy=\iint_D\Big(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Big)dxdy$$
<p>条件：①$L$ 是 $D$ 的边界，<b>逆时针</b>（正向：沿着走时区域在左手边）；②$P,Q$ 在 $D$ 上有连续偏导。</p>
<div class="vis" data-vis="green-k3"></div>
<div class="tip warn"><b>两个坑</b>①顺时针要加负号；②曲线不闭合时，先补一条线段让它闭合，最后再减掉补的那段。</div>` },
    { h: '挖洞法：函数在区域里有“坏点”', html: R`
<p>像 $\frac{xdy-ydx}{4x^2+y^2}$ 在原点没定义，如果原点在区域内，不能直接用格林。办法：</p>
<ol><li>在原点周围挖一个小圈（形状跟分母配合，这里取 $4x^2+y^2=\eps^2$）；</li><li>大圈和小圈之间用格林（通常 $Q_x=P_y$，积分 = 0）；</li><li>于是大圈上的积分 = 小圈上的积分，小圈上分母是常数 $\eps^2$，直接算。</li></ol>
<div class="vis" data-vis="green-hole"></div>` },
    { h: '与路径无关：找原函数', html: R`
<p>在单连通区域内，下面四件事是一回事：</p>
<ul><li>$\frac{\partial Q}{\partial x}=\frac{\partial P}{\partial y}$（<b>检验用这个</b>）</li><li>沿任意闭曲线积分为 0</li><li>积分只和起点终点有关</li><li>$Pdx+Qdy$ 是某个函数 $u$ 的全微分（$du=Pdx+Qdy$）</li></ul>
<p>求原函数：沿折线 $(0,0)\to(x,0)\to(x,y)$ 积分，或者“凑”：把 $Pdx+Qdy$ 拆成几个 $d(\cdots)$ 之和。</p>` }
  ]
};

/* ============ 3.4 曲面积分 ============ */
SF.learn['3.4'] = {
  tagline: '对称性先上；封闭曲面用高斯，不封闭就补面',
  one: R`曲面积分两类：<b>第一型</b>（$dS$，求质量那种）投影到坐标面化成二重积分；<b>第二型</b>（$dydz,dzdx,dxdy$，求流量那种）封闭就用<b>高斯公式</b>，不封闭就<b>补一块面</b>再用。`,
  blocks: [
    { h: '第一型：投影 + 对称', html: R`
<p>曲面 $z=z(x,y)$ 投影到 xOy 面上的区域 $D$：</p>
$$\iint_\Sigma f\,dS=\iint_Df(x,y,z(x,y))\sqrt{1+z_x^2+z_y^2}\,dxdy$$
<p><b>先看对称性</b>：曲面关于 $x=0$ 对称、被积函数是 $x$ 的奇函数 → 那部分积分为 0。</p>
<div class="vis" data-vis="surf-hemi"></div>
<div class="tip"><b>球面小技巧</b>在球面 $x^2+y^2+z^2=a^2$ 上，被积函数里的 $x^2+y^2+z^2$ 可以直接换成 $a^2$。</div>` },
    { h: '高斯公式', html: R`
$$\oiint_{\Sigma\text{外侧}}P\,dydz+Q\,dzdx+R\,dxdy=\iiint_\Omega\Big(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}\Big)dV$$
<p>条件：曲面封闭、取外侧；P、Q、R 在 Ω 内有连续偏导（原点没定义就要挖小球）。</p>
<div class="tip ok"><b>球面上的妙用</b>$\oiint\frac{xdydz+ydzdx+zdxdy}{(x^2+y^2+z^2)^{3/2}}$ 在球面 $x^2+y^2+z^2=R^2$ 上，分母就是常数 $R^3$，先代进去再用高斯，就不怕原点了。</div>` },
    { h: '补面法：曲面不封闭', html: R`
<div class="vis" data-vis="surf-cone"></div>
<ol><li>补一块简单的面（通常是平面圆盘），让它和原曲面一起围成封闭区域；</li><li>封闭曲面用高斯；</li><li>减去补的那块面上的积分（平面上很好算，因为 $dz=0$ 等）。</li></ol>
<div class="tip warn"><b>方向别弄错</b>补的面要和原曲面一起构成“外侧”。比如锥面取外侧（斜向下），顶盖就取上侧。</div>` }
  ]
};

/* ============ 4.1 数项级数 ============ */
SF.learn['4.1'] = {
  tagline: '一张流程图判敛散：先看通项，再选判别法',
  one: R`级数 $\sum a_n$ 收敛 = 部分和 $S_n$ 停在某个高度不再往上涨。判断的流程是固定的：<b>通项不趋于 0 直接发散</b>；正项级数用<b>比较/比值/根值</b>；正负交错用<b>莱布尼茨</b>。`,
  blocks: [
    { h: '看图理解：收敛与发散', html: R`<div class="vis" data-vis="series"></div>
<p>两个最重要的“参照物”，背下来：</p>
<ul><li>$p$ 级数 $\sum\frac1{n^p}$：$p>1$ 收敛，$p\le1$ 发散。</li><li>等比级数 $\sum q^n$：$|q|<1$ 收敛，$|q|\ge1$ 发散。</li></ul>` },
    { h: '判敛散流程图', html: R`
<ol><li><b>通项 $a_n\to0$ 吗？</b>不是 → 直接发散。是 → 继续。</li>
<li><b>正项级数</b>：
<ul><li>有阶乘、$n^n$、$a^n$ → <b>比值法</b> $\lim\frac{a_{n+1}}{a_n}=\rho$，$\rho<1$ 收敛</li><li>有 $(\cdots)^n$ → <b>根值法</b> $\lim\sqrt[n]{a_n}$</li><li>其他 → <b>比较法</b>：找等价的 $\frac1{n^p}$（用等价无穷小/泰勒）</li></ul></li>
<li><b>交错级数</b> $\sum(-1)^{n}u_n$：先看 $\sum|a_n|$ 是否收敛（绝对收敛）；不然用<b>莱布尼茨</b>：$u_n$ 单调减且 → 0 ⇒ 收敛。</li></ol>
<div class="tip"><b>特殊比较对象</b>$\sum\frac{1}{n\ln n}$ 发散，$\sum\frac{1}{n\ln^2n}$ 收敛（积分判别法）。</div>` },
    { h: '莱布尼茨的“单调递减”怎么证', html: R`
<p>把 $u_n$ 换成连续变量 $u(x)$，求导看正负。</p>
<div class="tip ok"><b>例</b>$u(x)=\frac{\ln x}{\sqrt x}$，$u'(x)=\frac{2-\ln x}{2x^{3/2}}$，当 $x>e^2$ 时 $u'<0$，所以从某项起单调减。（“从某项起”就够了。）</div>` }
  ]
};

/* ============ 4.2 函数项级数 ============ */
SF.learn['4.2'] = {
  tagline: '一致收敛：M 判别法打天下',
  one: R`函数项级数是“每一项都是函数”的级数。一致收敛的意思是：<b>整个区间上最大的误差都 → 0</b>。证明一致收敛 90% 用 <b>M 判别法</b>：给每一项找一个和 x 无关的上界 $M_n$，且 $\sum M_n$ 收敛。`,
  blocks: [
    { h: '一致收敛 = 最大误差 → 0', html: R`<div class="vis" data-vis="uniform-xn"></div>
$$\sum u_n(x)\ \text{在}\ I\ \text{上一致收敛}\iff\lim_{n\to\infty}\sup_{x\in I}|R_n(x)|=0$$
<p>$R_n(x)$ 是余项（尾巴）。普通收敛只要每个 x 处尾巴 → 0；一致收敛要求所有 x 的尾巴<b>同时</b> → 0。</p>` },
    { h: 'M 判别法（Weierstrass）', html: R`
<div class="tip"><b>模板</b>若对所有 $x\in I$ 都有 $|u_n(x)|\le M_n$，且 $\sum M_n$ 收敛，则 $\sum u_n(x)$ 在 $I$ 上一致收敛（且绝对收敛）。</div>
<p>找 $M_n$ 的办法：</p>
<ul><li>$|\sin nx|\le1$、$|\cos nx|\le1$ 直接放掉；</li><li>求 $|u_n(x)|$ 在 $I$ 上的最大值（求导找极值点）。</li></ul>` },
    { h: '证明不一致收敛', html: R`
<p>用柯西准则的否定：找到 $\eps_0$，对每个 n 都能找到一个点 $x_n$，使一段和 $\sum_{k=n+1}^{2n}u_k(x_n)\ge\eps_0$。</p>
<p>或者：每一项都连续，但和函数不连续 ⇒ 不一致收敛。</p>
<p>交错型的级数（莱布尼茨型）一致收敛常用余项估计：$|R_n(x)|\le u_{n+1}(x)\le$ 与 x 无关的数 → 0。</p>` }
  ]
};

/* ============ 4.3 幂级数 ============ */
SF.learn['4.3'] = {
  tagline: '先求 R，再单独查两个端点；求和函数靠逐项求导/积分',
  one: R`幂级数 $\sum a_nx^n$ 的收敛范围是一个以 0 为中心的区间。<b>先求收敛半径 $R$</b>（比值法），<b>再把 $x=\pm R$ 代进去单独判断</b>。求和函数：<b>逐项求导或逐项积分</b>，变成已知的 $\frac1{1-x}$。`,
  blocks: [
    { h: '收敛半径与收敛域', html: R`
$$R=\lim_{n\to\infty}\left|\frac{a_n}{a_{n+1}}\right|\quad\text{或}\quad\frac1R=\lim\sqrt[n]{|a_n|}$$
<div class="vis" data-vis="power-line"></div>
<div class="tip warn"><b>缺项时</b>（比如只有 $x^{2n}$、$x^{3n-1}$）不能直接用系数公式，要对整个通项 $|u_n(x)|$ 用比值法：$\lim\left|\frac{u_{n+1}}{u_n}\right|<1$ 解出 x 的范围。</div>` },
    { h: R`求和函数：凑成 $\frac1{1-x}$`, html: R`
$$\frac{1}{1-x}=\sum_{n=0}^\infty x^n\quad(|x|<1)$$
<ul><li>系数里有 $n$（如 $\sum nx^{n-1}$）→ 它是 $\sum x^n$ 的<b>导数</b>：$\left(\frac{1}{1-x}\right)'=\frac1{(1-x)^2}$。</li><li>系数里有 $\frac1n$（如 $\sum\frac{x^n}{n}$）→ 它是 $\sum x^{n-1}$ 的<b>积分</b>：$=-\ln(1-x)$。</li></ul>
<p>求数项级数的和（如 $\sum\frac{n}{2^n}$）：先求和函数 $S(x)$，再代入 $x=\frac12$。</p>` },
    { h: '必背展开式', html: R`
$$e^x=\sum\frac{x^n}{n!},\quad \frac1{1+x}=\sum(-1)^nx^n,\quad \ln(1+x)=\sum_{n\ge1}\frac{(-1)^{n-1}x^n}{n}$$
$$\arctan x=\sum\frac{(-1)^nx^{2n+1}}{2n+1},\quad \sin x=\sum\frac{(-1)^nx^{2n+1}}{(2n+1)!}$$
<p>函数展开题：先求导，看导数是不是 $\frac1{1+x^2}$ 这种能展开的，展开后再逐项积分回去。</p>` }
  ]
};
})();
