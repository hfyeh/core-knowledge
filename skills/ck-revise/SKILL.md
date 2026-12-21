---
name: ck-revise
description: Use when the user asks Codex, Claude Code, or Antigravity to process image review notes left in the local admin (books in state 待修改 / revision) for a Core Knowledge History & Geography or Science student reader — editing or redrawing the noted pictures in Gemini through BrowserOS neo, or, for Science, changing the noted diagram, photo, lab or comic with its skill.
---

# ck-revise：處理一本書的圖片註記

使用者在本機管理頁（`npm run admin`）用「插入註記」在待審核的書的內文寫圖片註記，儲存時選「儲存並送出修改」後，書本狀態變成 **待修改（`revision`）**。使用者也可能在管理頁按「取消修改」把書收回待審核；開始和套用每則註記前都確認書本仍是 `revision`，不是就停止並回報，不再處理。一次呼叫處理**一本**：讀註記 → Gemini 修改／重畫 → 驗收 → 套用（刪掉或取代內文中的註記）→ 狀態回到 **待審核（`review`）** → scoped commit。不 push。

註記與狀態工具：`scripts/reviews.py`（註記檔 `docs/books/reviews/<book-id>.json`）、`scripts/books.py`（共用狀態帳本 `docs/books.json`）。

## 選書

```sh
python3 scripts/reviews.py next
```

回傳第一本 `revision` 的書、manifest 與未完成註記（`open` 或 `failed`）。沒有就回報並停止。歷史與地理的書有 manifest，照下面「規則」到「套用一則註記」處理；**科學書沒有 manifest（`"manifest": null`）**，改照「科學書」一節處理。`failed` 的註記代表上次做不到，**除非使用者在對話中另有指示，否則不重試**，直接回報。

## 規則（使用者決定，不得放寬）

- 註記是內文中的 HTML 註解，每則 note 記著原文 `marker` 與種類 `kind`：`image-fix` 及科學的 `*-fix` 針對註記上方的那張圖（`slot_id`）；`image`（歷史與地理）及科學的 `svg`／`svg-anim`／`photo`／`lab` 是在註記位置新增（`new_figure: true`，一律是新畫）。
- `redraw: false`（`image-fix`）：**只能局部修改**。把目前的成品圖上傳到 Gemini，請它只改註記指出的部分，其餘構圖、人物、色調保持不變。修改後驗收不通過（改到其他地方、整張變樣、仍未達成註記）就執行 `reviews.py fail --book … --note … --message "<具體原因>"`，**不得自行改成整張重畫**。
- 新位置（`image`，`redraw: true`）：依正文脈絡與註記重新生成整張；沿用 ck-redraw-hg 的風格與規則。畫面中有 manifest `characters` 記錄的人物時，同時上傳其參考圖並逐字貼上設定描述（見 [ck-redraw-hg 的角色設定](../ck-redraw-hg/references/characters.md)）。
- 只處理圖片；**不修改正文文字**（文字由使用者自己在管理頁改），只會刪掉或取代處理完的註記。新位置的 alt 由你依註記與上下文撰寫。
- 使用者在管理頁對本書的未提交文字修改要保留，與本次修正一起提交；其他書的未提交修改一律不碰。

## Gemini 操作

讀 [ck-redraw-hg 的 BrowserOS neo 連線指引](../ck-redraw-hg/references/browseros-gemini.md) 與 [圖稿規則](../ck-redraw-hg/references/artifacts.md)：Gemini web app、非 Pro 模式、兒童圖鑑風格、圖中英文寫成「中文（English）」、無浮水印、滿版、右側裁切區等規則全部適用。可上傳的只有本書目前的成品圖（局部修改，`slot` 的 `new_url`）與本書的角色參考圖，不得上傳原書圖片。上傳步驟（加白色裁切區、BrowserOS neo 的 `upload`）見該指引的「上傳圖片」。內容完全相同的成品圖（例如正文與測驗共用同一張）只需修改一次，再對各則註記分別 `apply` 同一個 PNG。下載檔與草稿放 `raw/redraw-artifacts/`，不入 Git。

## 套用一則註記

驗收通過的 PNG（已裁切成最終構圖）：

```sh
python3 scripts/reviews.py apply --book '<book>' --note nX --png '<accepted.png>' \
  --review-notes '<實際檢查了什麼>' --prompt '<送給 Gemini 的完整提示詞>' --conversation '<Gemini 對話 URL>' \
  [--alt '<新位置的 alt>']
```

它會把圖放到本書插圖資料夾（`<原名>-rN`，新位置為 `new-nX-rN`）、更新 Markdown 引用（修改則刪掉註記，新位置則以圖取代註記）與 manifest（batch、sha256、visual_review）、轉 WebP、刪除不再使用的舊檔（舊版留在 Git 歷史）、重新核對 manifest，並把註記標為 `done`。

## 科學書

科學書的 `slot_id` 是 Markdown 裡的素材路徑（例如 `images/ScienceInAction/comics/p35.svg`、`images/U1_Forces/ramp.jpg`、`<ck-lab>` 的 `src`）。管理頁的圖片卡片標出種類，依種類交給對應 skill，註記全文當作需求：

| 素材 | 判斷 | 誰處理 |
|---|---|---|
| 圖解／動圖 | `svg-fix`（`.svg`，不在 `comics/` 下） | [ck-svg](../ck-svg/SKILL.md)，照 `svg-fix` 流程 |
| 照片 | `photo-fix`（`.jpg`／`.png`／`.webp`） | [cc-photo](../cc-photo/SKILL.md)，照 `photo-fix`（換掉既有照片）流程 |
| 互動實驗 | `lab-fix`（`<ck-lab src=…>`） | [ck-lab](../ck-lab/SKILL.md)，照 `lab-fix` 流程 |
| 漫畫 | `image-fix`（`comics/pNN.svg`，旁邊有 `pNN.json`、`pNN.webp`） | 見下 |
| 插圖 | `image-fix`（`.webp`，不在 `comics/` 下）；新增為 `image` | 見下 |
| 新素材 | `svg`／`svg-anim`／`photo`／`lab` | 對應 skill 照它的新增流程做，用素材取代註記 |

- `redraw: false` 只做局部修改，規則同上：做不到就 `fail`，不自行整張重做。
- **插圖**（Gemini 畫的 `.webp`，`sources.json` 的 `type: illustration`）：在 Gemini（BrowserOS neo，「建立圖像」，規則同上）生成；畫面有書中角色時上傳該書的角色參考圖並貼上角色設定（試作區 `.science-pilot/<unit>/ill/` 有風格句、參考圖與先前的提示詞可沿用）。
  - 新增（`image`）：一次可把幾張排成 2×2／3×2 組合母圖（右下格放填充畫面），裁成單張存成 `<名稱>.webp`（品質 90），用圖片與圖說取代註記，重排該章圖號。
  - 修改（`image-fix`）：上傳目前的 `.webp` 只改註記指出的部分，做不到就 `fail`。
  - 在 `sources.json` 記下 Gemini 對話 URL 與裁切方式（`local_patch`）。
  - 使用者也可能把做不到的照片註記改要插圖：那時照樣用插圖取代，換掉的舊照片從 `photos_manifest.json` 刪掉並重寫 `CREDITS.md`。
- **漫畫**：圖在 `pNN.webp`，對話框是 `scripts/build_comic.py` 依 `pNN.json` 疊上去的。
  - 只改對話框位置或尾巴：改 `pNN.json`，重跑 `python3 scripts/build_comic.py <pNN.json>`。
  - 改圖：在 Gemini（BrowserOS neo，規則同上）上傳目前的 `pNN.webp`、同資料夾的 `characters.md` 列出的人物與場景參考圖，並逐字貼上設定；換好 `pNN.webp` 後依需要調整 `pNN.json` 並重建 SVG。
  - 在同書 `images/<Unit>/sources.json` 記下 Gemini 對話 URL 與本機處理（`local_patch`）。
- 每則做完、親眼檢查過渲染結果後記錄：
  ```sh
  python3 scripts/reviews.py done --book '<book>' --note nX --message '<改了什麼、用哪個 skill、新檔名>'
  ```
  修改類註記若還在內文中，`done` 會刪掉它；新素材的註記必須已被素材取代，否則 `done` 拒絕。
- 做不到就 `reviews.py fail …`，同上。
- 科學書沒有 manifest，「完成」第 1 步改成：用管理頁或 `skills/ck-lab/scripts/mountcheck.py "<book>.md"` 檢查改過的素材正常顯示。提交時除了 `finish` 輸出的 `paths`，加上本次新增、修改、刪除的素材檔（含 `photos_manifest.json`、`CREDITS.md`、`sources.json`、漫畫的 `.json`／`.webp`／`.svg`）。

## 完成

1. 有新位置時，manifest 的瀏覽器驗收數字會不符：以 `python3 scripts/build_site.py --preview-manifest '<manifest>'` 建預覽，用 BrowserOS neo 開閱讀頁與圖庫實測（截圖存到 `raw/redraw-artifacts/`，不入 Git），更新 manifest 的 `verification.browser`（`images`、`gallery_cards`、`unloaded`、`brokenAnchors`、`checked_at`、`screenshots`）。只改既有圖時也要開預覽檢查被改的圖。
2. `python3 scripts/reviews.py finish --book '<book>'`：所有註記 `done` 才會成功；它再驗證一次並把狀態改回 `review`。有 `failed` 時不要 finish，書維持 `revision`，照樣提交已完成的部分並回報。
3. 只 `git add` `finish` 輸出的 `paths`、本次新增／刪除的插圖檔，commit 訊息例如 `Revise <book> artwork per review notes`，不 push。不需要 filter-branch（被取代的是自己生成的圖）。

## 回報（繁體中文）

書名、每則註記結果（done／failed 與原因）、目前狀態、commit。不要開始下一本。
