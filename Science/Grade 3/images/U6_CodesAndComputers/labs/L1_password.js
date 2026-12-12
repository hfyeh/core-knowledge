export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--line:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-bg:#e6f5f7;--acc:#f2a28a;--ok:#1f8a52;--ok-bg:#e7f6ee;--bad:#c93b3b;--bad-bg:#fdecec;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;user-select:none}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex:1;gap:4px;min-width:0}.ck-ui-tab{flex:1;min-width:0;min-height:44px;padding:6px 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tab-short{display:none}.ck-ui-icon{min-width:44px;min-height:44px;flex-shrink:0;padding:0;display:inline-flex;align-items:center;justify-content:center}.scene-wrap{background:linear-gradient(180deg,#e7f3f5 0%,#f7fbfb 62%,#e9efe9 62%,#dfe8e1 100%);border:1px solid var(--line);border-radius:14px;padding:10px;position:relative;overflow:hidden}.scene-grid{display:grid;grid-template-columns:1.05fr 1.15fr 0.95fr;gap:10px;align-items:stretch}.scene-grid.is-two-col{grid-template-columns:1.05fr 2.1fr}.panel{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px;box-shadow:0 3px 10px rgba(31,52,54,0.06);display:flex;flex-direction:column;justify-content:space-between}.panel-title{font-size:14px;font-weight:700;color:var(--pri);margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;gap:6px}.login-screen{background:linear-gradient(180deg,#f0f9fa 0%,#ffffff 100%);border:2px solid #b8d8dc;border-radius:10px;padding:8px}.login-bar{display:flex;align-items:center;gap:6px;background:var(--pri);color:#fff;padding:5px 8px;border-radius:7px;font-size:13px;font-weight:700;margin-bottom:8px}.field-lbl{font-size:13px;color:var(--muted);margin-bottom:2px}.field-box{background:#f5f9fa;border:1px solid #c5dce0;border-radius:7px;padding:6px 8px;font-size:14px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:var(--ink);margin-bottom:7px;min-height:32px;word-break:break-all}.field-box.active-pwd{background:#fffdf5;border-color:#e4b84d;font-weight:700}.chars-row{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:6px}.avatars{display:flex;align-items:center;gap:6px}.avatar-badge{display:flex;flex-direction:column;align-items:center;font-size:12px;color:var(--muted)}.avatar-badge svg{width:40px;height:40px;border-radius:50%;background:#e6f5f7;border:1.5px solid #9ecbd1}.lock-box{display:flex;flex-direction:column;align-items:center;min-width:74px}.lock-svg{width:68px;height:54px;overflow:visible;transition:transform 0.25s ease}.lock-status{font-size:12px;font-weight:700;color:var(--muted);margin-top:2px}.lock-strong .lock-status{color:var(--ok)}.lock-weak .lock-status{color:var(--bad)}.lock-strong .lock-svg{filter:drop-shadow(0 0 8px rgba(46,184,102,0.75));transform:scale(1.06)}.lock-weak .lock-svg{transform:rotate(-4deg)}.rules-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}.rule-item{display:flex;align-items:center;gap:8px;padding:5px 7px;border-radius:8px;background:#f8fbfb;border:1px solid #e1ecee;font-size:13.5px;line-height:1.3;transition:background-color 0.2s,border-color 0.2s}.rule-item.is-pass{background:var(--ok-bg);border-color:#9ed9b8;color:#135432;font-weight:600}.rule-item.is-fail{background:var(--bad-bg);border-color:#ebb0b0;color:#7d1e1e;font-weight:600}.lamp{width:22px;height:22px;border-radius:50%;background:#cbd6d8;border:2px solid #9fb0b3;color:#fff;font-size:13px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:inset 0 2px 3px rgba(255,255,255,0.5)}.rule-item.is-pass .lamp{background:radial-gradient(circle at 35% 35%,#5ce096,#1d8a4e);border-color:#146337;box-shadow:0 0 8px rgba(40,180,99,0.65)}.rule-item.is-fail .lamp{background:radial-gradient(circle at 35% 35%,#ff7b7b,#c93434);border-color:#8f1d1d;box-shadow:0 0 8px rgba(217,54,54,0.6)}.baskets-col{display:flex;flex-direction:column;gap:8px}.basket{flex:1;border:2px dashed #9ec0c4;border-radius:12px;padding:8px;background:#f9fcfc;display:flex;flex-direction:column;gap:6px;min-height:112px;cursor:pointer;transition:transform 0.15s,border-color 0.15s,background-color 0.15s}.basket.strong-basket{border-color:#7dc79f;background:linear-gradient(180deg,#f3fbf7 0%,#e7f6ee 100%)}.basket.weak-basket{border-color:#e09b9b;background:linear-gradient(180deg,#fdf6f6 0%,#faeaea 100%)}.basket.is-target{border-style:solid;transform:scale(1.015);box-shadow:0 0 0 3px rgba(31,85,92,0.18)}.basket-head{font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:space-between}.strong-basket .basket-head{color:var(--ok)}.weak-basket .basket-head{color:var(--bad)}.basket-items{display:flex;flex-wrap:wrap;gap:5px;min-height:32px}.placed-chip{background:#fff;border:1.5px solid #b5c9cc;border-radius:8px;padding:4px 8px;font-size:13.5px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:4px}.strong-basket .placed-chip{border-color:#5eb887;color:#145432}.weak-basket .placed-chip{border-color:#d97c7c;color:#7a1c1c}.tray-area{margin-top:10px;background:rgba(255,255,255,0.92);border:1px solid var(--line);border-radius:12px;padding:8px}.tray-hint{font-size:13.5px;color:var(--muted);margin-bottom:6px}.cards-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.pwd-card{background:#ffffff;border:2px solid #9bc2c7;border-radius:10px;padding:8px 6px;min-height:44px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:14px;font-weight:700;color:var(--ink);text-align:center;cursor:pointer;box-shadow:0 2px 5px rgba(31,52,54,0.08);touch-action:none;display:flex;align-items:center;justify-content:center;word-break:break-all}.pwd-card:focus{outline:3px solid var(--acc);outline-offset:1px}.pwd-card.is-selected{background:var(--pri-bg);border-color:var(--pri);box-shadow:0 0 0 2px var(--pri)}.pwd-card.is-placed{opacity:0.35;pointer-events:none}.step3-box{display:flex;flex-direction:column;gap:6px}.step3-label{font-size:14px;font-weight:700;color:var(--pri)}.step3-input{width:100%;min-height:44px;padding:8px 12px;font-size:16px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;border:2px solid #8eb8be;border-radius:10px;color:var(--ink);background:#fff}.step3-input:focus{outline:none;border-color:var(--pri);box-shadow:0 0 0 3px rgba(31,85,92,0.16)}.drag-ghost{position:absolute;z-index:20;pointer-events:none;background:var(--pri);color:#fff;padding:7px 12px;border-radius:10px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:14px;font-weight:700;box-shadow:0 8px 18px rgba(0,0,0,0.22);transform:translate(-50%,-50%)}.fx-pop{position:absolute;z-index:15;pointer-events:none;font-size:18px;font-weight:800;color:var(--pri);text-shadow:0 2px 0 #fff,0 -2px 0 #fff,2px 0 0 #fff,-2px 0 0 #fff;transform:translate(-50%,-50%)}.bottom-deck{display:grid;grid-template-columns:1.35fr 1fr;gap:10px;margin-top:10px;align-items:start}.msg-card,.ctrl-card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px}.ctrl-card{display:flex;flex-direction:column;gap:8px}.msg-q{font-size:15px;font-weight:700;margin:0 0 8px;line-height:1.45}.choices-row{display:flex;gap:8px;flex-wrap:wrap}.ck-ui-choice{flex:1;min-width:96px;min-height:44px;white-space:nowrap}.result-text{font-size:14.5px;line-height:1.5;margin:0 0 8px}.weak-reasons{margin:6px 0 8px;padding-left:18px;font-size:13.5px;line-height:1.45;color:#6b2424}.book-quote{background:var(--pri-bg);border-left:4px solid var(--pri);border-radius:8px;padding:8px 10px;font-size:13.5px;line-height:1.45;color:var(--ink)}.op-row,.sec-row,.ck-ui-nav{display:flex;gap:8px;width:100%}.op-row>button,.sec-row>button,.ck-ui-nav>button{flex:1;min-height:44px;white-space:nowrap}.is-hidden{display:none !important}@media (max-width:559px){.scene-grid,.scene-grid.is-two-col{grid-template-columns:1fr}.baskets-col{flex-direction:row}.basket{min-height:92px}.cards-grid{grid-template-columns:repeat(2,1fr)}.bottom-deck{grid-template-columns:1fr}}@media (max-width:520px){.lab{padding:8px}.ck-ui-tab{font-size:12px;padding:4px 2px}.tab-long{display:none}.tab-short{display:inline}}@media (prefers-reduced-motion:reduce){.lock-svg,.rule-item,.basket{transition:none}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\"><span class=\"tab-long\">① 規則是什麼</span><span class=\"tab-short\">① 規則</span></button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\"><span class=\"tab-long\">② 分一分</span><span class=\"tab-short\">② 分類</span></button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\"><span class=\"tab-long\">③ 自己做一個</span><span class=\"tab-short\">③ 自己做</span></button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"聲音開關\" title=\"聲音開關\">🔊</button></div><div class=\"scene-wrap\" data-scene><div class=\"scene-grid is-two-col\" data-scene-grid><div class=\"panel\"><div class=\"login-screen\"><div class=\"login-bar\">🐱 機器貓社群登入</div><div class=\"field-lbl\">使用者名稱</div><div class=\"field-box\">J_robocat_123</div><div class=\"field-lbl\">密碼（練習顯示明碼）</div><div class=\"field-box active-pwd\" data-pwd-display>Algo1234</div></div><div class=\"chars-row\"><div class=\"avatars\"><div class=\"avatar-badge\"><svg viewBox=\"0 0 60 60\" aria-hidden=\"true\"><circle cx=\"30\" cy=\"30\" r=\"28\" fill=\"#ffe9d6\"/><path d=\"M12 28 Q14 10 30 10 Q46 10 48 28 L50 44 Q42 36 30 36 Q18 36 10 44 Z\" fill=\"#4a3123\"/><circle cx=\"30\" cy=\"32\" r=\"14\" fill=\"#ffd2b3\"/><path d=\"M16 26 Q30 18 44 26 Q42 15 30 15 Q18 15 16 26 Z\" fill=\"#4a3123\"/><circle cx=\"25\" cy=\"31\" r=\"2.2\" fill=\"#1f3436\" class=\"eye-blink\"/><circle cx=\"35\" cy=\"31\" r=\"2.2\" fill=\"#1f3436\" class=\"eye-blink\"/><path d=\"M26 37 Q30 41 34 37\" stroke=\"#c94a4a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg><span>珍妮</span></div><div class=\"avatar-badge\"><svg viewBox=\"0 0 60 60\" aria-hidden=\"true\"><circle cx=\"30\" cy=\"30\" r=\"28\" fill=\"#d9f0f5\"/><polygon points=\"16,18 22,8 26,18\" fill=\"#5c8a96\"/><polygon points=\"44,18 38,8 34,18\" fill=\"#5c8a96\"/><rect x=\"16\" y=\"17\" width=\"28\" height=\"26\" rx=\"8\" fill=\"#7aaab5\" stroke=\"#2d545e\" stroke-width=\"2\"/><rect x=\"20\" y=\"23\" width=\"20\" height=\"10\" rx=\"4\" fill=\"#1f3436\"/><circle cx=\"25\" cy=\"28\" r=\"2.5\" fill=\"#5ce096\" class=\"eye-blink\"/><circle cx=\"35\" cy=\"28\" r=\"2.5\" fill=\"#5ce096\" class=\"eye-blink\"/><line x1=\"24\" y1=\"38\" x2=\"36\" y2=\"38\" stroke=\"#1f3436\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg><span>阿爾戈</span></div></div><div class=\"lock-box\" data-lock-box><svg class=\"lock-svg\" viewBox=\"0 0 90 70\" aria-hidden=\"true\"><g data-muscles class=\"is-hidden\"><path d=\"M23 42 C10 42, 8 28, 15 24 C19 22, 22 27, 19 31 C17 34, 21 36, 25 36\" fill=\"#f5b841\" stroke=\"#8a5a00\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"14\" cy=\"31\" r=\"5\" fill=\"#f5b841\" stroke=\"#8a5a00\" stroke-width=\"2\"/><path d=\"M67 42 C80 42, 82 28, 75 24 C71 22, 68 27, 71 31 C73 34, 69 36, 65 36\" fill=\"#f5b841\" stroke=\"#8a5a00\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"76\" cy=\"31\" r=\"5\" fill=\"#f5b841\" stroke=\"#8a5a00\" stroke-width=\"2\"/></g><path d=\"M31 30 V19 A14 14 0 0 1 59 19 V30\" fill=\"none\" stroke=\"#6c8287\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"29\" width=\"42\" height=\"33\" rx=\"7\" fill=\"url(#lockGrad)\" stroke=\"#7a5912\" stroke-width=\"2.5\"/><defs><linearGradient id=\"lockGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#ffe07d\"/><stop offset=\"100%\" stop-color=\"#e3a82b\"/></linearGradient></defs><circle cx=\"45\" cy=\"42\" r=\"4\" fill=\"#3d2c08\"/><path d=\"M43 44 L42 53 H48 L47 44 Z\" fill=\"#3d2c08\"/><path data-crack class=\"is-hidden\" d=\"M46 29 L41 38 L49 44 L43 54 L47 62\" fill=\"none\" stroke=\"#8f1d1d\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><span class=\"lock-status\" data-lock-text>等待檢查</span></div></div></div><div class=\"panel\"><div class=\"panel-title\"><span>密碼規則卡</span><span data-rule-count style=\"font-size:12.5px;color:var(--muted);\">還沒檢查</span></div><ul class=\"rules-list\" data-rules-list><li class=\"rule-item\" data-rule=\"0\"><span class=\"lamp\">•</span><span>1. 至少 8 個字元</span></li><li class=\"rule-item\" data-rule=\"1\"><span class=\"lamp\">•</span><span>2. 有大寫英文字母（A–Z）</span></li><li class=\"rule-item\" data-rule=\"2\"><span class=\"lamp\">•</span><span>3. 有小寫英文字母（a–z）</span></li><li class=\"rule-item\" data-rule=\"3\"><span class=\"lamp\">•</span><span>4. 有數字（0–9）</span></li><li class=\"rule-item\" data-rule=\"4\"><span class=\"lamp\">•</span><span>5. 有符號（例如 # &amp; @ * =）</span></li><li class=\"rule-item\" data-rule=\"5\"><span class=\"lamp\">•</span><span>6. 不能用名字或電話號碼</span></li></ul></div><div class=\"panel baskets-col\" data-baskets-panel><div class=\"basket strong-basket\" data-basket=\"strong\" role=\"button\" tabindex=\"0\" aria-label=\"強密碼籃子\"><div class=\"basket-head\"><span>強密碼 ✔</span><span data-strong-cnt>0</span></div><div class=\"basket-items\" data-strong-items></div></div><div class=\"basket weak-basket\" data-basket=\"weak\" role=\"button\" tabindex=\"0\" aria-label=\"不合格籃子\"><div class=\"basket-head\"><span>不合格 ✘</span><span data-weak-cnt>0</span></div><div class=\"basket-items\" data-weak-items></div></div></div></div><div class=\"tray-area\" data-tray-area><div data-cards-section><div class=\"tray-hint\" data-tray-hint>點一張密碼卡，再點右邊的籃子放進去（也可以直接拖進去）：</div><div class=\"cards-grid\" data-cards-grid></div></div><div data-step3-section class=\"step3-box is-hidden\"><label class=\"step3-label\" for=\"custom-pwd-inp\">試著想一個強密碼（不要用你真正的密碼！）：</label><input id=\"custom-pwd-inp\" class=\"step3-input\" type=\"text\" autocomplete=\"off\" spellcheck=\"false\" placeholder=\"在這裡輸入測試密碼…\" data-step3-input></div></div></div><div class=\"bottom-deck\"><div class=\"msg-card\"><div data-guess-box><p class=\"msg-q\" data-q-text>Algo1234 是強密碼嗎？</p><div class=\"choices-row\" data-choices><button type=\"button\" class=\"ck-ui-choice\" data-choice=\"yes\">👍 是</button><button type=\"button\" class=\"ck-ui-choice\" data-choice=\"no\">👎 不是</button></div></div><div data-result-box class=\"is-hidden\"><p class=\"result-text\" data-result-text></p><ul class=\"weak-reasons is-hidden\" data-weak-reasons></ul><div class=\"book-quote\" data-book-quote></div></div></div><div class=\"ctrl-card\"><div class=\"op-row\" data-op-row><button type=\"button\" class=\"ck-ui-op\" data-check-btn>🔍 檢查</button><button type=\"button\" class=\"ck-ui-op is-hidden\" data-hint-btn>💡 提示</button><button type=\"button\" class=\"ck-ui-op is-hidden\" data-demo-btn>✨ 示範</button></div><div class=\"sec-row\" data-sec-row><button type=\"button\" class=\"ck-ui-sec\" data-retry-btn>🔄 再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev-btn>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next-btn>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const PASSWORDS = [
    'Algo1234',
    'Jennigarcia1',
    'catbot#54',
    'AlgoCat#12',
    'jenni&algo',
    'JGac@198',
    '8005889345',
    '*&@@GH23=1'
  ];

  const WEAK_REASONS_MAP = {
    'Algo1234': 'Algo1234：沒有符號',
    'Jennigarcia1': 'Jennigarcia1：用了名字、沒有符號',
    'catbot#54': 'catbot#54：沒有大寫',
    'jenni&algo': 'jenni&algo：用了名字、沒有大寫、沒有數字',
    '8005889345': '8005889345：電話號碼，只有數字',
    '*&@@GH23=1': '*&@@GH23=1：沒有小寫'
  };

  function evaluateRules(pwd) {
    if (!pwd) return [false, false, false, false, false, false];
    const r1 = pwd.length >= 8;
    const r2 = /[A-Z]/.test(pwd);
    const r3 = /[a-z]/.test(pwd);
    const r4 = /[0-9]/.test(pwd);
    const r5 = /[^A-Za-z0-9]/.test(pwd);
    const low = pwd.toLowerCase();
    const isName = low.includes('jenni') || low.includes('garcia');
    const isPhone = /^\d{10}$/.test(pwd);
    const r6 = !isName && !isPhone;
    return [r1, r2, r3, r4, r5, r6];
  }

  function isStrongPassword(pwd) {
    return evaluateRules(pwd).every(Boolean);
  }

  const st = {
    step: 1,
    phase: 'guess', // 'guess' | 'act' | 'result'
    guess: null,
    selected: 'Algo1234',
    placed: {}, // pwd -> 'strong' | 'weak'
    correct: null,
    typed: '',
    rules: [false, false, false, false, false, false],
    revealedCount: 0, // 0..6
    revealTimer: 0,
    pendingCheckPwd: null,
    pendingBasketTarget: null,
    feedbackMsg: '',
    idleTime: 0
  };

  const els = {
    tabs: [...root.querySelectorAll('.ck-ui-tab')],
    mute: root.querySelector('[data-mute]'),
    scene: root.querySelector('[data-scene]'),
    sceneGrid: root.querySelector('[data-scene-grid]'),
    pwdDisplay: root.querySelector('[data-pwd-display]'),
    lockBox: root.querySelector('[data-lock-box]'),
    lockText: root.querySelector('[data-lock-text]'),
    muscles: root.querySelector('[data-muscles]'),
    crack: root.querySelector('[data-crack]'),
    ruleCount: root.querySelector('[data-rule-count]'),
    ruleItems: [...root.querySelectorAll('[data-rule]')],
    basketsPanel: root.querySelector('[data-baskets-panel]'),
    strongBasket: root.querySelector('[data-basket="strong"]'),
    weakBasket: root.querySelector('[data-basket="weak"]'),
    strongCnt: root.querySelector('[data-strong-cnt]'),
    weakCnt: root.querySelector('[data-weak-cnt]'),
    strongItems: root.querySelector('[data-strong-items]'),
    weakItems: root.querySelector('[data-weak-items]'),
    cardsSection: root.querySelector('[data-cards-section]'),
    trayHint: root.querySelector('[data-tray-hint]'),
    cardsGrid: root.querySelector('[data-cards-grid]'),
    step3Section: root.querySelector('[data-step3-section]'),
    step3Input: root.querySelector('[data-step3-input]'),
    guessBox: root.querySelector('[data-guess-box]'),
    qText: root.querySelector('[data-q-text]'),
    choices: [...root.querySelectorAll('[data-choice]')],
    resultBox: root.querySelector('[data-result-box]'),
    resultText: root.querySelector('[data-result-text]'),
    weakReasons: root.querySelector('[data-weak-reasons]'),
    bookQuote: root.querySelector('[data-book-quote]'),
    opRow: root.querySelector('[data-op-row]'),
    checkBtn: root.querySelector('[data-check-btn]'),
    hintBtn: root.querySelector('[data-hint-btn]'),
    demoBtn: root.querySelector('[data-demo-btn]'),
    secRow: root.querySelector('[data-sec-row]'),
    retryBtn: root.querySelector('[data-retry-btn]'),
    prevBtn: root.querySelector('[data-prev-btn]'),
    nextBtn: root.querySelector('[data-next-btn]'),
    eyes: [...root.querySelectorAll('.eye-blink')]
  };

  function playTone(type) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume();
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      const now = ac.currentTime;
      osc.connect(gain);
      gain.connect(ac.destination);
      if (type === 'lamp_ok') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520 + st.revealedCount * 55, now);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.13);
      } else if (type === 'lamp_bad') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(210, now);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.16);
      } else if (type === 'win') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523, now);
        osc.frequency.setValueAtTime(659, now + 0.1);
        osc.frequency.setValueAtTime(784, now + 0.2);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
        osc.start(now);
        osc.stop(now + 0.4);
      } else if (type === 'err') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.linearRampToValueAtTime(140, now + 0.22);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (_) {}
  }

  function popFx(text, targetEl) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!targetEl) return;
    const sRect = els.scene.getBoundingClientRect();
    const tRect = targetEl.getBoundingClientRect();
    const el = document.createElement('div');
    el.className = 'fx-pop';
    el.textContent = text;
    el.style.left = `${tRect.left - sRect.left + tRect.width / 2}px`;
    el.style.top = `${tRect.top - sRect.top + 14}px`;
    els.scene.appendChild(el);
    setTimeout(() => el.remove(), 650);
  }

  function updateMuteIcon() {
    if (!els.mute) return;
    const on = ctx.audio ? ctx.audio.enabled : true;
    els.mute.textContent = on ? '🔊' : '🔇';
  }

  function startSequentialCheck(pwd, basketTarget = null, instant = false) {
    st.pendingCheckPwd = pwd;
    st.pendingBasketTarget = basketTarget;
    st.rules = evaluateRules(pwd);
    if (instant) {
      st.revealedCount = 6;
      st.revealTimer = 0;
      finishSequentialCheck();
    } else {
      st.revealedCount = 0;
      st.revealTimer = 0.01;
    }
    render();
  }

  function finishSequentialCheck() {
    const pwd = st.pendingCheckPwd;
    const allOk = st.rules.every(Boolean);
    st.pendingCheckPwd = null;

    if (st.step === 1) {
      st.phase = 'result';
      st.correct = (st.guess === 'no');
      playTone(st.correct ? 'win' : 'err');
      render();
      return;
    }

    if (st.step === 2 && st.pendingBasketTarget) {
      const target = st.pendingBasketTarget;
      st.pendingBasketTarget = null;
      const rightChoice = (allOk && target === 'strong') || (!allOk && target === 'weak');
      if (rightChoice) {
        st.placed[pwd] = target;
        st.correct = true;
        st.feedbackMsg = allOk
          ? `放對了！${pwd} 符合全部六條規則，是強密碼！`
          : `放對了！${WEAK_REASONS_MAP[pwd]}，所以不合格。`;
        playTone('win');
        popFx('叮咚！✔', target === 'strong' ? els.strongBasket : els.weakBasket);
        const nextCard = PASSWORDS.find(p => !st.placed[p]);
        st.selected = nextCard || pwd;
        if (Object.keys(st.placed).length === PASSWORDS.length) {
          st.phase = 'result';
        }
      } else {
        st.correct = false;
        st.feedbackMsg = allOk
          ? `放錯籃子囉！${pwd} 六條規則都符合，應該放進「強密碼」籃子。`
          : `放錯籃子囉！${WEAK_REASONS_MAP[pwd]}，應該放進「不合格」籃子。`;
        playTone('err');
        popFx('再想想！', target === 'strong' ? els.strongBasket : els.weakBasket);
      }
      render();
    }
  }

  function placeIntoBasket(basketType, instant = false) {
    if (st.step !== 2 || st.phase === 'result') return;
    if (st.pendingCheckPwd) return;
    const pwd = st.selected;
    if (!pwd || st.placed[pwd]) return;
    startSequentialCheck(pwd, basketType, instant);
  }

  function removePlaced(pwd) {
    if (st.step !== 2 || pwd === 'Algo1234') return;
    if (st.placed[pwd]) {
      delete st.placed[pwd];
      st.selected = pwd;
      st.phase = 'act';
      st.revealedCount = 0;
      st.feedbackMsg = `已把 ${pwd} 拿出來，可以重新分類。`;
      render();
    }
  }

  function setStep(n) {
    const stepNum = Math.max(1, Math.min(3, Number(n) || 1));
    st.step = stepNum;
    st.pendingCheckPwd = null;
    st.pendingBasketTarget = null;
    st.revealTimer = 0;
    st.feedbackMsg = '';

    if (stepNum === 1) {
      st.phase = 'guess';
      st.guess = null;
      st.selected = 'Algo1234';
      st.placed = {};
      st.correct = null;
      st.rules = evaluateRules('Algo1234');
      st.revealedCount = 0;
    } else if (stepNum === 2) {
      st.phase = 'act';
      st.guess = null;
      st.placed = { 'Algo1234': 'weak' };
      st.selected = 'Jennigarcia1';
      st.correct = null;
      st.rules = evaluateRules('Jennigarcia1');
      st.revealedCount = 0;
    } else if (stepNum === 3) {
      st.phase = 'act';
      st.guess = null;
      st.placed = {};
      st.selected = '';
      st.typed = '';
      st.rules = [false, false, false, false, false, false];
      st.revealedCount = 0;
      st.correct = null;
      if (els.step3Input) els.step3Input.value = '';
    }
    render();
  }

  function render() {
    // Tabs
    els.tabs.forEach(t => {
      t.classList.toggle('is-active', Number(t.dataset.step) === st.step);
    });

    // Two-column layout for step 1 & 3, three-column for step 2
    if (els.sceneGrid) {
      els.sceneGrid.classList.toggle('is-two-col', st.step !== 2);
    }

    // Current displayed password in login box
    let currentPwd = '';
    if (st.step === 1) currentPwd = 'Algo1234';
    else if (st.step === 2) currentPwd = st.selected || '';
    else currentPwd = st.typed;
    els.pwdDisplay.textContent = currentPwd || '（尚未輸入）';

    // Rules lamps
    const activeRules = st.step === 3 ? evaluateRules(st.typed) : st.rules;
    if (st.step === 3) {
      st.rules = activeRules;
      st.revealedCount = st.typed.length > 0 ? 6 : 0;
    }

    let passCnt = 0;
    els.ruleItems.forEach((li, idx) => {
      const lamp = li.querySelector('.lamp');
      li.classList.remove('is-pass', 'is-fail');
      if (idx < st.revealedCount) {
        if (activeRules[idx]) {
          li.classList.add('is-pass');
          lamp.textContent = '✔';
          passCnt++;
        } else {
          li.classList.add('is-fail');
          lamp.textContent = '✘';
        }
      } else {
        lamp.textContent = '•';
      }
    });

    if (st.revealedCount === 0) {
      els.ruleCount.textContent = '還沒檢查';
    } else {
      els.ruleCount.textContent = `符合 ${passCnt} 條`;
    }

    // Lock status
    els.lockBox.classList.remove('lock-strong', 'lock-weak');
    els.muscles.classList.add('is-hidden');
    els.crack.classList.add('is-hidden');
    if (st.revealedCount === 6) {
      const allPass = activeRules.every(Boolean);
      if (allPass) {
        els.lockBox.classList.add('lock-strong');
        els.muscles.classList.remove('is-hidden');
        els.lockText.textContent = '超強鎖頭！';
      } else {
        els.lockBox.classList.add('lock-weak');
        els.crack.classList.remove('is-hidden');
        els.lockText.textContent = '鎖頭裂開了';
      }
    } else {
      els.lockText.textContent = '等待檢查';
    }

    // Baskets visibility & contents
    els.basketsPanel.classList.toggle('is-hidden', st.step !== 2);
    if (st.step === 2) {
      const strongList = Object.entries(st.placed).filter(([, v]) => v === 'strong').map(([k]) => k);
      const weakList = Object.entries(st.placed).filter(([, v]) => v === 'weak').map(([k]) => k);
      els.strongCnt.textContent = `${strongList.length}`;
      els.weakCnt.textContent = `${weakList.length}`;
      els.strongItems.innerHTML = strongList.map(p =>
        `<span class="placed-chip" data-unplace="${p}" title="點擊可拿出重放">${p} ✕</span>`
      ).join('');
      els.weakItems.innerHTML = weakList.map(p =>
        p === 'Algo1234'
          ? `<span class="placed-chip">${p}</span>`
          : `<span class="placed-chip" data-unplace="${p}" title="點擊可拿出重放">${p} ✕</span>`
      ).join('');
      const hasUnplacedSel = Boolean(st.selected && !st.placed[st.selected]);
      els.strongBasket.classList.toggle('is-target', hasUnplacedSel);
      els.weakBasket.classList.toggle('is-target', hasUnplacedSel);
    }

    // Cards tray vs Step 3 input
    els.cardsSection.classList.toggle('is-hidden', st.step === 3);
    els.step3Section.classList.toggle('is-hidden', st.step !== 3);

    if (st.step === 1) {
      els.trayHint.textContent = '觀察珍妮的密碼卡：';
      els.cardsGrid.innerHTML = `<button type="button" class="pwd-card is-selected" data-card="Algo1234">Algo1234</button>`;
    } else if (st.step === 2) {
      els.trayHint.textContent = '點一張密碼卡，再點右邊的籃子放進去（或直接拖過去）：';
      els.cardsGrid.innerHTML = PASSWORDS.map(p => {
        const isPlaced = Boolean(st.placed[p]);
        const isSel = st.selected === p && !isPlaced;
        return `<button type="button" class="pwd-card ${isSel ? 'is-selected' : ''} ${isPlaced ? 'is-placed' : ''}" data-card="${p}" ${isPlaced ? 'disabled' : ''}>${p}</button>`;
      }).join('');
    }

    // Message Card & Control Card
    els.guessBox.classList.add('is-hidden');
    els.resultBox.classList.add('is-hidden');
    els.weakReasons.classList.add('is-hidden');
    els.opRow.classList.add('is-hidden');
    els.secRow.classList.add('is-hidden');
    els.checkBtn.classList.add('is-hidden');
    els.hintBtn.classList.add('is-hidden');
    els.demoBtn.classList.add('is-hidden');

    if (st.step === 1) {
      if (st.phase === 'guess' || st.phase === 'act') {
        els.guessBox.classList.remove('is-hidden');
        els.qText.textContent = 'Algo1234 是強密碼嗎？先猜猜看！';
        els.choices.forEach(c => c.classList.toggle('is-selected', c.dataset.choice === st.guess));
        if (st.guess) {
          els.opRow.classList.remove('is-hidden');
          els.checkBtn.classList.remove('is-hidden');
          els.checkBtn.disabled = Boolean(st.pendingCheckPwd);
        }
      } else {
        els.resultBox.classList.remove('is-hidden');
        const prefix = st.correct ? '你猜對了！' : '差一點點！';
        els.resultText.textContent = `${prefix}Algo1234 少了符號，所以不是強密碼。每一條規則都要符合才行！`;
        els.bookQuote.textContent = '課本說：「強密碼就是別人很難猜出來的密碼。保持密碼的隱密性非常重要。」';
        els.secRow.classList.remove('is-hidden');
      }
    } else if (st.step === 2) {
      if (st.phase === 'result') {
        els.resultBox.classList.remove('is-hidden');
        els.resultText.textContent = '太棒了！只有 AlgoCat#12 和 JGac@198 符合所有規則！';
        els.weakReasons.innerHTML = Object.values(WEAK_REASONS_MAP).map(r => `<li>${r}</li>`).join('');
        els.weakReasons.classList.remove('is-hidden');
        els.bookQuote.textContent = '課本說：「強密碼要有大小寫字母、數字和符號，而且不能用自己的名字或電話號碼。」';
        els.secRow.classList.remove('is-hidden');
      } else {
        els.resultBox.classList.remove('is-hidden');
        els.resultText.textContent = st.feedbackMsg || '請把剩下的 7 張密碼卡分進「強密碼」或「不合格」籃子（已經先幫你放好 Algo1234 囉）。';
        els.bookQuote.textContent = '小提示：點選一張卡片後，按鍵盤 1 可放進強密碼，按 2 可放進不合格。';
        els.opRow.classList.remove('is-hidden');
        els.hintBtn.classList.remove('is-hidden');
        els.demoBtn.classList.remove('is-hidden');
        els.hintBtn.disabled = !st.selected || Boolean(st.placed[st.selected]) || Boolean(st.pendingCheckPwd);
        els.demoBtn.disabled = Boolean(st.pendingCheckPwd);
        els.secRow.classList.remove('is-hidden');
      }
    } else if (st.step === 3) {
      els.resultBox.classList.remove('is-hidden');
      const allOk = st.typed.length > 0 && st.rules.every(Boolean);
      if (allOk) {
        els.resultText.textContent = '這是強密碼！記得：密碼要保密，只告訴爸爸媽媽。';
        els.bookQuote.textContent = '課本說：「強密碼就是別人很難猜出來的密碼。保持密碼的隱密性非常重要。」';
      } else {
        els.resultText.textContent = st.typed.length === 0
          ? '在上方輸入框打字，看看六顆燈會不會全部變成綠色！'
          : '還差一點點，讓六條規則的燈全部變成綠色吧！';
        els.bookQuote.textContent = '安全提醒：練習密碼不會儲存也不會傳送到任何地方。';
      }
      els.secRow.classList.remove('is-hidden');
    }

    // Navigation buttons
    els.prevBtn.disabled = st.step === 1;
    els.nextBtn.disabled = st.step === 3;
  }

  // Event Listeners
  const opt = { signal: ctx.signal };

  els.tabs.forEach(tab => {
    tab.addEventListener('click', () => setStep(Number(tab.dataset.step)), opt);
  });

  if (els.mute) {
    els.mute.addEventListener('click', () => {
      if (ctx.audio) {
        ctx.audio.setEnabled(!ctx.audio.enabled);
        updateMuteIcon();
      }
    }, opt);
  }

  els.choices.forEach(btn => {
    btn.addEventListener('click', () => {
      if (st.step !== 1 || st.phase === 'result') return;
      st.guess = btn.dataset.choice;
      st.phase = 'act';
      render();
    }, opt);
  });

  els.checkBtn.addEventListener('click', () => {
    if (st.step === 1 && st.guess && !st.pendingCheckPwd) {
      startSequentialCheck('Algo1234', null, false);
    }
  }, opt);

  els.hintBtn.addEventListener('click', () => {
    if (st.step !== 2 || !st.selected || st.placed[st.selected] || st.pendingCheckPwd) return;
    st.rules = evaluateRules(st.selected);
    st.revealedCount = 6;
    st.feedbackMsg = `已亮出 ${st.selected} 的檢查燈，看看它符合幾條規則，再決定放進哪個籃子！`;
    playTone('lamp_ok');
    render();
  }, opt);

  function runDemo() {
    if (st.step === 1) {
      if (!st.guess) st.guess = 'no';
      startSequentialCheck('Algo1234', null, false);
    } else if (st.step === 2) {
      const nextPwd = PASSWORDS.find(p => !st.placed[p]);
      if (nextPwd) {
        st.selected = nextPwd;
        const target = isStrongPassword(nextPwd) ? 'strong' : 'weak';
        placeIntoBasket(target, false);
      }
    } else if (st.step === 3) {
      st.typed = 'Tiger#2024x';
      if (els.step3Input) els.step3Input.value = st.typed;
      playTone('win');
      render();
    }
  }

  els.demoBtn.addEventListener('click', runDemo, opt);

  els.retryBtn.addEventListener('click', () => setStep(st.step), opt);
  els.prevBtn.addEventListener('click', () => setStep(st.step - 1), opt);
  els.nextBtn.addEventListener('click', () => setStep(st.step + 1), opt);

  // Basket Clicks
  [els.strongBasket, els.weakBasket].forEach(b => {
    b.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-unplace]');
      if (chip) {
        removePlaced(chip.dataset.unplace);
        return;
      }
      placeIntoBasket(b.dataset.basket, false);
    }, opt);
  });

  // Pointer Drag & Click on Password Cards
  let dragState = null;

  els.cardsGrid.addEventListener('pointerdown', (e) => {
    const card = e.target.closest('[data-card]');
    if (!card || card.disabled) return;
    const pwd = card.dataset.card;
    if (st.step === 2 && !st.placed[pwd]) {
      st.selected = pwd;
      st.revealedCount = 0;
      render();
    }
    if (st.step !== 2 || st.placed[pwd] || st.pendingCheckPwd) return;

    card.setPointerCapture(e.pointerId);
    const ghost = document.createElement('div');
    ghost.className = 'drag-ghost is-hidden';
    ghost.textContent = pwd;
    els.scene.appendChild(ghost);

    dragState = {
      pwd,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      ghost
    };
  }, opt);

  els.cardsGrid.addEventListener('pointermove', (e) => {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    if (!dragState.moved && Math.hypot(dx, dy) > 8) {
      dragState.moved = true;
      dragState.ghost.classList.remove('is-hidden');
    }
    if (dragState.moved) {
      const sRect = els.scene.getBoundingClientRect();
      dragState.ghost.style.left = `${e.clientX - sRect.left}px`;
      dragState.ghost.style.top = `${e.clientY - sRect.top}px`;
    }
  }, opt);

  function endDrag(e) {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    const { pwd, moved, ghost } = dragState;
    ghost.remove();
    dragState = null;
    if (moved) {
      const sRect = els.strongBasket.getBoundingClientRect();
      const wRect = els.weakBasket.getBoundingClientRect();
      const inRect = (r) => e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (inRect(sRect)) {
        st.selected = pwd;
        placeIntoBasket('strong', false);
      } else if (inRect(wRect)) {
        st.selected = pwd;
        placeIntoBasket('weak', false);
      }
    }
  }

  els.cardsGrid.addEventListener('pointerup', endDrag, opt);
  els.cardsGrid.addEventListener('pointercancel', endDrag, opt);

  // Step 3 Live Input
  els.step3Input.addEventListener('input', (e) => {
    st.typed = e.target.value;
    const prevAll = st.rules.every(Boolean);
    const nowRules = evaluateRules(st.typed);
    const nowAll = st.typed.length > 0 && nowRules.every(Boolean);
    if (nowAll && !prevAll) playTone('win');
    render();
  }, opt);

  // Keyboard Shortcuts
  root.addEventListener('keydown', (e) => {
    if (e.target === els.step3Input) return;
    if (e.key === '1') {
      if (st.step === 2) placeIntoBasket('strong', false);
    } else if (e.key === '2') {
      if (st.step === 2) placeIntoBasket('weak', false);
    } else if (e.key === 'r' || e.key === 'R') {
      setStep(st.step);
    }
  }, opt);

  // Animation & Sequential Lamp Ticker
  ctx.onTick((dt) => {
    st.idleTime += dt;
    const blinkPhase = st.idleTime % 4200;
    const isBlinking = blinkPhase > 4050;
    els.eyes.forEach(eye => {
      eye.style.transform = isBlinking ? 'scaleY(0.15)' : 'scaleY(1)';
      eye.style.transformOrigin = 'center';
    });

    if (st.pendingCheckPwd) {
      st.revealTimer += dt;
      if (st.revealTimer >= 250) {
        st.revealTimer = 0;
        const idx = st.revealedCount;
        st.revealedCount++;
        playTone(st.rules[idx] ? 'lamp_ok' : 'lamp_bad');
        render();
        if (st.revealedCount >= 6) {
          finishSequentialCheck();
        }
      }
    }
  });

  // Expose Test Hooks
  (window.__labs ||= {})['L1_password'] = {
    setStep(n) {
      setStep(n);
    },
    setParam(key, value) {
      if (key === 'typed') {
        if (st.step !== 3) setStep(3);
        st.typed = String(value ?? '');
        if (els.step3Input) els.step3Input.value = st.typed;
        render();
      } else if (key === 'selected') {
        st.selected = String(value);
        render();
      } else if (key === 'guess') {
        st.guess = value;
        if (st.step === 1) st.phase = 'act';
        render();
      }
    },
    run() {
      runDemo();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        selected: st.selected,
        placed: { ...st.placed },
        correct: st.correct,
        typed: st.typed,
        rules: [...st.rules]
      };
    }
  };

  // Initial Setup / Poster Mode
  updateMuteIcon();
  if (ctx.shot === 'poster') {
    setStep(2);
    st.placed = {
      'Algo1234': 'weak',
      'AlgoCat#12': 'strong',
      'catbot#54': 'weak'
    };
    st.selected = 'JGac@198';
    st.rules = evaluateRules('JGac@198');
    st.revealedCount = 6;
    render();
  } else {
    setStep(1);
  }

  return {
    reset() {
      setStep(1);
    },
    destroy() {
      if (window.__labs) delete window.__labs['L1_password'];
    }
  };
}
