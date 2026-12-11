---
name: ck-redraw-hg
description: Use when the user asks Codex, Claude Code, or Antigravity to redraw the next Core Knowledge History & Geography student reader in Gemini through BrowserOS neo, or to resume this repository's per-book redraw workflow. History & Geography (CKHG) books only — Science books go to ck-redraw-sci.
---

# Core Knowledge：每次完成一本圖片重繪

一次呼叫完成一本：**選書／續做 → 依正文設計 → BrowserOS neo 操作 Gemini web app → 圖文驗收 → 成品轉 WebP → commit → 驗證完成紀錄**。建立、修改或測試本 skill 不等於呼叫繪圖流程。

## 執行環境與呼叫

- 共用來源是 repo 的 `skills/ck-redraw-hg/`。Claude Code 的 `.claude/skills/ck-redraw-hg` 以相對 symlink 指向此目錄，在 repo 內使用 `/ck-redraw-hg`；Codex 使用 `$ck-redraw-hg`。腳本及 references 共用，不維護兩份流程。
- 需要能存取本機 repo、執行 Python／Git、檢視新圖及操作已登入 Gemini 的 BrowserOS neo。只有聊天介面而沒有這些工具的 Claude 環境，無法完成整個流程。
- Claude Code、Codex、Antigravity（`agy`）**一律使用 BrowserOS neo MCP（`browseros-neo`）**，不用 Claude in Chrome 或 ChatGPT extension。各 runtime 載入工具的方式見 [BrowserOS neo 連線指引](references/browseros-gemini.md)；繪圖服務固定為 Gemini web app。

## 選書與接續

1. 找到使用者的 `core-knowledge` Git 根目錄，讀取 `AGENTS.md` 及適用的 `CLAUDE.md`。本 skill 的實際目錄記為 `skill_dir`（解析 symlink 後仍含 `scripts/`、`references/`），repo 根目錄記為 `repo_root`；命令中的變數都要填入本次實際路徑並加引號。從 repo 根目錄執行腳本，不依賴前一次 shell 呼叫保留變數。
2. 執行：

   ```sh
   python3 "$skill_dir/scripts/workflow.py" --repo "$repo_root" next
   ```

   預設只處理 `History & Geography/INDEX.md` 列出的**歷史地理學生讀本**，幼兒園 → Grade 1 → … → Grade 8；同年級依索引列順序，不依檔名字典排序。新書只從共用書本帳本 `docs/books.json` 中狀態為 **已翻譯（`translated`）** 的讀本選取（狀態機見 `scripts/books.py`）。**本 skill 不適用於 Science 與教師手冊**：`start --book` 會拒絕它們。
3. `resume`、`resume_commit`、`repair_completion` 優先於新書。先讀該 run 的 manifest；完成旗標不代表工作已提交。已完成的書被改回「已翻譯」（例如重新翻譯成純文字）時也回報 `resume`：執行 `start` 把該 manifest 改回 `in_progress`，保留仍適用的新圖，為正文與 `<!-- figure -->` 標記補畫。使用者在管理頁按「重繪」送回的書（帳本有 `redraw_requested`）回報 `redo`：同樣執行 `start` 重開 manifest，但**整本重來**——從第 6a 步重新寫文本圖片規劃與角色設定、重畫參考圖與每一張圖，舊的新圖只當作要被取代的引用，不沿用；若該書留有未送出的圖片註記草稿（`docs/books/reviews/<book-id>.json`），當作使用者對舊圖的意見一併參考。`repair_completion` 先核對變更原因，保留使用者後續修改。
4. `unstarted`（或上述重新開啟的 `resume`）執行同一腳本的 `start`。它建立 `docs/redraw/books/<book-id>/manifest.json`；進度只記在這份 manifest，書本生命週期只記在 `docs/books.json`。**大部分新書是零圖片的純文字譯本**（ck-trans 預設輸出，圖片位置只留 `<!-- figure -->`／`<!-- figure: cover -->` 標記）；它們照常被選取，`next` 會回報 `existing_images` 與 `figure_placeholders` 數。沒有符合範圍的書時直接回報。已整本畫完（manifest `complete`）且不在「已翻譯」的書不會被選到；`start --book` 指定它也會拒絕，要重畫須先在管理頁按「重繪」，改單張圖用 ck-revise。
5. 完成紀錄的權威與中斷規則見 [references/state.md](references/state.md)。GK U1 試作的 manifest 在 `docs/redraw-pilot/ckhg-gk-u1/`；不要重跑試作或使用硬編碼的「永遠跳過第一本」。

## 設計與繪圖

6. 讀完選定書的正文，檢查**所有圖片引用**：Markdown 內嵌／參照圖片、HTML 圖片、直接連到圖片的普通連結，以及未使用定義、`srcset` 等原始碼補充檢查。用 `inventory --book <repo-relative-path>` 取得初始清單；不要只用 `![...](...)` 正規表示式。零圖片書的清單是空的，另找出所有 `<!-- figure -->` 標記與緊接其後的斜體圖說。
6a. **先寫「文本圖片規劃」再設計任何構圖（開畫前的硬性檢查點）。** 逐章只依正文列出：這章教了哪些概念／情境、每個概念需要一張什麼樣的圖、放在哪一段之後。**圖片位置由這份規劃決定，不由 `inventory` 的舊位置決定**：舊位置可能錯位或不足，可以合併、重排、刪除，也鼓勵為缺圖的概念新增圖片。`inventory` 只用來確認有哪些舊引用要被取代；`<!-- figure -->` 標記與其圖說只是翻譯時原書插圖的位置提示，同樣可以合併、移動或捨棄，不能當作 brief 的依據。規劃存進 manifest 的 `plan`（每章概念 → 圖片清單）並先給使用者看，通過（或使用者已說「開始」）後才送出第一批。若本次 session 先前已為了抽圖／翻譯看過原圖或擷圖（例如剛處理過同一本 PDF），仍不得拿它們的描述或 alt 當 brief 依據：brief 必須能只靠正文寫出來。
6b. **反覆出場人物**（同一人出現在兩張以上新圖，含同一人的童年／成年／老年）：在同一個檢查點寫角色設定表，開畫前先畫並驗收參考圖，之後每批上傳參考圖。設定只鎖身分（臉、髮型、膚色、體型、年齡）；服裝取自衣櫥、表情與動作依每一幕劇情設計，同一人不能在各圖以同一姿勢、表情與服裝重複出現。流程與不公開規則見 [references/characters.md](references/characters.md)。
7. 每個圖片位置記下所在章節、相關段落、教學目的、新構圖、舊 URL／Git 路徑、新 URL 與狀態。**正文脈絡優先於檔名、alt 與擷取順序；不檢視或上傳原圖。** 只用 Git／檔案 metadata 辨認舊資產。新增的位置在 manifest 以 `old_url: "new:<slot_id>"`、`old_local_path: null` 記錄；`verify` 比對的是 Markdown 目前引用與 manifest 的 `new_url` 多重集合，因此新增／刪除位置只要 Markdown 與 manifest 同步即可（零圖片書的每個位置都是這種新增位置）。原圖內嵌為 data URI 時，不能把舊 payload 存進 manifest 或 Markdown 備份。
8. 開始瀏覽器操作前讀 [references/browseros-gemini.md](references/browseros-gemini.md)，透過 BrowserOS neo MCP 操作。實際繪圖一定在 Gemini web app，沒有默許改用 ImageGen、API、Playwright 直連 CDP、Claude in Chrome、ChatGPT extension 或自行程式繪圖。**依使用者偏好使用非 Pro 模式，禁止切換到 Pro；預設已為 Pro 時，先切至可用的非 Pro 模式再送出。**
9. 繪圖、下載、分格、圖說校正及 HTML 預覽的實作見 [references/artifacts.md](references/artifacts.md)。**圖中若有英文，必須寫成「中文（English）」，括號內才放英文**（地圖標註亦同），brief 要逐項給出完整字串並於驗收逐字檢查。固定沿用第一本的兒童圖鑑風格；組合母圖右下格畫可丟棄的填充畫面、單幅右側留裁切區，逐張檢查成品沒有可見浮水印。每一批保存真實提示詞、Gemini 對話 URL、原尺寸母圖、位置對應、輸出 SHA-256 與視覺驗收結果；進度落盤，不能只存在 REPL。

## 完成一本

10. 所有圖稿驗收後才修改這本 Markdown 的引用、錯置圖說與必要的相鄰文字。**每個 `<!-- figure -->`／`<!-- figure: cover -->` 標記都要換成新圖或刪除**，沒有配圖的翻譯圖說一併改寫或刪除；`prepare-complete` 發現殘留標記會拒絕。重用本次新繪製的相同動物圖可以，但每個位置都要列入 manifest。不要沿用原書圖片填補缺圖；不能把一批生成成功當成全書完成。
11. **成品一律轉成 WebP 才算完稿。** 全部位置的視覺驗收通過、Markdown 引用改好之後執行：

    ```sh
    python3 "$skill_dir/scripts/webp.py" --repo "$repo_root" --manifest '<manifest>'
    ```

    它把 manifest 內每張成品轉成同名 `.webp`（品質 90）、同步改寫本書 Markdown 與 manifest 的 URL／SHA-256、驗證後刪除 PNG；重跑不會重複轉檔。之後的驗證、預覽、提交都以 WebP 為準，不提交 PNG 成品。母圖、下載檔與裁切草稿不入 Git：一律存放在已忽略的 `raw/redraw-artifacts/` 下（見 [artifacts.md](references/artifacts.md)），不要 `git add -f`；manifest 仍記錄其路徑、提示詞與對話 URL。

    接著執行 `workflow.py --repo <repo> verify --manifest <manifest>`。先以 `scripts/build_site.py --preview-manifest <manifest>` 產生本機預覽，再以 BrowserOS neo 實際開啟閱讀頁與總覽，驗證內容區的圖片數、載入、章節錨點、表格及裁切，截圖存到 `raw/redraw-artifacts/` 下（不入 Git），manifest 只記數字。這一步不產生 commit。
12. 完成一本後執行：

    ```sh
    python3 "$skill_dir/scripts/workflow.py" --repo "$repo_root" prepare-complete --manifest '<manifest>'
    ```

    `prepare-complete` 同時把 `docs/books.json` 中該書由 `translated`（或 `revision`）改為 **待審核（`review`）**；人工審核通過為「已審核」，在管理頁按「發布」後才會變成「已發布」並出現在公開網站。將該書、其 WebP 新圖、manifest、`docs/books.json` 加入同一個 scoped commit（母圖與截圖不入庫）；HTML 由共用 builder 產生於忽略的 `dist/`，由 GitHub Actions 建置及部署 Cloudflare，不提交 HTML。**提交後 HEAD 的 manifest 與工作檔相同，才算完成。**提交前先看 `git diff --cached --name-only` 與 `docs/books.json` 的實際差異：其他 session 可能同時暫存了檔案或改了帳本，只提交本書的變更（必要時用暫時 index），保留他們的工作。
13. 提交後驗證：`git status` 中本書 manifest 已乾淨、新圖與引用完整、正式建置成功、tracked index 無本次遺漏，其他工作仍保留；再執行 `next` 確認選書不會重複本書。只回報下一本名稱，不開始下一本。

使用者已授權此 repo **每本完成後的 scoped commit**，無須重問；這不包括 push、force-push、改動遠端或刪除其他書的資料。工具自動審核若拒絕某操作，保留可接續進度並採安全替代；不可換通道繞過拒絕。

## 回報

用繁體中文交付：書名、圖片位置數／不同新圖數、整本與總覽連結、重要校正、目前 commit，以及下一本。若未完成，說明確切階段與阻礙，保留同一 run，下次續做；不要跳過它另選新書。
