export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--bulb-on:#e3a600;--bulb-glow:rgba(227,166,0,0.38);--bulb-off:#586669;--panel-bg:#243b3e;--panel-screen:#16282a;--panel-mint:#7ef2d4;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;max-width:800px;margin:0 auto;box-sizing:border-box;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-topbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex:1;min-width:0;gap:4px}.lab .ck-ui-tab{flex:1;min-width:0;min-height:44px;padding:6px 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-icon{flex:0 0 44px;width:44px;height:44px;padding:0;display:inline-flex;align-items:center;justify-content:center}.lab-stage{background:linear-gradient(180deg,#e7f3f5 0%,#f7fbfb 65%,#e5efef 100%);border:1px solid var(--border);border-radius:14px;padding:12px;position:relative;overflow:hidden}.lab-stage-bg-deco{position:absolute;inset:0;pointer-events:none;opacity:0.45}.lab-stage-main{position:relative;display:grid;grid-template-columns:1fr 196px;gap:12px;align-items:stretch}.ctrl-panel{background:linear-gradient(160deg,#2d4c50 0%,#1d3336 100%);border:3px solid #152527;border-radius:16px;padding:12px;box-shadow:0 6px 16px rgba(21,37,39,0.18),inset 0 1px 0 rgba(255,255,255,0.15);display:flex;flex-direction:column;justify-content:space-between;gap:10px}.ctrl-header{display:flex;align-items:center;justify-content:space-between;gap:8px}.ctrl-badge{display:inline-flex;align-items:center;gap:6px;color:#bce3e6;font-size:14px;font-weight:700}.ctrl-led{width:10px;height:10px;border-radius:50%;background:#4ce0b3;box-shadow:0 0 8px #4ce0b3;animation:labPulse 2.4s ease-in-out infinite}.ctrl-led.is-locked{background:#f2a28a;box-shadow:0 0 8px #f2a28a}.round-pills{display:flex;align-items:center;gap:6px}.round-pill{min-width:28px;height:26px;padding:0 8px;border-radius:999px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.22);color:#cfe8ea;font-size:13px;font-weight:700;display:inline-flex;align-items:center;justify-content:center}.round-pill.is-done{background:#e3a600;border-color:#ffe07d;color:#1f2829}.round-pill.is-current{border-color:#7ef2d4;color:#7ef2d4}.readout-screen{background:var(--panel-screen);border:2px solid #0e1a1c;border-radius:12px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;box-shadow:inset 0 2px 8px rgba(0,0,0,0.45)}.readout-bits-box{min-width:0}.readout-label{font-size:13px;color:#8ab8bd;margin-bottom:2px}.readout-bits{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:24px;font-weight:800;letter-spacing:2px;color:var(--panel-mint);word-break:break-all}.readout-meaning-box{background:rgba(255,255,255,0.06);border:1px solid rgba(126,242,212,0.28);border-radius:10px;padding:6px 12px;text-align:center;flex-shrink:0;min-width:108px}.readout-meaning-label{font-size:13px;color:#a8d4d8}.readout-meaning-val{font-size:28px;font-weight:900;line-height:1.15;color:#ffd54f}.readout-meaning-val.is-unknown{color:#7e979a}.bulb-bank{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px;padding:6px 2px;position:relative}.bulb-bank.is-3{grid-template-columns:repeat(3,minmax(0,108px));justify-content:center;gap:16px}.bit-unit{display:flex;flex-direction:column;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.06);border:2px solid rgba(255,255,255,0.14);border-radius:12px;padding:6px 2px 8px;min-width:36px;min-height:126px;cursor:pointer;user-select:none;touch-action:manipulation;transition:transform 0.12s ease,border-color 0.15s ease,background 0.15s ease;position:relative}.bit-unit:hover:not(.is-locked){border-color:rgba(255,224,125,0.7);background:rgba(255,255,255,0.11)}.bit-unit:active:not(.is-locked){transform:scale(0.96)}.bit-unit:focus-visible{outline:3px solid #7ef2d4;outline-offset:2px}.bit-unit.is-on{background:rgba(227,166,0,0.18);border-color:rgba(227,166,0,0.75)}.bit-unit.is-locked{cursor:default;opacity:0.94}.bit-unit.is-flash{animation:bulbFlash 0.95s ease-out 2;border-color:#7ef2d4;box-shadow:0 0 18px rgba(126,242,212,0.85)}.bit-idx{font-size:12px;font-weight:700;color:#8fb3b7;line-height:1}.bulb-svg{width:38px;height:46px;overflow:visible;transition:filter 0.15s ease}.bit-unit.is-on .bulb-svg{filter:drop-shadow(0 0 8px var(--bulb-glow))}.toggle-track{width:32px;height:18px;border-radius:999px;background:#132123;border:1.5px solid #49666a;padding:2px;display:flex;align-items:center;transition:background 0.15s ease,border-color 0.15s ease}.bit-unit.is-on .toggle-track{background:#8a6500;border-color:#ffd54f}.toggle-thumb{width:12px;height:12px;border-radius:50%;background:#9eb3b6;transform:translateX(0);transition:transform 0.15s ease,background 0.15s ease}.bit-unit.is-on .toggle-thumb{background:#ffe07d;transform:translateX(14px)}.bit-digit{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:18px;font-weight:900;color:#93aeb1;line-height:1;margin-top:2px}.bit-unit.is-on .bit-digit{color:#ffd54f}.flash-tag{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:#7ef2d4;color:#132527;font-size:12px;font-weight:800;padding:2px 6px;border-radius:8px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.3);pointer-events:none;z-index:3}.side-col{display:flex;flex-direction:column;gap:10px}.argo-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:8px;display:flex;flex-direction:column;align-items:center;position:relative}.argo-svg{width:124px;height:112px;animation:argoBreathe 3.2s ease-in-out infinite}.argo-card.is-purring .argo-svg{animation:argoPurr 0.36s ease-in-out infinite}.argo-status{font-size:13px;font-weight:700;color:var(--primary);text-align:center;margin-top:2px;min-height:18px}.ref-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:8px 10px;flex:1;min-width:0}.ref-title{font-size:13px;font-weight:800;color:var(--primary);margin-bottom:6px;display:flex;align-items:center;justify-content:space-between}.ref-grid{display:grid;grid-template-columns:1fr;gap:4px}.ref-item{display:flex;align-items:center;justify-content:space-between;padding:3px 8px;border-radius:8px;background:var(--bg);font-size:13px;border:1px solid transparent;min-width:0}.ref-item.is-match{background:#fff6d6;border-color:#e3a600;font-weight:800}.ref-key{font-weight:800;color:var(--text)}.ref-code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:var(--primary);font-weight:700}.pop-fx{position:absolute;top:10px;right:16px;background:#ffd54f;color:#1f3436;font-weight:900;font-size:16px;padding:4px 10px;border-radius:999px;border:2px solid #1f3436;pointer-events:none;animation:popBounce 0.9s ease-out forwards;z-index:5}.lab-bottom{display:grid;grid-template-columns:1.35fr 1fr;gap:10px;margin-top:10px;align-items:stretch}.msg-card,.ctrl-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.msg-task{font-size:16px;font-weight:800;color:var(--primary);line-height:1.4}.msg-body{font-size:15px;line-height:1.5;color:var(--text)}.msg-quote{font-size:13px;line-height:1.45;color:var(--muted);background:var(--primary-soft);border-left:3px solid var(--primary);padding:6px 10px;border-radius:0 8px 8px 0}.choice-row{display:flex;flex-wrap:wrap;gap:8px}.choice-row.is-decode{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.lab .ck-ui-choice{flex:1 1 auto;min-height:44px;padding:8px 10px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.choice-row.is-decode .ck-ui-choice{padding:8px 4px;min-width:0}.ctrl-ops{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op{flex:1 1 auto;min-height:44px;padding:8px 12px;white-space:nowrap}.ctrl-sec{display:flex;gap:8px}.lab .ck-ui-sec{width:100%;min-height:44px;padding:8px 12px;white-space:nowrap}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1;min-height:44px;padding:8px 10px;white-space:nowrap}@keyframes labPulse{0%,100%{opacity:1}50%{opacity:0.45}}@keyframes argoBreathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}@keyframes argoPurr{0%,100%{transform:translate(0,0) rotate(0deg)}25%{transform:translate(-2px,-2px) rotate(-1.5deg)}75%{transform:translate(2px,-2px) rotate(1.5deg)}}@keyframes bulbFlash{0%{transform:scale(1.08)}50%{transform:scale(1)}100%{transform:scale(1.04)}}@keyframes popBounce{0%{opacity:0;transform:scale(0.6) translateY(6px)}25%{opacity:1;transform:scale(1.1) translateY(0)}80%{opacity:1;transform:scale(1) translateY(-2px)}100%{opacity:0;transform:scale(0.95) translateY(-8px)}}@media (max-width:559px){.lab{padding:8px}.lab .ck-ui-tab{font-size:12px;padding:4px 2px}.lab-stage{padding:8px}.lab-stage-main{grid-template-columns:1fr}.bulb-bank{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.bulb-bank.is-3{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.bit-unit{min-width:44px;min-height:118px}.readout-bits{font-size:20px;letter-spacing:1px}.readout-meaning-val{font-size:24px}.side-col{display:grid;grid-template-columns:132px minmax(0,1fr);gap:8px;align-items:stretch}.argo-svg{width:104px;height:96px}.ref-grid{grid-template-columns:1fr;gap:4px}.lab-bottom{grid-template-columns:1fr}}@media (prefers-reduced-motion:reduce){.ctrl-led,.argo-svg,.argo-card.is-purring .argo-svg,.bit-unit.is-flash,.pop-fx{animation:none !important}.bit-unit,.toggle-track,.toggle-thumb{transition:none !important}}";
export const html = "<div class=\"lab\" role=\"region\" aria-label=\"用位元做出數字和字母互動實驗\"><div class=\"lab-topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 做數字</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 變字母</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 猜解碼</button></div><button type=\"button\" class=\"ck-ui-icon\" data-action=\"mute\" aria-label=\"開啟聲音\" title=\"開啟聲音\">🔊</button></div><div class=\"lab-stage\"><svg class=\"lab-stage-bg-deco\" viewBox=\"0 0 800 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><circle cx=\"80\" cy=\"40\" r=\"60\" fill=\"#cbe5e8\"/><circle cx=\"720\" cy=\"270\" r=\"85\" fill=\"#d3ecee\"/><path d=\"M0 295 Q200 275 400 295 T800 290 L800 320 L0 320 Z\" fill=\"#cde3e5\"/></svg><div class=\"lab-stage-main\"><div class=\"ctrl-panel\"><div class=\"ctrl-header\"><div class=\"ctrl-badge\"><span class=\"ctrl-led\" data-el=\"led\"></span><span data-el=\"panel-title\">阿爾戈位元控制器（3 個位元）</span></div><div class=\"round-pills\" data-el=\"pills\"></div></div><div class=\"readout-screen\" aria-live=\"polite\"><div class=\"readout-bits-box\"><div class=\"readout-label\">目前的二進位碼</div><div class=\"readout-bits\" data-el=\"bits-text\">000</div></div><div class=\"readout-meaning-box\"><div class=\"readout-meaning-label\">它代表</div><div class=\"readout-meaning-val\" data-el=\"meaning-text\">0</div></div></div><div class=\"bulb-bank is-3\" data-el=\"bulb-bank\" role=\"group\" aria-label=\"位元燈泡開關\"></div></div><div class=\"side-col\"><div class=\"argo-card\" data-el=\"argo-card\"><svg class=\"argo-svg\" viewBox=\"0 0 140 126\" aria-label=\"阿爾戈機器貓\"><defs><linearGradient id=\"argoBody\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#ffffff\"/><stop offset=\"100%\" stop-color=\"#dcebed\"/></linearGradient><linearGradient id=\"argoEar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#2b6b73\"/><stop offset=\"100%\" stop-color=\"#1f555c\"/></linearGradient></defs><line x1=\"70\" y1=\"8\" x2=\"70\" y2=\"20\" stroke=\"#1f555c\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"6\" r=\"4.5\" fill=\"#e3a600\"/><polygon points=\"34,36 42,14 56,30\" fill=\"url(#argoEar)\"/><polygon points=\"106,36 98,14 84,30\" fill=\"url(#argoEar)\"/><rect x=\"32\" y=\"24\" width=\"76\" height=\"44\" rx=\"18\" fill=\"url(#argoBody)\" stroke=\"#1f555c\" stroke-width=\"2.5\"/><rect x=\"40\" y=\"32\" width=\"60\" height=\"24\" rx=\"10\" fill=\"#16282a\"/><g data-el=\"argo-eyes-normal\"><circle cx=\"56\" cy=\"44\" r=\"4.5\" fill=\"#7ef2d4\"/><circle cx=\"84\" cy=\"44\" r=\"4.5\" fill=\"#7ef2d4\"/></g><g data-el=\"argo-eyes-happy\" style=\"display:none\"><path d=\"M50 45 Q56 38 62 45\" fill=\"none\" stroke=\"#ffd54f\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M78 45 Q84 38 90 45\" fill=\"none\" stroke=\"#ffd54f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><path d=\"M64 60 Q70 64 76 60\" fill=\"none\" stroke=\"#1f555c\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"38\" y=\"70\" width=\"64\" height=\"48\" rx=\"14\" fill=\"url(#argoBody)\" stroke=\"#1f555c\" stroke-width=\"2.5\"/><rect x=\"24\" y=\"76\" width=\"12\" height=\"28\" rx=\"6\" fill=\"#cfe2e4\" stroke=\"#1f555c\" stroke-width=\"2\"/><rect x=\"104\" y=\"76\" width=\"12\" height=\"28\" rx=\"6\" fill=\"#cfe2e4\" stroke=\"#1f555c\" stroke-width=\"2\"/><rect x=\"48\" y=\"77\" width=\"44\" height=\"34\" rx=\"8\" fill=\"#16282a\" stroke=\"#2b6b73\" stroke-width=\"2\"/><text x=\"70\" y=\"101\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" fill=\"#ffd54f\" data-el=\"argo-screen\">?</text><g data-el=\"argo-purr-fx\" style=\"display:none\"><path d=\"M12 42 Q6 48 12 54\" fill=\"none\" stroke=\"#e3a600\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M128 42 Q134 48 128 54\" fill=\"none\" stroke=\"#e3a600\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"116\" y=\"22\" font-size=\"14\" font-weight=\"800\" fill=\"#e3a600\">呼嚕♪</text></g></svg><div class=\"argo-status\" data-el=\"argo-status\">繼續試試看！</div></div><div class=\"ref-card\"><div class=\"ref-title\"><span data-el=\"ref-title\">課文數字表</span><span>對照用</span></div><div class=\"ref-grid\" data-el=\"ref-grid\"></div></div></div></div></div><div class=\"lab-bottom\"><div class=\"msg-card\"><div><div class=\"msg-task\" data-el=\"msg-task\"></div><div class=\"msg-body\" data-el=\"msg-body\"></div></div><div class=\"choice-row\" data-el=\"choice-row\"></div><div class=\"msg-quote\" data-el=\"msg-quote\"></div></div><div class=\"ctrl-card\"><div class=\"ctrl-ops\" data-el=\"ctrl-ops\"></div><div class=\"ctrl-sec\"><button type=\"button\" class=\"ck-ui-sec\" data-action=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-action=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-action=\"next\">下一步 →</button></div></div></div></div>";
const NUM_TABLE = [
  { key: 0, short: '0', bits3: '000' },
  { key: 1, short: '1', bits3: '001' },
  { key: 2, short: '10', bits3: '010' },
  { key: 3, short: '11', bits3: '011' },
  { key: 4, short: '100', bits3: '100' },
  { key: 5, short: '101', bits3: '101' }
];

const CHAR_TABLE = [
  { key: 'a', code: '01100001' },
  { key: 'A', code: '01000001' },
  { key: 'b', code: '01100010' },
  { key: 'B', code: '01000010' },
  { key: 'c', code: '01100011' },
  { key: 'C', code: '01000011' }
];

const QUOTE_MAIN = '課本說：「二進位碼是由位元（bit）建構而成的。每個位元只能被設定為 ON 或 OFF。程式碼使用 1 代表 ON，使用 0 代表 OFF。當許多位元組合在一起時，它們可以組成字母、數字和其他符號。」';

function decodeBits(bitsStr, stepHint) {
  if (typeof bitsStr !== 'string') return null;
  const clean = bitsStr.trim();
  if (clean.length === 8) {
    const found = CHAR_TABLE.find(item => item.code === clean);
    return found ? found.key : null;
  }
  if (clean.length > 0 && clean.length <= 3) {
    const padded = clean.padStart(3, '0');
    const found = NUM_TABLE.find(item => item.bits3 === padded);
    return found ? found.key : null;
  }
  if (stepHint === 1) {
    const padded = clean.padStart(3, '0');
    const found = NUM_TABLE.find(item => item.bits3 === padded);
    return found ? found.key : null;
  }
  return null;
}

export function mount(root, ctx) {
  const signal = ctx?.signal;
  const step1Targets = [2, 3, 5];
  const decodePool = ['b', 'B', 'c', 'C'];

  const state = {
    step: 1,
    phase: 'build',
    bits: [0, 0, 0],
    subIndex: 0,
    step1Done: [false, false, false],
    guess: null,
    flashIndex: -1,
    decodeTargets: ['b', 'B', 'c'],
    decodeSolved: [false, false, false],
    feedback: '',
    solved: false
  };

  const el = {
    tabs: Array.from(root.querySelectorAll('.ck-ui-tab')),
    muteBtn: root.querySelector('[data-action="mute"]'),
    led: root.querySelector('[data-el="led"]'),
    panelTitle: root.querySelector('[data-el="panel-title"]'),
    pills: root.querySelector('[data-el="pills"]'),
    bitsText: root.querySelector('[data-el="bits-text"]'),
    meaningText: root.querySelector('[data-el="meaning-text"]'),
    bulbBank: root.querySelector('[data-el="bulb-bank"]'),
    argoCard: root.querySelector('[data-el="argo-card"]'),
    argoEyesNormal: root.querySelector('[data-el="argo-eyes-normal"]'),
    argoEyesHappy: root.querySelector('[data-el="argo-eyes-happy"]'),
    argoScreen: root.querySelector('[data-el="argo-screen"]'),
    argoPurrFx: root.querySelector('[data-el="argo-purr-fx"]'),
    argoStatus: root.querySelector('[data-el="argo-status"]'),
    refTitle: root.querySelector('[data-el="ref-title"]'),
    refGrid: root.querySelector('[data-el="ref-grid"]'),
    msgTask: root.querySelector('[data-el="msg-task"]'),
    msgBody: root.querySelector('[data-el="msg-body"]'),
    choiceRow: root.querySelector('[data-el="choice-row"]'),
    msgQuote: root.querySelector('[data-el="msg-quote"]'),
    ctrlOps: root.querySelector('[data-el="ctrl-ops"]'),
    retryBtn: root.querySelector('[data-action="retry"]'),
    prevBtn: root.querySelector('[data-action="prev"]'),
    nextBtn: root.querySelector('[data-action="next"]'),
    stage: root.querySelector('.lab-stage')
  };

  let purrTimer = 0;
  let flashTimer = 0;

  function playTone(type) {
    const audio = ctx?.audio;
    if (!audio || !audio.enabled || !audio.context) return;
    const ac = audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);

    if (type === 'on') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === 'off') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(480, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.08);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === 'purr') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      osc.frequency.setValueAtTime(783.99, now + 0.18);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.start(now);
      osc.stop(now + 0.34);
    } else if (type === 'nudge') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(330, now);
      osc.frequency.setValueAtTime(294, now + 0.1);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    }
  }

  function showPop(text) {
    const old = el.stage.querySelector('.pop-fx');
    if (old) old.remove();
    const div = document.createElement('div');
    div.className = 'pop-fx';
    div.textContent = text;
    el.stage.appendChild(div);
    setTimeout(() => { if (div.parentNode) div.remove(); }, 950);
  }

  function triggerPurr(label) {
    purrTimer = 1800;
    el.argoCard.classList.add('is-purring');
    el.argoEyesNormal.style.display = 'none';
    el.argoEyesHappy.style.display = '';
    el.argoPurrFx.style.display = '';
    el.argoStatus.textContent = label || '開心呼嚕！';
    playTone('purr');
    showPop('呼嚕～♪');
  }

  function stopPurr() {
    purrTimer = 0;
    el.argoCard.classList.remove('is-purring');
    el.argoEyesNormal.style.display = '';
    el.argoEyesHappy.style.display = 'none';
    el.argoPurrFx.style.display = 'none';
  }

  function pickDecodeSequence() {
    const arr = [...decodePool];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, 3);
  }

  function currentTarget() {
    if (state.step === 1) return step1Targets[state.subIndex];
    if (state.step === 2) return state.phase === 'build' ? 'a' : 'A';
    return state.decodeTargets[state.subIndex];
  }

  function initStep(stepNum, isPoster = false) {
    state.step = stepNum;
    state.subIndex = 0;
    state.guess = null;
    state.flashIndex = -1;
    state.feedback = '';
    state.solved = false;
    stopPurr();
    el.argoStatus.textContent = '繼續試試看！';

    if (stepNum === 1) {
      state.phase = 'build';
      state.bits = [0, 0, 0];
      state.step1Done = [false, false, false];
    } else if (stepNum === 2) {
      if (isPoster) {
        state.phase = 'guess';
        state.bits = [0, 1, 1, 0, 0, 0, 0, 1];
        triggerPurr('做出 a 了！');
      } else {
        state.phase = 'build';
        state.bits = [0, 0, 0, 0, 0, 0, 0, 0];
      }
    } else {
      state.phase = 'decode';
      state.decodeTargets = pickDecodeSequence();
      state.decodeSolved = [false, false, false];
      const firstChar = state.decodeTargets[0];
      const entry = CHAR_TABLE.find(c => c.key === firstChar);
      state.bits = entry.code.split('').map(Number);
    }
    render();
  }

  function toggleBit(idx) {
    if (state.step === 3) return;
    if (state.step === 2 && state.phase !== 'build') return;
    if (idx < 0 || idx >= state.bits.length) return;
    state.bits[idx] = state.bits[idx] ? 0 : 1;
    state.flashIndex = -1;
    playTone(state.bits[idx] ? 'on' : 'off');
    showPop(state.bits[idx] ? '喀！ON' : '喀！OFF');
    render();
  }

  function checkAnswer() {
    const bitsStr = state.bits.join('');
    const meaning = decodeBits(bitsStr, state.step);

    if (state.step === 1) {
      const targetNum = step1Targets[state.subIndex];
      const targetInfo = NUM_TABLE.find(n => n.key === targetNum);
      if (meaning === targetNum) {
        state.step1Done[state.subIndex] = true;
        triggerPurr(`做對數字 ${targetNum}！`);
        if (state.subIndex < step1Targets.length - 1) {
          state.subIndex += 1;
          state.bits = [0, 0, 0];
          state.feedback = `答對了！上一個是 ${targetNum}。現在換下一題：做出 ${step1Targets[state.subIndex]}。`;
        } else {
          state.phase = 'result';
          state.solved = true;
          state.feedback = '全部答對！位元排在一起，就能代表數字！';
        }
      } else {
        playTone('nudge');
        state.feedback = `還差一點點！看看課文的表：${targetNum} 是 ${targetInfo.short}。`;
      }
      render();
      return;
    }

    if (state.step === 2 && state.phase === 'build') {
      if (meaning === 'a') {
        state.phase = 'guess';
        state.feedback = '太棒了！你做出小寫 a（01100001）了！';
        triggerPurr('做出 a 了！');
      } else {
        playTone('nudge');
        state.feedback = '看看課文的表：a 是 01100001，再調整看看！';
      }
      render();
    }
  }

  function runDemo() {
    if (state.step === 1) {
      if (state.solved) return;
      const targetNum = step1Targets[state.subIndex];
      const targetInfo = NUM_TABLE.find(n => n.key === targetNum);
      state.bits = targetInfo.bits3.split('').map(Number);
      state.step1Done[state.subIndex] = true;
      triggerPurr(`示範做出 ${targetNum}！`);
      if (state.subIndex < step1Targets.length - 1) {
        const nextNum = step1Targets[state.subIndex + 1];
        state.feedback = `示範完成！剛剛排出了 ${targetNum}。按「再試一次」可自己排，或繼續挑戰做出 ${nextNum}！`;
        state.phase = 'sub_done';
      } else {
        state.phase = 'result';
        state.solved = true;
        state.feedback = '全部完成！位元排在一起，就能代表數字！';
      }
      render();
      return;
    }

    if (state.step === 2) {
      if (state.phase === 'build') {
        state.bits = [0, 1, 1, 0, 0, 0, 0, 1];
        state.phase = 'guess';
        state.feedback = '示範做出小寫 a（01100001）！接下來猜猜看要變成大寫 A。';
        triggerPurr('做出 a 了！');
        render();
        return;
      }
      if (state.phase === 'guess' || state.phase === 'result') {
        if (!state.guess) state.guess = '1';
        state.bits = [0, 1, 1, 0, 0, 0, 0, 1];
        state.bits[2] = 0; // Only flip the 3rd bulb from left (index 2): 01100001 -> 01000001
        state.flashIndex = 2;
        state.phase = 'result';
        state.solved = true;
        clearTimeout(flashTimer);
        flashTimer = setTimeout(() => {
          state.flashIndex = -1;
          render();
        }, 2000);
        const rightGuess = state.guess === '1';
        const guessLine = rightGuess ? '你猜對了，只要改 1 顆！' : '答案是只要改 1 顆喔！';
        state.feedback = `${guessLine}只改一個位元，a 就變成 A！`;
        triggerPurr('a 變成 A 了！');
        render();
      }
      return;
    }

    if (state.step === 3 && !state.solved) {
      handleDecodeChoice(currentTarget());
    }
  }

  function nextStep1Sub() {
    if (state.step === 1 && state.phase === 'sub_done') {
      state.subIndex += 1;
      state.bits = [0, 0, 0];
      state.phase = 'build';
      state.feedback = '';
      stopPurr();
      el.argoStatus.textContent = '繼續試試看！';
      render();
    }
  }

  function handleDecodeChoice(letter) {
    if (state.step !== 3 || state.solved) return;
    const target = currentTarget();
    if (letter === target) {
      state.decodeSolved[state.subIndex] = true;
      triggerPurr(`答對了，是 ${target}！`);
      if (state.subIndex < 2) {
        state.subIndex += 1;
        const nextChar = state.decodeTargets[state.subIndex];
        const entry = CHAR_TABLE.find(c => c.key === nextChar);
        state.bits = entry.code.split('').map(Number);
        state.feedback = `答對了，剛剛是 ${target}！接著看下一組燈泡代表哪個字母？`;
      } else {
        state.phase = 'result';
        state.solved = true;
        state.feedback = '答對 3 題完成！電腦就是用很長很長的 1 和 0 來存資料的。';
      }
    } else {
      playTone('nudge');
      state.feedback = `不是 ${letter} 喔！對照右邊的課文字母表再找找看。`;
    }
    render();
  }

  function renderBulbs() {
    const count = state.bits.length;
    el.bulbBank.className = count === 3 ? 'bulb-bank is-3' : 'bulb-bank';
    el.bulbBank.innerHTML = state.bits.map((bit, idx) => {
      const isOn = bit === 1;
      const locked = state.step === 3 || (state.step === 2 && state.phase !== 'build');
      const flash = state.flashIndex === idx;
      const cls = [
        'bit-unit',
        isOn ? 'is-on' : '',
        locked ? 'is-locked' : '',
        flash ? 'is-flash' : ''
      ].filter(Boolean).join(' ');
      const glassFill = isOn ? '#ffd54f' : '#4a5a5d';
      const innerFill = isOn ? '#fff7cc' : '#65777a';
      const filament = isOn ? '#e3a600' : '#2f3a3c';
      return `
        <div class="${cls}" role="button" tabindex="${locked ? -1 : 0}" data-bit-idx="${idx}"
             aria-pressed="${isOn}" aria-label="第 ${idx + 1} 顆燈泡，目前 ${isOn ? 'ON 1' : 'OFF 0'}">
          <span class="bit-idx">#${idx + 1}</span>
          ${flash ? '<span class="flash-tag">只改這顆！</span>' : ''}
          <svg class="bulb-svg" viewBox="0 0 44 52" aria-hidden="true">
            <path d="M12 22 C12 11 32 11 32 22 C32 28 28 31 27 36 L17 36 C16 31 12 28 12 22 Z"
                  fill="${glassFill}" stroke="#152527" stroke-width="2"/>
            <ellipse cx="19" cy="18" rx="3" ry="5" fill="${innerFill}" opacity="0.75"/>
            <path d="M19 35 L19 25 L22 28 L25 25 L25 35" fill="none" stroke="${filament}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="16" y="36" width="12" height="5" rx="1.5" fill="#9fb2b5" stroke="#152527" stroke-width="1.5"/>
            <rect x="18" y="41" width="8" height="4" rx="1.5" fill="#6b7f82" stroke="#152527" stroke-width="1.5"/>
          </svg>
          <div class="toggle-track"><div class="toggle-thumb"></div></div>
          <div class="bit-digit">${bit}</div>
        </div>
      `;
    }).join('');
  }

  function render() {
    const bitsStr = state.bits.join('');
    const meaning = decodeBits(bitsStr, state.step);

    // Tabs
    el.tabs.forEach(tab => {
      const s = Number(tab.dataset.step);
      const active = s === state.step;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    // Mute icon
    const enabled = ctx?.audio?.enabled !== false;
    el.muteBtn.textContent = enabled ? '🔊' : '🔇';
    el.muteBtn.setAttribute('aria-label', enabled ? '關閉聲音' : '開啟聲音');
    el.muteBtn.title = enabled ? '關閉聲音' : '開啟聲音';

    // Panel header & pills
    if (state.step === 1) {
      el.panelTitle.textContent = '位元控制器（3 顆燈泡）';
      el.led.classList.remove('is-locked');
      el.pills.innerHTML = step1Targets.map((num, i) => {
        const done = state.step1Done[i];
        const curr = !state.solved && i === state.subIndex;
        return `<span class="round-pill ${done ? 'is-done' : curr ? 'is-current' : ''}">${done ? '✓' : ''}${num}</span>`;
      }).join('');
    } else if (state.step === 2) {
      el.panelTitle.textContent = '位元控制器（8 顆燈泡）';
      el.led.classList.toggle('is-locked', state.phase !== 'build');
      el.pills.innerHTML = `
        <span class="round-pill ${state.phase !== 'build' ? 'is-done' : 'is-current'}">a</span>
        <span class="round-pill ${state.solved ? 'is-done' : state.phase === 'guess' ? 'is-current' : ''}">A</span>
      `;
    } else {
      el.panelTitle.textContent = '解碼鎖定中（8 顆燈泡）';
      el.led.classList.add('is-locked');
      el.pills.innerHTML = state.decodeTargets.map((ch, i) => {
        const done = state.decodeSolved[i];
        const curr = !state.solved && i === state.subIndex;
        return `<span class="round-pill ${done ? 'is-done' : curr ? 'is-current' : ''}">${done ? ch : `第${i + 1}題`}</span>`;
      }).join('');
    }

    // Readout screen & Argo chest screen
    el.bitsText.textContent = bitsStr;
    const displayVal = meaning !== null ? String(meaning) : '？';
    el.meaningText.textContent = displayVal;
    el.meaningText.classList.toggle('is-unknown', meaning === null);
    el.argoScreen.textContent = displayVal;

    // Bulbs
    renderBulbs();

    // Reference Table
    if (state.step === 1) {
      el.refTitle.textContent = '課文數字表';
      el.refGrid.innerHTML = NUM_TABLE.map(row => `
        <div class="ref-item ${meaning === row.key ? 'is-match' : ''}">
          <span class="ref-key">${row.key}</span>
          <span class="ref-code">${row.short}</span>
        </div>
      `).join('');
    } else {
      el.refTitle.textContent = '課文字母表';
      const highlightKey = state.step === 3 && !state.solved ? null : meaning;
      el.refGrid.innerHTML = CHAR_TABLE.map(row => `
        <div class="ref-item ${highlightKey === row.key ? 'is-match' : ''}">
          <span class="ref-key">${row.key}</span>
          <span class="ref-code">${row.code}</span>
        </div>
      `).join('');
    }

    // Message Card & Control Card
    el.choiceRow.innerHTML = '';
    el.choiceRow.className = 'choice-row';
    el.ctrlOps.innerHTML = '';

    if (state.step === 1) {
      const targetNum = step1Targets[state.subIndex];
      el.msgTask.textContent = state.solved
        ? '步驟 ① 完成！'
        : `題目（第 ${state.subIndex + 1}/3 題）：做出 ${targetNum}`;
      el.msgBody.textContent = state.feedback || `點燈泡或開關，排出代表 ${targetNum} 的燈號，再按「檢查」。`;
      el.msgQuote.textContent = state.solved
        ? '課本說：「當許多位元組合在一起時，它們可以組成字母、數字和其他符號。」'
        : '提示：不足 3 位的數字，前面補 0 也算對（例如 2 是 010）。';

      if (state.phase === 'sub_done') {
        el.ctrlOps.innerHTML = `<button type="button" class="ck-ui-op is-on" data-action="next-sub">下一題（做出 ${step1Targets[state.subIndex + 1]}）</button>`;
      } else if (!state.solved) {
        el.ctrlOps.innerHTML = `
          <button type="button" class="ck-ui-op is-on" data-action="check">檢查</button>
          <button type="button" class="ck-ui-op" data-action="demo">示範</button>
        `;
      }
    } else if (state.step === 2) {
      if (state.phase === 'build') {
        el.msgTask.textContent = '題目：做出小寫 a';
        el.msgBody.textContent = state.feedback || '對照右邊課文表，點 8 顆燈泡排出 a（01100001），再按「檢查」。';
        el.msgQuote.textContent = '提示：從左數第 1 顆到第 8 顆，亮黃燈是 1，暗灰是 0。';
        el.ctrlOps.innerHTML = `
          <button type="button" class="ck-ui-op is-on" data-action="check">檢查</button>
          <button type="button" class="ck-ui-op" data-action="demo">示範</button>
        `;
      } else if (state.phase === 'guess') {
        el.msgTask.textContent = '猜一猜：要變成大寫 A，要改幾顆燈泡？';
        el.msgBody.textContent = state.feedback || '先選一個答案，再按右邊的「示範」看看變化！';
        el.msgQuote.textContent = '比較課文表：a 是 01100001，A 是 01000001。';
        const options = [
          { id: '1', label: '💡 1 顆' },
          { id: '3', label: '💡 3 顆' },
          { id: '8', label: '💡 全部 8 顆' }
        ];
        el.choiceRow.innerHTML = options.map(opt => `
          <button type="button" class="ck-ui-choice ${state.guess === opt.id ? 'is-selected' : ''}" data-guess="${opt.id}">
            ${opt.label}
          </button>
        `).join('');
        // Shared spec: hide operation buttons (including 示範) BEFORE guessing!
        if (state.guess) {
          el.ctrlOps.innerHTML = `<button type="button" class="ck-ui-op is-on" data-action="demo">示範</button>`;
        }
      } else {
        el.msgTask.textContent = '步驟 ② 完成！';
        el.msgBody.textContent = state.feedback;
        el.msgQuote.textContent = '課本說：「換掉一個位元，就變成另一個字母（a 和 A 只差一個位元）。」';
        el.ctrlOps.innerHTML = `<button type="button" class="ck-ui-op" data-action="demo">再看一次示範</button>`;
      }
    } else {
      el.msgTask.textContent = state.solved
        ? '步驟 ③ 完成！'
        : `解碼挑戰（第 ${state.subIndex + 1}/3 題）：燈泡代表哪個字母？`;
      el.msgBody.textContent = state.feedback || '燈泡已鎖定，對照課文字母表，點選正確的字母！';
      el.msgQuote.textContent = state.solved
        ? QUOTE_MAIN
        : '提示：看清楚哪幾顆燈泡是亮的（1），再對照右邊表格。';

      if (!state.solved) {
        el.choiceRow.className = 'choice-row is-decode';
        el.choiceRow.innerHTML = CHAR_TABLE.map(c => `
          <button type="button" class="ck-ui-choice" data-decode="${c.key}">${c.key}</button>
        `).join('');
      }
    }

    // Navigation buttons
    el.prevBtn.disabled = state.step === 1;
    el.nextBtn.disabled = state.step === 3;
  }

  // Event delegation inside root
  root.addEventListener('click', (e) => {
    const tab = e.target.closest('.ck-ui-tab');
    if (tab) {
      initStep(Number(tab.dataset.step));
      return;
    }

    const bitEl = e.target.closest('[data-bit-idx]');
    if (bitEl) {
      toggleBit(Number(bitEl.dataset.bitIdx));
      return;
    }

    const guessBtn = e.target.closest('[data-guess]');
    if (guessBtn) {
      state.guess = guessBtn.dataset.guess;
      playTone('on');
      render();
      return;
    }

    const decodeBtn = e.target.closest('[data-decode]');
    if (decodeBtn) {
      handleDecodeChoice(decodeBtn.dataset.decode);
      return;
    }

    const actEl = e.target.closest('[data-action]');
    if (!actEl) return;
    const action = actEl.dataset.action;

    if (action === 'mute') {
      if (ctx?.audio?.setEnabled) {
        ctx.audio.setEnabled(!ctx.audio.enabled);
      }
      render();
    } else if (action === 'check') {
      checkAnswer();
    } else if (action === 'demo') {
      runDemo();
    } else if (action === 'next-sub') {
      nextStep1Sub();
    } else if (action === 'retry') {
      initStep(state.step);
    } else if (action === 'prev' && state.step > 1) {
      initStep(state.step - 1);
    } else if (action === 'next' && state.step < 3) {
      initStep(state.step + 1);
    }
  }, { signal });

  // Keyboard support on bit units (Enter/Space on focused bulb)
  root.addEventListener('keydown', (e) => {
    const bitEl = e.target.closest('[data-bit-idx]');
    if (bitEl && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      e.stopPropagation();
      toggleBit(Number(bitEl.dataset.bitIdx));
    }
  }, { signal });

  // Global keyboard shortcuts: 1-8 toggle bulbs, Enter=check, Space=demo, R=reset
  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key >= '1' && e.key <= '8') {
      const idx = Number(e.key) - 1;
      if (idx < state.bits.length) {
        e.preventDefault();
        toggleBit(idx);
      }
    } else if (e.key === 'Enter') {
      if (document.activeElement && root.contains(document.activeElement) && document.activeElement.tagName === 'BUTTON') return;
      if (state.step === 1 && state.phase === 'sub_done') {
        e.preventDefault();
        nextStep1Sub();
      } else if ((state.step === 1 && !state.solved) || (state.step === 2 && state.phase === 'build')) {
        e.preventDefault();
        checkAnswer();
      }
    } else if (e.key === ' ') {
      if (document.activeElement && root.contains(document.activeElement) && document.activeElement.tagName === 'BUTTON') return;
      if (state.step === 2 && state.phase === 'guess' && !state.guess) return;
      e.preventDefault();
      runDemo();
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      initStep(state.step);
    }
  }, { signal });

  // Frame tick for purr timer
  if (ctx?.onTick) {
    ctx.onTick((dt) => {
      if (purrTimer > 0) {
        purrTimer -= dt;
        if (purrTimer <= 0) {
          stopPurr();
          el.argoStatus.textContent = state.solved ? '任務完成！' : '繼續試試看！';
        }
      }
    });
  }

  // Test hook
  (window.__labs ||= {})['L2_binary'] = {
    setStep(n) {
      const stepNum = Math.min(3, Math.max(1, Number(n) || 1));
      initStep(stepNum);
    },
    setParam(key, value) {
      if (key === 'bits' && typeof value === 'string') {
        const clean = value.replace(/[^01]/g, '');
        if (clean.length === 3 || clean.length === 8) {
          state.bits = clean.split('').map(Number);
          render();
        }
      } else if (key === 'guess') {
        state.guess = String(value);
        render();
      } else if (key === 'target') {
        if (state.step === 1) {
          const idx = step1Targets.indexOf(Number(value));
          if (idx >= 0) {
            state.subIndex = idx;
            state.bits = [0, 0, 0];
            state.phase = 'build';
            render();
          }
        } else if (state.step === 3 && decodePool.includes(String(value))) {
          state.decodeTargets[state.subIndex] = String(value);
          const entry = CHAR_TABLE.find(c => c.key === String(value));
          state.bits = entry.code.split('').map(Number);
          render();
        }
      }
    },
    run() {
      runDemo();
    },
    state() {
      const bitsStr = state.bits.join('');
      return {
        step: state.step,
        phase: state.phase,
        bits: bitsStr,
        meaning: decodeBits(bitsStr, state.step),
        target: currentTarget(),
        solved: state.solved
      };
    }
  };

  function reset() {
    initStep(1, false);
  }

  function destroy() {
    stopPurr();
    clearTimeout(flashTimer);
  }

  initStep(1, ctx?.shot === 'poster');
  return { reset, destroy };
}
