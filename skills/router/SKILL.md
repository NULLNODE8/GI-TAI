---
name: router
description: router 主系統總入口與雙軌路由：所有需求第一站。先執行「先搜尋、能克隆就克隆」，再依任務規模分流至「4 站快軌（單頁直出）」或「完整六層（多頁系統／積木入庫）」。關鍵詞：GI-TAI、router、總入口、路由、快軌、克隆。
---

# router — 主系統總入口與雙軌路由

## 第一原則：先搜尋、能克隆就克隆

1. **先查現有資產**：先查自家 `skills/exemplar-lab/exemplars/` 白模庫、`spec-truth` / `factor-bank` 與外部開源成熟方案。
2. **能繼承就繼承**：同原型已有 A 級白模 HTML，直接繼承骨架與節奏，不從零猜版面。
3. **查不到才新做**：缺口建立 `taste-verdict` 缺口單交由 `exemplar-lab` 補課，猜測項一律標 `E4`。

## 第二原則：雙軌路由分流（嚴禁小題大作）

| 路由軌道 | 適用任務 | 喚醒站點 | 規則 |
|---|---|---|---|
| **4 站快軌** | 單頁成品、開團頁、專題回憶牆、快速驗證、Muse 產頁 | `router → art-director（讀白模）→ motion-director → qa-review → taste-verdict` | **禁止**喚醒其餘重裝站點；創作期不被 `spec-truth` 阻擋，判 A 後再登記。 |
| **完整六層** | 多頁系統、web-builder 整合、共用積木正式入庫 | 全開六層（planner/intake/exemplar-lab/repo-distill/intent/content-plan/admin-plan/copy-headline/copy-ui/art-director/motion-director/spec-truth/factor-bank/layout-lead/style-lead/pattern-lead/material-lead/dispatch/web-builder/scene-builder/qa-review/preflight/live-proof/taste-verdict/postmortem） | 走完整交接、容量門禁與 `spec-truth` 單一真相登記。 |

## 邊界

- **不做領域實作**：排版交 `art-director`、動效交 `motion-director`、標竿蒸餾交 `exemplar-lab`、獨立驗收交 `qa-review`。
- **元層分離**：技能寫作（`skill-writer`）、開新工具（`skill-creator`）、CLI 化（`cli-builder`）屬側邊元層，平常做頁不觸發。
- **不碰消費端**：專案消費端技能不進本包；遇到時轉回該專案自己的技能，不在本包改動。

## GI-TAI v2 架構正本（2026-12-27 定版）

- 架構說明：`docs/ARCHITECTURE.md`。
- 路徑約定：正文 `skills/<name>/...`、`docs/...` 皆為包內相對路徑；執行指令前先切到包根目錄（或安裝後的專案根目錄）。
- 六層：01 入口（router 雙軌、planner 僅完整軌）→ 02 採集（intake/exemplar-lab/repo-distill）→ 03 決策（art-director/motion-director；完整軌加 intent/content-plan/copy-headline）→ 04 脊椎（spec-truth＋factor-bank 只存母體＋exemplar-lab/exemplars）→ 05 執行（art-director 四管理者/dispatch/web-builder/scene-builder 只讀消費）→ 06 回饋（qa-review/preflight/live-proof 證明層/taste-verdict/postmortem/taste-verdict 缺口雙迴路）。
- 側邊元層 skill-writer/skill-creator/cli-builder：改系統架構才手動開，不佔 01 入口、不進輕量輸出。
- 非預設路由：已歸檔舊站不進本包、不作首選。
- 跨環境降級：有 CLI 跑 `node skills/qa-review/scripts/audit-html.mjs <out.html> --json` 並對齊 spec-truth uid；無 CLI 用 `:root` 語意變數（新提案標 E4）＋ Desktop 1440×900／Mobile 390×844 截圖自檢，不因缺終端機卡死。
- 物理分家：本包 `skills/` 只放六層 26 支；側邊元層與獨立工具技能不進輕量包，需要時另行安裝。
