# 第二章：解线性方程组

> 消元法才是正解。Cramer 法则算到天荒地老。

---

## §2.1 消元法的思想

核心问题：解三元一次方程组。

```
2x + 4y - 2z = 2
4x + 9y - 3z = 8
-2x - 3y + 7z = 10
```

**消元法**：用第一个方程消掉下面所有方程的 x，再用第二个方程消掉第三个方程的 y。就像剥洋葱，一层一层消。

<svg viewBox="0 0 520 340" xmlns="http://www.w3.org/2000/svg" style="max-width:560px;width:100%;">
  <defs>
    <marker id="e1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <rect x="20" y="20" width="150" height="72" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="95" y="44" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#3C3489">原始方程组</text>
  <text x="95" y="64" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#7F77DD">3 个方程，3 个未知数</text>

  <line x1="170" y1="56" x2="240" y2="56" stroke="#AFA9EC" stroke-width="1.2" marker-end="url(#e1)"/>

  <rect x="250" y="20" width="150" height="72" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="325" y="36" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#3C3489">前向消元</text>
  <text x="325" y="54" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#7F77DD">第2行 − 2·第1行</text>
  <text x="325" y="70" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#7F77DD">第3行 + 1·第1行</text>

  <line x1="400" y1="56" x2="470" y2="56" stroke="#AFA9EC" stroke-width="1.2" marker-end="url(#e1)"/>

  <rect x="20" y="130" width="460" height="72" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="250" y="152" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#085041">上三角矩阵 U：对角线上是主元（pivot）</text>
  <text x="250" y="172" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#1D9E75">[2  4  −2] [x]   [ 2]</text>
  <text x="250" y="190" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#1D9E75">[0  1   1] [y] = [ 4]</text>

  <line x1="250" y1="202" x2="250" y2="236" stroke="#9FE1CB" stroke-width="1.2" marker-end="url(#e1)"/>

  <rect x="120" y="236" width="260" height="40" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="250" y="260" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#3C3489">回代 → 从下往上逐个解出 z, y, x</text>

  <text x="250" y="310" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">解：(x, y, z) = (−1, 2, 1)</text>
</svg>

### 主元 (Pivot)

消元过程中，对角线上的那个数叫**主元**。主元不能为 0。如果碰巧为 0，需要**行交换**。

**主元决定一切**：存在 0 主元 ⇔ 矩阵不可逆。

---

## §2.2 矩阵消元 — LU 分解

消元过程可以写成矩阵乘法。这很酷——你不只是在"操作数字"，而是在**用矩阵实现"消掉某一行"这件事**。

### 消元矩阵 E₂₁

<svg viewBox="0 0 480 180" xmlns="http://www.w3.org/2000/svg" style="max-width:520px;width:100%;">
  <text x="80" y="40" font-family="-apple-system,sans-serif" font-size="13" fill="#534AB7" font-weight="500">消元矩阵 E₂₁</text>
  <text x="80" y="64" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">第 2 行减去 2 倍的第 1 行</text>

  <rect x="80" y="78" width="120" height="70" rx="6" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="100" y="102" font-family="-apple-system,sans-serif" font-size="13" fill="#534AB7">[ 1  0  0]</text>
  <text x="100" y="122" font-family="-apple-system,sans-serif" font-size="13" fill="#534AB7">[−2  1  0]</text>
  <text x="100" y="140" font-family="-apple-system,sans-serif" font-size="13" fill="#534AB7">[ 0  0  1]</text>

  <text x="230" y="114" font-family="-apple-system,sans-serif" font-size="14" fill="#6c757d">× A =  消去第 2 行第 1 列</text>
</svg>

### LU 分解

$$
A = LU
$$

- **L** (Lower triangular)：下三角矩阵，对角线全是 1，记录消元过程的乘数
- **U** (Upper triangular)：上三角矩阵，消元后的结果

**LU 分解的意义**：把 A 分解为 L 和 U，之后解不同右侧 b 的方程组只需要 O(n²) 的时间。因为解 Ly=b 和 Ux=y 各只需要回代。

<svg viewBox="0 0 520 200" xmlns="http://www.w3.org/2000/svg" style="max-width:560px;width:100%;">
  <defs>
    <marker id="e2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <rect x="20" y="30" width="140" height="100" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="90" y="60" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#3C3489">Ax = b</text>
  <text x="90" y="82" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">O(n³) 直接解</text>

  <line x1="160" y1="80" x2="210" y2="80" stroke="#AFA9EC" stroke-width="1.2" marker-end="url(#e2)"/>

  <rect x="220" y="20" width="140" height="55" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="290" y="44" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#085041">分解 A = LU</text>
  <text x="290" y="62" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#1D9E75">O(n³)，一次性</text>

  <line x1="360" y1="47" x2="410" y2="47" stroke="#9FE1CB" stroke-width="1.2" marker-end="url(#e2)"/>

  <rect x="220" y="85" width="140" height="55" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="290" y="104" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#085041">1. 解 Ly = b（前代）</text>
  <text x="290" y="122" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#085041">2. 解 Ux = y（回代）</text>
  <text x="290" y="137" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#1D9E75">每次 O(n²)</text>

  <line x1="360" y1="112" x2="410" y2="112" stroke="#9FE1CB" stroke-width="1.2" marker-end="url(#e2)"/>

  <rect x="220" y="150" width="140" height="35" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="290" y="172" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#3C3489">得到解 x</text>

  <text x="440" y="84" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">多组 b 时</text>
  <text x="440" y="98" font-family="-apple-system,sans-serif" font-size="12" fill="#D85A30" font-weight="500">完胜</text>
</svg>

---

## §2.3 逆矩阵

### 定义

如果存在 B 使得 AB = I 且 BA = I，则 B 是 A 的**逆矩阵**，记为 A⁻¹。

### 什么时候可逆？

- n 个主元全部非零 ⇔ A 可逆
- 存在一个主元为 0 ⇔ A 不可逆（奇异矩阵）
- Ax = 0 只有零解 ⇔ A 可逆

### 计算逆矩阵：Gauss-Jordan 消元

把 `[A | I]` 消成 `[I | A⁻¹]`。

<svg viewBox="0 0 500 140" xmlns="http://www.w3.org/2000/svg" style="max-width:540px;width:100%;">
  <defs>
    <marker id="e3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <rect x="20" y="20" width="200" height="60" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="120" y="44" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" fill="#534AB7">[ A | I ]</text>
  <text x="120" y="64" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">系数矩阵  |  单位矩阵</text>

  <line x1="220" y1="50" x2="280" y2="50" stroke="#AFA9EC" stroke-width="1.2" marker-end="url(#e3)"/>

  <rect x="290" y="20" width="180" height="60" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="380" y="44" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" fill="#085041">[ I | A⁻¹ ]</text>
  <text x="380" y="64" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#5DCAA5">消元 → 得到逆矩阵！</text>

  <rect x="130" y="100" width="240" height="28" rx="6" fill="var(--color-background-secondary)" stroke="var(--color-border-tertiary)" stroke-width="0.5"/>
  <text x="250" y="118" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">消元法一次搞定，不用 Cramer 法则算 n! 次</text>
</svg>

---

## §2.4 转置与排列矩阵

### 转置 Aᵀ

把 A 的行变成列：

```
     [1 2]        [1 3]
A =  [3 4]   Aᵀ = [2 4]
```

### 对称矩阵

Aᵀ = A → 对称矩阵。意味着 A 和自己转置后一样。

重要性：**对称矩阵的特征值全是实数**（第六章的主题）。

---

## 🔥 同济对比

1. **同济把解方程放在第三章**，第一章行列式、第二章矩阵运算——先教了学生一个错误的（Cramer 法则），第三章再推翻。

2. **LU 分解被简化为"三角分解求行列式"。** 同济不强调 LU 分解解方程的高效性，只把它当作求行列式值的手段。方向性错误。

3. **不讲 Gauss-Jordan 求逆。** 同济用伴随矩阵（需要算 n² 个代数余子式）求逆，O(n!) 的代价。

4. **不强调主元的重要性。** 同济用"初等变换"这个模糊概念代替"选主元+消元"，学生不知道什么时候消元会失败。

---

## 本章小结

- 消元法 = 前向消元 + 回代，O(n³)
- 主元非零 ⇔ 有解 ⇔ 可逆
- LU 分解 = 一次 O(n³)，以后每次 O(n²)
- Gauss-Jordan = 把 [A|I] 消成 [I|A⁻¹]
