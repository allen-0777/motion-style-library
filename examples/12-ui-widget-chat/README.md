# 12-ui-widget-chat：對話介面 / 小工具卡片

[![preview](preview.gif)](preview.mp4)

_GIF 為縮小版（無聲）；點圖可看有配樂的 `preview.mp4`，靜態圖為 `preview.jpg`。_

`preview.mp4`：1080×1920、30 fps、7 秒，含 Mografy 內建音樂生成器自製的短配樂（可在 `mografy.json` 把 `audio` 整段刪掉變無聲）。

## 這個風格的重點

- 淡紫到蜜桃的漸層底 + 三個緩慢漂動的色塊，卡片用 86% 不透明白色（霧面感）與雙層陰影（模糊 50 + 模糊 8）。
- 訊息泡泡從各自的角落彈出：spring 縮放 0.82→1 並上移 24 px；對方回覆前有三點跳動的輸入中提示。
- 小工具：天氣卡（太陽旋轉、折線圖由左到右描出）、進度環（漸層描邊）；下方有快速回覆膠囊與輸入列、送出鈕脈動。
- 版面把所有 UI 放在 y 270–1200，避開 Reels／Shorts 上下覆蓋區。

## 怎麼改字與顏色

- 開啟 `src/scenes/main.ts`，最上方有兩個常數：`COPY`（文案）與 `COL`（配色），改這兩處就能換字與換色。
- 這次用到的顏色：`COL.violet/violet2/pink`（主色）、`bg1/bg2`（背景）、`ink/muted`（文字）。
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
cp -r <本 repo>/examples/12-ui-widget-chat/src projects/12-ui-widget-chat

npx mografy check projects/12-ui-widget-chat         # 檢查：編譯、逐格試繪、成本
npx mografy dev                           # 開啟播放器預覽
npx mografy export projects/12-ui-widget-chat --orientation portrait --resolution 1080p --codec h264 -o 12-ui-widget-chat.mp4
```

匯出檔會出現在 `projects/12-ui-widget-chat/renders/12-ui-widget-chat.mp4`。`mografy.json` 裡 `render.glow` 與 `render.grain` 設 0（預設的 glow 會把淺色底洗白）。`preview.mp4` 是匯出後再用 ffmpeg 重新壓縮（x264 slow、CRF 約 24–34）以縮小檔案。

## 時間軸與安全區

- 長度 7 秒，約 210 格；`meta.shots` 標出分段，`mografy.json` 的 `review.times` 是檢查用的抽樣時間。
- 所有文字都放在 y 270–1200 之內（1080×1920 的 Reels／Shorts 上下覆蓋區之外）。
- 配樂：`music-src/music.json` 是給 Mografy `music` 外掛（`npx mografy add music projects/12-ui-widget-chat`）的提示檔；產生指令：`python3 music-src/score.py music-src/music.json assets/music.mp3`。`assets/music.mp3` 已經產好，不重產也能直接跑。

## 字型與授權

| 字型 | 授權 | 授權檔 | 來源 |
| --- | --- | --- | --- |
| Noto Sans / Serif CJK TC（子集） | SIL OFL 1.1 | `assets/OFL-NotoCJK.txt` | https://github.com/notofonts/noto-cjk |

程式碼、配色與圖形均為本專案原創，沒有使用他人素材、影片或程式碼。

## 限制與取捨

- 這是通用設計，不模仿任何現有 App 的外觀。
- 沒有真的玻璃模糊（backdrop blur），霧面感是靠半透明與陰影。
- 下方約 35% 因為安全區留白，畫面看起來偏上，這是刻意。
