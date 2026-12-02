# 06｜玻璃擬態／Aurora／液態（Glassmorphism / Aurora / Liquid）

> 半透明模糊卡片、光暈漸層、液態形變；蘋果 Liquid Glass 質感。

![玻璃擬態／Aurora／液態 預覽](../examples/06-glassmorphism-liquid/preview.gif)

- **Mografy 難易度**：中到難（★★★★☆，作者判斷，未必實測）
- **整併自**：GitHub 2.6、X 風格 6、IG/FB/TikTok S7 的玻璃質感部分
- **範例碼**：[`examples/06-glassmorphism-liquid/`](../examples/06-glassmorphism-liquid/)（自製，MIT）
- **資料性質**：以下多為文字與連結歸納，未必親眼看過成片；標「（建議）」「（歸納）」者是整理者的判斷，非來源原話。

## 視覺特徵

- 深色漸層底、柔和光暈；卡片半透明加背景模糊與細亮邊（mg-styles-15 的 Aurora & Glassmorphism）。
- X 上高互動作品：高對比黑白加一抹飽和藍、玻璃球、傾斜卡片、故障色線；或白底上柔和的藍色絲帶（液態動態）。
- 字體乾淨無襯線，字重偏細到中等；粗大字搭玻璃球也常見。

## 配色與字體建議

深藍紫漸層底＋青／粉光暈；或白底＋單一飽和藍。字體：Noto Sans TC Light–Medium。

## 動態節奏

慢、緩進緩出、光暈緩慢漂移；液態版連續流動變形；Grainy gradient 會加細顆粒。

## 轉場

鏡頭穿過發光形狀、圖層展開、形變、液態推移。

## 音效

（建議）柔和的合成器長音、輕微氣流聲。

## 適合題材

AI、科技產品、創作工具、品牌片頭、抽象背景；資訊量低，較適合當氛圍層。

## 來源連結（GitHub star 數查詢日：2026-12-02，會變動）

| 來源 | 連結 | 備註 |
|---|---|---|
| rdev/liquid-glass-react | <https://github.com/rdev/liquid-glass-react> | ⭐6,851｜MIT｜網頁元件，只觀察折射與高光呈現 |
| Kyant0/AndroidLiquidGlass | <https://github.com/Kyant0/AndroidLiquidGlass> | ⭐4,912｜Apache-2.0 |
| miketromba/css.glass | <https://github.com/miketromba/css.glass> | ⭐458｜Glassmorphism CSS 產生器 |
| JUNGHERZ/GlassKit | <https://github.com/JUNGHERZ/GlassKit> | ⭐20｜MIT |
| Vincentwei1021/mg-styles-15 | <https://github.com/Vincentwei1021/mg-styles-15> | ⭐4,354｜MIT｜Aurora & Glassmorphism、3D Render、Liquid Motion |
| X：@creativecloudjp（玻璃液態球） | <https://x.com/creativecloudjp/status/2108029620083736807> | 576 讚（Adobe 日本帳號轉介作品） |
| X：@studiobakers（blue liquid motion） | <https://x.com/studiobakers/status/2102735984244981869> | 425 讚 |
| Uppbeat 玻璃動畫分類 | <https://uppbeat.io/motion-graphics/category/animations/liquid-glass-animations> | 僅讀搜尋結果 |

> 廠商部落格的數據為廠商自己的說法，未驗證；標「僅讀搜尋摘要」者沒有開過原頁。完整清單見 [sources.md](../sources.md)。

## Mografy 實作要點（建議；除特別標註外未逐項實測）

- 背景模糊在 Canvas 算繪成本較高，需先實測；可用「預先模糊的漸層圖層＋半透明白色卡片＋細亮邊」近似，不做真折射。
- 漸層絲帶、blob 形變可用 Canvas 近似；真實玻璃折射、液態模擬很難，勿列為優先。
- Mografy 預設 glow 會洗白淺色背景，需設 `render.glow` 0 後自行畫光暈。
- 共通：直式 1080×1920、30 fps；標題與字幕放安全區內（見 [README](../README.md#平台安全區與長度速查)）；音樂自製、不用有版權的歌。
- 對應範例：[`examples/06-glassmorphism-liquid/`](../examples/06-glassmorphism-liquid/)

## 授權提醒

liquid-glass-react 等為網頁元件，只觀察效果。注意：Apple 的 Liquid Glass 為其設計語彙，做類似質感請避免仿製 Apple 或任何官方 UI 的商標與介面。

只放連結與自己寫的描述；不複製他人影片、圖片或程式碼；若要引用風格，只寫「受某風格啟發」並自行繪製。
