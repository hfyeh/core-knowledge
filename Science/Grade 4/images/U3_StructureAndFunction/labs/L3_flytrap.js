export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden;display:flex;flex-direction:column;gap:10px}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.topbar{display:flex;align-items:center;justify-content:space-between;gap:8px}.ck-ui-tabs{display:flex;flex:1;min-width:0;gap:6px}.ck-ui-tab{flex:1;min-width:0;min-height:44px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.ck-ui-icon{min-width:44px;min-height:44px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center}.stage-wrap{width:100%;border-radius:var(--radius);border:1px solid var(--border);overflow:hidden;background:#dff0e2;position:relative}.stage-wrap canvas{display:block;width:100%;touch-action:none;cursor:pointer}.lower-grid{display:grid;grid-template-columns:1.45fr 1fr;gap:10px;align-items:stretch}.lab.is-narrow .lower-grid{grid-template-columns:1fr}@media (max-width:559px){.lower-grid{grid-template-columns:1fr}}.card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;gap:10px}.step-prompt{font-size:16px;font-weight:700;line-height:1.45;margin:0;color:var(--text)}.step-hint{font-size:15px;line-height:1.45;margin:0;color:var(--muted)}.choice-row{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1;min-width:120px;min-height:44px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:6px}.result-box{background:var(--primary-soft);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;font-size:15px;line-height:1.5}.result-main{font-weight:700;color:var(--primary);margin:0}.result-quote{margin:0;color:var(--text);font-size:14px}.ctrl-card{justify-content:center}.ctrl-card[hidden],.ck-ui-op[hidden],.ck-ui-sec[hidden]{display:none}.ck-ui-op,.ck-ui-sec{width:100%;min-height:44px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.ck-ui-nav{width:100%;display:flex;justify-content:flex-end;gap:8px;margin-top:2px}.ck-ui-prev,.ck-ui-next{min-height:44px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.lab.is-compact .ck-ui-tab{font-size:12px}@media (max-width:520px){.lab{padding:8px;gap:8px}.ck-ui-tab{font-size:12px}.ck-ui-choice{min-width:0}}";
export const html = "<div class=\"lab\"><div class=\"topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 碰一次</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 碰兩次</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 蒼蠅來了</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"開啟或關閉音效\" title=\"音效開關\">🔊</button></div><div class=\"stage-wrap\"><canvas tabindex=\"0\" aria-label=\"捕蠅草的感應毛互動實驗場景\"></canvas></div><div class=\"lower-grid\"><div class=\"card msg-card\"><p class=\"step-prompt\" data-question></p><div class=\"choice-row\" data-choices></div><p class=\"step-hint\" data-hint></p><div class=\"result-box\" data-result hidden><p class=\"result-main\" data-result-text></p><p class=\"result-quote\" data-quote-text></p></div></div><div class=\"card ctrl-card\" data-ctrl-card hidden><button type=\"button\" class=\"ck-ui-op\" data-op>示範：碰兩次</button><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const stageWrap = root.querySelector('.stage-wrap');
  const canvas = root.querySelector('canvas');
  const g = canvas.getContext('2d');

  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const questionEl = root.querySelector('[data-question]');
  const choicesEl = root.querySelector('[data-choices]');
  const hintEl = root.querySelector('[data-hint]');
  const resultBox = root.querySelector('[data-result]');
  const resultTextEl = root.querySelector('[data-result-text]');
  const quoteTextEl = root.querySelector('[data-quote-text]');
  const ctrlCard = root.querySelector('[data-ctrl-card]');
  const opBtn = root.querySelector('[data-op]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const TIMER_DURATION_MS = 5000;
  const CLOSE_DURATION_MS = 300;
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEPS = {
    1: {
      question: '先猜猜看：碰一根感應毛一次，捕蠅草會？',
      choices: [
        { id: 'close', label: '🪤 馬上關起來' },
        { id: 'open', label: '🌿 不會關' }
      ],
      correct: 'open',
      hint: '請點按葉片裡的三根小感應毛（只碰一次），觀察計時器轉完一圈。',
      opLabel: '示範：碰一次',
      quote: '課本說：「捕蠅草具有充當感應器的微小感應毛。當一根感應毛在短時間內被觸碰兩次時，植物的葉片就會迅速閉合。」'
    },
    2: {
      question: '先猜猜看：在短時間內碰兩次呢？',
      choices: [
        { id: 'close', label: '⚡ 會關起來' },
        { id: 'open', label: '🌱 還是不會關' }
      ],
      correct: 'close',
      hint: '在計時器（20 秒內）轉完前，連續點感應毛兩次！',
      opLabel: '示範：碰兩次',
      quote: '課本說：「當一根感應毛在短時間內被觸碰兩次時，植物的葉片就會迅速閉合。」'
    },
    3: {
      question: '先猜猜看：蒼蠅走過感應毛，捕蠅草會？',
      choices: [
        { id: 'catch', label: '🪰 抓住牠' },
        { id: 'ignore', label: '🍃 不理牠' }
      ],
      correct: 'catch',
      hint: '觀察蒼蠅慢慢走過感應毛，也可以用手指或滑鼠拖動蒼蠅。',
      opLabel: '示範：蒼蠅走過',
      quote: '課本說：「昆蟲被困在葉片內部，植物在此處消化昆蟲。」'
    }
  };

  let cssW = 640;
  let cssH = 400;
  let timeMs = 0;

  const st = {
    step: 1,
    phase: 'guess',
    guess: null,
    touches: 0,
    sinceFirstMs: 0,
    timerRunning: false,
    timerExpired: false,
    closed: false,
    closeProgress: 0,
    flyCaught: false,
    outcomeMsg: '',
    records: [],
    demoQueue: [],
    hairs: [
      { id: 0, bend: 0, bendVel: 0, glow: 0, x: 0, y: 0, tipX: 0, tipY: 0, hitR: 48 },
      { id: 1, bend: 0, bendVel: 0, glow: 0, x: 0, y: 0, tipX: 0, tipY: 0, hitR: 48 },
      { id: 2, bend: 0, bendVel: 0, glow: 0, x: 0, y: 0, tipX: 0, tipY: 0, hitR: 48 }
    ],
    fly: {
      t: 0,
      x: 0,
      y: 0,
      dragging: false,
      autoWalk: false,
      lastHairIdx: -1,
      wingPhase: 0
    },
    particles: [],
    popups: []
  };

  function playSound(kind) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume();
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.connect(gain);
      gain.connect(ac.destination);

      if (kind === 'touch') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(1320, now + 0.11);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (kind === 'snap') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(58, now + 0.18);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else if (kind === 'timeout') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.setValueAtTime(330, now + 0.08);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      }
    } catch (_) {}
  }

  function updateMuteIcon() {
    const on = ctx.audio ? ctx.audio.enabled : true;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-pressed', String(!on));
  }

  function addPopup(text, x, y, color = '#1f555c') {
    st.popups.push({ text, x, y, color, age: 0, dur: 850 });
  }

  function addSparkles(x, y, count = 7) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 45 + Math.random() * 65;
      st.particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        r: 2.5 + Math.random() * 2.5,
        age: 0,
        dur: 420 + Math.random() * 180
      });
    }
  }

  function getTrapMetrics() {
    const narrow = cssW < 560;
    const trapCx = cssW * (narrow ? 0.50 : 0.48);
    const trapCy = cssH * 0.57;
    const trapRx = Math.min(cssW * (narrow ? 0.38 : 0.32), cssH * 0.52);
    const trapRy = trapRx * 0.54;
    return { trapCx, trapCy, trapRx, trapRy };
  }

  // Parametric clamshell curves for t in [0, 1], p in [0 (open), 1 (closed)]
  function trapCurves(t, p, metrics) {
    const { trapCx, trapCy, trapRx, trapRy } = metrics;
    const w = Math.sin(t * Math.PI) * trapRy;

    // Central midrib (hinge line connecting both lobes)
    const mx = trapCx - trapRx * 0.92 + t * (trapRx * 1.84);
    const my = trapCy + trapRy * 0.28 + Math.sin(t * Math.PI) * (trapRy * 0.16);

    // Upper lobe outer rim (opens upward/back in ~65-deg V, closes down onto seam)
    const uxOpen = mx - 0.16 * w;
    const uyOpen = my - 1.24 * w;
    const uxClosed = mx + 0.04 * w;
    const uyClosed = my - 0.84 * w;
    const ux = uxOpen + (uxClosed - uxOpen) * p;
    const uy = uyOpen + (uyClosed - uyOpen) * p;

    // Lower lobe outer rim (opens forward/out in ~65-deg V, closes up to meet upper rim)
    const lxOpen = mx + 0.30 * w;
    const lyOpen = my - 0.38 * w;
    const lx = lxOpen + (uxClosed - lxOpen) * p;
    const ly = lyOpen + (uyClosed - lyOpen) * p;

    return { mx, my, ux, uy, lx, ly, w };
  }

  function computeLayout() {
    const metrics = getTrapMetrics();
    const { trapRx, trapRy } = metrics;

    const tPositions = [0.30, 0.50, 0.70];
    const hitR = Math.max(26, Math.min(48, trapRx * 0.22));
    for (let i = 0; i < 3; i++) {
      const c = trapCurves(tPositions[i], 0, metrics);
      const hx = c.mx + 0.10 * c.w;
      const hy = c.my - 0.24 * c.w;
      const hLen = Math.max(24, trapRy * 0.36);
      st.hairs[i].x = hx;
      st.hairs[i].y = hy;
      st.hairs[i].tipX = hx - 2;
      st.hairs[i].tipY = hy - hLen;
      st.hairs[i].hitR = hitR;
    }

    positionFlyOnPath(st.fly.t);
    return metrics;
  }

  function positionFlyOnPath(t) {
    const metrics = getTrapMetrics();
    const clamped = Math.max(0.08, Math.min(0.92, t));
    const c = trapCurves(clamped, 0, metrics);
    st.fly.x = c.mx + 0.11 * c.w;
    st.fly.y = c.my - 0.28 * c.w - 8;
  }

  function clearStepState(keepGuess = false) {
    st.touches = 0;
    st.sinceFirstMs = 0;
    st.timerRunning = false;
    st.timerExpired = false;
    st.closed = false;
    st.closeProgress = 0;
    st.flyCaught = false;
    st.outcomeMsg = '';
    st.demoQueue = [];
    st.particles = [];
    st.popups = [];
    for (const h of st.hairs) {
      h.bend = 0;
      h.bendVel = 0;
      h.glow = 0;
    }
    st.fly.t = 0.10;
    st.fly.dragging = false;
    st.fly.autoWalk = false;
    st.fly.lastHairIdx = -1;
    positionFlyOnPath(st.fly.t);

    if (!keepGuess) {
      st.guess = null;
      st.phase = 'guess';
    } else {
      st.phase = 'play';
      if (st.step === 3) {
        st.fly.autoWalk = true;
      }
    }
  }

  function setStep(n) {
    const stepNum = Math.max(1, Math.min(3, Number(n) || 1));
    st.step = stepNum;
    clearStepState(false);
    syncUI();
  }

  function triggerClose(caughtFly = false) {
    if (st.closed) return;
    st.closed = true;
    st.timerRunning = false;
    st.flyCaught = caughtFly;
    st.fly.autoWalk = false;
    st.fly.dragging = false;
    playSound('snap');
    const { trapCx, trapCy, trapRy } = computeLayout();
    addPopup('啪！', trapCx, trapCy - trapRy * 0.72, '#c93b4b');
    addSparkles(trapCx, trapCy - trapRy * 0.25, 10);

    st.records.push({ touches: st.touches, closed: true });
    if (st.step === 2) {
      st.outcomeMsg = '碰兩次，啪！一下就關起來了，好快！';
    } else if (st.step === 3) {
      st.outcomeMsg = '蒼蠅碰了兩次感應毛，被抓住了！捕蠅草用接觸來感知昆蟲。';
    }
    st.phase = 'result';
    syncUI();
  }

  function touchHair(idx) {
    if (st.phase === 'guess' || st.closed) return;
    const h = st.hairs[idx];
    if (!h) return;

    if (st.step === 1 && st.touches >= 1) {
      return;
    }

    h.bendVel = (idx === 2 ? -14 : 14);
    h.glow = 1;
    playSound('touch');
    addSparkles(h.tipX, h.tipY, 6);
    addPopup('碰！', h.tipX, h.tipY - 14, '#1f555c');

    if (st.touches === 0) {
      st.touches = 1;
      st.sinceFirstMs = 0;
      st.timerRunning = true;
      st.timerExpired = false;
    } else if (st.touches === 1) {
      st.touches = 2;
      if (st.step === 2 || st.step === 3) {
        if (st.timerRunning && st.sinceFirstMs < TIMER_DURATION_MS) {
          triggerClose(st.step === 3);
          return;
        } else {
          st.closed = false;
          st.records.push({ touches: 2, closed: false });
          st.outcomeMsg = '太晚了，要在 20 秒內再碰一次喔！';
          st.phase = 'result';
        }
      }
    }
    syncUI();
  }

  function handleTimerExpired() {
    st.timerRunning = false;
    st.timerExpired = true;
    st.closed = false;
    playSound('timeout');

    if (st.step === 1) {
      st.records.push({ touches: 1, closed: false });
      st.outcomeMsg = '只碰一次，捕蠅草沒有關！';
      st.phase = 'result';
    } else if (st.step === 2) {
      st.records.push({ touches: 1, closed: false });
      st.outcomeMsg = '太晚了，要在 20 秒內再碰一次喔！';
      st.phase = 'result';
    } else if (st.step === 3) {
      st.fly.autoWalk = false;
      st.records.push({ touches: st.touches, closed: false });
      st.outcomeMsg = '間隔太久了，捕蠅草沒有關起來！';
      st.phase = 'result';
    }
    syncUI();
  }

  function runDemo() {
    if (st.phase === 'guess') {
      selectGuess(STEPS[st.step].choices[0].id);
    }
    if (st.phase === 'result' || st.touches > 0 || st.closed) {
      clearStepState(true);
      syncUI();
    }
    if (st.step === 1) {
      st.demoQueue = [
        { delayMs: 120, fn: () => touchHair(1) }
      ];
    } else if (st.step === 2) {
      st.demoQueue = [
        { delayMs: 120, fn: () => touchHair(1) },
        { delayMs: 920, fn: () => touchHair(1) }
      ];
    } else if (st.step === 3) {
      st.fly.t = 0.10;
      st.fly.lastHairIdx = -1;
      st.fly.autoWalk = true;
      positionFlyOnPath(st.fly.t);
    }
  }

  function selectGuess(choiceId) {
    st.guess = choiceId;
    if (st.phase === 'guess') {
      clearStepState(true);
      st.guess = choiceId;
    }
    syncUI();
  }

  function retryStep() {
    clearStepState(true);
    syncUI();
  }

  function syncUI() {
    const spec = STEPS[st.step];

    tabBtns.forEach((btn) => {
      const s = Number(btn.dataset.step);
      const active = s === st.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    prevBtn.disabled = st.step === 1;
    nextBtn.disabled = st.step === 3;

    questionEl.textContent = spec.question;

    if (choicesEl.dataset.renderedStep !== String(st.step)) {
      choicesEl.dataset.renderedStep = String(st.step);
      choicesEl.innerHTML = '';
      spec.choices.forEach((ch) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice';
        b.dataset.choice = ch.id;
        b.textContent = ch.label;
        b.addEventListener('click', () => selectGuess(ch.id), { signal: ctx.signal });
        choicesEl.appendChild(b);
      });
    }

    Array.from(choicesEl.querySelectorAll('.ck-ui-choice')).forEach((b) => {
      const sel = b.dataset.choice === st.guess;
      b.classList.toggle('is-selected', sel);
      b.disabled = st.phase !== 'guess';
    });

    if (st.phase === 'guess') {
      ctrlCard.hidden = true;
      opBtn.hidden = true;
      retryBtn.hidden = true;
      resultBox.hidden = true;
      hintEl.hidden = false;
      hintEl.textContent = '先點選上方一個想法，再開始動手實驗！';
    } else {
      ctrlCard.hidden = false;
      opBtn.hidden = false;
      opBtn.textContent = spec.opLabel;
      retryBtn.hidden = false;
      hintEl.hidden = st.phase === 'result';
      hintEl.textContent = spec.hint;

      if (st.phase === 'result') {
        resultBox.hidden = false;
        const guessedRight = st.guess === spec.correct;
        const prefix = guessedRight ? '你猜對了！' : '看看發生了什麼事：';
        resultTextEl.textContent = `${prefix}${st.outcomeMsg}`;
        quoteTextEl.textContent = spec.quote;
      } else {
        resultBox.hidden = true;
      }
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (st.phase === 'guess') return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    if (st.step === 3 && !st.closed && st.phase === 'play') {
      const dfx = px - st.fly.x;
      const dfy = py - st.fly.y;
      if (Math.hypot(dfx, dfy) <= 36) {
        st.fly.dragging = true;
        st.fly.autoWalk = false;
        canvas.setPointerCapture(e.pointerId);
        return;
      }
    }

    if (!st.closed && st.phase === 'play') {
      let bestIdx = -1;
      let bestDist = Infinity;
      for (let i = 0; i < 3; i++) {
        const h = st.hairs[i];
        const midX = (h.x + h.tipX) * 0.5;
        const midY = (h.y + h.tipY) * 0.5;
        const d = Math.hypot(px - midX, py - midY);
        const r = Math.max(28, h.hitR);
        if (d <= r && d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      if (bestIdx !== -1) {
        touchHair(bestIdx);
      }
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', (e) => {
    if (!st.fly.dragging || st.closed || st.phase !== 'play') return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const { trapCx, trapRx } = getTrapMetrics();
    const startX = trapCx - trapRx * 0.80;
    const endX = trapCx + trapRx * 0.80;
    st.fly.t = Math.max(0.08, Math.min(0.92, (px - startX) / (endX - startX)));
    positionFlyOnPath(st.fly.t);
    checkFlyHairCollision();
  }, { signal: ctx.signal });

  canvas.addEventListener('pointerup', (e) => {
    if (st.fly.dragging) {
      st.fly.dragging = false;
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    }
  }, { signal: ctx.signal });

  function checkFlyHairCollision() {
    if (st.closed || st.phase !== 'play') return;
    for (let i = 0; i < 3; i++) {
      const h = st.hairs[i];
      if (Math.abs(st.fly.x - h.x) < 16 && st.fly.lastHairIdx !== i) {
        st.fly.lastHairIdx = i;
        touchHair(i);
        break;
      }
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.step)), { signal: ctx.signal });
  });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteIcon();
    }
  }, { signal: ctx.signal });
  opBtn.addEventListener('click', runDemo, { signal: ctx.signal });
  retryBtn.addEventListener('click', retryStep, { signal: ctx.signal });
  prevBtn.addEventListener('click', () => setStep(st.step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(st.step + 1), { signal: ctx.signal });

  labEl.addEventListener('keydown', (e) => {
    if (e.key === '1' || e.key === '2' || e.key === '3') {
      if (st.phase === 'play') {
        e.preventDefault();
        touchHair(Number(e.key) - 1);
      }
    } else if (e.code === 'Space' || e.key === ' ') {
      if (document.activeElement === canvas || document.activeElement === labEl) {
        e.preventDefault();
        runDemo();
      }
    } else if (e.key === 'r' || e.key === 'R') {
      if (st.phase !== 'guess') {
        e.preventDefault();
        retryStep();
      }
    }
  }, { signal: ctx.signal });

  function updateCanvasSize() {
    const w = Math.max(280, Math.floor(stageWrap.clientWidth || labEl.clientWidth - 24));
    const h = Math.max(240, Math.min(520, Math.round(w * 0.625)));
    cssW = w;
    cssH = h;
    labEl.classList.toggle('is-narrow', w < 560);
    labEl.classList.toggle('is-compact', w <= 520);

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = cssH + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeLayout();
  }

  const ro = new ResizeObserver(updateCanvasSize);
  ro.observe(stageWrap);
  ctx.signal.addEventListener('abort', () => ro.disconnect());

  function tick(dt) {
    const stepDt = Math.min(50, dt || 16.67);
    timeMs += stepDt;

    if (st.demoQueue.length > 0) {
      for (let i = st.demoQueue.length - 1; i >= 0; i--) {
        st.demoQueue[i].delayMs -= stepDt;
        if (st.demoQueue[i].delayMs <= 0) {
          const item = st.demoQueue.splice(i, 1)[0];
          item.fn();
        }
      }
    }

    if (st.timerRunning && !st.closed) {
      st.sinceFirstMs += stepDt;
      if (st.sinceFirstMs >= TIMER_DURATION_MS) {
        st.sinceFirstMs = TIMER_DURATION_MS;
        handleTimerExpired();
      }
    }

    if (st.closed && st.closeProgress < 1) {
      st.closeProgress = Math.min(1, st.closeProgress + stepDt / CLOSE_DURATION_MS);
    }

    for (const h of st.hairs) {
      const spring = -140 * h.bend - 12 * h.bendVel;
      h.bendVel += spring * (stepDt / 1000);
      h.bend += h.bendVel * (stepDt / 1000);
      if (h.glow > 0) {
        h.glow = Math.max(0, h.glow - stepDt / 550);
      }
    }

    st.fly.wingPhase += stepDt * 0.045;
    if (st.step === 3 && st.phase === 'play' && st.fly.autoWalk && !st.fly.dragging && !st.closed) {
      st.fly.t += stepDt * 0.00021;
      if (st.fly.t > 0.90) {
        st.fly.autoWalk = false;
      }
      positionFlyOnPath(st.fly.t);
      checkFlyHairCollision();
    }

    for (let i = st.particles.length - 1; i >= 0; i--) {
      const p = st.particles[i];
      p.age += stepDt;
      p.x += p.vx * (stepDt / 1000);
      p.y += p.vy * (stepDt / 1000);
      if (p.age >= p.dur) st.particles.splice(i, 1);
    }
    for (let i = st.popups.length - 1; i >= 0; i--) {
      const pop = st.popups[i];
      pop.age += stepDt;
      pop.y -= 24 * (stepDt / 1000);
      if (pop.age >= pop.dur) st.popups.splice(i, 1);
    }

    draw();
  }

  function roundRect(x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function drawBackground() {
    const sky = g.createLinearGradient(0, 0, 0, cssH);
    sky.addColorStop(0, '#eef7ef');
    sky.addColorStop(0.62, '#d9eedc');
    sky.addColorStop(1, '#b7d9bc');
    g.fillStyle = sky;
    g.fillRect(0, 0, cssW, cssH);

    const sun = g.createRadialGradient(cssW * 0.16, cssH * 0.14, 10, cssW * 0.16, cssH * 0.14, cssW * 0.45);
    sun.addColorStop(0, 'rgba(255, 252, 224, 0.72)');
    sun.addColorStop(1, 'rgba(255, 252, 224, 0)');
    g.fillStyle = sun;
    g.fillRect(0, 0, cssW, cssH);

    const sway = reducedMotion ? 0 : Math.sin(timeMs * 0.0014) * 5;
    const reedPositions = [0.08, 0.14, 0.84, 0.91, 0.95];
    g.lineCap = 'round';
    reedPositions.forEach((rxRatio, idx) => {
      const bx = cssW * rxRatio;
      const by = cssH * 0.86;
      const h = cssH * (0.28 + (idx % 3) * 0.08);
      g.strokeStyle = 'rgba(118, 168, 124, 0.42)';
      g.lineWidth = 3.5;
      g.beginPath();
      g.moveTo(bx, by);
      g.quadraticCurveTo(bx + sway * 0.5, by - h * 0.5, bx + sway * (idx % 2 === 0 ? 1 : -0.8), by - h);
      g.stroke();

      if (idx === 1 || idx === 3) {
        const tx = bx + sway * (idx % 2 === 0 ? 1 : -0.8);
        const ty = by - h + 14;
        g.fillStyle = 'rgba(138, 98, 68, 0.45)';
        roundRect(tx - 4, ty - 14, 8, 22, 4);
        g.fill();
      }
    });

    const ground = g.createLinearGradient(0, cssH * 0.80, 0, cssH);
    ground.addColorStop(0, '#7ea66b');
    ground.addColorStop(1, '#587d48');
    g.fillStyle = ground;
    g.beginPath();
    g.moveTo(0, cssH * 0.84);
    g.quadraticCurveTo(cssW * 0.35, cssH * 0.78, cssW * 0.68, cssH * 0.83);
    g.quadraticCurveTo(cssW * 0.85, cssH * 0.86, cssW, cssH * 0.82);
    g.lineTo(cssW, cssH);
    g.lineTo(0, cssH);
    g.closePath();
    g.fill();
  }

  function traceClamshellLobe(samples, side) {
    // side: 'upper' traces midrib M(t) -> upper rim U(t), 'lower' traces midrib M(t) -> lower rim L(t)
    g.beginPath();
    g.moveTo(samples[0].mx, samples[0].my);
    for (let i = 1; i < samples.length; i++) {
      g.lineTo(samples[i].mx, samples[i].my);
    }
    for (let i = samples.length - 1; i >= 0; i--) {
      const px = side === 'upper' ? samples[i].ux : samples[i].lx;
      const py = side === 'upper' ? samples[i].uy : samples[i].ly;
      g.lineTo(px, py);
    }
    g.closePath();
  }

  function drawSpine(bx, by, tx, ty, fill, stroke) {
    const dx = tx - bx;
    const dy = ty - by;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * 4.2;
    const ny = (dx / len) * 4.2;

    g.fillStyle = fill;
    g.strokeStyle = stroke;
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(bx + nx, by + ny);
    g.lineTo(tx, ty);
    g.lineTo(bx - nx, by - ny);
    g.closePath();
    g.fill();
    g.stroke();
  }

  function drawFlytrap() {
    const metrics = computeLayout();
    const { trapCx, trapCy, trapRx, trapRy } = metrics;
    const p = st.closeProgress;
    const breathe = reducedMotion ? 0 : Math.sin(timeMs * 0.0022) * 1.8;

    const N = 32;
    const samples = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const c = trapCurves(t, p, metrics);
      const lift = breathe * Math.sin(t * Math.PI);
      samples.push({
        t,
        mx: c.mx,
        my: c.my,
        ux: c.ux,
        uy: c.uy + lift * (1 - p),
        lx: c.lx,
        ly: c.ly + lift * 0.4 * (1 - p),
        w: c.w
      });
    }

    const midCenter = samples[N >> 1];
    const stemBaseX = trapCx - 8;
    const stemBaseY = cssH * 0.89;

    g.save();

    // 1. Ground shadow placed directly at the base of the petiole
    g.fillStyle = 'rgba(28, 52, 26, 0.24)';
    g.beginPath();
    g.ellipse(stemBaseX, stemBaseY + 2, trapRx * 0.46, 9, 0, 0, Math.PI * 2);
    g.fill();

    // 2. Green petiole (leaf stem) joined seamlessly into the central midrib at the bottom of the leaf
    const stemGrad = g.createLinearGradient(midCenter.mx - 18, midCenter.my, stemBaseX + 18, stemBaseY);
    stemGrad.addColorStop(0, '#5ea84c');
    stemGrad.addColorStop(0.55, '#6cb859');
    stemGrad.addColorStop(1, '#447d38');
    g.fillStyle = stemGrad;
    g.strokeStyle = '#386e2d';
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(midCenter.mx - 16, midCenter.my - 5);
    g.quadraticCurveTo(midCenter.mx - 10, (midCenter.my + stemBaseY) * 0.52, stemBaseX - 20, stemBaseY);
    g.quadraticCurveTo(stemBaseX, stemBaseY + 5, stemBaseX + 18, stemBaseY);
    g.quadraticCurveTo(midCenter.mx + 8, (midCenter.my + stemBaseY) * 0.52, midCenter.mx + 16, midCenter.my - 5);
    g.closePath();
    g.fill();
    g.stroke();

    // 3. UPPER LOBE (Back/Top clamshell leaf)
    // Outer green rim / back shell visible along top edge & when closed
    g.save();
    g.translate(0, -3.5);
    traceClamshellLobe(samples, 'upper');
    const upperGreen = g.createLinearGradient(trapCx, midCenter.uy, trapCx, midCenter.my);
    upperGreen.addColorStop(0, '#6ec45a');
    upperGreen.addColorStop(1, '#498f3a');
    g.fillStyle = upperGreen;
    g.strokeStyle = '#38702c';
    g.lineWidth = 1.8;
    g.fill();
    g.stroke();
    g.restore();

    // Upper lobe's crimson red inner surface (visible when open in V-shape)
    if (p < 0.94) {
      traceClamshellLobe(samples, 'upper');
      const upperRed = g.createRadialGradient(
        trapCx - trapRx * 0.06,
        midCenter.my - trapRy * 0.55,
        10,
        trapCx,
        midCenter.my - trapRy * 0.5,
        trapRx * 0.95
      );
      upperRed.addColorStop(0, '#e85a6b');
      upperRed.addColorStop(0.65, '#c43244');
      upperRed.addColorStop(1, '#8c1b29');
      g.fillStyle = upperRed;
      g.fill();

      // Glossy highlight & tiny digestive glands on upper red surface
      g.fillStyle = 'rgba(255, 205, 210, 0.22)';
      g.beginPath();
      g.ellipse(trapCx - trapRx * 0.18, midCenter.my - trapRy * 0.72, trapRx * 0.34, trapRy * 0.14, -0.1, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = 'rgba(105, 14, 26, 0.25)';
      for (let d = -3; d <= 3; d++) {
        g.beginPath();
        g.arc(trapCx + d * (trapRx * 0.20), midCenter.my - trapRy * 0.56 + (d % 2) * 9, 2, 0, Math.PI * 2);
        g.fill();
      }
    }

    // Upper lobe marginal spines (attached directly to upper rim U(t))
    const spineCount = 10;
    const spineLen = Math.max(17, trapRy * 0.27);
    for (let i = 0; i < spineCount; i++) {
      const u = (i + 0.5) / spineCount;
      const idx = Math.min(N - 1, Math.max(1, Math.round(u * N)));
      const s = samples[idx];
      const prev = samples[Math.max(0, idx - 1)];
      const next = samples[Math.min(N, idx + 1)];

      // Outward tangent normal along upper rim
      const tx = next.ux - prev.ux;
      const ty = next.uy - prev.uy;
      const tLen = Math.hypot(tx, ty) || 1;
      const outX = ty / tLen;
      const outY = -tx / tLen;

      // Rotate spine downward as upper lobe closes (p: 0 -> 1) so it crosses the closed seam!
      const rot = p * 1.48;
      const dirX = outX * Math.cos(rot) - outY * Math.sin(rot);
      const dirY = outX * Math.sin(rot) + outY * Math.cos(rot);

      // Anchor 2px inside the rim so there is zero visual gap
      const bx = s.ux - outX * 2;
      const by = s.uy - outY * 2;
      drawSpine(bx, by, bx + dirX * spineLen, by + dirY * spineLen, '#74c961', '#3b782f');
    }

    // 4. LOWER LOBE INNER RED SURFACE (lower half of the V-shaped open mouth)
    if (p < 0.94) {
      traceClamshellLobe(samples, 'lower');
      const lowerRed = g.createLinearGradient(trapCx, midCenter.ly, trapCx, midCenter.my);
      lowerRed.addColorStop(0, '#d94859');
      lowerRed.addColorStop(0.6, '#b82a3b');
      lowerRed.addColorStop(1, '#821724');
      g.fillStyle = lowerRed;
      g.fill();
    }

    // 5. THREE SENSITIVE TRIGGER HAIRS growing on the inner surface
    if (p < 0.85) {
      const hairAlpha = 1 - p * 0.85;
      g.save();
      g.globalAlpha = hairAlpha;
      for (let i = 0; i < 3; i++) {
        const h = st.hairs[i];
        const tipX = h.tipX + h.bend;
        const tipY = h.tipY + Math.abs(h.bend) * 0.15;

        if (st.phase === 'play' && st.touches === 0 && st.step !== 3) {
          const pulse = 0.5 + 0.5 * Math.sin(timeMs * 0.005 + i);
          g.strokeStyle = `rgba(255, 248, 210, ${0.34 + pulse * 0.35})`;
          g.lineWidth = 2;
          g.beginPath();
          g.arc((h.x + tipX) * 0.5, (h.y + tipY) * 0.5, 18 + pulse * 4, 0, Math.PI * 2);
          g.stroke();
        }

        if (h.glow > 0) {
          const halo = g.createRadialGradient(tipX, tipY, 2, tipX, tipY, 26);
          halo.addColorStop(0, `rgba(255, 246, 150, ${h.glow * 0.9})`);
          halo.addColorStop(1, 'rgba(255, 246, 150, 0)');
          g.fillStyle = halo;
          g.beginPath();
          g.arc(tipX, tipY, 26, 0, Math.PI * 2);
          g.fill();
        }

        g.fillStyle = '#f2e8a0';
        g.beginPath();
        g.arc(h.x, h.y, 4.5, 0, Math.PI * 2);
        g.fill();

        g.strokeStyle = h.glow > 0.1 ? '#fff7b8' : '#f7f3d2';
        g.lineWidth = 3.2;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(h.x, h.y);
        g.quadraticCurveTo((h.x + tipX) * 0.5 + h.bend * 0.3, (h.y + tipY) * 0.5, tipX, tipY);
        g.stroke();

        g.fillStyle = 'rgba(31, 52, 54, 0.76)';
        roundRect(h.x - 10, h.y + 6, 20, 18, 9);
        g.fill();
        g.fillStyle = '#ffffff';
        g.font = '700 13px system-ui, sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(String(i + 1), h.x, h.y + 15);
      }
      g.restore();
    }

    // 6. CARTOON FLY (Step 3) walking on the inner leaf surface
    if (st.step === 3) {
      drawFly(p);
    }

    // 7. LOWER LOBE OUTER GREEN SHELL (curves from midrib M(t) up to lower rim L(t))
    // When open (p=0), shows the front-underside green cup of the lower lobe while keeping the red V-mouth open above it.
    // When closed (p=1), swings up to meet U(t) and encloses the trap!
    g.beginPath();
    g.moveTo(samples[0].mx, samples[0].my);
    for (let i = 1; i <= N; i++) {
      // Slight downward bulge below midrib for 3D clamshell fullness
      const bulge = Math.sin(samples[i].t * Math.PI) * (8 + p * 6);
      g.lineTo(samples[i].mx, samples[i].my + bulge);
    }
    for (let i = N; i >= 0; i--) {
      g.lineTo(samples[i].lx, samples[i].ly);
    }
    g.closePath();

    const lowerGreen = g.createLinearGradient(trapCx, midCenter.ly, trapCx, midCenter.my + 12);
    lowerGreen.addColorStop(0, '#78c964');
    lowerGreen.addColorStop(0.55, '#59a648');
    lowerGreen.addColorStop(1, '#3e7d32');
    g.fillStyle = lowerGreen;
    g.strokeStyle = '#366e2b';
    g.lineWidth = 1.8;
    g.fill();
    g.stroke();

    // Veins radiating from midrib toward lower lobe rim
    g.strokeStyle = 'rgba(205, 245, 185, 0.36)';
    g.lineWidth = 1.4;
    for (let v = 1; v <= 7; v++) {
      const idx = Math.round((v / 8) * N);
      const s = samples[idx];
      const bulge = Math.sin(s.t * Math.PI) * (6 + p * 4);
      g.beginPath();
      g.moveTo(s.mx, s.my + bulge * 0.7);
      g.quadraticCurveTo((s.mx + s.lx) * 0.5 + 4, (s.my + s.ly) * 0.5 + 4, s.lx, s.ly + 2);
      g.stroke();
    }

    // Central Midrib ridge highlight (clearly connecting the two clamshell halves to the petiole)
    g.strokeStyle = '#84d46e';
    g.lineWidth = 2.6;
    g.lineCap = 'round';
    g.beginPath();
    for (let i = 0; i <= N; i++) {
      const bulge = Math.sin(samples[i].t * Math.PI) * (5 + p * 4);
      if (i === 0) g.moveTo(samples[i].mx, samples[i].my + bulge);
      else g.lineTo(samples[i].mx, samples[i].my + bulge);
    }
    g.stroke();

    // 8. LOWER LOBE MARGINAL SPINES (attached directly to lower rim L(t))
    // Staggered at u = (i + 1) / spineCount so they interlace alternately with the upper spines when closed!
    for (let i = 0; i < spineCount - 1; i++) {
      const u = (i + 1) / spineCount;
      const idx = Math.min(N - 1, Math.max(1, Math.round(u * N)));
      const s = samples[idx];
      const prev = samples[Math.max(0, idx - 1)];
      const next = samples[Math.min(N, idx + 1)];

      const tx = next.lx - prev.lx;
      const ty = next.ly - prev.ly;
      const tLen = Math.hypot(tx, ty) || 1;
      const outX = ty / tLen;
      const outY = -tx / tLen;

      // When open (p=0), lower spines flare outward/forward (+0.95 rad from upward normal);
      // When closed (p=1), they swing upward (-0.12 rad) to interlace with the downward-pointing upper spines!
      const rot = (1 - p) * 0.95 - p * 0.12;
      const dirX = outX * Math.cos(rot) - outY * Math.sin(rot);
      const dirY = outX * Math.sin(rot) + outY * Math.cos(rot);

      const bx = s.lx - outX * 2;
      const by = s.ly - outY * 2;
      drawSpine(bx, by, bx + dirX * spineLen, by + dirY * spineLen, '#7ed169', '#3b782f');
    }

    // 9. Caught fly silhouette visible inside the closed clamshell leaves in Step 3
    if (st.flyCaught && p > 0.55) {
      g.save();
      g.globalAlpha = Math.min(0.62, (p - 0.55) * 1.4);
      g.fillStyle = '#18291b';
      const silY = trapCy - trapRy * 0.12;
      g.beginPath();
      g.ellipse(trapCx, silY, 15, 10, 0, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.ellipse(trapCx - 4, silY - 9, 11, 5, -0.35, 0, Math.PI * 2);
      g.ellipse(trapCx + 6, silY - 9, 11, 5, 0.35, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    g.restore();
  }

  function drawFly(closeP) {
    if (st.flyCaught && closeP > 0.6) return;
    const fx = st.fly.x;
    const fy = st.fly.y + (reducedMotion ? 0 : Math.sin(timeMs * 0.012) * 1.5);
    const wingFlutter = reducedMotion ? 0.2 : Math.sin(st.fly.wingPhase) * 0.35;

    g.save();
    g.translate(fx, fy);

    g.strokeStyle = '#263238';
    g.lineWidth = 1.6;
    for (let l = -1; l <= 1; l++) {
      g.beginPath();
      g.moveTo(l * 5, 5);
      g.lineTo(l * 7 - 2, 12);
      g.moveTo(l * 5, 5);
      g.lineTo(l * 7 + 3, 12);
      g.stroke();
    }

    g.fillStyle = 'rgba(240, 250, 255, 0.82)';
    g.strokeStyle = '#90a4ae';
    g.lineWidth = 1;
    g.save();
    g.rotate(-0.35 + wingFlutter);
    g.beginPath();
    g.ellipse(-6, -8, 11, 5.5, -0.2, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.restore();

    g.save();
    g.rotate(0.25 - wingFlutter);
    g.beginPath();
    g.ellipse(2, -9, 10, 5, 0.2, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.restore();

    const bodyGrad = g.createRadialGradient(-2, -2, 2, 0, 0, 13);
    bodyGrad.addColorStop(0, '#546e7a');
    bodyGrad.addColorStop(1, '#263238');
    g.fillStyle = bodyGrad;
    g.beginPath();
    g.ellipse(0, 0, 12, 8.5, 0, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(9, -2, 4.2, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#1f3436';
    g.beginPath();
    g.arc(10.2, -2, 2, 0, Math.PI * 2);
    g.fill();

    g.restore();
  }

  function drawHUD() {
    const pad = 10;

    const badgeW = 128;
    const badgeH = 38;
    g.fillStyle = 'rgba(255, 255, 255, 0.92)';
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    roundRect(pad, pad, badgeW, badgeH, 12);
    g.fill();
    g.stroke();

    g.fillStyle = st.touches >= 2 ? '#c93b4b' : '#1f3436';
    g.font = '700 15px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(`被碰了 ${st.touches} 次`, pad + badgeW * 0.5, pad + badgeH * 0.5);

    const dialBoxW = 136;
    const dialBoxH = 54;
    const dialBoxX = cssW - pad - dialBoxW;
    const dialBoxY = pad;
    g.fillStyle = 'rgba(255, 255, 255, 0.92)';
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    roundRect(dialBoxX, dialBoxY, dialBoxW, dialBoxH, 12);
    g.fill();
    g.stroke();

    const cx = dialBoxX + 28;
    const cy = dialBoxY + dialBoxH * 0.5;
    const r = 19;
    const progress = Math.min(1, st.sinceFirstMs / TIMER_DURATION_MS);

    g.fillStyle = '#f4f8f8';
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();

    if (progress > 0) {
      g.fillStyle = st.timerExpired ? 'rgba(150, 165, 168, 0.45)' : 'rgba(242, 162, 138, 0.72)';
      g.beginPath();
      g.moveTo(cx, cy);
      g.arc(cx, cy, r - 1, -Math.PI * 0.5, -Math.PI * 0.5 + progress * Math.PI * 2);
      g.closePath();
      g.fill();
    }

    g.strokeStyle = '#1f555c';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.stroke();

    const handAngle = -Math.PI * 0.5 + progress * Math.PI * 2;
    g.strokeStyle = '#c93b4b';
    g.lineWidth = 2.2;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(handAngle) * (r - 4), cy + Math.sin(handAngle) * (r - 4));
    g.stroke();

    g.fillStyle = '#1f3436';
    g.font = '700 14px system-ui, sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText('20 秒內', dialBoxX + 54, cy - 8);

    g.fillStyle = '#5e7376';
    g.font = '600 13px system-ui, sans-serif';
    const subStatus = st.closed ? '已閉合' : (st.timerRunning ? '計時中' : (st.timerExpired ? '時間到' : '準備中'));
    g.fillText(subStatus, dialBoxX + 54, cy + 11);

    if (st.records.length > 0) {
      const chipW = 78;
      const chipH = 30;
      const gap = 6;
      const maxPerRow = Math.max(2, Math.floor((cssW - pad * 2) / (chipW + gap)));
      const visible = st.records.slice(-8);

      visible.forEach((rec, idx) => {
        const col = idx % maxPerRow;
        const row = Math.floor(idx / maxPerRow);
        const totalRows = Math.ceil(visible.length / maxPerRow);
        const x = pad + col * (chipW + gap);
        const y = cssH - pad - (totalRows - row) * (chipH + 4) + 4;

        g.fillStyle = 'rgba(255, 255, 255, 0.92)';
        g.strokeStyle = rec.closed ? '#4c9a42' : '#d7e6e8';
        g.lineWidth = 1.5;
        roundRect(x, y, chipW, chipH, 9);
        g.fill();
        g.stroke();

        g.strokeStyle = '#1f555c';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(x + 12, y + 22);
        g.quadraticCurveTo(x + 15, y + 14, x + 13, y + 8);
        g.stroke();

        g.fillStyle = rec.closed ? '#2e7d32' : '#5e7376';
        g.font = '700 13px system-ui, sans-serif';
        g.textAlign = 'left';
        g.textBaseline = 'middle';
        g.fillText(`${rec.touches}次 ${rec.closed ? '關' : '沒關'}`, x + 21, y + chipH * 0.5);
      });
    }
  }

  function drawEffects() {
    for (const p of st.particles) {
      const alpha = Math.max(0, 1 - p.age / p.dur);
      g.fillStyle = `rgba(255, 244, 140, ${alpha})`;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
    }

    for (const pop of st.popups) {
      const t = pop.age / pop.dur;
      const alpha = t < 0.7 ? 1 : Math.max(0, (1 - t) / 0.3);
      const scale = t < 0.2 ? 0.75 + (t / 0.2) * 0.35 : 1.05;
      g.save();
      g.translate(pop.x, pop.y);
      g.scale(scale, scale);
      g.globalAlpha = alpha;
      g.font = '800 20px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 4;
      g.strokeStyle = '#ffffff';
      g.strokeText(pop.text, 0, 0);
      g.fillStyle = pop.color;
      g.fillText(pop.text, 0, 0);
      g.restore();
    }
  }

  function draw() {
    g.clearRect(0, 0, cssW, cssH);
    drawBackground();
    drawFlytrap();
    drawHUD();
    drawEffects();
  }

  if (ctx.shot === 'poster') {
    st.step = 2;
    st.phase = 'play';
    st.guess = 'close';
    st.touches = 1;
    st.sinceFirstMs = 1600;
    st.timerRunning = true;
    st.hairs[1].bend = 8;
    st.hairs[1].glow = 0.85;
    st.records = [{ touches: 1, closed: false }];
  }

  updateMuteIcon();
  updateCanvasSize();
  syncUI();
  if (ctx.shot === 'poster') {
    computeLayout();
    addPopup('碰！', st.hairs[1].tipX + 6, st.hairs[1].tipY - 12, '#1f555c');
    draw();
  }

  ctx.onTick(tick);

  function reset() {
    st.records = [];
    setStep(1);
    draw();
  }

  function destroy() {
    st.demoQueue = [];
    st.timerRunning = false;
  }

  (window.__labs ||= {})['L3_flytrap'] = {
    setStep(n) {
      setStep(n);
    },
    setParam(key, value) {
      if (key === 'guess') selectGuess(value);
      else if (key === 'touch' && typeof value === 'number') touchHair(value);
      else if (key === 'retry') retryStep();
    },
    run() {
      runDemo();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        touches: st.touches,
        sinceFirstMs: Math.round(st.sinceFirstMs),
        closed: st.closed,
        flyCaught: st.flyCaught
      };
    }
  };

  return { reset, destroy };
}
