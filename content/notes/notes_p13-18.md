---
id: N-040
noteNumber: 40
title: '條件機率、乘法原理與全機率公式'
chapter: 機率與期望值
keywords: [條件機率, 乘法原理, 樣本空間分割, 全機率公式]
hasDiagram: true
---

## 40. 條件機率、乘法原理與全機率公式

設 $A, B$ 為樣本空間 $S$ 的兩事件，且 $P(A) \neq 0$，在事件 $A$ 發生的條件下，事件 $B$ 亦發生的機率為

$$P(B \mid A) = \frac{P(A \cap B)}{P(A)}$$

> **叮嚀**：記得定義就好——**條件機率是必考題**。

- **乘法原理**：
  $$P(A \cap B) = P(A) \cdot P(B \mid A)$$
- **樣本空間的分割**：設 $A_1, A_2, A_3, \dots, A_r$ 為樣本空間 $S$ 中的任意 $r$ 個事件，且滿足：
  1. $A_1 \cup A_2 \cup A_3 \cup \dots \cup A_r = S$
  2. $A_i \cap A_j = \emptyset$（$i \neq j$，且 $i, j = 1, 2, 3, \dots, r$）

  則稱 $\{A_1, A_2, A_3, \dots, A_r\}$ 為樣本空間 $S$ 的一個**分割**。
- **全機率公式**：設 $\{A_1, A_2, A_3, \dots, A_r\}$ 為樣本空間 $S$ 的一個分割，$B$ 為任意事件，且設 $P(A_i) > 0$（$i = 1, 2, 3, \dots, r$），則

$$P(B) = \sum_{i=1}^{r} P(B \cap A_i) = \sum_{i=1}^{r} P(A_i) \cdot P(B \mid A_i)$$

<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" style="max-width: 320px; height: auto; display: block; margin: 12px auto;">
  <!-- Sample space S -->
  <ellipse cx="155" cy="95" rx="135" ry="70" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="282" y="42" fill="currentColor" font-size="16" font-style="italic" font-weight="bold">S</text>
  <!-- Partition lines radiating from bottom-center -->
  <line x1="155" y1="165" x2="65" y2="42" stroke="currentColor" stroke-width="1.5"/>
  <line x1="155" y1="165" x2="145" y2="25" stroke="currentColor" stroke-width="1.5"/>
  <line x1="155" y1="165" x2="232" y2="38" stroke="currentColor" stroke-width="1.5"/>
  <line x1="155" y1="165" x2="280" y2="118" stroke="currentColor" stroke-width="1.5"/>
  <line x1="155" y1="165" x2="32" y2="122" stroke="currentColor" stroke-width="1.5"/>
  <!-- Event B -->
  <ellipse cx="155" cy="108" rx="46" ry="26" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>
  <text x="148" y="114" fill="currentColor" font-size="16" font-style="italic" font-weight="bold">B</text>
  <!-- Partition labels -->
  <text x="108" y="64" fill="currentColor" font-size="15" font-style="italic">A₁</text>
  <text x="172" y="62" fill="currentColor" font-size="15" font-style="italic">A₂</text>
  <text x="228" y="88" fill="currentColor" font-size="15" font-style="italic">A₃</text>
  <text x="58" y="96" fill="currentColor" font-size="15" font-style="italic">Aᵣ</text>
  <text x="206" y="142" fill="currentColor" font-size="14">⋯</text>
</svg>

===

---
id: N-041
noteNumber: 41
title: '獨立事件與互斥事件'
chapter: 機率與期望值
keywords: [獨立事件, 互斥事件, 交集機率]
hasDiagram: false
---

## 41. 獨立事件與互斥事件

- **獨立事件**：設 $A, B$ 為樣本空間 $S$ 中的兩獨立事件，則
  $$P(A \cap B) = P(A) \cdot P(B)$$
  （記得定義就好）
- **互斥事件**：設 $A, B$ 為樣本空間 $S$ 中的兩互斥事件，則 $A \cap B = \emptyset$，亦即
  $$P(A \cap B) = 0$$

===

---
id: N-042
noteNumber: 42
title: '正立方體、長方體、正四面體、正五面體與正八面體坐標化'
chapter: 空間向量
keywords: [坐標化, 正立方體, 長方體, 正四面體, 正五面體, 正八面體, 歪斜稜距離]
hasDiagram: true
---

## 42. 給定正立方體、長方體、正四面體及正五面體均以坐標化解題

### 1. 正立方體與長方體

除非題目已給坐標，否則均以點 $D$ 為原點，$\overrightarrow{DA}$ 為正 $X$ 軸，$\overrightarrow{DC}$ 為正 $Y$ 軸，$\overrightarrow{DH}$ 為正 $Z$ 軸。

<svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg" style="max-width: 460px; height: auto; display: block; margin: 12px auto;">
  <!-- Cube ABCD-EFGH -->
  <g transform="translate(20, 15)">
    <!-- Back/hidden edges (dashed) -->
    <line x1="65" y1="30" x2="65" y2="115" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="65" y1="115" x2="25" y2="150" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="65" y1="115" x2="155" y2="115" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <!-- Visible edges -->
    <polygon points="25,65 115,65 115,150 25,150" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <polyline points="25,65 65,30 155,30 155,115 115,150" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="115" y1="65" x2="155" y2="30" stroke="currentColor" stroke-width="1.8"/>
    <!-- Labels -->
    <text x="12" y="160" fill="currentColor" font-size="14" font-style="italic">A</text>
    <text x="112" y="166" fill="currentColor" font-size="14" font-style="italic">B</text>
    <text x="160" y="122" fill="currentColor" font-size="14" font-style="italic">C</text>
    <text x="70" y="110" fill="currentColor" font-size="14" font-style="italic">D</text>
    <text x="10" y="68" fill="currentColor" font-size="14" font-style="italic">E</text>
    <text x="120" y="74" fill="currentColor" font-size="14" font-style="italic">F</text>
    <text x="159" y="34" fill="currentColor" font-size="14" font-style="italic">G</text>
    <text x="61" y="23" fill="currentColor" font-size="14" font-style="italic">H</text>
    <text x="68" y="172" fill="currentColor" font-size="13">正立方體</text>
  </g>
  <!-- Cuboid ABCD-EFGH -->
  <g transform="translate(230, 15)">
    <line x1="65" y1="30" x2="65" y2="110" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="65" y1="110" x2="20" y2="148" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="65" y1="110" x2="195" y2="110" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <polygon points="20,68 150,68 150,148 20,148" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <polyline points="20,68 65,30 195,30 195,110 150,148" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="150" y1="68" x2="195" y2="30" stroke="currentColor" stroke-width="1.8"/>
    <text x="8" y="158" fill="currentColor" font-size="14" font-style="italic">A</text>
    <text x="148" y="164" fill="currentColor" font-size="14" font-style="italic">B</text>
    <text x="200" y="116" fill="currentColor" font-size="14" font-style="italic">C</text>
    <text x="70" y="106" fill="currentColor" font-size="14" font-style="italic">D</text>
    <text x="6" y="72" fill="currentColor" font-size="14" font-style="italic">E</text>
    <text x="155" y="78" fill="currentColor" font-size="14" font-style="italic">F</text>
    <text x="199" y="34" fill="currentColor" font-size="14" font-style="italic">G</text>
    <text x="61" y="23" fill="currentColor" font-size="14" font-style="italic">H</text>
    <text x="88" y="172" fill="currentColor" font-size="13">長方體</text>
  </g>
</svg>

### 2. 正四面體

- 坐標設法：取 $A(1, 1, 1)$、$B(0, 1, 0)$、$C(0, 0, 1)$、$D(1, 0, 0)$（此時稜長為 $\sqrt{2}$）。
  - 稜長若為 $2$，則坐標記得擴大 $\sqrt{2}$ 倍。
- 如上的正立方體 $ABCD\text{-}EFGH$ 中，$ACFH$ 為正四面體，其稜長為 $\sqrt{2}a$（$a$ 為正立方體稜長）。
- 若正四面體的稜長為 $a$，則：
  1. **體積**為 $\dfrac{\sqrt{2}}{12}a^3$，亦即其**高**為 $\dfrac{\sqrt{6}}{3}a$。
  2. **任兩歪斜稜相互垂直**（指向量），且其**距離**為 $\dfrac{\sqrt{2}}{2}a$。
  3. 令任兩面的夾角為 $\theta$，則 $\cos\theta = \dfrac{1}{3}$。

<svg viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg" style="max-width: 260px; height: auto; display: block; margin: 12px auto;">
  <polygon points="120,25 35,155 195,155" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <line x1="120" y1="25" x2="120" y2="115" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
  <line x1="35" y1="155" x2="120" y2="115" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
  <line x1="195" y1="155" x2="120" y2="115" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="126" y="28" fill="currentColor" font-size="13">A(1,1,1)</text>
  <text x="12" y="175" fill="currentColor" font-size="13">B(0,1,0)</text>
  <text x="178" y="175" fill="currentColor" font-size="13">C(0,0,1)</text>
  <text x="124" y="122" fill="currentColor" font-size="13">D(1,0,0)</text>
  <text x="54" y="88" fill="currentColor" font-size="13">√2</text>
</svg>

### 3. 正五面體與正八面體（稜長為 $1$）

- **正五面體**（底面為單位正方形落在 $XY$ 平面）：
  $A(0,0,0)$、$B(1,0,0)$、$C(1,1,0)$、$D(0,1,0)$，頂點 $O\left(\dfrac{1}{2}, \dfrac{1}{2}, \dfrac{\sqrt{2}}{2}\right)$。
- **正八面體**（兩個正五面體相疊）：
  腰部四頂點 $A(0,0,0)$、$B(1,0,0)$、$C(1,1,0)$、$D(0,1,0)$ 落在 $XY$ 平面，上下頂點為 $O\left(\dfrac{1}{2}, \dfrac{1}{2}, \dfrac{\sqrt{2}}{2}\right)$ 與 $O'\left(\dfrac{1}{2}, \dfrac{1}{2}, -\dfrac{\sqrt{2}}{2}\right)$。

<svg viewBox="0 0 480 220" xmlns="http://www.w3.org/2000/svg" style="max-width: 480px; height: auto; display: block; margin: 12px auto;">
  <!-- Square Pyramid (正五面體) -->
  <g transform="translate(10, 10)">
    <line x1="45" y1="135" x2="115" y2="118" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="115" y1="118" x2="180" y2="145" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="115" y1="35" x2="115" y2="118" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <polyline points="45,135 110,168 180,145" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="115" y1="35" x2="45" y2="135" stroke="currentColor" stroke-width="1.8"/>
    <line x1="115" y1="35" x2="110" y2="168" stroke="currentColor" stroke-width="1.8"/>
    <line x1="115" y1="35" x2="180" y2="145" stroke="currentColor" stroke-width="1.8"/>
    <text x="108" y="24" fill="currentColor" font-size="12">O(½, ½, √2/2)</text>
    <text x="2" y="138" fill="currentColor" font-size="12">A(0,0,0)</text>
    <text x="86" y="185" fill="currentColor" font-size="12">B(1,0,0)</text>
    <text x="182" y="152" fill="currentColor" font-size="12">C(1,1,0)</text>
    <text x="120" y="122" fill="currentColor" font-size="12">D(0,1,0)</text>
    <text x="66" y="84" fill="currentColor" font-size="12">1</text>
    <text x="85" y="148" fill="currentColor" font-size="11">XY平面</text>
    <text x="78" y="203" fill="currentColor" font-size="13">正五面體（稜長為 1）</text>
  </g>
  <!-- Regular Octahedron (正八面體) -->
  <g transform="translate(245, 10)">
    <line x1="45" y1="100" x2="115" y2="85" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="115" y1="85" x2="180" y2="108" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="115" y1="22" x2="115" y2="85" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="115" y1="185" x2="115" y2="85" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <polyline points="45,100 110,122 180,108" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="115" y1="22" x2="45" y2="100" stroke="currentColor" stroke-width="1.8"/>
    <line x1="115" y1="22" x2="110" y2="122" stroke="currentColor" stroke-width="1.8"/>
    <line x1="115" y1="22" x2="180" y2="108" stroke="currentColor" stroke-width="1.8"/>
    <line x1="115" y1="185" x2="45" y2="100" stroke="currentColor" stroke-width="1.8"/>
    <line x1="115" y1="185" x2="110" y2="122" stroke="currentColor" stroke-width="1.8"/>
    <line x1="115" y1="185" x2="180" y2="108" stroke="currentColor" stroke-width="1.8"/>
    <text x="118" y="20" fill="currentColor" font-size="12">O(½, ½, √2/2)</text>
    <text x="118" y="196" fill="currentColor" font-size="12">O'(½, ½, -√2/2)</text>
    <text x="0" y="102" fill="currentColor" font-size="12">A(0,0,0)</text>
    <text x="64" y="136" fill="currentColor" font-size="12">B(1,0,0)</text>
    <text x="182" y="114" fill="currentColor" font-size="12">C(1,1,0)</text>
    <text x="120" y="88" fill="currentColor" font-size="12">D(0,1,0)</text>
    <text x="86" y="108" fill="currentColor" font-size="11">XY平面</text>
    <text x="35" y="208" fill="currentColor" font-size="13">正八面體（稜長為 1）</text>
  </g>
</svg>

===

---
id: N-043
noteNumber: 43
title: '空間中的平面方程式、直線對稱式與線面關係'
chapter: 空間中的平面與直線
keywords: [法向量, 直線對稱式, 參數式, 截距式, 線面夾角, 兩面式, 正射影點, 歪斜]
hasDiagram: true
---

## 43. 在空間中（記得要畫出簡圖）

1. **平面方程式**：$E: ax + by + cz + d = 0$ 的法向量 $\vec{n} = (a, b, c)$。
2. **直線對稱式**：$L: \dfrac{x - x_0}{\ell} = \dfrac{y - y_0}{m} = \dfrac{z - z_0}{n}$ 的方向數為 $\ell, m, n$。
   - 特別須留意分子的 $x, y, z$ 的係數須為 $1$（把直線改寫為參數式 $(x_0 + \ell t, y_0 + mt, z_0 + nt)$ 解題）。
   - 法向量與方向數（或方向向量）可以任意的約分或擴分，但**一般的向量則不允許（包括外積）**。
   - $XY$ 平面方程式為 $z = 0$，$YZ$ 平面方程式為 $x = 0$，$ZX$ 平面方程式為 $y = 0$。
   - **截距式**：平面 $E$ 過不共線三點 $A(a,0,0), B(0,b,0)$ 及 $C(0,0,c)$ 或者只有兩個截距點，則其方程式設為
     $$\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$$
     （平面上的直線亦然）。
   - 直線 $L$ 與平面 $E$ 平行或重合，則其方向向量與法向量相互垂直，亦即內積為零。
   - **線面夾角**（夾角的例外公式）：直線 $L$ 與平面 $E$ 的夾角為 $\theta$，則
     $$\sin\theta = \frac{|\vec{n} \cdot \vec{v}|}{|\vec{n}||\vec{v}|}$$
   - **直線的兩面式**（常考）：兩平面 $E_1: a_1 x + b_1 y + c_1 z + d_1 = 0$、$E_2: a_2 x + b_2 y + c_2 z + d_2 = 0$ 的交線
     $$\begin{cases} a_1 x + b_1 y + c_1 z + d_1 = 0 \\ a_2 x + b_2 y + c_2 z + d_2 = 0 \end{cases}$$
     的方向數為
     $$\left(\begin{vmatrix} b_1 & c_1 \\ b_2 & c_2 \end{vmatrix}, \begin{vmatrix} c_1 & a_1 \\ c_2 & a_2 \end{vmatrix}, \begin{vmatrix} a_1 & b_1 \\ a_2 & b_2 \end{vmatrix}\right)$$
     （亦即外積）。
3. **在空間中，務必留心**：
   - **(i) 兩直線的關係**：平行、重合、垂直、相交於一點、歪斜。
   - **(ii) 直線與平面的關係**：平行、重合、相交於一點。

> **※ 點 $P$ 在平面 $E$ 上的正射影點 $H$ 求法**：
> 1. 過點 $P$ 且垂直平面 $E$ 的直線 $L$（方向向量 $= \vec{n}$）。
> 2. $L$ 與 $E$ 的交點，即為正射影點 $H$。

<svg viewBox="0 0 460 170" xmlns="http://www.w3.org/2000/svg" style="max-width: 460px; height: auto; display: block; margin: 12px auto;">
  <!-- Left: Line-plane angle -->
  <g transform="translate(10, 10)">
    <polygon points="15,120 165,120 205,72 55,72" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <!-- Normal vector n -->
    <line x1="125" y1="100" x2="125" y2="25" stroke="currentColor" stroke-width="1.8"/>
    <polyline points="120,33 125,24 130,33" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <polyline points="125,90 135,90 135,100" fill="none" stroke="currentColor" stroke-width="1.3"/>
    <text x="132" y="38" fill="currentColor" font-size="14" font-style="italic">n⃗</text>
    <!-- Line L -->
    <line x1="65" y1="110" x2="165" y2="28" stroke="currentColor" stroke-width="1.8"/>
    <line x1="65" y1="110" x2="145" y2="100" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/>
    <text x="168" y="32" fill="currentColor" font-size="14" font-style="italic">L</text>
    <text x="95" y="102" fill="currentColor" font-size="13" font-style="italic">θ</text>
    <text x="58" y="148" fill="currentColor" font-size="13">線面夾角 θ</text>
  </g>
  <!-- Right: Orthogonal projection P -> H -->
  <g transform="translate(245, 10)">
    <polygon points="15,125 165,125 200,82 50,82" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <text x="178" y="118" fill="currentColor" font-size="14" font-style="italic">E</text>
    <!-- Line L through P and H -->
    <line x1="105" y1="15" x2="105" y2="105" stroke="currentColor" stroke-width="1.8"/>
    <line x1="105" y1="105" x2="105" y2="142" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <polyline points="105,95 115,95 115,105" fill="none" stroke="currentColor" stroke-width="1.3"/>
    <circle cx="105" cy="40" r="3" fill="currentColor"/>
    <circle cx="105" cy="105" r="3" fill="currentColor"/>
    <text x="114" y="44" fill="currentColor" font-size="14" font-style="italic">P</text>
    <text x="86" y="110" fill="currentColor" font-size="14" font-style="italic">H</text>
    <text x="112" y="22" fill="currentColor" font-size="14" font-style="italic">L</text>
    <text x="48" y="152" fill="currentColor" font-size="13">正射影點 H 求法</text>
  </g>
</svg>

===

---
id: N-044
noteNumber: 44
title: '空間向量的外積與平行六面體體積'
chapter: 空間向量
keywords: [外積, 平行四邊形面積, 平行六面體體積, 四面體體積, 三重積]
hasDiagram: true
---

## 44. 空間向量的外積

在空間中兩向量 $\vec{a} = (a_1, a_2, a_3)$、$\vec{b} = (b_1, b_2, b_3)$ 的外積為

$$\vec{a} \times \vec{b} = \left(\begin{vmatrix} a_2 & a_3 \\ b_2 & b_3 \end{vmatrix}, \begin{vmatrix} a_3 & a_1 \\ b_3 & b_1 \end{vmatrix}, \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix}\right) = -\vec{b} \times \vec{a}$$

（亦即不可以交換）

- **外積的長度**：$|\vec{a} \times \vec{b}| = |\vec{a}||\vec{b}|\sin\theta$，表示 $\vec{a}, \vec{b}$ 所圍的**平行四邊形面積**。
- 若 $\vec{a} \times \vec{b} = \vec{0}$，則可能為：(1) $\vec{a}$ 或 $\vec{b}$ 有一為 $\vec{0}$；(2) $\vec{a} \parallel \vec{b}$。
- **平行六面體體積**：令 $\vec{c} = (c_1, c_2, c_3)$ 與 $\vec{a}, \vec{b}$ 均不相互平行，則
  $$|(\vec{a} \times \vec{b}) \cdot \vec{c}| = \left|\begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix}\right|$$
  表示三向量 $\vec{a}, \vec{b}, \vec{c}$ 所張的平行六面體體積（沒有絕對值時，得留意 $\vec{a}, \vec{b}$ 及 $\vec{c}$ 的順序）。
  1. 若為**四面體體積**則須除以 $6$。
  2. 若要使得平行六面體體積最大，則將 $\vec{a}, \vec{b}, \vec{c}$ 做成長方體時，會有最大的體積為 $|\vec{a}| \times |\vec{b}| \times |\vec{c}|$（**常考觀念**）。
- 當 $|\vec{a} \times \vec{b}|$ 愈大時，則 $|\vec{a} \cdot \vec{b}|$ 愈小。

<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" style="max-width: 240px; height: auto; display: block; margin: 12px auto;">
  <polygon points="35,100 175,100 205,28 65,28" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.6"/>
  <!-- Vector a -->
  <line x1="35" y1="100" x2="65" y2="28" stroke="currentColor" stroke-width="2"/>
  <polyline points="56,36 65,28 66,40" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <!-- Vector b -->
  <line x1="35" y1="100" x2="175" y2="100" stroke="currentColor" stroke-width="2"/>
  <polyline points="166,95 176,100 166,105" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <!-- Angle arc -->
  <path d="M 60,100 A 25,25 0 0 0 45,77" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <text x="64" y="88" fill="currentColor" font-size="14" font-style="italic">θ</text>
  <text x="34" y="58" fill="currentColor" font-size="15" font-style="italic">a⃗</text>
  <text x="102" y="120" fill="currentColor" font-size="15" font-style="italic">b⃗</text>
</svg>

===

---
id: N-045
noteNumber: 45
title: '長方形沿對角線對摺成直二面角之頂點距離公式'
chapter: 空間向量
keywords: [長方形對摺, 直二面角, 頂點距離]
hasDiagram: false
---

## 45. 長方形沿對角線對摺之距離公式

設長方形 $ABCD$ 中，$\overline{AB} = a$、$\overline{AD} = b$，將對角線 $\overline{BD}$ 對摺，使得 $\triangle ABD$ 與 $\triangle CBD$ 垂直，則 $A, C$ 兩點的距離為

$$\overline{AC} = \sqrt{\frac{a^4 + b^4}{a^2 + b^2}}$$

===

---
id: N-046
noteNumber: 46
title: '兩歪斜線距離的簡易求法'
chapter: 空間中的平面與直線
keywords: [歪斜線距離, 公垂線, 平行平面]
hasDiagram: true
---

## 46. 兩歪斜線 $L_1, L_2$ 的距離的簡易求法

1. 先求包含 $L_1$ 且平行 $L_2$ 的平面方程式 $E$（$\because \vec{n} \perp L_1$ 且 $\vec{n} \perp L_2$）。
2. $d(L_1, L_2) = d(L_2 \text{ 上的定點}, E)$。

<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg" style="max-width: 280px; height: auto; display: block; margin: 12px auto;">
  <!-- Line L1 -->
  <line x1="40" y1="30" x2="230" y2="24" stroke="currentColor" stroke-width="1.8"/>
  <polyline points="49,25 39,30 49,35" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="221,19 231,24 221,29" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="238" y="30" fill="currentColor" font-size="14" font-style="italic">L₁</text>
  <!-- Line L2 -->
  <line x1="35" y1="68" x2="235" y2="100" stroke="currentColor" stroke-width="1.8"/>
  <polyline points="45,65 34,68 43,74" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="225,94 236,100 224,104" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="242" y="105" fill="currentColor" font-size="14" font-style="italic">L₂</text>
  <!-- Common perpendicular -->
  <line x1="130" y1="27" x2="130" y2="83" stroke="currentColor" stroke-width="1.8"/>
  <polyline points="130,37 140,37 140,27" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <polyline points="130,73 140,74 140,84" fill="none" stroke="currentColor" stroke-width="1.3"/>
</svg>

===

---
id: N-047
noteNumber: 47
title: '二元一次聯立方程組與克拉瑪公式'
chapter: 平面向量
keywords: [二元一次聯立方程組, 克拉瑪公式, 行列式, 唯一解, 無限組解, 無解]
hasDiagram: false
---

## 47. 二元一次聯立方程組

$$\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}$$

令 $\Delta = \begin{vmatrix} a_1 & b_1 \\ a_2 & b_2 \end{vmatrix}$，$\Delta_x = \begin{vmatrix} c_1 & b_1 \\ c_2 & b_2 \end{vmatrix}$，$\Delta_y = \begin{vmatrix} a_1 & c_1 \\ a_2 & c_2 \end{vmatrix}$，則：

1. **有唯一解**（與第 2 項合稱「都是有解」）：$\dfrac{a_1}{a_2} \neq \dfrac{b_1}{b_2}$ 或 $\Delta \neq 0$（亦即斜率不相等），其解為 $\left(\dfrac{\Delta_x}{\Delta}, \dfrac{\Delta_y}{\Delta}\right)$（兩直線相交於一點）。
   - 使用克拉瑪公式解聯立方程組時，務必**常數項與 $x, y$ 在不同邊**。
   - 若將原方程組的係數改變要再求新方程組的解 $x, y$ 時，則只要變動其給定的係數，但得要先將原解 $x, y$ 代入解題即可，切勿用克拉瑪公式——顯然也是考純文字型聯立方程組。
2. **有無限組解**（與第 1 項合稱「都是有解」）：$\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$ 或 $\Delta = \Delta_x = \Delta_y = 0$（兩直線重合）。
3. **無解**：$\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} \neq \dfrac{c_1}{c_2}$ 或 $\Delta = 0$，但 $\Delta_x, \Delta_y$ 至少有一不為零（兩直線平行）。

- 方程組有解，則可能 $\Delta \neq 0$（有一組解）或 $\Delta = 0$（有無限組解）。
- $\Delta = 0$，則方程組可能有無限組解，也可能無解，故務必檢驗之。
- 方程組除了一組解 $(x_0, y_0)$ 還有其餘的解，則表示一定有無限組解，則 $\Delta = 0$。

===

---
id: N-048
noteNumber: 48
title: '行列式法則與矩陣運算對照'
chapter: 平面向量
keywords: [行列式法則, 係數提出, 列運算, 矩陣加法, 純量乘法]
hasDiagram: false
---

## 48. 行列式法則

1. 任二列（或行）的對應元素成比例，則其行列式值為零。
2. 任二列（或行）的對應元素互換，則其行列式值異號。
3. 任一列（或行）的諸元素有公因數（或式），則迅速提出。
   - **純量乘法對照**：
     $$k \times \begin{vmatrix} a & b \\ c & d \end{vmatrix} = \begin{vmatrix} ka & kb \\ c & d \end{vmatrix} = \begin{vmatrix} a & kb \\ c & kd \end{vmatrix} \quad \text{（自私自利的）}$$
     $$\text{矩陣：} k \times \begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{bmatrix} ka & kb \\ kc & kd \end{bmatrix} \quad \text{（博愛的）}$$
4. **行列式的加（減）法**：
   $$\begin{vmatrix} a_1 \pm a_2 & b_1 \pm b_2 \\ c & d \end{vmatrix} = \begin{vmatrix} a_1 & b_1 \\ c & d \end{vmatrix} \pm \begin{vmatrix} a_2 & b_2 \\ c & d \end{vmatrix} \quad \text{（減法亦然）}$$
   - 對照矩陣：
     $$\begin{bmatrix} a_1 & b_1 \\ c_1 & d_1 \end{bmatrix} \pm \begin{bmatrix} a_2 & b_2 \\ c_2 & d_2 \end{bmatrix} = \begin{bmatrix} a_1 \pm a_2 & b_1 \pm b_2 \\ c_1 \pm c_2 & d_1 \pm d_2 \end{bmatrix}$$
5. 任一列（或行）的諸元素乘以一數 $k$ 加入另一列（或行）的對應元素，則其行列式值不變（因只考二階行列式，真忘了法則，則硬性乘開求之）。

===

---
id: N-049
noteNumber: 49
title: '雜級數求和與由前 n 項和求一般項'
chapter: 數列與級數
keywords: [雜級數求和, Sigma公式, 分項對消, 前n項和, 一般項]
hasDiagram: false
---

## 49. 雜級數求和（步驟：分久必合，合久必分）—— 通常主項即是一般項

1. **基本性質**：
   $$\sum_{k=1}^{n} c = n \times c, \quad \sum_{k=1}^{n} c a_k = c \sum_{k=1}^{n} a_k, \quad \sum_{k=1}^{n} (a_k \pm b_k) = \sum_{k=1}^{n} a_k \pm \sum_{k=1}^{n} b_k$$
2. **自然數冪次和公式**：
   $$\sum_{k=1}^{n} k = \frac{1}{2}n(n+1), \quad \sum_{k=1}^{n} k^2 = \frac{1}{6}n(n+1)(2n+1), \quad \sum_{k=1}^{n} k^3 = \left[\frac{1}{2}n(n+1)\right]^2$$
3. **整式型求和 —— 通分提公因式**：
   - $1 \times 2 + 2 \times 3 + 3 \times 4 + \dots + n(n+1) = \displaystyle\sum_{k=1}^{n} k(k+1) = \frac{1}{3}n(n+1)(n+2)$
   - $1 + (1+2) + (1+2+3) + \dots + (1+2+3+\dots+n) = \displaystyle\sum_{k=1}^{n} (1+2+3+\dots+k)$
     $= 1 \times n + 2 \times (n-1) + 3 \times (n-2) + \dots + (n-1) \times 2 + n \times 1 = \displaystyle\sum_{k=1}^{n} k(n-k+1)$
     $= \displaystyle\sum_{m=1}^{n} \sum_{k=1}^{m} k = \frac{1}{6}n(n+1)(n+2)$
4. **分式型求和 —— 分裂成兩項的差再對消，但須留意倍數**：
   - $1 + \dfrac{1}{1+2} + \dfrac{1}{1+2+3} + \dots + \dfrac{1}{1+2+3+\dots+n} = \displaystyle\sum_{k=1}^{n} \frac{1}{1+2+3+\dots+k} = \sum_{k=1}^{n} 2\left(\frac{1}{k} - \frac{1}{k+1}\right) = 2\left(1 - \frac{1}{n+1}\right)$
   - $\dfrac{3}{1^2} + \dfrac{5}{1^2+2^2} + \dfrac{7}{1^2+2^2+3^2} + \dots + \dfrac{2n+1}{1^2+2^2+3^2+\dots+n^2} = \displaystyle\sum_{k=1}^{n} \frac{2k+1}{1^2+2^2+3^2+\dots+k^2} = 6\left(1 - \frac{1}{n+1}\right)$
5. **前 $n$ 項的和 $S_n = a_1 + a_2 + a_3 + \dots + a_n$ 求一般項 $a_n$**：
   - **(i)** $a_1 = S_1$
   - **(ii)** $a_n = S_n - S_{n-1}$
   - ※ 特別須留意**首項 $a_1$ 是否為畸零喔？**

===

---
id: N-050
noteNumber: 50
title: '二階方陣的運算性質、旋轉矩陣與反矩陣'
chapter: 矩陣
keywords: [二階方陣, 旋轉矩陣, 凱萊漢米頓定理, 反矩陣, 對角矩陣, 轉置矩陣, 相似矩陣]
hasDiagram: false
---

## 50. 二階方陣的運算性質與反矩陣

設 $A, B, C$ 皆為 $2 \times 2$ 方陣，令 $I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$，且 $O_2 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$，則：

1. **$AB \neq BA$（一般不具交換律）** —— $\det(A \times B) = (\det A) \cdot (\det B)$（須 $A, B$ 為方陣才成立，否則錯誤）。
   - $A \times A^{-1} = A^{-1} \times A = I_2$，$A^3 = A^2 \times A = A \times A^2$（均可交換）。
   - **旋轉矩陣**：$A_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$ 或 $\begin{pmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{pmatrix}$，則 $A_\theta \times A_\phi = A_\phi \times A_\theta = A_{\theta+\phi}$（可交換），得
     $$(A_\theta)^n = A_{n\theta} = \begin{pmatrix} \cos(n\theta) & -\sin(n\theta) \\ \sin(n\theta) & \cos(n\theta) \end{pmatrix}$$
     > **※ 叮嚀**：題目在求 $A^n$ 時，先判別 $A$ 是否為旋轉矩陣，若不是再判別它的**規則性**或**循環性**。
   - 若滿足 $(A \pm B)^2 = A^2 \pm 2AB + B^2$ 或 $(A+B)(A-B) = A^2 - B^2$，則表示 $AB = BA$，亦即適合交換性。
     - 一般而言：$(A+B)^2 = A^2 + AB + BA + B^2$，$(A+B)(A-B) = A^2 + BA - AB - B^2$。
2. **結合律**：$(AB)C = A(BC)$。
3. 若 $AB = AC$，則 $B = C$ —— **錯誤**；但 $\det A \neq 0$，亦即 $A^{-1}$ 存在，則成立。
4. 若 $AB = O_2$，則 $A = O_2$ 或 $B = O_2$ —— **錯誤**，例如 $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$。
5. 若 $\det A \neq 0$，且 $AX = B$，則 $X = A^{-1}B$，不可寫成 $X = BA^{-1}$。
6. 滿足 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ 使得 $A^2 + x \cdot A + y \cdot I_2 = O_2$，則實數 $x = -(a+d)$ 且 $y = \det A$（**視為公式，因常考**）。
7. **反矩陣**：設 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ 滿足 $\det A \neq 0$ —— 有乘法反元素或可逆矩陣的條件，則
   $$A^{-1} = \frac{1}{\det A}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} \quad \text{（務必除以行列式值）}$$
   - $\det(A^{-1}) = \dfrac{1}{\det A}$ —— $A$ 是方陣且 $\det A \neq 0$ 才會有反矩陣。
   - $(A \times B)^{-1} = B^{-1}A^{-1}$（選項：$(AB)^{-1} = B^{-1}A^{-1}$ —— 錯誤，因 $A, B$ 可能非方陣）。
   - **反矩陣的原始求法**：矩陣 $\begin{pmatrix} a & b & 1 & 0 \\ c & d & 0 & 1 \end{pmatrix}$ 經過若干次列運算後得 $\begin{pmatrix} 1 & 0 & p & q \\ 0 & 1 & r & s \end{pmatrix}$，則 $\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} p & q \\ r & s \end{pmatrix} = I_2$ —— 互為反元素。
   - **解聯立方程組**：$\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}$，亦即 $\begin{pmatrix} a_1 & b_1 \\ a_2 & b_2 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} c_1 \\ c_2 \end{pmatrix}$，則 $\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} a_1 & b_1 \\ a_2 & b_2 \end{pmatrix}^{-1}\begin{pmatrix} c_1 \\ c_2 \end{pmatrix}$。
   - **※ 常考題**：$\begin{cases} a_{n+1} = p a_n + q \cdot b_n \\ b_{n+1} = r \cdot a_n + s \cdot b_n \end{cases}$，亦即 $\begin{pmatrix} a_{n+1} \\ b_{n+1} \end{pmatrix} = \begin{pmatrix} p & q \\ r & s \end{pmatrix}\begin{pmatrix} a_n \\ b_n \end{pmatrix}$ —— 可能在無窮極限出題目。
   - **對角線矩陣**：$A = \begin{pmatrix} a & 0 \\ 0 & b \end{pmatrix}$，則 $A^n = \begin{pmatrix} a^n & 0 \\ 0 & b^n \end{pmatrix}$。
   - **※ 相似對角化**：設 $\det P \neq 0$，且 $B = P A P^{-1}$，則 $B^n = P A^n P^{-1}$。
   - **※ 轉置矩陣 $A^t$** —— 行與列元素互換，則 $(AB)^t = B^t A^t$。
8. 設 $A_{2 \times 2}$，則 $\det(k \cdot A) = k^2 \cdot (\det A)$。

===

---
id: N-051
noteNumber: 51
title: '轉移矩陣與穩定狀態'
chapter: 矩陣
keywords: [轉移矩陣, 機率矩陣, 推移公式, 穩定狀態, 馬可夫鏈]
hasDiagram: true
---

## 51. 轉移矩陣

轉移矩陣 $A = \begin{pmatrix} p_{11} & p_{12} \\ p_{21} & p_{22} \end{pmatrix}$ —— 為機率矩陣，滿足：

1. $0 \le p_{ij} \le 1$ —— 亦即每一元素均為正的純小數或零或 $1$。
2. $p_{11} + p_{21} = 1$，且 $p_{12} + p_{22} = 1$ —— 亦即**每行的元素總和均為 $1$**。

- 若 $A$ 為轉移矩陣，則可設 $A = \begin{pmatrix} a & b \\ 1-a & 1-b \end{pmatrix}$。
- 若 $A, B$ 皆為轉移矩陣，則 $A \times B$、$A^n$、$A^n \times B^m$ 及 $\dfrac{1}{m+n}(m \cdot A + n \cdot B)$ 亦皆為轉移矩陣（其中 $m, n \ge 0$ 且 $m+n > 0$）。
  - （選項：若 $A \times B$ 為轉移矩陣，則 $A$ 與 $B$ 皆為轉移矩陣 —— **錯誤**。）
- **推移公式**：$P^{(n+1)} = A \times P^{(n)}$，當成**穩定狀態**時，滿足 $AX = X$，其中 $X = \begin{pmatrix} a \\ 1-a \end{pmatrix}$。

> **※ 要會分別兩種操作模型**：(1) 同時互換為一局（或回）；(2) 先由 $A$ 取放至 $B$，然後再由 $B$ 放回至 $A$ 為一局（或回）。

<svg viewBox="0 0 460 120" xmlns="http://www.w3.org/2000/svg" style="max-width: 460px; height: auto; display: block; margin: 12px auto;">
  <!-- Model (1): Simultaneous swap -->
  <g transform="translate(10, 10)">
    <text x="5" y="25" fill="currentColor" font-size="14">(1)</text>
    <!-- Container A -->
    <polyline points="35,45 35,78 72,78 72,45" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <text x="48" y="68" fill="currentColor" font-size="15" font-style="italic">A</text>
    <!-- Container B -->
    <polyline points="102,45 102,78 139,78 139,45" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <text x="115" y="68" fill="currentColor" font-size="15" font-style="italic">B</text>
    <!-- Double curved arrow -->
    <path d="M 55,40 Q 87,12 119,40" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <polyline points="54,32 54,41 63,39" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <polyline points="111,39 120,41 120,32" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="73" y="22" fill="currentColor" font-size="13">互換</text>
    <text x="54" y="102" fill="currentColor" font-size="13">一局（或回）</text>
  </g>
  <!-- Model (2): Sequential take-put then return -->
  <g transform="translate(185, 10)">
    <text x="0" y="25" fill="currentColor" font-size="14">(2)</text>
    <!-- First pair A -> B -->
    <polyline points="28,45 28,78 60,78 60,45" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <text x="39" y="68" fill="currentColor" font-size="15" font-style="italic">A</text>
    <polyline points="78,45 78,78 110,78 110,45" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <text x="89" y="68" fill="currentColor" font-size="15" font-style="italic">B</text>
    <path d="M 45,40 Q 69,16 93,40" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <polyline points="85,39 94,41 93,32" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="55" y="22" fill="currentColor" font-size="12">取放</text>
    <!-- Connector text -->
    <text x="118" y="66" fill="currentColor" font-size="13">然後再</text>
    <!-- Second pair B -> A -->
    <polyline points="168,45 168,78 200,78 200,45" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <text x="179" y="68" fill="currentColor" font-size="15" font-style="italic">B</text>
    <polyline points="218,45 218,78 250,78 250,45" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <text x="229" y="68" fill="currentColor" font-size="15" font-style="italic">A</text>
    <path d="M 185,40 Q 209,16 233,40" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <polyline points="225,39 234,41 233,32" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="195" y="22" fill="currentColor" font-size="12">放回</text>
    <!-- Bottom label -->
    <text x="108" y="102" fill="currentColor" font-size="13">一局（或回）</text>
  </g>
</svg>

===

---
id: N-052
noteNumber: 52
title: '弧度、扇形弧長與面積公式'
chapter: 三角函數
keywords: [弧度, 扇形弧長, 扇形面積, 時鐘問題, 圓錐展開圖]
hasDiagram: false
---

## 52. 扇形弧長與面積

設扇形的半徑為 $r$，圓心角為 $\theta$（以弧度表示，$1\text{ 弧度} \approx 57^\circ$），則：

1. **弧長**：$S = r\theta$
2. **扇形面積**：$A = \dfrac{1}{2}r^2\theta = \dfrac{1}{2}rS$（周長 $= r\theta + 2r$）

- 得留意**時鐘的時針與分針**之重合、成直角或成一直線問題。
- **圓錐體的表面積**剪開後成扇形問題（留意圓心角、底高及側高）。

===

---
id: N-053
noteNumber: 53
title: '多項式的泰勒展開式與二重根判定'
chapter: 多項式函數
keywords: [泰勒展開式, 餘式定理, 二重根, 微分]
hasDiagram: false
---

## 53. 泰勒展開式

設多項式

$$f(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0 = A_n (x-c)^n + A_{n-1} (x-c)^{n-1} + \dots + A_2 (x-c)^2 + A_1 (x-c) + A_0$$

則 $(x-c)^k$ 項的係數為

$$A_k = \frac{f^{(k)}(c)}{k!}$$

1. $f(x)$ 除以 $(x-c)^2$ 的餘式為 $f'(c)(x-c) + f(c)$（莫用二項式定理解題）。
2. $(x-c)^2 \mid f(x)$，亦即 $(x-c)^2$ 為 $f(x)$ 的因式（或 $c$ 為 $f(x) = 0$ 的二重根），則 $f'(c) = f(c) = 0$。

> **叮嚀**：除非 $\deg f(x)$ 很大（高次）才用，否則應該以比較係數解題，不可使用二項式定理。

===

---
id: N-054
noteNumber: 54
title: '二項式定理微分求和公式'
chapter: 排列組合
keywords: [二項式定理, 微分求和, 組合數級數]
hasDiagram: false
---

## 54. 二項式定理微分求和

$$(1+x)^n = 1 + C_1^n x + C_2^n x^2 + C_3^n x^3 + \dots + C_n^n x^n$$

兩邊微分得

$$n(1+x)^{n-1} = C_1^n + 2 \cdot C_2^n x + 3 \cdot C_3^n x^2 + \dots + n \cdot C_n^n x^{n-1}$$

令 $x = 1$，得

$$C_1^n + 2 \cdot C_2^n + 3 \cdot C_3^n + \dots + n \cdot C_n^n = \sum_{k=1}^{n} k \cdot C_k^n = n \cdot 2^{n-1}$$

===

---
id: N-055
noteNumber: 55
title: '孟氏定理與西瓦定理'
chapter: 平面向量
keywords: [孟氏定理, 西瓦定理, 內圈比, 外圈比, 共點]
hasDiagram: true
---

## 55. 在 $\triangle ABC$ 中（孟氏定理與西瓦定理）

- **孟氏定理（求內圈比）**：
  $$\frac{\overline{AF}}{\overline{FB}} \times \frac{\overline{BD}}{\overline{DC}} \times \frac{\overline{CE}}{\overline{EA}} = 1 \quad \left(\frac{\text{頂點連分點}}{\text{分點連頂點}}\right)$$
- **西瓦定理（求外圈比，$\overline{AD}, \overline{BE}, \overline{CF}$ 須共點）**：
  $$\frac{\overline{AF}}{\overline{FB}} \times \frac{\overline{BD}}{\overline{DC}} \times \frac{\overline{CE}}{\overline{EA}} = 1 \quad \left(\frac{\text{頂點連分點}}{\text{分點連頂點}}\right)$$

<svg viewBox="0 0 480 190" xmlns="http://www.w3.org/2000/svg" style="max-width: 480px; height: auto; display: block; margin: 12px auto;">
  <!-- Menelaus Theorem (Left) -->
  <g transform="translate(10, 10)">
    <!-- Triangle ABC -->
    <polygon points="65,25 22,140 132,140" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <!-- Extended base BC to D -->
    <line x1="132" y1="140" x2="215" y2="140" stroke="currentColor" stroke-width="1.6"/>
    <!-- Transversal line F-E-D -->
    <line x1="28" y1="55" x2="205" y2="148" stroke="currentColor" stroke-width="1.6"/>
    <!-- Labels -->
    <text x="61" y="18" fill="currentColor" font-size="14" font-style="italic">A</text>
    <text x="10" y="154" fill="currentColor" font-size="14" font-style="italic">B</text>
    <text x="126" y="156" fill="currentColor" font-size="14" font-style="italic">C</text>
    <text x="184" y="156" fill="currentColor" font-size="14" font-style="italic">D</text>
    <text x="115" y="92" fill="currentColor" font-size="14" font-style="italic">E</text>
    <text x="34" y="78" fill="currentColor" font-size="14" font-style="italic">F</text>
    <text x="58" y="176" fill="currentColor" font-size="13">孟氏定理（求內圈比）</text>
  </g>
  <!-- Ceva Theorem (Right) -->
  <g transform="translate(260, 10)">
    <!-- Triangle ABC -->
    <polygon points="105,22 25,142 185,142" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <!-- Concurrent cevians AD, BE, CF meeting at (105, 98) -->
    <line x1="105" y1="22" x2="105" y2="142" stroke="currentColor" stroke-width="1.4"/>
    <line x1="25" y1="142" x2="148" y2="87" stroke="currentColor" stroke-width="1.4"/>
    <line x1="185" y1="142" x2="62" y2="87" stroke="currentColor" stroke-width="1.4"/>
    <!-- Labels -->
    <text x="100" y="16" fill="currentColor" font-size="14" font-style="italic">A</text>
    <text x="12" y="154" fill="currentColor" font-size="14" font-style="italic">B</text>
    <text x="188" y="154" fill="currentColor" font-size="14" font-style="italic">C</text>
    <text x="100" y="158" fill="currentColor" font-size="14" font-style="italic">D</text>
    <text x="155" y="90" fill="currentColor" font-size="14" font-style="italic">E</text>
    <text x="46" y="90" fill="currentColor" font-size="14" font-style="italic">F</text>
    <text x="42" y="176" fill="currentColor" font-size="13">西瓦定理（求外圈比）</text>
  </g>
</svg>

===

---
id: N-056
noteNumber: 56
title: '正、餘弦函數的疊合（輔助角公式）'
chapter: 三角函數
keywords: [正餘弦疊合, 輔助角公式, 極值, 振幅, 週期, 圖形平移伸縮]
hasDiagram: true
---

## 56. 正、餘弦的疊合 —— 輔助角公式

函數

$$y = f(x) = a\cos x + b\sin x + c = \sqrt{a^2 + b^2}\cos(x - \theta) + c$$

1. 除非題目被限制為正弦，否則均化為餘弦，且**輔助角 $\theta$ 必為銳角**。
2. 若 $x \in \mathbb{R}$（或 $0 \le x \le 2\pi$），則
   $$-\sqrt{a^2 + b^2} + c \le a\cos x + b\sin x + c \le \sqrt{a^2 + b^2} + c$$
   但若 $x$ 被限制範圍，則 $y = f(x)$ 的極值會改變，且角度 $x$ 也會改變。
3. 留心它的**振幅**、**週期**，且要會畫正弦函數、餘弦函數及正切函數的圖形（包括圖形的平移及伸縮〔改變週期及振幅〕）。

<svg viewBox="0 0 460 155" xmlns="http://www.w3.org/2000/svg" style="max-width: 460px; height: auto; display: block; margin: 12px auto;">
  <!-- Right triangle for auxiliary angle theta -->
  <g transform="translate(15, 18)">
    <polygon points="25,105 125,105 25,20" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <polyline points="25,93 37,93 37,105" fill="none" stroke="currentColor" stroke-width="1.3"/>
    <path d="M 103,105 A 22,22 0 0 1 108,91" fill="none" stroke="currentColor" stroke-width="1.3"/>
    <text x="86" y="99" fill="currentColor" font-size="14" font-style="italic">θ</text>
    <text x="66" y="124" fill="currentColor" font-size="13">|a|</text>
    <text x="4" y="68" fill="currentColor" font-size="13">|b|</text>
    <text x="76" y="54" fill="currentColor" font-size="13">√(a²+b²)</text>
  </g>
  <!-- y = sin x quadrant variation -->
  <g transform="translate(175, 18)">
    <text x="26" y="12" fill="currentColor" font-size="13" font-style="italic">y = sin x</text>
    <line x1="15" y1="70" x2="105" y2="70" stroke="currentColor" stroke-width="1.5"/>
    <line x1="60" y1="25" x2="60" y2="115" stroke="currentColor" stroke-width="1.5"/>
    <text x="56" y="21" fill="currentColor" font-size="12">1</text>
    <text x="109" y="74" fill="currentColor" font-size="12">0</text>
    <text x="51" y="128" fill="currentColor" font-size="12">-1</text>
    <text x="3" y="74" fill="currentColor" font-size="12">0</text>
    <!-- Quadrant arrows -->
    <text x="74" y="52" fill="currentColor" font-size="15">↖</text>
    <text x="32" y="52" fill="currentColor" font-size="15">↙</text>
    <text x="32" y="96" fill="currentColor" font-size="15">↘</text>
    <text x="74" y="96" fill="currentColor" font-size="15">↗</text>
  </g>
  <!-- y = cos x quadrant variation -->
  <g transform="translate(320, 18)">
    <text x="26" y="12" fill="currentColor" font-size="13" font-style="italic">y = cos x</text>
    <line x1="15" y1="70" x2="105" y2="70" stroke="currentColor" stroke-width="1.5"/>
    <line x1="60" y1="25" x2="60" y2="115" stroke="currentColor" stroke-width="1.5"/>
    <text x="56" y="21" fill="currentColor" font-size="12">0</text>
    <text x="109" y="74" fill="currentColor" font-size="12">1</text>
    <text x="56" y="128" fill="currentColor" font-size="12">0</text>
    <text x="-2" y="74" fill="currentColor" font-size="12">-1</text>
    <!-- Quadrant arrows -->
    <text x="74" y="52" fill="currentColor" font-size="15">↖</text>
    <text x="32" y="52" fill="currentColor" font-size="15">↙</text>
    <text x="32" y="96" fill="currentColor" font-size="15">↘</text>
    <text x="74" y="96" fill="currentColor" font-size="15">↗</text>
  </g>
</svg>
