---
name: preflight
description: 交付前歷史失敗自檢與版面重複偵測守門技能。當成品完成組裝、準備交給使用者判品味前，需要對照 taste-verdict 歷史失敗清單逐項排查並執行 lineup 版面重複比對時使用。關鍵詞：交付前自檢、歷史失敗、lineup 重複偵測、preflight。
disable-slash-command: true
---

> **GI-TAI v2 定位（2026-12-27）**：06 回饋・機械自檢。架構正本 `docs/ARCHITECTURE.md`；與下文舊敘述衝突時以 v2 定位為準。

# preflight — 交付前守門自檢

短碼 `preflight`，總入口 `preflight`。只負責在交付給使用者判品味前對照歷史失敗與版面重複進行自查，不代替使用者判品味。

共通對成品核對數字與補件原則遵循 `qa-review`。

## 執行步驟

1. **取歷史失敗清單**：實跑 `preflight [--json]` 取得 `taste-verdict` 歷史失敗項，不憑記憶；帳本無紀錄時誠實明說。
2. **逐項對照成品**：直接數成品實際結構與功能（不採信文字回報）；命中項先修，無法修的明標理由。
3. **跑 `lineup` 版面重複偵測**：本次有 `≥2` 頁可比或有既有 `--save` 基準時必跑：
   ```bash
   preflight lineup a.html b.html --json
   # 或對照既有批次基準
   preflight lineup --against report.json new.html --json
   ```
   - 單頁且無基準時明標「`lineup` 跳過（無可比對象）」，不得假裝跑過。
   - `lineup` `exit 1` 代表需人工檢視而非硬擋：可選擇改版面、附同品牌故意相似之 waiver 理由，或明標交使用者判。
4. **交付附自檢報告**：交付訊息必附「查了幾項、命中幾項、處理方式、`lineup` 結果或跳過理由、未實測項目」。

## 紅線

- 自檢全過不等於品味通過，仍須由使用者裁決。
- 禁止只跑自檢卻不在交付訊息附上結果。
- 上游：`taste-verdict` 歷史失敗；下游：作品交付與 `qa-review` 出貨判定。
