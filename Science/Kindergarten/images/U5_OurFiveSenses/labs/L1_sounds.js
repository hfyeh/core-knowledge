export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--wave:#8a5cc2;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab-top .ck-ui-tabs{display:flex;flex:1;min-width:0;gap:6px}.lab-top .ck-ui-tab{flex:1;min-width:0;min-height:44px;white-space:nowrap;padding:4px 6px}.lab-top .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;background:#fff9f0;margin-bottom:10px}.lab-canvas{display:block;width:100%;height:auto;touch-action:none;outline:none;cursor:pointer}.lab-bottom{display:flex;align-items:stretch;gap:10px}.lab-msg-card,.lab-ctrl-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:14px;display:flex;flex-direction:column;gap:10px}.lab-msg-card{flex:1.35;min-width:0}.lab-ctrl-card{flex:1;min-width:0}.lab-q{margin:0;font-size:24px;line-height:1.35;font-weight:700;color:var(--text)}.lab-sub{margin:0;font-size:20px;line-height:1.4;color:var(--muted)}.lab-quote{margin:0;padding:8px 12px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;font-size:18px;line-height:1.4;color:var(--primary);font-weight:600}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.lab-choices .ck-ui-choice{flex:1 1 120px;min-height:54px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;padding:6px 10px}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-ops .ck-ui-op{width:100%;min-height:54px;white-space:nowrap;padding:6px 10px}.lab-sec-wrap{display:flex;flex-direction:column;gap:8px}.lab-sec-wrap .ck-ui-sec{width:100%;min-height:48px;white-space:nowrap}.lab-ctrl-card .ck-ui-nav{margin-top:auto;display:flex;gap:8px;padding-top:6px}.lab-ctrl-card .ck-ui-prev,.lab-ctrl-card .ck-ui-next{flex:1;min-height:52px;white-space:nowrap}.lab-marks{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}.lab-badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;background:var(--primary-soft);color:var(--primary);font-size:16px;font-weight:600}.lab-badge.is-done{background:#fde9e2;color:#8c3f28}.lab-hidden{display:none !important}@media (max-width:559px){.lab{padding:8px}.lab-bottom{flex-direction:column}.lab-q{font-size:20px}.lab-sub{font-size:18px}.lab-quote{font-size:16px}.lab-ops{flex-direction:row;flex-wrap:wrap}.lab-ops .ck-ui-op{flex:1 1 120px}}@media (max-width:520px){.lab-top .ck-ui-tab{font-size:12px !important;min-height:40px;padding:4px 2px}.lab-top .ck-ui-icon{min-width:40px;min-height:40px}}";
export const html = "<div class=\"lab\" data-lab=\"L1_sounds\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 大聲小聲</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 高音低音</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 保護耳朵</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\" data-stage><canvas class=\"lab-canvas\" data-canvas tabindex=\"0\" aria-label=\"聽覺實驗舞台：大鼓、小鈴鐺與艾莉莎\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg-card\"><p class=\"lab-q\" data-q></p><p class=\"lab-sub\" data-sub></p><div class=\"lab-choices\" data-choices></div><div class=\"lab-marks\" data-marks></div><p class=\"lab-quote lab-hidden\" data-quote></p></div><div class=\"lab-ctrl-card\"><div class=\"lab-ops lab-hidden\" data-ops></div><div class=\"lab-sec-wrap lab-hidden\" data-sec-wrap><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const signal = ctx.signal;
  const stageEl = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const g = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const qEl = root.querySelector('[data-q]');
  const subEl = root.querySelector('[data-sub]');
  const choicesEl = root.querySelector('[data-choices]');
  const marksEl = root.querySelector('[data-marks]');
  const quoteEl = root.querySelector('[data-quote]');
  const opsEl = root.querySelector('[data-ops]');
  const secWrapEl = root.querySelector('[data-sec-wrap]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEPS = {
    1: {
      title: '① 大聲小聲',
      q: '用力敲大鼓，聲音會怎樣？',
      choices: [
        { id: 'loud', label: '🔊 比較大聲' },
        { id: 'soft', label: '🔈 比較小聲' }
      ],
      answer: 'loud',
      ops: [
        { id: 'soft', label: '輕輕敲' },
        { id: 'loud', label: '用力敲' }
      ],
      actionHint: '點大鼓，或按右邊按鈕。',
      resultMsg: '用力敲，聲音比較大！',
      quote: '課本說：「你可以聽出大聲和小聲的不同。」'
    },
    2: {
      title: '② 高音低音',
      q: '大鼓和小鈴鐺，哪個比較高？',
      choices: [
        { id: 'bell', label: '🔔 小鈴鐺' },
        { id: 'drum', label: '🥁 大鼓' }
      ],
      answer: 'bell',
      ops: [
        { id: 'drum', label: '敲大鼓' },
        { id: 'bell', label: '搖鈴鐺' }
      ],
      actionHint: '點大鼓和小鈴鐺聽聽看。',
      resultMsg: '小鈴鐺是高音，大鼓是低音！',
      quote: '課本說：「你可以聽出高音和低音的不同。」'
    },
    3: {
      title: '③ 保護耳朵',
      q: '聲音太大時，怎麼保護耳朵？',
      choices: [
        { id: 'earmuffs', label: '🎧 戴上耳罩' },
        { id: 'closer', label: '➡️ 靠更近一點' }
      ],
      answer: 'earmuffs',
      ops: [
        { id: 'demo', label: '示範' }
      ],
      actionHint: '把耳罩拖到艾莉莎頭上。',
      resultMsg: '太大聲，要保護耳朵！',
      quote: '課本說：「戴上耳塞或用耳罩蓋住耳朵，可以保護耳朵免受巨大噪音的傷害。」'
    }
  };

  let state = {
    step: 1,
    phase: 'guess', // 'guess' | 'act' | 'result'
    guess: null,
    lastHit: null,
    heard: [],
    level: 0,
    earmuffs: false
  };

  let cssW = 700, cssH = 380, dpr = 1;
  let t = 0;
  let blinkTimer = 2.4;
  let isBlinking = false;
  let drumHitAnim = 0;
  let bellHitAnim = 0;
  let drillPhase = 0;
  let waveEmitTimer = 0;
  let soundLevelHold = 0;
  let lastClickDrumTime = 0;
  let pressTimer = null;
  let pointerDownOnDrum = false;
  let draggingMuff = false;
  let dragX = 0, dragY = 0;
  let muffPos = { x: 0, y: 0 };
  let muffShake = 0;
  let activeDrillNodes = null;
  let audioDestroyed = false;

  const waves = [];
  const pops = [];
  const particles = [];

  function syncMuteIcon() {
    const on = !!(ctx.audio && ctx.audio.enabled);
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', on ? '關閉聲音' : '開啟聲音');
    muteBtn.title = on ? '關閉聲音' : '開啟聲音';
  }

  function ensureAudioCtx() {
    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled || audioDestroyed) return null;
    if (ac.state === 'suspended' && ac.resume) ac.resume().catch(() => {});
    return ac;
  }

  function playDrum(loud) {
    const ac = ensureAudioCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    const baseFreq = loud ? 105 : 95;
    osc.frequency.setValueAtTime(baseFreq * 1.35, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.65, now + 0.22);
    const peak = loud ? 0.42 : 0.12;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (loud ? 0.42 : 0.26));
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.45);
  }

  function playBell() {
    const ac = ensureAudioCtx();
    if (!ac) return;
    const now = ac.currentTime;
    [1500, 3000].forEach((freq, i) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      const peak = i === 0 ? 0.16 : 0.05;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (i === 0 ? 0.55 : 0.28));
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.6);
    });
  }

  function playSparkle() {
    const ac = ensureAudioCtx();
    if (!ac) return;
    const now = ac.currentTime;
    [660, 880, 1100].forEach((f, idx) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      const st = now + idx * 0.05;
      osc.frequency.setValueAtTime(f, st);
      gain.gain.setValueAtTime(0.001, st);
      gain.gain.linearRampToValueAtTime(0.07, st + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, st + 0.18);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(st);
      osc.stop(st + 0.2);
    });
  }

  function updateDrillAudio() {
    const shouldPlay = state.step === 3 && ctx.audio && ctx.audio.enabled && ctx.audio.context && !audioDestroyed;
    if (!shouldPlay) {
      stopDrillAudio();
      return;
    }
    const ac = ensureAudioCtx();
    if (!ac) return;
    if (!activeDrillNodes) {
      const osc = ac.createOscillator();
      const lfo = ac.createOscillator();
      const lfoGain = ac.createGain();
      const filter = ac.createBiquadFilter();
      const gain = ac.createGain();
      osc.type = 'sawtooth';
      osc.frequency.value = 110;
      lfo.frequency.value = 18;
      lfoGain.gain.value = 28;
      filter.type = 'lowpass';
      filter.frequency.value = 520;
      gain.gain.value = state.earmuffs ? 0.025 : 0.095;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      lfo.start();
      activeDrillNodes = { osc, lfo, gain, filter };
    } else {
      const now = ac.currentTime;
      activeDrillNodes.gain.gain.setTargetAtTime(state.earmuffs ? 0.025 : 0.095, now, 0.08);
      activeDrillNodes.filter.frequency.setTargetAtTime(state.earmuffs ? 240 : 520, now, 0.08);
    }
  }

  function stopDrillAudio() {
    if (!activeDrillNodes) return;
    try {
      activeDrillNodes.osc.stop();
      activeDrillNodes.lfo.stop();
      activeDrillNodes.osc.disconnect();
      activeDrillNodes.lfo.disconnect();
    } catch (_) {}
    activeDrillNodes = null;
  }

  function getLayout() {
    const narrow = cssW < 520;
    const floorY = narrow ? cssH * 0.80 : cssH * 0.78;
    const alyssaX = narrow ? cssW * 0.68 : cssW * 0.70;
    const alyssaY = floorY;
    const alyssaScale = narrow ? 0.72 : Math.min(1.05, cssW / 680);
    const drumX = narrow ? cssW * 0.20 : cssW * 0.19;
    const drumY = floorY;
    const drumR = narrow ? 38 : Math.min(58, cssW * 0.082);
    const bellX = narrow ? cssW * 0.43 : cssW * 0.43;
    const bellY = floorY - (narrow ? 68 : 88);
    const bellR = narrow ? 28 : 34;
    const drillX = narrow ? cssW * 0.89 : cssW * 0.88;
    const drillY = floorY;
    const muffHome = narrow
      ? { x: cssW * 0.24, y: cssH * 0.34 }
      : { x: cssW * 0.22, y: cssH * 0.36 };
    const earHead = {
      x: alyssaX,
      y: alyssaY - 122 * alyssaScale
    };
    const meterX = cssW - (narrow ? 122 : 158);
    const meterY = 14;
    const rulerX = narrow ? 16 : 22;
    const rulerY = narrow ? 56 : 64;
    const rulerH = narrow ? 140 : 185;
    return {
      narrow, floorY, alyssaX, alyssaY, alyssaScale,
      drumX, drumY, drumR, bellX, bellY, bellR,
      drillX, drillY, muffHome, earHead,
      meterX, meterY, rulerX, rulerY, rulerH
    };
  }

  function resize() {
    const w = Math.max(280, Math.round(stageEl.clientWidth || 700));
    const ratio = w < 520 ? 0.76 : 0.52;
    const h = Math.max(240, Math.min(520, Math.round(w * ratio)));
    cssW = w;
    cssH = h;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.height = h + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const lay = getLayout();
    if (!draggingMuff) {
      muffPos = state.earmuffs ? { x: lay.earHead.x, y: lay.earHead.y } : { x: lay.muffHome.x, y: lay.muffHome.y };
    }
  }

  function spawnPop(text, x, y, color, big) {
    pops.push({ text, x, y, color, life: 0, max: 1.0, big: !!big });
  }

  function spawnParticles(x, y, color, count) {
    if (reducedMotion) return;
    const n = count || 12;
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 * i) / n + Math.random() * 0.3;
      const spd = 60 + Math.random() * 90;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        life: 0, max: 0.75 + Math.random() * 0.3,
        r: 4 + Math.random() * 4,
        color: i % 2 === 0 ? color : '#f6c85f'
      });
    }
  }

  function emitWave(kind, fromX, fromY, targetX, targetY) {
    const isLoud = kind === 'loud' || kind === 'drill';
    const isHigh = kind === 'bell';
    const count = kind === 'soft' ? 2 : (isHigh ? 5 : 4);
    const spacing = isHigh ? 0.10 : (kind === 'drum' ? 0.24 : 0.15);
    const baseThick = kind === 'soft' ? 2.5 : (isLoud ? 7 : 4.5);
    for (let i = 0; i < count; i++) {
      waves.push({
        kind,
        x: fromX, y: fromY,
        tx: targetX, ty: targetY,
        r: 14,
        delay: i * spacing,
        age: 0,
        maxDist: Math.hypot(targetX - fromX, targetY - fromY) * (kind === 'soft' ? 0.65 : 1.02),
        speed: isHigh ? 240 : (kind === 'drum' ? 165 : (isLoud ? 210 : 140)),
        thick: baseThick,
        arcHalf: isHigh ? 0.42 : (kind === 'drum' ? 0.72 : 0.56),
        color: kind === 'drill' ? '#c94a58' : '#8a5cc2'
      });
    }
  }

  function markHeard(id) {
    if (!state.heard.includes(id)) state.heard.push(id);
  }

  function triggerSound(kind) {
    const lay = getLayout();
    const earX = lay.alyssaX - 18 * lay.alyssaScale;
    const earY = lay.alyssaY - 122 * lay.alyssaScale;
    state.lastHit = kind;
    if (kind === 'soft') {
      playDrum(false);
      drumHitAnim = 0.6;
      state.level = 2;
      soundLevelHold = 1.6;
      emitWave('soft', lay.drumX + lay.drumR * 0.7, lay.drumY - lay.drumR * 0.9, earX, earY);
      spawnPop('咚', lay.drumX, lay.drumY - lay.drumR * 2.0, '#6d4fa1', false);
      markHeard('soft');
    } else if (kind === 'loud') {
      playDrum(true);
      drumHitAnim = 1.0;
      state.level = 5;
      soundLevelHold = 1.8;
      isBlinking = true;
      blinkTimer = 0.25;
      emitWave('loud', lay.drumX + lay.drumR * 0.7, lay.drumY - lay.drumR * 0.9, earX, earY);
      spawnPop('咚！', lay.drumX, lay.drumY - lay.drumR * 2.1, '#8a5cc2', true);
      spawnParticles(lay.drumX, lay.drumY - lay.drumR * 1.1, '#8a5cc2', 10);
      markHeard('loud');
    } else if (kind === 'drum') {
      playDrum(true);
      drumHitAnim = 0.95;
      state.level = 4;
      soundLevelHold = 1.7;
      emitWave('drum', lay.drumX + lay.drumR * 0.7, lay.drumY - lay.drumR * 0.9, earX, earY);
      spawnPop('咚～', lay.drumX, lay.drumY - lay.drumR * 2.1, '#8a5cc2', true);
      markHeard('drum');
    } else if (kind === 'bell') {
      playBell();
      bellHitAnim = 1.0;
      state.level = 3;
      soundLevelHold = 1.7;
      emitWave('bell', lay.bellX + lay.bellR * 0.7, lay.bellY, earX, earY);
      spawnPop('叮！', lay.bellX, lay.bellY - lay.bellR * 1.5, '#d98a1c', true);
      spawnParticles(lay.bellX, lay.bellY - 6, '#f2c14e', 9);
      markHeard('bell');
    }

    if (state.step === 1 && state.heard.includes('soft') && state.heard.includes('loud')) {
      state.phase = 'result';
    } else if (state.step === 2 && state.heard.includes('drum') && state.heard.includes('bell')) {
      state.phase = 'result';
    }
    renderUI();
  }

  function setEarmuffs(on) {
    const lay = getLayout();
    state.earmuffs = !!on;
    muffPos = on ? { x: lay.earHead.x, y: lay.earHead.y } : { x: lay.muffHome.x, y: lay.muffHome.y };
    if (on) {
      state.level = 2;
      state.phase = 'result';
      playSparkle();
      spawnParticles(lay.earHead.x, lay.earHead.y, '#4ecdc4', 14);
      spawnPop('舒服多了！', lay.earHead.x, lay.earHead.y - 68 * lay.alyssaScale, '#1f555c', true);
    } else {
      state.level = 5;
      if (state.step === 3 && state.phase === 'result') state.phase = 'act';
    }
    updateDrillAudio();
    renderUI();
  }

  function renderUI() {
    const spec = STEPS[state.step];
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === state.step);
      btn.setAttribute('aria-selected', s === state.step ? 'true' : 'false');
    });
    prevBtn.disabled = state.step <= 1;
    nextBtn.disabled = state.step >= 3;

    if (state.phase === 'guess') {
      qEl.textContent = spec.q;
      subEl.textContent = '先猜猜看，再動手試！';
      quoteEl.classList.add('lab-hidden');
      opsEl.classList.add('lab-hidden');
      secWrapEl.classList.add('lab-hidden');
    } else if (state.phase === 'act') {
      qEl.textContent = spec.q;
      subEl.textContent = spec.actionHint;
      quoteEl.classList.add('lab-hidden');
      opsEl.classList.remove('lab-hidden');
      secWrapEl.classList.remove('lab-hidden');
    } else {
      const correct = state.guess === spec.answer;
      qEl.textContent = correct ? '答對了！' + spec.resultMsg : spec.resultMsg;
      subEl.textContent = correct ? '你聽得很仔細！' : '看看耳朵和聲波的變化。';
      quoteEl.textContent = spec.quote;
      quoteEl.classList.remove('lab-hidden');
      opsEl.classList.remove('lab-hidden');
      secWrapEl.classList.remove('lab-hidden');
    }

    // Choices
    choicesEl.innerHTML = '';
    spec.choices.forEach(ch => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (state.guess === ch.id ? ' is-selected' : '');
      b.textContent = ch.label;
      b.addEventListener('click', () => {
        state.guess = ch.id;
        if (state.phase === 'guess') state.phase = 'act';
        renderUI();
      }, { signal });
      choicesEl.appendChild(b);
    });

    // Ops
    opsEl.innerHTML = '';
    if (state.phase !== 'guess') {
      spec.ops.forEach(op => {
        const b = document.createElement('button');
        b.type = 'button';
        const isOn = (state.step === 3 && state.earmuffs) || state.lastHit === op.id;
        b.className = 'ck-ui-op' + (isOn ? ' is-on' : '');
        b.textContent = op.label;
        b.addEventListener('click', () => {
          if (state.step === 3 && op.id === 'demo') {
            setEarmuffs(!state.earmuffs);
          } else {
            triggerSound(op.id);
          }
        }, { signal });
        opsEl.appendChild(b);
      });
    }

    // Marks
    marksEl.innerHTML = '';
    if (state.phase !== 'guess') {
      if (state.step === 1) {
        const m1 = document.createElement('span');
        m1.className = 'lab-badge' + (state.heard.includes('soft') ? ' is-done' : '');
        m1.textContent = state.heard.includes('soft') ? '✓ 輕輕敲' : '○ 輕輕敲';
        const m2 = document.createElement('span');
        m2.className = 'lab-badge' + (state.heard.includes('loud') ? ' is-done' : '');
        m2.textContent = state.heard.includes('loud') ? '✓ 用力敲' : '○ 用力敲';
        marksEl.append(m1, m2);
      } else if (state.step === 2) {
        const m1 = document.createElement('span');
        m1.className = 'lab-badge' + (state.heard.includes('drum') ? ' is-done' : '');
        m1.textContent = state.heard.includes('drum') ? '✓ 大鼓（低）' : '○ 大鼓';
        const m2 = document.createElement('span');
        m2.className = 'lab-badge' + (state.heard.includes('bell') ? ' is-done' : '');
        m2.textContent = state.heard.includes('bell') ? '✓ 小鈴鐺（高）' : '○ 小鈴鐺';
        marksEl.append(m1, m2);
      } else if (state.step === 3) {
        const m1 = document.createElement('span');
        m1.className = 'lab-badge' + (state.earmuffs ? ' is-done' : '');
        m1.textContent = state.earmuffs ? '✓ 已戴耳罩' : '○ 拖耳罩到頭上';
        marksEl.append(m1);
      }
    }
    syncMuteIcon();
  }

  function goToStep(n) {
    const step = Math.max(1, Math.min(3, n));
    state.step = step;
    state.phase = 'guess';
    state.guess = null;
    state.lastHit = null;
    state.heard = [];
    state.earmuffs = false;
    state.level = step === 3 ? 5 : 0;
    waves.length = 0;
    pops.length = 0;
    const lay = getLayout();
    muffPos = { x: lay.muffHome.x, y: lay.muffHome.y };
    updateDrillAudio();
    renderUI();
  }

  function resetCurrentStep() {
    goToStep(state.step);
  }

  function runDemo() {
    if (state.phase === 'guess') {
      state.guess = STEPS[state.step].answer;
      state.phase = 'act';
    }
    if (state.step === 1) {
      triggerSound('soft');
      setTimeout(() => { if (!audioDestroyed && state.step === 1) triggerSound('loud'); }, 650);
    } else if (state.step === 2) {
      triggerSound('drum');
      setTimeout(() => { if (!audioDestroyed && state.step === 2) triggerSound('bell'); }, 700);
    } else if (state.step === 3) {
      setEarmuffs(true);
    }
    renderUI();
  }

  // Drawing helpers
  function roundRect(x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.lineTo(x + w - r, y);
    g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r);
    g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    g.lineTo(x + r, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - r);
    g.lineTo(x, y + r);
    g.quadraticCurveTo(x, y, x + r, y);
    g.closePath();
  }

  function drawBackground(lay) {
    // Warm storybook sky gradient
    const sky = g.createLinearGradient(0, 0, 0, lay.floorY);
    sky.addColorStop(0, '#fff2df');
    sky.addColorStop(1, '#ffe4c7');
    g.fillStyle = sky;
    g.fillRect(0, 0, cssW, lay.floorY);

    // Soft distant carnival stripes
    g.save();
    g.globalAlpha = 0.08;
    const stripeW = 48;
    for (let x = 0; x < cssW; x += stripeW * 2) {
      g.fillStyle = '#e07a5f';
      g.fillRect(x, 0, stripeW, lay.floorY);
    }
    g.restore();

    // Hanging bunting flags
    const sway = reducedMotion ? 0 : Math.sin(t * 1.4) * 3;
    g.strokeStyle = '#9b7b61';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0, 12);
    g.quadraticCurveTo(cssW * 0.5, 42 + sway, cssW, 12);
    g.stroke();
    const flagColors = ['#e07a5f', '#f2cc8f', '#81b29a', '#8a5cc2', '#f2a28a'];
    const numFlags = lay.narrow ? 7 : 12;
    for (let i = 1; i < numFlags; i++) {
      const u = i / numFlags;
      const fx = u * cssW;
      const fy = (1 - u) * (1 - u) * 12 + 2 * (1 - u) * u * (42 + sway) + u * u * 12;
      g.fillStyle = flagColors[i % flagColors.length];
      g.beginPath();
      g.moveTo(fx - 12, fy);
      g.lineTo(fx + 12, fy);
      g.lineTo(fx, fy + 20);
      g.closePath();
      g.fill();
    }

    // Wooden stage floor
    const fl = g.createLinearGradient(0, lay.floorY, 0, cssH);
    fl.addColorStop(0, '#d8a46c');
    fl.addColorStop(1, '#b97e46');
    g.fillStyle = fl;
    g.fillRect(0, lay.floorY, cssW, cssH - lay.floorY);
    g.fillStyle = '#9c6634';
    g.fillRect(0, lay.floorY, cssW, 5);
    g.strokeStyle = 'rgba(110,65,25,0.25)';
    g.lineWidth = 1.5;
    for (let i = 1; i <= 3; i++) {
      const py = lay.floorY + (cssH - lay.floorY) * (i / 3.5);
      g.beginPath();
      g.moveTo(0, py);
      g.lineTo(cssW, py);
      g.stroke();
    }
  }

  function drawDrum(lay) {
    const x = lay.drumX;
    const y = lay.drumY;
    const r = lay.drumR;
    const bounce = drumHitAnim > 0 ? Math.sin(drumHitAnim * Math.PI * 5) * 4 * drumHitAnim : 0;
    const sy = 1 - drumHitAnim * 0.08;
    const sx = 1 + drumHitAnim * 0.08;

    // Shadow
    g.fillStyle = 'rgba(60,35,15,0.22)';
    g.beginPath();
    g.ellipse(x, y + 6, r * 1.08, 10, 0, 0, Math.PI * 2);
    g.fill();

    g.save();
    g.translate(x, y + bounce);
    g.scale(sx, sy);

    // Body
    const bodyH = r * 1.25;
    const bodyGrad = g.createLinearGradient(-r, -bodyH, r, -bodyH);
    bodyGrad.addColorStop(0, '#b5383c');
    bodyGrad.addColorStop(0.45, '#e85d56');
    bodyGrad.addColorStop(1, '#9e2a2b');
    g.fillStyle = bodyGrad;
    g.beginPath();
    g.moveTo(-r, -bodyH);
    g.lineTo(-r, -r * 0.15);
    g.ellipse(0, -r * 0.15, r, r * 0.32, 0, Math.PI, 0, true);
    g.lineTo(r, -bodyH);
    g.closePath();
    g.fill();

    // Zigzag cords
    g.strokeStyle = '#f8e6b5';
    g.lineWidth = 3;
    g.beginPath();
    const steps = 6;
    for (let i = 0; i <= steps; i++) {
      const px = -r * 0.88 + (i / steps) * r * 1.76;
      const py = i % 2 === 0 ? -bodyH + 10 : -r * 0.06;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.stroke();

    // Top rim + skin
    g.fillStyle = '#c89b3c';
    g.beginPath();
    g.ellipse(0, -bodyH, r * 1.03, r * 0.35, 0, 0, Math.PI * 2);
    g.fill();
    const topGrad = g.createRadialGradient(-r * 0.25, -bodyH - 4, 4, 0, -bodyH, r);
    topGrad.addColorStop(0, '#fffdf5');
    topGrad.addColorStop(1, '#efe1be');
    g.fillStyle = topGrad;
    g.beginPath();
    g.ellipse(0, -bodyH, r * 0.92, r * 0.29, 0, 0, Math.PI * 2);
    g.fill();

    // Drumstick
    const stickAng = -0.35 + drumHitAnim * 0.45;
    g.save();
    g.translate(r * 0.45, -bodyH - 18);
    g.rotate(stickAng);
    g.strokeStyle = '#7a4f2b';
    g.lineWidth = 6;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(32, -32);
    g.lineTo(-26, 6);
    g.stroke();
    g.fillStyle = '#fff3d1';
    g.beginPath();
    g.arc(-28, 7, 7, 0, Math.PI * 2);
    g.fill();
    g.restore();

    g.restore();

    // Label
    g.fillStyle = '#1f3436';
    g.font = `700 ${lay.narrow ? 14 : 18}px system-ui, "Noto Sans TC", sans-serif`;
    g.textAlign = 'center';
    g.fillText('大鼓', x, y + 26);
  }

  function drawBell(lay) {
    const x = lay.bellX;
    const y = lay.bellY;
    const r = lay.bellR;
    const swing = bellHitAnim > 0 ? Math.sin(bellHitAnim * Math.PI * 8) * 0.28 * bellHitAnim : Math.sin(t * 1.6) * 0.03;

    // Stand
    g.strokeStyle = '#6c7d82';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(x, lay.floorY);
    g.lineTo(x, y - r * 1.35);
    g.stroke();
    g.fillStyle = '#536266';
    g.beginPath();
    g.ellipse(x, lay.floorY + 3, 22, 6, 0, 0, Math.PI * 2);
    g.fill();

    g.save();
    g.translate(x, y - r * 1.15);
    g.rotate(swing);

    // Handle ring
    g.strokeStyle = '#b78115';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(0, 0, 7, 0, Math.PI * 2);
    g.stroke();

    // Bell dome
    const bellGrad = g.createLinearGradient(-r, 0, r, 0);
    bellGrad.addColorStop(0, '#c78c18');
    bellGrad.addColorStop(0.35, '#ffe27a');
    bellGrad.addColorStop(0.7, '#f2b729');
    bellGrad.addColorStop(1, '#a8710c');
    g.fillStyle = bellGrad;
    g.beginPath();
    g.moveTo(0, 6);
    g.quadraticCurveTo(r * 0.85, 8, r * 0.95, r * 1.25);
    g.lineTo(r * 1.12, r * 1.48);
    g.lineTo(-r * 1.12, r * 1.48);
    g.lineTo(-r * 0.95, r * 1.25);
    g.quadraticCurveTo(-r * 0.85, 8, 0, 6);
    g.closePath();
    g.fill();

    // Highlight
    g.fillStyle = 'rgba(255,255,255,0.45)';
    g.beginPath();
    g.ellipse(-r * 0.3, r * 0.72, 4.5, r * 0.36, -0.25, 0, Math.PI * 2);
    g.fill();

    // Clapper
    g.fillStyle = '#8b5e08';
    g.beginPath();
    g.arc(0, r * 1.56, 7.5, 0, Math.PI * 2);
    g.fill();
    g.restore();

    g.fillStyle = '#1f3436';
    g.font = `700 ${lay.narrow ? 14 : 18}px system-ui, "Noto Sans TC", sans-serif`;
    g.textAlign = 'center';
    g.fillText('小鈴鐺', x, lay.floorY + 26);
  }

  function drawAlyssa(lay) {
    const x = lay.alyssaX;
    const y = lay.alyssaY;
    const s = lay.alyssaScale;
    const loudHurt = state.step === 3 && !state.earmuffs;
    const shakeX = loudHurt && !reducedMotion ? Math.sin(t * 36) * 2.2 : 0;

    g.save();
    g.translate(x + shakeX, y);
    g.scale(s, s);

    // Shadow
    g.fillStyle = 'rgba(60,35,15,0.20)';
    g.beginPath();
    g.ellipse(0, 6, 40, 10, 0, 0, Math.PI * 2);
    g.fill();

    // Legs & shoes
    g.strokeStyle = '#ffd5b5';
    g.lineWidth = 11;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-14, -40);
    g.lineTo(-14, -8);
    g.moveTo(14, -40);
    g.lineTo(14, -8);
    g.stroke();
    g.fillStyle = '#1f555c';
    g.beginPath();
    g.ellipse(-17, -4, 13, 7, 0, 0, Math.PI * 2);
    g.ellipse(17, -4, 13, 7, 0, 0, Math.PI * 2);
    g.fill();

    // Yellow shirt / dress
    const shirt = g.createLinearGradient(-34, -95, 34, -35);
    shirt.addColorStop(0, '#ffe066');
    shirt.addColorStop(1, '#f4b92a');
    g.fillStyle = shirt;
    g.beginPath();
    g.moveTo(-26, -96);
    g.lineTo(26, -96);
    g.lineTo(36, -34);
    g.lineTo(-36, -34);
    g.closePath();
    g.fill();

    // Hair buns (two fluffy curly buns)
    g.fillStyle = '#4a3022';
    [[-34, -148], [34, -148]].forEach(([bx, by]) => {
      g.beginPath();
      g.arc(bx, by, 18, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.arc(bx - 8, by - 7, 9, 0, Math.PI * 2);
      g.arc(bx + 7, by - 6, 9, 0, Math.PI * 2);
      g.fill();
    });

    // Big visible ears
    g.fillStyle = '#ffd0ad';
    g.strokeStyle = '#d99b72';
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(-38, -122, 11, 14, -0.15, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.beginPath();
    g.ellipse(38, -122, 11, 14, 0.15, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Head
    g.fillStyle = '#ffd9bd';
    g.beginPath();
    g.arc(0, -124, 36, 0, Math.PI * 2);
    g.fill();

    // Hair bangs
    g.fillStyle = '#4a3022';
    g.beginPath();
    g.arc(0, -134, 35, Math.PI * 0.98, Math.PI * 2.02);
    g.quadraticCurveTo(18, -126, 0, -132);
    g.quadraticCurveTo(-18, -126, -35, -132);
    g.fill();

    // Cheeks
    g.fillStyle = 'rgba(242,130,115,0.45)';
    g.beginPath();
    g.ellipse(-18, -116, 7, 4.5, 0, 0, Math.PI * 2);
    g.ellipse(18, -116, 7, 4.5, 0, 0, Math.PI * 2);
    g.fill();

    // Eyes
    if (isBlinking || loudHurt) {
      g.strokeStyle = '#2d1e17';
      g.lineWidth = 3;
      g.beginPath();
      if (loudHurt) {
        g.moveTo(-19, -128); g.lineTo(-10, -123); g.lineTo(-19, -118);
        g.moveTo(19, -128); g.lineTo(10, -123); g.lineTo(19, -118);
      } else {
        g.moveTo(-20, -123); g.lineTo(-8, -123);
        g.moveTo(8, -123); g.lineTo(20, -123);
      }
      g.stroke();
    } else {
      g.fillStyle = '#2d1e17';
      g.beginPath();
      g.arc(-13, -124, 4.8, 0, Math.PI * 2);
      g.arc(13, -124, 4.8, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#fff';
      g.beginPath();
      g.arc(-14.5, -125.5, 1.8, 0, Math.PI * 2);
      g.arc(11.5, -125.5, 1.8, 0, Math.PI * 2);
      g.fill();
    }

    // Mouth
    g.strokeStyle = '#8b3e32';
    g.lineWidth = 3;
    g.lineCap = 'round';
    g.beginPath();
    if (loudHurt) {
      g.arc(0, -104, 8, Math.PI * 1.15, Math.PI * 1.85);
    } else if (state.step === 3 && state.earmuffs) {
      g.arc(0, -114, 11, 0.15 * Math.PI, 0.85 * Math.PI);
    } else {
      g.arc(0, -112, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    }
    g.stroke();

    // Arms
    g.strokeStyle = '#ffd9bd';
    g.lineWidth = 10;
    g.lineCap = 'round';
    if (loudHurt) {
      // Hands covering ears
      g.beginPath();
      g.moveTo(-26, -88);
      g.quadraticCurveTo(-56, -102, -40, -122);
      g.moveTo(26, -88);
      g.quadraticCurveTo(56, -102, 40, -122);
      g.stroke();
    } else {
      g.beginPath();
      g.moveTo(-26, -88);
      g.lineTo(-42, -58);
      g.moveTo(26, -88);
      g.lineTo(42, -58);
      g.stroke();
    }

    // Earmuffs drawn ON head if worn
    if (state.step === 3 && state.earmuffs) {
      g.strokeStyle = '#1f555c';
      g.lineWidth = 8;
      g.beginPath();
      g.arc(0, -126, 43, Math.PI * 1.05, Math.PI * 1.95);
      g.stroke();
      g.fillStyle = '#4ecdc4';
      g.strokeStyle = '#1f555c';
      g.lineWidth = 3;
      g.beginPath();
      g.ellipse(-41, -122, 13, 19, 0, 0, Math.PI * 2);
      g.fill(); g.stroke();
      g.beginPath();
      g.ellipse(41, -122, 13, 19, 0, 0, Math.PI * 2);
      g.fill(); g.stroke();
    }

    g.restore();

    g.fillStyle = '#1f3436';
    g.font = `700 ${lay.narrow ? 14 : 18}px system-ui, "Noto Sans TC", sans-serif`;
    g.textAlign = 'center';
    g.fillText('艾莉莎', x, y + 26);
  }

  function drawDrill(lay) {
    const x = lay.drillX;
    const y = lay.drillY;
    const jit = reducedMotion ? 0 : Math.sin(drillPhase * 40) * 3;
    g.save();
    g.translate(x + jit, y - 58);

    // Shadow
    g.fillStyle = 'rgba(60,35,15,0.22)';
    g.beginPath();
    g.ellipse(0, 62, 26, 8, 0, 0, Math.PI * 2);
    g.fill();

    // Bit
    g.fillStyle = '#6d7a80';
    g.beginPath();
    g.moveTo(-6, 12);
    g.lineTo(6, 12);
    g.lineTo(0, 56);
    g.closePath();
    g.fill();

    // Body
    g.fillStyle = '#e07a24';
    g.strokeStyle = '#9c4e0e';
    g.lineWidth = 3;
    roundRect(-22, -48, 44, 62, 10);
    g.fill(); g.stroke();

    // Handles
    g.strokeStyle = '#2d373b';
    g.lineWidth = 8;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-36, -48);
    g.lineTo(36, -48);
    g.stroke();

    // Stripe
    g.fillStyle = '#ffe066';
    g.fillRect(-19, -22, 38, 12);

    g.restore();
    g.fillStyle = '#1f3436';
    g.font = `700 ${lay.narrow ? 14 : 18}px system-ui, "Noto Sans TC", sans-serif`;
    g.textAlign = 'center';
    g.fillText('電鑽', x, y + 26);
  }

  function drawDraggableEarmuffs(lay) {
    if (state.step !== 3 || state.earmuffs) return;
    const x = muffPos.x + (muffShake > 0 ? Math.sin(muffShake * 38) * 6 : 0);
    const y = muffPos.y;
    const s = lay.narrow ? 0.85 : 1.0;

    // Hint dashed ring on Alyssa's head during act phase
    if (state.phase === 'act') {
      g.save();
      g.strokeStyle = 'rgba(31,85,92,0.5)';
      g.setLineDash([6, 5]);
      g.lineWidth = 3;
      g.beginPath();
      g.arc(lay.earHead.x, lay.earHead.y, 44 * lay.alyssaScale, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    }

    g.save();
    g.translate(x, y);
    g.scale(s, s);
    // Glow card behind draggable earmuffs
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.strokeStyle = '#1f555c';
    g.lineWidth = 2.5;
    roundRect(-48, -42, 96, 82, 16);
    g.fill(); g.stroke();

    // Headband
    g.strokeStyle = '#1f555c';
    g.lineWidth = 8;
    g.beginPath();
    g.arc(0, 8, 28, Math.PI * 1.05, Math.PI * 1.95);
    g.stroke();

    // Pads
    g.fillStyle = '#4ecdc4';
    g.strokeStyle = '#1f555c';
    g.lineWidth = 3;
    g.beginPath();
    g.ellipse(-28, 12, 11, 17, 0, 0, Math.PI * 2);
    g.fill(); g.stroke();
    g.beginPath();
    g.ellipse(28, 12, 11, 17, 0, 0, Math.PI * 2);
    g.fill(); g.stroke();

    g.restore();
    g.fillStyle = '#1f555c';
    g.font = `700 ${lay.narrow ? 14 : 18}px system-ui, "Noto Sans TC", sans-serif`;
    g.textAlign = 'center';
    g.fillText('耳罩', x, y + 60 * s);
  }

  function drawWaves() {
    waves.forEach(w => {
      if (w.age < w.delay) return;
      const p = w.r / w.maxDist;
      const alpha = Math.max(0, 1 - p * 0.85);
      const ang = Math.atan2(w.ty - w.y, w.tx - w.x);
      let thick = w.thick;
      // In step 3 with earmuffs, waves thin out near Alyssa's ear
      if (state.step === 3 && state.earmuffs && p > 0.55) {
        thick = 2;
      }
      g.save();
      g.globalAlpha = alpha * (state.step === 3 && state.earmuffs && p > 0.55 ? 0.35 : 0.92);
      g.strokeStyle = w.color;
      g.lineWidth = thick;
      g.lineCap = 'round';
      g.beginPath();
      g.arc(w.x, w.y, w.r, ang - w.arcHalf, ang + w.arcHalf);
      g.stroke();
      g.restore();
    });
  }

  function drawVolumeMeter(lay) {
    const x = lay.meterX;
    const y = lay.meterY;
    const w = lay.narrow ? 110 : 142;
    const h = lay.narrow ? 42 : 50;
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 2;
    roundRect(x, y, w, h, 12);
    g.fill(); g.stroke();

    const barColors = ['#52b788', '#74c69d', '#f2cc8f', '#f4a261', '#e05a5a'];
    const gap = 5;
    const bw = (w - 20 - gap * 4) / 5;
    const shownLevel = state.step === 3 ? (state.earmuffs ? 2 : 5) : state.level;
    for (let i = 0; i < 5; i++) {
      const bh = 12 + i * (lay.narrow ? 3 : 4);
      const bx = x + 10 + i * (bw + gap);
      const by = y + h - 8 - bh;
      g.fillStyle = i < shownLevel ? barColors[i] : '#e4ecee';
      roundRect(bx, by, bw, bh, 3);
      g.fill();
    }
  }

  function drawPitchRuler(lay) {
    if (state.step !== 2) return;
    const x = lay.rulerX;
    const y = lay.rulerY;
    const h = lay.rulerH;
    const w = lay.narrow ? 46 : 56;
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 2;
    roundRect(x, y, w, h, 14);
    g.fill(); g.stroke();

    // Vertical rail
    g.strokeStyle = '#8a5cc2';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(x + w / 2, y + 34);
    g.lineTo(x + w / 2, y + h - 34);
    g.stroke();

    // Top bird (high pitch)
    g.font = `${lay.narrow ? 20 : 24}px system-ui, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('🐦', x + w / 2, y + 20);
    // Bottom bear (low pitch)
    g.fillText('🐻', x + w / 2, y + h - 20);

    // Marker dots for heard sounds
    if (state.heard.includes('bell')) {
      g.fillStyle = '#f2b729';
      g.beginPath();
      g.arc(x + w / 2, y + 48, 8, 0, Math.PI * 2);
      g.fill();
    }
    if (state.heard.includes('drum')) {
      g.fillStyle = '#8a5cc2';
      g.beginPath();
      g.arc(x + w / 2, y + h - 48, 8, 0, Math.PI * 2);
      g.fill();
    }
  }

  function drawPops() {
    pops.forEach(p => {
      const u = p.life / p.max;
      const scale = 0.8 + Math.sin(Math.min(1, u * 3) * Math.PI * 0.5) * 0.35;
      const alpha = 1 - Math.max(0, (u - 0.55) / 0.45);
      g.save();
      g.translate(p.x, p.y - u * 26);
      g.scale(scale, scale);
      g.globalAlpha = Math.max(0, alpha);
      g.font = `900 ${p.big ? 28 : 22}px system-ui, "Noto Sans TC", sans-serif`;
      g.textAlign = 'center';
      g.lineWidth = 5;
      g.strokeStyle = '#ffffff';
      g.strokeText(p.text, 0, 0);
      g.fillStyle = p.color;
      g.fillText(p.text, 0, 0);
      g.restore();
    });
  }

  function drawParticles() {
    particles.forEach(p => {
      const alpha = 1 - p.life / p.max;
      g.save();
      g.globalAlpha = Math.max(0, alpha);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });
  }

  function draw() {
    const lay = getLayout();
    g.clearRect(0, 0, cssW, cssH);
    drawBackground(lay);
    if (state.step === 1 || state.step === 2) drawDrum(lay);
    if (state.step === 2) drawBell(lay);
    drawWaves();
    drawAlyssa(lay);
    if (state.step === 3) {
      drawDrill(lay);
      drawDraggableEarmuffs(lay);
    }
    drawVolumeMeter(lay);
    drawPitchRuler(lay);
    drawParticles();
    drawPops();
  }

  function tick(dtMs) {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    t += dt;

    // Blink
    blinkTimer -= dt;
    if (blinkTimer <= 0) {
      isBlinking = !isBlinking;
      blinkTimer = isBlinking ? 0.14 : 2.2 + Math.random() * 1.8;
    }

    if (drumHitAnim > 0) drumHitAnim = Math.max(0, drumHitAnim - dt * 2.6);
    if (bellHitAnim > 0) bellHitAnim = Math.max(0, bellHitAnim - dt * 1.8);
    if (muffShake > 0) muffShake = Math.max(0, muffShake - dt * 2.4);

    if (state.step !== 3 && soundLevelHold > 0) {
      soundLevelHold -= dt;
      if (soundLevelHold <= 0) state.level = 0;
    }

    if (state.step === 3) {
      drillPhase += dt;
      waveEmitTimer -= dt;
      if (waveEmitTimer <= 0) {
        const lay = getLayout();
        emitWave('drill', lay.drillX - 24, lay.drillY - 76, lay.alyssaX + 20 * lay.alyssaScale, lay.alyssaY - 122 * lay.alyssaScale);
        waveEmitTimer = 0.72;
      }
    }

    for (let i = waves.length - 1; i >= 0; i--) {
      const w = waves[i];
      w.age += dt;
      if (w.age >= w.delay) w.r += w.speed * dt;
      if (w.r >= w.maxDist) waves.splice(i, 1);
    }
    for (let i = pops.length - 1; i >= 0; i--) {
      pops[i].life += dt;
      if (pops[i].life >= pops[i].max) pops.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 200 * dt;
      if (p.life >= p.max) particles.splice(i, 1);
    }
    draw();
  }

  function getCanvasPos(ev) {
    const rect = canvas.getBoundingClientRect();
    return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
  }

  canvas.addEventListener('pointerdown', ev => {
    if (state.phase === 'guess') return;
    const pos = getCanvasPos(ev);
    const lay = getLayout();

    if (state.step === 3) {
      // Grab earmuffs (from home or from Alyssa's head)
      const hitMuff = !state.earmuffs && Math.hypot(pos.x - muffPos.x, pos.y - muffPos.y) < 58;
      const hitHead = state.earmuffs && Math.hypot(pos.x - lay.earHead.x, pos.y - lay.earHead.y) < 56 * lay.alyssaScale;
      if (hitMuff || hitHead) {
        if (hitHead) setEarmuffs(false);
        draggingMuff = true;
        dragX = pos.x; dragY = pos.y;
        muffPos = { x: pos.x, y: pos.y };
        if (canvas.setPointerCapture) canvas.setPointerCapture(ev.pointerId);
      }
      return;
    }

    if (state.step === 1 || state.step === 2) {
      const hitDrum = Math.hypot(pos.x - lay.drumX, pos.y - (lay.drumY - lay.drumR * 0.8)) < lay.drumR * 1.3;
      if (hitDrum) {
        if (state.step === 2) {
          triggerSound('drum');
        } else {
          pointerDownOnDrum = true;
          clearTimeout(pressTimer);
          pressTimer = setTimeout(() => {
            if (pointerDownOnDrum) {
              pointerDownOnDrum = false;
              triggerSound('loud');
            }
          }, 320);
        }
        return;
      }
    }

    if (state.step === 2) {
      const hitBell = Math.hypot(pos.x - lay.bellX, pos.y - lay.bellY) < lay.bellR * 1.65;
      if (hitBell) triggerSound('bell');
    }
  }, { signal });

  canvas.addEventListener('pointermove', ev => {
    if (!draggingMuff) return;
    const pos = getCanvasPos(ev);
    dragX = pos.x; dragY = pos.y;
    muffPos = { x: dragX, y: dragY };
  }, { signal });

  canvas.addEventListener('pointerup', () => {
    if (pointerDownOnDrum) {
      pointerDownOnDrum = false;
      clearTimeout(pressTimer);
      const now = performance.now();
      if (now - lastClickDrumTime < 340) {
        triggerSound('loud');
      } else {
        triggerSound('soft');
      }
      lastClickDrumTime = now;
    }
    if (draggingMuff) {
      draggingMuff = false;
      const lay = getLayout();
      const dist = Math.hypot(muffPos.x - lay.earHead.x, muffPos.y - lay.earHead.y);
      if (dist < 76 * lay.alyssaScale) {
        setEarmuffs(true);
      } else {
        muffPos = { x: lay.muffHome.x, y: lay.muffHome.y };
        muffShake = 0.6;
      }
    }
  }, { signal });

  canvas.addEventListener('keydown', ev => {
    if (state.phase === 'guess') return;
    if (ev.key === ' ' || ev.key === 'Enter') {
      ev.preventDefault();
      if (state.step === 1) triggerSound(state.lastHit === 'soft' ? 'loud' : 'soft');
      else if (state.step === 2) triggerSound(state.lastHit === 'drum' ? 'bell' : 'drum');
      else if (state.step === 3) setEarmuffs(!state.earmuffs);
    }
  }, { signal });

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => goToStep(Number(btn.dataset.step)), { signal });
  });
  prevBtn.addEventListener('click', () => goToStep(state.step - 1), { signal });
  nextBtn.addEventListener('click', () => goToStep(state.step + 1), { signal });
  retryBtn.addEventListener('click', () => resetCurrentStep(), { signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      syncMuteIcon();
      updateDrillAudio();
    }
  }, { signal });

  const ro = new ResizeObserver(() => resize());
  ro.observe(stageEl);

  if (ctx.shot === 'poster') {
    state.step = 2;
    state.phase = 'result';
    state.guess = 'bell';
    state.heard = ['drum', 'bell'];
    state.level = 4;
    resize();
    const lay = getLayout();
    emitWave('drum', lay.drumX + lay.drumR * 0.7, lay.drumY - lay.drumR * 0.9, lay.alyssaX - 18, lay.alyssaY - 122 * lay.alyssaScale);
    emitWave('bell', lay.bellX + lay.bellR * 0.7, lay.bellY, lay.alyssaX - 18, lay.alyssaY - 122 * lay.alyssaScale);
    waves.forEach(w => { w.age = 0.5; w.r = 72; });
    spawnPop('叮！', lay.bellX, lay.bellY - lay.bellR * 1.4, '#d98a1c', true);
    renderUI();
    draw();
  } else {
    resize();
    renderUI();
    draw();
  }

  ctx.onTick(tick);

  window.__labs = window.__labs || {};
  window.__labs['L1_sounds'] = {
    setStep(n) { goToStep(n); },
    setParam(k, v) {
      if (k === 'earmuffs') setEarmuffs(v);
      if (k === 'guess') { state.guess = v; if (state.phase === 'guess') state.phase = 'act'; renderUI(); }
    },
    run() { runDemo(); },
    state() {
      return {
        step: state.step,
        phase: state.phase,
        guess: state.guess,
        lastHit: state.lastHit,
        heard: state.heard.slice(),
        level: state.level,
        earmuffs: state.earmuffs
      };
    }
  };

  return {
    reset() { goToStep(1); },
    destroy() {
      audioDestroyed = true;
      stopDrillAudio();
      clearTimeout(pressTimer);
      ro.disconnect();
    }
  };
}
