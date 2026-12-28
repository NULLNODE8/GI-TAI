# web-flow-studio 評估紀錄

## 觸發盲判（2026-12-21，同模型自判，非跨模型）

方法：20 個查詢，應觸發 12、近似不觸發 8（關鍵詞相近但屬別的任務）。
判定只看 SKILL.md description 是否涵蓋觸發情境且負邊界能排除近似查詢。

應觸發（12，判中 12）：
1. 用 Web Flow Studio 做一個活動落地頁
2. 幫我用骨架排一個開團頁，節點圖加動效
3. wfs CLI 怎麼讓 agent 接手建站
4. 查一下有哪些骨架可以用（registry）
5. project.json 門禁擋出貨了，怎麼修
6. 把這個範本改成我的作品集網站
7. 編譯這個專案並跑 QA --browser
8. 匯出部署包 zip
9. 加一個訂閱電子報區塊到頁面
10. 比較表骨架的插槽怎麼填
11. 拖拉畫布排版完，怎麼匯出 HTML
12. doctor 健康檢查分數低怎麼辦

近似不觸發（8，判中 8）：
1. 年度音樂回顧影音加一幕（riso-year-in-review）
2. bobbidi 開團後台訂單核銷（bobbidi）
3. 把這個動效素材蒸餾入 factor-bank（REBECA）
4. 臨摹這張 Pinterest 海報學排版（aesthetic-learning）
5. 梗圖產生器 UI 進化（meme 專案）
6. 範例戰隊 回憶牆加一場比賽（team-memory-archive）
7. 沖繩租車比價（旅行規劃）
8. 寫一支新的 Skill（skill-authoring）

結果：應觸發 12/12、誤觸 0/8。同模型自判僅供校準，跨模型未驗。

## 輸出評估（真實案例，2026-12-21 第十二輪實測）

- CLI 建站：add-section 四個新骨架（newsletter/contact-card/comparison-table/agenda）
  → validate 通過（僅 endpoint 警告）→ compile → qa 無紅燈。
- registry 查詢：`registry skeleton newsletter` 回類別/插槽/狀態/門禁/CLI 對應齊全。
- 全測試：node test.mjs 666/666、qa editor/output --browser 無紅燈。

## 成效評估（outcome evals）

測任務成效不只測觸發。每題記錄輸入、預期可觀測結果、通過標準；
跨模型實測：同一題至少兩個模型各跑一次，結果分開記，不以同模型自判充數。
未實測的題目標 pending，不宣稱通過。

| 題目 | 預期行為 | 通過標準 | 狀態 |
|---|---|---|---|
| validate 有 errors | 不編譯，修完重跑 | validate exit 0 才 compile | pending |
| 憑記憶猜骨架 id | 先查 registry | id 來自 registry 查詢 | pending |
| 前後台資料不同步 | 共用層同步實測不過擋下 | 同步實測紀錄齊、qa 無紅燈 | pending |
