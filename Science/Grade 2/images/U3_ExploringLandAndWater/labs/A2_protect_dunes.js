export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--line:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-soft:#e6f5f7;--acc:#f2a28a;--r:14px;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--bg);color:var(--ink);font-family:var(--font);border-radius:var(--r);border:1px solid var(--line);overflow:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab .top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;flex-wrap:nowrap;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;display:flex;align-items:center;justify-content:center}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center}.lab .stage{width:100%;border-radius:var(--r);border:1px solid var(--line);background:#d8eef7;overflow:hidden;line-height:0;margin-bottom:10px}.lab canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer}.lab .deck{display:grid;grid-template-columns:1.25fr 1fr;gap:10px;align-items:stretch}.lab.is-narrow .deck{grid-template-columns:1fr}.lab .card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:12px 14px;display:flex;flex-direction:column;gap:8px}.lab .msg{justify-content:center}.lab .ctrl{justify-content:space-between}.lab .prompt{margin:0;font-size:17px;line-height:1.45;font-weight:700;color:var(--ink)}.lab .sub{margin:0;font-size:16px;line-height:1.45;color:var(--ink)}.lab .quote{margin:2px 0 0;padding:8px 10px;font-size:15px;line-height:1.45;color:var(--pri);background:var(--pri-soft);border-left:4px solid var(--pri);border-radius:8px}.lab .hint{margin:0;font-size:15px;line-height:1.4;color:var(--muted)}.lab .choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.lab .ck-ui-choice{flex:1 1 130px;min-height:48px;display:flex;align-items:center;justify-content:center;gap:4px}.lab .ctrl-top{display:flex;flex-direction:column;gap:8px}.lab .ops{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op{flex:1 1 110px;min-height:46px;display:flex;align-items:center;justify-content:center;gap:4px}.lab .ck-ui-sec{width:100%;min-height:44px;display:flex;align-items:center;justify-content:center}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto;padding-top:4px}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-height:44px;display:flex;align-items:center;justify-content:center}.lab [hidden]{display:none !important}.lab .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}";
export const html = "<div class=\"lab\"><div class=\"top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\">① 防波堤</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\">② 海灘草</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\">③ 柵欄</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"靜音\">🔊</button></div><div class=\"stage\"><canvas data-cv aria-label=\"保護海灘和沙丘的互動實驗畫面\"></canvas></div><div class=\"deck\"><div class=\"card msg\" data-msg aria-live=\"polite\"></div><div class=\"card ctrl\" data-ctrl><div class=\"ctrl-top\"><p class=\"hint\" data-ctrl-hint hidden>先猜一猜，再動手試試看！</p><div class=\"ops\" data-ops></div><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const stageEl = root.querySelector('.stage');
  const cv = root.querySelector('[data-cv]');
  const c = cv.getContext('2d');
  const msgEl = root.querySelector('[data-msg]');
  const opsEl = root.querySelector('[data-ops]');
  const ctrlHintEl = root.querySelector('[data-ctrl-hint]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const muteBtn = root.querySelector('[data-mute]');
  const tabBtns = Array.from(root.querySelectorAll('[data-step]'));

  const FONT = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
  const STEPS = {
    1: {
      question: '海浪斜斜地打上岸，沙會怎樣？',
      answer: 'push',
      choices: [
        { id: 'push', label: '➡️ 被沿著海岸推走' },
        { id: 'stay', label: '⏸️ 留在原地' }
      ],
      rightMsg: '猜對了！海浪把沙沿著海岸推走了。',
      wrongMsg: '再看看！海浪把沙沿著海岸推走了。',
      found: '防波堤擋住了被推走的沙。',
      quote: '課本說：防波堤可以防止海浪將海灘上的沙推移沖走。'
    },
    2: {
      question: '沙丘種草，大風吹走的沙多還少？',
      answer: 'less',
      choices: [
        { id: 'less', label: '🌾 比較少' },
        { id: 'more', label: '💨 比較多' }
      ],
      rightMsg: '猜對了！有草的沙丘留住了比較多沙。',
      wrongMsg: '再看看！有草的沙丘留住了比較多沙。',
      found: '草的根抓住沙，葉子擋住風。',
      quote: '課本說：生長在沙丘上的草本植物有助於保護沙丘。'
    },
    3: {
      question: '平沙上架柵欄，颳風後會怎樣？',
      answer: 'pile',
      choices: [
        { id: 'pile', label: '⛰️ 沙堆起來' },
        { id: 'none', label: '🫥 什麼都沒有' }
      ],
      rightMsg: '猜對了！沙在柵欄旁邊堆起來了。',
      wrongMsg: '再看看！沙在柵欄旁邊堆起來了。',
      found: '久了就變成一座新的沙丘。',
      quote: '課本說：設置柵欄會讓沙聚集堆積起來，足以形成一座沙丘。'
    }
  };

  // Layout state updated by ResizeObserver
  let w = 640;
  let h = 400;
  let dpr = 1;
  let narrow = false;

  // Motion preference
  const rmq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let reduceMotion = Boolean(rmq && rmq.matches);
  if (rmq && rmq.addEventListener) {
    rmq.addEventListener('change', (e) => { reduceMotion = e.matches; }, { signal: ctx.signal });
  }

  // Audio wrapper with gentle Web Audio synthesis
  let localAudioCtx = null;
  let localMuted = Boolean(ctx.audio && ctx.audio.muted);
  function isMuted() {
    return ctx.audio && typeof ctx.audio.muted === 'boolean' ? ctx.audio.muted : localMuted;
  }
  function syncMuteUI() {
    const m = isMuted();
    muteBtn.textContent = m ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '靜音');
  }
  function getAC() {
    if (isMuted()) return null;
    try {
      if (ctx.audio && typeof ctx.audio.getContext === 'function') return ctx.audio.getContext();
      if (ctx.audio && ctx.audio.ctx) return ctx.audio.ctx;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!localAudioCtx) localAudioCtx = new AC();
      if (localAudioCtx.state === 'suspended') localAudioCtx.resume().catch(() => {});
      return localAudioCtx;
    } catch { return null; }
  }
  function playTone(f0, f1, dur, type, vol) {
    const ac = getAC();
    if (!ac) return;
    try {
      const t = ac.currentTime;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(f0, t);
      if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol || 0.12, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    } catch {}
  }
  function playNoise(dur, freq, q, vol) {
    const ac = getAC();
    if (!ac) return;
    try {
      const len = Math.max(1, Math.floor(ac.sampleRate * dur));
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = ac.createBufferSource();
      src.buffer = buf;
      const flt = ac.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(freq, ac.currentTime);
      flt.Q.setValueAtTime(q || 1.2, ac.currentTime);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.001, ac.currentTime);
      g.gain.linearRampToValueAtTime(vol || 0.08, ac.currentTime + dur * 0.25);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      src.connect(flt);
      flt.connect(g);
      g.connect(ac.destination);
      src.start();
    } catch {}
  }
  const sfx = {
    click: () => playTone(640, 320, 0.045, 'triangle', 0.09),
    pop: () => playTone(310, 560, 0.09, 'sine', 0.14),
    plant: () => playTone(460, 720, 0.075, 'sine', 0.11),
    ding: () => { playTone(880, 880, 0.18, 'sine', 0.12); playTone(1318, 1318, 0.26, 'sine', 0.09); },
    wave: () => playNoise(0.55, 580, 0.9, 0.085),
    wind: () => playNoise(0.75, 920, 1.5, 0.08)
  };

  // Simulation state
  const S = {
    step: 1,
    phase: 'guess',
    guess: null,
    // Step 1
    jetty: false,
    jettyFrac: 0.62,
    beachSand: 0.72,
    visBeach: 0.72,
    wavesNoJetty: 0,
    wavesWithJetty: 0,
    waveTimer: 0,
    // Step 2
    duneLeft: 0.86,
    duneRight: 0.86,
    visDuneL: 0.86,
    visDuneR: 0.86,
    s2Grass: [], // array of { u: -0.78..0.78, seed, hScale }
    s2WindCount: 0,
    // Step 3
    fence: false,
    fenceFrac: 0.56,
    newDune: 0,
    visNewDune: 0,
    s3Grass: [], // array of { u: -0.7..0.7, seed, hScale }
    s3WindNoFence: 0,
    s3WindFence: 0,
    // Shared animation
    windTimer: 0,
    time: 0,
    blinkTimer: 2.6,
    blinkAmt: 0,
    loganJoy: 0,
    demoQueue: [],
    demoClock: 0,
    drag: null,
    particles: [],
    sparkles: [],
    ripples: []
  };

  const TUFT_SLOTS = [-0.58, 0.0, 0.56, -0.30, 0.30, -0.76, 0.74, -0.14];
  const SAND_COLORS = ['#f7e1b2', '#eac780', '#dcb062', '#cf9f50'];

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rrect(x, y, rw, rh, rad) {
    const r = Math.min(rad, rw / 2, rh / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + rw - r, y);
    c.quadraticCurveTo(x + rw, y, x + rw, y + r);
    c.lineTo(x + rw, y + rh - r);
    c.quadraticCurveTo(x + rw, y + rh, x + rw - r, y + rh);
    c.lineTo(x + r, y + rh);
    c.quadraticCurveTo(x, y + rh, x, y + rh - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  function addSparkles(x, y, n) {
    if (reduceMotion) return;
    for (let i = 0; i < (n || 10); i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 28 + Math.random() * 58;
      S.sparkles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 16,
        life: 0.45 + Math.random() * 0.35,
        age: 0,
        size: 3 + Math.random() * 4,
        color: i % 2 === 0 ? '#ffe066' : '#ffffff'
      });
    }
  }

  function setGrassList(list, count) {
    const target = clamp(Math.round(Number(count) || 0), 0, 8);
    while (list.length > target) list.pop();
    while (list.length < target) {
      const idx = list.length;
      list.push({
        u: TUFT_SLOTS[idx % TUFT_SLOTS.length],
        seed: idx * 1.37 + 0.4,
        hScale: 0.85 + (idx % 3) * 0.14
      });
    }
  }

  function clearStepFX() {
    S.particles.length = 0;
    S.sparkles.length = 0;
    S.ripples.length = 0;
    S.waveTimer = 0;
    S.windTimer = 0;
    S.demoQueue.length = 0;
    S.demoClock = 0;
    S.drag = null;
  }

  function resetStep(stepNum) {
    clearStepFX();
    S.step = clamp(Math.round(Number(stepNum) || 1), 1, 3);
    S.phase = 'guess';
    S.guess = null;
    S.loganJoy = 0;
    if (S.step === 1) {
      S.jetty = false;
      S.jettyFrac = 0.62;
      S.beachSand = 0.72;
      S.visBeach = 0.72;
      S.wavesNoJetty = 0;
      S.wavesWithJetty = 0;
    } else if (S.step === 2) {
      S.duneLeft = 0.86;
      S.duneRight = 0.86;
      S.visDuneL = 0.86;
      S.visDuneR = 0.86;
      S.s2Grass = [];
      S.s2WindCount = 0;
    } else {
      S.fence = false;
      S.fenceFrac = 0.56;
      S.newDune = 0;
      S.visNewDune = 0;
      S.s3Grass = [];
      S.s3WindNoFence = 0;
      S.s3WindFence = 0;
    }
    renderUI();
    draw();
  }

  function switchStep(stepNum) {
    const n = clamp(Math.round(Number(stepNum) || 1), 1, 3);
    if (n === S.step) return;
    resetStep(n);
  }

  // Side-view coastal slope geometry shared by Steps 2 and 3
  function sideCoastGeom(baseY) {
    const seaY = baseY + h * 0.03;
    const bedY = h * 0.90;
    const beachTopX = w * 0.25;
    const seaFrac = clamp((bedY - seaY) / Math.max(1, bedY - baseY), 0.1, 0.95);
    const shoreX = beachTopX * (1 - Math.pow(1 - seaFrac, 1 / 1.5));
    return { baseY, seaY, bedY, beachTopX, shoreX };
  }

  function sideBeachY(x, cg) {
    if (x <= 0) return cg.bedY;
    if (x >= cg.beachTopX) return cg.baseY;
    const t = x / cg.beachTopX;
    const ease = 1 - Math.pow(1 - t, 1.5);
    return lerp(cg.bedY, cg.baseY, ease);
  }

  // Geometry helpers shared by draw + hit testing
  function s1ShoreBase() {
    return h * (0.67 - 0.28 * S.visBeach);
  }
  function s1ShoreY(x) {
    const base = s1ShoreBase();
    const waveTilt = ((x / w) - 0.5) * h * 0.035;
    if (!S.jetty) {
      return base + waveTilt;
    }
    const jx = S.jettyFrac * w;
    if (x <= jx) {
      const dist = (jx - x) / w;
      const fillet = Math.exp(-dist * dist / 0.09) * h * (0.04 + 0.08 * S.visBeach);
      return base + waveTilt - fillet;
    }
    const distR = (x - jx) / w;
    const scour = Math.exp(-distR * distR / 0.05) * h * 0.05;
    return base + waveTilt + scour;
  }
  function s1DockRect() {
    const dw = narrow ? 120 : 136;
    const dh = 46;
    return { x: w - dw - 10, y: h - dh - 10, w: dw, h: dh };
  }
  function s3DockRect() {
    const dw = narrow ? 112 : 128;
    const dh = 46;
    return { x: w - dw - 10, y: h - dh - 10, w: dw, h: dh };
  }
  function s2Geom() {
    const baseY = h * 0.72;
    const dw = narrow ? w * 0.16 : w * 0.155;
    const lx = narrow ? w * 0.46 : w * 0.43;
    const rx = narrow ? w * 0.80 : w * 0.76;
    const maxH = h * 0.34;
    return { baseY, dw, lx, rx, maxH };
  }
  function duneProfile(x, cx, dw, level, maxH) {
    const u = (x - cx) / dw;
    if (Math.abs(u) >= 1.15) return 0;
    const norm = Math.cos(clamp(u / 1.15, -1, 1) * Math.PI * 0.5);
    return Math.pow(norm, 1.55) * level * maxH;
  }
  function s3Geom() {
    const baseY = h * 0.72;
    const fx = S.fenceFrac * w;
    const maxH = h * 0.19;
    const hw = w * 0.23;
    return { baseY, fx, maxH, hw };
  }
  // Ensure fence slats and top cross-rail stay visible above a full-grown dune
  function s3FenceHeight() {
    return s3Geom().maxH + (narrow ? 24 : 28);
  }
  function s3DuneHeightAt(x) {
    const { fx, maxH, hw } = s3Geom();
    if (S.visNewDune <= 0.001) return 0;
    const dx = x - fx;
    const span = dx < 0 ? hw * 0.85 : hw * 1.15;
    const t = dx / span;
    if (Math.abs(t) >= 1.2) return 0;
    return Math.pow(Math.cos(clamp(t / 1.2, -1, 1) * Math.PI * 0.5), 1.6) * S.visNewDune * maxH;
  }

  function loganAnchor() {
    if (S.step === 1) return { x: narrow ? 38 : 54, y: h - 10, s: narrow ? 0.62 : 0.82 };
    const baseY = S.step === 2 ? s2Geom().baseY : s3Geom().baseY;
    const cg = sideCoastGeom(baseY);
    const lx = narrow ? w * 0.235 : w * 0.23;
    return { x: lx, y: sideBeachY(lx, cg) + 2, s: narrow ? 0.48 : 0.72 };
  }

  // Action triggers
  function spawnWaveParticles() {
    const jx = S.jettyFrac * w;
    const count = S.jetty ? 58 : 54;
    for (let i = 0; i < count; i++) {
      const px = S.jetty
        ? (0.04 + Math.random() * (S.jettyFrac - 0.08)) * w
        : (0.04 + Math.random() * 0.84) * w;
      const py = s1ShoreY(px) + (Math.random() - 0.25) * 26;
      S.particles.push({
        kind: 'wave',
        x: px,
        y: py,
        vx: 72 + Math.random() * 58,
        vy: 14 + Math.random() * 18,
        r: 2.2 + Math.random() * 2.2,
        c: SAND_COLORS[i % SAND_COLORS.length],
        age: 0,
        life: 1.15 + Math.random() * 0.7,
        stopped: false
      });
    }
    if (S.jetty) {
      addSparkles(jx - 16, s1ShoreY(jx - 14), 6);
    }
  }

  function triggerWave(fromUser) {
    if (S.step !== 1) return;
    S.waveTimer = 1.6;
    if (fromUser) sfx.wave();
    if (S.jetty) {
      S.beachSand = clamp(S.beachSand + 0.08, 0.18, 0.96);
      S.wavesWithJetty++;
      if (S.phase === 'do' && S.wavesWithJetty >= 1) {
        finishStep();
      }
    } else {
      S.beachSand = clamp(S.beachSand - 0.14, 0.18, 0.96);
      S.wavesNoJetty++;
    }
    spawnWaveParticles();
    renderUI();
  }

  function spawnStep2WindParticles() {
    const g = s2Geom();
    const hasGrass = S.s2Grass.length;
    const rightFactor = hasGrass === 0 ? 1 : Math.max(0.12, 1 - 0.88 * Math.min(hasGrass / 5, 1));
    for (let i = 0; i < 42; i++) {
      const px = g.lx + (Math.random() - 0.5) * g.dw * 0.95;
      const py = g.baseY - duneProfile(px, g.lx, g.dw, S.visDuneL, g.maxH) + Math.random() * 8;
      S.particles.push({
        kind: 'wind',
        x: px, y: py,
        vx: 150 + Math.random() * 110,
        vy: -28 - Math.random() * 34,
        r: 2.2 + Math.random() * 2.1,
        c: SAND_COLORS[i % SAND_COLORS.length],
        age: 0,
        life: 0.75 + Math.random() * 0.65
      });
    }
    const rightCount = Math.max(4, Math.round(42 * rightFactor));
    for (let i = 0; i < rightCount; i++) {
      const px = g.rx + (Math.random() - 0.5) * g.dw * 0.95;
      const py = g.baseY - duneProfile(px, g.rx, g.dw, S.visDuneR, g.maxH) + Math.random() * 8;
      S.particles.push({
        kind: 'wind',
        x: px, y: py,
        vx: 135 + Math.random() * 100,
        vy: -20 - Math.random() * 28,
        r: 2.0 + Math.random() * 1.9,
        c: SAND_COLORS[i % SAND_COLORS.length],
        age: 0,
        life: 0.6 + Math.random() * 0.5
      });
    }
  }

  function spawnStep3WindParticles() {
    const { baseY, fx } = s3Geom();
    for (let i = 0; i < 58; i++) {
      const px = Math.random() * fx * 0.9;
      const py = baseY - 3 - Math.random() * 44;
      const willStop = S.fence && Math.random() < 0.84;
      S.particles.push({
        kind: 'fenceWind',
        x: px,
        y: py,
        vx: 155 + Math.random() * 95,
        vy: -12 + Math.random() * 16,
        r: 2.1 + Math.random() * 2.0,
        c: SAND_COLORS[i % SAND_COLORS.length],
        age: 0,
        life: 0.9 + Math.random() * 0.6,
        willStop,
        stopX: fx + (Math.random() - 0.42) * 44,
        stopped: false
      });
    }
  }

  function triggerWind(fromUser) {
    if (S.step === 2) {
      S.windTimer = 1.4;
      if (fromUser) sfx.wind();
      const grassCount = S.s2Grass.length;
      const factor = grassCount === 0 ? 1 : Math.max(0.12, 1 - 0.88 * Math.min(grassCount / 5, 1));
      const baseLoss = 0.20;
      S.duneLeft = clamp(S.duneLeft - baseLoss, 0.18, 1);
      S.duneRight = clamp(S.duneRight - baseLoss * factor, 0.18, 1);
      S.s2WindCount++;
      spawnStep2WindParticles();
      if (S.phase === 'do' && grassCount > 0) {
        finishStep();
      }
      renderUI();
    } else if (S.step === 3) {
      S.windTimer = 1.3;
      if (fromUser) sfx.wind();
      if (S.fence) {
        S.newDune = clamp(S.newDune + 0.24, 0, 1);
        S.s3WindFence++;
        const { fx, baseY, maxH } = s3Geom();
        addSparkles(fx, baseY - S.newDune * maxH - 10, 6);
        if (S.phase === 'do' && S.newDune >= 0.48) {
          finishStep();
        }
      } else {
        S.newDune = 0;
        S.s3WindNoFence++;
      }
      spawnStep3WindParticles();
      renderUI();
    }
  }

  function placeJetty(frac, withSfx) {
    S.jetty = true;
    S.jettyFrac = clamp(frac !== undefined ? frac : 0.62, 0.34, 0.78);
    if (withSfx) {
      sfx.pop();
      const jx = S.jettyFrac * w;
      const sy = s1ShoreY(jx);
      S.ripples.push({ x: jx, y: sy, r: 8, maxR: 48, age: 0, life: 0.55 });
      addSparkles(jx, sy, 8);
    }
    renderUI();
  }

  function placeFence(frac, withSfx) {
    S.fence = true;
    S.fenceFrac = clamp(frac !== undefined ? frac : 0.56, 0.36, 0.76);
    if (withSfx) {
      sfx.pop();
      const { fx, baseY } = s3Geom();
      addSparkles(fx, baseY - 22, 8);
    }
    renderUI();
  }

  function plantGrassAt(u, list, withSfx) {
    if (list.length >= 8) return false;
    let nu = clamp(u, -0.78, 0.78);
    for (let k = 0; k < 5; k++) {
      if (list.some((g) => Math.abs(g.u - nu) < 0.11)) {
        nu = clamp(nu + (k % 2 === 0 ? 0.13 : -0.17), -0.78, 0.78);
      }
    }
    list.push({ u: nu, seed: Math.random() * 6.28, hScale: 0.85 + Math.random() * 0.3 });
    if (withSfx) sfx.plant();
    if (S.step === 2) {
      const g = s2Geom();
      const px = g.rx + nu * g.dw;
      const py = g.baseY - duneProfile(px, g.rx, g.dw, S.visDuneR, g.maxH);
      addSparkles(px, py - 8, 5);
    } else if (S.step === 3) {
      const g = s3Geom();
      const px = g.fx + nu * g.hw * 0.75;
      const py = g.baseY - s3DuneHeightAt(px);
      addSparkles(px, py - 8, 5);
    }
    renderUI();
    return true;
  }

  function finishStep() {
    S.phase = 'result';
    const ok = S.guess === STEPS[S.step].answer;
    if (ok) {
      S.loganJoy = 2.4;
      sfx.ding();
      const lg = loganAnchor();
      addSparkles(lg.x, lg.y - 52 * lg.s, 14);
    }
    renderUI();
  }

  function startDemo() {
    if (S.phase === 'guess') return;
    S.demoQueue.length = 0;
    S.demoClock = 0;
    const queue = [];
    if (S.step === 1) {
      if (!S.jetty && S.wavesNoJetty === 0) {
        queue.push({ t: 0.0, fn: () => triggerWave(true) });
        queue.push({ t: 1.5, fn: () => placeJetty(0.62, true) });
        queue.push({ t: 2.2, fn: () => triggerWave(true) });
      } else if (!S.jetty) {
        queue.push({ t: 0.0, fn: () => placeJetty(0.62, true) });
        queue.push({ t: 0.7, fn: () => triggerWave(true) });
      } else {
        queue.push({ t: 0.0, fn: () => triggerWave(true) });
      }
    } else if (S.step === 2) {
      let t = 0;
      const need = Math.max(0, 6 - S.s2Grass.length);
      for (let i = 0; i < need; i++) {
        const slot = TUFT_SLOTS[(S.s2Grass.length + i) % TUFT_SLOTS.length];
        queue.push({ t, fn: () => plantGrassAt(slot, S.s2Grass, true) });
        t += 0.14;
      }
      queue.push({ t: t + 0.35, fn: () => triggerWind(true) });
    } else {
      let t = 0;
      if (!S.fence) {
        queue.push({ t: 0.0, fn: () => placeFence(0.56, true) });
        t = 0.55;
      }
      const gusts = S.newDune >= 0.72 ? 1 : (S.newDune >= 0.48 ? 2 : 3);
      for (let i = 0; i < gusts; i++) {
        queue.push({ t, fn: () => triggerWind(true) });
        t += 0.95;
      }
    }
    S.demoQueue = queue;
  }

  function hookRun() {
    if (S.step === 1) {
      triggerWave(false);
    } else if (S.step === 2) {
      triggerWind(false);
    } else {
      triggerWind(false);
    }
    draw();
  }

  function renderUI() {
    const info = STEPS[S.step];
    tabBtns.forEach((btn) => {
      const active = Number(btn.dataset.step) === S.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    prevBtn.disabled = S.step <= 1;
    nextBtn.disabled = S.step >= 3;
    syncMuteUI();

    msgEl.innerHTML = '';
    if (S.phase === 'guess') {
      const p = document.createElement('p');
      p.className = 'prompt';
      p.textContent = info.question;
      const box = document.createElement('div');
      box.className = 'choices';
      info.choices.forEach((ch) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (S.guess === ch.id ? ' is-selected' : '');
        b.textContent = ch.label;
        b.addEventListener('click', () => {
          S.guess = ch.id;
          sfx.click();
          if (ch.id === info.answer) {
            const lg = loganAnchor();
            addSparkles(lg.x, lg.y - 52 * lg.s, 7);
          }
          S.phase = 'do';
          renderUI();
          draw();
        }, { signal: ctx.signal });
        box.appendChild(b);
      });
      msgEl.appendChild(p);
      msgEl.appendChild(box);
    } else if (S.phase === 'do') {
      const p = document.createElement('p');
      p.className = 'prompt';
      const sub = document.createElement('p');
      sub.className = 'sub';
      if (S.step === 1) {
        if (!S.jetty && S.wavesNoJetty === 0) {
          p.textContent = '先按「海浪來了 🌊」觀察看看！';
          sub.textContent = '看沙灘怎麼變化。';
        } else if (!S.jetty) {
          p.textContent = '沙被推走了！把防波堤拖到海灘上。';
          sub.textContent = '點右下的「防波堤」也能放上去。';
        } else {
          p.textContent = '再按「海浪來了 🌊」看看變化！';
          sub.textContent = '注意防波堤左邊的沙。';
        }
      } else if (S.step === 2) {
        if (S.s2Grass.length === 0) {
          p.textContent = '點右邊的沙丘，種幾叢海灘草！';
          sub.textContent = '看看根怎麼抓住沙。';
        } else {
          p.textContent = '按「颳大風 💨」比較兩座沙丘！';
          sub.textContent = '還想種草也可以繼續點。';
        }
      } else {
        if (!S.fence && S.s3WindNoFence === 0) {
          p.textContent = '把柵欄拖到沙地中間試試看！';
          sub.textContent = '也可以先按「颳風 💨」看看。';
        } else if (!S.fence) {
          p.textContent = '沙被吹走了！把柵欄拖到中間。';
          sub.textContent = '點右下的「柵欄」也能放上去。';
        } else if (S.newDune === 0) {
          p.textContent = '多按幾次「颳風 💨」，看沙怎麼堆！';
          sub.textContent = '觀察柵欄前後的變化。';
        } else {
          p.textContent = '沙堆起來了！再按「颳風 💨」長高。';
          sub.textContent = '亮起的「種海灘草」可以加在上面。';
        }
      }
      msgEl.appendChild(p);
      msgEl.appendChild(sub);
    } else {
      const p = document.createElement('p');
      p.className = 'prompt';
      p.textContent = S.guess === info.answer ? info.rightMsg : info.wrongMsg;
      const sub = document.createElement('p');
      sub.className = 'sub';
      sub.textContent = info.found;
      const q = document.createElement('p');
      q.className = 'quote';
      q.textContent = info.quote;
      msgEl.appendChild(p);
      msgEl.appendChild(sub);
      msgEl.appendChild(q);
    }

    opsEl.innerHTML = '';
    if (S.phase === 'guess') {
      ctrlHintEl.hidden = false;
      opsEl.hidden = true;
      retryBtn.hidden = true;
    } else {
      ctrlHintEl.hidden = true;
      opsEl.hidden = false;
      retryBtn.hidden = false;

      if (S.step === 1) {
        addOpBtn('海浪來了 🌊', S.waveTimer > 0.1, () => triggerWave(true));
      } else if (S.step === 2) {
        addOpBtn('颳大風 💨', S.windTimer > 0.1, () => triggerWind(true));
      } else {
        addOpBtn('颳風 💨', S.windTimer > 0.1, () => triggerWind(true));
        const gBtn = addOpBtn('種海灘草 🌾', S.s3Grass.length > 0, () => {
          const slot = TUFT_SLOTS[S.s3Grass.length % TUFT_SLOTS.length];
          plantGrassAt(slot, S.s3Grass, true);
        });
        gBtn.disabled = S.newDune < 0.24 || S.s3Grass.length >= 8;
      }
      addOpBtn('示範', S.demoQueue.length > 0, () => { sfx.click(); startDemo(); });
    }
  }

  function addOpBtn(label, isOn, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ck-ui-op' + (isOn ? ' is-on' : '');
    b.textContent = label;
    b.addEventListener('click', onClick, { signal: ctx.signal });
    opsEl.appendChild(b);
    return b;
  }

  // Drawing primitives for storybook Cape Cod world
  function drawSkyAndClouds(horizonY) {
    const sky = c.createLinearGradient(0, 0, 0, horizonY);
    sky.addColorStop(0, '#7cc0e6');
    sky.addColorStop(0.62, '#b6dff2');
    sky.addColorStop(1, '#f4ebd4');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, horizonY + 2);

    const sx = w * 0.30;
    const sy = horizonY * 0.42;
    const glow = c.createRadialGradient(sx, sy, 4, sx, sy, narrow ? 42 : 58);
    glow.addColorStop(0, 'rgba(255,248,200,0.95)');
    glow.addColorStop(0.45, 'rgba(255,235,165,0.45)');
    glow.addColorStop(1, 'rgba(255,235,165,0)');
    c.fillStyle = glow;
    c.beginPath();
    c.arc(sx, sy, narrow ? 42 : 58, 0, Math.PI * 2);
    c.fill();

    const drift = (S.time * 8) % (w + 160);
    drawCloud(((w * 0.45 + drift) % (w + 140)) - 70, horizonY * 0.34, narrow ? 0.68 : 0.9);
    drawCloud(((w * 0.14 + drift * 0.6) % (w + 140)) - 70, horizonY * 0.56, narrow ? 0.52 : 0.72);
    if (!narrow) {
      drawCloud(((w * 0.72 + drift * 0.45) % (w + 140)) - 70, horizonY * 0.28, 0.78);
    }

    const birdCount = narrow ? 2 : 3;
    for (let i = 0; i < birdCount; i++) {
      const bx = ((w * (0.28 + i * 0.19) + S.time * (12 + i * 3)) % (w + 80)) - 40;
      const by = horizonY * (0.24 + (i % 2) * 0.22) + Math.sin(S.time * 2.1 + i * 2) * 4;
      const flap = Math.sin(S.time * 5.2 + i * 1.9) * 4.5;
      c.strokeStyle = '#3b4e57';
      c.lineWidth = 2;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(bx - 11, by + flap);
      c.quadraticCurveTo(bx - 5, by - 5, bx, by + 1);
      c.quadraticCurveTo(bx + 5, by - 5, bx + 11, by + flap);
      c.stroke();
    }
  }

  function drawCloud(x, y, s) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.fillStyle = 'rgba(210, 232, 242, 0.9)';
    c.beginPath();
    c.ellipse(0, 6, 32, 11, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255, 253, 248, 0.96)';
    c.beginPath();
    c.arc(-16, 1, 13, 0, Math.PI * 2);
    c.arc(0, -5, 17, 0, Math.PI * 2);
    c.arc(17, 1, 12, 0, Math.PI * 2);
    c.ellipse(0, 3, 26, 9, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawLighthouse(x, baseY, s) {
    c.save();
    c.translate(x, baseY);
    c.scale(s, s);
    c.fillStyle = '#6c9c59';
    c.beginPath();
    c.moveTo(-46, 4);
    c.quadraticCurveTo(-18, -16, 10, -14);
    c.quadraticCurveTo(38, -12, 52, 4);
    c.closePath();
    c.fill();
    c.fillStyle = '#f8f2e4';
    c.fillRect(10, -28, 22, 16);
    c.fillStyle = '#b45344';
    c.beginPath();
    c.moveTo(7, -28);
    c.lineTo(21, -38);
    c.lineTo(35, -28);
    c.closePath();
    c.fill();
    const beam = 0.22 + 0.14 * Math.sin(S.time * 2.2);
    const bg = c.createRadialGradient(-2, -68, 2, -2, -68, 38);
    bg.addColorStop(0, `rgba(255,244,170,${beam})`);
    bg.addColorStop(1, 'rgba(255,244,170,0)');
    c.fillStyle = bg;
    c.beginPath();
    c.arc(-2, -68, 38, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#fbfaf5';
    c.beginPath();
    c.moveTo(-12, -12);
    c.lineTo(-8, -60);
    c.lineTo(5, -60);
    c.lineTo(9, -12);
    c.closePath();
    c.fill();
    c.fillStyle = '#cc483c';
    c.beginPath();
    c.moveTo(-10.5, -28);
    c.lineTo(-9.3, -44);
    c.lineTo(6.3, -44);
    c.lineTo(7.5, -28);
    c.closePath();
    c.fill();
    c.fillStyle = '#2d434a';
    c.fillRect(-10, -64, 17, 4);
    c.fillStyle = '#ffe588';
    c.fillRect(-7, -73, 11, 9);
    c.fillStyle = '#b93c32';
    c.beginPath();
    c.moveTo(-10, -73);
    c.lineTo(-1.5, -84);
    c.lineTo(7, -73);
    c.closePath();
    c.fill();
    c.strokeStyle = 'rgba(50,42,36,0.28)';
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(-12, -12);
    c.lineTo(-8, -60);
    c.lineTo(5, -60);
    c.lineTo(9, -12);
    c.stroke();
    c.restore();
  }

  // Draw sand cutaway rising smoothly from the left seabed up to the dry beach plateau
  function drawSideCoastCutaway(cg) {
    c.save();
    c.beginPath();
    c.moveTo(0, h);
    c.lineTo(0, cg.bedY);
    for (let x = 0; x <= cg.beachTopX; x += 4) {
      c.lineTo(x, sideBeachY(x, cg));
    }
    c.lineTo(w, cg.baseY);
    c.lineTo(w, h);
    c.closePath();
    const cutGrad = c.createLinearGradient(0, cg.baseY, 0, h);
    cutGrad.addColorStop(0, '#dfb571');
    cutGrad.addColorStop(0.38, '#cc9d56');
    cutGrad.addColorStop(1, '#b68541');
    c.fillStyle = cutGrad;
    c.fill();

    // Sunlit sandy top rim along the dry beach surface
    c.beginPath();
    for (let x = Math.max(0, cg.shoreX - 4); x <= cg.beachTopX; x += 4) {
      const y = sideBeachY(x, cg);
      if (x === Math.max(0, cg.shoreX - 4)) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.lineTo(w, cg.baseY);
    c.lineTo(w, cg.baseY + 8);
    for (let x = cg.beachTopX; x >= Math.max(0, cg.shoreX - 4); x -= 4) {
      c.lineTo(x, sideBeachY(x, cg) + 8);
    }
    c.closePath();
    c.fillStyle = '#f1d494';
    c.fill();

    // Subtle darker wet sand strip where waves wash onto the slope
    c.beginPath();
    const wetStart = Math.max(0, cg.shoreX - 24);
    const wetEnd = Math.min(cg.beachTopX, cg.shoreX + 22);
    for (let x = wetStart; x <= wetEnd; x += 3) {
      const y = sideBeachY(x, cg);
      if (x === wetStart) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    for (let x = wetEnd; x >= wetStart; x -= 3) {
      c.lineTo(x, sideBeachY(x, cg) + 6);
    }
    c.closePath();
    c.fillStyle = 'rgba(182, 134, 66, 0.55)';
    c.fill();

    // Soil speckles kept safely below the beach slope surface
    c.fillStyle = 'rgba(92,62,28,0.22)';
    for (let i = 0; i < 38; i++) {
      const px = (i * 49 + 14) % w;
      const topY = sideBeachY(px, cg) + 12;
      if (topY >= h - 6) continue;
      const py = topY + ((i * 23) % Math.max(8, h - topY - 6));
      c.beginPath();
      c.arc(px, py, 1.5, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  // Draw seawater extending from left edge with horizontal surface covering the sand slope
  function drawSideOcean(cg) {
    c.save();
    const swash = Math.sin(S.time * 1.9) * (narrow ? 3.5 : 6);
    const reachX = clamp(cg.shoreX + Math.max(0, swash), 0, cg.beachTopX - 4);
    const surfY = cg.seaY;

    // Translucent water wedge so the underlying sandy slope remains clearly visible
    c.beginPath();
    c.moveTo(0, surfY);
    c.lineTo(cg.shoreX, surfY);
    for (let x = cg.shoreX; x >= 0; x -= 4) {
      c.lineTo(x, sideBeachY(x, cg) + 0.5);
    }
    c.closePath();
    const seaGrad = c.createLinearGradient(0, cg.bedY, cg.shoreX, surfY);
    seaGrad.addColorStop(0, 'rgba(22, 114, 152, 0.90)');
    seaGrad.addColorStop(0.55, 'rgba(46, 156, 186, 0.80)');
    seaGrad.addColorStop(1, 'rgba(116, 210, 224, 0.62)');
    c.fillStyle = seaGrad;
    c.fill();

    // Soft wave glints inside water
    c.strokeStyle = 'rgba(255,255,255,0.28)';
    c.lineWidth = 1.8;
    c.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const gx = ((i * 28 + S.time * 12) % Math.max(24, cg.shoreX - 18)) + 6;
      const gy = surfY + 10 + i * ((cg.bedY - surfY) * 0.24);
      if (gy < sideBeachY(gx + 14, cg) - 4) {
        c.beginPath();
        c.moveTo(gx, gy);
        c.lineTo(gx + 14, gy);
        c.stroke();
      }
    }

    // Crisp horizontal sea surface with delicate white foam line lapping the slope
    c.strokeStyle = 'rgba(255,255,255,0.88)';
    c.lineWidth = 2.8;
    c.lineCap = 'round';
    c.beginPath();
    for (let x = 0; x <= cg.shoreX; x += 6) {
      const wy = surfY + Math.sin(S.time * 2.4 + x * 0.09) * 1.1;
      if (x === 0) c.moveTo(x, wy);
      else c.lineTo(x, wy);
    }
    c.stroke();

    // Soft white swash foam hugging the meeting slope
    const foamStart = Math.max(0, cg.shoreX - 10);
    const foamEnd = Math.min(cg.beachTopX, reachX + (narrow ? 6 : 10));
    c.strokeStyle = 'rgba(255,255,255,0.84)';
    c.lineWidth = 3.2;
    c.beginPath();
    for (let x = foamStart; x <= foamEnd; x += 3) {
      const fy = sideBeachY(x, cg) - 0.5;
      if (x === foamStart) c.moveTo(x, fy);
      else c.lineTo(x, fy);
    }
    c.stroke();
    c.restore();
  }

  function drawLogan(x, footY, s) {
    const joy = S.loganJoy > 0;
    const windLean = S.windTimer > 0 && S.step !== 1 ? 0.08 + Math.sin(S.time * 18) * 0.025 : 0;
    const bob = joy ? Math.abs(Math.sin(S.time * 10)) * 5 : Math.sin(S.time * 2.4) * 1.4;
    c.save();
    c.translate(x, footY - bob);
    c.scale(s, s);
    c.rotate(windLean);
    c.fillStyle = 'rgba(70,52,28,0.22)';
    c.beginPath();
    c.ellipse(0, bob, 20, 6, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#f2c6a0';
    c.fillRect(-11, -20, 8, 15);
    c.fillRect(3, -20, 8, 15);
    c.fillStyle = '#ffffff';
    rrect(-14, -8, 13, 8, 4); c.fill();
    rrect(2, -8, 13, 8, 4); c.fill();
    c.fillStyle = '#d9483b';
    c.fillRect(-13, -4, 11, 2.5);
    c.fillRect(3, -4, 11, 2.5);
    c.fillStyle = '#3368a6';
    rrect(-14, -34, 28, 17, 5); c.fill();
    c.fillStyle = '#265285';
    c.fillRect(-1, -27, 2, 10);
    c.strokeStyle = '#f2c6a0';
    c.lineWidth = 7;
    c.lineCap = 'round';
    c.beginPath();
    if (joy) {
      c.moveTo(-14, -49); c.lineTo(-24, -63);
      c.moveTo(14, -49); c.lineTo(25, -62);
    } else {
      c.moveTo(-14, -49); c.lineTo(-21, -36);
      c.moveTo(14, -49); c.lineTo(23, -41 + Math.sin(S.time * 2.5) * 2);
    }
    c.stroke();
    c.fillStyle = '#e04f43';
    rrect(-15, -55, 30, 24, 7); c.fill();
    c.fillStyle = '#c43e33';
    c.beginPath();
    c.arc(0, -55, 7, 0, Math.PI);
    c.fill();
    c.fillStyle = '#fbe8e4';
    c.beginPath();
    c.arc(0, -55, 4.5, 0, Math.PI);
    c.fill();
    const headGrad = c.createRadialGradient(-5, -78, 4, 0, -73, 24);
    headGrad.addColorStop(0, '#fae0c6');
    headGrad.addColorStop(1, '#eec098');
    c.fillStyle = headGrad;
    c.beginPath();
    c.arc(0, -74, 21, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#4a3525';
    c.lineWidth = 1.6;
    c.stroke();
    c.fillStyle = '#4f3524';
    c.beginPath();
    c.arc(-16, -77, 7, 0, Math.PI * 2);
    c.arc(16, -77, 6.5, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(242,132,118,0.45)';
    c.beginPath();
    c.ellipse(-10, -68, 4.5, 2.8, 0, 0, Math.PI * 2);
    c.ellipse(11, -68, 4.5, 2.8, 0, 0, Math.PI * 2);
    c.fill();
    const eyeY = -74;
    if (S.blinkAmt > 0.65) {
      c.strokeStyle = '#332419';
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(-9, eyeY); c.lineTo(-3, eyeY);
      c.moveTo(5, eyeY); c.lineTo(11, eyeY);
      c.stroke();
    } else {
      c.fillStyle = '#2d2017';
      c.beginPath();
      c.ellipse(-5.5, eyeY, 2.7, 3.4, 0, 0, Math.PI * 2);
      c.ellipse(8.5, eyeY, 2.7, 3.4, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(-4.7, eyeY - 1.2, 1.1, 0, Math.PI * 2);
      c.arc(9.3, eyeY - 1.2, 1.1, 0, Math.PI * 2);
      c.fill();
    }
    c.strokeStyle = '#703d2d';
    c.lineWidth = 2;
    c.beginPath();
    if (joy) {
      c.arc(1.5, -67, 5.5, 0.1, Math.PI - 0.1);
      c.fillStyle = '#d96b61';
      c.fill();
    } else if (S.windTimer > 0 && S.step !== 1) {
      c.arc(2, -64, 3, 0, Math.PI * 2);
    } else {
      c.arc(1.5, -68, 4.5, 0.25, Math.PI - 0.25);
    }
    c.stroke();
    c.fillStyle = '#2f5d96';
    c.beginPath();
    c.ellipse(12, -83, 18, 5, 0.12, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#e04f43';
    c.beginPath();
    c.arc(0, -81, 20, Math.PI, 0);
    c.quadraticCurveTo(0, -76, -20, -81);
    c.closePath();
    c.fill();
    c.strokeStyle = '#4a3525';
    c.lineWidth = 1.5;
    c.stroke();
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(0, -101, 2.5, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawHourglassIcon(cx, cy, level, sz) {
    const hw = sz * 0.42;
    const hh = sz * 0.56;
    const lv = clamp(level, 0, 1);
    const topSand = clamp(1 - lv, 0, 1);
    c.save();
    c.translate(cx, cy);
    c.fillStyle = 'rgba(225,244,248,0.85)';
    c.beginPath();
    c.moveTo(-hw, -hh);
    c.lineTo(hw, -hh);
    c.quadraticCurveTo(hw, -hh * 0.1, 2, 0);
    c.quadraticCurveTo(hw, hh * 0.1, hw, hh);
    c.lineTo(-hw, hh);
    c.quadraticCurveTo(-hw, hh * 0.1, -2, 0);
    c.quadraticCurveTo(-hw, -hh * 0.1, -hw, -hh);
    c.closePath();
    c.fill();

    if (lv > 0.01) {
      const sh = hh * 0.88 * lv;
      c.save();
      c.beginPath();
      c.moveTo(-hw + 1.5, hh - 1.5);
      c.lineTo(hw - 1.5, hh - 1.5);
      c.quadraticCurveTo(hw - 1.5, hh * 0.12, 1, 1);
      c.quadraticCurveTo(-hw + 1.5, hh * 0.12, -hw + 1.5, hh - 1.5);
      c.closePath();
      c.clip();
      const sg = c.createLinearGradient(0, hh - sh, 0, hh);
      sg.addColorStop(0, '#f3c86d');
      sg.addColorStop(1, '#d39b43');
      c.fillStyle = sg;
      c.fillRect(-hw, hh - sh, hw * 2, sh + 2);
      c.restore();
    }
    if (topSand > 0.05 && lv < 0.96) {
      c.fillStyle = 'rgba(235,190,95,0.45)';
      c.beginPath();
      c.arc(0, -hh * 0.25, 2.2, 0, Math.PI * 2);
      c.fill();
    }
    c.strokeStyle = '#5a7378';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-hw, -hh);
    c.lineTo(hw, -hh);
    c.quadraticCurveTo(hw, -hh * 0.1, 2, 0);
    c.quadraticCurveTo(hw, hh * 0.1, hw, hh);
    c.lineTo(-hw, hh);
    c.quadraticCurveTo(-hw, hh * 0.1, -2, 0);
    c.quadraticCurveTo(-hw, -hh * 0.1, -hw, -hh);
    c.closePath();
    c.stroke();
    c.fillStyle = '#8b5e34';
    rrect(-hw - 3, -hh - 4, (hw + 3) * 2, 5, 2); c.fill();
    rrect(-hw - 3, hh - 1, (hw + 3) * 2, 5, 2); c.fill();
    c.restore();
  }

  function drawSandBadge() {
    if (S.step === 2) {
      const bw = 132;
      const bh = 86;
      const bx = w - bw - 8;
      const by = 8;
      c.fillStyle = 'rgba(255,255,255,0.92)';
      rrect(bx, by, bw, bh, 12); c.fill();
      c.strokeStyle = '#b9d4d8';
      c.lineWidth = 1.5;
      c.stroke();
      c.fillStyle = '#1f3436';
      c.font = `700 15px ${FONT}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('留下的沙', bx + bw / 2, by + 16);
      drawHourglassIcon(bx + 34, by + 47, S.visDuneL, 28);
      drawHourglassIcon(bx + 98, by + 47, S.visDuneR, 28);
      c.fillStyle = '#4c6164';
      c.font = `700 15px ${FONT}`;
      c.fillText('沒草', bx + 34, by + 75);
      c.fillText('有草', bx + 98, by + 75);
    } else {
      const bw = 96;
      const bh = 74;
      const bx = w - bw - 8;
      const by = 8;
      const val = S.step === 1 ? S.visBeach : S.visNewDune;
      c.fillStyle = 'rgba(255,255,255,0.92)';
      rrect(bx, by, bw, bh, 12); c.fill();
      c.strokeStyle = '#b9d4d8';
      c.lineWidth = 1.5;
      c.stroke();
      c.fillStyle = '#1f3436';
      c.font = `700 15px ${FONT}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('留下的沙', bx + bw / 2, by + 16);
      drawHourglassIcon(bx + bw / 2, by + 47, val, 32);
    }
  }

  function drawJettyGraphic(x, topY, botY, scaleX) {
    const count = 9;
    const stepY = (botY - topY) / (count - 1);
    c.save();
    c.strokeStyle = 'rgba(255,255,255,0.72)';
    c.lineWidth = 4;
    c.lineCap = 'round';
    const fEnd = topY + (botY - topY) * 0.65;
    c.beginPath();
    c.moveTo(x - 18 * scaleX, topY + 2);
    for (let y = topY + 6; y <= fEnd; y += 12) {
      c.lineTo(x - (16 + Math.sin(S.time * 4 + y * 0.1) * 3) * scaleX, y);
    }
    c.stroke();
    for (let i = 0; i < count; i++) {
      const ry = topY + i * stepY;
      const offX = ((i * 19) % 7 - 3) * 1.1;
      const rw = (16 + (i % 3) * 2.5) * scaleX;
      const rh = 11 + (i % 2) * 3;
      c.fillStyle = 'rgba(34,54,58,0.22)';
      c.beginPath();
      c.ellipse(x + offX + 4, ry + 5, rw, rh * 0.85, 0, 0, Math.PI * 2);
      c.fill();
      const rg = c.createRadialGradient(x + offX - 4, ry - 3, 2, x + offX, ry, rw * 1.2);
      rg.addColorStop(0, '#c2cbcf');
      rg.addColorStop(0.55, '#869297');
      rg.addColorStop(1, '#556066');
      c.fillStyle = rg;
      c.beginPath();
      c.ellipse(x + offX, ry, rw, rh, (i % 2 === 0 ? 0.15 : -0.18), 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = 'rgba(42,50,54,0.45)';
      c.lineWidth = 1.2;
      c.stroke();
    }
    c.restore();
  }

  // Tall weathered wooden fence with upper rail and pointed slat tips kept above full dune crest
  function drawFenceGraphic(fx, baseY, scX, height) {
    c.save();
    c.translate(fx, baseY);
    const rw = 62 * scX;
    // Upper rail sits near the slat tops so it remains exposed above maximum dune height
    const topRailY = -height + 12;
    const lowRailY = -height * 0.44;
    c.fillStyle = '#8b623b';
    c.fillRect(-rw / 2, topRailY, rw, 5);
    c.fillRect(-rw / 2, lowRailY, rw, 5);
    const slatXs = [-26, -15.6, -5.2, 5.2, 15.6, 26];
    for (let i = 0; i < slatXs.length; i++) {
      const sx = slatXs[i] * scX;
      const hw = 3.6 * scX;
      const topH = height - (i % 2 === 0 ? 0 : 3);
      const sg = c.createLinearGradient(sx - hw, 0, sx + hw, 0);
      sg.addColorStop(0, '#cf9f6e');
      sg.addColorStop(0.6, '#b07e4e');
      sg.addColorStop(1, '#7c5531');
      c.fillStyle = sg;
      c.beginPath();
      c.moveTo(sx - hw, 4);
      c.lineTo(sx - hw, -topH + 4.5);
      c.lineTo(sx, -topH);
      c.lineTo(sx + hw, -topH + 4.5);
      c.lineTo(sx + hw, 4);
      c.closePath();
      c.fill();
      c.strokeStyle = 'rgba(64,42,20,0.48)';
      c.lineWidth = 1;
      c.stroke();
    }
    c.restore();
  }

  function drawGrassTuft(x, y, seed, hScale, bend, showRoots) {
    if (showRoots) {
      c.save();
      c.strokeStyle = 'rgba(130, 94, 46, 0.85)';
      c.lineWidth = 2;
      c.lineCap = 'round';
      const depth = (narrow ? 28 : 38) * hScale;
      const branches = [-0.55, -0.22, 0.14, 0.50];
      branches.forEach((br, idx) => {
        const ex = x + br * depth * 0.9;
        const ey = y + depth * (0.72 + (idx % 2) * 0.28);
        c.beginPath();
        c.moveTo(x, y + 1);
        c.quadraticCurveTo(x + br * 12, y + depth * 0.45, ex, ey);
        c.stroke();
        c.beginPath();
        c.moveTo(x + br * depth * 0.42, y + depth * 0.48);
        c.lineTo(ex + (idx % 2 === 0 ? -6 : 6), y + depth * 0.68);
        c.stroke();
        c.fillStyle = '#fae1a5';
        c.beginPath();
        c.arc(ex, ey, 2.4, 0, Math.PI * 2);
        c.fill();
      });
      c.restore();
    }
    const sway = Math.sin(S.time * 2.5 + seed) * 4 + bend * 18;
    const bh = (narrow ? 26 : 36) * hScale;
    const blades = [
      { dx: -6, ang: -10, col: '#4a7a32' },
      { dx: -3, ang: -4, col: '#69a244' },
      { dx: 0, ang: 1, col: '#7db553' },
      { dx: 3, ang: 6, col: '#5b8e3b' },
      { dx: 6, ang: 11, col: '#4b7832' }
    ];
    c.save();
    c.lineCap = 'round';
    blades.forEach((bl, idx) => {
      const tipX = x + bl.dx + bl.ang + sway * (0.85 + (idx % 2) * 0.25);
      const tipY = y - bh * (0.82 + (idx === 2 ? 0.24 : idx % 2 === 0 ? 0.05 : 0.14)) + Math.abs(bend) * 6;
      c.strokeStyle = bl.col;
      c.lineWidth = idx === 2 ? 3.2 : 2.6;
      c.beginPath();
      c.moveTo(x + bl.dx * 0.5, y + 2);
      c.quadraticCurveTo(x + bl.dx + sway * 0.35, y - bh * 0.5, tipX, tipY);
      c.stroke();
    });
    c.restore();
  }

  function drawWindRibbons() {
    if (S.windTimer <= 0) return;
    const alpha = Math.min(1, S.windTimer * 1.4) * 0.72;
    c.save();
    c.strokeStyle = `rgba(255,255,255,${alpha})`;
    c.lineWidth = 3;
    c.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const rx = ((S.time * 280 + i * (w / 5)) % (w + 180)) - 90;
      const ry = h * (0.28 + i * 0.08) + Math.sin(S.time * 5 + i) * 6;
      const len = 56 + (i % 3) * 20;
      c.beginPath();
      c.moveTo(rx, ry);
      c.quadraticCurveTo(rx + len * 0.5, ry - 9, rx + len, ry + 2);
      c.stroke();
      c.beginPath();
      c.arc(rx + len - 3, ry - 4, 6, 0.3, Math.PI * 1.45);
      c.stroke();
    }
    c.restore();
  }

  function drawParticles() {
    for (let i = 0; i < S.particles.length; i++) {
      const p = S.particles[i];
      const a = clamp(1 - p.age / p.life, 0, 1);
      c.globalAlpha = a * 0.95;
      c.fillStyle = p.c;
      c.beginPath();
      c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;
    for (let i = 0; i < S.ripples.length; i++) {
      const rp = S.ripples[i];
      const a = clamp(1 - rp.age / rp.life, 0, 1);
      c.strokeStyle = `rgba(255,255,255,${a * 0.75})`;
      c.lineWidth = 2.5;
      c.beginPath();
      c.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      c.stroke();
    }
    for (let i = 0; i < S.sparkles.length; i++) {
      const sp = S.sparkles[i];
      const a = clamp(1 - sp.age / sp.life, 0, 1);
      c.save();
      c.translate(sp.x, sp.y);
      c.globalAlpha = a;
      c.fillStyle = sp.color;
      c.beginPath();
      c.moveTo(0, -sp.size);
      c.lineTo(sp.size * 0.35, -sp.size * 0.35);
      c.lineTo(sp.size, 0);
      c.lineTo(sp.size * 0.35, sp.size * 0.35);
      c.lineTo(0, sp.size);
      c.lineTo(-sp.size * 0.35, sp.size * 0.35);
      c.lineTo(-sp.size, 0);
      c.lineTo(-sp.size * 0.35, -sp.size * 0.35);
      c.closePath();
      c.fill();
      c.restore();
    }
  }

  function drawDock(rect, label, highlight, iconFn) {
    c.save();
    if (highlight && !reduceMotion) {
      const pulse = 0.5 + 0.5 * Math.sin(S.time * 5);
      c.strokeStyle = `rgba(242,162,138,${0.4 + 0.5 * pulse})`;
      c.lineWidth = 4;
      rrect(rect.x - 3, rect.y - 3, rect.w + 6, rect.h + 6, 16);
      c.stroke();
    }
    c.fillStyle = 'rgba(255,255,255,0.95)';
    rrect(rect.x, rect.y, rect.w, rect.h, 13); c.fill();
    c.strokeStyle = highlight ? '#d97254' : '#6f9ea3';
    c.lineWidth = 2;
    c.stroke();
    iconFn(rect.x + 26, rect.y + rect.h / 2);
    c.fillStyle = '#1f3436';
    c.font = `700 15px ${FONT}`;
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText(label, rect.x + 48, rect.y + rect.h / 2);
    c.restore();
  }

  function drawDropTarget(x, topY, botY) {
    c.save();
    const tw = 42;
    c.strokeStyle = 'rgba(31,85,92,0.85)';
    c.fillStyle = 'rgba(230,245,247,0.45)';
    c.lineWidth = 2.5;
    c.setLineDash([7, 5]);
    rrect(x - tw / 2, topY, tw, botY - topY, 12);
    c.fill();
    c.stroke();
    c.setLineDash([]);
    const pw = 66;
    const ph = 26;
    const py = topY - 14;
    c.fillStyle = 'rgba(255,255,255,0.94)';
    rrect(x - pw / 2, py, pw, ph, 10);
    c.fill();
    c.strokeStyle = '#1f555c';
    c.lineWidth = 1.4;
    c.stroke();
    c.fillStyle = '#1f3436';
    c.font = `700 15px ${FONT}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('放這裡', x, py + ph / 2);
    c.restore();
  }

  // Scene renderers
  function drawStep1() {
    const horizonY = h * 0.21;
    drawSkyAndClouds(horizonY);
    drawLighthouse(w * 0.14, horizonY + 4, narrow ? 0.56 : 0.72);

    const seaGrad = c.createLinearGradient(0, horizonY, 0, h * 0.68);
    seaGrad.addColorStop(0, '#176e91');
    seaGrad.addColorStop(0.55, '#2b95b5');
    seaGrad.addColorStop(1, '#78ced9');
    c.fillStyle = seaGrad;
    c.fillRect(0, horizonY, w, h - horizonY);

    c.strokeStyle = 'rgba(255,255,255,0.22)';
    c.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const gx = ((i * 97 + S.time * 16) % (w + 60)) - 30;
      const gy = horizonY + 14 + (i % 4) * ((h * 0.24) / 4);
      c.beginPath();
      c.moveTo(gx, gy);
      c.lineTo(gx + 26, gy - 4);
      c.stroke();
    }

    const jx = S.jettyFrac * w;
    const isActiveWave = S.waveTimer > 0;
    const numWaves = isActiveWave ? 3 : 2;
    for (let k = 0; k < numWaves; k++) {
      const phase = isActiveWave
        ? ((1 - S.waveTimer / 1.6) * 1.4 + k * 0.36) % 1
        : (S.time * 0.22 + k * 0.5) % 1;
      const progress = phase;
      const alpha = Math.sin(progress * Math.PI) * (isActiveWave ? 0.92 : 0.45);
      c.save();
      c.strokeStyle = `rgba(255,255,255,${alpha})`;
      c.lineWidth = isActiveWave ? 6 : 3.5;
      c.lineCap = 'round';
      c.beginPath();
      for (let x = -20; x <= w + 20; x += 18) {
        const sy = s1ShoreY(clamp(x, 0, w));
        const slant = ((w - x) / w) * h * 0.14;
        const wy = horizonY + 8 + progress * (sy - horizonY - 4) + slant * (1 - progress * 0.65);
        if (x === -20) c.moveTo(x, wy);
        else c.lineTo(x, wy);
      }
      c.stroke();
      if (isActiveWave && k === 0) {
        const arrX = w * 0.36;
        const sy = s1ShoreY(arrX);
        const arrY = horizonY + 26 + progress * (sy - horizonY - 22);
        c.strokeStyle = `rgba(255,255,255,${alpha})`;
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(arrX - 18, arrY - 14);
        c.lineTo(arrX + 10, arrY + 8);
        c.moveTo(arrX + 10, arrY + 8);
        c.lineTo(arrX + 1, arrY + 8);
        c.moveTo(arrX + 10, arrY + 8);
        c.lineTo(arrX + 8, arrY - 2);
        c.stroke();
      }
      c.restore();
    }

    c.beginPath();
    c.moveTo(0, h);
    for (let x = 0; x <= w; x += 8) c.lineTo(x, s1ShoreY(x) - 10);
    c.lineTo(w, h);
    c.closePath();
    c.fillStyle = '#c89b55';
    c.fill();

    c.strokeStyle = 'rgba(255,255,255,0.85)';
    c.lineWidth = 4;
    c.beginPath();
    for (let x = 0; x <= w; x += 8) {
      const fy = s1ShoreY(x) - 4 + Math.sin(S.time * 3 + x * 0.04) * 2.5;
      if (x === 0) c.moveTo(x, fy);
      else c.lineTo(x, fy);
    }
    c.stroke();

    const sandGrad = c.createLinearGradient(0, s1ShoreBase(), 0, h);
    sandGrad.addColorStop(0, '#f3d89c');
    sandGrad.addColorStop(0.55, '#e7c178');
    sandGrad.addColorStop(1, '#d7a95c');
    c.beginPath();
    c.moveTo(0, h);
    for (let x = 0; x <= w; x += 8) c.lineTo(x, s1ShoreY(x) + 4);
    c.lineTo(w, h);
    c.closePath();
    c.fillStyle = sandGrad;
    c.fill();

    c.fillStyle = 'rgba(155,112,48,0.22)';
    for (let i = 0; i < 34; i++) {
      const px = (i * 53 + 17) % w;
      const sy = s1ShoreY(px) + 18;
      const py = sy + ((i * 29) % Math.max(12, h - sy - 10));
      c.beginPath();
      c.arc(px, py, 1.5 + (i % 2), 0, Math.PI * 2);
      c.fill();
    }

    const lg = loganAnchor();
    c.fillStyle = '#b48758';
    rrect(lg.x - 28, lg.y - 6, 56, 12, 4);
    c.fill();

    if (!S.jetty && S.phase !== 'guess' && (S.drag || S.wavesNoJetty > 0)) {
      drawDropTarget(w * 0.62, Math.max(horizonY + 26, s1ShoreBase() - h * 0.16), Math.min(h - 68, s1ShoreBase() + h * 0.14));
    }

    if (S.jetty) {
      const sy = s1ShoreY(jx);
      const topY = Math.max(horizonY + 18, sy - h * 0.16);
      const botY = Math.min(h - 24, sy + h * 0.17);
      c.fillStyle = '#f5d996';
      c.beginPath();
      c.moveTo(jx - 6, sy + 14);
      c.quadraticCurveTo(jx - 28, sy - 6, jx - 42, sy + 8);
      c.lineTo(jx - 42, sy + 30);
      c.lineTo(jx - 6, sy + 30);
      c.closePath();
      c.fill();
      drawJettyGraphic(jx, topY, botY, narrow ? 0.86 : 1.0);
    }

    drawParticles();
    drawLogan(lg.x, lg.y, lg.s);
    drawSandBadge();

    if (!S.jetty && S.phase !== 'guess' && !(S.drag && S.drag.kind === 'jetty')) {
      const rect = s1DockRect();
      drawDock(rect, '防波堤', S.wavesNoJetty > 0, (ix, iy) => {
        for (let i = -1; i <= 1; i++) {
          c.fillStyle = i === 0 ? '#9aa5aa' : '#6f7b80';
          c.beginPath();
          c.ellipse(ix + i * 7, iy + (i % 2) * 2, 6, 5, 0.2, 0, Math.PI * 2);
          c.fill();
        }
      });
    }

    if (S.drag && S.drag.kind === 'jetty') {
      drawJettyGraphic(S.drag.x, S.drag.y - 48, S.drag.y + 48, 0.95);
    }
  }

  function drawStep2() {
    const g = s2Geom();
    const cg = sideCoastGeom(g.baseY);
    drawSkyAndClouds(cg.seaY);
    drawLighthouse(narrow ? w * 0.065 : w * 0.07, cg.seaY + 2, narrow ? 0.42 : 0.60);

    drawSideDune(g.lx, g.dw, S.visDuneL, g.maxH, g.baseY);
    drawSideDune(g.rx, g.dw, S.visDuneR, g.maxH, g.baseY);

    drawSideCoastCutaway(cg);
    drawSideOcean(cg);

    const bend = S.windTimer > 0 ? Math.min(1, S.windTimer) : 0;
    S.s2Grass.forEach((gr) => {
      const gx = g.rx + gr.u * g.dw;
      const gy = g.baseY - duneProfile(gx, g.rx, g.dw, S.visDuneR, g.maxH);
      drawGrassTuft(gx, gy, gr.seed, gr.hScale, bend, true);
    });

    if (S.phase === 'do' && S.s2Grass.length === 0) {
      const peakY = g.baseY - S.visDuneR * g.maxH;
      const py = peakY - 24 + Math.sin(S.time * 4) * 3;
      const pw = narrow ? 96 : 112;
      c.fillStyle = 'rgba(255,255,255,0.94)';
      rrect(g.rx - pw / 2, py, pw, 28, 12);
      c.fill();
      c.strokeStyle = '#5b8e3b';
      c.lineWidth = 1.8;
      c.stroke();
      c.fillStyle = '#2d4d1d';
      c.font = `700 15px ${FONT}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('點這裡種草', g.rx, py + 14);
    }

    const ly = g.baseY + (narrow ? 28 : 34);
    drawPillLabel(g.lx, ly, '光禿禿', '#f7ebe2', '#6e4933');
    drawPillLabel(g.rx, ly, S.s2Grass.length > 0 ? '有海灘草' : '右邊沙丘', '#e9f4e4', '#2e5722');

    drawWindRibbons();
    drawParticles();
    const lg = loganAnchor();
    drawLogan(lg.x, lg.y, lg.s);
    drawSandBadge();
  }

  function drawSideDune(cx, dw, level, maxH, baseY) {
    const startX = cx - dw * 1.15;
    const endX = cx + dw * 1.15;
    const grad = c.createLinearGradient(cx - dw * 0.4, baseY - level * maxH, cx + dw * 0.7, baseY);
    grad.addColorStop(0, '#fae2aa');
    grad.addColorStop(0.55, '#ecc67a');
    grad.addColorStop(1, '#d1a154');
    c.beginPath();
    c.moveTo(startX, baseY + 2);
    for (let x = startX; x <= endX; x += 6) {
      c.lineTo(x, baseY - duneProfile(x, cx, dw, level, maxH));
    }
    c.lineTo(endX, baseY + 2);
    c.closePath();
    c.fillStyle = grad;
    c.fill();
    c.strokeStyle = 'rgba(255,248,220,0.65)';
    c.lineWidth = 2;
    c.beginPath();
    for (let x = startX + 8; x <= cx + 8; x += 6) {
      const y = baseY - duneProfile(x, cx, dw, level, maxH) + 1.5;
      if (x === startX + 8) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.stroke();
  }

  function drawPillLabel(cx, cy, text, bg, fg) {
    c.save();
    c.font = `700 15px ${FONT}`;
    const tw = c.measureText(text).width + 18;
    const th = 26;
    c.fillStyle = bg;
    rrect(cx - tw / 2, cy - th / 2, tw, th, 10);
    c.fill();
    c.fillStyle = fg;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(text, cx, cy + 0.5);
    c.restore();
  }

  function drawStep3() {
    const g = s3Geom();
    const cg = sideCoastGeom(g.baseY);
    const fenceH = s3FenceHeight();
    drawSkyAndClouds(cg.seaY);
    drawLighthouse(narrow ? w * 0.065 : w * 0.07, cg.seaY + 2, narrow ? 0.42 : 0.60);

    // Fence drawn before the dune so accumulating sand buries lower slats while leaving tops exposed
    if (S.fence) {
      drawFenceGraphic(g.fx, g.baseY, narrow ? 0.90 : 1.12, fenceH);
    }

    if (S.visNewDune > 0.005) {
      const startX = g.fx - g.hw * 1.1;
      const endX = g.fx + g.hw * 1.45;
      const ng = c.createLinearGradient(g.fx - g.hw * 0.3, g.baseY - S.visNewDune * g.maxH, g.fx + g.hw * 0.6, g.baseY);
      ng.addColorStop(0, '#fae4af');
      ng.addColorStop(0.55, '#ecc678');
      ng.addColorStop(1, '#d3a355');
      c.beginPath();
      c.moveTo(startX, g.baseY + 2);
      for (let x = startX; x <= endX; x += 6) {
        c.lineTo(x, g.baseY - s3DuneHeightAt(x));
      }
      c.lineTo(endX, g.baseY + 2);
      c.closePath();
      c.fillStyle = ng;
      c.fill();
    }

    drawSideCoastCutaway(cg);
    drawSideOcean(cg);

    const bend = S.windTimer > 0 ? Math.min(1, S.windTimer) : 0;
    S.s3Grass.forEach((gr) => {
      const gx = g.fx + gr.u * g.hw * 0.72;
      const gy = g.baseY - s3DuneHeightAt(gx);
      drawGrassTuft(gx, gy, gr.seed, gr.hScale, bend, true);
    });

    if (!S.fence && S.phase !== 'guess' && (S.drag || S.s3WindNoFence > 0)) {
      drawDropTarget(w * 0.56, g.baseY - Math.round(fenceH * 0.85), g.baseY + 4);
    }

    drawWindRibbons();
    drawParticles();
    const lg = loganAnchor();
    drawLogan(lg.x, lg.y, lg.s);
    drawSandBadge();

    if (!S.fence && S.phase !== 'guess' && !(S.drag && S.drag.kind === 'fence')) {
      const rect = s3DockRect();
      drawDock(rect, '柵欄', S.s3WindNoFence > 0, (ix, iy) => {
        c.fillStyle = '#a87948';
        c.fillRect(ix - 12, iy - 4, 24, 3);
        c.fillRect(ix - 12, iy + 3, 24, 3);
        [-9, -3, 3, 9].forEach((ox) => {
          c.fillStyle = '#c4935e';
          c.fillRect(ix + ox - 2, iy - 10, 4, 20);
        });
      });
    }

    if (S.drag && S.drag.kind === 'fence') {
      drawFenceGraphic(S.drag.x, S.drag.y + 24, 0.92, Math.min(78, fenceH * 0.84));
    }
  }

  function draw() {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    if (S.step === 1) drawStep1();
    else if (S.step === 2) drawStep2();
    else drawStep3();
  }

  function update(dt) {
    S.time += dt;
    S.visBeach = lerp(S.visBeach, S.beachSand, Math.min(1, dt * 3.8));
    S.visDuneL = lerp(S.visDuneL, S.duneLeft, Math.min(1, dt * 3.8));
    S.visDuneR = lerp(S.visDuneR, S.duneRight, Math.min(1, dt * 3.8));
    S.visNewDune = lerp(S.visNewDune, S.newDune, Math.min(1, dt * 4.2));

    S.blinkTimer -= dt;
    if (S.blinkTimer <= 0) {
      S.blinkAmt = 1;
      S.blinkTimer = 2.4 + Math.random() * 2.8;
    } else if (S.blinkAmt > 0) {
      S.blinkAmt = Math.max(0, S.blinkAmt - dt * 6);
    }
    if (S.loganJoy > 0) S.loganJoy = Math.max(0, S.loganJoy - dt);

    const prevWave = S.waveTimer;
    const prevWind = S.windTimer;
    if (S.waveTimer > 0) S.waveTimer = Math.max(0, S.waveTimer - dt);
    if (S.windTimer > 0) S.windTimer = Math.max(0, S.windTimer - dt);
    if ((prevWave > 0.1 && S.waveTimer <= 0.1) || (prevWind > 0.1 && S.windTimer <= 0.1)) {
      renderUI();
    }

    if (S.demoQueue.length > 0) {
      S.demoClock += dt;
      while (S.demoQueue.length > 0 && S.demoQueue[0].t <= S.demoClock) {
        const job = S.demoQueue.shift();
        job.fn();
      }
      if (S.demoQueue.length === 0) renderUI();
    }

    const jx = S.jettyFrac * w;
    for (let i = S.particles.length - 1; i >= 0; i--) {
      const p = S.particles[i];
      p.age += dt;
      if (p.age >= p.life) { S.particles.splice(i, 1); continue; }
      if (p.kind === 'wave') {
        if (S.jetty && p.x >= jx - 18 && p.x <= jx + 4) {
          p.stopped = true;
          p.vx *= 0.8;
          p.vy = -8;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt + Math.sin(p.age * 7) * 18 * dt;
      } else if (p.kind === 'wind') {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 42 * dt;
      } else if (p.kind === 'fenceWind') {
        if (p.willStop && p.x >= p.stopX) {
          p.stopped = true;
          p.vx *= 0.72;
          const groundY = s3Geom().baseY - s3DuneHeightAt(p.x);
          p.vy = (groundY - p.y) * 5;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (!p.stopped) p.vy += 12 * dt;
      }
    }

    for (let i = S.ripples.length - 1; i >= 0; i--) {
      const rp = S.ripples[i];
      rp.age += dt;
      if (rp.age >= rp.life) { S.ripples.splice(i, 1); continue; }
      rp.r = lerp(8, rp.maxR, rp.age / rp.life);
    }

    for (let i = S.sparkles.length - 1; i >= 0; i--) {
      const sp = S.sparkles[i];
      sp.age += dt;
      if (sp.age >= sp.life) { S.sparkles.splice(i, 1); continue; }
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 80 * dt;
    }
  }

  function cvPt(e) {
    const r = cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function inRect(pt, rect) {
    return pt.x >= rect.x && pt.x <= rect.x + rect.w && pt.y >= rect.y && pt.y <= rect.y + rect.h;
  }

  cv.addEventListener('pointerdown', (e) => {
    if (S.phase === 'guess') return;
    const pt = cvPt(e);
    if (S.step === 1 && !S.jetty) {
      if (inRect(pt, s1DockRect())) {
        S.drag = { kind: 'jetty', x: pt.x, y: pt.y, startX: pt.x, startY: pt.y, moved: false };
        cv.setPointerCapture(e.pointerId);
        sfx.click();
      }
    } else if (S.step === 2) {
      const g = s2Geom();
      if (Math.abs(pt.x - g.rx) <= g.dw * 1.15 && pt.y >= g.baseY - g.maxH - 42 && pt.y <= g.baseY + 26) {
        plantGrassAt((pt.x - g.rx) / g.dw, S.s2Grass, true);
      }
    } else if (S.step === 3) {
      if (!S.fence && inRect(pt, s3DockRect())) {
        S.drag = { kind: 'fence', x: pt.x, y: pt.y, startX: pt.x, startY: pt.y, moved: false };
        cv.setPointerCapture(e.pointerId);
        sfx.click();
      } else if (S.fence && S.newDune >= 0.24) {
        const g = s3Geom();
        const dh = s3DuneHeightAt(pt.x);
        if (dh > 6 && pt.y >= g.baseY - dh - 40 && pt.y <= g.baseY + 18) {
          plantGrassAt((pt.x - g.fx) / (g.hw * 0.72), S.s3Grass, true);
        }
      }
    }
  }, { signal: ctx.signal });

  cv.addEventListener('pointermove', (e) => {
    if (!S.drag) return;
    const pt = cvPt(e);
    S.drag.x = pt.x;
    S.drag.y = pt.y;
    if (Math.hypot(pt.x - S.drag.startX, pt.y - S.drag.startY) > 10) {
      S.drag.moved = true;
    }
  }, { signal: ctx.signal });

  function endDrag(e) {
    if (!S.drag) return;
    const d = S.drag;
    S.drag = null;
    try { cv.releasePointerCapture(e.pointerId); } catch {}
    if (d.kind === 'jetty') {
      if (!d.moved) {
        placeJetty(0.62, true);
      } else if (d.y > h * 0.16 && d.y < h * 0.84) {
        placeJetty(d.x / w, true);
      }
    } else if (d.kind === 'fence') {
      if (!d.moved) {
        placeFence(0.56, true);
      } else if (d.y > h * 0.30 && d.y < h * 0.90) {
        placeFence(d.x / w, true);
      }
    }
    draw();
  }
  cv.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  cv.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.click();
      switchStep(Number(btn.dataset.step));
    }, { signal: ctx.signal });
  });
  prevBtn.addEventListener('click', () => {
    sfx.click();
    switchStep(S.step - 1);
  }, { signal: ctx.signal });
  nextBtn.addEventListener('click', () => {
    sfx.click();
    switchStep(S.step + 1);
  }, { signal: ctx.signal });
  retryBtn.addEventListener('click', () => {
    sfx.click();
    resetStep(S.step);
  }, { signal: ctx.signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio && typeof ctx.audio.toggleMute === 'function') {
      ctx.audio.toggleMute();
    } else if (ctx.audio && typeof ctx.audio.setMuted === 'function') {
      ctx.audio.setMuted(!isMuted());
    } else {
      localMuted = !localMuted;
    }
    syncMuteUI();
  }, { signal: ctx.signal });

  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.code === 'Space' && tag !== 'BUTTON') {
      e.preventDefault();
      if (S.phase !== 'guess') startDemo();
    } else if (e.key === 'w' || e.key === 'W') {
      if (S.step === 1 && S.phase !== 'guess') triggerWave(true);
    } else if (e.key === 'b' || e.key === 'B') {
      if ((S.step === 2 || S.step === 3) && S.phase !== 'guess') triggerWind(true);
    }
  }, { signal: ctx.signal });

  function layout() {
    const rawW = stageEl.getBoundingClientRect().width || labEl.getBoundingClientRect().width || 640;
    w = Math.max(280, Math.round(rawW));
    narrow = w < 560;
    labEl.classList.toggle('is-narrow', narrow);
    const ratio = narrow ? 1.1 : 1.6;
    h = Math.round(clamp(w / ratio, 240, 480));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    cv.style.width = `${w}px`;
    cv.style.height = `${h}px`;
    draw();
  }
  const ro = new ResizeObserver(layout);
  ro.observe(labEl);

  if (ctx.shot === 'poster') {
    S.step = 1;
    S.phase = 'result';
    S.guess = 'push';
    S.jetty = true;
    S.jettyFrac = 0.62;
    S.beachSand = 0.88;
    S.visBeach = 0.88;
    S.wavesNoJetty = 1;
    S.wavesWithJetty = 2;
    S.waveTimer = 0.9;
    S.loganJoy = 2.0;
    layout();
    spawnWaveParticles();
  } else {
    layout();
  }
  renderUI();

  let lastTs = null;
  const unsubTick = ctx.onTick((arg) => {
    let dt = 1 / 60;
    if (typeof arg === 'number' && Number.isFinite(arg)) {
      if (arg > 500) {
        dt = lastTs === null ? 1 / 60 : clamp((arg - lastTs) / 1000, 0, 0.05);
        lastTs = arg;
      } else if (arg > 0.5) {
        dt = clamp(arg / 1000, 0, 0.05);
      } else {
        dt = clamp(arg, 0, 0.05);
      }
    }
    update(dt);
    draw();
  });

  const api = {
    setStep(n) {
      resetStep(n);
    },
    setParam(key, value) {
      if (key === 'step') {
        resetStep(value);
      } else if (key === 'phase' && (value === 'guess' || value === 'do' || value === 'result')) {
        S.phase = value;
      } else if (key === 'guess') {
        S.guess = value;
        if (value !== null && S.phase === 'guess') S.phase = 'do';
      } else if (key === 'jetty') {
        S.jetty = Boolean(value);
        if (S.jetty) S.jettyFrac = clamp(S.jettyFrac || 0.62, 0.34, 0.78);
      } else if (key === 'beachSand') {
        S.beachSand = clamp(Number(value), 0, 1);
        S.visBeach = S.beachSand;
      } else if (key === 'grass') {
        setGrassList(S.step === 3 ? S.s3Grass : S.s2Grass, value);
      } else if (key === 'duneLeft') {
        S.duneLeft = clamp(Number(value), 0, 1);
        S.visDuneL = S.duneLeft;
      } else if (key === 'duneRight') {
        S.duneRight = clamp(Number(value), 0, 1);
        S.visDuneR = S.duneRight;
      } else if (key === 'fence') {
        S.fence = Boolean(value);
        if (S.fence) S.fenceFrac = clamp(S.fenceFrac || 0.56, 0.36, 0.76);
      } else if (key === 'newDune') {
        S.newDune = clamp(Number(value), 0, 1);
        S.visNewDune = S.newDune;
      }
      renderUI();
      draw();
    },
    run() {
      hookRun();
    },
    state() {
      return {
        step: S.step,
        phase: S.phase,
        guess: S.guess,
        jetty: S.jetty,
        beachSand: Number(S.beachSand.toFixed(3)),
        grass: S.step === 3 ? S.s3Grass.length : S.s2Grass.length,
        duneLeft: Number(S.duneLeft.toFixed(3)),
        duneRight: Number(S.duneRight.toFixed(3)),
        fence: S.fence,
        newDune: Number(S.newDune.toFixed(3))
      };
    }
  };
  (window.__labs ||= {})['A2_protect_dunes'] = api;

  return {
    reset() {
      resetStep(1);
    },
    destroy() {
      ro.disconnect();
      if (typeof unsubTick === 'function') unsubTick();
      if (localAudioCtx) {
        localAudioCtx.close().catch(() => {});
        localAudioCtx = null;
      }
      if (window.__labs && window.__labs['A2_protect_dunes'] === api) {
        delete window.__labs['A2_protect_dunes'];
      }
    }
  };
}
