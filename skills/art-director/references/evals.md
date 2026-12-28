# art-director 觸發與成效評估（Harness 版）

## 觸發評估（description 路由測試）

應觸發（8）：
- 「段落總盤定好了，幫我分配每段版面權重跟唯一峰值」→ `art-director`
- 「這頁三段怎麼拉開視覺節奏，不要全部排成卡片牆」→ `art-director`
- 「開一張版面派工單，排定 recipe 到 style 的順序」→ `art-director`
- 「驗收這頁版面結果，看看有沒有違反峰值與圖片防護」→ `art-director`
- 「首頁主視覺峰值應該放哪一段、權重怎麼切」→ `art-director`
- 「版面分配前先跑 boundary 查這次不要選什麼」→ `art-director`
- 「確認 layout-lead 通過後再交給 style-lead」→ `art-director`
- 「這頁手機版能不能開雙欄，版面規則怎麼看」→ `art-director`

近似不觸發（6）：
- 「只針對這顆按鈕選點擊動效與毫秒數」→ `motion-director`
- 「規劃這網站總共要有哪五頁、每頁放什麼欄位」→ `content-plan`
- 「這頁要讓使用者先看還是先買，定 Intent」→ `intent`
- 「只查這頁字級有沒有低於 13px 的凍結紅線」→ `art-director`
- 「把剛學到的新卡片骨架查重並登記成 candidate」→ `material-lead`
- 「用 wfs.mjs 編譯 project.json 出貨」→ `web-builder`

## 機械化成效評估（Outcome Evals）

改版後直接以 `qa-review/scripts/` 實跑驗證，不靠同模型口頭自評：

| 測項 | 測試輸入 | 預期 CLI 結果 | 通過標準 |
|---|---|---|---|
| 雙峰值攔截 | `sections` 含兩個 `peak: true` | `validate-packet.mjs --type art-director` exit 1 | 回報 `ART_DIRECTOR_MULTI_PEAK` |
| 相鄰重複版型攔截 | 連續兩段 `recipe: "卡片牆"` | `validate-packet.mjs --type art-director` exit 1 | 回報 `ART_DIRECTOR_ADJACENT_REPEAT` |
| 跳站攔截 | `stage: "style"` 但 `prevStageApproved: false` | `validate-packet.mjs --type art-director` exit 1 | 回報 `ART_DIRECTOR_STAGE_SKIP` |
| 成品硬門禁 | 成品含寫死 hex、缺 `onerror`、左線 | `audit-html.mjs` exit 1 | 逐條列出違規行號與 `reworkOwners` |
