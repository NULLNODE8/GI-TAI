---
name: motion-director
description: 網站動效導演與動態物理工藝技能。當為頁面設計進場編排、捲動揭曉、遮罩文字展開、按鈕觸感回饋與微互動，讓畫面告別廉價 fade-up、呈現電影級流暢節奏時使用。關鍵詞：動效設計、動態物理、微互動、進場編排、捲動動效、motion-director。
---

# motion-director — 動效導演與物理工藝

目標不是「把動畫關掉來過門禁」，而是**在零掉幀、零無限循環的前提下，做出有重量、有呼吸感、一眼高級的動態編排**。不要求填寫冗長 JSON 派工表，直接把下列物理曲線與語法落進成品。

## 禁止廉價「萬用 fade-up」：直接套用四種高質感語法

1. **核心曲線（一律禁用原生 `ease` / `linear`）**：
   ```css
   :root {
     --ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1); /* 進場與幕布揭曉 */
     --ease-tactile: cubic-bezier(0.22, 1, 0.36, 1);  /* 按鈕與微回饋 */
   }
   ```
2. **進場（`enter`）→ 遮罩逐行拉起 ＋ 圖片幕布逆縮放**：
   - 標題每行包 `overflow: hidden`，內層 `transform: translateY(108%) -> 0%`，行距錯峰 `70ms`；總進場 `≤1.4s` 結束且主標題 `80ms` 內可讀。
   - 主圖用 `clip-path: inset(100% 0 0 0) -> inset(0 0 0 0)`（`800ms var(--ease-expo-out)`），同時內層 `<img>` 從 `scale(1.12) -> scale(1)`。
3. **捲動與移動（`move`）→ 唯一峰值段克制視差**：
   - 捲動揭曉歸「捲動」不歸進場；整頁只選 **1 個峰值段** 做細緻進場或視差（`IntersectionObserver` 離屏停 `rAF`），絕不全頁每個區塊都重複淡入。
4. **互動（`interact`）→ 俐落觸感回饋**：
   - 按鈕／連結使用 `160–220ms`＋`:active { transform: scale(0.97); }`＋箭頭微位移 `translateX(4px)`；禁止模糊陰影膨脹或 `transition: all`。
   - 後台、表單與破壞性操作維持克制（強度 `1`、零慶祝動效）。

## 硬底線（無須外部腳本即可自檢）

- **僅動 GPU 屬性**：只動畫化 `transform`、`opacity`、`clip-path`；嚴禁動 `top`/`left`/`width`/`height`/`margin`。
- **零無限循環**：嚴禁 `infinite`（明確載入中 spinner 除外）；播完必靜止。
- **無障礙必備**：必附 `@media (prefers-reduced-motion: reduce)` 直接呈現最終靜態可讀狀態。
- **與 spec-truth 銜接**：有現成 `factor-bank` / `spec-truth` `fx:*` 實作就保留機制本體，不簡化成純淡入。
- 更多即用 CSS 配方見 [references/motion-recipes.md](references/motion-recipes.md)。

## 曲線命名邏輯（2026-12-27 定版）

顯示名 Title-連字號、家族-方向：`Expo-Out`（.16,1,.3,1）、`Cubic-InOut`（.65,0,.35,1）、`Back-Out（微彈）`（.34,1.25,.64,1）、`Cubic-In`（.55,0,.85,.4）、`Quint-Out`（.22,1,.36,1，token 語意名 `--ease-tactile`）。token kebab（`--ease-expo-out`）、param key camelCase（`easeExpoOut`）、uid kebab-case。中文只作括號註記，GSAP 名只作別名註記；同一曲線跨層只換形狀不換詞根。對照表：`docs/對照表.md`。
