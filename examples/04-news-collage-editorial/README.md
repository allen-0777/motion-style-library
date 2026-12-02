# 04-news-collage-editorial：新聞拼貼 / 編輯風 News Collage Editorial

紙張底、襯線報頭、剪貼勒索信標題、撕邊照片加膠帶、蓋章，用停格節奏表現手作感。

[![preview](preview.gif)](preview.mp4)

_GIF 為縮小版（無聲）；點圖可看有配樂的 `preview.mp4`，靜態圖為 `preview.jpg`。_

`preview.mp4`：1080×1920、30 fps、7.5 秒，附 Mografy 內建音樂生成器做的短配樂（可靜音）。

## 這個風格的重點

- **停格動畫（stop-motion）**：動作以 12 fps 取整、微抖動以 8 fps 更新，所以有手動換格的跳動感。
- **勒索信標題**：每個字一張色紙，旋轉角度、底色各不同，依序落下。
- **撕邊與膠帶**：照片下緣用固定亂數畫鋸齒，兩條半透明膠帶斜貼。
- **印章**：以 2.2 倍縮小「砸」到定位，紅色雙圈加「號外」。
- 照片是用圖形原創繪製的抽象風景（天空、太陽、山丘、半色調網點），不是任何人的圖片。

配色：PAPER `#E9E0CC`、INK `#1B1B1F`、RED `#D6402B`、BLUE `#2F5BA8`、YEL `#F2C94C`、GRN `#3F8F6B`、CREAM `#FBF6EA`。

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
cp -r examples/04-news-collage-editorial/src mografy-ws/projects/04-news-collage-editorial
cd mografy-ws

# 3. 檢查、預覽、匯出
npx mografy check projects/04-news-collage-editorial
npx mografy dev projects/04-news-collage-editorial      # 開啟播放器即時預覽
npx mografy export projects/04-news-collage-editorial --orientation portrait --resolution 1080p --codec h264 -o preview.mp4
# 輸出檔在 projects/04-news-collage-editorial/renders/preview.mp4（`-o` 只能指定 renders/ 內的檔名）
```

## 怎麼改字

文字都寫在 `scenes/main.ts`：報頭 `動態日報`、`風格示範版 第一期`、`HEAD` 陣列（每張色紙的字與顏色，預設 4 張）、印章 `號外`、底部 `剪貼 膠帶 印章`。

**改完文字一定要重建字型子集**，不然新的字會變成空白：

```bash
pip install fonttools
python3 tools/subset_fonts.py        # 需要系統裝有 Noto Sans/Serif CJK，路徑可用參數指定，說明見檔案開頭
```

字型（兩個 `Demo Sans` 字重，加一個 `Demo Serif`）：
- `assets/DemoSans-Bold.otf`、`assets/DemoSans-Regular.otf`：由 Noto Sans CJK TC 縮減成只含示範文字的子集
- `assets/DemoSerif-Bold.otf`：由 Noto Serif CJK TC Bold 縮減而成
- 授權：SIL Open Font License 1.1（全文在 `assets/OFL-NotoCJK.txt`），來源 https://github.com/notofonts/noto-cjk

## 怎麼改顏色

顏色是 `scenes/main.ts` 開頭附近的 `const` 常數（PAPER `#E9E0CC`、INK `#1B1B1F`、RED `#D6402B`、BLUE `#2F5BA8`、YEL `#F2C94C`、GRN `#3F8F6B`、CREAM `#FBF6EA`），直接改色碼即可；改 `colorLerp` 用到的顏色時請用 `#rrggbb` 格式（Mografy 的 `colorLerp` 不接受 `rgba()`）。

## 怎麼改節奏

色紙每 0.28 秒落一張，從 1.5 秒開始；照片 4.0 秒；印章 5.0 秒；停格頻率由 `q(time, 12)` 的 12 控制，抖動由 `jit()` 內的 8 控制。 總長在檔案開頭的 `DUR`，改長度時請同步改 `meta.duration`（已使用 `DUR`）與 `music-src/music.json` 的 `duration`，並重新產生音樂。

## 安全區

為了在 IG／Reels 不被介面蓋住，所有文字都放在畫面 y 從 270 到 1200 之間、x 從 80 到 960 之間；插圖可以超出但不放重要文字。

## 已知限制

- 標題需要 Noto Serif CJK TC Bold（已縮減成子集一起放在 assets）。
- `HEAD` 預設 4 個字；多於 4 個要縮小每張色紙的寬度與間距（目前 214 px）才不會超出左右安全區。
- 範例文案是中性的示範字樣；圖形與配色皆為原創，沒有模仿特定品牌，也沒有使用他人素材。
- 字型子集只含示範用字，換文字要重建（見上）。
