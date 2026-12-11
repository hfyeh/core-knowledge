# 選書、進度與完成證據

## 權威與排序

- `History & Geography/INDEX.md` 是書籍與年級內單元次序的來源；連結相對於索引所在目錄解析。選書工具按 Kindergarten、Grade 1…8 排序，保留同年級的索引列順序；例如 U2 先於 U10。透過索引連結辨認學生讀本，不能只找 `CKHG*SR.md`：GK U2 的檔名以 `GKS` 開頭，某些書名使用 `Student-Reader`。
- 共用書本帳本 `docs/books.json`（`scripts/books.py`）保存每份文件的處理狀態：未處理 → 已翻譯 → 待審核 → 已審核 → 已發布（另有待修改）。ck-redraw-hg 只從「已翻譯」的歷史地理讀本開新 run，完成後改為「待審核」；公開網站只收狀態為 `published`（已發布）的文件。
- 每本的 redraw run 只記在 `docs/redraw/books/<book-id>/manifest.json`（GK U1 試作在 `docs/redraw-pilot/ckhg-gk-u1/`）；工具掃描這些 manifest 的 `book` 欄位找到對應的書，沒有另外的登記表。書改名時只要更新 manifest 的 `book` 並一起提交。
- 選書規則：manifest 未完成，或已完成但帳本被改回「已翻譯」→ `resume`（後者由 `start` 把 manifest 改回 `in_progress`）；manifest 完成但 HEAD 的 manifest 與工作檔不同（尚未提交）→ `resume_commit`；新圖或驗收證據不符 → `repair_completion`；沒有 manifest 的「已翻譯」讀本依課程順序 → `unstarted`。零圖片（純文字、只有 `<!-- figure -->` 標記）的讀本與有圖的書一樣會被選取。

## 每次呼叫

`next` 是唯讀；有未完成 run 時先返回它。`start` 為 unstarted 書建立 run，或重新開啟已完成但被改回「已翻譯」的 run。`resume_commit` 表示 manifest 已準備完成但尚未提交；完成最後提交即可，不重新繪圖。`repair_completion` 表示聲稱完成的檔案與證據不符，先查明是否為使用者後續修改或檔案遺失。

一個 repo 同時只執行一個這種工作。發現另一個仍在使用的 run 時先協調；不要把新 session 當成可以覆蓋現有工作。重開 session 時重新建立瀏覽器 bindings，從 manifest 的對話 URL 與檔案續做，不能重用舊 session 的 tab ID 或 JS 變數。

## Manifest 必要資訊

`start` 產生的 JSON 是骨架，執行者需隨每批補齊，而非讓腳本猜教學內容：

```json
{
  "schema": 1,
  "book": "History & Geography/Kindergarten/CKHG_GK_U2_NativeAmericans_SR.md",
  "run_id": "每次新工作唯一的 UUID",
  "status": "in_progress",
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
    "characters": [{"id": "linus", "stage": "child", "outfit": "rain", "acting": "這一幕的動作、表情、朝向與鏡頭距離"}],
    "visual_review": {"status": "pass", "notes": "主體、細節、文字及裁切的實際檢視結果"}
  }],
  "characters": [{
    "id": "linus",
    "invariant": "跨時期不變的外觀特徵（逐字貼進每批提示詞）",
    "stages": {"child": "該時期的年齡、身高比例、髮型等特徵（不含服裝）"},
    "wardrobe": {"school": "依場合列出的服裝", "rain": "…"},
    "signature": "換裝後仍認得出的招牌顏色或配件",
    "personality": "性格與肢體習慣，供設計表情與姿態",
    "ref": "linus-family",
    "ref_path": "raw/redraw-artifacts/docs/redraw/books/<book-id>/characters/linus-family.png（不入 Git、不公開）",
    "ref_sha256": "參考圖 SHA-256",
    "ref_prompt": "實際送出的參考圖提示詞",
    "ref_conversation": "參考圖的 Gemini 對話 URL"
  }],
  "batches": [{
    "id": "batch-01",
    "prompt": "實際送給 Gemini 的完整提示詞",
    "conversation": "實際 Gemini 對話 URL",
    "items": ["image-0001"],
    "layout": [1, 1],
    "source": "已下載的母圖路徑（存於 raw/redraw-artifacts/，不入 Git）",
    "status": "downloaded",
    "download_requested_at": "按下載的時間"
  }]
}
```

完成 Chrome 驗收後，在 manifest 記錄以下實測資料，`images` 等於內嵌圖片位置數（`kind=image`，舊 pilot 缺 kind 視為 image），`gallery_cards` 等於所有 items 數；普通圖片連結不計入閱讀頁的 `<img>` 數；另外記錄檢查時間與截圖路徑（截圖存在已忽略的 `raw/redraw-artifacts/` 下，不入 Git）：

```json
"verification": {
  "browser": {
    "images": 85,
    "unloaded": 0,
    "brokenAnchors": [],
    "gallery_cards": 85,
    "checked_at": "實際驗收時間",
    "screenshots": ["raw/redraw-artifacts/docs/redraw/books/<book-id>/verification/reading.jpg"]
  }
}
```

items 的 `new_url`、`sha256` 及視覺驗收缺一即未完成。完稿的 `new_url` 指向 `scripts/webp.py` 產生的 `.webp`，`sha256` 是 WebP 檔的雜湊；該腳本在 manifest 記下 `artwork_format`。相同新圖重用多次仍保留每個圖片位置。普通圖片連結、HTML／reference 圖片也各有位置；重排段落後以引用多重集合核對，不能要求新舊位置順序相同。

manifest `status` 只有 `in_progress` 與 `complete`；blocked 時記錄阻礙、下一步與已保存資料。收到 halt 時停止後續操作；每次送出生成或下載前就落盤，以免停止後才需要額外操作。

## Commit 與完成判據

`prepare-complete` 再驗圖、拒絕殘留的 `<!-- figure -->` 標記，將 manifest 準備為 `complete`、帳本改為「待審核」。**直到同一 run 的 scoped commit 存在，這個狀態仍只是準備完成**。若 commit 失敗，`next` 返回 `resume_commit`，不會選下一本。

「已提交」的唯一判據是 HEAD 中的 manifest 與工作檔完全相同，不看 commit 訊息或 hash；改名、改寫歷史都不影響。新圖、引用與 browser 驗收證據由 `verify` 核對。

提交後不要把新的 commit hash 寫回 manifest 造成無限追加 commit；目前 hash 在回報時即時查詢即可。
