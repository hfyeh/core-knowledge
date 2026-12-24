export const css = ".lab{--lab-bg:#ffffff;--lab-soft:#f4f8f8;--lab-border:#d7e6e8;--lab-ink:#1f3436;--lab-muted:#5e7376;--lab-accent:#1f555c;--lab-accent-soft:#e6f5f7;--lab-warm:#f2a28a;--lab-radius:14px;--lab-font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;background:var(--lab-soft);border:1px solid var(--lab-border);border-radius:var(--lab-radius);color:var(--lab-ink);font-family:var(--lab-font);line-height:1.5;overflow:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;padding:10px 10px 8px;border-bottom:1px solid var(--lab-border);background:var(--lab-bg)}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;min-width:0;gap:6px}.lab .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;white-space:nowrap;text-align:center}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px}.lab-stage{position:relative;width:100%;background:#e9f6f8;overflow:hidden;border-bottom:1px solid var(--lab-border)}.lab-canvas{display:block;width:100%;height:auto;touch-action:none;user-select:none;-webkit-user-select:none;outline:none}.lab-panel{display:grid;grid-template-columns:1fr;gap:10px;padding:10px}.lab.is-wide .lab-panel{grid-template-columns:minmax(0,1.45fr) minmax(210px,1fr);align-items:stretch}.lab-msg,.lab-ctrl{background:var(--lab-bg);border:1px solid var(--lab-border);border-radius:var(--lab-radius);padding:12px}.lab-msg{display:flex;flex-direction:column;gap:8px;min-width:0}.lab-q{margin:0;font-size:17px;font-weight:700;color:var(--lab-ink)}.lab-sub{margin:0;font-size:15px;color:var(--lab-muted)}.lab-sub.is-hint{color:var(--lab-accent);font-weight:600}.lab-sub.is-warn{color:#a6462b;font-weight:600}.lab-quote{margin:2px 0 0;padding:8px 10px;background:var(--lab-accent-soft);border-left:4px solid var(--lab-accent);border-radius:8px;font-size:15px;font-weight:600;color:var(--lab-accent)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-choice{flex:1 1 140px;min-width:0;min-height:48px;display:flex;align-items:center;justify-content:center;gap:6px}.lab-ctrl{display:flex;flex-direction:column;gap:8px;min-width:0}.lab-ops,.lab-sec-wrap{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op,.lab .ck-ui-sec{flex:1 1 100%;min-height:44px}.lab .ck-ui-nav{margin-top:auto;display:flex;gap:8px;width:100%}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-width:0;min-height:44px}.lab-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.lab [hidden]{display:none !important}";
export const html = "<div class=\"lab\" data-lab-id=\"A1_nature_sort\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\" aria-label=\"步驟一：這是自然嗎？\">① 樹</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\" aria-label=\"步驟二：人做出來的東西\">② 長椅</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\" aria-label=\"步驟三：河邊大分類\">③ 分類</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"靜音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" tabindex=\"0\" role=\"application\" aria-label=\"自然還是人造互動分類場景\"></canvas></div><div class=\"lab-panel\"><div class=\"lab-msg\" aria-live=\"polite\"><p class=\"lab-q\" data-role=\"q\"></p><div class=\"lab-choices\" data-role=\"choices\"><button type=\"button\" class=\"ck-ui-choice\" data-choice-idx=\"0\"></button><button type=\"button\" class=\"ck-ui-choice\" data-choice-idx=\"1\"></button></div><p class=\"lab-sub\" data-role=\"sub\" hidden></p><p class=\"lab-sub is-hint\" data-role=\"status\" hidden></p><p class=\"lab-quote\" data-role=\"quote\" hidden></p><span class=\"lab-sr\" data-role=\"sr\"></span></div><div class=\"lab-ctrl\"><div class=\"lab-ops\" data-role=\"ops\" hidden><button type=\"button\" class=\"ck-ui-op\" data-role=\"demo\">示範</button></div><div class=\"lab-sec-wrap\" data-role=\"sec\" hidden><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const LAB_ID = 'A1_nature_sort';
  const FONT = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
  const TAU = Math.PI * 2;

  const labEl = root.querySelector('.lab');
  const stageEl = root.querySelector('[data-role="stage"]');
  const canvas = root.querySelector('[data-role="canvas"]');
  const g = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-role="mute"]');
  const qEl = root.querySelector('[data-role="q"]');
  const choicesEl = root.querySelector('[data-role="choices"]');
  const choiceBtns = Array.from(root.querySelectorAll('.ck-ui-choice'));
  const subEl = root.querySelector('[data-role="sub"]');
  const statusEl = root.querySelector('[data-role="status"]');
  const quoteEl = root.querySelector('[data-role="quote"]');
  const srEl = root.querySelector('[data-role="sr"]');
  const opsEl = root.querySelector('[data-role="ops"]');
  const demoBtn = root.querySelector('[data-role="demo"]');
  const secEl = root.querySelector('[data-role="sec"]');
  const retryBtn = root.querySelector('[data-role="retry"]');
  const prevBtn = root.querySelector('[data-role="prev"]');
  const nextBtn = root.querySelector('[data-role="next"]');

  const STEPS = {
    1: {
      guessQ: '樹是人做出來的嗎？',
      choices: [
        { id: 'not_made', label: '🌳 不是，本來就有', correct: true },
        { id: 'made', label: '🔨 是人做的', correct: false }
      ],
      doPrompt: '把樹的小卡片，拖進對的籃子。',
      doHint: '點「示範」看怎麼放！',
      wrongDrop: '再想想，樹是人做的嗎？',
      doneRight: '猜對了！樹不是人做的，它是自然。',
      doneWrong: '其實不是喔！樹不是人做的，它是自然。',
      quote: '課本說：自然不是由人類製造。',
      cards: [{ id: 'tree', label: '樹', kind: 'nature', tilt: -0.02, ox: 0, oy: 0 }]
    },
    2: {
      guessQ: '長椅是自然嗎？',
      choices: [
        { id: 'not_nature', label: '🪑 不是，是人做的', correct: true },
        { id: 'nature', label: '🌿 是自然', correct: false }
      ],
      doPrompt: '把長椅的小卡片，拖進對的籃子。',
      doHint: '點「示範」看怎麼放！',
      wrongDrop: '再想想，長椅本來就有嗎？',
      doneRight: '猜對了！長椅是人做的，不是自然。',
      doneWrong: '其實不是喔！長椅是人做的，不是自然。',
      quote: '課本說：自然是原本就存在的事物。',
      cards: [{ id: 'bench', label: '長椅', kind: 'made', tilt: 0.02, ox: 0, oy: 0 }]
    },
    3: {
      guessQ: '彩虹和雨算自然嗎？',
      choices: [
        { id: 'yes', label: '🌈 算，本來就會發生', correct: true },
        { id: 'no', label: '☂️ 不算', correct: false }
      ],
      guessWrong: '再想想，下雨是人做的嗎？',
      doPrompt: '把 10 張小卡片，拖進對的籃子。',
      doHint: '點「示範」幫忙分幾張！',
      wrongDropNat: '再想想，它是人做的嗎？',
      wrongDropMade: '再想想，它本來就有嗎？',
      doneLine2: '自然會發生的事，像下雨，也是自然。',
      quote: '課本說：自然包含了所有不是由人類製造，就原本存在或發生的一切事物。',
      cards: [
        { id: 'stone', label: '石頭', kind: 'nature', tilt: -0.03, ox: -1, oy: 1 },
        { id: 'bike', label: '腳踏車', kind: 'made', tilt: 0.025, ox: 1, oy: -1 },
        { id: 'bird', label: '小鳥', kind: 'nature', tilt: -0.02, ox: 0, oy: 1 },
        { id: 'hat', label: '帽子', kind: 'made', tilt: 0.03, ox: 1, oy: 0 },
        { id: 'flower', label: '花', kind: 'nature', tilt: -0.025, ox: -1, oy: 1 },
        { id: 'kite', label: '風箏', kind: 'made', tilt: 0.02, ox: -1, oy: -1 },
        { id: 'cloud', label: '雲', kind: 'nature', tilt: -0.03, ox: 1, oy: 1 },
        { id: 'ball', label: '球', kind: 'made', tilt: 0.03, ox: 0, oy: -1 },
        { id: 'butterfly', label: '蝴蝶', kind: 'nature', tilt: -0.02, ox: 1, oy: 1 },
        { id: 'bottle', label: '水壺', kind: 'made', tilt: 0.025, ox: -1, oy: 0 }
      ]
    }
  };

  function makeStepState() {
    return {
      phase: 'guess',
      guess: null,
      placed: { nature: [], made: [] },
      score: 0,
      done: false,
      feedback: '',
      feedbackKind: ''
    };
  }

  let stepStates = { 1: makeStepState(), 2: makeStepState(), 3: makeStepState() };
  let activeStep = 1;
  let isPoster = ctx?.shot === 'poster';
  let cw = 640;
  let ch = 400;
  let dpr = 1;
  let isNarrow = false;
  let time = isPoster ? 1.8 : 0;
  let lastNow = performance.now();
  let muted = Boolean(ctx?.audio?.muted);
  let audioCtx = null;

  const mqReduce = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false, addEventListener: null };
  let reducedMotion = Boolean(mqReduce.matches);

  // Scene layout metrics updated on resize
  let layout = {
    headerH: 130,
    horizonY: 140,
    baskets: {
      nature: { x: 0, y: 0, w: 180, h: 76, shake: 0, pop: 0 },
      made: { x: 0, y: 0, w: 180, h: 76, shake: 0, pop: 0 }
    },
    tree: { x: 90, y: 200, s: 1 },
    bench: { x: 500, y: 200, s: 1 },
    sophia: { x: 180, y: 250, s: 1 }
  };

  // Dynamic entities
  let cards = [];
  let particles = [];
  let rainDrops = [];
  let demoQueue = [];
  let demoTimer = 0;
  let rainbowProgress = 0;
  let sophiaMood = 0; // 0 calm, >0 happy timer
  let drag = null; // { card, pointerId, offX, offY }
  let hoverBasket = null;
  let kbFocusId = null;
  let kbHeldId = null;
  let kbTargetBasket = 'nature';
  let pointerHoverCardId = null;

  const clouds = [
    { x: 0.14, y: 0.18, s: 0.9, v: 0.011 },
    { x: 0.56, y: 0.13, s: 1.1, v: 0.008 },
    { x: 0.86, y: 0.24, s: 0.72, v: 0.014 }
  ];

  // Initialize raindrops
  for (let i = 0; i < 36; i++) {
    rainDrops.push({
      x: (i * 0.091) % 1,
      y: (i * 0.173) % 1,
      len: 8 + (i % 4) * 3,
      spd: 0.48 + (i % 5) * 0.07
    });
  }

  // ---- Audio ----
  function getAudioCtx() {
    if (ctx?.audio?.context) return ctx.audio.context;
    if (ctx?.audio?.ctx) return ctx.audio.ctx;
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const AC = window.AudioContext || window.webkitAudioContext;
      try { audioCtx = new AC(); } catch { audioCtx = null; }
    }
    return audioCtx;
  }

  function playTone(ac, freq, endFreq, dur, delay, gainPeak, type) {
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function syncMuteUI() {
    if (ctx?.audio && typeof ctx.audio.muted === 'boolean') muted = ctx.audio.muted;
    muteBtn.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', muted ? '開啟聲音' : '靜音');
    muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
  }

  function playSound(kind) {
    if (muted || isPoster) return;
    if (ctx?.audio?.muted) return;
    if (ctx?.audio?.unlock) {
      try { ctx.audio.unlock(); } catch {}
    }
    const ac = getAudioCtx();
    if (!ac) return;
    if (ac.state === 'suspended') {
      try { ac.resume(); } catch {}
    }
    try {
      if (kind === 'click') {
        playTone(ac, 540, 240, 0.045, 0, 0.11, 'triangle');
      } else if (kind === 'pop') {
        playTone(ac, 290, 620, 0.095, 0, 0.16, 'sine');
      } else if (kind === 'chime') {
        playTone(ac, 659, 659, 0.24, 0, 0.12, 'sine');
        playTone(ac, 880, 880, 0.28, 0.07, 0.11, 'sine');
        playTone(ac, 1318, 1318, 0.34, 0.14, 0.08, 'sine');
      } else if (kind === 'nope') {
        playTone(ac, 235, 175, 0.13, 0, 0.11, 'triangle');
      } else if (kind === 'win') {
        playTone(ac, 523, 523, 0.2, 0, 0.12, 'sine');
        playTone(ac, 659, 659, 0.2, 0.09, 0.12, 'sine');
        playTone(ac, 784, 784, 0.24, 0.18, 0.12, 'sine');
        playTone(ac, 1046, 1046, 0.38, 0.27, 0.13, 'sine');
      }
    } catch {}
  }

  // ---- Geometry & Entities ----
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeOutBack(t) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function isPlaced(id) {
    const st = stepStates[activeStep];
    return st.placed.nature.includes(id) || st.placed.made.includes(id);
  }

  function buildCardsForStep(step) {
    const defs = STEPS[step].cards;
    cards = defs.map((d, i) => ({
      ...d,
      idx: i,
      x: 0, y: 0, hx: 0, hy: 0, w: 72, h: 78,
      scale: 1, rot: d.tilt, alpha: 1,
      mode: 'idle', // idle | entering | dragging | kbHeld | returning | flying | hidden
      animT: 0, animDur: 0.45,
      sx: 0, sy: 0, tx: 0, ty: 0, targetBasket: null,
      shakeT: 0
    }));
  }

  function computeLayout() {
    const w = cw;
    const h = ch;
    const narrow = w < 560;
    isNarrow = narrow;

    // Baskets
    const bGap = narrow ? (w < 350 ? 10 : 14) : clamp(Math.round(w * 0.055), 26, 48);
    const bPadX = narrow ? (w < 350 ? 8 : 10) : clamp(Math.round(w * 0.14), 56, 130);
    const bW = narrow ? (w - bPadX * 2 - bGap) / 2 : clamp((w - bPadX * 2 - bGap) / 2, 165, 232);
    const bH = narrow ? (w < 350 ? 58 : 64) : clamp(Math.round(h * 0.185), 72, 86);
    const bBottom = narrow ? (w < 350 ? 6 : 8) : 12;
    const bY = h - bBottom - bH;
    const totalBW = bW * 2 + bGap;
    const bLeftX = (w - totalBW) / 2;

    layout.baskets.nature.x = bLeftX;
    layout.baskets.nature.y = bY;
    layout.baskets.nature.w = bW;
    layout.baskets.nature.h = bH;

    layout.baskets.made.x = bLeftX + bW + bGap;
    layout.baskets.made.y = bY;
    layout.baskets.made.w = bW;
    layout.baskets.made.h = bH;

    if (activeStep === 3) {
      if (narrow) {
        const headerH = clamp(Math.round(h * 0.305), 84, 114);
        layout.headerH = headerH;
        layout.horizonY = headerH * 0.62;
        layout.tree = { x: w * 0.11, y: headerH * 0.87, s: clamp(headerH / 160, 0.48, 0.68) };
        layout.bench = { x: w * 0.87, y: headerH * 0.87, s: clamp(headerH / 145, 0.5, 0.72) };
        layout.sophia = { x: w * 0.5, y: headerH * 0.92, s: clamp(headerH / 150, 0.54, 0.76) };

        const padX = w < 350 ? 6 : 8;
        const gapX = w < 350 ? 4 : 7;
        const gapY = w < 350 ? 6 : 9;
        const zoneTop = headerH + (w < 350 ? 4 : 6);
        const zoneBot = bY - (w < 350 ? 6 : 8);
        const cardW = (w - padX * 2 - gapX * 4) / 5;
        const maxCardH = (zoneBot - zoneTop - gapY) / 2;
        const cardH = Math.min(maxCardH, cardW * 1.12);
        const gridH = cardH * 2 + gapY;
        const startY = zoneTop + (zoneBot - zoneTop - gridH) / 2;

        cards.forEach((c, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          c.w = cardW;
          c.h = cardH;
          c.hx = padX + col * (cardW + gapX) + cardW / 2 + c.ox;
          c.hy = startY + row * (cardH + gapY) + cardH / 2 + c.oy;
          c.rot = c.tilt;
        });
      } else {
        // Wide mode step 3
        layout.headerH = h * 0.34;
        layout.horizonY = h * 0.34;
        layout.tree = { x: w * 0.08, y: bY - h * 0.25, s: clamp(h / 410, 0.75, 1.05) };
        layout.bench = { x: w * 0.91, y: h * 0.38, s: clamp(h / 440, 0.68, 0.92) };
        layout.sophia = { x: Math.max(54, w * 0.1), y: bY - 10, s: clamp(h / 390, 0.85, 1.14) };

        const leftBound = layout.sophia.x + 56 * layout.sophia.s;
        const rightBound = w - 18;
        const availW = rightBound - leftBound;
        const zoneTop = Math.max(76, h * 0.27);
        const zoneBot = bY - 14;
        const availH = zoneBot - zoneTop;
        const gapX = clamp(Math.round(availW * 0.03), 10, 18);
        const gapY = clamp(Math.round(availH * 0.07), 10, 18);
        const cardW = Math.min(100, (availW - gapX * 4) / 5);
        const cardH = Math.min(104, (availH - gapY) / 2, cardW * 1.08);
        const gridW = cardW * 5 + gapX * 4;
        const gridH = cardH * 2 + gapY;
        const startX = leftBound + (availW - gridW) / 2;
        const startY = zoneTop + (availH - gridH) / 2;

        cards.forEach((c, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          c.w = cardW;
          c.h = cardH;
          c.hx = startX + col * (cardW + gapX) + cardW / 2 + c.ox * 2;
          c.hy = startY + row * (cardH + gapY) + cardH / 2 + c.oy * 2;
          c.rot = c.tilt;
        });
      }
    } else {
      // Step 1 or 2 hero view
      layout.horizonY = narrow ? h * 0.44 : h * 0.42;
      layout.headerH = layout.horizonY;
      layout.tree = {
        x: narrow ? w * 0.19 : w * 0.17,
        y: bY - (narrow ? 28 : 34),
        s: narrow ? clamp(w / 390, 0.85, 1.15) : clamp(h / 360, 1.05, 1.38)
      };
      layout.bench = {
        x: narrow ? w * 0.8 : w * 0.81,
        y: bY - (narrow ? 24 : 30),
        s: narrow ? clamp(w / 370, 0.9, 1.25) : clamp(h / 340, 1.1, 1.42)
      };
      layout.sophia = {
        x: narrow ? w * 0.48 : w * 0.33,
        y: bY - (narrow ? 12 : 16),
        s: narrow ? clamp(w / 390, 0.85, 1.1) : clamp(h / 360, 1.0, 1.25)
      };

      const heroW = narrow ? clamp(w * 0.25, 86, 108) : clamp(h * 0.25, 102, 124);
      const heroH = heroW * 1.06;
      const c = cards[0];
      if (c) {
        c.w = heroW;
        c.h = heroH;
        c.hx = w * 0.5;
        c.hy = narrow ? bY - heroH * 0.62 - 14 : bY - heroH * 0.62 - 22;
        if (!narrow && activeStep === 1) c.hx = w * 0.52;
        if (!narrow && activeStep === 2) c.hx = w * 0.52;
        c.rot = c.tilt;
      }
    }

    // Snap idle/hidden cards cleanly
    const st = stepStates[activeStep];
    cards.forEach(c => {
      if (isPlaced(c.id)) {
        c.mode = 'hidden';
      } else if (st.phase === 'guess' && activeStep !== 3) {
        c.mode = 'hidden';
      } else if (c.mode === 'idle') {
        c.x = c.hx;
        c.y = c.hy;
        c.scale = 1;
      } else if (c.mode === 'kbHeld') {
        const tb = layout.baskets[kbTargetBasket];
        c.x = tb.x + tb.w / 2;
        c.y = tb.y - c.h * 0.58;
      }
    });
  }

  function resizeCanvas() {
    const rect = labEl.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width));
    const narrow = w < 560;
    labEl.classList.toggle('is-wide', !narrow);
    labEl.classList.toggle('is-narrow', narrow);

    const stageRect = stageEl.getBoundingClientRect();
    const sw = Math.max(280, Math.round(stageRect.width || w));
    const aspect = narrow ? 1.1 : 1.6;
    const sh = clamp(Math.round(sw / aspect), 240, 480);

    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = sw;
    ch = sh;
    canvas.style.width = sw + 'px';
    canvas.style.height = sh + 'px';
    canvas.width = Math.round(sw * dpr);
    canvas.height = Math.round(sh * dpr);
    computeLayout();
    render();
  }

  // ---- Particles ----
  function spawnBurst(x, y, color, count) {
    if (reducedMotion || isPoster) return;
    for (let i = 0; i < count; i++) {
      const a = (TAU * i) / count + (i % 2) * 0.25;
      const spd = 48 + (i % 3) * 32;
      particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 35,
        life: 0,
        dur: 0.5 + (i % 3) * 0.12,
        r: 3.5 + (i % 2) * 2.5,
        color: i % 2 === 0 ? color : '#ffd86b'
      });
    }
  }

  // ---- Card Completion & Demo ----
  function checkStepComplete() {
    const st = stepStates[activeStep];
    const total = STEPS[activeStep].cards.length;
    const count = st.placed.nature.length + st.placed.made.length;
    if (count >= total && !st.done) {
      st.phase = 'done';
      st.done = true;
      st.feedback = '';
      sophiaMood = 4;
      playSound('win');
      if (activeStep === 3) {
        rainbowProgress = reducedMotion ? 1 : 0.02;
        spawnBurst(cw * 0.5, ch * 0.28, '#ff9aa2', 14);
      }
      kbFocusId = null;
      kbHeldId = null;
      renderUI();
    }
  }

  function commitPlacement(card, basket) {
    const st = stepStates[activeStep];
    if (!st.placed[basket].includes(card.id)) {
      st.placed[basket].push(card.id);
      st.score = st.placed.nature.length + st.placed.made.length;
    }
    card.mode = 'hidden';
    card.alpha = 1;
    card.scale = 1;
    const b = layout.baskets[basket];
    b.pop = 1;
    sophiaMood = 1.6;
    spawnBurst(b.x + b.w / 2, b.y + 12, basket === 'nature' ? '#6ac477' : '#f2a28a', 10);
    st.feedback = '';
    st.feedbackKind = '';
    playSound('pop');
    if (activeStep < 3) playSound('chime');
    checkStepComplete();
    if (!st.done) {
      if (kbFocusId === card.id) {
        const rem = cards.filter(c => !isPlaced(c.id) && c.mode !== 'flying' && c.mode !== 'hidden');
        kbFocusId = rem.length ? rem[0].id : null;
      }
      renderUI();
    }
  }

  function tryDropCard(card, basket) {
    const st = stepStates[activeStep];
    if (st.phase !== 'do') return false;
    if (basket === card.kind) {
      const b = layout.baskets[basket];
      card.mode = 'flying';
      card.sx = card.x;
      card.sy = card.y;
      card.tx = b.x + b.w / 2;
      card.ty = b.y + b.h * 0.35;
      card.targetBasket = basket;
      card.animT = 0;
      card.animDur = 0.24;
      return true;
    }
    // Wrong basket -> shake and spring back
    layout.baskets[basket].shake = reducedMotion ? 0 : 0.45;
    card.mode = 'returning';
    card.sx = card.x;
    card.sy = card.y;
    card.tx = card.hx;
    card.ty = card.hy;
    card.animT = 0;
    card.animDur = 0.38;
    card.shakeT = reducedMotion ? 0 : 0.32;
    if (activeStep === 1) st.feedback = STEPS[1].wrongDrop;
    else if (activeStep === 2) st.feedback = STEPS[2].wrongDrop;
    else st.feedback = card.kind === 'nature' ? STEPS[3].wrongDropNat : STEPS[3].wrongDropMade;
    st.feedbackKind = 'warn';
    playSound('nope');
    renderUI();
    return false;
  }

  function startDemo(completeAll) {
    const st = stepStates[activeStep];
    if (st.phase !== 'do') return;
    if (demoQueue.length > 0 && !completeAll) return;

    const remaining = cards.filter(c => !isPlaced(c.id) && c.mode !== 'flying');
    if (!remaining.length) return;

    // Pick balanced mix of natural & made for Step 3 demo (up to 3 cards)
    let picked;
    if (completeAll || activeStep < 3) {
      picked = remaining;
    } else {
      const nat = remaining.filter(c => c.kind === 'nature');
      const mad = remaining.filter(c => c.kind === 'made');
      picked = [];
      for (let i = 0; i < 3 && (nat.length || mad.length); i++) {
        if (i % 2 === 0 && nat.length) picked.push(nat.shift());
        else if (mad.length) picked.push(mad.shift());
        else if (nat.length) picked.push(nat.shift());
      }
    }

    if (completeAll) {
      demoQueue = [];
      picked.forEach(c => {
        if (!st.placed[c.kind].includes(c.id)) {
          st.placed[c.kind].push(c.id);
        }
        c.mode = 'hidden';
      });
      st.score = st.placed.nature.length + st.placed.made.length;
      checkStepComplete();
      renderUI();
      render();
      return;
    }

    demoQueue = picked.slice();
    demoTimer = 0.01;
    kbHeldId = null;
    drag = null;
    renderUI();
  }

  function launchCardDemo(card) {
    const b = layout.baskets[card.kind];
    card.mode = 'flying';
    card.sx = card.x;
    card.sy = card.y;
    card.tx = b.x + b.w / 2;
    card.ty = b.y + b.h * 0.32;
    card.targetBasket = card.kind;
    card.animT = 0;
    card.animDur = 0.48;
  }

  function spawnHeroCard() {
    const c = cards[0];
    if (!c) return;
    const anchor = activeStep === 1 ? layout.tree : layout.bench;
    c.mode = 'entering';
    c.sx = anchor.x;
    c.sy = anchor.y - 36 * anchor.s;
    c.tx = c.hx;
    c.ty = c.hy;
    c.x = c.sx;
    c.y = c.sy;
    c.scale = 0.3;
    c.alpha = 1;
    c.animT = 0;
    c.animDur = 0.55;
  }

  // ---- Step & Guess Actions ----
  function setStep(n, skipRender) {
    const target = clamp(Math.round(Number(n) || 1), 1, 3);
    activeStep = target;
    drag = null;
    kbHeldId = null;
    kbFocusId = null;
    hoverBasket = null;
    demoQueue = [];
    particles = [];
    buildCardsForStep(activeStep);
    computeLayout();

    const st = stepStates[activeStep];
    if (activeStep === 3 && st.done) {
      rainbowProgress = 1;
    } else {
      rainbowProgress = 0;
    }

    cards.forEach(c => {
      if (isPlaced(c.id)) {
        c.mode = 'hidden';
      } else if (st.phase === 'guess' && activeStep !== 3) {
        c.mode = 'hidden';
      } else {
        c.mode = 'idle';
        c.x = c.hx;
        c.y = c.hy;
      }
    });

    if (!skipRender) {
      renderUI();
      render();
    }
  }

  function selectGuess(idx) {
    const st = stepStates[activeStep];
    if (st.phase !== 'guess') return;
    const choice = STEPS[activeStep].choices[idx];
    if (!choice) return;
    st.guess = choice.id;

    if (activeStep === 3 && !choice.correct) {
      st.feedback = STEPS[3].guessWrong;
      st.feedbackKind = 'warn';
      playSound('nope');
      renderUI();
      return;
    }

    st.phase = 'do';
    st.feedback = '';
    st.feedbackKind = '';
    playSound('chime');
    if (activeStep < 3) {
      spawnHeroCard();
    }
    renderUI();
    render();
  }

  function retryCurrentStep() {
    stepStates[activeStep] = makeStepState();
    drag = null;
    kbHeldId = null;
    kbFocusId = null;
    hoverBasket = null;
    demoQueue = [];
    particles = [];
    rainbowProgress = 0;
    buildCardsForStep(activeStep);
    computeLayout();
    playSound('click');
    renderUI();
    render();
  }

  function resetAll() {
    stepStates = { 1: makeStepState(), 2: makeStepState(), 3: makeStepState() };
    isPoster = ctx?.shot === 'poster';
    if (isPoster) {
      stepStates[3].guess = 'yes';
      stepStates[3].phase = 'do';
      setStep(3);
      rainbowProgress = 0.65;
    } else {
      setStep(1);
    }
  }

  // ---- UI Sync ----
  function renderUI() {
    const st = stepStates[activeStep];
    const def = STEPS[activeStep];

    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      const act = s === activeStep;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', act ? 'true' : 'false');
    });

    prevBtn.disabled = activeStep === 1;
    nextBtn.disabled = activeStep === 3;

    // Control card visibility rule: BEFORE guessing, hide ops (and retry)
    const showOps = st.phase === 'do';
    opsEl.hidden = !showOps;
    demoBtn.disabled = demoQueue.length > 0;
    demoBtn.classList.toggle('is-on', demoQueue.length > 0);
    secEl.hidden = st.phase === 'guess';

    if (st.phase === 'guess') {
      qEl.textContent = def.guessQ;
      choicesEl.hidden = false;
      choiceBtns.forEach((btn, i) => {
        const ch = def.choices[i];
        btn.textContent = ch.label;
        btn.classList.toggle('is-selected', st.guess === ch.id);
        btn.setAttribute('aria-pressed', st.guess === ch.id ? 'true' : 'false');
      });
      if (st.feedback) {
        subEl.hidden = false;
        subEl.textContent = st.feedback;
        subEl.className = 'lab-sub is-warn';
      } else {
        subEl.hidden = true;
      }
      statusEl.hidden = true;
      quoteEl.hidden = true;
      srEl.textContent = def.guessQ + (st.feedback ? ' ' + st.feedback : '');
    } else if (st.phase === 'do') {
      qEl.textContent = def.doPrompt;
      choicesEl.hidden = true;
      if (st.feedback) {
        subEl.hidden = false;
        subEl.textContent = st.feedback;
        subEl.className = 'lab-sub is-warn';
      } else {
        subEl.hidden = false;
        subEl.textContent = def.doHint;
        subEl.className = 'lab-sub';
      }
      if (activeStep === 3) {
        const placedCount = st.placed.nature.length + st.placed.made.length;
        const left = def.cards.length - placedCount;
        statusEl.hidden = false;
        statusEl.textContent = `⭐ × ${st.score} 還剩 ${left} 張`;
      } else {
        statusEl.hidden = true;
      }
      quoteEl.hidden = true;
      srEl.textContent = def.doPrompt + (st.feedback ? ' ' + st.feedback : '');
    } else {
      // Done
      choicesEl.hidden = true;
      statusEl.hidden = true;
      if (activeStep === 3) {
        qEl.textContent = `全部分好了！⭐×${st.score}`;
        subEl.hidden = false;
        subEl.textContent = def.doneLine2;
        subEl.className = 'lab-sub';
      } else {
        const guessedRight = def.choices.some(c => c.id === st.guess && c.correct);
        qEl.textContent = guessedRight ? def.doneRight : def.doneWrong;
        subEl.hidden = true;
      }
      quoteEl.hidden = false;
      quoteEl.textContent = def.quote;
      srEl.textContent = qEl.textContent + ' ' + def.quote;
    }

    syncMuteUI();
  }

  // ---- Drawing Helpers ----
  function rrect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawSkyAndScenery() {
    const hy = layout.horizonY;
    const isStep3Narrow = activeStep === 3 && isNarrow;

    // Sky gradient
    const sky = g.createLinearGradient(0, 0, 0, Math.max(hy + 20, ch * 0.45));
    sky.addColorStop(0, '#c6ebf2');
    sky.addColorStop(0.65, '#eaf8f9');
    sky.addColorStop(1, '#fcf8ec');
    g.fillStyle = sky;
    g.fillRect(0, 0, cw, ch);

    // Sun
    const sunX = activeStep === 3 && isNarrow ? cw * 0.72 : cw * 0.64;
    const sunY = isStep3Narrow ? hy * 0.4 : Math.max(38, ch * 0.14);
    const sunR = isStep3Narrow ? 15 : clamp(ch * 0.068, 22, 32);
    const sg = g.createRadialGradient(sunX, sunY, sunR * 0.2, sunX, sunY, sunR * 2.2);
    sg.addColorStop(0, 'rgba(255,232,140,0.95)');
    sg.addColorStop(0.45, 'rgba(255,234,158,0.45)');
    sg.addColorStop(1, 'rgba(255,234,158,0)');
    g.fillStyle = sg;
    g.beginPath();
    g.arc(sunX, sunY, sunR * 2.2, 0, TAU);
    g.fill();

    // Subtle rotating rays
    g.save();
    g.translate(sunX, sunY);
    g.rotate(time * 0.15);
    g.strokeStyle = 'rgba(255,213,95,0.65)';
    g.lineWidth = isStep3Narrow ? 2 : 3;
    g.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (TAU * i) / 8;
      g.beginPath();
      g.moveTo(Math.cos(a) * (sunR * 1.25), Math.sin(a) * (sunR * 1.25));
      g.lineTo(Math.cos(a) * (sunR * 1.62), Math.sin(a) * (sunR * 1.62));
      g.stroke();
    }
    g.restore();

    g.fillStyle = '#ffe17d';
    g.beginPath();
    g.arc(sunX, sunY, sunR, 0, TAU);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.45)';
    g.beginPath();
    g.arc(sunX - sunR * 0.26, sunY - sunR * 0.26, sunR * 0.34, 0, TAU);
    g.fill();

    // Clouds (behind rainbow when done)
    drawClouds(isStep3Narrow ? 0.55 : 0.95, isStep3Narrow ? hy * 0.9 : ch * 0.28);

    // Rainbow in step 3 done or subtle poster peek
    if (activeStep === 3 && (rainbowProgress > 0)) {
      drawRainbow(rainbowProgress, isStep3Narrow ? layout.headerH : ch * 0.44);
    }

    // Rolling distant hills
    g.fillStyle = '#a4d4c2';
    g.beginPath();
    g.moveTo(0, hy + 18);
    g.quadraticCurveTo(cw * 0.22, hy - (isStep3Narrow ? 16 : 36), cw * 0.52, hy + 4);
    g.quadraticCurveTo(cw * 0.78, hy - (isStep3Narrow ? 18 : 42), cw, hy - 2);
    g.lineTo(cw, ch);
    g.lineTo(0, ch);
    g.closePath();
    g.fill();

    // Mid meadow base
    const grass = g.createLinearGradient(0, hy, 0, ch);
    grass.addColorStop(0, '#9bd48a');
    grass.addColorStop(0.55, '#7bc277');
    grass.addColorStop(1, '#5ca864');
    g.fillStyle = grass;
    g.beginPath();
    g.moveTo(0, hy + (isStep3Narrow ? 10 : 12));
    g.quadraticCurveTo(cw * 0.36, hy - (isStep3Narrow ? 4 : 10), cw * 0.72, hy + (isStep3Narrow ? 10 : 18));
    g.quadraticCurveTo(cw * 0.88, hy + (isStep3Narrow ? 16 : 26), cw, hy + 6);
    g.lineTo(cw, ch);
    g.lineTo(0, ch);
    g.closePath();
    g.fill();

    // Winding park path on the right
    if (!isStep3Narrow) {
      g.fillStyle = '#ebd9b8';
      g.beginPath();
      g.moveTo(cw * 0.62, hy + 12);
      g.quadraticCurveTo(cw * 0.74, hy + 28, cw * 0.88, hy + 38);
      g.lineTo(cw, hy + 62);
      g.lineTo(cw, ch);
      g.lineTo(cw * 0.58, ch);
      g.quadraticCurveTo(cw * 0.65, hy + 80, cw * 0.56, hy + 18);
      g.closePath();
      g.fill();
      g.strokeStyle = 'rgba(182,155,112,0.35)';
      g.lineWidth = 2;
      g.stroke();
    }

    // Little river ribbon
    if (isStep3Narrow) {
      const rTop = hy + 6;
      const rBot = layout.headerH + 4;
      const rg = g.createLinearGradient(0, rTop, 0, rBot);
      rg.addColorStop(0, '#8ad2df');
      rg.addColorStop(1, '#5eb2c8');
      g.fillStyle = rg;
      g.beginPath();
      g.moveTo(0, rTop + 14);
      g.quadraticCurveTo(cw * 0.3, rTop, cw * 0.55, rTop + 16);
      g.quadraticCurveTo(cw * 0.8, rTop + 26, cw, rTop + 10);
      g.lineTo(cw, rBot);
      g.lineTo(0, rBot);
      g.closePath();
      g.fill();
      // Ripples
      g.strokeStyle = 'rgba(255,255,255,0.6)';
      g.lineWidth = 1.6;
      g.lineCap = 'round';
      for (let i = 0; i < 4; i++) {
        const rx = ((i * 0.28 + time * 0.03) % 1.05) * cw;
        const ry = rTop + 16 + (i % 2) * 8;
        g.beginPath();
        g.moveTo(rx, ry);
        g.lineTo(rx + 14, ry);
        g.stroke();
      }
    } else {
      const rGrad = g.createLinearGradient(cw * 0.22, hy, cw * 0.65, ch);
      rGrad.addColorStop(0, '#89d0dd');
      rGrad.addColorStop(0.5, '#68bdd1');
      rGrad.addColorStop(1, '#4ea3ba');
      g.fillStyle = rGrad;
      g.beginPath();
      g.moveTo(cw * 0.38, hy + 2);
      g.quadraticCurveTo(cw * 0.31, ch * 0.55, cw * 0.48, ch * 0.72);
      g.quadraticCurveTo(cw * 0.62, ch * 0.84, cw * 0.46, ch);
      g.lineTo(cw * 0.21, ch);
      g.quadraticCurveTo(cw * 0.33, ch * 0.82, cw * 0.24, ch * 0.68);
      g.quadraticCurveTo(cw * 0.16, ch * 0.54, cw * 0.32, hy + 2);
      g.closePath();
      g.fill();

      // Animated water shimmer ripples
      g.strokeStyle = 'rgba(255,255,255,0.58)';
      g.lineWidth = 2.2;
      g.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        const p = (i * 0.19 + time * 0.06) % 1;
        const ry = hy + 18 + p * (ch - hy - 40);
        const rx = cw * (0.31 + Math.sin(p * 4.2) * 0.065) + (i % 2 ? 12 : -14);
        const rw = 16 + (i % 3) * 6;
        g.beginPath();
        g.moveTo(rx, ry);
        g.quadraticCurveTo(rx + rw * 0.5, ry - 2, rx + rw, ry);
        g.stroke();
      }
      // Little bank stones
      g.fillStyle = '#aebdc0';
      [[0.22, 0.54, 7], [0.24, 0.56, 5], [0.46, 0.58, 6], [0.51, 0.72, 8]].forEach(([px, py, rr]) => {
        g.beginPath();
        g.ellipse(cw * px, ch * py, rr * 1.25, rr * 0.75, 0, 0, TAU);
        g.fill();
      });
    }

    // Swaying grass tufts
    drawGrassTufts(isStep3Narrow);

    // Subtle soft ground strip beneath baskets
    if (activeStep === 3 && isStep3Narrow) {
      g.fillStyle = 'rgba(104, 178, 108, 0.36)';
      g.fillRect(0, layout.headerH, cw, ch - layout.headerH);
    }
  }

  function drawClouds(scaleMult, maxY) {
    clouds.forEach(cl => {
      const cx = ((cl.x + time * cl.v) % 1.28 - 0.14) * cw;
      const cy = Math.min(maxY, cl.y * ch);
      const s = cl.s * scaleMult * clamp(cw / 600, 0.65, 1.15);
      g.save();
      g.translate(cx, cy);
      g.scale(s, s);
      g.fillStyle = '#dcecef';
      g.beginPath();
      g.arc(-18, 4, 16, 0, TAU);
      g.arc(0, -4, 21, 0, TAU);
      g.arc(20, 4, 15, 0, TAU);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(-18, 0, 15, 0, TAU);
      g.arc(0, -7, 20, 0, TAU);
      g.arc(19, 1, 14, 0, TAU);
      g.fill();
      g.restore();
    });
  }

  function drawGrassTufts(isStep3Narrow) {
    const tufts = isStep3Narrow
      ? [[0.26, 0.96], [0.72, 0.95]]
      : [[0.06, 0.68], [0.15, 0.72], [0.58, 0.56], [0.68, 0.69], [0.91, 0.66]];
    g.strokeStyle = '#3f8a4c';
    g.lineWidth = isStep3Narrow ? 1.8 : 2.4;
    g.lineCap = 'round';
    tufts.forEach(([px, py], i) => {
      const gx = cw * px;
      const gy = (isStep3Narrow ? layout.headerH * py : ch * py);
      const sway = Math.sin(time * 2 + i * 1.4) * (reducedMotion ? 0 : 2.5);
      for (let b = -1; b <= 1; b++) {
        g.beginPath();
        g.moveTo(gx + b * 4, gy);
        g.quadraticCurveTo(gx + b * 6 + sway, gy - 8, gx + b * 8 + sway, gy - 12);
        g.stroke();
      }
    });
  }

  function drawRainbow(prog, baseY) {
    const colors = ['#ef8d85', '#f6b67a', '#f7e07c', '#96d38b', '#7ecae0', '#8caae2', '#b99cd9'];
    const cx = cw * 0.5;
    const maxR = Math.min(cw * 0.44, baseY * 0.94);
    const lw = isNarrow ? (cw < 350 ? 3.5 : 4.2) : clamp(ch * 0.017, 6, 8.5);
    g.save();
    g.beginPath();
    g.rect(0, 0, cw, baseY + 6);
    g.clip();
    g.globalAlpha = isPoster ? 0.55 : 0.78;
    g.lineCap = 'round';
    const startA = Math.PI;
    const endA = Math.PI + Math.PI * clamp(prog, 0, 1);
    colors.forEach((col, i) => {
      const r = maxR - i * (lw * 0.95);
      if (r <= 12) return;
      g.strokeStyle = col;
      g.lineWidth = lw;
      g.beginPath();
      g.arc(cx, baseY + 4, r, startA, endA);
      g.stroke();
    });
    g.restore();
  }

  function drawRain() {
    g.save();
    g.strokeStyle = 'rgba(110, 178, 210, 0.72)';
    g.lineWidth = isNarrow ? 1.5 : 2;
    g.lineCap = 'round';
    const maxY = activeStep === 3 && isNarrow ? layout.headerH + 14 : ch * 0.85;
    rainDrops.forEach(d => {
      const rx = ((d.x + time * 0.06) % 1) * cw;
      const ry = ((d.y + time * d.spd) % 1) * maxY;
      g.beginPath();
      g.moveTo(rx, ry);
      g.lineTo(rx - 3, ry + d.len);
      g.stroke();
    });
    g.restore();
  }

  function drawGlowRing(cx, cy, r) {
    if (reducedMotion && !isPoster) return;
    const pulse = 0.5 + 0.5 * Math.sin(time * 3.4);
    const rg = g.createRadialGradient(cx, cy, r * 0.45, cx, cy, r * (1.28 + pulse * 0.16));
    rg.addColorStop(0, 'rgba(255, 224, 102, 0.55)');
    rg.addColorStop(0.65, 'rgba(255, 224, 102, 0.24)');
    rg.addColorStop(1, 'rgba(255, 224, 102, 0)');
    g.fillStyle = rg;
    g.beginPath();
    g.arc(cx, cy, r * (1.28 + pulse * 0.16), 0, TAU);
    g.fill();
  }

  function drawMiniBadge(cx, cy, text, bg, fg) {
    g.save();
    g.font = `700 15px ${FONT}`;
    const tw = g.measureText(text).width;
    const pw = tw + 18;
    const ph = 26;
    g.fillStyle = bg;
    g.strokeStyle = fg;
    g.lineWidth = 2;
    rrect(cx - pw / 2, cy - ph / 2, pw, ph, 13);
    g.fill();
    g.stroke();
    g.fillStyle = fg;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, cx, cy + 1);
    g.restore();
  }

  function drawTreeHero(x, y, s, highlight, showDoneBadge) {
    const sway = reducedMotion ? 0 : Math.sin(time * 1.3) * 1.8 * s;
    g.save();
    g.translate(x, y);
    if (highlight) drawGlowRing(0, -54 * s, 56 * s);

    // Shadow
    g.fillStyle = 'rgba(31,52,54,0.16)';
    g.beginPath();
    g.ellipse(4 * s, 2 * s, 38 * s, 10 * s, 0, 0, TAU);
    g.fill();

    // Trunk
    g.fillStyle = '#8b593c';
    g.beginPath();
    g.moveTo(-11 * s, 0);
    g.quadraticCurveTo(-8 * s, -32 * s, -6 * s + sway * 0.4, -56 * s);
    g.lineTo(7 * s + sway * 0.4, -56 * s);
    g.quadraticCurveTo(9 * s, -32 * s, 13 * s, 0);
    g.closePath();
    g.fill();
    // Bark texture
    g.strokeStyle = '#6c422a';
    g.lineWidth = 2 * s;
    g.beginPath();
    g.moveTo(-3 * s, -12 * s);
    g.lineTo(-2 * s, -30 * s);
    g.moveTo(4 * s, -18 * s);
    g.lineTo(4 * s, -38 * s);
    g.stroke();

    // Canopy puffs
    g.translate(sway, 0);
    g.fillStyle = '#449951';
    g.beginPath();
    g.arc(-22 * s, -62 * s, 24 * s, 0, TAU);
    g.arc(22 * s, -60 * s, 23 * s, 0, TAU);
    g.arc(0, -82 * s, 30 * s, 0, TAU);
    g.fill();
    g.fillStyle = '#60b864';
    g.beginPath();
    g.arc(-18 * s, -68 * s, 20 * s, 0, TAU);
    g.arc(16 * s, -66 * s, 19 * s, 0, TAU);
    g.arc(0, -86 * s, 26 * s, 0, TAU);
    g.fill();
    g.fillStyle = '#86d479';
    g.beginPath();
    g.arc(-6 * s, -94 * s, 13 * s, 0, TAU);
    g.arc(14 * s, -77 * s, 10 * s, 0, TAU);
    g.fill();
    // Tiny leaf accents
    g.fillStyle = '#a8e498';
    [[-16, -78], [8, -94], [-2, -74], [21, -68]].forEach(([lx, ly]) => {
      g.beginPath();
      g.arc(lx * s, ly * s, 3 * s, 0, TAU);
      g.fill();
    });
    g.restore();

    if (highlight) drawMiniBadge(x, y - 122 * s, '？', '#fff8d6', '#b0780c');
    if (showDoneBadge) drawMiniBadge(x, y - 122 * s, '自然', '#e4f4e7', '#2e6e3b');
  }

  function drawBenchHero(x, y, s, highlight, showDoneBadge) {
    g.save();
    g.translate(x, y);
    if (highlight) drawGlowRing(0, -24 * s, 52 * s);

    // Contact shadow
    g.fillStyle = 'rgba(31,52,54,0.16)';
    g.beginPath();
    g.ellipse(0, 2 * s, 44 * s, 8 * s, 0, 0, TAU);
    g.fill();

    // Iron legs
    g.strokeStyle = '#334d50';
    g.lineWidth = 4.5 * s;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-28 * s, 0);
    g.lineTo(-24 * s, -22 * s);
    g.lineTo(-27 * s, -48 * s);
    g.moveTo(28 * s, 0);
    g.lineTo(24 * s, -22 * s);
    g.lineTo(27 * s, -48 * s);
    g.stroke();

    // Wooden backrest slats
    g.fillStyle = '#b97b49';
    rrect(-38 * s, -47 * s, 76 * s, 10 * s, 3 * s);
    g.fill();
    g.fillStyle = '#cf925d';
    rrect(-38 * s, -34 * s, 76 * s, 10 * s, 3 * s);
    g.fill();
    // Seat slat
    g.fillStyle = '#a4693a';
    rrect(-42 * s, -21 * s, 84 * s, 9 * s, 3 * s);
    g.fill();
    g.fillStyle = '#d89d68';
    rrect(-41 * s, -22 * s, 82 * s, 5 * s, 2.5 * s);
    g.fill();
    // Brass rivets
    g.fillStyle = '#f2d079';
    [[-26, -42], [26, -42], [-26, -29], [26, -29]].forEach(([rx, ry]) => {
      g.beginPath();
      g.arc(rx * s, ry * s, 1.8 * s, 0, TAU);
      g.fill();
    });
    g.restore();

    if (highlight) drawMiniBadge(x, y - 66 * s, '？', '#fff8d6', '#b0780c');
    if (showDoneBadge) drawMiniBadge(x, y - 66 * s, '人造', '#fcebe3', '#8a4129');
  }

  function drawSophia(x, y, s, lookX, happy) {
    const bob = reducedMotion ? 0 : Math.sin(time * 2.4) * 1.4;
    const blinkCycle = time % 3.6;
    const blinking = !isPoster && blinkCycle > 3.44;
    const ponySway = reducedMotion ? 0 : Math.sin(time * 2.1) * 0.08;

    g.save();
    g.translate(x, y);
    g.scale(s, s);

    // Shadow
    g.fillStyle = 'rgba(31,52,54,0.16)';
    g.beginPath();
    g.ellipse(0, 2, 24, 6, 0, 0, TAU);
    g.fill();

    // Ponytail behind head
    g.save();
    g.translate(-12, -74 + bob);
    g.rotate(-0.28 + ponySway);
    g.fillStyle = '#2c2222';
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(-24, -6, -28, 16);
    g.quadraticCurveTo(-24, 34, -12, 36);
    g.quadraticCurveTo(-14, 18, -4, 8);
    g.closePath();
    g.fill();
    // Coral hair tie
    g.fillStyle = '#f2a28a';
    g.beginPath();
    g.ellipse(-2, 4, 6, 4.5, 0.4, 0, TAU);
    g.fill();
    g.restore();

    // Legs & Shoes
    g.fillStyle = '#4a7bb0';
    rrect(-12, -24, 9, 17, 4);
    g.fill();
    rrect(3, -24, 9, 17, 4);
    g.fill();
    g.fillStyle = '#f2a28a';
    g.beginPath();
    g.ellipse(-8, -4, 8.5, 5, 0, 0, TAU);
    g.ellipse(8, -4, 8.5, 5, 0, 0, TAU);
    g.fill();
    g.fillStyle = '#ffffff';
    g.fillRect(-15, -3, 14, 2);
    g.fillRect(1, -3, 14, 2);

    // Body: Red T-shirt + Denim Overalls
    g.save();
    g.translate(0, bob);
    // Red tee sleeves & top
    g.fillStyle = '#df504a';
    rrect(-18, -54, 36, 26, 9);
    g.fill();
    // Left arm waving slightly
    g.fillStyle = '#ffe0c8';
    g.beginPath();
    g.ellipse(-20, -40, 5.5, 11, 0.42, 0, TAU);
    g.fill();
    g.fillStyle = '#df504a';
    g.beginPath();
    g.ellipse(-18, -48, 7, 7, 0.3, 0, TAU);
    g.fill();

    // Denim overall bib & pants
    g.fillStyle = '#4a7bb0';
    rrect(-14, -36, 28, 17, 6);
    g.fill();
    rrect(-10, -48, 20, 17, 4);
    g.fill();
    // Straps
    g.fillRect(-11, -54, 5, 10);
    g.fillRect(6, -54, 5, 10);
    // Brass buttons
    g.fillStyle = '#ffd86b';
    g.beginPath();
    g.arc(-8.5, -45, 2.2, 0, TAU);
    g.arc(8.5, -45, 2.2, 0, TAU);
    g.fill();
    // Pocket stitch
    g.strokeStyle = 'rgba(255,255,255,0.45)';
    g.lineWidth = 1.2;
    rrect(-6, -39, 12, 8, 2);
    g.stroke();

    // Head
    g.fillStyle = '#ffe0c8';
    g.beginPath();
    g.arc(0, -76, 22, 0, TAU);
    g.fill();

    // Hair cap + bangs
    g.fillStyle = '#2c2222';
    g.beginPath();
    g.arc(0, -79, 23, Math.PI * 0.96, Math.PI * 2.04);
    g.quadraticCurveTo(18, -68, 12, -74);
    g.quadraticCurveTo(4, -84, -4, -73);
    g.quadraticCurveTo(-13, -84, -22, -72);
    g.closePath();
    g.fill();
    // Hair shine
    g.strokeStyle = 'rgba(255,255,255,0.22)';
    g.lineWidth = 3;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(-2, -80, 16, Math.PI * 1.18, Math.PI * 1.52);
    g.stroke();

    // Rosy cheeks
    g.fillStyle = 'rgba(245,146,136,0.48)';
    g.beginPath();
    g.ellipse(-11, -70, 4.2, 2.8, 0, 0, TAU);
    g.ellipse(11, -70, 4.2, 2.8, 0, 0, TAU);
    g.fill();

    // Eyes
    const eyeShift = clamp(lookX, -1.5, 1.5);
    if (blinking) {
      g.strokeStyle = '#2c2222';
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(-11, -74);
      g.lineTo(-4, -74);
      g.moveTo(4, -74);
      g.lineTo(11, -74);
      g.stroke();
    } else {
      g.fillStyle = '#2c2222';
      g.beginPath();
      g.arc(-7.5 + eyeShift, -74, 3.1, 0, TAU);
      g.arc(7.5 + eyeShift, -74, 3.1, 0, TAU);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(-6.4 + eyeShift, -75.2, 1.2, 0, TAU);
      g.arc(8.6 + eyeShift, -75.2, 1.2, 0, TAU);
      g.fill();
    }

    // Mouth
    g.strokeStyle = '#9c4e41';
    g.lineWidth = 2;
    g.lineCap = 'round';
    g.beginPath();
    if (happy) {
      g.fillStyle = '#e06c64';
      g.arc(0, -68, 5, 0.08 * Math.PI, 0.92 * Math.PI);
      g.closePath();
      g.fill();
    } else {
      g.arc(0, -69, 4.2, 0.15 * Math.PI, 0.85 * Math.PI);
      g.stroke();
    }

    // Right arm holding magnifying glass
    g.fillStyle = '#ffe0c8';
    g.beginPath();
    g.ellipse(22, -45, 11, 5.5, -0.45, 0, TAU);
    g.fill();
    g.fillStyle = '#df504a';
    g.beginPath();
    g.ellipse(17, -48, 7, 6.5, -0.35, 0, TAU);
    g.fill();

    // Magnifying glass
    g.save();
    g.translate(32, -56);
    g.rotate(-0.42);
    g.fillStyle = '#1f555c';
    rrect(-2.5, 6, 5, 15, 2.5);
    g.fill();
    g.fillStyle = 'rgba(206, 240, 247, 0.72)';
    g.strokeStyle = '#8b9fa3';
    g.lineWidth = 3;
    g.beginPath();
    g.arc(0, -3, 10.5, 0, TAU);
    g.fill();
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.88)';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(0, -3, 6.5, Math.PI * 1.1, Math.PI * 1.55);
    g.stroke();
    g.restore();

    g.restore();
    g.restore();
  }

  function drawBasket(kind) {
    const b = layout.baskets[kind];
    const isNat = kind === 'nature';
    const isHover = hoverBasket === kind || (kbHeldId && kbTargetBasket === kind);
    const shakeX = b.shake > 0 && !reducedMotion ? Math.sin(b.shake * 48) * 6 * b.shake : 0;
    const popS = b.pop > 0 && !reducedMotion ? 1 + Math.sin(b.pop * Math.PI) * 0.08 : 1;
    const hoverS = isHover ? 1.04 : 1;
    const sc = popS * hoverS;

    const count = stepStates[activeStep].placed[kind].length;

    g.save();
    g.translate(b.x + b.w / 2 + shakeX, b.y + b.h / 2);
    g.scale(sc, sc);

    // Shadow
    g.fillStyle = 'rgba(31,52,54,0.16)';
    rrect(-b.w / 2 + 2, -b.h / 2 + 6, b.w - 4, b.h - 2, 16);
    g.fill();

    // Basket body
    const bg = g.createLinearGradient(0, -b.h / 2, 0, b.h / 2);
    if (isNat) {
      bg.addColorStop(0, isHover ? '#d8f1dc' : '#ebf7ed');
      bg.addColorStop(1, '#c8e8cf');
    } else {
      bg.addColorStop(0, isHover ? '#fde1d5' : '#fef1eb');
      bg.addColorStop(1, '#f6d4c5');
    }
    g.fillStyle = bg;
    g.strokeStyle = isHover ? (isNat ? '#2f8a42' : '#c95c38') : (isNat ? '#4b9659' : '#c97859');
    g.lineWidth = isHover ? 3.5 : 2.5;
    rrect(-b.w / 2, -b.h / 2, b.w, b.h, 16);
    g.fill();
    g.stroke();

    // Top rim band
    g.fillStyle = isNat ? '#4b9659' : '#c97859';
    rrect(-b.w / 2, -b.h / 2, b.w, 12, 10);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.28)';
    g.fillRect(-b.w / 2 + 12, -b.h / 2 + 3, b.w - 24, 3);

    // Subtle woven texture lines
    g.strokeStyle = isNat ? 'rgba(75,150,89,0.14)' : 'rgba(201,120,89,0.15)';
    g.lineWidth = 1.5;
    for (let x = -b.w / 2 + 20; x < b.w / 2 - 14; x += 22) {
      g.beginPath();
      g.moveTo(x, -b.h / 2 + 16);
      g.lineTo(x, b.h / 2 - 6);
      g.stroke();
    }

    // Icon + label
    const cy = 6;
    const iconX = -26;
    if (isNat) {
      // Leaf icon
      g.save();
      g.translate(iconX, cy);
      g.rotate(-0.35);
      g.fillStyle = '#3e944f';
      g.beginPath();
      g.moveTo(0, -13);
      g.quadraticCurveTo(13, -5, 10, 8);
      g.quadraticCurveTo(0, 14, -10, 8);
      g.quadraticCurveTo(-13, -5, 0, -13);
      g.fill();
      g.strokeStyle = '#d9f2dd';
      g.lineWidth = 1.8;
      g.beginPath();
      g.moveTo(0, -9);
      g.lineTo(0, 11);
      g.stroke();
      g.restore();
    } else {
      // Isometric toy block icon
      g.save();
      g.translate(iconX, cy);
      g.fillStyle = '#e58e6d';
      g.beginPath();
      g.moveTo(0, -12);
      g.lineTo(12, -6);
      g.lineTo(0, 0);
      g.lineTo(-12, -6);
      g.closePath();
      g.fill();
      g.fillStyle = '#c86a4b';
      g.beginPath();
      g.moveTo(-12, -6);
      g.lineTo(0, 0);
      g.lineTo(0, 12);
      g.lineTo(-12, 6);
      g.closePath();
      g.fill();
      g.fillStyle = '#f2b194';
      g.beginPath();
      g.moveTo(12, -6);
      g.lineTo(0, 0);
      g.lineTo(0, 12);
      g.lineTo(12, 6);
      g.closePath();
      g.fill();
      g.restore();
    }

    g.fillStyle = isNat ? '#245b2f' : '#7b3822';
    g.font = `800 ${isNarrow ? 18 : 20}px ${FONT}`;
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText(isNat ? '自然' : '人造', -6, cy + 1);

    // Count pill when items are inside
    if (count > 0) {
      const px = b.w / 2 - 18;
      const py = -b.h / 2 + 2;
      g.fillStyle = '#ffffff';
      g.strokeStyle = isNat ? '#4b9659' : '#c97859';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(px, py, 13, 0, TAU);
      g.fill();
      g.stroke();
      g.fillStyle = isNat ? '#245b2f' : '#7b3822';
      g.font = `800 15px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(count), px, py + 1);
    }

    g.restore();
  }

  function drawIcon(id, cx, cy, r) {
    g.save();
    g.translate(cx, cy);
    const s = r / 20;
    g.scale(s, s);

    switch (id) {
      case 'tree': {
        g.fillStyle = '#8b593c';
        rrect(-4, 2, 8, 15, 2);
        g.fill();
        g.fillStyle = '#439a50';
        g.beginPath();
        g.arc(-9, -3, 9, 0, TAU);
        g.arc(9, -2, 8.5, 0, TAU);
        g.arc(0, -10, 11, 0, TAU);
        g.fill();
        g.fillStyle = '#75cc71';
        g.beginPath();
        g.arc(-3, -12, 6, 0, TAU);
        g.arc(8, -5, 4.5, 0, TAU);
        g.fill();
        break;
      }
      case 'bench': {
        g.strokeStyle = '#334d50';
        g.lineWidth = 2.6;
        g.beginPath();
        g.moveTo(-12, 13); g.lineTo(-10, -12);
        g.moveTo(12, 13); g.lineTo(10, -12);
        g.stroke();
        g.fillStyle = '#b97b49';
        rrect(-16, -11, 32, 5.5, 2); g.fill();
        g.fillStyle = '#d3955f';
        rrect(-16, -4, 32, 5.5, 2); g.fill();
        g.fillStyle = '#a4693a';
        rrect(-18, 3, 36, 5.5, 2); g.fill();
        break;
      }
      case 'stone': {
        g.fillStyle = '#7d8f93';
        g.beginPath();
        g.ellipse(-6, 5, 11, 7.5, -0.1, 0, TAU);
        g.fill();
        g.fillStyle = '#a3b3b7';
        g.beginPath();
        g.ellipse(7, 6, 10, 7, 0.12, 0, TAU);
        g.fill();
        g.fillStyle = '#bdcace';
        g.beginPath();
        g.ellipse(1, -3, 9.5, 7, -0.05, 0, TAU);
        g.fill();
        g.fillStyle = 'rgba(255,255,255,0.5)';
        g.beginPath();
        g.ellipse(-2, -5.5, 4, 2, -0.2, 0, TAU);
        g.fill();
        break;
      }
      case 'bird': {
        // Tail
        g.fillStyle = '#2d7c94';
        g.beginPath();
        g.moveTo(-10, 2); g.lineTo(-19, -5); g.lineTo(-17, 6); g.closePath();
        g.fill();
        // Legs
        g.strokeStyle = '#df8a38';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(-2, 9); g.lineTo(-2, 16);
        g.moveTo(4, 9); g.lineTo(5, 16);
        g.stroke();
        // Body
        g.fillStyle = '#47a6c2';
        g.beginPath();
        g.ellipse(0, 1, 13, 10, -0.15, 0, TAU);
        g.fill();
        // Belly
        g.fillStyle = '#e7f5f8';
        g.beginPath();
        g.ellipse(3, 5, 8, 5.5, 0, 0, TAU);
        g.fill();
        // Head
        g.fillStyle = '#47a6c2';
        g.beginPath();
        g.arc(9, -6, 7.5, 0, TAU);
        g.fill();
        // Beak
        g.fillStyle = '#f2a43c';
        g.beginPath();
        g.moveTo(15, -7); g.lineTo(21, -4); g.lineTo(15, -1); g.closePath();
        g.fill();
        // Eye
        g.fillStyle = '#1f3436';
        g.beginPath();
        g.arc(11.5, -7, 1.9, 0, TAU);
        g.fill();
        // Wing
        g.fillStyle = '#2d7c94';
        g.beginPath();
        g.ellipse(-2, 1, 7, 4.5, 0.25, 0, TAU);
        g.fill();
        break;
      }
      case 'flower': {
        g.strokeStyle = '#479c56';
        g.lineWidth = 3;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(0, 0); g.quadraticCurveTo(-2, 10, 0, 17);
        g.stroke();
        g.fillStyle = '#5bb368';
        g.beginPath();
        g.ellipse(-6, 11, 5, 2.8, -0.45, 0, TAU);
        g.ellipse(6, 9, 5, 2.8, 0.45, 0, TAU);
        g.fill();
        g.fillStyle = '#f27c8d';
        for (let i = 0; i < 5; i++) {
          const a = (TAU * i) / 5 - Math.PI / 2;
          g.beginPath();
          g.arc(Math.cos(a) * 8.5, Math.sin(a) * 8.5 - 4, 5.8, 0, TAU);
          g.fill();
        }
        g.fillStyle = '#ffd55a';
        g.beginPath();
        g.arc(0, -4, 5.2, 0, TAU);
        g.fill();
        break;
      }
      case 'cloud': {
        g.fillStyle = '#c8e4ed';
        g.beginPath();
        g.arc(-9, 4, 8.5, 0, TAU);
        g.arc(0, -1, 10.5, 0, TAU);
        g.arc(10, 4, 8, 0, TAU);
        g.fill();
        g.fillStyle = '#ffffff';
        g.strokeStyle = '#8cbec9';
        g.lineWidth = 1.6;
        g.beginPath();
        g.arc(-9, 2, 8, Math.PI * 0.5, Math.PI * 1.65);
        g.arc(0, -3, 10, Math.PI * 1.05, Math.PI * 1.95);
        g.arc(10, 2, 7.5, Math.PI * 1.35, Math.PI * 0.5);
        g.closePath();
        g.fill();
        g.stroke();
        break;
      }
      case 'butterfly': {
        g.strokeStyle = '#4e3c33';
        g.lineWidth = 1.8;
        g.beginPath();
        g.moveTo(-1, -7); g.quadraticCurveTo(-5, -15, -8, -14);
        g.moveTo(1, -7); g.quadraticCurveTo(5, -15, 8, -14);
        g.stroke();
        g.fillStyle = '#f6b34b';
        g.strokeStyle = '#d47c2a';
        g.lineWidth = 1.2;
        g.beginPath();
        g.ellipse(-9, -4, 8.5, 7, -0.35, 0, TAU);
        g.ellipse(9, -4, 8.5, 7, 0.35, 0, TAU);
        g.fill(); g.stroke();
        g.fillStyle = '#f7cf6a';
        g.beginPath();
        g.ellipse(-7, 6, 6, 5.5, 0.4, 0, TAU);
        g.ellipse(7, 6, 6, 5.5, -0.4, 0, TAU);
        g.fill(); g.stroke();
        g.fillStyle = '#e86f60';
        g.beginPath();
        g.arc(-9.5, -4, 2.5, 0, TAU);
        g.arc(9.5, -4, 2.5, 0, TAU);
        g.fill();
        g.fillStyle = '#4e3c33';
        rrect(-2.2, -8, 4.4, 18, 2.2);
        g.fill();
        break;
      }
      case 'bike': {
        // Wheels
        g.strokeStyle = '#2d4044';
        g.lineWidth = 2.6;
        g.beginPath();
        g.arc(-11, 7, 7, 0, TAU);
        g.stroke();
        g.beginPath();
        g.arc(11, 7, 7, 0, TAU);
        g.stroke();
        // Spokes
        g.strokeStyle = '#9bb0b4';
        g.lineWidth = 1.2;
        [-11, 11].forEach(wx => {
          g.beginPath();
          g.moveTo(wx - 5, 7); g.lineTo(wx + 5, 7);
          g.moveTo(wx, 2); g.lineTo(wx, 12);
          g.stroke();
        });
        // Frame
        g.strokeStyle = '#df5349';
        g.lineWidth = 2.8;
        g.lineJoin = 'round';
        g.beginPath();
        g.moveTo(-11, 7);
        g.lineTo(-2, -3);
        g.lineTo(8, -3);
        g.lineTo(11, 7);
        g.moveTo(-2, -3);
        g.lineTo(-1, 7);
        g.lineTo(-11, 7);
        g.stroke();
        // Handlebar & Seat
        g.strokeStyle = '#1f555c';
        g.lineWidth = 2.6;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(8, -3); g.lineTo(6, -10); g.lineTo(11, -10);
        g.moveTo(-4, -5); g.lineTo(-7, -7); g.lineTo(-1, -7);
        g.stroke();
        break;
      }
      case 'kite': {
        // String + bows
        g.strokeStyle = '#5e7376';
        g.lineWidth = 1.6;
        g.beginPath();
        g.moveTo(0, 7);
        g.quadraticCurveTo(5, 13, 1, 17);
        g.stroke();
        g.fillStyle = '#f28b82';
        g.beginPath();
        g.arc(2.5, 13, 2.2, 0, TAU);
        g.fill();
        // Diamond quadrants
        g.beginPath(); g.moveTo(0, -16); g.lineTo(12, -4); g.lineTo(0, -4); g.closePath();
        g.fillStyle = '#f07167'; g.fill();
        g.beginPath(); g.moveTo(0, -16); g.lineTo(-12, -4); g.lineTo(0, -4); g.closePath();
        g.fillStyle = '#ffd166'; g.fill();
        g.beginPath(); g.moveTo(0, 8); g.lineTo(-12, -4); g.lineTo(0, -4); g.closePath();
        g.fillStyle = '#56b5a5'; g.fill();
        g.beginPath(); g.moveTo(0, 8); g.lineTo(12, -4); g.lineTo(0, -4); g.closePath();
        g.fillStyle = '#73c2fb'; g.fill();
        g.strokeStyle = '#8b633c';
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(0, -16); g.lineTo(0, 8);
        g.moveTo(-12, -4); g.lineTo(12, -4);
        g.stroke();
        break;
      }
      case 'ball': {
        g.save();
        g.beginPath();
        g.arc(0, 0, 14, 0, TAU);
        g.clip();
        g.fillStyle = '#fff9f2';
        g.fillRect(-15, -15, 30, 30);
        g.fillStyle = '#f07167';
        g.beginPath();
        g.moveTo(0, 0); g.arc(0, 0, 15, -0.7, 0.7); g.closePath();
        g.fill();
        g.fillStyle = '#47a6c2';
        g.beginPath();
        g.moveTo(0, 0); g.arc(0, 0, 15, Math.PI - 0.7, Math.PI + 0.7); g.closePath();
        g.fill();
        g.fillStyle = '#ffd166';
        g.beginPath();
        g.arc(0, 0, 4.2, 0, TAU);
        g.fill();
        g.fillStyle = 'rgba(255,255,255,0.42)';
        g.beginPath();
        g.ellipse(-5, -6, 4.5, 2.8, -0.6, 0, TAU);
        g.fill();
        g.restore();
        g.strokeStyle = '#426066';
        g.lineWidth = 1.6;
        g.beginPath();
        g.arc(0, 0, 14, 0, TAU);
        g.stroke();
        break;
      }
      case 'hat': {
        // Crown
        g.fillStyle = '#f5cc5d';
        g.beginPath();
        g.arc(0, 3, 12, Math.PI, 0);
        g.lineTo(14, 7);
        g.lineTo(-14, 7);
        g.closePath();
        g.fill();
        // Band
        g.fillStyle = '#e06d5e';
        g.fillRect(-12.5, 1, 25, 4);
        // Wide brim
        g.fillStyle = '#4097a2';
        g.beginPath();
        g.ellipse(0, 7, 19, 5.2, 0, 0, TAU);
        g.fill();
        g.fillStyle = '#f5cc5d';
        g.beginPath();
        g.ellipse(0, 5.5, 12, 2.8, 0, 0, TAU);
        g.fill();
        break;
      }
      case 'bottle': {
        // Strap loop
        g.strokeStyle = '#f07167';
        g.lineWidth = 2.4;
        g.beginPath();
        g.arc(6, -12, 4, -Math.PI * 0.6, Math.PI * 0.5);
        g.stroke();
        // Body
        g.fillStyle = '#6ec2dd';
        rrect(-9, -7, 18, 22, 5);
        g.fill();
        g.fillStyle = '#4aa0bd';
        rrect(-9, 3, 18, 12, 5);
        g.fill();
        // Cap
        g.fillStyle = '#1f555c';
        rrect(-6.5, -13, 13, 7, 2.5);
        g.fill();
        g.fillStyle = '#ffd166';
        rrect(-2.5, -16, 5, 4, 1.5);
        g.fill();
        // Shine
        g.fillStyle = 'rgba(255,255,255,0.55)';
        rrect(-5.5, -4, 3.2, 14, 1.6);
        g.fill();
        break;
      }
    }
    g.restore();
  }

  function drawCard(c, isTop) {
    if (c.mode === 'hidden') return;
    const isFocused = kbFocusId === c.id && !kbHeldId;
    const isHeld = kbHeldId === c.id || drag?.card === c;
    const isHovered = pointerHoverCardId === c.id && stepStates[activeStep].phase === 'do' && !drag;

    const bob = (c.mode === 'idle' && activeStep < 3 && !reducedMotion)
      ? Math.sin(time * 2.8) * 3 : 0;
    const shake = (c.shakeT > 0 && !reducedMotion)
      ? Math.sin(c.shakeT * 55) * 6 * (c.shakeT / 0.32) : 0;

    g.save();
    g.globalAlpha = c.alpha;
    g.translate(c.x + shake, c.y + bob);
    g.rotate(isHeld ? 0 : c.rot);
    const sc = c.scale * (isHovered && !isHeld ? 1.04 : 1);
    g.scale(sc, sc);

    // Card shadow
    g.fillStyle = isTop ? 'rgba(31,52,54,0.22)' : 'rgba(31,52,54,0.14)';
    rrect(-c.w / 2 + 1, -c.h / 2 + (isTop ? 7 : 4), c.w, c.h, 12);
    g.fill();

    // Cream card body
    g.fillStyle = '#fffdf8';
    g.strokeStyle = isHeld ? '#1f555c' : (isFocused ? '#1f555c' : '#cde0e2');
    g.lineWidth = isHeld || isFocused ? 3 : 1.8;
    rrect(-c.w / 2, -c.h / 2, c.w, c.h, 12);
    g.fill();
    g.stroke();

    // Bottom subtle 3D rim
    g.fillStyle = '#e6f0f1';
    rrect(-c.w / 2 + 3, c.h / 2 - 5, c.w - 6, 4, 2);
    g.fill();

    // Focus dashed ring
    if (isFocused) {
      g.save();
      g.setLineDash([5, 4]);
      g.strokeStyle = '#f28b6b';
      g.lineWidth = 2.4;
      rrect(-c.w / 2 - 4, -c.h / 2 - 4, c.w + 8, c.h + 8, 15);
      g.stroke();
      g.restore();
    }

    // Vector illustration
    const iconZoneH = c.h - 24;
    const iconR = Math.min(c.w * 0.34, iconZoneH * 0.44, 28);
    drawIcon(c.id, 0, -c.h / 2 + iconZoneH * 0.54, iconR);

    // Label (>= 15 CSS px always)
    const fontSize = c.w >= 86 ? 17 : (c.w >= 64 ? 16 : 15);
    g.fillStyle = '#1f3436';
    g.font = `700 ${fontSize}px ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(c.label, 0, c.h / 2 - 12.5);

    g.restore();
  }

  function wrapChars(text, maxW) {
    const lines = [];
    let cur = '';
    for (const ch of text) {
      const test = cur + ch;
      if (cur && g.measureText(test).width > maxW) {
        lines.push(cur);
        cur = ch;
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function drawCelebrationBubble() {
    const msg = '下雨和彩虹也是自然會發生的事！';
    g.save();
    const fontSize = isNarrow ? 15 : 17;
    g.font = `700 ${fontSize}px ${FONT}`;

    const maxBubbleW = isNarrow ? cw - 28 : Math.min(cw * 0.68, 360);
    const padX = 16;
    const padY = 12;
    const lines = wrapChars(msg, maxBubbleW - padX * 2);
    const lineH = fontSize + 6;
    const textW = Math.max(...lines.map(l => g.measureText(l).width));
    const bw = Math.min(maxBubbleW, textW + padX * 2);
    const bh = lines.length * lineH + padY * 2;

    const bx = isNarrow
      ? (cw - bw) / 2
      : clamp(layout.sophia.x + 68 * layout.sophia.s, cw * 0.2, cw - bw - 18);
    const bTopArea = activeStep === 3 && isNarrow ? layout.headerH + 10 : ch * 0.48;
    const bBotArea = layout.baskets.nature.y - 12;
    const by = bTopArea + Math.max(0, (bBotArea - bTopArea - bh) / 2);

    // Bubble shadow
    g.fillStyle = 'rgba(31,52,54,0.12)';
    rrect(bx + 2, by + 4, bw, bh, 16);
    g.fill();

    // Bubble body
    g.fillStyle = '#ffffff';
    g.strokeStyle = '#1f555c';
    g.lineWidth = 2.5;
    rrect(bx, by, bw, bh, 16);
    g.fill();
    g.stroke();

    // Small tail pointing toward Sophia
    g.fillStyle = '#ffffff';
    g.beginPath();
    if (isNarrow) {
      g.moveTo(cw * 0.5 - 8, by + 1);
      g.lineTo(cw * 0.5, by - 9);
      g.lineTo(cw * 0.5 + 8, by + 1);
      g.fill();
      g.strokeStyle = '#1f555c';
      g.beginPath();
      g.moveTo(cw * 0.5 - 8, by);
      g.lineTo(cw * 0.5, by - 9);
      g.lineTo(cw * 0.5 + 8, by);
      g.stroke();
    } else {
      const ty = by + bh * 0.62;
      g.moveTo(bx + 1, ty - 7);
      g.lineTo(bx - 10, ty + 2);
      g.lineTo(bx + 1, ty + 9);
      g.fill();
      g.strokeStyle = '#1f555c';
      g.beginPath();
      g.moveTo(bx, ty - 7);
      g.lineTo(bx - 10, ty + 2);
      g.lineTo(bx, ty + 9);
      g.stroke();
    }

    g.fillStyle = '#1f3436';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    lines.forEach((l, i) => {
      g.fillText(l, bx + bw / 2, by + padY + lineH * i + lineH / 2);
    });
    g.restore();
  }

  function drawParticles() {
    particles.forEach(p => {
      const a = 1 - p.life / p.dur;
      g.save();
      g.globalAlpha = Math.max(0, a);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r * a + 1, 0, TAU);
      g.fill();
      g.restore();
    });
  }

  function render() {
    g.save();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cw, ch);

    drawSkyAndScenery();

    const st = stepStates[activeStep];
    const showRain = activeStep === 3 && (st.done || isPoster);
    if (showRain && !isPoster) drawRain();

    // Scene props
    drawTreeHero(
      layout.tree.x, layout.tree.y, layout.tree.s,
      activeStep === 1 && st.phase !== 'done',
      activeStep === 1 && st.done
    );
    drawBenchHero(
      layout.bench.x, layout.bench.y, layout.bench.s,
      activeStep === 2 && st.phase !== 'done',
      activeStep === 2 && st.done
    );

    // Sophia looks toward tree (1), bench (2), or viewer (3)
    const lookX = activeStep === 1 ? -1.4 : (activeStep === 2 ? 1.4 : 0);
    drawSophia(layout.sophia.x, layout.sophia.y, layout.sophia.s, lookX, sophiaMood > 0 || st.done);

    // Baskets
    drawBasket('nature');
    drawBasket('made');

    // Step 3 celebration speech bubble
    if (activeStep === 3 && st.done) {
      drawCelebrationBubble();
    }

    // Cards (draw held/dragged/flying card on top)
    let topCard = null;
    cards.forEach(c => {
      if (drag?.card === c || kbHeldId === c.id || c.mode === 'flying') {
        topCard = c;
      } else {
        drawCard(c, false);
      }
    });
    if (topCard) drawCard(topCard, true);

    drawParticles();

    // Subtle rain shimmer over cards only on poster? Keep clean!
    g.restore();
  }

  // ---- Animation Tick (only via ctx.onTick) ----
  function onTick() {
    const now = performance.now();
    const dt = clamp((now - lastNow) / 1000, 0.001, 0.05);
    lastNow = now;
    if (isPoster) return;

    time += dt;
    if (sophiaMood > 0) sophiaMood = Math.max(0, sophiaMood - dt);

    // Basket feedback timers
    ['nature', 'made'].forEach(k => {
      const b = layout.baskets[k];
      if (b.shake > 0) b.shake = Math.max(0, b.shake - dt);
      if (b.pop > 0) b.pop = Math.max(0, b.pop - dt * 2.8);
    });

    // Rainbow unfold
    if (activeStep === 3 && stepStates[3].done && rainbowProgress < 1) {
      rainbowProgress = Math.min(1, rainbowProgress + dt * 0.9);
    }

    // Demo queue runner
    if (demoQueue.length > 0) {
      demoTimer -= dt;
      if (demoTimer <= 0) {
        const nextCard = demoQueue.shift();
        if (nextCard && !isPlaced(nextCard.id)) {
          launchCardDemo(nextCard);
        }
        demoTimer = 0.52;
        if (demoQueue.length === 0) renderUI();
      }
    }

    // Card animations
    cards.forEach(c => {
      if (c.shakeT > 0) c.shakeT = Math.max(0, c.shakeT - dt);
      if (c.mode === 'entering') {
        c.animT = Math.min(c.animDur, c.animT + dt);
        const p = easeOutBack(c.animT / c.animDur);
        c.x = lerp(c.sx, c.tx, clamp(p, 0, 1.15));
        c.y = lerp(c.sy, c.ty, clamp(p, 0, 1.15)) - Math.sin((c.animT / c.animDur) * Math.PI) * 28;
        c.scale = lerp(0.3, 1, easeOutCubic(c.animT / c.animDur));
        if (c.animT >= c.animDur) {
          c.mode = 'idle';
          c.x = c.hx;
          c.y = c.hy;
          c.scale = 1;
        }
      } else if (c.mode === 'returning') {
        c.animT = Math.min(c.animDur, c.animT + dt);
        const p = easeOutCubic(c.animT / c.animDur);
        c.x = lerp(c.sx, c.tx, p);
        c.y = lerp(c.sy, c.ty, p);
        c.scale = lerp(1.06, 1, p);
        if (c.animT >= c.animDur) {
          c.mode = 'idle';
          c.x = c.hx;
          c.y = c.hy;
          c.scale = 1;
        }
      } else if (c.mode === 'flying') {
        c.animT = Math.min(c.animDur, c.animT + dt);
        const u = c.animT / c.animDur;
        const p = easeOutCubic(u);
        c.x = lerp(c.sx, c.tx, p);
        c.y = lerp(c.sy, c.ty, p) - Math.sin(u * Math.PI) * 44;
        c.scale = lerp(1.05, 0.42, u);
        c.alpha = lerp(1, 0.2, Math.max(0, u - 0.65) / 0.35);
        if (c.animT >= c.animDur) {
          commitPlacement(c, c.targetBasket);
        }
      }
    });

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 180 * dt;
      if (p.life >= p.dur) particles.splice(i, 1);
    }

    render();
  }

  // ---- Hit Testing ----
  function getCanvasPoint(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function findBasketAt(x, y, pad) {
    for (const k of ['nature', 'made']) {
      const b = layout.baskets[k];
      if (x >= b.x - pad && x <= b.x + b.w + pad && y >= b.y - pad && y <= b.y + b.h + pad) {
        return k;
      }
    }
    return null;
  }

  function findCardAt(x, y) {
    for (let i = cards.length - 1; i >= 0; i--) {
      const c = cards[i];
      if (c.mode !== 'idle' && c.mode !== 'returning' && c.mode !== 'entering') continue;
      if (x >= c.x - c.w / 2 - 4 && x <= c.x + c.w / 2 + 4 && y >= c.y - c.h / 2 - 4 && y <= c.y + c.h / 2 + 4) {
        return c;
      }
    }
    return null;
  }

  // ---- Pointer Events ----
  const evOpts = { signal: ctx.signal };

  canvas.addEventListener('pointerdown', (e) => {
    if (isPoster) return;
    if (stepStates[activeStep].phase !== 'do') return;
    const pt = getCanvasPoint(e);
    const card = findCardAt(pt.x, pt.y);
    if (!card) return;
    e.preventDefault();
    kbHeldId = null;
    kbFocusId = null;
    drag = { card, pointerId: e.pointerId, offX: pt.x - card.x, offY: pt.y - card.y };
    card.mode = 'dragging';
    card.scale = 1.08;
    card.x = clamp(pt.x - drag.offX, card.w / 2, cw - card.w / 2);
    card.y = clamp(pt.y - drag.offY, card.h / 2, ch - card.h / 2);
    hoverBasket = findBasketAt(card.x, card.y, 16) || findBasketAt(pt.x, pt.y, 12);
    canvas.style.cursor = 'grabbing';
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    playSound('click');
    render();
  }, evOpts);

  canvas.addEventListener('pointermove', (e) => {
    if (isPoster) return;
    const pt = getCanvasPoint(e);
    if (drag && e.pointerId === drag.pointerId) {
      e.preventDefault();
      const c = drag.card;
      c.x = clamp(pt.x - drag.offX, c.w / 2, cw - c.w / 2);
      c.y = clamp(pt.y - drag.offY, c.h / 2, ch - cardBottomPad(c));
      hoverBasket = findBasketAt(c.x, c.y, 16) || findBasketAt(pt.x, pt.y, 12);
      render();
      return;
    }
    if (stepStates[activeStep].phase === 'do') {
      const hit = findCardAt(pt.x, pt.y);
      pointerHoverCardId = hit ? hit.id : null;
      canvas.style.cursor = hit ? 'grab' : 'default';
    } else {
      pointerHoverCardId = null;
      canvas.style.cursor = 'default';
    }
  }, evOpts);

  function cardBottomPad(c) {
    return ch - c.h / 2;
  }

  function finishDrag(e, canceled) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    const c = drag.card;
    const pt = getCanvasPoint(e);
    const target = canceled ? null : (findBasketAt(c.x, c.y, 18) || findBasketAt(pt.x, pt.y, 16));
    try { canvas.releasePointerCapture(e.pointerId); } catch {}
    drag = null;
    hoverBasket = null;
    canvas.style.cursor = 'default';

    if (target) {
      tryDropCard(c, target);
    } else {
      c.mode = 'returning';
      c.sx = c.x;
      c.sy = c.y;
      c.tx = c.hx;
      c.ty = c.hy;
      c.animT = 0;
      c.animDur = 0.28;
    }
    render();
  }

  canvas.addEventListener('pointerup', (e) => finishDrag(e, false), evOpts);
  canvas.addEventListener('pointercancel', (e) => finishDrag(e, true), evOpts);

  // ---- Keyboard Controls ----
  function unplacedCards() {
    return cards.filter(c => !isPlaced(c.id) && c.mode !== 'flying' && c.mode !== 'hidden');
  }

  canvas.addEventListener('focus', () => {
    if (stepStates[activeStep].phase !== 'do') return;
    if (!kbFocusId && !kbHeldId) {
      const rem = unplacedCards();
      if (rem.length) kbFocusId = rem[0].id;
      render();
    }
  }, evOpts);

  canvas.addEventListener('blur', () => {
    if (kbHeldId) {
      const c = cards.find(it => it.id === kbHeldId);
      if (c && c.mode === 'kbHeld') {
        c.mode = 'returning';
        c.sx = c.x; c.sy = c.y; c.tx = c.hx; c.ty = c.hy;
        c.animT = 0; c.animDur = 0.25;
      }
      kbHeldId = null;
    }
    kbFocusId = null;
    render();
  }, evOpts);

  canvas.addEventListener('keydown', (e) => {
    const st = stepStates[activeStep];
    if (st.phase !== 'do') return;

    if (e.key === 'Tab') {
      const rem = unplacedCards();
      if (!rem.length) return;
      if (kbHeldId) {
        e.preventDefault();
        return;
      }
      const curIdx = rem.findIndex(c => c.id === kbFocusId);
      if (!e.shiftKey) {
        if (curIdx < rem.length - 1) {
          e.preventDefault();
          kbFocusId = rem[curIdx + 1].id;
          playSound('click');
          render();
        }
      } else {
        if (curIdx > 0) {
          e.preventDefault();
          kbFocusId = rem[curIdx - 1].id;
          playSound('click');
          render();
        }
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      if (kbHeldId) {
        const held = cards.find(c => c.id === kbHeldId);
        kbHeldId = null;
        if (held) tryDropCard(held, kbTargetBasket);
        render();
        return;
      }
      const rem = unplacedCards();
      const target = rem.find(c => c.id === kbFocusId) || rem[0];
      if (!target) return;
      kbFocusId = target.id;
      kbHeldId = target.id;
      kbTargetBasket = 'nature';
      target.mode = 'kbHeld';
      target.scale = 1.07;
      const tb = layout.baskets[kbTargetBasket];
      target.x = tb.x + tb.w / 2;
      target.y = tb.y - target.h * 0.58;
      playSound('click');
      render();
      return;
    }

    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && kbHeldId) {
      e.preventDefault();
      kbTargetBasket = e.key === 'ArrowLeft' ? 'nature' : 'made';
      const held = cards.find(c => c.id === kbHeldId);
      if (held) {
        const tb = layout.baskets[kbTargetBasket];
        held.x = tb.x + tb.w / 2;
        held.y = tb.y - held.h * 0.58;
      }
      playSound('click');
      render();
      return;
    }

    if (e.key === 'Escape' && kbHeldId) {
      e.preventDefault();
      const held = cards.find(c => c.id === kbHeldId);
      kbHeldId = null;
      if (held) {
        held.mode = 'returning';
        held.sx = held.x; held.sy = held.y; held.tx = held.hx; held.ty = held.hy;
        held.animT = 0; held.animDur = 0.25;
      }
      render();
    }
  }, evOpts);

  // Space = Demo globally inside the lab (except when focus is on a button)
  labEl.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      const tag = e.target?.tagName;
      if (tag === 'BUTTON') return;
      if (stepStates[activeStep].phase === 'do') {
        e.preventDefault();
        startDemo(false);
      }
    }
  }, evOpts);

  // ---- Control Listeners ----
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      playSound('click');
      setStep(Number(btn.dataset.step));
    }, evOpts);
  });

  choiceBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => selectGuess(i), evOpts);
  });

  demoBtn.addEventListener('click', () => {
    playSound('click');
    startDemo(false);
  }, evOpts);

  retryBtn.addEventListener('click', retryCurrentStep, evOpts);

  prevBtn.addEventListener('click', () => {
    if (activeStep > 1) {
      playSound('click');
      setStep(activeStep - 1);
    }
  }, evOpts);

  nextBtn.addEventListener('click', () => {
    if (activeStep < 3) {
      playSound('click');
      setStep(activeStep + 1);
    }
  }, evOpts);

  muteBtn.addEventListener('click', () => {
    if (ctx?.audio?.toggleMute) {
      try { ctx.audio.toggleMute(); } catch {}
      muted = Boolean(ctx.audio.muted);
    } else if (ctx?.audio?.setMuted) {
      muted = !muted;
      try { ctx.audio.setMuted(muted); } catch {}
    } else {
      muted = !muted;
      if (ctx?.audio) {
        try { ctx.audio.muted = muted; } catch {}
      }
    }
    syncMuteUI();
    if (!muted) playSound('click');
  }, evOpts);

  if (mqReduce.addEventListener) {
    mqReduce.addEventListener('change', (e) => {
      reducedMotion = Boolean(e.matches);
    }, evOpts);
  }

  // ---- ResizeObserver & onTick ----
  const ro = new ResizeObserver(() => resizeCanvas());
  ro.observe(labEl);

  const stopTick = ctx.onTick ? ctx.onTick(onTick) : null;

  // Initial state (poster vs normal)
  if (isPoster) {
    stepStates[3].guess = 'yes';
    stepStates[3].phase = 'do';
    setStep(3, true);
    rainbowProgress = 0.72;
  } else {
    setStep(1, true);
  }
  resizeCanvas();
  renderUI();
  render();

  // ---- Test Hook ----
  function getPublicState() {
    const st = stepStates[activeStep];
    return {
      step: activeStep,
      phase: st.phase,
      guess: st.guess,
      placed: {
        nature: st.placed.nature.slice(),
        made: st.placed.made.slice()
      },
      score: st.score,
      done: st.done
    };
  }

  const hook = {
    setStep(n) {
      isPoster = false;
      setStep(n);
    },
    setParam(key, value) {
      const st = stepStates[activeStep];
      if (key === 'phase' && (value === 'guess' || value === 'do' || value === 'done')) {
        isPoster = false;
        st.phase = value;
        st.done = value === 'done';
        if (value === 'guess') {
          st.guess = null;
          st.placed = { nature: [], made: [] };
          st.score = 0;
          rainbowProgress = 0;
          cards.forEach(c => { c.mode = activeStep === 3 ? 'idle' : 'hidden'; });
        } else if (value === 'do') {
          cards.forEach(c => { if (!isPlaced(c.id)) { c.mode = 'idle'; c.x = c.hx; c.y = c.hy; } });
        } else if (value === 'done') {
          st.placed = { nature: [], made: [] };
          STEPS[activeStep].cards.forEach(c => st.placed[c.kind].push(c.id));
          st.score = st.placed.nature.length + st.placed.made.length;
          cards.forEach(c => { c.mode = 'hidden'; });
          if (activeStep === 3) rainbowProgress = 1;
        }
        renderUI();
        render();
      } else if (key === 'guess') {
        st.guess = value;
        renderUI();
      } else if (key === 'muted') {
        muted = Boolean(value);
        syncMuteUI();
      } else if (key === 'shot') {
        isPoster = value === 'poster';
        if (isPoster) {
          stepStates[3].guess = 'yes';
          stepStates[3].phase = 'do';
          setStep(3, true);
          rainbowProgress = 0.72;
          renderUI();
        }
        render();
      }
    },
    run() {
      isPoster = false;
      const st = stepStates[activeStep];
      if (st.phase === 'guess') {
        const right = STEPS[activeStep].choices.find(c => c.correct);
        st.guess = right ? right.id : null;
        st.phase = 'do';
        st.feedback = '';
      }
      if (st.phase === 'do') {
        startDemo(true);
      }
      renderUI();
      render();
    },
    state: getPublicState
  };

  window.__labs = window.__labs || {};
  window.__labs[LAB_ID] = hook;

  return {
    reset: resetAll,
    destroy() {
      ro.disconnect();
      if (typeof stopTick === 'function') stopTick();
      if (window.__labs && window.__labs[LAB_ID] === hook) {
        delete window.__labs[LAB_ID];
      }
      if (audioCtx && audioCtx.state !== 'closed') {
        try { audioCtx.close(); } catch {}
      }
    }
  };
}
