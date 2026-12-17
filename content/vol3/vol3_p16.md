---
id: V3-267
sourceNumber: 267
volume: 3
chapter: 三角函數
questionType: 填充
category: 經典必考
topics: [倍角公式, 和角與差角公式, 乘法公式]
keywords: [二倍角, 差角公式, 立方和]
difficulty: 3
needsReview: false
teacherTip: 看到 $\cos 2\theta$ 與 $\sin(\theta - 45^\circ)$ 相除，先將 $\cos 2\theta$ 分解為 $(\cos\theta - \sin\theta)(\cos\theta + \sin\theta)$ 即可約分。
---

## 原題
設 $\frac{\cos(2\theta)}{\sin(\theta - 45^\circ)} = -\frac{\sqrt{2}}{2}$，則 $\sin^3\theta + \cos^3\theta =$ ______。

### 答案
$\frac{11}{16}$

### 解析
由二倍角公式與差角公式化簡左式：
$$\cos(2\theta) = \cos^2\theta - \sin^2\theta = (\cos\theta - \sin\theta)(\cos\theta + \sin\theta)$$
$$\sin(\theta - 45^\circ) = \frac{\sqrt{2}}{2}(\sin\theta - \cos\theta) = -\frac{\sqrt{2}}{2}(\cos\theta - \sin\theta)$$
因為分母不為 $0$，約去 $(\cos\theta - \sin\theta)$ 得：
$$\frac{\cos(2\theta)}{\sin(\theta - 45^\circ)} = -\sqrt{2}(\sin\theta + \cos\theta) = -\frac{\sqrt{2}}{2}$$
因此 $\sin\theta + \cos\theta = \frac{1}{2}$。

兩邊平方得 $1 + 2\sin\theta\cos\theta = \frac{1}{4}$，故 $\sin\theta\cos\theta = -\frac{3}{8}$。

最後由立方和公式：
$$\sin^3\theta + \cos^3\theta = (\sin\theta + \cos\theta)(\sin^2\theta - \sin\theta\cos\theta + \cos^2\theta) = \frac{1}{2}\left(1 - \left(-\frac{3}{8}\right)\right) = \frac{1}{2} \cdot \frac{11}{8} = \frac{11}{16}$$

## 變體 A | 改變等號右側常數為 $-\frac{\sqrt{2}}{3}$
設 $\frac{\cos(2\theta)}{\sin(\theta - 45^\circ)} = -\frac{\sqrt{2}}{3}$，則 $\sin^3\theta + \cos^3\theta =$ ______。

### 答案
$\frac{13}{27}$

### 解析
同理約去 $(\cos\theta - \sin\theta)$ 得 $-\sqrt{2}(\sin\theta + \cos\theta) = -\frac{\sqrt{2}}{3}$，故 $\sin\theta + \cos\theta = \frac{1}{3}$。
兩邊平方得 $1 + 2\sin\theta\cos\theta = \frac{1}{9}$，故 $\sin\theta\cos\theta = -\frac{4}{9}$。
因此：
$$\sin^3\theta + \cos^3\theta = \frac{1}{3}\left(1 - \left(-\frac{4}{9}\right)\right) = \frac{1}{3} \cdot \frac{13}{9} = \frac{13}{27}$$

## 變體 B | 分母改為 $\cos(\theta - 45^\circ)$ 並求立方差
設 $\frac{\cos(2\theta)}{\cos(\theta - 45^\circ)} = \frac{\sqrt{2}}{2}$，則 $\cos^3\theta - \sin^3\theta =$ ______。

### 答案
$\frac{11}{16}$

### 解析
因為 $\cos(\theta - 45^\circ) = \frac{\sqrt{2}}{2}(\cos\theta + \sin\theta)$，約去 $(\cos\theta + \sin\theta)$ 得：
$$\sqrt{2}(\cos\theta - \sin\theta) = \frac{\sqrt{2}}{2} \implies \cos\theta - \sin\theta = \frac{1}{2}$$
兩邊平方得 $1 - 2\sin\theta\cos\theta = \frac{1}{4}$，故 $\sin\theta\cos\theta = \frac{3}{8}$。
由立方差公式：
$$\cos^3\theta - \sin^3\theta = (\cos\theta - \sin\theta)(1 + \sin\theta\cos\theta) = \frac{1}{2}\left(1 + \frac{3}{8}\right) = \frac{11}{16}$$

===

---
id: V3-268
sourceNumber: 268
volume: 3
chapter: 指對數函數
questionType: 填充
category: 素養應用
topics: [指數成長模型, 常用對數計算]
keywords: [人口成長, 倍增時間, 對數近似值]
difficulty: 2
needsReview: false
teacherTip: 指數成長模型具有固定倍增時間特性，從 $15$ 萬成長到 $30$ 萬即為成長為原來的 $2$ 倍，可直接利用比值消去初始常數。
---

## 原題
有一人口成長公式：設 $t$ 年後之人口數為 $y = 10 \cdot 3^{kt}$（$k$ 為常數），若 T 鎮 $5$ 年後預估有 $12$ 萬人，請問 T 鎮人口由 $15$ 萬人成長到 $30$ 萬人，約需經過幾年時間？______（請寫最接近的整數）

### 答案
$19$

### 解析
當 $t = 5$ 時，$y = 12$，代入公式得：
$$10 \cdot 3^{5k} = 12 \implies 3^{5k} = 1.2$$
設人口由 $15$ 萬人成長到 $30$ 萬人需經過 $\Delta t$ 年，即人口變為原來的 $2$ 倍：
$$3^{k \Delta t} = 2$$
將上式兩邊取常用對數，並配合 $5k\log 3 = \log 1.2$：
$$\Delta t = \frac{\log 2}{k \log 3} = 5 \cdot \frac{\log 2}{\log 1.2} = 5 \cdot \frac{\log 2}{2\log 2 + \log 3 - 1}$$
代入 $\log 2 \approx 0.3010$、$\log 3 \approx 0.4771$：
$$\Delta t \approx 5 \cdot \frac{0.3010}{0.6020 + 0.4771 - 1} = 5 \cdot \frac{0.3010}{0.0791} \approx 19.03$$
（精確值約 $19.01$），故最接近的整數為 $19$。

## 變體 A | 改變成長條件為 4 年後達 15 萬人
有一人口成長公式：設 $t$ 年後之人口數為 $y = 10 \cdot 3^{kt}$（$k$ 為常數），若 T 鎮 $4$ 年後預估有 $15$ 萬人，請問 T 鎮人口由 $20$ 萬人成長到 $40$ 萬人，約需經過幾年時間？______（請寫最接近的整數）

### 答案
$7$

### 解析
由 $10 \cdot 3^{4k} = 15$ 得 $3^{4k} = 1.5$。
人口由 $20$ 萬成長到 $40$ 萬為原來的 $2$ 倍，故 $3^{k \Delta t} = 2$，因此：
$$\Delta t = 4 \cdot \frac{\log 2}{\log 1.5} \approx 4 \cdot \frac{0.3010}{0.1761} \approx 6.84$$
最接近的整數為 $7$。

## 變體 B | 改求人口成長為 3 倍所需時間
有一人口成長公式：設 $t$ 年後之人口數為 $y = 10 \cdot 3^{kt}$（$k$ 為常數），若 T 鎮 $6$ 年後預估有 $15$ 萬人，請問 T 鎮人口由 $10$ 萬人成長到 $30$ 萬人，約需經過幾年時間？______（請寫最接近的整數）

### 答案
$16$

### 解析
由 $10 \cdot 3^{6k} = 15$ 得 $3^{6k} = 1.5$。
人口由 $10$ 萬成長到 $30$ 萬為原來的 $3$ 倍，故 $3^{k \Delta t} = 3$，因此：
$$\Delta t = 6 \cdot \frac{\log 3}{\log 1.5} \approx 6 \cdot \frac{0.4771}{0.1761} \approx 16.26$$
最接近的整數為 $16$。

===

---
id: V3-269
sourceNumber: 269
volume: 3
chapter: 平面向量
questionType: 填充
category: 經典必考
topics: [外心向量性質, 向量內積, 圓周角與圓心角]
keywords: [單位圓, 外心, 向量線性組合, 圓心角]
difficulty: 3
needsReview: false
teacherTip: 移項平方求 $|k|$ 後，務必利用「點 $A$ 在優弧或劣弧 $BC$ 上」判斷 $k$ 的正負號，切勿盲目寫 $\pm$。
---

## 原題
設 $\triangle ABC$ 內接於單位圓，且 $\angle BAC = 60^\circ$，令點 $O$ 為圓心，且滿足 $k\overrightarrow{OA} + \overrightarrow{OB} + 2\overrightarrow{OC} = \vec{0}$，則實數 $k =$ ______。

### 答案
$\sqrt{3}$

### 解析
因為 $\triangle ABC$ 內接於單位圓，故 $|\overrightarrow{OA}| = |\overrightarrow{OB}| = |\overrightarrow{OC}| = 1$。
又圓周角 $\angle BAC = 60^\circ$，故圓心角 $\angle BOC = 120^\circ$，且點 $A$ 位於優弧 $BC$ 上。

將原式移項得 $-k\overrightarrow{OA} = \overrightarrow{OB} + 2\overrightarrow{OC}$，兩邊取長度平方：
$$k^2 |\overrightarrow{OA}|^2 = |\overrightarrow{OB}|^2 + 4|\overrightarrow{OC}|^2 + 4\overrightarrow{OB} \cdot \overrightarrow{OC}$$
$$k^2 = 1 + 4 + 4 \cdot 1 \cdot 1 \cdot \cos 120^\circ = 5 + 4\left(-\frac{1}{2}\right) = 3$$
故 $k = \pm\sqrt{3}$。

檢查正負號：因為 $\overrightarrow{OB} + 2\overrightarrow{OC}$ 指向劣弧 $BC$ 的方向，而點 $A$ 在優弧 $BC$ 上，$\overrightarrow{OA}$ 與 $\overrightarrow{OB} + 2\overrightarrow{OC}$ 方向相反，故 $-k\overrightarrow{OA} = \overrightarrow{OB} + 2\overrightarrow{OC}$ 要求 $-k < 0$，即 $k > 0$。
因此 $k = \sqrt{3}$。

## 變體 A | 調整向量係數為 $2\overrightarrow{OB} + 3\overrightarrow{OC}$
設 $\triangle ABC$ 內接於單位圓，且 $\angle BAC = 60^\circ$，令點 $O$ 為圓心，且滿足 $k\overrightarrow{OA} + 2\overrightarrow{OB} + 3\overrightarrow{OC} = \vec{0}$，則實數 $k =$ ______。

### 答案
$\sqrt{7}$

### 解析
圓心角 $\angle BOC = 120^\circ$，且 $A$ 在優弧 $BC$ 上故 $k > 0$。移項取長度平方：
$$k^2 = |2\overrightarrow{OB} + 3\overrightarrow{OC}|^2 = 4 + 9 + 12\cos 120^\circ = 13 - 6 = 7$$
因為 $k > 0$，故 $k = \sqrt{7}$。

## 變體 B | 改變圓周角為 $45^\circ$ 與向量係數
設 $\triangle ABC$ 內接於單位圓，且 $\angle BAC = 45^\circ$，令點 $O$ 為圓心，且滿足 $k\overrightarrow{OA} + 3\overrightarrow{OB} + 4\overrightarrow{OC} = \vec{0}$，則實數 $k =$ ______。

### 答案
$5$

### 解析
因為 $\angle BAC = 45^\circ$，故圓心角 $\angle BOC = 90^\circ$，且 $A$ 在優弧 $BC$ 上故 $k > 0$。移項取長度平方：
$$k^2 = |3\overrightarrow{OB} + 4\overrightarrow{OC}|^2 = 9 + 16 + 24\cos 90^\circ = 25$$
因為 $k > 0$，故 $k = 5$。

===

---
id: V3-270
sourceNumber: 270
volume: 3
chapter: 三角函數
questionType: 填充
category: 經典必考
topics: [圓內接四邊形, 托勒密定理, 特殊直角三角形]
keywords: [對角互補, 圓內接四邊形, 托勒密定理, 對角線長]
difficulty: 3
needsReview: false
teacherTip: 看到四邊形對角皆為 $90^\circ$，立刻聯想四點共圓且斜邊為直徑，再用托勒密定理可直接秒殺對角線長。
---

## 原題
如右圖，在四邊形 $ABCD$ 中，$\angle ABC = \angle ADC = 90^\circ$，且 $\angle ACD = 60^\circ$，若 $\overline{AB} = 8$，$\overline{BC} = 6$，則 $\overline{BD}$ 的長為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><polygon points="64.2,143.0 185.8,143.0 185.8,51.8 115.9,22.0" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="64.2" y1="143.0" x2="185.8" y2="51.8" stroke="currentColor" stroke-width="1.2"/><line x1="185.8" y1="143.0" x2="115.9" y2="22.0" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/><polyline points="177.8,143.0 177.8,135.0 185.8,135.0" fill="none" stroke="currentColor" stroke-width="1.1"/><polyline points="112.8,29.4 120.1,32.5 123.3,25.1" fill="none" stroke="currentColor" stroke-width="1.1"/><text x="52.2" y="147.0" fill="currentColor" font-size="12">A</text><text x="191.8" y="147.0" fill="currentColor" font-size="12">B</text><text x="191.8" y="53.8" fill="currentColor" font-size="12">C</text><text x="111.9" y="16.0" fill="currentColor" font-size="12">D</text><text x="125.0" y="158.0" fill="currentColor" font-size="11" text-anchor="middle">8</text><text x="199.8" y="101.4" fill="currentColor" font-size="11">6</text><text x="159.8" y="47.8" fill="currentColor" font-size="10">60°</text></svg>

### 答案
$4 + 3\sqrt{3}$

### 解析
在直角 $\triangle ABC$ 中，由畢氏定理得：
$$\overline{AC} = \sqrt{8^2 + 6^2} = 10$$
在直角 $\triangle ADC$ 中，因為 $\angle ACD = 60^\circ$，故：
$$\overline{CD} = \overline{AC}\cos 60^\circ = 10 \cdot \frac{1}{2} = 5, \quad \overline{AD} = \overline{AC}\sin 60^\circ = 10 \cdot \frac{\sqrt{3}}{2} = 5\sqrt{3}$$
因為 $\angle ABC + \angle ADC = 180^\circ$，所以四邊形 $ABCD$ 為圓內接四邊形。由托勒密定理：
$$\overline{AC} \cdot \overline{BD} = \overline{AB} \cdot \overline{CD} + \overline{BC} \cdot \overline{AD}$$
$$10 \cdot \overline{BD} = 8 \cdot 5 + 6 \cdot 5\sqrt{3} = 40 + 30\sqrt{3}$$
故 $\overline{BD} = 4 + 3\sqrt{3}$。

## 變體 A | 將 $\angle ACD$ 改為 $45^\circ$
如右圖，在四邊形 $ABCD$ 中，$\angle ABC = \angle ADC = 90^\circ$，且 $\angle ACD = 45^\circ$，若 $\overline{AB} = 8$，$\overline{BC} = 6$，則 $\overline{BD}$ 的長為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><polygon points="55.9,143.0 194.1,143.0 194.1,39.3 73.1,22.0" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="55.9" y1="143.0" x2="194.1" y2="39.3" stroke="currentColor" stroke-width="1.2"/><line x1="194.1" y1="143.0" x2="73.1" y2="22.0" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/><polyline points="186.1,143.0 186.1,135.0 194.1,135.0" fill="none" stroke="currentColor" stroke-width="1.1"/><polyline points="72.0,29.9 79.9,31.1 81.1,23.1" fill="none" stroke="currentColor" stroke-width="1.1"/><text x="43.9" y="147.0" fill="currentColor" font-size="12">A</text><text x="200.1" y="147.0" fill="currentColor" font-size="12">B</text><text x="200.1" y="41.3" fill="currentColor" font-size="12">C</text><text x="69.1" y="16.0" fill="currentColor" font-size="12">D</text><text x="125.0" y="158.0" fill="currentColor" font-size="11" text-anchor="middle">8</text><text x="208.1" y="95.1" fill="currentColor" font-size="11">6</text><text x="168.1" y="35.3" fill="currentColor" font-size="10">45°</text></svg>

### 答案
$7\sqrt{2}$

### 解析
$\overline{AC} = \sqrt{8^2 + 6^2} = 10$。因為 $\angle ACD = 45^\circ$，故 $\overline{CD} = \overline{AD} = 5\sqrt{2}$。
由托勒密定理：
$$10 \cdot \overline{BD} = 8 \cdot 5\sqrt{2} + 6 \cdot 5\sqrt{2} = 70\sqrt{2} \implies \overline{BD} = 7\sqrt{2}$$

## 變體 B | 改變 $\overline{AB} = 12, \overline{BC} = 5$
如右圖，在四邊形 $ABCD$ 中，$\angle ABC = \angle ADC = 90^\circ$，且 $\angle ACD = 60^\circ$，若 $\overline{AB} = 12$，$\overline{BC} = 5$，則 $\overline{BD}$ 的長為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><polygon points="45.0,142.1 205.0,142.1 205.0,75.5 136.1,22.9" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="45.0" y1="142.1" x2="205.0" y2="75.5" stroke="currentColor" stroke-width="1.2"/><line x1="205.0" y1="142.1" x2="136.1" y2="22.9" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/><polyline points="197.0,142.1 197.0,134.1 205.0,134.1" fill="none" stroke="currentColor" stroke-width="1.1"/><polyline points="131.3,29.2 137.6,34.1 142.5,27.7" fill="none" stroke="currentColor" stroke-width="1.1"/><text x="33.0" y="146.1" fill="currentColor" font-size="12">A</text><text x="211.0" y="146.1" fill="currentColor" font-size="12">B</text><text x="211.0" y="77.5" fill="currentColor" font-size="12">C</text><text x="132.1" y="16.9" fill="currentColor" font-size="12">D</text><text x="125.0" y="157.1" fill="currentColor" font-size="11" text-anchor="middle">12</text><text x="219.0" y="112.8" fill="currentColor" font-size="11">5</text><text x="179.0" y="71.5" fill="currentColor" font-size="10">60°</text></svg>

### 答案
$6 + \frac{5\sqrt{3}}{2}$

### 解析
$\overline{AC} = \sqrt{12^2 + 5^2} = 13$。在直角 $\triangle ADC$ 中，$\overline{CD} = \frac{13}{2}$，$\overline{AD} = \frac{13\sqrt{3}}{2}$。
由托勒密定理：
$$13 \cdot \overline{BD} = 12 \cdot \frac{13}{2} + 5 \cdot \frac{13\sqrt{3}}{2} \implies \overline{BD} = 6 + \frac{5\sqrt{3}}{2}$$

===

---
id: V3-271
sourceNumber: 271
volume: 3
chapter: 三角函數
questionType: 填充
category: 經典必考
topics: [相似三角形, 畢氏定理, 正方形內接圖形]
keywords: [直角三角形, 內接正方形, 相似比, 面積]
difficulty: 3
needsReview: false
teacherTip: 善用 $\angle ABC = 90^\circ$ 製造的「一線三垂直」模型，得出 $\triangle CDB \sim \triangle BEA$，即可將所有線段以正方形邊長 $s$ 表示。
---

## 原題
邊長為 $3, 4, 5$ 的直角 $\triangle ABC$ 內接於一正方形 $CDEF$（如右圖，其中 $\angle ABC = 90^\circ$，$\overline{AB} = 3$，$\overline{BC} = 4$，$\overline{AC} = 5$），則四邊形 $CDEF$ 的面積為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><rect x="75.0" y="45.0" width="100.0" height="100.0" fill="none" stroke="currentColor" stroke-width="1.6"/><polygon points="75.0,63.8 150.0,45.0 175.0,145.0" fill="none" stroke="currentColor" stroke-width="1.6"/><polyline points="143.2,46.7 144.9,53.5 151.7,51.8" fill="none" stroke="currentColor" stroke-width="1.1"/><text x="63.0" y="47.0" fill="currentColor" font-size="12">E</text><text x="181.0" y="47.0" fill="currentColor" font-size="12">D</text><text x="181.0" y="151.0" fill="currentColor" font-size="12">C</text><text x="63.0" y="151.0" fill="currentColor" font-size="12">F</text><text x="146.0" y="39.0" fill="currentColor" font-size="12">B</text><text x="62.0" y="67.8" fill="currentColor" font-size="12">A</text><text x="114.5" y="66.4" fill="currentColor" font-size="11">3</text><text x="148.5" y="99.0" fill="currentColor" font-size="11">4</text><text x="111.0" y="116.4" fill="currentColor" font-size="11">5</text></svg>

### 答案
$\frac{256}{17}$

### 解析
設正方形 $CDEF$ 的邊長為 $s$。
因為 $\angle D = \angle E = \angle ABC = 90^\circ$，所以 $\angle CBD + \angle ABE = 90^\circ = \angle CBD + \angle BCD$，可得 $\angle ABE = \angle BCD$，故 $\triangle CDB \sim \triangle BEA$（AA 相似）。

由相似比得：
$$\frac{\overline{CD}}{\overline{BE}} = \frac{\overline{BC}}{\overline{AB}} = \frac{4}{3} \implies \overline{BE} = \frac{3}{4}\overline{CD} = \frac{3}{4}s$$
因此 $\overline{BD} = \overline{DE} - \overline{BE} = s - \frac{3}{4}s = \frac{1}{4}s$。

在直角 $\triangle CDB$ 中，由畢氏定理：
$$\overline{CD}^2 + \overline{BD}^2 = \overline{BC}^2 \implies s^2 + \left(\frac{1}{4}s\right)^2 = 4^2$$
$$\frac{17}{16}s^2 = 16 \implies s^2 = \frac{256}{17}$$
故正方形 $CDEF$ 的面積為 $\frac{256}{17}$。

## 變體 A | 改為邊長 $5, 12, 13$ 的直角三角形
邊長為 $5, 12, 13$ 的直角 $\triangle ABC$ 內接於一正方形 $CDEF$（如右圖，其中 $\angle ABC = 90^\circ$，$\overline{AB} = 5$，$\overline{BC} = 12$，$\overline{AC} = 13$），則四邊形 $CDEF$ 的面積為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><rect x="75.0" y="45.0" width="100.0" height="100.0" fill="none" stroke="currentColor" stroke-width="1.6"/><polygon points="75.0,69.3 116.7,45.0 175.0,145.0" fill="none" stroke="currentColor" stroke-width="1.6"/><polyline points="110.6,48.5 114.1,54.6 120.2,51.0" fill="none" stroke="currentColor" stroke-width="1.1"/><text x="63.0" y="47.0" fill="currentColor" font-size="12">E</text><text x="181.0" y="47.0" fill="currentColor" font-size="12">D</text><text x="181.0" y="151.0" fill="currentColor" font-size="12">C</text><text x="63.0" y="151.0" fill="currentColor" font-size="12">F</text><text x="112.7" y="39.0" fill="currentColor" font-size="12">B</text><text x="62.0" y="73.3" fill="currentColor" font-size="12">A</text><text x="97.8" y="69.2" fill="currentColor" font-size="11">5</text><text x="131.8" y="99.0" fill="currentColor" font-size="11">12</text><text x="111.0" y="119.2" fill="currentColor" font-size="11">13</text></svg>

### 答案
$\frac{20736}{193}$

### 解析
設正方形邊長為 $s$。由 $\triangle CDB \sim \triangle BEA$ 得 $\overline{BE} = \frac{5}{12}s$，故 $\overline{BD} = s - \frac{5}{12}s = \frac{7}{12}s$。
在直角 $\triangle CDB$ 中：
$$s^2 + \left(\frac{7}{12}s\right)^2 = 12^2 \implies \frac{193}{144}s^2 = 144 \implies s^2 = \frac{20736}{193}$$

## 變體 B | 改為邊長 $6, 8, 10$ 的直角三角形
邊長為 $6, 8, 10$ 的直角 $\triangle ABC$ 內接於一正方形 $CDEF$（如右圖，其中 $\angle ABC = 90^\circ$，$\overline{AB} = 6$，$\overline{BC} = 8$，$\overline{AC} = 10$），則四邊形 $CDEF$ 的面積為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><rect x="75.0" y="45.0" width="100.0" height="100.0" fill="none" stroke="currentColor" stroke-width="1.6"/><polygon points="75.0,63.8 150.0,45.0 175.0,145.0" fill="none" stroke="currentColor" stroke-width="1.6"/><polyline points="143.2,46.7 144.9,53.5 151.7,51.8" fill="none" stroke="currentColor" stroke-width="1.1"/><text x="63.0" y="47.0" fill="currentColor" font-size="12">E</text><text x="181.0" y="47.0" fill="currentColor" font-size="12">D</text><text x="181.0" y="151.0" fill="currentColor" font-size="12">C</text><text x="63.0" y="151.0" fill="currentColor" font-size="12">F</text><text x="146.0" y="39.0" fill="currentColor" font-size="12">B</text><text x="62.0" y="67.8" fill="currentColor" font-size="12">A</text><text x="114.5" y="66.4" fill="currentColor" font-size="11">6</text><text x="148.5" y="99.0" fill="currentColor" font-size="11">8</text><text x="111.0" y="116.4" fill="currentColor" font-size="11">10</text></svg>

### 答案
$\frac{1024}{17}$

### 解析
本題為原題邊長放大 $2$ 倍之相似圖形，面積放大為原來的 $2^2 = 4$ 倍：
$$s^2 = 4 \times \frac{256}{17} = \frac{1024}{17}$$

===

---
id: V3-272
sourceNumber: 272
volume: 3
chapter: 三角函數
questionType: 填充
category: 經典必考
topics: [極坐標, 三角形面積公式]
keywords: [極坐標, 夾角, 面積拼補]
difficulty: 3
needsReview: false
teacherTip: 計算極坐標上三點圍成的三角形面積，先將所有角度同減最小角以看清相對位置，再用原點 $O$ 分割成三個三角形加減即可。
---

## 原題
在極坐標上三點 $A[6, 113^\circ]$、$B[5, 143^\circ]$ 及 $C[4, 23^\circ]$，則 $\triangle ABC$ 的面積為 ______。

### 答案
$\frac{39}{2} - 5\sqrt{3}$

### 解析
設極點為 $O$，依極角大小排序為 $C(23^\circ)$、$A(113^\circ)$、$B(143^\circ)$，其夾角分別為：
$$\angle AOC = 113^\circ - 23^\circ = 90^\circ, \quad \angle AOB = 143^\circ - 113^\circ = 30^\circ, \quad \angle BOC = 143^\circ - 23^\circ = 120^\circ$$
分別計算三個以 $O$ 為頂點的三角形面積：
$$\triangle OAC = \frac{1}{2} \cdot 6 \cdot 4 \cdot \sin 90^\circ = 12$$
$$\triangle OAB = \frac{1}{2} \cdot 6 \cdot 5 \cdot \sin 30^\circ = \frac{15}{2}$$
$$\triangle OBC = \frac{1}{2} \cdot 5 \cdot 4 \cdot \sin 120^\circ = 5\sqrt{3}$$
因為 $\triangle OAC + \triangle OAB = \frac{39}{2} > 5\sqrt{3} = \triangle OBC$，故點 $A$ 在 $\triangle OBC$ 外部，所求面積為：
$$\triangle ABC = \triangle OAC + \triangle OAB - \triangle OBC = 12 + \frac{15}{2} - 5\sqrt{3} = \frac{39}{2} - 5\sqrt{3}$$

## 變體 A | 調整極徑與極角
在極坐標上三點 $A[4, 100^\circ]$、$B[6, 130^\circ]$ 及 $C[8, 10^\circ]$，則 $\triangle ABC$ 的面積為 ______。

### 答案
$22 - 12\sqrt{3}$

### 解析
夾角同樣為 $\angle AOC = 90^\circ$、$\angle AOB = 30^\circ$、$\angle BOC = 120^\circ$：
$$\triangle OAC = \frac{1}{2} \cdot 4 \cdot 8 \cdot \sin 90^\circ = 16, \quad \triangle OAB = \frac{1}{2} \cdot 4 \cdot 6 \cdot \sin 30^\circ = 6, \quad \triangle OBC = \frac{1}{2} \cdot 6 \cdot 8 \cdot \sin 120^\circ = 12\sqrt{3}$$
因為 $16 + 6 = 22 > 12\sqrt{3} \approx 20.78$，故：
$$\triangle ABC = 16 + 6 - 12\sqrt{3} = 22 - 12\sqrt{3}$$

## 變體 B | 改變夾角為 $60^\circ$ 與 $60^\circ$
在極坐標上三點 $A[8, 105^\circ]$、$B[4, 165^\circ]$ 及 $C[6, 45^\circ]$，則 $\triangle ABC$ 的面積為 ______。

### 答案
$14\sqrt{3}$

### 解析
夾角分別為 $\angle AOC = 60^\circ$、$\angle AOB = 60^\circ$、$\angle BOC = 120^\circ$：
$$\triangle OAC = \frac{1}{2} \cdot 8 \cdot 6 \cdot \sin 60^\circ = 12\sqrt{3}, \quad \triangle OAB = \frac{1}{2} \cdot 8 \cdot 4 \cdot \sin 60^\circ = 8\sqrt{3}, \quad \triangle OBC = \frac{1}{2} \cdot 4 \cdot 6 \cdot \sin 120^\circ = 6\sqrt{3}$$
故 $\triangle ABC = 12\sqrt{3} + 8\sqrt{3} - 6\sqrt{3} = 14\sqrt{3}$。

===

---
id: V3-273
sourceNumber: 273
volume: 3
chapter: 三角函數
questionType: 填充
category: 經典必考
topics: [半圓圓周角, 畢氏定理, 對稱配對求和]
keywords: [半圓等分點, 畢氏定理, 倒序相加]
difficulty: 2
needsReview: false
teacherTip: 直徑所對的圓周角必為 $90^\circ$，利用對稱性 $\overline{BP_k} = \overline{AP_{180-k}}$ 與倒序相加，完全不必逐項算三角函數。
---

## 原題
以直徑 $\overline{AB}$ 長為 $2$ 的半圓將其 $180$ 等分，其等分點分別為 $P_1, P_2, P_3, \dots, P_{179}$，那麼 $\sum_{k=1}^{179} \overline{AP_k}^2 =$ ______。

### 答案
$358$

### 解析
因為 $\overline{AB}$ 為半圓直徑，故對每個等分點 $P_k$ 皆有 $\angle AP_kB = 90^\circ$，由畢氏定理得：
$$\overline{AP_k}^2 + \overline{BP_k}^2 = \overline{AB}^2 = 2^2 = 4$$
又因半圓等分具有左右對稱性，$\overline{BP_k} = \overline{AP_{180-k}}$，故：
$$\overline{AP_k}^2 + \overline{AP_{180-k}}^2 = 4$$
設 $S = \sum_{k=1}^{179} \overline{AP_k}^2$，將原式倒序相加得：
$$2S = \sum_{k=1}^{179} \left(\overline{AP_k}^2 + \overline{AP_{180-k}}^2\right) = 179 \times 4$$
故 $S = 179 \times 2 = 358$。

## 變體 A | 改為直徑長 4、90 等分
以直徑 $\overline{AB}$ 長為 $4$ 的半圓將其 $90$ 等分，其等分點分別為 $P_1, P_2, \dots, P_{89}$，那麼 $\sum_{k=1}^{89} \overline{AP_k}^2 =$ ______。

### 答案
$712$

### 解析
每對對稱點滿足 $\overline{AP_k}^2 + \overline{AP_{90-k}}^2 = \overline{AB}^2 = 4^2 = 16$。
由倒序相加得：
$$S = \frac{89 \times 16}{2} = 89 \times 8 = 712$$

## 變體 B | 改為直徑長 6、100 等分
以直徑 $\overline{AB}$ 長為 $6$ 的半圓將其 $100$ 等分，其等分點分別為 $P_1, P_2, \dots, P_{99}$，那麼 $\sum_{k=1}^{99} \overline{AP_k}^2 =$ ______。

### 答案
$1782$

### 解析
每對對稱點滿足 $\overline{AP_k}^2 + \overline{AP_{100-k}}^2 = \overline{AB}^2 = 6^2 = 36$。
由倒序相加得：
$$S = \frac{99 \times 36}{2} = 99 \times 18 = 1782$$

===

---
id: V3-274
sourceNumber: 274
volume: 3
chapter: 三角函數
questionType: 填充
category: 觀念基礎
topics: [解三角形, 三角形面積, 特殊直角三角形]
keywords: [大角對大邊, 垂足分割, 特殊角]
difficulty: 2
needsReview: false
teacherTip: 遇到 $60^\circ$ 與 $45^\circ$ 時，從第三角 $C$ 作高 $\overline{CH} \perp \overline{AB}$，將三角形切分為 $30^\circ\text{-}60^\circ\text{-}90^\circ$ 與 $45^\circ\text{-}45^\circ\text{-}90^\circ$ 兩個直角三角形最快。
---

## 原題
在 $\triangle ABC$ 中，$\angle A = 60^\circ$，$\angle B = 45^\circ$，若 $\triangle ABC$ 的面積為 $12 + 4\sqrt{3}$，則其最小邊長為 ______。

### 答案
$4\sqrt{2}$

### 解析
因為 $\angle A = 60^\circ$、$\angle B = 45^\circ$，所以 $\angle C = 180^\circ - 60^\circ - 45^\circ = 75^\circ$。
由小角對小邊可知最小邊為 $\overline{AC}$（對邊 $b$）。

過 $C$ 作 $\overline{CH} \perp \overline{AB}$ 於 $H$，設 $\overline{AH} = t$（$t > 0$）：
- 在 $30^\circ\text{-}60^\circ\text{-}90^\circ$ 的 $\triangle ACH$ 中，$\overline{CH} = \sqrt{3}t$，$\overline{AC} = 2t$。
- 在 $45^\circ\text{-}45^\circ\text{-}90^\circ$ 的 $\triangle BCH$ 中，$\overline{BH} = \overline{CH} = \sqrt{3}t$。

因此 $\overline{AB} = (1 + \sqrt{3})t$，面積為：
$$\frac{1}{2} \cdot \overline{AB} \cdot \overline{CH} = \frac{1}{2}(1 + \sqrt{3})t \cdot \sqrt{3}t = \frac{3 + \sqrt{3}}{2}t^2 = 12 + 4\sqrt{3} = 4(3 + \sqrt{3})$$
解得 $t^2 = 8 \implies t = 2\sqrt{2}$。
故最小邊長為 $\overline{AC} = 2t = 4\sqrt{2}$。

## 變體 A | 改變面積為 $27 + 9\sqrt{3}$
在 $\triangle ABC$ 中，$\angle A = 60^\circ$，$\angle B = 45^\circ$，若 $\triangle ABC$ 的面積為 $27 + 9\sqrt{3}$，則其最小邊長為 ______。

### 答案
$6\sqrt{2}$

### 解析
同原題設 $\overline{AH} = t$，則面積為 $\frac{3 + \sqrt{3}}{2}t^2 = 9(3 + \sqrt{3})$，解得 $t^2 = 18 \implies t = 3\sqrt{2}$。
故最小邊長為 $\overline{AC} = 2t = 6\sqrt{2}$。

## 變體 B | 改變面積為 $6 + 2\sqrt{3}$
在 $\triangle ABC$ 中，$\angle A = 60^\circ$，$\angle B = 45^\circ$，若 $\triangle ABC$ 的面積為 $6 + 2\sqrt{3}$，則其最小邊長為 ______。

### 答案
$4$

### 解析
面積為 $\frac{3 + \sqrt{3}}{2}t^2 = 2(3 + \sqrt{3})$，解得 $t^2 = 4 \implies t = 2$。
故最小邊長為 $\overline{AC} = 2t = 4$。

===

---
id: V3-275
sourceNumber: 275
volume: 3
chapter: 平面向量
questionType: 填充
category: 觀念基礎
topics: [二元一次聯立方程組, 兩直線交點]
keywords: [交點坐標, 參數方程, 聯立解]
difficulty: 2
needsReview: false
teacherTip: 將交點條件 $x_0 = 2y_0$ 直接代入兩條直線方程式，即可化為關於 $m$ 與 $y_0$ 的比例式快速解出 $m$。
---

## 原題
在坐標平面上，兩直線 $L_1: (2m+1)x + 5my + 5 = 0$ 與 $L_2: (3m+2)x - (m+2)y + 3 = 0$ 交於點 $(x_0, y_0)$，且 $x_0 = 2y_0$，則實數 $m =$ ______，點 $(x_0, y_0) =$ ______。

### 答案
$m = 2$，點 $(x_0, y_0) = \left(-\frac{1}{2}, -\frac{1}{4}\right)$

### 解析
將 $x_0 = 2y_0$ 分別代入 $L_1$ 與 $L_2$：
- $L_1$: $(2m+1)(2y_0) + 5my_0 + 5 = 0 \implies (9m + 2)y_0 = -5$
- $L_2$: $(3m+2)(2y_0) - (m+2)y_0 + 3 = 0 \implies (5m + 2)y_0 = -3$

因為 $y_0 \neq 0$，將兩式相除消去 $y_0$：
$$\frac{9m + 2}{5m + 2} = \frac{5}{3} \implies 27m + 6 = 25m + 10 \implies 2m = 4 \implies m = 2$$
代回 $(9m + 2)y_0 = -5$ 得 $20y_0 = -5 \implies y_0 = -\frac{1}{4}$，進而 $x_0 = 2y_0 = -\frac{1}{2}$。
故 $m = 2$，點 $(x_0, y_0) = \left(-\frac{1}{2}, -\frac{1}{4}\right)$。

## 變體 A | 改為 $x_0 = y_0$ 與新直線係數
在坐標平面上，兩直線 $L_1: (2m+1)x + (m+2)y - 12 = 0$ 與 $L_2: (m+3)x - 2my - 4 = 0$ 交於點 $(x_0, y_0)$，且 $x_0 = y_0$，則實數 $m =$ ______，點 $(x_0, y_0) =$ ______。

### 答案
$m = 1$，點 $(x_0, y_0) = (2, 2)$

### 解析
將 $x_0 = y_0$ 代入兩式：
- $L_1$: $(3m + 3)y_0 = 12 \implies (m + 1)y_0 = 4$
- $L_2$: $(3 - m)y_0 = 4$

比較兩式得 $m + 1 = 3 - m \implies m = 1$，代回得 $2y_0 = 4 \implies y_0 = 2$，故 $(x_0, y_0) = (2, 2)$。

## 變體 B | 改為 $x_0 = -y_0$ 與新直線係數
在坐標平面上，兩直線 $L_1: (2m+1)x + (3m+2)y - 6 = 0$ 與 $L_2: (m+2)x + (3m+1)y - 9 = 0$ 交於點 $(x_0, y_0)$，且 $x_0 = -y_0$，則實數 $m =$ ______，點 $(x_0, y_0) =$ ______。

### 答案
$m = 5$，點 $(x_0, y_0) = (-1, 1)$

### 解析
將 $x_0 = -y_0$ 代入兩式：
- $L_1$: $(m + 1)y_0 = 6$
- $L_2$: $(2m - 1)y_0 = 9$

兩式相除得 $\frac{m + 1}{2m - 1} = \frac{6}{9} = \frac{2}{3} \implies 3m + 3 = 4m - 2 \implies m = 5$。
代回得 $6y_0 = 6 \implies y_0 = 1$，$x_0 = -1$，故 $(x_0, y_0) = (-1, 1)$。

===

---
id: V3-276
sourceNumber: 276
volume: 3
chapter: 三角函數
questionType: 填充
category: 進階綜合
topics: [同心圓與切線, 和角與差角公式, 弦長公式]
keywords: [同心圓, 切線弦, 圓心角, 正弦和差]
difficulty: 4
needsReview: false
teacherTip: 圓上的弦長比等於對應圓心角一半的正弦比：$\frac{\overline{BD}}{\overline{AC}} = \frac{\sin(60^\circ + \alpha)}{\sin(60^\circ - \alpha)}$，再以和差角公式展開即可輕鬆算出比值。
---

## 原題
如右圖，大小兩個同心圓，其半徑分別為 $\sqrt{37}$ 與 $5$，且 $O$ 為圓心，$P, Q$ 是小圓上兩點，以 $P, Q$ 為切點作小圓的兩切線，分別與大圓交於 $A, B$ 兩點及 $C, D$ 兩點，若 $\angle POQ = \frac{2\pi}{3}$，則 $\frac{\overline{BD}}{\overline{AC}}$ 的值為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><circle cx="125.0" cy="82.5" r="64.0" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="125.0" cy="82.5" r="52.6" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="88.6" y1="29.9" x2="161.4" y2="29.9" stroke="currentColor" stroke-width="1.5"/><line x1="61.2" y1="77.2" x2="97.7" y2="140.4" stroke="currentColor" stroke-width="1.5"/><line x1="125.0" y1="82.5" x2="125.0" y2="29.9" stroke="currentColor" stroke-width="1.2"/><line x1="125.0" y1="82.5" x2="79.4" y2="108.8" stroke="currentColor" stroke-width="1.2"/><circle cx="125.0" cy="82.5" r="2" fill="currentColor"/><text x="131.0" y="86.5" fill="currentColor" font-size="11">O</text><text x="121.0" y="23.9" fill="currentColor" font-size="11">P</text><text x="66.4" y="118.8" fill="currentColor" font-size="11">Q</text><text x="76.6" y="31.9" fill="currentColor" font-size="11">A</text><text x="166.4" y="31.9" fill="currentColor" font-size="11">B</text><text x="48.2" y="83.2" fill="currentColor" font-size="11">C</text><text x="102.7" y="150.4" fill="currentColor" font-size="11">D</text></svg>

### 答案
$\frac{7}{3}$

### 解析
在直角 $\triangle OPA$ 中，$\overline{OP} = 5$，$\overline{OA} = \sqrt{37}$，由畢氏定理得：
$$\overline{AP} = \sqrt{37 - 25} = \sqrt{12} = 2\sqrt{3}$$
設 $\angle AOP = \angle BOP = \angle COQ = \angle DOQ = \alpha$，則：
$$\cos\alpha = \frac{5}{\sqrt{37}}, \quad \sin\alpha = \frac{2\sqrt{3}}{\sqrt{37}}$$
由圖形對稱位置，已知 $\angle POQ = 120^\circ$，故兩條弦所對的圓心角分別為：
$$\angle AOC = 120^\circ - 2\alpha, \quad \angle BOD = 120^\circ + 2\alpha$$
在大圓中，弦長 $\overline{AC} = 2R\sin\frac{\angle AOC}{2}$、$\overline{BD} = 2R\sin\frac{\angle BOD}{2}$，故：
$$\frac{\overline{BD}}{\overline{AC}} = \frac{\sin(60^\circ + \alpha)}{\sin(60^\circ - \alpha)} = \frac{\frac{\sqrt{3}}{2}\cos\alpha + \frac{1}{2}\sin\alpha}{\frac{\sqrt{3}}{2}\cos\alpha - \frac{1}{2}\sin\alpha} = \frac{\sqrt{3} \cdot 5 + 2\sqrt{3}}{\sqrt{3} \cdot 5 - 2\sqrt{3}} = \frac{7\sqrt{3}}{3\sqrt{3}} = \frac{7}{3}$$

## 變體 A | 改變半徑為 $2\sqrt{7}$ 與 $4$
如右圖，大小兩個同心圓，其半徑分別為 $2\sqrt{7}$ 與 $4$，且 $O$ 為圓心，$P, Q$ 是小圓上兩點，以 $P, Q$ 為切點作小圓的兩切線，分別與大圓交於 $A, B$ 兩點及 $C, D$ 兩點，若 $\angle POQ = \frac{2\pi}{3}$，則 $\frac{\overline{BD}}{\overline{AC}}$ 的值為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><circle cx="125.0" cy="82.5" r="64.0" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="125.0" cy="82.5" r="48.4" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="83.1" y1="34.1" x2="166.9" y2="34.1" stroke="currentColor" stroke-width="1.5"/><line x1="62.2" y1="70.4" x2="104.1" y2="143.0" stroke="currentColor" stroke-width="1.5"/><line x1="125.0" y1="82.5" x2="125.0" y2="34.1" stroke="currentColor" stroke-width="1.2"/><line x1="125.0" y1="82.5" x2="83.1" y2="106.7" stroke="currentColor" stroke-width="1.2"/><circle cx="125.0" cy="82.5" r="2" fill="currentColor"/><text x="131.0" y="86.5" fill="currentColor" font-size="11">O</text><text x="121.0" y="28.1" fill="currentColor" font-size="11">P</text><text x="70.1" y="116.7" fill="currentColor" font-size="11">Q</text><text x="71.1" y="36.1" fill="currentColor" font-size="11">A</text><text x="171.9" y="36.1" fill="currentColor" font-size="11">B</text><text x="49.2" y="76.4" fill="currentColor" font-size="11">C</text><text x="109.1" y="153.0" fill="currentColor" font-size="11">D</text></svg>

### 答案
$3$

### 解析
切線半弦長 $\overline{AP} = \sqrt{(2\sqrt{7})^2 - 4^2} = \sqrt{12} = 2\sqrt{3}$。
同理可得：
$$\frac{\overline{BD}}{\overline{AC}} = \frac{\sqrt{3} \cdot 4 + 2\sqrt{3}}{\sqrt{3} \cdot 4 - 2\sqrt{3}} = \frac{6\sqrt{3}}{2\sqrt{3}} = 3$$

## 變體 B | 改變半徑為 $2\sqrt{3}$ 與 $3$
如右圖，大小兩個同心圓，其半徑分別為 $2\sqrt{3}$ 與 $3$，且 $O$ 為圓心，$P, Q$ 是小圓上兩點，以 $P, Q$ 為切點作小圓的兩切線，分別與大圓交於 $A, B$ 兩點及 $C, D$ 兩點，若 $\angle POQ = \frac{2\pi}{3}$，則 $\frac{\overline{BD}}{\overline{AC}}$ 的值為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><circle cx="125.0" cy="82.5" r="64.0" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="125.0" cy="82.5" r="55.4" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="93.0" y1="27.1" x2="157.0" y2="27.1" stroke="currentColor" stroke-width="1.5"/><line x1="61.0" y1="82.5" x2="93.0" y2="137.9" stroke="currentColor" stroke-width="1.5"/><line x1="125.0" y1="82.5" x2="125.0" y2="27.1" stroke="currentColor" stroke-width="1.2"/><line x1="125.0" y1="82.5" x2="77.0" y2="110.2" stroke="currentColor" stroke-width="1.2"/><circle cx="125.0" cy="82.5" r="2" fill="currentColor"/><text x="131.0" y="86.5" fill="currentColor" font-size="11">O</text><text x="121.0" y="21.1" fill="currentColor" font-size="11">P</text><text x="64.0" y="120.2" fill="currentColor" font-size="11">Q</text><text x="81.0" y="29.1" fill="currentColor" font-size="11">A</text><text x="162.0" y="29.1" fill="currentColor" font-size="11">B</text><text x="48.0" y="88.5" fill="currentColor" font-size="11">C</text><text x="98.0" y="147.9" fill="currentColor" font-size="11">D</text></svg>

### 答案
$2$

### 解析
切線半弦長 $\overline{AP} = \sqrt{(2\sqrt{3})^2 - 3^2} = \sqrt{3}$。
同理可得：
$$\frac{\overline{BD}}{\overline{AC}} = \frac{\sqrt{3} \cdot 3 + \sqrt{3}}{\sqrt{3} \cdot 3 - \sqrt{3}} = \frac{4\sqrt{3}}{2\sqrt{3}} = 2$$

===

---
id: V3-277
sourceNumber: 277
volume: 3
chapter: 三角函數
questionType: 填充
category: 經典必考
topics: [直角三角形母子相似, 相似三角形, 面積比]
keywords: [雙直角三角形, 對角線交點, 相似比]
difficulty: 3
needsReview: false
teacherTip: 過點 $C$ 作 $\overline{CH} \perp \overline{BD}$ 於 $H$，利用 $\triangle ADE \sim \triangle CHE$ 即可直接以相似比求出 $\overline{DE}$。
---

## 原題
四邊形 $ABCD$ 是由兩個直角三角形所組成，其中 $\overline{AB} = 17$，$\overline{BC} = 12$，$\overline{CD} = 9$，且 $\overline{DA} = 8$，其中 $\angle BCD = \angle BDA = 90^\circ$，若 $\overline{AC}$ 與 $\overline{BD}$ 交於點 $E$，則 $\overline{DE}$ 的長為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><polygon points="134.7,20.0 76.3,145.0 173.7,145.0 173.7,71.9" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="76.3" y1="145.0" x2="173.7" y2="71.9" stroke="currentColor" stroke-width="1.3"/><line x1="134.7" y1="20.0" x2="173.7" y2="145.0" stroke="currentColor" stroke-width="1.3"/><polyline points="166.7,145.0 166.7,138.0 173.7,138.0" fill="none" stroke="currentColor" stroke-width="1.1"/><polyline points="169.5,66.3 163.9,70.5 168.1,76.1" fill="none" stroke="currentColor" stroke-width="1.1"/><text x="130.7" y="14.0" fill="currentColor" font-size="12">A</text><text x="63.3" y="150.0" fill="currentColor" font-size="12">B</text><text x="178.7" y="150.0" fill="currentColor" font-size="12">C</text><text x="179.7" y="73.9" fill="currentColor" font-size="12">D</text><text x="143.2" y="97.8" fill="currentColor" font-size="11">E</text><text x="89.5" y="82.5" fill="currentColor" font-size="10">17</text><text x="125.0" y="159.0" fill="currentColor" font-size="10" text-anchor="middle">12</text><text x="181.7" y="112.5" fill="currentColor" font-size="10">9</text><text x="162.2" y="44.0" fill="currentColor" font-size="10">8</text></svg>

### 答案
$\frac{54}{19}$

### 解析
在直角 $\triangle BCD$ 中，$\overline{BD} = \sqrt{12^2 + 9^2} = 15$（亦符合 $15^2 + 8^2 = 17^2$）。
過點 $C$ 作 $\overline{CH} \perp \overline{BD}$ 於 $H$，由直角 $\triangle BCD$ 的母子相似性質得：
$$\overline{CH} = \frac{\overline{BC} \cdot \overline{CD}}{\overline{BD}} = \frac{12 \times 9}{15} = \frac{36}{5}, \quad \overline{DH} = \frac{\overline{CD}^2}{\overline{BD}} = \frac{9^2}{15} = \frac{27}{5}$$
因為 $\overline{AD} \perp \overline{BD}$ 且 $\overline{CH} \perp \overline{BD}$，所以 $\overline{AD} \parallel \overline{CH}$，故 $\triangle ADE \sim \triangle CHE$：
$$\frac{\overline{DE}}{\overline{HE}} = \frac{\overline{AD}}{\overline{CH}} = \frac{8}{\frac{36}{5}} = \frac{40}{36} = \frac{10}{9}$$
因此 $\overline{DE} = \overline{DH} \cdot \frac{10}{10 + 9} = \frac{27}{5} \cdot \frac{10}{19} = \frac{54}{19}$。

## 變體 A | 改為 $(6, 8, 10)$ 與 $(10, 24, 26)$ 雙直角三角形
四邊形 $ABCD$ 是由兩個直角三角形所組成，其中 $\overline{AB} = 26$，$\overline{BC} = 8$，$\overline{CD} = 6$，且 $\overline{DA} = 24$，其中 $\angle BCD = \angle BDA = 90^\circ$，若 $\overline{AC}$ 與 $\overline{BD}$ 交於點 $E$，則 $\overline{DE}$ 的長為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><polygon points="89.3,20.0 121.0,145.0 160.7,145.0 160.7,115.2" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="121.0" y1="145.0" x2="160.7" y2="115.2" stroke="currentColor" stroke-width="1.3"/><line x1="89.3" y1="20.0" x2="160.7" y2="145.0" stroke="currentColor" stroke-width="1.3"/><polyline points="153.7,145.0 153.7,138.0 160.7,138.0" fill="none" stroke="currentColor" stroke-width="1.1"/><polyline points="156.5,109.6 150.9,113.8 155.1,119.4" fill="none" stroke="currentColor" stroke-width="1.1"/><text x="85.3" y="14.0" fill="currentColor" font-size="12">A</text><text x="108.0" y="150.0" fill="currentColor" font-size="12">B</text><text x="165.7" y="150.0" fill="currentColor" font-size="12">C</text><text x="166.7" y="117.2" fill="currentColor" font-size="12">D</text><text x="136.8" y="136.2" fill="currentColor" font-size="11">E</text><text x="89.2" y="82.5" fill="currentColor" font-size="10">26</text><text x="140.9" y="159.0" fill="currentColor" font-size="10" text-anchor="middle">8</text><text x="168.7" y="134.1" fill="currentColor" font-size="10">6</text><text x="133.0" y="65.6" fill="currentColor" font-size="10">24</text></svg>

### 答案
$3$

### 解析
$\overline{BD} = \sqrt{8^2 + 6^2} = 10$。作 $\overline{CH} \perp \overline{BD}$ 於 $H$，得：
$$\overline{CH} = \frac{8 \times 6}{10} = \frac{24}{5}, \quad \overline{DH} = \frac{6^2}{10} = \frac{18}{5}$$
由 $\triangle ADE \sim \triangle CHE$ 得 $\frac{\overline{DE}}{\overline{HE}} = \frac{24}{\frac{24}{5}} = \frac{5}{1}$，故：
$$\overline{DE} = \frac{18}{5} \cdot \frac{5}{6} = 3$$

## 變體 B | 改為 $(3, 4, 5)$ 與 $(5, 12, 13)$ 雙直角三角形
四邊形 $ABCD$ 是由兩個直角三角形所組成，其中 $\overline{AB} = 13$，$\overline{BC} = 4$，$\overline{CD} = 3$，且 $\overline{DA} = 12$，其中 $\angle BCD = \angle BDA = 90^\circ$，若 $\overline{AC}$ 與 $\overline{BD}$ 交於點 $E$，則 $\overline{DE}$ 的長為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><polygon points="89.3,20.0 121.0,145.0 160.7,145.0 160.7,115.2" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="121.0" y1="145.0" x2="160.7" y2="115.2" stroke="currentColor" stroke-width="1.3"/><line x1="89.3" y1="20.0" x2="160.7" y2="145.0" stroke="currentColor" stroke-width="1.3"/><polyline points="153.7,145.0 153.7,138.0 160.7,138.0" fill="none" stroke="currentColor" stroke-width="1.1"/><polyline points="156.5,109.6 150.9,113.8 155.1,119.4" fill="none" stroke="currentColor" stroke-width="1.1"/><text x="85.3" y="14.0" fill="currentColor" font-size="12">A</text><text x="108.0" y="150.0" fill="currentColor" font-size="12">B</text><text x="165.7" y="150.0" fill="currentColor" font-size="12">C</text><text x="166.7" y="117.2" fill="currentColor" font-size="12">D</text><text x="136.8" y="136.2" fill="currentColor" font-size="11">E</text><text x="89.2" y="82.5" fill="currentColor" font-size="10">13</text><text x="140.9" y="159.0" fill="currentColor" font-size="10" text-anchor="middle">4</text><text x="168.7" y="134.1" fill="currentColor" font-size="10">3</text><text x="133.0" y="65.6" fill="currentColor" font-size="10">12</text></svg>

### 答案
$\frac{3}{2}$

### 解析
$\overline{BD} = \sqrt{4^2 + 3^2} = 5$。作 $\overline{CH} \perp \overline{BD}$ 於 $H$，得 $\overline{CH} = \frac{12}{5}$、$\overline{DH} = \frac{9}{5}$。
由 $\triangle ADE \sim \triangle CHE$ 得 $\frac{\overline{DE}}{\overline{HE}} = \frac{12}{\frac{12}{5}} = \frac{5}{1}$，故：
$$\overline{DE} = \frac{9}{5} \cdot \frac{5}{6} = \frac{3}{2}$$

===

---
id: V3-278
sourceNumber: 278
volume: 3
chapter: 平面向量
questionType: 填充
category: 觀念基礎
topics: [向量坐標化, 正射影長, 向量內積]
keywords: [單位正交基底, 正射影長, 內積]
difficulty: 2
needsReview: false
teacherTip: 看到 $|\vec{a}| = |\vec{b}| = 1$ 且 $\vec{a} \perp \vec{b}$，直接令 $\vec{a} = (1, 0)$、$\vec{b} = (0, 1)$ 坐標化，代入正射影長公式 $\frac{|\vec{u} \cdot \vec{v}|}{|\vec{v}|}$ 最快。
---

## 原題
設平面上兩向量 $\vec{a}, \vec{b}$ 滿足 $|\vec{a}| = |\vec{b}| = 1$，且 $\vec{a} \perp \vec{b}$，令 $\vec{u} = \sqrt{3}\vec{a} + 3\vec{b}$，$\vec{v} = -\vec{a} + \sqrt{2}\vec{b}$，則 $\vec{u}$ 在 $\vec{v}$ 上的正射影長為 ______。

### 答案
$\sqrt{6} - 1$

### 解析
因為 $|\vec{a}| = |\vec{b}| = 1$ 且 $\vec{a} \perp \vec{b}$，可坐標化令 $\vec{a} = (1, 0)$、$\vec{b} = (0, 1)$，則：
$$\vec{u} = (\sqrt{3}, 3), \quad \vec{v} = (-1, \sqrt{2})$$
計算內積與長度：
$$\vec{u} \cdot \vec{v} = -\sqrt{3} + 3\sqrt{2}, \quad |\vec{v}| = \sqrt{(-1)^2 + (\sqrt{2})^2} = \sqrt{3}$$
因為 $3\sqrt{2} = \sqrt{18} > \sqrt{3}$，故正射影長為：
$$\frac{|\vec{u} \cdot \vec{v}|}{|\vec{v}|} = \frac{3\sqrt{2} - \sqrt{3}}{\sqrt{3}} = \sqrt{6} - 1$$

## 變體 A | 改為整數係數向量
設平面上兩向量 $\vec{a}, \vec{b}$ 滿足 $|\vec{a}| = |\vec{b}| = 1$，且 $\vec{a} \perp \vec{b}$，令 $\vec{u} = 2\vec{a} + 4\vec{b}$，$\vec{v} = -\vec{a} + 2\vec{b}$，則 $\vec{u}$ 在 $\vec{v}$ 上的正射影長為 ______。

### 答案
$\frac{6\sqrt{5}}{5}$

### 解析
令 $\vec{u} = (2, 4)$、$\vec{v} = (-1, 2)$，則 $\vec{u} \cdot \vec{v} = -2 + 8 = 6$，$|\vec{v}| = \sqrt{1 + 4} = \sqrt{5}$。
故正射影長為：
$$\frac{|6|}{\sqrt{5}} = \frac{6\sqrt{5}}{5}$$

## 變體 B | 改變根式係數
設平面上兩向量 $\vec{a}, \vec{b}$ 滿足 $|\vec{a}| = |\vec{b}| = 1$，且 $\vec{a} \perp \vec{b}$，令 $\vec{u} = \sqrt{2}\vec{a} + 2\vec{b}$，$\vec{v} = -\vec{a} + \sqrt{3}\vec{b}$，則 $\vec{u}$ 在 $\vec{v}$ 上的正射影長為 ______。

### 答案
$\sqrt{3} - \frac{\sqrt{2}}{2}$

### 解析
令 $\vec{u} = (\sqrt{2}, 2)$、$\vec{v} = (-1, \sqrt{3})$，則 $\vec{u} \cdot \vec{v} = 2\sqrt{3} - \sqrt{2} > 0$，$|\vec{v}| = \sqrt{1 + 3} = 2$。
故正射影長為：
$$\frac{2\sqrt{3} - \sqrt{2}}{2} = \sqrt{3} - \frac{\sqrt{2}}{2}$$

===

---
id: V3-279
sourceNumber: 279
volume: 3
chapter: 三角函數
questionType: 填充
category: 經典必考
topics: [和角公式, 正三角形面積, 平行線間距]
keywords: [正三角形, 三條平行線, 邊長, 面積]
difficulty: 3
needsReview: false
teacherTip: 正三角形三頂點落在距離為 $h_1, h_2$ 的三條平行線上，可記住結論：邊長平方 $a^2 = \frac{4}{3}(h_1^2 + h_1h_2 + h_2^2)$，面積為 $\frac{\sqrt{3}}{3}(h_1^2 + h_1h_2 + h_2^2)$。
---

## 原題
如右圖，正 $\triangle ABC$ 的三頂點分別在兩兩互相平行的直線 $L_1, L_2, L_3$，若 $L_1$ 與 $L_2$ 的距離為 $4$，且 $L_2$ 與 $L_3$ 的距離為 $1$，則 $\triangle ABC$ 的面積為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><line x1="25" y1="25.0" x2="225" y2="25.0" stroke="currentColor" stroke-width="1.1"/><line x1="25" y1="117.0" x2="225" y2="117.0" stroke="currentColor" stroke-width="1.1"/><line x1="25" y1="140.0" x2="225" y2="140.0" stroke="currentColor" stroke-width="1.1"/><polygon points="105.1,25.0 65.2,140.0 184.8,117.0" fill="none" stroke="currentColor" stroke-width="1.7"/><text x="230" y="29.0" fill="currentColor" font-size="11">L₁</text><text x="230" y="121.0" fill="currentColor" font-size="11">L₂</text><text x="230" y="144.0" fill="currentColor" font-size="11">L₃</text><text x="101.1" y="19.0" fill="currentColor" font-size="12">A</text><text x="61.2" y="154.0" fill="currentColor" font-size="12">B</text><text x="190.8" y="112.0" fill="currentColor" font-size="12">C</text></svg>

### 答案
$7\sqrt{3}$

### 解析
設正 $\triangle ABC$ 的邊長為 $a$，且 $\overline{BC}$ 與 $L_3$ 的夾角為 $\theta$（$0^\circ < \theta < 90^\circ$），則 $\overline{AB}$ 與 $L_3$ 的夾角為 $\theta + 60^\circ$。
由平行線間距可得：
$$a\sin\theta = 1, \quad a\sin(\theta + 60^\circ) = 4 + 1 = 5$$
將第二式展開：
$$a\left(\frac{1}{2}\sin\theta + \frac{\sqrt{3}}{2}\cos\theta\right) = 5 \implies \frac{1}{2} + \frac{\sqrt{3}}{2}a\cos\theta = 5 \implies a\cos\theta = \frac{9}{\sqrt{3}} = 3\sqrt{3}$$
利用 $(a\sin\theta)^2 + (a\cos\theta)^2 = a^2$：
$$a^2 = 1^2 + (3\sqrt{3})^2 = 1 + 27 = 28$$
故正 $\triangle ABC$ 的面積為：
$$\frac{\sqrt{3}}{4}a^2 = \frac{\sqrt{3}}{4} \times 28 = 7\sqrt{3}$$

## 變體 A | 改變平行線距離為 3 與 2
如右圖，正 $\triangle ABC$ 的三頂點分別在兩兩互相平行的直線 $L_1, L_2, L_3$，若 $L_1$ 與 $L_2$ 的距離為 $3$，且 $L_2$ 與 $L_3$ 的距離為 $2$，則 $\triangle ABC$ 的面積為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><line x1="25" y1="25.0" x2="225" y2="25.0" stroke="currentColor" stroke-width="1.1"/><line x1="25" y1="94.0" x2="225" y2="94.0" stroke="currentColor" stroke-width="1.1"/><line x1="25" y1="140.0" x2="225" y2="140.0" stroke="currentColor" stroke-width="1.1"/><polygon points="85.2,25.0 71.9,140.0 178.1,94.0" fill="none" stroke="currentColor" stroke-width="1.7"/><text x="230" y="29.0" fill="currentColor" font-size="11">L₁</text><text x="230" y="98.0" fill="currentColor" font-size="11">L₂</text><text x="230" y="144.0" fill="currentColor" font-size="11">L₃</text><text x="81.2" y="19.0" fill="currentColor" font-size="12">A</text><text x="67.9" y="154.0" fill="currentColor" font-size="12">B</text><text x="184.1" y="89.0" fill="currentColor" font-size="12">C</text></svg>

### 答案
$\frac{19\sqrt{3}}{3}$

### 解析
設 $a\sin\theta = 2$，$a\sin(\theta + 60^\circ) = 5$，展開得：
$$\frac{1}{2}(2) + \frac{\sqrt{3}}{2}a\cos\theta = 5 \implies a\cos\theta = \frac{8}{\sqrt{3}}$$
因此 $a^2 = 2^2 + \frac{64}{3} = \frac{76}{3}$，面積為 $\frac{\sqrt{3}}{4} \cdot \frac{76}{3} = \frac{19\sqrt{3}}{3}$。

## 變體 B | 改變平行線距離為 5 與 2
如右圖，正 $\triangle ABC$ 的三頂點分別在兩兩互相平行的直線 $L_1, L_2, L_3$，若 $L_1$ 與 $L_2$ 的距離為 $5$，且 $L_2$ 與 $L_3$ 的距離為 $2$，則 $\triangle ABC$ 的面積為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><line x1="25" y1="25.0" x2="225" y2="25.0" stroke="currentColor" stroke-width="1.1"/><line x1="25" y1="107.1" x2="225" y2="107.1" stroke="currentColor" stroke-width="1.1"/><line x1="25" y1="140.0" x2="225" y2="140.0" stroke="currentColor" stroke-width="1.1"/><polygon points="96.5,25.0 68.1,140.0 181.9,107.1" fill="none" stroke="currentColor" stroke-width="1.7"/><text x="230" y="29.0" fill="currentColor" font-size="11">L₁</text><text x="230" y="111.1" fill="currentColor" font-size="11">L₂</text><text x="230" y="144.0" fill="currentColor" font-size="11">L₃</text><text x="92.5" y="19.0" fill="currentColor" font-size="12">A</text><text x="64.1" y="154.0" fill="currentColor" font-size="12">B</text><text x="187.9" y="102.1" fill="currentColor" font-size="12">C</text></svg>

### 答案
$13\sqrt{3}$

### 解析
設 $a\sin\theta = 2$，$a\sin(\theta + 60^\circ) = 7$，展開得：
$$\frac{1}{2}(2) + \frac{\sqrt{3}}{2}a\cos\theta = 7 \implies a\cos\theta = \frac{12}{\sqrt{3}} = 4\sqrt{3}$$
因此 $a^2 = 2^2 + (4\sqrt{3})^2 = 4 + 48 = 52$，面積為 $\frac{\sqrt{3}}{4} \times 52 = 13\sqrt{3}$。

===

---
id: V3-280
sourceNumber: 280
volume: 3
chapter: 指對數函數
questionType: 填充
category: 素養應用
topics: [指數不等式, 常用對數應用]
keywords: [濾水器, 殘留比例, 至少次數]
difficulty: 2
needsReview: false
teacherTip: 「祛除 $20\%$」代表每次殘留 $80\% = 0.8$；取常用對數後兩邊同除以負數時，務必記得不等號要變向。
---

## 原題
有一簡易濾水器，每次過濾水都可以祛除水中 $20\%$ 的雜質，若要使一桶水中的雜質降到原來的 $1\%$（或以下），則至少要反復過濾 ______ 次。

### 答案
$21$

### 解析
每次過濾後殘留原雜質的 $1 - 20\% = 0.8$。設至少需過濾 $n$ 次，則：
$$(0.8)^n \le 0.01$$
兩邊取常用對數：
$$n \log 0.8 \le \log 0.01 = -2$$
其中 $\log 0.8 = 3\log 2 - 1 \approx 3(0.3010) - 1 = -0.0970$，代入不等式（同除以負數需變號）：
$$n \ge \frac{-2}{-0.0970} \approx 20.62$$
（精確值約 $20.64$），故至少要反復過濾 $21$ 次。

## 變體 A | 每次祛除 25% 的雜質
有一簡易濾水器，每次過濾水都可以祛除水中 $25\%$ 的雜質，若要使一桶水中的雜質降到原來的 $1\%$（或以下），則至少要反復過濾 ______ 次。

### 答案
$17$

### 解析
每次過濾後殘留 $0.75 = \frac{3}{4}$，依題意 $(0.75)^n \le 0.01$。
取常用對數得 $n(\log 3 - 2\log 2) \le -2$，其中 $\log 3 - 2\log 2 \approx 0.4771 - 0.6020 = -0.1249$，故：
$$n \ge \frac{2}{0.1249} \approx 16.01$$
因此至少要過濾 $17$ 次。

## 變體 B | 每次祛除 30%，降至 0.1% 以下
有一簡易濾水器，每次過濾水都可以祛除水中 $30\%$ 的雜質，若要使一桶水中的雜質降到原來的 $0.1\%$（或以下），則至少要反復過濾 ______ 次。

### 答案
$20$

### 解析
每次過濾後殘留 $0.7$，依題意 $(0.7)^n \le 0.001$。
取常用對數得 $n(\log 7 - 1) \le -3$，其中 $\log 7 - 1 \approx 0.8451 - 1 = -0.1549$，故：
$$n \ge \frac{3}{0.1549} \approx 19.37$$
因此至少要過濾 $20$ 次。

===

---
id: V3-281
sourceNumber: 281
volume: 3
chapter: 指對數函數
questionType: 多選
category: 經典必考
topics: [對數函數圖形, 凹性與割線, 函數值域]
keywords: [對數函數, 嚴格遞增, 凹口向下, 交點個數]
difficulty: 3
needsReview: false
teacherTip: 底數大於 $1$ 且係數 $a > 0$ 的對數函數為嚴格遞增且「凹口向下」，在兩交點 $(0, 0)$ 與 $(100, 100)$ 之間，曲線恆位於直線 $y = x$ 的上方。
---

## 原題
設 $a, b$ 為實數，且函數 $f(x) = a \cdot \log_{101}(x + b)$，滿足 $f(0) = 0$，且 $f(100) = 100$，請選出正確選項：______。

### 選項
- (1) $b = 1$
- (2) $a = 100$
- (3) 函數 $y = f(x)$ 的圖形與直線 $y = x$ 有相異二交點
- (4) 若 $f(p) = 90$，則 $p > 90$
- (5) 存在實數 $t$，使得 $f(t) = -70$

### 答案
(1)(2)(3)(5)

### 解析
1. 由 $f(0) = a \log_{101} b = 0$，且因 $f(100) = 100 \neq 0$ 知 $a \neq 0$，故 $\log_{101} b = 0 \implies b = 1$，**(1) 正確**。
2. 代入 $f(100) = a \log_{101}(100 + 1) = a \log_{101} 101 = a = 100$，**(2) 正確**。
3. 函數 $f(x) = 100 \log_{101}(x + 1)$ 的底數 $101 > 1$ 且 $a = 100 > 0$，故圖形嚴格遞增且凹口向下。直線與嚴格凹函數至多有 $2$ 個交點，而 $y = f(x)$ 與 $y = x$ 已知交於 $(0, 0)$ 與 $(100, 100)$，故恰有相異二交點，**(3) 正確**。
4. 因為 $y = f(x)$ 凹口向下且通過 $(0, 0)$ 與 $(100, 100)$，在區間 $(0, 100)$ 上恆有 $f(x) > x$。特別地 $f(90) > 90 = f(p)$，又 $f$ 嚴格遞增，故 $p < 90$，**(4) 錯誤**。
5. 對數函數的值域為所有實數 $\mathbb{R}$，取 $t = 101^{-0.7} - 1 > -1$ 即可滿足 $f(t) = -70$，**(5) 正確**。

故選 (1)(2)(3)(5)。

## 變體 A | 改變底數為 51 與條件 $f(50) = 50$
設 $a, b$ 為實數，且函數 $f(x) = a \cdot \log_{51}(x + b)$，滿足 $f(0) = 0$，且 $f(50) = 50$，請選出正確選項：______。

### 選項
- (1) $b = 1$
- (2) $a = 50$
- (3) 函數 $y = f(x)$ 的圖形與直線 $y = x$ 有相異二交點
- (4) 若 $f(p) = 40$，則 $p > 40$
- (5) 存在實數 $t$，使得 $f(t) = -30$

### 答案
(1)(2)(3)(5)

### 解析
由 $f(0) = 0$ 得 $b = 1$，由 $f(50) = a\log_{51} 51 = 50$ 得 $a = 50$，故 (1)(2) 正確。
$f(x) = 50\log_{51}(x+1)$ 嚴格遞增且凹口向下，與 $y = x$ 恰交於 $(0, 0)$ 與 $(50, 50)$，故 (3) 正確。
在 $(0, 50)$ 內 $f(x) > x$，故 $f(40) > 40 = f(p) \implies p < 40$，(4) 錯誤。
值域為 $\mathbb{R}$，故 (5) 正確。選 (1)(2)(3)(5)。

## 變體 B | 改為常用對數 $\log_{10}(x + b)$ 並調整選項敘述
設 $a, b$ 為實數，且函數 $f(x) = a \cdot \log_{10}(x + b)$，滿足 $f(0) = 0$，且 $f(9) = 9$，請選出正確選項：______。

### 選項
- (1) $b = 1$
- (2) $a = 10$
- (3) 函數 $y = f(x)$ 的圖形與直線 $y = x$ 有相異二交點
- (4) 若 $f(p) = 5$，則 $p < 5$
- (5) 對所有 $x > 0$，恆有 $f(x) > 0$

### 答案
(1)(3)(4)(5)

### 解析
由 $f(0) = 0$ 得 $b = 1$；由 $f(9) = a\log_{10}(10) = 9$ 得 $a = 9$，故 (1) 正確、(2) 錯誤。
$f(x) = 9\log_{10}(x+1)$ 凹口向下，與 $y = x$ 恰交於 $(0, 0)$ 與 $(9, 9)$，故 (3) 正確。
在 $(0, 9)$ 內 $f(x) > x$，故 $f(5) > 5 = f(p) \implies p < 5$，(4) 正確。
因 $f$ 嚴格遞增且 $f(0) = 0$，當 $x > 0$ 時恆有 $f(x) > 0$，(5) 正確。選 (1)(3)(4)(5)。

===

---
id: V3-282
sourceNumber: 282
volume: 3
chapter: 三角函數
questionType: 填充
category: 進階綜合
topics: [旋轉幾何, 餘弦定理, 正三角形面積]
keywords: [正三角形內部點, 旋轉 60 度, 畢氏逆定理, 餘弦定理]
difficulty: 4
needsReview: false
teacherTip: 正三角形內部一點到三頂點距離構成畢氏三元組時，標準絕招是將其中一小三角形繞頂點旋轉 $60^\circ$，拼出一個正三角形與一個直角三角形！
---

## 原題
如右圖，$P$ 為正三角形 $ABC$ 內部一點，若 $\overline{AP} = \sqrt{3}$，$\overline{BP} = 2$，且 $\overline{CP} = \sqrt{7}$，則正 $\triangle ABC$ 的面積為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><polygon points="125.0,33.7 62.5,142.0 187.5,142.0" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="110.6" y1="92.0" x2="125.0" y2="33.7" stroke="currentColor" stroke-width="1.3"/><line x1="110.6" y1="92.0" x2="62.5" y2="142.0" stroke="currentColor" stroke-width="1.3"/><line x1="110.6" y1="92.0" x2="187.5" y2="142.0" stroke="currentColor" stroke-width="1.3"/><circle cx="110.6" cy="92.0" r="2.2" fill="currentColor"/><text x="121.0" y="27.7" fill="currentColor" font-size="12">A</text><text x="49.5" y="147.0" fill="currentColor" font-size="12">B</text><text x="192.5" y="147.0" fill="currentColor" font-size="12">C</text><text x="115.6" y="105.0" fill="currentColor" font-size="11">P</text><text x="122.8" y="64.9" fill="currentColor" font-size="10">√3</text><text x="76.5" y="115.0" fill="currentColor" font-size="10">2</text><text x="155.0" y="115.0" fill="currentColor" font-size="10">√7</text></svg>

### 答案
$\frac{13\sqrt{3}}{4}$

### 解析
將 $\triangle APC$ 以點 $A$ 為旋轉中心，順時針旋轉 $60^\circ$ 至 $\triangle AP'B$（使 $C$ 旋轉至 $B$，$P$ 旋轉至 $P'$）。
此時 $\overline{AP'} = \overline{AP} = \sqrt{3}$ 且 $\angle PAP' = 60^\circ$，故 $\triangle APP'$ 為正三角形，得：
$$\overline{PP'} = \sqrt{3}, \quad \angle APP' = 60^\circ$$
在 $\triangle BPP'$ 中，三邊長分別為 $\overline{BP} = 2$、$\overline{PP'} = \sqrt{3}$、$\overline{BP'} = \overline{CP} = \sqrt{7}$。
檢驗畢氏定理：$2^2 + (\sqrt{3})^2 = 4 + 3 = 7 = (\sqrt{7})^2$，故 $\angle BPP' = 90^\circ$。

因此 $\angle APB = \angle APP' + \angle BPP' = 60^\circ + 90^\circ = 150^\circ$。
在 $\triangle APB$ 中由餘弦定理求邊長平方：
$$\overline{AB}^2 = \overline{AP}^2 + \overline{BP}^2 - 2\overline{AP}\cdot\overline{BP}\cos 150^\circ = 3 + 4 - 2\sqrt{3} \cdot 2 \cdot \left(-\frac{\sqrt{3}}{2}\right) = 7 + 6 = 13$$
故正 $\triangle ABC$ 的面積為：
$$\frac{\sqrt{3}}{4}\overline{AB}^2 = \frac{13\sqrt{3}}{4}$$

## 變體 A | 經典 $(3, 4, 5)$ 內部點問題
如右圖，$P$ 為正三角形 $ABC$ 內部一點，若 $\overline{AP} = 3$，$\overline{BP} = 4$，且 $\overline{CP} = 5$，則正 $\triangle ABC$ 的面積為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><polygon points="125.0,33.7 62.5,142.0 187.5,142.0" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="112.7" y1="87.8" x2="125.0" y2="33.7" stroke="currentColor" stroke-width="1.3"/><line x1="112.7" y1="87.8" x2="62.5" y2="142.0" stroke="currentColor" stroke-width="1.3"/><line x1="112.7" y1="87.8" x2="187.5" y2="142.0" stroke="currentColor" stroke-width="1.3"/><circle cx="112.7" cy="87.8" r="2.2" fill="currentColor"/><text x="121.0" y="27.7" fill="currentColor" font-size="12">A</text><text x="49.5" y="147.0" fill="currentColor" font-size="12">B</text><text x="192.5" y="147.0" fill="currentColor" font-size="12">C</text><text x="117.7" y="100.8" fill="currentColor" font-size="11">P</text><text x="123.9" y="62.8" fill="currentColor" font-size="10">3</text><text x="77.6" y="112.9" fill="currentColor" font-size="10">4</text><text x="156.1" y="112.9" fill="currentColor" font-size="10">5</text></svg>

### 答案
$9 + \frac{25\sqrt{3}}{4}$

### 解析
將 $\triangle APC$ 繞 $A$ 旋轉 $60^\circ$ 至 $\triangle AP'B$，得正 $\triangle APP'$（邊長 $3$）與三邊為 $3, 4, 5$ 的直角 $\triangle BPP'$，故 $\angle APB = 60^\circ + 90^\circ = 150^\circ$。
由餘弦定理得：
$$\overline{AB}^2 = 3^2 + 4^2 - 2(3)(4)\left(-\frac{\sqrt{3}}{2}\right) = 25 + 12\sqrt{3}$$
故正 $\triangle ABC$ 的面積為 $\frac{\sqrt{3}}{4}(25 + 12\sqrt{3}) = 9 + \frac{25\sqrt{3}}{4}$。

## 變體 B | 改為 $(1, \sqrt{3}, 2)$ 內部點問題
如右圖，$P$ 為正三角形 $ABC$ 內部一點，若 $\overline{AP} = 1$，$\overline{BP} = \sqrt{3}$，且 $\overline{CP} = 2$，則正 $\triangle ABC$ 的面積為 ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><polygon points="125.0,33.7 62.5,142.0 187.5,142.0" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="116.1" y1="80.1" x2="125.0" y2="33.7" stroke="currentColor" stroke-width="1.3"/><line x1="116.1" y1="80.1" x2="62.5" y2="142.0" stroke="currentColor" stroke-width="1.3"/><line x1="116.1" y1="80.1" x2="187.5" y2="142.0" stroke="currentColor" stroke-width="1.3"/><circle cx="116.1" cy="80.1" r="2.2" fill="currentColor"/><text x="121.0" y="27.7" fill="currentColor" font-size="12">A</text><text x="49.5" y="147.0" fill="currentColor" font-size="12">B</text><text x="192.5" y="147.0" fill="currentColor" font-size="12">C</text><text x="121.1" y="93.1" fill="currentColor" font-size="11">P</text><text x="125.5" y="58.9" fill="currentColor" font-size="10">1</text><text x="79.3" y="109.1" fill="currentColor" font-size="10">√3</text><text x="157.8" y="109.1" fill="currentColor" font-size="10">2</text></svg>

### 答案
$\frac{7\sqrt{3}}{4}$

### 解析
將 $\triangle APC$ 繞 $A$ 旋轉 $60^\circ$ 至 $\triangle AP'B$，得正 $\triangle APP'$（邊長 $1$）與三邊為 $1, \sqrt{3}, 2$ 的直角 $\triangle BPP'$，故 $\angle APB = 150^\circ$。
由餘弦定理得：
$$\overline{AB}^2 = 1^2 + (\sqrt{3})^2 - 2(1)(\sqrt{3})\left(-\frac{\sqrt{3}}{2}\right) = 4 + 3 = 7$$
故正 $\triangle ABC$ 的面積為 $\frac{7\sqrt{3}}{4}$。

===

---
id: V3-283
sourceNumber: 283
volume: 3
chapter: 平面向量
questionType: 填充
category: 經典必考
topics: [平面向量線性組合, 正多邊形坐標化]
keywords: [正八邊形, 向量分解, 線性組合]
difficulty: 3
needsReview: false
teacherTip: 處理正八邊形向量線性組合時，直接設邊長為 $1$ 並建立直角坐標系（令 $\overrightarrow{AB} = (1, 0)$），再解二元一次聯立方程最穩妥且不易看錯方向。
---

## 原題
如右的正八邊形 $ABCDEFGH$ 中，令 $\overrightarrow{AD} = x\overrightarrow{AB} + y\overrightarrow{AH}$，則實數 $x =$ ______，$y =$ ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><polygon points="101.3,139.8 148.7,139.8 182.3,106.2 182.3,58.8 148.7,25.2 101.3,25.2 67.7,58.8 67.7,106.2" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="101.3" y1="139.8" x2="182.3" y2="58.8" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/><text x="96.3" y="155.8" fill="currentColor" font-size="11" text-anchor="middle">A</text><text x="153.7" y="155.8" fill="currentColor" font-size="11" text-anchor="middle">B</text><text x="194.3" y="115.2" fill="currentColor" font-size="11" text-anchor="middle">C</text><text x="194.3" y="57.8" fill="currentColor" font-size="11" text-anchor="middle">D</text><text x="153.7" y="17.2" fill="currentColor" font-size="11" text-anchor="middle">E</text><text x="96.3" y="17.2" fill="currentColor" font-size="11" text-anchor="middle">F</text><text x="55.7" y="57.8" fill="currentColor" font-size="11" text-anchor="middle">G</text><text x="55.7" y="115.2" fill="currentColor" font-size="11" text-anchor="middle">H</text></svg>

### 答案
$x = 2 + \sqrt{2}$，$y = \sqrt{2} + 1$

### 解析
設正八邊形邊長為 $1$，建立坐標系令 $A(0, 0)$、$B(1, 0)$，則各邊向量為：
- $\overrightarrow{AB} = (1, 0)$
- $\overrightarrow{BC} = \left(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$
- $\overrightarrow{CD} = (0, 1)$
- $\overrightarrow{AH} = \left(-\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$（因內角 $\angle HAB = 135^\circ$）

因此 $\overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CD} = \left(1 + \frac{\sqrt{2}}{2}, 1 + \frac{\sqrt{2}}{2}\right)$。

代入 $\overrightarrow{AD} = x\overrightarrow{AB} + y\overrightarrow{AH}$ 得分量聯立方程：
$$\begin{cases} x - \frac{\sqrt{2}}{2}y = 1 + \frac{\sqrt{2}}{2} \\ \frac{\sqrt{2}}{2}y = 1 + \frac{\sqrt{2}}{2} \end{cases}$$
由第二式得 $y = \sqrt{2}\left(1 + \frac{\sqrt{2}}{2}\right) = \sqrt{2} + 1$；代入第一式得 $x = 2\left(1 + \frac{\sqrt{2}}{2}\right) = 2 + \sqrt{2}$。

## 變體 A | 改求 $\overrightarrow{AE} = x\overrightarrow{AB} + y\overrightarrow{AH}$
如右的正八邊形 $ABCDEFGH$ 中，令 $\overrightarrow{AE} = x\overrightarrow{AB} + y\overrightarrow{AH}$，則實數 $x =$ ______，$y =$ ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><polygon points="101.3,139.8 148.7,139.8 182.3,106.2 182.3,58.8 148.7,25.2 101.3,25.2 67.7,58.8 67.7,106.2" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="101.3" y1="139.8" x2="148.7" y2="25.2" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/><text x="96.3" y="155.8" fill="currentColor" font-size="11" text-anchor="middle">A</text><text x="153.7" y="155.8" fill="currentColor" font-size="11" text-anchor="middle">B</text><text x="194.3" y="115.2" fill="currentColor" font-size="11" text-anchor="middle">C</text><text x="194.3" y="57.8" fill="currentColor" font-size="11" text-anchor="middle">D</text><text x="153.7" y="17.2" fill="currentColor" font-size="11" text-anchor="middle">E</text><text x="96.3" y="17.2" fill="currentColor" font-size="11" text-anchor="middle">F</text><text x="55.7" y="57.8" fill="currentColor" font-size="11" text-anchor="middle">G</text><text x="55.7" y="115.2" fill="currentColor" font-size="11" text-anchor="middle">H</text></svg>

### 答案
$x = 2 + \sqrt{2}$，$y = 2 + \sqrt{2}$

### 解析
延續上述坐標系，$\overrightarrow{DE} = \left(-\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$，故 $\overrightarrow{AE} = \overrightarrow{AD} + \overrightarrow{DE} = (1, 1 + \sqrt{2})$。
解 $\frac{\sqrt{2}}{2}y = 1 + \sqrt{2}$ 得 $y = \sqrt{2} + 2$，再由 $x - \frac{\sqrt{2}}{2}y = 1$ 得 $x = 1 + (1 + \sqrt{2}) = 2 + \sqrt{2}$。

## 變體 B | 改求 $\overrightarrow{AC} = x\overrightarrow{AB} + y\overrightarrow{AH}$
如右的正八邊形 $ABCDEFGH$ 中，令 $\overrightarrow{AC} = x\overrightarrow{AB} + y\overrightarrow{AH}$，則實數 $x =$ ______，$y =$ ______。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"><polygon points="101.3,139.8 148.7,139.8 182.3,106.2 182.3,58.8 148.7,25.2 101.3,25.2 67.7,58.8 67.7,106.2" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="101.3" y1="139.8" x2="182.3" y2="106.2" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/><text x="96.3" y="155.8" fill="currentColor" font-size="11" text-anchor="middle">A</text><text x="153.7" y="155.8" fill="currentColor" font-size="11" text-anchor="middle">B</text><text x="194.3" y="115.2" fill="currentColor" font-size="11" text-anchor="middle">C</text><text x="194.3" y="57.8" fill="currentColor" font-size="11" text-anchor="middle">D</text><text x="153.7" y="17.2" fill="currentColor" font-size="11" text-anchor="middle">E</text><text x="96.3" y="17.2" fill="currentColor" font-size="11" text-anchor="middle">F</text><text x="55.7" y="57.8" fill="currentColor" font-size="11" text-anchor="middle">G</text><text x="55.7" y="115.2" fill="currentColor" font-size="11" text-anchor="middle">H</text></svg>

### 答案
$x = 1 + \sqrt{2}$，$y = 1$

### 解析
$\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BC} = \left(1 + \frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$。
由 $\frac{\sqrt{2}}{2}y = \frac{\sqrt{2}}{2}$ 得 $y = 1$；代入 $x - \frac{\sqrt{2}}{2}y = 1 + \frac{\sqrt{2}}{2}$ 得 $x = 1 + \sqrt{2}$。

===

---
id: V3-284
sourceNumber: 284
volume: 3
chapter: 平面向量
questionType: 多選
category: 觀念基礎
topics: [平面向量基本性質, 三點共線, 向量內積, 三角形內部點]
keywords: [向量加減, 平行四邊形, 基底條件, 共線判定, 重心與內部]
difficulty: 3
needsReview: false
teacherTip: 判斷向量是非題時，最常考的陷阱就是「題目未說明兩向量不平行（或三點不共線）」，遇到平行四邊形或線性表示時務必檢查共線反例！
---

## 原題
坐標平面上有相異五點 $O, A, B, C, D$，請選出正確選項：______。

### 選項
- (1) $\overrightarrow{OA} + \overrightarrow{CB} = \overrightarrow{CA} + \overrightarrow{OB}$
- (2) 若 $\overrightarrow{OA} = \overrightarrow{OB} + \overrightarrow{OC}$，則 $OBAC$ 為平行四邊形
- (3) 必存在實數 $m, n$ 使得 $\overrightarrow{OA} = m\overrightarrow{OB} + n\overrightarrow{OC}$
- (4) 若 $\overrightarrow{OA} \cdot \overrightarrow{OD} = \overrightarrow{OB} \cdot \overrightarrow{OD} = \overrightarrow{OC} \cdot \overrightarrow{OD}$，則 $A, B, C$ 三點共線
- (5) 在 $\triangle ABC$ 中，滿足 $6\overrightarrow{OD} = \overrightarrow{OA} + 2\overrightarrow{OB} + 3\overrightarrow{OC}$，則點 $D$ 在 $\triangle ABC$ 的內部

### 答案
(1)(4)(5)

### 解析
1. **(1) 正確**：$\overrightarrow{OA} + \overrightarrow{CB} = \overrightarrow{OA} + (\overrightarrow{OB} - \overrightarrow{OC}) = (\overrightarrow{OA} - \overrightarrow{OC}) + \overrightarrow{OB} = \overrightarrow{CA} + \overrightarrow{OB}$。
2. **(2) 錯誤**：若 $O, B, C$ 三點共線，則 $O, B, A, C$ 四點共線，無法圍成平行四邊形。
3. **(3) 錯誤**：若 $\overrightarrow{OB} \parallel \overrightarrow{OC}$（即 $O, B, C$ 共線），而點 $A$ 不在此直線上，則不存在實數 $m, n$ 滿足 $\overrightarrow{OA} = m\overrightarrow{OB} + n\overrightarrow{OC}$。
4. **(4) 正確**：因五點相異，故 $\overrightarrow{OD} \neq \vec{0}$。移項得 $(\overrightarrow{OA} - \overrightarrow{OB}) \cdot \overrightarrow{OD} = \overrightarrow{BA} \cdot \overrightarrow{OD} = 0$，同理 $\overrightarrow{BC} \cdot \overrightarrow{OD} = 0$。在平面上，皆與非零向量 $\overrightarrow{OD}$ 垂直的兩向量 $\overrightarrow{BA}$ 與 $\overrightarrow{BC}$ 必平行，故 $A, B, C$ 三點共線。
5. **(5) 正確**：改寫為 $\overrightarrow{OD} = \frac{1}{6}\overrightarrow{OA} + \frac{2}{6}\overrightarrow{OB} + \frac{3}{6}\overrightarrow{OC}$，三個係數皆為正且總和為 $1$，故點 $D$ 必在 $\triangle ABC$ 的內部。

故選 (1)(4)(5)。

## 變體 A | 加上不共線前提與調整係數符號
坐標平面上有相異五點 $O, A, B, C, D$，且已知 $O, B, C$ 三點不共線，請選出正確選項：______。

### 選項
- (1) $\overrightarrow{OA} - \overrightarrow{OB} = \overrightarrow{BA}$
- (2) 若 $\overrightarrow{OA} = \overrightarrow{OB} + \overrightarrow{OC}$，則 $OBAC$ 為平行四邊形
- (3) 必存在唯一一組實數 $m, n$ 使得 $\overrightarrow{OA} = m\overrightarrow{OB} + n\overrightarrow{OC}$
- (4) 若 $\overrightarrow{OD} = \frac{1}{2}\overrightarrow{OA} + \frac{1}{2}\overrightarrow{OB}$，則 $D$ 為線段 $\overline{AB}$ 的中點
- (5) 在 $\triangle ABC$ 中，若 $2\overrightarrow{OD} = 3\overrightarrow{OA} - \overrightarrow{OB}$，則點 $D$ 在線段 $\overline{AB}$ 上

### 答案
(1)(2)(3)(4)

### 解析
- (1) 正確：由向量減法定義 $\overrightarrow{OA} - \overrightarrow{OB} = \overrightarrow{BA}$。
- (2) 正確：因已保證 $O, B, C$ 不共線，故兩不平行向量相加必構成平行四邊形 $OBAC$。
- (3) 正確：$\overrightarrow{OB}, \overrightarrow{OC}$ 不平行，可作為平面基底，故任意平面向量皆可唯一線性表示。
- (4) 正確：由中點公式可知 $D$ 為 $\overline{AB}$ 中點。
- (5) 錯誤：$\overrightarrow{OD} = \frac{3}{2}\overrightarrow{OA} - \frac{1}{2}\overrightarrow{OB}$ 雖滿足係數和為 $1$（$D$ 在直線 $AB$ 上），但因有負係數，故 $D$ 在線段 $\overline{AB}$ 之外。

故選 (1)(2)(3)(4)。

## 變體 B | 測驗三角形內部判定與垂直共線反例
坐標平面上有相異五點 $O, A, B, C, D$，請選出正確選項：______。

### 選項
- (1) $\overrightarrow{AB} + \overrightarrow{CD} = \overrightarrow{AD} + \overrightarrow{CB}$
- (2) 若 $\overrightarrow{OA} \cdot \overrightarrow{OB} = \overrightarrow{OA} \cdot \overrightarrow{OC}$，則 $\overrightarrow{OB} = \overrightarrow{OC}$
- (3) 若 $\overrightarrow{OA} \cdot \overrightarrow{OD} = \overrightarrow{OB} \cdot \overrightarrow{OD} = \overrightarrow{OC} \cdot \overrightarrow{OD}$，則直線 $AB$ 垂直於直線 $OD$
- (4) 在 $\triangle ABC$ 中，若 $\overrightarrow{OD} = \frac{1}{3}\overrightarrow{OA} + \frac{1}{3}\overrightarrow{OB} + \frac{1}{3}\overrightarrow{OC}$，則 $D$ 為 $\triangle ABC$ 的重心
- (5) 在 $\triangle ABC$ 中，若 $\overrightarrow{OD} = \frac{1}{2}\overrightarrow{OA} + \frac{1}{2}\overrightarrow{OB} + \frac{1}{2}\overrightarrow{OC}$，則點 $D$ 在 $\triangle ABC$ 的內部

### 答案
(1)(3)(4)

### 解析
- (1) 正確：$\overrightarrow{AB} + \overrightarrow{CD} = (\overrightarrow{OB} - \overrightarrow{OA}) + (\overrightarrow{OD} - \overrightarrow{OC}) = (\overrightarrow{OD} - \overrightarrow{OA}) + (\overrightarrow{OB} - \overrightarrow{OC}) = \overrightarrow{AD} + \overrightarrow{CB}$。
- (2) 錯誤：僅能推得 $\overrightarrow{OA} \perp \overrightarrow{CB}$，不能直接消去 $\overrightarrow{OA}$。
- (3) 正確：由 $(\overrightarrow{OB} - \overrightarrow{OA}) \cdot \overrightarrow{OD} = \overrightarrow{AB} \cdot \overrightarrow{OD} = 0$ 且五點相異，知 $\overline{AB} \perp \overline{OD}$。
- (4) 正確：係數均為 $\frac{1}{3}$ 即為重心向量公式。
- (5) 錯誤：係數和為 $\frac{3}{2} \neq 1$，點 $D$ 不一定在 $\triangle ABC$ 內部（且位置與原點 $O$ 有關）。

故選 (1)(3)(4)。

===
