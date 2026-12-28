---
name: taste-verdict
description: taste-verdict verdict 帳本索引：只做路由——實際記錄判定走 verdict-record、查帳統計走 verdict-stats、fail 待學習走 gap-queue；不確定歸哪支或問帳本整體制度時進本支。關鍵詞：taste-verdict、verdict帳本、帳本索引。不適用：實際記錄 pass/fail 入帳（verdict-record）、統計查詢（verdict-stats）、客觀量測（measure）、交付前自檢（preflight）、待學習結案（gap-queue）。；含已併入的 verdict-record、verdict-stats、gap-queue（references/merged/）
---

> **GI-TAI v2 定位（2026-12-27）**：06 回饋・人判 A/B/fail。架構正本 `docs/ARCHITECTURE.md`；與下文舊敘述衝突時以 v2 定位為準。

## 職責（2026-12-23 定版）

- **層**：taste-verdict 判決
- **職責**：品味判決帳本：過關／不過、A／S 唯一記錄
- **不做**：不做證據等級（歸 spec-truth）、不做選型
- **輸入**：引擎成品
- **輸出**：判決入帳，過關才登記進 spec-truth
- **上下游**：上游：引擎；下游：spec-truth 登記／gap-queue
- 管線：intent 意圖 → art-director 風格選 → spec-truth 骨架 → factor-bank 特效 → 引擎出貨 → taste-verdict 判決。原則：探索自由、出貨綁真值、判 A 才登記。

# taste-verdict verdict 帳本

## 觸發與邊界
帳本整體問題或不知歸哪支時觸發，只路由不執行：記錄判定→verdict-record、查帳統計→verdict-stats、fail 待學習→gap-queue。只記主觀判定，客觀數字走 measure，兩邊以 verdict-stats 對照。

## 工作流
1. `taste-verdict record --target <id> --pass|--fail --reason "一句話" [--type taste|live|device] [--version v]` 入帳（寫入走 verdict-record）。
2. fail 自動排入 gap-queue 待學習佇列，不另行通知才算接線。
3. `taste-verdict list|stats [--json]` 查帳（走 verdict-stats）。

## 完成定義
- [ ] 每筆有 target/verdict/type/reason，fail 已排 gap-queue。
- [ ] 統計實跑可重現，不引用舊數字。

## 紅線
- 判定不代判：使用者沒判不寫 pass，全綠不等於品味過。
- 帳本只 append，不改寫歷史判定。

## 反面例子
- 測試全綠就記 pass——品味未判只能明標待判。
- fail 只口頭說不入帳——回饋迴路斷在這裡。

## 上下游介面
- 上游：作品層判定、device-check 回報、cli-builder 稽核。
- 下游：gap-queue 待學習、preflight 自檢、verdict-stats 對照、art-director 配方生長。
- 總入口：`taste-verdict`；舊名 `verdict`。

## 已併入的子技能（2026-12-27 收成 40 支）

以下原為獨立技能，依「技能不分那麼細、一支一個完整工作單位」併入本支，內容完整保留在 references，觸發本支後依任務讀對應一份，不再單獨觸發：

- verdict-record：`references/merged/verdict-record/SKILL.md`
- verdict-stats：`references/merged/verdict-stats/SKILL.md`
- gap-queue：`references/merged/gap-queue/SKILL.md`
