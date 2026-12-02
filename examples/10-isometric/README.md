# 10-isometric：等角立體 / 積木插畫

[![preview](preview.gif)](preview.mp4)

_GIF 為縮小版（無聲）；點圖可看有配樂的 `preview.mp4`，靜態圖為 `preview.jpg`。_

`preview.mp4`：1080×1920、30 fps、7 秒，含 Mografy 內建音樂生成器自製的短配樂（可在 `mografy.json` 把 `audio` 整段刪掉變無聲）。

## 這個風格的重點

- 真正的 30° 等角投影：`P(x,y,z)` 把世界座標轉成螢幕座標，方塊三個可見面分別用「頂亮、左面暗 16%、右面暗 34%」上色。
- 平台與積木用 spring 彈簧依序長出（間隔 0.35–0.4 秒），接觸陰影用同一個投影畫在平台上。
- 窗戶用 `transform` 把單位正方形貼到側面，維持透視一致。
- 浮空方塊上下漂浮，陰影隨高度縮淡；虛線路徑與移動光點表示連線。
- 背景用柔和漸層 + 慢速漂浮淡色圓，鏡頭緩慢推近。

## 怎麼改字與顏色

- 開啟 `src/scenes/main.ts`，最上方有兩個常數：`COPY`（文案）與 `COL`（配色），改這兩處就能換字與換色。
- 這次用到的顏色：`COL.indigo/teal/coral/sun`（積木色）、`plat`（平台）、`bg1/bg2`（背景）。
- 字型說明：這個範例的字型是「只含示範文案用字的子集」（為了讓檔案很小）。改成別的中文字後，若畫面出現缺字或字型不同，請重建子集：
  ```sh
  pip install fonttools
  python3 tools/make_fonts.py --sans --extra "要額外加入的字"
  ```
  `make_fonts.py` 會讀取 `scenes/main.ts` 內出現的所有字，從系統的 Noto CJK（`/usr/share/fonts/opentype/noto/`，或用 `--sans-src` / `--serif-src` 指定 .ttc 路徑）重新產生 `assets/*-film.otf`。

## 如何執行與匯出

`src/` 是一個完整的 Mografy 專案資料夾，不含 Mografy 本體。需要先有 Mografy 工作區（Mografy 0.1.4）：

```sh
npx mografy@latest init my-workspace      # 已有工作區可略過
cd my-workspace
cp -r <本 repo>/examples/10-isometric/src projects/10-isometric

npx mografy check projects/10-isometric         # 檢查：編譯、逐格試繪、成本
npx mografy dev                           # 開啟播放器預覽
npx mografy export projects/10-isometric --orientation portrait --resolution 1080p --codec h264 -o 10-isometric.mp4
```

匯出檔會出現在 `projects/10-isometric/renders/10-isometric.mp4`。`mografy.json` 裡 `render.glow` 與 `render.grain` 設 0（預設的 glow 會把淺色底洗白）。`preview.mp4` 是匯出後再用 ffmpeg 重新壓縮（x264 slow、CRF 約 24–34）以縮小檔案。

## 時間軸與安全區

- 長度 7 秒，約 210 格；`meta.shots` 標出分段，`mografy.json` 的 `review.times` 是檢查用的抽樣時間。
- 所有文字都放在 y 270–1200 之內（1080×1920 的 Reels／Shorts 上下覆蓋區之外）。
- 配樂：`music-src/music.json` 是給 Mografy `music` 外掛（`npx mografy add music projects/10-isometric`）的提示檔；產生指令：`python3 music-src/score.py music-src/music.json assets/music.mp3`。`assets/music.mp3` 已經產好，不重產也能直接跑。

## 字型與授權

| 字型 | 授權 | 授權檔 | 來源 |
| --- | --- | --- | --- |
| Noto Sans / Serif CJK TC（子集） | SIL OFL 1.1 | `assets/OFL-NotoCJK.txt` | https://github.com/notofonts/noto-cjk |
| Space Grotesk（Bold 實例） | SIL OFL 1.1 | `assets/OFL-SpaceGrotesk.txt` | https://fonts.google.com/specimen/Space+Grotesk |

程式碼、配色與圖形均為本專案原創，沒有使用他人素材、影片或程式碼。

## 限制與取捨

- 場景是固定視角，不能旋轉；要轉台需要改成依角度動態判斷可見面。
- 遮擋用「x+y+z 排序」處理，積木交疊或貫穿時可能排序錯誤，請讓方塊互不相交。
- 平台下半部是裝飾，文字都在 y 270–1200。
