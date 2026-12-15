# Translation guide (English -> Traditional Chinese, Taiwan usage)

Source: Core Knowledge Science, Kindergarten, "Computers All Around Us" student book. It is a picture book for 5-6 year olds.
Task: translate each src/chNN.md COMPLETELY and faithfully into 正體中文 (臺灣用語), write the result to out/chNN.md. Never summarize, skip or add content.

Rules
- Keep the heading line format: `## 第N章：<中文章名>（English Title）` (use the exact chapter title translation from the glossary below).
- Source lines of one short page are line-broken; merge consecutive lines into natural Chinese paragraphs (keep a paragraph break between pages/blocks). Child-friendly, simple, warm tone, 常用國字. Use full-width punctuation 「」，。！？.
- Text-only sources contain `<!-- figure -->` marker lines: keep each one exactly where it is, unchanged.
- Every image line `![english alt](path)` must be kept in place: translate ONLY the alt text into Chinese; keep the path EXACTLY unchanged. The alt should describe the picture in Chinese. If the English alt contains `[labels in picture: ...]` or `[screen text: ...]`, convert it to a natural Chinese sentence ending like「圖中標籤：印表機、耳機、螢幕、鍵盤。」inside the alt (put the English label in parentheses after the Chinese, e.g. 印表機（Printer）).
- Bracketed notes in the source such as `[Captions inside the picture, in order: "..." / "..."]` and `[The picture below shows ...]` are NOT part of the printed text flow: they give you the text printed inside the picture. Convert each caption into its own italic line placed right BEFORE the image line, in the same order, e.g. `*她的電動牙刷在浴室裡。*`. Do not output the bracket note itself.
- First occurrence of a key term in the whole book may carry the English in parentheses, e.g. 電子裝置（electronic device）; later mentions Chinese only. Because chapters are translated separately, add the English in parentheses at the first mention within each chapter only for the bold-worthy vocabulary: 桌上型電腦、筆記型電腦、觸控板、應用程式、圖示、平板電腦、觸控螢幕、網際網路、智慧型手機、網路、電子郵件、密碼、遊戲主機、捲動、滑動. Use **bold** for these defined vocabulary words at the place where the book defines them ("It is called a desktop computer", "These small pictures are called icons", "Programs are also called applications", etc.).
- Always translate the teaching label `Big Question`, `The Big Question` and their plural forms as `核心問題`. Use Chinese only for this label, even at first mention, in bilingual headings and in compound labels. This rule applies to headings, bold prompts, tables and prose. For example, use `理解檢核：核心問題` and `核心問題與核心詞彙`.
- Use `詞彙` for the teaching label `Vocabulary` in headings, sidebars, prompts, tables and prose. Omit the English label even on first mention. Use `**詞彙：**` for a bold prompt. Individual vocabulary entries still follow the rule above for English glosses.
- Keep the story simple. Do not add explanations or teacher notes. Do not invent anything.
- Banned (the repo's `zhtw-mcp lint` rejects them): the double em dash `——` and 「至關重要」. An English em dash becomes ，／：／（） or two sentences; "crucial / vital / essential" becomes 非常重要、很關鍵、不可或缺 or a rewrite.
- Keep numbers/dates exactly: June 2 -> 6月2日.

Glossary (use consistently)
Hanna 漢娜; Lesia 莉西雅; Michael 邁克爾; Grandma 奶奶; electronic device 電子裝置; computer device 電腦裝置; computer 電腦; desktop computer 桌上型電腦; laptop (computer) 筆記型電腦 (also called notebook 筆電); tablet 平板電腦; smartphone 智慧型手機; cell phone 手機; mobile 行動的; monitor 螢幕; keyboard 鍵盤; mouse 滑鼠; processor 處理器; computer box 主機箱; speakers 喇叭; headphones 耳機; printer 印表機; camera 相機/鏡頭(on a device: 鏡頭); trackpad 觸控板; touchscreen 觸控螢幕; battery 電池; recharge/charge 充電; cord 電線; wall outlet 牆上插座; power strip 延長線; electric power 電力; program 程式; application / app 應用程式（App）; icon 圖示; internet 網際網路; online 上網／連線; network 網路; connected 連線的; email 電子郵件; instant messages 即時訊息; email messages 電子郵件訊息; video call 視訊通話; password 密碼; privacy 隱私; stranger 陌生人; game console 遊戲主機; controller 控制器; joystick/stick 搖桿; steering wheel 方向盤; scroll 捲動; swipe 滑動; pointer 游標; keys 按鍵; arrow buttons 方向鍵; number pad 數字鍵盤; save 儲存; listening center 聆聽角; projector 投影機; remote control 遙控器; microphone 麥克風; flashlight 手電筒; calculator 計算機; ceiling fan 吊扇.
Chapter titles: 1 電子裝置（Electronic Devices）; 2 電腦（Computers）; 3 筆記型電腦（Laptops）; 4 平板電腦（Tablets）; 5 智慧型手機（Smartphones）; 6 連線的電腦（Connected Computers）; 7 遊戲裝置（Game Devices）; 8 告訴電腦要做什麼（Telling Computers What to Do）.
Source typos (keep the meaning, translate correctly): "They keyboards" = The keyboards; "have touchscreen" = have touchscreens; "smart phones" = smartphones.
- Avoid tautologies: "Email means electronic mail" → 「Email 的意思是「電子郵件」（electronic mail）。」 (do not write 電子郵件代表「電子郵件」).

## Teacher Guide formatting (TG books only: copy this section into GUIDE.md; delete it for student readers)
The PDF text arrives flat. Rebuild the page structure in Markdown instead of copying the flat lines:
- Under the chapter `##` heading: the lesson title as `###`, then each lesson block as `####` with English in parentheses, e.g. `#### 主要教學目標（Primary Focus Objectives）`, `#### 教師必備知識（What Teachers Need to Know）`, `#### 所需教材（Materials Needed）`, `#### 核心詞彙（Core Vocabulary）`, `#### 核心課程（The Core Lesson）35分鐘`. Put the `**核心問題：**` line in bold.
- Objectives, materials, vocabulary entries, answers and steps are `- ` bullets (nest with two spaces, e.g. the example sentence under its vocabulary word). One `✓` per objective: drop duplicated glyphs (`✓ ✓`), stray bullets (`•`) and repeated labels left by the PDF (a lone `AP 1.2` line after it was already named).
- Vocabulary: `**中文（english）**，名詞：定義。（第18頁）`, the example sentence and inflected forms on a nested bullet.
- Student-reader text quoted in the lesson is a `> ` blockquote (keep its subheads in bold inside the quote; a blank `>` line between paragraphs).
- Teaching-prompt labels are bold with English, followed by a full-width colon (never `——`): `**核心詞彙（CORE VOCABULARY）：**`, `**輔助說明（SUPPORT）：**`, `**字面理解題（LITERAL）：**`, `**推論題（INFERENTIAL）：**`, `**評估題（EVALUATIVE）：**`; the expected answers follow as `- ` bullets.
- Page markers from the reader margin become bold lines such as `**第18頁**`; captions or text printed in a picture become `（圖說：……）` / `（圖上文字：……）` lines.
- Tables (pacing guides, answer keys) stay Markdown tables.

