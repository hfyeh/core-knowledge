export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-topbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1;min-width:0}.lab .ck-ui-tab{flex:1;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab .ck-ui-icon{min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}.lab-stage{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-panels{display:grid;grid-template-columns:1.15fr 1fr;gap:10px;margin-bottom:10px}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;gap:10px}.lab-msg-title{font-size:16px;font-weight:700;color:var(--primary);margin:0}.lab-msg-body{font-size:15px;line-height:1.55;margin:0}.lab-quote{font-size:14px;line-height:1.5;color:var(--primary);background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;padding:8px 10px;margin:0}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-choice{flex:1 1 auto;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}.lab-slider-wrap{display:flex;flex-direction:column;gap:6px}.lab-slider-head{display:flex;justify-content:space-between;align-items:center;font-size:15px;font-weight:700}.lab-mag-pill{background:var(--primary-soft);color:var(--primary);padding:2px 10px;border-radius:999px;font-size:14px}.lab-slider{width:100%;height:28px;accent-color:var(--primary);cursor:pointer}.lab-ticks{display:flex;justify-content:space-between;font-size:13px;color:var(--muted);padding:0 4px}.lab-actions{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-op,.lab .ck-ui-sec{width:100%;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab-compare-wrap{display:flex;flex-direction:column;gap:6px}.lab-sublabel{font-size:13px;color:var(--muted);font-weight:600}.lab-log-title{font-size:14px;font-weight:700;color:var(--muted);margin:4px 0 0}.lab-table{width:100%;border-collapse:collapse;font-size:14px}.lab-table th,.lab-table td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--border)}.lab-table th{color:var(--muted);font-weight:700;background:var(--bg)}.lab-status-ok{color:#1f6e43;font-weight:700}.lab-status-spill{color:#b26a00;font-weight:700}.lab-status-fall{color:#b42318;font-weight:700}.lab .ck-ui-nav{display:flex;justify-content:flex-end;align-items:center;gap:10px;width:100%;margin-top:4px}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab-hidden{display:none !important}@media (max-width:559px){.lab-panels{grid-template-columns:1fr}}@media (max-width:520px){.lab{padding:8px}.lab .ck-ui-tabs{gap:4px}.lab .ck-ui-tab{font-size:12px}}";
export const html = "<div class=\"lab\"><div class=\"lab-topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 規模大小</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 斜撐架</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 底部隔震</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"地震搖搖桌互動模擬畫面\"></canvas></div><div class=\"lab-panels\"><div class=\"lab-card\" data-msg-card><p class=\"lab-msg-title\" data-msg-title></p><p class=\"lab-msg-body\" data-msg-body></p><div class=\"lab-choices\" data-guess-box></div><p class=\"lab-quote lab-hidden\" data-quote-box></p></div><div class=\"lab-card\" data-ctrl-card><div data-op-area class=\"lab-hidden\"><div class=\"lab-slider-wrap\" data-slider-wrap><div class=\"lab-slider-head\"><span>地震規模</span><span class=\"lab-mag-pill\" data-mag-label>規模 3</span></div><input type=\"range\" class=\"lab-slider\" data-mag-slider min=\"3\" max=\"7\" step=\"1\" value=\"3\" aria-label=\"地震規模\"><div class=\"lab-ticks\"><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span></div></div><div class=\"lab-compare-wrap lab-hidden\" data-focus-wrap><span class=\"lab-sublabel\">點選要比較的房子</span><div class=\"lab-choices\" data-focus-choices></div></div><div class=\"lab-actions\" style=\"margin-top:8px;\"><button type=\"button\" class=\"ck-ui-op\" data-btn-shake>開始搖晃 5 秒</button><button type=\"button\" class=\"ck-ui-sec\" data-btn-reset>再試一次</button></div></div><div data-log-wrap class=\"lab-hidden\"><p class=\"lab-log-title\">搖晃紀錄（最近 6 次）</p><table class=\"lab-table\"><thead><tr><th>規模</th><th>房子</th><th>結果</th></tr></thead><tbody data-log-body></tbody></table></div></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-btn-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-btn-next>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const signal = ctx.signal;
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const stage = root.querySelector('.lab-stage');

  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const msgTitle = root.querySelector('[data-msg-title]');
  const msgBody = root.querySelector('[data-msg-body]');
  const guessBox = root.querySelector('[data-guess-box]');
  const quoteBox = root.querySelector('[data-quote-box]');

  const opArea = root.querySelector('[data-op-area]');
  const sliderWrap = root.querySelector('[data-slider-wrap]');
  const magSlider = root.querySelector('[data-mag-slider]');
  const magLabel = root.querySelector('[data-mag-label]');
  const focusWrap = root.querySelector('[data-focus-wrap]');
  const focusChoices = root.querySelector('[data-focus-choices]');
  const btnShake = root.querySelector('[data-btn-shake]');
  const btnReset = root.querySelector('[data-btn-reset]');
  const logWrap = root.querySelector('[data-log-wrap]');
  const logBody = root.querySelector('[data-log-body]');
  const btnPrev = root.querySelector('[data-btn-prev]');
  const btnNext = root.querySelector('[data-btn-next]');

  // Building transmission factors: plain=1.0, brace=0.45, isolate=0.15
  const BUILDING_META = {
    plain: { label: '普通房子', factor: 1.0, iso: false, color: '#f7d59c', trim: '#c98842' },
    brace: { label: '加斜撐架', factor: 0.45, iso: false, color: '#cfe7d8', trim: '#3d7a5d' },
    isolate: { label: '加底部隔震', factor: 0.15, iso: true, color: '#d5e6f7', trim: '#3a6ea5' }
  };

  // Ground shake intensity per magnitude:
  // Mag 3 -> plain=1.0 (穩)
  // Mag 6 -> plain=6.2 (水灑了), brace=2.79 (穩), isolate=0.93 (穩)
  // Mag 7 -> plain=13.5 (倒了), brace=6.08 (水灑了), isolate=2.03 (穩)
  const GROUND_SHAKE = { 3: 1.0, 4: 1.8, 5: 3.4, 6: 6.2, 7: 13.5 };
  const TABLE_VIS_AMP = { 3: 4, 4: 7.5, 5: 13, 6: 20, 7: 28 };
  const SPILL_LIMIT = 3.0;
  const FALL_LIMIT = 9.0;
  const SWAY_PX_SCALE = 4.6;
  const SHAKE_DURATION = 5.0;

  const STEPS = {
    1: {
      types: ['plain'],
      defaultMag: 3,
      lockMag: false,
      question: '先猜猜看：規模 3 和規模 6，哪一次房子搖得比較厲害？',
      choices: ['規模 3', '規模 6'],
      correctChoice: 1,
      resultText: '規模越大，地面晃得越大，房子也搖得越厲害。',
      quote: '課本說：「規模 3 的地震所產生的震波，是規模 2 地震的十倍大。」'
    },
    2: {
      types: ['plain', 'brace'],
      defaultMag: 6,
      lockMag: true,
      question: '先猜猜看：規模 6 時，加了斜撐架的房子會怎樣？',
      choices: ['搖得比較少', '搖得一樣'],
      correctChoice: 0,
      resultText: '斜撐架把搖晃分散到整棟樓，房子比較穩。',
      quote: '課本說：「支撐架可以更均勻地將震動傳導分散到整棟建築物中。」'
    },
    3: {
      types: ['plain', 'brace', 'isolate'],
      defaultMag: 7,
      lockMag: false,
      question: '先猜猜看：規模 7 時，哪一棟房子最穩？',
      choices: ['普通房子', '加斜撐架', '加底部隔震'],
      correctChoice: 2,
      resultText: '底部隔震讓房子不跟著地面一起猛搖。',
      quote: '課本說：「建築底部的微型結構可以在擺動或滾動時，不將過多晃動傳遞到建築物的其他部分。」'
    }
  };

  let cssW = 640;
  let cssH = 360;
  let dpr = 1;

  let step = 1;
  let phase = 'guess';
  let guessIndex = null;
  let magnitude = 3;
  let focusType = 'all';
  let shaking = false;
  let shakeTime = 0;
  let tableX = 0;
  let ambientTime = 0;
  let triedMagsStep1 = new Set();
  let logs = [];
  let buildings = [];
  let droplets = [];
  let dust = [];
  let pops = [];

  let rumbleOsc = null;
  let rumbleGain = null;

  function playTone(freq, dur, type = 'sine', vol = 0.08) {
    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled) return;
    try {
      if (ac.state === 'suspended') ac.resume();
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur);
    } catch (_) {}
  }

  function startRumble(mag) {
    stopRumble();
    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled || reducedMotion) return;
    try {
      if (ac.state === 'suspended') ac.resume();
      const now = ac.currentTime;
      rumbleOsc = ac.createOscillator();
      rumbleGain = ac.createGain();
      rumbleOsc.type = 'triangle';
      rumbleOsc.frequency.setValueAtTime(36 + mag * 4, now);
      const level = 0.02 + (mag - 3) * 0.022;
      rumbleGain.gain.setValueAtTime(0.001, now);
      rumbleGain.gain.linearRampToValueAtTime(level, now + 0.15);
      rumbleOsc.connect(rumbleGain);
      rumbleGain.connect(ac.destination);
      rumbleOsc.start(now);
    } catch (_) {}
  }

  function stopRumble() {
    if (rumbleOsc) {
      try { rumbleOsc.stop(); rumbleOsc.disconnect(); } catch (_) {}
      rumbleOsc = null;
    }
    if (rumbleGain) {
      try { rumbleGain.disconnect(); } catch (_) {}
      rumbleGain = null;
    }
  }

  function createBuilding(type) {
    return {
      type,
      baseX: 0,
      storyX: [0, 0, 0, 0, 0],
      roofShake: 0,
      liveShake: 0,
      sway: 0,
      spilled: false,
      fallen: false,
      cupTilt: 0,
      fallAngle: 0,
      fallDir: 1
    };
  }

  function resetBuildings() {
    buildings = STEPS[step].types.map(createBuilding);
    tableX = 0;
    shakeTime = 0;
    shaking = false;
    droplets = [];
    dust = [];
    pops = [];
    stopRumble();
  }

  function initStep(n, preserveLogs = true) {
    step = n;
    const cfg = STEPS[step];
    magnitude = cfg.defaultMag;
    guessIndex = null;
    focusType = 'all';
    phase = 'guess';
    if (!preserveLogs) {
      logs = [];
      triedMagsStep1 = new Set();
    }
    resetBuildings();
    syncUI();
  }

  function spawnSplash(wx, wy, dir) {
    playTone(540, 0.18, 'sine', 0.06);
    if (reducedMotion) return;
    for (let i = 0; i < 10; i++) {
      droplets.push({
        x: wx + (Math.random() - 0.5) * 12,
        y: wy,
        vx: dir * (32 + Math.random() * 50) + (Math.random() - 0.5) * 26,
        vy: -45 - Math.random() * 60,
        life: 0.75 + Math.random() * 0.3
      });
    }
    pops.push({ text: '嘩啦！', x: wx, y: wy - 16, color: '#1d70b8', life: 0.9 });
  }

  function spawnCollapse(wx, wy, dir) {
    playTone(95, 0.35, 'sawtooth', 0.11);
    if (reducedMotion) return;
    for (let i = 0; i < 14; i++) {
      dust.push({
        x: wx + (Math.random() - 0.5) * 44,
        y: wy - Math.random() * 55,
        vx: (Math.random() - 0.5) * 65 + dir * 20,
        vy: -18 - Math.random() * 40,
        r: 4 + Math.random() * 6,
        life: 0.85 + Math.random() * 0.35
      });
    }
    pops.push({ text: '轟隆！', x: wx, y: wy - 72, color: '#b42318', life: 1.0 });
  }

  function stepPhysics(dt) {
    let env = 0;
    let wave = 0;

    if (shaking) {
      shakeTime += dt;
      // Smooth ramp-up and ramp-down envelope over 5 seconds
      const rampIn = Math.min(1, shakeTime / 0.45);
      const rampOut = Math.min(1, Math.max(0, SHAKE_DURATION - shakeTime) / 0.5);
      env = Math.sin(rampIn * Math.PI * 0.5) * Math.sin(rampOut * Math.PI * 0.5);

      const w1 = 2 * Math.PI * 2.4;
      const w2 = 2 * Math.PI * 3.8;
      wave = 0.8 * Math.sin(w1 * shakeTime) + 0.2 * Math.sin(w2 * shakeTime);
      tableX = TABLE_VIS_AMP[magnitude] * env * wave;

      if (shakeTime >= SHAKE_DURATION) {
        finishShake();
      }
    } else {
      tableX *= Math.pow(0.04, dt);
    }

    const layout = getSceneLayout();
    const gShake = GROUND_SHAKE[magnitude];

    for (let bi = 0; bi < buildings.length; bi++) {
      const b = buildings[bi];
      const meta = BUILDING_META[b.type];
      const anchorX = layout.centers[bi];
      const targetRoofShake = gShake * meta.factor;

      if (b.fallen) {
        // Collapse flat onto the platform
        b.fallAngle += (b.fallDir * 1.28 - b.fallAngle) * Math.min(1, dt * 6.5);
        b.cupTilt += (b.fallDir * 1.4 - b.cupTilt) * Math.min(1, dt * 8);
        b.liveShake = Math.max(b.liveShake * 0.96, targetRoofShake);
        continue;
      }

      if (shaking) {
        const currentRoof = targetRoofShake * env;
        if (currentRoof > b.roofShake) b.roofShake = currentRoof;
        b.liveShake = currentRoof;
        const currentSwayPx = currentRoof * SWAY_PX_SCALE;
        if (currentSwayPx > b.sway) b.sway = currentSwayPx;

        // Trigger water spill once shake crosses 3
        if (!b.spilled && b.roofShake >= SPILL_LIMIT) {
          b.spilled = true;
          const dir = wave >= 0 ? 1 : -1;
          spawnSplash(anchorX + b.storyX[4], layout.tableTop - layout.bHeight - 8, dir);
        }

        // Trigger collapse once shake crosses 9
        if (!b.fallen && b.roofShake > FALL_LIMIT) {
          b.fallen = true;
          b.fallDir = wave >= 0 ? 1 : -1;
          spawnCollapse(anchorX + b.storyX[2], layout.tableTop, b.fallDir);
        }
      } else {
        b.liveShake *= Math.pow(0.06, dt);
      }

      if (b.spilled) {
        b.cupTilt += (1.35 - b.cupTilt) * Math.min(1, dt * 8);
      }

      // Compute visual horizontal offsets per story:
      // - Isolated building: base rollers follow tableX, while superstructure moves only 0.15x of tableX
      // - Plain / Braced buildings: base sits on tableX, upper floors shear proportional to roofShake
      const shearWave = shaking ? Math.sin(2 * Math.PI * 2.4 * shakeTime - 0.35) * env : 0;
      const topShearPx = Math.min(layout.bWidth * 0.48, targetRoofShake * 1.9) * shearWave;

      if (meta.iso) {
        // Base moves with ground; upper floors stay nearly upright (0.15x ground motion)
        b.baseX = tableX;
        const upperMotion = tableX * meta.factor;
        for (let f = 0; f < 5; f++) {
          const frac = (f + 1) / 5;
          b.storyX[f] = upperMotion + topShearPx * frac * 0.45;
        }
      } else {
        b.baseX = tableX;
        for (let f = 0; f < 5; f++) {
          const frac = (f + 1) / 5;
          // Slight whip curve toward upper floors
          const curve = Math.pow(frac, 1.15);
          b.storyX[f] = b.baseX + topShearPx * curve;
        }
      }
    }

    // Update particles
    for (let i = droplets.length - 1; i >= 0; i--) {
      const p = droplets[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 240 * dt;
      p.life -= dt;
      if (p.life <= 0) droplets.splice(i, 1);
    }
    for (let i = dust.length - 1; i >= 0; i--) {
      const p = dust[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += 8 * dt;
      p.life -= dt;
      if (p.life <= 0) dust.splice(i, 1);
    }
    for (let i = pops.length - 1; i >= 0; i--) {
      const p = pops[i];
      p.y -= 18 * dt;
      p.life -= dt;
      if (p.life <= 0) pops.splice(i, 1);
    }
  }

  function startShake() {
    if (phase === 'guess') return;
    resetBuildings();
    shaking = true;
    phase = 'shaking';
    startRumble(magnitude);
    syncUI();
  }

  function finishShake() {
    shaking = false;
    tableX = 0;
    stopRumble();
    phase = 'done';
    if (step === 1) {
      triedMagsStep1.add(magnitude);
    }
    for (const b of buildings) {
      const status = b.fallen ? '倒了' : (b.spilled ? '水灑了' : '穩');
      logs.unshift({
        mag: `規模 ${magnitude}`,
        house: BUILDING_META[b.type].label,
        status
      });
    }
    if (logs.length > 6) logs.length = 6;
    playTone(440, 0.14, 'sine', 0.05);
    syncUI();
  }

  function handleGuess(idx) {
    guessIndex = idx;
    const isRight = idx === STEPS[step].correctChoice;
    playTone(isRight ? 660 : 330, 0.15, 'sine', 0.06);
    if (phase === 'guess') {
      phase = 'ready';
    }
    syncUI();
  }

  function syncUI() {
    const cfg = STEPS[step];
    tabs.forEach(tab => {
      const s = Number(tab.dataset.step);
      const active = s === step;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    muteBtn.textContent = (ctx.audio && ctx.audio.enabled) ? '🔊' : '🔇';

    const stepTitles = {
      1: '步驟 ① 地震越大，搖得越厲害',
      2: '步驟 ② 斜撐架的保護力',
      3: '步驟 ③ 底部隔震的秘密'
    };
    msgTitle.textContent = stepTitles[step];

    guessBox.innerHTML = '';
    cfg.choices.forEach((label, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (guessIndex === idx ? ' is-selected' : '');
      btn.textContent = label;
      btn.addEventListener('click', () => handleGuess(idx), { signal });
      guessBox.appendChild(btn);
    });

    if (phase === 'guess') {
      msgBody.textContent = cfg.question;
      quoteBox.classList.add('lab-hidden');
      opArea.classList.add('lab-hidden');
    } else if (phase === 'ready') {
      const isRight = guessIndex === cfg.correctChoice;
      const prefix = isRight ? '你猜對了！' : '好想法，我們來測測看！';
      if (step === 1) {
        msgBody.textContent = `${prefix}調滑桿選規模，按「開始搖晃 5 秒」試試看。`;
      } else if (step === 2) {
        msgBody.textContent = `${prefix}按「開始搖晃 5 秒」，觀察兩棟房子有什麼不同。`;
      } else {
        msgBody.textContent = `${prefix}按「開始搖晃 5 秒」，比較三棟房子的搖晃程度。`;
      }
      quoteBox.classList.add('lab-hidden');
      opArea.classList.remove('lab-hidden');
    } else if (phase === 'shaking') {
      msgBody.textContent = `地震搖晃中（規模 ${magnitude}）……注意看屋頂水杯和搖晃條！`;
      quoteBox.classList.add('lab-hidden');
      opArea.classList.remove('lab-hidden');
    } else if (phase === 'done') {
      const isRight = guessIndex === cfg.correctChoice;
      const prefix = isRight ? '猜對了！' : '看看結果：';
      if (step === 1 && triedMagsStep1.size < 2) {
        msgBody.textContent = `規模 ${magnitude} 測完了！再調滑桿試另一種規模比比看（已試 ${triedMagsStep1.size}/2 種）。`;
        quoteBox.classList.add('lab-hidden');
      } else {
        msgBody.textContent = `${prefix}${cfg.resultText}`;
        quoteBox.textContent = cfg.quote;
        quoteBox.classList.remove('lab-hidden');
      }
      opArea.classList.remove('lab-hidden');
    }

    magSlider.value = String(magnitude);
    magLabel.textContent = `規模 ${magnitude}`;
    if (cfg.lockMag) {
      sliderWrap.classList.add('lab-hidden');
    } else {
      sliderWrap.classList.remove('lab-hidden');
      magSlider.disabled = shaking;
    }

    if (step >= 2 && phase !== 'guess') {
      focusWrap.classList.remove('lab-hidden');
      focusChoices.innerHTML = '';
      const opts = [{ id: 'all', label: '全部比較' }].concat(
        cfg.types.map(t => ({ id: t, label: BUILDING_META[t].label }))
      );
      opts.forEach(o => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (focusType === o.id ? ' is-selected' : '');
        b.textContent = o.label;
        b.addEventListener('click', () => { focusType = o.id; syncUI(); }, { signal });
        focusChoices.appendChild(b);
      });
    } else {
      focusWrap.classList.add('lab-hidden');
    }

    btnShake.disabled = shaking;
    btnShake.classList.toggle('is-on', shaking);
    btnReset.disabled = shaking || phase === 'ready';

    if (logs.length > 0) {
      logWrap.classList.remove('lab-hidden');
      logBody.innerHTML = '';
      logs.forEach(item => {
        const tr = document.createElement('tr');
        const cls = item.status === '穩' ? 'lab-status-ok' : (item.status === '水灑了' ? 'lab-status-spill' : 'lab-status-fall');
        tr.innerHTML = `<td>${item.mag}</td><td>${item.house}</td><td class="${cls}">${item.status}</td>`;
        logBody.appendChild(tr);
      });
    } else {
      logWrap.classList.add('lab-hidden');
    }

    btnPrev.disabled = step === 1 || shaking;
    let canNext = false;
    if (!shaking) {
      if (step === 1) canNext = triedMagsStep1.size >= 2;
      else if (step === 2) canNext = phase === 'done';
      else canNext = false;
    }
    btnNext.disabled = !canNext;
    btnNext.classList.toggle('lab-hidden', step === 3);
  }

  function getSceneLayout() {
    const compact = cssW < 460;
    const tableW = Math.min(cssW - 20, cssW * 0.93);
    const tableH = compact ? 18 : 22;
    // Leave generous bottom area so building nameplates and seismic wave symbols never clip
    const bottomArea = compact ? 74 : 84;
    const tableTop = cssH - bottomArea;
    const count = buildings.length;
    const maxW = compact ? 72 : 96;
    const bWidth = Math.min(maxW, Math.floor((tableW - 20) / Math.max(count, 2.25)));
    const topMargin = compact ? 56 : 66;
    const bHeight = Math.min(compact ? 116 : 156, Math.max(92, tableTop - topMargin));
    const centers = [];
    if (count === 1) {
      centers.push(cssW * 0.5);
    } else {
      const span = tableW - bWidth - (compact ? 18 : 40);
      for (let i = 0; i < count; i++) {
        centers.push(cssW * 0.5 - span * 0.5 + (span * i) / (count - 1));
      }
    }
    return { compact, tableW, tableH, tableTop, bWidth, bHeight, centers };
  }

  function roundRect(x, y, w, h, r) {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawScene() {
    const L = getSceneLayout();
    const fontBase = L.compact ? 13 : 14;

    // 1. Sky gradient
    const sky = g.createLinearGradient(0, 0, 0, L.tableTop);
    sky.addColorStop(0, '#d7eef7');
    sky.addColorStop(1, '#f4f9fa');
    g.fillStyle = sky;
    g.fillRect(0, 0, cssW, cssH);

    // Drifting clouds
    const drift = reducedMotion ? 0 : (ambientTime * 8) % (cssW + 140);
    g.fillStyle = 'rgba(255,255,255,0.85)';
    for (let c = 0; c < 2; c++) {
      const cx = ((c * cssW * 0.55 + drift) % (cssW + 120)) - 60;
      const cy = 24 + c * 20;
      g.beginPath();
      g.arc(cx, cy, 14, 0, Math.PI * 2);
      g.arc(cx + 15, cy - 4, 18, 0, Math.PI * 2);
      g.arc(cx + 31, cy, 14, 0, Math.PI * 2);
      g.fill();
    }

    // Distant hills
    g.fillStyle = '#cde3d6';
    g.beginPath();
    g.moveTo(0, L.tableTop);
    g.quadraticCurveTo(cssW * 0.25, L.tableTop - 44, cssW * 0.55, L.tableTop - 14);
    g.quadraticCurveTo(cssW * 0.82, L.tableTop - 48, cssW, L.tableTop - 18);
    g.lineTo(cssW, L.tableTop);
    g.closePath();
    g.fill();

    // Underground soil layer
    const earthGrad = g.createLinearGradient(0, L.tableTop, 0, cssH);
    earthGrad.addColorStop(0, '#c69c72');
    earthGrad.addColorStop(0.45, '#a87b51');
    earthGrad.addColorStop(1, '#7e5836');
    g.fillStyle = earthGrad;
    g.fillRect(0, L.tableTop, cssW, cssH - L.tableTop);

    // 2. Shake Table Platform
    const tx = cssW * 0.5 - L.tableW * 0.5 + tableX;
    const ty = L.tableTop;
    g.fillStyle = '#4a5d61';
    g.fillRect(cssW * 0.5 - L.tableW * 0.42, ty + L.tableH, L.tableW * 0.84, 5);
    const platGrad = g.createLinearGradient(0, ty, 0, ty + L.tableH);
    platGrad.addColorStop(0, '#627c82');
    platGrad.addColorStop(1, '#3b4e52');
    g.fillStyle = platGrad;
    roundRect(tx, ty, L.tableW, L.tableH, 6);
    g.fill();
    g.strokeStyle = '#253336';
    g.lineWidth = 1.5;
    g.stroke();

    // Seismic wave symbols cleanly at the bottom below the nameplates
    const waveY = cssH - (L.compact ? 11 : 13);
    const waveAmp = shaking ? (2.5 + (magnitude - 3) * 1.1) : 1.8;
    const wavePhase = ambientTime * (shaking ? 16 : 2.5);
    g.strokeStyle = shaking ? '#ffd166' : 'rgba(255,255,255,0.65)';
    g.lineWidth = shaking ? 2.6 : 1.8;
    for (let w = -1; w <= 1; w++) {
      const wx0 = cssW * 0.5 + w * (L.tableW * 0.3) - 22;
      g.beginPath();
      for (let px = 0; px <= 44; px += 4) {
        const py = waveY + Math.sin(px * 0.25 + wavePhase + w) * waveAmp;
        if (px === 0) g.moveTo(wx0 + px, py);
        else g.lineTo(wx0 + px, py);
      }
      g.stroke();
    }

    // 3. Top-right Magnitude Signboard
    const signW = L.compact ? 88 : 108;
    const signH = L.compact ? 46 : 54;
    const signX = cssW - signW - 8;
    const signY = 8;
    g.fillStyle = 'rgba(255,255,255,0.94)';
    roundRect(signX, signY, signW, signH, 10);
    g.fill();
    g.strokeStyle = magnitude >= 6 ? '#d9483b' : '#1f555c';
    g.lineWidth = 2;
    g.stroke();

    g.fillStyle = '#5e7376';
    g.font = `700 13px system-ui, sans-serif`;
    g.textAlign = 'center';
    g.fillText('地震規模', signX + signW * 0.5, signY + 17);

    g.fillStyle = magnitude >= 6 ? '#b42318' : '#1f555c';
    g.font = `800 ${L.compact ? 18 : 21}px system-ui, sans-serif`;
    g.fillText(`規模 ${magnitude}`, signX + signW * 0.5, signY + (L.compact ? 38 : 44));

    // 4. Buildings
    const floorH = L.bHeight / 5;
    buildings.forEach((b, bi) => {
      const meta = BUILDING_META[b.type];
      const cx = L.centers[bi];
      const dimmed = focusType !== 'all' && focusType !== b.type;

      g.save();
      if (dimmed) g.globalAlpha = 0.42;

      // Sway meter bar above building (reflects roofShake relative to 11.0 max scale)
      const meterW = Math.min(L.bWidth, 72);
      const meterH = 8;
      const meterX = cx - meterW * 0.5;
      const meterY = Math.max(22, ty - L.bHeight - (L.compact ? 26 : 32));
      g.fillStyle = '#26383b';
      g.font = `700 ${fontBase}px system-ui, sans-serif`;
      g.textAlign = 'center';
      g.fillText('搖晃程度', cx, meterY - 5);

      g.fillStyle = '#e2ecee';
      roundRect(meterX, meterY, meterW, meterH, 4);
      g.fill();
      const displayLevel = shaking ? b.liveShake : b.roofShake;
      const ratio = Math.min(1, displayLevel / 11.0);
      const barGrad = g.createLinearGradient(meterX, 0, meterX + meterW, 0);
      barGrad.addColorStop(0, '#2bb673');
      barGrad.addColorStop(0.5, '#f5b727');
      barGrad.addColorStop(1, '#e03e36');
      g.fillStyle = barGrad;
      if (ratio > 0.01) {
        roundRect(meterX, meterY, Math.max(5, meterW * ratio), meterH, 4);
        g.fill();
      }

      // Base isolation rollers / rubber bearings
      // Rollers sit on platform (moving with b.baseX = tableX), while building sits on top (b.storyX[0] stays nearly still)
      const baseTopY = meta.iso ? ty - 10 : ty;
      if (meta.iso) {
        const padW = L.bWidth * 0.88;
        const bottomPadX = cx + b.baseX - padW * 0.5;
        const topPadX = cx + b.storyX[0] - padW * 0.5;

        // Lower base plate attached to shaking table
        g.fillStyle = '#364549';
        roundRect(bottomPadX, ty - 4, padW, 4, 1.5);
        g.fill();

        // Rollers rolling between table plate and isolated building slab
        const nRollers = 4;
        for (let r = 0; r < nRollers; r++) {
          const frac = r / (nRollers - 1);
          const rx = (bottomPadX + topPadX) * 0.5 + 8 + (padW - 16) * frac;
          g.fillStyle = '#a8bec2';
          g.beginPath();
          g.arc(rx, ty - 6, 2.7, 0, Math.PI * 2);
          g.fill();
          g.strokeStyle = '#1f3436';
          g.lineWidth = 1;
          g.stroke();
        }

        // Upper isolated rubber bearing slab attached to building bottom
        g.fillStyle = '#1f555c';
        roundRect(topPadX, ty - 11.5, padW, 3.5, 1.5);
        g.fill();
      }

      // Apply collapse tilt if fallen
      g.save();
      if (b.fallen) {
        const pivotX = cx + b.baseX + b.fallDir * L.bWidth * 0.42;
        g.translate(pivotX, baseTopY);
        g.rotate(b.fallAngle);
        g.translate(-pivotX, -baseTopY);
      }

      // Draw 5 stories from bottom (0) to top (4)
      for (let f = 0; f < 5; f++) {
        const xBot = cx + (f === 0 ? (meta.iso ? b.storyX[0] : b.baseX) : b.storyX[f - 1]);
        const xTop = cx + b.storyX[f];
        const yBot = baseTopY - f * floorH;
        const yTop = baseTopY - (f + 1) * floorH;
        const hw = L.bWidth * 0.46;

        // Story wall fill
        g.fillStyle = meta.color;
        g.beginPath();
        g.moveTo(xBot - hw, yBot);
        g.lineTo(xBot + hw, yBot);
        g.lineTo(xTop + hw, yTop);
        g.lineTo(xTop - hw, yTop);
        g.closePath();
        g.fill();

        // Windows
        const winW = hw * 0.42;
        const winH = floorH * 0.46;
        const midX = (xBot + xTop) * 0.5;
        const midY = (yBot + yTop) * 0.5;
        g.fillStyle = '#eef8fc';
        g.fillRect(midX - hw * 0.62, midY - winH * 0.5, winW, winH);
        g.fillRect(midX + hw * 0.2, midY - winH * 0.5, winW, winH);

        // X-Braces for 'brace' building
        if (b.type === 'brace') {
          g.strokeStyle = '#244737';
          g.lineWidth = 2.4;
          g.beginPath();
          g.moveTo(xBot - hw + 3, yBot - 2);
          g.lineTo(xTop + hw - 3, yTop + 2);
          g.moveTo(xBot + hw - 3, yBot - 2);
          g.lineTo(xTop - hw + 3, yTop + 2);
          g.stroke();
        }

        // Columns
        g.strokeStyle = meta.trim;
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(xBot - hw, yBot);
        g.lineTo(xTop - hw, yTop);
        g.moveTo(xBot + hw, yBot);
        g.lineTo(xTop + hw, yTop);
        g.stroke();

        // Floor slab
        g.fillStyle = meta.trim;
        roundRect(xTop - hw - 2, yTop - 2.5, (hw + 2) * 2, 5, 2);
        g.fill();
      }

      // Roof Water Cup (tips over when spilled)
      const roofX = cx + b.storyX[4];
      const roofY = baseTopY - 5 * floorH - 2.5;
      const cupW = L.compact ? 14 : 16;
      const cupH = L.compact ? 15 : 17;
      g.save();
      g.translate(roofX + (b.spilled ? cupW * 0.45 : 0), roofY);
      if (b.spilled) {
        g.rotate(b.cupTilt);
      }

      const waterLevel = b.spilled ? 0.14 : 0.76;
      g.fillStyle = '#2b95d6';
      g.beginPath();
      const wh = cupH * waterLevel;
      const slosh = shaking ? Math.sin(shakeTime * 16) * 2.2 : 0;
      g.moveTo(-cupW * 0.44, 0);
      g.lineTo(cupW * 0.44, 0);
      g.lineTo(cupW * 0.44, -wh + slosh);
      g.lineTo(-cupW * 0.44, -wh - slosh);
      g.closePath();
      g.fill();

      g.strokeStyle = '#1f555c';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(-cupW * 0.5, -cupH);
      g.lineTo(-cupW * 0.44, 0);
      g.lineTo(cupW * 0.44, 0);
      g.lineTo(cupW * 0.5, -cupH);
      g.stroke();
      g.restore();

      g.restore(); // end collapse tilt

      // Building nameplate positioned cleanly inside the soil band above the wave symbols
      const tagW = Math.max(L.bWidth + 10, L.compact ? 82 : 98);
      const tagH = 24;
      const tagX = cx + tableX - tagW * 0.5;
      const tagY = ty + L.tableH + 9;
      g.fillStyle = focusType === b.type ? '#1f555c' : 'rgba(255,255,255,0.96)';
      roundRect(tagX, tagY, tagW, tagH, 8);
      g.fill();
      g.strokeStyle = '#1f555c';
      g.lineWidth = 1.5;
      g.stroke();

      g.fillStyle = focusType === b.type ? '#ffffff' : '#1f3436';
      g.font = `700 ${fontBase}px system-ui, sans-serif`;
      g.textAlign = 'center';
      g.fillText(meta.label, cx + tableX, tagY + 16.5);

      g.restore();
    });

    // 5. Water Droplets & Dust & Onomatopoeia
    g.fillStyle = '#2b95d6';
    for (const p of droplets) {
      g.beginPath();
      g.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
      g.fill();
    }
    for (const p of dust) {
      g.fillStyle = `rgba(225, 215, 200, ${Math.max(0, p.life * 0.7)})`;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
    }
    for (const p of pops) {
      g.save();
      g.globalAlpha = Math.min(1, p.life * 1.4);
      g.font = '800 18px system-ui, sans-serif';
      g.textAlign = 'center';
      g.strokeStyle = '#ffffff';
      g.lineWidth = 4;
      g.strokeText(p.text, p.x, p.y);
      g.fillStyle = p.color;
      g.fillText(p.text, p.x, p.y);
      g.restore();
    }
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    const w = Math.max(280, Math.floor(rect.width || 600));
    const h = Math.max(255, Math.min(520, Math.round(w * 9 / 16)));
    cssW = w;
    cssH = h;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = `${cssH}px`;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawScene();
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(stage);

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      if (shaking) return;
      initStep(Number(tab.dataset.step), true);
    }, { signal });
  });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      if (!ctx.audio.enabled) stopRumble();
      syncUI();
    }
  }, { signal });

  magSlider.addEventListener('input', () => {
    if (shaking || STEPS[step].lockMag) return;
    magnitude = Number(magSlider.value);
    syncUI();
    drawScene();
  }, { signal });

  btnShake.addEventListener('click', () => startShake(), { signal });
  btnReset.addEventListener('click', () => {
    if (shaking) return;
    resetBuildings();
    phase = 'ready';
    syncUI();
    drawScene();
  }, { signal });

  btnPrev.addEventListener('click', () => {
    if (step > 1 && !shaking) initStep(step - 1, true);
  }, { signal });

  btnNext.addEventListener('click', () => {
    if (step < 3 && !shaking) initStep(step + 1, true);
  }, { signal });

  canvas.addEventListener('pointerdown', (e) => {
    if (step < 2 || phase === 'guess') return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const L = getSceneLayout();
    for (let i = 0; i < buildings.length; i++) {
      if (Math.abs(px - L.centers[i]) < L.bWidth * 0.65) {
        const t = buildings[i].type;
        focusType = focusType === t ? 'all' : t;
        syncUI();
        drawScene();
        break;
      }
    }
  }, { signal });

  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && !STEPS[step].lockMag && phase !== 'guess' && !shaking) {
      e.preventDefault();
      magnitude = Math.max(3, magnitude - 1);
      syncUI();
      drawScene();
    } else if (e.key === 'ArrowRight' && !STEPS[step].lockMag && phase !== 'guess' && !shaking) {
      e.preventDefault();
      magnitude = Math.min(7, magnitude + 1);
      syncUI();
      drawScene();
    } else if (e.key === ' ' && phase !== 'guess' && !shaking) {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      e.preventDefault();
      startShake();
    } else if ((e.key === 'r' || e.key === 'R') && phase !== 'guess' && !shaking) {
      e.preventDefault();
      resetBuildings();
      phase = 'ready';
      syncUI();
      drawScene();
    }
  }, { signal });

  ctx.onTick((dtMs) => {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    ambientTime += dt;
    stepPhysics(dt);
    drawScene();
  });

  initStep(1, false);
  resize();

  if (ctx.shot === 'poster') {
    initStep(3, false);
    guessIndex = 2;
    phase = 'shaking';
    magnitude = 7;
    shaking = true;
    for (let i = 0; i < 140; i++) {
      stepPhysics(1 / 60);
    }
    syncUI();
    drawScene();
  }

  (window.__labs ||= {})['L2_shaketable'] = {
    setStep(n) {
      if (STEPS[n]) initStep(n, true);
    },
    setParam(key, value) {
      if (key === 'magnitude') {
        const m = Math.max(3, Math.min(7, Math.round(Number(value))));
        magnitude = m;
        syncUI();
        drawScene();
      } else if (key === 'guess') {
        const idx = typeof value === 'number' ? value : STEPS[step].choices.indexOf(value);
        if (idx >= 0) handleGuess(idx);
      } else if (key === 'focus') {
        focusType = String(value);
        syncUI();
        drawScene();
      }
    },
    run() {
      if (phase === 'guess') {
        handleGuess(STEPS[step].correctChoice);
      }
      startShake();
    },
    state() {
      return {
        step,
        phase,
        magnitude,
        shaking,
        buildings: buildings.map(b => ({
          type: b.type,
          sway: Math.round(b.sway * 10) / 10,
          spilled: b.spilled,
          fallen: b.fallen
        }))
      };
    }
  };

  return {
    reset() {
      initStep(1, false);
      drawScene();
    },
    destroy() {
      stopRumble();
      ro.disconnect();
    }
  };
}
