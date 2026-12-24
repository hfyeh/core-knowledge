export const css = ".lab{--lab-card:#ffffff;--lab-bg:#f4f8f8;--lab-border:#d7e6e8;--lab-ink:#1f3436;--lab-muted:#5e7376;--lab-primary:#1f555c;--lab-primary-soft:#e6f5f7;--lab-accent:#f2a28a;--lab-radius:14px;--lab-font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;font-family:var(--lab-font);color:var(--lab-ink);background:var(--lab-bg);border:1px solid var(--lab-border);border-radius:var(--lab-radius);padding:12px;width:100%;max-width:800px;margin:0 auto;box-sizing:border-box;overflow-x:hidden;line-height:1.5;outline:none}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1 1 auto;min-width:0}.lab .ck-ui-tab{min-height:44px;flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap}.lab .ck-ui-icon{min-height:44px;min-width:44px;flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center}.lab-stage{width:100%;border-radius:var(--lab-radius);border:1px solid var(--lab-border);background:#fdf6ea;overflow:hidden;margin-bottom:12px}.lab-canvas{display:block;width:100%;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;outline:none}.lab-canvas.is-locked{cursor:default}.lab-canvas.is-dragging{cursor:grabbing}.lab-panels{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:12px;align-items:stretch}.lab.is-narrow .lab-panels{grid-template-columns:minmax(0,1fr)}.lab-card{background:var(--lab-card);border:1px solid var(--lab-border);border-radius:var(--lab-radius);padding:14px;min-width:0}.lab-msg{display:flex;flex-direction:column;gap:10px}.lab-prompt{margin:0;font-size:18px;font-weight:700;color:var(--lab-ink)}.lab-sub{margin:0;font-size:16px;color:var(--lab-muted)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-choice{min-height:44px;flex:1 1 112px;display:inline-flex;align-items:center;justify-content:center;gap:4px}.lab-verdict{margin:0;font-size:18px;font-weight:700;color:var(--lab-primary)}.lab-finding{margin:0;font-size:16px;color:var(--lab-ink)}.lab-quote{margin:0;padding:8px 12px;background:var(--lab-primary-soft);border-left:4px solid var(--lab-primary);border-radius:8px;font-size:15px;color:var(--lab-ink)}.lab-ctrl{display:flex;flex-direction:column;gap:10px}.lab-ops{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op{min-height:44px;flex:1 1 92px;display:inline-flex;align-items:center;justify-content:center}.lab-sec-wrap{display:flex;gap:8px}.lab .ck-ui-sec{min-height:44px;width:100%;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-nav{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:8px}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;flex:1 1 0;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab [hidden]{display:none !important}.lab-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.lab.is-narrow .ck-ui-tab{flex:1 1 calc(33.33% - 6px);white-space:normal;line-height:1.2}";
export const html = "<div class=\"lab\" tabindex=\"0\" aria-label=\"盒子放得進行李架嗎 互動實驗\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 數一數刻度</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 量盒子的長</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 放得進去嗎？</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"奶奶家的客廳與捲尺測量畫面\"></canvas></div><div class=\"lab-panels\"><div class=\"lab-card lab-msg\" data-msg><p class=\"lab-prompt\" data-prompt></p><p class=\"lab-sub\" data-sub hidden></p><div class=\"lab-choices\" data-choices hidden></div><p class=\"lab-verdict\" data-verdict hidden></p><p class=\"lab-finding\" data-finding hidden></p><p class=\"lab-quote\" data-quote hidden></p></div><div class=\"lab-card lab-ctrl\"><div class=\"lab-ops\" data-ops hidden></div><div class=\"lab-sec-wrap\" data-sec-wrap hidden><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div><div class=\"lab-sr\" aria-live=\"polite\" data-live></div></div>";
const LAB_ID = 'A2_measure_box';
const FONT_STACK = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
const RACK = { len: 24, wid: 12, hei: 8 };
const BOX = { len: 20, wid: 10, hei: 6 };
const PENCIL_LEN = 7;

const STEPS = {
  1: {
    question: '鉛筆大約幾英吋？',
    choices: [
      { id: '7', label: '✏️ 7' },
      { id: '20', label: '✏️ 20' },
      { id: '1', label: '✏️ 1' },
    ],
    answer: '7',
    actLine1: '拖捲尺的金屬頭，對齊鉛筆尖！',
    actLine2: '也可以按「示範」看看。',
    ok: '猜對了！鉛筆大約 7 英吋。',
    ng: '再看看！鉛筆大約 7 英吋。',
    finding: '數一數刻度，就知道多長。',
    quote: '課本說：有些刻度旁邊有數字，她可以數一數。',
  },
  2: {
    question: '盒子大約和什麼一樣長？',
    choices: [
      { id: 'arm', label: '💪 妮雅的手臂' },
      { id: 'palm', label: '✋ 一個手掌' },
      { id: 'shoe', label: '🦶 一隻鞋子' },
    ],
    answer: 'arm',
    actLine1: '沿著紙箱長邊拉捲尺，量出長度。',
    actLine2: '也可以按「示範」看看。',
    ok: '猜對了！盒子大約 20 英吋長。',
    ng: '再看看！盒子大約 20 英吋長。',
    finding: '和妮雅的手臂差不多長。',
    quote: '課本說：大概和妮雅的手臂一樣長，大約 20 英吋。',
  },
  3: {
    question: '盒子放得進行李架嗎？',
    choices: [
      { id: 'fit', label: '✅ 放得進去' },
      { id: 'big', label: '❌ 太大了' },
    ],
    answer: 'fit',
    ok: '猜對了！三個數字都比較小，放得進去！',
    ng: '再看看！三個數字都比較小，放得進去！',
    finding: '量過了，就能確定。',
    quote: '課本說：她的新滑板車可以和她一起搭公車回家了！',
  },
};

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function roundRect(ctx2d, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx2d.beginPath();
  ctx2d.moveTo(x + rad, y);
  ctx2d.arcTo(x + w, y, x + w, y + h, rad);
  ctx2d.arcTo(x + w, y + h, x, y + h, rad);
  ctx2d.arcTo(x, y + h, x, y, rad);
  ctx2d.arcTo(x, y, x + w, y, rad);
  ctx2d.closePath();
}

function createAudio(hostAudio) {
  let localMuted = false;
  let ac = null;

  function isMuted() {
    if (hostAudio && typeof hostAudio.muted === 'boolean') return hostAudio.muted || localMuted;
    if (hostAudio && typeof hostAudio.isMuted === 'function') return hostAudio.isMuted() || localMuted;
    return localMuted;
  }

  function ensureAC() {
    if (hostAudio && hostAudio.ctx && typeof hostAudio.ctx.createOscillator === 'function') {
      ac = hostAudio.ctx;
    } else if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ac = new AC();
    }
    if (ac && ac.state === 'suspended') {
      try { ac.resume(); } catch (_) {}
    }
    return ac;
  }

  function playTone(freq, freqEnd, dur, type, vol, delay) {
    if (isMuted()) return;
    const ctxAudio = ensureAC();
    if (!ctxAudio) return;
    try {
      const t0 = ctxAudio.currentTime + (delay || 0);
      const osc = ctxAudio.createOscillator();
      const gain = ctxAudio.createGain();
      osc.type = type || 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      if (freqEnd && freqEnd !== freq) {
        osc.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
      }
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(vol || 0.14, t0 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ctxAudio.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (_) {}
  }

  return {
    muted: isMuted,
    toggle() {
      if (hostAudio && typeof hostAudio.toggleMute === 'function') {
        hostAudio.toggleMute();
        localMuted = isMuted();
      } else if (hostAudio && typeof hostAudio.toggle === 'function') {
        hostAudio.toggle();
        localMuted = isMuted();
      } else {
        localMuted = !localMuted;
      }
      return isMuted();
    },
    tick(n) {
      const base = 760 + clamp(n || 0, 0, 24) * 18;
      playTone(base, base * 0.85, 0.045, 'triangle', 0.11, 0);
    },
    pop() {
      playTone(250, 560, 0.12, 'sine', 0.18, 0);
    },
    choice() {
      playTone(440, 520, 0.08, 'sine', 0.12, 0);
    },
    ding() {
      playTone(1046.5, 1046.5, 0.28, 'sine', 0.14, 0);
      playTone(1318.5, 1318.5, 0.34, 'sine', 0.13, 0.08);
      playTone(1568.0, 1568.0, 0.45, 'triangle', 0.11, 0.16);
    },
    gentle() {
      playTone(340, 280, 0.18, 'sine', 0.1, 0);
    },
  };
}

export function mount(root, ctx) {
  const signal = ctx.signal;
  const audio = createAudio(ctx.audio);
  const labEl = root.querySelector('.lab');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const promptEl = root.querySelector('[data-prompt]');
  const subEl = root.querySelector('[data-sub]');
  const choicesEl = root.querySelector('[data-choices]');
  const verdictEl = root.querySelector('[data-verdict]');
  const findingEl = root.querySelector('[data-finding]');
  const quoteEl = root.querySelector('[data-quote]');
  const opsEl = root.querySelector('[data-ops]');
  const secWrap = root.querySelector('[data-sec-wrap]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const liveEl = root.querySelector('[data-live]');

  const motionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = motionMQ.matches;
  motionMQ.addEventListener('change', (e) => { reducedMotion = e.matches; }, { signal });

  let destroyed = false;
  let W = 640;
  let H = 400;
  let narrow = false;
  let dpr = 1;
  let animTime = 0;

  // Core simulation state
  const S = {
    step: 1,
    phase: 'guess',
    guesses: { 1: null, 2: null, 3: null },
    tape: 0,
    measured: { len: 0, wid: 0, hei: 0 },
    activeDim: 'wid', // step 3: 'len' | 'wid' | 'hei' | 'rack'
    boxOnRack: false,
  };

  // Visual / animation transient state
  const V = {
    lastTickInt: 0,
    tickGlow: new Float32Array(26),
    armReveal: 0,
    holdTimer: 0,
    overshoot: false,
    demo: null, // { kind: 'tape'|'rack', target, speed, pause, chain }
    drag: null, // { kind: 'tape'|'box', pid, ox, oy, x, y }
    boxPos: null, // transient animated position { x, y, scale, rot }
    boxBounce: 0,
    shake: 0,
    sparkles: [],
    niaCheer: 0,
    blinkT: 1.8,
    blinkNow: 0,
    gBlinkT: 3.1,
    gBlinkNow: 0,
  };

  function getTargetInfo() {
    if (S.step === 1) {
      return { key: 'pencil', target: PENCIL_LEN, maxTick: 10, maxPull: 9.2, vertical: false };
    }
    if (S.step === 2) {
      return { key: 'len', target: BOX.len, maxTick: 25, maxPull: 22.8, vertical: false };
    }
    if (S.activeDim === 'len') {
      return { key: 'len', target: BOX.len, maxTick: 25, maxPull: 22.8, vertical: false };
    }
    if (S.activeDim === 'wid') {
      return { key: 'wid', target: BOX.wid, maxTick: 15, maxPull: 12.6, vertical: false };
    }
    if (S.activeDim === 'hei') {
      return { key: 'hei', target: BOX.hei, maxTick: 10, maxPull: 8.4, vertical: true };
    }
    return { key: 'rack', target: 0, maxTick: 25, maxPull: 0, vertical: false };
  }

  function nextUnmeasuredDim() {
    if (!S.measured.len) return 'len';
    if (!S.measured.wid) return 'wid';
    if (!S.measured.hei) return 'hei';
    return 'rack';
  }

  function spawnSparkles(cx, cy, count) {
    if (reducedMotion) return;
    const colors = ['#ffd859', '#f2a28a', '#7cd1c4', '#ffffff', '#ffad66'];
    for (let i = 0; i < (count || 14); i++) {
      const a = (Math.PI * 2 * i) / (count || 14) + Math.random() * 0.4;
      const spd = 45 + Math.random() * 90;
      V.sparkles.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        life: 0.7 + Math.random() * 0.4,
        maxLife: 1.0,
        size: 5 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI,
      });
    }
  }

  function announce(msg) {
    if (liveEl) liveEl.textContent = msg;
  }

  function getLayout() {
    const pad = narrow ? 12 : 20;
    const floorY = narrow ? H * 0.65 : H * 0.66;

    // Corner Bus Luggage Rack Card
    let card;
    if (S.step < 3) {
      const cw = narrow ? clamp(W * 0.56, 178, 224) : clamp(W * 0.34, 210, 260);
      const ch = narrow ? 78 : 94;
      card = {
        expanded: false,
        x: W - pad - cw,
        y: narrow ? 10 : 14,
        w: cw,
        h: ch,
        shelfX: W - pad - cw + 12,
        shelfY: (narrow ? 10 : 14) + 32,
        shelfW: cw - 24,
        shelfH: 30,
      };
    } else {
      const cw = narrow ? W - pad * 2 : clamp(W * 0.54, 300, 415);
      const ch = narrow ? clamp(H * 0.41, 118, 138) : clamp(H * 0.42, 165, 198);
      const cx = narrow ? pad : W - pad - cw;
      const cy = narrow ? 8 : 14;
      const shelfW = narrow ? Math.max(96, cw * 0.38) : Math.max(128, cw * 0.42);
      card = {
        expanded: true,
        x: cx,
        y: cy,
        w: cw,
        h: ch,
        shelfX: cx + 10,
        shelfY: cy + 38,
        shelfW,
        shelfH: ch - 52,
        barsX: cx + 10 + shelfW + 12,
        barsY: cy + 34,
        barsW: cw - shelfW - 32,
        barsH: ch - 44,
      };
    }

    // Characters
    const niaScale = narrow ? (S.step === 3 ? 0.58 : 0.72) : (S.step === 3 ? 0.92 : 0.98);
    const niaX = narrow ? (S.step === 3 ? W * 0.16 : W * 0.21) : (S.step === 3 ? W * 0.15 : W * 0.17);
    const niaFootY = S.step === 3 && narrow ? H * 0.72 : floorY + (narrow ? 6 : 16);

    const gScale = narrow ? (S.step === 3 ? 0.56 : 0.7) : (S.step === 3 ? 0.9 : 0.94);
    const gX = narrow ? (S.step === 3 ? W * 0.85 : W * 0.79) : (S.step === 3 ? W * 0.31 : W * 0.83);
    const gFootY = S.step === 3 && narrow ? H * 0.71 : floorY + (narrow ? 2 : 12);

    // Measuring horizontal tape baseline
    const info = getTargetInfo();
    let tapeOriginX;
    let tapeEndX;
    let tapeY;
    let pxPerIn;
    let tapeOriginY = 0;

    if (S.step === 1) {
      const marginL = narrow ? 30 : Math.max(W * 0.24, 140);
      const marginR = narrow ? 20 : Math.max(W * 0.21, 120);
      tapeOriginX = marginL;
      tapeEndX = W - marginR;
      pxPerIn = (tapeEndX - tapeOriginX) / info.maxTick;
      tapeY = narrow ? H * 0.78 : H * 0.8;
    } else if (S.step === 2 || (S.step === 3 && S.activeDim === 'len')) {
      const marginL = narrow ? 26 : clamp(W * 0.25, 165, 225);
      const marginR = narrow ? 18 : 34;
      tapeOriginX = marginL;
      tapeEndX = W - marginR;
      pxPerIn = (tapeEndX - tapeOriginX) / 25;
      tapeY = narrow ? H * 0.84 : H * 0.83;
    } else if (S.step === 3 && S.activeDim === 'wid') {
      const marginL = narrow ? 36 : clamp(W * 0.42, 230, 315);
      const marginR = narrow ? 28 : 42;
      tapeOriginX = marginL;
      tapeEndX = W - marginR;
      pxPerIn = (tapeEndX - tapeOriginX) / 15;
      tapeY = narrow ? H * 0.85 : H * 0.83;
    } else if (S.step === 3 && S.activeDim === 'hei') {
      const botY = narrow ? H * 0.91 : H * 0.88;
      const topLim = narrow ? card.y + card.h + 26 : card.y + card.h + 24;
      pxPerIn = Math.max(10, (botY - topLim) / 10);
      tapeOriginX = narrow ? W * 0.34 : W * 0.46;
      tapeOriginY = botY;
      tapeEndX = tapeOriginX;
      tapeY = botY;
    } else {
      // rack mode (box ready to drag)
      const marginL = narrow ? 30 : clamp(W * 0.41, 220, 310);
      pxPerIn = (W - marginL - (narrow ? 28 : 50)) / 22;
      tapeOriginX = marginL;
      tapeEndX = tapeOriginX + 20 * pxPerIn;
      tapeY = narrow ? H * 0.88 : H * 0.85;
    }

    // Main object rectangle
    let obj;
    if (S.step === 1) {
      const pw = PENCIL_LEN * pxPerIn;
      const ph = narrow ? 26 : 32;
      obj = { x: tapeOriginX, y: tapeY - ph - 18, w: pw, h: ph };
    } else if (S.step === 2 || (S.step === 3 && S.activeDim === 'len')) {
      const bw = BOX.len * pxPerIn;
      const bh = clamp(bw * 0.36, 48, narrow ? 62 : 90);
      obj = { x: tapeOriginX, y: tapeY - bh - 20, w: bw, h: bh };
    } else if (S.step === 3 && S.activeDim === 'wid') {
      const bw = BOX.wid * pxPerIn;
      const bh = clamp(bw * 0.44, 52, narrow ? 64 : 88);
      obj = { x: tapeOriginX, y: tapeY - bh - 20, w: bw, h: bh };
    } else if (S.step === 3 && S.activeDim === 'hei') {
      const bh = BOX.hei * pxPerIn;
      const bw = narrow ? clamp(W * 0.34, 110, 140) : clamp(W * 0.25, 145, 200);
      obj = { x: tapeOriginX + 24, y: tapeOriginY - bh, w: bw, h: bh };
    } else {
      const bw = narrow ? clamp(W * 0.42, 130, 168) : clamp(W * 0.28, 175, 220);
      const bh = bw * 0.42;
      const bx = narrow ? (W - bw) / 2 : W * 0.56 - bw / 2;
      const by = (narrow ? H * 0.78 : H * 0.78) - bh / 2;
      obj = { x: bx, y: by, w: bw, h: bh };
    }

    return {
      pad,
      floorY,
      card,
      nia: { x: niaX, footY: niaFootY, scale: niaScale },
      grandma: { x: gX, footY: gFootY, scale: gScale },
      tape: { originX: tapeOriginX, originY: tapeOriginY, endX: tapeEndX, y: tapeY, pxPerIn, vertical: info.vertical, maxTick: info.maxTick },
      obj,
    };
  }

  function updateUI() {
    const stepCfg = STEPS[S.step];
    tabBtns.forEach((btn) => {
      const n = Number(btn.dataset.step);
      const active = n === S.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    muteBtn.textContent = audio.muted() ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', audio.muted() ? '開啟音效' : '靜音');

    prevBtn.disabled = S.step <= 1;
    nextBtn.disabled = S.step >= 3;

    const lockedCanvas = S.phase === 'guess' || S.phase === 'result';
    canvas.classList.toggle('is-locked', lockedCanvas);

    // Clear visibility flags
    promptEl.hidden = true;
    subEl.hidden = true;
    choicesEl.hidden = true;
    verdictEl.hidden = true;
    findingEl.hidden = true;
    quoteEl.hidden = true;
    opsEl.hidden = true;
    secWrap.hidden = true;

    if (S.phase === 'guess') {
      promptEl.hidden = false;
      promptEl.textContent = stepCfg.question;
      choicesEl.hidden = false;
      choicesEl.textContent = '';
      stepCfg.choices.forEach((c) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice';
        if (S.guesses[S.step] === c.id) b.classList.add('is-selected');
        b.textContent = c.label;
        b.addEventListener('click', () => onGuess(c.id), { signal });
        choicesEl.appendChild(b);
      });
      // Rule: hide ALL operation buttons (including 示範) before guessing
      return;
    }

    if (S.phase === 'act') {
      promptEl.hidden = false;
      subEl.hidden = false;
      if (S.step < 3) {
        promptEl.textContent = stepCfg.actLine1;
        subEl.textContent = stepCfg.actLine2;
      } else {
        if (S.activeDim === 'len') {
          promptEl.textContent = '先按「量長」拉捲尺量一量。';
          subEl.textContent = '也可以按「示範」看看。';
        } else if (S.activeDim === 'wid') {
          promptEl.textContent = '拉捲尺量寬，也可以按「示範」。';
          subEl.textContent = S.measured.wid ? '寬量好了！接著按「量高」。' : '拖金屬頭向右拉。';
        } else if (S.activeDim === 'hei') {
          promptEl.textContent = '往上拉捲尺量高，或按「示範」。';
          subEl.textContent = S.measured.hei ? '高量好了！' : '拖金屬頭向上拉。';
        } else {
          promptEl.textContent = '三個數字都比行李架小！';
          subEl.textContent = '把盒子拖到行李架上，或按「示範」。';
        }
      }

      opsEl.hidden = false;
      opsEl.textContent = '';

      if (S.step === 3) {
        if (!S.measured.len) {
          const bLen = makeOpBtn('量長', S.activeDim === 'len', () => selectStep3Dim('len'));
          opsEl.appendChild(bLen);
        }
        const bWid = makeOpBtn('量寬', S.activeDim === 'wid', () => selectStep3Dim('wid'));
        const bHei = makeOpBtn('量高', S.activeDim === 'hei', () => selectStep3Dim('hei'));
        opsEl.appendChild(bWid);
        opsEl.appendChild(bHei);
      }

      const demoBtn = makeOpBtn('示範', false, () => startDemo(false));
      opsEl.appendChild(demoBtn);

      secWrap.hidden = false;
      return;
    }

    // Result phase
    const guessedRight = S.guesses[S.step] === stepCfg.answer;
    verdictEl.hidden = false;
    verdictEl.textContent = guessedRight ? stepCfg.ok : stepCfg.ng;
    findingEl.hidden = false;
    findingEl.textContent = stepCfg.finding;
    quoteEl.hidden = false;
    quoteEl.textContent = stepCfg.quote;
    secWrap.hidden = false;
  }

  function makeOpBtn(label, isOn, handler) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ck-ui-op';
    if (isOn) b.classList.add('is-on');
    b.textContent = label;
    b.addEventListener('click', handler, { signal });
    return b;
  }

  function selectStep3Dim(dim) {
    if (S.step !== 3 || S.phase !== 'act') return;
    V.demo = null;
    V.drag = null;
    V.overshoot = false;
    V.holdTimer = 0;
    S.activeDim = dim;
    if (dim === 'len') {
      S.tape = S.measured.len || 0;
    } else if (dim === 'wid') {
      S.tape = S.measured.wid || 0;
    } else if (dim === 'hei') {
      S.tape = S.measured.hei || 0;
    }
    V.lastTickInt = Math.floor(S.tape + 0.02);
    audio.choice();
    updateUI();
  }

  function onGuess(choiceId) {
    S.guesses[S.step] = choiceId;
    audio.pop();
    S.phase = 'act';
    V.demo = null;
    V.drag = null;
    V.holdTimer = 0;
    V.overshoot = false;
    if (S.step === 3) {
      S.activeDim = nextUnmeasuredDim();
      S.tape = 0;
    } else {
      S.tape = 0;
      V.armReveal = 0;
    }
    V.lastTickInt = 0;
    announce('你選了答案，現在動手量一量！');
    updateUI();
  }

  function finishCurrentTape(silent) {
    const info = getTargetInfo();
    S.tape = info.target;
    V.lastTickInt = info.target;
    V.overshoot = false;
    V.holdTimer = 0;
    const L = getLayout();

    if (S.step === 1) {
      S.phase = 'result';
      V.niaCheer = 1;
      if (!silent) {
        audio.ding();
        spawnSparkles(L.obj.x + L.obj.w, L.obj.y + L.obj.h / 2, 16);
      }
      announce(STEPS[1].ok);
      updateUI();
      return;
    }

    if (S.step === 2) {
      S.measured.len = BOX.len;
      S.phase = 'result';
      V.armReveal = 0.01;
      V.niaCheer = 1;
      if (!silent) {
        audio.ding();
        spawnSparkles(L.obj.x + L.obj.w, L.obj.y + L.obj.h / 2, 18);
      }
      announce(STEPS[2].ok);
      updateUI();
      return;
    }

    // Step 3 sub-measurements
    if (S.activeDim === 'len') S.measured.len = BOX.len;
    if (S.activeDim === 'wid') S.measured.wid = BOX.wid;
    if (S.activeDim === 'hei') S.measured.hei = BOX.hei;
    if (!silent) {
      audio.ding();
      if (info.vertical) {
        spawnSparkles(L.tape.originX, L.tape.originY - info.target * L.tape.pxPerIn, 12);
      } else {
        spawnSparkles(L.tape.originX + info.target * L.tape.pxPerIn, L.tape.y, 12);
      }
    }
    const nextDim = nextUnmeasuredDim();
    S.activeDim = nextDim;
    S.tape = 0;
    V.lastTickInt = 0;
    announce(nextDim === 'rack' ? '三個邊都量好了！把盒子拖到行李架上。' : '量好了！接著量下一個邊。');
    updateUI();
  }

  function placeBoxOnRack(silent) {
    S.boxOnRack = true;
    S.phase = 'result';
    V.boxPos = null;
    V.niaCheer = 1;
    V.demo = null;
    const L = getLayout();
    if (!silent) {
      audio.pop();
      audio.ding();
      spawnSparkles(L.card.shelfX + L.card.shelfW / 2, L.card.shelfY + L.card.shelfH / 2, 22);
    }
    announce(STEPS[3].ok);
    updateUI();
  }

  function startDemo(chainAll) {
    if (S.phase === 'guess') return;
    if (S.phase === 'result') return;
    if (S.step === 3 && S.activeDim === 'rack') {
      const L = getLayout();
      V.demo = {
        kind: 'rack',
        t: 0,
        dur: 0.72,
        sx: L.obj.x + L.obj.w / 2,
        sy: L.obj.y + L.obj.h / 2,
        ex: L.card.shelfX + L.card.shelfW / 2,
        ey: L.card.shelfY + L.card.shelfH * 0.56,
        chain: false,
      };
      audio.choice();
      return;
    }

    const info = getTargetInfo();
    if (S.tape >= info.target - 0.1) S.tape = 0;
    V.lastTickInt = Math.floor(S.tape + 0.02);
    V.overshoot = false;
    V.demo = {
      kind: 'tape',
      target: info.target,
      speed: S.step === 1 ? 5.6 : S.step === 2 ? 9.5 : 7.5,
      pause: 0,
      done: false,
      chain: Boolean(chainAll),
    };
    audio.choice();
  }

  function setStep(n, preserveState) {
    const next = clamp(Math.round(Number(n) || 1), 1, 3);
    V.demo = null;
    V.drag = null;
    V.boxPos = null;
    V.overshoot = false;
    V.holdTimer = 0;
    V.niaCheer = 0;
    S.step = next;
    if (!preserveState) {
      S.phase = 'guess';
      S.tape = 0;
      V.lastTickInt = 0;
      if (next === 1) {
        V.armReveal = 0;
      } else if (next === 2) {
        V.armReveal = 0;
      } else if (next === 3) {
        S.boxOnRack = false;
        S.activeDim = nextUnmeasuredDim();
      }
    }
    updateUI();
  }

  function retryStep() {
    V.demo = null;
    V.drag = null;
    V.boxPos = null;
    V.overshoot = false;
    V.holdTimer = 0;
    V.niaCheer = 0;
    S.guesses[S.step] = null;
    S.phase = 'guess';
    S.tape = 0;
    V.lastTickInt = 0;
    if (S.step === 2) {
      S.measured.len = 0;
      V.armReveal = 0;
    } else if (S.step === 3) {
      S.measured.wid = 0;
      S.measured.hei = 0;
      S.boxOnRack = false;
      S.activeDim = nextUnmeasuredDim();
    }
    audio.choice();
    updateUI();
  }

  function resetAll() {
    S.guesses = { 1: null, 2: null, 3: null };
    S.measured = { len: 0, wid: 0, hei: 0 };
    S.boxOnRack = false;
    S.activeDim = 'wid';
    S.tape = 0;
    V.sparkles = [];
    V.armReveal = 0;
    V.tickGlow.fill(0);
    setStep(1, false);
  }

  function setTapeValue(val, allowSound) {
    const info = getTargetInfo();
    const clamped = clamp(val, 0, info.maxPull);
    const prevInt = V.lastTickInt;
    S.tape = clamped;
    const curInt = Math.floor(clamped + 0.04);
    if (curInt !== prevInt) {
      if (curInt > prevInt) {
        for (let i = prevInt + 1; i <= Math.min(curInt, 25); i++) {
          V.tickGlow[i] = 1;
        }
        if (allowSound) audio.tick(curInt);
      } else if (allowSound && curInt >= 0) {
        audio.tick(Math.max(0, curInt));
      }
      V.lastTickInt = curInt;
    }
    V.overshoot = clamped > info.target + 0.55;
  }

  // Pointer & Canvas coordinate helpers
  function canvasPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * W,
      y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * H,
    };
  }

  function onPointerDown(e) {
    if (S.phase !== 'act') return;
    const p = canvasPoint(e);
    const L = getLayout();
    V.demo = null;

    if (S.step === 3 && S.activeDim === 'rack') {
      const b = L.obj;
      if (p.x >= b.x - 18 && p.x <= b.x + b.w + 18 && p.y >= b.y - 18 && p.y <= b.y + b.h + 18) {
        V.drag = {
          kind: 'box',
          pid: e.pointerId,
          ox: p.x - (b.x + b.w / 2),
          oy: p.y - (b.y + b.h / 2),
        };
        V.boxPos = { x: b.x + b.w / 2, y: b.y + b.h / 2, scale: 1.07, rot: -0.04 };
        canvas.setPointerCapture(e.pointerId);
        canvas.classList.add('is-dragging');
        audio.choice();
      }
      return;
    }

    // Tape dragging hit area (metal hook or anywhere along track)
    const info = getTargetInfo();
    let hit = false;
    if (info.vertical) {
      const hx = L.tape.originX;
      const hy = L.tape.originY - S.tape * L.tape.pxPerIn;
      const nearHook = Math.abs(p.x - hx) < 38 && Math.abs(p.y - hy) < 42;
      const nearTrack = Math.abs(p.x - hx) < 42 && p.y <= L.tape.originY + 26 && p.y >= L.tape.originY - info.maxPull * L.tape.pxPerIn - 24;
      hit = nearHook || nearTrack;
    } else {
      const hx = L.tape.originX + S.tape * L.tape.pxPerIn;
      const hy = L.tape.y;
      const nearHook = Math.abs(p.x - hx) < 44 && Math.abs(p.y - hy) < 40;
      const nearTrack = Math.abs(p.y - hy) < 42 && p.x >= L.tape.originX - 24 && p.x <= L.tape.originX + info.maxPull * L.tape.pxPerIn + 30;
      hit = nearHook || nearTrack;
    }

    if (hit) {
      V.drag = { kind: 'tape', pid: e.pointerId };
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add('is-dragging');
      const nextVal = info.vertical
        ? (L.tape.originY - p.y) / L.tape.pxPerIn
        : (p.x - L.tape.originX) / L.tape.pxPerIn;
      setTapeValue(nextVal, true);
      V.holdTimer = 0;
    }
  }

  function onPointerMove(e) {
    if (!V.drag || e.pointerId !== V.drag.pid) return;
    const p = canvasPoint(e);
    const L = getLayout();

    if (V.drag.kind === 'box') {
      V.boxPos = {
        x: clamp(p.x - V.drag.ox, 40, W - 40),
        y: clamp(p.y - V.drag.oy, 30, H - 30),
        scale: 1.07,
        rot: clamp((p.x - (L.obj.x + L.obj.w / 2)) * 0.0008, -0.09, 0.09),
      };
      return;
    }

    const info = getTargetInfo();
    const nextVal = info.vertical
      ? (L.tape.originY - p.y) / L.tape.pxPerIn
      : (p.x - L.tape.originX) / L.tape.pxPerIn;
    const oldTape = S.tape;
    setTapeValue(nextVal, true);
    if (Math.abs(S.tape - oldTape) > 0.04) {
      V.holdTimer = 0;
    }
  }

  function onPointerUp(e) {
    if (!V.drag || e.pointerId !== V.drag.pid) return;
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    canvas.classList.remove('is-dragging');
    const kind = V.drag.kind;
    V.drag = null;

    if (kind === 'box' && V.boxPos) {
      const L = getLayout();
      const bx = V.boxPos.x;
      const by = V.boxPos.y;
      const inRack = (
        bx >= L.card.shelfX - 38 &&
        bx <= L.card.shelfX + L.card.shelfW + 38 &&
        by >= L.card.shelfY - 40 &&
        by <= L.card.shelfY + L.card.shelfH + 45
      );
      if (inRack) {
        placeBoxOnRack(false);
      } else {
        V.boxPos = null;
        V.boxBounce = 1;
        audio.gentle();
      }
      return;
    }

    if (kind === 'tape') {
      const info = getTargetInfo();
      if (Math.abs(S.tape - info.target) <= 0.5) {
        finishCurrentTape(false);
      } else if (S.tape > info.target + 0.55) {
        V.overshoot = true;
        audio.gentle();
      }
    }
  }

  function onKeyDown(e) {
    const inside = e.target === labEl || e.target === canvas || labEl.contains(e.target);
    if (!inside) return;
    const onBtn = Boolean(e.target.closest && e.target.closest('button'));

    if (e.code === 'Space' && !onBtn) {
      if (S.phase === 'act') {
        e.preventDefault();
        startDemo(false);
      }
      return;
    }

    if (e.key === 'Enter' && !onBtn) {
      if (S.phase === 'act' && S.step === 3 && S.activeDim === 'rack') {
        e.preventDefault();
        placeBoxOnRack(false);
      }
      return;
    }

    if (S.phase !== 'act') return;
    if (S.step === 3 && S.activeDim === 'rack') return;

    const info = getTargetInfo();
    if (e.key === 'ArrowRight' || (info.vertical && e.key === 'ArrowUp')) {
      e.preventDefault();
      V.demo = null;
      const next = Math.round(S.tape) + 1;
      setTapeValue(next, true);
      if (Math.abs(S.tape - info.target) <= 0.05) {
        finishCurrentTape(false);
      }
    } else if (e.key === 'ArrowLeft' || (info.vertical && e.key === 'ArrowDown')) {
      e.preventDefault();
      V.demo = null;
      const next = Math.max(0, Math.round(S.tape) - 1);
      setTapeValue(next, true);
      if (Math.abs(S.tape - info.target) <= 0.05) {
        finishCurrentTape(false);
      }
    }
  }

  // Event listeners (all using ctx.signal)
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.choice();
      setStep(Number(btn.dataset.step), false);
    }, { signal });
  });
  muteBtn.addEventListener('click', () => {
    audio.toggle();
    updateUI();
  }, { signal });
  prevBtn.addEventListener('click', () => {
    if (S.step > 1) {
      audio.choice();
      setStep(S.step - 1, false);
    }
  }, { signal });
  nextBtn.addEventListener('click', () => {
    if (S.step < 3) {
      audio.choice();
      setStep(S.step + 1, false);
    }
  }, { signal });
  retryBtn.addEventListener('click', retryStep, { signal });

  canvas.addEventListener('pointerdown', onPointerDown, { signal });
  canvas.addEventListener('pointermove', onPointerMove, { signal });
  canvas.addEventListener('pointerup', onPointerUp, { signal });
  canvas.addEventListener('pointercancel', onPointerUp, { signal });
  labEl.addEventListener('keydown', onKeyDown, { signal });

  // ResizeObserver
  function applySize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const cw = clamp(Math.floor(rect.width || 640), 280, 800);
    narrow = cw < 560;
    labEl.classList.toggle('is-narrow', narrow);
    const ratio = narrow ? 1.1 : 1.6;
    const ch = clamp(Math.round(cw / ratio), 240, 480);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = cw;
    H = ch;
    canvas.style.height = ch + 'px';
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const ro = new ResizeObserver(applySize);
  ro.observe(labEl);
  applySize();

  // Drawing functions
  function drawRoom(L) {
    // Wall gradient
    const wg = g.createLinearGradient(0, 0, 0, L.floorY);
    wg.addColorStop(0, '#fdf8ef');
    wg.addColorStop(1, '#f4e8d4');
    g.fillStyle = wg;
    g.fillRect(0, 0, W, L.floorY);

    // Subtle sunlit window on the left wall
    const wx = narrow ? 14 : 26;
    const wy = narrow ? 14 : 24;
    const ww = narrow ? 86 : 138;
    const wh = narrow ? 78 : 122;
    if (S.step < 3 || !narrow) {
      g.save();
      // Warm diagonal light beam
      g.fillStyle = 'rgba(255, 246, 209, 0.42)';
      g.beginPath();
      g.moveTo(wx, wy + wh);
      g.lineTo(wx + ww, wy + wh);
      g.lineTo(wx + ww + 125, L.floorY + 35);
      g.lineTo(wx + 24, L.floorY + 35);
      g.closePath();
      g.fill();

      // Sky
      roundRect(g, wx, wy, ww, wh, 8);
      const sg = g.createLinearGradient(0, wy, 0, wy + wh);
      sg.addColorStop(0, '#a8dcf0');
      sg.addColorStop(1, '#d9f2fa');
      g.fillStyle = sg;
      g.fill();
      g.save();
      g.clip();

      // Drifting clouds
      const cOff = ((animTime * 9) % (ww + 70)) - 35;
      drawCloud(wx + cOff, wy + wh * 0.28, narrow ? 12 : 16);
      drawCloud(wx + ((cOff + ww * 0.55) % (ww + 60)) - 25, wy + wh * 0.56, narrow ? 9 : 13);

      // Garden hills
      g.fillStyle = '#97ca92';
      g.beginPath();
      g.arc(wx + ww * 0.25, wy + wh + 14, wh * 0.45, Math.PI, 0);
      g.arc(wx + ww * 0.78, wy + wh + 18, wh * 0.4, Math.PI, 0);
      g.fill();
      g.restore();

      // Window frame
      g.strokeStyle = '#c49668';
      g.lineWidth = narrow ? 5 : 7;
      roundRect(g, wx, wy, ww, wh, 8);
      g.stroke();
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(wx + ww / 2, wy);
      g.lineTo(wx + ww / 2, wy + wh);
      g.moveTo(wx, wy + wh * 0.52);
      g.lineTo(wx + ww, wy + wh * 0.52);
      g.stroke();
      // Sill
      g.fillStyle = '#d3aa7d';
      roundRect(g, wx - 6, wy + wh - 2, ww + 12, 9, 4);
      g.fill();
      g.restore();
    }

    // Wainscoting & baseboard
    const wainY = L.floorY - (narrow ? 28 : 42);
    g.fillStyle = '#ead9c2';
    g.fillRect(0, wainY, W, L.floorY - wainY);
    g.fillStyle = '#d8be9a';
    g.fillRect(0, wainY, W, 4);
    g.fillStyle = '#c7a47c';
    g.fillRect(0, L.floorY - 9, W, 9);

    // Potted plant on far left (breathing sway)
    if (!narrow || S.step < 3) {
      drawPlant(narrow ? 24 : 52, L.floorY - 4, narrow ? 0.6 : 0.95);
    }

    // Floor wood planks
    const fg = g.createLinearGradient(0, L.floorY, 0, H);
    fg.addColorStop(0, '#e3be92');
    fg.addColorStop(1, '#cf9e68');
    g.fillStyle = fg;
    g.fillRect(0, L.floorY, W, H - L.floorY);

    g.strokeStyle = 'rgba(138, 94, 48, 0.22)';
    g.lineWidth = 1.5;
    for (let i = 1; i <= 4; i++) {
      const ly = L.floorY + ((H - L.floorY) * i) / 4.5;
      g.beginPath();
      g.moveTo(0, ly);
      g.lineTo(W, ly);
      g.stroke();
      const offset = (i % 2) * 70;
      for (let x = offset; x < W; x += 140) {
        g.beginPath();
        g.moveTo(x, ly - (H - L.floorY) / 4.5);
        g.lineTo(x - 16, ly);
        g.stroke();
      }
    }

    // Cozy oval woven rug
    const rugCX = W * 0.52;
    const rugCY = L.floorY + (H - L.floorY) * 0.48;
    const rugRX = W * 0.43;
    const rugRY = (H - L.floorY) * 0.4;
    g.save();
    g.fillStyle = '#d4e6e2';
    g.beginPath();
    g.ellipse(rugCX, rugCY, rugRX, rugRY, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#b4d1cb';
    g.lineWidth = 3;
    g.stroke();
    g.strokeStyle = '#f2cdc0';
    g.lineWidth = 4;
    g.beginPath();
    g.ellipse(rugCX, rugCY, rugRX * 0.82, rugRY * 0.78, 0, 0, Math.PI * 2);
    g.stroke();
    g.restore();
  }

  function drawCloud(cx, cy, r) {
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.beginPath();
    g.arc(cx, cy, r * 0.8, 0, Math.PI * 2);
    g.arc(cx + r * 0.7, cy - r * 0.25, r, 0, Math.PI * 2);
    g.arc(cx + r * 1.45, cy, r * 0.75, 0, Math.PI * 2);
    g.fill();
  }

  function drawPlant(x, y, s) {
    const sway = Math.sin(animTime * 1.4) * 0.06;
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    // Leaves
    const leaves = [
      { a: -0.7 + sway, len: 42, w: 14, c: '#549364' },
      { a: -0.25 + sway * 1.2, len: 52, w: 16, c: '#69ad76' },
      { a: 0.22 + sway * 0.9, len: 48, w: 15, c: '#4d875c' },
      { a: 0.65 + sway, len: 38, w: 13, c: '#74b880' },
    ];
    leaves.forEach((lf) => {
      g.save();
      g.translate(0, -28);
      g.rotate(lf.a);
      g.fillStyle = lf.c;
      g.beginPath();
      g.ellipse(0, -lf.len * 0.55, lf.w, lf.len * 0.55, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });
    // Pot
    g.fillStyle = '#cf7d5c';
    g.beginPath();
    g.moveTo(-18, -32);
    g.lineTo(18, -32);
    g.lineTo(13, 0);
    g.lineTo(-13, 0);
    g.closePath();
    g.fill();
    g.fillStyle = '#df9475';
    roundRect(g, -21, -38, 42, 10, 4);
    g.fill();
    g.restore();
  }

  function drawNia(nx, footY, scale, showExtendedArm, armLenPx) {
    const bob = Math.sin(animTime * 2.1) * 2;
    const cheerHop = V.niaCheer > 0.05 && !reducedMotion ? Math.abs(Math.sin(animTime * 7)) * 10 * V.niaCheer : 0;
    g.save();
    g.translate(nx, footY - cheerHop);
    g.scale(scale, scale);

    // Shadow
    g.fillStyle = 'rgba(70, 48, 28, 0.2)';
    g.beginPath();
    g.ellipse(0, cheerHop, 28, 7, 0, 0, Math.PI * 2);
    g.fill();

    // Legs (purple pants)
    g.fillStyle = '#7b5ea3';
    roundRect(g, -15, -42, 13, 36, 6);
    g.fill();
    roundRect(g, 2, -42, 13, 36, 6);
    g.fill();
    // Shoes
    g.fillStyle = '#f5c74c';
    roundRect(g, -18, -10, 18, 10, 5);
    g.fill();
    roundRect(g, 1, -10, 18, 10, 5);
    g.fill();

    // Torso (yellow shirt)
    g.save();
    g.translate(0, bob * 0.5);
    g.fillStyle = '#f4c542';
    roundRect(g, -21, -86, 42, 49, 13);
    g.fill();
    g.fillStyle = '#e5b02c';
    g.fillRect(-20, -45, 40, 6);

    // Left arm
    const raiseL = V.niaCheer > 0.2 ? -2.2 : 0.25;
    g.save();
    g.translate(-18, -76);
    g.rotate(raiseL);
    g.fillStyle = '#f0c4a0';
    roundRect(g, -6, 0, 11, 28, 5);
    g.fill();
    g.restore();

    // Right arm (normal or stretched out in Step 2 reveal!)
    if (showExtendedArm) {
      g.save();
      const targetLocalW = Math.max(46, armLenPx / scale);
      g.fillStyle = '#f0c4a0';
      roundRect(g, 14, -76, targetLocalW - 14, 13, 6);
      g.fill();
      // Little waving hand
      g.beginPath();
      g.arc(targetLocalW, -69.5, 8.5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#f4c542';
      roundRect(g, 14, -78, 18, 17, 6);
      g.fill();
      g.restore();
    } else {
      const raiseR = V.niaCheer > 0.2 ? 2.2 : -0.25;
      g.save();
      g.translate(18, -76);
      g.rotate(raiseR);
      g.fillStyle = '#f0c4a0';
      roundRect(g, -5, 0, 11, 28, 5);
      g.fill();
      g.restore();
    }

    // Head
    g.translate(0, -110 + bob * 0.4);
    // Hair back curls
    g.fillStyle = '#2d201c';
    const backCurls = [
      [-23, -12, 13], [23, -12, 13], [-27, 4, 11], [27, 4, 11],
      [-15, -24, 13], [0, -28, 14], [15, -24, 13],
    ];
    backCurls.forEach(([cx, cy, r]) => {
      g.beginPath();
      g.arc(cx, cy, r, 0, Math.PI * 2);
      g.fill();
    });

    // Face
    g.fillStyle = '#f0c4a0';
    g.beginPath();
    g.arc(0, 0, 24, 0, Math.PI * 2);
    g.fill();

    // Front curly bangs
    g.fillStyle = '#362722';
    [[-16, -18, 10], [-4, -22, 11], [9, -20, 11], [19, -15, 9]].forEach(([cx, cy, r]) => {
      g.beginPath();
      g.arc(cx, cy, r, 0, Math.PI * 2);
      g.fill();
    });

    // Cheeks
    g.fillStyle = 'rgba(242, 138, 130, 0.48)';
    g.beginPath();
    g.ellipse(-13, 6, 5.5, 3.5, 0, 0, Math.PI * 2);
    g.ellipse(13, 6, 5.5, 3.5, 0, 0, Math.PI * 2);
    g.fill();

    // Eyes
    if (V.niaCheer > 0.4 || (S.step === 3 && S.boxOnRack)) {
      g.strokeStyle = '#2b1e1a';
      g.lineWidth = 2.6;
      g.lineCap = 'round';
      g.beginPath();
      g.arc(-8.5, 0, 4.5, Math.PI * 1.1, Math.PI * 1.9);
      g.stroke();
      g.beginPath();
      g.arc(8.5, 0, 4.5, Math.PI * 1.1, Math.PI * 1.9);
      g.stroke();
    } else if (V.blinkNow > 0) {
      g.strokeStyle = '#2b1e1a';
      g.lineWidth = 2.4;
      g.beginPath();
      g.moveTo(-12, 0);
      g.lineTo(-5, 0);
      g.moveTo(5, 0);
      g.lineTo(12, 0);
      g.stroke();
    } else {
      g.fillStyle = '#2b1e1a';
      g.beginPath();
      g.arc(-8.5, 0, 3.8, 0, Math.PI * 2);
      g.arc(8.5, 0, 3.8, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(-9.7, -1.3, 1.3, 0, Math.PI * 2);
      g.arc(7.3, -1.3, 1.3, 0, Math.PI * 2);
      g.fill();
    }

    // Smile
    g.strokeStyle = '#5a2d24';
    g.lineWidth = 2.4;
    g.lineCap = 'round';
    g.beginPath();
    if (S.phase === 'result' || S.boxOnRack) {
      g.arc(0, 8, 7.5, 0.15, Math.PI - 0.15);
    } else {
      g.arc(0, 9, 5.5, 0.25, Math.PI - 0.25);
    }
    g.stroke();
    g.restore();
    g.restore();
  }

  function drawGrandma(gx, footY, scale) {
    const bob = Math.sin(animTime * 1.7 + 1.2) * 1.6;
    g.save();
    g.translate(gx, footY);
    g.scale(scale, scale);

    // Shadow
    g.fillStyle = 'rgba(70, 48, 28, 0.2)';
    g.beginPath();
    g.ellipse(0, 0, 29, 7, 0, 0, Math.PI * 2);
    g.fill();

    // Legs & slippers
    g.fillStyle = '#5d6d74';
    roundRect(g, -15, -42, 13, 35, 6);
    g.fill();
    roundRect(g, 2, -42, 13, 35, 6);
    g.fill();
    g.fillStyle = '#805a46';
    roundRect(g, -18, -10, 18, 10, 5);
    g.fill();
    roundRect(g, 1, -10, 18, 10, 5);
    g.fill();

    // Green knitted sweater
    g.save();
    g.translate(0, bob * 0.5);
    g.fillStyle = '#4c8f6e';
    roundRect(g, -23, -90, 46, 54, 15);
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.22)';
    g.lineWidth = 2;
    for (let y = -76; y <= -46; y += 10) {
      g.beginPath();
      g.moveTo(-18, y);
      g.lineTo(18, y);
      g.stroke();
    }
    // Collar
    g.fillStyle = '#f5eee3';
    g.beginPath();
    g.arc(0, -88, 11, 0, Math.PI);
    g.fill();

    // Arms
    g.fillStyle = '#4c8f6e';
    roundRect(g, -29, -82, 12, 34, 6);
    g.fill();
    roundRect(g, 17, -82, 12, 34, 6);
    g.fill();
    g.fillStyle = '#f0c8ab';
    g.beginPath();
    g.arc(-23, -46, 6, 0, Math.PI * 2);
    g.arc(23, -46, 6, 0, Math.PI * 2);
    g.fill();

    // Head
    g.translate(0, -114 + bob * 0.4);
    // Short white hair
    g.fillStyle = '#edf0ee';
    g.beginPath();
    g.arc(0, -6, 28, Math.PI * 0.85, Math.PI * 2.15);
    g.fill();
    g.fillStyle = '#f0c8ab';
    g.beginPath();
    g.arc(0, 1, 23, 0, Math.PI * 2);
    g.fill();
    // Fluffy side curls
    g.fillStyle = '#f4f6f4';
    g.beginPath();
    g.arc(-22, -4, 9, 0, Math.PI * 2);
    g.arc(22, -4, 9, 0, Math.PI * 2);
    g.arc(-12, -21, 10, 0, Math.PI * 2);
    g.arc(10, -22, 10, 0, Math.PI * 2);
    g.fill();

    // Eyes behind glasses
    if (V.gBlinkNow > 0) {
      g.strokeStyle = '#332924';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(-12, 1);
      g.lineTo(-5, 1);
      g.moveTo(5, 1);
      g.lineTo(12, 1);
      g.stroke();
    } else {
      g.fillStyle = '#332924';
      g.beginPath();
      g.arc(-8.5, 1, 2.9, 0, Math.PI * 2);
      g.arc(8.5, 1, 2.9, 0, Math.PI * 2);
      g.fill();
    }

    // Round glasses
    g.strokeStyle = '#5a4c42';
    g.lineWidth = 2.1;
    g.fillStyle = 'rgba(220, 245, 250, 0.28)';
    g.beginPath();
    g.arc(-8.5, 1, 7.5, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.beginPath();
    g.arc(8.5, 1, 7.5, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.beginPath();
    g.moveTo(-1, 1);
    g.lineTo(1, 1);
    g.stroke();

    // Warm smile & rosy cheeks
    g.fillStyle = 'rgba(242, 142, 134, 0.4)';
    g.beginPath();
    g.ellipse(-14, 9, 5, 3, 0, 0, Math.PI * 2);
    g.ellipse(14, 9, 5, 3, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#734438';
    g.lineWidth = 2.1;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(0, 10, 6, 0.2, Math.PI - 0.2);
    g.stroke();
    g.restore();
    g.restore();
  }

  function drawScooterBadge(cx, cy, s) {
    g.save();
    g.translate(cx, cy);
    g.scale(s, s);
    g.strokeStyle = '#7b5330';
    g.lineWidth = 2.4;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    // Deck & handlebar
    g.beginPath();
    g.moveTo(-18, 6);
    g.lineTo(14, 6);
    g.lineTo(18, -14);
    g.moveTo(12, -14);
    g.lineTo(22, -14);
    g.stroke();
    // Wheels
    g.fillStyle = '#7b5330';
    g.beginPath();
    g.arc(-16, 9, 4.2, 0, Math.PI * 2);
    g.arc(15, 9, 4.2, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawCardboardBox(x, y, w, h, labelText, glowPulse) {
    g.save();
    // Drop shadow
    g.fillStyle = 'rgba(66, 44, 22, 0.22)';
    roundRect(g, x + 4, y + 6, w, h, 6);
    g.fill();

    if (glowPulse) {
      g.strokeStyle = `rgba(31, 85, 92, ${0.4 + 0.45 * Math.sin(animTime * 5)})`;
      g.lineWidth = 4;
      roundRect(g, x - 5, y - 5, w + 10, h + 10, 10);
      g.stroke();
    }

    // Main front face
    const bg = g.createLinearGradient(x, y, x, y + h);
    bg.addColorStop(0, '#dba974');
    bg.addColorStop(1, '#c38d58');
    g.fillStyle = bg;
    roundRect(g, x, y, w, h, 5);
    g.fill();
    g.strokeStyle = '#8f6033';
    g.lineWidth = 2;
    g.stroke();

    // Top flap perspective strip
    g.fillStyle = '#e7be8f';
    g.beginPath();
    g.moveTo(x + 2, y);
    g.lineTo(x + 12, y - 10);
    g.lineTo(x + w - 12, y - 10);
    g.lineTo(x + w - 2, y);
    g.closePath();
    g.fill();
    g.stroke();

    // Packing tape stripe
    g.fillStyle = 'rgba(255, 240, 200, 0.6)';
    g.fillRect(x + w * 0.42, y - 10, w * 0.16, 20);
    g.strokeStyle = '#a87846';
    g.lineWidth = 1.2;
    g.strokeRect(x + w * 0.42, y - 10, w * 0.16, 20);

    // Subtle cardboard crease lines
    g.strokeStyle = 'rgba(130, 82, 38, 0.25)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(x + 10, y + h - 8);
    g.lineTo(x + w - 10, y + h - 8);
    g.stroke();

    // Generic scooter illustration
    const iconScale = Math.min(1, h / 60);
    drawScooterBadge(x + w * 0.5, y + h * 0.54, iconScale);

    if (labelText) {
      g.fillStyle = '#5a3a1d';
      g.font = `700 15px ${FONT_STACK}`;
      g.textAlign = 'center';
      g.textBaseline = 'top';
      g.fillText(labelText, x + w / 2, y + 6);
    }
    g.restore();
  }

  function drawPencil(x, y, w, h) {
    g.save();
    // Floor shadow
    g.fillStyle = 'rgba(66, 44, 22, 0.22)';
    roundRect(g, x + 3, y + 8, w, h, 8);
    g.fill();

    const eraserW = Math.min(28, w * 0.11);
    const metalW = Math.min(20, w * 0.08);
    const tipW = Math.min(44, w * 0.17);
    const bodyX = x + eraserW + metalW;
    const bodyW = w - eraserW - metalW - tipW;

    // Pink eraser
    g.fillStyle = '#f29ea6';
    roundRect(g, x, y, eraserW + 6, h, 7);
    g.fill();
    g.strokeStyle = '#b8626b';
    g.lineWidth = 1.6;
    g.stroke();

    // Metal ferrule
    const mg = g.createLinearGradient(0, y, 0, y + h);
    mg.addColorStop(0, '#eef2f3');
    mg.addColorStop(0.5, '#b8c3c7');
    mg.addColorStop(1, '#dce3e6');
    g.fillStyle = mg;
    g.fillRect(x + eraserW, y, metalW, h);
    g.strokeStyle = '#738187';
    g.lineWidth = 1.5;
    g.strokeRect(x + eraserW, y, metalW, h);

    // Yellow hexagonal body (3 stripes for 3D effect)
    g.fillStyle = '#ffdc5e';
    g.fillRect(bodyX, y, bodyW, h * 0.34);
    g.fillStyle = '#f5bc2c';
    g.fillRect(bodyX, y + h * 0.34, bodyW, h * 0.34);
    g.fillStyle = '#de9f18';
    g.fillRect(bodyX, y + h * 0.68, bodyW, h * 0.32);
    g.strokeStyle = '#996c0a';
    g.lineWidth = 1.5;
    g.strokeRect(bodyX, y, bodyW, h);

    // Wood tip cone
    const coneX = bodyX + bodyW;
    g.fillStyle = '#f2cfa0';
    g.beginPath();
    g.moveTo(coneX, y);
    g.lineTo(x + w, y + h / 2);
    g.lineTo(coneX, y + h);
    g.closePath();
    g.fill();
    g.strokeStyle = '#9e7442';
    g.stroke();

    // Graphite tip
    const leadX = x + w - tipW * 0.32;
    g.fillStyle = '#333b40';
    g.beginPath();
    g.moveTo(leadX, y + h * 0.34);
    g.lineTo(x + w, y + h / 2);
    g.lineTo(leadX, y + h * 0.66);
    g.closePath();
    g.fill();
    g.restore();
  }

  function drawBusRackCard(L) {
    const c = L.card;
    g.save();
    // Soft card shadow
    g.fillStyle = 'rgba(31, 52, 54, 0.1)';
    roundRect(g, c.x + 2, c.y + 4, c.w, c.h, 12);
    g.fill();

    // Card surface
    g.fillStyle = 'rgba(255, 255, 255, 0.96)';
    roundRect(g, c.x, c.y, c.w, c.h, 12);
    g.fill();
    g.strokeStyle = '#c5dbe0';
    g.lineWidth = 2;
    g.stroke();

    // Header
    g.fillStyle = '#1f555c';
    g.font = `700 ${narrow ? 15 : 16}px ${FONT_STACK}`;
    g.textAlign = 'left';
    g.textBaseline = 'top';
    g.fillText('公車行李架（英吋）', c.x + 12, c.y + 8);

    if (!c.expanded) {
      // Compact rack mini illustration + dims
      const ix = c.x + 12;
      const iy = c.y + (narrow ? 34 : 38);
      const iw = narrow ? 38 : 48;
      const ih = narrow ? 28 : 36;
      g.strokeStyle = '#1f555c';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(ix, iy + ih);
      g.lineTo(ix + iw, iy + ih);
      g.moveTo(ix + 4, iy + ih);
      g.lineTo(ix + 4, iy + 8);
      g.moveTo(ix + iw - 4, iy + ih);
      g.lineTo(ix + iw - 4, iy + 8);
      g.moveTo(ix + 2, iy + 14);
      g.lineTo(ix + iw - 2, iy + 14);
      g.stroke();

      g.fillStyle = '#1f3436';
      g.font = `700 15px ${FONT_STACK}`;
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      if (narrow) {
        g.fillText('長 24 寬 12', ix + iw + 10, iy + 8);
        g.fillText('高 8', ix + iw + 10, iy + 28);
      } else {
        g.fillText('長 24 寬 12', ix + iw + 12, iy + 10);
        g.fillText('高 8', ix + iw + 12, iy + 31);
      }
      g.restore();
      return;
    }

    // Expanded Step 3 Luggage Rack Drop Shelf
    const readyToDrop = S.phase === 'act' && S.activeDim === 'rack' && !S.boxOnRack;
    roundRect(g, c.shelfX, c.shelfY, c.shelfW, c.shelfH, 10);
    g.fillStyle = readyToDrop ? '#e6f5f7' : '#f2f7f8';
    g.fill();
    g.strokeStyle = readyToDrop ? '#1f555c' : '#a9c7cc';
    g.lineWidth = readyToDrop ? 3 : 2;
    if (readyToDrop) {
      g.setLineDash([7, 5]);
      g.lineDashOffset = -animTime * 22;
    }
    g.stroke();
    g.setLineDash([]);

    // Rack metallic bars inside shelf
    const railY = c.shelfY + c.shelfH - 12;
    g.strokeStyle = '#3f6e75';
    g.lineWidth = 4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(c.shelfX + 8, railY);
    g.lineTo(c.shelfX + c.shelfW - 8, railY);
    g.stroke();
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(c.shelfX + 10, c.shelfY + 12);
    g.lineTo(c.shelfX + c.shelfW - 10, c.shelfY + 12);
    g.moveTo(c.shelfX + 10, c.shelfY + 12);
    g.lineTo(c.shelfX + 10, railY);
    g.moveTo(c.shelfX + c.shelfW - 10, c.shelfY + 12);
    g.lineTo(c.shelfX + c.shelfW - 10, railY);
    g.stroke();

    if (S.boxOnRack) {
      // Box safely seated inside the luggage rack!
      const bw = c.shelfW * 0.72;
      const bh = Math.min(c.shelfH * 0.56, bw * 0.5);
      const bx = c.shelfX + (c.shelfW - bw) / 2;
      const by = railY - bh - 2;
      drawCardboardBox(bx, by, bw, bh, '', false);
    } else if (readyToDrop) {
      g.fillStyle = '#1f555c';
      g.font = `700 15px ${FONT_STACK}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('放這裡！', c.shelfX + c.shelfW / 2, c.shelfY + c.shelfH / 2 - 2);
    }

    // Side-by-side comparison bars: 長 / 寬 / 高
    const rows = [
      { label: '長', box: S.measured.len, rack: RACK.len },
      { label: '寬', box: S.measured.wid, rack: RACK.wid },
      { label: '高', box: S.measured.hei, rack: RACK.hei },
    ];
    const rowH = c.barsH / 3;
    const labelW = 24;
    const valW = 28;
    const barMaxW = Math.max(36, c.barsW - labelW - valW - 10);

    rows.forEach((r, idx) => {
      const ry = c.barsY + idx * rowH;
      const midY = ry + rowH * 0.5;

      // Dimension label
      g.fillStyle = '#1f3436';
      g.font = `700 15px ${FONT_STACK}`;
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText(r.label, c.barsX, midY);

      const bx = c.barsX + labelW;
      const bh = narrow ? 10 : 13;

      // Rack bar (longer, teal)
      const rackY = midY - bh - 1.5;
      roundRect(g, bx, rackY, barMaxW, bh, 5);
      g.fillStyle = '#1f555c';
      g.fill();
      g.fillStyle = '#1f555c';
      g.font = `700 15px ${FONT_STACK}`;
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText(String(r.rack), bx + barMaxW + 5, rackY + bh / 2);

      // Box bar (shorter, coral/orange when measured, dashed outline when unknown)
      const boxY = midY + 1.5;
      if (r.box > 0) {
        const bw = Math.max(18, barMaxW * (r.box / r.rack));
        roundRect(g, bx, boxY, bw, bh, 5);
        g.fillStyle = '#eb8a67';
        g.fill();
        g.fillStyle = '#b55635';
        g.font = `700 15px ${FONT_STACK}`;
        g.textAlign = 'left';
        g.textBaseline = 'middle';
        g.fillText(String(r.box), bx + barMaxW + 5, boxY + bh / 2);
      } else {
        roundRect(g, bx, boxY, barMaxW * 0.65, bh, 5);
        g.strokeStyle = '#c9d7da';
        g.lineWidth = 1.5;
        g.setLineDash([4, 3]);
        g.stroke();
        g.setLineDash([]);
        g.fillStyle = '#8b9da1';
        g.font = `700 15px ${FONT_STACK}`;
        g.textAlign = 'left';
        g.textBaseline = 'middle';
        g.fillText('?', bx + barMaxW + 5, boxY + bh / 2);
      }
    });

    g.restore();
  }

  function drawTapeHorizontal(L) {
    const t = L.tape;
    const info = getTargetInfo();
    const ox = t.originX;
    const y = t.y;
    const px = t.pxPerIn;
    const fullW = t.maxTick * px;
    const ribbonH = narrow ? 30 : 34;

    // Ghost guide track underneath so kids see tick landmarks clearly
    g.save();
    roundRect(g, ox, y - ribbonH / 2, fullW, ribbonH, 6);
    g.fillStyle = 'rgba(255, 255, 255, 0.56)';
    g.fill();
    g.strokeStyle = 'rgba(130, 150, 154, 0.45)';
    g.lineWidth = 1.5;
    g.stroke();

    // Target subtle alignment vertical line
    const tx = ox + info.target * px;
    g.strokeStyle = 'rgba(31, 85, 92, 0.35)';
    g.lineWidth = 2;
    g.setLineDash([5, 4]);
    g.beginPath();
    g.moveTo(tx, L.obj.y);
    g.lineTo(tx, y + ribbonH / 2 + 6);
    g.stroke();
    g.setLineDash([]);

    // Active yellow tape ribbon pulled out from 0 to S.tape
    const pullW = Math.max(0, S.tape * px);
    if (pullW > 1) {
      // Shadow
      g.fillStyle = 'rgba(60, 44, 14, 0.18)';
      roundRect(g, ox, y - ribbonH / 2 + 4, pullW, ribbonH, 3);
      g.fill();

      const rg = g.createLinearGradient(0, y - ribbonH / 2, 0, y + ribbonH / 2);
      rg.addColorStop(0, '#ffeb7a');
      rg.addColorStop(1, '#f3c12e');
      g.fillStyle = rg;
      g.fillRect(ox, y - ribbonH / 2, pullW, ribbonH);
      g.strokeStyle = '#9c7311';
      g.lineWidth = 1.8;
      g.strokeRect(ox, y - ribbonH / 2, pullW, ribbonH);
    }

    // Ruler ticks & numbers (1-inch short, 5-inch long + bold >=15px numbers)
    g.textAlign = 'center';
    g.textBaseline = 'bottom';
    g.font = `700 ${narrow ? 15 : 16}px ${FONT_STACK}`;
    for (let i = 0; i <= t.maxTick; i++) {
      const ix = ox + i * px;
      const major = i % 5 === 0 && i > 0;
      const lit = i > 0 && i <= Math.floor(S.tape + 0.04);
      const glow = V.tickGlow[i] || 0;

      g.strokeStyle = lit ? '#b83c18' : '#2c4245';
      g.lineWidth = major ? 2.4 : 1.5;
      const th = major ? ribbonH * 0.44 : ribbonH * 0.25;
      g.beginPath();
      g.moveTo(ix, y - ribbonH / 2);
      g.lineTo(ix, y - ribbonH / 2 + th);
      g.stroke();

      if (glow > 0.05) {
        g.fillStyle = `rgba(242, 118, 56, ${glow * 0.55})`;
        g.beginPath();
        g.arc(ix, y - ribbonH / 2 + th + 3, 6 + glow * 4, 0, Math.PI * 2);
        g.fill();
      }

      if (major) {
        g.fillStyle = lit ? '#a83412' : '#1f3436';
        g.fillText(String(i), ix, y + ribbonH / 2 - 2);
      }
    }

    // Yellow reel casing anchored at 0
    const caseW = narrow ? 24 : 30;
    const caseH = ribbonH + 14;
    g.fillStyle = '#f5be28';
    roundRect(g, ox - caseW, y - caseH / 2, caseW + 2, caseH, 9);
    g.fill();
    g.strokeStyle = '#996d0d';
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = '#47595c';
    g.beginPath();
    g.arc(ox - caseW * 0.52, y, 5, 0, Math.PI * 2);
    g.fill();

    // Moving metal hook handle at right tip
    const hx = ox + pullW;
    const showPulse = S.phase === 'act' && !V.drag && !V.demo;
    if (showPulse) {
      const pulse = 0.5 + 0.5 * Math.sin(animTime * 4.5);
      g.fillStyle = `rgba(242, 162, 138, ${0.28 + pulse * 0.35})`;
      g.beginPath();
      g.arc(hx + 6, y, 22 + pulse * 5, 0, Math.PI * 2);
      g.fill();
    }
    const hg = g.createLinearGradient(hx, y - 20, hx + 12, y + 20);
    hg.addColorStop(0, '#f2f5f6');
    hg.addColorStop(1, '#98a6ab');
    g.fillStyle = hg;
    roundRect(g, hx - 2, y - ribbonH / 2 - 3, 12, ribbonH + 6, 4);
    g.fill();
    g.strokeStyle = '#536266';
    g.lineWidth = 1.8;
    g.stroke();

    // Small pull cue arrow on hook
    if (showPulse) {
      g.fillStyle = '#1f555c';
      g.beginPath();
      g.moveTo(hx + 20, y);
      g.lineTo(hx + 12, y - 6);
      g.lineTo(hx + 12, y + 6);
      g.closePath();
      g.fill();
    }

    // Counting pill / final readout above tape
    drawCountPill(ox + Math.min(fullW * 0.5, Math.max(70, pullW * 0.5)), L.obj.y - (narrow ? 28 : 34), info);
    g.restore();
  }

  function drawTapeVertical(L) {
    const t = L.tape;
    const info = getTargetInfo();
    const ox = t.originX;
    const oy = t.originY;
    const px = t.pxPerIn;
    const fullH = t.maxTick * px;
    const ribbonW = narrow ? 32 : 36;

    g.save();
    // Guide track
    roundRect(g, ox - ribbonW / 2, oy - fullH, ribbonW, fullH, 6);
    g.fillStyle = 'rgba(255,255,255,0.58)';
    g.fill();
    g.strokeStyle = 'rgba(130, 150, 154, 0.45)';
    g.lineWidth = 1.5;
    g.stroke();

    // Target dashed horizontal guide line at height = 6
    const ty = oy - info.target * px;
    g.strokeStyle = 'rgba(31, 85, 92, 0.4)';
    g.lineWidth = 2;
    g.setLineDash([5, 4]);
    g.beginPath();
    g.moveTo(ox - ribbonW / 2 - 4, ty);
    g.lineTo(L.obj.x + L.obj.w + 8, ty);
    g.stroke();
    g.setLineDash([]);

    // Active yellow tape ribbon
    const pullH = Math.max(0, S.tape * px);
    if (pullH > 1) {
      const rg = g.createLinearGradient(ox - ribbonW / 2, 0, ox + ribbonW / 2, 0);
      rg.addColorStop(0, '#ffeb7a');
      rg.addColorStop(1, '#f3c12e');
      g.fillStyle = rg;
      g.fillRect(ox - ribbonW / 2, oy - pullH, ribbonW, pullH);
      g.strokeStyle = '#9c7311';
      g.lineWidth = 1.8;
      g.strokeRect(ox - ribbonW / 2, oy - pullH, ribbonW, pullH);
    }

    // Ticks & upright numbers
    g.font = `700 ${narrow ? 15 : 16}px ${FONT_STACK}`;
    g.textAlign = 'right';
    g.textBaseline = 'middle';
    for (let i = 0; i <= t.maxTick; i++) {
      const iy = oy - i * px;
      const major = i % 5 === 0 && i > 0;
      const lit = i > 0 && i <= Math.floor(S.tape + 0.04);
      const glow = V.tickGlow[i] || 0;

      g.strokeStyle = lit ? '#b83c18' : '#2c4245';
      g.lineWidth = major ? 2.4 : 1.5;
      const tw = major ? ribbonW * 0.48 : ribbonW * 0.28;
      g.beginPath();
      g.moveTo(ox + ribbonW / 2, iy);
      g.lineTo(ox + ribbonW / 2 - tw, iy);
      g.stroke();

      if (glow > 0.05) {
        g.fillStyle = `rgba(242, 118, 56, ${glow * 0.55})`;
        g.beginPath();
        g.arc(ox, iy, 6 + glow * 4, 0, Math.PI * 2);
        g.fill();
      }
      if (major) {
        g.fillStyle = lit ? '#a83412' : '#1f3436';
        g.fillText(String(i), ox - ribbonW / 2 - 6, iy);
      }
    }

    // Reel casing at bottom
    g.fillStyle = '#f5be28';
    roundRect(g, ox - ribbonW / 2 - 6, oy, ribbonW + 12, 22, 7);
    g.fill();
    g.strokeStyle = '#996d0d';
    g.lineWidth = 2;
    g.stroke();

    // Moving metal hook at top
    const hy = oy - pullH;
    const showPulse = S.phase === 'act' && !V.drag && !V.demo;
    if (showPulse) {
      const pulse = 0.5 + 0.5 * Math.sin(animTime * 4.5);
      g.fillStyle = `rgba(242, 162, 138, ${0.28 + pulse * 0.35})`;
      g.beginPath();
      g.arc(ox, hy - 4, 21 + pulse * 5, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = '#dfe5e7';
    roundRect(g, ox - ribbonW / 2 - 3, hy - 9, ribbonW + 6, 11, 4);
    g.fill();
    g.strokeStyle = '#536266';
    g.lineWidth = 1.8;
    g.stroke();
    if (showPulse) {
      g.fillStyle = '#1f555c';
      g.beginPath();
      g.moveTo(ox, hy - 22);
      g.lineTo(ox - 6, hy - 14);
      g.lineTo(ox + 6, hy - 14);
      g.closePath();
      g.fill();
    }

    // Count pill above box
    drawCountPill(L.obj.x + L.obj.w / 2, L.obj.y - 26, info);
    g.restore();
  }

  function drawCountPill(cx, cy, info) {
    let text = '';
    if (V.overshoot) {
      text = '拉過頭囉，拉回邊緣！';
    } else if (S.phase === 'result' && (S.step === 1 || S.step === 2)) {
      text = `${info.target} 英吋`;
    } else if (S.tape >= 0.9) {
      const n = Math.min(info.maxTick, Math.floor(S.tape + 0.04));
      if (n <= 4) {
        const nums = [];
        for (let i = 1; i <= n; i++) nums.push(i);
        text = `數一數：${nums.join('、')}`;
      } else {
        text = `數一數：1、2、3……${n}`;
      }
    } else if (S.phase === 'act') {
      text = S.step === 3 && info.key === 'wid' ? '量寬（10 英吋）' :
             S.step === 3 && info.key === 'hei' ? '量高（6 英吋）' : '';
      if (S.step === 3 && (info.key === 'wid' || info.key === 'hei')) {
        text = info.key === 'wid' ? '拖捲尺量寬' : '往上拉量高';
      }
    }
    if (!text) return;

    g.save();
    g.font = `700 ${narrow ? 15 : 16}px ${FONT_STACK}`;
    const tw = g.measureText(text).width;
    const pw = tw + 24;
    const ph = 30;
    const px = clamp(cx - pw / 2, 8, W - pw - 8);
    const py = clamp(cy - ph / 2, 8, H - ph - 8);

    roundRect(g, px, py, pw, ph, 15);
    g.fillStyle = V.overshoot ? '#fff0eb' : (S.phase === 'result' ? '#e6f5f7' : 'rgba(255,255,255,0.95)');
    g.fill();
    g.strokeStyle = V.overshoot ? '#db6b4b' : '#1f555c';
    g.lineWidth = 2;
    g.stroke();

    g.fillStyle = V.overshoot ? '#a83c1c' : '#1f3436';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, px + pw / 2, py + ph / 2 + 1);
    g.restore();
  }

  function drawSparkles() {
    V.sparkles.forEach((sp) => {
      const a = clamp(sp.life / sp.maxLife, 0, 1);
      g.save();
      g.translate(sp.x, sp.y);
      g.rotate(sp.rot);
      g.globalAlpha = a;
      g.fillStyle = sp.color;
      g.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? sp.size : sp.size * 0.42;
        const ang = (i * Math.PI) / 4;
        if (i === 0) g.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
        else g.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
      }
      g.closePath();
      g.fill();
      g.restore();
    });
  }

  function render() {
    g.save();
    if (V.shake > 0.01 && !reducedMotion) {
      g.translate((Math.random() - 0.5) * V.shake * 5, (Math.random() - 0.5) * V.shake * 4);
    }

    const L = getLayout();
    drawRoom(L);

    // Draw Nia & Grandma behind foreground objects
    const showArm = S.step === 2 && (S.phase === 'result' || V.armReveal > 0.05);
    const armLenPx = showArm ? (L.obj.x + L.obj.w - L.nia.x) * easeOutCubic(Math.min(1, S.phase === 'result' ? Math.max(V.armReveal, 1) : V.armReveal)) : 0;

    if (S.step === 1) {
      drawNia(L.nia.x, L.nia.footY, L.nia.scale, false, 0);
      drawGrandma(L.grandma.x, L.grandma.footY, L.grandma.scale);
      drawBusRackCard(L);
      drawPencil(L.obj.x, L.obj.y, L.obj.w, L.obj.h);
      drawTapeHorizontal(L);
    } else if (S.step === 2) {
      drawGrandma(L.grandma.x, L.grandma.footY, L.grandma.scale);
      drawNia(L.nia.x, L.nia.footY, L.nia.scale, showArm, armLenPx);
      drawBusRackCard(L);
      drawCardboardBox(L.obj.x, L.obj.y, L.obj.w, L.obj.h, '', false);
      drawTapeHorizontal(L);
    } else {
      // Step 3
      drawNia(L.nia.x, L.nia.footY, L.nia.scale, false, 0);
      drawGrandma(L.grandma.x, L.grandma.footY, L.grandma.scale);
      drawBusRackCard(L);

      if (S.activeDim === 'rack') {
        if (!S.boxOnRack) {
          const bounceY = V.boxBounce > 0 ? Math.sin(V.boxBounce * Math.PI) * 14 : 0;
          const cx = V.boxPos ? V.boxPos.x : L.obj.x + L.obj.w / 2;
          const cy = V.boxPos ? V.boxPos.y : L.obj.y + L.obj.h / 2 - bounceY;
          const sc = V.boxPos ? V.boxPos.scale : 1;
          const rot = V.boxPos ? V.boxPos.rot : 0;
          g.save();
          g.translate(cx, cy);
          g.rotate(rot);
          g.scale(sc, sc);
          drawCardboardBox(-L.obj.w / 2, -L.obj.h / 2, L.obj.w, L.obj.h, '', S.phase === 'act');
          g.restore();

          if (S.phase === 'act' && !V.drag && !V.demo) {
            // Subtle arrow cue toward rack
            const tipX = narrow ? W * 0.5 : (cx + L.card.shelfX + L.card.shelfW / 2) * 0.5;
            const tipY = narrow ? L.obj.y - 22 : (cy + L.card.shelfY + L.card.shelfH) * 0.5;
            g.save();
            g.fillStyle = '#1f555c';
            g.font = `700 15px ${FONT_STACK}`;
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            const labelW = g.measureText('拖上行李架 ↗').width + 20;
            roundRect(g, tipX - labelW / 2, tipY - 15, labelW, 30, 15);
            g.fillStyle = 'rgba(255,255,255,0.92)';
            g.fill();
            g.strokeStyle = '#1f555c';
            g.lineWidth = 2;
            g.stroke();
            g.fillStyle = '#1f555c';
            g.fillText('拖上行李架 ↗', tipX, tipY + 1);
            g.restore();
          }
        } else if (ctx.shot === 'poster') {
          // Cute coiled tape decoration on floor for the poster shot
          const tx = W * 0.5;
          const ty = H * 0.84;
          g.save();
          g.fillStyle = '#f5be28';
          roundRect(g, tx - 40, ty - 22, 34, 40, 10);
          g.fill();
          g.strokeStyle = '#996d0d';
          g.lineWidth = 2;
          g.stroke();
          g.fillStyle = '#ffea75';
          g.fillRect(tx - 6, ty - 14, 130, 26);
          g.strokeRect(tx - 6, ty - 14, 130, 26);
          g.fillStyle = '#1f3436';
          g.font = `700 15px ${FONT_STACK}`;
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          for (let k = 1; k <= 3; k++) {
            const kx = tx - 6 + k * 34;
            g.beginPath();
            g.moveTo(kx, ty - 14);
            g.lineTo(kx, ty - 2);
            g.stroke();
            g.fillText(String(k * 5), kx, ty + 4);
          }
          g.restore();
        }
      } else {
        drawCardboardBox(L.obj.x, L.obj.y, L.obj.w, L.obj.h, '', false);
        if (S.activeDim === 'hei') drawTapeVertical(L);
        else drawTapeHorizontal(L);
      }
    }

    drawSparkles();
    g.restore();
  }

  // Main animation tick driven strictly by ctx.onTick
  let lastNow = performance.now();
  const unsubTick = ctx.onTick(() => {
    if (destroyed) return;
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000));
    lastNow = now;
    animTime += dt;

    // Blink timers
    V.blinkT -= dt;
    if (V.blinkT <= 0) {
      V.blinkNow = 0.14;
      V.blinkT = 2.8 + Math.random() * 2.4;
    }
    if (V.blinkNow > 0) V.blinkNow = Math.max(0, V.blinkNow - dt);

    V.gBlinkT -= dt;
    if (V.gBlinkT <= 0) {
      V.gBlinkNow = 0.15;
      V.gBlinkT = 3.5 + Math.random() * 2.6;
    }
    if (V.gBlinkNow > 0) V.gBlinkNow = Math.max(0, V.gBlinkNow - dt);

    // Glow & bounce decay
    for (let i = 0; i < V.tickGlow.length; i++) {
      if (V.tickGlow[i] > 0) V.tickGlow[i] = Math.max(0, V.tickGlow[i] - dt * 2.2);
    }
    if (V.niaCheer > 0 && !(S.step === 3 && S.boxOnRack)) {
      V.niaCheer = Math.max(0, V.niaCheer - dt * 0.4);
    }
    if (V.boxBounce > 0) V.boxBounce = Math.max(0, V.boxBounce - dt * 2.8);
    if (V.shake > 0) V.shake = Math.max(0, V.shake - dt * 4);
    if (V.armReveal > 0 && V.armReveal < 1) V.armReveal = Math.min(1, V.armReveal + dt * 2.8);

    // Sparkles
    for (let i = V.sparkles.length - 1; i >= 0; i--) {
      const sp = V.sparkles[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 120 * dt;
      sp.rot += dt * 3;
      sp.life -= dt;
      if (sp.life <= 0) V.sparkles.splice(i, 1);
    }

    // Hold-to-snap during drag when resting cleanly on target
    if (V.drag && V.drag.kind === 'tape') {
      const info = getTargetInfo();
      if (Math.abs(S.tape - info.target) <= 0.35) {
        V.holdTimer += dt;
        if (V.holdTimer >= 0.48) {
          V.drag = null;
          canvas.classList.remove('is-dragging');
          finishCurrentTape(false);
        }
      } else {
        V.holdTimer = 0;
      }
    }

    // Demo animations
    if (V.demo) {
      if (V.demo.kind === 'tape') {
        if (!V.demo.done) {
          const next = Math.min(V.demo.target, S.tape + V.demo.speed * dt);
          setTapeValue(next, true);
          if (next >= V.demo.target - 0.01) {
            S.tape = V.demo.target;
            V.demo.done = true;
            V.demo.pause = 0.38;
          }
        } else {
          V.demo.pause -= dt;
          if (V.demo.pause <= 0) {
            const chain = V.demo.chain;
            V.demo = null;
            finishCurrentTape(false);
            if (chain && S.step === 3 && S.phase === 'act') {
              startDemo(true);
            }
          }
        }
      } else if (V.demo.kind === 'rack') {
        V.demo.t += dt;
        const p = clamp(V.demo.t / V.demo.dur, 0, 1);
        const e = easeOutCubic(p);
        V.boxPos = {
          x: lerp(V.demo.sx, V.demo.ex, e),
          y: lerp(V.demo.sy, V.demo.ey, e) - Math.sin(p * Math.PI) * 34,
          scale: lerp(1, 0.56, e),
          rot: Math.sin(p * Math.PI) * -0.08,
        };
        if (p >= 1) {
          V.demo = null;
          placeBoxOnRack(false);
        }
      }
    }

    render();
  });

  // Poster shot preset
  if (ctx.shot === 'poster') {
    S.step = 3;
    S.phase = 'result';
    S.guesses = { 1: '7', 2: 'arm', 3: 'fit' };
    S.measured = { len: BOX.len, wid: BOX.wid, hei: BOX.hei };
    S.activeDim = 'rack';
    S.boxOnRack = true;
    S.tape = 20;
    V.niaCheer = 1;
    // Static gentle twinkling stars for poster
    V.sparkles = [
      { x: W * 0.62, y: 74, vx: 0, vy: 0, life: 1, maxLife: 1, size: 10, color: '#ffd859', rot: 0.2 },
      { x: W * 0.48, y: 58, vx: 0, vy: 0, life: 1, maxLife: 1, size: 8, color: '#f2a28a', rot: 0.6 },
      { x: W * 0.72, y: 120, vx: 0, vy: 0, life: 1, maxLife: 1, size: 9, color: '#7cd1c4', rot: 0.1 },
    ];
  }

  updateUI();
  render();

  // Testing / automation hook
  (window.__labs ||= {})[LAB_ID] = {
    setStep(n) {
      setStep(n, false);
      render();
    },
    setParam(key, value) {
      if (key === 'phase' && (value === 'guess' || value === 'act' || value === 'result')) {
        S.phase = value;
      } else if (key === 'guess') {
        S.guesses[S.step] = value;
      } else if (key === 'tape') {
        setTapeValue(Number(value) || 0, false);
      } else if (key === 'measured' && value && typeof value === 'object') {
        S.measured = {
          len: Number(value.len) || 0,
          wid: Number(value.wid) || 0,
          hei: Number(value.hei) || 0,
        };
      } else if (key === 'boxOnRack') {
        S.boxOnRack = Boolean(value);
      } else if (key === 'dim' && (value === 'len' || value === 'wid' || value === 'hei' || value === 'rack')) {
        S.activeDim = value;
      }
      updateUI();
      render();
    },
    run() {
      if (S.phase === 'guess') {
        S.guesses[S.step] = STEPS[S.step].answer;
        S.phase = 'act';
        if (S.step === 3) S.activeDim = nextUnmeasuredDim();
        updateUI();
      }
      startDemo(true);
    },
    state() {
      return {
        step: S.step,
        phase: S.phase,
        guess: S.guesses[S.step],
        tape: Math.round(S.tape * 10) / 10,
        measured: { len: S.measured.len, wid: S.measured.wid, hei: S.measured.hei },
        boxOnRack: S.boxOnRack,
      };
    },
  };

  return {
    reset: resetAll,
    destroy() {
      destroyed = true;
      ro.disconnect();
      if (typeof unsubTick === 'function') unsubTick();
      if (window.__labs && window.__labs[LAB_ID]) {
        delete window.__labs[LAB_ID];
      }
    },
  };
}
