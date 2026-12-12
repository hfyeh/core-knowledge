export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1}.lab .ck-ui-tab{min-height:44px;padding:6px 10px;white-space:nowrap}.lab .ck-ui-icon{min-width:44px;min-height:44px;flex-shrink:0}.lab-stage-wrap{display:flex;gap:10px;align-items:stretch;margin-bottom:10px}.lab-canvas-box{position:relative;flex:1;min-width:0;border:1px solid var(--border);border-radius:14px;overflow:hidden;background:#d9edd4}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--primary)}.lab-board{width:156px;flex-shrink:0;background:var(--card);border:1px solid var(--border);border-radius:14px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-board-sec{display:flex;flex-direction:column;gap:6px}.lab-board-title{font-size:14px;font-weight:700;color:var(--text);display:flex;align-items:center;gap:4px}.lab-icons{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;min-height:48px;padding:6px;border-radius:10px;background:var(--bg)}.lab-dot{width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;transition:transform 0.2s ease,opacity 0.2s ease}.lab-dot.is-empty{background:#e3ecec;opacity:0.55}.lab-dot.is-safe{background:#2e8b57;color:#ffffff}.lab-dot.is-hit{background:#8a9496;color:#ffffff}.lab-legend{font-size:13px;color:var(--muted);line-height:1.4;border-top:1px solid var(--border);padding-top:8px}.lab-bottom{display:grid;grid-template-columns:1.15fr 1fr;gap:10px;align-items:stretch}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-prompt{font-size:16px;font-weight:700;line-height:1.45;margin:0}.lab-sub{font-size:15px;line-height:1.5;margin:4px 0 0;color:var(--text)}.lab-quote{margin:6px 0 0;padding:8px 10px;border-radius:10px;background:var(--primary-soft);color:var(--primary);font-size:14px;line-height:1.45}.lab-choices{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-choice{min-height:44px;width:100%;text-align:left;padding:8px 12px}.lab-controls{display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-op-group{display:flex;flex-direction:column;gap:8px}.lab-tools{display:flex;flex-wrap:nowrap;gap:6px}.lab .ck-ui-op{min-height:44px;padding:6px 8px;white-space:nowrap;flex:1}.lab-actions{display:flex;gap:6px}.lab .ck-ui-sec{min-height:44px;padding:6px 10px;white-space:nowrap;flex:1}.lab .ck-ui-nav{display:flex;justify-content:space-between;gap:8px;margin-top:auto}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;padding:6px 12px;flex:1;white-space:nowrap}.lab.is-narrow .lab-stage-wrap{flex-direction:column}.lab.is-narrow .lab-board{width:100%;flex-direction:row;flex-wrap:wrap}.lab.is-narrow .lab-board-sec{flex:1;min-width:130px}.lab.is-narrow .lab-icons{grid-template-columns:repeat(5,20px);justify-content:start}.lab.is-narrow .lab-legend{width:100%;border-top:none;padding-top:0}.lab.is-narrow .lab-bottom{grid-template-columns:1fr}.lab.is-narrow .ck-ui-tab{padding:6px 6px;font-size:13px}.lab.is-narrow .ck-ui-op{padding:6px 4px;font-size:13px}.lab-hidden{display:none !important}";
export const html = "<div class=\"lab\" data-lab><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 只有一條路</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 蓋一座天橋</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 設計你的通道</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\">🔊</button></div><div class=\"lab-stage-wrap\"><div class=\"lab-canvas-box\" data-canvas-box><canvas class=\"lab-canvas\" data-canvas tabindex=\"0\" aria-label=\"森林與公路俯視圖，按 G 放動物，B 選天橋，T 選隧道，F 選圍欄，左右鍵移位置，Enter 放下，R 重來\"></canvas></div><aside class=\"lab-board\" aria-label=\"動物過馬路結果\"><div class=\"lab-board-sec\"><div class=\"lab-board-title\">🌿 安全到達</div><div class=\"lab-icons\" data-safe-icons></div></div><div class=\"lab-board-sec\"><div class=\"lab-board-title\">💥 被車撞</div><div class=\"lab-icons\" data-hit-icons></div></div><div class=\"lab-legend\">\n          大動物：鹿、熊<br>\n          小動物：烏龜、青蛙、獾\n        </div></aside></div><div class=\"lab-bottom\"><section class=\"lab-card\" aria-live=\"polite\"><div><p class=\"lab-prompt\" data-prompt></p><p class=\"lab-sub\" data-sub></p><p class=\"lab-quote lab-hidden\" data-quote></p></div><div class=\"lab-choices\" data-choices></div></section><section class=\"lab-card lab-controls\"><div class=\"lab-op-group\" data-op-area><div class=\"lab-tools\" data-tools><button type=\"button\" class=\"ck-ui-op\" data-tool=\"overpass\">🌉 天橋</button><button type=\"button\" class=\"ck-ui-op\" data-tool=\"tunnel\">🕳️ 隧道</button><button type=\"button\" class=\"ck-ui-op\" data-tool=\"fence\">🚧 圍欄</button></div><div class=\"lab-actions\"><button type=\"button\" class=\"ck-ui-op\" data-release>🐾 放動物過去</button><button type=\"button\" class=\"ck-ui-op\" data-demo>✨ 示範</button></div><div class=\"lab-actions\"><button type=\"button\" class=\"ck-ui-sec\" data-clear>🧹 清除通道</button><button type=\"button\" class=\"ck-ui-sec\" data-retry>🔄 再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></section></div></div>";
export function mount(root, ctx) {
  const labEl = root.querySelector('[data-lab]');
  const canvasBox = root.querySelector('[data-canvas-box]');
  const canvas = root.querySelector('[data-canvas]');
  const g = canvas.getContext('2d');
  const tabs = Array.from(root.querySelectorAll('[data-step]'));
  const muteBtn = root.querySelector('[data-mute]');
  const safeIconsEl = root.querySelector('[data-safe-icons]');
  const hitIconsEl = root.querySelector('[data-hit-icons]');
  const promptEl = root.querySelector('[data-prompt]');
  const subEl = root.querySelector('[data-sub]');
  const quoteEl = root.querySelector('[data-quote]');
  const choicesEl = root.querySelector('[data-choices]');
  const opArea = root.querySelector('[data-op-area]');
  const toolsRow = root.querySelector('[data-tools]');
  const toolBtns = Array.from(root.querySelectorAll('[data-tool]'));
  const releaseBtn = root.querySelector('[data-release]');
  const demoBtn = root.querySelector('[data-demo]');
  const clearBtn = root.querySelector('[data-clear]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEPS = {
    1: {
      guessQ: '先猜一猜：動物直接過馬路，會怎樣？',
      choices: ['都能安全過去', '很多會被車撞到', '車子會停下來等'],
      correct: 1,
      actQ: '按「放動物過去」，看看 10 隻動物過馬路。',
      quote: '課本說：「動物在試圖穿過道路時可能會被撞死。」'
    },
    2: {
      guessQ: '先猜一猜：蓋一座天橋，所有動物都安全了嗎？',
      choices: ['都安全', '大動物比較安全，小動物還是危險', '沒差'],
      correct: 1,
      actQ: '把「天橋」放到虛線框上，再按「放動物過去」。',
      quote: '課本說：「有些跨越道路上方，可供較大型動物使用，例如加拿大馬鹿、鹿、熊和駝鹿。」'
    },
    3: {
      guessQ: '先猜一猜：怎樣讓大小動物都安全過馬路？',
      choices: ['再蓋一條大馬路', '天橋＋隧道＋圍欄一起用', '只放圍欄擋住動物'],
      correct: 1,
      actQ: '放天橋、隧道和圍欄（最多 2 座通道），再放動物。',
      quote: '課本說：「在許多設有野生動物通道的地方，車輛與動物之間的事故減少了。」'
    }
  };

  // Fixed species roster (10 animals: 4 large, 6 small) for deterministic outcomes
  const ROSTER = [
    { kind: 'deer', size: 'large', x: 0.14, speed: 58, delay: 0.0 },
    { kind: 'frog', size: 'small', x: 0.24, speed: 54, delay: 0.35 },
    { kind: 'bear', size: 'large', x: 0.38, speed: 55, delay: 0.7 },
    { kind: 'turtle', size: 'small', x: 0.47, speed: 44, delay: 1.05 },
    { kind: 'badger', size: 'small', x: 0.56, speed: 56, delay: 1.4 },
    { kind: 'deer', size: 'large', x: 0.65, speed: 58, delay: 1.75 },
    { kind: 'frog', size: 'small', x: 0.74, speed: 54, delay: 2.1 },
    { kind: 'turtle', size: 'small', x: 0.83, speed: 45, delay: 2.45 },
    { kind: 'bear', size: 'large', x: 0.49, speed: 55, delay: 2.8 },
    { kind: 'badger', size: 'small', x: 0.31, speed: 56, delay: 3.15 }
  ];

  // Fixed car schedule with clear gaps so ~5 animals get hit and ~5 pass safely in Step 1
  const CAR_SPECS = [
    { x: 0.18, dir: -1, lane: 0, speed: 0.22, color: '#e85d5d' },
    { x: 0.78, dir: -1, lane: 0, speed: 0.22, color: '#4a90d9' },
    { x: 0.12, dir: 1, lane: 1, speed: 0.24, color: '#f2c94c' },
    { x: 0.72, dir: 1, lane: 1, speed: 0.24, color: '#9b6fd6' }
  ];

  const TREES = [
    { x: 0.06, y: 0.11, r: 22, c: '#4c8c4a' },
    { x: 0.19, y: 0.08, r: 19, c: '#5da157' },
    { x: 0.34, y: 0.10, r: 23, c: '#3f7a3e' },
    { x: 0.52, y: 0.07, r: 20, c: '#5da157' },
    { x: 0.70, y: 0.11, r: 22, c: '#4c8c4a' },
    { x: 0.89, y: 0.09, r: 24, c: '#3f7a3e' },
    { x: 0.94, y: 0.23, r: 18, c: '#5da157' },
    { x: 0.05, y: 0.82, r: 21, c: '#3f7a3e' },
    { x: 0.18, y: 0.89, r: 23, c: '#4c8c4a' },
    { x: 0.84, y: 0.86, r: 22, c: '#5da157' },
    { x: 0.93, y: 0.79, r: 19, c: '#3f7a3e' }
  ];

  let step = 1;
  let phase = 'guess'; // 'guess' | 'act' | 'running' | 'done'
  let guessPick = [null, null, null];
  let structures = []; // [{ type: 'overpass'|'tunnel', x: 0..1 }]
  let fence = false;
  let selectedTool = null; // 'overpass' | 'tunnel' | 'fence' | null
  let cursorX = 0.5;
  let dragging = false;

  let animals = [];
  let cars = [];
  let effects = []; // { text, x, y, t, maxT, color }
  let particles = []; // { x, y, vx, vy, t, maxT, color }
  let simTime = 0;
  let idleTime = 0;

  let safeCount = 0;
  let hitCount = 0;
  let releasedCount = 0;
  let safeList = [];
  let hitList = [];

  let cssW = 580;
  let cssH = 340;
  let dpr = 1;

  function playTone(freq, dur, type = 'sine', vol = 0.12) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume();
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ac.currentTime);
      gain.gain.setValueAtTime(vol, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + dur);
    } catch (_) {}
  }

  function updateMuteIcon() {
    muteBtn.textContent = ctx.audio && ctx.audio.enabled ? '🔊' : '🔇';
  }

  function resetCars() {
    cars = CAR_SPECS.map(c => ({ ...c }));
  }

  function clearRunData() {
    animals = [];
    effects = [];
    particles = [];
    simTime = 0;
    safeCount = 0;
    hitCount = 0;
    releasedCount = 0;
    safeList = [];
    hitList = [];
    resetCars();
    renderBoard();
  }

  function renderBoard() {
    safeIconsEl.innerHTML = '';
    hitIconsEl.innerHTML = '';
    for (let i = 0; i < 10; i++) {
      const sDot = document.createElement('span');
      if (i < safeList.length) {
        sDot.className = 'lab-dot is-safe';
        sDot.textContent = animalEmoji(safeList[i]);
      } else {
        sDot.className = 'lab-dot is-empty';
      }
      safeIconsEl.appendChild(sDot);

      const hDot = document.createElement('span');
      if (i < hitList.length) {
        hDot.className = 'lab-dot is-hit';
        hDot.textContent = animalEmoji(hitList[i]);
      } else {
        hDot.className = 'lab-dot is-empty';
      }
      hitIconsEl.appendChild(hDot);
    }
  }

  function animalEmoji(kind) {
    if (kind === 'deer') return '🦌';
    if (kind === 'bear') return '🐻';
    if (kind === 'turtle') return '🐢';
    if (kind === 'frog') return '🐸';
    return '🦡';
  }

  function clampX(x) {
    return Math.max(0.14, Math.min(0.86, x));
  }

  function placeStructure(type, x) {
    if (phase === 'guess' || phase === 'running') return false;
    if (step === 1) return false;
    if (step === 2 && type !== 'overpass') return false;
    if (type === 'fence') {
      fence = !fence;
      playTone(440, 0.1, 'triangle', 0.1);
      syncUI();
      return true;
    }
    const nx = step === 2 && Math.abs(x - 0.5) < 0.14 ? 0.5 : clampX(x);
    if (step === 2) {
      structures = [{ type: 'overpass', x: nx }];
    } else {
      const existingIdx = structures.findIndex(s => Math.abs(s.x - nx) < 0.13);
      if (existingIdx >= 0) {
        structures[existingIdx] = { type, x: nx };
      } else if (structures.length < 2) {
        structures.push({ type, x: nx });
      } else {
        structures.shift();
        structures.push({ type, x: nx });
      }
    }
    playTone(type === 'overpass' ? 520 : 360, 0.12, 'triangle', 0.12);
    syncUI();
    return true;
  }

  function findTargetCrossing(a) {
    const valid = structures.filter(s => a.size === 'large' ? s.type === 'overpass' : true);
    if (!valid.length) return null;
    let best = null;
    let bestDist = 999;
    for (const s of valid) {
      const d = Math.abs(a.x - s.x);
      if (d < bestDist) {
        bestDist = d;
        best = s;
      }
    }
    // Large animals spot an overpass from afar and walk to it; small animals need a fence or proximity
    if (a.size === 'large' || fence) return best;
    return bestDist <= 0.12 ? best : null;
  }

  function startRelease() {
    if (phase === 'guess' || phase === 'running') return;
    clearRunData();
    phase = 'running';
    releasedCount = ROSTER.length;
    animals = ROSTER.map((r, idx) => {
      const target = findTargetCrossing(r);
      return {
        id: idx,
        kind: r.kind,
        size: r.size,
        x: r.x,
        y: 0.16,
        speed: r.speed,
        delay: r.delay,
        target,
        mode: 'approach', // 'approach' | 'guide' | 'cross' | 'safe' | 'hit'
        // Step 1: a few animals happen to cross in a gap between cars
        lucky: step === 1 && [1, 4, 6, 9].includes(idx),
        fade: 1,
        bob: idx * 0.9
      };
    });
    playTone(480, 0.1, 'sine', 0.1);
    syncUI();
  }

  function runDemo() {
    if (phase === 'guess') {
      guessPick[step - 1] = STEPS[step].correct;
      phase = 'act';
    }
    if (step === 2) {
      structures = [{ type: 'overpass', x: 0.5 }];
      fence = false;
    } else if (step === 3) {
      structures = [
        { type: 'overpass', x: 0.34 },
        { type: 'tunnel', x: 0.68 }
      ];
      fence = true;
    }
    startRelease();
  }

  function setupPosterShot() {
    step = 3;
    guessPick[2] = 1;
    phase = 'running';
    structures = [
      { type: 'overpass', x: 0.34 },
      { type: 'tunnel', x: 0.68 }
    ];
    fence = true;
    safeCount = 4;
    hitCount = 0;
    releasedCount = 10;
    safeList = ['deer', 'frog', 'bear', 'turtle'];
    hitList = [];
    renderBoard();
    cars = [
      { x: 0.15, dir: -1, lane: 0, speed: 0.22, color: '#e85d5d' },
      { x: 0.52, dir: -1, lane: 0, speed: 0.22, color: '#4a90d9' },
      { x: 0.84, dir: 1, lane: 1, speed: 0.24, color: '#f2c94c' }
    ];
    animals = [
      { id: 0, kind: 'deer', size: 'large', x: 0.34, y: 0.48, target: structures[0], mode: 'cross', fade: 1, bob: 0.4 },
      { id: 1, kind: 'frog', size: 'small', x: 0.68, y: 0.52, target: structures[1], mode: 'cross', fade: 1, bob: 1.1 },
      { id: 2, kind: 'bear', size: 'large', x: 0.24, y: 0.34, target: structures[0], mode: 'guide', fade: 1, bob: 2.0 },
      { id: 3, kind: 'badger', size: 'small', x: 0.78, y: 0.34, target: structures[1], mode: 'guide', fade: 1, bob: 0.8 },
      { id: 4, kind: 'turtle', size: 'small', x: 0.56, y: 0.82, target: structures[1], mode: 'safe', fade: 1, bob: 1.5 }
    ];
    syncUI();
  }

  function setStep(n) {
    const nextStep = Math.max(1, Math.min(3, Number(n) || 1));
    step = nextStep;
    structures = [];
    fence = false;
    selectedTool = step === 2 ? 'overpass' : step === 3 ? 'overpass' : null;
    cursorX = 0.5;
    clearRunData();
    phase = guessPick[step - 1] !== null ? 'act' : 'guess';
    syncUI();
  }

  function reset() {
    guessPick = [null, null, null];
    setStep(1);
  }

  function evaluateOutcome() {
    phase = 'done';
    const good = hitCount <= 1;
    playTone(good ? 660 : 240, 0.22, 'triangle', 0.14);
    syncUI();
  }

  function syncUI() {
    tabs.forEach(btn => {
      const s = Number(btn.dataset.step);
      const active = s === step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;

    const info = STEPS[step];
    choicesEl.innerHTML = '';
    quoteEl.classList.add('lab-hidden');

    if (phase === 'guess') {
      opArea.classList.add('lab-hidden');
      promptEl.textContent = info.guessQ;
      subEl.textContent = '選一個答案，再開始實驗。';
      info.choices.forEach((label, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice';
        if (guessPick[step - 1] === idx) b.classList.add('is-selected');
        b.textContent = label;
        b.addEventListener('click', () => {
          guessPick[step - 1] = idx;
          phase = 'act';
          playTone(540, 0.09, 'sine', 0.1);
          syncUI();
        }, { signal: ctx.signal });
        choicesEl.appendChild(b);
      });
      return;
    }

    opArea.classList.remove('lab-hidden');

    // Tool visibility per step
    if (step === 1) {
      toolsRow.classList.add('lab-hidden');
      clearBtn.classList.add('lab-hidden');
    } else if (step === 2) {
      toolsRow.classList.remove('lab-hidden');
      clearBtn.classList.remove('lab-hidden');
      toolBtns.forEach(b => {
        const t = b.dataset.tool;
        b.classList.toggle('lab-hidden', t !== 'overpass');
        b.classList.toggle('is-on', selectedTool === t);
      });
    } else {
      toolsRow.classList.remove('lab-hidden');
      clearBtn.classList.remove('lab-hidden');
      toolBtns.forEach(b => {
        const t = b.dataset.tool;
        b.classList.remove('lab-hidden');
        const isFenceOn = t === 'fence' && fence;
        b.classList.toggle('is-on', selectedTool === t || isFenceOn);
      });
    }

    const busy = phase === 'running';
    releaseBtn.disabled = busy;
    demoBtn.disabled = busy;
    clearBtn.disabled = busy;
    retryBtn.disabled = busy;

    if (phase === 'act' || phase === 'running') {
      promptEl.textContent = info.actQ;
      if (step === 3) {
        const bCount = structures.filter(s => s.type === 'overpass').length;
        const tCount = structures.filter(s => s.type === 'tunnel').length;
        subEl.textContent = `已放：天橋 ${bCount} 座、隧道 ${tCount} 座、圍欄 ${fence ? '有' : '無'}。`;
      } else if (step === 2) {
        subEl.textContent = structures.length ? '天橋放好了！按「放動物過去」。' : '點「天橋」再點馬路，或直接按「示範」。';
      } else {
        subEl.textContent = '觀察動物遇到車子會發生什麼事。';
      }
    } else if (phase === 'done') {
      const guessedRight = guessPick[step - 1] === info.correct;
      const prefix = guessedRight ? '你猜對了！' : '看看結果：';
      if (step === 1) {
        promptEl.textContent = `${prefix}很多動物沒辦法安全過去。`;
        subEl.textContent = '道路把棲息地切成兩半，直接過馬路很危險。';
        quoteEl.textContent = info.quote;
        quoteEl.classList.remove('lab-hidden');
      } else if (step === 2) {
        promptEl.textContent = `${prefix}大動物走天橋安全了，小動物還是有危險。`;
        subEl.textContent = '小動物需要地下隧道，還需要圍欄引導。';
        quoteEl.textContent = info.quote;
        quoteEl.classList.remove('lab-hidden');
      } else {
        if (hitCount <= 1) {
          promptEl.textContent = `${prefix}每種動物都有安全的路！事故變少了。`;
          subEl.textContent = '大動物走天橋、小動物走隧道，加上圍欄最安全。';
          quoteEl.textContent = info.quote;
          quoteEl.classList.remove('lab-hidden');
        } else {
          promptEl.textContent = '還有動物在危險過馬路！';
          subEl.textContent = '哪些動物還在過馬路？試試加一種通道或圍欄。';
        }
      }
    }
  }

  function stepSimulation(dtMs) {
    const dt = Math.min(0.05, dtMs / 1000);
    idleTime += dt;

    // Move cars steadily
    for (const c of cars) {
      c.x += c.dir * c.speed * dt;
      if (c.dir > 0 && c.x > 1.10) c.x = -0.10;
      if (c.dir < 0 && c.x < -0.10) c.x = 1.10;
    }

    // Update floating text & particles
    for (let i = effects.length - 1; i >= 0; i--) {
      effects[i].t += dt;
      effects[i].y -= 18 * dt;
      if (effects[i].t >= effects[i].maxT) effects.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.t += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.t >= p.maxT) particles.splice(i, 1);
    }

    if (phase !== 'running') return;
    simTime += dt;

    const roadTop = 0.39;
    const roadBot = 0.61;
    const fenceY = 0.34;
    const goalY = 0.78;
    const normSpeedScale = 1 / 340;

    let finished = 0;

    for (const a of animals) {
      if (a.mode === 'safe') {
        finished++;
        a.bob += dt * 3;
        continue;
      }
      if (a.mode === 'hit') {
        a.fade = Math.max(0, a.fade - dt * 1.15);
        if (a.fade <= 0.01) finished++;
        continue;
      }
      if (simTime < a.delay) continue;

      a.bob += dt * 10;
      const v = a.speed * normSpeedScale;

      if (a.mode === 'approach') {
        const stopY = a.target ? fenceY : (fence ? fenceY : roadTop);
        a.y += v * dt;
        if (a.y >= stopY) {
          a.y = stopY;
          if (a.target) {
            a.mode = 'guide';
          } else if (fence) {
            // Fence without valid crossing: walks briefly along fence then slips through onto road
            a.guideTimer = (a.guideTimer || 0) + dt;
            a.x += (a.id % 2 === 0 ? 1 : -1) * v * 0.7 * dt;
            a.x = Math.max(0.1, Math.min(0.9, a.x));
            if (a.guideTimer > 0.8) a.mode = 'cross';
          } else {
            a.mode = 'cross';
          }
        }
      } else if (a.mode === 'guide') {
        const dx = a.target.x - a.x;
        if (Math.abs(dx) <= v * dt * 1.35) {
          a.x = a.target.x;
          a.mode = 'cross';
        } else {
          a.x += Math.sign(dx) * v * 1.3 * dt;
        }
      } else if (a.mode === 'cross') {
        a.y += v * dt;

        // Check car collision ONLY if not using a valid structure
        if (!a.target && !a.lucky && a.y > roadTop + 0.02 && a.y < roadBot - 0.02) {
          const lane = a.y < 0.5 ? 0 : 1;
          for (const c of cars) {
            if (c.lane === lane && Math.abs(c.x - a.x) < 0.072) {
              a.mode = 'hit';
              hitCount++;
              hitList.push(a.kind);
              renderBoard();
              playTone(170, 0.18, 'sawtooth', 0.12);
              effects.push({
                text: '砰！',
                x: a.x * cssW,
                y: a.y * cssH - 8,
                t: 0,
                maxT: 0.9,
                color: '#d94848'
              });
              if (!reducedMotion) {
                for (let k = 0; k < 6; k++) {
                  const ang = (Math.PI * 2 * k) / 6;
                  particles.push({
                    x: a.x * cssW,
                    y: a.y * cssH,
                    vx: Math.cos(ang) * 42,
                    vy: Math.sin(ang) * 42,
                    t: 0,
                    maxT: 0.45,
                    color: '#fff3b0'
                  });
                }
              }
              break;
            }
          }
        }

        if (a.mode === 'cross' && a.y >= goalY + (a.id % 3) * 0.03) {
          a.mode = 'safe';
          safeCount++;
          safeList.push(a.kind);
          renderBoard();
          playTone(620, 0.1, 'sine', 0.09);
          if (!reducedMotion) {
            for (let k = 0; k < 5; k++) {
              const ang = (Math.PI * 2 * k) / 5;
              particles.push({
                x: a.x * cssW,
                y: a.y * cssH,
                vx: Math.cos(ang) * 30,
                vy: Math.sin(ang) * 30,
                t: 0,
                maxT: 0.4,
                color: '#7ae582'
              });
            }
          }
        }
      }
    }

    if (finished === animals.length && animals.length > 0) {
      evaluateOutcome();
    }
  }

  function roundRectPath(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawScene() {
    const w = cssW;
    const h = cssH;
    const roadY = h * 0.39;
    const roadH = h * 0.22;

    // Forest ground gradient
    const bgGrad = g.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#c8e6be');
    bgGrad.addColorStop(0.38, '#d9f0cf');
    bgGrad.addColorStop(0.62, '#d5ecc9');
    bgGrad.addColorStop(1, '#bfe0b4');
    g.fillStyle = bgGrad;
    g.fillRect(0, 0, w, h);

    // Subtle sunlit grass patches
    g.fillStyle = 'rgba(255, 250, 210, 0.28)';
    g.beginPath();
    g.ellipse(w * 0.28, h * 0.22, w * 0.14, h * 0.07, 0, 0, Math.PI * 2);
    g.ellipse(w * 0.72, h * 0.78, w * 0.16, h * 0.08, 0, 0, Math.PI * 2);
    g.fill();

    // Pond & Food in lower forest
    const pondX = w * 0.48;
    const pondY = h * 0.87;
    const pondRx = Math.min(68, w * 0.14);
    const pondRy = Math.min(24, h * 0.07);
    g.fillStyle = '#5bb5d8';
    g.beginPath();
    g.ellipse(pondX, pondY, pondRx, pondRy, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#9be0f7';
    g.lineWidth = 2;
    const ripple = reducedMotion ? 0 : Math.sin(idleTime * 2.2) * 2;
    g.beginPath();
    g.ellipse(pondX, pondY, pondRx * 0.62 + ripple, pondRy * 0.5, 0, 0, Math.PI * 2);
    g.stroke();

    // Berries / food bushes next to pond
    const berryX = pondX + pondRx + 24;
    g.fillStyle = '#4e944f';
    g.beginPath();
    g.arc(berryX, pondY - 2, 13, 0, Math.PI * 2);
    g.arc(berryX + 14, pondY + 2, 11, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#e84a5f';
    for (const [dx, dy] of [[-4, -4], [4, -6], [12, 0], [17, 4], [2, 3]]) {
      g.beginPath();
      g.arc(berryX + dx, pondY + dy, 3, 0, Math.PI * 2);
      g.fill();
    }

    // Label: 水和食物
    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    g.fillStyle = '#1f3436';
    g.textAlign = 'center';
    g.fillText('水和食物', pondX + 18, pondY - pondRy - 6);

    // Decorative trees with gentle breeze sway
    for (let i = 0; i < TREES.length; i++) {
      const tr = TREES[i];
      const sway = reducedMotion ? 0 : Math.sin(idleTime * 1.6 + i) * 1.8;
      const tx = tr.x * w + sway;
      const ty = tr.y * h;
      const rad = tr.r * (w < 420 ? 0.8 : 1);
      g.fillStyle = 'rgba(31, 52, 54, 0.12)';
      g.beginPath();
      g.arc(tx + 3, ty + 4, rad, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = tr.c;
      g.beginPath();
      g.arc(tx, ty, rad, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,0.16)';
      g.beginPath();
      g.arc(tx - rad * 0.28, ty - rad * 0.28, rad * 0.42, 0, Math.PI * 2);
      g.fill();
    }

    // Underpass portals & subterranean track (drawn BEFORE road surface so road covers tunnel middle)
    for (const s of structures) {
      if (s.type !== 'tunnel') continue;
      const sx = s.x * w;
      const tw = 38;
      // Concrete headwalls at top and bottom of road
      g.fillStyle = '#8b999c';
      roundRectPath(sx - tw / 2, roadY - 10, tw, 12, 3);
      g.fill();
      roundRectPath(sx - tw / 2, roadY + roadH - 2, tw, 12, 3);
      g.fill();
      // Dark tunnel openings
      g.fillStyle = '#263234';
      roundRectPath(sx - tw / 2 + 5, roadY - 6, tw - 10, 8, 3);
      g.fill();
      roundRectPath(sx - tw / 2 + 5, roadY + roadH - 2, tw - 10, 8, 3);
      g.fill();
    }

    // Two-lane Asphalt Road
    g.fillStyle = '#4e585b';
    g.fillRect(0, roadY, w, roadH);
    // Road shoulders
    g.fillStyle = '#d8cfb8';
    g.fillRect(0, roadY - 3, w, 3);
    g.fillRect(0, roadY + roadH, w, 3);
    // Center dashed yellow line
    g.strokeStyle = '#f7d060';
    g.lineWidth = 3;
    g.setLineDash([14, 12]);
    g.beginPath();
    g.moveTo(0, roadY + roadH / 2);
    g.lineTo(w, roadY + roadH / 2);
    g.stroke();
    g.setLineDash([]);

    // Subtle tunnel dashed path across road so kids see tunnel goes underneath
    for (const s of structures) {
      if (s.type !== 'tunnel') continue;
      const sx = s.x * w;
      g.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      g.lineWidth = 2;
      g.setLineDash([4, 4]);
      g.strokeRect(sx - 13, roadY + 2, 26, roadH - 4);
      g.setLineDash([]);
    }

    // Target hint box in Step 2
    if (step === 2 && phase !== 'guess' && structures.length === 0) {
      const hx = 0.5 * w;
      g.save();
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2.5;
      g.setLineDash([6, 5]);
      roundRectPath(hx - 28, roadY - 12, 56, roadH + 24, 10);
      g.stroke();
      g.fillStyle = 'rgba(255, 255, 255, 0.72)';
      g.fill();
      g.setLineDash([]);
      g.fillStyle = '#1f555c';
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillText('放天橋', hx, roadY + roadH / 2 + 5);
      g.restore();
    }

    // Fence along upper road edge (with gaps at placed crossings)
    if (fence) {
      const fy = h * 0.34;
      g.strokeStyle = '#8c5a2b';
      g.lineWidth = 3.5;
      g.beginPath();
      let penDown = false;
      for (let px = 12; px <= w - 12; px += 4) {
        const nx = px / w;
        const nearCrossing = structures.some(s => Math.abs(s.x - nx) < 0.055);
        if (nearCrossing) {
          penDown = false;
        } else {
          if (!penDown) {
            g.moveTo(px, fy);
            penDown = true;
          } else {
            g.lineTo(px, fy);
          }
        }
      }
      g.stroke();
      // Fence posts
      g.fillStyle = '#6b421c';
      for (let px = 16; px <= w - 16; px += 22) {
        const nx = px / w;
        if (!structures.some(s => Math.abs(s.x - nx) < 0.055)) {
          g.fillRect(px - 2, fy - 5, 4, 10);
        }
      }
    }

    // Draw animals using TUNNEL underneath road (before cars, faintly visible as underground silhouette)
    for (const a of animals) {
      if (simTime < a.delay) continue;
      const inTunnel = a.target && a.target.type === 'tunnel' && a.y > roadY / h && a.y < (roadY + roadH) / h;
      if (inTunnel) {
        drawAnimal(a, true);
      }
    }

    // Draw Cars on the road (cars pass OVER tunnels and UNDER overpasses)
    for (const c of cars) {
      drawCar(c, roadY, roadH);
    }

    // Draw Overpasses (green vegetated wildlife bridges OVER road and cars)
    for (const s of structures) {
      if (s.type !== 'overpass') continue;
      const sx = s.x * w;
      const bw = 52;
      const by = roadY - 12;
      const bh = roadH + 24;

      // Shadow on road
      g.fillStyle = 'rgba(20, 32, 34, 0.25)';
      roundRectPath(sx - bw / 2 + 4, by + 4, bw, bh, 10);
      g.fill();

      // Bridge deck with lush vegetation
      const bGrad = g.createLinearGradient(sx - bw / 2, by, sx + bw / 2, by);
      bGrad.addColorStop(0, '#5a9e56');
      bGrad.addColorStop(0.5, '#78be6e');
      bGrad.addColorStop(1, '#5a9e56');
      g.fillStyle = bGrad;
      roundRectPath(sx - bw / 2, by, bw, bh, 10);
      g.fill();

      // Wooden side railings
      g.strokeStyle = '#7c4d25';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(sx - bw / 2 + 2, by + 6);
      g.lineTo(sx - bw / 2 + 2, by + bh - 6);
      g.moveTo(sx + bw / 2 - 2, by + 6);
      g.lineTo(sx + bw / 2 - 2, by + bh - 6);
      g.stroke();

      // Shrubs along bridge edges
      g.fillStyle = '#3f7d3c';
      for (const dy of [12, bh / 2, bh - 12]) {
        g.beginPath();
        g.arc(sx - bw / 2 + 8, by + dy, 5, 0, Math.PI * 2);
        g.arc(sx + bw / 2 - 8, by + dy, 5, 0, Math.PI * 2);
        g.fill();
      }
    }

    // Draw all ground & overpass animals (above overpass deck so they walk on top of the bridge!)
    for (const a of animals) {
      if (simTime < a.delay) continue;
      const inTunnel = a.target && a.target.type === 'tunnel' && a.y > roadY / h && a.y < (roadY + roadH) / h;
      if (!inTunnel) {
        drawAnimal(a, false);
      }
    }

    // Keyboard placement preview cursor when active
    if ((phase === 'act' || phase === 'done') && step > 1 && selectedTool && selectedTool !== 'fence' && document.activeElement === canvas) {
      const cx = cursorX * w;
      g.save();
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2;
      g.setLineDash([4, 4]);
      roundRectPath(cx - 26, roadY - 12, 52, roadH + 24, 8);
      g.stroke();
      g.restore();
    }

    // Particles
    for (const p of particles) {
      g.globalAlpha = Math.max(0, 1 - p.t / p.maxT);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, 4, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;

    // Onomatopoeia popups ("砰！")
    for (const ef of effects) {
      const prog = ef.t / ef.maxT;
      const scale = prog < 0.25 ? 0.7 + prog * 2 : 1.2 - (prog - 0.25) * 0.3;
      g.save();
      g.globalAlpha = Math.max(0, 1 - prog);
      g.translate(ef.x, ef.y);
      g.scale(scale, scale);
      g.font = '800 18px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.lineWidth = 4;
      g.strokeStyle = '#ffffff';
      g.strokeText(ef.text, 0, 0);
      g.fillStyle = ef.color;
      g.fillText(ef.text, 0, 0);
      g.restore();
    }
  }

  function drawCar(c, roadY, roadH) {
    const cx = c.x * cssW;
    const laneCenter = c.lane === 0 ? roadY + roadH * 0.27 : roadY + roadH * 0.73;
    const cw = 36;
    const ch = 18;
    g.save();
    g.translate(cx, laneCenter);
    if (c.dir < 0) g.scale(-1, 1);

    // Car shadow
    g.fillStyle = 'rgba(0,0,0,0.22)';
    roundRectPath(-cw / 2 + 2, -ch / 2 + 3, cw, ch, 5);
    g.fill();

    // Car body
    g.fillStyle = c.color;
    roundRectPath(-cw / 2, -ch / 2, cw, ch, 5);
    g.fill();

    // Windshield & roof
    g.fillStyle = 'rgba(255,255,255,0.75)';
    roundRectPath(-4, -ch / 2 + 3, 12, ch - 6, 3);
    g.fill();

    // Headlights
    g.fillStyle = '#fff59d';
    g.fillRect(cw / 2 - 3, -ch / 2 + 2, 3, 4);
    g.fillRect(cw / 2 - 3, ch / 2 - 6, 3, 4);
    g.restore();
  }

  function drawAnimal(a, underground) {
    if (a.fade <= 0.01) return;
    const ax = a.x * cssW;
    const wiggle = a.mode === 'hit' || reducedMotion ? 0 : Math.sin(a.bob) * 1.5;
    const ay = a.y * cssH + wiggle;
    const isHit = a.mode === 'hit';

    g.save();
    g.translate(ax, ay);
    g.globalAlpha = underground ? 0.35 : a.fade;

    if (a.size === 'large') {
      // Large animal (Deer or Bear)
      const bodyCol = isHit ? '#9aa2a4' : (a.kind === 'deer' ? '#c68642' : '#6d4c3d');
      const headCol = isHit ? '#b0b7b9' : (a.kind === 'deer' ? '#d99b56' : '#593c2f');

      // Shadow
      g.fillStyle = 'rgba(0,0,0,0.16)';
      g.beginPath();
      g.ellipse(2, 3, 10, 14, 0, 0, Math.PI * 2);
      g.fill();

      // Body
      g.fillStyle = bodyCol;
      g.beginPath();
      g.ellipse(0, -2, 9, 13, 0, 0, Math.PI * 2);
      g.fill();

      // Head facing down
      g.fillStyle = headCol;
      g.beginPath();
      g.arc(0, 10, 6.5, 0, Math.PI * 2);
      g.fill();

      if (a.kind === 'deer') {
        // Antlers
        g.strokeStyle = isHit ? '#8a9294' : '#f3e5ab';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(-4, 7);
        g.lineTo(-9, 2);
        g.moveTo(4, 7);
        g.lineTo(9, 2);
        g.stroke();
      } else {
        // Bear round ears
        g.fillStyle = bodyCol;
        g.beginPath();
        g.arc(-5, 6, 3, 0, Math.PI * 2);
        g.arc(5, 6, 3, 0, Math.PI * 2);
        g.fill();
      }
    } else {
      // Small animal (Turtle, Frog, Badger)
      const col = isHit
        ? '#9aa2a4'
        : a.kind === 'turtle'
          ? '#4b9b50'
          : a.kind === 'frog'
            ? '#6ecb3c'
            : '#5c6366';

      g.fillStyle = 'rgba(0,0,0,0.15)';
      g.beginPath();
      g.arc(1.5, 2, 7.5, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = col;
      g.beginPath();
      g.ellipse(0, 0, 6.5, 8, 0, 0, Math.PI * 2);
      g.fill();

      if (a.kind === 'turtle') {
        g.strokeStyle = isHit ? '#7d8587' : '#2d6a32';
        g.lineWidth = 1.5;
        g.beginPath();
        g.arc(0, -1, 4, 0, Math.PI * 2);
        g.stroke();
      } else if (a.kind === 'badger') {
        g.fillStyle = '#ffffff';
        g.fillRect(-3, 1, 1.8, 6);
        g.fillRect(1.2, 1, 1.8, 6);
      } else {
        // Frog eyes
        g.fillStyle = '#ffffff';
        g.beginPath();
        g.arc(-3, 5, 2, 0, Math.PI * 2);
        g.arc(3, 5, 2, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();
  }

  function resize() {
    const rect = labEl.getBoundingClientRect();
    const totalW = rect.width || 600;
    labEl.classList.toggle('is-narrow', totalW < 560);

    const boxRect = canvasBox.getBoundingClientRect();
    cssW = Math.max(260, Math.floor(boxRect.width || totalW));
    cssH = Math.max(240, Math.min(520, Math.round(cssW * 0.56)));
    dpr = Math.min(2, window.devicePixelRatio || 1);

    canvas.style.height = cssH + 'px';
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawScene();
  }

  // Event listeners
  tabs.forEach(btn => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.step)), { signal: ctx.signal });
  });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteIcon();
    }
  }, { signal: ctx.signal });

  toolBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const t = btn.dataset.tool;
      if (t === 'fence') {
        placeStructure('fence', 0.5);
      } else {
        selectedTool = t;
        syncUI();
      }
    }, { signal: ctx.signal });
  });

  releaseBtn.addEventListener('click', startRelease, { signal: ctx.signal });
  demoBtn.addEventListener('click', runDemo, { signal: ctx.signal });
  clearBtn.addEventListener('click', () => {
    structures = [];
    fence = false;
    clearRunData();
    phase = 'act';
    syncUI();
  }, { signal: ctx.signal });
  retryBtn.addEventListener('click', () => {
    clearRunData();
    phase = 'act';
    syncUI();
  }, { signal: ctx.signal });

  prevBtn.addEventListener('click', () => setStep(step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(step + 1), { signal: ctx.signal });

  // Pointer interaction on canvas to place structures
  function getNormX(e) {
    const r = canvas.getBoundingClientRect();
    return clampX((e.clientX - r.left) / (r.width || 1));
  }

  canvas.addEventListener('pointerdown', e => {
    if (phase === 'guess' || phase === 'running' || step === 1) return;
    canvas.setPointerCapture(e.pointerId);
    dragging = true;
    const nx = getNormX(e);
    cursorX = nx;
    const toolToPlace = step === 2 ? 'overpass' : (selectedTool === 'tunnel' ? 'tunnel' : 'overpass');
    placeStructure(toolToPlace, nx);
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    const nx = getNormX(e);
    cursorX = nx;
    const toolToPlace = step === 2 ? 'overpass' : (selectedTool === 'tunnel' ? 'tunnel' : 'overpass');
    placeStructure(toolToPlace, nx);
  }, { signal: ctx.signal });

  canvas.addEventListener('pointerup', e => {
    if (dragging) {
      dragging = false;
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    }
  }, { signal: ctx.signal });

  // Keyboard controls: G release, B bridge, T tunnel, F fence, Arrows move, Enter place, R clear
  labEl.addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    if (k === 'g') {
      e.preventDefault();
      startRelease();
    } else if (k === 'b' && step >= 2 && phase !== 'guess') {
      e.preventDefault();
      selectedTool = 'overpass';
      canvas.focus();
      syncUI();
    } else if (k === 't' && step === 3 && phase !== 'guess') {
      e.preventDefault();
      selectedTool = 'tunnel';
      canvas.focus();
      syncUI();
    } else if (k === 'f' && step === 3 && phase !== 'guess') {
      e.preventDefault();
      placeStructure('fence', cursorX);
    } else if (k === 'arrowleft' && step >= 2 && phase !== 'guess') {
      e.preventDefault();
      cursorX = clampX(cursorX - 0.06);
    } else if (k === 'arrowright' && step >= 2 && phase !== 'guess') {
      e.preventDefault();
      cursorX = clampX(cursorX + 0.06);
    } else if (k === 'enter' && document.activeElement === canvas && step >= 2 && phase !== 'guess') {
      e.preventDefault();
      const toolToPlace = step === 2 ? 'overpass' : (selectedTool === 'tunnel' ? 'tunnel' : 'overpass');
      placeStructure(toolToPlace, cursorX);
    } else if (k === 'r' && phase !== 'guess') {
      e.preventDefault();
      structures = [];
      fence = false;
      clearRunData();
      phase = 'act';
      syncUI();
    }
  }, { signal: ctx.signal });

  const ro = new ResizeObserver(resize);
  ro.observe(labEl);

  ctx.onTick(dt => {
    if (ctx.shot !== 'poster') {
      stepSimulation(dt);
    }
    drawScene();
  });

  // Initialize
  updateMuteIcon();
  renderBoard();
  resetCars();
  if (ctx.shot === 'poster') {
    setupPosterShot();
  } else {
    setStep(1);
  }
  resize();

  // Test hook
  (window.__labs ||= {})['L2_crossing'] = {
    setStep(n) {
      setStep(n);
    },
    setParam(key, value) {
      if (key === 'guess') {
        guessPick[step - 1] = Number(value);
        if (phase === 'guess') phase = 'act';
        syncUI();
      } else if (key === 'structures' && Array.isArray(value)) {
        structures = value.slice(0, 2).map(s => ({ type: s.type, x: clampX(Number(s.x)) }));
        if (phase === 'guess') phase = 'act';
        syncUI();
      } else if (key === 'fence') {
        fence = Boolean(value);
        if (phase === 'guess') phase = 'act';
        syncUI();
      }
    },
    run() {
      runDemo();
    },
    state() {
      return {
        step,
        phase,
        structures: structures.map(s => ({ type: s.type, x: Number(s.x.toFixed(2)) })),
        fence,
        safe: safeCount,
        hit: hitCount,
        released: releasedCount
      };
    }
  };

  function destroy() {
    ro.disconnect();
  }

  return { reset, destroy };
}
