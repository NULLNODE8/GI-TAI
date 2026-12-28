---
name: exemplar-lab
description: 美學標竿學習與雙軌沉澱總入口：依 evidence（證據）→ measure（4 組硬參數）→ build-exemplar（脫殼白模 HTML）→ taste-verdict（判決與雙軌沉澱）提煉各版型原型的 A 級可複用 Exemplar。適用於學新風格、拆解參考網站、升級標竿庫、實戰後晉升或記錄負向邊界。關鍵詞：exemplar-lab、美學學習、aesthetic-learning、標竿提煉、白模、沉澱。
---

# exemplar-lab — 美學標竿學習與雙軌沉澱

本技能將「看過的好作品」蒸餾成 `art-director` 與 `motion-director` 可直接複製的 **A 級白模 HTML（Exemplar）**，取代舊版「一批 8 筆寫長筆記」的低效流程。原則：**探索自由、出貨綁真值、判 A 才入庫、原型嚴格隔離**。

## 1. 四段管線與完成定義

**蒸餾第 0 步（2026-12-27 使用者定版，先於一切登記）**：先判斷資料是否有母子 `nodeRef` 關係，再決定蒸餾產出。① 資料本身有母子結構（目錄分類、母體含變體清單）先保留樹狀，母＝機制、子＝變體，禁止平鋪成同級獨立件；② 逐件查既有母體 `nodeRef`，機制相同、只差形狀／材質／方向／時長／名字者是子件，只掛母體 `nodeRef`＋參數，不新登記；③ 查不到母體且機制獨立，才新開母體 `candidate`，並寫明查過哪些母體無命中；④ 子件升母體須證明機制不同，換形狀或材質不算。**研究還原 ≠ 入庫儲存（2026-12-27 使用者定版）**：所有資料都要有 `nodeRef` 歸屬。研究／學習時儘量還原所學、產出一個可播效果是學習證據，照做不擋；但還原產出不自動算儲存。入庫前過母子 `nodeRef` 查重：庫裡已有母體或同機制子件者，只掛既有 `nodeRef` 引用＋參數差異，**不得列為新增儲存、不得計入庫存數量**；只有查無母體且機制獨立者，才以 `candidate` 列儲存。兩種模式分開：先學模式產還原證據，儲存模式過查重門禁，混在一起就會把舊件換名字灌大庫存。

**悖論解法：登記標記 ≠ 新增儲存（2026-12-27 使用者提出）**：沒存就沒被標記註冊、不算真學到；但重複件列儲存又灌大庫存。解法是三層分開：① 母體儲存只放獨立機制、計庫存數量；② 子件直接歸類在母體之下：學到的變體登記在母體 `nodeRef` 的子清單裡（別名、參數差異、來源、還原證據、判決狀態），不另開獨立登記；搜子件名命中母體，調用＝母體＋參數現場生成，算學習覆蓋、不算新增儲存；③ 研究還原證據（畫布／截圖）掛在母體的子清單條目下。真新母體先給 provisional candidate `nodeRef` 待判，不進預設。學到靠引用登記證明，不靠複製一份本體。

反面例子：2026-12-27 轉場 38 件照剪映／GL Transitions 目錄平鋪灌入，含既有 `fx-transition-family` 已列的翻頁／百葉／甩鏡／網點等子變體，查重後真新母體只剩約 5 件。

| 階段 | 代號 | 執行內容 | 完成定義（缺一不算完成） |
|---|---|---|---|
| 01 證據 | `evidence` | 每原型只挑 **1–2 件**頂尖參考（覆寫舊制 8 件），存 Desktop `1440×900` 與 Mobile `390×844` 截圖 | 截圖可查＋量測數字（實測標 `E3`，推論標 `E4`）＋1 句判讀 |
| 02 判斷 | `measure` | 禁寫散文，**10 行內**抽出 4 組可重現硬參數與容量邊界 | 4 組硬參數＋`home` 母群＋`sweet/soft/hard` 邊界＋精度標記 |
| 03 生產 | `build-exemplar` | 產出單檔可執行白模 `skills/exemplar-lab/exemplars/<archetype>.html`，左右並排比對原圖自修 1–2 輪 | 實體可開＋全 `:root` 語意 token＋視覺還原 ≥85% |
| 04 沉澱 | `taste-verdict` | 交使用者判分；**不自升 A**，依判決走雙軌入庫或負向邊界 | 判 `A` 覆寫標竿並接線 `spec-truth`；判 `fail` 記 1 條禁令回 `taste-verdict 缺口佇列` |

## 2. `measure` 必抽的四組硬參數（上限 10 行）

1. **字級張力**：H1 / Body 倍數、中英字體配對、`letter-spacing`、`line-height`。
2. **段落節奏**：由上到下的區塊序列（例：緊湊橫幅 → 主打商品格 → 規格列；或有真圖時的滿版封面 → 7/5 跨頁 → 1 處峰值段）。
3. **表面與色彩**：背景色階差、強調色面積上限（%）、邊框（`1px` 細線 vs 陰影）與圓角系統。
4. **動效物理**：觸發機制（如 `IntersectionObserver`）、`duration`、`easing` 曲線，嚴格限制只動 `transform` / `opacity`。

## 3. 原型隔離與防模板鎖死

每個原型獨立建檔於 `skills/exemplar-lab/exemplars/<archetype>.html`，**每類上限 1–2 支（汰弱留強）**，嚴禁跨原型混用視覺公式：

- `group-buy-shop`（代購開團／商品頁）：乾淨亮底為主，手機首屏 1 屏直出團名、結團資訊與商品價格；禁用黑底封面與峰值暗卡。
- `editorial-memory-wall`（回憶牆／專題誌）：僅在具備真實全出血大圖時允許滿版封面＋峰值段；無圖禁 `100svh` 空黑洞。
- `product-launch`（產品發表／官網）：主張＋實機畫面直出，禁止裝飾性大空牆與無意義 KPI 條。
- `tool-dashboard`（後台／工具介面）：緊湊頂欄＋操作區直出，禁止佔屏 Hero。

## 4. Token-Ready 與 spec-truth 接線契約

- **三層分離**：設計 token（色票／字級／間距／圓角／時長）全進 `:root` `var(--*)`；骨架 variant 參數（欄數／比例／密度）標明允許範圍；判斷規則留文字不 token 化。
- **母群歸屬（`home`）**：`layout` → `art-director`、`fx` → `motion-director`、其餘對應 `mod` / `formula` / `scene`（`scene-builder`）。
- **防 overflow 容量**：必含 `sweet / soft / hard` 三段＋`escalateTo`（超量切換目標）＋`stressDoc`。
- **環境相容**：具本地 CLI 環境時交付前跑 `node docs/distill-gate.mjs` 並對齊 `spec-truth` `nodeRef uid`；在 Muse 等無 CLI 環境下，以單檔 `:root` 語意變數與實測截圖完成驗收。

## 5. 實戰後雙軌沉澱（取代長篇檢討）

- **判 A（贏過舊版）**：將實戰成品脫殼（清掉專案品牌、專有文案與寫死色碼）→ 覆寫該原型 `skills/exemplar-lab/exemplars/<archetype>.html` → 列出 `spec-truth` 新增 token／variant 接線清單（未接線不算結案）。
- **判 fail（翻車）**：壓縮成 **1 條可檢查負向邊界**（格式：`禁止 [具體寫法] → 改用 [具體寫法]`）寫入 `docs/examples/art-director-ledger` 或 `docs/examples/motion-director-ledger`；屬能力缺口者建單回 `taste-verdict` 缺口佇列待下次 `evidence` 補課。

## 6. 紅線與參考位置

- 嚴禁跳過 `measure` 直接憑感覺臨摹，或只跑 `evidence` 存圖就宣稱學會；嚴禁把 `E4` 推論偽標為 `E3` 實測。
- 已併入子技能（`evidence / measure / build-exemplar / rigel / saiph / betel / bella / meiss / hatys`）細則存於 `docs/examples/merged`，需要細部手冊時按段讀取，不膨脹本檔。
