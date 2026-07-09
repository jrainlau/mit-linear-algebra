# 第十二章：概率统计中的矩阵

> 数据科学 90% 的核心算法，背后都是线性代数。

---

## §12.1 协方差矩阵 — 数据的骨架

对于随机向量 x，协方差矩阵 Σ = E[(x−μ)(x−μ)ᵀ]。

Σ 是对称的、**半正定的**。对角线上是方差，非对角线是相关性。

<svg viewBox="0 0 500 240" xmlns="http://www.w3.org/2000/svg" style="max-width:540px;width:100%;">
  <text x="30" y="35" font-family="-apple-system,sans-serif" font-size="14" font-weight="500" fill="#534AB7">协方差矩阵 → 数据云的形状</text>

  <!-- Independent -->
  <rect x="30" y="55" width="130" height="165" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="95" y="80" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#085041">Σ = 对角阵</text>
  <text x="95" y="98" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#5DCAA5">特征不相关</text>

  <circle cx="65" cy="140" r="1.5" fill="#1D9E75" opacity="0.6"/>
  <circle cx="80" cy="135" r="1.5" fill="#1D9E75" opacity="0.6"/>
  <circle cx="90" cy="150" r="1.5" fill="#1D9E75" opacity="0.6"/>
  <circle cx="105" cy="130" r="1.5" fill="#1D9E75" opacity="0.6"/>
  <circle cx="75" cy="155" r="1.5" fill="#1D9E75" opacity="0.6"/>
  <circle cx="100" cy="145" r="1.5" fill="#1D9E75" opacity="0.6"/>
  <circle cx="120" cy="140" r="1.5" fill="#1D9E75" opacity="0.6"/>
  <circle cx="85" cy="160" r="1.5" fill="#1D9E75" opacity="0.6"/>
  <circle cx="110" cy="160" r="1.5" fill="#1D9E75" opacity="0.6"/>

  <text x="95" y="225" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="10" fill="#1D9E75">圆 → 独立</text>

  <!-- Correlated -->
  <rect x="185" y="55" width="130" height="165" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="250" y="80" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#3C3489">Σ = 非对角阵</text>
  <text x="250" y="98" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#7F77DD">特征相关</text>

  <circle cx="215" cy="145" r="1.5" fill="#534AB7" opacity="0.6"/>
  <circle cx="230" cy="140" r="1.5" fill="#534AB7" opacity="0.6"/>
  <circle cx="240" cy="130" r="1.5" fill="#534AB7" opacity="0.6"/>
  <circle cx="245" cy="135" r="1.5" fill="#534AB7" opacity="0.6"/>
  <circle cx="220" cy="150" r="1.5" fill="#534AB7" opacity="0.6"/>
  <circle cx="235" cy="145" r="1.5" fill="#534AB7" opacity="0.6"/>
  <circle cx="260" cy="125" r="1.5" fill="#534AB7" opacity="0.6"/>
  <circle cx="255" cy="140" r="1.5" fill="#534AB7" opacity="0.6"/>
  <circle cx="250" cy="120" r="1.5" fill="#534AB7" opacity="0.6"/>
  <circle cx="265" cy="130" r="1.5" fill="#534AB7" opacity="0.6"/>

  <text x="250" y="225" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="10" fill="#534AB7">椭圆 → 相关</text>

  <!-- Strongly correlated -->
  <rect x="340" y="55" width="130" height="165" rx="8" fill="#FAECE7" stroke="#F5C4B3" stroke-width="0.5"/>
  <text x="405" y="80" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#993C1D">接近奇异</text>
  <text x="405" y="98" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#D85A30">高度相关</text>

  <circle cx="375" cy="140" r="1.5" fill="#D85A30" opacity="0.6"/>
  <circle cx="390" cy="135" r="1.5" fill="#D85A30" opacity="0.6"/>
  <circle cx="400" cy="130" r="1.5" fill="#D85A30" opacity="0.6"/>
  <circle cx="410" cy="125" r="1.5" fill="#D85A30" opacity="0.6"/>
  <circle cx="420" cy="120" r="1.5" fill="#D85A30" opacity="0.6"/>
  <circle cx="385" cy="145" r="1.5" fill="#D85A30" opacity="0.6"/>
  <circle cx="405" cy="135" r="1.5" fill="#D85A30" opacity="0.6"/>
  <circle cx="425" cy="115" r="1.5" fill="#D85A30" opacity="0.6"/>
  <circle cx="395" cy="140" r="1.5" fill="#D85A30" opacity="0.6"/>

  <text x="405" y="225" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="10" fill="#D85A30">细长线 → 高度相关</text>
</svg>

---

## §12.2 多元高斯分布

概率密度函数的指数上是 (x−μ)ᵀΣ⁻¹(x−μ) — 一个二次型。

### 线性变换规则

如果 x ~ N(μ, Σ)，y = Ax + b，则：

```
y ~ N(Aμ + b, A·Σ·Aᵀ)
```

---

## §12.3 PCA — 数据的"最佳拍扁方向"

<svg viewBox="0 0 440 200" xmlns="http://www.w3.org/2000/svg" style="max-width:480px;width:100%;">
  <defs>
    <marker id="s1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- Steps -->
  <rect x="15" y="20" width="90" height="50" rx="6" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="60" y="42" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#3C3489">数据中心化</text>
  <text x="60" y="58" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="10" fill="#6c757d">X̂ = X − 1μᵀ</text>

  <line x1="105" y1="45" x2="125" y2="45" stroke="#AFA9EC" stroke-width="1"/>

  <rect x="130" y="20" width="90" height="50" rx="6" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="175" y="42" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#3C3489">协方差矩阵</text>
  <text x="175" y="58" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="10" fill="#6c757d">S = X̂ᵀX̂/(n−1)</text>

  <line x1="220" y1="45" x2="240" y2="45" stroke="#AFA9EC" stroke-width="1"/>

  <rect x="245" y="20" width="90" height="50" rx="6" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="290" y="42" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#085041">特征值分解</text>
  <text x="290" y="58" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="10" fill="#5DCAA5">S = VΛVᵀ</text>

  <line x1="335" y1="45" x2="355" y2="45" stroke="#9FE1CB" stroke-width="1"/>

  <rect x="345" y="20" width="80" height="50" rx="6" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="385" y="42" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#085041">主成分</text>
  <text x="385" y="58" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="10" fill="#5DCAA5">前 k 个 λ</text>

  <!-- Key insight -->
  <rect x="60" y="100" width="320" height="80" rx="8" fill="var(--color-background-secondary)" stroke="var(--color-border-tertiary)" stroke-width="0.5"/>
  <text x="220" y="130" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#534AB7">PCA = SVD(X) 的右奇异向量</text>
  <text x="220" y="152" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">保留方差最大的 k 个方向</text>
  <text x="220" y="172" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">把高维数据"拍扁"到最重要的维度</text>
</svg>

---

## 本章小结

- Σ = 数据的"形状" → 半正定对称矩阵
- 多元高斯：指数上是马氏距离的平方
- PCA = 找数据方差最大的方向 = 对 X 做 SVD
- LDA = 广义特征值问题，找最佳分类方向
