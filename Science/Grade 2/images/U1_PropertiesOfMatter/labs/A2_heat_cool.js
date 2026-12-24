export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden;display:flex;flex-direction:column;gap:12px}.lab,.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;gap:6px;min-width:0;flex-wrap:nowrap}.lab .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;background:#fdf6ea;border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;line-height:0}.lab-canvas{display:block;width:100%;touch-action:none;cursor:pointer}.lab-panel{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:12px;align-items:stretch}.lab.is-narrow .lab-panel{grid-template-columns:minmax(0,1fr)}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-msg{justify-content:space-between}.lab-q{margin:0;font-size:18px;font-weight:700;line-height:1.45;color:var(--ink)}.lab-hint{margin:0;font-size:16px;line-height:1.5;color:var(--muted)}.lab-res{display:flex;flex-direction:column;gap:6px}.lab-verdict{margin:0;font-size:18px;font-weight:700;line-height:1.4;color:var(--pri)}.lab-fact{margin:0;font-size:16px;line-height:1.45;color:var(--ink)}.lab-quote{margin:2px 0 0;padding:8px 10px;background:var(--pri-soft);border-left:4px solid var(--pri);border-radius:8px;font-size:15px;line-height:1.45;color:var(--ink)}.lab-choices{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-choice{width:100%;min-height:46px;padding:8px 12px;display:flex;align-items:center;justify-content:flex-start;text-align:left;gap:8px}.lab-ctrl{justify-content:space-between}.lab-ctrl-top{display:flex;flex-direction:column;gap:8px}.lab-ops-row{display:flex;gap:8px;width:100%}.lab-ops-row .ck-ui-op{flex:1 1 0;min-width:0;min-height:50px;padding:8px 6px;display:inline-flex;align-items:center;justify-content:center;gap:4px;touch-action:none;user-select:none;-webkit-user-select:none}.lab-demo-btn{width:100%;min-height:44px;padding:8px 12px;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-sec{width:100%;min-height:44px;padding:8px 12px;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto;padding-top:4px;width:100%}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-width:0;min-height:44px;padding:8px 6px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab.is-narrow{padding:10px;gap:10px}.lab.is-narrow .ck-ui-tab{padding:6px 4px}.lab.is-narrow .lab-msg,.lab.is-narrow .lab-ctrl{padding:10px 12px}.lab [hidden]{display:none !important}";
export const html = "<div class=\"lab\" role=\"region\" aria-label=\"加熱和冷卻互動實驗\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\">① 冰與水</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\">② 巧克力</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\">③ 鬆餅</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"切換聲音\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" aria-label=\"廚房實驗畫面\"></canvas></div><div class=\"lab-panel\"><div class=\"lab-msg\" data-role=\"msg\"><div class=\"lab-res\" data-role=\"msg-body\"><p class=\"lab-q\" data-role=\"question\"></p><p class=\"lab-hint\" data-role=\"hint\"></p><p class=\"lab-verdict\" data-role=\"verdict\" hidden></p><p class=\"lab-fact\" data-role=\"fact\" hidden></p><p class=\"lab-quote\" data-role=\"quote\" hidden></p></div><div class=\"lab-choices\" data-role=\"choices\"></div></div><div class=\"lab-ctrl\" data-role=\"ctrl\"><div class=\"lab-ctrl-top\" data-role=\"ctrl-ops\" hidden><div class=\"lab-ops-row\"><button type=\"button\" class=\"ck-ui-op\" data-role=\"heat\">🔥 加熱</button><button type=\"button\" class=\"ck-ui-op\" data-role=\"cool\">❄️ 冷卻</button></div><button type=\"button\" class=\"ck-ui-op lab-demo-btn\" data-role=\"demo\">示範</button></div><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\" hidden>再試一次</button><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div></div>";
const STEPS = {
  1: {
    question: '一直加熱這塊冰，最後會變成什麼？',
    guessHint: '先猜一猜，再動手試試看！',
    correct: 'vapor',
    choices: [
      { id: 'water', label: '💧 只會變成水' },
      { id: 'vapor', label: '☁️ 變成水，再變成水蒸氣' },
    ],
    rightText: '猜對了！冰變成水，水再變成水蒸氣。',
    wrongText: '差一點！冰變成水，水再變成水蒸氣。',
    fact: '冷卻，水又會變回冰。',
    factRefrozen: '看，水真的又變回冰了！',
    quote: '課本說：加熱也可以使物質從液體變成氣體。',
  },
  2: {
    question: '融化的巧克力冷卻後，會變回固體嗎？',
    guessHint: '先猜一猜，再動手試試看！',
    correct: 'yes',
    choices: [
      { id: 'yes', label: '🍫 會變回來' },
      { id: 'no', label: '🙅 不會' },
    ],
    rightText: '猜對了！巧克力變過去，又能變回來。',
    wrongText: '差一點！巧克力變過去，又能變回來。',
    fact: '這是可逆的變化。',
    quote: '課本說：冷卻又可以讓它變回固體巧克力。',
  },
  3: {
    question: '煎好的鬆餅冷卻後，會變回麵糊嗎？',
    guessHint: '先猜一猜，再動手試試看！',
    correct: 'no',
    choices: [
      { id: 'yes', label: '🥞 會變回麵糊' },
      { id: 'no', label: '🙅 不會' },
    ],
    rightText: '猜對了！鬆餅變不回麵糊。',
    wrongText: '差一點！鬆餅變不回麵糊。',
    fact: '這是不可逆的變化。',
    quote: '課本說：煎熟的鬆餅就無法變回液態的麵糊。',
  },
};

const FORM_INFO = {
  ice: { label: '固體（冰）', color: '#6fc3e3' },
  water: { label: '液體（水）', color: '#349ec9' },
  vapor: { label: '氣體（水蒸氣）', color: '#8ba8b6' },
  chocSolid: { label: '固體（巧克力）', color: '#6f3e26' },
  chocLiquid: { label: '液體（巧克力）', color: '#9c522c' },
  batter: { label: '液體（麵糊）', color: '#e6c665' },
  pancake: { label: '固體（鬆餅）', color: '#d88c36' },
};

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);

function roundRectPath(c, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  c.beginPath();
  c.moveTo(x + rad, y);
  c.arcTo(x + w, y, x + w, y + h, rad);
  c.arcTo(x + w, y + h, x, y + h, rad);
  c.arcTo(x, y + h, x, y, rad);
  c.arcTo(x, y, x + w, y, rad);
  c.closePath();
}

export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const stage = root.querySelector('[data-role="stage"]');
  const canvas = root.querySelector('[data-role="canvas"]');
  const c = canvas.getContext('2d');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-role="mute"]');
  const qEl = root.querySelector('[data-role="question"]');
  const hintEl = root.querySelector('[data-role="hint"]');
  const verdictEl = root.querySelector('[data-role="verdict"]');
  const factEl = root.querySelector('[data-role="fact"]');
  const quoteEl = root.querySelector('[data-role="quote"]');
  const choicesEl = root.querySelector('[data-role="choices"]');
  const ctrlOpsEl = root.querySelector('[data-role="ctrl-ops"]');
  const heatBtn = root.querySelector('[data-role="heat"]');
  const coolBtn = root.querySelector('[data-role="cool"]');
  const demoBtn = root.querySelector('[data-role="demo"]');
  const retryBtn = root.querySelector('[data-role="retry"]');
  const prevBtn = root.querySelector('[data-role="prev"]');
  const nextBtn = root.querySelector('[data-role="next"]');

  const signal = ctx && ctx.signal ? ctx.signal : undefined;
  const isPoster = Boolean(ctx && ctx.shot === 'poster');
  const opt = signal ? { signal } : undefined;

  let reducedMotion = false;
  let mq = null;
  if (typeof window !== 'undefined' && window.matchMedia) {
    mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion = mq.matches;
    const onMq = () => { reducedMotion = mq.matches; };
    if (mq.addEventListener) mq.addEventListener('change', onMq, opt);
  }

  // Audio synthesizer synced with ctx.audio
  let localAudio = null;
  let localMuted = false;

  function isMuted() {
    if (ctx && ctx.audio && typeof ctx.audio.muted === 'boolean') return ctx.audio.muted;
    return localMuted;
  }

  function updateMuteUI() {
    const m = isMuted();
    muteBtn.textContent = m ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '靜音');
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
    updateMuteUI();
  }

  function getAudioCtx() {
    if (isMuted()) return null;
    if (ctx && ctx.audio && ctx.audio.ctx && ctx.audio.ctx.state !== 'closed') {
      if (ctx.audio.ctx.state === 'suspended') {
        ctx.audio.ctx.resume().catch(() => {});
      }
      return ctx.audio.ctx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!localAudio) {
      try { localAudio = new AC(); } catch (_) { return null; }
    }
    if (localAudio.state === 'suspended') {
      localAudio.resume().catch(() => {});
    }
    return localAudio;
  }

  function playTone(freq, freqEnd, dur, type, vol, delay = 0) {
    if (isPoster || isMuted()) return;
    const ac = getAudioCtx();
    if (!ac) return;
    try {
      const t0 = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      if (freqEnd && freqEnd !== freq) {
        osc.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
      }
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(vol || 0.08, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (_) {}
  }

  const sfx = {
    click() { playTone(520, 420, 0.055, 'triangle', 0.06); },
    pop() { playTone(320, 620, 0.09, 'sine', 0.07); },
    bubble() { playTone(380 + Math.random() * 140, 740, 0.06, 'sine', 0.032); },
    ding() {
      playTone(659, 659, 0.24, 'sine', 0.08, 0);
      playTone(880, 880, 0.34, 'sine', 0.08, 0.09);
      playTone(1046, 1046, 0.42, 'triangle', 0.05, 0.18);
    },
    softNo() {
      playTone(392, 349, 0.16, 'triangle', 0.055, 0);
      playTone(330, 294, 0.2, 'triangle', 0.05, 0.11);
    },
    shake() {
      playTone(260, 220, 0.12, 'triangle', 0.06, 0);
      playTone(230, 200, 0.14, 'triangle', 0.05, 0.14);
    },
  };

  // Layout state
  let W = 640;
  let H = 400;
  let dpr = 1;
  let isNarrow = false;
  let thermoRect = { x: 0, y: 0, w: 0, h: 0, tubeTop: 0, tubeBot: 0 };

  // Simulation state
  const state = {
    step: 1,
    phase: 'guess', // 'guess' | 'act' | 'result'
    guess: null,
    temp: 8,
    form: 'ice',
    melted: false,
    refrozen: false,
    cooked: false,
    hasBoiled: false,
    waterLevel: 1,
    iceMeltVis: 0,
    chocMeltVis: 0,
    cookFrac: 0,
    resultDelay: 0,
    pendingResult: false,
    coolBubbleT: 0,
    mayaShakeT: 0,
    mayaCheerT: 0,
    showCantRevert: false,
  };

  // Input & demo flags
  let btnHeat = false;
  let btnCool = false;
  let keyHeat = false;
  let keyCool = false;
  let ptrHeat = false;
  let ptrCool = false;
  let draggingThermo = false;
  let demoStage = null; // null | 's1_heat' | 's1_cool' | 's2_heat' | 's2_pause' | 's2_cool' | 's3_heat' | 's3_pause' | 's3_cool'
  let demoTimer = 0;

  // Visual particles & timers
  let elapsed = 0;
  let bubbleSfxT = 0;
  let steamTimer = 0;
  let frostTimer = 0;
  let lastT = null;
  const steamPuffs = [];
  const bubbles = [];
  const sparkles = [];
  const snowflakes = [];
  const batterHoles = [];

  for (let i = 0; i < 11; i++) {
    batterHoles.push({
      rx: (Math.sin(i * 1.9) * 0.65),
      ry: (Math.cos(i * 2.7) * 0.6),
      r: 0.055 + (i % 3) * 0.022,
      t: 0.25 + (i % 5) * 0.14,
    });
  }

  function initStep(n, keepGuess = false) {
    state.step = clamp(Math.round(n) || 1, 1, 3);
    state.phase = keepGuess && state.guess ? 'act' : 'guess';
    if (!keepGuess) state.guess = null;
    state.melted = false;
    state.refrozen = false;
    state.cooked = false;
    state.hasBoiled = false;
    state.waterLevel = 1;
    state.iceMeltVis = 0;
    state.chocMeltVis = 0;
    state.cookFrac = 0;
    state.resultDelay = 0;
    state.pendingResult = false;
    state.mayaShakeT = 0;
    state.mayaCheerT = 0;
    state.showCantRevert = false;
    demoStage = null;
    demoTimer = 0;
    btnHeat = btnCool = ptrHeat = ptrCool = keyHeat = keyCool = false;
    steamPuffs.length = 0;
    bubbles.length = 0;
    sparkles.length = 0;
    snowflakes.length = 0;

    if (state.step === 1) {
      state.temp = 8;
      state.form = 'ice';
    } else if (state.step === 2) {
      state.temp = 20;
      state.form = 'chocSolid';
    } else {
      state.temp = 20;
      state.form = 'batter';
    }
    syncUI();
    draw();
  }

  function spawnSparkles(cx, cy, count = 14) {
    if (reducedMotion || isPoster) return;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.35;
      const spd = 28 + Math.random() * 52;
      sparkles.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        life: 0,
        max: 0.75 + Math.random() * 0.45,
        size: 5 + Math.random() * 5,
        color: i % 3 === 0 ? '#f2a28a' : (i % 3 === 1 ? '#ffd059' : '#6ecfe0'),
      });
    }
  }

  function updateFormFromTemp(directSet = false) {
    const t = state.temp;
    if (state.step === 1) {
      if (directSet) {
        if (t >= 78) {
          state.form = 'vapor';
          state.melted = true;
          state.hasBoiled = true;
          state.iceMeltVis = 1;
        } else if (t >= 45) {
          state.form = 'water';
          state.melted = true;
          state.iceMeltVis = 1;
        } else {
          if (state.melted && t <= 34) state.refrozen = true;
          state.form = 'ice';
          state.iceMeltVis = clamp((t - 26) / 18, 0, 1);
        }
        return;
      }
      if (t >= 78) {
        if (state.form !== 'vapor') sfx.pop();
        state.form = 'vapor';
        state.melted = true;
        state.hasBoiled = true;
        if (state.phase === 'act' && !state.pendingResult) {
          state.pendingResult = true;
          state.resultDelay = 0.65;
        }
      } else if (t >= 45) {
        if (state.form === 'ice') sfx.pop();
        state.form = 'water';
        state.melted = true;
      } else if (state.form === 'vapor' && t < 78) {
        state.form = 'water';
      } else if (t <= 34) {
        if (state.form === 'water') {
          sfx.pop();
          state.refrozen = true;
          state.mayaCheerT = 0.8;
        }
        state.form = 'ice';
      } else if (!state.melted) {
        state.form = 'ice';
      }
    } else if (state.step === 2) {
      if (directSet) {
        if (t >= 52) {
          state.form = 'chocLiquid';
          state.melted = true;
          state.chocMeltVis = 1;
        } else {
          if (state.melted && t <= 30) state.refrozen = true;
          state.form = 'chocSolid';
          state.chocMeltVis = clamp((t - 32) / 22, 0, 1);
        }
        return;
      }
      if (t >= 52) {
        if (state.form !== 'chocLiquid') sfx.pop();
        state.form = 'chocLiquid';
        state.melted = true;
      } else if (t <= 30) {
        if (state.form === 'chocLiquid') {
          sfx.pop();
          state.form = 'chocSolid';
          if (state.melted && !state.refrozen) {
            state.refrozen = true;
            if (state.phase === 'act' && !state.pendingResult) {
              state.pendingResult = true;
              state.resultDelay = 0.35;
            }
          } else if (state.melted) {
            state.refrozen = true;
          }
        } else {
          state.form = 'chocSolid';
        }
      }
    } else {
      if (directSet && t >= 68) {
        state.cookFrac = 1;
        state.cooked = true;
      }
      if (state.cookFrac >= 0.98 || (t >= 68 && state.cookFrac >= 0.72)) {
        if (!state.cooked) {
          state.cooked = true;
          state.cookFrac = 1;
          sfx.pop();
        }
        state.form = 'pancake';
      } else {
        state.form = state.cooked ? 'pancake' : 'batter';
      }
      if (state.cooked && t <= 32) {
        if (!state.showCantRevert) {
          state.showCantRevert = true;
          state.mayaShakeT = 1.25;
          sfx.shake();
          if (state.phase === 'act' && !state.pendingResult) {
            state.pendingResult = true;
            state.resultDelay = 0.45;
          }
        }
      } else if (state.cooked && t > 44) {
        state.showCantRevert = false;
      }
    }
  }

  function finishResult() {
    state.pendingResult = false;
    state.resultDelay = 0;
    if (state.phase !== 'result') {
      state.phase = 'result';
      const s = STEPS[state.step];
      if (state.guess === s.correct) {
        sfx.ding();
        state.mayaCheerT = 1.4;
        const layout = getLayout();
        spawnSparkles(layout.stoveX, layout.burnerY - 58 * layout.s, 14);
      } else {
        sfx.softNo();
      }
      syncUI();
    }
  }

  function applyTempNudge(delta) {
    if (state.phase === 'guess' || isPoster) return;
    demoStage = null;
    state.temp = clamp(state.temp + delta, 0, 100);
    if (state.step === 3 && state.temp > 38 && !state.cooked) {
      state.cookFrac = Math.max(state.cookFrac, clamp((state.temp - 38) / 30, 0, 1));
    }
    updateFormFromTemp(false);
    sfx.click();
    syncUI();
  }

  function isHeatingActive() {
    return btnHeat || keyHeat || ptrHeat || demoStage === 's1_heat' || demoStage === 's2_heat' || demoStage === 's3_heat';
  }

  function isCoolingActive() {
    return btnCool || keyCool || ptrCool || demoStage === 's1_cool' || demoStage === 's2_cool' || demoStage === 's3_cool';
  }

  function syncUI() {
    const s = STEPS[state.step];
    tabs.forEach((btn) => {
      const idx = Number(btn.dataset.step);
      const active = idx === state.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    prevBtn.disabled = state.step <= 1;
    nextBtn.disabled = state.step >= 3;

    // Choices
    if (choicesEl.dataset.step !== String(state.step)) {
      choicesEl.dataset.step = String(state.step);
      choicesEl.textContent = '';
      s.choices.forEach((ch) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice';
        b.dataset.choice = ch.id;
        b.textContent = ch.label;
        choicesEl.appendChild(b);
      });
    }
    Array.from(choicesEl.querySelectorAll('.ck-ui-choice')).forEach((b) => {
      b.classList.toggle('is-selected', b.dataset.choice === state.guess);
      b.disabled = state.phase !== 'guess';
    });

    const isGuess = state.phase === 'guess';
    const isAct = state.phase === 'act';
    const isRes = state.phase === 'result';

    ctrlOpsEl.hidden = isGuess;
    retryBtn.hidden = isGuess;
    qEl.hidden = isRes;
    hintEl.hidden = isRes;
    verdictEl.hidden = !isRes;
    factEl.hidden = !isRes;
    quoteEl.hidden = !isRes;

    qEl.textContent = s.question;
    if (isGuess) {
      hintEl.textContent = s.guessHint;
    } else if (isAct) {
      if (state.step === 1) {
        if (state.form === 'ice' && !state.melted) {
          hintEl.textContent = '按住「加熱」，看冰塊怎麼變！';
        } else if (state.form === 'ice' && state.refrozen) {
          hintEl.textContent = '水又變回冰了，少了一點點！';
        } else if (state.form === 'vapor') {
          hintEl.textContent = '水冒出白色的水蒸氣了！';
        } else {
          hintEl.textContent = '冰變成水了！繼續按住「加熱」。';
        }
      } else if (state.step === 2) {
        hintEl.textContent = state.melted
          ? '融化了！按住「冷卻」試試看。'
          : '按住「加熱」，讓巧克力融化！';
      } else {
        hintEl.textContent = state.cooked
          ? '煎好了！按住「冷卻」看看。'
          : '按住「加熱」，煎這片麵糊！';
      }
    } else {
      const right = state.guess === s.correct;
      verdictEl.textContent = right ? s.rightText : s.wrongText;
      if (state.step === 1 && state.refrozen) {
        factEl.textContent = s.factRefrozen;
      } else {
        factEl.textContent = s.fact;
      }
      quoteEl.textContent = s.quote;
    }

    heatBtn.classList.toggle('is-on', isHeatingActive());
    coolBtn.classList.toggle('is-on', isCoolingActive());
    demoBtn.classList.toggle('is-on', demoStage !== null);
    updateMuteUI();
  }

  function startDemo() {
    if (isPoster) return;
    if (state.phase === 'guess') {
      state.phase = 'act';
    }
    btnHeat = btnCool = ptrHeat = ptrCool = keyHeat = keyCool = false;
    demoTimer = 0;
    if (state.step === 1) {
      if (state.form === 'vapor' && state.phase === 'result') {
        demoStage = 's1_cool';
      } else {
        state.temp = Math.min(state.temp, 16);
        demoStage = 's1_heat';
      }
    } else if (state.step === 2) {
      state.melted = false;
      state.refrozen = false;
      state.temp = 20;
      state.form = 'chocSolid';
      state.chocMeltVis = 0;
      demoStage = 's2_heat';
    } else {
      if (state.cooked && state.phase === 'result') {
        demoStage = 's3_cool';
      } else {
        state.cookFrac = 0;
        state.cooked = false;
        state.showCantRevert = false;
        state.temp = 20;
        state.form = 'batter';
        demoStage = 's3_heat';
      }
    }
    sfx.click();
    syncUI();
  }

  function updateDemo(dt) {
    if (!demoStage) return;
    if (demoStage === 's1_heat') {
      if (state.temp >= 90) {
        demoStage = null;
        syncUI();
      }
    } else if (demoStage === 's1_cool') {
      if (state.temp <= 18) {
        demoStage = null;
        syncUI();
      }
    } else if (demoStage === 's2_heat') {
      if (state.temp >= 74) {
        demoStage = 's2_pause';
        demoTimer = 0.7;
      }
    } else if (demoStage === 's2_pause') {
      demoTimer -= dt;
      if (demoTimer <= 0) {
        demoStage = 's2_cool';
        syncUI();
      }
    } else if (demoStage === 's2_cool') {
      if (state.temp <= 20) {
        demoStage = null;
        syncUI();
      }
    } else if (demoStage === 's3_heat') {
      if (state.cooked && state.temp >= 84) {
        demoStage = 's3_pause';
        demoTimer = 0.7;
      }
    } else if (demoStage === 's3_pause') {
      demoTimer -= dt;
      if (demoTimer <= 0) {
        demoStage = 's3_cool';
        syncUI();
      }
    } else if (demoStage === 's3_cool') {
      if (state.temp <= 20) {
        demoStage = null;
        syncUI();
      }
    }
  }

  function stepSim(dt) {
    if (isPoster) return;
    elapsed += dt;
    if (state.mayaShakeT > 0) state.mayaShakeT = Math.max(0, state.mayaShakeT - dt);
    if (state.mayaCheerT > 0) state.mayaCheerT = Math.max(0, state.mayaCheerT - dt);

    const prevForm = state.form;
    const prevHintFlag = `${state.phase}|${state.melted}|${state.refrozen}|${state.cooked}|${state.showCantRevert}`;

    updateDemo(dt);
    const heating = isHeatingActive();
    const cooling = isCoolingActive() && !heating;

    if (state.phase !== 'guess') {
      if (heating) {
        let rate = 21;
        if (state.step === 1) {
          if (state.temp < 30) rate = 20;
          else if (state.temp < 45) rate = 14;
          else if (state.temp < 78) rate = 19;
          else rate = 12;
        } else if (state.step === 2) {
          rate = state.temp >= 34 && state.temp <= 56 ? 16 : 23;
        } else {
          rate = state.temp >= 40 && state.temp <= 70 ? 18 : 24;
        }
        state.temp = Math.min(100, state.temp + rate * dt);
      } else if (cooling) {
        const rate = state.step === 1 && state.temp >= 34 && state.temp <= 46 ? 16 : 24;
        state.temp = Math.max(0, state.temp - rate * dt);
      }
    }

    // Visual transitions
    if (state.step === 1) {
      const targetMelt = state.melted && state.temp > 34 ? 1 : clamp((state.temp - 26) / 19, 0, 1);
      if (state.temp < 34 && state.melted) {
        state.iceMeltVis = lerp(state.iceMeltVis, clamp((state.temp - 20) / 16, 0, 1), Math.min(1, dt * 6));
      } else {
        state.iceMeltVis = lerp(state.iceMeltVis, targetMelt, Math.min(1, dt * 6));
      }
      if (state.form === 'vapor') {
        state.waterLevel = Math.max(0.42, state.waterLevel - dt * 0.045);
      }
    } else if (state.step === 2) {
      const targetC = state.temp >= 52 ? 1 : (state.temp <= 30 ? 0 : clamp((state.temp - 30) / 22, 0, 1));
      state.chocMeltVis = lerp(state.chocMeltVis, targetC, Math.min(1, dt * 6));
    } else {
      if (state.temp > 38 && !state.cooked) {
        const cookRate = ((state.temp - 36) / 30) * 0.48;
        state.cookFrac = Math.min(1, state.cookFrac + cookRate * dt);
      }
    }

    updateFormFromTemp(false);

    if (state.pendingResult) {
      state.resultDelay -= dt;
      if (state.resultDelay <= 0) finishResult();
    }

    const layout = getLayout();
    const s = layout.s;
    const potTopY = layout.burnerY - 82 * s;

    // Spawn boiling bubbles & steam
    if (state.step === 1 && state.temp >= 56 && state.iceMeltVis > 0.55) {
      const freq = state.temp >= 78 ? 16 : (state.temp >= 68 ? 7 : 3);
      if (Math.random() < freq * dt) {
        const maxW = 54 * s;
        bubbles.push({
          rx: (Math.random() * 2 - 1) * maxW * 0.85,
          y: 0,
          r: (2.5 + Math.random() * (state.temp >= 78 ? 4.5 : 2.2)) * s,
          vy: (32 + Math.random() * 35) * s,
          life: 0,
          max: 0.75 + Math.random() * 0.35,
        });
      }
      if (state.temp >= 78) {
        bubbleSfxT -= dt;
        if (bubbleSfxT <= 0) {
          sfx.bubble();
          bubbleSfxT = 0.24 + Math.random() * 0.28;
        }
      }
    }

    if (
      (state.step === 1 && state.form === 'vapor') ||
      (state.step === 2 && state.temp >= 58) ||
      (state.step === 3 && state.cooked && state.temp >= 48)
    ) {
      const isHeavy = state.step === 1 && state.form === 'vapor';
      steamTimer -= dt;
      if (steamTimer <= 0) {
        steamTimer = isHeavy ? 0.13 : 0.38;
        steamPuffs.push({
          x: layout.stoveX + (Math.random() * 2 - 1) * (isHeavy ? 34 : 24) * s,
          y: potTopY + (state.step === 3 ? 28 : 8) * s,
          vx: (Math.random() * 2 - 1) * 14 * s,
          vy: -(isHeavy ? (46 + Math.random() * 26) : (24 + Math.random() * 14)) * s,
          r: (isHeavy ? 12 + Math.random() * 8 : 7 + Math.random() * 4) * s,
          life: 0,
          max: isHeavy ? (1.5 + Math.random() * 0.5) : 1.15,
          alpha: isHeavy ? 0.82 : 0.34,
        });
      }
    }

    if (cooling) {
      frostTimer -= dt;
      if (frostTimer <= 0) {
        frostTimer = 0.16;
        snowflakes.push({
          x: layout.stoveX + (Math.random() * 2 - 1) * 62 * s,
          y: layout.burnerY - 12 * s - Math.random() * 48 * s,
          vx: (Math.random() * 2 - 1) * 18 * s,
          vy: -(16 + Math.random() * 18) * s,
          r: (4 + Math.random() * 3) * s,
          life: 0,
          max: 0.9,
        });
      }
    }

    // Step particles
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      b.life += dt;
      b.y += b.vy * dt;
      if (b.life >= b.max) bubbles.splice(i, 1);
    }
    for (let i = steamPuffs.length - 1; i >= 0; i--) {
      const p = steamPuffs[i];
      p.life += dt;
      p.x += (p.vx + Math.sin(elapsed * 2.5 + i) * 10 * s) * dt;
      p.y += p.vy * dt;
      p.r += (isHeavyStep() ? 16 : 6) * s * dt;
      if (p.life >= p.max) steamPuffs.splice(i, 1);
    }
    for (let i = snowflakes.length - 1; i >= 0; i--) {
      const f = snowflakes[i];
      f.life += dt;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      if (f.life >= f.max) snowflakes.splice(i, 1);
    }
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const sp = sparkles[i];
      sp.life += dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 45 * dt;
      if (sp.life >= sp.max) sparkles.splice(i, 1);
    }

    const nextHintFlag = `${state.phase}|${state.melted}|${state.refrozen}|${state.cooked}|${state.showCantRevert}`;
    if (prevForm !== state.form || prevHintFlag !== nextHintFlag) {
      syncUI();
    } else {
      heatBtn.classList.toggle('is-on', heating);
      coolBtn.classList.toggle('is-on', cooling);
    }
  }

  function isHeavyStep() {
    return state.step === 1 && state.form === 'vapor';
  }

  function getLayout() {
    const counterY = isNarrow ? H * 0.79 : H * 0.77;
    const s = isNarrow
      ? clamp(Math.min(W / 375, H / 340), 0.72, 1.15)
      : clamp(Math.min(W / 640, H / 400), 0.82, 1.25);
    const mayaX = isNarrow ? W * 0.185 : W * 0.17;
    const stoveX = isNarrow ? W * 0.525 : W * 0.51;
    const thermoX = isNarrow ? W * 0.87 : W * 0.855;
    const burnerY = counterY - 56 * s;
    const thermoTop = isNarrow ? Math.max(58, H * 0.185) : Math.max(66, H * 0.175);
    const thermoBot = counterY - 6 * s;
    return { counterY, s, mayaX, stoveX, thermoX, burnerY, thermoTop, thermoBot };
  }

  // Drawing functions
  function drawBackground(L) {
    const { counterY, s } = L;
    // Warm cream wall
    const wallG = c.createLinearGradient(0, 0, 0, counterY);
    wallG.addColorStop(0, '#fdf6e8');
    wallG.addColorStop(1, '#f4e5cd');
    c.fillStyle = wallG;
    c.fillRect(0, 0, W, counterY);

    // Subtle backsplash tile band
    const tileH = 54 * s;
    const tileTop = counterY - tileH;
    c.fillStyle = '#fffaf2';
    c.fillRect(0, tileTop, W, tileH);
    c.strokeStyle = '#ead9c2';
    c.lineWidth = 1;
    const tw = 34 * s;
    const th = 27 * s;
    for (let r = 0; r <= 2; r++) {
      const yy = tileTop + r * th;
      c.beginPath();
      c.moveTo(0, yy);
      c.lineTo(W, yy);
      c.stroke();
    }
    for (let r = 0; r < 2; r++) {
      const off = r % 2 === 0 ? 0 : tw * 0.5;
      for (let xx = -off; xx < W + tw; xx += tw) {
        c.beginPath();
        c.moveTo(xx, tileTop + r * th);
        c.lineTo(xx, tileTop + (r + 1) * th);
        c.stroke();
      }
    }

    // Window on left-center wall
    const winW = (isNarrow ? 94 : 136) * s;
    const winH = (isNarrow ? 76 : 96) * s;
    const winX = isNarrow ? W * 0.08 : W * 0.28;
    const winY = isNarrow ? 58 * s : 46 * s;

    // Soft sunbeam across wall
    c.save();
    c.fillStyle = 'rgba(255, 245, 210, 0.34)';
    c.beginPath();
    c.moveTo(winX + 6, winY + winH);
    c.lineTo(winX + winW - 4, winY + winH);
    c.lineTo(winX + winW + 46 * s, counterY);
    c.lineTo(winX + 20 * s, counterY);
    c.closePath();
    c.fill();
    c.restore();

    // Window frame & sky
    roundRectPath(c, winX - 6 * s, winY - 6 * s, winW + 12 * s, winH + 12 * s, 9 * s);
    c.fillStyle = '#89b3b8';
    c.fill();
    c.strokeStyle = '#6c989d';
    c.lineWidth = 1.5;
    c.stroke();

    c.save();
    roundRectPath(c, winX, winY, winW, winH, 5 * s);
    c.clip();
    const skyG = c.createLinearGradient(0, winY, 0, winY + winH);
    skyG.addColorStop(0, '#c6ebf5');
    skyG.addColorStop(1, '#eef9fc');
    c.fillStyle = skyG;
    c.fillRect(winX, winY, winW, winH);

    // Drifting clouds (living idle animation)
    const cloudShift = ((elapsed * 6) % (winW + 60 * s)) - 30 * s;
    drawCloud(winX + cloudShift, winY + winH * 0.34, 15 * s);
    const cloudShift2 = (((elapsed * 4) + winW * 0.55) % (winW + 60 * s)) - 30 * s;
    drawCloud(winX + cloudShift2, winY + winH * 0.62, 11 * s);

    // Rolling distant hill
    c.fillStyle = '#b4dca8';
    c.beginPath();
    c.moveTo(winX, winY + winH);
    c.quadraticCurveTo(winX + winW * 0.4, winY + winH * 0.72, winX + winW, winY + winH * 0.88);
    c.lineTo(winX + winW, winY + winH);
    c.closePath();
    c.fill();
    c.restore();

    // Mullions
    c.strokeStyle = '#f8f3ea';
    c.lineWidth = 3 * s;
    c.beginPath();
    c.moveTo(winX + winW * 0.5, winY);
    c.lineTo(winX + winW * 0.5, winY + winH);
    c.moveTo(winX, winY + winH * 0.52);
    c.lineTo(winX + winW, winY + winH * 0.52);
    c.stroke();

    // Window sill + tiny herb pot
    roundRectPath(c, winX - 10 * s, winY + winH + 4 * s, winW + 20 * s, 9 * s, 4 * s);
    c.fillStyle = '#f6efe2';
    c.fill();
    c.strokeStyle = '#d3c2ac';
    c.lineWidth = 1;
    c.stroke();

    const sway = Math.sin(elapsed * 1.8) * 2 * s;
    const potX = winX + winW * 0.78;
    const potY = winY + winH + 4 * s;
    c.fillStyle = '#62a86b';
    c.beginPath();
    c.ellipse(potX - 5 * s + sway * 0.6, potY - 19 * s, 4.5 * s, 8 * s, -0.45, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.ellipse(potX + 5 * s + sway, potY - 20 * s, 4.5 * s, 9 * s, 0.42, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#d67e5e';
    c.beginPath();
    c.moveTo(potX - 7 * s, potY - 13 * s);
    c.lineTo(potX + 7 * s, potY - 13 * s);
    c.lineTo(potX + 5.5 * s, potY);
    c.lineTo(potX - 5.5 * s, potY);
    c.closePath();
    c.fill();

    // Hanging utensil rail with spatula (鍋鏟) on upper-right wall
    const railX = isNarrow ? W * 0.55 : W * 0.61;
    const railY = isNarrow ? 66 * s : 64 * s;
    const railW = (isNarrow ? 66 : 96) * s;
    roundRectPath(c, railX, railY, railW, 6 * s, 3 * s);
    c.fillStyle = '#b9895b';
    c.fill();

    // Wooden spatula (鍋鏟)
    drawHangingTool(railX + railW * 0.3, railY + 5 * s, s, 'spatula', Math.sin(elapsed * 1.2) * 0.03);
    // Cute peach oven mitt or ladle
    drawHangingTool(railX + railW * 0.72, railY + 5 * s, s, 'ladle', Math.sin(elapsed * 1.1 + 1.4) * 0.035);

    // Countertop
    const topG = c.createLinearGradient(0, counterY, 0, counterY + 18 * s);
    topG.addColorStop(0, '#e3ba8e');
    topG.addColorStop(1, '#c89563');
    c.fillStyle = topG;
    c.fillRect(0, counterY, W, 16 * s);

    // Subtle wood grain lines
    c.strokeStyle = 'rgba(130, 82, 42, 0.16)';
    c.lineWidth = 1.2;
    for (let i = 0; i < 4; i++) {
      const gy = counterY + (3 + i * 4) * s;
      c.beginPath();
      c.moveTo(0, gy);
      c.bezierCurveTo(W * 0.3, gy + 1.5, W * 0.65, gy - 1.5, W, gy);
      c.stroke();
    }

    // Counter edge shadow + lower cabinets
    c.fillStyle = '#a9774b';
    c.fillRect(0, counterY + 15 * s, W, 3 * s);
    c.fillStyle = '#e4eeec';
    c.fillRect(0, counterY + 18 * s, W, H - (counterY + 18 * s));
    c.fillStyle = 'rgba(31, 52, 54, 0.08)';
    c.fillRect(0, counterY + 18 * s, W, 6 * s);

    // Cabinet doors
    const cabTop = counterY + 28 * s;
    const cabH = H - cabTop;
    if (cabH > 12) {
      const doorCount = isNarrow ? 3 : 4;
      const dw = (W - 24 * s) / doorCount;
      c.strokeStyle = '#c8dad8';
      c.lineWidth = 1.5;
      for (let i = 0; i < doorCount; i++) {
        const dx = 12 * s + i * dw + 4 * s;
        roundRectPath(c, dx, cabTop, dw - 8 * s, cabH - 6 * s, 6 * s);
        c.stroke();
        c.fillStyle = '#b98b5e';
        c.beginPath();
        const kx = i % 2 === 0 ? dx + dw - 18 * s : dx + 10 * s;
        c.arc(kx, cabTop + Math.min(20 * s, cabH * 0.45), 3.6 * s, 0, Math.PI * 2);
        c.fill();
      }
    }
  }

  function drawCloud(x, y, r) {
    c.fillStyle = 'rgba(255,255,255,0.88)';
    c.beginPath();
    c.arc(x, y, r * 0.65, 0, Math.PI * 2);
    c.arc(x + r * 0.55, y - r * 0.2, r * 0.55, 0, Math.PI * 2);
    c.arc(x + r * 1.1, y + r * 0.05, r * 0.5, 0, Math.PI * 2);
    c.arc(x - r * 0.5, y + r * 0.12, r * 0.44, 0, Math.PI * 2);
    c.fill();
  }

  function drawHangingTool(x, y, s, kind, rot) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    // Hook peg
    c.fillStyle = '#6e4e34';
    c.beginPath();
    c.arc(0, 0, 2.5 * s, 0, Math.PI * 2);
    c.fill();
    if (kind === 'spatula') {
      c.fillStyle = '#d3a273';
      roundRectPath(c, -2.5 * s, 2 * s, 5 * s, 29 * s, 2.5 * s);
      c.fill();
      c.strokeStyle = '#9e7045';
      c.lineWidth = 1;
      c.stroke();
      // Spatula blade
      roundRectPath(c, -9 * s, 28 * s, 18 * s, 22 * s, 4 * s);
      c.fillStyle = '#e0b384';
      c.fill();
      c.stroke();
      c.fillStyle = '#f5e7d2';
      c.fillRect(-4.5 * s, 33 * s, 2.5 * s, 11 * s);
      c.fillRect(2 * s, 33 * s, 2.5 * s, 11 * s);
    } else {
      c.fillStyle = '#538e95';
      roundRectPath(c, -2 * s, 2 * s, 4 * s, 30 * s, 2 * s);
      c.fill();
      c.beginPath();
      c.arc(0, 34 * s, 9 * s, 0, Math.PI, false);
      c.closePath();
      c.fillStyle = '#6cb0b8';
      c.fill();
      c.strokeStyle = '#3d7076';
      c.lineWidth = 1;
      c.stroke();
    }
    c.restore();
  }

  function drawMaya(L) {
    const { mayaX, counterY, s } = L;
    const ms = s * (isNarrow ? 0.92 : 1.02);
    const bob = isPoster ? 0 : Math.sin(elapsed * 2.3) * 1.6 * ms;
    const cheerLift = state.mayaCheerT > 0 && !reducedMotion ? Math.abs(Math.sin(elapsed * 10)) * 5 * ms : 0;
    const baseX = mayaX;
    const baseY = counterY - 2 * ms - cheerLift;

    c.save();
    c.translate(baseX, baseY + bob);

    // Subtle soft shadow behind Maya on wall edge
    c.fillStyle = 'rgba(130, 90, 50, 0.14)';
    c.beginPath();
    c.ellipse(0, 2 * ms, 34 * ms, 7 * ms, 0, 0, Math.PI * 2);
    c.fill();

    // Warm orange knit sweater torso
    const swG = c.createLinearGradient(-28 * ms, -54 * ms, 28 * ms, 0);
    swG.addColorStop(0, '#f49a5c');
    swG.addColorStop(1, '#e17a3c');
    c.fillStyle = swG;
    roundRectPath(c, -28 * ms, -56 * ms, 56 * ms, 60 * ms, 20 * ms);
    c.fill();
    c.strokeStyle = '#be5f29';
    c.lineWidth = 1.5;
    c.stroke();

    // Cozy knit sweater stripes
    c.strokeStyle = 'rgba(255, 232, 206, 0.42)';
    c.lineWidth = 2 * ms;
    for (let r = 0; r < 2; r++) {
      c.beginPath();
      c.moveTo(-22 * ms, (-30 + r * 14) * ms);
      c.lineTo(22 * ms, (-30 + r * 14) * ms);
      c.stroke();
    }
    // Cream collar
    c.fillStyle = '#fff5e6';
    c.beginPath();
    c.ellipse(0, -54 * ms, 13 * ms, 6 * ms, 0, 0, Math.PI * 2);
    c.fill();

    // Right arm pointing/thinking/cheering
    c.save();
    const isThinking = state.phase === 'guess';
    const isHappy = state.mayaCheerT > 0 || (state.phase === 'result' && !state.showCantRevert);
    if (isHappy) {
      c.translate(22 * ms, -44 * ms);
      c.rotate(-0.95 + (reducedMotion ? 0 : Math.sin(elapsed * 8) * 0.14));
      roundRectPath(c, -5 * ms, -22 * ms, 11 * ms, 28 * ms, 5.5 * ms);
      c.fillStyle = '#ea8545';
      c.fill();
      c.beginPath();
      c.arc(0.5 * ms, -24 * ms, 6.5 * ms, 0, Math.PI * 2);
      c.fillStyle = '#d99f73';
      c.fill();
    } else if (isThinking) {
      c.translate(18 * ms, -42 * ms);
      c.rotate(-0.42);
      roundRectPath(c, -5 * ms, -24 * ms, 10.5 * ms, 28 * ms, 5 * ms);
      c.fillStyle = '#ea8545';
      c.fill();
      c.beginPath();
      c.arc(0, -26 * ms, 6.2 * ms, 0, Math.PI * 2);
      c.fillStyle = '#d99f73';
      c.fill();
    } else {
      c.translate(24 * ms, -40 * ms);
      c.rotate(0.45);
      roundRectPath(c, -5 * ms, -4 * ms, 10.5 * ms, 26 * ms, 5 * ms);
      c.fillStyle = '#ea8545';
      c.fill();
      c.beginPath();
      c.arc(0, 22 * ms, 6 * ms, 0, Math.PI * 2);
      c.fillStyle = '#d99f73';
      c.fill();
    }
    c.restore();

    // Neck
    c.fillStyle = '#ca8f63';
    c.fillRect(-7 * ms, -65 * ms, 14 * ms, 14 * ms);

    // Head with shake / tilt
    c.save();
    let headRot = 0;
    let headDX = 0;
    if (state.mayaShakeT > 0) {
      headDX = Math.sin(state.mayaShakeT * 18) * (reducedMotion ? 2 : 5) * ms;
      headRot = Math.sin(state.mayaShakeT * 18) * (reducedMotion ? 0.04 : 0.12);
    } else if (state.phase === 'guess') {
      headRot = -0.07;
    } else if (state.showCantRevert) {
      headRot = Math.sin(elapsed * 2.2) * 0.04;
    }
    c.translate(headDX, -88 * ms);
    c.rotate(headRot);

    // Two round curly hair buns (兩個圓髮髻)
    const bunColor = '#2b201c';
    const buns = [[-28, -24], [28, -24]];
    buns.forEach(([bx, by]) => {
      // Hair tie coral accent
      c.fillStyle = '#f2a28a';
      c.beginPath();
      c.arc(bx * 0.72 * ms, by * 0.72 * ms, 6.2 * ms, 0, Math.PI * 2);
      c.fill();
      // Curly bun silhouette
      c.fillStyle = bunColor;
      c.beginPath();
      c.arc(bx * ms, by * ms, 13.5 * ms, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.arc((bx - 6) * ms, (by - 7) * ms, 7.2 * ms, 0, Math.PI * 2);
      c.arc((bx + 6) * ms, (by - 6) * ms, 6.8 * ms, 0, Math.PI * 2);
      c.arc((bx + 2) * ms, (by - 10) * ms, 6.5 * ms, 0, Math.PI * 2);
      c.fill();
    });

    // Hair back volume
    c.fillStyle = bunColor;
    c.beginPath();
    c.arc(0, -3 * ms, 31.5 * ms, 0, Math.PI * 2);
    c.fill();

    // Ears
    c.fillStyle = '#d99f73';
    c.beginPath();
    c.arc(-28 * ms, 4 * ms, 6.5 * ms, 0, Math.PI * 2);
    c.arc(28 * ms, 4 * ms, 6.5 * ms, 0, Math.PI * 2);
    c.fill();

    // Face
    const faceG = c.createRadialGradient(-6 * ms, -4 * ms, 4 * ms, 0, 2 * ms, 30 * ms);
    faceG.addColorStop(0, '#e3b088');
    faceG.addColorStop(1, '#d39567');
    c.fillStyle = faceG;
    c.beginPath();
    c.ellipse(0, 3 * ms, 27.5 * ms, 26 * ms, 0, 0, Math.PI * 2);
    c.fill();

    // Curly bangs across top of forehead
    c.fillStyle = bunColor;
    const bangs = [[-20, -14, 10], [-10, -19, 10.5], [1, -20, 10.5], [12, -18, 10], [21, -13, 9.5]];
    bangs.forEach(([x, y, r]) => {
      c.beginPath();
      c.arc(x * ms, y * ms, r * ms, 0, Math.PI * 2);
      c.fill();
    });

    // Rosy cheeks
    c.fillStyle = 'rgba(242, 134, 118, 0.45)';
    c.beginPath();
    c.ellipse(-16 * ms, 11 * ms, 6.2 * ms, 3.6 * ms, 0, 0, Math.PI * 2);
    c.ellipse(16 * ms, 11 * ms, 6.2 * ms, 3.6 * ms, 0, 0, Math.PI * 2);
    c.fill();

    // Eyes with natural blink
    const blinkCycle = elapsed % 3.6;
    const blinking = !isPoster && blinkCycle > 3.44;
    const eyeHappy = state.mayaCheerT > 0 || (state.phase === 'result' && !state.showCantRevert);

    c.strokeStyle = '#251c18';
    c.fillStyle = '#251c18';
    c.lineWidth = 2.4 * ms;
    c.lineCap = 'round';
    [-10.5, 10.5].forEach((ex) => {
      if (blinking) {
        c.beginPath();
        c.moveTo((ex - 4.2) * ms, 2.5 * ms);
        c.lineTo((ex + 4.2) * ms, 2.5 * ms);
        c.stroke();
      } else if (eyeHappy) {
        c.beginPath();
        c.arc(ex * ms, 4.5 * ms, 4.6 * ms, Math.PI * 1.15, Math.PI * 1.85);
        c.stroke();
      } else {
        c.beginPath();
        c.arc(ex * ms, 2.2 * ms, 3.9 * ms, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.arc((ex - 1.3) * ms, 0.8 * ms, 1.45 * ms, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#251c18';
      }
    });

    // Eyebrows
    c.strokeStyle = '#3b2923';
    c.lineWidth = 1.9 * ms;
    if (state.showCantRevert) {
      c.beginPath();
      c.moveTo(-15 * ms, -6 * ms);
      c.lineTo(-7 * ms, -9 * ms);
      c.moveTo(7 * ms, -9 * ms);
      c.lineTo(15 * ms, -6 * ms);
      c.stroke();
    } else if (isThinking) {
      c.beginPath();
      c.moveTo(-14.5 * ms, -7 * ms);
      c.quadraticCurveTo(-10 * ms, -10 * ms, -6.5 * ms, -7.5 * ms);
      c.moveTo(6.5 * ms, -9 * ms);
      c.quadraticCurveTo(10.5 * ms, -12 * ms, 14.5 * ms, -8.5 * ms);
      c.stroke();
    }

    // Mouth
    c.strokeStyle = '#7e3c2f';
    c.fillStyle = '#d96e5d';
    c.lineWidth = 2 * ms;
    if (state.showCantRevert) {
      c.beginPath();
      c.moveTo(-7 * ms, 15.5 * ms);
      c.quadraticCurveTo(-3.5 * ms, 12.5 * ms, 0, 15.5 * ms);
      c.quadraticCurveTo(3.5 * ms, 18.5 * ms, 7 * ms, 15.5 * ms);
      c.stroke();
    } else if (isHappy) {
      c.beginPath();
      c.arc(0, 11.5 * ms, 7.5 * ms, 0.1 * Math.PI, 0.9 * Math.PI);
      c.closePath();
      c.fill();
      c.stroke();
    } else if (isHeatingActive() && (state.form === 'vapor' || state.temp > 75)) {
      c.beginPath();
      c.ellipse(0, 14.5 * ms, 4.4 * ms, 5.2 * ms, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    } else {
      c.beginPath();
      c.arc(0, 10.8 * ms, 6.2 * ms, 0.18 * Math.PI, 0.82 * Math.PI);
      c.stroke();
    }

    c.restore(); // head
    c.restore(); // Maya

    // Speech bubble when cooled pancake can't revert
    if (state.showCantRevert) {
      const txt = '變不回去了！';
      c.save();
      c.font = `700 ${Math.max(15, Math.round(15 * s))}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
      const tw = c.measureText(txt).width;
      const bw = tw + 22;
      const bh = 34;
      const bx = clamp(baseX - bw * 0.3, 8, W - bw - 8);
      const by = clamp(baseY - 178 * ms, 50, counterY - 155 * ms);
      roundRectPath(c, bx, by, bw, bh, 12);
      c.fillStyle = '#ffffff';
      c.fill();
      c.strokeStyle = '#f2a28a';
      c.lineWidth = 2.5;
      c.stroke();
      // Tail
      const tx = clamp(baseX + 4 * ms, bx + 14, bx + bw - 14);
      c.beginPath();
      c.moveTo(tx - 6, by + bh - 1);
      c.lineTo(tx, by + bh + 9);
      c.lineTo(tx + 7, by + bh - 1);
      c.closePath();
      c.fillStyle = '#ffffff';
      c.fill();
      c.beginPath();
      c.moveTo(tx - 6, by + bh);
      c.lineTo(tx, by + bh + 9);
      c.lineTo(tx + 7, by + bh);
      c.strokeStyle = '#f2a28a';
      c.lineWidth = 2;
      c.stroke();
      c.fillStyle = '#1f3436';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(txt, bx + bw * 0.5, by + bh * 0.5 + 1);
      c.restore();
    }
  }

  function drawStove(L) {
    const { stoveX, counterY, s } = L;
    const sw = 128 * s;
    const sh = 46 * s;
    const sx = stoveX - sw * 0.5;
    const sy = counterY - sh - 6 * s;
    const heating = isHeatingActive();
    const cooling = isCoolingActive() && !heating;

    // Counter drop shadow
    c.fillStyle = 'rgba(110, 70, 35, 0.22)';
    c.beginPath();
    c.ellipse(stoveX, counterY + 2 * s, sw * 0.56, 7 * s, 0, 0, Math.PI * 2);
    c.fill();

    // Rubber feet
    c.fillStyle = '#243a3d';
    roundRectPath(c, sx + 12 * s, counterY - 9 * s, 18 * s, 10 * s, 4 * s);
    c.fill();
    roundRectPath(c, sx + sw - 30 * s, counterY - 9 * s, 18 * s, 10 * s, 4 * s);
    c.fill();

    // Stove body
    const bodyG = c.createLinearGradient(sx, sy, sx, sy + sh);
    bodyG.addColorStop(0, '#5a9096');
    bodyG.addColorStop(1, '#39676d');
    roundRectPath(c, sx, sy, sw, sh, 12 * s);
    c.fillStyle = bodyG;
    c.fill();
    c.strokeStyle = '#2b5257';
    c.lineWidth = 1.6;
    c.stroke();

    // Cream top deck
    roundRectPath(c, sx + 5 * s, sy + 3 * s, sw - 10 * s, 11 * s, 5 * s);
    c.fillStyle = '#f4eee4';
    c.fill();

    // Metal burner ring & grate prongs
    c.fillStyle = '#334247';
    roundRectPath(c, stoveX - 38 * s, sy - 6 * s, 76 * s, 9 * s, 4 * s);
    c.fill();

    // Rotary dial knob
    const dialX = stoveX;
    const dialY = sy + sh * 0.63;
    const dialR = 11.5 * s;
    c.fillStyle = '#fff9f2';
    c.beginPath();
    c.arc(dialX, dialY, dialR, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#284a4f';
    c.lineWidth = 1.5;
    c.stroke();
    const ang = lerp(-2.0, 2.0, state.temp / 100) - Math.PI * 0.5;
    c.strokeStyle = state.temp > 52 ? '#e85a3c' : '#3d99bd';
    c.lineWidth = 3 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(dialX, dialY);
    c.lineTo(dialX + Math.cos(ang) * (dialR - 3 * s), dialY + Math.sin(ang) * (dialR - 3 * s));
    c.stroke();

    // Subtle left cool / right warm dots on stove face
    c.fillStyle = cooling ? '#5ccbf2' : '#7ec1d6';
    c.beginPath();
    c.arc(dialX - 24 * s, dialY, 4.2 * s, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = heating ? '#ff7c3a' : '#f2a28a';
    c.beginPath();
    c.arc(dialX + 24 * s, dialY, 4.2 * s, 0, Math.PI * 2);
    c.fill();

    // Active heating flames under pot
    const flameLevel = heating ? 1 : (state.temp > 68 ? 0.35 : (state.temp > 46 ? 0.16 : 0));
    if (flameLevel > 0) {
      const fBaseY = sy - 3 * s;
      // Warm glow halo
      const glow = c.createRadialGradient(stoveX, fBaseY - 4 * s, 4 * s, stoveX, fBaseY - 4 * s, 48 * s);
      glow.addColorStop(0, `rgba(255, 130, 48, ${0.42 * flameLevel})`);
      glow.addColorStop(1, 'rgba(255, 130, 48, 0)');
      c.fillStyle = glow;
      c.beginPath();
      c.ellipse(stoveX, fBaseY - 3 * s, 48 * s, 20 * s, 0, 0, Math.PI * 2);
      c.fill();

      for (let i = -3; i <= 3; i++) {
        const fx = stoveX + i * 11 * s;
        const flick = isPoster ? Math.sin(i * 1.4) * 3 : Math.sin(elapsed * 22 + i * 1.9) * (reducedMotion ? 1 : 4.2);
        const fh = (14 + (3 - Math.abs(i)) * 3 + flick) * s * (0.45 + 0.55 * flameLevel);
        c.fillStyle = '#ff6b2e';
        c.beginPath();
        c.moveTo(fx - 6 * s, fBaseY);
        c.quadraticCurveTo(fx, fBaseY - fh * 1.35, fx + 6 * s, fBaseY);
        c.fill();
        c.fillStyle = '#ffd14c';
        c.beginPath();
        c.moveTo(fx - 3.3 * s, fBaseY);
        c.quadraticCurveTo(fx, fBaseY - fh * 0.85, fx + 3.3 * s, fBaseY);
        c.fill();
      }
    }

    // Active cooling icy aura
    if (cooling) {
      const cg = c.createRadialGradient(stoveX, sy - 6 * s, 5 * s, stoveX, sy - 6 * s, 54 * s);
      cg.addColorStop(0, 'rgba(110, 212, 245, 0.45)');
      cg.addColorStop(1, 'rgba(110, 212, 245, 0)');
      c.fillStyle = cg;
      c.beginPath();
      c.ellipse(stoveX, sy - 6 * s, 54 * s, 22 * s, 0, 0, Math.PI * 2);
      c.fill();
      // Gently swirling breeze lines
      c.strokeStyle = 'rgba(126, 212, 242, 0.72)';
      c.lineWidth = 2.2 * s;
      c.lineCap = 'round';
      for (let i = 0; i < 2; i++) {
        const off = ((elapsed * 50 + i * 28) % 56) - 28;
        const by = sy - 18 * s - i * 24 * s;
        c.beginPath();
        c.moveTo(stoveX - 44 * s + off * 0.6, by);
        c.quadraticCurveTo(stoveX + off * 0.4, by - 6 * s, stoveX + 34 * s + off * 0.5, by + 2 * s);
        c.stroke();
      }
    }
  }

  function drawGlassPotAndContents(L) {
    const { stoveX, burnerY, s } = L;
    const pw = 104 * s;
    const ph = 78 * s;
    const px = stoveX - pw * 0.5;
    const py = burnerY - ph - 2 * s;

    // Back ear handles
    c.strokeStyle = '#9ac8d1';
    c.lineWidth = 5 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(px + 2 * s, py + 24 * s, 11 * s, Math.PI * 0.65, Math.PI * 1.45);
    c.stroke();
    c.beginPath();
    c.arc(px + pw - 2 * s, py + 24 * s, 11 * s, -Math.PI * 0.45, Math.PI * 0.35);
    c.stroke();

    // Back glass wall
    c.fillStyle = 'rgba(218, 242, 248, 0.42)';
    roundRectPath(c, px, py, pw, ph, 16 * s);
    c.fill();

    // Clip contents inside pot interior
    c.save();
    roundRectPath(c, px + 3 * s, py + 6 * s, pw - 6 * s, ph - 9 * s, 13 * s);
    c.clip();

    if (state.step === 1) {
      drawWaterIceContents(px, py, pw, ph, s);
    } else {
      drawChocolateContents(px, py, pw, ph, s);
    }
    c.restore();

    // Front glass rim, border, curved specular highlights
    c.strokeStyle = '#89bcc6';
    c.lineWidth = 2.4 * s;
    roundRectPath(c, px, py, pw, ph, 16 * s);
    c.stroke();

    // Top oval glass opening
    c.strokeStyle = 'rgba(255,255,255,0.88)';
    c.lineWidth = 2.6 * s;
    c.beginPath();
    c.ellipse(stoveX, py + 4 * s, pw * 0.47, 5.5 * s, 0, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = '#7bb0ba';
    c.lineWidth = 1.6 * s;
    c.beginPath();
    c.ellipse(stoveX, py + 4 * s, pw * 0.47, 5.5 * s, 0, 0, Math.PI * 2);
    c.stroke();

    // Front glass sheen bars
    c.strokeStyle = 'rgba(255,255,255,0.68)';
    c.lineWidth = 4.5 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(px + 13 * s, py + 17 * s);
    c.lineTo(px + 13 * s, py + ph - 17 * s);
    c.stroke();
    c.lineWidth = 2.2 * s;
    c.beginPath();
    c.moveTo(px + pw - 14 * s, py + 22 * s);
    c.lineTo(px + pw - 14 * s, py + ph - 26 * s);
    c.stroke();
  }

  function drawWaterIceContents(px, py, pw, ph, s) {
    const botY = py + ph - 3 * s;
    const cx = px + pw * 0.5;
    const fullWaterH = 52 * s * state.waterLevel;
    const meltT = clamp(state.iceMeltVis, 0, 1);

    // Water layer
    const waterH = fullWaterH * (state.melted ? (state.form === 'ice' ? 0 : 1) : meltT);
    if (waterH > 1.5 * s) {
      const topY = botY - waterH;
      const wg = c.createLinearGradient(0, topY, 0, botY);
      wg.addColorStop(0, '#8fe0f5');
      wg.addColorStop(1, '#4ab3d6');
      c.fillStyle = wg;
      c.beginPath();
      c.moveTo(px, botY + 4 * s);
      const waveAmp = (state.temp >= 78 ? 3.8 : 1.7) * s;
      const waveSpd = state.temp >= 78 ? 9 : 3.4;
      for (let i = 0; i <= 16; i++) {
        const u = i / 16;
        const wx = px + u * pw;
        const wy = topY + Math.sin(u * Math.PI * 3 + elapsed * waveSpd) * waveAmp;
        c.lineTo(wx, wy);
      }
      c.lineTo(px + pw, botY + 4 * s);
      c.closePath();
      c.fill();

      // Surface foam/highlight strip
      c.strokeStyle = 'rgba(255,255,255,0.66)';
      c.lineWidth = 2 * s;
      c.beginPath();
      for (let i = 0; i <= 16; i++) {
        const u = i / 16;
        const wx = px + u * pw;
        const wy = topY + Math.sin(u * Math.PI * 3 + elapsed * waveSpd) * waveAmp;
        if (i === 0) c.moveTo(wx, wy);
        else c.lineTo(wx, wy);
      }
      c.stroke();

      // Rising bubbles
      bubbles.forEach((b) => {
        const by = botY - 4 * s - b.y;
        if (by > topY + 2 * s) {
          c.strokeStyle = 'rgba(255,255,255,0.88)';
          c.fillStyle = 'rgba(255,255,255,0.35)';
          c.lineWidth = 1.4;
          c.beginPath();
          c.arc(cx + b.rx, by, b.r, 0, Math.PI * 2);
          c.fill();
          c.stroke();
        }
      });
    }

    // Ice cube (initial / melting) or refrozen slab
    if (state.form === 'ice' && state.refrozen && state.iceMeltVis < 0.35) {
      // Refrozen solid slab matching reduced waterLevel
      const slabH = Math.max(18 * s, fullWaterH * 0.94);
      const slabW = pw * 0.88;
      const sx = cx - slabW * 0.5;
      const sy = botY - slabH;
      const ig = c.createLinearGradient(sx, sy, sx + slabW, botY);
      ig.addColorStop(0, '#eafcff');
      ig.addColorStop(0.55, '#bae9f7');
      ig.addColorStop(1, '#85cfe8');
      roundRectPath(c, sx, sy, slabW, slabH, 10 * s);
      c.fillStyle = ig;
      c.fill();
      c.strokeStyle = '#6dbad6';
      c.lineWidth = 1.8 * s;
      c.stroke();
      // Frost facet lines
      c.strokeStyle = 'rgba(255,255,255,0.82)';
      c.lineWidth = 1.8 * s;
      c.beginPath();
      c.moveTo(sx + 10 * s, sy + 7 * s);
      c.lineTo(sx + 26 * s, sy + slabH - 7 * s);
      c.moveTo(sx + slabW - 24 * s, sy + 9 * s);
      c.lineTo(sx + slabW - 14 * s, sy + 18 * s);
      c.stroke();
    } else if (!state.melted || (state.form === 'ice' && meltT < 0.95)) {
      const sz = lerp(52, 22, meltT) * s;
      const cr = lerp(7, sz * 0.45, meltT);
      const iy = botY - sz - (meltT > 0.25 ? Math.max(0, waterH - sz * 0.45) : 0);
      const ix = cx - sz * 0.5;
      const ig = c.createLinearGradient(ix, iy, ix + sz, iy + sz);
      ig.addColorStop(0, '#f2fdff');
      ig.addColorStop(0.55, '#c1ecf9');
      ig.addColorStop(1, '#8cd4ec');
      roundRectPath(c, ix, iy, sz, sz, cr);
      c.fillStyle = ig;
      c.fill();
      c.strokeStyle = '#75bdd7';
      c.lineWidth = 1.8 * s;
      c.stroke();
      // Cute internal frost lines & shine
      c.strokeStyle = 'rgba(255,255,255,0.9)';
      c.lineWidth = 2.4 * s;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(ix + sz * 0.22, iy + sz * 0.2);
      c.lineTo(ix + sz * 0.45, iy + sz * 0.2);
      c.moveTo(ix + sz * 0.2, iy + sz * 0.34);
      c.lineTo(ix + sz * 0.2, iy + sz * 0.62);
      c.stroke();
      c.strokeStyle = 'rgba(117, 189, 215, 0.48)';
      c.lineWidth = 1.4 * s;
      c.beginPath();
      c.moveTo(ix + sz * 0.55, iy + sz * 0.38);
      c.lineTo(ix + sz * 0.72, iy + sz * 0.68);
      c.stroke();
    }
  }

  function drawChocolateContents(px, py, pw, ph, s) {
    const cx = px + pw * 0.5;
    const botY = py + ph - 4 * s;
    const m = clamp(state.chocMeltVis, 0, 1);

    if (m < 0.96) {
      // Solid bar (matte molded if refrozen, classic 3x2 grid before first melt)
      const bw = lerp(state.refrozen ? 82 : 68, 94, m) * s;
      const bh = lerp(state.refrozen ? 24 : 44, 19, m) * s;
      const bx = cx - bw * 0.5;
      const by = botY - bh;
      const cg = c.createLinearGradient(bx, by, bx + bw, botY);
      if (state.refrozen) {
        cg.addColorStop(0, '#7c513b');
        cg.addColorStop(1, '#593625');
      } else {
        cg.addColorStop(0, '#7e482b');
        cg.addColorStop(1, '#532c19');
      }
      roundRectPath(c, bx, by, bw, bh, lerp(6, 12, m) * s);
      c.fillStyle = cg;
      c.fill();
      c.strokeStyle = '#3d1f11';
      c.lineWidth = 1.6 * s;
      c.stroke();

      if (!state.refrozen) {
        // Classic 3x2 grid lines fading away as it melts
        c.save();
        c.globalAlpha = 1 - m;
        c.strokeStyle = '#472413';
        c.lineWidth = 2 * s;
        for (let col = 1; col <= 2; col++) {
          const lx = bx + (bw * col) / 3;
          c.beginPath();
          c.moveTo(lx, by + 3 * s);
          c.lineTo(lx, by + bh - 3 * s);
          c.stroke();
        }
        c.beginPath();
        c.moveTo(bx + 3 * s, by + bh * 0.5);
        c.lineTo(bx + bw - 3 * s, by + bh * 0.5);
        c.stroke();
        // Subtle matte bevel highlights
        c.strokeStyle = 'rgba(255, 224, 198, 0.25)';
        c.lineWidth = 1.8 * s;
        for (let r = 0; r < 2; r++) {
          for (let col = 0; col < 3; col++) {
            const ox = bx + (bw * col) / 3 + 4 * s;
            const oy = by + (bh * r) / 2 + 4 * s;
            c.strokeRect(ox, oy, bw / 3 - 8 * s, bh / 2 - 8 * s);
          }
        }
        c.restore();
      } else {
        // Soft matte velvety texture on refrozen slab (no wet glossy shine)
        c.fillStyle = 'rgba(255, 232, 212, 0.14)';
        for (let i = 0; i < 4; i++) {
          c.beginPath();
          c.ellipse(bx + (14 + i * 18) * s, by + bh * 0.45, 7 * s, 3 * s, -0.1, 0, Math.PI * 2);
          c.fill();
        }
      }
    }

    // Melted glossy chocolate pool layer
    if (m > 0.08) {
      const lh = lerp(10, 26, m) * s;
      const topY = botY - lh;
      const lg = c.createLinearGradient(0, topY, 0, botY);
      lg.addColorStop(0, '#854523');
      lg.addColorStop(1, '#4b2310');
      c.save();
      c.globalAlpha = clamp(m * 1.15, 0, 1);
      c.fillStyle = lg;
      c.beginPath();
      c.moveTo(px, botY + 4 * s);
      for (let i = 0; i <= 14; i++) {
        const u = i / 14;
        const wx = px + u * pw;
        const wy = topY + Math.sin(u * Math.PI * 2.5 + elapsed * 3.1) * 2 * s * m;
        c.lineTo(wx, wy);
      }
      c.lineTo(px + pw, botY + 4 * s);
      c.closePath();
      c.fill();

      // Bright glossy wet sheen streaks (表面發亮!)
      c.strokeStyle = 'rgba(255, 236, 214, 0.72)';
      c.lineWidth = 3 * s;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(px + 14 * s, topY + 5 * s);
      c.quadraticCurveTo(px + pw * 0.36, topY + 1 * s, px + pw * 0.56, topY + 4.5 * s);
      c.stroke();
      c.lineWidth = 2 * s;
      c.beginPath();
      c.moveTo(px + pw * 0.68, topY + 5 * s);
      c.lineTo(px + pw * 0.82, topY + 5 * s);
      c.stroke();
      c.restore();
    }
  }

  function drawFryingPanAndPancake(L) {
    const { stoveX, burnerY, s } = L;
    const rx = 56 * s;
    const ry = 17 * s;
    const panBaseY = burnerY - 3 * s;
    const panTopY = panBaseY - 22 * s;

    // Wooden handle angled cleanly up-right (stays well left of thermometer)
    c.save();
    c.translate(stoveX + rx * 0.78, panTopY + 5 * s);
    c.rotate(-0.82);
    c.fillStyle = '#3b474d';
    roundRectPath(c, -2 * s, -4.5 * s, 14 * s, 9 * s, 3 * s);
    c.fill();
    c.fillStyle = '#b98253';
    roundRectPath(c, 9 * s, -5.5 * s, 34 * s, 11 * s, 5.5 * s);
    c.fill();
    c.strokeStyle = '#7e522e';
    c.lineWidth = 1.4;
    c.stroke();
    c.fillStyle = '#fdf6e8';
    c.beginPath();
    c.arc(36 * s, 0, 2.5 * s, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // Skillet outer body
    const pg = c.createLinearGradient(stoveX - rx, panTopY, stoveX + rx, panBaseY);
    pg.addColorStop(0, '#4f5d64');
    pg.addColorStop(1, '#2f3a40');
    c.fillStyle = pg;
    c.beginPath();
    c.ellipse(stoveX, panTopY, rx, ry, 0, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.moveTo(stoveX - rx, panTopY);
    c.lineTo(stoveX - rx * 0.84, panBaseY);
    c.ellipse(stoveX, panBaseY, rx * 0.84, 7 * s, 0, Math.PI, 0, true);
    c.lineTo(stoveX + rx, panTopY);
    c.closePath();
    c.fill();
    c.strokeStyle = '#242c30';
    c.lineWidth = 1.6 * s;
    c.stroke();

    // Dark interior pan floor
    c.fillStyle = '#3d494f';
    c.beginPath();
    c.ellipse(stoveX, panTopY + 1 * s, rx - 5 * s, ry - 4 * s, 0, 0, Math.PI * 2);
    c.fill();

    // Batter -> Pancake transition (strictly one-way!)
    const f = clamp(state.cookFrac, 0, 1);
    const prx = lerp(38, 43, f) * s;
    const pry = lerp(10.5, 11.5, f) * s;
    const thickness = lerp(2.5, 10.5, ease(f)) * s;
    const py = panTopY + 2 * s - thickness * 0.5;

    // Interpolate RGB from pale batter cream to warm toasted golden pancake
    const topR = Math.round(lerp(247, 232, f));
    const topG = Math.round(lerp(231, 166, f));
    const topB = Math.round(lerp(166, 76, f));
    const edgeR = Math.round(lerp(228, 178, f));
    const edgeG = Math.round(lerp(202, 106, f));
    const edgeB = Math.round(lerp(116, 42, f));

    // Pancake side thickness rim
    if (thickness > 2.8 * s) {
      c.fillStyle = `rgb(${edgeR + 18}, ${edgeG + 20}, ${edgeB + 12})`;
      c.beginPath();
      c.ellipse(stoveX, py + thickness, prx, pry, 0, 0, Math.PI);
      c.lineTo(stoveX - prx, py);
      c.ellipse(stoveX, py, prx, pry, 0, Math.PI, 0, true);
      c.closePath();
      c.fill();
    }

    // Top surface
    const tg = c.createRadialGradient(stoveX - 6 * s, py - 2 * s, 4 * s, stoveX, py, prx);
    tg.addColorStop(0, `rgb(${topR}, ${topG}, ${topB})`);
    tg.addColorStop(0.82, `rgb(${Math.max(0, topR - 14)}, ${Math.max(0, topG - 16)}, ${Math.max(0, topB - 14)})`);
    tg.addColorStop(1, `rgb(${edgeR}, ${edgeG}, ${edgeB})`);
    c.fillStyle = tg;
    c.beginPath();
    c.ellipse(stoveX, py, prx, pry, 0, 0, Math.PI * 2);
    c.fill();

    // Subtle sheen when raw liquid batter
    if (f < 0.35) {
      c.save();
      c.globalAlpha = 0.55 * (1 - f / 0.35);
      c.fillStyle = '#fff9df';
      c.beginPath();
      c.ellipse(stoveX - 12 * s, py - 3 * s, 14 * s, 3.2 * s, -0.1, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    // Cooking bubbles / tiny porous dimple holes (冒小洞)
    if (f > 0.14) {
      batterHoles.forEach((h) => {
        if (f >= h.t) {
          const hx = stoveX + h.rx * prx * 0.72;
          const hy = py + h.ry * pry * 0.72;
          const hr = h.r * prx * 0.85;
          if (f < 0.82 && state.temp >= 46) {
            // Live bubbling dome
            c.fillStyle = 'rgba(255, 240, 194, 0.82)';
            c.strokeStyle = 'rgba(178, 108, 44, 0.65)';
            c.lineWidth = 1;
            c.beginPath();
            c.arc(hx, hy, hr * 1.15, 0, Math.PI * 2);
            c.fill();
            c.stroke();
          } else {
            // Toasted golden air-hole dimple
            c.fillStyle = 'rgba(155, 88, 30, 0.45)';
            c.beginPath();
            c.ellipse(hx, hy, hr, hr * 0.48, 0, 0, Math.PI * 2);
            c.fill();
          }
        }
      });
    }

    // Subtle pan front rim gloss
    c.strokeStyle = 'rgba(255,255,255,0.22)';
    c.lineWidth = 2 * s;
    c.beginPath();
    c.ellipse(stoveX, panTopY, rx - 1 * s, ry, 0, 0.12 * Math.PI, 0.88 * Math.PI);
    c.stroke();
  }

  function drawThermometer(L) {
    const { thermoX, thermoTop, thermoBot, s } = L;
    const cardW = (isNarrow ? 50 : 62) * s;
    const cardX = thermoX - cardW * 0.5;
    const cardH = thermoBot - thermoTop;

    // Store hit box for drag interaction
    const tubeTop = thermoTop + 34 * s;
    const tubeBot = thermoBot - 52 * s;
    thermoRect = { x: cardX - 8, y: thermoTop - 8, w: cardW + 16, h: cardH + 16, tubeTop, tubeBot };

    // Cream rounded backing card
    c.fillStyle = 'rgba(31, 52, 54, 0.12)';
    roundRectPath(c, cardX + 2, thermoTop + 3, cardW, cardH, cardW * 0.45);
    c.fill();
    roundRectPath(c, cardX, thermoTop, cardW, cardH, cardW * 0.45);
    c.fillStyle = '#fffdf9';
    c.fill();
    c.strokeStyle = draggingThermo ? '#1f555c' : '#d2e2e4';
    c.lineWidth = draggingThermo ? 2.5 : 1.6;
    c.stroke();

    // Sun icon at top (no numbers!)
    const sunY = thermoTop + 18 * s;
    const sunPulse = state.temp > 62 ? 1 + (reducedMotion ? 0 : Math.sin(elapsed * 6) * 0.08) : 1;
    c.save();
    c.translate(thermoX, sunY);
    c.scale(sunPulse, sunPulse);
    c.strokeStyle = '#f5ae27';
    c.lineWidth = 2.2 * s;
    c.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8 + (isPoster || reducedMotion ? 0 : elapsed * 0.4);
      c.beginPath();
      c.moveTo(Math.cos(a) * 8.5 * s, Math.sin(a) * 8.5 * s);
      c.lineTo(Math.cos(a) * 12.2 * s, Math.sin(a) * 12.2 * s);
      c.stroke();
    }
    c.fillStyle = '#f9c23b';
    c.beginPath();
    c.arc(0, 0, 6.8 * s, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // Snowflake icon at bottom (no numbers!)
    const snowY = thermoBot - 14 * s;
    const snowPulse = state.temp < 30 ? 1 + (reducedMotion ? 0 : Math.sin(elapsed * 5) * 0.08) : 1;
    drawSnowflake(thermoX, snowY, 8.6 * s * snowPulse, '#4faed1', 1.9 * s);

    // Glass tube background
    const tubeW = 14 * s;
    const bulbR = 12 * s;
    const bulbY = tubeBot + 12 * s;
    roundRectPath(c, thermoX - tubeW * 0.5, tubeTop, tubeW, bulbY - tubeTop, tubeW * 0.5);
    c.fillStyle = '#eef4f5';
    c.fill();
    c.strokeStyle = '#9bb7bc';
    c.lineWidth = 1.6;
    c.stroke();

    // Unlabeled gentle tick marks (no numbers!)
    c.strokeStyle = '#b9cccf';
    c.lineWidth = 1.4;
    for (let i = 0; i <= 4; i++) {
      const ty = lerp(tubeBot, tubeTop + 6 * s, i / 4);
      c.beginPath();
      c.moveTo(thermoX + tubeW * 0.5 + 3 * s, ty);
      c.lineTo(thermoX + tubeW * 0.5 + 8 * s, ty);
      c.moveTo(thermoX - tubeW * 0.5 - 3 * s, ty);
      c.lineTo(thermoX - tubeW * 0.5 - 8 * s, ty);
      c.stroke();
    }

    // Red liquid column scaled directly by temp 0..100
    const frac = clamp(state.temp / 100, 0, 1);
    const colTopY = lerp(tubeBot, tubeTop + 5 * s, frac);
    const colW = tubeW - 5.5 * s;
    const mg = c.createLinearGradient(thermoX - colW * 0.5, 0, thermoX + colW * 0.5, 0);
    mg.addColorStop(0, '#dc4231');
    mg.addColorStop(0.45, '#f06754');
    mg.addColorStop(1, '#c93424');
    c.fillStyle = mg;
    roundRectPath(c, thermoX - colW * 0.5, colTopY, colW, bulbY - colTopY + 2, colW * 0.5);
    c.fill();

    // Bulb
    const bg = c.createRadialGradient(thermoX - 3 * s, bulbY - 3 * s, 2 * s, thermoX, bulbY, bulbR);
    bg.addColorStop(0, '#f47b69');
    bg.addColorStop(1, '#d13626');
    c.fillStyle = bg;
    c.beginPath();
    c.arc(thermoX, bulbY, bulbR - 2 * s, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#9bb7bc';
    c.lineWidth = 1.6;
    c.beginPath();
    c.arc(thermoX, bulbY, bulbR, -Math.PI * 0.34, Math.PI * 1.34);
    c.stroke();

    // Gloss highlight on glass tube
    c.strokeStyle = 'rgba(255,255,255,0.75)';
    c.lineWidth = 2 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(thermoX - 2.6 * s, tubeTop + 7 * s);
    c.lineTo(thermoX - 2.6 * s, bulbY - 12 * s);
    c.stroke();
  }

  function drawSnowflake(x, y, r, color, lw) {
    c.save();
    c.translate(x, y);
    c.strokeStyle = color;
    c.lineWidth = lw;
    c.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      c.save();
      c.rotate((Math.PI / 3) * i);
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(0, -r);
      c.moveTo(0, -r * 0.58);
      c.lineTo(-r * 0.28, -r * 0.78);
      c.moveTo(0, -r * 0.58);
      c.lineTo(r * 0.28, -r * 0.78);
      c.stroke();
      c.restore();
    }
    c.restore();
  }

  function drawParticles() {
    // Steam puffs
    steamPuffs.forEach((p) => {
      const k = p.life / p.max;
      const a = p.alpha * (1 - k * k);
      c.fillStyle = `rgba(255, 255, 255, ${a.toFixed(3)})`;
      c.beginPath();
      c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c.fill();
    });

    // Cooling snowflakes
    snowflakes.forEach((f) => {
      const a = 1 - f.life / f.max;
      c.save();
      c.globalAlpha = a;
      drawSnowflake(f.x, f.y, f.r, '#4eb4d9', 1.6);
      c.restore();
    });

    // Sparkling stars on success
    sparkles.forEach((sp) => {
      const k = sp.life / sp.max;
      const a = 1 - k;
      c.save();
      c.translate(sp.x, sp.y);
      c.globalAlpha = a;
      c.fillStyle = sp.color;
      c.beginPath();
      for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.5) * i;
        c.lineTo(Math.cos(ang) * sp.size, Math.sin(ang) * sp.size);
        c.lineTo(Math.cos(ang + Math.PI * 0.25) * sp.size * 0.35, Math.sin(ang + Math.PI * 0.25) * sp.size * 0.35);
      }
      c.closePath();
      c.fill();
      c.restore();
    });
  }

  function drawStatusPill() {
    const info = FORM_INFO[state.form] || FORM_INFO.ice;
    const label = info.label;
    const fs = Math.max(16, Math.round(isNarrow ? 17 : 19));
    c.save();
    c.font = `700 ${fs}px system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`;
    const tw = c.measureText(label).width;
    const pw = tw + 46;
    const ph = fs + 16;
    const px = (W - pw) * 0.5;
    const py = 10;

    c.fillStyle = 'rgba(31, 52, 54, 0.1)';
    roundRectPath(c, px, py + 2, pw, ph, ph * 0.5);
    c.fill();
    roundRectPath(c, px, py, pw, ph, ph * 0.5);
    c.fillStyle = 'rgba(255,255,255,0.96)';
    c.fill();
    c.strokeStyle = '#c8dde0';
    c.lineWidth = 2;
    c.stroke();

    c.fillStyle = info.color;
    c.beginPath();
    c.arc(px + 18, py + ph * 0.5, 6.5, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#1f3436';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText(label, px + 32, py + ph * 0.5 + 1);
    c.restore();
  }

  function draw() {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    const L = getLayout();
    drawBackground(L);
    drawMaya(L);
    drawStove(L);
    if (state.step === 3) {
      drawFryingPanAndPancake(L);
    } else {
      drawGlassPotAndContents(L);
    }
    drawParticles();
    drawThermometer(L);
    drawStatusPill();
  }

  function resize() {
    const labW = lab.getBoundingClientRect().width || 640;
    isNarrow = labW < 560;
    lab.classList.toggle('is-narrow', isNarrow);
    const stageW = Math.max(260, Math.round(stage.getBoundingClientRect().width || labW - 24));
    const aspect = isNarrow ? 1.1 : 1.6;
    W = stageW;
    H = Math.max(240, Math.min(480, Math.round(W / aspect)));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    draw();
  }

  // Event bindings
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.click();
      initStep(Number(btn.dataset.step));
    }, opt);
  });

  muteBtn.addEventListener('click', () => {
    toggleMute();
    if (!isMuted()) sfx.click();
  }, opt);

  choicesEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.ck-ui-choice');
    if (!btn || state.phase !== 'guess') return;
    state.guess = btn.dataset.choice;
    state.phase = 'act';
    sfx.pop();
    syncUI();
  }, opt);

  function bindHoldButton(el, dir) {
    el.addEventListener('pointerdown', (e) => {
      if (state.phase === 'guess' || isPoster) return;
      e.preventDefault();
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
      applyTempNudge(dir > 0 ? 7 : -7);
      if (dir > 0) btnHeat = true;
      else btnCool = true;
      syncUI();
    }, opt);
    const release = () => {
      if (dir > 0) btnHeat = false;
      else btnCool = false;
    };
    el.addEventListener('pointerup', release, opt);
    el.addEventListener('pointercancel', release, opt);
    el.addEventListener('click', (e) => {
      if (e.detail === 0 && state.phase !== 'guess') {
        applyTempNudge(dir > 0 ? 10 : -10);
      }
    }, opt);
  }
  bindHoldButton(heatBtn, 1);
  bindHoldButton(coolBtn, -1);

  demoBtn.addEventListener('click', () => {
    if (state.phase === 'guess') return;
    startDemo();
  }, opt);

  retryBtn.addEventListener('click', () => {
    sfx.click();
    initStep(state.step, false);
  }, opt);

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) {
      sfx.click();
      initStep(state.step - 1);
    }
  }, opt);

  nextBtn.addEventListener('click', () => {
    if (state.step < 3) {
      sfx.click();
      initStep(state.step + 1);
    }
  }, opt);

  // Direct canvas interaction (disabled in guess phase)
  function canvasPos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function applyThermoDrag(y) {
    const f = clamp((thermoRect.tubeBot - y) / (thermoRect.tubeBot - thermoRect.tubeTop), 0, 1);
    state.temp = f * 100;
    if (state.step === 3 && state.temp > 38 && !state.cooked) {
      state.cookFrac = Math.max(state.cookFrac, clamp((state.temp - 38) / 30, 0, 1));
    }
    updateFormFromTemp(false);
    syncUI();
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (state.phase === 'guess' || isPoster) return;
    const p = canvasPos(e);
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    if (p.x >= thermoRect.x && p.x <= thermoRect.x + thermoRect.w && p.y >= thermoRect.y && p.y <= thermoRect.y + thermoRect.h) {
      draggingThermo = true;
      demoStage = null;
      applyThermoDrag(p.y);
      sfx.click();
      return;
    }
    const L = getLayout();
    const dx = p.x - L.stoveX;
    if (Math.abs(dx) < 88 * L.s && p.y > 46) {
      demoStage = null;
      if (dx < -16 * L.s) {
        applyTempNudge(-7);
        ptrCool = true;
      } else {
        applyTempNudge(7);
        ptrHeat = true;
      }
      syncUI();
    }
  }, opt);

  canvas.addEventListener('pointermove', (e) => {
    if (!draggingThermo || state.phase === 'guess') return;
    applyThermoDrag(canvasPos(e).y);
  }, opt);

  const releaseAll = () => {
    btnHeat = btnCool = ptrHeat = ptrCool = keyHeat = keyCool = draggingThermo = false;
  };
  window.addEventListener('pointerup', releaseAll, opt);
  window.addEventListener('pointercancel', releaseAll, opt);
  window.addEventListener('blur', releaseAll, opt);

  // Keyboard shortcuts: Space = demo, H = heat, C = cool
  window.addEventListener('keydown', (e) => {
    if (isPoster || !root.isConnected) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const key = e.key ? e.key.toLowerCase() : '';
    if (e.code === 'Space' || key === ' ') {
      if (tag === 'BUTTON' && root.contains(e.target) && e.target !== demoBtn) return;
      if (state.phase === 'guess') return;
      e.preventDefault();
      if (!e.repeat) startDemo();
    } else if (key === 'h') {
      if (state.phase === 'guess') return;
      e.preventDefault();
      if (!e.repeat) applyTempNudge(7);
      keyHeat = true;
      syncUI();
    } else if (key === 'c') {
      if (state.phase === 'guess') return;
      e.preventDefault();
      if (!e.repeat) applyTempNudge(-7);
      keyCool = true;
      syncUI();
    }
  }, opt);

  window.addEventListener('keyup', (e) => {
    const key = e.key ? e.key.toLowerCase() : '';
    if (key === 'h') keyHeat = false;
    if (key === 'c') keyCool = false;
  }, opt);

  // ResizeObserver
  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => resize());
    ro.observe(lab);
  }
  window.addEventListener('resize', resize, opt);

  // Tick loop via ctx.onTick
  const tickHandler = (arg) => {
    let dt = 0.016;
    if (typeof arg === 'number' && Number.isFinite(arg)) {
      if (arg > 0 && arg < 0.5) {
        dt = arg;
        lastT = null;
      } else if (arg >= 0.5 && arg < 100) {
        dt = Math.min(0.05, arg / 1000);
        lastT = null;
      } else {
        if (lastT !== null) dt = clamp((arg - lastT) / 1000, 0.001, 0.05);
        lastT = arg;
      }
    }
    if (!isPoster) stepSim(dt);
    draw();
  };

  let unsubTick = null;
  if (ctx && typeof ctx.onTick === 'function') {
    unsubTick = ctx.onTick(tickHandler);
  }

  // Test hook (required)
  function getStateSnapshot() {
    return {
      step: state.step,
      phase: state.phase,
      guess: state.guess,
      temp: Math.round(clamp(state.temp, 0, 100)),
      form: state.form,
      melted: state.melted,
      refrozen: state.refrozen,
      cooked: state.cooked,
    };
  }

  function setParam(key, value) {
    if (key === 'guess') {
      state.guess = value;
      if (state.phase === 'guess') state.phase = 'act';
    } else if (key === 'phase' && ['guess', 'act', 'result'].includes(value)) {
      state.phase = value;
    } else if (key === 'temp' && typeof value === 'number' && Number.isFinite(value)) {
      state.temp = clamp(value, 0, 100);
      if (state.step === 3 && state.temp >= 68) {
        state.cookFrac = 1;
        state.cooked = true;
      }
      updateFormFromTemp(true);
    } else if (key === 'heating') {
      btnHeat = Boolean(value);
    } else if (key === 'cooling') {
      btnCool = Boolean(value);
    } else if (key === 'melted') {
      state.melted = Boolean(value);
    } else if (key === 'refrozen') {
      state.refrozen = Boolean(value);
    } else if (key === 'cooked') {
      state.cooked = Boolean(value);
      if (state.cooked) {
        state.cookFrac = 1;
        state.form = 'pancake';
      }
    } else if (key === 'waterLevel' && typeof value === 'number') {
      state.waterLevel = clamp(value, 0.42, 1);
    } else if (key === 'form') {
      if (value === 'ice') { initStep(1, true); state.temp = 10; updateFormFromTemp(true); }
      else if (value === 'water') { initStep(1, true); state.temp = 58; updateFormFromTemp(true); }
      else if (value === 'vapor') { initStep(1, true); state.temp = 90; updateFormFromTemp(true); }
      else if (value === 'chocSolid') { initStep(2, true); state.temp = 20; updateFormFromTemp(true); }
      else if (value === 'chocLiquid') { initStep(2, true); state.temp = 70; updateFormFromTemp(true); }
      else if (value === 'batter') { initStep(3, true); state.temp = 20; state.cookFrac = 0; state.cooked = false; state.form = 'batter'; }
      else if (value === 'pancake') { initStep(3, true); state.temp = 78; state.cookFrac = 1; state.cooked = true; state.form = 'pancake'; }
    }
    syncUI();
    draw();
  }

  (window.__labs ||= {})['A2_heat_cool'] = {
    setStep(n) { initStep(n); },
    setParam,
    run() { startDemo(); },
    state: getStateSnapshot,
  };

  // Initial state (poster frame or step 1)
  if (isPoster) {
    state.step = 1;
    state.phase = 'act';
    state.guess = 'vapor';
    state.temp = 88;
    state.form = 'vapor';
    state.melted = true;
    state.hasBoiled = true;
    state.iceMeltVis = 1;
    state.waterLevel = 0.84;
    resize();
    const L = getLayout();
    const s = L.s;
    for (let i = 0; i < 6; i++) {
      steamPuffs.push({
        x: L.stoveX + (i % 2 === 0 ? -1 : 1) * (10 + (i % 3) * 11) * s,
        y: L.burnerY - (92 + i * 16) * s,
        vx: 0, vy: 0,
        r: (14 + i * 2.5) * s,
        life: i * 0.16,
        max: 1.5,
        alpha: 0.85,
      });
    }
    for (let i = 0; i < 6; i++) {
      bubbles.push({
        rx: (i - 2.5) * 13 * s,
        y: (6 + (i % 3) * 12) * s,
        r: (3 + (i % 2) * 1.8) * s,
        vy: 0, life: 0, max: 1,
      });
    }
    syncUI();
    draw();
  } else {
    initStep(1);
    resize();
  }

  function reset() {
    initStep(1);
    resize();
  }

  function destroy() {
    if (ro) ro.disconnect();
    if (typeof unsubTick === 'function') unsubTick();
    if (localAudio && typeof localAudio.close === 'function') {
      localAudio.close().catch(() => {});
      localAudio = null;
    }
  }

  return { reset, destroy };
}
