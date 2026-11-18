# 原創插畫、圖文與驗收

## 文字先於圖名

先讀全書，按章節建立圖片位置清單與 teaching brief。不要根據 alt 或檔名直接生圖：PDF 擷取常使鄰近圖片、連結及顯示文字錯位。正文敘述、章節主題與問題共同決定每張要教什麼；必要時重排圖片位置、更正 alt／圖說。原圖只讀路徑、Git object IDs 等 metadata，不查看原像素、不把原圖上傳給 Gemini 當參考（本書新畫的角色參考圖例外，見 [characters.md](characters.md)）。

`workflow.py inventory` 使用 CommonMark parser 加 HTML parser，涵蓋內嵌／參照圖片、HTML `<img>` 及帶 query／fragment 的普通圖片連結；它不會替人理解 `srcset`、CSS 背景、無副檔名 URL、未使用 reference definitions 或所有非標準語法。仍須檢查原始 Markdown，將遺漏引用補入清單或移除真正未用的舊引用。遇到 data URI，避免將原影像 payload 另存至版本控制。

## 圖稿

- 沿用 GK U1 的固定風格描述，保留跨書一致性：`Warm contemporary children's atlas illustration, crisp shapes with subtle gouache texture, natural colors, clear silhouettes and age-appropriate scientific details.` 題材與人物細節可以改，核心風格不改成寫實敘事繪本、厚重水粉或深褐紙張質感。使用者另指定風格時依新指示調整。
- 提示詞交代主體、環境、辨識特徵、構圖與必要標示；不要求模仿原圖、特定攝影作品或藝術家。
- **只寫要畫什麼，不寫不要畫什麼的具體物件或字。** 寫出的禁止對象反而會被畫進去：古羅馬寫「no minarets」時，三次都出現宣禮塔；改寫成「古典羅馬式建築：白色列柱神廟、凱旋門、紅瓦屋頂」才正確。錯字也一樣，只描述正確字形的部件（例如「樁：左木右舂」），不寫出錯字。少數通用護欄（`No blood, no injuries` 這類）可以保留。
- 結尾寫 `No panel titles, captions or panel numbers anywhere; write text only where a panel explicitly lists labels, spelled exactly as given.`；只寫「Spell every label exactly as given」時，Gemini 曾在每格加上英文標題。
- 成品預設為滿版：每個有用格的自然場景延伸到四邊，沒有白邊、有色邊條、紙張邊、暈染留白或相框；物件圖也使用延伸到四邊的地面／環境。浮水印留白只放在會被丟棄的格或單幅右側區，不混入成品。依實際分隔線裁掉母圖格線／邊條，逐張檢查四邊與主體完整；不能假設 Gemini 遵守平均分格，也不能用 object-fit 裁掉重要內容來掩蓋圖檔的留邊。
- 組合母圖的**最右下格固定是可丟棄的填充格，不安排素材**：3×2 最多5張、2×2最多3張。提示詞寫 `ONE landscape 3:2 image as a strict grid of SIX equal-sized panels: 3 columns by 2 rows, the bottom row also has exactly 3 panels of the same width as the top row`，右下格寫 `BOTTOM RIGHT: a simple filler panel with no people: just a calm plain blue sky with one small white cloud.`（2×2 同理）。要求「全白留白格」時，Gemini 約半數會把下排合併成兩個寬格、浮水印落進成品格；改成填充畫面後照格子畫。分格時永不採用填充格。少量尾批的多餘格同樣畫填充畫面。正文與測驗使用相同的新動物圖可減少辨識落差。
- 單幅圖在**右側預留整段空白裁切區**，預設25%寬度，所有主體完整位於左側75%。依目標成品比例推算整張母圖比例，例如3:2成品可生成2:1母圖。先檢視實際邊界再裁切，不能切掉主體。
- 不靠 `No watermark` 一句話當作驗收。新母圖保留生成來源，裁切出的每張成品都檢查全圖及放大的右下角，確認沒有可見浮水印。使用者要求重製時，重新在 Gemini 生成，Pillow只做機械裁切，不以塗白或修補舊圖代替重製。
- **成品格式是 WebP。** 分格與裁切階段可用 PNG 工作；全書驗收後以 `scripts/webp.py --manifest <manifest>` 一次轉檔（品質 90、尺寸不變），由它更新 Markdown、manifest 的 URL 與 SHA-256 並刪除 PNG。不手動改副檔名，也不把 PNG 成品提交進 Git。
- 原尺寸母圖、下載檔與裁切草稿**只留在本機、不入 Git**，避免 repo 體積失控。新書直接存到 `raw/redraw-artifacts/docs/redraw/books/<book-id>/source/`（草稿用同層的 `drafts/`），manifest 的 `batches[].source` 記錄這個實際路徑；整個 `raw/` 已被忽略。2026-11-11 以前的書，manifest 記的是 `docs/redraw/…/source/…`，檔案已原樣搬到 `raw/redraw-artifacts/` 加上該路徑。`docs/redraw/` 內只提交 manifest、提示詞、驗收紀錄與截圖；`.gitignore` 仍排除該處的 `source/` 圖檔與 `drafts/` 作為防呆。換機器續做時母圖可能不存在，需要時依 manifest 的對話 URL 重新下載。
- 保存原尺寸母圖；核對實際尺寸與分格線，不能只照 prompt 假設已生成正確格數／比例。可用 Pillow 做機械分格、縮圖與檢視頁；繪圖及內容修正由 Gemini web app 完成。
- 最後素材存進 repo、放在與舊素材分開的本書專用資料夾，例如 `<old-book-folder>_redrawn`。避免圖片 URL 留在 Gemini、下載目錄、暫存資料夾或個人檔案位置。
- 視覺驗收逐項檢查主體、動物特徵／肢體、地景、文化表現、文字拼寫、方向與裁切；有角色設定的人物另做人物比對（見 [characters.md](characters.md)）。生成圖好看不等於教學正確。不能為了趕進度，把缺圖、錯字、錯向箭頭或錯誤邊界標記為 pass。
- 地圖是高風險內容：行政邊界不可靠時，可在保留原教學目的的前提下改用位置／數量示意，並同步修改圖說與相鄰敘述，不把錯誤線條稱為精確邊界。
- **是否要文字，由 agent 依每張圖的教學目的自行決定，不預設無字、也不在提示詞強調「不要文字」。** 地圖、圖表、示意圖等靠標註才看得懂的圖應有文字（海洋、河流、山脈、關鍵地點；少量、大字、拼寫正確）；純場景插圖則視需要。背景小物上的偽文字可接受，只有文字本身是教學重點或顯眼招牌／標註錯誤時才重繪。逐一檢查標註拼寫與位置，拼錯者重繪或裁掉。
- **圖中凡出現英文，一律寫成「中文（English）」：中文在前，英文放括號內**，例如「大西洋（Atlantic Ocean）」、「電子郵件（Email）」。不要單獨出現純英文標註。提示詞要明列每個標註的完整字串（中英對照），並要求繁體中文字形正確；驗收時逐一檢查中文字、括號與英文拼寫，錯字者重繪或裁掉。專有名詞若無通行中文譯名，仍須給中文音譯或說明，再以括號附英文。
- 窄幅校正與圖像直接相關的知識錯誤時，查一手來源，記錄來源與修改理由；不要順便重寫整本書。其餘尚未查核的內容不宣稱已全面查核。

## 替換與檢視檔

保留原作者／文字來源。全部新圖驗收後，依位置清單替換原 Markdown，處理 alt、圖說及重排造成的問題。Reference／HTML 圖片需保留正確語法；同一舊 reference 在不同脈絡需要不同新圖時，拆成清楚的個別引用。

每本交付修改後的 Markdown、WebP 新圖與 manifest（含提示詞、對話 URL 與驗收數字）；母圖、下載檔與截圖留在已忽略的 `raw/redraw-artifacts/`。HTML 是可重建的輸出，不提交 repo。

## 自動建置 HTML

使用 repo 的共用程式，不能另寫本書專用 HTML 或手動改產物：

```sh
python3 scripts/build_site.py --preview-manifest '<manifest>'
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

從 repo 根目錄執行，打開 localhost 首頁；程式產生全書、插圖總覽及固定 CSS，並自動檢查檔案、連結和錨點。`--preview-manifest` 讓尚未標 complete 的新書先做本機驗收，要求所有新圖及視覺 pass 已就緒，不修改進度。圖片與內文的判讀在這個來源準備階段完成；HTML 轉換本身完全由 script 執行。

正式 `python3 scripts/build_site.py` 自動包含 `docs/books.json` 為「已發布」且 manifest 完成的書籍。GitHub Actions 在 push／PR 執行測試與正式建置，預設分支上才部署 Cloudflare Workers。HTML 僅存在忽略的 `dist/`、CI artifact 及部署端，不加入 commit、不需要人逐本介入套版。詳細設定見 repo 的 [docs/static-site.md](../../../docs/static-site.md)。

## 完成驗收

1. `workflow.py verify --manifest <path>`：每個位置都有新本機檔案、SHA-256、解碼成功及視覺 pass；實際引用的多重集合與 manifest 相同。
2. 另檢查原始碼中的舊引用、未使用 definitions 與 HTML variants，確認沒有被 renderer 忽略的原圖 URL。不能留原圖 payload。
3. 使用 BrowserOS neo 開啟閱讀預覽及總覽。以綁定 `127.0.0.1` 的暫時 HTTP server 提供忽略的 `dist/`；驗收後停止 server。
4. 讀實際 DOM 的內容圖片，例如 `main img`；extension 注入的圖片不算書中圖片。核對 `complete`、`naturalWidth`、章節錨點、表格與圖片裁切，把 viewport 截圖存到 `raw/redraw-artifacts/` 下（不入 Git）。總覽 lazy-loaded 圖片無須假稱全部已載入；檔案驗證與閱讀頁應涵蓋全書。
5. 記錄 browser verification，接著 `prepare-complete`；若只做到一部分，manifest 保留未完成，不進入 prepare-complete。

依賴：Python 3、`markdown-it-py`（清單解析）、`Markdown`（HTML 輸出）、`Pillow`（新圖處理）。先檢查本機已安裝套件，缺少時只安裝必要套件，不改用其他繪圖服務。
