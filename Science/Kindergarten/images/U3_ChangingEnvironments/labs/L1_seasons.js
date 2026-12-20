export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab-tabs-wrap{flex:1 1 auto;min-width:0;overflow:hidden}.ck-ui-tabs{display:flex;gap:6px;flex-wrap:nowrap}.ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:6px 8px}.lab-audio-btn{flex:0 0 auto;min-width:44px;min-height:44px}.lab-stage{position:relative;width:100%;border-radius:12px;overflow:hidden;border:1px solid var(--border);background:#e6f5f7;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--primary)}.lab-badge-bar{position:absolute;top:8px;left:8px;right:8px;display:flex;justify-content:space-between;align-items:center;pointer-events:none;gap:6px}.lab-season-pill{background:rgba(255,255,255,0.9);color:var(--primary);border:1px solid var(--border);border-radius:999px;padding:4px 12px;font-size:16px;font-weight:700;white-space:nowrap}.lab-bottom{display:grid;grid-template-columns:1.25fr 1fr;gap:10px;align-items:stretch}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px}.lab-q{font-size:22px;font-weight:700;line-height:1.35;margin:0;color:var(--text)}.lab-choices{display:flex;flex-direction:column;gap:8px}.ck-ui-choice{width:100%;min-height:54px;display:flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}.lab-feedback{display:flex;flex-direction:column;gap:6px}.lab-result-line{margin:0;font-size:21px;font-weight:700;color:var(--primary);line-height:1.35}.lab-sub-line{margin:0;font-size:18px;color:var(--text);line-height:1.35}.lab-quote{margin:2px 0 0;padding:8px 10px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;font-size:16px;font-weight:600;color:var(--primary);line-height:1.4}.lab-conclude{margin:2px 0 0;padding:8px 10px;background:#fff3ee;border-left:4px solid var(--accent);border-radius:8px;font-size:18px;font-weight:700;color:var(--text)}.lab-ops-group{display:flex;flex-direction:column;gap:8px}.lab-op-row{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.lab-op-row.two{grid-template-columns:repeat(2,1fr)}.ck-ui-op{min-height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;white-space:nowrap;padding:6px 4px}.ck-ui-op.demo-btn{flex-direction:row;width:100%;min-height:52px}.lab-sec-row{display:flex;gap:8px}.ck-ui-sec{flex:1 1 auto;min-height:48px;white-space:nowrap}.ck-ui-nav{margin-top:auto;display:flex;gap:8px;justify-content:space-between;padding-top:4px}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-height:52px;white-space:nowrap}.lab-hint{margin:0;font-size:17px;color:var(--muted);line-height:1.35}.is-hidden{display:none !important}@media (max-width:559px){.lab{padding:8px}.lab-bottom{grid-template-columns:1fr}.lab-q{font-size:20px}.lab-result-line{font-size:19px}.lab-sub-line{font-size:17px}}@media (max-width:520px){.ck-ui-tab{font-size:12px;padding:6px 4px;min-height:40px}.lab-season-pill{font-size:13px;padding:3px 9px}.ck-ui-op{min-height:50px;font-size:14px}}";
export const html = "<div class=\"lab\"><div class=\"lab-header\"><div class=\"lab-tabs-wrap\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\">① 樹改變</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\">② 狐狸毛</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\">③ 熊睡覺</button></div></div><button type=\"button\" class=\"ck-ui-icon lab-audio-btn\" data-role=\"audio\" aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" tabindex=\"0\" aria-label=\"四季變化互動場景：大樹、北極狐與熊洞\"></canvas><div class=\"lab-badge-bar\"><span class=\"lab-season-pill\" data-role=\"seasonPill\">🌸 春天</span><span class=\"lab-season-pill is-hidden\" data-role=\"markPill\">已比較</span></div></div><div class=\"lab-bottom\"><div class=\"lab-card\" data-role=\"msgCard\"><p class=\"lab-q\" data-role=\"question\"></p><div class=\"lab-choices\" data-role=\"choices\"></div><div class=\"lab-feedback is-hidden\" data-role=\"feedback\"><p class=\"lab-result-line\" data-role=\"verdict\"></p><p class=\"lab-sub-line\" data-role=\"result\"></p><p class=\"lab-quote\" data-role=\"quote\"></p><p class=\"lab-conclude is-hidden\" data-role=\"conclude\">季節改變，生物也會改變！</p></div></div><div class=\"lab-card\" data-role=\"ctrlCard\"><div class=\"lab-ops-group is-hidden\" data-role=\"ops\"></div><div class=\"lab-sec-row is-hidden\" data-role=\"secRow\"><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\">再試一次</button></div><p class=\"lab-hint\" data-role=\"guessHint\">先猜一猜，再來動手試！</p><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const qs = (sel) => root.querySelector(sel);
  const canvas = qs('[data-role="canvas"]');
  const stageEl = qs('[data-role="stage"]');
  const tabEls = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const audioBtn = qs('[data-role="audio"]');
  const seasonPill = qs('[data-role="seasonPill"]');
  const markPill = qs('[data-role="markPill"]');
  const questionEl = qs('[data-role="question"]');
  const choicesEl = qs('[data-role="choices"]');
  const feedbackEl = qs('[data-role="feedback"]');
  const verdictEl = qs('[data-role="verdict"]');
  const resultEl = qs('[data-role="result"]');
  const quoteEl = qs('[data-role="quote"]');
  const concludeEl = qs('[data-role="conclude"]');
  const opsEl = qs('[data-role="ops"]');
  const secRow = qs('[data-role="secRow"]');
  const retryBtn = qs('[data-role="retry"]');
  const guessHint = qs('[data-role="guessHint"]');
  const prevBtn = qs('[data-role="prev"]');
  const nextBtn = qs('[data-role="next"]');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SEASONS = ['spring', 'summer', 'autumn', 'winter'];
  const SEASON_META = {
    spring: { label: '春', icon: '🌸', pill: '🌸 春天', skyTop: [130, 198, 240], skyBot: [215, 242, 250], hill: [138, 194, 132], ground: [152, 206, 128], snow: 0, sunAlpha: 0.72, leafColor: [120, 196, 98], leafTarget: 1, foxDefault: 'brown', bearAsleep: false },
    summer: { label: '夏', icon: '☀️', pill: '☀️ 夏天', skyTop: [74, 168, 232], skyBot: [192, 236, 255], hill: [86, 162, 92], ground: [98, 178, 88], snow: 0, sunAlpha: 1.0, leafColor: [56, 148, 68], leafTarget: 1, foxDefault: 'brown', bearAsleep: false },
    autumn: { label: '秋', icon: '🍂', pill: '🍂 秋天', skyTop: [224, 178, 142], skyBot: [252, 224, 186], hill: [186, 148, 92], ground: [196, 162, 102], snow: 0, sunAlpha: 0.68, leafColor: [226, 122, 48], leafTarget: 0.45, foxDefault: 'brown', bearAsleep: false },
    winter: { label: '冬', icon: '❄️', pill: '❄️ 冬天', skyTop: [148, 178, 204], skyBot: [232, 242, 248], hill: [220, 232, 240], ground: [240, 246, 250], snow: 1, sunAlpha: 0.38, leafColor: [190, 170, 150], leafTarget: 0, foxDefault: 'white', bearAsleep: true }
  };

  const STEPS = {
    1: {
      question: '到了冬天，樹會怎樣？',
      choices: [
        { id: 'drop', icon: '🪵', label: '葉子掉光' },
        { id: 'more', icon: '🌳', label: '長更多葉子' }
      ],
      correct: 'drop',
      result: '冬天樹葉掉光了。',
      quote: '課本說：落葉幫樹度過冬天。',
      mode: 'season'
    },
    2: {
      question: '冬天，哪隻狐狸比較好躲？',
      choices: [
        { id: 'white', icon: '⚪', label: '白狐狸' },
        { id: 'brown', icon: '🟤', label: '棕狐狸' }
      ],
      correct: 'white',
      result: '白毛在雪裡看不見！',
      quote: '課本說：白毛幫狐狸躲藏。',
      mode: 'fox'
    },
    3: {
      question: '冬天食物少了，熊會怎麼做？',
      choices: [
        { id: 'sleep', icon: '💤', label: '睡一整個冬天' },
        { id: 'forage', icon: '🫐', label: '到處找食物' }
      ],
      correct: 'sleep',
      result: '冬天熊在洞裡睡覺。',
      quote: '課本說：睡覺幫熊度過冬天。',
      mode: 'season'
    }
  };

  // Core lab state
  let step = 1;
  let phase = 'guess'; // 'guess' | 'act' | 'result'
  let guess = null;
  let season = 'spring';
  let foxColor = 'brown';
  let bearAsleep = false;
  let leaves = 1;

  // Visual transition state
  const vis = {
    skyTop: [...SEASON_META.spring.skyTop],
    skyBot: [...SEASON_META.spring.skyBot],
    hill: [...SEASON_META.spring.hill],
    ground: [...SEASON_META.spring.ground],
    leafColor: [...SEASON_META.spring.leafColor],
    snow: 0,
    sunAlpha: 0.72,
    leaves: 1,
    foxWhite: 0, // 0 = brown, 1 = white
    bearSleepT: 0, // 0 = awake, 1 = asleep
    bearFat: 0,
    hawkAlpha: 0,
    hawkAngle: 0,
    hawkX: -0.2,
    hawkY: 0.22
  };

  // Persistent comparison marks across steps
  const visitedSeasons = new Set(['spring']);
  let triedBrownInWinter = false;
  let demoTimer = 0;
  let demoQueue = [];
  let time = 0;
  let width = 640;
  let height = 340;
  let dpr = 1;
  let popText = null; // { text, x, y, life, maxLife }
  let particles = [];
  let fallingLeaves = [];
  let snowflakes = [];
  let clouds = [
    { x: 0.18, y: 0.16, s: 0.9, v: 0.012 },
    { x: 0.62, y: 0.12, s: 1.15, v: 0.008 },
    { x: 0.88, y: 0.22, s: 0.75, v: 0.01 }
  ];

  // Initialize weather pools
  for (let i = 0; i < 36; i++) {
    snowflakes.push({
      x: Math.random(),
      y: Math.random(),
      r: 2 + Math.random() * 3.5,
      vy: 0.06 + Math.random() * 0.09,
      vx: -0.02 + Math.random() * 0.04,
      p: Math.random() * Math.PI * 2
    });
  }
  for (let i = 0; i < 24; i++) {
    fallingLeaves.push({
      x: 0.08 + Math.random() * 0.28,
      y: Math.random(),
      vy: 0.08 + Math.random() * 0.08,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 2.5,
      hue: i % 3
    });
  }

  // Audio helpers
  function playTone(freq, dur = 0.14, type = 'sine', vol = 0.08, endFreq = null) {
    const a = ctx && ctx.audio;
    if (!a || !a.enabled || !a.context) return;
    try {
      const ac = a.context;
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  function playChime() {
    playTone(523, 0.14, 'triangle', 0.08);
    setTimeout(() => playTone(659, 0.18, 'triangle', 0.08), 90);
    setTimeout(() => playTone(784, 0.24, 'triangle', 0.07), 180);
  }

  function playSoftPop() {
    playTone(340, 0.1, 'sine', 0.06, 520);
  }

  function playSeasonSound(s) {
    if (s === 'spring') playTone(440, 0.18, 'triangle', 0.07, 587);
    else if (s === 'summer') playTone(523, 0.2, 'sine', 0.07, 659);
    else if (s === 'autumn') playTone(392, 0.22, 'triangle', 0.07, 311);
    else playTone(622, 0.26, 'sine', 0.06, 466);
  }

  function spawnPop(text, nx = 0.5, ny = 0.34) {
    if (reducedMotion) return;
    popText = { text, x: nx, y: ny, life: 0, maxLife: 1.15 };
  }

  function spawnSparkles(nx, ny, count = 14) {
    if (reducedMotion) return;
    const cols = ['#f2a28a', '#ffd166', '#56c2a8', '#7cc6fe', '#ffffff'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 0.08 + Math.random() * 0.16;
      particles.push({
        x: nx,
        y: ny,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.06,
        r: 3 + Math.random() * 4,
        c: cols[i % cols.length],
        life: 0,
        maxLife: 0.7 + Math.random() * 0.35
      });
    }
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  function lerpArr(arr, target, t) {
    for (let i = 0; i < arr.length; i++) arr[i] = lerp(arr[i], target[i], t);
  }
  function rgb(arr, alpha = 1) {
    const r = Math.round(arr[0]);
    const g = Math.round(arr[1]);
    const b = Math.round(arr[2]);
    return alpha < 1 ? `rgba(${r},${g},${b},${alpha})` : `rgb(${r},${g},${b})`;
  }

  function applySeason(nextSeason, opts = {}) {
    if (!SEASON_META[nextSeason]) return;
    season = nextSeason;
    const meta = SEASON_META[nextSeason];
    leaves = meta.leafTarget;
    bearAsleep = meta.bearAsleep;
    if (!opts.keepFox) {
      foxColor = meta.foxDefault;
    }
    visitedSeasons.add(nextSeason);
    if (opts.snap) {
      vis.skyTop = [...meta.skyTop];
      vis.skyBot = [...meta.skyBot];
      vis.hill = [...meta.hill];
      vis.ground = [...meta.ground];
      vis.leafColor = [...meta.leafColor];
      vis.snow = meta.snow;
      vis.sunAlpha = meta.sunAlpha;
      vis.leaves = meta.leafTarget;
      vis.foxWhite = foxColor === 'white' ? 1 : 0;
      vis.bearSleepT = bearAsleep ? 1 : 0;
    }
    if (!opts.silent) {
      playSeasonSound(nextSeason);
      if (nextSeason === 'autumn') spawnPop('沙沙～', 0.22, 0.32);
      else if (nextSeason === 'winter') spawnPop('呼呼～', 0.5, 0.24);
      else if (nextSeason === 'spring') spawnPop('叮！', 0.78, 0.42);
      else spawnPop('暖暖的！', 0.5, 0.22);
    }
    updateUI();
  }

  function setFoxColor(col, opts = {}) {
    if (col !== 'white' && col !== 'brown') return;
    foxColor = col;
    if (season === 'winter' && col === 'brown') {
      triedBrownInWinter = true;
      if (!opts.silent) {
        playSoftPop();
        spawnPop('被看見了！', 0.52, 0.28);
      }
    } else if (season === 'winter' && col === 'white') {
      if (!opts.silent) {
        playChime();
        spawnPop('找不到！', 0.5, 0.36);
        spawnSparkles(0.5, 0.62, 12);
      }
    }
    updateUI();
  }

  function checkAutoResult() {
    if (phase !== 'act') return;
    if (step === 1 && season === 'winter') {
      phase = 'result';
      spawnSparkles(0.22, 0.45, 16);
      playChime();
    } else if (step === 2 && season === 'winter' && (foxColor === 'white' || triedBrownInWinter)) {
      phase = 'result';
      spawnSparkles(0.5, 0.65, 16);
      playChime();
    } else if (step === 3 && (season === 'winter' || visitedSeasons.has('winter'))) {
      phase = 'result';
      spawnSparkles(0.76, 0.58, 16);
      playChime();
    }
  }

  function setStep(n, opts = {}) {
    step = Math.max(1, Math.min(3, n));
    phase = 'guess';
    guess = null;
    demoQueue = [];
    if (step === 1) {
      applySeason('spring', { silent: true, snap: opts.snap });
    } else if (step === 2) {
      triedBrownInWinter = false;
      applySeason('winter', { silent: true, snap: opts.snap });
      foxColor = 'white';
    } else if (step === 3) {
      applySeason('autumn', { silent: true, snap: opts.snap });
    }
    updateUI();
  }

  function handleGuess(choiceId) {
    guess = choiceId;
    phase = 'act';
    const spec = STEPS[step];
    if (choiceId === spec.correct) {
      playChime();
      spawnSparkles(0.5, 0.42, 14);
      spawnPop('答對了！', 0.5, 0.28);
    } else {
      playSoftPop();
      spawnPop('試試看！', 0.5, 0.28);
    }
    updateUI();
  }

  function runDemo() {
    if (phase === 'guess') {
      handleGuess(STEPS[step].correct);
    }
    demoQueue = [];
    if (step === 1) {
      applySeason('autumn');
      demoQueue.push({ wait: 1.4, fn: () => { applySeason('winter'); checkAutoResult(); updateUI(); } });
    } else if (step === 2) {
      applySeason('winter', { silent: true });
      setFoxColor('brown');
      demoQueue.push({ wait: 1.9, fn: () => { setFoxColor('white'); checkAutoResult(); updateUI(); } });
    } else if (step === 3) {
      applySeason('winter');
      checkAutoResult();
      demoQueue.push({ wait: 1.8, fn: () => { applySeason('spring'); updateUI(); } });
    }
    demoTimer = demoQueue.length ? demoQueue[0].wait : 0;
    updateUI();
  }

  function updateUI() {
    const spec = STEPS[step];
    tabEls.forEach((btn) => {
      const n = Number(btn.dataset.step);
      btn.classList.toggle('is-active', n === step);
      btn.setAttribute('aria-selected', n === step ? 'true' : 'false');
    });

    const meta = SEASON_META[season];
    seasonPill.textContent = meta.pill;

    if (visitedSeasons.size >= 2) {
      markPill.classList.remove('is-hidden');
      const marks = SEASONS.filter((s) => visitedSeasons.has(s)).map((s) => SEASON_META[s].icon).join('');
      markPill.textContent = `記號 ${marks}`;
    } else {
      markPill.classList.add('is-hidden');
    }

    const enabled = ctx && ctx.audio ? ctx.audio.enabled : true;
    audioBtn.textContent = enabled ? '🔊' : '🔇';

    questionEl.textContent = spec.question;

    // Render choice buttons
    choicesEl.innerHTML = '';
    spec.choices.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (guess === c.id ? ' is-selected' : '');
      btn.textContent = `${c.icon} ${c.label}`;
      btn.addEventListener('click', () => handleGuess(c.id), { signal: ctx.signal });
      choicesEl.appendChild(btn);
    });

    // Show/hide feedback
    if (phase === 'result') {
      feedbackEl.classList.remove('is-hidden');
      verdictEl.textContent = guess === spec.correct ? '你猜對了！' : '看看畫面變化！';
      resultEl.textContent = spec.result;
      quoteEl.textContent = spec.quote;
      concludeEl.classList.toggle('is-hidden', step !== 3);
    } else {
      feedbackEl.classList.add('is-hidden');
    }

    // Operations area: hidden before guess
    if (phase === 'guess') {
      opsEl.classList.add('is-hidden');
      opsEl.innerHTML = '';
      secRow.classList.add('is-hidden');
      guessHint.classList.remove('is-hidden');
    } else {
      guessHint.classList.add('is-hidden');
      opsEl.classList.remove('is-hidden');
      secRow.classList.remove('is-hidden');
      opsEl.innerHTML = '';

      const demoBtn = document.createElement('button');
      demoBtn.type = 'button';
      demoBtn.className = 'ck-ui-op demo-btn';
      demoBtn.textContent = '▶ 示範';
      demoBtn.addEventListener('click', runDemo, { signal: ctx.signal });
      opsEl.appendChild(demoBtn);

      if (spec.mode === 'season') {
        const row = document.createElement('div');
        row.className = 'lab-op-row';
        SEASONS.forEach((s) => {
          const sm = SEASON_META[s];
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'ck-ui-op' + (season === s ? ' is-on' : '');
          b.textContent = `${sm.icon} ${sm.label}`;
          b.addEventListener('click', () => {
            applySeason(s);
            checkAutoResult();
            updateUI();
          }, { signal: ctx.signal });
          row.appendChild(b);
        });
        opsEl.appendChild(row);
      } else {
        const row = document.createElement('div');
        row.className = 'lab-op-row two';
        [
          { id: 'white', icon: '⚪', label: '白毛' },
          { id: 'brown', icon: '🟤', label: '棕毛' }
        ].forEach((opt) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'ck-ui-op' + (foxColor === opt.id ? ' is-on' : '');
          b.textContent = `${opt.icon} ${opt.label}`;
          b.addEventListener('click', () => {
            setFoxColor(opt.id);
            checkAutoResult();
            updateUI();
          }, { signal: ctx.signal });
          row.appendChild(b);
        });
        opsEl.appendChild(row);
      }
    }

    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;
  }

  // Sizing
  function resize() {
    const rect = stageEl.getBoundingClientRect();
    width = Math.max(280, Math.round(rect.width || 640));
    const ratio = width < 480 ? 0.72 : 0.52;
    height = Math.max(240, Math.min(520, Math.round(width * ratio)));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.height = `${height}px`;
  }

  // Drawing helpers
  function drawCloud(c, x, y, r) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.arc(x + r * 0.9, y - r * 0.35, r * 0.85, 0, Math.PI * 2);
    c.arc(x + r * 1.75, y, r * 0.78, 0, Math.PI * 2);
    c.arc(x + r * 0.9, y + r * 0.25, r * 0.8, 0, Math.PI * 2);
    c.fill();
  }

  function drawTree(c, tx, groundY, scale) {
    const sway = reducedMotion ? 0 : Math.sin(time * 1.6) * 2.5 * scale;
    // Shadow
    c.fillStyle = 'rgba(30, 50, 50, 0.16)';
    c.beginPath();
    c.ellipse(tx, groundY + 4 * scale, 56 * scale, 10 * scale, 0, 0, Math.PI * 2);
    c.fill();

    // Trunk
    const tg = c.createLinearGradient(tx - 16 * scale, 0, tx + 18 * scale, 0);
    tg.addColorStop(0, '#6c4932');
    tg.addColorStop(0.55, '#8c6142');
    tg.addColorStop(1, '#583926');
    c.fillStyle = tg;
    c.beginPath();
    c.moveTo(tx - 16 * scale, groundY + 3 * scale);
    c.quadraticCurveTo(tx - 12 * scale, groundY - 58 * scale, tx - 9 * scale + sway * 0.3, groundY - 102 * scale);
    c.lineTo(tx + 9 * scale + sway * 0.3, groundY - 102 * scale);
    c.quadraticCurveTo(tx + 12 * scale, groundY - 58 * scale, tx + 18 * scale, groundY + 3 * scale);
    c.closePath();
    c.fill();

    // Branches
    c.strokeStyle = '#6c4932';
    c.lineCap = 'round';
    const branches = [
      [0, -90, -40, -135, 6],
      [0, -96, 38, -138, 6],
      [-20, -112, -52, -118, 4],
      [20, -114, 52, -120, 4],
      [0, -100, 0, -158, 5]
    ];
    branches.forEach(([x1, y1, x2, y2, lw]) => {
      c.lineWidth = lw * scale;
      c.beginPath();
      c.moveTo(tx + x1 * scale + sway * 0.25, groundY + y1 * scale);
      c.quadraticCurveTo(
        tx + (x1 + x2) * 0.5 * scale + sway * 0.5,
        groundY + (y1 + y2) * 0.5 * scale - 6 * scale,
        tx + x2 * scale + sway,
        groundY + y2 * scale
      );
      c.stroke();
    });

    // Snow caps on bare winter branches
    if (vis.snow > 0.35 && vis.leaves < 0.25) {
      c.strokeStyle = `rgba(255,255,255,${vis.snow * 0.9})`;
      c.lineWidth = 3.2 * scale;
      branches.forEach(([x1, y1, x2, y2]) => {
        c.beginPath();
        c.moveTo(tx + x1 * scale + sway * 0.25, groundY + (y1 - 3) * scale);
        c.lineTo(tx + x2 * scale + sway, groundY + (y2 - 3) * scale);
        c.stroke();
      });
    }

    // Layered foliage scaled by vis.leaves
    if (vis.leaves > 0.04) {
      const lf = Math.min(1, vis.leaves);
      const puffs = [
        [0, -148, 42, 0],
        [-34, -126, 31, -10],
        [34, -126, 31, 10],
        [-18, -162, 26, 8],
        [20, -160, 26, -8]
      ];
      puffs.forEach(([px, py, pr, shift]) => {
        const rr = pr * scale * (0.4 + 0.6 * lf);
        const col = [
          Math.max(0, Math.min(255, vis.leafColor[0] + shift)),
          Math.max(0, Math.min(255, vis.leafColor[1] + shift)),
          Math.max(0, Math.min(255, vis.leafColor[2] + shift * 0.5))
        ];
        c.fillStyle = rgb(col, Math.min(1, lf * 1.15));
        c.beginPath();
        c.arc(tx + px * scale + sway, groundY + py * scale, rr, 0, Math.PI * 2);
        c.fill();
      });
      // Soft highlight on canopy
      c.fillStyle = `rgba(255,255,230,${0.18 * lf})`;
      c.beginPath();
      c.arc(tx - 14 * scale + sway, groundY - 158 * scale, 22 * scale * lf, 0, Math.PI * 2);
      c.fill();
    }

    // Spring blossoms on tree
    if (vis.snow < 0.1 && season === 'spring') {
      c.fillStyle = '#ffd1dc';
      [[-24, -138], [16, -152], [32, -122], [-6, -164], [-40, -120]].forEach(([bx, by]) => {
        c.beginPath();
        c.arc(tx + bx * scale + sway, groundY + by * scale, 4.5 * scale, 0, Math.PI * 2);
        c.fill();
      });
    }
  }

  function drawFox(c, fx, groundY, scale) {
    const bob = reducedMotion ? 0 : Math.sin(time * 2.2) * 1.5 * scale;
    const w = vis.foxWhite;
    const fur = [lerp(182, 244, w), lerp(104, 248, w), lerp(58, 252, w)];
    const furDark = [lerp(136, 218, w), lerp(72, 228, w), lerp(38, 236, w)];
    const earIn = [lerp(240, 224, w), lerp(188, 216, w), lerp(164, 218, w)];

    // Blend gently when white on snow
    const camou = vis.snow > 0.6 && w > 0.6;
    c.save();
    c.translate(fx, groundY + bob);

    // Shadow
    c.fillStyle = camou ? 'rgba(130, 155, 175, 0.16)' : 'rgba(30, 48, 48, 0.22)';
    c.beginPath();
    c.ellipse(0, 4 * scale, 34 * scale, 7 * scale, 0, 0, Math.PI * 2);
    c.fill();

    // Fluffy tail
    c.fillStyle = rgb(fur);
    c.beginPath();
    c.moveTo(14 * scale, -14 * scale);
    c.quadraticCurveTo(46 * scale, -28 * scale, 40 * scale, -6 * scale);
    c.quadraticCurveTo(34 * scale, 2 * scale, 12 * scale, -4 * scale);
    c.closePath();
    c.fill();
    // Tail tip
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(38 * scale, -10 * scale, 7 * scale, 0, Math.PI * 2);
    c.fill();

    // Legs
    c.fillStyle = rgb(furDark);
    [[-16, -8], [-6, -8], [10, -8]].forEach(([lx, ly]) => {
      c.beginPath();
      c.roundRect(lx * scale, ly * scale, 7 * scale, 13 * scale, 3 * scale);
      c.fill();
    });

    // Body
    c.fillStyle = rgb(fur);
    c.strokeStyle = camou ? 'rgba(175, 196, 212, 0.65)' : 'rgba(60, 40, 28, 0.28)';
    c.lineWidth = camou ? 1.2 : 1.5;
    c.beginPath();
    c.ellipse(0, -14 * scale, 25 * scale, 15 * scale, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // White belly patch
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.ellipse(-6 * scale, -10 * scale, 14 * scale, 8 * scale, 0, 0, Math.PI * 2);
    c.fill();

    // Head
    c.fillStyle = rgb(fur);
    c.beginPath();
    c.ellipse(-20 * scale, -29 * scale, 17 * scale, 14 * scale, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Ears
    [[-29, -40, -35, -56, -19, -42], [-14, -41, -10, -56, -6, -38]].forEach(([x1, y1, x2, y2, x3, y3]) => {
      c.fillStyle = rgb(fur);
      c.beginPath();
      c.moveTo(x1 * scale, y1 * scale);
      c.lineTo(x2 * scale, y2 * scale);
      c.lineTo(x3 * scale, y3 * scale);
      c.closePath();
      c.fill();
      c.stroke();

      c.fillStyle = rgb(earIn);
      c.beginPath();
      c.moveTo((x1 + 2) * scale, (y1 - 1) * scale);
      c.lineTo(x2 * scale, (y2 + 4) * scale);
      c.lineTo((x3 - 2) * scale, (y3 - 1) * scale);
      c.closePath();
      c.fill();
    });

    // Nose & Eye
    c.fillStyle = camou ? 'rgba(55, 68, 76, 0.55)' : '#1f292c';
    c.beginPath();
    c.arc(-34 * scale, -27 * scale, 3 * scale, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.arc(-23 * scale, -32 * scale, 2.3 * scale, 0, Math.PI * 2);
    c.fill();

    c.restore();
  }

  function drawBearCave(c, cx, groundY, scale) {
    // Hillside rock mound
    const mg = c.createLinearGradient(cx, groundY - 125 * scale, cx, groundY + 10 * scale);
    mg.addColorStop(0, vis.snow > 0.5 ? '#dce6ee' : '#85776b');
    mg.addColorStop(0.5, '#73665b');
    mg.addColorStop(1, '#594e45');
    c.fillStyle = mg;
    c.beginPath();
    c.moveTo(cx - 88 * scale, groundY + 10 * scale);
    c.quadraticCurveTo(cx - 72 * scale, groundY - 110 * scale, cx, groundY - 116 * scale);
    c.quadraticCurveTo(cx + 76 * scale, groundY - 108 * scale, cx + 92 * scale, groundY + 10 * scale);
    c.closePath();
    c.fill();

    // Snow blanket on cave roof
    if (vis.snow > 0.1) {
      c.fillStyle = `rgba(246,250,255,${vis.snow})`;
      c.beginPath();
      c.moveTo(cx - 64 * scale, groundY - 62 * scale);
      c.quadraticCurveTo(cx - 46 * scale, groundY - 114 * scale, cx, groundY - 117 * scale);
      c.quadraticCurveTo(cx + 48 * scale, groundY - 112 * scale, cx + 66 * scale, groundY - 62 * scale);
      c.quadraticCurveTo(cx + 30 * scale, groundY - 76 * scale, cx, groundY - 68 * scale);
      c.quadraticCurveTo(cx - 32 * scale, groundY - 78 * scale, cx - 64 * scale, groundY - 62 * scale);
      c.closePath();
      c.fill();
    }

    // Dark cave opening
    c.fillStyle = '#25211e';
    c.beginPath();
    c.arc(cx - 4 * scale, groundY - 30 * scale, 42 * scale, Math.PI, 0, false);
    c.lineTo(cx + 38 * scale, groundY + 8 * scale);
    c.lineTo(cx - 46 * scale, groundY + 8 * scale);
    c.closePath();
    c.fill();

    // Bear (inside cave sleeping or outside awake)
    const sleepT = vis.bearSleepT;
    const bx = lerp(cx - 58 * scale, cx - 4 * scale, sleepT);
    const by = lerp(groundY + 2 * scale, groundY - 4 * scale, sleepT);
    const fat = 1 + vis.bearFat * 0.18;

    c.save();
    c.translate(bx, by);
    if (sleepT > 0.5) {
      // Curled up sleeping bear
      c.fillStyle = '#6f482f';
      c.beginPath();
      c.ellipse(0, -14 * scale, 26 * scale, 16 * scale, 0, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.arc(-16 * scale, -16 * scale, 12 * scale, 0, Math.PI * 2);
      c.fill();
      // Ears
      c.beginPath();
      c.arc(-24 * scale, -25 * scale, 4.5 * scale, 0, Math.PI * 2);
      c.arc(-10 * scale, -26 * scale, 4.5 * scale, 0, Math.PI * 2);
      c.fill();
      // Closed eye line
      c.strokeStyle = '#2b1a10';
      c.lineWidth = 2 * scale;
      c.beginPath();
      c.arc(-18 * scale, -16 * scale, 3 * scale, 0.2, Math.PI - 0.2);
      c.stroke();

      // Floating Zzz
      const zShift = reducedMotion ? 0 : (time * 16) % 24;
      c.fillStyle = `rgba(255,255,255,${0.9})`;
      c.font = `700 ${Math.max(18, Math.round(20 * scale))}px system-ui, sans-serif`;
      c.textAlign = 'center';
      c.fillText('Zzz', 6 * scale, (-44 - zShift * 0.6) * scale);
    } else {
      // Awake bear outside cave
      const stretch = season === 'spring' ? Math.sin(time * 2) * 3 : 0;
      c.fillStyle = 'rgba(25,40,40,0.2)';
      c.beginPath();
      c.ellipse(0, 4 * scale, 26 * scale * fat, 6 * scale, 0, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = '#734b31';
      // Body
      c.beginPath();
      c.ellipse(0, -24 * scale, 22 * scale * fat, 24 * scale, 0, 0, Math.PI * 2);
      c.fill();
      // Belly
      c.fillStyle = '#9c6e4b';
      c.beginPath();
      c.ellipse(0, -22 * scale, 12 * scale * fat, 14 * scale, 0, 0, Math.PI * 2);
      c.fill();
      // Arms
      c.strokeStyle = '#734b31';
      c.lineWidth = 10 * scale;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-16 * scale, -28 * scale);
      c.lineTo(-28 * scale, (-44 + stretch) * scale);
      c.moveTo(16 * scale, -28 * scale);
      c.lineTo(28 * scale, (-44 + stretch) * scale);
      c.stroke();
      // Head
      c.fillStyle = '#734b31';
      c.beginPath();
      c.arc(0, -52 * scale, 16 * scale, 0, Math.PI * 2);
      c.fill();
      // Ears
      c.beginPath();
      c.arc(-12 * scale, -64 * scale, 5.5 * scale, 0, Math.PI * 2);
      c.arc(12 * scale, -64 * scale, 5.5 * scale, 0, Math.PI * 2);
      c.fill();
      // Muzzle & Eyes
      c.fillStyle = '#c49b76';
      c.beginPath();
      c.ellipse(0, -48 * scale, 7 * scale, 5 * scale, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#1f1612';
      c.beginPath();
      c.arc(-6 * scale, -54 * scale, 2.2 * scale, 0, Math.PI * 2);
      c.arc(6 * scale, -54 * scale, 2.2 * scale, 0, Math.PI * 2);
      c.arc(0, -49 * scale, 2.6 * scale, 0, Math.PI * 2);
      c.fill();

      // Berries in summer/autumn
      if (season === 'summer' || season === 'autumn') {
        c.fillStyle = '#c43b5a';
        [[-28, -42], [-22, -45], [26, -42]].forEach(([rx, ry]) => {
          c.beginPath();
          c.arc(rx * scale, ry * scale, 4.2 * scale, 0, Math.PI * 2);
          c.fill();
        });
      }
    }
    c.restore();
  }

  function drawHawk(c, hx, hy, scale) {
    if (vis.hawkAlpha < 0.04) return;
    const flap = reducedMotion ? 0 : Math.sin(time * 8) * 10 * scale;
    c.save();
    c.globalAlpha = vis.hawkAlpha;
    c.translate(hx, hy);
    c.scale(scale, scale);

    c.strokeStyle = '#3b2b20';
    c.fillStyle = '#5c4130';
    c.lineWidth = 4;
    c.lineCap = 'round';
    // Wings
    c.beginPath();
    c.moveTo(-36, -6 + flap);
    c.quadraticCurveTo(-18, -22, 0, -2);
    c.quadraticCurveTo(18, -22, 36, -6 + flap);
    c.stroke();
    // Body
    c.beginPath();
    c.ellipse(0, 0, 12, 6, 0, 0, Math.PI * 2);
    c.fill();
    // Eye badge when fox is spotted
    if (season === 'winter' && foxColor === 'brown') {
      c.fillStyle = '#ff6b4a';
      c.font = '700 20px system-ui, sans-serif';
      c.textAlign = 'center';
      c.fillText('！', 0, -20);
    }
    c.restore();
  }

  function render() {
    const c = canvas.getContext('2d');
    if (!c) return;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = width;
    const h = height;
    const groundY = h * 0.77;
    const scale = Math.max(0.56, Math.min(1.06, w / 660));

    // Sky gradient
    const sky = c.createLinearGradient(0, 0, 0, groundY);
    sky.addColorStop(0, rgb(vis.skyTop));
    sky.addColorStop(1, rgb(vis.skyBot));
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    // Sun
    const sunX = w * 0.78;
    const sunY = h * 0.2;
    const sunR = 32 * scale;
    c.save();
    c.globalAlpha = vis.sunAlpha;
    const sg = c.createRadialGradient(sunX, sunY, sunR * 0.3, sunX, sunY, sunR * 2.2);
    sg.addColorStop(0, '#fff7c2');
    sg.addColorStop(0.5, 'rgba(255, 224, 120, 0.55)');
    sg.addColorStop(1, 'rgba(255, 224, 120, 0)');
    c.fillStyle = sg;
    c.beginPath();
    c.arc(sunX, sunY, sunR * 2.2, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ffe173';
    c.beginPath();
    c.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // Clouds
    c.fillStyle = `rgba(255,255,255,${0.72 + vis.snow * 0.14})`;
    clouds.forEach((cl) => {
      drawCloud(c, cl.x * w, cl.y * h, 18 * cl.s * scale);
    });

    // Distant hills
    c.fillStyle = rgb(vis.hill);
    c.beginPath();
    c.moveTo(0, groundY + 12);
    c.quadraticCurveTo(w * 0.22, groundY - h * 0.22, w * 0.48, groundY - h * 0.08);
    c.quadraticCurveTo(w * 0.74, groundY - h * 0.28, w, groundY - h * 0.06);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.closePath();
    c.fill();

    // Ground
    c.fillStyle = rgb(vis.ground);
    c.fillRect(0, groundY, w, h - groundY);

    // Fallen leaves on ground in autumn
    if (season === 'autumn') {
      const cols = ['#d95f2e', '#e59a30', '#b83c2b'];
      for (let i = 0; i < 16; i++) {
        c.fillStyle = cols[i % 3];
        const lx = w * (0.06 + (i * 0.055) % 0.88);
        const ly = groundY + 8 + (i % 4) * 10 * scale;
        c.beginPath();
        c.ellipse(lx, ly, 6 * scale, 3 * scale, (i * 0.7) % 3, 0, Math.PI * 2);
        c.fill();
      }
    }

    // Spring flowers on meadow
    if (season === 'spring') {
      const fCols = ['#ff9aa2', '#ffd966', '#ffffff'];
      for (let i = 0; i < 9; i++) {
        const fx = w * (0.08 + i * 0.1);
        const fy = groundY + 14 + (i % 2) * 16 * scale;
        c.fillStyle = fCols[i % 3];
        c.beginPath();
        c.arc(fx, fy, 4.2 * scale, 0, Math.PI * 2);
        c.fill();
      }
    }

    // Main subjects positioned so all 3 are clearly visible at 375px width
    const treeX = w * 0.2;
    const foxX = w * 0.5;
    const caveX = w * 0.8;

    drawBearCave(c, caveX, groundY + 4 * scale, scale * 0.92);
    drawTree(c, treeX, groundY + 4 * scale, scale * 0.96);
    drawFox(c, foxX, groundY + 16 * scale, scale * 0.95);

    // Hawk in Step 2 (or whenever fox is brown in winter)
    drawHawk(c, vis.hawkX * w, vis.hawkY * h, scale * 0.9);

    // Falling autumn leaves
    if (season === 'autumn') {
      const cols = ['#e05a2b', '#f0a435', '#c83e2b'];
      fallingLeaves.forEach((lf) => {
        c.save();
        c.translate(lf.x * w, lf.y * groundY);
        c.rotate(lf.rot);
        c.fillStyle = cols[lf.hue];
        c.beginPath();
        c.ellipse(0, 0, 7 * scale, 3.6 * scale, 0, 0, Math.PI * 2);
        c.fill();
        c.restore();
      });
    }

    // Snowflakes in winter
    if (vis.snow > 0.2) {
      c.fillStyle = `rgba(255,255,255,${vis.snow * 0.88})`;
      snowflakes.forEach((sf) => {
        c.beginPath();
        c.arc(sf.x * w, sf.y * h, sf.r * scale, 0, Math.PI * 2);
        c.fill();
      });
    }

    // Celebration particles
    particles.forEach((p) => {
      const a = 1 - p.life / p.maxLife;
      c.fillStyle = p.c;
      c.globalAlpha = Math.max(0, a);
      c.beginPath();
      c.arc(p.x * w, p.y * h, p.r * scale, 0, Math.PI * 2);
      c.fill();
      c.globalAlpha = 1;
    });

    // Pop-up onomatopoeia text
    if (popText) {
      const p = popText.life / popText.maxLife;
      const alpha = p < 0.7 ? 1 : Math.max(0, 1 - (p - 0.7) / 0.3);
      const popScale = p < 0.2 ? 0.6 + (p / 0.2) * 0.5 : 1.1 - p * 0.1;
      c.save();
      c.translate(popText.x * w, (popText.y - p * 0.06) * h);
      c.scale(popScale, popScale);
      c.globalAlpha = alpha;
      c.font = `800 ${Math.max(20, Math.round(28 * scale))}px system-ui, sans-serif`;
      c.textAlign = 'center';
      c.lineWidth = 5;
      c.strokeStyle = '#ffffff';
      c.strokeText(popText.text, 0, 0);
      c.fillStyle = '#1f555c';
      c.fillText(popText.text, 0, 0);
      c.restore();
    }
  }

  function tick(dtMs) {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    time += dt;

    // Demo queue
    if (demoQueue.length > 0) {
      demoTimer -= dt;
      if (demoTimer <= 0) {
        const next = demoQueue.shift();
        if (next && next.fn) next.fn();
        if (demoQueue.length > 0) demoTimer = demoQueue[0].wait;
      }
    }

    // Smooth visual interpolation (~2s transition)
    const meta = SEASON_META[season];
    const rate = reducedMotion ? 1 : Math.min(1, dt * 1.9);
    lerpArr(vis.skyTop, meta.skyTop, rate);
    lerpArr(vis.skyBot, meta.skyBot, rate);
    lerpArr(vis.hill, meta.hill, rate);
    lerpArr(vis.ground, meta.ground, rate);
    lerpArr(vis.leafColor, meta.leafColor, rate);
    vis.snow = lerp(vis.snow, meta.snow, rate);
    vis.sunAlpha = lerp(vis.sunAlpha, meta.sunAlpha, rate);
    vis.leaves = lerp(vis.leaves, leaves, rate);
    vis.foxWhite = lerp(vis.foxWhite, foxColor === 'white' ? 1 : 0, Math.min(1, dt * 2.5));
    vis.bearSleepT = lerp(vis.bearSleepT, bearAsleep ? 1 : 0, Math.min(1, dt * 2.8));
    vis.bearFat = lerp(vis.bearFat, season === 'autumn' ? 1 : 0, Math.min(1, dt * 2.2));

    // Hawk circles when fox is brown in winter
    const hawkActive = season === 'winter' && foxColor === 'brown';
    if (hawkActive) {
      vis.hawkAlpha = lerp(vis.hawkAlpha, 1, Math.min(1, dt * 3));
      vis.hawkAngle += dt * 1.3;
      vis.hawkX = 0.5 + Math.cos(vis.hawkAngle) * 0.24;
      vis.hawkY = 0.22 + Math.sin(vis.hawkAngle * 2) * 0.04;
    } else {
      vis.hawkAlpha = lerp(vis.hawkAlpha, 0, Math.min(1, dt * 1.8));
      vis.hawkX += dt * 0.28;
    }

    // Clouds drift
    if (!reducedMotion) {
      clouds.forEach((cl) => {
        cl.x += cl.v * dt;
        if (cl.x > 1.15) cl.x = -0.18;
      });
    }

    // Falling leaves
    if (season === 'autumn' && !reducedMotion) {
      fallingLeaves.forEach((lf) => {
        lf.y += lf.vy * dt;
        lf.x += Math.sin(time * 2 + lf.rot) * 0.02 * dt;
        lf.rot += lf.vr * dt;
        if (lf.y > 1.02) {
          lf.y = 0.22 + Math.random() * 0.12;
          lf.x = 0.08 + Math.random() * 0.26;
        }
      });
    }

    // Snowflakes
    if (vis.snow > 0.1 && !reducedMotion) {
      snowflakes.forEach((sf) => {
        sf.y += sf.vy * dt;
        sf.x += (sf.vx + Math.sin(time + sf.p) * 0.015) * dt;
        if (sf.y > 1.02) { sf.y = -0.02; sf.x = Math.random(); }
        if (sf.x < -0.02) sf.x = 1.02;
        if (sf.x > 1.02) sf.x = -0.02;
      });
    }

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 0.35 * dt;
      if (p.life >= p.maxLife) particles.splice(i, 1);
    }

    // Pop text
    if (popText) {
      popText.life += dt;
      if (popText.life >= popText.maxLife) popText = null;
    }

    render();
  }

  // Event listeners
  tabEls.forEach((btn) => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.step)), { signal: ctx.signal });
  });
  prevBtn.addEventListener('click', () => { if (step > 1) setStep(step - 1); }, { signal: ctx.signal });
  nextBtn.addEventListener('click', () => { if (step < 3) setStep(step + 1); }, { signal: ctx.signal });
  retryBtn.addEventListener('click', () => setStep(step), { signal: ctx.signal });
  audioBtn.addEventListener('click', () => {
    if (ctx && ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateUI();
    }
  }, { signal: ctx.signal });

  // Keyboard support on canvas (no hint text on screen)
  canvas.addEventListener('keydown', (e) => {
    if (phase === 'guess') return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      runDemo();
    } else if (e.key === 'ArrowRight' && STEPS[step].mode === 'season') {
      const idx = (SEASONS.indexOf(season) + 1) % SEASONS.length;
      applySeason(SEASONS[idx]);
      checkAutoResult();
      updateUI();
    }
  }, { signal: ctx.signal });

  // Tap on fox in step 2 after guessing to toggle fur color
  canvas.addEventListener('pointerdown', (e) => {
    if (phase === 'guess') return;
    const rect = canvas.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    if (step === 2 && nx > 0.34 && nx < 0.66) {
      setFoxColor(foxColor === 'white' ? 'brown' : 'white');
      checkAutoResult();
      updateUI();
    }
  }, { signal: ctx.signal });

  const ro = new ResizeObserver(resize);
  ro.observe(stageEl);

  // Test hook
  (window.__labs ||= {})['L1_seasons'] = {
    setStep(n) { setStep(n, { snap: true }); },
    setParam(key, value) {
      if (key === 'season') applySeason(value, { snap: true, silent: true });
      else if (key === 'foxColor') setFoxColor(value, { silent: true });
      else if (key === 'phase') { phase = value; updateUI(); }
    },
    run() { runDemo(); },
    state() {
      return {
        step,
        phase,
        guess,
        season,
        foxColor,
        bearAsleep,
        leaves
      };
    }
  };

  function reset() {
    visitedSeasons.clear();
    visitedSeasons.add('spring');
    triedBrownInWinter = false;
    particles = [];
    popText = null;
    setStep(1, { snap: true });
  }

  function destroy() {
    ro.disconnect();
    demoQueue = [];
    particles = [];
    popText = null;
  }

  // Initial mount
  resize();
  if (ctx && ctx.shot === 'poster') {
    step = 2;
    phase = 'act';
    guess = 'white';
    applySeason('winter', { snap: true, silent: true });
    foxColor = 'brown';
    vis.foxWhite = 0;
    vis.hawkAlpha = 1;
    vis.hawkX = 0.52;
    vis.hawkY = 0.22;
  } else {
    setStep(1, { snap: true });
  }

  ctx.onTick(tick);
  updateUI();
  render();

  return { reset, destroy };
}
