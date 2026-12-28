---
name: registry-lookup
description: 查 web-builder 元件指向表：98骨架/24效果/6範本/6色盤/4字體的類別、插槽schema、狀態、門禁、CLI對應。關鍵詞：registry、骨架查詢、插槽schema、元件指向。不適用編輯專案（cli-edit）、畫布拖拉（editor-canvas）、QA量測（quality-gate）。
---
母索引：`web-builder`（本支由母支逐章拆出，母支只路由不囤細節）。

# registry-lookup web-builder registry指向查詢

## 觸發與邊界
查 web-builder 元件指向表：98骨架/24效果/6範本/6色盤/4字體的類別、插槽schema、狀態、門禁、CLI對應。關鍵詞：registry、骨架查詢、插槽schema、元件指向。不適用編輯專案（cli-edit）、畫布拖拉（editor-canvas）、QA量測（quality-gate）。

## 工作流
1. registry-lookup（總覽）或 registry-lookup skeleton <id> --json 查單一元件；kind: skeleton|effect|template|palette|font。
2. 憑記憶猜 id 前先查本支；清單只准存在 registry，其他地方只讀指向。
3. 新增骨架時中繼資料進 registry（類別/狀態/門禁/hint），與 skeletons 實作、render-core 門禁、test 四處齊。

## 完成定義
- [ ] 查得元件類別/插槽/門禁/CLI對應，id 與 registry 一致不靠記憶。
- [ ] 結果 verdict 需要時記 `verdict-record --target registry-lookup --pass|--fail --reason "一句話"`；fail 自動排 gap-queue。

## 紅線
- 不在 editor/CLI 硬編第二份骨架清單——指向化唯一真相。
- registry 狀態誠實：示範骨架不標可直接出貨。

## 反面例子
- 猜骨架 id 直接 add-section——先 registry-lookup 查。
- 改骨架只改實作不改 registry——指向表與實作脫節。

## 上下游介面
- 上游：web-builder 索引、art-director 骨架內容
- 下游：cli-edit 編輯、editor-canvas 畫布
- 總入口：`registry-lookup`；舊名別名見 NAMES.md 與 list。
