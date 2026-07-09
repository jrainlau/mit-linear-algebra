# 第一章：向量入门

> MIT 的第一章从你能"看见"的东西开始：箭头。

---

## §1.1 向量与线性组合

### 什么是向量？

向量就是一支**有方向、有长度的箭头**。

在二维平面上，向量 `v = (2, 1)` 表示：从原点出发，向右走 2 步，向上走 1 步。

<svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" style="max-width:480px;width:100%;">
  <defs>
    <marker id="ar1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <g stroke="#E8E8E8" stroke-width="0.5">
    <line x1="50" y1="40" x2="50" y2="270"/>
    <line x1="50" y1="270" x2="370" y2="270"/>
    <line x1="130" y1="40" x2="130" y2="270"/>
    <line x1="210" y1="40" x2="210" y2="270"/>
    <line x1="290" y1="40" x2="290" y2="270"/>
    <line x1="50" y1="190" x2="370" y2="190"/>
    <line x1="50" y1="110" x2="370" y2="110"/>
  </g>
  <line x1="50" y1="270" x2="375" y2="270" stroke="#6c757d" stroke-width="1" marker-end="url(#ar1)"/>
  <line x1="50" y1="270" x2="50" y2="35" stroke="#6c757d" stroke-width="1" marker-end="url(#ar1)"/>
  <text x="380" y="275" font-family="-apple-system,sans-serif" font-size="13" fill="#212529">x</text>
  <text x="42" y="32" font-family="-apple-system,sans-serif" font-size="13" fill="#212529">y</text>
  <g font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d" text-anchor="middle">
    <text x="130" y="288">1</text>
    <text x="210" y="288">2</text>
    <text x="290" y="288">3</text>
  </g>
  <g font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d" text-anchor="end">
    <text x="44" y="194">1</text>
    <text x="44" y="114">2</text>
  </g>
  <line x1="50" y1="270" x2="290" y2="110" stroke="#534AB7" stroke-width="2.5" marker-end="url(#ar1)"/>
  <circle cx="290" cy="110" r="4" fill="#534AB7"/>
  <text x="298" y="106" font-family="-apple-system,sans-serif" font-size="14" font-weight="500" fill="#534AB7">v = (2, 1)</text>
  <line x1="290" y1="110" x2="290" y2="270" stroke="#AFA9EC" stroke-width="0.8" stroke-dasharray="4,3"/>
  <line x1="290" y1="110" x2="50" y2="110" stroke="#AFA9EC" stroke-width="0.8" stroke-dasharray="4,3"/>
  <text x="170" y="282" font-family="-apple-system,sans-serif" font-size="12" fill="#534AB7">走 2 步 →</text>
  <text x="60" y="195" font-family="-apple-system,sans-serif" font-size="12" fill="#534AB7">↑ 走 1 步</text>
  <circle cx="50" cy="270" r="2" fill="#6c757d"/>
</svg>

**核心直觉**：不要把它想成"两个数字的列表"，要想成空间里的一支箭。数字只是告诉你箭头指向哪里。

### 向量的两种操作

线性代数只有**两种基本操作**：

1. **标量乘法 (Scalar Multiplication)**：把箭头拉长或缩短
   - `3v` = 朝同一个方向走 3 倍远
   - `-2v` = 反方向走 2 倍远

2. **向量加法 (Vector Addition)**：首尾相接
   - `u + v`：先沿 u 走，再从 u 的终点沿 v 走

<svg viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" style="max-width:520px;width:100%;">
  <defs>
    <marker id="ar2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <g stroke="#E8E8E8" stroke-width="0.5">
    <line x1="50" y1="30" x2="50" y2="240"/>
    <line x1="50" y1="240" x2="430" y2="240"/>
    <line x1="130" y1="30" x2="130" y2="240"/>
    <line x1="210" y1="30" x2="210" y2="240"/>
    <line x1="290" y1="30" x2="290" y2="240"/>
    <line x1="370" y1="30" x2="370" y2="240"/>
    <line x1="50" y1="170" x2="430" y2="170"/>
    <line x1="50" y1="100" x2="430" y2="100"/>
  </g>
  <line x1="50" y1="240" x2="50" y2="40" stroke="#6c757d" stroke-width="1"/>
  <line x1="50" y1="240" x2="425" y2="240" stroke="#6c757d" stroke-width="1"/>
  <line x1="50" y1="240" x2="210" y2="170" stroke="#1D9E75" stroke-width="2.5" marker-end="url(#ar2)"/>
  <text x="215" y="166" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#1D9E75">u</text>
  <line x1="210" y1="170" x2="290" y2="100" stroke="#D85A30" stroke-width="2.5" marker-end="url(#ar2)"/>
  <text x="295" y="98" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#D85A30">v</text>
  <line x1="50" y1="240" x2="290" y2="100" stroke="#534AB7" stroke-width="3" marker-end="url(#ar2)"/>
  <circle cx="290" cy="100" r="4" fill="#534AB7"/>
  <text x="298" y="96" font-family="-apple-system,sans-serif" font-size="14" font-weight="500" fill="#534AB7">u + v</text>
  <line x1="210" y1="170" x2="210" y2="240" stroke="#1D9E75" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.5"/>
  <line x1="290" y1="100" x2="290" y2="240" stroke="#534AB7" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.5"/>
  <line x1="290" y1="100" x2="50" y2="100" stroke="#534AB7" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.5"/>
  <text x="220" y="232" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">首尾相接</text>
</svg>

### 线性组合

**线性组合 = 标量乘法 + 向量加法**

> `c·u + d·v`（c 和 d 是任意实数）

如果你有两个不共线的向量 u 和 v，改变系数 c 和 d，你就能**到达平面上的任何一点**。

这就是线性代数的第一个 big idea：**整个平面可以由两个基础向量"生成"**。

<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" style="max-width:520px;width:100%;">
  <defs>
    <marker id="ar3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <g stroke="#E8E8E8" stroke-width="0.5">
    <line x1="50" y1="30" x2="50" y2="260"/>
    <line x1="50" y1="260" x2="430" y2="260"/>
    <line x1="130" y1="30" x2="130" y2="260"/>
    <line x1="210" y1="30" x2="210" y2="260"/>
    <line x1="290" y1="30" x2="290" y2="260"/>
    <line x1="370" y1="30" x2="370" y2="260"/>
    <line x1="50" y1="190" x2="430" y2="190"/>
    <line x1="50" y1="120" x2="430" y2="120"/>
  </g>
  <line x1="50" y1="260" x2="425" y2="260" stroke="#6c757d" stroke-width="1"/>
  <line x1="50" y1="260" x2="50" y2="25" stroke="#6c757d" stroke-width="1"/>
  <line x1="50" y1="260" x2="130" y2="260" stroke="#1D9E75" stroke-width="2.5" marker-end="url(#ar3)"/>
  <text x="135" y="256" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#1D9E75">u=(1,0)</text>
  <line x1="50" y1="260" x2="50" y2="190" stroke="#D85A30" stroke-width="2.5" marker-end="url(#ar3)"/>
  <text x="55" y="184" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#D85A30">v=(0,1)</text>
  <line x1="50" y1="260" x2="290" y2="260" stroke="#9FE1CB" stroke-width="2" marker-end="url(#ar3)"/>
  <text x="295" y="256" font-family="-apple-system,sans-serif" font-size="12" fill="#1D9E75">2u</text>
  <line x1="290" y1="260" x2="290" y2="120" stroke="#F5C4B3" stroke-width="2" marker-end="url(#ar3)"/>
  <text x="296" y="190" font-family="-apple-system,sans-serif" font-size="12" fill="#D85A30">3v</text>
  <line x1="50" y1="260" x2="290" y2="120" stroke="#534AB7" stroke-width="3" marker-end="url(#ar3)"/>
  <circle cx="290" cy="120" r="4" fill="#534AB7"/>
  <text x="298" y="116" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#534AB7">2u+3v=(2,3)</text>
  <line x1="290" y1="120" x2="290" y2="260" stroke="#CECBF6" stroke-width="0.8" stroke-dasharray="4,3"/>
  <line x1="290" y1="120" x2="50" y2="120" stroke="#CECBF6" stroke-width="0.8" stroke-dasharray="4,3"/>
</svg>

### 列图像：MIT 的杀手锏

考虑方程组：

```
2x -  y = 0
-x + 2y = 3
```

**传统思路（行图像）**：两条直线，找交点。高维失效。

**MIT 思路（列图像）**：把方程写成向量形式：

```
x·[ 2]  + y·[-1] = [ 0]
  [-1]      [ 2]   [ 3]
```

问题变成：**"用多少比例的列 1 加上多少比例的列 2，能拼出右边的目标向量？"**

<svg viewBox="0 0 480 420" xmlns="http://www.w3.org/2000/svg" style="max-width:540px;width:100%;">
  <defs>
    <marker id="ar4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <g stroke="#E8E8E8" stroke-width="0.5">
    <line x1="60" y1="30" x2="60" y2="280"/>
    <line x1="60" y1="280" x2="450" y2="280"/>
    <line x1="140" y1="30" x2="140" y2="280"/>
    <line x1="220" y1="30" x2="220" y2="280"/>
    <line x1="300" y1="30" x2="300" y2="280"/>
    <line x1="380" y1="30" x2="380" y2="280"/>
    <line x1="60" y1="220" x2="450" y2="220"/>
    <line x1="60" y1="160" x2="450" y2="160"/>
    <line x1="60" y1="100" x2="450" y2="100"/>
  </g>
  <line x1="60" y1="280" x2="445" y2="280" stroke="#6c757d" stroke-width="1"/>
  <line x1="60" y1="280" x2="60" y2="25" stroke="#6c757d" stroke-width="1"/>
  <line x1="60" y1="280" x2="220" y2="370" stroke="#1D9E75" stroke-width="2" marker-end="url(#ar4)" opacity="0.5"/>
  <text x="225" y="374" font-family="-apple-system,sans-serif" font-size="12" fill="#1D9E75">列1 = (2,−1)</text>
  <line x1="60" y1="280" x2="20" y2="200" stroke="#D85A30" stroke-width="2" marker-end="url(#ar4)" opacity="0.5"/>
  <text x="25" y="195" font-family="-apple-system,sans-serif" font-size="12" fill="#D85A30" text-anchor="end">列2 = (−1,2)</text>
  <line x1="60" y1="280" x2="140" y2="310" stroke="#5DCAA5" stroke-width="2.5" marker-end="url(#ar4)"/>
  <text x="145" y="314" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#1D9E75">1·列1</text>
  <line x1="140" y1="310" x2="60" y2="190" stroke="#F5C4B3" stroke-width="2.5" marker-end="url(#ar4)"/>
  <text x="80" y="248" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#D85A30">2·列2</text>
  <line x1="60" y1="280" x2="60" y2="190" stroke="#534AB7" stroke-width="3" marker-end="url(#ar4)"/>
  <circle cx="60" cy="190" r="4" fill="#534AB7"/>
  <text x="68" y="186" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#534AB7">b = (0, 3)</text>
  <line x1="60" y1="190" x2="60" y2="280" stroke="#CECBF6" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.5"/>
  <line x1="140" y1="310" x2="140" y2="280" stroke="#CECBF6" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.5"/>
  <text x="60" y="398" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#534AB7">1 · 列1 + 2 · 列2 = b</text>
  <text x="60" y="414" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">x = 1,  y = 2</text>
</svg>

解方程 = 搭积木。

---

## §1.2 向量的长度与点积

### 长度（模）

向量 `v = (a, b)` 的长度（范数）：

$$
\|v\| = \sqrt{a^2 + b^2}
$$

这是勾股定理的直接应用。在 n 维空间也一样：

$$
\|v\| = \sqrt{v_1^2 + v_2^2 + ... + v_n^2}
$$

<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" style="max-width:360px;width:100%;">
  <g stroke="#E8E8E8" stroke-width="0.5">
    <line x1="40" y1="20" x2="40" y2="200"/>
    <line x1="40" y1="200" x2="300" y2="200"/>
    <line x1="120" y1="20" x2="120" y2="200"/>
    <line x1="200" y1="20" x2="200" y2="200"/>
    <line x1="280" y1="20" x2="280" y2="200"/>
    <line x1="40" y1="140" x2="300" y2="140"/>
    <line x1="40" y1="80" x2="300" y2="80"/>
  </g>
  <line x1="40" y1="200" x2="295" y2="200" stroke="#6c757d" stroke-width="1"/>
  <line x1="40" y1="200" x2="40" y2="15" stroke="#6c757d" stroke-width="1"/>
  <line x1="40" y1="200" x2="200" y2="80" stroke="#534AB7" stroke-width="2.5"/>
  <circle cx="200" cy="80" r="4" fill="#534AB7"/>
  <line x1="200" y1="80" x2="200" y2="200" stroke="#AFA9EC" stroke-width="0.8" stroke-dasharray="4,3"/>
  <line x1="200" y1="80" x2="40" y2="80" stroke="#AFA9EC" stroke-width="0.8" stroke-dasharray="4,3"/>
  <text x="120" y="195" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d" text-anchor="middle">a</text>
  <text x="35" y="142" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d" text-anchor="end">b</text>
  <text x="210" y="76" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#534AB7">‖v‖</text>
  <text x="40" y="218" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">O</text>
</svg>

### 点积（内积）

两个向量的点积：

> `u · v = u₁v₁ + u₂v₂ + ... + uₙvₙ`

**几何意义**：

$$
u \cdot v = \|u\| \cdot \|v\| \cdot \cos\theta
$$

其中 θ 是 u 和 v 之间的夹角。

<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;">
  <defs>
    <marker id="ar5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="40" y1="240" x2="340" y2="240" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="40" y1="240" x2="40" y2="20" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="40" y1="240" x2="260" y2="120" stroke="#534AB7" stroke-width="2.5" marker-end="url(#ar5)"/>
  <text x="265" y="116" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#534AB7">u</text>
  <line x1="40" y1="240" x2="240" y2="80" stroke="#D85A30" stroke-width="2.5" marker-end="url(#ar5)"/>
  <text x="245" y="76" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#D85A30">v</text>
  <path d="M 130 200 A 80 80 0 0 0 95 207" fill="none" stroke="#888780" stroke-width="1"/>
  <text x="125" y="220" font-family="-apple-system,sans-serif" font-size="12" fill="#888780">θ</text>
  <line x1="260" y1="120" x2="260" y2="240" stroke="#AFA9EC" stroke-width="0.8" stroke-dasharray="4,3"/>
  <line x1="260" y1="120" x2="40" y2="120" stroke="#AFA9EC" stroke-width="0.8" stroke-dasharray="4,3"/>
  <text x="170" y="235" font-family="-apple-system,sans-serif" font-size="11" fill="#534AB7">‖v‖ cos θ</text>
  <text x="48" y="178" font-family="-apple-system,sans-serif" font-size="11" fill="#534AB7">投影</text>
</svg>

### 正交（垂直）

**最重要的特殊情况**：`u · v = 0`

这意味着 `cos θ = 0`，即两个向量**垂直**。

<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" style="max-width:360px;width:100%;">
  <defs>
    <marker id="ar6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="40" y1="180" x2="300" y2="180" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="40" y1="180" x2="40" y2="20" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="40" y1="180" x2="260" y2="180" stroke="#1D9E75" stroke-width="2.5" marker-end="url(#ar6)"/>
  <text x="265" y="176" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#1D9E75">u</text>
  <line x1="40" y1="180" x2="40" y2="40" stroke="#D85A30" stroke-width="2.5" marker-end="url(#ar6)"/>
  <text x="48" y="36" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#D85A30">v</text>
  <path d="M 75 180 A 35 35 0 0 0 75 145" fill="none" stroke="#888780" stroke-width="1"/>
  <text x="80" y="172" font-family="-apple-system,sans-serif" font-size="12" fill="#888780">90°</text>
  <rect x="40" y="180" width="14" height="14" fill="none" stroke="#888780" stroke-width="0.8"/>
  <text x="160" y="206" font-family="-apple-system,sans-serif" font-size="12" fill="#534AB7" font-weight="500">u · v = 0（完全独立）</text>
</svg>

**正交性是线性代数最美的概念之一**。它意味着两个方向"完全独立"——一个方向的运动在另一个方向上没有任何投影。

---

## §1.3 矩阵入门

矩阵是**线性组合的缩写**。

上面的方程组：

```
2x -  y = 0
-x + 2y = 3
```

写成矩阵形式：

```
[ 2  -1] [x]   [ 0]
[-1   2] [y] = [ 3]
```

用矩阵 `Ax = b` 表示，其中：

- **A** 是系数矩阵（2×2）
- **x** 是未知向量
- **b** 是右边的常数向量

**核心视角**：`Ax` 就是 A 的各列以 x 的各分量为系数的线性组合。

> `Ax = x₁·(第 1 列) + x₂·(第 2 列) + ... + xₙ·(第 n 列)`

**不要先把矩阵乘出来再看结果，要从列组合的角度理解矩阵乘法！**

<svg viewBox="0 0 480 220" xmlns="http://www.w3.org/2000/svg" style="max-width:540px;width:100%;">
  <defs>
    <marker id="ar7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <g stroke="#E8E8E8" stroke-width="0.5">
    <line x1="50" y1="30" x2="50" y2="190"/>
    <line x1="50" y1="190" x2="450" y2="190"/>
    <line x1="130" y1="30" x2="130" y2="190"/>
    <line x1="210" y1="30" x2="210" y2="190"/>
    <line x1="290" y1="30" x2="290" y2="190"/>
    <line x1="370" y1="30" x2="370" y2="190"/>
    <line x1="50" y1="130" x2="450" y2="130"/>
    <line x1="50" y1="70" x2="450" y2="70"/>
  </g>
  <line x1="50" y1="190" x2="445" y2="190" stroke="#6c757d" stroke-width="1"/>
  <line x1="50" y1="190" x2="50" y2="25" stroke="#6c757d" stroke-width="1"/>
  <line x1="50" y1="190" x2="130" y2="190" stroke="#1D9E75" stroke-width="2.5" marker-end="url(#ar7)"/>
  <text x="135" y="186" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#1D9E75">第 1 列</text>
  <line x1="50" y1="190" x2="50" y2="130" stroke="#D85A30" stroke-width="2.5" marker-end="url(#ar7)"/>
  <text x="55" y="125" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#D85A30">第 2 列</text>
  <line x1="50" y1="190" x2="130" y2="190" stroke="#9FE1CB" stroke-width="2" marker-end="url(#ar7)"/>
  <line x1="130" y1="190" x2="130" y2="70" stroke="#F5C4B3" stroke-width="2" marker-end="url(#ar7)"/>
  <line x1="50" y1="190" x2="130" y2="70" stroke="#534AB7" stroke-width="3" marker-end="url(#ar7)"/>
  <circle cx="130" cy="70" r="4" fill="#534AB7"/>
  <text x="138" y="66" font-family="-apple-system,sans-serif" font-size="14" font-weight="500" fill="#534AB7">Ax = b</text>
  <line x1="130" y1="70" x2="130" y2="190" stroke="#CECBF6" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.5"/>
  <line x1="130" y1="70" x2="50" y2="70" stroke="#CECBF6" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.5"/>
  <text x="200" y="180" font-family="-apple-system,sans-serif" font-size="13" fill="#534AB7" font-weight="500">x₁ · (第 1 列) + x₂ · (第 2 列) = b</text>
</svg>

---

## 🔥 同济对比：第一章的灾难

### 同济第一章在干什么？

同济大学《线性代数》第六版的目录：

> 第一章 行列式
> - §1 二阶与三阶行列式
> - §2 全排列及其逆序数
> - §3 n 阶行列式的定义
> - §4 对换
> - §5 行列式的性质
> - §6 行列式按行（列）展开
> - §7 Cramer 法则

### 问题清单

1. **行列式不该放在第一章。** Strang 把它放在**第五章**——因为你需要先理解向量、矩阵、消元法、向量空间，行列式的几何意义（体积）和代数意义（可逆性判据）才会浮现。

2. **全排列和逆序数**是组合数学的内容，硬塞进线性代数第一章只会让学生困惑。Strang 定义行列式时用的是**归纳法**（小矩阵推广到大矩阵），不需要逆序数。

3. **Cramer 法则**计算量是 O(n!)，实际计算中根本不用。MIT 在第二章教**消元法**（O(n³)），这才是正道。先学 Cramer 会让学生产生"解方程就是算行列式"的灾难性误解。

4. **没有几何直觉。** 同济第一章从头到尾是纯符号操作。学生学完第一章不知道行列式和向量的关系，不知道矩阵乘法为什么是"先行后列"——因为根本没有引入列图像的视角。

### 一个简单的事实

> 如果你问一个同济教材的学生："行列式是什么？"，他会说："一个数，按公式算出来的。"
>
> 如果你问一个 MIT 教材的学生："行列式是什么？"，他会说："矩阵把单位立方体变成的平行六面体的体积。"

**这就是差距。**

---

## 本章小结

- 向量是箭头，不要想成数字列表
- 线性组合 = 用积木搭出任何点
- 列图像 = 解方程就是搭积木
- 矩阵乘法 = 列的线性组合
- 点积 = 投影的度量，正交 = 完全独立

**下一步**：[第二章：解线性方程组](02-solving-linear-equations.md) — 消元法，真正高效地解方程。
