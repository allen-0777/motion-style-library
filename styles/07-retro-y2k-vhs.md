# 07｜復古 Y2K／Synthwave／VHS／CRT（Retro Y2K / Synthwave / VHS / CRT）

> 掃描線、色偏、霓虹、夕陽網格、舊電視雜訊。

![復古 Y2K／Synthwave／VHS／CRT 預覽](../examples/07-retro-y2k-vhs/preview.gif)

- **Mografy 難易度**：中（★★★☆☆，作者判斷，未必實測）
- **整併自**：GitHub 2.7
- **範例碼**：[`examples/07-retro-y2k-vhs/`](../examples/07-retro-y2k-vhs/)（自製，MIT）
- **資料性質**：以下多為文字與連結歸納，未必親眼看過成片；標「（建議）」「（歸納）」者是整理者的判斷，非來源原話。

## 視覺特徵

- 霓虹粉紫青、夕陽漸層網格地平線（Synthwave）；褪色色調加顆粒（Retro／analog）。
- 70–90 年代幾何字、鉻金屬字或像素字。
- 效果：掃描線、RGB 色偏（RGB split）、VHS 抖動、CRT 彎曲；可控的 glitch、粗糙推近、定格。
- GitHub 上的 Y2K／Frutiger Aero 相關 repo 多為桌面主題或小工具，不是動態影片作品，只當視覺關鍵字。

## 配色與字體建議

深紫底＋霓虹粉／青／橘；字體：鉻金屬感大字、點陣或 70–90 年代幾何字（注意字型授權）。

## 動態節奏

可控的 glitch、粗糙推近、定格、VHS 抖動；節奏偏節拍驅動。

## 轉場

電視雜訊切換、掃描線擦除、RGB 分離閃動。

## 音效

（建議）磁帶倒帶聲、電視雜訊、合成器琶音；音樂須自製。

## 適合題材

懷舊、梗圖、舊科技考古、音樂。

## 來源連結（GitHub star 數查詢日：2026-12-02，會變動）

| 來源 | 連結 | 備註 |
|---|---|---|
| ntsc-rs/ntsc-rs | <https://github.com/ntsc-rs/ntsc-rs> | ⭐2,761｜授權 other｜VHS 效果，有 AE／Premiere 外掛 |
| gyng/ditherer | <https://github.com/gyng/ditherer> | ⭐99｜MIT｜抖色、故障藝術、CRT／VHS 濾鏡 |
| Cyanilux/URP_RetroCRTShader | <https://github.com/Cyanilux/URP_RetroCRTShader> | ⭐266｜MIT |
| Vincentwei1021/mg-styles-15 | <https://github.com/Vincentwei1021/mg-styles-15> | ⭐4,354｜MIT｜80s Synthwave／VHS（NEON DRIVE） |
| BubbleBrainBB/BB-Video | <https://github.com/BubbleBrainBB/BB-Video> | ⭐243｜MIT｜`newsreel`、`rubberhose`、`trailer`、`goldenage` |
| sweetorange1/Y2Kmeter | <https://github.com/sweetorange1/Y2Kmeter> | ⭐158｜GPL-3.0｜僅當視覺關鍵字，勿引用程式碼 |
| jotaperom/hyper-aero | <https://github.com/jotaperom/hyper-aero> | ⭐87｜GPL-3.0｜僅當視覺關鍵字，勿引用程式碼 |

> 廠商部落格的數據為廠商自己的說法，未驗證；標「僅讀搜尋摘要」者沒有開過原頁。完整清單見 [sources.md](../sources.md)。

## Mografy 實作要點（建議；除特別標註外未逐項實測）

- 掃描線、色偏需自己畫：以橫向半透明線條疊加；RGB split 可用三次偏移繪製（紅／綠／藍通道近似）。
- 晃動與雜訊用以 frame 為種子的偽隨機，確保每次算繪結果一致。
- 共通：直式 1080×1920、30 fps；標題與字幕放安全區內（見 [README](../README.md#平台安全區與長度速查)）；音樂自製、不用有版權的歌。
- 對應範例：[`examples/07-retro-y2k-vhs/`](../examples/07-retro-y2k-vhs/)

## 授權提醒

⚠ GPL-3.0（Y2Kmeter、hyper-aero）與 other（ntsc-rs）有授權風險：只當視覺關鍵字，不引用程式碼。

只放連結與自己寫的描述；不複製他人影片、圖片或程式碼；若要引用風格，只寫「受某風格啟發」並自行繪製。
