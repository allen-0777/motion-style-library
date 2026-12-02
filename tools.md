# 工具與框架（tools.md）

> 做出各種動態圖文風格的底層工具。星數與授權為 2026-12-02 查詢；描述以 README／repo 描述為準，部分只讀描述、未實測。

## 本庫範例使用的工具

| 工具 | 用途 | 來源 |
|---|---|---|
| Mografy | 用 Canvas 程式做動態圖文，可匯出 MP4、Lottie、SVGA；README 列出附帶 extras：`cinema`、`cjk`、`three`、`d3`、`p5`、`music`、`walkthrough`、`stage` | https://github.com/mografy/mografy （⭐84，MIT） |

Mografy 實測備註（0.1.4）：場景以 TypeScript `renderFrame` 撰寫；`mografy.json` 的 audio 需 `bpm`；沒有 `ease.outBack`；預設 glow 會洗白淺色背景（設 `render.glow` 0）；內建 `score.py` 可自製配樂。

## 其他動態圖形工具

| 工具 | 用途 | 來源（⭐） |
|---|---|---|
| Remotion | 用 React 程式化做影片 | https://github.com/remotion-dev/remotion （⭐77,223，授權在 GitHub 顯示為非標準，商用前請自行查證） |
| HyperFrames | HTML + GSAP 做影片、由 AI agent 操作（只看描述，星數很大未進一步驗證） | https://github.com/heygen-com/hyperframes （⭐94,535，Apache-2.0） |
| Motion Canvas | 以 TypeScript 程式化視覺化想法 | https://github.com/motion-canvas/motion-canvas （⭐20,684，MIT） |
| Revideo | 用程式做影片（細節未查） | https://github.com/midrender/revideo （⭐4,258，MIT） |
| Manim | 數學解說動畫 | https://github.com/3b1b/manim （⭐97,183，MIT）、https://github.com/ManimCommunity/manim （⭐43,234，MIT） |
| Lottie | 把 After Effects 動畫匯出為跨平台格式 | https://github.com/airbnb/lottie-web （⭐32,770，MIT）、https://github.com/LottieFiles/awesome-lottie （⭐335，清單） |
| GSAP | 高效能 JS 動畫 | https://github.com/greensock/GSAP （⭐31,683） |
| mo.js | 網頁動態圖形工具箱 | https://github.com/mojs/mojs （⭐18,958，MIT） |
| Theatre.js | 網頁的動態設計編輯器 | https://github.com/theatre-js/theatre （⭐13,220，Apache-2.0） |
| p5.js | 創意程式（生成藝術） | https://github.com/processing/p5.js （⭐24,477，LGPL-2.1） |
| p5.brush | p5.js 自訂筆刷 | https://github.com/acamposuribe/p5.brush （⭐1,535，MIT） |
| After Effects 表達式文件 | 參考文件（AE 範本在 GitHub 上很少，多為批次算圖與 Lottie 播放器） | https://github.com/docsforadobe/after-effects-expression-reference （⭐48） |

## 動態設計原則（給 agent 的說明文件）

- LottieFiles/motion-design-skill（⭐4,040，MIT）— https://github.com/LottieFiles/motion-design-skill ：時間、緩動、編排、迪士尼動畫原則。
- kylezantos/design-motion-principles（⭐1,687，MIT）— https://github.com/kylezantos/design-motion-principles

## 資源清單（awesome lists）

- terkelg/awesome-creative-coding（⭐15,682）— https://github.com/terkelg/awesome-creative-coding
- kosmos/awesome-generative-art（⭐1,858，最後更新 2024-06）— https://github.com/kosmos/awesome-generative-art
- beast-ofcourse/awesome-motion-graphics（⭐15，MIT，規模小僅當線索）— https://github.com/beast-ofcourse/awesome-motion-graphics

## 多風格集合（一次看多種風格的入口）

- Vincentwei1021/mg-styles-15（⭐4,354，MIT）— 15 種風格各一支成片，含提示詞與原始碼。
- BubbleBrainBB/BB-Video（⭐243，MIT）— README 稱 43 種風格，分「手繪與繪畫」「紙藝與工藝」「印刷與平面」「復古影片與卡通」「3D 與圖解」「解說與宣傳格式」六組。
- bangtutorial/bang-motion（⭐3,418，MIT）— 10 種風格方向加 19 種開場結構，其「風格方向表」格式值得借鏡。
- iart-ai/motion-skills（⭐2,538，MIT）— 56 個 skill、19 個主題包。
- cloveric/claude-drawing-skill（⭐521，MIT）— 83 種程式畫風（靜態插畫為主）。
- Leonxlnx/cinetic（⭐1,651，MIT）— 電影感發佈影片，只看描述。

## 生態觀察

- 「用 AI 程式碼生成動態圖」是 X 上最熱的製作方式話題，但它不是視覺風格；也有人批評此類內容容易同質化（單一觀點，不能泛化）。
- 部分 agent skill 類 repo 帶有行銷語氣與安裝指令；本庫只取風格描述，沒有安裝或執行。
