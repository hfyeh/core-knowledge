---
name: ck-lab
description: Use when a Core Knowledge book needs a new or revised interactive <ck-lab> lab — called from ck-redraw-sci for a Science unit, when a book's Markdown contains a `<!-- lab: … -->` or `<!-- lab-fix: … -->` annotation, or when the user asks to change an existing lab's behaviour, text, buttons or visuals.
---

# ck-lab：做一個（或改一個）嵌在讀本裡的互動實驗

一個 lab ＝ 一個雙模式單檔 HTML（開發時可直接開），建置後變成讀本嵌入的 `<ck-lab>` ES module 加 WebP 預覽圖。程式由 Gemini 透過 BrowserOS neo 產生；本 skill 負責寫 brief、委派、驗收、修正、建置和放進書裡。

一次呼叫處理一本書裡的一個或多個 lab；每個 lab 都要走完驗收才算完成。不 commit，除非使用者要求。

## 一、輸入從哪裡來

| 來源 | 怎麼認 | 做什麼 |
|---|---|---|
| ck-redraw-sci 呼叫 | ck-redraw-sci 的素材規劃表列出 lab（代號、對應課文行號、結論） | 照表逐一做 |
| 書裡的新 lab 註記 | `grep -n '<!-- lab:' <book>.md` | 在註記位置做一個新 lab，完成後把註記換成 `<ck-lab …>` 標籤 |
| 書裡的修改註記 | `grep -n '<!-- lab-fix:' <book>.md`（緊接在某個 `<ck-lab>` 後面） | 修改那個 lab，完成後刪掉註記 |
| 使用者直接要求 | 對話中點名某個 lab | 修改那個 lab |

註記格式（使用者可在管理頁的內文編輯器或直接在 Markdown 裡寫）：

```markdown
<!-- lab: 讓學生把球從不同高度放下，看彈起高度和聲音的差別。代號可省略：id=A12_drop -->

<ck-lab src="images/U1_X/labs/A7_shape.js" poster="images/U1_X/labs/A7_shape_preview.webp" title="動手做：碰撞改變形狀"></ck-lab>
<!-- lab-fix: 隕石坑那一步不要普通隕石；水氣球的答案要回答題目 -->
```

## 二、工作區

`.science-pilot/<unit-slug>/`（已被 git 忽略）：

| 路徑 | 內容 |
|---|---|
| `briefs/<id>.md` | 這個 lab 的 brief（給 Gemini） |
| `src/<id>.html` | 目前版本的雙模式 HTML |
| `source/<id>.rN.html` | 每次修改前的備份（r0 是 Gemini 第一版） |
| `labs/<id>.js`、`labs/<id>_preview.webp` | 建置產物 |
| `manifest.json` | 每個 lab 的 Gemini 對話網址、模型、修改輪數 |
| `REVIEW.md` | 每一輪改了什麼、誰改的（Gemini／手改）、驗收結果 |

- **找工作區**：修改既有 lab 時，用 `grep -l '"<id>"' .science-pilot/*/manifest.json` 找到它的工作區；新單元用 `g<年級>u<單元>`，例如 `g4u1-v4`。
- **代號**：`A<n>_<英文短名>`，n 接著工作區裡最大的號碼，短名由你依內容取，同一單元內不重複。
- **書本圖片目錄**：`<Subject>/<Grade>/images/<Unit_Slug>/`，從書中既有的 `images/…` 路徑讀出。
- **共用規格**：`briefs/_common_lab.md` 每個工作區一份，第一次從 [共用規格](references/lab-common.md) 填好 〔…〕 後存下，之後的 lab 沿用。
- **`sources.json`**：書本圖片目錄裡隨書提交的小檔，每個 lab 一筆 `"labs/<id>.js": {"type": "lab", "chat": "<Gemini 對話網址>", "model": "…", "rounds": N, "local_patch": "<Gemini 之後的手改，一句話；沒有就 null>"}`。lab 的原始 HTML 不進版控。修改既有 lab 時先讀這裡的 `chat`，回原對話改，拿到新版後重做 `local_patch`；網址失效或對話太長變慢，就開新對話貼上 `src/<id>.html`（沒有的話用 `labs/<id>.js` 還原）和修改要求重做，再更新 `chat`、`rounds`。修正盡量請 Gemini 做，少手改。
- **備份編號**：`source/<id>.rN.html` 的 N 取下一個沒用過的號碼，同時把 `manifest.json` 該 lab 的 `rounds` 加 1。

## 三、流程

1. **讀課文**：讀對應段落，抄下要引用的課文原句、學生要得到的結論、課文用的詞。
2. **寫 brief** `briefs/<id>.md`，照 [brief 範例](references/brief-example.md) 的段落：
   - 課文原句、學生要得到的結論、場景、步驟（每步：先猜 → 動手 → 看結果）、物理（真實數值）、鍵盤、`state()` 欄位、驗收。
   - 年級用語照 ck-redraw-sci「適齡難度校準」。一步一個主要動作，控制項 ≤ 3–4 個。
3. **送 Gemini**：照 [Gemini 委派](../ck-svg/references/gemini-extraction.md)。新對話依序貼：
   - 開頭一句「請依照下面的規格，製作 `<id>.html`……只輸出一個 ```html fenced code block」。
   - `briefs/<id>.md`。
   - 工作區的 `briefs/_common_lab.md`。
   
   一次只跑一個生成。把對話網址記進 `manifest.json`，建置放進書時也寫進書本圖片目錄的 `sources.json`（見下）。
4. **存檔**：存成 `src/<id>.html`，同時複製一份 `source/<id>.r0.html`。檢查三個標記（`data-lab-css`、`data-lab-html`、`data-lab-js`）都在、以 `</html>` 結束、有 `window.__labs`。
5. **驗收**（見第五節）。如果 Gemini 的輸出被截斷（沒有 `</html>`），在同一對話要求精簡重寫（約 60 KB 以內）；連續兩次截斷，就刪減 brief 裡的視覺細節後再送。物理照 [物理審核](../ck-svg/references/physics-review.md) 逐項審；不合格的照 [Gemini 委派 §4](../ck-svg/references/gemini-extraction.md) 回同一個 Gemini 對話修正，修完重新整份驗收。小而明確的修正可以手改，在 `REVIEW.md` 記「手改」。每次修改前先備份 `source/<id>.rN.html`。
6. **建置並放進書裡**：
   ```sh
   uv run -q --with playwright --with pillow python skills/ck-lab/scripts/build_lab.py \
     .science-pilot/<unit>/src/<id>.html --out-dir .science-pilot/<unit>/labs \
     --book-dir "<Subject>/<Grade>/images/<Unit_Slug>/labs"
   ```
   在書的 Markdown 對應位置（新 lab 放在註記所在處，通常是相關課文段落之後）放（新 lab 取代 `<!-- lab: -->` 註記；修改則刪掉 `<!-- lab-fix: -->`）：
   ```html
   <ck-lab src="images/<Unit_Slug>/labs/<id>.js" poster="images/<Unit_Slug>/labs/<id>_preview.webp" title="動手做：……"></ck-lab>
   ```
   需要 Matter.js 的加 `deps="matter"`。
7. **書本頁檢查**：使用者的管理頁占用 8788 埠，agent 不要自己用 `npm run admin` 開在 8788，否則使用者會開不起來。agent 自己開一個在別的埠，用完就關：
   ```sh
   uv run --no-project --with-requirements site/requirements.txt python3 scripts/admin_server.py --port 8790 &
   CK_ADMIN=http://127.0.0.1:8790 uv run -q --with playwright python skills/ck-lab/scripts/mountcheck.py "<book>.md"
   pkill -f "admin_server.py --port 8790"
   ```
   如果 8788 已經是使用者開著的，也可以直接對 8788 檢查。檢查指令：
   ```sh
   uv run -q --with playwright python skills/ck-lab/scripts/mountcheck.py "<book>.md"
   ```
   必須是 OK。
8. **紀錄**：在 `REVIEW.md` 寫這一輪的改動與驗收結果。書本狀態由 ck-redraw-sci（或呼叫者）決定，本 skill 不改 `books.json`。

## 四、和規則衝突的修改要求

註記或使用者的要求違反本 skill 的規則時（例如「把某個 lab 的按鈕改成橘色」），不要直接照做，也不要默默忽略：

1. 告訴使用者哪一條規則擋住了。
2. 提出可行的替代做法，例如：
   - 改 `site/lab-core.css`，所有 lab 一起變。
   - 只用排版讓按鈕更明顯。
3. 等使用者選擇後再做。

`site/lab-core.css` 是書本頁在執行時才載入的，所以改了它，已建置的 lab 不用重新建置就會套用。但預覽圖（poster）還是舊的畫面，要重新跑 `build_lab.py` 才會更新。

## 五、按鈕

所有按鈕只用 `site/lab-core.css` 的共用 class（`ck-ui-tab`、`ck-ui-choice`、`ck-ui-op`、`ck-ui-sec`、`ck-ui-prev`、`ck-ui-next`、`ck-ui-icon`），顏色和網站一致。lab 自己的 CSS 只能給按鈕排版。規則和位置見 [按鈕規格](references/ui-buttons.md)。要改按鈕外觀就改 `site/lab-core.css`，所有 lab 一起變。

## 六、驗收清單

- **開 dev 頁**：從 repo 根目錄用 http 開（`python3 -m http.server 18920 --bind 127.0.0.1`），網址是 `http://127.0.0.1:18920/.science-pilot/<unit>/src/<id>.html`。不能直接開檔案，因為頁面要載入 `site/lab-dev-harness.js` 和 `site/lab-core.css`。
- **用什麼瀏覽器**：驗收用 Playwright headless 腳本（`uv run -q --with playwright --with pillow python skills/ck-lab/scripts/<script>.py …`，Chrome 路徑可用環境變數 `CHROME` 指定）。BrowserOS neo 只用來操作 Gemini。
- **截圖放哪**：放在 session 的 scratchpad 或工作區的 `shots/`。

| 檢查 | 怎麼做 |
|---|---|
| 沒有 JS 錯誤、不出現水平捲軸 | `scripts/labshot.py URL out.png [--w 375]` 會印出 errors 和 scrollWidth |
| 按鈕一致、「下一步 →」在右下角 | `scripts/btnaudit.py <src.html>…`，820 與 375 寬各跑一次，再加 `--guess` 跑一次，都要 OK |
| 每一步都做得出結果 | 用真的點按鈕或拖拉（不要只呼叫 `__labs.run()`）走完每一步；`scripts/labframes.py` 依時間截圖 |
| 先猜之前不能操作 | 作答前：控制卡沒有「示範」等操作按鈕，拖場景沒有反應 |
| 文字 | 提示提到的按鈕畫面上都有；結果那句回答了題目；用詞符合年級 |
| 能量長條 | 傳出去時降到剩下的量並留下淡色最高記號；長條在擁有能量的東西旁邊；離開畫面後不再有聲音 |
| 標記 | 結果標籤、擬聲字在 820 和 375 寬都不重疊 |
| 物理 | 照 [物理審核](../ck-svg/references/physics-review.md) 逐項審：用 `window.__labs[id].state()` 對照自己算出的公式數值，並試極端情況；不對就回同一個 Gemini 對話修 |
| 截圖目視 | 820 與 375 寬、作答前後、結果出現時，每張都要親眼看過 |

## 常見錯誤

- 用 `document.querySelector`：在書裡 lab 跑在 Shadow DOM，一律用 `root.querySelector`。
- 自己呼叫 `requestAnimationFrame`／`setInterval`：只能用 `ctx.onTick`。
- 自己寫按鈕顏色，或用橘紅、灰底按鈕：刪掉，改掛 `ck-ui-*`。
- 加 `prefers-reduced-motion` 讓動畫整個停掉：只能關掉震動、閃光和多數粒子，物理動畫照跑。
- Gemini 輸出被截斷（沒有 `</html>`）：在同一個對話要求精簡重寫，不要自己補後半段。
