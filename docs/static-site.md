# 自動建置與 Cloudflare Workers 部署

Repo 保存 Markdown、新插圖、manifest、CSS 和 Python 建置程式；產出的 HTML 只存在忽略的 `dist/`、Actions artifact 與 Cloudflare Workers（Static Assets）。建置過程完全由 script 執行，不呼叫 AI、不修改原始 Markdown／manifest、不需要手動調整 HTML。

## 本機使用與發布範圍

```sh
npm install        # first time only: installs the pinned wrangler
npm run dev        # build dist/ with scripts/build_site.py, then `wrangler dev`
```

`npm run dev` 先用 `uv` 依 `site/requirements.txt` 建置 `dist/`，再以 `wrangler dev` 在 `http://localhost:8787/` 模擬正式的 Workers 環境（含尾斜線轉址與 404 頁）。只要建置不要伺服器時用 `npm run build`；舊的 `python3 scripts/build_site.py --serve` 仍可用。Worker 設定在 `wrangler.jsonc`，只有 Static Assets、沒有 Worker 程式碼。

網站結構：

- 首頁 `/`：兩個學科區塊。「歷史與地理」可進入；「科學」有已發布的書才可進入（書架 `/science/`，依 `Science/INDEX.md` 排序），否則顯示為不可點擊。
- `/history-geography/`：依 `History & Geography/INDEX.md` 的年級與單元順序列出全部書目；尚未完成重繪的單元顯示為不可點擊的「製作中」卡片。
- `/license/`：版權宣告（原著姓名標示、CC BY-NC-SA 4.0、插圖來源、商標）；內容寫在 `scripts/build_site.py` 的 `LICENSE_BODY`，頁首與頁尾都有連結。
- 每本書 `/books/<id>/`：分頁依序為學生讀本、教師手冊（`tg/`）、圖庫（`gallery/`）。TG 取自索引同一列的教師手冊連結，只隨已發布的書一起發布。

Python Markdown 使用 tables、footnotes、toc 與中文 slug。圖片依內容 hash 命名並去重，連結轉成網站路徑。任何缺圖、校驗不符、站內失效連結／錨點、超過 Pages 上限的資產都讓建置失敗，保留前一次成功的本機輸出。

科學讀本沒有「圖庫」，改成「實驗」分頁（`/books/<id>/labs/`，書架卡片下方的連結也一樣）：依書中順序列出全部 `<ck-lab>` 與 SVG 動圖（含 `@keyframes` 或 `<animate` 的 SVG，連同圖說），依所屬章節分組，每組附「在讀本中閱讀這一段」連回讀本；書中沒有 lab 也沒有動圖時分頁顯示為不可點擊。歷史與地理維持「圖庫」。

書名一律取自該書 Markdown 的第一個 `# ` 標題（書架卡片、麵包屑、圖庫標題都是），`INDEX.md` 的單元名稱只在書還沒有 Markdown 時代用；改書名只要改書的標題，下次建置自動一致。

預設只納入共用書本帳本 `docs/books.json` 中 狀態為 `published`（已發布）的文件；在管理頁「撤回」後回到「已審核」，下次建置就不再收錄。歷史地理讀本另須有狀態為 `complete` 的 redraw manifest，且新圖、引用與驗收證據相符；教師手冊需自身已發布且所屬讀本已發布。科學讀本沒有 manifest：書中引用的圖片（圖解 SVG、照片、漫畫）都會複製並列入圖庫，`<ck-lab>` 的模組與預覽圖一併複製；書中仍有未完成的註記或缺圖時建置失敗。尚未重繪的書、原圖、Gemini 母圖、對話／提示詞、開發紀錄不複製到公開網站。新增完成紀錄後，下次建置自動納入該書。

完成旗標寫入前，本機驗收可用：

```sh
python3 scripts/build_site.py --preview-manifest 'docs/redraw/books/<book-id>/manifest.json'
```

此選項只產生指定書的本機預覽，要求新圖及視覺驗收通過，不改寫完成狀態。CI 永遠使用無 preview 選項的正式建置。內容正確性仍在重繪時驗收；從已驗收來源產生網站則完全自動化。

## 部署

`.github/workflows/static-site.yml`：PR／push 皆測試及建置；只有預設分支的 push 或手動執行會部署。deploy job 下載 build job 的 `dist/` artifact，以官方 [Wrangler Action](https://github.com/cloudflare/wrangler-action) 執行 `wrangler deploy`，部署 `wrangler.jsonc` 的 Worker `core-knowledge`。需要 GitHub Secrets `CLOUDFLARE_API_TOKEN`（含 **Workers Scripts: Edit** 權限）與 `CLOUDFLARE_ACCOUNT_ID`。建置採保守的 20,000 檔案、單檔 25 MiB 上限，見 [Workers Static Assets limits](https://developers.cloudflare.com/workers/static-assets/#limits)。

GitHub Actions 不執行 Gemini 繪圖或 filter-branch，也不把 HTML commit 回 Git。

Repository：`https://github.com/hfyeh/core-knowledge`（public），預設分支 `master`。授權範圍見根目錄 [`LICENSE`](../LICENSE)。生成的讀本 HTML 不提交進 Git；使用者指定 games 內容不動。

### 從 Pages 遷移（2026-11-15 完成）

GitHub Actions 用的 token `core-knowledge-github-actions` 已加上 Workers Scripts Edit；首次 CI 部署建立 Worker `core-knowledge`；`core-knowledge.sharefun.dev` 已從 Pages 專案移除（連同其 CNAME），改綁為 Worker Custom Domain。舊 Pages 專案 `core-knowledge`（`core-knowledge.pages.dev`）已於同日刪除。GitHub Variable `CLOUDFLARE_PAGES_PROJECT` 與 token 的 Pages Edit 權限已不再使用，可移除。

## 正式網址

`https://core-knowledge.sharefun.dev/`（Worker Custom Domain）。Worker 另有 `*.workers.dev` 預設網址。之後仍由 GitHub Actions 在 master push 後建置及部署。
