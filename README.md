# GI-TAI（輕量版）

![MIT License](https://img.shields.io/badge/license-MIT-1E4335?style=flat-square)

一套給 AI 代理用的網站製作技能系統：先分流再動手、薄護欄防翻車、白模標竿拉上限、定案判 A 才登記真值。單頁走 4 站快軌先做成品，多頁系統才展開完整六層，避免注意力被流程稀釋。

> GI-TAI 輕量版是**獨立 repo** 發佈的技能與流程包（26 支技能＋白模＋範本），不併入脊椎版。與脊椎版 `veri-spine` 是**姊妹專案**：輕量版是技能與流程，脊椎版是定義庫；兩者可獨立使用，接上時以 registry 路徑對接（見下方）。

## 快速開始（新安裝者）

需求：Node.js（跑安裝與驗證腳本；無 CLI 環境也能只讀技能文件使用，見跨環境降級）。

```bash
# 0. 取得本包
git clone https://github.com/NULLNODE8/gi-tai
cd gi-tai

# 1. 先 dry-run 看會複製什麼（預設不寫入）
node install.mjs --target /path/to/your-project

# 2. 確認後真的安裝（把 skills/ 複製到目標，--with-agents 一併放 AGENTS.md 範本）
node install.mjs --target /path/to/your-project --with-agents --apply

# 3. 驗證安裝
node /path/to/your-project/skills/content-plan/scripts/test.mjs   # 或 node --test 同檔
node skills/qa-review/scripts/audit-html.mjs <你的成品.html> --json   # 交付前機械門禁

# 4. 查範例 registry（36 件 grade A 母體，定義形狀與容量門禁示範）
node registry/examples/query.mjs list            # 列母體（可加 layout|mod|fx|formula|node 篩母群）
node registry/examples/query.mjs get node:window # 查單一 uid 的槽位／狀態／容量
node registry/examples/query.mjs check node:window 6  # 超量示範：超 hard 直接擋下（exit 1）
```

不想用腳本也可以手動複製：把本包 `skills/`、`registry/` 與 `AGENTS.md` 放進專案根目錄即可，路徑皆為相對路徑。

## 雙軌怎麼跑

- **4 站快軌（單頁／專題頁／快速驗證）**：`router` 判軌 → `art-director` 讀 `skills/exemplar-lab/exemplars/` 對應原型白模繼承骨架 → `motion-director` 補動效 → `qa-review` 抓真問題 → 使用者 `taste-verdict` 判 A/B/fail。先做成品，門禁只抓真問題。
- **完整六層（多頁系統／共用積木入庫）**：01 入口 `router/planner` → 02 採集 `intake/exemplar-lab/repo-distill` → 03 決策 `intent/content-plan/admin-plan/copy-headline/copy-ui/art-director/motion-director` → 04 脊椎 `spec-truth/factor-bank` → 05 執行 `layout-lead/style-lead/pattern-lead/material-lead/dispatch/web-builder/scene-builder` → 06 回饋 `qa-review/preflight/live-proof/taste-verdict/postmortem`。
- **跨環境降級**：有 CLI 跑 `qa-review` audit 腳本；無 CLI 用 `:root` 語意變數（新提案標 `E4`）＋桌機／手機截圖自檢，不因缺終端卡死。
- **沉澱**：判 A 才覆寫白模並登記 `spec-truth`；判 fail 壓成 1 條可檢查負向邊界。系統不自升 A。

## 目錄

```text
AGENTS.md                 運作手冊範本（放專案根目錄）
install.mjs               安裝腳本（dry-run 預設，--apply 才寫入）
registry/examples/        範例 registry（36 件 grade A 母體定義＋factors.html 成對實作畫布＋query.mjs 查詢 CLI）
docs/ARCHITECTURE.md      六層架構與輕量輸出判準
docs/OLD-NAMES.md         舊名對照（全包唯一保留舊名處，遷移查閱用）
skills/                   26 支技能（每支 SKILL.md 為入口）
  router/ planner/        01 入口
  intake/ exemplar-lab/ repo-distill/   02 採集（exemplar-lab/exemplars/ 為白模槽位，附 6 支中性示範白模）
  intent/ content-plan/ admin-plan/ copy-headline/ copy-ui/ art-director/ motion-director/   03 決策
  spec-truth/ factor-bank/              04 脊椎（契約與母體儲存邏輯，不含全庫定義）
  layout-lead/ style-lead/ pattern-lead/ material-lead/ dispatch/ web-builder/ scene-builder/   05 執行
  qa-review/ preflight/ live-proof/ taste-verdict/ postmortem/   06 回饋
RELEASE-CHECKLIST.md      發佈前檢查與待拍板事項
LICENSE                   MIT 授權全文
```

## 三層分工（輕量化就好）

| 層 | 是什麼 | 輕量版帶什麼 |
|---|---|---|
| 白模型 | 整頁原型骨架（槽位、容量鎖死，先白模型再風格） | 槽位＋6 支中性示範白模 |
| `spec-truth` | 定義合約（uid、槽位、sweet/soft/hard 容量、證據等級、門禁） | 契約＋36 件 A 級母體範例 registry |
| `factor-bank` | 實作母體庫（只存母體，variant 由參數現場生成） | 契約＋六條儲存邏輯＋36 件母體的最小成對實作（`registry/examples/factors.html`，播得出來） |

實作本體不整包附：全庫因子實作與全庫定義在姊妹專案（見下），其餘實作照 `factor-bank` 六條儲存邏輯自建——三處真相同步、validate/test、candidate 分層、登記前查重、證據分級、uid 引用。

## 與脊椎版 veri-spine 的關係（姊妹專案）

| | 輕量版 GI-TAI（本 repo） | 脊椎版 veri-spine（姊妹專案） |
|---|---|---|
| 技能 | 六層 26 支（含雙軌路由、跨環境降級） | 另含側邊元層與專案消費端 |
| 真值 registry | `spec-truth` 契約＋小型範例 registry（`registry/examples/`，36 件 A 級母體） | 全庫定義（母體＋變體、容量、證據等級） |
| 白模 | 槽位＋6 支中性示範白模 | 全部原型與歷史版本 |
| 零件庫 | `factor-bank` 契約＋六條儲存邏輯＋36 件範例實作 | 全庫因子實作與展示檔 |
| 色盤／偏好 | 不寫死；禁用色以 `GI_TAI_FORBIDDEN_COLOR` 自行宣告 | 個人判決與寫死偏好 |

**輕量版不附全庫是刻意設計**：本包只帶定義層契約＋36 件範例母體（定義與最小實作成對），讓你先看懂定義形狀、容量門禁怎麼擋、實作怎麼播；全庫定義（1,733 件登記、母體＋變體）與全庫因子實作在姊妹專案 veri-spine：https://github.com/NULLNODE8/veri-spine 。需要全庫時兩 repo 並排 clone，用 `GI_TAI_REGISTRY_DIR=/path/to/registry node skills/content-plan/scripts/content-plan-check.mjs <散文.md>` 接上即可，不需併入。

## 授權

MIT License，Copyright (c) 2026 NULLNODE8。全文見 [LICENSE](LICENSE)。
