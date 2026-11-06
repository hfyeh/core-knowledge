# GK U2《美洲原住民》圖片重繪

書籍：`History & Geography/Kindergarten/GKS_U2_Native_Americans_SR_Web.md`。

本 run：`36c40a00-7b72-4480-a840-81d431623eb1`。45 個圖片位置，45 張不同新圖；依全書脈絡設計，未查看、上傳或臨摹原圖片。使用使用者 Chrome 的 ChatGPT extension 操作 Gemini web app；沒有使用繪圖 API 或自行程式繪圖。

## 產物與重建

- `manifest.json`：每個位置的脈絡、構圖、來源、新舊路徑、hash、實際生成對話、下載 metadata、視覺檢查及 browser QA。
- `prompts/`：實際使用的提示詞；第一組的兩次未成功嘗試保留在 manifest 的 attempts。
- `source/`：10 張原尺寸新母圖及純文字 before 快照。第一組返村人物與第六組魚種圖各有一格未採用，最後由 fix-sheet 補畫；不包含任何原書圖檔。
- `process.py`：只分割本 run 的新母圖與更新素材校驗值。`finalize.py` 只在所有新圖驗收通過後替換本書引用及相關圖說。
- `review/`：Chrome 閱讀頁與總覽截圖及 DOM 檢查紀錄。
- `purge-plan.json`／`history-cleanup.json`：精確原圖路徑、blob IDs 與本機清除稽核。

共用 HTML 建置：從 repo 根目錄執行 `python3 scripts/build_site.py`。輸出在忽略的 dist，不提交 HTML。正式發布後路徑為 `/books/gks-u2-native-americans-sr-web-6399ee/`，總覽在其 `gallery/`。

## 圖文校正與界線

- 加入虛構歷史人物及三地生活的閱讀說明；封面是景觀拼接，不是同一真實村落。長屋、石造聚落與遺址為簡化示意。
- 整理柴火、爐火、看守作物等圖說與新構圖對齊；返村圖用包裹呈現收穫，不畫血腥獵物。
- 春風木笛改為故事聯想圖，不偽造岩畫或把多種吹笛者文化意義一概說成共同的雨神信仰。參考 [BLM Kokopelli’s Trail](https://www.blm.gov/visit/kokopellis-trail)。
- Potlatch 以贈禮、見證重要事情介紹，不只稱為冬節，依 [U’mista Cultural Centre](https://www.umista.ca/pages/collection-history)。
- 木雕柱、渡鴉船首與月亮主題木面具為原創教學示意，不聲稱真實家族圖紋或特定民族神聖物件的複製。
- 三姊妹作物的辨識依 [NPS Ancestral Pueblo Farming](https://www.nps.gov/band/learn/historyculture/ancestral-pueblo-farming.htm)。未進行全書全面事實查核；其餘歷史細節仍應視為讀本原有內容。

## 驗收

45／45 新圖解碼與 SHA-256 核對通過；所有新引用與 manifest 相符，無原圖引用。Chrome 閱讀頁 images=45、unloaded=0、brokenAnchors=[]、無水平溢出；總覽 cards=45。總覽採 lazy loading，頂端檢視時27張未載入屬正常行為，未把它宣稱為全頁已載入；逐檔解碼及完整閱讀頁涵蓋全部素材。

完成狀態以 registry、清除 audit 與 `Redraw-Book`／`Redraw-Run` commit trailers 及相符的 commit tree 為準。Commit hash 會隨後續 history rewrite 改變。

GitHub 部署需先更新遠端分支；本 skill 的本機 filter-branch／commit 授權本身不包含 force-push。清除規劃保留原遠端 SHA 作為未來 force-with-lease 的比較依據。
