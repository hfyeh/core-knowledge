---
name: cc-photo
description: Use when a Core Knowledge book needs real photographs of real objects, places, people or historical scenes from Wikimedia Commons in the public domain or under CC0 — called from ck-redraw-sci, when a book's Markdown contains a `<!-- photo: … -->` or `<!-- photo-fix: … -->` annotation, or when the user asks to find, replace or credit such a photo.
---

# cc-photo：從 Wikimedia Commons 找可用的照片放進讀本

真實的東西（實物、地點、人物、歷史現場）用授權明確的照片，不用 AI 生成的圖。本 skill 負責：

1. 搜尋候選照片，過濾授權。
2. 下載候選照片並親眼比對。
3. 放進書本圖片資料夾，記錄來源。

腳本 `skills/cc-photo/scripts/cc_photo.py`。下面的 `cc_photo.py …` 都是指從 repo 根目錄執行 `uv run -q --with pillow python skills/cc-photo/scripts/cc_photo.py …`（需要 Pillow），每次照完整指令打，不要存成 shell 變數。

## 授權門檻（硬性）

- 只收公有領域（Public domain／PD-*）和 CC0。這兩種不需要在書中標示出處，網站上也不放出處表。
- 拒絕：
  - CC BY-SA：會要求整本書也用 SA 授權。
  - NC、ND、GFDL、fair use。
  - 沒有標授權的照片。
- 腳本在 `search` 時標出 ✓／✗，`fetch` 時向 API 再查一次；不合格的不下載。不要手動繞過。
- **找不到 PD／CC0 的合適照片**：停下來回報給使用者，附上你試過的關鍵字和最接近的候選（包括 CC BY 的）。不要自己改用 CC BY。
- **使用者同意某張 CC BY 照片時**：
  - `search` 和 `fetch` 加 `--allow-cc-by`。
  - `place` 會印出一行出處，把它接在那張照片圖說的最後，例如 `*圖 2.3：用鐵鎚把釘子打進木頭。照片：作者，[CC BY 4.0](…)，[Wikimedia Commons](…)*`。

## 輸入從哪裡來

| 來源 | 怎麼認 |
|---|---|
| ck-redraw-sci 呼叫 | 素材規劃表列出的照片（檔名、對應課文行號、圖說） |
| 書裡的新增註記 | `grep -n '<!-- photo:' <book>.md`，例如 `<!-- photo: 傳統的荷蘭風車，看得到扇葉 -->`；做完用照片和圖說取代註記 |
| 書裡的修改註記 | `grep -n '<!-- photo-fix:' <book>.md`，緊接在某張照片（和圖說）後面；照「換掉既有照片」處理，做完刪掉註記 |
| 使用者要求 | 點名要換或要加的照片 |

## 流程

候選放在工作區 `.science-pilot/<unit-slug>/photos/cand/`（已被 git 忽略）。

1. **搜尋**：每張照片試 2–4 組英文關鍵字（Commons 以英文為主），從描述具體的東西開始。
   ```sh
   uv run -q --with pillow python skills/cc-photo/scripts/cc_photo.py search "hammering a nail into wood" -n 12
   ```
   輸出每行是「✓／✗ 寬x高 | 授權 | 作者 | 檔名」。只看 ✓ 的，並挑寬度 ≥ 800 px 的照片；`fetch` 會一律縮到寬 1280 px。
2. **下載候選**：每張照片抓 2–4 個候選，key 用「檔名-字母」。
   ```sh
   … cc_photo.py fetch .science-pilot/<unit>/photos/cand hammer-a="File:….jpg" hammer-b="File:….jpg"
   ```
3. **目視挑選**：
   ```sh
   … cc_photo.py sheet .science-pilot/<unit>/photos/cand hammer-a hammer-b
   ```
   用 Read 打開 `contact.jpg`，必要時打開單張原圖。挑選標準：
   - 主題就是課文說的那個東西，而且是主角。
   - 方向正確。
   - 沒有浮水印或大片文字。
   - 沒有不適合小學生的內容。
   - 不是示意圖、地圖、標誌（那些用 SVG 畫）。
   - 人物照要是課文提到的那個人。

   都不合格就換關鍵字再找，不要將就。
4. **放進書裡**：
   ```sh
   … cc_photo.py place .science-pilot/<unit>/photos/cand hammer-b "<Subject>/<Grade>/images/<Unit_Slug>" hammer-nail.jpg \
       --caption "用鐵鎚把釘子打進木頭" --lines "L182–190"
   ```
   這一步會：
   - 複製照片。
   - 更新該資料夾的 `photos_manifest.json`（同檔名的舊紀錄會被取代）。
   - 重寫 `CREDITS.md`。

   然後在 Markdown 對應位置寫入照片和圖說：
   ```markdown
   ![鐵鎚把釘子打進木頭](images/<Unit_Slug>/hammer-nail.jpg)
   *圖 2.3：用鐵鎚把釘子打進木頭。*
   ```
   如果是註記觸發的，用這段取代 `<!-- photo: … -->`。
   - **圖號**：用「章號.序號」，插在章節中間時，把同一章後面的圖號依序加 1，不要用 2.6b 這種編號。
5. **檢查**：
   - 執行 `python3 scripts/books.py check`。
   - 在管理頁打開書，確認照片顯示、圖說正確。
   - `CREDITS.md` 和 `photos_manifest.json` 是內部紀錄（網站不顯示），用來追查每張照片的來源。

## 換掉既有照片

註記或使用者要的主題，書中可能已經有照片了（先 `grep` 書中的圖說和 `photos_manifest.json`）：

- **已經有合適的照片**：回報給使用者，不要重複加。
- **要換掉**：`place` 用**原本的檔名**。manifest 和 `CREDITS.md` 會自動取代舊紀錄，Markdown 只需要更新圖說（如果舊圖說帶 CC BY 出處，要一起刪掉）。
- **改用新檔名**：刪掉舊檔，並從 `photos_manifest.json` 移除舊紀錄，再重跑任一次 `place` 或手動更新 `CREDITS.md`。

## 常見錯誤

- 自己判斷授權：一律看 `search` 的 ✓／✗。
- 搜尋結果第一張就直接用：一定要做第 3 步目視挑選。過去出現過的錯誤有：主題不對、照片側躺、拍到的是另一個同名的東西。
- 直接抓原尺寸：`fetch` 會縮到寬 1280 px、轉正方向，並存成 JPEG。不要另外抓原檔。
