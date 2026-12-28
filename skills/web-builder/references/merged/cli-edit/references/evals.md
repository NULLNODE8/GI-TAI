# cli-edit 觸發盲判（同模型自判，非跨模型）

應觸發：用 wfs CLI 讓 agent 接手建站編輯：init/add-section/set-slot/batch/diff/compile/export 全指令相關請求、關鍵詞命中。
近似不觸發：母索引 web-builder 的其他子職責（見 description 負邊界路由）。
自判：應觸發全中、近似查詢由負邊界導向鄰居。
