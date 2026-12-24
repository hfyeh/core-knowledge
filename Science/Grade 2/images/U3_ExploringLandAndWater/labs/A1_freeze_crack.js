export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--line:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--bg);color:var(--ink);font-family:var(--font);border:1px solid var(--line);border-radius:var(--radius);display:flex;flex-direction:column;gap:10px;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;flex-wrap:wrap;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1 1 0;min-width:78px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap}.lab .lab-mute{flex:0 0 auto;width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{width:100%;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;line-height:0}.lab-canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none}.lab-deck{display:flex;flex-direction:row;align-items:stretch;gap:10px}.lab.is-narrow .lab-deck{flex-direction:column}.lab-card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;gap:8px}.lab-msg{flex:1.25 1 0;min-width:0;justify-content:center}.lab-ctrl{flex:1 1 240px;min-width:0;justify-content:space-between;gap:10px}.lab.is-narrow .lab-ctrl{flex:0 0 auto}.lab-prompt{margin:0;font-size:17px;font-weight:700;line-height:1.45;color:var(--ink)}.lab-sub{margin:0;font-size:15px;line-height:1.45;color:var(--muted)}.lab-quote{margin:2px 0 0;padding:8px 10px;font-size:15px;line-height:1.45;color:var(--primary);background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px}.lab-guess-tag{align-self:flex-start;margin-top:2px;padding:4px 10px;font-size:14px;color:var(--primary);background:var(--primary-soft);border:1px solid var(--line);border-radius:999px}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.lab .ck-ui-choice{flex:1 1 120px;min-height:48px;display:inline-flex;align-items:center;justify-content:center;text-align:center}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op{flex:1 1 108px;min-height:46px;display:inline-flex;align-items:center;justify-content:center;text-align:center}.lab-sec-wrap{display:flex;justify-content:flex-end}.lab .ck-ui-sec{min-height:44px;width:100%;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto;justify-content:space-between}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-height:46px;display:inline-flex;align-items:center;justify-content:center}.lab.is-narrow .ck-ui-tab{min-width:0;white-space:normal;line-height:1.25}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"1\">① 水進裂縫</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\">② 結冰撐開</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\">③ 矽膠保護</button></div><button type=\"button\" class=\"ck-ui-icon lab-mute\" aria-label=\"切換聲音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" aria-label=\"拉什莫爾山腳下的花崗岩裂縫實驗場景\"></canvas></div><div class=\"lab-deck\"><div class=\"lab-card lab-msg\" aria-live=\"polite\"><p class=\"lab-prompt\"></p><p class=\"lab-sub\"></p><div class=\"lab-choices\"></div><div class=\"lab-guess-tag\" hidden></div><p class=\"lab-quote\" hidden></p></div><div class=\"lab-card lab-ctrl\"><div class=\"lab-ops\"></div><div class=\"lab-sec-wrap\"><button type=\"button\" class=\"ck-ui-sec lab-retry\" hidden>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const stageEl = root.querySelector('.lab-stage');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('.lab-mute');
  const promptEl = root.querySelector('.lab-prompt');
  const subEl = root.querySelector('.lab-sub');
  const choicesEl = root.querySelector('.lab-choices');
  const guessTagEl = root.querySelector('.lab-guess-tag');
  const quoteEl = root.querySelector('.lab-quote');
  const opsEl = root.querySelector('.lab-ops');
  const retryBtn = root.querySelector('.lab-retry');
  const prevBtn = root.querySelector('.ck-ui-prev');
  const nextBtn = root.querySelector('.ck-ui-next');

  const signal = ctx && ctx.signal ? ctx.signal : undefined;
  const listenOpt = signal ? { signal } : undefined;
  const isPoster = Boolean(ctx && ctx.shot === 'poster');
  const motionMQ = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reduceMotion = Boolean(motionMQ && motionMQ.matches);

  // Step configuration (2nd-grade Traditional Chinese text)
  const STEPS = {
    1: {
      guessQ: '下雨了，雨水會跑到哪裡？',
      choices: [
        { id: 'crack', label: '🕳️ 流進裂縫裡', correct: true },
        { id: 'runoff', label: '🪨 都從岩石上流走', correct: false }
      ],
      resultRight: '猜對了！水流進裂縫裡了。',
      resultWrong: '看看！水流進裂縫裡了。',
      resultSub: '裂縫裡裝了水。',
      quote: '課本說：水會滲入岩石的裂縫中。'
    },
    2: {
      guessQ: '天氣變冷，裂縫裡的水結冰，裂縫會怎樣？',
      choices: [
        { id: 'wider', label: '↔️ 變寬', correct: true },
        { id: 'same', label: '➖ 不變', correct: false },
        { id: 'narrower', label: '↘️ 變窄', correct: false }
      ],
      resultRight: '猜對了！裂縫越來越寬，岩石裂開了！',
      resultWrong: '看看！裂縫越來越寬，岩石裂開了！',
      resultSub: '冰比水大一點，一次一次把岩石撐開。',
      quote: '課本說：岩石裂縫裡的冰會一點一點把花崗岩推擠開來。'
    },
    3: {
      guessQ: '用矽膠把裂縫填起來，再結冰，裂縫還會變寬嗎？',
      choices: [
        { id: 'no', label: '🛡️ 不會', correct: true },
        { id: 'yes', label: '↔️ 還是會', correct: false }
      ],
      resultRight: '猜對了！填了矽膠，裂縫沒有變寬。',
      resultWrong: '看看！填了矽膠，裂縫沒有變寬。',
      resultSub: '水進不去，就不會結冰撐開岩石。',
      quote: '課本說：矽膠能把水阻擋在裂縫之外。'
    }
  };

  // Seeded PRNG for deterministic granite speckles
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeSpeckles(seed, count) {
    const rand = mulberry32(seed);
    const list = [];
    for (let i = 0; i < count; i++) {
      const tone = rand();
      list.push({
        u: rand() * 2 - 1,
        v: rand() * 2 - 1,
        r: 0.9 + rand() * 1.9,
        c: tone < 0.42 ? '#2f3538' : tone < 0.72 ? '#f4f6f7' : '#656c72',
        a: 0.35 + rand() * 0.45
      });
    }
    return list;
  }

  const mainSpeckles = makeSpeckles(202601, 130);
  const chunkSpeckles = makeSpeckles(202602, 52);

  // Core simulation state
  const state = {
    step: 1,
    phase: 'guess',
    guess: null,
    water: false,
    ice: false,
    crackWidth: 0,
    broken: false,
    sealed: false,
    cycles: 0
  };

  // Visual / transient state
  let weather = 'warm'; // 'warm' | 'cold'
  let rainTimer = 0;
  let cloudHeld = false;
  let waterFill = 0;
  let iceBlend = 0;
  let coldBlend = 0;
  let rainBlend = 0;
  let crackVisual = 0;
  let sealProgress = 0;
  let step3Rained = false;
  let step3Cold = false;
  let noWaterHintTimer = 0;
  let compareCrack = 0;
  let compareWater = false;
  let compareIce = false;
  let shakeMag = 0;
  let flashAlpha = 0;
  let rangerSurprise = 0;
  let rangerBlink = 0;
  let animTime = 0;
  let rainSoundCd = 0;
  let caulkSoundCd = 0;
  let sealDragging = false;
  let lastSealPt = null;
  let gunTarget = null; // normalized override when dragging/demoing
  let gunPos = { x: 0, y: 0, ready: false };

  // Falling right-chunk physics
  const chunk = { x: 0, y: 0, vx: 0, vy: 0, rot: 0, vrot: 0, settled: false, bounces: 0 };

  // Particles
  const drops = [];
  const snow = [];
  const sparks = [];
  const pebbles = [];
  const puffs = [];

  // Demo sequencer (driven solely by ctx.onTick)
  let demo = null;

  // Layout cache
  let viewW = 640;
  let viewH = 400;
  let dpr = 1;
  let L = {};
  let destroyed = false;

  // Pre-seed snow flakes
  for (let i = 0; i < 42; i++) {
    snow.push({
      x: Math.random(),
      y: Math.random(),
      r: 1.5 + Math.random() * 2.5,
      s: 0.08 + Math.random() * 0.14,
      p: Math.random() * Math.PI * 2
    });
  }

  // ---- Audio (Web Audio synth with safe fallback) ----
  let muted = Boolean(ctx && ctx.audio && ctx.audio.muted);
  let localAudioCtx = null;

  function getAudioCtx() {
    if (muted || (ctx && ctx.audio && ctx.audio.muted)) return null;
    if (ctx && ctx.audio && (ctx.audio.ctx || ctx.audio.context)) {
      const ac = ctx.audio.ctx || ctx.audio.context;
      if (ac && ac.state === 'suspended' && ac.resume) ac.resume().catch(() => {});
      return ac;
    }
    try {
      if (!localAudioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        localAudioCtx = new AC();
      }
      if (localAudioCtx.state === 'suspended') {
        localAudioCtx.resume().catch(() => {});
      }
      return localAudioCtx;
    } catch {
      return null;
    }
  }

  function tone(freq, freqEnd, dur, type, gainVal, delay) {
    const ac = getAudioCtx();
    if (!ac) return;
    try {
      const t0 = ac.currentTime + (delay || 0);
      const osc = ac.createOscillator();
      const gn = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      if (freqEnd && freqEnd !== freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + dur);
      }
      gn.gain.setValueAtTime(0.0001, t0);
      gn.gain.linearRampToValueAtTime(gainVal, t0 + 0.012);
      gn.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gn);
      gn.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch {}
  }

  function noiseBurst(dur, filterFreq, gainVal, q, delay) {
    const ac = getAudioCtx();
    if (!ac) return;
    try {
      const t0 = ac.currentTime + (delay || 0);
      const len = Math.max(128, Math.floor(ac.sampleRate * dur));
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = ac.createBufferSource();
      src.buffer = buf;
      const flt = ac.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(filterFreq, t0);
      flt.Q.setValueAtTime(q || 1.2, t0);
      const gn = ac.createGain();
      gn.gain.setValueAtTime(gainVal, t0);
      gn.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(flt);
      flt.connect(gn);
      gn.connect(ac.destination);
      src.start(t0);
      src.stop(t0 + dur + 0.02);
    } catch {}
  }

  function sfxClick() {
    tone(520, 320, 0.055, 'triangle', 0.09);
  }
  function sfxPop() {
    tone(290, 620, 0.11, 'sine', 0.11);
  }
  function sfxDing() {
    tone(523.25, 523.25, 0.35, 'sine', 0.08, 0);
    tone(659.25, 659.25, 0.38, 'sine', 0.075, 0.07);
    tone(783.99, 783.99, 0.5, 'triangle', 0.06, 0.14);
  }
  function sfxDrop() {
    tone(680 + Math.random() * 220, 420, 0.05, 'sine', 0.025);
  }
  function sfxFreeze() {
    tone(880, 1320, 0.18, 'triangle', 0.065, 0);
    tone(1174, 1568, 0.22, 'sine', 0.05, 0.06);
    noiseBurst(0.11, 2200, 0.045, 2.5, 0);
  }
  function sfxMelt() {
    tone(560, 340, 0.16, 'sine', 0.055, 0);
    tone(480, 290, 0.14, 'sine', 0.045, 0.1);
  }
  function sfxCrack() {
    noiseBurst(0.22, 620, 0.16, 0.9, 0);
    tone(130, 46, 0.24, 'triangle', 0.18, 0);
    noiseBurst(0.12, 1350, 0.09, 1.4, 0.18);
    tone(190, 110, 0.08, 'triangle', 0.07, 0.32);
    tone(260, 160, 0.06, 'triangle', 0.05, 0.44);
  }
  function sfxCaulk() {
    noiseBurst(0.08, 950, 0.035, 2.2, 0);
  }

  function syncMuteUI() {
    muteBtn.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    muteBtn.setAttribute('aria-label', muted ? '開啟聲音' : '靜音');
  }

  function spawnSparkles(x, y, count) {
    if (reduceMotion) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 45 + Math.random() * 85;
      sparks.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        life: 0.75 + Math.random() * 0.45,
        age: 0,
        r: 4 + Math.random() * 4,
        c: i % 2 === 0 ? '#ffd85d' : '#ffffff'
      });
    }
  }

  function spawnBreakFX() {
    const bx = L.rockCx + L.rockRX * 0.28;
    const by = L.rockCy - L.rockRY * 0.35;
    chunk.x = 0;
    chunk.y = 0;
    chunk.vx = L.rockRX * 0.58;
    chunk.vy = -L.rockRY * 0.55;
    chunk.rot = 0.08;
    chunk.vrot = 1.9;
    chunk.settled = false;
    chunk.bounces = 0;
    pebbles.length = 0;
    puffs.length = 0;
    for (let i = 0; i < 9; i++) {
      pebbles.push({
        x: bx + (Math.random() - 0.4) * 26,
        y: by + Math.random() * 20,
        vx: 30 + Math.random() * 110,
        vy: -70 - Math.random() * 90,
        r: 3 + Math.random() * 4,
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 8,
        c: i % 3 === 0 ? '#777c82' : i % 3 === 1 ? '#b2b6ba' : '#8f949a'
      });
    }
    for (let i = 0; i < 6; i++) {
      puffs.push({
        x: bx + (Math.random() - 0.5) * 32,
        y: L.groundY - 6 - Math.random() * 16,
        vx: (Math.random() - 0.3) * 30,
        vy: -14 - Math.random() * 22,
        r: 8 + Math.random() * 10,
        age: 0,
        life: 0.7 + Math.random() * 0.4
      });
    }
    if (!reduceMotion) {
      shakeMag = 7;
      flashAlpha = 0.35;
    }
    rangerSurprise = 1.6;
    sfxCrack();
  }

  // ---- Layout Computation (1.6:1 wide, 1.1:1 narrow) ----
  function computeLayout() {
    const w = viewW;
    const h = viewH;
    const narrow = w < 560;
    const pad = narrow ? 8 : 12;
    const groundY = h * (narrow ? 0.88 : 0.86);

    const weatherW = narrow ? 104 : 118;
    const weatherH = narrow ? 48 : 54;
    const weatherX = w - pad - weatherW;
    const weatherY = pad;

    const rulerW = narrow ? 154 : 188;
    const rulerH = narrow ? 48 : 54;
    const rulerX = pad;
    const rulerY = pad;

    const rockRX = narrow ? w * 0.33 : Math.min(w * 0.25, h * 0.41);
    const rockRY = narrow ? h * 0.20 : h * 0.23;
    const rockCx = narrow ? w * 0.59 : w * 0.54;
    const rockCy = groundY - rockRY * 0.84;
    const rockTopY = rockCy - rockRY;

    const cloudW = narrow ? 124 : 150;
    const cloudH = narrow ? 44 : 52;
    const cloudX = Math.min(rockCx - rockRX * 0.04, weatherX - cloudW * 0.58);
    const cloudY = narrow ? rockTopY - 56 : Math.max(weatherY + 62, rockTopY - 82);

    const rangerScale = narrow ? 0.76 : Math.min(1.08, h / 370);
    const rangerX = narrow ? Math.max(40, rockCx - rockRX - 32) : Math.max(82, rockCx - rockRX - 68);
    const rangerFootY = groundY + (narrow ? 2 : 6);

    const cmpW = narrow ? 122 : 176;
    const cmpH = narrow ? 78 : 102;
    const cmpX = w - pad - cmpW;
    const cmpY = weatherY + weatherH + (narrow ? 6 : 10);

    const crackTopY = rockTopY + rockRY * 0.05;
    const crackCx = rockCx + rockRX * 0.02;

    L = {
      w, h, narrow, pad, groundY,
      weatherX, weatherY, weatherW, weatherH,
      rulerX, rulerY, rulerW, rulerH,
      rockCx, rockCy, rockRX, rockRY, rockTopY,
      cloudX, cloudY, cloudW, cloudH,
      rangerX, rangerFootY, rangerScale,
      cmpX, cmpY, cmpW, cmpH,
      crackCx, crackTopY
    };
  }

  function crackMetrics(cw) {
    const halfW = L.rockRX * (0.095 + cw * 0.052);
    const depth = L.rockRY * (0.34 + cw * 0.145);
    return { halfW, depth };
  }

  // ---- State Initialization & Actions ----
  function clearTransientFX() {
    drops.length = 0;
    sparks.length = 0;
    pebbles.length = 0;
    puffs.length = 0;
    demo = null;
    rainTimer = 0;
    cloudHeld = false;
    sealDragging = false;
    lastSealPt = null;
    gunTarget = null;
    shakeMag = 0;
    flashAlpha = 0;
    noWaterHintTimer = 0;
    rangerSurprise = 0;
    chunk.x = 0;
    chunk.y = 0;
    chunk.vx = 0;
    chunk.vy = 0;
    chunk.rot = 0;
    chunk.vrot = 0;
    chunk.settled = false;
    chunk.bounces = 0;
  }

  function initStep(n, preservePhase) {
    const stepNum = Math.max(1, Math.min(3, Math.round(Number(n) || 1)));
    clearTransientFX();
    state.step = stepNum;
    if (!preservePhase) {
      state.phase = 'guess';
      state.guess = null;
    }
    state.cycles = 0;
    state.broken = false;
    state.ice = false;
    state.crackWidth = 0;
    crackVisual = 0;
    iceBlend = 0;
    noWaterHintTimer = 0;
    step3Rained = false;
    step3Cold = false;
    compareCrack = 0;
    compareWater = false;
    compareIce = false;

    if (stepNum === 1) {
      state.water = false;
      state.sealed = false;
      weather = 'warm';
      waterFill = 0;
      sealProgress = 0;
    } else if (stepNum === 2) {
      state.water = true;
      state.sealed = false;
      weather = 'warm';
      waterFill = 0.88;
      sealProgress = 0;
    } else {
      state.water = false;
      state.sealed = false;
      weather = 'warm';
      waterFill = 0;
      sealProgress = 0;
    }
    updateUI();
    draw();
  }

  function triggerRain(duration) {
    rainTimer = Math.max(rainTimer, duration || 1.6);
    if (state.step === 3 && state.sealed) {
      step3Rained = true;
      compareWater = true;
      sfxDrop();
      updateUI();
      return;
    }
    if (!state.sealed) {
      if (state.step === 1 && state.phase === 'act') {
        sfxDrop();
      } else {
        state.water = true;
        waterFill = Math.max(waterFill, 0.85);
        sfxDrop();
      }
      if (state.step === 3) compareWater = true;
    }
    updateUI();
  }

  function triggerCold() {
    weather = 'cold';
    if (state.sealed) {
      state.ice = false;
      if (state.step === 3) {
        step3Cold = true;
        if (compareWater && compareCrack < 5) {
          compareIce = true;
          compareCrack = Math.min(5, compareCrack + 1);
        } else if (!compareWater) {
          compareWater = true;
          compareIce = true;
          compareCrack = Math.min(5, compareCrack + 1);
        }
        sfxFreeze();
        if (step3Rained && step3Cold && state.phase === 'act') {
          state.phase = 'result';
          sfxDing();
          spawnSparkles(L.crackCx, L.crackTopY + 10, 12);
        }
      }
      updateUI();
      return;
    }
    if (state.broken) {
      sfxFreeze();
      updateUI();
      return;
    }
    // Acceptance rule 1: only when water is inside the crack does Cold increment crackWidth
    if (state.water && !state.ice) {
      state.ice = true;
      state.crackWidth = Math.min(5, state.crackWidth + 1);
      state.cycles += 1;
      waterFill = Math.max(waterFill, 0.9);
      if (state.crackWidth >= 5) {
        state.broken = true;
        spawnBreakFX();
        if (state.step === 2 && state.phase !== 'result') {
          state.phase = 'result';
          sfxDing();
          spawnSparkles(L.crackCx, L.crackTopY + 18, 16);
        }
      } else {
        if (!reduceMotion) shakeMag = 2.6;
        sfxFreeze();
      }
    } else if (!state.water) {
      noWaterHintTimer = 2.4;
      sfxClick();
    }
    updateUI();
  }

  function triggerWarm() {
    weather = 'warm';
    if (state.sealed) {
      state.ice = false;
      compareIce = false;
      sfxMelt();
      updateUI();
      return;
    }
    if (state.ice) {
      state.ice = false;
      state.water = true;
      // Warm melts ice and invites a bit more rainwater in without narrowing crack
      if (!state.broken) {
        rainTimer = Math.max(rainTimer, 0.85);
        waterFill = 0.92;
      }
      sfxMelt();
    } else {
      sfxClick();
    }
    updateUI();
  }

  function completeSealing() {
    if (state.sealed) return;
    sealProgress = 1;
    state.sealed = true;
    state.water = false;
    state.ice = false;
    waterFill = 0;
    iceBlend = 0;
    sealDragging = false;
    gunTarget = null;
    sfxPop();
    spawnSparkles(L.crackCx, L.crackTopY + 8, 10);
    updateUI();
  }

  function startDemo(instant) {
    if (state.phase === 'guess' && !instant) return;
    demo = null;
    if (instant) {
      if (state.step === 1) {
        state.water = true;
        waterFill = 1;
        rainTimer = 0.9;
        state.phase = 'result';
        sfxDing();
        spawnSparkles(L.crackCx, L.crackTopY + 14, 12);
      } else if (state.step === 2) {
        if (!state.sealed) {
          state.water = true;
          waterFill = 0.95;
          while (state.crackWidth < 5) {
            state.ice = true;
            state.crackWidth += 1;
            state.cycles += 1;
            if (state.crackWidth < 5) state.ice = false;
          }
          crackVisual = 4.6;
          iceBlend = 1;
          weather = 'cold';
          coldBlend = 1;
          state.broken = true;
          spawnBreakFX();
          state.phase = 'result';
          sfxDing();
          spawnSparkles(L.crackCx, L.crackTopY + 14, 14);
        }
      } else if (state.step === 3) {
        sealProgress = 1;
        state.sealed = true;
        state.water = false;
        state.ice = false;
        step3Rained = true;
        step3Cold = true;
        weather = 'cold';
        coldBlend = 1;
        rainTimer = 1.0;
        compareWater = true;
        compareIce = true;
        compareCrack = 3;
        state.phase = 'result';
        sfxDing();
        spawnSparkles(L.crackCx, L.crackTopY + 8, 12);
      }
      updateUI();
      draw();
      return;
    }

    if (state.step === 1) {
      state.water = false;
      waterFill = 0.15;
      state.phase = 'act';
      rainTimer = 2.0;
      demo = { step: 1, t: 0 };
    } else if (state.step === 2) {
      if (state.broken) {
        state.broken = false;
        state.crackWidth = 0;
        state.cycles = 0;
        crackVisual = 0;
        chunk.x = 0; chunk.y = 0; chunk.vx = 0; chunk.vy = 0; chunk.rot = 0; chunk.vrot = 0;
      }
      state.water = true;
      waterFill = 0.9;
      state.ice = false;
      weather = 'warm';
      state.phase = 'act';
      demo = { step: 2, t: 0, phaseIdx: 0 };
    } else if (state.step === 3) {
      state.phase = 'act';
      if (!state.sealed) {
        sealProgress = 0;
        demo = { step: 3, t: 0, stage: 'seal' };
      } else {
        demo = { step: 3, t: 0, stage: 'rain' };
        triggerRain(1.2);
      }
    }
    updateUI();
  }

  // ---- UI Rendering (Shared Button Classes Only) ----
  function makeBtn(cls, text, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.textContent = text;
    b.addEventListener('click', onClick, listenOpt);
    return b;
  }

  function updateUI() {
    const cfg = STEPS[state.step];
    tabBtns.forEach((btn) => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === state.step);
      btn.setAttribute('aria-selected', s === state.step ? 'true' : 'false');
    });

    prevBtn.disabled = state.step <= 1;
    nextBtn.disabled = state.step >= 3;

    choicesEl.innerHTML = '';
    opsEl.innerHTML = '';

    if (state.phase === 'guess') {
      promptEl.textContent = cfg.guessQ;
      subEl.textContent = '先猜一猜，點下面的答案！';
      subEl.hidden = false;
      guessTagEl.hidden = true;
      quoteEl.hidden = true;
      retryBtn.hidden = true;

      cfg.choices.forEach((ch) => {
        const btn = makeBtn('ck-ui-choice', ch.label, () => {
          sfxClick();
          state.guess = ch.id;
          state.phase = 'act';
          updateUI();
          draw();
        });
        if (state.guess === ch.id) btn.classList.add('is-selected');
        choicesEl.appendChild(btn);
      });
      return;
    }

    const picked = cfg.choices.find((c) => c.id === state.guess);
    if (picked) {
      guessTagEl.textContent = '你猜：' + picked.label;
      guessTagEl.hidden = false;
    } else {
      guessTagEl.hidden = true;
    }

    retryBtn.hidden = false;

    if (state.phase === 'act') {
      quoteEl.hidden = true;
      if (state.step === 1) {
        promptEl.textContent = '按住雲朵，或是按「下雨 🌧️」。';
        subEl.textContent = '看看雨水流到哪裡！';
      } else if (state.step === 2) {
        promptEl.textContent = '先按「天氣變冷 ❄️」，再按「天氣變暖 ☀️」。';
        if (noWaterHintTimer > 0 && !state.water) {
          subEl.textContent = '裂縫裡沒有水，不會結冰喔！';
        } else if (state.ice) {
          subEl.textContent = '冰變大了！再按「天氣變暖 ☀️」。';
        } else {
          subEl.textContent = '多試幾次，看裂縫怎麼變！';
        }
      } else {
        if (!state.sealed) {
          promptEl.textContent = '拖著矽膠槍，沿著裂縫刷過去。';
          subEl.textContent = '把裂縫填起來試試看！';
        } else if (!step3Rained) {
          promptEl.textContent = '填好了！按「下雨 🌧️」試試看。';
          subEl.textContent = '再按「天氣變冷 ❄️」觀察！';
        } else {
          promptEl.textContent = '水滑走了！再按「天氣變冷 ❄️」。';
          subEl.textContent = '看看右邊「沒填」的小岩石！';
        }
      }
      subEl.hidden = false;
    } else {
      const right = picked && picked.correct;
      promptEl.textContent = right ? cfg.resultRight : cfg.resultWrong;
      subEl.textContent = cfg.resultSub;
      subEl.hidden = false;
      quoteEl.textContent = cfg.quote;
      quoteEl.hidden = false;
    }

    // Step-specific op buttons
    if (state.step === 1) {
      const rainBtn = makeBtn('ck-ui-op', '下雨 🌧️', () => triggerRain(1.8));
      if (rainTimer > 0 || cloudHeld) rainBtn.classList.add('is-on');
      opsEl.appendChild(rainBtn);
    } else if (state.step === 2) {
      const coldBtn = makeBtn('ck-ui-op', '天氣變冷 ❄️', () => triggerCold());
      const warmBtn = makeBtn('ck-ui-op', '天氣變暖 ☀️', () => triggerWarm());
      if (weather === 'cold') coldBtn.classList.add('is-on');
      else warmBtn.classList.add('is-on');
      opsEl.appendChild(coldBtn);
      opsEl.appendChild(warmBtn);
    } else {
      const rainBtn = makeBtn('ck-ui-op', '下雨 🌧️', () => triggerRain(1.6));
      const coldBtn = makeBtn('ck-ui-op', '天氣變冷 ❄️', () => triggerCold());
      const warmBtn = makeBtn('ck-ui-op', '天氣變暖 ☀️', () => triggerWarm());
      if (rainTimer > 0) rainBtn.classList.add('is-on');
      if (weather === 'cold') coldBtn.classList.add('is-on');
      else warmBtn.classList.add('is-on');
      opsEl.appendChild(rainBtn);
      opsEl.appendChild(coldBtn);
      opsEl.appendChild(warmBtn);
    }
    const demoBtn = makeBtn('ck-ui-op', '示範', () => startDemo(false));
    if (demo) demoBtn.classList.add('is-on');
    opsEl.appendChild(demoBtn);
  }

  // ---- Drawing Helpers (Storybook Picture-Book Style) ----
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpHex(hexA, hexB, t) {
    const k = Math.max(0, Math.min(1, t));
    const a = parseInt(hexA.slice(1), 16);
    const b = parseInt(hexB.slice(1), 16);
    const r = Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, k));
    const gr = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, k));
    const bl = Math.round(lerp(a & 255, b & 255, k));
    return `rgb(${r},${gr},${bl})`;
  }

  function roundRect(ctx2, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx2.beginPath();
    ctx2.moveTo(x + rad, y);
    ctx2.arcTo(x + w, y, x + w, y + h, rad);
    ctx2.arcTo(x + w, y + h, x, y + h, rad);
    ctx2.arcTo(x, y + h, x, y, rad);
    ctx2.arcTo(x, y, x + w, y, rad);
    ctx2.closePath();
  }

  function drawSky() {
    const grad = g.createLinearGradient(0, 0, 0, L.groundY);
    let topC = lerpHex('#69b8e6', '#5685b2', coldBlend);
    let midC = lerpHex('#bfe5f8', '#aecce2', coldBlend);
    let botC = lerpHex('#f3f1e4', '#e3edf5', coldBlend);
    if (rainBlend > 0.01) {
      topC = lerpHex(topC, '#6d8aa3', rainBlend * 0.45);
      midC = lerpHex(midC, '#9eb6ca', rainBlend * 0.35);
    }
    grad.addColorStop(0, topC);
    grad.addColorStop(0.58, midC);
    grad.addColorStop(1, botC);
    g.fillStyle = grad;
    g.fillRect(0, 0, L.w, L.h);

    // Subtle distant drifting clouds
    const drift = (animTime * 6) % (L.w + 180);
    g.save();
    g.fillStyle = coldBlend > 0.5 ? 'rgba(232,243,252,0.68)' : 'rgba(255,255,255,0.72)';
    const c1x = ((L.w * 0.22 + drift) % (L.w + 160)) - 80;
    const c2x = ((L.w * 0.72 + drift * 0.7) % (L.w + 180)) - 90;
    drawFluffyShape(c1x, L.h * 0.21, L.narrow ? 30 : 42, 0.55);
    drawFluffyShape(c2x, L.h * 0.14, L.narrow ? 24 : 34, 0.52);
    g.restore();
  }

  function drawFluffyShape(cx, cy, r, sy) {
    g.beginPath();
    g.ellipse(cx, cy, r * 1.15, r * sy, 0, 0, Math.PI * 2);
    g.ellipse(cx - r * 0.65, cy + r * 0.1, r * 0.72, r * sy * 0.82, 0, 0, Math.PI * 2);
    g.ellipse(cx + r * 0.68, cy + r * 0.12, r * 0.7, r * sy * 0.8, 0, 0, Math.PI * 2);
    g.fill();
  }

  function drawMountRushmore() {
    const w = L.w;
    const h = L.h;
    const baseY = L.groundY - h * 0.12;

    // Far hazy blue-grey ridge
    g.fillStyle = lerpHex('#9db2be', '#8fa5b8', coldBlend);
    g.beginPath();
    g.moveTo(0, baseY);
    g.quadraticCurveTo(w * 0.14, h * 0.38, w * 0.31, h * 0.44);
    g.lineTo(w * 0.65, h * 0.40);
    g.quadraticCurveTo(w * 0.86, h * 0.30, w, h * 0.46);
    g.lineTo(w, baseY + 40);
    g.lineTo(0, baseY + 40);
    g.closePath();
    g.fill();

    // Main Mount Rushmore granite cliff mass (shifted gently left-center)
    const mx = w * (L.narrow ? 0.37 : 0.41);
    const my = h * (L.narrow ? 0.24 : 0.17);
    const mw = Math.min(w * (L.narrow ? 0.48 : 0.38), 260);
    const mh = h * 0.34;

    const cliffGrad = g.createLinearGradient(mx - mw * 0.4, my, mx + mw * 0.5, my + mh);
    cliffGrad.addColorStop(0, lerpHex('#c9cccb', '#b8c3cc', coldBlend));
    cliffGrad.addColorStop(0.55, lerpHex('#a5aaae', '#94a2ae', coldBlend));
    cliffGrad.addColorStop(1, lerpHex('#7c858c', '#6e7c89', coldBlend));

    g.fillStyle = cliffGrad;
    g.beginPath();
    g.moveTo(mx - mw * 0.58, baseY + 18);
    g.lineTo(mx - mw * 0.44, my + mh * 0.38);
    g.quadraticCurveTo(mx - mw * 0.34, my + mh * 0.06, mx - mw * 0.12, my + mh * 0.02);
    g.lineTo(mx + mw * 0.18, my + mh * 0.06);
    g.quadraticCurveTo(mx + mw * 0.4, my + mh * 0.12, mx + mw * 0.49, my + mh * 0.42);
    g.lineTo(mx + mw * 0.64, baseY + 18);
    g.closePath();
    g.fill();

    // Soft rock ridges
    g.fillStyle = 'rgba(255,255,255,0.16)';
    g.beginPath();
    g.moveTo(mx - mw * 0.42, my + mh * 0.38);
    g.quadraticCurveTo(mx - mw * 0.16, my + mh * 0.12, mx - mw * 0.02, my + mh * 0.10);
    g.lineTo(mx - mw * 0.12, my + mh * 0.56);
    g.closePath();
    g.fill();

    // Subtle carved big-face silhouettes ONLY (no portrait details)
    const heads = [
      { ox: -0.25, oy: 0.25, rx: 0.072, ry: 0.105 },
      { ox: -0.09, oy: 0.28, rx: 0.068, ry: 0.102 },
      { ox: 0.06, oy: 0.33, rx: 0.066, ry: 0.095 },
      { ox: 0.22, oy: 0.31, rx: 0.066, ry: 0.098 }
    ];
    heads.forEach((hd) => {
      const hx = mx + mw * hd.ox;
      const hy = my + mh * hd.oy;
      const hr = mw * hd.rx;
      const hv = mh * hd.ry;
      // Soft recessed stone shadow
      g.fillStyle = 'rgba(66,77,86,0.22)';
      g.beginPath();
      g.ellipse(hx + 2, hy + 2, hr * 1.05, hv * 1.05, 0, 0, Math.PI * 2);
      g.fill();
      // Blurred forehead/nose/chin block
      g.fillStyle = 'rgba(215,219,219,0.48)';
      g.beginPath();
      g.ellipse(hx - 1, hy - hv * 0.08, hr * 0.85, hv * 0.88, -0.08, 0, Math.PI * 2);
      g.fill();
      // Gentle brow & nose ridge shadow only
      g.fillStyle = 'rgba(72,82,90,0.28)';
      g.beginPath();
      g.ellipse(hx - hr * 0.18, hy - hv * 0.16, hr * 0.42, hv * 0.13, 0, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.moveTo(hx - hr * 0.05, hy - hv * 0.12);
      g.lineTo(hx + hr * 0.16, hy + hv * 0.24);
      g.lineTo(hx - hr * 0.08, hy + hv * 0.26);
      g.closePath();
      g.fill();
    });

    // Distant pine treeline under cliff
    g.fillStyle = lerpHex('#4f7c5c', '#57736e', coldBlend * 0.65);
    g.beginPath();
    g.moveTo(0, baseY + 14);
    const step = 18;
    for (let x = 0; x <= w + step; x += step) {
      const peak = Math.sin(x * 0.09) * 5 + Math.cos(x * 0.23) * 4;
      g.lineTo(x, baseY - 6 + peak);
    }
    g.lineTo(w, h);
    g.lineTo(0, h);
    g.closePath();
    g.fill();
  }

  function drawPine(x, baseY, sc, phase) {
    const sway = Math.sin(animTime * 1.1 + phase) * 2.2 * sc;
    g.save();
    g.translate(x, baseY);
    // Trunk
    g.fillStyle = '#6d503a';
    g.fillRect(-5 * sc, -20 * sc, 10 * sc, 24 * sc);
    // 3 foliage tiers
    const tiers = [
      { y: -16, w: 30, h: 36, c: lerpHex('#3d6e4a', '#486a65', coldBlend * 0.55) },
      { y: -38, w: 25, h: 33, c: lerpHex('#4d8358', '#557d76', coldBlend * 0.55) },
      { y: -58, w: 19, h: 28, c: lerpHex('#5f9866', '#69928b', coldBlend * 0.5) }
    ];
    tiers.forEach((tr, i) => {
      const dx = sway * (i + 1) * 0.35;
      g.fillStyle = tr.c;
      g.beginPath();
      g.moveTo(dx, (tr.y - tr.h) * sc);
      g.quadraticCurveTo(tr.w * 0.65 * sc + dx * 0.4, (tr.y - tr.h * 0.3) * sc, tr.w * sc, tr.y * sc);
      g.quadraticCurveTo(0, (tr.y + 5) * sc, -tr.w * sc, tr.y * sc);
      g.quadraticCurveTo(-tr.w * 0.65 * sc + dx * 0.4, (tr.y - tr.h * 0.3) * sc, dx, (tr.y - tr.h) * sc);
      g.closePath();
      g.fill();
      if (coldBlend > 0.25) {
        g.fillStyle = `rgba(240,249,255,${(coldBlend * 0.72).toFixed(2)})`;
        g.beginPath();
        g.moveTo(dx, (tr.y - tr.h) * sc);
        g.lineTo(tr.w * 0.38 * sc + dx * 0.4, (tr.y - tr.h * 0.58) * sc);
        g.quadraticCurveTo(dx * 0.2, (tr.y - tr.h * 0.48) * sc, -tr.w * 0.38 * sc + dx * 0.4, (tr.y - tr.h * 0.58) * sc);
        g.closePath();
        g.fill();
      }
    });
    g.restore();
  }

  function drawHillsAndGround() {
    const w = L.w;
    const h = L.h;
    const gy = L.groundY;

    // Soft rolling mid meadow
    const hillGrad = g.createLinearGradient(0, gy - 54, 0, gy + 16);
    hillGrad.addColorStop(0, lerpHex('#84b476', '#8ea89c', coldBlend * 0.7));
    hillGrad.addColorStop(1, lerpHex('#66955b', '#769188', coldBlend * 0.7));
    g.fillStyle = hillGrad;
    g.beginPath();
    g.moveTo(0, gy - 26);
    g.quadraticCurveTo(w * 0.28, gy - 58, w * 0.56, gy - 26);
    g.quadraticCurveTo(w * 0.82, gy - 48, w, gy - 20);
    g.lineTo(w, h);
    g.lineTo(0, h);
    g.closePath();
    g.fill();

    // Pines flanking the scene
    if (!L.narrow) {
      drawPine(w * 0.08, gy - 12, 1.05, 0.2);
      drawPine(w * 0.16, gy - 20, 0.82, 1.3);
      drawPine(w * 0.84, gy - 18, 0.92, 2.4);
      drawPine(w * 0.93, gy - 10, 1.15, 3.1);
    } else {
      drawPine(w * 0.09, gy - 10, 0.76, 0.2);
      drawPine(w * 0.91, gy - 14, 0.78, 2.1);
    }

    // Foreground warm trail
    const pathGrad = g.createLinearGradient(0, gy - 8, 0, h);
    pathGrad.addColorStop(0, lerpHex('#d8c4a0', '#cfd8dc', coldBlend * 0.65));
    pathGrad.addColorStop(1, lerpHex('#bca47c', '#b4c0c8', coldBlend * 0.65));
    g.fillStyle = pathGrad;
    g.fillRect(0, gy - 4, w, h - gy + 8);

    // Subtle grass tufts swaying along trail edge
    g.strokeStyle = lerpHex('#4f7e49', '#678277', coldBlend * 0.6);
    g.lineWidth = 2;
    g.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
      const gx = (i + 0.5) * (w / 12);
      const sw = Math.sin(animTime * 1.8 + i) * 2.5;
      g.beginPath();
      g.moveTo(gx, gy - 2);
      g.quadraticCurveTo(gx + sw * 0.5, gy - 9, gx + sw, gy - 13);
      g.stroke();
    }
  }

  function traceMainRockBody(cw) {
    const cx = L.rockCx;
    const cy = L.rockCy;
    const rx = L.rockRX;
    const ry = L.rockRY;
    const m = crackMetrics(cw);
    const crackX = L.crackCx;
    const tipY = L.crackTopY + m.depth;
    const shiftL = cw * (L.narrow ? 0.8 : 1.3);

    g.beginPath();
    // Bottom-left through left shoulder up to crack left rim
    g.moveTo(cx - rx * 0.96, cy + ry * 0.78);
    g.quadraticCurveTo(cx - rx * 1.04, cy + ry * 0.14, cx - rx * 0.86, cy - ry * 0.42);
    g.quadraticCurveTo(cx - rx * 0.64, cy - ry * 0.96, crackX - m.halfW - shiftL, L.crackTopY + ry * 0.04);
    // V-crack inner left wall down to tip
    g.lineTo(crackX, tipY);
    if (state.broken) {
      // Exposed jagged break face down to bottom-right
      g.lineTo(cx + rx * 0.16, cy + ry * 0.25);
      g.lineTo(cx + rx * 0.09, cy + ry * 0.48);
      g.lineTo(cx + rx * 0.25, cy + ry * 0.78);
    } else {
      // When unbroken, continue through crack right wall across right body
      const shiftR = cw * (L.narrow ? 1.1 : 1.7);
      g.lineTo(crackX + m.halfW + shiftR, L.crackTopY + ry * 0.06);
      g.quadraticCurveTo(cx + rx * 0.72, cy - ry * 0.92, cx + rx * 0.92, cy - ry * 0.32);
      g.quadraticCurveTo(cx + rx * 1.05, cy + ry * 0.25, cx + rx * 0.92, cy + ry * 0.78);
    }
    g.quadraticCurveTo(cx, cy + ry * 0.92, cx - rx * 0.96, cy + ry * 0.78);
    g.closePath();
  }

  function traceRightChunk(cw) {
    const cx = L.rockCx;
    const cy = L.rockCy;
    const rx = L.rockRX;
    const ry = L.rockRY;
    const m = crackMetrics(cw);
    const crackX = L.crackCx;
    const tipY = L.crackTopY + m.depth;

    g.beginPath();
    g.moveTo(crackX + m.halfW, L.crackTopY + ry * 0.06);
    g.quadraticCurveTo(cx + rx * 0.72, cy - ry * 0.92, cx + rx * 0.92, cy - ry * 0.32);
    g.quadraticCurveTo(cx + rx * 1.05, cy + ry * 0.25, cx + rx * 0.92, cy + ry * 0.78);
    g.lineTo(cx + rx * 0.25, cy + ry * 0.78);
    g.lineTo(cx + rx * 0.09, cy + ry * 0.48);
    g.lineTo(cx + rx * 0.16, cy + ry * 0.25);
    g.lineTo(crackX, tipY);
    g.closePath();
  }

  function drawGraniteRock() {
    const cx = L.rockCx;
    const cy = L.rockCy;
    const rx = L.rockRX;
    const ry = L.rockRY;
    const cw = state.broken ? 5 : crackVisual;
    const m = crackMetrics(cw);
    const crackX = L.crackCx;
    const tipY = L.crackTopY + m.depth;

    // Ground contact shadow
    g.fillStyle = 'rgba(42,52,54,0.22)';
    g.beginPath();
    g.ellipse(cx + (state.broken ? -rx * 0.12 : 0), L.groundY + 2, rx * (state.broken ? 0.78 : 0.98), 11, 0, 0, Math.PI * 2);
    g.fill();

    // Main granite boulder fill & speckles
    g.save();
    traceMainRockBody(cw);
    const rg = g.createLinearGradient(cx - rx * 0.8, cy - ry, cx + rx * 0.6, cy + ry);
    rg.addColorStop(0, '#d7dadb');
    rg.addColorStop(0.45, '#b1b4b7');
    rg.addColorStop(1, '#7f8489');
    g.fillStyle = rg;
    g.fill();

    g.clip();
    // Granite speckles
    mainSpeckles.forEach((sp) => {
      g.globalAlpha = sp.a;
      g.fillStyle = sp.c;
      g.beginPath();
      g.arc(cx + sp.u * rx, cy + sp.v * ry, sp.r, 0, Math.PI * 2);
      g.fill();
    });
    g.globalAlpha = 1;

    // Highlight rim on top-left
    g.strokeStyle = 'rgba(255,255,255,0.45)';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(cx - rx * 0.25, cy - ry * 0.05, rx * 0.65, Math.PI * 1.05, Math.PI * 1.48);
    g.stroke();

    // Cutaway cross-section face tint around V-crack
    const cutGrad = g.createLinearGradient(crackX - rx * 0.35, L.crackTopY, crackX + rx * 0.35, tipY + 18);
    cutGrad.addColorStop(0, '#90969c');
    cutGrad.addColorStop(1, '#6f757c');
    g.fillStyle = cutGrad;
    g.beginPath();
    g.ellipse(crackX, L.crackTopY + m.depth * 0.52, rx * 0.56, m.depth * 0.82 + 24, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();

    // Soft rock outline
    traceMainRockBody(cw);
    g.strokeStyle = '#585f65';
    g.lineWidth = 2;
    g.stroke();

    // Exposed crack shadow wedge inside rock (unbroken)
    if (!state.broken) {
      const shiftL = cw * (L.narrow ? 0.8 : 1.3);
      const shiftR = cw * (L.narrow ? 1.1 : 1.7);
      const lx = crackX - m.halfW - shiftL;
      const rxTop = crackX + m.halfW + shiftR;
      const topYL = L.crackTopY + ry * 0.04;
      const topYR = L.crackTopY + ry * 0.06;

      // Dark cavity interior
      g.fillStyle = '#383f44';
      g.beginPath();
      g.moveTo(lx, topYL);
      g.lineTo(crackX, tipY);
      g.lineTo(rxTop, topYR);
      g.closePath();
      g.fill();

      // Hairline warning fault as crack widens
      if (cw >= 1.5 && !state.sealed) {
        g.strokeStyle = cw >= 3.5 ? '#262b2e' : 'rgba(42,48,52,0.72)';
        g.lineWidth = 1.6 + cw * 0.35;
        g.beginPath();
        g.moveTo(crackX, tipY);
        g.lineTo(cx + rx * 0.16, cy + ry * 0.25);
        g.lineTo(cx + rx * 0.09, cy + ry * 0.48);
        if (cw >= 3.2) g.lineTo(cx + rx * 0.25, cy + ry * 0.78);
        g.stroke();
      }

      // Inner water or ice inside the cutaway crack
      const wallRatio = Math.min(0.95, Math.max(0, waterFill));
      if (wallRatio > 0.02 && !state.sealed) {
        const wTopY = lerp(tipY, (topYL + topYR) * 0.5 + 4, wallRatio * 0.88);
        const f = (tipY - wTopY) / Math.max(1, tipY - ((topYL + topYR) * 0.5));
        const wxL = lerp(crackX, lx, f);
        const wxR = lerp(crackX, rxTop, f);

        if (iceBlend > 0.05) {
          // Ice bulges ~10% outward and upward!
          const bulgeUp = (6 + cw * 2.2) * iceBlend;
          const bulgeSide = 2.5 * iceBlend;
          const iceGrad = g.createLinearGradient(wxL, wTopY - bulgeUp, wxR, tipY);
          iceGrad.addColorStop(0, '#eefaff');
          iceGrad.addColorStop(0.5, '#a8e0f8');
          iceGrad.addColorStop(1, '#68b9e6');
          g.fillStyle = iceGrad;
          g.beginPath();
          g.moveTo(wxL - bulgeSide, wTopY);
          g.quadraticCurveTo(crackX, wTopY - bulgeUp * 1.4, wxR + bulgeSide, wTopY);
          g.lineTo(crackX, tipY);
          g.closePath();
          g.fill();

          // Ice crystalline sheen lines
          g.strokeStyle = 'rgba(255,255,255,0.85)';
          g.lineWidth = 1.6;
          g.beginPath();
          g.moveTo(lerp(wxL, crackX, 0.3), wTopY + 2);
          g.lineTo(crackX - 2, lerp(wTopY, tipY, 0.58));
          g.moveTo(lerp(wxR, crackX, 0.28), wTopY + 1);
          g.lineTo(crackX + 3, lerp(wTopY, tipY, 0.42));
          g.stroke();

          // Outward pushing arrows against crack walls
          const pulse = reduceMotion ? 0 : Math.sin(animTime * 5.2) * 3;
          const arrowY = lerp(wTopY, tipY, 0.38);
          const leftArrowX = lerp(crackX, lx, 0.65) - 6 - pulse;
          const rightArrowX = lerp(crackX, rxTop, 0.65) + 6 + pulse;
          drawPushArrow(leftArrowX + 10, arrowY, -1, Math.min(1, iceBlend));
          drawPushArrow(rightArrowX - 10, arrowY, 1, Math.min(1, iceBlend));
        } else {
          // Liquid blue water with gentle surface ripple
          const watGrad = g.createLinearGradient(0, wTopY, 0, tipY);
          watGrad.addColorStop(0, '#5ec2fa');
          watGrad.addColorStop(1, '#1d75c9');
          g.fillStyle = watGrad;
          g.beginPath();
          const wave = Math.sin(animTime * 4) * 1.8;
          g.moveTo(wxL, wTopY);
          g.quadraticCurveTo(lerp(wxL, wxR, 0.3), wTopY - wave, crackX, wTopY);
          g.quadraticCurveTo(lerp(wxL, wxR, 0.7), wTopY + wave, wxR, wTopY);
          g.lineTo(crackX, tipY);
          g.closePath();
          g.fill();
          // Water shine
          g.strokeStyle = 'rgba(255,255,255,0.65)';
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(wxL + 4, wTopY + 3);
          g.lineTo(lerp(wxL, wxR, 0.42), wTopY + 3);
          g.stroke();
        }
      }

      // Silicone seal bead (Step 3)
      if (sealProgress > 0.01) {
        const sp = Math.min(1, sealProgress);
        const sTopY = (topYL + topYR) * 0.5 + 1;
        const fillRight = lerp(lx, rxTop, sp);
        g.save();
        g.beginPath();
        g.moveTo(lx - 5, topYL + 2);
        g.quadraticCurveTo(lerp(lx, fillRight, 0.5), sTopY - 12, fillRight + 4, sTopY + 2);
        g.lineTo(lerp(lx, crackX, sp), tipY);
        g.lineTo(crackX, tipY);
        g.lineTo(lx - 2, topYL + 4);
        g.closePath();
        const sg = g.createLinearGradient(0, sTopY - 10, 0, tipY);
        sg.addColorStop(0, '#f8fafb');
        sg.addColorStop(0.5, '#e2e8ea');
        sg.addColorStop(1, '#bcc6c9');
        g.fillStyle = sg;
        g.fill();
        g.strokeStyle = '#9aa6aa';
        g.lineWidth = 1.6;
        g.stroke();
        // Gloss highlight cap
        g.strokeStyle = 'rgba(255,255,255,0.92)';
        g.lineWidth = 3;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(lx + 2, topYL - 1);
        g.quadraticCurveTo(lerp(lx, fillRight, 0.5), sTopY - 9, Math.max(lx + 4, fillRight - 3), sTopY - 1);
        g.stroke();
        g.restore();
      }

      // Subtle cutaway lens outline around crack mouth
      g.strokeStyle = 'rgba(235,246,248,0.68)';
      g.lineWidth = 2;
      g.setLineDash([5, 4]);
      g.beginPath();
      g.ellipse(crackX, L.crackTopY + m.depth * 0.48, m.halfW + 18, m.depth * 0.55 + 16, 0, 0, Math.PI * 2);
      g.stroke();
      g.setLineDash([]);

      // Step 3 drag-here guide before sealing
      if (state.step === 3 && state.phase === 'act' && !state.sealed) {
        const slide = (animTime * 0.7) % 1;
        const gx = lerp(lx - 8, rxTop + 8, slide);
        const gy = L.crackTopY - 2;
        g.save();
        g.strokeStyle = '#1f555c';
        g.lineWidth = 2.5;
        g.setLineDash([4, 4]);
        g.beginPath();
        g.moveTo(lx - 10, gy);
        g.lineTo(rxTop + 10, gy);
        g.stroke();
        g.setLineDash([]);
        g.fillStyle = '#f2a28a';
        g.beginPath();
        g.arc(gx, gy, 5.5, 0, Math.PI * 2);
        g.fill();
        g.restore();
      }
    }

    // Broken fallen right rock chunk
    if (state.broken) {
      const pivX = cx + rx * 0.5;
      const pivY = cy + ry * 0.25;
      // Ground shadow under fallen chunk
      g.fillStyle = 'rgba(42,52,54,0.20)';
      g.beginPath();
      g.ellipse(pivX + chunk.x, L.groundY + 3, rx * 0.36, 7, 0, 0, Math.PI * 2);
      g.fill();

      g.save();
      g.translate(pivX + chunk.x, pivY + chunk.y);
      g.rotate(chunk.rot);
      g.translate(-pivX, -pivY);
      traceRightChunk(5);
      const cg = g.createLinearGradient(cx, cy - ry, cx + rx, cy + ry);
      cg.addColorStop(0, '#cfd3d6');
      cg.addColorStop(1, '#82888e');
      g.fillStyle = cg;
      g.fill();
      g.save();
      g.clip();
      chunkSpeckles.forEach((sp) => {
        g.globalAlpha = sp.a;
        g.fillStyle = sp.c;
        g.beginPath();
        g.arc(cx + rx * 0.55 + sp.u * rx * 0.45, cy + sp.v * ry * 0.85, sp.r, 0, Math.PI * 2);
        g.fill();
      });
      g.restore();
      g.strokeStyle = '#585f65';
      g.lineWidth = 2;
      g.stroke();
      g.restore();

      // Remaining melted water/ice sliver inside exposed left face
      if (state.ice) {
        g.fillStyle = 'rgba(176,229,250,0.88)';
        g.beginPath();
        g.moveTo(crackX, tipY);
        g.lineTo(crackX - m.halfW * 0.65, lerp(tipY, L.crackTopY + 12, 0.72));
        g.lineTo(crackX - m.halfW * 0.2, lerp(tipY, L.crackTopY + 12, 0.76));
        g.closePath();
        g.fill();
      }
    }
  }

  function drawPushArrow(x, y, dir, alpha) {
    g.save();
    g.globalAlpha = alpha;
    g.fillStyle = '#eb6e52';
    g.strokeStyle = '#ffffff';
    g.lineWidth = 1.6;
    const len = L.narrow ? 18 : 24;
    const head = 8;
    const shaftH = 5;
    g.beginPath();
    g.moveTo(x, y - shaftH);
    g.lineTo(x + dir * (len - head), y - shaftH);
    g.lineTo(x + dir * (len - head), y - head - 2);
    g.lineTo(x + dir * len, y);
    g.lineTo(x + dir * (len - head), y + head + 2);
    g.lineTo(x + dir * (len - head), y + shaftH);
    g.lineTo(x, y + shaftH);
    g.closePath();
    g.fill();
    g.stroke();
    g.restore();
  }

  function drawRainCloud() {
    const showInteractive = state.step === 1 && state.phase === 'act';
    const shouldShow = showInteractive || rainTimer > 0 || cloudHeld;
    if (!shouldShow) return;

    const bob = Math.sin(animTime * 2.2) * 3;
    const cx = L.cloudX;
    const cy = L.cloudY + bob;
    const r = L.cloudW * 0.36;

    g.save();
    // Subtle pulsing ring to invite press-and-hold in Step 1
    if (showInteractive && !cloudHeld && rainTimer <= 0 && !reduceMotion) {
      const p = 0.5 + 0.5 * Math.sin(animTime * 4);
      g.strokeStyle = `rgba(31,85,92,${(0.28 + p * 0.32).toFixed(2)})`;
      g.lineWidth = 2.5;
      g.beginPath();
      g.ellipse(cx, cy, r * 1.48 + p * 6, r * 0.8 + p * 4, 0, 0, Math.PI * 2);
      g.stroke();
    }

    const cg = g.createLinearGradient(cx, cy - r * 0.7, cx, cy + r * 0.65);
    cg.addColorStop(0, rainTimer > 0 || cloudHeld ? '#d2e2ed' : '#ffffff');
    cg.addColorStop(1, rainTimer > 0 || cloudHeld ? '#98b4ca' : '#dcecf4');
    g.fillStyle = cg;
    g.strokeStyle = '#6f8ea6';
    g.lineWidth = 2;
    drawFluffyShape(cx, cy, r, 0.64);
    g.stroke();

    // Label inside cloud (≥ 15 CSS px)
    if (showInteractive && !cloudHeld && rainTimer <= 0) {
      g.fillStyle = '#1f3436';
      g.font = 'bold 15px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('按住下雨', cx, cy + 2);
    } else {
      // Cute sleepy-happy eyes on the cloud while raining
      g.fillStyle = '#334d5e';
      g.beginPath();
      g.arc(cx - 10, cy + 1, 2.5, 0, Math.PI * 2);
      g.arc(cx + 10, cy + 1, 2.5, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#334d5e';
      g.lineWidth = 1.8;
      g.beginPath();
      g.arc(cx, cy + 4, 5, 0.15 * Math.PI, 0.85 * Math.PI);
      g.stroke();
    }
    g.restore();
  }

  function drawRanger() {
    const x = L.rangerX;
    const fy = L.rangerFootY;
    const s = L.rangerScale;
    const bob = Math.sin(animTime * 2.4) * 1.6;
    const blinking = rangerBlink > 0 && rangerBlink < 0.14;

    g.save();
    g.translate(x, fy);
    g.scale(s, s);

    // Shadow
    g.fillStyle = 'rgba(42,52,54,0.20)';
    g.beginPath();
    g.ellipse(0, 2, 22, 6, 0, 0, Math.PI * 2);
    g.fill();

    // Boots
    g.fillStyle = '#533c2a';
    roundRect(g, -14, -10, 12, 10, 4);
    g.fill();
    roundRect(g, 2, -10, 12, 10, 4);
    g.fill();

    // Pants
    g.fillStyle = '#4e5d4b';
    roundRect(g, -13, -25, 11, 18, 3);
    g.fill();
    roundRect(g, 2, -25, 11, 18, 3);
    g.fill();

    // Torso (olive park uniform)
    g.translate(0, bob);
    g.fillStyle = '#7e9772';
    roundRect(g, -15, -52, 30, 30, 9);
    g.fill();
    g.strokeStyle = '#4d6145';
    g.lineWidth = 1.5;
    g.stroke();

    // Belt
    g.fillStyle = '#5c432f';
    g.fillRect(-15, -31, 30, 5);
    g.fillStyle = '#e8c45e';
    g.fillRect(-3, -32, 6, 7);

    // Climbing rope coiled across chest
    g.strokeStyle = '#dfb572';
    g.lineWidth = 4.2;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-12, -50);
    g.quadraticCurveTo(0, -34, 14, -30);
    g.stroke();
    g.strokeStyle = '#b48745';
    g.lineWidth = 1.6;
    g.setLineDash([3, 3]);
    g.beginPath();
    g.moveTo(-12, -50);
    g.quadraticCurveTo(0, -34, 14, -30);
    g.stroke();
    g.setLineDash([]);
    // Side rope coil on hip
    g.strokeStyle = '#dfb572';
    g.lineWidth = 3;
    g.beginPath();
    g.ellipse(-15, -28, 5, 9, 0.2, 0, Math.PI * 2);
    g.stroke();

    // Head (chibi big round head)
    g.fillStyle = '#ffd9be';
    g.beginPath();
    g.arc(0, -70, 21, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#d39f7e';
    g.lineWidth = 1.4;
    g.stroke();

    // Rosy cheeks
    g.fillStyle = 'rgba(242,140,130,0.48)';
    g.beginPath();
    g.ellipse(-10, -64, 4.5, 2.8, 0, 0, Math.PI * 2);
    g.ellipse(11, -64, 4.5, 2.8, 0, 0, Math.PI * 2);
    g.fill();

    // Eyes
    if (blinking) {
      g.strokeStyle = '#2d3336';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(-10, -70);
      g.lineTo(-4, -70);
      g.moveTo(5, -70);
      g.lineTo(11, -70);
      g.stroke();
    } else {
      g.fillStyle = '#263236';
      g.beginPath();
      g.arc(-7, -70, 3, 0, Math.PI * 2);
      g.arc(8, -70, 3, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(-8, -71.2, 1.2, 0, Math.PI * 2);
      g.arc(7, -71.2, 1.2, 0, Math.PI * 2);
      g.fill();
    }

    // Mouth (happy or surprised)
    g.strokeStyle = '#5a3a2e';
    g.lineWidth = 2;
    if (rangerSurprise > 0) {
      g.fillStyle = '#a04d46';
      g.beginPath();
      g.arc(1, -62, 3.6, 0, Math.PI * 2);
      g.fill();
    } else {
      g.beginPath();
      g.arc(1, -64.5, 5, 0.2 * Math.PI, 0.8 * Math.PI);
      g.stroke();
    }

    // Safety hard hat
    const hatGrad = g.createLinearGradient(0, -98, 0, -76);
    hatGrad.addColorStop(0, '#ffe073');
    hatGrad.addColorStop(1, '#e8b32d');
    g.fillStyle = hatGrad;
    g.beginPath();
    g.arc(0, -77, 22, Math.PI, 0, false);
    g.closePath();
    g.fill();
    g.strokeStyle = '#b48316';
    g.lineWidth = 1.6;
    g.stroke();
    // Hat brim
    g.fillStyle = '#f2bf38';
    roundRect(g, -25, -80, 50, 7, 3.5);
    g.fill();
    g.stroke();
    // Small teal badge bar
    g.fillStyle = '#1f555c';
    roundRect(g, -7, -92, 14, 7, 2);
    g.fill();

    // Right arm (waves softly in steps 1–2; points toward crack in step 3)
    const armAng = state.step === 3 ? -0.32 : Math.sin(animTime * 2) * 0.14 - 0.15;
    g.save();
    g.translate(12, -45);
    g.rotate(armAng);
    g.fillStyle = '#7e9772';
    roundRect(g, -2, -5, 19, 10, 5);
    g.fill();
    g.fillStyle = '#ffd9be';
    g.beginPath();
    g.arc(17, 0, 5, 0, Math.PI * 2);
    g.fill();
    g.restore();

    g.restore();

    // Step 3 silicone caulk gun (world space so it glides across the crack!)
    if (state.step === 3 && !state.sealed && state.phase !== 'guess') {
      drawCaulkGun();
    } else if (state.step === 3 && (state.sealed || state.phase === 'guess')) {
      drawCaulkGunResting();
    }
  }

  function drawCaulkGunAt(tipX, tipY, angle) {
    g.save();
    g.translate(tipX, tipY);
    g.rotate(angle);
    // Nozzle pointing right toward (0,0)
    g.fillStyle = '#f0f4f5';
    g.strokeStyle = '#7c8b8f';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(-18, -5);
    g.lineTo(-18, 5);
    g.closePath();
    g.fill();
    g.stroke();
    // Tube
    g.fillStyle = '#e7f4f6';
    roundRect(g, -54, -9, 36, 18, 4);
    g.fill();
    g.strokeStyle = '#1f555c';
    g.lineWidth = 1.8;
    g.stroke();
    // Accent stripe
    g.fillStyle = '#f2a28a';
    g.fillRect(-46, -4, 20, 8);
    // Handle & trigger
    g.fillStyle = '#1f555c';
    roundRect(g, -64, -10, 12, 34, 4);
    g.fill();
    g.restore();
  }

  function drawCaulkGun() {
    const m = crackMetrics(0);
    const defaultX = L.crackCx - m.halfW - 6 + Math.sin(animTime * 2.2) * 3;
    const defaultY = L.crackTopY - 2;
    const tx = gunTarget ? gunTarget.x : defaultX;
    const ty = gunTarget ? gunTarget.y : defaultY;
    if (!gunPos.ready) {
      gunPos.x = tx;
      gunPos.y = ty;
      gunPos.ready = true;
    } else {
      gunPos.x = lerp(gunPos.x, tx, 0.35);
      gunPos.y = lerp(gunPos.y, ty, 0.35);
    }
    drawCaulkGunAt(gunPos.x, gunPos.y, 0.22);
  }

  function drawCaulkGunResting() {
    const rx = L.rangerX + (L.narrow ? 28 : 38);
    const ry = L.rangerFootY - (L.narrow ? 34 : 44);
    drawCaulkGunAt(rx, ry, -0.35);
  }

  function drawWeatherPanel() {
    const { weatherX: x, weatherY: y, weatherW: w, weatherH: h } = L;
    g.save();
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    roundRect(g, x, y, w, h, 12);
    g.fill();
    g.stroke();

    // Icon on left
    const icx = x + 26;
    const icy = y + h * 0.5;
    if (weather === 'cold') {
      g.save();
      g.translate(icx, icy);
      g.rotate(animTime * 0.5);
      g.strokeStyle = '#3da5d9';
      g.lineWidth = 2.6;
      g.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        g.rotate(Math.PI / 3);
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0, -13);
        g.moveTo(0, -8);
        g.lineTo(-4, -11);
        g.moveTo(0, -8);
        g.lineTo(4, -11);
        g.stroke();
      }
      g.restore();
    } else {
      g.save();
      g.translate(icx, icy);
      g.rotate(animTime * 0.35);
      g.strokeStyle = '#f2a830';
      g.lineWidth = 2.5;
      g.lineCap = 'round';
      for (let i = 0; i < 8; i++) {
        g.rotate(Math.PI / 4);
        g.beginPath();
        g.moveTo(0, -11);
        g.lineTo(0, -15);
        g.stroke();
      }
      g.restore();
      g.fillStyle = '#ffca3a';
      g.beginPath();
      g.arc(icx, icy, 8.5, 0, Math.PI * 2);
      g.fill();
    }

    g.fillStyle = '#1f3436';
    g.font = 'bold 15px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText(weather === 'cold' ? '寒冷' : '溫暖', x + 48, icy + 1);
    g.restore();
  }

  function drawCrackRuler() {
    const { rulerX: x, rulerY: y, rulerW: w, rulerH: h } = L;
    g.save();
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    roundRect(g, x, y, w, h, 12);
    g.fill();
    g.stroke();

    g.fillStyle = '#1f3436';
    g.font = 'bold 15px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText('裂縫有多寬', x + 10, y + 16);

    const blocks = 5;
    const gap = 5;
    const padX = 10;
    const bw = (w - padX * 2 - gap * (blocks - 1)) / blocks;
    const bh = 13;
    const by = y + h - bh - 8;
    const lit = state.crackWidth;
    for (let i = 0; i < blocks; i++) {
      const bx = x + padX + i * (bw + gap);
      const isOn = i < lit;
      g.fillStyle = isOn ? (lit >= 5 ? '#e05a47' : i >= 3 ? '#f29a62' : '#4fa3d9') : '#e6eff0';
      g.strokeStyle = isOn ? '#1f555c' : '#c6d9dc';
      g.lineWidth = 1.2;
      roundRect(g, bx, by, bw, bh, 4);
      g.fill();
      g.stroke();
    }
    g.restore();
  }

  function drawStep3Comparison() {
    if (state.step !== 3) return;
    const { cmpX: x, cmpY: y, cmpW: w, cmpH: h } = L;
    g.save();
    g.globalAlpha = 0.88;
    g.fillStyle = 'rgba(255,255,255,0.82)';
    g.strokeStyle = '#c9dcdf';
    g.lineWidth = 1.5;
    roundRect(g, x, y, w, h, 12);
    g.fill();
    g.stroke();

    const half = w / 2;
    const rRx = L.narrow ? 21 : 30;
    const rRy = L.narrow ? 15 : 22;
    const ry = y + (L.narrow ? 36 : 48);

    // Left mini rock: unsealed (cracks widen & show ice when tested!)
    const lx = x + half * 0.5;
    drawMiniRock(lx, ry, rRx, rRy, compareCrack, false, compareWater, compareIce);
    // Right mini rock: sealed (smooth silicone, dry & intact!)
    const rx = x + half * 1.5;
    drawMiniRock(rx, ry, rRx, rRy, 0, true, false, false);

    // Divider line
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(x + half, y + 10);
    g.lineTo(x + half, y + h - 10);
    g.stroke();

    // Labels (≥ 15 CSS px)
    g.fillStyle = '#4f6468';
    g.font = 'bold 15px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'bottom';
    g.fillText('沒填', lx, y + h - 6);
    g.fillStyle = '#1f555c';
    g.fillText('填了', rx, y + h - 6);
    g.restore();
  }

  function drawMiniRock(cx, cy, rx, ry, cw, isSealed, hasWat, hasIce) {
    g.save();
    g.fillStyle = isSealed ? '#b9bec2' : '#c6cacd';
    g.strokeStyle = '#757d84';
    g.lineWidth = 1.4;
    g.beginPath();
    g.ellipse(cx, cy + ry * 0.1, rx, ry, 0, Math.PI * 0.9, Math.PI * 2.1, false);
    g.lineTo(cx + rx * 0.85, cy + ry * 0.8);
    g.lineTo(cx - rx * 0.85, cy + ry * 0.8);
    g.closePath();
    g.fill();
    g.stroke();

    const gap = (3.5 + cw * 2.4) * (L.narrow ? 0.8 : 1);
    const dp = ry * (0.45 + cw * 0.12);
    g.fillStyle = '#3f474c';
    g.beginPath();
    g.moveTo(cx - gap, cy - ry * 0.72);
    g.lineTo(cx, cy - ry * 0.72 + dp);
    g.lineTo(cx + gap, cy - ry * 0.72);
    g.closePath();
    g.fill();

    if (isSealed) {
      g.fillStyle = '#f5f7f8';
      g.strokeStyle = '#9aa6aa';
      g.lineWidth = 1.2;
      g.beginPath();
      g.moveTo(cx - gap - 2, cy - ry * 0.74);
      g.quadraticCurveTo(cx, cy - ry * 0.98, cx + gap + 2, cy - ry * 0.74);
      g.lineTo(cx, cy - ry * 0.72 + dp * 0.85);
      g.closePath();
      g.fill();
      g.stroke();
    } else if (hasIce) {
      g.fillStyle = '#b4e6fb';
      g.beginPath();
      g.moveTo(cx - gap - 1, cy - ry * 0.72);
      g.quadraticCurveTo(cx, cy - ry * 0.95, cx + gap + 1, cy - ry * 0.72);
      g.lineTo(cx, cy - ry * 0.72 + dp * 0.92);
      g.closePath();
      g.fill();
    } else if (hasWat) {
      g.fillStyle = '#3c9ee8';
      g.beginPath();
      g.moveTo(cx - gap * 0.8, cy - ry * 0.56);
      g.lineTo(cx, cy - ry * 0.72 + dp * 0.92);
      g.lineTo(cx + gap * 0.8, cy - ry * 0.56);
      g.closePath();
      g.fill();
    }
    g.restore();
  }

  function drawParticles() {
    // Raindrops
    g.fillStyle = '#3ea1ec';
    drops.forEach((d) => {
      g.save();
      g.translate(d.x, d.y);
      g.rotate(Math.atan2(d.vy, d.vx) - Math.PI / 2);
      g.beginPath();
      g.moveTo(0, -5);
      g.quadraticCurveTo(3.6, 1, 0, 5);
      g.quadraticCurveTo(-3.6, 1, 0, -5);
      g.fill();
      g.restore();
    });

    // Snowflakes when cold
    if (coldBlend > 0.08) {
      g.fillStyle = `rgba(255,255,255,${(0.85 * coldBlend).toFixed(2)})`;
      snow.forEach((fl) => {
        const fx = fl.x * L.w + Math.sin(animTime * 1.4 + fl.p) * 8;
        const fy = fl.y * L.h;
        g.beginPath();
        g.arc(fx, fy, fl.r, 0, Math.PI * 2);
        g.fill();
      });
    }

    // Bouncing pebbles
    pebbles.forEach((pb) => {
      g.save();
      g.translate(pb.x, pb.y);
      g.rotate(pb.rot);
      g.fillStyle = pb.c;
      g.beginPath();
      g.ellipse(0, 0, pb.r, pb.r * 0.76, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    // Dust puffs
    puffs.forEach((pf) => {
      const a = Math.max(0, 1 - pf.age / pf.life) * 0.5;
      g.fillStyle = `rgba(222,216,204,${a.toFixed(2)})`;
      g.beginPath();
      g.arc(pf.x, pf.y, pf.r * (0.7 + (pf.age / pf.life) * 0.8), 0, Math.PI * 2);
      g.fill();
    });

    // Sparkles
    sparks.forEach((sp) => {
      const t = 1 - sp.age / sp.life;
      if (t <= 0) return;
      g.save();
      g.translate(sp.x, sp.y);
      g.scale(t, t);
      g.fillStyle = sp.c;
      g.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? sp.r * 1.6 : sp.r * 0.5;
        const ang = (i * Math.PI) / 4;
        if (i === 0) g.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
        else g.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
      }
      g.closePath();
      g.fill();
      g.restore();
    });
  }

  function draw() {
    if (!g) return;
    computeLayout();
    g.save();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (shakeMag > 0.1 && !reduceMotion) {
      g.translate((Math.random() - 0.5) * shakeMag, (Math.random() - 0.5) * shakeMag);
    }

    drawSky();
    drawMountRushmore();
    drawHillsAndGround();
    drawGraniteRock();
    drawRainCloud();
    drawRanger();
    drawParticles();
    drawWeatherPanel();
    drawCrackRuler();
    drawStep3Comparison();

    if (flashAlpha > 0.01 && !reduceMotion) {
      g.fillStyle = `rgba(255,255,255,${flashAlpha.toFixed(2)})`;
      g.fillRect(0, 0, L.w, L.h);
    }
    g.restore();
  }

  // ---- Simulation Tick (via ctx.onTick ONLY) ----
  function stepSim(dt) {
    if (destroyed) return;
    animTime += dt;

    // Smooth visual blends
    const targetCold = weather === 'cold' ? 1 : 0;
    coldBlend = lerp(coldBlend, targetCold, Math.min(1, dt * 4.5));
    const raining = rainTimer > 0 || cloudHeld;
    rainBlend = lerp(rainBlend, raining ? 1 : 0, Math.min(1, dt * 5));
    iceBlend = lerp(iceBlend, state.ice ? 1 : 0, Math.min(1, dt * 6));
    crackVisual = lerp(crackVisual, state.crackWidth, Math.min(1, dt * 5.5));

    if (rainTimer > 0) {
      rainTimer = Math.max(0, rainTimer - dt);
      if (rainTimer === 0 && !cloudHeld && state.phase !== 'guess') updateUI();
    }
    if (noWaterHintTimer > 0) {
      noWaterHintTimer = Math.max(0, noWaterHintTimer - dt);
      if (noWaterHintTimer === 0) updateUI();
    }
    if (rangerSurprise > 0) rangerSurprise = Math.max(0, rangerSurprise - dt);
    if (shakeMag > 0) shakeMag = Math.max(0, shakeMag - dt * 16);
    if (flashAlpha > 0) flashAlpha = Math.max(0, flashAlpha - dt * 1.4);

    rangerBlink += dt;
    if (rangerBlink > 3.7) rangerBlink = 0;
    rainSoundCd = Math.max(0, rainSoundCd - dt);
    caulkSoundCd = Math.max(0, caulkSoundCd - dt);

    // Demo sequencer
    if (demo) {
      demo.t += dt;
      if (demo.step === 1) {
        if (demo.t > 1.75 || state.water) {
          rainTimer = 0.25;
          state.water = true;
          waterFill = 1;
          state.phase = 'result';
          demo = null;
          sfxDing();
          spawnSparkles(L.crackCx, L.crackTopY + 14, 14);
          updateUI();
        }
      } else if (demo.step === 2) {
        const slot = Math.floor(demo.t / 0.85);
        if (slot >= demo.phaseIdx) {
          demo.phaseIdx = slot + 1;
          if (!state.broken) {
            if (!state.ice) triggerCold();
            else triggerWarm();
          } else {
            demo = null;
            updateUI();
          }
        }
      } else if (demo.step === 3) {
        if (demo.stage === 'seal') {
          const p = Math.min(1, demo.t / 1.0);
          const m = crackMetrics(0);
          sealProgress = p;
          gunTarget = {
            x: lerp(L.crackCx - m.halfW - 4, L.crackCx + m.halfW + 4, p),
            y: L.crackTopY - 2
          };
          if (caulkSoundCd <= 0) {
            sfxCaulk();
            caulkSoundCd = 0.14;
          }
          if (p >= 1) {
            completeSealing();
            demo.stage = 'rain';
            demo.t = 0;
            triggerRain(1.2);
          }
        } else if (demo.stage === 'rain') {
          if (demo.t >= 1.15) {
            demo.stage = 'cold';
            demo.t = 0;
            triggerCold();
          }
        } else {
          if (demo.t >= 0.9) {
            demo = null;
            state.phase = 'result';
            updateUI();
          }
        }
      }
    }

    // Spawn raindrops while raining
    if (raining) {
      const rate = 24;
      if (Math.random() < rate * dt) {
        drops.push({
          x: L.cloudX + (Math.random() - 0.5) * L.cloudW * 0.78,
          y: L.cloudY + 16,
          vx: (Math.random() - 0.5) * 16,
          vy: 195 + Math.random() * 65,
          mode: 'fall',
          life: 2.2
        });
      }
      if (rainSoundCd <= 0) {
        sfxDrop();
        rainSoundCd = 0.18;
      }
    }

    // Update raindrops
    const rockTopHit = L.rockTopY + 8;
    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.life -= dt;
      if (d.mode === 'fall') {
        d.vy += 240 * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        const m = crackMetrics(crackVisual);
        const insideRockX = Math.abs(d.x - L.rockCx) < L.rockRX * 0.92;
        if (insideRockX && d.y >= rockTopHit) {
          const nearCrack = Math.abs(d.x - L.crackCx) < m.halfW + 18;
          if (nearCrack && !state.sealed) {
            d.mode = 'crack';
            d.vx = (L.crackCx - d.x) * 2.4;
            d.vy = 60;
          } else {
            d.mode = 'slide';
            const side = d.x < L.crackCx ? -1 : 1;
            d.vx = side * (62 + Math.random() * 48);
            d.vy = state.sealed && nearCrack ? -55 : 22;
          }
        }
      } else if (d.mode === 'crack') {
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vy += 120 * dt;
        if (d.y > L.crackTopY + 26) {
          drops.splice(i, 1);
          if (!state.sealed) {
            waterFill = Math.min(1, waterFill + (state.step === 1 ? 0.085 : 0.03));
            if (state.step === 1 && !state.water && waterFill >= 0.85) {
              state.water = true;
              waterFill = 1;
              if (state.phase === 'act') {
                state.phase = 'result';
                sfxDing();
                spawnSparkles(L.crackCx, L.crackTopY + 14, 14);
              }
              updateUI();
            }
          }
          continue;
        }
      } else {
        d.vy += 320 * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
      }
      if (d.y > L.groundY + 12 || d.life <= 0) {
        drops.splice(i, 1);
      }
    }

    // Snow motion when cold
    if (coldBlend > 0.05) {
      snow.forEach((fl) => {
        fl.y += fl.s * dt * (0.4 + 0.6 * coldBlend);
        if (fl.y > 1.02) {
          fl.y = -0.02;
          fl.x = Math.random();
        }
      });
    }

    // Broken chunk fall physics
    if (state.broken && !chunk.settled) {
      chunk.vy += 490 * dt;
      chunk.x += chunk.vx * dt;
      chunk.y += chunk.vy * dt;
      chunk.rot += chunk.vrot * dt;
      const floorDelta = L.groundY - (L.rockCy + L.rockRY * 0.72);
      if (chunk.y >= floorDelta) {
        chunk.y = floorDelta;
        chunk.bounces += 1;
        if (chunk.bounces <= 2) {
          chunk.vy = -Math.abs(chunk.vy) * 0.34;
          chunk.vx *= 0.56;
          chunk.vrot *= 0.45;
        } else {
          chunk.settled = true;
          chunk.vy = 0;
          chunk.vx = 0;
          chunk.vrot = 0;
        }
      }
    }

    // Pebbles bounce
    for (let i = pebbles.length - 1; i >= 0; i--) {
      const pb = pebbles[i];
      pb.vy += 440 * dt;
      pb.x += pb.vx * dt;
      pb.y += pb.vy * dt;
      pb.rot += pb.vr * dt;
      if (pb.y > L.groundY - pb.r * 0.4) {
        pb.y = L.groundY - pb.r * 0.4;
        pb.vy = -Math.abs(pb.vy) * 0.38;
        pb.vx *= 0.62;
        pb.vr *= 0.5;
        if (Math.abs(pb.vy) < 12) pb.vy = 0;
      }
    }

    // Puffs & sparkles
    for (let i = puffs.length - 1; i >= 0; i--) {
      const pf = puffs[i];
      pf.age += dt;
      pf.x += pf.vx * dt;
      pf.y += pf.vy * dt;
      if (pf.age >= pf.life) puffs.splice(i, 1);
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.age += dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 120 * dt;
      if (sp.age >= sp.life) sparks.splice(i, 1);
    }

    draw();
  }

  // ---- Pointer Interaction on Canvas ----
  function getCanvasPt(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * viewW,
      y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * viewH
    };
  }

  function hitCloud(pt) {
    const dx = (pt.x - L.cloudX) / (L.cloudW * 0.6);
    const dy = (pt.y - L.cloudY) / (L.cloudH * 0.85);
    return dx * dx + dy * dy <= 1.2;
  }

  function hitCrackBrush(pt) {
    const m = crackMetrics(0);
    return (
      pt.x >= L.crackCx - m.halfW - 44 &&
      pt.x <= L.crackCx + m.halfW + 44 &&
      pt.y >= L.crackTopY - 46 &&
      pt.y <= L.crackTopY + m.depth + 36
    );
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (state.phase === 'guess') return;
    getAudioCtx();
    const pt = getCanvasPt(e);
    if (state.step === 1 && hitCloud(pt)) {
      cloudHeld = true;
      rainTimer = Math.max(rainTimer, 0.9);
      try { canvas.setPointerCapture(e.pointerId); } catch {}
      updateUI();
      return;
    }
    if (state.step === 3 && !state.sealed && hitCrackBrush(pt)) {
      sealDragging = true;
      lastSealPt = pt;
      gunTarget = { x: pt.x, y: pt.y };
      sealProgress = Math.min(1, sealProgress + 0.08);
      sfxCaulk();
      try { canvas.setPointerCapture(e.pointerId); } catch {}
      return;
    }
  }, listenOpt);

  canvas.addEventListener('pointermove', (e) => {
    const pt = getCanvasPt(e);
    if (state.phase === 'guess') {
      canvas.style.cursor = 'default';
      return;
    }
    if (sealDragging && state.step === 3 && !state.sealed) {
      gunTarget = { x: pt.x, y: Math.max(L.crackTopY - 14, Math.min(L.crackTopY + 38, pt.y)) };
      if (lastSealPt && hitCrackBrush(pt)) {
        const dist = Math.hypot(pt.x - lastSealPt.x, pt.y - lastSealPt.y);
        const m = crackMetrics(0);
        sealProgress = Math.min(1, sealProgress + dist / Math.max(55, m.halfW * 2.6));
        if (caulkSoundCd <= 0 && dist > 2) {
          sfxCaulk();
          caulkSoundCd = 0.12;
        }
        if (sealProgress >= 0.92) {
          completeSealing();
        }
      }
      lastSealPt = pt;
      return;
    }
    const hover = (state.step === 1 && hitCloud(pt)) || (state.step === 3 && !state.sealed && hitCrackBrush(pt));
    canvas.style.cursor = hover ? 'pointer' : 'default';
  }, listenOpt);

  function endPointer() {
    if (cloudHeld) {
      cloudHeld = false;
      updateUI();
    }
    sealDragging = false;
    lastSealPt = null;
    if (!demo) gunTarget = null;
  }
  canvas.addEventListener('pointerup', endPointer, listenOpt);
  canvas.addEventListener('pointercancel', endPointer, listenOpt);

  // ---- Controls & Keyboard ----
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sfxClick();
      initStep(Number(btn.dataset.step), false);
    }, listenOpt);
  });

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) {
      sfxClick();
      initStep(state.step - 1, false);
    }
  }, listenOpt);

  nextBtn.addEventListener('click', () => {
    if (state.step < 3) {
      sfxClick();
      initStep(state.step + 1, false);
    }
  }, listenOpt);

  retryBtn.addEventListener('click', () => {
    sfxClick();
    initStep(state.step, false);
  }, listenOpt);

  muteBtn.addEventListener('click', () => {
    muted = !muted;
    if (ctx && ctx.audio) {
      if (typeof ctx.audio.setMuted === 'function') ctx.audio.setMuted(muted);
      else if (typeof ctx.audio.toggle === 'function') ctx.audio.toggle();
    }
    syncMuteUI();
    if (!muted) sfxClick();
  }, listenOpt);

  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === ' ' || e.code === 'Space') {
      if (tag === 'BUTTON') return;
      e.preventDefault();
      if (state.phase !== 'guess') startDemo(false);
      return;
    }
    if (state.phase === 'guess') return;
    const k = e.key.toLowerCase();
    if (k === 'r') triggerRain(1.6);
    else if (k === 'c') triggerCold();
    else if (k === 'w') triggerWarm();
  }, listenOpt);

  if (motionMQ && motionMQ.addEventListener) {
    motionMQ.addEventListener('change', (ev) => {
      reduceMotion = Boolean(ev.matches);
    }, listenOpt);
  }

  // ---- Responsive ResizeObserver (DPR capped at 2) ----
  function resize() {
    if (destroyed) return;
    const w = Math.max(240, Math.round(stageEl.getBoundingClientRect().width || labEl.getBoundingClientRect().width || 320));
    const narrow = w < 560;
    labEl.classList.toggle('is-narrow', narrow);
    const aspect = narrow ? 1.1 : 1.6;
    const h = Math.max(240, Math.min(480, Math.round(w / aspect)));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewW = w;
    viewH = h;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    draw();
  }

  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(resize);
    ro.observe(stageEl);
  } else {
    window.addEventListener('resize', resize, listenOpt);
  }

  // ---- Public Test Hook ----
  function getPublicState() {
    return {
      step: state.step,
      phase: state.phase,
      guess: state.guess,
      water: Boolean(state.water),
      ice: Boolean(state.ice),
      crackWidth: state.crackWidth,
      broken: Boolean(state.broken),
      sealed: Boolean(state.sealed),
      cycles: state.cycles
    };
  }

  const labHook = {
    setStep(n) {
      initStep(n, false);
    },
    setParam(key, value) {
      if (key === 'step') {
        initStep(Number(value), true);
        return;
      }
      if (key === 'phase' && (value === 'guess' || value === 'act' || value === 'result')) {
        state.phase = value;
      } else if (key === 'guess') {
        state.guess = value;
      } else if (key === 'water') {
        state.water = Boolean(value);
        waterFill = state.water ? Math.max(waterFill, 0.9) : 0;
        if (!state.water) { state.ice = false; iceBlend = 0; }
      } else if (key === 'ice') {
        state.ice = Boolean(value) && !state.sealed && state.water;
        iceBlend = state.ice ? 1 : 0;
        weather = state.ice ? 'cold' : weather;
        if (state.ice) coldBlend = 1;
      } else if (key === 'crackWidth') {
        const cw = Math.max(0, Math.min(5, Math.round(Number(value) || 0)));
        state.crackWidth = cw;
        crackVisual = cw;
        state.broken = cw >= 5;
        if (state.broken) {
          chunk.x = L.rockRX * 0.16;
          chunk.y = L.groundY - (L.rockCy + L.rockRY * 0.72);
          chunk.rot = 0.72;
          chunk.settled = true;
        }
      } else if (key === 'broken') {
        state.broken = Boolean(value);
        if (state.broken) {
          state.crackWidth = 5;
          crackVisual = 5;
          spawnBreakFX();
        }
      } else if (key === 'sealed') {
        state.sealed = Boolean(value);
        sealProgress = state.sealed ? 1 : 0;
        if (state.sealed) {
          state.ice = false;
          iceBlend = 0;
          state.water = false;
          waterFill = 0;
        }
      } else if (key === 'cycles') {
        state.cycles = Math.max(0, Math.round(Number(value) || 0));
      } else if (key === 'weather') {
        if (value === 'cold') { weather = 'cold'; coldBlend = 1; }
        else { weather = 'warm'; coldBlend = 0; }
      } else if (key === 'rain' && value) {
        triggerRain(1.4);
        return;
      } else if (key === 'cold' && value) {
        triggerCold();
        return;
      } else if (key === 'warm' && value) {
        triggerWarm();
        return;
      }
      updateUI();
      draw();
    },
    run() {
      startDemo(true);
    },
    state: getPublicState
  };
  (window.__labs ||= {})['A1_freeze_crack'] = labHook;

  // ---- Initial Mount & Poster Shot ----
  syncMuteUI();
  resize();
  if (isPoster) {
    state.step = 2;
    state.phase = 'act';
    state.guess = 'wider';
    state.water = true;
    state.ice = true;
    state.crackWidth = 3;
    state.broken = false;
    state.sealed = false;
    state.cycles = 3;
    weather = 'cold';
    waterFill = 0.92;
    iceBlend = 1;
    coldBlend = 1;
    crackVisual = 3;
    updateUI();
    draw();
  } else {
    initStep(1, false);
  }

  // Subscribe to host animation loop (ctx.onTick ONLY)
  let unsubTick = null;
  let lastNow = performance.now();
  if (!isPoster && ctx && typeof ctx.onTick === 'function') {
    unsubTick = ctx.onTick((rawDt) => {
      if (destroyed) return;
      let dt;
      if (typeof rawDt === 'number' && Number.isFinite(rawDt) && rawDt > 0) {
        dt = rawDt > 1 ? rawDt / 1000 : rawDt;
      } else {
        const now = performance.now();
        dt = (now - lastNow) / 1000;
        lastNow = now;
      }
      stepSim(Math.min(0.05, Math.max(0.001, dt)));
    });
  }

  function reset() {
    initStep(1, false);
  }

  function destroy() {
    destroyed = true;
    if (ro) ro.disconnect();
    if (typeof unsubTick === 'function') unsubTick();
    if (localAudioCtx && localAudioCtx.close) {
      localAudioCtx.close().catch(() => {});
      localAudioCtx = null;
    }
    if (window.__labs && window.__labs['A1_freeze_crack'] === labHook) {
      delete window.__labs['A1_freeze_crack'];
    }
  }

  if (signal && signal.addEventListener) {
    signal.addEventListener('abort', destroy, { once: true });
  }

  return { reset, destroy };
}
