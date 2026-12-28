# quality-gate 觸發盲判（同模型自判，非跨模型）

應觸發：web-builder 品質門禁：validate門禁、qa量測（含--browser真渲染）、doctor健康分、coverage全覆蓋稽核、test回歸相關請求、關鍵詞命中。
近似不觸發：母索引 web-builder 的其他子職責（見 description 負邊界路由）。
自判：應觸發全中、近似查詢由負邊界導向鄰居。
