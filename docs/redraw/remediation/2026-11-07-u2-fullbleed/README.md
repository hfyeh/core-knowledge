# GK U2 全書滿版重畫

依 2026-11-07 的要求，重新繪製《美洲原住民》全部 45 個圖片位置。45 幅成品都與重畫前 SHA-256 不同；沿用既有圖片 URL，第一本與 games 未改動。正文讀取後沿用各位置的教學目的，沒有查看或上傳原教材圖片。所有實際繪圖都在使用者 Chrome 的 ChatGPT extension 所操作的 Gemini web app 完成。

## 風格與滿版成品

沿用第一本的固定風格核心：

> Warm contemporary children's atlas illustration, crisp shapes with subtle gouache texture, natural colors, clear silhouettes and age-appropriate scientific details.

所有最終採用的圖使用 Pro 模式產生。開頭曾用 Flash 生成一批，後來整批重畫，以維持同一模式的呈現。每幅成品都是自然場景延伸至四邊，沒有白色／有色邊條、紙張襯底或暈染留白。物件圖同樣有完整環境：鞋子與毛毯在林地、魚鉤在河邊岩石、作物在田園、木面具在工作臺、故事柱在海岸林間。

組合母圖的右下格留白並丟棄；單幅的右側 25% 預留白色裁切區。原尺寸母圖保留生成來源與未採用區域，驗收結論僅指**最後放入書中的裁切圖沒有可見浮水印**，不宣稱移除隱藏的生成來源標記。沒有塗白或修補舊圖。

## 真實生成與退件紀錄

`manifest.json` 保存實際 prompt、送出時間、Gemini 對話 URL、下載身份、來源 SHA-256、實際尺寸、裁切座標、輸出 SHA-256 與 visual review。完整 prompt 另存 `prompts/`；原尺寸母圖在 `source/`；機械裁切候選在各批 `replacements/` 子目錄。

共保留 14 張成功下載的母圖，最終 45 幅來自其中 11 批。未採用的原因如實保留：

- 原開頭批的人物組合錯誤，且在模式切換後需統一呈現，因此整批改用 Pro 重畫。
- 春播與立柱場景曾橫跨底部兩格，侵入預留的右下空格；整批退件，改成明確指定白色區域座標與單格構圖。
- 作物及故事柱曾被畫成白底物件圖；這兩幅改為具有完整環境的單幅新圖。
- 送出後回到空白頁、未取得 URL／圖片的請求，保存在各批 attempts。確認請求結束後重新載入並切換到當下可見的 Pro，才恢復取得可下載圖片；沒有將原因臆測為額度、登入或內容限制。

母圖不一定遵守平均分格。開頭的寬封面與窄人物圖依實際分隔線裁切；其他母圖外框／格線也按實際邊界去除，部分使用 2px 內縮，避免裁掉腳、鳥喙或柱頂。窄人物圖保留其自然比例與原生解析度，沒有以拉伸或 CSS object-fit 掩蓋留邊。

## 驗收

`review/` 保存每批實際 final crop contact sheet 與放大的右下角，逐幅檢查四邊、主要人物、動物與作物特徵、物件辨識部位、裁切和浮水印。退件與 superseded 圖不列入有效成品。

`review/final-artwork-verification.json` 記錄 45 張新 hash、14 張來源 hash、11 個實際採用批次，以及從 raw source 按保存座標重建 45 個輸出、逐一取得相同 PNG hash 的結果。

Chrome 以共用 builder 的預覽檢查：閱讀頁 45 張圖片全部載入、無斷裂章節錨點或水平溢出；總覽有 45 個卡片。頂部尚未載入的 lazy gallery 圖片數如實保存，沒有冒稱總覽全部已載入。閱讀頁已覆蓋全書載入檢查。截圖及實測資料在 `review/browser-verification.json`、`book-top.png`、`book-chapter-4.png`、`gallery-top.png`。

圖說僅有三處對齊新構圖：烏娜與藍採收玉米、希爾基在淺水中與父親推舟、家人合力划槳前往漁場；未重寫正文故事。

## 套用、歷史與提交

- `process.py` 只裁切本次新母圖；`inspect_gutters.py` 輸出白色分隔線範圍供人工決定；`review.py` 產生驗收檢視圖。
- `mark_review.py` 僅在實際看過指定成品後記錄 pass。
- `apply.py` 先驗證全部 45 個有效輸出與目標原 hash，再替換所有圖檔並更新書籍 manifest；中斷可接續。既有各書的舊 process/finalize 腳本屬歷史生成紀錄，不要重跑覆蓋本次圖稿。
- `complete.py` 核對完整讀本、Chrome proof、所有舊 hash 已替換、原教材圖的歷史／objects、games 分支與 tracked HTML，更新 registry。完成仍需由包含本次產物的新 scoped commit 證明，使用既有 U2 book/run trailers。

最後檢查發現本機 `origin/master` 與 symbolic `origin/HEAD` 又指向先前未推送重寫結果的舊歷史，45 張原圖 objects 重新出現。只讀規劃證明：遠端快取相對本機分支的額外 blobs 正好就是這 45 張原圖，其他 tree 內容與前次清除後的 base 相同；另有 12 個無關 unreachable blobs 需保護。

`remote-cache-cleanup-plan.json`、`cleanup_remote_cache.py` 與 `remote-cache-cleanup.json` 記錄這次僅限本機的快取／物件清理。清理前保存 12 個無關 blobs，刪除已核對的本機追蹤快取、expire reflogs／GC，恢復無關 blobs，再確認本機分支、重畫工作與原圖移除結果。現有本機 branches 已清除原圖，不需再次 filter-branch 改寫它們；沒有改動遠端。

未追蹤的 `images/original/`、`.pdf-pilot/`、`docx_export/` 與 games 均不在本次修改範圍。HTML 只產生於忽略的 `dist/`；GitHub Actions 的建置及 Cloudflare 部署流程保持原狀，本次未執行 push／force-push。
