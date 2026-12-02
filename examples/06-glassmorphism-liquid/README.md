# 06-glassmorphism-liquid：玻璃擬態與流動 Glassmorphism / Liquid

流動色塊背景、毛玻璃面板（透出模糊的背景）、液態形狀，面板依序浮現。

[![preview](preview.gif)](preview.mp4)

_GIF 為縮小版（無聲）；點圖可看有配樂的 `preview.mp4`，靜態圖為 `preview.jpg`。_

`preview.mp4`：1080×1920、30 fps、7.5 秒，附 Mografy 內建音樂生成器做的短配樂（可靜音）。

## 這個風格的重點

- **毛玻璃做法**：面板內把背景「再畫一次」並套 `blur(26px)`，再疊 16% 白色與斜向高光，最後描一圈半透明白細邊。
- **背景放銳利的小物件**（圓環、色點、方塊），穿過面板就變模糊，玻璃感才看得出來。
- **液態色塊**：圓形半徑用數個 `sin` 疊加起伏，形成緩慢蠕動的不規則形狀，漸層填色。
- **面板浮現**：由 92% 放大到 100% 並淡入，裡面的開關滑動、膠囊高亮。
- 深紫藍底加粉橘、青、紫，面板文字一律白色。

配色：BG1 `#2B1B6B`、BG2 `#0F1E5C`、PINK `#FF6FB1`、ORANGE `#FFA85C`、CYAN `#4FD8FF`、VIOLET `#8A6BFF`。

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
cp -r examples/06-glassmorphism-liquid/src mografy-ws/projects/06-glassmorphism-liquid
cd mografy-ws

# 3. 檢查、預覽、匯出
npx mografy check projects/06-glassmorphism-liquid
npx mografy dev projects/06-glassmorphism-liquid      # 開啟播放器即時預覽
npx mografy export projects/06-glassmorphism-liquid --orientation portrait --resolution 1080p --codec h264 -o preview.mp4
# 輸出檔在 projects/06-glassmorphism-liquid/renders/preview.mp4（`-o` 只能指定 renders/ 內的檔名）
```

## 怎麼改字

文字都寫在 `scenes/main.ts`：標題 `透明感`、副標 `毛玻璃 流動色彩`、面板文字 `玻璃卡片` 與 `模糊背景 柔和邊框`、膠囊 `流動 玻璃 光澤`。

**改完文字一定要重建字型子集**，不然新的字會變成空白：

```bash
pip install fonttools
python3 tools/subset_fonts.py        # 需要系統裝有 Noto Sans/Serif CJK，路徑可用參數指定，說明見檔案開頭
```

字型（兩個 `Demo Sans` 字重）：
- `assets/DemoSans-Bold.otf`、`assets/DemoSans-Regular.otf`：由 Noto Sans CJK TC 縮減成只含示範文字的子集
- 授權：SIL Open Font License 1.1（全文在 `assets/OFL-NotoCJK.txt`），來源 https://github.com/notofonts/noto-cjk

## 怎麼改顏色

顏色是 `scenes/main.ts` 開頭附近的 `const` 常數（BG1 `#2B1B6B`、BG2 `#0F1E5C`、PINK `#FF6FB1`、ORANGE `#FFA85C`、CYAN `#4FD8FF`、VIOLET `#8A6BFF`），直接改色碼即可；改 `colorLerp` 用到的顏色時請用 `#rrggbb` 格式（Mografy 的 `colorLerp` 不接受 `rgba()`）。

## 怎麼改節奏

面板 A 在 1.8 到 2.7 秒、面板 B 在 4.4 到 5.3 秒浮現，開關在 3.4 到 3.9 秒滑動；色塊動作由 `ground()` 內的 `Math.sin(t * …)` 係數控制。 總長在檔案開頭的 `DUR`，改長度時請同步改 `meta.duration`（已使用 `DUR`）與 `music-src/music.json` 的 `duration`，並重新產生音樂。

## 安全區

為了在 IG／Reels 不被介面蓋住，所有文字都放在畫面 y 從 270 到 1200 之間、x 從 80 到 960 之間；插圖可以超出但不放重要文字。

## 已知限制

- 這支用了 `ctx.filter = blur()`，每個面板一次，是 6 個範例中最耗效能的（`check` 量到最慢約 70 ms，仍低於 100 ms 警戒線），匯出稍慢。
- 面板後面請避免放白色大色塊，否則白字會被白色背景吃掉。
- 範例文案是中性的示範字樣；圖形與配色皆為原創，沒有模仿特定品牌，也沒有使用他人素材。
- 字型子集只含示範用字，換文字要重建（見上）。
