export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;font-family:var(--font);color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;width:100%;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1 1 auto;min-width:0}.ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-flex;align-items:center;justify-content:center;padding:0 6px}.ck-ui-icon{flex:0 0 auto;width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none;cursor:pointer}.lab-canvas:focus-visible{outline:3px solid var(--primary);outline-offset:-3px}.lab-bottom{display:grid;grid-template-columns:1.35fr 1fr;gap:10px;align-items:stretch}.lab-msg-card,.lab-ctrl-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-q{margin:0;font-size:24px;font-weight:800;line-height:1.3;color:var(--ink)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 0;min-width:82px;min-height:52px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;padding:0 10px}.lab-result{margin:0;font-size:20px;font-weight:700;line-height:1.4;color:var(--primary);background:var(--primary-soft);border-radius:10px;padding:10px 12px}.lab-quote{margin:0;font-size:16px;line-height:1.4;color:var(--muted);border-left:4px solid var(--accent);padding-left:10px}.lab-ops,.lab-secs{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-op,.ck-ui-sec{flex:1 1 auto;min-height:52px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;padding:0 12px}.lab-ctrl-card .ck-ui-nav{margin-top:auto;display:flex;gap:8px;justify-content:space-between}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-height:52px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;padding:0 10px}.lab-hint{margin:0;font-size:14px;color:var(--muted);line-height:1.35}.lab-hidden{display:none !important}@media (max-width:559px){.lab-bottom{grid-template-columns:1fr}.lab-q{font-size:22px}.lab-result{font-size:18px}}@media (max-width:520px){.lab{padding:8px}.ck-ui-tab{font-size:12px;padding:0 4px}.ck-ui-choice{min-width:0;padding:0 6px}}";
export const html = "<div class=\"lab\" role=\"region\" aria-label=\"幫小動物分組互動實驗\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" data-step=\"1\" aria-selected=\"true\">① 數數看</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"2\" aria-selected=\"false\">② 蜘蛛呢</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" data-step=\"3\" aria-selected=\"false\">③ 分分看</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"草地小動物分類場景，可用滑鼠拖拉或鍵盤方向鍵操作\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg-card\"><p class=\"lab-q\" data-q></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-result lab-hidden\" data-result></p><p class=\"lab-quote lab-hidden\" data-quote></p><p class=\"lab-hint lab-hidden\" data-hint></p></div><div class=\"lab-ctrl-card\"><div class=\"lab-ops\" data-ops><button type=\"button\" class=\"ck-ui-op\" data-demo>🔍 示範</button></div><div class=\"lab-secs\" data-secs><button type=\"button\" class=\"ck-ui-sec\" data-retry>↺ 再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const signal = ctx.signal;
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const stage = root.querySelector('.lab-stage');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const qEl = root.querySelector('[data-q]');
  const choicesEl = root.querySelector('[data-choices]');
  const resultEl = root.querySelector('[data-result]');
  const quoteEl = root.querySelector('[data-quote]');
  const hintEl = root.querySelector('[data-hint]');
  const opsEl = root.querySelector('[data-ops]');
  const secsEl = root.querySelector('[data-secs]');
  const demoBtn = root.querySelector('[data-demo]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const STEP_DATA = {
    1: {
      q: '螞蟻有幾隻腳？',
      choices: [
        { id: '4', label: '4 隻' },
        { id: '6', label: '6 隻' },
        { id: '8', label: '8 隻' }
      ],
      correctGuess: '6',
      quote: '課本說：凱爾用顯微鏡看螞蟻身上的小細節。',
      hint: '點一下螞蟻，用放大鏡數數看！'
    },
    2: {
      q: '蜘蛛也有 6 隻腳嗎？',
      choices: [
        { id: 'same', label: '一樣 6 隻' },
        { id: 'diff', label: '不一樣' }
      ],
      correctGuess: 'diff',
      quote: '課本說：凱爾在草地上發現了瓢蟲、螞蟻，還有正在織網的蜘蛛。',
      hint: '點一下蜘蛛，用放大鏡數數看！'
    },
    3: {
      q: '把小動物放進對的籃子吧！',
      choices: [],
      quote: '課本說：運用群組分類可以幫助科學家為新動物命名。',
      hint: '用手指把小動物拖進籃子。'
    }
  };

  const CRITTER_DEFS = [
    { id: 'ant', name: '螞蟻', kind: 'insect', legs: 6, color: '#5c3d2e', accent: '#8c5a3c', baseStep: 1 },
    { id: 'ladybug', name: '瓢蟲', kind: 'insect', legs: 6, color: '#d9453a', accent: '#2b2b2b', baseStep: 1 },
    { id: 'bee', name: '蜜蜂', kind: 'insect', legs: 6, color: '#f2b705', accent: '#3d2c1e', baseStep: 1 },
    { id: 'butterfly', name: '蝴蝶', kind: 'insect', legs: 6, color: '#f08a5d', accent: '#6a2c70', baseStep: 1 },
    { id: 'grasshopper', name: '蚱蜢', kind: 'insect', legs: 6, color: '#6fb33f', accent: '#3f7322', baseStep: 1 },
    { id: 'spider1', name: '蜘蛛', kind: 'spider', legs: 8, color: '#5a4d66', accent: '#8b7a9e', baseStep: 1 },
    { id: 'spider2', name: '小蜘蛛', kind: 'spider', legs: 8, color: '#7a526e', accent: '#b583a3', baseStep: 3 },
    { id: 'beetle', name: '甲蟲', kind: 'insect', legs: 6, color: '#2b7a78', accent: '#174847', baseStep: 3 }
  ];

  let W = 640;
  let H = 400;
  let time = 0;
  let step = 1;
  let phase = 'guess'; // guess | act | counting | done
  let guess = null;
  let counted = 0;
  let countTimer = 0;
  let zoomActive = false;
  let zoomTargetId = null;
  let zoomProgress = 0;
  let placed = []; // { id, basket: 'left'|'right', correct: bool }
  let selectedId = 'ant';
  let draggingId = null;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let pointerPos = { x: 0, y: 0 };
  let particles = [];
  let popups = [];
  let shakeTimer = { left: 0, right: 0 };
  let critters = [];
  let baskets = { left: { x: 0, y: 0, w: 0, h: 0 }, right: { x: 0, y: 0, w: 0, h: 0 } };
  let magnifierIcon = { x: 0, y: 0, r: 28 };
  let cloudOffset = 0;
  let demoAutoPlace = false;
  let demoTimer = 0;

  function initCritters() {
    critters = CRITTER_DEFS.map(def => ({
      ...def,
      x: 0, y: 0, homeX: 0, homeY: 0,
      scale: 1,
      basket: null,
      slotIdx: -1,
      bounce: 0,
      blinkPhase: Math.random() * Math.PI * 2,
      returning: false
    }));
  }

  function activeCritters() {
    return step === 3 ? critters : critters.filter(c => c.baseStep === 1);
  }

  function computeLayout() {
    const compact = W < 500;
    const meadowTop = H * 0.24;
    const basketH = compact ? 102 : 112;
    const basketY = H - basketH - 12;
    const gap = compact ? 10 : 20;
    const sidePad = compact ? 10 : 18;
    const bw = (W - sidePad * 2 - gap) / 2;

    baskets.left = { x: sidePad, y: basketY, w: bw, h: basketH };
    baskets.right = { x: sidePad + bw + gap, y: basketY, w: bw, h: basketH };

    magnifierIcon = { x: compact ? 34 : 44, y: basketY - (compact ? 26 : 32), r: compact ? 22 : 28 };

    const list = activeCritters();
    const cols = compact ? (step === 3 ? 4 : 3) : 4;
    const rows = Math.ceil(list.length / cols);
    const areaTop = meadowTop + (compact ? 20 : 28);
    const areaBottom = basketY - (compact ? 42 : 48);
    const areaH = Math.max(96, areaBottom - areaTop);
    const cellW = (W - sidePad * 2) / cols;
    const cellH = areaH / rows;

    list.forEach((c, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const stagger = (row % 2 === 1 && !compact) ? 8 : 0;
      c.homeX = sidePad + cellW * (col + 0.5) + stagger;
      c.homeY = areaTop + cellH * (row + 0.5);
      c.homeX = Math.max(42, Math.min(W - 42, c.homeX));
      if (!c.basket && draggingId !== c.id) {
        c.x = c.homeX;
        c.y = c.homeY;
      } else if (c.basket) {
        placeInsideBasket(c, c.basket, c.slotIdx, true);
      }
    });
  }

  function placeInsideBasket(c, side, slotIdx, instant) {
    const b = baskets[side];
    const slotsCols = W < 500 ? 3 : 3;
    const col = slotIdx % slotsCols;
    const row = Math.floor(slotIdx / slotsCols);
    const cellW = (b.w - 20) / slotsCols;
    const tx = b.x + 10 + cellW * (col + 0.5);
    const ty = b.y + 24 + row * 28;
    c.x = tx;
    c.y = ty;
    if (instant) c.bounce = 0;
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    W = Math.max(300, Math.round(rect.width || 640));
    const ratio = W < 480 ? 1.02 : 0.62;
    H = Math.round(Math.max(280, Math.min(520, W * ratio)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.height = H + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeLayout();
  }

  function playTone(freq, dur, type = 'sine', vol = 0.08) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume().catch(() => {});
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

  function playDing() {
    playTone(784, 0.14, 'triangle', 0.11);
    setTimeout(() => playTone(1046, 0.22, 'sine', 0.1), 70);
  }

  function playBoing() {
    playTone(220, 0.16, 'sine', 0.09);
    setTimeout(() => playTone(170, 0.18, 'triangle', 0.07), 60);
  }

  function playCountTick(n) {
    playTone(440 + n * 48, 0.09, 'sine', 0.08);
  }

  function spawnBurst(x, y, color, count = 14) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const spd = 1.4 + Math.random() * 2.6;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.8,
        life: 1,
        r: 3 + Math.random() * 4,
        color: i % 2 === 0 ? color : '#ffd166'
      });
    }
  }

  function spawnPopup(x, y, text, color = '#1f555c') {
    popups.push({ x, y, text, color, life: 1, vy: -0.9 });
  }

  function updateMuteIcon() {
    const on = ctx.audio ? ctx.audio.enabled : false;
    muteBtn.textContent = on ? '🔊' : '🔇';
  }

  function updateUI() {
    const info = STEP_DATA[step];
    tabs.forEach(t => {
      const s = Number(t.dataset.step);
      const active = s === step;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });

    qEl.textContent = info.q;

    choicesEl.innerHTML = '';
    if (step === 1 || step === 2) {
      choicesEl.classList.remove('lab-hidden');
      info.choices.forEach(ch => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ck-ui-choice' + (guess === ch.id ? ' is-selected' : '');
        btn.textContent = ch.label;
        btn.addEventListener('click', () => {
          guess = ch.id;
          if (phase === 'guess') phase = 'act';
          playTone(520, 0.08, 'sine', 0.07);
          updateUI();
        }, { signal });
        choicesEl.appendChild(btn);
      });
    } else {
      choicesEl.classList.add('lab-hidden');
    }

    const showOps = (step === 3) || (phase !== 'guess');
    opsEl.classList.toggle('lab-hidden', !showOps);
    demoBtn.disabled = phase === 'counting';
    demoBtn.textContent = step === 3 ? '▶ 示範分類' : '🔍 示範';

    const showRetry = (step === 3 && placed.length > 0) || (phase === 'done');
    secsEl.classList.toggle('lab-hidden', !showRetry);

    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;

    if (phase === 'done') {
      resultEl.classList.remove('lab-hidden');
      quoteEl.classList.remove('lab-hidden');
      hintEl.classList.add('lab-hidden');
      if (step === 1) {
        const ok = guess === info.correctGuess;
        resultEl.textContent = (ok ? '你猜對了！' : '看看上面喔！') + '螞蟻有 6 隻腳。';
      } else if (step === 2) {
        const ok = guess === info.correctGuess;
        resultEl.textContent = (ok ? '你猜對了！' : '看看上面喔！') + '蜘蛛有 8 隻腳，跟螞蟻不一樣！';
      } else {
        resultEl.textContent = '6 隻腳的是昆蟲，8 隻腳的是蜘蛛。看特徵分組，就叫分類。';
      }
      quoteEl.textContent = info.quote;
    } else {
      resultEl.classList.add('lab-hidden');
      quoteEl.classList.add('lab-hidden');
      if ((step === 1 || step === 2) && phase === 'act') {
        hintEl.classList.remove('lab-hidden');
        hintEl.textContent = info.hint;
      } else if (step === 3) {
        hintEl.classList.remove('lab-hidden');
        hintEl.textContent = info.hint;
      } else {
        hintEl.classList.add('lab-hidden');
      }
    }
  }

  function startZoomCount(targetId) {
    zoomActive = true;
    zoomTargetId = targetId;
    zoomProgress = 0;
    counted = 0;
    countTimer = 0;
    phase = 'counting';
    updateUI();
  }

  function attemptPlace(c, side) {
    if (c.basket) return false;
    const expected = c.kind === 'insect' ? 'left' : 'right';
    const b = baskets[side];
    if (side === expected) {
      const slotIdx = placed.filter(p => p.basket === side).length;
      c.basket = side;
      c.slotIdx = slotIdx;
      c.returning = false;
      c.bounce = 1;
      placeInsideBasket(c, side, slotIdx, false);
      placed.push({ id: c.id, basket: side, correct: true });
      spawnBurst(c.x, c.y, '#52b788', 14);
      spawnPopup(b.x + b.w / 2, b.y - 6, '叮！', '#1f555c');
      playDing();
      const total = activeCritters().length;
      const next = activeCritters().find(x => !x.basket);
      selectedId = next ? next.id : c.id;
      if (placed.length >= total) {
        phase = 'done';
        spawnBurst(W / 2, H * 0.42, '#f2a28a', 24);
        spawnPopup(W / 2, H * 0.34, '全部完成！', '#1f555c');
      }
      updateUI();
      return true;
    } else {
      c.returning = true;
      shakeTimer[side] = 0.45;
      spawnPopup(b.x + b.w / 2, b.y - 6, '再試一次！', '#c96f55');
      playBoing();
      return false;
    }
  }

  function goToStep(n) {
    step = Math.max(1, Math.min(3, n));
    guess = null;
    counted = 0;
    countTimer = 0;
    zoomActive = false;
    zoomTargetId = null;
    zoomProgress = 0;
    draggingId = null;
    demoAutoPlace = false;
    placed = [];
    particles = [];
    popups = [];
    critters.forEach(c => {
      c.basket = null;
      c.slotIdx = -1;
      c.returning = false;
      c.bounce = 0;
    });
    if (step === 3) {
      phase = 'act';
      selectedId = 'ant';
    } else {
      phase = 'guess';
      selectedId = step === 1 ? 'ant' : 'spider1';
    }
    computeLayout();
    updateUI();
  }

  function retryCurrentStep() {
    goToStep(step);
  }

  function runDemo() {
    if (step === 1) {
      if (!guess) guess = '6';
      startZoomCount('ant');
    } else if (step === 2) {
      if (!guess) guess = 'diff';
      startZoomCount('spider1');
    } else if (step === 3) {
      demoAutoPlace = true;
      demoTimer = 0.15;
    }
  }

  function drawRoundedRect(x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function drawBackground() {
    const skyH = H * 0.28;
    const skyGrad = g.createLinearGradient(0, 0, 0, skyH);
    skyGrad.addColorStop(0, '#bfe8f2');
    skyGrad.addColorStop(1, '#eaf8e6');
    g.fillStyle = skyGrad;
    g.fillRect(0, 0, W, skyH + 10);

    // Sun
    const sunX = W - 46;
    const sunY = 38;
    const sunGrad = g.createRadialGradient(sunX, sunY, 6, sunX, sunY, 34);
    sunGrad.addColorStop(0, '#fff7c2');
    sunGrad.addColorStop(0.55, '#ffd166');
    sunGrad.addColorStop(1, 'rgba(255, 209, 102, 0)');
    g.fillStyle = sunGrad;
    g.beginPath();
    g.arc(sunX, sunY, 34, 0, Math.PI * 2);
    g.fill();

    // Clouds
    const c1x = ((W * 0.22 + cloudOffset) % (W + 120)) - 60;
    const c2x = ((W * 0.65 + cloudOffset * 0.65) % (W + 140)) - 70;
    drawCloud(c1x, 30, 0.9);
    drawCloud(c2x, 42, 0.72);

    // Meadow ground
    const meadowGrad = g.createLinearGradient(0, skyH - 8, 0, H);
    meadowGrad.addColorStop(0, '#b9e38c');
    meadowGrad.addColorStop(0.55, '#92cb68');
    meadowGrad.addColorStop(1, '#79b355');
    g.fillStyle = meadowGrad;
    g.beginPath();
    g.moveTo(0, skyH);
    g.quadraticCurveTo(W * 0.5, skyH - 18, W, skyH + 4);
    g.lineTo(W, H);
    g.lineTo(0, H);
    g.closePath();
    g.fill();

    // Soft stone
    const sx = W * 0.86;
    const sy = skyH + 22;
    g.fillStyle = '#9eaab0';
    g.beginPath();
    g.ellipse(sx, sy, 22, 12, -0.1, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#bcc7cc';
    g.beginPath();
    g.ellipse(sx - 4, sy - 4, 14, 6, -0.1, 0, Math.PI * 2);
    g.fill();

    // Grass tufts
    const sway = reducedMotion ? 0 : Math.sin(time * 2.1) * 2.5;
    drawGrassTuft(W * 0.08, skyH + 16, sway);
    drawGrassTuft(W * 0.45, skyH + 10, -sway * 0.8);
    drawGrassTuft(W * 0.72, skyH + 18, sway * 0.9);

    // Yellow flowers
    drawFlower(W * 0.14, skyH + 28, sway * 0.6);
    drawFlower(W * 0.56, skyH + 20, -sway * 0.5);
    drawFlower(W * 0.78, skyH + 34, sway * 0.5);
  }

  function drawCloud(x, y, s) {
    g.fillStyle = 'rgba(255,255,255,0.86)';
    g.beginPath();
    g.arc(x, y, 16 * s, 0, Math.PI * 2);
    g.arc(x + 15 * s, y - 5 * s, 19 * s, 0, Math.PI * 2);
    g.arc(x + 32 * s, y, 14 * s, 0, Math.PI * 2);
    g.fill();
  }

  function drawGrassTuft(x, y, sway) {
    g.strokeStyle = '#5c943c';
    g.lineWidth = 3;
    g.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      g.beginPath();
      g.moveTo(x + i * 5, y + 6);
      g.quadraticCurveTo(x + i * 9 + sway, y - 6, x + i * 11 + sway, y - 13);
      g.stroke();
    }
  }

  function drawFlower(x, y, sway) {
    g.save();
    g.translate(x, y);
    g.fillStyle = '#ffd93d';
    for (let i = 0; i < 5; i++) {
      const a = (Math.PI * 2 * i) / 5 + sway * 0.03;
      g.beginPath();
      g.arc(Math.cos(a) * 6, Math.sin(a) * 6, 4, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = '#f28f3b';
    g.beginPath();
    g.arc(0, 0, 3.5, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawLegCountIcon(cx, cy, count) {
    g.save();
    g.strokeStyle = '#1f555c';
    g.lineWidth = 2.4;
    g.lineCap = 'round';
    const pairs = count / 2;
    for (let i = 0; i < pairs; i++) {
      const yy = cy - 9 + i * (18 / Math.max(1, pairs - 1));
      g.beginPath();
      g.moveTo(cx - 5, yy);
      g.lineTo(cx - 14, yy - 2);
      g.moveTo(cx + 5, yy);
      g.lineTo(cx + 14, yy - 2);
      g.stroke();
    }
    g.fillStyle = '#1f555c';
    g.beginPath();
    g.ellipse(cx, cy, 5, 11, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawBasket(b, side, label, legsCount) {
    const shake = shakeTimer[side] > 0 && !reducedMotion ? Math.sin(shakeTimer[side] * 48) * 6 : 0;
    const isLeft = side === 'left';
    g.save();
    g.translate(b.x + shake, b.y);

    // Shadow
    g.fillStyle = 'rgba(31,52,54,0.16)';
    drawRoundedRect(3, 5, b.w, b.h, 18);
    g.fill();

    // Basket body
    const grad = g.createLinearGradient(0, 0, 0, b.h);
    if (isLeft) {
      grad.addColorStop(0, '#fff7dc');
      grad.addColorStop(1, '#f3dba0');
    } else {
      grad.addColorStop(0, '#f4edff');
      grad.addColorStop(1, '#d8c7f2');
    }
    g.fillStyle = grad;
    drawRoundedRect(0, 0, b.w, b.h, 18);
    g.fill();

    g.lineWidth = 3;
    g.strokeStyle = isLeft ? '#c99738' : '#7f62a8';
    g.stroke();

    // Label bar
    g.fillStyle = 'rgba(255,255,255,0.88)';
    drawRoundedRect(8, b.h - 32, b.w - 16, 24, 10);
    g.fill();

    drawLegCountIcon(28, b.h - 20, legsCount);

    g.fillStyle = '#1f3436';
    g.font = (W < 420 ? 'bold 13px ' : 'bold 16px ') + 'system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText(label, 48, b.h - 20);

    // Count badge
    const cnt = placed.filter(p => p.basket === side).length;
    if (cnt > 0) {
      g.fillStyle = '#1f555c';
      g.beginPath();
      g.arc(b.w - 18, 16, 12, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.font = 'bold 13px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText(String(cnt), b.w - 18, 16.5);
    }

    g.restore();
  }

  function drawMagnifierBadge() {
    const { x, y, r } = magnifierIcon;
    g.save();
    g.translate(x, y);
    g.strokeStyle = '#6b4f3a';
    g.lineWidth = 7;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(r * 0.55, r * 0.55);
    g.lineTo(r * 1.15, r * 1.15);
    g.stroke();

    g.fillStyle = 'rgba(230,245,247,0.92)';
    g.strokeStyle = '#1f555c';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(0, 0, r * 0.72, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    g.strokeStyle = '#ffffff';
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(-r * 0.16, -r * 0.16, r * 0.34, Math.PI * 1.1, Math.PI * 1.55);
    g.stroke();
    g.restore();
  }

  function getLegGeometry(c) {
    // Returns leg segments in critter local space (upright, facing right-ish / top-down)
    if (c.kind === 'insect') {
      // 6 legs attached to the middle segment (thorax)
      return [
        { side: -1, x1: -6, y1: -6, x2: -18, y2: -15, x3: -26, y3: -20 },
        { side: -1, x1: -7, y1: 0, x2: -21, y2: -2, x3: -30, y3: 1 },
        { side: -1, x1: -6, y1: 6, x2: -18, y2: 14, x3: -25, y3: 22 },
        { side: 1, x1: 6, y1: -6, x2: 18, y2: -15, x3: 26, y3: -20 },
        { side: 1, x1: 7, y1: 0, x2: 21, y2: -2, x3: 30, y3: 1 },
        { side: 1, x1: 6, y1: 6, x2: 18, y2: 14, x3: 25, y3: 22 }
      ];
    }
    // Spider: 8 legs attached to front segment (cephalothorax)
    return [
      { side: -1, x1: -8, y1: -10, x2: -22, y2: -22, x3: -29, y3: -28 },
      { side: -1, x1: -10, y1: -4, x2: -25, y2: -11, x3: -33, y3: -12 },
      { side: -1, x1: -10, y1: 2, x2: -25, y2: 6, x3: -33, y3: 10 },
      { side: -1, x1: -8, y1: 7, x2: -21, y2: 18, x3: -27, y3: 26 },
      { side: 1, x1: 8, y1: -10, x2: 22, y2: -22, x3: 29, y3: -28 },
      { side: 1, x1: 10, y1: -4, x2: 25, y2: -11, x3: 33, y3: -12 },
      { side: 1, x1: 10, y1: 2, x2: 25, y2: 6, x3: 33, y3: 10 },
      { side: 1, x1: 8, y1: 7, x2: 21, y2: 18, x3: 27, y3: 26 }
    ];
  }

  function drawCritter(c, x, y, scale, opts = {}) {
    const glowAll = !!opts.glowAll;
    const highlightCount = opts.highlightCount || 0;
    const showNumbers = !!opts.showNumbers;
    const isSelected = !!opts.isSelected;
    const wobble = c.bounce > 0 && !reducedMotion ? Math.sin(c.bounce * 18) * 3 : 0;
    const bob = (!reducedMotion && !opts.inZoom) ? Math.sin(time * 2.5 + c.blinkPhase) * 2 : 0;

    g.save();
    g.translate(x, y + bob + wobble);
    g.scale(scale, scale);

    // Selection ring (keyboard / focus)
    if (isSelected && step === 3 && !c.basket) {
      g.strokeStyle = '#1f555c';
      g.lineWidth = 3;
      g.setLineDash([6, 4]);
      g.beginPath();
      g.arc(0, 0, 34, 0, Math.PI * 2);
      g.stroke();
      g.setLineDash([]);
    }

    // Soft shadow
    if (!opts.inZoom) {
      g.fillStyle = 'rgba(31,52,54,0.16)';
      g.beginPath();
      g.ellipse(0, 22, 20, 7, 0, 0, Math.PI * 2);
      g.fill();
    }

    // Legs
    const legs = getLegGeometry(c);
    legs.forEach((lg, idx) => {
      const lit = glowAll || (idx < highlightCount);
      if (lit) {
        g.save();
        g.strokeStyle = '#ffd166';
        g.lineWidth = 8.5;
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.shadowColor = '#ffb703';
        g.shadowBlur = 10;
        g.beginPath();
        g.moveTo(lg.x1, lg.y1);
        g.lineTo(lg.x2, lg.y2);
        g.lineTo(lg.x3, lg.y3);
        g.stroke();
        g.restore();
      }
      g.strokeStyle = lit ? '#e85d04' : '#3a2b24';
      g.lineWidth = 3.2;
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.beginPath();
      g.moveTo(lg.x1, lg.y1);
      g.lineTo(lg.x2, lg.y2);
      g.lineTo(lg.x3, lg.y3);
      g.stroke();

      if (showNumbers && idx < highlightCount) {
        g.save();
        g.fillStyle = '#1f555c';
        g.beginPath();
        g.arc(lg.x3 + (lg.side * 9), lg.y3, 8.5, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#ffffff';
        g.font = 'bold 11px system-ui, sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(String(idx + 1), lg.x3 + (lg.side * 9), lg.y3 + 0.5);
        g.restore();
      }
    });

    if (c.kind === 'insect') {
      // Optional wings behind body for bee & butterfly
      if (c.id === 'butterfly') {
        g.fillStyle = '#f8b195';
        g.strokeStyle = '#6a2c70';
        g.lineWidth = 2;
        g.beginPath();
        g.ellipse(-18, -5, 14, 10, -0.4, 0, Math.PI * 2);
        g.ellipse(18, -5, 14, 10, 0.4, 0, Math.PI * 2);
        g.ellipse(-15, 9, 10, 7, -0.2, 0, Math.PI * 2);
        g.ellipse(15, 9, 10, 7, 0.2, 0, Math.PI * 2);
        g.fill();
        g.stroke();
      } else if (c.id === 'bee') {
        g.fillStyle = 'rgba(235, 248, 255, 0.85)';
        g.strokeStyle = '#99c4d4';
        g.lineWidth = 1.5;
        g.beginPath();
        g.ellipse(-15, -2, 11, 6, -0.4, 0, Math.PI * 2);
        g.ellipse(15, -2, 11, 6, 0.4, 0, Math.PI * 2);
        g.fill();
        g.stroke();
      }

      // 3 body segments: abdomen, thorax, head
      // Abdomen
      g.fillStyle = c.color;
      g.beginPath();
      g.ellipse(0, 14, 11, 13, 0, 0, Math.PI * 2);
      g.fill();
      if (c.id === 'ladybug') {
        g.fillStyle = '#222';
        g.beginPath();
        g.arc(-4, 12, 2.2, 0, Math.PI * 2);
        g.arc(4, 11, 2.2, 0, Math.PI * 2);
        g.arc(0, 18, 2.2, 0, Math.PI * 2);
        g.fill();
      } else if (c.id === 'bee') {
        g.fillStyle = c.accent;
        g.fillRect(-10, 10, 20, 4);
        g.fillRect(-9, 17, 18, 4);
      }

      // Thorax
      g.fillStyle = c.id === 'ladybug' ? '#2f2f2f' : c.accent;
      g.beginPath();
      g.ellipse(0, 0, 9, 8.5, 0, 0, Math.PI * 2);
      g.fill();

      // Head
      g.fillStyle = c.color;
      g.beginPath();
      g.arc(0, -13, 9.5, 0, Math.PI * 2);
      g.fill();

      // 2 antennae
      g.strokeStyle = '#3a2b24';
      g.lineWidth = 2.4;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-4, -21);
      g.quadraticCurveTo(-9, -29, -13, -30);
      g.moveTo(4, -21);
      g.quadraticCurveTo(9, -29, 13, -30);
      g.stroke();

      // Big cute eyes
      const blink = Math.sin(time * 0.9 + c.blinkPhase) > 0.98;
      if (blink) {
        g.strokeStyle = '#1f3436';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(-6, -13); g.lineTo(-2, -13);
        g.moveTo(2, -13); g.lineTo(6, -13);
        g.stroke();
      } else {
        g.fillStyle = '#ffffff';
        g.beginPath();
        g.arc(-4, -14, 3.6, 0, Math.PI * 2);
        g.arc(4, -14, 3.6, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#1f3436';
        g.beginPath();
        g.arc(-3.6, -14, 1.9, 0, Math.PI * 2);
        g.arc(3.6, -14, 1.9, 0, Math.PI * 2);
        g.fill();
      }
    } else {
      // Spider: 2 body segments ONLY (abdomen + cephalothorax), NO antennae
      g.fillStyle = c.color;
      g.beginPath();
      g.arc(0, 12, 14, 0, Math.PI * 2);
      g.fill();

      // Soft highlight on round body
      g.fillStyle = 'rgba(255,255,255,0.22)';
      g.beginPath();
      g.ellipse(-4, 7, 5, 3, -0.5, 0, Math.PI * 2);
      g.fill();

      // Cephalothorax (front segment)
      g.fillStyle = c.accent;
      g.beginPath();
      g.arc(0, -6, 11.5, 0, Math.PI * 2);
      g.fill();

      // Big cute smiling eyes
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(-4.2, -7.5, 4, 0, Math.PI * 2);
      g.arc(4.2, -7.5, 4, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#1f3436';
      g.beginPath();
      g.arc(-3.8, -7.5, 2.2, 0, Math.PI * 2);
      g.arc(3.8, -7.5, 2.2, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#ffffff';
      g.lineWidth = 1.6;
      g.beginPath();
      g.arc(0, -3.5, 3.2, 0.2, Math.PI - 0.2);
      g.stroke();
    }

    // Label below critter when in meadow
    if (!opts.inZoom && !c.basket) {
      g.fillStyle = 'rgba(255,255,255,0.85)';
      drawRoundedRect(-24, 24, 48, 17, 7);
      g.fill();
      g.fillStyle = '#1f3436';
      g.font = 'bold 12px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(c.name, 0, 32.5);
    }

    g.restore();
  }

  function drawZoomLens() {
    const c = critters.find(x => x.id === zoomTargetId);
    if (!c) return;
    const cx = W / 2;
    const cy = H * 0.44;
    const r = Math.min(W, H) * 0.34 * zoomProgress;

    g.save();
    // Dim backdrop slightly
    g.fillStyle = `rgba(31,52,54,${0.28 * zoomProgress})`;
    g.fillRect(0, 0, W, H);

    // Handle
    g.strokeStyle = '#6b4f3a';
    g.lineWidth = 16;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx + r * 0.65, cy + r * 0.65);
    g.lineTo(cx + r * 1.15, cy + r * 1.15);
    g.stroke();

    // Lens circle
    g.fillStyle = '#f8fdff';
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();

    g.lineWidth = 8;
    g.strokeStyle = '#1f555c';
    g.stroke();

    // Clip inside lens
    g.save();
    g.beginPath();
    g.arc(cx, cy, Math.max(1, r - 5), 0, Math.PI * 2);
    g.clip();
    const critScale = (r / 56) * 1.1;
    drawCritter(c, cx, cy + 4, critScale, {
      inZoom: true,
      highlightCount: counted,
      showNumbers: true
    });
    g.restore();

    // Big count readout
    g.fillStyle = '#1f555c';
    drawRoundedRect(cx - 64, cy + r - 18, 128, 34, 14);
    g.fill();
    g.fillStyle = '#ffffff';
    g.font = 'bold 20px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(`${counted} 隻腳`, cx, cy + r - 1);

    g.restore();
  }

  function render() {
    g.clearRect(0, 0, W, H);
    drawBackground();
    drawBasket(baskets.left, 'left', '6 隻腳：昆蟲', 6);
    drawBasket(baskets.right, 'right', '8 隻腳：蜘蛛', 8);
    drawMagnifierBadge();

    const list = activeCritters();
    // Draw un-dragged critters first
    list.forEach(c => {
      if (draggingId === c.id) return;
      const sc = c.basket ? (W < 450 ? 0.56 : 0.66) : (W < 450 ? 0.96 : 1.15);
      drawCritter(c, c.x, c.y, sc, {
        isSelected: c.id === selectedId
      });
    });

    // Draw dragged critter on top with glowing legs
    if (draggingId) {
      const dc = list.find(c => c.id === draggingId);
      if (dc) {
        drawCritter(dc, dc.x, dc.y, W < 450 ? 1.15 : 1.32, { glowAll: true });
      }
    }

    if (zoomActive && zoomProgress > 0.02) {
      drawZoomLens();
    }

    // Particles
    particles.forEach(p => {
      g.save();
      g.globalAlpha = Math.max(0, p.life);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    // Popups
    popups.forEach(pop => {
      g.save();
      g.globalAlpha = Math.max(0, pop.life);
      g.font = 'bold 26px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.strokeStyle = '#ffffff';
      g.lineWidth = 6;
      g.strokeText(pop.text, pop.x, pop.y);
      g.fillStyle = pop.color;
      g.fillText(pop.text, pop.x, pop.y);
      g.restore();
    });
  }

  function tick(dtMs) {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    time += dt;
    if (!reducedMotion) cloudOffset += dt * 14;

    if (shakeTimer.left > 0) shakeTimer.left = Math.max(0, shakeTimer.left - dt);
    if (shakeTimer.right > 0) shakeTimer.right = Math.max(0, shakeTimer.right - dt);

    critters.forEach(c => {
      if (c.bounce > 0) c.bounce = Math.max(0, c.bounce - dt * 1.8);
      if (c.returning && draggingId !== c.id) {
        c.x += (c.homeX - c.x) * 0.22;
        c.y += (c.homeY - c.y) * 0.22;
        if (Math.hypot(c.homeX - c.x, c.homeY - c.y) < 1.5) {
          c.x = c.homeX;
          c.y = c.homeY;
          c.returning = false;
        }
      }
    });

    if (zoomActive) {
      zoomProgress = Math.min(1, zoomProgress + dt * 3.8);
      if (phase === 'counting' && zoomProgress >= 0.85) {
        const target = critters.find(x => x.id === zoomTargetId);
        if (target) {
          countTimer += dt;
          if (countTimer >= 0.42 && counted < target.legs) {
            countTimer = 0;
            counted += 1;
            playCountTick(counted);
          } else if (counted >= target.legs && countTimer >= 0.7) {
            phase = 'done';
            spawnBurst(W / 2, H * 0.44, '#ffd166', 18);
            updateUI();
          }
        }
      }
    }

    if (demoAutoPlace && step === 3) {
      demoTimer -= dt;
      if (demoTimer <= 0) {
        const next = activeCritters().find(c => !c.basket);
        if (next) {
          attemptPlace(next, next.kind === 'insect' ? 'left' : 'right');
          demoTimer = 0.55;
        } else {
          demoAutoPlace = false;
        }
      }
    }

    particles = particles.filter(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.life -= dt * 1.8;
      return p.life > 0;
    });

    popups = popups.filter(pop => {
      pop.y += pop.vy;
      pop.life -= dt * 1.1;
      return pop.life > 0;
    });

    render();
  }

  function getCanvasPos(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - rect.left) / rect.width) * W,
      y: ((ev.clientY - rect.top) / rect.height) * H
    };
  }

  function hitCritter(x, y) {
    const list = activeCritters().slice().reverse();
    for (const c of list) {
      if (c.basket) continue;
      if (Math.hypot(x - c.x, y - c.y) <= 36) return c;
    }
    return null;
  }

  function onPointerDown(ev) {
    const pos = getCanvasPos(ev);
    pointerPos = pos;

    if (zoomActive && phase === 'done') {
      zoomActive = false;
      return;
    }

    if (step === 1 || step === 2) {
      if (phase === 'guess') return;
      const targetId = step === 1 ? 'ant' : 'spider1';
      const c = hitCritter(pos.x, pos.y);
      if (c && c.id === targetId && phase === 'act') {
        startZoomCount(targetId);
      } else if (c && c.id === targetId && phase === 'done') {
        startZoomCount(targetId);
      }
      return;
    }

    if (step === 3) {
      const c = hitCritter(pos.x, pos.y);
      if (c) {
        draggingId = c.id;
        selectedId = c.id;
        c.returning = false;
        dragOffsetX = c.x - pos.x;
        dragOffsetY = c.y - pos.y;
        try { canvas.setPointerCapture(ev.pointerId); } catch (_) {}
      }
    }
  }

  function onPointerMove(ev) {
    if (!draggingId) return;
    const pos = getCanvasPos(ev);
    const c = critters.find(x => x.id === draggingId);
    if (c) {
      c.x = Math.max(28, Math.min(W - 28, pos.x + dragOffsetX));
      c.y = Math.max(28, Math.min(H - 28, pos.y + dragOffsetY));
    }
  }

  function onPointerUp(ev) {
    if (!draggingId) return;
    const c = critters.find(x => x.id === draggingId);
    draggingId = null;
    try { canvas.releasePointerCapture(ev.pointerId); } catch (_) {}
    if (!c) return;

    const inLeft = c.x >= baskets.left.x && c.x <= baskets.left.x + baskets.left.w && c.y >= baskets.left.y - 16 && c.y <= baskets.left.y + baskets.left.h;
    const inRight = c.x >= baskets.right.x && c.x <= baskets.right.x + baskets.right.w && c.y >= baskets.right.y - 16 && c.y <= baskets.right.y + baskets.right.h;

    if (inLeft) {
      attemptPlace(c, 'left');
    } else if (inRight) {
      attemptPlace(c, 'right');
    } else {
      c.returning = true;
    }
  }

  function onKeyDown(ev) {
    if (ev.key === '1' || ev.key === '2' || ev.key === '3') {
      goToStep(Number(ev.key));
      return;
    }
    if (ev.key === 'r' || ev.key === 'R') {
      reset();
      return;
    }
    if (step === 3) {
      const remaining = activeCritters().filter(c => !c.basket);
      if (remaining.length === 0) return;
      let idx = remaining.findIndex(c => c.id === selectedId);
      if (idx < 0) idx = 0;

      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') {
        ev.preventDefault();
        selectedId = remaining[(idx + 1) % remaining.length].id;
      } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        selectedId = remaining[(idx - 1 + remaining.length) % remaining.length].id;
      } else if (ev.key === 'Enter') {
        ev.preventDefault();
        const c = remaining[idx];
        attemptPlace(c, ev.shiftKey ? 'right' : 'left');
      }
    }
  }

  function reset() {
    goToStep(1);
  }

  function destroy() {
    ro.disconnect();
    particles = [];
    popups = [];
  }

  initCritters();
  resize();

  const ro = new ResizeObserver(() => resize());
  ro.observe(stage);

  canvas.addEventListener('pointerdown', onPointerDown, { signal });
  canvas.addEventListener('pointermove', onPointerMove, { signal });
  canvas.addEventListener('pointerup', onPointerUp, { signal });
  canvas.addEventListener('pointercancel', onPointerUp, { signal });
  canvas.addEventListener('keydown', onKeyDown, { signal });

  tabs.forEach(t => {
    t.addEventListener('click', () => goToStep(Number(t.dataset.step)), { signal });
  });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio) ctx.audio.setEnabled(!ctx.audio.enabled);
    updateMuteIcon();
  }, { signal });
  demoBtn.addEventListener('click', runDemo, { signal });
  retryBtn.addEventListener('click', retryCurrentStep, { signal });
  prevBtn.addEventListener('click', () => goToStep(step - 1), { signal });
  nextBtn.addEventListener('click', () => goToStep(step + 1), { signal });

  updateMuteIcon();
  updateUI();

  if (ctx.shot === 'poster') {
    goToStep(3);
    const ant = critters.find(c => c.id === 'ant');
    const lb = critters.find(c => c.id === 'ladybug');
    const sp = critters.find(c => c.id === 'spider1');
    if (ant) attemptPlace(ant, 'left');
    if (lb) attemptPlace(lb, 'left');
    if (sp) attemptPlace(sp, 'right');
    zoomActive = true;
    zoomTargetId = 'spider2';
    zoomProgress = 1;
    counted = 8;
    render();
  }

  ctx.onTick(tick);

  (window.__labs ||= {})['L1_sort'] = {
    setStep(n) { goToStep(n); },
    setParam(key, value) {
      if (key === 'guess') {
        guess = String(value);
        if (phase === 'guess') phase = 'act';
        updateUI();
      }
    },
    run() { runDemo(); },
    state() {
      return {
        step,
        phase,
        guess,
        counted,
        placed: placed.map(p => ({ id: p.id, basket: p.basket, correct: p.correct })),
        done: phase === 'done'
      };
    }
  };

  return { reset, destroy };
}
