# GI-TAI v2 架構說明（輕量包版）

> 核心原則：**先分流再動手、薄護欄防翻車、白模標竿拉上限、定案判 A 才進 `spec-truth`。**
> 舊名對照見 `docs/OLD-NAMES.md`。

## 1. 六層 + 側邊元層

1. **01 入口（路由分流）**：
   - `router`：總入口、雙軌分流＋先搜尋能克隆就克隆。
   - `planner`：僅完整軌使用，多頁系統階段拆解。
2. **02 採集（標竿蒸餾）**：
   - `intake`：整理原始輸入、缺料補假數據（標 `E4`）。
   - `exemplar-lab`：每原型 1–2 支 A 級白模 HTML（`exemplars/`）。
   - `repo-distill`：GitHub 開源機制蒸餾與授權登記。
3. **03 決策（藝術與動效）**：
   - `art-director`：20 行極薄底線＋讀對應原型白模繼承品味。
   - `motion-director`：動效導演（Expo-Out、只動 `transform` / `opacity`）。
   - 完整軌加開：`intent`、`content-plan`、`admin-plan`、`copy-headline`、`copy-ui`。
4. **04 脊椎（真值與標竿槽位）**：
   - `spec-truth`：判 A 後登記定義、`uid`、槽位與 `sweet/soft/hard` 容量。
   - `factor-bank`：母體因子庫＋六條儲存邏輯（變體由參數現場生成）；單體零件展示在 `docs/examples/exemplars-parts`。
   - `exemplars/` 槽位：`skills/exemplar-lab/exemplars/<原型>.html`。
5. **05 執行（完整軌外包與渲染）**：
   - 四管理者（僅完整軌）：`layout-lead`（`layout-lead`）、`style-lead`（`style-lead`）、`pattern-lead`（`pattern-lead`）、`material-lead`（`material-lead`）。
   - `dispatch`：外包派工協調。
   - 消費端：`web-builder`、`scene-builder`——只讀引用脊椎，不自帶登記。
   - *註：`fx-viewer` 為獨立特效檢視器專案，非技能，不列於 `skills/`。*
6. **06 回饋勾（驗收、證明與雙迴路沉澱）**：
   - `qa-review`：獨立驗收守門員。
   - `preflight`：交付前機械自檢（有 CLI 跑腳本，無 CLI 自動降級）。
   - `live-proof`：可操作渲染畫布（移至 06 證明層）。
   - `taste-verdict`（原 `taste-verdict`，已併入 `gap-queue` 缺口佇列）：承接使用者 A / B / fail 人判，並將能力缺口直接回流 `02 exemplar-lab` 補課。
   - `postmortem`：雙軌沉澱總帳，判 fail 壓成 1 條可檢查負向邊界勾回 `01 router` / `03 art-director`。
7. **側邊元層與獨立工具（移出 01 入口）**：`tool-skills/` 放 `google-apps-script`、`google_flow_video_generation`、`team-memory-archive`，不混設計六層；`meta-skills/` 放：
   - `skill-writer`、`skill-creator`、`cli-builder`——改系統架構、開新工具或 CLI 化時才手動啟用，不進 GI-TAI 輕量輸出。

## 2. 雙軌路由（進站先由 `router` 判定）

- **4 站快軌（單頁成品／快速驗證／開團頁／專題頁）**：
  僅喚醒 `router → art-director（讀 exemplars/ 白模）→ motion-director → qa-review`（＋人判 `taste-verdict`），**禁止**展開多頁重裝站點，避免注意力稀釋。
- **完整六層（多頁系統／共用積木入庫／`web-builder` 整合）**：
  才展開 `planner / intake / intent / content-plan / copy-headline / dispatch / spec-truth / factor-bank / postmortem`。

## 3. 跨環境降級協定（Antigravity + Meta Muse 雙棲）

- **有本地 CLI 環境**：交付前執行 `node skills/qa-review/scripts/audit-html.mjs <out.html> --json` 並對齊 `spec-truth` `uid`。
- **無 CLI 環境（如 Meta Muse）**：集中使用 `:root` 語意變數（新提案誠實標 `E4`），以 Desktop (`1440×900`) 與 Mobile (`390×844`) 截圖完成自檢，**不得因缺少終端機而卡死或退回預設模板**。

## 4. GI-TAI 輕量輸出判準

- **輸出**：六層精簡技能（26 支，含雙軌路由與跨環境降級）、`spec-truth` 契約、`factor-bank` 母體與六條儲存邏輯、`skills/exemplar-lab/exemplars/` 槽位與至少 1 支中性示範白模。
- **不輸出**：舊包、專案本體與專案消費端技能、全庫變體平鋪、個人寫死色盤、側邊元層（`skill-writer` / `skill-creator` / `cli-builder`），以及已歸檔舊站。

## 5. 核心技能與標竿位置

- 路由總入口：`skills/router/SKILL.md`
- 視覺藝術總監（20 行極薄版）：`skills/art-director/SKILL.md`
- 動效導演：`skills/motion-director/SKILL.md`
- 標竿學習與白模庫：`skills/exemplar-lab/SKILL.md` 與 `skills/exemplar-lab/exemplars/`
- 定義真值倉管：`skills/spec-truth/SKILL.md`
- 母體因子庫：`skills/factor-bank/SKILL.md`
- 獨立驗收與判決沉澱：`skills/qa-review/SKILL.md`、`skills/taste-verdict/SKILL.md`、`skills/postmortem/SKILL.md`
- 舊名對照：`docs/OLD-NAMES.md`
