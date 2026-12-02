# motion-style-library（動態圖文風格庫）

整理 X、Threads、IG、Facebook、TikTok 與 GitHub 上常見的 **motion graphic（動態圖文）風格**，歸納成 12 種，每種附上視覺特徵、配色與字體建議、動態節奏、轉場、音效、適合題材、來源連結，以及用 [Mografy](https://github.com/mografy/mografy) 做出來的**自製範例碼**，方便做 1080×1920 直式短影音（Reel／Shorts／TikTok）時直接參考。

## 用途

- 做短影音前，快速挑一種風格方向，不必從零想配色與節奏。
- 查「這種風格在 Mografy 難不難做」與「有哪些要避開的授權風險」。
- 直接複製 `examples/<風格>/` 的場景程式當起點，改成自己的內容。

## 12 風格總覽

| # | 風格 | 一句話 | Mografy 難易度 | 縮圖 | 風格頁 | 範例碼 |
|---|---|---|---|---|---|---|
| 01 | 動態字體／逐字字幕 | 字是主角：逐字彈出的字幕、滿版超大字鉤子、金句字卡、打字機。 | 容易（★☆☆☆☆） | [![01-kinetic-typography](examples/01-kinetic-typography/preview.gif)](examples/01-kinetic-typography/preview.mp4) | [styles/01-kinetic-typography.md](styles/01-kinetic-typography.md) | [examples/01-kinetic-typography/](examples/01-kinetic-typography/) |
| 02 | 扁平向量／貼紙／白板手繪 Explainer | 實色塊、圓潤造型、輕微回彈；貼紙彈入、白板一筆一筆畫出來。 | 容易（★☆☆☆☆） | [![02-flat-vector-explainer](examples/02-flat-vector-explainer/preview.gif)](examples/02-flat-vector-explainer/preview.mp4) | [styles/02-flat-vector-explainer.md](styles/02-flat-vector-explainer.md) | [examples/02-flat-vector-explainer/](examples/02-flat-vector-explainer/) |
| 03 | 資料視覺化／儀表板／資訊圖卡動態化 | 數字計數、長條競賽、折線畫出來；暗色儀表板；把圖文懶人包變成會動的字卡。 | 容易（★☆☆☆☆） | [![03-data-viz-animation](examples/03-data-viz-animation/preview.gif)](examples/03-data-viz-animation/preview.mp4) | [styles/03-data-viz-animation.md](styles/03-data-viz-animation.md) | [examples/03-data-viz-animation/](examples/03-data-viz-animation/) |
| 04 | 新聞快訊／紙拼貼／Vox 式編輯風 | 快訊標籤與標題條；米色紙底、螢光筆、橡皮章、來源標籤；Vox 式拼貼解說。 | 中（★★☆☆☆） | [![04-news-collage-editorial](examples/04-news-collage-editorial/preview.gif)](examples/04-news-collage-editorial/preview.mp4) | [styles/04-news-collage-editorial.md](styles/04-news-collage-editorial.md) | [examples/04-news-collage-editorial/](examples/04-news-collage-editorial/) |
| 05 | 新粗獷 Neo-brutalism | 粗黑框、硬陰影、高飽和色塊、等寬字；硬切與方塊位移。 | 容易（★☆☆☆☆） | [![05-neo-brutalism](examples/05-neo-brutalism/preview.gif)](examples/05-neo-brutalism/preview.mp4) | [styles/05-neo-brutalism.md](styles/05-neo-brutalism.md) | [examples/05-neo-brutalism/](examples/05-neo-brutalism/) |
| 06 | 玻璃擬態／Aurora／液態 | 半透明模糊卡片、光暈漸層、液態形變；蘋果 Liquid Glass 質感。 | 中到難（★★★★☆） | [![06-glassmorphism-liquid](examples/06-glassmorphism-liquid/preview.gif)](examples/06-glassmorphism-liquid/preview.mp4) | [styles/06-glassmorphism-liquid.md](styles/06-glassmorphism-liquid.md) | [examples/06-glassmorphism-liquid/](examples/06-glassmorphism-liquid/) |
| 07 | 復古 Y2K／Synthwave／VHS／CRT | 掃描線、色偏、霓虹、夕陽網格、舊電視雜訊。 | 中（★★★☆☆） | [![07-retro-y2k-vhs](examples/07-retro-y2k-vhs/preview.gif)](examples/07-retro-y2k-vhs/preview.mp4) | [styles/07-retro-y2k-vhs.md](styles/07-retro-y2k-vhs.md) | [examples/07-retro-y2k-vhs/](examples/07-retro-y2k-vhs/) |
| 08 | 像素／終端機／ASCII／科幻 HUD | 黑底綠或琥珀字、游標閃爍、像素精靈、HUD 框線描繪。 | 容易（★☆☆☆☆） | [![08-pixel-terminal-hud](examples/08-pixel-terminal-hud/preview.gif)](examples/08-pixel-terminal-hud/preview.mp4) | [styles/08-pixel-terminal-hud.md](styles/08-pixel-terminal-hud.md) | [examples/08-pixel-terminal-hud/](examples/08-pixel-terminal-hud/) |
| 09 | 水墨 sumi-e／手繪筆觸 | 墨色濃淡、留白、朱紅印章、毛筆質感；霧氣、卷軸、水氣滲透的轉場。 | 中到難（★★★★☆） | [![09-sumi-e-ink](examples/09-sumi-e-ink/preview.gif)](examples/09-sumi-e-ink/preview.mp4) | [styles/09-sumi-e-ink.md](styles/09-sumi-e-ink.md) | [examples/09-sumi-e-ink/](examples/09-sumi-e-ink/) |
| 10 | Isometric 等角視角 | 2.5D 方塊世界、線稿、系統與資料流程；鏡頭慢速旋轉。 | 中（★★★☆☆） | [![10-isometric](examples/10-isometric/preview.gif)](examples/10-isometric/preview.mp4) | [styles/10-isometric.md](styles/10-isometric.md) | [examples/10-isometric/](examples/10-isometric/) |
| 11 | 印刷質感：Riso／半調／Bauhaus／Swiss | 套色錯位與網點、紙紋；Bauhaus 幾何；Swiss 網格加巨型無襯線字。 | 中（★★★☆☆） | [![11-print-risograph-swiss](examples/11-print-risograph-swiss/preview.gif)](examples/11-print-risograph-swiss/preview.mp4) | [styles/11-print-risograph-swiss.md](styles/11-print-risograph-swiss.md) | [examples/11-print-risograph-swiss/](examples/11-print-risograph-swiss/) |
| 12 | UI／通知／對話泡泡／SaaS 介面（含 3D 立體字） | 用手機介面元件說故事：通知膠囊、聊天泡泡、widget、SaaS 柔和漸層卡片。 | 中（★★☆☆☆） | [![12-ui-widget-chat](examples/12-ui-widget-chat/preview.gif)](examples/12-ui-widget-chat/preview.mp4) | [styles/12-ui-widget-chat.md](styles/12-ui-widget-chat.md) | [examples/12-ui-widget-chat/](examples/12-ui-widget-chat/) |

> 「縮圖」是各風格**自製範例**的預覽畫面（GIF 直接在 GitHub 上播放；點圖開啟 7 秒預覽影片 `examples/<slug>/preview.mp4`，有配樂）；沒有任何他人作品的截圖。
> 難易度是整理者依 Mografy 能力（Canvas 2D、`cinema`、`cjk`、`three`、`d3`、`p5`、`music`、`stage` 等 extras）做的判斷，未必逐項實測。

## 平台安全區與長度速查

以 1080×1920 為準，重要的字與圖請留在安全區內，背景裝飾可滿版。

| 平台 | 上 | 下 | 左／右 | 可靠度 |
|---|---|---|---|---|
| IG Reels | 約 14%（269 px） | 約 35%（672 px） | 左右各約 6%（65 px），實務多留約 120 px | Meta 廣告規格（Meta 用語為「建議留白」）；自然貼文官方未給數字，業界沿用廣告數字 |
| Facebook Reels | 同 IG：14% | 同 IG：35% | 同 IG：6% | 官方廣告規格；自然貼文未公布 |
| TikTok | 約 240 px | 約 660 px | 左右約 120 px；右側 840 px 以下再留約 300 px | **第三方量測值，非官方**（從 TikTok 廣告模板量出，來源：y10.ai、ClipSDK）；TikTok 自己說安全區隨影片尺寸、說明文長度與互動元件而變 |
| YouTube Shorts（對照） | 約 10%（192 px） | 約 25%（480 px） | 右約 108 px | Google 廣告規格 |

- **跨平台保守安全盒**（Pacing House 彙整）：上 288、下 672、左 65、右 192 px，可用範圍約 x 65–888、y 288–1248。
- 只發 IG／FB：x 65–1015、y 269–1248。要兼顧 TikTok：重要內容放 y ≈ 300–1250，右側留 ≥ 190 px。
- 字幕帶建議 y ≈ 960–1200，下限不超過 1248；IG 個人頁格狀預覽會裁切封面上下，封面主標題放中間。
- 字幕行數：直式最多 3 行（BBC 建議；繁中每行字數請自行測）。

| 平台 | 建議長度 | 備註 |
|---|---|---|
| IG Reels | 15–45 秒 | 可到 20 分鐘；前 3 秒最關鍵（Hootsuite 2026-06 整理） |
| TikTok | 20–35 秒 | 廠商分析 21–34 秒完播率較高（廠商資料，未驗證） |
| Facebook Reels | 15–30 秒 | Meta 2025-06 公告：所有影片以 Reels 發布，沒有長度或比例限制 |

技術規格（Meta 建議）：1080p、9:16、MP4、H.264 或 H.265、24–60 fps、AAC 立體聲 44.1/48 kHz、≥128 kbps。

## 如何使用

1. 看上方總覽表挑風格，開 `styles/<風格>.md` 看特徵與 Mografy 實作要點。
2. 看 `examples/<風格>/` 的範例碼（每個資料夾自帶 README，說明如何預覽與匯出）。
3. 通用做法：`npx mografy check` 檢查、`npx mografy review` 預覽、`npx mografy export projects/<名稱> --orientation portrait --resolution 1080p --codec h264 -o out.mp4` 匯出（以 Mografy 0.1.4 為例，版本不同請以其文件為準）。
4. 已知的 Mografy 注意事項（實測經驗）：預設 `glow` 會把米色等淺色背景洗白，淺底請把 `render.glow` 設為 0；`mografy.json` 的 audio 需要 `bpm`；沒有 `ease.outBack`，回彈請自行實作；內建 `score.py` 可自製配樂。
5. 通用原則（來源一致）：前 1.5–3 秒定生死、一種字體系統＋一個強調色＋一種動態語言、每張字卡 3–6 字、圖形動畫跟著唸到的字出現、大部分觀眾靜音看（廠商數字未驗證）、音樂與底圖都要原創或可商用。

## 檔案結構

```
README.md        本檔
styles/          12 種風格說明
examples/        各風格的 Mografy 自製範例碼（含 preview.gif／mp4／jpg）
assets/thumbs/   靜態縮圖（取自自製範例）；總覽表改用各範例的 preview.gif
docs/research/   三份研究底稿副本（GitHub、X/Threads、IG/FB/TikTok）
sources.md       所有來源連結（含 star 數查詢日、未驗證標註）
tools.md         工具與框架
LICENSE          MIT（僅涵蓋自製內容與範例碼）
```

## 限制與誠實聲明

- **研究以文字與連結歸納為主，不是逐支影片的觀察。** GitHub 部分只讀 README 與描述，沒有實際觀看各 repo 的成片；X 部分約 18 支影片以縮圖目視判讀；Threads 無法登入，只讀公開頁，看不到影片也沒有互動數字。
- **IG、Facebook、TikTok 都有登入牆，未能直接觀看任何貼文**；這三個平台的風格來自設計部落格、趨勢文章、平台官方規格與第三方整理。Facebook Reels 的風格面沒有可靠來源。
- **音效與配樂幾乎都沒聽過**：「音效」欄多數是整理者的建議，標「（建議）」。
- **廠商文章的數據**（例如「靜音觀看 70–85%」「完播率 62%」）是廠商自己的說法，未驗證，只當參考。
- **星數與互動數字**是 2026-12-02（台北時間）查詢當下的快照，會變動；TikTok 安全區為非官方量測值。
- 部分來源標「僅讀搜尋摘要」，代表沒有開過原頁。
- 搜尋不是窮盡的：GitHub 以星數排序會漏掉小而美的個人作品；Behance、Dribbble、Awwwards 等不在範圍。
- Mografy 範例碼在 Mografy 0.1.4 上撰寫；其他版本可能需要調整。

## 授權

- 本 repo 的**自製文件與範例碼**採 [MIT](LICENSE)。
- **不包含也不授權**任何第三方作品：本 repo 只放連結與自己寫的描述，不含他人影片、圖片或程式碼。連結到的 repo、文章、貼文各自適用其原授權與版權。
- 授權風險提醒：AGPL-3.0（例如 `ink-wash-poster`）、GPL-3.0（例如 `Y2Kmeter`、`hyper-aero`）、授權標示為 other 或未標示的 repo，一律只看不引用；Remotion 在 GitHub 顯示為非標準授權，商用前請自行查證；付費範本不要使用；歌詞動態字幕常用有版權歌曲，不可照做；手機 UI 與角色請自己畫，不要仿官方介面或既有吉祥物。
