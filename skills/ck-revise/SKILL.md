---
name: ck-revise
description: Use when the user asks Codex, Claude Code, or Antigravity to process image review notes left in the local admin (books in state 待修改 / revision) for a Core Knowledge History & Geography reader, editing or redrawing the noted pictures in Gemini through BrowserOS neo.
---

# ck-revise：處理一本書的圖片註記

使用者在本機管理頁（`npm run admin`）的「編輯圖片」對待審核的書寫註記並按「修改」後，書本狀態變成 **待修改（`revision`）**。使用者也可能在管理頁按「取消修改」把書收回待審核；開始和套用每則註記前都確認書本仍是 `revision`，不是就停止並回報，不再處理。一次呼叫處理**一本**：讀註記 → Gemini 修改／重畫 → 驗收 → 套用 → 狀態回到 **待審核（`review`）** → scoped commit。不 push。

註記與狀態工具：`scripts/reviews.py`（註記檔 `docs/books/reviews/<book-id>.json`）、`scripts/books.py`（共用狀態帳本 `docs/books.json`）。

## 選書

```sh
python3 scripts/reviews.py next
```

回傳第一本 `revision` 的書、manifest 與未完成註記（`open` 或 `failed`）。沒有就回報並停止。`failed` 的註記代表上次做不到，**除非使用者在對話中另有指示，否則不重試**，直接回報。

## 規則（使用者決定，不得放寬）

- 每則註記只針對一張圖（`slot_id`），或文字中的 `<!-- new-figure: nX -->` 位置（`new_figure: true`，一律是新畫）。
- `redraw: false`：**只能局部修改**。把目前的成品圖上傳到 Gemini，請它只改註記指出的部分，其餘構圖、人物、色調保持不變。修改後驗收不通過（改到其他地方、整張變樣、仍未達成註記）就執行 `reviews.py fail --book … --note … --message "<具體原因>"`，**不得自行改成整張重畫**。
- `redraw: true` 或新位置：依正文脈絡與註記重新生成整張；沿用 ck-redraw-hg 的風格與規則。畫面中有 manifest `characters` 記錄的人物時，同時上傳其參考圖並逐字貼上設定描述（見 [ck-redraw-hg 的角色設定](../ck-redraw-hg/references/characters.md)）。
- 只處理圖片；**不修改正文文字**（文字由使用者自己在管理頁改）。新位置的 alt 由你依註記與上下文撰寫。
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

它會把圖放到本書插圖資料夾（`<原名>-rN`，新位置為 `new-nX-rN`）、更新 Markdown 引用與 manifest（batch、sha256、visual_review）、轉 WebP、刪除不再使用的舊檔（舊版留在 Git 歷史）、重新核對 manifest，並把註記標為 `done`。

## 完成

1. 有新位置時，manifest 的瀏覽器驗收數字會不符：以 `python3 scripts/build_site.py --preview-manifest '<manifest>'` 建預覽，用 BrowserOS neo 開閱讀頁與圖庫實測（截圖存到 `raw/redraw-artifacts/`，不入 Git），更新 manifest 的 `verification.browser`（`images`、`gallery_cards`、`unloaded`、`brokenAnchors`、`checked_at`、`screenshots`）。只改既有圖時也要開預覽檢查被改的圖。
2. `python3 scripts/reviews.py finish --book '<book>'`：所有註記 `done` 才會成功；它再驗證一次並把狀態改回 `review`。有 `failed` 時不要 finish，書維持 `revision`，照樣提交已完成的部分並回報。
3. 只 `git add` `finish` 輸出的 `paths`、本次新增／刪除的插圖檔，commit 訊息例如 `Revise <book> artwork per review notes`，不 push。不需要 filter-branch（被取代的是自己生成的圖）。

## 回報（繁體中文）

書名、每則註記結果（done／failed 與原因）、目前狀態、commit。不要開始下一本。
