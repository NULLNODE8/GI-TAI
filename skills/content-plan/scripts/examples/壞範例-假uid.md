# 壞範例（故意假 uid，驗證器應擋下 exit 1）

## 頁面：測試頁

**Intent**：讓客人自己完成下單，全程不私訊店主。

商品照 `node:fake-card-xyz` 列出，購物車照 `node:bottom-bar` 固定底部。

**收斂標註**
- layout：`node:fake-card-xyz`／`node:bottom-bar`
- state：空車態
- validation：手機格式
- permission：客人只看自己的單
- sync：下單落 Sheet
- notification：下單寄店主
- strength：2
- exclude：不分頁
