# GI-TAI（義體）— 輕量版

**讓 AI 組裝，不要讓 AI 猜。**

![skills](https://img.shields.io/badge/skills-26-1E4335?style=flat-square) ![exemplars](https://img.shields.io/badge/exemplars-6-1E4335?style=flat-square) ![sample registry](https://img.shields.io/badge/sample%20registry-36-1E4335?style=flat-square) ![MIT License](https://img.shields.io/badge/license-MIT-1E4335?style=flat-square)

26 支技能、六層架構、雙軌路由、6 支白模、36 件範例 registry 母體——這是 GI-TAI 的輕量輸出版：把流程與契約裝進你自己的 AI 代理，先分流再動手、薄護欄防翻車、白模標竿拉上限、定案判 A 才登記真值。單頁走 4 站快軌先做成品，多頁系統才展開完整六層，避免注意力被流程稀釋。

> **先白模型，再風格。** 結構由積木決定，長相由 token 決定。白模型守住下限——齊全、對齊、不溢出；風格與品味決定上限。

它不取代模型的大腦。它給模型一副義體——骨架、關節與接口——讓模型的力氣落在組裝與判斷上，而不是每一次都從零發明結構。

核心主張只有一句：**使用這些模型最大的方向之一，是可持續地增加掌控。** 模型一代比一代強，但強不等於可控——不可控的強，每次交付都是一次擲骰。可持續的掌控不是靠更長的 prompt，也不是靠綁死某一家模型，而是靠累積：每一次判決、每一個定義、每一條邊界都登記下來，讓下一次的掌控面比這一次大一點。GI-TAI 就是朝這個方向發展的系統。

這個系統不是一夜寫出來的 prompt。自 **2026 年 3 月**起，它在真實專案裡一邊用、一邊長：每一次翻車、每一次人判、每一個查不到的缺口，都被回收成定義、母體、守門或負向邊界，登記回脊椎。輕量版帶的是這套系統的**技能與流程**（26 支技能＋定義層契約＋36 件範例母體）；完整定義庫在姊妹專案 [veri-spine](https://github.com/NULLNODE8/veri-spine)（1,733 件登記定義、216 個命名母體），兩者可獨立使用，接上時以 registry 路徑對接（見下方）。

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

## 為什麼要建構這個系統

模型已經夠強了。真正的問題不是它不會做，而是它**每次都重新猜一次**：

- 元件現場發明：間距用猜、狀態用猜、能裝多少內容用猜，猜錯就溢出、裁切、破版。
- 已有的東西找不到：上次做過、判過、修過的，這次換個名字又做一遍，庫裡越堆越多重複。
- 品味不累積：人判過「這個好、那個不要」，下一個 session 又回到平庸預設，人變成 QA，一件一件抓。
- 規則越寫越長卻調不到：prompt 裡塞滿規範，模型讀了也未必用得上；寫進文件、沒接上執行，等於不存在。
- 猜測藏在成品裡：交付看起來完整，但哪裡有依據、哪裡是猜的，沒有人說得清，只能等翻車才發現。

所以 GI-TAI 的出發點很簡單：**把決策從「現場猜」搬到「事前定好、事後可查」。**

結構先定（白模型）、定義先登記（脊椎）、現成的先查（能克隆就克隆）、真的不知道的就標明是猜（證據等級），人判過的就沉澱成下一次的預設。模型負責組裝與判斷，系統負責讓它不必猜、也不能假裝沒猜。

## 猜測率，怎麼降下來

先定義：**猜測率 = 一次交付裡，沒有依據的決策佔多少。** 沒有查到積木、沒有量測、沒有先例、沒有人判過，卻直接寫進成品的，就是一次猜測。猜測本身不可恥——新題目本來就有未知。問題是猜測如果不可見、不可計、不回收，同一個地方會一直猜下去。

| 猜的來源 | 怎麼處理 | 下一次 |
| --- | --- | --- |
| 結構與容量 | 白模型先宣告槽位、狀態與容量（sweet / soft / hard 三段，含手機容量），超量擋下 | 直接組裝，不再試錯 |
| 名字與重複 | 積木用 `uid` 登記，引用一律查 `uid`；查不到是看得見的缺口，不是現場發明的邀請；登記前全庫查重 | 查得到就不重造 |
| 風格與品味 | 每種頁面原型留 1–2 支判過 A 的白模標竿，新作繼承標竿再套 token；系統不自升 A，品味判決歸人 | 預設就是判過的，不回到平庸 |
| 動效與公式 | 公式是可引用的定義（`formula:`），一處修正、所有引用處同步 | 不再各寫一份、各錯一次 |
| 真的沒先例 | 先搜尋現成方案，能克隆就克隆再蒸餾成參數；仍缺的標 `E4`（推測）逐項揭露，進 candidate 不進預設，缺口排回採集補課 | 缺口被記錄，補完就變依據 |

再加上回饋迴路：判 A 的升級成白模與預設；判 fail 的不記散文心得，只壓成**一條可檢查的負向邊界**加一題重測——記「好選擇」會固化，記「哪裡不能再犯」才會進步。

所以猜測率不是靠模型變聰明降下來的，是靠**每一次交付都把猜過的地方變成登記過的依據**。第一次做某類頁面猜很多，合理；第十次還猜一樣多，才是系統失職。猜測率門檻只作提示不擋出貨，但無論高低，**有猜必逐項揭露**。

### 實測（完整系統口徑）

以下數字是完整系統（含脊椎全庫）在真實專案裡的實測，不是輕量包的內含物——輕量版給你的是同一套流程與契約，讓你用自己的 registry 長出自己的帳。

同三題（商品卡、影片播放器、報名表單）逐項列 50 個決策項、標來源重測：手寫不用庫 **92%** → 查庫組裝 **32%** → 模板 token 綁脊椎 **18%** → 補守門線＋索引治本 **6%**。每一步降的都不是模型能力，是猜的位置被逐一換成可查的定義；剩下的猜測也從「藏在成品裡」變成「清單上看得見的缺口」。

再擴大到 100 題配對對照（200 次運行、每組 1,200 個決策項、引用 `uid` 由腳本機械驗證）：手寫 **75.0%** → 查脊椎組裝 **33.8%**（一般口徑，100 題全勝，95% CI [38.3, 43.9]pp）；嚴格稽核口徑（只有證據等級夠硬或判過 A 才算有來源）為 47.0%。兩個數字量的是同一件事的不同嚴格程度，全部攤開，不挑最好看的那個講。

### 猜測率不是問題本身，是量表

猜測率不是病，是體溫計。真正的病在上游——**資訊不足**。人下指令時腦中有完整的畫面，說出口的只有一句話；成品需要幾十個決策，指令只給了其中幾個，剩下的空缺只會被模型默默補上。猜測率量的正是這個落差。最大的浪費不是猜錯，是**時間花在猜**：生成時間花在補空缺，人的時間花在檢查補得對不對，修正時間花在推翻補錯的部分。

這裡要分兩種猜：**探索性的猜是創作**，自由發揮、提出沒想過的方案，那是模型最有價值的部分，不該消滅；**被迫補洞的猜是浪費**，間距、容量、狀態這類早就有答案的決策，每次重新猜一遍純粹是耗損。GI-TAI 消滅的是後者，保護的是前者——猜測不是被消滅，而是被**搬到對的階段**：探索時越猜越好（供料擴量、人判決收割），執行時越不猜越好（查定義、給範圍與標準）。探索猜出來的東西經判決登記後，變成執行模式的指定答案；執行暴露的缺口，排回探索去補。

解法也不是要求人把指令寫得更完整——那是把成本推回人身上。解法是讓系統自己帶著大部分資訊：註冊庫裡的母體契約、白模型容量、判過的預設，就是歷次決策累積下來的「不用再講的部分」。人只需要給這次的差異，剩下的由脊椎補齊；真的缺的資訊，變成攤開的選項讓人用選的，而不是藏在成品裡讓人用猜的檢查。

再往上一層，真正的問題是掌控性。語言模型本質是機率機器，GI-TAI 的做法不是讓模型變得確定，而是**把能掌控的範圍一寸一寸擴大**：可指定的（槽位、容量、token、狀態、守門規則先定死）、可驗證的（`uid` 可機械查證、超量擋下、門禁自動跑）、可重現的（同一副脊椎、同一組參數，換模型隔一個月骨架一致）、可回退的（判 fail 留負向邊界、新功能先 candidate）。猜測率下降只是這個搬移動作的量表讀數；真正的進度是掌控面變大了多少。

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
