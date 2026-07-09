# 第五章：行列式

> 终于讲到行列式了！Strang 把它放在第五章是有原因的——你现在已经知道矩阵和向量空间是什么了。

---

## §5.1 行列式 = 体积缩放因子

**det(A) = A 把单位图形变成的图形的"体积"。**

<svg viewBox="0 0 540 280" xmlns="http://www.w3.org/2000/svg" style="max-width:580px;width:100%;">
  <defs>
    <marker id="d1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- Left: Unit square -->
  <rect x="15" y="20" width="240" height="240" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="135" y="52" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#3C3489">单位正方形（面积 = 1）</text>

  <line x1="60" y1="220" x2="230" y2="220" stroke="#AFA9EC" stroke-width="0.8"/>
  <line x1="60" y1="220" x2="60" y2="80" stroke="#AFA9EC" stroke-width="0.8"/>

  <rect x="60" y="120" width="100" height="100" fill="#CECBF6" opacity="0.4" stroke="#534AB7" stroke-width="1.5"/>
  <text x="110" y="160" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#534AB7">e₂</text>
  <text x="140" y="240" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#534AB7">e₁</text>

  <!-- Middle: Arrow -->
  <text x="275" y="140" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="18" fill="#888780">×A</text>

  <!-- Right: Parallelogram -->
  <rect x="285" y="20" width="240" height="240" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="405" y="52" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#085041">行列式 = 平行四边形的面积</text>

  <line x1="320" y1="220" x2="495" y2="220" stroke="#9FE1CB" stroke-width="0.8"/>
  <line x1="320" y1="220" x2="320" y2="80" stroke="#9FE1CB" stroke-width="0.8"/>

  <polygon points="320,220 440,220 480,120 360,120" fill="#9FE1CB" opacity="0.3" stroke="#1D9E75" stroke-width="1.5"/>
  <text x="405" y="180" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#1D9E75">面积 = |det(A)|</text>

  <!-- det signs -->
  <text x="405" y="270" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">det &gt; 0：保持方向  |  det &lt; 0：翻转了方向  |  det = 0：压扁了</text>
</svg>

### 行列式的三条公理（从这三条推出一切）

1. **det(I) = 1** — 单位矩阵不改变体积
2. **交换两行 → 行列式变号** — 翻转了方向
3. **行列式对每一行是线性的** — 某行乘以 t → det 乘以 t

**不需要背公式，这三条推出所有性质。**

---

## §5.2 代数余子式展开

你可以沿着任意一行（或一列）展开行列式：

$$
\det(A) = \sum_{j=1}^n (-1)^{i+j} a_{ij} \cdot \det(M_{ij})
$$

<svg viewBox="0 0 460 180" xmlns="http://www.w3.org/2000/svg" style="max-width:500px;width:100%;">
  <text x="40" y="35" font-family="-apple-system,sans-serif" font-size="14" font-weight="500" fill="#534AB7">逆矩阵公式（理论工具，不是计算工具）</text>

  <text x="40" y="70" font-family="-apple-system,sans-serif" font-size="13" fill="#6c757d">A⁻¹ = (1 / det(A)) · Cᵀ</text>

  <text x="40" y="100" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">C 是余子式矩阵：Cᵢⱼ = (−1)ⁱ⁺ʲ · det(去掉第 i 行第 j 列后的矩阵)</text>

  <rect x="40" y="120" width="380" height="40" rx="8" fill="var(--color-background-secondary)" stroke="var(--color-border-tertiary)" stroke-width="0.5"/>
  <text x="230" y="145" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#534AB7" font-weight="500">Cramer 法则 = 理论工具（证明解的存在唯一性），计算中绝不用</text>
</svg>

---

## 🔥 同济对比

1. **行列式放在第一章** — 学生连矩阵是什么都不知道，就要算 4×4 的行列式。Strang 放在**第五章**，这时学生已有向量、矩阵、消元法的全部知识。

2. **用"逆序数"定义行列式** — 历史上正确，教学上灾难。Strang 用**归纳法**：2×2→3×3→n×n，不需要逆序数。

3. **Cramer 法则被当真理** — 同济把它当第一章的高潮。实际上**从来不用**。解析方程用消元法（O(n³)），不是 Cramer（O(n!)）。

---

## 本章小结

- det(A) = 体积缩放因子
- 三条公理推导一切性质
- det(A) = 0 ⇔ A 奇异 ⇔ 列线性相关
- 逆矩阵存在 ⇔ det(A) ≠ 0
