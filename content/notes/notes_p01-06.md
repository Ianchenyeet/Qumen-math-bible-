---
id: N-001
noteNumber: 1
title: '有理數與無理數的相等性質'
chapter: 數與式
keywords: [有理數, 無理數, 根號, 比較係數]
hasDiagram: false
---

## 1. 有理數與無理數的相等性質

設 $a, b, c, d$ 皆為有理數，且 $e$ 為正有理數、$\sqrt{e}$ 為無理數，則：

1. 若 $a + b\sqrt{e} = 0$，則 $a = b = 0$。
2. 若 $a + b\sqrt{e} = c + d\sqrt{e}$，則 $a = c$ 且 $b = d$。

$\Rightarrow$ 若未說明 $a, b, c, d$ 皆為有理數（或未滿足 $\sqrt{e}$ 為無理數），則上述結論是錯誤的。

===

---
id: N-002
noteNumber: 2
title: '平方根成雙定理（無理根成對定理）'
chapter: 數與式
keywords: [平方根成雙定理, 無理根成對, 有理係數多項式]
hasDiagram: false
---

## 2. 平方根成雙定理

設 $f(x)$ 為有理係數多項式，滿足 $f(a + b\sqrt{e}) = 0$，則 $f(a - b\sqrt{e}) = 0$，其中 $a, b$ 皆為有理數，且 $e$ 為正有理數、$\sqrt{e}$ 為無理數。

===

---
id: N-003
noteNumber: 3
title: '有限小數與循環小數化分數'
chapter: 數與式
keywords: [有限小數, 循環小數, 有理數]
hasDiagram: false
---

## 3. 有限小數與循環小數

凡有限小數與循環小數皆為有理數，其中：

- $0.\overline{38} = \frac{38}{99}$
- $0.\overline{9} = 1$
- $0.6\overline{9} = 0.7$
- $0.06\overline{45} = \frac{645 - 6}{9900} = \frac{71}{1100}$

===

---
id: N-004
noteNumber: 4
title: '實數的稠密性與內分點公式'
chapter: 數與式
keywords: [稠密性, 內分點公式, 數線分點]
hasDiagram: true
---

## 4. 實數（或有理數）皆含稠密性與內分點公式

<svg viewBox="0 0 340 90" xmlns="http://www.w3.org/2000/svg" width="340" height="90">
  <line x1="35" y1="50" x2="305" y2="50" stroke="currentColor" stroke-width="2"/>
  <circle cx="50" cy="50" r="3.5" fill="currentColor"/>
  <circle cx="145" cy="50" r="3.5" fill="currentColor"/>
  <circle cx="290" cy="50" r="3.5" fill="currentColor"/>
  <path d="M 50 44 Q 97.5 22 145 44" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>
  <path d="M 145 44 Q 217.5 18 290 44" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="97.5" y="25" text-anchor="middle" font-size="14" fill="currentColor" font-style="italic">a</text>
  <text x="217.5" y="22" text-anchor="middle" font-size="14" fill="currentColor" font-style="italic">b</text>
  <text x="50" y="74" text-anchor="middle" font-size="14" fill="currentColor">A(x)</text>
  <text x="145" y="74" text-anchor="middle" font-size="14" fill="currentColor">P(k)</text>
  <text x="290" y="74" text-anchor="middle" font-size="14" fill="currentColor">B(y)</text>
</svg>

若點 $P(k)$ 在 $\overline{AB}$ 上且滿足 $\frac{\overline{PA}}{\overline{PB}} = \frac{a}{b}$（或 $|k - x| : |k - y| = a : b$，其中 $a, b \in \mathbb{R}^+$），則：

$$P\left(\frac{bx + ay}{a + b}\right) \quad \text{（內分點公式）}$$

===

---
id: N-005
noteNumber: 5
title: '開雙根號公式'
chapter: 數與式
keywords: [雙重根號, 開雙根號]
hasDiagram: false
---

## 5. 開雙根號

設 $a > b > 0$，則：

$$\sqrt{(a + b) \pm 2\sqrt{ab}} = \sqrt{a} \pm \sqrt{b}$$

===

---
id: N-006
noteNumber: 6
title: '三次實係數函數的對稱中心與局部近似'
chapter: 多項式函數
keywords: [三次函數, 對稱中心, 反曲點, 廣域特徵, 局部近似直線]
hasDiagram: false
---

## 6. 三次實係數函數 $y = f(x) = a(x - h)^3 + b(x - h) + k$ —— 缺 $(x - h)^2$ 項

1. **對稱中心**為 $(h, k)$，亦即反曲點 $\Leftrightarrow$ 令 $y'' = f''(x) = 0$ 的 $x$ 值。
2. **廣域特徵函數**為 $y = g(x) = ax^3$。
3. 在 $x = h$ 處的**局部近似直線方程式**為 $y = b(x - h) + k$（其中 $b = f'(h)$，$k = f(h)$）。

$\Rightarrow$ 在點 $(x_0, f(x_0))$ 處的局部近似直線方程式為：

$$y - f(x_0) = f'(x_0)(x - x_0)$$

===

---
id: N-007
noteNumber: 7
title: '指數函數圖形、凹向性與八字鬍圖形'
chapter: 指對數函數
keywords: [指數函數, 凹口向上, 八字鬍, 對稱圖形]
hasDiagram: true
---

## 7. 指數函數 $y = f(x) = a^x$，其中 $a > 0$，且 $a \neq 1$

<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" width="560" height="190">
  <!-- Left graph: y = a^x -->
  <g transform="translate(0,0)">
    <line x1="25" y1="150" x2="245" y2="150" stroke="currentColor" stroke-width="1.5"/>
    <polyline points="239,146 245,150 239,154" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <line x1="130" y1="175" x2="130" y2="20" stroke="currentColor" stroke-width="1.5"/>
    <polyline points="126,26 130,20 134,26" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="250" y="154" font-size="13" fill="currentColor">x</text>
    <text x="120" y="24" font-size="13" fill="currentColor">y</text>
    <text x="116" y="166" font-size="13" fill="currentColor">O</text>
    <!-- a > 1 -->
    <path d="M 40 144 C 85 142, 115 132, 130 115 C 150 92, 172 60, 195 25" fill="none" stroke="currentColor" stroke-width="2"/>
    <text x="178" y="42" font-size="12" fill="currentColor">y = aˣ (a &gt; 1)</text>
    <!-- 0 < a < 1 -->
    <path d="M 220 144 C 175 142, 145 132, 130 115 C 110 92, 88 60, 65 25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5,3"/>
    <text x="22" y="42" font-size="12" fill="currentColor">y = aˣ (0 &lt; a &lt; 1)</text>
    <circle cx="130" cy="115" r="3" fill="currentColor"/>
    <text x="137" y="122" font-size="12" fill="currentColor">(0, 1)</text>
  </g>
  <!-- Right graph: y = a^(-|x|) -->
  <g transform="translate(290,0)">
    <line x1="25" y1="150" x2="245" y2="150" stroke="currentColor" stroke-width="1.5"/>
    <polyline points="239,146 245,150 239,154" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <line x1="130" y1="175" x2="130" y2="20" stroke="currentColor" stroke-width="1.5"/>
    <polyline points="126,26 130,20 134,26" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="250" y="154" font-size="13" fill="currentColor">x</text>
    <text x="120" y="24" font-size="13" fill="currentColor">y</text>
    <text x="116" y="166" font-size="13" fill="currentColor">O</text>
    <path d="M 35 145 C 85 142, 112 122, 130 75 C 148 122, 175 142, 225 145" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="130" cy="75" r="3" fill="currentColor"/>
    <text x="138" y="78" font-size="12" fill="currentColor">(0, 1)</text>
    <text x="155" y="45" font-size="13" fill="currentColor">八字鬍</text>
  </g>
</svg>

- **凹口向上**：
  $$\frac{f(x_1) + f(x_2)}{2} \ge f\left(\frac{x_1 + x_2}{2}\right)$$
  表任意兩點的連線段恆在其圖形的上方。
- ※ $y = g(x) = a^{-|x|} = \left(\frac{1}{a}\right)^{|x|}$，其中 $a > 1$（圖形呈「八字鬍」狀，過 $(0, 1)$ 且對稱 $y$ 軸）。

===

---
id: N-008
noteNumber: 8
title: '對數函數圖形、秧苗圖與懸鏈線略圖'
chapter: 指對數函數
keywords: [對數函數, 凹口向下, 凹口向上, 秧苗圖, 算幾不等式]
hasDiagram: true
---

## 8. 對數函數 $y = f(x) = \log_a x$，其中 $a > 0$ 且 $a \neq 1$，$x > 0$

<svg viewBox="0 0 600 190" xmlns="http://www.w3.org/2000/svg" width="600" height="190">
  <!-- Graph 1: y = log_a x -->
  <g transform="translate(0,0)">
    <line x1="15" y1="95" x2="185" y2="95" stroke="currentColor" stroke-width="1.5"/>
    <polyline points="179,91 185,95 179,99" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <line x1="40" y1="175" x2="40" y2="15" stroke="currentColor" stroke-width="1.5"/>
    <polyline points="36,21 40,15 44,21" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="188" y="99" font-size="12" fill="currentColor">x</text>
    <text x="30" y="20" font-size="12" fill="currentColor">y</text>
    <text x="26" y="110" font-size="12" fill="currentColor">O</text>
    <!-- a > 1 -->
    <path d="M 46 170 C 48 135, 55 110, 72 95 C 95 75, 130 62, 175 52" fill="none" stroke="currentColor" stroke-width="2"/>
    <text x="108" y="45" font-size="11" fill="currentColor">a &gt; 1</text>
    <!-- 0 < a < 1 -->
    <path d="M 46 20 C 48 55, 55 80, 72 95 C 95 115, 130 128, 175 138" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5,3"/>
    <text x="108" y="152" font-size="11" fill="currentColor">0 &lt; a &lt; 1</text>
    <circle cx="72" cy="95" r="3" fill="currentColor"/>
    <text x="76" y="110" font-size="11" fill="currentColor">(1, 0)</text>
  </g>
  <!-- Graph 2: y = |log_a x| -->
  <g transform="translate(205,0)">
    <line x1="15" y1="145" x2="185" y2="145" stroke="currentColor" stroke-width="1.5"/>
    <polyline points="179,141 185,145 179,149" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <line x1="40" y1="175" x2="40" y2="15" stroke="currentColor" stroke-width="1.5"/>
    <polyline points="36,21 40,15 44,21" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="188" y="149" font-size="12" fill="currentColor">x</text>
    <text x="30" y="20" font-size="12" fill="currentColor">y</text>
    <text x="26" y="160" font-size="12" fill="currentColor">O</text>
    <path d="M 46 22 C 50 78, 60 120, 75 145 C 95 108, 128 82, 178 68" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="75" cy="145" r="3" fill="currentColor"/>
    <text x="68" y="162" font-size="11" fill="currentColor">(1, 0)</text>
    <text x="115" y="122" font-size="13" fill="currentColor">秧苗圖</text>
  </g>
  <!-- Graph 3: y = a^x + a^(-x) -->
  <g transform="translate(410,0)">
    <line x1="15" y1="145" x2="180" y2="145" stroke="currentColor" stroke-width="1.5"/>
    <polyline points="174,141 180,145 174,149" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <line x1="95" y1="175" x2="95" y2="15" stroke="currentColor" stroke-width="1.5"/>
    <polyline points="91,21 95,15 99,21" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="183" y="149" font-size="12" fill="currentColor">x</text>
    <text x="85" y="20" font-size="12" fill="currentColor">y</text>
    <text x="82" y="160" font-size="12" fill="currentColor">O</text>
    <path d="M 40 35 C 58 95, 76 112, 95 112 C 114 112, 132 95, 150 35" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="95" cy="112" r="3" fill="currentColor"/>
    <text x="102" y="118" font-size="11" fill="currentColor">(0, 2)</text>
    <text x="105" y="34" font-size="11" fill="currentColor">y = aˣ + a⁻ˣ</text>
  </g>
</svg>

- 當 $a > 1$ 時，**凹口向下**：
  $$\frac{f(x_1) + f(x_2)}{2} \le f\left(\frac{x_1 + x_2}{2}\right)$$
  表任意兩點的連線段恆在其圖形的下方。
- 當 $0 < a < 1$ 時，**凹口向上**。
- ※ $y = g(x) = |\log_a x| = \left|\log_{\frac{1}{a}} x\right| = \left|\log_a \frac{1}{x}\right|$（圖形呈「秧苗圖」，過 $(1, 0)$）。
- ※ 函數 $y = f(x) = a^x + a^{-x} \ge 2$（其中 $a > 0$ 且 $a \neq 1$），且其圖形對稱 $y$ 軸，最低點為 $(0, 2)$。

===

---
id: N-009
noteNumber: 9
title: '指數函數與對數函數的對稱性與交點個數'
chapter: 指對數函數
keywords: [指數函數, 對數函數, 對稱直線, 交點個數]
hasDiagram: true
---

## 9. 指數函數與對數函數的交點個數

當指數函數 $y = f(x) = a^x$ 與對數函數 $y = g(x) = \log_a x$ 同時出題時，記得它們彼此對稱直線 $y = x$（當 $a > 1$ 時，交點數可能為 $0$、$1$ 或 $2$）。

<svg viewBox="0 0 600 185" xmlns="http://www.w3.org/2000/svg" width="600" height="185">
  <!-- Case 1: No intersection -->
  <g transform="translate(0,0)">
    <line x1="15" y1="135" x2="180" y2="135" stroke="currentColor" stroke-width="1.4"/>
    <line x1="55" y1="170" x2="55" y2="20" stroke="currentColor" stroke-width="1.4"/>
    <line x1="20" y1="170" x2="170" y2="20" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/>
    <path d="M 22 130 C 45 128, 60 120, 78 92 C 95 65, 108 42, 118 22" fill="none" stroke="currentColor" stroke-width="1.9"/>
    <path d="M 60 168 C 62 145, 70 130, 98 112 C 125 95, 148 82, 168 72" fill="none" stroke="currentColor" stroke-width="1.9"/>
    <text x="100" y="180" text-anchor="middle" font-size="11" fill="currentColor">(1) 無交點</text>
    <text x="150" y="34" font-size="10" fill="currentColor">y=x</text>
  </g>
  <!-- Case 2: Two intersections -->
  <g transform="translate(200,0)">
    <line x1="15" y1="135" x2="180" y2="135" stroke="currentColor" stroke-width="1.4"/>
    <line x1="55" y1="170" x2="55" y2="20" stroke="currentColor" stroke-width="1.4"/>
    <line x1="20" y1="170" x2="170" y2="20" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/>
    <path d="M 22 130 C 48 128, 68 120, 95 95 C 118 74, 134 48, 144 20" fill="none" stroke="currentColor" stroke-width="1.9"/>
    <path d="M 60 168 C 62 142, 70 122, 95 95 C 116 72, 142 56, 170 46" fill="none" stroke="currentColor" stroke-width="1.9"/>
    <circle cx="80" cy="110" r="2.8" fill="currentColor"/>
    <circle cx="122" cy="68" r="2.8" fill="currentColor"/>
    <text x="100" y="180" text-anchor="middle" font-size="11" fill="currentColor">(2) 兩相異交點</text>
    <text x="150" y="34" font-size="10" fill="currentColor">y=x</text>
  </g>
  <!-- Case 3: Tangent -->
  <g transform="translate(400,0)">
    <line x1="15" y1="135" x2="180" y2="135" stroke="currentColor" stroke-width="1.4"/>
    <line x1="55" y1="170" x2="55" y2="20" stroke="currentColor" stroke-width="1.4"/>
    <line x1="20" y1="170" x2="170" y2="20" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/>
    <path d="M 22 130 C 50 127, 72 118, 100 90 C 118 72, 130 48, 138 22" fill="none" stroke="currentColor" stroke-width="1.9"/>
    <path d="M 60 168 C 63 140, 72 118, 100 90 C 118 72, 142 60, 168 52" fill="none" stroke="currentColor" stroke-width="1.9"/>
    <circle cx="100" cy="90" r="2.8" fill="currentColor"/>
    <text x="100" y="180" text-anchor="middle" font-size="11" fill="currentColor">(3) 彼此相切（一切點）</text>
    <text x="150" y="34" font-size="10" fill="currentColor">y=x</text>
  </g>
</svg>

1. $a > e^{\frac{1}{e}} \approx 1.445$：兩圖形**無交點**。
2. $1 < a < e^{\frac{1}{e}} \approx 1.445$：兩圖形相交於**兩相異交點**（皆在直線 $y = x$ 上）。
3. $a = e^{\frac{1}{e}} \approx 1.445$：兩圖形彼此**相切**，有一切點 $(e, e)$。
4. $0 < a < e^{-e} \approx 0.066$：$y = a^x$ 與 $y = \log_a x$ 有**相異三交點**（其中一點在 $y = x$ 上，另兩點對稱於 $y = x$；若 $e^{-e} \le a < 1$ 則僅有一交點）。

===

---
id: N-010
noteNumber: 10
title: '解對數方程式或不等式的首要步驟'
chapter: 指對數函數
keywords: [對數方程式, 對數不等式, 底數條件, 真數條件]
hasDiagram: false
---

## 10. 解對數方程式或不等式的首要步驟

在解對數方程式或不等式時，**第一個動作必定是**：先寫**底數**（$a > 0$ 且 $a \neq 1$）及**真數**（$> 0$）的限制條件，然後才是再解題。

===

---
id: N-011
noteNumber: 11
title: '封閉式角度範圍與開放式象限角（同界角）的差異'
chapter: 三角函數
keywords: [象限角, 同界角, 半角象限, 封閉式, 開放式]
hasDiagram: false
---

## 11. 封閉式角度範圍與開放式象限角的差異

譬如：

- **$180^\circ < \theta < 270^\circ$（封閉式）**：
  $$90^\circ < \frac{\theta}{2} < 135^\circ \quad \text{在第二象限（一種而已）}$$
- **$\theta$ 在第三象限（有同界角，開放式）**（或 $\sin\theta < 0$，$\cos\theta < 0$，且 $\tan\theta > 0$）：
  $$90^\circ < \frac{\theta}{2} < 135^\circ \text{（在第二象限）} \quad \text{或} \quad 270^\circ < \frac{\theta}{2} < 315^\circ \text{（在第四象限）}$$
  共有**兩種可能**。

彼此不同，得留心之。

===

---
id: N-012
noteNumber: 12
title: '三角函數的和角與差角公式及兩直線夾角'
chapter: 三角函數
keywords: [和角公式, 差角公式, 兩直線夾角, 斜率]
hasDiagram: false
---

## 12. 和角、差角公式與兩直線夾角

- $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$（口訣：龍蛇雜處）
- $\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$（口訣：老大、孫仔）
- $\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}$，$\tan(\alpha - \beta) = \frac{\tan\alpha - \tan\beta}{1 + \tan\alpha\tan\beta}$

※ 如果兩條直線 $L_1, L_2$ 的斜率分別為 $m_1, m_2$，若它們的夾角為 $\theta$，則：

$$\tan\theta = \pm \frac{m_1 - m_2}{1 + m_1 m_2}$$

===

---
id: N-013
noteNumber: 13
title: '二倍角、三倍角與常用三角恆等式'
chapter: 三角函數
keywords: [二倍角公式, 三倍角公式, 恆等式]
hasDiagram: false
---

## 13. 二倍角、三倍角與常用恆等式

- $\sin(2\theta) = 2\sin\theta\cos\theta$
- $\tan\theta + \cot\theta = \frac{1}{\sin\theta\cos\theta} = \frac{2}{\sin(2\theta)}$
- $\sin^4\theta + \cos^4\theta = 1 - 2\sin^2\theta\cos^2\theta$
- $\sin^6\theta + \cos^6\theta = 1 - 3\sin^2\theta\cos^2\theta$
- $\cos(2\theta) = \cos^2\theta - \sin^2\theta = 2\cos^2\theta - 1 = 1 - 2\sin^2\theta$
- $\tan(2\theta) = \frac{2\tan\theta}{1 - \tan^2\theta}$（少用）
- $\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$
- $\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$

===

---
id: N-014
noteNumber: 14
title: '半角公式與降次公式'
chapter: 三角函數
keywords: [半角公式, 降次公式, 偶次方]
hasDiagram: false
---

## 14. 半角公式與降次公式

$$\sin\left(\frac{\theta}{2}\right) = \pm\sqrt{\frac{1 - \cos\theta}{2}}, \quad \cos\left(\frac{\theta}{2}\right) = \pm\sqrt{\frac{1 + \cos\theta}{2}}$$

其中「$\pm$」由 $\frac{\theta}{2}$ 所在的象限決定之。

$$\Leftrightarrow \begin{cases} 2\sin^2\left(\frac{\theta}{2}\right) = 1 - \cos\theta \\ 2\cos^2\left(\frac{\theta}{2}\right) = 1 + \cos\theta \end{cases} \quad \text{（專破 } \sin\theta \text{ 與 } \cos\theta \text{ 偶次方的題型）}$$

===

---
id: N-015
noteNumber: 15
title: '正餘弦和差代換與範圍限制'
chapter: 三角函數
keywords: [正餘弦和差, 平方化簡, 範圍限制]
hasDiagram: false
---

## 15. 正餘弦和差代換

給定 $t = \sin\theta \pm \cos\theta$，則迅速平方得：

$$t^2 = 1 \pm 2\sin\theta\cos\theta$$

但得留心範圍限制：$-\sqrt{2} \le t \le \sqrt{2}$。

===

---
id: N-016
noteNumber: 16
title: '齊次正餘弦式化為正切'
chapter: 三角函數
keywords: [正切轉換, 齊次式, 除以cos]
hasDiagram: false
---

## 16. 齊次正餘弦式化為正切

題目單純（齊次）只有 $\sin\theta$ 與 $\cos\theta$，則可除以 $\cos\theta$ 或 $\cos^2\theta$，將其換成 $\tan\theta$ 或 $\tan^2\theta$。

===

---
id: N-017
noteNumber: 17
title: '萬能公式（半角正切代換）與鏡射矩陣'
chapter: 三角函數
keywords: [萬能公式, 半角正切, 鏡射矩陣, 線對稱]
hasDiagram: true
---

## 17. 半角正切代換與鏡射矩陣

<svg viewBox="0 0 320 155" xmlns="http://www.w3.org/2000/svg" width="320" height="155">
  <polygon points="50,120 220,120 220,30" fill="none" stroke="currentColor" stroke-width="2"/>
  <polyline points="208,120 208,108 220,108" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <path d="M 80 120 A 30 30 0 0 0 76.5 106" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <text x="86" y="114" font-size="14" fill="currentColor">θ</text>
  <text x="135" y="140" text-anchor="middle" font-size="13" fill="currentColor">1 − tan²(θ/2)</text>
  <text x="228" y="80" font-size="13" fill="currentColor">2 tan(θ/2)</text>
  <text x="112" y="65" text-anchor="middle" font-size="13" fill="currentColor" transform="rotate(-28,112,65)">1 + tan²(θ/2)</text>
</svg>

（直角 $\triangle$ 的三邊長）

$$\sin\theta = \frac{2\tan\left(\frac{\theta}{2}\right)}{1 + \tan^2\left(\frac{\theta}{2}\right)}, \quad \cos\theta = \frac{1 - \tan^2\left(\frac{\theta}{2}\right)}{1 + \tan^2\left(\frac{\theta}{2}\right)}$$

$\Rightarrow$ 在坐標平面上，點 $P(x_0, y_0)$ 對於直線 $L : y = \tan\left(\frac{\theta}{2}\right) x$ 的鏡射點為：

$$\begin{bmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{bmatrix} \begin{bmatrix} x_0 \\ y_0 \end{bmatrix} \quad \text{（鏡射矩陣）}$$

===

---
id: N-018
noteNumber: 18
title: '常見特殊三角形（60° 與 120° 整數邊長）'
chapter: 三角比
keywords: [特殊三角形, 餘弦定理, 3-5-7, 3-8-7, 5-8-7, 7-8-13]
hasDiagram: true
---

## 18. 特殊三角形（注意其邊長擴大倍數）

<svg viewBox="0 0 600 125" xmlns="http://www.w3.org/2000/svg" width="600" height="125">
  <!-- 3, 5, 7 (120°) -->
  <g transform="translate(10,10)">
    <polygon points="10,85 55,20 125,85" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <text x="24" y="48" font-size="13" fill="currentColor">3</text>
    <text x="96" y="48" font-size="13" fill="currentColor">5</text>
    <text x="68" y="103" text-anchor="middle" font-size="13" fill="currentColor">7</text>
    <text x="58" y="46" text-anchor="middle" font-size="11" fill="currentColor">120°</text>
  </g>
  <!-- 3, 8, 7 (60°) -->
  <g transform="translate(155,10)">
    <polygon points="10,85 55,20 125,85" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <text x="24" y="48" font-size="13" fill="currentColor">3</text>
    <text x="96" y="48" font-size="13" fill="currentColor">8</text>
    <text x="68" y="103" text-anchor="middle" font-size="13" fill="currentColor">7</text>
    <text x="58" y="46" text-anchor="middle" font-size="11" fill="currentColor">60°</text>
  </g>
  <!-- 8, 5, 7 (60°) -->
  <g transform="translate(300,10)">
    <polygon points="10,85 55,20 125,85" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <text x="24" y="48" font-size="13" fill="currentColor">8</text>
    <text x="96" y="48" font-size="13" fill="currentColor">5</text>
    <text x="68" y="103" text-anchor="middle" font-size="13" fill="currentColor">7</text>
    <text x="58" y="46" text-anchor="middle" font-size="11" fill="currentColor">60°</text>
  </g>
  <!-- 7, 8, 13 (120°) -->
  <g transform="translate(445,10)">
    <polygon points="5,85 65,20 140,85" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <text x="26" y="48" font-size="13" fill="currentColor">7</text>
    <text x="110" y="48" font-size="13" fill="currentColor">8</text>
    <text x="72" y="103" text-anchor="middle" font-size="13" fill="currentColor">13</text>
    <text x="68" y="46" text-anchor="middle" font-size="11" fill="currentColor">120°</text>
  </g>
</svg>

- 三邊長 $(3, 5, 7)$：$7$ 的對角為 $120^\circ$。
- 三邊長 $(3, 8, 7)$：$7$ 的對角為 $60^\circ$。
- 三邊長 $(8, 5, 7)$：$7$ 的對角為 $60^\circ$。
- 三邊長 $(7, 8, 13)$：$13$ 的對角為 $120^\circ$。

===

---
id: N-019
noteNumber: 19
title: '三角形核心公式總整理（正餘弦定理、面積與垂心外心向量）'
chapter: 三角比
keywords: [正弦定理, 餘弦定理, 海龍公式, 外接圓半徑, 內切圓半徑, 垂心, 外心]
hasDiagram: true
---

## 19. 三角形的公式

> 總原則：**給定兩邊長以上及一角，無論是否夾角，均使用餘弦定理。**

### (1) 已知三邊長

$$\cos A = \frac{b^2 + c^2 - a^2}{2bc}, \quad \cos B = \frac{c^2 + a^2 - b^2}{2ca}, \quad \cos C = \frac{a^2 + b^2 - c^2}{2ab}$$

- $\triangle ABC = \sqrt{s(s - a)(s - b)(s - c)}$（非特殊三角時使用），其中 $s = \frac{1}{2}(a + b + c)$
- $R = \frac{abc}{4\triangle}$，$r = \frac{\triangle}{s}$

### (2) 已知兩邊夾一角

$$a^2 = b^2 + c^2 - 2bc\cos A, \quad b^2 = c^2 + a^2 - 2ca\cos B, \quad c^2 = a^2 + b^2 - 2ab\cos C$$

$$\triangle ABC = \frac{1}{2}bc\sin A = \frac{1}{2}ca\sin B = \frac{1}{2}ab\sin C$$

### (3) 已知對角與對邊

$$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R \quad \text{—— 專破外接圓半徑}$$

$\Rightarrow$ 重要題目：給定三高長，要會求 $\triangle ABC$ 的面積。

### (4) 關於向量公式

<svg viewBox="0 0 560 172" xmlns="http://www.w3.org/2000/svg" width="560" height="172">
  <defs>
    <marker id="arr19" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- (i) Altitude on AB -->
  <g transform="translate(10,10)">
    <polygon points="85,15 20,115 155,115" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <!-- Altitude from C(155,115) to exact foot D(60.1, 53.3) on AB -->
    <line x1="155" y1="115" x2="60.1" y2="53.3" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,2"/>
    <polyline points="55.7,60.0 62.4,64.4 66.8,57.7" fill="none" stroke="currentColor" stroke-width="1.1"/>
    <circle cx="107.5" cy="84.2" r="3" fill="currentColor"/>
    <text x="85" y="10" text-anchor="middle" font-size="13" fill="currentColor">A</text>
    <text x="8" y="122" font-size="13" fill="currentColor">B</text>
    <text x="160" y="122" font-size="13" fill="currentColor">C</text>
    <text x="34" y="82" font-size="12" fill="currentColor">c</text>
    <text x="128" y="62" font-size="12" fill="currentColor">b</text>
    <text x="88" y="131" text-anchor="middle" font-size="12" fill="currentColor">a</text>
    <text x="107" y="102" font-size="12" fill="currentColor">P</text>
    <text x="88" y="150" text-anchor="middle" font-size="12" fill="currentColor">(i) AB 上的高</text>
  </g>
  <!-- (ii) Perpendicular bisector of AB -->
  <g transform="translate(200,10)">
    <polygon points="85,15 20,115 155,115" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <!-- Perpendicular bisector through midpoint M(52.5, 65) -->
    <line x1="34.1" y1="53.0" x2="109.5" y2="102.1" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,2"/>
    <polyline points="48.1,71.7 54.8,76.1 59.2,69.4" fill="none" stroke="currentColor" stroke-width="1.1"/>
    <!-- Equal tick marks on AM and MB -->
    <line x1="65.0" y1="36.2" x2="72.4" y2="41.0" stroke="currentColor" stroke-width="1.1"/>
    <line x1="32.6" y1="86.2" x2="40.0" y2="91.0" stroke="currentColor" stroke-width="1.1"/>
    <circle cx="86.0" cy="86.8" r="3" fill="currentColor"/>
    <text x="85" y="10" text-anchor="middle" font-size="13" fill="currentColor">A</text>
    <text x="8" y="122" font-size="13" fill="currentColor">B</text>
    <text x="160" y="122" font-size="13" fill="currentColor">C</text>
    <text x="28" y="92" font-size="12" fill="currentColor">c</text>
    <text x="128" y="62" font-size="12" fill="currentColor">b</text>
    <text x="88" y="131" text-anchor="middle" font-size="12" fill="currentColor">a</text>
    <text x="86" y="104" font-size="12" fill="currentColor">P</text>
    <text x="88" y="150" text-anchor="middle" font-size="12" fill="currentColor">(ii) AB 中垂線</text>
  </g>
  <!-- (iii) Cyclic vector sum -->
  <g transform="translate(390,10)">
    <line x1="80" y1="20" x2="25" y2="115" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr19)"/>
    <line x1="25" y1="115" x2="135" y2="115" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr19)"/>
    <line x1="135" y1="115" x2="80" y2="20" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr19)"/>
    <text x="80" y="13" text-anchor="middle" font-size="13" fill="currentColor">A</text>
    <text x="14" y="122" font-size="13" fill="currentColor">B</text>
    <text x="140" y="122" font-size="13" fill="currentColor">C</text>
    <text x="80" y="150" text-anchor="middle" font-size="12" fill="currentColor">(iii) 封閉向量和為 0</text>
  </g>
</svg>

- **(i) 令 $H$ 為 $\triangle ABC$ 的垂心**，則：
  $$\overrightarrow{AB} \cdot \overrightarrow{AC} = \overrightarrow{AB} \cdot \overrightarrow{AH} = \overrightarrow{AC} \cdot \overrightarrow{AH} = \frac{1}{2}(b^2 + c^2 - a^2)$$
  $$\overrightarrow{BC} \cdot \overrightarrow{BA} = \overrightarrow{BC} \cdot \overrightarrow{BH} = \overrightarrow{BA} \cdot \overrightarrow{BH} = \frac{1}{2}(c^2 + a^2 - b^2)$$
  $$\overrightarrow{CA} \cdot \overrightarrow{CB} = \overrightarrow{CA} \cdot \overrightarrow{CH} = \overrightarrow{CB} \cdot \overrightarrow{CH} = \frac{1}{2}(a^2 + b^2 - c^2)$$
  $\Rightarrow$ 對於 $\overline{AB}$ 上的高其上任一點 $P$，則：
  $$\overrightarrow{AP} \cdot \overrightarrow{AB} = \overrightarrow{AB} \cdot \overrightarrow{AC} = \frac{1}{2}(b^2 + c^2 - a^2)$$
- **(ii) 令 $O$ 為 $\triangle ABC$ 的外心**，則：
  $$\overrightarrow{AB} \cdot \overrightarrow{AO} = \overrightarrow{BA} \cdot \overrightarrow{BO} = \frac{|\overrightarrow{AB}|^2}{2}$$
  $$\overrightarrow{BC} \cdot \overrightarrow{BO} = \overrightarrow{CB} \cdot \overrightarrow{CO} = \frac{|\overrightarrow{BC}|^2}{2}$$
  $$\overrightarrow{CA} \cdot \overrightarrow{CO} = \overrightarrow{AC} \cdot \overrightarrow{AO} = \frac{|\overrightarrow{CA}|^2}{2}$$
  $\Rightarrow$ 對於 $\overline{AB}$ 中垂線上任一點 $P$，則：
  $$\overrightarrow{AB} \cdot \overrightarrow{AP} = \frac{|\overrightarrow{AB}|^2}{2}$$
- **(iii)** 在 $\triangle ABC$ 中，可能會用到 $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CA} = \overrightarrow{0}$。

===

---
id: N-020
noteNumber: 20
title: '120° 內角平分線長與同類型指數公式'
chapter: 三角比
keywords: [內角平分線, 120度, 調和平均, 指數同型公式]
hasDiagram: true
---

## 20. $120^\circ$ 的內角平分線長與同類型公式

<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" width="240" height="130">
  <polygon points="120,18 25,112 215,112" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <line x1="120" y1="18" x2="120" y2="112" stroke="currentColor" stroke-width="1.5"/>
  <text x="64" y="60" font-size="14" fill="currentColor" font-style="italic">x</text>
  <text x="172" y="60" font-size="14" fill="currentColor" font-style="italic">y</text>
  <text x="125" y="82" font-size="14" fill="currentColor" font-style="italic">z</text>
  <text x="96" y="48" font-size="11" fill="currentColor">60°</text>
  <text x="125" y="48" font-size="11" fill="currentColor">60°</text>
</svg>

在三角形中，$120^\circ$ 的內角平分線長為：

$$\frac{1}{z} = \frac{1}{x} + \frac{1}{y} \quad \text{亦即} \quad z = \frac{xy}{x + y}$$

$\Rightarrow$ **同類型公式**：設 $a, b \in \mathbb{N}$，且 $x, y, z \in \mathbb{Q}$，若 $a^x = b^y = (ab)^z$，則：

$$\frac{1}{x} + \frac{1}{y} = \frac{1}{z}$$

===

---
id: N-021
noteNumber: 21
title: '向量內積、面積、正射影與三角形分點線段長（中線長）'
chapter: 平面向量
keywords: [向量內積, 夾角公式, 面積公式, 正射影, 中線長公式]
hasDiagram: true
---

## 21. 向量內積與應用

內積 $\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta$，其中 $\theta$ 為 $\vec{a}, \vec{b}$ 的夾角（無論平面上或空間中均適用）。

<svg viewBox="0 0 460 140" xmlns="http://www.w3.org/2000/svg" width="460" height="140">
  <!-- Left: angle between a and b -->
  <g transform="translate(15,15)">
    <line x1="30" y1="85" x2="145" y2="85" stroke="currentColor" stroke-width="2"/>
    <polyline points="137,80 145,85 137,90" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="30" y1="85" x2="115" y2="20" stroke="currentColor" stroke-width="2"/>
    <polyline points="105,21 115,20 112,30" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M 60 85 A 30 30 0 0 0 54 67" fill="none" stroke="currentColor" stroke-width="1.3"/>
    <text x="64" y="78" font-size="13" fill="currentColor">θ</text>
    <text x="60" y="38" font-size="14" fill="currentColor">a⃗</text>
    <text x="90" y="106" font-size="14" fill="currentColor">b⃗</text>
    <text x="12" y="105" font-size="11" fill="currentColor">起點一致</text>
  </g>
  <!-- Right: triangle ABC with point D on BC -->
  <g transform="translate(230,10)">
    <polygon points="105,15 25,112 195,112" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="105" y1="15" x2="90" y2="112" stroke="currentColor" stroke-width="1.5"/>
    <text x="105" y="10" text-anchor="middle" font-size="13" fill="currentColor">A</text>
    <text x="14" y="118" font-size="13" fill="currentColor">B</text>
    <text x="200" y="118" font-size="13" fill="currentColor">C</text>
    <text x="90" y="128" text-anchor="middle" font-size="13" fill="currentColor">D</text>
    <text x="52" y="62" font-size="13" fill="currentColor" font-style="italic">c</text>
    <text x="160" y="62" font-size="13" fill="currentColor" font-style="italic">b</text>
    <text x="86" y="48" font-size="11" fill="currentColor">α</text>
    <text x="106" y="48" font-size="11" fill="currentColor">β</text>
    <text x="72" y="106" font-size="11" fill="currentColor">θ</text>
    <text x="96" y="106" font-size="10" fill="currentColor">180°−θ</text>
  </g>
</svg>

### (1) 夾角公式

$$\cos\theta = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|}, \quad \text{其中 } 0^\circ \le \theta \le 180^\circ$$

※ 若 $\vec{a} \cdot \vec{b} = 0$，則 $\vec{a} \perp \vec{b}$ 或 $\vec{a}, \vec{b}$ 有零向量。

### (2) 面積公式

- $\vec{a}$ 與 $\vec{b}$ 所圍的三角形面積為 $\frac{1}{2}\sqrt{|\vec{a}|^2|\vec{b}|^2 - (\vec{a} \cdot \vec{b})^2}$（空間中必用）。
- $\Leftrightarrow$ 在 $\triangle ABC$ 中，$\triangle ABC = \frac{1}{2}\sqrt{|\overrightarrow{AB}|^2|\overrightarrow{AC}|^2 - (\overrightarrow{AB} \cdot \overrightarrow{AC})^2}$（尤其邊長有根號時必用）。
- $\Leftrightarrow$ 平面上二向量 $\vec{a} = (a_1, a_2)$、$\vec{b} = (b_1, b_2)$ 其所圍的三角形面積為：
  $$\frac{1}{2}\left|\det\begin{pmatrix} a_1 & a_2 \\ b_1 & b_2 \end{pmatrix}\right|$$
  （平面 $\triangle ABC$ 的三頂點 $A(x_1, y_1)$、$B(x_2, y_2)$ 及 $C(x_3, y_3)$，則作 $\overrightarrow{AB}, \overrightarrow{AC}$ 求得面積）。

### (3) 長度平方公式

$\vec{a} \cdot \vec{a} = |\vec{a}|^2$ —— 專破向量非坐標化長度題型。

- (i) $|\vec{a} \pm \vec{b}|^2 = |\vec{a}|^2 \pm 2\vec{a} \cdot \vec{b} + |\vec{b}|^2$
- (ii) $|\vec{a} + \vec{b} + \vec{c}|^2 = |\vec{a}|^2 + |\vec{b}|^2 + |\vec{c}|^2 + 2(\vec{a} \cdot \vec{b} + \vec{b} \cdot \vec{c} + \vec{c} \cdot \vec{a})$

### (4) 正射影

$\vec{a}$ 在 $\vec{b}$ 上的正射影為 $(|\vec{a}|\cos\theta)\frac{\vec{b}}{|\vec{b}|} = \frac{\vec{a} \cdot \vec{b}}{|\vec{b}|^2}\vec{b}$（坐標化時）。

- (i) $\vec{a}$ 在 $\vec{b}$ 上的**正射影長**為 $|\vec{a}||\cos\theta| = \frac{|\vec{a} \cdot \vec{b}|}{|\vec{b}|}$。
  $\Rightarrow$ 常考數個向量在某向量上的正射影長的大小，則以內積的絕對值愈大，正射影長愈大。
- (ii) 若 $\vec{a}, \vec{b}$ 分別在 $\vec{c}$ 上的正射影相等，則必 $\vec{a} \cdot \vec{c} = \vec{b} \cdot \vec{c}$。

### (5) 三角形分點線段長與中線長

在 $\triangle ABC$ 中，$\overline{AB} = c$，$\overline{BC} = a$，$\overline{CA} = b$，且點 $D$ 在 $\overline{BC}$ 邊上滿足 $\overline{BD} : \overline{CD} = x : y$，則 $\overline{AD}$ 的長求法：

- **解法 1**：$|\overrightarrow{AD}| = \left|\frac{y}{x + y}\overrightarrow{AB} + \frac{x}{x + y}\overrightarrow{AC}\right|$（兩邊平方）。
- **解法 2**：$\cos\angle ADB = -\cos\angle ADC$，以餘弦定理解之。
- **解法 3**：$\triangle ABC = \triangle ABD + \triangle ACD$，以正弦面積公式解之。

$\Rightarrow$ **中線長公式**：
- $\overline{BC}$ 上的中線長為 $\frac{1}{2}\sqrt{2b^2 + 2c^2 - a^2}$
- $\overline{CA}$ 上的中線長為 $\frac{1}{2}\sqrt{2c^2 + 2a^2 - b^2}$
- $\overline{AB}$ 上的中線長為 $\frac{1}{2}\sqrt{2a^2 + 2b^2 - c^2}$

$\Rightarrow$ 三中線長的平方和為 $\frac{3}{4}(a^2 + b^2 + c^2)$。

※ 給定 $\triangle ABC$ 的三條中線長，則：

$$\triangle ABC = \frac{4}{3} \times (\text{以三中線長為三邊長做新三角形的面積})$$

===

---
id: N-022
noteNumber: 22
title: '重心公式與等面積四點性質'
chapter: 平面向量
keywords: [重心公式, 距離平方和最小, 等面積點]
hasDiagram: true
---

## 22. 重心公式

設 $G$ 為 $\triangle ABC$ 的重心，則：

1. $\overrightarrow{OG} = \frac{1}{3}(\overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC})$，其中 $O$ 為任意點。
2. $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \overrightarrow{0}$。
3. $\overrightarrow{AG} = \frac{1}{3}\overrightarrow{AB} + \frac{1}{3}\overrightarrow{AC}$，$\overrightarrow{BG} = \frac{1}{3}\overrightarrow{BC} + \frac{1}{3}\overrightarrow{BA}$，$\overrightarrow{CG} = \frac{1}{3}\overrightarrow{CA} + \frac{1}{3}\overrightarrow{CB}$。

<svg viewBox="0 0 240 165" xmlns="http://www.w3.org/2000/svg" width="240" height="165">
  <polygon points="120,20 35,140 205,140" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <polygon points="77.5,80 162.5,80 120,140" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="120" y="14" text-anchor="middle" font-size="13" fill="currentColor">P₁</text>
  <text x="20" y="146" font-size="13" fill="currentColor">P₂</text>
  <text x="210" y="146" font-size="13" fill="currentColor">P₃</text>
  <text x="64" y="80" font-size="13" fill="currentColor">C</text>
  <text x="169" y="80" font-size="13" fill="currentColor">B</text>
  <text x="120" y="156" text-anchor="middle" font-size="13" fill="currentColor">A</text>
</svg>

$\Rightarrow$ 在平面上 $\triangle ABC$ 中滿足 $\triangle PAB = \triangle PBC = \triangle PCA$ 的條件，除重心外，還有另外三點，如上圖中 $P_1, P_2, P_3$（$A, B, C$ 分別為 $\triangle P_1 P_2 P_3$ 三邊中點）。

$\Rightarrow$ 在空間中，不共線三點 $A, B, C$，欲找一點 $P$ 使得 $\overline{PA}^2 + \overline{PB}^2 + \overline{PC}^2$ 的值最小，則點 $P$ 為 $\triangle ABC$ 的重心 —— 平面上亦然。

===

---
id: N-023
noteNumber: 23
title: '內心公式與內心坐標'
chapter: 平面向量
keywords: [內心公式, 內心坐標, 向量線性組合]
hasDiagram: false
---

## 23. 內心公式

設 $I$ 為 $\triangle ABC$ 的內心（$\overline{BC} = a$，$\overline{CA} = b$，$\overline{AB} = c$），則：

1. $\overrightarrow{OI} = \frac{1}{a + b + c}(a\overrightarrow{OA} + b\overrightarrow{OB} + c\overrightarrow{OC})$，其中 $O$ 為任意點。
2. $\overrightarrow{AI} = \frac{b}{a + b + c}\overrightarrow{AB} + \frac{c}{a + b + c}\overrightarrow{AC}$，$\overrightarrow{BI} = \frac{c}{a + b + c}\overrightarrow{BC} + \frac{a}{a + b + c}\overrightarrow{BA}$，$\overrightarrow{CI} = \frac{a}{a + b + c}\overrightarrow{CA} + \frac{b}{a + b + c}\overrightarrow{CB}$。

$\Rightarrow$ 設 $\triangle ABC$ 的三頂點 $A(x_1, y_1)$、$B(x_2, y_2)$ 及 $C(x_3, y_3)$，且 $\overline{BC} = a$、$\overline{CA} = b$、$\overline{AB} = c$，則其內心坐標為：

$$\left(\frac{ax_1 + bx_2 + cx_3}{a + b + c},\; \frac{ay_1 + by_2 + cy_3}{a + b + c}\right)$$

（基本少用，除非邊長為整數）。

===

---
id: N-024
noteNumber: 24
title: '向量係數與三角形面積比（PA、PB、PC 型）'
chapter: 平面向量
keywords: [三角形面積比, 向量係數, 內部或外部]
hasDiagram: false
---

## 24. 向量係數與三角形面積比（一）

設點 $P$ 無論是在 $\triangle ABC$ 的內部或外部，若滿足 $l\overrightarrow{PA} + m\overrightarrow{PB} + n\overrightarrow{PC} = \overrightarrow{0}$，則：

$$\triangle PAB : \triangle PBC : \triangle PCA = |n| : |l| : |m|$$

===

---
id: N-025
noteNumber: 25
title: '線性組合係數與三角形面積比（AP = sAB + tAC 型）'
chapter: 平面向量
keywords: [三角形面積比, 線性組合, 平面向量]
hasDiagram: false
---

## 25. 向量係數與三角形面積比（二）

設點 $P$ 無論是在 $\triangle ABC$ 的內部或外部，滿足 $\overrightarrow{AP} = s\overrightarrow{AB} + t\overrightarrow{AC}$，則：

$$\frac{\triangle PAB}{\triangle ABC} = |t|, \quad \text{且} \quad \frac{\triangle PAC}{\triangle ABC} = |s|$$

===

---
id: N-026
noteNumber: 26
title: '共線公式、共平面公式與斜坐標區域面積'
chapter: 平面向量
keywords: [共線公式, 共平面公式, 斜坐標, 區域面積]
hasDiagram: true
---

## 26. 共線公式與共平面公式

- **共線公式**：設 $\overrightarrow{OP} = x\overrightarrow{OA} + y\overrightarrow{OB}$，且 $x + y = 1$，$x, y \in \mathbb{R}$（可正、可負）$\Leftrightarrow$ $P, A, B$ 三點共線，其中 $O$ 為任意點。
- $\Rightarrow$ **共平面公式**：設 $\overrightarrow{OP} = x\overrightarrow{OA} + y\overrightarrow{OB} + z\overrightarrow{OC}$，且 $x + y + z = 1$，$x, y, z \in \mathbb{R}$，則 $P, A, B, C$ 四點共平面。

<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" width="320" height="170">
  <!-- Origin O(35, 130), OA vector (32, -32), OB vector (55, 0) -->
  <!-- Rays -->
  <line x1="35" y1="130" x2="290" y2="130" stroke="currentColor" stroke-width="1.6"/>
  <line x1="35" y1="130" x2="155" y2="15" stroke="currentColor" stroke-width="1.6"/>
  <!-- Parallel grid lines x+y=1,2,3 -->
  <line x1="52" y1="84" x2="105" y2="148" stroke="currentColor" stroke-width="1.3"/>
  <line x1="76" y1="54" x2="160" y2="148" stroke="currentColor" stroke-width="1.3"/>
  <line x1="100" y1="24" x2="215" y2="148" stroke="currentColor" stroke-width="1.3"/>
  <!-- Horizontal grid lines -->
  <line x1="52" y1="98" x2="255" y2="98" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="84" y1="66" x2="255" y2="66" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2"/>
  <circle cx="35" cy="130" r="3" fill="currentColor"/>
  <circle cx="67" cy="98" r="3" fill="currentColor"/>
  <circle cx="90" cy="130" r="3" fill="currentColor"/>
  <text x="22" y="138" font-size="13" fill="currentColor">O</text>
  <text x="53" y="95" font-size="13" fill="currentColor">A</text>
  <text x="86" y="146" font-size="13" fill="currentColor">B</text>
  <text x="98" y="164" font-size="11" fill="currentColor">x+y=1</text>
  <text x="152" y="164" font-size="11" fill="currentColor">x+y=2</text>
  <text x="208" y="164" font-size="11" fill="currentColor">x+y=3</text>
</svg>

※ 設 $\overrightarrow{OP} = x\overrightarrow{OA} + y\overrightarrow{OB}$，在給定 $x$ 與 $y$ 的範圍下，求點 $P$ 所在的區域面積 —— **以繪圖判別之**。

===

---
id: N-027
noteNumber: 27
title: '平行四邊形法則、角平分向量與對角線性質'
chapter: 平面向量
keywords: [平行四邊形法則, 向量加減, 角平分線向量, 對角線內積]
hasDiagram: true
---

## 27. 平行四邊形法則與對角線性質

給定兩向量，若提到 $\vec{a} + \vec{b}$ 或 $\vec{a} - \vec{b}$，則必畫出平行四邊形便是。

<svg viewBox="0 0 580 135" xmlns="http://www.w3.org/2000/svg" width="580" height="135">
  <!-- Parallelogram 1: a + b -->
  <g transform="translate(10,15)">
    <polygon points="20,95 110,95 150,25 60,25" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,2"/>
    <line x1="20" y1="95" x2="110" y2="95" stroke="currentColor" stroke-width="2"/>
    <line x1="20" y1="95" x2="60" y2="25" stroke="currentColor" stroke-width="2"/>
    <line x1="20" y1="95" x2="150" y2="25" stroke="currentColor" stroke-width="2"/>
    <polyline points="140,25 150,25 145,34" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <text x="30" y="55" font-size="13" fill="currentColor">a⃗</text>
    <text x="65" y="112" font-size="13" fill="currentColor">b⃗</text>
    <text x="78" y="54" font-size="12" fill="currentColor">a⃗+b⃗</text>
    <text x="2" y="112" font-size="10" fill="currentColor">起點一致</text>
  </g>
  <!-- Parallelogram 2: a - b -->
  <g transform="translate(195,15)">
    <polygon points="20,95 110,95 150,25 60,25" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,2"/>
    <line x1="20" y1="95" x2="110" y2="95" stroke="currentColor" stroke-width="2"/>
    <line x1="20" y1="95" x2="60" y2="25" stroke="currentColor" stroke-width="2"/>
    <line x1="110" y1="95" x2="60" y2="25" stroke="currentColor" stroke-width="2"/>
    <polyline points="60,35 60,25 69,30" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <text x="30" y="55" font-size="13" fill="currentColor">a⃗</text>
    <text x="65" y="112" font-size="13" fill="currentColor">b⃗</text>
    <text x="90" y="58" font-size="12" fill="currentColor">a⃗−b⃗</text>
    <text x="2" y="112" font-size="10" fill="currentColor">起點一致</text>
  </g>
  <!-- Parallelogram 3: ABCD -->
  <g transform="translate(390,15)">
    <polygon points="20,95 130,95 160,25 50,25" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="20" y1="95" x2="160" y2="25" stroke="currentColor" stroke-width="1.4"/>
    <line x1="130" y1="95" x2="50" y2="25" stroke="currentColor" stroke-width="1.4"/>
    <text x="8" y="102" font-size="13" fill="currentColor">A</text>
    <text x="135" y="102" font-size="13" fill="currentColor">B</text>
    <text x="165" y="25" font-size="13" fill="currentColor">C</text>
    <text x="36" y="25" font-size="13" fill="currentColor">D</text>
  </g>
</svg>

- 常用分解：$\overrightarrow{AB} = \overrightarrow{AO} + \overrightarrow{OB}$，$\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}$。
- $\Rightarrow$ $s\vec{a} + t\vec{b}$（其中 $s, t \in \mathbb{R}^+$）欲平分 $\vec{a}$ 與 $\vec{b}$ 的夾角，則必 $|s\vec{a}| = |t\vec{b}|$（等長）。
- $\Rightarrow$ 在平行四邊形 $ABCD$ 中，常會用到 $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{AD}$ 或 $\overrightarrow{BD} = \overrightarrow{AD} - \overrightarrow{AB}$。
- **觀念**：
  $$\overrightarrow{AC} \cdot \overrightarrow{BD} = (\overrightarrow{AD} + \overrightarrow{AB}) \cdot (\overrightarrow{AD} - \overrightarrow{AB}) = |\overrightarrow{AD}|^2 - |\overrightarrow{AB}|^2$$
  $$|\overrightarrow{AC} + \overrightarrow{BD}| = 2|\overrightarrow{AD}|$$

===

---
id: N-028
noteNumber: 28
title: '對數運算性質、首數尾數與應用問題總整理'
chapter: 基礎指對數
keywords: [對數性質, 換底公式, 首數尾數, 複利問題, 等比數列]
hasDiagram: false
---

## 28. 對數 $y = \log_a x \Leftrightarrow a^y = x$（指數的剋星）

其中 $a > 0$ 且 $a \neq 1$，$x > 0$。（對數最重要的是**底數與真數的限制條件**）

1. $\log_{a^m} x^n = \frac{n}{m}\log_a x$
2. $\log_a x = \frac{\log_c x}{\log_c a}$，且 $\log_a x = \frac{1}{\log_x a}$
3. $x > 0$，則 $(x^{\frac{1}{2}})^2 = (x^{\frac{1}{3}})^3 = \log_a a^x = a^{\log_a x} = x$
   ※ $a^{\log_c b} = b^{\log_c a}$（通常用不到）
4. $\log_a x^2 \neq 2\log_a x$，比較：$\log_a x^2$ 限制 $x \neq 0$；$2\log_a x$ 限制 $x > 0$。
5. **對數的首數與尾數的應用（務必記憶）**：
   - (i) $10^{n-1} \le x < 10^n$，亦即 $x$ 的整數部分有 $n$ 位數，則 $\log x$ 的首數為 $n - 1$。
   - (ii) $10^{-n} \le x < 10^{-n+1}$，亦即 $x$ 在小數點後第 $n$ 位始不為零，則 $\log x$ 的首數為 $-n$。
6. 特別注意**複利問題** —— 務必分清是「存一筆本金複利」，還是「每年年初存本金複利」；此類題目還包括半衰期、溶液稀釋等。
7. 設 $a, b$ 皆為不等於 $1$ 的正數，常考：$a^m$ 換成近似值為 $b^n$，其中 $m, n \in \mathbb{N}$。
8. 常考給定公式如地震、血液濃度、星等的對數應用問題。
9. 對數的應用必然連結等比數列與級數的一般項或總和公式：
   $$a_n = a_1 r^{n-1}, \quad S_n = \frac{a_1(1 - r^n)}{1 - r}$$

===

---
id: N-029
noteNumber: 29
title: '圓方程式、參數式與切線法線求法'
chapter: 直線與圓
keywords: [圓方程式, 圓的參數式, 切線方程式, 法線, 弦的中垂線]
hasDiagram: true
---

## 29. 圓方程式與切線

圓 $C : x^2 + y^2 + Dx + Ey + F = 0$ 先將其化為標準式：

$$\left(x + \frac{D}{2}\right)^2 + \left(y + \frac{E}{2}\right)^2 = \frac{1}{4}(D^2 + E^2 - 4F)$$

得圓心 $\left(-\frac{D}{2}, -\frac{E}{2}\right)$，半徑 $\frac{1}{2}\sqrt{D^2 + E^2 - 4F}$（莫背）。

<svg viewBox="0 0 220 165" xmlns="http://www.w3.org/2000/svg" width="220" height="165">
  <circle cx="105" cy="95" r="48" fill="none" stroke="currentColor" stroke-width="2"/>
  <circle cx="105" cy="95" r="2.8" fill="currentColor"/>
  <text x="113" y="100" font-size="13" fill="currentColor">O</text>
  <!-- Tangent line -->
  <line x1="25" y1="47" x2="195" y2="47" stroke="currentColor" stroke-width="1.8"/>
  <text x="150" y="40" font-size="12" fill="currentColor">切線</text>
  <!-- Normal line -->
  <line x1="105" y1="12" x2="105" y2="155" stroke="currentColor" stroke-width="1.5"/>
  <text x="112" y="24" font-size="12" fill="currentColor">法線</text>
  <!-- Right angle mark -->
  <polyline points="105,57 115,57 115,47" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <circle cx="105" cy="47" r="3" fill="currentColor"/>
</svg>

1. **圓的參數式**：
   - 圓 $C : x^2 + y^2 = r^2$ 上的點，設為 $P(r\cos\theta, r\sin\theta)$，其中 $r$ 為半徑，且 $0 \le \theta < 2\pi$。
   - 圓 $C : (x - h)^2 + (y - k)^2 = r^2$ 上的點，設為 $P(h + r\cos\theta, k + r\sin\theta)$。
2. **切線方程式**：
   - 過圓 $C : x^2 + y^2 + Dx + Ey + F = 0$ 上的點 $P(x_0, y_0)$ 所作的切線方程式為：
     $$x_0 x + y_0 y + \frac{D}{2}(x_0 + x) + \frac{E}{2}(y_0 + y) + F = 0 \quad \text{—— 基本莫背}$$
   - $\Leftrightarrow$ 過圓上的切點 $(x_0, y_0)$ 求作切線方程式，**以作法線（過圓心）求之**。

$\Rightarrow$ 只要給定圓周上兩點 $A, B$，則必作弦 $\overline{AB}$ 的垂直平分線，必會過圓心。
