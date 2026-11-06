# 兩本既有讀本的可見浮水印重製

範圍為 GK U1《探索我們的世界》及 GK U2《美洲原住民》。檢視的是先前由我們透過 Gemini 生成的 118 幅不同插圖，沒有查看或上傳教材原圖。先用 `corners-01.jpg` 至 `corners-06.jpg` 檢查全圖縮圖與右下角放大圖，再將選定清單寫入 `inventory.json` 與 `affected-artworks.md`。

共選出 23 幅不同圖：U1 15 幅、U2 8 幅。U1 的大象、大貓熊與磷蝦在測驗重用，所以實際替換 26 個圖檔／圖片位置。其餘 95 幅不同圖的 SHA-256 均未改變。這是局部重製，並未將兩本所有圖片重新統一風格。

## 提示詞與生成

第一本原始風格提示詞可查 `../../../redraw-pilot/ckhg-gk-u1/source/sheet-01-prompt.txt`，核心原文為：

> Warm contemporary children's atlas illustration, crisp shapes with subtle gouache texture, natural colors, clear silhouettes and age-appropriate scientific details.

第二本原提示偏向 storybook / restrained gouache，造成風格漂移；本次選定重製圖恢復第一本的核心描述，並補上清楚形狀、淺色背景、避免深褐紙張的限制。實際送出的完整提示詞、每批 Gemini 對話 URL、原尺寸下載識別、來源與輸出 SHA-256、裁切座標皆保存在 `manifest.json`；提示詞另存 `prompts/`。

所有新圖都透過使用者 Chrome 的 ChatGPT extension 操作 Gemini web app 產生，未改用 API 或其他生成器。組合圖採 3×2，每張最多五個有用格，右下格永遠留白；尾批多餘格亦留白。單幅母圖要求 2:1、右側 25% 留白，裁切保留左側 75%；實際母圖尺寸不是精確 2:1，因此最後依實際尺寸裁切並人工確認主體完整。

原尺寸母圖保留於 `source/`；未使用留白區可能保留 Gemini 的生成標示。驗收結論僅指最後用於閱讀頁的裁切圖**沒有可見浮水印**，沒有宣稱移除隱藏的來源標記。沒有塗白、修補或抹除舊圖的浮水印。

世界地圖初稿的格陵蘭配色不一致，已拒用並記為 superseded，重新生成單幅地圖。海岸生活一組有兩次未取得圖片的服務錯誤；在新對話簡化構圖描述後成功，失敗提示與結果保留在 attempts。

## 驗收與接續

- `review/final-crops-01.jpg` 至 `03.jpg`：23 幅實際裁切成品及放大的右下角，已逐張檢視主體、標示、裁切與可見浮水印。
- `process.py`：只對新下載母圖做機械裁切，結果存在分批的 `replacements/`。
- `apply.py`：要求所有有效輸出視覺 pass，核對雜湊，替換所有重複使用位置，並保護未選定圖檔。既有各書舊 process/finalize 腳本屬原始生成紀錄；不要重跑覆蓋本次修正。
- `review/u1-browser-verification.json`、`u2-browser-verification.json` 與截圖：Chrome 實測閱讀頁 85／45 個圖片全數載入、無斷裂章節錨點、無水平溢出；總覽 85／45 個卡片。總覽在頂部尚未載入的 lazy 圖片數如實記錄。
- `complete.py`：核對 23 幅／26 路徑、其餘 95 幅不變、兩本完整驗圖與 browser proof、既有歷史清除證據，再更新兩本 manifest 及 registry。完成狀態仍須由包含全部產物與兩組 book/run trailers 的新 commit 證明。
- `review/repair-verification.json`：原圖目錄在所有本機 refs 的歷史中均不存在，U2 的 45 個原圖 blob 仍不存在。U1 的舊 audit 只保存刪除 85 個 blob 的數量，沒有個別 ID，因此不另宣稱本次逐一查驗其 object IDs。

Markdown 保留原有圖片路徑，只調整世界地圖海洋描述與立圖騰柱 alt／圖說以符合新圖。共用 `scripts/build_site.py` 正式建置為兩本、130 個圖片位置；HTML 僅留在忽略的 `dist/`。games 工作目錄與分支保持原狀。

這次沒有重新執行 filter-branch：兩本原始教材圖片先前已完成清除，本次僅更換 AI 圖稿。沒有將尚未授權的遠端 force-push 視為已完成；網站要更新仍須將已改寫歷史推送到 GitHub，之後由既有 Actions 部署 Cloudflare。
