---
name: art-director
description: 極薄版視覺藝術總監技能：只守 5 條不翻車底線，並依頁面原型載入對應的 A 級標竿白模 HTML（exemplars/），避免寫死單一風格撞版，也避免無範例退回平庸。關鍵詞：版面設計、視覺品味、藝術總監。
---

# art-director — 藝術總監（極薄分流版）

**核心分工：`art-director` 不寫死色碼、不寫死單一版型、不靠長篇禁令教品味；具體美感一律從對應原型的 A 級標竿白模 HTML（`skills/exemplar-lab/exemplars/`）繼承。**

## 1. 開工前先做兩件事（缺一不可）

1. **讀標竿白模**：先判斷本頁原型（`group-buy-shop` / `memory-editorial` / `launch` / `ops-console` / `tool-utility` / `store` / `studio`），優先讀取 `skills/exemplar-lab/exemplars/<原型>.html` 的骨架、字級比例與材質語言，只替換 `:root` 語意色盤與本次內容。
2. **無對應標竿時的視覺人格聲明**：若尚無該原型標竿，先依題材提出一個具體印刷／空間人格（例：首爾潮牌訂購單、運動年鑑雜誌、工業規格說明書），**禁止退回「白底＋圓角灰框卡片＋黑膠囊按鈕」的外送表單平均值**。

選型正本在 `layout-lead/SKILL.md`（GRID 28 子體、`node:card#base`／`textLayout` 十一變體、電商 43 件、浮層 16 件），排法與卡片／電商／浮層選型查該檔，本入口不複述。

## 2. 五條不翻車底線（工程硬邊界）

1. **無真實全出血大圖，禁 `min-height: 70vh~100svh` 封面**：無圖時 Hero 必為 `height: auto`，靠內距自然撐開；頂部大字必用 `clamp()` 防右邊界裁切。
2. **無圖禁假色塊與空方框**：缺圖改用純文字排版、精準 SVG 結構圖或面階差分區，嚴禁空灰矩形與純色假圖框；印刷規格線框僅限印刷／票券題材例外（見第 5 條）。
3. **字體與斷行精度**：主標與數字必有材質反差（如粗黑大標配 `tabular-nums` 等寬數字）；中文標題用 `word-break: keep-all; text-wrap: balance;` 消滅孤字換行，標題與分類零 Emoji。
4. **spec-truth 與環境相容**：具 spec-truth 環境時對齊 `uid` 與 `data-node`；無 CLI 環境（如 Muse）集中使用 `:root` 語意變數，新提案標 `E4`。
5. **預設無邊框靠面階差與柔影，僅印刷線框／票券題材例外（2026-12-27 定版，強制）**：禁描邊、分隔線、硬邊偏移陰影（blur=0）與底線提示，改面階差／柔影（blur>0）／字重／間距；例外須使用者明確要求並標 `/* line-exempt: user-request */`（全文見 `qa-review` 第 5 條）。
