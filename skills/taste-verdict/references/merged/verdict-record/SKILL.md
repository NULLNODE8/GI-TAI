---
name: verdict-record
description: 記錄 verdict 到 taste-verdict 帳本：pass/fail、類型、理由，fail 自動排 gap-queue。關鍵詞：記錄verdict、評分入帳、record、pass fail、品味判。不適用：帳本整體路由/制度問題（taste-verdict）、統計查詢（verdict-stats）、待學習結案（gap-queue）、交付自檢（preflight）。
---
母索引：`taste-verdict`（本支由母支逐章拆出，母支只路由不囤細節）。

# verdict-record verdict記錄（寫入帳本）

## 觸發與邊界
記錄 verdict 到 taste-verdict 帳本：pass/fail、類型、理由，fail 自動排 gap-queue。關鍵詞：記錄verdict、評分入帳、record、pass fail、品味判。不適用：帳本整體路由/制度問題（taste-verdict）、統計查詢（verdict-stats）、待學習結案（gap-queue）、交付自檢（preflight）。

## 工作流
1. verdict-record --target <id> --pass|--fail --reason "一句話" [--type taste|live|device] [--version v] --json。
2. 理由寫可行動的一句（哪裡不過），不寫「不好看」空話。
3. fail 自動排入 gap-queue 待學習，確認回傳 queued 欄位。

## 完成定義
- [ ] 帳本新增一筆可查（verdict-stats list），fail 已排 gap-queue pending。
- [ ] 結果 verdict 需要時記 `verdict-record --target verdict-record --pass|--fail --reason "一句話"`；fail 自動排 gap-queue。

## 紅線
- 沒評分不記 pass；口頭 verdict 不入帳等於沒發生。
- target id 與交付 id 一致，verdict-stats 對照才對得上。

## 反面例子
- 只在聊天說不過不入帳——下批重踩同坑。
- 理由寫「感覺不行」——寫具體元素與問題。

## 上下游介面
- 上游：使用者評分、device-check 結果
- 下游：gap-queue 佇列、verdict-stats 統計、preflight 自檢
- 總入口：`verdict-record`；舊名別名見 NAMES.md 與 list。
