---
name: web-builder
description: 網站骨架組裝、編譯與 QA 出貨引擎。當內容總盤、art-director 版面與 motion-director 動效決策皆已就緒，需要用 CLI 建立或修改 project.json、編譯單檔成品並執行門禁與瀏覽器 QA 時使用。關鍵詞：組頁、骨架編譯、project.json、wfs.mjs、門禁 QA、web-builder。
---

> **GI-TAI v2 定位（2026-12-27）**：05 執行・只讀消費／組頁。架構正本 `docs/ARCHITECTURE.md`；與下文舊敘述衝突時以 v2 定位為準。

# web-builder — 組頁與編譯引擎

骨架先行、門禁擋出貨。測試全綠只代表規則通過，品味仍由使用者裁決。

## 前置門禁（缺一不組頁）

1. **motion-director 門禁**：組頁前須確認已收到 `motion-director` 動效決策（每段強度、第一動作、節奏，或明寫整站強度 `0` 與理由）；未交退回 `motion-director`。
2. **art-director 門禁**：版面層四站已由 `art-director` 驗收通過，所有引用皆有 `spec-truth` `uid`。
3. **實作規範**：進入前先讀 `docs/AGENT.md`，執行 `node wfs.mjs registry --json` 查元件指向，改既有專案先 `inspect <project.json> --json`，禁止憑記憶猜 ID 或手改成品 HTML。

## 邊界

- **做**：`wfs.mjs` CLI 建站、批次修改 `project.json`、編譯可離線開啟（`file://`）之單檔 HTML、執行 `validate` / `qa` / `doctor` 與匯出部署包。
- **不做**：自存骨架定義（引用 `spec-truth`）、養平行清單、未經使用者明說即執行真部署或真金流。

## 標準工作流

```bash
cd docs/examples/web-builder
node wfs.mjs list templates
node wfs.mjs init --template landing --name "我的站" --out project.json
node wfs.mjs add-section project.json --skeleton newsletter
node wfs.mjs set-slot project.json --section hero --slot title --value "新標題"
node wfs.mjs validate project.json --json
node wfs.mjs compile project.json out/
node wfs.mjs qa out/index.html project.json --browser --json
node wfs.mjs doctor project.json --json
node wfs.mjs export project.json deploy.zip
```

- 順序固定：先定骨架與插槽 → 填真文案內容 → 套動效；多步編輯用 batch 交易並看 diff。
- 新增骨架須四處齊備：實作、`registry` 中繼資料、門禁、測試。

## 驗收與退件條件

- `validate`、`validateSeams`（缺縫、假 carrier、硬切無理由、雙峰值）與 `qa --browser` 皆無紅燈才可交付。
- **web-builder 產出門禁**：成品段落須標註 `data-node` uid 並附 `web-builder-manifest`；掃到 `data-node` 為 `0` 即退回。
- 前後台共用資料須實測同步；未設真實 endpoint 不得假裝表單送出成功。
- 交付後附成品截圖交 `preflight` 自檢與 `postmortem` 沉澱。

## References（按需讀取）

- `references/merged/{registry-lookup,editor-canvas,cli-edit,quality-gate}/SKILL.md`：原併入之子規則，僅任務對應時讀取。
- `references/evals.md`：調整本支 `description` 後重測觸發時讀。
