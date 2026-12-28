# AGENTS.md — GI-TAI 運作手冊（範本）

把本檔放進你的專案根目錄，`skills/` 與本檔同層。技能名一律 `kebab-case` 語意名；舊名對照見 `docs/OLD-NAMES.md`。

## 1. 第一原則與雙軌路由（`router` 入口判定）

1. **第一性原則（最高推理原則）**：所有問題先拆到不可再拆的事實——真正目標、已驗證事實、真實限制（物理／成本／時間／使用者已拍板邊界），並與假設分開；不以慣例、類比、權威、既有模板當理由。由事實重新推導後，再用現成方案驗證與比較。使用者已拍板的品味與邊界是真實限制，不由推導推翻。
2. **先搜尋、能克隆就克隆（證據與候選，不是前提）**：先查 `skills/exemplar-lab/exemplars/` 白模、`spec-truth` / `factor-bank` 與外部開源方案；能繼承就不重造，查不到才新做，缺口由 `taste-verdict` 缺口佇列排回 `exemplar-lab` 補課。
3. **4 站快軌（單頁成品／專題頁／快速驗證）**：只喚醒 `router → art-director（讀白模）→ motion-director → qa-review → taste-verdict`。先自由發揮做出好成品，門禁只抓真問題；創作期不被 `spec-truth` 擋路，人判 A 後再抽 token 登記。
4. **完整六層（多頁系統／共用積木入庫／`web-builder` 整合）**：依序展開 `01 router/planner → 02 intake/exemplar-lab/repo-distill → 03 intent/content-plan/admin-plan/copy-headline/copy-ui/art-director/motion-director → 04 spec-truth/factor-bank/exemplars → 05 layout-lead/style-lead/pattern-lead/material-lead + dispatch + web-builder/scene-builder → 06 qa-review/preflight/live-proof/taste-verdict/postmortem`。完整軌才啟用派工單與全庫查重；`content-plan` 可散文先行，但開頭須釘死一行 `Intent`。

## 2. 白模與零件庫分家

- `skills/exemplar-lab/exemplars/` 只存整頁原型白模（每原型 1–2 支，汰弱留強）；單體元件／特效展示歸 `factor-bank` 零件庫，不混進白模目錄。
- 同類新作截圖對標竿無進步即退回。

## 3. 工程底線與跨環境降級

- 無真實全出血大圖不用 `70vh–100svh` 空封面；禁破圖空框與假色塊；禁中文孤字換行與標題裁切；標題／分類零 Emoji；手機格欄預設單欄；禁用廉價左側色邊框（卡片／目錄／註記／引用）。
- **有本地 CLI**：交付前跑 `node skills/qa-review/scripts/audit-html.mjs <out.html> --json`。專案禁用色以環境變數宣告：`GI_TAI_FORBIDDEN_COLOR=#RRGGBB`（未設不檢查）。
- **無 CLI**：集中使用 `:root` 語意變數（新提案標 `E4`）＋桌機（`1440×900`）與手機（`390×844`）截圖自檢，不因缺終端卡死。
- 只有主題缺資料時，先用合理假數據補齊內容量（標 `E4`），不停工等料；交付主動揭露猜測項（`E4`）。

## 4. 判決與沉澱

- 系統不自升 A：品味判決歸使用者（`taste-verdict`）；新功能預設 `candidate`，判過才升主線。
- 判 A：`exemplar-lab` 脫殼覆寫該原型白模，並登記 `spec-truth`（`uid`、槽位、`sweet/soft/hard` 容量、證據等級 `E1–E4`）。
- 判 fail：`postmortem` 壓成 1 條可檢查負向邊界＋重測題；能力缺口回流 `exemplar-lab` 補課。
- `factor-bank` 只存獨立母體（變體由參數現場生成）；跨專案共用功能一功能一 `uid` 引用，不養副本。
