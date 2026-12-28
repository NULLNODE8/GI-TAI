---
name: cli-edit
description: 用 wfs CLI 讓 agent 接手建站編輯：init/add-section/set-slot/batch/diff/compile/export 全指令。關鍵詞：wfs CLI、project.json、batch交易、編譯、部署包。不適用人類拖拉（editor-canvas）、查指向（registry-lookup）、門禁QA判定（quality-gate）。
---
母索引：`web-builder`（本支由母支逐章拆出，母支只路由不囤細節）。

# cli-edit web-builder CLI編輯（agent接手）

## 觸發與邊界
用 wfs CLI 讓 agent 接手建站編輯：init/add-section/set-slot/batch/diff/compile/export 全指令。關鍵詞：wfs CLI、project.json、batch交易、編譯、部署包。不適用人類拖拉（editor-canvas）、查指向（registry-lookup）、門禁QA判定（quality-gate）。

## 工作流
1. 先讀 web-builder/AGENT.md；改既有專案先 cli-edit inspect <project.json> --json 不盲改。
2. 編輯：init --template / add-section --skeleton <id>（id查registry-lookup）/ set-slot / set-note；多步用 batch 交易失敗全回滾，改完 diff。
3. compile <project.json> out/；export 部署包未部署不宣稱上線；寫入過門禁才落盤。

## 完成定義
- [ ] project.json 過 validate、compile 產出 HTML、batch 失敗全回滾檔案不動。
- [ ] 結果 verdict 需要時記 `verdict-record --target cli-edit --pass|--fail --reason "一句話"`；fail 自動排 gap-queue。

## 紅線
- 門禁 errors 不繞過、不手改成品 HTML 假裝過關。
- 不真的部署/不花錢/不接真金流，除非使用者明說。

## 反面例子
- 盲改 project.json 不 inspect——先看摘要。
- 範本示範文案直接交付——換真文案才算。

## 上下游介面
- 上游：registry-lookup 指向、intent/art-director 決策
- 下游：quality-gate QA、preflight 出貨判定
- 總入口：`cli-edit`；舊名別名見 NAMES.md 與 list。
