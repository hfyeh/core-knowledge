export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--accent:#1f555c;--accent-soft:#e6f5f7;--warm:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}.lab-title-wrap{display:flex;align-items:center;gap:8px}.lab-title{margin:0;font-size:18px;font-weight:700;color:var(--ink)}.lab-top-right{display:flex;align-items:center;gap:8px}.lab-top .ck-ui-tabs{display:flex;gap:6px;flex-wrap:wrap}.lab-top .ck-ui-tab{min-height:44px;padding:0 12px}.lab-top .ck-ui-icon{min-height:44px;min-width:44px}.lab-stage-wrap{position:relative;width:100%;border-radius:14px;overflow:hidden;border:1px solid var(--border);background:#fdf6e7;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none}.lab-bottom{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:10px;align-items:stretch}.lab-msg-card,.lab-ctrl-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;min-width:0}.lab-ctrl-card{justify-content:space-between}.lab-phase-label{font-size:13px;font-weight:700;color:var(--accent);background:var(--accent-soft);padding:2px 10px;border-radius:999px;align-self:flex-start}.lab-question{margin:0;font-size:16px;font-weight:700;line-height:1.45;color:var(--ink)}.lab-text{margin:0;font-size:15px;line-height:1.5;color:var(--ink)}.lab-quote{margin:0;font-size:14px;line-height:1.45;color:var(--muted);background:var(--bg);border-left:3px solid var(--warm);padding:6px 10px;border-radius:6px}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.lab-choices .ck-ui-choice{flex:1 1 140px;min-height:46px;padding:6px 10px;text-align:center}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-ops .ck-ui-op,.lab-ops .ck-ui-sec{width:100%;min-height:44px}.lab-ctrl-card .ck-ui-nav{display:flex;gap:8px;margin-top:auto;padding-top:6px}.lab-ctrl-card .ck-ui-prev,.lab-ctrl-card .ck-ui-next{flex:1 1 0;min-height:44px}.lab-hidden{display:none !important}@media (max-width:559px){.lab-bottom{grid-template-columns:1fr}.lab-title{font-size:16px}}";
export const html = "<div class=\"lab\" tabindex=\"0\" aria-label=\"小小化石挖掘員互動實驗\"><div class=\"lab-top\"><div class=\"lab-title-wrap\"><h2 class=\"lab-title\">小小化石挖掘員</h2></div><div class=\"lab-top-right\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step-tab=\"1\" role=\"tab\" aria-selected=\"true\">① 刷碎石</button><button type=\"button\" class=\"ck-ui-tab\" data-step-tab=\"2\" role=\"tab\" aria-selected=\"false\">② 包護套</button><button type=\"button\" class=\"ck-ui-tab\" data-step-tab=\"3\" role=\"tab\" aria-selected=\"false\">③ 實驗室</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute-btn aria-label=\"靜音切換\">🔊</button></div></div><div class=\"lab-stage-wrap\"><canvas class=\"lab-canvas\" aria-label=\"化石挖掘互動場景\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg-card\" data-msg-card><span class=\"lab-phase-label\" data-phase-label>先猜</span><p class=\"lab-question\" data-question></p><p class=\"lab-text lab-hidden\" data-body></p><p class=\"lab-quote lab-hidden\" data-quote></p><div class=\"lab-choices\" data-choices></div></div><div class=\"lab-ctrl-card\"><div class=\"lab-ops\" data-ops><button type=\"button\" class=\"ck-ui-op lab-hidden\" data-demo-btn>示範</button><button type=\"button\" class=\"ck-ui-sec lab-hidden\" data-retry-btn>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev-btn>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next-btn>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const signal = ctx?.signal;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const audio = ctx?.audio || { enabled: true, setEnabled() {}, context: null };
  let localMuted = audio.enabled === false;

  const STEPS = {
    1: {
      guessQ: '化石藏在岩石裡，用什麼清理鬆散的碎石最安全？',
      choices: [
        { id: 'brush', label: '🖌️ 用刷子輕輕刷', correct: true },
        { id: 'hammer', label: '🔨 用大鐵鎚用力敲', correct: false }
      ],
      actHint: '在岩石上左右來回刷，露出藏在裡面的化石吧！',
      resCorrect: '猜對了！刷掉碎石後，露出顏色和岩石不同的化石了。',
      resWrong: '其實用刷子才安全喔！刷掉碎石後，露出顏色和岩石不同的化石了。',
      quote: '課本說：丹妮拉使用刷子把鬆散的碎石清理乾淨。'
    },
    2: {
      guessQ: '化石很容易碎裂，搬運前該怎麼保護它？',
      choices: [
        { id: 'cast', label: '🩹 用石膏和布料包護套', correct: true },
        { id: 'box', label: '📦 直接放進箱子搬走', correct: false }
      ],
      actHint: '把白色石膏布拖到化石上，包好護套再送上車！',
      resCorrect: '猜對了！厚實的石膏護套保護了易碎的化石，安全送到實驗室。',
      resWrong: '直接搬容易碎掉喔！厚實的石膏護套保護了易碎的化石。',
      quote: '課本說：她使用石膏和布料在骨骼上製作護套，保持化石的完整。'
    },
    3: {
      guessQ: '把這塊大化石清理乾淨後，最可能是哪種恐龍？',
      choices: [
        { id: 'trex', label: '🦖 暴龍的頭骨', correct: true },
        { id: 'fish', label: '🐟 一隻小魚', correct: false }
      ],
      actHint: '點按頭骨上的 3 塊硬岩塊，把它們清理乾淨！',
      resCorrect: '猜對了！在實驗室細心清理後，大家都看得出這是一具暴龍的頭骨！',
      resWrong: '哇，原來是暴龍的頭骨！在實驗室清理後，看得出尖銳的牙齒。',
      quote: '課本說：在實驗室和博物館裡，丹妮拉有更多工具來清理化石。'
    }
  };

  const labEl = root.querySelector('.lab');
  const stageWrap = root.querySelector('.lab-stage-wrap');
  const canvas = root.querySelector('.lab-canvas');
  const c = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('[data-step-tab]'));
  const muteBtn = root.querySelector('[data-mute-btn]');
  const phaseLabelEl = root.querySelector('[data-phase-label]');
  const questionEl = root.querySelector('[data-question]');
  const bodyEl = root.querySelector('[data-body]');
  const quoteEl = root.querySelector('[data-quote]');
  const choicesEl = root.querySelector('[data-choices]');
  const demoBtn = root.querySelector('[data-demo-btn]');
  const retryBtn = root.querySelector('[data-retry-btn]');
  const prevBtn = root.querySelector('[data-prev-btn]');
  const nextBtn = root.querySelector('[data-next-btn]');

  let step = 1, phase = 'guess', guesses = { 1: null, 2: null, 3: null };
  let cleanedPct = 0, wrapped = false, rocksCleared = 0;
  let width = 600, height = 400, dpr = 1, time = 0;
  let pointer = { x: 300, y: 200, down: false, inside: false, lastX: 300, lastY: 200 };

  const sandCols = 24, sandRows = 12;
  let sandGrid = new Float32Array(sandCols * sandRows);
  let particles = [], stars = [];

  let roll = { x: 0.2, y: 0.65, dragging: false, homeX: 0.18, homeY: 0.68 };
  let wrapProgress = 0, truckX = 0.78, truckMoving = false, truckAnimT = 0;
  let showCrackWarn = false, crackWarnT = 0;

  let rockChunks = [
    { id: 0, rx: 0.43, ry: 0.44, r: 0.085, cleared: false, shake: 0 },
    { id: 1, rx: 0.56, ry: 0.51, r: 0.075, cleared: false, shake: 0 },
    { id: 2, rx: 0.48, ry: 0.63, r: 0.08, cleared: false, shake: 0 }
  ];
  let spotlightT = 0, demoRunning = false, demoT = 0;

  function playTone(type) {
    if (localMuted || audio.enabled === false) return;
    try {
      const ac = audio.context;
      if (!ac) return;
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.connect(gain); gain.connect(ac.destination);
      const now = ac.currentTime;
      if (type === 'brush') {
        osc.type = 'triangle'; osc.frequency.setValueAtTime(300 + Math.random() * 140, now);
        gain.gain.setValueAtTime(0.03, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now); osc.stop(now + 0.06);
      } else if (type === 'rock') {
        osc.type = 'sawtooth'; osc.frequency.setValueAtTime(190, now); osc.frequency.exponentialRampToValueAtTime(90, now + 0.1);
        gain.gain.setValueAtTime(0.06, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now); osc.stop(now + 0.13);
      } else if (type === 'wrap') {
        osc.type = 'sine'; osc.frequency.setValueAtTime(380, now); osc.frequency.exponentialRampToValueAtTime(580, now + 0.16);
        gain.gain.setValueAtTime(0.06, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now); osc.stop(now + 0.19);
      } else if (type === 'win') {
        osc.type = 'sine'; osc.frequency.setValueAtTime(523.25, now); osc.frequency.setValueAtTime(659.25, now + 0.09); osc.frequency.setValueAtTime(783.99, now + 0.18);
        gain.gain.setValueAtTime(0.07, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.start(now); osc.stop(now + 0.36);
      } else {
        osc.type = 'sine'; osc.frequency.setValueAtTime(520, now);
        gain.gain.setValueAtTime(0.05, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now); osc.stop(now + 0.09);
      }
    } catch (_) {}
  }

  function spawnDust(x, y, count = 4, color = '#d6b174') {
    for (let i = 0; i < count; i++) particles.push({ x, y, vx: (Math.random() - 0.5) * 90, vy: -20 - Math.random() * 60, r: 2.5 + Math.random() * 4.5, life: 0.45 + Math.random() * 0.35, maxLife: 0.8, color });
  }
  function spawnStars(x, y, count = 10) {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.3, spd = 40 + Math.random() * 80;
      stars.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 20, size: 5 + Math.random() * 5, life: 0.75 + Math.random() * 0.45, maxLife: 1.2, rot: Math.random() * Math.PI });
    }
  }

  function resetStepData(s) {
    demoRunning = false; demoT = 0; particles = []; stars = [];
    if (s === 1) { sandGrid.fill(1); cleanedPct = 0; }
    else if (s === 2) { wrapped = false; wrapProgress = 0; roll.x = roll.homeX; roll.y = roll.homeY; roll.dragging = false; truckX = 0.78; truckMoving = false; truckAnimT = 0; showCrackWarn = false; crackWarnT = 0; }
    else if (s === 3) { rocksCleared = 0; rockChunks.forEach(r => { r.cleared = false; r.shake = 0; }); spotlightT = 0; }
  }

  function updateUI() {
    const info = STEPS[step];
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.stepTab), active = s === step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;
    if (phase === 'guess') {
      phaseLabelEl.textContent = '先猜';
      questionEl.textContent = info.guessQ;
      questionEl.classList.remove('lab-hidden'); bodyEl.classList.add('lab-hidden'); quoteEl.classList.add('lab-hidden'); choicesEl.classList.remove('lab-hidden');
      choicesEl.innerHTML = '';
      info.choices.forEach(ch => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'ck-ui-choice' + (guesses[step] === ch.id ? ' is-selected' : ''); b.textContent = ch.label;
        b.addEventListener('click', () => { playTone('click'); guesses[step] = ch.id; phase = 'act'; updateUI(); }, { signal });
        choicesEl.appendChild(b);
      });
      demoBtn.classList.add('lab-hidden'); retryBtn.classList.add('lab-hidden');
    } else if (phase === 'act') {
      phaseLabelEl.textContent = '動手'; questionEl.textContent = info.actHint;
      questionEl.classList.remove('lab-hidden'); bodyEl.classList.add('lab-hidden'); quoteEl.classList.add('lab-hidden'); choicesEl.classList.add('lab-hidden');
      demoBtn.classList.remove('lab-hidden'); retryBtn.classList.remove('lab-hidden');
    } else {
      const picked = info.choices.find(ch => ch.id === guesses[step]);
      const isRight = picked ? picked.correct : true;
      phaseLabelEl.textContent = '看結果'; questionEl.textContent = isRight ? info.resCorrect : info.resWrong;
      questionEl.classList.remove('lab-hidden'); bodyEl.classList.add('lab-hidden');
      quoteEl.textContent = info.quote; quoteEl.classList.remove('lab-hidden'); choicesEl.classList.add('lab-hidden');
      demoBtn.classList.add('lab-hidden'); retryBtn.classList.remove('lab-hidden');
    }
  }

  function completeCurrentStep() {
    if (phase === 'result') return;
    phase = 'result'; demoRunning = false; playTone('win'); spawnStars(width * 0.5, height * 0.45, 14); updateUI();
  }

  function runDemo() {
    if (phase === 'guess') {
      const correct = STEPS[step].choices.find(c => c.correct);
      guesses[step] = correct ? correct.id : STEPS[step].choices[0].id;
      phase = 'act'; updateUI();
    }
    if (phase !== 'act') return;
    demoRunning = true; demoT = 0;
  }

  function setStep(n) {
    step = Math.max(1, Math.min(3, Number(n) || 1));
    phase = 'guess'; guesses[step] = null; resetStepData(step); updateUI();
  }

  function resize() {
    const w = Math.max(300, Math.min(800, stageWrap.clientWidth || 600));
    const ratio = w < 560 ? 1.15 : 1.5;
    const h = Math.max(240, Math.min(480, Math.round(w / ratio)));
    width = w; height = h; dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getRockRect() { return { x: width * 0.14, y: height * 0.34, w: width * 0.72, h: height * 0.48 }; }

  function brushAt(px, py) {
    const r = getRockRect();
    if (px < r.x - 20 || px > r.x + r.w + 20 || py < r.y - 20 || py > r.y + r.h + 20) return;
    const radius = Math.max(22, Math.min(38, width * 0.06));
    let changed = false, total = 0, cleared = 0;
    for (let gy = 0; gy < sandRows; gy++) {
      for (let gx = 0; gx < sandCols; gx++) {
        const idx = gy * sandCols + gx;
        const cx = r.x + ((gx + 0.5) / sandCols) * r.w, cy = r.y + ((gy + 0.5) / sandRows) * r.h;
        if (Math.hypot(px - cx, py - cy) < radius && sandGrid[idx] > 0) { sandGrid[idx] = Math.max(0, sandGrid[idx] - 0.55); changed = true; }
        total += 1; if (sandGrid[idx] <= 0.15) cleared += 1;
      }
    }
    cleanedPct = Math.round((cleared / total) * 100);
    if (changed) {
      if (Math.random() < 0.55) spawnDust(px, py, 3, '#e0bc7d');
      if (Math.random() < 0.35) playTone('brush');
      if (cleanedPct >= 80 && phase === 'act') completeCurrentStep();
    }
  }

  function getPointerPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: ((e.clientX - rect.left) / rect.width) * width, y: ((e.clientY - rect.top) / rect.height) * height };
  }

  function onPointerDown(e) {
    const p = getPointerPos(e);
    pointer.x = p.x; pointer.y = p.y; pointer.lastX = p.x; pointer.lastY = p.y; pointer.down = true; pointer.inside = true;
    if (phase !== 'act') return;
    canvas.setPointerCapture?.(e.pointerId);
    if (step === 1) brushAt(p.x, p.y);
    else if (step === 2) {
      const rx = roll.x * width, ry = roll.y * height;
      if (!wrapped && Math.hypot(p.x - rx, p.y - ry) < 48) { roll.dragging = true; playTone('click'); }
      else if (!wrapped && p.x > width * 0.64 && p.y > height * 0.4) { showCrackWarn = true; crackWarnT = 0; playTone('rock'); }
    } else if (step === 3) {
      for (const ch of rockChunks) {
        if (ch.cleared) continue;
        const cx = ch.rx * width, cy = ch.ry * height, cr = ch.r * Math.min(width, height);
        if (Math.hypot(p.x - cx, p.y - cy) < cr * 1.25) {
          ch.cleared = true; rocksCleared += 1; playTone('rock'); spawnDust(cx, cy, 10, '#9e9a93'); spawnStars(cx, cy, 4);
          if (rocksCleared >= 3) { spotlightT = 0.01; completeCurrentStep(); }
          break;
        }
      }
    }
  }

  function onPointerMove(e) {
    const p = getPointerPos(e); pointer.x = p.x; pointer.y = p.y; pointer.inside = true;
    if (phase !== 'act') return;
    if (step === 1 && pointer.down) brushAt(p.x, p.y);
    else if (step === 2 && roll.dragging && !wrapped) {
      roll.x = Math.max(0.08, Math.min(0.92, p.x / width));
      roll.y = Math.max(0.15, Math.min(0.88, p.y / height));
      if (Math.hypot(roll.x - 0.38, roll.y - 0.56) < 0.14) {
        roll.dragging = false; wrapped = true; wrapProgress = 0.01; playTone('wrap'); spawnStars(width * 0.38, height * 0.56, 8);
      }
    }
    pointer.lastX = p.x; pointer.lastY = p.y;
  }

  function onPointerUp() {
    pointer.down = false;
    if (roll.dragging && !wrapped) { roll.dragging = false; roll.x = roll.homeX; roll.y = roll.homeY; }
  }

  function drawCloud(x, y, s) {
    c.save(); c.fillStyle = 'rgba(255,255,255,0.78)'; c.beginPath();
    c.arc(x, y, 18 * s, 0, Math.PI * 2); c.arc(x + 20 * s, y - 6 * s, 22 * s, 0, Math.PI * 2); c.arc(x + 42 * s, y, 16 * s, 0, Math.PI * 2);
    c.fill(); c.restore();
  }

  function drawFemur(cx, cy, len, angle = -0.06, wrappedAmt = 0) {
    c.save(); c.translate(cx, cy); c.rotate(angle);
    const half = len / 2, shaft = len * 0.08, knob = len * 0.115;
    c.fillStyle = 'rgba(60, 40, 20, 0.22)'; c.beginPath(); c.ellipse(0, knob + 5, half * 0.96, 10, 0, 0, Math.PI * 2); c.fill();
    const grad = c.createLinearGradient(0, -knob, 0, knob);
    grad.addColorStop(0, '#8d5b3e'); grad.addColorStop(0.5, '#6d4129'); grad.addColorStop(1, '#4b2a19');
    c.fillStyle = grad; c.strokeStyle = '#381e11'; c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-half + knob * 0.6, -shaft); c.lineTo(half - knob * 0.6, -shaft);
    c.arc(half - knob * 0.5, -knob * 0.45, knob * 0.72, Math.PI * 1.15, Math.PI * 0.2);
    c.arc(half - knob * 0.5, knob * 0.45, knob * 0.72, -Math.PI * 0.2, Math.PI * 0.85);
    c.lineTo(-half + knob * 0.6, shaft);
    c.arc(-half + knob * 0.5, knob * 0.45, knob * 0.72, Math.PI * 0.15, Math.PI * 1.2);
    c.arc(-half + knob * 0.5, -knob * 0.45, knob * 0.72, Math.PI * 0.8, Math.PI * 1.85);
    c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(235, 200, 165, 0.35)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-half * 0.55, -shaft * 0.4); c.lineTo(half * 0.55, -shaft * 0.4); c.stroke();
    if (wrappedAmt > 0) {
      c.save();
      const wrapW = (len * 0.92) * Math.min(1, wrappedAmt), x0 = -len * 0.46;
      const wg = c.createLinearGradient(0, -knob - 4, 0, knob + 4);
      wg.addColorStop(0, '#ffffff'); wg.addColorStop(0.6, '#f0eee8'); wg.addColorStop(1, '#d8d3c8');
      c.fillStyle = wg; c.strokeStyle = '#b9b2a4'; c.lineWidth = 2;
      c.beginPath(); c.roundRect(x0, -knob * 1.05, wrapW, knob * 2.1, 14); c.fill(); c.stroke();
      c.strokeStyle = '#c8c2b5'; c.lineWidth = 2;
      const stripes = Math.floor(wrapW / 18);
      for (let i = 1; i <= stripes; i++) { const sx = x0 + i * 18; c.beginPath(); c.moveTo(sx - 6, -knob * 1.02); c.lineTo(sx + 6, knob * 1.02); c.stroke(); }
      c.restore();
    }
    c.restore();
  }

  function drawBrush(x, y) {
    c.save(); c.translate(x, y); c.rotate(-0.55);
    c.fillStyle = '#e7c98f'; c.strokeStyle = '#9c7840'; c.lineWidth = 1.5;
    c.beginPath(); c.roundRect(-14, -4, 28, 22, 4); c.fill(); c.stroke();
    c.fillStyle = '#aeb6bc'; c.fillRect(-14, -12, 28, 10);
    c.fillStyle = '#c9884e'; c.strokeStyle = '#7c4d24';
    c.beginPath(); c.roundRect(-7, -56, 14, 46, 6); c.fill(); c.stroke();
    c.restore();
  }

  function drawPlasterRoll(x, y) {
    c.save(); c.translate(x, y);
    c.fillStyle = 'rgba(0,0,0,0.16)'; c.beginPath(); c.ellipse(0, 26, 26, 8, 0, 0, Math.PI * 2); c.fill();
    const g = c.createLinearGradient(-22, 0, 22, 0);
    g.addColorStop(0, '#dcd8cf'); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, '#d2cdc2');
    c.fillStyle = g; c.strokeStyle = '#9d978a'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(-24, -18, 48, 40, 10); c.fill(); c.stroke();
    c.strokeStyle = '#bdb6a8'; c.beginPath(); c.ellipse(0, -14, 20, 7, 0, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.ellipse(0, -14, 9, 3.5, 0, 0, Math.PI * 2); c.fillStyle = '#9d978a'; c.fill();
    c.fillStyle = '#1f555c'; c.font = 'bold 14px system-ui, sans-serif'; c.textAlign = 'center'; c.fillText('石膏布', 0, 44);
    c.restore();
  }

  function drawTruck(x, y, hasCast) {
    c.save(); c.translate(x, y);
    const bob = truckMoving ? Math.sin(time * 18) * 3 : Math.sin(time * 2) * 0.6;
    c.translate(0, bob);
    c.fillStyle = 'rgba(0,0,0,0.14)'; c.beginPath(); c.ellipse(0, 48, 72, 10, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#5a7f86'; c.strokeStyle = '#294246'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(-68, -8, 86, 44, 6); c.fill(); c.stroke();
    c.fillStyle = '#f2a28a'; c.beginPath(); c.roundRect(14, -22, 48, 58, 8); c.fill(); c.stroke();
    c.fillStyle = '#d7eef2'; c.beginPath(); c.roundRect(26, -14, 28, 22, 5); c.fill(); c.stroke();
    if (hasCast) drawFemur(-24, -14, 82, 0, 1);
    [-38, 38].forEach(wx => {
      c.fillStyle = '#2c3537'; c.beginPath(); c.arc(wx, 38, 15, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#cbd5d7'; c.beginPath(); c.arc(wx, 38, 7, 0, Math.PI * 2); c.fill();
    });
    c.restore();
  }

  function drawTrexSkull(cx, cy, s) {
    c.save(); c.translate(cx, cy); c.scale(s, s);
    c.fillStyle = 'rgba(20, 20, 25, 0.25)'; c.beginPath(); c.ellipse(0, 72, 128, 16, 0, 0, Math.PI * 2); c.fill();
    const g = c.createLinearGradient(-110, -70, 90, 60);
    g.addColorStop(0, '#f3ebd8'); g.addColorStop(0.5, '#d8ccb2'); g.addColorStop(1, '#aa9a7a');
    c.fillStyle = g; c.strokeStyle = '#5c4e38'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-78, 28); c.quadraticCurveTo(0, 68, 92, 42); c.lineTo(86, 26); c.quadraticCurveTo(0, 44, -68, 16); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-98, 24); c.quadraticCurveTo(-112, -32, -55, -62); c.quadraticCurveTo(15, -72, 108, -22); c.quadraticCurveTo(118, 6, 98, 18); c.lineTo(22, 18); c.quadraticCurveTo(-28, 28, -98, 24); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#3c3224';
    c.beginPath(); c.ellipse(-28, -24, 18, 20, -0.2, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(66, -12, 14, 9, 0.3, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(22, -16, 16, 14, -0.1, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fffdf7'; c.strokeStyle = '#6f6149'; c.lineWidth = 1.8;
    [16, 32, 48, 64, 78, 92].forEach((tx, idx) => { const h = idx % 2 === 0 ? 18 : 13; c.beginPath(); c.moveTo(tx - 6, 16); c.lineTo(tx, 16 + h); c.lineTo(tx + 6, 16); c.closePath(); c.fill(); c.stroke(); });
    [24, 42, 60, 76].forEach(tx => { c.beginPath(); c.moveTo(tx - 5, 34); c.lineTo(tx, 22); c.lineTo(tx + 5, 34); c.closePath(); c.fill(); c.stroke(); });
    c.restore();
  }

  function renderStep1() {
    const sky = c.createLinearGradient(0, 0, 0, height * 0.52); sky.addColorStop(0, '#bfe6f2'); sky.addColorStop(1, '#f9eed2');
    c.fillStyle = sky; c.fillRect(0, 0, width, height);
    c.fillStyle = '#ffe38d'; c.beginPath(); c.arc(width * 0.85, height * 0.16, 30, 0, Math.PI * 2); c.fill();
    const drift = (time * 10) % (width + 120);
    drawCloud(drift - 60, height * 0.16, 0.85); drawCloud(((drift + width * 0.45) % (width + 120)) - 60, height * 0.22, 0.65);
    c.fillStyle = '#ebd09a'; c.beginPath(); c.moveTo(0, height * 0.45); c.quadraticCurveTo(width * 0.25, height * 0.32, width * 0.55, height * 0.42); c.quadraticCurveTo(width * 0.82, height * 0.34, width, height * 0.44); c.lineTo(width, height); c.lineTo(0, height); c.closePath(); c.fill();
    c.fillStyle = '#e2be82'; c.fillRect(0, height * 0.48, width, height * 0.52);
    const r = getRockRect();
    const rg = c.createLinearGradient(r.x, r.y, r.x, r.y + r.h); rg.addColorStop(0, '#d7a967'); rg.addColorStop(1, '#b88346');
    c.fillStyle = rg; c.strokeStyle = '#8b5f2e'; c.lineWidth = 3; c.beginPath(); c.roundRect(r.x, r.y, r.w, r.h, 24); c.fill(); c.stroke();
    drawFemur(width * 0.5, r.y + r.h * 0.52, r.w * 0.72, -0.05, 0);
    const cellW = r.w / sandCols, cellH = r.h / sandRows;
    for (let gy = 0; gy < sandRows; gy++) {
      for (let gx = 0; gx < sandCols; gx++) {
        const a = sandGrid[gy * sandCols + gx]; if (a <= 0.05) continue;
        c.fillStyle = `rgba(229, 194, 128, ${a})`; c.beginPath();
        c.arc(r.x + (gx + 0.5) * cellW, r.y + (gy + 0.5) * cellH, Math.max(cellW, cellH) * 0.75, 0, Math.PI * 2); c.fill();
      }
    }
    if (phase === 'act') { c.fillStyle = 'rgba(31, 52, 54, 0.85)'; c.font = 'bold 15px system-ui, sans-serif'; c.textAlign = 'center'; c.fillText('左右來回刷掉沙土', width * 0.5, r.y - 14); }
    const bx = demoRunning ? pointer.x : (pointer.inside ? pointer.x : width * 0.65);
    const by = demoRunning ? pointer.y : (pointer.inside ? pointer.y : height * 0.52 + Math.sin(time * 2.5) * 6);
    if (phase === 'act') drawBrush(bx, by);
  }

  function renderStep2() {
    const bg = c.createLinearGradient(0, 0, 0, height); bg.addColorStop(0, '#eaf4f6'); bg.addColorStop(0.65, '#f6efe2'); bg.addColorStop(1, '#e6d7be');
    c.fillStyle = bg; c.fillRect(0, 0, width, height);
    c.fillStyle = '#c5925b'; c.strokeStyle = '#7e562c'; c.lineWidth = 2; c.beginPath(); c.roundRect(width * 0.08, height * 0.6, width * 0.52, height * 0.08, 8); c.fill(); c.stroke();
    c.fillStyle = '#a07140'; c.fillRect(width * 0.14, height * 0.68, 16, height * 0.22); c.fillRect(width * 0.52, height * 0.68, 16, height * 0.22);
    if (!truckMoving && !(phase === 'result' && truckX > 0.85)) drawFemur(width * 0.36, height * 0.55, width * 0.36, 0, wrapProgress);
    const loaded = wrapProgress >= 1 && (truckMoving || phase === 'result');
    drawTruck(truckX * width, height * 0.68, loaded);
    c.fillStyle = '#1f3436'; c.font = 'bold 15px system-ui, sans-serif'; c.textAlign = 'center';
    if (phase === 'act' && !wrapped) c.fillText('把石膏布拖到化石上', width * 0.36, height * 0.22);
    else if (wrapped && phase !== 'result') c.fillText('👍 可以搬運！', width * 0.5, height * 0.22);
    if (showCrackWarn) { c.fillStyle = '#c0392b'; c.font = 'bold 16px system-ui, sans-serif'; c.fillText('沒包護套容易碎裂！先包上石膏布吧', width * 0.5, height * 0.3); }
    if (!wrapped && phase === 'act') drawPlasterRoll(roll.x * width, roll.y * height);
  }

  function renderStep3() {
    const spot = Math.min(1, spotlightT);
    const bg = c.createLinearGradient(0, 0, 0, height);
    if (spot < 0.1) { bg.addColorStop(0, '#eef5f7'); bg.addColorStop(1, '#dce8eb'); }
    else { bg.addColorStop(0, '#1f3436'); bg.addColorStop(1, '#2c464a'); }
    c.fillStyle = bg; c.fillRect(0, 0, width, height);
    if (spot > 0) {
      c.save();
      const sg = c.createLinearGradient(width * 0.5, 0, width * 0.5, height * 0.85);
      sg.addColorStop(0, `rgba(255, 245, 200, ${0.42 * spot})`); sg.addColorStop(1, 'rgba(255, 245, 200, 0)');
      c.fillStyle = sg; c.beginPath(); c.moveTo(width * 0.36, 0); c.lineTo(width * 0.64, 0); c.lineTo(width * 0.9, height * 0.92); c.lineTo(width * 0.1, height * 0.92); c.closePath(); c.fill(); c.restore();
    }
    c.fillStyle = '#c8c0b4'; c.strokeStyle = '#8b8378'; c.lineWidth = 2; c.beginPath(); c.roundRect(width * 0.14, height * 0.72, width * 0.72, height * 0.18, 10); c.fill(); c.stroke();
    const scale = Math.min(width / 360, height / 240) * 0.88;
    drawTrexSkull(width * 0.5, height * 0.52, scale);
    rockChunks.forEach(ch => {
      if (ch.cleared) return;
      const cx = ch.rx * width, cy = ch.ry * height, cr = ch.r * Math.min(width, height);
      c.save(); c.translate(cx, cy);
      c.fillStyle = '#8f877b'; c.strokeStyle = '#5c554c'; c.lineWidth = 2.5; c.beginPath(); c.arc(0, 0, cr, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.22)'; c.beginPath(); c.arc(-cr * 0.25, -cr * 0.25, cr * 0.35, 0, Math.PI * 2); c.fill();
      if (phase === 'act') { c.fillStyle = '#ffffff'; c.font = 'bold 14px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('點我', 0, 0); }
      c.restore();
    });
    if (spot > 0.3) { c.fillStyle = '#ffe99d'; c.font = 'bold 17px system-ui, sans-serif'; c.textAlign = 'center'; c.fillText('暴龍的頭骨', width * 0.5, height * 0.14); }
    else if (phase === 'act') { c.fillStyle = '#1f3436'; c.font = 'bold 15px system-ui, sans-serif'; c.textAlign = 'center'; c.fillText(`還有 ${3 - rocksCleared} 塊硬岩塊`, width * 0.5, height * 0.14); }
  }

  function renderParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]; p.life -= 0.016; if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.x += p.vx * 0.016; p.y += p.vy * 0.016; p.vy += 120 * 0.016;
      c.fillStyle = p.color; c.globalAlpha = Math.max(0, p.life / p.maxLife); c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1;
    }
    for (let i = stars.length - 1; i >= 0; i--) {
      const s = stars[i]; s.life -= 0.016; if (s.life <= 0) { stars.splice(i, 1); continue; }
      s.x += s.vx * 0.016; s.y += s.vy * 0.016; s.rot += 0.08;
      c.save(); c.translate(s.x, s.y); c.rotate(s.rot); c.globalAlpha = Math.max(0, s.life / s.maxLife); c.fillStyle = '#ffcf4d';
      c.beginPath();
      for (let k = 0; k < 5; k++) {
        const ang = (k * Math.PI * 2) / 5 - Math.PI / 2, r1 = s.size, r2 = s.size * 0.45;
        if (k === 0) c.moveTo(Math.cos(ang) * r1, Math.sin(ang) * r1); else c.lineTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
        c.lineTo(Math.cos(ang + Math.PI / 5) * r2, Math.sin(ang + Math.PI / 5) * r2);
      }
      c.closePath(); c.fill(); c.restore();
    }
  }

  function tick(dt) {
    const safeDt = Math.min(0.05, (dt > 1 ? dt / 1000 : dt) || 0.016);
    time += safeDt;
    if (showCrackWarn) { crackWarnT += safeDt; if (crackWarnT > 2.2) showCrackWarn = false; }
    if (step === 2 && wrapped) {
      if (wrapProgress < 1) {
        wrapProgress = Math.min(1, wrapProgress + safeDt * 1.4);
        if (wrapProgress >= 1) { truckMoving = true; truckAnimT = 0; }
      } else if (truckMoving) {
        truckAnimT += safeDt; truckX = Math.min(0.86, 0.78 + truckAnimT * 0.06);
        if (truckAnimT > 1.2) { truckMoving = false; completeCurrentStep(); }
      }
    }
    if (step === 3 && rocksCleared >= 3 && spotlightT < 1) spotlightT = Math.min(1, spotlightT + safeDt * 1.5);
    if (demoRunning && phase === 'act') {
      demoT += safeDt;
      if (step === 1) {
        const r = getRockRect();
        const tx = r.x + r.w * (0.1 + 0.8 * ((Math.sin(demoT * 4.5) + 1) / 2));
        const ty = r.y + r.h * (0.2 + 0.6 * ((demoT % 2.4) / 2.4));
        pointer.x = tx; pointer.y = ty; pointer.inside = true; brushAt(tx, ty);
        if (demoT > 3.2 && cleanedPct < 80) { sandGrid.fill(0); cleanedPct = 100; completeCurrentStep(); }
      } else if (step === 2) {
        const p = Math.min(1, demoT / 1.1);
        roll.x = roll.homeX + (0.38 - roll.homeX) * p; roll.y = roll.homeY + (0.56 - roll.homeY) * p;
        if (p >= 1 && !wrapped) { wrapped = true; wrapProgress = 0.01; playTone('wrap'); spawnStars(width * 0.38, height * 0.56, 8); demoRunning = false; }
      } else if (step === 3) {
        const idx = Math.floor(demoT / 0.55);
        if (idx < rockChunks.length && !rockChunks[idx].cleared) {
          const ch = rockChunks[idx]; ch.cleared = true; rocksCleared += 1; playTone('rock'); spawnDust(ch.rx * width, ch.ry * height, 10, '#9e9a93');
          if (rocksCleared >= 3) { spotlightT = 0.01; completeCurrentStep(); }
        }
      }
    }
    c.clearRect(0, 0, width, height);
    if (step === 1) renderStep1(); else if (step === 2) renderStep2(); else renderStep3();
    if (!reducedMotion) renderParticles();
  }

  tabBtns.forEach(btn => { btn.addEventListener('click', () => { playTone('click'); setStep(Number(btn.dataset.stepTab)); }, { signal }); });
  muteBtn.addEventListener('click', () => {
    localMuted = !localMuted;
    if (typeof audio.setEnabled === 'function') audio.setEnabled(!localMuted);
    muteBtn.textContent = localMuted ? '🔇' : '🔊';
  }, { signal });
  demoBtn.addEventListener('click', () => { playTone('click'); runDemo(); }, { signal });
  retryBtn.addEventListener('click', () => { playTone('click'); resetStepData(step); phase = 'act'; updateUI(); }, { signal });
  prevBtn.addEventListener('click', () => { if (step > 1) { playTone('click'); setStep(step - 1); } }, { signal });
  nextBtn.addEventListener('click', () => { if (step < 3) { playTone('click'); setStep(step + 1); } }, { signal });
  canvas.addEventListener('pointerdown', onPointerDown, { signal });
  canvas.addEventListener('pointermove', onPointerMove, { signal });
  canvas.addEventListener('pointerup', onPointerUp, { signal });
  canvas.addEventListener('pointercancel', onPointerUp, { signal });
  canvas.addEventListener('pointerleave', () => { pointer.inside = false; }, { signal });
  labEl.addEventListener('keydown', e => {
    if (e.code === 'Space' && phase === 'act') { e.preventDefault(); runDemo(); }
    else if (e.code === 'ArrowRight' && step < 3) { e.preventDefault(); setStep(step + 1); }
    else if (e.code === 'ArrowLeft' && step > 1) { e.preventDefault(); setStep(step - 1); }
  }, { signal });

  const ro = new ResizeObserver(() => resize());
  ro.observe(stageWrap);

  resetStepData(1);
  if (ctx?.shot === 'poster') { step = 3; phase = 'result'; rocksCleared = 3; rockChunks.forEach(r => { r.cleared = true; }); spotlightT = 1; }
  resize(); updateUI();
  if (typeof ctx?.onTick === 'function') ctx.onTick(tick);

  (window.__labs ||= {})['fossil_dig'] = {
    setStep(n) { setStep(n); },
    setParam(key, value) {
      if (key === 'phase') { phase = value; updateUI(); }
      else if (key === 'cleanedPct') cleanedPct = Number(value) || 0;
      else if (key === 'wrapped') wrapped = Boolean(value);
      else if (key === 'rocksCleared') rocksCleared = Number(value) || 0;
    },
    run() { runDemo(); },
    state() { return { step, phase, cleanedPct, wrapped, rocksCleared }; }
  };

  return { reset() { setStep(1); }, destroy() { ro.disconnect(); } };
}
