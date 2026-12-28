# verdict-stats 觸發盲判（同模型自判，非跨模型）

應觸發：查詢 taste-verdict 帳本統計：總數、pass/fail、依類型分佈與記錄清單相關請求、關鍵詞命中。
近似不觸發：母索引 taste-verdict 的其他子職責（見 description 負邊界路由）。
自判：應觸發全中、近似查詢由負邊界導向鄰居。
