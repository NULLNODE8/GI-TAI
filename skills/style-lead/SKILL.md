---
name: style-lead
description: 視覺風格與設計 Token 管理者。當 layout-lead 骨架已通過驗收，需要選定色盤、字體配對、間距與圓角語意 token，並確保全站風格一致時使用。關鍵詞：風格管理、色盤、字體配對、語意 token、style-lead。
disable-slash-command: true
---

> **GI-TAI v2 定位（2026-12-27）**：05 執行・art-director 管理者（風格）。架構正本 `docs/ARCHITECTURE.md`；與下文舊敘述衝突時以 v2 定位為準。

# style-lead — 風格與 Token 管理（art-director 第 2 站）

本支是 `art-director` 生產順序第 2 站：在白模型骨架定版後套上語意 token（顏色、字體、間距、圓角）。**風格不改結構**，換風格只換 token、不動積木。

共通交接與驗收通則遵循 `qa-review`。

## 邊界

- **做**：攤開色盤與字體配對候選、綁定 `spec-truth` 語意 token `uid`、執行風格一致性與換色對照驗收。
- **不做**：改動版型骨架（交 `layout-lead`）、圖案裝飾（交 `pattern-lead`）、材質層（交 `material-lead`）、存數值真值（引用 `spec-truth`）。

## 執行步驟

1. **接單確認**：確認 `layout-lead` 骨架已驗收通過，並取得段落權重與氣質標籤（`content-plan` 派工單）。
2. **攤開候選方案**：提供色盤與字體配對候選讓使用者挑，不代為定案。
3. **綁定語意 Token**：所有色票、字級、間距、圓角一律引用 `spec-truth` 語意 token `uid`；查無即擋下，禁止寫死 hex 或散值。
4. **紅線自檢**：排除專案自訂禁用色（在專案設定宣告）；螢光強調色最多一處且面積 `≤5%`；全站字體 `≤2` 家族；首屏無 `<13px`；四處左線禁用。
5. **換色對照驗證**：確認同骨架套上風格前後在成品截圖有清楚差異，交回 `art-director` 驗收通過後，往下交 `pattern-lead`。

## 專屬退件條件

- 成品掃描到未經語意 token 的寫死 hex 或字級。
- 跨頁隨意切換不同風格系統，或套用風格前後在成品看不出差別。
- 觸犯字體家族數、首屏字級下限、專案禁用色或左線禁令。
