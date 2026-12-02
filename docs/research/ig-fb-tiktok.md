# Instagram / Facebook / TikTok 動態圖文短影片「視覺風格」研究

- 整理日期：2026-12-02（台北時間）
- 用途：動態圖文風格庫的研究底稿，對象是 Mografy 製作的 1080x1920 直式 Reel
- 方法：只用 WebSearch / WebFetch（另用 curl 試探平台公開頁）。**沒有瀏覽器，沒有實際看過任何一支影片。** 以下風格是從設計部落格、趨勢文章、平台官方規格與第三方整理歸納出來的，不是逐支影片的觀察。
- 規則：只放連結與我自己的描述，不複製影片或原圖。

---

## 0. 取得與未取得（誠實聲明）

| 項目 | 狀況 |
|---|---|
| IG 標籤頁 `instagram.com/explore/tags/motiongraphics/` | 可連線但是登入牆。只拿到頁面標題「Motiongraphics • 5.3M reels on Instagram」（2026-12-02 讀取），**看不到任何貼文內容**，所以沒有代表貼文可引用 |
| IG 帳號頁（例：股感 StockFeel） | 同上，只拿到帳號標題，**未取得 Reels 內容** |
| TikTok 標籤頁 `tiktok.com/tag/motiongraphics` | 登入／驗證牆，**未取得** |
| TikTok Creative Center 熱門排行 | 回傳的是前端空殼（需要登入／JS），**未取得實際排行**。趨勢只能引用第三方週報 |
| Facebook Reels 公開頁 | 同樣登入牆，**未取得** |
| 台灣創作者的實際 Reels 畫面 | **未取得**。只有第三方「帳號推薦文」的文字描述，風格細節是我根據文字推論，已在各節標註 |
| `hookclone.com`、`github.com/jnMetaCode/agency-agents-zh`、`github.com/Agentchengfeng/chengfeng-video-styles` | 抓取失敗（402／503）。引用的內容只來自搜尋摘要，標為「僅摘要」 |
| 廠商部落格的數據（例如「靜音觀看 70–85%」「完播率 62%」） | 都是廠商自己的統計或轉述，樣本與方法未驗證，只當參考，不當事實 |
| 音效／配樂風格 | 各來源幾乎不談，這一欄多數是我的建議，已標「建議」 |

---

## 1. 風格總覽（9 種）

| # | 風格 | 一句話 | 適合短影音新聞／科普 Reel 嗎 |
|---|---|---|---|
| S1 | 逐字／關鍵字動態字幕 | 字跟著旁白彈出，關鍵字變色 | 高（所有 Reel 的底層） |
| S2 | 超大字鉤子型（Type-led hook） | 畫面中央一句粗黑大字，一次只講一件事 | 高（開場 3 秒） |
| S3 | 資訊圖卡動態化（圖文懶人包轉 Reel） | 把 IG 圖文卡的版面變成會動的字卡、清單、圖示 | 高（台灣知識型主流） |
| S4 | 敘事式數據視覺化 | 數字跳動、長條／折線自己畫、時間軸 | 中高（講數據的題材） |
| S5 | 白板／手繪／線稿 | 一筆一筆畫出來，加手寫標註層 | 中（要自己畫素材） |
| S6 | 扁平向量插畫＋固定角色 | 乾淨色塊、吉祥物主持 | 中（需角色資產） |
| S7 | UI／Widget／通知／對話泡泡（含玻璃質感） | 用手機介面元件說故事 | 高（科技／資安／新聞題材） |
| S8 | 新聞快訊風 | 紅色標籤、標題條、跑馬燈 | 中高（新聞整理類 Reel） |
| S9 | 拼貼／Lo-fi／紙質顆粒 | 剪貼、手寫塗鴉、貼紙、顆粒，刻意不完美 | 中（調性反差用） |

跨風格的通用技巧（循環、節奏、音效）見第 3 節。

---

## 2. 各風格詳細

> 欄位說明：「視覺特徵」依序寫配色／字體／動態節奏／轉場／音效／字幕樣式。**音效欄多為建議，非來源所述。**

### S1 逐字／關鍵字動態字幕

這是 2026 各文章一致認定的「基準線」，不是風格選配，而是底層。依 flysub 的分類可再分四型：

| 子型 | 特徵 | 適合 |
|---|---|---|
| Hormozi 型 | 粗體大寫無襯線、每次 1–4 字、每組一個關鍵字用強調色（常見黃或綠）、粗黑描邊、快速彈入 | 快狠準的建議、「三個錯誤」類 |
| MrBeast／Bold pop 型 | 一次 1–3 個巨大的字、圓潤或漫畫感、單一亮色、彈跳進場 | 高能量、清單、反應類 |
| 卡拉OK型 | 整句留在畫面，唸到的字亮起來 | 論述、訪談、長句 |
| 極簡型 | 底部兩行安靜小字、無描邊無動畫、柔和陰影 | 新聞、敏感題材、紀錄片感 |

- **視覺特徵**
  - 配色：白字＋黑描邊＋一個強調色；強調色一支片只用一種
  - 字體：粗黑體。繁中建議思源黑體／Noto Sans TC／台北黑體，字重 Medium 起跳（PixelCake）；圓體（粉圓、源泉圓）偏生活風
  - 節奏：2026 的走向是變慢。FontMirror 說現在偏好 2–4 字停留 600–900 毫秒，早期那種 200–240 字／分的快切被認為廉價。BBC 的下限是每字至少約 0.3 秒
  - 轉場：字幕之間用彈入／縮放，不要每個字都翻轉
  - 音效（建議）：關鍵字出現時可配很輕的 tick，不是每個字都配
  - 字幕樣式：Rescroll 提醒「字幕」和「動態文字」是兩回事：字幕逐字轉錄；動態文字只挑關鍵幾個字做成圖形，兩者別搶同一個位置
- **適合題材**：幾乎全部；新聞類用極簡型，建議類用 Hormozi 型
- **對 Mografy 的備註**：「字幕等於旁白、不加標點」的做法和這類風格相容。逐字高亮需要字級時間戳，可由 TTS 的字詞邊界或 ASR 取得
- **來源**
  1. flysub〈Hormozi、MrBeast、卡拉OK、極簡〉— https://www.flysub.io/blog/caption-styles-hormozi-mrbeast-karaoke-minimal （已讀全文）
  2. FontMirror〈短影音字體趨勢〉— https://www.fontmirror.com/en/typography-trends-shaping-short-form-ai-video-content/ （已讀搜尋摘要）
  3. Rescroll〈Reels／TikTok 動態文字〉— https://www.rescroll.ai/blog/animated-text-for-reels-and-tiktok-2026 （已讀全文）
  4. PixelCake〈字幕字體怎麼選 2026 台灣繁中〉— https://pixelcake.com.tw/posts/subtitle-fonts/ （已讀搜尋摘要）

### S2 超大字鉤子型（Type-led hook）

- **視覺特徵**
  - 配色：高對比，深底配亮字或淺底配深字；只用一個強調色
  - 字體：極粗無襯線。FontMirror 列出常被用的英文字體（Montserrat Black、Anton、Bebas Neue、Druk Wide），在 1080x1920 約 80–120 px 等級（英文字級，繁中要加大）；混合大小寫已取代全大寫
  - 動態：第一格就在動，不開在靜止畫面（Envato：start mid-animation）；常見是縮放進場（例如從 90% 放大到 100% 配快速 ease-out）、色塊擦入、元素橫越畫面
  - 轉場：換「一個想法」才換一張
  - 音效（建議）：開場一下低頻 hit 或短促的上升音
  - 字幕樣式：鉤子字就是畫面主體，底部另配一般字幕
- **適合題材**：開場 1.5–3 秒；痛點、結果先行、提問式開場
- **台灣語境**：斐品（FLiPit）整理的「鉤子公式」包含大字標題＋創意動畫、提問式開場、前 3 秒先給關鍵資訊／結果；這份文章用的是國外品牌案例，沒有台灣創作者的實際畫面
- **來源**
  1. Envato〈短影音動態圖形製作指南〉— https://elements.envato.com/learn/motion-graphics-for-short-form-video （已讀搜尋摘要，含 Step 2–4）
  2. FontMirror（同 S1）
  3. 斐品整合行銷〈3 大影片趨勢、6 種鉤子公式〉— https://flippingit.tw/2025/03/04/reels_strategy/ （已讀搜尋摘要）
  4. Olaf Motion〈2026 社群動畫趨勢，Bold type-led〉— https://olafmotion.com/trends-inspiration/social-media-animation-trends-2026/ （已讀全文）

### S3 資訊圖卡動態化（圖文懶人包轉 Reel）

台灣知識型 IG 的主流，是把原本的圖文輪播卡（一張一個重點）變成直式影片。

- **視覺特徵**
  - 配色：Videotto 的「高級感」原則是底色加**一個**主色，例如暖白底＋一種橘色；他們的範例指令明確寫「暖白色底，只用一種主色」
  - 字體：黑體標題＋圓體或黑體內文，字卡只放關鍵字、完整句子交給字幕
  - 動態：Videotto 的對應表很實用：一個數字→跳動計數；兩者比較→左右對照或長條圖；幾個步驟→逐條出現的清單；一個關鍵觀念→大字卡加重點色；一段時間→時間軸或成長線
  - 節奏：台灣的搜尋摘要建議約每 3–5 秒換一個畫面、前 3 秒先丟核心問題或結論（僅摘要，原頁未取得）
  - 轉場：卡片推入／翻頁；同一支片維持同一種
  - 音效（建議）：翻頁 swish、清單項目出現的短 tick
  - 字幕樣式：中下方黑體，高對比
- **適合題材**：財經時事、名詞解釋、職場、資安科普、新聞整理
- **台灣參考帳號（只有文字描述，沒看到畫面）**
  - 股感 StockFeel：財經名詞、時事、插畫角色「檸檬熊」；官網另有「影音動畫」服務案例頁
  - BigEcon：經濟時事懶人包，特色是把難懂內容「圖形化」
  - 53 圖解金融、好好理財（30 秒名詞懶人包）：只見於搜尋摘要
- **來源**
  1. Videotto〈短影音動態圖形完整指南〉— https://www.videotto.com/blog/motion-graphics-guide-zh-tw （已讀全文，廠商文章）
  2. 學一點〈知識型 IG 帳號推薦〉— https://dailynotes.live/knowledge-instagram-account-recommend/ （已讀全文；僅帳號文字介紹）
  3. 股感 StockFeel 影音動畫服務頁 — https://biz.stockfeel.com.tw/serviceCase/video （僅搜尋結果標題，未開）
  4. IG 帳號頁 https://www.instagram.com/stockfeel.tw/ — **登入牆，未取得內容**

### S4 敘事式數據視覺化

- **視覺特徵**
  - 配色：1–2 色，數字用強調色，其餘灰階
  - 字體：數字用等寬或粗體數字，單位小一號
  - 動態：折線自己畫出來、長條競賽、計數器從 0 跳到目標值。Flowi 的重點是「慢慢堆張力，最後揭曉大數字」，不是一次全出現
  - 轉場：用圖表本身的變形接下一場（長條變折線之類）
  - 音效（建議）：計數時的連續 tick，揭曉時一個落定音
  - 字幕樣式：數字要和旁白完全一致（Videotto 的常見錯誤清單第一條）
- **適合題材**：金額、比例、時間線、「3 of 487」這類統計（注意不要誇大數字的意義）
- **延伸：Geo-motion**：Flowi 提到動畫地圖（用簡化幾何和自訂色盤，不用衛星圖）；對我們多半用不到
- **來源**
  1. Flowi〈2026 十大動態設計趨勢〉— https://www.flowi.video/blog/motion-graphic-trends-2026/ （已讀全文）
  2. Videotto（同 S3）
  3. Olaf Motion（同 S2）

### S5 白板／手繪／線稿

- **視覺特徵**
  - 配色：白底黑線加紅色或單一強調色；線稿版可用黑底白線（例：podcast 片頭）
  - 字體：手寫感或圓體
  - 動態：筆畫一筆一筆畫出來，觀眾眼睛跟著筆走；FontMirror 另提「螢光筆劃過、紅圈圈、箭頭」這類**手繪標註層**，疊在乾淨畫面上，讓人覺得「真人認為這裡重要」，是和 AI 平滑感對抗的小技巧
  - 轉場：擦掉重畫或畫面平移
  - 音效（建議）：筆劃沙沙聲要很輕，否則像廉價白板片
  - 字幕樣式：下方一般字幕
- **適合題材**：流程、概念解釋、步驟教學、時間軸
- **台灣參考**：搜尋摘要提到專案管理知識創作者「史荳芮」（YouTube）用約一分鐘手繪故事動畫講專案管理；Yuli 與姚姚把 Podcast 精華剪成短動畫投放 Reels（來源是專案經理雜誌與 Rakosell 專訪，**只見摘要、沒看到畫面**）
- **對 Mografy 的備註**：可用 SVG path 描邊動畫（stroke-dashoffset）做「畫出來」，手繪標註層是低成本高回報的加分
- **來源**
  1. Arigato〈2D 動畫風格 10 種〉（Whiteboard、Line art 兩節）— https://www.arigatovideos.com/blog/2d-animation-styles/ （已讀全文）
  2. WhiteboardAnimation.ai 社群短影音範例（繁中）— https://whiteboardanimation.ai/zh-tw/examples/social （已讀全文，廠商頁）
  3. FontMirror 的手繪標註層（同 S1）
  4. 專案經理雜誌〈史荳芮〉— https://www.pm-mag.net/Article/article_content.aspx?Tid=1085 （僅搜尋摘要）

### S6 扁平向量插畫＋固定角色

- **視覺特徵**
  - 配色：純色塊、低飽和或單一品牌色盤；無漸層或僅極輕微
  - 字體：圓潤黑體
  - 動態：Arigato 區分「剛體裝配（rigged/cut-out，用關節式部件）」與「逐格」；短片多用前者，一致性較好
  - 轉場：場景推移、元素變形
  - 音效（建議）：卡通短音效，頻率不要高
  - 字幕樣式：大字、粗，角色旁邊放對話框式字卡
- **適合題材**：SaaS／App 介紹、教育、品牌故事；有固定吉祥物時最有辨識度（股感的檸檬熊是台灣例子，來源只有文字）
- **提醒**：原創視覺原則下，角色必須自己設計，不可仿既有吉祥物
- **來源**
  1. Arigato（同 S5，Flat vector／Character animation 兩節）
  2. 搜尋摘要所列：Frameo.AI、Cueball〈2D motion graphics vs explainer vs social〉— https://www.cueballcreatives.com/blog/2d-motion-graphics-explainer-social-video （僅搜尋結果，未開）
  3. 學一點（同 S3，檸檬熊描述）

### S7 UI／Widget／通知／對話泡泡（含玻璃質感）

- **視覺特徵**
  - 配色：手機系統色盤（白底或深色模式）；玻璃質感時用半透明模糊卡片、極光漸層背景
  - 字體：系統無襯線（繁中用黑體即可）
  - 動態：Olaf Motion 列為 2026 最常見的格式之一：音樂播放器、日曆、天氣卡、聊天泡泡、通知橫幅。常見手法：通知膠囊展開成卡片、widget 變形成功能面板、計數滾動、圓環填滿、開關切換
  - 對話泡泡型：Editor Hub 的做法是泡泡一個個出現加「對方輸入中」三點，一支最多 40 則、一則 280 字內；建議放畫面上方或中間，避免被 App 介面蓋住最後一則
  - 轉場：卡片推疊、淡入淡出，節制
  - 音效（建議）：訊息「叮」、通知聲，是這個風格最能加分的地方
  - 字幕樣式：泡泡本身就是字幕，不要再疊一層
- **適合題材**：資安事件、詐騙簡訊、App 功能、聊天型故事、新聞「事件經過」
- **風險**：Videotto 與 Editor Hub 都提醒不要照抄官方 UI。手機 UI 一律自己畫，原則一致
- **來源**
  1. Olaf Motion（同 S2）— Widget 與 Glass 兩節
  2. Editor Hub〈做文字訊息影片〉— https://editor-hub.com/blog/how-to-make-a-text-message-video （已讀全文）
  3. 31 Agency 金融 App Reel 案例 — https://www.31-agency.com/en/projects/fintech-app-quick-question （搜尋摘要；青藍色逐字字幕、漂浮手機示意、格線背景、光掃過、動態模糊轉場）
  4. Uppbeat 玻璃動畫分類 — https://uppbeat.io/motion-graphics/category/animations/liquid-glass-animations （僅搜尋結果）

### S8 新聞快訊風

- **視覺特徵**
  - 配色：紅色「快訊」標籤＋深色或白色標題條；電視台式配色
  - 字體：粗黑體；標題條兩行（標題＋副標）
  - 動態：標題條滑入、跑馬燈橫移、時間或日期標示；Velosofy、StockUnlimited、Modisign 都有免費 9:16 新聞跑馬燈模板，代表這是 CapCut 圈的常見疊層
  - 轉場：快切、水平推場
  - 音效（建議）：短促的新聞提示音，音量壓低
  - 字幕樣式：flysub 建議新聞、敏感題材用「極簡」字幕；BBC 不用 emoji
- **適合題材**：「新聞整理」型 Reel
- **提醒**：搭配「資料來源」小字；不要模仿特定電視台的識別
- **來源**
  1. StockUnlimited 9:16 跑馬燈範本 — https://www.stockunlimited.com/studio/animation/templates/news-ticker-lower-third-video （僅搜尋摘要）
  2. Modisign 新聞跑馬燈疊層 — https://modisign.app/overlays/news-ticker （僅搜尋摘要）
  3. Velosofy — https://www.velosofy.com/template/breaking-news-ticker （僅搜尋摘要）
  4. flysub（同 S1）

### S9 拼貼／Lo-fi／紙質顆粒

- **視覺特徵**
  - 配色：飽和度略低、紙張米色、手寫塗鴉的螢光色
  - 字體：手寫體、剪報字、貼紙字
  - 動態：Flowi 所述的「Anti-AI texture」：顆粒、撕紙邊、停格感的低幀率（例 12fps）、輕微偏位。顆粒建議只用 2–5% 透明度
  - 轉場：貼紙貼上、紙片撕開
  - 音效（建議）：紙聲、貼紙聲
  - 字幕樣式：保持乾淨，不要和質感打架
- **適合題材**：個人品牌、故事感、與冷調科技題材做反差
- **和我們的經驗**：先前研究實測過顆粒效果有限且檔案變大，所以只當點綴
- **來源**
  1. Flowi（同 S4，Trend 3 與 8）
  2. Olaf Motion（同 S2，Lo-fi and mixed media）
  3. Arigato（同 S5，Textured / paper-cut）

---

## 3. 跨風格通用技巧（來源一致、可直接當規則）

1. **前 1.5–3 秒定生死**：不要開在靜止畫面；先說結果或痛點（Envato、Hootsuite 引 Mosseri、斐品）。
2. **一種字體系統、一個強調色、一種動態語言**（Rescroll、Videotto），高級感反而來自克制。
3. **每張字卡 3–6 字**（Rescroll）；關鍵動畫別超過每句 2–3 個（Flowi 說每句 2–3 個，搜尋摘要的「單支 ≤3 處」說法出處未確認，兩者矛盾，用時自己抓分寸）。
4. **大部分觀眾靜音看**：FontMirror 說 70–85%（廠商數字，未驗證）；Meta 公開說帶字幕的廣告平均增加 12% 觀看時間（轉述自 flysub，未查到原頁）。
5. **圖形動畫跟著唸到的字出現**，不要提早（Rescroll、Videotto）。
6. **無縫循環**增加重播（Flowi、Olaf Motion），適合 6–15 秒短片；我們 35–45 秒的新聞整理較不適用。
7. **音效**：來源談得少，唯一明確提到的是「卡點」：Flowi 的 Sound-driven 趨勢說把關鍵影格對齊節拍會顯得更專業。

---

## 4. 平台差異

### 4.1 安全區（1080x1920）

| 平台 | 上 | 下 | 左 | 右 | 可靠度 |
|---|---|---|---|---|---|
| IG Reels | 約 269 px（14%） | 約 672 px（35%） | 約 65 px（6%） | 約 65 px（6%），實務多留約 120 px | **官方（Meta 廣告規格）**。Meta 自己用語是「Consider leaving …」；有免責聲明的廣告建議下方 40%（768 px）。自然貼文官方沒給數字，大家沿用廣告數字 |
| Facebook Reels | 同 14% | 同 35% | 同 6% | 同 6% | 官方（廣告），自然貼文未公布 |
| TikTok | 約 240 px | 約 660 px | 約 120 px | 約 120 px；右側 840 px 以下要留約 300 px | **非官方**，是第三方從 TikTok「In-Feed Standard」模板量出來的（y10.ai、ClipSDK）；TikTok 自己說安全區隨影片尺寸、說明文長度與互動元件而變，說明越長安全區越小 |
| TikTok（舊說法） | 約 108–130 px | 約 320–480 px | — | 約 120–140 px | 舊指南的數字，新模板量到的比較大，建議用新的 |
| YouTube Shorts（對照） | 約 192 px（10%） | 約 480 px（25%） | 未給 | 約 108 px（10%） | 官方（Google 廣告） |

**跨平台單一檔案的保守安全盒**（Pacing House 彙整）：上 288、下 672、左 65、右 192 px，可用範圍約 x 65–888、y 288–1248（823x960 px）。

對 Mografy 專案的實用換算：
- 只發 IG／FB：x 65–1015、y 269–1248
- 要兼顧 TikTok：標題與字幕放 y ≈ 300–1250，右側留 ≥ 190 px，**TikTok 底部 660 px（y > 1260）完全不放重要內容**
- 字幕帶建議 y ≈ 960–1200（Pacing House），下限不超過 1248；裝飾性背景可以滿版，重要資訊才要待在安全盒內
- 自然貼文的數字是「當作保守規則」，不是官方規定

### 4.2 字幕位置

- IG／TikTok／Shorts 共通：字幕放中下方、**比直覺再往上一點**（PixelCake）；flysub 預設約畫面高度 70% 處（≈ y 1344，已超過 Meta 的 1248 下限，所以對 IG 偏低；用 Meta 數字時要往上提）
- 避免傳統「下方三分之一」名牌：正是 App 自己說明文所在處（Pacing House）
- 字幕行數：BBC 建議直式最多 3 行、每行約 25 字（英文字符；繁中要自己測）

### 4.3 長度偏好

| 平台 | 建議長度 | 上限／備註 | 來源 |
|---|---|---|---|
| IG Reels | **15–45 秒** | 可到 20 分鐘；Mosseri：「沒有完美長度，一般建議 3 分鐘內」；前 3 秒最關鍵；搜尋摘要稱超過 3 分鐘不會推薦給新受眾（出自 Instagram 官方頁摘要，未讀全文） | Hootsuite 2026-06 |
| TikTok | **20–35 秒** | OpusClip 分析 500 支：21–34 秒完播率最高（62%，廠商資料）；若留存率 > 60%，31–60 秒總觀看時間更大 | Hootsuite、OpusClip |
| Facebook Reels | **15–30 秒** | Meta 2025-06 公告：所有影片都以 Reels 發布，沒有長度或比例限制；排程走 Reels API 則 3–90 秒 | Hootsuite、Meta for Creators、Sprout Social |
| 我們目前 | 35–45 秒 | 在 IG 區間內；對 TikTok 偏長一點，需要更密的節奏 | — |

### 4.4 技術規格（組織貼文）

- Meta 對 Facebook／IG Reels 的建議：1080p、9:16、MP4、H.264 或 H.265、24–60 fps、AAC 立體聲 44.1/48 kHz、≥128 kbps（launchvideomaker 引 Meta 官方，2026-11-15 查核）。我們 1080x1920／30fps 符合
- Facebook Reels **廣告**不支援自動字幕，需燒進畫面；自然貼文這點未公布
- IG 個人頁格狀預覽會裁切 Reel 封面上下，封面主標題要放中間（Pacing House）

### 4.5 各平台「味道」差異（從趨勢週報與廠商文章歸納，判斷成分較高）

- **TikTok**：留存率導向，重鉤子與節奏；週報上的格式多半是真人＋文字疊層、清單、前後對照；字幕偏大偏跳（New Engen 週報，2026-12-01）
- **IG Reels**：更重視「看起來有設計」、原創性與一致的品牌系統；台灣知識型帳號多半是圖文卡片延伸，字幕與畫面偏乾淨（snshelper、Zoe Lin）
- **Facebook Reels**：年齡層較高，來源只有規格資料，**風格面沒有可靠來源**，標示未取得。

---

## 5. 可能的後續（供參考，不是承諾）

1. 風格庫每頁加「Mografy 範例碼」，優先做：S1（逐字高亮）、S3（資訊卡）、S7（通知卡＋對話泡泡）、S8（快訊條）
2. 補強：若有登入的瀏覽器工作階段，可以實際看 IG／TikTok 代表貼文，把台灣創作者畫面細節補實；目前這份是「文字研究」層級

---

## 6. 來源清單（全部是公開網頁，2026-12-02 讀取）

趨勢與風格
- Flowi 2026 動態設計趨勢 — https://www.flowi.video/blog/motion-graphic-trends-2026/
- Olaf Motion 社群動畫趨勢 2026 — https://olafmotion.com/trends-inspiration/social-media-animation-trends-2026/
- Envato 短影音動態圖形指南 — https://elements.envato.com/learn/motion-graphics-for-short-form-video
- FontMirror 短影音字體趨勢 — https://www.fontmirror.com/en/typography-trends-shaping-short-form-ai-video-content/
- Rescroll 動態文字 — https://www.rescroll.ai/blog/animated-text-for-reels-and-tiktok-2026
- flysub 字幕風格 — https://www.flysub.io/blog/caption-styles-hormozi-mrbeast-karaoke-minimal
- Arigato 2D 動畫風格 — https://www.arigatovideos.com/blog/2d-animation-styles/
- Editor Hub 文字訊息影片 — https://editor-hub.com/blog/how-to-make-a-text-message-video
- Videotto 動態圖形指南（繁中） — https://www.videotto.com/blog/motion-graphics-guide-zh-tw
- 31 Agency 金融 App Reel — https://www.31-agency.com/en/projects/fintech-app-quick-question
- New Engen TikTok 週報 — https://newengen.com/insights/tiktok-trends/
- WhiteboardAnimation.ai — https://whiteboardanimation.ai/zh-tw/examples/social

台灣／中文
- PixelCake 字幕字體 — https://pixelcake.com.tw/posts/subtitle-fonts/
- 斐品 FLiPit 短影音寶典 — https://flippingit.tw/2025/03/04/reels_strategy/
- 學一點 知識型 IG 帳號 — https://dailynotes.live/knowledge-instagram-account-recommend/
- Zoe Lin IG Reels 範本帳號 — https://zoelin.co/ig-reels-recommend/
- snshelper 2026 Reels 趨勢（繁中） — https://snshelper.com/tw/blog/instagram-reels-trends-2026
- 股感影音動畫服務 — https://biz.stockfeel.com.tw/serviceCase/video

平台規格與安全區
- Pacing House 安全區 — https://pacinghouse.com/guides/safe-zones-reels-tiktok-shorts/
- y10.ai TikTok 安全區 — https://y10.ai/blog/tiktok-safe-zone/
- ClipSDK TikTok 安全區 — https://clipsdk.com/guides/tiktok-safe-zones
- CreatStrat IG Reels 廣告安全區（引 Meta Ads Guide 與 Business Help Center） — https://creatstrat.com/blog/instagram-reels-ad-safe-zone
- Meta Business Help Center：廣告文字覆蓋與安全區 — https://www.facebook.com/business/help/980593475366490 （僅搜尋結果，經 CreatStrat 轉述）
- Launchvideomaker Facebook Reels 規格 — https://launchvideomaker.com/us/specs/facebook-reels/
- Meta for Creators 2025-06-17 公告 — https://creators.facebook.com/blog/making-it-easier-to-create-videos-on-facebook
- Sprout Social 2026 影片規格 — https://sproutsocial.com/insights/social-media-video-specs-guide/
- Hootsuite 影片長度 — https://blog.hootsuite.com/social-media-video-length/
- OpusClip TikTok 長度 — https://www.opus.pro/blog/tiktok-length-format-retention-data
