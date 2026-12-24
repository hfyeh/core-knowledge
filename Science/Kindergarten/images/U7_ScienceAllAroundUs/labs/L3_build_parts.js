export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-light:#e6f5f7;--accent:#f2a28a;--radius:14px;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;font-family:var(--font);color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:820px;margin:0 auto;overflow-x:hidden;display:flex;flex-direction:column;gap:10px}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.lab-tabs{display:flex;flex:1 1 auto;gap:6px;flex-wrap:wrap}.lab-tabs .ck-ui-tab{flex:1 1 0;min-width:96px;min-height:44px;padding:6px 8px}.lab-top .ck-ui-icon{flex:0 0 44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#fdf6e9}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--primary)}.lab-panels{display:flex;flex-direction:column;gap:10px}.lab-msg-card,.lab-ctrl-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:10px}.lab-prompt{margin:0;font-size:16px;line-height:1.5;font-weight:700;color:var(--text)}.lab-sub{margin:0;font-size:15px;line-height:1.5;color:var(--text)}.lab-quote{margin:0;padding:8px 10px;border-radius:10px;background:var(--primary-light);color:var(--primary);font-size:15px;line-height:1.45;font-weight:600}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab-choices .ck-ui-choice{flex:1 1 140px;min-height:46px;padding:8px 10px;text-align:center}.lab [hidden]{display:none !important}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-ops .ck-ui-op,.lab-ctrl-card .ck-ui-sec{width:100%;min-height:46px;padding:8px 12px}.lab-ctrl-card .ck-ui-nav{display:flex;gap:8px;margin-top:auto}.lab-ctrl-card .ck-ui-nav .ck-ui-prev,.lab-ctrl-card .ck-ui-nav .ck-ui-next{flex:1 1 0;min-height:46px;padding:8px 10px}.lab-badge-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:14px;color:var(--muted)}@media (min-width:560px){.lab-panels{flex-direction:row;align-items:stretch}.lab-msg-card{flex:1.45 1 0}.lab-ctrl-card{flex:1 1 0;justify-content:space-between}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs lab-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 搭高塔</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 改蓋房子</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 變身小橋</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"靜音切換\" title=\"聲音開關\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" tabindex=\"0\" aria-label=\"積木搭建遊戲室，按空白鍵放下一塊或示範，按 R 拆開重試\"></canvas></div><div class=\"lab-panels\"><div class=\"lab-msg-card\" data-role=\"msg-card\"><p class=\"lab-prompt\" data-role=\"prompt\"></p><div class=\"lab-choices\" data-role=\"choices\"></div><p class=\"lab-sub\" data-role=\"result\" hidden></p><p class=\"lab-quote\" data-role=\"quote\" hidden></p></div><div class=\"lab-ctrl-card\"><div class=\"lab-ops\" data-role=\"ops\" hidden><button type=\"button\" class=\"ck-ui-op\" data-role=\"demo\"></button></div><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\" hidden>拆開重試</button><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const signal = ctx.signal;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = root.querySelector('[data-role="canvas"]');
  const stage = root.querySelector('[data-role="stage"]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-role="mute"]');
  const promptEl = root.querySelector('[data-role="prompt"]');
  const choicesEl = root.querySelector('[data-role="choices"]');
  const resultEl = root.querySelector('[data-role="result"]');
  const quoteEl = root.querySelector('[data-role="quote"]');
  const opsEl = root.querySelector('[data-role="ops"]');
  const demoBtn = root.querySelector('[data-role="demo"]');
  const retryBtn = root.querySelector('[data-role="retry"]');
  const prevBtn = root.querySelector('[data-role="prev"]');
  const nextBtn = root.querySelector('[data-role="next"]');
  const g = canvas.getContext('2d');

  // Step definitions
  const STEPS = {
    1: {
      shape: 'tower',
      prompt: '先猜：把這 6 塊小積木疊起來，可以組成什麼？',
      choices: [
        { id: 'tower', label: '🏰 高高的大樓高塔', correct: true },
        { id: 'ball', label: '⚽ 一顆圓球', correct: false },
        { id: 'soup', label: '🥣 一碗湯', correct: false }
      ],
      demoLabel: '開始搭高塔',
      hintDo: '點一下虛線位置，或按「開始搭高塔」！',
      resultCorrect: '你猜對了！6 塊小積木拼成了一座高塔！',
      resultWrong: '猜得不錯，看這裡：6 塊小積木拼成了一座高塔！',
      quote: '課本說：「小零件可以拼在一起，組成更大的東西。」'
    },
    2: {
      shape: 'house',
      prompt: '先猜：拆開高塔，用同樣 6 塊積木，能不能蓋房子？',
      choices: [
        { id: 'yes', label: '🏠 可以！', correct: true },
        { id: 'no', label: '🛒 不行，要買新積木', correct: false }
      ],
      demoLabel: '拆開改蓋房子',
      hintDo: '點一下虛線位置，或按「拆開改蓋房子」！',
      resultCorrect: '你猜對了！不用加新積木，就變成一棟房子了！',
      resultWrong: '原來可以喔！同樣 6 塊積木就變成一棟房子了！',
      quote: '課本說：「你可以把高塔拆開，改搭別的東西。你可以蓋一棟房子，它也是用積木做成的。」'
    },
    3: {
      shape: 'bridge',
      prompt: '先猜：拆開房子，這 6 塊積木還能變成小橋嗎？',
      choices: [
        { id: 'yes', label: '🌉 還能變成小橋！', correct: true },
        { id: 'no', label: '🧱 只能蓋高塔和房子', correct: false }
      ],
      demoLabel: '拆開改蓋小橋',
      hintDo: '點一下虛線位置，或按「拆開改蓋小橋」！',
      resultCorrect: '你猜對了！同一組 6 塊積木，蓋出三種東西！',
      resultWrong: '看喔！同一組 6 塊積木，還能變成穩固小橋！',
      quote: '課本說：「有些小零件可以用來建造許多不同的物體。」'
    }
  };

  // Fixed 6 wooden blocks (always the exact same 6 pieces)
  const BLOCK_DEFS = [
    { id: 0, kind: 'rect', w: 56, h: 36, color: '#3b82c4', dark: '#245b8f', light: '#75b0e5', label: '1' },
    { id: 1, kind: 'rect', w: 56, h: 36, color: '#3b82c4', dark: '#245b8f', light: '#75b0e5', label: '2' },
    { id: 2, kind: 'square', w: 40, h: 40, color: '#f0b933', dark: '#b88612', light: '#fae08a', label: '3' },
    { id: 3, kind: 'square', w: 40, h: 40, color: '#f0b933', dark: '#b88612', light: '#fae08a', label: '4' },
    { id: 4, kind: 'beam', w: 120, h: 24, color: '#ef7f42', dark: '#b8501c', light: '#f9b38a', label: '5' },
    { id: 5, kind: 'roof', w: 120, h: 46, color: '#d9534f', dark: '#9e2a27', light: '#f09592', label: '6' }
  ];

  // State
  let step = 1;
  let phase = 'guess'; // 'guess' | 'ready' | 'building' | 'done'
  let guessId = null;
  let guessCorrect = false;
  let builtShape = null;
  const completedShapes = new Set();

  let cssW = 640;
  let cssH = 426;
  let dpr = 1;
  let time = 0;

  // Blocks runtime state (normalized center x, bottom y relative to floor)
  const blocks = BLOCK_DEFS.map(d => ({
    ...d,
    x: 0, y: 0, rot: 0,
    sx: 0, sy: 0, srot: 0,
    tx: 0, ty: 0, trot: 0,
    prog: 1,
    placed: false,
    moving: false,
    bounce: 0
  }));

  // FX
  let sparkles = [];
  let pops = []; // onomatopoeia labels
  let shake = 0;
  let autoQueue = [];
  let autoTimer = 0;
  let scatterTimer = 0;

  // Bridge toy car
  const car = { active: false, x: -60, speed: 0, bob: 0 };

  function playTone(freq, dur, type = 'triangle', vol = 0.14) {
    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.55, now + dur);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur);
  }

  function playClack(idx) {
    const base = 220 + (idx % 4) * 55;
    playTone(base, 0.08, 'triangle', 0.16);
    playTone(base * 2.1, 0.05, 'sine', 0.08);
  }

  function playPop() {
    playTone(420, 0.12, 'sine', 0.12);
    setTimeout(() => playTone(560, 0.14, 'triangle', 0.1), 80);
  }

  function playSuccess() {
    playTone(523, 0.14, 'triangle', 0.12);
    setTimeout(() => playTone(659, 0.14, 'triangle', 0.12), 110);
    setTimeout(() => playTone(784, 0.24, 'triangle', 0.14), 220);
  }

  function updateMuteIcon() {
    const on = ctx.audio ? ctx.audio.enabled : true;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', on ? '關閉聲音' : '開啟聲音');
  }

  // Layout helpers
  function getFloorY() {
    return cssH * 0.80;
  }

  function getScale() {
    return cssW < 500 ? Math.max(0.72, cssW / 470) : Math.min(1.06, cssW / 620);
  }

  // Target positions in floor-relative coordinates (x offset from center, y height above floor)
  // Using block sizes BEFORE scale so every shape is physically flush with zero floating gaps.
  function getScatterTargets() {
    const s = getScale();
    const cx = cssW * 0.5;
    const floor = getFloorY();
    const spreads = [-175, -108, -46, 12, 92, 178];
    const spreadScale = cssW < 480 ? 0.66 : (cssW < 600 ? 0.84 : 1);
    return BLOCK_DEFS.map((d, i) => ({
      x: cx + spreads[i] * spreadScale,
      y: floor - (i % 2 === 0 ? 0 : 12 * s) * 0,
      rot: ((i % 2 === 0 ? -1 : 1) * 0.04)
    }));
  }

  function getShapeTargets(shape) {
    const s = getScale();
    const cx = cssW * 0.5;
    const floor = getFloorY();

    if (shape === 'tower') {
      // Bottom: blue1 & blue2 side by side (56+56 = 112 wide, h=36)
      // Tier 2: orange beam centered (120 wide, h=24) -> bottom at 36
      // Tier 3: yellow1 & yellow2 side by side (40+40 = 80 wide, h=40) -> bottom at 60
      // Top: red roof (120 wide, h=46) -> bottom at 100
      return [
        { x: cx - 30 * s, y: floor, rot: 0 },            // blue 1
        { x: cx + 30 * s, y: floor, rot: 0 },            // blue 2
        { x: cx - 22 * s, y: floor - 60 * s, rot: 0 },   // yellow 1
        { x: cx + 22 * s, y: floor - 60 * s, rot: 0 },   // yellow 2
        { x: cx, y: floor - 36 * s, rot: 0 },            // orange beam
        { x: cx, y: floor - 100 * s, rot: 0 }            // red roof
      ];
    }

    if (shape === 'house') {
      // Wide cozy house:
      // Left wall: blue1 (rotated 90°? keep upright or flat: upright h=56, w=36 makes nice walls!)
      // Use rotated blue1 & blue2 as tall pillars: w=36, h=56
      // Wait: if we keep exact dimensions with rot = PI/2, height is 56!
      // Let's keep them flat/upright cleanly:
      // Left blue (flat 56x36) + Right blue (flat 56x36) with 48px door gap? No, make 2 blue upright (36x56) outside, 2 yellow (40x40) sitting nicely!
      // Even simpler & rock solid:
      // Bottom row: blue1 (cx - 52, w=56, h=36), blue2 (cx + 52, w=56, h=36) -> leaves 48 gap (door!)
      // Second row: yellow1 (cx - 46, w=40, h=40) at y=36, yellow2 (cx + 46, w=40, h=40) at y=36
      // Lintel: orange beam (cx, w=120, h=24) at y=76
      // Roof: red triangle (cx, w=120, h=46) at y=100
      return [
        { x: cx - 44 * s, y: floor, rot: 0 },            // blue 1 (left base wall)
        { x: cx + 44 * s, y: floor, rot: 0 },            // blue 2 (right base wall)
        { x: cx - 36 * s, y: floor - 36 * s, rot: 0 },   // yellow 1 (left window wall)
        { x: cx + 36 * s, y: floor - 36 * s, rot: 0 },   // yellow 2 (right window wall)
        { x: cx, y: floor - 76 * s, rot: 0 },            // orange lintel
        { x: cx, y: floor - 100 * s, rot: 0 }            // red roof
      ];
    }

    // bridge: spans a small blue stream in the center
    // Left pier: blue1 (cx - 72, y=0) + yellow1 (cx - 72, y=36) -> top 76
    // Right pier: blue2 (cx + 72, y=0) + yellow2 (cx + 72, y=36) -> top 76
    // Wait: orange beam is 120 wide, so piers at cx - 50 and cx + 50 (inner gap 44, beam spans -60..+60 safely resting on both!)
    // Actually make piers blue1 at cx-46 (y=0, h=36), blue2 at cx+46 (y=0, h=36)
    // Deck: orange beam at cx (y=36, h=24) -> top at 60!
    // Side ramps / guard blocks: yellow1 at cx-86 (y=0, h=40), yellow2 at cx+86 (y=0, h=40)
    // Wait - yellow1 and yellow2 are 40 tall, deck top is 60! Or put blue1 & blue2 upright at cx-52 and cx+52? No, keep rot=0:
    // Left abutment: blue1 (cx-52, y=0, w=56, h=36) -> top 36
    // Right abutment: blue2 (cx+52, y=0, w=56, h=36) -> top 36
    // Center deck: orange beam (cx, y=36, w=120, h=24) -> spans -60 to +60, rests firmly on both blue blocks!
    // Side steps/lantern pillars: yellow1 (cx-96, y=0, w=40, h=40) and yellow2 (cx+96, y=0, w=40, h=40)
    // Wait: roof triangle on top as a decorative arch/canopy at cx, y=60! Or put roof as a neat bridge ramp/arch!
    return [
      { x: cx - 50 * s, y: floor, rot: 0 },            // blue 1 (left pier)
      { x: cx + 50 * s, y: floor, rot: 0 },            // blue 2 (right pier)
      { x: cx - 98 * s, y: floor, rot: 0 },            // yellow 1 (left bank block)
      { x: cx + 98 * s, y: floor, rot: 0 },            // yellow 2 (right bank block)
      { x: cx, y: floor - 36 * s, rot: 0 },            // orange beam (bridge deck)
      { x: cx, y: floor - 60 * s, rot: 0 }             // red triangle (bridge arch roof)
    ];
  }

  function getBuildOrder(shape) {
    // Bottom-to-top build order for realistic stacking
    if (shape === 'tower') return [0, 1, 4, 2, 3, 5];
    if (shape === 'house') return [0, 1, 2, 3, 4, 5];
    return [0, 1, 2, 3, 4, 5];
  }

  function snapBlocksImmediate(targets, placed) {
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      const t = targets[i];
      b.x = b.sx = b.tx = t.x;
      b.y = b.sy = b.ty = t.y;
      b.rot = b.srot = b.trot = t.rot;
      b.prog = 1;
      b.moving = false;
      b.placed = placed;
      b.bounce = 0;
    }
  }

  function moveBlockTo(idx, target, placed) {
    const b = blocks[idx];
    b.sx = b.x;
    b.sy = b.y;
    b.srot = b.rot;
    b.tx = target.x;
    b.ty = target.y;
    b.trot = target.rot;
    b.prog = 0;
    b.moving = true;
    b.placed = placed;
  }

  function spawnSparkles(x, y, count = 8, color = '#ffe066') {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 40 + Math.random() * 60;
      sparkles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        life: 0.45 + Math.random() * 0.2,
        maxLife: 0.65,
        r: 3 + Math.random() * 3,
        color
      });
    }
  }

  function spawnPop(x, y, text) {
    if (reducedMotion) return;
    pops.push({ x, y, text, life: 0.7, maxLife: 0.7 });
  }

  function finishBuild() {
    const def = STEPS[step];
    phase = 'done';
    builtShape = def.shape;
    completedShapes.add(def.shape);
    playSuccess();
    const s = getScale();
    spawnSparkles(cssW * 0.5, getFloorY() - 95 * s, 14, '#ffe066');
    spawnPop(cssW * 0.5, getFloorY() - 140 * s, def.shape === 'tower' ? '哇！高塔！' : (def.shape === 'house' ? '好棒的房子！' : '小橋完成！'));
    if (def.shape === 'bridge') {
      car.active = true;
      car.x = cssW * 0.08;
      car.speed = Math.max(110, cssW * 0.24);
    }
    updateUI();
  }

  function placeNextBlock() {
    if (phase === 'guess' || phase === 'done') return false;
    const def = STEPS[step];
    const order = getBuildOrder(def.shape);
    const targets = getShapeTargets(def.shape);
    const nextIdx = order.find(i => !blocks[i].placed);
    if (nextIdx === undefined) return false;
    phase = 'building';
    moveBlockTo(nextIdx, targets[nextIdx], true);
    updateUI();
    const allPlaced = order.every(i => blocks[i].placed);
    if (allPlaced) {
      setTimeout(() => {
        if (phase === 'building' && order.every(i => blocks[i].placed)) {
          finishBuild();
        }
      }, 420);
    }
    return true;
  }

  function scatterToFloor() {
    const scatter = getScatterTargets();
    autoQueue = [];
    autoTimer = 0;
    car.active = false;
    for (let i = 0; i < blocks.length; i++) {
      moveBlockTo(i, scatter[i], false);
    }
    playPop();
    spawnPop(cssW * 0.5, getFloorY() - 80, '嘩啦！拆開囉');
  }

  function runDemo() {
    if (phase === 'guess') return;
    if (phase === 'done') return;
    const def = STEPS[step];
    const order = getBuildOrder(def.shape);
    const remaining = order.filter(i => !blocks[i].placed);
    if (remaining.length === 0) {
      finishBuild();
      return;
    }
    phase = 'building';
    if (step >= 2 && remaining.length === 6 && builtShape && builtShape !== def.shape) {
      // First scatter gracefully, then queue build
      scatterToFloor();
      scatterTimer = 0.42;
      autoQueue = remaining.slice();
      autoTimer = 0;
    } else {
      scatterTimer = 0;
      autoQueue = remaining.slice();
      autoTimer = 0.02;
    }
    updateUI();
  }

  function retryStep() {
    autoQueue = [];
    autoTimer = 0;
    scatterTimer = 0;
    car.active = false;
    if (phase === 'guess') return;
    phase = 'ready';
    builtShape = null;
    scatterToFloor();
    updateUI();
  }

  function goToStep(n, preserveBuilt = false) {
    step = Math.max(1, Math.min(3, n));
    guessId = null;
    guessCorrect = false;
    autoQueue = [];
    autoTimer = 0;
    scatterTimer = 0;
    car.active = false;
    phase = 'guess';

    if (!preserveBuilt) {
      const prevShape = step === 2 ? 'tower' : (step === 3 ? 'house' : null);
      if (prevShape) {
        builtShape = prevShape;
        snapBlocksImmediate(getShapeTargets(prevShape), false);
      } else {
        builtShape = null;
        snapBlocksImmediate(getScatterTargets(), false);
      }
    }
    updateUI();
  }

  function selectGuess(choiceId) {
    const def = STEPS[step];
    const found = def.choices.find(c => c.id === choiceId);
    if (!found) return;
    guessId = choiceId;
    guessCorrect = found.correct;
    phase = 'ready';
    playPop();
    updateUI();
  }

  function updateUI() {
    const def = STEPS[step];
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === step);
      btn.setAttribute('aria-selected', s === step ? 'true' : 'false');
    });

    promptEl.textContent = def.prompt;
    choicesEl.innerHTML = '';
    def.choices.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (guessId === c.id ? ' is-selected' : '');
      b.textContent = c.label;
      b.addEventListener('click', () => selectGuess(c.id), { signal });
      choicesEl.appendChild(b);
    });

    if (phase === 'guess') {
      opsEl.hidden = true;
      retryBtn.hidden = true;
      resultEl.hidden = true;
      quoteEl.hidden = true;
    } else if (phase === 'ready' || phase === 'building') {
      opsEl.hidden = false;
      demoBtn.textContent = def.demoLabel;
      demoBtn.disabled = false;
      demoBtn.classList.toggle('is-on', phase === 'building');
      retryBtn.hidden = false;
      resultEl.hidden = false;
      resultEl.textContent = def.hintDo;
      quoteEl.hidden = true;
    } else {
      opsEl.hidden = false;
      demoBtn.textContent = def.demoLabel;
      demoBtn.disabled = true;
      demoBtn.classList.remove('is-on');
      retryBtn.hidden = false;
      resultEl.hidden = false;
      resultEl.textContent = guessCorrect ? def.resultCorrect : def.resultWrong;
      quoteEl.hidden = false;
      quoteEl.textContent = def.quote;
    }

    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;
    updateMuteIcon();
  }

  // Sizing
  function resize() {
    const rect = stage.getBoundingClientRect();
    cssW = Math.max(280, Math.round(rect.width || 640));
    const ratio = cssW >= 560 ? 1.5 : 1.15;
    cssH = Math.max(240, Math.min(520, Math.round(cssW / ratio)));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = cssH + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Re-anchor blocks to current layout cleanly
    if (phase === 'done' && builtShape) {
      snapBlocksImmediate(getShapeTargets(builtShape), true);
    } else if (phase === 'guess' && builtShape) {
      snapBlocksImmediate(getShapeTargets(builtShape), false);
    } else if (phase === 'guess') {
      snapBlocksImmediate(getScatterTargets(), false);
    } else if (phase === 'ready') {
      if (step >= 2 && builtShape) {
        snapBlocksImmediate(getShapeTargets(builtShape), false);
      } else {
        snapBlocksImmediate(getScatterTargets(), false);
      }
    }
  }

  // Drawing helpers
  function roundRectPath(x, y, w, h, r) {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawBackground() {
    const floorY = getFloorY();

    // Warm cream wall
    const wallGrad = g.createLinearGradient(0, 0, 0, floorY);
    wallGrad.addColorStop(0, '#fdf6e7');
    wallGrad.addColorStop(1, '#f4e6cc');
    g.fillStyle = wallGrad;
    g.fillRect(0, 0, cssW, floorY);

    // Subtle sunlit window glow
    const winW = Math.min(130, cssW * 0.24);
    const winH = Math.min(92, floorY * 0.34);
    const winX = cssW * 0.08;
    const winY = floorY * 0.22;
    g.save();
    roundRectPath(winX, winY, winW, winH, 10);
    g.fillStyle = '#dff3fb';
    g.fill();
    g.lineWidth = 4;
    g.strokeStyle = '#d9bfa0';
    g.stroke();
    // Window crossbars
    g.beginPath();
    g.moveTo(winX + winW * 0.5, winY);
    g.lineTo(winX + winW * 0.5, winY + winH);
    g.moveTo(winX, winY + winH * 0.5);
    g.lineTo(winX + winW, winY + winH * 0.5);
    g.stroke();
    // Gentle cloud drift inside window
    const cloudOffset = Math.sin(time * 0.4) * 8;
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.beginPath();
    g.arc(winX + winW * 0.35 + cloudOffset, winY + winH * 0.34, 12, 0, Math.PI * 2);
    g.arc(winX + winW * 0.5 + cloudOffset, winY + winH * 0.30, 15, 0, Math.PI * 2);
    g.arc(winX + winW * 0.65 + cloudOffset, winY + winH * 0.35, 11, 0, Math.PI * 2);
    g.fill();
    g.restore();

    // Baseboard
    g.fillStyle = '#e2c9a6';
    g.fillRect(0, floorY - 10, cssW, 10);

    // Warm wooden floor
    const floorGrad = g.createLinearGradient(0, floorY, 0, cssH);
    floorGrad.addColorStop(0, '#d8aa76');
    floorGrad.addColorStop(1, '#c38f59');
    g.fillStyle = floorGrad;
    g.fillRect(0, floorY, cssW, cssH - floorY);

    // Wood plank lines
    g.strokeStyle = 'rgba(130, 82, 40, 0.22)';
    g.lineWidth = 1.5;
    const rows = 3;
    for (let r = 1; r < rows; r++) {
      const py = floorY + ((cssH - floorY) / rows) * r;
      g.beginPath();
      g.moveTo(0, py);
      g.lineTo(cssW, py);
      g.stroke();
    }

    // Soft play mat
    const matW = cssW * 0.88;
    const matH = Math.max(46, (cssH - floorY) * 0.78);
    const matX = (cssW - matW) * 0.5;
    const matY = floorY + 6;
    roundRectPath(matX, matY, matW, matH, 16);
    g.fillStyle = '#edf5f3';
    g.fill();
    g.lineWidth = 2.5;
    g.strokeStyle = '#cfe0dc';
    g.stroke();

    // Small stream when on Step 3 (bridge)
    if (step === 3) {
      const sw = 72 * getScale();
      const sx = cssW * 0.5 - sw * 0.5;
      g.save();
      roundRectPath(sx, floorY - 2, sw, matH + 10, 12);
      const wg = g.createLinearGradient(sx, floorY, sx + sw, floorY + matH);
      wg.addColorStop(0, '#72c5e8');
      wg.addColorStop(1, '#4aa3cc');
      g.fillStyle = wg;
      g.fill();
      // Animated water ripples
      g.strokeStyle = 'rgba(255,255,255,0.65)';
      g.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        const wy = floorY + 12 + i * 16;
        const ox = Math.sin(time * 2.2 + i * 1.4) * 5;
        g.beginPath();
        g.moveTo(sx + 10 + ox, wy);
        g.quadraticCurveTo(sx + sw * 0.5 + ox, wy - 4, sx + sw - 10 + ox, wy);
        g.stroke();
      }
      g.restore();
    }
  }

  function drawBadges() {
    // Top-left piece count badge (always 6 pieces!)
    const pad = 10;
    const bx = pad;
    const by = pad;
    const bw = 136;
    const bh = 32;
    g.save();
    roundRectPath(bx, by, bw, bh, 16);
    g.fillStyle = '#ffffff';
    g.fill();
    g.lineWidth = 2;
    g.strokeStyle = '#1f555c';
    g.stroke();
    g.fillStyle = '#1f555c';
    g.font = '700 15px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('小零件：6 塊積木', bx + bw * 0.5, by + bh * 0.5 + 1);
    g.restore();

    // Top-right mini stamp record area
    const items = [
      { key: 'tower', label: '塔' },
      { key: 'house', label: '房' },
      { key: 'bridge', label: '橋' }
    ];
    const stampW = 36;
    const gap = 5;
    const totalW = items.length * stampW + (items.length - 1) * gap + 12;
    const rx = cssW - totalW - pad;
    const ry = pad;
    g.save();
    roundRectPath(rx, ry, totalW, 34, 14);
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.fill();
    g.lineWidth = 1.8;
    g.strokeStyle = '#d7e6e8';
    g.stroke();

    items.forEach((it, idx) => {
      const ix = rx + 6 + idx * (stampW + gap);
      const iy = ry + 4;
      const done = completedShapes.has(it.key);
      roundRectPath(ix, iy, stampW, 26, 8);
      g.fillStyle = done ? '#e6f5f7' : '#f2f4f4';
      g.fill();
      g.lineWidth = 1.5;
      g.strokeStyle = done ? '#1f9e6e' : '#cfdada';
      g.stroke();
      g.fillStyle = done ? '#1f555c' : '#8a999c';
      g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(done ? it.label + '✓' : it.label, ix + stampW * 0.5, iy + 13.5);
    });
    g.restore();
  }

  function drawBlockShape(d, cx, bottomY, rot, scale, isGhost) {
    const w = d.w * scale;
    const h = d.h * scale;
    g.save();
    g.translate(cx, bottomY);
    g.rotate(rot);

    if (isGhost) {
      g.setLineDash([6, 5]);
      g.lineWidth = 2.2;
      g.strokeStyle = 'rgba(31, 85, 92, 0.45)';
      g.fillStyle = 'rgba(230, 245, 247, 0.25)';
      if (d.kind === 'roof') {
        g.beginPath();
        g.moveTo(-w * 0.5, 0);
        g.lineTo(0, -h);
        g.lineTo(w * 0.5, 0);
        g.closePath();
        g.fill();
        g.stroke();
      } else {
        roundRectPath(-w * 0.5, -h, w, h, 5);
        g.fill();
        g.stroke();
      }
      g.restore();
      return;
    }

    // Drop shadow
    g.fillStyle = 'rgba(60, 40, 20, 0.16)';
    if (d.kind === 'roof') {
      g.beginPath();
      g.moveTo(-w * 0.5 + 3, 2);
      g.lineTo(3, -h + 3);
      g.lineTo(w * 0.5 + 3, 2);
      g.closePath();
      g.fill();
    } else {
      roundRectPath(-w * 0.5 + 3, -h + 3, w, h, 6);
      g.fill();
    }

    // Wood block body with gradient
    const grad = g.createLinearGradient(0, -h, 0, 0);
    grad.addColorStop(0, d.light);
    grad.addColorStop(0.25, d.color);
    grad.addColorStop(1, d.dark);
    g.fillStyle = grad;
    g.lineWidth = 2.2;
    g.strokeStyle = 'rgba(40, 30, 20, 0.5)';

    if (d.kind === 'roof') {
      g.beginPath();
      g.moveTo(-w * 0.5, 0);
      g.lineTo(0, -h);
      g.lineTo(w * 0.5, 0);
      g.closePath();
      g.fill();
      g.stroke();
      // Subtle highlight
      g.strokeStyle = 'rgba(255,255,255,0.45)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(-w * 0.38, -4);
      g.lineTo(0, -h + 7);
      g.stroke();
    } else {
      roundRectPath(-w * 0.5, -h, w, h, 6);
      g.fill();
      g.stroke();
      // Top bevel highlight
      g.fillStyle = 'rgba(255,255,255,0.28)';
      roundRectPath(-w * 0.5 + 3, -h + 3, w - 6, Math.min(8, h * 0.25), 3);
      g.fill();
    }

    // Tiny number badge so kids can visually confirm same 6 blocks
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.font = `700 ${Math.max(12, Math.round(13 * scale))}px system-ui, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const ty = d.kind === 'roof' ? -h * 0.34 : -h * 0.48;
    g.fillText(d.label, 0, ty);
    g.restore();
  }

  function drawGhosts() {
    if (phase === 'guess' || phase === 'done') return;
    const def = STEPS[step];
    const targets = getShapeTargets(def.shape);
    const s = getScale();
    for (let i = 0; i < targets.length; i++) {
      if (!blocks[i].placed) {
        drawBlockShape(BLOCK_DEFS[i], targets[i].x, targets[i].y, targets[i].rot, s, true);
      }
    }
  }

  function drawCar() {
    if (!car.active) return;
    const s = getScale();
    const deckY = getFloorY() - 60 * s;
    const cx = car.x;
    const cy = deckY - Math.abs(Math.sin(time * 8)) * 1.5;
    g.save();
    g.translate(cx, cy);
    // Body
    roundRectPath(-20 * s, -18 * s, 40 * s, 14 * s, 5);
    g.fillStyle = '#2f7fc1';
    g.fill();
    g.lineWidth = 2;
    g.strokeStyle = '#1d4f7a';
    g.stroke();
    // Cabin
    roundRectPath(-10 * s, -27 * s, 20 * s, 10 * s, 4);
    g.fillStyle = '#eaf6ff';
    g.fill();
    g.stroke();
    // Wheels
    [-12 * s, 12 * s].forEach(wx => {
      g.beginPath();
      g.arc(wx, -3 * s, 5.5 * s, 0, Math.PI * 2);
      g.fillStyle = '#333';
      g.fill();
      g.beginPath();
      g.arc(wx, -3 * s, 2 * s, 0, Math.PI * 2);
      g.fillStyle = '#ddd';
      g.fill();
    });
    g.restore();
  }

  function drawFX() {
    sparkles.forEach(p => {
      const a = Math.max(0, p.life / p.maxLife);
      g.save();
      g.globalAlpha = a;
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });
    pops.forEach(p => {
      const a = Math.max(0, p.life / p.maxLife);
      const lift = (1 - a) * 24;
      g.save();
      g.globalAlpha = a;
      g.font = '800 18px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 4;
      g.strokeStyle = '#ffffff';
      g.strokeText(p.text, p.x, p.y - lift);
      g.fillStyle = '#1f555c';
      g.fillText(p.text, p.x, p.y - lift);
      g.restore();
    });
  }

  // Smooth ease-out-back
  function easeOutBack(t) {
    const c1 = 1.4;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function tick(dtMs) {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    time += dt;

    // Auto demo queue
    if (scatterTimer > 0) {
      scatterTimer -= dt;
      if (scatterTimer <= 0) {
        autoTimer = 0.02;
      }
    } else if (autoQueue.length > 0) {
      autoTimer -= dt;
      if (autoTimer <= 0) {
        const idx = autoQueue.shift();
        const def = STEPS[step];
        const targets = getShapeTargets(def.shape);
        moveBlockTo(idx, targets[idx], true);
        autoTimer = 0.24;
        if (autoQueue.length === 0) {
          setTimeout(() => {
            if (phase === 'building') finishBuild();
          }, 420);
        }
      }
    }

    // Update blocks
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      if (b.moving) {
        b.prog = Math.min(1, b.prog + dt * 3.1);
        const e = reducedMotion ? b.prog : easeOutBack(b.prog);
        b.x = b.sx + (b.tx - b.sx) * e;
        b.y = b.sy + (b.ty - b.sy) * e;
        b.rot = b.srot + (b.trot - b.srot) * b.prog;
        if (b.prog >= 1) {
          b.x = b.tx;
          b.y = b.ty;
          b.rot = b.trot;
          b.moving = false;
          if (b.placed) {
            playClack(i);
            spawnSparkles(b.x, b.y - b.h * getScale() * 0.5, 5, '#ffe066');
            if (!reducedMotion) shake = 2.5;
          }
        }
      }
    }

    // Toy car crossing bridge
    if (car.active) {
      car.x += car.speed * dt;
      if (car.x > cssW + 50) car.x = -50;
    }

    // Update FX
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const p = sparkles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 120 * dt;
      if (p.life <= 0) sparkles.splice(i, 1);
    }
    for (let i = pops.length - 1; i >= 0; i--) {
      pops[i].life -= dt;
      if (pops[i].life <= 0) pops.splice(i, 1);
    }
    if (shake > 0) shake = Math.max(0, shake - dt * 14);

    // Render
    g.save();
    if (shake > 0 && !reducedMotion) {
      g.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    }
    drawBackground();
    drawGhosts();
    const s = getScale();
    blocks.forEach(b => drawBlockShape(b, b.x, b.y, b.rot, s, false));
    drawCar();
    drawBadges();
    drawFX();
    g.restore();
  }

  // Events
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => goToStep(Number(btn.dataset.step)), { signal });
  });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
    }
    updateMuteIcon();
  }, { signal });
  demoBtn.addEventListener('click', runDemo, { signal });
  retryBtn.addEventListener('click', retryStep, { signal });
  prevBtn.addEventListener('click', () => goToStep(step - 1), { signal });
  nextBtn.addEventListener('click', () => goToStep(step + 1), { signal });

  canvas.addEventListener('pointerdown', (e) => {
    if (phase === 'guess') return;
    canvas.focus();
    placeNextBlock();
  }, { signal });

  canvas.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (phase === 'ready' || phase === 'building') {
        if (!placeNextBlock()) runDemo();
      }
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      retryStep();
    }
  }, { signal });

  const ro = new ResizeObserver(resize);
  ro.observe(stage);

  // Test hook
  (window.__labs ||= {}).build_parts = {
    setStep(n) { goToStep(n); },
    setParam() {},
    run() {
      if (phase === 'guess') {
        const right = STEPS[step].choices.find(c => c.correct);
        if (right) selectGuess(right.id);
      }
      runDemo();
    },
    state() {
      return {
        step,
        phase,
        pieceCount: blocks.length,
        builtShape,
        completedShapes: Array.from(completedShapes)
      };
    }
  };

  // Initial mount
  updateUI();
  resize();
  if (ctx.shot === 'poster') {
    step = 2;
    guessId = 'yes';
    guessCorrect = true;
    phase = 'done';
    builtShape = 'house';
    completedShapes.add('tower');
    completedShapes.add('house');
    snapBlocksImmediate(getShapeTargets('house'), true);
    updateUI();
  }

  ctx.onTick(tick);

  return {
    reset() {
      completedShapes.clear();
      goToStep(1, false);
    },
    destroy() {
      ro.disconnect();
      autoQueue = [];
    }
  };
}
