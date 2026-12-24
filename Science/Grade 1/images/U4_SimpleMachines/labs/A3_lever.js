export const css = ".lab{--bg:#ffffff;--bg-soft:#f4f8f8;--border:#d7e6e8;--ink:#1f3436;--ink-muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--bg-soft);border:1px solid var(--border);border-radius:var(--radius);color:var(--ink);font-family:var(--font);line-height:1.5;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1 1 auto;min-width:0}.lab .ck-ui-tab{min-height:44px;display:inline-flex;align-items:center;justify-content:center;flex:1 1 auto}.lab .ck-ui-icon{min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto}.lab-stage{width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#dff0f6;margin-bottom:10px;line-height:0}.lab-canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none}.lab-body{display:grid;grid-template-columns:1.15fr 0.85fr;gap:10px;align-items:stretch}.lab.is-narrow .lab-body{grid-template-columns:1fr}.lab-msg,.lab-ctrl{background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0}.lab-phase-badge{align-self:flex-start;padding:2px 10px;border-radius:999px;background:var(--primary-soft);color:var(--primary);font-size:13px;font-weight:700}.lab-phase-badge.is-result{background:#fdeae3;color:#9e472d}.lab-main-text{margin:0;font-size:17px;font-weight:700;color:var(--ink)}.lab-sub-text{margin:0;font-size:15px;color:var(--ink-muted)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.lab .ck-ui-choice{min-height:44px;flex:1 1 120px;display:inline-flex;align-items:center;justify-content:center;text-align:center}.lab.is-narrow .ck-ui-choice{flex:1 1 100%}.lab-quote{margin:4px 0 0;padding:8px 10px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;font-size:14px;color:var(--primary);font-weight:600}.lab-ctrl{justify-content:space-between}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-op-row{display:flex;flex-wrap:wrap;gap:6px}.lab .ck-ui-op{min-height:44px;flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center}.lab-effort{display:flex;align-items:center;gap:6px;padding:6px 10px;background:var(--bg-soft);border:1px solid var(--border);border-radius:10px;font-size:14px;color:var(--ink);font-weight:600}.lab-effort-hands{display:inline-flex;align-items:center;gap:2px;font-size:16px;line-height:1}.lab-effort-sep{display:inline-block;width:2px;height:18px;margin:0 3px;background:var(--accent);border-radius:2px}.lab-hand-off{opacity:0.22;filter:grayscale(1)}.lab-sec-wrap{display:flex;margin-top:2px}.lab .ck-ui-sec{min-height:44px;width:100%;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto;padding-top:4px}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;flex:1 1 0;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-tabs{flex-wrap:nowrap}.lab .ck-ui-tab{white-space:nowrap}.lab.is-narrow .ck-ui-tab{padding-left:4px;padding-right:4px;font-size:14px;min-width:0}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 翹翹板</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 撬石頭</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 天平</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"關閉聲音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" aria-label=\"翹翹板和槓桿互動場景\"></canvas></div><div class=\"lab-body\"><section class=\"lab-msg\" aria-live=\"polite\"><div class=\"lab-phase-badge\" data-role=\"badge\">先猜猜看</div><p class=\"lab-main-text\" data-role=\"headline\"></p><p class=\"lab-sub-text\" data-role=\"subline\" hidden></p><div class=\"lab-choices\" data-role=\"choices\"></div><p class=\"lab-quote\" data-role=\"quote\" hidden></p></section><section class=\"lab-ctrl\"><div class=\"lab-ops\" data-role=\"ops\" hidden></div><div class=\"lab-sec-wrap\" data-role=\"secWrap\" hidden><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></section></div></div>";
const LAB_ID = 'A3_lever';
const FONT_STACK = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';

const FULCRUM_MAP = {
  'near-rock': { t: 0.25, label: '靠近石頭', code: 1 },
  'middle':    { t: 0.50, label: '中間',     code: 2 },
  'near-hand': { t: 0.625, label: '靠近手',  code: 3 }
};
const FULCRUM_KEYS = ['near-rock', 'middle', 'near-hand'];

const STEP_COPY = {
  1: {
    question: '爸爸坐到另一端，萊恩會怎樣？',
    choices: ['⬆️ 被抬高', '⬇️ 往下掉', '😐 不會動'],
    correct: 0,
    tryHint: '把爸爸拖到右邊坐下，或按「示範」！',
    rightTitle: '猜對了！萊恩被抬高了！',
    wrongTitle: '沒關係！萊恩被抬高了！',
    finding: '一邊往下壓，另一邊就往上升。',
    quote: '課本說：支點另一側的力臂就會向上升起。'
  },
  2: {
    question: '支點放在哪裡，萊恩最容易把石頭撬起來？',
    choices: ['🪨 靠近石頭', '⚖️ 正中間', '✋ 靠近手'],
    correct: 0,
    tryHint: '拖動支點換位置，再按「往下壓」！',
    failHint: '好重喔，壓不動！把支點移近石頭。',
    midHint: '用力撬起來了！移近石頭再試試。',
    rightTitle: '猜對了！支點靠近石頭最省力！',
    wrongTitle: '試出來了！支點靠近石頭最省力！',
    finding: '長長的力臂讓撬東西變輕鬆。',
    quote: '課本說：槓桿能讓人更容易提起重物或把東西撬開。'
  },
  3: {
    question: '要讓天平平衡，右邊要放多少？',
    choices: ['🍎 和南瓜一樣重', '🍎 一顆就好', '🍎 越多越好'],
    correct: 0,
    tryHint: '把蘋果拖進右邊盤子，或按「示範」！',
    lowHint: '再加幾顆蘋果，看看天平變化！',
    highHint: '右邊太重了！拖一些蘋果回桌上。',
    rightTitle: '猜對了！兩邊一樣重就平衡！',
    wrongTitle: '試出來了！兩邊一樣重就平衡！',
    finding: '天平也是一種槓桿，像翹翹板一樣。',
    quote: '課本說：兩端物品重量相同時，就會在支點上維持平衡。'
  }
};

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function round3(v) {
  const r = Math.round(v * 1000) / 1000;
  return r === 0 ? 0 : r;
}

function normalizeFulcrum(val) {
  if (val === 1 || val === '1' || val === 'rock' || val === 'near-rock' || val === '靠近石頭') return 'near-rock';
  if (val === 2 || val === '2' || val === 'mid' || val === 'middle' || val === 'center' || val === '中間' || val === '正中間') return 'middle';
  if (val === 3 || val === '3' || val === 'hand' || val === 'near-hand' || val === '靠近手') return 'near-hand';
  return null;
}

function calcEffortHands(pos) {
  const t = FULCRUM_MAP[pos].t;
  // Rock weight is 3 hand-units; arm ratio gives exact 1, 3, 5
  return Math.round(3 * (t / (1 - t)));
}

export function mount(root, ctx = {}) {
  const labEl = root.querySelector('.lab');
  const canvas = root.querySelector('.lab-canvas');
  const c = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-role="mute"]');
  const badgeEl = root.querySelector('[data-role="badge"]');
  const headlineEl = root.querySelector('[data-role="headline"]');
  const sublineEl = root.querySelector('[data-role="subline"]');
  const choicesEl = root.querySelector('[data-role="choices"]');
  const quoteEl = root.querySelector('[data-role="quote"]');
  const opsEl = root.querySelector('[data-role="ops"]');
  const secWrapEl = root.querySelector('[data-role="secWrap"]');
  const retryBtn = root.querySelector('[data-role="retry"]');
  const prevBtn = root.querySelector('[data-role="prev"]');
  const nextBtn = root.querySelector('[data-role="next"]');

  const signal = ctx.signal;
  const reducedMotionMq = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reducedMotion = reducedMotionMq ? reducedMotionMq.matches : false;

  // Dimensions
  let w = 640;
  let h = 400;
  let dpr = 1;

  // Audio state & lightweight Web Audio synth
  let localMuted = false;
  let localAudioCtx = null;

  function isMuted() {
    if (localMuted) return true;
    if (ctx.audio) {
      if (typeof ctx.audio.isMuted === 'function') return Boolean(ctx.audio.isMuted());
      if (typeof ctx.audio.muted === 'boolean') return ctx.audio.muted;
    }
    return false;
  }

  function getAudioCtx() {
    if (ctx.audio && (ctx.audio.context || ctx.audio.ctx)) {
      return ctx.audio.context || ctx.audio.ctx;
    }
    if (!localAudioCtx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try { localAudioCtx = new AC(); } catch { return null; }
      }
    }
    if (localAudioCtx && localAudioCtx.state === 'suspended') {
      try { localAudioCtx.resume(); } catch {}
    }
    return localAudioCtx;
  }

  function playTone(f0, f1, dur, type = 'sine', gain = 0.08, delay = 0) {
    if (isMuted()) return;
    try {
      const ac = getAudioCtx();
      if (!ac) return;
      const t0 = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f0, t0);
      if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch {}
  }

  function sfx(name) {
    if (isMuted()) return;
    if (name === 'pop') playTone(430, 760, 0.09, 'sine', 0.08);
    else if (name === 'click') playTone(560, 620, 0.05, 'triangle', 0.05);
    else if (name === 'thud') playTone(170, 62, 0.12, 'triangle', 0.12);
    else if (name === 'creak') playTone(210, 265, 0.14, 'sawtooth', 0.03);
    else if (name === 'strain') {
      playTone(230, 175, 0.12, 'triangle', 0.09, 0);
      playTone(175, 130, 0.14, 'triangle', 0.08, 0.12);
    } else if (name === 'roll') {
      playTone(130, 95, 0.08, 'triangle', 0.06, 0.02);
      playTone(115, 82, 0.09, 'triangle', 0.05, 0.12);
    } else if (name === 'chime') {
      playTone(523, 523, 0.18, 'sine', 0.08, 0);
      playTone(659, 659, 0.18, 'sine', 0.08, 0.09);
      playTone(784, 784, 0.28, 'sine', 0.09, 0.18);
    }
  }

  function syncMuteUI() {
    const m = isMuted();
    muteBtn.textContent = m ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '關閉聲音');
    muteBtn.setAttribute('aria-pressed', m ? 'true' : 'false');
  }

  // Lab State
  let step = 1;
  let phases = { 1: 'guess', 2: 'guess', 3: 'guess' };
  let guesses = { 1: null, 2: null, 3: null };

  // Step 1: Seesaw
  let dadSeated = false;
  let tilt1 = -0.3;
  let tilt1Vel = 0;

  // Step 2: Prying Rock
  let fulcrumPos = 'middle';
  let fulcrumVisualT = FULCRUM_MAP.middle.t;
  let step2Pressed = false;
  let step2AttemptMsg = null; // null | 'fail' | 'mid'
  let tilt2 = -0.22;
  let tilt2Vel = 0;
  let rockLift = 0;
  let rockRoll = 0;
  let rockAngle = 0;
  let strainTimer = 0;

  // Step 3: Balance Scale
  const appleObjs = Array.from({ length: 6 }, (_, i) => ({ id: i, inPan: false }));
  let tilt3 = -0.272;
  let tilt3Vel = 0;
  let prevBalanced = false;

  // Ambient & FX
  let elapsed = 0;
  let lastNow = typeof performance !== 'undefined' ? performance.now() : 0;
  let sparkles = [];
  let dustPuffs = [];
  let demo = null; // { step, stage, timer, target }

  // Dragging
  let drag = null;
  // { kind: 'dad'|'fulcrum'|'apple', appleId?, px, py, startX, startY, moved, pointerId }

  // --- Geometry helpers ---
  function getStep1Geo() {
    const gy = h * 0.78;
    const fx = w * 0.44;
    const halfL = Math.min(w * 0.30, h * 0.34);
    const pT = clamp(h * 0.032, 10, 14);
    const maxTilt = 0.34;
    const fH = Math.min(h * 0.16, halfL * Math.sin(maxTilt) + pT * 0.55);
    const actualMaxTilt = Math.min(maxTilt, Math.asin(clamp((fH - pT * 0.5) / halfL, 0.1, 0.9)));
    const fy = gy - fH;
    const seatDist = halfL * 0.78;
    const dadStandX = Math.min(w - 30, fx + halfL + Math.max(36, w * 0.085));
    return { gy, fx, fy, fH, halfL, pT, maxTilt: actualMaxTilt, seatDist, dadStandX };
  }

  function getStep2Geo() {
    const gy = h * 0.78;
    const xL = w * 0.22;
    const xR = w * 0.80;
    const span = xR - xL;
    const pT = clamp(h * 0.028, 9, 12);
    const fH = Math.min(h * 0.145, 50);
    const fy = gy - fH;
    const xF = xL + span * fulcrumVisualT;
    const leftLen = xF - xL + 16;
    const rightLen = xR - xF + 12;
    const maxLeft = Math.min(0.28, Math.asin(clamp((fH - pT * 0.5) / leftLen, 0.1, 0.88)));
    const maxRight = Math.min(0.28, Math.asin(clamp((fH - pT * 0.5) / rightLen, 0.1, 0.88)));
    const rockR = clamp(Math.min(w * 0.078, h * 0.115), 24, 52);
    return { gy, xL, xR, span, xF, fy, fH, pT, maxLeft, maxRight, rockR };
  }

  function getStep3Geo() {
    const ty = h * 0.72;
    const sx = w * 0.50;
    const py = h * 0.28;
    const bL = Math.min(w * 0.30, h * 0.34);
    const cordL = Math.min(h * 0.22, 92);
    const panW = Math.min(w * 0.142, 58);
    const panD = clamp(h * 0.04, 12, 18);
    const appR = clamp(w * 0.036, 13.5, 20);
    const perApple = 0.068;
    const maxTilt = perApple * 4;
    const slots = [];
    const slotY = ty + (h - ty) * 0.57;
    const slotGap = Math.min((w - 50) / 5, appR * 3.15);
    const startX = sx - slotGap * 2.5;
    for (let i = 0; i < 6; i++) {
      slots.push({ x: startX + i * slotGap, y: slotY });
    }
    return { ty, sx, py, bL, cordL, panW, panD, appR, perApple, maxTilt, slots };
  }

  function getApplesCount() {
    let n = 0;
    for (let i = 0; i < appleObjs.length; i++) if (appleObjs[i].inPan) n++;
    return n;
  }

  function getTiltTarget(s) {
    if (s === 1) {
      const g = getStep1Geo();
      // Ryan weight 25, Dad weight 70, equal lever arms
      const net = dadSeated ? (70 - 25) : -25;
      return clamp((net / 25) * g.maxTilt, -g.maxTilt, g.maxTilt);
    }
    if (s === 2) {
      const g = getStep2Geo();
      if (!step2Pressed) return -g.maxLeft;
      const hands = calcEffortHands(fulcrumPos);
      if (hands > 3) return -g.maxLeft + 0.035; // barely nudges
      return hands === 1 ? g.maxRight : g.maxRight * 0.78;
    }
    const g = getStep3Geo();
    const diff = getApplesCount() - 4;
    return clamp(diff * g.perApple, -g.maxTilt, g.maxTilt);
  }

  function getActiveTilt() {
    return step === 1 ? tilt1 : step === 2 ? tilt2 : tilt3;
  }

  function spawnSparkles(cx, cy, count = 12) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const sp = 35 + Math.random() * 65;
      sparkles.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 20,
        life: 0,
        maxLife: 0.6 + Math.random() * 0.35,
        size: 4 + Math.random() * 5,
        color: i % 2 === 0 ? '#ffd86b' : '#fff7d4'
      });
    }
  }

  function spawnDust(cx, cy, dir = -1, count = 5) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      dustPuffs.push({
        x: cx + (Math.random() - 0.5) * 14,
        y: cy - Math.random() * 8,
        vx: dir * (18 + Math.random() * 32),
        vy: -12 - Math.random() * 20,
        r: 4 + Math.random() * 6,
        life: 0,
        maxLife: 0.5 + Math.random() * 0.25
      });
    }
  }

  // --- UI Rendering ---
  function renderUI() {
    const phase = phases[step];
    const copy = STEP_COPY[step];

    tabBtns.forEach((btn) => {
      const bs = Number(btn.dataset.step);
      const act = bs === step;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', act ? 'true' : 'false');
    });

    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;

    // Message card
    if (phase === 'guess') {
      badgeEl.textContent = '先猜猜看';
      badgeEl.classList.remove('is-result');
      headlineEl.textContent = copy.question;
      sublineEl.hidden = true;
      quoteEl.hidden = true;
    } else if (phase === 'try') {
      badgeEl.textContent = '動手試試看';
      badgeEl.classList.remove('is-result');
      headlineEl.textContent = copy.question;
      let hint = copy.tryHint;
      if (step === 2) {
        if (step2AttemptMsg === 'fail') hint = copy.failHint;
        else if (step2AttemptMsg === 'mid') hint = copy.midHint;
      } else if (step === 3) {
        const n = getApplesCount();
        if (n > 4) hint = copy.highHint;
        else if (n > 0) hint = copy.lowHint;
      }
      sublineEl.textContent = hint;
      sublineEl.hidden = false;
      quoteEl.hidden = true;
    } else {
      badgeEl.textContent = '看結果';
      badgeEl.classList.add('is-result');
      const isRight = guesses[step] === copy.correct;
      if (step === 1 && !dadSeated) {
        headlineEl.textContent = '爸爸起身，萊恩落回地面了！';
      } else if (step === 3 && getApplesCount() !== 4) {
        const n = getApplesCount();
        headlineEl.textContent = n > 4 ? copy.highHint : copy.lowHint;
      } else {
        headlineEl.textContent = isRight ? copy.rightTitle : copy.wrongTitle;
      }
      sublineEl.textContent = copy.finding;
      sublineEl.hidden = false;
      quoteEl.textContent = copy.quote;
      quoteEl.hidden = false;
    }

    // Choice buttons
    choicesEl.innerHTML = '';
    copy.choices.forEach((label, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (guesses[step] === idx ? ' is-selected' : '');
      btn.textContent = label;
      btn.dataset.choice = String(idx);
      btn.addEventListener('click', () => {
        sfx('click');
        guesses[step] = idx;
        if (phases[step] === 'guess') {
          phases[step] = 'try';
        }
        renderUI();
      }, { signal });
      choicesEl.appendChild(btn);
    });

    // Control card (hidden before guessing!)
    const showControls = phase !== 'guess';
    opsEl.hidden = !showControls;
    secWrapEl.hidden = !showControls;
    opsEl.innerHTML = '';

    if (showControls) {
      if (step === 1) {
        const row = document.createElement('div');
        row.className = 'lab-op-row';
        const demoBtn = makeOpBtn('示範', () => startDemo());
        const sitBtn = makeOpBtn(dadSeated ? '爸爸站起' : '爸爸坐下', () => toggleDadSeated(), dadSeated);
        row.appendChild(demoBtn);
        row.appendChild(sitBtn);
        opsEl.appendChild(row);
      } else if (step === 2) {
        const hands = calcEffortHands(fulcrumPos);
        const meter = document.createElement('div');
        meter.className = 'lab-effort';
        const txt = document.createElement('span');
        txt.textContent = `需要力氣`;
        const icons = document.createElement('span');
        icons.className = 'lab-effort-hands';
        for (let i = 1; i <= 5; i++) {
          const sp = document.createElement('span');
          sp.textContent = '✋';
          if (i > hands) sp.className = 'lab-hand-off';
          icons.appendChild(sp);
          if (i === 3) {
            const sep = document.createElement('span');
            sep.className = 'lab-effort-sep';
            sep.title = '萊恩最多 3 隻';
            icons.appendChild(sep);
          }
        }
        const num = document.createElement('span');
        num.textContent = `${hands} 隻`;
        meter.appendChild(txt);
        meter.appendChild(icons);
        meter.appendChild(num);
        opsEl.appendChild(meter);

        const row1 = document.createElement('div');
        row1.className = 'lab-op-row';
        row1.appendChild(makeOpBtn('示範', () => startDemo()));
        row1.appendChild(makeOpBtn('往下壓', () => pressLever(), step2Pressed));
        opsEl.appendChild(row1);

        const row2 = document.createElement('div');
        row2.className = 'lab-op-row';
        FULCRUM_KEYS.forEach((k) => {
          row2.appendChild(makeOpBtn(FULCRUM_MAP[k].label, () => setFulcrum(k, true), fulcrumPos === k));
        });
        opsEl.appendChild(row2);
      } else if (step === 3) {
        const row = document.createElement('div');
        row.className = 'lab-op-row';
        row.appendChild(makeOpBtn('示範', () => startDemo()));
        const addBtn = makeOpBtn('放蘋果 ＋', () => adjustApples(1));
        const remBtn = makeOpBtn('拿走 －', () => adjustApples(-1));
        addBtn.disabled = getApplesCount() >= 6;
        remBtn.disabled = getApplesCount() <= 0;
        row.appendChild(addBtn);
        row.appendChild(remBtn);
        opsEl.appendChild(row);
      }
    }

    syncMuteUI();
  }

  function makeOpBtn(label, onClick, isOn = false) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ck-ui-op' + (isOn ? ' is-on' : '');
    btn.textContent = label;
    btn.addEventListener('click', onClick, { signal });
    return btn;
  }

  // --- Actions ---
  function toggleDadSeated(forceVal) {
    const next = typeof forceVal === 'boolean' ? forceVal : !dadSeated;
    dadSeated = next;
    const g = getStep1Geo();
    if (dadSeated) {
      sfx('pop');
      phases[1] = 'result';
      spawnSparkles(g.fx - g.seatDist, g.fy - 60, 12);
    } else {
      sfx('thud');
    }
    renderUI();
  }

  function setFulcrum(pos, userAction = false) {
    const key = normalizeFulcrum(pos);
    if (!key) return;
    fulcrumPos = key;
    step2Pressed = false;
    step2AttemptMsg = null;
    rockLift = 0;
    rockRoll = 0;
    rockAngle = 0;
    strainTimer = 0;
    if (userAction) sfx('pop');
    renderUI();
  }

  function pressLever() {
    step2Pressed = true;
    const hands = calcEffortHands(fulcrumPos);
    const g = getStep2Geo();
    if (hands > 3) {
      step2AttemptMsg = 'fail';
      strainTimer = 0.7;
      sfx('strain');
    } else if (hands === 3) {
      step2AttemptMsg = 'mid';
      sfx('creak');
      spawnDust(g.xL, g.gy, -1, 5);
    } else {
      step2AttemptMsg = null;
      phases[2] = 'result';
      sfx('chime');
      spawnDust(g.xL, g.gy, -1, 7);
      spawnSparkles(g.xL - 10, g.gy - g.rockR - 14, 14);
    }
    renderUI();
  }

  function adjustApples(delta) {
    const n = getApplesCount();
    const target = clamp(n + delta, 0, 6);
    if (target === n) return;
    if (delta > 0) {
      const slot = appleObjs.find((a) => !a.inPan);
      if (slot) slot.inPan = true;
      sfx('pop');
    } else {
      for (let i = appleObjs.length - 1; i >= 0; i--) {
        if (appleObjs[i].inPan) {
          appleObjs[i].inPan = false;
          break;
        }
      }
      sfx('thud');
    }
    onApplesChanged();
  }

  function setApplesExact(n) {
    const target = clamp(Math.round(Number(n) || 0), 0, 6);
    for (let i = 0; i < 6; i++) {
      appleObjs[i].inPan = i < target;
    }
  }

  function onApplesChanged() {
    const n = getApplesCount();
    const bal = n === 4;
    if (bal && !prevBalanced) {
      phases[3] = 'result';
      const g = getStep3Geo();
      sfx('chime');
      spawnSparkles(g.sx, g.py - 18, 14);
    }
    prevBalanced = bal;
    renderUI();
  }

  function startDemo() {
    if (phases[step] === 'guess') return;
    demo = { step, stage: 0, timer: 0 };
    if (step === 1) {
      if (dadSeated) {
        dadSeated = false;
        sfx('thud');
        demo.stage = 0; // stand up briefly, then sit
        renderUI();
      } else {
        demo.stage = 1; // sit right away
        demo.timer = 0.08;
      }
    } else if (step === 2) {
      step2Pressed = false;
      step2AttemptMsg = null;
      rockLift = 0;
      rockRoll = 0;
      rockAngle = 0;
      fulcrumPos = 'near-rock';
      sfx('creak');
      renderUI();
    } else if (step === 3) {
      if (getApplesCount() === 4) {
        const g = getStep3Geo();
        sfx('chime');
        spawnSparkles(g.sx, g.py - 18, 14);
        demo = null;
        return;
      }
    }
  }

  function resetStep(s) {
    demo = null;
    drag = null;
    sparkles = [];
    dustPuffs = [];
    phases[s] = 'guess';
    guesses[s] = null;
    if (s === 1) {
      dadSeated = false;
      tilt1 = getTiltTarget(1);
      tilt1Vel = 0;
    } else if (s === 2) {
      fulcrumPos = 'middle';
      fulcrumVisualT = FULCRUM_MAP.middle.t;
      step2Pressed = false;
      step2AttemptMsg = null;
      rockLift = 0;
      rockRoll = 0;
      rockAngle = 0;
      strainTimer = 0;
      tilt2 = getTiltTarget(2);
      tilt2Vel = 0;
    } else if (s === 3) {
      setApplesExact(0);
      prevBalanced = false;
      tilt3 = getTiltTarget(3);
      tilt3Vel = 0;
    }
    if (s === step) renderUI();
  }

  function setStep(n) {
    const target = clamp(Math.round(Number(n) || 1), 1, 3);
    demo = null;
    drag = null;
    step = target;
    renderUI();
    draw();
  }

  // --- Drawing Helpers ---
  function drawPill(x, y, text, opts = {}) {
    const fontSize = Math.max(15, opts.fontSize || 15);
    c.save();
    c.font = `700 ${fontSize}px ${FONT_STACK}`;
    const padX = opts.padX ?? 9;
    const tw = c.measureText(text).width;
    const bw = tw + padX * 2;
    const bh = fontSize + 10;
    const rx = clamp(x - bw / 2, 4, w - bw - 4);
    const ry = clamp(y - bh / 2, 4, h - bh - 4);
    const r = bh / 2;

    c.shadowColor = 'rgba(31, 52, 54, 0.16)';
    c.shadowBlur = 6;
    c.shadowOffsetY = 2;
    c.fillStyle = opts.bg || 'rgba(255, 255, 255, 0.94)';
    roundRectPath(rx, ry, bw, bh, r);
    c.fill();
    c.shadowColor = 'transparent';
    c.lineWidth = opts.borderW || 1.5;
    c.strokeStyle = opts.border || '#1f555c';
    c.stroke();

    c.fillStyle = opts.fg || '#1f3436';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(text, rx + bw / 2, ry + bh / 2 + 0.5);
    c.restore();
  }

  function roundRectPath(x, y, rw, rh, r) {
    const rr = Math.min(r, rw / 2, rh / 2);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.arcTo(x + rw, y, x + rw, y + rh, rr);
    c.arcTo(x + rw, y + rh, x, y + rh, rr);
    c.arcTo(x, y + rh, x, y, rr);
    c.arcTo(x, y, x + rw, y, rr);
    c.closePath();
  }

  function drawCloud(x, y, s) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.fillStyle = 'rgba(255,255,255,0.9)';
    c.beginPath();
    c.arc(-22, 4, 15, 0, Math.PI * 2);
    c.arc(-4, -5, 20, 0, Math.PI * 2);
    c.arc(18, 2, 16, 0, Math.PI * 2);
    c.arc(32, 8, 10, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(205,228,238,0.45)';
    c.beginPath();
    c.ellipse(3, 10, 34, 6, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawFarmBackground(gy) {
    // Sky gradient
    const sky = c.createLinearGradient(0, 0, 0, gy);
    sky.addColorStop(0, '#c8e7f4');
    sky.addColorStop(0.62, '#e6f4f7');
    sky.addColorStop(1, '#faf5e4');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, gy + 4);

    // Sun
    const sunX = w * 0.13;
    const sunY = h * 0.16;
    const sunGlow = c.createRadialGradient(sunX, sunY, 6, sunX, sunY, 54);
    sunGlow.addColorStop(0, 'rgba(255, 232, 153, 0.92)');
    sunGlow.addColorStop(0.45, 'rgba(255, 238, 178, 0.4)');
    sunGlow.addColorStop(1, 'rgba(255, 238, 178, 0)');
    c.fillStyle = sunGlow;
    c.beginPath();
    c.arc(sunX, sunY, 54, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ffe285';
    c.beginPath();
    c.arc(sunX, sunY, 18, 0, Math.PI * 2);
    c.fill();

    // Drifting clouds
    const drift1 = ((elapsed * 9) % (w + 160)) - 80;
    const drift2 = ((elapsed * 6 + w * 0.55) % (w + 180)) - 90;
    drawCloud(drift1, h * 0.15, clamp(w / 700, 0.72, 1.05));
    drawCloud(drift2, h * 0.24, clamp(w / 820, 0.62, 0.9));

    // Distant rolling hills
    c.fillStyle = '#c1dbab';
    c.beginPath();
    c.moveTo(0, gy);
    c.quadraticCurveTo(w * 0.28, gy - h * 0.28, w * 0.56, gy - h * 0.12);
    c.quadraticCurveTo(w * 0.82, gy - h * 0.26, w, gy - h * 0.14);
    c.lineTo(w, gy);
    c.closePath();
    c.fill();

    c.fillStyle = '#a8cb89';
    c.beginPath();
    c.moveTo(0, gy);
    c.quadraticCurveTo(w * 0.2, gy - h * 0.15, w * 0.5, gy - h * 0.08);
    c.quadraticCurveTo(w * 0.78, gy - h * 0.17, w, gy - h * 0.06);
    c.lineTo(w, gy);
    c.closePath();
    c.fill();

    // Soft distant red wooden barn (left-back)
    const bx = w * 0.10;
    const bw = clamp(w * 0.16, 68, 120);
    const bh = bw * 0.62;
    const by = gy - h * 0.07;
    c.save();
    c.globalAlpha = 0.88;
    // Wall
    c.fillStyle = '#c9715e';
    c.fillRect(bx, by - bh, bw, bh);
    // Roof
    c.fillStyle = '#8b4a3d';
    c.beginPath();
    c.moveTo(bx - bw * 0.09, by - bh + 2);
    c.lineTo(bx + bw * 0.18, by - bh - bw * 0.24);
    c.lineTo(bx + bw * 0.5, by - bh - bw * 0.34);
    c.lineTo(bx + bw * 0.82, by - bh - bw * 0.24);
    c.lineTo(bx + bw * 1.09, by - bh + 2);
    c.closePath();
    c.fill();
    // Cream trim & door
    c.strokeStyle = '#f8ede3';
    c.lineWidth = 2;
    c.strokeRect(bx + bw * 0.32, by - bh * 0.56, bw * 0.36, bh * 0.56);
    c.beginPath();
    c.moveTo(bx + bw * 0.32, by - bh * 0.56);
    c.lineTo(bx + bw * 0.68, by);
    c.moveTo(bx + bw * 0.68, by - bh * 0.56);
    c.lineTo(bx + bw * 0.32, by);
    c.stroke();
    c.fillStyle = '#6f4b3e';
    c.fillRect(bx + bw * 0.40, by - bh * 0.84, bw * 0.20, bh * 0.18);
    c.strokeRect(bx + bw * 0.40, by - bh * 0.84, bw * 0.20, bh * 0.18);
    c.restore();

    // Soft apple orchard trees (right-back)
    drawOrchardTree(w * 0.82, gy - h * 0.05, clamp(w * 0.075, 32, 56));
    drawOrchardTree(w * 0.93, gy - h * 0.03, clamp(w * 0.06, 26, 44));

    // Wooden fence
    const fenceY = gy - h * 0.055;
    c.save();
    c.fillStyle = '#c8a378';
    c.fillRect(0, fenceY - 8, w, 5);
    c.fillRect(0, fenceY - 21, w, 5);
    const postStep = clamp(w / 11, 38, 66);
    for (let px = postStep * 0.4; px < w; px += postStep) {
      c.fillStyle = '#bc9266';
      c.fillRect(px - 3, fenceY - 28, 6, 32);
    }
    c.restore();

    // Foreground grass meadow
    const grass = c.createLinearGradient(0, gy - 8, 0, h);
    grass.addColorStop(0, '#90c268');
    grass.addColorStop(0.55, '#7db252');
    grass.addColorStop(1, '#689d41');
    c.fillStyle = grass;
    c.fillRect(0, gy - 6, w, h - gy + 8);

    // Subtle dirt path under apparatus
    c.fillStyle = 'rgba(202, 168, 120, 0.5)';
    c.beginPath();
    c.ellipse(w * 0.48, gy + 4, w * 0.34, 11, 0, 0, Math.PI * 2);
    c.fill();

    // Gentle swaying grass tufts & tiny flowers
    const sway = Math.sin(elapsed * 2.1) * 2.4;
    c.strokeStyle = '#5c8f36';
    c.lineWidth = 2;
    c.lineCap = 'round';
    const tufts = [0.06, 0.16, 0.33, 0.67, 0.79, 0.91];
    tufts.forEach((tf, i) => {
      const tx = w * tf;
      const ty = gy + 12 + (i % 3) * 14;
      const s = sway * (i % 2 === 0 ? 1 : -0.8);
      c.beginPath();
      c.moveTo(tx, ty);
      c.quadraticCurveTo(tx + s, ty - 7, tx - 4 + s, ty - 11);
      c.moveTo(tx, ty);
      c.quadraticCurveTo(tx + s, ty - 8, tx + 4 + s, ty - 12);
      c.stroke();
      if (i % 2 === 1) {
        c.fillStyle = i === 1 ? '#fff7d6' : '#ffe0db';
        c.beginPath();
        c.arc(tx + 7, ty - 6, 3.2, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#f2b84b';
        c.beginPath();
        c.arc(tx + 7, ty - 6, 1.3, 0, Math.PI * 2);
        c.fill();
      }
    });
  }

  function drawOrchardTree(x, baseY, r) {
    c.save();
    c.globalAlpha = 0.85;
    c.fillStyle = '#8b6542';
    c.fillRect(x - r * 0.14, baseY - r * 1.1, r * 0.28, r * 1.15);
    c.fillStyle = '#73ab5e';
    c.beginPath();
    c.arc(x, baseY - r * 1.45, r * 0.85, 0, Math.PI * 2);
    c.arc(x - r * 0.55, baseY - r * 1.15, r * 0.58, 0, Math.PI * 2);
    c.arc(x + r * 0.55, baseY - r * 1.18, r * 0.6, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#8ec275';
    c.beginPath();
    c.arc(x - r * 0.2, baseY - r * 1.65, r * 0.45, 0, Math.PI * 2);
    c.fill();
    // Tiny apples
    c.fillStyle = '#df6858';
    [[-0.35, -1.2], [0.28, -1.42], [0.05, -0.95], [0.46, -1.05]].forEach(([dx, dy]) => {
      c.beginPath();
      c.arc(x + r * dx, baseY + r * dy, Math.max(3, r * 0.11), 0, Math.PI * 2);
      c.fill();
    });
    c.restore();
  }

  function drawWoodFulcrum(x, gy, fH, halfBase, isDragging = false) {
    c.save();
    if (isDragging) {
      c.translate(x, gy - 4);
      c.scale(1.07, 1.07);
      c.translate(-x, -gy);
    }
    // Shadow
    c.fillStyle = 'rgba(42, 34, 22, 0.24)';
    c.beginPath();
    c.ellipse(x, gy + 2, halfBase * 1.12, 6, 0, 0, Math.PI * 2);
    c.fill();

    // Wooden triangle block
    const grad = c.createLinearGradient(x - halfBase, gy - fH, x + halfBase, gy);
    grad.addColorStop(0, '#c8925a');
    grad.addColorStop(0.55, '#a8703b');
    grad.addColorStop(1, '#855528');
    c.fillStyle = grad;
    c.strokeStyle = '#5c3a1d';
    c.lineWidth = 2.2;
    c.lineJoin = 'round';
    c.beginPath();
    c.moveTo(x, gy - fH);
    c.lineTo(x + halfBase, gy);
    c.lineTo(x - halfBase, gy);
    c.closePath();
    c.fill();
    c.stroke();

    // Highlight edge
    c.strokeStyle = 'rgba(255, 228, 190, 0.45)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x - 1, gy - fH + 5);
    c.lineTo(x - halfBase + 7, gy - 4);
    c.stroke();

    // Wood grain lines
    c.strokeStyle = 'rgba(84, 50, 22, 0.25)';
    c.lineWidth = 1.3;
    c.beginPath();
    c.moveTo(x - halfBase * 0.42, gy - fH * 0.36);
    c.lineTo(x + halfBase * 0.45, gy - fH * 0.36);
    c.moveTo(x - halfBase * 0.65, gy - fH * 0.16);
    c.lineTo(x + halfBase * 0.62, gy - fH * 0.16);
    c.stroke();

    // Pivot pin at apex
    c.fillStyle = '#e5e9ea';
    c.strokeStyle = '#4f5d60';
    c.lineWidth = 1.8;
    c.beginPath();
    c.arc(x, gy - fH, 5, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.restore();
  }

  function isBlinking(offset = 0) {
    const t = (elapsed + offset) % 3.8;
    return t > 3.62;
  }

  // Cute chibi Ryan (brown hair, green tee, blue overalls)
  function drawRyan(x, y, s, opts = {}) {
    const mode = opts.mode || 'sit'; // 'sit' | 'push'
    const mood = opts.mood || 'normal'; // 'normal' | 'happy' | 'strain'
    const bob = mood === 'happy' ? Math.sin(elapsed * 8) * 2.5 : Math.sin(elapsed * 2.4) * 1.2;
    const shake = mood === 'strain' && strainTimer > 0 && !reducedMotion
      ? Math.sin(elapsed * 48) * 2.2 : 0;

    c.save();
    c.translate(x + shake, y + bob);
    c.scale(s, s);

    if (mode === 'sit') {
      // Legs sitting forward (facing right)
      c.fillStyle = '#4a73a8';
      c.strokeStyle = '#2d4668';
      c.lineWidth = 1.8;
      roundRectPath(-2, -14, 24, 10, 5);
      c.fill();
      c.stroke();
      // Shoe
      c.fillStyle = '#c44d3a';
      c.beginPath();
      c.ellipse(23, -8, 8, 5, 0.15, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    } else {
      // Standing pushing pose (facing left)
      c.strokeStyle = '#2d4668';
      c.lineWidth = 1.8;
      c.fillStyle = '#4a73a8';
      roundRectPath(-14, -22, 10, 20, 4);
      c.fill();
      c.stroke();
      roundRectPath(2, -22, 10, 20, 4);
      c.fill();
      c.stroke();
      // Shoes
      c.fillStyle = '#c44d3a';
      c.beginPath();
      c.ellipse(-12, -2, 8, 4.8, 0, 0, Math.PI * 2);
      c.ellipse(4, -2, 8, 4.8, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    }

    const lean = mode === 'push' ? (mood === 'strain' ? -0.22 : -0.1) : 0;
    c.save();
    c.translate(0, mode === 'sit' ? -12 : -20);
    c.rotate(lean);

    // Torso: green shirt
    c.fillStyle = '#50ad69';
    c.strokeStyle = '#2e5d3b';
    c.lineWidth = 1.8;
    roundRectPath(-13, -27, 26, 28, 9);
    c.fill();
    c.stroke();

    // Blue overalls bib & straps
    c.fillStyle = '#4a73a8';
    c.strokeStyle = '#2d4668';
    roundRectPath(-11, -18, 22, 19, 6);
    c.fill();
    c.stroke();
    c.fillRect(-9, -26, 4.5, 11);
    c.fillRect(4.5, -26, 4.5, 11);
    // Yellow buttons
    c.fillStyle = '#f8d262';
    c.beginPath();
    c.arc(-6.8, -16, 2.2, 0, Math.PI * 2);
    c.arc(6.8, -16, 2.2, 0, Math.PI * 2);
    c.fill();

    // Arms
    c.strokeStyle = '#fbd2b1';
    c.lineWidth = 7;
    c.lineCap = 'round';
    if (mode === 'sit') {
      if (mood === 'happy') {
        c.beginPath();
        c.moveTo(-10, -22);
        c.lineTo(-22, -38);
        c.moveTo(10, -22);
        c.lineTo(24, -36);
        c.stroke();
      } else {
        c.beginPath();
        c.moveTo(10, -21);
        c.lineTo(24, -8);
        c.stroke();
      }
    } else {
      // Reaching left to lever handle
      const pushY = opts.armTargetY !== undefined ? opts.armTargetY : -14;
      const pushX = opts.armTargetX !== undefined ? opts.armTargetX : -26;
      c.beginPath();
      c.moveTo(-8, -22);
      c.lineTo(pushX, pushY);
      c.moveTo(6, -21);
      c.lineTo(pushX + 4, pushY + 2);
      c.stroke();
    }

    // Head
    c.fillStyle = '#fbd4b4';
    c.strokeStyle = '#6c4830';
    c.lineWidth = 1.8;
    c.beginPath();
    c.arc(0, -44, 18, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Hair (brown short fluffy)
    c.fillStyle = '#6a442a';
    c.beginPath();
    c.arc(0, -48, 18.5, Math.PI * 0.98, Math.PI * 2.02);
    c.quadraticCurveTo(10, -46, 5, -51);
    c.quadraticCurveTo(-2, -45, -10, -52);
    c.quadraticCurveTo(-15, -45, -18, -46);
    c.closePath();
    c.fill();
    c.stroke();
    // Hair shine
    c.strokeStyle = 'rgba(255,220,185,0.45)';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(-3, -53, 8, Math.PI * 1.1, Math.PI * 1.65);
    c.stroke();

    // Cheeks
    c.fillStyle = 'rgba(242, 138, 128, 0.45)';
    c.beginPath();
    c.ellipse(-9, -39, 3.8, 2.2, 0, 0, Math.PI * 2);
    c.ellipse(9, -39, 3.8, 2.2, 0, 0, Math.PI * 2);
    c.fill();

    // Face eyes/mouth
    const faceDir = mode === 'sit' ? 2.5 : -2.5;
    const blink = isBlinking(0.4);
    c.strokeStyle = '#332218';
    c.fillStyle = '#332218';
    c.lineWidth = 2;
    if (mood === 'happy') {
      // Crescent laughing eyes
      c.beginPath();
      c.arc(-6 + faceDir, -44, 3.2, Math.PI * 1.05, Math.PI * 1.95);
      c.moveTo(9 + faceDir, -44);
      c.arc(6 + faceDir, -44, 3.2, Math.PI * 1.05, Math.PI * 1.95);
      c.stroke();
      // Big happy smile
      c.fillStyle = '#d95f52';
      c.beginPath();
      c.arc(faceDir, -38, 5.5, 0, Math.PI);
      c.closePath();
      c.fill();
      c.stroke();
    } else if (mood === 'strain') {
      // Scrunched effort eyes
      c.beginPath();
      c.moveTo(-9 + faceDir, -47);
      c.lineTo(-4 + faceDir, -44);
      c.lineTo(-9 + faceDir, -41);
      c.moveTo(9 + faceDir, -47);
      c.lineTo(4 + faceDir, -44);
      c.lineTo(9 + faceDir, -41);
      c.stroke();
      c.beginPath();
      c.moveTo(-5 + faceDir, -36);
      c.lineTo(5 + faceDir, -36);
      c.stroke();
      // Sweat drop
      c.fillStyle = '#7ec8f2';
      c.beginPath();
      c.moveTo(15, -53);
      c.quadraticCurveTo(21, -46, 15, -44);
      c.quadraticCurveTo(10, -46, 15, -53);
      c.fill();
    } else {
      if (blink) {
        c.beginPath();
        c.moveTo(-8.5 + faceDir, -43);
        c.lineTo(-3.5 + faceDir, -43);
        c.moveTo(3.5 + faceDir, -43);
        c.lineTo(8.5 + faceDir, -43);
        c.stroke();
      } else {
        c.beginPath();
        c.arc(-6 + faceDir, -43.5, 2.4, 0, Math.PI * 2);
        c.arc(6 + faceDir, -43.5, 2.4, 0, Math.PI * 2);
        c.fill();
      }
      c.beginPath();
      c.arc(faceDir, -38.5, 4.2, 0.2, Math.PI - 0.2);
      c.stroke();
    }

    c.restore();
    c.restore();
  }

  // Cute chibi Dad (dark short beard, red plaid shirt)
  function drawDad(x, y, s, opts = {}) {
    const seated = Boolean(opts.seated);
    const lifting = Boolean(opts.lifting);
    const bob = seated ? 0 : Math.sin(elapsed * 2 + 1) * 1.1;

    c.save();
    c.translate(x, y + bob - (lifting ? 6 : 0));
    if (lifting) c.scale(1.07, 1.07);
    c.scale(s, s);

    if (!seated) {
      c.fillStyle = 'rgba(40,34,24,0.22)';
      c.beginPath();
      c.ellipse(0, 2, 18, 5, 0, 0, Math.PI * 2);
      c.fill();
      // Legs
      c.fillStyle = '#3d5673';
      c.strokeStyle = '#253547';
      c.lineWidth = 1.9;
      roundRectPath(-14, -27, 12, 26, 4);
      c.fill();
      c.stroke();
      roundRectPath(2, -27, 12, 26, 4);
      c.fill();
      c.stroke();
      // Boots
      c.fillStyle = '#6f482c';
      c.beginPath();
      c.ellipse(-10, -2, 8.5, 5, 0, 0, Math.PI * 2);
      c.ellipse(6, -2, 8.5, 5, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    } else {
      // Sitting legs facing left on seesaw
      c.fillStyle = '#3d5673';
      c.strokeStyle = '#253547';
      c.lineWidth = 1.9;
      roundRectPath(-28, -14, 30, 12, 5);
      c.fill();
      c.stroke();
      c.fillStyle = '#6f482c';
      c.beginPath();
      c.ellipse(-28, -7, 8, 5.5, -0.15, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    }

    const bodyY = seated ? -12 : -26;
    c.save();
    c.translate(0, bodyY);

    // Torso: plaid flannel shirt (clipped pattern!)
    c.save();
    roundRectPath(-17, -34, 34, 35, 10);
    c.fillStyle = '#d45a47';
    c.fill();
    c.clip();
    c.fillStyle = 'rgba(255, 232, 214, 0.45)';
    c.fillRect(-17, -26, 34, 4);
    c.fillRect(-17, -14, 34, 4);
    c.fillRect(-9, -34, 4, 35);
    c.fillRect(5, -34, 4, 35);
    c.fillStyle = 'rgba(115, 34, 24, 0.35)';
    c.fillRect(-17, -19, 34, 2);
    c.fillRect(-1, -34, 2, 35);
    c.restore();
    roundRectPath(-17, -34, 34, 35, 10);
    c.strokeStyle = '#6e2d22';
    c.lineWidth = 1.9;
    c.stroke();

    // Arms
    c.strokeStyle = '#d45a47';
    c.lineWidth = 8;
    c.lineCap = 'round';
    if (seated) {
      c.beginPath();
      c.moveTo(-12, -24);
      c.lineTo(-26, -6);
      c.stroke();
      c.fillStyle = '#f6cca9';
      c.beginPath();
      c.arc(-26, -6, 4.5, 0, Math.PI * 2);
      c.fill();
    } else {
      c.beginPath();
      c.moveTo(-15, -26);
      c.lineTo(-21, -8);
      c.moveTo(15, -26);
      c.lineTo(21, -8);
      c.stroke();
      c.fillStyle = '#f6cca9';
      c.beginPath();
      c.arc(-21, -8, 4.2, 0, Math.PI * 2);
      c.arc(21, -8, 4.2, 0, Math.PI * 2);
      c.fill();
    }

    // Head
    c.fillStyle = '#f6cca9';
    c.strokeStyle = '#5c3c27';
    c.lineWidth = 1.9;
    c.beginPath();
    c.arc(0, -51, 18.5, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Short dark beard
    c.fillStyle = '#3c2b22';
    c.beginPath();
    c.arc(0, -47, 17.5, 0.22, Math.PI - 0.22);
    c.quadraticCurveTo(-8, -37, 0, -37);
    c.quadraticCurveTo(8, -37, 17, -43);
    c.closePath();
    c.fill();

    // Hair
    c.fillStyle = '#3c2b22';
    c.beginPath();
    c.arc(0, -55, 19, Math.PI * 0.96, Math.PI * 2.04);
    c.quadraticCurveTo(8, -56, 0, -59);
    c.quadraticCurveTo(-10, -55, -18, -52);
    c.closePath();
    c.fill();

    // Blinking kind eyes & smile
    const faceDir = seated ? -2.5 : -1.5;
    c.strokeStyle = '#241812';
    c.fillStyle = '#241812';
    c.lineWidth = 2;
    if (isBlinking(1.7)) {
      c.beginPath();
      c.moveTo(-8.5 + faceDir, -51);
      c.lineTo(-3.5 + faceDir, -51);
      c.moveTo(3.5 + faceDir, -51);
      c.lineTo(8.5 + faceDir, -51);
      c.stroke();
    } else {
      c.beginPath();
      c.arc(-6 + faceDir, -51, 2.3, 0, Math.PI * 2);
      c.arc(6 + faceDir, -51, 2.3, 0, Math.PI * 2);
      c.fill();
    }
    // Smile inside beard
    c.strokeStyle = '#f8e6d8';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(faceDir, -44, 4.5, 0.15, Math.PI - 0.15);
    c.stroke();

    c.restore();
    c.restore();
  }

  function drawWoodBeam(cx, cy, leftExt, rightExt, pT, angle) {
    c.save();
    c.translate(cx, cy);
    c.rotate(angle);
    const total = leftExt + rightExt;
    const grad = c.createLinearGradient(0, -pT / 2, 0, pT / 2);
    grad.addColorStop(0, '#e3ba86');
    grad.addColorStop(0.55, '#c99357');
    grad.addColorStop(1, '#9d6a36');
    c.fillStyle = grad;
    c.strokeStyle = '#5a3a1e';
    c.lineWidth = 2;
    roundRectPath(-leftExt, -pT / 2, total, pT, pT * 0.42);
    c.fill();
    c.stroke();

    // Subtle wood stripe
    c.strokeStyle = 'rgba(255, 240, 210, 0.42)';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-leftExt + 8, -pT * 0.18);
    c.lineTo(rightExt - 8, -pT * 0.18);
    c.stroke();

    // Center pin
    c.fillStyle = '#dde4e6';
    c.strokeStyle = '#4c5b5e';
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(0, 0, 3.8, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.restore();
  }

  function drawArmBracket(x1, y1, x2, y2, color) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 16) return;
    c.save();
    c.strokeStyle = color;
    c.fillStyle = color;
    c.lineWidth = 2.6;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
    const ang = Math.atan2(dy, dx);
    const drawTip = (tx, ty, a) => {
      c.beginPath();
      c.moveTo(tx, ty);
      c.lineTo(tx - Math.cos(a - 0.5) * 7, ty - Math.sin(a - 0.5) * 7);
      c.lineTo(tx - Math.cos(a + 0.5) * 7, ty - Math.sin(a + 0.5) * 7);
      c.closePath();
      c.fill();
    };
    drawTip(x1, y1, ang + Math.PI);
    drawTip(x2, y2, ang);
    c.restore();
  }

  function drawRock(x, y, r, angle) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    // Rock body polygon
    const grad = c.createRadialGradient(-r * 0.25, -r * 0.35, r * 0.15, 0, 0, r * 1.15);
    grad.addColorStop(0, '#b2afa8');
    grad.addColorStop(0.55, '#86827c');
    grad.addColorStop(1, '#5e5b56');
    c.fillStyle = grad;
    c.strokeStyle = '#3f3d3a';
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-r * 0.92, r * 0.42);
    c.quadraticCurveTo(-r * 1.05, -r * 0.22, -r * 0.55, -r * 0.72);
    c.quadraticCurveTo(-r * 0.05, -r * 1.02, r * 0.52, -r * 0.74);
    c.quadraticCurveTo(r * 1.04, -r * 0.32, r * 0.92, r * 0.45);
    c.quadraticCurveTo(r * 0.5, r * 0.76, 0, r * 0.72);
    c.quadraticCurveTo(-r * 0.6, r * 0.74, -r * 0.92, r * 0.42);
    c.closePath();
    c.fill();
    c.stroke();

    // Facet highlight
    c.fillStyle = 'rgba(255,255,255,0.18)';
    c.beginPath();
    c.ellipse(-r * 0.22, -r * 0.38, r * 0.38, r * 0.18, -0.35, 0, Math.PI * 2);
    c.fill();

    // Little moss patch
    c.fillStyle = '#739f4e';
    c.beginPath();
    c.ellipse(r * 0.38, -r * 0.52, r * 0.24, r * 0.11, 0.45, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawKitchenBackground(ty) {
    // Warm sunlit wall
    const wall = c.createLinearGradient(0, 0, 0, ty);
    wall.addColorStop(0, '#f8f0e2');
    wall.addColorStop(1, '#ede0c8');
    c.fillStyle = wall;
    c.fillRect(0, 0, w, ty);

    // Subtle beadboard lower wall
    const wainscotY = ty - h * 0.28;
    c.fillStyle = '#e5d1b1';
    c.fillRect(0, wainscotY, w, ty - wainscotY);
    c.strokeStyle = 'rgba(155, 118, 76, 0.2)';
    c.lineWidth = 1.5;
    for (let x = 22; x < w; x += 26) {
      c.beginPath();
      c.moveTo(x, wainscotY);
      c.lineTo(x, ty);
      c.stroke();
    }
    c.fillStyle = '#d3b68c';
    c.fillRect(0, wainscotY - 4, w, 6);

    // Sunny kitchen window (upper left)
    const wx = w * 0.08;
    const wy = h * 0.08;
    const ww = clamp(w * 0.20, 74, 146);
    const wh = clamp(h * 0.28, 78, 128);
    c.save();
    c.fillStyle = '#cde8f4';
    roundRectPath(wx, wy, ww, wh, 6);
    c.fill();
    // Little orchard leaf outside window
    c.fillStyle = '#92c472';
    c.beginPath();
    c.arc(wx + ww * 0.72, wy + wh * 0.85, ww * 0.34, Math.PI, Math.PI * 2);
    c.fill();
    // Cloud outside window
    c.fillStyle = 'rgba(255,255,255,0.85)';
    c.beginPath();
    c.arc(wx + ww * 0.34, wy + wh * 0.32, ww * 0.14, 0, Math.PI * 2);
    c.arc(wx + ww * 0.48, wy + wh * 0.29, ww * 0.12, 0, Math.PI * 2);
    c.fill();
    // Window frame
    c.strokeStyle = '#fff9f0';
    c.lineWidth = 5;
    roundRectPath(wx, wy, ww, wh, 6);
    c.stroke();
    c.beginPath();
    c.moveTo(wx + ww / 2, wy);
    c.lineTo(wx + ww / 2, wy + wh);
    c.moveTo(wx, wy + wh * 0.54);
    c.lineTo(wx + ww, wy + wh * 0.54);
    c.stroke();
    // Checkered soft curtain side accents
    c.fillStyle = 'rgba(242, 162, 138, 0.52)';
    c.beginPath();
    c.moveTo(wx - 4, wy - 2);
    c.lineTo(wx + ww * 0.22, wy - 2);
    c.quadraticCurveTo(wx + ww * 0.08, wy + wh * 0.5, wx + ww * 0.02, wy + wh * 0.8);
    c.lineTo(wx - 4, wy + wh * 0.8);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(wx + ww + 4, wy - 2);
    c.lineTo(wx + ww * 0.78, wy - 2);
    c.quadraticCurveTo(wx + ww * 0.92, wy + wh * 0.5, wx + ww * 0.98, wy + wh * 0.8);
    c.lineTo(wx + ww + 4, wy + wh * 0.8);
    c.closePath();
    c.fill();
    c.restore();

    // Wooden kitchen table
    const table = c.createLinearGradient(0, ty, 0, h);
    table.addColorStop(0, '#cf9b63');
    table.addColorStop(0.18, '#be844c');
    table.addColorStop(1, '#9d6735');
    c.fillStyle = table;
    c.fillRect(0, ty, w, h - ty);
    // Bevel top edge
    c.fillStyle = '#e0b37e';
    c.fillRect(0, ty, w, 6);
    c.strokeStyle = 'rgba(102, 62, 28, 0.22)';
    c.lineWidth = 1.5;
    [0.28, 0.56, 0.82].forEach((f) => {
      const ly = ty + (h - ty) * f;
      c.beginPath();
      c.moveTo(0, ly);
      c.quadraticCurveTo(w * 0.35, ly + 3, w * 0.7, ly - 2);
      c.lineTo(w, ly + 1);
      c.stroke();
    });
  }

  function drawPumpkin(x, y, r) {
    c.save();
    c.translate(x, y);
    // Stem
    c.strokeStyle = '#5f7337';
    c.lineWidth = Math.max(4, r * 0.18);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, -r * 0.68);
    c.quadraticCurveTo(r * 0.12, -r * 1.15, r * 0.32, -r * 1.08);
    c.stroke();
    // Little leaf
    c.fillStyle = '#689e47';
    c.beginPath();
    c.ellipse(-r * 0.24, -r * 0.84, r * 0.26, r * 0.12, -0.45, 0, Math.PI * 2);
    c.fill();

    // Side lobes
    const sideGrad = c.createRadialGradient(-r * 0.3, -r * 0.15, r * 0.1, 0, 0, r * 1.15);
    sideGrad.addColorStop(0, '#f79c3f');
    sideGrad.addColorStop(0.65, '#de6f1c');
    sideGrad.addColorStop(1, '#ae470e');
    c.fillStyle = sideGrad;
    c.strokeStyle = '#7c340b';
    c.lineWidth = 1.9;
    c.beginPath();
    c.ellipse(-r * 0.44, 0, r * 0.56, r * 0.74, -0.1, 0, Math.PI * 2);
    c.ellipse(r * 0.44, 0, r * 0.56, r * 0.74, 0.1, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Center lobe
    c.fillStyle = sideGrad;
    c.beginPath();
    c.ellipse(0, 0.02 * r, r * 0.52, r * 0.78, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Shine
    c.fillStyle = 'rgba(255, 240, 200, 0.34)';
    c.beginPath();
    c.ellipse(-r * 0.22, -r * 0.26, r * 0.16, r * 0.32, -0.25, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawApple(x, y, r, lifting = false) {
    c.save();
    c.translate(x, y - (lifting ? 4 : 0));
    if (lifting) c.scale(1.12, 1.12);
    // Soft shadow
    c.fillStyle = lifting ? 'rgba(42,26,12,0.28)' : 'rgba(42,26,12,0.2)';
    c.beginPath();
    c.ellipse(0, r * 0.92 + (lifting ? 4 : 0), r * 0.78, r * 0.26, 0, 0, Math.PI * 2);
    c.fill();

    // Apple body
    const g = c.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.12, 0, 0, r * 1.15);
    g.addColorStop(0, '#f46758');
    g.addColorStop(0.6, '#d9382e');
    g.addColorStop(1, '#a61f18');
    c.fillStyle = g;
    c.strokeStyle = '#6c1c16';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(0, -r * 0.68);
    c.bezierCurveTo(r * 0.55, -r * 1.05, r * 1.12, -r * 0.35, r * 0.85, r * 0.45);
    c.quadraticCurveTo(r * 0.42, r * 1.05, 0, r * 0.82);
    c.quadraticCurveTo(-r * 0.42, r * 1.05, -r * 0.85, r * 0.45);
    c.bezierCurveTo(-r * 1.12, -r * 0.35, -r * 0.55, -r * 1.05, 0, -r * 0.68);
    c.closePath();
    c.fill();
    c.stroke();

    // Highlight arc
    c.fillStyle = 'rgba(255,235,230,0.48)';
    c.beginPath();
    c.ellipse(-r * 0.36, -r * 0.26, r * 0.16, r * 0.28, -0.35, 0, Math.PI * 2);
    c.fill();

    // Stem + leaf
    c.strokeStyle = '#5c3c22';
    c.lineWidth = 2;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, -r * 0.64);
    c.quadraticCurveTo(r * 0.08, -r * 1.05, r * 0.2, -r * 1.12);
    c.stroke();
    c.fillStyle = '#5ca342';
    c.beginPath();
    c.ellipse(r * 0.32, -r * 0.92, r * 0.28, r * 0.14, -0.38, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function getPanApplePos(panX, panBottomY, idx, appR) {
    // Neat 3-2-1 pyramid inside right pan
    const rowOffsets = [
      { dx: -1.68 * appR, dy: -appR * 0.82 },
      { dx: 0, dy: -appR * 0.82 },
      { dx: 1.68 * appR, dy: -appR * 0.82 },
      { dx: -0.84 * appR, dy: -appR * 2.28 },
      { dx: 0.84 * appR, dy: -appR * 2.28 },
      { dx: 0, dy: -appR * 3.68 }
    ];
    const o = rowOffsets[idx];
    return { x: panX + o.dx, y: panBottomY + o.dy };
  }

  function drawFX() {
    // Dust puffs
    dustPuffs.forEach((p) => {
      const a = 1 - p.life / p.maxLife;
      c.save();
      c.globalAlpha = a * 0.65;
      c.fillStyle = '#efe4cf';
      c.beginPath();
      c.arc(p.x, p.y, p.r * (0.7 + (p.life / p.maxLife) * 0.7), 0, Math.PI * 2);
      c.fill();
      c.restore();
    });

    // Sparkles
    sparkles.forEach((s) => {
      const a = 1 - s.life / s.maxLife;
      c.save();
      c.globalAlpha = a;
      c.translate(s.x, s.y);
      c.rotate(s.life * 4);
      c.fillStyle = s.color;
      c.beginPath();
      for (let i = 0; i < 4; i++) {
        const ang = (Math.PI / 2) * i;
        c.lineTo(Math.cos(ang) * s.size, Math.sin(ang) * s.size);
        c.lineTo(Math.cos(ang + Math.PI / 4) * s.size * 0.35, Math.sin(ang + Math.PI / 4) * s.size * 0.35);
      }
      c.closePath();
      c.fill();
      c.restore();
    });
  }

  // --- Scene Renderers ---
  function drawStep1() {
    const g = getStep1Geo();
    drawFarmBackground(g.gy);

    const cos = Math.cos(tilt1);
    const sin = Math.sin(tilt1);
    const leftSeatX = g.fx - g.seatDist * cos;
    const leftSeatY = g.fy - g.seatDist * sin;
    const rightSeatX = g.fx + g.seatDist * cos;
    const rightSeatY = g.fy + g.seatDist * sin;

    // Seesaw soft ground shadow
    c.fillStyle = 'rgba(40,34,20,0.16)';
    c.beginPath();
    c.ellipse(g.fx, g.gy + 3, g.halfL * 0.92, 6, 0, 0, Math.PI * 2);
    c.fill();

    // Wooden triangle fulcrum
    const fulcW = Math.min(g.fH * 0.72, 34);
    drawWoodFulcrum(g.fx, g.gy, g.fH, fulcW);

    // Seesaw wooden plank
    drawWoodBeam(g.fx, g.fy, g.halfL, g.halfL, g.pT, tilt1);

    // Small seat pads / handles
    [-g.seatDist, g.seatDist].forEach((d) => {
      c.save();
      c.translate(g.fx + d * cos, g.fy + d * sin);
      c.rotate(tilt1);
      c.fillStyle = '#7b522e';
      roundRectPath(-16, -g.pT / 2 - 4, 32, 5, 2.5);
      c.fill();
      c.restore();
    });

    // Drop target ring when dragging/trying and dad not seated
    const draggingDad = drag && drag.kind === 'dad';
    if (!dadSeated && phases[1] !== 'guess') {
      const pulse = 0.65 + 0.35 * Math.sin(elapsed * 4.5);
      c.save();
      c.translate(rightSeatX, rightSeatY - 14);
      c.strokeStyle = draggingDad ? '#1f555c' : `rgba(31,85,92,${0.4 + 0.35 * pulse})`;
      c.lineWidth = draggingDad ? 3 : 2;
      c.setLineDash([5, 4]);
      c.beginPath();
      c.ellipse(0, 0, 24, 16, 0, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    }

    // Ryan sits on LEFT
    const charScale = clamp(w / 680, 0.72, 1.0);
    c.save();
    c.translate(leftSeatX, leftSeatY - g.pT / 2);
    c.rotate(tilt1 * 0.35);
    drawRyan(0, 0, charScale, { mode: 'sit', mood: dadSeated && tilt1 > 0.05 ? 'happy' : 'normal' });
    c.restore();

    // Dad (either seated or standing or dragged)
    if (draggingDad) {
      drawDad(drag.px, drag.py + 30 * charScale, charScale * 1.04, { seated: false, lifting: true });
    } else if (dadSeated) {
      c.save();
      c.translate(rightSeatX, rightSeatY - g.pT / 2);
      c.rotate(tilt1 * 0.35);
      drawDad(0, 0, charScale * 1.05, { seated: true });
      c.restore();
    } else {
      drawDad(g.dadStandX, g.gy + 2, charScale * 1.05, { seated: false });
      if (phases[1] === 'try') {
        const arrowBob = Math.sin(elapsed * 4.5) * 4;
        c.save();
        c.strokeStyle = '#1f555c';
        c.lineWidth = 2.6;
        c.lineCap = 'round';
        const ax1 = g.dadStandX - 24;
        const ax2 = rightSeatX + 30;
        const ay = g.gy - 78 * charScale + arrowBob;
        if (ax1 - ax2 > 16) {
          c.beginPath();
          c.moveTo(ax1, ay);
          c.quadraticCurveTo((ax1 + ax2) / 2, ay - 22, ax2, ay + 12);
          c.stroke();
          c.beginPath();
          c.moveTo(ax2, ay + 12);
          c.lineTo(ax2 + 9, ay + 5);
          c.moveTo(ax2, ay + 12);
          c.lineTo(ax2 + 2, ay + 2);
          c.stroke();
        }
        c.restore();
      }
    }

    // Arm brackets + clear non-overlapping labels
    const armDist = g.halfL * 0.44;
    const lBx = g.fx - armDist * cos;
    const lBy = g.fy - armDist * sin - 20;
    const rBx = g.fx + armDist * cos;
    const rBy = g.fy + armDist * sin - 20;
    drawArmBracket(g.fx - 4, g.fy - 16, g.fx - g.seatDist * 0.68 * cos, g.fy - g.seatDist * 0.68 * sin - 16, '#1f555c');
    drawArmBracket(g.fx + 4, g.fy - 16, g.fx + g.seatDist * 0.68 * cos, g.fy + g.seatDist * 0.68 * sin - 16, '#d97659');

    drawPill(lBx, Math.min(lBy - 16, g.fy - 34), '力臂', { border: '#1f555c', fg: '#1f555c' });
    drawPill(rBx, Math.min(rBy - 16, g.fy - 34), '力臂', { border: '#d97659', fg: '#9e472d' });
    drawPill(g.fx, g.gy + 22, '支點', { border: '#855528', fg: '#5c3a1d' });
  }

  function drawStep2() {
    const g = getStep2Geo();
    drawFarmBackground(g.gy);

    // Subtle snap slot markers along ground for the 3 fulcrum positions
    if (phases[2] !== 'guess') {
      FULCRUM_KEYS.forEach((k) => {
        const sx = g.xL + g.span * FULCRUM_MAP[k].t;
        const active = fulcrumPos === k;
        c.save();
        c.fillStyle = active ? 'rgba(31, 85, 92, 0.25)' : 'rgba(255, 255, 255, 0.72)';
        c.strokeStyle = active ? '#1f555c' : '#8d7355';
        c.lineWidth = active ? 2.2 : 1.5;
        c.beginPath();
        c.arc(sx, g.gy + 2, active ? 7 : 5, 0, Math.PI * 2);
        c.fill();
        c.stroke();
        c.restore();
      });
    }

    const cos = Math.cos(tilt2);
    const sin = Math.sin(tilt2);
    const leftTipLen = g.xF - g.xL + 16;
    const rightTipLen = g.xR - g.xF + 12;
    const lx = g.xF - (g.xF - g.xL) * cos;
    const ly = g.fy - (g.xF - g.xL) * sin;
    const rx = g.xF + (g.xR - g.xF) * cos;
    const ry = g.fy + (g.xR - g.xF) * sin;

    // Wooden fulcrum (draggable!)
    const fulcW = Math.min(g.fH * 0.68, 30);
    const isDragFulc = drag && drag.kind === 'fulcrum';
    drawWoodFulcrum(g.xF, g.gy, g.fH, fulcW, isDragFulc);

    // Long wooden lever beam
    drawWoodBeam(g.xF, g.fy, leftTipLen, rightTipLen, g.pT, tilt2);

    // Big heavy rock resting on left tip (or rolling left when lifted!)
    const rockBaseX = lx - 4 - rockRoll;
    const rockGroundY = g.gy - g.rockR * 0.68;
    const rockContactY = Math.min(rockGroundY, ly - g.pT / 2 - g.rockR * 0.56);
    const rockY = rockRoll > 4 ? rockGroundY - rockLift * 0.3 : rockContactY - rockLift;

    // Rock ground shadow
    c.fillStyle = 'rgba(35,30,22,0.24)';
    c.beginPath();
    c.ellipse(rockBaseX, g.gy + 3, g.rockR * (0.95 - clamp(rockLift / 160, 0, 0.25)), 6, 0, 0, Math.PI * 2);
    c.fill();
    drawRock(rockBaseX, rockY, g.rockR, rockAngle);

    // Ryan standing at right end pressing lever
    const charScale = clamp(w / 700, 0.72, 0.98);
    const ryanX = Math.min(w - 28 * charScale, g.xR + 30 * charScale);
    const ryanY = g.gy + 2;
    const handLocalX = (rx - ryanX) / charScale;
    const handLocalY = (ry - (ryanY - 20 * charScale)) / charScale;
    const mood = !step2Pressed ? 'normal' : (calcEffortHands(fulcrumPos) > 3 ? 'strain' : 'happy');
    drawRyan(ryanX, ryanY, charScale, {
      mode: 'push',
      mood,
      armTargetX: clamp(handLocalX, -42, -16),
      armTargetY: clamp(handLocalY, -34, 8)
    });

    // Drag hint arrow on fulcrum during try phase before moving
    if (phases[2] === 'try' && !isDragFulc && !step2Pressed) {
      c.save();
      c.strokeStyle = '#1f555c';
      c.lineWidth = 2.2;
      const pulse = Math.sin(elapsed * 4.5) * 3;
      c.beginPath();
      c.moveTo(g.xF - fulcW - 18 - pulse, g.gy - g.fH * 0.48);
      c.lineTo(g.xF - fulcW - 6 - pulse, g.gy - g.fH * 0.48);
      c.moveTo(g.xF - fulcW - 13 - pulse, g.gy - g.fH * 0.48 - 5);
      c.lineTo(g.xF - fulcW - 18 - pulse, g.gy - g.fH * 0.48);
      c.lineTo(g.xF - fulcW - 13 - pulse, g.gy - g.fH * 0.48 + 5);
      c.stroke();
      c.restore();
    }

    // Arm brackets & smart non-overlapping labels
    const leftMidX = clamp((lx + g.xF) / 2, g.xL - 8, g.xF - 28);
    const rightMidX = clamp((g.xF + rx) / 2, g.xF + 28, g.xR - 14);
    const leftLabelY = Math.min(ly - 26, g.fy - 34) - (fulcrumPos === 'near-rock' ? 22 : 0);
    const rightLabelY = Math.min(ry - 26, g.fy - 34);
    drawArmBracket(g.xF - 4, g.fy - 14, lx + 4, ly - 14, '#d97659');
    drawArmBracket(g.xF + 4, g.fy - 14, rx - 4, ry - 14, '#1f555c');

    drawPill(leftMidX, Math.min(leftLabelY, rockY - g.rockR * 0.85), '力臂', { border: '#d97659', fg: '#9e472d' });
    drawPill(rightMidX, rightLabelY, '力臂', { border: '#1f555c', fg: '#1f555c' });
    drawPill(clamp(g.xF, 40, w - 40), g.gy + 22, '支點', { border: '#855528', fg: '#5c3a1d' });

    // Top-right effort pill in canvas (hands count)
    const hands = calcEffortHands(fulcrumPos);
    drawEffortBadgeCanvas(w - 12, 16, hands);
    if (step2Pressed && hands > 3) {
      drawPill(ryanX - 18, ryanY - 90 * charScale, '壓不動！', {
        bg: '#fdeae3',
        border: '#c44d3a',
        fg: '#8f2d1e'
      });
    }
  }

  function drawEffortBadgeCanvas(rightEdgeX, topY, hands) {
    const label = `需要`;
    c.save();
    c.font = `700 15px ${FONT_STACK}`;
    const lw = c.measureText(label).width;
    const handStr = '✋'.repeat(hands);
    const hw = c.measureText(handStr).width;
    const bw = lw + hw + 26;
    const bh = 32;
    const x = Math.max(8, rightEdgeX - bw);
    const y = topY;

    c.shadowColor = 'rgba(31,52,54,0.14)';
    c.shadowBlur = 6;
    c.shadowOffsetY = 2;
    c.fillStyle = hands > 3 ? 'rgba(253,234,227,0.96)' : 'rgba(255,255,255,0.94)';
    roundRectPath(x, y, bw, bh, 16);
    c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = hands > 3 ? '#c44d3a' : '#1f555c';
    c.lineWidth = 1.6;
    c.stroke();

    c.fillStyle = hands > 3 ? '#8f2d1e' : '#1f3436';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText(label, x + 10, y + bh / 2 + 0.5);
    c.fillText(handStr, x + 16 + lw, y + bh / 2 + 1);
    c.restore();
  }

  function drawStep3() {
    const g = getStep3Geo();
    drawKitchenBackground(g.ty);

    // Pedestal shadow
    c.fillStyle = 'rgba(42, 26, 12, 0.24)';
    c.beginPath();
    c.ellipse(g.sx, g.ty + 14, clamp(w * 0.12, 46, 78), 8, 0, 0, Math.PI * 2);
    c.fill();

    // Wooden scale base & turned center pillar
    const baseW = clamp(w * 0.19, 76, 134);
    const pGrad = c.createLinearGradient(g.sx - 12, g.py, g.sx + 12, g.py);
    pGrad.addColorStop(0, '#966131');
    pGrad.addColorStop(0.5, '#c79055');
    pGrad.addColorStop(1, '#855225');
    c.fillStyle = pGrad;
    c.strokeStyle = '#573619';
    c.lineWidth = 2;
    // Pillar
    roundRectPath(g.sx - 9, g.py, 18, g.ty - g.py + 2, 4);
    c.fill();
    c.stroke();
    // Stepped base
    roundRectPath(g.sx - baseW * 0.42, g.ty - 6, baseW * 0.84, 12, 4);
    c.fill();
    c.stroke();
    roundRectPath(g.sx - baseW * 0.52, g.ty + 3, baseW * 1.04, 12, 5);
    c.fill();
    c.stroke();

    // Balance notch mark on pillar
    const applesCount = getApplesCount();
    const balanced = applesCount === 4;
    c.fillStyle = balanced ? '#f7c948' : '#dde4e6';
    c.strokeStyle = balanced ? '#b37a0b' : '#4e5d60';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(g.sx, g.py + 30);
    c.lineTo(g.sx - 6, g.py + 40);
    c.lineTo(g.sx + 6, g.py + 40);
    c.closePath();
    c.fill();
    c.stroke();

    // Tilted beam endpoints
    const cos = Math.cos(tilt3);
    const sin = Math.sin(tilt3);
    const lx = g.sx - g.bL * cos;
    const ly = g.py - g.bL * sin;
    const rx = g.sx + g.bL * cos;
    const ry = g.py + g.bL * sin;

    // Hanging cords (vertical gravity!)
    const drawPanAssembly = (px, pyTop, isRight) => {
      const panY = pyTop + g.cordL;
      // Cords
      c.strokeStyle = '#735739';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(px, pyTop + 3);
      c.lineTo(px - g.panW * 0.84, panY);
      c.moveTo(px, pyTop + 3);
      c.lineTo(px + g.panW * 0.84, panY);
      c.stroke();

      // Highlight drop ring on right pan while dragging apple
      if (isRight && drag && drag.kind === 'apple') {
        c.save();
        c.strokeStyle = '#1f555c';
        c.lineWidth = 2.5;
        c.setLineDash([5, 4]);
        c.beginPath();
        c.ellipse(px, panY - 12, g.panW * 1.02, 26, 0, 0, Math.PI * 2);
        c.stroke();
        c.restore();
      }

      // Draw dish contents BEFORE front rim
      if (!isRight) {
        const pR = Math.min(g.panW * 0.56, 33);
        drawPumpkin(px, panY - pR * 0.65, pR);
      } else {
        let slotIdx = 0;
        for (let i = 0; i < appleObjs.length; i++) {
          const ap = appleObjs[i];
          if (!ap.inPan) continue;
          if (drag && drag.kind === 'apple' && drag.appleId === ap.id) {
            slotIdx++;
            continue;
          }
          const pos = getPanApplePos(px, panY + g.panD * 0.25, slotIdx, g.appR * 0.92);
          drawApple(pos.x, pos.y, g.appR * 0.92, false);
          slotIdx++;
        }
      }

      // Pan metallic-brass dish bowl
      const dGrad = c.createLinearGradient(px - g.panW, panY, px + g.panW, panY + g.panD);
      dGrad.addColorStop(0, '#f3d487');
      dGrad.addColorStop(0.5, '#d39f42');
      dGrad.addColorStop(1, '#a37121');
      c.fillStyle = dGrad;
      c.strokeStyle = '#6c4912';
      c.lineWidth = 1.9;
      c.beginPath();
      c.moveTo(px - g.panW, panY);
      c.quadraticCurveTo(px, panY + g.panD * 1.75, px + g.panW, panY);
      c.closePath();
      c.fill();
      c.stroke();
      // Rim shine
      c.strokeStyle = '#ffe9ad';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(px - g.panW + 4, panY + 1);
      c.lineTo(px + g.panW - 4, panY + 1);
      c.stroke();
    };

    drawPanAssembly(lx, ly, false);
    drawPanAssembly(rx, ry, true);

    // Beam + pointer needle
    drawWoodBeam(g.sx, g.py, g.bL + 8, g.bL + 8, 12, tilt3);
    c.save();
    c.translate(g.sx, g.py);
    c.rotate(tilt3);
    c.fillStyle = balanced ? '#f7c948' : '#7b522e';
    c.strokeStyle = '#4e3318';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(-4, 4);
    c.lineTo(4, 4);
    c.lineTo(0, 28);
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();

    // Brass pivot cap
    c.fillStyle = '#e7be62';
    c.strokeStyle = '#6c4912';
    c.lineWidth = 1.8;
    c.beginPath();
    c.arc(g.sx, g.py, 7, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Table apples (6 slots, draw empty subtle shadow pad so spots stay clear)
    for (let i = 0; i < appleObjs.length; i++) {
      const slot = g.slots[i];
      c.fillStyle = 'rgba(72, 42, 16, 0.14)';
      c.beginPath();
      c.ellipse(slot.x, slot.y + g.appR * 0.72, g.appR * 0.75, g.appR * 0.24, 0, 0, Math.PI * 2);
      c.fill();
      if (!appleObjs[i].inPan && !(drag && drag.kind === 'apple' && drag.appleId === i)) {
        drawApple(slot.x, slot.y, g.appR, false);
      }
    }

    // Dragged apple on top
    if (drag && drag.kind === 'apple') {
      drawApple(drag.px, drag.py, g.appR * 1.05, true);
    }

    // Labels (clear, zero overlap even at 375px!)
    drawPill(g.sx - g.bL * 0.52, Math.min(g.py - 28, (g.py + ly) / 2 - 22), '力臂', { border: '#d97659', fg: '#9e472d' });
    drawPill(g.sx + g.bL * 0.52, Math.min(g.py - 28, (g.py + ry) / 2 - 22), '力臂', { border: '#1f555c', fg: '#1f555c' });
    drawPill(g.sx, g.py + 62, '支點', { border: '#855528', fg: '#5c3a1d' });

    // Apple count top-right pill
    drawPill(w - 54, 28, `蘋果 ${applesCount} 顆`, {
      bg: balanced ? '#e6f5f7' : 'rgba(255,255,255,0.92)',
      border: '#1f555c',
      fg: '#1f3436'
    });

    if (balanced) {
      drawPill(g.sx, g.py - 56, '平衡了！', {
        bg: '#e6f5f7',
        border: '#1f555c',
        fg: '#1f555c',
        fontSize: 17,
        padX: 14,
        borderW: 2.2
      });
    }
  }

  function draw() {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    if (step === 1) drawStep1();
    else if (step === 2) drawStep2();
    else drawStep3();
    drawFX();
  }

  // --- Animation Tick ---
  function tick() {
    const now = typeof performance !== 'undefined' ? performance.now() : lastNow + 16;
    const dt = clamp((now - lastNow) / 1000, 0, 0.05);
    lastNow = now;
    elapsed += dt;

    if (strainTimer > 0) strainTimer = Math.max(0, strainTimer - dt);

    // Smooth Step 1 seesaw physics
    const target1 = getTiltTarget(1);
    const g1 = getStep1Geo();
    tilt1Vel += (target1 - tilt1) * 28 * dt;
    tilt1Vel *= Math.exp(-7.2 * dt);
    tilt1 += tilt1Vel * dt;
    if (tilt1 > g1.maxTilt) { tilt1 = g1.maxTilt; tilt1Vel = -Math.abs(tilt1Vel) * 0.16; }
    if (tilt1 < -g1.maxTilt) { tilt1 = -g1.maxTilt; tilt1Vel = Math.abs(tilt1Vel) * 0.16; }

    // Smooth Step 2 fulcrum glide & lever physics
    const desiredT = FULCRUM_MAP[fulcrumPos].t;
    if (!(drag && drag.kind === 'fulcrum')) {
      fulcrumVisualT = lerp(fulcrumVisualT, desiredT, 1 - Math.exp(-14 * dt));
    }
    const g2 = getStep2Geo();
    const target2 = getTiltTarget(2);
    const stiffness2 = step2Pressed && calcEffortHands(fulcrumPos) === 3 ? 16 : 26;
    tilt2Vel += (target2 - tilt2) * stiffness2 * dt;
    tilt2Vel *= Math.exp(-7.5 * dt);
    tilt2 += tilt2Vel * dt;
    tilt2 = clamp(tilt2, -g2.maxLeft, g2.maxRight);

    // Rock lifting & rolling animation
    const hands = calcEffortHands(fulcrumPos);
    const liftSuccess = step2Pressed && hands <= 3;
    const targetLift = liftSuccess ? (hands === 1 ? 26 : 14) : 0;
    const targetRoll = liftSuccess ? (hands === 1 ? Math.min(34, w * 0.065) : Math.min(18, w * 0.032)) : 0;
    const targetAng = liftSuccess ? (hands === 1 ? -0.9 : -0.45) : 0;
    rockLift = lerp(rockLift, targetLift, 1 - Math.exp(-7 * dt));
    rockRoll = lerp(rockRoll, targetRoll, 1 - Math.exp(-4.5 * dt));
    rockAngle = lerp(rockAngle, targetAng, 1 - Math.exp(-4.5 * dt));

    // Smooth Step 3 balance scale physics
    const g3 = getStep3Geo();
    const target3 = getTiltTarget(3);
    tilt3Vel += (target3 - tilt3) * 20 * dt;
    tilt3Vel *= Math.exp(-6.2 * dt);
    tilt3 += tilt3Vel * dt;
    tilt3 = clamp(tilt3, -g3.maxTilt, g3.maxTilt);

    // FX particles
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.life += dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 90 * dt;
      if (s.life >= s.maxLife) sparkles.splice(i, 1);
    }
    for (let i = dustPuffs.length - 1; i >= 0; i--) {
      const p = dustPuffs[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.life >= p.maxLife) dustPuffs.splice(i, 1);
    }

    // State-machine Demo sequence (no setTimeout/setInterval!)
    if (demo) {
      demo.timer += dt;
      if (demo.step === 1) {
        if (demo.stage === 0 && demo.timer > 0.35) {
          demo.stage = 1;
          demo.timer = 0;
        } else if (demo.stage === 1 && demo.timer > 0.08) {
          toggleDadSeated(true);
          demo = null;
        }
      } else if (demo.step === 2) {
        if (demo.stage === 0 && demo.timer > 0.42) {
          pressLever();
          demo = null;
        }
      } else if (demo.step === 3) {
        if (demo.timer > 0.34) {
          demo.timer = 0;
          const n = getApplesCount();
          if (n < 4) adjustApples(1);
          else if (n > 4) adjustApples(-1);
          if (getApplesCount() === 4) demo = null;
        }
      }
    }

    draw();
  }

  // --- Pointer Events ---
  function getCanvasPos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function hitTest(px, py) {
    if (phases[step] === 'guess') return null;
    if (step === 1) {
      const g = getStep1Geo();
      const cos = Math.cos(tilt1);
      const sin = Math.sin(tilt1);
      const dx = dadSeated ? g.fx + g.seatDist * cos : g.dadStandX;
      const dy = dadSeated ? g.fy + g.seatDist * sin - 40 : g.gy - 46;
      if (Math.hypot(px - dx, py - dy) <= 52) return { kind: 'dad' };
    } else if (step === 2) {
      const g = getStep2Geo();
      if (Math.abs(px - g.xF) <= 44 && Math.abs(py - (g.gy - g.fH * 0.45)) <= 50) {
        return { kind: 'fulcrum' };
      }
      // Also allow tapping near the snap bar line to move fulcrum quickly
      if (py >= g.gy - g.fH - 18 && py <= g.gy + 34 && px >= g.xL - 10 && px <= g.xR + 10) {
        return { kind: 'fulcrum' };
      }
    } else if (step === 3) {
      const g = getStep3Geo();
      // Check right pan apples first
      const cos = Math.cos(tilt3);
      const sin = Math.sin(tilt3);
      const rx = g.sx + g.bL * cos;
      const ry = g.py + g.bL * sin + g.cordL + g.panD * 0.25;
      let slotIdx = 0;
      let hitPan = null;
      for (let i = 0; i < appleObjs.length; i++) {
        if (!appleObjs[i].inPan) continue;
        const pos = getPanApplePos(rx, ry, slotIdx, g.appR * 0.92);
        if (Math.hypot(px - pos.x, py - pos.y) <= g.appR + 12) {
          hitPan = { kind: 'apple', appleId: appleObjs[i].id };
        }
        slotIdx++;
      }
      if (hitPan) return hitPan;
      // Check table apples
      for (let i = 0; i < appleObjs.length; i++) {
        if (appleObjs[i].inPan) continue;
        const sl = g.slots[i];
        if (Math.hypot(px - sl.x, py - sl.y) <= g.appR + 14) {
          return { kind: 'apple', appleId: i };
        }
      }
    }
    return null;
  }

  canvas.addEventListener('pointerdown', (e) => {
    const p = getCanvasPos(e);
    const hit = hitTest(p.x, p.y);
    if (!hit) return;
    e.preventDefault();
    demo = null;
    drag = {
      ...hit,
      px: p.x,
      py: p.y,
      startX: p.x,
      startY: p.y,
      moved: false,
      pointerId: e.pointerId
    };
    canvas.style.cursor = 'grabbing';
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    if (hit.kind === 'apple' || hit.kind === 'dad') sfx('click');
  }, { signal });

  canvas.addEventListener('pointermove', (e) => {
    const p = getCanvasPos(e);
    if (!drag) {
      const hover = hitTest(p.x, p.y);
      canvas.style.cursor = hover ? 'grab' : 'default';
      return;
    }
    if (e.pointerId !== drag.pointerId) return;
    e.preventDefault();
    drag.px = p.x;
    drag.py = p.y;
    if (Math.hypot(p.x - drag.startX, p.y - drag.startY) > 6) drag.moved = true;

    if (drag.kind === 'fulcrum') {
      const g = getStep2Geo();
      fulcrumVisualT = clamp((p.x - g.xL) / g.span, 0.22, 0.65);
    }
  }, { signal });

  function finishDrag(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    const d = drag;
    drag = null;
    canvas.style.cursor = 'default';
    try { canvas.releasePointerCapture(e.pointerId); } catch {}

    if (d.kind === 'dad') {
      if (!d.moved) {
        toggleDadSeated();
      } else {
        const g = getStep1Geo();
        if (d.px < g.fx + g.halfL + 6 && d.px > g.fx + 10) toggleDadSeated(true);
        else if (d.px >= g.fx + g.halfL + 6) toggleDadSeated(false);
      }
    } else if (d.kind === 'fulcrum') {
      const g = getStep2Geo();
      const rawT = clamp((d.px - g.xL) / g.span, 0, 1);
      let best = 'middle';
      let bestD = 9;
      FULCRUM_KEYS.forEach((k) => {
        const dist = Math.abs(rawT - FULCRUM_MAP[k].t);
        if (dist < bestD) { bestD = dist; best = k; }
      });
      setFulcrum(best, true);
    } else if (d.kind === 'apple') {
      const ap = appleObjs[d.appleId];
      if (!d.moved) {
        ap.inPan = !ap.inPan;
        sfx(ap.inPan ? 'pop' : 'thud');
      } else {
        const g = getStep3Geo();
        const dropInPan = d.px > g.sx + 6 && d.py < g.ty - 6;
        if (dropInPan !== ap.inPan) {
          ap.inPan = dropInPan;
          sfx(dropInPan ? 'pop' : 'thud');
        }
      }
      onApplesChanged();
    }
  }

  canvas.addEventListener('pointerup', finishDrag, { signal });
  canvas.addEventListener('pointercancel', finishDrag, { signal });

  // --- Controls & Keyboard ---
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx('click');
      setStep(Number(btn.dataset.step));
    }, { signal });
  });

  prevBtn.addEventListener('click', () => {
    if (step > 1) { sfx('click'); setStep(step - 1); }
  }, { signal });

  nextBtn.addEventListener('click', () => {
    if (step < 3) { sfx('click'); setStep(step + 1); }
  }, { signal });

  retryBtn.addEventListener('click', () => {
    sfx('click');
    resetStep(step);
  }, { signal });

  muteBtn.addEventListener('click', () => {
    localMuted = !isMuted();
    if (ctx.audio) {
      if (typeof ctx.audio.setMuted === 'function') ctx.audio.setMuted(localMuted);
      else if (typeof ctx.audio.toggle === 'function') ctx.audio.toggle();
    }
    syncMuteUI();
  }, { signal });

  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (phases[step] === 'guess') return;

    const isBtn = tag === 'BUTTON' && root.contains(e.target);

    if (e.code === 'Space' && !isBtn) {
      e.preventDefault();
      startDemo();
      return;
    }
    if (e.key === 'Enter' && !isBtn) {
      if (step === 1) {
        e.preventDefault();
        toggleDadSeated();
      } else if (step === 2) {
        e.preventDefault();
        pressLever();
      }
      return;
    }
    if (step === 2) {
      if (e.key === '1') setFulcrum('near-rock', true);
      else if (e.key === '2') setFulcrum('middle', true);
      else if (e.key === '3') setFulcrum('near-hand', true);
    } else if (step === 3) {
      if (e.key === '+' || e.key === '=' || e.code === 'NumpadAdd') {
        e.preventDefault();
        adjustApples(1);
      } else if (e.key === '-' || e.key === '_' || e.code === 'NumpadSubtract') {
        e.preventDefault();
        adjustApples(-1);
      }
    }
  }, { signal });

  if (reducedMotionMq && typeof reducedMotionMq.addEventListener === 'function') {
    reducedMotionMq.addEventListener('change', (ev) => {
      reducedMotion = ev.matches;
    }, { signal });
  }

  // --- Layout ResizeObserver ---
  function layout() {
    const rectW = Math.round(labEl.clientWidth - 24);
    const nextW = clamp(rectW > 0 ? rectW : 640, 290, 800);
    const narrow = labEl.clientWidth < 560;
    labEl.classList.toggle('is-narrow', narrow);
    const ratio = narrow ? 1.1 : 1.6;
    const nextH = clamp(Math.round(nextW / ratio), 240, 480);
    dpr = Math.min(typeof window !== 'undefined' && window.devicePixelRatio ? window.devicePixelRatio : 1, 2);
    w = nextW;
    h = nextH;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    draw();
  }

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => layout()) : null;
  if (ro) ro.observe(labEl);

  // --- Test Hook ---
  function snapPhysics() {
    tilt1 = getTiltTarget(1);
    tilt1Vel = 0;
    fulcrumVisualT = FULCRUM_MAP[fulcrumPos].t;
    tilt2 = getTiltTarget(2);
    tilt2Vel = 0;
    const hands = calcEffortHands(fulcrumPos);
    const liftSuccess = step2Pressed && hands <= 3;
    rockLift = liftSuccess ? (hands === 1 ? 26 : 14) : 0;
    rockRoll = liftSuccess ? (hands === 1 ? Math.min(34, w * 0.065) : Math.min(18, w * 0.032)) : 0;
    rockAngle = liftSuccess ? (hands === 1 ? -0.9 : -0.45) : 0;
    tilt3 = getTiltTarget(3);
    tilt3Vel = 0;
  }

  function getState() {
    const hands = calcEffortHands(fulcrumPos);
    const apples = getApplesCount();
    const balanced = apples === 4;
    const rockLifted = Boolean(step2Pressed && hands <= 3);
    const tiltTarget = getTiltTarget(step);
    return {
      step,
      phase: phases[step],
      dadSeated,
      ryanUp: dadSeated,
      fulcrumPos,
      effortHands: hands,
      rockLifted,
      apples,
      balanced,
      tilt: round3(tiltTarget)
    };
  }

  const hook = {
    setStep(n) {
      setStep(n);
      snapPhysics();
      draw();
      return getState();
    },
    setParam(key, value) {
      if (key === 'step') {
        setStep(value);
      } else if (key === 'phase' && (value === 'guess' || value === 'try' || value === 'result')) {
        phases[step] = value;
      } else if (key === 'guess') {
        guesses[step] = Number(value);
      } else if (key === 'dadSeated') {
        dadSeated = Boolean(value);
      } else if (key === 'fulcrumPos') {
        setFulcrum(value, false);
      } else if (key === 'apples') {
        setApplesExact(value);
        prevBalanced = getApplesCount() === 4;
      } else if (key === 'pressing') {
        step2Pressed = Boolean(value);
      }
      snapPhysics();
      renderUI();
      draw();
      return getState();
    },
    run() {
      if (step === 1) {
        phases[1] = 'result';
        dadSeated = true;
      } else if (step === 2) {
        step2Pressed = true;
        const hands = calcEffortHands(fulcrumPos);
        if (hands === 1) { step2AttemptMsg = null; phases[2] = 'result'; }
        else if (hands === 3) { step2AttemptMsg = 'mid'; if (phases[2] === 'guess') phases[2] = 'try'; }
        else { step2AttemptMsg = 'fail'; if (phases[2] === 'guess') phases[2] = 'try'; }
      } else if (step === 3) {
        setApplesExact(4);
        prevBalanced = true;
        phases[3] = 'result';
      }
      snapPhysics();
      renderUI();
      draw();
      return getState();
    },
    state: getState
  };

  if (typeof window !== 'undefined') {
    window.__labs ||= {};
    window.__labs[LAB_ID] = hook;
  }

  // --- Poster snapshot & init ---
  layout();
  if (ctx.shot === 'poster') {
    step = 1;
    phases[1] = 'result';
    guesses[1] = 0;
    dadSeated = true;
    elapsed = 1.4;
    snapPhysics();
    const g = getStep1Geo();
    sparkles = [
      { x: g.fx - g.seatDist - 26, y: g.fy - 78, vx: 0, vy: 0, life: 0.1, maxLife: 1, size: 7, color: '#ffd86b' },
      { x: g.fx - g.seatDist + 24, y: g.fy - 86, vx: 0, vy: 0, life: 0.1, maxLife: 1, size: 6, color: '#fff7d4' },
      { x: g.fx - g.seatDist + 4, y: g.fy - 98, vx: 0, vy: 0, life: 0.1, maxLife: 1, size: 8, color: '#ffd86b' }
    ];
    renderUI();
    draw();
  } else {
    snapPhysics();
    renderUI();
    draw();
  }

  let offTick = null;
  if (typeof ctx.onTick === 'function') {
    offTick = ctx.onTick(tick);
  }

  function reset() {
    resetStep(1);
    resetStep(2);
    resetStep(3);
    step = 1;
    snapPhysics();
    renderUI();
    draw();
  }

  function destroy() {
    if (ro) ro.disconnect();
    if (typeof offTick === 'function') {
      try { offTick(); } catch {}
    }
    if (localAudioCtx && typeof localAudioCtx.close === 'function') {
      try { localAudioCtx.close(); } catch {}
      localAudioCtx = null;
    }
    if (typeof window !== 'undefined' && window.__labs && window.__labs[LAB_ID] === hook) {
      delete window.__labs[LAB_ID];
    }
  }

  return { reset, destroy };
}
