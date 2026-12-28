# spec-truth Schema 與查詢速查表

## 1. spec-truth 節點必填核心欄位

新登記或修改任何 `layout` / `fx` / `mod` / `formula` 節點時，結構須符合以下契約（散文只留 `note`，不可當參數來源）：

```json
{
  "uid": "fx:clip-reveal",
  "canonicalId": "clip-reveal",
  "home": "fx",
  "mother": "enter",
  "grade": "candidate",
  "durationMs": 600,
  "capacity": {
    "axis": "item",
    "sweet": 1,
    "soft": 2,
    "hard": 3,
    "overflowAction": "downgrade-to-intensity-1",
    "evidence": "E4"
  },
  "tokens": ["token:motion-narrative-base"],
  "gates": ["prefers-reduced-motion", "transform-opacity-only"],
  "evidence": "E4",
  "note": "僅供人類閱讀的簡短說明"
}
```

## 2. 容量六欄合約（`capacity`）

- `axis`：五值之一（`item` / `row` / `col` / `cell` / `line`）。
- `sweet`：最佳舒適值；`soft`：可接受上限；`hard`：硬天花板（必須滿足 `sweet <= soft <= hard`）。
- `overflowAction`：超過 `hard` 時的改對映方式（嚴禁硬塞）。
- `evidence`：該容量數字的證據來源等級（`E1`–`E4`）。

## 3. 證據等級對照（`evidence`）

| 等級 | 定義 | 使用限制 |
|---|---|---|
| `E1` | 凍結紅線（`art-director`）或官方權威標準 | 最高優先權，不可被低等級覆寫 |
| `E2` | 讀取原始碼規格或成熟設計系統正本 | 可直接採用為基準參數 |
| `E3` | 經實際渲染／瀏覽器／真機量測之數據 | 驗收與調參依據 |
| `E4` | 模型歸納或尚未實測之提案猜測 | **必須明標 `E4`**，不可冒充已定版；交付時回報 `E4 段 / 總段` 比例 |

## 4. 常用 spec-truth 相關查詢與驗證指令

- 查版面語意 Token：`spec-truth list art-director-tokens`
- 查內容角色與同步點：`spec-truth list content`
- 查動效母群與查重：查 `skills/factor-bank/SKILL.md` 母體與查重邏輯
- 查公式庫現成節點：查詢 `node:formula-*`（查不到才自寫並標 `E4`）
- 查蒸餾入庫門禁：`node docs/distill-gate.mjs`
- 查組頁銜接縫門禁：執行 `spec-truth validateSeams`（併同 `web-builder` `wfs.mjs validate`）
