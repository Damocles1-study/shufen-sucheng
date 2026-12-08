/* 速查表：考前过两遍 */
(function () {
const R = SF.R;
SF.cheat = [
  { t: '等价无穷小（$x\to0$）', ch: '1.1', items: [
    R`$\sin x\sim\tan x\sim\arcsin x\sim\arctan x\sim x$`,
    R`$\ln(1+x)\sim e^x-1\sim x$，$a^x-1\sim x\ln a$`,
    R`$1-\cos x\sim\frac{x^2}{2}$，$(1+x)^\alpha-1\sim\alpha x$`,
    R`<b>只能在乘除中替换</b>，加减时要用泰勒` ] },
  { t: '必背泰勒展开（$x\to0$）', ch: '1.1 / 2.3', items: [
    R`$e^x=1+x+\frac{x^2}{2}+\frac{x^3}{6}+o(x^3)$`,
    R`$\sin x=x-\frac{x^3}{6}+o(x^3)$，$\cos x=1-\frac{x^2}{2}+\frac{x^4}{24}+o(x^4)$`,
    R`$\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}+o(x^3)$`,
    R`$\sqrt{1+x}=1+\frac x2-\frac{x^2}{8}+o(x^2)$，$\frac1{1-x}=1+x+x^2+o(x^2)$` ] },
  { t: '求极限的套路', ch: '1.1', items: [
    R`$1^\infty$：$\lim u^v=e^{\lim v(u-1)}$`,
    R`和式：$\lim\frac1n\sum_{k=1}^nf(\frac kn)=\int_0^1f(x)dx$；连乘先取对数`,
    R`两边夹：项数 × 最小项 ≤ 和 ≤ 项数 × 最大项`,
    R`阶乘/幂：看 $\frac{a_{n+1}}{a_n}\to q<1$ ⇒ $a_n\to0$`,
    R`$(1+\frac1n)^n\to e$，$\sqrt[n]n\to1$，$\sqrt[n]a\to1$` ] },
  { t: '递推数列模板', ch: '1.2', items: [
    R`① 解 $A=f(A)$ 猜极限`,
    R`② 归纳证有界 ③ 证单调（$x_{n+1}-x_n$ 或比值）`,
    R`④ “单调有界必收敛，设 $\lim x_n=A$”，取极限解方程、舍根`,
    R`摆动型：证 $|x_{n+1}-A|\le r|x_n-A|$，$r<1$` ] },
  { t: '二重极限', ch: '1.3', items: [
    R`证存在：$|xy|\le\frac{x^2+y^2}{2}$，$|x|\le\sqrt{x^2+y^2}$，$x^4+y^2\ge2x^2|y|$`,
    R`极坐标 $x=r\cos\theta,y=r\sin\theta$，放缩到只含 $r$`,
    R`证不存在：$y=kx$ 结果含 $k$；或曲线 $y=x^2$、$x=y^2$、$y=-x+x^2$`,
    R`两累次极限存在但不等 ⇒ 二重极限不存在` ] },
  { t: '连续与一致连续', ch: '1.4', items: [
    R`闭区间连续：有界、最值、介值/零点、一致连续（Cantor）`,
    R`不一致连续：$|x_n-y_n|\to0$ 但 $|f(x_n)-f(y_n)|\ge\eps_0$`,
    R`$\sin\frac1x$：$x_n=\frac{1}{2n\pi+\frac\pi2}$，$y_n=\frac1{2n\pi}$`,
    R`导数有界 ⇒ 一致连续；$(a,b)$ 有限：一致连续 ⇔ $f(a^+),f(b^-)$ 存在` ] },
  { t: '导数与偏导', ch: '2.1', items: [
    R`分段点：先连续，再 $f'_\pm(x_0)=\lim\limits_{h\to0^\pm}\frac{f(x_0+h)-f(x_0)}{h}$`,
    R`$(\sin ax)^{(n)}=a^n\sin(ax+\frac{n\pi}2)$，$\big(\frac1{x-c}\big)^{(n)}=\frac{(-1)^nn!}{(x-c)^{n+1}}$`,
    R`莱布尼茨：$(uv)^{(n)}=\sum C_n^ku^{(k)}v^{(n-k)}$；$f^{(k)}(0)=k!\,a_k$`,
    R`可微 ⇔ $\lim\frac{f-f(0,0)-f_xx-f_yy}{\sqrt{x^2+y^2}}=0$`,
    R`偏导连续 ⇒ 可微 ⇒ 连续 + 偏导存在（反之都不对）` ] },
  { t: '中值定理', ch: '2.2', items: [
    R`罗尔：$f(a)=f(b)$ ⇒ $f'(\xi)=0$`,
    R`拉格朗日：$f(b)-f(a)=f'(\xi)(b-a)$`,
    R`柯西：$\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\xi)}{g'(\xi)}$（写 $g'\ne0$）`,
    R`造函数：$f'+f\to e^xf$；$f'-f\to e^{-x}f$；$xf'+f\to xf$；$xf'-f\to\frac fx$；$af=(b-x)f'\to(b-x)^af$`,
    R`第一句永远写：“$f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导”` ] },
  { t: '泰勒证明题', ch: '2.3', items: [
    R`$f(t)=f(x)+f'(x)(t-x)+\frac{f''(\xi)}{2}(t-x)^2$`,
    R`有最值点 $x_0$：在 $x_0$ 展开（$f'(x_0)=0$）`,
    R`估计 $f'(x)$：在 $x$ 展开，代入 $t=0,1$ 两式相减`,
    R`$x^2+(1-x)^2\le1$；$\min\{c,1-c\}\le\frac12$` ] },
  { t: '积分公式', ch: '3.1', items: [
    R`$\big(\int_{\psi(x)}^{\varphi(x)}f(t)dt\big)'=f(\varphi)\varphi'-f(\psi)\psi'$`,
    R`$\int_0^{\pi/2}\ln\sin x\,dx=-\frac\pi2\ln2$，$\int_0^{+\infty}\frac{\ln x}{1+x^2}dx=0$`,
    R`$\int_0^{+\infty}\frac{dx}{1+x^2}=\frac\pi2$，$\int_0^{\pi/2}\sin^2x\,dx=\frac\pi4$`,
    R`若尔当：$\frac{2x}{\pi}\le\sin x\le x\ (0\le x\le\frac\pi2)$`,
    R`积分号里有 $n$：拆成 $[0,\eps]$ 与 $[\eps,b]$` ] },
  { t: '重积分', ch: '3.2', items: [
    R`<b>先画图！</b>X 型竖线穿、Y 型横线穿：下进上出、左进右出`,
    R`极坐标 $dxdy=r\,drd\theta$；圆 $x^2+y^2=2ax\Leftrightarrow r=2a\cos\theta$；$x=a\Leftrightarrow r=\frac{a}{\cos\theta}$`,
    R`换元 $dxdy=\left|\frac{\partial(x,y)}{\partial(u,v)}\right|dudv$`,
    R`柱坐标 $dV=r\,drd\theta dz$；球坐标 $dV=\rho^2\sin\varphi\,d\rho d\varphi d\theta$`,
    R`积不出的：$e^{\pm x^2},\frac{\sin x}{x},\sin x^2$ → 换序` ] },
  { t: '曲线积分', ch: '3.3', items: [
    R`弧长 $ds=\sqrt{1+y'^2}dx=\sqrt{x'^2+y'^2}dt$`,
    R`格林：$\oint_{L^+}Pdx+Qdy=\iint_D(Q_x-P_y)dxdy$（逆时针，区域在左）`,
    R`顺时针加负号；不闭合先补线；有奇点挖小圈（形状配合分母）`,
    R`面积 $S=\frac12\oint xdy-ydx$`,
    R`$Q_x=P_y$（单连通）⇒ 与路径无关，走折线或凑全微分` ] },
  { t: '曲面积分', ch: '3.4', items: [
    R`$dS=\sqrt{1+z_x^2+z_y^2}dxdy$；球面 $z=\sqrt{a^2-x^2-y^2}$：$dS=\frac az dxdy$`,
    R`高斯：$\oiint_{外}Pdydz+Qdzdx+Rdxdy=\iiint(P_x+Q_y+R_z)dV$`,
    R`在曲面上可先代入方程（如 $x^2+y^2+z^2=R^2$）再用高斯`,
    R`不封闭：补平面（方向与原曲面构成外侧），最后减掉`,
    R`第一型对称：曲面关于 $x=0$ 对称且 $f$ 为 $x$ 的奇函数 ⇒ 0` ] },
  { t: '级数判别法', ch: '4.1', items: [
    R`$a_n\not\to0$ ⇒ 发散`,
    R`$\sum\frac1{n^p}$：$p>1$ 收敛；$\sum\frac{1}{n\ln n}$ 发散；$\sum\frac{1}{n\ln^2n}$ 收敛`,
    R`比值 $\frac{a_{n+1}}{a_n}\to\rho$、根值 $\sqrt[n]{a_n}\to\rho$：$\rho<1$ 收敛，$\rho>1$ 发散，$=1$ 失效`,
    R`比较：$\lim\frac{a_n}{b_n}=c\in(0,\infty)$ 同敛散`,
    R`莱布尼茨：$u_n\downarrow0$ ⇒ $\sum(-1)^nu_n$ 收敛，$|R_n|\le u_{n+1}$` ] },
  { t: '函数项级数', ch: '4.2', items: [
    R`一致收敛 ⇔ $\sup\limits_{x\in I}|R_n(x)|\to0$`,
    R`M 判别法：$|u_n(x)|\le M_n$ 且 $\sum M_n$ 收敛 ⇒ 一致收敛`,
    R`找 $M_n$：$|\sin|\le1$ 放掉，或求 $|u_n|$ 的最大值`,
    R`不一致：$\sup|R_n|\not\to0$，或连续项的和函数不连续` ] },
  { t: '幂级数', ch: '4.3', items: [
    R`$R=\lim\left|\frac{a_n}{a_{n+1}}\right|$；缺项时对 $|u_n(x)|$ 用比值法`,
    R`收敛域：$x=\pm R$ 单独代入判断`,
    R`$\frac1{1-x}=\sum x^n$，$\frac1{(1-x)^2}=\sum nx^{n-1}$，$-\ln(1-x)=\sum\frac{x^n}{n}$`,
    R`$\arctan x=\sum\frac{(-1)^nx^{2n+1}}{2n+1}$（$|x|\le1$），$e^x=\sum\frac{x^n}{n!}$`,
    R`求和函数：系数有 $n$ → 求导；有 $\frac1n$ → 积分` ] }
];
})();
