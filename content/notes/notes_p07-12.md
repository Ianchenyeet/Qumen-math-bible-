---
id: N-029-cont
noteNumber: 29
title: '圓的切線、反射對稱與切割線性質（續）'
chapter: 直線與圓
keywords: [圓的切線, 切線斜率公式, 光的反射, 對稱點, 鏡射矩陣, 切線段長, 切割線定理, 直徑圓, 極線]
hasDiagram: true
---

## 29. 圓的切線、反射對稱與切割線性質（續）

### (3) 給定切線斜率求圓的切線方程式

給定圓 $C: (x - h)^2 + (y - k)^2 = r^2$ 的切線斜率 $m$，則其切線方程式為（常考公式）：

$$y - k = m(x - h) \pm r\sqrt{m^2 + 1}$$

- **→** 點 $P(x_0, y_0)$ 在圓的外部作切線，由上述公式求之（代點 $P$ 時務必留心）。因為有兩條切線，若只求出一個斜率 $m$，則另一條必為過點 $P$ 的**鉛直線**（$x = x_0$）。
- **→ 常考題（光的反射與圓相切）：**

<svg viewBox="0 0 640 245" xmlns="http://www.w3.org/2000/svg" style="max-width:640px;width:100%;height:auto;display:block;margin:12px auto;">
  <defs>
    <marker id="arr29" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left diagram: circle intersects x-axis, lower tangent blocked -->
  <g stroke="currentColor" fill="none" stroke-width="1.5">
    <!-- x-axis (mirror) -->
    <line x1="20" y1="135" x2="290" y2="135" marker-end="url(#arr29)"/>
    <!-- vertical line P to P' -->
    <line x1="65" y1="45" x2="65" y2="215"/>
    <!-- right angle mark -->
    <polyline points="65,125 75,125 75,135" stroke-width="1.2"/>
    <!-- equal tick marks -->
    <line x1="60" y1="98" x2="70" y2="98" stroke-width="1.2"/>
    <line x1="60" y1="103" x2="70" y2="103" stroke-width="1.2"/>
    <line x1="60" y1="167" x2="70" y2="167" stroke-width="1.2"/>
    <line x1="60" y1="172" x2="70" y2="172" stroke-width="1.2"/>
    <!-- circle (partially below x-axis) -->
    <circle cx="182" cy="116" r="44"/>
    <!-- incident ray from light through P(65,65) to reflection point R1(114.6,135) -->
    <line x1="40.2" y1="30.0" x2="114.6" y2="135" marker-end="url(#arr29)"/>
    <!-- reflected ray exact tangent to circle at T1(146.1,90.6) -->
    <line x1="114.6" y1="135" x2="189.3" y2="29.6" marker-end="url(#arr29)"/>
    <!-- virtual line from P'(65,205) to reflection point R1 -->
    <line x1="65" y1="205" x2="114.6" y2="135" stroke-dasharray="4 3"/>
    <!-- blocked lower exact tangent from P' through (196.9,157.4) -->
    <line x1="65" y1="205" x2="262.5" y2="133.7" stroke-dasharray="3 3" opacity="0.6"/>
  </g>
  <!-- points and labels left -->
  <g fill="currentColor" font-size="13" font-family="sans-serif">
    <circle cx="65" cy="65" r="3"/>
    <circle cx="65" cy="205" r="3"/>
    <circle cx="114.6" cy="135" r="3.5"/>
    <text x="33" y="24">光</text>
    <text x="48" y="68">P</text>
    <text x="44" y="212">P'</text>
    <text x="84" y="78" font-size="12">入射</text>
    <text x="194" y="30" font-size="12">反射</text>
    <text x="96" y="154" font-size="12">反射點</text>
    <text x="272" y="126" font-size="12">x 軸</text>
    <text x="258" y="155" font-size="12">鏡面</text>
    <text x="146" y="204" font-size="11" opacity="0.85">被擋住，須刪除</text>
  </g>
  <line x1="176" y1="190" x2="191" y2="165" stroke="currentColor" stroke-width="1" opacity="0.7" marker-end="url(#arr29)"/>

  <!-- Right diagram: circle fully above x-axis, two exact tangents from P' -->
  <g stroke="currentColor" fill="none" stroke-width="1.5">
    <!-- x-axis (mirror) -->
    <line x1="335" y1="135" x2="620" y2="135" marker-end="url(#arr29)"/>
    <!-- vertical line P to P' -->
    <line x1="378" y1="45" x2="378" y2="215"/>
    <!-- right angle mark -->
    <polyline points="378,125 388,125 388,135" stroke-width="1.2"/>
    <!-- equal tick marks -->
    <line x1="373" y1="98" x2="383" y2="98" stroke-width="1.2"/>
    <line x1="373" y1="103" x2="383" y2="103" stroke-width="1.2"/>
    <line x1="373" y1="167" x2="383" y2="167" stroke-width="1.2"/>
    <line x1="373" y1="172" x2="383" y2="172" stroke-width="1.2"/>
    <!-- circle above x-axis -->
    <circle cx="508" cy="76" r="38"/>
    <!-- ray 1: through P(378,65) to (423.9,135) then exact tangent at (476.2,55.2) -->
    <line x1="355.1" y1="30.0" x2="423.9" y2="135" marker-end="url(#arr29)"/>
    <line x1="423.9" y1="135" x2="498.6" y2="21.0" marker-end="url(#arr29)"/>
    <line x1="378" y1="205" x2="423.9" y2="135" stroke-dasharray="4 3"/>
    <!-- ray 2: P(378,65) to (486.6,135) then exact tangent at (528.6,108.0) -->
    <line x1="378" y1="65" x2="486.6" y2="135" marker-end="url(#arr29)"/>
    <line x1="486.6" y1="135" x2="600.7" y2="61.4" marker-end="url(#arr29)"/>
    <line x1="378" y1="205" x2="486.6" y2="135" stroke-dasharray="4 3"/>
  </g>
  <g fill="currentColor" font-size="13" font-family="sans-serif">
    <circle cx="378" cy="65" r="3"/>
    <circle cx="378" cy="205" r="3"/>
    <circle cx="423.9" cy="135" r="3.5"/>
    <circle cx="486.6" cy="135" r="3.5"/>
    <text x="346" y="24">光</text>
    <text x="360" y="68">P</text>
    <text x="356" y="212">P'</text>
    <text x="382" y="112" font-size="11">入射</text>
    <text x="432" y="84" font-size="11">入射</text>
    <text x="504" y="24" font-size="12">反射</text>
    <text x="590" y="50" font-size="12">反射</text>
    <text x="404" y="154" font-size="11">反射點</text>
    <text x="474" y="154" font-size="11">反射點</text>
    <text x="602" y="126" font-size="12">x 軸</text>
    <text x="584" y="155" font-size="12">鏡面</text>
    <text x="420" y="218" font-size="12">※ 會取捨其中一條入射線及反射線</text>
  </g>
</svg>

- **※** 凡**光的反射**、**打撞球**或**質子的碰撞**，必然要想到**作對稱點**。
- 給定點 $P(x, y)$ 對各直線的鏡射點與鏡射矩陣（註：鏡射矩陣可完全忽略）：
  - 對 $x$ 軸（$y = 0$，斜角 $0^\circ$）的鏡射點 $P'(x, -y)$，鏡射矩陣 $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$
  - 對 $y$ 軸（$x = 0$，斜角 $90^\circ$）的鏡射點 $P'(-x, y)$，鏡射矩陣 $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$
  - **【重要】** 對 $x - y = 0$（斜角 $45^\circ$）的鏡射點 $P'(y, x)$，鏡射矩陣 $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$
  - **【重要】** 對 $x + y = 0$（斜角 $135^\circ$）的鏡射點 $P'(-y, -x)$，鏡射矩陣 $\begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}$

### (4) 圓外一點作兩條切線的性質

圓 $C: x^2 + y^2 + Dx + Ey + F = 0$ 外一點 $P(x_0, y_0)$ 作兩條切線，令其切點為 $A, B$，且 $O$ 為圓心，則：

<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" style="max-width:240px;width:100%;height:auto;display:block;margin:12px auto;">
  <g stroke="currentColor" fill="none" stroke-width="1.6">
    <!-- Circle center (120, 150), r = 52 -->
    <circle cx="120" cy="150" r="52"/>
    <!-- Exterior point P (120, 28) -->
    <!-- Tangent points: d = 122, r = 52 => sin(t)=52/122=0.4262, cos(t)=0.9046 -->
    <!-- PA: (120 - 47.0, 150 - 22.2) = (73, 127.8); PB: (167, 127.8) -->
    <line x1="120" y1="28" x2="64" y2="147"/>
    <line x1="120" y1="28" x2="176" y2="147"/>
    <!-- Secant line from P through Q and R -->
    <line x1="120" y1="28" x2="148" y2="212"/>
  </g>
  <g fill="currentColor" font-size="14" font-family="sans-serif">
    <circle cx="120" cy="28" r="3"/>
    <circle cx="120" cy="150" r="3"/>
    <circle cx="73" cy="128" r="3"/>
    <circle cx="167" cy="128" r="3"/>
    <circle cx="131" cy="99" r="3"/>
    <circle cx="146" cy="195" r="3"/>
    <text x="126" y="28">P</text>
    <text x="55" y="130">A</text>
    <text x="174" y="130">B</text>
    <text x="106" y="165">O</text>
    <text x="137" y="102">Q</text>
    <text x="153" y="205">R</text>
  </g>
</svg>

1. **(i) 切線段長**：
   $$\overline{PA} = \overline{PB} = \sqrt{x_0^2 + y_0^2 + Dx_0 + Ey_0 + F}$$
   - **→ 切割線公式**：$\overline{PQ} \times \overline{PR} = \overline{PA}^2$
2. **(ii) 圓周上動點距離範圍**：
   點 $Q$ 在圓周上，則：
   $$d(O, P) - r \le d(P, Q) \le d(O, P) + r$$
   - **↓** 常問：共有幾個整數值？
3. **(iii) $\triangle PAB$ 的外接圓方程式**：
   記得它**必過圓心 $O$**，為以 $\overline{OP}$ 為直徑兩端點的**直徑圓**。
4. **(iv) 過兩切點 $A, B$ 的直線方程式（極線）**：
   $$x_0 x + y_0 y + \frac{D}{2}(x_0 + x) + \frac{E}{2}(y_0 + y) + F = 0$$

- **⇒ 直徑圓公式**：過平面上相異兩點 $A(x_1, y_1), B(x_2, y_2)$ 的直徑圓方程式為：
  $$(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$$
- **※ 常考題型**：圓上的點到直線的距離有多少個是整數值？其中直線與圓的相交要判別它們是**相離**、**相切**還是**相割**？
- **※** 圓是學測與指考必考單元，還不曾例外，故必然要懂、要會。

===

---
id: N-030
noteNumber: 30
title: '直線參數式、空間平面公式與交角平分線'
chapter: 空間中的平面與直線
keywords: [直線斜率, 參數式, 點到平面距離, 兩平行平面距離, 兩平面夾角, 交角平分面, 交角平分線, 正射影]
hasDiagram: true
---

## 30. 直線參數式、空間平面公式與交角平分線

在坐標平面上，直線 $L: ax + by + c = 0$ 的斜率 $m = -\frac{a}{b} = \tan \alpha$，其中 $\alpha$ 為斜角，且 $0 \le \alpha < \pi$；與 $L$ 平行的向量 $\vec{v} = (-b, a)$ 或 $(b, -a)$，故參數式為：

$$\begin{cases} x = x_0 + bt \\ y = y_0 - at \end{cases}, \quad t \in \mathbb{R} \quad \text{（過點 } (x_0, y_0)\text{，斜率為 } -\frac{a}{b}\text{）}$$

- **⇒** 常給定直線 $L_1: ax + by + c = 0$ 與 $L_2: \begin{cases} x = x_0 + at \\ y = y_0 + bt \end{cases}, t \in \mathbb{R}$，**務必先檢查點 $(x_0, y_0)$ 是否有在直線 $L_1$ 上？**

### 關於平面的公式（刪除「$z$」即為平面上直線的公式）

1. **點到平面的距離**：
   點 $P(x_0, y_0, z_0)$ 到平面 $E: ax + by + cz + d = 0$ 的距離為：
   $$d(P, E) = \frac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2 + b^2 + c^2}}$$
   - **→** 動點 $Q(x, y, z)$ 滿足方程式 $ax + by + cz + d = 0$，則 $\sqrt{(x - x_0)^2 + (y - y_0)^2 + (z - z_0)^2}$ 的最小值為 $d(P, E)$（**勿用柯西不等式**）。

2. **兩平行平面的距離**：
   兩平行平面 $E_1: ax + by + cz + d_1 = 0$、$E_2: ax + by + cz + d_2 = 0$ 的距離為：
   $$d(E_1, E_2) = \frac{|d_1 - d_2|}{\sqrt{a^2 + b^2 + c^2}}$$

3. **兩相交平面**：
   設 $E_1: a_1 x + b_1 y + c_1 z + d_1 = 0$、$E_2: a_2 x + b_2 y + c_2 z + d_2 = 0$，則：
   - **(i) 兩平面夾角**：令 $E_1$ 與 $E_2$ 的夾角為 $\theta$，那麼：
     $$\cos \theta = \pm \frac{a_1 a_2 + b_1 b_2 + c_1 c_2}{\sqrt{a_1^2 + b_1^2 + c_1^2}\sqrt{a_2^2 + b_2^2 + c_2^2}} \quad \text{（亦即法向量的夾角）}$$
     - **→** 平面上，則使用 $\tan \theta = \pm \frac{m_1 - m_2}{1 + m_1 \cdot m_2}$（求角度的特別公式）。
   - **(ii) 交角平分面方程式**：
     $$\frac{a_1 x + b_1 y + c_1 z + d_1}{\sqrt{a_1^2 + b_1^2 + c_1^2}} = \pm \frac{a_2 x + b_2 y + c_2 z + d_2}{\sqrt{a_2^2 + b_2^2 + c_2^2}} \quad \text{（彼此會互相垂直）}$$
     - **→** 要會分何者為銳角的？何者為鈍角的？

### ※ 在平面上，兩直線的交角平分線

<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg" style="max-width:640px;width:100%;height:auto;display:block;margin:12px auto;">
  <defs>
    <marker id="arr30" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Case 1: two left-rising lines (both m < 0) -->
  <g stroke="currentColor" fill="none" stroke-width="1.5">
    <!-- L1 (gentler negative slope) -->
    <line x1="25" y1="78" x2="165" y2="152"/>
    <!-- L2 (steeper negative slope) -->
    <line x1="72" y1="45" x2="118" y2="185"/>
    <!-- Acute bisector (m < 0, arrow down-right) -->
    <line x1="55" y1="54" x2="138" y2="178" stroke-dasharray="5 3" marker-end="url(#arr30)"/>
    <!-- Obtuse bisector (m > 0, arrow up-right) -->
    <line x1="35" y1="158" x2="158" y2="74" stroke-dasharray="5 3" marker-end="url(#arr30)"/>
  </g>
  <g fill="currentColor" font-size="12" font-family="sans-serif">
    <text x="35" y="24" font-size="13" font-weight="bold">(1) 兩左上升直線</text>
    <text x="15" y="75">L₁</text>
    <text x="76" y="48">L₂</text>
    <text x="152" y="70">m &gt; 0</text>
    <text x="152" y="86">鈍角</text>
    <text x="142" y="182">m &lt; 0</text>
    <text x="142" y="198">銳角</text>
  </g>

  <!-- Case 2: two right-rising lines (both m > 0) -->
  <g stroke="currentColor" fill="none" stroke-width="1.5">
    <!-- L1 (steeper positive slope) -->
    <line x1="268" y1="182" x2="328" y2="48"/>
    <!-- L2 (gentler positive slope) -->
    <line x1="228" y1="150" x2="368" y2="80"/>
    <!-- Acute bisector (m > 0, arrow up-right) -->
    <line x1="242" y1="175" x2="358" y2="55" stroke-dasharray="5 3" marker-end="url(#arr30)"/>
    <!-- Obtuse bisector (m < 0, arrow up-left) -->
    <line x1="352" y1="168" x2="245" y2="62" stroke-dasharray="5 3" marker-end="url(#arr30)"/>
  </g>
  <g fill="currentColor" font-size="12" font-family="sans-serif">
    <text x="235" y="24" font-size="13" font-weight="bold">(2) 兩右上升直線</text>
    <text x="328" y="46">L₁</text>
    <text x="368" y="88">L₂</text>
    <text x="355" y="52">m &gt; 0 銳角</text>
    <text x="210" y="64">m &lt; 0</text>
    <text x="210" y="80">鈍角</text>
  </g>

  <!-- Case 3: one left-rising, one right-rising -->
  <g stroke="currentColor" fill="none" stroke-width="1.5">
    <!-- L1 (left-rising, m < 0) -->
    <line x1="455" y1="88" x2="585" y2="162" marker-start="url(#arr30)"/>
    <!-- L2 (right-rising, m > 0) -->
    <line x1="455" y1="162" x2="585" y2="88" marker-end="url(#arr30)"/>
    <!-- Horizontal & vertical bisectors -->
    <line x1="448" y1="125" x2="592" y2="125" stroke-dasharray="5 3"/>
    <line x1="520" y1="68" x2="520" y2="182" stroke-dasharray="5 3"/>
  </g>
  <g fill="currentColor" font-size="12" font-family="sans-serif">
    <text x="445" y="24" font-size="13" font-weight="bold">(3) 一左上升、一右上升</text>
    <text x="448" y="44" font-size="11">化為向量，以內積判別</text>
    <text x="448" y="60" font-size="11">（但須向量等長）</text>
    <text x="438" y="88">L₁</text>
    <text x="588" y="88">L₂</text>
  </g>
</svg>

- **※** 方程式 $ax + by + c = 0$ 在**平面上**表斜率為 $-\frac{a}{b}$ 的**直線方程式**。
- **※** 方程式 $ax + by + c = 0$ 在**空間中**表法向量 $\vec{n} = (a, b, 0)$ 的**平面方程式**。
- **⇒ 常考題**：
  1. 向量 $\vec{a} = (s, t)$ 在直線 $L: ax + by + c = 0$ 上的正射影。
  2. 給定若干個向量在直線 $L: ax + by + c = 0$ 上的正射影長比較大小。

===

---
id: N-031
noteNumber: 31
title: '算術平均數、標準差與變異數'
chapter: 數據分析
keywords: [算術平均數, 標準差, 變異數, 線性變換, 兩群合併平均數, 離散程度]
hasDiagram: false
---

## 31. 算術平均數、標準差與變異數

設 $n$ 個數值 $x_1, x_2, x_3, \dots, x_n$，則：

### (1) 算術平均數

$$\mu = \frac{1}{n}(x_1 + x_2 + x_3 + \dots + x_n) = \frac{1}{n}\sum_{i=1}^{n} x_i$$

亦即 $\sum_{i=1}^{n} x_i = n \cdot \mu$，且 $\sum_{i=1}^{n} (x_i - \mu) = 0$。

- **⇒** 易受極端數值的影響。
- **⇒** $n$ 個數值 $ax_1 + b, ax_2 + b, ax_3 + b, \dots, ax_n + b$ 的算術平均數為 $a\mu + b$。
- **⇒** 若第一群有 $n_1$ 個數值的算術平均數為 $\mu_1$，第二群有 $n_2$ 個數值的算術平均數為 $\mu_2$，那麼兩群 $n_1 + n_2$ 個數值的算術平均數為：
  $$\mu = \frac{n_1 \mu_1 + n_2 \mu_2}{n_1 + n_2}$$

### (2) 標準差與變異數

$$\sigma = \sqrt{\frac{1}{n}\sum_{i=1}^{n} (x_i - \mu)^2} = \sqrt{\frac{1}{n}\sum_{i=1}^{n} x_i^2 - \mu^2}, \qquad \text{變異數為 } \sigma^2$$

- **⇒** 因標準差是以算術平均數為中心，故亦易受極端數值的影響。
- **⇒** 標準差愈小，則數值間的離散程度就愈小。
- **⇒** $n$ 個數值 $ax_1 + b, ax_2 + b, ax_3 + b, \dots, ax_n + b$ 的標準差為 $|a| \cdot \sigma$。
- **⇒** $\sum_{i=1}^{n} x_i^2 = n(\mu^2 + \sigma^2)$ —— **重要公式**，尤其是求兩群數值的標準差時。
- **⇒** 二次函數 $y = f(x) = \sum_{i=1}^{n} (x - x_i)^2 = (x - x_1)^2 + (x - x_2)^2 + (x - x_3)^2 + \dots + (x - x_n)^2$，當 $x = \mu$ 時有 $y = f(x)$ 的最小值為 $n \cdot \sigma^2$。

===

---
id: N-032
noteNumber: 32
title: '相關係數的定義、範圍與性質'
chapter: 數據分析
keywords: [相關係數, 完全正相關, 完全負相關, 零相關, 對稱圖形, 線性變換]
hasDiagram: true
---

## 32. 相關係數

設兩組數值 $x, y$ 的相關係數為：

$$r_{xy} = \frac{\sum_{i=1}^{n} (x_i - \mu_x)(y_i - \mu_y)}{n \cdot \sigma_x \cdot \sigma_y} = \frac{1}{n}\sum_{i=1}^{n} \left(\frac{x_i - \mu_x}{\sigma_x}\right)\left(\frac{y_i - \mu_y}{\sigma_y}\right) = \frac{\sum_{i=1}^{n} x_i y_i - n \cdot \mu_x \cdot \mu_y}{\sqrt{\sum_{i=1}^{n} (x_i - \mu_x)^2 \sum_{i=1}^{n} (y_i - \mu_y)^2}}$$

- 其中 $\frac{x_i - \mu_x}{\sigma_x}$ 為 $x_i$ 的標準化數據，$\frac{y_i - \mu_y}{\sigma_y}$ 為 $y_i$ 的標準化數據。
- 其中 $\sum_{i=1}^{n} (x_i - \mu_x)(y_i - \mu_y) = \sum_{i=1}^{n} (x_i - \mu_x) y_i = \sum_{i=1}^{n} x_i (y_i - \mu_y)$。

### (1) 相關係數的範圍：$-1 \le r \le 1$

<svg viewBox="0 0 520 165" xmlns="http://www.w3.org/2000/svg" style="max-width:520px;width:100%;height:auto;display:block;margin:12px auto;">
  <defs>
    <marker id="arr32" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left: r = 1 -->
  <g stroke="currentColor" fill="none" stroke-width="1.5">
    <line x1="35" y1="135" x2="215" y2="135" marker-end="url(#arr32)"/>
    <line x1="55" y1="150" x2="55" y2="20" marker-end="url(#arr32)"/>
    <line x1="72" y1="118" x2="182" y2="30" stroke-width="1.2"/>
  </g>
  <g fill="currentColor" font-size="13" font-family="sans-serif">
    <circle cx="88" cy="105" r="3"/>
    <circle cx="108" cy="89" r="3"/>
    <circle cx="128" cy="73" r="3"/>
    <circle cx="148" cy="57" r="3"/>
    <circle cx="168" cy="41" r="3"/>
    <text x="40" y="24">y</text>
    <text x="218" y="140">x</text>
    <text x="155" y="74">r = 1（最大）</text>
    <text x="152" y="92">（完全正相關）</text>
  </g>
  <!-- Right: r = -1 -->
  <g stroke="currentColor" fill="none" stroke-width="1.5">
    <line x1="295" y1="135" x2="475" y2="135" marker-end="url(#arr32)"/>
    <line x1="315" y1="150" x2="315" y2="20" marker-end="url(#arr32)"/>
    <line x1="335" y1="30" x2="445" y2="118" stroke-width="1.2"/>
  </g>
  <g fill="currentColor" font-size="13" font-family="sans-serif">
    <circle cx="352" cy="44" r="3"/>
    <circle cx="372" cy="60" r="3"/>
    <circle cx="392" cy="76" r="3"/>
    <circle cx="412" cy="92" r="3"/>
    <circle cx="432" cy="108" r="3"/>
    <text x="300" y="24">y</text>
    <text x="478" y="140">x</text>
    <text x="412" y="45">r = -1（最小）</text>
    <text x="408" y="63">（完全負相關）</text>
  </g>
</svg>

- **⇒** 欲判別相關係數 $r_{xy}$ 的大小，可以描點法觀之：
  - 若呈現**右上升趨勢**（迴歸線斜率為正），愈集中其值**愈大**。
  - 若呈現**左上升趨勢**（迴歸線斜率為負），愈集中其值**愈小**。

### (2) 零相關與對稱圖形

若 $x, y$ 在同一條水平直線或鉛直直線或成對稱圖形，則其 $r_{xy} = 0$（註：嚴格來說，當所有點位於同一水平直線或鉛直直線時，因 $\sigma_y = 0$ 或 $\sigma_x = 0$，相關係數無意義／不存在，代表無相關）。

<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" style="max-width:640px;width:100%;height:auto;display:block;margin:12px auto;">
  <defs>
    <marker id="arr32b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- 1: Horizontal line -->
  <g stroke="currentColor" fill="none" stroke-width="1.4">
    <line x1="15" y1="125" x2="135" y2="125" marker-end="url(#arr32b)"/>
    <line x1="32" y1="142" x2="32" y2="20" marker-end="url(#arr32b)"/>
    <line x1="45" y1="75" x2="122" y2="75" stroke-width="1"/>
  </g>
  <g fill="currentColor" font-size="12" font-family="sans-serif">
    <circle cx="52" cy="75" r="2.8"/><circle cx="70" cy="75" r="2.8"/><circle cx="88" cy="75" r="2.8"/><circle cx="106" cy="75" r="2.8"/><circle cx="118" cy="75" r="2.8"/>
    <text x="18" y="25">y</text><text x="138" y="129">x</text>
  </g>
  <!-- 2: Vertical line -->
  <g stroke="currentColor" fill="none" stroke-width="1.4">
    <line x1="175" y1="125" x2="295" y2="125" marker-end="url(#arr32b)"/>
    <line x1="192" y1="142" x2="192" y2="20" marker-end="url(#arr32b)"/>
    <line x1="242" y1="30" x2="242" y2="112" stroke-width="1"/>
  </g>
  <g fill="currentColor" font-size="12" font-family="sans-serif">
    <circle cx="242" cy="40" r="2.8"/><circle cx="242" cy="58" r="2.8"/><circle cx="242" cy="76" r="2.8"/><circle cx="242" cy="94" r="2.8"/><circle cx="242" cy="108" r="2.8"/>
    <text x="178" y="25">y</text><text x="298" y="129">x</text>
  </g>
  <!-- 3: Symmetric grids -->
  <g stroke="currentColor" fill="none" stroke-width="1.4">
    <line x1="335" y1="125" x2="465" y2="125" marker-end="url(#arr32b)"/>
    <line x1="352" y1="142" x2="352" y2="20" marker-end="url(#arr32b)"/>
    <!-- 2x2 grid -->
    <rect x="364" y="42" width="32" height="52" stroke-width="1.1"/>
    <line x1="364" y1="68" x2="396" y2="68" stroke-width="1.1"/>
    <!-- 3x3 grid -->
    <rect x="408" y="42" width="44" height="52" stroke-width="1.1"/>
    <line x1="430" y1="42" x2="430" y2="94" stroke-width="1.1"/>
    <line x1="408" y1="68" x2="452" y2="68" stroke-width="1.1"/>
  </g>
  <g fill="currentColor" font-size="12" font-family="sans-serif">
    <circle cx="364" cy="42" r="2.5"/><circle cx="396" cy="42" r="2.5"/>
    <circle cx="364" cy="68" r="2.5"/><circle cx="396" cy="68" r="2.5"/>
    <circle cx="364" cy="94" r="2.5"/><circle cx="396" cy="94" r="2.5"/>
    <circle cx="408" cy="42" r="2.5"/><circle cx="430" cy="42" r="2.5"/><circle cx="452" cy="42" r="2.5"/>
    <circle cx="408" cy="68" r="2.5"/><circle cx="430" cy="68" r="2.5"/><circle cx="452" cy="68" r="2.5"/>
    <circle cx="408" cy="94" r="2.5"/><circle cx="430" cy="94" r="2.5"/><circle cx="452" cy="94" r="2.5"/>
    <text x="338" y="25">y</text><text x="468" y="129">x</text>
  </g>
  <!-- 4: Circle -->
  <g stroke="currentColor" fill="none" stroke-width="1.4">
    <line x1="498" y1="125" x2="622" y2="125" marker-end="url(#arr32b)"/>
    <line x1="515" y1="142" x2="515" y2="20" marker-end="url(#arr32b)"/>
    <circle cx="570" cy="70" r="34" stroke-width="1.4"/>
  </g>
  <g fill="currentColor" font-size="12" font-family="sans-serif">
    <text x="501" y="25">y</text><text x="625" y="129">x</text>
  </g>
</svg>

### (3) 線性變換對相關係數的影響

$$r_{(ax+b,\, cy+d)} = \begin{cases} r_{xy}, & ac > 0 \\ -r_{xy}, & ac < 0 \end{cases} \quad \text{（完全不受平移的影響）}$$

### (4) 完全線性關係

$$r_{(x,\, ax+b)} = \begin{cases} 1, & a > 0 \\ -1, & a < 0 \end{cases} \quad \text{（表所有的點全在同一直線上，其中 } y = ax + b\text{）}$$

- **⇒** 有數組數值資料欲比較它們的標準差（$\sigma$）與相關係數（$r$）的大小，請先行判別數值間是否有：
  - **(i)** 增或減多少？（亦即平移）$x_i \pm b,\; y_i \pm d$
  - **(ii)** 伸長或縮小多少倍？$\pm ax_i,\; \pm cy_i$

===

---
id: N-033
noteNumber: 33
title: '標準化數據（z 分數）'
chapter: 數據分析
keywords: [標準化數據, z分數, 平均數為0, 標準差為1]
hasDiagram: false
---

## 33. 標準化數據（或 $z$ 分數）

務必給定一組數值 $x_i, y_i$，先要檢查是否已標準化。定義標準化數據：

$$z_i = \frac{x_i - \mu_x}{\sigma_x}$$

則：

1. 標準化數據的算術平均數為 $0$（$\because \sum_{i=1}^{n} \frac{x_i - \mu_x}{\sigma_x} = 0$）。
2. 標準化數據的標準差為 $1$（$\because \sum_{i=1}^{n} \left(\frac{x_i - \mu_x}{\sigma_x}\right)^2 = n$）。

===

---
id: N-034
noteNumber: 34
title: '最小平方法與最適合（迴歸）直線'
chapter: 數據分析
keywords: [最小平方法, 迴歸直線, 最適合直線, 迴歸斜率, 標準化迴歸直線]
hasDiagram: false
---

## 34. 最小平方法與最適合（迴歸）直線

以最小平方法求 $Y$ 對 $X$ 的最適合（或迴歸）直線方程式為：

$$y - \mu_y = r_{xy} \cdot \frac{\sigma_y}{\sigma_x}(x - \mu_x)$$

- 必過點 $(\mu_x, \mu_y)$。
- 斜率為 $r_{xy} \cdot \frac{\sigma_y}{\sigma_x} = \frac{\sum_{i=1}^{n} (x_i - \mu_x)(y_i - \mu_y)}{\sum_{i=1}^{n} (x_i - \mu_x)^2}$（**完全不受平移的影響**）。

### (1) 常考題：比較 $\sigma_x$ 與 $\sigma_y$ 的大小

給定迴歸直線方程式要比較 $\sigma_x$ 與 $\sigma_y$ 的大小：
- **→** 由斜率 $= r_{(x,y)} \cdot \frac{\sigma_y}{\sigma_x}$ 判別之（記得 $-1 \le r_{xy} \le 1$）。

### (2) 標準化數據的迴歸直線

令 $x' = \frac{x - \mu_x}{\sigma_x},\; y' = \frac{y - \mu_y}{\sigma_y}$，亦即 $x, y$ 均為標準化數據，則：

1. **(i)** $r_{x'y'} = r_{xy}$ —— 相關係數不變。
2. **(ii)** $Y'$ 對 $X'$ 的最適合直線斜率即為原來的相關係數 $r_{xy}$，故其方程式為：
   $$y' = r_{xy} \cdot x' \quad \text{（斜率必在 } [-1, 1] \text{ 之間，亦即 } -1 \le r_{xy} \le 1\text{）}$$

- **※ 判別是否為標準化數據**：
  - 凡**未過原點**，則必然為**未標準化數據**。
  - **→** 若有迴歸方程式為 $y = mx$（有過原點），且 $m > 1$ 或 $m < -1$，則**必然未標準化數據**。
  - **⇒** 若有迴歸方程式為 $y = mx$（有過原點），且 $-1 < m < 1$，則**不知道是否為標準化數據**。

### (3) 單邊標準化

令 $X$ 與 $Y = \frac{X - \mu_x}{\sigma_x}$，亦即 $Y$ 為 $X$ 的標準化數據，則：

1. **(i)** $r_{(X, Y)} = 1$。
2. **(ii)** $Y$ 對 $X$ 的迴歸直線斜率為 $r_{(X, Y)} \cdot \frac{\sigma_y}{\sigma_x} = \frac{1}{\sigma_x}$，故其方程式為：
   $$y = \frac{1}{\sigma_x}(x - \mu_x)$$

### (4) 所有點均在同一直線上

令 $X$ 與 $Y = aX + b$，亦即所有的點均在直線上，記得 $r_{(X, aX+b)} = \begin{cases} 1, & a > 0 \\ -1, & a < 0 \end{cases}$：

1. **(i)** $Y$ 對 $X$ 的迴歸直線斜率為 $r_{XY} \cdot \frac{\sigma_Y}{\sigma_X} = a$。
2. **(ii)** 令 $U = \frac{X - \mu_X}{\sigma_X},\; V = \frac{Y - \mu_Y}{\sigma_Y}$，記得 $\mu_U = \mu_V = 0$ 且 $\sigma_U = \sigma_V = 1$，得：
   $$r_{UV} = r_{XY} = \begin{cases} 1, & a > 0 \\ -1, & a < 0 \end{cases}$$
   故 $V$ 對 $U$ 的迴歸直線方程式為 $V = (\pm 1)U$。

===

---
id: N-035
noteNumber: 35
title: '三次實係數函數的對稱中心、局部近似與根的圖形'
chapter: 多項式函數
keywords: [三次函數, 對稱中心, 反曲點, 廣域特徵函數, 局部近似直線, 實根個數]
hasDiagram: true
---

## 35. 三次實係數函數（必考題）

$$y = f(x) = a(x - h)^3 + b(x - h) + k \quad \text{（留意要缺 } (x - h)^2 \text{ 項；其中 } b = f'(h),\; k = f(h)\text{）}$$

1. **對稱中心為 $(h, k)$**，亦即**反曲點**（一定會有）—— 給定圖形上一點，要馬上反映對稱的另一點。
   - **→** 若為 $y = g(x) = ax^3 + bx^2 + cx + d$，則令 $y'' = f''(x) = 0$ 所得的 $x = \alpha$ 時，其對稱中心為 $(\alpha, f(\alpha))$。
2. **廣域特徵函數**為 $y = g(x) = ax^3$。
3. **在 $x = h$ 處的局部近似直線方程式**為 $y = b(x - h) + k$。
   - **→** 在點 $(\beta, f(\beta))$ 處的局部近似直線方程式為 $y - f(\beta) = f'(\beta)(x - \beta)$。

- **→** 凡給定直線 $L: y = ax + b$、二次函數 $y = ax^2 + bx + c$ 與三次函數 $y = ax^3 + bx^2 + cx + d$ 的圖形，要能夠判別 $a, b, c$ 及 $d$ 的正、負號或零？
- **→** 三次實係數函數 $y = f(x) = ax^3 + bx^2 + cx + d$ 的實根圖形（圖形上的黑點為反曲點）：

<svg viewBox="0 0 640 185" xmlns="http://www.w3.org/2000/svg" style="max-width:640px;width:100%;height:auto;display:block;margin:12px auto;">
  <defs>
    <marker id="arr35" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- 1: 3 distinct real roots (a > 0) -->
  <g stroke="currentColor" fill="none" stroke-width="1.5">
    <line x1="20" y1="95" x2="185" y2="95" marker-end="url(#arr35)"/>
    <path d="M 35 150 C 55 30, 85 30, 102 95 C 119 160, 149 160, 168 35" stroke-width="1.8"/>
  </g>
  <g fill="currentColor" font-size="13" font-family="sans-serif">
    <circle cx="102" cy="95" r="3.8"/>
    <text x="35" y="42">a &gt; 0</text>
    <text x="188" y="100">x</text>
    <text x="64" y="170">相異三實根</text>
  </g>

  <!-- 2: 1 real root + double root (a < 0) -->
  <g stroke="currentColor" fill="none" stroke-width="1.5">
    <line x1="220" y1="95" x2="395" y2="95" marker-end="url(#arr35)"/>
    <path d="M 240 42 C 258 152, 284 152, 304 118 C 324 84, 344 86, 368 152" stroke-width="1.8"/>
  </g>
  <g fill="currentColor" font-size="13" font-family="sans-serif">
    <circle cx="304" cy="118" r="3.8"/>
    <circle cx="337" cy="95" r="3"/>
    <text x="275" y="42">a &lt; 0</text>
    <text x="322" y="75" font-size="12">二重根</text>
    <text x="398" y="100">x</text>
    <text x="255" y="170">一實根、二重根</text>
  </g>

  <!-- 3: 1 real root (a < 0 and a > 0) -->
  <g stroke="currentColor" fill="none" stroke-width="1.5">
    <line x1="430" y1="95" x2="615" y2="95" marker-end="url(#arr35)"/>
    <!-- a < 0 curve -->
    <path d="M 442 66 C 458 46, 474 44, 488 64 C 502 84, 512 118, 522 152" stroke-width="1.8"/>
    <!-- a > 0 curve -->
    <path d="M 544 152 C 554 114, 566 78, 582 62 C 594 50, 602 36, 610 18" stroke-width="1.8"/>
  </g>
  <g fill="currentColor" font-size="13" font-family="sans-serif">
    <circle cx="488" cy="64" r="3.8"/>
    <circle cx="582" cy="62" r="3.8"/>
    <text x="468" y="34">a &lt; 0</text>
    <text x="544" y="34">a &gt; 0</text>
    <text x="618" y="100">x</text>
    <text x="505" y="172">一實根</text>
  </g>
</svg>

===

---
id: N-036
noteNumber: 36
title: '算幾不等式（算術平均數 ≥ 幾何平均數）'
chapter: 數與式
keywords: [算幾不等式, 和求積, 積求和, 極值, 指數函數對稱圖形]
hasDiagram: true
---

## 36. 算術平均數 $\ge$ 幾何平均數

使用時機：**和求積**或**積求和**，且給定**正實數**。

設 $a, b \in \mathbb{R}^+$，則：

$$\frac{a + b}{2} \ge \sqrt{ab}$$

當等號成立時，亦即 $\frac{a + b}{2} = \sqrt{ab}$，則 $a = b$。

- **→** 設 $a > 0$，則 $a^x + a^{-x} \ge 2$，等號成立在 $x = 0$ 時。
- **→** 設 $a > 0$（$a \ne 1$），函數 $y = f(x) = a^x + a^{-x}$ 的圖形對稱 $y$ 軸（略圖）：

<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg" style="max-width:260px;width:100%;height:auto;display:block;margin:12px auto;">
  <defs>
    <marker id="arr36" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <g stroke="currentColor" fill="none" stroke-width="1.5">
    <line x1="25" y1="130" x2="225" y2="130" marker-end="url(#arr36)"/>
    <line x1="120" y1="145" x2="120" y2="18" marker-end="url(#arr36)"/>
    <!-- Catenary-like symmetric curve with min at (120, 95) -->
    <path d="M 52 30 Q 120 160 188 30" stroke-width="1.8"/>
  </g>
  <g fill="currentColor" font-size="13" font-family="sans-serif">
    <circle cx="120" cy="95" r="3.5"/>
    <text x="103" y="24">y</text>
    <text x="230" y="135">x</text>
    <text x="128" y="108">(0, 2)</text>
    <text x="172" y="25" font-size="12">y = f(x) = aˣ + a⁻ˣ</text>
  </g>
</svg>

===

---
id: N-037
noteNumber: 37
title: '柯西不等式'
chapter: 空間向量
keywords: [柯西不等式, 和求和, 硬湊搭子, 兩向量平行, 相關係數範圍]
hasDiagram: false
---

## 37. 柯西不等式

使用時機：**和求和**，且給定**實數**。

設 $a_1, a_2, a_3, b_1, b_2, b_3$ 皆為實數，則：

$$(a_1^2 + a_2^2 + a_3^2)(b_1^2 + b_2^2 + b_3^2) \ge (a_1 b_1 + a_2 b_2 + a_3 b_3)^2 \quad \text{（硬湊搭子）}$$

當等號成立時，亦即 $(a_1^2 + a_2^2 + a_3^2)(b_1^2 + b_2^2 + b_3^2) = (a_1 b_1 + a_2 b_2 + a_3 b_3)^2$，則：

$$\frac{a_1}{b_1} = \frac{a_2}{b_2} = \frac{a_3}{b_3} \quad \text{→ 表兩向量平行}$$

- **→** 這也是相關係數 $r$ 的範圍 $-1 \le r \le 1$ 的來由。

===

---
id: N-038
noteNumber: 38
title: '排列、組合與機率解題核心策略'
chapter: 排列組合
keywords: [捆綁法, 插入法, 排容原理, 分組分堆, 同物排列, 重複排列, 重複組合, 非負整數解, 正整數解]
hasDiagram: false
---

## 38. 排列、組合與機率解題核心策略

在做排列、組合及機率題目時 —— **特別須注意給定物是否相同或不同**。

1. **(1) 相鄰題** —— 以**捆綁法**破之。
2. **(2) 要求分離（或分開）或兩兩不相銜接** —— 以**插入法**破之。
3. **(3) 特定位置不排特定物** —— **排容原理**：
   $$n(A' \cap B') = n[(A \cup B)'] = \text{總數} - [n(A) + n(B) - n(A \cap B)]$$
   或
   $$P(A' \cap B') = P[(A \cup B)'] = 1 - [P(A) + P(B) - P(A \cap B)]$$
4. **(4) 分組或分堆題**是重中之重，務必要會分。
5. **(5) 站左、站右或站前、站後**，視為**同物排列** —— 有幾個人的順序，則以幾個圓圈圈表示；還有另幾人的順序，則以方塊表示。
6. **(6) 務必分清**（近幾年常考）：$P^n_m$、$n^m$（$\text{被動}^{\text{主}}$）、$C^n_m$、$H^n_m$（$H^{\text{不同}}_{\text{相同}}$）。
   - **→** 方程式 $x_1 + x_2 + x_3 + \dots + x_n = m$ 的**非負整數解**有 $H^n_m = C^{n+m-1}_m$，亦即有 $m$ 件相同物品分給 $n$ 個人，每人可兼得或不得的分配數。
   - **→** 方程式 $x_1 + x_2 + x_3 + \dots + x_n = m$ 的**正整數解**有 $H^n_{m-n}$（其中 $m \ge n$），亦即有 $m$ 件相同物品分給 $n$ 個人，每人至少得一件的分配數。
   - **→** 「否定」的題目能使用肯定的解法是非常棒的，而「至少」的題目基本上是使用反面的方式解之，但非是絕對的。

===

---
id: N-039
noteNumber: 39
title: '二項式定理與組合恆等式（帕斯卡定理）'
chapter: 排列組合
keywords: [二項式定理, 一般項, 組合總數, 偶數項和, 奇數項和, 范德蒙恆等式, 帕斯卡定理]
hasDiagram: false
---

## 39. 二項式定理與組合恆等式

$$(1 + x)^n = C^n_0 + C^n_1 x + C^n_2 x^2 + C^n_3 x^3 + \dots + C^n_n x^n = \sum_{k=0}^{n} C^n_k x^k$$

- 當 $x$ 的值改變時，將有不同的總和，要與對數的首、尾數配合之。
- 其**一般項**為 $C^n_k \cdot x^k$，亦即第 $(k + 1)$ 項（記得是從「$0$」開始數）。

1. **(1) 組合總數**：
   $$C^n_0 + C^n_1 + C^n_2 + C^n_3 + \dots + C^n_n = \sum_{k=0}^{n} C^n_k = 2^n$$
   - **→** $C^n_0 + C^n_2 + C^n_4 + \dots$（取偶數個）$= C^n_1 + C^n_3 + C^n_5 + \dots$（取奇數個）$= 2^{n-1}$（$n \ge 1$）。

2. **(2) 兩組組合的乘積再求和**：
   $\sum C^m_a \cdot C^n_b$ 將它視為 $m$ 位男生及 $n$ 位女生中任取 $(a + b)$ 位的取法總和。

3. **(3) 互補性質**：
   $$C^n_m = C^n_{n-m} \quad \text{（取法} = \text{留法）}$$

4. **(4) 帕斯卡定理**：
   $$C^n_m = C^{n-1}_m + C^{n-1}_{m-1}$$
   有兩類可以用帕斯卡合併：
   - **→ 下方數相同**
   - **→ 上下間隔數相同**
