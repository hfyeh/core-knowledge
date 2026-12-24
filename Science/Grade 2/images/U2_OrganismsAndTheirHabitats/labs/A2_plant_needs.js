export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--line:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-soft:#e6f5f7;--accent:#f2a28a;--r:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;font-size:15px;line-height:1.45;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:var(--r);padding:10px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab button{min-height:44px;cursor:pointer}.lab-top{display:flex;align-items:stretch;gap:8px}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;flex-wrap:wrap;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1 1 0;min-width:78px;display:flex;align-items:center;justify-content:center;text-align:center;white-space:normal}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;display:flex;align-items:center;justify-content:center}.lab-stage{display:flex;flex-direction:column;gap:8px}.lab-canvas-wrap{width:100%;background:var(--card);border:1px solid var(--line);border-radius:var(--r);overflow:hidden;line-height:0}.lab-canvas{display:block;width:100%;height:280px;touch-action:none;outline:none}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--pri)}.lab-switches{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}.lab-sw{grid-column:span 2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:100%;min-width:0;text-align:center;white-space:normal}.lab-sw[data-need=\"soil\"],.lab-sw[data-need=\"space\"]{grid-column:span 3}.lab.is-wide .lab-switches{grid-template-columns:repeat(5,minmax(0,1fr))}.lab.is-wide .lab-sw,.lab.is-wide .lab-sw[data-need=\"soil\"],.lab.is-wide .lab-sw[data-need=\"space\"]{grid-column:auto}.lab-sw .sw-name,.lab-sw .sw-sub,.lab-sw .sw-state{display:block;line-height:1.25;overflow-wrap:break-word}.lab-sw .sw-state{font-weight:700}.lab-below{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}.lab.is-wide .lab-below{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr)}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0}.lab-q{font-weight:700;font-size:16px;color:var(--ink)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab-choices .ck-ui-choice{flex:1 1 130px;display:flex;align-items:center;justify-content:center;text-align:center;white-space:normal}.lab-text{color:var(--ink);font-size:15px}.lab-quote{background:var(--pri-soft);border-left:4px solid var(--pri);border-radius:8px;padding:8px 10px;color:var(--ink);font-size:15px}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.lab-ops .ck-ui-op{flex:1 1 100px;display:flex;align-items:center;justify-content:center;text-align:center;white-space:normal}.lab-sec{display:flex}.lab-sec .ck-ui-sec{width:100%;display:flex;align-items:center;justify-content:center}.lab .ck-ui-nav{margin-top:auto;display:flex;justify-content:space-between;gap:8px}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;display:flex;align-items:center;justify-content:center;white-space:nowrap}";
export const html = "<div class=\"lab\" data-lab-id=\"A2_plant_needs\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" aria-selected=\"true\" data-step=\"1\">① 五樣都給</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step=\"2\">② 少了水</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step=\"3\">③ 你來關一樣</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"聲音開關\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\"><div class=\"lab-canvas-wrap\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"麥克斯農夫的向日葵田場景\"></canvas></div><div class=\"lab-switches\" role=\"group\" aria-label=\"植物生長需要的東西\"><button type=\"button\" class=\"ck-ui-op is-on lab-sw\" data-need=\"water\" aria-pressed=\"true\"><span class=\"sw-name\">💧 水</span><span class=\"sw-state\">有</span></button><button type=\"button\" class=\"ck-ui-op is-on lab-sw\" data-need=\"sun\" aria-pressed=\"true\"><span class=\"sw-name\">☀️ 陽光</span><span class=\"sw-state\">有</span></button><button type=\"button\" class=\"ck-ui-op is-on lab-sw\" data-need=\"air\" aria-pressed=\"true\"><span class=\"sw-name\">💨 空氣</span><span class=\"sw-state\">有</span></button><button type=\"button\" class=\"ck-ui-op is-on lab-sw\" data-need=\"soil\" aria-pressed=\"true\"><span class=\"sw-name\">🟤 養分<span class=\"sw-sub\">（肥沃的土）</span></span><span class=\"sw-state\">有</span></button><button type=\"button\" class=\"ck-ui-op is-on lab-sw\" data-need=\"space\" aria-pressed=\"true\"><span class=\"sw-name\">↔️ 空間</span><span class=\"sw-state\">有</span></button></div></div><div class=\"lab-below\"><div class=\"lab-msg\" aria-live=\"polite\"><div class=\"lab-q\" data-msg-q></div><div class=\"lab-choices\" data-choices></div><div class=\"lab-text\" data-msg-text></div><div class=\"lab-quote\" data-msg-quote hidden></div></div><div class=\"lab-ctrl\"><div class=\"lab-ops\" data-ops hidden><button type=\"button\" class=\"ck-ui-op\" data-action=\"run\">讓時間過去</button><button type=\"button\" class=\"ck-ui-op\" data-action=\"demo\">示範</button></div><div class=\"lab-sec\" data-sec hidden><button type=\"button\" class=\"ck-ui-sec\" data-action=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-action=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-action=\"next\">下一步 →</button></div></div></div></div>";
const NEED_KEYS = ['water', 'sun', 'air', 'soil', 'space'];
const NEED_BADGE = {
  water: '沒有水，枯萎了',
  sun: '太暗，又細又黃',
  air: '沒有空氣，垂下來',
  soil: '沒有養分，變黃',
  space: '太擠，長不大'
};
const STEPS = {
  1: {
    question: '水、陽光、空氣、養分、空間都有，向日葵會怎樣？',
    choices: [
      { id: 'flower', label: '🌻 長大開花' },
      { id: 'weak', label: '🥀 枯萎' }
    ],
    correct: 'flower',
    quote: '課本說：植物需要空氣、水、陽光、養分和生長空間。'
  },
  2: {
    question: '如果不給水，向日葵會怎樣？',
    choices: [
      { id: 'weak', label: '🥀 長不好、枯萎' },
      { id: 'flower', label: '🌻 一樣長大' }
    ],
    correct: 'weak',
    quote: '課本說：如果這些需求沒有獲得滿足，植物就無法生長。'
  },
  3: {
    question: '關掉哪一樣，向日葵還能長得好？',
    choices: [
      { id: 'none', label: '🙅 一樣都不行' },
      { id: 'sun', label: '☀️ 陽光可以不要' }
    ],
    correct: 'none',
    quote: '課本說：植物會生活在能獲得充足空氣、水、陽光、養分與空間的地方。'
  }
};

const FONT_STACK = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function mixHex(c1, c2, t) {
  const p = clamp(t, 0, 1);
  const n1 = parseInt(c1.slice(1), 16);
  const n2 = parseInt(c2.slice(1), 16);
  const r = Math.round(lerp((n1 >> 16) & 255, (n2 >> 16) & 255, p));
  const g = Math.round(lerp((n1 >> 8) & 255, (n2 >> 8) & 255, p));
  const b = Math.round(lerp(n1 & 255, n2 & 255, p));
  return `rgb(${r},${g},${b})`;
}

export function mount(root, ctx = {}) {
  const lab = root.classList?.contains('lab') ? root : root.querySelector('.lab');
  if (!lab) return { reset() {}, destroy() {} };

  const canvasWrap = lab.querySelector('.lab-canvas-wrap');
  const canvas = lab.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabBtns = Array.from(lab.querySelectorAll('.ck-ui-tab'));
  const muteBtn = lab.querySelector('[data-mute]');
  const swBtns = Array.from(lab.querySelectorAll('.lab-sw'));
  const msgQ = lab.querySelector('[data-msg-q]');
  const choicesEl = lab.querySelector('[data-choices]');
  const msgText = lab.querySelector('[data-msg-text]');
  const msgQuote = lab.querySelector('[data-msg-quote]');
  const opsEl = lab.querySelector('[data-ops]');
  const secEl = lab.querySelector('[data-sec]');
  const runBtn = lab.querySelector('[data-action="run"]');
  const demoBtn = lab.querySelector('[data-action="demo"]');
  const retryBtn = lab.querySelector('[data-action="retry"]');
  const prevBtn = lab.querySelector('[data-action="prev"]');
  const nextBtn = lab.querySelector('[data-action="next"]');

  const signal = ctx.signal;
  const mqReduce = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reducedMotion = Boolean(mqReduce?.matches);

  // Local fallback audio context when ctx.audio doesn't expose one directly
  let localAudioCtx = null;
  let isMuted = Boolean(ctx.audio?.muted);

  function getAudioCtx() {
    if (isMuted) return null;
    if (ctx.audio?.muted) return null;
    const provided = ctx.audio?.ctx || (typeof ctx.audio?.createOscillator === 'function' ? ctx.audio : null);
    const ac = provided || localAudioCtx || (() => {
      try {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (Ctor) localAudioCtx = new Ctor();
      } catch {}
      return localAudioCtx;
    })();
    if (ac && ac.state === 'suspended') {
      try { ac.resume().catch(() => {}); } catch {}
    }
    return ac;
  }

  function playTone(freq, endFreq, dur, vol = 0.08, type = 'sine', delay = 0) {
    const ac = getAudioCtx();
    if (!ac) return;
    try {
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch {}
  }

  const sfx = {
    click: () => playTone(620, 420, 0.055, 0.06, 'triangle'),
    pop: () => playTone(320, 620, 0.08, 0.075, 'sine'),
    off: () => playTone(360, 220, 0.08, 0.06, 'triangle'),
    ding: () => {
      playTone(660, 660, 0.16, 0.07, 'sine', 0);
      playTone(880, 880, 0.22, 0.07, 'sine', 0.09);
      playTone(1320, 1320, 0.32, 0.06, 'sine', 0.19);
    },
    droop: () => {
      playTone(360, 260, 0.18, 0.06, 'sine', 0);
      playTone(250, 170, 0.24, 0.055, 'sine', 0.12);
    }
  };

  // Core simulation state
  const state = {
    step: 1,
    phase: 'guess',
    guess: null,
    needs: { water: true, sun: true, air: true, soil: true, space: true },
    grown: 'seed'
  };

  // Visual / animation state
  let time = 0;
  let progress = 0;
  let sunT = 0.08;
  let animating = false;
  let dragging = false;
  let pourPulse = 0;
  let sparkleTimer = 0;
  let demoCycleIdx = 0;
  let lastW = 0;
  let lastH = 0;
  let dpr = 1;
  let isWide = false;
  let destroyed = false;

  const dustParticles = Array.from({ length: 10 }, (_, i) => ({
    x: (i / 10) * 0.8 - 0.4,
    phase: i * 0.71,
    speed: 0.28 + (i % 3) * 0.08
  }));
  const waterDrops = Array.from({ length: 9 }, (_, i) => ({
    t: (i / 9),
    spread: ((i % 3) - 1) * 0.14
  }));
  const sparkles = Array.from({ length: 10 }, (_, i) => ({
    ang: (i / 10) * Math.PI * 2 + 0.25,
    dist: 1.18 + (i % 2) * 0.28,
    phase: i * 0.9
  }));
  const clouds = [
    { x: 0.16, y: 0.17, s: 0.88, spd: 0.011 },
    { x: 0.62, y: 0.13, s: 1.05, spd: 0.008 },
    { x: 0.88, y: 0.23, s: 0.72, spd: 0.014 }
  ];

  function allNeedsOn() {
    return NEED_KEYS.every((k) => state.needs[k]);
  }

  function missingNeeds() {
    return NEED_KEYS.filter((k) => !state.needs[k]);
  }

  function getLayout(w, h) {
    const wide = w >= 560;
    const horizonY = h * (wide ? 0.63 : 0.60);
    const groundY = h * (wide ? 0.76 : 0.74);
    const potCX = w * (wide ? 0.56 : 0.59);
    const potBotY = h * (wide ? 0.91 : 0.89);
    const potH = Math.max(64, Math.min(118, h * 0.25));
    const potTopW = Math.max(96, Math.min(182, w * (wide ? 0.24 : 0.39)));
    const potBotW = potTopW * 0.70;
    const potTopY = potBotY - potH;
    const farmerX = w * (wide ? 0.23 : 0.19);
    const farmerFootY = potBotY + 3;
    const farmerScale = clamp(h / 360, 0.68, 1.12);
    const sunArcL = w * 0.14;
    const sunArcR = w * 0.86;
    const sunPeakY = h * 0.12;
    const sunEdgeY = h * 0.29;
    const sunR = clamp(w * 0.042, 18, 28);
    return {
      w, h, wide, horizonY, groundY, potCX, potBotY, potH, potTopW, potBotW, potTopY,
      farmerX, farmerFootY, farmerScale, sunArcL, sunArcR, sunPeakY, sunEdgeY, sunR
    };
  }

  function sunPoint(L, t) {
    const p = clamp(t, 0, 1);
    return {
      x: lerp(L.sunArcL, L.sunArcR, p),
      y: L.sunEdgeY - Math.sin(p * Math.PI) * (L.sunEdgeY - L.sunPeakY)
    };
  }

  function syncMuteUI() {
    muteBtn.textContent = isMuted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', String(isMuted));
  }

  function renderChoices() {
    const spec = STEPS[state.step];
    choicesEl.innerHTML = '';
    if (state.phase !== 'guess') {
      choicesEl.hidden = true;
      return;
    }
    choicesEl.hidden = false;
    spec.choices.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (state.guess === ch.id ? ' is-selected' : '');
      btn.textContent = ch.label;
      btn.setAttribute('data-guess', ch.id);
      btn.addEventListener('click', () => {
        sfx.click();
        state.guess = ch.id;
        state.phase = 'try';
        syncUI();
        draw();
      }, { signal });
      choicesEl.appendChild(btn);
    });
  }

  function getMessageContent() {
    const spec = STEPS[state.step];
    const miss = missingNeeds();
    const ok = allNeedsOn();

    if (state.phase === 'guess') {
      return { q: spec.question, text: '', quote: '' };
    }

    if (state.phase === 'try') {
      if (state.step === 1) {
        if (ok) return { q: '', text: '五樣都有了！拖動小太陽，或按「讓時間過去」。', quote: '' };
        return { q: '', text: '有東西關掉了！按「讓時間過去」看看。', quote: '' };
      }
      if (state.step === 2) {
        if (state.needs.water) return { q: '', text: '先把「💧 水」關掉。再按「讓時間過去」。', quote: '' };
        return { q: '', text: '水關掉了！拖動小太陽，或按「讓時間過去」。', quote: '' };
      }
      if (ok) return { q: '', text: '關掉任一樣開關。再按「讓時間過去」看看！', quote: '' };
      return { q: '', text: '關掉開關了！再按「讓時間過去」看看！', quote: '' };
    }

    // Result phase
    const guessedRight = state.guess === spec.correct;
    const prefix = guessedRight ? '猜對了！' : '再想一想！';
    if (state.step === 1) {
      if (ok) return { q: `${prefix}向日葵長大開花了。`, text: '五樣都有，植物就能長大。', quote: spec.quote };
      return { q: '少了一樣，向日葵長不好！', text: '五樣都打開，再試一次！', quote: spec.quote };
    }
    if (state.step === 2) {
      if (ok) return { q: '水還開著，向日葵長大了。', text: '關掉「💧 水」，再試一次！', quote: spec.quote };
      if (miss.length === 1 && !state.needs.water) {
        return { q: `${prefix}沒有水，向日葵枯萎了。`, text: '少了一樣，植物就長不好。', quote: spec.quote };
      }
      return { q: `${prefix}少了一樣，向日葵長不好。`, text: '少了一樣，植物就長不好。', quote: spec.quote };
    }
    if (ok) {
      return { q: '五樣全開，向日葵開花了！', text: '關掉一樣，再比比看！', quote: spec.quote };
    }
    return { q: `${prefix}少了哪一樣都長不好。`, text: '植物五樣都需要。', quote: spec.quote };
  }

  function syncUI() {
    tabBtns.forEach((btn) => {
      const s = Number(btn.dataset.step);
      const active = s === state.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const isGuess = state.phase === 'guess';
    swBtns.forEach((btn) => {
      const key = btn.dataset.need;
      const on = Boolean(state.needs[key]);
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.disabled = isGuess;
      const st = btn.querySelector('.sw-state');
      if (st) st.textContent = on ? '有' : '沒有';
    });

    opsEl.hidden = isGuess;
    secEl.hidden = isGuess || (state.phase === 'try' && progress === 0 && state.grown === 'seed');
    runBtn.disabled = isGuess || animating;
    demoBtn.disabled = isGuess;

    prevBtn.disabled = state.step <= 1;
    nextBtn.disabled = state.step >= 3;

    const msg = getMessageContent();
    msgQ.textContent = msg.q;
    msgQ.hidden = !msg.q;
    msgText.textContent = msg.text;
    msgText.hidden = !msg.text;
    msgQuote.textContent = msg.quote;
    msgQuote.hidden = !msg.quote;

    renderChoices();
    syncMuteUI();
  }

  function finishGrowth(silent = false) {
    animating = false;
    progress = 1;
    sunT = 0.90;
    state.grown = allNeedsOn() ? 'flower' : 'weak';
    state.phase = 'result';
    if (state.grown === 'flower') {
      sparkleTimer = reducedMotion ? 0 : 1.6;
      if (!silent) sfx.ding();
    } else {
      sparkleTimer = 0;
      if (!silent) sfx.droop();
    }
    syncUI();
    draw();
  }

  function startRunAnimation() {
    if (state.phase === 'guess') return;
    sfx.click();
    if (progress >= 0.99 || state.grown !== 'seed') {
      progress = 0;
      sunT = 0.08;
      state.grown = 'seed';
    }
    state.phase = 'try';
    animating = true;
    sparkleTimer = 0;
    syncUI();
  }

  function runDemo() {
    if (state.phase === 'guess') return;
    if (state.step === 1) {
      NEED_KEYS.forEach((k) => { state.needs[k] = true; });
    } else if (state.step === 2) {
      NEED_KEYS.forEach((k) => { state.needs[k] = k !== 'water'; });
    } else {
      if (allNeedsOn()) {
        const order = ['sun', 'space', 'soil', 'air'];
        const pick = order[demoCycleIdx % order.length];
        demoCycleIdx += 1;
        state.needs[pick] = false;
      }
    }
    progress = 0;
    sunT = 0.08;
    state.grown = 'seed';
    state.phase = 'try';
    animating = true;
    sparkleTimer = 0;
    sfx.pop();
    syncUI();
  }

  function retryStep() {
    sfx.click();
    NEED_KEYS.forEach((k) => { state.needs[k] = true; });
    progress = 0;
    sunT = 0.08;
    animating = false;
    state.grown = 'seed';
    state.phase = 'try';
    sparkleTimer = 0;
    pourPulse = 0;
    syncUI();
    draw();
  }

  function setStep(n, keepPoster = false) {
    const step = clamp(Math.round(Number(n) || 1), 1, 3);
    state.step = step;
    NEED_KEYS.forEach((k) => { state.needs[k] = true; });
    animating = false;
    dragging = false;
    sparkleTimer = 0;
    pourPulse = 0;
    if (keepPoster) {
      state.phase = 'result';
      state.guess = 'flower';
      state.grown = 'flower';
      progress = 1;
      sunT = 0.72;
    } else {
      state.phase = 'guess';
      state.guess = null;
      state.grown = 'seed';
      progress = 0;
      sunT = 0.08;
    }
    syncUI();
    draw();
  }

  function toggleNeed(key, forceVal) {
    if (!NEED_KEYS.includes(key)) return;
    const nextVal = typeof forceVal === 'boolean' ? forceVal : !state.needs[key];
    state.needs[key] = nextVal;
    progress = 0;
    sunT = 0.08;
    animating = false;
    sparkleTimer = 0;
    state.grown = 'seed';
    if (state.phase === 'result') state.phase = 'try';
    if (key === 'water' && nextVal) pourPulse = 1.0;
    sfx[nextVal ? 'pop' : 'off']();
    syncUI();
    draw();
  }

  // --- Drawing helpers ---
  function drawSkyAndClouds(L) {
    const sunOff = !state.needs.sun;
    const skyGrad = g.createLinearGradient(0, 0, 0, L.horizonY + 12);
    if (sunOff) {
      skyGrad.addColorStop(0, '#6e8394');
      skyGrad.addColorStop(1, '#c3d0d9');
    } else {
      const warmth = Math.sin(clamp(sunT, 0, 1) * Math.PI);
      skyGrad.addColorStop(0, mixHex('#76bee2', '#64b8e6', warmth));
      skyGrad.addColorStop(0.65, mixHex('#b8e2f2', '#cfeefa', warmth));
      skyGrad.addColorStop(1, mixHex('#f5e8c8', '#eef8f4', warmth));
    }
    g.fillStyle = skyGrad;
    g.fillRect(0, 0, L.w, L.horizonY + 24);

    // Subtle fluffy background clouds
    clouds.forEach((c) => {
      const cx = ((c.x + time * c.spd) % 1.28 - 0.14) * L.w;
      const cy = c.y * L.h;
      const r = L.sunR * 0.72 * c.s;
      g.save();
      g.translate(cx, cy);
      g.fillStyle = sunOff ? 'rgba(182,196,208,0.62)' : 'rgba(255,255,255,0.88)';
      g.beginPath();
      g.arc(0, 0, r * 0.95, 0, Math.PI * 2);
      g.arc(-r * 0.9, r * 0.2, r * 0.68, 0, Math.PI * 2);
      g.arc(r * 0.92, r * 0.18, r * 0.72, 0, Math.PI * 2);
      g.arc(r * 0.3, -r * 0.42, r * 0.66, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    // Dashed sun arc guide during try phase when sun is ON
    if (state.needs.sun && state.phase !== 'guess') {
      g.save();
      g.strokeStyle = 'rgba(244, 193, 62, 0.68)';
      g.lineWidth = 2.5;
      g.setLineDash([7, 7]);
      g.beginPath();
      for (let i = 0; i <= 28; i += 1) {
        const pt = sunPoint(L, i / 28);
        if (i === 0) g.moveTo(pt.x, pt.y);
        else g.lineTo(pt.x, pt.y);
      }
      g.stroke();
      g.restore();
    }

    // Sun itself
    const sp = sunPoint(L, sunT);
    if (state.needs.sun) {
      g.save();
      g.translate(sp.x, sp.y);
      // Soft halo
      const halo = g.createRadialGradient(0, 0, L.sunR * 0.5, 0, 0, L.sunR * 2.15);
      halo.addColorStop(0, 'rgba(255,224,102,0.72)');
      halo.addColorStop(1, 'rgba(255,224,102,0)');
      g.fillStyle = halo;
      g.beginPath();
      g.arc(0, 0, L.sunR * 2.15, 0, Math.PI * 2);
      g.fill();

      // Rotating rays
      const rayRot = reducedMotion ? 0 : time * 0.35;
      g.save();
      g.rotate(rayRot);
      g.strokeStyle = '#ffd147';
      g.lineWidth = 3.2;
      g.lineCap = 'round';
      for (let i = 0; i < 10; i += 1) {
        const a = (i / 10) * Math.PI * 2;
        g.beginPath();
        g.moveTo(Math.cos(a) * L.sunR * 1.15, Math.sin(a) * L.sunR * 1.15);
        g.lineTo(Math.cos(a) * L.sunR * 1.48, Math.sin(a) * L.sunR * 1.48);
        g.stroke();
      }
      g.restore();

      // Sun disc
      const sg = g.createRadialGradient(-L.sunR * 0.25, -L.sunR * 0.25, 2, 0, 0, L.sunR);
      sg.addColorStop(0, '#fff29c');
      sg.addColorStop(0.7, '#ffcb38');
      sg.addColorStop(1, '#f49f1f');
      g.fillStyle = sg;
      g.beginPath();
      g.arc(0, 0, L.sunR, 0, Math.PI * 2);
      g.fill();

      // Cute sun face
      g.fillStyle = '#734a14';
      g.beginPath();
      g.arc(-L.sunR * 0.3, -L.sunR * 0.08, 2.2, 0, Math.PI * 2);
      g.arc(L.sunR * 0.3, -L.sunR * 0.08, 2.2, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#734a14';
      g.lineWidth = 1.9;
      g.beginPath();
      g.arc(0, L.sunR * 0.06, L.sunR * 0.28, 0.15 * Math.PI, 0.85 * Math.PI);
      g.stroke();
      g.restore();

      // Subtle drag hint next to sun before running in try phase
      if (state.phase === 'try' && progress === 0 && !dragging && !animating) {
        const label = '拖我 →';
        g.save();
        g.font = `700 15px ${FONT_STACK}`;
        const tw = g.measureText(label).width;
        const bx = clamp(sp.x + L.sunR + 8, 8, L.w - tw - 24);
        const by = clamp(sp.y - 14, 8, L.horizonY - 36);
        g.fillStyle = 'rgba(255,255,255,0.9)';
        g.strokeStyle = '#e8b23a';
        g.lineWidth = 1.5;
        roundRect(bx, by, tw + 16, 28, 14);
        g.fill();
        g.stroke();
        g.fillStyle = '#1f3436';
        g.textBaseline = 'middle';
        g.fillText(label, bx + 8, by + 14.5);
        g.restore();
      }
    }
  }

  function drawDarkShadeCloud(L) {
    if (state.needs.sun) return;
    const cx = L.potCX;
    const cy = L.h * 0.20 + Math.sin(time * 0.9) * 2.5;
    const cw = Math.max(L.potTopW * 1.15, L.w * 0.30);

    // Shadow shaft cast downward over the pot
    const shGrad = g.createLinearGradient(0, cy, 0, L.potBotY + 8);
    shGrad.addColorStop(0, 'rgba(38, 52, 68, 0.30)');
    shGrad.addColorStop(1, 'rgba(38, 52, 68, 0.14)');
    g.fillStyle = shGrad;
    g.beginPath();
    g.moveTo(cx - cw * 0.56, cy + 16);
    g.lineTo(cx + cw * 0.56, cy + 16);
    g.lineTo(L.potCX + L.potTopW * 0.85, L.potBotY + 12);
    g.lineTo(L.potCX - L.potTopW * 0.85, L.potBotY + 12);
    g.closePath();
    g.fill();

    // Big dark puffy cloud
    g.save();
    g.translate(cx, cy);
    const cg = g.createLinearGradient(0, -34, 0, 28);
    cg.addColorStop(0, '#6a7c8c');
    cg.addColorStop(0.55, '#506170');
    cg.addColorStop(1, '#3b4956');
    g.fillStyle = cg;
    const r = cw * 0.21;
    g.beginPath();
    g.arc(-r * 1.45, r * 0.22, r * 0.88, 0, Math.PI * 2);
    g.arc(-r * 0.55, -r * 0.36, r * 1.08, 0, Math.PI * 2);
    g.arc(r * 0.55, -r * 0.28, r * 1.05, 0, Math.PI * 2);
    g.arc(r * 1.48, r * 0.22, r * 0.84, 0, Math.PI * 2);
    g.arc(0, r * 0.32, r * 0.96, 0, Math.PI * 2);
    g.fill();
    // Subtle lighter top highlight
    g.fillStyle = 'rgba(195,212,226,0.25)';
    g.beginPath();
    g.arc(-r * 0.58, -r * 0.62, r * 0.62, 0, Math.PI * 2);
    g.arc(r * 0.45, -r * 0.55, r * 0.56, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function roundRect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.lineTo(x + w - rr, y);
    g.quadraticCurveTo(x + w, y, x + w, y + rr);
    g.lineTo(x + w, y + h - rr);
    g.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    g.lineTo(x + rr, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - rr);
    g.lineTo(x, y + rr);
    g.quadraticCurveTo(x, y, x + rr, y);
    g.closePath();
  }

  function drawHillsAndCabin(L) {
    const dim = !state.needs.sun;
    // Far rolling hill
    g.fillStyle = dim ? '#7a9176' : '#96c57a';
    g.beginPath();
    g.moveTo(0, L.horizonY + 10);
    g.quadraticCurveTo(L.w * 0.28, L.horizonY - L.h * 0.13, L.w * 0.58, L.horizonY - L.h * 0.02);
    g.quadraticCurveTo(L.w * 0.80, L.horizonY - L.h * 0.15, L.w, L.horizonY - L.h * 0.04);
    g.lineTo(L.w, L.h);
    g.lineTo(0, L.h);
    g.closePath();
    g.fill();

    // Distant sunflower dots in background field
    const fieldCount = L.wide ? 11 : 7;
    for (let i = 0; i < fieldCount; i += 1) {
      const fx = L.w * (0.06 + (i / (fieldCount - 1)) * 0.62);
      if (fx > L.w * 0.72) continue;
      const fy = L.horizonY - L.h * 0.01 + Math.sin(i * 1.9) * 5;
      const sway = Math.sin(time * 1.6 + i) * 1.5;
      g.strokeStyle = dim ? '#506a44' : '#4a7f34';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(fx, fy + 12);
      g.lineTo(fx + sway, fy);
      g.stroke();
      g.fillStyle = dim ? '#c2ab46' : '#f5c732';
      g.beginPath();
      g.arc(fx + sway, fy, 4.5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#5f3b1d';
      g.beginPath();
      g.arc(fx + sway, fy, 2.1, 0, Math.PI * 2);
      g.fill();
    }

    // Cozy wooden cabin on right hill
    const cabS = clamp(L.w / 620, 0.62, 1.08);
    const cabX = L.w * (L.wide ? 0.84 : 0.82);
    const cabY = L.horizonY + 2;
    g.save();
    g.translate(cabX, cabY);
    g.scale(cabS, cabS);
    // Chimney + gentle smoke
    g.fillStyle = '#8b5e43';
    g.fillRect(16, -62, 12, 26);
    for (let s = 0; s < 3; s += 1) {
      const p = ((time * 0.35 + s / 3) % 1);
      g.fillStyle = `rgba(255,255,255,${(1 - p) * 0.55})`;
      g.beginPath();
      g.arc(22 + p * 18 + Math.sin(time + s) * 3, -68 - p * 26, 4 + p * 7, 0, Math.PI * 2);
      g.fill();
    }
    // Cabin body
    g.fillStyle = dim ? '#a67b56' : '#c99364';
    g.fillRect(-34, -36, 68, 42);
    // Subtle log planks
    g.strokeStyle = 'rgba(90,52,25,0.28)';
    g.lineWidth = 1.4;
    for (let y = -28; y < 4; y += 8) {
      g.beginPath();
      g.moveTo(-34, y);
      g.lineTo(34, y);
      g.stroke();
    }
    // Roof
    g.fillStyle = dim ? '#7a4538' : '#b2523f';
    g.beginPath();
    g.moveTo(-42, -34);
    g.lineTo(0, -64);
    g.lineTo(42, -34);
    g.closePath();
    g.fill();
    g.strokeStyle = dim ? '#5e352b' : '#853829';
    g.lineWidth = 2;
    g.stroke();
    // Door
    g.fillStyle = '#6f4224';
    roundRect(-8, -19, 16, 25, 4);
    g.fill();
    g.fillStyle = '#f5cb5b';
    g.beginPath();
    g.arc(4, -6, 1.8, 0, Math.PI * 2);
    g.fill();
    // Warm window
    g.fillStyle = dim ? '#f2d38a' : '#fff0b3';
    g.fillRect(14, -23, 14, 13);
    g.strokeStyle = '#6f4224';
    g.lineWidth = 1.8;
    g.strokeRect(14, -23, 14, 13);
    g.beginPath();
    g.moveTo(21, -23);
    g.lineTo(21, -10);
    g.moveTo(14, -16.5);
    g.lineTo(28, -16.5);
    g.stroke();
    g.restore();

    // Mid green hill
    g.fillStyle = dim ? '#698561' : '#79b259';
    g.beginPath();
    g.moveTo(0, L.groundY - L.h * 0.04);
    g.quadraticCurveTo(L.w * 0.35, L.horizonY + 8, L.w * 0.65, L.groundY - L.h * 0.07);
    g.quadraticCurveTo(L.w * 0.85, L.groundY - L.h * 0.09, L.w, L.groundY - L.h * 0.02);
    g.lineTo(L.w, L.h);
    g.lineTo(0, L.h);
    g.closePath();
    g.fill();

    // Wooden fence along meadow edge
    const fenceY = L.groundY - 4;
    g.fillStyle = dim ? '#967652' : '#c49b6c';
    g.fillRect(0, fenceY - 22, L.w, 5);
    g.fillRect(0, fenceY - 10, L.w, 5);
    const postStep = Math.max(46, L.w / 10);
    for (let x = 14; x < L.w; x += postStep) {
      g.fillStyle = dim ? '#836341' : '#ab8054';
      g.fillRect(x, fenceY - 30, 8, 32);
    }

    // Foreground meadow ground
    const gg = g.createLinearGradient(0, L.groundY, 0, L.h);
    gg.addColorStop(0, dim ? '#6e8c5a' : '#85bf63');
    gg.addColorStop(0.55, dim ? '#5e774d' : '#6aa64d');
    gg.addColorStop(1, dim ? '#516642' : '#578c3e');
    g.fillStyle = gg;
    g.fillRect(0, L.groundY, L.w, L.h - L.groundY);

    // Subtle waving grass tufts
    g.strokeStyle = dim ? '#4d673e' : '#4a8532';
    g.lineWidth = 2;
    g.lineCap = 'round';
    for (let i = 0; i < 14; i += 1) {
      const gx = ((i + 0.5) / 14) * L.w;
      const gy = L.groundY + 12 + (i % 3) * (L.h - L.groundY) * 0.25;
      const sway = Math.sin(time * 2.1 + i * 1.1) * 2.5;
      g.beginPath();
      g.moveTo(gx, gy);
      g.quadraticCurveTo(gx + sway, gy - 6, gx - 3 + sway, gy - 10);
      g.moveTo(gx + 3, gy);
      g.quadraticCurveTo(gx + 4 + sway, gy - 5, gx + 7 + sway, gy - 9);
      g.stroke();
    }
  }

  function drawFarmerMax(L) {
    const worried = state.grown === 'weak' || (!state.needs.water && progress > 0.25);
    const happy = state.grown === 'flower';
    const blinking = Math.sin(time * 0.85) > 0.965;
    const bob = reducedMotion ? 0 : Math.sin(time * 1.8) * 1.5;
    const pouring = state.needs.water && (animating || pourPulse > 0);

    g.save();
    g.translate(L.farmerX, L.farmerFootY);
    g.scale(L.farmerScale, L.farmerScale);

    // Ground shadow
    g.fillStyle = 'rgba(28, 46, 28, 0.25)';
    g.beginPath();
    g.ellipse(0, 0, 31, 8, 0, 0, Math.PI * 2);
    g.fill();

    // Boots
    g.fillStyle = '#5c3c28';
    roundRect(-18, -10, 15, 11, 5);
    g.fill();
    roundRect(3, -10, 15, 11, 5);
    g.fill();

    g.translate(0, bob);

    // Long silver-grey braid over her left shoulder
    g.save();
    g.translate(-22, -48);
    g.rotate(Math.sin(time * 1.4) * 0.04);
    for (let i = 0; i < 6; i += 1) {
      g.fillStyle = i % 2 === 0 ? '#cdd3d8' : '#b3bcc3';
      g.beginPath();
      g.ellipse(-i * 1.6, i * 6.5, 6.2 - i * 0.35, 5.2, 0.2, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#8b96a0';
      g.lineWidth = 0.8;
      g.stroke();
    }
    // Coral hair tie
    g.fillStyle = '#f2a28a';
    g.beginPath();
    g.ellipse(-9, 39, 5.5, 3, 0.2, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#d8dee2';
    g.beginPath();
    g.moveTo(-12, 41);
    g.lineTo(-9, 49);
    g.lineTo(-5, 41);
    g.closePath();
    g.fill();
    g.restore();

    // Torso shirt
    g.fillStyle = '#f7ede0';
    roundRect(-22, -56, 44, 34, 10);
    g.fill();

    // Denim overalls
    const jeanGrad = g.createLinearGradient(-20, -48, 20, -8);
    jeanGrad.addColorStop(0, '#4f7ea6');
    jeanGrad.addColorStop(1, '#345c7d');
    g.fillStyle = jeanGrad;
    // Lower pants
    g.fillRect(-19, -32, 38, 24);
    g.strokeStyle = '#26445e';
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(0, -24);
    g.lineTo(0, -8);
    g.stroke();
    // Bib & straps
    roundRect(-14, -49, 28, 22, 4);
    g.fill();
    g.fillRect(-16, -57, 6, 12);
    g.fillRect(10, -57, 6, 12);
    // Brass buttons
    g.fillStyle = '#f2c14e';
    g.beginPath();
    g.arc(-13, -46, 2.5, 0, Math.PI * 2);
    g.arc(13, -46, 2.5, 0, Math.PI * 2);
    g.fill();
    // Front pocket + stitch
    g.strokeStyle = '#9ec0db';
    g.lineWidth = 1.1;
    g.setLineDash([2, 2]);
    g.strokeRect(-8, -42, 16, 10);
    g.setLineDash([]);

    // Left arm (resting/waving happily)
    g.save();
    g.translate(-22, -49);
    g.rotate(happy ? Math.sin(time * 4) * 0.25 - 0.8 : 0.25);
    g.fillStyle = '#f7ede0';
    roundRect(-6, -2, 11, 24, 5);
    g.fill();
    g.fillStyle = '#f3cba8';
    g.beginPath();
    g.arc(-0.5, 23, 5.5, 0, Math.PI * 2);
    g.fill();
    g.restore();

    // Right arm holding watering can
    g.save();
    g.translate(21, -48);
    const armRot = pouring ? -0.42 : (happy ? -0.18 : 0.12);
    g.rotate(armRot);
    g.fillStyle = '#f7ede0';
    roundRect(-4, -3, 11, 24, 5);
    g.fill();
    g.fillStyle = '#f3cba8';
    g.beginPath();
    g.arc(2, 22, 5.5, 0, Math.PI * 2);
    g.fill();

    // Watering can
    g.save();
    g.translate(10, 24);
    g.rotate(pouring ? 0.56 : 0.05);
    // Handle
    g.strokeStyle = '#1f555c';
    g.lineWidth = 3;
    g.beginPath();
    g.arc(-8, -2, 7, Math.PI * 0.4, Math.PI * 1.6);
    g.stroke();
    // Can body
    const canGrad = g.createLinearGradient(-8, -9, 10, 9);
    canGrad.addColorStop(0, '#59a6ab');
    canGrad.addColorStop(1, '#2d767c');
    g.fillStyle = canGrad;
    roundRect(-8, -8, 18, 16, 4);
    g.fill();
    // Spout
    g.strokeStyle = '#2d767c';
    g.lineWidth = 4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(9, 2);
    g.lineTo(22, -7);
    g.stroke();
    g.fillStyle = '#e5a471';
    g.beginPath();
    g.ellipse(23, -8, 2.5, 4.5, -0.5, 0, Math.PI * 2);
    g.fill();
    g.restore();
    g.restore();

    // Head
    g.save();
    g.translate(0, -76);
    // Silver hair puffs under hat
    g.fillStyle = '#c8cfd4';
    g.beginPath();
    g.arc(-18, 3, 9, 0, Math.PI * 2);
    g.arc(18, 3, 9, 0, Math.PI * 2);
    g.fill();

    // Face
    const fg = g.createRadialGradient(-4, -4, 3, 0, 2, 23);
    fg.addColorStop(0, '#fbe0c4');
    fg.addColorStop(1, '#eac09a');
    g.fillStyle = fg;
    g.beginPath();
    g.arc(0, 0, 21, 0, Math.PI * 2);
    g.fill();

    // Rosy cheeks
    g.fillStyle = 'rgba(242, 132, 118, 0.35)';
    g.beginPath();
    g.ellipse(-10, 5, 5, 3, 0, 0, Math.PI * 2);
    g.ellipse(10, 5, 5, 3, 0, 0, Math.PI * 2);
    g.fill();

    // Eyes
    g.fillStyle = '#332924';
    g.strokeStyle = '#332924';
    g.lineWidth = 1.9;
    if (blinking) {
      g.beginPath();
      g.moveTo(-10, -2);
      g.lineTo(-4, -2);
      g.moveTo(4, -2);
      g.lineTo(10, -2);
      g.stroke();
    } else {
      g.beginPath();
      g.arc(-7, -2, 2.6, 0, Math.PI * 2);
      g.arc(7, -2, 2.6, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(-6.2, -3, 0.9, 0, Math.PI * 2);
      g.arc(7.8, -3, 0.9, 0, Math.PI * 2);
      g.fill();
    }

    // Gentle eyebrows
    g.strokeStyle = '#8b959e';
    g.lineWidth = 2;
    g.beginPath();
    if (worried) {
      g.moveTo(-11, -8);
      g.lineTo(-4, -10);
      g.moveTo(4, -10);
      g.lineTo(11, -8);
    } else {
      g.moveTo(-11, -9);
      g.quadraticCurveTo(-7, -11.5, -4, -9.5);
      g.moveTo(4, -9.5);
      g.quadraticCurveTo(7, -11.5, 11, -9);
    }
    g.stroke();

    // Mouth
    g.strokeStyle = '#8e4b3c';
    g.lineWidth = 2;
    g.lineCap = 'round';
    g.beginPath();
    if (worried) {
      g.arc(0, 12, 5, Math.PI * 1.15, Math.PI * 1.85);
    } else {
      g.arc(0, 5.5, happy ? 7.5 : 6, Math.PI * 0.16, Math.PI * 0.84);
    }
    g.stroke();

    // Woven straw hat
    g.save();
    g.translate(0, -14);
    // Brim
    const hatG = g.createLinearGradient(-32, 0, 32, 8);
    hatG.addColorStop(0, '#f3d47d');
    hatG.addColorStop(0.5, '#e2b855');
    hatG.addColorStop(1, '#c89b3b');
    g.fillStyle = hatG;
    g.beginPath();
    g.ellipse(0, 3, 33, 9, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#ab8129';
    g.lineWidth = 1.4;
    g.stroke();
    // Crown
    g.fillStyle = hatG;
    g.beginPath();
    g.moveTo(-19, 2);
    g.quadraticCurveTo(-17, -18, 0, -18);
    g.quadraticCurveTo(17, -18, 19, 2);
    g.closePath();
    g.fill();
    g.stroke();
    // Ribbon band
    g.fillStyle = '#f2a28a';
    g.fillRect(-18.5, -4, 37, 6);
    g.restore();

    g.restore(); // head
    g.restore(); // farmer
  }

  function drawWaterStream(L) {
    if (!state.needs.water || (!animating && pourPulse <= 0)) return;
    const startX = L.farmerX + 54 * L.farmerScale;
    const startY = L.farmerFootY - 40 * L.farmerScale;
    const endX = L.potCX - L.potTopW * 0.12;
    const endY = L.potTopY + 10;

    g.save();
    waterDrops.forEach((d) => {
      const p = (d.t + time * 1.45) % 1;
      const x = lerp(startX, endX + d.spread * L.potTopW, p);
      const y = lerp(startY, endY, p) - Math.sin(p * Math.PI) * 34;
      g.fillStyle = `rgba(82, 185, 240, ${0.9 - p * 0.35})`;
      g.beginPath();
      g.ellipse(x, y, 2.8, 4.4, 0.35, 0, Math.PI * 2);
      g.fill();
    });
    g.restore();
  }

  function drawPotBodyAndSoil(L) {
    // Pot shadow on ground
    g.fillStyle = 'rgba(30, 44, 28, 0.28)';
    g.beginPath();
    g.ellipse(L.potCX, L.potBotY + 3, L.potBotW * 0.72, 10, 0, 0, Math.PI * 2);
    g.fill();

    // Saucer
    g.fillStyle = '#a85134';
    roundRect(L.potCX - L.potBotW * 0.62, L.potBotY - 5, L.potBotW * 1.24, 11, 5);
    g.fill();

    // Terracotta tapered body
    const pg = g.createLinearGradient(L.potCX - L.potTopW * 0.5, 0, L.potCX + L.potTopW * 0.5, 0);
    pg.addColorStop(0, '#c26040');
    pg.addColorStop(0.32, '#e2815d');
    pg.addColorStop(0.75, '#c96545');
    pg.addColorStop(1, '#9c482d');
    g.fillStyle = pg;
    g.beginPath();
    g.moveTo(L.potCX - L.potTopW * 0.46, L.potTopY + 12);
    g.lineTo(L.potCX + L.potTopW * 0.46, L.potTopY + 12);
    g.lineTo(L.potCX + L.potBotW * 0.50, L.potBotY - 2);
    g.lineTo(L.potCX - L.potBotW * 0.50, L.potBotY - 2);
    g.closePath();
    g.fill();

    // Subtle pot rim back
    g.fillStyle = '#a94f31';
    g.beginPath();
    g.ellipse(L.potCX, L.potTopY + 6, L.potTopW * 0.51, 13, 0, 0, Math.PI * 2);
    g.fill();

    // Soil oval inside pot rim
    const isSand = !state.needs.soil;
    const isDry = !state.needs.water;
    const soilG = g.createRadialGradient(L.potCX - 10, L.potTopY + 2, 4, L.potCX, L.potTopY + 6, L.potTopW * 0.48);
    if (isSand) {
      soilG.addColorStop(0, '#dfe2da');
      soilG.addColorStop(1, '#adb3a8');
    } else if (isDry) {
      soilG.addColorStop(0, '#c8a074');
      soilG.addColorStop(1, '#8d6644');
    } else {
      soilG.addColorStop(0, '#6e4526');
      soilG.addColorStop(1, '#3d2412');
    }
    g.fillStyle = soilG;
    g.beginPath();
    g.ellipse(L.potCX, L.potTopY + 7, L.potTopW * 0.45, 11, 0, 0, Math.PI * 2);
    g.fill();

    // Texture specks
    g.save();
    g.beginPath();
    g.ellipse(L.potCX, L.potTopY + 7, L.potTopW * 0.44, 10.5, 0, 0, Math.PI * 2);
    g.clip();
    for (let i = 0; i < 20; i += 1) {
      const rx = ((i * 37) % 90 - 45) / 100 * L.potTopW;
      const ry = ((i * 23) % 16) - 8;
      g.fillStyle = isSand
        ? (i % 2 === 0 ? '#8c9288' : '#f4f6f1')
        : (isDry ? 'rgba(92,62,36,0.4)' : 'rgba(130,86,50,0.45)');
      g.beginPath();
      g.arc(L.potCX + rx, L.potTopY + 7 + ry, isSand ? 1.5 : 2.1, 0, Math.PI * 2);
      g.fill();
    }

    // Dry cracks when water is OFF
    if (isDry) {
      g.strokeStyle = isSand ? '#7b8076' : '#4a2f1a';
      g.lineWidth = 1.8;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(L.potCX - L.potTopW * 0.28, L.potTopY + 6);
      g.lineTo(L.potCX - L.potTopW * 0.12, L.potTopY + 9);
      g.lineTo(L.potCX - L.potTopW * 0.02, L.potTopY + 3);
      g.moveTo(L.potCX - L.potTopW * 0.12, L.potTopY + 9);
      g.lineTo(L.potCX - L.potTopW * 0.04, L.potTopY + 14);
      g.moveTo(L.potCX + L.potTopW * 0.08, L.potTopY + 7);
      g.lineTo(L.potCX + L.potTopW * 0.22, L.potTopY + 4);
      g.lineTo(L.potCX + L.potTopW * 0.30, L.potTopY + 10);
      g.moveTo(L.potCX + L.potTopW * 0.22, L.potTopY + 4);
      g.lineTo(L.potCX + L.potTopW * 0.18, L.potTopY + 13);
      g.stroke();
    }
    g.restore();

    // Floating dry dust specks when water is OFF
    if (isDry && !reducedMotion) {
      dustParticles.forEach((d) => {
        const p = (time * d.speed + d.phase) % 1;
        g.fillStyle = `rgba(186,144,96,${(1 - p) * 0.5})`;
        g.beginPath();
        g.arc(L.potCX + d.x * L.potTopW, L.potTopY + 4 - p * 28, 1.8, 0, Math.PI * 2);
        g.fill();
      });
    }
  }

  function drawPotFrontRim(L) {
    // Terracotta front rim band over stem base
    const rg = g.createLinearGradient(L.potCX - L.potTopW * 0.52, 0, L.potCX + L.potTopW * 0.52, 0);
    rg.addColorStop(0, '#c05e3e');
    rg.addColorStop(0.32, '#eb8c67');
    rg.addColorStop(0.75, '#ce6947');
    rg.addColorStop(1, '#99462b');
    g.fillStyle = rg;
    g.beginPath();
    g.ellipse(L.potCX, L.potTopY + 14, L.potTopW * 0.51, 9, 0, 0, Math.PI);
    g.lineTo(L.potCX - L.potTopW * 0.51, L.potTopY + 6);
    g.ellipse(L.potCX, L.potTopY + 6, L.potTopW * 0.51, 10, 0, Math.PI, 0, true);
    g.closePath();
    g.fill();
    // Subtle inner bevel shadow on pot rim front
    g.strokeStyle = 'rgba(110,48,28,0.28)';
    g.lineWidth = 1.4;
    g.beginPath();
    g.ellipse(L.potCX, L.potTopY + 14, L.potTopW * 0.50, 8.5, 0, 0.1, Math.PI - 0.1);
    g.stroke();
  }

  function drawSeed(x, y, s = 1) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.fillStyle = '#3b2e26';
    g.beginPath();
    g.ellipse(0, 0, 7.5, 5, -0.35, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#e8dfd1';
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(-4, -1.5);
    g.lineTo(4, -2);
    g.moveTo(-5, 1.5);
    g.lineTo(5, 1.2);
    g.stroke();
    g.restore();
  }

  function drawLeaf(x, y, len, ang, col, veinCol, droop = 0) {
    g.save();
    g.translate(x, y);
    g.rotate(ang + droop);
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(len * 0.45, -len * 0.46, len, -len * 0.06);
    g.quadraticCurveTo(len * 0.48, len * 0.42, 0, 0);
    g.fill();
    g.strokeStyle = veinCol;
    g.lineWidth = 1.3;
    g.beginPath();
    g.moveTo(1, 0);
    g.quadraticCurveTo(len * 0.5, -len * 0.03, len * 0.88, -len * 0.05);
    g.stroke();
    g.restore();
  }

  function drawSunflowerHead(x, y, rad, bloomT) {
    const r = rad * bloomT;
    if (r < 3) return;
    g.save();
    g.translate(x, y);

    // Back orange-gold petals
    const nBack = 14;
    for (let i = 0; i < nBack; i += 1) {
      const a = (i / nBack) * Math.PI * 2 + Math.PI / nBack;
      g.save();
      g.rotate(a);
      g.fillStyle = '#ea981b';
      g.beginPath();
      g.ellipse(r * 0.72, 0, r * 0.42, r * 0.16, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    // Front bright sunny yellow petals
    const nFront = 14;
    for (let i = 0; i < nFront; i += 1) {
      const a = (i / nFront) * Math.PI * 2;
      g.save();
      g.rotate(a);
      const pg = g.createLinearGradient(r * 0.25, 0, r * 1.15, 0);
      pg.addColorStop(0, '#f5ab1b');
      pg.addColorStop(0.5, '#ffd73b');
      pg.addColorStop(1, '#ffea75');
      g.fillStyle = pg;
      g.beginPath();
      g.ellipse(r * 0.74, 0, r * 0.46, r * 0.17, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    // Center brown disk
    const dg = g.createRadialGradient(-r * 0.1, -r * 0.1, 1, 0, 0, r * 0.46);
    dg.addColorStop(0, '#784821');
    dg.addColorStop(0.7, '#4f2c12');
    dg.addColorStop(1, '#361c09');
    g.fillStyle = dg;
    g.beginPath();
    g.arc(0, 0, r * 0.45, 0, Math.PI * 2);
    g.fill();

    // Seed spiral dots
    g.fillStyle = 'rgba(218,166,82,0.52)';
    const dots = 24;
    for (let i = 0; i < dots; i += 1) {
      const f = i / dots;
      const dr = Math.sqrt(f) * r * 0.37;
      const da = i * 2.39996;
      g.beginPath();
      g.arc(Math.cos(da) * dr, Math.sin(da) * dr, Math.max(1.1, r * 0.04), 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }

  function drawPlantSystem(L) {
    const baseX = L.potCX;
    const baseY = L.potTopY + 7;
    const maxH = Math.min(130, L.h * 0.285);
    const maxFlowerR = Math.min(39, L.h * 0.09);
    const sway = reducedMotion ? 0 : Math.sin(time * 1.9) * 3.2;

    const ok = allNeedsOn();
    let flowerAnchor = null;

    // Case: No space -> 7 crowded seeds / thin short cramped plants
    if (!state.needs.space) {
      const offsets = [-0.36, -0.24, -0.12, 0, 0.12, 0.24, 0.36];
      const stemColor = !state.needs.water ? '#a68c44'
        : (!state.needs.sun || !state.needs.soil ? '#c4c75c'
          : (!state.needs.air ? '#8eb07c' : '#6ca34c'));
      const leafColor = !state.needs.water ? '#b99c46'
        : (!state.needs.sun || !state.needs.soil ? '#ddd460'
          : (!state.needs.air ? '#a8bf84' : '#85bb5c'));
      const veinColor = !state.needs.water ? '#7a6328' : '#58823c';

      offsets.forEach((off, idx) => {
        const sx = baseX + off * L.potTopW * 0.92;
        const sy = baseY + (idx % 2 === 0 ? -1 : 1.5);
        if (progress < 0.06) {
          drawSeed(sx, sy - 2, 0.86);
          return;
        }
        const growP = clamp((progress - 0.04) / 0.96, 0, 1);
        const hFact = 0.28 + (idx % 3) * 0.09;
        const ch = maxH * hFact * growP * (!state.needs.soil ? 0.72 : 1);
        const lean = off * 55 * growP + (idx - 3) * 4 + sway * 0.5;
        const droopY = (!state.needs.water || !state.needs.air) ? ch * 0.42 * growP : 0;

        g.strokeStyle = stemColor;
        g.lineWidth = 3;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(sx, sy);
        g.quadraticCurveTo(sx + lean * 0.4, sy - ch * 0.55, sx + lean, sy - ch + droopY);
        g.stroke();

        const lx = sx + lean * 0.55;
        const ly = sy - ch * 0.58 + droopY * 0.35;
        drawLeaf(lx, ly, 12 * growP + 3, -0.5, leafColor, veinColor, (!state.needs.water || !state.needs.air) ? 0.7 : 0);
        drawLeaf(lx, ly, 11 * growP + 3, -2.55, leafColor, veinColor, (!state.needs.water || !state.needs.air) ? -0.6 : 0);
        drawLeaf(sx + lean, sy - ch + droopY, 9 * growP + 2, -1.2, leafColor, veinColor, (!state.needs.water || !state.needs.air) ? 0.9 : 0);
      });
      return null;
    }

    // Single seed
    if (progress < 0.06) {
      drawSeed(baseX, baseY - 2, 1.15);
      return null;
    }

    // Healthy growth (all 5 ON)
    if (ok) {
      const gP = clamp((progress - 0.05) / 0.72, 0, 1);
      const easeG = 1 - Math.pow(1 - gP, 2.2);
      const sh = maxH * easeG;
      const topX = baseX + sway * (0.4 + 0.6 * easeG);
      const topY = baseY - sh;

      // Sturdy green stem
      g.strokeStyle = '#3f8a36';
      g.lineWidth = 4 + easeG * 5.2;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(baseX, baseY);
      g.quadraticCurveTo(baseX + sway * 0.3, baseY - sh * 0.5, topX, topY);
      g.stroke();

      // Leaves unfurl symmetrically
      if (progress > 0.14) {
        const l1 = clamp((progress - 0.14) / 0.32, 0, 1);
        drawLeaf(baseX + sway * 0.15, baseY - sh * 0.36, 30 * l1, -2.65, '#4da340', '#2d6d24');
        drawLeaf(baseX + sway * 0.15, baseY - sh * 0.42, 30 * l1, -0.45, '#59b248', '#2d6d24');
      }
      if (progress > 0.32) {
        const l2 = clamp((progress - 0.32) / 0.34, 0, 1);
        drawLeaf(baseX + sway * 0.35, baseY - sh * 0.65, 25 * l2, -2.72, '#5db54c', '#307426');
        drawLeaf(baseX + sway * 0.35, baseY - sh * 0.69, 25 * l2, -0.38, '#53ab43', '#307426');
      }

      // Bud then flower bloom
      if (progress < 0.72) {
        const br = clamp((progress - 0.25) / 0.47, 0, 1) * 14 + 3;
        g.fillStyle = '#5bb34b';
        g.beginPath();
        g.ellipse(topX, topY - 4, br * 0.85, br, 0, 0, Math.PI * 2);
        g.fill();
      } else {
        const bloomT = clamp((progress - 0.72) / 0.26, 0, 1);
        const popT = 1 - Math.pow(1 - bloomT, 3);
        drawSunflowerHead(topX, topY, maxFlowerR, popT);
        flowerAnchor = { x: topX, y: topY, r: maxFlowerR * popT };
      }
      return flowerAnchor;
    }

    // Weak plant (single or combined missing needs)
    const noSun = !state.needs.sun;
    const noWater = !state.needs.water;
    const noSoil = !state.needs.soil;
    const noAir = !state.needs.air;
    const growP = clamp((progress - 0.05) / 0.90, 0, 1);

    let sh = maxH * 0.50 * growP;
    if (noSun) sh = maxH * 1.05 * growP; // tall etiolated
    else if (noSoil) sh = maxH * 0.36 * growP; // stunted short

    const stemW = noSun ? 3.2 : (noSoil ? 3.6 : 4.6);
    const stemCol = noWater ? '#9b833a'
      : (noSun ? '#becf63'
        : (noSoil ? '#c4c257' : '#85a66c'));
    const leafCol = noWater ? '#b8983c'
      : (noSun ? '#dde371'
        : (noSoil ? '#e6d861' : '#a6ba7b'));
    const veinCol = noWater ? '#755f23' : '#738246';

    const droopAmt = (noWater || noAir) ? growP : (noSun ? growP * 0.36 : growP * 0.22);
    const tipX = baseX + (noSun ? 26 : 38) * droopAmt + sway * 0.5;
    const tipY = baseY - sh + (noWater || noAir ? sh * 0.65 * growP : (noSun ? 20 * growP : 10 * growP));
    const midX = baseX + (noSun ? -16 : 6) * growP + sway * 0.3;
    const midY = baseY - sh * 0.72;

    g.strokeStyle = stemCol;
    g.lineWidth = stemW;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(baseX, baseY);
    g.quadraticCurveTo(midX, midY, tipX, tipY);
    g.stroke();

    // Weak leaves
    const leafLen = noSoil ? 12 : (noSun ? 15 : 22);
    const ly1 = lerp(baseY, midY, 0.55);
    const lx1 = lerp(baseX, midX, 0.55);
    drawLeaf(lx1, ly1, leafLen * growP + 3, -2.55, leafCol, veinCol, noWater || noAir ? -0.95 : -0.35);
    drawLeaf(lx1, ly1 - 4, leafLen * growP + 3, -0.55, leafCol, veinCol, noWater || noAir ? 0.95 : 0.35);

    if (growP > 0.35) {
      drawLeaf(tipX, tipY, (noSoil ? 9 : 14) * growP, 0.3, leafCol, veinCol, noWater || noAir ? 0.9 : 0.25);
    }

    // Drooping tiny pale bud (never blooms!)
    g.fillStyle = stemCol;
    g.beginPath();
    g.ellipse(tipX + (noWater || noAir ? 2 : 0), tipY + (noWater || noAir ? 4 : -2), 5.5, 7, 0.7, 0, Math.PI * 2);
    g.fill();

    return null;
  }

  function drawGlassBellJar(L) {
    if (state.needs.air) return;
    const jW = L.potTopW * 0.72;
    const jTop = L.potTopY - Math.min(130, L.h * 0.32);
    const jBot = L.potBotY + 3;

    g.save();
    // Subtle translucent cyan-white glass dome
    const jarG = g.createLinearGradient(L.potCX - jW, 0, L.potCX + jW, 0);
    jarG.addColorStop(0, 'rgba(210, 240, 248, 0.34)');
    jarG.addColorStop(0.28, 'rgba(255, 255, 255, 0.14)');
    jarG.addColorStop(0.76, 'rgba(190, 232, 244, 0.22)');
    jarG.addColorStop(1, 'rgba(165, 218, 234, 0.38)');
    g.fillStyle = jarG;

    g.beginPath();
    g.moveTo(L.potCX - jW, jBot);
    g.lineTo(L.potCX - jW, L.potTopY - 12);
    g.bezierCurveTo(L.potCX - jW, jTop, L.potCX + jW, jTop, L.potCX + jW, L.potTopY - 12);
    g.lineTo(L.potCX + jW, jBot);
    g.closePath();
    g.fill();

    // Outline
    g.strokeStyle = 'rgba(104, 158, 174, 0.85)';
    g.lineWidth = 2.6;
    g.stroke();

    // Glass knob on top
    g.fillStyle = 'rgba(215, 242, 250, 0.78)';
    g.beginPath();
    g.arc(L.potCX, jTop + 2, 10, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(104, 158, 174, 0.85)';
    g.lineWidth = 2;
    g.stroke();

    // Specular white reflection ribbons
    g.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    g.lineWidth = 4.5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(L.potCX - jW * 0.76, jBot - 22);
    g.lineTo(L.potCX - jW * 0.76, L.potTopY - 10);
    g.quadraticCurveTo(L.potCX - jW * 0.72, jTop + 36, L.potCX - jW * 0.32, jTop + 24);
    g.stroke();

    // Small fog condensation droplets inside
    g.fillStyle = 'rgba(255,255,255,0.52)';
    for (let i = 0; i < 8; i += 1) {
      const dx = (i - 3.5) * jW * 0.2;
      const dy = jTop + 34 + (i % 3) * 14;
      g.beginPath();
      g.arc(L.potCX + dx, dy, 2.2, 0, Math.PI * 2);
      g.fill();
    }

    // Thick rubber seal base ring
    g.fillStyle = '#5c7882';
    roundRect(L.potCX - jW - 4, jBot - 4, (jW + 4) * 2, 9, 4.5);
    g.fill();
    g.restore();
  }

  function drawButterfly(L, anchor) {
    if (!anchor || !allNeedsOn() || progress < 0.72) return;
    const fT = clamp((progress - 0.72) / 0.24, 0, 1);
    const landX = anchor.x + anchor.r * 0.72;
    const landY = anchor.y - anchor.r * 0.42;
    const startX = L.w + 20;
    const startY = L.h * 0.22;
    const bx = lerp(startX, landX, fT);
    const by = lerp(startY, landY, fT) - Math.sin(fT * Math.PI) * 32 + (fT >= 1 ? Math.sin(time * 1.9) * 1.5 : 0);
    const flapSpeed = fT >= 1 ? 3.5 : 13;
    const wingScale = 0.28 + Math.abs(Math.cos(time * flapSpeed)) * 0.72;

    g.save();
    g.translate(bx, by);
    g.rotate(-0.28);

    // Draw Monarch wings (left + right symmetric)
    [-1, 1].forEach((side) => {
      g.save();
      g.scale(side * wingScale, 1);
      // Black outer wing silhouette
      g.fillStyle = '#1f1d1d';
      g.beginPath();
      g.moveTo(0, -1);
      g.bezierCurveTo(12, -17, 25, -13, 21, 0);
      g.bezierCurveTo(22, 8, 13, 15, 0, 6);
      g.closePath();
      g.fill();
      // Bright orange upper & lower cells
      g.fillStyle = '#f58220';
      g.beginPath();
      g.moveTo(2, -1);
      g.bezierCurveTo(11, -13, 19, -9, 17, -1);
      g.closePath();
      g.fill();
      g.beginPath();
      g.moveTo(2, 1);
      g.bezierCurveTo(11, 2, 16, 6, 12, 10);
      g.bezierCurveTo(8, 11, 3, 7, 2, 4);
      g.closePath();
      g.fill();
      // Black veins
      g.strokeStyle = '#1f1d1d';
      g.lineWidth = 1.2;
      g.beginPath();
      g.moveTo(2, -1);
      g.lineTo(15, -5);
      g.moveTo(2, 2);
      g.lineTo(12, 7);
      g.stroke();
      // Tiny white spots along black border
      g.fillStyle = '#ffffff';
      [[19, -7], [20, -2], [18, 4], [15, 10]].forEach(([wx, wy]) => {
        g.beginPath();
        g.arc(wx, wy, 1.15, 0, Math.PI * 2);
        g.fill();
      });
      g.restore();
    });

    // Body & antennae
    g.fillStyle = '#1f1d1d';
    g.beginPath();
    g.ellipse(0, 1, 2.2, 8, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#1f1d1d';
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(-1, -6);
    g.quadraticCurveTo(-5, -13, -7, -14);
    g.moveTo(1, -6);
    g.quadraticCurveTo(5, -13, 7, -14);
    g.stroke();
    g.restore();
  }

  function drawSparkles(L, anchor) {
    if (!anchor || state.grown !== 'flower') return;
    if (reducedMotion && sparkleTimer <= 0) return;
    const isPoster = ctx.shot === 'poster';
    const strength = isPoster ? 0.8 : (reducedMotion ? 0 : Math.min(1, sparkleTimer));
    if (strength <= 0.02) return;

    g.save();
    sparkles.forEach((sp, i) => {
      if (isPoster && i % 2 === 1) return;
      const pulse = isPoster ? 1 : 0.4 + 0.6 * Math.abs(Math.sin(time * 5 + sp.phase));
      const sx = anchor.x + Math.cos(sp.ang) * anchor.r * sp.dist;
      const sy = anchor.y + Math.sin(sp.ang) * anchor.r * sp.dist;
      const sr = (isPoster ? 7 : 6 + pulse * 4) * strength;
      g.save();
      g.translate(sx, sy);
      g.fillStyle = `rgba(255, 228, 102, ${0.88 * strength * pulse})`;
      g.beginPath();
      for (let k = 0; k < 8; k += 1) {
        const rad = k % 2 === 0 ? sr : sr * 0.28;
        const a = (k / 8) * Math.PI * 2;
        if (k === 0) g.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else g.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      g.closePath();
      g.fill();
      g.restore();
    });
    g.restore();
  }

  function drawPotBadge(L) {
    if (state.grown !== 'weak') return;
    const miss = missingNeeds();
    if (!miss.length) return;
    const text = miss.length === 1 ? NEED_BADGE[miss[0]] : `少了 ${miss.length} 樣`;
    g.save();
    g.font = `700 15px ${FONT_STACK}`;
    const tw = g.measureText(text).width;
    const bw = Math.max(tw + 16, 76);
    const bh = 28;
    const bx = L.potCX - bw / 2;
    const by = L.potTopY + L.potH * 0.48 - bh / 2;
    g.fillStyle = 'rgba(255, 255, 255, 0.94)';
    g.strokeStyle = '#9c482d';
    g.lineWidth = 1.6;
    roundRect(bx, by, bw, bh, 14);
    g.fill();
    g.stroke();
    g.fillStyle = '#1f3436';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, L.potCX, by + bh / 2 + 0.5);
    g.restore();
  }

  function draw() {
    if (!lastW || !lastH || destroyed) return;
    const L = getLayout(lastW, lastH);
    g.save();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, L.w, L.h);

    drawSkyAndClouds(L);
    drawHillsAndCabin(L);
    drawDarkShadeCloud(L);
    drawPotBodyAndSoil(L);
    const flowerAnchor = drawPlantSystem(L);
    drawPotFrontRim(L);
    drawFarmerMax(L);
    drawWaterStream(L);
    drawGlassBellJar(L);
    drawButterfly(L, flowerAnchor);
    drawSparkles(L, flowerAnchor);
    drawPotBadge(L);

    g.restore();
  }

  function resize() {
    const rect = canvasWrap.getBoundingClientRect();
    const w = Math.max(240, Math.round(rect.width || lab.clientWidth || 320));
    const wide = w >= 560;
    const ratio = wide ? 1.6 : 1.1;
    const h = clamp(Math.round(w / ratio), 240, 480);
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

    if (wide !== isWide) {
      isWide = wide;
      lab.classList.toggle('is-wide', isWide);
    }
    if (w !== lastW || h !== lastH || nextDpr !== dpr) {
      lastW = w;
      lastH = h;
      dpr = nextDpr;
      canvas.style.height = `${h}px`;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    draw();
  }

  function tick(dt) {
    if (destroyed) return;
    time += dt;
    if (pourPulse > 0) pourPulse = Math.max(0, pourPulse - dt);
    if (sparkleTimer > 0) sparkleTimer = Math.max(0, sparkleTimer - dt);

    if (animating) {
      progress = clamp(progress + dt * 0.46, 0, 1);
      sunT = lerp(0.08, 0.90, progress);
      if (progress >= 1) {
        finishGrowth(false);
        return;
      }
    }
    draw();
  }

  // Pointer scrubbing across sky sun arc
  function pointerToLocal(ev) {
    const r = canvas.getBoundingClientRect();
    return { x: ev.clientX - r.left, y: ev.clientY - r.top };
  }

  function updateDrag(ev) {
    const L = getLayout(lastW, lastH);
    const pt = pointerToLocal(ev);
    const t = clamp((pt.x - L.sunArcL) / (L.sunArcR - L.sunArcL), 0, 1);
    sunT = lerp(0.08, 0.90, t);
    progress = t;
    animating = false;
    state.grown = 'seed';
    if (t >= 0.97) {
      dragging = false;
      finishGrowth(false);
      return;
    }
    syncUI();
    draw();
  }

  canvas.addEventListener('pointerdown', (ev) => {
    if (state.phase === 'guess' || !lastW) return;
    const L = getLayout(lastW, lastH);
    const pt = pointerToLocal(ev);
    if (pt.y > L.horizonY * 0.88) return;
    dragging = true;
    animating = false;
    try { canvas.setPointerCapture(ev.pointerId); } catch {}
    sfx.click();
    updateDrag(ev);
  }, { signal });

  canvas.addEventListener('pointermove', (ev) => {
    if (!dragging) return;
    updateDrag(ev);
  }, { signal });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    if (progress >= 0.82) {
      animating = true;
      syncUI();
    }
  };
  canvas.addEventListener('pointerup', endDrag, { signal });
  canvas.addEventListener('pointercancel', endDrag, { signal });

  // Button listeners
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.click();
      setStep(Number(btn.dataset.step));
    }, { signal });
  });

  muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    if (ctx.audio) {
      if (typeof ctx.audio.toggle === 'function' && Boolean(ctx.audio.muted) !== isMuted) {
        try { ctx.audio.toggle(); } catch {}
      } else if (typeof ctx.audio.setMuted === 'function') {
        try { ctx.audio.setMuted(isMuted); } catch {}
      } else {
        try { ctx.audio.muted = isMuted; } catch {}
      }
    }
    syncMuteUI();
    if (!isMuted) sfx.click();
  }, { signal });

  swBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.phase === 'guess') return;
      toggleNeed(btn.dataset.need);
    }, { signal });
  });

  runBtn.addEventListener('click', startRunAnimation, { signal });
  demoBtn.addEventListener('click', runDemo, { signal });
  retryBtn.addEventListener('click', retryStep, { signal });
  prevBtn.addEventListener('click', () => {
    if (state.step > 1) {
      sfx.click();
      setStep(state.step - 1);
    }
  }, { signal });
  nextBtn.addEventListener('click', () => {
    if (state.step < 3) {
      sfx.click();
      setStep(state.step + 1);
    }
  }, { signal });

  // Keyboard shortcuts: Space = demo, 1-5 = toggle needs, Enter = run
  const onKeyDown = (ev) => {
    if (ev.repeat || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const target = ev.target;
    if (target && /INPUT|TEXTAREA|SELECT/.test(target.tagName)) return;
    const insideLab = !target || target === document.body || lab.contains(target);
    if (!insideLab) return;

    const key = ev.key;
    if (['1', '2', '3', '4', '5'].includes(key)) {
      if (state.phase === 'guess') return;
      ev.preventDefault();
      toggleNeed(NEED_KEYS[Number(key) - 1]);
      return;
    }

    const onBtn = Boolean(target?.closest?.('button'));
    if (!onBtn && ev.code === 'Space') {
      if (state.phase === 'guess') return;
      ev.preventDefault();
      runDemo();
      return;
    }
    if (!onBtn && key === 'Enter') {
      if (state.phase === 'guess') return;
      ev.preventDefault();
      startRunAnimation();
    }
  };
  window.addEventListener('keydown', onKeyDown, { signal });

  if (mqReduce) {
    const onMq = (e) => { reducedMotion = Boolean(e.matches); draw(); };
    if (typeof mqReduce.addEventListener === 'function') mqReduce.addEventListener('change', onMq, { signal });
  }

  // Test hook API
  const hook = {
    setStep(n) {
      setStep(n, false);
    },
    setParam(key, value) {
      if (key === 'needs' && value && typeof value === 'object') {
        NEED_KEYS.forEach((k) => {
          if (k in value) state.needs[k] = Boolean(value[k]);
        });
        progress = 0;
        sunT = 0.08;
        animating = false;
        state.grown = 'seed';
        if (state.phase === 'result') state.phase = 'try';
        syncUI();
        draw();
      } else if (NEED_KEYS.includes(key)) {
        state.needs[key] = Boolean(value);
        progress = 0;
        sunT = 0.08;
        animating = false;
        state.grown = 'seed';
        if (state.phase === 'result') state.phase = 'try';
        syncUI();
        draw();
      } else if (key === 'guess') {
        state.guess = value;
        if (value !== null) state.phase = 'try';
        syncUI();
        draw();
      } else if (key === 'phase' && ['guess', 'try', 'result'].includes(value)) {
        state.phase = value;
        syncUI();
        draw();
      }
    },
    run() {
      finishGrowth(true);
    },
    state() {
      return {
        step: state.step,
        phase: state.phase,
        guess: state.guess,
        needs: { ...state.needs },
        grown: state.grown
      };
    }
  };
  (window.__labs ||= {})['A2_plant_needs'] = hook;

  // Observe container resize
  let ro = null;
  if (typeof ResizeObserver === 'function') {
    ro = new ResizeObserver(() => resize());
    ro.observe(lab);
  }
  window.addEventListener('resize', resize, { signal });

  // Animation loop strictly via ctx.onTick
  let lastTs = null;
  const unsubTick = ctx.onTick?.((a, b) => {
    let dt = 0.016;
    if (typeof b === 'number' && b > 0) {
      dt = b > 2 ? b / 1000 : b;
    } else if (typeof a === 'number' && a > 0) {
      if (a > 100) {
        if (lastTs !== null && a >= lastTs) dt = (a - lastTs) / 1000;
        lastTs = a;
      } else {
        dt = a > 2 ? a / 1000 : a;
      }
    }
    tick(clamp(dt, 0.001, 0.05));
  });

  // Initial state & poster mode support
  setStep(1, ctx.shot === 'poster');
  resize();

  return {
    reset() {
      setStep(1, false);
    },
    destroy() {
      destroyed = true;
      if (ro) {
        try { ro.disconnect(); } catch {}
        ro = null;
      }
      if (typeof unsubTick === 'function') {
        try { unsubTick(); } catch {}
      }
      if (localAudioCtx && typeof localAudioCtx.close === 'function') {
        try { localAudioCtx.close().catch(() => {}); } catch {}
        localAudioCtx = null;
      }
      if (window.__labs?.A2_plant_needs === hook) {
        delete window.__labs.A2_plant_needs;
      }
    }
  };
}
