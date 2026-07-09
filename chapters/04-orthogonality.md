# 第四章：正交性

> 90 度不仅是几何，更是"完全解耦"的代名词。

---

## §4.1 正交子空间 — 四个子空间的延续

<svg viewBox="0 0 500 240" xmlns="http://www.w3.org/2000/svg" style="max-width:540px;width:100%;">
  <defs>
    <marker id="o1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- R^n split -->
  <rect x="15" y="15" width="225" height="210" rx="10" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="127" y="45" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#3C3489">ℝⁿ = Row(A) ⊕ Nul(A)</text>

  <!-- Row space -->
  <rect x="35" y="65" width="185" height="65" rx="6" fill="var(--color-background-primary)" stroke="#1D9E75" stroke-width="1.5"/>
  <text x="127" y="92" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" fill="#1D9E75" font-weight="500">行空间 Row(A)</text>
  <text x="127" y="112" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#5DCAA5">r 维</text>

  <!-- Nullspace -->
  <rect x="35" y="145" width="185" height="65" rx="6" fill="var(--color-background-primary)" stroke="#D85A30" stroke-width="1.5" stroke-dasharray="4,2"/>
  <text x="127" y="172" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" fill="#D85A30" font-weight="500">零空间 Nul(A)</text>
  <text x="127" y="192" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#D85A30">n − r 维</text>

  <!-- Key text -->
  <text x="220" y="180" font-family="-apple-system,sans-serif" font-size="16" fill="#888780">⊥</text>
  <text x="50" y="138" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">正交，直和</text>

  <!-- R^n explanation -->
  <rect x="260" y="15" width="225" height="210" rx="10" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="372" y="45" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#085041">任何 x 都可拆成两份</text>

  <text x="310" y="80" font-family="-apple-system,sans-serif" font-size="12" fill="#1D9E75">x_row</text>
  <text x="310" y="100" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">在行空间里</text>

  <line x1="370" y1="90" x2="420" y2="90" stroke="#888780" stroke-width="0.8"/>

  <text x="310" y="130" font-family="-apple-system,sans-serif" font-size="12" fill="#D85A30">x_null</text>
  <text x="310" y="150" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">在零空间里</text>

  <rect x="295" y="175" width="155" height="36" rx="6" fill="var(--color-background-secondary)" stroke="var(--color-border-tertiary)" stroke-width="0.5"/>
  <text x="372" y="198" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#534AB7" font-weight="500">x = x_row + x_null</text>
</svg>

---

## §4.2 投影 — 最小二乘的几何本质

### 投影到一条直线

把向量 b 投影到 a 所在的直线：

$$
p = \frac{a^T b}{a^T a} \cdot a = P b
$$

<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;">
  <defs>
    <marker id="o2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="30" y1="200" x2="330" y2="200" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="30" y1="200" x2="30" y2="20" stroke="#E8E8E8" stroke-width="0.5"/>

  <!-- Direction line a -->
  <line x1="30" y1="200" x2="300" y2="50" stroke="#1D9E75" stroke-width="1.5" stroke-dasharray="6,3"/>
  <text x="305" y="48" font-family="-apple-system,sans-serif" font-size="12" fill="#1D9E75">直线 L（a 的方向）</text>

  <!-- Vector b -->
  <line x1="30" y1="200" x2="220" y2="80" stroke="#6c757d" stroke-width="2" marker-end="url(#o2)"/>
  <text x="225" y="76" font-family="-apple-system,sans-serif" font-size="13" fill="#6c757d">b</text>

  <!-- Projection p -->
  <line x1="30" y1="200" x2="200" y2="130" stroke="#534AB7" stroke-width="2.5" marker-end="url(#o2)"/>
  <circle cx="200" cy="130" r="4" fill="#534AB7"/>
  <text x="205" y="126" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#534AB7">p = Pb</text>

  <!-- Error vector e = b - p -->
  <line x1="200" y1="130" x2="220" y2="80" stroke="#D85A30" stroke-width="1.5" marker-end="url(#o2)"/>
  <text x="228" y="108" font-family="-apple-system,sans-serif" font-size="12" fill="#D85A30">e = b − p</text>

  <!-- Right angle symbol -->
  <line x1="200" y1="130" x2="188" y2="118" stroke="#D85A30" stroke-width="0.8"/>
  <line x1="188" y1="118" x2="176" y2="130" stroke="#D85A30" stroke-width="0.8"/>

  <text x="120" y="228" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">p 是 L 上离 b 最近的点，e ⟂ L</text>
</svg>

### 投影到子空间（列空间）

把 b 投影到 A 的列空间上：

$$
p = A(A^T A)^{-1} A^T b \quad \text{即} \quad P = A(A^T A)^{-1} A^T
$$

P² = P（投影两次和投影一次一样）— 因为你已经在子空间里了。

---

## §4.3 最小二乘法

当 Ax = b **无解**时（b 不在 Col(A) 中），求最接近的解 x̂，使 ||Ax̂ − b|| 最小。

解**正规方程**：

$$
A^T A \hat{x} = A^T b
$$

### 应用：线性回归

<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;">
  <line x1="50" y1="200" x2="310" y2="200" stroke="#6c757d" stroke-width="0.8"/>
  <line x1="50" y1="200" x2="50" y2="30" stroke="#6c757d" stroke-width="0.8"/>

  <!-- Data points -->
  <circle cx="110" cy="150" r="4" fill="#534AB7"/>
  <circle cx="150" cy="110" r="4" fill="#534AB7"/>
  <circle cx="190" cy="130" r="4" fill="#534AB7"/>
  <circle cx="240" cy="80" r="4" fill="#534AB7"/>
  <circle cx="280" cy="100" r="4" fill="#534AB7"/>

  <!-- Best fit line -->
  <line x1="82" y1="178" x2="308" y2="68" stroke="#D85A30" stroke-width="2"/>
  <text x="310" y="66" font-family="-apple-system,sans-serif" font-size="12" fill="#D85A30">y = mx + c</text>

  <!-- Error lines -->
  <line x1="110" y1="150" x2="110" y2="162" stroke="#D85A30" stroke-width="0.8" stroke-dasharray="2,2"/>
  <line x1="150" y1="110" x2="150" y2="142" stroke="#D85A30" stroke-width="0.8" stroke-dasharray="2,2"/>
  <line x1="190" y1="130" x2="190" y2="122" stroke="#D85A30" stroke-width="0.8" stroke-dasharray="2,2"/>
  <line x1="240" y1="80" x2="240" y2="98" stroke="#D85A30" stroke-width="0.8" stroke-dasharray="2,2"/>
  <line x1="280" y1="100" x2="280" y2="78" stroke="#D85A30" stroke-width="0.8" stroke-dasharray="2,2"/>

  <text x="160" y="228" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">最小化垂直距离的平方和</text>
</svg>

---

## §4.4 标准正交基与 Gram-Schmidt

### 标准正交矩阵 Q

$$
Q^T Q = I
$$

**Q 的列互相垂直且长度为 1。** 最美性质：Q⁻¹ = Qᵀ。

<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" style="max-width:460px;width:100%;">
  <defs>
    <marker id="o3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- Left: standard basis -->
  <rect x="15" y="15" width="185" height="190" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="107" y="44" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#3C3489">标准正交基 [e₁, e₂]</text>

  <line x1="60" y1="170" x2="180" y2="170" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="60" y1="170" x2="60" y2="40" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="60" y1="170" x2="155" y2="170" stroke="#1D9E75" stroke-width="2" marker-end="url(#o3)"/>
  <text x="160" y="167" font-family="-apple-system,sans-serif" font-size="12" fill="#1D9E75">e₁</text>
  <line x1="60" y1="170" x2="60" y2="75" stroke="#D85A30" stroke-width="2" marker-end="url(#o3)"/>
  <text x="52" y="70" font-family="-apple-system,sans-serif" font-size="12" fill="#D85A30">e₂</text>
  <rect x="55" y="165" width="10" height="10" fill="none" stroke="#888780" stroke-width="0.8"/>

  <!-- Right: orthogonal basis after rotation -->
  <rect x="220" y="15" width="185" height="190" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="312" y="44" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#085041">旋转后的正交基</text>

  <line x1="265" y1="170" x2="385" y2="170" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="265" y1="170" x2="265" y2="40" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="265" y1="170" x2="345" y2="95" stroke="#1D9E75" stroke-width="2" marker-end="url(#o3)"/>
  <text x="350" y="92" font-family="-apple-system,sans-serif" font-size="12" fill="#1D9E75">q₁</text>
  <line x1="265" y1="170" x2="340" y2="155" stroke="#D85A30" stroke-width="2" marker-end="url(#o3)"/>
  <text x="293" y="172" font-family="-apple-system,sans-serif" font-size="12" fill="#D85A30">q₂</text>
  <rect x="380" y="125" width="10" height="10" fill="none" stroke="#888780" stroke-width="0.8"/>

  <text x="270" y="220" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">依然是 90°，QᵀQ = I</text>
</svg>

### Gram-Schmidt 正交化

把任意一组基 {a, b, c, ...} 变成正交基 {q₁, q₂, q₃, ...}：

1. q₁ = a / ||a||
2. q₂ = (b − proj_{q₁}(b)) / ||...|| — 去掉 b 在 q₁ 上的分量
3. 依此类推

---

## 🔥 同济对比

1. **不讲最小二乘法。** 学生学完不知道怎么做线性回归。
2. **Gram-Schmidt 压缩成几行。** 标准正交矩阵 Q 和 QR 分解被忽略。
3. **傅里叶变换缺失。** FFT 是把信号投影到正交正弦基上——完全可以用本章的概念解释。

---

## 本章小结

- 正交 = 完全解耦，P² = P
- 最小二乘：正规方程 AᵀAx̂ = Aᵀb
- 正交矩阵 Q：Qᵀ = Q⁻¹，保持长度
- Gram-Schmidt → QR 分解
