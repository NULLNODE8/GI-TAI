# motion-director 高質感動效物理配方（直接套用，拒絕廉價 fade-up）

## 1. 核心曲線變數（取代所有原生 `ease`）

```css
:root {
  --ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1);   /* 敘事進場、幕布展開 */
  --ease-tactile: cubic-bezier(0.22, 1, 0.36, 1);    /* 按鈕、懸停微回饋 */
  --dur-ui: 180ms;
  --dur-reveal: 720ms;
}
```

## 2. 遮罩逐行標題進場（Masked Line Reveal）

```css
.line-mask { display: block; overflow: hidden; }
.line-inner {
  display: block;
  transform: translateY(108%);
  transition: transform var(--dur-reveal) var(--ease-expo-out);
  transition-delay: var(--d, 0ms);
}
.is-ready .line-inner { transform: translateY(0); }
```
> 錯峰節奏：第 1 行 `--d: 60ms`、第 2 行 `--d: 130ms`、副文 `--d: 220ms`，整段在 `1s` 內俐落收尾。

## 3. 圖片幕布展開 ＋ 內層逆縮放（Curtain + De-Zoom）

```css
.curtain {
  overflow: hidden;
  clip-path: inset(100% 0 0 0);
  transition: clip-path 800ms var(--ease-expo-out) 180ms;
}
.curtain img {
  transform: scale(1.12);
  transition: transform 950ms var(--ease-expo-out) 180ms;
}
.is-ready .curtain { clip-path: inset(0 0 0 0); }
.is-ready .curtain img { transform: scale(1); }
```

## 4. 觸感按鈕微互動（零陰影膨脹、零 `transition: all`）

```css
.btn-primary {
  display: inline-flex; align-items: center; gap: 0.6em;
  transition: transform var(--dur-ui) var(--ease-tactile),
              opacity var(--dur-ui) var(--ease-tactile);
}
.btn-primary .arrow {
  transition: transform var(--dur-ui) var(--ease-tactile);
}
.btn-primary:hover .arrow { transform: translateX(4px); }
.btn-primary:active { transform: scale(0.97); }
```

## 5. 必備無障礙降級（缺一即退件）

```css
@media (prefers-reduced-motion: reduce) {
  .line-inner, .curtain, .curtain img, .btn-primary, .btn-primary .arrow {
    transition: none !important;
    transform: none !important;
    clip-path: none !important;
  }
}
```
