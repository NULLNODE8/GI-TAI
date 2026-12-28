# GI-TAI 輕量版發佈檢查（候選包，2026-12-28）

狀態：本機候選包，未推送、未公開。定位已拍板：**獨立 repo 發佈，不併入 veri-spine**；與脊椎版為姊妹專案（輕量版＝技能與流程，脊椎版＝定義庫）。repo 名已定案 `NULLNODE8/gi-tai`，README clone 網址 https://github.com/NULLNODE8/gi-tai。授權已定案 MIT、白模線條問題已定案修白模（見已定案）。

## 已清（實測）

- 26 支技能齊全，`SKILL.md` frontmatter（name＋description）26/26。
- 排除備份與歷史：`*.bak*`、`*-backup-*`、`archive/` 共 17 檔不帶（清單見下）。
- 路徑全相對化：內部絕對路徑與個人目錄字樣掃描 0。
- 個資與專案字樣：真名、專案消費端字樣、個人專案名掃描 0；公開署名只出現在 README clone 網址一處。
- 舊星名：正文全清為語意名（含腳本檔名、`index.json`、併入子技能改語意名：verdict-record／verdict-stats／gap-queue／registry-lookup／editor-canvas／cli-edit／quality-gate）；只保留在 `docs/OLD-NAMES.md` 一處供遷移查閱，包外掃描 0。
- 個人判決泛化：寫死禁用色改專案設定 `GI_TAI_FORBIDDEN_COLOR`（未設不檢查，設了實測會擋）；團購白模品牌與商品換中性假數據。
- 白模帶 6 支中性示範（group-buy-shop／store／memory-editorial／launch／ops-console／studio）；`tool-utility` 未帶（外部圖片熱連結，待拍板）。
- `content-plan` 驗證器自帶範例 uid（`examples/uids.json`，已同步範例 registry 36 件＋2 件散文範例 uid），可接完整 registry（`GI_TAI_REGISTRY_DIR`）。
- 範例 registry `registry/examples/`：36 件 grade A 母體（layout 4／mod 18／fx 8／formula 3／node 3），只留 uid／名稱／槽位／狀態／sweet-soft-hard 容量／證據等級／門禁；剝掉來源路徑、token 色票、render 引用。附 `query.mjs`（list／get／check，超 hard 擋下 exit 1，查不到 uid exit 1）與 `factors.html` 成對實作畫布（每件 implementation 指向對應卡）。挑選清單：layout:grid、layout:site-base、layout:mindmap、layout:diagram、mod:chart、mod:calendar、mod:kanban、mod:chat、mod:map、mod:overlay、mod:media、mod:ranking、mod:gallery、mod:search、mod:commerce、mod:dashboard、mod:hero、mod:article、mod:notification、mod:feedback、mod:editor、mod:file、fx:ribbon-bg-aurora、fx:gradient-bg-grain、fx:title-char-bounce、fx:counter-roll-video、fx:card-stack-swipe、fx:split-flap-board、fx:marquee-scroll-velocity、fx:header-shrink-scroll、formula:avatar-hash、formula:fuzzy-match、formula:exponential-backoff、node:window、node:a3-single-column、node:card#base。
- 範例 registry 排除理由：grade 非 A 不帶（B／candidate／未判）；變體子件不帶（只帶母體本體，變體由參數生成）；個人專案母體與消費端不帶；含寫死色盤判決、個人專案名、來源路徑的欄位整欄剝掉；全庫 1,733 件不整包附（使用者拍板：只要定義層＋小型範例，全庫連回 veri-spine）。

## 未帶清單（歷史／備份，17 檔）

- `art-director/references/merged/` 8 檔（SKILL.md 未引用，屬歷史）
- `content-plan/SKILL.md.bak-*`、`exemplar-lab/exemplars/README.md.bak-*` 各 1
- `exemplar-lab/exemplars-backup-20261228/` 6 檔
- `exemplar-lab/exemplars/tool-utility.html` 1（外部 Imgflip 熱連結，見待拍板）

## 驗證結果（實測）

- `node --test skills/content-plan/scripts/test.mjs`：9/9 pass。
- 15 支 index CLI `check` 全 ok；全部 `.mjs` 語法檢查通過。
- `install.mjs`：dry-run 不寫入；`--apply` 裝 113 檔（skills＋AGENTS.md）；重跑全 skip 不覆寫。
- `qa-review` audit：6 支白模原全被 `LINE_SHADOW_HINT_BANNED` 擋（10–25 處／支）；使用者拍板修白模不改 gate，候選包內副本已逐支修到 PASS（分隔改底色階差／柔影／字重／間距，骨架槽位不變），手機 390×844 截圖目視通過。原版 exemplars 未動，是否同步回正本待使用者判。
- zip 根目錄即包根，乾淨目錄解壓後複跑 test 與掃描（見發佈回報數字）。

## 已定案（2026-12-28 使用者拍板）

- [x] 獨立 repo 發佈，不併入 veri-spine。
- [x] 授權 MIT（`LICENSE` 全文，Copyright (c) 2026 NULLNODE8；README badge 與授權段已同步）。
- [x] 白模線條禁令不一致：修白模、不改 gate（候選包副本 6/6 audit PASS；原版 exemplars 未動，同步回正本待判）。
- [x] 不附 VERI 全庫：只帶定義層＋小型範例 registry（36 件 A 級母體），全庫連回姊妹專案 veri-spine。
- [x] repo 名定案 gi-tai（NULLNODE8/gi-tai），clone 網址不再標待確認。
- [x] factor-bank 不整包附（實作本體不進輕量版）：包內只留契約＋六條儲存邏輯，36 件範例母體附最小成對實作 `registry/examples/factors.html`（新寫範例實作、非全庫克隆，audit PASS、手機截圖目視、36 卡全渲染），其餘照邏輯自建；README 已寫三層分工。

## 待使用者拍板

1. 白模帶幾支：維持 6 支，或加 `tool-utility`（需先處理外部圖片授權／改本地佔位）；修好的白模副本是否同步回正本 exemplars。
2. 個人偏好底線（左線禁令、字級下限、手機單欄等）是否全數保留為系統預設，或部分改為可選範例。

## E4 猜測項

- 併入子技能語意名（verdict-record 等）為本次新取，未經判決。
- `scene-builder` 已泛化為通用場景消費端（原綁單一專案），職責敘述為推論改寫。
- 散文範例 uid node:shop-card／node:bottom-bar 為示範別名（不在範例 registry 36 件內）；完整 registry 接法（GI_TAI_REGISTRY_DIR 指全庫）未實測。
