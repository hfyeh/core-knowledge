export const css = ".lab{--bg-card:#ffffff;--bg-soft:#f4f8f8;--border:#d7e6e8;--radius:14px;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--bg-soft);border:1px solid var(--border);border-radius:var(--radius);color:var(--ink);font-family:var(--font);line-height:1.5;overflow-x:hidden;display:flex;flex-direction:column;gap:10px}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab-topbar{display:flex;align-items:center;justify-content:space-between;gap:8px}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;flex-wrap:nowrap;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;display:flex;align-items:center;justify-content:center;white-space:nowrap}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden}.lab-canvas{display:block;width:100%;height:auto;touch-action:none;cursor:default;outline-offset:-3px}.lab-canvas.is-draggable{cursor:grab}.lab-canvas.is-dragging{cursor:grabbing}.lab-bottom{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:10px;align-items:stretch}.lab.is-narrow .lab-bottom{grid-template-columns:minmax(0,1fr)}.lab-msg,.lab-ctrl{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-ctrl{justify-content:space-between}.lab-phase-tag{display:inline-block;align-self:flex-start;padding:2px 10px;border-radius:999px;background:var(--primary-soft);color:var(--primary);font-size:14px;font-weight:700}.lab-question{margin:0;font-size:17px;font-weight:700;color:var(--ink)}.lab-prompt{margin:0;font-size:16px;color:var(--ink)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-choice{flex:1 1 130px;min-height:48px;display:flex;align-items:center;justify-content:center;text-align:center;gap:6px}.lab-result-box{display:flex;flex-direction:column;gap:6px}.lab-result-verdict{margin:0;font-size:17px;font-weight:700;color:var(--primary)}.lab-result-verdict.is-retry{color:#b5543c}.lab-result-find{margin:0;font-size:16px;color:var(--ink)}.lab-quote{margin:2px 0 0;padding:8px 10px;border-left:4px solid var(--accent);background:var(--bg-soft);border-radius:0 8px 8px 0;font-size:15px;color:var(--muted)}.lab-ctrl-top{display:flex;flex-direction:column;gap:8px}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op{flex:1 1 100px;min-height:44px;display:flex;align-items:center;justify-content:center;gap:4px}.lab-sec-row{display:flex}.lab .ck-ui-sec{width:100%;min-height:44px;display:flex;align-items:center;justify-content:center}.lab-ctrl-wait{margin:0;font-size:15px;color:var(--muted)}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-height:44px;display:flex;align-items:center;justify-content:center;white-space:nowrap}.lab-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%)}";
export const html = "<div class=\"lab\" data-lab-id=\"A1_states_containers\"><div class=\"lab-topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" aria-selected=\"true\" data-step=\"1\">① 固體</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step=\"2\">② 液體</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step=\"3\">③ 氣體</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"聲音開關\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" tabindex=\"0\" aria-label=\"實驗桌面場景，包含圓碗、高瓶子與方盒子\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg\" data-role=\"msg\" aria-live=\"polite\"><span class=\"lab-phase-tag\" data-role=\"phase-tag\">先猜一猜</span><p class=\"lab-question\" data-role=\"question\"></p><div class=\"lab-choices\" data-role=\"choices\"></div><p class=\"lab-prompt\" data-role=\"prompt\" hidden></p><div class=\"lab-result-box\" data-role=\"result\" hidden><p class=\"lab-result-verdict\" data-role=\"verdict\"></p><p class=\"lab-result-find\" data-role=\"finding\"></p><p class=\"lab-quote\" data-role=\"quote\"></p></div></div><div class=\"lab-ctrl\" data-role=\"ctrl\"><div class=\"lab-ctrl-top\"><p class=\"lab-ctrl-wait\" data-role=\"wait-note\">先選一個猜測喔！</p><div class=\"lab-ops\" data-role=\"ops\" hidden><button type=\"button\" class=\"ck-ui-op\" data-role=\"spray\" hidden>噴氣體</button><button type=\"button\" class=\"ck-ui-op\" data-role=\"lid\" hidden>蓋上蓋子</button><button type=\"button\" class=\"ck-ui-op\" data-role=\"demo\">示範</button></div><div class=\"lab-sec-row\" data-role=\"sec-row\" hidden><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\">再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div><span class=\"lab-sr\" data-role=\"live\" aria-live=\"assertive\"></span></div>";
const STEP_CONTENT = {
  1: {
    label: '固體',
    question: '把積木放進圓碗，形狀會變嗎？',
    answer: 'same',
    choices: [
      { id: 'same', text: '🧱 不會變' },
      { id: 'bowl', text: '🥣 變成碗的形狀' }
    ],
    actPrompt: '把紅色積木拖進容器裡，或按「示範」。',
    resultRight: '猜對了！積木在哪個容器都一樣。',
    resultWrong: '不一樣喔！積木在哪個容器都一樣。',
    finding: '固體有固定的形狀。',
    quote: '課本說：固體是具有固定形狀的物質。'
  },
  2: {
    label: '液體',
    question: '把一杯果汁倒進高瓶子，會怎樣？',
    answer: 'bottle',
    choices: [
      { id: 'bottle', text: '🍹 變成瓶子的形狀' },
      { id: 'cup', text: '🧊 保持杯子的形狀' }
    ],
    actPrompt: '把果汁杯拖到容器上方倒進去，或按「示範」。',
    resultRight: '猜對了！果汁流下去，變成容器的形狀。',
    resultWrong: '不一樣喔！果汁流下去，變成容器的形狀。',
    finding: '液體會流動，沒有固定形狀。',
    quote: '課本說：它會順著所盛裝容器的內部形狀填滿。'
  },
  3: {
    label: '氣體',
    question: '把一團彩色的氣體放進方盒子，會怎樣？',
    answer: 'fill',
    choices: [
      { id: 'fill', text: '💨 散開填滿整個盒子' },
      { id: 'bottom', text: '⚪ 只待在盒子底部' }
    ],
    actPromptEmpty: '按住噴瓶或「噴氣體」，把氣體噴進方盒子。',
    actPromptClose: '氣體散開了！快按「蓋上蓋子」。',
    actPromptLidClosed: '先按「打開蓋子」，再噴氣體喔。',
    resultRight: '猜對了！氣體散開，填滿了整個盒子。',
    resultWrong: '不一樣喔！氣體散開，填滿了整個盒子。',
    finding: '沒有蓋好，氣體就會跑出去。',
    quote: '課本說：氣體會向四面八方擴散，可以填滿整個容器。'
  }
};

const CONTAINERS = ['bowl', 'bottle', 'box'];
const CONTAINER_NAMES = { bowl: '圓碗', bottle: '高瓶子', box: '方盒子' };
const MAX_GAS_DOTS = 72;

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutCubic(t) {
  const k = 1 - clamp(t, 0, 1);
  return 1 - k * k * k;
}

function easeInOutQuad(t) {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const stageEl = root.querySelector('[data-role="stage"]');
  const canvas = root.querySelector('[data-role="canvas"]');
  const g = canvas.getContext('2d');

  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-role="mute"]');
  const phaseTag = root.querySelector('[data-role="phase-tag"]');
  const questionEl = root.querySelector('[data-role="question"]');
  const choicesEl = root.querySelector('[data-role="choices"]');
  const promptEl = root.querySelector('[data-role="prompt"]');
  const resultBox = root.querySelector('[data-role="result"]');
  const verdictEl = root.querySelector('[data-role="verdict"]');
  const findingEl = root.querySelector('[data-role="finding"]');
  const quoteEl = root.querySelector('[data-role="quote"]');
  const waitNote = root.querySelector('[data-role="wait-note"]');
  const opsEl = root.querySelector('[data-role="ops"]');
  const sprayBtn = root.querySelector('[data-role="spray"]');
  const lidBtn = root.querySelector('[data-role="lid"]');
  const demoBtn = root.querySelector('[data-role="demo"]');
  const secRow = root.querySelector('[data-role="sec-row"]');
  const retryBtn = root.querySelector('[data-role="retry"]');
  const prevBtn = root.querySelector('[data-role="prev"]');
  const nextBtn = root.querySelector('[data-role="next"]');
  const liveEl = root.querySelector('[data-role="live"]');

  const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let reducedMotion = motionQuery ? motionQuery.matches : false;
  if (motionQuery && motionQuery.addEventListener) {
    motionQuery.addEventListener('change', (e) => {
      reducedMotion = e.matches;
    }, { signal: ctx.signal });
  }

  // Audio wrapper compatible with ctx.audio or internal Web Audio fallback
  let localAudioCtx = null;
  let localMuted = false;

  function isMuted() {
    if (ctx && ctx.audio && typeof ctx.audio.isMuted === 'function') return !!ctx.audio.isMuted();
    if (ctx && ctx.audio && typeof ctx.audio.muted === 'boolean') return ctx.audio.muted;
    return localMuted;
  }

  function updateMuteIcon() {
    const m = isMuted();
    muteBtn.textContent = m ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', m ? 'true' : 'false');
    muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '關閉聲音');
  }

  function toggleMute() {
    if (ctx && ctx.audio) {
      if (typeof ctx.audio.toggleMute === 'function') {
        ctx.audio.toggleMute();
      } else if (typeof ctx.audio.toggle === 'function') {
        ctx.audio.toggle();
      } else if (typeof ctx.audio.setMuted === 'function') {
        ctx.audio.setMuted(!isMuted());
      } else if (typeof ctx.audio.muted === 'boolean') {
        ctx.audio.muted = !ctx.audio.muted;
      } else {
        localMuted = !localMuted;
      }
    } else {
      localMuted = !localMuted;
    }
    updateMuteIcon();
  }

  function getAudioCtx() {
    if (ctx && ctx.audio) {
      if (ctx.audio.ctx && typeof ctx.audio.ctx.createOscillator === 'function') return ctx.audio.ctx;
      if (ctx.audio.context && typeof ctx.audio.context.createOscillator === 'function') return ctx.audio.context;
    }
    if (!localAudioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try {
          localAudioCtx = new AC();
        } catch (_e) {
          return null;
        }
      }
    }
    if (localAudioCtx && localAudioCtx.state === 'suspended') {
      try { localAudioCtx.resume(); } catch (_e) {}
    }
    return localAudioCtx;
  }

  function playSound(kind) {
    if (isMuted()) return;
    if (ctx && ctx.audio && typeof ctx.audio.unlock === 'function') {
      try { ctx.audio.unlock(); } catch (_e) {}
    }
    const ac = getAudioCtx();
    if (!ac) return;
    const now = ac.currentTime;
    try {
      if (kind === 'click') {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(260, now + 0.045);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.connect(gain).connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.055);
      } else if (kind === 'pop') {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(540, now + 0.08);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.connect(gain).connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.13);
      } else if (kind === 'chime') {
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = 'sine';
          const t0 = now + i * 0.075;
          osc.frequency.setValueAtTime(freq, t0);
          gain.gain.setValueAtTime(0.001, t0);
          gain.gain.linearRampToValueAtTime(0.11, t0 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.28);
          osc.connect(gain).connect(ac.destination);
          osc.start(t0);
          osc.stop(t0 + 0.3);
        });
      } else if (kind === 'pour') {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(340 + Math.random() * 140, now);
        osc.frequency.exponentialRampToValueAtTime(520 + Math.random() * 180, now + 0.09);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.connect(gain).connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.11);
      } else if (kind === 'spray') {
        const len = Math.floor(ac.sampleRate * 0.14);
        const buf = ac.createBuffer(1, len, ac.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
        const src = ac.createBufferSource();
        src.buffer = buf;
        const filter = ac.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(2100, now);
        filter.Q.setValueAtTime(1.1, now);
        const gain = ac.createGain();
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        src.connect(filter).connect(gain).connect(ac.destination);
        src.start(now);
      } else if (kind === 'lid') {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(310, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.06);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.connect(gain).connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.075);
      }
    } catch (_e) {}
  }

  // Experiment state
  const state = {
    step: 1,
    steps: {
      1: { phase: 'guess', guess: null },
      2: { phase: 'guess', guess: null },
      3: { phase: 'guess', guess: null }
    },
    blockIn: null, // 'bowl' | 'bottle' | 'box' | null
    juiceIn: [],   // unique container ids filled
    lidClosed: false,
    gasEscaped: 0,
    gasSprayed: false
  };

  // Visual / simulation transient state
  let width = 640;
  let height = 400;
  let dpr = 1;
  let layout = computeLayout(width, height);
  let destroyed = false;
  let lastTickRaw = null;
  let time = 0;

  // Ambient & character state
  const clouds = [
    { x: 0.14, y: 0.28, s: 1.0, spd: 0.012 },
    { x: 0.56, y: 0.54, s: 0.78, spd: 0.008 },
    { x: 0.85, y: 0.24, s: 0.65, spd: 0.015 }
  ];
  const dustMotes = Array.from({ length: 12 }, (_, i) => ({
    x: (i * 0.19) % 1,
    y: (i * 0.31) % 1,
    r: 1.4 + (i % 3) * 0.7,
    ph: i * 1.1
  }));
  let blinkTimer = 2.4;
  let blinkDur = 0;
  let mayaExpr = 'curious';
  let mayaLookX = 0.5;
  let mayaLookY = 0.6;
  let sparkles = [];
  let hoverContainer = null;
  let selectedHintContainer = null;
  let hintTimer = 0;
  let lidShake = 0;
  let customNotice = '';
  let customNoticeTimer = 0;

  // Step 1: Block kinematics (normalized to current layout on render/drag)
  const blockAnim = {
    x: 0,
    y: 0,
    angle: 0,
    targetAngle: 0,
    dragging: false,
    dragOffX: 0,
    dragOffY: 0,
    flying: false,
    flyT: 0,
    flyFromX: 0,
    flyFromY: 0,
    flyFromA: 0,
    flyToX: 0,
    flyToY: 0,
    flyToA: 0,
    flyDest: null,
    bounceT: 0,
    initialized: false
  };

  // Step 2: Liquid cup & per-container fill/slosh state
  const juiceFill = { bowl: 0, bottle: 0, box: 0 };
  const juiceSlosh = { bowl: 0, bottle: 0, box: 0 };
  const juiceVel = { bowl: 0, bottle: 0, box: 0 };
  const TARGET_JUICE_LEVEL = { bowl: 0.56, bottle: 0.62, box: 0.48 };
  const cupAnim = {
    x: 0,
    y: 0,
    tilt: 0,
    juice: 1,
    dragging: false,
    dragOffX: 0,
    dragOffY: 0,
    mode: 'idle', // 'idle' | 'moveTo' | 'pour' | 'return'
    targetContainer: null,
    t: 0,
    fromX: 0,
    fromY: 0,
    soundTick: 0,
    splashDrops: [],
    initialized: false
  };

  // Step 3: Gas dots & spray bottle state
  let gasDots = [];     // { nx, ny, vx, vy, r, color, grace, ph }
  let escapingDots = []; // { x, y, vx, vy, r, color, alpha } (in canvas coords normalized to box)
  let lidAngle = 1;     // 0 = closed, 1 = open
  let sprayHolding = false;
  let sprayBurstQueue = 0;
  let sprayCooldown = 0;
  let spraySqueeze = 0;
  let sprayPuffs = [];
  let gasDemoTimer = 0;
  let gasDemoStage = 0; // 0 idle, 1 spraying, 2 waiting to close, 3 done

  const GAS_COLORS = ['#a779ee', '#be95f7', '#e59ad4', '#8e9ff5'];

  function computeLayout(W, H) {
    const narrow = W < 560;
    const floorY = H * 0.80;
    const tableBackY = H * 0.56;
    const baseY = H * 0.77;
    const tableFrontY = H * 0.81;
    const tableApronY = H * 0.855;
    const tableLeft = narrow ? W * 0.21 : W * 0.19;
    const tableRight = narrow ? W * 0.975 : W * 0.96;
    const tableW = tableRight - tableLeft;

    const unit = narrow
      ? Math.min(tableW / 3.35, H * 0.27)
      : Math.min(tableW / 4.6, H * 0.255);

    const bowl = {
      id: 'bowl',
      cx: narrow ? tableLeft + tableW * 0.165 : tableLeft + tableW * 0.335,
      w: unit * 1.06,
      h: unit * 0.62
    };
    bowl.top = baseY - bowl.h;

    const bottle = {
      id: 'bottle',
      cx: narrow ? tableLeft + tableW * 0.49 : tableLeft + tableW * 0.595,
      w: unit * 0.73,
      h: unit * 1.30
    };
    bottle.top = baseY - bottle.h;
    bottle.neckW = bottle.w * 0.47;

    const box = {
      id: 'box',
      cx: narrow ? tableLeft + tableW * 0.825 : tableLeft + tableW * 0.855,
      w: unit * 0.96,
      h: unit * 0.96
    };
    box.top = baseY - box.h;

    // Rest spot for red block & measuring cup
    const rest = narrow
      ? { x: W * 0.40, y: H * 0.285, shelf: true }
      : { x: tableLeft + tableW * 0.095, y: baseY - 2, shelf: false };

    // Spray bottle anchor near open square box
    const spray = narrow
      ? { x: box.cx - box.w * 0.44, y: Math.max(H * 0.24, box.top - unit * 0.52), s: unit * 0.62 }
      : { x: box.cx - box.w * 0.74, y: box.top - unit * 0.42, s: unit * 0.70 };

    // Block rigid dimensions (rectangle: fits flat in bowl/box, stands upright in bottle)
    const blockW = Math.min(box.w * 0.56, bowl.w * 0.52);
    const blockH = blockW * 0.52;

    // Cup dimensions
    const cupW = unit * 0.54;
    const cupH = unit * 0.60;

    // Maya anchor
    const maya = narrow
      ? { x: W * 0.105, footY: H * 0.935, s: clamp(H / 415, 0.55, 0.86) }
      : { x: W * 0.098, footY: H * 0.93, s: clamp(H / 405, 0.72, 1.16) };

    // Chalkboard & Window
    const win = narrow
      ? { x: W * 0.03, y: H * 0.04, w: W * 0.23, h: H * 0.30 }
      : { x: W * 0.03, y: H * 0.06, w: W * 0.30, h: H * 0.37 };
    const board = narrow
      ? { x: W * 0.30, y: H * 0.04, w: W * 0.66, h: H * 0.23 }
      : { x: W * 0.41, y: H * 0.06, w: W * 0.52, h: H * 0.31 };

    // Label Y coordinate
    const labelY = narrow ? H * 0.915 : H * 0.905;

    return {
      W, H, narrow, floorY, tableBackY, baseY, tableFrontY, tableApronY,
      tableLeft, tableRight, tableW, unit,
      containers: { bowl, bottle, box },
      rest, spray, blockW, blockH, cupW, cupH, maya, win, board, labelY
    };
  }

  function getContainerInnerRect(id) {
    const c = layout.containers[id];
    const inset = 5;
    return {
      cx: c.cx,
      left: c.cx - c.w / 2 + inset,
      right: c.cx + c.w / 2 - inset,
      w: c.w - inset * 2,
      top: c.top + 3,
      bottom: layout.baseY - 4,
      h: layout.baseY - 4 - (c.top + 3)
    };
  }

  function getBlockRestPos() {
    if (layout.rest.shelf) {
      return { x: layout.rest.x, y: layout.rest.y - layout.blockH / 2 - 4, angle: 0 };
    }
    return { x: layout.rest.x, y: layout.rest.y - layout.blockH / 2, angle: 0 };
  }

  function getBlockTargetInContainer(id) {
    const r = getContainerInnerRect(id);
    if (id === 'bowl') {
      return { x: r.cx - 3, y: r.bottom - layout.blockH * 0.56 - 2, angle: -0.11 };
    }
    if (id === 'bottle') {
      // Same rigid rectangular block rotated upright to fit through neck & stand inside!
      return { x: r.cx, y: r.bottom - layout.blockW / 2 - 1, angle: Math.PI / 2 - 0.06 };
    }
    return { x: r.cx, y: r.bottom - layout.blockH / 2 - 1, angle: 0 };
  }

  function getCupRestPos() {
    if (layout.rest.shelf) {
      return { x: layout.rest.x, y: layout.rest.y - layout.cupH / 2 - 4 };
    }
    return { x: layout.rest.x, y: layout.rest.y - layout.cupH / 2 };
  }

  function snapBlockToState() {
    const p = state.blockIn ? getBlockTargetInContainer(state.blockIn) : getBlockRestPos();
    blockAnim.x = p.x;
    blockAnim.y = p.y;
    blockAnim.angle = p.angle;
    blockAnim.targetAngle = p.angle;
    blockAnim.flying = false;
    blockAnim.dragging = false;
    blockAnim.initialized = true;
  }

  function snapCupToRest() {
    const p = getCupRestPos();
    cupAnim.x = p.x;
    cupAnim.y = p.y;
    cupAnim.tilt = 0;
    cupAnim.juice = 1;
    cupAnim.mode = 'idle';
    cupAnim.dragging = false;
    cupAnim.targetContainer = null;
    cupAnim.splashDrops = [];
    cupAnim.initialized = true;
  }

  function spawnSparkles(cx, cy, count = 12) {
    const cols = ['#ffd25a', '#ff9d7b', '#6dd5de', '#c9a0ff'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 28 + Math.random() * 62;
      sparkles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 16,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.35,
        r: 3.5 + Math.random() * 3.5,
        c: cols[i % cols.length]
      });
    }
  }

  function announce(msg) {
    liveEl.textContent = '';
    liveEl.textContent = msg;
  }

  function syncUI() {
    const s = state.step;
    const sc = STEP_CONTENT[s];
    const ss = state.steps[s];

    tabBtns.forEach((btn) => {
      const bn = Number(btn.dataset.step);
      const active = bn === s;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    prevBtn.disabled = s === 1;
    nextBtn.disabled = s === 3;

    // Reset choice buttons for current step
    choicesEl.innerHTML = '';
    sc.choices.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (ss.guess === ch.id ? ' is-selected' : '');
      btn.textContent = ch.text;
      btn.dataset.choice = ch.id;
      btn.addEventListener('click', () => handleGuess(ch.id), { signal: ctx.signal });
      choicesEl.appendChild(btn);
    });

    if (ss.phase === 'guess') {
      phaseTag.textContent = '先猜一猜';
      questionEl.hidden = false;
      questionEl.textContent = sc.question;
      choicesEl.hidden = false;
      promptEl.hidden = true;
      resultBox.hidden = true;

      // Before guessing: hide op buttons (including Demo) & retry!
      waitNote.hidden = false;
      opsEl.hidden = true;
      secRow.hidden = true;
      canvas.classList.remove('is-draggable', 'is-dragging');
    } else if (ss.phase === 'act') {
      phaseTag.textContent = '動手試試看';
      questionEl.hidden = false;
      questionEl.textContent = sc.question;
      choicesEl.hidden = false;
      promptEl.hidden = false;
      if (customNotice && customNoticeTimer > 0) {
        promptEl.textContent = customNotice;
      } else if (s === 3) {
        if (state.lidClosed && !state.gasSprayed) {
          promptEl.textContent = sc.actPromptLidClosed;
        } else if (state.gasSprayed && !state.lidClosed) {
          promptEl.textContent = sc.actPromptClose;
        } else {
          promptEl.textContent = sc.actPromptEmpty;
        }
      } else {
        promptEl.textContent = sc.actPrompt;
      }
      resultBox.hidden = true;

      waitNote.hidden = true;
      opsEl.hidden = false;
      secRow.hidden = false;
      sprayBtn.hidden = s !== 3;
      lidBtn.hidden = s !== 3;
      if (s === 3) updateLidButton();
      canvas.classList.toggle('is-draggable', s === 1 || s === 2);
    } else {
      phaseTag.textContent = '看結果';
      questionEl.hidden = false;
      questionEl.textContent = sc.question;
      choicesEl.hidden = true;
      promptEl.hidden = true;
      resultBox.hidden = false;

      const right = ss.guess === sc.answer;
      verdictEl.textContent = right ? sc.resultRight : sc.resultWrong;
      verdictEl.classList.toggle('is-retry', !right);
      findingEl.textContent = sc.finding;
      quoteEl.textContent = sc.quote;

      waitNote.hidden = true;
      opsEl.hidden = false;
      secRow.hidden = false;
      sprayBtn.hidden = s !== 3;
      lidBtn.hidden = s !== 3;
      if (s === 3) updateLidButton();
      canvas.classList.toggle('is-draggable', s === 1 || s === 2);
    }

    updateMuteIcon();
  }

  function updateLidButton() {
    lidBtn.textContent = state.lidClosed ? '打開蓋子' : '蓋上蓋子';
    lidBtn.classList.toggle('is-on', state.lidClosed);
    lidBtn.setAttribute('aria-pressed', state.lidClosed ? 'true' : 'false');
  }

  function markResult(stepNum, sparkleX, sparkleY) {
    const ss = state.steps[stepNum];
    if (ss.phase !== 'result') {
      ss.phase = 'result';
      mayaExpr = 'surprised';
      playSound('chime');
      if (!reducedMotion) {
        spawnSparkles(sparkleX, sparkleY, 14);
      }
      syncUI();
      const sc = STEP_CONTENT[stepNum];
      const right = ss.guess === sc.answer;
      announce((right ? sc.resultRight : sc.resultWrong) + ' ' + sc.finding);
    }
  }

  function handleGuess(choiceId) {
    const ss = state.steps[state.step];
    ss.guess = choiceId;
    playSound('click');
    if (ss.phase === 'guess') {
      ss.phase = 'act';
      mayaExpr = 'curious';
    }
    syncUI();
    announce('開始動手做！');
  }

  function setStep(n) {
    const next = clamp(Math.round(Number(n) || 1), 1, 3);
    state.step = next;
    customNotice = '';
    customNoticeTimer = 0;
    sprayHolding = false;
    gasDemoStage = 0;
    gasDemoTimer = 0;
    blockAnim.dragging = false;
    cupAnim.dragging = false;
    if (next === 1) {
      mayaExpr = state.steps[1].phase === 'result' ? 'surprised' : 'curious';
      snapBlockToState();
    } else if (next === 2) {
      mayaExpr = state.steps[2].phase === 'result' ? 'surprised' : 'curious';
      snapCupToRest();
    } else {
      mayaExpr = state.steps[3].phase === 'result' ? 'surprised' : 'curious';
      lidAngle = state.lidClosed ? 0 : 1;
    }
    syncUI();
  }

  function resetStep(stepNum) {
    state.steps[stepNum] = { phase: 'guess', guess: null };
    customNotice = '';
    customNoticeTimer = 0;
    mayaExpr = 'curious';
    if (stepNum === 1) {
      state.blockIn = null;
      snapBlockToState();
    } else if (stepNum === 2) {
      state.juiceIn = [];
      CONTAINERS.forEach((id) => {
        juiceFill[id] = 0;
        juiceSlosh[id] = 0;
        juiceVel[id] = 0;
      });
      snapCupToRest();
    } else if (stepNum === 3) {
      gasDots = [];
      escapingDots = [];
      state.gasEscaped = 0;
      state.gasSprayed = false;
      state.lidClosed = false;
      lidAngle = 1;
      sprayBurstQueue = 0;
      sprayHolding = false;
      sprayPuffs = [];
      gasDemoStage = 0;
      gasDemoTimer = 0;
    }
    if (state.step === stepNum) syncUI();
  }

  function moveBlockTo(containerId) {
    if (!CONTAINERS.includes(containerId)) return;
    const dest = getBlockTargetInContainer(containerId);
    blockAnim.dragging = false;
    blockAnim.flying = true;
    blockAnim.flyT = 0;
    blockAnim.flyFromX = blockAnim.x;
    blockAnim.flyFromY = blockAnim.y;
    blockAnim.flyFromA = blockAnim.angle;
    blockAnim.flyToX = dest.x;
    blockAnim.flyToY = dest.y;
    blockAnim.flyToA = dest.angle;
    blockAnim.flyDest = containerId;
    playSound('click');
  }

  function startPourInto(containerId) {
    if (!CONTAINERS.includes(containerId)) return;
    if (cupAnim.mode === 'moveTo' || cupAnim.mode === 'pour') return;
    cupAnim.dragging = false;
    cupAnim.mode = 'moveTo';
    cupAnim.targetContainer = containerId;
    cupAnim.t = 0;
    cupAnim.fromX = cupAnim.x;
    cupAnim.fromY = cupAnim.y;
    cupAnim.soundTick = 0;
    playSound('click');
  }

  function spawnOneGasDot() {
    if (gasDots.length >= MAX_GAS_DOTS) return;
    const ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.15; // fan downward inside
    const spd = 0.50 + Math.random() * 0.42;
    gasDots.push({
      nx: clamp(0.18 + Math.random() * 0.24, 0.08, 0.92),
      ny: clamp(0.88 + Math.random() * 0.06, 0.12, 0.94),
      vx: Math.cos(ang + Math.PI * 0.22) * spd * (Math.random() < 0.5 ? 0.85 : 1.05),
      vy: -Math.abs(Math.sin(ang)) * spd,
      r: 0.036 + Math.random() * 0.015,
      color: GAS_COLORS[Math.floor(Math.random() * GAS_COLORS.length)],
      grace: 0.65,
      ph: Math.random() * Math.PI * 2
    });
    spraySqueeze = 1;
    sprayPuffs.push({ x: 0, y: 0, life: 0, maxLife: 0.35 });
    state.gasSprayed = true;
  }

  function triggerSprayBurst(count = 36) {
    if (state.lidClosed) {
      if (!reducedMotion) lidShake = 0.4;
      customNotice = STEP_CONTENT[3].actPromptLidClosed;
      customNoticeTimer = 2.0;
      playSound('click');
      syncUI();
      return;
    }
    sprayBurstQueue = Math.min(MAX_GAS_DOTS, sprayBurstQueue + count);
    playSound('spray');
    if (state.steps[3].phase === 'act') {
      state.gasSprayed = true;
      syncUI();
    }
  }

  function toggleLid(forceState) {
    const next = typeof forceState === 'boolean' ? forceState : !state.lidClosed;
    state.lidClosed = next;
    customNotice = '';
    customNoticeTimer = 0;
    playSound('lid');
    if (state.step === 3) {
      updateLidButton();
      if (state.lidClosed && (state.gasSprayed || gasDots.length > 0)) {
        const bx = layout.containers.box;
        markResult(3, bx.cx, bx.top + 10);
      } else {
        syncUI();
      }
    }
  }

  function runDemo() {
    const s = state.step;
    if (state.steps[s].phase === 'guess') {
      state.steps[s].guess = STEP_CONTENT[s].answer;
      state.steps[s].phase = 'act';
      syncUI();
    }
    if (s === 1) {
      const target = state.blockIn === 'bowl' ? 'bottle' : (state.blockIn === 'bottle' ? 'box' : 'bowl');
      moveBlockTo(target);
    } else if (s === 2) {
      // Demo prioritizes bottle (matching guess question), then fills remaining containers
      let target = 'bottle';
      if (state.juiceIn.includes('bottle')) {
        target = CONTAINERS.find((id) => !state.juiceIn.includes(id)) || 'bottle';
      }
      startPourInto(target);
    } else if (s === 3) {
      if (state.lidClosed) {
        state.lidClosed = false;
        lidAngle = 1;
        updateLidButton();
      }
      triggerSprayBurst(40);
      gasDemoStage = 1;
      gasDemoTimer = 0;
    }
  }

  // Hit-testing helpers
  function canvasPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function hitContainer(x, y) {
    for (const id of CONTAINERS) {
      const c = layout.containers[id];
      const pad = 16;
      if (
        x >= c.cx - c.w / 2 - pad &&
        x <= c.cx + c.w / 2 + pad &&
        y >= c.top - 52 &&
        y <= layout.baseY + 26
      ) {
        return id;
      }
    }
    return null;
  }

  function hitBlock(x, y) {
    const r = Math.max(layout.blockW, layout.blockH) * 0.72 + 12;
    return Math.hypot(x - blockAnim.x, y - blockAnim.y) <= r;
  }

  function hitCup(x, y) {
    const r = Math.max(layout.cupW, layout.cupH) * 0.78 + 14;
    return Math.hypot(x - cupAnim.x, y - cupAnim.y) <= r;
  }

  function hitSpray(x, y) {
    const sp = layout.spray;
    return Math.hypot(x - sp.x, y - sp.y) <= sp.s * 0.9 + 16;
  }

  function hitLid(x, y) {
    const bx = layout.containers.box;
    return x >= bx.cx - bx.w * 0.6 && x <= bx.cx + bx.w * 0.6 && y >= bx.top - 42 && y <= bx.top + 18;
  }

  // Pointer interactions
  canvas.addEventListener('pointerdown', (e) => {
    const ss = state.steps[state.step];
    if (ss.phase === 'guess') return; // Lock stage before guess!
    const pt = canvasPoint(e);
    mayaLookX = clamp(pt.x / layout.W, 0, 1);
    mayaLookY = clamp(pt.y / layout.H, 0, 1);

    if (state.step === 1) {
      if (hitBlock(pt.x, pt.y)) {
        blockAnim.dragging = true;
        blockAnim.flying = false;
        blockAnim.dragOffX = blockAnim.x - pt.x;
        blockAnim.dragOffY = blockAnim.y - pt.y;
        blockAnim.angle = 0;
        canvas.classList.add('is-dragging');
        if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
      } else {
        const hit = hitContainer(pt.x, pt.y);
        if (hit) moveBlockTo(hit);
      }
    } else if (state.step === 2) {
      if (cupAnim.mode === 'idle' && hitCup(pt.x, pt.y)) {
        cupAnim.dragging = true;
        cupAnim.dragOffX = cupAnim.x - pt.x;
        cupAnim.dragOffY = cupAnim.y - pt.y;
        canvas.classList.add('is-dragging');
        if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
      } else if (cupAnim.mode === 'idle') {
        const hit = hitContainer(pt.x, pt.y);
        if (hit) startPourInto(hit);
      }
    } else if (state.step === 3) {
      if (hitSpray(pt.x, pt.y)) {
        if (state.lidClosed) {
          triggerSprayBurst(0);
        } else {
          sprayHolding = true;
          triggerSprayBurst(26);
          if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
        }
      } else if (hitLid(pt.x, pt.y)) {
        toggleLid();
      }
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', (e) => {
    const pt = canvasPoint(e);
    mayaLookX = clamp(pt.x / layout.W, 0, 1);
    mayaLookY = clamp(pt.y / layout.H, 0, 1);
    if (state.steps[state.step].phase === 'guess') return;

    if (state.step === 1 && blockAnim.dragging) {
      blockAnim.x = clamp(pt.x + blockAnim.dragOffX, 24, layout.W - 24);
      blockAnim.y = clamp(pt.y + blockAnim.dragOffY, 24, layout.H - 24);
      hoverContainer = hitContainer(blockAnim.x, blockAnim.y);
    } else if (state.step === 2 && cupAnim.dragging) {
      cupAnim.x = clamp(pt.x + cupAnim.dragOffX, 24, layout.W - 24);
      cupAnim.y = clamp(pt.y + cupAnim.dragOffY, 24, layout.H - 24);
      hoverContainer = hitContainer(cupAnim.x, cupAnim.y);
    } else {
      hoverContainer = hitContainer(pt.x, pt.y);
    }
  }, { signal: ctx.signal });

  function finishPointer(e) {
    if (blockAnim.dragging) {
      blockAnim.dragging = false;
      canvas.classList.remove('is-dragging');
      const target = hitContainer(blockAnim.x, blockAnim.y);
      hoverContainer = null;
      if (target) {
        moveBlockTo(target);
      } else {
        // Return smoothly to rest mat
        const rest = getBlockRestPos();
        state.blockIn = null;
        blockAnim.flying = true;
        blockAnim.flyT = 0;
        blockAnim.flyFromX = blockAnim.x;
        blockAnim.flyFromY = blockAnim.y;
        blockAnim.flyFromA = blockAnim.angle;
        blockAnim.flyToX = rest.x;
        blockAnim.flyToY = rest.y;
        blockAnim.flyToA = 0;
        blockAnim.flyDest = null;
      }
    }
    if (cupAnim.dragging) {
      cupAnim.dragging = false;
      canvas.classList.remove('is-dragging');
      const target = hitContainer(cupAnim.x, cupAnim.y);
      hoverContainer = null;
      if (target) {
        startPourInto(target);
      } else {
        cupAnim.mode = 'return';
        cupAnim.t = 0;
        cupAnim.fromX = cupAnim.x;
        cupAnim.fromY = cupAnim.y;
      }
    }
    if (sprayHolding) {
      sprayHolding = false;
    }
    if (e && canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
      try { canvas.releasePointerCapture(e.pointerId); } catch (_err) {}
    }
  }

  canvas.addEventListener('pointerup', finishPointer, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', finishPointer, { signal: ctx.signal });

  // Button listeners
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playSound('click');
      setStep(Number(btn.dataset.step));
    }, { signal: ctx.signal });
  });

  prevBtn.addEventListener('click', () => {
    playSound('click');
    setStep(state.step - 1);
  }, { signal: ctx.signal });

  nextBtn.addEventListener('click', () => {
    playSound('click');
    setStep(state.step + 1);
  }, { signal: ctx.signal });

  muteBtn.addEventListener('click', toggleMute, { signal: ctx.signal });
  demoBtn.addEventListener('click', runDemo, { signal: ctx.signal });
  retryBtn.addEventListener('click', () => {
    playSound('click');
    resetStep(state.step);
  }, { signal: ctx.signal });

  sprayBtn.addEventListener('pointerdown', () => {
    if (state.steps[3].phase === 'guess') return;
    if (!state.lidClosed) {
      sprayHolding = true;
      triggerSprayBurst(26);
    } else {
      triggerSprayBurst(0);
    }
  }, { signal: ctx.signal });
  sprayBtn.addEventListener('pointerup', () => { sprayHolding = false; }, { signal: ctx.signal });
  sprayBtn.addEventListener('pointerleave', () => { sprayHolding = false; }, { signal: ctx.signal });
  sprayBtn.addEventListener('click', (e) => {
    // Handle keyboard activation (detail === 0)
    if (e.detail === 0 && state.steps[3].phase !== 'guess') {
      triggerSprayBurst(36);
    }
  }, { signal: ctx.signal });

  lidBtn.addEventListener('click', () => {
    if (state.steps[3].phase === 'guess') return;
    toggleLid();
  }, { signal: ctx.signal });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    const inside = labEl.contains(document.activeElement) || document.activeElement === document.body;
    if (!inside) return;
    const isBtn = e.target && e.target.closest && e.target.closest('button');
    if (state.steps[state.step].phase === 'guess') return;

    if (e.code === 'Space' && !isBtn) {
      e.preventDefault();
      runDemo();
    } else if (e.key === '1' || e.key === '2' || e.key === '3') {
      const idx = Number(e.key) - 1;
      const cid = CONTAINERS[idx];
      selectedHintContainer = cid;
      hintTimer = 0.7;
      if (state.step === 1) moveBlockTo(cid);
      else if (state.step === 2) startPourInto(cid);
      else if (state.step === 3 && cid === 'box') triggerSprayBurst(32);
    } else if (e.key === 'Enter' && !isBtn) {
      if (state.step === 3) {
        e.preventDefault();
        toggleLid();
      }
    }
  }, { signal: ctx.signal });

  // Sizing & ResizeObserver
  function resizeCanvas() {
    const stageW = Math.max(280, Math.floor(stageEl.clientWidth || labEl.clientWidth || 640));
    const narrow = (labEl.clientWidth || stageW) < 560;
    labEl.classList.toggle('is-narrow', narrow);
    const ratio = narrow ? 1.1 : 1.6;
    const stageH = clamp(Math.round(stageW / ratio), 240, 480);

    width = stageW;
    height = stageH;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.height = stageH + 'px';

    layout = computeLayout(width, height);
    if (!blockAnim.dragging && !blockAnim.flying) snapBlockToState();
    if (!cupAnim.dragging && cupAnim.mode === 'idle') snapCupToRest();
    draw();
  }

  const ro = new ResizeObserver(resizeCanvas);
  ro.observe(labEl);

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

  function traceContainerInner(id, pad = 4) {
    const c = layout.containers[id];
    const hw = c.w / 2 - pad;
    const top = c.top + 3;
    const bot = layout.baseY - 4;
    const h = bot - top;
    g.beginPath();
    if (id === 'bowl') {
      g.moveTo(c.cx - hw, top + 2);
      g.bezierCurveTo(c.cx - hw * 1.02, bot - h * 0.08, c.cx - hw * 0.56, bot, c.cx, bot);
      g.bezierCurveTo(c.cx + hw * 0.56, bot, c.cx + hw * 1.02, bot - h * 0.08, c.cx + hw, top + 2);
      g.closePath();
    } else if (id === 'bottle') {
      const nw = c.neckW / 2 - pad * 0.6;
      const neckBot = top + h * 0.24;
      const shoulderBot = top + h * 0.42;
      g.moveTo(c.cx - nw, top + 2);
      g.lineTo(c.cx - nw, neckBot);
      g.bezierCurveTo(c.cx - nw, neckBot + h * 0.07, c.cx - hw, neckBot + h * 0.07, c.cx - hw, shoulderBot);
      g.lineTo(c.cx - hw, bot - 8);
      g.quadraticCurveTo(c.cx - hw, bot, c.cx - hw + 8, bot);
      g.lineTo(c.cx + hw - 8, bot);
      g.quadraticCurveTo(c.cx + hw, bot, c.cx + hw, bot - 8);
      g.lineTo(c.cx + hw, shoulderBot);
      g.bezierCurveTo(c.cx + hw, neckBot + h * 0.07, c.cx + nw, neckBot + h * 0.07, c.cx + nw, neckBot);
      g.lineTo(c.cx + nw, top + 2);
      g.closePath();
    } else {
      const r = 6;
      g.moveTo(c.cx - hw, top + 2);
      g.lineTo(c.cx - hw, bot - r);
      g.quadraticCurveTo(c.cx - hw, bot, c.cx - hw + r, bot);
      g.lineTo(c.cx + hw - r, bot);
      g.quadraticCurveTo(c.cx + hw, bot, c.cx + hw, bot - r);
      g.lineTo(c.cx + hw, top + 2);
      g.closePath();
    }
  }

  function drawBackground() {
    const { W, H, win, board, floorY, tableBackY, tableFrontY, tableApronY, tableLeft, tableRight, tableW } = layout;

    // Warm classroom wall
    const wallGrad = g.createLinearGradient(0, 0, 0, floorY);
    wallGrad.addColorStop(0, '#fdf9f0');
    wallGrad.addColorStop(1, '#f4e9d8');
    g.fillStyle = wallGrad;
    g.fillRect(0, 0, W, floorY);

    // Lower wainscoting band
    g.fillStyle = '#ead9c1';
    g.fillRect(0, tableBackY - 12, W, floorY - tableBackY + 12);
    g.fillStyle = '#dec9aa';
    g.fillRect(0, tableBackY - 14, W, 3);

    // Classroom floor
    const flGrad = g.createLinearGradient(0, floorY, 0, H);
    flGrad.addColorStop(0, '#d8b48c');
    flGrad.addColorStop(1, '#c49b72');
    g.fillStyle = flGrad;
    g.fillRect(0, floorY, W, H - floorY);
    g.strokeStyle = 'rgba(130,90,50,0.22)';
    g.lineWidth = 1;
    for (let x = 0; x < W; x += 64) {
      g.beginPath();
      g.moveTo(x, floorY);
      g.lineTo(x - 18, H);
      g.stroke();
    }

    // Window with sky, drifting clouds, swaying bush
    g.save();
    roundRectPath(win.x, win.y, win.w, win.h, 8);
    g.clip();
    const skyGrad = g.createLinearGradient(win.x, win.y, win.x, win.y + win.h);
    skyGrad.addColorStop(0, '#8dd0ee');
    skyGrad.addColorStop(1, '#daf1fb');
    g.fillStyle = skyGrad;
    g.fillRect(win.x, win.y, win.w, win.h);

    // Sun glow
    g.fillStyle = 'rgba(255,244,185,0.9)';
    g.beginPath();
    g.arc(win.x + win.w * 0.22, win.y + win.h * 0.24, Math.min(win.w, win.h) * 0.14, 0, Math.PI * 2);
    g.fill();

    // Clouds drifting slowly
    g.fillStyle = 'rgba(255,255,255,0.92)';
    clouds.forEach((cl) => {
      const cx = win.x + ((cl.x * (win.w + 70)) - 35);
      const cy = win.y + cl.y * win.h;
      const r = 10 * cl.s;
      g.beginPath();
      g.arc(cx, cy, r, 0, Math.PI * 2);
      g.arc(cx + r * 0.9, cy - r * 0.35, r * 0.85, 0, Math.PI * 2);
      g.arc(cx + r * 1.7, cy + r * 0.05, r * 0.72, 0, Math.PI * 2);
      g.fill();
    });

    // Distant swaying tree/bush silhouette
    const sway = Math.sin(time * 1.2) * 3;
    g.fillStyle = '#7ec482';
    g.beginPath();
    g.arc(win.x + win.w * 0.25 + sway * 0.5, win.y + win.h * 0.98, win.w * 0.28, Math.PI, 0);
    g.arc(win.x + win.w * 0.72 + sway, win.y + win.h * 1.0, win.w * 0.34, Math.PI, 0);
    g.fill();
    g.restore();

    // Window frame & mullions
    g.strokeStyle = '#d3b28e';
    g.lineWidth = 6;
    roundRectPath(win.x, win.y, win.w, win.h, 8);
    g.stroke();
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(win.x + win.w / 2, win.y);
    g.lineTo(win.x + win.w / 2, win.y + win.h);
    g.moveTo(win.x, win.y + win.h * 0.56);
    g.lineTo(win.x + win.w, win.y + win.h * 0.56);
    g.stroke();

    // Warm sunbeam shafts + drifting dust motes
    g.save();
    const beam = g.createLinearGradient(win.x + win.w * 0.3, win.y, win.x + win.w * 1.2, tableBackY);
    beam.addColorStop(0, 'rgba(255,248,214,0.22)');
    beam.addColorStop(1, 'rgba(255,248,214,0)');
    g.fillStyle = beam;
    g.beginPath();
    g.moveTo(win.x, win.y + win.h);
    g.lineTo(win.x + win.w, win.y);
    g.lineTo(win.x + win.w * 1.9, tableBackY);
    g.lineTo(win.x + win.w * 0.5, tableBackY);
    g.closePath();
    g.fill();

    g.fillStyle = 'rgba(255,248,220,0.65)';
    dustMotes.forEach((m) => {
      const mx = win.x + m.x * (win.w * 1.6);
      const my = win.y + m.y * (tableBackY - win.y) + Math.sin(time * 0.8 + m.ph) * 4;
      g.beginPath();
      g.arc(mx, my, m.r, 0, Math.PI * 2);
      g.fill();
    });
    g.restore();

    // Green Chalkboard
    g.fillStyle = '#c89b6b';
    roundRectPath(board.x - 6, board.y - 6, board.w + 12, board.h + 12, 8);
    g.fill();
    const brdGrad = g.createLinearGradient(board.x, board.y, board.x + board.w, board.y + board.h);
    brdGrad.addColorStop(0, '#366558');
    brdGrad.addColorStop(1, '#2b5248');
    g.fillStyle = brdGrad;
    roundRectPath(board.x, board.y, board.w, board.h, 4);
    g.fill();

    // Chalk tray
    g.fillStyle = '#b48354';
    g.fillRect(board.x + 8, board.y + board.h + 3, board.w - 16, 6);
    g.fillStyle = '#fff9f0';
    g.fillRect(board.x + 22, board.y + board.h + 1, 14, 3);
    g.fillStyle = '#f2a28a';
    g.fillRect(board.x + board.w - 42, board.y + board.h - 2, 18, 6);

    // Chalkboard content (≥ 15 CSS px)
    g.save();
    g.fillStyle = 'rgba(255,253,242,0.94)';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const bf = layout.narrow ? 16 : 18;
    g.font = `700 ${bf}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
    if (state.step === 1) {
      g.fillText('① 固體：形狀不變', board.x + board.w / 2, board.y + board.h * 0.45);
    } else if (state.step === 2) {
      g.fillText('② 液體：跟著容器', board.x + board.w / 2, board.y + board.h * 0.45);
    } else {
      const inside = gasDots.length;
      const escaped = state.gasEscaped;
      const midY = board.y + board.h * (layout.narrow ? 0.46 : 0.48);
      if (layout.narrow) {
        g.fillText(`裡面 ${inside} 顆  ・  跑掉 ${escaped} 顆`, board.x + board.w / 2, midY);
      } else {
        g.fillText('③ 氣體：填滿盒子', board.x + board.w / 2, board.y + board.h * 0.30);
        g.font = '700 17px system-ui, -apple-system, "Noto Sans TC", sans-serif';
        g.fillStyle = '#e7d8ff';
        g.fillText(`盒子裡 ${inside} 顆`, board.x + board.w * 0.32, board.y + board.h * 0.68);
        g.fillStyle = '#ffd1bf';
        g.fillText(`跑出去 ${escaped} 顆`, board.x + board.w * 0.70, board.y + board.h * 0.68);
      }
    }
    g.restore();

    // Narrow mode wall shelf holding the red block or juice cup
    if (layout.rest.shelf && (state.step === 1 || state.step === 2)) {
      const sx = layout.rest.x - 42;
      const sy = layout.rest.y;
      g.fillStyle = 'rgba(70,45,25,0.16)';
      roundRectPath(sx + 2, sy + 7, 84, 9, 4);
      g.fill();
      g.fillStyle = '#d3a273';
      roundRectPath(sx, sy, 84, 9, 4);
      g.fill();
      g.strokeStyle = '#aa794d';
      g.lineWidth = 1.5;
      g.stroke();
    }

    // Lab table legs & shadow
    g.fillStyle = 'rgba(80,55,30,0.18)';
    g.beginPath();
    g.ellipse(tableLeft + tableW * 0.5, floorY + 26, tableW * 0.48, 12, 0, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#b98759';
    g.fillRect(tableLeft + 10, tableApronY, 14, H - tableApronY);
    g.fillRect(tableRight - 24, tableApronY, 14, H - tableApronY);

    // Tabletop surface (trapezoid 2.5D perspective)
    const topGrad = g.createLinearGradient(0, tableBackY, 0, tableFrontY);
    topGrad.addColorStop(0, '#efd7b7');
    topGrad.addColorStop(1, '#e1be92');
    g.fillStyle = topGrad;
    g.beginPath();
    g.moveTo(tableLeft + 14, tableBackY);
    g.lineTo(tableRight - 14, tableBackY);
    g.lineTo(tableRight, tableFrontY);
    g.lineTo(tableLeft, tableFrontY);
    g.closePath();
    g.fill();

    // Soft wood grain lines
    g.strokeStyle = 'rgba(166,120,76,0.16)';
    g.lineWidth = 1.5;
    for (let i = 1; i <= 3; i++) {
      const yy = lerp(tableBackY, tableFrontY, i / 4);
      g.beginPath();
      g.moveTo(tableLeft + 16, yy);
      g.lineTo(tableRight - 16, yy);
      g.stroke();
    }

    // Front apron edge
    g.fillStyle = '#cfa373';
    roundRectPath(tableLeft, tableFrontY, tableW, tableApronY - tableFrontY + 6, 4);
    g.fill();
    g.strokeStyle = '#b58454';
    g.lineWidth = 1.5;
    g.stroke();

    // Soft resting mat for tool on wide layout
    if (!layout.rest.shelf && (state.step === 1 || state.step === 2)) {
      g.fillStyle = '#e6f5f7';
      g.strokeStyle = '#b5d6dc';
      g.lineWidth = 1.5;
      g.beginPath();
      g.ellipse(layout.rest.x, layout.baseY - 1, layout.unit * 0.44, 11, 0, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    }
  }

  function drawMaya() {
    const { x, footY, s } = layout.maya;
    const breath = Math.sin(time * 2.1) * 1.8;
    const cheerLift = mayaExpr === 'surprised' ? -3.5 - Math.abs(Math.sin(time * 4.5)) * 2.5 : 0;

    g.save();
    g.translate(x, footY);
    g.scale(s, s);

    // Shadow on floor
    g.fillStyle = 'rgba(70,45,25,0.22)';
    g.beginPath();
    g.ellipse(0, 0, 29, 7, 0, 0, Math.PI * 2);
    g.fill();

    // Sneakers
    [-11, 11].forEach((sx) => {
      g.fillStyle = '#f2f0eb';
      roundRectPath(sx - 9, -12, 18, 12, 6);
      g.fill();
      g.fillStyle = '#f28b6b';
      g.fillRect(sx - 8, -5, 16, 4);
    });

    // Blue jeans (clearly visible beside the table!)
    const jGrad = g.createLinearGradient(0, -68, 0, -10);
    jGrad.addColorStop(0, '#5a88ad');
    jGrad.addColorStop(1, '#3f6789');
    g.fillStyle = jGrad;
    roundRectPath(-19, -66, 17, 56, 7);
    g.fill();
    roundRectPath(2, -66, 17, 56, 7);
    g.fill();
    roundRectPath(-20, -70, 40, 20, 7);
    g.fill();
    // Pocket stitch highlight
    g.strokeStyle = 'rgba(255,255,255,0.28)';
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(-10, -60);
    g.lineTo(-10, -16);
    g.moveTo(10, -60);
    g.lineTo(10, -16);
    g.stroke();

    // Torso group with idle breathing
    g.save();
    g.translate(0, breath * 0.65 + cheerLift * 0.4);

    // Arms
    const leftAng = mayaExpr === 'surprised' ? -0.95 : -0.25 + Math.sin(time * 1.9) * 0.04;
    const rightAng = mayaExpr === 'surprised' ? 0.95 : 0.42 + Math.sin(time * 1.7 + 1) * 0.05;
    [-1, 1].forEach((side) => {
      g.save();
      g.translate(side * 22, -108);
      g.rotate(side < 0 ? leftAng : rightAng);
      g.fillStyle = '#eb7c3e';
      roundRectPath(-8, 0, 16, 36, 8);
      g.fill();
      // Hand
      g.fillStyle = '#d9a176';
      g.beginPath();
      g.arc(0, 39, 7, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    // Orange sweater
    const swGrad = g.createLinearGradient(0, -120, 0, -62);
    swGrad.addColorStop(0, '#f59252');
    swGrad.addColorStop(1, '#dd6b2f');
    g.fillStyle = swGrad;
    roundRectPath(-24, -118, 48, 56, 14);
    g.fill();
    // Ribbed collar & hem
    g.fillStyle = '#c95a22';
    roundRectPath(-22, -69, 44, 7, 3);
    g.fill();
    g.beginPath();
    g.ellipse(0, -116, 13, 5, 0, 0, Math.PI * 2);
    g.fill();

    // Head
    g.save();
    g.translate(0, -148 + breath * 0.35 + cheerLift * 0.4);

    // Two curly round hair buns
    [-25, 25].forEach((bx) => {
      g.fillStyle = '#262024';
      g.beginPath();
      g.arc(bx, -20, 13.5, 0, Math.PI * 2);
      g.fill();
      // Curly puffs
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        g.beginPath();
        g.arc(bx + Math.cos(a) * 10.5, -20 + Math.sin(a) * 10.5, 5.2, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = '#473c42';
      g.beginPath();
      g.arc(bx - 3, -24, 3.5, 0, Math.PI * 2);
      g.fill();
      // Coral-orange hair ties
      g.fillStyle = '#f28b52';
      g.beginPath();
      g.arc(bx * 0.72, -13, 4.5, 0, Math.PI * 2);
      g.fill();
    });

    // Back hair volume
    g.fillStyle = '#262024';
    g.beginPath();
    g.arc(0, -2, 29, 0, Math.PI * 2);
    g.fill();

    // Face (light brown skin)
    const skGrad = g.createRadialGradient(-6, -6, 4, 0, 2, 27);
    skGrad.addColorStop(0, '#e3b28c');
    skGrad.addColorStop(1, '#d39669');
    g.fillStyle = skGrad;
    g.beginPath();
    g.ellipse(0, 2, 24, 22, 0, 0, Math.PI * 2);
    g.fill();

    // Soft bangs
    g.fillStyle = '#262024';
    g.beginPath();
    g.arc(-11, -13, 13, 0, Math.PI * 2);
    g.arc(3, -15, 13.5, 0, Math.PI * 2);
    g.arc(15, -12, 11, 0, Math.PI * 2);
    g.fill();

    // Rosy cheeks
    g.fillStyle = 'rgba(242,130,118,0.42)';
    g.beginPath();
    g.ellipse(-13, 8, 5.5, 3.3, 0, 0, Math.PI * 2);
    g.ellipse(13, 8, 5.5, 3.3, 0, 0, Math.PI * 2);
    g.fill();

    // Eyes with blinking + subtle tracking
    const isBlinking = blinkDur > 0;
    const lookDx = (mayaLookX - 0.15) * 3.0;
    const lookDy = (mayaLookY - 0.5) * 2.0;

    [-9, 9].forEach((ex) => {
      if (isBlinking) {
        g.strokeStyle = '#2a2224';
        g.lineWidth = 2.4;
        g.lineCap = 'round';
        g.beginPath();
        g.arc(ex, 2, 4.2, 0.15, Math.PI - 0.15);
        g.stroke();
      } else if (mayaExpr === 'surprised') {
        g.fillStyle = '#ffffff';
        g.beginPath();
        g.ellipse(ex, 1, 5.2, 6, 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#2a2224';
        g.beginPath();
        g.arc(ex + clamp(lookDx, -1.6, 1.8), 1 + clamp(lookDy, -1.5, 1.5), 3.4, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath();
        g.arc(ex - 1.2 + clamp(lookDx, -1.6, 1.8), -1, 1.4, 0, Math.PI * 2);
        g.fill();
      } else {
        g.fillStyle = '#2a2224';
        g.beginPath();
        g.ellipse(ex + clamp(lookDx, -1.4, 1.8), 2 + clamp(lookDy, -1.2, 1.2), 3.4, 4.2, 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath();
        g.arc(ex - 1 + clamp(lookDx, -1.4, 1.8), 0.3, 1.3, 0, Math.PI * 2);
        g.fill();
      }
    });

    // Eyebrows
    g.strokeStyle = '#262024';
    g.lineWidth = 2;
    g.lineCap = 'round';
    const browY = mayaExpr === 'surprised' ? -8 : -5.5;
    g.beginPath();
    g.moveTo(-13, browY + (mayaExpr === 'surprised' ? -1 : 0.8));
    g.quadraticCurveTo(-9, browY - 2.5, -5, browY);
    g.moveTo(5, browY);
    g.quadraticCurveTo(9, browY - 2.5, 13, browY + (mayaExpr === 'surprised' ? -1 : 0.8));
    g.stroke();

    // Mouth
    if (mayaExpr === 'surprised') {
      g.fillStyle = '#c45b4f';
      g.beginPath();
      g.arc(0, 11.5, 5.2, 0, Math.PI);
      g.closePath();
      g.fill();
      g.fillStyle = '#f59c93';
      g.beginPath();
      g.ellipse(0, 14.2, 3.2, 1.8, 0, 0, Math.PI * 2);
      g.fill();
    } else if (state.steps[state.step].phase === 'guess') {
      g.strokeStyle = '#8b4e3f';
      g.lineWidth = 2.1;
      g.beginPath();
      g.arc(0, 11.5, 3.0, 0, Math.PI * 2);
      g.stroke();
    } else {
      g.strokeStyle = '#8b4e3f';
      g.lineWidth = 2.2;
      g.beginPath();
      g.arc(0, 9.5, 5.2, 0.25, Math.PI - 0.25);
      g.stroke();
    }

    g.restore(); // head
    g.restore(); // torso
    g.restore(); // maya
  }

  function drawContainerBack(id) {
    const c = layout.containers[id];
    const isHighlight = (hoverContainer === id && (blockAnim.dragging || cupAnim.dragging)) ||
      (selectedHintContainer === id && hintTimer > 0) ||
      (state.step === 3 && id === 'box');

    // Contact shadow on table
    g.fillStyle = 'rgba(85,60,35,0.20)';
    g.beginPath();
    g.ellipse(c.cx, layout.baseY + 2, c.w * 0.48, 8, 0, 0, Math.PI * 2);
    g.fill();

    // Soft dashed highlight when targetable
    if (isHighlight && state.steps[state.step].phase !== 'guess') {
      g.save();
      g.strokeStyle = hoverContainer === id ? '#1f555c' : 'rgba(31,85,92,0.42)';
      g.lineWidth = hoverContainer === id ? 3 : 2;
      g.setLineDash([6, 5]);
      roundRectPath(c.cx - c.w / 2 - 8, c.top - 10, c.w + 16, layout.baseY - c.top + 18, 12);
      g.stroke();
      g.restore();
    }

    // Hinged lid drawn BEHIND when open (box only)
    if (id === 'box') {
      const openFrac = state.step === 3 ? lidAngle : 1;
      if (openFrac > 0.25) {
        drawBoxLid(openFrac, true);
      }
    }

    // Glass back wall tint
    traceContainerInner(id, 1);
    const bg = g.createLinearGradient(c.cx - c.w / 2, c.top, c.cx + c.w / 2, layout.baseY);
    bg.addColorStop(0, 'rgba(225,244,248,0.58)');
    bg.addColorStop(0.5, 'rgba(248,254,255,0.38)');
    bg.addColorStop(1, 'rgba(195,228,236,0.55)');
    g.fillStyle = bg;
    g.fill();
  }

  function drawContainerFront(id) {
    const c = layout.containers[id];
    const hw = c.w / 2;

    // Thickened bottom rim refraction
    g.save();
    traceContainerInner(id, 1);
    g.clip();
    g.fillStyle = 'rgba(130,185,196,0.28)';
    g.fillRect(c.cx - hw, layout.baseY - 7, c.w, 10);

    // Specular glass streaks
    g.fillStyle = 'rgba(255,255,255,0.55)';
    if (id === 'bowl') {
      g.beginPath();
      g.ellipse(c.cx - hw * 0.56, c.top + (layout.baseY - c.top) * 0.45, 5, 16, -0.4, 0, Math.PI * 2);
      g.fill();
    } else if (id === 'bottle') {
      g.fillRect(c.cx - hw * 0.65, c.top + (layout.baseY - c.top) * 0.45, 5, (layout.baseY - c.top) * 0.42);
      g.fillRect(c.cx - c.neckW * 0.25, c.top + 8, 3, (layout.baseY - c.top) * 0.16);
    } else {
      g.fillRect(c.cx - hw + 8, c.top + 10, 6, layout.baseY - c.top - 22);
      g.fillRect(c.cx + hw - 13, c.top + 12, 3, layout.baseY - c.top - 26);
    }
    g.restore();

    // Crisp outer glass stroke
    traceContainerInner(id, 1);
    g.strokeStyle = '#5c929c';
    g.lineWidth = 2.4;
    g.stroke();

    // Rim lip ellipse/bar
    g.fillStyle = 'rgba(218,242,247,0.8)';
    g.strokeStyle = '#4e838e';
    g.lineWidth = 2.2;
    if (id === 'bowl') {
      g.beginPath();
      g.ellipse(c.cx, c.top + 4, hw - 1, 6, 0, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    } else if (id === 'bottle') {
      roundRectPath(c.cx - c.neckW / 2 - 2, c.top, c.neckW + 4, 8, 4);
      g.fill();
      g.stroke();
    } else {
      roundRectPath(c.cx - hw, c.top, c.w, 6, 3);
      g.fill();
      g.stroke();
    }

    // Closed / closing lid drawn in front for box
    if (id === 'box') {
      const openFrac = state.step === 3 ? lidAngle : 1;
      if (openFrac <= 0.25) {
        drawBoxLid(openFrac, false);
      }
    }

    // Label pill below container (≥ 15 CSS px, crisp contrast, zero overlap)
    const label = CONTAINER_NAMES[id];
    const lf = layout.narrow ? 15 : 16;
    g.save();
    g.font = `700 ${lf}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
    const tw = g.measureText(label).width;
    const pw = tw + 14;
    const ph = 24;
    const px = c.cx - pw / 2;
    const py = layout.labelY - ph / 2;
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    roundRectPath(px, py, pw, ph, 999);
    g.fill();
    g.stroke();
    g.fillStyle = '#1f3436';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(label, c.cx, layout.labelY + 0.5);
    g.restore();
  }

  function drawBoxLid(openFrac, isBackPass) {
    const c = layout.containers.box;
    const shake = (!reducedMotion && lidShake > 0) ? Math.sin(lidShake * 55) * 4 : 0;
    const hw = c.w / 2 + 4;
    const cx = c.cx + shake;
    const hingeY = c.top + 1;

    g.save();
    if (isBackPass) {
      // Flip back vertically in perspective
      const lidH = c.w * 0.44 * clamp(openFrac, 0, 1);
      g.fillStyle = 'rgba(242,162,138,0.82)';
      g.strokeStyle = '#c86f55';
      g.lineWidth = 2;
      roundRectPath(cx - hw, hingeY - lidH, hw * 2, Math.max(8, lidH), 5);
      g.fill();
      g.stroke();
      // Inner lip highlight
      g.fillStyle = 'rgba(255,255,255,0.32)';
      g.fillRect(cx - hw + 6, hingeY - lidH + 4, hw * 2 - 12, 4);
      // Small front handle tab at top edge of opened lid
      g.fillStyle = '#1f555c';
      roundRectPath(cx - 12, hingeY - lidH - 6, 24, 8, 4);
      g.fill();
    } else {
      // Closed lid snug on top opening!
      const thickness = 11;
      g.fillStyle = '#f2a28a';
      g.strokeStyle = '#b95f46';
      g.lineWidth = 2.2;
      roundRectPath(cx - hw, hingeY - thickness + 3, hw * 2, thickness, 4);
      g.fill();
      g.stroke();
      // Sealed glow line
      g.fillStyle = 'rgba(31,85,92,0.5)';
      g.fillRect(cx - hw + 4, hingeY + 2, hw * 2 - 8, 2.5);
      // Handle tab on top
      g.fillStyle = '#1f555c';
      roundRectPath(cx - 14, hingeY - thickness - 4, 28, 8, 4);
      g.fill();
    }
    g.restore();
  }

  function drawRedBlock() {
    const bw = layout.blockW;
    const bh = layout.blockH;
    const bounceOffset = (!reducedMotion && blockAnim.bounceT > 0)
      ? Math.sin(blockAnim.bounceT * Math.PI * 3) * blockAnim.bounceT * -8
      : 0;

    g.save();
    g.translate(blockAnim.x, blockAnim.y + bounceOffset);
    g.rotate(blockAnim.angle);

    // Subtle soft shadow while hovering/dragging
    if (blockAnim.dragging) {
      g.fillStyle = 'rgba(40,30,20,0.18)';
      roundRectPath(-bw / 2 + 4, -bh / 2 + 8, bw, bh, 5);
      g.fill();
    }

    // 3D top bevel face
    g.fillStyle = '#f47b6e';
    g.beginPath();
    g.moveTo(-bw / 2, -bh / 2);
    g.lineTo(-bw / 2 + 5, -bh / 2 - 5);
    g.lineTo(bw / 2 + 5, -bh / 2 - 5);
    g.lineTo(bw / 2, -bh / 2);
    g.closePath();
    g.fill();
    g.strokeStyle = '#9e2b24';
    g.lineWidth = 1.6;
    g.stroke();

    // 3D side bevel face
    g.fillStyle = '#b93129';
    g.beginPath();
    g.moveTo(bw / 2, -bh / 2);
    g.lineTo(bw / 2 + 5, -bh / 2 - 5);
    g.lineTo(bw / 2 + 5, bh / 2 - 5);
    g.lineTo(bw / 2, bh / 2);
    g.closePath();
    g.fill();
    g.stroke();

    // Front face (rigid fixed rectangle!)
    const fGrad = g.createLinearGradient(0, -bh / 2, 0, bh / 2);
    fGrad.addColorStop(0, '#ea5c50');
    fGrad.addColorStop(1, '#c83a31');
    g.fillStyle = fGrad;
    roundRectPath(-bw / 2, -bh / 2, bw, bh, 3);
    g.fill();
    g.strokeStyle = '#8f241e';
    g.lineWidth = 2;
    g.stroke();

    // Subtle wood grain & corner highlight
    g.strokeStyle = 'rgba(255,215,205,0.28)';
    g.lineWidth = 1.3;
    g.beginPath();
    g.moveTo(-bw * 0.36, -bh * 0.14);
    g.quadraticCurveTo(0, -bh * 0.24, bw * 0.34, -bh * 0.10);
    g.moveTo(-bw * 0.30, bh * 0.20);
    g.quadraticCurveTo(0, bh * 0.10, bw * 0.32, bh * 0.24);
    g.stroke();

    // Gentle sparkle ring when idle in act phase
    if (state.steps[1].phase === 'act' && !state.blockIn && !blockAnim.dragging && !blockAnim.flying) {
      g.strokeStyle = `rgba(31,85,92,${0.32 + Math.sin(time * 4) * 0.22})`;
      g.lineWidth = 2;
      g.setLineDash([4, 4]);
      roundRectPath(-bw / 2 - 7, -bh / 2 - 11, bw + 17, bh + 18, 9);
      g.stroke();
    }

    g.restore();
  }

  function drawJuiceInside(id) {
    const fill = juiceFill[id];
    if (fill <= 0.005) return;
    const c = layout.containers[id];
    const r = getContainerInnerRect(id);
    const surfY = r.bottom - fill * r.h;
    const slosh = juiceSlosh[id];

    g.save();
    traceContainerInner(id, 4);
    g.clip();

    // Fill strictly horizontal top surface (with subtle slosh wave)
    const jGrad = g.createLinearGradient(c.cx, surfY, c.cx, r.bottom);
    jGrad.addColorStop(0, '#ffba3d');
    jGrad.addColorStop(0.45, '#ff9824');
    jGrad.addColorStop(1, '#e86f13');
    g.fillStyle = jGrad;

    g.beginPath();
    g.moveTo(r.left - 8, r.bottom + 8);
    g.lineTo(r.left - 8, surfY);
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const px = lerp(r.left - 4, r.right + 4, f);
      const tiltTerm = (f - 0.5) * slosh * 12;
      const ripple = Math.sin(time * 6 + f * 9) * (Math.abs(slosh) * 2.5 + 0.8);
      g.lineTo(px, surfY + tiltTerm + ripple);
    }
    g.lineTo(r.right + 8, r.bottom + 8);
    g.closePath();
    g.fill();

    // Glossy flat meniscus surface band
    g.strokeStyle = 'rgba(255,236,178,0.88)';
    g.lineWidth = 3;
    g.beginPath();
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const px = lerp(r.left - 4, r.right + 4, f);
      const tiltTerm = (f - 0.5) * slosh * 12;
      const ripple = Math.sin(time * 6 + f * 9) * (Math.abs(slosh) * 2.5 + 0.8);
      if (i === 0) g.moveTo(px, surfY + tiltTerm + ripple);
      else g.lineTo(px, surfY + tiltTerm + ripple);
    }
    g.stroke();

    // Tiny pulp speckles
    g.fillStyle = 'rgba(255,244,195,0.45)';
    for (let i = 0; i < 6; i++) {
      const px = c.cx + Math.sin(i * 2.3 + id.length) * (r.w * 0.28);
      const py = lerp(surfY + 8, r.bottom - 6, (i * 0.27) % 1);
      if (py > surfY + 4) {
        g.beginPath();
        g.arc(px, py, 2, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();
  }

  function drawPourStream() {
    if (cupAnim.mode !== 'pour' || !cupAnim.targetContainer) return;
    const id = cupAnim.targetContainer;
    const r = getContainerInnerRect(id);
    const spoutLocalX = layout.cupW / 2 + 2;
    const spoutLocalY = -layout.cupH / 2 + 2;
    const cos = Math.cos(cupAnim.tilt);
    const sin = Math.sin(cupAnim.tilt);
    const sx = cupAnim.x + spoutLocalX * cos - spoutLocalY * sin;
    const sy = cupAnim.y + spoutLocalX * sin + spoutLocalY * cos;
    const hitY = r.bottom - juiceFill[id] * r.h;

    // Animated orange liquid ribbon
    g.save();
    g.strokeStyle = '#ff9824';
    g.lineWidth = Math.max(5, 7 * cupAnim.juice + 2);
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(sx, sy);
    g.quadraticCurveTo(sx + (r.cx - sx) * 0.55, sy + 18, r.cx, hitY + 2);
    g.stroke();

    // Glossy inner stream line
    g.strokeStyle = '#ffd37a';
    g.lineWidth = 2.2;
    g.beginPath();
    g.moveTo(sx, sy + 1);
    g.quadraticCurveTo(sx + (r.cx - sx) * 0.55, sy + 18, r.cx, hitY);
    g.stroke();

    // Splash drops
    g.fillStyle = '#ffaa36';
    cupAnim.splashDrops.forEach((d) => {
      g.beginPath();
      g.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      g.fill();
    });
    g.restore();
  }

  function drawMeasuringCup() {
    const cw = layout.cupW;
    const ch = layout.cupH;
    g.save();
    g.translate(cupAnim.x, cupAnim.y);
    g.rotate(cupAnim.tilt);

    // Handle on left side
    g.strokeStyle = '#5c929c';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(-cw / 2 + 1, 0, ch * 0.24, Math.PI * 0.5, Math.PI * 1.5);
    g.stroke();

    // Inner juice stays WORLD HORIZONTAL even as the cup tilts!
    g.save();
    g.beginPath();
    g.moveTo(-cw / 2 + 3, -ch / 2 + 4);
    g.lineTo(-cw * 0.42, ch / 2 - 4);
    g.lineTo(cw * 0.42, ch / 2 - 4);
    g.lineTo(cw / 2 - 2, -ch / 2 + 4);
    g.closePath();
    g.clip();

    // Unrotate back to horizontal world coordinates to draw true liquid surface
    g.rotate(-cupAnim.tilt);
    const fillH = ch * 0.78 * cupAnim.juice;
    const topY = ch * 0.40 - fillH;
    if (cupAnim.juice > 0.02) {
      const jg = g.createLinearGradient(0, topY, 0, ch);
      jg.addColorStop(0, '#ffbd45');
      jg.addColorStop(1, '#ed7718');
      g.fillStyle = jg;
      g.fillRect(-cw * 1.4, topY, cw * 2.8, ch * 2.0);
      g.fillStyle = 'rgba(255,240,192,0.75)';
      g.fillRect(-cw * 1.4, topY, cw * 2.8, 3);
    }
    g.restore();

    // Cup glass body outline + pouring spout
    g.beginPath();
    g.moveTo(-cw / 2, -ch / 2);
    g.lineTo(-cw * 0.44, ch / 2);
    g.lineTo(cw * 0.44, ch / 2);
    g.lineTo(cw / 2, -ch / 2 + 2);
    g.lineTo(cw / 2 + 6, -ch / 2 - 2);
    g.lineTo(-cw / 2, -ch / 2);
    g.strokeStyle = '#4e838e';
    g.lineWidth = 2.4;
    g.stroke();

    // Simple unmarked tick lines (no numbers/units)
    g.strokeStyle = 'rgba(78,131,142,0.55)';
    g.lineWidth = 1.4;
    for (let i = 1; i <= 3; i++) {
      const ty = ch / 2 - (i / 4) * ch * 0.78;
      g.beginPath();
      g.moveTo(-cw * 0.14, ty);
      g.lineTo(cw * 0.10, ty);
      g.stroke();
    }

    // Gentle highlight
    g.fillStyle = 'rgba(255,255,255,0.48)';
    g.fillRect(-cw * 0.32, -ch * 0.38, 4, ch * 0.72);

    // Idle drag cue ring
    if (state.steps[2].phase === 'act' && state.juiceIn.length === 0 && !cupAnim.dragging && cupAnim.mode === 'idle') {
      g.rotate(-cupAnim.tilt);
      g.strokeStyle = `rgba(31,85,92,${0.32 + Math.sin(time * 4) * 0.22})`;
      g.lineWidth = 2;
      g.setLineDash([4, 4]);
      roundRectPath(-cw * 0.76, -ch * 0.68, cw * 1.54, ch * 1.36, 12);
      g.stroke();
    }

    g.restore();
  }

  function drawGasDots() {
    const r = getContainerInnerRect('box');
    // Inside dots (strictly clipped to inner box)
    g.save();
    traceContainerInner('box', 4);
    g.clip();
    gasDots.forEach((p) => {
      const px = r.left + p.nx * r.w;
      const py = r.bottom - p.ny * r.h;
      const rad = Math.max(3.2, p.r * r.w * 0.92);

      // Soft airy outer halo
      g.fillStyle = 'rgba(182,140,248,0.28)';
      g.beginPath();
      g.arc(px, py, rad * 1.65, 0, Math.PI * 2);
      g.fill();

      // Main dot
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(px, py, rad, 0, Math.PI * 2);
      g.fill();

      // Tiny specular highlight
      g.fillStyle = 'rgba(255,255,255,0.75)';
      g.beginPath();
      g.arc(px - rad * 0.28, py - rad * 0.30, rad * 0.34, 0, Math.PI * 2);
      g.fill();
    });
    g.restore();

    // Escaping dots drifting away upward into classroom air
    escapingDots.forEach((p) => {
      const px = r.left + p.nx * r.w;
      const py = r.bottom - p.ny * r.h;
      const rad = Math.max(3.0, p.r * r.w * 0.90);
      g.save();
      g.globalAlpha = clamp(p.alpha, 0, 1);
      g.fillStyle = 'rgba(182,140,248,0.22)';
      g.beginPath();
      g.arc(px, py, rad * 1.6, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(px, py, rad, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });
  }

  function drawSprayBottle() {
    const sp = layout.spray;
    const bx = layout.containers.box;
    const angle = Math.atan2(bx.top + 8 - sp.y, bx.cx - sp.x) * 0.55;
    const sq = 1 - spraySqueeze * 0.14;

    g.save();
    g.translate(sp.x, sp.y);
    g.rotate(angle);

    // Spray puffs exiting nozzle
    sprayPuffs.forEach((pf) => {
      const k = pf.life / pf.maxLife;
      g.save();
      g.globalAlpha = (1 - k) * 0.7;
      g.fillStyle = '#c8a6ff';
      g.beginPath();
      g.arc(sp.s * 0.55 + k * 28, -sp.s * 0.34 + k * 22, 4 + k * 14, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    // Nozzle head
    g.fillStyle = '#f2a28a';
    g.strokeStyle = '#b95f46';
    g.lineWidth = 1.8;
    roundRectPath(-sp.s * 0.2, -sp.s * 0.50, sp.s * 0.56, sp.s * 0.20, 5);
    g.fill();
    g.stroke();

    // Trigger tab
    g.fillStyle = '#1f555c';
    roundRectPath(sp.s * 0.08, -sp.s * 0.30, sp.s * 0.22 * sq, sp.s * 0.16, 4);
    g.fill();

    // Bottle body with soft lavender mist inside
    const bw = sp.s * 0.52 * sq;
    const bh = sp.s * 0.72;
    g.fillStyle = '#f5f0ff';
    g.strokeStyle = '#5c929c';
    g.lineWidth = 2.2;
    roundRectPath(-bw / 2, -sp.s * 0.26, bw, bh, 10);
    g.fill();
    g.fillStyle = 'rgba(176,133,245,0.45)';
    roundRectPath(-bw / 2 + 4, -sp.s * 0.05, bw - 8, bh * 0.62, 7);
    g.fill();
    g.strokeStyle = '#5c929c';
    roundRectPath(-bw / 2, -sp.s * 0.26, bw, bh, 10);
    g.stroke();

    // Cute soft dot icon on bottle
    g.fillStyle = '#9c6ae8';
    g.beginPath();
    g.arc(-4, sp.s * 0.14, 3.2, 0, Math.PI * 2);
    g.arc(5, sp.s * 0.08, 2.5, 0, Math.PI * 2);
    g.arc(2, sp.s * 0.24, 2.8, 0, Math.PI * 2);
    g.fill();

    // Highlight stripe
    g.fillStyle = 'rgba(255,255,255,0.65)';
    g.fillRect(-bw / 2 + 5, -sp.s * 0.18, 4, bh * 0.65);

    // Idle tap ring when act phase & empty
    if (state.steps[3].phase === 'act' && !state.gasSprayed && !state.lidClosed) {
      g.strokeStyle = `rgba(31,85,92,${0.32 + Math.sin(time * 4) * 0.22})`;
      g.lineWidth = 2;
      g.setLineDash([4, 4]);
      roundRectPath(-bw * 0.9, -sp.s * 0.62, bw * 1.9, bh * 1.38, 12);
      g.stroke();
    }

    g.restore();
  }

  function drawSparkles() {
    sparkles.forEach((p) => {
      const k = p.life / p.maxLife;
      g.save();
      g.globalAlpha = 1 - k;
      g.translate(p.x, p.y);
      g.fillStyle = p.c;
      g.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        g.lineTo(Math.cos(a) * p.r * (1.2 - k * 0.4), Math.sin(a) * p.r * (1.2 - k * 0.4));
        g.lineTo(Math.cos(a + Math.PI / 4) * p.r * 0.35, Math.sin(a + Math.PI / 4) * p.r * 0.35);
      }
      g.closePath();
      g.fill();
      g.restore();
    });
  }

  function draw() {
    g.save();
    g.scale(dpr, dpr);
    drawBackground();
    drawMaya();

    // Draw containers: back -> step contents -> front!
    CONTAINERS.forEach((id) => {
      drawContainerBack(id);
      if (state.step === 1 && state.blockIn === id && !blockAnim.dragging && !blockAnim.flying) {
        drawRedBlock();
      }
      if (state.step === 2) {
        drawJuiceInside(id);
      }
      if (state.step === 3 && id === 'box') {
        drawGasDots();
      }
      drawContainerFront(id);
    });

    // Draw foreground moving/tool objects
    if (state.step === 1 && (!state.blockIn || blockAnim.dragging || blockAnim.flying)) {
      drawRedBlock();
    }
    if (state.step === 2) {
      drawPourStream();
      drawMeasuringCup();
    }
    if (state.step === 3) {
      drawSprayBottle();
    }

    drawSparkles();
    g.restore();
  }

  // Simulation update step
  function update(dt) {
    time += dt;

    // Ambient clouds
    clouds.forEach((cl) => {
      cl.x += cl.spd * dt;
      if (cl.x > 1.25) cl.x = -0.2;
    });

    // Maya blink
    if (blinkDur > 0) {
      blinkDur -= dt;
    } else {
      blinkTimer -= dt;
      if (blinkTimer <= 0) {
        blinkDur = 0.14;
        blinkTimer = 2.6 + Math.random() * 2.5;
      }
    }

    if (hintTimer > 0) hintTimer = Math.max(0, hintTimer - dt);
    if (lidShake > 0) lidShake = Math.max(0, lidShake - dt);
    if (customNoticeTimer > 0) {
      customNoticeTimer -= dt;
      if (customNoticeTimer <= 0) {
        customNotice = '';
        syncUI();
      }
    }

    // Sparkles
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const p = sparkles[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 45 * dt;
      if (p.life >= p.maxLife) sparkles.splice(i, 1);
    }

    // Step 1 block flight animation
    if (blockAnim.flying) {
      blockAnim.flyT = Math.min(1, blockAnim.flyT + dt * 2.6);
      const e = easeOutCubic(blockAnim.flyT);
      const arc = Math.sin(blockAnim.flyT * Math.PI) * -42;
      blockAnim.x = lerp(blockAnim.flyFromX, blockAnim.flyToX, e);
      blockAnim.y = lerp(blockAnim.flyFromY, blockAnim.flyToY, e) + arc;
      blockAnim.angle = lerp(blockAnim.flyFromA, blockAnim.flyToA, e);
      if (blockAnim.flyT >= 1) {
        blockAnim.flying = false;
        state.blockIn = blockAnim.flyDest;
        if (blockAnim.flyDest) {
          blockAnim.bounceT = 0.45;
          playSound('pop');
          const c = layout.containers[blockAnim.flyDest];
          markResult(1, c.cx, c.top + 12);
        }
      }
    }
    if (blockAnim.bounceT > 0) blockAnim.bounceT = Math.max(0, blockAnim.bounceT - dt);

    // Step 2 measuring cup pouring & slosh physics
    CONTAINERS.forEach((id) => {
      // Damped harmonic slosh
      const spring = -26 * juiceSlosh[id] - 4.2 * juiceVel[id];
      juiceVel[id] += spring * dt;
      juiceSlosh[id] += juiceVel[id] * dt;
    });

    if (cupAnim.mode === 'moveTo' && cupAnim.targetContainer) {
      const c = layout.containers[cupAnim.targetContainer];
      const tx = c.cx - layout.cupW * 0.58;
      const ty = c.top - layout.cupH * 0.62;
      cupAnim.t = Math.min(1, cupAnim.t + dt * 2.5);
      const e = easeInOutQuad(cupAnim.t);
      cupAnim.x = lerp(cupAnim.fromX, tx, e);
      cupAnim.y = lerp(cupAnim.fromY, ty, e);
      cupAnim.tilt = lerp(0, 0.35, e);
      if (cupAnim.t >= 1) {
        cupAnim.mode = 'pour';
        cupAnim.t = 0;
      }
    } else if (cupAnim.mode === 'pour' && cupAnim.targetContainer) {
      const id = cupAnim.targetContainer;
      const c = layout.containers[id];
      cupAnim.t += dt;
      cupAnim.tilt = lerp(cupAnim.tilt, 1.05, Math.min(1, dt * 6));
      cupAnim.juice = Math.max(0, cupAnim.juice - dt * 0.85);
      const targetLvl = TARGET_JUICE_LEVEL[id];
      juiceFill[id] = Math.min(targetLvl, juiceFill[id] + dt * targetLvl * 0.86);
      juiceVel[id] += Math.sin(time * 16) * 2.2 * dt;

      cupAnim.soundTick -= dt;
      if (cupAnim.soundTick <= 0) {
        playSound('pour');
        cupAnim.soundTick = 0.14;
      }

      // Splash droplets at liquid impact
      if (Math.random() < 0.45 && cupAnim.juice > 0.05) {
        const r = getContainerInnerRect(id);
        cupAnim.splashDrops.push({
          x: r.cx + (Math.random() - 0.5) * 6,
          y: r.bottom - juiceFill[id] * r.h,
          vx: (Math.random() - 0.5) * 42,
          vy: -26 - Math.random() * 26,
          r: 2.2 + Math.random() * 1.8,
          life: 0
        });
      }
      for (let i = cupAnim.splashDrops.length - 1; i >= 0; i--) {
        const d = cupAnim.splashDrops[i];
        d.life += dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vy += 120 * dt;
        if (d.life > 0.35) cupAnim.splashDrops.splice(i, 1);
      }

      if (cupAnim.juice <= 0.005) {
        juiceFill[id] = targetLvl;
        juiceVel[id] += 0.9;
        if (!state.juiceIn.includes(id)) state.juiceIn.push(id);
        playSound('pop');
        markResult(2, c.cx, c.top + 8);
        cupAnim.mode = 'return';
        cupAnim.t = 0;
        cupAnim.fromX = cupAnim.x;
        cupAnim.fromY = cupAnim.y;
      }
    } else if (cupAnim.mode === 'return') {
      const rest = getCupRestPos();
      cupAnim.t = Math.min(1, cupAnim.t + dt * 2.1);
      const e = easeOutCubic(cupAnim.t);
      cupAnim.x = lerp(cupAnim.fromX, rest.x, e);
      cupAnim.y = lerp(cupAnim.fromY, rest.y, e);
      cupAnim.tilt = lerp(cupAnim.tilt, 0, Math.min(1, dt * 8));
      cupAnim.splashDrops = [];
      if (cupAnim.t >= 1) {
        cupAnim.juice = 1; // Fresh cup appears!
        cupAnim.mode = 'idle';
        cupAnim.targetContainer = null;
      }
    }

    // Step 3 lid & gas simulation
    const targetLid = state.lidClosed ? 0 : 1;
    lidAngle = lerp(lidAngle, targetLid, Math.min(1, dt * 9));
    spraySqueeze = Math.max(0, spraySqueeze - dt * 5);

    for (let i = sprayPuffs.length - 1; i >= 0; i--) {
      sprayPuffs[i].life += dt;
      if (sprayPuffs[i].life >= sprayPuffs[i].maxLife) sprayPuffs.splice(i, 1);
    }

    if (state.step === 3) {
      sprayCooldown -= dt;
      if ((sprayBurstQueue > 0 || sprayHolding) && !state.lidClosed && sprayCooldown <= 0) {
        if (gasDots.length < MAX_GAS_DOTS) {
          spawnOneGasDot();
          if (sprayBurstQueue > 0) sprayBurstQueue--;
          sprayCooldown = 0.022;
        } else {
          sprayBurstQueue = 0;
        }
      }

      // Demo sequence for gas: spray -> let spread & show escaping -> close lid!
      if (gasDemoStage === 1) {
        if (sprayBurstQueue <= 0) {
          gasDemoStage = 2;
          gasDemoTimer = 0;
        }
      } else if (gasDemoStage === 2) {
        gasDemoTimer += dt;
        if (gasDemoTimer >= 1.55) {
          gasDemoStage = 3;
          toggleLid(true);
        }
      }
    }

    // Update gas particles (even diffusion, no gravity, strict lid conservation!)
    const n = gasDots.length;
    for (let i = 0; i < n; i++) {
      const a = gasDots[i];
      for (let j = i + 1; j < n; j++) {
        const b = gasDots[j];
        const dx = b.nx - a.nx;
        const dy = b.ny - a.ny;
        const d2 = dx * dx + dy * dy;
        const minD = 0.21;
        if (d2 > 0.0001 && d2 < minD * minD) {
          const d = Math.sqrt(d2);
          const f = (minD - d) * 0.65 * dt;
          const ux = dx / d;
          const uy = dy / d;
          a.vx -= ux * f;
          a.vy -= uy * f;
          b.vx += ux * f;
          b.vy += uy * f;
        }
      }
    }

    for (let i = gasDots.length - 1; i >= 0; i--) {
      const p = gasDots[i];
      if (p.grace > 0) p.grace -= dt;

      // Tiny thermal randomness so dots mix thoroughly top to bottom
      p.vx += (Math.random() - 0.5) * 0.22 * dt;
      p.vy += (Math.random() - 0.5) * 0.22 * dt;

      // Clamp speed
      const spd = Math.hypot(p.vx, p.vy);
      if (spd < 0.26) {
        const k = 0.26 / (spd || 0.001);
        p.vx *= k;
        p.vy *= k;
      } else if (spd > 0.92) {
        const k = 0.92 / spd;
        p.vx *= k;
        p.vy *= k;
      }

      p.nx += p.vx * dt;
      p.ny += p.vy * dt;

      if (p.nx < p.r) { p.nx = p.r; p.vx = Math.abs(p.vx); }
      if (p.nx > 1 - p.r) { p.nx = 1 - p.r; p.vx = -Math.abs(p.vx); }
      if (p.ny < p.r) { p.ny = p.r; p.vy = Math.abs(p.vy); }

      if (state.lidClosed || p.grace > 0) {
        // Strict sealed lid: NO dot can ever leave!
        if (p.ny > 1 - p.r) {
          p.ny = 1 - p.r;
          p.vy = -Math.abs(p.vy);
        }
      } else if (p.ny > 1.01) {
        // Unsealed box: dot escapes out the top opening!
        escapingDots.push({
          nx: p.nx,
          ny: p.ny,
          vx: p.vx * 0.75 + (Math.random() - 0.5) * 0.25,
          vy: Math.max(0.32, Math.abs(p.vy) * 0.75),
          r: p.r,
          color: p.color,
          alpha: 0.95
        });
        gasDots.splice(i, 1);
        state.gasEscaped += 1;
      }
    }

    for (let i = escapingDots.length - 1; i >= 0; i--) {
      const e = escapingDots[i];
      e.nx += e.vx * dt;
      e.ny += e.vy * dt;
      e.alpha -= dt * 0.55;
      if (e.alpha <= 0) escapingDots.splice(i, 1);
    }
  }

  function onTick(rawA) {
    if (destroyed) return;
    let dt = 0.016;
    if (typeof rawA === 'number') {
      if (rawA >= 0 && rawA < 1) {
        dt = rawA;
      } else if (rawA >= 1 && rawA <= 100) {
        dt = rawA / 1000;
      } else if (rawA > 100) {
        if (lastTickRaw !== null) dt = (rawA - lastTickRaw) / 1000;
        lastTickRaw = rawA;
      }
    } else {
      const now = performance.now();
      if (lastTickRaw !== null) dt = (now - lastTickRaw) / 1000;
      lastTickRaw = now;
    }
    dt = clamp(dt, 0, 0.05);
    update(dt);
    draw();
  }

  // Test hook API
  function setGasCount(targetCount) {
    const n = clamp(Math.round(Number(targetCount) || 0), 0, MAX_GAS_DOTS);
    gasDots = [];
    for (let i = 0; i < n; i++) {
      // Uniform grid-jitter distribution across full box height & width
      const cols = Math.ceil(Math.sqrt(n));
      const rows = Math.ceil(n / cols);
      const col = i % cols;
      const row = Math.floor(i / cols);
      gasDots.push({
        nx: clamp((col + 0.25 + Math.random() * 0.5) / cols, 0.08, 0.92),
        ny: clamp((row + 0.25 + Math.random() * 0.5) / rows, 0.08, 0.92),
        vx: (Math.random() - 0.5) * 0.72,
        vy: (Math.random() - 0.5) * 0.72,
        r: 0.038 + Math.random() * 0.012,
        color: GAS_COLORS[i % GAS_COLORS.length],
        grace: 0,
        ph: Math.random() * Math.PI * 2
      });
    }
    if (n > 0) state.gasSprayed = true;
  }

  const testApi = {
    setStep(n) {
      setStep(n);
    },
    setParam(key, value) {
      if (key === 'step') {
        setStep(value);
      } else if (key === 'phase' && (value === 'guess' || value === 'act' || value === 'result')) {
        state.steps[state.step].phase = value;
        mayaExpr = value === 'result' ? 'surprised' : 'curious';
        syncUI();
      } else if (key === 'guess') {
        state.steps[state.step].guess = value;
        if (value && state.steps[state.step].phase === 'guess') {
          state.steps[state.step].phase = 'act';
        }
        syncUI();
      } else if (key === 'blockIn') {
        state.blockIn = CONTAINERS.includes(value) ? value : null;
        snapBlockToState();
      } else if (key === 'juiceIn' && Array.isArray(value)) {
        state.juiceIn = value.filter((id) => CONTAINERS.includes(id));
        CONTAINERS.forEach((id) => {
          juiceFill[id] = state.juiceIn.includes(id) ? TARGET_JUICE_LEVEL[id] : 0;
        });
        snapCupToRest();
      } else if (key === 'lidClosed') {
        state.lidClosed = !!value;
        lidAngle = state.lidClosed ? 0 : 1;
        if (state.step === 3) updateLidButton();
      } else if (key === 'gasInside') {
        setGasCount(value);
      } else if (key === 'gasEscaped') {
        state.gasEscaped = Math.max(0, Math.round(Number(value) || 0));
      } else if (key === 'muted') {
        if (isMuted() !== !!value) toggleMute();
      }
      draw();
    },
    run() {
      runDemo();
    },
    state() {
      return {
        step: state.step,
        phase: state.steps[state.step].phase,
        guess: state.steps[state.step].guess,
        blockIn: state.blockIn,
        juiceIn: state.juiceIn.slice(),
        gasInside: gasDots.length,
        gasEscaped: state.gasEscaped,
        lidClosed: state.lidClosed
      };
    }
  };
  (window.__labs ||= {})['A1_states_containers'] = testApi;

  // Initialize poster mode or default step 1
  if (ctx && ctx.shot === 'poster') {
    state.step = 2;
    state.steps[2] = { phase: 'result', guess: 'bottle' };
    state.juiceIn = ['bowl', 'bottle', 'box'];
    CONTAINERS.forEach((id) => { juiceFill[id] = TARGET_JUICE_LEVEL[id]; });
    mayaExpr = 'surprised';
    resizeCanvas();
    syncUI();
    draw();
  } else {
    resizeCanvas();
    syncUI();
    draw();
  }

  const unsubTick = ctx.onTick(onTick);

  function reset() {
    resetStep(1);
    resetStep(2);
    resetStep(3);
    setStep(1);
    draw();
  }

  function destroy() {
    destroyed = true;
    ro.disconnect();
    if (typeof unsubTick === 'function') {
      try { unsubTick(); } catch (_e) {}
    }
    if (localAudioCtx) {
      try { localAudioCtx.close(); } catch (_e) {}
      localAudioCtx = null;
    }
    if (window.__labs && window.__labs['A1_states_containers'] === testApi) {
      delete window.__labs['A1_states_containers'];
    }
  }

  return { reset, destroy };
}
