# 10｜Isometric 等角視角（Isometric）

> 2.5D 方塊世界、線稿、系統與資料流程；鏡頭慢速旋轉。

![Isometric 等角視角 預覽](../examples/10-isometric/preview.gif)

- **Mografy 難易度**：中（★★★☆☆，作者判斷，未必實測）
- **整併自**：GitHub 2.10
- **範例碼**：[`examples/10-isometric/`](../examples/10-isometric/)（自製，MIT）
- **資料性質**：以下多為文字與連結歸納，未必親眼看過成片；標「（建議）」「（歸納）」者是整理者的判斷，非來源原話。

## 視覺特徵

- 柔和的平面色塊搭三種明暗面，或單色細線稿。
- 方塊底座、低多邊形建築、傳送帶、小人與貨車自己動；跟著「一件東西」走過整個系統，路線畫在地面上，被講到的部件抬起、其餘淡出（BB-Video `isometric`、mg-styles-15 的 ISOPOLIS）。
- 線稿版：hairline 是 33 個會回應指標的等角線稿人物。

## 配色與字體建議

柔和粉彩色塊，三面明暗（頂面最亮、左右兩側較暗）；或單色細線稿。字體：圓潤黑體，標籤小而克制。

## 動態節奏

方塊依序長出、鏡頭慢速旋轉、被講到的部件抬起。

## 轉場

部件淡出／抬起，路線在地面延伸。

## 音效

（建議）機械喀噠聲、輕快的合成器。

## 適合題材

系統架構、資料流程、供應鏈、城市／基礎建設的解說。

## 來源連結（GitHub star 數查詢日：2026-12-02，會變動）

| 來源 | 連結 | 備註 |
|---|---|---|
| jdan/isomer | <https://github.com/jdan/isomer> | ⭐2,906｜MIT｜HTML5 canvas 等角繪圖，專案較舊 |
| lucasmarkes/hairline | <https://github.com/lucasmarkes/hairline> | ⭐4,259｜MIT |
| wheresryan22/anatomy | <https://github.com/wheresryan22/anatomy> | ⭐30,162｜MIT｜等角機械解剖插圖 agent skill，未細看成品 |
| jasonlong/isometric-contributions | <https://github.com/jasonlong/isometric-contributions> | ⭐3,710｜MIT｜小彩蛋參考 |
| Vincentwei1021/mg-styles-15 | <https://github.com/Vincentwei1021/mg-styles-15> | ⭐4,354｜MIT｜Isometric 2.5D |
| BubbleBrainBB/BB-Video | <https://github.com/BubbleBrainBB/BB-Video> | ⭐243｜MIT｜`isometric`、`cutaway` |

> 廠商部落格的數據為廠商自己的說法，未驗證；標「僅讀搜尋摘要」者沒有開過原頁。完整清單見 [sources.md](../sources.md)。

## Mografy 實作要點（建議；除特別標註外未逐項實測）

- 自己算等角投影（x,y,z → 螢幕座標：x' = (x − y)·cos30°，y' = (x + y)·sin30° − z）即可畫方塊，不一定需要 `three` extra。
- 每個方塊用三個菱形／平行四邊形面加不同明度；排序以由後往前繪製避免遮擋錯誤。
- 共通：直式 1080×1920、30 fps；標題與字幕放安全區內（見 [README](../README.md#平台安全區與長度速查)）；音樂自製、不用有版權的歌。
- 對應範例：[`examples/10-isometric/`](../examples/10-isometric/)

## 授權提醒

isomer 等為 MIT，只參考概念。anatomy 為 agent skill 類，內容偏行銷，只取風格描述。

只放連結與自己寫的描述；不複製他人影片、圖片或程式碼；若要引用風格，只寫「受某風格啟發」並自行繪製。
