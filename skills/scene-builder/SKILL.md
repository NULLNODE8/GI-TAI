---
name: scene-builder
description: scene-builder 場景編輯系統（與 web-builder 平行）：多幕場景骨架庫、registry、CLI、編輯器雛形。適用於 scene-project 場景專案場景編排、查場景、驗證時長獎項、編譯時間軸。關鍵詞：scene-builder、scene-project、場景骨架、三幕。不適用於網站建置（web-builder）、特效入庫（factor-bank）。
---

> **GI-TAI v2 定位（2026-12-27）**：05 執行・只讀消費端。架構正本 `docs/ARCHITECTURE.md`；與下文舊敘述衝突時以 v2 定位為準。

## 職責（2026-12-23 定版）

- **層**：scene-builder 引擎
- **職責**：組場景 runtime：場景專案影音引擎
- **不做**：不改時長敘事（使用者拍板）、不與 web-builder 混登記
- **輸入**：spec-truth 計畫＋factor-bank 實作引用＋content
- **輸出**：場景成品
- **上下游**：上游：spec-truth/factor-bank；下游：taste-verdict
- 管線：intent 意圖 → art-director 風格選 → spec-truth 骨架 → factor-bank 特效 → 引擎出貨 → taste-verdict 判決。原則：探索自由、出貨綁真值、判 A 才登記。
# scene-builder（薄 Skill：索引與紅線）
專案在 `docs/examples/scene-project-system`，CLI `node scene-builder.mjs list|inspect|validate|compile|handoff|ledger --json`，總入口 `scene-builder`。
紅線：時長不改、17獎不增刪、每月一幕、原敘事、不要抖動、左線排除四處。
反面例子：改場景先 inspect，不要盲改 registry；座標為猜測值未逐幕量測。

handoff 層（2026-12-22 蒸餾 scene-handoff）：`scene-project-system/handoff/`，相鄰幕接力登記＋門禁＋ledger，弱縫 10 道，全 draft-E4 待裁決，未接動畫；報告同目錄 scene-handoff-蒸餾報告.md。
