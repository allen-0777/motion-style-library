# 11-print-risograph-swiss：孔版印刷 × 瑞士網格

[![preview](preview.gif)](preview.mp4)

_GIF 為縮小版（無聲）；點圖可看有配樂的 `preview.mp4`，靜態圖為 `preview.jpg`。_

`preview.mp4`：1080×1920、30 fps、7 秒，含 Mografy 內建音樂生成器自製的短配樂（可在 `mografy.json` 把 `audio` 整段刪掉變無聲）。

## 這個風格的重點

- 米色紙 + 三到四個專色（螢光粉、藍、黃、黑），全部用 `multiply` 疊印，交疊處自然混色成紫、橘紅。
- 每個「版」各自套版偏移：開場最多 ±25 px，3 秒內收斂到 ±2 px，之後以 6 fps 微抖動。
- 半色調網點：點的大小依位置漸變，網格旋轉 15°，隨進場半徑展開。
- 瑞士排版：靠左對齊的無襯線大字、細線欄位格線、等寬字小標籤；標題逐行用遮罩由下往上露出。
- 顆粒：紙色小空洞 + 墨色小點，並有一個旋轉進場的套準十字。

## 怎麼改字與顏色

- 開啟 `src/scenes/main.ts`，最上方有兩個常數：`COPY`（文案）與 `COL`（配色），改這兩處就能換字與換色。
- 這次用到的顏色：`COL.paper`（紙）、`pink/blue/yellow/black`（四個版）。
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
cp -r <本 repo>/examples/11-print-risograph-swiss/src projects/11-print-risograph-swiss

npx mografy check projects/11-print-risograph-swiss         # 檢查：編譯、逐格試繪、成本
npx mografy dev                           # 開啟播放器預覽
npx mografy export projects/11-print-risograph-swiss --orientation portrait --resolution 1080p --codec h264 -o 11-print-risograph-swiss.mp4
```

匯出檔會出現在 `projects/11-print-risograph-swiss/renders/11-print-risograph-swiss.mp4`。`mografy.json` 裡 `render.glow` 與 `render.grain` 設 0（預設的 glow 會把淺色底洗白）。`preview.mp4` 是匯出後再用 ffmpeg 重新壓縮（x264 slow、CRF 約 24–34）以縮小檔案。

## 時間軸與安全區

- 長度 7 秒，約 210 格；`meta.shots` 標出分段，`mografy.json` 的 `review.times` 是檢查用的抽樣時間。
- 所有文字都放在 y 270–1200 之內（1080×1920 的 Reels／Shorts 上下覆蓋區之外）。
- 配樂：`music-src/music.json` 是給 Mografy `music` 外掛（`npx mografy add music projects/11-print-risograph-swiss`）的提示檔；產生指令：`python3 music-src/score.py music-src/music.json assets/music.mp3`。`assets/music.mp3` 已經產好，不重產也能直接跑。

## 字型與授權

| 字型 | 授權 | 授權檔 | 來源 |
| --- | --- | --- | --- |
| Noto Sans / Serif CJK TC（子集） | SIL OFL 1.1 | `assets/OFL-NotoCJK.txt` | https://github.com/notofonts/noto-cjk |
| Space Grotesk（Bold 實例） | SIL OFL 1.1 | `assets/OFL-SpaceGrotesk.txt` | https://fonts.google.com/specimen/Space+Grotesk |
| Space Mono | SIL OFL 1.1 | `assets/OFL-SpaceMono.txt` | https://fonts.google.com/specimen/Space+Mono |

程式碼、配色與圖形均為本專案原創，沒有使用他人素材、影片或程式碼。

## 限制與取捨

- 顆粒會稍微增加檔案大小。
- multiply 混合在淺色底上才有效，換成深色底需要改用 screen 或調整色彩。
- 網點是程式畫的圓，沒有真正的印刷網點形狀與噪點。
