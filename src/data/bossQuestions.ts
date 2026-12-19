export interface BossQuestion {
  id: string;
  order: number;
  seal: string;
  title: string;
  skill: string;
  chapters: string[];
  stem: string;
  hint: string;
  fillTemplate: string;
  fillBlanks: string[];
  answer: string;
  explanation: string;
}

export const BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'BOSS-1',
    order: 1,
    seal: '東邪',
    title: '東邪 · 黃藥師',
    skill: '落英神劍',
    chapters: ['圓與直線', '對稱最短路徑', '三角函數二倍角'],
    stem: '在坐標平面上，已知圓 $C:(x-3)^2+(y-4)^2=4$，設 $A, B$ 為圓 $C$ 上兩點且弦長 $\\overline{AB}=2\\sqrt{3}$，令 $P$ 為弦 $AB$ 之中點。另給定一點 $D(9,4)$，若 $Q$ 為 $x$ 軸上的動點，試求：\n\n(1) $\\overline{PQ}+\\overline{QD}$ 的最小值；\n\n(2) 當 $\\overline{PQ}+\\overline{QD}$ 達到最小值時，$\\cos(\\angle PQD)$ 的值（化為最簡分數）。',
    hint: '先利用垂徑定理找出弦中點 $P$ 的軌跡圓，再將點 $D$ 對 $x$ 軸作對稱點 $D\'$，把折線最短距離化為圓到點 $D\'$ 的直線距離；最後利用直線 $MD\'$ 的斜率與二倍角公式求餘弦。',
    fillTemplate: '(1) ${\\htmlClass{gsat-blank}{\\text{1}}}$；(2) $\\frac{{\\htmlClass{gsat-blank}{\\text{2}}}}{{\\htmlClass{gsat-blank}{\\text{3}}}}$',
    fillBlanks: ['9', '7', '25'],
    answer: '(1) 9；(2) 7/25',
    explanation: `1. **求弦中點 $P$ 的軌跡**：\n\n   圓 $C$ 的圓心為 $M(3,4)$、半徑 $r=2$。因弦長 $\\overline{AB}=2\\sqrt{3}$，半弦長為 $\\sqrt{3}$，由垂徑定理知\n   $$\\overline{MP}=\\sqrt{r^2-(\\sqrt{3})^2}=\\sqrt{4-3}=1$$\n   故 $P$ 的軌跡是以 $M(3,4)$ 為圓心、半徑 $1$ 的圓 $\\Gamma$。\n\n2. **求最短路徑**：\n\n   作 $D(9,4)$ 關於 $x$ 軸的對稱點 $D'(9,-4)$，則 $\\overline{QD}=\\overline{QD'}$。\n   $$\\overline{PQ}+\\overline{QD}=\\overline{PQ}+\\overline{QD'}\\ge \\overline{PD'}\\ge \\overline{MD'}-1$$\n   計算 $\\overline{MD'}=\\sqrt{(9-3)^2+(-4-4)^2}=\\sqrt{36+64}=10$，故最小值為 $10-1=\\mathbf{9}$。\n\n3. **求 $\\cos(\\angle PQD)$**：\n\n   取等號時，$P, Q, D'$ 三點共線且直線過圓心 $M$。直線 $MD'$ 的斜率為 $\\frac{-4-4}{9-3}=-\\frac{4}{3}$，設其與 $x$ 軸所夾銳角為 $\\alpha$，則 $\\tan\\alpha=\\frac{4}{3}$，故 $\\cos\\alpha=\\frac{3}{5}$。\n\n   因 $\\angle D'QD=2\\alpha$（對稱），且 $P, Q, D'$ 共線，故 $\\angle PQD=180^\\circ-2\\alpha$，因此\n   $$\\cos(\\angle PQD)=-\\cos(2\\alpha)=1-2\\cos^2\\alpha=1-2\\cdot\\frac{9}{25}=\\mathbf{\\frac{7}{25}}$$`,
  },
  {
    id: 'BOSS-2',
    order: 2,
    seal: '西毒',
    title: '西毒 · 歐陽鋒',
    skill: '蛤蟆功',
    chapters: ['多項式餘式定理', '根與係數', '對數換底'],
    stem: '設 $f(x)$ 為首項係數為 $1$ 的三次實係數多項式，已知 $f(x)$ 除以 $(x-1)(x-3)$ 的餘式為 $-2x+4$，且 $f(4)=2$。若方程式 $f(x)=0$ 的三個實根恰好為 $\\log_2 p, \\log_2 q, \\log_2 r$（其中 $p,q,r>0$），試求：\n\n(1) $pqr$ 的值；\n\n(2) $\\log_p(qr)+\\log_q(rp)+\\log_r(pq)$ 的值。',
    hint: '設 $f(x)=(x-1)(x-3)(x-k)-2x+4$，代入 $f(4)=2$ 求出 $k$，展開得韋達定理的 $S_1, S_2, S_3$。注意 $\\log_p(qr)=\\frac{\\log_2 p+\\log_2 q+\\log_2 r}{\\log_2 p}-1$。',
    fillTemplate: '(1) ${\\htmlClass{gsat-blank}{\\text{1}}}$；(2) ${\\htmlClass{gsat-blank}{\\text{2}}}$',
    fillBlanks: ['64', '24'],
    answer: '(1) 64；(2) 24',
    explanation: `1. **還原三次多項式 $f(x)$**：\n\n   依餘式定理與首項係數為 $1$，可設\n   $$f(x)=(x-1)(x-3)(x-k)-2x+4$$\n   代入 $f(4)=2$：\n   $$(3)(1)(4-k)-8+4=2 \\implies 12-3k-4=2 \\implies k=2$$\n   展開得 $f(x)=(x^2-4x+3)(x-2)-2x+4=x^3-6x^2+9x-2$。\n\n   （驗證三根：觀察 $f(2)=0$，故 $f(x)=(x-2)(x^2-4x+1)$，三根為 $2, 2+\\sqrt{3}, 2-\\sqrt{3}$，皆大於 $0$。）\n\n2. **求 $pqr$**：\n\n   令 $a=\\log_2 p, b=\\log_2 q, c=\\log_2 r$，由根與係數得：\n   $$S_1=a+b+c=6,\\quad S_2=ab+bc+ca=9,\\quad S_3=abc=2$$\n   故 $\\log_2(pqr)=a+b+c=6 \\implies pqr=2^6=\\mathbf{64}$。\n\n3. **求對數和**：\n\n   利用換底公式與 $\\log_p(qr)=\\log_p(pqr)-1=\\frac{a+b+c}{a}-1$：\n   $$\\log_p(qr)+\\log_q(rp)+\\log_r(pq)=S_1\\left(\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}\\right)-3=S_1\\cdot\\frac{S_2}{S_3}-3=6\\cdot\\frac{9}{2}-3=\\mathbf{24}$$`,
  },
  {
    id: 'BOSS-3',
    order: 3,
    seal: '南帝',
    title: '南帝 · 一燈大師',
    skill: '一陽指',
    chapters: ['平面向量外心', '內積投影', '柯西不等式'],
    stem: '在 $\\triangle ABC$ 中，已知 $\\overline{AB}=6$、$\\overline{AC}=4$ 且 $\\angle A=60^\\circ$，設 $O$ 為 $\\triangle ABC$ 的外心，且滿足 $\\overrightarrow{AO}=x\\overrightarrow{AB}+y\\overrightarrow{AC}$。若點 $Q$ 位於線段 $\\overline{BC}$ 上（不含端點），且 $\\overrightarrow{AQ}=u\\overrightarrow{AB}+v\\overrightarrow{AC}$，試求：\n\n(1) $x+y$ 的值（化為最簡分數）；\n\n(2) $\\frac{9x}{u}+\\frac{54y}{v}$ 的最小值。',
    hint: '利用外心投影性質：$\\overrightarrow{AO}\\cdot\\overrightarrow{AB}=\\frac{1}{2}|\\overrightarrow{AB}|^2$、$\\overrightarrow{AO}\\cdot\\overrightarrow{AC}=\\frac{1}{2}|\\overrightarrow{AC}|^2$ 聯立求 $x, y$。再由 $B, Q, C$ 共線得 $u+v=1$（$u,v>0$），配合柯西不等式求極值。',
    fillTemplate: '(1) $\\frac{{\\htmlClass{gsat-blank}{\\text{1}}}}{{\\htmlClass{gsat-blank}{\\text{2}}}}$；(2) ${\\htmlClass{gsat-blank}{\\text{3}}}$',
    fillBlanks: ['11', '18', '25'],
    answer: '(1) 11/18；(2) 25',
    explanation: `1. **求外心係數 $x, y$**：\n\n   計算內積 $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=6\\cdot 4\\cdot\\cos 60^\\circ=12$。\n   由外心垂足投影性質：\n   $$\\begin{cases} \\overrightarrow{AO}\\cdot\\overrightarrow{AB}=\\frac{1}{2}|\\overrightarrow{AB}|^2=18 \\implies 36x+12y=18 \\\\ \\overrightarrow{AO}\\cdot\\overrightarrow{AC}=\\frac{1}{2}|\\overrightarrow{AC}|^2=8 \\implies 12x+16y=8 \\end{cases}$$\n   化簡為 $6x+2y=3$ 與 $3x+4y=2$，解得 $x=\\frac{4}{9}$、$y=\\frac{1}{6}$。\n   故\n   $$x+y=\\frac{4}{9}+\\frac{1}{6}=\\frac{8+3}{18}=\\mathbf{\\frac{11}{18}}$$\n\n2. **求最小值**：\n\n   因 $Q$ 在線段 $\\overline{BC}$ 上（不含端點），故 $u>0, v>0$ 且 $u+v=1$。\n   代入 $9x=4$、$54y=9$，由柯西不等式：\n   $$\\left(\\frac{4}{u}+\\frac{9}{v}\\right)(u+v)\\ge (2+3)^2=25$$\n   等號成立於 $\\frac{2}{u}=\\frac{3}{v} \\implies u=\\frac{2}{5}, v=\\frac{3}{5}$（確實落在線段 $\\overline{BC}$ 內），故最小值為 $\\mathbf{25}$。`,
  },
  {
    id: 'BOSS-4',
    order: 4,
    seal: '北丐',
    title: '北丐 · 洪七公',
    skill: '降龍十八掌',
    chapters: ['數列遞迴', '馬可夫轉移', '條件機率'],
    stem: '江湖上有東閣（$A$）、西閣（$B$）、南閣（$C$）三座武館。一名弟子初始位於東閣 $A$，每一步皆擲一枚公正硬幣：若出現反面，則停留於原閣；若出現正面，則以相等機率移往另外兩座武館之一。已知第 $4$ 步結束時，該弟子恰好回到東閣 $A$，試求他在第 $2$ 步結束時也恰好位於東閣 $A$ 的條件機率（化為最簡分數）。',
    hint: '設 $p_n$ 為第 $n$ 步在原出發武館的機率，先寫出遞迴式 $p_{n+1}=\\frac{1}{2}p_n+\\frac{1}{4}(1-p_n)$，求出 $p_2$ 與 $p_4$；再利用馬可夫無記憶性計算 $P(X_2=A, X_4=A)=p_2^2$。',
    fillTemplate: '$\\frac{{\\htmlClass{gsat-blank}{\\text{1}}}}{{\\htmlClass{gsat-blank}{\\text{2}}}}$',
    fillBlanks: ['18', '43'],
    answer: '18/43',
    explanation: `1. **建立遞迴關係**：\n\n   每步留在原閣機率為 $\\frac{1}{2}$，移往另外兩閣各為 $\\frac{1}{4}$。設 $p_n=P(X_n=A\\mid X_0=A)$，則 $p_0=1$ 且\n   $$p_{n+1}=\\frac{1}{2}p_n+\\frac{1}{4}(1-p_n)=\\frac{1}{4}p_n+\\frac{1}{4}$$\n\n2. **逐項求 $p_2$ 與 $p_4$**：\n\n   $$p_1=\\frac{1}{2},\\quad p_2=\\frac{1}{4}\\cdot\\frac{1}{2}+\\frac{1}{4}=\\frac{3}{8}$$\n   $$p_3=\\frac{1}{4}\\cdot\\frac{3}{8}+\\frac{1}{4}=\\frac{11}{32},\\quad p_4=\\frac{1}{4}\\cdot\\frac{11}{32}+\\frac{1}{4}=\\frac{43}{128}$$\n\n3. **計算條件機率**：\n\n   由馬可夫無記憶性，若第 $2$ 步已在 $A$，後 $2$ 步再回到 $A$ 的機率仍為 $p_2$，故\n   $$P(X_2=A\\mid X_4=A)=\\frac{P(X_2=A)\\cdot P(X_4=A\\mid X_2=A)}{P(X_4=A)}=\\frac{p_2^2}{p_4}=\\frac{(3/8)^2}{43/128}=\\frac{9/64}{43/128}=\\mathbf{\\frac{18}{43}}$$`,
  },
  {
    id: 'BOSS-5',
    order: 5,
    seal: '中神通',
    title: '中神通 · 王重陽',
    skill: '先天功',
    chapters: ['函數點對稱', '數列級數', '三角與對數融合'],
    stem: '設函數 $f(x)=\\frac{9^x}{9^x+3}$，並定義\n$$S=\\sum_{k=1}^{99} f\\!\\left(\\frac{k}{100}\\right)$$\n另設\n$$T=\\log_2\\!\\left(\\tan 1^\\circ \\cdot \\tan 2^\\circ \\cdots \\tan 89^\\circ\\right)+\\sum_{k=1}^{89}\\sin^2(k^\\circ)$$\n試求：\n\n(1) $S$ 的值（化為最簡分數）；\n\n(2) $S+T$ 的值。',
    hint: '三段皆為「首尾配對」：驗證 $f(x)+f(1-x)=1$、$\\tan k^\\circ \\cdot \\tan(90^\\circ-k^\\circ)=1$、$\\sin^2 k^\\circ + \\sin^2(90^\\circ-k^\\circ)=1$，別忘了正中央單獨留下的那一項！',
    fillTemplate: '(1) $\\frac{{\\htmlClass{gsat-blank}{\\text{1}}}}{{\\htmlClass{gsat-blank}{\\text{2}}}}$；(2) ${\\htmlClass{gsat-blank}{\\text{3}}}$',
    fillBlanks: ['99', '2', '94'],
    answer: '(1) 99/2；(2) 94',
    explanation: `1. **求 $S$（函數對稱配對）**：\n\n   計算 $f(1-x)$：\n   $$f(1-x)=\\frac{9^{1-x}}{9^{1-x}+3}=\\frac{9}{9+3\\cdot 9^x}=\\frac{3}{9^x+3}$$\n   因此 $f(x)+f(1-x)=\\frac{9^x+3}{9^x+3}=1$。將 $S$ 中首尾配對成 $49$ 組，剩下中間項 $f\\!\\left(\\frac{1}{2}\\right)=\\frac{3}{3+3}=\\frac{1}{2}$，故\n   $$S=49+\\frac{1}{2}=\\mathbf{\\frac{99}{2}}$$\n\n2. **求 $T$（餘角配對）**：\n\n   - 因 $\\tan k^\\circ\\cdot\\tan(90^\\circ-k^\\circ)=1$ 且 $\\tan 45^\\circ=1$，乘積為 $1$，故 $\\log_2 1=0$。\n   - 因 $\\sin^2 k^\\circ+\\sin^2(90^\\circ-k^\\circ)=\\sin^2 k^\\circ+\\cos^2 k^\\circ=1$，配成 $44$ 組並加中間項 $\\sin^2 45^\\circ=\\frac{1}{2}$，故\n   $$T=0+44+\\frac{1}{2}=\\frac{89}{2}$$\n\n3. **合璧求 $S+T$**：\n\n   $$S+T=\\frac{99}{2}+\\frac{89}{2}=\\frac{188}{2}=\\mathbf{94}$$`,
  },
];
