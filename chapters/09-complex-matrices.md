# 第九章：复数向量与矩阵

> 实数只是复数的特例。量子力学需要复数，傅里叶变换需要复数。

---

## §9.1 复数的线性代数

复数 z = a + bi，i² = −1。复向量的内积是**共轭内积**：

$$
z^H w = \bar{z}_1 w_1 + \bar{z}_2 w_2 + ...
$$

用共轭转置 zᴴ = (z̄)ᵀ。向量的长度：||z||² = zᴴz。

---

## §9.2 Hermitian 矩阵 — 复数版的对称矩阵

A 是 Hermitian ⇔ Aᴴ = A（即 Āᵀ = A）。

**和实对称矩阵完全一样好的性质**：
1. 所有特征值都是实数
2. 特征向量正交（关于共轭内积）
3. A = UΛUᴴ，U 是酉矩阵

---

## §9.3 酉矩阵 — 复数版的正交矩阵

U 是酉矩阵 ⇔ UᴴU = I ⇔ U⁻¹ = Uᴴ

**酉矩阵保持长度**：||Ux|| = ||x||

<svg viewBox="0 0 480 180" xmlns="http://www.w3.org/2000/svg" style="max-width:520px;width:100%;">
  <text x="30" y="40" font-family="-apple-system,sans-serif" font-size="14" font-weight="500" fill="#534AB7">实数 vs 复数 — 对应关系</text>

  <rect x="30" y="58" width="200" height="100" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="130" y="82" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#3C3489">实数域 ℝ</text>
  <text x="60" y="108" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">xᵀy（普通内积）</text>
  <text x="60" y="128" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">Aᵀ = A（对称）</text>
  <text x="60" y="148" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">QᵀQ = I（正交）</text>

  <line x1="230" y1="108" x2="280" y2="108" stroke="#888780" stroke-width="1"/>

  <rect x="290" y="58" width="170" height="100" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="375" y="82" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#085041">复数域 ℂ</text>
  <text x="320" y="108" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">zᴴw（共轭内积）</text>
  <text x="320" y="128" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">Aᴴ = A（Hermitian）</text>
  <text x="320" y="148" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">UᴴU = I（酉）</text>
</svg>

---

## §9.4 FFT = 酉矩阵的巧妙分解

傅里叶矩阵 Fₙ = (ω^(jk)) / √n，其中 ω = e^(2πi/n)。

**Fₙ 是酉矩阵**。FFT 利用 Fₙ 的分块结构把计算从 O(n²) 降到 O(n log n)。这是线性代数最壮观的应用之一。

---

## 本章小结

- zᴴw：共轭转置做内积
- Hermitian Aᴴ = A → 实数特征值
- 酉矩阵 Uᴴ = U⁻¹ → 保持长度
- FFT = 酉矩阵 + 递归分解
