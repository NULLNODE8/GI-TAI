---
name: gap-queue
description: gap-queue 待學習佇列：taste-verdict 判 fail 自動排入，學習完成結案。關鍵詞：待學習、佇列、gap-queue、結案。不適用：寫入判定（verdict-record）、學習執行（exemplar-lab 三段）、統計（verdict-stats）。
---

# gap-queue 待學習佇列

## 觸發與邊界
查待學習清單、學習批次開工取件、學完結案時觸發。只管佇列狀態，學習本身走 evidence/measure/build-exemplar。

## 工作流
1. `gap-queue list [--json]` 看 pending。
2. 開工先取最舊 pending，學完附實體證據才結案。
3. `gap-queue done --target <id>` 結案，結案數回報。

## 完成定義
- [ ] pending 逐件有 target/reason/type，結案有學習實體對應。
- [ ] 不以「看過了」結案，須有判斷或實體產出。

## 紅線
- fail 必入佇列，不口頭帶過。
- 結案不刪紀錄，status 轉 done 保留歷史。

## 反面例子
- 判不過只修表面不排學習——同錯再犯。
- 批次學完沒結案——佇列數字失真。

## 上下游介面
- 上游：taste-verdict/verdict-record fail 自動排入。
- 下游：exemplar-lab 學習三段、skill-creator 規則修訂。
- 總入口：`gap-queue`。
