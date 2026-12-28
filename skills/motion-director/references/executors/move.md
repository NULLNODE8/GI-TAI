# motion-director 執行者參考：move（移動）

涵蓋第一動作：**懸停、拖曳、捲動**。

## 執行邊界

- 捲動揭曉歸「捲動」，不歸 `enter`（使用者動作優先）。
- 涉及真實物理彈性／阻尼公式者，先查 `formula` 節點既有 `uid`，不憑空猜測常數。

## 硬性規格

- 僅限動畫化 `transform` 與 `opacity`，禁止動畫化 layout 屬性（`top` / `left` / `width` / `height` / `margin`）。
- 捲動類效果須配合離屏暫停，避免整頁重繪掉幀。
- 懸停回饋屬 UI 互動，時長控制在 `140–240ms`；拖曳須即時跟手，放手後收斂靜止。
- 必須支援 `prefers-reduced-motion: reduce`（停用視差與連續位移，保留可讀終態）。

## 回交必附

- 捲動／拖曳／懸停各自觸發區間與 `carrier` / `velocity` 銜接紀錄。
- 確認未觸發 layout thrashing 與 reduced-motion 行為截圖或紀錄。
