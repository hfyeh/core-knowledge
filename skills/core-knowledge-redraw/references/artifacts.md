# 原創插畫、圖文與驗收

## 文字先於圖名

先讀全書，按章節建立圖片位置清單與 teaching brief。不要根據 alt 或檔名直接生圖：PDF 擷取常使鄰近圖片、連結及顯示文字錯位。正文敘述、章節主題與問題共同決定每張要教什麼；必要時重排圖片位置、更正 alt／圖說。原圖只讀路徑、Git object IDs 等 metadata，不查看原像素、不上傳參考圖。

`workflow.py inventory` 使用 CommonMark parser 加 HTML parser，涵蓋內嵌／參照圖片、HTML `<img>` 及帶 query／fragment 的普通圖片連結；它不會替人理解 `srcset`、CSS 背景、無副檔名 URL、未使用 reference definitions 或所有非標準語法。仍須檢查原始 Markdown，將遺漏引用補入清單或移除真正未用的舊引用。遇到 data URI，避免將原影像 payload 另存至版本控制；它還需要 Git 文字歷史清除，不能只跑檔案 path filter。

## 圖稿

- 依年齡與內容使用清楚、風格一致的彩色教育插畫。提示詞交代主體、環境、辨識特徵、構圖與必要標示；不要求模仿原圖、特定攝影作品或藝術家。
- 一般場景可請 Gemini 畫固定 2×2 或 3×2 母圖，再分格成個別 PNG；封面、複雜地圖與流程圖適合獨立生成。採哪種排版取決於可讀性，不固定每本必須同一批量。正文與測驗使用相同的新動物圖可減少辨識落差。
- 保存原尺寸母圖；核對實際尺寸與分格線，不能只照 prompt 假設已生成正確格數／比例。可用 Pillow 做機械分格、縮圖與檢視頁；繪圖及內容修正由 Gemini web app 完成。
- 最後素材存進 repo、放在與舊素材分開的本書專用資料夾，例如 `<old-book-folder>_redrawn`。避免圖片 URL 留在 Gemini、下載目錄、暫存資料夾或個人檔案位置。
- 視覺驗收逐項檢查主體、動物特徵／肢體、地景、文化表現、文字拼寫、方向與裁切。生成圖好看不等於教學正確。不能為了趕進度，把缺圖、錯字、錯向箭頭或錯誤邊界標記為 pass。
- 地圖是高風險內容：行政邊界不可靠時，可在保留原教學目的的前提下改用位置／數量示意，並同步修改圖說與相鄰敘述，不把錯誤線條稱為精確邊界。
- 窄幅校正與圖像直接相關的知識錯誤時，查一手來源，記錄來源與修改理由；不要順便重寫整本書。其餘尚未查核的內容不宣稱已全面查核。

## 替換與檢視檔

保留原作者／文字來源。全部新圖驗收後，依位置清單替換原 Markdown，處理 alt、圖說及重排造成的問題。Reference／HTML 圖片需保留正確語法；同一舊 reference 在不同脈絡需要不同新圖時，拆成清楚的個別引用。

每本交付原 Markdown、新素材、manifest、提示詞、生成對話 URL、raw source、整本閱讀預覽與插圖總覽。文字的 before 快照只適合原文沒有 embedded image payload 的情況；不把原圖片另存到新 commit。

HTML 沿用已驗證的方法，**不是 Pandoc**：

```python
import markdown
from markdown.extensions.toc import slugify_unicode

body = markdown.markdown(
    source_text,
    extensions=['tables', 'footnotes', 'toc'],
    extension_configs={'toc': {'slugify': slugify_unicode}},
)
```

附上自訂 CSS 與 UTF-8／viewport metadata，將圖片相對路徑改為相對於 HTML 檔；避免用 `<base>` 讓章節 `#anchor` 跳出目前文件。總覽可直接由 manifest 產生 figure/cards。不要原封複製 pilot 的硬編碼書名、URL 替換或內容校正文句；pilot 的 `finalize.py`／`process.py` 是參考，不是通用處理器。

## 完成驗收

1. `workflow.py verify --manifest <path>`：每個位置都有新本機檔案、SHA-256、解碼成功及視覺 pass；實際引用的多重集合與 manifest 相同。
2. 另檢查原始碼中的舊引用、未使用 definitions 與 HTML variants，確認沒有被 renderer 忽略的原圖 URL。原圖路徑或 blob IDs 可留在 cleanup metadata，不能留原圖 payload。
3. 使用同一 Chrome 外掛開啟閱讀預覽及總覽。必要時以綁定 `127.0.0.1` 的暫時 HTTP server 提供本機檔案；驗收後停止 server。
4. 讀實際 DOM 的內容圖片，例如 `main img`；extension 注入的圖片不算書中圖片。核對 `complete`、`naturalWidth`、章節錨點、表格與圖片裁切，保存 viewport 截圖。總覽 lazy-loaded 圖片無須假稱全部已載入；檔案驗證與閱讀頁應涵蓋全書。
5. 記錄 browser verification。此時才進入 Git 歷史清除；若只做到一部分，manifest 保留未完成，不進入 prepare-complete。

依賴：Python 3、`markdown-it-py`（清單解析）、`Markdown`（HTML 輸出）、`Pillow`（新圖處理）。先檢查本機已安裝套件，缺少時只安裝必要套件，不改用其他繪圖服務。
