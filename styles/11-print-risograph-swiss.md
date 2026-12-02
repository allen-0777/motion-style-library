# 11｜印刷質感：Riso／半調／Bauhaus／Swiss（Print / Risograph / Halftone / Bauhaus / Swiss）

> 套色錯位與網點、紙紋；Bauhaus 幾何；Swiss 網格加巨型無襯線字。

![印刷質感：Riso／半調／Bauhaus／Swiss 預覽](../examples/11-print-risograph-swiss/preview.gif)

- **Mografy 難易度**：中（★★★☆☆，作者判斷，未必實測）
- **整併自**：GitHub 2.11、X 風格 7（瑞士／包浩斯幾何標題）、S9 的顆粒質感
- **範例碼**：[`examples/11-print-risograph-swiss/`](../examples/11-print-risograph-swiss/)（自製，MIT）
- **資料性質**：以下多為文字與連結歸納，未必親眼看過成片；標「（建議）」「（歸納）」者是整理者的判斷，非來源原話。

## 視覺特徵

- Riso（孔版）：兩個點綴套色重疊、輕微錯位、網點（spot-colour overprint、halftone、slight misregistration）；eian-riso-broll 把口播稿變成雙色孔版風的資訊動畫，1080×1920 輸出。
- 半調／單色編輯風：暖色紙張、半調照片、積極運用負空間。
- Bauhaus／構成主義：幾何、三原色、斜向文字。
- Swiss：網格加巨型無襯線字，黑色加一個品牌點綴色；X 樣本：奶油白、黑、純藍、橘紅，每張 2–3 色，一個單字一張卡、約 0.5 秒一換、一個基本形（圓、斜線、色塊）隨主題變形。

## 配色與字體建議

Swiss：奶油白＋黑＋一個藍或橘紅；Riso：兩個套色（例如螢光粉＋藍）疊加；Bauhaus：紅黃藍黑白。字體：極粗無襯線全大寫（英文）、中文用思源黑體 Black。

## 動態節奏

Swiss 版快（每張約 0.5 秒、12 段）；Riso／編輯版偏靜態構圖、逐層疊上。

## 轉場

硬切加形狀變形；頁面翻動或紙張滑入。

## 音效

（建議）紙張聲、印章聲、簡約 lo-fi 節拍；音樂須自製。

## 適合題材

片頭、章節標題、品牌風格片、重點單字節奏、編輯感與文青內容。

## 來源連結（GitHub star 數查詢日：2026-12-02，會變動）

| 來源 | 連結 | 備註 |
|---|---|---|
| YIAN6557/eian-riso-broll | <https://github.com/YIAN6557/eian-riso-broll> | ⭐375｜授權 other｜雙色孔版資訊動畫 |
| yanliudesign/mono-color-skill | <https://github.com/yanliudesign/mono-color-skill> | ⭐3,776｜MIT｜單色編輯風 |
| antiboredom/p5.riso | <https://github.com/antiboredom/p5.riso> | ⭐378｜授權 other｜p5.js 孔版套色函式庫 |
| pyang5166/gbro-collage-broll | <https://github.com/pyang5166/gbro-collage-broll> | ⭐2,088｜MIT｜半調紙拼貼 B-roll；細節未驗證 |
| jdrhyne/volks-typo | <https://github.com/jdrhyne/volks-typo> | ⭐57｜MIT｜Bauhaus 網站主題，僅觀摩排版 |
| BubbleBrainBB/BB-Video | <https://github.com/BubbleBrainBB/BB-Video> | ⭐243｜MIT｜`riso`、`pop`、`bauhaus`、`swiss`、`manga` |
| Vincentwei1021/mg-styles-15 | <https://github.com/Vincentwei1021/mg-styles-15> | ⭐4,354｜MIT｜Geometric Bauhaus、Collage |
| X：@mdspro（Swiss 單字卡規則） | <https://x.com/mdspro/status/2110656934260936834> | 31 讚；規則：3 色以內、圖形 1 種變形、字大、留白、節奏快 |
| Threads：@michaelandreuzza（Remotion typography films 集） | <https://www.threads.com/@michaelandreuzza/post/Deql2KdDHFd/> | 互動數字未取得；對應付費範本頁僅當風格目錄，不使用其範本 |

> 廠商部落格的數據為廠商自己的說法，未驗證；標「僅讀搜尋摘要」者沒有開過原頁。完整清單見 [sources.md](../sources.md)。

## Mografy 實作要點（建議；除特別標註外未逐項實測）

- Swiss 版最適合 Mografy：純幾何加純文字，3 色、一個基本形變形，可寫成可重用場景。
- Riso 效果：同一形狀以兩個套色各偏移 1–3px 繪製並使用 `multiply` 混合；網點用規則圓點陣列，圓半徑隨亮度改變。
- 顆粒與紙紋只當點綴（實測顆粒效果有限、檔案變大）；Mografy 預設 glow 要關。
- 共通：直式 1080×1920、30 fps；標題與字幕放安全區內（見 [README](../README.md#平台安全區與長度速查)）；音樂自製、不用有版權的歌。
- 對應範例：[`examples/11-print-risograph-swiss/`](../examples/11-print-risograph-swiss/)

## 授權提醒

eian-riso-broll、p5.riso 授權為 other：只看描述不引用。Swiss／Bauhaus 是設計風格，不受版權保護，但字型與具體範本仍需注意授權；付費範本不要使用。

只放連結與自己寫的描述；不複製他人影片、圖片或程式碼；若要引用風格，只寫「受某風格啟發」並自行繪製。
