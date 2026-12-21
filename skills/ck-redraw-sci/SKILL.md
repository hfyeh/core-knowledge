---
name: ck-redraw-sci
description: Use when the user asks to design, generate, or refine the visuals of a Core Knowledge Science (CKSci) book — planning which passages get static or animated SVG diagrams (via ck-svg), interactive labs (via ck-lab) and public-domain photos (via cc-photo), dispatching the book's asset annotations, and integrating everything into the book up to state review. Science books only — History & Geography readers go to ck-redraw-hg.
---

# ck-redraw-sci：Core Knowledge 科學書的素材規劃與整合

為 `Science/` 單元規劃並整合教學素材：**SVG 圖解與動圖（ck-svg）＋ 互動實驗室（ck-lab）＋ 公有領域照片（cc-photo）**。本 skill 決定每段課文配什麼、列出素材規劃表、分派給三個 skill，最後整合進書並推進狀態；它自己不畫圖。

科學讀本的狀態流程與歷史與地理相同：本 skill 把書推進到 **`review`（待審核）**；之後由使用者在管理頁「通過」→ `approved`、「發布」→ `published`（只有 `published` 的書會上公開網站的「科學」書架），或插入註記後「儲存並送出修改」交給 ck-revise、按「重繪」送回本 skill。本 skill **不得**把書設為 `approved`／`published`。試作草稿與評比頁可先放在已忽略的 `.science-pilot/<unit-slug>/`，定稿後應**整合進書本目錄並將書本狀態推進為 `review`**（是否執行 `git commit` 視使用者指示而定）。發布前書中不能留有未完成的註記（`<!-- figure -->`、`<!-- svg|photo|lab…: -->`），管理頁會擋下發布。

---

## 選書

使用者沒指定書時，從學生讀本（`_SR.md`，不做教師手冊）中挑下一本狀態 `translated` 的書：

```sh
python3 scripts/books.py list --subject Science --type "Student Reader" --state translated
```

**重繪的書優先**：狀態 `translated` 且 `docs/books.json` 中該書有 `"redraw_requested": true`，表示使用者在管理頁按了「重繪」。這種書要**依正文整本重新規劃素材**：沿用的素材逐一重新評估，不合適的換掉或刪掉（刪掉的檔案留在 Git 歷史），做完一樣推進到 `review`（轉換時會自動清掉 `redraw_requested`）。

**先挑 Grade 3、Grade 4**，兩個年級都做完才輪到其他年級。同一年級內依檔名順序（`ScienceInAction` 在前，再 `U1`、`U2`…）。一次只做一本；做完回報下一本是哪本，不要接著開始。

---

## 〇、書中的註記（管理頁「插入註記」按鈕會寫入）

使用者在 Science 書的內文裡用 HTML 註解標出要新增或修改的素材。處理一本書的註記時，先 `grep -nE '<!-- (svg|photo|lab|image)(-fix|-anim)?:' <book>.md` 列出全部，再依類型分派：

| 註記 | 誰處理 | 完成後 |
|---|---|---|
| `<!-- svg: … -->`、`<!-- svg-anim: … -->`、`<!-- svg-fix: … -->` | [ck-svg](../ck-svg/SKILL.md) | 見 ck-svg |
| `<!-- photo: … -->`、`<!-- photo-fix: … -->` | [cc-photo](../cc-photo/SKILL.md) | 見 cc-photo |
| `<!-- lab: … -->`、`<!-- lab-fix: … -->` | [ck-lab](../ck-lab/SKILL.md) | 見 ck-lab |
| `<!-- image: … -->`、插圖（`.webp`）後的 `<!-- image-fix: … -->` | Gemini 插畫（見 [ck-revise 的「插圖」](../ck-revise/SKILL.md#科學書)） | 圖片與圖說取代註記，`sources.json` 記錄 |

全部處理完，`grep` 應該找不到任何註記；處理不了的保留註記並回報原因。

---

## 一、素材分類原則（依教學目的選技術）

1. **機制／構造／數據曲線 → SVG 圖解；過程本身是重點（齒輪帶動、能量沿鏈條傳遞）→ SVG 動圖，都交給 [ck-svg](../ck-svg/SKILL.md)**
   - 本 skill 在規劃表列出：檔名、課文行號、要畫什麼、學生要懂的那一件事、靜態或動態。請求、Gemini 委派、驗收、放進書都由 ck-svg 負責。
   - 需要學生動手改變條件的，做成 lab，不做動圖。
2. **動態物理／因果操作 → 互動實驗室 `<ck-lab>`，交給 [ck-lab](../ck-lab/SKILL.md)**
   - 本 skill 只在素材規劃表列出 lab：代號、對應課文行號、課文例子、學生動手做什麼、要看到的結論。brief、Gemini 委派、驗收、建置、嵌入書中都由 ck-lab 負責。
   - 互動實驗室的執行環境（`site/lab-core.js`、`site/lab-core.css`）與按鈕共用樣式見 ck-lab。
3. **真實的東西（實物、地點、人物、歷史現場）→ 授權照片，交給 [cc-photo](../cc-photo/SKILL.md)**
   - 本 skill 在規劃表列出照片：檔名、課文行號、圖說。搜尋、授權把關（只收公有領域和 CC0）、目視挑選、放進書都由 cc-photo 負責。
4. **故事開場／情境引導（Hook）→ Gemini 插畫**
   - 依 `ck-redraw-hg` 的 BrowserOS neo 流程處理（本 skill 主軸為圖解、互動與實景照）。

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
- **能量形式統一色票**（跨所有 SVG 與互動實驗室一致，與 ck-lab 共用規格相同）：
  - 運動 `#2f7fc1`｜聲音 `#8a5cc2`｜光 `#e3a600`｜熱 `#e0603a`｜電 `#1f9e6e`｜儲存 `#c2407a`
- **SVG 畫風依年級**：見 ck-svg。

---

## 四、委派

照規劃表把 SVG 交給 ck-svg、lab 交給 ck-lab、照片交給 cc-photo，一次一張圖或一個 lab。Gemini 都透過 BrowserOS neo（流程見 [ck-svg 的 Gemini 委派](../ck-svg/references/gemini-extraction.md)），一次只跑一個生成。

---

## 五、本機整合、驗收與評比頁規範

1. **本機預覽伺服器**：於背景啟動 `python3 -m http.server <port> --bind 127.0.0.1 --directory .science-pilot/<unit-slug>`（例如 `8766`，避開常用埠）。
2. **SVG 驗收**：見 ck-svg 的驗收（`svgcheck.py` 加目視）。
3. **互動實驗室驗收**：見 ck-lab 的驗收清單。
4. **評比總覽頁（`review/index.html`）**：
   - **不要對嵌入 `<canvas>` `<iframe>` 的總覽頁頂部導覽列使用 `position: sticky` + `backdrop-filter`**，改用靜態 `.topbar` 與「回到頂部」連結，避免部分瀏覽器合成器捲動時出現圖層飄移遮擋。
   - **內嵌 `<iframe>` 自動撐高**：加上 `scrolling="no"`、內層 `overflowY = 'hidden'` 與基於 `.app-shell, .app` 的 `ResizeObserver` 動態同步高度，消除雙重捲軸並支援內部分頁切換。
   - 提供「切換 EPUB / PDF 靜態降級樣貌」按鈕，方便同步檢視電子書降級排版。

---

## 六、整合進書本與更新狀態（必做）

試作與驗收通過後，必須將成品整合回對應的科學讀本：

1. **搬移／複製資產至書本圖片目錄**：
   - 目標路徑：`Science/<Grade>/images/<Unit_Slug>/`（例如 `Science/Grade 4/images/U1_EnergyTransferAndTransformation/`）。
   - SVG 由 ck-svg 放入（`*.svg`）。照片由 cc-photo 放入（`*.jpg`、`photos_manifest.json`，以及內部紀錄 `CREDITS.md`），lab 由 ck-lab 建置放入（`labs/*.js`、`labs/*_preview.webp`）。
2. **更新讀本 Markdown**：
   - 編輯對應的 `Science/<Grade>/<Book>.md`，將各對應位置的 `<!-- figure -->` 替換為 `![alt](images/<Unit_Slug>/<file>)` 與圖說 `*圖 X.Y：...*`。
   - 圖片與圖說由 ck-svg、cc-photo 寫入；`<ck-lab>` 標籤由 ck-lab 嵌入。最後檢查全書圖號連續。
   - 全部放好後跑 `skills/ck-lab/scripts/mountcheck.py "<book>.md"`（需 `npm run admin`），確認所有 lab 載入、沒有破圖。
3. **推進書本狀態至「待審核（`review`）」**：
   - 執行：
     ```sh
     python3 scripts/books.py set "<repo-relative-book-path>" review
     python3 scripts/books.py check
     ```
   - 確認 `docs/books.json` 中該書狀態已由 `translated` 更新為 `review`，且 `books.py check` 回傳無誤。
