# 03-data-viz-animation：資料視覺化動畫 Data Viz Animation

長條圖長出來、點出最高值、長條縮成圓點再連成折線，圓點是前後兩段的銜接物。

[![preview](preview.gif)](preview.mp4)

_GIF 為縮小版（無聲）；點圖可看有配樂的 `preview.mp4`，靜態圖為 `preview.jpg`。_

`preview.mp4`：1080×1920、30 fps、7.5 秒，附 Mografy 內建音樂生成器做的短配樂（可靜音）。

## 這個風格的重點

- **先長、再指出、再變形**：每個階段只做一件事。
- **數字滾動（count-up）**：最高值 0 到 72 以 `ease.outQuart` 爬升。
- **同一個圓點交棒**：長條縮到頂端變成圓點，折線再由這些圓點連起來，不重畫新圖表。
- **弱化其他、突顯重點**：最高的長條轉琥珀色，其他變暗。
- 深藍漸層底、青色資料色、琥珀色強調，格線只用 10% 白。

配色：BG1 `#13233A`、BG2 `#0B1424`、INK `#EAF2FF`、MUTE `#8499B6`、CYAN `#38D6C4`、AMBER `#FFB547`。

## 專案內容（`src/`，可整個複製出去獨立使用）

```
src/
├─ mografy.json          設定：場景檔、字型、音樂、輸出（glow 與 grain 已關閉，預設的 glow 會把淺色背景洗白）
├─ scenes/main.ts        整支動畫，一個檔案，開頭幾行是共用小工具，後半是這個風格本身
├─ assets/               字型子集、授權檔、music.mp3
├─ music-src/music.json  配樂設定（`bpm`、段落、音效點），改完用 Mografy 的 score.py 重新產生 music.mp3
├─ tools/subset_fonts.py 改了文字之後重建字型子集
├─ style.md              設計與動態決定
└─ tsconfig.json         只給編輯器用
```

## 怎麼執行與匯出

需要 Node.js 22.12 以上，以及 Mografy 0.1.4（用 `npx` 就會自動下載，第一次會下載 Chromium 與 FFmpeg）。

```bash
# 1. 建一個 Mografy 工作區
npx mografy@latest init mografy-ws

# 2. 把這個範例放進工作區的 projects/
cp -r examples/03-data-viz-animation/src mografy-ws/projects/03-data-viz-animation
cd mografy-ws

# 3. 檢查、預覽、匯出
npx mografy check projects/03-data-viz-animation
npx mografy dev projects/03-data-viz-animation      # 開啟播放器即時預覽
npx mografy export projects/03-data-viz-animation --orientation portrait --resolution 1080p --codec h264 -o preview.mp4
# 輸出檔在 projects/03-data-viz-animation/renders/preview.mp4（`-o` 只能指定 renders/ 內的檔名）
```

## 怎麼改字

文字都寫在 `scenes/main.ts`：標題 `數據會說話`、`LABELS`（橫軸標籤）、`VALUES`（資料，0 到 80）、`最高值`、`持續成長`、`示範數據`。

**改完文字一定要重建字型子集**，不然新的字會變成空白：

```bash
pip install fonttools
python3 tools/subset_fonts.py        # 需要系統裝有 Noto Sans/Serif CJK，路徑可用參數指定，說明見檔案開頭
```

字型（兩個 `Demo Sans` 字重）：
- `assets/DemoSans-Bold.otf`、`assets/DemoSans-Regular.otf`：由 Noto Sans CJK TC 縮減成只含示範文字的子集
- 授權：SIL Open Font License 1.1（全文在 `assets/OFL-NotoCJK.txt`），來源 https://github.com/notofonts/noto-cjk

## 怎麼改顏色

顏色是 `scenes/main.ts` 開頭附近的 `const` 常數（BG1 `#13233A`、BG2 `#0B1424`、INK `#EAF2FF`、MUTE `#8499B6`、CYAN `#38D6C4`、AMBER `#FFB547`），直接改色碼即可；改 `colorLerp` 用到的顏色時請用 `#rrggbb` 格式（Mografy 的 `colorLerp` 不接受 `rgba()`）。

## 怎麼改節奏

長條出現 0.7 秒起，數字 2.2 到 3.4 秒，長條縮成圓點 3.7 到 4.5 秒，折線 4.3 到 5.5 秒，標註 5.9 秒；都是 `prog(time, a, b)` 的數字。 總長在檔案開頭的 `DUR`，改長度時請同步改 `meta.duration`（已使用 `DUR`）與 `music-src/music.json` 的 `duration`，並重新產生音樂。

## 安全區

為了在 IG／Reels 不被介面蓋住，所有文字都放在畫面 y 從 270 到 1200 之間、x 從 80 到 960 之間；插圖可以超出但不放重要文字。

## 已知限制

- 資料是示範用的假數字，畫面上有「示範數據」字樣；用在真實內容時請換成真實資料並標明來源。
- 圖表以 5 筆資料為準；增減筆數時要同步改 `bx()` 的除數 5、`VALUES`、`LABELS`。
- 範例文案是中性的示範字樣；圖形與配色皆為原創，沒有模仿特定品牌，也沒有使用他人素材。
- 字型子集只含示範用字，換文字要重建（見上）。
