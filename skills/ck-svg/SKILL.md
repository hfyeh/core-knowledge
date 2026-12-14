---
name: ck-svg
description: Use when a Core Knowledge book needs a new or revised SVG diagram, static or animated — called from ck-redraw-sci for a Science unit, when a book's Markdown contains a `<!-- svg: … -->`, `<!-- svg-anim: … -->` or `<!-- svg-fix: … -->` annotation, or when the user asks to draw or change an explanatory diagram or animated mechanism.
---

# ck-svg：畫（或改）讀本裡的 SVG 圖解與 SVG 動圖

SVG 由 Gemini 透過 BrowserOS neo 畫；本 skill 負責寫請求、委派、驗收、修正和放進書裡。不從頭手寫整張 SVG。一次呼叫處理一本書裡的一張或多張圖，每張都要走完驗收才算完成。不 commit，除非使用者要求。

## 一、輸入從哪裡來

| 來源 | 怎麼認 | 做什麼 |
|---|---|---|
| ck-redraw-sci 呼叫 | 素材規劃表列出的 SVG（檔名、課文行號、要畫什麼、靜態或動態） | 照表逐一做 |
| 新圖解註記 | `<!-- svg: 要畫什麼 -->` | 畫靜態 SVG，註記換成圖片與圖說 |
| 新動圖註記 | `<!-- svg-anim: 要動什麼 -->` | 畫 SVG 動圖，註記換成圖片與圖說 |
| 修改註記 | `<!-- svg-fix: 要改什麼 -->`（緊接在某張 `.svg` 圖後面，靜態圖和動圖都用這個） | 修改那張圖，完成後刪掉註記；要把靜態圖改成動圖也寫在這裡 |
| 使用者直接要求 | 對話中點名某張圖 | 修改那張圖 |

列出一本書的全部註記：`grep -nE '<!-- svg(-anim|-fix)?:' <book>.md`。

## 二、靜態還是動態

- **靜態**：構造、分類、比較、數據曲線，一眼看完的東西。
- **動態**：過程本身就是重點，靜止畫面說不清楚的東西，例如齒輪怎麼互相帶動、能量沿著鏈條傳下去、波怎麼前進、擺怎麼來回。需要學生動手改變條件的，交給 ck-lab，不做成動圖。

## 三、工作區

`.science-pilot/<unit-slug>/`（已被 git 忽略）：`svg/<name>.svg` 是目前版本，`svg/<name>.rN.svg` 是每次修改前的備份（r0 是 Gemini 第一版），`manifest.json` 記每張圖的 Gemini 對話網址、模型、修改輪數。

## 四、寫請求

用跟同事說話的方式寫：**先說要什麼、給誰看、為什麼**，再寫細節。請求包含：

1. 要畫什麼、給幾年級。
2. 課文原句（一兩句），和學生看完要懂的那一件事。
3. 必須正確的科學細節（方向、比例、因果順序、構造），寫成具體的句子。
4. 畫風（依年級，見下）與文字規則：繁體中文，英文只放括號裡 `中文（English）`，地圖要有地名標籤。
5. 動圖另加第五節的技術要求。
6. 結尾：「請給我一個完整的 ```svg code block，不省略任何一行。」

畫風依年級：GK–G2 貼紙風；G3–G6 手繪教科書風（米色紙底 `#fbf5e8`、柔和線條、不放純裝飾）；G7–G8 教科書風。能量形式配色（與 ck-lab 一致）：運動 `#2f7fc1`、聲音 `#8a5cc2`、光 `#e3a600`、熱 `#e0603a`、電 `#1f9e6e`、儲存 `#c2407a`。

## 五、動圖的技術要求（寫進請求）

- 只用 SVG 內的 CSS `@keyframes`（必要時 SMIL `<animate>`、`<animateTransform>`），不用 `<script>`。圖片以 `<img>` 嵌入讀本，script 不會執行。
- 無限循環，一個循環 4–12 秒，動作慢到四年級學生看得清楚。
- **不動的時候也要是一張完整的說明圖**：把所有動畫拿掉時，畫面停在最能說明重點的那一格。印成 PDF／EPUB 時就用這一格。
- 不加 `prefers-reduced-motion` 規則：系統設定減少動態（例如 GNOME 關掉動畫）時，動圖也要照動。Gemini 自己加的話請它拿掉。

## 六、送 Gemini

照 [Gemini 委派](references/gemini-extraction.md)：BrowserOS neo、新對話、「對話」模式、一次只做一張。模型用 `4 Hydrogen`、思考程度「高」。SVG 從預覽卡片的「下載 SVG」或「複製 SVG」取得。送出後確認網址變成 `/app/<id>`，記進 `manifest.json`。

## 七、驗收

1. `python3 skills/ck-svg/scripts/svgcheck.py svg/<name>.svg`：XML 合法、有 `viewBox`；沒有 `<script>`、`on*` 事件屬性、`<foreignObject>`、外部連結；動圖要有動畫，而且不能有 `prefers-reduced-motion` 規則。
2. **物理正確性**：照 [物理審核](references/physics-review.md) 逐項審，動圖用 `--shots <dir> --at 0,1,2,3,5` 依時間截圖並讀 `@keyframes` 數值。不正確就回同一個 Gemini 對話修，修完重新整份審核。
3. 目視：中文不重疊、不被切掉；320 px 寬仍看得清楚；動圖的靜止格（`_still.png`）本身就看得懂。
4. 小而明確的修正（一個標籤位置、一個顏色）可手改，在 `REVIEW.md` 記「手改」。

## 八、放進書裡

1. 複製到 `<Subject>/<Grade>/images/<Unit_Slug>/<name>.svg`（檔名用英文小寫加連字號）。
2. 在註記或 `<!-- figure -->` 的位置寫：
   ```markdown
   ![替代文字](images/<Unit_Slug>/<name>.svg)

   *圖 X.Y：圖說*
   ```
   圖號照該章順序重新編號，不用「2.6b」。
3. 刪掉處理完的註記。書本狀態由 ck-redraw-sci（或呼叫者）決定，本 skill 不改 `books.json`。
4. 在 `REVIEW.md` 寫這一輪的改動與驗收結果。
5. 在同一個圖片目錄的 `sources.json`（隨書提交）加或更新這張圖：
   ```json
   "<name>.svg": {"type": "svg", "chat": "https://gemini.google.com/app/<id>", "model": "Hydrogen 高", "rounds": 1, "local_patch": null}
   ```
   `local_patch` 用一句話寫 Gemini 之後在本機做的修改（例如「拿掉凍結線的 filter」），沒有就 `null`。修正盡量請 Gemini 做，讓對話裡的版本就是定稿。

**修改既有的圖**：先讀 `sources.json` 的 `chat`，回那個對話改；拿到新版後重做 `local_patch` 寫的修改。網址失效（對話被刪）或對話太長變慢時，開新對話，貼上目前的 SVG 原文和修改要求重做，再更新 `chat`、`rounds`。

## 常見錯誤

| 錯誤 | 改正 |
|---|---|
| 一次貼一整份長規格 | 短請求說清楚意圖，看圖再修 |
| 動圖拿掉動畫後只剩零件散落 | 靜止狀態要是完整說明圖 |
| 用 `<script>` 做動畫 | 改 CSS `@keyframes` 或 SMIL |
| 機構畫得好看但物理不對（齒輪同向轉、能量變多） | 照物理審核逐項看，回同一個對話修 |
| 該讓學生動手的做成動圖 | 交給 ck-lab |
