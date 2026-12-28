---
name: quality-gate
description: web-builder 品質門禁：validate門禁、qa量測（含--browser真渲染）、doctor健康分、coverage全覆蓋稽核、test回歸。關鍵詞：門禁、QA、doctor、coverage、test。不適用編輯修復本身（cli-edit）、真機驗收（device-check）、品味判定（taste-verdict/使用者）。
---
母索引：`web-builder`（本支由母支逐章拆出，母支只路由不囤細節）。

# quality-gate web-builder QA門禁（validate/qa/doctor/coverage/test）

## 觸發與邊界
web-builder 品質門禁：validate門禁、qa量測（含--browser真渲染）、doctor健康分、coverage全覆蓋稽核、test回歸。關鍵詞：門禁、QA、doctor、coverage、test。不適用編輯修復本身（cli-edit）、真機驗收（device-check）、品味判定（taste-verdict/使用者）。

## 工作流
1. quality-gate validate <project.json> --json（errors擋出貨）；quality-gate qa out/index.html project.json --browser --json。
2. quality-gate doctor <project.json> --json 看健康分；quality-gate（預設 coverage --json）查 CLI 覆蓋缺口。
3. 改 web-builder 本體跑 test.mjs 全過；量測數字記 measure、與 taste-verdict 對照走 verdict-stats。

## 完成定義
- [ ] validate/qa/coverage/test exit 0 與數字可重跑；紅燈明列不掩蓋。
- [ ] 結果 verdict 需要時記 `verdict-record --target quality-gate --pass|--fail --reason "一句話"`；fail 自動排 gap-queue。

## 紅線
- 全綠只代表規則與量測通過，不代表品味通過——附截圖等使用者判。
- headless 量測非真機，觸控走 device-check 明說未驗。

## 反面例子
- QA紅燈改門檻讓它過——修作品不修尺。
- coverage 有缺口宣稱全覆蓋——缺口非零即未完成。

## 上下游介面
- 上游：cli-edit 編譯產物
- 下游：measure/verdict-stats、taste-verdict
- 總入口：`quality-gate`；舊名別名見 NAMES.md 與 list。
