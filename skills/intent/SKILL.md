---
name: intent
description: 頁面意圖與任務動詞的前置定版技能。當完成 intake 收件整理後、進入 content-plan 內容規劃前，需要明確定義這頁要讓使用者先看見什麼、主任務動詞與數據形狀時使用。關鍵詞：意圖定版、任務動詞、Intent、數據形狀、intent。
---

> **GI-TAI v2 定位（2026-12-27）**：03 決策・僅完整軌。架構正本 `docs/ARCHITECTURE.md`；與下文舊敘述衝突時以 v2 定位為準。

# intent — 意圖前置定版

intent 是前置定版站，不在脊椎中段：在 `intake` 整理完成後定出 `Intent` 一行與 `taskVerb`，交給 `content-plan` 後即退場。先定「要人先看見什麼」，再查 domain 對照表，不被 64 domain 清單固化。

## 邊界

- **輸入**：`intake` 六欄整理單。
- **輸出**：`intent` 一行、`primaryAction`、`taskVerb`、`shape` 與 `impact` 四欄。
- **不做**：段落總盤（交 `content-plan`）、段落權重（交 `content-plan`）、配色材質與骨架實作（交 `art-director` / `web-builder`）。

## 必填輸出欄位

| 欄位 | 規格 |
|---|---|
| `intent` + `primaryAction` | 一句話寫明頁面核心目的與首要行動，寫進企劃欄位不口頭傳 |
| `taskVerb` | 五選一（一頁一主動詞，次動詞最多一個）：**看**（氛圍作品，圖像峰值優先）／**比**（變化方案，成對對照）／**選**（清單挑一，可掃讀）／**買**（價格規格，事實優先）／**約**（場次時段，名額時間優先） |
| `shape` | 五類：`rising` / `falling` / `peak` / `wave` / `spread` |
| `impact` | `content-plan`、`art-director`、`motion-director` 三欄各自寫明 `direction` + `reason`，缺理由門禁擋下 |

- 含地點／場域題型（place）須先確立首圖，再定動詞選型。
- 表現形式與任務動詞衝突時（例：要「比」變化卻只放單一峰值數字），須改形式或明寫理由。

## 執行步驟

1. **查表對照**：執行 `intent list` 與 `decide <domain> --intent "<意圖>" --json`；查無匹配時明說缺口並進 `taste-verdict 缺口佇列`，禁止硬湊清單內既有項。
2. **補齊意圖合約**：確認目的、觸發、表現法、骨架、模板五欄齊備，缺欄進 `taste-verdict 缺口佇列`。
3. **寫定輸出與門禁驗證**：完成 `taskVerb`、`shape` 與 `impact` 四欄，執行 `intent check <domain> --plan/--accent/--peaks` 確認 `exit 0`。
4. **交接與退場**：將定版 `Intent` 交給 `content-plan`；未交定版 `Intent` 就開始規劃內容視為跳站，`preflight` 擋下。

## 外部依賴與發包位置

- CLI：`intent list|decide|show|check`（64 domain）。
- 判決記 `verdict-record --target intent`，fail 排 `taste-verdict 缺口佇列`；歸納值未經真作品校準標 `B`。
- 已併入之五群子規範發包正本：`docs/examples/{sulaf,sheli,aladf,alath,eps}/SKILL.md`（由執行者按需讀取）。
