export const css = ".lab{--lab-card:#ffffff;--lab-bg:#f4f8f8;--lab-border:#d7e6e8;--lab-radius:14px;--lab-text:#1f3436;--lab-muted:#5e7376;--lab-primary:#1f555c;--lab-primary-soft:#e6f5f7;--lab-accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--lab-text);background:var(--lab-bg);border:1px solid var(--lab-border);border-radius:var(--lab-radius);padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden;display:flex;flex-direction:column;gap:10px}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%}.lab-top .ck-ui-tabs{display:flex;align-items:center;gap:6px;flex:1 1 auto;min-width:0}.lab-top .ck-ui-tab{min-height:44px;min-width:44px;flex:1 1 0;display:inline-flex;align-items:center;justify-content:center;gap:4px}.lab.is-narrow .tab-txt{display:none}.lab-top .ck-ui-icon{min-height:44px;min-width:44px;flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border:1px solid var(--lab-border);border-radius:var(--lab-radius);overflow:hidden;background:#c8eaf6;line-height:0}.lab-canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none;cursor:default}.lab-canvas:focus-visible{outline:3px solid var(--lab-primary);outline-offset:-3px}.lab-panels{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:10px;align-items:stretch;width:100%}.lab.is-narrow .lab-panels{grid-template-columns:minmax(0,1fr)}.lab-card{background:var(--lab-card);border:1px solid var(--lab-border);border-radius:var(--lab-radius);padding:12px 14px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-step-badge{display:inline-flex;align-items:center;align-self:flex-start;background:var(--lab-primary-soft);color:var(--lab-primary);border-radius:999px;padding:3px 10px;font-size:14px;font-weight:700;line-height:1.4}.lab-msg-body{display:flex;flex-direction:column;gap:6px}.lab-prompt{margin:0;font-size:18px;font-weight:700;line-height:1.45;color:var(--lab-text);overflow-wrap:break-word}.lab-sub{margin:0;font-size:16px;font-weight:500;line-height:1.45;color:var(--lab-text);overflow-wrap:break-word}.lab-result-head{margin:0;font-size:18px;font-weight:700;line-height:1.4;color:var(--lab-primary);overflow-wrap:break-word}.lab-result-head.is-retry{color:#8c4a32}.lab-quote{margin:0;padding:8px 10px;border-left:4px solid var(--lab-accent);background:#fdf6f3;border-radius:0 8px 8px 0;font-size:15px;line-height:1.45;color:var(--lab-text);overflow-wrap:break-word}.lab-choices{display:flex;flex-direction:column;gap:8px;width:100%}.lab-choices .ck-ui-choice{width:100%;min-height:44px;display:flex;align-items:center;justify-content:flex-start;gap:8px}.lab-ctrl{justify-content:space-between}.lab-ctrl-actions{display:flex;flex-direction:column;gap:8px;width:100%}.lab-ops{display:flex;flex-wrap:wrap;gap:8px;width:100%}.lab-ops .ck-ui-op{min-height:44px;flex:1 1 44%;display:inline-flex;align-items:center;justify-content:center;gap:4px}.lab-ops.is-single .ck-ui-op{flex:1 1 100%}.lab-sec-wrap{display:flex;width:100%}.lab-sec-wrap .ck-ui-sec{min-height:44px;width:100%;display:inline-flex;align-items:center;justify-content:center}.lab-ctrl .ck-ui-nav{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;margin-top:auto}.lab-ctrl .ck-ui-prev,.lab-ctrl .ck-ui-next{min-height:44px;flex:1 1 0;display:inline-flex;align-items:center;justify-content:center}.lab-hint{margin:0;font-size:15px;line-height:1.45;color:var(--lab-muted)}";
export const html = "<div class=\"lab\" data-lab-id=\"A3_shadow_day\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\" aria-label=\"步驟一：早上的影子\"><span class=\"tab-num\">①</span><span class=\"tab-txt\">早上的影子</span></button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\" aria-label=\"步驟二：拖動太陽\"><span class=\"tab-num\">②</span><span class=\"tab-txt\">拖動太陽</span></button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\" aria-label=\"步驟三：做一次探究\"><span class=\"tab-num\">③</span><span class=\"tab-txt\">做一次探究</span></button></div><button type=\"button\" class=\"ck-ui-icon\" data-action=\"mute\" aria-label=\"靜音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\" data-stage><canvas class=\"lab-canvas\" data-canvas tabindex=\"0\" role=\"img\" aria-label=\"操場上的旗竿、太陽和影子互動圖\"></canvas></div><div class=\"lab-panels\"><section class=\"lab-card lab-msg\" aria-live=\"polite\"><span class=\"lab-step-badge\" data-badge>① 早上的影子</span><div class=\"lab-msg-body\"><p class=\"lab-prompt\" data-question></p><p class=\"lab-sub\" data-sub hidden></p><p class=\"lab-result-head\" data-result-head hidden></p><p class=\"lab-sub\" data-result-finding hidden></p><p class=\"lab-quote\" data-quote hidden></p></div><div class=\"lab-choices\" data-choices></div></section><section class=\"lab-card lab-ctrl\" aria-label=\"操作區\"><div class=\"lab-ctrl-actions\" data-ctrl-actions hidden><div class=\"lab-ops\" data-ops></div><div class=\"lab-sec-wrap\"><button type=\"button\" class=\"ck-ui-sec\" data-action=\"retry\">再試一次</button></div></div><p class=\"lab-hint\" data-wait-hint>先猜一猜，再動手試試看！</p><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-action=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-action=\"next\">下一步 →</button></div></section></div></div>";
const LAB_ID = 'A3_shadow_day';
const FONT_STACK = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
const MAX_NORM_LEN = Math.hypot(1, 0.18);

const SLOT_META = {
  morning: { label: '早上', sun: 0.12, color: '#f2855e', stroke: '#b84c2b' },
  noon: { label: '中午', sun: 0.50, color: '#f2c14e', stroke: '#a87b12' },
  evening: { label: '傍晚', sun: 0.88, color: '#8d6ca8', stroke: '#553a6e' },
};
const SLOT_ORDER = ['morning', 'noon', 'evening'];

const STEPS = {
  1: {
    badge: '① 早上的影子',
    question: '早上太陽在左邊，影子會在哪一邊？',
    choices: [
      { id: 'right', label: '👉 右邊' },
      { id: 'left', label: '👈 左邊' },
      { id: 'none', label: '⬇️ 沒有影子' },
    ],
    answer: 'right',
    doHint: '按「看影子」或直接點太陽，試試看！',
    resRight: '猜對了！影子在太陽的另一邊。',
    resWrong: '沒猜對，影子在太陽的另一邊。',
    finding: '早上的影子長長的。',
    quote: '課本說：影子總是朝著同一個方向嗎？',
    ops: [{ id: 'showShadow', label: '看影子' }],
  },
  2: {
    badge: '② 拖動太陽',
    question: '中午太陽在最高的地方，影子會怎樣？',
    choices: [
      { id: 'shorter', label: '🟫 變短' },
      { id: 'longer', label: '🟫🟫🟫 變長' },
      { id: 'same', label: '➡️ 不變' },
    ],
    answer: 'shorter',
    doHint: '沿著虛線拖太陽，或按「示範」！',
    resRight: '猜對了！中午太陽高，影子短。',
    resWrong: '沒猜對，中午太陽高，影子短。',
    finding: '太陽移動，影子也會跟著移動。',
    quote: '課本說：影子的位置在一整天當中會如何改變？',
    ops: [{ id: 'demo', label: '示範' }],
  },
  3: {
    badge: '③ 做一次探究',
    question: '怎樣才能知道答案？',
    choices: [
      { id: 'observe', label: '👀 一天看好幾次，做記號' },
      { id: 'think', label: '💭 用想的就好' },
    ],
    answer: 'observe',
    doHint: '按「早上」「中午」「傍晚」做記號。也可拖太陽後按「做記號」！',
    resRight: '猜對了！觀察和做記號，就能找到答案。',
    resWrong: '沒猜對，觀察和做記號，就能找到答案。',
    finding: '影子一整天都在改變方向。',
    quote: '課本說：有些問題可以透過科學探究來回答。',
    ops: [
      { id: 'markMorning', label: '早上', slot: 'morning' },
      { id: 'markNoon', label: '中午', slot: 'noon' },
      { id: 'markEvening', label: '傍晚', slot: 'evening' },
      { id: 'markNow', label: '做記號' },
    ],
  },
};

function clamp(v, min, max) {
  return v < min ? min : (v > max ? max : v);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function round3(n) {
  return Math.round(n * 1000) / 1000;
}

function lerpRGB(c1, c2, t) {
  const k = clamp(t, 0, 1);
  return `rgb(${Math.round(lerp(c1[0], c2[0], k))}, ${Math.round(lerp(c1[1], c2[1], k))}, ${Math.round(lerp(c1[2], c2[2], k))})`;
}

function easeInOutQuad(t) {
  const k = clamp(t, 0, 1);
  return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
}

function getSlotForSun(sun) {
  if (sun < 0.34) return 'morning';
  if (sun <= 0.66) return 'noon';
  return 'evening';
}

function computeShadow(sun) {
  const s = clamp(sun, 0, 1);
  const c = Math.cos(Math.PI * s);
  const alt = Math.sin(Math.PI * s);
  const normDx = c / (1 + alt);
  const normDy = -0.18;
  const len = Math.hypot(normDx, normDy) / MAX_NORM_LEN;
  let dir = 'center';
  if (s < 0.46) dir = 'right';
  else if (s > 0.54) dir = 'left';
  return { normDx, normDy, len, dir, alt };
}

function roundedRectPath(g, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rad, y);
  g.arcTo(x + w, y, x + w, y + h, rad);
  g.arcTo(x + w, y + h, x, y + h, rad);
  g.arcTo(x, y + h, x, y, rad);
  g.arcTo(x, y, x + w, y, rad);
  g.closePath();
}

export function mount(root, ctx = {}) {
  const signal = ctx.signal;
  const listenOpts = signal ? { signal } : undefined;
  const isPoster = ctx.shot === 'poster';

  const labEl = root.querySelector('.lab');
  const stageEl = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const g = canvas.getContext('2d');

  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-action="mute"]');
  const badgeEl = root.querySelector('[data-badge]');
  const questionEl = root.querySelector('[data-question]');
  const subEl = root.querySelector('[data-sub]');
  const resultHeadEl = root.querySelector('[data-result-head]');
  const resultFindingEl = root.querySelector('[data-result-finding]');
  const quoteEl = root.querySelector('[data-quote]');
  const choicesEl = root.querySelector('[data-choices]');
  const ctrlActionsEl = root.querySelector('[data-ctrl-actions]');
  const opsEl = root.querySelector('[data-ops]');
  const waitHintEl = root.querySelector('[data-wait-hint]');
  const retryBtn = root.querySelector('[data-action="retry"]');
  const prevBtn = root.querySelector('[data-action="prev"]');
  const nextBtn = root.querySelector('[data-action="next"]');

  const mqlReduce = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reducedMotion = mqlReduce ? mqlReduce.matches : false;

  let width = 640;
  let height = 400;
  let dpr = 1;
  let destroyed = false;
  let layoutCache = null;

  let localAudioCtx = null;
  let muted = Boolean(ctx.audio && ctx.audio.muted);

  function getAudioCtx() {
    if (muted || (ctx.audio && ctx.audio.muted)) return null;
    if (ctx.audio && ctx.audio.context && typeof ctx.audio.context.createOscillator === 'function') {
      if (ctx.audio.context.state === 'suspended') {
        ctx.audio.context.resume().catch(() => {});
      }
      return ctx.audio.context;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!localAudioCtx) {
      try { localAudioCtx = new AC(); } catch { return null; }
    }
    if (localAudioCtx.state === 'suspended') {
      localAudioCtx.resume().catch(() => {});
    }
    return localAudioCtx;
  }

  function playTone(kind) {
    if (muted || isPoster || (ctx.audio && ctx.audio.muted)) return;
    const ac = getAudioCtx();
    if (!ac) return;
    const now = ac.currentTime;
    try {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.connect(gain);
      gain.connect(ac.destination);
      if (kind === 'click') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(540, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.045);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
        osc.start(now);
        osc.stop(now + 0.06);
      } else if (kind === 'pop') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.09);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        osc.start(now);
        osc.stop(now + 0.14);
      } else if (kind === 'chime') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.start(now);
        osc.stop(now + 0.36);
        const osc2 = ac.createOscillator();
        const gain2 = ac.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1174.66, now + 0.09);
        gain2.gain.setValueAtTime(0.001, now);
        gain2.gain.setValueAtTime(0.08, now + 0.09);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
        osc2.connect(gain2);
        gain2.connect(ac.destination);
        osc2.start(now + 0.09);
        osc2.stop(now + 0.46);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(270, now + 0.14);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
        osc.start(now);
        osc.stop(now + 0.18);
      }
    } catch {
      // Ignore synthesis errors
    }
  }

  function syncMuteUI() {
    muteBtn.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', muted ? '開啟聲音' : '靜音');
    muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
  }

  const state = {
    step: 1,
    phase: 'guess',
    guess: null,
    sun: 0.12,
    step1Reveal: 0,
    step1Revealed: false,
    step1StoneDrop: 0,
    marks: [],
    dragging: false,
    seenNoon: false,
    dragDist: 0,
    lastDragSun: 0.12,
    resultPending: false,
    resultTimer: 0,
    sunTween: null,
    time: 0,
    blinkTimer: 2.8,
    blinkAmt: 0,
    kidCheer: 0,
    sparkles: [],
    clouds: [
      { x: 0.16, y: 0.28, s: 0.96, spd: 0.011 },
      { x: 0.74, y: 0.23, s: 0.84, spd: 0.008 },
      { x: 0.45, y: 0.39, s: 0.72, spd: 0.013 },
    ],
  };

  function computeLayout(w, h) {
    const narrow = w < 560;
    const topClear = 52;
    const fgHeight = Math.round(narrow ? clamp(h * 0.25, 78, 96) : clamp(h * 0.22, 86, 110));
    const groundTop = h - fgHeight;
    const poleY = groundTop - 4;
    const noonShadowDepth = Math.round(clamp(h * 0.08, 22, 36));
    const tipY = poleY - noonShadowDepth;
    const horizonY = tipY - Math.round(narrow ? clamp(h * 0.05, 13, 19) : clamp(h * 0.06, 18, 28));
    const sunR = Math.round(clamp(Math.min(w, h) * 0.084, 22, 32));
    const arcCx = w * 0.5;
    const arcCy = horizonY - sunR * (narrow ? 0.78 : 0.92);
    const topSunMinY = topClear + sunR + (narrow ? 6 : 10);
    const arcRy = Math.max(46, arcCy - topSunMinY);
    const arcRx = Math.max(92, w * 0.5 - sunR - (narrow ? 14 : 20));
    const poleX = w * 0.5;
    const eastX = narrow ? 24 : Math.max(46, w * 0.07);
    const signW = narrow ? 34 : 44;
    const maxShadowX = Math.min(w * 0.34, poleX - eastX - signW * 0.5 - 16);
    const noonBottom = Math.min(arcCy - arcRy, topSunMinY) + sunR;
    const poleTopY = Math.min(horizonY - 22, noonBottom + 10 + Math.max(0, horizonY - (noonBottom + 10)) * 0.28);
    return {
      w, h, narrow, topClear, fgHeight, groundTop, poleX, poleY,
      noonShadowDepth, tipY, horizonY, sunR, arcCx, arcCy, arcRx, arcRy,
      poleTopY, maxShadowX, eastX, signW,
    };
  }

  function getSunPos(sunVal, L) {
    const angle = Math.PI * (1 - clamp(sunVal, 0, 1));
    return {
      x: L.arcCx + Math.cos(angle) * L.arcRx,
      y: L.arcCy - Math.sin(angle) * L.arcRy,
    };
  }

  function getShadowTip(sunVal, L) {
    const sh = computeShadow(sunVal);
    return {
      x: L.poleX + sh.normDx * L.maxShadowX,
      y: L.poleY - L.noonShadowDepth,
      sh,
    };
  }

  function spawnSparkles(x, y, count = 8, color = '#ffe57a') {
    if (reducedMotion || isPoster) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const spd = 28 + Math.random() * 42;
      state.sparkles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 12,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.3,
        r: 3 + Math.random() * 2.5,
        color,
      });
    }
  }

  function syncOpActiveStates() {
    const opBtns = Array.from(opsEl.querySelectorAll('.ck-ui-op'));
    const def = STEPS[state.step];
    opBtns.forEach((b, idx) => {
      const op = def.ops[idx];
      if (!op) return;
      let isOn = false;
      if (state.step === 1 && state.step1Revealed) isOn = true;
      if (state.step === 2 && Math.abs(state.sun - 0.5) < 0.08) isOn = true;
      if (state.step === 3 && op.slot) {
        isOn = state.marks.some((m) => m.slot === op.slot);
      }
      b.classList.toggle('is-on', isOn);
      b.setAttribute('aria-pressed', isOn ? 'true' : 'false');
    });
  }

  function playStepResult(delaySec = 0) {
    if (state.phase === 'result') return;
    if (delaySec > 0 && !isPoster) {
      state.resultPending = true;
      state.resultTimer = delaySec;
      return;
    }
    state.resultPending = false;
    state.phase = 'result';
    const def = STEPS[state.step];
    const correct = state.guess === def.answer;
    if (correct) {
      playTone('chime');
      state.kidCheer = 1.0;
      const L = layoutCache || computeLayout(width, height);
      if (state.step === 1) {
        const tip = getShadowTip(state.sun, L);
        spawnSparkles(tip.x, tip.y, 10, '#ffe373');
      } else if (state.step === 2) {
        const sp = getSunPos(state.sun, L);
        spawnSparkles(sp.x, sp.y, 10, '#fff099');
        spawnSparkles(L.poleX, L.tipY, 8, '#ffe373');
      } else {
        spawnSparkles(L.poleX, L.tipY, 12, '#ffe373');
      }
    } else {
      playTone('soft');
    }
    updateUI();
  }

  function triggerStep1Reveal(instant = false) {
    state.step1Revealed = true;
    const L = layoutCache || computeLayout(width, height);
    if (instant) {
      state.step1Reveal = 1;
      state.step1StoneDrop = 1;
      if (state.phase === 'do') playStepResult(0);
    } else {
      playTone('pop');
      const tip = getShadowTip(state.sun, L);
      spawnSparkles(tip.x, tip.y, 6, '#f6d49b');
      if (state.phase === 'do') playStepResult(0.65);
    }
    updateUI();
  }

  function triggerStep2Demo(instant = false) {
    if (instant) {
      state.sunTween = null;
      state.sun = 0.50;
      state.seenNoon = true;
      if (state.phase === 'do') playStepResult(0);
      updateUI();
      return;
    }
    playTone('click');
    if (Math.abs(state.sun - 0.5) < 0.04) {
      state.sun = 0.12;
    }
    state.sunTween = {
      from: state.sun,
      to: 0.50,
      t: 0,
      dur: 0.95,
      onDone: () => {
        state.seenNoon = true;
        if (state.phase === 'do') playStepResult(0.15);
      },
    };
  }

  function addMark(slotOverride, sunOverride, instant = false) {
    const targetSun = sunOverride !== undefined ? clamp(sunOverride, 0, 1) : state.sun;
    const slot = slotOverride || getSlotForSun(targetSun);
    const sh = computeShadow(targetSun);
    const entry = { slot, sun: targetSun, dir: sh.dir, len: sh.len, drop: instant ? 1 : 0 };
    const idx = state.marks.findIndex((m) => m.slot === slot);
    if (idx >= 0) state.marks[idx] = entry;
    else state.marks.push(entry);

    if (instant) {
      state.sunTween = null;
      state.sun = targetSun;
    } else {
      if (Math.abs(state.sun - targetSun) > 0.01) {
        state.sunTween = { from: state.sun, to: targetSun, t: 0, dur: 0.42, onDone: null };
      }
      playTone('pop');
      const L = layoutCache || computeLayout(width, height);
      const tip = getShadowTip(targetSun, L);
      spawnSparkles(tip.x, tip.y, 7, SLOT_META[slot].color);
    }

    const doneAll = SLOT_ORDER.every((k) => state.marks.some((m) => m.slot === k));
    if (doneAll && state.phase === 'do') {
      playStepResult(instant ? 0 : 0.4);
    }
    updateUI();
  }

  function resetStepState(stepNum) {
    state.step = clamp(Number(stepNum) || 1, 1, 3);
    state.phase = 'guess';
    state.guess = null;
    state.sun = 0.12;
    state.step1Reveal = 0;
    state.step1Revealed = false;
    state.step1StoneDrop = 0;
    state.marks = [];
    state.dragging = false;
    state.seenNoon = false;
    state.dragDist = 0;
    state.lastDragSun = 0.12;
    state.resultPending = false;
    state.resultTimer = 0;
    state.sunTween = null;
    state.kidCheer = 0;
    state.sparkles = [];
    updateUI();
    render();
  }

  function handleGuess(choiceId) {
    if (state.phase === 'result') return;
    playTone('click');
    state.guess = choiceId;
    if (state.phase === 'guess') state.phase = 'do';
    updateUI();
  }

  function handleOp(opId) {
    if (state.phase === 'guess') return;
    if (state.step === 1 && opId === 'showShadow') {
      if (state.step1Revealed && state.phase === 'result') {
        state.step1Reveal = 0;
        state.step1StoneDrop = 0;
      }
      triggerStep1Reveal(false);
    } else if (state.step === 2 && opId === 'demo') {
      triggerStep2Demo(false);
    } else if (state.step === 3) {
      if (opId === 'markMorning') addMark('morning', SLOT_META.morning.sun, false);
      else if (opId === 'markNoon') addMark('noon', SLOT_META.noon.sun, false);
      else if (opId === 'markEvening') addMark('evening', SLOT_META.evening.sun, false);
      else if (opId === 'markNow') addMark(undefined, state.sun, false);
    }
  }

  function updateUI() {
    const def = STEPS[state.step];
    tabBtns.forEach((btn) => {
      const active = Number(btn.dataset.step) === state.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    badgeEl.textContent = def.badge;
    prevBtn.disabled = state.step <= 1;
    nextBtn.disabled = state.step >= 3;

    if (state.phase === 'guess') {
      questionEl.textContent = def.question;
      questionEl.hidden = false;
      subEl.hidden = true;
      resultHeadEl.hidden = true;
      resultFindingEl.hidden = true;
      quoteEl.hidden = true;
    } else if (state.phase === 'do') {
      questionEl.textContent = def.question;
      questionEl.hidden = false;
      subEl.textContent = def.doHint;
      subEl.hidden = false;
      resultHeadEl.hidden = true;
      resultFindingEl.hidden = true;
      quoteEl.hidden = true;
    } else {
      questionEl.hidden = true;
      subEl.hidden = true;
      const correct = state.guess === def.answer;
      resultHeadEl.textContent = correct ? def.resRight : def.resWrong;
      resultHeadEl.classList.toggle('is-retry', !correct);
      resultHeadEl.hidden = false;
      resultFindingEl.textContent = def.finding;
      resultFindingEl.hidden = false;
      quoteEl.textContent = def.quote;
      quoteEl.hidden = false;
    }

    choicesEl.hidden = state.phase === 'result';
    choicesEl.innerHTML = '';
    if (state.phase !== 'result') {
      def.choices.forEach((c) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (state.guess === c.id ? ' is-selected' : '');
        b.textContent = c.label;
        b.setAttribute('aria-pressed', state.guess === c.id ? 'true' : 'false');
        b.addEventListener('click', () => handleGuess(c.id), listenOpts);
        choicesEl.appendChild(b);
      });
    }

    const showCtrl = state.phase !== 'guess';
    ctrlActionsEl.hidden = !showCtrl;
    waitHintEl.hidden = showCtrl;

    opsEl.innerHTML = '';
    opsEl.classList.toggle('is-single', def.ops.length === 1);
    if (showCtrl) {
      def.ops.forEach((op) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-op';
        b.textContent = op.label;
        b.addEventListener('click', () => handleOp(op.id), listenOpts);
        opsEl.appendChild(b);
      });
      syncOpActiveStates();
    }

    if (state.phase === 'guess') canvas.style.cursor = 'default';
    else if (state.step === 1) canvas.style.cursor = 'pointer';
    else canvas.style.cursor = state.dragging ? 'grabbing' : 'grab';
  }

  function drawSky(L) {
    const s = state.sun;
    const mTop = [125, 198, 232];
    const nTop = [102, 187, 232];
    const eTop = [148, 165, 212];
    const mMid = [188, 228, 245];
    const nMid = [173, 224, 247];
    const eMid = [245, 190, 168];
    const mLow = [255, 239, 209];
    const nLow = [232, 248, 253];
    const eLow = [255, 214, 182];

    const t = s <= 0.5 ? s * 2 : (s - 0.5) * 2;
    const topC = s <= 0.5 ? lerpRGB(mTop, nTop, t) : lerpRGB(nTop, eTop, t);
    const midC = s <= 0.5 ? lerpRGB(mMid, nMid, t) : lerpRGB(nMid, eMid, t);
    const lowC = s <= 0.5 ? lerpRGB(mLow, nLow, t) : lerpRGB(nLow, eLow, t);

    const grad = g.createLinearGradient(0, 0, 0, L.horizonY + 12);
    grad.addColorStop(0, topC);
    grad.addColorStop(0.58, midC);
    grad.addColorStop(1, lowC);
    g.fillStyle = grad;
    g.fillRect(0, 0, L.w, L.horizonY + 14);
  }

  function drawCloud(cx, cy, scale) {
    g.save();
    g.translate(cx, cy);
    g.scale(scale, scale);
    g.fillStyle = 'rgba(255, 255, 255, 0.86)';
    g.beginPath();
    g.arc(-20, 4, 13, 0, Math.PI * 2);
    g.arc(-4, -3, 18, 0, Math.PI * 2);
    g.arc(15, 2, 14, 0, Math.PI * 2);
    g.arc(28, 7, 9, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255, 249, 240, 0.45)';
    g.beginPath();
    g.ellipse(4, 11, 31, 6, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawBackgroundHills(L) {
    g.fillStyle = '#c5e2b8';
    g.beginPath();
    g.moveTo(0, L.horizonY + 6);
    g.quadraticCurveTo(L.w * 0.16, L.horizonY - 22, L.w * 0.36, L.horizonY - 3);
    g.quadraticCurveTo(L.w * 0.56, L.horizonY - 20, L.w * 0.78, L.horizonY - 6);
    g.quadraticCurveTo(L.w * 0.90, L.horizonY - 21, L.w, L.horizonY - 3);
    g.lineTo(L.w, L.horizonY + 12);
    g.lineTo(0, L.horizonY + 12);
    g.closePath();
    g.fill();

    if (L.w >= 320) {
      const bw = L.narrow ? 38 : 58;
      const bh = L.narrow ? 18 : 26;
      const bx = L.w * 0.16;
      const by = L.horizonY - bh + 2;
      g.fillStyle = '#f8ece0';
      roundedRectPath(g, bx, by, bw, bh, 3);
      g.fill();
      g.fillStyle = '#e49880';
      g.beginPath();
      g.moveTo(bx - 4, by + 2);
      g.lineTo(bx + bw / 2, by - (L.narrow ? 10 : 14));
      g.lineTo(bx + bw + 4, by + 2);
      g.closePath();
      g.fill();
      g.fillStyle = '#b4dbe6';
      const ww = L.narrow ? 6 : 9;
      for (let i = 0; i < 3; i++) {
        const wx = bx + ((bw - 3 * ww) / 4) * (i + 1) + i * ww;
        g.fillRect(wx, by + 6, ww, ww);
      }
    }

    const trees = [
      { x: 0.06, r: L.narrow ? 10 : 16 },
      { x: 0.85, r: L.narrow ? 11 : 18 },
      { x: 0.92, r: L.narrow ? 9 : 14 },
    ];
    trees.forEach((tr) => {
      const tx = L.w * tr.x;
      const ty = L.horizonY + 2;
      g.fillStyle = '#9a7859';
      g.fillRect(tx - 2.5, ty - tr.r * 0.7, 5, tr.r * 0.9);
      const tGrad = g.createRadialGradient(tx - tr.r * 0.3, ty - tr.r * 1.1, 2, tx, ty - tr.r, tr.r);
      tGrad.addColorStop(0, '#9bd181');
      tGrad.addColorStop(1, '#68a65a');
      g.fillStyle = tGrad;
      g.beginPath();
      g.arc(tx, ty - tr.r * 0.95, tr.r, 0, Math.PI * 2);
      g.fill();
    });
  }

  function drawSunArc(L) {
    g.save();
    g.strokeStyle = 'rgba(255, 255, 255, 0.82)';
    g.lineWidth = 2.5;
    g.setLineDash([7, 7]);
    g.beginPath();
    g.ellipse(L.arcCx, L.arcCy, L.arcRx, L.arcRy, 0, Math.PI, Math.PI * 2, false);
    g.stroke();
    g.setLineDash([]);

    if (state.step === 3) {
      SLOT_ORDER.forEach((slot) => {
        const meta = SLOT_META[slot];
        const pos = getSunPos(meta.sun, L);
        const marked = state.marks.some((m) => m.slot === slot);
        g.beginPath();
        g.arc(pos.x, pos.y, marked ? 8 : 6, 0, Math.PI * 2);
        g.fillStyle = marked ? meta.color : 'rgba(255, 255, 255, 0.92)';
        g.fill();
        g.lineWidth = 2;
        g.strokeStyle = marked ? meta.stroke : 'rgba(31, 85, 92, 0.35)';
        g.stroke();
      });
    }
    g.restore();
  }

  function drawGrass(L) {
    const gGrad = g.createLinearGradient(0, L.horizonY, 0, L.h);
    gGrad.addColorStop(0, '#a8d986');
    gGrad.addColorStop(0.45, '#8ac76c');
    gGrad.addColorStop(1, '#73b358');
    g.fillStyle = gGrad;
    g.fillRect(0, L.horizonY, L.w, L.h - L.horizonY);

    g.fillStyle = 'rgba(255, 249, 200, 0.16)';
    g.beginPath();
    g.ellipse(L.poleX, L.poleY, L.w * 0.48, L.noonShadowDepth * 1.45, 0, 0, Math.PI * 2);
    g.fill();

    g.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0, L.horizonY + 2);
    g.lineTo(L.w, L.horizonY + 2);
    g.stroke();

    const tufts = [0.05, 0.20, 0.35, 0.66, 0.80, 0.95];
    const sway = Math.sin(state.time * 1.8) * 2.2;
    g.strokeStyle = '#5c9646';
    g.lineWidth = 2;
    g.lineCap = 'round';
    tufts.forEach((fx, idx) => {
      const gx = L.w * fx;
      const gy = L.horizonY + 12 + (idx % 2) * (L.fgHeight * 0.32);
      if (state.step === 3 && gy > L.groundTop - 2) return;
      for (let b = -1; b <= 1; b++) {
        g.beginPath();
        g.moveTo(gx + b * 4, gy);
        g.quadraticCurveTo(gx + b * 6 + sway, gy - 6, gx + b * 8 + sway * 1.2, gy - 10);
        g.stroke();
      }
    });

    const flowers = [
      { x: 0.13, y: 0.18, c: '#fff6d6' },
      { x: 0.87, y: 0.22, c: '#ffd4de' },
      { x: 0.78, y: 0.62, c: '#fff6d6' },
    ];
    flowers.forEach((fl) => {
      const fx = L.w * fl.x;
      const fy = L.horizonY + (L.h - L.horizonY) * fl.y;
      if (state.step === 3 && fy > L.groundTop - 4) return;
      g.fillStyle = fl.c;
      g.beginPath();
      g.arc(fx, fy, 3.5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#f2c14e';
      g.beginPath();
      g.arc(fx, fy, 1.5, 0, Math.PI * 2);
      g.fill();
    });
  }

  function drawSign(x, groundY, label, signW, narrow) {
    const signH = narrow ? 25 : 30;
    const postH = narrow ? 10 : 12;
    g.fillStyle = 'rgba(30, 58, 35, 0.22)';
    g.beginPath();
    g.ellipse(x, groundY, signW * 0.36, 4, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#9c6f44';
    roundedRectPath(g, x - 3, groundY - postH, 6, postH, 2);
    g.fill();
    const bx = x - signW / 2;
    const by = groundY - postH - signH + 2;
    g.fillStyle = '#d9b382';
    g.strokeStyle = '#8b5f34';
    g.lineWidth = 2;
    roundedRectPath(g, bx, by, signW, signH, 6);
    g.fill();
    g.stroke();
    g.fillStyle = '#f2d9b3';
    roundedRectPath(g, bx + 2, by + 2, signW - 4, signH - 6, 4);
    g.fill();
    g.fillStyle = '#3b2816';
    g.font = `700 ${narrow ? 15 : 16}px ${FONT_STACK}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(label, x, by + signH / 2 + 0.5);
  }

  function drawShadowPolygon(L, sunVal, revealFactor) {
    if (revealFactor <= 0.01) return;
    const { x: fullTipX, y: fullTipY, sh } = getShadowTip(sunVal, L);
    const tipX = lerp(L.poleX, fullTipX, revealFactor);
    const tipY = lerp(L.poleY, fullTipY, revealFactor);
    const dx = tipX - L.poleX;
    const dy = tipY - L.poleY;
    const dist = Math.hypot(dx, dy) || 1;
    const nx = -dy / dist;
    const ny = dx / dist;
    const baseHalfW = L.narrow ? 5.5 : 7;
    const tipHalfW = L.narrow ? 3 : 4;

    g.save();
    g.fillStyle = 'rgba(24, 58, 48, 0.16)';
    g.beginPath();
    g.moveTo(L.poleX + nx * (baseHalfW + 3), L.poleY + ny * (baseHalfW + 3));
    g.lineTo(tipX + nx * (tipHalfW + 3), tipY + ny * (tipHalfW + 3));
    g.lineTo(tipX - nx * (tipHalfW + 3), tipY - ny * (tipHalfW + 3));
    g.lineTo(L.poleX - nx * (baseHalfW + 3), L.poleY - ny * (baseHalfW + 3));
    g.closePath();
    g.fill();

    g.fillStyle = 'rgba(22, 54, 46, 0.44)';
    g.beginPath();
    g.moveTo(L.poleX + nx * baseHalfW, L.poleY + ny * baseHalfW);
    g.lineTo(tipX + nx * tipHalfW, tipY + ny * tipHalfW);
    g.lineTo(tipX - nx * tipHalfW, tipY - ny * tipHalfW);
    g.lineTo(L.poleX - nx * baseHalfW, L.poleY - ny * baseHalfW);
    g.closePath();
    g.fill();

    if (dist > 26) {
      const fBaseX = lerp(L.poleX, tipX, 0.78);
      const fBaseY = lerp(L.poleY, tipY, 0.78);
      const side = sh.normDx >= 0 ? 1 : -1;
      g.beginPath();
      g.moveTo(fBaseX, fBaseY);
      g.lineTo(tipX, tipY);
      g.lineTo(fBaseX + nx * side * (L.narrow ? 9 : 12), fBaseY + ny * side * (L.narrow ? 9 : 12));
      g.closePath();
      g.fill();
    }
    g.restore();
  }

  function drawStone(x, y, fill, stroke, dropProgress = 1, r = 7.5) {
    const k = clamp(dropProgress, 0, 1);
    const bounce = k < 1 ? Math.abs(Math.sin(k * Math.PI * 2.2)) * (1 - k) * 16 : 0;
    g.fillStyle = 'rgba(25, 48, 30, 0.30)';
    g.beginPath();
    g.ellipse(x, y + 2, r * (1.05 - bounce * 0.015), r * 0.48, 0, 0, Math.PI * 2);
    g.fill();

    const sy = y - bounce;
    const rad = g.createRadialGradient(x - r * 0.3, sy - r * 0.3, 1, x, sy, r);
    rad.addColorStop(0, '#ffffff');
    rad.addColorStop(0.28, fill);
    rad.addColorStop(1, stroke);
    g.fillStyle = rad;
    g.beginPath();
    g.ellipse(x, sy - r * 0.25, r * 1.15, r * 0.85, 0, 0, Math.PI * 2);
    g.fill();
    g.lineWidth = 1.6;
    g.strokeStyle = stroke;
    g.stroke();
  }

  function drawMarksLine(L) {
    if (state.step === 1 && state.step1Revealed && state.step1Reveal > 0.88) {
      const tip = getShadowTip(state.sun, L);
      drawStone(tip.x, tip.y, '#e8dcd0', '#8d7d6e', state.step1StoneDrop, L.narrow ? 6.5 : 8);
      return;
    }
    if (state.step !== 3 || state.marks.length === 0) return;

    if (state.marks.length >= 2) {
      const pts = state.marks.map((m) => getShadowTip(m.sun, L).x);
      g.save();
      g.strokeStyle = 'rgba(255, 255, 255, 0.88)';
      g.lineWidth = 3;
      g.setLineDash([6, 5]);
      g.beginPath();
      g.moveTo(Math.min(...pts), L.tipY);
      g.lineTo(Math.max(...pts), L.tipY);
      g.stroke();
      g.setLineDash([]);
      g.restore();
    }

    state.marks.forEach((m) => {
      const meta = SLOT_META[m.slot];
      const tip = getShadowTip(m.sun, L);
      drawStone(tip.x, tip.y, meta.color, meta.stroke, m.drop, L.narrow ? 7 : 9);
    });
  }

  function drawFlagpole(L) {
    const px = L.poleX;
    const py = L.poleY;
    const topY = L.poleTopY;

    g.fillStyle = '#aeb9b8';
    g.beginPath();
    g.ellipse(px, py + 2, L.narrow ? 13 : 18, L.narrow ? 5.5 : 8, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#d3dddc';
    g.beginPath();
    g.ellipse(px, py - 1, L.narrow ? 11 : 15, L.narrow ? 4.2 : 6, 0, 0, Math.PI * 2);
    g.fill();

    const pw = L.narrow ? 6 : 8;
    const pGrad = g.createLinearGradient(px - pw / 2, 0, px + pw / 2, 0);
    pGrad.addColorStop(0, '#9aa8a9');
    pGrad.addColorStop(0.35, '#f2f7f7');
    pGrad.addColorStop(0.7, '#d5dfdf');
    pGrad.addColorStop(1, '#7c8b8d');
    g.fillStyle = pGrad;
    roundedRectPath(g, px - pw / 2, topY, pw, py - topY, 2);
    g.fill();

    const flagW = L.narrow ? 28 : 42;
    const flagH = L.narrow ? 17 : 24;
    const wave = Math.sin(state.time * 3.8) * (L.narrow ? 2.4 : 3.5);
    const fy = topY + 5;
    g.save();
    g.beginPath();
    g.moveTo(px + pw / 2 - 1, fy);
    g.quadraticCurveTo(px + pw / 2 + flagW * 0.55, fy + 2 + wave * 0.6, px + pw / 2 + flagW, fy + flagH * 0.45 + wave);
    g.quadraticCurveTo(px + pw / 2 + flagW * 0.5, fy + flagH * 0.8 + wave * 0.5, px + pw / 2 - 1, fy + flagH);
    g.closePath();
    const fGrad = g.createLinearGradient(px, fy, px + flagW, fy + flagH);
    fGrad.addColorStop(0, '#f2957a');
    fGrad.addColorStop(1, '#f2b88a');
    g.fillStyle = fGrad;
    g.fill();
    g.strokeStyle = '#c46449';
    g.lineWidth = 1.5;
    g.stroke();

    g.fillStyle = '#1f555c';
    g.beginPath();
    g.arc(px + pw / 2 + flagW * 0.34, fy + flagH * 0.48 + wave * 0.25, L.narrow ? 2.8 : 4.2, 0, Math.PI * 2);
    g.fill();
    g.restore();

    const ballR = L.narrow ? 5 : 7;
    const bGrad = g.createRadialGradient(px - 2, topY - 2, 1, px, topY, ballR);
    bGrad.addColorStop(0, '#fff5b8');
    bGrad.addColorStop(0.6, '#f2c14e');
    bGrad.addColorStop(1, '#b88212');
    g.fillStyle = bGrad;
    g.beginPath();
    g.arc(px, topY, ballR, 0, Math.PI * 2);
    g.fill();
  }

  function drawSun(L) {
    const pos = getSunPos(state.sun, L);
    const r = L.sunR;
    const interactive = state.phase !== 'guess' && (state.step !== 1 || !state.step1Revealed);

    g.save();
    g.translate(pos.x, pos.y);

    if (interactive && !reducedMotion && !isPoster) {
      const pulse = 0.5 + 0.5 * Math.sin(state.time * 4);
      g.beginPath();
      g.arc(0, 0, r + 8 + pulse * 5, 0, Math.PI * 2);
      g.strokeStyle = `rgba(255, 240, 150, ${0.42 + pulse * 0.34})`;
      g.lineWidth = 3;
      g.stroke();
    }

    const halo = g.createRadialGradient(0, 0, r * 0.7, 0, 0, r * 1.85);
    halo.addColorStop(0, 'rgba(255, 232, 128, 0.55)');
    halo.addColorStop(1, 'rgba(255, 232, 128, 0)');
    g.fillStyle = halo;
    g.beginPath();
    g.arc(0, 0, r * 1.85, 0, Math.PI * 2);
    g.fill();

    const rayCount = 10;
    const rot = state.time * 0.32;
    g.fillStyle = '#ffd159';
    for (let i = 0; i < rayCount; i++) {
      const a = rot + (Math.PI * 2 * i) / rayCount;
      const rx1 = Math.cos(a) * (r + 2.5);
      const ry1 = Math.sin(a) * (r + 2.5);
      const rxTip = Math.cos(a) * (r + (L.narrow ? 8 : 11));
      const ryTip = Math.sin(a) * (r + (L.narrow ? 8 : 11));
      const pa = a + Math.PI / 2;
      g.beginPath();
      g.moveTo(rx1 + Math.cos(pa) * 3.8, ry1 + Math.sin(pa) * 3.8);
      g.lineTo(rxTip, ryTip);
      g.lineTo(rx1 - Math.cos(pa) * 3.8, ry1 - Math.sin(pa) * 3.8);
      g.closePath();
      g.fill();
    }

    const sGrad = g.createRadialGradient(-r * 0.28, -r * 0.28, r * 0.1, 0, 0, r);
    sGrad.addColorStop(0, '#fff9cc');
    sGrad.addColorStop(0.55, '#ffd84d');
    sGrad.addColorStop(1, '#f4a62a');
    g.fillStyle = sGrad;
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.fill();
    g.lineWidth = 2;
    g.strokeStyle = '#e59a24';
    g.stroke();

    g.fillStyle = 'rgba(242, 130, 108, 0.55)';
    g.beginPath();
    g.ellipse(-r * 0.44, r * 0.14, r * 0.15, r * 0.09, 0, 0, Math.PI * 2);
    g.ellipse(r * 0.44, r * 0.14, r * 0.15, r * 0.09, 0, 0, Math.PI * 2);
    g.fill();

    const closed = !isPoster && state.blinkAmt > 0.65;
    g.fillStyle = '#4f3518';
    g.strokeStyle = '#4f3518';
    g.lineWidth = 2;
    g.lineCap = 'round';
    if (closed) {
      g.beginPath();
      g.moveTo(-r * 0.36, -r * 0.08);
      g.lineTo(-r * 0.18, -r * 0.08);
      g.moveTo(r * 0.18, -r * 0.08);
      g.lineTo(r * 0.36, -r * 0.08);
      g.stroke();
    } else {
      g.beginPath();
      g.arc(-r * 0.27, -r * 0.1, r * 0.09, 0, Math.PI * 2);
      g.arc(r * 0.27, -r * 0.1, r * 0.09, 0, Math.PI * 2);
      g.fill();
    }

    g.beginPath();
    g.arc(0, r * 0.02, r * 0.24, Math.PI * 0.15, Math.PI * 0.85, false);
    g.stroke();
    g.restore();
  }

  function drawPeriodBadges(L) {
    if (state.step === 1) return;
    const currentSlot = getSlotForSun(state.sun);
    const gap = L.narrow ? 8 : 14;
    const pillW = Math.min(L.narrow ? 88 : 106, (L.w - 16 - gap * 2) / 3);
    const pillH = 34;
    const totalW = pillW * 3 + gap * 2;
    const startX = (L.w - totalW) / 2;
    const y = 8;

    SLOT_ORDER.forEach((slot, idx) => {
      const meta = SLOT_META[slot];
      const active = currentSlot === slot;
      const marked = state.step === 3 && state.marks.some((m) => m.slot === slot);
      const x = startX + idx * (pillW + gap);

      g.save();
      roundedRectPath(g, x, y, pillW, pillH, 17);
      if (active) {
        g.fillStyle = '#ffffff';
        g.fill();
        g.lineWidth = 2.5;
        g.strokeStyle = '#1f555c';
        g.stroke();
      } else {
        g.fillStyle = 'rgba(255, 255, 255, 0.62)';
        g.fill();
        g.lineWidth = 1.5;
        g.strokeStyle = 'rgba(31, 85, 92, 0.24)';
        g.stroke();
      }

      const icX = x + 16;
      const icY = y + pillH / 2;
      g.beginPath();
      g.arc(icX, icY, 6.5, 0, Math.PI * 2);
      g.fillStyle = active || marked ? meta.color : '#c7d2d4';
      g.fill();
      if (marked) {
        g.lineWidth = 2;
        g.strokeStyle = meta.stroke;
        g.stroke();
      }

      g.fillStyle = active ? '#1f3436' : '#5e7376';
      g.font = `${active ? 700 : 600} 15px ${FONT_STACK}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(meta.label, x + 23 + (pillW - 27) / 2, y + pillH / 2 + 0.5);
      g.restore();
    });
  }

  function drawChibiKid(L) {
    const scale = state.step === 3
      ? (L.narrow ? 0.54 : 0.86)
      : (L.narrow ? 0.64 : 0.90);
    const feetX = state.step === 3
      ? (L.narrow ? 36 : Math.max(102, L.w * 0.20))
      : (L.narrow ? 66 : L.w * 0.22);
    const bob = isPoster ? 0 : Math.sin(state.time * 2.2) * 1.5;
    const cheerHop = isPoster ? 0 : Math.abs(Math.sin(state.kidCheer * Math.PI * 3)) * state.kidCheer * 9;
    const feetY = L.h - 6 - cheerHop;

    g.fillStyle = 'rgba(28, 56, 32, 0.24)';
    g.beginPath();
    g.ellipse(feetX, L.h - 4, 22 * scale, 5.5 * scale, 0, 0, Math.PI * 2);
    g.fill();

    g.save();
    g.translate(feetX, feetY + bob);
    g.scale(scale, scale);

    g.fillStyle = '#4c6569';
    roundedRectPath(g, -13, -10, 12, 9, 4);
    g.fill();
    roundedRectPath(g, 2, -10, 12, 9, 4);
    g.fill();

    g.fillStyle = '#fbd4b4';
    g.fillRect(-10, -22, 7, 13);
    g.fillRect(4, -22, 7, 13);

    g.fillStyle = '#4b6c75';
    roundedRectPath(g, -15, -34, 31, 16, 5);
    g.fill();

    g.fillStyle = '#f2a28a';
    roundedRectPath(g, -16, -58, 33, 28, 9);
    g.fill();
    g.fillStyle = '#fff5ea';
    g.beginPath();
    g.arc(0, -56, 8, 0, Math.PI);
    g.fill();

    g.save();
    g.translate(-15, -52);
    g.rotate(0.45 + (state.kidCheer > 0 ? Math.sin(state.time * 10) * 0.45 : 0));
    g.fillStyle = '#fbd4b4';
    roundedRectPath(g, -5, 0, 9, 20, 4.5);
    g.fill();
    g.restore();

    g.save();
    g.translate(15, -51);
    g.rotate(-0.55);
    g.fillStyle = '#fbd4b4';
    roundedRectPath(g, -4, 0, 9, 21, 4.5);
    g.fill();
    g.restore();

    if (state.step !== 3) {
      g.save();
      g.translate(22, -41);
      g.rotate(0.18);
      g.fillStyle = '#b9834e';
      roundedRectPath(g, -10, -13, 20, 26, 3);
      g.fill();
      g.fillStyle = '#fffdf8';
      roundedRectPath(g, -8, -9, 16, 19, 2);
      g.fill();
      g.fillStyle = '#738284';
      g.fillRect(-4, -14, 8, 4);
      g.strokeStyle = '#9aaeb0';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(-5, -3);
      g.lineTo(5, -3);
      g.moveTo(-5, 2);
      g.lineTo(4, 2);
      g.moveTo(-5, 7);
      g.lineTo(2, 7);
      g.stroke();
      g.restore();
    }

    const headY = -78;
    g.fillStyle = '#4a3525';
    g.beginPath();
    g.arc(0, headY, 24, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffe0c4';
    g.beginPath();
    g.arc(0, headY + 2, 20, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#4a3525';
    g.beginPath();
    g.arc(0, headY - 2, 21, Math.PI * 1.04, Math.PI * 1.96);
    g.quadraticCurveTo(10, headY - 6, 0, headY - 12);
    g.quadraticCurveTo(-12, headY - 4, -20, headY - 4);
    g.closePath();
    g.fill();
    g.fillStyle = 'rgba(255, 255, 255, 0.25)';
    g.beginPath();
    g.ellipse(-8, headY - 14, 5, 2.5, -0.4, 0, Math.PI * 2);
    g.fill();

    const eyeShift = (state.sun - 0.5) * 4.5;
    const closed = !isPoster && state.blinkAmt > 0.65;
    g.fillStyle = '#2d2016';
    g.strokeStyle = '#2d2016';
    g.lineWidth = 2;
    g.lineCap = 'round';
    if (closed) {
      g.beginPath();
      g.moveTo(-10 + eyeShift * 0.5, headY + 3);
      g.lineTo(-4 + eyeShift * 0.5, headY + 3);
      g.moveTo(4 + eyeShift * 0.5, headY + 3);
      g.lineTo(10 + eyeShift * 0.5, headY + 3);
      g.stroke();
    } else {
      g.beginPath();
      g.arc(-7 + eyeShift * 0.5, headY + 3, 2.8, 0, Math.PI * 2);
      g.arc(7 + eyeShift * 0.5, headY + 3, 2.8, 0, Math.PI * 2);
      g.fill();
    }

    g.fillStyle = 'rgba(242, 140, 125, 0.5)';
    g.beginPath();
    g.ellipse(-12, headY + 9, 4, 2.4, 0, 0, Math.PI * 2);
    g.ellipse(12, headY + 9, 4, 2.4, 0, 0, Math.PI * 2);
    g.fill();

    g.strokeStyle = '#753f2f';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(0, headY + 8, state.kidCheer > 0.2 ? 6.5 : 5, Math.PI * 0.12, Math.PI * 0.88);
    g.stroke();
    g.restore();
  }

  function drawClipboardBoard(L) {
    if (state.step !== 3) return;
    const x = L.narrow ? 68 : Math.max(154, L.w * 0.27);
    const maxR = L.w - (L.narrow ? 10 : 28);
    const bw = Math.min(L.narrow ? 260 : 420, maxR - x);
    const bh = L.narrow ? Math.min(72, L.fgHeight - 6) : Math.min(92, L.fgHeight - 10);
    const y = L.h - bh - 4;

    g.fillStyle = 'rgba(22, 48, 28, 0.24)';
    roundedRectPath(g, x + 2, y + 3, bw, bh, 10);
    g.fill();

    g.fillStyle = '#c58f58';
    g.strokeStyle = '#82562c';
    g.lineWidth = 2;
    roundedRectPath(g, x, y, bw, bh, 10);
    g.fill();
    g.stroke();

    const padX = 7;
    const padTop = L.narrow ? 6 : 22;
    const padBot = 5;
    g.fillStyle = '#fffdf7';
    roundedRectPath(g, x + padX, y + padTop, bw - padX * 2, bh - padTop - padBot, 6);
    g.fill();

    if (!L.narrow) {
      g.fillStyle = '#8fa0a2';
      roundedRectPath(g, x + bw / 2 - 22, y - 4, 44, 12, 4);
      g.fill();
      g.strokeStyle = '#536264';
      g.lineWidth = 1.5;
      g.stroke();

      g.fillStyle = '#3b2a19';
      g.font = `700 15px ${FONT_STACK}`;
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText('筆記板', x + 12, y + 12);
    }

    const innerX = x + padX + 4;
    const innerY = y + padTop + 3;
    const innerW = bw - padX * 2 - 8;
    const innerH = bh - padTop - padBot - 6;
    const gap = 6;
    const cardW = (innerW - gap * 2) / 3;

    SLOT_ORDER.forEach((slot, idx) => {
      const meta = SLOT_META[slot];
      const mark = state.marks.find((m) => m.slot === slot);
      const cx = innerX + idx * (cardW + gap);

      g.save();
      roundedRectPath(g, cx, innerY, cardW, innerH, 5);
      if (mark) {
        g.fillStyle = '#f2f9f2';
        g.fill();
        g.strokeStyle = meta.stroke;
        g.lineWidth = 1.5;
        g.stroke();
      } else {
        g.fillStyle = '#f7f8f7';
        g.fill();
        g.setLineDash([4, 3]);
        g.strokeStyle = '#c2cecf';
        g.lineWidth = 1.4;
        g.stroke();
        g.setLineDash([]);
      }

      const lblY = innerY + innerH - 9;
      g.fillStyle = mark ? '#1f3436' : '#809193';
      g.font = `600 15px ${FONT_STACK}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(meta.label, cx + cardW / 2, lblY);

      const groundY = innerY + innerH - (L.narrow ? 24 : 26);
      const poleMidX = cx + cardW / 2;
      const poleTop = innerY + 5;
      g.strokeStyle = '#8aa882';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(cx + 6, groundY);
      g.lineTo(cx + cardW - 6, groundY);
      g.stroke();

      if (mark) {
        const sh = computeShadow(mark.sun);
        const tipX = poleMidX + sh.normDx * (cardW * 0.36);
        const tipY = groundY - (L.narrow ? 6 : 8);
        g.strokeStyle = 'rgba(28, 54, 48, 0.74)';
        g.lineWidth = L.narrow ? 4 : 5;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(poleMidX, groundY);
        g.lineTo(tipX, tipY);
        g.stroke();

        g.fillStyle = meta.color;
        g.beginPath();
        g.arc(tipX, tipY, L.narrow ? 3.5 : 4.5, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = meta.stroke;
        g.lineWidth = 1;
        g.stroke();
      }

      g.strokeStyle = '#536264';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(poleMidX, groundY);
      g.lineTo(poleMidX, poleTop);
      g.stroke();
      g.fillStyle = '#f2957a';
      g.beginPath();
      g.arc(poleMidX, poleTop, 2.5, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });
  }

  function drawSparkles() {
    if (reducedMotion || isPoster || state.sparkles.length === 0) return;
    state.sparkles.forEach((sp) => {
      const alpha = 1 - sp.life / sp.maxLife;
      g.save();
      g.globalAlpha = clamp(alpha, 0, 1);
      g.translate(sp.x, sp.y);
      g.fillStyle = sp.color;
      const r = sp.r * (0.6 + 0.5 * alpha);
      g.beginPath();
      g.moveTo(0, -r * 1.4);
      g.lineTo(r * 0.45, -r * 0.45);
      g.lineTo(r * 1.4, 0);
      g.lineTo(r * 0.45, r * 0.45);
      g.lineTo(0, r * 1.4);
      g.lineTo(-r * 0.45, r * 0.45);
      g.lineTo(-r * 1.4, 0);
      g.lineTo(-r * 0.45, -r * 0.45);
      g.closePath();
      g.fill();
      g.restore();
    });
  }

  function render() {
    if (destroyed) return;
    const L = layoutCache || computeLayout(width, height);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, L.w, L.h);

    drawSky(L);
    state.clouds.forEach((cl) => {
      drawCloud(cl.x * L.w, cl.y * L.horizonY + 12, cl.s * (L.narrow ? 0.72 : 1.0));
    });
    drawSunArc(L);
    drawBackgroundHills(L);
    drawGrass(L);

    const reveal = state.step === 1 ? state.step1Reveal : 1;
    drawShadowPolygon(L, state.sun, reveal);
    drawMarksLine(L);
    drawFlagpole(L);

    drawSign(L.eastX, L.poleY, '東', L.signW, L.narrow);
    drawSign(L.w - L.eastX, L.poleY, '西', L.signW, L.narrow);

    drawSun(L);
    drawPeriodBadges(L);
    drawChibiKid(L);
    drawClipboardBoard(L);
    drawSparkles();
  }

  function updateSize() {
    if (destroyed) return;
    const rect = stageEl.getBoundingClientRect();
    const containerW = Math.max(280, Math.round(labEl.clientWidth || rect.width || 640));
    const narrow = containerW < 560;
    labEl.classList.toggle('is-narrow', narrow);

    const nextW = Math.max(280, Math.round(rect.width || containerW - 26));
    const ratio = narrow ? 1.1 : 1.6;
    const nextH = Math.round(clamp(nextW / ratio, 240, 480));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = nextW;
    height = nextH;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    layoutCache = computeLayout(width, height);
    render();
  }

  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(updateSize) : null;
  if (ro) ro.observe(labEl);

  function canvasPoint(ev) {
    const rect = canvas.getBoundingClientRect();
    return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
  }

  function pointerToSun(px, py, L) {
    const dx = (px - L.arcCx) / L.arcRx;
    const dy = Math.max(0, (L.arcCy - py) / L.arcRy);
    if (Math.hypot(dx, dy) < 0.04) return state.sun;
    return clamp(1 - Math.atan2(dy, dx) / Math.PI, 0, 1);
  }

  canvas.addEventListener('pointerdown', (ev) => {
    if (state.phase === 'guess') return;
    const L = layoutCache || computeLayout(width, height);
    const pt = canvasPoint(ev);
    const sp = getSunPos(state.sun, L);
    const distSun = Math.hypot(pt.x - sp.x, pt.y - sp.y);

    if (state.step === 1) {
      if (distSun <= L.sunR + 30) triggerStep1Reveal(false);
      return;
    }

    const ex = (pt.x - L.arcCx) / L.arcRx;
    const ey = (L.arcCy - pt.y) / L.arcRy;
    const nearArc = ey >= -0.25 && Math.abs(Math.hypot(ex, ey) - 1) <= 0.34;

    if (distSun <= L.sunR + 32 || nearArc) {
      state.sunTween = null;
      state.dragging = true;
      canvas.style.cursor = 'grabbing';
      try { canvas.setPointerCapture(ev.pointerId); } catch {}
      const ns = pointerToSun(pt.x, pt.y, L);
      state.lastDragSun = ns;
      state.dragDist = 0;
      state.sun = ns;
      if (Math.abs(ns - 0.5) <= 0.16) state.seenNoon = true;
      syncOpActiveStates();
      render();
    }
  }, listenOpts);

  canvas.addEventListener('pointermove', (ev) => {
    if (!state.dragging || state.phase === 'guess' || state.step === 1) return;
    const L = layoutCache || computeLayout(width, height);
    const pt = canvasPoint(ev);
    const ns = pointerToSun(pt.x, pt.y, L);
    state.dragDist += Math.abs(ns - state.lastDragSun);
    state.lastDragSun = ns;
    state.sun = ns;
    if (Math.abs(ns - 0.5) <= 0.16) state.seenNoon = true;
    syncOpActiveStates();
    render();
  }, listenOpts);

  function endDrag(ev) {
    if (!state.dragging) return;
    state.dragging = false;
    try { canvas.releasePointerCapture(ev.pointerId); } catch {}
    canvas.style.cursor = 'grab';
    if (state.step === 2 && state.phase === 'do' && (state.seenNoon || state.dragDist >= 0.28)) {
      playStepResult(0);
    } else {
      syncOpActiveStates();
    }
  }

  canvas.addEventListener('pointerup', endDrag, listenOpts);
  canvas.addEventListener('pointercancel', endDrag, listenOpts);

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playTone('click');
      resetStepState(Number(btn.dataset.step));
    }, listenOpts);
  });

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) {
      playTone('click');
      resetStepState(state.step - 1);
    }
  }, listenOpts);

  nextBtn.addEventListener('click', () => {
    if (state.step < 3) {
      playTone('click');
      resetStepState(state.step + 1);
    }
  }, listenOpts);

  retryBtn.addEventListener('click', () => {
    playTone('click');
    resetStepState(state.step);
  }, listenOpts);

  muteBtn.addEventListener('click', () => {
    muted = !muted;
    if (ctx.audio) {
      if (typeof ctx.audio.toggleMute === 'function') {
        try { ctx.audio.toggleMute(); } catch {}
      } else {
        try { ctx.audio.muted = muted; } catch {}
      }
    }
    syncMuteUI();
    if (!muted) playTone('click');
  }, listenOpts);

  labEl.addEventListener('keydown', (ev) => {
    const tag = ev.target && ev.target.tagName;
    if (tag === 'BUTTON' && (ev.key === ' ' || ev.key === 'Enter')) return;
    if (state.phase === 'guess') return;

    if (ev.key === ' ') {
      ev.preventDefault();
      if (state.step === 1) triggerStep1Reveal(false);
      else if (state.step === 2) triggerStep2Demo(false);
      else {
        const nextSlot = SLOT_ORDER.find((k) => !state.marks.some((m) => m.slot === k)) || 'morning';
        addMark(nextSlot, SLOT_META[nextSlot].sun, false);
      }
    } else if (ev.key === 'ArrowLeft' && state.step !== 1) {
      ev.preventDefault();
      state.sunTween = null;
      state.sun = clamp(state.sun - 0.05, 0, 1);
      if (Math.abs(state.sun - 0.5) <= 0.16) state.seenNoon = true;
      if (state.step === 2 && state.phase === 'do' && state.seenNoon) playStepResult(0);
      else syncOpActiveStates();
      render();
    } else if (ev.key === 'ArrowRight' && state.step !== 1) {
      ev.preventDefault();
      state.sunTween = null;
      state.sun = clamp(state.sun + 0.05, 0, 1);
      if (Math.abs(state.sun - 0.5) <= 0.16) state.seenNoon = true;
      if (state.step === 2 && state.phase === 'do' && state.seenNoon) playStepResult(0);
      else syncOpActiveStates();
      render();
    } else if (ev.key === 'Enter' && state.step === 3) {
      ev.preventDefault();
      addMark(undefined, state.sun, false);
    }
  }, listenOpts);

  if (mqlReduce && typeof mqlReduce.addEventListener === 'function') {
    mqlReduce.addEventListener('change', (ev) => {
      reducedMotion = ev.matches;
      if (reducedMotion) state.sparkles = [];
    }, listenOpts);
  }

  let lastRawTs = 0;
  function stepTick(arg1) {
    if (destroyed || isPoster) return;
    let dt = 0.016;
    if (typeof arg1 === 'number' && Number.isFinite(arg1)) {
      if (arg1 > 0 && arg1 < 0.25) dt = arg1;
      else if (arg1 >= 0.25 && arg1 < 150) dt = arg1 / 1000;
      else if (arg1 >= 150) {
        dt = lastRawTs ? clamp((arg1 - lastRawTs) / 1000, 0.001, 0.05) : 0.016;
        lastRawTs = arg1;
      }
    }

    state.time += dt;

    state.clouds.forEach((cl) => {
      cl.x += cl.spd * dt;
      if (cl.x > 1.18) cl.x = -0.18;
    });

    state.blinkTimer -= dt;
    if (state.blinkTimer <= 0) {
      state.blinkAmt = 1;
      state.blinkTimer = 3.0 + Math.random() * 2.2;
    } else if (state.blinkAmt > 0) {
      state.blinkAmt = Math.max(0, state.blinkAmt - dt * 6);
    }

    if (state.kidCheer > 0) state.kidCheer = Math.max(0, state.kidCheer - dt * 0.9);

    if (state.step === 1 && state.step1Revealed) {
      if (state.step1Reveal < 1) state.step1Reveal = Math.min(1, state.step1Reveal + dt * 1.9);
      else if (state.step1StoneDrop < 1) state.step1StoneDrop = Math.min(1, state.step1StoneDrop + dt * 2.2);
    }

    state.marks.forEach((m) => {
      if (m.drop < 1) m.drop = Math.min(1, m.drop + dt * 2.3);
    });

    if (state.sunTween) {
      state.sunTween.t += dt;
      const p = clamp(state.sunTween.t / state.sunTween.dur, 0, 1);
      state.sun = lerp(state.sunTween.from, state.sunTween.to, easeInOutQuad(p));
      syncOpActiveStates();
      if (p >= 1) {
        const done = state.sunTween.onDone;
        state.sunTween = null;
        if (done) done();
      }
    }

    if (state.resultPending) {
      state.resultTimer -= dt;
      if (state.resultTimer <= 0) playStepResult(0);
    }

    for (let i = state.sparkles.length - 1; i >= 0; i--) {
      const sp = state.sparkles[i];
      sp.life += dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 45 * dt;
      if (sp.life >= sp.maxLife) state.sparkles.splice(i, 1);
    }

    render();
  }

  let unsubTick = null;
  if (typeof ctx.onTick === 'function') {
    const ret = ctx.onTick(stepTick);
    if (typeof ret === 'function') unsubTick = ret;
  }

  const api = {
    setStep(n) {
      resetStepState(n);
    },
    setParam(key, value) {
      if (key === 'sun') {
        state.sunTween = null;
        state.sun = clamp(Number(value) || 0, 0, 1);
        syncOpActiveStates();
        render();
      } else if (key === 'phase' && (value === 'guess' || value === 'do' || value === 'result')) {
        state.phase = value;
        updateUI();
        render();
      } else if (key === 'guess') {
        state.guess = value;
        if (state.phase === 'guess') state.phase = 'do';
        updateUI();
        render();
      } else if (key === 'step1Revealed' || key === 'reveal') {
        state.step1Revealed = Boolean(value);
        state.step1Reveal = state.step1Revealed ? 1 : 0;
        state.step1StoneDrop = state.step1Revealed ? 1 : 0;
        updateUI();
        render();
      } else if (key === 'marks' && Array.isArray(value)) {
        state.marks = value.map((m) => {
          const sunVal = clamp(Number(m.sun) || 0, 0, 1);
          const sh = computeShadow(sunVal);
          return { slot: m.slot || getSlotForSun(sunVal), sun: sunVal, dir: sh.dir, len: sh.len, drop: 1 };
        });
        updateUI();
        render();
      }
    },
    run() {
      if (state.phase === 'guess') state.phase = 'do';
      if (state.step === 1) {
        triggerStep1Reveal(true);
      } else if (state.step === 2) {
        triggerStep2Demo(true);
      } else {
        const nextSlot = SLOT_ORDER.find((k) => !state.marks.some((m) => m.slot === k)) || 'morning';
        addMark(nextSlot, SLOT_META[nextSlot].sun, true);
      }
      render();
    },
    state() {
      const sh = computeShadow(state.sun);
      return {
        step: state.step,
        phase: state.phase,
        guess: state.guess,
        sun: round3(state.sun),
        shadow: { dir: sh.dir, len: round3(sh.len) },
        marks: state.marks.map((m) => ({
          slot: m.slot,
          sun: round3(m.sun),
          dir: m.dir,
          len: round3(m.len),
        })),
      };
    },
  };

  window.__labs ||= {};
  window.__labs[LAB_ID] = api;

  function reset() {
    resetStepState(1);
  }

  function destroy() {
    destroyed = true;
    if (ro) ro.disconnect();
    if (unsubTick) {
      try { unsubTick(); } catch {}
    }
    if (localAudioCtx && typeof localAudioCtx.close === 'function') {
      localAudioCtx.close().catch(() => {});
      localAudioCtx = null;
    }
    if (window.__labs && window.__labs[LAB_ID] === api) {
      delete window.__labs[LAB_ID];
    }
  }

  syncMuteUI();
  if (isPoster) {
    state.step = 3;
    state.phase = 'result';
    state.guess = 'observe';
    state.sun = 0.24;
    state.marks = SLOT_ORDER.map((slot) => {
      const sv = SLOT_META[slot].sun;
      const sh = computeShadow(sv);
      return { slot, sun: sv, dir: sh.dir, len: sh.len, drop: 1 };
    });
  }
  updateUI();
  updateSize();

  return { reset, destroy };
}
