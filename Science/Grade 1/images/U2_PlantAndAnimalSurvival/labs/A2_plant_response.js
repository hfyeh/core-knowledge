export const css = ".lab{--ck-bg:#f4f8f8;--ck-card:#ffffff;--ck-border:#d7e6e8;--ck-ink:#1f3436;--ck-muted:#5e7376;--ck-accent:#1f555c;--ck-accent-soft:#e6f5f7;--ck-warm:#f2a28a;--ck-radius:14px;--ck-font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--ck-bg);border:1px solid var(--ck-border);border-radius:var(--ck-radius);color:var(--ck-ink);font-family:var(--ck-font);line-height:1.5;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:nowrap}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;gap:6px;min-width:0;flex-wrap:wrap}.lab .ck-ui-tab{flex:1 1 0;min-width:68px;min-height:44px;white-space:nowrap}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{width:100%;margin-bottom:10px;border-radius:var(--ck-radius);border:1px solid var(--ck-border);background:var(--ck-card);overflow:hidden;line-height:0}.lab-canvas{display:block;width:100%;touch-action:none;cursor:pointer;outline:none}.lab-canvas:focus-visible{outline:3px solid var(--ck-accent);outline-offset:-3px}.lab-panel{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:10px;align-items:stretch}.lab.is-narrow .lab-panel{grid-template-columns:minmax(0,1fr)}.lab-msg-card,.lab-ctrl-card{background:var(--ck-card);border:1px solid var(--ck-border);border-radius:var(--ck-radius);padding:12px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-ctrl-card{justify-content:space-between}.lab-prompt{margin:0;font-size:17px;font-weight:700;color:var(--ck-ink);word-break:break-word}.lab-sub{margin:0;font-size:16px;color:var(--ck-ink);word-break:break-word}.lab-quote{margin:0;padding:8px 10px;border-left:4px solid var(--ck-warm);background:var(--ck-accent-soft);border-radius:8px;font-size:15px;color:var(--ck-ink);word-break:break-word}.lab-choices{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-choice{width:100%;min-height:48px;display:flex;align-items:center;justify-content:flex-start;gap:8px;text-align:left}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-op,.lab .ck-ui-sec{width:100%;min-height:46px;display:inline-flex;align-items:center;justify-content:center;gap:6px}.lab-sec-wrap{display:flex;flex-direction:column;gap:8px}.lab-ctrl-top{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-nav{display:flex;gap:8px;width:100%;margin-top:auto}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-height:44px;min-width:0;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}";
export const html = "<div class=\"lab\" data-lab=\"A2_plant_response\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\">① 光</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\">② 水</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\">③ 觸碰</button></div><button type=\"button\" class=\"ck-ui-icon\" data-action=\"mute\" aria-label=\"聲音開關\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"植物會回應互動實驗畫面\"></canvas></div><div class=\"lab-panel\"><div class=\"lab-msg-card\" aria-live=\"polite\"><p class=\"lab-prompt\" data-el=\"prompt\"></p><p class=\"lab-sub\" data-el=\"sub\" hidden></p><div class=\"lab-choices\" data-el=\"choices\"></div><p class=\"lab-quote\" data-el=\"quote\" hidden></p></div><div class=\"lab-ctrl-card\"><div class=\"lab-ctrl-top\"><div class=\"lab-ops\" data-el=\"ops\" hidden><button type=\"button\" class=\"ck-ui-op\" data-action=\"days\">📅 過了幾天</button><button type=\"button\" class=\"ck-ui-op\" data-action=\"demo\">▶ 示範</button></div><div class=\"lab-sec-wrap\" data-el=\"secWrap\" hidden><button type=\"button\" class=\"ck-ui-sec\" data-action=\"retry\">↺ 再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-action=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-action=\"next\">下一步 →</button></div></div></div></div>";
const LAB_ID = 'A2_plant_response';

const STEP_DATA = {
  1: {
    question: '把燈放在植物右邊，過了幾天，植物會？',
    choices: [
      { id: 'right', label: '➡️ 往燈那邊彎' },
      { id: 'left', label: '⬅️ 往另一邊彎' },
      { id: 'straight', label: '⬆️ 一直直直的' }
    ],
    answer: 'right',
    actHint: '把燈拖到右邊，再按「過了幾天」！',
    actHintMoved: '再按「過了幾天」看看變化！',
    resultOk: '猜對了！',
    resultRetry: '差一點點！',
    resultAns: '植物往燈那邊彎喔！',
    finding: '植物會轉向有光的地方。',
    quote: '課本說：有些植物會轉向朝向陽光。'
  },
  2: {
    question: '右邊這盆過了幾天都沒澆水，它會？',
    choices: [
      { id: 'wilt', label: '🥀 軟軟的垂下來' },
      { id: 'grow', label: '🌱 長得更高' },
      { id: 'same', label: '😐 沒有變' }
    ],
    answer: 'wilt',
    actHint: '按「過了幾天」，看看兩盆植物！',
    actHintWaterPrompt: '拖水壺幫右盆澆水吧！',
    actHintRevivePrompt: '再按「過了幾天」看看！',
    resultOk: '猜對了！',
    resultRetry: '差一點點！',
    resultAns: '它會萎凋喔！',
    finding: '缺水的植物會萎凋，澆了水又會挺起來。',
    quote: '課本說：萎凋的植物需要更多的水。'
  },
  3: {
    question: '碰一碰捕蠅草葉子裡的細毛，會發生什麼事？',
    choices: [
      { id: 'close', label: '🤏 葉子合起來' },
      { id: 'nothing', label: '😐 什麼都不會發生' },
      { id: 'flower', label: '🌸 開出花' }
    ],
    answer: 'close',
    actHint: '用手指點一點葉子裡的細毛！',
    actHintAgain: '再碰一次試試看！',
    resultOk: '猜對了！',
    resultRetry: '差一點點！',
    resultAns: '葉子合起來了！',
    finding: '捕蠅草被碰到細毛，葉子會猛地合攏。',
    quote: '課本說：有些植物還能感知觸碰並做出反應。'
  }
};

function clamp(v, min, max) {
  return v < min ? min : (v > max ? max : v);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function mixColor(c1, c2, t) {
  const k = clamp(t, 0, 1);
  const r = Math.round(lerp(c1[0], c2[0], k));
  const g = Math.round(lerp(c1[1], c2[1], k));
  const b = Math.round(lerp(c1[2], c2[2], k));
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}

export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-action="mute"]');
  const promptEl = root.querySelector('[data-el="prompt"]');
  const subEl = root.querySelector('[data-el="sub"]');
  const choicesEl = root.querySelector('[data-el="choices"]');
  const quoteEl = root.querySelector('[data-el="quote"]');
  const opsEl = root.querySelector('[data-el="ops"]');
  const daysBtn = root.querySelector('[data-action="days"]');
  const demoBtn = root.querySelector('[data-action="demo"]');
  const secWrapEl = root.querySelector('[data-el="secWrap"]');
  const retryBtn = root.querySelector('[data-action="retry"]');
  const prevBtn = root.querySelector('[data-action="prev"]');
  const nextBtn = root.querySelector('[data-action="next"]');

  const sig = ctx && ctx.signal;
  const isPoster = Boolean(ctx && ctx.shot === 'poster');

  const motionQuery = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reducedMotion = motionQuery ? motionQuery.matches : false;
  if (motionQuery && motionQuery.addEventListener) {
    motionQuery.addEventListener('change', (ev) => {
      reducedMotion = ev.matches;
    }, { signal: sig });
  }

  let localMuted = Boolean(ctx && ctx.audio && ctx.audio.muted);
  let audioCtx = null;

  function getAudioCtx() {
    if (localMuted || (ctx && ctx.audio && ctx.audio.muted)) return null;
    if (ctx && ctx.audio && ctx.audio.context) return ctx.audio.context;
    if (!audioCtx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try { audioCtx = new AC(); } catch (e) { audioCtx = null; }
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playSfx(kind) {
    if (isPoster || localMuted || (ctx && ctx.audio && ctx.audio.muted)) return;
    const ac = getAudioCtx();
    if (!ac) return;
    const t = ac.currentTime;
    const makeOsc = (type, f1, f2, dur, gainPeak, delay) => {
      const osc = ac.createOscillator();
      const gn = ac.createGain();
      osc.type = type;
      const start = t + (delay || 0);
      osc.frequency.setValueAtTime(f1, start);
      if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(40, f2), start + dur);
      gn.gain.setValueAtTime(0.0001, start);
      gn.gain.linearRampToValueAtTime(gainPeak, start + Math.min(0.015, dur * 0.25));
      gn.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gn);
      gn.connect(ac.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    };
    if (kind === 'pop') {
      makeOsc('sine', 280, 520, 0.11, 0.12, 0);
    } else if (kind === 'flip') {
      makeOsc('triangle', 220, 140, 0.08, 0.06, 0);
    } else if (kind === 'water') {
      makeOsc('sine', 520, 760, 0.09, 0.06, 0);
      makeOsc('sine', 640, 920, 0.1, 0.06, 0.07);
      makeOsc('sine', 480, 700, 0.1, 0.05, 0.14);
    } else if (kind === 'ting') {
      makeOsc('sine', 880, 1320, 0.18, 0.09, 0);
    } else if (kind === 'snap') {
      makeOsc('triangle', 260, 65, 0.12, 0.18, 0);
      makeOsc('square', 150, 55, 0.07, 0.07, 0.01);
    } else if (kind === 'win') {
      makeOsc('sine', 523.25, 523.25, 0.16, 0.09, 0);
      makeOsc('sine', 659.25, 659.25, 0.16, 0.09, 0.1);
      makeOsc('sine', 783.99, 783.99, 0.28, 0.1, 0.2);
    } else if (kind === 'grow') {
      makeOsc('sine', 392, 587, 0.22, 0.07, 0);
    } else if (kind === 'soft') {
      makeOsc('sine', 320, 260, 0.16, 0.07, 0);
    }
  }

  function syncMuteUi() {
    muteBtn.textContent = localMuted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', localMuted ? 'true' : 'false');
    muteBtn.setAttribute('aria-label', localMuted ? '開啟聲音' : '靜音');
  }

  const state = {
    step: 1,
    phase: 'guess',
    guesses: { 1: null, 2: null, 3: null },
    lampSide: 'left',
    growthLampSide: 'left',
    days: 0,
    rightWatered: false,
    rightWilted: false,
    trapTouches: 0,
    trapClosed: false,
    flyTrapped: false,
    hasMovedLampOnce: false,
    hasRevivedOnce: false,
    sawFirstWilt: false,
    step2JustWatered: false
  };

  function getBendDir() {
    if (state.days <= 0) return 'straight';
    return state.growthLampSide === 'right' ? 'right' : 'left';
  }

  function getPublicState() {
    return {
      step: state.step,
      phase: state.phase,
      lampSide: state.lampSide,
      bendDir: getBendDir(),
      days: state.days,
      rightWatered: state.rightWatered,
      rightWilted: state.rightWilted,
      trapTouches: state.trapTouches,
      trapClosed: state.trapClosed
    };
  }

  const anim = {
    time: 0,
    bendVal: 0,
    targetBend: 0,
    lampNormX: 0,
    lampDragging: false,
    lampDragX: 0,
    lampLift: 0,
    wiltVal: 0,
    targetWilt: 0,
    leftSoilWet: 1,
    rightSoilWet: 0.25,
    waterFlowTimer: 0,
    canPos: { x: 0, y: 0 },
    canInitialized: false,
    canDragging: false,
    canTilt: 0,
    canPourTimer: 0,
    canPourSide: null,
    canAutoTarget: null,
    canAutoDoneTimer: 0,
    droplets: [],
    calFrom: 0,
    calQueue: 0,
    calFlipProgress: 0,
    calFlipping: false,
    closeVal: 0,
    targetClose: 0,
    shiverTimer: 0,
    hairGlow: [0, 0, 0],
    touchWindow: 0,
    flyX: 0.78,
    flyY: 0.28,
    flyAngle: 0,
    flyDemo: 'idle',
    flyDemoTimer: 0,
    sparkles: [],
    step2DemoPendingRevive: false,
    step2DemoWait: 0,
    step1DemoPendingDays: false,
    step1DemoWait: 0
  };

  let W = 600;
  let H = 400;
  let dpr = 1;
  let isNarrow = false;
  let destroyed = false;
  let layout = {};
  let prevTickArg = null;
  let activePointerId = null;

  function computeLayout() {
    isNarrow = W < 560;
    const deskY = isNarrow ? Math.round(H * 0.65) : Math.round(H * 0.67);
    const winX = Math.round(W * 0.042);
    const winY = Math.round(H * 0.045);
    const winW = Math.round(W * (isNarrow ? 0.48 : 0.415));
    const winH = Math.round(deskY - winY - (isNarrow ? 10 : 12));

    const calW = isNarrow ? clamp(Math.round(W * 0.24), 80, 96) : 104;
    const calH = isNarrow ? 70 : 90;
    const calX = W - calW - (isNarrow ? 8 : 16);
    const calY = H - calH - (isNarrow ? 8 : 14);

    // Step 1 geometry
    const s1PlantX = isNarrow ? Math.round(W * 0.425) : Math.round(W * 0.475);
    const s1PotW = isNarrow ? clamp(Math.round(W * 0.19), 60, 76) : 98;
    const s1PotH = Math.round(s1PotW * 0.68);
    const s1PotBaseY = isNarrow ? Math.round(deskY + 14) : Math.round(deskY + 34);
    const s1LampSpan = isNarrow ? Math.round(W * 0.295) : Math.round(W * 0.255);
    const s1LampLeftX = clamp(s1PlantX - s1LampSpan, 46, s1PlantX - 72);
    const s1LampRightX = clamp(s1PlantX + s1LampSpan, s1PlantX + 72, W - 48);
    const s1LampBaseY = deskY - 2;

    // Step 2 geometry
    const s2PotW = isNarrow ? clamp(Math.round(W * 0.195), 62, 78) : 102;
    const s2PotH = Math.round(s2PotW * 0.68);
    const s2LeftX = isNarrow ? Math.round(W * 0.23) : Math.round(W * 0.295);
    const s2RightX = isNarrow ? Math.round(W * 0.535) : Math.round(W * 0.595);
    const s2PotBaseY = isNarrow ? Math.round(deskY + (H - deskY) * 0.42) : Math.round(deskY + 66);
    const shelfW = isNarrow ? Math.round(W * 0.29) : 152;
    const shelfX = W - shelfW - (isNarrow ? 8 : 20);
    const shelfY = isNarrow ? Math.round(H * 0.36) : Math.round(H * 0.36);
    const canHomeX = Math.round(shelfX + shelfW * 0.48);
    const canHomeY = Math.round(shelfY - (isNarrow ? 26 : 36));
    const canScale = isNarrow ? clamp(W / 410, 0.72, 0.92) : 1.08;

    // Step 3 geometry
    const trapCX = isNarrow ? Math.round(W * 0.49) : Math.round(W * 0.47);
    const trapCY = isNarrow ? Math.round(H * 0.62) : Math.round(H * 0.62);
    const trapR = isNarrow ? Math.round(Math.min(W, H) * 0.31) : Math.round(Math.min(W * 0.24, H * 0.35));

    layout = {
      deskY, winX, winY, winW, winH,
      calX, calY, calW, calH,
      s1PlantX, s1PotW, s1PotH, s1PotBaseY,
      s1LampLeftX, s1LampRightX, s1LampBaseY,
      s2PotW, s2PotH, s2LeftX, s2RightX, s2PotBaseY,
      shelfX, shelfY, shelfW, canHomeX, canHomeY, canScale,
      trapCX, trapCY, trapR,
      hairs: layout.hairs || [
        { x: trapCX - trapR * 0.4, y: trapCY - trapR * 0.1 },
        { x: trapCX, y: trapCY - trapR * 0.04 },
        { x: trapCX + trapR * 0.4, y: trapCY - trapR * 0.1 }
      ]
    };

    if (!anim.canInitialized) {
      anim.canPos.x = canHomeX;
      anim.canPos.y = canHomeY;
      anim.canInitialized = true;
    } else if (!anim.canDragging && anim.canPourTimer <= 0 && !anim.canAutoTarget) {
      anim.canPos.x = canHomeX;
      anim.canPos.y = canHomeY;
    }
  }

  function resize() {
    const stage = canvas.parentElement;
    if (!stage) return;
    const width = Math.max(280, Math.floor(stage.clientWidth || 320));
    const narrow = width < 560;
    const ratio = narrow ? 1 : 1.5;
    const height = clamp(Math.round(width / ratio), 240, 480);
    W = width;
    H = height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    labEl.classList.toggle('is-narrow', narrow);
    computeLayout();
    render();
  }

  function spawnSparkles(x, y, count) {
    if (reducedMotion || isPoster) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.45;
      const spd = 28 + Math.random() * 52;
      anim.sparkles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 16,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.35,
        size: 4 + Math.random() * 4,
        color: i % 2 === 0 ? '#ffe066' : '#f2a28a'
      });
    }
  }

  function spawnDroplets(x, y, count) {
    for (let i = 0; i < count; i++) {
      anim.droplets.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y + Math.random() * 8,
        vx: (Math.random() - 0.5) * 28,
        vy: 30 + Math.random() * 45,
        r: 2.5 + Math.random() * 2.2,
        life: 0,
        maxLife: 0.65 + Math.random() * 0.28
      });
    }
  }

  function renderUI() {
    const info = STEP_DATA[state.step];
    const guess = state.guesses[state.step];

    tabBtns.forEach((btn) => {
      const s = Number(btn.dataset.step);
      const active = s === state.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    prevBtn.disabled = state.step <= 1;
    nextBtn.disabled = state.step >= 3;

    const showControls = state.phase !== 'guess';
    opsEl.hidden = !showControls;
    secWrapEl.hidden = !showControls;
    daysBtn.hidden = state.step === 3;
    daysBtn.disabled = false;
    demoBtn.disabled = false;
    retryBtn.disabled = false;

    if (state.phase === 'guess') {
      promptEl.textContent = info.question;
      subEl.hidden = true;
      quoteEl.hidden = true;
      choicesEl.hidden = false;
      buildChoices(info, guess);
    } else if (state.phase === 'act') {
      let hint = info.actHint;
      if (state.step === 1 && state.hasMovedLampOnce && state.days === 0) {
        hint = info.actHintMoved;
      } else if (state.step === 2) {
        if (state.rightWilted && !state.rightWatered) hint = info.actHintWaterPrompt;
        else if (state.rightWilted && state.rightWatered) hint = info.actHintRevivePrompt;
      } else if (state.step === 3 && state.trapTouches === 1 && !state.trapClosed) {
        hint = info.actHintAgain;
      }
      promptEl.textContent = info.question;
      subEl.textContent = hint;
      subEl.hidden = false;
      quoteEl.hidden = true;
      choicesEl.hidden = false;
      buildChoices(info, guess);
    } else {
      const ok = guess === info.answer;
      promptEl.textContent = (ok ? info.resultOk : info.resultRetry) + info.resultAns;
      if (state.step === 2 && state.rightWilted && !state.rightWatered) {
        subEl.textContent = info.finding + ' ' + info.actHintWaterPrompt;
      } else if (state.step === 2 && state.rightWilted && state.rightWatered) {
        subEl.textContent = info.actHintRevivePrompt;
      } else {
        subEl.textContent = info.finding;
      }
      subEl.hidden = false;
      quoteEl.textContent = info.quote;
      quoteEl.hidden = false;
      choicesEl.hidden = true;
    }

    syncMuteUi();
  }

  function buildChoices(info, currentGuess) {
    choicesEl.textContent = '';
    info.choices.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (currentGuess === c.id ? ' is-selected' : '');
      btn.dataset.choice = c.id;
      btn.textContent = c.label;
      btn.addEventListener('click', () => {
        state.guesses[state.step] = c.id;
        if (state.phase === 'guess') {
          state.phase = 'act';
        }
        playSfx('pop');
        renderUI();
      }, { signal: sig });
      choicesEl.appendChild(btn);
    });
  }

  function enterStep(n, preserveState) {
    const targetStep = clamp(Math.round(Number(n) || 1), 1, 3);
    state.step = targetStep;
    anim.lampDragging = false;
    anim.canDragging = false;
    anim.canAutoTarget = null;
    anim.canPourTimer = 0;
    anim.step1DemoPendingDays = false;
    anim.step2DemoPendingRevive = false;
    anim.droplets = [];
    anim.sparkles = [];
    activePointerId = null;

    if (!preserveState) {
      resetCurrentStep(true);
    } else {
      renderUI();
      render();
    }
  }

  function resetCurrentStep(backToGuess) {
    state.days = 0;
    anim.calFrom = 0;
    anim.calQueue = 0;
    anim.calFlipping = false;
    anim.calFlipProgress = 0;
    anim.step1DemoPendingDays = false;
    anim.step2DemoPendingRevive = false;
    anim.canAutoTarget = null;
    anim.canPourTimer = 0;
    anim.droplets = [];
    anim.flyDemo = 'idle';
    anim.flyDemoTimer = 0;
    anim.touchWindow = 0;
    anim.hairGlow = [0, 0, 0];

    if (state.step === 1) {
      state.lampSide = 'left';
      state.growthLampSide = 'left';
      state.hasMovedLampOnce = false;
      anim.lampNormX = 0;
      anim.bendVal = 0;
      anim.targetBend = 0;
    } else if (state.step === 2) {
      state.rightWatered = false;
      state.rightWilted = false;
      state.sawFirstWilt = false;
      state.hasRevivedOnce = false;
      state.step2JustWatered = false;
      anim.wiltVal = 0;
      anim.targetWilt = 0;
      anim.leftSoilWet = 1;
      anim.rightSoilWet = 0.25;
      anim.waterFlowTimer = 0;
      anim.canTilt = 0;
      if (anim.canInitialized) {
        anim.canPos.x = layout.canHomeX;
        anim.canPos.y = layout.canHomeY;
      }
    } else if (state.step === 3) {
      state.trapTouches = 0;
      state.trapClosed = false;
      state.flyTrapped = false;
      anim.closeVal = 0;
      anim.targetClose = 0;
      anim.shiverTimer = 0;
      anim.flyX = 0.78;
      anim.flyY = 0.26;
    }

    if (backToGuess) {
      state.phase = state.guesses[state.step] ? 'act' : 'guess';
    } else {
      state.phase = 'act';
    }
    renderUI();
    render();
  }

  function fullReset() {
    state.guesses = { 1: null, 2: null, 3: null };
    state.step = 1;
    state.phase = 'guess';
    resetCurrentStep(true);
  }

  function queueCalendarFlip(addDays) {
    if (anim.calQueue === 0 && !anim.calFlipping) {
      anim.calFrom = state.days;
    }
    state.days += addDays;
    anim.calQueue += addDays;
    if (!anim.calFlipping && anim.calQueue > 0) {
      anim.calFlipping = true;
      anim.calFlipProgress = 0;
      playSfx('flip');
    }
  }

  function advanceDays() {
    if (state.phase === 'guess') return;
    if (state.step === 1) {
      queueCalendarFlip(3);
      state.growthLampSide = state.lampSide;
      anim.targetBend = state.lampSide === 'right' ? 1 : -1;
      playSfx('grow');
      const ok = state.guesses[1] === STEP_DATA[1].answer;
      state.phase = 'result';
      if (ok) {
        spawnSparkles(layout.s1PlantX, layout.s1PotBaseY - layout.s1PotH - 50, 10);
        playSfx('win');
      }
      renderUI();
    } else if (state.step === 2) {
      queueCalendarFlip(3);
      if (!state.rightWatered) {
        state.rightWilted = true;
        state.sawFirstWilt = true;
        anim.targetWilt = 1;
        state.phase = 'result';
        if (state.guesses[2] === STEP_DATA[2].answer) {
          spawnSparkles(layout.s2RightX, layout.s2PotBaseY - layout.s2PotH - 46, 8);
          playSfx('win');
        } else {
          playSfx('soft');
        }
      } else if (state.rightWilted) {
        state.rightWilted = false;
        state.hasRevivedOnce = true;
        state.step2JustWatered = false;
        anim.targetWilt = 0;
        anim.waterFlowTimer = 3.2;
        state.phase = 'result';
        spawnSparkles(layout.s2RightX, layout.s2PotBaseY - layout.s2PotH - 58, 12);
        playSfx('win');
      } else {
        anim.waterFlowTimer = 2.0;
        state.phase = 'result';
        playSfx('grow');
      }
      renderUI();
    }
  }

  function setLampSide(side, sound) {
    const clean = side === 'right' ? 'right' : 'left';
    const changed = state.lampSide !== clean;
    state.lampSide = clean;
    if (clean === 'right') state.hasMovedLampOnce = true;
    if (sound && changed) playSfx('pop');
    renderUI();
  }

  function pourWaterOnPot(side) {
    if (side === 'left') {
      anim.leftSoilWet = 1;
      anim.canPourSide = 'left';
      anim.canPourTimer = 0.85;
      playSfx('water');
    } else if (side === 'right') {
      state.rightWatered = true;
      state.step2JustWatered = true;
      anim.rightSoilWet = 1;
      anim.canPourSide = 'right';
      anim.canPourTimer = 0.95;
      playSfx('water');
      renderUI();
    }
  }

  function touchHair(idx) {
    if (state.step !== 3 || state.phase === 'guess' || state.trapClosed) return;
    const hIdx = clamp(idx, 0, 2);
    anim.hairGlow[hIdx] = 1.0;
    const hPos = layout.hairs[hIdx] || { x: layout.trapCX, y: layout.trapCY };
    spawnSparkles(hPos.x, hPos.y, state.trapTouches === 0 ? 5 : 10);

    if (state.trapTouches === 0) {
      state.trapTouches = 1;
      anim.touchWindow = 6.0;
      anim.shiverTimer = reducedMotion ? 0.12 : 0.38;
      playSfx('ting');
      renderUI();
    } else {
      state.trapTouches = 2;
      state.trapClosed = true;
      anim.targetClose = 1;
      anim.touchWindow = 0;
      anim.shiverTimer = 0;
      playSfx('snap');
      state.phase = 'result';
      if (state.guesses[3] === STEP_DATA[3].answer) {
        playSfx('win');
      }
      renderUI();
    }
  }

  function runDemo() {
    if (state.phase === 'guess') {
      state.phase = 'act';
    }
    if (state.step === 1) {
      let target = 'right';
      if (state.days === 0) {
        target = 'right';
      } else if (state.lampSide === 'right' && getBendDir() === 'right') {
        target = 'left';
      } else {
        target = 'right';
      }
      if (state.lampSide !== target) {
        setLampSide(target, true);
        anim.step1DemoPendingDays = true;
        anim.step1DemoWait = 0.55;
      } else {
        advanceDays();
      }
    } else if (state.step === 2) {
      if (!state.rightWilted && !state.rightWatered) {
        advanceDays();
      } else if (state.rightWilted && !state.rightWatered) {
        anim.canAutoTarget = 'right';
        anim.canAutoDoneTimer = 0;
        anim.step2DemoPendingRevive = true;
        anim.step2DemoWait = 0;
      } else if (state.rightWilted && state.rightWatered) {
        advanceDays();
      } else {
        resetCurrentStep(false);
        advanceDays();
      }
    } else if (state.step === 3) {
      if (state.trapClosed) {
        state.trapClosed = false;
        state.trapTouches = 0;
        state.flyTrapped = false;
        anim.targetClose = 0;
        anim.closeVal = 0;
        anim.hairGlow = [0, 0, 0];
      }
      anim.flyDemo = 'toHair1';
      anim.flyDemoTimer = 0;
      state.phase = 'act';
      renderUI();
    }
  }

  // Event listeners
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = Number(btn.dataset.step);
      playSfx('pop');
      enterStep(s, false);
    }, { signal: sig });
  });

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) {
      playSfx('pop');
      enterStep(state.step - 1, false);
    }
  }, { signal: sig });

  nextBtn.addEventListener('click', () => {
    if (state.step < 3) {
      playSfx('pop');
      enterStep(state.step + 1, false);
    }
  }, { signal: sig });

  daysBtn.addEventListener('click', () => {
    advanceDays();
  }, { signal: sig });

  demoBtn.addEventListener('click', () => {
    runDemo();
  }, { signal: sig });

  retryBtn.addEventListener('click', () => {
    playSfx('pop');
    resetCurrentStep(false);
  }, { signal: sig });

  muteBtn.addEventListener('click', () => {
    localMuted = !localMuted;
    if (ctx && ctx.audio) {
      if (typeof ctx.audio.setMuted === 'function') ctx.audio.setMuted(localMuted);
      else if (typeof ctx.audio.toggle === 'function') ctx.audio.toggle();
    }
    syncMuteUi();
    if (!localMuted) playSfx('pop');
  }, { signal: sig });

  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (W / Math.max(1, rect.width)),
      y: (e.clientY - rect.top) * (H / Math.max(1, rect.height))
    };
  }

  function getLampCurrentX() {
    if (anim.lampDragging) return anim.lampDragX;
    return lerp(layout.s1LampLeftX, layout.s1LampRightX, anim.lampNormX);
  }

  function hitTestLamp(px, py) {
    const lx = getLampCurrentX();
    const baseY = layout.s1LampBaseY;
    const hitW = isNarrow ? 58 : 74;
    const topY = baseY - (isNarrow ? 155 : 210);
    return px >= lx - hitW && px <= lx + hitW && py >= topY && py <= baseY + 26;
  }

  function hitTestWateringCan(px, py) {
    const cx = anim.canPos.x;
    const cy = anim.canPos.y;
    const r = isNarrow ? 52 : 66;
    return Math.hypot(px - cx, py - cy) <= r;
  }

  function hitTestPotWaterZone(px, py) {
    const topY = layout.s2PotBaseY - layout.s2PotH - (isNarrow ? 118 : 165);
    const botY = layout.s2PotBaseY + 12;
    const halfW = layout.s2PotW * 0.72;
    if (py < topY || py > botY) return null;
    if (Math.abs(px - layout.s2RightX) <= halfW) return 'right';
    if (Math.abs(px - layout.s2LeftX) <= halfW) return 'left';
    return null;
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (state.phase === 'guess') return;
    if (activePointerId !== null) return;
    const pt = getCanvasPos(e);
    getAudioCtx();

    if (state.step === 1) {
      if (hitTestLamp(pt.x, pt.y)) {
        e.preventDefault();
        activePointerId = e.pointerId;
        anim.lampDragging = true;
        anim.lampDragX = clamp(pt.x, layout.s1LampLeftX - 8, layout.s1LampRightX + 8);
        anim.step1DemoPendingDays = false;
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      } else {
        const oppX = state.lampSide === 'left' ? layout.s1LampRightX : layout.s1LampLeftX;
        if (Math.abs(pt.x - oppX) <= 58 && pt.y >= layout.deskY - 120 && pt.y <= layout.deskY + 34) {
          setLampSide(state.lampSide === 'left' ? 'right' : 'left', true);
        }
      }
    } else if (state.step === 2) {
      if (hitTestWateringCan(pt.x, pt.y)) {
        e.preventDefault();
        activePointerId = e.pointerId;
        anim.canDragging = true;
        anim.canAutoTarget = null;
        anim.step2DemoPendingRevive = false;
        anim.canPos.x = pt.x;
        anim.canPos.y = pt.y;
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      }
    } else if (state.step === 3 && !state.trapClosed && anim.flyDemo === 'idle') {
      let best = -1;
      let bestD = Infinity;
      for (let i = 0; i < layout.hairs.length; i++) {
        const h = layout.hairs[i];
        const d = Math.hypot(pt.x - h.x, pt.y - h.y);
        if (d < bestD) { bestD = d; best = i; }
      }
      const maxDist = Math.max(36, layout.trapR * 0.42);
      if (best >= 0 && bestD <= maxDist) {
        e.preventDefault();
        touchHair(best);
      }
    }
  }, { signal: sig });

  canvas.addEventListener('pointermove', (e) => {
    if (state.phase === 'guess') return;
    if (activePointerId !== e.pointerId) return;
    const pt = getCanvasPos(e);
    e.preventDefault();

    if (state.step === 1 && anim.lampDragging) {
      anim.lampDragX = clamp(pt.x, layout.s1LampLeftX - 8, layout.s1LampRightX + 8);
    } else if (state.step === 2 && anim.canDragging) {
      anim.canPos.x = clamp(pt.x, 30, W - 30);
      anim.canPos.y = clamp(pt.y, 24, H - 30);
      const zone = hitTestPotWaterZone(pt.x, pt.y);
      if (zone) {
        const alreadyRight = zone === 'right' && state.rightWatered && anim.canPourSide === 'right';
        if (anim.canPourTimer <= 0.15 || !alreadyRight) {
          anim.canTilt = lerp(anim.canTilt, zone === 'right' ? -0.58 : -0.62, 0.35);
          if (zone === 'right' && !state.rightWatered) {
            pourWaterOnPot('right');
          } else if (zone === 'left' && anim.canPourSide !== 'left') {
            pourWaterOnPot('left');
          }
        }
      }
    }
  }, { signal: sig });

  function finishPointer(e) {
    if (activePointerId !== e.pointerId) return;
    activePointerId = null;
    try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}

    if (state.step === 1 && anim.lampDragging) {
      anim.lampDragging = false;
      const side = anim.lampDragX < layout.s1PlantX ? 'left' : 'right';
      const total = Math.max(1, layout.s1LampRightX - layout.s1LampLeftX);
      anim.lampNormX = clamp((anim.lampDragX - layout.s1LampLeftX) / total, 0, 1);
      setLampSide(side, true);
    } else if (state.step === 2 && anim.canDragging) {
      anim.canDragging = false;
      const zone = hitTestPotWaterZone(anim.canPos.x, anim.canPos.y);
      if (zone) {
        pourWaterOnPot(zone);
      }
    }
  }

  canvas.addEventListener('pointerup', finishPointer, { signal: sig });
  canvas.addEventListener('pointercancel', finishPointer, { signal: sig });

  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (state.phase === 'guess') return;

    const isBtn = tag === 'BUTTON' || tag === 'A';

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (state.step === 1) {
        setLampSide('left', true);
      } else if (state.step === 2) {
        anim.canAutoTarget = 'left';
        anim.canAutoDoneTimer = 0;
        anim.step2DemoPendingRevive = false;
      }
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (state.step === 1) {
        setLampSide('right', true);
      } else if (state.step === 2) {
        anim.canAutoTarget = 'right';
        anim.canAutoDoneTimer = 0;
        anim.step2DemoPendingRevive = false;
      }
    } else if (e.key === 'Enter' && !isBtn) {
      e.preventDefault();
      advanceDays();
    } else if (e.key === ' ' && !isBtn) {
      e.preventDefault();
      runDemo();
    } else if (state.step === 3 && (e.key === '1' || e.key === '2' || e.key === '3')) {
      e.preventDefault();
      touchHair(Number(e.key) - 1);
    }
  }, { signal: sig });

  function update(dt) {
    if (isPoster) {
      anim.time = 1.2;
      anim.lampNormX = 1;
      anim.bendVal = 1;
      anim.targetBend = 1;
      return;
    }

    anim.time += dt;

    // Calendar page flip animation
    if (anim.calFlipping) {
      anim.calFlipProgress += dt * 3.1;
      if (anim.calFlipProgress >= 1) {
        anim.calFlipProgress = 0;
        anim.calFrom += 1;
        anim.calQueue -= 1;
        if (anim.calQueue <= 0) {
          anim.calQueue = 0;
          anim.calFlipping = false;
          anim.calFrom = state.days;
        } else {
          playSfx('flip');
        }
      }
    }

    // Step 1 dynamics
    const targetLampNorm = state.lampSide === 'right' ? 1 : 0;
    if (!anim.lampDragging) {
      anim.lampNormX = lerp(anim.lampNormX, targetLampNorm, Math.min(1, dt * 8));
      if (Math.abs(targetLampNorm - anim.lampNormX) < 0.002) anim.lampNormX = targetLampNorm;
    }
    anim.lampLift = lerp(anim.lampLift, anim.lampDragging ? 1 : 0, Math.min(1, dt * 14));

    if (anim.step1DemoPendingDays) {
      anim.step1DemoWait -= dt;
      if (anim.step1DemoWait <= 0) {
        anim.step1DemoPendingDays = false;
        advanceDays();
      }
    }

    // Smooth phototropism bending (never jumps instantaneously)
    const bendRate = Math.min(1, dt * 2.2);
    anim.bendVal += (anim.targetBend - anim.bendVal) * bendRate;
    if (Math.abs(anim.targetBend - anim.bendVal) < 0.002) anim.bendVal = anim.targetBend;

    // Step 2 dynamics
    const wiltRate = Math.min(1, dt * 2.0);
    anim.wiltVal += (anim.targetWilt - anim.wiltVal) * wiltRate;
    if (Math.abs(anim.targetWilt - anim.wiltVal) < 0.002) anim.wiltVal = anim.targetWilt;

    const targetRightSoil = state.rightWatered ? 1.0 : (state.rightWilted ? 0.0 : 0.25);
    anim.rightSoilWet = lerp(anim.rightSoilWet, targetRightSoil, Math.min(1, dt * (state.rightWatered ? 9 : 1.8)));

    if (anim.waterFlowTimer > 0) {
      anim.waterFlowTimer = Math.max(0, anim.waterFlowTimer - dt);
    }

    // Watering can autopilot & return home
    if (anim.canAutoTarget && !anim.canDragging) {
      const potX = anim.canAutoTarget === 'right' ? layout.s2RightX : layout.s2LeftX;
      const tx = potX + (isNarrow ? 34 : 46);
      const ty = layout.s2PotBaseY - layout.s2PotH - (isNarrow ? 64 : 92);
      anim.canPos.x = lerp(anim.canPos.x, tx, Math.min(1, dt * 6.5));
      anim.canPos.y = lerp(anim.canPos.y, ty, Math.min(1, dt * 6.5));
      if (Math.hypot(anim.canPos.x - tx, anim.canPos.y - ty) < 8) {
        if (anim.canAutoDoneTimer === 0) {
          pourWaterOnPot(anim.canAutoTarget);
        }
        anim.canAutoDoneTimer += dt;
        if (anim.canAutoDoneTimer > 0.95) {
          anim.canAutoTarget = null;
          anim.canAutoDoneTimer = 0;
          if (anim.step2DemoPendingRevive) {
            anim.step2DemoPendingRevive = false;
            advanceDays();
          }
        }
      }
    } else if (!anim.canDragging && anim.canPourTimer <= 0) {
      anim.canPos.x = lerp(anim.canPos.x, layout.canHomeX, Math.min(1, dt * 5.2));
      anim.canPos.y = lerp(anim.canPos.y, layout.canHomeY, Math.min(1, dt * 5.2));
    }

    if (anim.canPourTimer > 0) {
      anim.canPourTimer = Math.max(0, anim.canPourTimer - dt);
      anim.canTilt = lerp(anim.canTilt, -0.62, Math.min(1, dt * 11));
      if (Math.random() < dt * 26) {
        const spoutX = anim.canPos.x - 36 * layout.canScale;
        const spoutY = anim.canPos.y + 16 * layout.canScale;
        spawnDroplets(spoutX, spoutY, 2);
      }
    } else if (!anim.canDragging) {
      anim.canTilt = lerp(anim.canTilt, 0, Math.min(1, dt * 9));
    }

    // Water droplets
    for (let i = anim.droplets.length - 1; i >= 0; i--) {
      const d = anim.droplets[i];
      d.life += dt;
      d.vy += 260 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.life >= d.maxLife || d.y > layout.s2PotBaseY - layout.s2PotH + 16) {
        anim.droplets.splice(i, 1);
      }
    }

    // Step 3 Venus flytrap dynamics
    const closeSpeed = anim.targetClose > anim.closeVal ? 14 : 5;
    anim.closeVal = lerp(anim.closeVal, anim.targetClose, Math.min(1, dt * closeSpeed));
    if (Math.abs(anim.targetClose - anim.closeVal) < 0.004) anim.closeVal = anim.targetClose;

    if (anim.shiverTimer > 0) anim.shiverTimer = Math.max(0, anim.shiverTimer - dt);

    for (let i = 0; i < 3; i++) {
      if (anim.hairGlow[i] > 0) anim.hairGlow[i] = Math.max(0, anim.hairGlow[i] - dt * 1.15);
    }

    if (anim.touchWindow > 0 && state.trapTouches === 1 && !state.trapClosed) {
      anim.touchWindow -= dt;
      if (anim.touchWindow <= 0) {
        anim.touchWindow = 0;
        state.trapTouches = 0;
        if (state.phase === 'act') renderUI();
      }
    }

    // Fly animation & demo sequence
    if (state.step === 3) {
      if (anim.flyDemo === 'idle') {
        if (!state.flyTrapped) {
          anim.flyX = 0.77 + Math.sin(anim.time * 1.7) * 0.07;
          anim.flyY = 0.25 + Math.sin(anim.time * 3.1) * 0.045;
          anim.flyAngle = Math.cos(anim.time * 1.7) * 0.35;
        }
      } else if (anim.flyDemo === 'toHair1') {
        anim.flyDemoTimer += dt;
        const h0 = layout.hairs[0];
        const tx = h0.x / W;
        const ty = h0.y / H;
        anim.flyX = lerp(anim.flyX, tx, Math.min(1, dt * 4.5));
        anim.flyY = lerp(anim.flyY, ty, Math.min(1, dt * 4.5));
        if (Math.hypot((anim.flyX - tx) * W, (anim.flyY - ty) * H) < 12 || anim.flyDemoTimer > 1.2) {
          touchHair(0);
          anim.flyDemo = 'wait1';
          anim.flyDemoTimer = 0;
        }
      } else if (anim.flyDemo === 'wait1') {
        anim.flyDemoTimer += dt;
        const h0 = layout.hairs[0];
        anim.flyX = h0.x / W + Math.sin(anim.time * 9) * 0.008;
        anim.flyY = h0.y / H - 0.03 + Math.cos(anim.time * 9) * 0.008;
        if (anim.flyDemoTimer > 0.65) {
          anim.flyDemo = 'toHair2';
          anim.flyDemoTimer = 0;
        }
      } else if (anim.flyDemo === 'toHair2') {
        anim.flyDemoTimer += dt;
        const h1 = layout.hairs[1];
        const tx = h1.x / W;
        const ty = h1.y / H;
        anim.flyX = lerp(anim.flyX, tx, Math.min(1, dt * 5.2));
        anim.flyY = lerp(anim.flyY, ty, Math.min(1, dt * 5.2));
        if (Math.hypot((anim.flyX - tx) * W, (anim.flyY - ty) * H) < 12 || anim.flyDemoTimer > 1.1) {
          state.flyTrapped = true;
          touchHair(1);
          anim.flyDemo = 'idle';
          anim.flyDemoTimer = 0;
        }
      }
    }

    // Sparkles
    for (let i = anim.sparkles.length - 1; i >= 0; i--) {
      const sp = anim.sparkles[i];
      sp.life += dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 45 * dt;
      if (sp.life >= sp.maxLife) anim.sparkles.splice(i, 1);
    }
  }

  // Drawing helpers
  function roundRect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawRoomAndWindow(curtainClosed) {
    const { deskY, winX, winY, winW, winH } = layout;

    // Cream room wall
    const wallGrad = g.createLinearGradient(0, 0, 0, deskY);
    wallGrad.addColorStop(0, '#fbf6ec');
    wallGrad.addColorStop(1, '#ede1ce');
    g.fillStyle = wallGrad;
    g.fillRect(0, 0, W, deskY);

    // Subtle wall stripes
    g.fillStyle = 'rgba(202, 178, 146, 0.14)';
    for (let x = 20; x < W; x += 48) {
      g.fillRect(x, 0, 12, deskY);
    }

    // Window exterior (Sonoran desert)
    g.save();
    roundRect(winX, winY, winW, winH, 8);
    g.clip();

    const skyGrad = g.createLinearGradient(0, winY, 0, winY + winH);
    skyGrad.addColorStop(0, '#6bb2de');
    skyGrad.addColorStop(0.58, '#bde0f2');
    skyGrad.addColorStop(1, '#f8e6c7');
    g.fillStyle = skyGrad;
    g.fillRect(winX, winY, winW, winH);

    // Soft sun glow
    const sunX = winX + winW * 0.22;
    const sunY = winY + winH * 0.22;
    const sunGrad = g.createRadialGradient(sunX, sunY, 4, sunX, sunY, winW * 0.28);
    sunGrad.addColorStop(0, 'rgba(255, 250, 214, 0.95)');
    sunGrad.addColorStop(0.4, 'rgba(255, 236, 172, 0.35)');
    sunGrad.addColorStop(1, 'rgba(255, 236, 172, 0)');
    g.fillStyle = sunGrad;
    g.fillRect(winX, winY, winW, winH);

    // Drifting clouds
    const cloudShift = (anim.time * 5.5) % (winW + 100);
    g.fillStyle = 'rgba(255,255,255,0.82)';
    const drawCloud = (cx, cy, s) => {
      g.beginPath();
      g.arc(cx, cy, 12 * s, 0, Math.PI * 2);
      g.arc(cx + 12 * s, cy - 5 * s, 14 * s, 0, Math.PI * 2);
      g.arc(cx + 27 * s, cy, 11 * s, 0, Math.PI * 2);
      g.fill();
    };
    drawCloud(winX - 40 + cloudShift, winY + winH * 0.24, isNarrow ? 0.72 : 0.9);
    drawCloud(winX + winW * 0.52 - cloudShift * 0.35 + 40, winY + winH * 0.37, isNarrow ? 0.55 : 0.72);

    // Distant red mesas
    g.fillStyle = '#c88c74';
    g.beginPath();
    g.moveTo(winX, winY + winH);
    g.lineTo(winX, winY + winH * 0.66);
    g.lineTo(winX + winW * 0.2, winY + winH * 0.58);
    g.lineTo(winX + winW * 0.38, winY + winH * 0.58);
    g.lineTo(winX + winW * 0.48, winY + winH * 0.68);
    g.lineTo(winX + winW * 0.72, winY + winH * 0.62);
    g.lineTo(winX + winW * 0.88, winY + winH * 0.62);
    g.lineTo(winX + winW, winY + winH * 0.7);
    g.lineTo(winX + winW, winY + winH);
    g.closePath();
    g.fill();

    // Foreground desert hills
    g.fillStyle = '#db9265';
    g.beginPath();
    g.moveTo(winX, winY + winH);
    g.quadraticCurveTo(winX + winW * 0.35, winY + winH * 0.66, winX + winW * 0.68, winY + winH * 0.78);
    g.quadraticCurveTo(winX + winW * 0.88, winY + winH * 0.84, winX + winW, winY + winH * 0.74);
    g.lineTo(winX + winW, winY + winH);
    g.closePath();
    g.fill();

    // Saguaro cactus helper
    const drawSaguaro = (cx, baseY, sc) => {
      g.save();
      g.translate(cx, baseY);
      g.scale(sc, sc);
      g.lineCap = 'round';
      g.lineJoin = 'round';

      // Left arm shadow + fill
      g.strokeStyle = '#3b6b3a';
      g.lineWidth = 13;
      g.beginPath();
      g.moveTo(-6, -42);
      g.quadraticCurveTo(-24, -42, -24, -64);
      g.lineTo(-24, -76);
      g.stroke();

      g.strokeStyle = '#5a8f49';
      g.lineWidth = 9;
      g.stroke();

      // Right arm
      g.strokeStyle = '#3b6b3a';
      g.lineWidth = 12;
      g.beginPath();
      g.moveTo(6, -54);
      g.quadraticCurveTo(22, -54, 22, -74);
      g.lineTo(22, -88);
      g.stroke();

      g.strokeStyle = '#5a8f49';
      g.lineWidth = 8;
      g.stroke();

      // Main trunk
      g.strokeStyle = '#3b6b3a';
      g.lineWidth = 18;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, -104);
      g.stroke();

      const tGrad = g.createLinearGradient(-8, 0, 8, 0);
      tGrad.addColorStop(0, '#6ba354');
      tGrad.addColorStop(0.6, '#4f8542');
      tGrad.addColorStop(1, '#396234');
      g.strokeStyle = tGrad;
      g.lineWidth = 13.5;
      g.stroke();

      // Vertical ribs
      g.strokeStyle = 'rgba(29, 53, 25, 0.35)';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(-3, -6); g.lineTo(-3, -100);
      g.moveTo(2.5, -6); g.lineTo(2.5, -100);
      g.stroke();

      g.restore();
    };

    drawSaguaro(winX + winW * (isNarrow ? 0.62 : 0.9), winY + winH * 0.94, isNarrow ? 0.42 : 0.95);
    drawSaguaro(winX + winW * 0.28, winY + winH * 0.85, isNarrow ? 0.4 : 0.52);

    // Drawn linen curtain for Step 1
    if (curtainClosed) {
      const cGrad = g.createLinearGradient(winX, 0, winX + winW, 0);
      cGrad.addColorStop(0, '#9c8f7d');
      cGrad.addColorStop(0.18, '#c7b8a2');
      cGrad.addColorStop(0.36, '#aa9c89');
      cGrad.addColorStop(0.49, '#c9baa4');
      cGrad.addColorStop(0.51, '#b5a692');
      cGrad.addColorStop(0.68, '#cabba5');
      cGrad.addColorStop(0.84, '#ab9d89');
      cGrad.addColorStop(1, '#968976');
      g.fillStyle = cGrad;
      g.globalAlpha = 0.92;
      g.fillRect(winX, winY, winW, winH);
      g.globalAlpha = 1;

      // Subtle center seam glow
      g.fillStyle = 'rgba(255, 240, 198, 0.38)';
      g.fillRect(winX + winW * 0.495, winY, 3, winH);

      // Curtain pleat lines
      g.strokeStyle = 'rgba(72, 60, 48, 0.22)';
      g.lineWidth = 2;
      for (let i = 1; i <= 5; i++) {
        if (i === 3) continue;
        const px = winX + (winW * i) / 6;
        g.beginPath();
        g.moveTo(px, winY);
        g.quadraticCurveTo(px + (i % 2 === 0 ? 5 : -5), winY + winH * 0.5, px, winY + winH);
        g.stroke();
      }
    }

    g.restore();

    // Window wooden frame & mullions
    g.strokeStyle = '#9b6b43';
    g.lineWidth = isNarrow ? 7 : 9;
    roundRect(winX, winY, winW, winH, 8);
    g.stroke();

    if (!curtainClosed) {
      g.strokeStyle = '#ad7c52';
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(winX + winW * 0.5, winY);
      g.lineTo(winX + winW * 0.5, winY + winH);
      g.moveTo(winX, winY + winH * 0.52);
      g.lineTo(winX + winW, winY + winH * 0.52);
      g.stroke();

      // Open tied-back soft curtain accent on left edge
      g.fillStyle = 'rgba(232, 220, 200, 0.88)';
      g.beginPath();
      g.moveTo(winX - 2, winY - 2);
      g.lineTo(winX + 26, winY - 2);
      g.quadraticCurveTo(winX + 12, winY + winH * 0.42, winX + 18, winY + winH * 0.56);
      g.quadraticCurveTo(winX + 28, winY + winH * 0.78, winX + 22, winY + winH + 2);
      g.lineTo(winX - 2, winY + winH + 2);
      g.closePath();
      g.fill();
    }

    // Curtain rod
    g.strokeStyle = '#6f4e32';
    g.lineWidth = 5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(winX - 10, winY - 4);
    g.lineTo(winX + winW + 10, winY - 4);
    g.stroke();

    // Wooden windowsill / table
    const deskGrad = g.createLinearGradient(0, deskY, 0, H);
    deskGrad.addColorStop(0, '#c79767');
    deskGrad.addColorStop(0.14, '#b88656');
    deskGrad.addColorStop(0.22, '#996a3f');
    deskGrad.addColorStop(1, '#7f5530');
    g.fillStyle = deskGrad;
    g.fillRect(0, deskY, W, H - deskY);

    // Table edge highlight
    g.fillStyle = 'rgba(255, 232, 198, 0.35)';
    g.fillRect(0, deskY, W, 3);
    g.fillStyle = 'rgba(42, 24, 12, 0.25)';
    g.fillRect(0, deskY + Math.round((H - deskY) * 0.22), W, 4);

    // Dimming overlay in Step 1 so lamp truly glows
    if (curtainClosed) {
      g.fillStyle = 'rgba(20, 29, 44, 0.34)';
      g.fillRect(0, 0, W, H);
    }
  }

  function drawTerracottaPot(cx, baseY, potW, potH, soilWet) {
    const topW = potW;
    const botW = potW * 0.72;
    const topY = baseY - potH;
    const rimH = Math.max(10, potH * 0.22);

    // Contact shadow
    g.fillStyle = 'rgba(38, 22, 10, 0.26)';
    g.beginPath();
    g.ellipse(cx + 3, baseY + 2, botW * 0.62, Math.max(6, potH * 0.14), 0, 0, Math.PI * 2);
    g.fill();

    // Pot body
    const bodyGrad = g.createLinearGradient(cx - topW * 0.5, 0, cx + topW * 0.5, 0);
    bodyGrad.addColorStop(0, '#d87d57');
    bodyGrad.addColorStop(0.35, '#c4643f');
    bodyGrad.addColorStop(0.75, '#a84f2f');
    bodyGrad.addColorStop(1, '#84381e');
    g.fillStyle = bodyGrad;
    g.beginPath();
    g.moveTo(cx - topW * 0.45, topY + rimH - 2);
    g.lineTo(cx + topW * 0.45, topY + rimH - 2);
    g.lineTo(cx + botW * 0.5, baseY);
    g.quadraticCurveTo(cx, baseY + 7, cx - botW * 0.5, baseY);
    g.closePath();
    g.fill();

    // Rim underside shadow
    g.fillStyle = 'rgba(68, 24, 10, 0.22)';
    g.fillRect(cx - topW * 0.45, topY + rimH - 1, topW * 0.9, 5);

    // Rim collar
    const rimGrad = g.createLinearGradient(cx - topW * 0.52, 0, cx + topW * 0.52, 0);
    rimGrad.addColorStop(0, '#e08962');
    rimGrad.addColorStop(0.42, '#c86a44');
    rimGrad.addColorStop(1, '#8c3d22');
    g.fillStyle = rimGrad;
    roundRect(cx - topW * 0.52, topY, topW * 1.04, rimH, 6);
    g.fill();

    // Soil oval (transitions dry cracked tan -> moist rich dark brown)
    const dryCol = [184, 146, 108];
    const wetCol = [68, 43, 27];
    const soilColor = mixColor(dryCol, wetCol, soilWet);
    const soilRx = topW * 0.44;
    const soilRy = Math.max(6, rimH * 0.42);
    g.fillStyle = soilColor;
    g.beginPath();
    g.ellipse(cx, topY + 2, soilRx, soilRy, 0, 0, Math.PI * 2);
    g.fill();

    // Soil cracks when dry
    if (soilWet < 0.45) {
      const alpha = clamp((0.45 - soilWet) / 0.45, 0, 1) * 0.85;
      g.strokeStyle = 'rgba(72, 46, 26,' + alpha.toFixed(2) + ')';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(cx - soilRx * 0.6, topY + 2);
      g.lineTo(cx - soilRx * 0.2, topY + 4);
      g.lineTo(cx + soilRx * 0.15, topY - 1);
      g.lineTo(cx + soilRx * 0.58, topY + 3);
      g.moveTo(cx - soilRx * 0.2, topY + 4);
      g.lineTo(cx - soilRx * 0.05, topY + soilRy * 0.72);
      g.moveTo(cx + soilRx * 0.15, topY - 1);
      g.lineTo(cx + soilRx * 0.34, topY - soilRy * 0.68);
      g.stroke();
    } else if (soilWet > 0.82) {
      // Subtle moist sheen
      g.fillStyle = 'rgba(185, 224, 245, 0.22)';
      g.beginPath();
      g.ellipse(cx - soilRx * 0.25, topY + 1, soilRx * 0.22, soilRy * 0.26, -0.2, 0, Math.PI * 2);
      g.fill();
    }
  }

  function drawLeaf(x, y, len, ang, tiltLight, wiltAmt, side) {
    g.save();
    g.translate(x, y);
    g.rotate(ang);

    const droopScaleY = lerp(1, 0.74, wiltAmt);
    g.scale(1, droopScaleY);

    const baseCol = mixColor([102, 168, 72], [142, 152, 86], wiltAmt);
    const tipCol = mixColor([64, 128, 46], [116, 124, 68], wiltAmt);
    const lg = g.createLinearGradient(0, -len * 0.32, len, len * 0.32);
    lg.addColorStop(0, baseCol);
    lg.addColorStop(1, tipCol);

    g.fillStyle = lg;
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(len * 0.28, -len * 0.44 * side, len * 0.78, -len * 0.34 * side, len, 0);
    g.bezierCurveTo(len * 0.78, len * 0.34 * side, len * 0.28, len * 0.44 * side, 0, 0);
    g.closePath();
    g.fill();

    // Warm rim highlight when lit by lamp
    if (tiltLight > 0.05) {
      g.strokeStyle = 'rgba(255, 232, 148,' + clamp(tiltLight * 0.65, 0, 0.65).toFixed(2) + ')';
      g.lineWidth = 2.2;
      g.stroke();
    } else {
      g.strokeStyle = 'rgba(38, 76, 30, 0.32)';
      g.lineWidth = 1.2;
      g.stroke();
    }

    // Midrib and lateral veins
    g.strokeStyle = mixColor([178, 222, 134], [184, 188, 128], wiltAmt);
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(2, 0);
    g.quadraticCurveTo(len * 0.5, -len * 0.04 * side, len * 0.88, 0);
    g.stroke();

    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(len * 0.28, 0); g.lineTo(len * 0.46, -len * 0.19 * side);
    g.moveTo(len * 0.52, 0); g.lineTo(len * 0.68, -len * 0.15 * side);
    g.moveTo(len * 0.32, 0); g.lineTo(len * 0.48, len * 0.16 * side);
    g.stroke();

    g.restore();
  }

  function drawPlant(cx, baseY, potW, potH, opts) {
    const bend = opts.bend || 0; // -1 left to +1 right
    const wilt = opts.wilt || 0; // 0 upright to 1 wilted
    const lampLit = opts.lampLit || 0;
    const soilWet = opts.soilWet;
    const waterFlow = opts.waterFlow || 0;
    const phaseOff = opts.phaseOff || 0;

    drawTerracottaPot(cx, baseY, potW, potH, soilWet);

    const sway = (reducedMotion ? 0 : Math.sin(anim.time * 2.1 + phaseOff) * (wilt > 0.5 ? 1.5 : 3.2));
    const stemX0 = cx;
    const stemY0 = baseY - potH + 2;
    const stemH = isNarrow ? potH * 1.65 : potH * 1.85;

    // Bend + wilt kinematics along stem
    const bendOffsetX = bend * stemH * 0.52;
    const wiltOffsetX = wilt * stemH * 0.34;
    const wiltDropY = wilt * stemH * 0.58;

    const tipX = stemX0 + bendOffsetX + wiltOffsetX + sway;
    const tipY = stemY0 - stemH * (1 - Math.abs(bend) * 0.18) + wiltDropY;

    const c1x = stemX0 + bendOffsetX * 0.18 + wiltOffsetX * 0.08 + sway * 0.3;
    const c1y = stemY0 - stemH * 0.45 + wiltDropY * 0.08;
    const c2x = stemX0 + bendOffsetX * 0.65 + wiltOffsetX * 0.55 + sway * 0.7;
    const c2y = stemY0 - stemH * 0.92 + wiltDropY * 0.25;

    const ptOnStem = (t) => {
      const mt = 1 - t;
      return {
        x: mt * mt * mt * stemX0 + 3 * mt * mt * t * c1x + 3 * mt * t * t * c2x + t * t * t * tipX,
        y: mt * mt * mt * stemY0 + 3 * mt * mt * t * c1y + 3 * mt * t * t * c2y + t * t * t * tipY
      };
    };

    const stemColor = mixColor([78, 152, 62], [126, 138, 82], wilt);
    const stemW = isNarrow ? 5.6 : 7.4;

    // Stem shadow/outline
    g.lineCap = 'round';
    g.strokeStyle = 'rgba(34, 68, 28, 0.35)';
    g.lineWidth = stemW + 2.2;
    g.beginPath();
    g.moveTo(stemX0, stemY0);
    g.bezierCurveTo(c1x, c1y, c2x, c2y, tipX, tipY);
    g.stroke();

    // Main stem
    g.strokeStyle = stemColor;
    g.lineWidth = stemW;
    g.stroke();

    // Highlight / animated water flow rising inside stem
    if (waterFlow > 0.02) {
      const alpha = clamp(waterFlow, 0, 1) * 0.9;
      g.strokeStyle = 'rgba(130, 224, 255,' + (alpha * 0.65).toFixed(2) + ')';
      g.lineWidth = stemW * 0.55;
      g.stroke();

      // Animated rising light-blue pulses inside stem
      for (let i = 0; i < 6; i++) {
        const u = ((anim.time * 0.72) + i / 6) % 1;
        const p = ptOnStem(u);
        g.fillStyle = 'rgba(196, 245, 255,' + (alpha * (1 - u * 0.25)).toFixed(2) + ')';
        g.beginPath();
        g.arc(p.x, p.y, stemW * 0.42, 0, Math.PI * 2);
        g.fill();
      }
    }

    // Leaf nodes along stem
    const leafLen = isNarrow ? potW * 0.52 : potW * 0.54;
    const pLow = ptOnStem(0.46);
    const pMid = ptOnStem(0.72);
    const pTop = ptOnStem(0.98);

    // Angle leaves toward light in Step 1, or hang straight downward when wilting in Step 2
    const lightTilt = bend * 0.48;
    const droop = wilt * 1.12;

    drawLeaf(pLow.x, pLow.y, leafLen * 0.92, -Math.PI + 0.52 - droop + lightTilt * 0.55, lampLit, wilt, -1);
    drawLeaf(pLow.x, pLow.y, leafLen * 0.9, -0.52 + droop + lightTilt * 0.55, lampLit, wilt, 1);

    drawLeaf(pMid.x, pMid.y, leafLen * 1.0, -Math.PI + 0.62 - droop * 1.05 + lightTilt * 0.75, lampLit, wilt, -1);
    drawLeaf(pMid.x, pMid.y, leafLen * 0.96, -0.62 + droop * 1.05 + lightTilt * 0.75, lampLit, wilt, 1);

    // Crown baby leaf pair
    const topAngL = -Math.PI * 0.76 - droop * 0.8 + lightTilt * 0.9;
    const topAngR = -Math.PI * 0.24 + droop * 0.8 + lightTilt * 0.9;
    drawLeaf(pTop.x, pTop.y, leafLen * 0.76, topAngL, lampLit, wilt, -1);
    drawLeaf(pTop.x, pTop.y, leafLen * 0.76, topAngR, lampLit, wilt, 1);

    // Tiny pale-blue water sparkle in leaves during revival
    if (waterFlow > 0.15) {
      g.fillStyle = 'rgba(176, 240, 255,' + clamp(waterFlow * 0.6, 0, 0.6).toFixed(2) + ')';
      g.beginPath();
      g.arc(pMid.x, pMid.y, 4, 0, Math.PI * 2);
      g.arc(pTop.x, pTop.y, 3.5, 0, Math.PI * 2);
      g.fill();
    }
  }

  function drawLampAndCone() {
    const lx = getLampCurrentX();
    const baseY = layout.s1LampBaseY - anim.lampLift * 8;
    const towardRight = lx < layout.s1PlantX;
    const dir = towardRight ? 1 : -1;
    const sc = isNarrow ? 0.78 : 1.0;

    // Dashed snap ring on opposite side during act/result phase
    if (state.phase !== 'guess') {
      const oppX = state.lampSide === 'left' ? layout.s1LampRightX : layout.s1LampLeftX;
      const pulse = 0.45 + 0.35 * Math.sin(anim.time * 4.0);
      g.save();
      g.strokeStyle = 'rgba(255, 228, 128,' + (anim.lampDragging ? 0.92 : pulse).toFixed(2) + ')';
      g.lineWidth = 2.6;
      g.setLineDash([6, 5]);
      g.beginPath();
      g.ellipse(oppX, layout.s1LampBaseY, 30 * sc, 9 * sc, 0, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    }

    const headX = lx + dir * 28 * sc;
    const headY = baseY - 128 * sc;

    // Warm yellow light cone sweeping toward plant
    const targetX = layout.s1PlantX;
    const targetY = layout.s1PotBaseY - layout.s1PotH * 0.7;
    const coneGrad = g.createRadialGradient(headX, headY + 10 * sc, 6, targetX, targetY, (isNarrow ? 175 : 240));
    coneGrad.addColorStop(0, 'rgba(255, 236, 138, 0.56)');
    coneGrad.addColorStop(0.45, 'rgba(255, 218, 96, 0.24)');
    coneGrad.addColorStop(1, 'rgba(255, 200, 68, 0)');
    g.fillStyle = coneGrad;
    g.beginPath();
    g.moveTo(headX - dir * 10 * sc, headY - 6 * sc);
    g.lineTo(headX + dir * 14 * sc, headY + 14 * sc);
    g.lineTo(targetX + dir * 48 * sc, layout.deskY + 56 * sc);
    g.lineTo(targetX - dir * 74 * sc, layout.deskY + 56 * sc);
    g.closePath();
    g.fill();

    // Warm light pool on desk
    const poolGrad = g.createRadialGradient(targetX - dir * 12, layout.deskY + 22, 8, targetX - dir * 12, layout.deskY + 22, isNarrow ? 90 : 132);
    poolGrad.addColorStop(0, 'rgba(255, 232, 132, 0.34)');
    poolGrad.addColorStop(1, 'rgba(255, 224, 118, 0)');
    g.fillStyle = poolGrad;
    g.beginPath();
    g.ellipse(targetX - dir * 12, layout.deskY + 22, isNarrow ? 88 : 128, isNarrow ? 26 : 36, 0, 0, Math.PI * 2);
    g.fill();

    // Subtle floating dust motes in cone
    if (!reducedMotion) {
      g.fillStyle = 'rgba(255, 248, 198, 0.65)';
      for (let i = 0; i < 4; i++) {
        const u = ((anim.time * 0.22 + i * 0.27) % 1);
        const mx = lerp(headX, targetX, u) + Math.sin(anim.time * 1.4 + i) * 14;
        const my = lerp(headY + 12, targetY, u) + Math.cos(anim.time * 1.8 + i) * 8;
        g.beginPath();
        g.arc(mx, my, 2.2, 0, Math.PI * 2);
        g.fill();
      }
    }

    // Contact shadow
    g.fillStyle = 'rgba(18, 14, 10, 0.32)';
    g.beginPath();
    g.ellipse(lx, layout.s1LampBaseY + 3, 28 * sc, 7 * sc, 0, 0, Math.PI * 2);
    g.fill();

    // Articulated arm
    const elbowX = lx - dir * 18 * sc;
    const elbowY = baseY - 72 * sc;
    g.lineCap = 'round';
    g.strokeStyle = '#d4a259';
    g.lineWidth = 6 * sc;
    g.beginPath();
    g.moveTo(lx, baseY - 12 * sc);
    g.lineTo(elbowX, elbowY);
    g.lineTo(headX - dir * 8 * sc, headY - 4 * sc);
    g.stroke();

    // Elbow hinge
    g.fillStyle = '#8b6332';
    g.beginPath();
    g.arc(elbowX, elbowY, 5.5 * sc, 0, Math.PI * 2);
    g.fill();

    // Weighted base
    const baseGrad = g.createLinearGradient(lx - 26 * sc, 0, lx + 26 * sc, 0);
    baseGrad.addColorStop(0, '#3e848d');
    baseGrad.addColorStop(0.55, '#1f555c');
    baseGrad.addColorStop(1, '#14383d');
    g.fillStyle = baseGrad;
    g.beginPath();
    g.ellipse(lx, baseY - 4 * sc, 27 * sc, 10 * sc, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#4f99a3';
    g.beginPath();
    g.ellipse(lx, baseY - 10 * sc, 18 * sc, 6 * sc, 0, 0, Math.PI * 2);
    g.fill();

    // Lamp shade tilted toward plant
    g.save();
    g.translate(headX, headY);
    g.rotate(dir * 0.56);

    // Bulb glow inside
    g.fillStyle = '#fff9c4';
    g.beginPath();
    g.arc(0, 14 * sc, 11 * sc, 0, Math.PI * 2);
    g.fill();

    const shGrad = g.createLinearGradient(-22 * sc, -18 * sc, 22 * sc, 14 * sc);
    shGrad.addColorStop(0, '#5aa6b0');
    shGrad.addColorStop(0.5, '#1f555c');
    shGrad.addColorStop(1, '#163c41');
    g.fillStyle = shGrad;
    g.beginPath();
    g.moveTo(-12 * sc, -18 * sc);
    g.quadraticCurveTo(-24 * sc, -2 * sc, -26 * sc, 14 * sc);
    g.lineTo(26 * sc, 14 * sc);
    g.quadraticCurveTo(24 * sc, -2 * sc, 12 * sc, -18 * sc);
    g.closePath();
    g.fill();

    // Rim of shade
    g.fillStyle = '#f8e6a2';
    g.beginPath();
    g.ellipse(0, 14 * sc, 26 * sc, 6 * sc, 0, 0, Math.PI * 2);
    g.fill();

    g.restore();

    // Subtle drag handle hint ring when act phase & never moved
    if (state.phase === 'act' && !state.hasMovedLampOnce && !anim.lampDragging && state.days === 0) {
      const p = 0.5 + 0.5 * Math.sin(anim.time * 4.5);
      g.strokeStyle = 'rgba(255, 232, 132,' + (0.45 + p * 0.45).toFixed(2) + ')';
      g.lineWidth = 2.5;
      g.beginPath();
      g.arc(lx, baseY - 12 * sc, (30 + p * 6) * sc, 0, Math.PI * 2);
      g.stroke();
    }
  }

  function drawShelfAndCan() {
    const { shelfX, shelfY, shelfW, canScale } = layout;

    // Wall shelf holding watering can
    g.fillStyle = 'rgba(42, 26, 12, 0.16)';
    roundRect(shelfX + 4, shelfY + 6, shelfW, 12, 4);
    g.fill();
    g.fillStyle = '#aa7a4f';
    roundRect(shelfX, shelfY, shelfW, 12, 4);
    g.fill();
    g.fillStyle = '#7e5633';
    g.fillRect(shelfX + 12, shelfY + 12, 8, 12);
    g.fillRect(shelfX + shelfW - 20, shelfY + 12, 8, 12);

    // Draw watering can
    const cx = anim.canPos.x;
    const cy = anim.canPos.y;
    const sc = canScale;

    if (state.phase !== 'guess' && state.rightWilted && !state.rightWatered && !anim.canDragging && anim.canPourTimer <= 0) {
      const p = 0.5 + 0.5 * Math.sin(anim.time * 4.5);
      g.strokeStyle = 'rgba(31, 85, 92,' + (0.35 + p * 0.45).toFixed(2) + ')';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(cx, cy, (34 + p * 7) * sc, 0, Math.PI * 2);
      g.stroke();
    }

    g.save();
    g.translate(cx, cy);
    g.rotate(anim.canTilt);
    g.scale(sc, sc);

    // Handle on right side
    g.strokeStyle = '#1f555c';
    g.lineWidth = 5.5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(14, -14);
    g.bezierCurveTo(36, -18, 36, 16, 16, 16);
    g.stroke();

    // Long spout pointing left
    const spGrad = g.createLinearGradient(-40, 0, -10, 0);
    spGrad.addColorStop(0, '#509ca6');
    spGrad.addColorStop(1, '#2a6f78');
    g.fillStyle = spGrad;
    g.beginPath();
    g.moveTo(-14, 14);
    g.lineTo(-42, -6);
    g.lineTo(-39, -12);
    g.lineTo(-10, 2);
    g.closePath();
    g.fill();

    // Brass sprinkler rose
    g.fillStyle = '#d4a259';
    g.beginPath();
    g.ellipse(-42, -9, 5, 9, -0.5, 0, Math.PI * 2);
    g.fill();

    // Body
    const bodyGrad = g.createLinearGradient(-20, 0, 20, 0);
    bodyGrad.addColorStop(0, '#5eaab5');
    bodyGrad.addColorStop(0.45, '#347d87');
    bodyGrad.addColorStop(1, '#1f555c');
    g.fillStyle = bodyGrad;
    roundRect(-20, -16, 40, 36, 8);
    g.fill();

    // Specular highlight stripe
    g.fillStyle = 'rgba(255,255,255,0.28)';
    roundRect(-12, -11, 7, 26, 3);
    g.fill();

    // Top rim band
    g.fillStyle = '#245e66';
    roundRect(-22, -19, 44, 7, 3);
    g.fill();

    g.restore();

    // Pouring water droplets
    g.fillStyle = '#5ac8f5';
    anim.droplets.forEach((d) => {
      g.beginPath();
      g.ellipse(d.x, d.y, d.r * 0.85, d.r * 1.25, 0, 0, Math.PI * 2);
      g.fill();
    });
  }

  function drawPillLabel(cx, cy, text, activeTone) {
    g.save();
    g.font = 'bold 15px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
    const tw = g.measureText(text).width;
    const pw = Math.max(62, tw + 16);
    const ph = 26;

    g.fillStyle = activeTone === 'wet' ? '#e6f5f7' : (activeTone === 'dry' ? '#fff3e8' : '#ffffff');
    g.strokeStyle = activeTone === 'wet' ? '#1f555c' : (activeTone === 'dry' ? '#d47c55' : '#9bb4b8');
    g.lineWidth = 2;
    roundRect(cx - pw / 2, cy - ph / 2, pw, ph, 13);
    g.fill();
    g.stroke();

    g.fillStyle = '#1f3436';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, cx, cy + 1);
    g.restore();
  }

  function drawCalendar() {
    const { calX, calY, calW, calH } = layout;
    const headH = 26;
    const bodyY = calY + headH;
    const bodyH = calH - headH;

    // Shadow
    g.fillStyle = 'rgba(20, 20, 20, 0.22)';
    roundRect(calX + 3, calY + 5, calW, calH, 10);
    g.fill();

    // Base card
    g.fillStyle = '#ffffff';
    g.strokeStyle = '#c5d6d8';
    g.lineWidth = 2;
    roundRect(calX, calY, calW, calH, 10);
    g.fill();
    g.stroke();

    // Teal header band
    g.fillStyle = '#1f555c';
    roundRect(calX, calY, calW, headH + 6, 10);
    g.fill();
    g.fillRect(calX, calY + headH - 2, calW, 4);

    // Label >= 15px
    g.fillStyle = '#ffffff';
    g.font = 'bold 15px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('過了幾天', calX + calW / 2, calY + headH / 2 + 1);

    // Spiral rings
    g.fillStyle = '#d7e6e8';
    for (let i = 0; i < 3; i++) {
      const rx = calX + calW * (0.24 + i * 0.26);
      roundRect(rx - 3, calY - 5, 6, 10, 3);
      g.fill();
    }

    const shownNum = anim.calFlipping ? anim.calFrom + 1 : state.days;
    const prevNum = anim.calFrom;

    // Underlying next day number
    g.fillStyle = '#1f3436';
    g.font = 'bold ' + (isNarrow ? 26 : 32) + 'px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(String(shownNum), calX + calW / 2, bodyY + bodyH / 2 + 2);

    // Flipping page animation
    if (anim.calFlipping) {
      const p = anim.calFlipProgress;
      const cos = Math.cos(p * Math.PI);
      const scaleY = Math.max(0.04, Math.abs(cos));
      const numToDraw = p < 0.5 ? prevNum : shownNum;

      g.save();
      g.translate(calX + calW / 2, bodyY);
      g.scale(1, scaleY);
      g.fillStyle = p < 0.5 ? '#fdfdfd' : '#eaf2f3';
      g.strokeStyle = '#c5d6d8';
      g.lineWidth = 1.5;
      roundRect(-calW / 2 + 2, 0, calW - 4, bodyH - 2, 6);
      g.fill();
      g.stroke();

      g.fillStyle = '#1f3436';
      g.globalAlpha = clamp(scaleY * 1.4, 0.25, 1);
      g.fillText(String(numToDraw), 0, bodyH / 2 + 2);
      g.restore();
    }
  }

  function drawFly(x, y, ang, trapped) {
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    const sc = isNarrow ? 0.85 : 1.08;
    g.scale(sc, sc);

    // Buzzing translucent wings
    const wingFlap = reducedMotion ? 0.35 : Math.sin(anim.time * 48) * 0.45;
    g.fillStyle = 'rgba(220, 240, 250, 0.72)';
    g.strokeStyle = 'rgba(110, 130, 145, 0.55)';
    g.lineWidth = 1;

    g.save();
    g.rotate(-0.6 + wingFlap);
    g.beginPath();
    g.ellipse(-6, -12, 6, 13, -0.35, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.restore();

    g.save();
    g.rotate(0.6 - wingFlap);
    g.beginPath();
    g.ellipse(6, -12, 6, 13, 0.35, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.restore();

    // Little legs
    g.strokeStyle = '#252a30';
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(-4, 4); g.lineTo(-10, 10);
    g.moveTo(0, 6); g.lineTo(-2, 13);
    g.moveTo(4, 4); g.lineTo(10, 10);
    g.stroke();

    // Abdomen + thorax
    g.fillStyle = '#333b42';
    g.beginPath();
    g.ellipse(0, 4, 9, 6.5, 0, 0, Math.PI * 2);
    g.fill();

    // Subtle sheen stripes
    g.strokeStyle = 'rgba(148, 175, 195, 0.45)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(1, -1); g.lineTo(1, 9);
    g.moveTo(5, 0); g.lineTo(5, 8);
    g.stroke();

    // Head + compound red eyes
    g.fillStyle = '#24292e';
    g.beginPath();
    g.arc(-9, 1, 5.5, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = trapped ? '#7a2525' : '#9c3636';
    g.beginPath();
    g.arc(-11, -1, 2.8, 0, Math.PI * 2);
    g.arc(-9.5, 3, 2.6, 0, Math.PI * 2);
    g.fill();

    g.restore();
  }

  function drawStep3VenusFlytrap() {
    // Sunny close-up garden backdrop
    const bgGrad = g.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#dcf0d8');
    bgGrad.addColorStop(0.65, '#f2f7e4');
    bgGrad.addColorStop(1, '#dce5c8');
    g.fillStyle = bgGrad;
    g.fillRect(0, 0, W, H);

    // Soft blurred background foliage circles
    g.fillStyle = 'rgba(126, 176, 108, 0.22)';
    g.beginPath();
    g.arc(W * 0.14, H * 0.22, W * 0.16, 0, Math.PI * 2);
    g.arc(W * 0.86, H * 0.72, W * 0.19, 0, Math.PI * 2);
    g.arc(W * 0.18, H * 0.82, W * 0.14, 0, Math.PI * 2);
    g.fill();

    const { trapCX, trapCY, trapR } = layout;
    const close = anim.closeVal; // 0 open, 1 snapped shut
    const breathe = reducedMotion ? 0 : Math.sin(anim.time * 1.9) * 2.5;
    const shakeX = (!reducedMotion && anim.shiverTimer > 0) ? Math.sin(anim.time * 58) * 5 * (anim.shiverTimer / 0.38) : 0;

    g.save();
    g.translate(trapCX + shakeX, trapCY + breathe);

    // Thick fleshy leaf petiole coming from bottom-left pot direction
    const petGrad = g.createLinearGradient(-trapR * 0.2, trapR * 0.4, -trapR * 0.65, H - trapCY);
    petGrad.addColorStop(0, '#6aa94c');
    petGrad.addColorStop(1, '#3b732a');
    g.fillStyle = petGrad;
    g.beginPath();
    g.moveTo(-trapR * 0.26, trapR * 0.26);
    g.quadraticCurveTo(-trapR * 0.55, trapR * 0.85, -trapR * 0.72, H - trapCY + 24);
    g.lineTo(-trapR * 0.18, H - trapCY + 24);
    g.quadraticCurveTo(trapR * 0.05, trapR * 0.75, trapR * 0.28, trapR * 0.28);
    g.closePath();
    g.fill();

    // Opening geometry
    const backTilt = lerp(0.58, 0.05, close);
    const frontTilt = lerp(0.76, 0.08, close);
    const backCy = lerp(-trapR * 0.38, -trapR * 0.08, close);
    const frontCy = lerp(trapR * 0.16, trapR * 0.05, close);
    const lobeRx = trapR * 0.92;
    const lobeRyBack = trapR * lerp(0.56, 0.44, close);
    const lobeRyFront = trapR * lerp(0.48, 0.44, close);

    // Upper / Back outer green rim
    g.fillStyle = '#5f9e42';
    g.beginPath();
    g.ellipse(0, backCy, lobeRx * 1.03, lobeRyBack * 1.06, 0, Math.PI, Math.PI * 2);
    g.quadraticCurveTo(lobeRx, 6, 0, 12);
    g.quadraticCurveTo(-lobeRx, 6, -lobeRx * 1.03, backCy);
    g.closePath();
    g.fill();

    // Upper / Back red inner lining (visible when open)
    if (close < 0.96) {
      const redGrad = g.createRadialGradient(0, backCy + 20, 8, 0, backCy + 10, lobeRx);
      redGrad.addColorStop(0, '#c8353f');
      redGrad.addColorStop(0.62, '#dc5654');
      redGrad.addColorStop(0.9, '#b5bf57');
      redGrad.addColorStop(1, '#6aa846');
      g.fillStyle = redGrad;
      g.beginPath();
      g.ellipse(0, backCy + 8 * backTilt, lobeRx * 0.94, lobeRyBack * 0.9, 0, Math.PI, Math.PI * 2);
      g.quadraticCurveTo(lobeRx * 0.85, 8, 0, 10);
      g.quadraticCurveTo(-lobeRx * 0.85, 8, -lobeRx * 0.94, backCy + 8 * backTilt);
      g.closePath();
      g.fill();

      // Tiny nectar dot glands inside
      g.fillStyle = 'rgba(255, 210, 195, 0.25)';
      for (let i = -3; i <= 3; i++) {
        g.beginPath();
        g.arc(i * lobeRx * 0.2, backCy * 0.55 + Math.abs(i) * 5, 2.5, 0, Math.PI * 2);
        g.fill();
      }
    }

    // Back row of spines/cilia
    const numSpines = 9;
    const drawCiliaRow = (dirY, baseArcY, rx, curveH, phaseOffset) => {
      g.lineCap = 'round';
      for (let i = 0; i < numSpines; i++) {
        const u = (i + 0.5 + phaseOffset) / numSpines;
        if (u <= 0.04 || u >= 0.96) continue;
        const ang = Math.PI + u * Math.PI;
        const sx = Math.cos(ang) * rx;
        const sy = baseArcY + Math.sin(ang) * curveH;
        const spineLen = trapR * (0.28 + 0.1 * Math.sin(u * Math.PI));
        const tipX = sx + Math.cos(ang) * lerp(spineLen * 0.45, -spineLen * 0.1, close);
        const tipY = sy + dirY * lerp(spineLen, spineLen * 0.92, close);

        g.strokeStyle = '#6db046';
        g.lineWidth = isNarrow ? 3.5 : 4.6;
        g.beginPath();
        g.moveTo(sx, sy);
        g.quadraticCurveTo(sx + Math.cos(ang) * 4, (sy + tipY) * 0.5, tipX, tipY);
        g.stroke();

        g.strokeStyle = '#b9dc78';
        g.lineWidth = 1.4;
        g.stroke();
      }
    };

    // Back cilia pointing up when open, sweeping down to interlock when closed
    drawCiliaRow(lerp(-1, 1, close), backCy + 4, lobeRx * 0.98, lobeRyBack * 0.92, -0.2);

    // Trigger hairs (3 sensitive bristles inside mouth)
    const computedHairs = [];
    const hairSpecs = [
      { ox: -trapR * 0.38, oy: lerp(-trapR * 0.24, -trapR * 0.02, close), tilt: -0.22 },
      { ox: 0, oy: lerp(-trapR * 0.16, 0, close), tilt: 0 },
      { ox: trapR * 0.38, oy: lerp(-trapR * 0.24, -trapR * 0.02, close), tilt: 0.22 }
    ];

    if (close < 0.88) {
      const hLen = trapR * 0.33 * (1 - close * 0.7);
      hairSpecs.forEach((hs, idx) => {
        const glow = anim.hairGlow[idx];
        const worldX = trapCX + shakeX + hs.ox;
        const worldY = trapCY + breathe + hs.oy - hLen * 0.45;
        computedHairs.push({ x: worldX, y: worldY });

        // Welcoming tap ripple in act phase
        if (state.phase === 'act' && !state.trapClosed && anim.flyDemo === 'idle') {
          const p = (anim.time * 1.15 + idx * 0.33) % 1;
          g.strokeStyle = 'rgba(255, 245, 190,' + ((1 - p) * 0.55).toFixed(2) + ')';
          g.lineWidth = 2;
          g.beginPath();
          g.arc(hs.ox, hs.oy - hLen * 0.42, 6 + p * 18, 0, Math.PI * 2);
          g.stroke();
        }

        // Glow aura when touched
        if (glow > 0.02) {
          const hGrad = g.createRadialGradient(hs.ox, hs.oy - hLen * 0.45, 2, hs.ox, hs.oy - hLen * 0.45, 28);
          hGrad.addColorStop(0, 'rgba(255, 250, 172,' + (glow * 0.95).toFixed(2) + ')');
          hGrad.addColorStop(1, 'rgba(255, 224, 96, 0)');
          g.fillStyle = hGrad;
          g.beginPath();
          g.arc(hs.ox, hs.oy - hLen * 0.45, 28, 0, Math.PI * 2);
          g.fill();
        }

        // Hair base & bristle
        g.fillStyle = glow > 0.1 ? '#fff7a8' : '#73161c';
        g.beginPath();
        g.ellipse(hs.ox, hs.oy, 5.5, 3.5, 0, 0, Math.PI * 2);
        g.fill();

        g.strokeStyle = glow > 0.1 ? '#ffffdc' : '#f4ecd2';
        g.lineWidth = glow > 0.1 ? 3.8 : 2.8;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(hs.ox, hs.oy);
        g.lineTo(hs.ox + Math.sin(hs.tilt) * hLen, hs.oy - Math.cos(hs.tilt) * hLen);
        g.stroke();
      });
      layout.hairs = computedHairs;
    }

    // If fly is trapped, draw it silhouetted inside before front lobe closes over
    if (state.flyTrapped && close >= 0.45) {
      drawFly(Math.sin(anim.time * 16) * 3, -6, 0.25, true);
    }

    // Front / Lower lobe outer green shell
    const fGrad = g.createLinearGradient(0, frontCy - lobeRyFront, 0, frontCy + lobeRyFront);
    fGrad.addColorStop(0, '#78be51');
    fGrad.addColorStop(0.5, '#589a3b');
    fGrad.addColorStop(1, '#396f25');
    g.fillStyle = fGrad;
    g.beginPath();
    if (close < 0.5) {
      g.moveTo(-lobeRx * 1.02, 0);
      g.quadraticCurveTo(0, lerp(frontCy - trapR * 0.08, -lobeRyFront * 0.65, close * 2), lobeRx * 1.02, 0);
      g.quadraticCurveTo(lobeRx * 0.78, lobeRyFront * 1.15, 0, lobeRyFront * 1.18);
      g.quadraticCurveTo(-lobeRx * 0.78, lobeRyFront * 1.15, -lobeRx * 1.02, 0);
    } else {
      const k = (close - 0.5) * 2;
      g.moveTo(-lobeRx * 1.02, 0);
      g.quadraticCurveTo(0, lerp(-trapR * 0.22, -trapR * 0.52, k), lobeRx * 1.02, 0);
      g.quadraticCurveTo(lobeRx * 0.85, lobeRyFront * 1.02, 0, lobeRyFront * 1.06);
      g.quadraticCurveTo(-lobeRx * 0.85, lobeRyFront * 1.02, -lobeRx * 1.02, 0);
    }
    g.closePath();
    g.fill();

    // Subtle veins on front outer green shell
    g.strokeStyle = 'rgba(42, 86, 26, 0.25)';
    g.lineWidth = 1.6;
    for (let i = -3; i <= 3; i++) {
      g.beginPath();
      g.moveTo(i * lobeRx * 0.14, lobeRyFront * 0.92);
      g.quadraticCurveTo(i * lobeRx * 0.2, lobeRyFront * 0.3, i * lobeRx * 0.24, -lobeRyFront * (close * 0.35));
      g.stroke();
    }

    // Front rim border
    g.strokeStyle = '#97cf66';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(-lobeRx * 0.98, 2);
    g.quadraticCurveTo(0, lerp(frontCy - trapR * 0.06, -trapR * 0.5, close), lobeRx * 0.98, 2);
    g.stroke();

    // Front interlocking cilia/spines (offset +0.3 to alternate cleanly like cage bars!)
    drawCiliaRow(lerp(0.65, -1.0, close), lerp(8, -trapR * 0.14, close), lobeRx * 0.96, lobeRyFront * lerp(0.18, 0.52, close), 0.3);

    // Subtle hint label on bottom of pot-less close-up if touched once
    if (state.trapTouches === 1 && !state.trapClosed) {
      drawPillLabel(0, -trapR * 0.95, '再碰一次！', 'dry');
    }

    g.restore();

    // Free flying fly (when not yet trapped)
    if (!state.flyTrapped) {
      drawFly(anim.flyX * W, anim.flyY * H, anim.flyAngle, false);
    }
  }

  function drawSparkles() {
    if (anim.sparkles.length === 0) return;
    anim.sparkles.forEach((sp) => {
      const a = clamp(1 - sp.life / sp.maxLife, 0, 1);
      g.save();
      g.translate(sp.x, sp.y);
      g.globalAlpha = a;
      g.fillStyle = sp.color;
      const s = sp.size * (0.6 + 0.4 * a);
      g.beginPath();
      g.moveTo(0, -s);
      g.lineTo(s * 0.32, -s * 0.32);
      g.lineTo(s, 0);
      g.lineTo(s * 0.32, s * 0.32);
      g.lineTo(0, s);
      g.lineTo(-s * 0.32, s * 0.32);
      g.lineTo(-s, 0);
      g.lineTo(-s * 0.32, -s * 0.32);
      g.closePath();
      g.fill();
      g.restore();
    });
  }

  function render() {
    g.save();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);

    if (state.step === 1) {
      drawRoomAndWindow(true);
      drawLampAndCone();
      drawPlant(layout.s1PlantX, layout.s1PotBaseY, layout.s1PotW, layout.s1PotH, {
        bend: anim.bendVal,
        wilt: 0,
        lampLit: 1,
        soilWet: 0.9,
        waterFlow: 0,
        phaseOff: 0
      });
      drawCalendar();
    } else if (state.step === 2) {
      drawRoomAndWindow(false);
      // Left pot: watered
      drawPlant(layout.s2LeftX, layout.s2PotBaseY, layout.s2PotW, layout.s2PotH, {
        bend: 0,
        wilt: 0,
        lampLit: 0,
        soilWet: anim.leftSoilWet,
        waterFlow: anim.canPourSide === 'left' && anim.canPourTimer > 0 ? 0.8 : 0,
        phaseOff: 0.4
      });
      drawPillLabel(layout.s2LeftX, layout.s2PotBaseY + (isNarrow ? 21 : 24), '有澆水', 'wet');

      // Right pot: unwatered -> wilted -> watered -> revived
      drawPlant(layout.s2RightX, layout.s2PotBaseY, layout.s2PotW, layout.s2PotH, {
        bend: 0,
        wilt: anim.wiltVal,
        lampLit: 0,
        soilWet: anim.rightSoilWet,
        waterFlow: anim.waterFlowTimer > 0 ? clamp(anim.waterFlowTimer / 1.0, 0, 1) : 0,
        phaseOff: 1.9
      });
      const rLabel = state.rightWatered ? (state.rightWilted ? '剛澆水' : '有澆水') : '沒澆水';
      const rTone = state.rightWatered ? 'wet' : (state.rightWilted ? 'dry' : 'plain');
      drawPillLabel(layout.s2RightX, layout.s2PotBaseY + (isNarrow ? 21 : 24), rLabel, rTone);

      drawCalendar();
      drawShelfAndCan();
    } else {
      drawStep3VenusFlytrap();
    }

    drawSparkles();
    g.restore();
  }

  // Poster shot setup
  if (isPoster) {
    state.step = 1;
    state.phase = 'result';
    state.guesses[1] = 'right';
    state.lampSide = 'right';
    state.growthLampSide = 'right';
    state.days = 3;
    anim.lampNormX = 1;
    anim.bendVal = 1;
    anim.targetBend = 1;
  }

  renderUI();
  resize();

  const ro = new ResizeObserver(() => resize());
  if (canvas.parentElement) ro.observe(canvas.parentElement);

  const stopTick = ctx && typeof ctx.onTick === 'function'
    ? ctx.onTick((arg1) => {
        if (destroyed) return;
        let dt = 0.016;
        if (typeof arg1 === 'object' && arg1 !== null && typeof arg1.dt === 'number') {
          dt = arg1.dt > 1 ? arg1.dt / 1000 : arg1.dt;
        } else if (typeof arg1 === 'number') {
          if (arg1 >= 0 && arg1 < 1) {
            dt = arg1;
          } else if (arg1 >= 1 && arg1 <= 100) {
            dt = arg1 / 1000;
          } else if (prevTickArg !== null && arg1 > prevTickArg) {
            dt = (arg1 - prevTickArg) / 1000;
          }
          prevTickArg = arg1;
        }
        dt = clamp(Number.isFinite(dt) ? dt : 0.016, 0, 0.05);
        update(dt);
        render();
      })
    : null;

  // Test hook API
  const api = {
    setStep(n) {
      enterStep(n, false);
      return getPublicState();
    },
    setParam(key, value) {
      if (key === 'phase' && (value === 'guess' || value === 'act' || value === 'result')) {
        state.phase = value;
      } else if (key === 'lampSide' && (value === 'left' || value === 'right')) {
        state.lampSide = value;
        anim.lampNormX = value === 'right' ? 1 : 0;
        if (value === 'right') state.hasMovedLampOnce = true;
      } else if (key === 'days') {
        const d = Math.max(0, Math.round(Number(value) || 0));
        state.days = d;
        anim.calFrom = d;
        anim.calQueue = 0;
        anim.calFlipping = false;
        if (state.step === 1) {
          state.growthLampSide = state.lampSide;
          anim.targetBend = d <= 0 ? 0 : (state.lampSide === 'right' ? 1 : -1);
          anim.bendVal = anim.targetBend;
        } else if (state.step === 2) {
          if (d >= 3 && !state.rightWatered) {
            state.rightWilted = true;
            anim.targetWilt = 1;
            anim.wiltVal = 1;
          } else if (state.rightWatered) {
            state.rightWilted = false;
            anim.targetWilt = 0;
            anim.wiltVal = 0;
          }
        }
      } else if (key === 'rightWatered') {
        state.rightWatered = Boolean(value);
        anim.rightSoilWet = state.rightWatered ? 1 : 0.25;
      } else if (key === 'rightWilted') {
        state.rightWilted = Boolean(value);
        anim.targetWilt = state.rightWilted ? 1 : 0;
        anim.wiltVal = anim.targetWilt;
      } else if (key === 'trapTouches') {
        const tt = clamp(Math.round(Number(value) || 0), 0, 2);
        state.trapTouches = tt;
        anim.touchWindow = tt === 1 ? 6.0 : 0;
        if (tt >= 2) {
          state.trapClosed = true;
          anim.targetClose = 1;
          anim.closeVal = 1;
        }
      } else if (key === 'trapClosed') {
        state.trapClosed = Boolean(value);
        anim.targetClose = state.trapClosed ? 1 : 0;
        anim.closeVal = anim.targetClose;
        if (!state.trapClosed) {
          state.trapTouches = 0;
          state.flyTrapped = false;
        }
      } else if (key === 'guess') {
        state.guesses[state.step] = value;
      } else if (key === 'muted') {
        localMuted = Boolean(value);
        syncMuteUi();
      }
      renderUI();
      render();
      return getPublicState();
    },
    run() {
      runDemo();
      return getPublicState();
    },
    state: getPublicState
  };

  window.__labs = window.__labs || {};
  window.__labs[LAB_ID] = api;

  function destroy() {
    destroyed = true;
    ro.disconnect();
    if (typeof stopTick === 'function') stopTick();
    if (audioCtx && typeof audioCtx.close === 'function') {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    if (window.__labs && window.__labs[LAB_ID] === api) {
      delete window.__labs[LAB_ID];
    }
  }

  return { reset: fullReset, destroy };
}
