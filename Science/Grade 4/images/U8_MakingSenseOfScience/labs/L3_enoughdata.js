export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1;min-width:0}.ck-ui-tab{flex:1;min-height:44px;white-space:nowrap;padding:6px 8px}.ck-ui-icon{min-width:44px;min-height:44px;flex-shrink:0}.lab-stage-wrap{position:relative;width:100%;border-radius:14px;overflow:hidden;border:1px solid var(--border);background:#fdfaf4}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-panels{display:grid;grid-template-columns:1.4fr 1fr;gap:10px}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:10px}.lab-msg{font-size:16px;line-height:1.55;margin:0}.lab-quote{margin:0;padding:8px 10px;background:var(--primary-soft);border-left:3px solid var(--primary);border-radius:8px;font-size:14px;line-height:1.5;color:var(--text)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 120px;min-height:44px;white-space:nowrap}.lab-ops,.lab-secs{display:flex;flex-direction:column;gap:8px}.ck-ui-op,.ck-ui-sec{width:100%;min-height:44px;white-space:nowrap}.ck-ui-nav{display:flex;justify-content:flex-end;align-items:center;gap:8px;width:100%;padding-top:2px}.ck-ui-prev,.ck-ui-next{min-height:44px;white-space:nowrap}.lab-hidden{display:none !important}@media (max-width:559px){.lab-panels{grid-template-columns:1fr}}@media (max-width:520px){.lab{padding:10px}.ck-ui-tab{font-size:12px;padding:4px 4px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 種 3 株</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 種 20 株</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 比一比</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"lab-stage-wrap\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"羅倫佐的櫻桃蘿蔔幼苗與平均角度量表\"></canvas></div><div class=\"lab-panels\"><div class=\"lab-card\" data-msg-card><p class=\"lab-msg\" data-prompt></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-msg lab-hidden\" data-result></p><p class=\"lab-quote lab-hidden\" data-quote></p></div><div class=\"lab-card\" data-ctrl-card><div class=\"lab-ops\" data-ops><button type=\"button\" class=\"ck-ui-op\" data-act=\"plant\">🌱 種下並測量</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"replace\">🔄 換掉怪幼苗</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"demo\">✨ 示範</button></div><div class=\"lab-secs\" data-secs><button type=\"button\" class=\"ck-ui-sec\" data-act=\"retry\">↺ 再試一次</button></div></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-nav=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-nav=\"next\">下一步 →</button></div></div>";
export function mount(root, ctx) {
  const NORM = [88, 84, 86, 82, 89, 85, 87, 83, 90, 84, 86, 88, 81, 85, 87, 89, 84, 86, 83];
  const STEPS = {
    1: {
      n: 3,
      q: '先猜猜看：只種 3 株時，如果有一株長不好，平均會改變很多嗎？',
      choices: ['改變很多', '只改變一點'],
      answer: '改變很多',
      quote: '課本說：只有三顆種子時，光是一顆異常的種子就能大幅改變平均值！'
    },
    2: {
      n: 20,
      q: '先猜猜看：種 20 株時，一株怪幼苗會改變平均多少？',
      choices: ['還是很多', '只有一點點'],
      answer: '只有一點點',
      quote: '課本說：種植二十顆種子，一兩顆種子的異常結果就不會對平均值產生太大改變。'
    },
    3: {
      n: 20,
      q: '先猜猜看：哪一組的平均角度比較可信？',
      choices: ['3 株', '20 株'],
      answer: '20 株',
      quote: '課本說：你能多信任一個探究，取決於它產生了多少資料。'
    }
  };

  const reducedMotion = false;
  const wrap = root.querySelector('.lab-stage-wrap');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabs = [...root.querySelectorAll('.ck-ui-tab')];
  const muteBtn = root.querySelector('[data-mute]');
  const promptEl = root.querySelector('[data-prompt]');
  const choicesEl = root.querySelector('[data-choices]');
  const resultEl = root.querySelector('[data-result]');
  const quoteEl = root.querySelector('[data-quote]');
  const ctrlCard = root.querySelector('[data-ctrl-card]');
  const opsEl = root.querySelector('[data-ops]');
  const plantBtn = root.querySelector('[data-act="plant"]');
  const replaceBtn = root.querySelector('[data-act="replace"]');
  const demoBtn = root.querySelector('[data-act="demo"]');
  const retryBtn = root.querySelector('[data-act="retry"]');
  const prevBtn = root.querySelector('[data-nav="prev"]');
  const nextBtn = root.querySelector('[data-nav="next"]');

  const st = {
    step: 1,
    phase: 'guess', // guess | ready | planting | planted | replacing | done
    guess: null,
    angles: [],
    shownCount: 0,
    growProg: [],
    replaced: false,
    needleAngle: 0,
    targetAngle: 0,
    markBefore: null,
    markAfter: null,
    diff3: null,
    diff20: null,
    marks: { 1: null, 2: null },
    demoQueue: false,
    timer: 0,
    time: 0,
    particles: [],
    pops: []
  };

  let cssW = 640, cssH = 360;

  function calcAvg(arr) {
    if (!arr.length) return 0;
    return Math.round(arr.reduce((a, b) => a + b, 0) / arr.length);
  }

  function makeSequence(n) {
    if (n === 3) return [88, 84, 0];
    const arr = NORM.slice(0, 19);
    arr.splice(13, 0, 0);
    return arr;
  }

  function oddIndex(n) {
    return n === 3 ? 2 : 13;
  }

  function beep(freq, dur = 0.09, type = 'sine', gainVal = 0.08) {
    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled) return;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gn = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + dur);
    gn.gain.setValueAtTime(gainVal, now);
    gn.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gn);
    gn.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur);
  }

  function spawnParticles(x, y, color, count = 10) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const sp = 40 + Math.random() * 70;
      st.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 20, life: 0.55, max: 0.55, color });
    }
  }

  function spawnPop(x, y, text) {
    st.pops.push({ x, y, text, life: 0.75, max: 0.75 });
  }

  function updateMuteIcon() {
    const on = !ctx.audio || ctx.audio.enabled;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', on ? '聲音已開啟，按一下靜音' : '已靜音，按一下開啟聲音');
  }

  function enterStep(s, keepMarks = true) {
    st.step = Math.max(1, Math.min(3, s));
    st.phase = 'guess';
    st.guess = null;
    st.demoQueue = false;
    st.timer = 0;
    const n = STEPS[st.step].n;
    st.angles = makeSequence(n);
    st.shownCount = 0;
    st.growProg = new Array(n).fill(0);
    st.replaced = false;
    st.needleAngle = 0;
    st.targetAngle = 0;
    if (!keepMarks) {
      st.diff3 = null;
      st.diff20 = null;
      st.marks = { 1: null, 2: null };
    }
    const saved = st.marks[st.step];
    st.markBefore = saved ? saved.before : null;
    st.markAfter = saved ? saved.after : null;
    renderUI();
  }

  function selectGuess(val) {
    st.guess = val;
    beep(520, 0.08, 'triangle', 0.07);
    if (st.step === 3) {
      st.phase = 'done';
      if (st.diff3 === null) st.diff3 = 29;
      if (st.diff20 === null) st.diff20 = 4;
      spawnParticles(cssW * 0.72, cssH * 0.45, '#2b8a78', 14);
      beep(660, 0.14, 'sine', 0.09);
    } else if (st.phase === 'guess') {
      st.phase = 'ready';
    }
    renderUI();
  }

  function startPlanting() {
    if (st.phase === 'guess' || st.step === 3) return;
    if (st.phase !== 'ready') return;
    st.phase = 'planting';
    st.shownCount = 0;
    st.growProg.fill(0);
    st.timer = 0;
    const L = getLayout();
    spawnPop(L.potX, L.potY - 55, '啵！');
    beep(420, 0.09, 'sine', 0.08);
    renderUI();
  }

  function startReplace() {
    if (st.step === 3 || st.replaced) return;
    if (st.phase !== 'planted') return;
    const idx = oddIndex(STEPS[st.step].n);
    st.angles[idx] = st.step === 1 ? 86 : 82;
    st.replaced = true;
    st.phase = 'replacing';
    st.timer = 0;
    const newAvg = calcAvg(st.angles);
    st.targetAngle = newAvg;
    st.markAfter = newAvg;
    const diff = Math.abs(newAvg - st.markBefore);
    if (st.step === 1) st.diff3 = diff;
    if (st.step === 2) st.diff20 = diff;
    st.marks[st.step] = { before: st.markBefore, after: newAvg, diff };
    const L = getLayout();
    spawnParticles(L.potX + 12, L.potY - 45, '#43a047', 12);
    spawnPop(L.potX + 16, L.potY - 68, '換！');
    beep(620, 0.12, 'triangle', 0.09);
    renderUI();
  }

  function runDemo() {
    if (st.step === 3) {
      if (st.phase === 'guess') selectGuess(STEPS[3].answer);
      return;
    }
    if (st.phase === 'guess') {
      st.guess = STEPS[st.step].answer;
      st.phase = 'ready';
    }
    st.demoQueue = true;
    if (st.phase === 'ready') startPlanting();
    else if (st.phase === 'planted' && !st.replaced) startReplace();
    renderUI();
  }

  function renderUI() {
    const info = STEPS[st.step];
    tabs.forEach(b => b.classList.toggle('is-active', Number(b.dataset.step) === st.step));
    promptEl.textContent = info.q;

    choicesEl.innerHTML = '';
    info.choices.forEach(c => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (st.guess === c ? ' is-selected' : '');
      btn.textContent = c;
      btn.addEventListener('click', () => selectGuess(c), { signal: ctx.signal });
      choicesEl.appendChild(btn);
    });

    const isGuess = st.phase === 'guess';
    opsEl.classList.toggle('lab-hidden', isGuess || st.step === 3);
    plantBtn.disabled = st.phase !== 'ready';
    replaceBtn.disabled = st.phase !== 'planted' || st.replaced;
    demoBtn.disabled = st.phase === 'planting' || st.phase === 'replacing' || st.phase === 'done';
    retryBtn.disabled = isGuess;
    ctrlCard.classList.toggle('lab-hidden', isGuess);

    prevBtn.disabled = st.step === 1;
    nextBtn.disabled = st.step === 3;

    if (st.phase === 'done') {
      const right = st.guess === info.answer;
      const lead = right ? '你猜對了！' : '跟猜的不太一樣喔！';
      let body = '';
      if (st.step === 1) body = `${lead}只有 3 株時，一株怪幼苗就讓平均從 86° 掉到 57°！`;
      else if (st.step === 2) body = `${lead}20 株時，一株怪幼苗只讓平均差 ${st.diff20 ?? 4}° 左右。`;
      else body = `${lead}資料越多，一個奇怪的結果影響越小。`;
      resultEl.textContent = body;
      quoteEl.textContent = info.quote;
      resultEl.classList.remove('lab-hidden');
      quoteEl.classList.remove('lab-hidden');
    } else {
      resultEl.classList.add('lab-hidden');
      quoteEl.classList.add('lab-hidden');
    }
  }

  function getLayout() {
    const narrow = cssW < 560;
    if (st.step === 3) {
      return { narrow };
    }
    if (narrow) {
      return {
        narrow: true,
        potX: cssW * 0.42,
        potY: 162,
        lampX: cssW * 0.85,
        lampY: 82,
        gaugeX: cssW * 0.5,
        gaugeY: 282,
        gaugeR: Math.min(68, cssW * 0.2),
        gridX: 14,
        gridY: 316,
        gridW: cssW - 28
      };
    }
    return {
      narrow: false,
      potX: cssW * 0.27,
      potY: cssH * 0.63,
      lampX: cssW * 0.52,
      lampY: cssH * 0.30,
      gaugeX: cssW * 0.77,
      gaugeY: cssH * 0.53,
      gaugeR: Math.min(86, cssW * 0.135),
      gridX: 18,
      gridY: cssH * 0.76,
      gridW: cssW - 36
    };
  }

  function resize() {
    const rect = wrap.getBoundingClientRect();
    cssW = Math.max(296, Math.round(rect.width || 640));
    const narrow = cssW < 560;
    const rawH = narrow ? (st.step === 3 ? 380 : 460) : Math.round(cssW * 9 / 16);
    cssH = Math.max(240, Math.min(520, rawH));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = cssH + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function roundRect(x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function drawRoom(tableTopY) {
    const wall = g.createLinearGradient(0, 0, 0, tableTopY);
    wall.addColorStop(0, '#f7f2e7');
    wall.addColorStop(1, '#efe6d5');
    g.fillStyle = wall;
    g.fillRect(0, 0, cssW, tableTopY);

    // Soft window glow on left
    g.fillStyle = 'rgba(255,255,255,0.55)';
    roundRect(18, 16, Math.min(110, cssW * 0.22), Math.min(95, tableTopY * 0.55), 10);
    g.fill();
    g.strokeStyle = '#dfd4be';
    g.lineWidth = 2;
    g.stroke();

    // Wooden desk
    const desk = g.createLinearGradient(0, tableTopY, 0, cssH);
    desk.addColorStop(0, '#d7a978');
    desk.addColorStop(0.2, '#c89563');
    desk.addColorStop(1, '#b47f4d');
    g.fillStyle = desk;
    g.fillRect(0, tableTopY, cssW, cssH - tableTopY);

    g.strokeStyle = 'rgba(120,72,30,0.22)';
    g.lineWidth = 1.5;
    for (let y = tableTopY + 14; y < cssH; y += 22) {
      g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(cssW * 0.3, y - 3, cssW * 0.7, y + 3, cssW, y);
      g.stroke();
    }
  }

  function drawBlueLamp(lx, ly, targetX, targetY) {
    // Light beam
    const pulse = reducedMotion ? 1 : 0.92 + 0.08 * Math.sin(st.time * 3);
    const beam = g.createRadialGradient(lx - 14, ly + 8, 6, targetX, targetY - 25, 165);
    beam.addColorStop(0, `rgba(64, 156, 255, ${0.42 * pulse})`);
    beam.addColorStop(0.6, `rgba(96, 180, 255, ${0.16 * pulse})`);
    beam.addColorStop(1, 'rgba(96, 180, 255, 0)');
    g.fillStyle = beam;
    g.beginPath();
    g.moveTo(lx - 12, ly - 8);
    g.lineTo(targetX - 55, targetY - 65);
    g.lineTo(targetX - 35, targetY + 10);
    g.lineTo(lx - 8, ly + 18);
    g.closePath();
    g.fill();

    // Lamp stand
    g.strokeStyle = '#455a64';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(lx + 16, ly + 78);
    g.lineTo(lx + 16, ly + 10);
    g.lineTo(lx - 4, ly + 2);
    g.stroke();

    g.fillStyle = '#37474f';
    roundRect(lx - 4, ly + 74, 38, 9, 4);
    g.fill();

    // Shade & blue bulb
    g.fillStyle = '#1e88e5';
    g.beginPath();
    g.arc(lx - 10, ly + 5, 11, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#263238';
    g.beginPath();
    g.moveTo(lx + 6, ly - 10);
    g.lineTo(lx - 14, ly - 15);
    g.lineTo(lx - 18, ly + 22);
    g.lineTo(lx + 4, ly + 16);
    g.closePath();
    g.fill();

    g.fillStyle = '#1565c0';
    g.font = 'bold 14px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText('藍光', lx + 4, ly - 22);
  }

  function drawPotAndSeedlings(L) {
    const { potX, potY } = L;
    const potW = L.narrow ? 128 : 148;
    const potH = L.narrow ? 56 : 64;

    // Shadow
    g.fillStyle = 'rgba(60,35,15,0.22)';
    g.beginPath();
    g.ellipse(potX, potY + potH * 0.5 + 3, potW * 0.54, 9, 0, 0, Math.PI * 2);
    g.fill();

    // Soil mound
    g.fillStyle = '#4e342e';
    g.beginPath();
    g.ellipse(potX, potY - potH * 0.5 + 2, potW * 0.48, 10, 0, 0, Math.PI * 2);
    g.fill();

    // Seedlings
    const n = STEPS[st.step].n;
    const oIdx = oddIndex(n);
    const sway = reducedMotion ? 0 : Math.sin(st.time * 2.4) * 0.025;

    for (let i = 0; i < n; i++) {
      const prog = st.growProg[i] || 0;
      if (prog <= 0.01) continue;
      const t = n === 3 ? (i - 1) / 1.2 : ((i % 10) - 4.5) / 4.8;
      const rowOff = n === 20 && i >= 10 ? 3 : 0;
      const sx = potX + t * (potW * 0.37);
      const sy = potY - potH * 0.5 + rowOff;
      const isOdd = i === oIdx && !st.replaced;
      const deg = st.angles[i];
      const rad = (deg * Math.PI) / 180;
      const len = (isOdd ? 22 : (n === 3 ? 52 : 44)) * prog;

      // Quadratic curve bending toward right (+x) according to angle
      const bendX = Math.sin(rad) * len * 0.85;
      const tipX = sx + bendX + sway * len;
      const tipY = sy - Math.cos(rad * 0.72) * len;
      const ctrlX = sx + bendX * 0.25;
      const ctrlY = sy - len * 0.6;

      g.strokeStyle = isOdd ? '#c66900' : '#2e7d32';
      g.lineWidth = isOdd ? 3.5 : (n === 3 ? 3.2 : 2.3);
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(sx, sy);
      g.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
      g.stroke();

      // Cotyledon leaves
      g.fillStyle = isOdd ? '#ef6c00' : '#43a047';
      g.beginPath();
      g.ellipse(tipX - 4, tipY - 1, 5, 3, -0.4, 0, Math.PI * 2);
      g.ellipse(tipX + 4, tipY - 1, 5, 3, 0.4, 0, Math.PI * 2);
      g.fill();

      if (isOdd && prog > 0.7) {
        g.fillStyle = 'rgba(255,243,224,0.92)';
        g.beginPath();
        g.arc(tipX, tipY - 16, 11, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = '#ef6c00';
        g.lineWidth = 1.5;
        g.stroke();
        g.fillStyle = '#d84315';
        g.font = 'bold 14px system-ui, sans-serif';
        g.textAlign = 'center';
        g.fillText('?', tipX, tipY - 11);
      }
    }

    // Pot body
    const pg = g.createLinearGradient(potX - potW * 0.5, 0, potX + potW * 0.5, 0);
    pg.addColorStop(0, '#d96b43');
    pg.addColorStop(0.35, '#e8835c');
    pg.addColorStop(1, '#b84f2b');
    g.fillStyle = pg;
    g.beginPath();
    g.moveTo(potX - potW * 0.48, potY - potH * 0.5 + 8);
    g.lineTo(potX + potW * 0.48, potY - potH * 0.5 + 8);
    g.lineTo(potX + potW * 0.38, potY + potH * 0.5);
    g.lineTo(potX - potW * 0.38, potY + potH * 0.5);
    g.closePath();
    g.fill();

    // Pot rim
    g.fillStyle = '#cf5f38';
    roundRect(potX - potW * 0.52, potY - potH * 0.5, potW * 1.04, 11, 5);
    g.fill();

    g.fillStyle = '#fff8f2';
    g.font = 'bold 14px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText(`櫻桃蘿蔔（${n} 株）`, potX, potY + 12);
  }

  function drawGauge(cx, cy, r, avgVal, markBefore, markAfter, label, diffVal) {
    // Card backdrop
    const padX = r + 24;
    const topY = cy - r - 28;
    const boxH = r + 62;
    g.fillStyle = 'rgba(255,255,255,0.92)';
    roundRect(cx - padX, topY, padX * 2, boxH, 12);
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    g.stroke();

    // Title
    g.fillStyle = '#1f3436';
    g.font = 'bold 14px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText(label, cx, topY + 20);

    // Protractor arc (0° top = -PI/2, 90° right = 0)
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 10;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(cx, cy, r, -Math.PI, 0);
    g.stroke();

    // Highlight 0..90 quadrant
    g.strokeStyle = '#bfe3e7';
    g.lineWidth = 10;
    g.beginPath();
    g.arc(cx, cy, r, -Math.PI / 2, 0);
    g.stroke();

    // Ticks
    g.fillStyle = '#5e7376';
    g.font = '14px system-ui, sans-serif';
    g.fillText('0°', cx, cy - r - 6);
    g.fillText('90°', cx + r + 14, cy + 4);

    const angleToRad = deg => -Math.PI / 2 + (deg * Math.PI) / 180;

    // Mark before (solid orange)
    if (markBefore !== null) {
      const a1 = angleToRad(markBefore);
      g.strokeStyle = '#e65100';
      g.lineWidth = 3;
      g.setLineDash([]);
      g.beginPath();
      g.moveTo(cx, cy);
      g.lineTo(cx + Math.cos(a1) * (r - 4), cy + Math.sin(a1) * (r - 4));
      g.stroke();
    }

    // Mark after (dashed teal)
    if (markAfter !== null) {
      const a2 = angleToRad(markAfter);
      g.strokeStyle = '#1f555c';
      g.lineWidth = 3;
      g.setLineDash([5, 4]);
      g.beginPath();
      g.moveTo(cx, cy);
      g.lineTo(cx + Math.cos(a2) * (r - 2), cy + Math.sin(a2) * (r - 2));
      g.stroke();
      g.setLineDash([]);
    }

    // Live needle
    const aLive = angleToRad(avgVal);
    g.strokeStyle = st.replaced ? '#1f555c' : '#d84315';
    g.lineWidth = 3.5;
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(aLive) * (r - 6), cy + Math.sin(aLive) * (r - 6));
    g.stroke();

    g.fillStyle = '#1f3436';
    g.beginPath();
    g.arc(cx, cy, 5, 0, Math.PI * 2);
    g.fill();

    // Readout
    g.fillStyle = '#1f3436';
    g.font = 'bold 16px system-ui, sans-serif';
    g.fillText(`平均 ${Math.round(avgVal)}°`, cx, cy + 22);

    if (diffVal !== null && diffVal !== undefined) {
      g.fillStyle = diffVal >= 20 ? '#c62828' : '#1f555c';
      g.font = 'bold 14px system-ui, sans-serif';
      g.fillText(`差 ${diffVal}°`, cx + r - 12, topY + 20);
    }
  }

  function drawTiles(L) {
    const n = STEPS[st.step].n;
    const oIdx = oddIndex(n);
    const cols = n === 3 ? 3 : (L.narrow ? 5 : 10);
    const rows = Math.ceil(n / cols);
    const gap = 5;
    const tileW = Math.min(54, Math.floor((L.gridW - gap * (cols - 1)) / cols));
    const tileH = 26;
    const totalW = cols * tileW + (cols - 1) * gap;
    const startX = (cssW - totalW) / 2;

    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const x = startX + c * (tileW + gap);
      const y = L.gridY + r * (tileH + gap);
      const shown = i < st.shownCount;
      const isOdd = i === oIdx && !st.replaced;

      g.fillStyle = !shown ? 'rgba(255,255,255,0.65)' : (isOdd ? '#ffe0b2' : '#ffffff');
      roundRect(x, y, tileW, tileH, 6);
      g.fill();
      g.strokeStyle = !shown ? '#d7e6e8' : (isOdd ? '#ef6c00' : '#8fbec4');
      g.lineWidth = isOdd && shown ? 2 : 1.2;
      g.stroke();

      g.fillStyle = !shown ? '#90a4ae' : (isOdd ? '#bf360c' : '#1f3436');
      g.font = 'bold 14px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText(shown ? `${st.angles[i]}°` : '—', x + tileW / 2, y + 18);
    }
  }

  function drawStep3Compare() {
    drawRoom(cssH * 0.62);
    const d3 = st.diff3 ?? 29;
    const d20 = st.diff20 ?? 4;
    const m1 = st.marks[1] || { before: 57, after: 86, diff: d3 };
    const m2 = st.marks[2] || { before: 81, after: 85, diff: d20 };

    const narrow = cssW < 560;
    const r = narrow ? 54 : 68;
    const g1X = narrow ? cssW * 0.27 : cssW * 0.28;
    const g2X = narrow ? cssW * 0.73 : cssW * 0.72;
    const gY = narrow ? 112 : 126;

    drawGauge(g1X, gY, r, m1.after, m1.before, m1.after, '3 株組', m1.diff);
    drawGauge(g2X, gY, r, m2.after, m2.before, m2.after, '20 株組', m2.diff);

    // Legend
    g.fillStyle = '#1f3436';
    g.font = '14px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText('橘實線：有怪幼苗 ｜ 綠虛線：換掉後', cssW * 0.5, gY + r + 34);

    // Comparison bars card
    const barBoxY = gY + r + 48;
    const boxW = Math.min(540, cssW - 28);
    const boxX = (cssW - boxW) / 2;
    g.fillStyle = 'rgba(255,255,255,0.94)';
    roundRect(boxX, barBoxY, boxW, 108, 12);
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    g.stroke();

    g.fillStyle = '#1f3436';
    g.font = 'bold 15px system-ui, sans-serif';
    g.textAlign = 'left';
    g.fillText('平均角度改變差距比一比：', boxX + 14, barBoxY + 24);

    const maxBarW = boxW - 165;
    const w3 = Math.max(24, (m1.diff / 32) * maxBarW);
    const w20 = Math.max(16, (m2.diff / 32) * maxBarW);

    // Bar 3
    g.fillStyle = '#1f3436';
    g.font = 'bold 14px system-ui, sans-serif';
    g.fillText('3 株組', boxX + 14, barBoxY + 54);
    g.fillStyle = '#ef6c00';
    roundRect(boxX + 76, barBoxY + 39, w3, 20, 6);
    g.fill();
    g.fillStyle = '#bf360c';
    g.fillText(`差 ${m1.diff}°（影響很大）`, boxX + 82 + w3, barBoxY + 54);

    // Bar 20
    g.fillStyle = '#1f3436';
    g.fillText('20 株組', boxX + 14, barBoxY + 88);
    g.fillStyle = '#1f555c';
    roundRect(boxX + 76, barBoxY + 73, w20, 20, 6);
    g.fill();
    g.fillStyle = '#1f555c';
    g.fillText(`差 ${m2.diff}°（影響很小）`, boxX + 82 + w20, barBoxY + 88);
  }

  function render() {
    g.clearRect(0, 0, cssW, cssH);
    if (st.step === 3) {
      drawStep3Compare();
    } else {
      const L = getLayout();
      drawRoom(L.potY + 12);
      drawBlueLamp(L.lampX, L.lampY, L.potX, L.potY);
      drawPotAndSeedlings(L);
      drawGauge(L.gaugeX, L.gaugeY, L.gaugeR, st.needleAngle, st.markBefore, st.markAfter, '平均角度', st.step === 1 ? st.diff3 : st.diff20);
      drawTiles(L);
    }

    // Particles
    st.particles.forEach(p => {
      g.globalAlpha = Math.max(0, p.life / p.max);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, 4, 0, Math.PI * 2);
      g.fill();
    });
    g.globalAlpha = 1;

    // Pop text
    st.pops.forEach(p => {
      const t = 1 - p.life / p.max;
      g.globalAlpha = Math.max(0, 1 - t);
      g.fillStyle = '#1f555c';
      g.font = `bold ${Math.round(16 + t * 6)}px system-ui, sans-serif`;
      g.textAlign = 'center';
      g.fillText(p.text, p.x, p.y - t * 18);
    });
    g.globalAlpha = 1;
  }

  function tick(dtMs) {
    const dt = dtMs / 1000;
    st.time += dt;

    // Smooth needle
    st.needleAngle += (st.targetAngle - st.needleAngle) * Math.min(1, dt * 10);

    // Planting sequence
    if (st.phase === 'planting') {
      const n = STEPS[st.step].n;
      const interval = n === 3 ? 0.24 : 0.065;
      st.timer += dt;
      while (st.timer >= interval && st.shownCount < n) {
        st.timer -= interval;
        st.shownCount++;
        const sub = st.angles.slice(0, st.shownCount);
        st.targetAngle = calcAvg(sub);
        beep(360 + st.shownCount * 16, 0.05, 'sine', 0.05);
      }
      for (let i = 0; i < st.shownCount; i++) {
        st.growProg[i] = Math.min(1, st.growProg[i] + dt * 4.5);
      }
      if (st.shownCount >= n && st.growProg[n - 1] >= 1) {
        const avg = calcAvg(st.angles);
        st.targetAngle = avg;
        st.markBefore = avg;
        st.phase = 'planted';
        const L = getLayout();
        spawnPop(L.gaugeX, L.gaugeY - L.gaugeR - 10, '量！');
        renderUI();
        if (st.demoQueue) {
          st.timer = 0;
        }
      }
    } else if (st.phase === 'planted' && st.demoQueue && !st.replaced) {
      st.timer += dt;
      if (st.timer >= 0.45) {
        startReplace();
      }
    } else if (st.phase === 'replacing') {
      st.timer += dt;
      if (st.timer >= 0.55) {
        st.phase = 'done';
        st.demoQueue = false;
        renderUI();
      }
    }

    // Update particles & pops
    st.particles = st.particles.filter(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      return p.life > 0;
    });
    st.pops = st.pops.filter(p => {
      p.life -= dt;
      return p.life > 0;
    });

    render();
  }

  // Event bindings
  tabs.forEach(b => b.addEventListener('click', () => enterStep(Number(b.dataset.step), true), { signal: ctx.signal }));
  muteBtn.addEventListener('click', () => {
    if (ctx.audio) ctx.audio.setEnabled(!ctx.audio.enabled);
    updateMuteIcon();
  }, { signal: ctx.signal });

  plantBtn.addEventListener('click', startPlanting, { signal: ctx.signal });
  replaceBtn.addEventListener('click', startReplace, { signal: ctx.signal });
  demoBtn.addEventListener('click', runDemo, { signal: ctx.signal });
  retryBtn.addEventListener('click', () => enterStep(st.step, true), { signal: ctx.signal });
  prevBtn.addEventListener('click', () => enterStep(st.step - 1, true), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => enterStep(st.step + 1, true), { signal: ctx.signal });

  canvas.addEventListener('pointerdown', () => {
    if (st.phase === 'ready') startPlanting();
    else if (st.phase === 'planted' && !st.replaced) startReplace();
  }, { signal: ctx.signal });

  root.addEventListener('keydown', e => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (st.phase === 'ready') startPlanting();
    } else if (e.key === 'x' || e.key === 'X') {
      if (st.phase === 'planted' && !st.replaced) startReplace();
    } else if (e.key === 'r' || e.key === 'R') {
      if (st.phase !== 'guess') enterStep(st.step, true);
    }
  }, { signal: ctx.signal });

  const ro = new ResizeObserver(() => { resize(); render(); });
  ro.observe(wrap);

  // Poster mode
  if (ctx.shot === 'poster') {
    st.step = 1;
    st.guess = '改變很多';
    st.angles = [88, 84, 0];
    st.shownCount = 3;
    st.growProg = [1, 1, 1];
    st.needleAngle = 57;
    st.targetAngle = 57;
    st.markBefore = 57;
    st.phase = 'planted';
    renderUI();
  } else {
    enterStep(1, false);
  }

  updateMuteIcon();
  resize();
  render();
  ctx.onTick(tick);

  function getState() {
    const n = STEPS[st.step].n;
    const activeAngles = st.shownCount > 0 ? st.angles.slice(0, st.shownCount) : [];
    return {
      step: st.step,
      phase: st.phase,
      n,
      angles: activeAngles,
      avg: activeAngles.length ? calcAvg(activeAngles) : 0,
      replaced: st.replaced,
      diff3: st.diff3,
      diff20: st.diff20
    };
  }

  (window.__labs ||= {})['L3_enoughdata'] = {
    setStep(n) { enterStep(Number(n), true); resize(); render(); },
    setParam(k, v) {
      if (k === 'guess') selectGuess(v);
    },
    run() { runDemo(); },
    state: getState
  };

  return {
    reset() { enterStep(1, false); resize(); render(); },
    destroy() { ro.disconnect(); }
  };
}
