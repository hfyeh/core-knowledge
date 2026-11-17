# 選書、進度與完成證據

## 權威與排序

- `History & Geography/INDEX.md`（相容舊版根目錄 `INDEX.md`）是書籍與年級內單元次序的來源；連結相對於索引所在目錄解析。選書工具按 Kindergarten、Grade 1…8 排序，保留同年級的索引列順序；例如 U2 先於 U10。透過索引連結辨認學生讀本，不能只找 `CKHG*SR.md`：GK U2 的檔名以 `GKS` 開頭，某些書名使用 `Student-Reader`。
- 共用書本帳本 `docs/books.json`（`scripts/books.py`）保存每份文件的處理狀態：未處理 → 已翻譯 → 待審核 → 已審核 → 已發布（另有待修改）。ck-redraw 只從「已翻譯」的歷史地理讀本開新 run，完成後改為「待審核」；公開網站只收狀態為 `published`（已發布）的文件。
- `docs/redraw/registry.json` 保存每本目前的 redraw run 與完成證據（不是書本狀態）；`docs/redraw/books/<book-id>/manifest.json` 保存詳細工作。已完成的 pilot 可保留原本 `docs/redraw-pilot/ckhg-gk-u1/` 路徑。
- 初始 registry 明確匯入已驗收、清除歷史並提交的 GK U1。其他書一律從實際清單及證據判斷。舊的 `no_images` 記錄已不再跳過書本：零圖片（純文字、只有 `<!-- figure -->` 標記）的已翻譯讀本與有圖的書一樣會被選取並從正文規劃全部新圖。

## 每次呼叫

`next` 是唯讀；有未完成 run 時先返回它。`start` 只為 unstarted 書建立一次 run。`resume_commit` 表示 registry 已準備完成但尚無可查驗 commit；完成最後提交即可，不重新繪圖或重新清除歷史。`repair_completion` 表示聲稱完成的檔案與證據不符，先查明是否為使用者後續修改或檔案遺失。

若 registry entry 有 `remediation` 欄位且狀態為 `repair_in_progress`，先讀該修正 manifest，依其 `selected_ids` 接續已完成書籍的局部重製。原本的全書 manifest 即使仍為 complete，也不代表這次修正已完成；不要因此選下一本或重畫全書。修正後重新驗收完整讀本，更新素材／manifest hashes，並以相同 book/run trailers 的新 commit 證明更新已提交。

一個 repo 同時只執行一個這種工作。發現另一個仍在使用的 run／Git cleanup lock 時先協調；不要把新 session 當成可以覆蓋現有工作。重開 session 時重新建立瀏覽器 bindings，從 manifest 的對話 URL 與檔案續做，不能重用舊 session 的 tab ID 或 JS 變數。

## Manifest 必要資訊

`start` 產生的 JSON 是骨架，執行者需隨每批補齊，而非讓腳本猜教學內容：

```json
{
  "schema": 1,
  "book": "History & Geography/Kindergarten/CKHG_GK_U2_NativeAmericans_SR.md",
  "book_id": "檔名與路徑衍生的穩定 ID",
  "run_id": "每次新工作唯一的 UUID",
  "status": "in_progress",
  "original_paths": ["精確的 repo-relative 舊圖片檔案路徑"],
  "owned_tracked_paths": ["本書.md", "docs/redraw/registry.json", "本 run 的 manifest 與其他已追蹤輸出"],
  "items": [{
    "slot_id": "image-0001",
    "kind": "image",
    "old_url": "原引用 URL（不存 data URI 圖片 payload）",
    "old_local_path": "Git 中的舊檔案路徑",
    "chapter": "章節與段落錨點",
    "context": "教學目的與正文依據",
    "brief": "重新設計的構圖",
    "new_url": "相對於本書的新圖片 URL",
    "batch": "batch-01",
    "sha256": "最後輸出檔案 SHA-256",
    "visual_review": {"status": "pass", "notes": "主體、細節、文字及裁切的實際檢視結果"}
  }],
  "batches": [{
    "id": "batch-01",
    "prompt": "實際送給 Gemini 的完整提示詞",
    "conversation": "實際 Gemini 對話 URL",
    "items": ["image-0001"],
    "layout": [1, 1],
    "source": "已下載的母圖路徑（存於 raw/redraw-artifacts/，不入 Git）",
    "status": "downloaded"
  }]
}
```

完成 Chrome 驗收後，在 manifest 記錄以下實測資料，`images` 等於內嵌圖片位置數（`kind=image`，舊 pilot 缺 kind 視為 image），`gallery_cards` 等於所有 items 數；普通圖片連結不計入閱讀頁的 `<img>` 數；另外保存檢查時間與截圖路徑：

```json
"verification": {
  "browser": {
    "images": 85,
    "unloaded": 0,
    "brokenAnchors": [],
    "gallery_cards": 85,
    "checked_at": "實際驗收時間",
    "screenshots": ["本 run 的截圖路徑"]
  }
}
```

items 的 `new_url`、`sha256` 及視覺驗收缺一即未完成。完稿的 `new_url` 指向 `scripts/webp.py` 產生的 `.webp`，`sha256` 是 WebP 檔的雜湊；該腳本在 manifest 記下 `artwork_format`。相同新圖重用多次仍保留每個圖片位置。普通圖片連結、HTML／reference 圖片也各有位置；重排段落後以引用多重集合核對，不能要求新舊位置順序相同。

狀態可逐步記為 `in_progress`、`art_ready`、`verified`、`history_in_progress`、`history_cleaned`；blocked 時記錄阻礙、下一步與已保存資料。收到 halt 時停止後續操作；每次送出生成或下載前就落盤，以免停止後才需要額外操作。

## Commit 與完成判據

`prepare-complete` 再驗圖、拒絕殘留的 `<!-- figure -->` 標記，將 manifest／registry 準備為完成並輸出兩個 trailers：未給 `--audit` 時，原圖不在 Git 歷史（零圖片書、原圖從未提交）記為 `complete`（registry 加 `history: no_original_images_in_git`），原圖仍在歷史記為 `history_deferred`；使用者要求清除並給 `--audit` 時記為 `complete`。**直到同一 run 的 scoped commit 存在，這個狀態仍只是準備完成**。若 commit 失敗，`next` 返回 `resume_commit`，不會選下一本。

一般 run 以 commit body 的 `Redraw-Run: <UUID>` 與 `Redraw-Book: <path>` 查詢提交；filter-branch 會保留訊息，hash 改變不影響辨認。registry 的 Markdown SHA-256、manifest SHA-256 與輸出檔案也必須符合；同一個帶 trailers 的 commit tree 也必須包含相符的正文、manifest、新圖與 registry entry。舊 run 曾提交過，不能替後來未提交的修復作證。pilot 最初使用明確匯入的 legacy commit subject；2026-11-06 浮水印修正後已改用相同規則的 book/run trailers（run_id 為 pilot-ckhg-gk-u1）。舊版匯入例外不能推廣成「看到 complete 就跳過」。

提交後不要把新的 commit hash 寫回同一筆 registry 造成無限追加 commit；目前 hash 在回報時即時查詢即可。有清除時記錄每本的舊 blob IDs 與 cleanup audit，供未來重新驗證，勿只存已被下一次 rewrite 改寫的 commit hash。

## 歷史清除（只在使用者要求時）

預設不清除原圖歷史。原圖仍在 Git 的書，驗收完成後直接執行 `workflow.py prepare-complete --manifest <manifest>`（`--defer-history` 為等效的明確寫法，不需 `--audit`），manifest／registry 標為 `history_deferred`，照常把 trailers 寫入 scoped commit；它與 `complete` 一樣可審核、發布。`next` 把有對應 commit 的 `history_deferred` 視同完成而選下一本；原圖仍留在歷史中。使用者要求清理時，逐本執行 `purge.py plan`／`apply`，再以一般 `prepare-complete --audit` 改為 `complete` 並提交。
