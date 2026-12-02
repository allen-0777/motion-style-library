# 04｜新聞快訊／紙拼貼／Vox 式編輯風（News Flash / Paper Collage / Editorial）

> 快訊標籤與標題條；米色紙底、螢光筆、橡皮章、來源標籤；Vox 式拼貼解說。

![新聞快訊／紙拼貼／Vox 式編輯風 預覽](../examples/04-news-collage-editorial/preview.gif)

- **Mografy 難易度**：中（★★☆☆☆，作者判斷，未必實測）
- **整併自**：GitHub 2.4、X 風格 4、IG/FB/TikTok S8（新聞快訊風）與 S9（拼貼／Lo-fi／紙質顆粒）
- **範例碼**：[`examples/04-news-collage-editorial/`](../examples/04-news-collage-editorial/)（自製，MIT）
- **資料性質**：以下多為文字與連結歸納，未必親眼看過成片；標「（建議）」「（歸納）」者是整理者的判斷，非來源原話。

## 視覺特徵

- 視覺新聞：黑底或米色紙底；螢光筆、紅色橡皮章、膠帶、圖釘；打字機字體引言加螢光筆劃過；粗黑體標題；圖片附來源標籤與署名；數字與時間用虛線註記帶出。
- Vox 式紙拼貼：米黃做舊紙紋，紅、芥末黃、深藍大色塊，人物為黑白雕版或剪貼；標籤字用襯線或粗黑體，螢光黃塗關鍵字。
- 新聞快訊：紅色「快訊」標籤＋深色或白色標題條、兩行標題、跑馬燈、時間日期標示（CapCut 圈常見疊層）。
- Lo-fi 質感：顆粒、撕紙邊、低幀率停格感（例 12 fps）、輕微偏位；顆粒只用 2–5% 透明度。

## 配色與字體建議

米色紙底＋黑字，點綴紅（橡皮章）與螢光黃；或深底＋白字＋紅標籤。字體：打字機等寬字（引言）、粗黑體標題、襯線標籤字。

## 動態節奏

一鏡到底的桌面平移與推近，鏡頭移動即轉場；紙片滑入、局部放大；每個畫面約 3–5 秒。標題條滑入、跑馬燈橫移。

## 轉場

鏡頭移動、紙片或元素推移、快切、水平推場。

## 音效

（建議）蓋章聲、紙張摩擦、打字機聲、短促新聞提示音（音量壓低）；音樂低調克制。

## 適合題材

新聞整理、事件時間軸、事實查核、歷史與人物解說。

## 來源連結（GitHub star 數查詢日：2026-12-02，會變動）

| 來源 | 連結 | 備註 |
|---|---|---|
| bangtutorial/bang-motion | <https://github.com/bangtutorial/bang-motion> | ⭐3,418｜MIT｜Visual journalism |
| BubbleBrainBB/BB-Video | <https://github.com/BubbleBrainBB/BB-Video> | ⭐243｜MIT｜`collage`、`newsreel`、`mystery` |
| Vincentwei1021/anything2explainer | <https://github.com/Vincentwei1021/anything2explainer> | ⭐3,810｜授權 other｜僅讀描述 |
| X：@adityawaslost（Vox 式紙拼貼） | <https://x.com/adityawaslost/status/2125190193540214884> | 320 讚 |
| X：@MrLarus（紙拼貼歷史解說） | <https://x.com/MrLarus/status/2076328854315032641> | 274 讚 |
| X：@Motionfly_co | <https://x.com/Motionfly_co/status/2074524770637365451> | 42 讚 |
| StockUnlimited 9:16 跑馬燈範本 | <https://www.stockunlimited.com/studio/animation/templates/news-ticker-lower-third-video> | 僅讀搜尋摘要 |
| Modisign 新聞跑馬燈疊層 | <https://modisign.app/overlays/news-ticker> | 僅讀搜尋摘要 |
| Velosofy 快訊跑馬燈 | <https://www.velosofy.com/template/breaking-news-ticker> | 僅讀搜尋摘要 |
| Flowi（Anti-AI texture） | <https://www.flowi.video/blog/motion-graphic-trends-2026/> | 已讀全文 |

> 廠商部落格的數據為廠商自己的說法，未驗證；標「僅讀搜尋摘要」者沒有開過原頁。完整清單見 [sources.md](../sources.md)。

## Mografy 實作要點（建議；除特別標註外未逐項實測）

- 紙紋底、色塊、標籤字、螢光筆劃過、虛線註記都是向量加簡單動畫；雕版人物要自繪，不要重現他人圖像或真實人物臉孔。
- 不要直接放未經確認的新聞原圖；改用自繪卡片或短引言截圖，並標「畫面來源」。搭配「資料來源」小字，不模仿特定電視台識別。
- 新聞與敏感題材建議用極簡字幕；Mografy 預設光暈會把米色底洗白，請把 `render.glow` 設 0。
- 共通：直式 1080×1920、30 fps；標題與字幕放安全區內（見 [README](../README.md#平台安全區與長度速查)）；音樂自製、不用有版權的歌。
- 對應範例：[`examples/04-news-collage-editorial/`](../examples/04-news-collage-editorial/)

## 授權提醒

拼貼風格常見做法是用 AI 生成的人物或雕版圖，風格庫只參考風格；自己做時素材必須原創。quote 截圖請控制在短引用並標示來源。

只放連結與自己寫的描述；不複製他人影片、圖片或程式碼；若要引用風格，只寫「受某風格啟發」並自行繪製。
