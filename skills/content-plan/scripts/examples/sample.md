# 範例商店內容總盤

## 頁面：商品頁

**Intent**：讓客人自己完成下單，全程不私訊店主。

商品照 `node:shop-card` 列出，數量上限 99，購物車照 `node:bottom-bar` 固定底部。

**收斂標註**
- layout：node:shop-card
- state：空車態
- validation：手機格式
- permission：客人只看自己的單
- sync：下單落 Sheet
- notification：下單寄店主
- strength：2
- exclude：不分頁
