---
id: V2-277
sourceNumber: 277
volume: 2
chapter: 三角比
questionType: 填充
category: 經典必考
topics: [直角三角形, 面積法, 和角公式]
keywords: [對角線交點, 畢氏定理, 面積分解]
difficulty: 3
needsReview: false
teacherTip: 透過面積和 $\triangle ADE + \triangle CDE = \triangle ACD$ 與和角公式（或解析坐標法）即可快速求出 $\overline{DE}$。
---

## 原題
如右圖，是由兩個直角三角形疊成，設 $\overline{AB} = 17$，$\overline{BC} = 12$，$\overline{CD} = 9$，$\overline{DA} = 8$，且 $\angle BCD = \angle ADB = 90^\circ$，若 $\overline{AC}$、$\overline{BD}$ 交於點 $E$，則 $\overline{DE}$ 的長為 ____。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg">
  <polygon points="134.1,24.0 79.4,141.0 170.6,141.0 170.6,72.6" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="134.1" y1="24.0" x2="170.6" y2="141.0" stroke="currentColor" stroke-width="1.3"/>
  <line x1="79.4" y1="141.0" x2="170.6" y2="72.6" stroke="currentColor" stroke-width="1.3"/>
  <path d="M 162.6,141.0 L 162.6,133.0 L 170.6,133.0" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <path d="M 164.2,77.4 L 159.4,71.0 L 165.8,66.2" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <circle cx="153.3" cy="85.6" r="2.2" fill="currentColor"/>
  <text x="124.1" y="19.0" font-size="12" fill="currentColor">A</text>
  <text x="65.4" y="146.0" font-size="12" fill="currentColor">B</text>
  <text x="176.6" y="146.0" font-size="12" fill="currentColor">C</text>
  <text x="177.6" y="74.6" font-size="12" fill="currentColor">D</text>
  <text x="140.3" y="98.6" font-size="12" fill="currentColor">E</text>
</svg>

### 答案
$\frac{54}{19}$

### 解析
在直角 $\triangle BCD$ 中，由畢氏定理得：
$$\overline{BD} = \sqrt{\overline{BC}^2 + \overline{CD}^2} = \sqrt{12^2 + 9^2} = 15$$
設 $\angle BDC = \phi$，則 $\cos\phi = \frac{9}{15} = \frac{3}{5}$，$\sin\phi = \frac{12}{15} = \frac{4}{5}$。
因為 $\angle ADB = 90^\circ$，故 $\angle ADC = 90^\circ + \phi$，因此：
$$\sin\angle ADC = \sin(90^\circ + \phi) = \cos\phi = \frac{3}{5}$$
利用面積關係 $\triangle ADE + \triangle CDE = \triangle ACD$，可得：
$$\frac{1}{2} \cdot 8 \cdot \overline{DE} \cdot \sin 90^\circ + \frac{1}{2} \cdot 9 \cdot \overline{DE} \cdot \sin\phi = \frac{1}{2} \cdot 8 \cdot 9 \cdot \sin(90^\circ + \phi)$$
代入 $\sin\phi = \frac{4}{5}$ 與 $\sin(90^\circ + \phi) = \frac{3}{5}$：
$$8\overline{DE} + 9\overline{DE} \cdot \frac{4}{5} = 72 \cdot \frac{3}{5}$$
兩邊同乘 $5$：
$$40\overline{DE} + 36\overline{DE} = 216 \implies 76\overline{DE} = 216 \implies \overline{DE} = \frac{54}{19}$$

## 變體 A | 更改直角三角形邊長為 $(12, 16, 20)$ 與 $(15, 20, 25)$
如圖，由兩個直角三角形疊成，設 $\overline{AB} = 25$，$\overline{BC} = 16$，$\overline{CD} = 12$，$\overline{DA} = 15$，且 $\angle BCD = \angle ADB = 90^\circ$，若 $\overline{AC}$、$\overline{BD}$ 交於點 $E$，則 $\overline{DE}$ 的長為 ____。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg">
  <polygon points="120.1,24.0 86.0,141.0 164.0,141.0 164.0,82.5" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="120.1" y1="24.0" x2="164.0" y2="141.0" stroke="currentColor" stroke-width="1.3"/>
  <line x1="86.0" y1="141.0" x2="164.0" y2="82.5" stroke="currentColor" stroke-width="1.3"/>
  <path d="M 156.0,141.0 L 156.0,133.0 L 164.0,133.0" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <path d="M 157.6,87.3 L 152.8,80.9 L 159.2,76.1" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <circle cx="146.9" cy="95.3" r="2.2" fill="currentColor"/>
  <text x="110.1" y="19.0" font-size="12" fill="currentColor">A</text>
  <text x="72.0" y="146.0" font-size="12" fill="currentColor">B</text>
  <text x="170.0" y="146.0" font-size="12" fill="currentColor">C</text>
  <text x="171.0" y="84.5" font-size="12" fill="currentColor">D</text>
  <text x="133.9" y="108.3" font-size="12" fill="currentColor">E</text>
</svg>

### 答案
$\frac{180}{41}$

### 解析
在直角 $\triangle BCD$ 中，$\overline{BD} = \sqrt{16^2 + 12^2} = 20$，設 $\angle BDC = \phi$，則 $\sin\phi = \frac{4}{5}$，$\cos\phi = \frac{3}{5}$。
由面積關係 $\triangle ADE + \triangle CDE = \triangle ACD$ 得：
$$15\overline{DE} + 12\overline{DE} \cdot \frac{4}{5} = 15 \cdot 12 \cdot \frac{3}{5}$$
兩邊同乘 $5$：
$$75\overline{DE} + 48\overline{DE} = 540 \implies 123\overline{DE} = 540 \implies \overline{DE} = \frac{180}{41}$$

## 變體 B | 更改直角三角形邊長為 $(3, 4, 5)$ 與 $(5, 12, 13)$
如圖，由兩個直角三角形疊成，設 $\overline{AB} = 13$，$\overline{BC} = 4$，$\overline{CD} = 3$，$\overline{DA} = 12$，且 $\angle BCD = \angle ADB = 90^\circ$，若 $\overline{AC}$、$\overline{BD}$ 交於點 $E$，則 $\overline{DE}$ 的長為 ____。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg">
  <polygon points="91.6,24.0 121.3,141.0 158.4,141.0 158.4,113.1" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="91.6" y1="24.0" x2="158.4" y2="141.0" stroke="currentColor" stroke-width="1.3"/>
  <line x1="121.3" y1="141.0" x2="158.4" y2="113.1" stroke="currentColor" stroke-width="1.3"/>
  <path d="M 150.4,141.0 L 150.4,133.0 L 158.4,133.0" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <path d="M 152.0,117.9 L 147.2,111.5 L 153.6,106.7" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <circle cx="147.3" cy="121.5" r="2.2" fill="currentColor"/>
  <text x="81.6" y="19.0" font-size="12" fill="currentColor">A</text>
  <text x="107.3" y="146.0" font-size="12" fill="currentColor">B</text>
  <text x="164.4" y="146.0" font-size="12" fill="currentColor">C</text>
  <text x="165.4" y="115.1" font-size="12" fill="currentColor">D</text>
  <text x="134.3" y="134.5" font-size="12" fill="currentColor">E</text>
</svg>

### 答案
$\frac{3}{2}$

### 解析
在直角 $\triangle BCD$ 中，$\overline{BD} = \sqrt{4^2 + 3^2} = 5$，設 $\angle BDC = \phi$，則 $\sin\phi = \frac{4}{5}$，$\cos\phi = \frac{3}{5}$。
由面積關係 $\triangle ADE + \triangle CDE = \triangle ACD$ 得：
$$12\overline{DE} + 3\overline{DE} \cdot \frac{4}{5} = 12 \cdot 3 \cdot \frac{3}{5}$$
兩邊同乘 $5$：
$$60\overline{DE} + 12\overline{DE} = 108 \implies 72\overline{DE} = 108 \implies \overline{DE} = \frac{3}{2}$$

===

---
id: V2-278
sourceNumber: 278
volume: 2
chapter: 三角比
questionType: 多選
category: 進階綜合
topics: [等差等比數列, 海龍公式, 內切圓與外接圓半徑]
keywords: [等比數列, 等差數列, 三角形面積, 外接圓半徑, 內切圓半徑]
difficulty: 4
needsReview: false
teacherTip: 先用面積與高求出底邊 $\overline{BC}$，再利用等差中項直接得出 $\overline{AC} = \frac{1}{2}\overline{BC}$，最後由海龍公式（或餘弦定理）解出 $\overline{AB}$。
---

## 原題
在 $\triangle ABC$ 中，點 $D$ 在 $\overline{BC}$ 上，且 $\overline{AH}$ 為 $\overline{BC}$ 上的高。若線段 $\overline{AB}$、$\overline{BD}$、$\overline{DC}$ 成等比數列，且線段 $\overline{BD}$、$\overline{AC}$、$\overline{DC}$ 成等差數列，若 $\overline{AH} = \frac{6\sqrt{14}}{5}$，且 $\triangle ABC$ 的面積為 $6\sqrt{14}$，請選出正確選項？（其中 $r$、$R$ 分別為 $\triangle ABC$ 的內切圓與外接圓半徑）

### 選項
- (1) $\overline{BD} = 6$
- (2) $\overline{AB} = 9$
- (3) $\overline{CD} = 4$
- (4) $r = \frac{\sqrt{14}}{3}$
- (5) $R = \frac{25}{\sqrt{14}}$

### 答案
(1)(2)(3)

### 解析
由面積公式 $\frac{1}{2} \cdot \overline{BC} \cdot \overline{AH} = 6\sqrt{14}$，代入 $\overline{AH} = \frac{6\sqrt{14}}{5}$ 得：
$$\overline{BC} = \frac{2 \cdot 6\sqrt{14}}{\frac{6\sqrt{14}}{5}} = 10$$
因為 $\overline{BD}$、$\overline{AC}$、$\overline{DC}$ 成等差數列，故：
$$\overline{AC} = \frac{\overline{BD} + \overline{DC}}{2} = \frac{\overline{BC}}{2} = 5$$
在 $\triangle ABC$ 中，已知 $\overline{BC} = 10$、$\overline{AC} = 5$、面積 $\Delta = 6\sqrt{14}$。設 $\overline{AB} = c$，由海龍公式（半周長 $s = \frac{15+c}{2}$）：
$$\frac{(15+c)(15-c)(c+5)(c-5)}{16} = (6\sqrt{14})^2 = 504 \implies (225 - c^2)(c^2 - 25) = 8064$$
展開得 $c^4 - 250c^2 + 13689 = 0 \implies (c^2 - 81)(c^2 - 169) = 0$，故 $c = 9$ 或 $c = 13$。
因 $\overline{AH}$ 為 $\overline{BC}$ 上的高（垂足 $H$ 落在線段 $\overline{BC}$ 上），$\angle C$ 須為銳角；若 $c = 13$ 則 $13^2 > 10^2 + 5^2$（$\angle C$ 為鈍角），不合，故 $\overline{AB} = 9$，選項 (2) 正確。
又 $\overline{AB}$、$\overline{BD}$、$\overline{DC}$ 成等比數列，設 $\overline{BD} = u$、$\overline{DC} = 10 - u$，則：
$$u^2 = 9(10 - u) \implies u^2 + 9u - 90 = 0 \implies (u + 15)(u - 6) = 0$$
得 $\overline{BD} = 6$、$\overline{CD} = 4$，選項 (1)、(3) 正確。
半周長 $s = \frac{9 + 10 + 5}{2} = 12$，故內切圓半徑 $r = \frac{\Delta}{s} = \frac{6\sqrt{14}}{12} = \frac{\sqrt{14}}{2} \neq \frac{\sqrt{14}}{3}$，選項 (4) 錯誤。
外接圓半徑 $R = \frac{abc}{4\Delta} = \frac{9 \cdot 10 \cdot 5}{4 \cdot 6\sqrt{14}} = \frac{75}{4\sqrt{14}} = \frac{75\sqrt{14}}{56} \neq \frac{25}{\sqrt{14}}$，選項 (5) 錯誤。
故選 (1)(2)(3)。

## 變體 A | 將邊長等比例放大為原題的 2 倍
在銳角 $\triangle ABC$ 中，點 $D$ 在 $\overline{BC}$ 上，且 $\overline{AH}$ 為 $\overline{BC}$ 上的高。若線段 $\overline{AB}$、$\overline{BD}$、$\overline{DC}$ 成等比數列，且線段 $\overline{BD}$、$\overline{AC}$、$\overline{DC}$ 成等差數列，若 $\overline{AH} = \frac{12\sqrt{14}}{5}$，且 $\triangle ABC$ 的面積為 $24\sqrt{14}$，請選出正確選項？（其中 $r$、$R$ 分別為內切圓與外接圓半徑）

### 選項
- (1) $\overline{BD} = 12$
- (2) $\overline{AB} = 18$
- (3) $\overline{CD} = 6$
- (4) $r = \sqrt{14}$
- (5) $R = \frac{75\sqrt{14}}{56}$

### 答案
(1)(2)(4)

### 解析
由面積與高得 $\overline{BC} = \frac{2 \cdot 24\sqrt{14}}{\frac{12\sqrt{14}}{5}} = 20$，由等差中項得 $\overline{AC} = \frac{20}{2} = 10$。
設 $\overline{AB} = c$，因 $\triangle ABC$ 為銳角三角形，由海龍公式解得 $c = 18$（另一根 $c = 26$ 使 $\angle C$ 為鈍角，不合），選項 (2) 正確。
再由等比數列得 $\overline{BD}^2 = 18(20 - \overline{BD}) \implies \overline{BD} = 12$，$\overline{CD} = 8$，故選項 (1) 正確、(3) 錯誤。
半周長 $s = \frac{18 + 20 + 10}{2} = 24$，得 $r = \frac{24\sqrt{14}}{24} = \sqrt{14}$，選項 (4) 正確。
外接圓半徑 $R = \frac{18 \cdot 20 \cdot 10}{4 \cdot 24\sqrt{14}} = \frac{75}{2\sqrt{14}} = \frac{75\sqrt{14}}{28}$，選項 (5) 錯誤。
故選 (1)(2)(4)。

## 變體 B | 改測驗三角形餘弦值與內外接圓半徑
在銳角 $\triangle ABC$ 中，點 $D$ 在 $\overline{BC}$ 上，且 $\overline{AH}$ 為 $\overline{BC}$ 上的高。若線段 $\overline{AB}$、$\overline{BD}$、$\overline{DC}$ 成等比數列，且線段 $\overline{BD}$、$\overline{AC}$、$\overline{DC}$ 成等差數列，若 $\overline{AH} = \frac{6\sqrt{14}}{5}$，且 $\triangle ABC$ 的面積為 $6\sqrt{14}$，請選出正確選項？

### 選項
- (1) $\overline{AC} = 5$
- (2) $\cos C = \frac{11}{25}$
- (3) $\cos B = \frac{13}{15}$
- (4) 內切圓半徑 $r = \frac{\sqrt{14}}{2}$
- (5) 外接圓半徑 $R = \frac{25\sqrt{14}}{28}$

### 答案
(1)(2)(3)(4)

### 解析
同原題求得 $\overline{BC} = 10$、$\overline{AC} = 5$、$\overline{AB} = 9$，選項 (1) 正確。
由餘弦定理：
$$\cos C = \frac{10^2 + 5^2 - 9^2}{2 \cdot 10 \cdot 5} = \frac{44}{100} = \frac{11}{25}$$
$$\cos B = \frac{10^2 + 9^2 - 5^2}{2 \cdot 10 \cdot 9} = \frac{156}{180} = \frac{13}{15}$$
選項 (2)、(3) 均正確。
半周長 $s = 12$，得 $r = \frac{6\sqrt{14}}{12} = \frac{\sqrt{14}}{2}$，選項 (4) 正確；
$R = \frac{9 \cdot 10 \cdot 5}{24\sqrt{14}} = \frac{75\sqrt{14}}{56} \neq \frac{25\sqrt{14}}{28}$，選項 (5) 錯誤。
故選 (1)(2)(3)(4)。

===

---
id: V2-279
sourceNumber: 279
volume: 2
chapter: 三角比
questionType: 填充
category: 經典必考
topics: [餘弦定理, 畢氏定理, 三角比換算]
keywords: [正切轉餘弦, 餘弦定理, 線段差]
difficulty: 2
needsReview: false
teacherTip: 先將已知的 $\tan\angle CDE$ 換成 $\cos\angle CDE$，再用餘弦定理算出 $\overline{CE}$，最後由 $\overline{AE} = \overline{AC} - \overline{CE}$ 求解。
---

## 原題
如右圖，$\angle B = 90^\circ$，$\overline{DE} = 8$，$\overline{CD} = 7$，$\tan\angle CDE = \frac{5\sqrt{3}}{11}$，$\overline{BC} = 5$，$\overline{AB} = 10$，點 $E$ 在 $\overline{AC}$ 上，則 $\overline{AE} =$ ____。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg">
  <polygon points="70.6,141.0 179.4,141.0 179.4,86.6 136.0,24.0" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="70.6" y1="141.0" x2="179.4" y2="86.6" stroke="currentColor" stroke-width="1.3"/>
  <line x1="136.0" y1="24.0" x2="130.7" y2="110.9" stroke="currentColor" stroke-width="1.3"/>
  <path d="M 171.4,141.0 L 171.4,133.0 L 179.4,133.0" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <circle cx="130.7" cy="110.9" r="2.2" fill="currentColor"/>
  <text x="57.599999999999994" y="146.0" font-size="12" fill="currentColor">A</text>
  <text x="185.4" y="146.0" font-size="12" fill="currentColor">B</text>
  <text x="185.4" y="84.6" font-size="12" fill="currentColor">C</text>
  <text x="132.0" y="17.0" font-size="12" fill="currentColor">D</text>
  <text x="133.7" y="124.9" font-size="12" fill="currentColor">E</text>
</svg>

### 答案
$5(\sqrt{5} - 1)$

### 解析
因為 $\tan\angle CDE = \frac{5\sqrt{3}}{11} > 0$，故 $\angle CDE$ 為銳角。
由 $\sec\angle CDE = \sqrt{1 + \left(\frac{5\sqrt{3}}{11}\right)^2} = \sqrt{\frac{196}{121}} = \frac{14}{11}$，得 $\cos\angle CDE = \frac{11}{14}$。
在 $\triangle CDE$ 中，由餘弦定理：
$$\overline{CE}^2 = 7^2 + 8^2 - 2 \cdot 7 \cdot 8 \cdot \frac{11}{14} = 49 + 64 - 88 = 25 \implies \overline{CE} = 5$$
在直角 $\triangle ABC$ 中，由畢氏定理：
$$\overline{AC} = \sqrt{10^2 + 5^2} = \sqrt{125} = 5\sqrt{5}$$
故 $\overline{AE} = \overline{AC} - \overline{CE} = 5\sqrt{5} - 5 = 5(\sqrt{5} - 1)$。

## 變體 A | 改為特殊角 $\tan\angle CDE = \sqrt{3}$ 與整數斜邊
如圖，$\angle B = 90^\circ$，$\overline{DE} = 5$，$\overline{CD} = 8$，$\tan\angle CDE = \sqrt{3}$，$\overline{BC} = 6$，$\overline{AB} = 8$，點 $E$ 在 $\overline{AC}$ 上，則 $\overline{AE} =$ ____。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg">
  <polygon points="49.4,141.0 200.6,141.0 200.6,27.5 49.4,24.0" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="49.4" y1="141.0" x2="200.6" y2="27.5" stroke="currentColor" stroke-width="1.3"/>
  <line x1="49.4" y1="24.0" x2="94.7" y2="107.0" stroke="currentColor" stroke-width="1.3"/>
  <path d="M 192.6,141.0 L 192.6,133.0 L 200.6,133.0" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <circle cx="94.7" cy="107.0" r="2.2" fill="currentColor"/>
  <text x="36.4" y="146.0" font-size="12" fill="currentColor">A</text>
  <text x="206.6" y="146.0" font-size="12" fill="currentColor">B</text>
  <text x="206.6" y="25.5" font-size="12" fill="currentColor">C</text>
  <text x="45.4" y="17.0" font-size="12" fill="currentColor">D</text>
  <text x="97.7" y="121.0" font-size="12" fill="currentColor">E</text>
</svg>

### 答案
$3$

### 解析
由 $\tan\angle CDE = \sqrt{3}$ 知 $\angle CDE = 60^\circ$，$\cos\angle CDE = \frac{1}{2}$。
在 $\triangle CDE$ 中，由餘弦定理：
$$\overline{CE}^2 = 8^2 + 5^2 - 2 \cdot 8 \cdot 5 \cdot \frac{1}{2} = 64 + 25 - 40 = 49 \implies \overline{CE} = 7$$
在直角 $\triangle ABC$ 中，$\overline{AC} = \sqrt{8^2 + 6^2} = 10$，故 $\overline{AE} = 10 - 7 = 3$。

## 變體 B | 改為 $\tan\angle CDE = \frac{4}{3}$ 與邊長 $(6, 12)$
如圖，$\angle B = 90^\circ$，$\overline{DE} = 6$，$\overline{CD} = 5$，$\tan\angle CDE = \frac{4}{3}$，$\overline{BC} = 6$，$\overline{AB} = 12$，點 $E$ 在 $\overline{AC}$ 上，則 $\overline{AE} =$ ____。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg">
  <polygon points="52.4,141.0 197.6,141.0 197.6,68.4 156.5,24.0" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="52.4" y1="141.0" x2="197.6" y2="68.4" stroke="currentColor" stroke-width="1.3"/>
  <line x1="156.5" y1="24.0" x2="143.5" y2="95.4" stroke="currentColor" stroke-width="1.3"/>
  <path d="M 189.6,141.0 L 189.6,133.0 L 197.6,133.0" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <circle cx="143.5" cy="95.4" r="2.2" fill="currentColor"/>
  <text x="39.4" y="146.0" font-size="12" fill="currentColor">A</text>
  <text x="203.6" y="146.0" font-size="12" fill="currentColor">B</text>
  <text x="203.6" y="66.4" font-size="12" fill="currentColor">C</text>
  <text x="152.5" y="17.0" font-size="12" fill="currentColor">D</text>
  <text x="146.5" y="109.4" font-size="12" fill="currentColor">E</text>
</svg>

### 答案
$6\sqrt{5} - 5$

### 解析
由 $\tan\angle CDE = \frac{4}{3}$ 得 $\cos\angle CDE = \frac{3}{5}$。
在 $\triangle CDE$ 中，由餘弦定理：
$$\overline{CE}^2 = 5^2 + 6^2 - 2 \cdot 5 \cdot 6 \cdot \frac{3}{5} = 25 + 36 - 36 = 25 \implies \overline{CE} = 5$$
在直角 $\triangle ABC$ 中，$\overline{AC} = \sqrt{12^2 + 6^2} = 6\sqrt{5}$，故 $\overline{AE} = 6\sqrt{5} - 5$。

===

---
id: V2-280
sourceNumber: 280
volume: 2
chapter: 三角比
questionType: 填充
category: 經典必考
topics: [正弦定理, 圓周角, 直角三角形]
keywords: [直徑對直角, 半圓, 對頂角, 正弦值]
difficulty: 3
needsReview: false
teacherTip: 直徑所對圓周角必為 $90^\circ$，搭配正弦定理求出 $\sin\angle BAC = \frac{\overline{BC}}{\overline{AD}}$，再轉換到直角 $\triangle ABE$ 即可一秒求出 $\sin\angle CED$。
---

## 原題
如右圖，以 $\overline{AD}$ 為直徑的半圓，其上兩點 $B$、$C$，設 $\overline{BC} = 5$，$\overline{AD} = 8$，對角線 $\overline{AC}$ 與 $\overline{BD}$ 交於點 $E$，則 $\sin\angle CED =$ ____。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg">
  <path d="M 33.0,136.0 A 92.0,92.0 0 0,1 217.0,136.0 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="33.0" y1="136.0" x2="49.6" y2="83.2" stroke="currentColor" stroke-width="1.2"/>
  <line x1="49.6" y1="83.2" x2="160.0" y2="50.9" stroke="currentColor" stroke-width="1.4"/>
  <line x1="160.0" y1="50.9" x2="217.0" y2="136.0" stroke="currentColor" stroke-width="1.2"/>
  <line x1="33.0" y1="136.0" x2="160.0" y2="50.9" stroke="currentColor" stroke-width="1.3"/>
  <line x1="49.6" y1="83.2" x2="217.0" y2="136.0" stroke="currentColor" stroke-width="1.3"/>
  <circle cx="91.9" cy="96.6" r="2.2" fill="currentColor"/>
  <text x="20.0" y="150.0" font-size="12" fill="currentColor">A</text>
  <text x="34.6" y="80.2" font-size="12" fill="currentColor">B</text>
  <text x="166.0" y="45.9" font-size="12" fill="currentColor">C</text>
  <text x="221.0" y="150.0" font-size="12" fill="currentColor">D</text>
  <text x="87.9" y="87.6" font-size="12" fill="currentColor">E</text>
</svg>

### 答案
$\frac{\sqrt{39}}{8}$

### 解析
因為 $\overline{AD}$ 為半圓的直徑，故 $\angle ABD = 90^\circ$。
在 $\triangle ABC$（外接圓直徑為 $\overline{AD} = 8$）中，由正弦定理得：
$$\frac{\overline{BC}}{\sin\angle BAC} = 2R = \overline{AD} \implies \sin\angle BAC = \frac{5}{8}$$
在直角 $\triangle ABE$ 中，$\angle AEB = 90^\circ - \angle BAC$。
又 $\angle CED$ 與 $\angle AEB$ 為對頂角，故：
$$\sin\angle CED = \sin\angle AEB = \sin(90^\circ - \angle BAC) = \cos\angle BAC = \sqrt{1 - \left(\frac{5}{8}\right)^2} = \frac{\sqrt{39}}{8}$$

## 變體 A | 更改直徑為 $10$、弦長為 $6$
如圖，以 $\overline{AD}$ 為直徑的半圓，其上兩點 $B$、$C$，設 $\overline{BC} = 6$，$\overline{AD} = 10$，對角線 $\overline{AC}$ 與 $\overline{BD}$ 交於點 $E$，則 $\sin\angle CED =$ ____。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg">
  <path d="M 33.0,136.0 A 92.0,92.0 0 0,1 217.0,136.0 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="33.0" y1="136.0" x2="49.6" y2="83.2" stroke="currentColor" stroke-width="1.2"/>
  <line x1="49.6" y1="83.2" x2="154.6" y2="48.9" stroke="currentColor" stroke-width="1.4"/>
  <line x1="154.6" y1="48.9" x2="217.0" y2="136.0" stroke="currentColor" stroke-width="1.2"/>
  <line x1="33.0" y1="136.0" x2="154.6" y2="48.9" stroke="currentColor" stroke-width="1.3"/>
  <line x1="49.6" y1="83.2" x2="217.0" y2="136.0" stroke="currentColor" stroke-width="1.3"/>
  <circle cx="89.2" cy="95.7" r="2.2" fill="currentColor"/>
  <text x="20.0" y="150.0" font-size="12" fill="currentColor">A</text>
  <text x="34.6" y="80.2" font-size="12" fill="currentColor">B</text>
  <text x="160.6" y="43.9" font-size="12" fill="currentColor">C</text>
  <text x="221.0" y="150.0" font-size="12" fill="currentColor">D</text>
  <text x="85.2" y="86.7" font-size="12" fill="currentColor">E</text>
</svg>

### 答案
$\frac{4}{5}$

### 解析
由正弦定理得 $\sin\angle BAC = \frac{\overline{BC}}{\overline{AD}} = \frac{6}{10} = \frac{3}{5}$。
因為 $\angle ABD = 90^\circ$ 且 $\angle CED = \angle AEB = 90^\circ - \angle BAC$，故：
$$\sin\angle CED = \cos\angle BAC = \sqrt{1 - \left(\frac{3}{5}\right)^2} = \frac{4}{5}$$

## 變體 B | 更改直徑為 $12$、弦長為 $7$
如圖，以 $\overline{AD}$ 為直徑的半圓，其上兩點 $B$、$C$，設 $\overline{BC} = 7$，$\overline{AD} = 12$，對角線 $\overline{AC}$ 與 $\overline{BD}$ 交於點 $E$，則 $\sin\angle CED =$ ____。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg">
  <path d="M 33.0,136.0 A 92.0,92.0 0 0,1 217.0,136.0 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="33.0" y1="136.0" x2="49.6" y2="83.2" stroke="currentColor" stroke-width="1.2"/>
  <line x1="49.6" y1="83.2" x2="150.9" y2="47.7" stroke="currentColor" stroke-width="1.4"/>
  <line x1="150.9" y1="47.7" x2="217.0" y2="136.0" stroke="currentColor" stroke-width="1.2"/>
  <line x1="33.0" y1="136.0" x2="150.9" y2="47.7" stroke="currentColor" stroke-width="1.3"/>
  <line x1="49.6" y1="83.2" x2="217.0" y2="136.0" stroke="currentColor" stroke-width="1.3"/>
  <circle cx="87.5" cy="95.2" r="2.2" fill="currentColor"/>
  <text x="20.0" y="150.0" font-size="12" fill="currentColor">A</text>
  <text x="34.6" y="80.2" font-size="12" fill="currentColor">B</text>
  <text x="156.9" y="42.7" font-size="12" fill="currentColor">C</text>
  <text x="221.0" y="150.0" font-size="12" fill="currentColor">D</text>
  <text x="83.5" y="86.2" font-size="12" fill="currentColor">E</text>
</svg>

### 答案
$\frac{\sqrt{95}}{12}$

### 解析
由正弦定理得 $\sin\angle BAC = \frac{7}{12}$。
因為 $\angle CED = 90^\circ - \angle BAC$，故：
$$\sin\angle CED = \cos\angle BAC = \sqrt{1 - \left(\frac{7}{12}\right)^2} = \frac{\sqrt{95}}{12}$$

===

---
id: V2-281
sourceNumber: 281
volume: 2
chapter: 機率與期望值
questionType: 填充
category: 經典必考
topics: [古典機率, 平方和分解, 排列計數]
keywords: [公正骰子, 平方和, 分類討論]
difficulty: 2
needsReview: false
teacherTip: 令 $x_i = a_i - 3 \in \{-2, -1, 0, 1, 2, 3\}$，先將平方和 $4$ 拆成非負整數的平方和組合，再計數正負號與排列數。
---

## 原題
投擲一顆公正骰子四次，出現點數依序為 $a, b, c, d$，則 $(a-3)^2 + (b-3)^2 + (c-3)^2 + (d-3)^2 = 4$ 的機率為 ____。

### 答案
$\frac{1}{54}$

### 解析
樣本空間總數為 $6^4 = 1296$。
令 $x = a-3, y = b-3, z = c-3, w = d-3$，則各變數皆屬於 $\{-2, -1, 0, 1, 2, 3\}$，且滿足 $x^2 + y^2 + z^2 + w^2 = 4$。
將 $4$ 寫成四個完全平方數之和，共有兩種情形：
1. **$(4, 0, 0, 0)$ 型**：其中一數為 $\pm 2$（即點數為 $1$ 或 $5$），其餘三數為 $0$（即點數為 $3$）。
   方法數為 $\frac{4!}{3!1!} \times 2 = 8$ 種。
2. **$(1, 1, 1, 1)$ 型**：四數皆為 $\pm 1$（即點數為 $2$ 或 $4$）。
   方法數為 $2^4 = 16$ 種。

總方法數為 $8 + 16 = 24$ 種，故所求機率為：
$$\frac{24}{1296} = \frac{1}{54}$$

## 變體 A | 將平方和改為 $2$
投擲一顆公正骰子四次，出現點數依序為 $a, b, c, d$，則 $(a-3)^2 + (b-3)^2 + (c-3)^2 + (d-3)^2 = 2$ 的機率為 ____。

### 答案
$\frac{1}{54}$

### 解析
令 $x_i = a_i - 3 \in \{-2, -1, 0, 1, 2, 3\}$，滿足 $x_1^2 + x_2^2 + x_3^2 + x_4^2 = 2$ 的唯一型態為 $(1, 1, 0, 0)$。
選出兩項為 $\pm 1$、其餘兩項為 $0$，方法數為 $C^4_2 \times 2^2 = 6 \times 4 = 24$ 種。
故所求機率為 $\frac{24}{6^4} = \frac{24}{1296} = \frac{1}{54}$。

## 變體 B | 將中心點改為 $4$ 且平方和改為 $5$
投擲一顆公正骰子四次，出現點數依序為 $a, b, c, d$，則 $(a-4)^2 + (b-4)^2 + (c-4)^2 + (d-4)^2 = 5$ 的機率為 ____。

### 答案
$\frac{1}{27}$

### 解析
令 $x_i = a_i - 4 \in \{-3, -2, -1, 0, 1, 2\}$，滿足平方和為 $5$ 的唯一型態為 $(4, 1, 0, 0)$。
其中一項為 $\pm 2$（點數 $2$ 或 $6$，共 $2$ 種）、一項為 $\pm 1$（點數 $3$ 或 $5$，共 $2$ 種）、兩項為 $0$（點數 $4$）。
排列數為 $\frac{4!}{2!1!1!} = 12$，搭配正負號共 $12 \times 2 \times 2 = 48$ 種。
故所求機率為 $\frac{48}{1296} = \frac{1}{27}$。

===

---
id: V2-282
sourceNumber: 282
volume: 2
chapter: 機率與期望值
questionType: 填充
category: 經典必考
topics: [數學期望值, 圓的判別式, 二次不等式]
keywords: [圓方程式, 兩顆骰子, 期望獎金]
difficulty: 3
needsReview: false
teacherTip: 圓的一般式 $x^2 + y^2 + Dx + Ey + F = 0$ 為一圓的充要條件是 $D^2 + E^2 - 4F > 0$（配方後半徑平方大於 $0$）。
---

## 原題
投擲兩顆公正骰子所得點數和為 $k$，若 $k$ 使得方程式 $x^2 + y^2 + 2(k+1)x + 2ky + 19k + 20 = 0$ 為一圓，則可得獎金 $600$ 元，否則將損失 $150$ 元，則投擲一次的期望獎金為 ____ 元。

### 答案
$-25$

### 解析
將方程式配方：
$$[x + (k+1)]^2 + (y + k)^2 = (k+1)^2 + k^2 - (19k + 20) = 2k^2 - 17k - 19$$
方程式為一圓的充要條件為右式大於 $0$：
$$2k^2 - 17k - 19 > 0 \implies (2k - 19)(k + 1) > 0 \implies k > \frac{19}{2} \text{ 或 } k < -1$$
因為兩顆骰子點數和 $k \in \{2, 3, \dots, 12\}$，故符合條件者為 $k = 10, 11, 12$。
其出現情形分別有 $3, 2, 1$ 種，共 $6$ 種，機率為 $\frac{6}{36} = \frac{1}{6}$。
故投擲一次的期望獎金為：
$$E = \frac{1}{6} \times 600 + \frac{5}{6} \times (-150) = 100 - 125 = -25 \text{（元）}$$

## 變體 A | 更改圓方程式常數與獎懲金額
投擲兩顆公正骰子所得點數和為 $k$，若 $k$ 使得方程式 $x^2 + y^2 + 2kx + 2(k-1)y + 13k + 9 = 0$ 為一圓，則可得獎金 $540$ 元，否則將損失 $180$ 元，則投擲一次的期望獎金為 ____ 元。

### 答案
$20$

### 解析
方程式配方得 $(x+k)^2 + [y+(k-1)]^2 = k^2 + (k-1)^2 - 13k - 9 = 2k^2 - 15k - 8$。
為一圓須滿足 $(2k + 1)(k - 8) > 0 \implies k > 8$（因 $k \ge 2$），即 $k \in \{9, 10, 11, 12\}$。
出現情形共 $4 + 3 + 2 + 1 = 10$ 種，機率為 $\frac{10}{36} = \frac{5}{18}$。
期望獎金為：
$$E = \frac{5}{18} \times 540 + \frac{13}{18} \times (-180) = 150 - 130 = 20 \text{（元）}$$

## 變體 B | 提高成圓門檻至 $k \ge 11$
投擲兩顆公正骰子所得點數和為 $k$，若 $k$ 使得方程式 $x^2 + y^2 + 2(k+2)x + 2ky + 23k + 14 = 0$ 為一圓，則可得獎金 $720$ 元，否則將損失 $120$ 元，則投擲一次的期望獎金為 ____ 元。

### 答案
$-50$

### 解析
方程式配方得 $[x+(k+2)]^2 + (y+k)^2 = 2k^2 - 19k - 10 = (2k + 1)(k - 10)$。
為一圓須滿足 $k > 10$，即 $k \in \{11, 12\}$，出現情形共 $2 + 1 = 3$ 種，機率為 $\frac{3}{36} = \frac{1}{12}$。
期望獎金為：
$$E = \frac{1}{12} \times 720 + \frac{11}{12} \times (-120) = 60 - 110 = -50 \text{（元）}$$

===

---
id: V2-283
sourceNumber: 283
volume: 2
chapter: 三角比
questionType: 填充
category: 經典必考
topics: [極坐標, 三角形面積公式]
keywords: [極坐標面積, 旋轉不變性, 面積加減]
difficulty: 2
needsReview: false
teacherTip: 極坐標下利用原點 $O$ 將 $\triangle ABC$ 拆成 $\triangle OAB + \triangle OBC - \triangle OAC$，只要看相鄰兩點的角度差就能秒殺，不必先算三邊長！
---

## 原題
在極坐標上三點 $A[3, 23^\circ]$、$B[5, 83^\circ]$ 與 $C[4, 143^\circ]$，則 $\triangle ABC$ 的面積為 ____。

### 答案
$\frac{23\sqrt{3}}{4}$

### 解析
設極點（原點）為 $O$，觀察三點輻角差：
$$\angle AOB = 83^\circ - 23^\circ = 60^\circ, \quad \angle BOC = 143^\circ - 83^\circ = 60^\circ, \quad \angle AOC = 143^\circ - 23^\circ = 120^\circ$$
由於 $O, A, B, C$ 構成凸四邊形 $OABC$（因 $\overline{OB} = 5$ 大於 $\overline{AC}$ 與射線 $OB$ 交點到 $O$ 的距離 $\frac{12}{7}$），故：
$$\triangle ABC = \triangle OAB + \triangle OBC - \triangle OAC$$
分別代入面積公式 $\frac{1}{2}r_1 r_2 \sin\theta$：
$$\triangle ABC = \frac{1}{2} \cdot 3 \cdot 5 \sin 60^\circ + \frac{1}{2} \cdot 5 \cdot 4 \sin 60^\circ - \frac{1}{2} \cdot 3 \cdot 4 \sin 120^\circ$$
$$= \frac{\sqrt{3}}{4}(15 + 20 - 12) = \frac{23\sqrt{3}}{4}$$

## 變體 A | 更改三點極徑與輻角（夾角仍為 $60^\circ$ 與 $60^\circ$）
在極坐標上三點 $A[4, 15^\circ]$、$B[6, 75^\circ]$ 與 $C[2, 135^\circ]$，則 $\triangle ABC$ 的面積為 ____。

### 答案
$7\sqrt{3}$

### 解析
三點與極點 $O$ 所張夾角為 $\angle AOB = 60^\circ$、$\angle BOC = 60^\circ$、$\angle AOC = 120^\circ$。
由面積公式：
$$\triangle ABC = \triangle OAB + \triangle OBC - \triangle OAC = \frac{1}{2}(4 \cdot 6 + 6 \cdot 2 - 4 \cdot 2)\sin 60^\circ = \frac{\sqrt{3}}{4}(24 + 12 - 8) = 7\sqrt{3}$$

## 變體 B | 將夾角改為 $90^\circ$ 與 $90^\circ$（共線特例）
在極坐標上三點 $A[2, 10^\circ]$、$B[6, 100^\circ]$ 與 $C[4, 190^\circ]$，則 $\triangle ABC$ 的面積為 ____。

### 答案
$18$

### 解析
三點輻角差為 $\angle AOB = 90^\circ$、$\angle BOC = 90^\circ$、$\angle AOC = 180^\circ$，因此 $A, O, C$ 三點共線且 $\overline{OB} \perp \overline{AC}$。
底邊 $\overline{AC} = 2 + 4 = 6$，高 $\overline{OB} = 6$，故面積為：
$$\triangle ABC = \frac{1}{2} \times 6 \times 6 = 18$$

===

---
id: V2-284
sourceNumber: 284
volume: 2
chapter: 機率與期望值
questionType: 填充
category: 經典必考
topics: [二項分布, 同餘性質, 獨立事件機率]
keywords: [平方除以3餘數, 公正骰子, 倍數機率]
difficulty: 3
needsReview: false
teacherTip: 任何整數的平方除以 $3$ 只可能餘 $0$ 或 $1$，把問題直接轉換成「出現餘 $1$ 的次數為 $3$ 的倍數」即可用二項機率求解。
---

## 原題
投擲一顆公正骰子五次，設 $a_i$ 表示第 $i$ 次出現的點數，則 $a_1^2 + a_2^2 + a_3^2 + a_4^2 + a_5^2$ 為 $3$ 的倍數的機率為 ____。

### 答案
$\frac{1}{3}$

### 解析
觀察點數平方除以 $3$ 的餘數：
- 當 $a_i \in \{3, 6\}$ 時，$a_i^2 \equiv 0 \pmod{3}$，機率為 $\frac{2}{6} = \frac{1}{3}$。
- 當 $a_i \in \{1, 2, 4, 5\}$ 時，$a_i^2 \equiv 1 \pmod{3}$，機率為 $\frac{4}{6} = \frac{2}{3}$。

五個平方數之和為 $3$ 的倍數，等價於其中「$a_i^2 \equiv 1 \pmod{3}$」的次數為 $0$ 次或 $3$ 次。
因此所求機率為：
$$P = \left(\frac{1}{3}\right)^5 + C^5_3 \left(\frac{2}{3}\right)^3 \left(\frac{1}{3}\right)^2 = \frac{1}{243} + 10 \cdot \frac{8}{243} = \frac{81}{243} = \frac{1}{3}$$

## 變體 A | 改為投擲四次
投擲一顆公正骰子四次，設 $a_i$ 表示第 $i$ 次出現的點數，則 $a_1^2 + a_2^2 + a_3^2 + a_4^2$ 為 $3$ 的倍數的機率為 ____。

### 答案
$\frac{11}{27}$

### 解析
四個平方數之和為 $3$ 的倍數，等價於「$a_i^2 \equiv 1 \pmod{3}$」出現 $0$ 次或 $3$ 次：
$$P = \left(\frac{1}{3}\right)^4 + C^4_3 \left(\frac{2}{3}\right)^3 \left(\frac{1}{3}\right)^1 = \frac{1}{81} + 4 \cdot \frac{8}{81} = \frac{33}{81} = \frac{11}{27}$$

## 變體 B | 改為投擲六次
投擲一顆公正骰子六次，設 $a_i$ 表示第 $i$ 次出現的點數，則 $a_1^2 + a_2^2 + a_3^2 + a_4^2 + a_5^2 + a_6^2$ 為 $3$ 的倍數的機率為 ____。

### 答案
$\frac{25}{81}$

### 解析
六個平方數之和為 $3$ 的倍數，等價於「$a_i^2 \equiv 1 \pmod{3}$」出現 $0$ 次、$3$ 次或 $6$ 次：
$$P = \left(\frac{1}{3}\right)^6 + C^6_3 \left(\frac{2}{3}\right)^3 \left(\frac{1}{3}\right)^3 + \left(\frac{2}{3}\right)^6 = \frac{1 + 20 \cdot 8 + 64}{729} = \frac{225}{729} = \frac{25}{81}$$

===

---
id: V2-285
sourceNumber: 285
volume: 2
chapter: 三角比
questionType: 填充
category: 進階綜合
topics: [餘弦定理, 正弦定理, 托勒密定理, 內心與外接圓]
keywords: [角平分線, 圓內接四邊形, 托勒密定理, 特殊角三角形]
difficulty: 4
needsReview: false
teacherTip: 內心在角平分線上，故 $\angle BAD = \angle CAD = \frac{A}{2}$ 且 $\overline{BD} = \overline{CD}$；求 $\overline{AD}$ 用圓內接四邊形的托勒密定理最快！
---

## 原題
在 $\triangle ABC$ 中，$\overline{AB} = 3$，$\overline{BC} = 7$，$\overline{CA} = 8$，且 $I$ 為其內心，若 $\overrightarrow{AI}$ 交 $\triangle ABC$ 的外接圓於點 $D$，則 $\overline{BD} =$ ____，$\overline{AD} =$ ____。

### 答案
$\overline{BD} = \frac{7\sqrt{3}}{3}$，$\overline{AD} = \frac{11\sqrt{3}}{3}$

### 解析
在 $\triangle ABC$ 中，由餘弦定理得：
$$\cos A = \frac{3^2 + 8^2 - 7^2}{2 \cdot 3 \cdot 8} = \frac{24}{48} = \frac{1}{2} \implies \angle A = 60^\circ$$
因為 $I$ 為內心，$\overrightarrow{AI}$ 平分 $\angle A$，故 $\angle BAD = \angle CAD = 30^\circ$，從而等弧對等弦得 $\overline{BD} = \overline{CD}$。
設外接圓半徑為 $R$，由正弦定理：
$$2R = \frac{\overline{BC}}{\sin 60^\circ} = \frac{7}{\frac{\sqrt{3}}{2}} = \frac{14}{\sqrt{3}}$$
再對 $\triangle ABD$ 用正弦定理得：
$$\overline{BD} = 2R \sin\angle BAD = \frac{14}{\sqrt{3}} \cdot \sin 30^\circ = \frac{7}{\sqrt{3}} = \frac{7\sqrt{3}}{3}$$
因為 $A, B, D, C$ 四點共圓，由托勒密定理 $\overline{AD} \cdot \overline{BC} = \overline{AB} \cdot \overline{CD} + \overline{AC} \cdot \overline{BD}$，且 $\overline{BD} = \overline{CD} = \frac{7\sqrt{3}}{3}$：
$$\overline{AD} \cdot 7 = (3 + 8) \cdot \frac{7\sqrt{3}}{3} \implies \overline{AD} = \frac{11\sqrt{3}}{3}$$

## 變體 A | 改為三邊長 $(5, 7, 8)$（仍滿足 $\angle A = 60^\circ$）
在 $\triangle ABC$ 中，$\overline{AB} = 5$，$\overline{BC} = 7$，$\overline{CA} = 8$，且 $I$ 為其內心，若 $\overrightarrow{AI}$ 交 $\triangle ABC$ 的外接圓於點 $D$，則 $\overline{BD} =$ ____，$\overline{AD} =$ ____。

### 答案
$\overline{BD} = \frac{7\sqrt{3}}{3}$，$\overline{AD} = \frac{13\sqrt{3}}{3}$

### 解析
由餘弦定理 $\cos A = \frac{5^2 + 8^2 - 7^2}{2 \cdot 5 \cdot 8} = \frac{40}{80} = \frac{1}{2}$，故 $\angle A = 60^\circ$，外接圓直徑仍為 $2R = \frac{14}{\sqrt{3}}$，因此 $\overline{BD} = \overline{CD} = 2R \sin 30^\circ = \frac{7\sqrt{3}}{3}$。
由托勒密定理：
$$\overline{AD} \cdot 7 = (5 + 8) \cdot \frac{7\sqrt{3}}{3} \implies \overline{AD} = \frac{13\sqrt{3}}{3}$$

## 變體 B | 改為鈍角三角形三邊長 $(3, 7, 5)$（$\angle A = 120^\circ$）
在 $\triangle ABC$ 中，$\overline{AB} = 3$，$\overline{BC} = 7$，$\overline{CA} = 5$，且 $I$ 為其內心，若 $\overrightarrow{AI}$ 交 $\triangle ABC$ 的外接圓於點 $D$，則 $\overline{BD} =$ ____，$\overline{AD} =$ ____。

### 答案
$\overline{BD} = 7$，$\overline{AD} = 8$

### 解析
由餘弦定理 $\cos A = \frac{3^2 + 5^2 - 7^2}{2 \cdot 3 \cdot 5} = -\frac{1}{2}$，故 $\angle A = 120^\circ$，$\angle BAD = \angle CAD = 60^\circ$。
由正弦定理 $2R = \frac{7}{\sin 120^\circ} = \frac{14}{\sqrt{3}}$，故：
$$\overline{BD} = \overline{CD} = 2R \sin 60^\circ = \frac{14}{\sqrt{3}} \cdot \frac{\sqrt{3}}{2} = 7$$
再由托勒密定理 $\overline{AD} \cdot 7 = (3 + 5) \cdot 7 \implies \overline{AD} = 8$。

===

---
id: V2-286
sourceNumber: 286
volume: 2
chapter: 三角比
questionType: 填充
category: 進階綜合
topics: [歐拉不等式, 內切圓與外接圓半徑, 函數極值]
keywords: [外接圓半徑, 內切圓半徑, 歐拉不等式, 算幾不等式陷阱]
difficulty: 4
needsReview: false
teacherTip: 切忌直接對 $R+r$ 套用算幾不等式（會誤得 $R=r$ 而違背幾何事實）！務必記得任意三角形恆滿足歐拉不等式 $R \ge 2r$，等號成立於正三角形。
---

## 原題
在 $\triangle ABC$ 中，$\overline{BC} = a$、$\overline{CA} = b$、$\overline{AB} = c$，且令 $R, r$ 分別為其外接圓及內切圓半徑，若 $(a+b+c):abc = 1:72$，則 $R + r$ 的最小值為 ____。

### 答案
$9\sqrt{2}$

### 解析
設 $\triangle ABC$ 的半周長為 $s = \frac{a+b+c}{2}$，由三角形面積公式 $\Delta = rs = \frac{abc}{4R}$，可得：
$$Rr = \frac{abc}{4s} = \frac{abc}{2(a+b+c)} = \frac{72}{2} = 36$$
若直接套用算幾不等式 $R + r \ge 2\sqrt{Rr} = 12$，等號成立於 $R = r = 6$，但對任意三角形而言，由歐拉定理 $OI^2 = R(R - 2r) \ge 0$ 知必有歐拉不等式 $R \ge 2r$，故 $R = r = 6$ 無法構成三角形。
將 $R = \frac{36}{r}$ 代入 $R \ge 2r$ 得：
$$\frac{36}{r} \ge 2r \implies r^2 \le 18 \implies 0 < r \le 3\sqrt{2}$$
考慮函數 $f(r) = R + r = \frac{36}{r} + r$，它在區間 $(0, 6]$ 上嚴格遞減；因 $3\sqrt{2} < 6$，故當 $r$ 取到最大值 $3\sqrt{2}$ 時，$R + r$ 取得最小值：
$$r = 3\sqrt{2}, \quad R = 6\sqrt{2} \implies R + r = 9\sqrt{2}$$
（此時 $\triangle ABC$ 為邊長 $6\sqrt{6}$ 的正三角形，經檢驗 $\frac{(6\sqrt{6})^3}{3 \cdot 6\sqrt{6}} = 72$，確實成立。）

## 變體 A | 更改比例為 $(a+b+c):abc = 1:16$（整數最小值）
在 $\triangle ABC$ 中，$\overline{BC} = a$、$\overline{CA} = b$、$\overline{AB} = c$，令 $R, r$ 分別為其外接圓及內切圓半徑，若 $(a+b+c):abc = 1:16$，則 $R + r$ 的最小值為 ____。

### 答案
$6$

### 解析
由面積公式得 $Rr = \frac{abc}{2(a+b+c)} = \frac{16}{2} = 8$。
由歐拉不等式 $R \ge 2r$，代入 $R = \frac{8}{r}$ 得 $\frac{8}{r} \ge 2r \implies 0 < r \le 2$。
因 $f(r) = r + \frac{8}{r}$ 在 $(0, 2\sqrt{2}]$ 上嚴格遞減，故當 $r = 2, R = 4$（邊長 $4\sqrt{3}$ 之正三角形）時，取得最小值 $R + r = 4 + 2 = 6$。

## 變體 B | 改求 $R + 2r$ 的最小值（算幾不等式與歐拉不等式同時取等號）
在 $\triangle ABC$ 中，$\overline{BC} = a$、$\overline{CA} = b$、$\overline{AB} = c$，令 $R, r$ 分別為其外接圓及內切圓半徑，若 $(a+b+c):abc = 1:36$，則 $R + 2r$ 的最小值為 ____。

### 答案
$12$

### 解析
由面積公式得 $Rr = \frac{abc}{2(a+b+c)} = \frac{36}{2} = 18$。
由算幾不等式：
$$R + 2r \ge 2\sqrt{R \cdot 2r} = 2\sqrt{36} = 12$$
等號成立於 $R = 2r$，即 $r = 3, R = 6$，恰滿足歐拉不等式的等號條件（邊長 $6\sqrt{3}$ 之正三角形），故最小值確實為 $12$。

===

---
id: V2-287
sourceNumber: 287
volume: 2
chapter: 三角比
questionType: 填充
category: 經典必考
topics: [正弦定理, 外接圓面積]
keywords: [等腰三角形, 正弦定理, 外接圓半徑]
difficulty: 2
needsReview: false
teacherTip: 本題完全不需要先算出 $\overline{CD}$！直接對 $\triangle ABD$ 用正弦定理求出 $\sin D$，再對 $\triangle ACD$ 用正弦定理求出外接圓半徑 $R$ 即可。
---

## 原題
如右圖，設 $\overline{AB} = 6$，$\overline{AC} = \overline{AD} = 3$，$B, C, D$ 三點共線，且 $\cos B = \frac{2\sqrt{2}}{3}$，則 $\triangle ACD$ 的外接圓面積為 ____。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg">
  <polygon points="168.8,56.9 24.0,108.1 226.0,108.1" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="168.8" y1="56.9" x2="111.5" y2="108.1" stroke="currentColor" stroke-width="1.4"/>
  <text x="164.8" y="49.9" font-size="12" fill="currentColor">A</text>
  <text x="12.0" y="122.1" font-size="12" fill="currentColor">B</text>
  <text x="107.5" y="123.1" font-size="12" fill="currentColor">C</text>
  <text x="230.0" y="122.1" font-size="12" fill="currentColor">D</text>
</svg>

### 答案
$\frac{81\pi}{16}$

### 解析
由 $\cos B = \frac{2\sqrt{2}}{3}$ 得 $\sin B = \sqrt{1 - \frac{8}{9}} = \frac{1}{3}$。
在 $\triangle ABD$ 中，由正弦定理：
$$\frac{\overline{AB}}{\sin D} = \frac{\overline{AD}}{\sin B} \implies \frac{6}{\sin D} = \frac{3}{\frac{1}{3}} = 9 \implies \sin D = \frac{2}{3}$$
設 $\triangle ACD$ 的外接圓半徑為 $R$，在 $\triangle ACD$ 中由正弦定理：
$$2R = \frac{\overline{AC}}{\sin D} = \frac{3}{\frac{2}{3}} = \frac{9}{2} \implies R = \frac{9}{4}$$
故 $\triangle ACD$ 的外接圓面積為 $\pi R^2 = \frac{81\pi}{16}$。

## 變體 A | 更改邊長為 $\overline{AB} = 10$、$\overline{AC} = \overline{AD} = 8$ 與 $\cos B = \frac{4}{5}$
如圖，設 $\overline{AB} = 10$，$\overline{AC} = \overline{AD} = 8$，$B, C, D$ 三點共線，且 $\cos B = \frac{4}{5}$，則 $\triangle ACD$ 的外接圓面積為 ____。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg">
  <polygon points="145.6,36.9 24.0,128.1 226.0,128.1" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="145.6" y1="36.9" x2="65.2" y2="128.1" stroke="currentColor" stroke-width="1.4"/>
  <text x="141.6" y="29.9" font-size="12" fill="currentColor">A</text>
  <text x="12.0" y="142.1" font-size="12" fill="currentColor">B</text>
  <text x="61.2" y="143.1" font-size="12" fill="currentColor">C</text>
  <text x="230.0" y="142.1" font-size="12" fill="currentColor">D</text>
</svg>

### 答案
$\frac{256\pi}{9}$

### 解析
由 $\cos B = \frac{4}{5}$ 得 $\sin B = \frac{3}{5}$（且點 $A$ 到直線 $BD$ 之距離 $10 \cdot \frac{3}{5} = 6 < 8$，故 $C, D$ 存在）。
在 $\triangle ABD$ 中，由正弦定理得 $\sin D = \frac{10 \cdot \frac{3}{5}}{8} = \frac{3}{4}$。
在 $\triangle ACD$ 中，$2R = \frac{8}{\frac{3}{4}} = \frac{32}{3} \implies R = \frac{16}{3}$，故外接圓面積為 $\frac{256\pi}{9}$。

## 變體 B | 更改邊長為 $\overline{AB} = 8$、$\overline{AC} = \overline{AD} = 5$ 與 $\cos B = \frac{\sqrt{15}}{4}$
如圖，設 $\overline{AB} = 8$，$\overline{AC} = \overline{AD} = 5$，$B, C, D$ 三點共線，且 $\cos B = \frac{\sqrt{15}}{4}$，則 $\triangle ACD$ 的外接圓面積為 ____。

### 圖形
<svg viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg">
  <polygon points="150.9,66.1 24.0,98.9 226.0,98.9" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="150.9" y1="66.1" x2="75.8" y2="98.9" stroke="currentColor" stroke-width="1.4"/>
  <text x="146.9" y="59.099999999999994" font-size="12" fill="currentColor">A</text>
  <text x="12.0" y="112.9" font-size="12" fill="currentColor">B</text>
  <text x="71.8" y="113.9" font-size="12" fill="currentColor">C</text>
  <text x="230.0" y="112.9" font-size="12" fill="currentColor">D</text>
</svg>

### 答案
$\frac{625\pi}{16}$

### 解析
由 $\cos B = \frac{\sqrt{15}}{4}$ 得 $\sin B = \frac{1}{4}$（點 $A$ 到直線 $BD$ 之距離 $8 \cdot \frac{1}{4} = 2 < 5$，故 $C, D$ 存在）。
在 $\triangle ABD$ 中，由正弦定理得 $\sin D = \frac{8 \cdot \frac{1}{4}}{5} = \frac{2}{5}$。
在 $\triangle ACD$ 中，$2R = \frac{5}{\frac{2}{5}} = \frac{25}{2} \implies R = \frac{25}{4}$，故外接圓面積為 $\frac{625\pi}{16}$。

===

---
id: V2-288
sourceNumber: 288
volume: 2
chapter: 三角比
questionType: 填充
category: 進階綜合
topics: [極坐標, 餘弦定理, 差角公式, 三角形面積]
keywords: [四邊形頂點順序, 差角公式, 極坐標三角形面積]
difficulty: 4
needsReview: false
teacherTip: 四邊形 $ABCD$ 的頂點依序為 $A, B, C, D$，代表 $B$ 與 $D$ 分居對角線 $\overline{AC}$ 兩側，因此 $\angle CAD = 60^\circ - \alpha$，而非 $60^\circ + \alpha$！
---

## 原題
在極坐標平面上，四邊形 $ABCD$ 的頂點為 $A[0, 0^\circ]$、$B[4, \alpha]$、$C[2\sqrt{19}, 0^\circ]$ 與 $D[4, \beta]$，其中 $0^\circ \le \alpha \le 90^\circ$，若 $\angle ABC = 120^\circ$，且 $\angle BAD = 60^\circ$，則 $\triangle ACD$ 的面積為 ____。

### 答案
$4\sqrt{3}$

### 解析
在 $\triangle ABC$ 中，已知 $\overline{AB} = 4$、$\overline{AC} = 2\sqrt{19}$、$\angle ABC = 120^\circ$。設 $\overline{BC} = x > 0$，由餘弦定理：
$$(2\sqrt{19})^2 = 4^2 + x^2 - 2 \cdot 4 \cdot x \cos 120^\circ \implies 76 = 16 + x^2 + 4x$$
$$x^2 + 4x - 60 = 0 \implies (x + 10)(x - 6) = 0 \implies x = 6$$
接著求 $\alpha = \angle BAC$：由餘弦定理得
$$\cos\alpha = \frac{4^2 + (2\sqrt{19})^2 - 6^2}{2 \cdot 4 \cdot 2\sqrt{19}} = \frac{56}{16\sqrt{19}} = \frac{7}{2\sqrt{19}}$$
因為 $0^\circ \le \alpha \le 90^\circ$，故 $\sin\alpha = \sqrt{1 - \frac{49}{76}} = \frac{3\sqrt{3}}{2\sqrt{19}}$。
由於 $ABCD$ 為四邊形，$B$ 與 $D$ 位於對角線 $\overline{AC}$ 的異側，又 $\angle BAD = 60^\circ$，故 $\angle CAD = 60^\circ - \alpha$。
由正弦差角公式：
$$\sin\angle CAD = \sin(60^\circ - \alpha) = \sin 60^\circ \cos\alpha - \cos 60^\circ \sin\alpha = \frac{\sqrt{3}}{2} \cdot \frac{7}{2\sqrt{19}} - \frac{1}{2} \cdot \frac{3\sqrt{3}}{2\sqrt{19}} = \frac{4\sqrt{3}}{4\sqrt{19}} = \frac{\sqrt{3}}{\sqrt{19}}$$
因此 $\triangle ACD$ 的面積為：
$$\triangle ACD = \frac{1}{2} \cdot \overline{AD} \cdot \overline{AC} \cdot \sin\angle CAD = \frac{1}{2} \cdot 4 \cdot 2\sqrt{19} \cdot \frac{\sqrt{3}}{\sqrt{19}} = 4\sqrt{3}$$

## 變體 A | 更改點 $D$ 的極徑為 $6$
在極坐標平面上，四邊形 $ABCD$ 的頂點為 $A[0, 0^\circ]$、$B[4, \alpha]$、$C[2\sqrt{19}, 0^\circ]$ 與 $D[6, \beta]$，其中 $0^\circ \le \alpha \le 90^\circ$，若 $\angle ABC = 120^\circ$，且 $\angle BAD = 60^\circ$，則 $\triangle ACD$ 的面積為 ____。

### 答案
$6\sqrt{3}$

### 解析
同原題求得 $\sin\angle CAD = \sin(60^\circ - \alpha) = \frac{\sqrt{3}}{\sqrt{19}}$。
代入 $\overline{AD} = 6$ 與 $\overline{AC} = 2\sqrt{19}$，得：
$$\triangle ACD = \frac{1}{2} \cdot 6 \cdot 2\sqrt{19} \cdot \frac{\sqrt{3}}{\sqrt{19}} = 6\sqrt{3}$$

## 變體 B | 改為整數極徑 $B[3, \alpha]$、$C[7, 0^\circ]$、$D[5, \beta]$
在極坐標平面上，四邊形 $ABCD$ 的頂點為 $A[0, 0^\circ]$、$B[3, \alpha]$、$C[7, 0^\circ]$ 與 $D[5, \beta]$，其中 $0^\circ \le \alpha \le 90^\circ$，若 $\angle ABC = 120^\circ$，且 $\angle BAD = 60^\circ$，則 $\triangle ACD$ 的面積為 ____。

### 答案
$\frac{15\sqrt{3}}{4}$

### 解析
在 $\triangle ABC$ 中，設 $\overline{BC} = x > 0$，由餘弦定理 $7^2 = 3^2 + x^2 + 3x \implies x^2 + 3x - 40 = 0 \implies x = 5$。
由餘弦定理得 $\cos\alpha = \frac{3^2 + 7^2 - 5^2}{2 \cdot 3 \cdot 7} = \frac{33}{42} = \frac{11}{14}$，故 $\sin\alpha = \frac{5\sqrt{3}}{14}$。
因 $B, D$ 在 $\overline{AC}$ 異側，故 $\angle CAD = 60^\circ - \alpha$，得：
$$\sin(60^\circ - \alpha) = \frac{\sqrt{3}}{2} \cdot \frac{11}{14} - \frac{1}{2} \cdot \frac{5\sqrt{3}}{14} = \frac{6\sqrt{3}}{28} = \frac{3\sqrt{3}}{14}$$
因此 $\triangle ACD = \frac{1}{2} \cdot 5 \cdot 7 \cdot \frac{3\sqrt{3}}{14} = \frac{15\sqrt{3}}{4}$。

===

---
id: V2-289
sourceNumber: 289
volume: 2
chapter: 機率與期望值
questionType: 填充
category: 經典必考
topics: [數學期望值, 期望值線性性質, 立方和公式]
keywords: [不均勻骰子, 成正比機率, 投擲兩次]
difficulty: 3
needsReview: false
teacherTip: 先算投擲一次的期望值 $E_1$，再利用期望值的線性性質乘以 $2$（注意題目問的是投擲「兩次」的總期望值！）。
---

## 原題
有兩顆大小相同的骰子，其中一顆是均勻的，出現各面的機率均相同；另一顆是不均勻的，其各面出現的機率恰與其點數成正比。今投擲此兩顆骰子同時出現 $k$ 點時，可獲得 $k^2$ 元，則同時擲此兩顆骰子兩次，其期望值為 ____ 元。

### 答案
$7$

### 解析
均勻骰子出現 $k$ 點的機率為 $\frac{1}{6}$；不均勻骰子出現 $k$ 點的機率與 $k$ 成正比，因 $1+2+3+4+5+6 = 21$，故出現 $k$ 點的機率為 $\frac{k}{21}$。
兩顆骰子投擲一次同時出現 $k$ 點的機率為 $\frac{1}{6} \cdot \frac{k}{21} = \frac{k}{126}$。
因此投擲一次的期望值為：
$$E_1 = \sum_{k=1}^{6} \frac{k}{126} \cdot k^2 = \frac{1}{126} \sum_{k=1}^{6} k^3 = \frac{1}{126} \left(\frac{6 \cdot 7}{2}\right)^2 = \frac{441}{126} = \frac{7}{2}$$
因為兩次投擲獨立，由期望值的線性性質，投擲兩次的總期望值為：
$$E = 2 E_1 = 2 \times \frac{7}{2} = 7 \text{（元）}$$

## 變體 A | 改為同時出現 $k$ 點得 $k$ 元，共投擲三次
有兩顆骰子，一顆均勻，另一顆出現各面的機率與其點數成正比。今投擲此兩顆骰子同時出現 $k$ 點時可獲得 $k$ 元，則同時擲此兩顆骰子三次，其期望值為 ____ 元。

### 答案
$\frac{13}{6}$

### 解析
投擲一次同時出現 $k$ 點的機率為 $\frac{k}{126}$，單次期望值為：
$$E_1 = \sum_{k=1}^{6} \frac{k}{126} \cdot k = \frac{1}{126} \sum_{k=1}^{6} k^2 = \frac{1}{126} \cdot \frac{6 \cdot 7 \cdot 13}{6} = \frac{91}{126} = \frac{13}{18}$$
投擲三次的總期望值為 $3 E_1 = 3 \times \frac{13}{18} = \frac{13}{6}$ 元。

## 變體 B | 改為不均勻骰子出現 $k$ 點機率與 $(7-k)$ 成正比，共投擲三次
有兩顆骰子，一顆均勻，另一顆出現 $k$ 點的機率與 $(7-k)$ 成正比。今投擲此兩顆骰子同時出現 $k$ 點時可獲得 $k^2$ 元，則同時擲此兩顆骰子三次，其期望值為 ____ 元。

### 答案
$\frac{14}{3}$

### 解析
不均勻骰子出現 $k$ 點的機率為 $\frac{7-k}{21}$，單次同時出現 $k$ 點的機率為 $\frac{7-k}{126}$。
單次期望值為：
$$E_1 = \frac{1}{126} \sum_{k=1}^{6} (7-k)k^2 = \frac{1}{126}\left(7\sum_{k=1}^{6} k^2 - \sum_{k=1}^{6} k^3\right) = \frac{7 \cdot 91 - 441}{126} = \frac{196}{126} = \frac{14}{9}$$
投擲三次的總期望值為 $3 E_1 = 3 \times \frac{14}{9} = \frac{14}{3}$ 元。

===
