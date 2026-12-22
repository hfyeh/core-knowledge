export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-soft:#e6f5f7;--accent:#f2a28a;--sig-light:#e3a600;--sig-save:#c2407a;--sig-move:#2f7fc1;--sig-ok:#1f9e6e;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:14px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab-top .ck-ui-tabs{display:flex;flex:1 1 auto;min-width:0;gap:6px}.lab-top .ck-ui-tab{flex:1 1 0;min-width:0;white-space:nowrap;padding:8px 6px;min-height:44px}.lab-top .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-scene-wrap{position:relative;width:100%;aspect-ratio:16 / 9;min-height:280px;max-height:420px;border-radius:14px;border:1px solid var(--border);overflow:hidden;background:linear-gradient(180deg,#fff7ea 0%,#f9ebd2 58%,#e5be93 58%,#d2a16e 100%);user-select:none;touch-action:none}.lab-scene-wrap:focus{outline:3px solid var(--pri);outline-offset:2px}.lab-bg-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.lab-cloud{transform-box:fill-box;transform-origin:center}.lab-stage{position:relative;z-index:2;width:100%;height:100%;display:flex;align-items:flex-end;justify-content:center;gap:20px;padding:16px 18px 22px}.lab-laptop{position:relative;flex:0 1 64%;min-width:256px;max-width:460px;display:flex;flex-direction:column;align-items:center}.lab-lid{width:100%;background:linear-gradient(160deg,#527c82 0%,#315459 100%);border-radius:16px 16px 6px 6px;padding:10px 10px 12px;box-shadow:0 10px 22px rgba(31,52,54,0.22),inset 0 2px 2px rgba(255,255,255,0.3);border:2px solid #264347}.lab-cam{width:8px;height:8px;border-radius:50%;background:#233b3e;margin:0 auto 6px;position:relative}.lab-cam::after{content:\"\";position:absolute;inset:2px;border-radius:50%;background:#67d4a5;opacity:var(--cam-op,0.65)}.lab-screen{position:relative;width:100%;min-height:186px;border-radius:10px;background:linear-gradient(180deg,#dff5f8 0%,#eef9fb 70%,#d4ecef 100%);border:2px solid #b8dce1;display:flex;flex-direction:column;justify-content:space-between;padding:10px;overflow:hidden;box-shadow:inset 0 3px 10px rgba(31,85,92,0.12)}.lab-screen-glare{position:absolute;top:-30%;left:-20%;width:55%;height:160%;background:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,0.38) 50%,rgba(255,255,255,0) 100%);transform:rotate(22deg);pointer-events:none}.lab-app-area{position:relative;flex:1 1 auto;min-height:98px;display:flex;align-items:center;justify-content:center;padding-bottom:6px}.lab-idle-msg{text-align:center;color:var(--pri);font-weight:700;font-size:18px;line-height:1.3;background:rgba(255,255,255,0.78);padding:8px 14px;border-radius:12px;border:2px dashed #9cc7cd}.lab-app-win{width:100%;max-width:310px;background:#ffffff;border-radius:12px;border:2px solid #9cc7cd;box-shadow:0 8px 16px rgba(31,52,54,0.16);overflow:hidden;animation:labPop 0.3s ease-out}.lab-win-bar{display:flex;align-items:center;gap:6px;padding:4px 10px;background:#e6f5f7;border-bottom:1px solid #c7e0e4;font-size:14px;font-weight:700;color:var(--pri)}.lab-win-dot{width:8px;height:8px;border-radius:50%;background:#f2a28a}.lab-win-dot.g{background:#6cc997}.lab-photo-body{display:flex;align-items:center;justify-content:center;padding:6px 10px 8px;background:linear-gradient(180deg,#fff5dc 0%,#ffe6c4 100%);gap:10px}.lab-photo-svg{width:108px;height:76px;flex:0 0 auto;border-radius:8px;border:3px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,0.12)}.lab-photo-cap{font-size:18px;font-weight:800;color:#5b3b24;line-height:1.25}.lab-type-body{padding:12px 14px;min-height:76px;background:#fffefb;display:flex;align-items:center;justify-content:center}.lab-typed{font-size:24px;font-weight:800;color:var(--ink);letter-spacing:1px}.lab-caret{display:inline-block;width:3px;height:24px;background:var(--pri);vertical-align:middle;margin-left:3px}.lab-print-body{padding:10px 12px;min-height:72px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:18px;font-weight:800;color:var(--pri);background:#f5fbfc}.lab-dock{display:flex;align-items:center;justify-content:center;gap:12px;background:rgba(255,255,255,0.85);border:2px solid #c2dfe4;border-radius:14px;padding:6px 10px;box-shadow:0 4px 10px rgba(31,85,92,0.1)}.lab-icon-btn{width:72px;height:68px;border-radius:14px;border:3px solid #c4dce0;background:linear-gradient(180deg,#ffffff 0%,#eef7f8 100%);box-shadow:0 4px 0 #b3cfd4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;transition:transform 0.12s ease,border-color 0.12s ease,box-shadow 0.12s ease;touch-action:manipulation}.lab-icon-btn .emo{font-size:30px;line-height:1}.lab-icon-btn .lbl{font-size:13px;font-weight:800;color:var(--ink);line-height:1.1;white-space:nowrap}.lab-icon-btn.is-locked{opacity:0.68;cursor:not-allowed}.lab-icon-btn.is-target{border-color:var(--sig-light);box-shadow:0 4px 0 #c99200,0 0 0 3px rgba(227,166,0,0.25)}.lab-icon-btn.is-active{border-color:var(--sig-ok);background:linear-gradient(180deg,#f2fcf7 0%,#daf5e8 100%);box-shadow:0 4px 0 #1f9e6e}.lab-icon-btn.is-shake{animation:labShake 0.4s ease;border-color:#d96b52}.lab-icon-btn:active:not(.is-locked){transform:translateY(3px)}.lab-icon-btn:focus-visible{outline:3px solid var(--pri);outline-offset:2px}.lab-base{width:108%;height:18px;background:linear-gradient(180deg,#dce8ea 0%,#b4cad0 100%);border-radius:4px 4px 12px 12px;border:2px solid #8ea8ad;box-shadow:0 8px 14px rgba(31,52,54,0.22);position:relative}.lab-base::after{content:\"\";position:absolute;top:2px;left:50%;transform:translateX(-50%);width:56px;height:6px;border-radius:0 0 6px 6px;background:#92adb3}.lab-printer-wrap{position:relative;flex:0 0 156px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:4px}.lab-printer-top-slot{width:96px;height:22px;background:linear-gradient(180deg,#f7fbfc 0%,#e1edf0 100%);border:2px solid #8ba7ad;border-bottom:none;border-radius:6px 6px 0 0;transform:translateY(4px)}.lab-printer{position:relative;width:146px;height:82px;border-radius:16px 16px 12px 12px;background:linear-gradient(180deg,#fdfefe 0%,#e4eff1 65%,#c7dadf 100%);border:3px solid #7f9ba1;box-shadow:0 10px 18px rgba(31,52,54,0.22);z-index:3}.lab-printer-face{position:absolute;top:14px;left:16px;right:16px;display:flex;align-items:center;justify-content:space-between}.lab-printer-led{width:12px;height:12px;border-radius:50%;background:#1f9e6e;border:2px solid #fff;box-shadow:0 0 6px rgba(31,158,110,0.6)}.lab-printer-lbl{font-size:13px;font-weight:800;color:var(--pri)}.lab-printer-slot{position:absolute;bottom:14px;left:18px;right:18px;height:10px;border-radius:5px;background:#2f474b}.lab-paper-clip{position:relative;width:106px;height:92px;overflow:hidden;margin-top:-18px;z-index:4;pointer-events:none}.lab-paper{position:absolute;left:3px;right:3px;top:0;height:82px;background:#fffdf5;border:2px solid #b5c9cd;border-top:none;border-radius:0 0 8px 8px;box-shadow:0 6px 10px rgba(31,52,54,0.14);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;transform:translateY(-100%);padding:4px}.lab-paper-sun{font-size:28px;line-height:1}.lab-paper-txt{font-size:14px;font-weight:800;color:#3a3a3a;line-height:1.1;text-align:center}.lab-signal-layer{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5}.lab-fx{position:absolute;inset:0;pointer-events:none;z-index:6;overflow:hidden}.lab-sfx{position:absolute;left:50%;top:16%;transform:translate(-50%,0) scale(0.7);background:#fff7cf;color:#8f4d00;border:3px solid #e3a600;border-radius:999px;padding:4px 16px;font-size:22px;font-weight:900;box-shadow:0 6px 14px rgba(0,0,0,0.14);opacity:0;white-space:nowrap}.lab-sfx.is-show{animation:labSfx 1.15s ease-out forwards}.lab-hint-toast{position:absolute;left:50%;top:10px;transform:translateX(-50%);background:#fff0ea;color:#8a2c17;border:2px solid #f2a28a;border-radius:999px;padding:4px 14px;font-size:18px;font-weight:800;white-space:nowrap;z-index:7;box-shadow:0 4px 10px rgba(0,0,0,0.1)}.lab-star{position:absolute;font-size:22px;line-height:1;opacity:0;transform:translate(-50%,-50%) scale(0.5)}.lab-star.is-fly{animation:labStar 0.9s ease-out forwards}.lab-bottom{display:grid;grid-template-columns:1.35fr 1fr;gap:12px;margin-top:12px;align-items:stretch}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px}.lab-q{margin:0;font-size:20px;font-weight:800;line-height:1.35;color:var(--ink)}.lab-sub{margin:0;font-size:18px;line-height:1.4;color:var(--muted);font-weight:600}.lab-book{margin:0;padding:8px 10px;border-radius:10px;background:var(--pri-soft);border-left:4px solid var(--pri);font-size:18px;line-height:1.4;color:var(--ink);font-weight:600}.lab-choices{display:flex;flex-direction:column;gap:8px}.lab-choices .ck-ui-choice{width:100%;min-height:52px;display:flex;align-items:center;justify-content:flex-start;gap:8px;padding:8px 14px;text-align:left;white-space:nowrap}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-ops .ck-ui-op,.lab-ops .ck-ui-sec{width:100%;min-height:52px;white-space:nowrap}.lab-ctrl .ck-ui-nav{margin-top:auto;display:flex;gap:8px;padding-top:8px}.lab-ctrl .ck-ui-prev,.lab-ctrl .ck-ui-next{flex:1 1 0;min-height:52px;white-space:nowrap}@keyframes labPop{0%{transform:scale(0.84);opacity:0}100%{transform:scale(1);opacity:1}}@keyframes labShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}@keyframes labSfx{0%{opacity:0;transform:translate(-50%,8px) scale(0.7)}20%{opacity:1;transform:translate(-50%,-6px) scale(1.12)}75%{opacity:1;transform:translate(-50%,-14px) scale(1)}100%{opacity:0;transform:translate(-50%,-26px) scale(0.95)}}@keyframes labStar{0%{opacity:1;transform:translate(-50%,-50%) scale(0.6)}100%{opacity:0;transform:translate(calc(-50%+var(--dx,0px)),calc(-50%+var(--dy,-40px))) scale(1.2)}}@media (max-width:559px){.lab-bottom{grid-template-columns:1fr}}@media (max-width:520px){.lab{padding:10px}.lab-top .ck-ui-tab{font-size:12px;padding:6px 4px;min-height:40px}.lab-scene-wrap{aspect-ratio:auto;min-height:360px;max-height:none}.lab-stage{flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:12px 10px 14px}.lab-laptop{flex:0 0 auto;width:100%;min-width:0}.lab-dock{gap:6px;padding:5px 6px}.lab-icon-btn{width:68px;height:64px}.lab-printer-wrap{flex:0 0 auto;flex-direction:row;align-items:center;gap:10px;width:100%;justify-content:center}.lab-printer-top-slot{display:none}.lab-paper-clip{margin-top:0;height:82px}.lab-idle-msg{font-size:15px}.lab-photo-cap{font-size:15px}.lab-typed{font-size:20px}.lab-print-body{font-size:15px}.lab-q{font-size:18px}.lab-sub,.lab-book{font-size:16px}}@media (prefers-reduced-motion:reduce){.lab-icon-btn.is-shake{animation:none}.lab-star{display:none}.lab-sfx.is-show{animation:none;opacity:1;transform:translate(-50%,0) scale(1)}}";
export const html = "<div class=\"lab\" data-lab=\"L2_click_icons\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step-tab=\"1\" role=\"tab\" aria-selected=\"true\">① 看照片</button><button type=\"button\" class=\"ck-ui-tab\" data-step-tab=\"2\" role=\"tab\" aria-selected=\"false\">② 來打字</button><button type=\"button\" class=\"ck-ui-tab\" data-step-tab=\"3\" role=\"tab\" aria-selected=\"false\">③ 印出來</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"開啟聲音\" title=\"開啟聲音\">🔊</button></div><div class=\"lab-scene-wrap\" tabindex=\"0\" aria-label=\"書桌上的筆記型電腦與印表機互動場景\"><svg class=\"lab-bg-svg\" viewBox=\"0 0 800 450\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><rect x=\"44\" y=\"28\" width=\"150\" height=\"122\" rx=\"14\" fill=\"#c9eef9\" stroke=\"#d8b996\" stroke-width=\"10\"/><line x1=\"119\" y1=\"28\" x2=\"119\" y2=\"150\" stroke=\"#d8b996\" stroke-width=\"6\"/><line x1=\"44\" y1=\"89\" x2=\"194\" y2=\"89\" stroke=\"#d8b996\" stroke-width=\"6\"/><g class=\"lab-cloud\" data-cloud><ellipse cx=\"86\" cy=\"62\" rx=\"22\" ry=\"11\" fill=\"#ffffff\" opacity=\"0.9\"/><circle cx=\"76\" cy=\"57\" r=\"10\" fill=\"#ffffff\" opacity=\"0.9\"/><circle cx=\"94\" cy=\"55\" r=\"12\" fill=\"#ffffff\" opacity=\"0.9\"/></g><circle cx=\"158\" cy=\"56\" r=\"16\" fill=\"#ffd966\" opacity=\"0.9\"/><rect x=\"650\" y=\"54\" width=\"104\" height=\"72\" rx=\"10\" fill=\"#fff2df\" stroke=\"#e4c3a1\" stroke-width=\"5\"/><circle cx=\"702\" cy=\"90\" r=\"18\" fill=\"#f7c6b5\"/><rect x=\"0\" y=\"261\" width=\"800\" height=\"8\" fill=\"#c99563\" opacity=\"0.6\"/><path d=\"M26 244 h38 l-6 36 h-26 z\" fill=\"#f2a28a\"/><ellipse cx=\"45\" cy=\"236\" rx=\"14\" ry=\"18\" fill=\"#6ab586\"/><ellipse cx=\"33\" cy=\"240\" rx=\"10\" ry=\"13\" fill=\"#82c99b\" transform=\"rotate(-24 33 240)\"/></svg><div class=\"lab-stage\"><div class=\"lab-laptop\"><div class=\"lab-lid\"><div class=\"lab-cam\"></div><div class=\"lab-screen\"><div class=\"lab-screen-glare\"></div><div class=\"lab-app-area\" data-app-area></div><div class=\"lab-dock\" role=\"group\" aria-label=\"應用程式圖示\"><div class=\"lab-icon-btn\" role=\"button\" tabindex=\"0\" data-app=\"photo\" aria-label=\"微笑圖示 照片\"><span class=\"emo\" aria-hidden=\"true\">😊</span><span class=\"lbl\">照片</span></div><div class=\"lab-icon-btn\" role=\"button\" tabindex=\"0\" data-app=\"type\" aria-label=\"紙張圖示 打字\"><span class=\"emo\" aria-hidden=\"true\">📄</span><span class=\"lbl\">打字</span></div><div class=\"lab-icon-btn\" role=\"button\" tabindex=\"0\" data-app=\"print\" aria-label=\"印表機圖示 列印\"><span class=\"emo\" aria-hidden=\"true\">🖨️</span><span class=\"lbl\">列印</span></div></div></div></div><div class=\"lab-base\"></div></div><div class=\"lab-printer-wrap\"><div class=\"lab-printer-top-slot\"></div><div class=\"lab-printer\"><div class=\"lab-printer-face\"><span class=\"lab-printer-lbl\">印表機</span><span class=\"lab-printer-led\" data-led></span></div><div class=\"lab-printer-slot\"></div></div><div class=\"lab-paper-clip\"><div class=\"lab-paper\" data-paper><span class=\"lab-paper-sun\" aria-hidden=\"true\">☀️</span><span class=\"lab-paper-txt\">早安！奶奶</span></div></div></div></div><svg class=\"lab-signal-layer\" viewBox=\"0 0 800 450\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path data-sig-path d=\"M 465 300 Q 545 268 625 292\" fill=\"none\" stroke=\"#e3a600\" stroke-width=\"5\" stroke-dasharray=\"10 10\" opacity=\"0\"/><circle data-sig-dot=\"0\" r=\"8\" fill=\"#e3a600\" opacity=\"0\"/><circle data-sig-dot=\"1\" r=\"7\" fill=\"#fff3b0\" opacity=\"0\"/><circle data-sig-dot=\"2\" r=\"8\" fill=\"#c2407a\" opacity=\"0\"/></svg><div class=\"lab-fx\" data-fx><div class=\"lab-sfx\" data-sfx>叮！</div></div><div class=\"lab-hint-toast\" data-hint hidden></div></div><div class=\"lab-bottom\"><div class=\"lab-card lab-msg\" data-msg-card></div><div class=\"lab-card lab-ctrl\"><div class=\"lab-ops\" data-ops></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
const STEPS = [
  {
    id: 1,
    target: 'photo',
    q: '點哪一個圖示，會打開照片？',
    choices: ['😊 微笑圖示', '📄 紙張圖示', '🖨️ 印表機圖示'],
    answerIdx: 0,
    actPrompt: '點筆電上的 😊 微笑圖示！',
    wrongHint: '再找找微笑圖示！',
    doneTitle: '點微笑圖示，照片就打開了！',
    book: '課本說：點擊微笑圖示會顯示筆記型電腦上的照片。',
    sfx: '叮！'
  },
  {
    id: 2,
    target: 'type',
    q: '想在電腦上打字，要點哪一個圖示？',
    choices: ['😊 微笑圖示', '📄 紙張圖示', '🖨️ 印表機圖示'],
    answerIdx: 1,
    actPrompt: '點筆電上的 📄 紙張圖示！',
    wrongHint: '再找找紙張圖示！',
    doneTitle: '點紙張圖示，打字程式就打開了！',
    book: '課本說：紙張圖示會打開用來打字的程式。',
    sfx: '噠噠噠！'
  },
  {
    id: 3,
    target: 'print',
    q: '要把畫印在紙上，要點哪一個圖示？',
    choices: ['😊 微笑圖示', '📄 紙張圖示', '🖨️ 印表機圖示'],
    answerIdx: 2,
    actPrompt: '點筆電上的 🖨️ 印表機圖示！',
    wrongHint: '再找找印表機圖示！',
    doneTitle: '點印表機圖示，紙就印出來了！',
    book: '課本說：印表機圖示會讓電腦把資訊傳送給印表機，印表機就會把資訊列印在紙上。',
    sfx: '唰～'
  }
];

const TYPE_TEXT = '早安！奶奶';

export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const scene = root.querySelector('.lab-scene-wrap');
  const tabBtns = Array.from(root.querySelectorAll('[data-step-tab]'));
  const muteBtn = root.querySelector('[data-mute]');
  const appArea = root.querySelector('[data-app-area]');
  const iconBtns = Array.from(root.querySelectorAll('[data-app]'));
  const msgCard = root.querySelector('[data-msg-card]');
  const opsBox = root.querySelector('[data-ops]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const paper = root.querySelector('[data-paper]');
  const led = root.querySelector('[data-led]');
  const cloud = root.querySelector('[data-cloud]');
  const sfxEl = root.querySelector('[data-sfx]');
  const fxEl = root.querySelector('[data-fx]');
  const hintEl = root.querySelector('[data-hint]');
  const sigPath = root.querySelector('[data-sig-path]');
  const sigDots = Array.from(root.querySelectorAll('[data-sig-dot]'));

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = {
    step: 1,
    phase: 'guess',
    guessed: false,
    guessIdx: null,
    openedApp: null,
    printed: false
  };

  let clock = 0;
  let typingActive = false;
  let typingTimer = 0;
  let typedCount = 0;
  let printActive = false;
  let printProgress = 0;
  let hintTimer = 0;
  let sfxReset = 0;
  let activeNodes = [];

  function stopAudio() {
    activeNodes.forEach((n) => {
      try { n.stop(); } catch (_) {}
    });
    activeNodes = [];
  }

  function playTone(freq, dur, type, vol, startDelay) {
    const a = ctx.audio;
    if (!a || !a.enabled || !a.context) return;
    const ac = a.context;
    const t0 = ac.currentTime + (startDelay || 0);
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol || 0.08, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
    activeNodes.push(osc);
  }

  function playDing() {
    playTone(880, 0.22, 'triangle', 0.1, 0);
    playTone(1318, 0.32, 'sine', 0.08, 0.08);
  }

  function playWrong() {
    playTone(260, 0.14, 'square', 0.04, 0);
    playTone(210, 0.16, 'square', 0.04, 0.12);
  }

  function playKeyClick() {
    playTone(620 + Math.random() * 140, 0.05, 'triangle', 0.05, 0);
  }

  function playPrintWhoosh() {
    playTone(220, 0.45, 'sine', 0.05, 0);
    playTone(330, 0.35, 'triangle', 0.04, 0.22);
    playTone(523, 0.25, 'sine', 0.06, 0.65);
  }

  function updateMuteUI() {
    const on = Boolean(ctx.audio && ctx.audio.enabled);
    muteBtn.textContent = on ? '🔊' : '🔇';
    const label = on ? '開啟聲音' : '已靜音';
    muteBtn.setAttribute('aria-label', label);
    muteBtn.title = label;
  }

  function showHint(text) {
    hintEl.textContent = text;
    hintEl.hidden = false;
    hintTimer = 1400;
  }

  function showSfx(text) {
    sfxEl.textContent = text;
    sfxEl.classList.remove('is-show');
    void sfxEl.offsetWidth;
    sfxEl.classList.add('is-show');
    sfxReset = 1200;
  }

  function spawnStars() {
    if (reduced) return;
    fxEl.querySelectorAll('.lab-star').forEach((s) => s.remove());
    const emojis = ['⭐', '✨', '🌟', '🎉', '💫'];
    for (let i = 0; i < 7; i++) {
      const sp = document.createElement('span');
      sp.className = 'lab-star is-fly';
      sp.textContent = emojis[i % emojis.length];
      sp.style.left = (28 + Math.random() * 34) + '%';
      sp.style.top = (36 + Math.random() * 20) + '%';
      sp.style.setProperty('--dx', ((Math.random() - 0.5) * 90).toFixed(0) + 'px');
      sp.style.setProperty('--dy', (-35 - Math.random() * 55).toFixed(0) + 'px');
      fxEl.appendChild(sp);
    }
  }

  function renderAppWindow() {
    if (!state.openedApp) {
      const msg = state.phase === 'guess' ? '先猜猜看，再點圖示！' : STEPS[state.step - 1].actPrompt;
      appArea.innerHTML = `<div class="lab-idle-msg">${msg}</div>`;
      return;
    }
    if (state.openedApp === 'photo') {
      appArea.innerHTML = `
        <div class="lab-app-win">
          <div class="lab-win-bar"><span class="lab-win-dot"></span><span class="lab-win-dot g"></span><span>照片</span></div>
          <div class="lab-photo-body">
            <svg class="lab-photo-svg" viewBox="0 0 110 78" aria-label="可愛的家庭小貓照片">
              <rect width="110" height="78" fill="#ffe7c7"/>
              <rect y="56" width="110" height="22" fill="#9fd1a8"/>
              <circle cx="88" cy="18" r="10" fill="#ffd966"/>
              <ellipse cx="54" cy="54" rx="22" ry="15" fill="#f29f6d"/>
              <circle cx="54" cy="36" r="15" fill="#f29f6d"/>
              <polygon points="41,28 43,15 51,24" fill="#f29f6d"/>
              <polygon points="67,28 65,15 57,24" fill="#f29f6d"/>
              <circle cx="48" cy="35" r="2.2" fill="#2d2017"/>
              <circle cx="60" cy="35" r="2.2" fill="#2d2017"/>
              <polygon points="54,39 51,42 57,42" fill="#d96b6b"/>
              <path d="M51 44 q3 3 6 0" fill="none" stroke="#2d2017" stroke-width="1.6" stroke-linecap="round"/>
              <path d="M74 52 q12 -8 10 4" fill="none" stroke="#f29f6d" stroke-width="5" stroke-linecap="round"/>
            </svg>
            <div class="lab-photo-cap">可愛的<br>小貓！</div>
          </div>
        </div>`;
      return;
    }
    if (state.openedApp === 'type') {
      const shown = TYPE_TEXT.slice(0, typedCount);
      appArea.innerHTML = `
        <div class="lab-app-win">
          <div class="lab-win-bar"><span class="lab-win-dot"></span><span class="lab-win-dot g"></span><span>打字程式</span></div>
          <div class="lab-type-body">
            <span class="lab-typed">${shown}<span class="lab-caret" data-caret></span></span>
          </div>
        </div>`;
      return;
    }
    if (state.openedApp === 'print') {
      const txt = state.printed ? '印好了！' : '傳送給印表機……';
      appArea.innerHTML = `
        <div class="lab-app-win">
          <div class="lab-win-bar"><span class="lab-win-dot"></span><span class="lab-win-dot g"></span><span>列印</span></div>
          <div class="lab-print-body"><span>🖨️</span><span>${txt}</span></div>
        </div>`;
    }
  }

  function renderCards() {
    const cfg = STEPS[state.step - 1];
    tabBtns.forEach((btn) => {
      const n = Number(btn.getAttribute('data-step-tab'));
      const active = n === state.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    iconBtns.forEach((btn) => {
      const app = btn.getAttribute('data-app');
      btn.classList.toggle('is-locked', state.phase === 'guess');
      btn.classList.toggle('is-target', state.phase === 'act' && app === cfg.target);
      btn.classList.toggle('is-active', state.openedApp === app);
    });

    if (state.phase === 'guess') {
      const btnsHtml = cfg.choices.map((label, i) => {
        const sel = state.guessIdx === i ? ' is-selected' : '';
        return `<button type="button" class="ck-ui-choice${sel}" data-choice="${i}">${label}</button>`;
      }).join('');
      msgCard.innerHTML = `<p class="lab-q">${cfg.q}</p><div class="lab-choices">${btnsHtml}</div>`;
      opsBox.innerHTML = '';
    } else if (state.phase === 'act') {
      const ok = state.guessIdx === cfg.answerIdx;
      const fb = ok ? '猜對了！' : '沒關係，試試看！';
      msgCard.innerHTML = `<p class="lab-q">${fb}</p><p class="lab-sub">${cfg.actPrompt}</p>`;
      opsBox.innerHTML = `<button type="button" class="ck-ui-op" data-demo>示範</button>`;
    } else {
      const ok = state.guessIdx === cfg.answerIdx;
      const fb = ok ? '你猜對了！' : '現在知道囉！';
      msgCard.innerHTML = `<p class="lab-q">${fb} ${cfg.doneTitle}</p><p class="lab-book">${cfg.book}</p>`;
      opsBox.innerHTML = `<button type="button" class="ck-ui-sec" data-retry>再試一次</button>`;
    }

    prevBtn.disabled = state.step <= 1;
    nextBtn.disabled = state.step >= 3;

    msgCard.querySelectorAll('[data-choice]').forEach((b) => {
      b.addEventListener('click', () => {
        if (state.phase !== 'guess') return;
        state.guessIdx = Number(b.getAttribute('data-choice'));
        state.guessed = true;
        state.phase = 'act';
        playTone(520, 0.08, 'triangle', 0.06, 0);
        renderAll();
      }, { signal: ctx.signal });
    });

    const demoBtn = opsBox.querySelector('[data-demo]');
    if (demoBtn) {
      demoBtn.addEventListener('click', () => runDemo(), { signal: ctx.signal });
    }
    const retryBtn = opsBox.querySelector('[data-retry]');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        setStep(state.step);
      }, { signal: ctx.signal });
    }
  }

  function renderAll() {
    renderCards();
    renderAppWindow();
  }

  function triggerCorrect(app) {
    const cfg = STEPS[state.step - 1];
    state.openedApp = app;
    if (app === 'photo') {
      state.phase = 'done';
      playDing();
      showSfx(cfg.sfx);
      spawnStars();
      renderAll();
      return;
    }
    if (app === 'type') {
      typedCount = 0;
      typingActive = true;
      typingTimer = 0;
      state.phase = 'done';
      showSfx(cfg.sfx);
      renderAll();
      return;
    }
    if (app === 'print') {
      printActive = true;
      printProgress = 0;
      state.printed = false;
      state.phase = 'done';
      playPrintWhoosh();
      showSfx(cfg.sfx);
      renderAll();
    }
  }

  function handleIconClick(app, el) {
    if (state.phase === 'guess') {
      showHint('先回答下面的問題！');
      return;
    }
    const cfg = STEPS[state.step - 1];
    if (app !== cfg.target) {
      el.classList.remove('is-shake');
      void el.offsetWidth;
      el.classList.add('is-shake');
      playWrong();
      showHint(cfg.wrongHint);
      return;
    }
    triggerCorrect(app);
  }

  function runDemo() {
    const cfg = STEPS[state.step - 1];
    if (state.phase === 'guess') {
      state.guessIdx = cfg.answerIdx;
      state.guessed = true;
      state.phase = 'act';
    }
    triggerCorrect(cfg.target);
  }

  function setStep(n) {
    const clamped = Math.max(1, Math.min(3, Number(n) || 1));
    state.step = clamped;
    state.phase = 'guess';
    state.guessed = false;
    state.guessIdx = null;
    state.openedApp = null;
    state.printed = false;
    typingActive = false;
    printActive = false;
    printProgress = 0;
    typedCount = 0;
    hintEl.hidden = true;
    paper.style.transform = 'translateY(-100%)';
    sigPath.setAttribute('opacity', '0');
    sigDots.forEach((d) => d.setAttribute('opacity', '0'));
    renderAll();
  }

  function applyPoster() {
    state.step = 3;
    state.phase = 'done';
    state.guessed = true;
    state.guessIdx = 2;
    state.openedApp = 'print';
    state.printed = true;
    printActive = false;
    printProgress = 0.85;
    paper.style.transform = 'translateY(0%)';
    sigPath.setAttribute('opacity', '0.8');
    renderAll();
    placeSignalDots(0.55);
  }

  function placeSignalDots(baseT) {
    const len = sigPath.getTotalLength();
    sigDots.forEach((dot, i) => {
      const t = (baseT + i * 0.24) % 1;
      const pt = sigPath.getPointAtLength(t * len);
      dot.setAttribute('cx', pt.x.toFixed(1));
      dot.setAttribute('cy', pt.y.toFixed(1));
      dot.setAttribute('opacity', '1');
    });
  }

  function reset() {
    setStep(1);
  }

  function destroy() {
    stopAudio();
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setStep(Number(btn.getAttribute('data-step-tab')));
    }, { signal: ctx.signal });
  });

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) setStep(state.step - 1);
  }, { signal: ctx.signal });

  nextBtn.addEventListener('click', () => {
    if (state.step < 3) setStep(state.step + 1);
  }, { signal: ctx.signal });

  muteBtn.addEventListener('click', () => {
    if (!ctx.audio) return;
    ctx.audio.setEnabled(!ctx.audio.enabled);
    updateMuteUI();
  }, { signal: ctx.signal });

  iconBtns.forEach((btn) => {
    const app = btn.getAttribute('data-app');
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      handleIconClick(app, btn);
    }, { signal: ctx.signal });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleIconClick(app, btn);
      }
    }, { signal: ctx.signal });
  });

  scene.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (e.target && e.target.matches('[data-app]')) return;
      e.preventDefault();
      if (state.phase === 'act') runDemo();
    }
  }, { signal: ctx.signal });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const active = root.activeElement || document.activeElement;
    if (active && (active.tagName === 'BUTTON' || active.matches('[data-app]'))) return;
    if (state.phase === 'act') {
      e.preventDefault();
      runDemo();
    }
  }, { signal: ctx.signal });

  ctx.onTick((dt) => {
    clock += dt;
    if (!reduced) {
      const drift = Math.sin(clock * 0.0005) * 8;
      cloud.style.transform = `translateX(${drift.toFixed(1)}px)`;
      lab.style.setProperty('--cam-op', (0.55 + Math.sin(clock * 0.003) * 0.25).toFixed(2));
      led.style.opacity = String(0.65 + Math.sin(clock * 0.005) * 0.35);
    }

    if (hintTimer > 0) {
      hintTimer -= dt;
      if (hintTimer <= 0) hintEl.hidden = true;
    }
    if (sfxReset > 0) {
      sfxReset -= dt;
      if (sfxReset <= 0) sfxEl.classList.remove('is-show');
    }

    if (typingActive) {
      typingTimer += dt;
      if (typingTimer >= 220) {
        typingTimer = 0;
        typedCount += 1;
        playKeyClick();
        renderAppWindow();
        if (typedCount >= TYPE_TEXT.length) {
          typingActive = false;
        }
      }
    }

    if (printActive) {
      printProgress = Math.min(1, printProgress + dt / 1500);
      paper.style.transform = `translateY(${(-100 + printProgress * 100).toFixed(1)}%)`;
      sigPath.setAttribute('opacity', '0.85');
      placeSignalDots(printProgress * 1.6);
      if (printProgress >= 1) {
        printActive = false;
        state.printed = true;
        sigDots.forEach((d) => d.setAttribute('opacity', '0'));
        sigPath.setAttribute('opacity', '0');
        renderAppWindow();
      }
    }
  });

  (window.__labs ||= {})['L2_click_icons'] = {
    setStep: (n) => setStep(n),
    setParam: (k, v) => {
      if (k === 'step') setStep(v);
      if (k === 'printed') {
        state.printed = Boolean(v);
        paper.style.transform = state.printed ? 'translateY(0%)' : 'translateY(-100%)';
        renderAppWindow();
      }
    },
    run: () => runDemo(),
    state: () => ({
      step: state.step,
      phase: state.phase,
      guessed: state.guessed,
      guessIdx: state.guessIdx,
      openedApp: state.openedApp,
      printed: state.printed
    })
  };

  updateMuteUI();
  if (ctx.shot === 'poster') {
    applyPoster();
  } else {
    renderAll();
  }

  return { reset, destroy };
}
