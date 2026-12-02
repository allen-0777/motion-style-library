# 09｜水墨 sumi-e／手繪筆觸（Sumi-e Ink Wash / Hand-drawn Brush）

> 墨色濃淡、留白、朱紅印章、毛筆質感；霧氣、卷軸、水氣滲透的轉場。

![水墨 sumi-e／手繪筆觸 預覽](../examples/09-sumi-e-ink/preview.gif)

- **Mografy 難易度**：中到難（★★★★☆，作者判斷，未必實測）
- **整併自**：GitHub 2.9
- **範例碼**：[`examples/09-sumi-e-ink/`](../examples/09-sumi-e-ink/)（自製，MIT）
- **資料性質**：以下多為文字與連結歸納，未必親眼看過成片；標「（建議）」「（歸納）」者是整理者的判斷，非來源原話。

## 視覺特徵

- 墨黑的濃淡、紙白留白，加一點朱紅印章（Shanshui 的收尾是蓋印章後畫面化回紙面）。
- Beyondsumi 三種：Sumi Dark（黑白筆刷加鮮紅）、Sumi Light（深色色鉛筆）、Sumi Vector（程式畫的乾淨線條與彩繪天空）。
- 動作逐張繪製：一般動作每秒約 12 張、快動作約 24 張，不用變形或放大靜圖假裝動畫（Beyondsumi README）。

## 配色與字體建議

米白紙底、墨黑濃淡三階、朱紅一點。字體：書法感標題字體或 Noto Serif TC（注意字型授權），印章可用方形朱紅塊加反白字。

## 動態節奏

先下最深的墨，再逐步暈開；慢節奏、留白多。

## 轉場

霧氣、卷軸展開、水氣滲透、雪蓋過畫面（Shanshui 各場轉場）。

## 音效

Shanshui 配樂為古箏、簫、頌缽、風與水聲（README 描述）；（建議）Reel 也以自然音加輕樂器為主，自製。

## 適合題材

詩、歷史、哲思、慢節奏的故事、武俠氛圍。

## 來源連結（GitHub star 數查詢日：2026-12-02，會變動）

| 來源 | 連結 | 備註 |
|---|---|---|
| Leonxlnx/shanshui | <https://github.com/Leonxlnx/shanshui> | ⭐91｜MIT｜十幅山水，WebGL2＋Canvas2D 程式生成 |
| beyondtahir/beyondsumi | <https://github.com/beyondtahir/beyondsumi> | ⭐114｜授權 other |
| cloveric/claude-drawing-skill | <https://github.com/cloveric/claude-drawing-skill> | ⭐521｜MIT｜83 種程式畫風，含水墨 |
| acamposuribe/p5.brush | <https://github.com/acamposuribe/p5.brush> | ⭐1,535｜MIT｜p5.js 自訂筆刷 |
| TwentyfiveBTea/ink-wash-poster | <https://github.com/TwentyfiveBTea/ink-wash-poster> | ⭐70｜AGPL-3.0｜只看不引用 |
| DCtheTall/webgl-landscape | <https://github.com/DCtheTall/webgl-landscape> | ⭐6｜規模小，僅觀摩技法 |
| mharitsnf/Godot-Sumi-E-Shader | <https://github.com/mharitsnf/Godot-Sumi-E-Shader> | ⭐7｜MIT｜規模小，僅觀摩技法 |
| JohnHeibel/ClaudeAnimationBase | <https://github.com/JohnHeibel/ClaudeAnimationBase> | ⭐3,401｜MIT｜p5.js＋p5.brush 手繪卡通起始套件 |
| BubbleBrainBB/BB-Video | <https://github.com/BubbleBrainBB/BB-Video> | ⭐243｜MIT｜`ink`、`watercolour`、`pencil` |

> 廠商部落格的數據為廠商自己的說法，未驗證；標「僅讀搜尋摘要」者沒有開過原頁。完整清單見 [sources.md](../sources.md)。

## Mografy 實作要點（建議；除特別標註外未逐項實測）

- 可用多層半透明筆觸疊出濃淡；暈開效果用逐步擴大、透明度遞減的圓形或不規則 blob 近似；Mografy 的 `p5` extra 可做生成式筆刷（需實測）。
- 紙紋與墨暈需要細節才像，建議背景以靜態紙紋圖層（自行生成）搭動態筆觸。
- 直排中文可評估 `cjk` extra。
- 共通：直式 1080×1920、30 fps；標題與字幕放安全區內（見 [README](../README.md#平台安全區與長度速查)）；音樂自製、不用有版權的歌。
- 對應範例：[`examples/09-sumi-e-ink/`](../examples/09-sumi-e-ink/)

## 授權提醒

⚠ ink-wash-poster 為 AGPL-3.0：只看不引用，絕不複製其程式碼或素材（AGPL 具網路傳染性）。beyondsumi 授權為 other，只讀描述。

只放連結與自己寫的描述；不複製他人影片、圖片或程式碼；若要引用風格，只寫「受某風格啟發」並自行繪製。
