# GitHub 動態圖文風格研究（原始整理稿・GitHub 篇）

> 蒐集日期：2026-12-02（台北時間）
> 用途：作為「動態圖文風格庫」（Mografy，1080x1920）的研究底稿，整併後的版本請看 `styles/`。
> 原則：只記連結與我自己的描述，不複製他人程式碼、圖片或影片；不確定的標「（未驗證）」。

## 0. 怎麼讀這份文件

- **Star 數**：用 `gh search repos` / `gh api repos/...` 在 2026-12-02 查到的數字，會變動；沒查到的不寫。
- **視覺特徵來源有兩種**：
  - 標「（README）」＝該 repo 的 README 或描述文字有寫，我只用自己的話改寫。
  - 標「（我的歸納）」＝我看了多個來源後的整理或設計常識，不是哪個 repo 的原話，也沒逐一看過影片驗證。
- **我沒有看過各 repo 的實際成片或動圖**（只讀了文字描述與 README），所以配色、節奏多半是「文字描述的特徵」，不是我親眼比對過畫面。要實際取用前，請再打開對應 demo 頁確認。
- **音效欄**：大部分 repo 沒有明確寫音效。有寫的我會標來源，沒寫的給「建議」並標（我的建議）。
- **授權提醒**：多數 repo 是 MIT / Apache-2.0，但仍不應直接搬運他人成片或素材。Remotion 的授權在 GitHub 顯示為非標準（NOASSERTION），商用前請自行查證條款。
- **提醒**：部分 repo（尤其是「agent skill」類）的 README 帶有行銷語氣與工具安裝指令。我只取其中的風格描述，沒有安裝或執行任何東西。

---

## 1. 風格總覽

| # | 風格 | 一句話 | 適合短影音新聞／科普 Reel 的程度（作者判斷） |
|---|---|---|---|
| 1 | 動態字體 Kinetic Typography／海報色塊 | 大字、裁切、跟拍點砸進畫面 | 高（開場鉤子、金句） |
| 2 | 扁平向量插畫／貼紙式 Explainer | 實色塊、圓潤造型、輕微回彈 | 高（目前 Reel 最接近這種） |
| 3 | 資料視覺化與教學動畫 | 數字、長條圖、圖表會動；Manim／白板式教學 | 高（數據型新聞） |
| 4 | 視覺新聞／報導剪貼 | 深底或紙底、來源標籤、螢光筆、虛線註記 | 很高（新聞整理型 Reel） |
| 5 | Neo-brutalism 新粗獷 | 粗黑框、硬陰影、高飽和色塊 | 中高（工程師、資安題材） |
| 6 | Glassmorphism／Aurora／Liquid Glass | 半透明模糊、光暈漸層、蘋果質感 | 中（產品、AI 題材） |
| 7 | Y2K／Synthwave／VHS／CRT 復古 | 掃描線、色偏、霓虹、舊電視 | 中（梗圖、懷舊題材） |
| 8 | 像素／終端機／ASCII／科幻 HUD | 等寬字、游標、像素精靈、HUD 框 | 高（資料工程、資安題材） |
| 9 | 水墨 sumi-e／手繪筆觸 | 墨色濃淡、留白、印章、毛筆質感 | 中高（已有 sumi-e 影片經驗） |
| 10 | Isometric 等角視角 | 2.5D 方塊世界、線稿、系統流程 | 中（系統架構、流程題材） |
| 11 | 印刷質感：Riso／半調／紙拼貼／Bauhaus／Swiss | 套色錯位、網點、紙紋、幾何、網格排版 | 中高（文青、編輯感） |

另有「附錄 A：工具與框架」（Remotion、Motion Canvas、Lottie、GSAP 等）與「附錄 B：Mografy 對應表」。

---

## 2. 各風格詳述

### 2.1 動態字體 Kinetic Typography／海報色塊

- **視覺特徵**
  - 配色：大面積實色塊，一次一色，換場時整片色塊切換；常搭一個點綴色（README：Poster color-block、Swiss poster 描述）。
  - 字體：超粗的無襯線大字、被畫面邊緣裁切的巨型單字；Swiss 風格是大字體加網格（README）。
  - 動態節奏：字砸進畫面、一個字一個字升起、數字滾動就位、同一個字重複鋪滿畫面（README 描述）。
  - 轉場：色塊推擦（block wipe）、字撞到畫面邊緣（README）。
  - 音效（我的建議）：重擊音配「砸字」、短促的 whoosh 配色塊切換；音樂以節拍驅動。
- **適合題材**：活動宣布、金句、宣言、產品或功能發佈（README 提到 events、music、launches）；適合「一句話鉤子」開場。
- **字幕提醒（我的歸納）**：動態字體常把字放在畫面正中央或滿版，必須避開 IG 上下安全區。
- **代表來源**
  - bangtutorial/bang-motion（⭐3,418，MIT）— https://github.com/bangtutorial/bang-motion　（含 Poster color-block 與 Kinetic typography 類型）
  - iart-ai/motion-skills（⭐2,538，MIT）— https://github.com/iart-ai/motion-skills　（19 個子包，其中 kinetic-typography-skills）
  - BubbleBrainBB/BB-Video（⭐243，MIT）— https://github.com/BubbleBrainBB/BB-Video　（`swiss` 樣式：Swiss poster kinetic typography）
  - DanteAlighieri13210914/pv-tool（⭐462，授權為 other）— https://github.com/DanteAlighieri13210914/pv-tool　（自動產生動態字體，我只看了描述）
  - marioecg/codrops-kinetic-typo（⭐184，MIT）— https://github.com/marioecg/codrops-kinetic-typo
  - codrops/KineticTypePageTransition（⭐131，MIT）— https://github.com/codrops/KineticTypePageTransition
  - codrops/RepetitiveTypography（⭐46，MIT）— https://github.com/codrops/RepetitiveTypography
  - 0xpratzyy/subtle（⭐163，授權 other）— https://github.com/0xpratzyy/subtle　（動態字幕，README 稱 35 款樣式；重點字用變色、反白塊、斜體襯線等方式強調；字幕可放在人物後方）
  - AgriciDaniel/claude-shorts（⭐665，MIT）— https://github.com/AgriciDaniel/claude-shorts　（Remotion 算繪的動態字幕）

### 2.2 扁平向量插畫／貼紙式 Explainer

- **視覺特徵**
  - 配色：實色填滿、少量或無外框；有的版本用兩個點綴色加漸層網點做光影（BB-Video 的 `grain`：暖白底、珊瑚紅與海軍藍、顆粒狀陰影，README）。
  - 字體：圓潤的粗黑體（README：rounded heavy sans）。
  - 動態節奏：形狀帶輕微過衝（overshoot）彈出、貼紙彈入、色塊在拍點上切換（README：elastic bounce、cutouts popping in）。
  - 轉場：色塊 snap 切換；一個形狀變形成下一個（mg-styles-15 的 Shape Morph）。
  - 音效（我的建議）：彈跳 pop、貼紙貼上聲、輕快木琴或撥弦。
- **適合題材**：金融科技、消費性 App、教育、手機內部有什麼之類的拆解（mg-styles-15 的 Sticker Explainer 範例是「手機裡藏了多少元素」）。
- **代表來源**
  - Vincentwei1021/mg-styles-15（⭐4,354，MIT）— https://github.com/Vincentwei1021/mg-styles-15　（15 種風格各一支 10 秒影片，附提示詞與原始碼；含 Flat Vector、Sticker Explainer、Shape Morph、Line Art 等）
  - bangtutorial/bang-motion（⭐3,418）— https://github.com/bangtutorial/bang-motion　（Flat vector illustration、Flat pop with photos、Cartoon collage）
  - BubbleBrainBB/BB-Video（⭐243）— https://github.com/BubbleBrainBB/BB-Video　（`grain`、`storybook`、`cutout` 等）
  - reactvideoeditor/remotion-templates（⭐310，授權未標示）— https://github.com/reactvideoeditor/remotion-templates　（Remotion 的文字、圖表、背景等元件範本；我只看到 README 目錄列表，例如 Bounce Text、Glitch Text、Typewriter、Sound Wave）

### 2.3 資料視覺化與教學動畫（含 Manim／白板式）

- **視覺特徵**
  - 配色：圖表常用單一主色加灰階；深底（Manim 系）或乾淨白底。Manim 的招牌深色底配高對比線條屬於我對 3Blue1Brown 風格的印象（我的歸納，未逐一驗證）。
  - 字體：等寬或幾何無襯線的數字；大數字計數滾動（remotion-templates README 有 Stat Counter）。
  - 動態節奏：長條圖競賽（bar chart race）、數字從 0 計數、線條「畫出來」、公式逐步推導。
  - 轉場：以資料變化本身作轉場，而不是淡入淡出（我的歸納）。
  - 音效（我的建議）：計數的滴答聲、數字到位的輕「叮」；避免太多音效干擾旁白。
- **適合題材**：數據新聞（例：被盜刷金額、訊息數量比例）、技術概念解說、榜單。做資料工程相關科普時最直接。
- **提醒**：比例類數字要誠實呈現，不誇大（例如 3/487 就不要畫成「大量」）。
- **代表來源**
  - 3b1b/manim（⭐97,183，MIT）— https://github.com/3b1b/manim
  - ManimCommunity/manim（⭐43,234，MIT）— https://github.com/ManimCommunity/manim
  - 3b1b/videos（⭐11,571，授權 other）— https://github.com/3b1b/videos　（3Blue1Brown 影片的場景程式碼，只當觀摩）
  - motion-canvas/motion-canvas（⭐20,684，MIT）— https://github.com/motion-canvas/motion-canvas　與 motion-canvas/examples（⭐1,180）— https://github.com/motion-canvas/examples
  - Jannchie/anichart.js（⭐1,129，MIT）— https://github.com/Jannchie/anichart.js　（資料視覺化動畫影片）
  - dexplo/bar_chart_race（⭐1,455，MIT）— https://github.com/dexplo/bar_chart_race
  - bchao1/chart-race-react（⭐523，MIT）— https://github.com/bchao1/chart-race-react
  - hatemhosny/racing-bars（⭐133，MIT）— https://github.com/hatemhosny/racing-bars
  - iart-ai/data-animation-skills（⭐26，MIT）— https://github.com/iart-ai/data-animation-skills　（CSV 變成會動的圖表）
  - imMamdouhaboammar/linkedin-animated-infographics（⭐16，MIT）— https://github.com/imMamdouhaboammar/linkedin-animated-infographics
  - BubbleBrainBB/BB-Video — `whiteboard`（手寫板書、箭頭、公式）、`blueprint`（藍圖工程圖）、`map`（真實地理資料動畫地圖）等樣式（README 描述）

### 2.4 視覺新聞／報導剪貼（新聞整理型）

- **視覺特徵**
  - 配色：黑底或米色紙底；螢光筆、紅色橡皮章、膠帶、圖釘（README：Visual journalism、collage news explainer）。
  - 字體：打字機字體引言加螢光筆劃過；粗黑體標題（README）。
  - 動態節奏：鏡頭沿著桌面「一鏡到底」平移與推近，圖片附來源標籤與署名，數字與時間用虛線註記帶出（README 描述）。
  - 轉場：鏡頭移動即轉場，而非硬切。
  - 音效（我的建議）：蓋章聲、紙張摩擦聲、打字機聲；音樂低調克制。
- **適合題材**：新聞整理、事件時間軸、事實查核，與新聞整理型 Reel 最貼近。
- **對照（歸納）**：該風格強調「圖片附來源標籤」，與標示「畫面來源」的做法一致；但別直接放未經確認的原始新聞圖片，改用自繪卡片或短引言截圖。
- **代表來源**
  - bangtutorial/bang-motion — Visual journalism（黑底、真實照片加來源標籤、螢光筆、虛線註記）
  - BubbleBrainBB/BB-Video（⭐243）— `collage`（紙拼貼新聞解說）、`newsreel`（1930 年代新聞影片風）、`mystery`（假科普節目／案件檔案風）
  - Vincentwei1021/anything2explainer（⭐3,810，授權 other）— https://github.com/Vincentwei1021/anything2explainer　（描述寫「題目進、旁白解說影片出」，具體風格我沒細看）

### 2.5 Neo-brutalism 新粗獷

- **視覺特徵**
  - 配色：高飽和色塊（黃、粉、藍）配純黑、白底。
  - 字體：粗體或等寬字；neubrutalism.com 的 README 列出「十款字體，分標題、內文、等寬四種角色」。
  - 造型：約 3px 黑色邊框、約 5px 的不透明硬陰影、圓角為 0（neubrutalism.com README 的設計 token 區塊）。
  - 動態節奏：硬切、方塊位移、按鈕「按下」時陰影消失（我的歸納）。
  - 音效（我的建議）：乾脆的點擊聲、不加混響。
- **適合題材**：工程師、工具、資安警示、較有態度的短評。
- **代表來源**
  - ComradeAERGO/Awesome-Neobrutalism（⭐264，CC0）— https://github.com/ComradeAERGO/Awesome-Neobrutalism
  - neubrutalism/neubrutalism.com（⭐39，MIT）— https://github.com/neubrutalism/neubrutalism.com
  - ANIBIT14/boldkit（⭐137，MIT）— https://github.com/ANIBIT14/boldkit
  - Bridgetamana/neobrutal-ui（⭐76，MIT）— https://github.com/Bridgetamana/neobrutal-ui
  - infm5/neubrutalism_ui（⭐125，CC0）— https://github.com/infm5/neubrutalism_ui
  - bangtutorial/bang-motion — 「Brutalist mono」方向：黑白硬網格、等寬加窄體、硬切與閃爍游標（README）

### 2.6 Glassmorphism／Aurora／Liquid Glass

- **視覺特徵**
  - 配色：深色漸層底、柔和光暈，卡片是半透明加背景模糊與細亮邊（mg-styles-15 的 Aurora & Glassmorphism；README）。
  - 字體：乾淨的無襯線，字重偏細到中等。
  - 動態節奏：慢、緩進緩出、光暈緩慢漂移；Grainy gradient 還會加細顆粒（bang-motion README）。
  - 轉場：鏡頭穿過發光形狀、圖層展開（README）。
  - 音效（我的建議）：柔和的合成器長音、輕微的氣流聲。
- **適合題材**：AI、科技產品、創作工具。
- **提醒（歸納）**：背景模糊在 Mografy 的 canvas 算繪中成本較高，需先實測；Mografy 預設的光暈（glow）曾把米色背景洗白，要注意。
- **代表來源**
  - rdev/liquid-glass-react（⭐6,851，MIT）— https://github.com/rdev/liquid-glass-react　（網頁元件，用於觀察折射與高光的呈現方式）
  - Kyant0/AndroidLiquidGlass（⭐4,912，Apache-2.0）— https://github.com/Kyant0/AndroidLiquidGlass
  - miketromba/css.glass（⭐458）— https://github.com/miketromba/css.glass　（Glassmorphism CSS 產生器）
  - JUNGHERZ/GlassKit（⭐20，MIT）— https://github.com/JUNGHERZ/GlassKit
  - Vincentwei1021/mg-styles-15 — Aurora & Glassmorphism、3D Render、Liquid Motion
  - bangtutorial/bang-motion — Grainy gradient、Luxury dark

### 2.7 Y2K／Synthwave／VHS／CRT 復古

- **視覺特徵**
  - 配色：霓虹粉紫青、夕陽漸層網格地平線（Synthwave）；褪色色調加顆粒（Retro / analog）。
  - 字體：70–90 年代幾何字、鉻金屬或像素字（bang-motion 的 Retro / analog 描述為 70s–90s geometric）。
  - 效果：掃描線、色偏（RGB split）、VHS 抖動、CRT 彎曲（ntsc-rs、URP_RetroCRTShader、ditherer 的功能描述）。
  - 動態節奏：可控的 glitch、粗糙的推近、定格（bang-motion README）。
  - 音效（我的建議）：磁帶倒帶聲、電視雜訊、合成器琶音。
- **適合題材**：懷舊、梗圖、舊科技考古、音樂。
- **Y2K 與 Frutiger Aero 的說明**：GitHub 上查到的 Y2K 相關 repo 多為桌面主題或小工具，不是動態影片作品；我只當作視覺關鍵字參考（Y2Kmeter：Y2K 風格桌面音訊儀表；hyper-aero：Frutiger Aero／Y2K 桌面主題）。
- **代表來源**
  - ntsc-rs/ntsc-rs（⭐2,761，授權 other）— https://github.com/ntsc-rs/ntsc-rs　（VHS 效果，有 After Effects／Premiere 外掛）
  - gyng/ditherer（⭐99，MIT）— https://github.com/gyng/ditherer　（瀏覽器內抖色、故障藝術、CRT／VHS 濾鏡）
  - Cyanilux/URP_RetroCRTShader（⭐266，MIT）— https://github.com/Cyanilux/URP_RetroCRTShader
  - Vincentwei1021/mg-styles-15 — 80s Synthwave / VHS 影片（NEON DRIVE）
  - BubbleBrainBB/BB-Video — `newsreel`、`rubberhose`、`trailer`、`goldenage`
  - sweetorange1/Y2Kmeter（⭐158，GPL-3.0）— https://github.com/sweetorange1/Y2Kmeter
  - jotaperom/hyper-aero（⭐87，GPL-3.0）— https://github.com/jotaperom/hyper-aero

### 2.8 像素／終端機／ASCII／科幻 HUD

- **視覺特徵**
  - 配色：黑底綠或琥珀字、有限色盤（像素）；青藍高光的 HUD 框線（Cyberpunk HUD / FUI）。
  - 字體：等寬字、點陣字；游標閃爍（bang-motion 的 Brutalist mono 也有此特徵）。
  - 動態節奏：逐字打出、一格一格的 sprite 動畫（pixelfx 的特效以「演出」完整動作，如蓄力、出招、收招）、HUD 框線描繪出現。
  - 轉場：硬切、掃描線擦除（我的歸納）。
  - 音效（我的建議）：8-bit 嗶聲、鍵盤打字聲（BB-Video 的 pixel 樣式提到 chiptune，README）。
- **適合題材**：資料工程、資安、駭客、程式入門梗；對工程師族群最容易有共鳴。
- **代表來源**
  - patch-gg/pixelfx（⭐10,507，MIT）— https://github.com/patch-gg/pixelfx　（244 個像素特效，每個都是一小段程式碼）
  - aseprite/aseprite（⭐41,304）— https://github.com/aseprite/aseprite　（像素動畫編輯器）
  - Orama-Interactive/Pixelorama（⭐11,278，MIT）— https://github.com/Orama-Interactive/Pixelorama
  - piskelapp/piskel（⭐13,037，Apache-2.0）— https://github.com/piskelapp/piskel
  - arwes/arwes（⭐7,576，MIT）— https://github.com/arwes/arwes　（科幻 UI 框架，含動畫與音效；README 註明專案已不再維護）
  - BubbleBrainBB/BB-Video — `pixel`、`ascii`
  - Vincentwei1021/mg-styles-15 — Pixel Art（PIXEL QUEST）、Cyberpunk HUD / FUI（KESTREL-9）
  - jvalen/pixel-art-react（⭐6,078，MIT）— https://github.com/jvalen/pixel-art-react

### 2.9 水墨 sumi-e／手繪筆觸

- **視覺特徵**
  - 配色：墨黑的濃淡、紙白留白，加一點朱紅印章（Shanshui 的收尾是蓋印章後畫面化回紙面；README）。Beyondsumi 有三種：Sumi Dark（黑白筆刷加鮮紅）、Sumi Light（深色色鉛筆）、Sumi Vector（程式畫的乾淨線條與彩繪天空）（README）。
  - 動態節奏：先下最深的墨，再逐步暈開；Beyondsumi 強調「每個動作都是一張畫」，一般動作每秒 12 張、快動作 24 張，不用變形或放大靜圖假裝動畫（README）。
  - 轉場：霧氣、卷軸展開、水氣滲透、雪蓋過畫面（Shanshui 各場的轉場，README）。
  - 音效：Shanshui 的配樂為古箏、簫、頌缽、風與水聲（README 描述）；我的建議是 Reel 也以自然音加輕樂器為主。
- **適合題材**：詩、歷史、哲思、慢節奏的故事。
- **代表來源**
  - Leonxlnx/shanshui（⭐91，MIT）— https://github.com/Leonxlnx/shanshui　（十幅山水，WebGL2 加 Canvas2D 全程式生成）
  - beyondtahir/beyondsumi（⭐114，授權 other）— https://github.com/beyondtahir/beyondsumi
  - cloveric/claude-drawing-skill（⭐521，MIT）— https://github.com/cloveric/claude-drawing-skill　（83 種程式畫風，含水墨）
  - acamposuribe/p5.brush（⭐1,535，MIT）— https://github.com/acamposuribe/p5.brush　（p5.js 的自訂筆刷、自然填色與排線）
  - TwentyfiveBTea/ink-wash-poster（⭐70，AGPL-3.0）— https://github.com/TwentyfiveBTea/ink-wash-poster
  - DCtheTall/webgl-landscape（⭐6）— https://github.com/DCtheTall/webgl-landscape　、mharitsnf/Godot-Sumi-E-Shader（⭐7，MIT）— https://github.com/mharitsnf/Godot-Sumi-E-Shader　（水墨 shader，規模小，僅觀摩技法）
  - BubbleBrainBB/BB-Video — `ink`（水墨手卷）、`watercolour`、`pencil`
  - JohnHeibel/ClaudeAnimationBase（⭐3,401，MIT）— https://github.com/JohnHeibel/ClaudeAnimationBase　（p5.js 加 p5.brush 的手繪卡通起始套件）
- **授權注意**：ink-wash-poster 為 AGPL-3.0，只看不引用。

### 2.10 Isometric 等角視角

- **視覺特徵**
  - 配色：柔和的平面色塊搭三種明暗面，或單色細線稿。
  - 造型：方塊底座、低多邊形建築、傳送帶、小人與貨車自己動；跟著「一件東西」走過整個系統，路線畫在地面上，被講到的部件抬起，其餘淡出（BB-Video 的 `isometric` 描述；mg-styles-15 的 ISOPOLIS）。
  - 線稿版：hairline 是 33 個會回應指標的等角線稿人物（README）。
  - 動態節奏：方塊依序長出、鏡頭慢速旋轉。
  - 音效（我的建議）：機械喀噠聲、輕快的合成器。
- **適合題材**：系統架構、資料流程、供應鏈、城市／基礎建設的解說。
- **代表來源**
  - jdan/isomer（⭐2,906，MIT）— https://github.com/jdan/isomer　（HTML5 canvas 的等角繪圖函式庫，專案較舊）
  - lucasmarkes/hairline（⭐4,259，MIT）— https://github.com/lucasmarkes/hairline
  - wheresryan22/anatomy（⭐30,162，MIT）— https://github.com/wheresryan22/anatomy　（描述為建立等角機械解剖插圖的 agent skill；我沒細看成品）
  - Vincentwei1021/mg-styles-15 — Isometric 2.5D
  - BubbleBrainBB/BB-Video — `isometric`、`cutaway`
  - jasonlong/isometric-contributions（⭐3,710，MIT）— https://github.com/jasonlong/isometric-contributions　（把 GitHub 貢獻圖變成等角像素風，可當小彩蛋參考）

### 2.11 印刷質感：Riso／半調／紙拼貼／Bauhaus／Swiss

- **視覺特徵**
  - Riso（孔版）：兩個點綴套色重疊、輕微錯位、網點（README：spot-colour overprint, halftone, slight misregistration）。eian-riso-broll 的重點是把口播稿變成雙色孔版風的資訊動畫，輸出 1080×1920 mp4，類型包括大數字、多變少、前後對比、關鍵引言（README）。
  - 半調／單色編輯風：暖色紙張、半調照片、積極運用負空間（mono-color-skill README）。
  - 紙拼貼：撕紙、網點照片、膠帶、橡皮章（BB-Video `collage`）。
  - Bauhaus／構成主義：幾何、三原色、斜向文字（BB-Video `bauhaus`；mg-styles-15 的 Geometric Bauhaus）。
  - Swiss：網格加巨型無襯線字，黑色加一個品牌點綴色（BB-Video `swiss`）。
  - 動態節奏：偏靜態構圖、逐層疊上；轉場是頁面翻動或紙張滑入（我的歸納）。
  - 音效（我的建議）：紙張聲、印章聲、簡約的 lo-fi 節拍。
- **適合題材**：編輯感、文青、閱讀筆記、品牌調性明確的內容。eian-riso-broll 特別面向短影音的 1080×1920 直式。
- **代表來源**
  - YIAN6557/eian-riso-broll（⭐375，授權 other）— https://github.com/YIAN6557/eian-riso-broll
  - yanliudesign/mono-color-skill（⭐3,776，MIT）— https://github.com/yanliudesign/mono-color-skill
  - antiboredom/p5.riso（⭐378，授權 other）— https://github.com/antiboredom/p5.riso　（p5.js 孔版套色函式庫）
  - pyang5166/gbro-collage-broll（⭐2,088，MIT）— https://github.com/pyang5166/gbro-collage-broll　（半調紙拼貼 B-roll；描述中使用其他影像服務，我沒有驗證細節）
  - BubbleBrainBB/BB-Video — `riso`、`pop`、`bauhaus`、`swiss`、`manga`
  - Vincentwei1021/mg-styles-15 — Collage / Cut-out、Geometric Bauhaus、Line Art
  - jdrhyne/volks-typo（⭐57，MIT）— https://github.com/jdrhyne/volks-typo　（Bauhaus 現代主義的網站主題，僅觀摩排版）

---

## 附錄 A：工具與框架（做出上述風格的底層）

| 工具 | 用途 | 來源（⭐，2026-12-02） |
|---|---|---|
| Mografy | 用 Canvas 程式做動態圖文，可匯出 MP4、Lottie、SVGA；README 列出附帶的 extras：cinema、cjk、three、d3、p5、music、walkthrough、stage | https://github.com/mografy/mografy （⭐84，MIT） |
| Remotion | 用 React 程式化做影片 | https://github.com/remotion-dev/remotion （⭐77,223，授權標示非標準） |
| HyperFrames | HTML + GSAP 做影片、由 AI agent 操作的開源工具（描述為 AI 影片編輯器） | https://github.com/heygen-com/hyperframes （⭐94,535，Apache-2.0；我只看描述，規模數字很大，我沒有進一步驗證） |
| Motion Canvas | 以程式（TypeScript）視覺化想法 | https://github.com/motion-canvas/motion-canvas （⭐20,684，MIT） |
| Revideo | 用程式做影片（描述為用程式做影片，細節未查） | https://github.com/midrender/revideo （⭐4,258，MIT） |
| Manim | 數學解說動畫 | https://github.com/3b1b/manim 、https://github.com/ManimCommunity/manim |
| Lottie | 把 After Effects 動畫匯出為可在各平台播放的格式 | https://github.com/airbnb/lottie-web （⭐32,770，MIT）、https://github.com/LottieFiles/awesome-lottie （⭐335，清單） |
| GSAP | 高效能 JS 動畫 | https://github.com/greensock/GSAP （⭐31,683） |
| mo.js | 網頁動態圖形工具箱 | https://github.com/mojs/mojs （⭐18,958，MIT） |
| Theatre.js | 網頁的動態設計編輯器 | https://github.com/theatre-js/theatre （⭐13,220，Apache-2.0） |
| p5.js | 創意程式（生成藝術） | https://github.com/processing/p5.js （⭐24,477，LGPL-2.1） |
| awesome-creative-coding | 創意程式資源清單 | https://github.com/terkelg/awesome-creative-coding （⭐15,682） |
| awesome-generative-art | 生成藝術資源清單 | https://github.com/kosmos/awesome-generative-art （⭐1,858，最後更新 2024-06） |
| awesome-motion-graphics | 免費動態圖形資源清單（字型、特效、shader、轉場等） | https://github.com/beast-ofcourse/awesome-motion-graphics （⭐15，MIT；規模小，僅當線索） |
| LottieFiles/motion-design-skill | 動態設計通則：時間、緩動、編排、迪士尼動畫原則（給 AI agent 的說明） | https://github.com/LottieFiles/motion-design-skill （⭐4,040，MIT） |
| kylezantos/design-motion-principles | 動態設計原則（描述為 skill） | https://github.com/kylezantos/design-motion-principles （⭐1,687，MIT） |
| After Effects 範本／表達式 | 範本類 repo 在 GitHub 上很少，多為自動化工具 | 例：https://github.com/docsforadobe/after-effects-expression-reference （⭐48）；後者是參考文件 |

### After Effects 範本的說明
我用「after effects templates」、「mogrt」、「bodymovin」搜尋，GitHub 上沒有找到像樣的「可直接當風格參考的 AE 範本庫」，結果多為批次算圖、表達式與 Lottie 播放器。AE 範本主要在 GitHub 以外的平台販售或分享，這部分留給其他平台的蒐集（未在本次範圍驗證）。

### 多風格集合（一次看多種風格，最有價值的入口）
- Vincentwei1021/mg-styles-15（⭐4,354）— 15 種風格各一支成片，含提示詞與原始碼。
- BubbleBrainBB/BB-Video（⭐243）— README 稱 43 種風格，分「手繪與繪畫」「紙藝與工藝」「印刷與平面」「復古影片與卡通」「3D 與圖解」「解說與宣傳格式」六組。
- bangtutorial/bang-motion（⭐3,418）— 10 種風格方向加 19 種開場結構，其 README 的「風格方向表」整理了背景、字體、招牌動態、適合題材，格式很值得借鏡。
- iart-ai/motion-skills（⭐2,538）— 56 個 skill、19 個主題包。
- cloveric/claude-drawing-skill（⭐521）— 83 種程式畫風（靜態插畫為主）。
- Leonxlnx/cinetic（⭐1,651，MIT）— https://github.com/Leonxlnx/cinetic　（電影感發佈影片，我只看描述）

---

## 附錄 B：Mografy 對應建議（我的歸納，需實測）

Mografy README 提到可附帶的 extras：`cinema`（鏡頭移動與轉場）、`cjk`（直排中日文字）、`three`（Three.js）、`d3`（資料視覺化）、`p5`（p5.js 生成草圖）、`music`、`walkthrough`、`stage`（產品 UI）。以下是我認為哪些風格較容易用它做：

| 風格 | Mografy 做起來的難易（我的判斷） | 可能用到 |
|---|---|---|
| 1 動態字體 | 容易 | 內建文字動畫、cinema |
| 2 扁平插畫 | 容易 | 手繪向量形狀加彈性緩動 |
| 3 資料視覺化 | 容易 | d3 |
| 4 視覺新聞 | 中 | 自繪卡片、cinema 鏡頭 |
| 5 新粗獷 | 容易 | 純形狀與字 |
| 6 玻璃擬態 | 中到難 | 背景模糊需實測 |
| 7 復古／VHS | 中 | 需自己畫掃描線、色偏 |
| 8 像素／終端機 | 容易 | 逐字打出、點陣 |
| 9 水墨 | 中到難 | p5（含 p5.brush 類筆刷思路）、cjk |
| 10 等角 | 中 | three 或自己算等角投影 |
| 11 印刷質感 | 中 | 網點與錯位需自己畫 |

注意事項（來自實測經驗）：Mografy 預設 glow 會把米色背景洗白，需設 `glow` 0；字幕與標題要避開 IG 上下安全區。

---

## 附錄 C：已蒐集 repo 清單（共 65 個，含 star 數；2026-12-02）

> 下列星數取自 `gh search repos`，並抽查 7 個以 `gh api` 複核，數字一致。多為風格資料集、清單與工具。

heygen-com/hyperframes 94,535｜3b1b/manim 97,183｜remotion-dev/remotion 77,223｜ManimCommunity/manim 43,234｜aseprite/aseprite 41,304｜airbnb/lottie-web 32,770｜greensock/GSAP 31,683｜wheresryan22/anatomy 30,162｜processing/p5.js 24,477｜motion-canvas/motion-canvas 20,684｜mojs/mojs 18,958｜terkelg/awesome-creative-coding 15,682｜theatre-js/theatre 13,220｜piskelapp/piskel 13,037｜3b1b/videos 11,571｜Orama-Interactive/Pixelorama 11,278｜patch-gg/pixelfx 10,507｜arwes/arwes 7,576｜rdev/liquid-glass-react 6,851｜jvalen/pixel-art-react 6,078｜Kyant0/AndroidLiquidGlass 4,912｜Vincentwei1021/mg-styles-15 4,354｜midrender/revideo 4,258｜lucasmarkes/hairline 4,259｜LottieFiles/motion-design-skill 4,040｜Vincentwei1021/anything2explainer 3,810｜yanliudesign/mono-color-skill 3,776｜jasonlong/isometric-contributions 3,710｜bangtutorial/bang-motion 3,418｜JohnHeibel/ClaudeAnimationBase 3,401｜jdan/isomer 2,906｜ntsc-rs/ntsc-rs 2,761｜iart-ai/motion-skills 2,538｜dexplo/bar_chart_race 1,455｜Jannchie/anichart.js 1,129｜acamposuribe/p5.brush 1,535｜pyang5166/gbro-collage-broll 2,088｜kosmos/awesome-generative-art 1,858｜Leonxlnx/cinetic 1,651｜kylezantos/design-motion-principles 1,687｜motion-canvas/examples 1,180｜AgriciDaniel/claude-shorts 665｜cloveric/claude-drawing-skill 521｜bchao1/chart-race-react 523｜antiboredom/p5.riso 378｜YIAN6557/eian-riso-broll 375｜reactvideoeditor/remotion-templates 310｜ComradeAERGO/Awesome-Neobrutalism 264｜Cyanilux/URP_RetroCRTShader 266｜BubbleBrainBB/BB-Video 243｜0xpratzyy/subtle 163｜marioecg/codrops-kinetic-typo 184｜DanteAlighieri13210914/pv-tool 462｜miketromba/css.glass 458｜LottieFiles/awesome-lottie 335｜ANIBIT14/boldkit 137｜codrops/KineticTypePageTransition 131｜hatemhosny/racing-bars 133｜beyondtahir/beyondsumi 114｜Leonxlnx/shanshui 91｜mografy/mografy 84｜gyng/ditherer 99｜TwentyfiveBTea/ink-wash-poster 70｜neubrutalism/neubrutalism.com 39｜beast-ofcourse/awesome-motion-graphics 15

---

## 3. 我的整體觀察與限制

1. **最有用的幾個來源**：mg-styles-15（成片＋提示詞＋原始碼）、BB-Video（風格最多）、bang-motion（風格方向表最清楚）。
2. **較適合短影音新聞／科普的風格**：4 視覺新聞、8 終端機／像素、3 資料視覺化、9 水墨、1 動態字體。
3. **限制**：
   - 我沒有實際觀看這些 repo 的成片，風格描述來自文字，實際取用前建議再確認。
   - 許多「agent skill」類 repo 星數很高但內容偏行銷，我只取其風格分類。
   - GitHub 的搜尋是以星數排序，會漏掉小而美的個人作品集；Behance、Dribbble、Awwwards 等不在本次範圍。
   - 搜尋 API 一度遇到速率限制，我已等待後重跑；個別關鍵字（isometric illustration css、pixel art terminal animation 等長詞組）搜不到結果，改用短詞。
4. **不要做的事**：不複製他人成片或原圖；不使用他人作品當素材；若要引用風格，只寫「受 X 風格啟發」並自行繪製。
