# 03｜資料視覺化／儀表板／資訊圖卡動態化（Data-viz Animation）

> 數字計數、長條競賽、折線畫出來；暗色儀表板；把圖文懶人包變成會動的字卡。

![資料視覺化／儀表板／資訊圖卡動態化 預覽](../examples/03-data-viz-animation/preview.gif)

- **Mografy 難易度**：容易（★☆☆☆☆，作者判斷，未必實測）
- **整併自**：GitHub 2.3、X 風格 8、IG/FB/TikTok S3（資訊圖卡動態化）與 S4（敘事式數據視覺化）
- **範例碼**：[`examples/03-data-viz-animation/`](../examples/03-data-viz-animation/)（自製，MIT）
- **資料性質**：以下多為文字與連結歸納，未必親眼看過成片；標「（建議）」「（歸納）」者是整理者的判斷，非來源原話。

## 視覺特徵

- 圖表用單一主色加灰階；深底（Manim 系）或乾淨白底；暗色儀表板則是近黑底配玫紅／洋紅霓虹加冷白細字標籤（X 風格 8）。
- 等寬或幾何無襯線數字，大數字用粗體，單位小一號。
- 資訊圖卡動態化：暖白底只用一個主色；一個數字→跳動計數、兩者比較→左右對照或長條、幾個步驟→逐條清單、一個觀念→大字卡加重點色、一段時間→時間軸（Videotto 對應表）。

## 配色與字體建議

底色加一個主色（例如暖白底＋橘），數字用強調色、其餘灰階；暗色版用近黑底＋單一霓虹色。字體：數字用等寬或粗體數字；中文標題用黑體。

## 動態節奏

折線自己畫出、長條增長、計數器從 0 跳到目標值；「慢慢堆張力、最後揭曉大數字」，而不是一次全出現。儀表板版每張圖表約 5–6 秒、連續滑動。每 3–5 秒換一個畫面。

## 轉場

以資料變化本身當轉場（長條變折線）；卡片推入／翻頁，同一支片維持同一種。

## 音效

（建議）計數時的連續 tick，揭曉時一個落定音；避免太多音效干擾旁白。

## 適合題材

數據新聞、金額與比例、榜單、財報、技術指標、名詞解釋、資安科普。

## 來源連結（GitHub star 數查詢日：2026-12-02，會變動）

| 來源 | 連結 | 備註 |
|---|---|---|
| 3b1b/manim | <https://github.com/3b1b/manim> | ⭐97,183｜MIT |
| ManimCommunity/manim | <https://github.com/ManimCommunity/manim> | ⭐43,234｜MIT |
| 3b1b/videos | <https://github.com/3b1b/videos> | ⭐11,571｜授權 other｜只當觀摩 |
| motion-canvas/motion-canvas | <https://github.com/motion-canvas/motion-canvas> | ⭐20,684｜MIT |
| motion-canvas/examples | <https://github.com/motion-canvas/examples> | ⭐1,180 |
| Jannchie/anichart.js | <https://github.com/Jannchie/anichart.js> | ⭐1,129｜MIT |
| dexplo/bar_chart_race | <https://github.com/dexplo/bar_chart_race> | ⭐1,455｜MIT |
| bchao1/chart-race-react | <https://github.com/bchao1/chart-race-react> | ⭐523｜MIT |
| hatemhosny/racing-bars | <https://github.com/hatemhosny/racing-bars> | ⭐133｜MIT |
| iart-ai/data-animation-skills | <https://github.com/iart-ai/data-animation-skills> | ⭐26｜MIT |
| BubbleBrainBB/BB-Video | <https://github.com/BubbleBrainBB/BB-Video> | ⭐243｜MIT｜`whiteboard`、`blueprint`、`map` |
| X：@CHIBIKURO_QnQ（50 秒動態資訊圖表） | <https://x.com/CHIBIKURO_QnQ/status/2112094340021678327> | 124 讚／115 轉發 |
| Flowi 2026 十大動態設計趨勢 | <https://www.flowi.video/blog/motion-graphic-trends-2026/> | 已讀全文 |
| Videotto 動態圖形指南（繁中） | <https://www.videotto.com/blog/motion-graphics-guide-zh-tw> | 廠商文章，已讀全文 |

> 廠商部落格的數據為廠商自己的說法，未驗證；標「僅讀搜尋摘要」者沒有開過原頁。完整清單見 [sources.md](../sources.md)。

## Mografy 實作要點（建議；除特別標註外未逐項實測）

- Mografy 附帶 `d3` extra 可做資料視覺化；簡單長條、折線、環形直接用 Canvas 即可。
- 數字與旁白、字幕必須完全一致；比例要誠實呈現（例如「3 / 487」不要畫成「大量」）。
- 寫成新聞時要標明資料來源與時間。地球與桑基圖偏重，不建議優先。
- 共通：直式 1080×1920、30 fps；標題與字幕放安全區內（見 [README](../README.md#平台安全區與長度速查)）；音樂自製、不用有版權的歌。
- 對應範例：[`examples/03-data-viz-animation/`](../examples/03-data-viz-animation/)

## 授權提醒

Manim 為 MIT，但 `3b1b/videos` 授權為 other，只當觀摩。若參考 Remotion 類範本，注意 Remotion 在 GitHub 顯示為非標準授權，商用前自行查證。

只放連結與自己寫的描述；不複製他人影片、圖片或程式碼；若要引用風格，只寫「受某風格啟發」並自行繪製。
