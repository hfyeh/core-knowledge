export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--radius:14px;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;font-family:var(--font);color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:10px;max-width:100%;overflow-x:hidden;box-sizing:border-box}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab-top{display:flex;align-items:center;gap:8px}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;min-width:0;gap:6px}.lab .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;width:100%}.lab-canvas{display:block;width:100%;touch-action:none;cursor:default}.lab-canvas.is-interactive{cursor:pointer}.lab-panels{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:10px;align-items:stretch}.lab.is-narrow .lab-panels{grid-template-columns:minmax(0,1fr)}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0}.lab-step-title{font-size:15px;font-weight:700;color:var(--primary);line-height:1.35}.lab-prompt{font-size:17px;font-weight:700;color:var(--text);line-height:1.45}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.lab .ck-ui-choice{flex:1 1 88px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:4px}.lab-result{background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:4px}.lab-res-main{font-size:16px;font-weight:700;color:var(--primary);line-height:1.4}.lab-res-find{font-size:15px;color:var(--text);line-height:1.4}.lab-res-quote{font-size:15px;color:var(--muted);line-height:1.4}.lab-ctrl{justify-content:flex-start}.lab-ops{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.lab-ops.is-single{grid-template-columns:minmax(0,1fr)}.lab .ck-ui-op{width:100%;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:4px}.lab-sec-wrap{display:flex}.lab .ck-ui-sec{width:100%;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-nav{margin-top:auto;display:flex;gap:8px;justify-content:space-between;align-items:stretch;padding-top:2px}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center}";
export const html = "<div class=\"lab\" data-lab=\"A2_breath_heart\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" aria-selected=\"true\" data-step=\"1\" aria-label=\"① 動一動，呼吸變快了嗎？\">① 呼吸</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step=\"2\" aria-label=\"② 心跳也變快了嗎？\">② 心跳</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step=\"3\" aria-label=\"③ 坐下來休息\">③ 休息</button></div><button type=\"button\" class=\"ck-ui-icon lab-mute\" aria-label=\"靜音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" aria-label=\"葛蕾絲呼吸和心跳互動實驗\"></canvas></div><div class=\"lab-panels\"><div class=\"lab-card lab-msg\" aria-live=\"polite\"><div class=\"lab-step-title\"></div><div class=\"lab-prompt\"></div><div class=\"lab-choices\"></div><div class=\"lab-result\" hidden><div class=\"lab-res-main\"></div><div class=\"lab-res-find\"></div><div class=\"lab-res-quote\"></div></div></div><div class=\"lab-card lab-ctrl\"><div class=\"lab-ops\" hidden></div><div class=\"lab-sec-wrap\" hidden><button type=\"button\" class=\"ck-ui-sec lab-retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx = {}) {
  const LAB_ID = 'A2_breath_heart';
  const FONT = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
  const SAND_SEC = 6;
  const PAUSE_SEC = 0.55;
  const ACT_ORDER = ['rest', 'walk', 'gym'];
  const COOL_ORDER = ['gym', 'walk', 'rest'];

  const ACTIVITIES = {
    rest: {
      id: 'rest',
      label: '坐著休息',
      short: '坐著',
      icon: '🪑',
      breathHz: 3 / SAND_SEC,
      heartHz: 5 / SAND_SEC,
      exert: 0.16,
      sweat: 0,
    },
    walk: {
      id: 'walk',
      label: '走路',
      short: '走路',
      icon: '🚶',
      breathHz: 4 / SAND_SEC,
      heartHz: 7 / SAND_SEC,
      exert: 0.45,
      sweat: 1,
    },
    gym: {
      id: 'gym',
      label: '做體操',
      short: '體操',
      icon: '🤸',
      breathHz: 6 / SAND_SEC,
      heartHz: 10 / SAND_SEC,
      exert: 0.85,
      sweat: 2,
    },
  };

  const MAX_BREATHS = Math.round(Math.max(...ACT_ORDER.map((k) => ACTIVITIES[k].breathHz * SAND_SEC)));
  const MAX_HEARTS = Math.round(Math.max(...ACT_ORDER.map((k) => ACTIVITIES[k].heartHz * SAND_SEC)));

  const STEPS = {
    1: {
      title: '① 動一動，呼吸變快了嗎？',
      question: '做體操的時候，呼吸會變怎樣？',
      tryPrompt: '選一個活動，或按「示範」看看。',
      runPrompt: '正在數呼吸⋯⋯',
      donePrompt: '三次呼吸數好了！',
      answer: 'fast',
      rightText: '猜對了！做體操時呼吸最快！',
      wrongText: '做體操時呼吸最快！',
      findText: '活動時身體需要更多空氣。',
      quoteText: '課本說：你會呼吸得更快、更用力。',
      choices: [
        { id: 'fast', text: '變快', icon: '🐇' },
        { id: 'slow', text: '變慢', icon: '🐢' },
        { id: 'same', text: '一樣', icon: '😐' },
      ],
    },
    2: {
      title: '② 心跳也變快了嗎？',
      question: '做體操的時候，心跳會變怎樣？',
      tryPrompt: '選一個活動，或按「示範」看看。',
      runPrompt: '正在數心跳⋯⋯',
      donePrompt: '三次心跳數好了！',
      answer: 'fast',
      rightText: '猜對了！做體操時心跳最快！',
      wrongText: '做體操時心跳最快！',
      findText: '呼吸和心跳一起變快。',
      quoteText: '課本說：當她活動時，她的心跳也會加快。',
      choices: [
        { id: 'fast', text: '變快', icon: '🐇' },
        { id: 'slow', text: '變慢', icon: '🐢' },
        { id: 'same', text: '一樣', icon: '😐' },
      ],
    },
    3: {
      title: '③ 坐下來休息',
      question: '坐下來休息一會兒，會怎樣？',
      tryPrompt: '按「坐下休息」，看呼吸和心跳。',
      runPrompt: '正在坐下休息⋯⋯',
      donePrompt: '三次都數好了！',
      answer: 'slower',
      rightText: '猜對了！休息後慢下來了！',
      wrongText: '休息後慢下來了！',
      findText: '休息時身體需要的空氣比較少。',
      quoteText: '課本說：當她靜靜坐著休息時，心跳就會慢下來。',
      choices: [
        { id: 'slower', text: '慢慢變慢', icon: '🐢' },
        { id: 'fast', text: '一直很快', icon: '🐇' },
      ],
    },
  };

  // Query elements strictly inside root
  const labEl = root.querySelector('.lab');
  const stageEl = root.querySelector('.lab-stage');
  const canvas = root.querySelector('.lab-canvas');
  const c = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('.lab-mute');
  const titleEl = root.querySelector('.lab-step-title');
  const promptEl = root.querySelector('.lab-prompt');
  const choicesEl = root.querySelector('.lab-choices');
  const resultEl = root.querySelector('.lab-result');
  const resMainEl = root.querySelector('.lab-res-main');
  const resFindEl = root.querySelector('.lab-res-find');
  const resQuoteEl = root.querySelector('.lab-res-quote');
  const opsEl = root.querySelector('.lab-ops');
  const secWrapEl = root.querySelector('.lab-sec-wrap');
  const retryBtn = root.querySelector('.lab-retry');
  const prevBtn = root.querySelector('.ck-ui-prev');
  const nextBtn = root.querySelector('.ck-ui-next');

  const signal = ctx.signal || new AbortController().signal;
  const isPoster = ctx.shot === 'poster';
  const motionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = motionMQ.matches;

  // Audio wrapper using Web Audio API synced with ctx.audio mute state
  let localMuted = false;
  let localAc = null;
  let noiseBuf = null;

  function isMuted() {
    if (ctx.audio) {
      if (typeof ctx.audio.isMuted === 'function') return Boolean(ctx.audio.isMuted());
      if (typeof ctx.audio.muted === 'boolean') return ctx.audio.muted;
    }
    return localMuted;
  }

  function toggleMute() {
    const next = !isMuted();
    localMuted = next;
    if (ctx.audio) {
      try {
        if (typeof ctx.audio.toggleMute === 'function') ctx.audio.toggleMute();
        else if (typeof ctx.audio.toggle === 'function') ctx.audio.toggle();
        else if (typeof ctx.audio.setMuted === 'function') ctx.audio.setMuted(next);
        else if ('muted' in ctx.audio) ctx.audio.muted = next;
      } catch {}
    }
    syncMuteUI();
    if (!isMuted()) playPop();
  }

  function syncMuteUI() {
    const m = isMuted();
    muteBtn.textContent = m ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '靜音');
    muteBtn.setAttribute('aria-pressed', m ? 'true' : 'false');
  }

  function getAc() {
    if (isMuted()) return null;
    try {
      let ac = null;
      if (ctx.audio) {
        ac = ctx.audio.ctx || ctx.audio.context || ctx.audio.audioContext || null;
        if (!ac && typeof ctx.audio.ensure === 'function') ac = ctx.audio.ensure();
      }
      if (!ac) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!localAc) localAc = new AC();
        ac = localAc;
      }
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      return ac;
    } catch {
      return null;
    }
  }

  function getNoise(ac) {
    if (noiseBuf && noiseBuf.sampleRate === ac.sampleRate) return noiseBuf;
    const len = Math.floor(ac.sampleRate * 0.45);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    noiseBuf = buf;
    return buf;
  }

  function playPop() {
    const ac = getAc();
    if (!ac) return;
    try {
      const t = ac.currentTime;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(340, t);
      o.frequency.exponentialRampToValueAtTime(600, t + 0.07);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t);
      o.stop(t + 0.09);
    } catch {}
  }

  function playFlip() {
    const ac = getAc();
    if (!ac) return;
    try {
      const t = ac.currentTime;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(460, t);
      o.frequency.exponentialRampToValueAtTime(310, t + 0.09);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.08, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t);
      o.stop(t + 0.11);
    } catch {}
  }

  function playBreath() {
    const ac = getAc();
    if (!ac) return;
    try {
      const t = ac.currentTime;
      const src = ac.createBufferSource();
      src.buffer = getNoise(ac);
      const bp = ac.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(2.2, t);
      bp.frequency.setValueAtTime(300, t);
      bp.frequency.exponentialRampToValueAtTime(720, t + 0.14);
      bp.frequency.exponentialRampToValueAtTime(360, t + 0.34);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      src.connect(bp);
      bp.connect(g);
      g.connect(ac.destination);
      src.start(t);
      src.stop(t + 0.37);
    } catch {}
  }

  function playHeartbeat() {
    const ac = getAc();
    if (!ac) return;
    try {
      const t = ac.currentTime;
      const thump = (dt, f0, f1, peak) => {
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f0, t + dt);
        o.frequency.exponentialRampToValueAtTime(f1, t + dt + 0.1);
        g.gain.setValueAtTime(0.001, t + dt);
        g.gain.linearRampToValueAtTime(peak, t + dt + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, t + dt + 0.12);
        o.connect(g);
        g.connect(ac.destination);
        o.start(t + dt);
        o.stop(t + dt + 0.13);
      };
      thump(0, 102, 48, 0.19);
      thump(0.13, 86, 42, 0.12);
    } catch {}
  }

  function playChime(correct) {
    const ac = getAc();
    if (!ac) return;
    try {
      const notes = correct ? [523.25, 659.25, 783.99] : [493.88, 659.25];
      notes.forEach((f, idx) => {
        const t = ac.currentTime + idx * 0.095;
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.12, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
        o.connect(g);
        g.connect(ac.destination);
        o.start(t);
        o.stop(t + 0.36);
      });
    } catch {}
  }

  // State
  let step = 1;
  let phase = 'guess'; // 'guess' | 'try' | 'done'
  let guess = null;
  let activity = 'rest';
  let breathCount = 0;
  let heartCount = 0;
  let results = [];
  let running = false;
  let speedMult = 1;
  let sandElapsed = 0;
  let flipTimer = 0;
  let pauseTimer = 0;
  let queue = [];
  let queueMode = ''; // '' | 'demo' | 'cooldown'
  let coolStage = -1; // 0..2 while in step 3
  let step3Seated = false;

  // Per-step saved snapshot for classroom back-and-forth navigation
  const savedSteps = {};

  // Visual animation state
  let worldTime = 0;
  let idleBreathClock = 0;
  let idleHeartClock = 0;
  let poseX = 0; // smooth 0 (chair) to 1 (mat)
  let blinkTimer = 1.6;
  let blinkAmt = 0;
  let breathPops = new Array(MAX_BREATHS).fill(1);
  let heartPops = new Array(MAX_HEARTS).fill(1);
  let breathPulseFlash = 0;
  let heartPulseFlash = 0;
  let countPopB = 0;
  let countPopH = 0;
  let sparkles = [];
  let puffTime = 0;

  // Layout metrics
  let canvasW = 640;
  let canvasH = 400;
  let narrow = false;
  let destroyed = false;
  let unsubTick = null;

  function makeStepSnapshot() {
    return {
      phase,
      guess,
      activity,
      breathCount,
      heartCount,
      results: results.map((r) => ({ ...r })),
      step3Seated,
      coolStage,
    };
  }

  function resetCurrentStepState(s) {
    step = s;
    phase = 'guess';
    guess = null;
    activity = s === 3 ? 'gym' : 'rest';
    breathCount = 0;
    heartCount = 0;
    results = [];
    running = false;
    sandElapsed = 0;
    flipTimer = 0;
    pauseTimer = 0;
    queue = [];
    queueMode = '';
    coolStage = -1;
    step3Seated = false;
    sparkles = [];
    breathPops.fill(1);
    heartPops.fill(1);
    poseX = s === 3 ? 1 : 0;
  }

  function stopRun() {
    running = false;
    queue = [];
    queueMode = '';
    pauseTimer = 0;
    flipTimer = 0;
  }

  function switchStep(nextStep, forceReset) {
    const s = Math.max(1, Math.min(3, Math.round(Number(nextStep) || 1)));
    stopRun();
    if (!forceReset) savedSteps[step] = makeStepSnapshot();
    if (!forceReset && savedSteps[s]) {
      const snap = savedSteps[s];
      step = s;
      phase = snap.phase;
      guess = snap.guess;
      activity = snap.activity;
      breathCount = snap.breathCount;
      heartCount = snap.heartCount;
      results = snap.results.map((r) => ({ ...r }));
      step3Seated = snap.step3Seated;
      coolStage = snap.coolStage;
      sandElapsed = results.length && !running ? SAND_SEC : 0;
      breathPops.fill(1);
      heartPops.fill(1);
      sparkles = [];
      poseX = s === 3 && !step3Seated ? 1 : activity === 'rest' ? 0 : 1;
    } else {
      delete savedSteps[s];
      resetCurrentStepState(s);
    }
    updateUI();
    draw();
  }

  function spawnSparkles() {
    if (reducedMotion) return;
    sparkles = [];
    const count = 18;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const spd = 24 + Math.random() * 48;
      const cx = i % 2 === 0 ? canvasW * 0.23 : canvasW * 0.72;
      const cy = i % 2 === 0 ? canvasH * 0.42 : canvasH * 0.34;
      sparkles.push({
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 30,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 16,
        life: 0,
        maxLife: 0.9 + Math.random() * 0.5,
        r: 4 + Math.random() * 5,
        color: i % 3 === 0 ? '#ffd05b' : i % 3 === 1 ? '#f2a28a' : '#73c6cc',
      });
    }
  }

  function startSingleActivity(actId, opts = {}) {
    if (!ACTIVITIES[actId]) return;
    if (!opts.keepQueue) {
      queue = [];
      queueMode = '';
    }
    if (step === 3) {
      step3Seated = true;
    }
    activity = actId;
    sandElapsed = 0;
    flipTimer = 0.26;
    pauseTimer = 0;
    breathCount = 0;
    heartCount = 0;
    breathPops.fill(0);
    heartPops.fill(0);
    running = true;
    playFlip();
    updateUI();
  }

  function startDemo() {
    if (phase === 'guess') return;
    if (step === 3) {
      startCooldown();
      return;
    }
    results = [];
    queueMode = 'demo';
    queue = ACT_ORDER.slice(1);
    startSingleActivity(ACT_ORDER[0], { keepQueue: true });
  }

  function startCooldown() {
    if (phase === 'guess') return;
    results = [];
    step3Seated = true;
    coolStage = 0;
    queueMode = 'cooldown';
    queue = COOL_ORDER.slice(1);
    startSingleActivity(COOL_ORDER[0], { keepQueue: true });
  }

  function finishSandglass() {
    running = false;
    sandElapsed = SAND_SEC;
    const act = ACTIVITIES[activity];
    const finalBreaths = Math.floor(SAND_SEC * act.breathHz + 0.5);
    const finalHearts = Math.floor(SAND_SEC * act.heartHz + 0.5);
    breathCount = finalBreaths;
    heartCount = finalHearts;

    const entry = { activity, breaths: finalBreaths, beats: finalHearts };
    if (step === 3) {
      results.push(entry);
    } else {
      const idx = results.findIndex((r) => r.activity === activity);
      if (idx >= 0) results[idx] = entry;
      else results.push(entry);
      results.sort((a, b) => ACT_ORDER.indexOf(a.activity) - ACT_ORDER.indexOf(b.activity));
    }

    if (queue.length > 0) {
      pauseTimer = PAUSE_SEC;
      updateUI();
      return;
    }

    queueMode = '';
    if (results.length >= 3) {
      phase = 'done';
      const right = guess === STEPS[step].answer;
      playChime(right);
      if (right) spawnSparkles();
    } else {
      playPop();
    }
    updateUI();
  }

  // Build and sync UI without recreating focused controls unnecessarily
  function updateUI() {
    const info = STEPS[step];

    // Tabs
    tabBtns.forEach((btn) => {
      const active = Number(btn.dataset.step) === step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    // Nav buttons
    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;

    // Interactive canvas state
    canvas.classList.toggle('is-interactive', phase !== 'guess');

    // Message card
    titleEl.textContent = info.title;
    if (phase === 'guess') {
      promptEl.textContent = info.question;
    } else if (running || pauseTimer > 0) {
      promptEl.textContent = info.runPrompt;
    } else if (phase === 'done') {
      promptEl.textContent = info.donePrompt;
    } else {
      promptEl.textContent = info.tryPrompt;
    }

    // Choice buttons
    choicesEl.innerHTML = '';
    info.choices.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (guess === ch.id ? ' is-selected' : '');
      btn.textContent = `${ch.icon} ${ch.text}`;
      btn.setAttribute('aria-pressed', guess === ch.id ? 'true' : 'false');
      if (phase === 'done' || running || pauseTimer > 0) btn.disabled = true;
      btn.addEventListener('click', () => {
        if (phase === 'done' || running || pauseTimer > 0) return;
        guess = ch.id;
        if (phase === 'guess') phase = 'try';
        playPop();
        updateUI();
      }, { signal });
      choicesEl.appendChild(btn);
    });

    // Result box
    if (phase === 'done') {
      resultEl.hidden = false;
      resMainEl.textContent = guess === info.answer ? info.rightText : info.wrongText;
      resFindEl.textContent = info.findText;
      resQuoteEl.textContent = info.quoteText;
    } else {
      resultEl.hidden = true;
    }

    // Control card: hide ops & retry completely before guess!
    if (phase === 'guess') {
      opsEl.hidden = true;
      opsEl.innerHTML = '';
      secWrapEl.hidden = true;
    } else {
      opsEl.hidden = false;
      opsEl.innerHTML = '';
      if (step === 3) {
        opsEl.classList.add('is-single');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ck-ui-op' + (running || pauseTimer > 0 ? ' is-on' : '');
        btn.textContent = '🪑 坐下休息';
        btn.addEventListener('click', () => {
          startCooldown();
        }, { signal });
        opsEl.appendChild(btn);
      } else {
        opsEl.classList.remove('is-single');
        ACT_ORDER.forEach((actId) => {
          const act = ACTIVITIES[actId];
          const done = results.some((r) => r.activity === actId);
          const isOn = (running || pauseTimer > 0 || phase === 'done') && activity === actId;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ck-ui-op' + (isOn ? ' is-on' : '');
          btn.textContent = `${act.icon} ${act.label}${done ? ' ✓' : ''}`;
          btn.addEventListener('click', () => {
            if (phase === 'done') phase = 'try';
            startSingleActivity(actId);
          }, { signal });
          opsEl.appendChild(btn);
        });
        const demoBtn = document.createElement('button');
        demoBtn.type = 'button';
        demoBtn.className = 'ck-ui-op' + (queueMode === 'demo' && (running || pauseTimer > 0) ? ' is-on' : '');
        demoBtn.textContent = '▶ 示範';
        demoBtn.addEventListener('click', () => {
          if (phase === 'done') phase = 'try';
          startDemo();
        }, { signal });
        opsEl.appendChild(demoBtn);
      }
      secWrapEl.hidden = false;
    }
  }

  // Event bindings
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      switchStep(Number(btn.dataset.step), false);
    }, { signal });
  });

  prevBtn.addEventListener('click', () => {
    if (step > 1) switchStep(step - 1, false);
  }, { signal });

  nextBtn.addEventListener('click', () => {
    if (step < 3) switchStep(step + 1, false);
  }, { signal });

  retryBtn.addEventListener('click', () => {
    stopRun();
    resetCurrentStepState(step);
    delete savedSteps[step];
    playPop();
    updateUI();
    draw();
  }, { signal });

  muteBtn.addEventListener('click', toggleMute, { signal });

  canvas.addEventListener('pointerdown', (e) => {
    if (phase === 'guess') return;
    if (e.button && e.button !== 0) return;
    if (step === 3) {
      startCooldown();
    } else {
      const nextAct = ACT_ORDER.find((id) => !results.some((r) => r.activity === id)) || activity;
      if (phase === 'done') phase = 'try';
      startSingleActivity(nextAct);
    }
  }, { signal });

  window.addEventListener('keydown', (e) => {
    if (destroyed || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (phase === 'guess') return;
    const onBtn = e.target && typeof e.target.closest === 'function' && e.target.closest('button');

    if (e.code === 'Space' && !onBtn) {
      e.preventDefault();
      if (phase === 'done' && step !== 3) phase = 'try';
      startDemo();
    } else if (step !== 3 && (e.key === '1' || e.key === '2' || e.key === '3')) {
      e.preventDefault();
      const actId = ACT_ORDER[Number(e.key) - 1];
      if (phase === 'done') phase = 'try';
      startSingleActivity(actId);
    } else if (step === 3 && e.key === 'Enter' && !onBtn) {
      e.preventDefault();
      startCooldown();
    }
  }, { signal });

  motionMQ.addEventListener('change', (e) => {
    reducedMotion = e.matches;
    if (reducedMotion) sparkles = [];
  }, { signal });

  // ResizeObserver manages canvas resolution & responsive container layout
  function resize() {
    const w = Math.max(300, Math.round(labEl.clientWidth || 640));
    const stageW = Math.max(290, Math.round(stageEl.clientWidth || w - 24));
    narrow = w < 560;
    labEl.classList.toggle('is-narrow', narrow);
    const ratio = narrow ? 1.1 : 1.6;
    const h = Math.max(240, Math.min(480, Math.round(stageW / ratio)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvasW = stageW;
    canvasH = h;
    canvas.width = Math.round(stageW * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.height = `${h}px`;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(labEl);

  // Canvas helpers
  function rrect(x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.arcTo(x + w, y, x + w, y + h, rad);
    c.arcTo(x + w, y + h, x, y + h, rad);
    c.arcTo(x, y + h, x, y, rad);
    c.arcTo(x, y, x + w, y, rad);
    c.closePath();
  }

  function drawHeartShape(cx, cy, size) {
    const s = size * 0.5;
    c.beginPath();
    c.moveTo(cx, cy + s * 0.92);
    c.bezierCurveTo(cx - s * 1.15, cy + s * 0.12, cx - s * 1.05, cy - s * 0.98, cx, cy - s * 0.34);
    c.bezierCurveTo(cx + s * 1.05, cy - s * 0.98, cx + s * 1.15, cy + s * 0.12, cx, cy + s * 0.92);
    c.closePath();
  }

  function drawGlossHeart(cx, cy, size, lit, popScale = 1) {
    c.save();
    c.translate(cx, cy);
    c.scale(popScale, popScale);
    if (lit) {
      drawHeartShape(0, 0, size);
      const g = c.createRadialGradient(-size * 0.15, -size * 0.18, size * 0.08, 0, 0, size * 0.65);
      g.addColorStop(0, '#ff8f99');
      g.addColorStop(1, '#dc3b4b');
      c.fillStyle = g;
      c.fill();
      c.strokeStyle = '#b42b3a';
      c.lineWidth = Math.max(0.8, size * 0.055);
      c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.6)';
      c.beginPath();
      c.ellipse(-size * 0.18, -size * 0.18, size * 0.11, size * 0.07, -0.6, 0, Math.PI * 2);
      c.fill();
    } else {
      drawHeartShape(0, 0, size * 0.9);
      c.strokeStyle = 'rgba(214,132,140,0.38)';
      c.lineWidth = 1.2;
      c.stroke();
    }
    c.restore();
  }

  function drawGlossBalloon(cx, cy, r, lit, popScale = 1, showString = true) {
    c.save();
    c.translate(cx, cy);
    c.scale(popScale, popScale);
    if (showString) {
      c.beginPath();
      c.moveTo(0, r * 1.05);
      c.quadraticCurveTo(r * 0.25, r * 1.35, -r * 0.1, r * 1.62);
      c.strokeStyle = lit ? 'rgba(190,100,120,0.65)' : 'rgba(180,150,160,0.3)';
      c.lineWidth = 1.1;
      c.stroke();
    }
    c.beginPath();
    c.ellipse(0, 0, r * 0.88, r, 0, 0, Math.PI * 2);
    if (lit) {
      const g = c.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.1, 0, 0, r * 1.1);
      g.addColorStop(0, '#ffd4dc');
      g.addColorStop(0.55, '#f48fa4');
      g.addColorStop(1, '#dc607b');
      c.fillStyle = g;
      c.fill();
      c.strokeStyle = '#c04863';
      c.lineWidth = Math.max(0.8, r * 0.1);
      c.stroke();
      // knot
      c.fillStyle = '#dc607b';
      c.beginPath();
      c.moveTo(-r * 0.18, r * 0.95);
      c.lineTo(r * 0.18, r * 0.95);
      c.lineTo(0, r * 1.12);
      c.closePath();
      c.fill();
      // highlight
      c.fillStyle = 'rgba(255,255,255,0.65)';
      c.beginPath();
      c.ellipse(-r * 0.28, -r * 0.32, r * 0.22, r * 0.13, -0.7, 0, Math.PI * 2);
      c.fill();
    } else {
      c.strokeStyle = 'rgba(220,128,150,0.4)';
      c.lineWidth = 1.2;
      c.stroke();
    }
    c.restore();
  }

  function drawBackground(leftW) {
    // Wall
    const wallG = c.createLinearGradient(0, 0, 0, canvasH * 0.78);
    wallG.addColorStop(0, '#faf7f0');
    wallG.addColorStop(1, '#edf4f2');
    c.fillStyle = wallG;
    c.fillRect(0, 0, canvasW, canvasH);

    // Classroom sunlit window on left wall
    const winX = Math.max(10, leftW * 0.08);
    const winY = Math.max(12, canvasH * 0.09);
    const winW = Math.max(54, Math.min(118, leftW * 0.36));
    const winH = Math.max(56, Math.min(126, canvasH * 0.3));
    c.save();
    rrect(winX, winY, winW, winH, 8);
    const skyG = c.createLinearGradient(winX, winY, winX, winY + winH);
    skyG.addColorStop(0, '#d7eff8');
    skyG.addColorStop(1, '#f4fbfe');
    c.fillStyle = skyG;
    c.fill();
    c.clip();
    // Drifting soft cloud
    const cloudOffset = ((worldTime * 8) % (winW + 50)) - 25;
    const drawCloud = (cx, cy, s) => {
      c.fillStyle = 'rgba(255,255,255,0.92)';
      c.beginPath();
      c.arc(cx, cy, 10 * s, 0, Math.PI * 2);
      c.arc(cx + 10 * s, cy - 4 * s, 11 * s, 0, Math.PI * 2);
      c.arc(cx + 21 * s, cy, 9 * s, 0, Math.PI * 2);
      c.fill();
    };
    drawCloud(winX + cloudOffset, winY + winH * 0.36, Math.min(1, winW / 90));
    drawCloud(winX + ((cloudOffset + winW * 0.55) % (winW + 44)) - 22, winY + winH * 0.66, Math.min(0.75, winW / 110));
    c.restore();
    // Window frame
    rrect(winX, winY, winW, winH, 8);
    c.strokeStyle = '#d8cbb7';
    c.lineWidth = 3;
    c.stroke();
    c.beginPath();
    c.moveTo(winX + winW / 2, winY);
    c.lineTo(winX + winW / 2, winY + winH);
    c.moveTo(winX, winY + winH * 0.55);
    c.lineTo(winX + winW, winY + winH * 0.55);
    c.strokeStyle = '#e5dac8';
    c.lineWidth = 2;
    c.stroke();

    // Wainscot rail
    const floorY = canvasH * 0.72;
    c.fillStyle = '#efe5d6';
    c.fillRect(0, floorY - 22, canvasW, 22);
    c.fillStyle = '#dfd0b8';
    c.fillRect(0, floorY - 23, canvasW, 3);

    // Warm wood floor
    const flG = c.createLinearGradient(0, floorY, 0, canvasH);
    flG.addColorStop(0, '#f2e4ce');
    flG.addColorStop(1, '#e7d3b4');
    c.fillStyle = flG;
    c.fillRect(0, floorY, canvasW, canvasH - floorY);
    c.strokeStyle = 'rgba(180,145,105,0.22)';
    c.lineWidth = 1;
    for (let y = floorY + 20; y < canvasH; y += 22) {
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(canvasW, y);
      c.stroke();
    }

    // Soft sunlight ray
    c.save();
    c.fillStyle = 'rgba(255,250,224,0.22)';
    c.beginPath();
    c.moveTo(winX, winY + winH);
    c.lineTo(winX + winW, winY + winH);
    c.lineTo(winX + winW + leftW * 0.36, canvasH);
    c.lineTo(winX + leftW * 0.08, canvasH);
    c.closePath();
    c.fill();
    c.restore();
  }

  function drawMat(cx, footY, s) {
    const mw = 114 * s;
    const mh = 18 * s;
    const mx = cx - mw / 2;
    const my = footY - mh * 0.45;
    c.save();
    // Floor contact shadow
    c.fillStyle = 'rgba(90,72,48,0.12)';
    rrect(mx - 3, my + mh * 0.72, mw + 6, mh * 0.65, 8);
    c.fill();
    // Side rim
    c.fillStyle = '#86bab8';
    rrect(mx, my + mh * 0.25, mw, mh, 8);
    c.fill();
    // Mat top
    const mg = c.createLinearGradient(mx, my, mx, my + mh);
    mg.addColorStop(0, '#d2efed');
    mg.addColorStop(1, '#b4dedb');
    c.fillStyle = mg;
    rrect(mx, my, mw, mh * 0.78, 7);
    c.fill();
    // Accent stripe
    c.fillStyle = '#f2a28a';
    rrect(mx + mw * 0.14, my + mh * 0.25, mw * 0.72, Math.max(3, mh * 0.22), 3);
    c.fill();
    c.restore();
  }

  function drawChair(cx, footY, s) {
    c.save();
    c.translate(cx, footY);
    c.scale(s, s);
    // Floor shadow
    c.fillStyle = 'rgba(90,72,48,0.14)';
    c.beginPath();
    c.ellipse(0, -1, 30, 6, 0, 0, Math.PI * 2);
    c.fill();
    // Legs
    c.strokeStyle = '#9c6f44';
    c.lineWidth = 5;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-18, -32); c.lineTo(-21, -2);
    c.moveTo(18, -32);  c.lineTo(21, -2);
    c.moveTo(-15, -34); c.lineTo(-16, -8);
    c.moveTo(15, -34);  c.lineTo(16, -8);
    c.stroke();
    // Backrest posts
    c.strokeStyle = '#b48454';
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(-20, -34); c.lineTo(-22, -78);
    c.moveTo(20, -34);  c.lineTo(22, -78);
    c.stroke();
    // Backrest slat
    const bg = c.createLinearGradient(0, -76, 0, -56);
    bg.addColorStop(0, '#dcb68b');
    bg.addColorStop(1, '#c39768');
    c.fillStyle = bg;
    rrect(-25, -76, 50, 18, 6);
    c.fill();
    c.strokeStyle = '#9c6f44';
    c.lineWidth = 1.6;
    c.stroke();
    // Seat
    const sg = c.createLinearGradient(0, -38, 0, -26);
    sg.addColorStop(0, '#e3bf96');
    sg.addColorStop(1, '#c79b6c');
    c.fillStyle = sg;
    rrect(-27, -37, 54, 10, 4);
    c.fill();
    c.strokeStyle = '#9c6f44';
    c.lineWidth = 1.5;
    c.stroke();
    c.restore();
  }

  function drawGrace(cx, footY, s, lungAmt, heartAmt, breathFocus, heartFocus) {
    const isSeated = step === 3 ? step3Seated : activity === 'rest';
    const isPanting = step === 3 && !step3Seated;
    const isWalk = activity === 'walk' && !isSeated && !isPanting;
    const isGym = activity === 'gym' && !isSeated && !isPanting;
    const handOnChest = step === 2;

    const act = ACTIVITIES[activity];
    let exert = act.exert;
    if (step === 3 && phase === 'done') exert = 0.14;
    const sweatCount = step === 3 ? (step3Seated ? (activity === 'gym' ? 2 : activity === 'walk' ? 1 : 0) : 2) : (isGym ? 1 : 0);

    // Body bounce & limb kinematics
    let bobY = 0;
    let armL = -0.35; // angle from shoulder down
    let armR = 0.35;
    let legL = 0;
    let legR = 0;
    let torsoLean = 0;
    let tailWag = Math.sin(worldTime * 2.1) * 0.08;

    if (isGym) {
      const gp = worldTime * 5.2;
      const hop = isPoster ? 0.92 : Math.abs(Math.sin(gp));
      bobY = -hop * 16;
      armL = -2.25 + hop * 0.35;
      armR = 2.25 - hop * 0.35;
      legL = -0.22 - hop * 0.16;
      legR = 0.22 + hop * 0.16;
      tailWag = Math.sin(gp) * 0.38;
    } else if (isWalk) {
      const wp = worldTime * 5.0;
      const swing = Math.sin(wp);
      bobY = -Math.abs(swing) * 3.5;
      armL = -0.35 + swing * 0.42;
      armR = 0.35 + swing * 0.42;
      legL = swing * 0.26;
      legR = -swing * 0.26;
      tailWag = swing * 0.2;
    } else if (isPanting) {
      bobY = lungAmt * 2.8;
      torsoLean = 0.03;
      tailWag = Math.sin(worldTime * 6) * 0.12;
    } else {
      bobY = lungAmt * 1.4;
    }

    // Soft shadow under feet when jumping on mat
    if (!isSeated) {
      const shScale = 1 + bobY * 0.018;
      c.save();
      c.fillStyle = 'rgba(72,62,88,0.16)';
      c.beginPath();
      c.ellipse(cx, footY - 1, 24 * s * shScale, 5.5 * s * shScale, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    c.save();
    // Anchor at torso center
    c.translate(cx, footY + (-86 + bobY) * s);
    c.scale(s, s);
    if (torsoLean) c.rotate(torsoLean);

    // Ponytail (behind head/neck)
    c.save();
    c.translate(22, -62);
    c.rotate(tailWag + 0.18);
    c.fillStyle = '#322f3c';
    c.beginPath();
    c.moveTo(0, -4);
    c.bezierCurveTo(22, -6, 30, 14, 21, 34);
    c.bezierCurveTo(15, 42, 6, 36, 9, 24);
    c.bezierCurveTo(11, 13, 8, 6, 0, 5);
    c.closePath();
    c.fill();
    // Hair tie
    c.fillStyle = '#f2a28a';
    c.beginPath();
    c.ellipse(2, 0, 6, 7, 0.2, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // Back legs
    const drawLeg = (hipX, angle, seatedKnee) => {
      c.save();
      c.translate(hipX, 34);
      if (seatedKnee) {
        c.fillStyle = '#fbd2b6';
        rrect(-7, -2, 14, 20, 7);
        c.fill();
        c.translate(0, 14);
        rrect(-6.5, 0, 13, 28, 6);
        c.fill();
        // Shoe
        c.fillStyle = '#ffffff';
        rrect(-8, 24, 16, 9, 4.5);
        c.fill();
        c.strokeStyle = '#c8d6d8';
        c.lineWidth = 1.2;
        c.stroke();
      } else {
        c.rotate(angle);
        c.fillStyle = '#fbd2b6';
        rrect(-6.5, 0, 13, 44, 6.5);
        c.fill();
        // Shoe
        c.fillStyle = '#ffffff';
        rrect(-8.5, 41, 17, 9, 4.5);
        c.fill();
        c.strokeStyle = '#c8d6d8';
        c.lineWidth = 1.2;
        c.stroke();
      }
      c.restore();
    };
    drawLeg(-12, legL, isSeated);
    drawLeg(12, legR, isSeated);

    // Arms (draw left arm normally; right arm may rest near chest in Step 2)
    const drawArm = (shX, angle, bendToChest) => {
      c.save();
      c.translate(shX, -14);
      if (bendToChest) {
        c.strokeStyle = '#fbd2b6';
        c.lineWidth = 11.5;
        c.lineCap = 'round';
        c.lineJoin = 'round';
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(13, 20);
        c.lineTo(-4, 30);
        c.stroke();
        // Sleeve cuff
        c.fillStyle = '#7e5cae';
        c.beginPath();
        c.arc(2, 2, 7.5, 0, Math.PI * 2);
        c.fill();
        // Cute palm on side of chest
        c.fillStyle = '#ffe0cb';
        c.beginPath();
        c.ellipse(-6, 30, 7.5, 6.5, -0.35, 0, Math.PI * 2);
        c.fill();
      } else if (isPanting) {
        const dir = shX < 0 ? -1 : 1;
        c.strokeStyle = '#fbd2b6';
        c.lineWidth = 11;
        c.lineCap = 'round';
        c.lineJoin = 'round';
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(dir * 16, 22);
        c.lineTo(dir * 8, 42);
        c.stroke();
        c.fillStyle = '#ffe0cb';
        c.beginPath();
        c.arc(dir * 8, 43, 6.2, 0, Math.PI * 2);
        c.fill();
      } else if (isSeated) {
        const dir = shX < 0 ? -1 : 1;
        c.strokeStyle = '#fbd2b6';
        c.lineWidth = 11;
        c.lineCap = 'round';
        c.lineJoin = 'round';
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(dir * 10, 22);
        c.lineTo(dir * 2, 39);
        c.stroke();
        c.fillStyle = '#ffe0cb';
        c.beginPath();
        c.arc(dir * 2, 40, 6.2, 0, Math.PI * 2);
        c.fill();
      } else {
        c.rotate(angle);
        c.fillStyle = '#fbd2b6';
        rrect(-5.5, 0, 11, 36, 5.5);
        c.fill();
        c.fillStyle = '#ffe0cb';
        c.beginPath();
        c.arc(0, 36, 6.2, 0, Math.PI * 2);
        c.fill();
      }
      c.restore();
    };
    drawArm(-25, armL, false);
    drawArm(25, armR, handOnChest);

    // Torso — Purple gymnastics leotard
    const lg = c.createLinearGradient(-28, -22, 28, 38);
    lg.addColorStop(0, '#9a78c9');
    lg.addColorStop(1, '#6c499c');
    c.fillStyle = lg;
    c.beginPath();
    c.moveTo(-26, -18);
    c.quadraticCurveTo(0, -25, 26, -18);
    c.lineTo(23, 28);
    c.quadraticCurveTo(23, 42, 0, 42);
    c.quadraticCurveTo(-23, 42, -23, 28);
    c.closePath();
    c.fill();
    c.strokeStyle = '#5a3a86';
    c.lineWidth = 1.6;
    c.stroke();
    // Lavender trim neckline
    c.strokeStyle = '#d9c9f0';
    c.lineWidth = 2.4;
    c.beginPath();
    c.arc(0, -21, 14, 0.15, Math.PI - 0.15);
    c.stroke();

    // Chest viewing window (lungs + heart)
    const wx = -24;
    const wy = -13;
    const ww = 48;
    const wh = 44;
    c.save();
    rrect(wx, wy, ww, wh, 17);
    const wg = c.createLinearGradient(0, wy, 0, wy + wh);
    wg.addColorStop(0, 'rgba(255,250,248,0.95)');
    wg.addColorStop(1, 'rgba(255,241,240,0.92)');
    c.fillStyle = wg;
    c.fill();
    c.clip();

    // Trachea tube
    c.strokeStyle = '#e7a4b2';
    c.lineWidth = 4;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, wy - 2);
    c.lineTo(0, 1);
    c.moveTo(0, 1); c.lineTo(-9, 6);
    c.moveTo(0, 1); c.lineTo(9, 6);
    c.stroke();

    // Subtle air inflow dots during inhale when breath focused
    if (breathFocus && lungAmt > 0.35) {
      c.fillStyle = `rgba(116, 198, 224, ${0.4 + lungAmt * 0.4})`;
      c.beginPath();
      c.arc(0, wy + 2 + lungAmt * 7, 2.2, 0, Math.PI * 2);
      c.fill();
    }

    // Two pink lungs (expand visibly on inhale!)
    const lScale = 0.86 + lungAmt * 0.25;
    if (breathFocus && !reducedMotion && breathPulseFlash > 0) {
      c.fillStyle = `rgba(244,143,164,${breathPulseFlash * 0.35})`;
      c.beginPath();
      c.ellipse(0, 11, 21, 16, 0, 0, Math.PI * 2);
      c.fill();
    }
    const drawLung = (side) => {
      c.save();
      c.translate(side * 10.5, 11);
      c.scale(lScale, lScale);
      const lungG = c.createRadialGradient(-side * 2, -4, 1, 0, 0, 14);
      lungG.addColorStop(0, '#ffd4dc');
      lungG.addColorStop(1, breathFocus ? '#ec7790' : '#f1a0b1');
      c.fillStyle = lungG;
      c.beginPath();
      c.ellipse(0, 0, 8.8, 12.6, side * 0.14, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = breathFocus ? '#cb5872' : '#d68295';
      c.lineWidth = breathFocus ? 1.5 : 1;
      c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.45)';
      c.beginPath();
      c.ellipse(-2 * side, -4.5, 2.6, 4.5, -side * 0.2, 0, Math.PI * 2);
      c.fill();
      c.restore();
    };
    drawLung(-1);
    drawLung(1);

    // Red heart nestled slightly to viewer's right (Grace's left)
    const hScale = 0.88 + heartAmt * 0.32;
    if (heartFocus && !reducedMotion && heartPulseFlash > 0) {
      c.fillStyle = `rgba(232,72,85,${heartPulseFlash * 0.4})`;
      c.beginPath();
      c.arc(4, 16, 12.5, 0, Math.PI * 2);
      c.fill();
    }
    drawGlossHeart(4, 16, 15.5, true, hScale);

    // Subtle glass glare
    c.fillStyle = 'rgba(255,255,255,0.28)';
    c.beginPath();
    c.moveTo(wx + 2, wy + 18);
    c.lineTo(wx + 22, wy - 2);
    c.lineTo(wx + 31, wy - 2);
    c.lineTo(wx + 2, wy + 27);
    c.closePath();
    c.fill();
    c.restore();

    // Viewing window border (glow highlights active focus)
    rrect(wx, wy, ww, wh, 17);
    c.strokeStyle = heartFocus && !breathFocus ? '#e86875' : breathFocus && !heartFocus ? '#ec7f95' : '#cbe6ea';
    c.lineWidth = breathFocus || heartFocus ? 2.6 : 2;
    c.stroke();

    // Neck
    c.fillStyle = '#fbd2b6';
    rrect(-7, -28, 14, 10, 4);
    c.fill();

    // Ears
    c.fillStyle = '#fbd2b6';
    c.beginPath();
    c.arc(-29, -54, 6.5, 0, Math.PI * 2);
    c.arc(29, -54, 6.5, 0, Math.PI * 2);
    c.fill();

    // Head
    const hg = c.createRadialGradient(-8, -64, 6, 0, -56, 35);
    hg.addColorStop(0, '#ffe8d8');
    hg.addColorStop(1, '#f7c5a5');
    c.fillStyle = hg;
    c.beginPath();
    c.ellipse(0, -56, 31, 29, 0, 0, Math.PI * 2);
    c.fill();

    // Hair cap & soft bangs
    c.fillStyle = '#322f3c';
    c.beginPath();
    c.arc(0, -58, 32, Math.PI * 0.96, Math.PI * 2.04);
    c.quadraticCurveTo(22, -62, 13, -69);
    c.quadraticCurveTo(4, -60, -5, -69);
    c.quadraticCurveTo(-15, -60, -24, -68);
    c.quadraticCurveTo(-30, -64, -32, -55);
    c.closePath();
    c.fill();
    // Hair sheen
    c.strokeStyle = 'rgba(255,255,255,0.22)';
    c.lineWidth = 3;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(0, -59, 25, Math.PI * 1.25, Math.PI * 1.6);
    c.stroke();

    // Rosy cheeks
    c.fillStyle = `rgba(244,132,126,${Math.min(0.75, 0.25 + exert * 0.5)})`;
    c.beginPath();
    c.ellipse(-19, -46, 6.5, 3.8, 0, 0, Math.PI * 2);
    c.ellipse(19, -46, 6.5, 3.8, 0, 0, Math.PI * 2);
    c.fill();

    // Eyes with natural blinking
    if (blinkAmt > 0.65) {
      c.strokeStyle = '#26232f';
      c.lineWidth = 2.4;
      c.lineCap = 'round';
      c.beginPath();
      c.arc(-11, -54, 4.5, 0.15 * Math.PI, 0.85 * Math.PI);
      c.stroke();
      c.beginPath();
      c.arc(11, -54, 4.5, 0.15 * Math.PI, 0.85 * Math.PI);
      c.stroke();
    } else {
      c.fillStyle = '#26232f';
      c.beginPath();
      c.ellipse(-11, -54, 3.7, 4.4, 0, 0, Math.PI * 2);
      c.ellipse(11, -54, 3.7, 4.4, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(-12.2, -55.7, 1.4, 0, Math.PI * 2);
      c.arc(9.8, -55.7, 1.4, 0, Math.PI * 2);
      c.fill();
    }

    // Mouth (gentle smile or panting "o")
    if (isPanting || (isGym && lungAmt > 0.55)) {
      c.fillStyle = '#c45b63';
      c.beginPath();
      c.ellipse(0, -42, 4.2, 3.2 + lungAmt * 1.4, 0, 0, Math.PI * 2);
      c.fill();
    } else {
      c.strokeStyle = '#a85258';
      c.lineWidth = 2.1;
      c.lineCap = 'round';
      c.beginPath();
      c.arc(0, -45, 5.5, 0.2 * Math.PI, 0.8 * Math.PI);
      c.stroke();
    }

    // Sweat drops when hot/panting
    if (sweatCount > 0) {
      const drawDrop = (dx, dy, off) => {
        const yOff = reducedMotion ? 0 : ((worldTime * 14 + off) % 10);
        c.fillStyle = '#87cef0';
        c.beginPath();
        c.moveTo(dx, dy + yOff - 5);
        c.quadraticCurveTo(dx + 4.5, dy + yOff + 2, dx, dy + yOff + 5);
        c.quadraticCurveTo(dx - 4.5, dy + yOff + 2, dx, dy + yOff - 5);
        c.fill();
      };
      drawDrop(-25, -62, 0);
      if (sweatCount > 1) drawDrop(-29, -49, 5);
    }

    // Panting breath puff beside mouth in Step 3 start
    if (isPanting && !reducedMotion) {
      const p = (puffTime * 1.5) % 1;
      c.fillStyle = `rgba(255,255,255,${(1 - p) * 0.85})`;
      c.beginPath();
      c.arc(11 + p * 12, -41 - p * 8, 3 + p * 4, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.arc(15 + p * 15, -45 - p * 6, 2 + p * 3, 0, Math.PI * 2);
      c.fill();
    }

    c.restore();
  }

  function drawSandglass(cx, cy, w, h, progress, active) {
    c.save();
    c.translate(cx, cy);
    if (flipTimer > 0 && !reducedMotion) {
      const fp = 1 - flipTimer / 0.26;
      c.rotate(fp * Math.PI);
    }
    const hw = w * 0.44;
    const hh = h * 0.42;

    // Glass bulbs outline path
    const bulbPath = () => {
      c.beginPath();
      c.moveTo(-hw, -hh);
      c.quadraticCurveTo(-hw, -2, -3, 0);
      c.quadraticCurveTo(-hw, 2, -hw, hh);
      c.lineTo(hw, hh);
      c.quadraticCurveTo(hw, 2, 3, 0);
      c.quadraticCurveTo(hw, -2, hw, -hh);
      c.closePath();
    };

    // Glass tint
    bulbPath();
    const gg = c.createLinearGradient(-hw, 0, hw, 0);
    gg.addColorStop(0, '#eef8fa');
    gg.addColorStop(0.5, '#ffffff');
    gg.addColorStop(1, '#dceff2');
    c.fillStyle = gg;
    c.fill();

    // Sand clipped inside glass
    c.save();
    bulbPath();
    c.clip();
    const topFrac = Math.max(0, Math.min(1, 1 - progress));
    const botFrac = Math.max(0, Math.min(1, progress));

    // Top sand
    if (topFrac > 0.01) {
      const topH = hh * 0.88 * topFrac;
      const sg = c.createLinearGradient(0, -topH, 0, 0);
      sg.addColorStop(0, '#f7cd72');
      sg.addColorStop(1, '#dc9b38');
      c.fillStyle = sg;
      c.fillRect(-hw, -topH, w, topH);
    }
    // Bottom sand pile
    if (botFrac > 0.01) {
      const botH = hh * 0.88 * botFrac;
      const bg = c.createLinearGradient(0, hh - botH, 0, hh);
      bg.addColorStop(0, '#f7cd72');
      bg.addColorStop(1, '#d89631');
      c.fillStyle = bg;
      c.beginPath();
      c.moveTo(-hw, hh);
      c.lineTo(hw, hh);
      c.lineTo(hw, hh - botH * 0.72);
      c.quadraticCurveTo(0, hh - botH * 1.25, -hw, hh - botH * 0.72);
      c.closePath();
      c.fill();
    }
    // Trickling stream while flowing
    if (active && progress < 0.99) {
      c.strokeStyle = '#e7a944';
      c.lineWidth = Math.max(1.8, w * 0.06);
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(0, hh - hh * 0.88 * botFrac * 0.85);
      c.stroke();
    }
    c.restore();

    // Glass stroke & glare
    bulbPath();
    c.strokeStyle = '#7ea8ae';
    c.lineWidth = 1.6;
    c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.75)';
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-hw * 0.65, -hh * 0.78);
    c.quadraticCurveTo(-hw * 0.5, -hh * 0.35, -hw * 0.25, -hh * 0.16);
    c.stroke();

    // Wooden caps
    const drawCap = (y) => {
      const cg = c.createLinearGradient(0, y, 0, y + 6);
      cg.addColorStop(0, '#c89a69');
      cg.addColorStop(1, '#8c5e3a');
      c.fillStyle = cg;
      rrect(-hw - 4, y, (hw + 4) * 2, Math.max(5.5, h * 0.09), 3);
      c.fill();
    };
    drawCap(-hh - Math.max(5.5, h * 0.09) + 1);
    drawCap(hh - 1);
    c.restore();
  }

  function drawCountingBoard(bx, by, bw, bh, breathFocus, heartFocus) {
    // Card shell
    c.save();
    c.fillStyle = 'rgba(31,85,92,0.07)';
    rrect(bx, by + 3, bw, bh, 14);
    c.fill();
    c.fillStyle = '#fffdf9';
    rrect(bx, by, bw, bh, 14);
    c.fill();
    c.strokeStyle = '#d7e6e8';
    c.lineWidth = 1.5;
    c.stroke();
    c.restore();

    const compact = bw < 220;
    const wide = bw >= 320;
    const pad = compact ? 8 : wide ? 16 : 12;
    const ix = bx + pad;
    const iw = bw - pad * 2;
    const iy = by + pad;
    const ih = bh - pad * 2;

    c.textBaseline = 'middle';

    // Top sandglass + header strip
    const headH = compact ? 48 : wide ? 82 : 60;
    const sgW = compact ? 30 : wide ? 52 : 38;
    const sgH = headH - 4;
    const sandProg = isPoster ? 0.5 : running ? sandElapsed / SAND_SEC : results.length > 0 && pauseTimer === 0 ? 1 : 0;
    drawSandglass(ix + sgW / 2 + 2, iy + headH / 2, sgW, sgH, sandProg, running);

    const tx = ix + sgW + (compact ? 10 : 16);
    c.textAlign = 'left';
    c.fillStyle = '#1f555c';
    c.font = `700 ${wide ? 20 : compact ? 15 : 17}px ${FONT}`;
    c.fillText('數一數', tx, iy + headH * 0.3);

    // Current activity / trial label
    const actLabel = step === 3
      ? (results.length === 3 && phase === 'done'
        ? '完成了'
        : step3Seated
          ? `第 ${Math.min(3, results.length + (running ? 1 : 0) || 1)} 次`
          : '剛做完體操')
      : ACTIVITIES[activity].label;
    c.fillStyle = '#5e7376';
    c.font = `700 ${wide ? 16 : 15}px ${FONT}`;
    c.fillText(actLabel, tx, iy + headH * 0.72);

    if (wide) {
      c.textAlign = 'right';
      c.fillStyle = running ? '#d96b43' : '#5e7376';
      c.font = `700 15px ${FONT}`;
      c.fillText(running ? '數數中' : phase === 'done' ? '完成！' : '準備好', ix + iw, iy + headH * 0.3);
    }

    // Live counting rows
    const rowGap = compact ? 4 : 8;
    const bRowY = iy + headH + rowGap;
    const bRowH = compact ? 34 : wide ? 56 : 42;
    const hRowY = bRowY + bRowH + rowGap;
    const hRowH = compact ? 46 : wide ? 70 : 54;

    const labelW = wide ? 48 : 20;
    const digitW = wide ? 42 : compact ? 24 : 32;
    const iconAreaX = ix + labelW + 4;
    const iconAreaW = iw - labelW - digitW - 10;

    // Breath row tray
    c.save();
    rrect(ix, bRowY, iw, bRowH, 10);
    c.fillStyle = breathFocus ? '#fff2f5' : '#f5f8f8';
    c.fill();
    c.strokeStyle = breathFocus ? '#ec7f95' : '#dfeaea';
    c.lineWidth = breathFocus ? 2 : 1;
    c.stroke();
    c.restore();

    if (wide) {
      c.textAlign = 'left';
      c.fillStyle = breathFocus ? '#a63a52' : '#5e7376';
      c.font = '700 16px ' + FONT;
      c.fillText('呼吸', ix + 10, bRowY + bRowH / 2);
    } else {
      drawGlossBalloon(ix + 11, bRowY + bRowH / 2 - 1, 5.5, true, 1, false);
    }

    const bPitch = iconAreaW / MAX_BREATHS;
    const bRad = Math.min(wide ? 12 : compact ? 5.8 : 8.5, bPitch * 0.42);
    for (let i = 0; i < breathCount; i++) {
      const pop = breathPops[i];
      const sc = reducedMotion ? 1 : pop < 1 ? 0.6 + Math.sin(pop * Math.PI) * 0.55 + pop * 0.4 : 1;
      drawGlossBalloon(
        iconAreaX + bPitch * (i + 0.5),
        bRowY + bRowH / 2 - (wide ? 3 : 1),
        bRad,
        true,
        sc,
        wide
      );
    }
    const bNumScale = reducedMotion ? 1 : 1 + countPopB * 0.25;
    c.save();
    c.translate(ix + iw - (wide ? 12 : 7), bRowY + bRowH / 2);
    c.scale(bNumScale, bNumScale);
    c.textAlign = 'right';
    c.fillStyle = breathFocus ? '#a63a52' : '#5e7376';
    c.font = `700 ${wide ? 26 : compact ? 16 : 20}px ${FONT}`;
    c.fillText(String(breathCount), 0, 1);
    c.restore();

    // Heart row tray
    c.save();
    rrect(ix, hRowY, iw, hRowH, 10);
    c.fillStyle = heartFocus ? '#fff0ee' : '#f5f8f8';
    c.fill();
    c.strokeStyle = heartFocus ? '#e05858' : '#dfeaea';
    c.lineWidth = heartFocus ? 2 : 1;
    c.stroke();
    c.restore();

    if (wide) {
      c.textAlign = 'left';
      c.fillStyle = heartFocus ? '#a62834' : '#5e7376';
      c.font = '700 16px ' + FONT;
      c.fillText('心跳', ix + 10, hRowY + hRowH / 2);
    } else {
      drawGlossHeart(ix + 11, hRowY + hRowH / 2, 11.5, true, 1);
    }

    const perRow = 5;
    const hPitch = iconAreaW / perRow;
    const hSize = Math.min(wide ? 24 : compact ? 13 : 17, hPitch * 0.78);
    for (let i = 0; i < heartCount; i++) {
      const col = i % perRow;
      const row = Math.floor(i / perRow);
      const pop = heartPops[i];
      const sc = reducedMotion ? 1 : pop < 1 ? 0.6 + Math.sin(pop * Math.PI) * 0.55 + pop * 0.4 : 1;
      const hy = hRowY + hRowH * (row === 0 ? 0.31 : 0.71);
      drawGlossHeart(iconAreaX + hPitch * (col + 0.5), hy, hSize, true, sc);
    }
    const hNumScale = reducedMotion ? 1 : 1 + countPopH * 0.25;
    c.save();
    c.translate(ix + iw - (wide ? 12 : 7), hRowY + hRowH / 2);
    c.scale(hNumScale, hNumScale);
    c.textAlign = 'right';
    c.fillStyle = heartFocus ? '#a62834' : '#5e7376';
    c.font = `700 ${wide ? 26 : compact ? 16 : 20}px ${FONT}`;
    c.fillText(String(heartCount), 0, 1);
    c.restore();

    // Comparison section (3 side-by-side rows)
    const cmpTop = hRowY + hRowH + (compact ? 6 : wide ? 12 : 8);
    const cmpH = iy + ih - cmpTop;
    const showCmpHead = !compact && cmpH > 120;
    if (showCmpHead) {
      c.textAlign = 'left';
      c.fillStyle = '#1f555c';
      c.font = '700 15px ' + FONT;
      c.fillText('比較', ix + 2, cmpTop + 9);
    }
    const listTop = showCmpHead ? cmpTop + 22 : cmpTop;
    const listH = iy + ih - listTop;
    const rGap = compact ? 3 : 5;
    const rowH = Math.floor((listH - rGap * 2) / 3);
    const cmpLabelW = wide ? 70 : compact ? 36 : 44;
    const cmpDigitW = wide ? 30 : 22;
    const barX = ix + cmpLabelW + 4;
    const barMaxW = iw - cmpLabelW - cmpDigitW - 10;

    for (let i = 0; i < 3; i++) {
      const ry = listTop + i * (rowH + rGap);
      c.save();
      rrect(ix, ry, iw, rowH, 8);
      c.fillStyle = '#f6f9f9';
      c.fill();
      c.restore();

      const lbl = step === 3
        ? (wide ? `第 ${i + 1} 次` : `第${i + 1}`)
        : (wide ? ACTIVITIES[ACT_ORDER[i]].label : ACTIVITIES[ACT_ORDER[i]].short);
      c.textAlign = 'left';
      c.fillStyle = '#1f3436';
      c.font = '700 15px ' + FONT;
      c.fillText(lbl, ix + (compact ? 4 : 8), ry + rowH / 2 + 0.5);

      const rec = step === 3
        ? results[i] || null
        : results.find((r) => r.activity === ACT_ORDER[i]) || null;

      if (step === 3) {
        const yTop = ry + rowH * 0.28;
        const yBot = ry + rowH * 0.73;
        const bhBar = compact ? 8 : wide ? 12 : 10;

        // Track guides
        c.fillStyle = 'rgba(215,230,232,0.55)';
        rrect(barX, yTop - bhBar / 2, barMaxW, bhBar, 4);
        c.fill();
        rrect(barX, yBot - bhBar / 2, barMaxW, bhBar, 4);
        c.fill();

        if (rec) {
          const bwB = Math.max(8, (rec.breaths / MAX_BREATHS) * barMaxW);
          const bwH = Math.max(8, (rec.beats / MAX_HEARTS) * barMaxW);
          if (wide) {
            const pB = barMaxW / MAX_BREATHS;
            for (let k = 0; k < rec.breaths; k++) {
              drawGlossBalloon(barX + pB * (k + 0.5), yTop, 6.2, true, 1, false);
            }
            const pH = barMaxW / MAX_HEARTS;
            for (let k = 0; k < rec.beats; k++) {
              drawGlossHeart(barX + pH * (k + 0.5), yBot, 12.5, true, 1);
            }
          } else {
            c.fillStyle = '#ec7f95';
            rrect(barX, yTop - bhBar / 2, bwB, bhBar, 4);
            c.fill();
            c.fillStyle = '#e04f5e';
            rrect(barX, yBot - bhBar / 2, bwH, bhBar, 4);
            c.fill();
          }
          c.textAlign = 'right';
          c.font = '700 15px ' + FONT;
          c.fillStyle = '#a63a52';
          c.fillText(String(rec.breaths), ix + iw - (compact ? 4 : 8), yTop + 0.5);
          c.fillStyle = '#a62834';
          c.fillText(String(rec.beats), ix + iw - (compact ? 4 : 8), yBot + 0.5);
        } else {
          c.textAlign = 'right';
          c.font = '700 15px ' + FONT;
          c.fillStyle = '#9aaeb0';
          c.fillText('—', ix + iw - (compact ? 4 : 8), yTop + 0.5);
          c.fillText('—', ix + iw - (compact ? 4 : 8), yBot + 0.5);
        }
      } else {
        const isBreath = step === 1;
        const maxVal = isBreath ? MAX_BREATHS : MAX_HEARTS;
        const val = rec ? (isBreath ? rec.breaths : rec.beats) : 0;
        const barColor = isBreath ? '#ec7f95' : '#e04f5e';
        const barH = Math.min(20, rowH * 0.54);

        if (!wide) {
          c.fillStyle = 'rgba(215,230,232,0.55)';
          rrect(barX, ry + (rowH - barH) / 2, barMaxW, barH, 6);
          c.fill();
        }
        if (rec) {
          if (wide) {
            const pitch = barMaxW / maxVal;
            for (let k = 0; k < val; k++) {
              if (isBreath) {
                drawGlossBalloon(barX + pitch * (k + 0.5), ry + rowH / 2 - 1, Math.min(9.5, pitch * 0.34), true, 1, false);
              } else {
                drawGlossHeart(barX + pitch * (k + 0.5), ry + rowH / 2, Math.min(18, pitch * 0.78), true, 1);
              }
            }
          } else {
            const wFill = Math.max(10, (val / maxVal) * barMaxW);
            c.fillStyle = barColor;
            rrect(barX, ry + (rowH - barH) / 2, wFill, barH, 6);
            c.fill();
          }
          c.textAlign = 'right';
          c.fillStyle = isBreath ? '#a63a52' : '#a62834';
          c.font = `700 ${wide ? 18 : 15}px ${FONT}`;
          c.fillText(String(val), ix + iw - (compact ? 4 : 8), ry + rowH / 2 + 0.5);
        } else {
          c.textAlign = 'right';
          c.fillStyle = '#9aaeb0';
          c.font = '700 15px ' + FONT;
          c.fillText('—', ix + iw - (compact ? 4 : 8), ry + rowH / 2 + 0.5);
        }
      }
    }
  }

  function drawLegend(leftW) {
    const x = narrow ? 8 : 14;
    const y = narrow ? 8 : 12;
    const h = 26;
    const w = narrow ? 124 : 142;
    c.save();
    rrect(x, y, w, h, 13);
    c.fillStyle = 'rgba(255,255,255,0.88)';
    c.fill();
    c.strokeStyle = '#d7e6e8';
    c.lineWidth = 1.2;
    c.stroke();

    c.textBaseline = 'middle';
    c.textAlign = 'left';
    c.font = '700 15px ' + FONT;

    c.fillStyle = '#ec7f95';
    c.beginPath();
    c.arc(x + 14, y + h / 2, 5.5, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#1f3436';
    c.fillText('肺', x + 24, y + h / 2 + 0.5);

    drawGlossHeart(x + (narrow ? 62 : 68), y + h / 2, 12, true, 1);
    c.fillStyle = '#1f3436';
    c.fillText('心臟', x + (narrow ? 72 : 79), y + h / 2 + 0.5);
    c.restore();
  }

  function drawSparkles() {
    if (reducedMotion || sparkles.length === 0) return;
    c.save();
    sparkles.forEach((sp) => {
      const a = Math.max(0, 1 - sp.life / sp.maxLife);
      c.globalAlpha = a;
      c.fillStyle = sp.color;
      c.translate(sp.x, sp.y);
      c.beginPath();
      for (let i = 0; i < 4; i++) {
        const ang = (Math.PI / 2) * i;
        c.lineTo(Math.cos(ang) * sp.r, Math.sin(ang) * sp.r);
        c.lineTo(Math.cos(ang + Math.PI / 4) * (sp.r * 0.35), Math.sin(ang + Math.PI / 4) * (sp.r * 0.35));
      }
      c.closePath();
      c.fill();
      c.setTransform(Math.min(2, window.devicePixelRatio || 1), 0, 0, Math.min(2, window.devicePixelRatio || 1), 0, 0);
    });
    c.restore();
  }

  function draw() {
    if (destroyed) return;
    const leftW = Math.round(canvasW * (narrow ? 0.44 : 0.45));
    drawBackground(leftW);

    const act = ACTIVITIES[activity];
    const bCycle = isPoster ? 0.5 : running ? sandElapsed * act.breathHz : idleBreathClock;
    const hCycle = isPoster ? 0.5 : running ? sandElapsed * act.heartHz : idleHeartClock;

    const lungAmt = isPoster ? 0.92 : 0.5 - 0.5 * Math.cos(2 * Math.PI * (bCycle % 1));
    const hp = hCycle % 1;
    const lub = Math.exp(-Math.pow((hp - 0.5) / 0.09, 2));
    const dub = 0.45 * Math.exp(-Math.pow((hp - 0.68) / 0.07, 2));
    const heartAmt = isPoster ? 0.9 : Math.min(1, lub + dub);

    const footY = canvasH - (narrow ? 28 : 42);
    const s = Math.min(1.92, (leftW - 14) / 118, (canvasH - (narrow ? 72 : 92)) / 176);
    const chairX = leftW * 0.49;
    const matX = leftW * 0.51;
    const isSeated = step === 3 ? step3Seated : activity === 'rest';
    const graceX = chairX + (matX - chairX) * poseX;

    drawMat(matX, footY, s);
    if (isSeated || poseX < 0.85) {
      drawChair(chairX, footY - 2 * s, s * 0.96);
    }

    const breathFocus = step === 1 || step === 3;
    const heartFocus = step === 2 || step === 3;
    drawGrace(graceX, footY, s, lungAmt, heartAmt, breathFocus, heartFocus);
    drawLegend(leftW);

    const bx = leftW + (narrow ? 4 : 8);
    const by = narrow ? 8 : 14;
    const bw = canvasW - bx - (narrow ? 8 : 14);
    const bh = canvasH - by * 2;
    drawCountingBoard(bx, by, bw, bh, breathFocus, heartFocus);

    drawSparkles();
  }

  function tick(rawDt) {
    if (destroyed) return;
    if (isPoster) return;
    const dt = Math.min(Math.max(Number(rawDt) || 0, 0), 0.1) * speedMult;
    const realDt = Math.min(Math.max(Number(rawDt) || 0, 0), 0.1);
    worldTime += realDt;
    puffTime += realDt;

    // Natural blinking
    blinkTimer -= realDt;
    if (blinkTimer <= 0) {
      blinkAmt = 1;
      blinkTimer = 2.6 + Math.random() * 2.2;
    } else {
      blinkAmt = Math.max(0, blinkAmt - realDt * 6.5);
    }

    // Smoothly shift Grace between chair (0) and mat (1)
    const targetPoseX = step === 3 ? (step3Seated ? 0 : 1) : activity === 'rest' ? 0 : 1;
    poseX += (targetPoseX - poseX) * Math.min(1, realDt * 8);

    // Pop decay
    for (let i = 0; i < MAX_BREATHS; i++) {
      if (breathPops[i] < 1) breathPops[i] = Math.min(1, breathPops[i] + realDt * 3.8);
    }
    for (let i = 0; i < MAX_HEARTS; i++) {
      if (heartPops[i] < 1) heartPops[i] = Math.min(1, heartPops[i] + realDt * 4.5);
    }
    breathPulseFlash = Math.max(0, breathPulseFlash - realDt * 3.2);
    heartPulseFlash = Math.max(0, heartPulseFlash - realDt * 4.2);
    countPopB = Math.max(0, countPopB - realDt * 4.5);
    countPopH = Math.max(0, countPopH - realDt * 4.5);

    // Sparkles
    if (sparkles.length > 0) {
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.life += realDt;
        sp.x += sp.vx * realDt;
        sp.y += sp.vy * realDt;
        sp.vy += 45 * realDt;
        if (sp.life >= sp.maxLife) sparkles.splice(i, 1);
      }
    }

    const act = ACTIVITIES[activity];

    if (pauseTimer > 0) {
      pauseTimer -= dt;
      idleBreathClock += realDt * act.breathHz;
      idleHeartClock += realDt * act.heartHz;
      if (pauseTimer <= 0 && queue.length > 0) {
        const nextAct = queue.shift();
        if (queueMode === 'cooldown') coolStage += 1;
        startSingleActivity(nextAct, { keepQueue: true });
      }
    } else if (running) {
      if (flipTimer > 0) flipTimer = Math.max(0, flipTimer - realDt);
      sandElapsed = Math.min(SAND_SEC, sandElapsed + dt);

      const nextB = Math.floor(sandElapsed * act.breathHz + 0.5);
      if (nextB > breathCount) {
        const playIt = nextB - breathCount <= 2;
        for (let i = breathCount; i < Math.min(MAX_BREATHS, nextB); i++) {
          breathPops[i] = 0;
        }
        breathCount = nextB;
        breathPulseFlash = 1;
        countPopB = 1;
        if (playIt && (step === 1 || step === 3)) playBreath();
      }

      const nextH = Math.floor(sandElapsed * act.heartHz + 0.5);
      if (nextH > heartCount) {
        const playIt = nextH - heartCount <= 2;
        for (let i = heartCount; i < Math.min(MAX_HEARTS, nextH); i++) {
          heartPops[i] = 0;
        }
        heartCount = nextH;
        heartPulseFlash = 1;
        countPopH = 1;
        if (playIt && (step === 2 || step === 3)) playHeartbeat();
      }

      if (sandElapsed >= SAND_SEC) {
        finishSandglass();
      }
    } else {
      idleBreathClock += realDt * act.breathHz;
      idleHeartClock += realDt * act.heartHz;
    }

    draw();
  }

  // Test hook required by contract
  const hook = {
    setStep(n) {
      switchStep(n, true);
    },
    setParam(key, value) {
      if (key === 'guess') {
        guess = value;
        if (phase === 'guess') phase = 'try';
      } else if (key === 'activity' && ACTIVITIES[value]) {
        activity = value;
        if (step === 3 && value === 'rest') step3Seated = true;
      } else if (key === 'phase' && (value === 'guess' || value === 'try' || value === 'done')) {
        phase = value;
      } else if (key === 'speed') {
        const v = Number(value);
        if (Number.isFinite(v) && v > 0) speedMult = Math.min(20, v);
      } else if (key === 'muted') {
        if (Boolean(value) !== isMuted()) toggleMute();
      }
      updateUI();
      draw();
    },
    run() {
      if (phase === 'guess') phase = 'try';
      if (step === 3) startCooldown();
      else startDemo();
    },
    state() {
      return {
        step,
        phase,
        activity,
        breathCount,
        heartCount,
        results: results.map((r) => ({ activity: r.activity, breaths: r.breaths, beats: r.beats })),
      };
    },
  };
  (window.__labs ||= {})[LAB_ID] = hook;

  function reset() {
    stopRun();
    Object.keys(savedSteps).forEach((k) => delete savedSteps[k]);
    resetCurrentStepState(1);
    updateUI();
    draw();
  }

  function destroy() {
    destroyed = true;
    stopRun();
    ro.disconnect();
    if (typeof unsubTick === 'function') unsubTick();
    if (window.__labs && window.__labs[LAB_ID] === hook) {
      delete window.__labs[LAB_ID];
    }
    if (localAc && typeof localAc.close === 'function') {
      localAc.close().catch(() => {});
      localAc = null;
    }
  }

  // Initial state (poster vs normal)
  syncMuteUI();
  if (isPoster) {
    step = 1;
    phase = 'done';
    guess = 'fast';
    activity = 'gym';
    breathCount = 6;
    heartCount = 10;
    results = ACT_ORDER.map((id) => ({
      activity: id,
      breaths: Math.floor(SAND_SEC * ACTIVITIES[id].breathHz + 0.5),
      beats: Math.floor(SAND_SEC * ACTIVITIES[id].heartHz + 0.5),
    }));
    poseX = 1;
    spawnSparkles();
    sparkles.forEach((sp) => { sp.life = sp.maxLife * 0.2; });
  }
  updateUI();
  resize();

  if (typeof ctx.onTick === 'function' && !isPoster) {
    unsubTick = ctx.onTick(tick);
  }

  return { reset, destroy };
}
