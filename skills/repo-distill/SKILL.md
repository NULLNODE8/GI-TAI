---
name: repo-distill
description: GitHub專案蒸餾：拆骨架餵web-builder、意圖餵intent、庫存餵measure。關鍵詞：GitHub蒸餾、github-distill、骨架蒸餾。不適用Pinterest取證（exemplar-lab）、素材入庫品管（material-lead/material-lead）。
---

> **GI-TAI v2 定位（2026-12-27）**：02 採集。架構正本 `docs/ARCHITECTURE.md`；與下文舊敘述衝突時以 v2 定位為準。

# repo-distill GitHub蒸餾

## 觸發與邊界
GitHub專案蒸餾：拆骨架餵web-builder、意圖餵intent、庫存餵measure。關鍵詞：GitHub蒸餾、github-distill、骨架蒸餾。不適用Pinterest取證（exemplar-lab）、素材入庫品管（material-lead/material-lead）。

## 工作流

**蒸餾第 0 步（2026-12-27 使用者定版，先於一切登記）**：先判斷資料是否有母子 `nodeRef` 關係，再決定蒸餾產出。① 資料本身有母子結構（目錄分類、母體含變體清單）先保留樹狀，母＝機制、子＝變體，禁止平鋪成同級獨立件；② 逐件查既有母體 `nodeRef`，機制相同、只差形狀／材質／方向／時長／名字者是子件，只掛母體 `nodeRef`＋參數，不新登記；③ 查不到母體且機制獨立，才新開母體 `candidate`，並寫明查過哪些母體無命中；④ 子件升母體須證明機制不同，換形狀或材質不算。**研究還原 ≠ 入庫儲存（2026-12-27 使用者定版）**：所有資料都要有 `nodeRef` 歸屬。研究／學習時儘量還原所學、產出一個可播效果是學習證據，照做不擋；但還原產出不自動算儲存。入庫前過母子 `nodeRef` 查重：庫裡已有母體或同機制子件者，只掛既有 `nodeRef` 引用＋參數差異，**不得列為新增儲存、不得計入庫存數量**；只有查無母體且機制獨立者，才以 `candidate` 列儲存。兩種模式分開：先學模式產還原證據，儲存模式過查重門禁，混在一起就會把舊件換名字灌大庫存。

**悖論解法：登記標記 ≠ 新增儲存（2026-12-27 使用者提出）**：沒存就沒被標記註冊、不算真學到；但重複件列儲存又灌大庫存。解法是三層分開：① 母體儲存只放獨立機制、計庫存數量；② 子件直接歸類在母體之下：學到的變體登記在母體 `nodeRef` 的子清單裡（別名、參數差異、來源、還原證據、判決狀態），不另開獨立登記；搜子件名命中母體，調用＝母體＋參數現場生成，算學習覆蓋、不算新增儲存；③ 研究還原證據（畫布／截圖）掛在母體的子清單條目下。真新母體先給 provisional candidate `nodeRef` 待判，不進預設。學到靠引用登記證明，不靠複製一份本體。

反面例子：2026-12-27 轉場 38 件照剪映／GL Transitions 目錄平鋪灌入，含既有 `fx-transition-family` 已列的翻頁／百葉／甩鏡／網點等子變體，查重後真新母體只剩約 5 件。
1. 選專案先判蒸餾產出歸宿：骨架→web-builder registry候選、意圖→intent domain、庫存判斷→measure/betel。
2. 只蒸餾機制與結構，不搬付費授權原始碼進交付物；授權不清只記判斷不抄碼。
3. 產出標來源repo與精度，交下游驗證（build-exemplar/quality-gate）才算成立。蒸餾規則（2026-12-22）：終點白模型積木參數（骨架 id＋槽位/容量/狀態/數據欄位/token），只拆出筆記/意圖沒落積木不算蒸餾完成；讀原始碼規格 E2、逐件實測 E3、歸納推估 E4 標猜測；來源 repo+commit/路徑+日期可追，全文 docs/蒸餾規則.md。定義與歸屬（2026-12-26 重做，蒸餾規則第 11 節）：產出先判 home 五大母群（art-director 負責 layout、motion-director 負責 FX），遵守 spec-truth 合約（nodeRef 查不到擋下、白模型槽位/容量），交付前跑 `node docs/distill-gate.mjs` 門禁。

## 完成定義
- [ ] 產出已判 home 五大母群＋獨立機制/變體，遵守 spec-truth，蒸餾機制地圖（2026-12-26 重整理，單一入口 docs/蒸餾機制地圖.md，規則正本蒸餾規則.md §11）：先定義五大母群再判定（art-director 負責 layout、motion-director 負責 FX＝第一動作＋時間變化、特殊場景歸 scene、物理歸 formula），只保留獨立機制、變體掛母體，candidate 不進預設、缺對照不刪，遵守 spec-truth（nodeRef 查不到擋下），門禁 distill-gate／white-gate。
- [ ] 蒸餾產出有歸宿、有來源、經下游驗證或明標待驗；無歸宿不產出。
- [ ] 結果 verdict 需要時記 `verdict-record --target repo-distill --pass|--fail --reason "一句話"`；fail 自動排 taste-verdict 缺口佇列。

## 紅線
- 借設計判斷與手法，不搬授權原始碼。
- 蒸餾不是收藏連結，要拆出可檢查結構。

## 反面例子
- 整包clone宣稱蒸餾完——沒拆機制。
- 產出無下游歸宿囤積——先定歸宿。

## 上下游介面
- 上游：使用者指定repo、taste-verdict 缺口需求
- 下游：web-builder/intent/measure
- 總入口：`repo-distill`；舊名別名見 NAMES.md 與 list。
