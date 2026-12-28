# 滑動手感護欄（motion-director 薄護欄，2026-12-27）

只釘邊界，不另開技能。實作引用既有母體 `nodeRef`，變體由參數現場生成，不平鋪登記。

## 四條邊界

1. **原生慣性優先**：手機端（iOS／Android）保留原生捲動慣性，嚴禁 JS smooth-scroll 劫持（發黏、跟手延遲、與系統手勢打架）。桌機依原型可選輕量阻尼，強度以不察覺劫持為上限。
2. **只動 GPU 屬性**：只動 `transform`／`opacity`（`clip-path` 揭示例外）。純捲動驅動優先原生 CSS `scroll-timeline`／`view-timeline`，零 JS 迴圈；JS 只在原生做不到時用，且離屏停 `rAF`。
3. **單一捲動主角**：單一視口只留 1 個捲動主角（`sticky-stage`／`parallax`／`scrub` 擇一），其餘區塊退回乾淨進場揭示，不疊加搶戲。
4. **揭示只播一次**：進場揭示播一次、回捲不閃爍不重播（刻意 `scrub` 進度聯動除外，該類本來就隨捲動正反向）。

無障礙：`prefers-reduced-motion: reduce` 時停視差與 scrub 連續位移，直接呈現可讀終態。

## 母體對照（查重後既有命中，不新登記）

| 口語名 | 既有母體 nodeRef | 狀態 | 參數變體 |
|---|---|---|---|
| 裁切遮罩揭示 `fx:scroll-mask-reveal` | `fx:mask-rise-enter`（遮罩上移進場）子變體，觸發改捲動 | B candidate | 遮罩方向、揭示距離、觸發門檻 |
| 固定舞台 `fx:scroll-sticky-stage` | `fx:pinned-stage`（釘住舞台） | A、進預設 | 左固右滑／全幅釘住、段數、每段捲動距離 |
| 多層景深視差 `fx:scroll-depth-parallax` | `fx:layered-parallax`（分層視差舞台） | A candidate | 層數、速率差；手機強度自動降 0 |
| 捲動精準聯動 `fx:scroll-progress-scrub` | `fx:css-scroll-timeline`（原生捲動時間軸），影格版子變體 `fx:frame-scrub` | B candidate | 進度映射目標（transform／opacity／幀號）、起訖區間 |

容量（段數、層數、字數上限）先標 `E4`，待使用者滑過判 A 後校準，不自升預設。
