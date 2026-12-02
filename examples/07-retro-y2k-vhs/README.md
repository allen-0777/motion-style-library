# 07-retro-y2k-vhs：復古千禧 / VHS 錄影帶風

[![preview](preview.gif)](preview.mp4)

_GIF 為縮小版（無聲）；點圖可看有配樂的 `preview.mp4`，靜態圖為 `preview.jpg`。_

`preview.mp4`：1080×1920、30 fps、7 秒，含 Mografy 內建音樂生成器自製的短配樂（可在 `mografy.json` 把 `audio` 整段刪掉變無聲）。

## 這個風格的重點

- 靛紫夜空漸層 + 條紋落日 + 青色霓虹網格地板，是 Y2K / 合成波的核心配色。
- 標題用鉻銀漸層字，加紅／青 RGB 色偏（screen 混合），前 1.4 秒色偏很大，之後收斂成輕微殘影。
- VHS 細節：掃描線、雜訊、藍屏開機、兩次「追蹤撕裂」（把畫面在一條橫帶裡位移重畫）、OSD 字（PLAY、SP、時間碼、CH）。
- 節奏：0.5 秒開機 → 0.8 秒標題 → 2.2 秒副標 → 3.0 秒標籤 → 3.2／5.6 秒撕裂。

## 怎麼改字與顏色

- 開啟 `src/scenes/main.ts`，最上方有兩個常數：`COPY`（文案）與 `COL`（配色），改這兩處就能換字與換色。
- 這次用到的顏色：`COL.bgTop/bgBot`（夜空）、`sun1/sun2`（落日）、`grid`（網格）、`r/b`（色偏紅青）。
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
cp -r <本 repo>/examples/07-retro-y2k-vhs/src projects/07-retro-y2k-vhs

npx mografy check projects/07-retro-y2k-vhs         # 檢查：編譯、逐格試繪、成本
npx mografy dev                           # 開啟播放器預覽
npx mografy export projects/07-retro-y2k-vhs --orientation portrait --resolution 1080p --codec h264 -o 07-retro-y2k-vhs.mp4
```

匯出檔會出現在 `projects/07-retro-y2k-vhs/renders/07-retro-y2k-vhs.mp4`。`mografy.json` 裡 `render.glow` 與 `render.grain` 設 0（預設的 glow 會把淺色底洗白）。`preview.mp4` 是匯出後再用 ffmpeg 重新壓縮（x264 slow、CRF 約 24–34）以縮小檔案。

## 時間軸與安全區

- 長度 7 秒，約 210 格；`meta.shots` 標出分段，`mografy.json` 的 `review.times` 是檢查用的抽樣時間。
- 所有文字都放在 y 270–1200 之內（1080×1920 的 Reels／Shorts 上下覆蓋區之外）。
- 配樂：`music-src/music.json` 是給 Mografy `music` 外掛（`npx mografy add music projects/07-retro-y2k-vhs`）的提示檔；產生指令：`python3 music-src/score.py music-src/music.json assets/music.mp3`。`assets/music.mp3` 已經產好，不重產也能直接跑。

## 字型與授權

| 字型 | 授權 | 授權檔 | 來源 |
| --- | --- | --- | --- |
| Noto Sans / Serif CJK TC（子集） | SIL OFL 1.1 | `assets/OFL-NotoCJK.txt` | https://github.com/notofonts/noto-cjk |
| VT323 | SIL OFL 1.1 | `assets/OFL-VT323.txt` | https://fonts.google.com/specimen/VT323 |

程式碼、配色與圖形均為本專案原創，沒有使用他人素材、影片或程式碼。

## 限制與取捨

- 落日與網格是合成波的常見題材，這裡只是風格示範，圖形與配色皆為自繪。
- RGB 色偏、撕裂都是用程式重畫模擬，沒有真正的類比訊號失真。
- 掃描線和雜訊會讓 H.264 檔案變大，預覽檔用較高壓縮。
