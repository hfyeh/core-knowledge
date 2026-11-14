# 本機管理頁與 ck-revise

啟動：`npm install`（第一次）後 `npm run admin`，開 http://127.0.0.1:8788/ 。程式：`scripts/admin_server.py`、`site/admin/`；註記工具 `scripts/reviews.py`；agent 端流程見 `skills/ck-revise/SKILL.md`。

## 範圍與已確定的決定

- 管理頁只在本機執行（綁 `127.0.0.1:8788`），不部署、不需要登入。
- 管理頁**不 commit**；你手動提交，或由 agent 處理時連同修正一起提交。
- **文字**：你直接修改內文，不給 agent 指示。
- **圖片**：只寫文字註記；可勾選「整張重畫」，沒勾的只能局部修改，局部修改失敗就停下來回報，不自行重畫。
- 狀態一律透過 `scripts/books.py` 的轉換規則；公開網站仍只收 `published: true`。

## 頁面

1. **書單**：全部 260 份文件，可依學科、年級、類型（讀本／TG）、狀態、是否公開篩選，顯示各狀態數量。
2. **單本書**
   - 閱讀預覽：與公開網站相同的排版，未公開的書也看得到。
   - 狀態列：目前狀態與「只顯示合法轉換」的按鈕（例如待審核 → 可發布、→ 待 agent 修改）；公開／取消公開切換。手動強制改狀態放在「進階」裡。
   - 內文編輯：Markdown 編輯器＋即時預覽，可整本或單章編輯；讀本與 TG 都可編輯。
   - 圖片註記：每張圖下方一個註記框＋「整張重畫」勾選；可在段落之間插入「新增插圖位置」（必然是重畫，需寫下想要的內容）。顯示歷次註記及處理結果（修改前後對照）。
   - 「送出給 agent」：有未處理的圖片註記時才能按，狀態改為「待 agent 修改」。

## 內文存檔規則

- 圖片引用沒變：自動更新重繪紀錄中的正文 SHA-256（重新建立基準），建置不會因改字而失敗。
- 刪掉含圖片的段落：先確認，再把該位置從 manifest 移除；圖檔留在 Git 歷史。
- 這次修改新造成的目錄或站內錨點失效：拒絕存檔並指出位置（文件原本就有的失效錨點不擋）。
- Science 與 TG 沒有 manifest，只做 Markdown 存檔與錨點檢查。
- **完成證據調整**：目前「是否已提交」只認帶 `Redraw-Run` trailer 的 commit，你手動提交的改字會讓 `ck-redraw next` 誤判為 `resume_commit`。改為：trailer commit 證明「這次重繪做過」，之後任何一個樹中含相符 registry 紀錄的 commit 都可以證明「目前內容已提交」。

## 註記格式

新增插圖位置在正文中以 `<!-- new-figure: n2 -->` 標記（編輯器的「插入新插圖位置」按鈕會插入），對應同 id 的註記；刪掉標記，草稿註記也跟著刪除。

`docs/books/reviews/<book-id>.json`：

```json
{
  "book": "History & Geography/Grade 1/....md",
  "rounds": [{
    "submitted_at": "…",
    "notes": [
      {"id": "n1", "slot_id": "image-0007", "text": "右下方的桶子移除", "redraw": false,
       "status": "open | done | failed", "result": {"new_url": "…", "sha256": "…", "batch": "…", "message": "…"}},
      {"id": "n2", "new_figure": true, "text": "畫尼羅河氾濫的田地", "redraw": true, "status": "open"}
    ]
  }]
}
```

## ck-revise skill（新）

1. 選書：狀態為「待 agent 修改」的文件（年級順序）；一次一本。
2. 逐則處理圖片註記，沿用 ck-redraw 的 Chrome → Gemini（非 Pro）流程與風格規則：
   - 局部修改：上傳目前的圖，只改註記指定的部分；驗收不通過就標 `failed`、停止並回報（不自行重畫）。
   - 勾選重畫或新增位置：依正文與註記重新生成。
3. 轉 WebP、更新 manifest（sha256、batch、visual_review）、`verify`、瀏覽器驗收、重新建立基準；註記標 `done` 與結果。
4. 全部 `done` 才把狀態改回「待審核」；將該書（含你尚未提交的內文修改）、新圖、manifest、registry、`docs/books.json`、註記檔一起 commit。不需要 filter-branch（被取代的是我們自己生成的圖）。
5. 遇到其他書有未提交的修改：不動它們，只提交本書路徑。

## 不做

文字註記、多使用者、權限控管、部署管理頁、PDF／EPUB 匯出（另案）。

## 測試

`books.py` 轉換、存檔規則（重新建立基準、刪圖、錨點）、註記檔讀寫、提交證據新規則、管理伺服器 API；最後以瀏覽器實際操作一輪。
