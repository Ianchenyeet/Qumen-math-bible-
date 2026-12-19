export interface BossQuestion {
  id: string;
  order: number;
  stars: 6 | 7 | 8 | 9 | 10;
  rankLabel: string;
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
    stars: 6,
    rankLabel: '6★ 絕頂',
    seal: '東邪',
    title: '東邪 · 黃藥師',
    skill: '落英神劍',
    chapters: ['阿波羅尼斯圓', '圓與直線', '三角不等式極值'],
    stem: '在坐標平面上，設點 $P$ 為圓 $C:x^2+y^2=144$ 上的動點，另給定兩定點 $B(16,0)$ 與 $D(-9,24)$。試求：\n\n(1) $\\overline{PD}+\\dfrac{3}{4}\\overline{PB}$ 的最小值；\n\n(2) 當 $\\overline{PD}+\\dfrac{3}{4}\\overline{PB}$ 達到最小值時，$\\overline{PB}$ 的值。',
    hint: '千萬別直接參數化硬算三角極值！試在 $x$ 軸正向尋找一個「反演孿生點」$A(a,0)$，使得圓 $C$ 上**任意**一點 $P$ 都滿足 $\\overline{PA}=\\frac{3}{4}\\overline{PB}$（關鍵：$a\\cdot 16 = 12^2$），再套用三角不等式。',
    fillTemplate: '(1) ${\\htmlClass{gsat-blank}{\\text{1}}}$；(2) ${\\htmlClass{gsat-blank}{\\text{2}}}$',
    fillBlanks: ['30', '20'],
    answer: '(1) 30；(2) 20',
    explanation: `1. **構造反演孿生點 $A(9,0)$**：\n\n   設 $A(a,0)$ 滿足 $a\\cdot 16 = 12^2 = 144 \\implies a=9$，即 $A(9,0)$。\n   對圓 $C$ 上**任意**一點 $P(x,y)$（滿足 $x^2+y^2=144$），計算：\n   $$\\overline{PA}^2=(x-9)^2+y^2=144-18x+81=225-18x=\\frac{9}{16}(400-32x)$$\n   $$\\overline{PB}^2=(x-16)^2+y^2=144-32x+256=400-32x$$\n   故恆有 $\\overline{PA}^2=\\frac{9}{16}\\overline{PB}^2 \\implies \\mathbf{\\dfrac{3}{4}\\overline{PB}=\\overline{PA}}$。\n\n2. **化折為直求最小值**：\n\n   $$\\overline{PD}+\\frac{3}{4}\\overline{PB}=\\overline{PD}+\\overline{PA}\\ge \\overline{AD}$$\n   因 $A(9,0)$ 在圓內、$D(-9,24)$ 在圓外，線段 $\\overline{AD}$ 必與圓 $C$ 相交，故最小值可取到：\n   $$\\overline{AD}=\\sqrt{(9-(-9))^2+(0-24)^2}=\\sqrt{18^2+24^2}=\\mathbf{30}$$\n\n3. **求取等號時的 $\\overline{PB}$**：\n\n   直線 $AD$ 的方程式為 $\\frac{x}{9}+\\frac{y}{24}=1$。檢查點 $(0,12)$：不在直線，改代入參數 $P=(9-18t, 24t)$ 與 $x^2+y^2=144$：\n   $$(9-18t)^2+(24t)^2=144 \\implies 900t^2-324t-63=0 \\implies (2t-1)(50t+7)=0$$\n   因 $0<t<1$，取 $t=\\frac{1}{2}$，得交點 $P=(0,12)$，故\n   $$\\overline{PB}=\\sqrt{(0-16)^2+(12-0)^2}=\\sqrt{256+144}=\\mathbf{20}$$`,
  },
  {
    id: 'BOSS-2',
    order: 2,
    stars: 7,
    rankLabel: '7★ 宗師',
    seal: '西毒',
    title: '西毒 · 歐陽鋒',
    skill: '蛤蟆功',
    chapters: ['高次多項式構造', '因式定理降次', '非線性插值'],
    stem: '設 $P(x)$ 為一五次實係數多項式，滿足對 $k=2,3,4,5,6,7$ 皆有\n$$P(k)=\\frac{k}{k^2-1}$$\n試求 $P(8)$ 的值（化為最簡分數）。',
    hint: '若用拉格朗日插值硬爆會算到懷疑人生。請構造七次多項式 $Q(x)=(x^2-1)P(x)-x$，它有 $2,3,4,5,6,7$ 六個根，故可寫成 $Q(x)=(ax+b)\\prod_{k=2}^{7}(x-k)$，再分別代入 $x=1$ 與 $x=-1$ 即可秒殺 $a,b$！',
    fillTemplate: '$\\frac{{\\htmlClass{gsat-blank}{\\text{1}}}}{{\\htmlClass{gsat-blank}{\\text{2}}}}$',
    fillBlanks: ['3', '56'],
    answer: '3/56',
    explanation: `1. **構造輔助多項式**：\n\n   令 $Q(x)=(x^2-1)P(x)-x$。因 $P(x)$ 為五次式，故 $Q(x)$ 為**七次多項式**。\n   由題意對 $k=2,3,4,5,6,7$ 皆有 $Q(k)=0$，依因式定理可設：\n   $$Q(x)=(ax+b)(x-2)(x-3)(x-4)(x-5)(x-6)(x-7)$$\n\n2. **代入 $x=1$ 與 $x=-1$ 求 $a, b$**：\n\n   - 代入 $x=1$：$Q(1)=-1=(a+b)(-1)(-2)(-3)(-4)(-5)(-6)=720(a+b)$，得\n     $$a+b=-\\frac{1}{720}=-\\frac{28}{20160}$$\n   - 代入 $x=-1$：$Q(-1)=1=(-a+b)(-3)(-4)(-5)(-6)(-7)(-8)=20160(-a+b)$，得\n     $$-a+b=\\frac{1}{20160}$$\n   聯立解得：\n   $$a=-\\frac{29}{40320},\\quad b=-\\frac{27}{40320}$$\n\n3. **回代求 $P(8)$**：\n\n   $$Q(8)=(8a+b)\\cdot 6! = 720\\cdot\\frac{-232-27}{40320}=\\frac{-259}{56}$$\n   由 $(8^2-1)P(8)-8=Q(8)$ 得：\n   $$63P(8)=8-\\frac{259}{56}=\\frac{448-259}{56}=\\frac{189}{56} \\implies P(8)=\\frac{189}{56\\times 63}=\\mathbf{\\frac{3}{56}}$$`,
  },
  {
    id: 'BOSS-3',
    order: 3,
    stars: 8,
    rankLabel: '8★ 入魔',
    seal: '南帝',
    title: '南帝 · 一燈大師',
    skill: '一陽指',
    chapters: ['隱藏費馬點', '餘弦定理', '三角形面積'],
    stem: '設正實數 $x, y, z$ 滿足聯立方程組：\n$$\\begin{cases} x^2+xy+y^2=9 \\\\ y^2+yz+z^2=16 \\\\ z^2+zx+x^2=25 \\end{cases}$$\n試求 $(xy+yz+zx)^2$ 的值。',
    hint: '觀察 $x^2+xy+y^2=x^2+y^2-2xy\\cos 120^\\circ$！在平面上取一點 $P$ 往外張出三個 $120^\\circ$ 的角、長度分別為 $x,y,z$，外圍竟然會圍出一個邊長為 $3,4,5$ 的直角三角形！',
    fillTemplate: '${\\htmlClass{gsat-blank}{\\text{1}}}$',
    fillBlanks: ['192'],
    answer: '192',
    explanation: `1. **代數化幾何（構造費馬點）**：\n\n   因 $\\cos 120^\\circ=-\\frac{1}{2}$，三條方程式恰好改寫為餘弦定理：\n   $$\\begin{cases} x^2+y^2-2xy\\cos 120^\\circ=3^2 \\\\ y^2+z^2-2yz\\cos 120^\\circ=4^2 \\\\ z^2+x^2-2zx\\cos 120^\\circ=5^2 \\end{cases}$$\n   在平面上取一點 $P$，使 $\\angle APB=\\angle BPC=\\angle CPA=120^\\circ$，且 $\\overline{PA}=x, \\overline{PB}=y, \\overline{PC}=z$。\n   （此即邊長 $3,4,5$ 之直角 $\\triangle ABC$ 的費馬點，三內角皆小於 $120^\\circ$，故點 $P$ 確實落在三角形內部。）\n\n2. **面積分割求值**：\n\n   大三角形 $\\triangle ABC$ 面積為 $\\frac{1}{2}\\times 3\\times 4=6$。\n   另一方面，將其分割為三個小三角形：\n   $$\\triangle ABC = \\triangle PAB + \\triangle PBC + \\triangle PCA = \\frac{1}{2}(xy+yz+zx)\\sin 120^\\circ = \\frac{\\sqrt{3}}{4}(xy+yz+zx)$$\n   令兩式相等：\n   $$\\frac{\\sqrt{3}}{4}(xy+yz+zx)=6 \\implies xy+yz+zx=\\frac{24}{\\sqrt{3}}=8\\sqrt{3}$$\n\n3. **平方得解**：\n\n   $$(xy+yz+zx)^2=(8\\sqrt{3})^2=64\\times 3=\\mathbf{192}$$`,
  },
  {
    id: 'BOSS-4',
    order: 4,
    stars: 9,
    rankLabel: '9★ 逆天',
    seal: '北丐',
    title: '北丐 · 洪七公',
    skill: '降龍十八掌',
    chapters: ['正立方體對稱', '狀態轉移遞迴', '吸收馬可夫期望值'],
    stem: '在正立方體 $ABCD\\text{-}EFGH$ 中（其中 $G$ 為 $A$ 的體對角線對面頂點），一隻蜘蛛初始位於頂點 $A$，每一步皆沿稜線等機率（各 $\\dfrac{1}{3}$）爬向相鄰的三個頂點之一。試求：\n\n(1) 蜘蛛恰好走了 $6$ 步後回到原點 $A$，且**全程從未踏足對角頂點 $G$** 的機率（化為最簡分數）；\n\n(2) 蜘蛛從 $A$ 出發，首次到達對角頂點 $G$ 所需的期望步數。',
    hint: '把 8 個頂點依「距離 $A$ 的步數（漢明距離）」壓縮成 4 個對稱狀態：$S_0=\\{A\\}$、$S_1$（3 點）、$S_2$（3 點）、$S_3=\\{G\\}$。第 (1) 題把 $S_3$ 視為「禁區（機率歸零）」逐層遞推 6 步；第 (2) 題對 $E_0, E_1, E_2, E_3=0$ 列期望值聯立方程組！',
    fillTemplate: '(1) $\\frac{{\\htmlClass{gsat-blank}{\\text{1}}}}{{\\htmlClass{gsat-blank}{\\text{2}}}}$；(2) ${\\htmlClass{gsat-blank}{\\text{3}}}$',
    fillBlanks: ['49', '243', '10'],
    answer: '(1) 49/243；(2) 10',
    explanation: `1. **狀態對稱壓縮**：\n\n   依與頂點 $A$ 的最短稜線步數將 8 頂點分為 4 層：\n   - $S_0$：距離 0（$A$，1 點）→ 必去 $S_1$\n   - $S_1$：距離 1（3 點）→ $\\frac{1}{3}$ 去 $S_0$、$\\frac{2}{3}$ 去 $S_2$\n   - $S_2$：距離 2（3 點）→ $\\frac{2}{3}$ 去 $S_1$、$\\frac{1}{3}$ 去 $S_3$\n   - $S_3$：距離 3（$G$，1 點）\n\n2. **第 (1) 題：6 步回 $A$ 且禁入 $S_3$**：\n\n   將進入 $S_3$ 的路徑刪除（設 $d_n=0$），逐層紀錄 $(a_n, b_n, c_n)$：\n   - $n=0$：$(1, 0, 0)$\n   - $n=1$：$(0, 1, 0)$\n   - $n=2$：$\\left(\\frac{1}{3}, 0, \\frac{2}{3}\\right)$\n   - $n=3$：$\\left(0, \\frac{1}{3}+\\frac{4}{9}, 0\\right)=\\left(0, \\frac{7}{9}, 0\\right)$\n   - $n=4$：$\\left(\\frac{7}{27}, 0, \\frac{14}{27}\\right)$\n   - $n=5$：$\\left(0, \\frac{7}{27}+\\frac{28}{81}, 0\\right)=\\left(0, \\frac{49}{81}, 0\\right)$\n   - $n=6$：$a_6=\\frac{1}{3}\\cdot\\frac{49}{81}=\\mathbf{\\frac{49}{243}}$\n\n3. **第 (2) 題：首次到達 $G$ 的期望步數**：\n\n   設 $E_i$ 為從 $S_i$ 首次到達 $G$ 的期望步數，則 $E_3=0$，且：\n   $$\\begin{cases} E_0 = 1 + E_1 \\\\ E_1 = 1 + \\frac{1}{3}E_0 + \\frac{2}{3}E_2 \\\\ E_2 = 1 + \\frac{2}{3}E_1 + \\frac{1}{3}E_3 \\end{cases}$$\n   由第一式代入第二式：$E_1 = 1 + \\frac{1}{3}(1+E_1) + \\frac{2}{3}E_2 \\implies E_1 - E_2 = 2$。\n   代入第三式：$E_2 = 1 + \\frac{2}{3}(E_2+2) \\implies \\frac{1}{3}E_2 = \\frac{7}{3} \\implies E_2 = 7$。\n   故 $E_1 = 9$、$E_0 = 1 + 9 = \\mathbf{10}$。`,
  },
  {
    id: 'BOSS-5',
    order: 5,
    stars: 10,
    rankLabel: '10★ 破虛',
    seal: '中神通',
    title: '中神通 · 王重陽',
    skill: '先天功',
    chapters: ['多倍角正切', '高次降次多項式', '韋達定理'],
    stem: '試求下列兩式之精確值：\n\n(1) $\\tan^2\\dfrac{\\pi}{7}+\\tan^2\\dfrac{2\\pi}{7}+\\tan^2\\dfrac{3\\pi}{7}$\n\n(2) $\\dfrac{1}{\\sin^2\\frac{\\pi}{7}}+\\dfrac{1}{\\sin^2\\frac{2\\pi}{7}}+\\dfrac{1}{\\sin^2\\frac{3\\pi}{7}}$',
    hint: '嚴禁使用複數棣美弗定理！注意到對 $\\theta\\in\\left\\{\\frac{\\pi}{7},\\frac{2\\pi}{7},\\frac{3\\pi}{7}\\right\\}$，皆有 $7\\theta=k\\pi \\implies \\tan(3\\theta)+\\tan(4\\theta)=0$。展開成 $t=\\tan\\theta$ 的方程並令 $u=t^2$，會奇跡般降成一個係數極美的三次方程式！',
    fillTemplate: '(1) ${\\htmlClass{gsat-blank}{\\text{1}}}$；(2) ${\\htmlClass{gsat-blank}{\\text{2}}}$',
    fillBlanks: ['21', '8'],
    answer: '(1) 21；(2) 8',
    explanation: `1. **構造多倍角方程**：\n\n   當 $\\theta\\in\\left\\{\\frac{\\pi}{7},\\frac{2\\pi}{7},\\frac{3\\pi}{7}\\right\\}$ 時，$3\\theta+4\\theta=7\\theta\\in\\{\\pi,2\\pi,3\\pi\\}$，故 $\\tan(3\\theta)=-\\tan(4\\theta)$，即 $\\tan 3\\theta+\\tan 4\\theta=0$。\n\n2. **展開並令 $u=t^2$ 降次**：\n\n   設 $t=\\tan\\theta\\neq 0$，利用正切倍角公式：\n   $$\\tan 3\\theta=\\frac{3t-t^3}{1-3t^2},\\quad \\tan 4\\theta=\\frac{2\\tan 2\\theta}{1-\\tan^2 2\\theta}=\\frac{4t(1-t^2)}{1-6t^2+t^4}$$\n   代入 $\\tan 3\\theta+\\tan 4\\theta=0$，約去 $t\\neq 0$ 並通分，再令 $u=t^2$：\n   $$(3-u)(1-6u+u^2)+4(1-u)(1-3u)=0$$\n   展開整理：\n   $$(3-19u+9u^2-u^3)+(4-16u+12u^2)=0$$\n   $$\\implies u^3-21u^2+35u-7=0$$\n   因 $\\tan^2\\frac{\\pi}{7},\\tan^2\\frac{2\\pi}{7},\\tan^2\\frac{3\\pi}{7}$ 互不相同，恰好就是此三次方程式的三個相異實根 $u_1,u_2,u_3$！\n\n3. **韋達定理秒殺兩問**：\n\n   - **(1)** 由根與係數關係：\n     $$u_1+u_2+u_3=\\mathbf{21}$$\n   - **(2)** 利用恆等式 $\\frac{1}{\\sin^2\\theta}=1+\\cot^2\\theta=1+\\frac{1}{u}$：\n     $$\\sum_{k=1}^{3}\\frac{1}{\\sin^2\\frac{k\\pi}{7}}=3+\\left(\\frac{1}{u_1}+\\frac{1}{u_2}+\\frac{1}{u_3}\\right)=3+\\frac{u_1u_2+u_2u_3+u_3u_1}{u_1u_2u_3}=3+\\frac{35}{7}=3+5=\\mathbf{8}$$`,
  },
];
