# 第十一章：数值线性代数

> 理论上可逆 ≠ 实际上能算。工程师必须知道的事。

---

## §11.1 条件数 — 矩阵有多"病态"

条件数 κ(A) 度量 A 对微小误差的放大程度：

$$
\kappa(A) = \|A\| \cdot \|A^{-1}\| = \frac{\sigma_{\max}}{\sigma_{\min}}
$$

<svg viewBox="0 0 500 240" xmlns="http://www.w3.org/2000/svg" style="max-width:540px;width:100%;">
  <defs>
    <marker id="n1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- Left: Well-conditioned -->
  <rect x="15" y="20" width="225" height="200" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="127" y="52" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#085041">κ ≈ 1（良态）</text>

  <line x1="50" y1="195" x2="210" y2="195" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="50" y1="195" x2="50" y2="60" stroke="#E8E8E8" stroke-width="0.5"/>

  <line x1="50" y1="195" x2="140" y2="130" stroke="#1D9E75" stroke-width="2.5" marker-end="url(#n1)"/>
  <line x1="50" y1="195" x2="110" y2="90" stroke="#1D9E75" stroke-width="2.5" marker-end="url(#n1)"/>

  <circle cx="200" cy="155" r="24" fill="none" stroke="#1D9E75" stroke-width="1.5"/>
  <text x="200" y="82" font-family="-apple-system,sans-serif" font-size="12" fill="#1D9E75" text-anchor="middle">圆 → 圆</text>
  <text x="127" y="222" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#1D9E75">等方向缩放</text>

  <!-- Right: Ill-conditioned -->
  <rect x="260" y="20" width="225" height="200" rx="8" fill="#FAECE7" stroke="#F5C4B3" stroke-width="0.5"/>
  <text x="372" y="52" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#993C1D">κ ≫ 1（病态）</text>

  <line x1="295" y1="195" x2="455" y2="195" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="295" y1="195" x2="295" y2="60" stroke="#E8E8E8" stroke-width="0.5"/>

  <line x1="295" y1="195" x2="420" y2="180" stroke="#D85A30" stroke-width="2.5" marker-end="url(#n1)"/>
  <line x1="295" y1="195" x2="305" y2="75" stroke="#D85A30" stroke-width="2.5" marker-end="url(#n1)"/>

  <ellipse cx="380" cy="130" rx="60" ry="6" fill="none" stroke="#D85A30" stroke-width="1.5" transform="rotate(15 380 130)"/>
  <text x="380" y="82" font-family="-apple-system,sans-serif" font-size="12" fill="#D85A30" text-anchor="middle">圆 → 扁椭圆</text>
  <text x="372" y="222" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#D85A30">一个方向极度压缩</text>
</svg>

**直觉**：如果 κ = 10ᵏ，解的精度大约丢掉 k 位。

---

## §11.2 范数 — 度量"大小"

- |x|₁ = Σ|xᵢ|（曼哈顿距离）
- |x|₂ = √(Σxᵢ²)（欧氏距离）
- |x|∞ = max|xᵢ|

矩阵范数 = A 能把单位向量拉长的最大值：||A||₂ = σ_max。

---

## §11.3 迭代法 — 大稀疏矩阵的解法

当矩阵有几百万行（PDE 离散化结果）时，LU 分解 O(n³) 太慢。

- **Jacobi / Gauss-Seidel**：逐个更新变量
- **共轭梯度法 (CG)**：对称正定矩阵的最优迭代法
- **预条件**：乘以近似的 A⁻¹，加速收敛

---

## 本章小结

- κ = σ_max / σ_min，衡量矩阵的"脆弱度"
- 迭代法 → 大稀疏矩阵的唯一解法
- 正交变换（QR、SVD）比一般消元更稳定
