# 02｜扁平向量／貼紙／白板手繪 Explainer（Flat Vector / Sticker / Whiteboard）

> 實色塊、圓潤造型、輕微回彈；貼紙彈入、白板一筆一筆畫出來。

![扁平向量／貼紙／白板手繪 Explainer 預覽](../examples/02-flat-vector-explainer/preview.gif)

- **Mografy 難易度**：容易（★☆☆☆☆，作者判斷，未必實測）
- **整併自**：GitHub 2.2、IG/FB/TikTok S5（白板／手繪／線稿）與 S6（扁平向量＋固定角色）
- **範例碼**：[`examples/02-flat-vector-explainer/`](../examples/02-flat-vector-explainer/)（自製，MIT）
- **資料性質**：以下多為文字與連結歸納，未必親眼看過成片；標「（建議）」「（歸納）」者是整理者的判斷，非來源原話。

## 視覺特徵

- 實色填滿、少量或無外框；可用兩個點綴色，加漸層網點做光影（BB-Video `grain`：暖白底、珊瑚紅與海軍藍、顆粒狀陰影）。
- 圓潤粗黑體；形狀帶輕微過衝（overshoot）彈出、貼紙彈入、色塊在拍點上切換。
- 白板／線稿：白底黑線加紅色或單一強調色，筆畫一筆一筆畫出；另可疊「螢光筆劃過、紅圈、箭頭」手繪標註層，是對抗 AI 平滑感的低成本技巧（FontMirror）。
- 固定角色／吉祥物最有辨識度，但角色必須自己設計。

## 配色與字體建議

暖白或奶油底、一個主色（例如橘）加一個輔色；純色塊，無漸層或僅極輕微。字體：圓潤黑體；白板類可搭手寫感字體（注意字型授權）。

## 動態節奏

剛體裝配（cut-out／關節部件）比逐格穩定，短片多用前者。彈出帶輕微過衝；白板用描邊動畫（SVG path 的 stroke-dashoffset 概念）做「畫出來」。

## 轉場

色塊 snap 切換；一個形狀變形成下一個（Shape Morph）；擦掉重畫或畫面平移。

## 音效

（建議）彈跳 pop、貼紙貼上聲、輕快木琴或撥弦；筆劃沙沙聲要很輕，否則像廉價白板片。

## 適合題材

金融科技、消費性 App、教育、概念解釋、流程與步驟、「手機裡有什麼」之類的拆解。

## 來源連結（GitHub star 數查詢日：2026-12-02，會變動）

| 來源 | 連結 | 備註 |
|---|---|---|
| Vincentwei1021/mg-styles-15 | <https://github.com/Vincentwei1021/mg-styles-15> | ⭐4,354｜MIT｜15 種風格各一支成片，含提示詞與原始碼（Flat Vector、Sticker Explainer、Shape Morph、Line Art） |
| bangtutorial/bang-motion | <https://github.com/bangtutorial/bang-motion> | ⭐3,418｜MIT｜Flat vector illustration、Flat pop、Cartoon collage |
| BubbleBrainBB/BB-Video | <https://github.com/BubbleBrainBB/BB-Video> | ⭐243｜MIT｜`grain`、`storybook`、`cutout`、`whiteboard` |
| reactvideoeditor/remotion-templates | <https://github.com/reactvideoeditor/remotion-templates> | ⭐310｜授權未標示｜僅看 README 目錄 |
| Arigato 2D 動畫風格 | <https://www.arigatovideos.com/blog/2d-animation-styles/> | 已讀全文（Whiteboard、Line art、Flat vector、Character animation） |
| WhiteboardAnimation.ai 社群短影音範例 | <https://whiteboardanimation.ai/zh-tw/examples/social> | 廠商頁，已讀全文 |
| 專案經理雜誌〈史荳芮〉 | <https://www.pm-mag.net/Article/article_content.aspx?Tid=1085> | 僅讀搜尋摘要，未看到畫面 |

> 廠商部落格的數據為廠商自己的說法，未驗證；標「僅讀搜尋摘要」者沒有開過原頁。完整清單見 [sources.md](../sources.md)。

## Mografy 實作要點（建議；除特別標註外未逐項實測）

- 全部用 Canvas 向量形狀（圓角矩形、圓、path）自繪；不要使用他人插畫或吉祥物。
- 白板描邊：用 path 長度與 dash 位移對應時間，逐段畫出；手繪標註層（螢光筆、圓圈、箭頭）是最划算的加分項。
- 彈性緩動請自行實作（Mografy 無 `ease.outBack`）。
- 共通：直式 1080×1920、30 fps；標題與字幕放安全區內（見 [README](../README.md#平台安全區與長度速查)）；音樂自製、不用有版權的歌。
- 對應範例：[`examples/02-flat-vector-explainer/`](../examples/02-flat-vector-explainer/)

## 授權提醒

mg-styles-15、bang-motion、BB-Video 為 MIT，但只當風格與結構參考，不搬運其成片、提示詞或原始碼。角色與插畫必須原創。

只放連結與自己寫的描述；不複製他人影片、圖片或程式碼；若要引用風格，只寫「受某風格啟發」並自行繪製。
