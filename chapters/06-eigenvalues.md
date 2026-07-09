# 第六章：特征值与特征向量

> 矩阵的"指纹"。特征值告诉你矩阵的本质行为。

---

## §6.1 什么是特征向量

如果 Ax = λx（x ≠ 0），则 λ 是**特征值**，x 是**特征向量**。

**直觉**：A 作用在 x 上，方向完全不变，只是长度缩放 λ 倍。

<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" style="max-width:520px;width:100%;">
  <defs>
    <marker id="e1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- Left: Original vector x -->
  <rect x="15" y="15" width="210" height="210" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="120" y="44" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#3C3489">原始向量 x</text>
  <line x1="55" y1="190" x2="175" y2="190" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="55" y1="190" x2="55" y2="40" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="55" y1="190" x2="155" y2="80" stroke="#534AB7" stroke-width="3" marker-end="url(#e1)"/>
  <text x="160" y="76" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#534AB7">x</text>

  <!-- Middle: A applied (same direction, longer) -->
  <rect x="255" y="15" width="210" height="210" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="360" y="44" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#085041">Ax = λx（λ=1.5）</text>
  <line x1="295" y1="190" x2="415" y2="190" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="295" y1="190" x2="295" y2="40" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="295" y1="190" x2="420" y2="70" stroke="#1D9E75" stroke-width="3" marker-end="url(#e1)"/>
  <text x="425" y="66" font-family="-apple-system,sans-serif" font-size="13" font-weight="500" fill="#1D9E75">Ax</text>
  <line x1="295" y1="190" x2="365" y2="110" stroke="#5DCAA5" stroke-width="0.5" stroke-dasharray="3,2"/>
  <text x="370" y="106" font-family="-apple-system,sans-serif" font-size="10" fill="#5DCAA5">1.5 倍</text>

  <!-- Right: general vector (direction changes) -->
  <rect x="60" y="55" width="130" height="170" rx="8" fill="var(--color-background-secondary)" stroke="var(--color-border-tertiary)" stroke-width="0.5"/>
  <text x="125" y="80" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">普通向量</text>
  <line x1="80" y1="195" x2="170" y2="195" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="80" y1="195" x2="80" y2="75" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="80" y1="195" x2="140" y2="130" stroke="#6c757d" stroke-width="2" marker-end="url(#e1)"/>
  <text x="145" y="126" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">v</text>
  <line x1="80" y1="195" x2="120" y2="105" stroke="#888780" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#e1)"/>
  <text x="125" y="100" font-family="-apple-system,sans-serif" font-size="10" fill="#888780">Av</text>
  <text x="125" y="225" font-family="-apple-system,sans-serif" font-size="10" fill="#6c757d">方向变了，不是特征向量</text>
</svg>

### 求特征值

解特征方程 det(A − λI) = 0。特征多项式 n 次 → 有 n 个特征值。

---

## §6.2 对角化

如果有 n 个线性无关的特征向量，则：

$$
A = S \Lambda S^{-1}
$$

<svg viewBox="0 0 520 200" xmlns="http://www.w3.org/2000/svg" style="max-width:560px;width:100%;">
  <text x="40" y="35" font-family="-apple-system,sans-serif" font-size="14" font-weight="500" fill="#534AB7">对角化的意义</text>

  <!-- A applied 1000 times -->
  <rect x="40" y="55" width="180" height="60" rx="8" fill="#FAECE7" stroke="#F5C4B3" stroke-width="0.5"/>
  <text x="130" y="80" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#993C1D">直接算 A¹⁰⁰⁰</text>
  <text x="130" y="100" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#D85A30">要乘 1000 次 → 慢</text>

  <line x1="220" y1="85" x2="270" y2="85" stroke="#888780" stroke-width="1.2" marker-end="url(#e1)"/>

  <rect x="280" y="55" width="200" height="60" rx="8" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="380" y="80" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#085041">A¹⁰⁰⁰ = S · Λ¹⁰⁰⁰ · S⁻¹</text>
  <text x="380" y="100" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#1D9E75">Λ¹⁰⁰⁰ = 对角线每个 λᵢ 取 1000 次方</text>

  <!-- Example -->
  <rect x="80" y="140" width="360" height="40" rx="8" fill="var(--color-background-secondary)" stroke="var(--color-border-tertiary)" stroke-width="0.5"/>
  <text x="260" y="165" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#534AB7">对角线化 = 找到让矩阵行为最简单的坐标系</text>
</svg>

**Aᵏ = SΛᵏS⁻¹**——这就是为什么特征值重要。λᵏ 决定系统的长期行为。

---

## §6.3 微分方程 — 特征值的最大应用

解 du/dt = Au：

$$
u(t) = e^{At} \cdot u(0) = S \cdot e^{\Lambda t} \cdot S^{-1} \cdot u(0)
$$

每个特征值 λ 决定了一个"模式"：

<svg viewBox="0 0 480 220" xmlns="http://www.w3.org/2000/svg" style="max-width:520px;width:100%;">
  <!-- λ < 0: decay -->
  <rect x="15" y="15" width="140" height="190" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="85" y="42" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#3C3489">λ &lt; 0</text>

  <line x1="35" y1="185" x2="135" y2="185" stroke="#AFA9EC" stroke-width="0.5"/>
  <line x1="35" y1="185" x2="35" y2="55" stroke="#AFA9EC" stroke-width="0.5"/>

  <path d="M 35 80 C 50 82, 55 170, 135 180" fill="none" stroke="#1D9E75" stroke-width="2"/>
  <text x="85" y="210" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#1D9E75">衰减 → 稳定</text>

  <!-- λ = 0: constant -->
  <rect x="170" y="15" width="140" height="190" rx="8" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="240" y="42" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#3C3489">λ = 0</text>

  <line x1="190" y1="185" x2="290" y2="185" stroke="#AFA9EC" stroke-width="0.5"/>
  <line x1="190" y1="185" x2="190" y2="55" stroke="#AFA9EC" stroke-width="0.5"/>

  <line x1="190" y1="130" x2="290" y2="130" stroke="#888780" stroke-width="2"/>
  <text x="240" y="210" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#888780">恒定</text>

  <!-- λ > 0: growth/explosion -->
  <rect x="325" y="15" width="140" height="190" rx="8" fill="#FAECE7" stroke="#F5C4B3" stroke-width="0.5"/>
  <text x="395" y="42" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#993C1D">λ &gt; 0</text>

  <line x1="345" y1="185" x2="445" y2="185" stroke="#F5C4B3" stroke-width="0.5"/>
  <line x1="345" y1="185" x2="345" y2="55" stroke="#F5C4B3" stroke-width="0.5"/>

  <path d="M 345 180 C 360 178, 365 100, 445 55" fill="none" stroke="#D85A30" stroke-width="2"/>
  <text x="395" y="210" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#D85A30">爆炸 → 不稳定！</text>
</svg>

---

## §6.4 对称矩阵与谱定理

**实对称矩阵 A = Aᵀ 的两个黄金性质：**

1. **所有特征值都是实数**（不会是复数）
2. **特征向量可以取成正交的**

因此对称矩阵可以对角化为：

$$
A = Q \Lambda Q^T
$$

其中 Q 是正交矩阵（Q⁻¹ = Qᵀ）。比一般的 SΛS⁻¹ 美得多。

---

## 🔥 同济对比

1. **纯计算导向。** 学生被训练成"给定矩阵 → 解 det(A−λI)=0 → 解得 λ → 解 (A−λI)x=0 → 得到 x"。没人问"λ 是什么意思？"

2. **没有微分方程联系。** λ 的符号决定系统稳定/爆炸，不讲这层含义等于白讲。

3. **正定矩阵（λᵢ > 0）被讲成纯代数。** Strang 强调：正定 ⇔ 所有特征值 > 0 ⇔ 能量总是正的。

4. **谱定理被\"二次型\"淹没。** 对称矩阵的特征向量正交 → 永远可以用 QΛQᵀ 对角化。同济不强调这点。

---

## 本章小结

- Ax = λx：A 在 x 方向上只缩放，不旋转
- 对角化：找到让矩阵"只缩放不旋转"的坐标系
- λ 的符号 → 稳定/衰减/爆炸
- 对称矩阵：实数特征值 + 正交特征向量 = QΛQᵀ
