# 第八章：线性变换

> 矩阵是线性变换在特定基下的表示。变换本身才是本质。

---

## §8.1 什么是线性变换？

线性变换 T 满足 T(u+v) = T(u) + T(v) 和 T(c·v) = c·T(v)。

**变换 vs 矩阵**：变换是抽象的（和坐标系无关），矩阵是变换在特定基下的具体表示。

<svg viewBox="0 0 520 280" xmlns="http://www.w3.org/2000/svg" style="max-width:560px;width:100%;">
  <!-- Title -->
  <text x="260" y="28" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="14" font-weight="500" fill="#534AB7">同一个变换，不同坐标系 → 不同矩阵</text>

  <!-- Left panel: Standard basis -->
  <rect x="20" y="50" width="220" height="200" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="130" y="76" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#3C3489">标准基下的矩阵 A</text>

  <line x1="55" y1="220" x2="200" y2="220" stroke="#AFA9EC" stroke-width="0.8"/>
  <line x1="55" y1="220" x2="55" y2="100" stroke="#AFA9EC" stroke-width="0.8"/>

  <line x1="55" y1="220" x2="190" y2="220" stroke="#1D9E75" stroke-width="2.5"/>
  <polygon points="190,220 182,217 182,223" fill="#1D9E75"/>
  <text x="194" y="216" font-family="-apple-system,sans-serif" font-size="12" fill="#1D9E75">e₁</text>

  <line x1="55" y1="220" x2="55" y2="105" stroke="#D85A30" stroke-width="2.5"/>
  <polygon points="55,105 52,113 58,113" fill="#D85A30"/>
  <text x="60" y="108" font-family="-apple-system,sans-serif" font-size="12" fill="#D85A30">e₂</text>

  <line x1="55" y1="220" x2="155" y2="120" stroke="#534AB7" stroke-width="2"/>
  <polygon points="155,120 147,123 150,128" fill="#534AB7"/>
  <text x="160" y="118" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#534AB7">Te₁ = a</text>

  <line x1="155" y1="120" x2="100" y2="125" stroke="#534AB7" stroke-width="2"/>
  <polygon points="100,125 107,121 107,128" fill="#534AB7"/>
  <text x="48" y="130" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#534AB7">Te₂</text>

  <!-- Right panel: New basis -->
  <rect x="280" y="50" width="220" height="200" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="390" y="76" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#085041">新基下的矩阵 B</text>

  <line x1="315" y1="220" x2="460" y2="220" stroke="#9FE1CB" stroke-width="0.8"/>
  <line x1="315" y1="220" x2="315" y2="100" stroke="#9FE1CB" stroke-width="0.8"/>

  <line x1="315" y1="220" x2="430" y2="160" stroke="#1D9E75" stroke-width="2.5"/>
  <polygon points="430,160 422,162 425,168" fill="#1D9E75"/>
  <text x="434" y="156" font-family="-apple-system,sans-serif" font-size="12" fill="#1D9E75">w₁</text>

  <line x1="315" y1="220" x2="345" y2="115" stroke="#D85A30" stroke-width="2.5"/>
  <polygon points="345,115 341,123 347,123" fill="#D85A30"/>
  <text x="350" y="112" font-family="-apple-system,sans-serif" font-size="12" fill="#D85A30">w₂</text>

  <line x1="315" y1="220" x2="430" y2="160" stroke="#534AB7" stroke-width="1.5" opacity="0.5" stroke-dasharray="3,2"/>
  <line x1="430" y1="160" x2="430" y2="100" stroke="#534AB7" stroke-width="1.5" opacity="0.5" stroke-dasharray="3,2"/>
  <line x1="430" y1="100" x2="345" y2="115" stroke="#534AB7" stroke-width="1.5" opacity="0.5" stroke-dasharray="3,2"/>

  <line x1="315" y1="220" x2="430" y2="100" stroke="#534AB7" stroke-width="2"/>
  <polygon points="430,100 422,103 425,108" fill="#534AB7"/>
  <text x="436" y="98" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#534AB7">Tw₁</text>

  <line x1="430" y1="100" x2="345" y2="115" stroke="#534AB7" stroke-width="2"/>
  <polygon points="345,115 352,112 352,118" fill="#534AB7"/>
  <text x="298" y="118" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#534AB7">Tw₂</text>

  <!-- Formula -->
  <rect x="120" y="262" width="280" height="14" rx="4" fill="var(--color-background-secondary)" stroke="var(--color-border-tertiary)" stroke-width="0.5"/>
  <text x="260" y="273" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">同一个 T，但 A ≠ B → B = M⁻¹AM</text>
</svg>

---

## §8.2 基变换 — 换坐标系的数学

已知向量 v 在基 {vᵢ} 下的坐标 x_old，求在基 {wᵢ} 下的坐标：

$$
x_{\text{new}} = W^{-1} V \cdot x_{\text{old}}
$$

式中 W 和 V 分别以 {wᵢ} 和 {vᵢ} 为列。

---

## §8.3 相似矩阵 — 同一个变换，不同"语言"

A 和 B 相似 ⇔ B = M⁻¹AM（存在可逆矩阵 M）

**相似矩阵 = 同一个线性变换，在不同基下的矩阵表示。**

它们有相同的：特征值、行列式、迹、秩。

### Jordan 标准形

即使不能对角化，任何矩阵都相似于以 Jordan 块为对角块的矩阵。Jordan 块揭示"退化的几何本质"——特征向量不够，需要广义特征向量。

---

## 🔥 同济对比

1. **放最后一章，草草收场。** 而 MIT 从第一章就在用"变换视角"讲矩阵乘法。
2. **和"矩阵"割裂。** 前五章讲矩阵操作，第六章才说"矩阵是变换的表示"。你应该第一天就知道这一点。
3. **不讲基变换的物理意义。** 换坐标 = 换视角，这对 PCA、傅里叶变换至关重要。

---

## 本章小结

- 线性变换 = 保持加法和标量乘法的映射
- 矩阵 = 变换在特定基下的表示
- 相似矩阵 = 同一个变换，不同的基
- 对角线化 = 找到使变换最简单的基
