# 05｜新粗獷 Neo-brutalism（Neo-brutalism）

> 粗黑框、硬陰影、高飽和色塊、等寬字；硬切與方塊位移。

![新粗獷 Neo-brutalism 預覽](../examples/05-neo-brutalism/preview.gif)

- **Mografy 難易度**：容易（★☆☆☆☆，作者判斷，未必實測）
- **整併自**：GitHub 2.5
- **範例碼**：[`examples/05-neo-brutalism/`](../examples/05-neo-brutalism/)（自製，MIT）
- **資料性質**：以下多為文字與連結歸納，未必親眼看過成片；標「（建議）」「（歸納）」者是整理者的判斷，非來源原話。

## 視覺特徵

- 高飽和色塊（黃、粉、藍）配純黑與白底。
- 約 3px 黑色邊框、約 5px 不透明硬陰影、圓角為 0（neubrutalism.com README 的設計 token）。
- 粗體或等寬字；bang-motion 的「Brutalist mono」方向：黑白硬網格、等寬加窄體、硬切與閃爍游標。

## 配色與字體建議

白或奶油底、純黑框與字、一至兩個高飽和色塊（黃／粉／藍）。字體：粗黑體、等寬字（中文可用思源黑體 Bold ＋ 等寬英數字）。

## 動態節奏

硬切、方塊位移、按鈕「按下」時陰影消失（歸納，非來源原話）；不用緩入緩出，用瞬間到位。

## 轉場

硬切、色塊直接覆蓋、閃爍。

## 音效

（建議）乾脆的點擊聲，不加混響。

## 適合題材

工程師題材、工具介紹、資安警示、有態度的短評。

## 來源連結（GitHub star 數查詢日：2026-12-02，會變動）

| 來源 | 連結 | 備註 |
|---|---|---|
| ComradeAERGO/Awesome-Neobrutalism | <https://github.com/ComradeAERGO/Awesome-Neobrutalism> | ⭐264｜CC0 |
| neubrutalism/neubrutalism.com | <https://github.com/neubrutalism/neubrutalism.com> | ⭐39｜MIT |
| ANIBIT14/boldkit | <https://github.com/ANIBIT14/boldkit> | ⭐137｜MIT |
| Bridgetamana/neobrutal-ui | <https://github.com/Bridgetamana/neobrutal-ui> | ⭐76｜MIT |
| infm5/neubrutalism_ui | <https://github.com/infm5/neubrutalism_ui> | ⭐125｜CC0 |
| bangtutorial/bang-motion | <https://github.com/bangtutorial/bang-motion> | ⭐3,418｜MIT｜Brutalist mono |

> 廠商部落格的數據為廠商自己的說法，未驗證；標「僅讀搜尋摘要」者沒有開過原頁。完整清單見 [sources.md](../sources.md)。

## Mografy 實作要點（建議；除特別標註外未逐項實測）

- 純形狀與字，最容易的風格之一：矩形加描邊再偏移一個同形狀當硬陰影即可。
- 用「步進式」時間（量化到固定 frame）做硬切感，避免平滑緩動。
- 共通：直式 1080×1920、30 fps；標題與字幕放安全區內（見 [README](../README.md#平台安全區與長度速查)）；音樂自製、不用有版權的歌。
- 對應範例：[`examples/05-neo-brutalism/`](../examples/05-neo-brutalism/)

## 授權提醒

參考 repo 多為 MIT／CC0，以網頁 UI 元件為主；本庫只取設計 token 的概念，不搬運元件程式碼。

只放連結與自己寫的描述；不複製他人影片、圖片或程式碼；若要引用風格，只寫「受某風格啟發」並自行繪製。
