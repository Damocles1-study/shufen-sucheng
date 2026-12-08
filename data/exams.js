/* 三套模拟卷：选择 5×4 + 填空 5×4 + 计算 4×10 + 证明 2×10 = 100 */
(function () {
const R = SF.R;
const ch = (q, opts, ans, sol, ref) => ({ type: 'choice', q, opts, ans, sol, pts: 4, ref });
const fi = (q, ans, sol, ref) => ({ type: 'fill', q, ans, sol, pts: 4, ref });
const ca = (q, ans, sol, ref) => ({ type: 'calc', q, ans, sol, pts: 10, ref });
const pr = (q, ans, sol, ref) => ({ type: 'proof', q, ans, sol, pts: 10, ref });

SF.exams = [
{ id: 'A', title: '模拟卷 A · 基础稳分卷', desc: '全是“必拿分”题型，目标 80+。', time: 120, total: 100, secs: [
  { name: '一、选择题（每题 4 分，共 20 分）', qs: [
    ch(R`$\lim\limits_{n\to\infty}\big(1+\frac2n\big)^n=$`, ['$e$', '$e^2$', '$2$', '$1$'], 'B', R`$1^\infty$ 型：$n\cdot\frac2n=2$，结果 $e^2$。`, 'L1'),
    ch(R`下列极限（$(x,y)\to(0,0)$）存在的是`, [R`$\frac{xy}{x^2+y^2}$`, R`$\frac{x^2y}{x^2+y^2}$`, R`$\frac{x^2}{x^2+y^2}$`, R`$\frac{x^3-y^3}{x^3+y^3}$`], 'B', R`B：$|\frac{x^2y}{x^2+y^2}|\le|y|\to0$。A、C 沿 $y=kx$ 结果含 $k$；D 两累次极限 $-1\ne1$。`, 'D0'),
    ch(R`$f$ 在闭区间 $[a,b]$ 上连续是 $f$ 在 $[a,b]$ 上一致连续的`, ['充分非必要条件', '必要非充分条件', '充要条件', '既不充分也不必要'], 'C', R`Cantor 定理：闭区间上连续 ⇒ 一致连续；一致连续 ⇒ 连续。所以充要。`, 'C6'),
    ch(R`级数 $\sum\limits_{n=1}^\infty\frac1{n^p}$ 收敛的充要条件是`, ['$p>0$', '$p\\ge1$', '$p>1$', '$p<1$'], 'C', R`p 级数：$p>1$ 收敛。`, 'Q0'),
    ch(R`若 $z=f(x,y)$ 在 $(0,0)$ 处两个偏导数都存在，则 $f$ 在 $(0,0)$ 处`, ['一定连续', '一定可微', '不一定连续', '偏导数一定连续'], 'C', R`偏导存在推不出连续，例如 $\frac{xy}{x^2+y^2}$（补 $f(0,0)=0$）。`, 'P6')
  ] },
  { name: '二、填空题（每题 4 分，共 20 分）', qs: [
    fi(R`$\lim\limits_{x\to0^+}(\cos\sqrt x)^{\frac1x}=$ ______`, R`$e^{-\frac12}$`, R`$\frac{\cos\sqrt x-1}{x}\to-\frac12$。`, 'L3'),
    fi(R`$\lim\limits_{n\to\infty}\Big(\frac1{n+1}+\frac1{n+2}+\cdots+\frac1{2n}\Big)=$ ______`, R`$\ln2$`, R`$=\int_0^1\frac{dx}{1+x}$。`, 'L6'),
    fi(R`设 $a_1=\sqrt6$，$a_n=\sqrt{6+a_{n-1}}$，则 $\lim\limits_{n\to\infty}a_n=$ ______`, R`$3$`, R`$A=\sqrt{6+A}$，取正根 3。`, 'R1'),
    fi(R`$\int_0^1dx\int_x^1e^{y^2}dy=$ ______`, R`$\frac{e-1}{2}$`, R`换序 $\int_0^1ye^{y^2}dy$。`, 'G0'),
    fi(R`幂级数 $\sum\limits_{n=1}^\infty\frac{x^n}{n\cdot3^n}$ 的收敛域为 ______`, R`$[-3,3)$`, R`$R=3$，$x=-3$ 收敛，$x=3$ 发散。`, 'W0')
  ] },
  { name: '三、计算题（每题 10 分，共 40 分）', qs: [
    ca(R`求 $\lim\limits_{x\to0^+}\dfrac{e^x-1-x}{\sqrt{1-x}-\cos\sqrt x}$。`, R`$-3$`, R`分子 $\frac{x^2}{2}+o(x^2)$；$\sqrt{1-x}=1-\frac x2-\frac{x^2}8+o(x^2)$，$\cos\sqrt x=1-\frac x2+\frac{x^2}{24}+o(x^2)$，分母 $-\frac{x^2}{6}+o(x^2)$，极限 $-3$。`, 'L5'),
    ca(R`设 $f(x)=\frac1x-\frac1{e^x-1}\ (x\ne0)$，$f(0)=\frac12$，讨论 $f$ 在 $x=0$ 处的连续性与可导性。`, R`连续，$f'(0)=-\frac1{12}$`, R`通分 $f=\frac{e^x-1-x}{x(e^x-1)}\to\frac12$；$\frac{f(x)-\frac12}{x}=\frac{2(e^x-1-x)-x(e^x-1)}{2x^2(e^x-1)}$，分子 $-\frac{x^3}6+o(x^3)$，分母 $\sim2x^3$，故 $f'(0)=-\frac1{12}$。`, 'P2'),
    ca(R`计算 $\int_C(y+\sin x)dx+\cos y\,dy$，$C$ 为从 $A(0,0)$ 沿 $y=x(\pi-x)$ 到 $B(\pi,0)$、再沿 $x$ 轴回到 $A$ 的闭曲线。`, R`$\frac{\pi^3}{6}$`, R`$C$ 为顺时针，$Q_x-P_y=-1$，$\oint=-\iint_D(-1)dxdy=\int_0^\pi x(\pi-x)dx=\frac{\pi^3}6$。`, 'K3'),
    ca(R`求 $\sum\limits_{n=1}^\infty nx^{n-1}$ 的和函数，并求 $\sum\limits_{n=1}^\infty\frac{n}{2^n}$。`, R`$\frac1{(1-x)^2}\ (|x|<1)$；$2$`, R`$\sum nx^{n-1}=(\frac1{1-x})'=\frac{1}{(1-x)^2}$；$\sum\frac{n}{2^n}=\frac12S(\frac12)=2$。`, 'W2')
  ] },
  { name: '四、证明题（每题 10 分，共 20 分）', qs: [
    pr(R`设 $x_1=1$，$x_{n+1}=\sqrt{2+x_n}$，证明 $\{x_n\}$ 收敛并求其极限。`, R`$\lim x_n=2$`, R`(1) 归纳：$x_1<2$，若 $x_k<2$ 则 $x_{k+1}<\sqrt4=2$；(2) $x_{n+1}^2-x_n^2=(2-x_n)(1+x_n)>0$，单调增；(3) 单调有界收敛，$A=\sqrt{2+A}$，$A=2$。`, 'R1'),
    pr(R`设 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，$f(a)=f(b)=0$。证明存在 $\xi\in(a,b)$ 使 $f'(\xi)+f(\xi)=0$。`, R`$F(x)=e^xf(x)$ 用罗尔`, R`令 $F(x)=e^xf(x)$，$F(a)=F(b)=0$，由罗尔定理 $\exists\xi$，$F'(\xi)=e^\xi[f'(\xi)+f(\xi)]=0$，而 $e^\xi\ne0$，得证。`, 'M3')
  ] }
] },

{ id: 'B', title: '模拟卷 B · 稳中求进卷', desc: '必拿分为主，混入几道“争取分”。', time: 120, total: 100, secs: [
  { name: '一、选择题（每题 4 分，共 20 分）', qs: [
    ch(R`当 $x\to0$ 时，$\sqrt{1+x^2}-1$ 是 $x^2$ 的`, ['高阶无穷小', '低阶无穷小', '同阶但不等价的无穷小', '等价无穷小'], 'C', R`$\sqrt{1+x^2}-1\sim\frac{x^2}{2}$，比值 → $\frac12$。`, 'L5'),
    ch(R`$f(x,y)=\frac{xy}{x^2+y^2}$ 沿直线 $y=x$ 趋于原点时的极限为`, ['$0$', R`$\frac12$`, '$1$', '不存在'], 'B', R`$\frac{x^2}{2x^2}=\frac12$。`, 'N0'),
    ch(R`对 $f(x)=|x|$ 在 $[-1,1]$ 上应用罗尔定理，正确的是`, [R`适用，$\xi=0$`, R`不适用，因为 $f$ 在 $x=0$ 不可导`, R`不适用，因为 $f$ 不连续`, R`不适用，因为 $f(-1)\ne f(1)$`], 'B', R`$f$ 连续且 $f(-1)=f(1)$，但在 0 处不可导，罗尔条件不满足。`, 'M3'),
    ch(R`级数 $\sum\limits_{n=1}^\infty\frac{(-1)^{n-1}}{n}$`, ['绝对收敛', '条件收敛', '发散', '敛散性不能确定'], 'B', R`莱布尼茨收敛；$\sum\frac1n$ 发散，故条件收敛。`, 'Q2'),
    ch(R`格林公式 $\oint_LPdx+Qdy=\iint_D(Q_x-P_y)dxdy$ 中，$L$ 的方向应取`, ['顺时针', '正向（沿 L 走时区域在左侧）', '任意方向', '沿 L 走时区域在右侧'], 'B', R`边界正向：区域在左手边（外边界逆时针）。`, 'K3')
  ] },
  { name: '二、填空题（每题 4 分，共 20 分）', qs: [
    fi(R`设 $a,b,c>0$，$\lim\limits_{n\to\infty}\Big(\frac{\sqrt[n]a+\sqrt[n]b+\sqrt[n]c}{3}\Big)^n=$ ______`, R`$\sqrt[3]{abc}$`, R`$n(u-1)\to\frac{\ln a+\ln b+\ln c}3$。`, 'L1'),
    fi(R`$\lim\limits_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}=$ ______`, R`$0$`, R`$\le|y|\to0$。`, 'D0'),
    fi(R`若 $\lim\limits_{x\to0}\frac{1}{bx-\sin x}\int_0^x\frac{t^2}{\sqrt{a+t^2}}dt=1$，则 $a=$ ___，$b=$ ___`, R`$a=4,\ b=1$`, R`洛必达后需 $b=1$，再由 $\frac{2}{\sqrt a}=1$ 得 $a=4$。`, 'I1'),
    fi(R`$\iint_{x^2+y^2\le x+y}(x+y)\,dxdy=$ ______`, R`$\frac\pi2$`, R`平移极坐标，等于 $1\times$ 圆面积 $\frac\pi2$。`, 'G1'),
    fi(R`曲线 $y=\ln(1-x^2)$ 上 $0\le x\le\frac12$ 一段的弧长为 ______`, R`$\ln3-\frac12$`, R`$\sqrt{1+y'^2}=\frac{1+x^2}{1-x^2}$。`, 'K1')
  ] },
  { name: '三、计算题（每题 10 分，共 40 分）', qs: [
    ca(R`求 $y=\sin^6x+\cos^6x$ 的 $n$ 阶导数。`, R`$\frac38\cdot4^n\cos(4x+\frac{n\pi}{2})$`, R`$y=1-3\sin^2x\cos^2x=\frac58+\frac38\cos4x$，套公式。`, 'P0'),
    ca(R`计算 $\iint_De^{\frac{y}{x+y}}dxdy$，$D:x+y\le1,x\ge0,y\ge0$。`, R`$\frac{e-1}2$`, R`令 $u=x+y,v=y$，$|J|=1$，$D'=\{0\le v\le u\le1\}$，$\int_0^1du\int_0^ue^{v/u}dv=\int_0^1(e-1)u\,du$。`, 'G4'),
    ca(R`计算 $\iint_D\frac{dxdy}{(x^2+y^2)^2}$，$D:x^2+y^2\le2x,\ x\ge1$。`, R`$\frac\pi8$`, R`极坐标 $-\frac\pi4\le\theta\le\frac\pi4$，$\sec\theta\le r\le2\cos\theta$，$\int(\frac{\cos^2\theta}2-\frac1{8\cos^2\theta})d\theta=\frac\pi8$。`, 'G5'),
    ca(R`计算 $\oiint_S\frac{xdydz+ydzdx+zdxdy}{(x^2+y^2+z^2)^{3/2}}$，$S$ 为球面 $x^2+y^2+z^2=R^2$ 外侧。`, R`$4\pi$`, R`先代入分母 $=R^3$，再用高斯：$\frac{1}{R^3}\cdot3\cdot\frac43\pi R^3=4\pi$。`, 'S2')
  ] },
  { name: '四、证明题（每题 10 分，共 20 分）', qs: [
    pr(R`证明 $f(x)=\sin\frac1x$ 在 $(0,1)$ 内不一致连续。`, R`取 $x_n=\frac1{2n\pi+\frac\pi2},y_n=\frac1{2n\pi}$`, R`$|x_n-y_n|\to0$，但 $|f(x_n)-f(y_n)|=1$。取 $\eps_0=\frac12$，对任意 $\delta$，$n$ 充分大时 $|x_n-y_n|<\delta$ 而函数值差 $\ge\eps_0$。`, 'C5'),
    pr(R`设 $f$ 在 $[0,1]$ 上二阶可导，$f(0)=f(1)$，$|f''(x)|\le M$。证明 $|f'(x)|\le\frac M2$。`, R`在 $x$ 处展开，代入 0、1 相减`, R`$f(0)=f(x)-f'(x)x+\frac12f''(\xi_1)x^2$，$f(1)=f(x)+f'(x)(1-x)+\frac12f''(\xi_2)(1-x)^2$，相减得 $|f'(x)|\le\frac M2[x^2+(1-x)^2]\le\frac M2$。`, 'T2')
  ] }
] },

{ id: 'C', title: '模拟卷 C · 冲刺拔高卷', desc: '难度略高于考试，做完 C 卷心里就有底了。', time: 120, total: 100, secs: [
  { name: '一、选择题（每题 4 分，共 20 分）', qs: [
    ch(R`$\lim\limits_{n\to\infty}\frac{5^nn!}{(2n)^n}=$`, ['$0$', '$1$', R`$\frac{5}{2e}$`, '$+\\infty$'], 'A', R`相邻项之比 → $\frac{5}{2e}<1$，所以 → 0。`, 'L8'),
    ch(R`$f(x)=\lim\limits_{n\to\infty}\frac{x^n-1}{x^n+1}$ 在 $x=1$ 处`, ['连续', '是可去间断点', '是跳跃间断点', '是第二类间断点'], 'C', R`$f(1^-)=-1$，$f(1^+)=1$。`, 'C1'),
    ch(R`$f(x,y)=\frac{xy}{\sqrt{x^2+y^2}}$，$f(0,0)=0$，则 $f$ 在 $(0,0)$ 处`, ['不连续', '连续但偏导数不存在', '偏导数存在但不可微', '可微'], 'C', R`见 P6：连续、偏导为 0，但 $\frac{f}{\rho}=\frac{xy}{x^2+y^2}$ 不 → 0。`, 'P6'),
    ch(R`级数 $\sum\limits_{n=2}^\infty\frac{1}{n\ln n}$`, ['收敛', '发散', '条件收敛', '绝对收敛'], 'B', R`积分判别：$\int_2^\infty\frac{dx}{x\ln x}=\ln\ln x\big|_2^\infty=\infty$。`, 'Q1'),
    ch(R`若幂级数 $\sum a_nx^n$ 在 $x=-2$ 处条件收敛，则其收敛半径 $R$`, ['$R<2$', '$R=2$', '$R>2$', '不能确定'], 'B', R`在 $-2$ 收敛 ⇒ $R\ge2$；若 $R>2$ 则 $-2$ 在收敛区间内部应绝对收敛，矛盾。故 $R=2$。`, 'W0')
  ] },
  { name: '二、填空题（每题 4 分，共 20 分）', qs: [
    fi(R`$\lim\limits_{n\to\infty}\frac{\sqrt[n]{n(n+1)\cdots(2n-1)}}{n}=$ ______`, R`$\frac4e$`, R`取对数 $\to\int_0^1\ln(1+x)dx=2\ln2-1$。`, 'L7'),
    fi(R`设 $u_1=3$，$u_{n+1}=3+\frac4{u_n}$，则 $\lim\limits_{n\to\infty}u_n=$ ______`, R`$4$`, R`$|u_{n+1}-4|\le\frac13|u_n-4|$。`, 'R3'),
    fi(R`$\int_0^{\frac\pi2}\ln\sin x\,dx=$ ______`, R`$-\frac\pi2\ln2$`, R`对称 + 二倍角解方程。`, 'I3'),
    fi(R`$\Omega$ 由 $z=\sqrt{x^2+y^2}$ 与 $z=x^2+y^2$ 围成，$\iiint_\Omega x^2\sqrt{x^2+y^2}\,dV=$ ______`, R`$\frac{\pi}{42}$`, R`柱坐标 $\pi\int_0^1r^4(r-r^2)dr$。`, 'G6'),
    fi(R`$\sum\limits_{n=1}^\infty\frac{(-1)^{n-1}}{(2n-1)(2n+1)}=$ ______`, R`$\frac{\pi-2}{4}$`, R`裂项 + $1-\frac13+\frac15-\cdots=\frac\pi4$。`, 'W3')
  ] },
  { name: '三、计算题（每题 10 分，共 40 分）', qs: [
    ca(R`计算 $\int_0^1\frac{\arcsin x}{x}dx$。`, R`$\frac\pi2\ln2$`, R`令 $x=\sin t$，$\int_0^{\pi/2}t\cot t\,dt=t\ln\sin t\big|_0^{\pi/2}-\int_0^{\pi/2}\ln\sin t\,dt=\frac\pi2\ln2$。`, 'I4'),
    ca(R`计算 $\int_0^1dy\int_1^y\big(e^{-x^2}+e^x\sin x\big)dx$。`, R`$\frac12e^{-1}-\frac12e\sin1$`, R`原式 $=-\int_0^1xf(x)dx$，其中 $\int_0^1xe^{-x^2}dx=\frac{1-e^{-1}}2$，$\int_0^1xe^x\sin x\,dx=\frac{e\sin1-1}{2}$。`, 'G2'),
    ca(R`验证 $(2x\cos y-y^2\sin x)dx+(2y\cos x-x^2\sin y)dy$ 是某函数的全微分，求原函数 $u(x,y)$（$u(0,0)=0$），并计算该式沿任意路径从 $(0,0)$ 到 $(\frac\pi2,\pi)$ 的积分。`, R`$u=y^2\cos x+x^2\cos y$；积分值 $-\frac{\pi^2}{4}$`, R`$P_y=Q_x$；沿折线得 $u=y^2\cos x+x^2\cos y$；$u(\frac\pi2,\pi)=\pi^2\cdot0+\frac{\pi^2}{4}\cdot(-1)=-\frac{\pi^2}4$。`, 'K2'),
    ca(R`计算 $\iint_\Sigma x^2dydz+y^2dzdx+z^2dxdy$，$\Sigma$ 为锥面 $x^2+y^2=z^2\ (0\le z\le h)$ 的外侧。`, R`$-\frac{\pi h^4}{2}$`, R`补顶盖 $z=h$（上侧），高斯 $2\iiint z\,dV=\frac{\pi h^4}{2}$，顶盖 $\pi h^4$，相减。`, 'S3')
  ] },
  { name: '四、证明题（每题 10 分，共 20 分）', qs: [
    pr(R`设 $0<a<b$，证明存在 $\xi\in(a,b)$ 使 $ae^b-be^a=(1-\xi)e^\xi(a-b)$。`, R`对 $\frac{e^x}{x}$ 与 $\frac1x$ 用柯西`, R`原式 ⇔ $\frac{e^b/b-e^a/a}{1/b-1/a}=(1-\xi)e^\xi$；$F=\frac{e^x}{x},G=\frac1x$，$\frac{F'}{G'}=(1-x)e^x$，由柯西中值定理得证。`, 'M2'),
    pr(R`证明 $\sum\limits_{n=1}^\infty\frac{(-1)^{n-1}}{n+x}$ 在 $[0,+\infty)$ 上一致收敛。`, R`$\sup|R_n(x)|\le\frac{1}{n+1}\to0$`, R`对每个 $x\ge0$ 是莱布尼茨型级数，$|R_n(x)|\le\frac1{n+1+x}\le\frac1{n+1}$，故 $\sup\limits_{x\ge0}|R_n(x)|\to0$，一致收敛。`, 'U2')
  ] }
] }
];
})();
