# 08｜像素／終端機／ASCII／科幻 HUD（Pixel / Terminal / ASCII / HUD）

> 黑底綠或琥珀字、游標閃爍、像素精靈、HUD 框線描繪。

![像素／終端機／ASCII／科幻 HUD 預覽](../examples/08-pixel-terminal-hud/preview.gif)

- **Mografy 難易度**：容易（★☆☆☆☆，作者判斷，未必實測）
- **整併自**：GitHub 2.8
- **範例碼**：[`examples/08-pixel-terminal-hud/`](../examples/08-pixel-terminal-hud/)（自製，MIT）
- **資料性質**：以下多為文字與連結歸納，未必親眼看過成片；標「（建議）」「（歸納）」者是整理者的判斷，非來源原話。

## 視覺特徵

- 黑底綠或琥珀字、有限色盤（像素）；青藍高光的 HUD 框線（Cyberpunk HUD／FUI）。
- 等寬字、點陣字；游標閃爍。
- 像素特效以完整動作演出（蓄力、出招、收招）；HUD 框線描繪出現。

## 配色與字體建議

近黑底＋螢光綠／琥珀／青藍；字體：等寬字（中文可混用思源黑體＋等寬英數）、點陣字（注意授權）。

## 動態節奏

逐字打出、一格一格的 sprite 動畫、HUD 框線描繪；整體節奏偏機械。

## 轉場

硬切、掃描線擦除（歸納）。

## 音效

（建議）8-bit 嗶聲、鍵盤打字聲；BB-Video 的 pixel 樣式提到 chiptune。

## 適合題材

資料工程、資安、駭客、程式入門梗；對工程師族群最容易有共鳴。

## 來源連結（GitHub star 數查詢日：2026-12-02，會變動）

| 來源 | 連結 | 備註 |
|---|---|---|
| patch-gg/pixelfx | <https://github.com/patch-gg/pixelfx> | ⭐10,507｜MIT｜244 個像素特效（僅讀描述） |
| aseprite/aseprite | <https://github.com/aseprite/aseprite> | ⭐41,304｜像素動畫編輯器（授權請自行查證） |
| Orama-Interactive/Pixelorama | <https://github.com/Orama-Interactive/Pixelorama> | ⭐11,278｜MIT |
| piskelapp/piskel | <https://github.com/piskelapp/piskel> | ⭐13,037｜Apache-2.0 |
| arwes/arwes | <https://github.com/arwes/arwes> | ⭐7,576｜MIT｜科幻 UI 框架，README 註明已不再維護 |
| jvalen/pixel-art-react | <https://github.com/jvalen/pixel-art-react> | ⭐6,078｜MIT |
| BubbleBrainBB/BB-Video | <https://github.com/BubbleBrainBB/BB-Video> | ⭐243｜MIT｜`pixel`、`ascii` |
| Vincentwei1021/mg-styles-15 | <https://github.com/Vincentwei1021/mg-styles-15> | ⭐4,354｜MIT｜Pixel Art、Cyberpunk HUD／FUI |

> 廠商部落格的數據為廠商自己的說法，未驗證；標「僅讀搜尋摘要」者沒有開過原頁。完整清單見 [sources.md](../sources.md)。

## Mografy 實作要點（建議；除特別標註外未逐項實測）

- 最容易的風格之一：等寬字逐字打出、游標以 frame 奇偶閃爍；像素圖用小矩形格繪製並關閉影像平滑。
- HUD 框線用 path 描邊動畫（依進度畫出線段）。
- 終端機內容請用自編的假資料，不要放真實主機名、帳號或公司系統輸出。
- 共通：直式 1080×1920、30 fps；標題與字幕放安全區內（見 [README](../README.md#平台安全區與長度速查)）；音樂自製、不用有版權的歌。
- 對應範例：[`examples/08-pixel-terminal-hud/`](../examples/08-pixel-terminal-hud/)

## 授權提醒

pixelfx、Pixelorama 等為 MIT／Apache-2.0；只當參考，不搬運其特效程式碼或像素素材。aseprite 授權條款較特殊，請自行查證。

只放連結與自己寫的描述；不複製他人影片、圖片或程式碼；若要引用風格，只寫「受某風格啟發」並自行繪製。
