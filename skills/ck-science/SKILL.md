---
name: ck-science
description: Build visual and interactive assets for Core Knowledge Science (CKSci) units—combining Gemini Web App delegation via BrowserOS neo (precision SVG diagrams and Canvas 2D / Matter.js / Web Audio interactive labs), strictly licensed Wikimedia Commons photos, and an EPUB/PDF static-fallback review dashboard. Use when the user asks to design, generate, or refine science diagrams, interactive physics/science labs, or visual pilots for a CKSci book.
---

# ck-science：Core Knowledge 科學視覺與互動實驗室流程

為 `Science/` 單元產出分層教學素材：**精準向量圖解（SVG）＋ 互動網頁實驗室（Canvas 2D / Matter.js / Web Audio）＋ 嚴格授權實景照（Wikimedia Commons）＋ EPUB/PDF 靜態降級示範頁**。

目前 `docs/books.json` 中科學讀本最高可推進至 **`review`（待審核）**，暫不開放 `approved`／`published` 進入公開網站。試作草稿與評比頁可先放在已忽略的 `.science-pilot/<unit-slug>/`，定稿後應**整合進書本目錄並將書本狀態推進為 `review`**（但是否執行 `git commit` 視使用者指示而定，不得修改 `scripts/build_site.py` 或私自發布）。

---

## 一、素材分類原則（依教學目的選技術）

1. **機制／構造／數據曲線 → 純靜態 SVG**
   - 網頁與未來 EPUB / PDF 皆可無損縮放。
   - 禁放 `<script>` 與外部 `http(s)://` 圖片連結；必須有明確 `viewBox`。
2. **動態物理／因果操作 → 雙模式 `<ck-lab>` 互動實驗室（ES Module + Shadow DOM）**
   - **架構**：直接嵌入讀本網頁的 `<ck-lab src="..." poster="...webp" deps="matter">` 元件（由 `site/lab-core.js` 與 `site/lab-core.css` 驅動），**不需另開分頁**。
   - **手機優先效能原則**：
     - 初次載入僅顯示 WebP 預覽圖門面（0 KB 實驗室 JS 與物理引擎），點擊「▶ 開始互動實驗」才並行載入精簡 ES Module 與共用的 `matter.min.js`，並於同步點擊內解鎖全站單例 `AudioContext`（相容 iOS Safari）。
     - 宿主統一管理單一 `requestAnimationFrame`（固定 `1000 / 60 ms` 步長，搭配 `IntersectionObserver` 離屏暫停與 `maxDpr: 2`），並以 **LRU 上限 2 個啟動中實驗室** 自動回收舊畫布 GPU 記憶體。
   - **雙模式單檔契約**：請 Gemini 依 `<style data-lab-css>`、`<template data-lab-html>`、`<script type="module" data-lab-js>`（`export function mount(root, ctx)`）格式產出，再以 [extract_lab.py](scripts/extract_lab.py) 自動抽取重構為精簡 `.js` 模組與 `.webp` 預覽圖。
   - **物理引擎選擇**：
     - 需要「自由新增物件、堆疊碰撞、拖曳拋擲」→ 宣告 `deps="matter"` 注入全站共用的 `ctx.Matter`（禁另載 `Matter.Runner` 或外部 CDN）。
     - 需要「嚴格驗證數學比例或守恆律」（如 $E_k \propto v^2$、牛頓擺 N 進 N 出、1D 動量守恆）→ 使用純 JS 解析運動學或高頻子步進彈性碰撞。
   - **EPUB / PDF 靜態降級**：每個實驗室實作 `ctx.shot`（`#shot=<name>`）掛鉤，截圖轉成 `.webp` 作為門面預覽圖，於匯出電子書／PDF 時直接顯示靜態圖與線上網址。
3. **真實自然現象／科學史現場 → 嚴格授權實景照**
   - 使用 [fetch_commons_photos.py](scripts/fetch_commons_photos.py) 自 Wikimedia Commons API 擷取。
   - **嚴格授權門檻**：僅接受 `Public domain`、`PD-*`、`CC0`、`CC BY`（明確排除 `SA`、`NC`、`ND`、`fair use`）；務必以 `PIL.ImageOps.exif_transpose` 轉正並人工目視確認主題精準。
4. **故事開場／情境引導（Hook）→ Gemini 插畫**
   - 依 `ck-redraw` 的 BrowserOS neo 流程處理（本 skill 主軸為圖解、互動與實景照）。

---

## 二、適齡難度校準（Grade-Level Calibration — 必檢項目）

設計國小（尤其 G1–G5）教材時，預設 AI 產出容易過度工程化或塞入過多物理量。撰寫 brief 與審核時務必把關：

- **一頁一核心概念**：G3–G4 每個互動實驗室以 **1 個主要操作目標**為原則（控制項 ≤ 3–4 個），避免同時塞入多層分頁與複雜參數表。
- **具象指標優先於抽象公式**：優先顯示兒童直覺能看懂的結果（例如：幾倍距離、點亮幾間房子、溫度高／低、球彈起幾顆），減少密密麻麻的焦耳（J）小數點、公式推導與多欄數據表；進階數值可收折或留給 G6–G8。
- **圖中文字精簡**：標籤使用繁體中文（台灣科普用語），短英文僅置於括號內 `中文（English）`，字體放大、留白充裕。

---

## 三、統一視覺與色票規範（對齊 `site/style.css`）

在每份交給 Gemini 的 brief 中固定嵌入：
- **頁面色票**：背景 `#f4f8f8`、卡片 `#ffffff`、邊框 `#d7e6e8`（圓角 `14px`）、標題 `#1f555c`、深墨文字 `#1f3436`、次要文字 `#5e7376`、淡青強調 `#e6f5f7`。
- **能量形式統一色票**（跨所有 SVG 與互動實驗室一致）：
  - 動能 `#e05a2b`｜重力位能 `#0f8b8d`｜光能 `#eab308`｜熱能 `#dc2626`｜聲能 `#7c3aed`｜電能 `#2563eb`｜化學能 `#16a34a`

---

## 四、委派給 Gemini Web App（透過 BrowserOS neo）

主代理只負責撰寫規格 brief、透過 BrowserOS neo 委派給 Gemini Web App、取回完整原始碼並於本機執行物理與視覺驗收（最多 1–2 輪精準修正），不從頭手寫完整 SVG／互動程式碼。

1. **模式與模型選擇**：
   - 使用 **「對話」模式**（每個獨立 SVG 或實驗室各開一個乾淨新對話，避免上下文污染，也方便擷取完整 fenced code block 與單輪修補）；不選「任務」模式。
   - 模型挑選當下帳號已解鎖的最高推理／程式層級（如 `4 Neon` 思考程度 `高`，或若已解鎖 `4 Carbon` 則優先使用；純外殼排版可用 `4 Hydrogen`）。
2. **提示詞送出與完整擷取**：
   - 具體 DOM 操作、多行輸入防誤送（`insertText`）、SVG 預覽卡片的 `複製 SVG` 擷取法與 HTML `<pre><code>` 輪詢法見 [gemini-extraction.md](references/gemini-extraction.md)。
   - 每個 brief 結尾明確要求：**只輸出一個完整 fenced code block，不省略任何一行、不使用 `...`、不加入外部 CDN**。

---

## 五、本機整合、驗收與評比頁規範

1. **本機預覽伺服器**：於背景啟動 `python3 -m http.server <port> --bind 127.0.0.1 --directory .science-pilot/<unit-slug>`（例如 `8766`，避開常用埠）。
2. **SVG 驗收**：
   - Python `xml.etree.ElementTree.fromstring` 驗證 XML 結構、確認 `viewBox` 存在、無 `<script>` 與外部 URL。
   - 於 BrowserOS neo 開啟預覽並截圖目視檢查（數學座標比例、科學構造細節如愛迪生單根馬蹄形碳化竹絲、中文不重疊）。
3. **互動實驗室驗收**：
   - **解除 Matter.js 滾輪攔截**：`Matter.Mouse.create(canvas)` 預設綁定非 passive `wheel` 事件並呼叫 `preventDefault()`，整合時務必移除 `wheel`／`mousewheel`／`DOMMouseScroll` 監聽器，以免滑鼠停在畫布上卡死整頁捲動。
   - **程式化物理驗證**：透過 `evaluate_in_page` 檢查無未捕捉 JS 錯誤，並實測物理不變量（如 $v^2$ 距離比、牛頓擺 N 進 N 出與能量守恆、開關與滑桿數值連動）。
   - **靜態預覽圖**：觸發 `#shot=` 掛鉤並截圖裁切存至 `previews/`。
4. **評比總覽頁（`review/index.html`）**：
   - **不要對嵌入 `<canvas>` `<iframe>` 的總覽頁頂部導覽列使用 `position: sticky` + `backdrop-filter`**，改用靜態 `.topbar` 與「回到頂部」連結，避免部分瀏覽器合成器捲動時出現圖層飄移遮擋。
   - **內嵌 `<iframe>` 自動撐高**：加上 `scrolling="no"`、內層 `overflowY = 'hidden'` 與基於 `.app-shell, .app` 的 `ResizeObserver` 動態同步高度，消除雙重捲軸並支援內部分頁切換。
   - 提供「切換 EPUB / PDF 靜態降級樣貌」按鈕，方便同步檢視電子書降級排版。

---

## 六、整合進書本與更新狀態（必做）

試作與驗收通過後，必須將成品整合回對應的科學讀本：

1. **搬移／複製資產至書本圖片目錄**：
   - 目標路徑：`Science/<Grade>/images/<Unit_Slug>/`（例如 `Science/Grade 4/images/U1_EnergyTransferAndTransformation/`）。
   - 將通過驗收的靜態圖解（`*.svg`）、授權實景照（`*.jpg`＋`photos_manifest.json`），以及由 `extract_lab.py` 抽取出的精簡模組（`labs/*.js`）與預覽圖（`labs/*_preview.webp`）放入該目錄。
2. **更新讀本 Markdown**：
   - 編輯對應的 `Science/<Grade>/<Book>.md`，將各對應位置的 `<!-- figure -->` 替換為 `![alt](images/<Unit_Slug>/<file>)` 與圖說 `*圖 X.Y：...*`。
   - 互動實驗室於正文對應處直接嵌入 `<ck-lab src="images/<Unit_Slug>/labs/<lab>.js" poster="images/<Unit_Slug>/labs/<lab>_preview.webp" [deps="matter"] [shot="..."] title="..."></ck-lab>`（`scripts/build_site.py` 會自動處理 hash 資產搬移與 `/lab-core.js` 載入）。
3. **推進書本狀態至「待審核（`review`）」**：
   - 執行：
     ```sh
     python3 scripts/books.py set "<repo-relative-book-path>" review
     python3 scripts/books.py check
     ```
   - 確認 `docs/books.json` 中該書狀態已由 `translated` 更新為 `review`，且 `books.py check` 回傳無誤。
