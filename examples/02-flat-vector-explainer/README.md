# 02-flat-vector-explainer：扁平向量解說 Flat Vector Explainer

扁平色塊、一步一圖示、卡片依序彈出，用虛線把三個步驟串起來。

[![preview](preview.gif)](preview.mp4)

_GIF 為縮小版（無聲）；點圖可看有配樂的 `preview.mp4`，靜態圖為 `preview.jpg`。_

`preview.mp4`：1080×1920、30 fps、7.5 秒，附 Mografy 內建音樂生成器做的短配樂（可靜音）。

## 這個風格的重點

- **色塊不描邊**：圖示都是圓、方、三角組成的實心色塊，加一層很淡的投影就好。
- **一個步驟一個動作**：燈泡亮起光芒、齒輪轉 90 度、紙飛機飛入，各自有一個小動畫，不同時搶戲。
- **固定版型**：三張卡片同寬同高，圖示在左、標題與說明在右，換內容不用重排。
- **虛線連接**：左側圓點一路畫下去，暗示順序。
- 淺綠底加青綠、珊瑚、太陽黃，色彩溫和、適合教學與科普。

配色：BG `#F3F7F0`、INK `#223049`、TEAL `#1F9E89`、CORAL `#FF7A59`、SUN `#FFC94A`、LILAC `#8E7CFF`、MUTE `#6C7A8C`。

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
cp -r examples/02-flat-vector-explainer/src mografy-ws/projects/02-flat-vector-explainer
cd mografy-ws

# 3. 檢查、預覽、匯出
npx mografy check projects/02-flat-vector-explainer
npx mografy dev projects/02-flat-vector-explainer      # 開啟播放器即時預覽
npx mografy export projects/02-flat-vector-explainer --orientation portrait --resolution 1080p --codec h264 -o preview.mp4
# 輸出檔在 projects/02-flat-vector-explainer/renders/preview.mp4（`-o` 只能指定 renders/ 內的檔名）
```

## 怎麼改字

文字都寫在 `scenes/main.ts`：標題 `三步驟看懂`、`ROWS` 陣列（每列的 `label`、`desc`、顏色 `col`、出現時間 `at`）、結尾句 `簡單圖形 清楚表達`。

**改完文字一定要重建字型子集**，不然新的字會變成空白：

```bash
pip install fonttools
python3 tools/subset_fonts.py        # 需要系統裝有 Noto Sans/Serif CJK，路徑可用參數指定，說明見檔案開頭
```

字型（兩個 `Demo Sans` 字重）：
- `assets/DemoSans-Bold.otf`、`assets/DemoSans-Regular.otf`：由 Noto Sans CJK TC 縮減成只含示範文字的子集
- 授權：SIL Open Font License 1.1（全文在 `assets/OFL-NotoCJK.txt`），來源 https://github.com/notofonts/noto-cjk

## 怎麼改顏色

顏色是 `scenes/main.ts` 開頭附近的 `const` 常數（BG `#F3F7F0`、INK `#223049`、TEAL `#1F9E89`、CORAL `#FF7A59`、SUN `#FFC94A`、LILAC `#8E7CFF`、MUTE `#6C7A8C`），直接改色碼即可；改 `colorLerp` 用到的顏色時請用 `#rrggbb` 格式（Mografy 的 `colorLerp` 不接受 `rgba()`）。

## 怎麼改節奏

`ROWS[i].at` 決定每張卡片出現的秒數（預設 1.3、2.5、3.7）；每個圖示動畫的時間寫在各自的 `prog(lt, a, b)` 中。 總長在檔案開頭的 `DUR`，改長度時請同步改 `meta.duration`（已使用 `DUR`）與 `music-src/music.json` 的 `duration`，並重新產生音樂。

## 安全區

為了在 IG／Reels 不被介面蓋住，所有文字都放在畫面 y 從 270 到 1200 之間、x 從 80 到 960 之間；插圖可以超出但不放重要文字。

## 已知限制

- 卡片文字只放 3 列；要加第四列，需自行把列距縮小，否則會超出安全區下緣 y=1200。
- 圖示（燈泡、齒輪、紙飛機）是用程式畫的，想換成別的圖示要自己改 `bulb` `gear` `plane` 函式。
- 範例文案是中性的示範字樣；圖形與配色皆為原創，沒有模仿特定品牌，也沒有使用他人素材。
- 字型子集只含示範用字，換文字要重建（見上）。
