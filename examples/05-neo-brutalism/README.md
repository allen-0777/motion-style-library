# 05-neo-brutalism：新粗獷主義 Neo-brutalism

飽和色塊、8 px 黑色粗框、不模糊的硬陰影、粗體字，動作用 12 fps 階梯式。

[![preview](preview.gif)](preview.mp4)

_GIF 為縮小版（無聲）；點圖可看有配樂的 `preview.mp4`，靜態圖為 `preview.jpg`。_

`preview.mp4`：1080×1920、30 fps、7.5 秒，附 Mografy 內建音樂生成器做的短配樂（可靜音）。

## 這個風格的重點

- **粗黑邊框**：所有區塊都用同一個 `LW = 8` 的黑框。
- **硬陰影**：陰影是同形狀的純黑色塊，偏移 14 px，邊緣完全不模糊。
- **按鈕按下**：按下時陰影縮到 4 px、按鈕往右下移 10 px，看起來像真的被壓下去。
- **階梯式標題**：標題用 12 fps 取整的時間落下，帶一點機械感。
- 黃底配粉、藍、薄荷綠，顏色飽和、不做漸層。

配色：BG `#FFE55C`、INK `#111111`、PINK `#FF7AB6`、BLUE `#6D8BFF`、MINT `#45E0A0`、WHITE `#FFFFFF`。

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
cp -r examples/05-neo-brutalism/src mografy-ws/projects/05-neo-brutalism
cd mografy-ws

# 3. 檢查、預覽、匯出
npx mografy check projects/05-neo-brutalism
npx mografy dev projects/05-neo-brutalism      # 開啟播放器即時預覽
npx mografy export projects/05-neo-brutalism --orientation portrait --resolution 1080p --codec h264 -o preview.mp4
# 輸出檔在 projects/05-neo-brutalism/renders/preview.mp4（`-o` 只能指定 renders/ 內的檔名）
```

## 怎麼改字

文字都寫在 `scenes/main.ts`：標題 `lines` 陣列（`粗框`、`硬陰影`）、徽章 `新`、`CARDS` 陣列（標題 `t`、說明 `sub`）、按鈕 `按我` 與 `已按下`。

**改完文字一定要重建字型子集**，不然新的字會變成空白：

```bash
pip install fonttools
python3 tools/subset_fonts.py        # 需要系統裝有 Noto Sans/Serif CJK，路徑可用參數指定，說明見檔案開頭
```

字型（兩個 `Demo Sans` 字重）：
- `assets/DemoSans-Bold.otf`、`assets/DemoSans-Regular.otf`：由 Noto Sans CJK TC 縮減成只含示範文字的子集
- 授權：SIL Open Font License 1.1（全文在 `assets/OFL-NotoCJK.txt`），來源 https://github.com/notofonts/noto-cjk

## 怎麼改顏色

顏色是 `scenes/main.ts` 開頭附近的 `const` 常數（BG `#FFE55C`、INK `#111111`、PINK `#FF7AB6`、BLUE `#6D8BFF`、MINT `#45E0A0`、WHITE `#FFFFFF`），直接改色碼即可；改 `colorLerp` 用到的顏色時請用 `#rrggbb` 格式（Mografy 的 `colorLerp` 不接受 `rgba()`）。

## 怎麼改節奏

標題 0.15 與 0.55 秒；徽章 1.0 秒；卡片 1.8 與 2.4 秒；按鈕 3.2 秒滑入，4.6 秒按下，5.4 秒變色；都是數字常數。 總長在檔案開頭的 `DUR`，改長度時請同步改 `meta.duration`（已使用 `DUR`）與 `music-src/music.json` 的 `duration`，並重新產生音樂。

## 安全區

為了在 IG／Reels 不被介面蓋住，所有文字都放在畫面 y 從 270 到 1200 之間、x 從 80 到 960 之間；插圖可以超出但不放重要文字。

## 已知限制

- 陰影用實心色塊疊出來，不是 `shadowBlur`，所以不管縮放都保持銳利。
- 卡片只做 2 張加 1 個按鈕；再加卡片請往上移或縮小間距，避免超出下方安全區 y=1200。
- 範例文案是中性的示範字樣；圖形與配色皆為原創，沒有模仿特定品牌，也沒有使用他人素材。
- 字型子集只含示範用字，換文字要重建（見上）。
