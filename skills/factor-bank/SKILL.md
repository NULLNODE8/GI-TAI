---
name: factor-bank
description: factor-bank 資料庫本體（特效+元件15類+材質3類，2026-12-23 由 art-director 移入登記）：effects/snippets/registry三處真相與validate/test。關鍵詞：factor-bank、特效倉庫。查詢走母體；入庫判定走 exemplar-lab/spec-truth 查重與 taste-verdict 判決。
---

> **GI-TAI v2 定位（2026-12-27）**：04 脊椎・母體因子庫。**只存母體，變體以參數（強度／節奏）現場生成，不平鋪登記變體；資料儲存邏輯全留。**架構正本 `docs/ARCHITECTURE.md`。

## 六條儲存邏輯（2026-12-27 定版，資料本體不動）

1. **三處真相同步**：effects／snippets／registry 三處一致，單處寫入半入庫禁止。
2. **validate/test**：改倉庫後 validate＋test 全綠才算入庫，紅燈擋下。
3. **candidate／預設分層**：未判 candidate 不進預設；不整批刪登記，篩選靠分層。
4. **登記前查重**：全庫查重（值＋語意），同值同義引用既有母體，不重複登記。
5. **證據分級**：E1–E4 誠實標記，歸納不洗白成量測。
6. **uid 引用與歸屬判定**：引用一律 nodeRef uid、查不到擋下；第一動作才是 fx，排版去 layout、物理去 formula、特殊場景去 scene。

不做決策、不判品味、不定首選——決策在 content-plan／art-director／motion-director，判決在使用者（taste-verdict）。

## 職責（2026-12-23 定版）

- **層**：factor-bank 實作倉庫
- **職責**：特效／元件／材質實作資料庫：31 FX 母體、645 公式、被調用播得出來
- **不做**：不做決策、不存配方理由、不存判決帳
- **輸入**：spec-truth 組裝計畫
- **輸出**：特效／元件／材質實作引用（fx: uid）
- **上下游**：上游：spec-truth；下游：引擎
- 管線：intent 意圖 → art-director 風格選 → spec-truth 骨架 → factor-bank 特效 → 引擎出貨 → taste-verdict 判決。原則：探索自由、出貨綁真值、判 A 才登記。

# factor-bank 動效倉庫

## 觸發與邊界
factor-bank 資料庫本體（特效+元件15類+材質3類，2026-12-23 由 art-director 移入登記）：effects/snippets/registry三處真相與validate/test。關鍵詞：factor-bank、動效倉庫。查詢走母體；入庫判定走 exemplar-lab/spec-truth 查重與 taste-verdict 判決。

## 工作流
1. 倉庫路徑 docs/examples/factor-bank 為別名）；寫入只經 material-lead 流程三處同步。
2. 改倉庫後 npm run validate && npm test；查詢走母體索引、統計走 index。
3. 備份與舊壓縮檔移出主工作區，不在倉庫囤過期副本。

## 完成定義
- [ ] validate/test exit0，三處檔案一致，總數與index統計相符。
- [ ] 結果 verdict 需要時記 `verdict-record --target factor-bank --pass|--fail --reason "一句話"`；fail 自動排 taste-verdict 缺口佇列。

## 紅線
- 單處寫入半入庫禁止。
- 倉庫數字以實查為準不寫死文件。

## 反面例子
- 手改effects.json不跑validate——紅燈才發現。
- 備份塞倉庫主目錄——移出。

## 上下游介面
- 上游：material-lead 入庫
- 下游：index
- 總入口：`factor-bank`；舊名別名見 NAMES.md 與 list。
- 枝狀索引：`factor-bank tree [--depth 0..5|--full] [--cat 類別] --json`、`factor-bank branch <類別|子類|效果id|公式id|配方id|cold> --json`；主幹核心450→11分支→105細枝→枝葉1200，側枝750、冷枝207標記，公式掛葉、配方掛分支、色票掛根部。
