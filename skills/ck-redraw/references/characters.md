# 反覆出場人物：角色設定與參考圖

同一本書中出現在兩張以上新圖的人物（故事主角、老師、家人、反覆出場的歷史人物），都要靠**角色設定**維持一致。每批開新 Gemini 對話時，Gemini 只看得到當次的提示詞與附圖；只有文字描述的人物每批都會重新被「想像」一次，臉、髮型、服裝會漂移。只出現一次的人物不需要角色設定。

**一致的是「這個人」，不是「這張圖」。** 鎖定的只有身分特徵（臉、髮型、膚色、體型、年齡）；表情、動作、角度與服裝要跟著每一幕的劇情變化。同一人在不同圖裡以同樣的正面站姿、同樣的表情、同一套衣服出現，看起來就像複製貼上，驗收不通過。

## 1. 規劃時：角色設定表

在「文本圖片規劃」同一個檢查點，列出全書的反覆出場人物，寫進 manifest 的 `characters`（欄位見 [state.md](state.md)），並與規劃一起給使用者看：

- **不變特徵**：跨時期都保留的辨識點，例如體型、膚色、臉型、鼻型、眼睛、耳朵、痣或缺牙、原本的髮色。
- **時期**：同一人有童年／成年／老年等不同時期時，每個時期另寫 `stage` 描述（年齡、身高比例、髮長或白髮、鬍鬚、皺紋）。只有一個時期的人物用單一 `stage`。時期描述**不寫固定服裝**。
- **衣櫥**（`wardrobe`）：依正文會出現的場合列出 2–4 套符合時代與身分的服裝（例如上學、在家、下雨天、節慶；或元老院長袍、軍裝盔甲、旅行斗篷），再寫一條**招牌元素**（一個顏色或配件，例如紅色頭巾、綠色背包）讓讀者換裝後仍認得出來。正文明說某人穿什麼時以正文為準。
- **個性**：一句話寫這個人的性格與肢體習慣（好奇、急性子、愛笑、沉穩），供每格設計表情與姿態。
- 名人依史料的公認外觀寫各時期特徵（例如林肯當總統時才有下巴鬍、沒有八字鬍）；非名人由正文推出，正文沒交代的部分自訂並固定下來。
- 每個圖片位置在 `items[].characters` 記錄出場人物、時期，以及**這一幕的表演**：服裝（取自衣櫥或正文）、表情、動作、朝向／鏡頭距離，例如 `[{"id": "linus", "stage": "child", "outfit": "rain", "acting": "crouching at the riverbank, side view, wide-eyed and delighted, pointing at a frog"}]`。表演由正文這一段的情緒與事件推出：興奮、害怕、專心、疲倦、得意、難過都要看得出來。
- 規劃時把全書同一人的各格排在一起檢查：**相鄰出場的兩格，服裝、表情、姿勢與朝向至少要有兩項不同**；除非劇情明說同一時刻，否則不要讓人物連續以正面站立、微笑看鏡頭的姿態出現。

設定描述是**單一來源**：之後每批提示詞都逐字貼上同一段，不改寫、不縮寫。

## 2. 開畫前：參考圖

每組人物各畫一張參考圖，驗收通過後才畫用到他們的批次：

- 純文字提示詞（沿用固定風格句），`CHARACTER REFERENCE SHEET`：米色素底加地面線，不寫名字或任何文字；**右側 25% 全白留作裁切區**。每個人物畫成一列：一個全身正面、一個全身側面或四分之三側面（表現體型與髮型的立體感），再加三個不同表情的頭像（例如開心大笑、驚訝、擔心或生氣），同一列人物同比例。表情頭像讓 Gemini 知道這張臉在不同情緒下仍是同一人，避免之後每格都套用同一個表情。
- 參考圖穿該人物最常出場的那套衣服即可；其他衣櫥服裝用文字描述，不需要另畫。
- **同一人的不同時期畫在同一張**（左幼右老），讓不變特徵在同一次生成裡延續；提示詞寫明「they must clearly be the same person aging」。同一個故事裡一起出場的一家人也畫在同一張，身高比例才可比較。
- 驗收：逐一核對設定的不變特徵與各時期特徵；不符就重畫參考圖，不帶著錯的參考圖進入批次。
- 裁掉右側留白後存成 `raw/redraw-artifacts/docs/redraw/books/<book-id>/characters/<ref-id>.png`，另存長邊 1800px 的上傳版。**參考圖不公開**：不進 Markdown、不列入 `items`、不放進本書 `_redrawn` 資料夾，manifest 只在 `characters` 記路徑、SHA-256、提示詞與對話 URL。

## 3. 每批：上傳參考圖

- 仍然每批開新對話。上傳該批出場人物的參考圖（一批可上傳多張，例如兩組人物；單次 < 10 MB），上傳流程見 [browseros-gemini.md](browseros-gemini.md)。
- 提示詞在格位描述前加：附圖是哪些參考圖、各圖由左到右是誰或哪個時期；`The references fix each character's IDENTITY only: face shape, features, hairstyle, hair and skin color, body proportions and age. Keep those identical. Everything else must be newly acted for each scene: give every character a fresh pose, gesture, facial expression, viewing angle and the outfit named in the panel. Never reproduce the reference's front-facing standing pose, neutral smile, plain background or framing.`；接著逐字貼上設定描述（不變特徵、時期、招牌元素、個性），再寫 `Each person appears at most ONCE per panel.`
- 每格明寫用哪一個人物與時期，例如 `Caesar as the OLDER man (right figure of the first reference)`，並寫出 manifest 記下的這一幕表演：穿哪套衣服、在做什麼、什麼表情、朝哪裡、與誰互動，例如 `wearing his red military cloak over armor, mid-stride on a muddy riverbank, turned three-quarters away from the viewer, jaw set and frowning with determination, gesturing his soldiers forward`。表情與動作用具體的動詞與臉部描述（eyebrows raised, mouth wide open laughing, shoulders slumped），不要只寫 happy／sad。
- 讓人物投入場景：和其他人物或物件互動、視線看向事件而不是看鏡頭；遠景、側面、背影、近景交替使用。
- 該批沒有反覆出場人物時不上傳，照一般流程。

## 4. 驗收

視覺驗收多兩項：

- **人物比對**：每個出場人物與參考圖的不變特徵、該格指定時期的特徵與招牌元素相符，同一人在同一格不重複出現。
- **生動度**：把同一人出場的所有成品並排看。服裝是否照該格指定、表情是否符合這段劇情、姿勢與角度是否有變化；若有任何一格幾乎是參考圖的翻版（正面站姿、同一表情、同一套衣服、僵硬地站在場景前），或兩格之間只換了背景，就不通過。

不符的格另開補圖批次重畫（同樣上傳參考圖），提示詞把表演寫得更具體，不硬收。

## 試作依據（2026-11-18）

第一版要求「same clothing」並只畫正面站姿參考圖，成品人物一致但呆板、像同一張圖貼到不同場景；因此改為只鎖身分、表情與服裝逐格設計，參考圖加入側面與表情頭像。

萊納斯一家（5 人）、屋大維 18→33→70 歲、林肯少年→總統、凱撒兩個年齡＋克麗奧佩脫拉兩張參考圖同批；上傳參考圖後各格人物都與參考圖一致。紀錄與對照圖在 `raw/redraw-artifacts/character-trial/`。
