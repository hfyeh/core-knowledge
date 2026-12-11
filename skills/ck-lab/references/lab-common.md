# 共用規格：互動實驗（所有實驗都適用）

<!-- Agent: fill every 〔…〕 placeholder before pasting; send this file after the lab's own brief. -->

你在幫台灣小學〔年級〕學生（〔年齡〕歲）的自然課本《〔書名〕》做互動實驗。這個實驗會**直接嵌在課本網頁的正文裡**（內容欄寬約 320–800 px），由老師在課堂上帶著全班一步一步操作，學生在家也能自己照步驟做。

## 一、教學設計：老師主導、一步一步

0. **按鈕：只用共用 class，不要自己寫按鈕樣式**。課本網頁已經提供按鈕樣式（和網站一致），你的 CSS 只能給按鈕排版（flex、寬度、間距），不可以設定按鈕的背景、文字顏色、邊框、圓角、字體、陰影。每個 `<button>` 都要掛一個 class：
   - 步驟分頁：外層容器加 `ck-ui-tabs`，每個分頁 `ck-ui-tab`；目前步驟加 `is-active`。
   - 猜測選項：`ck-ui-choice`；選中的加 `is-selected`。
   - 操作按鈕（示範、放手、輕輕丟、微風……）：`ck-ui-op`；同一組裡目前選中的加 `is-on`。
   - 次要按鈕（再試一次、慢動作再看一次）：`ck-ui-sec`。
   - 「← 上一步」：`ck-ui-prev`；「下一步 →」：`ck-ui-next`；兩個放在同一個 `<div class="ck-ui-nav">` 裡。
   - 靜音鈕 🔊／🔇：`ck-ui-icon`。
   - 停用一律用 `disabled` 屬性。
   - 位置：場景下方左邊是訊息卡（問題、猜測選項、結果、課本引文），右邊是控制卡，由上到下：操作按鈕 → 次要按鈕 → `ck-ui-nav`。所以「下一步 →」永遠在整個實驗的右下角。寬度 < 560 px 時訊息卡在上、控制卡在下。
   - **先猜之前**：控制卡不顯示操作按鈕（包括「示範」），場景也不接受拖拉；導覽列照常顯示。
1. **步驟列**：實驗最上方是步驟列「① ② ③」（每個步驟一個短標題，例如「① 慢慢滾」「② 用力丟」「③ 兩顆球對撞」），下面有「上一步」「下一步」按鈕。步驟由使用者推進，不會自動跳。
2. **每一步都是同一個節奏**：
   - **先猜**：一句問題＋2–3 個大按鈕選項（圖示＋短字）。
   - **動手**：學生直接在場景上拖、拉、放、甩、按（每一步只有一個主要動作）。也有一個「示範」按鈕，讓老師一鍵做出標準動作。
   - **看結果**：一句話說他猜對沒有，再一句話說看到的改變，最後一句「課本說」連回課文的結論。
   - 「再試一次」：同一步可以重做。
3. **場景裡只放這一步需要的東西**。不要讓學生自由新增物件、不要沙盒、不要一堆參數滑桿。
4. **留下比較的記號**：同一個實驗做好幾次時，把每次結果留在畫面上（例如彩色小旗子、淡淡的虛影、地上的記號，旁邊寫「慢」「快」或①②），讓學生一眼比較。換步驟時記號保留到實驗重置為止（除非該步驟規格另有說明）。
5. **慢動作再看一次**：有碰撞的步驟，結果出來後提供「慢動作再看一次」按鈕，以約 1/4 速度重播剛剛的過程。
6. **文字要對得上畫面**：提示裡提到的按鈕名稱，畫面上一定要有那個按鈕；「看結果」那句話要直接回答「先猜」的問題。
7. **能量長條的規則**：
   - 能量傳出去時，長條降到剩下的量，並在剛剛的最高點留一條淡色的「最高記號」，直到下一次動作才清掉，讓學生看出「剛剛有多少、現在剩多少」。
   - 長條要擺在擁有那個能量的東西旁邊（例如電的長條在插座旁、光和熱在燈旁）。不屬於這個場景的能量不要放長條。
   - 東西離開畫面以後，就不再產生聲音、熱或碰撞。
   - 能量會變成聲音和熱的地方（碰撞、摩擦），兩種都要畫出來。
8. **標記不可以互相重疊**：結果標籤、旗子、擬聲字放不下時換行或錯開，窄螢幕也要檢查。

## 二、〔年級〕用語（硬性）

- 畫面上不出現：公式、平方、比例、「幾倍」、百分比、小數、分數、數值讀數；單位 J、W、m/s、kg、公尺、公分、度（°）、°C。可以出現「數數」的數字（例如「倒了 7 支」「亮了 3 間房子」）。
- 只用「比較」：比較高、比較快、倒比較多、聲音比較大、坑比較深。高度用身體或生活參照：「到膝蓋」「到腰」「到頭頂」「比頭還高」。
- 每個畫面狀態最多 2–3 句短句，每句盡量不超過 20 個字。不要紀錄表、不要說明長文、不要「科學小知識」框。
- 用詞只用課文的詞：〔課文用詞，例如：改變、能量、運動的能量、儲存的能量、聲音、光、熱、電能、能量傳遞、能量轉換〕。不要出現課文沒教的術語：〔例如：動能、位能、動量、效率、摩擦力、守恆〕。
- 語氣是對小朋友說話：「你覺得會怎樣？」「再試一次！」。
- 圖中若必須出現英文，一律寫成「中文（English）」。

## 三、視覺：要像一本好看的兒童科普繪本

這一點很重要。上一版的實驗教學正確，但畫面太陽春。請把力氣花在畫面上：

- **場景有背景**：戶外用天空漸層、遠山或樹、地面質感；室內用牆面、地板、窗戶、燈光。背景淡一點，主角清楚。
- **物體有立體感**：漸層、高光、柔和的投影；材質要看得出來（木紋、金屬反光、橡膠、玻璃透明感）。
- **場景會「呼吸」**：待機時有細微的動態（雲慢慢飄、葉子輕晃、燈光微閃、小朋友眨眼）。
- **動作要有回饋**：
  - 撞擊時：閃一下、粒子（灰塵、木屑、沙粒、水花）、畫面輕微震動（大小依撞擊大小）。
  - 擬聲字（「砰」「咚！」「磅！」「匡啷！」）在撞擊點彈出放大再淡出，字的大小依撞擊大小。
  - 移動時有淡淡的速度線，愈快愈長。
- **能量看得見**：
  - 能量長條：只有顏色、圖示和長短，不標數字。
  - 能量轉移或轉換時，有一串發亮的小光點沿著箭頭從一個東西流到另一個東西（光點顏色＝能量顏色）。
- **字大、按鈕大**：場景裡的字至少 14 CSS px；按鈕高至少 44 px；窄螢幕也一樣。
- **配色**：
  - 頁面：卡片白 `#ffffff`、淡底 `#f4f8f8`、邊框 `#d7e6e8`、圓角 14px、深色字 `#1f3436`、次要字 `#5e7376`、主色 `#1f555c`、淡主色 `#e6f5f7`、強調 `#f2a28a`。
  - 能量顏色（全套統一）：運動 `#2f7fc1`（箭頭／速度線）、聲音 `#8a5cc2`（聲波弧線）、光 `#e3a600`（光芒）、熱 `#e0603a`（波浪熱氣）、電 `#1f9e6e`（閃電）、儲存 `#c2407a`（電池／彈簧）。
  - 字體：`system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`。不要載入外部字體。

## 四、版面

- 容器寬 320–800 px 都要好看：
  - 寬 ≥ 560 px：步驟列 → 場景 → 下方「猜／結果」區與按鈕列（可左右兩欄）。
  - 寬 < 560 px：全部直向排列；場景內的物體和字要依寬度重新排版，不可以只是整張縮小到看不清。
- canvas 寬度＝容器寬度，高度用寬高比算（各實驗規格會寫），最小 240 px、最大 520 px。用 ResizeObserver 監看容器，寬度改變時重新排版。
- 不可以出現水平捲軸；不要用 `vh` 單位、`position: fixed/sticky`、`backdrop-filter`。
- canvas 要處理 devicePixelRatio（上限 2）：`canvas.width = cssW*dpr` 並 `setTransform(dpr,0,0,dpr,0,0)`。

## 五、技術契約（一定要照做，否則無法嵌入課本）

檔案是一個 HTML，結構**必須**長這樣（三個標記一個都不能少）：

```html
<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>實驗名稱</title>
<style data-lab-css>
/* 所有 CSS。CSS 變數定義在最外層 .lab 上，不要用 :root、html、body 選擇器 */
</style>
</head>
<body>
<template data-lab-html>
  <div class="lab"> ……實驗的 HTML…… </div>
</template>
<script type="module" data-lab-js>
export function mount(root, ctx) {
  // root：放實驗 HTML 的容器（在課本網頁裡是 Shadow DOM）。
  // 一律用 root.querySelector()，不可以用 document.querySelector / getElementById。
  // ……
  return { reset, destroy };
}
</script>
<script type="module" data-dev-bootstrap>
import { bootstrapDevLab } from '../../../site/lab-dev-harness.js';
bootstrapDevLab({ matter: false, matterUrl: '../../../site/vendor/matter.min.js' });
</script>
</body>
</html>
```

`ctx` 提供：
- `ctx.signal`：AbortSignal。**所有** addEventListener 都要加 `{ signal: ctx.signal }`。
- `ctx.onTick(fn)`：註冊每一幀的更新函式，`fn(dt)`，dt 固定約 16.67 ms。**動畫只能用這個**，不要自己呼叫 requestAnimationFrame、setInterval。
- `ctx.audio`：`ctx.audio.context` 是共用的 AudioContext（可能是 null，null 時就不出聲），`ctx.audio.enabled` 是否開聲音，`ctx.audio.setEnabled(bool)` 切換。音效用 Web Audio 即時合成（不要音檔），音量和音高跟著撞擊大小變。畫面上要有靜音鈕（🔊／🔇），按了呼叫 `ctx.audio.setEnabled`。
- `ctx.Matter`：只有規格說要用 Matter.js 時才有（那時 dev-bootstrap 寫 `matter: true`）。不要自己載入 Matter.js、不要用 `Matter.Runner`、`Matter.Render`；物理在 `ctx.onTick` 裡用 `Engine.update(engine, 1000/120)` 跑兩次。建立 `Matter.Mouse` 後要移除滾輪攔截：`mouse.element.removeEventListener('wheel', mouse.mousewheel)`（mousewheel、DOMMouseScroll 也要）。
- `ctx.shot`：字串。等於 `'poster'` 時，掛載後直接把畫面停在一個最有代表性、最好看的瞬間（例如撞擊正在發生、光點在流動），用來截預覽圖。
- 回傳的 `reset()` 讓實驗回到步驟 ①、清掉所有記號；`destroy()` 停止聲音、清掉 Matter 引擎。

其他：
- Pointer Events（pointerdown/move/up + setPointerCapture），手機觸控也能拖。canvas 設 `touch-action: none`。
- 鍵盤：所有按鈕可 Tab 聚焦；場景主要動作有鍵盤替代（各規格會寫）。canvas 設 `tabindex="0"` 和 `aria-label`。
- `prefers-reduced-motion: reduce` 時：關掉震動、閃光和大部分粒子，物理動畫照跑。
- 物理在程式裡照真實公式算（規格會給數值），畫面只呈現比較結果。固定步長，結果穩定可重複。
- 測試掛鉤（必須）：`(window.__labs ||= {})['實驗代號'] = { setStep(n), setParam(key, value), run(), state() }`。
  - `setStep(n)`：跳到第 n 步（從 1 開始）。
  - `run()`：在目前步驟做「示範」動作。
  - `state()`：回傳目前狀態的純 JSON（各規格會列欄位，至少有 `step`、`phase`）。
- 自己的程式碼（CSS＋HTML＋JS）**不超過約 75 KB**，請寫得精簡：幾乎不寫註解、共用繪圖函式（例如畫圓角、漸層球、粒子、擬聲字、光點流動各寫一個通用函式），不要重複的程式碼。不要任何外部資源（圖片、字體、CDN）。
- 程式碼和註解用英文，畫面文字用繁體中文。

## 六、輸出格式

只輸出**一個** ```html fenced code block，裡面是完整檔案，從 `<!doctype html>` 到 `</html>`，不省略任何一行、不用 `...`。不要用 Canvas（畫布）功能、不要分多個檔案、程式碼前後不要長篇解說。
