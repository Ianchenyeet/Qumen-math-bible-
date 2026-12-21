---
id: N-057
noteNumber: 57
title: '三垂線定理'
chapter: 空間中的平面與直線
keywords: [三垂線定理, 空間直線, 平面垂直, 垂足]
hasDiagram: true
---

## 57. 三垂線定理

在空間中，過點 $A$ 的直線 $M$ 與平面 $E$ 垂直於點 $H$，又平面 $E$ 上取不過點 $H$ 的直線 $L$，作點 $H$ 在直線 $L$ 上的垂足點 $B$，則直線 $AB$ 必垂直直線 $L$。

<svg viewBox="0 0 300 195" xmlns="http://www.w3.org/2000/svg" style="max-width: 300px; height: auto; display: block; margin: 12px 0;">
  <!-- 平面 E -->
  <polygon points="25,155 100,90 275,90 200,155" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="224" y="146" fill="currentColor" font-size="14" font-style="italic">E</text>
  <!-- 直線 L -->
  <line x1="72" y1="102" x2="162" y2="148" stroke="currentColor" stroke-width="1.6"/>
  <text x="58" y="104" fill="currentColor" font-size="14" font-style="italic">L</text>
  <!-- 直線 M (過 A 垂直 E 於 H) -->
  <line x1="195" y1="16" x2="195" y2="118" stroke="currentColor" stroke-width="1.6"/>
  <line x1="195" y1="118" x2="195" y2="155" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.45"/>
  <line x1="195" y1="155" x2="195" y2="178" stroke="currentColor" stroke-width="1.6"/>
  <text x="204" y="176" fill="currentColor" font-size="14" font-style="italic">M</text>
  <!-- 點 A, H, B -->
  <circle cx="195" cy="32" r="2.8" fill="currentColor"/>
  <text x="204" y="36" fill="currentColor" font-size="14" font-style="italic">A</text>
  <circle cx="195" cy="118" r="2.8" fill="currentColor"/>
  <text x="204" y="122" fill="currentColor" font-size="14" font-style="italic">H</text>
  <circle cx="117" cy="125" r="2.8" fill="currentColor"/>
  <text x="96" y="142" fill="currentColor" font-size="14" font-style="italic">B</text>
  <!-- HB 與 AB -->
  <line x1="195" y1="118" x2="117" y2="125" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="195" y1="32" x2="117" y2="125" stroke="#3b82f6" stroke-width="1.8"/>
  <!-- 直角符號 at H (M ⊥ HB) -->
  <polyline points="195,108 185,109 185,119" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <!-- 直角符號 at B (HB ⊥ L) -->
  <polyline points="127,124 136,129 126,130" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <!-- 直角符號 at B (AB ⊥ L) -->
  <polyline points="124,117 114,112 107,120" fill="none" stroke="#3b82f6" stroke-width="1.3"/>
</svg>

===

---
id: N-058
noteNumber: 58
title: '三階行列式與應用'
chapter: 空間向量
keywords: [三階行列式, 降階, 溫德摩行列式, 平行六面體體積, 四面體體積, 三直線共點, 根與係數]
hasDiagram: false
---

## 58. 三階行列式

$$
\begin{aligned}
\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix}
&= a_{11}a_{22}a_{33} + a_{21}a_{32}a_{13} + a_{31}a_{12}a_{23} - a_{13}a_{22}a_{31} - a_{23}a_{32}a_{11} - a_{33}a_{12}a_{21} \\
&= a_{11}\begin{vmatrix} a_{22} & a_{23} \\ a_{32} & a_{33} \end{vmatrix} - a_{21}\begin{vmatrix} a_{12} & a_{13} \\ a_{32} & a_{33} \end{vmatrix} + a_{31}\begin{vmatrix} a_{12} & a_{13} \\ a_{22} & a_{23} \end{vmatrix} \quad \text{（降階第一行）}
\end{aligned}
$$

- $\to$ 指標和為偶數取「$+$」，指標和為奇數取「$-$」。

1. 任一列（或行）的諸元素有公因數（或式），迅速提取。
2. 將任一列（或行）的諸元素乘以一數加入另一列（或行）的諸元素，其行列式值不變。
   - $\to$ 如逢元素為 $1$（或 $-1$），則將同行（或同列）的元素化為 $0$，以便於求值。
3. 常見的行列式有（請先判別之）：
   - **全對稱型**：
     $$
     \begin{vmatrix} a & b & c \\ b & c & a \\ c & a & b \end{vmatrix} = 3abc - (a^3 + b^3 + c^3) = -(a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)
     $$
     - $\to a^2 + b^2 + c^2 = (a + b + c)^2 - 2(ab + bc + ca)$
   - **溫德摩行列式**：
     $$
     \begin{vmatrix} 1 & a & a^2 \\ 1 & b & b^2 \\ 1 & c & c^2 \end{vmatrix} = \begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix} = (a - b)(b - c)(c - a)
     $$
4. 其他常見特型與延伸公式：
   $$
   \begin{vmatrix} 1+a & 1 & 1 \\ 1 & 1+b & 1 \\ 1 & 1 & 1+c \end{vmatrix} = ab + bc + ca + abc, \qquad
   \begin{vmatrix} b+c & a & a \\ b & c+a & b \\ c & c & a+b \end{vmatrix} = 4abc
   $$
   - $\to$ 若 $\alpha, \beta, \gamma$ 為一元三次方程式 $ax^3 + bx^2 + cx + d = 0$ 的三根，則：
     $$
     \alpha + \beta + \gamma = -\frac{b}{a}, \quad \alpha\beta + \beta\gamma + \gamma\alpha = \frac{c}{a}, \quad \alpha\beta\gamma = -\frac{d}{a}
     $$
   - $\to \sin 20^\circ \sin 40^\circ \sin 80^\circ = \sin\frac{\pi}{9}\sin\frac{2\pi}{9}\sin\frac{4\pi}{9} = \frac{\sqrt{3}}{8}$（無須記），$\cos 20^\circ \cos 40^\circ \cos 80^\circ = \frac{1}{8}$（要背）。
   - $\to$ 根與係數關係常用變形：
     - $\alpha^2\beta^2 + \beta^2\gamma^2 + \gamma^2\alpha^2 = (\alpha\beta + \beta\gamma + \gamma\alpha)^2 - 2\alpha\beta\gamma(\alpha + \beta + \gamma)$
     - $\dfrac{1}{\alpha^2} + \dfrac{1}{\beta^2} + \dfrac{1}{\gamma^2} = \dfrac{\beta^2\gamma^2 + \gamma^2\alpha^2 + \alpha^2\beta^2}{(\alpha\beta\gamma)^2}$
     - $(\alpha + \beta)(\beta + \gamma)(\gamma + \alpha) = (\alpha + \beta + \gamma)(\alpha\beta + \beta\gamma + \gamma\alpha) - \alpha\beta\gamma$
5. **（常考題）** 在空間中，三向量 $\vec{a} = (a, b, c)$、$\vec{b} = (l, m, n)$ 與 $\vec{c} = (x, y, z)$ 不平行（不共面）所張的平行六面體體積為：
   $$
   \left|\begin{vmatrix} a & b & c \\ l & m & n \\ x & y & z \end{vmatrix}\right| = |\vec{a} \cdot (\vec{b} \times \vec{c})| = |(\vec{a} \times \vec{b}) \cdot \vec{c}|
   $$
   - 四面體體積得除以 $6$。
   - 四點 $A, B, C, D$ 共平面，則 $\vec{AB}, \vec{AC}$ 與 $\vec{AD}$ 所張的平行六面體體積為 $0$。
6. 在平面上，三直線 $L_1: a_1x + b_1y + c_1 = 0$、$L_2: a_2x + b_2y + c_2 = 0$ 與 $L_3: a_3x + b_3y + c_3 = 0$（常數同時在左邊或右邊均可以）相交於一點 $P(x_0, y_0)$，則：
   $$
   \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0
   $$
   — 逆，則不成立。
7. 多選題常考：
   - (i) 何者三階行列式值為 $0$？
   - (ii) 何者選項的行列式值與原給定的三階行列式等值？
   - 一般都會應用 (1)、(2) 的法則判斷之，切勿硬性展開。

===

---
id: N-059
noteNumber: 59
title: '數學期望值'
chapter: 機率與期望值
keywords: [數學期望值, 期望值線性性質, 公平起見]
hasDiagram: false
---

## 59. 數學期望值（必考題）

設 $I_1, I_2, I_3, \dots, I_n$ 為樣本空間 $S$ 的事件，且其出現的機率分別為 $p_1, p_2, p_3, \dots, p_n$，又分別給予 $m_1$ 元、$m_2$ 元、$m_3$ 元、$\dots$、$m_n$ 元，則其試驗的數學期望值為：

$$
E = p_1 m_1 + p_2 m_2 + p_3 m_3 + \dots + p_n m_n = \sum_{k=1}^{n} p_k \times m_k
$$

1. 若取一個的數學期望值為 $E$，則取 $n$ 個的數學期望值為 $n \times E$。
2. 所謂的「公平起見」，所表示的意義為數學期望值為 $0$。

===

---
id: N-060
noteNumber: 60
title: '鏡射矩陣與旋轉矩陣'
chapter: 矩陣
keywords: [鏡射矩陣, 旋轉矩陣, 對稱軸, 單位矩陣, 萬能公式]
hasDiagram: true
---

## 60. 鏡射矩陣

在坐標平面上，點 $P(x_0, y_0)$ 對直線 $L: y = \left(\tan\frac{\theta}{2}\right)x$（$\tan\frac{\theta}{2}$ 為斜率，$L$ 為對稱軸）的鏡射矩陣為：

$$
\begin{bmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{bmatrix}
$$

<svg viewBox="0 0 285 195" xmlns="http://www.w3.org/2000/svg" style="max-width: 285px; height: auto; display: block; margin: 12px 0;">
  <!-- 坐標軸（交於原點 O(85,135)） -->
  <line x1="20" y1="135" x2="262" y2="135" stroke="currentColor" stroke-width="1.4"/>
  <polygon points="262,135 254,131 254,139" fill="currentColor"/>
  <text x="266" y="140" fill="currentColor" font-size="13" font-style="italic">x</text>
  <line x1="85" y1="182" x2="85" y2="15" stroke="currentColor" stroke-width="1.4"/>
  <polygon points="85,15 81,23 89,23" fill="currentColor"/>
  <text x="70" y="22" fill="currentColor" font-size="13" font-style="italic">y</text>
  <!-- 對稱軸 L（精確通過原點 O(85,135)） -->
  <line x1="40.5" y1="167.3" x2="218.5" y2="38.0" stroke="#3b82f6" stroke-width="1.7"/>
  <text x="168" y="27" fill="#3b82f6" font-size="12">L: y = (tan θ/2)x</text>
  <!-- 夾角 θ/2 弧線（以 O(85,135) 為圓心） -->
  <path d="M 119,135 A 34,34 0 0,0 112.5,115" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <text x="123" y="127" fill="currentColor" font-size="11">θ/2</text>
  <!-- P 與 P'（對 L 精確對稱，中點 M(165.9,76.2)） -->
  <circle cx="142.4" cy="43.8" r="3" fill="currentColor"/>
  <text x="135" y="42" text-anchor="end" fill="currentColor" font-size="12">P(x₀, y₀)</text>
  <circle cx="189.4" cy="108.6" r="3" fill="currentColor"/>
  <text x="197" y="113" text-anchor="start" fill="currentColor" font-size="12">P'(x₀', y₀')</text>
  <!-- 連線 PP' -->
  <line x1="142.4" y1="43.8" x2="189.4" y2="108.6" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3"/>
  <!-- 垂直符號與等距記號 -->
  <polyline points="173.2,70.9 178.5,78.2 171.2,83.5" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <line x1="150.5" y1="62.6" x2="157.8" y2="57.4" stroke="currentColor" stroke-width="1.2"/>
  <line x1="174.0" y1="95.0" x2="181.3" y2="89.8" stroke="currentColor" stroke-width="1.2"/>
</svg>

1. 留意 $\tan\left(\frac{\theta}{2}\right)$ 是否為特別值，亦即 $\theta$ 是否為特別角；若不是，則利用：
   $$
   \sin\theta = \frac{2\tan\left(\frac{\theta}{2}\right)}{1 + \tan^2\left(\frac{\theta}{2}\right)}, \qquad \cos\theta = \frac{1 - \tan^2\left(\frac{\theta}{2}\right)}{1 + \tan^2\left(\frac{\theta}{2}\right)}
   $$
2. 若 $A$ 為鏡射矩陣，則 $A^2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2$。
3. 鏡射 $\times$ 鏡射 $=$ 旋轉；鏡射 $\times$ 旋轉 或 旋轉 $\times$ 鏡射 $=$ 鏡射。
   - $\to$ 其角度如何變化，則須自行乘開後得之，且莫背。
4. **常考題目**：給定兩 $2\times 2$ 矩陣 $A, B$（先檢查是否為旋轉或鏡射矩陣），判別 $ABA$ 或 $BAB$ 的關係，再判別 $(ABA)^n = AB^nA$ 或 $(BAB)^n = BA^nB$ 是否正確。

===

---
id: N-061
noteNumber: 61
title: '三元一次聯立方程組與三平面幾何關係'
chapter: 空間中的平面與直線
keywords: [三元一次聯立方程組, 三平面關係, 克拉瑪公式, 法向量, 唯一解, 無限多解, 無解]
hasDiagram: true
---

## 61. 三元一次聯立方程組（三平面關係）

$$
\begin{cases}
a_1 x + b_1 y + c_1 z = d_1 \\
a_2 x + b_2 y + c_2 z = d_2 \\
a_3 x + b_3 y + c_3 z = d_3
\end{cases}
$$

法向量分別為 $\vec{n_1} = (a_1, b_1, c_1)$、$\vec{n_2} = (a_2, b_2, c_2)$、$\vec{n_3} = (a_3, b_3, c_3)$。（先檢查法向量是否成比例，亦即是平行或重合？）

### (1) 若 $\Delta \neq 0$

三平面交於一點，有唯一解 $\left(\dfrac{\Delta_x}{\Delta}, \dfrac{\Delta_y}{\Delta}, \dfrac{\Delta_z}{\Delta}\right)$。

<svg viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg" style="max-width: 180px; height: auto; display: block; margin: 10px 0;">
  <line x1="25" y1="35" x2="155" y2="95" stroke="currentColor" stroke-width="1.5"/>
  <line x1="25" y1="95" x2="155" y2="35" stroke="currentColor" stroke-width="1.5"/>
  <line x1="90" y1="12" x2="90" y2="112" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="90" cy="65" r="3.2" fill="#2563eb"/>
  <text x="96" y="82" fill="#2563eb" font-size="13" font-style="italic">P</text>
  <text x="18" y="28" fill="currentColor" font-size="12">E₁</text>
  <text x="96" y="20" fill="currentColor" font-size="12">E₂</text>
  <text x="156" y="34" fill="currentColor" font-size="12">E₃</text>
</svg>

### (2) 若 $\Delta = \Delta_x = \Delta_y = \Delta_z = 0$

#### (i) 無限組解（三種情形）

<svg viewBox="0 0 540 125" xmlns="http://www.w3.org/2000/svg" style="max-width: 540px; height: auto; display: block; margin: 10px 0;">
  <!-- 1. 三平面重合 -->
  <line x1="20" y1="55" x2="135" y2="55" stroke="currentColor" stroke-width="2"/>
  <text x="140" y="59" fill="currentColor" font-size="12">E₁=E₂=E₃</text>
  <text x="48" y="105" fill="currentColor" font-size="13">三平面重合</text>
  <!-- 2. 兩平面重合，另一平面與其交於一直線 -->
  <line x1="215" y1="55" x2="345" y2="55" stroke="currentColor" stroke-width="2"/>
  <line x1="265" y1="15" x2="295" y2="85" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="282" cy="55" r="3" fill="#2563eb"/>
  <text x="288" y="46" fill="#2563eb" font-size="12" font-style="italic">L</text>
  <text x="255" y="14" fill="currentColor" font-size="12">E₃</text>
  <text x="348" y="59" fill="currentColor" font-size="12">E₁=E₂</text>
  <text x="210" y="102" fill="currentColor" font-size="12">兩平面重合，</text>
  <text x="210" y="118" fill="currentColor" font-size="12">另一平面與其交於一直線</text>
  <!-- 3. 三平面交於一直線 -->
  <line x1="405" y1="55" x2="525" y2="55" stroke="currentColor" stroke-width="1.5"/>
  <line x1="430" y1="20" x2="500" y2="90" stroke="currentColor" stroke-width="1.5"/>
  <line x1="430" y1="90" x2="500" y2="20" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="465" cy="55" r="3" fill="#2563eb"/>
  <text x="462" y="75" fill="#2563eb" font-size="12" font-style="italic">L</text>
  <text x="422" y="18" fill="currentColor" font-size="12">E₁</text>
  <text x="502" y="22" fill="currentColor" font-size="12">E₂</text>
  <text x="526" y="59" fill="currentColor" font-size="12">E₃</text>
  <text x="420" y="112" fill="currentColor" font-size="13">三平面交於一直線</text>
</svg>

#### (ii) 無解（兩種情形）

<svg viewBox="0 0 420 115" xmlns="http://www.w3.org/2000/svg" style="max-width: 420px; height: auto; display: block; margin: 10px 0;">
  <!-- 1. 三平面平行 -->
  <line x1="25" y1="25" x2="145" y2="25" stroke="currentColor" stroke-width="1.5"/>
  <line x1="25" y1="48" x2="145" y2="48" stroke="currentColor" stroke-width="1.5"/>
  <line x1="25" y1="71" x2="145" y2="71" stroke="currentColor" stroke-width="1.5"/>
  <text x="150" y="29" fill="currentColor" font-size="12">E₁</text>
  <text x="150" y="52" fill="currentColor" font-size="12">E₂</text>
  <text x="150" y="75" fill="currentColor" font-size="12">E₃</text>
  <text x="52" y="102" fill="currentColor" font-size="13">三平面平行</text>
  <!-- 2. 兩平面重合，另一平面與其平行 -->
  <line x1="230" y1="35" x2="350" y2="35" stroke="currentColor" stroke-width="2"/>
  <line x1="230" y1="68" x2="350" y2="68" stroke="currentColor" stroke-width="1.5"/>
  <text x="355" y="39" fill="currentColor" font-size="12">E₁=E₂</text>
  <text x="355" y="72" fill="currentColor" font-size="12">E₃</text>
  <text x="225" y="102" fill="currentColor" font-size="12">兩平面重合，另一平面與其平行</text>
</svg>

### (3) 若 $\Delta = 0$，且 $\Delta_x, \Delta_y, \Delta_z$ 至少有一不為零，則必然無解

<svg viewBox="0 0 460 130" xmlns="http://www.w3.org/2000/svg" style="max-width: 460px; height: auto; display: block; margin: 10px 0;">
  <!-- 1. 兩平面平行，另一平面與其各交於一直線 -->
  <line x1="25" y1="40" x2="155" y2="40" stroke="currentColor" stroke-width="1.5"/>
  <line x1="25" y1="75" x2="155" y2="75" stroke="currentColor" stroke-width="1.5"/>
  <line x1="65" y1="15" x2="115" y2="95" stroke="currentColor" stroke-width="1.5"/>
  <text x="160" y="44" fill="currentColor" font-size="12">E₁</text>
  <text x="160" y="79" fill="currentColor" font-size="12">E₂</text>
  <text x="58" y="14" fill="currentColor" font-size="12">E₃</text>
  <text x="20" y="112" fill="currentColor" font-size="12">兩平面平行，</text>
  <text x="20" y="127" fill="currentColor" font-size="12">另一平面與其各交於一直線</text>
  <!-- 2. 三平面兩兩各交於一直線，且三直線相互平行 -->
  <line x1="250" y1="52" x2="390" y2="52" stroke="currentColor" stroke-width="1.5"/>
  <line x1="275" y1="18" x2="345" y2="105" stroke="currentColor" stroke-width="1.5"/>
  <line x1="365" y1="18" x2="295" y2="105" stroke="currentColor" stroke-width="1.5"/>
  <text x="368" y="22" fill="currentColor" font-size="12">E₁</text>
  <text x="235" y="56" fill="currentColor" font-size="12">E₂</text>
  <text x="348" y="106" fill="currentColor" font-size="12">E₃</text>
  <text x="240" y="122" fill="currentColor" font-size="12">三平面兩兩各交於一直線且三直線相互平行</text>
</svg>

### (4) 法向量 $\vec{n_1}, \vec{n_2}, \vec{n_3}$ 不成比例的情形

在法向量 $\vec{n_1}, \vec{n_2}, \vec{n_3}$ 不成比例的情形下（亦即平面間非平行或重合時），剩下三種情形：

- (i) $\Delta \neq 0$：三平面交於一點 $P$，方程組有唯一解。
- (ii) $\Delta = 0$，則：
  1. 又 $\Delta_x = \Delta_y = \Delta_z = 0$：三平面交於一直線 $L$，方程組有無限組解。
  2. 又 $\Delta_x, \Delta_y, \Delta_z$ 至少有一不為零：三平面兩兩各交於一直線（$L_1, L_2, L_3$）且三直線相互平行，方程組為無解。

### (5) 三元一次聯立方程組解的判別要點

$$
\begin{cases}
a_1 x + b_1 y + c_1 z = d_1 \\
a_2 x + b_2 y + c_2 z = d_2 \\
a_3 x + b_3 y + c_3 z = d_3
\end{cases}
$$

1. 除了一組解 $(x_0, y_0, z_0)$ 以外，尚有其餘解，亦即有無限組解，則 $\Delta = 0$。
2. 方程組有解，則它可能只有唯一解（$\Delta \neq 0$），也可能有無限組解（$\Delta = 0$）。
3. 當 $\Delta = 0$ 時，它可能有無限組解，亦可能為無解（若有未知數，務必代回原方程組檢查之）。

===

---
id: N-062
noteNumber: 62
title: '反三角函數'
chapter: 三角函數
keywords: [反三角函數, 定義域, 值域, arcsin, arccos, arctan]
hasDiagram: true
---

## 62. 反三角函數（表角度）

> 配合複角公式、倍角及半角公式使用。

1. **$y = \sin^{-1} a$**（其中 $-1 \le a \le 1$）：
   - 值域：$-\dfrac{\pi}{2} \le \sin^{-1} a \le \dfrac{\pi}{2}$
   - $\sin(\sin^{-1} a) = a$；$\sin^{-1}(\sin x) = x$（**錯**）
2. **$y = \cos^{-1} a$**（其中 $-1 \le a \le 1$）：
   - 值域：$0 \le \cos^{-1} a \le \pi$
   - $\cos(\cos^{-1} a) = a$；$\cos^{-1}(\cos x) = x$（**錯**）
3. **$y = \tan^{-1} a$**（其中 $a \in \mathbb{R}$）：
   - 值域：$-\dfrac{\pi}{2} < \tan^{-1} a < \dfrac{\pi}{2}$
   - $\tan(\tan^{-1} a) = a$；$\tan^{-1}(\tan x) = x$（**錯**）

<svg viewBox="0 0 510 140" xmlns="http://www.w3.org/2000/svg" style="max-width: 510px; height: auto; display: block; margin: 12px 0;">
  <!-- 1. arcsin [-pi/2, pi/2] -->
  <g transform="translate(85, 70)">
    <line x1="-50" y1="0" x2="50" y2="0" stroke="currentColor" stroke-width="1.2"/>
    <line x1="0" y1="-50" x2="0" y2="50" stroke="currentColor" stroke-width="1.2"/>
    <path d="M 0,-34 A 34,34 0 0,1 0,34" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <circle cx="0" cy="-34" r="3.5" fill="#2563eb"/>
    <circle cx="0" cy="34" r="3.5" fill="#2563eb"/>
    <text x="-8" y="-54" fill="currentColor" font-size="11">π/2</text>
    <text x="-12" y="63" fill="currentColor" font-size="11">-π/2</text>
    <text x="53" y="4" fill="currentColor" font-size="11">0</text>
    <text x="-63" y="4" fill="currentColor" font-size="11">π</text>
    <text x="-30" y="-38" fill="#2563eb" font-size="11">sin⁻¹a</text>
  </g>
  <!-- 2. arccos [0, pi] -->
  <g transform="translate(255, 70)">
    <line x1="-50" y1="0" x2="50" y2="0" stroke="currentColor" stroke-width="1.2"/>
    <line x1="0" y1="-50" x2="0" y2="50" stroke="currentColor" stroke-width="1.2"/>
    <path d="M 34,0 A 34,34 0 0,0 -34,0" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <circle cx="34" cy="0" r="3.5" fill="#2563eb"/>
    <circle cx="-34" cy="0" r="3.5" fill="#2563eb"/>
    <text x="-8" y="-54" fill="currentColor" font-size="11">π/2</text>
    <text x="-12" y="63" fill="currentColor" font-size="11">-π/2</text>
    <text x="53" y="4" fill="currentColor" font-size="11">0</text>
    <text x="-63" y="4" fill="currentColor" font-size="11">π</text>
    <text x="-18" y="22" fill="#2563eb" font-size="11">cos⁻¹a</text>
  </g>
  <!-- 3. arctan (-pi/2, pi/2) -->
  <g transform="translate(425, 70)">
    <line x1="-50" y1="0" x2="50" y2="0" stroke="currentColor" stroke-width="1.2"/>
    <line x1="0" y1="-50" x2="0" y2="50" stroke="currentColor" stroke-width="1.2"/>
    <path d="M 0,-34 A 34,34 0 0,1 0,34" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <circle cx="0" cy="-34" r="3.8" fill="none" stroke="#2563eb" stroke-width="2"/>
    <circle cx="0" cy="34" r="3.8" fill="none" stroke="#2563eb" stroke-width="2"/>
    <text x="-8" y="-54" fill="currentColor" font-size="11">π/2</text>
    <text x="-12" y="63" fill="currentColor" font-size="11">-π/2</text>
    <text x="53" y="4" fill="currentColor" font-size="11">0</text>
    <text x="-63" y="4" fill="currentColor" font-size="11">π</text>
    <text x="-32" y="-38" fill="#2563eb" font-size="11">tan⁻¹a</text>
  </g>
</svg>

4. **（常考題）** 設 $0 < a < 1$，則：
   $$
   \sin^{-1} a = \cos^{-1}\sqrt{1 - a^2} = \tan^{-1}\frac{a}{\sqrt{1 - a^2}}
   $$
5. 設 $-1 \le a \le 1$，則：
   $$
   \sin^{-1} a + \cos^{-1} a = \frac{\pi}{2}
   $$
6. 設 $|x| < 1$ 且 $|y| < 1$，且 $x, y$ 皆為實數，則：
   $$
   \tan^{-1} x + \tan^{-1} y = \tan^{-1}\frac{x + y}{1 - xy}
   $$
   - 常用範例：$\tan^{-1}\frac{1}{2} + \tan^{-1}\frac{1}{3} = \frac{\pi}{4}$；$\tan^{-1}\frac{1}{4} + \tan^{-1}\frac{3}{5} = \frac{\pi}{4}$。
7. **常考**：三角函數（定義域）或反三角函數（定義域或值域）的選項何者有意義？得留心。

===

---
id: N-063
noteNumber: 63
title: '坐標平面對稱點與奇偶函數'
chapter: 多項式函數
keywords: [對稱點, 偶函數, 奇函數, 圖形對稱]
hasDiagram: false
---

## 63. 在坐標平面上

1. 點 $(a, b)$ 對直線 $L: x = y$ 的對稱點為 $(b, a)$，對直線 $L': x + y = 0$ 的對稱點為 $(-b, -a)$。
2. 偶函數 $f(-x) = f(x)$ 的圖形對稱於 $y$ 軸（例：$\cos x$）；奇函數 $f(-x) = -f(x)$ 的圖形對稱於原點（例：$\sin x, \tan x$）。

===

---
id: N-064
noteNumber: 64
title: '小地方的叮嚀'
chapter: 綜合叮嚀
keywords: [小地方的叮嚀, 分數指數, 最小面積, 最小體積, 三顆骰子, 遞迴數列, 不等式, 三角函數平移, 面積伸縮, 向量, 圓內接四邊形, 線性規劃, 餘式定理, 線性變換]
hasDiagram: true
---

## 64. 小地方的叮嚀

1. $\sqrt[3]{a} = a^{\frac{1}{3}}$ 是錯誤的，除非規定 $a > 0$。
2. 在坐標平面上，過點 $P(a, b)$ 的直線於其所在的象限內所圍的三角形面積為最小，則此直線方程式為：
   $$
   \frac{x}{2a} + \frac{y}{2b} = 1
   $$
3. 在坐標空間中，過點 $P(a, b, c)$ 的平面於其所在的卦象內所圍的四面體體積為最小，則此平面方程式為：
   $$
   \frac{x}{3a} + \frac{y}{3b} + \frac{z}{3c} = 1
   $$
4. **投擲三顆公正骰子**：

   | 點數和 | $3$ | $4$ | $5$ | $\cdots$ | $16$ | $17$ | $18$ |
   | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
   | 機率 | $\dfrac{1}{216}$ | $\dfrac{3}{216}$ | $\dfrac{6}{216}$ | $\cdots$ | $\dfrac{6}{216}$ | $\dfrac{3}{216}$ | $\dfrac{1}{216}$ |

   <svg viewBox="0 0 380 85" xmlns="http://www.w3.org/2000/svg" style="max-width: 380px; height: auto; display: block; margin: 8px 0;">
     <text x="25" y="72" fill="currentColor" font-size="13">3</text>
     <text x="65" y="72" fill="currentColor" font-size="13">4</text>
     <text x="105" y="72" fill="currentColor" font-size="13">5</text>
     <text x="175" y="72" fill="currentColor" font-size="13">⋯</text>
     <text x="245" y="72" fill="currentColor" font-size="13">16</text>
     <text x="288" y="72" fill="currentColor" font-size="13">17</text>
     <text x="330" y="72" fill="currentColor" font-size="13">18</text>
     <!-- 配對弧線 (和為 21) -->
     <path d="M 30,56 Q 184,2 338,56" fill="none" stroke="#2563eb" stroke-width="1.3"/>
     <text x="176" y="18" fill="#2563eb" font-size="11">21</text>
     <path d="M 70,56 Q 183,18 296,56" fill="none" stroke="currentColor" stroke-width="1.2"/>
     <text x="176" y="34" fill="currentColor" font-size="11">21</text>
     <path d="M 110,56 Q 182,32 254,56" fill="none" stroke="currentColor" stroke-width="1.2"/>
     <text x="176" y="48" fill="currentColor" font-size="11">21</text>
   </svg>

   - $\to$ 點數和的總和為 $21$ 時，其機率相等，故將機率由大者化為小者求之。
   - $\to P(\text{點數和為 } 10) = P(\text{點數和為 } 11) = \dfrac{27}{216}$ 是最大的，亦即愈往中間其機率愈大。

5. 數列 $\langle a_n \rangle$ 滿足 $a_{n+1} = p \cdot a_n + q$（$p$ 為公比），欲求一般項 $a_n = ?$
   - 令特徵數 $\alpha$，使得 $a_{n+1} - \alpha = p \cdot (a_n - \alpha)$，求得 $\alpha = \dfrac{q}{1 - p}$（非公式，莫背）。
   - 故新數列 $\langle a_n - \alpha \rangle$ 為等比數列，其公比為 $p$，首項為 $a_1 - \alpha$。

6. **指數的剋星為對數** — 指數題目無以為繼，則取對數破之。

7. 解不等式時，必保持領導係數為正，且不等號的一邊為零（移項即可），切勿任意的對消或交叉相乘。
   - $\to$ 二次實係數函數 $y = f(x) = ax^2 + bx + c$（區分）：
     - (i) $b^2 - 4ac = 0$，則 $y = f(x) = a(x - h)^2$ 為完全平方，必恆正（或恆負）或等於零（留心之）。
     - (ii) $b^2 - 4ac < 0$，則 $y = f(x) = ax^2 + bx + c$ 必恆正（$a > 0$）或恆負（$a < 0$）。
     - (iii) 滿足 $f(p + t) = f(q - t), \forall t \in \mathbb{R}$，則其對稱軸為 $x = \dfrac{p + q}{2}$（常考題）。

8. 將不等式 $a \le x \le b$（或 $x > a$ 或 $x < b$）化為絕對值，以「等減 $\dfrac{a + b}{2}$」求之。

9. 設等差數列 $\langle a_n \rangle$，則 $S_n, S_{2n} - S_n, S_{3n} - S_{2n}, S_{4n} - S_{3n}, \dots$ 亦成等差數列。
   - $\to S_3 = 3 \cdot a_2$，$S_5 = 5 \cdot a_3$，$S_7 = 7 \cdot a_4, \dots$

10. 設等比數列 $\langle a_n \rangle$，則 $S_n, S_{2n} - S_n, S_{3n} - S_{2n}, S_{4n} - S_{3n}, \dots$ 亦成等比數列。

11. 正弦函數 $y = a\sin(bx + c) + k$ 或餘弦函數 $y = a\cos(bx + c) + k$：
    - 振幅：$|a|$
    - 週期：$\dfrac{2\pi}{|b|}$
    - $c$：$x$ 軸左右平移
    - $k$：$y$ 軸上下平移

12. 在空間中，$P, A, B, C$ 四點共平面，滿足 $\vec{OP} = x\vec{OA} + y\vec{OB} + z\vec{OC}$，其中 $x + y + z = 1$，而 $O$ 為任意點。

13. 在平面上，兩向量 $\vec{u}, \vec{v}$ 所圍的平行四邊形面積為 $A$，則（若為三角形面積，得除以 $2$）：
    - (i) $a\vec{u} + b\vec{v}$ 與 $c\vec{u} + d\vec{v}$ 所圍的平行四邊形面積為 $\left|\begin{vmatrix} a & b \\ c & d \end{vmatrix}\right| \times A$（須留意 $\vec{u}, \vec{v}$ 的順序）。
    - (ii) 令 $\alpha\vec{u}$ 與 $\beta\vec{v}$，其中 $m \le \alpha \le n$，且 $s \le \beta \le t$，所圍的平行四邊形面積為 $(n - m)(t - s) \cdot A$。

14. 給定聯立不等式組 $\begin{cases} k_1 \le ax + by \le k_2 \\ k_3 \le cx + dy \le k_4 \end{cases}$，則：
    - (i) 欲求 $sx + ty$ 的範圍？
      則令 $sx + ty = m(ax + by) + n(cx + dy)$，得 $\begin{cases} am + cn = s \\ bm + dn = t \end{cases}$，求出 $m$ 與 $n$。
    - (ii) 求封閉區域所在的面積？
      則令 $\begin{cases} X = ax + by \\ Y = cx + dy \end{cases}$，得 $\begin{cases} k_1 \le X \le k_2 \\ k_3 \le Y \le k_4 \end{cases}$ 的矩形面積 $A = (k_2 - k_1)(k_4 - k_3)$，則原面積為 $\left|\begin{vmatrix} a & b \\ c & d \end{vmatrix}\right|^{-1} \cdot A$。

15. 設數列 $\langle a_n \rangle$：
    - (i) 滿足 $a_n \cdot a_{n+2} = (a_{n+1})^2$，則 $\langle a_n \rangle$ 為等比數列 — **錯誤**。
    - (ii) 若條件 $a_n + a_{n+2} = 2 \cdot a_{n+1}$ 僅對 $n \ge 2$ 成立，則 $\langle a_n \rangle$ 為等差數列 — **錯誤**。
    - 原因：未告知「首項」為何！

16. 三向量 $\vec{a}, \vec{b}, \vec{c}$ 滿足 $\vec{a} \cdot \vec{c} = \vec{b} \cdot \vec{c}$，則 $(\vec{a} - \vec{b}) \cdot \vec{c} = 0$，亦即 $\vec{c}$ 與 $(\vec{a} - \vec{b})$ 相互垂直，不得以消去 $\vec{c}$ 而得 $\vec{a} = \vec{b}$。

17. 給定兩向量 $\vec{a}$ 與 $\vec{b}$ 時，題目必然有它們的和或差？則速作平行四邊形以幫助解題。
    - **必考**：若 $|\vec{a}| = |\vec{b}|$，則兩向量 $\vec{a}, \vec{b}$ 所圍成的平行四邊形為菱形，又得其對角線相互平分且垂直，且又將其夾角平分。

    <svg viewBox="0 0 380 115" xmlns="http://www.w3.org/2000/svg" style="max-width: 380px; height: auto; display: block; margin: 10px 0;">
      <defs>
        <marker id="arr64" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0,1 L 10,5 L 0,9 z" fill="currentColor"/>
        </marker>
        <marker id="arr64b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0,1 L 10,5 L 0,9 z" fill="#2563eb"/>
        </marker>
      </defs>
      <!-- 左圖：a + b -->
      <line x1="25" y1="90" x2="55" y2="25" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr64)"/>
      <line x1="25" y1="90" x2="135" y2="90" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr64)"/>
      <line x1="55" y1="25" x2="165" y2="25" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3"/>
      <line x1="135" y1="90" x2="165" y2="25" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3"/>
      <line x1="25" y1="90" x2="163" y2="26" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr64b)"/>
      <text x="22" y="54" fill="currentColor" font-size="13">a⃗</text>
      <text x="76" y="108" fill="currentColor" font-size="13">b⃗</text>
      <text x="80" y="54" fill="#2563eb" font-size="13">a⃗ + b⃗</text>
      <!-- 右圖：a - b -->
      <line x1="215" y1="90" x2="245" y2="25" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr64)"/>
      <line x1="215" y1="90" x2="325" y2="90" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr64)"/>
      <line x1="245" y1="25" x2="355" y2="25" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3"/>
      <line x1="325" y1="90" x2="355" y2="25" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3"/>
      <line x1="325" y1="90" x2="247" y2="27" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr64b)"/>
      <text x="212" y="54" fill="currentColor" font-size="13">a⃗</text>
      <text x="266" y="108" fill="currentColor" font-size="13">b⃗</text>
      <text x="292" y="54" fill="#2563eb" font-size="13">a⃗ - b⃗</text>
    </svg>

18. 題目為正六邊形或正八邊形，務必將其中心描出；而正八邊形將其坐標化會更易解題（有一頂點置於原點上）。

19. 在 $\triangle ABC$ 中有提到外接圓或其半徑以及對角對邊的條件，一定會使用正弦定理（分科考時，自然組常出）：
    $$
    \frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R
    $$

20. 凡題目所給定的條件，如：角度所在的象限、是封閉型還是開放型、或者是數值的限制範圍、又或者是在平面上還是在空間中，務必畫圈，以免誤判。

21. **圓內接四邊形 $ABCD$ 中**：
    - (i) 對角互補
    - (ii) 等弧對等圓周角
    - (iii) $\overline{PA} \times \overline{PC} = \overline{PB} \times \overline{PD}$（內冪性質）

    <svg viewBox="0 0 170 155" xmlns="http://www.w3.org/2000/svg" style="max-width: 170px; height: auto; display: block; margin: 10px 0;">
      <circle cx="85" cy="78" r="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <!-- 頂點 A, B, C, D -->
      <polygon points="40,44 125,38 138,96 58,127" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <!-- 對角線 AC, BD 交於 P -->
      <line x1="40" y1="44" x2="138" y2="96" stroke="currentColor" stroke-width="1.3"/>
      <line x1="125" y1="38" x2="58" y2="127" stroke="currentColor" stroke-width="1.3"/>
      <text x="25" y="42" fill="currentColor" font-size="13" font-style="italic">A</text>
      <text x="128" y="34" fill="currentColor" font-size="13" font-style="italic">B</text>
      <text x="142" y="102" fill="currentColor" font-size="13" font-style="italic">C</text>
      <text x="48" y="144" fill="currentColor" font-size="13" font-style="italic">D</text>
      <text x="93" y="88" fill="currentColor" font-size="13" font-style="italic">P</text>
      <!-- 等圓周角 θ (∠DAC 與 ∠DBC 同對弧 CD) -->
      <text x="49" y="64" fill="#2563eb" font-size="12">θ</text>
      <text x="112" y="60" fill="#2563eb" font-size="12">θ</text>
    </svg>

22. 線性規劃要留心「數格子點」題型，數之要小心。

23. 在平面上，須剔除水平直線與鉛直線時，則兩相互垂直的直線其斜率乘積為 $(-1)$。

24. 在平面上的直線方程式，由斜率必想到斜角的正切函數值，亦即 $m = \tan\alpha$，當然也要馬上聯想到與之平行的向量。

25. 在線性規劃中，是在非端點處發生極值，則表示在整條直線上的每個點也都有相同的極值。

26. 在敘述統計的題目中，若將原數值 $x_i$ 改變成 $\dfrac{x_i - a}{b}$ 時，一定要馬上檢查它是否為標準化數據。

27. 設三次實係數多項式函數 $y = f(x)$ 滿足當 $x$ 愈趨近 $x_0$ 時，則 $|f(x) - (ax + b)|$ 愈趨近於零，它表示的意義是 $y = ax + b$ 為函數 $y = f(x)$ 在 $x = x_0$ 處的近似直線，其中斜率 $a = f'(x_0)$ 且過點 $(x_0, f(x_0))$，再求出 $b$ 值。

28. 不同類所組成的方程式，欲求其實根個數？（如一次或二次函數、指數及對數函數，尤其是三角函數）必將其圖形畫出，求其交點個數，亦即方程式的實根個數。

29. **求多項式的餘式** — 除式若為有理根必因式分解之，而無理根或虛根則不動：
    - (i) 若除式有相同次數，則以「小根」表示其餘式（將小根的餘式寫出）。
    - (ii) 若除式次數有高低，則以「高次數」表示其餘式。
    - (iii) 若除式為重根型，則以微分求之（泰勒展開式）。

30. **線性變換** — 先檢查它是否是旋轉矩陣或鏡射矩陣？（必保分點）通常是不保長度、不保角度、不保內積、不保面積的。其中若原面積為 $A$，經線性變換矩陣 $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ 後得新圖形的面積為 $\left|\det\begin{pmatrix} a & b \\ c & d \end{pmatrix}\right| \cdot A$（常考）。
    - 常考：將直線 $L$ 經線性變換 $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ 後得新直線 $L'$，務必留意。
