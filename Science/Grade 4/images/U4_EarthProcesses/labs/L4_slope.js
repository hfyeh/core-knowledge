export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:6px}.lab .ck-ui-tabs{display:flex;flex:1;min-width:0;gap:4px}.lab .ck-ui-tab{flex:1;min-width:0;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lab .ck-ui-icon{flex:0 0 44px;width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden}.lab-canvas{display:block;width:100%;height:auto;touch-action:none;outline:none}.lab-canvas:focus-visible{outline:2px solid var(--primary);outline-offset:-2px}.lab-main{display:flex;flex-direction:column;gap:10px}@media (min-width:560px){.lab-main{display:grid;grid-template-columns:1.05fr 0.95fr;align-items:start;gap:12px}}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:10px}.lab-msg-title{font-size:16px;font-weight:700;color:var(--primary);margin:0;line-height:1.4}.lab-msg-body{font-size:15px;line-height:1.55;margin:0}.lab-quote{font-size:14px;line-height:1.5;color:var(--text);background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;padding:8px 10px;margin:0}.lab-choices{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-choice{width:100%;min-height:44px;display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}.lab-right{display:flex;flex-direction:column;gap:10px}.lab-ctrl-row{display:flex;flex-direction:column;gap:6px}.lab-label-row{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:600;color:var(--text)}.lab-badge{font-size:13px;color:var(--primary);background:var(--primary-soft);padding:2px 8px;border-radius:999px}.lab-slider{width:100%;height:32px;accent-color:var(--primary);cursor:pointer}.lab-seg{display:flex;width:100%;gap:4px}.lab-seg .ck-ui-op{flex:1;min-width:0;min-height:44px;white-space:nowrap}.lab-actions{display:flex;flex-direction:column;gap:8px}.lab-actions .ck-ui-op,.lab-actions .ck-ui-sec{width:100%;min-height:44px;white-space:nowrap}.lab-log-title{font-size:14px;font-weight:700;color:var(--muted);margin:0}.lab-table{width:100%;border-collapse:collapse;font-size:13px;text-align:center}.lab-table th,.lab-table td{padding:6px 4px;border-bottom:1px solid var(--border)}.lab-table th{color:var(--muted);font-weight:600;background:var(--bg)}.lab-table tr:last-child td{border-bottom:none}.lab-empty{font-size:13px;color:var(--muted);text-align:center;margin:4px 0}.lab .ck-ui-nav{display:flex;width:100%;justify-content:flex-end;gap:8px;margin-top:2px}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;white-space:nowrap}.lab [hidden]{display:none !important}@media (max-width:520px){.lab{padding:8px;gap:8px}.lab .ck-ui-tab{font-size:12px}.lab-seg .ck-ui-op{font-size:13px}}@media (max-width:520px){.ck-ui-tab{font-size:12px;padding-left:2px;padding-right:2px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 坡度和雨量</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 植物的根</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 擋土牆</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"山坡剖面互動實驗畫面：左右方向鍵調坡度，空白鍵下雨，R鍵重來\"></canvas></div><div class=\"lab-main\"><section class=\"lab-card\" aria-live=\"polite\"><h2 class=\"lab-msg-title\" data-msg-title>先猜猜看！</h2><p class=\"lab-msg-body\" data-msg-body></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-quote\" data-quote hidden></p></section><div class=\"lab-right\"><section class=\"lab-card\" data-ctrl-card hidden><div class=\"lab-ctrl-row\" data-slope-box><div class=\"lab-label-row\"><span>山坡坡度</span><span class=\"lab-badge\" data-slope-text>陡坡（40°）</span></div><input type=\"range\" class=\"lab-slider\" data-slope min=\"15\" max=\"40\" step=\"1\" value=\"40\" aria-label=\"山坡坡度\"></div><div class=\"lab-ctrl-row\" data-rain-box><div class=\"lab-label-row\"><span>雨量大小</span><span class=\"lab-badge\" data-rain-text>暴雨</span></div><div class=\"lab-seg\" role=\"group\" aria-label=\"雨量選擇\"><button type=\"button\" class=\"ck-ui-op\" data-rain=\"light\">小雨</button><button type=\"button\" class=\"ck-ui-op\" data-rain=\"heavy\">大雨</button><button type=\"button\" class=\"ck-ui-op is-on\" data-rain=\"storm\">暴雨</button></div></div><div class=\"lab-ctrl-row\" data-cover-box hidden><div class=\"lab-label-row\"><span>山坡表面</span><span class=\"lab-badge\" data-cover-text>光禿</span></div><div class=\"lab-seg\" role=\"group\" aria-label=\"坡面選擇\"><button type=\"button\" class=\"ck-ui-op is-on\" data-cover=\"bare\">光禿</button><button type=\"button\" class=\"ck-ui-op\" data-cover=\"plants\">種植物</button><button type=\"button\" class=\"ck-ui-op\" data-cover=\"burned\">燒過</button><button type=\"button\" class=\"ck-ui-op\" data-cover=\"wall\">擋土牆</button></div></div><div class=\"lab-actions\"><button type=\"button\" class=\"ck-ui-op\" data-run>🌧️ 下雨 5 秒</button><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div></section><section class=\"lab-card\" aria-label=\"實驗記錄表\"><h3 class=\"lab-log-title\">觀察記錄（最多 6 次）</h3><table class=\"lab-table\"><thead><tr><th>坡度・雨量</th><th>山坡表面</th><th>滑下的土</th></tr></thead><tbody data-log-body></tbody></table><p class=\"lab-empty\" data-log-empty>按下「下雨 5 秒」就會記在這裡</p></section></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next disabled>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const signal = ctx?.signal;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $ = (sel) => root.querySelector(sel);
  const $$ = (sel) => Array.from(root.querySelectorAll(sel));

  const labEl = $('.lab');
  const canvas = $('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabs = $$('.ck-ui-tab');
  const muteBtn = $('[data-mute]');
  const msgTitle = $('[data-msg-title]');
  const msgBody = $('[data-msg-body]');
  const choicesEl = $('[data-choices]');
  const quoteEl = $('[data-quote]');
  const ctrlCard = $('[data-ctrl-card]');
  const slopeBox = $('[data-slope-box]');
  const slopeSlider = $('[data-slope]');
  const slopeText = $('[data-slope-text]');
  const rainBox = $('[data-rain-box]');
  const rainText = $('[data-rain-text]');
  const rainBtns = $$('[data-rain]');
  const coverBox = $('[data-cover-box]');
  const coverText = $('[data-cover-text]');
  const coverBtns = $$('[data-cover]');
  const runBtn = $('[data-run]');
  const retryBtn = $('[data-retry]');
  const logBody = $('[data-log-body]');
  const logEmpty = $('[data-log-empty]');
  const prevBtn = $('[data-prev]');
  const nextBtn = $('[data-next]');

  const RAIN_LABEL = { light: '小雨', heavy: '大雨', storm: '暴雨' };
  const COVER_LABEL = { bare: '光禿', plants: '種植物', burned: '燒過', wall: '擋土牆' };

  const STEP_DATA = {
    1: {
      question: '陡坡下暴雨，山坡上的土會怎樣？',
      choices: ['幾乎不動', '大量滑下來'],
      correct: 1,
      playHint: '調整坡度和雨量，按「下雨 5 秒」。請至少試 2 種不同組合！',
      rightLead: '你猜對了！陡坡下暴雨，土真的大量滑下來。',
      wrongLead: '和你想的不一樣！陡坡下暴雨，土會大量滑下來。',
      conclusion: '坡越陡、雨越大，土越容易滑下來。',
      quote: '課本說：「重力會透過向下拉扯坡面上的泥土、岩石和碎屑而引起山崩。水也會助長山崩。」'
    },
    2: {
      question: '在陡坡種了植物後下暴雨，土會怎樣？',
      choices: ['滑得比較少', '滑得一樣多'],
      correct: 0,
      playHint: '保持陡坡暴雨，輪流試試「光禿」「種植物」「燒過」三種坡面！',
      rightLead: '你猜對了！種了植物的山坡滑得比較少。',
      wrongLead: '和你想的不一樣！種了植物的山坡滑得比較少。',
      conclusion: '植物的根把土抓在一起；野火燒掉植物後，下大雨就容易發生土石流。',
      quote: '課本說：「某些類型的植被根系深入土壤且生長強健，能使土壤緊密結合在一起。」'
    },
    3: {
      question: '把陡坡改成一階一階的擋土牆，土會怎樣？',
      choices: ['被一層一層擋住', '還是全部滑下來'],
      correct: 0,
      playHint: '選「擋土牆」再按「下雨 5 秒」，看看每一階發生什麼事！',
      rightLead: '你猜對了！土被擋土牆一層一層擋住了。',
      wrongLead: '和你想的不一樣！土被擋土牆一層一層擋住了。',
      conclusion: '擋土牆把陡坡變成階梯，每一層都擋住一些土。',
      quote: '課本說：「這些擋土牆將陡坡改造成類似階梯的構造，每一層都能阻擋並固定一定數量的沉積物。」'
    }
  };

  let st = {
    step: 1,
    phase: 'guess',
    slopeDeg: 40,
    rain: 'storm',
    cover: 'bare',
    raining: false,
    water: 0,
    slid: 0
  };

  let guessIndex = null;
  let rainTimer = 0;
  const RAIN_DURATION = 5.0;
  let targetSlid = 0;
  let targetWater = 0;
  let startSlid = 0;
  let startWater = 0;
  let lastRunSlid = 0;
  let step1Combos = new Set();
  let step2Covers = new Set();
  let step3WallDone = false;
  let logs = [];
  let idleTime = 0;
  let draggingSlope = false;
  let popups = [];

  // Pre-generated particles for soil, rain, and clouds
  const soilGrains = [];
  for (let i = 0; i < 110; i++) {
    const u = ((i * 73) % 100) / 100;
    const v = ((i * 41 + 17) % 100) / 100;
    soilGrains.push({
      u,
      v,
      r: 2.2 + (i % 3) * 0.9,
      shade: i % 4,
      tier: Math.min(2, Math.floor(u * 3)),
      slideOrder: u * 0.65 + (1 - v) * 0.35
    });
  }

  const rainDrops = [];
  for (let i = 0; i < 95; i++) {
    rainDrops.push({
      x: ((i * 97) % 100) / 100,
      y: ((i * 53) % 100) / 100,
      len: 10 + (i % 4) * 4,
      spd: 0.85 + (i % 5) * 0.08
    });
  }

  const clouds = [
    { x: 0.22, y: 0.13, s: 1.0, spd: 0.008 },
    { x: 0.56, y: 0.10, s: 1.18, spd: 0.006 },
    { x: 0.83, y: 0.16, s: 0.85, spd: 0.009 }
  ];

  function slopeCategory(deg) {
    if (deg <= 22) return '緩坡';
    if (deg <= 31) return '中坡';
    return '陡坡';
  }

  function slopeShort(deg) {
    if (deg <= 22) return '緩';
    if (deg <= 31) return '中';
    return '陡';
  }

  function slidLabel(val) {
    if (val < 0.22) return '一點點';
    if (val < 0.50) return '不少';
    return '很多！';
  }

  function computeRunOutcome(deg, rain, cover) {
    const s = Math.max(0, Math.min(1, (deg - 15) / 25));
    const r = rain === 'light' ? 0.25 : rain === 'heavy' ? 0.62 : 1.0;
    const bareSlid = 0.05 + 0.75 * Math.pow(0.42 * s + 0.58 * r, 1.45);
    let mult = 1.0;
    if (cover === 'plants') mult = 0.22;
    else if (cover === 'burned') mult = 1.12;
    else if (cover === 'wall') mult = 0.15;
    const finalSlid = Math.max(0.02, Math.min(0.92, bareSlid * mult));
    const finalWater = Math.max(0.28, Math.min(0.98, 0.22 + 0.74 * r));
    return { finalSlid, finalWater };
  }

  // Synthesized sound effects via Web Audio
  let noiseBuf = null;
  function playRainBurst(intensity, sliding) {
    const actx = ctx?.audio?.context;
    if (!actx || !ctx?.audio?.enabled) return;
    try {
      if (actx.state === 'suspended') actx.resume();
      if (!noiseBuf) {
        const len = Math.floor(actx.sampleRate * 0.25);
        noiseBuf = actx.createBuffer(1, len, actx.sampleRate);
        const data = noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      }
      const src = actx.createBufferSource();
      src.buffer = noiseBuf;
      const filter = actx.createBiquadFilter();
      filter.type = sliding ? 'lowpass' : 'bandpass';
      filter.frequency.value = sliding ? 240 + intensity * 140 : 1200 + intensity * 800;
      const gain = actx.createGain();
      const vol = (sliding ? 0.05 : 0.022) * intensity;
      gain.gain.setValueAtTime(vol, actx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0005, actx.currentTime + 0.22);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(actx.destination);
      src.start();
    } catch (_) {}
  }

  function playClickTone(freq = 520) {
    const actx = ctx?.audio?.context;
    if (!actx || !ctx?.audio?.enabled) return;
    try {
      if (actx.state === 'suspended') actx.resume();
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, actx.currentTime);
      gain.gain.setValueAtTime(0.04, actx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0005, actx.currentTime + 0.09);
      osc.connect(gain);
      gain.connect(actx.destination);
      osc.start();
      osc.stop(actx.currentTime + 0.095);
    } catch (_) {}
  }

  function addPopup(text, nx, ny) {
    if (reducedMotion) return;
    popups.push({ text, nx, ny, life: 1.0 });
  }

  function syncMuteUI() {
    const on = ctx?.audio ? ctx.audio.enabled : true;
    muteBtn.textContent = on ? '🔊' : '🔇';
  }

  function renderLog() {
    logBody.innerHTML = '';
    logEmpty.hidden = logs.length > 0;
    for (const item of logs) {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${item.slopeRain}</td><td>${item.cover}</td><td><strong>${item.slid}</strong></td>`;
      logBody.appendChild(tr);
    }
  }

  function recordRun(deg, rain, cover, slidVal) {
    logs.unshift({
      slopeRain: `${slopeShort(deg)}／${RAIN_LABEL[rain]}`,
      cover: COVER_LABEL[cover],
      slid: slidLabel(slidVal)
    });
    if (logs.length > 6) logs.length = 6;
    renderLog();
  }

  function isStepComplete(stepNum) {
    if (stepNum === 1) return step1Combos.size >= 2;
    if (stepNum === 2) return step2Covers.size >= 3;
    if (stepNum === 3) return step3WallDone;
    return false;
  }

  function syncUI() {
    tabs.forEach((btn) => {
      const s = Number(btn.dataset.step);
      const active = s === st.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const data = STEP_DATA[st.step];

    // Choices rendering
    choicesEl.innerHTML = '';
    data.choices.forEach((label, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (guessIndex === idx ? ' is-selected' : '');
      b.textContent = label;
      b.disabled = st.raining;
      b.addEventListener('click', () => {
        if (st.raining) return;
        playClickTone(580);
        guessIndex = idx;
        if (st.phase === 'guess') {
          st.phase = 'play';
        }
        syncUI();
      }, { signal });
      choicesEl.appendChild(b);
    });

    if (st.phase === 'guess') {
      msgTitle.textContent = '先猜猜看！';
      msgBody.textContent = data.question;
      quoteEl.hidden = true;
      ctrlCard.hidden = true;
    } else if (st.phase === 'play') {
      msgTitle.textContent = '動手試試看';
      msgBody.textContent = data.playHint;
      quoteEl.hidden = true;
      ctrlCard.hidden = false;
    } else {
      const right = guessIndex === data.correct;
      msgTitle.textContent = right ? '答對了！' : '看看實驗結果';
      msgBody.textContent = `${right ? data.rightLead : data.wrongLead} ${data.conclusion}`;
      quoteEl.textContent = data.quote;
      quoteEl.hidden = false;
      ctrlCard.hidden = false;
    }

    // Controls visibility & values
    slopeSlider.value = String(st.slopeDeg);
    slopeText.textContent = `${slopeCategory(st.slopeDeg)}（${st.slopeDeg}°）`;
    slopeSlider.disabled = st.raining || st.step !== 1;
    slopeBox.hidden = false;

    rainText.textContent = RAIN_LABEL[st.rain];
    rainBtns.forEach((b) => {
      b.classList.toggle('is-on', b.dataset.rain === st.rain);
      b.disabled = st.raining || st.step !== 1;
    });

    coverBox.hidden = st.step === 1;
    coverText.textContent = COVER_LABEL[st.cover];
    coverBtns.forEach((b) => {
      const c = b.dataset.cover;
      b.hidden = st.step === 2 && c === 'wall';
      b.classList.toggle('is-on', c === st.cover);
      b.disabled = st.raining;
    });

    runBtn.disabled = st.raining;
    runBtn.textContent = st.raining ? '🌧️ 下雨中…' : '🌧️ 下雨 5 秒';
    retryBtn.disabled = st.raining;

    prevBtn.disabled = st.raining || st.step <= 1;
    nextBtn.disabled = st.raining || st.step >= 3 || !isStepComplete(st.step);
  }

  function resetAttemptOnly() {
    st.raining = false;
    rainTimer = 0;
    st.water = 0;
    st.slid = 0;
    popups = [];
    syncUI();
  }

  function enterStep(n, keepGuess = false) {
    st.step = Math.max(1, Math.min(3, Number(n) || 1));
    st.raining = false;
    rainTimer = 0;
    st.water = 0;
    st.slid = 0;
    popups = [];

    if (st.step === 1) {
      st.cover = 'bare';
      st.slopeDeg = 25;
      st.rain = 'heavy';
    } else if (st.step === 2) {
      st.slopeDeg = 40;
      st.rain = 'storm';
      st.cover = 'bare';
    } else {
      st.slopeDeg = 40;
      st.rain = 'storm';
      st.cover = 'wall';
    }

    if (!keepGuess) {
      guessIndex = null;
      st.phase = 'guess';
    }
    syncUI();
  }

  function startRainRun() {
    if (st.raining) return;
    if (st.phase === 'guess') {
      guessIndex = STEP_DATA[st.step].correct;
      st.phase = 'play';
    }
    st.water = 0;
    st.slid = 0;
    startWater = 0;
    startSlid = 0;
    const out = computeRunOutcome(st.slopeDeg, st.rain, st.cover);
    targetWater = out.finalWater;
    targetSlid = out.finalSlid;
    st.raining = true;
    rainTimer = 0;
    popups = [];
    addPopup('嘩啦啦！', 0.35, 0.25);
    syncUI();
  }

  function finishRainRun() {
    st.raining = false;
    st.water = targetWater;
    st.slid = targetSlid;
    lastRunSlid = st.slid;
    recordRun(st.slopeDeg, st.rain, st.cover, st.slid);

    if (st.step === 1) {
      step1Combos.add(`${slopeShort(st.slopeDeg)}-${st.rain}`);
    } else if (st.step === 2) {
      step2Covers.add(st.cover);
    } else if (st.step === 3 && st.cover === 'wall') {
      step3WallDone = true;
    }

    if (isStepComplete(st.step)) {
      st.phase = 'result';
    }
    if (st.slid >= 0.45) {
      addPopup('土石流！', 0.56, 0.64);
    } else if (st.cover === 'wall') {
      addPopup('擋住了！', 0.48, 0.52);
    } else if (st.cover === 'plants') {
      addPopup('根抓牢了！', 0.44, 0.48);
    }
    syncUI();
  }

  // Event listeners
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (st.raining) return;
      playClickTone(520);
      enterStep(Number(btn.dataset.step));
    }, { signal });
  });

  muteBtn.addEventListener('click', () => {
    if (ctx?.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      syncMuteUI();
      if (ctx.audio.enabled) playClickTone(640);
    }
  }, { signal });

  slopeSlider.addEventListener('input', () => {
    if (st.raining || st.step !== 1) return;
    st.slopeDeg = Number(slopeSlider.value);
    st.slid = 0;
    st.water = 0;
    syncUI();
  }, { signal });

  rainBtns.forEach((b) => {
    b.addEventListener('click', () => {
      if (st.raining || st.step !== 1) return;
      playClickTone(480);
      st.rain = b.dataset.rain;
      st.slid = 0;
      st.water = 0;
      syncUI();
    }, { signal });
  });

  coverBtns.forEach((b) => {
    b.addEventListener('click', () => {
      if (st.raining) return;
      playClickTone(500);
      st.cover = b.dataset.cover;
      st.slid = 0;
      st.water = 0;
      syncUI();
    }, { signal });
  });

  runBtn.addEventListener('click', () => {
    playClickTone(440);
    startRainRun();
  }, { signal });

  retryBtn.addEventListener('click', () => {
    playClickTone(380);
    resetAttemptOnly();
  }, { signal });

  prevBtn.addEventListener('click', () => {
    if (st.raining || st.step <= 1) return;
    playClickTone(460);
    enterStep(st.step - 1);
  }, { signal });

  nextBtn.addEventListener('click', () => {
    if (st.raining || st.step >= 3 || !isStepComplete(st.step)) return;
    playClickTone(620);
    enterStep(st.step + 1);
  }, { signal });

  // Direct pointer drag on slope in Step 1
  canvas.addEventListener('pointerdown', (e) => {
    if (st.phase === 'guess' || st.raining || st.step !== 1) return;
    draggingSlope = true;
    canvas.setPointerCapture(e.pointerId);
    updateSlopeFromPointer(e);
  }, { signal });

  canvas.addEventListener('pointermove', (e) => {
    if (!draggingSlope) return;
    updateSlopeFromPointer(e);
  }, { signal });

  canvas.addEventListener('pointerup', (e) => {
    if (!draggingSlope) return;
    draggingSlope = false;
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
  }, { signal });

  function updateSlopeFromPointer(e) {
    const rect = canvas.getBoundingClientRect();
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
    const deg = Math.round(15 + Math.max(0, Math.min(1, (0.68 - ny) / 0.42)) * 25);
    if (deg !== st.slopeDeg) {
      st.slopeDeg = deg;
      st.slid = 0;
      st.water = 0;
      syncUI();
    }
  }

  // Keyboard controls
  labEl.addEventListener('keydown', (e) => {
    if (st.phase === 'guess') return;
    if (e.code === 'ArrowLeft' && st.step === 1 && !st.raining) {
      e.preventDefault();
      st.slopeDeg = Math.max(15, st.slopeDeg - 2);
      st.slid = 0;
      st.water = 0;
      syncUI();
    } else if (e.code === 'ArrowRight' && st.step === 1 && !st.raining) {
      e.preventDefault();
      st.slopeDeg = Math.min(40, st.slopeDeg + 2);
      st.slid = 0;
      st.water = 0;
      syncUI();
    } else if (e.code === 'Space' && !st.raining) {
      e.preventDefault();
      startRainRun();
    } else if (e.code === 'KeyR' && !st.raining) {
      e.preventDefault();
      resetAttemptOnly();
    }
  }, { signal });

  // Responsive Canvas ResizeObserver (16:9 aspect ratio, 240..520px height)
  let cssW = 640;
  let cssH = 360;
  function updateCanvasSize() {
    const w = Math.max(280, Math.floor(canvas.parentElement.clientWidth || 640));
    const h = Math.max(240, Math.min(520, Math.round(w * 9 / 16)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cssW = w;
    cssH = h;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.height = h + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const ro = new ResizeObserver(() => {
    updateCanvasSize();
    draw();
  });
  ro.observe(canvas.parentElement);
  updateCanvasSize();

  // Drawing helpers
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

  function drawCloud(cx, cy, scale, dark) {
    g.save();
    g.translate(cx, cy);
    g.scale(scale, scale);
    g.fillStyle = dark ? '#6e838c' : '#ffffff';
    g.beginPath();
    g.arc(-22, 4, 15, 0, Math.PI * 2);
    g.arc(-4, -3, 20, 0, Math.PI * 2);
    g.arc(18, 2, 16, 0, Math.PI * 2);
    g.arc(32, 8, 11, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawTree(x, y, scale, burned, sway) {
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);
    // Roots into soil
    g.strokeStyle = burned ? '#3b3330' : '#7a5230';
    g.lineWidth = 2.2;
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(-8, 12, -14, 22);
    g.moveTo(0, 2);
    g.quadraticCurveTo(2, 15, -2, 26);
    g.moveTo(0, 0);
    g.quadraticCurveTo(9, 13, 15, 21);
    g.stroke();

    // Trunk
    g.fillStyle = burned ? '#23201e' : '#6d4726';
    g.beginPath();
    g.moveTo(-3.5, 2);
    g.lineTo(-2, -22);
    g.lineTo(2, -22);
    g.lineTo(3.5, 2);
    g.closePath();
    g.fill();

    if (burned) {
      g.strokeStyle = '#23201e';
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(0, -14);
      g.lineTo(-9, -24);
      g.moveTo(0, -18);
      g.lineTo(8, -28);
      g.stroke();
    } else {
      g.save();
      g.translate(0, -22);
      g.rotate(sway);
      g.fillStyle = '#3d8b47';
      g.beginPath();
      g.arc(-9, -2, 11, 0, Math.PI * 2);
      g.arc(9, -2, 11, 0, Math.PI * 2);
      g.arc(0, -11, 13, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#58ab5e';
      g.beginPath();
      g.arc(-3, -13, 6, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    g.restore();
  }

  function drawHouse(hx, hy, scale, buriedRatio) {
    g.save();
    g.translate(hx, hy);
    g.scale(scale, scale);

    // Shadow
    g.fillStyle = 'rgba(31,52,54,0.14)';
    g.beginPath();
    g.ellipse(0, 2, 34, 6, 0, 0, Math.PI * 2);
    g.fill();

    // House body
    g.fillStyle = '#fff5e4';
    g.strokeStyle = '#c9a679';
    g.lineWidth = 1.6;
    roundRect(g, -24, -32, 48, 32, 4);
    g.fill();
    g.stroke();

    // Roof
    g.fillStyle = '#d95b43';
    g.beginPath();
    g.moveTo(-29, -30);
    g.lineTo(0, -50);
    g.lineTo(29, -30);
    g.closePath();
    g.fill();

    // Door & Window
    g.fillStyle = '#8b5a2b';
    roundRect(g, -6, -18, 12, 18, 2);
    g.fill();
    g.fillStyle = '#8fd3e8';
    roundRect(g, -19, -24, 9, 9, 2);
    g.fill();
    roundRect(g, 10, -24, 9, 9, 2);
    g.fill();

    // Mud pile pushing against house if heavy slide
    if (buriedRatio > 0.35) {
      const m = Math.min(1, (buriedRatio - 0.35) / 0.55);
      g.fillStyle = '#7a4b26';
      g.beginPath();
      g.moveTo(-36, 2);
      g.quadraticCurveTo(-22, -26 * m, 6 * m, 2);
      g.closePath();
      g.fill();
    }
    g.restore();
  }

  function draw() {
    const w = cssW;
    const h = cssH;
    const narrow = w < 440;
    g.clearRect(0, 0, w, h);

    // 1. Sky gradient
    const skyGrad = g.createLinearGradient(0, 0, 0, h * 0.85);
    if (st.raining) {
      skyGrad.addColorStop(0, '#9bb4c2');
      skyGrad.addColorStop(1, '#dce8ed');
    } else {
      skyGrad.addColorStop(0, '#bfe6f7');
      skyGrad.addColorStop(1, '#eef8fc');
    }
    g.fillStyle = skyGrad;
    g.fillRect(0, 0, w, h);

    // Distant hills
    g.fillStyle = '#cbe0dc';
    g.beginPath();
    g.moveTo(0, h * 0.72);
    g.quadraticCurveTo(w * 0.35, h * 0.44, w * 0.68, h * 0.68);
    g.quadraticCurveTo(w * 0.86, h * 0.56, w, h * 0.68);
    g.lineTo(w, h);
    g.lineTo(0, h);
    g.closePath();
    g.fill();

    // Clouds
    clouds.forEach((c, idx) => {
      const drift = reducedMotion ? 0 : ((idleTime * c.spd + idx * 0.2) % 1);
      const cx = ((c.x + drift) % 1.1 - 0.05) * w;
      drawCloud(cx, c.y * h, c.s * (narrow ? 0.82 : 1), st.raining);
    });

    // Geometry coordinates
    const groundY = h * 0.84;
    const crestX = w * 0.14;
    const footX = w * 0.64;
    const spanX = footX - crestX;
    const rad = (st.slopeDeg * Math.PI) / 180;
    const riseY = Math.min(h * 0.56, spanX * Math.tan(rad));
    const crestY = groundY - riseY;
    const soilThick = Math.max(18, h * 0.075);

    // 2. Gray Bedrock (underneath topsoil)
    const rockGrad = g.createLinearGradient(0, crestY, 0, h);
    rockGrad.addColorStop(0, '#8d969c');
    rockGrad.addColorStop(1, '#5e666b');
    g.fillStyle = rockGrad;
    g.beginPath();
    g.moveTo(0, crestY + soilThick * 0.7);
    g.lineTo(crestX, crestY + soilThick * 0.7);
    g.lineTo(footX, groundY);
    g.lineTo(w, groundY);
    g.lineTo(w, h);
    g.lineTo(0, h);
    g.closePath();
    g.fill();

    // Subtle rock strata lines
    g.strokeStyle = 'rgba(40,48,52,0.22)';
    g.lineWidth = 1.5;
    for (let i = 1; i <= 3; i++) {
      const yy = groundY + i * ((h - groundY) / 3.5);
      g.beginPath();
      g.moveTo(0, yy);
      g.lineTo(w, yy - 6);
      g.stroke();
    }

    // Road at foot of slope
    g.fillStyle = '#4c5459';
    g.fillRect(footX - 4, groundY - 3, w - footX + 4, 9);
    g.strokeStyle = '#f5d76e';
    g.setLineDash([8, 6]);
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(footX + 6, groundY + 1.5);
    g.lineTo(w - 6, groundY + 1.5);
    g.stroke();
    g.setLineDash([]);

    // 3. Topsoil layer (thins as st.slid increases)
    const remainingThick = soilThick * (1 - 0.68 * st.slid);
    const soilGrad = g.createLinearGradient(0, crestY, 0, groundY);
    soilGrad.addColorStop(0, st.cover === 'burned' ? '#5c4636' : '#9c6638');
    soilGrad.addColorStop(1, st.cover === 'burned' ? '#3f2e22' : '#734620');
    g.fillStyle = soilGrad;

    if (st.cover === 'wall') {
      // 3 stepped terraces
      g.beginPath();
      g.moveTo(0, crestY);
      g.lineTo(crestX, crestY);
      for (let t = 0; t < 3; t++) {
        const x0 = crestX + (spanX * t) / 3;
        const x1 = crestX + (spanX * (t + 1)) / 3;
        const y0 = crestY + (riseY * t) / 3;
        const y1 = crestY + (riseY * (t + 1)) / 3;
        g.lineTo(x1, y0 + 4);
        g.lineTo(x1, y1);
      }
      g.lineTo(footX, groundY);
      g.lineTo(crestX, crestY + soilThick * 0.7);
      g.lineTo(0, crestY + soilThick * 0.7);
      g.closePath();
      g.fill();

      // Draw 3 stone retaining walls + small trapped soil wedges
      for (let t = 0; t < 3; t++) {
        const x1 = crestX + (spanX * (t + 1)) / 3;
        const y0 = crestY + (riseY * t) / 3;
        const y1 = crestY + (riseY * (t + 1)) / 3;
        const wallH = Math.max(14, y1 - y0 + 4);

        // Small trapped sediment behind wall when raining/slid
        if (st.slid > 0.02 || st.raining) {
          const wedge = Math.min(1, st.slid * 4.5);
          g.fillStyle = '#6d411c';
          g.beginPath();
          g.moveTo(x1 - 4, y1);
          g.lineTo(x1 - 22 * wedge, y1);
          g.lineTo(x1 - 4, y1 - wallH * 0.45 * wedge);
          g.closePath();
          g.fill();
        }

        // Stone wall block
        g.fillStyle = '#b8c2c7';
        g.strokeStyle = '#535d63';
        g.lineWidth = 1.5;
        roundRect(g, x1 - 4, y0 + 2, 8, wallH, 2);
        g.fill();
        g.stroke();
      }
    } else {
      g.beginPath();
      g.moveTo(0, crestY);
      g.lineTo(crestX, crestY);
      g.lineTo(footX, groundY - remainingThick * 0.15);
      g.lineTo(footX, groundY);
      g.lineTo(crestX, crestY + soilThick * 0.7);
      g.lineTo(0, crestY + soilThick * 0.7);
      g.closePath();
      g.fill();
    }

    // 4. Soil particles (some stay on slope, sliding ones move downslope)
    const activeSlideFrac = st.raining ? Math.max(0, (rainTimer / RAIN_DURATION - 0.18) / 0.82) : 0;
    soilGrains.forEach((p) => {
      const willSlide = p.slideOrder < st.slid * 1.15;
      let u = p.u;
      if (willSlide && st.raining) {
        u = Math.min(1.03, p.u + activeSlideFrac * (0.45 + p.v * 0.55));
      } else if (willSlide && !st.raining && st.slid > 0) {
        return; // Already piled at foot!
      }
      const px = crestX + u * spanX;
      const surfY = crestY + u * riseY;
      const py = surfY + 3 + p.v * (remainingThick * 0.65);
      g.fillStyle = p.shade === 0 ? '#593315' : p.shade === 1 ? '#b87d4b' : '#7d4c25';
      g.beginPath();
      g.arc(px, py, p.r, 0, Math.PI * 2);
      g.fill();

      // Speed lines during active mudslide
      if (willSlide && st.raining && activeSlideFrac > 0.1 && !reducedMotion) {
        g.strokeStyle = 'rgba(110, 62, 24, 0.45)';
        g.lineWidth = 1.4;
        g.beginPath();
        g.moveTo(px - 10, py - 10 * Math.tan(rad));
        g.lineTo(px - 2, py - 2 * Math.tan(rad));
        g.stroke();
      }
    });

    // 5. Vegetation on slope (plants or burned)
    const sway = reducedMotion ? 0 : Math.sin(idleTime * 2.2) * 0.05;
    if (st.cover === 'plants' || st.cover === 'burned') {
      // Grass strip along slope
      if (st.cover === 'plants') {
        g.strokeStyle = '#459c4e';
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(crestX, crestY);
        g.lineTo(footX - 6, groundY - 3);
        g.stroke();
      }
      const treePos = [0.22, 0.48, 0.74];
      treePos.forEach((t, idx) => {
        const tx = crestX + t * spanX;
        const ty = crestY + t * riseY;
        drawTree(tx, ty, (narrow ? 0.75 : 0.95) * (idx === 1 ? 1.1 : 0.92), st.cover === 'burned', sway + idx * 0.02);
      });
    }

    // 6. Slid soil mound at the foot of the slope
    const houseX = footX + (w - footX) * 0.56;
    if (st.slid > 0.01) {
      const moundW = 24 + st.slid * (w - footX) * 0.72;
      const moundH = 6 + st.slid * 34;
      const moundGrad = g.createLinearGradient(0, groundY - moundH, 0, groundY);
      moundGrad.addColorStop(0, '#8c582b');
      moundGrad.addColorStop(1, '#5c3718');
      g.fillStyle = moundGrad;
      g.beginPath();
      g.moveTo(footX - 8, groundY);
      g.quadraticCurveTo(footX + moundW * 0.35, groundY - moundH * 1.25, footX + moundW, groundY);
      g.closePath();
      g.fill();
    }

    // 7. Little house at the foot
    drawHouse(houseX, groundY - 2, narrow ? 0.78 : 0.95, st.slid);

    // 8. Rain streaks when raining
    if (st.raining) {
      const density = st.rain === 'light' ? 32 : st.rain === 'heavy' ? 64 : 95;
      g.strokeStyle = st.rain === 'storm' ? 'rgba(56, 118, 168, 0.72)' : 'rgba(72, 145, 196, 0.6)';
      g.lineWidth = st.rain === 'storm' ? 2.1 : 1.5;
      for (let i = 0; i < density; i++) {
        const d = rainDrops[i];
        const prog = (d.y + rainTimer * d.spd * (st.rain === 'storm' ? 1.35 : 0.95)) % 1;
        const rx = ((d.x - prog * 0.14 + 1) % 1) * w;
        const ry = (0.14 + prog * 0.72) * h;
        g.beginPath();
        g.moveTo(rx, ry);
        g.lineTo(rx - 3, ry + d.len);
        g.stroke();
      }
    }

    // 9. Pop-up onomatopoeia
    popups.forEach((p) => {
      g.save();
      g.globalAlpha = Math.max(0, p.life);
      const scale = 0.85 + (1 - p.life) * 0.35;
      g.translate(p.nx * w, p.ny * h - (1 - p.life) * 18);
      g.scale(scale, scale);
      g.font = 'bold 18px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.lineWidth = 4;
      g.strokeStyle = '#ffffff';
      g.strokeText(p.text, 0, 0);
      g.fillStyle = '#c94a2b';
      g.fillText(p.text, 0, 0);
      g.restore();
    });

    // 10. HUD: Left "土壤含水量" vertical blue bar
    const hudPad = narrow ? 8 : 12;
    const barBoxW = narrow ? 88 : 104;
    const barBoxH = narrow ? 104 : 122;
    g.fillStyle = 'rgba(255, 255, 255, 0.9)';
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.2;
    roundRect(g, hudPad, hudPad, barBoxW, barBoxH, 10);
    g.fill();
    g.stroke();

    g.fillStyle = '#1f3436';
    g.font = `bold ${narrow ? 13 : 14}px system-ui, "Noto Sans TC", sans-serif`;
    g.textAlign = 'center';
    g.fillText('土壤含水量', hudPad + barBoxW / 2, hudPad + 20);

    const tubeW = 20;
    const tubeH = barBoxH - 36;
    const tubeX = hudPad + (barBoxW - tubeW) / 2;
    const tubeY = hudPad + 28;
    g.fillStyle = '#e6f2f7';
    roundRect(g, tubeX, tubeY, tubeW, tubeH, 6);
    g.fill();

    if (st.water > 0.01) {
      const fillH = tubeH * Math.min(1, st.water);
      const wGrad = g.createLinearGradient(0, tubeY + tubeH - fillH, 0, tubeY + tubeH);
      wGrad.addColorStop(0, '#3ba3e0');
      wGrad.addColorStop(1, '#1b6ca8');
      g.fillStyle = wGrad;
      roundRect(g, tubeX, tubeY + tubeH - fillH, tubeW, fillH, 6);
      g.fill();
    }
    g.strokeStyle = '#8cb7cc';
    g.lineWidth = 1.2;
    roundRect(g, tubeX, tubeY, tubeW, tubeH, 6);
    g.stroke();

    // 11. HUD: Right "滑下來的土" big text readout (NO numbers!)
    const meterW = narrow ? 112 : 134;
    const meterH = narrow ? 62 : 70;
    const meterX = w - meterW - hudPad;
    const meterY = hudPad;
    g.fillStyle = 'rgba(255, 255, 255, 0.92)';
    g.strokeStyle = '#d7e6e8';
    roundRect(g, meterX, meterY, meterW, meterH, 10);
    g.fill();
    g.stroke();

    g.fillStyle = '#5e7376';
    g.font = `bold ${narrow ? 13 : 14}px system-ui, "Noto Sans TC", sans-serif`;
    g.textAlign = 'center';
    g.fillText('滑下來的土', meterX + meterW / 2, meterY + 21);

    const statusStr = st.slid <= 0.01 ? '還沒下雨' : slidLabel(st.slid);
    g.fillStyle = st.slid >= 0.5 ? '#c94a2b' : st.slid >= 0.22 ? '#c47d1a' : '#1f555c';
    g.font = `bold ${narrow ? 18 : 21}px system-ui, "Noto Sans TC", sans-serif`;
    g.fillText(statusStr, meterX + meterW / 2, meterY + (narrow ? 49 : 54));

    // Slope angle tag near slope
    g.fillStyle = 'rgba(255,255,255,0.86)';
    const tagW = narrow ? 74 : 84;
    const tagX = crestX + 4;
    const tagY = Math.max(hudPad + barBoxH + 6, crestY - 30);
    roundRect(g, tagX, tagY, tagW, 24, 8);
    g.fill();
    g.fillStyle = '#1f3436';
    g.font = 'bold 13px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.fillText(`${slopeCategory(st.slopeDeg)} ${st.slopeDeg}°`, tagX + tagW / 2, tagY + 16);
  }

  // Main animation tick via ctx.onTick
  let soundAccum = 0;
  if (ctx?.onTick) {
    ctx.onTick((dtMs) => {
      const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
      idleTime += dt;

      if (st.raining) {
        rainTimer += dt;
        const t = Math.min(1, rainTimer / RAIN_DURATION);
        // Water rises steadily first
        const waterProg = Math.min(1, t / 0.65);
        st.water = startWater + (targetWater - startWater) * waterProg;
        // Soil starts sliding after water passes initial absorption (~22% of duration)
        const slideProg = t <= 0.22 ? 0 : Math.pow((t - 0.22) / 0.78, 1.15);
        st.slid = startSlid + (targetSlid - startSlid) * slideProg;

        soundAccum += dt;
        if (soundAccum >= 0.24) {
          soundAccum = 0;
          const rInt = st.rain === 'light' ? 0.35 : st.rain === 'heavy' ? 0.7 : 1.0;
          playRainBurst(rInt, slideProg > 0.15 && targetSlid > 0.25);
        }

        if (rainTimer >= RAIN_DURATION) {
          finishRainRun();
        }
      }

      if (popups.length > 0) {
        for (let i = popups.length - 1; i >= 0; i--) {
          popups[i].life -= dt * 0.85;
          if (popups[i].life <= 0) popups.splice(i, 1);
        }
      }

      draw();
    });
  }

  // Handle poster screenshot mode
  if (ctx?.shot === 'poster') {
    st.step = 2;
    st.phase = 'play';
    st.slopeDeg = 40;
    st.rain = 'storm';
    st.cover = 'plants';
    st.water = 0.78;
    st.slid = 0.16;
  }

  // Expose test hooks
  (window.__labs ||= {})['L4_slope'] = {
    setStep(n) {
      enterStep(n);
      draw();
    },
    setParam(key, value) {
      if (key === 'slopeDeg') st.slopeDeg = Math.max(15, Math.min(40, Number(value)));
      else if (key === 'rain') st.rain = value;
      else if (key === 'cover') st.cover = value;
      else if (key === 'phase') {
        st.phase = value;
        if (value !== 'guess' && guessIndex === null) guessIndex = STEP_DATA[st.step].correct;
      }
      st.slid = 0;
      st.water = 0;
      syncUI();
      draw();
    },
    run() {
      startRainRun();
      draw();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        slopeDeg: st.slopeDeg,
        rain: st.rain,
        cover: st.cover,
        raining: st.raining,
        water: Number(st.water.toFixed(4)),
        slid: Number(st.slid.toFixed(4))
      };
    }
  };

  function reset() {
    logs = [];
    step1Combos.clear();
    step2Covers.clear();
    step3WallDone = false;
    lastRunSlid = 0;
    renderLog();
    enterStep(1);
    draw();
  }

  function destroy() {
    ro.disconnect();
    st.raining = false;
  }

  syncMuteUI();
  renderLog();
  if (ctx?.shot === 'poster') {
    syncUI();
  } else {
    enterStep(1);
  }
  draw();

  return { reset, destroy };
}
