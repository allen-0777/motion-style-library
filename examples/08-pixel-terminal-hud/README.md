# 08-pixel-terminal-hud：像素終端機 / 遊戲 HUD

[![preview](preview.gif)](preview.mp4)

_GIF 為縮小版（無聲）；點圖可看有配樂的 `preview.mp4`，靜態圖為 `preview.jpg`。_

`preview.mp4`：1080×1920、30 fps、7 秒，含 Mografy 內建音樂生成器自製的短配樂（可在 `mografy.json` 把 `audio` 整段刪掉變無聲）。

## 這個風格的重點

- 所有圖形吸附在 12 px 網格，動作用 10 fps 階梯式更新（雲、史萊姆跳動、游標閃爍），才有「像素」的頓感。
- 深海軍藍底 + 琥珀（外框、標題）+ 青色（標籤）+ 薄荷／粉紅點綴。
- 像素點陣精靈（愛心、史萊姆）直接用字串矩陣畫，改字元就能換圖。
- 打字機效果每秒 16 字；進度條以方塊逐格填滿；底部地面磚塊階梯式捲動。
- 字型：DotGothic16 負責中文（像素字型），Press Start 2P 負責英數標籤。

## 怎麼改字與顏色

- 開啟 `src/scenes/main.ts`，最上方有兩個常數：`COPY`（文案）與 `COL`（配色），改這兩處就能換字與換色。
- 這次用到的顏色：`COL.bg/panel`（底與面板）、`amber/cyan/pink/mint`（強調色）。
- 字型說明：本範例用 DotGothic16 / Press Start 2P 的完整字型檔（沒有子集）。DotGothic16 缺少少數繁體字，改文案後若某字顯示成別的字型，就是缺字，請換字。

## 如何執行與匯出

`src/` 是一個完整的 Mografy 專案資料夾，不含 Mografy 本體。需要先有 Mografy 工作區（Mografy 0.1.4）：

```sh
npx mografy@latest init my-workspace      # 已有工作區可略過
cd my-workspace
cp -r <本 repo>/examples/08-pixel-terminal-hud/src projects/08-pixel-terminal-hud

npx mografy check projects/08-pixel-terminal-hud         # 檢查：編譯、逐格試繪、成本
npx mografy dev                           # 開啟播放器預覽
npx mografy export projects/08-pixel-terminal-hud --orientation portrait --resolution 1080p --codec h264 -o 08-pixel-terminal-hud.mp4
```

匯出檔會出現在 `projects/08-pixel-terminal-hud/renders/08-pixel-terminal-hud.mp4`。`mografy.json` 裡 `render.glow` 與 `render.grain` 設 0（預設的 glow 會把淺色底洗白）。`preview.mp4` 是匯出後再用 ffmpeg 重新壓縮（x264 slow、CRF 約 24–34）以縮小檔案。

## 時間軸與安全區

- 長度 7 秒，約 210 格；`meta.shots` 標出分段，`mografy.json` 的 `review.times` 是檢查用的抽樣時間。
- 所有文字都放在 y 270–1200 之內（1080×1920 的 Reels／Shorts 上下覆蓋區之外）。
- 配樂：`music-src/music.json` 是給 Mografy `music` 外掛（`npx mografy add music projects/08-pixel-terminal-hud`）的提示檔；產生指令：`python3 music-src/score.py music-src/music.json assets/music.mp3`。`assets/music.mp3` 已經產好，不重產也能直接跑。

## 字型與授權

| 字型 | 授權 | 授權檔 | 來源 |
| --- | --- | --- | --- |
| DotGothic16 | SIL OFL 1.1 | `assets/OFL-DotGothic16.txt` | https://fonts.google.com/specimen/DotGothic16 |
| Press Start 2P | SIL OFL 1.1 | `assets/OFL-PressStart2P.txt` | https://fonts.google.com/specimen/Press+Start+2P |

程式碼、配色與圖形均為本專案原創，沒有使用他人素材、影片或程式碼。

## 限制與取捨

- DotGothic16 是日文像素字型，缺少少數繁體字（例如「查」「啟」「值」）；改文案時請先確認字有沒有，缺字會退回其他字型。
- Press Start 2P 只有英數與基本符號，中文請用 DotGothic16。
- 底部地面與史萊姆是裝飾，文字全部在 y 270–1200 內。
