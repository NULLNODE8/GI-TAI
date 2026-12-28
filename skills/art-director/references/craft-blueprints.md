# art-director 分原型構圖藍圖（無圖與有圖嚴格分離）

> **選用守則**：沒有全出血攝影大圖、或題材屬於 `group-buy-shop` / `tool-dashboard` 時，**一律使用藍圖 A（`.compact-hero`）**；只有具備真實全出血照片的 `editorial-memory-wall` 才允許使用藍圖 B（`.cover-hero`）。

## 藍圖 A：無圖／電商開團／工具型緊湊首屏（預設安全版，零空黑洞）

```css
.compact-hero {
  height: auto;
  padding: clamp(24px, 4vw, 48px) clamp(16px, 4vw, 32px) clamp(20px, 3vw, 32px);
  background: var(--bg);
  color: var(--ink);
  border-bottom: 1px solid var(--hairline);
}
.compact-hero__brand {
  font-size: clamp(13px, 2vw, 15px);
  letter-spacing: 0.08em;
  max-width: 100%;
  overflow-wrap: break-word;
  color: var(--ink-muted);
}
.compact-hero__title {
  font-size: clamp(1.75rem, 5vw, 3rem);
  line-height: 1.15;
  letter-spacing: -0.025em;
  margin: 0.5rem 0 0.75rem;
  max-width: 100%;
}
.compact-hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  color: var(--ink-muted);
}
```
> 電商開團頁在 `.compact-hero` 結束後**立刻接上第一組商品卡片與價格**，確保手機 390×844 第一屏同時看得見開團標題、結團資訊與商品。

## 藍圖 B：有真實全出血大圖的雜誌封面（僅限 `editorial-memory-wall` 且有真圖）

```css
.cover-hero {
  position: relative;
  min-height: 76svh;
  display: grid;
  align-content: end;
  padding: clamp(1.5rem, 5vw, 4rem);
  overflow: hidden;
  background: var(--surface-peak);
  color: var(--ink-on-peak);
}
.cover-hero__media {
  position: absolute; inset: 0;
  width: 100%; height: 100%; object-fit: cover; object-position: center 22%;
}
.cover-hero__scrim {
  position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.12) 0%, rgba(0, 0, 0, 0.45) 55%, rgba(0, 0, 0, 0.88) 100%);
}
.cover-hero__content { position: relative; z-index: 1; max-width: 18ch; }
.cover-hero__title {
  font-size: clamp(2.4rem, 7vw, 5.2rem);
  line-height: 1.02;
  letter-spacing: -0.03em;
  margin: 0 0 0.75rem;
}
```

## 藍圖 C：緊湊編輯目錄列（取代冗長大圖瀑布流）

```css
.archive-row {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) 72px;
  gap: 1rem;
  align-items: center;
  padding: 1.1rem 0;
  border-top: 1px solid var(--hairline);
}
.archive-row__date {
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  color: var(--ink-muted);
}
.archive-row__thumb {
  width: 72px; height: 54px;
  object-fit: cover;
  border-radius: 2px;
}
/* 圖片載入失敗時直接隱藏縮圖並讓文字佔滿，絕不留空白方塊 */
.archive-row--no-img { grid-template-columns: 52px minmax(0, 1fr); }
```

## 藍圖 D：細緻捲軸（避免行動端與深淺背景突兀白條）

```css
html { scrollbar-width: thin; scrollbar-color: var(--hairline) transparent; }
::-webkit-scrollbar { width: 4px; height: 4px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--hairline); border-radius: 2px; }
```
