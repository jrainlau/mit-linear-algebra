# 第十章：应用实战

> 学完理论，看看线性代数到底能干什么。

---

## §10.1 图与网络 — 电路分析

一个有向图可以用 m×n 的**关联矩阵 A** 表示。每行 = 一条边：出发点 +1，到达点 −1。

### 四个子空间在图中的物理意义

<svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg" style="max-width:540px;width:100%;">
  <defs>
    <marker id="a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- Simple graph with 3 nodes -->
  <circle cx="60" cy="160" r="18" fill="#EEEDFE" stroke="#534AB7" stroke-width="1.5"/>
  <text x="60" y="164" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" fill="#534AB7">1</text>

  <circle cx="200" cy="160" r="18" fill="#E1F5EE" stroke="#1D9E75" stroke-width="1.5"/>
  <text x="200" y="164" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" fill="#1D9E75">2</text>

  <circle cx="130" cy="80" r="18" fill="#FAECE7" stroke="#D85A30" stroke-width="1.5"/>
  <text x="130" y="84" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="13" fill="#D85A30">3</text>

  <!-- Edges -->
  <line x1="78" y1="160" x2="180" y2="160" stroke="#534AB7" stroke-width="2" marker-end="url(#a1)"/>
  <line x1="60" y1="142" x2="112" y2="96" stroke="#534AB7" stroke-width="2" marker-end="url(#a1)"/>
  <line x1="145" y1="96" x2="180" y2="143" stroke="#534AB7" stroke-width="2" marker-end="url(#a1)"/>

  <!-- Mapping -->
  <text x="250" y="100" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">关联矩阵 A =</text>
  <text x="260" y="120" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">[ −1   1   0] 边 1→2</text>
  <text x="260" y="138" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">[ −1   0   1] 边 1→3</text>
  <text x="260" y="156" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">[  0  −1   1] 边 2→3</text>

  <rect x="250" y="175" width="230" height="32" rx="6" fill="var(--color-background-secondary)" stroke="var(--color-border-tertiary)" stroke-width="0.5"/>
  <text x="365" y="195" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#534AB7" font-weight="500">Nul(Aᵀ) = 基尔霍夫电压定律</text>
</svg>

---

## §10.2 PageRank = 马尔可夫矩阵

Google 的 PageRank：**每个网页是一个节点，链接是转移概率。**

马尔可夫矩阵 P：每列和为 1。λ₁ = 1 的稳态向量就是 PageRank 值。

---

## §10.3 微分方程 du/dt = Au

如果 A 可对角化：

$$
u(t) = S \cdot e^{\Lambda t} \cdot S^{-1} \cdot u(0)
$$

**λ < 0 → 衰减，λ > 0 → 爆炸。** 特征值决定一切。

---

## §10.4 计算机图形学

<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" style="max-width:440px;width:100%;">
  <text x="20" y="35" font-family="-apple-system,sans-serif" font-size="14" font-weight="500" fill="#534AB7">3D 渲染管线 = 矩阵连乘</text>

  <rect x="20" y="50" width="100" height="40" rx="6" fill="#EEEDFE" stroke="#CECBF6" stroke-width="0.5"/>
  <text x="70" y="74" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#3C3489">模型矩阵</text>

  <text x="130" y="74" font-family="-apple-system,sans-serif" font-size="14" fill="#888780">×</text>

  <rect x="145" y="50" width="100" height="40" rx="6" fill="#E1F5EE" stroke="#9FE1CB" stroke-width="0.5"/>
  <text x="195" y="74" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#085041">视图矩阵</text>

  <text x="255" y="74" font-family="-apple-system,sans-serif" font-size="14" fill="#888780">×</text>

  <rect x="270" y="50" width="110" height="40" rx="6" fill="#FAECE7" stroke="#F5C4B3" stroke-width="0.5"/>
  <text x="325" y="74" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#993C1D">投影矩阵</text>

  <text x="200" y="120" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="12" fill="#6c757d">三个 4×4 矩阵相乘，把 3D 物体映射到你的屏幕</text>

  <rect x="80" y="138" width="240" height="28" rx="6" fill="var(--color-background-secondary)" stroke="var(--color-border-tertiary)" stroke-width="0.5"/>
  <text x="200" y="157" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#D85A30" font-weight="500">GTA5 = 矩阵乘法 × 每秒 60 帧</text>
</svg>

---

## 本章小结

- 图 = 关联矩阵，四子空间 ↔ 基尔霍夫定律
- PageRank = 马尔可夫矩阵的稳态特征向量
- du/dt = Au 的稳定性 = λ 的符号
- 3D 渲染 = 模型 × 视图 × 投影
