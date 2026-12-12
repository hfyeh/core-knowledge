export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-weak:#e6f5f7;--accent:#f2a28a;--wave:#8a5cc2;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:nowrap}.ck-ui-tabs{display:flex;gap:6px;flex-wrap:nowrap;flex:1;min-width:0}.ck-ui-tab{min-height:44px;padding:6px 10px;white-space:nowrap}.ck-ui-icon{width:44px;height:44px;min-width:44px;min-height:44px;padding:0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}@media (max-width:520px){.lab-top{gap:6px}.ck-ui-tabs{gap:4px}.ck-ui-tab{flex:1 1 0;min-width:0;padding:4px 6px;font-size:12px}}.lab-stage-wrap{position:relative;width:100%;background:var(--card);border:1px solid var(--border);border-radius:14px;overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--primary)}.lab-panels{display:grid;grid-template-columns:1fr;gap:10px}@media (min-width:560px){.lab-panels{grid-template-columns:1.35fr 1fr;align-items:stretch}}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-q{margin:0;font-size:16px;font-weight:700;line-height:1.5;color:var(--text)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{min-height:44px;flex:1 1 auto;min-width:92px}.lab-hint{margin:0;font-size:15px;line-height:1.5;color:var(--muted)}.lab-result{background:var(--primary-weak);border-radius:10px;padding:10px 12px;font-size:15px;line-height:1.55;display:flex;flex-direction:column;gap:4px}.lab-result p{margin:0}.lab-quote{color:var(--primary);font-weight:600}.lab-ops{display:flex;flex-direction:column;gap:8px}.ck-ui-op,.ck-ui-sec{min-height:44px;width:100%}.ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;margin-top:auto}.ck-ui-prev,.ck-ui-next{min-height:44px;flex:1}.lab-hidden{display:none !important}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 左邊還是右邊？</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 正前方</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 靠近還是走遠</button></div><button type=\"button\" class=\"ck-ui-icon\" data-audio-btn aria-label=\"開啟聲音\" title=\"開啟聲音\">🔇</button></div><div class=\"lab-stage-wrap\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"從頭頂往下看的房間，可用滑鼠或方向鍵移動小狗\"></canvas></div><div class=\"lab-panels\"><div class=\"lab-card lab-msg-card\"><div><p class=\"lab-q\" data-question></p><div class=\"lab-choices\" data-choices></div></div><p class=\"lab-hint\" data-hint></p><div class=\"lab-result lab-hidden\" data-result></div></div><div class=\"lab-card lab-ctrl-card\"><div class=\"lab-ops\" data-ops><button type=\"button\" class=\"ck-ui-op\" data-demo>▶ 示範</button><button type=\"button\" class=\"ck-ui-sec\" data-retry>↺ 再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const STEPS = [
    {
      id: 1,
      fullTab: '① 左邊還是右邊？',
      shortTab: '① 左右',
      question: '先猜一猜：小狗在你的左邊叫，哪隻耳朵聽到的聲音比較大？',
      choices: ['左耳', '右耳', '一樣大'],
      answer: '左耳',
      hint: '把小狗拖到左邊或右邊聽聽看，也可以按「示範」！',
      resultText: '左耳離小狗比較近，聽到的聲音比較大，大腦就知道聲音在左邊。',
      quote: '課本說：如果左耳聽到的聲音比右耳大，就表示聲音是從你的左側傳來的。'
    },
    {
      id: 2,
      fullTab: '② 正前方',
      shortTab: '② 正前方',
      question: '先猜一猜：小狗在你正前方叫，兩隻耳朵聽到的聲音會怎樣？',
      choices: ['左耳比較大', '右耳比較大', '差不多一樣大'],
      answer: '差不多一樣大',
      hint: '試著把小狗移到鼻子正前方，或按「示範」看看兩根音量條！',
      resultText: '兩耳一樣大，大腦就知道聲音在正中間。',
      quote: '課本說：你的大腦會利用來自雙耳的資訊，自動判斷出這一點。'
    },
    {
      id: 3,
      fullTab: '③ 靠近還是走遠',
      shortTab: '③ 遠近',
      question: '先猜一猜：小狗一邊叫一邊走向你，聲音會怎樣？',
      choices: ['越來越大', '越來越小', '不會變'],
      answer: '越來越大',
      hint: '按「示範」看小狗慢慢走近再走遠，也可以自己拖動小狗！',
      resultText: '小狗走近時兩耳聲音一起變大，走遠時一起變小。',
      quote: '課本說：當聲源向你靠近時，聲音會變得越來越大、越來越清晰。當聲源離你遠去時，聲音會變得越來越微弱。'
    }
  ];

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wrap = root.querySelector('.lab-stage-wrap');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabBtns = [...root.querySelectorAll('.ck-ui-tab')];
  const audioBtn = root.querySelector('[data-audio-btn]');
  const qEl = root.querySelector('[data-question]');
  const choicesEl = root.querySelector('[data-choices]');
  const hintEl = root.querySelector('[data-hint]');
  const resultEl = root.querySelector('[data-result]');
  const opsEl = root.querySelector('[data-ops]');
  const demoBtn = root.querySelector('[data-demo]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  let cssW = 600;
  let cssH = 370;
  let dpr = 1;

  // Normalized dog position in room coordinates: x in [-1, 1], y in [-1, 1]
  // Head is at (0, 0.28), facing up (-y). Left ear at (-0.16, 0.28), Right ear at (0.16, 0.28).
  const HEAD = { x: 0, y: 0.28, earOffset: 0.16 };
  const DEFAULT_DOG = [
    { x: 0.55, y: -0.35 },
    { x: -0.45, y: -0.45 },
    { x: 0.0, y: -0.82 }
  ];

  let step = 1;
  let phase = 'guess'; // 'guess' | 'play' | 'done'
  let guesses = { 1: null, 2: null, 3: null };
  let dog = { x: DEFAULT_DOG[0].x, y: DEFAULT_DOG[0].y };
  let dragging = false;
  let demo = null; // { type, t, dur, startX, startY, endX, endY, statusLabel }
  let markers = []; // { x, y, label, color }
  let waves = []; // { x, y, r, alpha }
  let pops = []; // { x, y, text, life }
  let time = 0;
  let barkTimer = 0;
  let moveAccum = 0;

  function calcAcoustics() {
    const dL = Math.hypot(dog.x - (HEAD.x - HEAD.earOffset), dog.y - HEAD.y);
    const dR = Math.hypot(dog.x - (HEAD.x + HEAD.earOffset), dog.y - HEAD.y);
    const dC = Math.hypot(dog.x - HEAD.x, dog.y - HEAD.y);
    const k = 0.52;
    const rawL = 1 / (1 + dL / k);
    const rawR = 1 / (1 + dR / k);
    const left = Math.max(0.05, Math.min(1, Number(rawL.toFixed(3))));
    const right = Math.max(0.05, Math.min(1, Number(rawR.toFixed(3))));

    const diff = Math.abs(left - right);
    const avg = (left + right) * 0.5;
    let side = 'center';
    if (diff / Math.max(0.01, avg) >= 0.045) {
      side = left > right ? 'left' : 'right';
    }

    let distance = 'mid';
    if (dC < 0.45) distance = 'near';
    else if (dC > 0.78) distance = 'far';

    return { left, right, side, distance, dC };
  }

  function addMarker(x, y, label, color) {
    const idx = markers.findIndex(m => m.label === label);
    const item = { x, y, label, color };
    if (idx >= 0) markers[idx] = item;
    else markers.push(item);
    if (markers.length > 6) markers.shift();
  }

  function spawnBark(playSound = true) {
    waves.push({ x: dog.x, y: dog.y, r: 0.04, alpha: 0.9 });
    if (!reducedMotion) {
      pops.push({ x: dog.x, y: dog.y - 0.11, text: '汪！', life: 1 });
    }
    if (playSound && ctx.audio && ctx.audio.enabled && ctx.audio.context) {
      playBarkSound();
    }
  }

  function playBarkSound() {
    const ac = ctx.audio.context;
    if (!ac) return;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const { left, right } = calcAcoustics();
    const now = ac.currentTime;

    const osc = ac.createOscillator();
    const env = ac.createGain();
    const gainL = ac.createGain();
    const gainR = ac.createGain();
    const merger = ac.createChannelMerger(2);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.05);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.18);

    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.32, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    gainL.gain.setValueAtTime(left, now);
    gainR.gain.setValueAtTime(right, now);

    osc.connect(env);
    env.connect(gainL);
    env.connect(gainR);
    gainL.connect(merger, 0, 0);
    gainR.connect(merger, 0, 1);
    merger.connect(ac.destination);

    osc.start(now);
    osc.stop(now + 0.21);
  }

  function syncAudioBtn() {
    const on = !!(ctx.audio && ctx.audio.enabled);
    const label = on ? '關閉聲音' : '開啟聲音';
    audioBtn.textContent = on ? '🔊' : '🔇';
    audioBtn.setAttribute('aria-label', label);
    audioBtn.setAttribute('title', label);
    audioBtn.setAttribute('aria-pressed', String(on));
  }

  function toggleAudio() {
    if (!ctx.audio) return;
    ctx.audio.setEnabled(!ctx.audio.enabled);
    syncAudioBtn();
    if (ctx.audio.enabled) spawnBark(true);
  }

  function syncTabLabels() {
    const narrow = cssW <= 500 || (root.firstElementChild && root.firstElementChild.getBoundingClientRect().width <= 520);
    tabBtns.forEach(b => {
      const idx = Number(b.dataset.step) - 1;
      const cfg = STEPS[idx];
      if (cfg) b.textContent = narrow ? cfg.shortTab : cfg.fullTab;
    });
  }

  function updateUI() {
    const cfg = STEPS[step - 1];
    syncTabLabels();
    tabBtns.forEach(b => {
      const active = Number(b.dataset.step) === step;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });

    qEl.textContent = cfg.question;
    choicesEl.innerHTML = '';
    cfg.choices.forEach(c => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice';
      if (guesses[step] === c) btn.classList.add('is-selected');
      btn.textContent = c;
      btn.addEventListener('click', () => onGuess(c), { signal: ctx.signal });
      choicesEl.appendChild(btn);
    });

    if (phase === 'guess') {
      opsEl.classList.add('lab-hidden');
      hintEl.textContent = '請先點選一個答案，再開始操作或看示範！';
      resultEl.classList.add('lab-hidden');
    } else {
      opsEl.classList.remove('lab-hidden');
      demoBtn.classList.toggle('is-on', !!demo);
      demoBtn.disabled = !!demo;
      hintEl.textContent = cfg.hint;

      if (phase === 'done') {
        const picked = guesses[step];
        const prefix = picked === cfg.answer
          ? `你猜「${picked}」，猜對了！`
          : `你猜「${picked}」，實際上會是「${cfg.answer}」。`;
        resultEl.innerHTML = `<p>${prefix}${cfg.resultText}</p><p class="lab-quote">${cfg.quote}</p>`;
        resultEl.classList.remove('lab-hidden');
      } else {
        resultEl.classList.add('lab-hidden');
      }
    }

    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;
  }

  function onGuess(choice) {
    guesses[step] = choice;
    if (phase === 'guess') {
      phase = 'play';
      spawnBark(true);
    } else if (phase === 'done') {
      updateUI();
      return;
    }
    updateUI();
  }

  function startDemo() {
    if (phase === 'guess') {
      guesses[step] = STEPS[step - 1].answer;
      phase = 'play';
    }
    dragging = false;
    if (step === 1) {
      demo = {
        type: 'move',
        t: 0,
        dur: 1.1,
        startX: dog.x,
        startY: dog.y,
        endX: -0.68,
        endY: 0.28,
        statusLabel: ''
      };
    } else if (step === 2) {
      demo = {
        type: 'move',
        t: 0,
        dur: 1.1,
        startX: dog.x,
        startY: dog.y,
        endX: 0.0,
        endY: -0.45,
        statusLabel: ''
      };
    } else {
      dog.x = 0.0;
      dog.y = -0.82;
      demo = {
        type: 'approach',
        t: 0,
        dur: 6.0,
        statusLabel: '靠近中 → 聲音變大'
      };
    }
    spawnBark(true);
    updateUI();
  }

  function finishAction(source) {
    if (step === 1) {
      const { side } = calcAcoustics();
      if (side === 'left') {
        addMarker(dog.x, dog.y, '① 左邊', '#8a5cc2');
        phase = 'done';
      } else if (side === 'right') {
        addMarker(dog.x, dog.y, '① 右邊', '#2b7a85');
      }
    } else if (step === 2) {
      const { side } = calcAcoustics();
      if (side === 'center' && dog.y < HEAD.y) {
        addMarker(dog.x, dog.y, '② 正前方', '#1f555c');
        phase = 'done';
      }
    } else if (step === 3) {
      if (source === 'demo') {
        phase = 'done';
      } else {
        const { distance } = calcAcoustics();
        if (distance === 'near') addMarker(dog.x, dog.y, '③ 很近', '#d96b43');
        if (distance === 'far') addMarker(dog.x, dog.y, '③ 很遠', '#5e7376');
        if (markers.some(m => m.label === '③ 很近') && markers.some(m => m.label === '③ 很遠')) {
          phase = 'done';
        }
      }
    }
    updateUI();
  }

  function setStep(n) {
    const nextStep = Math.max(1, Math.min(3, Number(n) || 1));
    step = nextStep;
    demo = null;
    dragging = false;
    dog = { x: DEFAULT_DOG[step - 1].x, y: DEFAULT_DOG[step - 1].y };
    phase = guesses[step] ? 'play' : 'guess';
    updateUI();
  }

  function retryStep() {
    demo = null;
    dragging = false;
    guesses[step] = null;
    dog = { x: DEFAULT_DOG[step - 1].x, y: DEFAULT_DOG[step - 1].y };
    phase = 'guess';
    updateUI();
  }

  function reset() {
    guesses = { 1: null, 2: null, 3: null };
    markers = [];
    waves = [];
    pops = [];
    demo = null;
    dragging = false;
    step = 1;
    phase = 'guess';
    dog = { x: DEFAULT_DOG[0].x, y: DEFAULT_DOG[0].y };
    if (ctx.audio && ctx.audio.enabled) {
      ctx.audio.setEnabled(false);
    }
    syncAudioBtn();
    updateUI();
  }

  function destroy() {
    demo = null;
    dragging = false;
    if (ctx.audio && ctx.audio.enabled) {
      ctx.audio.setEnabled(false);
    }
  }

  // Layout geometry helper: narrow (<=500px canvas / <=520px container) puts horizontal bars below full-width room
  function getLayout() {
    const labEl = root.firstElementChild;
    const hostW = labEl ? labEl.getBoundingClientRect().width : cssW;
    const stacked = hostW <= 520 || cssW <= 496;
    const pad = stacked ? 10 : 14;
    if (stacked) {
      const barH = 92;
      const roomX = pad;
      const roomY = pad;
      const roomW = cssW - pad * 2;
      const roomH = cssH - pad * 3 - barH;
      const barX = pad;
      const barY = roomY + roomH + pad;
      const barW = roomW;
      return { stacked: true, compact: true, pad, roomX, roomY, roomW, roomH, barX, barY, barW, barH };
    }
    const barPanelW = 156;
    const roomX = pad;
    const roomY = pad;
    const roomW = cssW - pad * 3 - barPanelW;
    const roomH = cssH - pad * 2;
    const barX = roomX + roomW + pad;
    const barY = roomY;
    return { stacked: false, compact: false, pad, roomX, roomY, roomW, roomH, barX, barY, barW: barPanelW, barH: roomH };
  }

  function normToPx(nx, ny, L) {
    const cx = L.roomX + L.roomW * 0.5;
    const cy = L.roomY + L.roomH * 0.56;
    const rx = L.roomW * 0.43;
    const ry = L.roomH * 0.39;
    return { x: cx + nx * rx, y: cy + ny * ry };
  }

  function pxToNorm(px, py, L) {
    const cx = L.roomX + L.roomW * 0.5;
    const cy = L.roomY + L.roomH * 0.56;
    const rx = Math.max(40, L.roomW * 0.43);
    const ry = Math.max(40, L.roomH * 0.39);
    let nx = Math.max(-0.95, Math.min(0.95, (px - cx) / rx));
    let ny = Math.max(-0.86, Math.min(0.86, (py - cy) / ry));
    // Keep outside kid's head + "前方" label radius
    const dx = nx - HEAD.x;
    const dy = ny - HEAD.y;
    const dist = Math.hypot(dx, dy);
    const minR = 0.38;
    if (dist < minR) {
      const ang = dist < 0.001 ? -Math.PI / 2 : Math.atan2(dy, dx);
      nx = HEAD.x + Math.cos(ang) * minR;
      ny = HEAD.y + Math.sin(ang) * minR;
    }
    return { x: nx, y: ny };
  }

  function roundRect(ctx2d, x, y, w, h, r) {
    const rad = Math.min(r, w * 0.5, h * 0.5);
    ctx2d.beginPath();
    ctx2d.moveTo(x + rad, y);
    ctx2d.arcTo(x + w, y, x + w, y + h, rad);
    ctx2d.arcTo(x + w, y + h, x, y + h, rad);
    ctx2d.arcTo(x, y + h, x, y, rad);
    ctx2d.arcTo(x, y, x + w, y, rad);
    ctx2d.closePath();
  }

  function drawScene() {
    const L = getLayout();
    const ac = calcAcoustics();
    g.clearRect(0, 0, cssW, cssH);

    // Outer subtle backdrop
    g.fillStyle = '#eef6f7';
    g.fillRect(0, 0, cssW, cssH);

    // Room floor (warm wooden planks)
    g.save();
    roundRect(g, L.roomX, L.roomY, L.roomW, L.roomH, 14);
    g.clip();

    const floorGrad = g.createLinearGradient(L.roomX, L.roomY, L.roomX, L.roomY + L.roomH);
    floorGrad.addColorStop(0, '#f9efe2');
    floorGrad.addColorStop(1, '#edd9be');
    g.fillStyle = floorGrad;
    g.fillRect(L.roomX, L.roomY, L.roomW, L.roomH);

    // Wood plank lines
    g.strokeStyle = 'rgba(176, 138, 96, 0.22)';
    g.lineWidth = 1;
    const plankH = 26;
    for (let y = L.roomY + plankH; y < L.roomY + L.roomH; y += plankH) {
      g.beginPath();
      g.moveTo(L.roomX, y);
      g.lineTo(L.roomX + L.roomW, y);
      g.stroke();
    }

    // Top window light glow & windowsill
    g.fillStyle = '#cdeaf2';
    g.fillRect(L.roomX + L.roomW * 0.26, L.roomY, L.roomW * 0.48, 8);
    const sunPulse = reducedMotion ? 0.14 : 0.12 + 0.03 * Math.sin(time * 1.4);
    const sunGrad = g.createLinearGradient(0, L.roomY, 0, L.roomY + L.roomH * 0.65);
    sunGrad.addColorStop(0, `rgba(255, 252, 224, ${sunPulse + 0.12})`);
    sunGrad.addColorStop(1, 'rgba(255, 252, 224, 0)');
    g.fillStyle = sunGrad;
    g.beginPath();
    g.moveTo(L.roomX + L.roomW * 0.26, L.roomY + 8);
    g.lineTo(L.roomX + L.roomW * 0.74, L.roomY + 8);
    g.lineTo(L.roomX + L.roomW * 0.88, L.roomY + L.roomH * 0.68);
    g.lineTo(L.roomX + L.roomW * 0.12, L.roomY + L.roomH * 0.68);
    g.closePath();
    g.fill();

    // Potted plant in bottom-left corner
    const plantX = L.roomX + 20;
    const plantY = L.roomY + L.roomH - 20;
    g.fillStyle = '#d47c59';
    g.beginPath();
    g.arc(plantX, plantY, 11, 0, Math.PI * 2);
    g.fill();
    const sway = reducedMotion ? 0 : Math.sin(time * 1.8) * 1.5;
    g.fillStyle = '#5a9e6f';
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 + sway * 0.04;
      g.beginPath();
      g.ellipse(plantX + Math.cos(a) * 8, plantY + Math.sin(a) * 8, 7, 3.5, a, 0, Math.PI * 2);
      g.fill();
    }

    // Soft round rug in center
    const headPx = normToPx(HEAD.x, HEAD.y, L);
    const rugR = Math.min(L.roomW, L.roomH) * 0.28;
    g.fillStyle = 'rgba(255, 255, 255, 0.58)';
    g.beginPath();
    g.arc(headPx.x, headPx.y, rugR, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(31, 85, 92, 0.16)';
    g.lineWidth = 2;
    g.setLineDash([5, 5]);
    g.stroke();
    g.setLineDash([]);

    // Dashed target circles only (no overlapping text labels inside room)
    markers.forEach(m => {
      const mp = normToPx(m.x, m.y, L);
      g.save();
      g.strokeStyle = m.color;
      g.lineWidth = 2;
      g.setLineDash([4, 3]);
      g.beginPath();
      g.arc(mp.x, mp.y, 16, 0, Math.PI * 2);
      g.stroke();
      g.setLineDash([]);
      g.restore();
    });

    // Sound waves (#8a5cc2)
    const dogPx = normToPx(dog.x, dog.y, L);
    const scalePx = Math.min(L.roomW, L.roomH) * 0.42;
    waves.forEach(w => {
      const wp = normToPx(w.x, w.y, L);
      g.save();
      g.strokeStyle = `rgba(138, 92, 194, ${w.alpha.toFixed(2)})`;
      g.lineWidth = 2.5;
      g.beginPath();
      g.arc(wp.x, wp.y, w.r * scalePx, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    });

    // Kid's head (top-down view, nose pointing UP)
    drawKidHead(g, headPx.x, headPx.y, ac, L.compact);

    // Puppy (draggable sound source)
    drawPuppy(g, dogPx.x, dogPx.y, L.compact);

    // Bark popups ("汪！")
    pops.forEach(p => {
      const pp = normToPx(p.x, p.y, L);
      g.save();
      const s = 0.85 + (1 - p.life) * 0.35;
      g.translate(pp.x, pp.y - (1 - p.life) * 14);
      g.scale(s, s);
      g.globalAlpha = Math.max(0, p.life);
      g.font = 'bold 16px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillStyle = '#8a5cc2';
      g.fillText(p.text, 0, 0);
      g.restore();
    });

    // Brain thought bubble at top of room
    drawBrainBubble(g, L, headPx, dogPx, ac);

    // Step 3 demo motion banner
    if (demo && demo.statusLabel) {
      g.save();
      g.font = 'bold 15px system-ui, "Noto Sans TC", sans-serif';
      const tw = g.measureText(demo.statusLabel).width;
      const bx = L.roomX + (L.roomW - tw - 20) * 0.5;
      const by = L.roomY + L.roomH - 36;
      roundRect(g, bx, by, tw + 20, 28, 14);
      g.fillStyle = '#1f555c';
      g.fill();
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(demo.statusLabel, bx + (tw + 20) * 0.5, by + 14);
      g.restore();
    }

    g.restore();

    // Room border
    roundRect(g, L.roomX, L.roomY, L.roomW, L.roomH, 14);
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    g.stroke();

    // Volume bars (right side on wide screens, horizontal below room on <= 520px)
    drawVolumeBars(g, L, ac);
  }

  function drawKidHead(ctx2d, x, y, ac, compact) {
    const r = compact ? 23 : 28;
    ctx2d.save();

    // Soft shadow
    ctx2d.fillStyle = 'rgba(31, 52, 54, 0.12)';
    ctx2d.beginPath();
    ctx2d.arc(x, y + 4, r + 2, 0, Math.PI * 2);
    ctx2d.fill();

    // Ears (left & right) with sound ripple highlight
    const earR = compact ? 6.5 : 8.5;
    const earX = r + 3;
    [
      { side: -1, vol: ac.left, label: '左耳' },
      { side: 1, vol: ac.right, label: '右耳' }
    ].forEach(e => {
      const ex = x + e.side * earX;
      ctx2d.fillStyle = `rgba(138, 92, 194, ${(e.vol * 0.35).toFixed(2)})`;
      ctx2d.beginPath();
      ctx2d.arc(ex, y, earR + 3 + e.vol * 7, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = '#f6c59f';
      ctx2d.strokeStyle = '#c88c63';
      ctx2d.lineWidth = 1.5;
      ctx2d.beginPath();
      ctx2d.arc(ex, y, earR, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.stroke();

      // Ear label
      ctx2d.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
      ctx2d.fillStyle = '#1f3436';
      ctx2d.textAlign = e.side < 0 ? 'right' : 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(e.label, ex + e.side * (earR + 4), y + 16);
    });

    // Nose pointing UP (facing forward)
    ctx2d.fillStyle = '#f6c59f';
    ctx2d.strokeStyle = '#c88c63';
    ctx2d.lineWidth = 1.5;
    ctx2d.beginPath();
    ctx2d.moveTo(x - 6, y - r + 3);
    ctx2d.quadraticCurveTo(x, y - r - 9, x + 6, y - r + 3);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.stroke();

    // Head circle (hair top-down)
    const hairGrad = ctx2d.createRadialGradient(x - 6, y - 6, 4, x, y, r);
    hairGrad.addColorStop(0, '#5a3d2b');
    hairGrad.addColorStop(1, '#332015');
    ctx2d.fillStyle = hairGrad;
    ctx2d.beginPath();
    ctx2d.arc(x, y, r, 0, Math.PI * 2);
    ctx2d.fill();

    // Hair crown highlight
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(x + 2, y + 3, r * 0.42, 0.2, Math.PI * 1.3);
    ctx2d.stroke();

    // "前方" snug right above nose tip so it never collides with the puppy above
    ctx2d.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    ctx2d.fillStyle = '#1f555c';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText('前方', x, y - r - 8);

    ctx2d.restore();
  }

  function drawPuppy(ctx2d, x, y, compact) {
    const s = compact ? 0.86 : 1;
    ctx2d.save();
    ctx2d.translate(x, y);
    ctx2d.scale(s, s);

    // Drag halo if interactive
    if (phase !== 'guess') {
      ctx2d.fillStyle = dragging ? 'rgba(138, 92, 194, 0.22)' : 'rgba(138, 92, 194, 0.11)';
      ctx2d.beginPath();
      ctx2d.arc(0, 0, 25, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Shadow
    ctx2d.fillStyle = 'rgba(31, 52, 54, 0.16)';
    ctx2d.beginPath();
    ctx2d.ellipse(0, 14, 15, 7, 0, 0, Math.PI * 2);
    ctx2d.fill();

    // Wagging tail
    const wag = reducedMotion ? 0.2 : Math.sin(time * 11) * 0.45;
    ctx2d.save();
    ctx2d.translate(10, 8);
    ctx2d.rotate(wag);
    ctx2d.strokeStyle = '#c48347';
    ctx2d.lineWidth = 5;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(0, 0);
    ctx2d.quadraticCurveTo(9, -4, 11, -11);
    ctx2d.stroke();
    ctx2d.restore();

    // Body
    const bodyGrad = ctx2d.createRadialGradient(-3, 2, 2, 0, 5, 16);
    bodyGrad.addColorStop(0, '#f4be7e');
    bodyGrad.addColorStop(1, '#c98542');
    ctx2d.fillStyle = bodyGrad;
    ctx2d.beginPath();
    ctx2d.ellipse(0, 6, 13, 10, 0, 0, Math.PI * 2);
    ctx2d.fill();

    // Collar
    ctx2d.strokeStyle = '#8a5cc2';
    ctx2d.lineWidth = 3.5;
    ctx2d.beginPath();
    ctx2d.arc(0, -2, 10, 0.2, Math.PI - 0.2);
    ctx2d.stroke();

    // Floppy ears
    ctx2d.fillStyle = '#8f5526';
    ctx2d.beginPath();
    ctx2d.ellipse(-12, -6, 4.5, 8, 0.35, 0, Math.PI * 2);
    ctx2d.ellipse(12, -6, 4.5, 8, -0.35, 0, Math.PI * 2);
    ctx2d.fill();

    // Head
    const headGrad = ctx2d.createRadialGradient(-3, -10, 2, 0, -8, 13);
    headGrad.addColorStop(0, '#f8cb92');
    headGrad.addColorStop(1, '#d48f49');
    ctx2d.fillStyle = headGrad;
    ctx2d.beginPath();
    ctx2d.arc(0, -8, 11.5, 0, Math.PI * 2);
    ctx2d.fill();

    // Eyes & nose
    ctx2d.fillStyle = '#1f3436';
    ctx2d.beginPath();
    ctx2d.arc(-4, -9, 1.8, 0, Math.PI * 2);
    ctx2d.arc(4, -9, 1.8, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.arc(0, -5, 2.3, 0, Math.PI * 2);
    ctx2d.fill();

    // Puppy name cleanly below puppy body
    ctx2d.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    ctx2d.fillStyle = '#1f3436';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('小狗', 0, 19);

    ctx2d.restore();
  }

  function drawBrainBubble(ctx2d, L, headPx, dogPx, ac) {
    const sideText =
      ac.side === 'left'
        ? '聲音在左邊'
        : ac.side === 'right'
        ? '聲音在右邊'
        : '聲音在正前方或正後方';
    const distText =
      ac.distance === 'near' ? '很近' : ac.distance === 'far' ? '很遠' : '中等';

    const bw = Math.min(L.roomW - 16, L.compact ? 236 : 260);
    const bh = 50;
    const bx = L.roomX + (L.roomW - bw) * 0.5;
    const by = L.roomY + 10;

    ctx2d.save();
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx2d.strokeStyle = '#1f555c';
    ctx2d.lineWidth = 1.8;
    roundRect(ctx2d, bx, by, bw, bh, 14);
    ctx2d.fill();
    ctx2d.stroke();

    // Thought dots leading from head to bubble
    const midX = L.roomX + L.roomW * 0.5;
    ctx2d.fillStyle = '#ffffff';
    ctx2d.beginPath();
    ctx2d.arc(midX, by + bh + 5, 3.5, 0, Math.PI * 2);
    ctx2d.arc(midX, by + bh + 13, 2.2, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.stroke();

    // Direction arrow circle on left of bubble
    const ax = bx + 24;
    const ay = by + bh * 0.5;
    ctx2d.fillStyle = '#e6f5f7';
    ctx2d.beginPath();
    ctx2d.arc(ax, ay, 15, 0, Math.PI * 2);
    ctx2d.fill();

    const ang = Math.atan2(dogPx.y - headPx.y, dogPx.x - headPx.x);
    ctx2d.save();
    ctx2d.translate(ax, ay);
    ctx2d.rotate(ang);
    ctx2d.strokeStyle = '#8a5cc2';
    ctx2d.fillStyle = '#8a5cc2';
    ctx2d.lineWidth = 2.8;
    ctx2d.beginPath();
    ctx2d.moveTo(-9, 0);
    ctx2d.lineTo(8, 0);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(11, 0);
    ctx2d.lineTo(4, -5);
    ctx2d.lineTo(4, 5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.restore();

    // Brain judgment text
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#1f3436';
    ctx2d.font = `bold ${L.compact ? 14 : 15}px system-ui, "Noto Sans TC", sans-serif`;
    ctx2d.fillText(sideText, bx + 45, by + 18);

    ctx2d.fillStyle = '#5e7376';
    ctx2d.font = '14px system-ui, "Noto Sans TC", sans-serif';
    ctx2d.fillText(`距離：${distText}`, bx + 45, by + 36);

    ctx2d.restore();
  }

  function drawVolumeBars(ctx2d, L, ac) {
    const x = L.barX;
    const y = L.barY;
    const w = L.barW;
    const h = L.barH;

    ctx2d.save();
    roundRect(ctx2d, x, y, w, h, 14);
    ctx2d.fillStyle = '#ffffff';
    ctx2d.fill();
    ctx2d.strokeStyle = '#d7e6e8';
    ctx2d.lineWidth = 1.5;
    ctx2d.stroke();

    if (L.stacked) {
      // Narrow screen (<= 520px): two horizontal bars below the room
      const rows = [
        { label: '左耳聽到的', val: ac.left, color: '#8a5cc2', ry: y + 26 },
        { label: '右耳聽到的', val: ac.right, color: '#1f555c', ry: y + 62 }
      ];
      const labelW = 86;
      const trackX = x + labelW + 12;
      const trackW = Math.max(80, w - labelW - 24);
      const barHeight = 20;

      rows.forEach(r => {
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillStyle = '#1f3436';
        ctx2d.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
        ctx2d.fillText(r.label, x + 12, r.ry);

        const ty = r.ry - barHeight * 0.5;
        roundRect(ctx2d, trackX, ty, trackW, barHeight, 10);
        ctx2d.fillStyle = '#f0f5f6';
        ctx2d.fill();
        ctx2d.strokeStyle = '#d7e6e8';
        ctx2d.lineWidth = 1;
        ctx2d.stroke();

        const fillW = Math.max(12, trackW * r.val);
        roundRect(ctx2d, trackX, ty, fillW, barHeight, 10);
        ctx2d.fillStyle = r.color;
        ctx2d.fill();
      });

      ctx2d.restore();
      return;
    }

    // Wide screen: vertical bars on the right side
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#1f3436';
    ctx2d.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    ctx2d.fillText('耳朵聽到的', x + w * 0.5, y + 22);

    const colW = w * 0.5;
    const trackTop = y + 40;
    const trackH = Math.max(70, h - 92);
    const barWidth = 28;

    const bars = [
      { short: '左耳', val: ac.left, cx: x + colW * 0.52, color: '#8a5cc2' },
      { short: '右耳', val: ac.right, cx: x + colW * 1.48, color: '#1f555c' }
    ];

    bars.forEach(b => {
      const bx = b.cx - barWidth * 0.5;
      roundRect(ctx2d, bx, trackTop, barWidth, trackH, 10);
      ctx2d.fillStyle = '#f0f5f6';
      ctx2d.fill();
      ctx2d.strokeStyle = '#d7e6e8';
      ctx2d.lineWidth = 1;
      ctx2d.stroke();

      const fillH = Math.max(10, trackH * b.val);
      const fy = trackTop + trackH - fillH;
      roundRect(ctx2d, bx, fy, barWidth, fillH, 10);
      ctx2d.fillStyle = b.color;
      ctx2d.fill();

      ctx2d.fillStyle = '#1f3436';
      ctx2d.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
      ctx2d.fillText(b.short, b.cx, trackTop + trackH + 18);
      ctx2d.fillStyle = '#5e7376';
      ctx2d.font = '14px system-ui, "Noto Sans TC", sans-serif';
      ctx2d.fillText('聽到的', b.cx, trackTop + trackH + 36);
    });

    ctx2d.restore();
  }

  function resize() {
    const rect = wrap.getBoundingClientRect();
    cssW = Math.max(290, Math.round(rect.width || 600));
    const labEl = root.firstElementChild;
    const hostW = labEl ? labEl.getBoundingClientRect().width : cssW;
    const stacked = hostW <= 520 || cssW <= 496;
    if (stacked) {
      const roomH = Math.max(235, Math.min(340, Math.round(cssW * 0.74)));
      cssH = roomH + 122;
    } else {
      cssH = Math.max(260, Math.min(460, Math.round(cssW * 0.60)));
    }
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = `${cssH}px`;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    syncTabLabels();
    drawScene();
  }

  // Pointer interactions
  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  canvas.addEventListener('pointerdown', e => {
    if (phase === 'guess') return;
    const p = getCanvasPos(e);
    const L = getLayout();
    if (p.x < L.roomX || p.x > L.roomX + L.roomW || p.y < L.roomY || p.y > L.roomY + L.roomH) return;
    demo = null;
    dragging = true;
    canvas.setPointerCapture(e.pointerId);
    const n = pxToNorm(p.x, p.y, L);
    dog.x = n.x;
    dog.y = n.y;
    spawnBark(true);
    updateUI();
    drawScene();
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', e => {
    if (!dragging || phase === 'guess') return;
    const p = getCanvasPos(e);
    const L = getLayout();
    const prevX = dog.x;
    const prevY = dog.y;
    const n = pxToNorm(p.x, p.y, L);
    dog.x = n.x;
    dog.y = n.y;
    moveAccum += Math.hypot(dog.x - prevX, dog.y - prevY);
    if (moveAccum > 0.28) {
      moveAccum = 0;
      spawnBark(true);
    }
    drawScene();
  }, { signal: ctx.signal });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    if (e && canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    finishAction('drag');
    drawScene();
  }
  canvas.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  // Keyboard shortcuts: Arrow keys, Space (demo), M (mute), R (reset)
  root.addEventListener('keydown', e => {
    if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      toggleAudio();
      return;
    }
    if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      reset();
      drawScene();
      return;
    }
    if (e.key === ' ') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      e.preventDefault();
      if (phase !== 'guess') startDemo();
      return;
    }
    const dirs = {
      ArrowLeft: [-0.08, 0],
      ArrowRight: [0.08, 0],
      ArrowUp: [0, -0.08],
      ArrowDown: [0, 0.08]
    };
    if (dirs[e.key]) {
      e.preventDefault();
      if (phase === 'guess') return;
      demo = null;
      const [dx, dy] = dirs[e.key];
      const L = getLayout();
      const curPx = normToPx(dog.x, dog.y, L);
      const nextN = pxToNorm(curPx.x + dx * L.roomW * 0.43, curPx.y + dy * L.roomH * 0.39, L);
      dog.x = nextN.x;
      dog.y = nextN.y;
      spawnBark(true);
      finishAction('key');
      drawScene();
    }
  }, { signal: ctx.signal });

  // Button listeners
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      setStep(Number(btn.dataset.step));
      drawScene();
    }, { signal: ctx.signal });
  });
  audioBtn.addEventListener('click', toggleAudio, { signal: ctx.signal });
  demoBtn.addEventListener('click', startDemo, { signal: ctx.signal });
  retryBtn.addEventListener('click', () => {
    retryStep();
    drawScene();
  }, { signal: ctx.signal });
  prevBtn.addEventListener('click', () => {
    setStep(step - 1);
    drawScene();
  }, { signal: ctx.signal });
  nextBtn.addEventListener('click', () => {
    setStep(step + 1);
    drawScene();
  }, { signal: ctx.signal });

  // ResizeObserver
  const ro = new ResizeObserver(() => resize());
  ro.observe(wrap);
  if (root.firstElementChild) ro.observe(root.firstElementChild);
  ctx.signal.addEventListener('abort', () => ro.disconnect(), { once: true });

  // Main animation tick
  ctx.onTick(dtMs => {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    time += dt;

    // Demo animation
    if (demo) {
      demo.t += dt;
      const p = Math.min(1, demo.t / demo.dur);
      if (demo.type === 'move') {
        const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        dog.x = demo.startX + (demo.endX - demo.startX) * ease;
        dog.y = demo.startY + (demo.endY - demo.startY) * ease;
      } else if (demo.type === 'approach') {
        if (p <= 0.5) {
          const u = p * 2;
          dog.x = 0.0;
          dog.y = -0.82 + (-0.16 - (-0.82)) * u;
          demo.statusLabel = '靠近中 → 聲音變大';
        } else {
          const u = (p - 0.5) * 2;
          dog.x = 0.0;
          dog.y = -0.16 + (-0.82 - (-0.16)) * u;
          demo.statusLabel = '走遠中 → 聲音變小';
        }
      }

      if (p >= 1) {
        demo = null;
        spawnBark(true);
        finishAction('demo');
      }
    }

    // Periodic bark wave & sound when active
    if (phase !== 'guess') {
      barkTimer += dt;
      const interval = demo && demo.type === 'approach' ? 0.65 : 1.05;
      if (barkTimer >= interval) {
        barkTimer = 0;
        spawnBark(true);
      }
    }

    // Update waves & popups
    for (let i = waves.length - 1; i >= 0; i--) {
      waves[i].r += dt * 0.55;
      waves[i].alpha -= dt * 0.62;
      if (waves[i].alpha <= 0) waves.splice(i, 1);
    }
    for (let i = pops.length - 1; i >= 0; i--) {
      pops[i].life -= dt * 1.35;
      if (pops[i].life <= 0) pops.splice(i, 1);
    }

    drawScene();
  });

  // Poster shot support
  if (ctx.shot === 'poster') {
    step = 1;
    guesses[1] = '左耳';
    phase = 'done';
    dog = { x: -0.66, y: 0.28 };
    addMarker(-0.66, 0.28, '① 左邊', '#8a5cc2');
    waves = [
      { x: -0.66, y: 0.28, r: 0.14, alpha: 0.85 },
      { x: -0.66, y: 0.28, r: 0.30, alpha: 0.55 },
      { x: -0.66, y: 0.28, r: 0.46, alpha: 0.28 }
    ];
    pops = [{ x: -0.66, y: 0.17, text: '汪！', life: 0.95 }];
  }

  syncAudioBtn();
  updateUI();
  resize();

  // Test hook
  (window.__labs ||= {})['L1_ears'] = {
    setStep(n) {
      setStep(n);
      drawScene();
    },
    setParam(key, value) {
      if (key === 'dog' && value && typeof value.x === 'number' && typeof value.y === 'number') {
        dog.x = Math.max(-0.95, Math.min(0.95, value.x));
        dog.y = Math.max(-0.86, Math.min(0.86, value.y));
      } else if (key === 'x' && typeof value === 'number') {
        dog.x = Math.max(-0.95, Math.min(0.95, value));
      } else if (key === 'y' && typeof value === 'number') {
        dog.y = Math.max(-0.86, Math.min(0.86, value));
      } else if (key === 'phase' && typeof value === 'string') {
        phase = value;
        updateUI();
      } else if (key === 'audio' && ctx.audio) {
        ctx.audio.setEnabled(!!value);
        syncAudioBtn();
      }
      drawScene();
    },
    run() {
      startDemo();
      drawScene();
    },
    state() {
      const { left, right, side, distance } = calcAcoustics();
      return {
        step,
        phase,
        dog: { x: Number(dog.x.toFixed(3)), y: Number(dog.y.toFixed(3)) },
        left,
        right,
        side,
        distance
      };
    }
  };

  return { reset, destroy };
}
