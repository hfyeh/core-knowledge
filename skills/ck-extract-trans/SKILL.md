---
name: ck-extract-trans
description: Extract and translate a single Core Knowledge student reader or teacher guide from raw PDF into unabridged Traditional Chinese Markdown with embedded illustrations, delegating chunk translation to an agy Flash worker via herdr to preserve context length.
---

# Core Knowledge：每次完成一本完整翻譯與插圖擷取 (ck-extract-trans)

一次呼叫完成一本：**選書／續做 → 結構化抽取與插圖導出 → herdr 啟動 agy (Flash) 分章翻譯 → 組裝與篇幅驗收 → commit**。

為避免主 Coordinator 脈絡長度爆炸，**嚴格禁止**在主對話中貼出長篇原文與整本翻譯。所有切片與翻譯檔案一律在磁碟目錄 `.ck-trans/<book-id>/` 進行，翻譯任務透過 `herdr` 委派給背景的 Flash 模型工作窗格處理。

---

## 執行流程

### 步驟 1：選書與續做 (next)

執行流程選書腳本：

```bash
python3 skills/ck-extract-trans/scripts/workflow.py next
```

- 若有未完成的暫存任務（`.ck-trans/` 內未組裝者），優先回報 `RESUME_IN_PROGRESS` 接續。
- 否則依序由課程索引（幼兒園 → 八年級，優先處理先前的摘要受災書如科學 G4~G8）挑選下一本需要重譯的書。

### 步驟 2：結構化抽取與插圖切片 (start)

選定書籍後（以 `Science/Grade 4/CKSci_G4U1_Energy-Transfer-and-Transformation_SR.md` 為例），執行：

```bash
python3 skills/ck-extract-trans/scripts/workflow.py start --book "Science/Grade 4/CKSci_G4U1_Energy-Transfer-and-Transformation_SR.md"
```

此步驟會：
1. 自動在 `raw/` 中精確匹配原書 PDF。
2. 使用 `uv run --with pymupdf4llm` 抽取完整 Markdown，並將 PDF 中的內嵌插圖導出至工作目錄。
3. 依據章節（Chapter）自動將全文分割為每章 800～1,500 詞的切片檔案（`chunks/00_front_matter.source.md`, `chunks/01_chapter_1.source.md`, ...）。
4. 在 `.ck-trans/<book-slug>/manifest.json` 中登記各切片狀態，目標譯文切片預設為 `chunks/01_chapter_1.zh.md`。

### 步驟 3：使用 herdr 啟動/指揮 agy (Flash) 翻譯

為保持主 Coordinator 脈絡乾淨，翻譯由獨立的 Herdr 窗格執行：

1. **檢查現有 Pane 或建立新窗格**：
   ```bash
   herdr pane list
   ```
   若當前工作區已有閒置的 shell 窗格或已運行的 `agy` flash 窗格（例如標題為 `agy --model gemini-3.8-flash-medium`），可直接複用；若無，則分割新窗格：
   ```bash
   herdr pane split --current --direction right --cwd "$PWD" --no-focus
   ```
2. **在該窗格啟動 agy (Flash 模型)**（若尚未運行）：
   ```bash
   herdr agent start translator --kind agy --pane <PANE_ID> -- --model gemini-3.8-flash-medium --mode auto
   ```
3. **逐章派工翻譯**：
   讀取 `references/prompt.md` 的零摘要原則，向 Worker 下達任務，要求其讀取磁碟上的 `.source.md` 切片，並將 1:1 忠實繁中譯文寫入同名 `.zh.md` 中間產物切片：
   ```bash
   herdr agent prompt translator "請讀取 .ck-trans/<book-slug>/chunks/01_chapter_1.source.md，依據 skills/ck-extract-trans/references/prompt.md 規範進行 1:1 忠實繁中翻譯，不摘要、保留所有生活案例、狀聲詞與專欄，完成後將譯文寫入 .ck-trans/<book-slug>/chunks/01_chapter_1.zh.md，並只回報 DONE。" --wait
   ```
4. 依序完成所有章節的 `.zh.md`。

### 步驟 4：組裝與嚴格篇幅驗核 (assemble)

當所有章節翻譯完成後，執行：

```bash
python3 skills/ck-extract-trans/scripts/workflow.py assemble --book "Science/Grade 4/CKSci_G4U1_Energy-Transfer-and-Transformation_SR.md"
```

此步驟自動：
1. 將所有 `.zh.md` 切片組裝回最終目標書檔（保持原有書名，絕不加上任何 `.zh` 後綴）。
2. 將抽取的圖片複製到目標書的 `images/` 目錄。
3. 執行 `validate.py` 進行篇幅與質量驗核：
   - **字數比檢核**：繁中字數 $\div$ 原英文詞數 $\ge 1.05$。
   - **關鍵數字/年份留存率** $\ge 0.85$。
   - **圖片語法與檔案完整性**。

### 步驟 5：完成紀錄與 Scoped Commit

驗收通過後，提交該本書的完整翻譯與插圖：

```bash
git add "Science/Grade 4/CKSci_G4U1_Energy-Transfer-and-Transformation_SR.md" "Science/Grade 4/images/U1_Energy_Transfer/"
git commit -m "feat(CKSci): complete unabridged translation for G4U1 Energy Transfer and Transformation with illustrations"
```

---

## 核心質量檢驗清單 (QA Checklist)

- [ ] **無摘要**：中英字數換算比 $\ge 1.05$，原書所有故事細節（如海灘浪花、旋轉木馬、拍球聲音）均完整存在。
- [ ] **無幻覺**：未出現原書沒有的進階公式（如 $v^2$、牛頓擺）或自行編造的大綱。
- [ ] **圖片對位**：原書插圖均已擷取並出現在對應段落，具有繁中圖說，為未來的 `ck-redraw` 提供精確定位。
- [ ] **專案健康**：不影響既有靜態網站建置測試（`python3 -m unittest discover -s tests`）。
