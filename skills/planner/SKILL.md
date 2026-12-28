---
name: planner
description: 完整軌總控與工作定義技能。當通過 router 第一原則後，需要明確定義本次交付物、輸入基準、不要什麼、驗收量法，並決定走完整完整軌、單站修改還是自由發揮路線時使用。關鍵詞：完整軌、總控、工作定義、路線選擇、planner。
---

> **GI-TAI v2 定位（2026-12-27）**：01 入口・僅完整軌。架構正本 `docs/ARCHITECTURE.md`；與下文舊敘述衝突時以 v2 定位為準。

# planner — 完整軌總控

總控負責在開工前把「這次工作是什麼」講清楚並選定路線，不代做任何站內決策。定義以外的實作全面外包，交接與驗收遵循 `qa-review`。

## 開工前必寫：工作定義七項

缺項先補齊再開工，禁止邊做邊猜：

1. **交付物**：成品形式、輸出路徑、目標對象。
2. **輸入基準**：逐件列出資料與參考；只有主題時以假數據補滿並標示範。
3. **路線**：完整完整軌／單站／自由發揮，並寫選擇理由。
4. **不要什麼**：逐項明列並附理由。
5. **完成定義**：指回正本 `docs/完整軌完成定義.md`。
6. **驗收量法**：每站驗收工具與通過數字。
7. **成本回報**：交付附估計 token 與時間（明標估計）。

## 路線選擇

- **完整完整軌**：新站、整站重做、含前後台或需沉澱判決；全站序端到端驗收。
- **單站**：既有網站局部修改（換排版、補後台、改動效）；只走相關站並明列跳過站別與理由，仍照端到端驗收成品。
- **自由發揮**：品味試作、對照組或使用者明說不走管線；不記 ledger，交付明標自由發揮。
- 拿不準時預設走**完整完整軌**，降路線須附理由。

## 完整完整軌站序

`router`（搜尋克隆）→ `planner`（定義與路線）→ `intake`（收件整理）→ `intent`（意圖定版）→ `content-plan`／`admin-plan`（內容與後台總盤）→ `dispatch`（派工協調）→ `copy-headline`／`copy-ui`（文案）→ `art-director`（版面分配與紅線）→ `motion-director`（動效分配）→ `web-builder`（組頁編譯）→ `live-proof`（必要時渲染畫布）→ `preflight`（交付前自檢）→ `taste-verdict`（使用者品味判決）→ `postmortem`（沉澱）。

## 總控門禁與回饋迴圈

- **前置門禁**：做新網站必先過 `router`，未過直接組頁視為跳站。
- **邊界必讀**：`content-plan`、`art-director`、`motion-director` 決策前必跑各自 ledger `boundary` 取得 `boundary-token` token，沉澱只記邊界（反模式與否決理由），不記好選擇防固化。
- **退回機制**：任一站交接物不符站序或成品未實測通過，直接退回該站修正，不在總控層代修；只引用 `uid` 沒真跑組頁不算經過 `web-builder`。
- **猜測揭露**：未實測項明標未驗，推測項逐項標 `E4` 並將缺口排 `taste-verdict 缺口佇列`。

## 外部依賴與 References

- 外部依賴：`docs/examples/{content-plan,art-director,motion-director}-ledger/`、`docs/完整軌完成定義.md`、`spec-truth`、`factor-bank`。
- `references/站序與交接.md`：核對各站交接物與驗收細項時讀。
- `references/evals.md`：調整本支 `description` 後重測觸發時讀。
