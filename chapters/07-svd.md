# 第七章：奇异值分解 (SVD)

> 线性代数的巅峰。一切矩阵都可以 SVD。

---

## §7.1 SVD 的几何直觉

任何 m×n 矩阵 A 都可以分解为：

$$
A = U \Sigma V^T
$$

**分解成四步走**：Vᵀ 先旋转 → Σ 再缩放 → U 再旋转。

<table style="max-width:440px;margin:24px auto;border-collapse:collapse;font-family:-apple-system,sans-serif;">
  <tr>
    <td style="padding:12px 16px;text-align:center;vertical-align:top;border:none;">
      <div style="font-size:11px;color:#6c757d;font-weight:600;margin-bottom:6px;">第 1 步 · 输入</div>
      <div style="width:56px;height:56px;margin:0 auto;border:2px dashed #adb5bd;border-radius:50%;display:flex;align-items:center;justify-content:center;">
        <span style="font-size:18px;color:#6c757d;font-weight:600;">x</span>
      </div>
      <div style="font-size:10px;color:#adb5bd;margin-top:6px;">原坐标</div>
    </td>
    <td style="padding:12px 8px;text-align:center;vertical-align:middle;border:none;width:60px;">
      <div style="font-size:20px;color:#D85A30;">→</div>
      <div style="font-size:10px;color:#D85A30;margin-top:2px;"><strong>旋转 V<sup>T</sup></strong></div>
    </td>
    <td style="padding:12px 16px;text-align:center;vertical-align:top;border:none;">
      <div style="font-size:11px;color:#D85A30;font-weight:600;margin-bottom:6px;">第 2 步 · V<sup>T</sup> 旋转</div>
      <div style="width:56px;height:56px;margin:0 auto;border:2px dashed #D85A30;border-radius:50%;display:flex;align-items:center;justify-content:center;">
        <span style="font-size:15px;color:#D85A30;font-weight:600;">V<sup>T</sup>x</span>
      </div>
      <div style="font-size:10px;color:#D85A30;margin-top:6px;">转到主轴方向</div>
    </td>
    <td style="padding:12px 8px;text-align:center;vertical-align:middle;border:none;width:60px;">
      <div style="font-size:20px;color:#1D9E75;">→</div>
      <div style="font-size:10px;color:#1D9E75;margin-top:2px;"><strong>缩放 Σ</strong></div>
    </td>
    <td style="padding:12px 16px;text-align:center;vertical-align:top;border:none;">
      <div style="font-size:11px;color:#1D9E75;font-weight:600;margin-bottom:6px;">第 3 步 · Σ 缩放</div>
      <div style="width:80px;height:44px;margin:0 auto;border:2px dashed #1D9E75;border-radius:50%;display:flex;align-items:center;justify-content:center;">
        <span style="font-size:14px;color:#1D9E75;font-weight:600;">ΣV<sup>T</sup>x</span>
      </div>
      <div style="font-size:10px;color:#1D9E75;margin-top:6px;">按 σ<sub>i</sub> 拉长（变扁）</div>
    </td>
  </tr>
  <tr>
    <td colspan="5" style="padding:8px;text-align:center;border:none;">
      <div style="font-size:20px;color:#534AB7;">↓ &nbsp; <strong style="font-size:11px;">再旋转 U</strong></div>
    </td>
  </tr>
  <tr>
    <td colspan="5" style="padding:12px;text-align:center;border:none;">
      <div style="font-size:11px;color:#534AB7;font-weight:600;margin-bottom:6px;">第 4 步 · U 再旋转</div>
      <div style="display:inline-block;padding:10px 28px;border:2px solid #534AB7;border-radius:8px;background:#EEEDFE;">
        <span style="font-size:16px;color:#534AB7;font-weight:600;">Ax</span>
      </div>
      <div style="font-size:10px;color:#534AB7;margin-top:6px;">最终输出</div>
    </td>
  </tr>
</table>

<div style="max-width:440px;margin:20px auto 24px;padding:16px;background:#f8f9fa;border-radius:8px;border-left:4px solid #534AB7;font-family:-apple-system,sans-serif;text-align:center;">
  <div style="font-size:15px;font-weight:600;color:#534AB7;">A = U · Σ · V<sup>T</sup></div>
  <div style="font-size:12px;color:#6c757d;margin-top:6px;">任何矩阵 = 旋转 → 缩放 → 再旋转</div>
</div>

<div style="max-width:440px;margin:0 auto 24px;padding:12px 16px;background:#FAF0EB;border-radius:8px;border-left:4px solid #D85A30;font-family:-apple-system,sans-serif;">
  <div style="font-size:11px;color:#495057;line-height:1.8;">
    💡 <strong>核心直觉：</strong>V<sup>T</sup> 和 U 都是<strong>正交矩阵</strong>（只旋转，不拉伸），Σ 是<strong>对角阵</strong>（只沿坐标轴缩放）。所以 SVD 的本质是：<br/>
    &nbsp;&nbsp;&nbsp;&nbsp;<em>"把数据转到最方便的方向 → 拉伸 → 转回来"</em><br/>
    这就是为什么 SVD 能处理<strong>任意形状的矩阵</strong>——它不要求对称、不要求方阵。
  </div>
</div>

### 奇异值 σᵢ

Σ 的对角线上是非负的 σ₁ ≥ σ₂ ≥ ... ≥ σᵣ > 0。

**前 k 个奇异值给出矩阵的"最佳秩 k 近似"**（Eckart-Young 定理）。

---

## §7.2 SVD 的"神奇"之处

### SVD vs 特征值分解

| 特征 | 特征值分解 | SVD |
|------|-----------|-----|
| 适用矩阵 | 方阵（可对角化） | **任何 m×n 矩阵** |
| 对角值 | λᵢ（可能为负、复数） | σᵢ ≥ 0（非负） |
| 左右矩阵 | S, S⁻¹（不一定正交） | U, V（正交！） |
| 数值稳定 | 可能不稳定 | **永远稳定** |

---

## §7.3 PCA = SVD 的统计学分身

**主成分分析 (PCA)**：给定数据中心化后的矩阵 X，找到方差最大的方向。

<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" style="max-width:440px;width:100%;">
  <line x1="45" y1="190" x2="380" y2="190" stroke="#E8E8E8" stroke-width="0.5"/>
  <line x1="45" y1="190" x2="45" y2="30" stroke="#E8E8E8" stroke-width="0.5"/>

  <!-- Scattered points (ellipse shape tilted) -->
  <circle cx="140" cy="130" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="155" cy="120" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="130" cy="140" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="160" cy="110" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="145" cy="125" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="150" cy="135" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="170" cy="115" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="135" cy="135" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="165" cy="130" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="145" cy="115" r="2" fill="#534AB7" opacity="0.4"/>

  <circle cx="220" cy="100" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="235" cy="90" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="210" cy="110" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="240" cy="80" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="225" cy="95" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="230" cy="105" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="250" cy="85" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="215" cy="105" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="245" cy="100" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="225" cy="85" r="2" fill="#534AB7" opacity="0.4"/>

  <circle cx="300" cy="70" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="315" cy="60" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="290" cy="80" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="320" cy="50" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="305" cy="65" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="310" cy="75" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="330" cy="55" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="295" cy="75" r="2" fill="#534AB7" opacity="0.4"/>
  <circle cx="325" cy="70" r="2" fill="#534AB7" opacity="0.4"/>

  <!-- PC1: main direction -->
  <line x1="155" y1="155" x2="316" y2="49" stroke="#D85A30" stroke-width="2.5"/>
  <polygon points="320,45 311,49 313,55" fill="#D85A30"/>
  <text x="325" y="42" font-family="-apple-system,sans-serif" font-size="12" font-weight="500" fill="#D85A30">PC1</text>

  <!-- PC2: orthogonal -->
  <line x1="225" y1="120" x2="256" y2="79" stroke="#1D9E75" stroke-width="2"/>
  <polygon points="260,75 251,78 253,84" fill="#1D9E75"/>
  <text x="265" y="72" font-family="-apple-system,sans-serif" font-size="12" fill="#1D9E75">PC2</text>

  <text x="215" y="215" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" fill="#6c757d">PCA = 对 X 做 SVD，主成分 = 右奇异向量</text>
</svg>

---

## §7.4 SVD 的实际应用

1. **图像压缩**：保留前 k 个 σᵢ，压缩 10:1 几乎无损
2. **推荐系统**：Netflix 矩阵分解找隐藏偏好维度
3. **伪逆 A⁺**：VΣ⁺Uᵀ 给出最小二乘的"最佳解"

---

## 🔥 同济对比

**同济教材没有 SVD。** 2024 年最常用的线性代数工具，被完全忽略。数据科学、ML、推荐系统的核心算法，一本线性代数教材居然不讲。

---

## 本章小结

- A = UΣVᵀ：旋转 → 缩放 → 旋转
- 任何矩阵都可以 SVD，数值永远稳定
- PCA = SVD 在统计学中的分身
