---
name: spec-truth
description: spec-truth 單一真相定義層與節點合約查詢指南。當任何代理需要理解 spec-truth 概念、查詢 nodeRef uid、確認五大母群歸屬（layout／fx／mod／formula／scene）、核對容量六欄合約、判讀證據等級 E1–E4，或登記新候選前執行五處查重時使用。關鍵詞：spec-truth、nodeRef、uid、五大母群、容量合約、證據等級、單一真相、spec-truth。
---

# spec-truth — 系統定義與合約單一真相層（SSOT）

**一句話理解 spec-truth**：spec-truth 是整個 GI-TAI 系統的「**定義、規格、Token 與容量合約資料庫**」。它**只存定義與真值**，不存實際渲染程式碼（實作本體在 `factor-bank`，組頁編譯在 `web-builder`）。

所有技能（`content-plan`、`art-director`、`motion-director`、`web-builder`、`exemplar-lab`）引用設計系統元素時，**只能引用 spec-truth 的 `nodeRef uid`**，禁止憑記憶猜名稱、禁止寫死散值、禁止另養第二本平行清單。

## 三層分離（避免與 factor-bank／web-builder 混淆）

| 層級 | 系統 | 存什麼 | 不存什麼 |
|---|---|---|---|
| **定義層（真值）** | **spec-truth** | 白模型骨架、槽位、容量六欄、語意 token、公式節點、門禁規則、證據等級 | 不存 HTML/CSS/Shader 實作碼 |
| **實作倉（零件）** | **factor-bank** | 特效、元件、材質的可執行程式碼與參數本體 | 不做頁面決策、不定品味 |
| **組裝層（成品）** | **web-builder / scene-builder** | 讀取 spec-truth 計畫＋factor-bank 實作，編譯產出成品並標記 `data-node` | 不自創未登記的骨架或 token |

## 五大母群（`home` 歸屬唯一判準）

任何新元件、配方、特效或公式進 spec-truth 前，必先判定唯一母群：

| 母群 (`home`) | 定義 | 負責管理者 | 常見節點範例 |
|---|---|---|---|
| `layout` | 空間排列、欄格結構、白模型骨架與槽位（排列其他 mod 的牆面排法也歸這裡，如 bento） | `art-director` | 18 類版型白模型、`layout:grid/bento` |
| `fx` | **同時具備**「第一動作觸發」＋「時間變化」（十母體，使用者動作優先） | `motion-director` | `fx:clip-reveal`、`fx:albir` |
| `mod` | 單一獨立功能區塊（已有節點就不另開技能；mod 不包 layout） | `content-plan` / `web-builder` | `node:window`（`node:bento` 已降 alias → `layout:grid/bento`） |
| `formula` | 數學、緩動、阻尼、材質流動與節奏公式 | `motion-director` | `node:formula-*`（先查自家庫） |
| `scene` | 綁定特定題材與敘事的完整場景（先排除，不進通用 FX 池） | `scene-builder` | 場景專案場景幕 |

## 必須遵守的六條 spec-truth 硬合約

1. **只認 `nodeRef uid`，查不到就擋下**：引用前先跑 CLI 查實值（例如 `spec-truth list art-director-tokens`、`spec-truth list content`、factor-bank 母體查詢）；查不到不可硬湊，改標缺口排入 `taste-verdict 缺口佇列`。
2. **白模型與容量六欄先行**：容量必含 `axis`、`sweet ≤ soft ≤ hard`、超額對映與 `evidence`；超過 `hard` 天花板必須改對映，禁止硬塞。
3. **證據等級誠實標註（E1–E4）**：`E1` 紅線／官方規格 > `E2` 原始碼／成熟設計系統 > `E3` 實機量測 > `E4` 歸納猜測。未經實測的提案一律標 `E4`，禁止編造依據。
4. **候選分級與五處查重**：新件入庫前須查重五處（token 定義、綁定 params、守門 gates、registry、render 定義）；新登記一律為 `candidate`（不進預設推薦），僅經使用者 `taste-verdict` 判 `A` 才升等。
5. **先確認家族母，不產孤兒**（2026-12-28 使用者定版）：新件登記前先確認家族母體有沒有——先查母系母體（身份即母系，如 `card-product`／`picker`／`bar`），有母就掛 `parent`／`variantOf` 指母體；無母先立母或併既有母系，才登記子件。無 `parent` 的件是孤兒，validate 擋下（commerce 家族已加孤兒檢查：`validateCommerceFix` 逐件驗 parent）。變體鏈逐層掛（detail-buy 掛 detail、quick-add 掛 quick），不跳層、不指錯母（如模板複製殘留的 `parent: layout:store`）。
6. **每個母體都要先定義，子件才登記**（2026-12-28 01:59 使用者定版「每個母體都要先定義」）：母體不是空殼名字，登記子件前母體必須先定義齊五項——**身份**（本體是什麼、身份-角色命名、與鄰母分工）、**槽位**（slots／states／dataFields）、**容量**（axis＋sweet／soft／hard＋escalateTo，手機容量欄）、**參數**（可切 token 與值域，方向／材質／裝飾／mode 等參數不寫進名字）、**預設**（每參數 default 值、預設開／關，關掉或改值是例外須明說）。母體五項缺任一，子件不登記、validate 擋下；先補母體定義再掛子件。子件只登記與母體的差異（繼承母體槽位／容量／參數／預設，不重寫整份、不另養平行預設），差異寫不出來＝只是母體參數值，不另登記一件。
7. **母體存不存在是原則性，不是品味判決**（2026-12-28 使用者定版，flip 母體事件）：一個機制／身份家族該不該有母體，由機制身份與子件實存推導（同第一動作、同槽位形狀、子件散掛多家即母體被拆散的證據），系統自己立母、定義五項、收編子件並進預設，**不丟給使用者判 A**；使用者只判品味（成品好不好看、子件升不升等）。把原則性問題包裝成待判事項＝把系統的責任推回使用者，禁止。

詳細欄位 Schema、容量六欄結構與 CLI 查詢範例見 [references/spec-truth-schema.md](references/spec-truth-schema.md)。

## 命名邏輯一致（2026-12-27 使用者定版「名字邏輯都能一致」）

同一概念跨層只換形狀、不換詞根：

| 層 | 形狀 | 例 |
|---|---|---|
| 顯示名 | Title-連字號、家族-方向 | `Expo-Out`、`Cubic-InOut`、`Back-Out` |
| token | kebab | `--ease-expo-out` |
| param key | camelCase | `easeExpoOut` |
| uid | kebab-case | `fx:clip-reveal`（397 件 fx 已全對齊） |

中文名只作括號註記（如 `Back-Out（微彈）`），不單獨當名字。外部別名（GSAP `power2.inOut` 等）只作括號別名註記，正名用上表形狀。對照表：`docs/對照表.md`。
