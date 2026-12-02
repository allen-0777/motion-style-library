# 12｜UI／通知／對話泡泡／SaaS 介面（含 3D 立體字）（UI / Widget / Chat Bubble / SaaS (incl. 3D type)）

> 用手機介面元件說故事：通知膠囊、聊天泡泡、widget、SaaS 柔和漸層卡片。

![UI／通知／對話泡泡／SaaS 介面（含 3D 立體字） 預覽](../examples/12-ui-widget-chat/preview.gif)

- **Mografy 難易度**：中（★★☆☆☆，作者判斷，未必實測）
- **整併自**：IG/FB/TikTok S7、X 風格 9；X 風格 5（3D 立體字／超現實合成）因同屬「偏介面／偏品牌的 2.5D 質感」併入並註明
- **範例碼**：[`examples/12-ui-widget-chat/`](../examples/12-ui-widget-chat/)（自製，MIT）
- **資料性質**：以下多為文字與連結歸納，未必親眼看過成片；標「（建議）」「（歸納）」者是整理者的判斷，非來源原話。

## 視覺特徵

- 手機系統色盤（白底或深色模式）；常見元件：音樂播放器、日曆、天氣卡、聊天泡泡、通知橫幅（Olaf Motion）。
- 手法：通知膠囊展開成卡片、widget 變形成功能面板、計數滾動、圓環填滿、開關切換。
- 對話泡泡：泡泡一個個出現加「對方輸入中」三點；最多約 40 則、一則 280 字內（Editor Hub）；放畫面上方或中間，避免被 App 介面蓋住最後一則。
- SaaS 介面（X 風格 9）：柔和漸層大色塊輪流換底，或奶油底搭 bento 卡片格；圓潤無襯線、膠囊按鈕、微光描邊。
- （併入）3D 立體字：厚實圓角 3D 字，常配飽和橘紅／霓虹粉紫，字會彈簧晃動、散成粒子或與人物互動；Mografy 無真 3D，只能用多層陰影＋倒影做 2D 偽 3D，效果有限，**不列優先**。

## 配色與字體建議

系統白／深色模式＋一個品牌色；SaaS 版用藍紫、珊瑚粉、鈷藍輪流換底。字體：系統無襯線（中文用黑體即可），圓潤中等字重。

## 動態節奏

每個詞約 1–2 秒、漸層底色呼吸變化；元件縮放、卡片推疊；聊天泡泡逐則出現。

## 轉場

底色漸變、元件縮放、卡片推疊、淡入淡出（節制）。

## 音效

（建議）訊息「叮」、通知聲——是這個風格最能加分的地方。

## 適合題材

資安事件、詐騙簡訊、App 功能、聊天型故事、新聞的「事件經過」、工具介紹。

## 來源連結（GitHub star 數查詢日：2026-12-02，會變動）

| 來源 | 連結 | 備註 |
|---|---|---|
| Olaf Motion 2026 社群動畫趨勢 | <https://olafmotion.com/trends-inspiration/social-media-animation-trends-2026/> | 已讀全文（Widget 與 Glass 兩節） |
| Editor Hub 文字訊息影片 | <https://editor-hub.com/blog/how-to-make-a-text-message-video> | 已讀全文 |
| 31 Agency 金融 App Reel 案例 | <https://www.31-agency.com/en/projects/fintech-app-quick-question> | 僅讀搜尋摘要 |
| X：@afterstoic（SaaS 動畫） | <https://x.com/afterstoic/status/2120727031721898309> | 6 讚，互動低，僅風格佐證 |
| X：@e1genqq（bento 元件看板；清單宣傳貼） | <https://x.com/e1genqq/status/2122081757101223992> | 300 讚；是工具清單宣傳，不是單一作品 |
| X：@humzaakhalid（3D 立體字教學） | <https://x.com/humzaakhalid/status/2107399283121209708> | 378 讚；教學型貼文 |
| X：@tokyo_Valentine（3D 字＋人物） | <https://x.com/tokyo_Valentine/status/2094802388637167642> | 243 讚 |
| Vincentwei1021/mg-styles-15 | <https://github.com/Vincentwei1021/mg-styles-15> | ⭐4,354｜MIT｜3D Render 等參考 |

> 廠商部落格的數據為廠商自己的說法，未驗證；標「僅讀搜尋摘要」者沒有開過原頁。完整清單見 [sources.md](../sources.md)。

## Mografy 實作要點（建議；除特別標註外未逐項實測）

- **手機 UI 一律自己畫**，不要做 Meta／Apple／LINE 等官方介面的相似品；泡泡與通知用圓角矩形加文字即可。
- 聊天泡泡逐則出現時，泡泡本身就是字幕，不要再疊一層字幕；放在安全區內。
- 毛玻璃需自製近似（見 06）；漸層底色可用兩色線性漸層加時間插值。
- 涉及真實事件時，姓名、地址、帳號等一律遮蔽或虛構。
- 共通：直式 1080×1920、30 fps；標題與字幕放安全區內（見 [README](../README.md#平台安全區與長度速查)）；音樂自製、不用有版權的歌。
- 對應範例：[`examples/12-ui-widget-chat/`](../examples/12-ui-widget-chat/)

## 授權提醒

不要照抄官方 UI（Videotto 與 Editor Hub 都有提醒）。3D 字範例多為 AI 生成合成，只當風格觀察。

只放連結與自己寫的描述；不複製他人影片、圖片或程式碼；若要引用風格，只寫「受某風格啟發」並自行繪製。
