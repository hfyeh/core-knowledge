export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--line:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--accent:#1f555c;--accent-soft:#e6f5f7;--warm:#f2a28a;--radius:14px;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;background:var(--bg);color:var(--ink);font-family:var(--font);font-size:16px;line-height:1.5;padding:12px;border-radius:var(--radius);border:1px solid var(--line);max-width:800px;width:100%;margin:0 auto;overflow-x:hidden;display:flex;flex-direction:column;gap:12px}.lab,.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab .a3-top{display:flex;align-items:center;gap:8px;width:100%}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;min-width:0;gap:6px}.lab .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;padding:6px 4px;white-space:nowrap}.lab .ck-ui-icon{flex:0 0 44px;width:44px;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab .a3-stage{width:100%;background:#2b3446;border-radius:var(--radius);border:1px solid var(--line);overflow:hidden;line-height:0}.lab .a3-canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer}.lab .a3-canvas:focus-visible{outline:3px solid var(--warm);outline-offset:-3px}.lab .a3-panels{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:12px;width:100%;align-items:stretch}.lab.is-narrow .a3-panels{grid-template-columns:minmax(0,1fr)}.lab .a3-msg,.lab .a3-ctrl{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:14px 16px;min-width:0}.lab .a3-msg{display:flex;flex-direction:column;gap:8px}.lab .a3-phase{align-self:flex-start;display:inline-block;font-size:15px;font-weight:700;color:var(--accent);background:var(--accent-soft);padding:2px 10px;border-radius:999px}.lab .a3-q{margin:0;font-size:17px;font-weight:700;color:var(--ink);line-height:1.45}.lab .a3-line{margin:0;font-size:16px;color:var(--ink);line-height:1.5}.lab .a3-note{margin:0;font-size:15px;color:var(--muted);line-height:1.45}.lab .a3-verdict{margin:0;font-size:17px;font-weight:700;color:var(--accent);line-height:1.45}.lab .a3-quote{margin:4px 0 0;padding:8px 12px;background:#fdf5f2;border-left:4px solid var(--warm);border-radius:0 10px 10px 0;font-size:15px;line-height:1.45;color:var(--ink)}.lab .a3-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.lab .ck-ui-choice{flex:1 1 140px;min-height:46px;padding:8px 12px;display:inline-flex;align-items:center;justify-content:center;gap:6px}.lab .a3-ctrl{display:flex;flex-direction:column;gap:10px;justify-content:space-between}.lab .a3-ops{display:flex;flex-direction:column;gap:8px;width:100%}.lab .a3-op-row{display:flex;flex-wrap:wrap;gap:8px;width:100%}.lab .ck-ui-op,.lab .ck-ui-sec{min-height:44px;padding:8px 10px;display:inline-flex;align-items:center;justify-content:center;gap:6px}.lab .a3-op-row>.ck-ui-op{flex:1 1 110px}.lab .a3-ops>.ck-ui-op,.lab .a3-sec-wrap>.ck-ui-sec{width:100%}.lab .a3-sec-wrap{display:flex;width:100%}.lab .ck-ui-nav{display:flex;gap:8px;width:100%;margin-top:auto}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-width:0;min-height:44px;padding:8px 10px;white-space:nowrap}.lab.is-narrow{padding:10px;gap:10px}.lab.is-narrow .a3-msg,.lab.is-narrow .a3-ctrl{padding:12px}";
export const html = "<div class=\"lab\" data-lab=\"A3_show_signal\"><div class=\"a3-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" aria-selected=\"true\" data-step=\"1\">① 燈光</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step=\"2\">② 聲音</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step=\"3\">③ 訊號</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"靜音\">🔊</button></div><div class=\"a3-stage\"><canvas class=\"a3-canvas\" tabindex=\"0\" aria-label=\"學校禮堂《小紅母雞》舞台實驗場景\"></canvas></div><div class=\"a3-panels\"><section class=\"a3-msg\" aria-live=\"polite\"><span class=\"a3-phase\" data-phase-label>先猜猜看</span><div data-msg-body></div></section><aside class=\"a3-ctrl\"><div class=\"a3-ops\" data-ops hidden></div><div class=\"a3-sec-wrap\" data-sec-wrap hidden><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></aside></div></div>";
export function mount(root, ctx) {
  const LAB_ID = 'A3_show_signal';
  const FONT = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
  const ANIMALS = ['cat', 'dog', 'hen', 'frog'];
  const SIGNALS = ['red', 'blue', 'yellow', 'bell'];

  const ANIMAL_META = {
    cat:  { cry: '喵',   skin: '#f6d1b6', hair: '#403028', shirt: '#7bc6b7', style: 'bob' },
    dog:  { cry: '汪汪', skin: '#e8b994', hair: '#5a3a28', shirt: '#7aaed6', style: 'curl' },
    hen:  { cry: '咯咯', skin: '#a97452', hair: '#2a1d19', shirt: '#e6b858', style: 'puffs' },
    frog: { cry: '呱呱', skin: '#f9dcc8', hair: '#6b4226', shirt: '#ee9a8a', style: 'spike' },
  };

  const SIGNAL_META = {
    red:    { label: '紅燈', short: '紅燈', color: '#e1494f', glow: 'rgba(225,73,79,0.55)', shape: 'ring' },
    blue:   { label: '藍燈', short: '藍燈', color: '#3b82d6', glow: 'rgba(59,130,214,0.55)', shape: 'tri' },
    yellow: { label: '黃燈', short: '黃燈', color: '#f0be2a', glow: 'rgba(240,190,42,0.58)', shape: 'star' },
    bell:   { label: '鈴聲', short: '鈴聲', color: '#d99a2c', glow: 'rgba(242,190,74,0.55)', shape: 'bell' },
  };

  const STEP_CONTENT = {
    1: {
      guessQ: '坐在最後一排，用哪一種燈比較看得清楚演員？',
      choices: [
        { id: 'spot', text: '🔦 聚光燈' },
        { id: 'small', text: '🕯️ 小燈' },
      ],
      correct: 'spot',
      tryLines: ['點點看「小燈」和「聚光燈」。', '看看最後一排看得清嗎！'],
      okTitle: '猜對了！聚光燈比較看得清楚！',
      noTitle: '再看一次！聚光燈比較看得清楚！',
      finding: '明亮的光讓遠處的人也看得到。',
      quote: '課本說：聚光燈會跟著舞台動作移動。',
      aria: '步驟一：切換小燈與聚光燈，觀察最後一排小朋友是否看清楚小紅母雞演員',
    },
    2: {
      guessQ: '坐在最後一排，哪一種比較聽得清楚？',
      choices: [
        { id: 'mic', text: '🎤 用麥克風和喇叭' },
        { id: 'direct', text: '🗣️ 直接說' },
      ],
      correct: 'mic',
      tryLines: ['點點看「直接說」和「用麥克風和喇叭」。', '聽聽看聲音傳到哪裡！'],
      okTitle: '猜對了！麥克風和喇叭比較聽得清楚！',
      noTitle: '再看一次！麥克風和喇叭比較聽得清楚！',
      finding: '喇叭讓聲音更大，傳得更遠。',
      quote: '課本說：劇院裡也可能裝有大型喇叭。',
      aria: '步驟二：選擇直接說或用麥克風和喇叭，觀察聲音能不能傳到最後一排',
    },
    3: {
      guessQ: '要讓觀眾知道什麼時候學「喵」，可以怎麼做？',
      choices: [
        { id: 'light', text: '💡 亮一種特別的燈' },
        { id: 'nothing', text: '🤫 什麼都不做' },
      ],
      correct: 'light',
      tryLines: ['把訊號卡拖到動物叫聲上配對。', '配好就按「開演」看看！'],
      needPair: '先拖一張訊號卡配對，再按「開演」喔！',
      okTitle: '猜對了！用燈光就能發訊號！',
      noTitle: '再看一次！用燈光就能發訊號！',
      finding: '每種光或聲音代表一種叫聲。',
      quote: '課本說：利用光線或聲音向觀眾發送訊號。',
      aria: '步驟三：將紅燈、藍燈、黃燈、鈴聲拖到貓、狗、母雞、青蛙叫聲上配對，再按開演',
    },
  };

  // DOM references strictly via root.querySelector
  const labEl = root.querySelector('.lab') || root;
  const canvas = root.querySelector('.a3-canvas');
  const stageEl = root.querySelector('.a3-stage');
  const c = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const phaseLabelEl = root.querySelector('[data-phase-label]');
  const msgBodyEl = root.querySelector('[data-msg-body]');
  const opsEl = root.querySelector('[data-ops]');
  const secWrapEl = root.querySelector('[data-sec-wrap]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  // Core experiment state
  let step = 1;
  let phase = 'guess'; // 'guess' | 'try' | 'result'
  const guesses = { 1: null, 2: null, 3: null };
  let lamp = null; // null | 'small' | 'spot'
  let voiceMode = null; // null | 'direct' | 'mic'
  let pairs = {}; // strict 1-to-1: { [animal]: signal }
  let showPlayed = false;
  let respondedAnimals = [];
  let showUnpairedTip = false;

  // Animation & transient state (driven purely by ctx.onTick)
  let animTime = 0;
  let demo = null; // { kind: 's1'|'s2', t: number, switched: boolean }
  let voicePulse = 0; // seconds remaining for voice wave + speech bubble
  let showAnim = null; // { t: number, fired: number, activeIdx: number }
  let kidJump = { cat: 0, dog: 0, hen: 0, frog: 0 };
  let kidWaitQ = { cat: false, dog: false, hen: false, frog: false };
  let bellSwing = 0;
  let lampFade = 0; // smoothed 0 (small/off) -> 1 (spot)
  let sparkles = [];
  let dustMotes = [];
  for (let i = 0; i < 18; i++) {
    dustMotes.push({
      x: (i * 0.173) % 1,
      y: (i * 0.291) % 1,
      r: 1.4 + (i % 3) * 0.7,
      spd: 0.03 + (i % 4) * 0.014,
      ph: i * 1.1,
    });
  }

  // Drag / pointer interaction state
  let layoutW = 640;
  let layoutH = 400;
  let narrow = false;
  let hitZones = { smallLamp: null, spotLamp: null, actor: null, mic: null, cards: {}, slots: {} };
  let drag = null; // { signal, fromAnimal, pointerId, x, y, startX, startY, moved }
  let selectedCard = null; // signal id for tap-to-pair fallback
  let lastTs = null;
  let alive = true;

  // Audio state
  let localMuted = false;
  let fallbackAudioCtx = null;

  // Reduced motion preference
  const motionMQ = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reducedMotion = motionMQ ? motionMQ.matches : false;
  if (motionMQ && typeof motionMQ.addEventListener === 'function') {
    motionMQ.addEventListener('change', (e) => { reducedMotion = e.matches; }, { signal: ctx.signal });
  }

  // ---- Audio synthesis (Web Audio API, child-friendly & muted-safe) ----
  function isMuted() {
    if (localMuted) return true;
    if (ctx.audio) {
      if (ctx.audio.muted === true) return true;
      if (typeof ctx.audio.isMuted === 'function' && ctx.audio.isMuted()) return true;
    }
    return false;
  }

  function getAC() {
    if (isMuted()) return null;
    if (ctx.audio) {
      if (typeof ctx.audio.resume === 'function') {
        try { ctx.audio.resume(); } catch {}
      }
      if (typeof ctx.audio.getContext === 'function') {
        const ac = ctx.audio.getContext();
        if (ac) return ac;
      }
      const cand = ctx.audio.ctx || ctx.audio.context || ctx.audio.audioCtx || ctx.audio;
      if (cand && typeof cand.createOscillator === 'function') return cand;
    }
    if (!fallbackAudioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { fallbackAudioCtx = new AC(); } catch { return null; }
    }
    if (fallbackAudioCtx.state === 'suspended') {
      fallbackAudioCtx.resume().catch(() => {});
    }
    return fallbackAudioCtx;
  }

  function tone(ac, type, f0, f1, dur, vol, delay = 0) {
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, t0);
    if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.015, dur * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function playClick(bright) {
    const ac = getAC();
    if (!ac) return;
    tone(ac, 'triangle', bright ? 720 : 420, bright ? 980 : 210, 0.08, 0.12);
    if (bright) tone(ac, 'sine', 523, 523, 0.22, 0.07, 0.05);
  }

  function playPop() {
    const ac = getAC();
    if (!ac) return;
    tone(ac, 'sine', 290, 580, 0.09, 0.14);
  }

  function playSparkle() {
    const ac = getAC();
    if (!ac) return;
    [523, 659, 784, 1046].forEach((f, i) => {
      tone(ac, 'triangle', f, f, 0.18, 0.08, i * 0.055);
    });
  }

  function playVoice(loud) {
    const ac = getAC();
    if (!ac) return;
    const v = loud ? 0.15 : 0.04;
    // Playful 3-syllable contour matching "糟糕了！"
    const type = loud ? 'triangle' : 'sine';
    tone(ac, type, loud ? 392 : 340, loud ? 415 : 325, 0.16, v, 0.0);
    tone(ac, type, loud ? 440 : 350, loud ? 455 : 335, 0.17, v * 1.05, 0.18);
    tone(ac, type, loud ? 523 : 360, loud ? 330 : 290, 0.22, v * 0.85, 0.37);
    if (loud) {
      tone(ac, 'sine', 784, 830, 0.14, 0.04, 0.0);
      tone(ac, 'sine', 880, 660, 0.2, 0.04, 0.37);
    }
  }

  function playSignal(sig) {
    const ac = getAC();
    if (!ac) return;
    if (sig === 'red') tone(ac, 'sine', 523, 523, 0.28, 0.11);
    else if (sig === 'blue') tone(ac, 'sine', 659, 659, 0.28, 0.11);
    else if (sig === 'yellow') tone(ac, 'triangle', 784, 784, 0.28, 0.11);
    else if (sig === 'bell') {
      tone(ac, 'sine', 880, 880, 0.55, 0.11);
      tone(ac, 'sine', 1760, 1740, 0.40, 0.05);
      tone(ac, 'sine', 2480, 2450, 0.28, 0.03);
    }
  }

  function playAnimal(animal) {
    const ac = getAC();
    if (!ac) return;
    const d = 0.2;
    if (animal === 'cat') {
      tone(ac, 'triangle', 600, 920, 0.17, 0.11, d);
      tone(ac, 'triangle', 920, 560, 0.20, 0.10, d + 0.15);
    } else if (animal === 'dog') {
      tone(ac, 'sawtooth', 300, 175, 0.11, 0.07, d);
      tone(ac, 'sawtooth', 325, 190, 0.11, 0.07, d + 0.16);
    } else if (animal === 'hen') {
      tone(ac, 'triangle', 480, 670, 0.08, 0.11, d);
      tone(ac, 'triangle', 510, 420, 0.09, 0.10, d + 0.11);
      tone(ac, 'triangle', 490, 650, 0.08, 0.09, d + 0.23);
    } else if (animal === 'frog') {
      tone(ac, 'sawtooth', 165, 200, 0.13, 0.06, d);
      tone(ac, 'sawtooth', 155, 190, 0.14, 0.06, d + 0.17);
    }
  }

  function toggleMute() {
    if (ctx.audio && typeof ctx.audio.toggleMute === 'function') {
      ctx.audio.toggleMute();
      localMuted = typeof ctx.audio.muted === 'boolean' ? ctx.audio.muted : !localMuted;
    } else if (ctx.audio && typeof ctx.audio.toggle === 'function') {
      ctx.audio.toggle();
      localMuted = typeof ctx.audio.muted === 'boolean' ? ctx.audio.muted : !localMuted;
    } else if (ctx.audio && typeof ctx.audio.setMuted === 'function') {
      const next = !isMuted();
      ctx.audio.setMuted(next);
      localMuted = next;
    } else {
      localMuted = !localMuted;
    }
    syncMuteUI();
  }

  function syncMuteUI() {
    const m = isMuted();
    muteBtn.textContent = m ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', m ? 'true' : 'false');
    muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '靜音');
    muteBtn.title = m ? '開啟聲音' : '靜音';
  }

  // ---- Particle sparkles ----
  function spawnSparkles(cx, cy, count = 12) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = reducedMotion ? 10 : (28 + Math.random() * 48);
      sparkles.push({
        x: cx + (Math.random() - 0.5) * 30,
        y: cy + (Math.random() - 0.5) * 18,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (reducedMotion ? 0 : 20),
        life: 0.9 + Math.random() * 0.45,
        maxLife: 1.35,
        sz: 5 + Math.random() * 4,
        col: i % 2 === 0 ? '#ffe478' : '#ffffff',
      });
    }
  }

  // ---- Pairing helpers (strict 1-to-1) ----
  function findAnimalForSignal(sig) {
    for (const a of ANIMALS) {
      if (pairs[a] === sig) return a;
    }
    return null;
  }

  function resetShowStatus() {
    showAnim = null;
    showPlayed = false;
    respondedAnimals = [];
    showUnpairedTip = false;
    for (const a of ANIMALS) {
      kidJump[a] = 0;
      kidWaitQ[a] = false;
    }
  }

  function assignPair(targetAnimal, signal, fromAnimal = null) {
    const prevOnTarget = pairs[targetAnimal] || null;
    const owner = findAnimalForSignal(signal);
    if (owner && owner !== targetAnimal) {
      delete pairs[owner];
    }
    pairs[targetAnimal] = signal;
    if (fromAnimal && fromAnimal !== targetAnimal && prevOnTarget && prevOnTarget !== signal) {
      pairs[fromAnimal] = prevOnTarget;
    }
    resetShowStatus();
    if (phase === 'result') phase = 'try';
    playPop();
    renderUI();
  }

  function removeSignalFromPairs(sig) {
    const owner = findAnimalForSignal(sig);
    if (owner) {
      delete pairs[owner];
      resetShowStatus();
      if (phase === 'result') phase = 'try';
      renderUI();
    }
  }

  function normalizePairs(val) {
    const next = {};
    const usedS = new Set();
    const usedA = new Set();
    if (val && typeof val === 'object') {
      for (const [k, v] of Object.entries(val)) {
        let a = null;
        let s = null;
        if (ANIMALS.includes(k) && SIGNALS.includes(v)) { a = k; s = v; }
        else if (SIGNALS.includes(k) && ANIMALS.includes(v)) { s = k; a = v; }
        if (a && s && !usedA.has(a) && !usedS.has(s)) {
          next[a] = s;
          usedA.add(a);
          usedS.add(s);
        }
      }
    }
    pairs = next;
    resetShowStatus();
  }

  // ---- Actions ----
  function cancelTransients() {
    demo = null;
    drag = null;
    selectedCard = null;
    showAnim = null;
    voicePulse = 0;
    bellSwing = 0;
  }

  function setStep(n) {
    const next = Math.max(1, Math.min(3, Math.round(Number(n) || 1)));
    if (next === step && alive) {
      renderUI();
      return;
    }
    cancelTransients();
    step = next;
    // Preserve prior work if revisiting a step; otherwise start in guess phase
    if (step === 1) {
      if (guesses[1] === null) phase = 'guess';
      else phase = lamp === 'spot' ? 'result' : 'try';
      lampFade = lamp === 'spot' ? 1 : 0;
    } else if (step === 2) {
      if (guesses[2] === null) phase = 'guess';
      else phase = voiceMode === 'mic' ? 'result' : 'try';
    } else {
      if (guesses[3] === null) phase = 'guess';
      else phase = (showPlayed && respondedAnimals.length > 0) ? 'result' : 'try';
    }
    showUnpairedTip = false;
    renderUI();
  }

  function chooseGuess(id) {
    guesses[step] = id;
    phase = 'try';
    showUnpairedTip = false;
    playPop();
    renderUI();
  }

  function setLamp(mode, fromDemo = false) {
    if (!fromDemo) demo = null;
    lamp = mode;
    playClick(mode === 'spot');
    if (mode === 'spot' && step === 1) {
      if (phase === 'guess') phase = 'try';
      if (phase === 'try') {
        phase = 'result';
        playSparkle();
        spawnSparkles(layoutW * (narrow ? 0.84 : 0.86), layoutH * 0.34, 14);
      }
    }
    renderUI();
  }

  function setVoice(mode, fromDemo = false) {
    if (!fromDemo) demo = null;
    voiceMode = mode;
    voicePulse = 1.65;
    playVoice(mode === 'mic');
    if (mode === 'mic' && step === 2) {
      if (phase === 'guess') phase = 'try';
      if (phase === 'try') {
        phase = 'result';
        playSparkle();
        spawnSparkles(layoutW * (narrow ? 0.84 : 0.86), layoutH * 0.34, 14);
      }
    }
    renderUI();
  }

  function startShow() {
    if (step !== 3) return;
    if (phase === 'guess') phase = 'try';
    const count = Object.keys(pairs).length;
    resetShowStatus();
    if (count === 0) {
      // Allow testing empty stage: mark all kids waiting with "?" and show helpful tip
      showPlayed = true;
      showUnpairedTip = true;
      for (const a of ANIMALS) kidWaitQ[a] = true;
      playClick(false);
      renderUI();
      return;
    }
    showAnim = { t: 0, fired: 0, activeIdx: -1 };
    renderUI();
  }

  function startDemo() {
    if (phase === 'guess') phase = 'try';
    if (step === 1) {
      demo = { kind: 's1', t: 0, switched: false };
      lamp = 'small';
      playClick(false);
      renderUI();
    } else if (step === 2) {
      demo = { kind: 's2', t: 0, switched: false };
      voiceMode = 'direct';
      voicePulse = 1.1;
      playVoice(false);
      renderUI();
    } else if (step === 3) {
      demo = null;
      pairs = { cat: 'red', dog: 'blue', hen: 'yellow', frog: 'bell' };
      selectedCard = null;
      startShow();
    }
  }

  function retryStep() {
    cancelTransients();
    showUnpairedTip = false;
    guesses[step] = null;
    if (step === 1) {
      lamp = null;
      lampFade = 0;
    } else if (step === 2) {
      voiceMode = null;
    } else {
      pairs = {};
      resetShowStatus();
    }
    phase = 'guess';
    renderUI();
  }

  function resetAll() {
    cancelTransients();
    step = 1;
    phase = 'guess';
    guesses[1] = null;
    guesses[2] = null;
    guesses[3] = null;
    lamp = null;
    lampFade = 0;
    voiceMode = null;
    pairs = {};
    resetShowStatus();
    sparkles = [];
    renderUI();
  }

  // ---- UI Rendering (uses shared ck-ui-* classes only) ----
  function makeBtn(cls, text, onClick, attrs = {}) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.textContent = text;
    for (const [k, v] of Object.entries(attrs)) {
      if (v === true) b.setAttribute(k, '');
      else if (v !== false && v !== null && v !== undefined) b.setAttribute(k, String(v));
    }
    b.addEventListener('click', onClick, { signal: ctx.signal });
    return b;
  }

  function renderUI() {
    const content = STEP_CONTENT[step];
    canvas.setAttribute('aria-label', content.aria);
    syncMuteUI();

    tabBtns.forEach((b) => {
      const s = Number(b.dataset.step);
      const active = s === step;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;

    // Message card
    msgBodyEl.textContent = '';
    if (phase === 'guess') {
      phaseLabelEl.textContent = '先猜猜看';
      const q = document.createElement('p');
      q.className = 'a3-q';
      q.textContent = content.guessQ;
      msgBodyEl.appendChild(q);

      const box = document.createElement('div');
      box.className = 'a3-choices';
      for (const ch of content.choices) {
        const cls = guesses[step] === ch.id ? 'ck-ui-choice is-selected' : 'ck-ui-choice';
        box.appendChild(makeBtn(cls, ch.text, () => chooseGuess(ch.id)));
      }
      msgBodyEl.appendChild(box);
    } else if (phase === 'try') {
      phaseLabelEl.textContent = '動手試試看';
      if (step === 3 && showUnpairedTip) {
        const p = document.createElement('p');
        p.className = 'a3-line';
        p.textContent = content.needPair;
        msgBodyEl.appendChild(p);
      } else {
        for (const line of content.tryLines) {
          const p = document.createElement('p');
          p.className = 'a3-line';
          p.textContent = line;
          msgBodyEl.appendChild(p);
        }
      }
    } else {
      phaseLabelEl.textContent = '看結果';
      const v = document.createElement('p');
      v.className = 'a3-verdict';
      const right = guesses[step] === content.correct;
      v.textContent = right ? content.okTitle : content.noTitle;
      msgBodyEl.appendChild(v);

      const f = document.createElement('p');
      f.className = 'a3-line';
      f.textContent = content.finding;
      msgBodyEl.appendChild(f);

      const qt = document.createElement('p');
      qt.className = 'a3-quote';
      qt.textContent = content.quote;
      msgBodyEl.appendChild(qt);
    }

    // Control card: hide ops & retry before guessing
    const hideOps = phase === 'guess';
    opsEl.hidden = hideOps;
    secWrapEl.hidden = hideOps;
    opsEl.textContent = '';

    if (!hideOps) {
      if (step === 1) {
        const row = document.createElement('div');
        row.className = 'a3-op-row';
        row.appendChild(makeBtn(lamp === 'small' ? 'ck-ui-op is-on' : 'ck-ui-op', '🕯️ 小燈', () => setLamp('small'), { 'aria-pressed': lamp === 'small' ? 'true' : 'false' }));
        row.appendChild(makeBtn(lamp === 'spot' ? 'ck-ui-op is-on' : 'ck-ui-op', '🔦 聚光燈', () => setLamp('spot'), { 'aria-pressed': lamp === 'spot' ? 'true' : 'false' }));
        opsEl.appendChild(row);
        opsEl.appendChild(makeBtn('ck-ui-op', '示範', () => startDemo()));
      } else if (step === 2) {
        const row = document.createElement('div');
        row.className = 'a3-op-row';
        row.appendChild(makeBtn(voiceMode === 'direct' ? 'ck-ui-op is-on' : 'ck-ui-op', '🗣️ 直接說', () => setVoice('direct'), { 'aria-pressed': voiceMode === 'direct' ? 'true' : 'false' }));
        row.appendChild(makeBtn(voiceMode === 'mic' ? 'ck-ui-op is-on' : 'ck-ui-op', '🎤 用麥克風和喇叭', () => setVoice('mic'), { 'aria-pressed': voiceMode === 'mic' ? 'true' : 'false' }));
        opsEl.appendChild(row);
        opsEl.appendChild(makeBtn('ck-ui-op', '示範', () => startDemo()));
      } else {
        opsEl.appendChild(makeBtn('ck-ui-op', '開演', () => startShow(), { disabled: showAnim !== null }));
        opsEl.appendChild(makeBtn('ck-ui-op', '示範', () => startDemo(), { disabled: showAnim !== null }));
      }
    }
  }

  // ---- Canvas sizing via ResizeObserver ----
  function measure() {
    const rect = stageEl.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width || 640));
    narrow = w < 560;
    labEl.classList.toggle('is-narrow', narrow);
    const ratio = narrow ? 1.1 : 1.6;
    const h = Math.max(240, Math.min(480, Math.round(w / ratio)));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    layoutW = w;
    layoutH = h;
    canvas.style.height = h + 'px';
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const ro = new ResizeObserver(() => {
    if (!alive) return;
    measure();
    draw();
  });
  ro.observe(stageEl);

  // ---- Tick update loop (via ctx.onTick only) ----
  function update(dt) {
    animTime += dt;

    // Smooth spotlight dimming transition
    const targetLamp = lamp === 'spot' ? 1 : 0;
    lampFade += (targetLamp - lampFade) * Math.min(1, dt * (reducedMotion ? 10 : 7));

    if (voicePulse > 0) voicePulse = Math.max(0, voicePulse - dt);
    if (bellSwing > 0) bellSwing = Math.max(0, bellSwing - dt * 1.4);

    for (const a of ANIMALS) {
      if (kidJump[a] > 0) kidJump[a] = Math.max(0, kidJump[a] - dt * 1.35);
    }

    // Demo timelines
    if (demo) {
      demo.t += dt;
      if (demo.kind === 's1' && !demo.switched && demo.t >= 1.05) {
        demo.switched = true;
        setLamp('spot', true);
        demo = null;
      } else if (demo.kind === 's2' && !demo.switched && demo.t >= 1.25) {
        demo.switched = true;
        setVoice('mic', true);
        demo = null;
      }
    }

    // Step 3 show timeline (4 signals in order)
    if (showAnim) {
      const dur = 0.78;
      showAnim.t += dt;
      const idx = Math.floor(showAnim.t / dur);
      if (idx < 4 && idx >= showAnim.fired) {
        const sig = SIGNALS[idx];
        showAnim.fired = idx + 1;
        showAnim.activeIdx = idx;
        playSignal(sig);
        if (sig === 'bell') bellSwing = 1.0;
        const owner = findAnimalForSignal(sig);
        if (owner) {
          kidJump[owner] = 1.0;
          if (!respondedAnimals.includes(owner)) respondedAnimals.push(owner);
          playAnimal(owner);
        }
      } else if (idx >= 4) {
        showAnim = null;
        showPlayed = true;
        for (const a of ANIMALS) {
          kidWaitQ[a] = !respondedAnimals.includes(a);
        }
        if (respondedAnimals.length > 0) {
          phase = 'result';
          playSparkle();
          spawnSparkles(layoutW * 0.62, layoutH * 0.36, 14);
        }
        renderUI();
      }
    }

    // Sparkles
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const p = sparkles[i];
      p.life -= dt;
      if (p.life <= 0) {
        sparkles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (!reducedMotion) p.vy += 45 * dt;
    }

    // Dust motes drifting in spotlight beam
    for (const m of dustMotes) {
      m.y -= m.spd * dt * (reducedMotion ? 0.25 : 1);
      if (m.y < 0) m.y = 1;
    }
  }

  // ---- Drawing primitives ----
  function rrect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.arcTo(x + w, y, x + w, y + h, rr);
    c.arcTo(x + w, y + h, x, y + h, rr);
    c.arcTo(x, y + h, x, y, rr);
    c.arcTo(x, y, x + w, y, rr);
    c.closePath();
  }

  function drawStar(cx, cy, r, inner, fill) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (Math.PI * i) / 5;
      const rad = i % 2 === 0 ? r : inner;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.fillStyle = fill;
    c.fill();
  }

  function drawSparkles() {
    for (const p of sparkles) {
      const a = Math.max(0, p.life / p.maxLife);
      c.save();
      c.globalAlpha = a;
      c.translate(p.x, p.y);
      c.fillStyle = p.col;
      c.beginPath();
      c.moveTo(0, -p.sz);
      c.quadraticCurveTo(p.sz * 0.2, -p.sz * 0.2, p.sz, 0);
      c.quadraticCurveTo(p.sz * 0.2, p.sz * 0.2, 0, p.sz);
      c.quadraticCurveTo(-p.sz * 0.2, p.sz * 0.2, -p.sz, 0);
      c.quadraticCurveTo(-p.sz * 0.2, -p.sz * 0.2, 0, -p.sz);
      c.fill();
      c.restore();
    }
  }

  function drawBubble(cx, cy, text, opts = {}) {
    const padX = opts.padX || 12;
    const bh = opts.h || 32;
    const font = opts.font || `700 15px ${FONT}`;
    c.save();
    c.font = font;
    const tw = c.measureText(text).width;
    const bw = Math.max(opts.minW || 38, tw + padX * 2);
    // Clamp horizontally inside canvas
    let bx = cx - bw / 2;
    if (bx < 6) bx = 6;
    if (bx + bw > layoutW - 6) bx = layoutW - 6 - bw;
    const by = Math.max(6, cy - bh);

    // Shadow
    c.fillStyle = 'rgba(20, 30, 40, 0.2)';
    rrect(bx + 1, by + 3, bw, bh, 12);
    c.fill();

    // Fill & border
    c.fillStyle = opts.bg || '#fffdf9';
    c.strokeStyle = opts.border || '#1f555c';
    c.lineWidth = opts.lineWidth || 2;
    rrect(bx, by, bw, bh, 12);
    c.fill();
    c.stroke();

    // Pointer tail
    const tailX = Math.max(bx + 12, Math.min(bx + bw - 12, opts.tailX !== undefined ? opts.tailX : cx));
    c.fillStyle = opts.bg || '#fffdf9';
    c.beginPath();
    c.moveTo(tailX - 6, by + bh - 1);
    c.lineTo(tailX, by + bh + 8);
    c.lineTo(tailX + 6, by + bh - 1);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(tailX - 6, by + bh - 0.5);
    c.lineTo(tailX, by + bh + 8);
    c.lineTo(tailX + 6, by + bh - 0.5);
    c.stroke();

    c.fillStyle = opts.fg || '#1f3436';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(text, bx + bw / 2, by + bh / 2 + 1);
    c.restore();
  }

  function drawCurtains(stageW, floorY, sideW, topH) {
    // Left curtain pleats
    const lg = c.createLinearGradient(0, 0, sideW, 0);
    lg.addColorStop(0, '#781c22');
    lg.addColorStop(0.5, '#ba3940');
    lg.addColorStop(0.85, '#8c2228');
    lg.addColorStop(1, '#c9494f');
    c.fillStyle = lg;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(sideW * 1.15, 0);
    c.quadraticCurveTo(sideW * 0.58, floorY * 0.45, sideW * 0.72, floorY * 0.62);
    c.quadraticCurveTo(sideW * 0.95, floorY * 0.85, sideW * 0.88, floorY);
    c.lineTo(0, floorY);
    c.closePath();
    c.fill();

    // Pleat shading lines
    c.strokeStyle = 'rgba(60, 8, 12, 0.28)';
    c.lineWidth = 2;
    for (let i = 1; i <= 2; i++) {
      const x = sideW * (0.28 * i);
      c.beginPath();
      c.moveTo(x, 0);
      c.quadraticCurveTo(x * 0.75, floorY * 0.5, x * 0.92, floorY);
      c.stroke();
    }

    // Golden tieback
    c.strokeStyle = '#ebc064';
    c.lineWidth = Math.max(3, sideW * 0.14);
    c.beginPath();
    c.moveTo(0, floorY * 0.56);
    c.quadraticCurveTo(sideW * 0.35, floorY * 0.66, sideW * 0.72, floorY * 0.60);
    c.stroke();

    // Right edge mini drape
    const rw = sideW * 0.68;
    const rg = c.createLinearGradient(stageW - rw, 0, stageW, 0);
    rg.addColorStop(0, '#c6464c');
    rg.addColorStop(0.6, '#93242a');
    rg.addColorStop(1, '#6d171c');
    c.fillStyle = rg;
    c.beginPath();
    c.moveTo(stageW, 0);
    c.lineTo(stageW - rw * 1.1, 0);
    c.quadraticCurveTo(stageW - rw * 0.5, floorY * 0.5, stageW - rw * 0.75, floorY);
    c.lineTo(stageW, floorY);
    c.closePath();
    c.fill();

    // Scalloped top valance
    const scallops = Math.max(5, Math.round(stageW / 44));
    const sw = stageW / scallops;
    const vg = c.createLinearGradient(0, 0, 0, topH);
    vg.addColorStop(0, '#8d1e24');
    vg.addColorStop(0.7, '#c43e44');
    vg.addColorStop(1, '#9c252b');
    c.fillStyle = vg;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(stageW, 0);
    c.lineTo(stageW, topH * 0.76);
    for (let i = scallops - 1; i >= 0; i--) {
      c.quadraticCurveTo(i * sw + sw * 0.5, topH * 1.16, i * sw, topH * 0.76);
    }
    c.closePath();
    c.fill();

    // Golden scallop trim
    c.strokeStyle = '#ecc268';
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(0, topH * 0.76);
    for (let i = 0; i < scallops; i++) {
      c.quadraticCurveTo(i * sw + sw * 0.5, topH * 1.16, (i + 1) * sw, topH * 0.76);
    }
    c.stroke();
  }

  function drawWoodStage(stageW, floorY, height) {
    const fg = c.createLinearGradient(0, floorY, 0, height);
    fg.addColorStop(0, '#dfaf78');
    fg.addColorStop(0.35, '#c78f54');
    fg.addColorStop(1, '#8f5e30');
    c.fillStyle = fg;
    c.beginPath();
    c.moveTo(0, floorY);
    c.lineTo(stageW, floorY);
    c.lineTo(stageW + 10, floorY + 26);
    c.lineTo(0, floorY + 26);
    c.closePath();
    c.fill();

    // Stage apron front edge
    c.fillStyle = '#7e4e25';
    c.fillRect(0, floorY + 26, stageW + 10, Math.max(0, height - (floorY + 26)));

    // Plank perspective lines
    c.strokeStyle = 'rgba(100, 56, 20, 0.24)';
    c.lineWidth = 1.5;
    const stepX = Math.max(24, stageW / 7);
    for (let x = stepX; x < stageW; x += stepX) {
      c.beginPath();
      c.moveTo(x, floorY);
      c.lineTo(x + (x - stageW * 0.5) * 0.12, floorY + 26);
      c.stroke();
    }
  }

  function drawHenActor(cx, footY, scale, opts = {}) {
    const breath = reducedMotion ? 0 : Math.sin(animTime * 2.4) * 1.8;
    const blink = !reducedMotion && ((animTime % 3.6) > 3.45);
    const cheer = opts.cheer || 0;
    const speaking = opts.speaking || false;

    c.save();
    c.translate(cx, footY);
    c.scale(scale, scale);

    if (opts.dimGhost) {
      // Soft slight double ghost simulating blur under dim light
      c.save();
      c.globalAlpha = 0.28;
      c.translate(3, 1);
      drawHenBody(breath, blink, cheer, speaking);
      c.restore();
    }

    drawHenBody(breath, blink, cheer, speaking);

    if (opts.darkOverlay > 0) {
      c.save();
      c.globalAlpha = opts.darkOverlay;
      c.fillStyle = '#252b3d';
      c.beginPath();
      c.ellipse(0, -54 + breath, 29, 50, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    c.restore();
  }

  function drawHenBody(breath, blink, cheer, speaking) {
    // Contact shadow
    c.fillStyle = 'rgba(40, 22, 8, 0.28)';
    c.beginPath();
    c.ellipse(0, 1, 24, 6.5, 0, 0, Math.PI * 2);
    c.fill();

    // Boots
    c.fillStyle = '#d98a32';
    c.beginPath();
    c.ellipse(-8, -3, 7, 4.5, 0, 0, Math.PI * 2);
    c.ellipse(8, -3, 7, 4.5, 0, 0, Math.PI * 2);
    c.fill();

    // Legs
    c.strokeStyle = '#e5a44d';
    c.lineWidth = 4.5;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-7, -22);
    c.lineTo(-7, -4);
    c.moveTo(7, -22);
    c.lineTo(7, -4);
    c.stroke();

    // Cream shirt + red feathered hen poncho
    c.fillStyle = '#fff5e4';
    rrect(-16, -54 + breath, 32, 34, 12);
    c.fill();

    const wingLift = cheer * 14 + (reducedMotion ? 0 : Math.sin(animTime * 3.1) * 2);
    // Left wing arm
    c.save();
    c.translate(-16, -46 + breath);
    c.rotate(-0.35 - wingLift * 0.045);
    c.fillStyle = '#cf3f39';
    c.beginPath();
    c.ellipse(-6, 4, 11, 7, -0.2, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // Right wing arm holding little wheat stalk
    c.save();
    c.translate(16, -46 + breath);
    c.rotate(0.35 + wingLift * 0.045);
    c.fillStyle = '#cf3f39';
    c.beginPath();
    c.ellipse(6, 4, 11, 7, 0.2, 0, Math.PI * 2);
    c.fill();
    // Tiny wheat prop
    c.strokeStyle = '#e8b948';
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(10, 4);
    c.lineTo(18, -14);
    c.stroke();
    c.fillStyle = '#f2c95c';
    c.beginPath();
    c.ellipse(18, -14, 3.5, 6, 0.4, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // Poncho body with scalloped feathers
    const pg = c.createLinearGradient(0, -54 + breath, 0, -20 + breath);
    pg.addColorStop(0, '#dc4943');
    pg.addColorStop(1, '#aa2c28');
    c.fillStyle = pg;
    c.beginPath();
    c.moveTo(-17, -50 + breath);
    c.lineTo(17, -50 + breath);
    c.lineTo(22, -24 + breath);
    for (let x = 22; x >= -22; x -= 11) {
      c.quadraticCurveTo(x - 5.5, -16 + breath, x - 11, -24 + breath);
    }
    c.closePath();
    c.fill();

    // Apron pocket
    c.fillStyle = '#fcecd0';
    rrect(-9, -40 + breath, 18, 12, 4);
    c.fill();

    // Head base (cute red hen hood behind face)
    const hy = -73 + breath;
    c.fillStyle = '#d33e38';
    c.beginPath();
    c.arc(0, hy - 2, 24, 0, Math.PI * 2);
    c.fill();

    // Crimson comb on top
    c.fillStyle = '#e8383f';
    c.beginPath();
    c.arc(-8, hy - 24, 6.5, 0, Math.PI * 2);
    c.arc(0, hy - 27, 7.5, 0, Math.PI * 2);
    c.arc(8, hy - 23, 6.5, 0, Math.PI * 2);
    c.fill();

    // Face
    c.fillStyle = '#f8d4b7';
    c.beginPath();
    c.ellipse(0, hy + 2, 18, 16, 0, 0, Math.PI * 2);
    c.fill();

    // Orange mask beak perched on forehead brim
    c.fillStyle = '#f49a28';
    c.beginPath();
    c.moveTo(-7, hy - 14);
    c.lineTo(0, hy - 5);
    c.lineTo(7, hy - 14);
    c.closePath();
    c.fill();

    // Little red cheek wattles of mask
    c.fillStyle = '#dc3c3e';
    c.beginPath();
    c.arc(-18, hy - 2, 4.5, 0, Math.PI * 2);
    c.arc(18, hy - 2, 4.5, 0, Math.PI * 2);
    c.fill();

    // Rosy cheeks
    c.fillStyle = 'rgba(240, 128, 120, 0.55)';
    c.beginPath();
    c.ellipse(-10, hy + 5, 4, 2.5, 0, 0, Math.PI * 2);
    c.ellipse(10, hy + 5, 4, 2.5, 0, 0, Math.PI * 2);
    c.fill();

    // Eyes
    if (blink) {
      c.strokeStyle = '#2b201c';
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(-9, hy + 1);
      c.lineTo(-4, hy + 1);
      c.moveTo(4, hy + 1);
      c.lineTo(9, hy + 1);
      c.stroke();
    } else {
      c.fillStyle = '#2b201c';
      c.beginPath();
      c.arc(-6.5, hy + 1, 2.9, 0, Math.PI * 2);
      c.arc(6.5, hy + 1, 2.9, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(-5.6, hy + 0.1, 1.0, 0, Math.PI * 2);
      c.arc(7.4, hy + 0.1, 1.0, 0, Math.PI * 2);
      c.fill();
    }

    // Mouth
    if (speaking) {
      c.fillStyle = '#a83636';
      c.beginPath();
      c.ellipse(0, hy + 10, 5, 4.5, 0, 0, Math.PI * 2);
      c.fill();
    } else {
      c.strokeStyle = '#6c3426';
      c.lineWidth = 2;
      c.beginPath();
      c.arc(0, hy + 7, 5, 0.2, Math.PI - 0.2);
      c.stroke();
    }
  }

  function drawSmallLamp(cx, footY, lit, scale = 1) {
    c.save();
    c.translate(cx, footY);
    c.scale(scale, scale);

    // Stool
    c.fillStyle = '#8b5d34';
    rrect(-18, -14, 36, 6, 3);
    c.fill();
    c.fillStyle = '#6b4423';
    c.fillRect(-13, -8, 5, 8);
    c.fillRect(8, -8, 5, 8);

    // Dim tiny glow when lit
    if (lit) {
      const flick = reducedMotion ? 1 : (0.88 + Math.sin(animTime * 9) * 0.12);
      const rg = c.createRadialGradient(0, -32, 2, 0, -32, 56 * flick);
      rg.addColorStop(0, 'rgba(255, 224, 130, 0.62)');
      rg.addColorStop(0.45, 'rgba(255, 190, 90, 0.20)');
      rg.addColorStop(1, 'rgba(255, 170, 60, 0)');
      c.fillStyle = rg;
      c.beginPath();
      c.arc(0, -32, 56 * flick, 0, Math.PI * 2);
      c.fill();
    }

    // Lantern base & cap
    c.fillStyle = '#53626e';
    rrect(-10, -21, 20, 7, 2);
    c.fill();
    // Glass cylinder
    c.fillStyle = lit ? 'rgba(255, 232, 160, 0.85)' : 'rgba(180, 198, 212, 0.45)';
    c.strokeStyle = '#3c4852';
    c.lineWidth = 1.8;
    rrect(-8, -42, 16, 21, 3);
    c.fill();
    c.stroke();

    // Flame
    if (lit) {
      const sway = reducedMotion ? 0 : Math.sin(animTime * 11) * 1.2;
      c.fillStyle = '#ff9824';
      c.beginPath();
      c.moveTo(-4, -27);
      c.quadraticCurveTo(sway, -40, 4, -27);
      c.closePath();
      c.fill();
      c.fillStyle = '#fff5b0';
      c.beginPath();
      c.ellipse(sway * 0.5, -29, 2, 4, 0, 0, Math.PI * 2);
      c.fill();
    }

    // Cap + ring handle
    c.fillStyle = '#475561';
    c.beginPath();
    c.moveTo(-12, -42);
    c.lineTo(12, -42);
    c.lineTo(7, -49);
    c.lineTo(-7, -49);
    c.closePath();
    c.fill();
    c.strokeStyle = '#6f7e8a';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(0, -52, 4.5, Math.PI, 0);
    c.stroke();

    c.restore();
  }

  function drawSpotlightFixture(cx, topY, intensity, targetX, floorY, spreadW) {
    // Rigging bar
    c.strokeStyle = '#53606e';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(cx - 38, topY - 4);
    c.lineTo(cx + 38, topY - 4);
    c.stroke();

    // Straight spotlight beam cone (drawn behind lamp head)
    if (intensity > 0.02) {
      c.save();
      const beamTopY = topY + 24;
      const g = c.createLinearGradient(cx, beamTopY, targetX, floorY + 14);
      g.addColorStop(0, `rgba(255, 250, 200, ${0.70 * intensity})`);
      g.addColorStop(0.55, `rgba(255, 240, 150, ${0.32 * intensity})`);
      g.addColorStop(1, `rgba(255, 232, 130, ${0.12 * intensity})`);
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(cx - 12, beamTopY);
      c.lineTo(cx + 12, beamTopY);
      c.lineTo(targetX + spreadW, floorY + 12);
      c.lineTo(targetX - spreadW, floorY + 12);
      c.closePath();
      c.fill();

      // Floor bright elliptical pool
      const pg = c.createRadialGradient(targetX, floorY + 6, 4, targetX, floorY + 6, spreadW * 1.05);
      pg.addColorStop(0, `rgba(255, 248, 195, ${0.65 * intensity})`);
      pg.addColorStop(1, 'rgba(255, 240, 140, 0)');
      c.fillStyle = pg;
      c.beginPath();
      c.ellipse(targetX, floorY + 6, spreadW * 1.02, 15, 0, 0, Math.PI * 2);
      c.fill();

      // Subtle floating dust motes inside the cone
      for (const m of dustMotes) {
        const t = m.y;
        const hw = 10 + (spreadW - 10) * t;
        const mx = cx + (m.x * 2 - 1) * hw * 0.85;
        const my = beamTopY + (floorY - beamTopY) * t;
        c.fillStyle = `rgba(255, 252, 220, ${intensity * (0.28 + 0.25 * Math.sin(animTime * 2 + m.ph))})`;
        c.beginPath();
        c.arc(mx, my, m.r, 0, Math.PI * 2);
        c.fill();
      }
      c.restore();
    }

    // Can housing
    c.save();
    c.translate(cx, topY);
    c.fillStyle = '#33404e';
    c.fillRect(-3, -6, 6, 12);
    c.fillStyle = '#404e5e';
    rrect(-15, 4, 30, 19, 6);
    c.fill();
    c.strokeStyle = '#6f8091';
    c.lineWidth = 1.5;
    c.stroke();

    // Lens
    c.fillStyle = intensity > 0.1 ? '#fff6bd' : '#7b8a99';
    c.beginPath();
    c.ellipse(0, 23, 13, 4.5, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawMicAndSpeaker(micX, spkX, floorY, scale, micActive, vibStrength) {
    // Floor cable connecting mic -> speaker
    c.save();
    c.strokeStyle = micActive ? '#f2c152' : '#404d58';
    c.lineWidth = micActive ? 3.2 : 2.5;
    c.beginPath();
    c.moveTo(micX, floorY - 3 * scale);
    c.quadraticCurveTo((micX + spkX) / 2, floorY + 12 * scale, spkX - 6 * scale, floorY - 2 * scale);
    c.stroke();
    c.restore();

    // Microphone stand
    c.save();
    c.translate(micX, floorY);
    c.scale(scale, scale);
    c.fillStyle = '#2d3742';
    c.beginPath();
    c.ellipse(0, 0, 12, 4, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#465461';
    c.lineWidth = 3.5;
    c.beginPath();
    c.moveTo(0, -2);
    c.lineTo(0, -56);
    c.stroke();
    // Handle & angled mic head pointing left toward actor
    c.translate(0, -58);
    c.rotate(-0.55);
    c.fillStyle = '#2a333d';
    rrect(-4, -12, 8, 18, 3);
    c.fill();
    c.fillStyle = micActive ? '#f3c862' : '#b4c2cd';
    c.beginPath();
    c.arc(0, -16, 7.5, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#5f6f7d';
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(-6, -16);
    c.lineTo(6, -16);
    c.stroke();
    c.restore();

    // Theater box speaker on short stand
    const shake = (micActive && !reducedMotion) ? Math.sin(animTime * 48) * 2.2 * vibStrength : 0;
    c.save();
    c.translate(spkX + shake, floorY);
    c.scale(scale, scale);
    // Tripod base
    c.strokeStyle = '#3a4652';
    c.lineWidth = 3.5;
    c.beginPath();
    c.moveTo(0, -18);
    c.lineTo(-14, 0);
    c.moveTo(0, -18);
    c.lineTo(14, 0);
    c.stroke();

    // Cabinet
    const cg = c.createLinearGradient(-18, -76, 18, -18);
    cg.addColorStop(0, '#44525e');
    cg.addColorStop(1, '#263038');
    c.fillStyle = cg;
    c.strokeStyle = micActive ? '#f2c152' : '#657482';
    c.lineWidth = 2;
    rrect(-18, -76, 36, 58, 6);
    c.fill();
    c.stroke();

    // Woofer cone (facing right toward audience!)
    const conePulse = (micActive && !reducedMotion) ? Math.sin(animTime * 42) * 2.5 * vibStrength : 0;
    c.fillStyle = '#182028';
    c.beginPath();
    c.arc(2, -38, 13, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#7e8f9e';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(2 + conePulse * 0.4, -38, 9.5 + conePulse * 0.5, 0, Math.PI * 2);
    c.stroke();
    c.fillStyle = '#4c5b69';
    c.beginPath();
    c.arc(2 + conePulse * 0.6, -38, 4.5, 0, Math.PI * 2);
    c.fill();

    // Tweeter
    c.fillStyle = '#182028';
    c.beginPath();
    c.arc(2, -62, 6, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#728391';
    c.beginPath();
    c.arc(2, -62, 2.5, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawBackRowKid(cx, seatY, scale, dimmed = false) {
    const breath = reducedMotion ? 0 : Math.sin(animTime * 2.1 + 1.1) * 1.4;
    const blink = !reducedMotion && (((animTime + 1.3) % 4.0) > 3.84);
    c.save();
    c.translate(cx, seatY);
    c.scale(scale, scale);

    // Theater seat back behind kid
    c.fillStyle = dimmed ? '#6a4b52' : '#964e5a';
    c.strokeStyle = dimmed ? '#52383e' : '#733842';
    c.lineWidth = 2;
    rrect(2, -46, 20, 56, 8);
    c.fill();
    c.stroke();

    // Seat cushion
    c.fillStyle = dimmed ? '#5e4047' : '#85424d';
    rrect(-24, -6, 40, 14, 6);
    c.fill();

    // Kid sitting facing LEFT toward stage
    // Torso sweater (warm teal)
    c.fillStyle = '#3b8c91';
    rrect(-13, -32 + breath, 22, 28, 9);
    c.fill();
    // Arm resting gently forward
    c.fillStyle = '#32787c';
    c.beginPath();
    c.ellipse(-12, -16 + breath, 10, 5.5, 0.25, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#f2c7a5';
    c.beginPath();
    c.arc(-20, -14 + breath, 4.5, 0, Math.PI * 2);
    c.fill();

    // Head facing left (profile-3/4)
    const hy = -50 + breath;
    c.fillStyle = '#f2c7a5';
    c.beginPath();
    c.arc(-4, hy, 18, 0, Math.PI * 2);
    c.fill();
    // Cute nose bump on left
    c.beginPath();
    c.arc(-21, hy + 2, 3.5, 0, Math.PI * 2);
    c.fill();
    // Hair
    c.fillStyle = '#3a2b24';
    c.beginPath();
    c.arc(-1, hy - 5, 19, Math.PI * 0.9, Math.PI * 2.15);
    c.quadraticCurveTo(15, hy + 14, 2, hy + 8);
    c.quadraticCurveTo(4, hy - 2, -10, hy - 6);
    c.closePath();
    c.fill();
    // Ear (on right/viewer side)
    c.fillStyle = '#eec09d';
    c.beginPath();
    c.arc(2, hy + 2, 5, 0, Math.PI * 2);
    c.fill();

    // Eye looking left
    if (blink) {
      c.strokeStyle = '#2b201c';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-16, hy + 0.5);
      c.lineTo(-10, hy + 0.5);
      c.stroke();
    } else {
      c.fillStyle = '#2b201c';
      c.beginPath();
      c.arc(-13, hy + 0.5, 2.7, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#fff';
      c.beginPath();
      c.arc(-14, hy - 0.5, 0.9, 0, Math.PI * 2);
      c.fill();
    }

    // Rosy cheek
    c.fillStyle = 'rgba(235, 125, 118, 0.5)';
    c.beginPath();
    c.ellipse(-10, hy + 6, 3.5, 2.2, 0, 0, Math.PI * 2);
    c.fill();

    // Smile
    c.strokeStyle = '#6c3426';
    c.lineWidth = 1.9;
    c.beginPath();
    c.arc(-16, hy + 7, 4.5, 0.15, Math.PI * 0.65);
    c.stroke();

    c.restore();
  }

  function drawEmptySeatBack(x, y, scale, withSoftHead) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    c.fillStyle = 'rgba(130, 82, 92, 0.62)';
    rrect(-8, -32, 16, 40, 7);
    c.fill();
    c.fillStyle = 'rgba(105, 62, 72, 0.58)';
    rrect(-22, -4, 30, 11, 5);
    c.fill();
    if (withSoftHead) {
      c.fillStyle = 'rgba(72, 56, 52, 0.45)';
      c.beginPath();
      c.arc(-8, -32, 12, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = 'rgba(92, 120, 130, 0.4)';
      rrect(-16, -22, 16, 20, 6);
      c.fill();
    }
    c.restore();
  }

  // ---- Signal Icon renderer ----
  function drawSignalIcon(sig, cx, cy, r, lit = true) {
    const meta = SIGNAL_META[sig];
    c.save();
    c.translate(cx, cy);
    if (sig === 'bell') {
      const ang = lit && !reducedMotion ? Math.sin(animTime * 22) * 0.16 * Math.max(0.2, bellSwing) : 0;
      c.rotate(ang);
      c.fillStyle = lit ? '#f2c14b' : '#b89448';
      c.strokeStyle = '#734d12';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(0, -r * 0.85);
      c.bezierCurveTo(r * 0.72, -r * 0.75, r * 0.72, r * 0.25, r * 0.92, r * 0.52);
      c.lineTo(-r * 0.92, r * 0.52);
      c.bezierCurveTo(-r * 0.72, r * 0.25, -r * 0.72, -r * 0.75, 0, -r * 0.85);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = '#fff3b8';
      c.beginPath();
      c.ellipse(-r * 0.26, -r * 0.2, r * 0.14, r * 0.34, 0.25, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#734d12';
      c.beginPath();
      c.arc(0, r * 0.62, r * 0.22, 0, Math.PI * 2);
      c.fill();
    } else {
      if (lit) {
        c.fillStyle = meta.glow;
        c.beginPath();
        c.arc(0, 0, r * 1.4, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = lit ? meta.color : '#586270';
      c.strokeStyle = lit ? '#fff8df' : '#353e4a';
      c.lineWidth = 1.8;
      c.beginPath();
      c.arc(0, 0, r, 0, Math.PI * 2);
      c.fill();
      c.stroke();

      // Inner accessible pattern motif
      c.fillStyle = lit ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.35)';
      if (sig === 'red') {
        c.beginPath();
        c.arc(0, 0, r * 0.42, 0, Math.PI * 2);
        c.fill();
      } else if (sig === 'blue') {
        c.beginPath();
        c.moveTo(0, -r * 0.52);
        c.lineTo(r * 0.48, r * 0.38);
        c.lineTo(-r * 0.48, r * 0.38);
        c.closePath();
        c.fill();
      } else if (sig === 'yellow') {
        drawStar(0, 0, r * 0.58, r * 0.26, lit ? '#fffde6' : 'rgba(255,255,255,0.38)');
      }
      // Glossy dot
      c.fillStyle = 'rgba(255,255,255,0.5)';
      c.beginPath();
      c.arc(-r * 0.32, -r * 0.36, r * 0.18, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  function drawStageBell(cx, cy, r, ringing) {
    const swing = (ringing && !reducedMotion) ? Math.sin(animTime * 28) * 0.28 * bellSwing : 0;
    c.save();
    c.translate(cx, cy);
    // Support bracket
    c.strokeStyle = '#6c4928';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(-r * 0.9, -r * 0.95);
    c.lineTo(0, -r * 0.95);
    c.stroke();

    c.rotate(swing);
    if (ringing) {
      c.strokeStyle = 'rgba(255, 224, 110, 0.8)';
      c.lineWidth = 2.4;
      for (const side of [-1, 1]) {
        c.beginPath();
        c.arc(side * r * 0.3, 0, r * 1.25, side > 0 ? -0.6 : Math.PI - 0.6, side > 0 ? 0.6 : Math.PI + 0.6);
        c.stroke();
      }
    }
    // Red ribbon bow
    c.fillStyle = '#d9484e';
    c.beginPath();
    c.ellipse(-6, -r * 0.82, 6, 3.5, -0.3, 0, Math.PI * 2);
    c.ellipse(6, -r * 0.82, 6, 3.5, 0.3, 0, Math.PI * 2);
    c.fill();

    drawSignalIcon('bell', 0, 0, r, true);
    c.restore();
  }

  function drawMiniKid(animal, cx, baseY, scale, jumping, waitingQ) {
    const meta = ANIMAL_META[animal];
    const bounceY = jumping > 0
      ? -Math.sin(Math.min(1, jumping) * Math.PI) * (reducedMotion ? 8 : 16)
      : (reducedMotion ? 0 : Math.sin(animTime * 2.2 + ANIMALS.indexOf(animal)) * 1.2);
    const blink = !reducedMotion && (((animTime + ANIMALS.indexOf(animal) * 0.9) % 3.8) > 3.66);

    c.save();
    c.translate(cx, baseY + bounceY);
    c.scale(scale, scale);

    // Shoulders
    c.fillStyle = meta.shirt;
    rrect(-18, -22, 36, 26, 11);
    c.fill();

    // Raised arms when jumping happily
    if (jumping > 0.1) {
      c.strokeStyle = meta.shirt;
      c.lineWidth = 6.5;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-16, -15);
      c.lineTo(-24, -30);
      c.moveTo(16, -15);
      c.lineTo(24, -30);
      c.stroke();
    }

    // Animal ears / headband cues
    const hy = -38;
    if (animal === 'cat') {
      c.fillStyle = '#403028';
      c.beginPath();
      c.moveTo(-16, hy - 8);
      c.lineTo(-19, hy - 26);
      c.lineTo(-5, hy - 16);
      c.moveTo(16, hy - 8);
      c.lineTo(19, hy - 26);
      c.lineTo(5, hy - 16);
      c.fill();
      c.fillStyle = '#f2a5a0';
      c.beginPath();
      c.moveTo(-14, hy - 11);
      c.lineTo(-16, hy - 21);
      c.lineTo(-8, hy - 15);
      c.moveTo(14, hy - 11);
      c.lineTo(16, hy - 21);
      c.lineTo(8, hy - 15);
      c.fill();
    } else if (animal === 'dog') {
      c.fillStyle = '#8b5e3c';
      c.beginPath();
      c.ellipse(-19, hy - 4, 6.5, 13, 0.35, 0, Math.PI * 2);
      c.ellipse(19, hy - 4, 6.5, 13, -0.35, 0, Math.PI * 2);
      c.fill();
    } else if (animal === 'hen') {
      c.fillStyle = '#e53d42';
      c.beginPath();
      c.arc(-6, hy - 19, 5.5, 0, Math.PI * 2);
      c.arc(0, hy - 22, 6.5, 0, Math.PI * 2);
      c.arc(6, hy - 19, 5.5, 0, Math.PI * 2);
      c.fill();
    } else if (animal === 'frog') {
      c.fillStyle = '#5ab568';
      c.beginPath();
      c.arc(-10, hy - 18, 6.5, 0, Math.PI * 2);
      c.arc(10, hy - 18, 6.5, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#fff';
      c.beginPath();
      c.arc(-10, hy - 18, 3.6, 0, Math.PI * 2);
      c.arc(10, hy - 18, 3.6, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#1f2b22';
      c.beginPath();
      c.arc(-10, hy - 18, 1.8, 0, Math.PI * 2);
      c.arc(10, hy - 18, 1.8, 0, Math.PI * 2);
      c.fill();
    }

    // Hair back + head
    c.fillStyle = meta.hair;
    c.beginPath();
    c.arc(0, hy - 2, 18.5, 0, Math.PI * 2);
    c.fill();
    if (meta.style === 'puffs') {
      c.beginPath();
      c.arc(-18, hy - 10, 7.5, 0, Math.PI * 2);
      c.arc(18, hy - 10, 7.5, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = meta.skin;
    c.beginPath();
    c.arc(0, hy + 2, 15.5, 0, Math.PI * 2);
    c.fill();

    // Bangs
    c.fillStyle = meta.hair;
    c.beginPath();
    c.arc(0, hy - 1, 16, Math.PI * 1.05, Math.PI * 1.95);
    c.quadraticCurveTo(0, hy - 5, -15, hy - 4);
    c.closePath();
    c.fill();

    // Eyes
    if (blink) {
      c.strokeStyle = '#241a16';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-8, hy + 3);
      c.lineTo(-3, hy + 3);
      c.moveTo(3, hy + 3);
      c.lineTo(8, hy + 3);
      c.stroke();
    } else {
      c.fillStyle = '#241a16';
      c.beginPath();
      c.arc(-5.5, hy + 3, 2.5, 0, Math.PI * 2);
      c.arc(5.5, hy + 3, 2.5, 0, Math.PI * 2);
      c.fill();
    }
    // Cheeks
    c.fillStyle = 'rgba(235, 118, 112, 0.45)';
    c.beginPath();
    c.ellipse(-9, hy + 8, 3, 2, 0, 0, Math.PI * 2);
    c.ellipse(9, hy + 8, 3, 2, 0, 0, Math.PI * 2);
    c.fill();
    // Expression
    c.strokeStyle = '#6c3426';
    c.lineWidth = 1.8;
    if (jumping > 0.1) {
      c.fillStyle = '#b44848';
      c.beginPath();
      c.arc(0, hy + 9, 4.2, 0, Math.PI);
      c.fill();
    } else if (waitingQ) {
      c.beginPath();
      c.moveTo(-4, hy + 11);
      c.quadraticCurveTo(0, hy + 8, 4, hy + 11);
      c.stroke();
    } else {
      c.beginPath();
      c.arc(0, hy + 8, 4, 0.2, Math.PI - 0.2);
      c.stroke();
    }
    c.restore();
  }

  function drawCard(sig, x, y, w, h, ghost = false, selected = false, lifted = false) {
    const meta = SIGNAL_META[sig];
    c.save();
    if (lifted) {
      c.fillStyle = 'rgba(15, 25, 35, 0.32)';
      rrect(x + 2, y + 6, w, h, 12);
      c.fill();
    }
    if (ghost) {
      c.fillStyle = 'rgba(255, 255, 255, 0.12)';
      c.strokeStyle = 'rgba(255, 255, 255, 0.42)';
      c.lineWidth = 1.8;
      c.setLineDash([5, 4]);
      rrect(x, y, w, h, 12);
      c.fill();
      c.stroke();
      c.setLineDash([]);
      c.globalAlpha = 0.45;
    } else {
      c.fillStyle = '#fffdf7';
      c.strokeStyle = selected ? '#f2a28a' : '#c9d9dc';
      c.lineWidth = selected ? 3.5 : 2;
      rrect(x, y, w, h, 12);
      c.fill();
      c.stroke();
    }

    const compact = w < 90;
    const iconR = compact ? 9 : 11;
    const gap = compact ? 4 : 6;
    c.font = `700 15px ${FONT}`;
    const txt = meta.short;
    const tw = c.measureText(txt).width;
    const total = iconR * 2 + gap + tw;
    const startX = x + (w - total) / 2;
    drawSignalIcon(sig, startX + iconR, y + h / 2, iconR, !ghost);
    c.fillStyle = ghost ? '#eef5f6' : '#1f3436';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText(txt, startX + iconR * 2 + gap, y + h / 2 + 1);
    c.restore();
  }

  // ---- Main step renderers ----
  function drawStep1And2() {
    const w = layoutW;
    const h = layoutH;
    const stageW = narrow ? w * 0.46 : w * 0.44;
    const floorY = narrow ? h * 0.72 : h * 0.70;
    const actorX = stageW * 0.52;
    const actorScale = Math.min(1.18, Math.max(0.76, h / 315));
    const backKidX = narrow ? w * 0.84 : w * 0.86;
    const backKidY = narrow ? h * 0.67 : h * 0.66;
    const isS1 = step === 1;

    // Background auditorium wall
    const bg = c.createLinearGradient(0, 0, 0, h);
    if (isS1) {
      // Cozy dim theater transitioning softly lighter when spotlight is on
      const mix = lampFade;
      bg.addColorStop(0, mix > 0.5 ? '#263248' : '#1d2233');
      bg.addColorStop(1, mix > 0.5 ? '#35445c' : '#262b3d');
    } else {
      bg.addColorStop(0, '#dde9eb');
      bg.addColorStop(1, '#ede9e0');
    }
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Subtle paneled theater wall detail
    c.strokeStyle = isS1 ? 'rgba(255,255,255,0.05)' : 'rgba(31,85,92,0.08)';
    c.lineWidth = 1.5;
    for (let x = stageW + 30; x < w; x += 54) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, h * 0.78);
      c.stroke();
    }

    // Audience floor tiers rising toward right
    c.fillStyle = isS1 ? '#2e303f' : '#c9d2d4';
    c.fillRect(stageW, h * 0.78, w - stageW, h * 0.22);
    c.fillStyle = isS1 ? '#363647' : '#bcc6c8';
    c.beginPath();
    c.moveTo(stageW + (w - stageW) * 0.3, h * 0.78);
    c.lineTo(w, h * 0.66);
    c.lineTo(w, h);
    c.lineTo(stageW + (w - stageW) * 0.3, h);
    c.closePath();
    c.fill();

    // Stage back wall glow behind curtain
    const swg = c.createLinearGradient(0, 0, stageW, floorY);
    swg.addColorStop(0, isS1 ? (lamp === 'spot' ? '#4d3a46' : '#242334') : '#e9dfcf');
    swg.addColorStop(1, isS1 ? (lamp === 'spot' ? '#3d3042' : '#1d1c2b') : '#d9cbb4');
    c.fillStyle = swg;
    c.fillRect(0, 0, stageW, floorY);

    // Stage wooden floor
    drawWoodStage(stageW, floorY, h);

    // Spotlight beam behind/around actor in Step 1 (also nice soft ambient in Step 2)
    if (isS1) {
      const spotX = actorX;
      const spreadW = stageW * 0.33;
      drawSpotlightFixture(spotX, h * 0.08, lampFade, actorX, floorY, spreadW);
      hitZones.spotLamp = { x: spotX - 30, y: 0, w: 60, h: h * 0.24 };
    } else {
      hitZones.spotLamp = null;
    }

    // Little Red Hen actor
    const henDim = isS1 ? (lamp === 'spot' ? 0 : (lamp === 'small' ? 0.28 : 0.42)) : 0;
    const henBlur = isS1 && lamp === 'small';
    drawHenActor(isS1 ? actorX : actorX - (narrow ? 12 : 18), floorY, actorScale, {
      cheer: (isS1 && lamp === 'spot') ? 0.65 : (step === 2 && voiceMode === 'mic' && voicePulse > 0.2 ? 0.5 : 0),
      speaking: step === 2 && voicePulse > 0.1,
      dimGhost: henBlur,
      darkOverlay: henDim,
    });
    hitZones.actor = { x: actorX - 42, y: floorY - 120 * actorScale, w: 84, h: 120 * actorScale };

    // Red curtains framing stage
    drawCurtains(stageW, floorY, Math.max(24, stageW * 0.18), Math.max(26, h * 0.12));

    // Step 1 props & hitboxes
    if (isS1) {
      const lx = stageW * 0.22;
      drawSmallLamp(lx, floorY, lamp === 'small', actorScale * 0.9);
      hitZones.smallLamp = { x: lx - 30, y: floorY - 68 * actorScale, w: 60, h: 72 * actorScale };
      // Re-draw spotlight fixture head sharply on top of valance edge
      drawSpotlightFixture(actorX, h * 0.08, 0, actorX, floorY, stageW * 0.33);
      if (lamp === 'spot') {
        c.save();
        c.fillStyle = '#fff9c4';
        c.beginPath();
        c.ellipse(actorX, h * 0.08 + 23, 13, 4.5, 0, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
      hitZones.mic = null;
    } else {
      // Step 2: Mic + Speaker
      const micX = actorX + (narrow ? 24 : 38);
      const spkX = stageW - (narrow ? 18 : 26);
      const vib = voiceMode === 'mic' && voicePulse > 0 ? Math.min(1, voicePulse) : 0;
      drawMicAndSpeaker(micX, spkX, floorY, actorScale * 0.85, voiceMode === 'mic', vib);
      hitZones.smallLamp = null;
      hitZones.mic = { x: micX - 24, y: floorY - 90 * actorScale, w: (spkX - micX) + 50, h: 92 * actorScale };

      // Sound wave arcs radiating through the air
      if (voicePulse > 0 && voiceMode) {
        const isMic = voiceMode === 'mic';
        const originX = isMic ? spkX + 10 : actorX + (narrow ? 4 : 10);
        const originY = isMic ? floorY - 40 * actorScale : floorY - 68 * actorScale;
        const maxDist = isMic ? (backKidX - originX - 8) : ((w - stageW) * 0.32 + (stageW - originX));
        const progress = 1 - Math.min(1, voicePulse / 1.65);
        c.save();
        for (let i = 0; i < (isMic ? 5 : 3); i++) {
          const waveP = (progress * 1.4 - i * 0.19);
          if (waveP <= 0 || waveP > 1.05) continue;
          const rad = 16 + waveP * maxDist;
          const fade = isMic ? Math.max(0.18, 1 - waveP * 0.65) : Math.max(0, 1 - waveP * 1.2);
          c.strokeStyle = isMic
            ? `rgba(31, 85, 92, ${0.72 * fade})`
            : `rgba(94, 115, 118, ${0.42 * fade})`;
          c.lineWidth = isMic ? (4.5 - i * 0.4) : 2;
          c.beginPath();
          c.arc(originX, originY, rad, -0.52, 0.52);
          c.stroke();
        }
        c.restore();
      }

      // Speech bubble "糟糕了！" above actor
      if (voicePulse > 0 || voiceMode !== null) {
        drawBubble(actorX + 4, floorY - 108 * actorScale, '糟糕了！', {
          bg: '#fffdf7',
          border: voiceMode === 'mic' ? '#1f555c' : '#8da0a3',
          h: 32,
          tailX: actorX - (narrow ? 6 : 12),
        });
      }
    }

    // Audience front rows (2 muted soft rows to establish real auditorium depth)
    drawEmptySeatBack(stageW + (w - stageW) * 0.21, h * 0.81, actorScale * 0.72, true);
    drawEmptySeatBack(stageW + (w - stageW) * 0.47, h * 0.74, actorScale * 0.8, true);

    // Back-row hero kid facing the stage
    drawBackRowKid(backKidX, backKidY, actorScale * 0.96, isS1 && lamp !== 'spot');

    // "最後一排" tag cleanly under seat
    const tagY = Math.min(h - 14, backKidY + 34 * actorScale);
    c.save();
    c.font = `700 15px ${FONT}`;
    const tagTxt = '最後一排';
    const tW = c.measureText(tagTxt).width + 16;
    const tX = Math.min(w - tW - 6, backKidX - tW / 2);
    c.fillStyle = isS1 ? 'rgba(255,255,255,0.16)' : 'rgba(31,85,92,0.12)';
    rrect(tX, tagY - 12, tW, 24, 999);
    c.fill();
    c.fillStyle = isS1 ? '#eef4f6' : '#1f3436';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(tagTxt, tX + tW / 2, tagY + 1);
    c.restore();

    // Feedback bubble above back-row kid
    const bubY = backKidY - 82 * actorScale;
    if (isS1 && lamp === 'spot') {
      drawBubble(backKidX - 6, bubY, '看到了！', { bg: '#fff8d4', border: '#d99a2c', h: 32, tailX: backKidX - 4 });
    } else if (isS1 && lamp === 'small') {
      drawBubble(backKidX - 6, bubY, '？', { bg: '#f2f4f6', border: '#6d7c86', minW: 40, h: 32, tailX: backKidX - 4 });
    } else if (!isS1 && voiceMode === 'mic') {
      drawBubble(backKidX - 6, bubY, '聽到了！', { bg: '#e6f5f7', border: '#1f555c', h: 32, tailX: backKidX - 4 });
    } else if (!isS1 && voiceMode === 'direct') {
      drawBubble(backKidX - 6, bubY, '？', { bg: '#f2f4f6', border: '#6d7c86', minW: 40, h: 32, tailX: backKidX - 4 });
    }

    // Subtle step hint dot when hovering? Not needed; clean picture-book aesthetic!
  }

  function getStep3Layout() {
    const w = layoutW;
    const h = layoutH;
    const pad = narrow ? (w >= 360 ? 10 : 6) : 16;
    const gap = narrow ? (w >= 360 ? 6 : 4) : 12;

    if (narrow) {
      // Top stage strip + middle 4-kid horizontal row + bottom 4-card tray
      const stageH = Math.round(h * 0.29);
      const slotW = (w - pad * 2 - gap * 3) / 4;
      const trayH = Math.max(46, Math.min(54, Math.round(h * 0.165)));
      const trayY = h - trayH - Math.max(6, Math.round(h * 0.025));
      const rowTop = stageH + Math.max(8, Math.round(h * 0.025));
      const slotH = Math.max(38, Math.min(44, Math.round(h * 0.13)));
      const slotY = trayY - slotH - Math.max(10, Math.round(h * 0.032));
      const kidBaseY = slotY - 4;
      const bubbleY = rowTop + 26;

      const slots = {};
      const cards = {};
      ANIMALS.forEach((a, i) => {
        const x = pad + i * (slotW + gap);
        slots[a] = { x, y: slotY, w: slotW, h: slotH, cx: x + slotW / 2, kidBaseY, bubbleY };
      });
      SIGNALS.forEach((s, i) => {
        const x = pad + i * (slotW + gap);
        cards[s] = { x, y: trayY, w: slotW, h: trayH };
      });
      return { stageW: w, stageH, slots, cards, trayBgY: trayY - 6 };
    }

    // Wide: Left stage + Right 2x2 tiered audience + Bottom full-width 4-card tray
    const stageW = Math.round(w * 0.34);
    const trayH = 50;
    const trayY = h - trayH - 12;
    const audX = stageW + 14;
    const audW = w - audX - 14;
    const colW = (audW - 14) / 2;
    const rowAreaH = trayY - 24;
    const rowH = (rowAreaH - 12) / 2;
    const slotW = Math.min(116, Math.max(90, colW - 16));
    const slotH = 40;

    const slots = {};
    ANIMALS.forEach((a, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cellX = audX + col * (colW + 14);
      const cellY = 12 + row * (rowH + 12);
      const cx = cellX + colW / 2;
      const slotY = cellY + rowH - slotH - 2;
      const kidBaseY = slotY - 4;
      const bubbleY = cellY + 28;
      slots[a] = { x: cx - slotW / 2, y: slotY, w: slotW, h: slotH, cx, kidBaseY, bubbleY };
    });

    const cardW = (w - 32 - 36) / 4;
    const cards = {};
    SIGNALS.forEach((s, i) => {
      cards[s] = { x: 16 + i * (cardW + 12), y: trayY, w: cardW, h: trayH };
    });
    return { stageW, stageH: trayY - 12, slots, cards, trayBgY: trayY - 7 };
  }

  function drawStep3() {
    const w = layoutW;
    const h = layoutH;
    const L = getStep3Layout();
    const activeSig = showAnim && showAnim.activeIdx >= 0 ? SIGNALS[showAnim.activeIdx] : null;
    const activeOwner = activeSig ? findAnimalForSignal(activeSig) : null;

    // Cozy theater wall backdrop
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#2b364a');
    bg.addColorStop(1, '#3b4960');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Subtle tray mat at bottom
    c.fillStyle = 'rgba(255, 255, 255, 0.10)';
    rrect(6, L.trayBgY, w - 12, h - L.trayBgY - 5, 14);
    c.fill();

    // Stage floor & red curtains
    const stageFloorY = narrow ? L.stageH - 16 : L.stageH - 36;
    drawWoodStage(L.stageW, stageFloorY, L.stageH);
    drawCurtains(L.stageW, stageFloorY, narrow ? 20 : 28, narrow ? 20 : 28);

    // Stage actor peeking cheerfully
    const henX = narrow ? L.stageW * 0.12 : L.stageW * 0.48;
    const henScale = narrow ? 0.56 : Math.min(0.95, L.stageH / 320);
    drawHenActor(henX, narrow ? stageFloorY + 4 : stageFloorY, henScale, { cheer: activeSig ? 0.65 : 0.15 });

    // Signal light bar across top of stage
    const rackW = narrow ? L.stageW * 0.49 : L.stageW * 0.72;
    const rackH = narrow ? 34 : 38;
    const rackX = narrow ? L.stageW * 0.25 : (L.stageW - rackW) / 2;
    const rackY = narrow ? (L.stageH - rackH) * 0.50 : 42;

    c.fillStyle = '#242c38';
    c.strokeStyle = '#637182';
    c.lineWidth = 2;
    rrect(rackX, rackY, rackW, rackH, 12);
    c.fill();
    c.stroke();

    const sigPos = {};
    const bulbR = narrow ? 11 : 12;
    const colorSigs = ['red', 'blue', 'yellow'];
    colorSigs.forEach((s, i) => {
      const lx = rackX + ((i + 0.5) * rackW) / 3;
      const ly = rackY + rackH / 2;
      sigPos[s] = { x: lx, y: ly };
      drawSignalIcon(s, lx, ly, bulbR, activeSig === s || (!showAnim && !showPlayed));
    });

    // Hanging Brass Bell right at stage edge
    const bellX = narrow ? L.stageW * 0.87 : L.stageW - 14;
    const bellY = narrow ? rackY + rackH / 2 + 2 : rackY + rackH + 46;
    const bellR = narrow ? 14 : 17;
    sigPos.bell = { x: bellX, y: bellY };
    drawStageBell(bellX, bellY, bellR, activeSig === 'bell' || bellSwing > 0.15);

    // Subtle glowing cue arc from active stage signal to paired kid
    if (activeSig && activeOwner) {
      const sp = sigPos[activeSig];
      const sl = L.slots[activeOwner];
      c.save();
      c.strokeStyle = SIGNAL_META[activeSig].glow;
      c.lineWidth = 4;
      c.setLineDash([8, 6]);
      c.beginPath();
      c.moveTo(sp.x, sp.y);
      c.quadraticCurveTo((sp.x + sl.cx) / 2, Math.min(sp.y, sl.kidBaseY) - 18, sl.cx, sl.kidBaseY - 26);
      c.stroke();
      c.setLineDash([]);
      c.restore();
    }

    // Audience kids + animal cry bubbles + drop slots
    hitZones.slots = {};
    for (const a of ANIMALS) {
      const sl = L.slots[a];
      const pairedSig = pairs[a] || null;
      const isTargetHover = drag && (
        drag.x >= sl.x - 10 && drag.x <= sl.x + sl.w + 10 &&
        drag.y >= sl.bubbleY - 30 && drag.y <= sl.y + sl.h + 14
      );
      const kidScale = narrow ? Math.min(0.84, (sl.kidBaseY - sl.bubbleY) / 62) : Math.min(0.82, (sl.kidBaseY - sl.bubbleY) / 56);

      // Cute seat rail silhouette
      c.fillStyle = 'rgba(130, 74, 84, 0.55)';
      rrect(sl.x + 2, sl.kidBaseY - 24, sl.w - 4, 24, 9);
      c.fill();

      // Kid
      drawMiniKid(a, sl.cx, sl.kidBaseY, kidScale, kidJump[a], kidWaitQ[a]);

      // Speech/target bubble
      const crying = kidJump[a] > 0.1;
      const bText = kidWaitQ[a] ? '？' : ANIMAL_META[a].cry;
      drawBubble(sl.cx, sl.bubbleY, bText, {
        bg: crying ? '#fff8cf' : (kidWaitQ[a] ? '#f1f3f5' : '#fffdf9'),
        border: crying ? '#e09a24' : (kidWaitQ[a] ? '#7c8b96' : '#4a7a80'),
        h: 28,
        minW: narrow ? 38 : 46,
        padX: narrow ? 8 : 11,
        tailX: sl.cx,
      });

      // Drop zone slot under kid
      c.save();
      if (pairedSig && !(drag && drag.fromAnimal === a)) {
        drawCard(pairedSig, sl.x, sl.y, sl.w, sl.h, false, activeSig === pairedSig);
      } else {
        c.fillStyle = isTargetHover || selectedCard
          ? 'rgba(230, 245, 247, 0.30)'
          : 'rgba(255, 255, 255, 0.12)';
        c.strokeStyle = isTargetHover ? '#ffe27c' : (selectedCard ? '#9ed7dc' : 'rgba(255, 255, 255, 0.55)');
        c.lineWidth = isTargetHover ? 3 : 2;
        c.setLineDash([5, 4]);
        rrect(sl.x, sl.y, sl.w, sl.h, 11);
        c.fill();
        c.stroke();
        c.setLineDash([]);
        c.fillStyle = 'rgba(255, 255, 255, 0.72)';
        c.font = `700 15px ${FONT}`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('放這裡', sl.cx, sl.y + sl.h / 2 + 1);
      }
      c.restore();
      hitZones.slots[a] = { x: sl.x, y: sl.y, w: sl.w, h: sl.h, topY: sl.bubbleY - 28 };
    }

    // Bottom tray signal cards
    hitZones.cards = {};
    for (const s of SIGNALS) {
      const box = L.cards[s];
      const isPlaced = Boolean(findAnimalForSignal(s));
      const isDraggingThis = drag && drag.signal === s;
      drawCard(s, box.x, box.y, box.w, box.h, isPlaced || isDraggingThis, selectedCard === s);
      hitZones.cards[s] = { ...box, disabled: phase === 'guess' };
    }

    // Lifted card following pointer
    if (drag) {
      const box = L.cards[drag.signal];
      drawCard(drag.signal, drag.x - box.w / 2, drag.y - box.h / 2, box.w, box.h, false, true, true);
    }
  }

  function draw() {
    c.clearRect(0, 0, layoutW, layoutH);
    if (step === 3) drawStep3();
    else drawStep1And2();
    drawSparkles();
  }

  // ---- Pointer Events (drag/drop + click-to-toggle + tap-to-pair) ----
  function getCanvasPos(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / (r.width || 1)) * layoutW,
      y: ((e.clientY - r.top) / (r.height || 1)) * layoutH,
    };
  }

  function inRect(x, y, box, pad = 0) {
    if (!box) return false;
    return x >= box.x - pad && x <= box.x + box.w + pad && y >= box.y - pad && y <= box.y + box.h + pad;
  }

  function onPointerDown(e) {
    if (phase === 'guess') return; // No dragging/toggling before guessing
    const { x, y } = getCanvasPos(e);

    if (step === 1) {
      if (inRect(x, y, hitZones.smallLamp, 8)) setLamp('small');
      else if (inRect(x, y, hitZones.spotLamp, 12)) setLamp('spot');
      else if (inRect(x, y, hitZones.actor, 6)) setLamp(lamp === 'spot' ? 'small' : 'spot');
      return;
    }

    if (step === 2) {
      if (inRect(x, y, hitZones.mic, 10)) setVoice('mic');
      else if (inRect(x, y, hitZones.actor, 8)) setVoice('direct');
      return;
    }

    // Step 3: dragging disallowed while show animation runs
    if (showAnim) return;

    // 1. Check picking up a signal card already placed in an animal slot
    for (const a of ANIMALS) {
      const slot = hitZones.slots[a];
      if (pairs[a] && inRect(x, y, slot, 4)) {
        const sig = pairs[a];
        drag = { signal: sig, fromAnimal: a, pointerId: e.pointerId, x, y, startX: x, startY: y, moved: false };
        selectedCard = null;
        try { canvas.setPointerCapture(e.pointerId); } catch {}
        return;
      }
    }

    // 2. Check picking up a card from the bottom tray
    for (const s of SIGNALS) {
      const box = hitZones.cards[s];
      if (inRect(x, y, box, 4)) {
        drag = { signal: s, fromAnimal: findAnimalForSignal(s), pointerId: e.pointerId, x, y, startX: x, startY: y, moved: false };
        try { canvas.setPointerCapture(e.pointerId); } catch {}
        return;
      }
    }

    // 3. Tap-to-place if a card is already selected
    if (selectedCard) {
      for (const a of ANIMALS) {
        const sl = hitZones.slots[a];
        if (x >= sl.x - 8 && x <= sl.x + sl.w + 8 && y >= sl.topY && y <= sl.y + sl.h + 10) {
          assignPair(a, selectedCard, findAnimalForSignal(selectedCard));
          selectedCard = null;
          return;
        }
      }
      selectedCard = null;
    }
  }

  function onPointerMove(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    const { x, y } = getCanvasPos(e);
    drag.x = x;
    drag.y = y;
    if (Math.hypot(x - drag.startX, y - drag.startY) > 7) drag.moved = true;
  }

  function onPointerUp(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    const d = drag;
    drag = null;
    try { canvas.releasePointerCapture(e.pointerId); } catch {}

    if (!d.moved) {
      // Short tap: toggle selection on tray card, or unpair when tapping a placed slot
      if (d.fromAnimal && inRect(d.startX, d.startY, hitZones.slots[d.fromAnimal], 6)) {
        if (selectedCard && selectedCard !== d.signal) {
          assignPair(d.fromAnimal, selectedCard, findAnimalForSignal(selectedCard));
          selectedCard = null;
        } else {
          removeSignalFromPairs(d.signal);
          playClick(false);
        }
      } else {
        selectedCard = selectedCard === d.signal ? null : d.signal;
        playClick(true);
      }
      return;
    }

    // Drag drop: match closest forgiving animal column zone
    let matched = null;
    let bestDist = Infinity;
    for (const a of ANIMALS) {
      const sl = hitZones.slots[a];
      if (d.x >= sl.x - 12 && d.x <= sl.x + sl.w + 12 && d.y >= sl.topY - 10 && d.y <= sl.y + sl.h + 16) {
        const dist = Math.hypot(d.x - (sl.x + sl.w / 2), d.y - (sl.y + sl.h / 2));
        if (dist < bestDist) { bestDist = dist; matched = a; }
      }
    }

    if (matched) {
      assignPair(matched, d.signal, d.fromAnimal);
      selectedCard = null;
    } else if (d.fromAnimal) {
      // Dropped outside slots: return card cleanly to tray
      removeSignalFromPairs(d.signal);
      playClick(false);
    }
  }

  function onPointerCancel(e) {
    if (drag && e.pointerId === drag.pointerId) {
      drag = null;
    }
  }

  // ---- Keyboard controls ----
  function onKeyDown(e) {
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
    if (phase === 'guess') return;
    const onBtn = Boolean(t && t.closest && t.closest('button'));

    if (e.code === 'Space' || e.key === ' ') {
      if (!onBtn) {
        e.preventDefault();
        startDemo();
      }
    } else if (e.key === '1') {
      if (step === 1) setLamp('small');
      else if (step === 2) setVoice('direct');
    } else if (e.key === '2') {
      if (step === 1) setLamp('spot');
      else if (step === 2) setVoice('mic');
    } else if (e.key === 'Enter' && step === 3 && !onBtn && !showAnim) {
      e.preventDefault();
      startShow();
    }
  }

  // Wire listeners with { signal: ctx.signal }
  tabBtns.forEach((b) => {
    b.addEventListener('click', () => setStep(Number(b.dataset.step)), { signal: ctx.signal });
  });
  muteBtn.addEventListener('click', toggleMute, { signal: ctx.signal });
  retryBtn.addEventListener('click', retryStep, { signal: ctx.signal });
  prevBtn.addEventListener('click', () => setStep(step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(step + 1), { signal: ctx.signal });
  canvas.addEventListener('pointerdown', onPointerDown, { signal: ctx.signal });
  canvas.addEventListener('pointermove', onPointerMove, { signal: ctx.signal });
  canvas.addEventListener('pointerup', onPointerUp, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', onPointerCancel, { signal: ctx.signal });
  window.addEventListener('keydown', onKeyDown, { signal: ctx.signal });

  // Poster shot preset: iconic spotlight shining on Little Red Hen
  if (ctx.shot === 'poster') {
    step = 1;
    phase = 'result';
    guesses[1] = 'spot';
    lamp = 'spot';
    lampFade = 1;
    animTime = 1.2;
  }

  measure();
  renderUI();
  if (ctx.shot === 'poster') {
    spawnSparkles(layoutW * 0.85, layoutH * 0.32, 8);
  }
  draw();

  // Animation loop strictly via ctx.onTick
  const stopTick = ctx.onTick((arg) => {
    if (!alive) return;
    let dt;
    if (typeof arg === 'number' && arg > 0 && arg <= 0.5) {
      dt = arg;
    } else if (typeof arg === 'number' && arg > 0.5 && arg <= 250) {
      dt = arg / 1000;
    } else {
      const now = performance.now();
      dt = lastTs === null ? 0.016 : (now - lastTs) / 1000;
      lastTs = now;
    }
    if (!Number.isFinite(dt) || dt <= 0) dt = 0.016;
    if (dt > 0.1) dt = 0.1;
    update(dt);
    draw();
  });

  // Public QA / automation hook
  const hook = {
    setStep(n) {
      setStep(n);
      draw();
    },
    setParam(key, value) {
      if (key === 'phase' && (value === 'guess' || value === 'try' || value === 'result')) {
        phase = value;
      } else if (key === 'guess') {
        guesses[step] = value;
        if (phase === 'guess' && value !== null) phase = 'try';
      } else if (key === 'lamp') {
        lamp = (value === 'small' || value === 'spot') ? value : null;
        lampFade = lamp === 'spot' ? 1 : 0;
      } else if (key === 'voiceMode') {
        voiceMode = (value === 'direct' || value === 'mic') ? value : null;
        if (voiceMode) voicePulse = 1.5;
      } else if (key === 'pairs') {
        normalizePairs(value);
      } else if (key === 'pair' && value && ANIMALS.includes(value.animal)) {
        if (SIGNALS.includes(value.signal)) assignPair(value.animal, value.signal, findAnimalForSignal(value.signal));
        else { delete pairs[value.animal]; resetShowStatus(); }
      }
      renderUI();
      draw();
    },
    run() {
      if (step === 3) startShow();
      else startDemo();
      draw();
    },
    state() {
      return {
        step,
        phase,
        lamp,
        backRowSees: lamp === 'spot',
        voiceMode,
        backRowHears: voiceMode === 'mic',
        pairs: { ...pairs },
        showPlayed,
        respondedAnimals: [...respondedAnimals],
      };
    },
  };
  (window.__labs ||= {})[LAB_ID] = hook;

  return {
    reset: resetAll,
    destroy() {
      alive = false;
      ro.disconnect();
      if (typeof stopTick === 'function') {
        try { stopTick(); } catch {}
      }
      if (fallbackAudioCtx) {
        try { fallbackAudioCtx.close(); } catch {}
        fallbackAudioCtx = null;
      }
      if (window.__labs && window.__labs[LAB_ID] === hook) {
        delete window.__labs[LAB_ID];
      }
    },
  };
}
