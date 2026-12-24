export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--bd:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-soft:#e6f5f7;--accent:#f2a28a;--ok:#2e7d62;--warn:#c76b3f;--rad:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--bd);border-radius:var(--rad);padding:12px;max-width:800px;margin:0 auto;box-sizing:border-box;overflow-x:hidden;display:flex;flex-direction:column;gap:10px}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab .a3-topbar{display:flex;align-items:center;justify-content:space-between;gap:8px}.lab .ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1 1 auto;min-width:0}.lab .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap;padding-inline:4px}@media (max-width:559px){.lab .ck-ui-tab{font-size:13px}.lab .ck-ui-tabs{gap:2px}}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab .a3-stage{display:flex;flex-direction:column;gap:8px;width:100%;min-width:0}.lab .a3-canvas-wrap{width:100%;background:var(--card);border:1px solid var(--bd);border-radius:var(--rad);overflow:hidden;line-height:0}.lab .a3-canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer}.lab .a3-canvas:focus-visible{outline:3px solid var(--pri);outline-offset:-3px}.lab .a3-timeline{background:var(--card);border:1px solid var(--bd);border-radius:var(--rad);padding:10px 14px;display:flex;flex-direction:column;gap:6px}.lab .a3-timeline[hidden]{display:none}.lab .a3-tl-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:15px;font-weight:700}.lab .a3-tl-stage{background:var(--pri-soft);color:var(--pri);padding:2px 10px;border-radius:999px;font-size:15px;text-align:center}.lab .a3-slider-row{position:relative;display:flex;align-items:center;min-height:44px}.lab .a3-range{width:100%;height:44px;margin:0;appearance:none;-webkit-appearance:none;background:transparent;touch-action:none;cursor:pointer}.lab .a3-range:disabled{cursor:not-allowed;opacity:0.5}.lab .a3-range::-webkit-slider-runnable-track{height:12px;border-radius:999px;background:linear-gradient(90deg,#a7d7dc 0%,#5da9b1 55%,#f2a28a 100%);border:1px solid var(--bd)}.lab .a3-range::-webkit-slider-thumb{-webkit-appearance:none;width:34px;height:34px;margin-top:-12px;border-radius:50%;background:#ffffff;border:4px solid var(--pri);box-shadow:0 2px 6px rgba(31,52,54,0.24)}.lab .a3-range::-moz-range-track{height:12px;border-radius:999px;background:linear-gradient(90deg,#a7d7dc 0%,#5da9b1 55%,#f2a28a 100%);border:1px solid var(--bd)}.lab .a3-range::-moz-range-thumb{width:28px;height:28px;border-radius:50%;background:#ffffff;border:4px solid var(--pri);box-shadow:0 2px 6px rgba(31,52,54,0.24)}.lab .a3-tl-dots{display:flex;justify-content:space-between;padding:0 12px}.lab .a3-tl-dots span{width:8px;height:8px;border-radius:50%;background:var(--bd)}.lab .a3-tl-dots span.is-lit{background:var(--pri)}.lab .a3-bottom{display:grid;grid-template-columns:1fr;gap:10px}.lab .a3-msg-card,.lab .a3-ctrl-card{background:var(--card);border:1px solid var(--bd);border-radius:var(--rad);padding:12px;min-width:0}.lab .a3-msg-card{display:flex;flex-direction:column;gap:8px;font-size:16px;line-height:1.5}.lab .a3-prompt{font-weight:700;color:var(--ink)}.lab .a3-choices{display:flex;flex-wrap:wrap;gap:8px}.lab .a3-choices[hidden]{display:none}.lab .ck-ui-choice{flex:1 1 130px;min-height:46px;display:inline-flex;align-items:center;justify-content:center;text-align:center}.lab .a3-feedback{font-size:15px;color:var(--warn);font-weight:600}.lab .a3-feedback.is-ok{color:var(--ok)}.lab .a3-feedback[hidden],.lab .a3-textbook[hidden]{display:none}.lab .a3-textbook{background:var(--pri-soft);border-left:4px solid var(--pri);border-radius:8px;padding:8px 10px;font-size:15px;color:var(--ink)}.lab .a3-ctrl-card{display:flex;flex-direction:column;gap:8px}.lab .a3-ops,.lab .a3-secs{display:flex;flex-direction:column;gap:8px}.lab .a3-ops[hidden],.lab .a3-secs[hidden]{display:none}.lab .ck-ui-op,.lab .ck-ui-sec{width:100%;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-nav{margin-top:auto;display:flex;gap:8px;width:100%}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-height:44px;min-width:0;display:inline-flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap;padding-inline:8px}@media (min-width:560px){.lab{padding:14px}.lab .a3-bottom{grid-template-columns:minmax(0,1fr) 252px;align-items:stretch}}";
export const html = "<div class=\"lab\" data-lab=\"A3_baby_parent\"><div class=\"a3-topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 出生就像</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 長大才像</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 哪裡像？</button></div><button type=\"button\" class=\"ck-ui-icon a3-mute\" aria-label=\"靜音\" aria-pressed=\"false\">🔊</button></div><div class=\"a3-stage\"><div class=\"a3-canvas-wrap\"><canvas class=\"a3-canvas\" tabindex=\"0\" aria-label=\"誰是我的爸媽互動場景\"></canvas></div><div class=\"a3-timeline\" hidden><div class=\"a3-tl-head\"><span>寶寶</span><span class=\"a3-tl-stage\" aria-live=\"polite\">蝌蚪 · 毛毛蟲</span><span>長大</span></div><div class=\"a3-slider-row\"><input class=\"a3-range\" type=\"range\" min=\"0\" max=\"100\" step=\"1\" value=\"0\" aria-label=\"長大時間條\"></div><div class=\"a3-tl-dots\" aria-hidden=\"true\"><span data-th=\"0\"></span><span data-th=\"22\"></span><span data-th=\"46\"></span><span data-th=\"70\"></span><span data-th=\"92\"></span></div></div></div><div class=\"a3-bottom\"><div class=\"a3-msg-card\" aria-live=\"polite\"><div class=\"a3-prompt\"></div><div class=\"a3-choices\"></div><div class=\"a3-feedback\" hidden></div><div class=\"a3-textbook\" hidden></div></div><div class=\"a3-ctrl-card\"><div class=\"a3-ops\" hidden><button type=\"button\" class=\"ck-ui-op a3-demo\">示範</button></div><div class=\"a3-secs\" hidden><button type=\"button\" class=\"ck-ui-sec a3-retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\">下一步 →</button></div></div></div></div>";
const LAB_ID = 'A3_baby_parent';
const FONT = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
const PARENT_ORDER = ['fox', 'tortoise', 'owl'];
const BABY_ORDER = ['tortoise', 'owl', 'fox'];
const INSPECT_ORDER = ['eyes', 'feathers', 'size'];
const PARENT_NAME = { fox: '灰狐', tortoise: '沙漠陸龜', owl: '大雕鴞' };
const BABY_NAME = { fox: '小灰狐', tortoise: '小陸龜', owl: '貓頭鷹寶寶' };
const MATCH_TRAIT = { fox: '一樣的尖耳朵', tortoise: '一樣的殼', owl: '一樣的大眼睛' };
const INSPECT_INFO = {
  eyes: { text: '一樣：大大的黃眼睛', same: true },
  feathers: { text: '不一樣：寶寶是白白的絨毛', same: false },
  size: { text: '不一樣：寶寶比較小', same: false }
};
const STEP_META = {
  1: {
    q: '小陸龜的爸媽是誰？',
    ans: 'tortoise',
    choices: [
      { id: 'fox', label: '🦊 灰狐' },
      { id: 'tortoise', label: '🐢 沙漠陸龜' },
      { id: 'owl', label: '🦉 大雕鴞' }
    ],
    act: '把寶寶拖到爸媽旁邊，或先點寶寶再點爸媽！',
    okHead: '猜對了！是沙漠陸龜喔！',
    noHead: '答案是沙漠陸龜喔！',
    find: '這些寶寶一出生，就長得很像爸媽。',
    quote: '課本說：動物會從親代那裡獲得特徵。'
  },
  2: {
    q: '蝌蚪長大會變成誰？',
    ans: 'frog',
    choices: [
      { id: 'frog', label: '🐸 青蛙' },
      { id: 'butterfly', label: '🦋 蝴蝶' },
      { id: 'fish', label: '🐟 魚' }
    ],
    act: '拉動下面的「長大」時間條，看看牠們怎麼變！',
    okHead: '猜對了！蝌蚪會變成青蛙喔！',
    noHead: '答案是青蛙喔！蝌蚪會變成青蛙。',
    find: '有些寶寶一開始不像爸媽，長大就越來越像。',
    quote: '課本說：動物寶寶在成長過程中，會變得越來越像牠們的父母。'
  },
  3: {
    q: '貓頭鷹寶寶和爸媽，哪裡一樣？',
    ans: 'eyes',
    choices: [
      { id: 'eyes', label: '👀 大大的眼睛' },
      { id: 'feathers', label: '🎨 羽毛的顏色完全一樣' },
      { id: 'size', label: '📏 身體一樣大' }
    ],
    act: '點三個放大鏡圓點，找找哪裡像、哪裡不一樣！',
    okHead: '猜對了！是大大的眼睛喔！',
    noHead: '答案是大大的眼睛喔！',
    find: '寶寶和爸媽有些地方一樣，也有些地方不一樣。',
    quote: '課本說：牠們的外觀和行為大部分都會相同。'
  }
};

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }
function easeOut(t) { return 1 - Math.pow(1 - clamp(t, 0, 1), 3); }
function rRect(c, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rad, y);
  c.arcTo(x + w, y, x + w, y + h, rad);
  c.arcTo(x + w, y + h, x, y + h, rad);
  c.arcTo(x, y + h, x, y, rad);
  c.arcTo(x, y, x + w, y, rad);
  c.closePath();
}
function getTadpoleStage(g) {
  if (g < 0.22) return 'tadpole';
  if (g < 0.46) return 'hind_legs';
  if (g < 0.70) return 'front_legs';
  if (g < 0.90) return 'tail_shrinking';
  return 'frog';
}
function getCaterpillarStage(g) {
  if (g < 0.42) return 'caterpillar';
  if (g < 0.78) return 'chrysalis';
  return 'butterfly';
}
function getStageLabel(ts, cs) {
  const tMap = { tadpole: '蝌蚪', hind_legs: '長出後腿', front_legs: '長出前腿', tail_shrinking: '尾巴變短', frog: '小青蛙' };
  const cMap = { caterpillar: '毛毛蟲', chrysalis: '變成蛹', butterfly: '蝴蝶' };
  return tMap[ts] + ' · ' + cMap[cs];
}

export function mount(root, ctx = {}) {
  const signal = ctx.signal;
  const isPoster = ctx.shot === 'poster';
  const labEl = root.querySelector('.lab');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('.a3-mute');
  const canvasWrap = root.querySelector('.a3-canvas-wrap');
  const canvas = root.querySelector('.a3-canvas');
  const gCtx = canvas.getContext('2d');
  const timeline = root.querySelector('.a3-timeline');
  const tlStage = root.querySelector('.a3-tl-stage');
  const rangeEl = root.querySelector('.a3-range');
  const tlDots = Array.from(root.querySelectorAll('.a3-tl-dots span'));
  const promptEl = root.querySelector('.a3-prompt');
  const choicesEl = root.querySelector('.a3-choices');
  const feedbackEl = root.querySelector('.a3-feedback');
  const textbookEl = root.querySelector('.a3-textbook');
  const opsEl = root.querySelector('.a3-ops');
  const secsEl = root.querySelector('.a3-secs');
  const demoBtn = root.querySelector('.a3-demo');
  const retryBtn = root.querySelector('.a3-retry');
  const prevBtn = root.querySelector('.ck-ui-prev');
  const nextBtn = root.querySelector('.ck-ui-next');

  const mqReduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let reducedMotion = mqReduce ? mqReduce.matches : false;
  if (mqReduce && mqReduce.addEventListener) {
    mqReduce.addEventListener('change', (e) => { reducedMotion = e.matches; }, { signal });
  }

  let cw = 600, ch = 400, dpr = 1;
  let audioCtx = null;

  const st = {
    step: 1,
    phase: 'guess',
    guesses: { 1: null, 2: null, 3: null },
    matched: { fox: false, tortoise: false, owl: false },
    growth: 0,
    inspected: [],
    activeInspect: null,
    wrongMsg: '',
    wrongTimer: 0,
    selectedBaby: null,
    kbMode: false,
    kbBaby: 'tortoise',
    kbParent: 0,
    kbInspect: 0,
    muted: Boolean(ctx.audio && (ctx.audio.muted === true || ctx.audio.isMuted === true))
  };

  const anim = {
    t: isPoster ? 1.2 : 0,
    babies: {
      fox: { ox: 0, oy: 0, x: 0, y: 0, shake: 0, matchT: 0 },
      tortoise: { ox: 0, oy: 0, x: 0, y: 0, shake: 0, matchT: 0 },
      owl: { ox: 0, oy: 0, x: 0, y: 0, shake: 0, matchT: 0 }
    },
    drag: { key: null, pid: null, sx: 0, sy: 0, px: 0, py: 0, moved: false },
    hoverParent: null,
    sparkles: [],
    demo: { active: false, step: 0, timer: 0, idx: 0, queue: [] },
    prevTs: 'tadpole',
    prevCs: 'caterpillar',
    inspectZoom: 0
  };

  function playTone(freq, freqEnd, dur, type = 'sine', vol = 0.08, delay = 0) {
    if (st.muted || isPoster) return;
    const ext = ctx.audio;
    if (ext && (ext.muted === true || ext.isMuted === true)) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      const now = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (freqEnd && freqEnd !== freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + dur);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  function sfx(name) {
    if (st.muted || isPoster) return;
    if (name === 'pop') {
      playTone(290, 620, 0.12, 'sine', 0.1);
    } else if (name === 'error') {
      playTone(230, 175, 0.13, 'triangle', 0.07, 0);
      playTone(185, 145, 0.14, 'triangle', 0.06, 0.11);
    } else if (name === 'sparkle') {
      [523, 659, 784, 1046].forEach((f, i) => playTone(f, f * 1.03, 0.18, 'sine', 0.065, i * 0.07));
    } else if (name === 'chime') {
      playTone(587, 880, 0.18, 'sine', 0.07);
    } else if (name === 'tap') {
      playTone(340, 420, 0.06, 'sine', 0.05);
    } else if (name === 'morph') {
      playTone(400, 640, 0.16, 'triangle', 0.055);
    } else if (name === 'splash') {
      playTone(280, 560, 0.09, 'sine', 0.06);
      playTone(420, 740, 0.08, 'sine', 0.05, 0.05);
    }
  }

  function spawnSparkles(x, y, count = 10, color = '#ffd36b') {
    if (isPoster) return;
    const n = reducedMotion ? Math.min(4, count) : count;
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.4;
      const spd = reducedMotion ? 10 : 28 + Math.random() * 44;
      anim.sparkles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - (reducedMotion ? 0 : 18),
        life: 0,
        maxLife: reducedMotion ? 0.45 : 0.6 + Math.random() * 0.35,
        size: 4 + Math.random() * 4,
        color: i % 2 === 0 ? color : '#7ad3d9'
      });
    }
  }

  function updateCanvasSize() {
    const w = Math.max(280, Math.round(canvasWrap.clientWidth || 600));
    const aspect = w < 560 ? 1 : 1.5;
    const h = clamp(Math.round(w / aspect), 240, 480);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    if (w !== cw || h !== ch || canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      cw = w; ch = h;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = h + 'px';
      syncBabyHomes(true);
    }
  }

  function getStep1Layout() {
    const narrow = cw < 460;
    const pxs = [cw * 0.18, cw * 0.50, cw * 0.82];
    const py = ch * 0.295;
    const by = ch * 0.745;
    const pScale = clamp(cw / 620, 0.56, 1.04);
    const bScale = pScale * 0.76;
    const cardW = Math.min(138, cw * 0.282);
    const cardH = Math.min(114, ch * 0.295);
    const pairDx = clamp(cw * 0.068, 21, 46);
    const parents = {};
    PARENT_ORDER.forEach((k, i) => {
      parents[k] = { x: pxs[i], y: py, hitR: Math.max(40, cw * 0.13) };
    });
    const slots = {};
    BABY_ORDER.forEach((k, i) => {
      slots[k] = { x: pxs[i], y: by, w: cardW, h: cardH };
    });
    return { narrow, pxs, py, by, pScale, bScale, cardW, cardH, pairDx, parents, slots };
  }

  function getStep2Layout() {
    const s = clamp(Math.min(cw / 620, ch / 400), 0.58, 1.08);
    return {
      s,
      frogHome: { x: cw * 0.175, y: ch * 0.26 },
      fishHome: { x: cw * 0.50, y: ch * 0.24 },
      bflyHome: { x: cw * 0.825, y: ch * 0.24 },
      labelY: ch * 0.085,
      tadStart: { x: cw * 0.28, y: ch * 0.68 },
      tadRock: { x: cw * 0.20, y: ch * 0.42 },
      leafBase: { x: cw * 0.90, y: ch * 0.65 },
      leafTip: { x: cw * 0.63, y: ch * 0.56 },
      chrysalis: { x: cw * 0.75, y: ch * 0.66 }
    };
  }

  function getStep3Layout() {
    const perchY = ch * 0.75;
    const aScale = clamp(Math.min(cw * 0.0021, ch * 0.0029), 0.68, 1.18);
    const bScale = aScale * 0.67;
    const ax = cw * 0.255;
    const bx = cw * 0.745;
    const cx = cw * 0.50;
    const dots = [
      { id: 'eyes', x: cx, y: ch * 0.37, r: Math.max(18, Math.min(22, cw * 0.036)), hitR: 28 },
      { id: 'feathers', x: cx, y: ch * 0.545, r: Math.max(18, Math.min(22, cw * 0.036)), hitR: 28 },
      { id: 'size', x: cx, y: ch * 0.72, r: Math.max(18, Math.min(22, cw * 0.036)), hitR: 28 }
    ];
    return { perchY, aScale, bScale, ax, bx, cx, dots, bannerY: ch * 0.095 };
  }

  function syncBabyHomes(snap = false) {
    const L = getStep1Layout();
    BABY_ORDER.forEach((k) => {
      const b = anim.babies[k];
      const home = L.slots[k];
      b.ox = home.x;
      b.oy = home.y;
      if (snap && anim.drag.key !== k) {
        if (st.matched[k]) {
          b.x = L.parents[k].x + L.pairDx;
          b.y = L.parents[k].y + L.pScale * 14;
          b.matchT = 1;
        } else {
          b.x = home.x;
          b.y = home.y;
        }
      }
    });
  }

  function getFirstUnmatched() {
    return BABY_ORDER.find((k) => !st.matched[k]) || null;
  }

  function renderUI() {
    tabBtns.forEach((btn) => {
      const s = Number(btn.dataset.step);
      const act = s === st.step;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    prevBtn.disabled = st.step <= 1;
    nextBtn.disabled = st.step >= 3;
    muteBtn.textContent = st.muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', st.muted ? 'true' : 'false');
    muteBtn.setAttribute('aria-label', st.muted ? '開啟聲音' : '靜音');

    const meta = STEP_META[st.step];
    const inGuess = st.phase === 'guess';
    const inResult = st.phase === 'result';

    timeline.hidden = st.step !== 2;
    if (st.step === 2) {
      rangeEl.disabled = inGuess;
      const pct = Math.round(st.growth * 100);
      if (Number(rangeEl.value) !== pct) rangeEl.value = String(pct);
      const ts = getTadpoleStage(st.growth);
      const cs = getCaterpillarStage(st.growth);
      tlStage.textContent = getStageLabel(ts, cs);
      tlDots.forEach((d) => {
        d.classList.toggle('is-lit', pct >= Number(d.dataset.th));
      });
    }

    opsEl.hidden = inGuess;
    secsEl.hidden = inGuess;
    demoBtn.classList.toggle('is-on', anim.demo.active);

    if (inGuess) {
      promptEl.textContent = meta.q;
      choicesEl.hidden = false;
      choicesEl.innerHTML = '';
      meta.choices.forEach((chItem) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (st.guesses[st.step] === chItem.id ? ' is-selected' : '');
        b.textContent = chItem.label;
        b.addEventListener('click', () => handleGuess(chItem.id), { signal });
        choicesEl.appendChild(b);
      });
      feedbackEl.hidden = true;
      textbookEl.hidden = true;
    } else if (st.phase === 'act') {
      let msg = meta.act;
      if (st.step === 1) {
        const cnt = Object.values(st.matched).filter(Boolean).length;
        if (cnt > 0 && cnt < 3) msg = '很棒！繼續幫剩下的寶寶找爸媽。';
      } else if (st.step === 3 && st.inspected.length > 0 && st.inspected.length < 3) {
        msg = '再點剩下的放大鏡圓點看看！';
      }
      promptEl.textContent = msg;
      choicesEl.hidden = false;
      choicesEl.innerHTML = '';
      meta.choices.forEach((chItem) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (st.guesses[st.step] === chItem.id ? ' is-selected' : '');
        b.textContent = chItem.label;
        b.disabled = true;
        choicesEl.appendChild(b);
      });
      if (st.wrongMsg) {
        feedbackEl.hidden = false;
        feedbackEl.classList.remove('is-ok');
        feedbackEl.textContent = st.wrongMsg;
      } else {
        feedbackEl.hidden = true;
      }
      textbookEl.hidden = true;
    } else {
      const right = st.guesses[st.step] === meta.ans;
      promptEl.textContent = right ? meta.okHead : meta.noHead;
      choicesEl.hidden = true;
      feedbackEl.hidden = false;
      feedbackEl.classList.add('is-ok');
      feedbackEl.textContent = meta.find;
      textbookEl.hidden = false;
      textbookEl.textContent = meta.quote;
    }
  }

  function handleGuess(choiceId) {
    if (st.phase !== 'guess') return;
    st.guesses[st.step] = choiceId;
    st.phase = 'act';
    st.wrongMsg = '';
    st.kbBaby = getFirstUnmatched() || 'tortoise';
    sfx('tap');
    renderUI();
  }

  function cancelDemo() {
    if (anim.demo.active) {
      anim.demo.active = false;
      demoBtn.classList.remove('is-on');
    }
  }

  function setStep(n, keepGuess = false) {
    const s = clamp(Math.round(Number(n) || 1), 1, 3);
    cancelDemo();
    st.step = s;
    st.wrongMsg = '';
    st.wrongTimer = 0;
    st.selectedBaby = null;
    anim.drag.key = null;
    anim.hoverParent = null;
    if (!keepGuess) {
      if (s === 1) {
        const allM = st.matched.fox && st.matched.tortoise && st.matched.owl;
        st.phase = allM ? 'result' : (st.guesses[1] ? 'act' : 'guess');
      } else if (s === 2) {
        st.phase = st.growth >= 0.96 ? 'result' : (st.guesses[2] ? 'act' : 'guess');
      } else {
        st.phase = st.inspected.length >= 3 ? 'result' : (st.guesses[3] ? 'act' : 'guess');
      }
    }
    syncBabyHomes(true);
    renderUI();
  }

  function retryCurrentStep() {
    cancelDemo();
    st.wrongMsg = '';
    st.wrongTimer = 0;
    st.selectedBaby = null;
    anim.drag.key = null;
    anim.hoverParent = null;
    st.guesses[st.step] = null;
    st.phase = 'guess';
    if (st.step === 1) {
      st.matched = { fox: false, tortoise: false, owl: false };
      PARENT_ORDER.forEach((k) => { anim.babies[k].matchT = 0; anim.babies[k].shake = 0; });
      syncBabyHomes(true);
      st.kbBaby = 'tortoise';
    } else if (st.step === 2) {
      st.growth = 0;
      anim.prevTs = 'tadpole';
      anim.prevCs = 'caterpillar';
    } else if (st.step === 3) {
      st.inspected = [];
      st.activeInspect = null;
      anim.inspectZoom = 0;
      st.kbInspect = 0;
    }
    sfx('tap');
    renderUI();
  }

  function tryMatch(babyKey, parentKey) {
    if (!babyKey || !parentKey || st.matched[babyKey]) return false;
    const L = getStep1Layout();
    if (babyKey === parentKey) {
      st.matched[babyKey] = true;
      st.selectedBaby = null;
      st.wrongMsg = '';
      st.kbBaby = getFirstUnmatched() || babyKey;
      anim.babies[babyKey].shake = 0;
      sfx('pop');
      spawnSparkles(L.parents[parentKey].x + L.pairDx * 0.5, L.parents[parentKey].y, 12);
      if (st.matched.fox && st.matched.tortoise && st.matched.owl) {
        st.phase = 'result';
        cancelDemo();
        sfx('sparkle');
      }
      renderUI();
      return true;
    }
    anim.babies[babyKey].shake = 1;
    st.wrongMsg = '特徵不一樣喔，再找找看！';
    st.wrongTimer = 2.4;
    sfx('error');
    renderUI();
    return false;
  }

  function setGrowth(val, silent = false) {
    const g = clamp(Number(val) || 0, 0, 1);
    st.growth = g;
    const ts = getTadpoleStage(g);
    const cs = getCaterpillarStage(g);
    if (!silent && (ts !== anim.prevTs || cs !== anim.prevCs)) {
      if (ts === 'frog' || cs === 'butterfly') {
        sfx('splash');
      } else {
        sfx('morph');
      }
      const L = getStep2Layout();
      if (ts !== anim.prevTs) spawnSparkles(L.tadStart.x, L.tadStart.y - 10, 6, '#7ad3d9');
      if (cs !== anim.prevCs) spawnSparkles(L.chrysalis.x, L.chrysalis.y, 6, '#ffd36b');
    }
    anim.prevTs = ts;
    anim.prevCs = cs;
    if (g >= 0.96 && st.phase !== 'result') {
      st.phase = 'result';
      cancelDemo();
      if (!silent) {
        const L = getStep2Layout();
        sfx('sparkle');
        spawnSparkles(L.frogHome.x + cw * 0.04, L.frogHome.y, 12);
        spawnSparkles(L.bflyHome.x - cw * 0.04, L.bflyHome.y, 12);
      }
    }
    renderUI();
  }

  function inspectPart(partId, silent = false) {
    if (!INSPECT_INFO[partId]) return;
    st.activeInspect = partId;
    anim.inspectZoom = 0;
    if (!st.inspected.includes(partId)) {
      st.inspected.push(partId);
    }
    const L = getStep3Layout();
    const dot = L.dots.find((d) => d.id === partId);
    if (!silent) {
      sfx('chime');
      if (dot) spawnSparkles(dot.x, dot.y, 8, INSPECT_INFO[partId].same ? '#7ad3d9' : '#f2a28a');
    }
    if (st.inspected.length >= 3 && st.phase !== 'result') {
      st.phase = 'result';
      cancelDemo();
      if (!silent) sfx('sparkle');
    }
    renderUI();
  }

  function runDemo() {
    if (st.phase === 'guess') {
      st.guesses[st.step] = STEP_META[st.step].ans;
      st.phase = 'act';
    }
    anim.demo.active = true;
    anim.demo.step = st.step;
    anim.demo.timer = 0.05;
    if (st.step === 1) {
      let rem = BABY_ORDER.filter((k) => !st.matched[k]);
      if (rem.length === 0) {
        st.matched = { fox: false, tortoise: false, owl: false };
        PARENT_ORDER.forEach((k) => { anim.babies[k].matchT = 0; });
        syncBabyHomes(true);
        st.phase = 'act';
        rem = [...BABY_ORDER];
      }
      anim.demo.queue = rem;
      anim.demo.idx = 0;
    } else if (st.step === 2) {
      if (st.growth >= 0.96) {
        st.growth = 0;
        anim.prevTs = 'tadpole';
        anim.prevCs = 'caterpillar';
        st.phase = 'act';
      }
    } else if (st.step === 3) {
      let rem = INSPECT_ORDER.filter((id) => !st.inspected.includes(id));
      if (rem.length === 0) {
        st.inspected = [];
        st.activeInspect = null;
        st.phase = 'act';
        rem = [...INSPECT_ORDER];
      }
      anim.demo.queue = rem;
      anim.demo.idx = 0;
    }
    renderUI();
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function hitStep1Baby(x, y) {
    const L = getStep1Layout();
    for (let i = BABY_ORDER.length - 1; i >= 0; i--) {
      const k = BABY_ORDER[i];
      if (st.matched[k]) continue;
      const b = anim.babies[k];
      if (Math.abs(x - b.x) <= L.cardW * 0.56 && Math.abs(y - b.y) <= L.cardH * 0.56) {
        return k;
      }
    }
    return null;
  }

  function hitStep1Parent(x, y) {
    const L = getStep1Layout();
    let best = null, bestD = Infinity;
    PARENT_ORDER.forEach((k) => {
      const p = L.parents[k];
      const d = Math.hypot(x - p.x, y - p.y);
      if (d <= p.hitR && d < bestD) { best = k; bestD = d; }
    });
    return best;
  }

  function onPointerDown(e) {
    if (st.phase === 'guess') return;
    st.kbMode = false;
    const { x, y } = getPos(e);
    if (st.step === 1) {
      cancelDemo();
      const bKey = hitStep1Baby(x, y);
      if (bKey) {
        anim.drag = { key: bKey, pid: e.pointerId, sx: x, sy: y, px: x, py: y, moved: false };
        if (canvas.setPointerCapture) {
          try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        }
        return;
      }
      const pKey = hitStep1Parent(x, y);
      if (pKey && st.selectedBaby) {
        tryMatch(st.selectedBaby, pKey);
        return;
      }
      st.selectedBaby = null;
    } else if (st.step === 3) {
      cancelDemo();
      const L = getStep3Layout();
      for (const d of L.dots) {
        if (Math.hypot(x - d.x, y - d.y) <= d.hitR) {
          inspectPart(d.id);
          return;
        }
      }
      // Also allow tapping near owl eyes, chest, or bottom feet for friendly kid hitboxes
      if (y > ch * 0.25 && y < ch * 0.45 && (Math.abs(x - L.ax) < 48 || Math.abs(x - L.bx) < 38)) {
        inspectPart('eyes');
      }
    }
  }

  function onPointerMove(e) {
    if (st.step !== 1 || !anim.drag.key || anim.drag.pid !== e.pointerId) return;
    const { x, y } = getPos(e);
    if (Math.hypot(x - anim.drag.sx, y - anim.drag.sy) > 6) {
      anim.drag.moved = true;
    }
    anim.drag.px = clamp(x, 24, cw - 24);
    anim.drag.py = clamp(y, 24, ch - 24);
    if (anim.drag.moved) {
      anim.hoverParent = hitStep1Parent(x, y);
    }
  }

  function onPointerUp(e) {
    if (st.step !== 1 || !anim.drag.key || anim.drag.pid !== e.pointerId) return;
    const d = anim.drag;
    if (canvas.releasePointerCapture) {
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    const { x, y } = getPos(e);
    const key = d.key;
    anim.drag = { key: null, pid: null, sx: 0, sy: 0, px: 0, py: 0, moved: false };
    anim.hoverParent = null;
    if (d.moved) {
      const pKey = hitStep1Parent(x, y);
      if (pKey) tryMatch(key, pKey);
    } else {
      st.selectedBaby = st.selectedBaby === key ? null : key;
      sfx('tap');
    }
  }

  function onKeyDown(e) {
    const tag = e.target && e.target.tagName;
    if (e.code === 'Space' && tag !== 'BUTTON' && st.phase !== 'guess') {
      e.preventDefault();
      runDemo();
      return;
    }
    if (st.phase === 'guess') return;

    if (st.step === 2) {
      if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && tag !== 'INPUT') {
        e.preventDefault();
        cancelDemo();
        const delta = e.key === 'ArrowRight' ? 0.08 : -0.08;
        setGrowth(st.growth + delta);
      }
      return;
    }

    if (e.target !== canvas) return;

    if (st.step === 1) {
      const rem = BABY_ORDER.filter((k) => !st.matched[k]);
      if (e.key === 'Tab' && rem.length > 0) {
        st.kbMode = true;
        if (!rem.includes(st.kbBaby)) {
          e.preventDefault();
          st.kbBaby = rem[0];
          st.selectedBaby = st.kbBaby;
        } else {
          const idx = rem.indexOf(st.kbBaby);
          if (!e.shiftKey && idx < rem.length - 1) {
            e.preventDefault();
            st.kbBaby = rem[idx + 1];
            st.selectedBaby = st.kbBaby;
          } else if (e.shiftKey && idx > 0) {
            e.preventDefault();
            st.kbBaby = rem[idx - 1];
            st.selectedBaby = st.kbBaby;
          }
        }
        sfx('tap');
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        st.kbMode = true;
        if (!rem.includes(st.kbBaby) && rem.length > 0) st.kbBaby = rem[0];
        st.kbParent = (st.kbParent + (e.key === 'ArrowRight' ? 1 : 2)) % 3;
        sfx('tap');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        st.kbMode = true;
        const bKey = rem.includes(st.kbBaby) ? st.kbBaby : rem[0];
        if (bKey) tryMatch(bKey, PARENT_ORDER[st.kbParent]);
      }
    } else if (st.step === 3) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'Tab') {
        e.preventDefault();
        st.kbMode = true;
        st.kbInspect = (st.kbInspect + 1) % 3;
        sfx('tap');
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        st.kbMode = true;
        st.kbInspect = (st.kbInspect + 2) % 3;
        sfx('tap');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        st.kbMode = true;
        inspectPart(INSPECT_ORDER[st.kbInspect]);
      }
    }
  }

  // ---------- Picture-Book Drawing Helpers ----------
  function drawPill(c, text, x, y, opts = {}) {
    const fs = Math.max(15, opts.fontSize || 15);
    c.save();
    c.font = `700 ${fs}px ${FONT}`;
    const padX = opts.padX || 10;
    const h = fs + 11;
    const w = c.measureText(text).width + padX * 2;
    const cx = clamp(x, w / 2 + 5, cw - w / 2 - 5);
    const cy = clamp(y, h / 2 + 4, ch - h / 2 - 4);
    rRect(c, cx - w / 2, cy - h / 2, w, h, h / 2);
    c.fillStyle = opts.bg || 'rgba(255,255,255,0.95)';
    c.fill();
    c.lineWidth = opts.bw || 2;
    c.strokeStyle = opts.bd || '#1f555c';
    c.stroke();
    c.fillStyle = opts.fg || '#1f3436';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(text, cx, cy + 0.5);
    c.restore();
  }

  function drawSaguaro(c, x, y, s, sway) {
    c.save();
    c.translate(x, y);
    c.rotate(sway * 0.015);
    c.scale(s, s);
    c.fillStyle = '#85a980';
    c.strokeStyle = '#62825e';
    c.lineWidth = 2;
    // Trunk
    rRect(c, -11, -78, 22, 82, 11);
    c.fill(); c.stroke();
    // Left arm
    c.beginPath();
    c.moveTo(-10, -34);
    c.quadraticCurveTo(-30, -34, -30, -56);
    c.lineTo(-30, -63);
    c.arc(-23, -63, 7, Math.PI, 0, false);
    c.lineTo(-16, -50);
    c.quadraticCurveTo(-16, -45, -10, -45);
    c.closePath();
    c.fill(); c.stroke();
    // Right arm
    c.beginPath();
    c.moveTo(10, -46);
    c.quadraticCurveTo(28, -46, 28, -68);
    c.lineTo(28, -74);
    c.arc(21, -74, 7, 0, Math.PI, true);
    c.lineTo(14, -60);
    c.quadraticCurveTo(14, -56, 10, -56);
    c.closePath();
    c.fill(); c.stroke();
    // Gentle highlight pleat
    c.strokeStyle = 'rgba(220,242,214,0.65)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-4, -70); c.lineTo(-4, -6);
    c.moveTo(4, -68); c.lineTo(4, -6);
    c.stroke();
    c.restore();
  }

  function drawCloud(c, x, y, s) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.fillStyle = 'rgba(255,255,255,0.82)';
    c.beginPath();
    c.arc(-20, 4, 15, 0, Math.PI * 2);
    c.arc(0, -4, 21, 0, Math.PI * 2);
    c.arc(22, 4, 14, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawDesertYard(c, mode) {
    const t = anim.t;
    const sky = c.createLinearGradient(0, 0, 0, ch * 0.56);
    sky.addColorStop(0, '#c8e9ed');
    sky.addColorStop(0.65, '#e8f5f3');
    sky.addColorStop(1, '#fcf2df');
    c.fillStyle = sky;
    c.fillRect(0, 0, cw, ch);

    // Soft sun glow
    const sunX = cw * 0.87, sunY = ch * 0.14;
    const sg = c.createRadialGradient(sunX, sunY, 4, sunX, sunY, 64);
    sg.addColorStop(0, 'rgba(255,244,196,0.92)');
    sg.addColorStop(1, 'rgba(255,244,196,0)');
    c.fillStyle = sg;
    c.beginPath(); c.arc(sunX, sunY, 64, 0, Math.PI * 2); c.fill();

    // Drifting clouds
    const drift = (t * 9) % (cw + 160);
    drawCloud(c, ((cw * 0.2 + drift) % (cw + 160)) - 80, ch * 0.14, 0.9);
    drawCloud(c, ((cw * 0.68 + drift * 0.7) % (cw + 160)) - 80, ch * 0.20, 0.72);

    // Distant Sonoran mesas
    c.fillStyle = '#e7d5c5';
    c.beginPath();
    c.moveTo(0, ch * 0.45);
    c.lineTo(cw * 0.1, ch * 0.35);
    c.lineTo(cw * 0.24, ch * 0.35);
    c.lineTo(cw * 0.32, ch * 0.44);
    c.lineTo(cw * 0.62, ch * 0.41);
    c.lineTo(cw * 0.71, ch * 0.31);
    c.lineTo(cw * 0.86, ch * 0.31);
    c.lineTo(cw, ch * 0.42);
    c.lineTo(cw, ch);
    c.lineTo(0, ch);
    c.closePath();
    c.fill();

    // Background saguaros (pale so animals pop)
    const sway = Math.sin(t * 1.1);
    c.globalAlpha = mode === 3 ? 0.42 : 0.68;
    drawSaguaro(c, cw * 0.09, ch * 0.46, clamp(ch / 560, 0.46, 0.76), sway);
    drawSaguaro(c, cw * 0.91, ch * 0.47, clamp(ch / 520, 0.50, 0.80), -sway);
    if (mode === 1) {
      drawSaguaro(c, cw * 0.36, ch * 0.45, clamp(ch / 700, 0.35, 0.58), sway * 0.7);
    }
    c.globalAlpha = 1;

    // Ground sand
    const sand = c.createLinearGradient(0, ch * 0.42, 0, ch);
    sand.addColorStop(0, '#f5e1be');
    sand.addColorStop(1, '#e8ca9c');
    c.fillStyle = sand;
    c.fillRect(0, ch * 0.43, cw, ch * 0.57);

    // Rescue center wooden fence
    if (mode !== 3) {
      const fy = ch * 0.44;
      c.fillStyle = '#cfa982';
      c.strokeStyle = '#ad845d';
      c.lineWidth = 1.5;
      rRect(c, 0, fy - 12, cw, 7, 3); c.fill(); c.stroke();
      rRect(c, 0, fy + 2, cw, 7, 3); c.fill(); c.stroke();
      const posts = 6;
      for (let i = 0; i <= posts; i++) {
        const px = (cw / posts) * i;
        rRect(c, px - 4, fy - 20, 8, 36, 3);
        c.fill(); c.stroke();
      }
    }

    // Subtle sand ripples & pebbles
    c.strokeStyle = 'rgba(181,139,88,0.22)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(cw * 0.08, ch * 0.54); c.quadraticCurveTo(cw * 0.3, ch * 0.52, cw * 0.5, ch * 0.55);
    c.moveTo(cw * 0.62, ch * 0.90); c.quadraticCurveTo(cw * 0.8, ch * 0.88, cw * 0.94, ch * 0.92);
    c.stroke();
  }

  function drawFox(c, x, y, s, baby, blink, shakeX = 0) {
    c.save();
    const breath = 1 + Math.sin(anim.t * 2.2 + (baby ? 1.5 : 0)) * 0.018;
    c.translate(x + shakeX, y);
    c.scale(s, s * breath);
    // Soft shadow
    c.fillStyle = 'rgba(84,56,30,0.16)';
    c.beginPath(); c.ellipse(0, 38, baby ? 26 : 33, 8, 0, 0, Math.PI * 2); c.fill();
    // Bushy gray-rufous tail with black tip
    c.save();
    c.rotate(Math.sin(anim.t * 2.6 + (baby ? 2 : 0)) * 0.05);
    c.fillStyle = '#9aa1a6';
    c.strokeStyle = '#53585c';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(14, 24);
    c.quadraticCurveTo(46, 20, 44, -6);
    c.quadraticCurveTo(32, 0, 20, 14);
    c.closePath();
    c.fill(); c.stroke();
    // Black tail tip
    c.fillStyle = '#33393d';
    c.beginPath();
    c.moveTo(39, 4); c.quadraticCurveTo(45, -2, 44, -6); c.quadraticCurveTo(36, -3, 33, 2); c.closePath();
    c.fill();
    c.restore();
    // Body
    c.fillStyle = baby ? '#aeb4b8' : '#8d9499';
    c.strokeStyle = '#53585c';
    c.lineWidth = 2;
    c.beginPath(); c.ellipse(0, 18, 22, 21, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    // Rufous flanks (gray fox signature!)
    c.fillStyle = baby ? '#dfa078' : '#c97b50';
    c.beginPath(); c.ellipse(-12, 22, 9, 13, 0.25, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(12, 22, 9, 13, -0.25, 0, Math.PI * 2); c.fill();
    // White chest bib
    c.fillStyle = '#fcfaf5';
    c.beginPath(); c.ellipse(0, 22, 11, 14, 0, 0, Math.PI * 2); c.fill();
    // Cute paws
    c.fillStyle = '#c97b50';
    rRect(c, -14, 30, 9, 10, 4); c.fill(); c.stroke();
    rRect(c, 5, 30, 9, 10, 4); c.fill(); c.stroke();
    // Large pointed ears
    const eH = baby ? 34 : 30;
    const drawEar = (dir) => {
      c.save();
      c.translate(dir * 13, -15);
      c.rotate(dir * 0.2);
      c.fillStyle = baby ? '#9fa6ab' : '#7f878c';
      c.beginPath();
      c.moveTo(-10, 10); c.lineTo(0, -eH); c.lineTo(10, 10); c.closePath();
      c.fill(); c.stroke();
      c.fillStyle = '#f2d3be';
      c.beginPath();
      c.moveTo(-5, 8); c.lineTo(0, -eH + 8); c.lineTo(5, 8); c.closePath();
      c.fill();
      c.restore();
    };
    drawEar(-1); drawEar(1);
    // Head
    const hr = baby ? 25 : 22;
    c.fillStyle = baby ? '#aeb5b9' : '#8d9499';
    c.beginPath(); c.ellipse(0, -6, hr, hr * 0.86, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    // Rufous cheek collar
    c.fillStyle = baby ? '#e5ab84' : '#cf8358';
    c.beginPath(); c.ellipse(-14, 2, 10, 7, 0.2, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(14, 2, 10, 7, -0.2, 0, Math.PI * 2); c.fill();
    // Cream muzzle cheeks
    c.fillStyle = '#fffdf8';
    c.beginPath();
    c.moveTo(0, -10);
    c.quadraticCurveTo(18, -2, 20, 6);
    c.quadraticCurveTo(0, 15, -20, 6);
    c.quadraticCurveTo(-18, -2, 0, -10);
    c.fill();
    // Eyes
    [-8.5, 8.5].forEach((ex) => {
      if (blink) {
        c.strokeStyle = '#2b3236'; c.lineWidth = 2.4;
        c.beginPath(); c.moveTo(ex - 4, -7); c.lineTo(ex + 4, -7); c.stroke();
      } else {
        c.fillStyle = '#23282b';
        c.beginPath(); c.arc(ex, -7, baby ? 4.4 : 3.7, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fff';
        c.beginPath(); c.arc(ex - 1.3, -8.3, 1.4, 0, Math.PI * 2); c.fill();
      }
    });
    // Nose & smile
    c.fillStyle = '#2c2f33';
    c.beginPath(); c.ellipse(0, 1.5, 4, 2.8, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#4a4f54'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(0, 4); c.quadraticCurveTo(-4, 8, -7, 6); c.moveTo(0, 4); c.quadraticCurveTo(4, 8, 7, 6); c.stroke();
    c.restore();
  }

  function drawTortoise(c, x, y, s, baby, blink, shakeX = 0) {
    c.save();
    const bob = Math.sin(anim.t * 1.6 + (baby ? 1.2 : 0)) * 1.2;
    c.translate(x + shakeX, y + bob);
    c.scale(s, s);
    // Shadow
    c.fillStyle = 'rgba(84,56,30,0.16)';
    c.beginPath(); c.ellipse(0, 32, baby ? 28 : 38, 8, 0, 0, Math.PI * 2); c.fill();
    // Legs
    c.fillStyle = baby ? '#b8a07a' : '#9c8663';
    c.strokeStyle = '#5c4d35';
    c.lineWidth = 2;
    rRect(c, -26, 16, 13, 16, 5); c.fill(); c.stroke();
    rRect(c, 13, 16, 13, 16, 5); c.fill(); c.stroke();
    // Shell dome
    const sw = baby ? 30 : 38, sh = baby ? 28 : 33;
    const sg = c.createRadialGradient(-8, -10, 4, 0, 4, sw + 8);
    sg.addColorStop(0, baby ? '#cda972' : '#ab8654');
    sg.addColorStop(1, baby ? '#87673c' : '#634c2e');
    c.fillStyle = sg;
    c.beginPath();
    c.moveTo(-sw, 18);
    c.bezierCurveTo(-sw, -sh, sw, -sh, sw, 18);
    c.closePath();
    c.fill(); c.stroke();
    // Scute hexagonal markings
    c.strokeStyle = '#e5cf9e';
    c.lineWidth = 1.8;
    const scutes = [[-13, 4], [0, -10], [13, 4], [-5, 11], [6, 11]];
    scutes.forEach(([sx, sy]) => {
      c.beginPath();
      c.ellipse(sx * (baby ? 0.8 : 1), sy * (baby ? 0.85 : 1), baby ? 6 : 8, baby ? 5 : 6.5, 0, 0, Math.PI * 2);
      c.stroke();
    });
    // Bottom rim
    c.fillStyle = '#d9c091';
    rRect(c, -sw - 1, 14, (sw + 1) * 2, 8, 4); c.fill(); c.stroke();
    // Head
    c.fillStyle = baby ? '#bca37c' : '#9c8663';
    c.beginPath(); c.ellipse(-sw + 3, 10, baby ? 14 : 13, baby ? 12 : 11, 0.1, 0, Math.PI * 2); c.fill(); c.stroke();
    const ex = -sw - 2, ey = 7;
    if (blink) {
      c.strokeStyle = '#332a1d'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(ex - 3, ey); c.lineTo(ex + 3, ey); c.stroke();
    } else {
      c.fillStyle = '#241e16';
      c.beginPath(); c.arc(ex, ey, baby ? 3.8 : 3.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff';
      c.beginPath(); c.arc(ex - 1, ey - 1.2, 1.2, 0, Math.PI * 2); c.fill();
    }
    // Gentle smile
    c.strokeStyle = '#5c4d35'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(-sw - 1, 13, 6, 0.2, 1.2); c.stroke();
    c.restore();
  }

  function drawOwlFeathersPattern(c, x, y, w, h, baby) {
    if (baby) {
      // Fluffy cream-white mottled down tufts
      c.fillStyle = '#f8f5ee';
      c.fillRect(x, y, w, h);
      c.strokeStyle = '#cfc5b4';
      c.lineWidth = 1.6;
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
          const px = x + (col + (row % 2 ? 0.5 : 0)) * (w / 4);
          const py = y + row * (h / 4.2);
          c.fillStyle = (row + col) % 3 === 0 ? '#d8cfc0' : '#ede7dc';
          c.beginPath(); c.arc(px, py, 6, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.moveTo(px - 5, py + 2); c.quadraticCurveTo(px, py + 6, px + 5, py + 2); c.stroke();
        }
      }
    } else {
      // Adult warm tawny-brown barred plumage
      c.fillStyle = '#8b684d';
      c.fillRect(x, y, w, h);
      for (let row = 0; row < 6; row++) {
        const py = y + row * (h / 5);
        c.fillStyle = row % 2 === 0 ? '#c8a582' : '#634631';
        c.fillRect(x, py, w, h / 11);
        c.strokeStyle = '#4e3524';
        c.lineWidth = 1.8;
        c.beginPath();
        for (let cx = x; cx < x + w; cx += 12) {
          c.moveTo(cx, py + 3); c.quadraticCurveTo(cx + 6, py + 7, cx + 12, py + 3);
        }
        c.stroke();
      }
    }
  }

  function drawOwlEye(c, x, y, r, blink) {
    if (blink) {
      c.strokeStyle = '#3b2c20'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(x - r * 0.85, y); c.lineTo(x + r * 0.85, y); c.stroke();
      return;
    }
    const g = c.createRadialGradient(x - r * 0.2, y - r * 0.2, r * 0.1, x, y, r);
    g.addColorStop(0, '#ffe86b');
    g.addColorStop(0.8, '#f0b62b');
    g.addColorStop(1, '#c98212');
    c.fillStyle = g;
    c.strokeStyle = '#3d2c1e';
    c.lineWidth = Math.max(1.5, r * 0.16);
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#1b1d20';
    c.beginPath(); c.arc(x, y, r * 0.56, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(x - r * 0.24, y - r * 0.24, r * 0.22, 0, Math.PI * 2); c.fill();
  }

  function drawOwl(c, x, y, s, baby, blink, shakeX = 0, standMode = false) {
    c.save();
    const breath = 1 + Math.sin(anim.t * 1.9 + (baby ? 2.4 : 0)) * 0.015;
    c.translate(x + shakeX, y);
    c.scale(s, s * breath);
    // Feet anchored at y = 36 when standMode, or 0 offset when perched on branch
    const footY = standMode ? 0 : 36;
    const baseY = standMode ? -36 : 0;
    c.translate(0, baseY);

    if (!standMode) {
      c.fillStyle = 'rgba(84,56,30,0.16)';
      c.beginPath(); c.ellipse(0, 38, 26, 7, 0, 0, Math.PI * 2); c.fill();
    }
    // Talons
    c.fillStyle = baby ? '#dfd7cb' : '#c9b394';
    c.strokeStyle = '#4c3a2b';
    c.lineWidth = 2;
    [-11, 11].forEach((tx) => {
      c.beginPath();
      c.ellipse(tx, 34, 7, 4.5, 0, 0, Math.PI * 2);
      c.fill(); c.stroke();
      [-3, 0, 3].forEach((dx) => {
        c.beginPath(); c.moveTo(tx + dx, 36); c.lineTo(tx + dx * 1.3, 41); c.stroke();
      });
    });

    if (baby) {
      // Fluffy scruffy cottony silhouette for owlet
      c.fillStyle = '#f7f4ec';
      c.strokeStyle = '#998f81';
      c.lineWidth = 2;
      c.beginPath();
      const bumps = 14;
      for (let i = 0; i <= bumps; i++) {
        const a = (Math.PI * 2 * i) / bumps;
        const rr = 28 + (i % 2 === 0 ? 3.5 : -1);
        const bx = Math.cos(a) * rr * 1.04;
        const by = 6 + Math.sin(a) * rr * 1.06;
        if (i === 0) c.moveTo(bx, by);
        else c.quadraticCurveTo(Math.cos(a - 0.22) * (rr + 4), 6 + Math.sin(a - 0.22) * (rr + 4), bx, by);
      }
      c.closePath();
      c.fill(); c.stroke();
      // Mottled brown-gray down tufts
      c.fillStyle = '#cfc5b4';
      [[-15, 16, 6], [14, 15, 6], [0, 22, 8], [-11, 3, 5], [12, 4, 5], [-4, 14, 6]].forEach(([dx, dy, dr]) => {
        c.beginPath(); c.ellipse(dx, dy, dr * 1.2, dr * 0.75, 0.2, 0, Math.PI * 2); c.fill();
      });
      // Soft folded fuzzy wings
      c.fillStyle = '#d9cfc0';
      c.beginPath(); c.ellipse(-25, 10, 7, 17, 0.16, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(25, 10, 7, 17, -0.16, 0, Math.PI * 2); c.fill(); c.stroke();
      // Fluffy head
      c.fillStyle = '#faf7f0';
      c.beginPath(); c.ellipse(0, -17, 27, 23, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      // Tiny developing ear-tuft bumps
      c.fillStyle = '#dad0c1';
      c.beginPath(); c.moveTo(-21, -30); c.lineTo(-27, -40); c.lineTo(-10, -35); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(21, -30); c.lineTo(27, -40); c.lineTo(10, -35); c.closePath(); c.fill(); c.stroke();
      // Soft facial mask
      c.fillStyle = '#dfd6c7';
      c.beginPath(); c.ellipse(-10, -17, 12, 11, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(10, -17, 12, 11, 0, 0, Math.PI * 2); c.fill();
    } else {
      // Adult Great Horned Owl: mottled tawny-brown body
      c.fillStyle = '#8b684d';
      c.strokeStyle = '#4e3524';
      c.lineWidth = 2;
      c.beginPath(); c.ellipse(0, 6, 28, 30, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      // Chest barred feathers
      c.save();
      c.beginPath(); c.ellipse(0, 10, 22, 22, 0, 0, Math.PI * 2); c.clip();
      drawOwlFeathersPattern(c, -26, -16, 52, 52, false);
      c.restore();
      // White throat bib
      c.fillStyle = '#fffcf5';
      c.beginPath(); c.ellipse(0, -1, 14, 7, 0, 0, Math.PI * 2); c.fill();
      // Folded wings
      c.fillStyle = '#6f4e37';
      c.beginPath(); c.ellipse(-25, 8, 8, 22, 0.14, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(25, 8, 8, 22, -0.14, 0, Math.PI * 2); c.fill(); c.stroke();
      // Ear tufts ("horns")
      c.fillStyle = '#5f412b';
      c.beginPath(); c.moveTo(-18, -32); c.lineTo(-29, -54); c.lineTo(-7, -37); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(18, -32); c.lineTo(29, -54); c.lineTo(7, -37); c.closePath(); c.fill(); c.stroke();
      // Head
      c.fillStyle = '#8b684d';
      c.beginPath(); c.ellipse(0, -21, 26, 21, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      // Rufous facial discs
      c.fillStyle = '#b98d68';
      c.strokeStyle = '#4a3120';
      c.lineWidth = 2;
      c.beginPath(); c.ellipse(-10.5, -21, 12.5, 11, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(10.5, -21, 12.5, 11, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    }
    // Signature big golden eyes (shared trait!)
    const ey = baby ? -17 : -21;
    const er = baby ? 8.2 : 8.5;
    drawOwlEye(c, -10.5, ey, er, blink);
    drawOwlEye(c, 10.5, ey, er, blink);
    // Dark curved beak
    c.fillStyle = '#383330';
    c.beginPath();
    c.moveTo(-4, ey + 4); c.lineTo(4, ey + 4); c.lineTo(0, ey + 13); c.closePath();
    c.fill();
    c.restore();
  }

  function drawFrog(c, x, y, s, blink, tailLen = 0) {
    c.save();
    const bob = Math.sin(anim.t * 2.5) * 1.1;
    c.translate(x, y + bob);
    c.scale(s, s);
    if (tailLen > 0.02) {
      c.strokeStyle = '#5a7e3a';
      c.fillStyle = '#759c4e';
      c.lineWidth = 1.6;
      const wv = Math.sin(anim.t * 6) * 3;
      c.beginPath();
      c.moveTo(12, 8);
      c.quadraticCurveTo(18 + tailLen * 16, 12 + wv, 14 + tailLen * 32, 6 + wv);
      c.quadraticCurveTo(18 + tailLen * 16, 4 + wv, 10, 2);
      c.closePath();
      c.fill(); c.stroke();
    }
    // Hind bent legs
    c.fillStyle = '#6ba34a';
    c.strokeStyle = '#386327';
    c.lineWidth = 2;
    [-1, 1].forEach((dir) => {
      c.beginPath();
      c.ellipse(dir * 16, 9, 10, 7, dir * -0.45, 0, Math.PI * 2);
      c.fill(); c.stroke();
      c.beginPath();
      c.moveTo(dir * 14, 15); c.lineTo(dir * 26, 18); c.lineTo(dir * 20, 21);
      c.fill(); c.stroke();
    });
    // Body
    const fg = c.createRadialGradient(-4, -4, 3, 0, 2, 22);
    fg.addColorStop(0, '#8dd062');
    fg.addColorStop(1, '#589438');
    c.fillStyle = fg;
    c.beginPath(); c.ellipse(0, 4, 19, 15, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    // Cream belly
    c.fillStyle = '#eef4cc';
    c.beginPath(); c.ellipse(0, 10, 13, 7, 0, 0, Math.PI * 2); c.fill();
    // Dorsal spots
    c.fillStyle = '#3e7328';
    [[-6, 0, 3], [6, 1, 3.2], [0, -3, 2.4]].forEach(([sx, sy, sr]) => {
      c.beginPath(); c.arc(sx, sy, sr, 0, Math.PI * 2); c.fill();
    });
    // Front legs
    c.fillStyle = '#79b853';
    rRect(c, -12, 11, 6, 11, 3); c.fill(); c.stroke();
    rRect(c, 6, 11, 6, 11, 3); c.fill(); c.stroke();
    // Big raised frog eyes
    [-9, 9].forEach((ex) => {
      c.fillStyle = '#79b853';
      c.beginPath(); c.arc(ex, -10, 7, 0, Math.PI * 2); c.fill(); c.stroke();
      if (blink) {
        c.strokeStyle = '#2d471d'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(ex - 4, -10); c.lineTo(ex + 4, -10); c.stroke();
      } else {
        c.fillStyle = '#f8c842';
        c.beginPath(); c.arc(ex, -10, 4.8, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#1b1d1c';
        c.beginPath(); c.ellipse(ex, -10, 3.2, 2.1, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fff';
        c.beginPath(); c.arc(ex - 1.5, -11.5, 1.3, 0, Math.PI * 2); c.fill();
      }
    });
    // Wide friendly smile
    c.strokeStyle = '#386327'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(0, 0, 9, 0.25, Math.PI - 0.25); c.stroke();
    c.restore();
  }

  function drawTadpoleMorph(c, x, y, s, g) {
    if (g >= 0.90) {
      drawFrog(c, x, y, s * 0.78, Math.sin(anim.t * 1.4) > 0.96, 0);
      return;
    }
    const hindT = clamp((g - 0.20) / 0.22, 0, 1);
    const frontT = clamp((g - 0.44) / 0.22, 0, 1);
    const shrinkT = clamp((g - 0.68) / 0.22, 0, 1);
    const greenT = clamp((g - 0.25) / 0.65, 0, 1);
    const tailLen = lerp(42, 6, shrinkT);
    const wave = Math.sin(anim.t * (7 - shrinkT * 3)) * lerp(7, 2, shrinkT);

    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.rotate(lerp(-0.1, -0.55, shrinkT));

    // Translucent wavy tail
    c.fillStyle = `rgba(${Math.round(lerp(98, 108, greenT))},${Math.round(lerp(116, 152, greenT))},${Math.round(lerp(72, 74, greenT))},0.78)`;
    c.strokeStyle = '#475933';
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(10, -4);
    c.quadraticCurveTo(10 + tailLen * 0.55, -8 + wave * 0.5, 14 + tailLen, wave);
    c.quadraticCurveTo(10 + tailLen * 0.55, 10 + wave * 0.5, 10, 6);
    c.closePath();
    c.fill(); c.stroke();

    // Hind legs emerge first! (g >= 0.20)
    if (hindT > 0) {
      c.strokeStyle = '#3c612b';
      c.fillStyle = '#6da64c';
      c.lineWidth = 2;
      const ll = hindT * 14;
      [-1, 1].forEach((dir) => {
        c.beginPath();
        c.moveTo(10, dir * 5);
        c.quadraticCurveTo(12 + ll * 0.5, dir * (9 + ll * 0.65), 18 + ll * 0.4, dir * (6 + ll * 0.9));
        c.lineWidth = 3 + hindT * 3;
        c.lineCap = 'round';
        c.stroke();
        if (hindT > 0.45) {
          c.fillStyle = '#7bb856';
          c.beginPath();
          c.arc(18 + ll * 0.4, dir * (6 + ll * 0.9), 3.2 * hindT, 0, Math.PI * 2);
          c.fill();
        }
      });
    }

    // Front legs emerge second! (g >= 0.44)
    if (frontT > 0) {
      c.strokeStyle = '#3c612b';
      c.lineWidth = 2.8 + frontT * 2.2;
      c.lineCap = 'round';
      const fl = frontT * 11;
      [-1, 1].forEach((dir) => {
        c.beginPath();
        c.moveTo(-4, dir * 8);
        c.lineTo(-4 - fl * 0.4, dir * (10 + fl * 0.85));
        c.stroke();
      });
    }

    // Body oval transitioning dark olive -> green frog body
    const rx = lerp(17, 19, greenT), ry = lerp(12, 14, greenT);
    c.fillStyle = `rgb(${Math.round(lerp(82, 106, greenT))},${Math.round(lerp(100, 174, greenT))},${Math.round(lerp(66, 74, greenT))})`;
    c.strokeStyle = '#374c2b';
    c.lineWidth = 2;
    c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); c.fill(); c.stroke();

    // Eyes
    c.fillStyle = greenT > 0.5 ? '#f5c742' : '#1f2321';
    c.beginPath(); c.arc(-7, -5, lerp(3.4, 4.4, greenT), 0, Math.PI * 2); c.fill();
    if (greenT > 0.5) {
      c.fillStyle = '#1d211d';
      c.beginPath(); c.arc(-7, -5, 2.2, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = '#fff';
    c.beginPath(); c.arc(-8.2, -6.2, 1.3, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  function drawFish(c, x, y, s) {
    c.save();
    const wag = Math.sin(anim.t * 4.5) * 4;
    c.translate(x, y + Math.sin(anim.t * 2) * 2.5);
    c.scale(s, s);
    // Tail fin
    c.fillStyle = '#f5a36b';
    c.strokeStyle = '#a8532a';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(16, 0);
    c.lineTo(31, -11 + wag);
    c.quadraticCurveTo(25, wag * 0.5, 31, 11 + wag);
    c.closePath();
    c.fill(); c.stroke();
    // Dorsal fin
    c.beginPath();
    c.moveTo(-6, -11); c.quadraticCurveTo(4, -22, 12, -8); c.closePath();
    c.fill(); c.stroke();
    // Body
    const g = c.createLinearGradient(0, -14, 0, 14);
    g.addColorStop(0, '#f48c52');
    g.addColorStop(0.55, '#f9b96f');
    g.addColorStop(1, '#fff0d4');
    c.fillStyle = g;
    c.beginPath(); c.ellipse(0, 0, 20, 13, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    // Gentle scale arcs
    c.strokeStyle = 'rgba(168,83,42,0.35)';
    c.lineWidth = 1.3;
    for (let sx = -2; sx <= 10; sx += 6) {
      c.beginPath(); c.arc(sx, 0, 6, -0.9, 0.9); c.stroke();
    }
    // Eye & lip
    c.fillStyle = '#24292b';
    c.beginPath(); c.arc(-10, -2, 3, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff';
    c.beginPath(); c.arc(-11, -3, 1.1, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  function drawButterfly(c, x, y, s, flapScale = 1) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    const wingW = 0.52 + 0.48 * Math.abs(Math.sin(anim.t * 4.2)) * flapScale;
    const drawSide = (dir) => {
      c.save();
      c.scale(dir * wingW, 1);
      // Forewing
      c.fillStyle = '#f28b3b';
      c.strokeStyle = '#362721';
      c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(2, -4);
      c.bezierCurveTo(18, -28, 38, -22, 34, -4);
      c.bezierCurveTo(32, 8, 14, 10, 2, 2);
      c.closePath();
      c.fill(); c.stroke();
      // Hindwing
      c.fillStyle = '#f59f47';
      c.beginPath();
      c.moveTo(2, 2);
      c.bezierCurveTo(22, 4, 29, 20, 14, 25);
      c.bezierCurveTo(4, 27, 2, 16, 2, 8);
      c.closePath();
      c.fill(); c.stroke();
      // Wing veins & white marginal dots
      c.strokeStyle = '#362721'; c.lineWidth = 1.3;
      c.beginPath(); c.moveTo(4, -2); c.lineTo(29, -12); c.moveTo(4, 1); c.lineTo(26, 0); c.moveTo(4, 5); c.lineTo(18, 18); c.stroke();
      c.fillStyle = '#fffaf0';
      [[30, -14], [32, -6], [28, 1], [22, 14], [15, 21]].forEach(([dx, dy]) => {
        c.beginPath(); c.arc(dx, dy, 1.9, 0, Math.PI * 2); c.fill();
      });
      c.restore();
    };
    drawSide(-1); drawSide(1);
    // Body & antennae
    c.fillStyle = '#2d2420';
    c.beginPath(); c.ellipse(0, 2, 3.8, 13, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#2d2420'; c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(-1, -10); c.quadraticCurveTo(-8, -22, -11, -20);
    c.moveTo(1, -10); c.quadraticCurveTo(8, -22, 11, -20);
    c.stroke();
    c.restore();
  }

  function drawCaterpillar(c, x, y, s) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    for (let i = 4; i >= 0; i--) {
      const segX = i * 10 - 16;
      const segY = Math.sin(anim.t * 4.5 + i * 0.9) * 2.5;
      c.fillStyle = i % 2 === 0 ? '#a7d65c' : '#f7e46a';
      c.strokeStyle = '#3c5425';
      c.lineWidth = 1.8;
      c.beginPath(); c.arc(segX, segY, i === 0 ? 9 : 7.5, 0, Math.PI * 2); c.fill(); c.stroke();
      // Signature dark band
      c.strokeStyle = '#2e3824'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(segX, segY - 7); c.lineTo(segX, segY + 6); c.stroke();
      if (i > 0) {
        c.fillStyle = '#3c5425';
        c.beginPath(); c.arc(segX, segY + 7.5, 2, 0, Math.PI * 2); c.fill();
      }
    }
    // Cute head face
    const hy = Math.sin(anim.t * 4.5) * 2.5;
    c.fillStyle = '#262b22';
    c.beginPath(); c.arc(-19, hy - 2, 2.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff';
    c.beginPath(); c.arc(-19.8, hy - 2.8, 0.9, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#3c5425'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(-21, hy - 7); c.lineTo(-27, hy - 14); c.moveTo(-17, hy - 8); c.lineTo(-21, hy - 16); c.stroke();
    c.restore();
  }

  function drawChrysalis(c, x, y, s, openT = 0, hintT = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(Math.sin(anim.t * 2.2) * (openT > 0 ? 0.02 : 0.05));
    c.scale(s, s);
    // Silk anchor thread
    c.strokeStyle = '#a59e8d'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(0, -18); c.lineTo(0, -3); c.stroke();
    // Pupa shell
    const g = c.createLinearGradient(-10, -2, 10, 26);
    g.addColorStop(0, openT > 0 ? 'rgba(220,235,215,0.45)' : hintT > 0 ? '#9cc282' : '#7cc28e');
    g.addColorStop(1, openT > 0 ? 'rgba(180,200,175,0.35)' : hintT > 0 ? '#e3a259' : '#4fa36d');
    c.fillStyle = g;
    c.strokeStyle = openT > 0 ? '#8fa18a' : '#2f6b47';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(0, -4);
    c.bezierCurveTo(13, 0, 14, 22, 0, 28);
    c.bezierCurveTo(-14, 22, -13, 0, 0, -4);
    c.closePath();
    c.fill(); c.stroke();
    if (openT > 0) {
      c.strokeStyle = '#6f826a'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(0, 6); c.lineTo(8, 22); c.stroke();
    } else {
      // Gold shimmer dots (real monarch chrysalis detail)
      c.fillStyle = '#ffe57f';
      [[-5, 6], [0, 7], [5, 6]].forEach(([dx, dy]) => {
        c.beginPath(); c.arc(dx, dy, 1.8, 0, Math.PI * 2); c.fill();
      });
    }
    c.restore();
  }

  function drawAnimalByKey(c, key, x, y, s, baby, shakeX = 0) {
    const blinkPhase = Math.sin(anim.t * 1.15 + (key === 'fox' ? 0 : key === 'tortoise' ? 2.1 : 4.2) + (baby ? 1 : 0));
    const blink = !isPoster && blinkPhase > 0.96;
    if (key === 'fox') drawFox(c, x, y, s, baby, blink, shakeX);
    else if (key === 'tortoise') drawTortoise(c, x, y, s, baby, blink, shakeX);
    else drawOwl(c, x, y, s, baby, blink, shakeX, false);
  }

  // ---------- Render Step 1 ----------
  function renderStep1(c) {
    drawDesertYard(c, 1);
    // Tiny oasis corner puddle for yard charm
    c.fillStyle = 'rgba(111,193,199,0.55)';
    c.beginPath(); c.ellipse(cw * 0.88, ch * 0.56, cw * 0.08, ch * 0.032, -0.1, 0, Math.PI * 2); c.fill();

    const L = getStep1Layout();
    const fs = Math.max(15, Math.min(16, cw * 0.025));

    // Parent pedestals & animals
    PARENT_ORDER.forEach((k, i) => {
      const p = L.parents[k];
      const matched = st.matched[k];
      const px = matched ? lerp(p.x, p.x - L.pairDx, easeOut(anim.babies[k].matchT)) : p.x;
      const isHover = anim.hoverParent === k || (st.kbMode && st.phase === 'act' && st.kbParent === i);

      if (isHover && !matched) {
        c.save();
        c.strokeStyle = '#1f555c';
        c.lineWidth = 3;
        c.setLineDash([6, 5]);
        c.beginPath();
        c.ellipse(p.x, p.y + 4, L.pScale * 48 + 8, L.pScale * 46 + 8, 0, 0, Math.PI * 2);
        c.stroke();
        c.restore();
      }

      drawAnimalByKey(c, k, px, p.y, L.pScale, false, 0);

      if (!matched) {
        drawPill(c, PARENT_NAME[k], p.x, p.y + L.pScale * 54 + 14, { fontSize: fs, bw: 1.5, bd: '#b8d1d4' });
      }
    });

    // Empty dashed slots for babies
    BABY_ORDER.forEach((k) => {
      const s = L.slots[k];
      c.save();
      rRect(c, s.x - s.w / 2, s.y - s.h / 2, s.w, s.h, 14);
      c.fillStyle = st.matched[k] ? 'rgba(255,255,255,0.28)' : 'rgba(255,253,248,0.92)';
      c.fill();
      c.lineWidth = 2;
      if (st.matched[k]) {
        c.setLineDash([5, 5]);
        c.strokeStyle = 'rgba(130,160,163,0.5)';
      } else {
        const isSel = st.selectedBaby === k || (st.kbMode && st.phase === 'act' && st.kbBaby === k);
        c.strokeStyle = isSel ? '#f2a28a' : '#c6dce0';
        c.lineWidth = isSel ? 3.5 : 2;
      }
      c.stroke();
      c.restore();
    });

    // Dashed matching connectors & trait labels
    PARENT_ORDER.forEach((k, i) => {
      if (!st.matched[k]) return;
      const p = L.parents[k];
      const b = anim.babies[k];
      const t = easeOut(b.matchT);
      const px = lerp(p.x, p.x - L.pairDx, t);
      c.save();
      c.strokeStyle = '#1f555c';
      c.lineWidth = 2.6;
      c.setLineDash([6, 4]);
      c.beginPath();
      c.moveTo(px, p.y + L.pScale * 8);
      c.quadraticCurveTo((px + b.x) / 2, p.y - L.pScale * 26, b.x, b.y + L.bScale * 4);
      c.stroke();
      c.restore();

      const stagger = L.narrow && i === 1 ? 26 : 0;
      const ly = p.y + L.pScale * 54 + 16 + stagger;
      drawPill(c, MATCH_TRAIT[k], p.x, ly, {
        fontSize: fs,
        bg: '#e6f5f7',
        bd: '#1f555c',
        fg: '#1f555c'
      });
    });

    // Draw babies (dragged baby drawn last on top)
    const drawList = [...BABY_ORDER].sort((a, b) => (anim.drag.key === a ? 1 : anim.drag.key === b ? -1 : 0));
    drawList.forEach((k) => {
      const b = anim.babies[k];
      const isDrag = anim.drag.key === k && anim.drag.moved;
      const shakeX = reducedMotion ? 0 : Math.sin(b.shake * 28) * 10 * b.shake;
      const scale = isDrag ? L.bScale * 1.12 : L.bScale;
      drawAnimalByKey(c, k, b.x, b.y, scale, true, shakeX);
      if (!st.matched[k] && !isDrag) {
        drawPill(c, BABY_NAME[k], b.x, b.y + L.cardH * 0.5 + 14, { fontSize: fs, bw: 1.5, bd: '#d5c1a4' });
      }
    });
  }

  // ---------- Render Step 2 ----------
  function renderStep2(c) {
    drawDesertYard(c, 2);
    const L = getStep2Layout();
    const g = st.growth;
    const ts = getTadpoleStage(g);
    const cs = getCaterpillarStage(g);
    const fs = Math.max(15, Math.min(16, cw * 0.025));

    // Upper pond cove + main lower pond unified oasis water
    c.save();
    c.fillStyle = '#e5c694';
    c.beginPath();
    c.ellipse(cw * 0.31, ch * 0.67, cw * 0.285, ch * 0.23, -0.05, 0, Math.PI * 2);
    c.ellipse(cw * 0.49, ch * 0.29, cw * 0.165, ch * 0.155, 0, 0, Math.PI * 2);
    c.fill();

    const wg = c.createLinearGradient(0, ch * 0.15, 0, ch * 0.88);
    wg.addColorStop(0, '#78c9cf');
    wg.addColorStop(1, '#4197a2');
    c.fillStyle = wg;
    c.beginPath();
    c.ellipse(cw * 0.31, ch * 0.67, cw * 0.265, ch * 0.205, -0.05, 0, Math.PI * 2);
    c.ellipse(cw * 0.49, ch * 0.29, cw * 0.145, ch * 0.135, 0, 0, Math.PI * 2);
    c.fill();
    // Water ripples
    c.strokeStyle = 'rgba(255,255,255,0.45)';
    c.lineWidth = 2;
    const rp = (anim.t * 0.7) % 1;
    c.beginPath();
    c.ellipse(cw * 0.28, ch * 0.67, 14 + rp * 34, 6 + rp * 12, 0, 0, Math.PI * 2);
    c.stroke();
    c.restore();

    // Mossy shore rock for Frog parent (left of water)
    c.fillStyle = '#9aa68f';
    c.strokeStyle = '#6c7861';
    c.lineWidth = 2;
    c.beginPath();
    c.ellipse(cw * 0.19, ch * 0.34, cw * 0.145, ch * 0.085, 0.06, 0, Math.PI * 2);
    c.fill(); c.stroke();
    // Desert flowers behind Butterfly parent
    c.strokeStyle = '#5e8755'; c.lineWidth = 3;
    c.beginPath();
    c.moveTo(cw * 0.86, ch * 0.46); c.quadraticCurveTo(cw * 0.82, ch * 0.32, cw * 0.87, ch * 0.26);
    c.stroke();
    [[cw * 0.88, ch * 0.26], [cw * 0.80, ch * 0.31]].forEach(([fx, fy]) => {
      c.fillStyle = '#f6b3a0';
      for (let i = 0; i < 5; i++) {
        const a = (Math.PI * 2 * i) / 5;
        c.beginPath(); c.arc(fx + Math.cos(a) * 7, fy + Math.sin(a) * 7, 5, 0, Math.PI * 2); c.fill();
      }
      c.fillStyle = '#f9dc66';
      c.beginPath(); c.arc(fx, fy, 4.5, 0, Math.PI * 2); c.fill();
    });

    // Milkweed branch & broad leaf for Caterpillar / Chrysalis
    c.save();
    c.strokeStyle = '#587d44'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cw + 8, ch * 0.78);
    c.quadraticCurveTo(cw * 0.85, ch * 0.68, L.leafTip.x, L.leafTip.y);
    c.stroke();
    // Broad green leaf
    const lg = c.createLinearGradient(L.leafTip.x, L.leafTip.y, L.leafBase.x, L.leafBase.y);
    lg.addColorStop(0, '#9bd074'); lg.addColorStop(1, '#68a64d');
    c.fillStyle = lg; c.strokeStyle = '#487535'; c.lineWidth = 2;
    c.beginPath();
    c.moveTo(L.leafBase.x + 14, L.leafBase.y + 6);
    c.quadraticCurveTo(cw * 0.79, ch * 0.50, L.leafTip.x, L.leafTip.y);
    c.quadraticCurveTo(cw * 0.74, ch * 0.70, L.leafBase.x + 14, L.leafBase.y + 6);
    c.closePath();
    c.fill(); c.stroke();
    c.restore();

    // Parent positions shift subtly when babies arrive so zero overlap
    const frogShift = clamp((g - 0.86) / 0.14, 0, 1);
    const frogPx = lerp(L.frogHome.x, cw * 0.125, frogShift);
    const bflyShift = clamp((g - 0.80) / 0.20, 0, 1);
    const bflyPx = lerp(L.bflyHome.x, cw * 0.875, bflyShift);

    // Draw dashed arrival trail once babies join parents
    if (g >= 0.90) {
      c.save(); c.strokeStyle = '#1f555c'; c.lineWidth = 2; c.setLineDash([5, 4]);
      c.beginPath(); c.moveTo(L.tadStart.x, L.tadStart.y); c.quadraticCurveTo(cw * 0.16, ch * 0.45, cw * 0.24, L.frogHome.y + 6); c.stroke();
      c.restore();
    }
    if (g >= 0.82) {
      c.save(); c.strokeStyle = '#c76b3f'; c.lineWidth = 2; c.setLineDash([5, 4]);
      c.beginPath(); c.moveTo(L.chrysalis.x, L.chrysalis.y - 4); c.quadraticCurveTo(cw * 0.68, ch * 0.42, cw * 0.735, L.bflyHome.y + 4); c.stroke();
      c.restore();
    }

    // Draw 3 Parents
    drawFrog(c, frogPx, L.frogHome.y, L.s * 0.95, !isPoster && Math.sin(anim.t * 1.3) > 0.96, 0);
    drawFish(c, L.fishHome.x + Math.sin(anim.t * 0.9) * cw * 0.028, L.fishHome.y, L.s * 0.92);
    drawButterfly(c, bflyPx, L.bflyHome.y + Math.sin(anim.t * 2.1) * 3, L.s * 0.94, 1);

    // Top parent name pills
    drawPill(c, '青蛙', L.frogHome.x, L.labelY, { fontSize: fs, bw: 1.5, bd: '#b8d1d4' });
    drawPill(c, '魚', L.fishHome.x, L.labelY, { fontSize: fs, bw: 1.5, bd: '#b8d1d4' });
    drawPill(c, '蝴蝶', L.bflyHome.x, L.labelY, { fontSize: fs, bw: 1.5, bd: '#b8d1d4' });

    // Compute tadpole -> frog continuous trajectory
    let tx, ty;
    if (g < 0.70) {
      const u = g / 0.70;
      tx = lerp(L.tadStart.x, cw * 0.22, u) + Math.sin(anim.t * 2.2) * 4;
      ty = lerp(L.tadStart.y, ch * 0.54, u) + Math.cos(anim.t * 1.9) * 3;
    } else if (g < 0.90) {
      const u = (g - 0.70) / 0.20;
      tx = lerp(cw * 0.22, L.tadRock.x, u);
      ty = lerp(ch * 0.54, L.tadRock.y, u);
    } else {
      const u = (g - 0.90) / 0.10;
      tx = lerp(L.tadRock.x, cw * 0.24, easeOut(u));
      ty = lerp(L.tadRock.y, L.frogHome.y + 8, easeOut(u)) - Math.sin(u * Math.PI) * ch * 0.08;
    }
    drawTadpoleMorph(c, tx, ty, L.s * 0.98, g);

    // Compute caterpillar -> chrysalis -> butterfly continuous trajectory
    if (g < 0.42) {
      const u = g / 0.42;
      const cx = lerp(L.leafBase.x - 10, L.leafTip.x + 28, u);
      const cy = lerp(L.leafBase.y - 12, L.leafTip.y - 4, u);
      drawCaterpillar(c, cx, cy, L.s * 0.9);
    } else if (g < 0.78) {
      const hint = clamp((g - 0.65) / 0.13, 0, 1);
      drawChrysalis(c, L.chrysalis.x, L.chrysalis.y, L.s * 1.05, 0, hint);
    } else {
      // Empty shell stays hanging beneath leaf
      drawChrysalis(c, L.chrysalis.x, L.chrysalis.y, L.s * 1.05, 1, 0);
      const u = (g - 0.78) / 0.22;
      const bx = lerp(L.chrysalis.x, cw * 0.735, easeOut(u)) + Math.sin(u * Math.PI * 2) * 8 * (1 - u);
      const by = lerp(L.chrysalis.y, L.bflyHome.y + 6, easeOut(u));
      drawButterfly(c, bx, by, L.s * lerp(0.45, 0.76, u), lerp(0.25, 1, u));
    }

    // Fixed bottom labels showing live stage (never overlap animals or parents)
    const tLabel = { tadpole: '蝌蚪', hind_legs: '長後腿', front_legs: '長前腿', tail_shrinking: '尾巴變短', frog: '小青蛙' }[ts];
    const cLabel = { caterpillar: '毛毛蟲', chrysalis: '蛹', butterfly: '蝴蝶' }[cs];
    drawPill(c, tLabel, cw * 0.28, ch * 0.92, { fontSize: fs, bg: '#e6f5f7', bd: '#1f555c', fg: '#1f555c' });
    drawPill(c, cLabel, cw * 0.77, ch * 0.92, { fontSize: fs, bg: '#fff3ec', bd: '#c76b3f', fg: '#9c4c26' });
  }

  // ---------- Render Step 3 ----------
  function drawMagnifierDot(c, x, y, r, inspected, active, focused) {
    c.save();
    if (!inspected && !isPoster) {
      const pr = r + 5 + Math.sin(anim.t * 4) * 3;
      c.strokeStyle = 'rgba(31,85,92,0.34)';
      c.lineWidth = 2.5;
      c.beginPath(); c.arc(x, y, pr, 0, Math.PI * 2); c.stroke();
    }
    if (focused) {
      c.strokeStyle = '#f2a28a';
      c.lineWidth = 4;
      c.beginPath(); c.arc(x, y, r + 5, 0, Math.PI * 2); c.stroke();
    }
    c.fillStyle = active ? '#1f555c' : inspected ? '#e6f5f7' : '#ffffff';
    c.strokeStyle = inspected ? '#2e7d62' : '#1f555c';
    c.lineWidth = 2.6;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.stroke();

    // Magnifier or checkmark icon
    c.strokeStyle = active ? '#ffffff' : inspected ? '#2e7d62' : '#1f555c';
    c.lineWidth = 2.5;
    c.lineCap = 'round';
    if (inspected && !active) {
      c.beginPath();
      c.moveTo(x - 6, y + 1); c.lineTo(x - 1, y + 6); c.lineTo(x + 7, y - 5);
      c.stroke();
    } else {
      c.beginPath(); c.arc(x - 2, y - 2, r * 0.34, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.moveTo(x + r * 0.14, y + r * 0.14); c.lineTo(x + r * 0.45, y + r * 0.45); c.stroke();
    }
    c.restore();
  }

  function renderStep3(c) {
    drawDesertYard(c, 3);
    const L = getStep3Layout();
    const fs = Math.max(15, Math.min(16, cw * 0.025));

    // Perch wooden rail
    c.fillStyle = '#b98e64';
    c.strokeStyle = '#85603c';
    c.lineWidth = 2;
    rRect(c, -8, L.perchY - 4, cw + 16, 18, 6);
    c.fill(); c.stroke();

    const active = st.activeInspect;
    const zEase = easeOut(anim.inspectZoom);

    // Highlight halo behind owls when inspecting body size
    if (active === 'size') {
      c.save();
      c.fillStyle = 'rgba(242,162,138,0.22)';
      c.beginPath(); c.ellipse(L.ax, L.perchY - L.aScale * 44, L.aScale * 44, L.aScale * 56, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(L.bx, L.perchY - L.bScale * 42, L.bScale * 44, L.bScale * 52, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    // Draw side-by-side owls (adult larger left, baby fluffier right)
    const blinkA = !isPoster && Math.sin(anim.t * 1.1) > 0.96;
    const blinkB = !isPoster && Math.sin(anim.t * 1.1 + 1.8) > 0.96;
    drawOwl(c, L.ax, L.perchY, L.aScale, false, blinkA, 0, true);
    drawOwl(c, L.bx, L.perchY, L.bScale, true, blinkB, 0, true);

    // Leader lines & real magnified circular loupes when inspecting eyes or feathers
    if (active === 'eyes' || active === 'feathers') {
      const aEyeY = L.perchY - L.aScale * 57;
      const bEyeY = L.perchY - L.bScale * 53;
      const aChestY = L.perchY - L.aScale * 26;
      const bChestY = L.perchY - L.bScale * 24;
      const targetAY = active === 'eyes' ? aEyeY : aChestY;
      const targetBY = active === 'eyes' ? bEyeY : bChestY;
      const isSame = active === 'eyes';
      const ringColor = isSame ? '#1f555c' : '#c76b3f';
      const lr = Math.min(34, cw * 0.092) * (0.85 + 0.15 * zEase);
      const lLeftX = Math.max(lr + 8, L.ax - cw * 0.13);
      const lRightX = Math.min(cw - lr - 8, L.bx + cw * 0.13);
      const ly = ch * 0.275;

      // Dashed connectors
      c.save();
      c.strokeStyle = ringColor; c.lineWidth = 2.2; c.setLineDash([4, 4]);
      c.beginPath();
      c.moveTo(lLeftX, ly + lr); c.lineTo(L.ax - 8, targetAY);
      c.moveTo(lRightX, ly + lr); c.lineTo(L.bx + 8, targetBY);
      c.stroke();
      c.restore();

      // Clipped zoom lens crops!
      const drawLoupe = (lx, baby) => {
        c.save();
        c.beginPath(); c.arc(lx, ly, lr, 0, Math.PI * 2); c.clip();
        if (active === 'eyes') {
          c.fillStyle = baby ? '#dfd6c7' : '#b98d68';
          c.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
          drawOwlEye(c, lx, ly, lr * 0.64, false);
        } else {
          drawOwlFeathersPattern(c, lx - lr, ly - lr, lr * 2, lr * 2, baby);
        }
        c.restore();
        c.save();
        c.strokeStyle = ringColor; c.lineWidth = 4;
        c.beginPath(); c.arc(lx, ly, lr, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = '#ffffff'; c.lineWidth = 1.6;
        c.beginPath(); c.arc(lx, ly, lr - 2.6, 0, Math.PI * 2); c.stroke();
        c.restore();
      };
      drawLoupe(lLeftX, false);
      drawLoupe(lRightX, true);
    } else if (active === 'size') {
      // Visual height brackets (no cm/numbers!)
      const aTop = L.perchY - L.aScale * 88;
      const bTop = L.perchY - L.bScale * 76;
      const drawBracket = (bx, yTop, yBot) => {
        c.save();
        c.strokeStyle = '#c76b3f'; c.lineWidth = 3;
        c.beginPath();
        c.moveTo(bx - 7, yTop); c.lineTo(bx + 7, yTop);
        c.moveTo(bx, yTop); c.lineTo(bx, yBot);
        c.moveTo(bx - 7, yBot); c.lineTo(bx + 7, yBot);
        c.stroke();
        c.restore();
      };
      drawBracket(Math.max(14, L.ax - L.aScale * 44), aTop, L.perchY);
      drawBracket(Math.min(cw - 14, L.bx + L.bScale * 44), bTop, L.perchY);
    }

    // Center 3 magnifying dots
    L.dots.forEach((d, i) => {
      const insp = st.inspected.includes(d.id);
      const act = active === d.id;
      const foc = st.kbMode && st.phase !== 'guess' && st.kbInspect === i;
      drawMagnifierDot(c, d.x, d.y, d.r, insp, act, foc);
    });

    // Top callout banner (clean, never collides!)
    if (active && INSPECT_INFO[active]) {
      const info = INSPECT_INFO[active];
      drawPill(c, info.text, cw / 2, L.bannerY, {
        fontSize: Math.max(15, Math.min(17, cw * 0.028)),
        padX: 14,
        bg: info.same ? '#e6f5f7' : '#fff2ec',
        bd: info.same ? '#1f555c' : '#c76b3f',
        fg: info.same ? '#1f555c' : '#9c4c26'
      });
    } else if (st.phase !== 'guess') {
      drawPill(c, '點放大鏡，看一看！', cw / 2, L.bannerY, { fontSize: fs, bd: '#b8d1d4' });
    }

    // Bottom labels & 3-dot progress
    const by = L.perchY + ch * 0.145;
    drawPill(c, '大雕鴞', L.ax, by, { fontSize: fs, bd: '#b8d1d4', bw: 1.5 });
    drawPill(c, '貓頭鷹寶寶', L.bx, by, { fontSize: fs, bd: '#d5c1a4', bw: 1.5 });
    INSPECT_ORDER.forEach((id, i) => {
      c.fillStyle = st.inspected.includes(id) ? '#2e7d62' : '#d7e6e8';
      c.beginPath(); c.arc(L.cx + (i - 1) * 16, by, 5, 0, Math.PI * 2); c.fill();
    });
  }

  function renderSparkles(c) {
    anim.sparkles.forEach((sp) => {
      const alpha = 1 - sp.life / sp.maxLife;
      c.save();
      c.globalAlpha = clamp(alpha, 0, 1);
      c.fillStyle = sp.color;
      c.translate(sp.x, sp.y);
      const r = sp.size * (0.6 + alpha * 0.5);
      c.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * i) / 4;
        const rr = i % 2 === 0 ? r : r * 0.38;
        if (i === 0) c.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
        else c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      c.closePath(); c.fill();
      c.restore();
    });
  }

  function render() {
    gCtx.save();
    gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    gCtx.clearRect(0, 0, cw, ch);
    if (st.step === 1) renderStep1(gCtx);
    else if (st.step === 2) renderStep2(gCtx);
    else renderStep3(gCtx);
    renderSparkles(gCtx);
    gCtx.restore();
  }

  function stepSim(dt) {
    if (!isPoster) anim.t += dt;

    if (st.wrongTimer > 0) {
      st.wrongTimer = Math.max(0, st.wrongTimer - dt);
      if (st.wrongTimer === 0 && st.wrongMsg) {
        st.wrongMsg = '';
        renderUI();
      }
    }

    // Step 1 spring / glide animations
    const L1 = getStep1Layout();
    BABY_ORDER.forEach((k) => {
      const b = anim.babies[k];
      if (b.shake > 0) b.shake = Math.max(0, b.shake - dt * 2.8);
      if (st.matched[k]) {
        b.matchT = Math.min(1, b.matchT + dt * 3.0);
        const tx = L1.parents[k].x + L1.pairDx;
        const ty = L1.parents[k].y + L1.pScale * 14;
        b.x = lerp(b.x, tx, Math.min(1, dt * 10));
        b.y = lerp(b.y, ty, Math.min(1, dt * 10));
      } else if (anim.drag.key === k && anim.drag.moved) {
        b.x = anim.drag.px;
        b.y = anim.drag.py;
      } else {
        b.x = lerp(b.x, b.ox, Math.min(1, dt * 12));
        b.y = lerp(b.y, b.oy, Math.min(1, dt * 12));
      }
    });

    // Step 3 loupe zoom
    if (st.activeInspect) {
      anim.inspectZoom = Math.min(1, anim.inspectZoom + dt * 4.2);
    }

    // Sparkles
    for (let i = anim.sparkles.length - 1; i >= 0; i--) {
      const sp = anim.sparkles[i];
      sp.life += dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += reducedMotion ? 0 : 45 * dt;
      if (sp.life >= sp.maxLife) anim.sparkles.splice(i, 1);
    }

    // Demo runner
    if (anim.demo.active) {
      if (anim.demo.step === 1) {
        anim.demo.timer -= dt;
        if (anim.demo.timer <= 0) {
          if (anim.demo.idx < anim.demo.queue.length) {
            const k = anim.demo.queue[anim.demo.idx++];
            tryMatch(k, k);
            anim.demo.timer = 0.85;
          } else {
            cancelDemo();
            renderUI();
          }
        }
      } else if (anim.demo.step === 2) {
        setGrowth(st.growth + dt * 0.3);
        if (st.growth >= 1) {
          cancelDemo();
          renderUI();
        }
      } else if (anim.demo.step === 3) {
        anim.demo.timer -= dt;
        if (anim.demo.timer <= 0) {
          if (anim.demo.idx < anim.demo.queue.length) {
            inspectPart(anim.demo.queue[anim.demo.idx++]);
            anim.demo.timer = 1.25;
          } else {
            cancelDemo();
            renderUI();
          }
        }
      }
    }
  }

  // Event wiring
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx('tap');
      setStep(Number(btn.dataset.step));
    }, { signal });
  });
  prevBtn.addEventListener('click', () => {
    if (st.step > 1) { sfx('tap'); setStep(st.step - 1); }
  }, { signal });
  nextBtn.addEventListener('click', () => {
    if (st.step < 3) { sfx('tap'); setStep(st.step + 1); }
  }, { signal });
  demoBtn.addEventListener('click', () => runDemo(), { signal });
  retryBtn.addEventListener('click', () => retryCurrentStep(), { signal });
  muteBtn.addEventListener('click', () => {
    st.muted = !st.muted;
    if (ctx.audio) {
      if (typeof ctx.audio.setMuted === 'function') ctx.audio.setMuted(st.muted);
      else if (typeof ctx.audio.toggleMute === 'function') ctx.audio.toggleMute();
    }
    if (!st.muted) sfx('tap');
    renderUI();
  }, { signal });
  rangeEl.addEventListener('input', () => {
    if (st.phase === 'guess') return;
    cancelDemo();
    setGrowth(Number(rangeEl.value) / 100);
  }, { signal });
  canvas.addEventListener('pointerdown', onPointerDown, { signal });
  canvas.addEventListener('pointermove', onPointerMove, { signal });
  canvas.addEventListener('pointerup', onPointerUp, { signal });
  canvas.addEventListener('pointercancel', onPointerUp, { signal });
  labEl.addEventListener('keydown', onKeyDown, { signal });

  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => {
    updateCanvasSize();
    render();
  }) : null;
  if (ro) ro.observe(canvasWrap);

  // Poster shot preset
  if (isPoster) {
    st.step = 1;
    st.phase = 'result';
    st.guesses[1] = 'tortoise';
    st.matched = { fox: true, tortoise: true, owl: true };
  }

  updateCanvasSize();
  renderUI();
  render();

  let lastTs = performance.now();
  if (typeof ctx.onTick === 'function') {
    ctx.onTick(() => {
      const now = performance.now();
      const dt = clamp((now - lastTs) / 1000, 0.001, 0.05);
      lastTs = now;
      if (!isPoster) stepSim(dt);
      render();
    });
  }

  function reset() {
    cancelDemo();
    st.step = 1;
    st.phase = 'guess';
    st.guesses = { 1: null, 2: null, 3: null };
    st.matched = { fox: false, tortoise: false, owl: false };
    st.growth = 0;
    st.inspected = [];
    st.activeInspect = null;
    st.wrongMsg = '';
    st.selectedBaby = null;
    st.kbMode = false;
    anim.sparkles = [];
    anim.prevTs = 'tadpole';
    anim.prevCs = 'caterpillar';
    PARENT_ORDER.forEach((k) => { anim.babies[k].matchT = 0; anim.babies[k].shake = 0; });
    syncBabyHomes(true);
    renderUI();
    render();
  }

  const api = {
    setStep(n) {
      setStep(n);
      render();
    },
    setParam(key, value) {
      if (key === 'growth') {
        if (st.phase === 'guess') st.phase = 'act';
        setGrowth(value, true);
      } else if (key === 'phase' && ['guess', 'act', 'result'].includes(value)) {
        st.phase = value;
      } else if (key === 'guess') {
        st.guesses[st.step] = value;
        if (st.phase === 'guess') st.phase = 'act';
      } else if (key === 'matched' && value && typeof value === 'object') {
        Object.keys(value).forEach((k) => {
          if (k in st.matched) st.matched[k] = Boolean(value[k]);
        });
        syncBabyHomes(true);
        if (st.matched.fox && st.matched.tortoise && st.matched.owl && st.step === 1) st.phase = 'result';
      } else if (key === 'inspected' && Array.isArray(value)) {
        st.inspected = value.filter((v) => INSPECT_ORDER.includes(v));
        st.activeInspect = st.inspected[st.inspected.length - 1] || null;
        if (st.inspected.length >= 3 && st.step === 3) st.phase = 'result';
      } else if (key === 'muted') {
        st.muted = Boolean(value);
      }
      renderUI();
      render();
    },
    run() {
      runDemo();
      render();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        matched: { ...st.matched },
        growth: Number(st.growth.toFixed(3)),
        tadpoleStage: getTadpoleStage(st.growth),
        caterpillarStage: getCaterpillarStage(st.growth),
        inspected: [...st.inspected]
      };
    }
  };

  (window.__labs ||= {})[LAB_ID] = api;

  function destroy() {
    cancelDemo();
    if (ro) ro.disconnect();
    if (window.__labs && window.__labs[LAB_ID] === api) delete window.__labs[LAB_ID];
    if (audioCtx && audioCtx.state !== 'closed') {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
  }

  return { reset, destroy };
}
