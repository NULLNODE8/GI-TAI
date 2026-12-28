---
name: live-proof
description: live-proof 渲染畫布白模型：餵 effects 定義自動生成可點播畫布。關鍵詞：渲染畫布、效果牆、示範牆、canvas wall。交付效果批次必附畫布時觸發。
---

> **GI-TAI v2 定位（2026-12-27）**：06 回饋・證明層（渲染畫布證明，非執行層）。架構正本 `docs/ARCHITECTURE.md`；與下文舊敘述衝突時以 v2 定位為準。
母索引：`spec-truth`（spec-truth 子節點，wall variant）。

# live-proof 渲染畫布（白模型）

## 白模型定義
`fx-canvas-wall`＝wall＋search＋card＋fx-* 組合。槽位 search/filter/grid/tile/play；容量 sweet 24／soft 120／hard 600 格，超 hard 硬擋改分頁牆（escalate gallery-grid）；數據 effects[]（id/label/mother/durationMs）；狀態 idle/playing/filtered；閒置零動畫、點播一次落定、手機一欄起。

## 觸發與邊界
交付 effects／配方／骨架批次時必附畫布（2026-12-22 使用者定），同一則訊息給可操作畫布，不只文字或截圖。render 逐件實作缺席用 mother 模板 stub 並標 prepared。不做逐件 render 實作（那是 fx-viewer/factor-bank 的事）。

## 工作流
1. 備 effects 定義 JSON（spec-truth 新規欄位，mother 必填）。
2. `live-proof build <effects.json> <out.html> [標題]` 生成單檔畫布。
3. 截圖自檢手機 390 無溢出，交付附畫布連結＋猜測揭露（stub 範圍）。

## 完成定義
- [ ] 畫布格數＝定義件數、點格依 durationMs 播放、搜尋/篩選可用
- [ ] 超 hard 600 已擋或分頁；stub 範圍明說

## 反面例子
- 只給 JSON 清單讓使用者想像效果——2026-12-22 使用者明定厭倦，必附畫布。
- 畫布動畫無限循環——閒置必須靜止。

## 上下游介面
上游：spec-truth 定義、factor-bank 改寫產出（LOOM 已刪 2026-12-26）。下游：fx-viewer 示範、交付訊息。
