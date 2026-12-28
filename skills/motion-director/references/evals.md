# motion-director 觸發與成效評估（Harness 版）

## 觸發評估（description 路由測試）

應觸發（8）：
- 「版面定好了，幫我分配每段動效強度跟唯一峰值」→ `motion-director`
- 「這頁哪些動作歸捲動、哪些歸點擊，派給哪個母群」→ `motion-director`
- 「開一張動效派工單，定好氣質與節奏公式」→ `motion-director`
- 「檢查這頁動效有沒有 infinite 或缺 reduced-motion」→ `motion-director`
- 「後台頁面的動效強度可以設到 2 嗎」→ `motion-director`
- 「這頁進場序列總時長怎麼控制在 2.5 秒內」→ `motion-director`
- 「整站不需要動效，幫我寫強度 0 決策與理由」→ `motion-director`
- 「段間轉場銜接縫要登記哪些欄位」→ `motion-director`

近似不觸發（6）：
- 「決定這頁三段的版面權重與峰值放哪」→ `art-director`
- 「查 cascade-enter 在倉庫裡的參數真值」→ `factor-bank`
- 「鍛造一張液態金屬孤置展示卡」→ `factor-bank`
- 「這頁要表現什麼意圖與任務動詞」→ `intent`
- 「規劃這網站的前台段落總盤」→ `content-plan`
- 「執行 wfs.mjs compile 編譯頁面」→ `web-builder`

## 機械化成效評估（Outcome Evals）

改版後直接以 `qa-review/scripts/` 實跑驗證，不靠同模型口頭自評：

| 測項 | 測試輸入 | 預期 CLI 結果 | 通過標準 |
|---|---|---|---|
| 雙峰值攔截 | 兩段 `intensity: 3` | `validate-packet.mjs --type motion-director` exit 1 | 回報 `MOTION_DIRECTOR_MULTI_PEAK` |
| 後台超強度攔截 | `role: "admin"`, `intensity: 2` | `validate-packet.mjs --type motion-director` exit 1 | 回報 `MOTION_DIRECTOR_TOOL_OVER_INTENSITY` |
| 派錯母群攔截 | `firstAction: "捲動"`, `executor: "enter"` | `validate-packet.mjs --type motion-director` exit 1 | 回報 `MOTION_DIRECTOR_WRONG_EXECUTOR` |
| UI 時長超區間 | `firstAction: "點擊"`, `durationMs: 450` | `validate-packet.mjs --type motion-director` exit 1 | 回報 `MOTION_DIRECTOR_UI_DURATION_OOB` |
| 成品動效紅線 | 含 `infinite`、`top` keyframes、缺 `reduced-motion` | `audit-html.mjs` exit 1 | 回報對應三項錯誤與行號 |
