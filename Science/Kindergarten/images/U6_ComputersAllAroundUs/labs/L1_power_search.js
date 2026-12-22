export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--bd:#d7e6e8;--txt:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-soft:#e6f5f7;--acc:#f2a28a;--r:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--txt);background:var(--bg);border:1px solid var(--bd);border-radius:var(--r);padding:12px;max-width:800px;margin:0 auto;box-sizing:border-box;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;gap:6px;min-width:0;flex-wrap:nowrap}.lab .ck-ui-tab{flex:1 1 0;min-width:0;white-space:nowrap;padding:8px 6px;min-height:52px}.lab .ck-ui-icon{flex:0 0 auto;width:52px;height:52px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{width:100%;border-radius:var(--r);overflow:hidden;border:1px solid var(--bd);background:#fdf6e9;margin-bottom:12px;line-height:0}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--pri)}.lab-bottom{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:12px;align-items:stretch}.lab-card{background:var(--card);border:1px solid var(--bd);border-radius:var(--r);padding:14px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-badge{display:inline-block;align-self:flex-start;background:var(--pri-soft);color:var(--pri);font-size:14px;font-weight:700;padding:3px 10px;border-radius:999px}.lab-q{margin:0;font-size:19px;font-weight:700;line-height:1.4;color:var(--txt)}.lab-res{margin:0;font-size:18px;font-weight:700;line-height:1.45;color:var(--pri)}.lab-quote{margin:0;padding:8px 10px;background:var(--pri-soft);border-left:4px solid var(--pri);border-radius:8px;font-size:16px;line-height:1.45;color:var(--txt)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-choice{flex:1 1 130px;min-height:52px;padding:8px 12px;white-space:nowrap}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-ops-row{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op,.lab .ck-ui-sec{width:100%;min-height:52px;padding:8px 12px;white-space:nowrap}.lab-ops-row .ck-ui-op{flex:1 1 0;width:auto}.lab .ck-ui-nav{margin-top:auto;display:flex;gap:8px;padding-top:4px}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-height:52px;padding:8px 10px;white-space:nowrap}.lab-hidden{display:none !important}@media (max-width:559px){.lab{padding:8px}.lab-bottom{grid-template-columns:1fr}.lab-q{font-size:18px}.lab-choices{flex-direction:column}.lab .ck-ui-choice{flex:1 1 auto;width:100%}}@media (max-width:520px){.lab .ck-ui-tab{font-size:12px;padding:6px 4px;min-height:46px}.lab .ck-ui-icon{width:46px;height:46px}.lab-ops-row{flex-wrap:nowrap}.lab-ops-row .ck-ui-op{padding:6px 6px;font-size:14px}}";
export const html = "<div class=\"lab\" data-lab-root><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\">① 停電了</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\">② 計算機</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\">③ 按按鈕</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\" data-stage><canvas class=\"lab-canvas\" data-canvas tabindex=\"0\" aria-label=\"停電了！插電還是電池？互動實驗畫面\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-card\" data-msg-card><span class=\"lab-badge\" data-phase-badge>先猜一猜</span><p class=\"lab-q\" data-q></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-res lab-hidden\" data-res></p><p class=\"lab-quote lab-hidden\" data-quote></p></div><div class=\"lab-card\" data-ctrl-card><div class=\"lab-ops lab-hidden\" data-ops></div><button type=\"button\" class=\"ck-ui-sec lab-hidden\" data-retry>再試一次</button><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
const LAB_ID = 'L1_power_search';

const STEPS = {
  1: {
    q: '暴風雨停電了！哪一種東西還會亮？',
    choices: ['🔌 插在插座的', '🔋 裝電池的', '💡 全部都會亮'],
    answer: 1,
    okText: '猜對了！裝電池的還會亮。',
    noText: '看畫面！是裝電池的還會亮。',
    quote: '課本說：其他裝置在停電時仍然可以運作。那些裝置是從電池獲取電力的。',
    actHint: '點右上角的暴風雨按鈕，或按右邊按鈕試試看！'
  },
  2: {
    q: '除了開和關，哪一台能把數字加起來？',
    choices: ['💡 檯燈', '🧮 計算機'],
    answer: 1,
    okText: '猜對了！計算機把 2 和 3 加起來變成 5！',
    noText: '看畫面！計算機把 2 和 3 加起來變成 5！',
    quote: '課本說：人可以把數字輸入計算機，計算機會把數字加起來，然後顯示答案。',
    actHint: '點檯燈開關，再按計算機的 2、+、3、=！'
  },
  3: {
    q: '按下電子裝置上的按鈕，會發生什麼事？',
    choices: ['✨ 裝置會照著工作', '😴 什麼都不會變'],
    answer: 0,
    okText: '猜對了！按下按鈕，每個裝置都開始工作了！',
    noText: '看畫面！按下按鈕，每個裝置都開始工作了！',
    quote: '課本說：按鈕會告訴裝置要做什麼，然後裝置就會執行工作。',
    actHint: '點電視、微波爐、玩具火車的大按鈕！'
  }
};

export function mount(root, ctx) {
  const signal = ctx && ctx.signal ? ctx.signal : undefined;
  const onTick = ctx && typeof ctx.onTick === 'function' ? ctx.onTick : () => {};
  const audio = ctx && ctx.audio ? ctx.audio : { context: null, enabled: false, setEnabled() {} };
  const isPoster = Boolean(ctx && ctx.shot === 'poster');
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  const $ = (sel) => root.querySelector(sel);
  const labEl = $('[data-lab-root]');
  const stageEl = $('[data-stage]');
  const canvas = $('[data-canvas]');
  const g = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = $('[data-mute]');
  const phaseBadge = $('[data-phase-badge]');
  const qEl = $('[data-q]');
  const choicesEl = $('[data-choices]');
  const resEl = $('[data-res]');
  const quoteEl = $('[data-quote]');
  const opsEl = $('[data-ops]');
  const retryBtn = $('[data-retry]');
  const prevBtn = $('[data-prev]');
  const nextBtn = $('[data-next]');

  const state = {
    step: 1,
    phase: 'guess', // 'guess' | 'act' | 'done'
    guessed: false,
    guessIdx: -1,
    blackout: false,
    lamp2On: false,
    calcExpr: '',
    calcResult: '0',
    calcDemoIdx: -1,
    calcDemoTimer: 0,
    devices: { tv: false, microwave: false, train: false },
    devicesPressed: 0,
    demoQueue: [],
    demoTimer: 0
  };

  let W = 640;
  let H = 360;
  let dpr = 1;
  let time = 0;
  let flashAlpha = 0;
  let trainX = 0;
  let hitZones = [];
  let particles = [];
  let popups = [];
  let activeOscs = [];
  let ro = null;

  function playTone(freq, dur, type = 'sine', vol = 0.08, delay = 0) {
    if (!audio || !audio.enabled || !audio.context) return;
    try {
      const ac = audio.context;
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      const t0 = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
      activeOscs.push(osc);
      osc.onended = () => {
        activeOscs = activeOscs.filter((o) => o !== osc);
      };
    } catch (_) {}
  }

  function sfxClick() { playTone(520, 0.08, 'triangle', 0.08); }
  function sfxDing() {
    playTone(880, 0.16, 'sine', 0.09, 0);
    playTone(1174, 0.28, 'sine', 0.08, 0.09);
  }
  function sfxThunder() {
    playTone(140, 0.3, 'sawtooth', 0.06, 0);
    playTone(95, 0.45, 'triangle', 0.07, 0.08);
  }
  function sfxChoo() {
    playTone(440, 0.16, 'triangle', 0.07, 0);
    playTone(392, 0.22, 'triangle', 0.07, 0.18);
  }
  function sfxWrong() { playTone(260, 0.18, 'triangle', 0.07); }

  function updateMuteUI() {
    const on = Boolean(audio && audio.enabled);
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', on ? '關閉聲音' : '開啟聲音');
    muteBtn.setAttribute('title', on ? '關閉聲音' : '開啟聲音');
  }

  function spawnPopup(x, y, text, color = '#1f555c') {
    popups.push({ x, y, text, color, life: 1.15, max: 1.15 });
  }

  function spawnStars(x, y, count = 12, colors = ['#f5b800', '#ff6b6b', '#1f9e6e', '#2f7fc1', '#c2407a']) {
    if (reducedMotion) count = Math.min(count, 3);
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 45 + Math.random() * 75;
      particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 35,
        size: 5 + Math.random() * 5,
        color: colors[i % colors.length],
        life: 0.7 + Math.random() * 0.4,
        max: 1.1
      });
    }
  }

  function clearStepTransient() {
    state.demoQueue = [];
    state.demoTimer = 0;
    state.calcDemoIdx = -1;
    state.calcDemoTimer = 0;
    flashAlpha = 0;
    particles = [];
    popups = [];
  }

  function resetStepData(step) {
    state.phase = 'guess';
    state.guessed = false;
    state.guessIdx = -1;
    clearStepTransient();
    if (step === 1) {
      state.blackout = false;
    } else if (step === 2) {
      state.lamp2On = false;
      state.calcExpr = '';
      state.calcResult = '0';
    } else if (step === 3) {
      state.devices = { tv: false, microwave: false, train: false };
      state.devicesPressed = 0;
      trainX = 0;
    }
  }

  function setStep(n) {
    const next = Math.max(1, Math.min(3, Number(n) || 1));
    state.step = next;
    resetStepData(next);
    renderUI();
  }

  function selectGuess(idx) {
    state.guessed = true;
    state.guessIdx = idx;
    state.phase = 'act';
    sfxClick();
    renderUI();
  }

  function completeStep() {
    if (state.phase === 'done') return;
    state.phase = 'done';
    renderUI();
  }

  function triggerBlackout(forceOn) {
    const target = typeof forceOn === 'boolean' ? forceOn : !state.blackout;
    state.blackout = target;
    if (target) {
      if (!reducedMotion) flashAlpha = 0.85;
      sfxThunder();
      spawnStars(W * 0.75, H * 0.48, 12, ['#ffd93d', '#1f9e6e', '#ffffff']);
      spawnPopup(W * 0.72, H * 0.34, '⚡ 電池有電！', '#1f9e6e');
      if (state.guessed) completeStep();
    } else {
      sfxClick();
      spawnPopup(W * 0.5, H * 0.28, '來電了！', '#e3a600');
    }
    renderUI();
  }

  function pressLamp2() {
    state.lamp2On = !state.lamp2On;
    sfxClick();
    spawnPopup(W * 0.28, H * 0.34, state.lamp2On ? '開燈！' : '關燈！', '#e3a600');
    renderUI();
  }

  function pressCalcKey(key) {
    sfxClick();
    if (key === '2') {
      state.calcExpr = '2';
      state.calcResult = '2';
    } else if (key === '+') {
      state.calcExpr = '2 +';
      state.calcResult = '+';
    } else if (key === '3') {
      state.calcExpr = '2 + 3';
      state.calcResult = '3';
    } else if (key === '=') {
      state.calcExpr = '2 + 3 =';
      state.calcResult = '5';
      sfxDing();
      const cx = W < 480 ? W * 0.5 : W * 0.67;
      const cy = W < 480 ? H * 0.52 : H * 0.38;
      spawnStars(cx, cy, 16);
      spawnPopup(cx, cy - 28, '叮！答案是 5', '#c2407a');
      if (state.guessed) completeStep();
    }
    renderUI();
  }

  function startCalcDemo() {
    state.calcExpr = '';
    state.calcResult = '0';
    state.calcDemoIdx = 0;
    state.calcDemoTimer = 0.05;
    renderUI();
  }

  function pressDevice(name) {
    const first = !state.devices[name];
    state.devices[name] = true;
    state.devicesPressed = Object.values(state.devices).filter(Boolean).length;
    if (name === 'tv') {
      sfxClick();
      spawnPopup(deviceCenter('tv').x, deviceCenter('tv').y - 44, '播放卡通！', '#2f7fc1');
      spawnStars(deviceCenter('tv').x, deviceCenter('tv').y - 20, 8, ['#2f7fc1', '#ffd93d', '#ff8fab']);
    } else if (name === 'microwave') {
      sfxDing();
      spawnPopup(deviceCenter('microwave').x, deviceCenter('microwave').y - 44, '叮！暖呼呼', '#e3a600');
      spawnStars(deviceCenter('microwave').x, deviceCenter('microwave').y - 20, 8, ['#f5b800', '#f2a28a']);
    } else if (name === 'train') {
      sfxChoo();
      spawnPopup(deviceCenter('train').x, deviceCenter('train').y - 44, '嘟嘟出發！', '#1f9e6e');
      spawnStars(deviceCenter('train').x, deviceCenter('train').y - 20, 8, ['#1f9e6e', '#2f7fc1', '#ffd93d']);
    }
    if (first || state.devicesPressed >= 2) {
      if (state.guessed && state.devicesPressed >= 2) completeStep();
    }
    renderUI();
  }

  function startDevicesDemo() {
    state.devices = { tv: false, microwave: false, train: false };
    state.devicesPressed = 0;
    trainX = 0;
    state.demoQueue = ['tv', 'microwave', 'train'];
    state.demoTimer = 0.08;
    renderUI();
  }

  function runDemo() {
    if (!state.guessed) {
      selectGuess(STEPS[state.step].answer);
    }
    if (state.step === 1) {
      triggerBlackout(true);
    } else if (state.step === 2) {
      startCalcDemo();
    } else if (state.step === 3) {
      startDevicesDemo();
    }
  }

  function renderUI() {
    const meta = STEPS[state.step];
    tabBtns.forEach((btn) => {
      const s = Number(btn.dataset.step);
      const act = s === state.step;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', act ? 'true' : 'false');
    });

    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;

    if (state.phase === 'guess') {
      phaseBadge.textContent = '先猜一猜';
      qEl.textContent = meta.q;
      resEl.classList.add('lab-hidden');
      quoteEl.classList.add('lab-hidden');
      opsEl.classList.add('lab-hidden');
      retryBtn.classList.add('lab-hidden');
      choicesEl.classList.remove('lab-hidden');
    } else if (state.phase === 'act') {
      phaseBadge.textContent = '動手試試看';
      qEl.textContent = meta.actHint;
      resEl.classList.add('lab-hidden');
      quoteEl.classList.add('lab-hidden');
      opsEl.classList.remove('lab-hidden');
      retryBtn.classList.remove('lab-hidden');
      choicesEl.classList.remove('lab-hidden');
    } else {
      phaseBadge.textContent = '看結果';
      qEl.textContent = meta.q;
      const correct = state.guessIdx === meta.answer;
      resEl.textContent = correct ? meta.okText : meta.noText;
      quoteEl.textContent = meta.quote;
      resEl.classList.remove('lab-hidden');
      quoteEl.classList.remove('lab-hidden');
      opsEl.classList.remove('lab-hidden');
      retryBtn.classList.remove('lab-hidden');
      choicesEl.classList.remove('lab-hidden');
    }

    choicesEl.innerHTML = '';
    meta.choices.forEach((label, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (state.guessIdx === idx ? ' is-selected' : '');
      b.textContent = label;
      b.addEventListener('click', () => selectGuess(idx), { signal });
      choicesEl.appendChild(b);
    });

    opsEl.innerHTML = '';
    if (state.phase !== 'guess') {
      if (state.step === 1) {
        const b1 = document.createElement('button');
        b1.type = 'button';
        b1.className = 'ck-ui-op' + (state.blackout ? ' is-on' : '');
        b1.textContent = state.blackout ? '☀️ 恢復電力' : '⚡ 模擬停電';
        b1.addEventListener('click', () => triggerBlackout(), { signal });
        opsEl.appendChild(b1);

        const b2 = document.createElement('button');
        b2.type = 'button';
        b2.className = 'ck-ui-op';
        b2.textContent = '示範';
        b2.addEventListener('click', () => triggerBlackout(true), { signal });
        opsEl.appendChild(b2);
      } else if (state.step === 2) {
        const lampBtn = document.createElement('button');
        lampBtn.type = 'button';
        lampBtn.className = 'ck-ui-op' + (state.lamp2On ? ' is-on' : '');
        lampBtn.textContent = state.lamp2On ? '💡 關檯燈' : '💡 開檯燈';
        lampBtn.addEventListener('click', () => pressLamp2(), { signal });
        opsEl.appendChild(lampBtn);

        const row = document.createElement('div');
        row.className = 'lab-ops-row';
        ['2', '+', '3', '='].forEach((k) => {
          const kb = document.createElement('button');
          kb.type = 'button';
          kb.className = 'ck-ui-op' + (state.calcResult === k || (k === '=' && state.calcResult === '5') ? ' is-on' : '');
          kb.textContent = k;
          kb.addEventListener('click', () => pressCalcKey(k), { signal });
          row.appendChild(kb);
        });
        opsEl.appendChild(row);

        const demoBtn = document.createElement('button');
        demoBtn.type = 'button';
        demoBtn.className = 'ck-ui-op';
        demoBtn.textContent = '按下 2 + 3 =';
        demoBtn.addEventListener('click', () => startCalcDemo(), { signal });
        opsEl.appendChild(demoBtn);
      } else if (state.step === 3) {
        const row = document.createElement('div');
        row.className = 'lab-ops-row';
        [
          ['tv', '📺 播放'],
          ['microwave', '🍲 開始'],
          ['train', '🚂 出發']
        ].forEach(([id, txt]) => {
          const db = document.createElement('button');
          db.type = 'button';
          db.className = 'ck-ui-op' + (state.devices[id] ? ' is-on' : '');
          db.textContent = txt;
          db.addEventListener('click', () => pressDevice(id), { signal });
          row.appendChild(db);
        });
        opsEl.appendChild(row);

        const demoBtn = document.createElement('button');
        demoBtn.type = 'button';
        demoBtn.className = 'ck-ui-op';
        demoBtn.textContent = '示範';
        demoBtn.addEventListener('click', () => startDevicesDemo(), { signal });
        opsEl.appendChild(demoBtn);
      }
    }
  }

  function resize() {
    const rect = stageEl.getBoundingClientRect();
    W = Math.max(296, Math.round(rect.width || 640));
    const idealH = Math.round(W * 9 / 16);
    H = Math.max(280, Math.min(420, idealH));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.height = H + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function rrect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawPill(cx, cy, text, bg, fg, border, fontSize = 15) {
    g.save();
    g.font = `700 ${fontSize}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
    const tw = g.measureText(text).width;
    const pw = tw + 18;
    const ph = fontSize + 12;
    rrect(cx - pw / 2, cy - ph / 2, pw, ph, ph / 2);
    g.fillStyle = bg;
    g.fill();
    if (border) {
      g.lineWidth = 2;
      g.strokeStyle = border;
      g.stroke();
    }
    g.fillStyle = fg;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, cx, cy + 1);
    g.restore();
  }

  function drawBackground(dark) {
    const wallGrad = g.createLinearGradient(0, 0, 0, H * 0.68);
    if (dark) {
      wallGrad.addColorStop(0, '#1c2a3a');
      wallGrad.addColorStop(1, '#26384a');
    } else {
      wallGrad.addColorStop(0, '#fff7e8');
      wallGrad.addColorStop(1, '#f8ebd2');
    }
    g.fillStyle = wallGrad;
    g.fillRect(0, 0, W, H * 0.7);

    // Subtle wallpaper dots
    g.fillStyle = dark ? 'rgba(255,255,255,0.04)' : 'rgba(218,185,135,0.2)';
    for (let x = 24; x < W; x += 48) {
      for (let y = 20; y < H * 0.66; y += 44) {
        g.beginPath();
        g.arc(x, y, 2.5, 0, Math.PI * 2);
        g.fill();
      }
    }

    // Window on left-top
    const wx = Math.round(W * 0.05);
    const wy = Math.round(H * 0.08);
    const ww = Math.round(Math.min(180, W * 0.25));
    const wh = Math.round(Math.min(115, H * 0.34));
    rrect(wx, wy, ww, wh, 12);
    const sky = g.createLinearGradient(0, wy, 0, wy + wh);
    if (dark) {
      sky.addColorStop(0, '#182436');
      sky.addColorStop(1, '#31445c');
    } else {
      sky.addColorStop(0, '#8fb2cc');
      sky.addColorStop(1, '#c4d6e3');
    }
    g.fillStyle = sky;
    g.fill();

    g.save();
    rrect(wx, wy, ww, wh, 12);
    g.clip();
    // Moving storm clouds
    const drift = reducedMotion ? 0 : Math.sin(time * 0.5) * 8;
    drawCloud(wx + ww * 0.32 + drift, wy + wh * 0.32, ww * 0.16, dark ? '#45576e' : '#6c8094');
    drawCloud(wx + ww * 0.72 - drift * 0.6, wy + wh * 0.26, ww * 0.14, dark ? '#38475c' : '#5e7082');
    // Raindrops
    g.strokeStyle = dark ? 'rgba(180,220,255,0.55)' : 'rgba(255,255,255,0.65)';
    g.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const rx = wx + 18 + ((i * (ww - 30)) / 5);
      const ry = wy + wh * 0.48 + ((time * 90 + i * 27) % (wh * 0.52));
      g.beginPath();
      g.moveTo(rx, ry);
      g.lineTo(rx - 4, ry + 10);
      g.stroke();
    }
    if (dark) {
      // Lightning bolt outside
      g.fillStyle = '#ffe066';
      g.beginPath();
      const lx = wx + ww * 0.52;
      const ly = wy + wh * 0.36;
      g.moveTo(lx, ly);
      g.lineTo(lx - 8, ly + 18);
      g.lineTo(lx - 1, ly + 18);
      g.lineTo(lx - 6, ly + 36);
      g.lineTo(lx + 9, ly + 14);
      g.lineTo(lx + 2, ly + 14);
      g.closePath();
      g.fill();
    }
    g.restore();

    rrect(wx, wy, ww, wh, 12);
    g.lineWidth = 6;
    g.strokeStyle = dark ? '#5b4b3c' : '#d6a979';
    g.stroke();
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(wx + ww / 2, wy);
    g.lineTo(wx + ww / 2, wy + wh);
    g.moveTo(wx, wy + wh * 0.55);
    g.lineTo(wx + ww, wy + wh * 0.55);
    g.stroke();

    // Floor & Desk
    const deskY = H * 0.68;
    const deskGrad = g.createLinearGradient(0, deskY, 0, H);
    if (dark) {
      deskGrad.addColorStop(0, '#5a4332');
      deskGrad.addColorStop(1, '#3e2d21');
    } else {
      deskGrad.addColorStop(0, '#e3b583');
      deskGrad.addColorStop(1, '#c9935d');
    }
    g.fillStyle = deskGrad;
    g.fillRect(0, deskY, W, H - deskY);

    g.fillStyle = dark ? '#6e523d' : '#f0c89a';
    g.fillRect(0, deskY - 6, W, 10);
  }

  function drawCloud(cx, cy, r, col) {
    g.fillStyle = col;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.arc(cx + r * 0.85, cy + r * 0.15, r * 0.78, 0, Math.PI * 2);
    g.arc(cx - r * 0.82, cy + r * 0.2, r * 0.72, 0, Math.PI * 2);
    g.fill();
  }

  function drawLamp(cx, by, on, scale = 1, showPlug = false, plugDead = false) {
    g.save();
    g.translate(cx, by);
    g.scale(scale, scale);

    if (on) {
      const glow = g.createRadialGradient(0, -78, 8, 0, -56, 95);
      glow.addColorStop(0, 'rgba(255,235,120,0.65)');
      glow.addColorStop(1, 'rgba(255,235,120,0)');
      g.fillStyle = glow;
      g.beginPath();
      g.arc(0, -56, 95, 0, Math.PI * 2);
      g.fill();
    }

    // Shadow
    g.fillStyle = 'rgba(0,0,0,0.12)';
    g.beginPath();
    g.ellipse(0, 4, 34, 8, 0, 0, Math.PI * 2);
    g.fill();

    // Base
    rrect(-26, -12, 52, 14, 7);
    g.fillStyle = on ? '#2d7a7c' : '#4a5c66';
    g.fill();

    // Stem
    rrect(-5, -62, 10, 52, 5);
    g.fillStyle = on ? '#d9a441' : '#7b8794';
    g.fill();

    // Shade
    g.beginPath();
    g.moveTo(-24, -104);
    g.lineTo(24, -104);
    g.lineTo(38, -58);
    g.lineTo(-38, -58);
    g.closePath();
    g.fillStyle = on ? '#ffd95e' : '#8d99a6';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = on ? '#d99100' : '#5e6b78';
    g.stroke();

    // Bulb hint
    g.fillStyle = on ? '#fffbe0' : '#cfd8dc';
    g.beginPath();
    g.arc(0, -58, 9, 0, Math.PI);
    g.fill();

    if (showPlug) {
      g.strokeStyle = plugDead ? '#9e4747' : '#334e52';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(26, -5);
      g.quadraticCurveTo(46, -5, 48, 12);
      g.stroke();
    }
    g.restore();
  }

  function drawTV(cx, by, on, scale = 1, cartoon = false) {
    g.save();
    g.translate(cx, by);
    g.scale(scale, scale);

    g.fillStyle = 'rgba(0,0,0,0.14)';
    g.beginPath();
    g.ellipse(0, 4, 48, 9, 0, 0, Math.PI * 2);
    g.fill();

    // Stand
    rrect(-24, -12, 48, 14, 6);
    g.fillStyle = '#3b4a54';
    g.fill();
    rrect(-8, -22, 16, 12, 3);
    g.fillStyle = '#52606d';
    g.fill();

    // Body
    rrect(-48, -86, 96, 68, 12);
    g.fillStyle = '#334e52';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = '#1f3436';
    g.stroke();

    // Screen
    rrect(-40, -78, 80, 52, 8);
    if (on) {
      g.fillStyle = cartoon ? '#7cc4fa' : '#9ee6cf';
      g.fill();
      if (cartoon) {
        // Cute smiling bear/star cartoon
        const bob = reducedMotion ? 0 : Math.sin(time * 5) * 3;
        g.fillStyle = '#ffd93d';
        g.beginPath();
        g.arc(0, -52 + bob, 16, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#333';
        g.beginPath();
        g.arc(-6, -55 + bob, 2.5, 0, Math.PI * 2);
        g.arc(6, -55 + bob, 2.5, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = '#333';
        g.lineWidth = 2;
        g.beginPath();
        g.arc(0, -50 + bob, 6, 0.2, Math.PI - 0.2);
        g.stroke();
      } else {
        g.fillStyle = 'rgba(255,255,255,0.45)';
        g.fillRect(-32, -70, 26, 8);
      }
    } else {
      g.fillStyle = '#243038';
      g.fill();
    }

    // Power dot
    g.fillStyle = on ? '#1f9e6e' : '#7b8794';
    g.beginPath();
    g.arc(34, -22, 3.5, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawFlashlight(cx, by, on, scale = 1) {
    g.save();
    g.translate(cx, by);
    g.scale(scale, scale);

    if (on) {
      const beam = g.createLinearGradient(0, -55, 0, -195);
      beam.addColorStop(0, 'rgba(255,236,90,0.85)');
      beam.addColorStop(1, 'rgba(255,236,90,0.0)');
      g.fillStyle = beam;
      g.beginPath();
      g.moveTo(-22, -62);
      g.lineTo(-68, -195);
      g.lineTo(68, -195);
      g.lineTo(22, -62);
      g.closePath();
      g.fill();
    }

    g.fillStyle = 'rgba(0,0,0,0.14)';
    g.beginPath();
    g.ellipse(0, 4, 24, 7, 0, 0, Math.PI * 2);
    g.fill();

    // Handle
    rrect(-15, -52, 30, 52, 8);
    g.fillStyle = '#f28b50';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = '#c05b22';
    g.stroke();

    // Head
    g.beginPath();
    g.moveTo(-16, -50);
    g.lineTo(16, -50);
    g.lineTo(24, -68);
    g.lineTo(-24, -68);
    g.closePath();
    g.fillStyle = '#ffbe55';
    g.fill();
    g.stroke();

    // Lens
    g.fillStyle = on ? '#ffffd6' : '#d9e2ec';
    g.beginPath();
    g.ellipse(0, -68, 22, 6, 0, 0, Math.PI * 2);
    g.fill();

    // Battery icon on body
    rrect(-7, -34, 14, 20, 3);
    g.fillStyle = '#1f9e6e';
    g.fill();
    g.fillStyle = '#ffffff';
    g.fillRect(-3, -37, 6, 3);
    g.restore();
  }

  function drawRobot(cx, by, on, scale = 1) {
    g.save();
    g.translate(cx, by);
    g.scale(scale, scale);

    g.fillStyle = 'rgba(0,0,0,0.14)';
    g.beginPath();
    g.ellipse(0, 4, 30, 8, 0, 0, Math.PI * 2);
    g.fill();

    // Legs
    rrect(-18, -16, 12, 16, 4);
    rrect(6, -16, 12, 16, 4);
    g.fillStyle = '#4f6d7a';
    g.fill();

    // Body
    rrect(-26, -58, 52, 44, 10);
    g.fillStyle = on ? '#5bc0be' : '#7b8fa1';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = '#1f3436';
    g.stroke();

    // Battery chest meter
    rrect(-11, -46, 22, 16, 4);
    g.fillStyle = '#1f3436';
    g.fill();
    rrect(-8, -43, on ? 16 : 6, 10, 2);
    g.fillStyle = on ? '#38d39f' : '#a0aec0';
    g.fill();

    // Arms (wave when on)
    const wave = on && !reducedMotion ? Math.sin(time * 8) * 0.45 : 0;
    g.save();
    g.translate(-26, -46);
    g.rotate(on ? -0.9 + wave : 0.2);
    rrect(-8, 0, 10, 28, 5);
    g.fillStyle = '#f2a28a';
    g.fill();
    g.restore();

    g.save();
    g.translate(26, -46);
    g.rotate(on ? 0.9 - wave : -0.2);
    rrect(-2, 0, 10, 28, 5);
    g.fillStyle = '#f2a28a';
    g.fill();
    g.restore();

    // Head
    rrect(-22, -92, 44, 34, 10);
    g.fillStyle = on ? '#72d5d3' : '#8fa3b0';
    g.fill();
    g.stroke();

    // Antenna
    g.strokeStyle = '#1f3436';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(0, -92);
    g.lineTo(0, -104);
    g.stroke();
    g.fillStyle = on ? '#ffe066' : '#a0aec0';
    g.beginPath();
    g.arc(0, -106, 6, 0, Math.PI * 2);
    g.fill();

    // Eyes
    g.fillStyle = on ? '#fff59d' : '#334e52';
    g.beginPath();
    g.arc(-9, -76, 5.5, 0, Math.PI * 2);
    g.arc(9, -76, 5.5, 0, Math.PI * 2);
    g.fill();

    // Smile
    g.strokeStyle = '#1f3436';
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(0, -70, 7, 0.2, Math.PI - 0.2);
    g.stroke();
    g.restore();
  }

  function drawOutlet(x, y, dead) {
    g.save();
    rrect(x - 24, y - 20, 48, 40, 8);
    g.fillStyle = dead ? '#cfd8dc' : '#ffffff';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = dead ? '#c62828' : '#7b8794';
    g.stroke();

    g.fillStyle = '#334e52';
    g.fillRect(x - 10, y - 8, 5, 14);
    g.fillRect(x + 5, y - 8, 5, 14);

    if (dead) {
      g.strokeStyle = '#d32f2f';
      g.lineWidth = 5;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x - 16, y - 14);
      g.lineTo(x + 16, y + 14);
      g.moveTo(x + 16, y - 14);
      g.lineTo(x - 16, y + 14);
      g.stroke();
    }
    g.restore();
  }

  function drawStep1() {
    hitZones = [];
    const dark = state.blackout;
    drawBackground(dark);

    const sc = W < 420 ? 0.72 : (W < 560 ? 0.85 : 1);
    const deskY = H * 0.76;

    // Outlet on wall behind lamp & TV
    drawOutlet(W * 0.28, H * 0.52, dark);

    // Plugged group (left)
    drawLamp(W * 0.17, deskY, !dark, sc, true, dark);
    drawTV(W * 0.37, deskY, !dark, sc * 0.86, false);

    // Battery group (right)
    drawFlashlight(W * 0.62, deskY, dark, sc);
    drawRobot(W * 0.82, deskY, dark, sc);

    // Labels under desk
    const lblY = Math.min(H - 22, deskY + 28);
    const fz = W < 440 ? 13 : 15;
    drawPill(W * 0.27, lblY, dark ? '🔌 沒電了' : '🔌 插座有電', dark ? '#ffebee' : '#e6f5f7', dark ? '#b71c1c' : '#1f555c', dark ? '#ef9a9a' : '#80cbc4', fz);
    drawPill(W * 0.72, lblY, dark ? '🔋 電池有電！' : '🔋 裝電池', '#e8f5e9', '#1b5e20', '#66bb6a', fz);

    if (dark) {
      drawPill(W * 0.72, H * 0.34, '⚡ 電池有電！', '#fff9c4', '#1b5e20', '#f5b800', fz);
    }

    // Top-right storm button (>= 64x64)
    const bw = W < 420 ? 118 : 136;
    const bh = 64;
    const bx = W - bw - 14;
    const by = 14;
    const canAct = state.phase !== 'guess';
    g.save();
    rrect(bx, by, bw, bh, 16);
    g.fillStyle = dark ? '#ffd95e' : '#334e68';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = dark ? '#e09f00' : '#1f3436';
    g.stroke();
    g.fillStyle = dark ? '#1f3436' : '#ffffff';
    g.font = `700 ${W < 420 ? 16 : 18}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(dark ? '☀️ 恢復電力' : '⚡ 模擬停電', bx + bw / 2, by + bh / 2 + 1);
    g.restore();

    if (canAct) {
      hitZones.push({ x: bx, y: by, w: bw, h: bh, onClick: () => triggerBlackout() });
    }
  }

  function drawStep2() {
    hitZones = [];
    drawBackground(false);

    const deskY = H * 0.78;
    const compact = W < 480;
    const lampX = compact ? W * 0.24 : W * 0.27;
    const calcX = compact ? W * 0.68 : W * 0.68;
    const canAct = state.phase !== 'guess';

    // Lamp on left
    drawLamp(lampX, deskY, state.lamp2On, compact ? 0.85 : 1.05, false, false);
    // Lamp big switch button (>= 64x64)
    const sw = 76;
    const sh = 64;
    const sx = lampX - sw / 2;
    const sy = Math.min(H - sh - 8, deskY + 8);
    rrect(sx, sy, sw, sh, 14);
    g.fillStyle = state.lamp2On ? '#ffd95e' : '#e6f5f7';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = state.lamp2On ? '#d99100' : '#1f555c';
    g.stroke();
    g.fillStyle = '#1f3436';
    g.font = '700 18px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(state.lamp2On ? '開' : '關', sx + sw / 2, sy + sh / 2);
    if (canAct) {
      hitZones.push({ x: sx, y: sy, w: sw, h: sh, onClick: () => pressLamp2() });
      hitZones.push({ x: lampX - 45, y: deskY - 120, w: 90, h: 120, onClick: () => pressLamp2() });
    }

    // Calculator on right
    const cw = compact ? Math.min(200, W * 0.56) : 230;
    const ch = Math.min(H - 28, compact ? 225 : 250);
    const cx = Math.min(W - cw - 12, calcX - cw / 2);
    const cy = Math.round((H - ch) / 2);

    rrect(cx, cy, cw, ch, 20);
    g.fillStyle = '#48a9a6';
    g.fill();
    g.lineWidth = 4;
    g.strokeStyle = '#1f555c';
    g.stroke();

    // Screen
    const scx = cx + 16;
    const scy = cy + 16;
    const scw = cw - 32;
    const sch = 66;
    rrect(scx, scy, scw, sch, 12);
    g.fillStyle = '#e8f5e9';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = '#1f555c';
    g.stroke();

    g.fillStyle = '#1f3436';
    g.textAlign = 'right';
    g.textBaseline = 'middle';
    g.font = '700 32px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.fillText(state.calcResult, scx + scw - 14, scy + sch / 2 + 6);
    if (state.calcExpr) {
      g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.fillStyle = '#5e7376';
      g.fillText(state.calcExpr, scx + scw - 14, scy + 15);
    }

    // 4 big buttons 2, +, 3, =
    const keys = ['2', '+', '3', '='];
    const gap = 10;
    const bw = (scw - gap) / 2;
    const bh = Math.max(54, (ch - sch - 44 - gap) / 2);
    keys.forEach((k, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const bx = scx + col * (bw + gap);
      const by = scy + sch + 14 + row * (bh + gap);
      const active = state.calcResult === k || (k === '=' && state.calcResult === '5');
      rrect(bx, by, bw, bh, 12);
      g.fillStyle = active ? '#ffd95e' : (k === '=' ? '#f2a28a' : '#ffffff');
      g.fill();
      g.lineWidth = 3;
      g.strokeStyle = active ? '#d99100' : '#1f555c';
      g.stroke();

      g.fillStyle = '#1f3436';
      g.font = '700 26px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(k, bx + bw / 2, by + bh / 2 + 1);

      if (canAct) {
        hitZones.push({ x: bx, y: by, w: bw, h: bh, onClick: () => pressCalcKey(k) });
      }
    });
  }

  function deviceCenter(name) {
    const xs = [W * 0.19, W * 0.5, W * 0.81];
    const deskY = H * 0.66;
    if (name === 'tv') return { x: xs[0], y: deskY };
    if (name === 'microwave') return { x: xs[1], y: deskY };
    return { x: xs[2], y: deskY };
  }

  function drawMicrowave(cx, by, on, scale = 1) {
    g.save();
    g.translate(cx, by);
    g.scale(scale, scale);

    g.fillStyle = 'rgba(0,0,0,0.14)';
    g.beginPath();
    g.ellipse(0, 4, 52, 9, 0, 0, Math.PI * 2);
    g.fill();

    rrect(-50, -68, 100, 66, 12);
    g.fillStyle = '#ffffff';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = '#1f555c';
    g.stroke();

    // Window
    rrect(-40, -58, 56, 46, 8);
    g.fillStyle = on ? '#ffe082' : '#cfd8dc';
    g.fill();
    if (on) {
      g.fillStyle = '#f28b50';
      g.beginPath();
      g.arc(-12, -30, 12, Math.PI, 0);
      g.fill();
      g.fillStyle = '#fff9c4';
      g.fillRect(-28, -28, 32, 6);
    }

    // Control panel
    rrect(24, -56, 18, 42, 4);
    g.fillStyle = '#e6f5f7';
    g.fill();
    g.fillStyle = on ? '#1f9e6e' : '#7b8794';
    g.beginPath();
    g.arc(33, -24, 5, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawTrain(cx, by, on, scale = 1) {
    g.save();
    const moveX = on ? trainX : 0;
    g.translate(cx + moveX, by);
    g.scale(scale, scale);

    // Smoke puffs
    if (on) {
      for (let i = 0; i < 3; i++) {
        const py = -72 - i * 16 - (reducedMotion ? 0 : (time * 24) % 12);
        const px = -14 - i * 10;
        g.fillStyle = `rgba(255,255,255,${0.8 - i * 0.22})`;
        g.beginPath();
        g.arc(px, py, 8 + i * 3, 0, Math.PI * 2);
        g.fill();
      }
    }

    g.fillStyle = 'rgba(0,0,0,0.14)';
    g.beginPath();
    g.ellipse(0, 4, 44, 8, 0, 0, Math.PI * 2);
    g.fill();

    // Body
    rrect(-38, -42, 76, 30, 8);
    g.fillStyle = on ? '#2f7fc1' : '#6c8aa3';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = '#1f3436';
    g.stroke();

    // Cab
    rrect(2, -64, 34, 28, 6);
    g.fillStyle = on ? '#f2a28a' : '#9aaab8';
    g.fill();
    g.stroke();

    // Chimney
    rrect(-26, -62, 16, 22, 4);
    g.fillStyle = '#334e52';
    g.fill();

    // Wheels
    g.fillStyle = '#1f3436';
    g.beginPath();
    g.arc(-22, -8, 10, 0, Math.PI * 2);
    g.arc(18, -8, 10, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffd95e';
    g.beginPath();
    g.arc(-22, -8, 4, 0, Math.PI * 2);
    g.arc(18, -8, 4, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawStep3() {
    hitZones = [];
    drawBackground(false);
    const sc = W < 440 ? 0.68 : (W < 600 ? 0.85 : 0.98);
    const canAct = state.phase !== 'guess';

    const items = [
      { id: 'tv', label: state.devices.tv ? '播放中' : '▶ 播放' },
      { id: 'microwave', label: state.devices.microwave ? '叮！熱了' : '▶ 開始' },
      { id: 'train', label: state.devices.train ? '嘟嘟跑' : '▶ 出發' }
    ];

    items.forEach((it) => {
      const c = deviceCenter(it.id);
      const on = state.devices[it.id];
      if (it.id === 'tv') drawTV(c.x, c.y, on, sc, on);
      if (it.id === 'microwave') drawMicrowave(c.x, c.y, on, sc);
      if (it.id === 'train') drawTrain(c.x, c.y, on, sc);

      const bw = Math.max(76, Math.min(118, W * 0.27));
      const bh = 64;
      const bx = c.x - bw / 2;
      const by = Math.min(H - bh - 10, c.y + 16);
      rrect(bx, by, bw, bh, 14);
      g.fillStyle = on ? '#1f9e6e' : '#ffffff';
      g.fill();
      g.lineWidth = 3;
      g.strokeStyle = on ? '#146c4b' : '#1f555c';
      g.stroke();

      g.fillStyle = on ? '#ffffff' : '#1f3436';
      g.font = `700 ${W < 420 ? 15 : 18}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(it.label, bx + bw / 2, by + bh / 2 + 1);

      if (canAct) {
        hitZones.push({ x: bx, y: by, w: bw, h: bh, onClick: () => pressDevice(it.id) });
        hitZones.push({ x: c.x - 45, y: c.y - 80, w: 90, h: 80, onClick: () => pressDevice(it.id) });
      }
    });
  }

  function drawEffects() {
    if (flashAlpha > 0.01) {
      g.fillStyle = `rgba(255,255,240,${flashAlpha})`;
      g.fillRect(0, 0, W, H);
    }

    particles.forEach((p) => {
      const a = Math.max(0, p.life / p.max);
      g.save();
      g.globalAlpha = a;
      g.fillStyle = p.color;
      g.translate(p.x, p.y);
      g.beginPath();
      for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 - Math.PI / 2;
        const ang2 = ang + Math.PI / 5;
        g.lineTo(Math.cos(ang) * p.size, Math.sin(ang) * p.size);
        g.lineTo(Math.cos(ang2) * p.size * 0.45, Math.sin(ang2) * p.size * 0.45);
      }
      g.closePath();
      g.fill();
      g.restore();
    });

    popups.forEach((pp) => {
      const t = 1 - pp.life / pp.max;
      const a = Math.max(0, Math.min(1, pp.life * 1.4));
      g.save();
      g.globalAlpha = a;
      drawPill(pp.x, pp.y - t * 24, pp.text, '#ffffff', pp.color, pp.color, W < 440 ? 15 : 18);
      g.restore();
    });
  }

  function draw() {
    g.clearRect(0, 0, W, H);
    if (state.step === 1) drawStep1();
    else if (state.step === 2) drawStep2();
    else drawStep3();
    drawEffects();
  }

  function tick(dtMs) {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    time += dt;
    if (flashAlpha > 0) flashAlpha = Math.max(0, flashAlpha - dt * 2.8);

    if (state.calcDemoIdx >= 0) {
      state.calcDemoTimer -= dt;
      if (state.calcDemoTimer <= 0) {
        const seq = ['2', '+', '3', '='];
        pressCalcKey(seq[state.calcDemoIdx]);
        state.calcDemoIdx++;
        if (state.calcDemoIdx >= seq.length) {
          state.calcDemoIdx = -1;
        } else {
          state.calcDemoTimer = 0.45;
        }
      }
    }

    if (state.demoQueue.length > 0) {
      state.demoTimer -= dt;
      if (state.demoTimer <= 0) {
        const id = state.demoQueue.shift();
        pressDevice(id);
        state.demoTimer = 0.55;
      }
    }

    if (state.step === 3 && state.devices.train && !reducedMotion) {
      trainX = Math.sin(time * 2.2) * 14;
    }

    particles = particles.filter((p) => {
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 120 * dt;
      return p.life > 0;
    });

    popups = popups.filter((pp) => {
      pp.life -= dt;
      return pp.life > 0;
    });

    draw();
  }

  function onCanvasPointerDown(ev) {
    if (state.phase === 'guess') return;
    const rect = canvas.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(ev.pointerId); } catch (_) {}
    }
    for (let i = hitZones.length - 1; i >= 0; i--) {
      const z = hitZones[i];
      if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) {
        z.onClick();
        return;
      }
    }
  }

  // Event listeners with AbortSignal
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.step)), { signal });
  });
  prevBtn.addEventListener('click', () => {
    if (state.step > 1) setStep(state.step - 1);
  }, { signal });
  nextBtn.addEventListener('click', () => {
    if (state.step < 3) setStep(state.step + 1);
  }, { signal });
  retryBtn.addEventListener('click', () => {
    resetStepData(state.step);
    renderUI();
  }, { signal });
  muteBtn.addEventListener('click', () => {
    if (audio && typeof audio.setEnabled === 'function') {
      audio.setEnabled(!audio.enabled);
    }
    updateMuteUI();
    sfxClick();
  }, { signal });
  canvas.addEventListener('pointerdown', onCanvasPointerDown, { signal });
  labEl.addEventListener('keydown', (ev) => {
    if (ev.key === ' ' || ev.key === 'Enter') {
      const tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : '';
      if (tag === 'button') return;
      ev.preventDefault();
      runDemo();
    }
  }, { signal });

  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(stageEl);
  }
  if (signal) {
    signal.addEventListener('abort', () => {
      if (ro) ro.disconnect();
    });
  }

  function reset() {
    state.step = 1;
    resetStepData(1);
    renderUI();
    draw();
  }

  function destroy() {
    activeOscs.forEach((o) => {
      try { o.stop(); } catch (_) {}
    });
    activeOscs = [];
    if (ro) ro.disconnect();
  }

  function getPublicState() {
    return {
      step: state.step,
      phase: state.phase,
      guessed: state.guessed,
      guessIdx: state.guessIdx,
      blackout: state.blackout,
      calcResult: state.calcResult,
      devicesPressed: state.devicesPressed
    };
  }

  function setParam(k, v) {
    if (k === 'blackout') state.blackout = Boolean(v);
    else if (k === 'lamp2On') state.lamp2On = Boolean(v);
    else if (k === 'calcResult') state.calcResult = String(v);
    else if (k === 'guessed') state.guessed = Boolean(v);
    else if (k === 'guessIdx') state.guessIdx = Number(v);
    else if (k === 'phase') state.phase = String(v);
    renderUI();
    draw();
  }

  (window.__labs ||= {})[LAB_ID] = {
    setStep,
    setParam,
    run: runDemo,
    state: getPublicState
  };

  updateMuteUI();
  resize();
  if (isPoster) {
    state.step = 1;
    state.phase = 'done';
    state.guessed = true;
    state.guessIdx = 1;
    state.blackout = true;
  }
  renderUI();
  draw();
  onTick(tick);

  return { reset, destroy };
}
