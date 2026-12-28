# 舊名對照（全包唯一保留舊名處）

> 本檔只供遷移查閱；技能正文一律用語意名。

> 設計原則：將原本無語意的星宿代號全面改為模型與人類一眼即懂的 `kebab-case` 職責名，免去查閱 `NAMES.md` 的上下文開銷，同時在各支 `SKILL.md` 的 `description` 保留舊星名作為別名，確保無痛遷移。
> 實體更名共 **29 支**（六層主幹 26 支＋側邊元層 3 支）；另有 **2 項未硬造**（`mirah` 為獨立檢視器專案、`shaul` 已併入 `taste-verdict`），詳見第 2 節。

## 1. 六層主幹（26 支）與側邊元層（3 支）更名總表

| 層級 | 放置目錄 | 舊星名 | 新技能名 | 快軌 | 一句職責 |
|---|---|---|---|---|---|
| 01 入口 | `skills/` | `polar` | `router` | 是 | 總入口：先搜能克隆就克隆，判 4 站快軌或完整六層 |
| 01 入口 | `skills/` | `orbit` | `planner` | — | 完整軌專用：多頁系統的階段路線與里程碑拆解 |
| 02 採集 | `skills/` | `zeta` | `intake` | — | 整理原始輸入、缺料補假數據（標 `E4`） |
| 02 採集 | `skills/` | `orion` | `exemplar-lab` | — | 標竿提煉：將 1–2 件頂尖參考蒸餾成白模 HTML（`exemplars/`） |
| 02 採集 | `skills/` | `dust` | `repo-distill` | — | GitHub 開源蒸餾：克隆機制與授權登記 |
| 03 決策 | `skills/` | `chart` | `intent` | — | 定頁面上位目標（Intent），下游不可偷改 |
| 03 決策 | `skills/` | `sigma` | `content-plan` | — | 分配頁面內容架構（散文先行，對齊 Intent） |
| 03 決策 | `skills/` | `sigma-admin` | `admin-plan` | — | 分配後台與前後端資料同步規格 |
| 03 決策 | `skills/` | `vega` | `art-director` | 是 | 20 行極薄版：守 4 底線＋讀對應原型白模繼承品味 |
| 03 決策 | `skills/` | `theta` | `motion-director` | 是 | 動效物理與微互動（Expo-Out、只動 `transform`/`opacity`） |
| 03 決策 | `skills/` | `mira` | `copy-headline` | — | 首屏主張句與 sentence 型嵌入式範例句（已清 `zuben`） |
| 03 決策 | `skills/` | `mira-ui` | `copy-ui` | — | 按鈕、標籤與狀態提示微文案 |
| 04 脊椎 | `skills/` | `veri` | `spec-truth` | — | 定義真值倉管：判 A 後登記 `uid`、槽位、容量與 `E1–E4` |
| 04 脊椎 | `skills/` | `nebul` | `factor-bank` | — | 母體因子庫：只存獨立母體＋六條儲存邏輯（變體現場生成） |
| 05 執行 | `skills/` | `vega-recipe` | `layout-lead` | — | 完整軌專用：版型管理者 |
| 05 執行 | `skills/` | `vega-style` | `style-lead` | — | 完整軌專用：風格與語意色盤管理者 |
| 05 執行 | `skills/` | `vega-pattern` | `pattern-lead` | — | 完整軌專用：圖案與裝飾節奏管理者 |
| 05 執行 | `skills/` | `vega-intake` | `material-lead` | — | 完整軌專用：材質與素材對接管理者 |
| 05 執行 | `skills/` | `ordo` | `dispatch` | — | 外包派工協調（欄位齊全才發包） |
| 05 執行 | `skills/` | `m31` | `web-builder` | — | 網站渲染消費端（只讀脊椎、不自帶登記） |
| 05 執行 | `skills/` | `nox` | `scene-builder` | — | 場景渲染消費端（只讀脊椎） |
| 06 回饋 | `skills/` | `foreman` | `qa-review` | 是 | 獨立驗收：直接對成品與雙端截圖抓真問題 |
| 06 回饋 | `skills/` | `acrab` | `preflight` | — | 交付前機械自檢（CLI 跑腳本，無 CLI 自動降級） |
| 06 回饋 | `skills/` | `easel` | `live-proof` | — | 可操作渲染畫布：動效與互動播得出才算完成（移至 06） |
| 06 回饋 | `skills/` | `antar` | `taste-verdict` | 是 | 人判介面（已併入 `shaul`）：承接 A / B / fail 判決與缺口回流 `02 exemplar-lab` |
| 06 回饋 | `skills/` | `lesat` | `postmortem` | — | 雙軌沉澱總帳：判 A 升級白模與真值，判 fail 記 1 條禁令 |
| 側邊元層 | `（側邊元層，不進輕量包）` | `quill` | `skill-writer` | — | 技能撰寫與邊界審查規範（改架構才開） |
| 側邊元層 | `（側邊元層，不進輕量包）` | `nova` | `skill-creator` | — | 新技能／新工具出生與拆分（改架構才開） |
| 側邊元層 | `（側邊元層，不進輕量包）` | `shell` | `cli-builder` | — | CLI 化與腳本封裝規範（改架構才開） |

## 2. 未硬造（2 項）、不更名與物理移出清單

- **2 項未硬造**：
  - `mirah`：獨立特效檢視器專案，非技能，不建 `fx-viewer`。
  - `shaul`：已實體併入 `taste-verdict`（原 `antar/references/merged/shaul/`），不另建 `gap-queue`。
- **凍結不動（專案消費端）**：專案消費端家族維持原名與原路徑，不併、不改、不進 GI-TAI 輕量輸出。
- **獨立工具技能（`（獨立工具，不進輕量包）`，不混設計六層）**：`google-apps-script`、`google_flow_video_generation`、`team-memory-archive`。
- **物理移至 `（已歸檔，不進輕量包）`**：`zuben`（已清斷線）、`algol`、`argo`、`comet`、`deneb`、`forge`、`scope`、`vault`、5 支 `agent-*` 與重複 `vega1`。

## 3. 新名版雙軌路由速查

- **4 站快軌（單頁／開團／專題直出）**：
  `router` → `art-director`（讀 `exemplar-lab/exemplars/<原型>.html`）→ `motion-director` → `qa-review` → `taste-verdict`
- **完整六層（多頁系統／積木入庫）**：
  `router` → `planner` → `intake` / `exemplar-lab` / `repo-distill` → `intent` → `content-plan` → `copy-headline` → `art-director` / `motion-director` → `spec-truth` / `factor-bank` → `dispatch` / `web-builder` → `qa-review` / `preflight` / `live-proof` → `taste-verdict`（含缺口回流）→ `postmortem`

## 4. 無痛遷移規則

1. **保留舊名別名**：每支新版 `SKILL.md` 的 YAML `description` 末尾加上 `（舊名：<原星名>）`，確保口頭喊舊名或舊文件引用仍能命中。
2. **同步更新路徑**：將 `art-director` 內引用白模的路徑統一改為 `skills/exemplar-lab/exemplars/<原型>.html`（或 `.agents/skills/exemplar-lab/exemplars/<原型>.html`）；`qa-review` 腳本路徑更新為 `skills/qa-review/scripts/audit-html.mjs`。
