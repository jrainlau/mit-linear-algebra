# 第三章：向量空间与子空间

> 整个线性代数，四个字：四个子空间。Strang 全书的核心。

---

## §3.1 向量空间的定义

一个向量空间 V 是满足以下条件的向量的集合：

1. **包含零向量**
2. **对加法封闭**：两个向量相加还在空间里
3. **对标量乘法封闭**：向量缩放还在空间里

**直觉**：你在空间里，无论怎么走、怎么缩放，都出不去。

### 三个例子，一张图

<svg viewBox="0 0 540 320" xmlns="http://www.w3.org/2000/svg" style="max-width:580px;width:100%;">
  <defs>
    <marker id="v1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- Panel 1: R² (entire plane) -->
  <rect x="15" y="10" width="160" height="200" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="95" y="34" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#534AB7">ℝ²  整个平面</text>
  <line x1="45" y1="180" x2="160" y2="180" stroke="#AFA9EC" stroke-width="0.8"/>
  <line x1="45" y1="180" x2="45" y2="30" stroke="#AFA9EC" stroke-width="0.8"/>
  <line x1="45" y1="180" x2="135" y2="90" stroke="#534AB7" stroke-width="1.5" marker-end="url(#v1)"/>
  <line x1="45" y1="180" x2="100" y2="60" stroke="#534AB7" stroke-width="1.5" marker-end="url(#v1)"/>
  <line x1="45" y1="180" x2="70" y2="130" stroke="#534AB7" stroke-width="1.5" marker-end="url(#v1)"/>
  <text x="95" y="210" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#3C3489">任何 (x, y) 向量</text>

  <!-- Panel 2: Line through origin (1D subspace) -->
  <rect x="190" y="10" width="160" height="200" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="270" y="34" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#085041">过原点的直线</text>
  <line x1="220" y1="180" x2="310" y2="180" stroke="#9FE1CB" stroke-width="0.8"/>
  <line x1="220" y1="180" x2="220" y2="30" stroke="#9FE1CB" stroke-width="0.8"/>
  <line x1="220" y1="180" x2="310" y2="50" stroke="#D85A30" stroke-width="2" opacity="0.8"/>
  <line x1="220" y1="180" x2="250" y2="135" stroke="#1D9E75" stroke-width="1.5" marker-end="url(#v1)"/>
  <line x1="220" y1="180" x2="290" y2="75" stroke="#1D9E75" stroke-width="1.5" marker-end="url(#v1)"/>
  <text x="270" y="210" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#085041">ℝ² 的 1 维子空间</text>

  <!-- Panel 3: Line NOT through origin -->
  <rect x="365" y="10" width="160" height="200" rx="8" fill="#FAECE7" stroke="#F5C4B3" stroke-width="0.5"/>
  <text x="445" y="34" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#993C1D">不过原点的直线</text>
  <line x1="395" y1="180" x2="485" y2="180" stroke="#F5C4B3" stroke-width="0.8"/>
  <line x1="395" y1="180" x2="395" y2="30" stroke="#F5C4B3" stroke-width="0.8"/>
  <line x1="395" y1="155" x2="485" y2="25" stroke="#D85A30" stroke-width="2" opacity="0.8"/>
  <line x1="395" y1="155" x2="445" y2="85" stroke="#D85A30" stroke-width="1.5" marker-end="url(#v1)"/>
  <line x1="395" y1="155" x2="465" y2="45" stroke="#D85A30" stroke-width="1.5" marker-end="url(#v1)"/>
  <text x="445" y="210" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#993C1D">不是子空间！</text>
  <text x="445" y="226" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="10" fill="#993C1D">缩放 0 倍得到原点，但原点不在线上</text>

  <!-- Bottom: key takeaway -->
  <rect x="60" y="252" width="420" height="50" rx="8" fill="var(--color-background-secondary)" stroke="var(--color-border-tertiary)" stroke-width="0.5"/>
  <text x="270" y="274" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" fill="#534AB7" font-weight="500">所有子空间必须过原点</text>
  <text x="270" y="294" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">因为 0·v = 0 必须在空间里</text>
</svg>

---

## §3.2 列空间与零空间

**这是 Strang 最大的贡献——用"列空间"和"零空间"这两个视角看同一个矩阵。**

### 列空间 Col(A)

$$
\text{Col}(A) = \{Ax \mid x \in \mathbb{R}^n\}
$$

A 的各列的**所有线性组合** = A 能"到达"的一切。

**列空间的维数 = 秩 r**

### 零空间 Nul(A)

$$
\text{Nul}(A) = \{x \mid Ax = 0\}
$$

所有被 A 映射到 0 的向量。这些向量被 A"压平"了。

**零空间的维数 = n − r**

<svg viewBox="0 0 540 280" xmlns="http://www.w3.org/2000/svg" style="max-width:580px;width:100%;">
  <defs>
    <marker id="v2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- Input space (R^n) -->
  <rect x="15" y="40" width="150" height="190" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="90" y="68" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#3C3489">ℝⁿ（输入）</text>
  <text x="90" y="88" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">所有 x</text>

  <!-- Nullspace -->
  <ellipse cx="90" cy="160" rx="55" ry="40" fill="#D85A30" opacity="0.15" stroke="#D85A30" stroke-width="1.5" stroke-dasharray="4,2"/>
  <text x="90" y="148" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#D85A30" font-weight="500">Nul(A)</text>
  <text x="90" y="164" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#D85A30">Ax = 0</text>
  <text x="90" y="180" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="10" fill="#D85A30">维数 n−r</text>

  <!-- Arrow -->
  <line x1="165" y1="135" x2="235" y2="135" stroke="#534AB7" stroke-width="1.5" stroke-dasharray="4,2"/>
  <text x="200" y="120" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#534AB7" font-weight="500">乘以 A</text>

  <!-- Output space (R^m) -->
  <rect x="255" y="40" width="150" height="190" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="330" y="68" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#085041">ℝᵐ（输出）</text>
  <text x="330" y="88" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">所有 Ax = b</text>

  <!-- Column space -->
  <ellipse cx="330" cy="160" rx="55" ry="40" fill="#1D9E75" opacity="0.15" stroke="#1D9E75" stroke-width="1.5"/>
  <text x="330" y="148" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#1D9E75" font-weight="500">Col(A)</text>
  <text x="330" y="164" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#1D9E75">列的组合</text>
  <text x="330" y="180" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="10" fill="#1D9E75">维数 r</text>

  <!-- Key insight -->
  <rect x="430" y="40" width="95" height="190" rx="8" fill="var(--color-background-secondary)" stroke="var(--color-border-tertiary)" stroke-width="0.5"/>
  <text x="477" y="100" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#534AB7" font-weight="500">A</text>
  <text x="477" y="120" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">把</text>
  <text x="477" y="138" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#D85A30" font-weight="500">n−r 维</text>
  <text x="477" y="156" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">压为零</text>
  <text x="477" y="182" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#1D9E75" font-weight="500">r 维</text>
  <text x="477" y="200" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">保留</text>
</svg>

---

## §3.3 秩 (Rank) — 矩阵的"有效维度"

秩 r 等于矩阵的**独立列的个数**。等价于消元后**非零行的个数**，也等于**主元的个数**。

秩告诉你的三个问题：
- A 的列能张出几维空间？→ r
- 有多少个方向被 A"压平"了？→ n − r
- A 是否可逆？→ r = n 才是

<svg viewBox="0 0 480 200" xmlns="http://www.w3.org/2000/svg" style="max-width:520px;width:100%;">
  <defs>
    <marker id="v3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- Good case: full rank -->
  <rect x="15" y="20" width="210" height="160" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="120" y="50" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#085041">满秩 r = n</text>
  <line x1="50" y1="140" x2="190" y2="140" stroke="#85B7EB" stroke-width="0.8"/>
  <line x1="50" y1="140" x2="50" y2="65" stroke="#85B7EB" stroke-width="0.8"/>
  <line x1="50" y1="140" x2="150" y2="90" stroke="#1D9E75" stroke-width="2" marker-end="url(#v3)"/>
  <line x1="50" y1="140" x2="80" y2="75" stroke="#1D9E75" stroke-width="2" marker-end="url(#v3)"/>
  <text x="120" y="185" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#1D9E75">列张满整个 ℝⁿ</text>

  <!-- Bad case: not full rank -->
  <rect x="255" y="20" width="210" height="160" rx="8" fill="#FAECE7" stroke="#F5C4B3" stroke-width="0.5"/>
  <text x="360" y="50" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#993C1D">不满秩 r &lt; n</text>
  <line x1="290" y1="140" x2="430" y2="140" stroke="#85B7EB" stroke-width="0.8"/>
  <line x1="290" y1="140" x2="290" y2="65" stroke="#85B7EB" stroke-width="0.8"/>
  <line x1="290" y1="140" x2="420" y2="90" stroke="#D85A30" stroke-width="2" marker-end="url(#v3)"/>
  <line x1="290" y1="140" x2="350" y2="75" stroke="#D85A30" stroke-width="2" marker-end="url(#v3)"/>
  <line x1="290" y1="140" x2="400" y2="120" stroke="#F5C4B3" stroke-width="1.5" opacity="0.6" marker-end="url(#v3)"/>
  <text x="360" y="185" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#D85A30">列只张出 r 维（&lt; n）</text>
</svg>

---

## §3.4 四个基本子空间 — 全书灵魂

每个矩阵 A 有四个子空间，两对正交互补：

| 子空间 | 符号 | 包含于 | 维数 |
|--------|------|--------|------|
| 列空间 | Col(A) | ℝᵐ | r |
| 行空间 | Row(A) | ℝⁿ | r |
| 零空间 | Nul(A) | ℝⁿ | n − r |
| 左零空间 | Nul(Aᵀ) | ℝᵐ | m − r |

### 正交关系（极其重要！）

- Col(A) ⟂ Nul(Aᵀ) — 列空间 ⊥ 左零空间
- Row(A) ⟂ Nul(A) — 行空间 ⊥ 零空间

<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" style="max-width:560px;width:100%;">
  <rect x="15" y="15" width="235" height="270" rx="10" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="132" y="42" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#3C3489">ℝⁿ（输入空间）</text>
  <text x="132" y="62" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">维数 = n</text>

  <rect x="35" y="80" width="195" height="70" rx="6" fill="var(--color-background-primary)" stroke="#1D9E75" stroke-width="1.5"/>
  <text x="132" y="108" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" fill="#1D9E75" font-weight="500">行空间 Row(A)</text>
  <text x="132" y="130" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#5DCAA5">维数 r</text>

  <rect x="35" y="170" width="195" height="70" rx="6" fill="var(--color-background-primary)" stroke="#D85A30" stroke-width="1.5" stroke-dasharray="4,2"/>
  <text x="132" y="198" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" fill="#D85A30" font-weight="500">零空间 Nul(A)</text>
  <text x="132" y="220" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#D85A30">维数 n − r</text>

  <text x="233" y="210" font-family="-apple-system,sans-serif" font-size="18" fill="#888780">⊥</text>
  <text x="35" y="158" font-family="-apple-system,sans-serif" font-size="12" fill="#888780">r + (n−r) = n ✓</text>

  <!-- Right side: R^m -->
  <rect x="270" y="15" width="235" height="270" rx="10" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="387" y="42" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#085041">ℝᵐ（输出空间）</text>
  <text x="387" y="62" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">维数 = m</text>

  <rect x="290" y="80" width="195" height="70" rx="6" fill="var(--color-background-primary)" stroke="#1D9E75" stroke-width="1.5"/>
  <text x="387" y="108" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" fill="#1D9E75" font-weight="500">列空间 Col(A)</text>
  <text x="387" y="130" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#5DCAA5">维数 r</text>

  <rect x="290" y="170" width="195" height="70" rx="6" fill="var(--color-background-primary)" stroke="#D85A30" stroke-width="1.5" stroke-dasharray="4,2"/>
  <text x="387" y="198" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" fill="#D85A30" font-weight="500">左零空间 Nul(Aᵀ)</text>
  <text x="387" y="220" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#D85A30">维数 m − r</text>

  <text x="487" y="210" font-family="-apple-system,sans-serif" font-size="18" fill="#888780">⊥</text>
  <text x="290" y="158" font-family="-apple-system,sans-serif" font-size="12" fill="#888780">r + (m−r) = m ✓</text>

  <!-- Summary -->
  <rect x="100" y="295" width="320" height="26" rx="6" fill="var(--color-background-secondary)" stroke="var(--color-border-tertiary)" stroke-width="0.5"/>
  <text x="260" y="312" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#534AB7" font-weight="500">行空间 ⟂ 零空间，列空间 ⟂ 左零空间</text>
</svg>

---

## 🔥 同济对比

1. **同济没有"四个基本子空间"概念。** 这是 Strang 最伟大的贡献——把不同主题串成一个结构。

2. **不区分列空间和零空间。** "解空间"被单独讲，没有和列空间对偶。学生理解不了 rank-nullity 定理。

3. **没有正交互补。** 同济不讲 Col(A) ⟂ Nul(Aᵀ)，这意味着正交投影、最小二乘都失去了基础。

4. **秩的定义太窄。** 同济：秩 = 最高阶非零子式的阶数。Strang：秩 = 列空间维数 = 独立列个数。后者直观得多。

---

## 本章小结

- 向量空间：过原点、封闭的向量集合
- Col(A) = A 能到达的空间（r 维）
- Nul(A) = 被 A 压平的维度（n − r 维）
- 四个子空间 + 正交互补 = 线性代数的骨架
