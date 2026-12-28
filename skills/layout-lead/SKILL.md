---
name: layout-lead
description: 版型骨架與 18 類排版配方選型技能。當 art-director 已完成段落權重與峰值分配，需要從 18 類版型配方挑選白模型骨架、欄格排列、圖字配置與容量對映時使用。關鍵詞：版型骨架、骨架選型、18類配方、欄格排列、layout-lead。
disable-slash-command: true
---

> **GI-TAI v2 定位（2026-12-27）**：05 執行・art-director 管理者（版型）。架構正本 `docs/ARCHITECTURE.md`；與下文舊敘述衝突時以 v2 定位為準。

# layout-lead — 版型骨架選型（art-director 第 1 站）

本支是 `art-director` 生產順序第 1 站（白模型先行）：只做骨架選型、欄格與容量對映，不負責分配段落權重、不下場選色票。若 18 類配方皆不合適，直接明說並退回 `art-director` 重新分配，禁止硬套版型。

共通交接與驗收通則遵循 `qa-review`。

## 邊界

- **做**：攤開 18 類配方候選、白模型骨架選型、欄格排列、圖字合約與容量對映；直查 `spec-truth` 白模型 `uid`／槽位／容量（不經 `atlas`）。
- **不做**：段落權重分配（交 `art-director`）、風格 token（交 `style-lead`）、圖案紋路（交 `pattern-lead`）、材質（交 `material-lead`）、新件歸戶（交 `material-lead`）。
- `candidate` 不進預設推薦，使用者判 A 才升預設。

## 排版 18 類索引

交易電商、韓系電商、搜尋篩選比較、後台工作台、表格帳本、時間軸環形圖、賽事 HUD、左文右圖、編輯直式、巨字壓圖、色面分類、中文排版、構圖進階、無圖佔位磚、無圖菜單、價格方案、引用排版、非對稱排版。

配方全文與判決正本位於 `docs/recipes-compact.md` 與 `judgments.md`，選型時直接讀取正本。

## BENTO 牆面排法（`layout:grid/bento` 正本，2026-12-27 學回接線＋歸戶統一）

大小格卡牆、一卡一物件：不是第 19 類配方、不是新母體、不是 mod（排列其他卡的牆面排法屬 layout），正本是 `layout:grid` 子體 `layout:grid/bento`，`node:bento` 只是 alias（2026-12-27 23:02 使用者拍板統一；grade A 進預設（2026-12-28 00:25 使用者判「GRID A」）；禁止重建獨立 bento 技能）。適用原型：`memory-editorial` 數字牆段、`ops-console` 指標牆、`launch` 功能格段——整頁原型不變，bento 只佔一段牆。

- **級距**：XL 2×2 峰值唯一／L 2×1|1×2／M 1×1／S 半格，尺寸即重要程度；一卡一事實、一卡一物件。面積和＝欄×列，排完查洞（外部克隆，Apple/Stripe 類實例）。
- **參數**：gap 16px（外部實測 16–20）、圓角 18–24px（E4）、padding > gap（22–24px）、單色系壓全場、底色階差分卡不用邊框線。
- **文字安全區先定再放物件**：文字區 ≤卡寬 50%（L 寬卡 62%）、物件寬 ≤卡寬 38%（峰值 44%）、高 ≤卡高 68%、與文字間距桌機 ≥12px／手機 ≥8px；破框 ≤2/卡、不壓鄰卡不溢牆（2026-12-25 撞字翻車教訓，數字 E4、2026-12-27 畫布實測 0 衝撞）。
- **容量兩用法（皆 E4）**：功能格段（segment）sweet 5／soft 8／hard 12 格；整面牆（wall，回顧牆/儀表板）sweet 18／soft 24／hard 30 卡。超 soft 警告、超 hard 分牆或改 `node:card-variant-stat`。
- **手機**：2 欄重排、峰值滿寬（多欄依據＝元件本體級距，交付須標明）。
- **還原證據畫布**：`docs/examples/canvas.html`（含容量門禁與色盤切換、衝撞自檢；驗證 `check.sh`）。
- **峰值活卡咬合**：XL 峰值格可放 `node:window` 活卡（mod，五槽位 stage/control/readout/fact/action、狀態三處同步；一牆 sweet 1／hard 2，證據畫布 `bento-relearn/window.html`）——bento 管牆、window 管活卡內部。

## GRID 家族選型表（2026-12-27 全面訓練；2026-12-28 00:25 使用者判「GRID A」：28 子體 A27 進預設／broken alias 剔除判決，node:window 同判升 A）

判準先問機制：**內容有什麼形狀，grid 就用什麼機制排**。全家族 grade A 進預設可主動推；broken 是 alias 不是排法，破格用卡底座 breakout 參數。

**齊平底座（2026-12-27 拍板，29 子體全繼承母體 `layout:grid#base`）**：自適應四層（數量/權重/容器/內容）＋`tone/objectMotion/trigger/placeContent/placeItems/dir/safeArea/hoverScale` 參數（hover 放大預設開、幅度公式 scale=1+clamp(k/√area,1.5%,5%)、緩動非線性 Expo-Out，關掉是例外須明說）＋容量門禁＋真內容 stress＋手機降級＋小卡 sm/xs 分級＋transform 偏移 gate。選任何 grid 都自動帶底座，機制參數疊加；證明畫布 `docs/examples/canvas.html`。

| 內容形狀 | 用哪個 grid | 機制一句 |
|---|---|---|
| 閱讀/結帳單欄 | `layout:grid/single-column`（A） | 欄寬封頂 |
| 兩件對照 | `layout:grid/two-column`（A） | 配對欄 ratio |
| 後台側欄殼 | `layout:grid/sidebar-shell`（A） | 只管殼，內容歸 nav/search |
| 任意卡等格排 | `layout:grid/auto-fit`（A） | 欄數由容器寬決定 |
| 滿版節奏段 | `layout:grid/full-bleed`（A） | 衝出容器重音 |
| 數字牆/功能格（主次分明） | `layout:grid/bento`（A） | 面積編碼重要性、峰值唯一；參數 shape/arrangement/void/objectMotion/trigger/packing/tone/align |
| 照片/收藏不等高大量 | `layout:grid/masonry`（A） | 最短欄落點；照片本體歸 mod:gallery/masonry |
| 標籤/馬賽克順序無意義 | `layout:grid/dense`（A） | 回填洞（順序有意義禁用） |
| 相簿/作品集齊邊 | `layout:grid/justified`（A） | 列等高寬按比例 |
| 商品/作品列節奏 | `layout:grid/brick`（A） | 錯縫磚牆 |
| 專題/雜誌敘事 | `layout:grid/editorial`（A） | 12 欄跨欄即層級 |
| 封面/活動破格 | 卡底座 `breakout` 參數（`layout:grid/broken` 已降 alias） | 物件破框 always on，不是排法；全 GRID 共用 |
| 詳情+相關清單 | `layout:grid/rail`（A） | 主格慢讀、側軌快掃 |
| 同類小事成群 | `layout:grid/nested`（A） | 格裝一面牆、容量遞迴、深度≤2 |
| 連續性帶散事 | `layout:grid/river`（A） | 脊椎+兩岸、沿路徑讀 |
| 編輯方向感 | `layout:grid/asym`＋7 子體（A） | 一視口只破一項：uneven/offaxis（配重必填）/offset/bleed/stairs/vertical/overlap |
| 日期活躍 | `layout:grid/heatmap`（A） | 位置=日期座標、色=強度五級 |
| 狀態流程 | `layout:grid/kanban`（A） | 欄=狀態、WIP 上限 |
| 分類全圖 | `layout:grid/periodic`（A） | 位置=分類座標、空格保留 |
| 多方案對照 | `layout:grid/matrix`（A） | 雙軸 sticky 座標不迷路 |
| 蜂巢/技能樹 | `layout:grid/hex`（A） | 六角咬合形狀軸 |
| 商品格錯位留白 | `layout:grid/wall-offset`（A） | 大小格與空塊交錯、留白即節奏；2026-12-28 自 mod:commerce 升級、void 改 wall，舊 uid 留 alias |

- **自適應等級（宣告 vs 證明）**：齊平批後四層實證 112/112（grid-parity 畫布逐件四層滑桿真重排＋stress 28/28 PASS；權重層意義逐機制不同，見畫布矩陣）。宣告與證明已齊平，但容量/斷點數字仍 E4 未校準，選型時照實標。
- **主流對照 48 項**：原有 34、真缺 14、補學覆蓋 12、剩 1 未齊（grid-lanes 草案不追，JS masonry 替代）；safe-area token 已登記、RTL 已驗（齊平批）；參數已登記 auto-fit `fill`、全家族 `placeContent/placeItems`、editorial `namedLines`、order a11y gate、斷點/margin/gutter token 表（E4）。
- **總覽**：`docs/examples/index.html`（28 變體機制/uid/grade/自適應欄/證明畫布連結，可搜尋篩選）；bento 真內容 stress 見同目錄 `bento-stress.html`。

## 卡片家族底座（2026-12-27 齊平訓練，45 件：核心 8＋領域 37，A27／B18 candidate）

磚歸卡、底板歸 GRID：卡變體選 `node:card/*`（stat/product/person/media/list-row/form/summary/flip）或領域成品卡（`mod:commerce/product-card` 等），排法查上方 GRID 選型表。全家族繼承底座 `node:card#base`（`card-parity-nodes.mjs`）：槽位 header/media/content/footer/overlay、**breakout 物件破框 always on**（小物件坐卡角探出 40–60% 柔影、文字退左下、alpha 邊緣乾淨無白暈、drop-shadow 跟 alpha；關閉是例外須明說）、hover 公式放大預設開、微動態、小卡 sm<205/xs<165 分級、標籤 keep-all 不斷詞、缺圖移除槽不留空框、空值顯示 —。**morph 變形全家齊平**（展開 hard1 鄰卡 FLIP 讓位／翻面 rotateY 背面明細／活卡變 window 五槽位 hard2／跨底板 FLIP 飛位／orientation auto 容器斷點直↔橫槽位重排，團購範例 桌機直向手機橫向即此；非線性緩動、reduced-motion 直接切換）。**textLayout 文字排版十一變體**（classic 基準/number 數字主導/label 標籤主導/horizontal 橫排/vertical 直式/bg-number 數字背景化/unit-inline 單位同行/unit-stack 單位上下/detail 明細列/align-center/align-right，同牆混排；文字主區決定 breakout 相反方向角，證明 `docs/examples/canvas.html`）。證明畫布 `docs/examples/canvas.html`＋商品卡換 8 底板 `products.html`（auto-fit 基準/masonry/brick/bento/rail/editorial/justified/nested，手機 2 欄）＋變形 `card-morph/canvas.html`（五變形＋BENTO×morph 組合）。

## 執行步驟

1. **核對上游派工單**：確認 `art-director` 已定段落、權重與唯一峰值位置。
2. **攤開多款候選**：至少列出 2 款以上候選配方供使用者挑選，不只給單一答案。
3. **驗證 spec-truth 容量合約**：命中引用 `spec-truth` `uid`，查無即擋下；容量超 hard 上限改對映不硬塞。
4. **守圖字與響應式底線**：首圖先行、字不壓圖、同頁同光線帶；手機預設單欄（多欄須附依據）；四處禁用左線掃描為 `0`。
5. **交接驗收**：派工單寫明配方落點與技能路徑，交回 `art-director` 驗收通過後，才往下交 `style-lead`。

## 專屬退件條件

- 成品看不到所選配方落點，或退化成相鄰段落重複的素排卡片牆。
- 容量超 hard 未改對映、手機未附依據強行多欄，或畫面以純色塊冒充圖片。

電商場景選 `mod:commerce/*` 家族（43 件：既有40 A29/B11＋團購範例真缺運費分攤/付款證明/物流服務店號 candidate B 待判），底座 `mod:commerce#base`（commerce-fix-nodes.mjs）：價格總價直接給不讓人自己除、原價劃線折扣明示、庫存真數字售完給通知、數量觸控≥44px、購物車三處同步；卡形件繼承卡底座 breakout always on/hover公式/morph orientation（桌機直卡手機橫卡）。證明 `docs/examples/canvas.html`。
浮層場景選 `mod:overlay/*` 家族（16 件：既有10 A＋主流真缺 dropdown-menu/context-menu/hover-card/combobox/fullscreen-search/loading-blocker candidate B 待判），底座 `mod:overlay#base`（overlay-family-nodes.mjs）：**雙掛定版——機制算 GRID 全屏格對齊（引用 layout:grid#base placeContent/placeItems 不另造置中）、住址 mod:overlay**；關閉 implicit 不用寫關閉鈕（Esc/點外、confirm must-choose 例外）、焦點陷阱歸還、手機 modal→bottom-sheet。GRID to GRID：bento 卡→overlay 全屏格彈窗→彈窗內 mini bento。證明 `docs/examples/canvas.html`。
**GRID 支撐 overlay**：GRID 是支撐層——段落排法、卡片牆、overlay 全屏對齊都由 `GRID_BASE`（`layout:grid#base`）支撐，`mod:overlay#base` 引用其 placeContent/placeItems/gap/曲線參數不自養；彈窗雙掛（機制算 GRID、住址 mod:overlay），GRID to GRID 證明見 `overlay-family/canvas.html`（團購範例 商品卡點開詳細）。

**GRID 支撐背景**：背景平面也是格（2026-12-27 23:46 定版）——頁面背景/段落底/overlay backdrop/卡底色階差由 `GRID_BASE` background/backdrop 參數支撐，背景格與前景欄寬同源咬合、點與色塊階差不用硬線；真缺 6 件（fx:grid-bg-dot/square/checker/glow/tone-steps/breakout-seat，grid-background-nodes.mjs）2026-12-28 使用者判整家族 A 已進預設；硬線方格紋例外仍等判不預設。證明 `docs/examples/canvas.html`。
