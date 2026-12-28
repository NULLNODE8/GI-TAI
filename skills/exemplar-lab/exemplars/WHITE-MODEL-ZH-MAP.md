# 白模型中文對照與容量速查表（按需查閱，不常駐）

AI 讀 `docs/registry.json` 的 `zh_name`／`zh_aliases` 欄位，不查本表；本表給人看。

## 1. 六大整頁原型

| uid | 正式中文主稱 | 口語別名 | 白模檔 |
|---|---|---|---|
| `layout:group-buy` | 團購商店頁 | 開團頁、代購收單頁、團購頁 | `group-buy-shop.html` |
| `layout:memory-editorial` | 回憶牆編輯頁 | 回憶牆、專題誌、場景專案頁 | `memory-editorial.html` |
| `layout:launch` | 產品發表頁 | 發表頁、官網首頁、產品頁 | `launch.html` |
| `layout:ops-console` | 後台操作台 | 後台、儀表板、管理介面 | `ops-console.html` |
| `layout:store` | 店面商店頁 | 店面、商店、電商頁 | `store.html` |
| `layout:studio` | 工作室作品集 | 作品集、工作室、個人站 | `studio.html` |

變體記 `layout:<原型>/<變體>`，每原型白模上限 1–2 支，判 A 才覆寫。

## 2. 常見區塊與滑動母體

| uid | 正式中文主稱 | 口語別名 |
|---|---|---|
| `mod:hero` | 首屏主視覺 | 首屏、主視覺、開場大圖 |
| `mod:card-grid` | 卡片格線 | 卡片牆、商品格 |
| `mod:list` | 清單列 | 列表、條列 |
| `mod:nav` | 導覽列 | 頂欄、選單列 |
| `mod:bottom-sheet` | 底部抽屜 | 底部彈出、下拉面板 |
| `mod:drawer` | 側邊抽屜 | 側欄、滑出選單 |
| `mod:modal` | 置中彈窗 | 彈窗、對話框 |
| `fx:mask-rise-enter`（子變體：裁切遮罩揭示） | 遮罩上移進場 | 遮罩揭示、裁切揭示 |
| `fx:pinned-stage` | 釘住舞台 | 左固右滑、固定舞台 |
| `fx:layered-parallax` | 分層視差舞台 | 景深視差、多層視差 |
| `fx:css-scroll-timeline` | 原生捲動時間軸 | 捲動聯動、scrub、進度聯動 |

滑動護欄見 `skills/motion-director/references/scroll-recipes.md`；滑動標竿白模槽位預留於本目錄，判 A 才建檔覆寫。

## 3. 易混淆詞與中文排版甜區（E4 待實測校準）

| 易混淆 | 差別 |
|---|---|
| `hero` ≠ `cover` | hero 是首屏主視覺區（主張＋圖）；cover 是滿版封面（需真實全出血大圖，無圖禁用空黑洞） |
| `bottom-sheet` ≠ `drawer` ≠ `modal` | 底部抽屜由下往上、三段停靠；側邊抽屜由側邊滑入；置中彈窗置中出現、需明確關閉 |
| `sticky` ≠ `fixed` | sticky 在捲動流內黏住、受父容器邊界；fixed 脫離捲動流、永遠釘在視口 |

中文排版甜區上限（`E4` 猜測，待實測校準後定版）：

| 位置 | 建議中文字數上限 |
|---|---|
| 主標 H1 | 12 字（手機單行不孤字） |
| 副標 | 24 字 |
| 卡片標題 | 16 字 |
| 按鈕 | 6 字 |
| 導覽項目 | 4 字 |
