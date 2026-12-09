# Gemini Web App 委派與擷取技術筆記（BrowserOS neo）

## 1. 模式與對話初始化
1. 開啟新分頁至 `https://gemini.google.com/app`（保留使用者的既有分頁，任務結束後關閉自己開啟的分頁群組）。
2. 等待 `開啟模式挑選器` 按鈕出現後，確認為 **「對話」** 模式，並切換至已解鎖的最高推理／程式模型（例如 `4 Neon` → `思考程度` → `高 詳盡`，或 `4 Carbon` 若已解鎖）。
3. **多行提示詞輸入**：點擊 `textbox "請輸入 Gemini 提示詞"` 後，使用 `page.insertText(prompt)` 插入整段文字（不會觸發 Enter 鍵事件造成提早送出），再點擊 `傳送訊息`。

## 2. 等待與擷取完整產出
- 輪詢間隔約 20–30 秒，以 `!document.querySelector('button[aria-label="停止回覆"]')` 判斷是否生成完畢（`run` 單次呼叫上限 30 秒，長等待請使用 `wait` `for="time"`）。
- **情況 A：SVG 回應（Gemini 自動轉為互動預覽卡片）**
  - Gemini 會將 SVG 包在沙盒 `<iframe title="Model Generated UI Container">` 內，上方 `.svg-toolbar` 預設 `opacity: 0; pointer-events: none`，直接用 `page.download()` 點擊「下載 SVG」常會因被 iframe 遮擋而失敗。
  - **可靠擷取法**：在 `evaluate_in_page` 中暫時攔截 `navigator.clipboard.writeText`，點擊 `button[aria-label="複製 SVG"]`，等待約 400ms 取得完整 SVG 字串後還原 `writeText`：
    ```js
    let clipText = null;
    const origWrite = navigator.clipboard.writeText.bind(navigator.clipboard);
    navigator.clipboard.writeText = async (t) => { clipText = t; };
    copyBtn.click();
    await new Promise(r => setTimeout(r, 450));
    navigator.clipboard.writeText = origWrite;
    ```
- **情況 B：HTML 互動實驗室回應（程式碼區塊）**
  - 確認 `停止回覆` 消失且最後一個 `pre code, code-block code` 內同時包含 `<!DOCTYPE html`（或 `<html`）與 `</html>`，再完整讀出儲存（若內容超過 25KB，在 `run` 設定 `maxChars: 500000` 或從工具儲存的暫存檔以 Python 剖析寫入目標檔案）。

## 3. `<ck-lab>` 雙模式契約與常見陷阱修正
1. **雙模式單檔契約**：
   - Gemini 生成的獨立 HTML 須將專屬 CSS、HTML 樣板與 `mount(root, ctx)` 邏輯分別包在 `<style data-lab-css>`、`<template data-lab-html>`、`<script type="module" data-lab-js>`，開發期用 `<script type="module" data-dev-bootstrap>` 載入 `site/lab-dev-harness.js`。
   - 擷取後執行 `python3 skills/ck-science/scripts/extract_lab.py <src.html> --out <out.js> --poster-png <preview.png> --out-webp <preview.webp>` 產出極簡 ES Module。
2. **Matter.js 吃掉頁面滾輪**：`Matter.Mouse.create(canvas)` 後立刻移除三個事件：
   ```js
   mouse.element.removeEventListener('wheel', mouse.mousewheel);
   mouse.element.removeEventListener('mousewheel', mouse.mousewheel);
   mouse.element.removeEventListener('DOMMouseScroll', mouse.mousewheel);
   ```
3. **手機捲動與 GPU 記憶體保護**：
   - 觀察型畫布設 `touch-action: pan-y`，拖曳型畫布設 `touch-action: none` 並保留外圍留白；DPR 上限 `2`；所有事件傳入 `{ signal: ctx.signal }`；`destroy()` 時清除引擎並將 `canvas.width = canvas.height = 0`。
