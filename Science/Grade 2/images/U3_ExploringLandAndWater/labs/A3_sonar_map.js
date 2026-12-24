export const css = ".lab{--card:#ffffff;--bg:#f4f8f8;--border:#d7e6e8;--radius:14px;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--bg);color:var(--ink);border:1px solid var(--border);border-radius:var(--radius);font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;line-height:1.5;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1 1 auto;min-width:0}.lab .ck-ui-tab{min-height:44px;flex:1 1 auto;min-width:0}.lab .ck-ui-icon{min-width:44px;min-height:44px;flex:0 0 auto}.lab-stage{position:relative;width:100%;margin-bottom:10px;border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;background:#0d3048}.lab-canvas{display:block;width:100%;touch-action:none;cursor:pointer}.lab-bottom{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:10px;align-items:stretch}.lab.is-narrow .lab-bottom{grid-template-columns:minmax(0,1fr)}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;gap:8px;min-width:0}.lab-badge{display:inline-block;align-self:flex-start;padding:2px 10px;border-radius:999px;background:var(--primary-soft);color:var(--primary);font-size:14px;font-weight:700}.lab-question{margin:0;font-size:17px;font-weight:700;color:var(--ink)}.lab-text{margin:0;font-size:16px;color:var(--ink)}.lab-quote{margin:2px 0 0;padding:8px 10px;border-left:4px solid var(--primary);background:var(--primary-soft);border-radius:0 8px 8px 0;font-size:15px;color:var(--primary)}.lab-guess-note{margin:0;font-size:14px;color:var(--muted)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.lab .ck-ui-choice{flex:1 1 120px;min-height:48px}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-op,.lab .ck-ui-sec{width:100%;min-height:44px}.lab .ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;margin-top:auto;padding-top:4px}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-height:44px}.lab-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}";
export const html = "<div class=\"lab\" data-lab-root tabindex=\"-1\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 聲納怎麼量</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 開船畫地圖</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 看看真海床</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"靜音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" aria-label=\"用聲納測量海床深度的互動畫面\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg\" data-role=\"msg\" aria-live=\"polite\"><span class=\"lab-badge\" data-role=\"badge\">先猜一猜</span><p class=\"lab-question\" data-role=\"title\"></p><p class=\"lab-text\" data-role=\"sub\" hidden></p><p class=\"lab-quote\" data-role=\"quote\" hidden></p><p class=\"lab-guess-note\" data-role=\"guessNote\" hidden></p><div class=\"lab-choices\" data-role=\"choices\"><button type=\"button\" class=\"ck-ui-choice\" data-role=\"choiceA\"></button><button type=\"button\" class=\"ck-ui-choice\" data-role=\"choiceB\"></button></div></div><div class=\"lab-ctrl\" data-role=\"ctrl\"><div class=\"lab-ops\" data-role=\"ops\" hidden><button type=\"button\" class=\"ck-ui-op\" data-role=\"opPrimary\"></button><button type=\"button\" class=\"ck-ui-op\" data-role=\"opMove\" hidden></button><button type=\"button\" class=\"ck-ui-op\" data-role=\"opDemo\">示範</button></div><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\" hidden>再試一次</button><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div></div>";
const LAB_ID = 'A3_sonar_map';
const FONT_FAMILY = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
const SHIP_MIN_X = 0.06;
const SHIP_MAX_X = 0.95;
const SHALLOW_X = 0.12;
const CANYON_X = 0.315;
// Round-trip duration strictly proportional to depth:
// shallow shelf (0.32) -> 1.00 s, deepest canyon (0.96) -> 3.00 s
const WAIT_SCALE_SEC = 3.125;
const DRAG_PING_STEP = 0.055;
const SAIL_STEP = 0.075;

// Seafloor profile (x in 0..1, depth in 0..1; larger = deeper)
// Left to right: shallow flat shelf -> deep canyon -> mid-ocean ridge with rift -> volcano -> flat abyssal plain
const PROFILE = [
  [0.00, 0.24],
  [0.04, 0.32],
  [0.19, 0.32],
  [0.23, 0.42],
  [0.27, 0.72],
  [0.295, 0.91],
  [0.315, 0.96],
  [0.335, 0.91],
  [0.36, 0.72],
  [0.40, 0.52],
  [0.44, 0.58],
  [0.47, 0.43],
  [0.495, 0.34],
  [0.522, 0.45],
  [0.545, 0.62],
  [0.568, 0.45],
  [0.595, 0.33],
  [0.625, 0.46],
  [0.66, 0.68],
  [0.695, 0.73],
  [0.725, 0.57],
  [0.742, 0.39],
  [0.755, 0.44],
  [0.768, 0.39],
  [0.785, 0.57],
  [0.82, 0.75],
  [0.85, 0.78],
  [1.00, 0.78]
];

const STEPS = {
  1: {
    question: '聲音從船往下傳，碰到海底再彈回來。海越深，聲音回來得越快還是越慢？',
    choices: [
      { value: 'slower', label: '🐢 越慢' },
      { value: 'faster', label: '🐇 越快' }
    ],
    correct: 'slower',
    rightLine: '猜對了！深的地方，聲音回來得比較慢。',
    wrongLine: '再看一次！深的地方，聲音回來得比較慢。',
    finding: '等越久，代表海越深。',
    quote: '課本說：聲納能測出船底下的海水深度。'
  },
  2: {
    question: '一路量下去，你覺得海床是什麼樣子？',
    choices: [
      { value: 'flat', label: '➖ 平平的' },
      { value: 'bumpy', label: '⛰️ 有高有低' }
    ],
    correct: 'bumpy',
    rightLine: '猜對了！海床有高有低。',
    wrongLine: '不一樣呢！海床有高有低。',
    finding: '點越多，海床的樣子越清楚。',
    quote: '課本說：瑪麗·薩普整合了許許多多的深度測量數據。'
  },
  3: {
    question: '你的地圖上，那個最深的地方是什麼？',
    choices: [
      { value: 'canyon', label: '🏞️ 峽谷' },
      { value: 'mountain', label: '⛰️ 山脈' }
    ],
    correct: 'canyon',
    rightLine: '猜對了！最深的地方是峽谷。',
    wrongLine: '不一樣呢！最深的地方是峽谷。',
    finding: '海床上有山脈和峽谷，就像陸地一樣。',
    quote: '課本說：她證明了那裡覆蓋著山脈與峽谷。'
  }
};

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function seafloorDepth(x) {
  const cx = clamp(x, 0, 1);
  for (let i = 0; i < PROFILE.length - 1; i++) {
    const a = PROFILE[i];
    const b = PROFILE[i + 1];
    if (cx >= a[0] && cx <= b[0]) {
      const t = (cx - a[0]) / (b[0] - a[0] || 1);
      const s = (1 - Math.cos(t * Math.PI)) * 0.5;
      return a[1] + (b[1] - a[1]) * s;
    }
  }
  return PROFILE[PROFILE.length - 1][1];
}

function pingDuration(depth) {
  return depth * WAIT_SCALE_SEC;
}

// Fallback demo points shown in Step 3 if the student has not mapped in Step 2 yet
const DEMO_MAP_PINGS = [
  0.08, 0.15, 0.21, 0.265, 0.315, 0.365, 0.43, 0.495,
  0.545, 0.595, 0.66, 0.715, 0.755, 0.81, 0.87, 0.94
].map((x) => ({ x, depth: seafloorDepth(x) }));

export function mount(root, ctx = {}) {
  const lab = root.classList && root.classList.contains('lab') ? root : root.querySelector('.lab');
  const q = (sel) => lab.querySelector(sel);

  const stage = q('[data-role="stage"]');
  const canvas = q('[data-role="canvas"]');
  const g = canvas.getContext('2d');
  const tabs = Array.from(lab.querySelectorAll('.ck-ui-tab'));
  const muteBtn = q('[data-role="mute"]');
  const badgeEl = q('[data-role="badge"]');
  const titleEl = q('[data-role="title"]');
  const subEl = q('[data-role="sub"]');
  const quoteEl = q('[data-role="quote"]');
  const guessNoteEl = q('[data-role="guessNote"]');
  const choicesWrap = q('[data-role="choices"]');
  const choiceBtns = [q('[data-role="choiceA"]'), q('[data-role="choiceB"]')];
  const opsWrap = q('[data-role="ops"]');
  const opPrimary = q('[data-role="opPrimary"]');
  const opMove = q('[data-role="opMove"]');
  const opDemo = q('[data-role="opDemo"]');
  const retryBtn = q('[data-role="retry"]');
  const prevBtn = q('[data-role="prev"]');
  const nextBtn = q('[data-role="next"]');

  const reducedMotion = typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const opts = ctx && ctx.signal ? { signal: ctx.signal } : undefined;
  const on = (el, type, fn, extra) => {
    const o = extra ? Object.assign({}, opts, extra) : opts;
    el.addEventListener(type, fn, o);
  };

  // --- Audio helper (safe Web Audio fallback + ctx.audio hook) ---
  let muted = Boolean(ctx.audio && (ctx.audio.muted || (typeof ctx.audio.isMuted === 'function' && ctx.audio.isMuted())));
  let audioCtx = null;

  function ensureAudioCtx() {
    if (muted) return null;
    if (ctx.audio && ctx.audio.context) return ctx.audio.context;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) {
      try { audioCtx = new AC(); } catch (_) { return null; }
    }
    if (audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (_) {}
    }
    return audioCtx;
  }

  function tone(freqStart, freqEnd, dur, type = 'sine', vol = 0.08, delay = 0) {
    if (muted) return;
    const ac = ensureAudioCtx();
    if (!ac) return;
    try {
      const t0 = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, t0);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
      }
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (_) {}
  }

  function playSfx(kind) {
    if (muted) return;
    const ca = ctx.audio;
    if (kind === 'click') {
      if (ca && typeof ca.click === 'function') { try { ca.click(); return; } catch (_) {} }
      tone(520, 380, 0.045, 'triangle', 0.06);
    } else if (kind === 'pop') {
      if (ca && typeof ca.pop === 'function') { try { ca.pop(); return; } catch (_) {} }
      tone(320, 620, 0.08, 'sine', 0.07);
    } else if (kind === 'ping') {
      tone(980, 740, 0.22, 'sine', 0.065);
    } else if (kind === 'echo') {
      tone(560, 820, 0.14, 'sine', 0.05);
    } else if (kind === 'chime') {
      if (ca && typeof ca.chime === 'function') { try { ca.chime(); return; } catch (_) {} }
      tone(523, 523, 0.18, 'sine', 0.07, 0);
      tone(659, 659, 0.18, 'sine', 0.07, 0.1);
      tone(784, 784, 0.30, 'sine', 0.08, 0.2);
    }
  }

  function updateMuteUI() {
    muteBtn.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    muteBtn.setAttribute('aria-label', muted ? '開啟聲音' : '靜音');
  }

  // --- State ---
  let step = 1;
  let phase = 'guess'; // 'guess' | 'act' | 'result'
  let guess = null;
  let shipX = SHALLOW_X;
  let shipTargetX = null;
  let shipFacing = 1;
  let shipWake = 0;
  let pings = []; // Array of { x, depth } kept sorted by x
  const pingMeta = new WeakMap(); // entry -> { start, dur, hit, done, hitTime, posterProg? }
  let hasStep2Pings = false;
  let revealed = false;
  let lightProgress = 0;
  let lightSweeping = false;

  // Step 1 comparison tracker
  let step1ShallowDur = 0;
  let step1DeepDur = 0;
  let activePulse = null; // Most recent pulse for hourglass UI

  // Demo & animation clock
  let simTime = 0;
  let lastTickRaw = null;
  let demo = null; // { kind, stage, timer, nextX }
  let pencilBounce = 0;
  let blinkTimer = 2.6;
  let blinking = false;
  let sparkles = [];
  let flashTime = 0;
  let lastAutoPingX = null;
  let dragging = false;

  // Ambient particles
  const clouds = [
    { x: 0.14, y: 0.28, s: 1.0, spd: 0.008 },
    { x: 0.56, y: 0.22, s: 0.85, spd: 0.006 },
    { x: 0.84, y: 0.34, s: 1.1, spd: 0.007 }
  ];
  const specks = Array.from({ length: 24 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 41) % 100) / 100,
    r: 1.2 + (i % 3) * 0.6,
    spd: 0.012 + (i % 4) * 0.005
  }));
  const bubbles = Array.from({ length: 7 }, (_, i) => ({
    dx: (i - 3) * 0.004,
    phase: i * 0.16,
    r: 1.8 + (i % 3) * 0.9
  }));

  // Canvas dimensions (logical CSS px)
  let W = 640;
  let H = 400;
  let dpr = 1;
  let layout = computeLayout(W, H);

  function computeLayout(w, h) {
    const narrow = w < 460;
    const skyH = Math.round(h * 0.215);
    const oceanBottom = Math.round(h * 0.675);
    const oceanH = oceanBottom - skyH;
    const paperY = Math.round(oceanBottom + 6);
    const paperH = Math.max(66, h - paperY - 6);
    const plotX0 = narrow ? 58 : w < 600 ? 78 : 98;
    const plotX1 = w - 10;
    return {
      narrow,
      skyH,
      waterY: skyH,
      oceanBottom,
      oceanH,
      paperY,
      paperH,
      plotX0,
      plotX1,
      plotW: plotX1 - plotX0
    };
  }

  function resizeCanvas() {
    const rect = stage.getBoundingClientRect();
    const cw = Math.max(280, Math.round(rect.width || lab.clientWidth - 24 || 320));
    lab.classList.toggle('is-narrow', cw < 560);
    const aspect = cw < 560 ? 1.1 : 1.6;
    const ch = clamp(Math.round(cw / aspect), 240, 480);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = cw;
    H = ch;
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    canvas.style.width = cw + 'px';
    canvas.style.height = ch + 'px';
    layout = computeLayout(cw, ch);
    render();
  }

  const ro = new ResizeObserver(() => resizeCanvas());
  ro.observe(stage);

  function xToPx(nx) {
    return layout.plotX0 + clamp(nx, 0, 1) * layout.plotW;
  }
  function pxToX(px) {
    return clamp((px - layout.plotX0) / (layout.plotW || 1), SHIP_MIN_X, SHIP_MAX_X);
  }
  function depthToOceanY(d) {
    return layout.waterY + clamp(d, 0, 1) * layout.oceanH;
  }
  function depthToPaperY(d) {
    const topPad = 23;
    const botPad = 10;
    const usable = Math.max(30, layout.paperH - topPad - botPad);
    return layout.paperY + topPad + clamp(d, 0, 1) * usable;
  }

  function spawnSparkles(cx, cy, count = 12) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 28 + Math.random() * 52;
      sparkles.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 16,
        life: 0.75 + Math.random() * 0.35,
        age: 0,
        size: 3 + Math.random() * 3.5,
        color: i % 2 === 0 ? '#ffd766' : '#fff7d6'
      });
    }
  }

  function getStep3MapPings() {
    const userHit = pings.filter((p) => pingMeta.get(p)?.hit);
    if (hasStep2Pings && pings.length >= 2) {
      return { list: userHit, isDemo: false };
    }
    if (userHit.length >= 4) {
      return { list: userHit, isDemo: false };
    }
    if (userHit.length === 0) {
      return { list: DEMO_MAP_PINGS, isDemo: true };
    }
    const filteredDemo = DEMO_MAP_PINGS.filter(
      (d) => !userHit.some((u) => Math.abs(u.x - d.x) < 0.025)
    );
    return {
      list: filteredDemo.concat(userHit).sort((a, b) => a.x - b.x),
      isDemo: true
    };
  }

  function insertPing(nx, immediate = false) {
    const x = clamp(nx, SHIP_MIN_X, SHIP_MAX_X);
    const depth = seafloorDepth(x);
    const dur = pingDuration(depth);
    const entry = { x, depth };
    pingMeta.set(entry, {
      start: immediate ? simTime - dur : simTime,
      dur,
      hit: immediate,
      done: immediate,
      hitTime: immediate ? simTime - dur * 0.5 : 0
    });
    pings.push(entry);
    pings.sort((a, b) => a.x - b.x);
    activePulse = entry;
    if (step === 2) {
      hasStep2Pings = true;
    }

    if (depth < 0.45 && dur > 0) {
      step1ShallowDur = dur;
    } else if (depth > 0.72 && dur > 0) {
      step1DeepDur = dur;
    }

    if (immediate) {
      pencilBounce = 1;
    } else {
      playSfx('ping');
    }
    return entry;
  }

  function checkStepCompletion() {
    if (phase !== 'act') return;
    if (step === 1) {
      const hasShallow = step1ShallowDur > 0 && pings.some((p) => p.depth < 0.45 && pingMeta.get(p)?.done);
      const hasDeep = step1DeepDur > 0 && pings.some((p) => p.depth > 0.72 && pingMeta.get(p)?.done);
      if (hasShallow && hasDeep) {
        finishStep();
      }
    } else if (step === 2) {
      const visible = pings.filter((p) => pingMeta.get(p)?.hit);
      if (visible.length >= 8) {
        const span = visible[visible.length - 1].x - visible[0].x;
        if (span >= 0.52) {
          finishStep();
        }
      }
    }
  }

  function finishStep() {
    if (phase === 'result') return;
    phase = 'result';
    playSfx('chime');
    flashTime = reducedMotion ? 0 : 0.45;
    spawnSparkles(xToPx(shipX), layout.waterY - 12, 14);
    if (!layout.narrow) {
      spawnSparkles(layout.plotX0 * 0.5, layout.paperY + layout.paperH * 0.35, 8);
    }
    updateUI();
  }

  function emitPing(targetX = shipX, immediate = false) {
    if (phase === 'guess') return null;
    const p = insertPing(targetX, immediate);
    if (immediate) {
      checkStepCompletion();
    }
    updateUI();
    return p;
  }

  function step1BothCheck() {
    const hasShallow = pings.some((p) => p.depth < 0.45);
    const hasDeep = pings.some((p) => p.depth > 0.72);
    return { hasShallow, hasDeep };
  }

  function startDemo(instant = false) {
    if (phase === 'guess') {
      guess = STEPS[step].correct;
      phase = 'act';
    }
    demo = null;
    shipTargetX = null;

    if (step === 1) {
      if (instant) {
        pings = [];
        hasStep2Pings = false;
        step1ShallowDur = 0;
        step1DeepDur = 0;
        insertPing(SHALLOW_X, true);
        shipX = CANYON_X;
        insertPing(CANYON_X, true);
        const live = insertPing(CANYON_X, false);
        const m = pingMeta.get(live);
        m.start = simTime - m.dur * 0.28;
        phase = 'result';
        updateUI();
        render();
        return;
      }
      pings = [];
      hasStep2Pings = false;
      step1ShallowDur = 0;
      step1DeepDur = 0;
      phase = 'act';
      shipX = SHALLOW_X;
      shipFacing = 1;
      insertPing(SHALLOW_X, false);
      demo = { kind: 'step1', stage: 'waitShallow', timer: 0 };
      updateUI();
      return;
    }

    if (step === 2) {
      if (instant) {
        pings = [];
        for (let i = 0; i <= 13; i++) {
          const tx = 0.08 + (i / 13) * 0.86;
          insertPing(tx, true);
        }
        shipX = 0.94;
        phase = 'result';
        updateUI();
        render();
        return;
      }
      pings = [];
      phase = 'act';
      shipX = 0.08;
      shipFacing = 1;
      insertPing(0.08, false);
      demo = { kind: 'step2', nextX: 0.146, timer: 0 };
      updateUI();
      return;
    }

    if (step === 3) {
      if (instant) {
        revealed = true;
        lightProgress = 1;
        lightSweeping = false;
        phase = 'result';
        updateUI();
        render();
        return;
      }
      revealed = true;
      lightProgress = 0;
      lightSweeping = true;
      playSfx('pop');
      demo = { kind: 'step3', timer: 0 };
      updateUI();
    }
  }

  function triggerReveal(toggle = false) {
    if (phase === 'guess') return;
    if (toggle && revealed) {
      revealed = false;
      lightSweeping = false;
      lightProgress = 0;
      playSfx('click');
    } else {
      revealed = true;
      lightSweeping = true;
      lightProgress = 0;
      playSfx('pop');
    }
    updateUI();
  }

  function setStep(n, preservePings = true) {
    const nextStep = clamp(Math.round(Number(n) || 1), 1, 3);
    demo = null;
    shipTargetX = null;
    dragging = false;
    lastAutoPingX = null;
    step = nextStep;
    phase = 'guess';
    guess = null;
    activePulse = null;
    if (!preservePings) {
      pings = [];
      hasStep2Pings = false;
      step1ShallowDur = 0;
      step1DeepDur = 0;
    }
    if (step === 1) {
      shipX = SHALLOW_X;
      revealed = false;
      lightProgress = 0;
      lightSweeping = false;
    } else if (step === 2) {
      if (shipX > 0.85 || shipX < 0.07) shipX = 0.09;
      revealed = false;
      lightProgress = 0;
      lightSweeping = false;
    } else if (step === 3) {
      revealed = false;
      lightProgress = 0;
      lightSweeping = false;
    }
    updateUI();
    render();
  }

  function retryCurrentStep() {
    playSfx('click');
    demo = null;
    shipTargetX = null;
    dragging = false;
    lastAutoPingX = null;
    activePulse = null;
    phase = 'guess';
    guess = null;
    if (step === 1) {
      pings = [];
      hasStep2Pings = false;
      step1ShallowDur = 0;
      step1DeepDur = 0;
      shipX = SHALLOW_X;
      revealed = false;
      lightProgress = 0;
      lightSweeping = false;
    } else if (step === 2) {
      pings = [];
      hasStep2Pings = false;
      step1ShallowDur = 0;
      step1DeepDur = 0;
      shipX = 0.09;
      revealed = false;
      lightProgress = 0;
      lightSweeping = false;
    } else {
      revealed = false;
      lightProgress = 0;
      lightSweeping = false;
    }
    updateUI();
    render();
  }

  function reset() {
    setStep(1, false);
  }

  // --- UI Synchronization ---
  function updateUI() {
    const info = STEPS[step];
    tabs.forEach((btn) => {
      const s = Number(btn.dataset.step);
      const active = s === step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;

    if (phase === 'guess') {
      badgeEl.textContent = '先猜一猜';
      titleEl.textContent = info.question;
      subEl.hidden = true;
      quoteEl.hidden = true;
      guessNoteEl.hidden = true;
      choicesWrap.hidden = false;
      info.choices.forEach((c, idx) => {
        const b = choiceBtns[idx];
        b.textContent = c.label;
        b.dataset.value = c.value;
        b.classList.toggle('is-selected', guess === c.value);
        b.setAttribute('aria-pressed', guess === c.value ? 'true' : 'false');
      });
      opsWrap.hidden = true;
      retryBtn.hidden = true;
      return;
    }

    const picked = info.choices.find((c) => c.value === guess);
    guessNoteEl.hidden = !picked;
    if (picked) {
      guessNoteEl.textContent = '你猜：' + picked.label;
    }
    choicesWrap.hidden = true;
    opsWrap.hidden = false;
    retryBtn.hidden = false;

    if (phase === 'act') {
      badgeEl.textContent = '動手做';
      subEl.hidden = true;
      quoteEl.hidden = true;
      if (step === 1) {
        const status = step1BothCheck();
        if (!status.hasShallow && !status.hasDeep) {
          titleEl.textContent = '先按「發出聲音 🔊」，再換去深的地方！';
        } else if (status.hasShallow && !status.hasDeep) {
          titleEl.textContent = '再開去深的地方，按「發出聲音 🔊」！';
        } else if (!status.hasShallow && status.hasDeep) {
          titleEl.textContent = '再開去淺的地方，按「發出聲音 🔊」！';
        } else {
          titleEl.textContent = '聲音正在彈回來，看看沙漏！';
        }
      } else if (step === 2) {
        titleEl.textContent = '拖著船往前開，或按「往前開 ⛵」邊走邊量！';
      } else {
        titleEl.textContent = '按「打開燈 💡」，看看真正的海床！';
      }
    } else {
      badgeEl.textContent = '看結果';
      const right = guess === info.correct;
      titleEl.textContent = right ? info.rightLine : info.wrongLine;
      subEl.hidden = false;
      subEl.textContent = info.finding;
      quoteEl.hidden = false;
      quoteEl.textContent = info.quote;
    }

    opPrimary.classList.remove('is-on');
    if (step === 1) {
      opPrimary.textContent = '發出聲音 🔊';
      const nearShallow = Math.abs(shipX - SHALLOW_X) < 0.08;
      opMove.hidden = false;
      opMove.textContent = nearShallow ? '開去深處 ⛵' : '開去淺處 ⛵';
    } else if (step === 2) {
      opPrimary.textContent = '往前開 ⛵';
      opMove.hidden = false;
      opMove.textContent = '發出聲音 🔊';
    } else {
      opPrimary.textContent = revealed ? '關燈 🌙' : '打開燈 💡';
      opPrimary.classList.toggle('is-on', revealed);
      opMove.hidden = true;
    }
    opDemo.textContent = '示範';
  }

  // --- Event Listeners ---
  tabs.forEach((btn) => {
    on(btn, 'click', () => {
      playSfx('click');
      setStep(Number(btn.dataset.step), true);
    });
  });

  on(muteBtn, 'click', () => {
    muted = !muted;
    if (ctx.audio) {
      if (typeof ctx.audio.setMuted === 'function') {
        try { ctx.audio.setMuted(muted); } catch (_) {}
      } else if (typeof ctx.audio.toggle === 'function') {
        try { ctx.audio.toggle(); } catch (_) {}
      }
    }
    updateMuteUI();
    if (!muted) playSfx('click');
  });

  choiceBtns.forEach((btn) => {
    on(btn, 'click', () => {
      playSfx('pop');
      guess = btn.dataset.value;
      phase = 'act';
      updateUI();
      render();
    });
  });

  on(opPrimary, 'click', () => {
    if (phase === 'guess') return;
    if (step === 1) {
      emitPing(shipX, false);
    } else if (step === 2) {
      if (shipX >= SHIP_MAX_X - 0.02) {
        shipX = 0.08;
        shipFacing = 1;
      } else {
        shipX = clamp(shipX + SAIL_STEP, SHIP_MIN_X, SHIP_MAX_X);
        shipFacing = 1;
      }
      shipWake = 1;
      emitPing(shipX, false);
    } else {
      triggerReveal(true);
    }
  });

  on(opMove, 'click', () => {
    if (phase === 'guess') return;
    playSfx('click');
    if (step === 1) {
      const nearShallow = Math.abs(shipX - SHALLOW_X) < 0.08;
      shipTargetX = nearShallow ? CANYON_X : SHALLOW_X;
      shipFacing = shipTargetX >= shipX ? 1 : -1;
      shipWake = 1;
    } else if (step === 2) {
      emitPing(shipX, false);
    }
  });

  on(opDemo, 'click', () => {
    if (phase === 'guess') return;
    playSfx('click');
    startDemo(false);
  });

  on(retryBtn, 'click', retryCurrentStep);

  on(prevBtn, 'click', () => {
    if (step > 1) {
      playSfx('click');
      setStep(step - 1, true);
    }
  });

  on(nextBtn, 'click', () => {
    if (step < 3) {
      playSfx('click');
      setStep(step + 1, true);
    }
  });

  // Canvas pointer interactions
  function canvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  on(canvas, 'pointerdown', (e) => {
    if (phase === 'guess') return;
    const pt = canvasPos(e);
    if (pt.y > layout.oceanBottom + 12) return;

    if (step === 3 && !revealed && pt.y > layout.waterY + 4) {
      triggerReveal(false);
      return;
    }

    if (step === 1 && pt.y >= layout.waterY - 26 && pt.y <= layout.waterY + 34) {
      const sx = xToPx(SHALLOW_X);
      const cx = xToPx(CANYON_X);
      if (Math.abs(pt.x - sx) < 26) {
        shipTargetX = SHALLOW_X;
        shipFacing = shipTargetX >= shipX ? 1 : -1;
        shipWake = 1;
        playSfx('click');
        return;
      }
      if (Math.abs(pt.x - cx) < 26) {
        shipTargetX = CANYON_X;
        shipFacing = shipTargetX >= shipX ? 1 : -1;
        shipWake = 1;
        playSfx('click');
        return;
      }
    }

    demo = null;
    shipTargetX = null;
    dragging = true;
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    const nx = pxToX(pt.x);
    if (Math.abs(nx - shipX) > 0.004) shipFacing = nx >= shipX ? 1 : -1;
    shipX = nx;
    shipWake = 0.8;
    lastAutoPingX = shipX;
    if (step === 2) {
      emitPing(shipX, false);
    }
    updateUI();
  });

  on(canvas, 'pointermove', (e) => {
    if (!dragging || phase === 'guess') return;
    const pt = canvasPos(e);
    const nx = pxToX(pt.x);
    if (Math.abs(nx - shipX) > 0.003) {
      shipFacing = nx >= shipX ? 1 : -1;
      shipWake = 0.9;
    }
    shipX = nx;
    if (step === 2 && (lastAutoPingX === null || Math.abs(shipX - lastAutoPingX) >= DRAG_PING_STEP)) {
      lastAutoPingX = shipX;
      emitPing(shipX, false);
    }
  });

  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
  };
  on(canvas, 'pointerup', endDrag);
  on(canvas, 'pointercancel', endDrag);

  // Keyboard shortcuts: Space = demo, Arrows = move ship, Enter = ping
  on(window, 'keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (phase === 'guess') return;

    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      demo = null;
      shipTargetX = null;
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      shipFacing = dir;
      shipX = clamp(shipX + dir * 0.04, SHIP_MIN_X, SHIP_MAX_X);
      shipWake = 0.9;
      updateUI();
      return;
    }
    if (tag === 'BUTTON') return;
    if (e.key === ' ' || e.code === 'Space') {
      e.preventDefault();
      playSfx('click');
      startDemo(false);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (step === 3 && !revealed) {
        triggerReveal(false);
      } else {
        emitPing(shipX, false);
      }
    }
  });

  // --- Drawing Helpers ---
  function roundRectPath(c, x, y, w, h, r) {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.arcTo(x + w, y, x + w, y + h, rr);
    c.arcTo(x + w, y + h, x, y + h, rr);
    c.arcTo(x, y + h, x, y, rr);
    c.arcTo(x, y, x + w, y, rr);
    c.closePath();
  }

  function traceSeafloor(c) {
    c.beginPath();
    c.moveTo(layout.plotX0, layout.oceanBottom);
    c.lineTo(layout.plotX0, depthToOceanY(seafloorDepth(0)));
    const segs = 120;
    for (let i = 1; i <= segs; i++) {
      const nx = i / segs;
      c.lineTo(xToPx(nx), depthToOceanY(seafloorDepth(nx)));
    }
    c.lineTo(layout.plotX1, layout.oceanBottom);
    c.closePath();
  }

  function drawSky(c) {
    const grad = c.createLinearGradient(0, 0, 0, layout.waterY);
    grad.addColorStop(0, '#a8e0f0');
    grad.addColorStop(0.6, '#d9f2f8');
    grad.addColorStop(1, '#f4fbfc');
    c.fillStyle = grad;
    c.fillRect(0, 0, W, layout.waterY + 4);

    const sunX = Math.max(24, layout.plotX0 * 0.42);
    const sunY = Math.max(18, layout.waterY * 0.36);
    const sunR = layout.narrow ? 12 : 16;
    const pulse = 1 + Math.sin(simTime * 1.4) * 0.06;
    const sunGlow = c.createRadialGradient(sunX, sunY, sunR * 0.3, sunX, sunY, sunR * 2.5 * pulse);
    sunGlow.addColorStop(0, 'rgba(255, 224, 130, 0.9)');
    sunGlow.addColorStop(0.4, 'rgba(255, 224, 130, 0.32)');
    sunGlow.addColorStop(1, 'rgba(255, 224, 130, 0)');
    c.fillStyle = sunGlow;
    c.beginPath();
    c.arc(sunX, sunY, sunR * 2.5 * pulse, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ffd966';
    c.beginPath();
    c.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = 'rgba(255, 255, 255, 0.88)';
    clouds.forEach((cl) => {
      const cx = cl.x * W;
      const cy = cl.y * layout.waterY;
      const s = cl.s * (layout.narrow ? 0.65 : 0.92);
      c.beginPath();
      c.arc(cx, cy, 11 * s, 0, Math.PI * 2);
      c.arc(cx - 11 * s, cy + 3 * s, 8.5 * s, 0, Math.PI * 2);
      c.arc(cx + 12 * s, cy + 2 * s, 9 * s, 0, Math.PI * 2);
      c.fill();
    });
  }

  function drawShore(c) {
    const edge = layout.plotX0 + 8;
    const sandGrad = c.createLinearGradient(0, layout.waterY - 22, 0, layout.oceanBottom);
    sandGrad.addColorStop(0, '#e3be85');
    sandGrad.addColorStop(0.2, '#b98f5c');
    sandGrad.addColorStop(0.5, '#6b533e');
    sandGrad.addColorStop(1, '#312722');
    c.fillStyle = sandGrad;
    c.beginPath();
    c.moveTo(0, layout.waterY - 12);
    c.quadraticCurveTo(edge * 0.62, layout.waterY - 8, edge - 4, layout.waterY + 2);
    c.lineTo(layout.plotX0 + 1, depthToOceanY(seafloorDepth(0)));
    c.lineTo(layout.plotX0 + 1, layout.oceanBottom);
    c.lineTo(0, layout.oceanBottom);
    c.closePath();
    c.fill();

    c.fillStyle = '#6da36c';
    c.beginPath();
    c.ellipse(edge * 0.34, layout.waterY - 11, edge * 0.32, 6, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#8b999c';
    c.beginPath();
    c.ellipse(edge * 0.72, layout.waterY - 2, 6, 3.5, 0, 0, Math.PI * 2);
    c.fill();
  }

  function drawSeafloorLayers(c) {
    c.save();
    traceSeafloor(c);
    c.clip();

    const gRock = c.createLinearGradient(0, layout.waterY + layout.oceanH * 0.25, 0, layout.oceanBottom);
    gRock.addColorStop(0, '#9e7f5a');
    gRock.addColorStop(0.35, '#735844');
    gRock.addColorStop(0.75, '#4b3b34');
    gRock.addColorStop(1, '#2f2625');
    c.fillStyle = gRock;
    c.fillRect(layout.plotX0, layout.waterY, layout.plotW, layout.oceanH);

    const bandColors = ['rgba(220, 186, 134, 0.22)', 'rgba(60, 44, 34, 0.25)', 'rgba(182, 146, 108, 0.18)'];
    for (let i = 0; i < 4; i++) {
      const oy = layout.waterY + layout.oceanH * (0.46 + i * 0.13);
      c.strokeStyle = bandColors[i % bandColors.length];
      c.lineWidth = layout.narrow ? 5 : 8;
      c.beginPath();
      for (let x = layout.plotX0; x <= layout.plotX1; x += 20) {
        const wave = Math.sin(x * 0.04 + i) * 4;
        if (x === layout.plotX0) c.moveTo(x, oy + wave);
        else c.lineTo(x, oy + wave);
      }
      c.stroke();
    }

    c.strokeStyle = '#d8bc8a';
    c.lineWidth = 3;
    c.beginPath();
    for (let i = 0; i <= 120; i++) {
      const nx = i / 120;
      const px = xToPx(nx);
      const py = depthToOceanY(seafloorDepth(nx));
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.stroke();

    const vx = xToPx(0.755);
    const vy = depthToOceanY(0.415);
    const vGlow = c.createRadialGradient(vx, vy, 1, vx, vy, layout.narrow ? 16 : 26);
    vGlow.addColorStop(0, 'rgba(255, 132, 66, 0.85)');
    vGlow.addColorStop(0.5, 'rgba(242, 92, 58, 0.35)');
    vGlow.addColorStop(1, 'rgba(242, 92, 58, 0)');
    c.fillStyle = vGlow;
    c.beginPath();
    c.arc(vx, vy, layout.narrow ? 16 : 26, 0, Math.PI * 2);
    c.fill();

    const rx = xToPx(0.545);
    const ry = depthToOceanY(0.62);
    c.strokeStyle = 'rgba(24, 18, 22, 0.65)';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(rx - 1, ry - 4);
    c.lineTo(rx + 2, ry + 12);
    c.lineTo(rx - 2, ry + 26);
    c.stroke();

    c.restore();
  }

  function drawOcean(c) {
    // Deep dark blue ocean keeping the true seafloor completely hidden until Step 3 reveal
    const grad = c.createLinearGradient(0, layout.waterY, 0, layout.oceanBottom);
    grad.addColorStop(0, '#1e6985');
    grad.addColorStop(0.32, '#11435d');
    grad.addColorStop(0.72, '#082235');
    grad.addColorStop(1, '#04121e');
    c.fillStyle = grad;
    c.fillRect(layout.plotX0, layout.waterY, layout.plotW, layout.oceanH);

    // Subtle sunlit shafts near surface
    c.save();
    for (let i = 0; i < 4; i++) {
      const rx = layout.plotX0 + layout.plotW * (0.14 + i * 0.24) + Math.sin(simTime * 0.5 + i) * 10;
      const rg = c.createLinearGradient(rx, layout.waterY, rx + 20, layout.waterY + layout.oceanH * 0.48);
      rg.addColorStop(0, 'rgba(150, 232, 248, 0.12)');
      rg.addColorStop(1, 'rgba(150, 232, 248, 0)');
      c.fillStyle = rg;
      c.beginPath();
      c.moveTo(rx - 12, layout.waterY);
      c.lineTo(rx + 14, layout.waterY);
      c.lineTo(rx + 36, layout.waterY + layout.oceanH * 0.48);
      c.lineTo(rx - 4, layout.waterY + layout.oceanH * 0.48);
      c.closePath();
      c.fill();
    }
    c.restore();

    c.fillStyle = 'rgba(180, 232, 245, 0.18)';
    specks.forEach((sp) => {
      const sx = layout.plotX0 + sp.x * layout.plotW;
      const sy = layout.waterY + ((sp.y + simTime * sp.spd * 0.35) % 1) * layout.oceanH;
      c.beginPath();
      c.arc(sx, sy, sp.r, 0, Math.PI * 2);
      c.fill();
    });

    // Only illuminate the true seafloor in Step 3 via floodlight sweep
    if (lightProgress > 0.005) {
      c.save();
      const sweepX = layout.plotX0 + layout.plotW * lightProgress;
      c.beginPath();
      c.rect(layout.plotX0, layout.waterY, sweepX - layout.plotX0, layout.oceanH);
      c.clip();

      const litWater = c.createLinearGradient(0, layout.waterY, 0, layout.oceanBottom);
      litWater.addColorStop(0, '#2a809c');
      litWater.addColorStop(0.55, '#19546e');
      litWater.addColorStop(1, '#103347');
      c.fillStyle = litWater;
      c.fillRect(layout.plotX0, layout.waterY, layout.plotW, layout.oceanH);

      drawSeafloorLayers(c);

      const vx = xToPx(0.755);
      const vy = depthToOceanY(0.40);
      c.fillStyle = 'rgba(255, 224, 178, 0.55)';
      bubbles.forEach((b) => {
        const life = (simTime * 0.36 + b.phase) % 1;
        const bx = vx + b.dx * layout.plotW + Math.sin(simTime * 2 + b.phase * 10) * 3;
        const by = vy - life * (layout.oceanH * 0.32);
        c.globalAlpha = (1 - life) * 0.7;
        c.beginPath();
        c.arc(bx, by, b.r * (0.7 + life * 0.5), 0, Math.PI * 2);
        c.fill();
      });
      c.globalAlpha = 1;
      c.restore();

      if (lightProgress < 0.995) {
        const edgeGlow = c.createLinearGradient(sweepX - 28, 0, sweepX + 10, 0);
        edgeGlow.addColorStop(0, 'rgba(255, 248, 204, 0)');
        edgeGlow.addColorStop(0.7, 'rgba(255, 248, 204, 0.45)');
        edgeGlow.addColorStop(1, 'rgba(255, 248, 204, 0)');
        c.fillStyle = edgeGlow;
        c.fillRect(sweepX - 28, layout.waterY, 38, layout.oceanH);
      }
    }

    const litPings = pings.filter((p) => pingMeta.get(p)?.hit);
    const oceanDots = step === 3 ? getStep3MapPings().list : litPings;

    // When revealed in Step 3, overlay student's (or demo) connected map line on top of true seafloor
    if (lightProgress > 0.25 && oceanDots.length >= 2) {
      c.save();
      c.globalAlpha = Math.min(1, (lightProgress - 0.25) / 0.45);
      c.strokeStyle = '#ffcfb8';
      c.lineWidth = 3;
      c.lineJoin = 'round';
      c.lineCap = 'round';
      c.beginPath();
      oceanDots.forEach((p, idx) => {
        const px = xToPx(p.x);
        const py = depthToOceanY(p.depth);
        if (idx === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      });
      c.stroke();
      c.restore();
    }

    // Small yellow glowing light dots where sonar touched the hidden seafloor (no rock patches!)
    oceanDots.forEach((p) => {
      const m = pingMeta.get(p);
      const px = xToPx(p.x);
      const py = depthToOceanY(p.depth);
      const sinceHit = m ? Math.max(0, simTime - (m.hitTime || 0)) : 2;
      const boost = sinceHit < 0.7 ? (1 - sinceHit / 0.7) : 0;
      const haloR = (layout.narrow ? 8 : 11) + boost * 7;
      const glow = c.createRadialGradient(px, py, 1, px, py, haloR);
      glow.addColorStop(0, `rgba(255, 240, 125, ${0.85 + boost * 0.15})`);
      glow.addColorStop(0.5, `rgba(255, 217, 102, ${0.34 + boost * 0.22})`);
      glow.addColorStop(1, 'rgba(255, 217, 102, 0)');
      c.fillStyle = glow;
      c.beginPath();
      c.arc(px, py, haloR, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = '#ffe066';
      c.strokeStyle = lightProgress > 0.25 ? '#1f3436' : 'rgba(255, 251, 214, 0.9)';
      c.lineWidth = lightProgress > 0.25 ? 1.4 : 1;
      c.beginPath();
      c.arc(px, py, layout.narrow ? 3.5 : 4.1, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    });

    // Active sonar pulse rings descending & returning
    pings.forEach((p) => {
      const m = pingMeta.get(p);
      if (!m || m.done) return;
      const prog = m.posterProg !== undefined ? m.posterProg : (simTime - m.start) / m.dur;
      if (prog < 0 || prog > 1) return;

      const px = xToPx(p.x);
      const startY = layout.waterY + 6;
      const botY = depthToOceanY(p.depth);
      const goingDown = prog < 0.5;
      const phaseT = goingDown ? prog * 2 : (prog - 0.5) * 2;
      const curY = goingDown
        ? startY + (botY - startY) * phaseT
        : botY - (botY - startY) * phaseT;

      c.save();
      c.strokeStyle = goingDown ? 'rgba(130, 232, 255, 0.35)' : 'rgba(255, 224, 130, 0.42)';
      c.lineWidth = 1.5;
      c.setLineDash([4, 4]);
      c.beginPath();
      c.moveTo(px, startY);
      c.lineTo(px, depthToPaperY(p.depth));
      c.stroke();
      c.restore();

      const color = goingDown ? '124, 232, 255' : '255, 222, 118';
      for (let k = 0; k < 3; k++) {
        const lagY = curY + (goingDown ? -k * 9 : k * 9);
        if (lagY < startY - 2 || lagY > botY + 2) continue;
        const distFromStart = Math.abs(lagY - (goingDown ? startY : botY));
        const r = 8 + distFromStart * 0.22;
        const alpha = Math.max(0.15, 0.92 - k * 0.28);
        c.strokeStyle = `rgba(${color}, ${alpha})`;
        c.lineWidth = k === 0 ? 3 : 2;
        c.beginPath();
        if (goingDown) {
          c.arc(px, lagY - r * 0.5, r, Math.PI * 0.22, Math.PI * 0.78);
        } else {
          c.arc(px, lagY + r * 0.5, r, Math.PI * 1.22, Math.PI * 1.78);
        }
        c.stroke();
      }
      c.fillStyle = goingDown ? '#a8f0ff' : '#ffe37a';
      c.beginPath();
      c.arc(px, curY, 4.2, 0, Math.PI * 2);
      c.fill();
    });

    if (step === 1) {
      const st = step1BothCheck();
      drawBuoy(c, SHALLOW_X, '淺', st.hasShallow);
      drawBuoy(c, CANYON_X, '深', st.hasDeep);
    }

    if (lightProgress > 0.78) {
      const alpha = Math.min(1, (lightProgress - 0.78) / 0.22);
      drawRevealLabels(c, alpha);
    }

    c.save();
    c.fillStyle = 'rgba(215, 245, 250, 0.52)';
    c.beginPath();
    c.moveTo(layout.plotX0, layout.waterY);
    for (let x = layout.plotX0; x <= layout.plotX1; x += 8) {
      const wy = layout.waterY + Math.sin(x * 0.045 + simTime * 2.2) * 2.2;
      c.lineTo(x, wy);
    }
    c.lineTo(layout.plotX1, layout.waterY + 6);
    c.lineTo(layout.plotX0, layout.waterY + 6);
    c.closePath();
    c.fill();
    c.restore();
  }

  function drawBuoy(c, nx, label, done) {
    const px = xToPx(nx);
    const by = layout.waterY + Math.sin(simTime * 2.4 + nx * 12) * 2;
    const text = done ? label + '✓' : label;
    const pulse = done ? 1 : (1 + Math.sin(simTime * 4 + nx * 8) * 0.07);
    c.save();
    c.translate(px, by + 24 * (layout.narrow ? 0.85 : 1));
    c.scale(pulse, pulse);
    c.font = `700 15px ${FONT_FAMILY}`;
    const tw = c.measureText(text).width;
    const pw = Math.max(30, tw + 12);
    const ph = 24;
    roundRectPath(c, -pw / 2, -ph / 2, pw, ph, 12);
    c.fillStyle = done ? '#1f555c' : '#fff7dc';
    c.fill();
    c.strokeStyle = done ? '#9ee5ec' : '#e89b44';
    c.lineWidth = 2;
    c.stroke();
    c.fillStyle = done ? '#ffffff' : '#6c3e08';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(text, 0, 1);
    c.restore();
  }

  function drawPill(c, text, x, y, align = 'center', bg = 'rgba(7, 29, 44, 0.84)', fg = '#ffffff', border = 'rgba(255,255,255,0.45)') {
    c.save();
    c.font = `700 15px ${FONT_FAMILY}`;
    const tw = c.measureText(text).width;
    const pw = tw + 12;
    const ph = 23;
    let rx = x - pw / 2;
    if (align === 'left') rx = x;
    else if (align === 'right') rx = x - pw;
    rx = clamp(rx, layout.plotX0 + 2, layout.plotX1 - pw - 2);
    const ry = clamp(y - ph / 2, layout.waterY + 4, layout.oceanBottom - ph - 2);

    roundRectPath(c, rx, ry, pw, ph, 8);
    c.fillStyle = bg;
    c.fill();
    if (border) {
      c.strokeStyle = border;
      c.lineWidth = 1.2;
      c.stroke();
    }
    c.fillStyle = fg;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(text, rx + pw / 2, ry + ph / 2 + 1);
    c.restore();
    return { x: rx, y: ry, w: pw, h: ph };
  }

  function drawRevealLabels(c, alpha) {
    c.save();
    c.globalAlpha = alpha;

    const flatY = depthToOceanY(0.54);
    c.save();
    c.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    c.lineWidth = 2.2;
    c.setLineDash([7, 5]);
    c.beginPath();
    c.moveTo(layout.plotX0 + 2, flatY);
    c.lineTo(layout.plotX1 - 2, flatY);
    c.stroke();
    c.restore();

    const drawTick = (x1, y1, x2, y2) => {
      c.strokeStyle = 'rgba(255, 244, 214, 0.85)';
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
    };

    const ridgeX = xToPx(0.51);
    const ridgeY = depthToOceanY(0.14);
    drawTick(xToPx(0.495), depthToOceanY(0.34), ridgeX - 8, ridgeY + 11);
    drawTick(xToPx(0.595), depthToOceanY(0.33), ridgeX + 18, ridgeY + 11);
    drawPill(c, '海底山脈', ridgeX, ridgeY, 'center', 'rgba(31, 85, 92, 0.9)', '#ffffff', '#b5ecf2');

    const volcX = xToPx(0.79);
    const volcY = depthToOceanY(0.27);
    drawTick(xToPx(0.755), depthToOceanY(0.39), volcX - 8, volcY + 11);
    drawPill(c, '海底火山', volcX, volcY, 'center', 'rgba(155, 58, 42, 0.92)', '#ffffff', '#ffcbb8');

    drawPill(
      c,
      '以前人們以為海床是平的',
      layout.plotX0 + 6,
      flatY,
      'left',
      'rgba(10, 36, 54, 0.86)',
      '#ffffff',
      'rgba(255,255,255,0.75)'
    );

    const canX = xToPx(CANYON_X);
    const canY = depthToOceanY(0.84);
    drawPill(c, '峽谷', canX, canY, 'center', 'rgba(12, 34, 52, 0.92)', '#ffe484', '#ffe484');

    const plainX = layout.plotX1 - 4;
    const plainY = depthToOceanY(0.88);
    drawTick(xToPx(0.90), depthToOceanY(0.78), xToPx(0.90), plainY - 11);
    drawPill(c, '平坦的地方', plainX, plainY, 'right', 'rgba(54, 42, 36, 0.92)', '#f7e6c4', '#dec08f');

    if (W >= 560) {
      const riftX = xToPx(0.545);
      drawTick(riftX, depthToOceanY(0.62), riftX, depthToOceanY(0.70));
      drawPill(c, '裂縫', riftX, depthToOceanY(0.75), 'center', 'rgba(30, 22, 26, 0.88)', '#ffd2b8', '#f2a28a');
    }

    c.restore();
  }

  function drawShip(c) {
    const px = xToPx(shipX);
    const bob = Math.sin(simTime * 2.5 + shipX * 10) * 2.2;
    const tilt = Math.cos(simTime * 2.5 + shipX * 10) * 0.035;
    const s = layout.narrow ? 0.72 : 1.0;

    c.save();
    c.translate(px, layout.waterY + bob);
    c.rotate(tilt);

    if (shipWake > 0.05) {
      c.strokeStyle = `rgba(255, 255, 255, ${shipWake * 0.65})`;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-shipFacing * 28 * s, 2);
      c.lineTo(-shipFacing * 48 * s, 3);
      c.stroke();
    }

    c.scale(shipFacing * s, s);

    const activeHere = pings.some((p) => {
      const m = pingMeta.get(p);
      return m && !m.done && Math.abs(p.x - shipX) < 0.05;
    });
    c.fillStyle = activeHere ? '#7ce8ff' : '#3a5961';
    c.beginPath();
    c.arc(0, 6, 5, 0, Math.PI);
    c.fill();

    c.fillStyle = '#d96b52';
    c.beginPath();
    c.moveTo(-26, -3);
    c.lineTo(28, -3);
    c.lineTo(22, 6);
    c.lineTo(-22, 6);
    c.closePath();
    c.fill();

    c.fillStyle = '#1f555c';
    c.fillRect(-26, -7, 53, 5);

    roundRectPath(c, -16, -21, 30, 14, 3);
    c.fillStyle = '#ffffff';
    c.fill();
    c.strokeStyle = '#c8d8dc';
    c.lineWidth = 1;
    c.stroke();

    c.fillStyle = '#ffd97d';
    c.fillRect(-11, -17, 6, 5);
    c.fillRect(-2, -17, 6, 5);
    c.fillRect(7, -17, 5, 5);

    c.fillStyle = '#f2a28a';
    c.fillRect(-13, -30, 7, 9);
    c.fillStyle = '#1f555c';
    c.fillRect(-13, -30, 7, 3);

    c.strokeStyle = '#1f3436';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(4, -21);
    c.lineTo(4, -38);
    c.stroke();

    const waveF = Math.sin(simTime * 5) * 1.8;
    c.fillStyle = '#f2a28a';
    c.beginPath();
    c.moveTo(4, -38);
    c.lineTo(-7, -34 + waveF);
    c.lineTo(4, -30);
    c.closePath();
    c.fill();

    c.restore();
  }

  function drawHourglassHUD(c) {
    const onRight = shipX <= 0.65;
    const boxW = layout.narrow ? 104 : 122;
    const boxH = layout.narrow ? 34 : 38;
    const bx = onRight ? (W - boxW - 8) : (layout.plotX0 + 6);
    const by = 6;

    let prog = 0;
    let isRunning = false;
    if (activePulse) {
      const m = pingMeta.get(activePulse);
      if (m) {
        if (m.posterProg !== undefined) {
          prog = m.posterProg;
          isRunning = true;
        } else {
          prog = clamp((simTime - m.start) / m.dur, 0, 1);
          isRunning = !m.done;
        }
      }
    }

    c.save();
    roundRectPath(c, bx, by, boxW, boxH, 10);
    c.fillStyle = 'rgba(255, 255, 255, 0.9)';
    c.fill();
    c.strokeStyle = isRunning ? '#e69b42' : '#c6dde0';
    c.lineWidth = 1.6;
    c.stroke();

    const hx = bx + 16;
    const hy = by + boxH / 2;
    const hh = layout.narrow ? 10 : 12;
    const hw = layout.narrow ? 7 : 8;

    c.strokeStyle = '#5a3d2b';
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(hx - hw, hy - hh);
    c.lineTo(hx + hw, hy - hh);
    c.lineTo(hx + 1.5, hy);
    c.lineTo(hx + hw, hy + hh);
    c.lineTo(hx - hw, hy + hh);
    c.lineTo(hx - 1.5, hy);
    c.closePath();
    c.fillStyle = '#fef6e4';
    c.fill();
    c.stroke();

    const topFrac = isRunning ? (1 - prog) : 0;
    const botFrac = isRunning ? prog : (activePulse ? 1 : 0);
    if (topFrac > 0.04) {
      c.fillStyle = '#e8a238';
      c.beginPath();
      c.moveTo(hx - hw * 0.72 * topFrac, hy - hh * topFrac + 1);
      c.lineTo(hx + hw * 0.72 * topFrac, hy - hh * topFrac + 1);
      c.lineTo(hx, hy - 0.5);
      c.closePath();
      c.fill();
    }
    if (botFrac > 0.04) {
      c.fillStyle = '#e8a238';
      c.beginPath();
      c.moveTo(hx - hw * 0.78, hy + hh - 1);
      c.lineTo(hx + hw * 0.78, hy + hh - 1);
      c.lineTo(hx + hw * 0.3 * (1 - botFrac), hy + hh - hh * 0.8 * botFrac);
      c.lineTo(hx - hw * 0.3 * (1 - botFrac), hy + hh - hh * 0.8 * botFrac);
      c.closePath();
      c.fill();
    }
    if (isRunning) {
      c.strokeStyle = '#e8a238';
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(hx, hy + 1);
      c.lineTo(hx, hy + hh - 2);
      c.stroke();
    }

    const tx = bx + 32;
    c.fillStyle = '#1f3436';
    c.font = `700 15px ${FONT_FAMILY}`;
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText('等待', tx, by + (layout.narrow ? 12 : 13));

    const barX = tx;
    const barY = by + (layout.narrow ? 23 : 25);
    const barW = boxW - 40;
    const barH = 6;
    roundRectPath(c, barX, barY, barW, barH, 3);
    c.fillStyle = '#e2edf0';
    c.fill();
    if (prog > 0) {
      roundRectPath(c, barX, barY, Math.max(4, barW * prog), barH, 3);
      c.fillStyle = isRunning ? '#f2a28a' : '#1f555c';
      c.fill();
    }
    c.restore();

    if (step === 1 && (step1ShallowDur > 0 || step1DeepDur > 0)) {
      const maxD = Math.max(step1ShallowDur, step1DeepDur, 3.0);
      const cw = layout.narrow ? 116 : 162;
      const ch = 56;
      const cx = W - cw - 8;
      const cy = layout.waterY + 10;
      c.save();
      roundRectPath(c, cx, cy, cw, ch, 10);
      c.fillStyle = 'rgba(255, 255, 255, 0.9)';
      c.fill();
      c.strokeStyle = '#c6dde0';
      c.lineWidth = 1.4;
      c.stroke();

      const maxBar = cw - 42;
      const drawRow = (label, dur, ry, col) => {
        c.fillStyle = '#1f3436';
        c.font = `700 15px ${FONT_FAMILY}`;
        c.textAlign = 'left';
        c.textBaseline = 'middle';
        c.fillText(label, cx + 10, ry);
        roundRectPath(c, cx + 32, ry - 5, maxBar, 10, 5);
        c.fillStyle = '#e2edf0';
        c.fill();
        if (dur > 0) {
          const fw = Math.max(8, (dur / maxD) * maxBar);
          roundRectPath(c, cx + 32, ry - 5, fw, 10, 5);
          c.fillStyle = col;
          c.fill();
        }
      };
      drawRow('淺', step1ShallowDur, cy + 18, '#5eb5bd');
      drawRow('深', step1DeepDur, cy + 39, '#e07a5f');
      c.restore();
    }
  }

  function drawBottomDesk(c) {
    const deskGrad = c.createLinearGradient(0, layout.oceanBottom, 0, H);
    deskGrad.addColorStop(0, '#c8dce0');
    deskGrad.addColorStop(0.15, '#e8eef0');
    deskGrad.addColorStop(1, '#dce7ea');
    c.fillStyle = deskGrad;
    c.fillRect(0, layout.oceanBottom, W, H - layout.oceanBottom);

    c.fillStyle = '#1f555c';
    c.fillRect(0, layout.oceanBottom, W, 3);

    drawMarie(c);

    const px = layout.plotX0;
    const py = layout.paperY;
    const pw = layout.plotW;
    const ph = layout.paperH;

    const litPings = pings.filter((p) => pingMeta.get(p)?.hit);
    const mapInfo = step === 3 ? getStep3MapPings() : { list: litPings, isDemo: false };
    const visible = mapInfo.list;
    const paperTitle = (step === 3 && mapInfo.isDemo) ? '瑪麗的地圖紙（示範）' : '瑪麗的地圖紙';

    c.save();
    c.fillStyle = 'rgba(31, 52, 54, 0.14)';
    roundRectPath(c, px + 2, py + 3, pw, ph, 6);
    c.fill();

    roundRectPath(c, px, py, pw, ph, 6);
    c.fillStyle = '#fbf4df';
    c.fill();
    c.strokeStyle = '#d8caa4';
    c.lineWidth = 1.4;
    c.stroke();

    c.clip();
    const stepG = layout.narrow ? 16 : 22;
    c.strokeStyle = '#e8dcc0';
    c.lineWidth = 1;
    c.beginPath();
    for (let x = px + stepG; x < px + pw; x += stepG) {
      c.moveTo(x, py);
      c.lineTo(x, py + ph);
    }
    for (let y = py + 22; y < py + ph; y += stepG) {
      c.moveTo(px, y);
      c.lineTo(px + pw, y);
    }
    c.stroke();

    c.fillStyle = '#6c5838';
    c.font = `700 15px ${FONT_FAMILY}`;
    c.textAlign = 'left';
    c.textBaseline = 'top';
    c.fillText(paperTitle, px + 8, py + 4);

    if (visible.length >= 2) {
      c.strokeStyle = '#1f555c';
      c.lineWidth = 2.6;
      c.lineJoin = 'round';
      c.lineCap = 'round';
      c.beginPath();
      visible.forEach((p, idx) => {
        const dx = xToPx(p.x);
        const dy = depthToPaperY(p.depth);
        if (idx === 0) c.moveTo(dx, dy);
        else c.lineTo(dx, dy);
      });
      c.stroke();
    }

    let deepest = null;
    if (step === 3 && phase === 'guess' && visible.length >= 2) {
      deepest = visible.reduce((a, b) => (b.depth > a.depth ? b : a), visible[0]);
    }

    visible.forEach((p) => {
      const dx = xToPx(p.x);
      const dy = depthToPaperY(p.depth);
      const m = pingMeta.get(p);
      const fresh = m ? Math.max(0, 1 - (simTime - (m.hitTime || 0)) / 0.5) : 0;

      if (p === deepest) {
        const r = 7 + Math.sin(simTime * 5) * 2.5;
        c.strokeStyle = 'rgba(224, 122, 95, 0.75)';
        c.lineWidth = 2;
        c.beginPath();
        c.arc(dx, dy, r, 0, Math.PI * 2);
        c.stroke();
      } else if (fresh > 0) {
        c.strokeStyle = `rgba(242, 162, 138, ${fresh})`;
        c.lineWidth = 2;
        c.beginPath();
        c.arc(dx, dy, 5 + (1 - fresh) * 7, 0, Math.PI * 2);
        c.stroke();
      }

      c.fillStyle = '#e07a5f';
      c.strokeStyle = '#ffffff';
      c.lineWidth = 1.4;
      c.beginPath();
      c.arc(dx, dy, layout.narrow ? 3.5 : 4.2, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    });

    c.restore();

    // Small ship-x alignment marker sitting above the paper rim so it never overlaps the title
    const shipPaperX = xToPx(shipX);
    c.fillStyle = '#f2a28a';
    c.beginPath();
    c.moveTo(shipPaperX - 4, py - 5);
    c.lineTo(shipPaperX + 4, py - 5);
    c.lineTo(shipPaperX, py + 1);
    c.closePath();
    c.fill();

    c.fillStyle = 'rgba(244, 224, 168, 0.78)';
    c.fillRect(px + 12, py - 4, 18, 8);
    c.fillRect(px + pw - 30, py - 4, 18, 8);
  }

  function drawMarie(c) {
    const slotW = layout.plotX0 - 4;
    const cx = slotW * 0.5 + 1;
    const maxS = layout.narrow ? 0.68 : (slotW < 88 ? 0.85 : 1.0);
    const cy = layout.paperY + layout.paperH * 0.44;

    c.save();
    c.translate(cx, cy);
    c.scale(maxS, maxS);

    const nod = phase === 'result' && !reducedMotion ? Math.sin(simTime * 5) * 1.5 : 0;
    c.translate(0, nod);

    c.fillStyle = '#1f555c';
    c.beginPath();
    c.ellipse(0, 26, 22, 18, 0, Math.PI, 0, false);
    c.lineTo(22, 34);
    c.lineTo(-22, 34);
    c.closePath();
    c.fill();

    c.fillStyle = '#e6f5f7';
    c.beginPath();
    c.moveTo(-9, 10);
    c.lineTo(0, 19);
    c.lineTo(9, 10);
    c.closePath();
    c.fill();
    c.fillStyle = '#f2a28a';
    c.beginPath();
    c.arc(0, 16, 3.2, 0, Math.PI * 2);
    c.fill();

    const curls = [
      [-18, -4, 9], [-16, -15, 9], [-7, -21, 10],
      [6, -21, 10], [16, -14, 9], [18, -3, 9],
      [-17, 5, 7], [17, 5, 7]
    ];
    c.fillStyle = '#5a3d2b';
    curls.forEach(([x, y, r]) => {
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fill();
    });

    c.fillStyle = '#f7d6bf';
    c.beginPath();
    c.arc(0, -3, 16.5, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#6b4934';
    c.beginPath();
    c.arc(-9, -15, 6.5, 0, Math.PI * 2);
    c.arc(0, -17, 6.5, 0, Math.PI * 2);
    c.arc(9, -15, 6.2, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = 'rgba(242, 146, 130, 0.55)';
    c.beginPath();
    c.ellipse(-10, 1, 3.6, 2.2, 0, 0, Math.PI * 2);
    c.ellipse(10, 1, 3.6, 2.2, 0, 0, Math.PI * 2);
    c.fill();

    if (blinking) {
      c.strokeStyle = '#2d2320';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-9, -3);
      c.lineTo(-4, -3);
      c.moveTo(4, -3);
      c.lineTo(9, -3);
      c.stroke();
    } else {
      c.fillStyle = '#2d2320';
      c.beginPath();
      c.arc(-6.5, -3.5, 2.2, 0, Math.PI * 2);
      c.arc(6.5, -3.5, 2.2, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(-5.8, -4.3, 0.8, 0, Math.PI * 2);
      c.arc(7.2, -4.3, 0.8, 0, Math.PI * 2);
      c.fill();
    }

    c.strokeStyle = '#1f3436';
    c.lineWidth = 1.6;
    c.beginPath();
    c.arc(-6.5, -3.5, 5.2, 0, Math.PI * 2);
    c.moveTo(11.7, -3.5);
    c.arc(6.5, -3.5, 5.2, 0, Math.PI * 2);
    c.moveTo(-1.3, -3.5);
    c.lineTo(1.3, -3.5);
    c.stroke();

    c.strokeStyle = '#6c3e32';
    c.lineWidth = 1.6;
    c.beginPath();
    if (phase === 'result') {
      c.arc(0, 1.5, 4.5, 0.12 * Math.PI, 0.88 * Math.PI);
    } else {
      c.arc(0, 2, 3.6, 0.18 * Math.PI, 0.82 * Math.PI);
    }
    c.stroke();

    const pb = pencilBounce * 0.25 + Math.sin(simTime * 2.2) * 0.04;
    c.save();
    c.translate(18, 12);
    c.rotate(-0.65 - pb);
    c.fillStyle = '#f2c14e';
    c.fillRect(-2, -16, 4.5, 18);
    c.fillStyle = '#f2a28a';
    c.fillRect(-2, -19, 4.5, 3);
    c.fillStyle = '#f3d4b8';
    c.beginPath();
    c.moveTo(-2, 2);
    c.lineTo(2.5, 2);
    c.lineTo(0.25, 7);
    c.closePath();
    c.fill();
    c.fillStyle = '#1f3436';
    c.beginPath();
    c.arc(0.25, 6.2, 1, 0, Math.PI * 2);
    c.fill();
    c.restore();

    c.restore();

    c.save();
    c.font = `700 15px ${FONT_FAMILY}`;
    c.fillStyle = '#1f3436';
    c.textAlign = 'center';
    c.textBaseline = 'bottom';
    const nameText = layout.narrow ? '瑪麗' : '瑪麗·薩普';
    c.fillText(nameText, cx, H - 5);
    c.restore();
  }

  function drawSparkles(c) {
    sparkles.forEach((sp) => {
      const t = sp.age / sp.life;
      if (t >= 1) return;
      const a = 1 - t;
      c.save();
      c.globalAlpha = a;
      c.fillStyle = sp.color;
      c.translate(sp.x, sp.y);
      c.rotate(sp.age * 4);
      const r = sp.size * (1 - t * 0.4);
      c.beginPath();
      for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * i) / 2;
        c.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
        c.lineTo(Math.cos(ang + Math.PI / 4) * (r * 0.35), Math.sin(ang + Math.PI / 4) * (r * 0.35));
      }
      c.closePath();
      c.fill();
      c.restore();
    });

    if (flashTime > 0 && !reducedMotion) {
      c.save();
      c.fillStyle = `rgba(255, 248, 214, ${flashTime * 0.3})`;
      c.fillRect(0, 0, W, H);
      c.restore();
    }
  }

  function render() {
    g.save();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    drawSky(g);
    drawOcean(g);
    drawShore(g);
    drawShip(g);
    drawHourglassHUD(g);
    drawBottomDesk(g);
    drawSparkles(g);
    g.restore();
  }

  // --- Animation Tick via ctx.onTick ONLY ---
  function tick(arg) {
    let dt = 1 / 60;
    if (typeof arg === 'number' && Number.isFinite(arg)) {
      if (arg > 0 && arg < 0.5) {
        dt = arg;
      } else if (arg >= 0.5 && arg < 200) {
        dt = arg / 1000;
      } else if (arg >= 200) {
        dt = lastTickRaw === null ? 1 / 60 : clamp((arg - lastTickRaw) / 1000, 0.001, 0.05);
        lastTickRaw = arg;
      }
    }
    simTime += dt;

    clouds.forEach((cl) => {
      cl.x = (cl.x + cl.spd * dt) % 1.18;
      if (cl.x > 1.12) cl.x = -0.1;
    });

    blinkTimer -= dt;
    if (blinkTimer <= 0) {
      blinking = !blinking;
      blinkTimer = blinking ? 0.14 : (2.8 + Math.random() * 1.8);
    }

    shipWake = Math.max(0, shipWake - dt * 1.1);
    pencilBounce = Math.max(0, pencilBounce - dt * 2.8);
    flashTime = Math.max(0, flashTime - dt);

    if (shipTargetX !== null) {
      const diff = shipTargetX - shipX;
      const move = Math.sign(diff) * Math.min(Math.abs(diff), dt * 0.42);
      shipX += move;
      shipWake = 0.9;
      if (Math.abs(diff) < 0.005) {
        shipX = shipTargetX;
        shipTargetX = null;
      }
    }

    if (lightSweeping) {
      lightProgress = Math.min(1, lightProgress + dt * 0.58);
      if (lightProgress >= 1) {
        lightSweeping = false;
        if (step === 3 && phase === 'act') {
          finishStep();
        }
      }
    }

    let stateChanged = false;
    pings.forEach((p) => {
      const m = pingMeta.get(p);
      if (!m || m.done || m.posterProg !== undefined) return;
      const prog = (simTime - m.start) / m.dur;
      if (!m.hit && prog >= 0.5) {
        m.hit = true;
        m.hitTime = simTime;
        pencilBounce = 1;
        playSfx('echo');
        stateChanged = true;
      }
      if (prog >= 1) {
        m.done = true;
        playSfx('pop');
        stateChanged = true;
      }
    });

    if (stateChanged) {
      checkStepCompletion();
      updateUI();
    }

    if (demo) {
      demo.timer += dt;
      if (demo.kind === 'step1') {
        if (demo.stage === 'waitShallow') {
          const first = pings[0];
          if (first && pingMeta.get(first)?.done && demo.timer > 1.35) {
            demo.stage = 'glideDeep';
            shipTargetX = CANYON_X;
            shipFacing = 1;
            demo.timer = 0;
          }
        } else if (demo.stage === 'glideDeep') {
          if (shipTargetX === null) {
            insertPing(CANYON_X, false);
            demo.stage = 'waitDeep';
            demo.timer = 0;
          }
        } else if (demo.stage === 'waitDeep') {
          const hasDeepDone = pings.some((p) => p.depth > 0.72 && pingMeta.get(p)?.done);
          if (hasDeepDone) {
            demo = null;
            finishStep();
          }
        }
      } else if (demo.kind === 'step2') {
        shipFacing = 1;
        shipX = Math.min(0.94, shipX + dt * 0.16);
        shipWake = 0.9;
        if (shipX >= demo.nextX && demo.nextX <= 0.945) {
          insertPing(shipX, false);
          demo.nextX += 0.066;
        }
        if (shipX >= 0.94) {
          if (pings.length < 13) insertPing(0.94, false);
          const allDone = pings.every((p) => pingMeta.get(p)?.done);
          if (allDone) {
            demo = null;
            finishStep();
          }
        }
      } else if (demo.kind === 'step3') {
        if (!lightSweeping && lightProgress >= 1) {
          demo = null;
        }
      }
    }

    for (let i = sparkles.length - 1; i >= 0; i--) {
      const sp = sparkles[i];
      sp.age += dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 60 * dt;
      if (sp.age >= sp.life) sparkles.splice(i, 1);
    }

    render();
  }

  let unsubTick = null;
  if (typeof ctx.onTick === 'function') {
    unsubTick = ctx.onTick(tick);
  }

  if (ctx.shot === 'poster') {
    step = 3;
    phase = 'result';
    guess = 'canyon';
    revealed = true;
    lightProgress = 1;
    lightSweeping = false;
    shipX = 0.545;
    pings = [];
    for (let i = 0; i <= 14; i++) {
      const tx = 0.08 + (i / 14) * 0.86;
      insertPing(tx, true);
    }
    const frozen = insertPing(0.545, false);
    const fm = pingMeta.get(frozen);
    fm.posterProg = 0.34;
    activePulse = frozen;
  }

  updateMuteUI();
  updateUI();
  resizeCanvas();

  function getState() {
    return {
      step,
      phase,
      guess,
      shipX,
      pings: pings.map((p) => ({ x: p.x, depth: p.depth })),
      revealed
    };
  }

  (window.__labs ||= {})[LAB_ID] = {
    setStep(n) {
      setStep(n, true);
    },
    setParam(key, value) {
      if (key === 'shipX') {
        shipX = clamp(Number(value), SHIP_MIN_X, SHIP_MAX_X);
      } else if (key === 'guess') {
        guess = value;
        if (value !== null && phase === 'guess') phase = 'act';
      } else if (key === 'phase') {
        if (value === 'guess' || value === 'act' || value === 'result') phase = value;
      } else if (key === 'revealed') {
        revealed = Boolean(value);
        lightProgress = revealed ? 1 : 0;
        lightSweeping = false;
      } else if (key === 'step') {
        setStep(Number(value), true);
        return;
      } else if (key === 'pings' && Array.isArray(value)) {
        pings = [];
        value.forEach((pt) => {
          const entry = { x: clamp(Number(pt.x), 0, 1), depth: Number(pt.depth) };
          pingMeta.set(entry, { start: simTime - 5, dur: pingDuration(entry.depth), hit: true, done: true, hitTime: simTime - 3 });
          pings.push(entry);
        });
        pings.sort((a, b) => a.x - b.x);
        hasStep2Pings = value.length >= 2;
      }
      updateUI();
      render();
    },
    run() {
      startDemo(true);
    },
    state: getState
  };

  function destroy() {
    ro.disconnect();
    if (typeof unsubTick === 'function') {
      try { unsubTick(); } catch (_) {}
    }
    if (audioCtx && typeof audioCtx.close === 'function') {
      try { audioCtx.close(); } catch (_) {}
    }
    if (window.__labs && window.__labs[LAB_ID]) {
      delete window.__labs[LAB_ID];
    }
  }

  return { reset, destroy };
}
