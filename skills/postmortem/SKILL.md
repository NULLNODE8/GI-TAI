---
name: postmortem
description: postmortem 雙軌沉澱總帳（管線尾端）：承接 taste-verdict 人判結果，判 A 則觸發 exemplar-lab 脫殼覆寫 exemplars/ 並登記 spec-truth；判 fail 則壓成 1 條可檢查負向邊界進 ledger，並將能力缺口經 taste-verdict 缺口佇列 回流 02 exemplar-lab 補課。關鍵詞：postmortem、沉澱、雙軌、taste-verdict 缺口佇列、負向邊界。
---

# postmortem — 雙軌沉澱總帳

原則：**只做有用沉澱，禁止寫長篇檢討報告；系統不代判品味，一律以使用者 `taste-verdict` 判決為準。**

## 雙軌沉澱流程

1. **收到 `taste-verdict = A`（贏過舊版）**：
   - 觸發 `exemplar-lab` 將成品脫殼（清專案品牌、專有文案與寫死色碼，保留結構與 `:root` 語意變數），覆寫升級對應原型的 `skills/exemplar-lab/exemplars/<原型>.html`（同原型上限 1–2 支，汰弱留強）。
   - 將定案的新 token、容量（`sweet/soft/hard`）與元件規格登記進 `spec-truth`（未接線不算結案）。
2. **收到 `taste-verdict = fail`（翻車）**：
   - 壓縮成 **1 條可檢查負向邊界**（格式：`禁止 [具體寫法] → 改用 [具體寫法]`）寫入 `docs/examples/art-director-ledger` 或 `docs/examples/motion-director-ledger`，勾回 01/03 避雷。
   - 若屬原型或動效能力缺口，建立 1 筆缺口單進 `taste-verdict` 缺口佇列，**直接回流 `02 exemplar-lab / repo-distill` 補課**。

## 紅線

- 猜測標 `E4` 不洗白成 `E3`；使用者未判即標 `待判決`，不可因檢查全綠自行升 A。
- 好選擇直接以白模 HTML 覆寫升級，不寫成抽象散文心得。
