---
name: verdict-stats
description: 查詢 taste-verdict 帳本統計：總數、pass/fail、依類型分佈與記錄清單。關鍵詞：verdict統計、帳本查詢、stats、通過率。不適用寫入記錄（verdict-record）、客觀量測統計（verdict-stats）。
---
母索引：`taste-verdict`（本支由母支逐章拆出，母支只路由不囤細節）。

# verdict-stats verdict統計查詢（list/stats）

## 觸發與邊界
查詢 taste-verdict 帳本統計：總數、pass/fail、依類型分佈與記錄清單。關鍵詞：verdict統計、帳本查詢、stats、通過率。不適用寫入記錄（verdict-record）、客觀量測統計（verdict-stats）。

## 工作流
1. verdict-stats（預設 stats）或 verdict-stats list --json 看全部記錄。
2. 統計解讀分 type（taste/live/device），不混算通過率掩蓋某類全敗。
3. 趨勢惡化（近期 fail 集中）主動指出，交 gap-queue/preflight。

## 完成定義
- [ ] stats 數字可由帳本重算，total=pass+fail、byType 合計一致。
- [ ] 結果 verdict 需要時記 `verdict-record --target verdict-stats --pass|--fail --reason "一句話"`；fail 自動排 gap-queue。

## 紅線
- 只讀不改帳本；修正記錄走 verdict-record 新增一筆不竄改歷史。
- 小樣本不宣稱趨勢，筆數明示。

## 反面例子
- 挑時間窗美化通過率——全帳本數字先給。
- stats 好看宣稱品味過關——品味眼在使用者。

## 上下游介面
- 上游：verdict-record 帳本
- 下游：verdict-stats 對照、preflight 自檢、gap-queue 派工
- 總入口：`verdict-stats`；舊名別名見 NAMES.md 與 list。
