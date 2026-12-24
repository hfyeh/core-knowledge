export const css = ".lab{--card:#ffffff;--bg:#f4f8f8;--border:#d7e6e8;--radius:14px;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:10px;background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);color:var(--ink);font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;line-height:1.45;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab button{min-height:44px;margin:0;display:inline-flex;align-items:center;justify-content:center;gap:6px}.lab-top{display:flex;align-items:stretch;justify-content:space-between;gap:8px;margin-bottom:10px}.lab-top .ck-ui-tabs{flex:1 1 auto;min-width:0;display:flex;gap:6px}.lab-top .ck-ui-tab{flex:1 1 0;min-width:0;text-align:center;white-space:nowrap;padding-left:4px;padding-right:4px}.lab-top .ck-ui-icon{flex:0 0 44px;width:44px}.lab-stage{width:100%;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--primary)}.lab-cards{display:grid;grid-template-columns:minmax(0,1.18fr) minmax(0,1fr);gap:10px;align-items:stretch}.lab.is-narrow .lab-cards{grid-template-columns:minmax(0,1fr)}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0}.lab-msg{justify-content:flex-start}.lab-ctrl{justify-content:flex-start}.lab-text{margin:0;font-size:16px;font-weight:700;color:var(--ink)}.lab-sub{margin:0;font-size:15px;color:var(--muted)}.lab-sub:empty{display:none}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.lab-choices:empty{display:none}.lab-choices .ck-ui-choice{flex:1 1 auto;min-width:0;text-align:center;white-space:nowrap}.lab.is-narrow .lab-choices .ck-ui-choice{flex:1 1 92px}.lab-quote{margin:4px 0 0;padding:8px 10px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;font-size:15px;color:var(--ink)}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.lab-ops .ck-ui-op{flex:1 1 104px}.lab-ops[hidden],.lab-sec[hidden],.lab-quote[hidden]{display:none}.lab-sec{display:flex}.lab-sec .ck-ui-sec{width:100%}.lab-ctrl .ck-ui-nav{display:flex;gap:8px;margin-top:auto;padding-top:4px}.lab-ctrl .ck-ui-prev,.lab-ctrl .ck-ui-next{flex:1 1 0;min-width:0}";
export const html = "<div class=\"lab\" data-lab-id=\"A3_milkweed_mow\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" aria-selected=\"true\" data-step=\"1\">① 產卵</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step=\"2\">② 三塊田</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step=\"3\">③ 數一數</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"關閉聲音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"除草能幫帝王斑蝶嗎互動實驗場景\"></canvas></div><div class=\"lab-cards\"><div class=\"lab-card lab-msg\" aria-live=\"polite\"><p class=\"lab-text\" data-role=\"prompt\"></p><p class=\"lab-sub\" data-role=\"sub\"></p><div class=\"lab-choices\" data-role=\"choices\"></div><p class=\"lab-quote\" data-role=\"quote\" hidden></p></div><div class=\"lab-card lab-ctrl\"><div class=\"lab-ops\" data-role=\"ops\" hidden></div><div class=\"lab-sec\" data-role=\"sec\" hidden><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div></div>";
const PLOT_KEYS = ['none', 'early', 'late'];
const PLOT_META = {
  none: { label: '不除草', icon: 'leaf', target: 4 },
  early: { label: '初夏除草', icon: 'snip', target: 12 },
  late: { label: '夏末除草', icon: 'late', target: 5 }
};

// Fixed egg/caterpillar slot blueprints (col 0..2, row 0..3) matching counts 4, 12, 5
const SPECIMEN_BLUEPRINT = {
  none: [
    { c: 0, r: 1, t: 'cat', ox: 0.02, oy: -0.02 },
    { c: 1, r: 0, t: 'egg', ox: -0.02, oy: 0.03 },
    { c: 1, r: 2, t: 'egg', ox: 0.02, oy: -0.01 },
    { c: 2, r: 1, t: 'cat', ox: -0.02, oy: 0.02 }
  ],
  early: [
    { c: 0, r: 0, t: 'egg', ox: 0.01, oy: 0.02 },
    { c: 1, r: 0, t: 'cat', ox: 0.0, oy: 0.0 },
    { c: 2, r: 0, t: 'egg', ox: -0.02, oy: 0.01 },
    { c: 0, r: 1, t: 'cat', ox: 0.02, oy: -0.01 },
    { c: 1, r: 1, t: 'egg', ox: -0.01, oy: 0.02 },
    { c: 2, r: 1, t: 'cat', ox: -0.01, oy: -0.01 },
    { c: 0, r: 2, t: 'egg', ox: 0.0, oy: 0.01 },
    { c: 1, r: 2, t: 'cat', ox: 0.02, oy: -0.01 },
    { c: 2, r: 2, t: 'egg', ox: -0.02, oy: 0.02 },
    { c: 0, r: 3, t: 'cat', ox: 0.02, oy: -0.02 },
    { c: 1, r: 3, t: 'egg', ox: -0.02, oy: -0.01 },
    { c: 2, r: 3, t: 'cat', ox: -0.01, oy: -0.02 }
  ],
  late: [
    { c: 0, r: 2, t: 'egg', ox: 0.02, oy: 0.0 },
    { c: 1, r: 1, t: 'cat', ox: -0.01, oy: 0.01 },
    { c: 1, r: 3, t: 'egg', ox: 0.01, oy: -0.02 },
    { c: 2, r: 1, t: 'egg', ox: -0.02, oy: 0.01 },
    { c: 2, r: 2, t: 'cat', ox: -0.02, oy: 0.01 }
  ]
};

const FONT_STACK = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';

export function mount(root, ctx = {}) {
  const lab = root.querySelector('.lab');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-role="mute"]');
  const promptEl = root.querySelector('[data-role="prompt"]');
  const subEl = root.querySelector('[data-role="sub"]');
  const choicesEl = root.querySelector('[data-role="choices"]');
  const quoteEl = root.querySelector('[data-role="quote"]');
  const opsEl = root.querySelector('[data-role="ops"]');
  const secEl = root.querySelector('[data-role="sec"]');
  const retryBtn = root.querySelector('[data-role="retry"]');
  const prevBtn = root.querySelector('[data-role="prev"]');
  const nextBtn = root.querySelector('[data-role="next"]');

  const signal = ctx.signal;
  const mm = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reducedMotion = Boolean(mm && mm.matches);

  // Audio synthesis helper respecting mute button
  let muted = Boolean(ctx.audio && ctx.audio.muted);
  let localAC = null;
  function getAC() {
    if (ctx.audio) {
      if (typeof ctx.audio.createOscillator === 'function') return ctx.audio;
      if (ctx.audio.ctx && typeof ctx.audio.ctx.createOscillator === 'function') return ctx.audio.ctx;
      if (ctx.audio.context && typeof ctx.audio.context.createOscillator === 'function') return ctx.audio.context;
    }
    if (!localAC && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) localAC = new AC();
    }
    return localAC;
  }
  function isMuted() {
    return muted || Boolean(ctx.audio && ctx.audio.muted);
  }
  function tone(freq, endFreq, dur, type = 'sine', vol = 0.075, delay = 0) {
    if (isMuted()) return;
    try {
      const ac = getAC();
      if (!ac || ac.state === 'closed') return;
      if (ac.state === 'suspended' && ac.resume) ac.resume().catch(() => {});
      const t0 = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (_) {}
  }
  const sfx = {
    pop: () => tone(290, 580, 0.11, 'sine', 0.085),
    click: () => tone(940, 320, 0.055, 'triangle', 0.075),
    ding: () => { tone(880, 880, 0.15, 'sine', 0.07); tone(1318, 1318, 0.28, 'sine', 0.065, 0.08); },
    snip: () => tone(280, 140, 0.08, 'sawtooth', 0.035),
    oops: () => tone(250, 160, 0.13, 'sine', 0.065),
    summer: () => { tone(523, 523, 0.11, 'sine', 0.05); tone(659, 659, 0.12, 'sine', 0.05, 0.09); tone(784, 784, 0.2, 'sine', 0.05, 0.18); }
  };

  function syncMuteUI() {
    muteBtn.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', String(muted));
    muteBtn.setAttribute('aria-label', muted ? '開啟聲音' : '關閉聲音');
  }

  // Core simulation state
  const S = {
    step: 1,
    phase: 'predict', // 'predict' | 'act' | 'result'
    guess1: null,     // 'milkweed' | 'flower' | null
    guess2: null,     // 'none' | 'early' | 'late' | null
    // Step 1
    eggsLaid: false,
    hatched: false,
    hatchAnim: 0,     // 0..1
    biteCount: 0,     // 0..3
    biteTimer: 0,
    bFly: { x: 0, y: 0, tx: 0, ty: 0, placed: false, flapPhase: 0, scale: 1, perched: false, shake: 0 },
    // Step 2
    timeline: 0,      // 0 = 初夏, 0.5 = 夏天, 1 = 夏末
    targetTimeline: 0,
    mowedEarly: false,
    mowedLate: false,
    mowProgEarly: 0,  // 0..1
    mowProgLate: 0,   // 0..1
    summerRunning: false,
    summerProg: 0,    // 0..1
    summerDone: false,
    earlyRegrow: 0,   // 0..1 visual sprouts in early plot
    lateRegrow: 0,    // 0..1 slight stub growth in late plot
    mower: { x: 0, y: 0, docked: true, dragging: false },
    visitors: [],     // fluttering butterflies in Step 2/3
    // Step 3
    counted: {
      none: [false, false, false, false],
      early: new Array(12).fill(false),
      late: [false, false, false, false, false]
    },
    counts: { none: 0, early: 0, late: 0 },
    barsReady: false,
    barProg: 0,       // 0..1
    // Animations & UI helpers
    t: 0,
    cloudOff: 0,
    blinkTimer: 2.8,
    blinking: false,
    toastText: '',
    toastTimer: 0,
    shakeTime: 0,
    sparkles: [],
    clippings: [],
    demoMode: null,   // null | 's1' | 's2' | 's3'
    demoTimer: 0,
    focusIdx: 0,
    canvasFocused: false,
    dragKind: null,   // null | 'butterfly' | 'mower'
    dragLastX: 0,
    dragLastY: 0,
    pointerId: null
  };

  let cw = 600;
  let ch = 375;
  let dpr = 1;
  let alive = true;
  let lastNow = performance.now();

  function addSparkles(x, y, count = 10) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const sp = 35 + Math.random() * 55;
      S.sparkles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 15, life: 0.55 + Math.random() * 0.35, max: 0.9, sz: 4 + Math.random() * 4, color: i % 2 ? '#ffe066' : '#ffffff' });
    }
  }

  function addClippings(x, y, count = 5) {
    for (let i = 0; i < count; i++) {
      S.clippings.push({ x: x + (Math.random() - 0.5) * 28, y: y + (Math.random() - 0.5) * 16, vx: (Math.random() - 0.5) * 70, vy: -45 - Math.random() * 45, life: 0.55 + Math.random() * 0.25, max: 0.8, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 9, color: i % 2 ? '#6ab04c' : '#4a8538' });
    }
  }

  function showToast(text, dur = 1.6) {
    S.toastText = text;
    S.toastTimer = dur;
  }

  function triggerShake(dur = 0.25) {
    if (!reducedMotion) S.shakeTime = dur;
  }

  function getLayout() {
    const w = cw;
    const h = ch;
    const narrow = w < 560;
    const tl = {
      x: narrow ? 8 : 14,
      y: narrow ? 5 : 10,
      w: w - (narrow ? 16 : 28),
      h: narrow ? 28 : 38
    };
    const signH = narrow ? (w < 350 ? 43 : 45) : 54;
    const signY = h - signH - (narrow ? 4 : 6);
    const leftPad = narrow ? 8 : (S.step === 1 ? 14 : 122);
    const rightPad = narrow ? 8 : 18;
    const gap = narrow ? 8 : 16;
    const plotW = (w - leftPad - rightPad - gap * 2) / 3;
    const barZoneTop = tl.y + tl.h + (narrow ? 3 : 8);
    const counterH = S.step === 3 ? (narrow ? 21 : 28) : 0;
    const barZoneH = S.step === 3 ? (narrow ? (w < 350 ? 66 : 74) : 108) : 0;
    const counterY = barZoneTop + barZoneH;
    const plotTop = S.step === 3
      ? counterY + counterH + 2
      : (narrow ? tl.y + tl.h + 88 : tl.y + tl.h + 96);
    const plotH = Math.max(92, signY - plotTop - 4);

    const plots = PLOT_KEYS.map((key, idx) => {
      const x = leftPad + idx * (plotW + gap);
      return {
        key,
        idx,
        x,
        y: plotTop,
        w: plotW,
        h: plotH,
        cx: x + plotW / 2,
        signY,
        signH,
        counterY,
        counterH,
        barTop: barZoneTop,
        barBottom: counterY - 2
      };
    });

    // Step 1 layout
    const s1 = narrow
      ? {
          fisher: { x: Math.max(38, w * 0.14), y: h - 18, s: Math.min(0.68, w / 520) },
          milkweed: { x: w * 0.50, y: h - 42, s: Math.min(0.92, w / 390) },
          flower: { x: w * 0.83, y: h - 42, s: Math.min(0.90, w / 400) },
          hover: { x: w * 0.64, y: tl.y + tl.h + 44 },
          leafPos: { x: w * 0.50 + 28 * Math.min(0.92, w / 390), y: h - 42 - 92 * Math.min(0.92, w / 390) }
        }
      : {
          fisher: { x: 96, y: h - 22, s: Math.min(1.02, h / 430) },
          milkweed: { x: w * 0.48, y: h - 52, s: Math.min(1.18, h / 370) },
          flower: { x: w * 0.79, y: h - 52, s: Math.min(1.12, h / 380) },
          hover: { x: w * 0.62, y: tl.y + tl.h + 62 },
          leafPos: { x: w * 0.48 + 30 * Math.min(1.18, h / 370), y: h - 52 - 96 * Math.min(1.18, h / 370) }
        };

    const mowerDock = narrow
      ? { x: w - 60, y: tl.y + tl.h + 42 }
      : { x: w - 92, y: tl.y + tl.h + 48 };

    const fisherField = narrow
      ? { x: 46, y: plotTop - 4, s: 0.52 }
      : { x: 60, y: signY + signH - 18, s: Math.min(0.86, h / 470) };

    return { w, h, narrow, tl, plots, s1, mowerDock, fisherField };
  }

  function getSpecimenPos(plot, item) {
    const colFrac = [0.18, 0.50, 0.82][item.c];
    const rowFrac = [0.15, 0.38, 0.61, 0.84][item.r];
    return {
      x: plot.x + plot.w * (colFrac + item.ox),
      y: plot.y + plot.h * (rowFrac + item.oy)
    };
  }

  function seedVisitors(stepMode) {
    const L = getLayout();
    S.visitors = [];
    const perPlot = stepMode === 'step3'
      ? { none: 0, early: 3, late: 1 }
      : { none: 1, early: 5, late: 1 };
    PLOT_KEYS.forEach((key) => {
      const p = L.plots[PLOT_KEYS.indexOf(key)];
      const n = perPlot[key];
      for (let i = 0; i < n; i++) {
        S.visitors.push({
          key,
          phase: Math.random() * Math.PI * 2,
          speed: 1.0 + Math.random() * 0.6,
          ox: (Math.random() - 0.5) * 0.68,
          oy: 0.12 + Math.random() * 0.65,
          ampX: 8 + Math.random() * 14,
          ampY: 6 + Math.random() * 10,
          scale: L.narrow ? 0.58 : 0.72,
          x: p.cx,
          y: p.y - 30
        });
      }
    });
  }

  function recalcCounts() {
    for (const k of PLOT_KEYS) {
      S.counts[k] = S.counted[k].filter(Boolean).length;
    }
  }

  function allCounted() {
    return S.counts.none >= 4 && S.counts.early >= 12 && S.counts.late >= 5;
  }

  function resetStepData(stepNum) {
    S.demoMode = null;
    S.demoTimer = 0;
    S.dragKind = null;
    S.pointerId = null;
    S.toastText = '';
    S.toastTimer = 0;
    S.sparkles = [];
    S.clippings = [];
    S.focusIdx = 0;
    const L = getLayout();

    if (stepNum === 1) {
      S.phase = 'predict';
      S.eggsLaid = false;
      S.hatched = false;
      S.hatchAnim = 0;
      S.biteCount = 0;
      S.biteTimer = 0;
      S.timeline = 0;
      S.targetTimeline = 0;
      S.bFly = { x: L.s1.hover.x, y: L.s1.hover.y, tx: L.s1.hover.x, ty: L.s1.hover.y, placed: false, flapPhase: 0, scale: 1, perched: false, shake: 0 };
      S.visitors = [];
    } else if (stepNum === 2) {
      S.phase = 'predict';
      S.timeline = 0;
      S.targetTimeline = 0;
      S.mowedEarly = false;
      S.mowedLate = false;
      S.mowProgEarly = 0;
      S.mowProgLate = 0;
      S.summerRunning = false;
      S.summerProg = 0;
      S.summerDone = false;
      S.earlyRegrow = 0;
      S.lateRegrow = 0;
      S.mower = { x: L.mowerDock.x, y: L.mowerDock.y, docked: true, dragging: false };
      S.visitors = [];
    } else {
      // Step 3 has no separate predict question (guess made in Step 2)
      S.phase = 'act';
      S.timeline = 1;
      S.targetTimeline = 1;
      S.mowedEarly = true;
      S.mowedLate = true;
      S.mowProgEarly = 1;
      S.mowProgLate = 1;
      S.summerDone = true;
      S.earlyRegrow = 1;
      S.lateRegrow = 0.25;
      S.counted = {
        none: [false, false, false, false],
        early: new Array(12).fill(false),
        late: [false, false, false, false, false]
      };
      recalcCounts();
      S.barsReady = false;
      S.barProg = 0;
      seedVisitors('step3');
    }
  }

  function setStep(n, preserveState = false) {
    const num = Math.max(1, Math.min(3, Math.round(Number(n) || 1)));
    S.step = num;
    if (!preserveState) {
      resetStepData(num);
    } else if (num === 3) {
      seedVisitors('step3');
    }
    syncUI();
  }

  // UI rendering
  function syncUI() {
    tabBtns.forEach((btn) => {
      const active = Number(btn.dataset.step) === S.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    prevBtn.disabled = S.step === 1;
    nextBtn.disabled = S.step === 3;

    choicesEl.innerHTML = '';
    opsEl.innerHTML = '';
    quoteEl.hidden = true;
    quoteEl.textContent = '';

    const isPredict = S.phase === 'predict';
    opsEl.hidden = isPredict;
    secEl.hidden = isPredict;

    if (S.step === 1) {
      if (S.phase === 'predict') {
        promptEl.textContent = '帝王斑蝶把卵產在哪裡？';
        subEl.textContent = '先猜一猜，再動手試試看！';
        [
          { v: 'milkweed', text: '🌿 馬利筋的葉子上' },
          { v: 'flower', text: '🌸 任何一朵花上' }
        ].forEach((opt) => addChoice(opt.text, S.guess1 === opt.v, () => {
          S.guess1 = opt.v;
          S.phase = 'act';
          sfx.click();
          syncUI();
        }));
      } else if (S.phase === 'act') {
        if (!S.eggsLaid) {
          promptEl.textContent = '拖著蝴蝶飛到對的植物上！';
          subEl.textContent = '試試看牠要在哪裡產卵。';
        } else {
          promptEl.textContent = '下蛋了！按「過幾天」看看。';
          subEl.textContent = '';
        }
        addOp('示範', () => startDemo(1), S.demoMode === 's1');
        const daysBtn = addOp('過幾天', () => triggerHatch(), false);
        daysBtn.disabled = !S.eggsLaid || S.hatched || S.demoMode === 's1';
      } else {
        promptEl.textContent = S.guess1 === 'milkweed'
          ? '猜對了！卵產在馬利筋上。'
          : '卵其實產在馬利筋上喔。';
        subEl.textContent = '毛毛蟲吃馬利筋的葉子長大。';
        quoteEl.textContent = '課本說：將卵產在田野裡生長的馬利筋上。';
        quoteEl.hidden = false;
        addOp('示範', () => startDemo(1), false).disabled = true;
        addOp('過幾天', () => {}, false).disabled = true;
      }
    } else if (S.step === 2) {
      if (S.phase === 'predict') {
        promptEl.textContent = '哪一塊田會有最多卵和毛毛蟲？';
        subEl.textContent = '先選一塊田猜一猜！';
        [
          { v: 'none', text: '🌿 不除草' },
          { v: 'early', text: '✂️ 初夏除草' },
          { v: 'late', text: '🍂 夏末除草' }
        ].forEach((opt) => addChoice(opt.text, S.guess2 === opt.v, () => {
          S.guess2 = opt.v;
          S.phase = 'act';
          sfx.click();
          syncUI();
        }));
      } else if (S.phase === 'act') {
        if (S.summerRunning) {
          promptEl.textContent = '夏天慢慢過去了……';
          subEl.textContent = '看看蝴蝶最喜歡哪塊田！';
        } else if (!S.mowedEarly) {
          promptEl.textContent = '現在是初夏！';
          subEl.textContent = '滑動割草機剪「初夏除草」田。';
        } else if (!S.mowedLate) {
          promptEl.textContent = '現在是夏末！';
          subEl.textContent = '滑動割草機剪「夏末除草」田。';
        } else {
          promptEl.textContent = '都剪好了！';
          subEl.textContent = '按「過一個夏天」看變化。';
        }
        addOp('示範', () => startDemo(2), S.demoMode === 's2');
        const sumBtn = addOp('過一個夏天', () => triggerSummer(), S.summerRunning);
        sumBtn.disabled = !(S.mowedEarly && S.mowedLate) || S.summerRunning || S.summerDone;
      } else {
        promptEl.textContent = '蝴蝶來過三塊田了。';
        subEl.textContent = '哪塊田最多？去數一數就知道！';
        addOp('示範', () => {}, false).disabled = true;
        addOp('過一個夏天', () => {}, false).disabled = true;
      }
    } else {
      if (S.phase === 'act') {
        promptEl.textContent = '點卵和毛毛蟲來數一數！';
        subEl.textContent = '每數一個就會打勾。';
        addOp('示範', () => startDemo(3), S.demoMode === 's3');
      } else {
        if (S.guess2 === 'early') {
          promptEl.textContent = '猜對了！初夏除草的田最多。';
        } else if (S.guess2) {
          promptEl.textContent = '初夏除草的田最多喔！';
        } else {
          promptEl.textContent = '初夏除草的田最多！';
        }
        subEl.textContent = '帝王斑蝶喜歡嫩馬利筋。';
        quoteEl.textContent = '課本說：在初夏修剪的那區，卵和毛毛蟲的數量比其他田地都要多。';
        quoteEl.hidden = false;
        addOp('示範', () => {}, false).disabled = true;
      }
    }
  }

  function addChoice(text, selected, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ck-ui-choice' + (selected ? ' is-selected' : '');
    b.setAttribute('aria-pressed', String(Boolean(selected)));
    b.textContent = text;
    b.addEventListener('click', onClick, { signal });
    choicesEl.appendChild(b);
    return b;
  }

  function addOp(text, onClick, isOn = false) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ck-ui-op' + (isOn ? ' is-on' : '');
    b.textContent = text;
    b.addEventListener('click', onClick, { signal });
    opsEl.appendChild(b);
    return b;
  }

  // Step actions
  function layEggOnMilkweed(silent = false) {
    const L = getLayout();
    S.eggsLaid = true;
    S.bFly.placed = true;
    S.bFly.perched = true;
    S.bFly.tx = L.s1.leafPos.x + 6;
    S.bFly.ty = L.s1.leafPos.y - 14;
    S.targetTimeline = 0.28;
    if (!silent) {
      sfx.pop();
      addSparkles(L.s1.leafPos.x, L.s1.leafPos.y, 10);
      showToast('產下小卵了！', 1.4);
    }
    syncUI();
  }

  function triggerHatch(instant = false) {
    if (!S.eggsLaid || S.hatched) return;
    const L = getLayout();
    S.hatched = true;
    S.bFly.perched = false;
    S.bFly.tx = L.s1.hover.x + 26;
    S.bFly.ty = L.s1.hover.y - 10;
    S.targetTimeline = 0.56;
    if (instant) {
      S.hatchAnim = 1;
      S.biteCount = 3;
      S.phase = 'result';
    } else {
      S.hatchAnim = 0.05;
      S.biteCount = 0;
      S.biteTimer = 0.28;
      sfx.pop();
      addSparkles(L.s1.leafPos.x, L.s1.leafPos.y, 8);
    }
    syncUI();
  }

  function completeMow(which, silent = false) {
    const L = getLayout();
    if (which === 'early' && !S.mowedEarly) {
      S.mowedEarly = true;
      S.mowProgEarly = 1;
      S.targetTimeline = 0.88;
      S.mower.docked = true;
      if (!silent) {
        sfx.ding();
        addSparkles(L.plots[1].cx, L.plots[1].y + L.plots[1].h * 0.45, 9);
        showToast('剪好了！來到夏末！', 1.5);
      }
      syncUI();
    } else if (which === 'late' && !S.mowedLate) {
      S.mowedLate = true;
      S.mowProgLate = 1;
      S.mower.docked = true;
      if (!silent) {
        sfx.ding();
        addSparkles(L.plots[2].cx, L.plots[2].y + L.plots[2].h * 0.45, 9);
        showToast('兩塊田都剪好了！', 1.5);
      }
      syncUI();
    }
  }

  function triggerSummer(instant = false) {
    if (!(S.mowedEarly && S.mowedLate) || S.summerDone) return;
    if (instant) {
      S.summerRunning = false;
      S.summerProg = 1;
      S.summerDone = true;
      S.timeline = 1;
      S.targetTimeline = 1;
      S.earlyRegrow = 1;
      S.lateRegrow = 0.25;
      seedVisitors('step2');
      S.phase = 'result';
      syncUI();
      return;
    }
    S.summerRunning = true;
    S.summerProg = 0;
    S.timeline = 0.05;
    S.targetTimeline = 1;
    seedVisitors('step2');
    sfx.summer();
    syncUI();
  }

  function countItem(plotKey, idx, silent = false) {
    if (S.counted[plotKey][idx]) return false;
    S.counted[plotKey][idx] = true;
    recalcCounts();
    const L = getLayout();
    const p = L.plots[PLOT_KEYS.indexOf(plotKey)];
    const pos = getSpecimenPos(p, SPECIMEN_BLUEPRINT[plotKey][idx]);
    if (!silent) {
      sfx.click();
      addSparkles(pos.x, pos.y, 4);
    }
    if (allCounted() && !S.barsReady) {
      S.barsReady = true;
      S.barProg = 0;
      S.phase = 'result';
      S.demoMode = null;
      if (!silent) {
        sfx.ding();
        addSparkles(L.plots[1].cx, L.plots[1].barTop + 26, 14);
      }
      syncUI();
    }
    return true;
  }

  function countNextInPlot(plotKey) {
    const arr = S.counted[plotKey];
    const i = arr.indexOf(false);
    if (i >= 0) return countItem(plotKey, i);
    for (const k of PLOT_KEYS) {
      const j = S.counted[k].indexOf(false);
      if (j >= 0) return countItem(k, j);
    }
    return false;
  }

  function startDemo(stepNum) {
    if (S.phase === 'predict') S.phase = 'act';
    S.demoMode = 's' + stepNum;
    S.demoTimer = 0;
    syncUI();
  }

  // Instant completion for test hook run()
  function runInstant() {
    if (S.step === 1) {
      S.phase = 'act';
      layEggOnMilkweed(true);
      triggerHatch(true);
    } else if (S.step === 2) {
      S.phase = 'act';
      completeMow('early', true);
      completeMow('late', true);
      triggerSummer(true);
    } else {
      S.phase = 'act';
      for (const k of PLOT_KEYS) {
        S.counted[k].fill(true);
      }
      recalcCounts();
      S.barsReady = true;
      S.barProg = 1;
      S.phase = 'result';
      S.demoMode = null;
      syncUI();
    }
  }

  // Pointer helpers
  function canvasPoint(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / (r.width || 1)) * cw,
      y: ((e.clientY - r.top) / (r.height || 1)) * ch
    };
  }

  function onPointerDown(e) {
    if (S.phase === 'predict' || S.phase === 'result') return;
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    const pt = canvasPoint(e);
    const L = getLayout();

    if (S.step === 1 && !S.eggsLaid) {
      const dx = pt.x - S.bFly.x;
      const dy = pt.y - S.bFly.y;
      if (Math.hypot(dx, dy) <= (L.narrow ? 46 : 54)) {
        S.dragKind = 'butterfly';
        S.pointerId = e.pointerId;
        S.bFly.placed = false;
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        sfx.click();
        e.preventDefault();
      }
    } else if (S.step === 2 && !S.summerRunning && !(S.mowedEarly && S.mowedLate)) {
      const dx = pt.x - S.mower.x;
      const dy = pt.y - S.mower.y;
      if (Math.hypot(dx, dy) <= (L.narrow ? 46 : 54)) {
        S.dragKind = 'mower';
        S.mower.dragging = true;
        S.mower.docked = false;
        S.pointerId = e.pointerId;
        S.dragLastX = pt.x;
        S.dragLastY = pt.y;
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        sfx.click();
        e.preventDefault();
      }
    } else if (S.step === 3) {
      // Find closest uncounted egg/caterpillar inside generous hit radius
      let best = null;
      let bestD = Infinity;
      PLOT_KEYS.forEach((key, pIdx) => {
        const plot = L.plots[pIdx];
        SPECIMEN_BLUEPRINT[key].forEach((item, idx) => {
          if (S.counted[key][idx]) return;
          const sp = getSpecimenPos(plot, item);
          const d = Math.hypot(pt.x - sp.x, pt.y - sp.y);
          if (d <= 28 && d < bestD) {
            bestD = d;
            best = { key, idx };
          }
        });
      });
      if (best) {
        countItem(best.key, best.idx);
        e.preventDefault();
      }
    }
  }

  function onPointerMove(e) {
    if (!S.dragKind || e.pointerId !== S.pointerId) return;
    const pt = canvasPoint(e);
    const L = getLayout();

    if (S.dragKind === 'butterfly') {
      S.bFly.x = Math.max(24, Math.min(cw - 24, pt.x));
      S.bFly.y = Math.max(L.tl.y + L.tl.h + 18, Math.min(ch - 26, pt.y));
      S.bFly.tx = S.bFly.x;
      S.bFly.ty = S.bFly.y;
      e.preventDefault();
    } else if (S.dragKind === 'mower') {
      const moveDist = Math.hypot(pt.x - S.dragLastX, pt.y - S.dragLastY);
      S.dragLastX = pt.x;
      S.dragLastY = pt.y;
      S.mower.x = Math.max(24, Math.min(cw - 24, pt.x));
      S.mower.y = Math.max(L.tl.y + L.tl.h + 18, Math.min(ch - 24, pt.y));

      // Check active plot mowing progress
      const targetKey = !S.mowedEarly ? 'early' : 'late';
      const targetPlot = L.plots[PLOT_KEYS.indexOf(targetKey)];
      if (
        pt.x >= targetPlot.x - 10 &&
        pt.x <= targetPlot.x + targetPlot.w + 10 &&
        pt.y >= targetPlot.y - 16 &&
        pt.y <= targetPlot.y + targetPlot.h + 14
      ) {
        const gain = moveDist / Math.max(58, targetPlot.w * 0.72);
        if (moveDist > 2) {
          if (Math.random() < 0.35) addClippings(pt.x, pt.y + 8, 2);
          if (Math.random() < 0.22) sfx.snip();
        }
        if (targetKey === 'early') {
          S.mowProgEarly = Math.min(1, S.mowProgEarly + gain);
          if (S.mowProgEarly >= 1) {
            completeMow('early');
            releaseDrag();
          }
        } else {
          S.mowProgLate = Math.min(1, S.mowProgLate + gain);
          if (S.mowProgLate >= 1) {
            completeMow('late');
            releaseDrag();
          }
        }
      }
      e.preventDefault();
    }
  }

  function releaseDrag() {
    if (S.pointerId !== null) {
      try { canvas.releasePointerCapture(S.pointerId); } catch (_) {}
    }
    S.dragKind = null;
    S.pointerId = null;
    S.mower.dragging = false;
  }

  function onPointerUp(e) {
    if (!S.dragKind || e.pointerId !== S.pointerId) return;
    const pt = canvasPoint(e);
    const L = getLayout();

    if (S.dragKind === 'butterfly') {
      const mw = L.s1.milkweed;
      const fl = L.s1.flower;
      const distMw = Math.hypot(pt.x - mw.x, pt.y - (mw.y - 78 * mw.s));
      const distFl = Math.hypot(pt.x - fl.x, pt.y - (fl.y - 54 * fl.s));
      if (distMw <= 74 * mw.s) {
        layEggOnMilkweed();
      } else if (distFl <= 58 * fl.s) {
        sfx.oops();
        triggerShake(0.24);
        S.bFly.tx = L.s1.hover.x;
        S.bFly.ty = L.s1.hover.y;
        showToast('這裡不行！找馬利筋！', 1.7);
      } else {
        S.bFly.tx = L.s1.hover.x;
        S.bFly.ty = L.s1.hover.y;
      }
    } else if (S.dragKind === 'mower') {
      // Check if dropped over a wrong plot for helpful feedback
      const targetKey = !S.mowedEarly ? 'early' : 'late';
      for (const p of L.plots) {
        if (pt.x >= p.x && pt.x <= p.x + p.w && pt.y >= p.y - 10 && pt.y <= p.y + p.h + 10) {
          if (p.key !== targetKey) {
            sfx.oops();
            triggerShake(0.2);
            if (p.key === 'none') showToast('這塊田不除草喔！', 1.6);
            else if (p.key === 'late') showToast('夏末才要剪這塊！', 1.6);
            else showToast('這塊田已經剪過了！', 1.6);
          }
        }
      }
      S.mower.docked = true;
    }
    releaseDrag();
  }

  // Keyboard support
  function onKeyDown(e) {
    const k = e.key;
    const inButton = e.target && e.target.tagName === 'BUTTON';

    if (k === ' ' && !inButton && S.phase === 'act') {
      e.preventDefault();
      startDemo(S.step);
      return;
    }
    if ((k === 't' || k === 'T') && S.step === 2 && S.phase === 'act') {
      e.preventDefault();
      if (S.mowedEarly && S.mowedLate) triggerSummer();
      else showToast('先剪完兩塊田喔！', 1.4);
      return;
    }

    if (e.target !== canvas) return;
    const count = S.step === 1 ? 2 : 3;

    if (k === 'Tab') {
      if (!e.shiftKey && S.focusIdx < count - 1) {
        e.preventDefault();
        S.focusIdx += 1;
      } else if (e.shiftKey && S.focusIdx > 0) {
        e.preventDefault();
        S.focusIdx -= 1;
      }
    } else if (k === 'ArrowRight') {
      e.preventDefault();
      S.focusIdx = (S.focusIdx + 1) % count;
    } else if (k === 'ArrowLeft') {
      e.preventDefault();
      S.focusIdx = (S.focusIdx - 1 + count) % count;
    } else if (k === 'Enter' && S.phase === 'act') {
      e.preventDefault();
      if (S.step === 1) {
        if (S.eggsLaid) triggerHatch();
        else if (S.focusIdx === 0) layEggOnMilkweed();
        else { sfx.oops(); triggerShake(0.2); showToast('這裡不行！找馬利筋！', 1.6); }
      } else if (S.step === 2 && !S.summerRunning) {
        const key = PLOT_KEYS[S.focusIdx];
        const needed = !S.mowedEarly ? 'early' : (!S.mowedLate ? 'late' : null);
        if (needed && key === needed) {
          addClippings(getLayout().plots[S.focusIdx].cx, getLayout().plots[S.focusIdx].y + 40, 8);
          sfx.snip();
          completeMow(key);
        } else if (needed) {
          sfx.oops();
          triggerShake(0.2);
          showToast(key === 'none' ? '這塊田不除草喔！' : (key === 'late' ? '夏末才要剪這塊！' : '這塊田已經剪過了！'), 1.5);
        }
      } else if (S.step === 3) {
        countNextInPlot(PLOT_KEYS[S.focusIdx]);
      }
    }
  }

  // Drawing primitives
  function roundRectPath(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawSkyAndMeadow(L) {
    const { w, h } = L;
    // Sky gradient
    const sky = g.createLinearGradient(0, 0, 0, h * 0.62);
    sky.addColorStop(0, '#8dd0f0');
    sky.addColorStop(0.65, '#d5effa');
    sky.addColorStop(1, '#fdf6dc');
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h);

    // Subtle summer golden tint during Step 2 summer animation
    if (S.step === 2 && S.summerRunning) {
      const a = Math.sin(S.summerProg * Math.PI) * 0.14;
      g.fillStyle = `rgba(255, 224, 120, ${a})`;
      g.fillRect(0, 0, w, h);
    }

    // Fluffy drifting clouds
    const clouds = [
      { bx: 0.18, y: h * 0.18, s: L.narrow ? 0.72 : 1.0, sp: 1 },
      { bx: 0.62, y: h * 0.15, s: L.narrow ? 0.62 : 0.85, sp: 0.7 },
      { bx: 0.88, y: h * 0.24, s: L.narrow ? 0.52 : 0.72, sp: 1.25 }
    ];
    clouds.forEach((c) => {
      const cx = ((c.bx * w + S.cloudOff * c.sp) % (w + 130)) - 65;
      drawCloud(cx, c.y, c.s);
    });

    // Distant hills
    const hor = S.step === 1 ? h * 0.60 : (L.narrow ? h * 0.34 : h * 0.36);
    g.fillStyle = '#b4dca2';
    g.beginPath();
    g.moveTo(0, h);
    g.lineTo(0, hor);
    g.quadraticCurveTo(w * 0.24, hor - 36, w * 0.52, hor + 4);
    g.quadraticCurveTo(w * 0.78, hor - 32, w, hor + 6);
    g.lineTo(w, h);
    g.closePath();
    g.fill();

    // Distant rounded storybook trees
    const treeX = [0.08, 0.22, 0.41, 0.73, 0.90];
    treeX.forEach((fx, i) => {
      const tx = w * fx;
      const ty = hor - (i % 2 === 0 ? 12 : 4);
      const r = L.narrow ? 16 : 24;
      g.fillStyle = '#8b684d';
      g.fillRect(tx - 3, ty, 6, 16);
      g.fillStyle = i % 2 === 0 ? '#74b668' : '#85c476';
      g.beginPath();
      g.arc(tx, ty - 4, r, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,0.16)';
      g.beginPath();
      g.arc(tx - r * 0.28, ty - r * 0.42, r * 0.45, 0, Math.PI * 2);
      g.fill();
    });

    // Foreground meadow grass
    const ground = g.createLinearGradient(0, hor + 8, 0, h);
    ground.addColorStop(0, '#99d173');
    ground.addColorStop(1, '#79b859');
    g.fillStyle = ground;
    g.fillRect(0, hor + 10, w, h - hor);

    // Gentle swaying grass blades
    g.strokeStyle = '#62a146';
    g.lineWidth = 2;
    g.lineCap = 'round';
    const sway = Math.sin(S.t * 1.6) * 3;
    for (let i = 0; i < 14; i++) {
      const gx = ((i + 0.5) / 14) * w;
      const gy = hor + 24 + (i % 3) * (S.step === 1 ? 30 : 14);
      if (gy > h - 20) continue;
      g.beginPath();
      g.moveTo(gx, gy);
      g.quadraticCurveTo(gx + sway, gy - 8, gx + sway * 1.4, gy - 14);
      g.stroke();
    }
  }

  function drawCloud(x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.beginPath();
    g.arc(-18, 4, 14, 0, Math.PI * 2);
    g.arc(0, -4, 19, 0, Math.PI * 2);
    g.arc(20, 4, 15, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawTimeline(L) {
    const { tl, narrow } = L;
    g.save();
    // Cream rounded banner
    roundRectPath(tl.x, tl.y, tl.w, tl.h, tl.h / 2);
    g.fillStyle = 'rgba(255,253,245,0.92)';
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    g.stroke();

    const pad = narrow ? 46 : 62;
    const x0 = tl.x + pad;
    const x1 = tl.x + tl.w - pad;
    const xm = (x0 + x1) / 2;
    const cy = tl.y + tl.h / 2;

    // Track line
    g.strokeStyle = '#c8dce0';
    g.lineWidth = 4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x0, cy);
    g.lineTo(x1, cy);
    g.stroke();

    // Progress fill
    const sx = x0 + (x1 - x0) * Math.max(0, Math.min(1, S.timeline));
    g.strokeStyle = '#f5a623';
    g.beginPath();
    g.moveTo(x0, cy);
    g.lineTo(sx, cy);
    g.stroke();

    // Milestones text (>=15px)
    const fs = narrow ? 15 : 16;
    g.font = `700 ${fs}px ${FONT_STACK}`;
    g.textBaseline = 'middle';
    const labels = [
      { x: x0, t: '初夏', a: 'right', dx: -10 },
      { x: xm, t: '夏天', a: 'center', dx: 0 },
      { x: x1, t: '夏末', a: 'left', dx: 10 }
    ];
    labels.forEach((lb) => {
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(lb.x, cy, 4, 0, Math.PI * 2);
      g.fill();
      g.textAlign = lb.a;
      g.fillStyle = '#1f3436';
      if (lb.t === '夏天') {
        // Put tiny white halo behind center text so sun track never cuts it
        g.strokeStyle = 'rgba(255,253,245,0.95)';
        g.lineWidth = 5;
        g.strokeText(lb.t, lb.x + lb.dx, cy);
      }
      g.fillText(lb.t, lb.x + lb.dx, cy);
    });

    // Gliding smiling sun
    g.save();
    g.translate(sx, cy);
    g.rotate(S.t * 0.4);
    g.strokeStyle = '#f59f00';
    g.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI * 2 * i) / 8;
      g.beginPath();
      g.moveTo(Math.cos(ang) * 9, Math.sin(ang) * 9);
      g.lineTo(Math.cos(ang) * 12, Math.sin(ang) * 12);
      g.stroke();
    }
    g.restore();
    g.fillStyle = '#ffd43b';
    g.strokeStyle = '#f08c00';
    g.lineWidth = 1.5;
    g.beginPath();
    g.arc(sx, cy, 8, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.restore();
  }

  // Chibi Ms. Fisher (reddish-brown curly hair, glasses, teal cardigan, clipboard)
  function drawMsFisher(x, y, s, happy = false) {
    g.save();
    const bob = Math.sin(S.t * 2.2) * 1.6 + (happy ? -Math.abs(Math.sin(S.t * 5)) * 4 : 0);
    g.translate(x, y + bob);
    g.scale(s, s);

    // Shadow
    g.fillStyle = 'rgba(31,52,54,0.16)';
    g.beginPath();
    g.ellipse(0, 0, 26, 7, 0, 0, Math.PI * 2);
    g.fill();

    // Boots & legs
    g.fillStyle = '#5c4033';
    roundRectPath(-14, -14, 11, 14, 4); g.fill();
    roundRectPath(3, -14, 11, 14, 4); g.fill();

    // Skirt / trousers
    g.fillStyle = '#3f5363';
    roundRectPath(-19, -46, 38, 34, 8);
    g.fill();

    // Cream shirt under cardigan
    g.fillStyle = '#fff9ec';
    roundRectPath(-10, -82, 20, 38, 6);
    g.fill();

    // Teal cardigan
    g.fillStyle = '#1f555c';
    roundRectPath(-24, -84, 17, 46, 7); g.fill();
    roundRectPath(7, -84, 17, 46, 7); g.fill();
    // Cardigan buttons
    g.fillStyle = '#d7e6e8';
    g.beginPath(); g.arc(-11, -68, 2, 0, Math.PI * 2); g.arc(-11, -56, 2, 0, Math.PI * 2); g.fill();

    // Arms + clipboard
    g.fillStyle = '#247378';
    roundRectPath(16, -78, 12, 28, 6); g.fill();
    // Wooden clipboard
    g.save();
    g.translate(22, -56);
    g.rotate(-0.14);
    roundRectPath(-10, -14, 22, 28, 3);
    g.fillStyle = '#b88352'; g.fill();
    g.strokeStyle = '#754e2b'; g.lineWidth = 1.5; g.stroke();
    g.fillStyle = '#ffffff';
    g.fillRect(-7, -9, 16, 20);
    g.fillStyle = '#7a8e91';
    g.fillRect(-4, -5, 10, 2);
    g.fillRect(-4, 0, 10, 2);
    g.fillRect(-4, 5, 7, 2);
    g.fillStyle = '#6b7075';
    g.fillRect(-4, -15, 10, 5);
    g.restore();

    // Hair back (reddish-brown curly shoulder-length)
    g.fillStyle = '#8c3e2a';
    const curls = [
      [-22, -96, 14], [22, -96, 14], [-25, -82, 11], [25, -82, 11],
      [-18, -118, 14], [18, -118, 14], [0, -124, 18]
    ];
    curls.forEach(([cx, cy, cr]) => {
      g.beginPath(); g.arc(cx, cy, cr, 0, Math.PI * 2); g.fill();
    });

    // Head
    g.fillStyle = '#fde2c8';
    g.beginPath(); g.arc(0, -104, 24, 0, Math.PI * 2); g.fill();

    // Bangs / top hair highlight
    g.fillStyle = '#9c452e';
    g.beginPath();
    g.arc(-10, -122, 13, Math.PI * 0.9, Math.PI * 2.1);
    g.arc(9, -122, 12, Math.PI * 0.85, Math.PI * 2.05);
    g.fill();

    // Rosy cheeks
    g.fillStyle = 'rgba(242, 162, 138, 0.55)';
    g.beginPath(); g.ellipse(-12, -98, 4.5, 2.8, 0, 0, Math.PI * 2); g.ellipse(12, -98, 4.5, 2.8, 0, 0, Math.PI * 2); g.fill();

    // Eyes (with blink)
    if (S.blinking) {
      g.strokeStyle = '#2d1c16'; g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(-12, -105); g.lineTo(-5, -105); g.moveTo(5, -105); g.lineTo(12, -105); g.stroke();
    } else {
      g.fillStyle = '#2d1c16';
      g.beginPath(); g.arc(-8.5, -105, 2.7, 0, Math.PI * 2); g.arc(8.5, -105, 2.7, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(-7.6, -106, 0.9, 0, Math.PI * 2); g.arc(9.4, -106, 0.9, 0, Math.PI * 2); g.fill();
    }

    // Round glasses
    g.strokeStyle = '#4a2e25'; g.lineWidth = 2;
    g.beginPath();
    g.arc(-8.5, -105, 7, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.arc(8.5, -105, 7, 0, Math.PI * 2);
    g.stroke();
    g.beginPath(); g.moveTo(-1.5, -105); g.lineTo(1.5, -105); g.stroke();

    // Warm smile
    g.strokeStyle = '#8e4437'; g.lineWidth = 2; g.lineCap = 'round';
    g.beginPath(); g.arc(0, -98, 6, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
    g.restore();
  }

  function drawMonarchButterfly(x, y, s, flap = 0, perched = false) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    const wingScale = perched ? (0.72 + Math.sin(S.t * 2.4) * 0.12) : (0.38 + Math.abs(Math.sin(flap)) * 0.62);

    // Soft shadow when hovering
    if (!perched) {
      g.fillStyle = 'rgba(31,52,54,0.12)';
      g.beginPath(); g.ellipse(0, 18, 12 * wingScale, 3.5, 0, 0, Math.PI * 2); g.fill();
    }

    [-1, 1].forEach((dir) => {
      g.save();
      g.scale(dir * wingScale, 1);

      // Upper wing
      const wg = g.createLinearGradient(0, -20, 26, 2);
      wg.addColorStop(0, '#f57c20');
      wg.addColorStop(1, '#ffb338');
      g.fillStyle = wg;
      g.strokeStyle = '#1b1d1e';
      g.lineWidth = 3.2;
      g.beginPath();
      g.moveTo(1, -2);
      g.bezierCurveTo(10, -22, 30, -22, 29, -4);
      g.bezierCurveTo(28, 4, 14, 7, 1, 2);
      g.closePath();
      g.fill();
      g.stroke();

      // Lower wing
      g.beginPath();
      g.moveTo(1, 2);
      g.bezierCurveTo(14, 4, 24, 10, 19, 18);
      g.bezierCurveTo(13, 24, 2, 16, 1, 6);
      g.closePath();
      g.fill();
      g.stroke();

      // Black wing veins
      g.strokeStyle = '#1b1d1e'; g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(2, -1); g.lineTo(23, -10);
      g.moveTo(2, 0); g.lineTo(26, -3);
      g.moveTo(2, 4); g.lineTo(17, 14);
      g.stroke();

      // White edge dots
      g.fillStyle = '#ffffff';
      [[26, -12], [27, -6], [23, 0], [18, 12], [14, 18]].forEach(([dx, dy]) => {
        g.beginPath(); g.arc(dx, dy, 1.45, 0, Math.PI * 2); g.fill();
      });
      g.restore();
    });

    // Body & antennae
    g.fillStyle = '#1b1d1e';
    g.beginPath(); g.ellipse(0, 2, 3, 12, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#1b1d1e'; g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(-1, -9); g.quadraticCurveTo(-5, -16, -8, -17);
    g.moveTo(1, -9); g.quadraticCurveTo(5, -16, 8, -17); g.stroke();
    g.restore();
  }

  function drawEgg(x, y, s = 1, counted = false, highlight = false) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    if (highlight) {
      g.fillStyle = counted ? 'rgba(31,85,92,0.16)' : 'rgba(255,255,255,0.68)';
      g.beginPath(); g.arc(0, 0, 10.5, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#fff9d6';
    g.strokeStyle = counted ? '#1f555c' : '#9c8339';
    g.lineWidth = counted ? 2 : 1.5;
    g.beginPath();
    g.ellipse(0, 0, 5.8, 7.6, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    // Soft ridge highlight
    g.fillStyle = '#ffffff';
    g.beginPath(); g.ellipse(-1.8, -2, 1.5, 2.5, 0, 0, Math.PI * 2); g.fill();
    if (counted) drawCheckBadge(8, -7, 6.2);
    g.restore();
  }

  function drawCaterpillar(x, y, s = 1, counted = false, wiggle = 0, highlight = false) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    if (highlight) {
      g.fillStyle = counted ? 'rgba(31,85,92,0.16)' : 'rgba(255,255,255,0.65)';
      g.beginPath(); g.ellipse(0, 0, 13.5, 9.5, 0, 0, Math.PI * 2); g.fill();
    }
    const segs = 5;
    for (let i = 0; i < segs; i++) {
      const sx = -8 + i * 4;
      const sy = Math.sin(wiggle + i * 0.9) * 1.1;
      g.fillStyle = i % 2 === 0 ? '#ffd43b' : '#ffffff';
      g.strokeStyle = '#1b1d1e';
      g.lineWidth = 1.6;
      g.beginPath();
      g.ellipse(sx, sy, 3.6, 4.8, 0, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      // Crisp black stripe band
      g.fillStyle = '#1b1d1e';
      g.fillRect(sx - 1, sy - 4.4, 2, 8.8);
    }
    // Cute head tentacles
    g.strokeStyle = '#1b1d1e'; g.lineWidth = 1.3;
    g.beginPath(); g.moveTo(9, -3); g.lineTo(13, -7); g.moveTo(-9, -3); g.lineTo(-12, -6); g.stroke();
    if (counted) drawCheckBadge(9, -7, 6.2);
    g.restore();
  }

  function drawCheckBadge(x, y, r) {
    g.save();
    g.fillStyle = '#1f555c';
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#ffffff'; g.lineWidth = 1.8; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(x - r * 0.45, y + 0.2);
    g.lineTo(x - r * 0.1, y + r * 0.35);
    g.lineTo(x + r * 0.48, y - r * 0.35);
    g.stroke();
    g.restore();
  }

  // Broad opposite-leaf milkweed stalk (mature = dark olive-yellow, sprout = bright tender green)
  function drawMilkweedStalk(x, baseY, height, young = false, bitten = 0, flowerTop = false, sway = 0) {
    g.save();
    g.translate(x, baseY);
    const stemColor = young ? '#46a84f' : '#587836';
    const leafDark = young ? '#58c95f' : '#61823e';
    const leafLight = young ? '#8ce87d' : '#96a84c';

    // Stem
    g.strokeStyle = stemColor;
    g.lineWidth = young ? 3.5 : 4.5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(sway * 0.5, -height * 0.5, sway, -height);
    g.stroke();

    // Opposite pairs of broad oval leaves
    const pairs = young ? 3 : 4;
    for (let i = 1; i <= pairs; i++) {
      const f = i / (pairs + 0.35);
      const lx = sway * f;
      const ly = -height * f;
      const lw = (young ? 13 : 16) * (1 - f * 0.22);
      const lh = young ? 6.5 : 8;
      [-1, 1].forEach((dir) => {
        g.save();
        g.translate(lx, ly);
        g.rotate(dir * (young ? -0.32 : -0.18));
        const lg = g.createLinearGradient(0, -lh, dir * lw * 2, lh);
        lg.addColorStop(0, leafDark);
        lg.addColorStop(1, leafLight);
        g.fillStyle = lg;
        g.strokeStyle = stemColor;
        g.lineWidth = 1.2;
        g.beginPath();
        g.ellipse(dir * lw, 0, lw, lh, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();

        // Central vein
        g.strokeStyle = 'rgba(255,255,255,0.45)';
        g.lineWidth = 1;
        g.beginPath(); g.moveTo(dir * 2, 0); g.lineTo(dir * lw * 1.75, 0); g.stroke();

        // Step 1 bite notches on top-right leaf
        if (bitten > 0 && i === pairs && dir === 1) {
          g.fillStyle = '#9bd175'; // blend edge nibble
          g.globalCompositeOperation = 'destination-out';
          for (let b = 0; b < Math.min(3, bitten); b++) {
            g.beginPath(); g.arc(dir * (lw * 0.75 + b * 6), lh - 1, 4.2, 0, Math.PI * 2); g.fill();
          }
          g.globalCompositeOperation = 'source-over';
        }
        g.restore();
      });
    }

    // Dusty-pink milkweed flower cluster on mature tops
    if (flowerTop && !young) {
      const fx = sway;
      const fy = -height - 4;
      g.fillStyle = '#d988a1';
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI * 2 * i) / 6;
        g.beginPath(); g.arc(fx + Math.cos(a) * 6, fy + Math.sin(a) * 4.5, 4.2, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = '#f2bfd0';
      g.beginPath(); g.arc(fx, fy - 1, 4, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }

  function drawWildflower(x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    // Soft shadow
    g.fillStyle = 'rgba(31,52,54,0.14)';
    g.beginPath(); g.ellipse(0, 0, 22, 6, 0, 0, Math.PI * 2); g.fill();

    const sway = Math.sin(S.t * 1.8 + 1) * 3;
    // Thin stems
    g.strokeStyle = '#5c9145'; g.lineWidth = 3.5;
    g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(-8 + sway * 0.5, -36, -12 + sway, -64); g.stroke();
    g.beginPath(); g.moveTo(6, 0); g.quadraticCurveTo(8 + sway * 0.5, -30, 14 + sway, -54); g.stroke();

    // Small narrow leaves
    g.fillStyle = '#6da853';
    g.beginPath(); g.ellipse(-15, -24, 10, 4, 0.5, 0, Math.PI * 2); g.ellipse(15, -20, 10, 4, -0.5, 0, Math.PI * 2); g.fill();

    // Purple daisy blossoms
    [[-12 + sway, -64, 1.0], [14 + sway, -54, 0.85]].forEach(([fx, fy, fs]) => {
      g.save();
      g.translate(fx, fy);
      g.scale(fs, fs);
      g.fillStyle = '#a77bdb';
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8;
        g.beginPath(); g.ellipse(Math.cos(a) * 11, Math.sin(a) * 11, 7.5, 4.2, a, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = '#ffd43b';
      g.beginPath(); g.arc(0, 0, 6.8, 0, Math.PI * 2); g.fill();
      g.restore();
    });
    g.restore();
  }

  function drawPlantTag(x, y, text) {
    g.save();
    g.font = `700 15px ${FONT_STACK}`;
    const tw = g.measureText(text).width;
    const pw = tw + 18;
    const ph = 26;
    roundRectPath(x - pw / 2, y - ph / 2, pw, ph, 8);
    g.fillStyle = '#fff9ec';
    g.fill();
    g.strokeStyle = '#9c734c';
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = '#1f3436';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, x, y + 0.5);
    g.restore();
  }

  function drawStep1(L) {
    const { s1 } = L;
    // Focus ring for keyboard users
    if (S.canvasFocused && S.phase === 'act') {
      const fx = S.focusIdx === 0 ? s1.milkweed.x : s1.flower.x;
      const fy = S.focusIdx === 0 ? s1.milkweed.y - 68 * s1.milkweed.s : s1.flower.y - 44 * s1.flower.s;
      g.save();
      g.setLineDash([7, 5]);
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2.5;
      roundRectPath(fx - 58, fy - 62, 116, 128, 16);
      g.stroke();
      g.setLineDash([]);
      g.restore();
    }

    // Ms. Fisher on left
    drawMsFisher(s1.fisher.x, s1.fisher.y, s1.fisher.s, S.phase === 'result');

    // Tall hero milkweed plant (with visible green ground circle behind leaf bites)
    const mw = s1.milkweed;
    g.save();
    g.fillStyle = 'rgba(31,52,54,0.14)';
    g.beginPath(); g.ellipse(mw.x, mw.y, 28 * mw.s, 7 * mw.s, 0, 0, Math.PI * 2); g.fill();
    g.restore();
    const sway = Math.sin(S.t * 1.5) * 3;
    // Draw bite notches using matching background circle instead of destination-out so meadow shows cleanly
    drawMilkweedStalkSafe(mw.x, mw.y, 122 * mw.s, false, S.biteCount, true, sway, mw.s);

    // Wildflower beside milkweed
    drawWildflower(s1.flower.x, s1.flower.y, s1.flower.s);

    // Labels (>=15px)
    drawPlantTag(mw.x, mw.y + 20, '馬利筋');
    drawPlantTag(s1.flower.x, s1.flower.y + 20, '別的花');

    // Egg or newly hatched caterpillar on milkweed leaf
    if (S.eggsLaid && !S.hatched) {
      drawEgg(s1.leafPos.x, s1.leafPos.y, L.narrow ? 1.15 : 1.35, false, true);
    } else if (S.hatched) {
      const sc = (L.narrow ? 1.15 : 1.45) * (0.45 + 0.55 * S.hatchAnim);
      const crawl = S.biteCount * 2;
      drawCaterpillar(s1.leafPos.x + crawl, s1.leafPos.y - 2, sc, false, S.t * 6, false);
    }

    // Subtle hint arc when dragging or waiting in act phase
    if (S.phase === 'act' && !S.eggsLaid && S.dragKind !== 'butterfly') {
      g.save();
      g.setLineDash([6, 6]);
      g.strokeStyle = 'rgba(31,85,92,0.45)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(S.bFly.x - 10, S.bFly.y + 12);
      g.quadraticCurveTo((S.bFly.x + mw.x) / 2, S.bFly.y - 16, s1.leafPos.x + 8, s1.leafPos.y - 16);
      g.stroke();
      g.setLineDash([]);
      g.restore();
    }

    // Monarch butterfly
    const sh = S.shakeTime > 0 ? Math.sin(S.t * 50) * 4 : 0;
    drawMonarchButterfly(S.bFly.x + sh, S.bFly.y, L.narrow ? 1.0 : 1.25, S.bFly.flapPhase, S.bFly.perched);
  }

  // Milkweed with non-destructive bite notches for Step 1 sky/meadow background
  function drawMilkweedStalkSafe(x, baseY, height, young, bitten, flowerTop, sway, scale) {
    g.save();
    g.translate(x, baseY);
    g.scale(scale, scale);
    const h = height / scale;
    const stemColor = '#4c7a36';
    g.strokeStyle = stemColor;
    g.lineWidth = 5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(sway * 0.5, -h * 0.5, sway, -h);
    g.stroke();

    const pairs = 4;
    for (let i = 1; i <= pairs; i++) {
      const f = i / (pairs + 0.35);
      const lx = sway * f;
      const ly = -h * f;
      const lw = 21 * (1 - f * 0.16);
      const lh = 9.5;
      [-1, 1].forEach((dir) => {
        g.save();
        g.translate(lx, ly);
        g.rotate(dir * -0.18);
        const lg = g.createLinearGradient(0, -lh, dir * lw * 2, lh);
        lg.addColorStop(0, '#558b3c');
        lg.addColorStop(1, '#84bd55');
        g.fillStyle = lg;
        g.strokeStyle = '#3b6128';
        g.lineWidth = 1.4;
        g.beginPath();
        if (bitten > 0 && i === pairs && dir === 1) {
          // Chomp jagged edge notches along the bottom-right side of the target leaf
          g.moveTo(0, 0);
          g.quadraticCurveTo(dir * lw, -lh * 1.45, dir * lw * 2, 0);
          for (let b = 0; b < bitten; b++) {
            const bx = dir * (lw * 1.7 - b * 9);
            g.lineTo(bx + dir * 2.5, 4);
            g.arc(bx, 6, 4.2, -0.2, Math.PI + 0.2, true);
          }
          g.quadraticCurveTo(dir * lw * 0.4, lh * 1.15, 0, 0);
        } else {
          g.ellipse(dir * lw, 0, lw, lh, 0, 0, Math.PI * 2);
        }
        g.fill();
        g.stroke();

        g.strokeStyle = 'rgba(255,255,255,0.45)';
        g.lineWidth = 1.2;
        g.beginPath(); g.moveTo(dir * 2, 0); g.lineTo(dir * lw * 1.65, -1); g.stroke();
        g.restore();
      });
    }
    if (flowerTop) {
      const fx = sway;
      const fy = -h - 4;
      g.fillStyle = '#d988a1';
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI * 2 * i) / 6;
        g.beginPath(); g.arc(fx + Math.cos(a) * 7.5, fy + Math.sin(a) * 5.5, 5, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = '#f2bfd0';
      g.beginPath(); g.arc(fx, fy - 1, 5, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }

  function drawWoodenSign(p, narrow) {
    const meta = PLOT_META[p.key];
    g.save();
    // Wooden posts
    g.fillStyle = '#7a5230';
    g.fillRect(p.cx - 18, p.signY - 5, 6, 10);
    g.fillRect(p.cx + 12, p.signY - 5, 6, 10);

    // Sign board
    const sw = Math.max(82, p.w - (narrow ? 0 : 8));
    const sx = p.cx - sw / 2;
    roundRectPath(sx, p.signY, sw, p.signH, 9);
    const sg = g.createLinearGradient(0, p.signY, 0, p.signY + p.signH);
    sg.addColorStop(0, '#f3d4a8');
    sg.addColorStop(1, '#d9ab72');
    g.fillStyle = sg;
    g.fill();
    g.strokeStyle = '#8b5e34';
    g.lineWidth = 2;
    g.stroke();

    // Small icon + >=15px label (stacked on narrow, inline on wide)
    const fs = narrow ? 15 : 17;
    g.font = `700 ${fs}px ${FONT_STACK}`;
    g.fillStyle = '#1f3436';
    g.textBaseline = 'middle';
    if (narrow) {
      drawSignIcon(p.cx, p.signY + 12, meta.icon, 0.72);
      g.textAlign = 'center';
      g.fillText(meta.label, p.cx, p.signY + p.signH - 13);
    } else {
      const tw = g.measureText(meta.label).width;
      const total = 20 + 6 + tw;
      const left = p.cx - total / 2;
      drawSignIcon(left + 10, p.signY + p.signH / 2, meta.icon, 0.9);
      g.textAlign = 'left';
      g.fillText(meta.label, left + 26, p.signY + p.signH / 2 + 0.5);
    }
    g.restore();
  }

  function drawSignIcon(x, y, kind, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    if (kind === 'leaf') {
      g.fillStyle = '#4f8a36';
      g.beginPath(); g.ellipse(0, 0, 8, 5, -0.5, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#2d571e'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(-6, 3); g.lineTo(6, -3); g.stroke();
    } else if (kind === 'snip') {
      // Tiny scissors mark
      g.strokeStyle = '#1f555c'; g.lineWidth = 2;
      g.beginPath(); g.arc(-5, 4, 3.5, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(5, 4, 3.5, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.moveTo(-3, 2); g.lineTo(5, -8); g.moveTo(3, 2); g.lineTo(-5, -8); g.stroke();
    } else {
      // Autumn leaf / late sun
      g.fillStyle = '#d97736';
      g.beginPath(); g.ellipse(0, 0, 8, 5.2, 0.45, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#803d14'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(-5, -2); g.lineTo(6, 2); g.stroke();
    }
    g.restore();
  }

  function drawPlotField(p, narrow, showSpecimens) {
    // Plot soil/grass bed with soft depth
    g.save();
    roundRectPath(p.x, p.y, p.w, p.h, 12);
    const bg = g.createLinearGradient(0, p.y, 0, p.y + p.h);
    if (p.key === 'early' && S.earlyRegrow > 0.2) {
      bg.addColorStop(0, '#8dd477');
      bg.addColorStop(1, '#5fae54');
    } else if (p.key === 'late' && S.mowedLate) {
      bg.addColorStop(0, '#b5bd79');
      bg.addColorStop(1, '#8c9658');
    } else {
      bg.addColorStop(0, '#89b864');
      bg.addColorStop(1, '#649449');
    }
    g.fillStyle = bg;
    g.fill();

    // Subtle border & target highlight when awaiting mowing
    let borderCol = '#4c7336';
    let bw = 2;
    if (S.step === 2 && S.phase === 'act' && !S.summerRunning) {
      if (!S.mowedEarly && p.key === 'early') { borderCol = '#f08c00'; bw = 3.5; }
      else if (S.mowedEarly && !S.mowedLate && p.key === 'late') { borderCol = '#f08c00'; bw = 3.5; }
    }
    g.strokeStyle = borderCol;
    g.lineWidth = bw;
    g.stroke();

    // Keyboard focus dashed frame
    if (S.canvasFocused && S.focusIdx === p.idx) {
      g.setLineDash([6, 4]);
      g.strokeStyle = '#1f555c';
      g.lineWidth = 3;
      roundRectPath(p.x - 3, p.y - 3, p.w + 6, p.h + 6, 14);
      g.stroke();
      g.setLineDash([]);
    }

    // Milkweed plants inside plot (3 columns matching specimen slots)
    const baseCols = [0.20, 0.50, 0.80];
    baseCols.forEach((cf, i) => {
      const px = p.x + p.w * cf;
      const baseY = p.y + p.h - 4;
      const sway = Math.sin(S.t * 1.4 + i + p.idx * 2) * 2.5;
      const maxH = p.h - (narrow ? 14 : 26);

      if (p.key === 'none') {
        // Tall mature old milkweed plants
        drawMilkweedStalk(px, baseY, maxH * (0.86 + (i % 2) * 0.1), false, 0, true, sway);
      } else if (p.key === 'early') {
        if (!S.mowedEarly) {
          const cutFactor = 1 - S.mowProgEarly * 0.72;
          drawMilkweedStalk(px, baseY, maxH * 0.88 * cutFactor, false, 0, cutFactor > 0.75, sway);
        } else {
          // Cut stubble + lush bright green sprouts!
          g.fillStyle = '#9ea162';
          g.fillRect(px - 2, baseY - 12, 4, 12);
          const reg = Math.max(0.25, S.earlyRegrow);
          const sproutH = maxH * (0.76 + (i === 1 ? 0.14 : 0)) * reg;
          drawMilkweedStalk(px + (i === 1 ? 0 : 4), baseY, sproutH, true, 0, false, sway * 1.15);
        }
      } else {
        if (!S.mowedLate) {
          const cutFactor = 1 - S.mowProgLate * 0.76;
          drawMilkweedStalk(px, baseY, maxH * 0.84 * cutFactor, false, 0, cutFactor > 0.75, sway);
        } else {
          // Short cut stubs with very tiny new shoots
          g.fillStyle = '#9b9659';
          g.fillRect(px - 2.5, baseY - 18, 5, 18);
          if (S.lateRegrow > 0.05) {
            drawMilkweedStalk(px + 3, baseY, maxH * 0.34 * S.lateRegrow, true, 0, false, sway * 0.7);
          }
        }
      }
    });

    // Step 2 mowing progress bar strip inside active target plot
    if (S.step === 2 && S.phase === 'act') {
      const prog = p.key === 'early' && !S.mowedEarly ? S.mowProgEarly : (p.key === 'late' && S.mowedEarly && !S.mowedLate ? S.mowProgLate : 0);
      if (prog > 0 && prog < 1) {
        roundRectPath(p.x + 8, p.y + 8, p.w - 16, 10, 5);
        g.fillStyle = 'rgba(255,255,255,0.75)'; g.fill();
        roundRectPath(p.x + 8, p.y + 8, (p.w - 16) * prog, 10, 5);
        g.fillStyle = '#f59f00'; g.fill();
      }
    }

    // Step 3 countable eggs & caterpillars
    if (showSpecimens) {
      SPECIMEN_BLUEPRINT[p.key].forEach((item, idx) => {
        const sp = getSpecimenPos(p, item);
        const counted = S.counted[p.key][idx];
        const sc = narrow ? 0.92 : 1.15;
        if (item.t === 'egg') drawEgg(sp.x, sp.y, sc, counted, true);
        else drawCaterpillar(sp.x, sp.y, sc, counted, S.t * 4 + idx, true);
      });
    }
    g.restore();

    drawWoodenSign(p, narrow);
  }

  function drawCounterAndBars(p, narrow) {
    const count = S.counts[p.key];
    // Counter pill right above plot
    const pillW = narrow ? 46 : 62;
    const pillH = p.counterH;
    roundRectPath(p.cx - pillW / 2, p.counterY, pillW, pillH, pillH / 2);
    g.fillStyle = S.barsReady && p.key === 'early' ? '#fff3bf' : '#ffffff';
    g.fill();
    g.strokeStyle = S.barsReady && p.key === 'early' ? '#e67700' : '#1f555c';
    g.lineWidth = S.barsReady && p.key === 'early' ? 2.5 : 1.8;
    g.stroke();

    g.font = `700 ${narrow ? 15 : 17}px ${FONT_STACK}`;
    g.fillStyle = '#1f3436';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(String(count), p.cx, p.counterY + pillH / 2 + 0.5);

    // Icon-stacked bar chart after counting finishes (1 icon = 1!)
    if (!S.barsReady || S.barProg <= 0) return;
    const items = SPECIMEN_BLUEPRINT[p.key];
    const shownCount = Math.round(items.length * S.barProg);
    if (shownCount <= 0) return;

    const cols = 2;
    const rows = Math.ceil(items.length / cols);
    const barH = p.barBottom - p.barTop;
    const rowStep = Math.min(narrow ? 10.8 : 16.5, (barH - 8) / 6);
    const colStep = narrow ? 22 : 30;
    const cardW = narrow ? 54 : 74;
    const cardH = rows * rowStep + 10;

    g.save();
    roundRectPath(p.cx - cardW / 2, p.barBottom - cardH, cardW, cardH, 10);
    g.fillStyle = p.key === 'early' ? 'rgba(255,249,219,0.94)' : 'rgba(255,255,255,0.88)';
    g.fill();
    g.strokeStyle = p.key === 'early' ? '#f08c00' : '#b7d1d6';
    g.lineWidth = p.key === 'early' ? 2.2 : 1.5;
    g.stroke();

    for (let i = 0; i < shownCount; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const ix = p.cx + (col - 0.5) * colStep;
      const iy = p.barBottom - 9 - row * rowStep;
      const is = narrow ? 0.54 : 0.78;
      if (items[i].t === 'egg') drawEgg(ix, iy, is, false, false);
      else drawCaterpillar(ix, iy, is * 0.9, false, 0, false);
    }
    g.restore();
  }

  function drawMower(x, y, s, showLabel) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    // Soft shadow
    g.fillStyle = 'rgba(31,52,54,0.18)';
    g.beginPath(); g.ellipse(0, 14, 24, 6, 0, 0, Math.PI * 2); g.fill();
    // Handle
    g.strokeStyle = '#3c4b4e'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(8, 2); g.lineTo(24, -22); g.lineTo(31, -22); g.stroke();
    // Mower red body
    roundRectPath(-22, -6, 36, 18, 8);
    const mg = g.createLinearGradient(0, -6, 0, 12);
    mg.addColorStop(0, '#f0715b');
    mg.addColorStop(1, '#cf4834');
    g.fillStyle = mg; g.fill();
    g.strokeStyle = '#7d2418'; g.lineWidth = 1.6; g.stroke();
    // Spinning reel stripes
    g.fillStyle = '#dde6e8';
    g.fillRect(-16, 4, 24, 4);
    // Wheels
    [-12, 10].forEach((wx) => {
      g.fillStyle = '#252c2e';
      g.beginPath(); g.arc(wx, 11, 7.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#d7e6e8';
      g.beginPath(); g.arc(wx, 11, 3, 0, Math.PI * 2); g.fill();
    });
    g.restore();

    if (showLabel) {
      g.save();
      g.font = `700 15px ${FONT_STACK}`;
      const tw = g.measureText('割草機').width + 14;
      roundRectPath(x - tw / 2, y + 18 * s, tw, 24, 8);
      g.fillStyle = '#fff9ec'; g.fill();
      g.strokeStyle = '#c88c50'; g.lineWidth = 1.5; g.stroke();
      g.fillStyle = '#1f3436';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('割草機', x, y + 18 * s + 12.5);
      g.restore();
    }
  }

  function drawParticles() {
    S.clippings.forEach((p) => {
      g.save();
      g.globalAlpha = Math.max(0, p.life / p.max);
      g.translate(p.x, p.y);
      g.rotate(p.rot);
      g.fillStyle = p.color;
      g.fillRect(-4, -1.5, 8, 3);
      g.restore();
    });
    S.sparkles.forEach((p) => {
      g.save();
      g.globalAlpha = Math.max(0, p.life / p.max);
      g.translate(p.x, p.y);
      g.fillStyle = p.color;
      g.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (Math.PI / 2) * i;
        g.lineTo(Math.cos(a) * p.sz, Math.sin(a) * p.sz);
        g.lineTo(Math.cos(a + Math.PI / 4) * p.sz * 0.35, Math.sin(a + Math.PI / 4) * p.sz * 0.35);
      }
      g.closePath();
      g.fill();
      g.restore();
    });
  }

  function drawToast(L) {
    if (!S.toastText || S.toastTimer <= 0) return;
    g.save();
    const alpha = Math.min(1, S.toastTimer * 2);
    g.globalAlpha = alpha;
    g.font = `700 15px ${FONT_STACK}`;
    const tw = g.measureText(S.toastText).width + 26;
    const tx = L.w / 2;
    const ty = L.tl.y + L.tl.h + 24;
    roundRectPath(tx - tw / 2, ty - 16, tw, 32, 16);
    g.fillStyle = '#1f555c';
    g.fill();
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(S.toastText, tx, ty + 0.5);
    g.restore();
  }

  function render() {
    const L = getLayout();
    g.save();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (S.shakeTime > 0 && !reducedMotion) {
      g.translate(Math.sin(S.t * 55) * 4, 0);
    }

    drawSkyAndMeadow(L);
    drawTimeline(L);

    if (S.step === 1) {
      drawStep1(L);
    } else {
      // Draw Ms. Fisher cleanly in wide mode (all steps) and narrow Step 2
      if (!L.narrow || S.step === 2) {
        drawMsFisher(L.fisherField.x, L.fisherField.y, L.fisherField.s, S.phase === 'result');
      }

      // Draw all 3 plots side by side
      L.plots.forEach((p) => drawPlotField(p, L.narrow, S.step === 3));

      // Step 3 counters and icon-stacked bar chart
      if (S.step === 3) {
        L.plots.forEach((p) => drawCounterAndBars(p, L.narrow));
      }

      // Butterflies visiting plots in Step 2 (during/after summer) & Step 3
      if ((S.step === 2 && (S.summerRunning || S.summerDone)) || S.step === 3) {
        S.visitors.forEach((v) => {
          const p = L.plots[PLOT_KEYS.indexOf(v.key)];
          const bx = p.x + p.w * (0.5 + (v.ox || 0)) + Math.sin(S.t * v.speed + v.phase) * v.ampX;
          const by = (S.step === 3 ? p.y + p.h * 0.25 : p.y + p.h * v.oy) + Math.cos(S.t * v.speed * 1.2 + v.phase) * v.ampY;
          drawMonarchButterfly(bx, by, v.scale, S.t * 10 + v.phase, false);
        });
      }

      // Mower tool in Step 2
      if (S.step === 2 && !S.summerRunning && !S.summerDone && !(S.mowedEarly && S.mowedLate)) {
        drawMower(S.mower.x, S.mower.y, L.narrow ? 0.84 : 1.0, S.mower.docked && !S.mower.dragging);
      }
    }

    drawParticles();
    drawToast(L);
    g.restore();
  }

  // Main animation tick (only driven by ctx.onTick)
  function tick() {
    if (!alive) return;
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    S.t += dt;
    S.cloudOff += dt * 11;

    // Gentle blinking
    S.blinkTimer -= dt;
    if (S.blinkTimer <= 0) {
      S.blinking = !S.blinking;
      S.blinkTimer = S.blinking ? 0.14 : 2.8 + Math.random() * 1.8;
    }

    if (S.toastTimer > 0) S.toastTimer = Math.max(0, S.toastTimer - dt);
    if (S.shakeTime > 0) S.shakeTime = Math.max(0, S.shakeTime - dt);

    // Particles
    for (let i = S.sparkles.length - 1; i >= 0; i--) {
      const p = S.sparkles[i];
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 40 * dt; p.life -= dt;
      if (p.life <= 0) S.sparkles.splice(i, 1);
    }
    for (let i = S.clippings.length - 1; i >= 0; i--) {
      const p = S.clippings[i];
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 170 * dt; p.rot += p.vr * dt; p.life -= dt;
      if (p.life <= 0) S.clippings.splice(i, 1);
    }

    // Timeline smooth glide
    S.timeline += (S.targetTimeline - S.timeline) * Math.min(1, dt * 4.5);

    const L = getLayout();

    // Step 1 animations
    if (S.step === 1) {
      S.bFly.flapPhase += dt * (S.bFly.perched ? 3 : 11);
      if (S.dragKind !== 'butterfly') {
        S.bFly.x += (S.bFly.tx - S.bFly.x) * Math.min(1, dt * 6);
        S.bFly.y += (S.bFly.ty - S.bFly.y) * Math.min(1, dt * 6);
        if (!S.eggsLaid && S.bFly.placed === false) {
          S.bFly.ty += Math.sin(S.t * 3) * 0.16;
        }
      }
      if (S.hatched && S.hatchAnim < 1) {
        S.hatchAnim = Math.min(1, S.hatchAnim + dt * 1.4);
      }
      if (S.hatched && S.biteCount < 3) {
        S.biteTimer -= dt;
        if (S.biteTimer <= 0) {
          S.biteCount += 1;
          S.biteTimer = 0.36;
          sfx.click();
          if (S.biteCount >= 3 && S.phase === 'act') {
            S.phase = 'result';
            S.demoMode = null;
            sfx.ding();
            addSparkles(L.s1.leafPos.x, L.s1.leafPos.y, 12);
            syncUI();
          }
        }
      }
    }

    // Step 2 animations
    if (S.step === 2) {
      if (S.mower.docked && !S.mower.dragging && S.demoMode !== 's2') {
        S.mower.x += (L.mowerDock.x - S.mower.x) * Math.min(1, dt * 7);
        S.mower.y += (L.mowerDock.y - S.mower.y) * Math.min(1, dt * 7);
      }
      if (S.mowedEarly && !S.summerRunning && !S.summerDone) {
        S.earlyRegrow = Math.min(0.65, S.earlyRegrow + dt * 0.7);
      }
      if (S.summerRunning) {
        S.summerProg = Math.min(1, S.summerProg + dt * 0.45);
        S.timeline = S.summerProg;
        S.earlyRegrow = Math.min(1, 0.55 + S.summerProg * 0.45);
        S.lateRegrow = Math.min(0.25, S.summerProg * 0.25);
        if (S.summerProg >= 1) {
          S.summerRunning = false;
          S.summerDone = true;
          S.phase = 'result';
          S.demoMode = null;
          sfx.ding();
          addSparkles(L.plots[1].cx, L.plots[1].y + L.plots[1].h * 0.4, 12);
          syncUI();
        }
      }
    }

    // Step 3 bar chart animation
    if (S.step === 3 && S.barsReady && S.barProg < 1) {
      S.barProg = Math.min(1, S.barProg + dt * 1.15);
    }

    // Automated "示範" demo runner
    if (S.demoMode === 's1') {
      S.demoTimer += dt;
      if (!S.eggsLaid) {
        const p = Math.min(1, S.demoTimer / 0.8);
        S.bFly.tx = L.s1.hover.x + (L.s1.leafPos.x - L.s1.hover.x) * p;
        S.bFly.ty = L.s1.hover.y + (L.s1.leafPos.y - 14 - L.s1.hover.y) * p;
        if (p >= 1) {
          layEggOnMilkweed();
          S.demoTimer = 0;
        }
      } else if (!S.hatched && S.demoTimer >= 0.55) {
        triggerHatch();
      }
    } else if (S.demoMode === 's2') {
      S.demoTimer += dt;
      if (!S.mowedEarly) {
        const p = L.plots[1];
        S.mower.docked = false;
        S.mowProgEarly = Math.min(1, S.mowProgEarly + dt * 1.15);
        S.mower.x = p.cx + Math.sin(S.demoTimer * 12) * (p.w * 0.28);
        S.mower.y = p.y + p.h * 0.55;
        if (Math.random() < 0.28) addClippings(S.mower.x, S.mower.y, 2);
        if (S.mowProgEarly >= 1) {
          completeMow('early');
          S.demoTimer = 0;
        }
      } else if (!S.mowedLate) {
        if (S.demoTimer > 0.35) {
          const p = L.plots[2];
          S.mower.docked = false;
          S.mowProgLate = Math.min(1, S.mowProgLate + dt * 1.15);
          S.mower.x = p.cx + Math.sin(S.demoTimer * 12) * (p.w * 0.28);
          S.mower.y = p.y + p.h * 0.55;
          if (Math.random() < 0.28) addClippings(S.mower.x, S.mower.y, 2);
          if (S.mowProgLate >= 1) {
            completeMow('late');
            S.demoTimer = 0;
          }
        }
      } else if (!S.summerRunning && !S.summerDone && S.demoTimer > 0.35) {
        triggerSummer();
      }
    } else if (S.demoMode === 's3') {
      S.demoTimer += dt;
      if (S.demoTimer >= 0.13) {
        S.demoTimer = 0;
        let done = true;
        for (const k of PLOT_KEYS) {
          const i = S.counted[k].indexOf(false);
          if (i >= 0) { countItem(k, i); done = false; break; }
        }
        if (done) S.demoMode = null;
      }
    }

    render();
  }

  // Responsive canvas sizing via ResizeObserver
  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const width = Math.max(280, Math.min(800, Math.round(rect.width || lab.clientWidth || 600)));
    const narrow = width < 560;
    lab.classList.toggle('is-narrow', narrow);
    const ratio = narrow ? 1.1 : 1.6;
    const height = Math.max(240, Math.min(480, Math.round(width / ratio)));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = width;
    ch = height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const L = getLayout();
    if (S.step === 1 && !S.eggsLaid && S.dragKind !== 'butterfly') {
      S.bFly.x = S.bFly.tx = L.s1.hover.x;
      S.bFly.y = S.bFly.ty = L.s1.hover.y;
    } else if (S.step === 1 && S.eggsLaid && S.bFly.perched) {
      S.bFly.x = S.bFly.tx = L.s1.leafPos.x + 6;
      S.bFly.y = S.bFly.ty = L.s1.leafPos.y - 14;
    }
    if (S.step === 2 && S.mower.docked) {
      S.mower.x = L.mowerDock.x;
      S.mower.y = L.mowerDock.y;
    }
    render();
  }

  // Wire events (always passing { signal })
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.click();
      setStep(Number(btn.dataset.step));
    }, { signal });
  });
  prevBtn.addEventListener('click', () => {
    if (S.step > 1) { sfx.click(); setStep(S.step - 1); }
  }, { signal });
  nextBtn.addEventListener('click', () => {
    if (S.step < 3) { sfx.click(); setStep(S.step + 1); }
  }, { signal });
  retryBtn.addEventListener('click', () => {
    sfx.click();
    const keepGuess1 = S.guess1;
    const keepGuess2 = S.guess2;
    resetStepData(S.step);
    S.guess1 = keepGuess1;
    S.guess2 = keepGuess2;
    if (S.step === 1 || S.step === 2) S.phase = 'act';
    syncUI();
  }, { signal });
  muteBtn.addEventListener('click', () => {
    muted = !muted;
    if (ctx.audio) {
      if (typeof ctx.audio.setMuted === 'function') ctx.audio.setMuted(muted);
      else if ('muted' in ctx.audio) {
        try { ctx.audio.muted = muted; } catch (_) {}
      }
    }
    syncMuteUI();
  }, { signal });

  canvas.addEventListener('pointerdown', onPointerDown, { signal });
  canvas.addEventListener('pointermove', onPointerMove, { signal });
  canvas.addEventListener('pointerup', onPointerUp, { signal });
  canvas.addEventListener('pointercancel', onPointerUp, { signal });
  canvas.addEventListener('focus', () => { S.canvasFocused = true; render(); }, { signal });
  canvas.addEventListener('blur', () => { S.canvasFocused = false; render(); }, { signal });
  lab.addEventListener('keydown', onKeyDown, { signal });

  if (mm && typeof mm.addEventListener === 'function') {
    mm.addEventListener('change', (ev) => { reducedMotion = ev.matches; }, { signal });
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(lab);

  // Public test hook contract
  const api = {
    setStep(n) {
      setStep(n);
    },
    setParam(key, value) {
      if (key === 'guess' || key === 'guess1' || key === 'guess2') {
        if (key === 'guess1' || (key === 'guess' && S.step === 1)) S.guess1 = value;
        else S.guess2 = value;
      } else if (key === 'phase') {
        S.phase = value;
      } else if (key === 'eggsLaid') {
        S.eggsLaid = Boolean(value);
      } else if (key === 'hatched') {
        S.hatched = Boolean(value);
        if (S.hatched) { S.hatchAnim = 1; S.biteCount = 3; }
      } else if (key === 'mowedEarly') {
        S.mowedEarly = Boolean(value);
        S.mowProgEarly = value ? 1 : 0;
        if (value) S.earlyRegrow = 0.65;
      } else if (key === 'mowedLate') {
        S.mowedLate = Boolean(value);
        S.mowProgLate = value ? 1 : 0;
      } else if (key === 'summerDone') {
        S.summerDone = Boolean(value);
        if (value) {
          S.timeline = S.targetTimeline = 1;
          S.earlyRegrow = 1;
          S.lateRegrow = 0.25;
          seedVisitors(S.step === 3 ? 'step3' : 'step2');
        }
      } else if (key === 'counts' && value && typeof value === 'object') {
        PLOT_KEYS.forEach((k) => {
          if (typeof value[k] === 'number') {
            const c = Math.max(0, Math.min(S.counted[k].length, Math.round(value[k])));
            S.counted[k] = S.counted[k].map((_, i) => i < c);
          }
        });
        recalcCounts();
        if (allCounted()) { S.barsReady = true; S.barProg = 1; }
      }
      syncUI();
      render();
    },
    run() {
      runInstant();
    },
    state() {
      return {
        step: S.step,
        phase: S.phase,
        guess: S.step === 1 ? S.guess1 : S.guess2,
        eggsLaid: S.eggsLaid,
        mowedEarly: S.mowedEarly,
        mowedLate: S.mowedLate,
        summerDone: S.summerDone,
        counts: {
          none: S.counts.none,
          early: S.counts.early,
          late: S.counts.late
        }
      };
    }
  };
  (window.__labs ||= {})['A3_milkweed_mow'] = api;

  function reset() {
    S.guess1 = null;
    S.guess2 = null;
    setStep(1);
    render();
  }

  // Initial setup (handle poster shot mode cleanly)
  syncMuteUI();
  resize();
  if (ctx.shot === 'poster') {
    S.step = 3;
    S.guess2 = 'early';
    resetStepData(3);
    PLOT_KEYS.forEach((k) => S.counted[k].fill(true));
    recalcCounts();
    S.barsReady = true;
    S.barProg = 1;
    S.phase = 'result';
    syncUI();
    render();
  } else {
    setStep(1);
    render();
  }

  const unsubTick = typeof ctx.onTick === 'function' ? ctx.onTick(tick) : null;

  function destroy() {
    alive = false;
    ro.disconnect();
    if (typeof unsubTick === 'function') unsubTick();
    if (window.__labs && window.__labs['A3_milkweed_mow'] === api) {
      delete window.__labs['A3_milkweed_mow'];
    }
    if (localAC && typeof localAC.close === 'function') {
      localAC.close().catch(() => {});
      localAC = null;
    }
  }

  return { reset, destroy };
}
