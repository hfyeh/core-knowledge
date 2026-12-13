export const css = ".lab{--bg-page:#f4f8f8;--bg-card:#ffffff;--border:#d7e6e8;--text-main:#1f3436;--text-sub:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text-main);background:var(--bg-page);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;max-width:100%;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-topbar{display:flex;align-items:center;gap:8px;width:100%}.ck-ui-tabs{display:flex;flex:1 1 0;min-width:0;gap:6px}.ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;white-space:nowrap}.lab-stage{position:relative;width:100%;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden}.lab-canvas{display:block;width:100%;touch-action:none}.lab-body{display:grid;grid-template-columns:1.15fr 1fr;gap:10px;align-items:stretch}.lab.is-narrow .lab-body{grid-template-columns:1fr}.lab-card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;gap:10px}.lab-msg-main{margin:0;font-size:16px;line-height:1.5;font-weight:700;color:var(--text-main)}.lab-msg-sub{margin:0;font-size:15px;line-height:1.55;color:var(--text-main)}.lab-quote{margin:0;padding:8px 10px;background:var(--primary-soft);border-left:3px solid var(--primary);border-radius:8px;font-size:14px;line-height:1.5;color:var(--primary)}.lab-btn-row{display:flex;flex-wrap:nowrap;gap:8px;width:100%}.ck-ui-choice,.ck-ui-op{flex:1 1 0;min-width:0;min-height:44px;white-space:nowrap}.ck-ui-sec{width:100%;min-height:44px;white-space:nowrap}.lab-ctrl-group{display:flex;flex-direction:column;gap:6px}.lab-ctrl-label{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:600;color:var(--text-sub)}.lab-slider-wrap{display:flex;flex-direction:column;gap:4px}.lab-slider{width:100%;height:28px;margin:0;accent-color:var(--primary);cursor:pointer}.lab-slider-ticks{display:flex;justify-content:space-between;font-size:13px;font-weight:600;color:var(--text-sub);padding:0 2px}.lab-hint{margin:0;font-size:14px;color:var(--text-sub)}.lab-log-card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:10px 12px}.lab-log-title{margin:0 0 6px 0;font-size:14px;font-weight:700;color:var(--primary)}.lab-table{width:100%;border-collapse:collapse;font-size:14px;text-align:center}.lab-table th{background:var(--primary-soft);color:var(--primary);font-weight:700;padding:6px 4px;border-bottom:1px solid var(--border)}.lab-table td{padding:6px 4px;border-bottom:1px solid var(--border);color:var(--text-main)}.lab-table tr:last-child td{border-bottom:none}.ck-ui-nav{display:flex;justify-content:flex-end;align-items:center;gap:8px;width:100%}.ck-ui-prev,.ck-ui-next{min-height:44px;white-space:nowrap}.lab.is-narrow .ck-ui-tab{font-size:12px}@media (max-width:520px){.ck-ui-tab{font-size:12px;padding-left:2px;padding-right:2px}}";
export const html = "<div class=\"lab\"><div class=\"lab-topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 水越高</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 控水量</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 冬天的雪</button></div><button type=\"button\" class=\"ck-ui-icon\" data-action=\"mute\" aria-label=\"聲音開關\" title=\"聲音開關\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"水壩發電互動剖面圖：左邊水庫與水位尺，中間水壩與閘門、壓力水管、渦輪機與發電機，右邊小鎮六棟房子\"></canvas></div><div class=\"lab-body\"><div class=\"lab-card\" data-panel=\"msg\"></div><div class=\"lab-card\" data-panel=\"ctrl\"></div></div><div class=\"lab-log-card\" data-panel=\"log\" hidden><p class=\"lab-log-title\">實驗記錄（最多 6 筆）</p><table class=\"lab-table\"><thead><tr><th>水位</th><th>閘門／冬天</th><th>亮了幾棟</th></tr></thead><tbody data-log-body></tbody></table></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-action=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-action=\"next\">下一步 →</button></div></div>";
export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const canvas = root.querySelector('.lab-canvas');
  const c2d = canvas.getContext('2d');
  const msgPanel = root.querySelector('[data-panel="msg"]');
  const ctrlPanel = root.querySelector('[data-panel="ctrl"]');
  const logPanel = root.querySelector('[data-panel="log"]');
  const logBody = root.querySelector('[data-log-body]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-action="mute"]');
  const prevBtn = root.querySelector('[data-action="prev"]');
  const nextBtn = root.querySelector('[data-action="next"]');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const LEVEL_FACTOR = { low: 0.35, mid: 0.65, high: 1.0 };
  const GATE_FACTOR = { small: 0.35, half: 0.65, full: 1.0 };
  const LEVEL_PCT_DEFAULT = { low: 25, mid: 55, high: 85 };
  const LEVEL_LABEL = { low: '低', mid: '中', high: '高' };
  const GATE_LABEL = { small: '開一點', half: '開一半', full: '全開' };
  const SEASON_LABEL = { winter: '冬天', spring: '春天', summer: '夏天', autumn: '秋天' };
  const SEASONS = ['winter', 'spring', 'summer', 'autumn'];

  const STEPS = {
    1: {
      question: '水庫水位高還是低，發的電比較多？',
      choices: [
        { id: 'high', label: '水位高' },
        { id: 'low', label: '水位低' }
      ],
      correct: 'high',
      resultText: '水從越高的地方落下，衝得越快，渦輪機轉越快，電越多。',
      quoteText: '課本說：「水力發電首先要將水置於渦輪機上方，然後重力會將水向下拉過渦輪機。」'
    },
    2: {
      question: '閘門開越大，會？',
      choices: [
        { id: 'more', label: '電越多' },
        { id: 'less', label: '電越少' }
      ],
      correct: 'more',
      resultText: '水可以存起來，想要多少電就放多少水，所以水力發電比風力穩定。',
      quoteText: '課本說：「水力發電比風力發電更具可預測性，因為水可以被儲存或控制。」'
    },
    3: {
      question: '冬天沒下雪，隔年水壩發的電會？',
      choices: [
        { id: 'same', label: '一樣多' },
        { id: 'less', label: '變少' }
      ],
      correct: 'less',
      resultText: '水庫靠雨和融雪補水，沒有冬天的雪，發電就變少。',
      quoteText: '課本說：「如果沒有冬季降水，這座水壩的發電量就會降低。」'
    }
  };

  const st = {
    step: 1,
    phase: 'guess',
    guess: null,
    level: 'mid',
    levelPct: 55,
    gate: 'full',
    running: false,
    housesLit: 0,
    winter: null,
    season: null,
    runElapsed: 0,
    runDuration: 5,
    runStartPct: 55,
    triedLevels: new Set(),
    triedGates: new Set(),
    triedWinters: new Set(),
    logs: [],
    idleTime: 0,
    turbineAngle: 0,
    pops: [],
    particles: [],
    snowflakes: [],
    sparks: []
  };

  let cssW = 640;
  let cssH = 360;
  let noiseNode = null;
  let humOsc = null;
  let humGain = null;
  let noiseGain = null;

  function pctToLevel(pct) {
    if (pct >= 70) return 'high';
    if (pct <= 35) return 'low';
    return 'mid';
  }

  function calcHouses(lvl, gt) {
    return Math.round(LEVEL_FACTOR[lvl] * GATE_FACTOR[gt] * 6);
  }

  function addPop(text, nx, ny) {
    if (reducedMotion) return;
    st.pops.push({ text, nx, ny, age: 0, maxAge: 1.25 });
  }

  function stopAudio() {
    try {
      if (noiseNode) { noiseNode.stop(); noiseNode.disconnect(); }
      if (humOsc) { humOsc.stop(); humOsc.disconnect(); }
      if (noiseGain) noiseGain.disconnect();
      if (humGain) humGain.disconnect();
    } catch (_) {}
    noiseNode = null;
    humOsc = null;
    noiseGain = null;
    humGain = null;
  }

  function updateAudio(powerRatio) {
    const a = ctx.audio;
    if (!a || !a.enabled || !a.context || !st.running) {
      if (noiseNode || humOsc) stopAudio();
      return;
    }
    const ac = a.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    if (!noiseNode) {
      const len = ac.sampleRate * 2;
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      noiseNode = ac.createBufferSource();
      noiseNode.buffer = buf;
      noiseNode.loop = true;
      const filter = ac.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 420;
      filter.Q.value = 0.9;
      noiseGain = ac.createGain();
      noiseGain.gain.value = 0.02;
      noiseNode.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ac.destination);
      noiseNode.start();

      humOsc = ac.createOscillator();
      humOsc.type = 'triangle';
      humOsc.frequency.value = 95;
      humGain = ac.createGain();
      humGain.gain.value = 0.015;
      humOsc.connect(humGain);
      humGain.connect(ac.destination);
      humOsc.start();
    }
    const now = ac.currentTime;
    noiseGain.gain.setTargetAtTime(0.015 + powerRatio * 0.045, now, 0.08);
    humOsc.frequency.setTargetAtTime(85 + powerRatio * 130, now, 0.08);
    humGain.gain.setTargetAtTime(0.01 + powerRatio * 0.03, now, 0.08);
  }

  function playChime() {
    const a = ctx.audio;
    if (!a || !a.enabled || !a.context) return;
    const ac = a.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.3, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ac.currentTime + 0.16);
    g.gain.setValueAtTime(0.05, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.28);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + 0.3);
  }

  function syncMuteIcon() {
    const enabled = ctx.audio ? ctx.audio.enabled : false;
    muteBtn.textContent = enabled ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', enabled ? '關閉聲音' : '開啟聲音');
    muteBtn.title = enabled ? '關閉聲音' : '開啟聲音';
  }

  function setupStepDefaults(stepNum) {
    stopAudio();
    st.step = stepNum;
    st.phase = 'guess';
    st.guess = null;
    st.running = false;
    st.housesLit = 0;
    st.runElapsed = 0;
    st.pops = [];
    st.particles = [];
    st.sparks = [];
    if (stepNum === 1) {
      st.gate = 'full';
      st.level = 'mid';
      st.levelPct = LEVEL_PCT_DEFAULT.mid;
      st.winter = null;
      st.season = null;
    } else if (stepNum === 2) {
      st.level = 'high';
      st.levelPct = LEVEL_PCT_DEFAULT.high;
      st.gate = 'small';
      st.winter = null;
      st.season = null;
    } else {
      st.level = 'mid';
      st.levelPct = LEVEL_PCT_DEFAULT.mid;
      st.gate = 'half';
      st.winter = null;
      st.season = null;
    }
  }

  function pushLog() {
    const cond = st.step === 3
      ? (st.winter === 'dry' ? '沒下雪冬天' : '下雪冬天')
      : GATE_LABEL[st.gate];
    st.logs.unshift({
      level: LEVEL_LABEL[st.level],
      cond,
      houses: `${st.housesLit} 棟`
    });
    if (st.logs.length > 6) st.logs.length = 6;
    renderLog();
  }

  function renderLog() {
    if (st.logs.length === 0) {
      logPanel.hidden = true;
      return;
    }
    logPanel.hidden = false;
    logBody.innerHTML = st.logs.map(r =>
      `<tr><td>${r.level}</td><td>${r.cond}</td><td>${r.houses}</td></tr>`
    ).join('');
  }

  function startRun() {
    if (st.running) return;
    if (st.phase === 'guess') {
      st.phase = 'try';
      if (!st.guess) st.guess = STEPS[st.step].choices[0].id;
    }
    if (st.step === 3 && !st.winter) {
      st.winter = 'snow';
    }
    st.running = true;
    st.runElapsed = 0;
    if (st.step === 3) {
      st.runDuration = 10;
      st.level = 'mid';
      st.levelPct = 55;
      st.gate = 'half';
      st.season = 'winter';
      st.housesLit = calcHouses(st.level, st.gate);
      addPop(st.winter === 'snow' ? '下雪了！' : '乾乾的冬天', 0.24, 0.22);
    } else {
      st.runDuration = 5;
      st.runStartPct = st.levelPct;
      st.housesLit = calcHouses(st.level, st.gate);
      addPop('嘩啦～', 0.43, 0.56);
      if (st.housesLit >= 4) addPop('嗡嗡嗡！', 0.56, 0.72);
    }
    renderUI();
  }

  function finishRun() {
    st.running = false;
    stopAudio();
    if (st.step === 1) {
      st.triedLevels.add(pctToLevel(st.runStartPct));
    } else if (st.step === 2) {
      st.triedGates.add(st.gate);
    } else if (st.step === 3) {
      st.triedWinters.add(st.winter);
    }
    st.phase = 'result';
    pushLog();
    playChime();
    addPop(`亮了 ${st.housesLit} 棟！`, 0.80, 0.45);
    renderUI();
  }

  function retryStep() {
    stopAudio();
    st.running = false;
    st.housesLit = 0;
    st.runElapsed = 0;
    st.particles = [];
    st.sparks = [];
    st.pops = [];
    if (st.step === 1) {
      st.levelPct = LEVEL_PCT_DEFAULT[st.level];
    } else if (st.step === 2) {
      st.level = 'high';
      st.levelPct = LEVEL_PCT_DEFAULT.high;
    } else {
      st.level = 'mid';
      st.levelPct = LEVEL_PCT_DEFAULT.mid;
      st.gate = 'half';
      st.season = null;
    }
    st.phase = 'try';
    renderUI();
  }

  function canAdvance() {
    if (st.step === 1) return st.triedLevels.size >= 2;
    if (st.step === 2) return st.triedGates.size >= 3;
    return false;
  }

  function renderUI() {
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === st.step);
      btn.setAttribute('aria-selected', s === st.step ? 'true' : 'false');
    });

    prevBtn.disabled = st.step === 1 || st.running;
    nextBtn.hidden = st.step === 3;
    nextBtn.disabled = !canAdvance() || st.running;

    const info = STEPS[st.step];
    let msgHtml = '';
    if (st.phase === 'guess') {
      msgHtml = `<p class="lab-msg-main">${info.question}</p>
        <div class="lab-btn-row">
          ${info.choices.map(c => `<button type="button" class="ck-ui-choice${st.guess === c.id ? ' is-selected' : ''}" data-guess="${c.id}">${c.label}</button>`).join('')}
        </div>`;
    } else if (st.phase === 'try') {
      const taskNote = st.step === 1
        ? `你猜「${info.choices.find(c => c.id === st.guess)?.label || ''}」。調好水位，按下「放水 5 秒」試試看！`
        : st.step === 2
        ? `你猜「${info.choices.find(c => c.id === st.guess)?.label || ''}」。切換閘門大小，按下「放水 5 秒」試試看！`
        : `你猜「${info.choices.find(c => c.id === st.guess)?.label || ''}」。選一種冬天，按下「過一年」觀察四季變化！`;
      msgHtml = `<p class="lab-msg-main">${info.question}</p>
        <p class="lab-msg-sub">${taskNote}</p>`;
    } else {
      const right = st.guess === info.correct;
      const lead = right ? '你猜對了！' : '看看結果：';
      let progressHint = '';
      if (st.step === 1 && st.triedLevels.size < 2) {
        progressHint = `<p class="lab-hint">已經試了 ${st.triedLevels.size} 種水位，再換另一種水位試一次就能下一步！</p>`;
      } else if (st.step === 2 && st.triedGates.size < 3) {
        progressHint = `<p class="lab-hint">已經試了 ${st.triedGates.size}／3 種閘門，三段都試過就能下一步！</p>`;
      } else if (st.step === 3 && st.triedWinters.size < 2) {
        progressHint = `<p class="lab-hint">再選另一種冬天跑過一年比比看！</p>`;
      }
      msgHtml = `<p class="lab-msg-main">${lead}${info.resultText}</p>
        <p class="lab-quote">${info.quoteText}</p>
        ${progressHint}`;
    }
    msgPanel.innerHTML = msgHtml;

    if (st.phase === 'guess') {
      ctrlPanel.innerHTML = `<p class="lab-hint">先在左邊（或上方）選一個猜測，就能開始操作水壩！</p>`;
      return;
    }

    let ctrlHtml = '';
    if (st.step === 1) {
      const idx = st.level === 'low' ? 0 : st.level === 'mid' ? 1 : 2;
      ctrlHtml += `<div class="lab-ctrl-group">
        <div class="lab-ctrl-label"><span>水庫水位</span><span>${LEVEL_LABEL[st.level]}（${Math.round(st.levelPct)}%）</span></div>
        <div class="lab-slider-wrap">
          <input type="range" class="lab-slider" min="0" max="2" step="1" value="${idx}" aria-label="水庫水位" ${st.running ? 'disabled' : ''}>
          <div class="lab-slider-ticks"><span>低</span><span>中</span><span>高</span></div>
        </div>
      </div>
      <div class="lab-ctrl-group">
        <div class="lab-ctrl-label"><span>閘門開多大（本步驟固定全開）</span></div>
        <div class="lab-btn-row">
          <button type="button" class="ck-ui-op" disabled>開一點</button>
          <button type="button" class="ck-ui-op" disabled>開一半</button>
          <button type="button" class="ck-ui-op is-on" disabled>全開</button>
        </div>
      </div>`;
    } else if (st.step === 2) {
      ctrlHtml += `<div class="lab-ctrl-group">
        <div class="lab-ctrl-label"><span>閘門開多大（水位固定高）</span></div>
        <div class="lab-btn-row">
          ${(['small', 'half', 'full']).map(g => `<button type="button" class="ck-ui-op${st.gate === g ? ' is-on' : ''}" data-gate="${g}" ${st.running ? 'disabled' : ''}>${GATE_LABEL[g]}</button>`).join('')}
        </div>
      </div>`;
    } else {
      const wChoice = st.winter || 'snow';
      if (!st.winter) st.winter = 'snow';
      ctrlHtml += `<div class="lab-ctrl-group">
        <div class="lab-ctrl-label"><span>選擇今年的冬天</span></div>
        <div class="lab-btn-row">
          <button type="button" class="ck-ui-choice${wChoice === 'snow' ? ' is-selected' : ''}" data-winter="snow" ${st.running ? 'disabled' : ''}>下雪的冬天</button>
          <button type="button" class="ck-ui-choice${wChoice === 'dry' ? ' is-selected' : ''}" data-winter="dry" ${st.running ? 'disabled' : ''}>沒下雪的冬天</button>
        </div>
      </div>`;
    }

    const runLabel = st.step === 3
      ? (st.running ? `過一年中（${SEASON_LABEL[st.season] || '冬天'}）…` : '過一年')
      : (st.running ? '放水中…' : '放水 5 秒');

    ctrlHtml += `<div class="lab-btn-row">
      <button type="button" class="ck-ui-op" data-action="run" ${st.running ? 'disabled' : ''}>${runLabel}</button>
    </div>
    <button type="button" class="ck-ui-sec" data-action="retry" ${st.running ? 'disabled' : ''}>再試一次</button>`;

    ctrlPanel.innerHTML = ctrlHtml;
  }

  function handleGuess(val) {
    st.guess = val;
    st.phase = 'try';
    if (st.step === 3 && !st.winter) st.winter = 'snow';
    renderUI();
  }

  function setLevel(lvl) {
    st.level = lvl;
    st.levelPct = LEVEL_PCT_DEFAULT[lvl];
    st.housesLit = 0;
    if (st.phase === 'result') st.phase = 'try';
    renderUI();
  }

  function setGate(gt) {
    st.gate = gt;
    st.housesLit = 0;
    if (st.phase === 'result') st.phase = 'try';
    renderUI();
  }

  function setWinter(w) {
    st.winter = w;
    st.level = 'mid';
    st.levelPct = 55;
    st.gate = 'half';
    st.season = null;
    st.housesLit = 0;
    if (st.phase === 'result') st.phase = 'try';
    renderUI();
  }

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.step) {
      setupStepDefaults(Number(btn.dataset.step));
      renderUI();
      return;
    }
    if (btn.dataset.guess) {
      handleGuess(btn.dataset.guess);
      return;
    }
    if (btn.dataset.gate && !st.running) {
      setGate(btn.dataset.gate);
      return;
    }
    if (btn.dataset.winter && !st.running) {
      setWinter(btn.dataset.winter);
      return;
    }
    const act = btn.dataset.action;
    if (act === 'mute') {
      if (ctx.audio) {
        ctx.audio.setEnabled(!ctx.audio.enabled);
        if (!ctx.audio.enabled) stopAudio();
        syncMuteIcon();
      }
    } else if (act === 'run') {
      startRun();
    } else if (act === 'retry') {
      retryStep();
    } else if (act === 'prev' && st.step > 1 && !st.running) {
      setupStepDefaults(st.step - 1);
      renderUI();
    } else if (act === 'next' && st.step < 3 && canAdvance() && !st.running) {
      setupStepDefaults(st.step + 1);
      renderUI();
    }
  }, { signal: ctx.signal });

  root.addEventListener('input', (e) => {
    if (e.target.classList.contains('lab-slider') && !st.running && st.step === 1) {
      const idx = Number(e.target.value);
      setLevel(idx === 0 ? 'low' : idx === 1 ? 'mid' : 'high');
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointerdown', (e) => {
    if (st.phase === 'guess' || st.running) return;
    const rect = canvas.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    if (st.step === 1 && nx >= 0.04 && nx <= 0.37 && ny >= 0.30 && ny <= 0.78) {
      const ratio = 1 - (ny - 0.34) / 0.40;
      setLevel(ratio >= 0.66 ? 'high' : ratio >= 0.33 ? 'mid' : 'low');
    } else if (st.step === 2 && nx >= 0.34 && nx <= 0.48 && ny >= 0.42 && ny <= 0.72) {
      const nextG = st.gate === 'small' ? 'half' : st.gate === 'half' ? 'full' : 'small';
      setGate(nextG);
    }
  }, { signal: ctx.signal });

  root.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === '1' && st.step === 2 && st.phase !== 'guess' && !st.running) {
      setGate('small');
    } else if (e.key === '2' && st.step === 2 && st.phase !== 'guess' && !st.running) {
      setGate('half');
    } else if (e.key === '3' && st.step === 2 && st.phase !== 'guess' && !st.running) {
      setGate('full');
    } else if (e.key === ' ') {
      if (e.target.tagName === 'BUTTON') return;
      e.preventDefault();
      if (st.phase !== 'guess' && !st.running) startRun();
    } else if (e.key === 'r' || e.key === 'R') {
      if (st.phase !== 'guess' && !st.running) retryStep();
    }
  }, { signal: ctx.signal });

  function updateSim(dtSec) {
    st.idleTime += dtSec;

    if (st.running) {
      st.runElapsed += dtSec;
      const t = Math.min(1, st.runElapsed / st.runDuration);

      if (st.step === 3) {
        const sIdx = Math.min(3, Math.floor(t * 4));
        const newSeason = SEASONS[sIdx];
        if (newSeason !== st.season) {
          st.season = newSeason;
          if (st.winter === 'snow' && newSeason === 'spring') addPop('雪融化補水！', 0.22, 0.35);
          if (st.winter === 'dry' && newSeason === 'spring') addPop('沒有融雪…', 0.22, 0.35);
          renderUI();
        }
        if (st.winter === 'snow') {
          if (t < 0.25) {
            st.levelPct = 55;
          } else if (t < 0.50) {
            const p = (t - 0.25) / 0.25;
            st.levelPct = 55 + p * 33;
          } else {
            const p = (t - 0.50) / 0.50;
            st.levelPct = 88 - p * 10;
          }
        } else {
          st.levelPct = 55 - t * 35;
        }
        st.level = pctToLevel(st.levelPct);
        st.housesLit = calcHouses(st.level, st.gate);
      } else {
        const drop = st.gate === 'full' ? 6 : st.gate === 'half' ? 4 : 2;
        st.levelPct = Math.max(12, st.runStartPct - t * drop);
        st.level = pctToLevel(st.levelPct);
        st.housesLit = calcHouses(st.level, st.gate);
      }

      const powerRatio = st.housesLit / 6;
      updateAudio(powerRatio);

      const spawnRate = st.gate === 'full' ? 3 : st.gate === 'half' ? 2 : 1;
      for (let i = 0; i < spawnRate; i++) {
        if (st.particles.length < 90) {
          st.particles.push({
            u: Math.random() * 0.08,
            off: (Math.random() - 0.5) * 0.7,
            speed: 0.55 + powerRatio * 0.75 + Math.random() * 0.15,
            size: 2.5 + Math.random() * 2.2
          });
        }
      }
      if (!reducedMotion && st.housesLit > 0 && Math.random() < 0.18 + powerRatio * 0.35) {
        st.sparks.push({ u: 0, speed: 0.7 + powerRatio * 0.8 });
      }

      st.turbineAngle += dtSec * (3 + powerRatio * 14);

      if (st.runElapsed >= st.runDuration) {
        finishRun();
      }
    }

    for (let i = st.particles.length - 1; i >= 0; i--) {
      const p = st.particles[i];
      p.u += dtSec * p.speed;
      if (p.u > 1.35) st.particles.splice(i, 1);
    }
    for (let i = st.sparks.length - 1; i >= 0; i--) {
      const sp = st.sparks[i];
      sp.u += dtSec * sp.speed;
      if (sp.u > 1) st.sparks.splice(i, 1);
    }
    for (let i = st.pops.length - 1; i >= 0; i--) {
      st.pops[i].age += dtSec;
      if (st.pops[i].age >= st.pops[i].maxAge) st.pops.splice(i, 1);
    }
  }

  function drawSkyAndMountains(w, h) {
    let topC = '#bce6f7';
    let botC = '#eaf7fc';
    if (st.step === 3 && st.season === 'autumn') {
      topC = '#f5d9a8';
      botC = '#fdf3df';
    } else if (st.step === 3 && st.season === 'winter') {
      topC = '#c5d7e8';
      botC = '#eef4fa';
    } else if (st.step === 3 && st.season === 'summer') {
      topC = '#9fdbf5';
      botC = '#e4f6fd';
    }
    const sky = c2d.createLinearGradient(0, 0, 0, h * 0.75);
    sky.addColorStop(0, topC);
    sky.addColorStop(1, botC);
    c2d.fillStyle = sky;
    c2d.fillRect(0, 0, w, h);

    // Drifting clouds
    const drift = reducedMotion ? 0 : (st.idleTime * 8) % (w + 160);
    c2d.fillStyle = 'rgba(255,255,255,0.78)';
    [[0.18, 0.14, 1], [0.55, 0.11, 0.85], [0.82, 0.16, 0.9]].forEach(([bx, by, sc]) => {
      const cx = ((bx * w + drift) % (w + 120)) - 60;
      const cy = by * h;
      c2d.beginPath();
      c2d.arc(cx, cy, 16 * sc, 0, Math.PI * 2);
      c2d.arc(cx + 15 * sc, cy - 4 * sc, 20 * sc, 0, Math.PI * 2);
      c2d.arc(cx + 33 * sc, cy, 15 * sc, 0, Math.PI * 2);
      c2d.fill();
    });

    // Distant mountains
    const mGrad = c2d.createLinearGradient(0, h * 0.14, 0, h * 0.56);
    mGrad.addColorStop(0, '#6c8fa3');
    mGrad.addColorStop(1, '#9ab7c4');
    c2d.fillStyle = mGrad;
    c2d.beginPath();
    c2d.moveTo(0, h * 0.52);
    c2d.lineTo(w * 0.11, h * 0.17);
    c2d.lineTo(w * 0.24, h * 0.42);
    c2d.lineTo(w * 0.35, h * 0.22);
    c2d.lineTo(w * 0.48, h * 0.52);
    c2d.closePath();
    c2d.fill();

    // Snow caps
    const hasSnow = st.step !== 3
      ? true
      : (st.winter === 'snow' && (st.season === 'winter' || st.season === 'spring' || !st.season));
    const snowScale = (st.step === 3 && st.season === 'spring') ? 0.55 : 1;

    if (hasSnow) {
      c2d.fillStyle = '#ffffff';
      // Peak 1 snow
      c2d.beginPath();
      c2d.moveTo(w * 0.11, h * 0.17);
      c2d.lineTo(w * (0.11 - 0.042 * snowScale), h * (0.17 + 0.095 * snowScale));
      c2d.lineTo(w * 0.11, h * (0.17 + 0.075 * snowScale));
      c2d.lineTo(w * (0.11 + 0.046 * snowScale), h * (0.17 + 0.092 * snowScale));
      c2d.closePath();
      c2d.fill();

      // Peak 2 snow
      c2d.beginPath();
      c2d.moveTo(w * 0.35, h * 0.22);
      c2d.lineTo(w * (0.35 - 0.036 * snowScale), h * (0.22 + 0.085 * snowScale));
      c2d.lineTo(w * 0.35, h * (0.22 + 0.068 * snowScale));
      c2d.lineTo(w * (0.35 + 0.040 * snowScale), h * (0.22 + 0.082 * snowScale));
      c2d.closePath();
      c2d.fill();
    }

    // Snowfall in winter
    if (!reducedMotion && st.step === 3 && st.winter === 'snow' && st.season === 'winter') {
      c2d.fillStyle = 'rgba(255,255,255,0.9)';
      for (let i = 0; i < 24; i++) {
        const sx = ((i * 37 + st.idleTime * 22) % (w * 0.45));
        const sy = ((i * 29 + st.idleTime * 48) % (h * 0.52));
        c2d.beginPath();
        c2d.arc(sx, sy, 2.3, 0, Math.PI * 2);
        c2d.fill();
      }
    }

    // Snowmelt stream in spring
    if (st.step === 3 && st.winter === 'snow' && st.season === 'spring') {
      c2d.strokeStyle = '#5ec8f8';
      c2d.lineWidth = 3.5;
      c2d.beginPath();
      c2d.moveTo(w * 0.11, h * 0.23);
      c2d.quadraticCurveTo(w * 0.14, h * 0.35, w * 0.16, h * 0.45);
      c2d.stroke();
    }
  }

  function drawScene() {
    const w = cssW;
    const h = cssH;
    const narrow = w < 460;
    const fontSz = narrow ? 13 : 14;

    drawSkyAndMountains(w, h);

    // Valley floor & downstream green hills
    const groundY = h * 0.78;
    const hillGrad = c2d.createLinearGradient(0, h * 0.52, 0, h);
    const isAutumn = st.step === 3 && st.season === 'autumn';
    hillGrad.addColorStop(0, isAutumn ? '#9fb558' : '#74b86a');
    hillGrad.addColorStop(1, isAutumn ? '#7d8f3f' : '#4f8f49');
    c2d.fillStyle = hillGrad;
    c2d.beginPath();
    c2d.moveTo(w * 0.45, groundY);
    c2d.quadraticCurveTo(w * 0.72, h * 0.54, w, h * 0.58);
    c2d.lineTo(w, h);
    c2d.lineTo(0, h);
    c2d.lineTo(0, h * 0.42);
    c2d.lineTo(w * 0.08, groundY);
    c2d.closePath();
    c2d.fill();

    // Reservoir basin & water
    const resLeft = w * 0.04;
    const damLeft = w * 0.36;
    const resBottom = groundY;
    const resTopMax = h * 0.32;
    const waterRatio = Math.max(0.12, Math.min(1, st.levelPct / 100));
    const waterY = resBottom - waterRatio * (resBottom - resTopMax);

    const wGrad = c2d.createLinearGradient(0, waterY, 0, resBottom);
    wGrad.addColorStop(0, '#38b6ec');
    wGrad.addColorStop(1, '#166d9c');
    c2d.fillStyle = wGrad;
    c2d.beginPath();
    c2d.moveTo(resLeft, waterY);
    const waveAmp = reducedMotion ? 0 : 2.2;
    for (let x = resLeft; x <= damLeft; x += 12) {
      const wy = waterY + Math.sin(x * 0.06 + st.idleTime * 3.5) * waveAmp;
      c2d.lineTo(x, wy);
    }
    c2d.lineTo(damLeft, resBottom);
    c2d.lineTo(resLeft + w * 0.04, resBottom);
    c2d.closePath();
    c2d.fill();

    // Water surface highlight
    c2d.strokeStyle = 'rgba(255,255,255,0.65)';
    c2d.lineWidth = 2;
    c2d.beginPath();
    c2d.moveTo(resLeft + 4, waterY + 2);
    c2d.lineTo(damLeft - 4, waterY + 2);
    c2d.stroke();

    // Water level gauge (水位尺)
    const gaugeX = damLeft - (narrow ? 28 : 34);
    const gaugeTop = resTopMax;
    const gaugeH = resBottom - resTopMax;
    c2d.fillStyle = 'rgba(255,255,255,0.92)';
    c2d.strokeStyle = '#1f555c';
    c2d.lineWidth = 1.5;
    c2d.fillRect(gaugeX, gaugeTop, 10, gaugeH);
    c2d.strokeRect(gaugeX, gaugeTop, 10, gaugeH);

    // Gauge ticks: 高 (85%), 中 (55%), 低 (25%)
    const ticks = [
      { pct: 0.85, lbl: '高' },
      { pct: 0.55, lbl: '中' },
      { pct: 0.25, lbl: '低' }
    ];
    c2d.font = `bold ${fontSz}px system-ui, sans-serif`;
    c2d.textAlign = 'right';
    c2d.textBaseline = 'middle';
    ticks.forEach(tk => {
      const ty = resBottom - tk.pct * gaugeH;
      c2d.strokeStyle = '#1f555c';
      c2d.beginPath();
      c2d.moveTo(gaugeX, ty);
      c2d.lineTo(gaugeX + 10, ty);
      c2d.stroke();
      c2d.fillStyle = '#0f2d30';
      c2d.fillText(tk.lbl, gaugeX - 4, ty);
    });

    // Current water pointer on gauge
    c2d.fillStyle = '#f26a4b';
    c2d.beginPath();
    c2d.moveTo(gaugeX + 11, waterY);
    c2d.lineTo(gaugeX + 18, waterY - 5);
    c2d.lineTo(gaugeX + 18, waterY + 5);
    c2d.closePath();
    c2d.fill();

    // Concrete Dam body (Trapezoid)
    const damTopY = h * 0.27;
    const damTopW = w * 0.06;
    const damBotW = w * 0.24;
    const damGrad = c2d.createLinearGradient(damLeft, damTopY, damLeft + damBotW, resBottom);
    damGrad.addColorStop(0, '#cfd8dc');
    damGrad.addColorStop(0.5, '#b0bec5');
    damGrad.addColorStop(1, '#90a4ae');
    c2d.fillStyle = damGrad;
    c2d.strokeStyle = '#607d8b';
    c2d.lineWidth = 2;
    c2d.beginPath();
    c2d.moveTo(damLeft, damTopY);
    c2d.lineTo(damLeft + damTopW, damTopY);
    c2d.lineTo(damLeft + damBotW, resBottom);
    c2d.lineTo(damLeft, resBottom);
    c2d.closePath();
    c2d.fill();
    c2d.stroke();

    // Penstock (sloped pipe inside dam)
    const inX = damLeft + w * 0.015;
    const inY = h * 0.62;
    const turbX = damLeft + damBotW - w * 0.055;
    const turbY = resBottom - h * 0.07;

    c2d.strokeStyle = '#37474f';
    c2d.lineWidth = narrow ? 16 : 20;
    c2d.lineCap = 'round';
    c2d.beginPath();
    c2d.moveTo(inX, inY);
    c2d.lineTo(turbX, turbY);
    c2d.stroke();

    c2d.strokeStyle = '#546e7a';
    c2d.lineWidth = narrow ? 11 : 14;
    c2d.beginPath();
    c2d.moveTo(inX, inY);
    c2d.lineTo(turbX, turbY);
    c2d.stroke();

    // Sluice Gate at Intake (閘門)
    const gateOpenRatio = st.gate === 'full' ? 1 : st.gate === 'half' ? 0.55 : 0.22;
    const gateH = narrow ? 18 : 22;
    const gateLift = gateOpenRatio * (gateH * 0.78);
    c2d.fillStyle = '#e65100';
    c2d.fillRect(inX - 4, inY - gateH * 0.5 - gateLift, 7, gateH);
    c2d.strokeStyle = '#37474f';
    c2d.lineWidth = 2;
    c2d.beginPath();
    c2d.moveTo(inX - 0.5, inY - gateH * 0.5 - gateLift);
    c2d.lineTo(inX - 0.5, damTopY - 6);
    c2d.stroke();

    // Downstream river
    const riverStart = damLeft + damBotW - 4;
    const riverH = h * 0.08;
    const rGrad = c2d.createLinearGradient(0, resBottom - riverH, 0, resBottom + 10);
    rGrad.addColorStop(0, '#4fc3f7');
    rGrad.addColorStop(1, '#0288d1');
    c2d.fillStyle = rGrad;
    c2d.fillRect(riverStart, resBottom - riverH * 0.6, w - riverStart, riverH);

    // Water flow particles through penstock & downstream
    st.particles.forEach(p => {
      let px, py;
      if (p.u <= 1) {
        px = inX + (turbX - inX) * p.u;
        py = inY + (turbY - inY) * p.u + p.off * 4;
      } else {
        const du = p.u - 1;
        px = turbX + du * (w - turbX) * 0.85;
        py = resBottom - riverH * 0.25 + Math.sin(du * 14) * 3;
      }
      c2d.fillStyle = p.u > 0.92 && p.u < 1.1 ? '#ffffff' : '#81d4fa';
      c2d.beginPath();
      c2d.arc(px, py, p.size, 0, Math.PI * 2);
      c2d.fill();
    });

    // Turbine chamber & spinning turbine
    c2d.fillStyle = '#eceff1';
    c2d.strokeStyle = '#37474f';
    c2d.lineWidth = 2;
    c2d.beginPath();
    c2d.arc(turbX, turbY, narrow ? 13 : 16, 0, Math.PI * 2);
    c2d.fill();
    c2d.stroke();

    c2d.save();
    c2d.translate(turbX, turbY);
    c2d.rotate(st.turbineAngle);
    c2d.strokeStyle = '#00838f';
    c2d.lineWidth = 2.5;
    for (let b = 0; b < 6; b++) {
      const a = (b * Math.PI) / 3;
      c2d.beginPath();
      c2d.moveTo(0, 0);
      c2d.lineTo(Math.cos(a) * (narrow ? 10 : 12), Math.sin(a) * (narrow ? 10 : 12));
      c2d.stroke();
    }
    c2d.restore();

    // Generator box above turbine
    const genX = turbX;
    const genY = turbY - (narrow ? 28 : 34);
    c2d.fillStyle = st.housesLit > 0 ? '#ffd54f' : '#90a4ae';
    c2d.strokeStyle = '#37474f';
    c2d.lineWidth = 2;
    c2d.fillRect(genX - 11, genY - 9, 22, 18);
    c2d.strokeRect(genX - 11, genY - 9, 22, 18);

    // Shaft connecting turbine and generator
    c2d.beginPath();
    c2d.moveTo(turbX, turbY - 12);
    c2d.lineTo(genX, genY + 9);
    c2d.stroke();

    // Power line to town
    const townStartX = w * 0.63;
    const townLineY = h * 0.56;
    c2d.strokeStyle = '#455a64';
    c2d.lineWidth = 1.8;
    c2d.beginPath();
    c2d.moveTo(genX + 11, genY);
    c2d.quadraticCurveTo((genX + townStartX) * 0.5, genY - 16, townStartX, townLineY);
    c2d.stroke();

    // Electricity sparks along power line
    st.sparks.forEach(sp => {
      const t = sp.u;
      const sx = (1 - t) * (1 - t) * (genX + 11) + 2 * (1 - t) * t * ((genX + townStartX) * 0.5) + t * t * townStartX;
      const sy = (1 - t) * (1 - t) * genY + 2 * (1 - t) * t * (genY - 16) + t * t * townLineY;
      c2d.fillStyle = '#ffeb3b';
      c2d.beginPath();
      c2d.arc(sx, sy, 3.5, 0, Math.PI * 2);
      c2d.fill();
    });

    // 6 Houses in Town (2 rows of 3)
    const houseW = narrow ? 24 : 30;
    const houseH = narrow ? 18 : 22;
    const gapX = narrow ? 10 : 16;
    for (let idx = 0; idx < 6; idx++) {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const hx = townStartX + col * (houseW + gapX);
      const hy = (row === 0 ? h * 0.54 : h * 0.67);
      const lit = idx < st.housesLit;

      if (lit) {
        c2d.fillStyle = 'rgba(255, 238, 88, 0.35)';
        c2d.beginPath();
        c2d.arc(hx + houseW * 0.5, hy + houseH * 0.4, houseW * 0.85, 0, Math.PI * 2);
        c2d.fill();
      }

      // House body
      c2d.fillStyle = lit ? '#fff8e1' : '#cfd8dc';
      c2d.strokeStyle = '#455a64';
      c2d.lineWidth = 1.5;
      c2d.fillRect(hx, hy, houseW, houseH);
      c2d.strokeRect(hx, hy, houseW, houseH);

      // Roof
      c2d.fillStyle = lit ? '#e57373' : '#78909c';
      c2d.beginPath();
      c2d.moveTo(hx - 3, hy);
      c2d.lineTo(hx + houseW * 0.5, hy - houseH * 0.55);
      c2d.lineTo(hx + houseW + 3, hy);
      c2d.closePath();
      c2d.fill();
      c2d.stroke();

      // Window
      c2d.fillStyle = lit ? '#ffca28' : '#546e7a';
      c2d.fillRect(hx + houseW * 0.32, hy + houseH * 0.28, houseW * 0.36, houseH * 0.42);
    }

    // Clear labels (all >= 13px, well separated)
    c2d.font = `bold ${fontSz}px system-ui, sans-serif`;
    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';

    // Reservoir label
    c2d.fillStyle = '#ffffff';
    {
      const rx = resLeft + (gaugeX - resLeft) * 0.46, ry = Math.min(resBottom - 16, waterY + 20);
      if (narrow) {
        c2d.fillText('水庫', rx, ry - 9);
        c2d.fillText(`（${LEVEL_LABEL[st.level]}）`, rx, ry + 9);
      } else {
        c2d.fillText(`水庫（${LEVEL_LABEL[st.level]}）`, rx, ry);
      }
    }

    // Gate & Turbine labels
    c2d.fillStyle = '#1f3436';
    c2d.textAlign = 'left';
    c2d.fillText(`閘門：${GATE_LABEL[st.gate]}`, damLeft + damTopW + 6, damTopY + 14);
    if (narrow) {
      c2d.textAlign = 'center';
      c2d.fillText('渦輪機', turbX, turbY + 30);
      c2d.textAlign = 'left';
    } else {
      c2d.fillText('渦輪機', turbX + 19, turbY + 2);
    }

    // Town power badge
    const badgeW = narrow ? 116 : 134;
    const badgeH = 26;
    const badgeX = w - badgeW - 10;
    const badgeY = 10;
    c2d.fillStyle = st.housesLit > 0 ? '#1f555c' : '#5e7376';
    c2d.beginPath();
    c2d.roundRect(badgeX, badgeY, badgeW, badgeH, 13);
    c2d.fill();
    c2d.fillStyle = '#ffffff';
    c2d.textAlign = 'center';
    c2d.fillText(`小鎮亮燈：${st.housesLit} / 6 棟`, badgeX + badgeW * 0.5, badgeY + badgeH * 0.5);

    // Season badge in Step 3
    if (st.step === 3 && st.season) {
      const sBadgeW = 92;
      const sBadgeX = 10;
      c2d.fillStyle = '#ffffff';
      c2d.strokeStyle = '#1f555c';
      c2d.lineWidth = 1.5;
      c2d.beginPath();
      c2d.roundRect(sBadgeX, badgeY, sBadgeW, badgeH, 13);
      c2d.stroke();
      c2d.fill();
      c2d.fillStyle = '#1f555c';
      c2d.fillText(`季節：${SEASON_LABEL[st.season]}`, sBadgeX + sBadgeW * 0.5, badgeY + badgeH * 0.5);
    }

    // Onomatopoeia pops
    st.pops.forEach(pop => {
      const alpha = Math.max(0, 1 - pop.age / pop.maxAge);
      const scale = 0.85 + Math.sin(Math.min(1, pop.age * 3) * Math.PI * 0.5) * 0.25;
      c2d.save();
      c2d.translate(pop.nx * w, pop.ny * h - pop.age * 18);
      c2d.scale(scale, scale);
      c2d.globalAlpha = alpha;
      c2d.font = `bold ${fontSz + 2}px system-ui, sans-serif`;
      c2d.fillStyle = '#d84315';
      c2d.strokeStyle = '#ffffff';
      c2d.lineWidth = 3;
      c2d.strokeText(pop.text, 0, 0);
      c2d.fillText(pop.text, 0, 0);
      c2d.restore();
    });
  }

  function resize() {
    const rect = labEl.getBoundingClientRect();
    const w = Math.max(280, Math.floor(rect.width - 24));
    labEl.classList.toggle('is-narrow', w < 560);
    const ratio = w < 440 ? 0.85 : 0.5625;
    const h = Math.max(240, Math.min(520, Math.round(w * ratio)));
    cssW = w;
    cssH = h;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.height = `${h}px`;
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawScene();
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(labEl);

  ctx.onTick((dt) => {
    const dtSec = Math.min(0.05, (dt || 16.67) / 1000);
    updateSim(dtSec);
    drawScene();
  });

  function reset() {
    st.logs = [];
    st.triedLevels.clear();
    st.triedGates.clear();
    st.triedWinters.clear();
    setupStepDefaults(1);
    renderLog();
    renderUI();
    drawScene();
  }

  function destroy() {
    stopAudio();
    ro.disconnect();
  }

  // Initial mount
  syncMuteIcon();
  setupStepDefaults(1);

  if (ctx.shot === 'poster') {
    st.step = 1;
    st.phase = 'try';
    st.guess = 'high';
    st.level = 'high';
    st.levelPct = 85;
    st.gate = 'full';
    st.housesLit = 6;
    st.winter = 'snow';
    st.season = 'spring';
    for (let i = 0; i < 36; i++) {
      st.particles.push({ u: i / 36, off: (i % 3 - 1) * 0.4, speed: 1, size: 3.2 });
    }
    for (let i = 0; i < 4; i++) {
      st.sparks.push({ u: i * 0.25, speed: 1 });
    }
  }

  renderLog();
  renderUI();
  resize();

  (window.__labs ||= {})['L3_hydrodam'] = {
    setStep(n) {
      const clamped = Math.max(1, Math.min(3, Number(n) || 1));
      setupStepDefaults(clamped);
      renderUI();
      drawScene();
    },
    setParam(key, value) {
      if (key === 'level' && LEVEL_PCT_DEFAULT[value] !== undefined) {
        st.level = value;
        st.levelPct = LEVEL_PCT_DEFAULT[value];
        if (st.running) st.housesLit = calcHouses(st.level, st.gate);
      } else if (key === 'levelPct') {
        st.levelPct = Math.max(0, Math.min(100, Number(value)));
        st.level = pctToLevel(st.levelPct);
        if (st.running) st.housesLit = calcHouses(st.level, st.gate);
      } else if (key === 'gate' && GATE_FACTOR[value] !== undefined) {
        st.gate = value;
        if (st.running) st.housesLit = calcHouses(st.level, st.gate);
      } else if (key === 'winter' && (value === 'snow' || value === 'dry')) {
        st.winter = value;
      } else if (key === 'phase' && (value === 'guess' || value === 'try' || value === 'result')) {
        st.phase = value;
      }
      renderUI();
      drawScene();
    },
    run() {
      startRun();
      drawScene();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        level: st.level,
        levelPct: Math.round(st.levelPct),
        gate: st.gate,
        running: st.running,
        housesLit: st.housesLit,
        winter: st.winter,
        season: st.season
      };
    }
  };

  return { reset, destroy };
}
