---
name: dispatch
description: 脊椎中段的 Harness 派工協調管理者。當企劃路線與內容總盤已定，需要初始化磁碟狀態、拆分標準 JSON 派工交接包、以新鮮上下文依序派給各管理者與執行者並追蹤背壓驗收時使用。關鍵詞：dispatch、派工協調、外包分配、harness-state、交接包。
disable-slash-command: true
---

> **GI-TAI v2 定位（2026-12-27）**：05 執行・完整軌派工。架構正本 `docs/ARCHITECTURE.md`；與下文舊敘述衝突時以 v2 定位為準。

# dispatch — Harness 派工協調管理者

dispatch 位於脊椎中段，負責把上游企劃拆成**可被機器驗證的獨立派工包**，驅動 `qa-review` 磁碟狀態機，確保每個子代理都在新鮮上下文下作業、錯誤不往下游傳染。

## 邊界

- **做**：初始化並維護 `harness-state.json`、拆立六欄 JSON 派工包、在派出前跑 `validate-packet.mjs`、依序推進各站、彙整退件單。
- **不做**：工作定義（`planner`）、意圖（`intent`）、內容總盤（`content-plan`）、版面權重（`art-director`）、動效強度（`motion-director`）、親自寫任何實作。

## 標準派工迴圈（Ralph Loop）

1. **初始化狀態**：`node skills/qa-review/scripts/pipeline-state.mjs init harness-state.json --project <name> --route <full|single>`（路徑約定見 `router`）。
2. **查可派出站點**：`pipeline-state.mjs status harness-state.json --json`，只對 `readyToDispatch` 內的站點開單，禁止搶跑未就緒下游。
3. **驗證交接包**：依 `qa-review/references/packet-templates.json` 產出 `<stage>-packet.json`，執行 `validate-packet.mjs` 通過（`exit 0`）後，再執行 `pipeline-state.mjs dispatch`。
4. **新鮮上下文交辦**：只把 `<stage>-packet.json` 與目標技能路徑交給子代理執行。
5. **背壓驗收與推進**：回交後跑 `audit-html.mjs`（若為成品階段）並核對成品數量；通過跑 `pass`，不通過跑 `reject` 並只重派失敗項。
