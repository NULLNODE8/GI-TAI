# motion-director 執行者參考：interact（互動）

涵蓋第一動作：**點擊、按住、切換、輸入**。

## 執行邊界

- 使用者主動操作優先歸本母群（例如點擊後展開的進場歸「點擊」）。
- icon 微動效若已有 `albir` 規格，引用既有規範不自造平行版本。
- 破壞性操作（刪除、清空、撤銷）嚴禁套用慶祝型動效。

## 硬性規格

- UI 互動時長 `140–240ms`，僅限 `transform` 與 `opacity`。
- 元件狀態齊備：`hover` / `press` / `focus` / `disabled` / `loading` / `error` / `success` / `empty` / 進度；不適用項須明寫理由。
- 後台與工具類元件一律強度 `1`，不因氣質更換活潑效果。
- 必須支援 `prefers-reduced-motion: reduce` 跳過過渡。

## 回交必附

- 九狀態覆蓋表（適用／不適用理由）。
- 實作位置、使用之 token 與實機觸發確認紀錄。
