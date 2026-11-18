# 反覆出場人物：角色設定與參考圖

同一本書中出現在兩張以上新圖的人物（故事主角、老師、家人、反覆出場的歷史人物），都要靠**角色設定**維持一致。每批開新 Gemini 對話時，Gemini 只看得到當次的提示詞與附圖；只有文字描述的人物每批都會重新被「想像」一次，臉、髮型、服裝會漂移。只出現一次的人物不需要角色設定。

## 1. 規劃時：角色設定表

在「文本圖片規劃」同一個檢查點，列出全書的反覆出場人物，寫進 manifest 的 `characters`（欄位見 [state.md](state.md)），並與規劃一起給使用者看：

- **不變特徵**：跨時期都保留的辨識點，例如體型、膚色、臉型、鼻型、眼睛、耳朵、痣或缺牙、原本的髮色。
- **時期**：同一人有童年／成年／老年等不同時期時，每個時期另寫 `stage` 描述（年齡、身高比例、髮長或白髮、鬍鬚、皺紋、該時期固定服裝）。只有一個時期的人物用單一 `stage`。
- 名人依史料的公認外觀寫各時期特徵（例如林肯當總統時才有下巴鬍、沒有八字鬍）；非名人由正文推出，正文沒交代的部分自訂並固定下來。
- 每個圖片位置在 `items[].characters` 記錄出場人物與時期，例如 `[{"id": "linus", "stage": "child"}]`。

設定描述是**單一來源**：之後每批提示詞都逐字貼上同一段，不改寫、不縮寫。

## 2. 開畫前：參考圖

每組人物各畫一張參考圖，驗收通過後才畫用到他們的批次：

- 純文字提示詞（沿用固定風格句），`CHARACTER REFERENCE SHEET`：米色素底加地面線，全身正面站姿、同比例並排，不寫名字或任何文字；**右側 25% 全白留作裁切區**。
- **同一人的不同時期畫在同一張**（左幼右老），讓不變特徵在同一次生成裡延續；提示詞寫明「they must clearly be the same person aging」。同一個故事裡一起出場的一家人也畫在同一張，身高比例才可比較。
- 驗收：逐一核對設定的不變特徵與各時期特徵；不符就重畫參考圖，不帶著錯的參考圖進入批次。
- 裁掉右側留白後存成 `raw/redraw-artifacts/docs/redraw/books/<book-id>/characters/<ref-id>.png`，另存長邊 1800px 的上傳版。**參考圖不公開**：不進 Markdown、不列入 `items`、不放進本書 `_redrawn` 資料夾，manifest 只在 `characters` 記路徑、SHA-256、提示詞與對話 URL。

## 3. 每批：上傳參考圖

- 仍然每批開新對話。上傳該批出場人物的參考圖（一批可上傳多張，例如兩組人物；單次 < 10 MB），上傳流程見 [chrome-gemini.md](chrome-gemini.md)。
- 提示詞在格位描述前加：附圖是哪些參考圖、各圖由左到右是誰或哪個時期；`Every character named below must look exactly like the matching figure in the reference: same face, hair, skin tone, proportions and clothing. Do not copy the references' plain backgrounds or standing poses.`；接著逐字貼上設定描述，再寫 `Each person appears at most ONCE per panel.`
- 每格明寫用哪一個人物與時期，例如 `Caesar as the OLDER man (right figure of the first reference)`。
- 該批沒有反覆出場人物時不上傳，照一般流程。

## 4. 驗收

視覺驗收多一項**人物比對**：每個出場人物與參考圖的不變特徵、該格指定時期的特徵相符，同一人在同一格不重複出現。不符的格另開補圖批次重畫（同樣上傳參考圖），不硬收。

## 試作依據（2026-11-18）

萊納斯一家（5 人）、屋大維 18→33→70 歲、林肯少年→總統、凱撒兩個年齡＋克麗奧佩脫拉兩張參考圖同批；上傳參考圖後各格人物都與參考圖一致。紀錄與對照圖在 `raw/redraw-artifacts/character-trial/`。
