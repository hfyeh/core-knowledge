export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--bd:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-soft:#e6f5f7;--accent:#f2a28a;--ok-bg:#e7f6ee;--ok-bd:#88cba6;--warn-bg:#fff4ec;--warn-bd:#f2b79c;--radius:14px;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--bg);color:var(--ink);font-family:var(--font);font-size:16px;line-height:1.5;border:1px solid var(--bd);border-radius:var(--radius);overflow-x:clip}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;min-width:0;gap:6px}.lab .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap;padding-inline:4px}.lab .ck-ui-icon{flex:0 0 44px;width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--bd);background:#10213d;margin-bottom:10px}.lab-canvas{display:block;width:100%;height:auto;touch-action:none;user-select:none;-webkit-user-select:none}.lab-bottom{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:10px;align-items:stretch}.lab-card{background:var(--card);border:1px solid var(--bd);border-radius:var(--radius);padding:12px 14px;min-width:0}.lab-msg{display:flex;flex-direction:column;gap:10px}.lab-step-title{margin:0;font-size:17px;font-weight:700;color:var(--pri)}.lab-prompt{margin:0;font-size:16px;font-weight:600;color:var(--ink)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-choice{flex:1 1 124px;min-height:52px;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding-inline:10px}.lab-choice-ico{width:28px;height:28px;flex:0 0 28px;display:block}.lab-result{border-radius:12px;padding:10px 12px;border:1px solid var(--ok-bd);background:var(--ok-bg);display:flex;flex-direction:column;gap:4px}.lab-result.is-retry{border-color:var(--warn-bd);background:var(--warn-bg)}.lab-result-head{margin:0;font-size:17px;font-weight:700;color:var(--ink)}.lab-result-body{margin:0;font-size:15px;color:var(--ink)}.lab-quote{margin:0;padding:8px 10px;background:var(--pri-soft);border-left:3px solid var(--pri);border-radius:0 10px 10px 0;font-size:15px;color:var(--ink)}.lab-ctrl{display:flex;flex-direction:column;gap:10px}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-ops-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.lab .ck-ui-op{flex:1 1 auto;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding-inline:10px}.lab-day-pill{flex:0 0 auto;min-height:44px;padding:0 12px;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;background:var(--pri-soft);border:1px solid var(--bd);color:var(--pri);font-weight:700;font-size:16px;white-space:nowrap}.lab-sec-wrap{display:flex;justify-content:flex-start}.lab .ck-ui-sec{min-height:44px;display:inline-flex;align-items:center;justify-content:center;padding-inline:12px}.lab .ck-ui-nav{margin-top:auto;display:flex;justify-content:flex-end;gap:8px;width:100%}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;padding-inline:12px}.lab [hidden]{display:none !important}.lab-kbd-hint{margin:0;font-size:14px;color:var(--muted)}@media (max-width:559px){.lab{padding:8px}.lab-bottom{grid-template-columns:minmax(0,1fr)}.lab .ck-ui-tabs{gap:4px}.lab .ck-ui-tab{padding-inline:2px;white-space:nowrap}.lab-card{padding:10px 12px}.lab-kbd-hint{display:none}}";
export const html = "<div class=\"lab\" data-lab=\"A3_moon_phases\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" aria-selected=\"true\" data-tab=\"1\">① 胖或瘦</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-tab=\"2\">② 下一週</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-tab=\"3\">③ 一個月</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"靜音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\" data-stage><canvas class=\"lab-canvas\" data-canvas aria-label=\"月亮日記互動場景\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-card lab-msg\" data-msg><h3 class=\"lab-step-title\" data-title></h3><p class=\"lab-prompt\" data-prompt></p><div class=\"lab-choices\" data-choices></div><div class=\"lab-result\" data-result hidden><p class=\"lab-result-head\" data-result-head></p><p class=\"lab-result-body\" data-result-body></p></div><p class=\"lab-quote\" data-quote hidden></p></div><div class=\"lab-card lab-ctrl\" data-ctrl><div class=\"lab-ops\" data-ops hidden><div class=\"lab-ops-row\"><button type=\"button\" class=\"ck-ui-op\" data-primary-op></button><span class=\"lab-day-pill\" data-day-pill>第 3 天</span></div><div class=\"lab-ops-row\"><button type=\"button\" class=\"ck-ui-op\" data-next-night hidden>下一個晚上 →</button><button type=\"button\" class=\"ck-ui-op\" data-demo>示範</button></div><p class=\"lab-kbd-hint\">點月亮或按右方向鍵前進一晚，空白鍵示範。</p></div><div class=\"lab-sec-wrap\" data-sec-wrap hidden><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
const CYCLE = 29.5;
const HALF_CYCLE = CYCLE / 2;

const DIARY_SLOTS = [
  { day: 0, label: '第 0 天', short: '第0天', name: '新月' },
  { day: 7, label: '第 7 天', short: '第7天', name: '半月' },
  { day: 15, label: '第 15 天', short: '第15天', name: '滿月' },
  { day: 22, label: '第 22 天', short: '第22天', name: '半月' },
  { day: 29.5, label: '第 29 天', short: '第29天', name: '新月' }
];

const CRATERS = [
  { x: -0.32, y: -0.26, r: 0.21 },
  { x: 0.14, y: -0.35, r: 0.15 },
  { x: 0.34, y: -0.06, r: 0.18 },
  { x: 0.20, y: 0.30, r: 0.14 },
  { x: -0.22, y: 0.25, r: 0.23 },
  { x: -0.04, y: 0.04, r: 0.09 }
];

const STEP_CONFIG = {
  1: {
    title: '① 月亮變胖還是變瘦？',
    startDay: 3,
    targetDay: 7,
    baseFilled: [true, false, false, false, false],
    targetSlot: 1,
    question: '接下來幾個晚上，月亮亮的部分會？',
    choices: [
      { label: '越來越多', icon: 'full', correct: true },
      { label: '越來越少', icon: 'new', correct: false }
    ],
    actHint: '按「下一個晚上 →」，觀察到第 7 天。',
    primaryLabel: '下一個晚上 →',
    primaryMode: 'night',
    showExtraNight: false,
    demoSpeed: 1.9,
    okHead: '猜對了！亮的部分越來越多喔！',
    retryHead: '再看看！亮的部分越來越多喔！',
    finding: '眉月慢慢變胖，一週後變成半月。',
    quote: '課本說：月亮的形狀在一個月的時間裡會發生變化。'
  },
  2: {
    title: '② 預測下一週',
    startDay: 7,
    targetDay: 15,
    baseFilled: [true, true, false, false, false],
    targetSlot: 2,
    question: '再過一週，月亮會是什麼形狀？',
    choices: [
      { label: '滿月', icon: 'full', correct: true },
      { label: '眉月', icon: 'waxing', correct: false },
      { label: '新月', icon: 'new', correct: false }
    ],
    actHint: '按「過一週 →」，看看第 15 天的月亮。',
    primaryLabel: '過一週 →',
    primaryMode: 'demo',
    showExtraNight: true,
    demoSpeed: 2.8,
    okHead: '猜對了！是滿月喔！',
    retryHead: '再看看！是滿月喔！',
    finding: '半月再過一週，就變成圓圓的滿月。',
    quote: '課本說：這些變化以可預測的規律發生。'
  },
  3: {
    title: '③ 一個月後',
    startDay: 15,
    targetDay: 29.5,
    baseFilled: [true, true, true, false, false],
    targetSlot: 4,
    question: '從新月開始，大約一個月後，月亮會變成？',
    choices: [
      { label: '又是新月', icon: 'new', correct: true },
      { label: '一直是滿月', icon: 'full', correct: false }
    ],
    actHint: '按「播放一個月」，看月亮怎麼變化。',
    primaryLabel: '播放一個月',
    primaryMode: 'demo',
    showExtraNight: true,
    demoSpeed: 3.3,
    okHead: '猜對了！又回到新月喔！',
    retryHead: '再看看！又回到新月喔！',
    finding: '月亮的形狀大約一個月重複一次。',
    quote: '課本說：林掌握了規律，能預測下一週的月亮。'
  }
};

function normDay(day) {
  if (day >= CYCLE - 0.001) return CYCLE;
  if (day <= 0) return 0;
  return day;
}

function getLitFraction(day) {
  return (1 - Math.cos((2 * Math.PI * day) / CYCLE)) / 2;
}

function getPhaseName(day) {
  const lit = getLitFraction(day);
  if (lit < 0.03) return '新月';
  if (lit < 0.35) return '眉月';
  if (lit < 0.93) return '半月';
  return '滿月';
}

function displayDayNumber(day) {
  return day >= CYCLE - 0.01 ? 29 : Math.floor(day + 0.001);
}

function makeMiniMoonSVG(kind) {
  const base = '<circle cx="16" cy="16" r="12.5" fill="#36465f" stroke="#7d94b5" stroke-width="1.3"/>';
  if (kind === 'full') {
    return (
      '<svg class="lab-choice-ico" viewBox="0 0 32 32" aria-hidden="true">' +
      '<circle cx="16" cy="16" r="12.5" fill="#f7f1d4" stroke="#d9d1ad" stroke-width="1"/>' +
      '<circle cx="12" cy="12" r="2.7" fill="#dfd7b8"/>' +
      '<circle cx="20" cy="18" r="2.3" fill="#dfd7b8"/>' +
      '<circle cx="13" cy="21" r="1.9" fill="#e5dec2"/>' +
      '</svg>'
    );
  }
  if (kind === 'waxing') {
    return (
      '<svg class="lab-choice-ico" viewBox="0 0 32 32" aria-hidden="true">' +
      base +
      '<path d="M16 3.5 A12.5 12.5 0 0 1 16 28.5 A7.8 12.5 0 0 0 16 3.5 Z" fill="#f7f1d4"/>' +
      '</svg>'
    );
  }
  return (
    '<svg class="lab-choice-ico" viewBox="0 0 32 32" aria-hidden="true">' +
    base +
    '<circle cx="12" cy="12" r="2.2" fill="#2a384e"/>' +
    '<circle cx="20" cy="19" r="2" fill="#2a384e"/>' +
    '</svg>'
  );
}

function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function roundRectPath(c, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rad, y);
  c.arcTo(x + w, y, x + w, y + h, rad);
  c.arcTo(x + w, y + h, x, y + h, rad);
  c.arcTo(x, y + h, x, y, rad);
  c.arcTo(x, y, x + w, y, rad);
  c.closePath();
}

export function mount(root, ctx) {
  const signal = ctx?.signal;
  const reducedMotion = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const isPoster = ctx?.shot === 'poster';

  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const c = canvas.getContext('2d');

  const tabs = Array.from(root.querySelectorAll('[data-tab]'));
  const muteBtn = root.querySelector('[data-mute]');
  const titleEl = root.querySelector('[data-title]');
  const promptEl = root.querySelector('[data-prompt]');
  const choicesEl = root.querySelector('[data-choices]');
  const resultEl = root.querySelector('[data-result]');
  const resultHeadEl = root.querySelector('[data-result-head]');
  const resultBodyEl = root.querySelector('[data-result-body]');
  const quoteEl = root.querySelector('[data-quote]');

  const opsEl = root.querySelector('[data-ops]');
  const primaryOpBtn = root.querySelector('[data-primary-op]');
  const nextNightBtn = root.querySelector('[data-next-night]');
  const demoBtn = root.querySelector('[data-demo]');
  const dayPill = root.querySelector('[data-day-pill]');
  const secWrap = root.querySelector('[data-sec-wrap]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  // Pre-generate deterministic stars & clouds for the night sky
  const rand = seededRand(202603);
  const stars = Array.from({ length: 42 }, () => ({
    u: rand(),
    v: rand() * 0.78,
    r: 0.9 + rand() * 1.9,
    speed: 0.8 + rand() * 1.8,
    phase: rand() * Math.PI * 2,
    big: rand() > 0.84
  }));
  const clouds = [
    { u: 0.16, v: 0.34, w: 0.22, h: 0.11, spd: 0.008 },
    { u: 0.74, v: 0.22, w: 0.26, h: 0.12, spd: 0.006 },
    { u: 0.62, v: 0.56, w: 0.20, h: 0.09, spd: 0.007 }
  ];

  const s = {
    step: 1,
    phase: 'guess',
    day: 3,
    visDay: 3,
    selectedChoice: -1,
    filled: [true, false, false, false, false],
    slotPop: [0, 0, 0, 0, 0],
    arrowProg: 0,
    demoActive: false,
    time: isPoster ? 0.8 : 0,
    moonHover: false,
    moonPulse: 0,
    muted: Boolean(ctx?.audio?.muted),
    particles: []
  };

  let layout = { w: 640, h: 427, dpr: 1, skyH: 238, moonX: 320, moonY: 120, moonR: 58 };
  let audioCtx = null;
  let dragging = false;
  let dragStartX = 0;
  let dragStartDay = 0;
  let dragMoved = false;

  // Lightweight Web Audio synthesizer respecting mute state
  function ensureAudio() {
    if (s.muted || reducedMotion && false) return null;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playTone(freq, dur, vol, type = 'sine', delay = 0) {
    if (s.muted) return;
    const ac = ensureAudio();
    if (!ac) return;
    try {
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch {
      // Ignore audio failures on locked devices
    }
  }

  function sndStep() {
    playTone(392 + (s.day % 8) * 18, 0.14, 0.045, 'triangle');
  }
  function sndSlot() {
    playTone(523.25, 0.22, 0.05, 'sine', 0);
    playTone(659.25, 0.26, 0.045, 'sine', 0.08);
  }
  function sndWin() {
    playTone(523.25, 0.24, 0.055, 'sine', 0);
    playTone(659.25, 0.24, 0.055, 'sine', 0.09);
    playTone(783.99, 0.34, 0.055, 'sine', 0.18);
  }

  function spawnSparkles(x, y, count) {
    if (reducedMotion || isPoster) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (rand() - 0.5) * 0.4;
      const spd = 28 + rand() * 56;
      s.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 10,
        r: 3.5 + rand() * 4,
        life: 0.7 + rand() * 0.45,
        age: 0,
        color: i % 2 === 0 ? '#ffe99d' : '#fff7dc'
      });
    }
  }

  function applyStep(n, preservePoster = false) {
    const stepNum = Math.max(1, Math.min(3, Math.round(Number(n) || 1)));
    const cfg = STEP_CONFIG[stepNum];
    s.step = stepNum;
    s.phase = 'guess';
    s.day = cfg.startDay;
    s.visDay = cfg.startDay;
    s.selectedChoice = -1;
    s.filled = cfg.baseFilled.slice();
    s.slotPop = [0, 0, 0, 0, 0];
    s.arrowProg = 0;
    s.demoActive = false;
    s.particles = [];
    if (preservePoster) {
      s.phase = 'result';
      s.day = 15;
      s.visDay = 15;
      s.selectedChoice = 0;
      s.filled = [true, true, true, false, false];
    }
    syncUI();
    draw();
  }

  function syncMuteUI() {
    muteBtn.textContent = s.muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', s.muted ? 'true' : 'false');
    muteBtn.setAttribute('aria-label', s.muted ? '開啟聲音' : '靜音');
  }

  function syncUI() {
    const cfg = STEP_CONFIG[s.step];

    tabs.forEach((btn) => {
      const idx = Number(btn.getAttribute('data-tab'));
      const active = idx === s.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    titleEl.textContent = cfg.title;
    syncMuteUI();

    // Update choices cleanly
    choicesEl.innerHTML = '';
    if (s.phase === 'guess' || s.phase === 'act' || s.phase === 'result') {
      promptEl.textContent = s.phase === 'act' ? cfg.actHint : cfg.question;
      cfg.choices.forEach((ch, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (s.selectedChoice === idx ? ' is-selected' : '');
        b.setAttribute('aria-pressed', s.selectedChoice === idx ? 'true' : 'false');
        b.innerHTML = makeMiniMoonSVG(ch.icon) + '<span>' + ch.label + '</span>';
        b.addEventListener('click', () => handleChoice(idx), { signal });
        choicesEl.appendChild(b);
      });
    }

    const showResult = s.phase === 'result';
    resultEl.hidden = !showResult;
    quoteEl.hidden = !showResult;
    if (showResult) {
      const picked = cfg.choices[s.selectedChoice];
      const ok = Boolean(picked && picked.correct);
      resultEl.classList.toggle('is-retry', !ok);
      resultHeadEl.textContent = ok ? cfg.okHead : cfg.retryHead;
      resultBodyEl.textContent = cfg.finding;
      quoteEl.textContent = cfg.quote;
    }

    // Strict rule: hide all op buttons (including demo) before guessing
    const inGuess = s.phase === 'guess';
    opsEl.hidden = inGuess;
    secWrap.hidden = inGuess;
    primaryOpBtn.textContent = cfg.primaryLabel;
    nextNightBtn.hidden = !cfg.showExtraNight;
    demoBtn.classList.toggle('is-on', s.demoActive);
    primaryOpBtn.classList.toggle('is-on', s.demoActive && cfg.primaryMode === 'demo');

    dayPill.textContent = '第 ' + displayDayNumber(s.day) + ' 天';
    prevBtn.disabled = s.step <= 1;
    nextBtn.disabled = s.step >= 3;
  }

  function handleChoice(idx) {
    s.selectedChoice = idx;
    if (s.phase === 'guess') {
      s.phase = 'act';
      playTone(440, 0.12, 0.04, 'sine');
    } else if (s.phase === 'result') {
      // Allow updating guess view feedback smoothly
      playTone(440, 0.1, 0.03, 'sine');
    }
    syncUI();
  }

  function checkMilestones(prevDay, nextDay) {
    let filledAny = false;
    if (s.step === 1 && nextDay >= 7 && !s.filled[1]) {
      s.filled[1] = true;
      s.slotPop[1] = reducedMotion ? 0 : 1;
      filledAny = true;
    }
    if (s.step === 2 && nextDay >= 15 && !s.filled[2]) {
      s.filled[2] = true;
      s.slotPop[2] = reducedMotion ? 0 : 1;
      filledAny = true;
    }
    if (s.step === 3) {
      if (nextDay >= 22 && !s.filled[3]) {
        s.filled[3] = true;
        s.slotPop[3] = reducedMotion ? 0 : 1;
        sndSlot();
      }
      if (nextDay >= CYCLE - 0.01 && !s.filled[4]) {
        s.filled[4] = true;
        s.slotPop[4] = reducedMotion ? 0 : 1;
        filledAny = true;
      }
    }

    const cfg = STEP_CONFIG[s.step];
    if (s.phase === 'act' && prevDay < cfg.targetDay && nextDay >= cfg.targetDay) {
      finishStep();
    } else if (filledAny && s.phase !== 'result') {
      sndSlot();
    }
  }

  function finishStep() {
    s.demoActive = false;
    s.phase = 'result';
    if (s.step === 1) s.filled[1] = true;
    if (s.step === 2) s.filled[2] = true;
    if (s.step === 3) {
      s.filled[3] = true;
      s.filled[4] = true;
      if (reducedMotion || isPoster) s.arrowProg = 1;
    }
    sndWin();
    spawnSparkles(layout.moonX, layout.moonY, 14);
    syncUI();
  }

  function startDemo() {
    const cfg = STEP_CONFIG[s.step];
    if (s.phase === 'guess') return;
    if (s.phase === 'result' || s.day >= cfg.targetDay - 0.01) {
      // Replay cleanly from start of current step
      s.day = cfg.startDay;
      s.visDay = cfg.startDay;
      s.filled = cfg.baseFilled.slice();
      s.arrowProg = 0;
      s.phase = 'act';
    }
    s.demoActive = true;
    playTone(466, 0.12, 0.035, 'triangle');
    syncUI();
  }

  function advanceOneNight() {
    if (s.phase === 'guess') return;
    s.demoActive = false;
    const prev = s.day;
    let next;
    if (s.phase === 'act') {
      const cfg = STEP_CONFIG[s.step];
      if (s.step === 3 && prev >= 29 && prev < CYCLE) {
        next = CYCLE;
      } else {
        next = Math.min(cfg.targetDay, Math.floor(prev + 0.001) + 1);
      }
    } else {
      // Free exploration after result
      if (prev >= CYCLE - 0.01) {
        next = 0;
        s.visDay = 0;
      } else if (prev >= 29) {
        next = CYCLE;
      } else {
        next = Math.floor(prev + 0.001) + 1;
      }
    }
    s.day = normDay(next);
    s.moonPulse = reducedMotion ? 0 : 1;
    sndStep();
    checkMilestones(prev, s.day);
    syncUI();
  }

  function setDayManual(val) {
    const clamped = Math.max(0, Math.min(CYCLE, Number(val) || 0));
    s.demoActive = false;
    s.day = clamped;
    s.visDay = clamped;
    // Mark diary slots reached logically
    if (s.step === 1) {
      s.filled = [true, clamped >= 7, false, false, false];
    } else if (s.step === 2) {
      s.filled = [true, true, clamped >= 15, false, false];
    } else {
      s.filled = [true, true, true, clamped >= 22, clamped >= CYCLE - 0.01];
      if (clamped >= CYCLE - 0.01) s.arrowProg = 1;
    }
    syncUI();
    draw();
  }

  // Sizing & DPR management
  function measure() {
    const w = Math.max(296, Math.min(800, Math.round(stage.clientWidth || root.clientWidth || 640)));
    const ratio = w < 560 ? 1.1 : 1.5;
    const h = Math.max(240, Math.min(480, Math.round(w / ratio)));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';

    const skyH = Math.round(h * (w < 440 ? 0.525 : 0.56));
    const moonR = Math.max(32, Math.min(68, Math.round(Math.min(w * 0.135, skyH * 0.255))));
    const moonX = w / 2;
    const moonY = Math.round(skyH * 0.52);

    layout = { w, h, dpr, skyH, moonX, moonY, moonR };
    draw();
  }

  // Northern Hemisphere lunar sphere renderer (always keeps full dark outline visible)
  function drawMoon(x, y, r, day, opts) {
    const d = normDay(((day % CYCLE) + CYCLE) % CYCLE);
    const fullDark = day >= CYCLE - 0.01 || day <= 0.001;
    const ang = fullDark ? 0 : (2 * Math.PI * d) / CYCLE;
    const k = fullDark ? 1 : Math.cos(ang);
    const lit = (1 - k) / 2;
    const waxing = !fullDark && d < HALF_CYCLE;

    c.save();

    // Soft outer halo in the night sky
    if (opts.halo && lit > 0.02) {
      const breath = reducedMotion ? 1 : 0.94 + Math.sin(s.time * 1.4) * 0.06;
      const hr = r * (1.85 + lit * 0.45) * breath;
      const hg = c.createRadialGradient(x, y, r * 0.8, x, y, hr);
      hg.addColorStop(0, 'rgba(255, 246, 206, ' + (0.14 + lit * 0.26).toFixed(3) + ')');
      hg.addColorStop(1, 'rgba(255, 246, 206, 0)');
      c.fillStyle = hg;
      c.beginPath();
      c.arc(x, y, hr, 0, Math.PI * 2);
      c.fill();
    }

    // Complete dark sphere base so the circular silhouette is always clearly visible
    const bg = c.createRadialGradient(x - r * 0.22, y - r * 0.22, r * 0.1, x, y, r);
    bg.addColorStop(0, opts.onPaper ? '#485973' : '#3a4b65');
    bg.addColorStop(1, opts.onPaper ? '#2d394c' : '#253247');
    c.fillStyle = bg;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();

    // Subtle dusky maria on the dark face
    c.save();
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.clip();
    c.fillStyle = 'rgba(15, 23, 36, 0.22)';
    for (let i = 0; i < CRATERS.length; i++) {
      const cr = CRATERS[i];
      c.beginPath();
      c.arc(x + cr.x * r, y + cr.y * r, cr.r * r, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();

    // Crisp rim outline around the dark circle
    c.strokeStyle = opts.onPaper ? 'rgba(42, 58, 82, 0.48)' : 'rgba(182, 206, 238, 0.42)';
    c.lineWidth = opts.onPaper ? 1 : 1.7;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.stroke();

    // Illuminated portion (exact NH elliptical terminator)
    if (!fullDark && k < 0.996) {
      c.save();
      c.beginPath();
      if (k <= -0.996) {
        c.arc(x, y, r, 0, Math.PI * 2);
      } else if (waxing) {
        // Right side lit
        c.arc(x, y, r, -Math.PI / 2, Math.PI / 2, false);
        const rx = Math.abs(k) * r;
        if (rx < 0.35) {
          c.lineTo(x, y - r);
        } else {
          c.ellipse(x, y, rx, r, 0, Math.PI / 2, -Math.PI / 2, k > 0);
        }
      } else {
        // Left side lit
        c.arc(x, y, r, -Math.PI / 2, Math.PI / 2, true);
        const rx = Math.abs(k) * r;
        if (rx < 0.35) {
          c.lineTo(x, y - r);
        } else {
          c.ellipse(x, y, rx, r, 0, Math.PI / 2, -Math.PI / 2, k < 0);
        }
      }
      c.closePath();
      c.clip();

      const lg = c.createRadialGradient(x - r * 0.15, y - r * 0.18, r * 0.08, x, y, r * 1.05);
      lg.addColorStop(0, '#fffef4');
      lg.addColorStop(0.68, '#ebe6d6');
      lg.addColorStop(1, '#cbc5b3');
      c.fillStyle = lg;
      c.fillRect(x - r - 2, y - r - 2, r * 2 + 4, r * 2 + 4);

      // Gentle storybook craters visible on the lit surface
      for (let i = 0; i < CRATERS.length; i++) {
        const cr = CRATERS[i];
        const cx = x + cr.x * r;
        const cy = y + cr.y * r;
        const crR = cr.r * r;
        c.fillStyle = 'rgba(155, 148, 130, 0.24)';
        c.beginPath();
        c.arc(cx, cy, crR, 0, Math.PI * 2);
        c.fill();
        if (r >= 22) {
          c.strokeStyle = 'rgba(255, 255, 244, 0.35)';
          c.lineWidth = Math.max(0.7, r * 0.02);
          c.beginPath();
          c.arc(cx + crR * 0.08, cy + crR * 0.08, crR * 0.85, Math.PI * 0.15, Math.PI * 0.85);
          c.stroke();
        }
      }
      c.restore();
    }

    c.restore();
  }

  function drawSkyAndScenery() {
    const { w, skyH, moonX, moonY, moonR } = layout;

    // Night sky gradient
    const sg = c.createLinearGradient(0, 0, 0, skyH);
    sg.addColorStop(0, '#0d1b35');
    sg.addColorStop(0.6, '#1a345a');
    sg.addColorStop(1, '#2b4a72');
    c.fillStyle = sg;
    c.fillRect(0, 0, w, skyH);

    // Subtle twinkling stars
    for (let i = 0; i < stars.length; i++) {
      const st = stars[i];
      const sx = st.u * w;
      const sy = st.v * skyH;
      const tw = reducedMotion
        ? 0.72
        : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(s.time * st.speed + st.phase));
      c.fillStyle = 'rgba(255, 249, 224, ' + (tw * 0.92).toFixed(3) + ')';
      c.beginPath();
      c.arc(sx, sy, st.r, 0, Math.PI * 2);
      c.fill();
      if (st.big && tw > 0.68) {
        c.strokeStyle = 'rgba(255, 249, 224, ' + (tw * 0.5).toFixed(3) + ')';
        c.lineWidth = 1;
        const arm = st.r * 2.5;
        c.beginPath();
        c.moveTo(sx - arm, sy);
        c.lineTo(sx + arm, sy);
        c.moveTo(sx, sy - arm);
        c.lineTo(sx, sy + arm);
        c.stroke();
      }
    }

    // Very faint slowly drifting clouds
    c.fillStyle = 'rgba(170, 198, 232, 0.08)';
    for (let i = 0; i < clouds.length; i++) {
      const cl = clouds[i];
      const drift = reducedMotion ? 0 : s.time * cl.spd;
      const cx = (((cl.u + drift) % 1.35) - 0.17) * w;
      const cy = cl.v * skyH;
      const cw = cl.w * w;
      const ch = cl.h * skyH;
      c.beginPath();
      c.ellipse(cx, cy, cw * 0.46, ch * 0.42, 0, 0, Math.PI * 2);
      c.ellipse(cx - cw * 0.28, cy + ch * 0.08, cw * 0.28, ch * 0.30, 0, 0, Math.PI * 2);
      c.ellipse(cx + cw * 0.27, cy + ch * 0.09, cw * 0.30, ch * 0.29, 0, 0, Math.PI * 2);
      c.fill();
    }

    // Interactive hover ring during act/result phase
    if (s.phase !== 'guess' && (s.moonHover || s.moonPulse > 0.02)) {
      const boost = s.moonPulse > 0 ? s.moonPulse : 0;
      c.strokeStyle = 'rgba(255, 239, 178, ' + (0.28 + boost * 0.45).toFixed(3) + ')';
      c.lineWidth = 2.5;
      c.beginPath();
      c.arc(moonX, moonY, moonR + 8 + boost * 10, 0, Math.PI * 2);
      c.stroke();
    }

    // Hero moon
    const pulseScale = reducedMotion ? 1 : 1 + Math.sin(s.moonPulse * Math.PI) * 0.04;
    drawMoon(moonX, moonY, moonR * pulseScale, s.visDay, { halo: true, onPaper: false });

    // Distant hills and neighboring roofline silhouettes
    c.fillStyle = '#152842';
    c.beginPath();
    c.moveTo(0, skyH);
    c.lineTo(0, skyH * 0.84);
    c.quadraticCurveTo(w * 0.25, skyH * 0.72, w * 0.55, skyH * 0.86);
    c.quadraticCurveTo(w * 0.82, skyH * 0.75, w, skyH * 0.85);
    c.lineTo(w, skyH);
    c.closePath();
    c.fill();

    // Right-side house roof silhouette with warm window glow
    const hx = w * 0.73;
    const hw = w * 0.24;
    const hy = skyH * 0.79;
    c.fillStyle = '#0d1a2d';
    c.fillRect(hx, hy, hw, skyH - hy);
    c.beginPath();
    c.moveTo(hx - 10, hy + 2);
    c.lineTo(hx + hw * 0.46, hy - skyH * 0.13);
    c.lineTo(hx + hw + 10, hy + 2);
    c.closePath();
    c.fill();
    // Cozy warm attic window
    const winW = Math.max(10, hw * 0.14);
    const winH = Math.max(10, skyH * 0.075);
    c.fillStyle = '#ffd584';
    roundRectPath(c, hx + hw * 0.22, hy + skyH * 0.04, winW, winH, 2);
    c.fill();
    roundRectPath(c, hx + hw * 0.56, hy + skyH * 0.04, winW, winH, 2);
    c.fill();

    // Left and right rounded tree silhouettes
    c.fillStyle = '#102136';
    const treeL = [
      [w * 0.05, skyH * 0.84, skyH * 0.14],
      [w * 0.11, skyH * 0.88, skyH * 0.11],
      [w * 0.94, skyH * 0.83, skyH * 0.14],
      [w * 0.88, skyH * 0.90, skyH * 0.10]
    ];
    for (let i = 0; i < treeL.length; i++) {
      c.beginPath();
      c.arc(treeL[i][0], treeL[i][1], treeL[i][2], 0, Math.PI * 2);
      c.fill();
    }

    // Lin & Luna silhouette peeking up at the moon from bottom-left windowsill
    const linX = w < 400 ? w * 0.18 : w * 0.21;
    const baseSill = skyH - 5;
    const hr = Math.max(9, Math.min(14, skyH * 0.054));
    c.fillStyle = '#16283e';
    // Lin shoulders & head
    c.beginPath();
    c.ellipse(linX, baseSill + 2, hr * 1.45, hr * 1.05, 0, Math.PI, 0);
    c.fill();
    c.beginPath();
    c.arc(linX, baseSill - hr * 1.15, hr, 0, Math.PI * 2);
    c.fill();
    // Hair tuft & subtle moonlit rim
    c.strokeStyle = 'rgba(255, 240, 196, 0.35)';
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(linX, baseSill - hr * 1.15, hr, -Math.PI * 0.55, Math.PI * 0.05);
    c.stroke();

    // Luna puppy next to Lin
    const lunaX = linX + hr * 2.15;
    const lr = hr * 0.68;
    c.fillStyle = '#1b2f47';
    c.beginPath();
    c.ellipse(lunaX, baseSill, lr * 1.2, lr * 0.95, 0, Math.PI, 0);
    c.fill();
    c.beginPath();
    c.arc(lunaX - lr * 0.1, baseSill - lr * 0.92, lr * 0.85, 0, Math.PI * 2);
    c.fill();
    // Floppy puppy ears
    c.beginPath();
    c.ellipse(lunaX - lr * 0.82, baseSill - lr * 0.82, lr * 0.30, lr * 0.55, 0.25, 0, Math.PI * 2);
    c.ellipse(lunaX + lr * 0.62, baseSill - lr * 0.82, lr * 0.30, lr * 0.55, -0.25, 0, Math.PI * 2);
    c.fill();

    // Sparkle celebration particles
    for (let i = 0; i < s.particles.length; i++) {
      const p = s.particles[i];
      const alpha = Math.max(0, 1 - p.age / p.life);
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.age * 3);
      c.fillStyle = p.color;
      c.globalAlpha = alpha;
      c.beginPath();
      for (let j = 0; j < 4; j++) {
        const a = (j * Math.PI) / 2;
        c.lineTo(Math.cos(a) * p.r, Math.sin(a) * p.r);
        c.lineTo(Math.cos(a + Math.PI / 4) * p.r * 0.35, Math.sin(a + Math.PI / 4) * p.r * 0.35);
      }
      c.closePath();
      c.fill();
      c.restore();
    }

    // Top-left day & phase pill badge (always >= 15px CSS px)
    const badgeFont = w < 420 ? 15 : 16;
    const badgeText = '第 ' + displayDayNumber(s.day) + ' 天 · ' + getPhaseName(s.day);
    c.font = '700 ' + badgeFont + 'px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    const tw = c.measureText(badgeText).width;
    const bx = w < 420 ? 8 : 14;
    const by = w < 420 ? 8 : 12;
    const bh = badgeFont + 12;
    const bw = tw + 20;
    c.fillStyle = 'rgba(13, 28, 52, 0.72)';
    c.strokeStyle = 'rgba(195, 220, 245, 0.35)';
    c.lineWidth = 1;
    roundRectPath(c, bx, by, bw, bh, bh / 2);
    c.fill();
    c.stroke();
    c.fillStyle = '#fff6d8';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText(badgeText, bx + 10, by + bh / 2 + 0.5);

    // Warm wooden windowsill separating sky and notebook desk
    const sillH = w < 420 ? 8 : 11;
    const sillG = c.createLinearGradient(0, skyH - 2, 0, skyH + sillH);
    sillG.addColorStop(0, '#a67958');
    sillG.addColorStop(0.55, '#7e563c');
    sillG.addColorStop(1, '#5d3e2b');
    c.fillStyle = sillG;
    c.fillRect(0, skyH - 2, w, sillH);
  }

  function drawNotebook() {
    const { w, h, skyH } = layout;
    const narrow = w < 440;
    const sillBottom = skyH + (narrow ? 6 : 9);
    const deskH = h - sillBottom;

    // Warm tabletop surface
    const dg = c.createLinearGradient(0, sillBottom, 0, h);
    dg.addColorStop(0, '#e8dfd0');
    dg.addColorStop(1, '#f4ede1');
    c.fillStyle = dg;
    c.fillRect(0, sillBottom, w, deskH);

    // Subtle tabletop wood lines
    c.strokeStyle = 'rgba(145, 118, 86, 0.12)';
    c.lineWidth = 1;
    for (let y = sillBottom + 18; y < h; y += 26) {
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(w, y);
      c.stroke();
    }

    // Open notebook geometry
    const marginX = narrow ? 8 : Math.round(w * 0.042);
    const padTop = narrow ? 6 : 10;
    const padBot = narrow ? 6 : 10;
    const nbX = marginX;
    const nbY = sillBottom + padTop;
    const nbW = w - marginX * 2;
    const nbH = deskH - padTop - padBot;

    // Soft drop shadow
    c.fillStyle = 'rgba(40, 32, 22, 0.16)';
    roundRectPath(c, nbX + 2, nbY + 4, nbW, nbH, 12);
    c.fill();

    // Teal cloth hardcover
    c.fillStyle = '#2d6268';
    roundRectPath(c, nbX, nbY, nbW, nbH, 11);
    c.fill();

    // Open cream pages inside hardcover
    const cov = narrow ? 4 : 6;
    const px = nbX + cov;
    const py = nbY + cov - 1;
    const pw = nbW - cov * 2;
    const ph = nbH - cov * 2 + 1;
    c.fillStyle = '#fffdf7';
    roundRectPath(c, px, py, pw, ph, 7);
    c.fill();

    // Center spine crease shading
    const midX = px + pw / 2;
    const spineG = c.createLinearGradient(midX - 18, 0, midX + 18, 0);
    spineG.addColorStop(0, 'rgba(100, 90, 72, 0)');
    spineG.addColorStop(0.5, 'rgba(100, 90, 72, 0.12)');
    spineG.addColorStop(1, 'rgba(100, 90, 72, 0)');
    c.fillStyle = spineG;
    c.fillRect(midX - 18, py, 36, ph);

    // Subtle ruled lines inside notebook
    c.strokeStyle = 'rgba(160, 190, 194, 0.25)';
    c.lineWidth = 1;
    const titleH = narrow ? 20 : 26;
    for (let ly = py + titleH + 6; ly < py + ph - 6; ly += 18) {
      c.beginPath();
      c.moveTo(px + 8, ly);
      c.lineTo(px + pw - 8, ly);
      c.stroke();
    }

    // Notebook header
    const headFont = narrow ? 15 : 17;
    c.fillStyle = '#1f555c';
    c.font = '700 ' + headFont + 'px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('林的月亮日記', midX, py + titleH / 2 + 2);

    // 5 Diary slots row
    const gap = narrow ? 4 : 10;
    const innerPadX = narrow ? 5 : 12;
    const arrowBandH = narrow ? 20 : 28;
    const slotsTop = py + titleH + (narrow ? 2 : 6);
    const slotsH = ph - titleH - arrowBandH - (narrow ? 4 : 8);
    const slotW = (pw - innerPadX * 2 - gap * 4) / 5;
    const labelFont = narrow ? 15 : 16;
    const miniR = Math.max(13, Math.min(25, Math.min(slotW * 0.31, (slotsH - labelFont * 2 - 14) / 2)));

    const cfg = STEP_CONFIG[s.step];
    const slotCenters = [];

    for (let i = 0; i < 5; i++) {
      const slot = DIARY_SLOTS[i];
      const sx = px + innerPadX + i * (slotW + gap);
      const sy = slotsTop;
      const scx = sx + slotW / 2;
      slotCenters.push(scx);

      const filled = s.filled[i];
      const isTarget = !filled && s.phase === 'act' && i === cfg.targetSlot;
      const pop = reducedMotion ? 1 : 1 + Math.sin(s.slotPop[i] * Math.PI) * 0.14;

      // Slot frame
      if (filled) {
        c.fillStyle = 'rgba(230, 245, 247, 0.72)';
        c.strokeStyle = '#9fc5c9';
        c.lineWidth = 1.2;
        roundRectPath(c, sx, sy, slotW, slotsH, 8);
        c.fill();
        c.stroke();
      } else {
        c.save();
        c.setLineDash([4, 3]);
        c.fillStyle = isTarget ? 'rgba(255, 238, 229, 0.85)' : 'rgba(244, 248, 248, 0.75)';
        c.strokeStyle = isTarget ? '#e58868' : '#b8cdd0';
        c.lineWidth = isTarget ? 2 : 1.2;
        roundRectPath(c, sx, sy, slotW, slotsH, 8);
        c.fill();
        c.stroke();
        c.restore();
      }

      // Top day label
      c.fillStyle = '#1f3436';
      c.font = '700 ' + labelFont + 'px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      const dayLabel = narrow ? slot.short : slot.label;
      c.fillText(dayLabel, scx, sy + labelFont * 0.68 + 1);

      // Center moon or question mark
      const mcy = sy + slotsH * 0.51;
      if (filled) {
        c.save();
        c.translate(scx, mcy);
        c.scale(pop, pop);
        drawMoon(0, 0, miniR, slot.day, { halo: false, onPaper: true });
        c.restore();
      } else {
        c.strokeStyle = '#c5d6d9';
        c.lineWidth = 1.5;
        c.beginPath();
        c.arc(scx, mcy, miniR * 0.88, 0, Math.PI * 2);
        c.stroke();
        c.fillStyle = isTarget ? '#d46e4b' : '#7b9498';
        c.font = '700 ' + Math.round(miniR * 1.15) + 'px system-ui, -apple-system, "Noto Sans TC", sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('?', scx, mcy + 1);
      }

      // Bottom phase name
      c.fillStyle = filled ? '#1f555c' : '#8ea3a6';
      c.font = '700 ' + labelFont + 'px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(filled ? slot.name : '？', scx, sy + slotsH - labelFont * 0.62 - 1);
    }

    // Cycle return arrow from Slot 5 back to Slot 1 in Step 3 completion
    if (s.arrowProg > 0.01) {
      const startX = slotCenters[4];
      const endX = slotCenters[0];
      const topY = slotsTop + slotsH + 2;
      const botY = py + ph - (narrow ? 4 : 6);
      const p = Math.min(1, s.arrowProg);

      c.save();
      c.strokeStyle = '#d46e4b';
      c.fillStyle = '#d46e4b';
      c.lineWidth = narrow ? 2.4 : 3;
      c.lineCap = 'round';
      c.lineJoin = 'round';

      const curX = startX + (endX - startX) * p;
      const turnY = topY + (botY - topY) * 0.62;

      c.beginPath();
      c.moveTo(startX, topY);
      c.lineTo(startX, turnY);
      c.lineTo(curX, turnY);
      if (p > 0.96) {
        c.lineTo(endX, topY + 2);
      }
      c.stroke();

      if (p > 0.94) {
        // Arrowhead pointing up into Day 0 slot
        c.beginPath();
        c.moveTo(endX, topY);
        c.lineTo(endX - 6, topY + 8);
        c.lineTo(endX + 6, topY + 8);
        c.closePath();
        c.fill();
      }

      // Label pill on return curve when wide enough
      if (p > 0.6 && !narrow) {
        const ltxt = '重複一次！';
        c.font = '700 15px system-ui, -apple-system, "Noto Sans TC", sans-serif';
        const ltw = c.measureText(ltxt).width;
        const lx = midX - (ltw + 16) / 2;
        const ly = turnY - 10;
        c.fillStyle = '#fff5f0';
        c.strokeStyle = '#e58868';
        c.lineWidth = 1.2;
        roundRectPath(c, lx, ly, ltw + 16, 20, 10);
        c.fill();
        c.stroke();
        c.fillStyle = '#b95331';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(ltxt, midX, turnY + 0.5);
      }
      c.restore();
    }
  }

  function draw() {
    c.save();
    c.scale(layout.dpr, layout.dpr);
    drawSkyAndScenery();
    drawNotebook();
    c.restore();
  }

  function onTick(rawDt) {
    const dt = rawDt > 1 ? Math.min(rawDt / 1000, 0.05) : Math.min(Math.max(rawDt || 0.016, 0), 0.05);
    if (!isPoster) s.time += dt;

    let dirty = !isPoster && !reducedMotion;

    if (s.moonPulse > 0) {
      s.moonPulse = Math.max(0, s.moonPulse - dt * 3.4);
      dirty = true;
    }

    for (let i = 0; i < 5; i++) {
      if (s.slotPop[i] > 0) {
        s.slotPop[i] = Math.max(0, s.slotPop[i] - dt * 2.2);
        dirty = true;
      }
    }

    if (s.demoActive) {
      const cfg = STEP_CONFIG[s.step];
      const prev = s.day;
      const next = Math.min(cfg.targetDay, prev + cfg.demoSpeed * dt);
      s.day = normDay(next);
      s.visDay = s.day;
      if (Math.floor(prev) !== Math.floor(s.day)) {
        sndStep();
      }
      dayPill.textContent = '第 ' + displayDayNumber(s.day) + ' 天';
      checkMilestones(prev, s.day);
      dirty = true;
    } else if (Math.abs(s.visDay - s.day) > 0.005) {
      const diff = s.day - s.visDay;
      if (Math.abs(diff) > 10) {
        s.visDay = s.day;
      } else {
        s.visDay += diff * Math.min(1, dt * 11);
      }
      dirty = true;
    } else if (s.visDay !== s.day) {
      s.visDay = s.day;
      dirty = true;
    }

    if (s.step === 3 && s.phase === 'result' && s.arrowProg < 1) {
      s.arrowProg = Math.min(1, s.arrowProg + dt * 1.45);
      dirty = true;
    }

    if (s.particles.length > 0) {
      for (let i = s.particles.length - 1; i >= 0; i--) {
        const p = s.particles[i];
        p.age += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 40 * dt;
        if (p.age >= p.life) s.particles.splice(i, 1);
      }
      dirty = true;
    }

    if (dirty) draw();
  }

  // Event wiring (all guarded with ctx.signal)
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyStep(Number(btn.getAttribute('data-tab')));
    }, { signal });
  });

  muteBtn.addEventListener('click', () => {
    s.muted = !s.muted;
    if (ctx?.audio && typeof ctx.audio === 'object' && 'muted' in ctx.audio) {
      try {
        ctx.audio.muted = s.muted;
      } catch {
        // Ignore read-only host audio object
      }
    }
    syncMuteUI();
  }, { signal });

  primaryOpBtn.addEventListener('click', () => {
    const cfg = STEP_CONFIG[s.step];
    if (cfg.primaryMode === 'night') {
      advanceOneNight();
    } else {
      startDemo();
    }
  }, { signal });

  nextNightBtn.addEventListener('click', () => {
    advanceOneNight();
  }, { signal });

  demoBtn.addEventListener('click', () => {
    startDemo();
  }, { signal });

  retryBtn.addEventListener('click', () => {
    applyStep(s.step);
  }, { signal });

  prevBtn.addEventListener('click', () => {
    if (s.step > 1) applyStep(s.step - 1);
  }, { signal });

  nextBtn.addEventListener('click', () => {
    if (s.step < 3) applyStep(s.step + 1);
  }, { signal });

  // Canvas pointer interactions (strictly disabled during guess phase)
  function canvasPoint(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ev.clientX - rect.left,
      y: ev.clientY - rect.top
    };
  }

  canvas.addEventListener('pointermove', (ev) => {
    const pt = canvasPoint(ev);
    const inSky = pt.y <= layout.skyH;
    s.moonHover = s.phase !== 'guess' && inSky;
    canvas.style.cursor = s.phase !== 'guess' && inSky ? 'pointer' : 'default';

    if (!dragging || s.phase === 'guess') return;
    const dx = pt.x - dragStartX;
    if (Math.abs(dx) > 8) {
      dragMoved = true;
      const deltaDays = dx / Math.max(18, layout.w / 24);
      const prev = s.day;
      const targetMax = s.phase === 'act' ? STEP_CONFIG[s.step].targetDay : CYCLE;
      const targetMin = s.phase === 'act' ? STEP_CONFIG[s.step].startDay : 0;
      const next = Math.max(targetMin, Math.min(targetMax, dragStartDay + deltaDays));
      s.day = normDay(next);
      s.visDay = s.day;
      dayPill.textContent = '第 ' + displayDayNumber(s.day) + ' 天';
      checkMilestones(prev, s.day);
      draw();
    }
  }, { signal });

  canvas.addEventListener('pointerdown', (ev) => {
    if (s.phase === 'guess') return;
    const pt = canvasPoint(ev);
    if (pt.y > layout.skyH) return;
    dragging = true;
    dragMoved = false;
    dragStartX = pt.x;
    dragStartDay = s.day;
    try {
      canvas.setPointerCapture(ev.pointerId);
    } catch {
      // Ignore capture errors
    }
  }, { signal });

  canvas.addEventListener('pointerup', (ev) => {
    if (!dragging) return;
    dragging = false;
    try {
      canvas.releasePointerCapture(ev.pointerId);
    } catch {
      // Ignore capture errors
    }
    if (!dragMoved && s.phase !== 'guess') {
      advanceOneNight();
    }
  }, { signal });

  canvas.addEventListener('pointercancel', () => {
    dragging = false;
  }, { signal });

  canvas.addEventListener('pointerleave', () => {
    s.moonHover = false;
  }, { signal });

  // Keyboard shortcuts: Space = demo, ArrowRight = next night
  window.addEventListener('keydown', (ev) => {
    const tag = ev.target && ev.target.tagName ? ev.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (ev.code === 'ArrowRight') {
      if (s.phase !== 'guess') {
        ev.preventDefault();
        advanceOneNight();
      }
    } else if (ev.code === 'Space' && tag !== 'BUTTON') {
      if (s.phase !== 'guess') {
        ev.preventDefault();
        startDemo();
      }
    }
  }, { signal });

  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
  if (ro) ro.observe(stage);

  const stopTick = ctx && typeof ctx.onTick === 'function' ? ctx.onTick(onTick) : null;

  // Initialize state (poster shot shows iconic full moon in Step 2 result)
  if (isPoster) {
    applyStep(2, true);
  } else {
    applyStep(1);
  }
  measure();

  // Automated test hook
  (window.__labs ||= {})['A3_moon_phases'] = {
    setStep(n) {
      applyStep(n);
    },
    setParam(key, value) {
      if (key === 'step') {
        applyStep(value);
      } else if (key === 'day') {
        setDayManual(value);
      } else if (key === 'phase' && (value === 'guess' || value === 'act' || value === 'result')) {
        s.phase = value;
        if (value === 'result' && s.selectedChoice < 0) s.selectedChoice = 0;
        syncUI();
        draw();
      } else if (key === 'choice' || key === 'selectedChoice') {
        handleChoice(Number(value));
      } else if (key === 'muted') {
        s.muted = Boolean(value);
        syncMuteUI();
      }
    },
    run() {
      if (s.phase === 'guess') {
        const idx = STEP_CONFIG[s.step].choices.findIndex((cItem) => cItem.correct);
        s.selectedChoice = idx >= 0 ? idx : 0;
        s.phase = 'act';
      }
      startDemo();
    },
    state() {
      return {
        step: s.step,
        phase: s.phase,
        day: s.day,
        litFraction: getLitFraction(s.day),
        waxing: s.day < HALF_CYCLE,
        phaseName: getPhaseName(s.day)
      };
    }
  };

  function reset() {
    applyStep(1);
  }

  function destroy() {
    if (ro) ro.disconnect();
    if (typeof stopTick === 'function') stopTick();
    if (audioCtx && typeof audioCtx.close === 'function') {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    if (window.__labs && window.__labs['A3_moon_phases']) {
      delete window.__labs['A3_moon_phases'];
    }
  }

  return { reset, destroy };
}
