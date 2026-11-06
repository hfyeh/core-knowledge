# 《探索我們的世界！》圖片重繪試作

狀態：單本試作完成；85／85 個圖片連結已替換並通過檔案檢查。

範圍為 `History & Geography/Kindergarten/CKHG_GK_U1_Let's_Explore_Our_World_SR.md` 的全部 85 個圖片連結，包括封面及測驗。73 個不同插畫主題；12 個測驗位置重用同一本書內新繪製的對應動物圖，確保辨識一致。

所有構圖均從正文的教學重點重新設計。未查看、上傳或臨摹原圖片；原連結及 alt 文字只作追蹤索引，不作圖像內容的唯一依據。繪圖使用使用者的 Chrome、ChatGPT 擴充功能專用連線與 Gemini web app；不使用圖像生成 API。一般場景每次生成六格母圖，保留原尺寸母圖再拆成獨立插畫；封面與地圖獨立生成。

- `book.html`：含正文與新插畫的整本閱讀預覽。
- `gallery.html`：85 個圖片位置的插畫總覽。
- `manifest.json`：85 個新舊連結、依文意寫成的繪圖需求、完整提示詞、生成對話來源、進度及校驗值。
- `source/`：Gemini 原尺寸母圖與檢視縮圖。母圖保留生成標記。
- `process.py`：只處理新母圖的分格、測驗圖重用與檢視頁；不讀取原書圖片，不進行內容重畫。

## 圖文校對

另記正文的知識問題，避免把擷取、翻譯或既有敘述錯誤當作正確圖像規格：

1. 第五章將「鳳尾綠咬鵑」放在亞馬遜雨林，且測驗答案為南美洲。若指長尾的 Resplendent Quetzal（Pharomachrus mocinno），棲地應是墨西哥南部至巴拿馬的中美洲雲霧林，本書七大洲分類應歸北美洲。新圖依此繪製；已將此段移至第四章，校正正文與測驗答案並附來源。[Florida Museum 鳥類館藏解說](https://www.floridamuseum.ufl.edu/100-years/object/resplendent-quetzal/)
2. 原文將馬蹄瀑布與尼加拉瀑布誤寫成兩個不同的瀑布群。已校正為尼加拉瀑布由馬蹄瀑布、美國瀑布及新娘面紗瀑布組成，並附 [Niagara Falls National Heritage Area 來源](https://www.discoverniagara.org/natural-phenomenon)。另移除駱馬後錯列的「羊駝」別名，將「照片」改稱插圖，並修正 ARRÊT 的文字筆誤。
3. 這不是全書事實查核。其他數字、文化敘述與年代尚未全面重審；圖像品質驗收與文本全面校訂應分開評估。

## 驗收方式

逐張檢查新母圖的主題、分格順序、關鍵動物特徵、文化表現及地圖標示，分格後再次檢查裁切。已替換原 Markdown 的 85 個圖片 URL，確認 85 個 PNG 均可解碼、連結均存在、無遺留原圖片 URL；73 個不同插畫，12 個測驗位置重用對應新動物圖。原始 85 張圖片已依使用者指示，用 `git filter-branch` 從本機 Git 歷史移除；重寫備份 refs 與舊圖物件亦已清除。`source/book-before.md` 只保留文字與舊路徑對照，沒有原圖檔案。清除驗證見 `history-cleanup.json`。

## 試作中的設計取捨

- 美國五十州原生成圖的州界不可靠，因此棄用。完成版改為美國本土相連的 48 州、阿拉斯加與夏威夷的位置及數量示意，明列 48＋1＋1＝50，並同步更改正文與圖說；不把不可靠的生成線條當成行政邊界。
- 地球儀、亞諾馬米家庭與尼羅河各重繪一次：去除易誤讀的極點標示、避免無根據的族群建築與儀式裝飾、移除錯向河流箭頭。
- 部分插圖含正確英文名稱，地圖以英文標示；繁體中文說明保留於 Markdown 圖說。圖像以教學示意為目的，不作精密測繪或特定人物、場所的照片紀錄。
- 共保存 19 張 Gemini 原尺寸母圖（包括一張已棄用的州界圖），生成對話與提示詞見 manifest。未採用的方案及未執行的單圖提示另標為 superseded。
- 本次只做一本的插畫與檢視檔，未建立派工系統、未更改其他讀本或 DOCX。

## HTML 預覽的產生方法

沒有使用 Pandoc。`finalize.py` 使用 Python `markdown` 套件將 Markdown 轉成 HTML，啟用 `tables`、`footnotes`、`toc` 擴充，並使用 `slugify_unicode` 保留中文目錄錨點；再附加自訂 CSS，調整圖片相對路徑，寫入 `book.html`。`process.py` 則讀取 `manifest.json`，直接產生 `gallery.html`。Chrome 驗收時以暫時的 `python3 -m http.server` 提供本機預覽；伺服器已在驗收後停止，交付的是本機 HTML 檔案。
