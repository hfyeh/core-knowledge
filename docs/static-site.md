# 自動建置與 Cloudflare Pages 部署

Repo 保存 Markdown、新插圖、manifest、CSS 和 Python 建置程式；產出的 HTML 只存在忽略的 `dist/`、Actions artifact 與 Cloudflare Pages。建置過程完全由 script 執行，不呼叫 AI、不修改原始 Markdown／manifest、不需要手動調整 HTML。

## 本機使用與發布範圍

```sh
python3 -m pip install -r site/requirements.txt
python3 scripts/build_site.py --serve
```

`--serve` 建置後直接在本機啟動伺服器，打開 `http://127.0.0.1:8000/` 即可檢視（`--serve 8080` 可換埠；Ctrl+C 結束）。不加 `--serve` 只建置到 `dist/`。

網站結構：

- 首頁 `/`：兩個學科區塊。「歷史與地理」可進入；「科學」尚未完成，顯示為不可點擊。
- `/history-geography/`：依 `History & Geography/INDEX.md` 的年級與單元順序列出全部書目；尚未完成重繪的單元顯示為不可點擊的「製作中」卡片。
- `/license/`：版權宣告（原著姓名標示、CC BY-NC-SA 4.0、插圖來源、商標）；內容寫在 `scripts/build_site.py` 的 `LICENSE_BODY`，頁首與頁尾都有連結。
- 每本書 `/books/<id>/`：分頁依序為學生讀本、教師指南（`tg/`）、圖庫（`gallery/`）。TG 取自索引同一列的教師指南連結，只隨已發布的書一起發布。

Python Markdown 使用 tables、footnotes、toc 與中文 slug。圖片依內容 hash 命名並去重，連結轉成網站路徑。任何缺圖、校驗不符、站內失效連結／錨點、超過 Pages 上限的資產都讓建置失敗，保留前一次成功的本機輸出。

預設只納入 `docs/redraw/registry.json` 中 `complete` 且正文、manifest、新圖與驗收證據相符的書。尚未重繪的書、原圖、Gemini 母圖、對話／提示詞、開發紀錄不複製到公開網站。新增完成紀錄後，下次建置自動納入該書。

完成旗標寫入前，本機驗收可用：

```sh
python3 scripts/build_site.py --preview-manifest 'docs/redraw/books/<book-id>/manifest.json'
```

此選項只產生指定書的本機預覽，要求新圖及視覺驗收通過，不改寫完成狀態。CI 永遠使用無 preview 選項的正式建置。內容正確性仍在重繪時驗收；從已驗收來源產生網站則完全自動化。

## 一次性的部署設定

1. 將此 repo 放到使用者指定的 GitHub repository。工作流程是 `.github/workflows/static-site.yml`；PR／push 皆測試及建置，只有 GitHub 預設分支上的 push 或手動執行會部署。
2. 在 Cloudflare 建立 **Pages Direct Upload** 專案，production branch 設為該 GitHub 預設分支（目前本機為 `master`）。建置發生在 GitHub，不需要再啟用 Cloudflare Git integration 或額外 build command。
3. 在 GitHub repository 或 `production` environment 的 Secrets 設定：`CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID`。Token 僅需目標帳號的 Cloudflare Pages Edit 權限。不要把 token 放進 repo 或對話。
4. 在同一 repository／environment 的 Variables 設定 `CLOUDFLARE_PAGES_PROJECT`，值為既有 Pages 專案名稱。
5. Push 到預設分支或執行 Actions 的 workflow_dispatch。build job 輸出保存為 7 天 artifact；deploy job 下載同一份 artifact，使用 Wrangler Direct Upload 部署。未配置上述值時 build 仍會執行，deploy 明確報缺少的設定。

這遵循 Cloudflare 的 [CI Direct Upload 流程](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)，使用官方 [Wrangler Action](https://github.com/cloudflare/wrangler-action)。建置採保守的 20,000 檔案上限，單檔最多 25 MiB，見 [Pages limits](https://developers.cloudflare.com/pages/platform/limits/)。

GitHub Actions 不執行 Gemini 繪圖或 filter-branch，也不把 HTML commit 回 Git。每本的本機重繪／歷史清除／提交由 redraw skill 負責；遠端 push 或 force-push 仍遵守既有授權邊界。

已建立 private GitHub repository：`https://github.com/hfyeh/core-knowledge`，預設分支 `master`。生成的讀本 HTML 已用 filter-branch 清除歷史及舊 blob，稽核見 `docs/redraw/html-history-cleanup.json`；使用者指定 games 內容不動。Cloudflare Pages Direct Upload 專案 `core-knowledge` 已建立，production branch 為 master；Account ID Secret 和 Pages project Variable 已設定。使用者已設定 `CLOUDFLARE_API_TOKEN` Secret，三項部署設定均已齊備。網站 production URL 為 https://core-knowledge.pages.dev/；實際部署結果以 GitHub Actions 為準。

在本機 Wrangler 4.149.0 的 agent 環境，建立新 Pages 專案曾被自動轉往 Workers 並失敗；確認專案不存在後，以 create 子命令的 `--force` 保留 Pages 路徑建立成功。此 flag 只用於這次建立，既有專案日後使用正常 `pages deploy`，不再加 force。

## 兩個正式網址

同一個 `core-knowledge` Pages 專案綁定 `https://core-knowledge.sharefun.dev/`，並保留 `https://core-knowledge.pages.dev/`。前者透過 sharefun.dev 的 CNAME 指向後者，兩者直接提供同一份網站，不設定彼此轉址。

網域與 DNS 只需設定一次；之後仍由 GitHub Actions 在 master push 後建置及部署，兩個網址一起更新，使用者不需要執行本機 Wrangler 或手動上傳。GitHub 部署 token 維持 Pages Edit 權限即可，不必加入 DNS Edit。
