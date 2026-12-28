---
name: editor-canvas
description: web-builder 圖形編輯器使用與維護：左圖層/大綱、中畫布拖拉、右檢查器、底節點圖，單檔 editor.html。關鍵詞：editor、拖拉畫布、節點圖、檢查器。不適用 agent CLI 編輯（cli-edit）、registry查詢（registry-lookup）、QA（quality-gate）。
---
母索引：`web-builder`（本支由母支逐章拆出，母支只路由不囤細節）。

# editor-canvas web-builder editor畫布（人類拖拉）

## 觸發與邊界
web-builder 圖形編輯器使用與維護：左圖層/大綱、中畫布拖拉、右檢查器、底節點圖，單檔 editor.html。關鍵詞：editor、拖拉畫布、節點圖、檢查器。不適用 agent CLI 編輯（cli-edit）、registry查詢（registry-lookup）、QA（quality-gate）。

## 工作流
1. 人類編輯開 docs/examples/editor.html；與 CLI 共用核心與 registry，不會長不一樣。
2. 改 editor 模組（editor-app.js/editor.css）後跑 build-editor.mjs 組裝單檔，勿手改組裝產物。
3. 畫布改完匯出 project.json 交 cli-edit validate/compile；真機觸控未驗明說。

## 完成定義
- [ ] editor.html 可開、拖拉/節點圖/檢查器渲染正常（截圖實測）、匯出 project.json 可被 cli-edit validate。
- [ ] 結果 verdict 需要時記 `verdict-record --target editor-canvas --pass|--fail --reason "一句話"`；fail 自動排 gap-queue。

## 紅線
- editor 只讀 registry 指向，不硬編清單。
- 內嵌 JS 字面 </script> 須轉義（歷史 bug：流程軌空白），build 後截圖驗。

## 反面例子
- 手改 editor.html 單檔——下次 build 被覆蓋，改模組。
- 桌面截圖宣稱觸控過關——真機走 device-check。

## 上下游介面
- 上游：registry-lookup registry、art-director 設計
- 下游：cli-edit 編譯、device-check 真機驗收
- 總入口：`editor-canvas`；舊名別名見 NAMES.md 與 list。
