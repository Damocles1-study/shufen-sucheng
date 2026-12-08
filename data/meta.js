/* 章节、路线、说明书等元数据 */
window.SF = window.SF || {};
SF.R = String.raw;
SF.problems = [];
SF.P = function (o) { SF.problems.push(o); };

SF.examDate = '2026-12-22';

SF.chapters = [
  { id: '1.1', part: '一', title: '求极限的若干方法', short: '求极限', ico: 'lim' },
  { id: '1.2', part: '一', title: '递推形式的极限', short: '递推数列', ico: 'xₙ' },
  { id: '1.3', part: '一', title: '二重极限与累次极限', short: '二重极限', ico: '(x,y)' },
  { id: '1.4', part: '一', title: '连续性与一致连续性', short: '连续性', ico: 'ε-δ' },
  { id: '2.1', part: '二', title: '导数与偏导数', short: '导数偏导', ico: "f'" },
  { id: '2.2', part: '二', title: '微分中值定理', short: '中值定理', ico: 'ξ' },
  { id: '2.3', part: '二', title: '泰勒公式', short: '泰勒公式', ico: 'Tₙ' },
  { id: '3.1', part: '三', title: '定积分', short: '定积分', ico: '∫' },
  { id: '3.2', part: '三', title: '重积分', short: '重积分', ico: '∬' },
  { id: '3.3', part: '三', title: '曲线积分', short: '曲线积分', ico: '∮' },
  { id: '3.4', part: '三', title: '曲面积分', short: '曲面积分', ico: '∯' },
  { id: '4.1', part: '四', title: '常数项级数', short: '数项级数', ico: 'Σ' },
  { id: '4.2', part: '四', title: '函数项级数', short: '函数项级数', ico: 'Σuₙ' },
  { id: '4.3', part: '四', title: '幂级数', short: '幂级数', ico: 'xⁿ' }
];

SF.types = { calc: '计算', proof: '证明', judge: '判断/填空' };
SF.tiers = { 1: '必拿分', 2: '争取分', 3: '冲刺分' };

/* 速成路线：按“分值性价比”排，前面的先吃透 */
SF.plan = [
  { d: 1, date: '12/08', title: '先把“求极限”吃饱', ch: ['1.1'], goal: '会处理 1^∞、0/0（泰勒）、和式极限（积分定义）三类题。', todo: ['L3', 'L1', 'L5', 'L6'], tier: 1 },
  { d: 2, date: '12/09', title: '递推数列：单调有界一条龙', ch: ['1.2'], goal: '能默写“有界→单调→取极限→解方程”四步模板。', todo: ['R0', 'R1', 'R2', 'R3'], tier: 1 },
  { d: 3, date: '12/10', title: '二重极限：存在用夹，不存在走两条路', ch: ['1.3'], goal: '二重极限证明题拿满：放缩法、极坐标、找两条路径。', todo: ['D0', 'D1', 'D3', 'N0', 'N1', 'I0'], tier: 1 },
  { d: 4, date: '12/11', title: '导数定义 + 高阶导数 + 偏导', ch: ['2.1'], goal: '分段函数在分界点求导只用定义；高阶导数先拆项。', todo: ['P0', 'P1', 'P2', 'P6', 'P8'], tier: 1 },
  { d: 5, date: '12/12', title: '中值定理证明：会“造函数”', ch: ['2.2'], goal: '看到 ξ 就想罗尔/拉格朗日/柯西；三种辅助函数套路。', todo: ['M0', 'M1', 'M2', 'M3', 'M4'], tier: 1 },
  { d: 6, date: '12/13', title: '定积分：极限、不等式、反常积分', ch: ['3.1'], goal: '变上限积分求导 + 洛必达；夹逼法估计积分。', todo: ['I1', 'I2', 'I6', 'I7'], tier: 1 },
  { d: 7, date: '12/14', title: '重积分：画图、换序、极坐标', ch: ['3.2'], goal: '每道题先画区域！会交换次序和极坐标。', todo: ['G0', 'G1', 'G2', 'G4', 'G5'], tier: 1 },
  { d: 8, date: '12/15', title: '曲线积分与格林公式', ch: ['3.3'], goal: '闭曲线先想格林；顺时针加负号；挖洞法。', todo: ['K0', 'K1', 'K2', 'K3'], tier: 2 },
  { d: 9, date: '12/16', title: '级数三连：数项、函数项、幂级数', ch: ['4.1', '4.2', '4.3'], goal: '判别法流程图；M 判别法；收敛半径与端点。', todo: ['Q0', 'Q1', 'Q2', 'U0', 'W0', 'W3'], tier: 1 },
  { d: 10, date: '12/17', title: '连续性 + 泰勒 + 曲面积分（补洞）', ch: ['1.4', '2.3', '3.4'], goal: '连续性证明会写 ε-δ；高斯公式会“补面”。', todo: ['C1', 'C2', 'C5', 'T0', 'S1', 'S2'], tier: 2 },
  { d: 11, date: '12/18', title: '模拟卷 A（限时 120 分钟）', ch: [], goal: '真实计时做一遍，交卷后对答案、把错题收进错题集。', todo: ['exam:A'], tier: 1 },
  { d: 12, date: '12/19', title: '错题回炉 + 模拟卷 B', ch: [], goal: '先重做错题集，再做 B 卷。', todo: ['wrong', 'exam:B'], tier: 1 },
  { d: 13, date: '12/20', title: '模拟卷 C + 冲刺题挑着看', ch: [], goal: '做 C 卷；还有余力再看 ★★★ 题。', todo: ['exam:C'], tier: 2 },
  { d: 14, date: '12/21', title: '只看速查表和错题，早点睡', ch: [], goal: '把速查表过两遍，错题集看“标准答题格式”。不再做新题。', todo: ['cheat', 'wrong'], tier: 1 }
];
