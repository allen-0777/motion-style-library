# 01-kinetic-typography：動態字體 Kinetic Typography

只用文字當畫面：遮罩上滑、逐拍切字、逐字浮現、螢光筆掃過關鍵字。

[![preview](preview.gif)](preview.mp4)

_GIF 為縮小版（無聲）；點圖可看有配樂的 `preview.mp4`，靜態圖為 `preview.jpg`。_

`preview.mp4`：1080×1920、30 fps、7.5 秒，附 Mografy 內建音樂生成器做的短配樂（可靜音）。

## 這個風格的重點

- **文字就是主角**：沒有插圖，靠字級落差（180 到 700 px）和節奏製造張力。
- **遮罩上滑（mask reveal）**：文字從一條看不見的線後面升起，用 `clip` 實作，乾淨俐落。
- **逐拍切字**：每 0.34 秒換一個字，用 `ease.outExpo` 從 1.4 倍縮到 1 倍，像落在節拍上；下方小方塊顯示拍點進度。
- **關鍵字螢光筆**：一塊螢光色色塊掃過後，字改成深色壓在上面，視線自然落在關鍵字。
- 深色底加一個螢光黃綠，只用兩個顏色，對比最強。

配色：BG 背景 `#0E0E13`、INK 文字 `#F4F1EA`、LIME 強調 `#D7FF3A`、MUTE 次要 `#8C8A96`。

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
cp -r examples/01-kinetic-typography/src mografy-ws/projects/01-kinetic-typography
cd mografy-ws

# 3. 檢查、預覽、匯出
npx mografy check projects/01-kinetic-typography
npx mografy dev projects/01-kinetic-typography      # 開啟播放器即時預覽
npx mografy export projects/01-kinetic-typography --orientation portrait --resolution 1080p --codec h264 -o preview.mp4
# 輸出檔在 projects/01-kinetic-typography/renders/preview.mp4（`-o` 只能指定 renders/ 內的檔名）
```

## 怎麼改字

文字都寫在 `scenes/main.ts`：`scenes/main.ts` 的 `maskLine(...)` 呼叫（第一幕「文字」「會跳舞」）、`WORDS` 陣列（每拍的字、字級、顏色）、第三幕的 `chars`（`動態風格示範`）、`kw`（`關鍵字`）、`一眼就懂`。

**改完文字一定要重建字型子集**，不然新的字會變成空白：

```bash
pip install fonttools
python3 tools/subset_fonts.py        # 需要系統裝有 Noto Sans/Serif CJK，路徑可用參數指定，說明見檔案開頭
```

字型（兩個 `Demo Sans` 字重）：
- `assets/DemoSans-Bold.otf`、`assets/DemoSans-Regular.otf`：由 Noto Sans CJK TC 縮減成只含示範文字的子集
- 授權：SIL Open Font License 1.1（全文在 `assets/OFL-NotoCJK.txt`），來源 https://github.com/notofonts/noto-cjk

## 怎麼改顏色

顏色是 `scenes/main.ts` 開頭附近的 `const` 常數（BG 背景 `#0E0E13`、INK 文字 `#F4F1EA`、LIME 強調 `#D7FF3A`、MUTE 次要 `#8C8A96`），直接改色碼即可；改 `colorLerp` 用到的顏色時請用 `#rrggbb` 格式（Mografy 的 `colorLerp` 不接受 `rgba()`）。

## 怎麼改節奏

`BEAT = 0.34` 控制每拍長度；`T0 = 2.45` 是切字開始的時間；三幕的邊界寫在 `meta.shots`，各動畫的起訖秒數都是數字常數，可直接改。 總長在檔案開頭的 `DUR`，改長度時請同步改 `meta.duration`（已使用 `DUR`）與 `music-src/music.json` 的 `duration`，並重新產生音樂。

## 安全區

為了在 IG／Reels 不被介面蓋住，所有文字都放在畫面 y 從 270 到 1200 之間、x 從 80 到 960 之間；插圖可以超出但不放重要文字。

## 已知限制

- 第一幕進場那一格（0 秒）文字只露出一半，這是遮罩上滑的動作，不是被截斷。
- 單字字級超過 880 ÷ 字數 會自動縮小以免超出安全區。
- 範例文案是中性的示範字樣；圖形與配色皆為原創，沒有模仿特定品牌，也沒有使用他人素材。
- 字型子集只含示範用字，換文字要重建（見上）。
