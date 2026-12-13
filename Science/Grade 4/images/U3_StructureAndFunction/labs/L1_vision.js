export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab .topbar{display:flex;align-items:center;justify-content:space-between;gap:8px}.lab .ck-ui-tabs{display:flex;flex:1;min-width:0;gap:6px}.lab .ck-ui-tab{flex:1;min-width:0;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab .stage-wrap{width:100%;background:var(--card);border:1px solid var(--border);border-radius:14px;overflow:hidden;position:relative}.lab canvas{display:block;width:100%;touch-action:none;outline:none}.lab .below-grid{display:grid;grid-template-columns:1.35fr 1fr;gap:10px;align-items:stretch}.lab .card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;justify-content:center;gap:8px}.lab .prompt-title{font-size:16px;font-weight:700;line-height:1.45;margin:0}.lab .prompt-sub{font-size:15px;line-height:1.5;margin:0}.lab .quote-box{background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;padding:8px 10px;font-size:14px;line-height:1.45;margin:0}.lab .choices-row{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-choice{flex:1 1 130px;min-height:44px;white-space:nowrap}.lab .ctrl-group{display:flex;flex-direction:column;gap:8px}.lab .op-row{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op{flex:1 1 115px;min-height:44px;white-space:nowrap}.lab .ck-ui-sec{width:100%;min-height:44px;white-space:nowrap}.lab .wait-hint{font-size:14px;color:var(--muted);margin:0;text-align:center}.lab .ck-ui-nav{display:flex;justify-content:flex-end;align-items:center;gap:8px;width:100%}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;white-space:nowrap}@media (max-width:559px){.lab{padding:8px;gap:8px}.lab .below-grid{grid-template-columns:1fr}.lab .ctrl-card.is-empty{display:none}}@media (max-width:520px){.lab .ck-ui-tabs{gap:4px}.lab .ck-ui-tab{font-size:12px}}";
export const html = "<div class=\"lab\"><div class=\"topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\">① 兔子</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\">② 貓頭鷹</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\">③ 比一比</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"stage-wrap\"><canvas tabindex=\"0\" aria-label=\"動物眼睛位置與視野互動場景，可用滑鼠拖拉眼睛或按左右方向鍵調整\"></canvas></div><div class=\"below-grid\"><div class=\"card msg-card\" data-msg></div><div class=\"card ctrl-card\" data-ctrl></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const stageWrap = root.querySelector('.stage-wrap');
  const canvas = root.querySelector('canvas');
  const g = canvas.getContext('2d');
  const msgEl = root.querySelector('[data-msg]');
  const ctrlEl = root.querySelector('[data-ctrl]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HALF_FOV = 85; // 170 deg per eye

  // Fixed-seed 8 objects (angles in degrees from straight up = 0, radius fraction)
  const ITEMS = [
    { id: 'f1', kind: 'fox', deg: -132, r: 0.72 },
    { id: 'f2', kind: 'fox', deg: -48, r: 0.67 },
    { id: 'f3', kind: 'fox', deg: 52, r: 0.69 },
    { id: 'f4', kind: 'fox', deg: 136, r: 0.72 },
    { id: 'c1', kind: 'carrot', deg: -92, r: 0.65 },
    { id: 'c2', kind: 'carrot', deg: -16, r: 0.63 },
    { id: 'c3', kind: 'carrot', deg: 22, r: 0.65 },
    { id: 'c4', kind: 'carrot', deg: 96, r: 0.67 }
  ];

  const TUFTS = [
    { x: 0.12, y: 0.18, s: 1.0, p: 0.3 },
    { x: 0.86, y: 0.24, s: 0.9, p: 1.4 },
    { x: 0.16, y: 0.80, s: 1.1, p: 2.2 },
    { x: 0.84, y: 0.78, s: 0.95, p: 3.1 },
    { x: 0.28, y: 0.44, s: 0.8, p: 0.9 },
    { x: 0.74, y: 0.50, s: 0.85, p: 2.7 }
  ];

  const STEPS = {
    1: {
      animal: 'rabbit',
      defaultAngle: 85,
      question: '兔子的眼睛長在兩側，牠看得到幾隻狐狸？',
      choices: [
        { id: 'all', label: '🦊 全部都看得到', correct: true },
        { id: 'front', label: '👀 只看得到前面的', correct: false }
      ],
      playHint: '拖拉兔子的眼睛，或按「眼睛在兩側」「眼睛在前面」試試看！',
      resultCorrect: '猜對了！幾乎每隻狐狸都看得到。',
      resultWrong: '再看看畫面！眼睛在兩側，幾乎每隻狐狸都看得到。',
      resultDesc: '眼睛在兩側，看得好寬，幾乎每隻狐狸都看得到！',
      quote: '課本說：「這種眼睛位置有助於動物看到更多周圍的環境。」'
    },
    2: {
      animal: 'owl',
      defaultAngle: 12,
      question: '眼睛移到前面，看得到的範圍會？',
      choices: [
        { id: 'wide', label: '↔️ 變寬', correct: false },
        { id: 'narrow', label: '↕️ 變窄', correct: true }
      ],
      playHint: '拖拉貓頭鷹的眼睛，看看兩隻眼睛一起看的範圍有什麼變化！',
      resultCorrect: '猜對了！看得到的範圍變窄了。',
      resultWrong: '看畫面上的灰色區變大了，視野其實變窄囉！',
      resultDesc: '眼睛在前面，視野比較窄，但兩隻眼睛一起看的地方變大了。',
      quote: '課本說：「眼睛長在前面的動物視野較窄，但通常能更好地感知距離。」'
    },
    3: {
      animal: 'owl',
      defaultAngle: 12,
      question: '哪一種動物需要很寬的視野？',
      choices: [
        { id: 'rabbit', label: '🐰 兔子', correct: true },
        { id: 'owl', label: '🦉 貓頭鷹', correct: false }
      ],
      playHint: '點選左邊的答案，比較兩種動物的眼睛！',
      resultCorrect: '答對了！就是兔子。',
      resultWrong: '答案是兔子喔！牠需要隨時注意周圍有沒有狐狸。',
      resultDesc: '兔子要早點發現狐狸逃跑；貓頭鷹要看準距離抓老鼠。',
      quote: '課本說：「眼睛長在兩側的動物擁有更寬廣的視野……眼睛長在前面的動物視野較窄，但通常能更好地感知距離。」'
    }
  };

  let st = {
    step: 1,
    phase: 'guess', // 'guess' | 'play' | 'result'
    animal: 'rabbit',
    eyeAngle: 85,
    guessChoice: null,
    marks: { 1: null, 2: null },
    seenMap: {},
    time: 0,
    dragging: false,
    particles: [],
    popups: []
  };

  let cssW = 640;
  let cssH = 400;

  function normDeg(d) {
    let a = ((d + 180) % 360 + 360) % 360 - 180;
    return a;
  }

  function inEyeSector(deg, eyeCenterDeg) {
    return Math.abs(normDeg(deg - eyeCenterDeg)) <= HALF_FOV;
  }

  function isAngleVisible(deg, eyeAngle) {
    return inEyeSector(deg, -eyeAngle) || inEyeSector(deg, eyeAngle);
  }

  function computeMetrics() {
    const fieldDeg = Math.round(170 + 2 * st.eyeAngle);
    const overlapDeg = Math.max(0, Math.round(170 - 2 * st.eyeAngle));
    let foxesSeen = 0;
    const seen = {};
    for (const it of ITEMS) {
      const vis = isAngleVisible(it.deg, st.eyeAngle);
      seen[it.id] = vis;
      if (it.kind === 'fox' && vis) foxesSeen++;
    }
    return { fieldDeg, overlapDeg, foxesSeen, seen };
  }

  function playTone(freq, dur = 0.09, type = 'sine', gainVal = 0.08) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume();
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ac.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, ac.currentTime + dur);
      gain.gain.setValueAtTime(gainVal, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + dur);
    } catch (_) {}
  }

  function spawnSpotEffect(x, y, text) {
    if (!reducedMotion) {
      for (let i = 0; i < 7; i++) {
        const ang = (Math.PI * 2 * i) / 7;
        st.particles.push({
          x, y,
          vx: Math.cos(ang) * 45,
          vy: Math.sin(ang) * 45,
          life: 0.45,
          maxLife: 0.45
        });
      }
    }
    st.popups.push({ x, y: y - 16, text, life: 0.75, maxLife: 0.75 });
  }

  function getLayout() {
    const cx = cssW * 0.5;
    const cy = cssH * 0.54;
    const arenaR = Math.min(cssW * 0.44, cssH * 0.43);
    const headRx = Math.max(28, arenaR * 0.25);
    const headRy = Math.max(33, arenaR * 0.29);
    return { cx, cy, arenaR, headRx, headRy };
  }

  function syncSeenEffects(silent = false) {
    const { seen } = computeMetrics();
    const { cx, cy, arenaR } = getLayout();
    for (const it of ITEMS) {
      const was = !!st.seenMap[it.id];
      const now = !!seen[it.id];
      if (!was && now && !silent && st.phase !== 'guess') {
        const rad = (it.deg - 90) * Math.PI / 180;
        const ix = cx + Math.cos(rad) * arenaR * it.r;
        const iy = cy + Math.sin(rad) * arenaR * it.r;
        spawnSpotEffect(ix, iy, it.kind === 'fox' ? '發現！' : '看到！');
        playTone(it.kind === 'fox' ? 620 : 480, 0.08, 'triangle', 0.07);
      }
    }
    st.seenMap = seen;
  }

  function updateMarks() {
    if ((st.step === 1 || st.step === 2) && st.phase === 'result') {
      st.marks[st.step] = st.eyeAngle;
    }
  }

  function setEyeAngle(deg, { markResult = true, silent = false } = {}) {
    const clamped = Math.max(0, Math.min(90, Math.round(deg)));
    if (clamped === st.eyeAngle && st.phase !== 'guess') return;
    st.eyeAngle = clamped;
    if (markResult && st.phase === 'play') {
      st.phase = 'result';
    }
    updateMarks();
    syncSeenEffects(silent);
    renderUI();
  }

  function goToStep(stepNum, skipGuess = false) {
    const s = Math.max(1, Math.min(3, Number(stepNum) || 1));
    const cfg = STEPS[s];
    st.step = s;
    st.animal = cfg.animal;
    st.eyeAngle = cfg.defaultAngle;
    st.guessChoice = skipGuess ? cfg.choices.find(c => c.correct).id : null;
    st.phase = skipGuess ? 'result' : 'guess';
    st.particles = [];
    st.popups = [];
    updateMarks();
    syncSeenEffects(true);
    renderUI();
  }

  function handleGuess(choiceId) {
    st.guessChoice = choiceId;
    if (st.step === 3) {
      st.phase = 'result';
    } else {
      st.phase = 'result';
      updateMarks();
    }
    playTone(540, 0.1, 'sine', 0.08);
    syncSeenEffects(true);
    renderUI();
  }

  function runDemo() {
    if (st.step === 1) {
      if (st.phase === 'guess') st.guessChoice = 'all';
      st.phase = 'result';
      setEyeAngle(85, { markResult: true, silent: false });
    } else if (st.step === 2) {
      if (st.phase === 'guess') st.guessChoice = 'narrow';
      st.phase = 'result';
      setEyeAngle(12, { markResult: true, silent: false });
    } else if (st.step === 3) {
      st.guessChoice = 'rabbit';
      st.phase = 'result';
      renderUI();
    }
  }

  function renderUI() {
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === st.step);
    });

    if (ctx.audio) {
      muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
    }

    prevBtn.disabled = st.step === 1;
    nextBtn.disabled = st.step === 3;

    const cfg = STEPS[st.step];
    const isGuessed = st.phase !== 'guess';
    const selectedChoice = cfg.choices.find(c => c.id === st.guessChoice);

    let msgHtml = '';
    if (!isGuessed) {
      msgHtml = `
        <p class="prompt-title">先猜猜看：${cfg.question}</p>
        <div class="choices-row">
          ${cfg.choices.map(c => `<button type="button" class="ck-ui-choice" data-choice="${c.id}">${c.label}</button>`).join('')}
        </div>
      `;
    } else {
      const judgeText = selectedChoice && selectedChoice.correct ? cfg.resultCorrect : cfg.resultWrong;
      msgHtml = `
        <div class="choices-row">
          ${cfg.choices.map(c => `<button type="button" class="ck-ui-choice${c.id === st.guessChoice ? ' is-selected' : ''}" data-choice="${c.id}">${c.label}</button>`).join('')}
        </div>
        <p class="prompt-title">${judgeText}</p>
        <p class="prompt-sub">${cfg.resultDesc}</p>
        <p class="quote-box">${cfg.quote}</p>
      `;
    }
    msgEl.innerHTML = msgHtml;

    if (!isGuessed) {
      ctrlEl.classList.add('is-empty');
      ctrlEl.innerHTML = `<p class="wait-hint">先點選左邊的答案，再來動手操作！</p>`;
    } else {
      ctrlEl.classList.remove('is-empty');
      if (st.step === 1 || st.step === 2) {
        const isSide = st.eyeAngle >= 50;
        ctrlEl.innerHTML = `
          <div class="ctrl-group">
            <p class="prompt-sub">${cfg.playHint}</p>
            <div class="op-row">
              <button type="button" class="ck-ui-op${isSide ? ' is-on' : ''}" data-op="side">眼睛在兩側</button>
              <button type="button" class="ck-ui-op${!isSide ? ' is-on' : ''}" data-op="front">眼睛在前面</button>
            </div>
            <button type="button" class="ck-ui-sec" data-retry>再試一次</button>
          </div>
        `;
      } else {
        ctrlEl.innerHTML = `
          <div class="ctrl-group">
            <button type="button" class="ck-ui-sec" data-retry>再試一次</button>
          </div>
        `;
      }
    }
  }

  // Event delegation inside root
  labEl.addEventListener('click', (e) => {
    const tab = e.target.closest('.ck-ui-tab');
    if (tab) {
      goToStep(Number(tab.dataset.step));
      return;
    }
    if (e.target.closest('[data-mute]')) {
      if (ctx.audio) {
        ctx.audio.setEnabled(!ctx.audio.enabled);
        renderUI();
      }
      return;
    }
    if (e.target.closest('[data-prev]')) {
      if (st.step > 1) goToStep(st.step - 1);
      return;
    }
    if (e.target.closest('[data-next]')) {
      if (st.step < 3) goToStep(st.step + 1);
      return;
    }
    const choiceBtn = e.target.closest('[data-choice]');
    if (choiceBtn) {
      handleGuess(choiceBtn.dataset.choice);
      return;
    }
    const opBtn = e.target.closest('[data-op]');
    if (opBtn) {
      const targetDeg = opBtn.dataset.op === 'side' ? 85 : 12;
      playTone(opBtn.dataset.op === 'side' ? 520 : 420, 0.08, 'sine', 0.07);
      setEyeAngle(targetDeg, { markResult: true, silent: false });
      return;
    }
    if (e.target.closest('[data-retry]')) {
      st.marks[st.step] = null;
      goToStep(st.step, false);
      return;
    }
  }, { signal: ctx.signal });

  // Pointer drag on eyes
  function pointerToEyeAngle(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const { cx, cy } = getLayout();
    const dx = px - cx;
    const dy = py - cy;
    // Angle from straight up (-Y): 0 = top, 90 = left or right side
    const degFromUp = Math.abs(Math.atan2(dx, -dy) * 180 / Math.PI);
    return Math.max(0, Math.min(90, degFromUp));
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (st.phase === 'guess' || st.step === 3) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const { cx, cy, headRx, headRy } = getLayout();
    const dist = Math.hypot(px - cx, py - cy);
    if (dist <= Math.max(headRx, headRy) * 2.2) {
      st.dragging = true;
      canvas.setPointerCapture(e.pointerId);
      setEyeAngle(pointerToEyeAngle(e.clientX, e.clientY));
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', (e) => {
    if (!st.dragging) return;
    setEyeAngle(pointerToEyeAngle(e.clientX, e.clientY));
  }, { signal: ctx.signal });

  function endDrag(e) {
    if (!st.dragging) return;
    st.dragging = false;
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
  }
  canvas.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  // Keyboard controls
  labEl.addEventListener('keydown', (e) => {
    if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      reset();
      return;
    }
    if (st.phase === 'guess' || st.step === 3) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setEyeAngle(st.eyeAngle + 6);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setEyeAngle(st.eyeAngle - 6);
    }
  }, { signal: ctx.signal });

  // Drawing helpers
  function degToRadUp(deg) {
    return (deg - 90) * Math.PI / 180;
  }

  function drawMeadow() {
    const bgGrad = g.createRadialGradient(cssW * 0.5, cssH * 0.5, 20, cssW * 0.5, cssH * 0.5, Math.max(cssW, cssH) * 0.72);
    bgGrad.addColorStop(0, '#eef7e6');
    bgGrad.addColorStop(0.65, '#dfeed3');
    bgGrad.addColorStop(1, '#cfe3c0');
    g.fillStyle = bgGrad;
    g.fillRect(0, 0, cssW, cssH);

    // Dappled tree canopy shadow on top-left corner
    g.save();
    g.fillStyle = 'rgba(72, 112, 68, 0.11)';
    g.beginPath();
    g.arc(0, 0, Math.min(cssW, cssH) * 0.34, 0, Math.PI * 2);
    g.arc(cssW * 0.14, cssH * 0.04, Math.min(cssW, cssH) * 0.22, 0, Math.PI * 2);
    g.fill();
    g.restore();

    // Swaying grass tufts
    const sway = reducedMotion ? 0 : Math.sin(st.time * 2.1) * 3;
    g.strokeStyle = '#8cb574';
    g.lineWidth = 2;
    g.lineCap = 'round';
    for (const t of TUFTS) {
      const gx = t.x * cssW;
      const gy = t.y * cssH;
      const sw = sway * Math.cos(t.p);
      g.beginPath();
      g.moveTo(gx, gy);
      g.quadraticCurveTo(gx - 5 + sw, gy - 9 * t.s, gx - 8 + sw * 1.4, gy - 14 * t.s);
      g.moveTo(gx, gy);
      g.quadraticCurveTo(gx + sw * 0.8, gy - 11 * t.s, gx + sw * 1.2, gy - 16 * t.s);
      g.moveTo(gx, gy);
      g.quadraticCurveTo(gx + 5 + sw, gy - 9 * t.s, gx + 8 + sw * 1.4, gy - 13 * t.s);
      g.stroke();
    }
  }

  function drawFox(x, y, scale, lit) {
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);

    if (lit) {
      g.fillStyle = 'rgba(255, 248, 210, 0.82)';
      g.beginPath();
      g.arc(0, 0, 21, 0, Math.PI * 2);
      g.fill();
    }

    // Shadow
    g.fillStyle = 'rgba(31, 52, 54, 0.14)';
    g.beginPath();
    g.ellipse(0, 12, 13, 5, 0, 0, Math.PI * 2);
    g.fill();

    const mainFur = lit ? '#e86f2c' : '#9ca5a6';
    const darkEar = lit ? '#4b362b' : '#6c7576';
    const cheek = lit ? '#fff6eb' : '#d6dcdd';

    // Ears
    g.fillStyle = mainFur;
    g.beginPath();
    g.moveTo(-11, -4); g.lineTo(-14, -17); g.lineTo(-3, -10); g.closePath();
    g.moveTo(11, -4); g.lineTo(14, -17); g.lineTo(3, -10); g.closePath();
    g.fill();
    g.fillStyle = darkEar;
    g.beginPath();
    g.moveTo(-11, -8); g.lineTo(-13, -16); g.lineTo(-6, -11); g.closePath();
    g.moveTo(11, -8); g.lineTo(13, -16); g.lineTo(6, -11); g.closePath();
    g.fill();

    // Head
    g.fillStyle = mainFur;
    g.beginPath();
    g.moveTo(0, 13);
    g.quadraticCurveTo(-16, 4, -12, -7);
    g.quadraticCurveTo(0, -13, 12, -7);
    g.quadraticCurveTo(16, 4, 0, 13);
    g.fill();

    // White cheeks
    g.fillStyle = cheek;
    g.beginPath();
    g.moveTo(0, 13);
    g.quadraticCurveTo(-13, 5, -10, -1);
    g.quadraticCurveTo(-4, 4, 0, 4);
    g.quadraticCurveTo(4, 4, 10, -1);
    g.quadraticCurveTo(13, 5, 0, 13);
    g.fill();

    // Eyes & Nose
    g.fillStyle = lit ? '#1f3436' : '#5e6667';
    g.beginPath();
    g.arc(-5, -1, 1.8, 0, Math.PI * 2);
    g.arc(5, -1, 1.8, 0, Math.PI * 2);
    g.arc(0, 11, 2.3, 0, Math.PI * 2);
    g.fill();

    g.restore();
  }

  function drawCarrot(x, y, scale, lit) {
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);

    if (lit) {
      g.fillStyle = 'rgba(255, 250, 220, 0.8)';
      g.beginPath();
      g.arc(0, 0, 19, 0, Math.PI * 2);
      g.fill();
    }

    // Shadow
    g.fillStyle = 'rgba(31, 52, 54, 0.12)';
    g.beginPath();
    g.ellipse(0, 12, 10, 4, 0, 0, Math.PI * 2);
    g.fill();

    g.rotate(0.35);
    // Leaves
    g.strokeStyle = lit ? '#3d9949' : '#7b8788';
    g.lineWidth = 2.6;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, -8); g.lineTo(-5, -16);
    g.moveTo(0, -8); g.lineTo(0, -17);
    g.moveTo(0, -8); g.lineTo(5, -16);
    g.stroke();

    // Body
    g.fillStyle = lit ? '#f58220' : '#9ca5a6';
    g.beginPath();
    g.moveTo(-6, -8);
    g.quadraticCurveTo(0, -10, 6, -8);
    g.lineTo(1.5, 13);
    g.quadraticCurveTo(0, 15, -1.5, 13);
    g.closePath();
    g.fill();

    // Ridges
    g.strokeStyle = lit ? '#d96614' : '#7d8687';
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(-3, -3); g.lineTo(2, -3);
    g.moveTo(-2, 3); g.lineTo(2, 3);
    g.stroke();

    g.restore();
  }

  function drawCheckBadge(x, y) {
    g.save();
    g.fillStyle = '#2d9d5b';
    g.beginPath();
    g.arc(x + 12, y - 12, 8.5, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 2;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(x + 8.5, y - 12);
    g.lineTo(x + 11, y - 9.5);
    g.lineTo(x + 15.8, y - 14.5);
    g.stroke();
    g.restore();
  }

  function drawAnimalHead(cx, cy, rx, ry, animal, eyeAngle, interactive) {
    g.save();
    g.translate(cx, cy);

    // Drop shadow
    g.fillStyle = 'rgba(31, 52, 54, 0.16)';
    g.beginPath();
    g.ellipse(0, 6, rx * 1.03, ry * 1.03, 0, 0, Math.PI * 2);
    g.fill();

    if (animal === 'rabbit') {
      // Long rabbit ears swept slightly back (+Y)
      for (const side of [-1, 1]) {
        g.save();
        g.rotate(side * 0.24);
        g.fillStyle = '#f8f5f0';
        g.strokeStyle = '#cfc7bc';
        g.lineWidth = 1.6;
        g.beginPath();
        g.ellipse(side * rx * 0.42, ry * 0.95, rx * 0.24, ry * 0.78, side * 0.12, 0, Math.PI * 2);
        g.fill();
        g.stroke();

        g.fillStyle = '#f4b8be';
        g.beginPath();
        g.ellipse(side * rx * 0.42, ry * 0.96, rx * 0.12, ry * 0.56, side * 0.12, 0, Math.PI * 2);
        g.fill();
        g.restore();
      }

      // Head fur gradient
      const hGrad = g.createRadialGradient(-rx * 0.2, -ry * 0.25, 4, 0, 0, ry * 1.1);
      hGrad.addColorStop(0, '#ffffff');
      hGrad.addColorStop(1, '#ebe4da');
      g.fillStyle = hGrad;
      g.strokeStyle = '#c8bfb3';
      g.lineWidth = 1.8;
      g.beginPath();
      g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      g.fill();
      g.stroke();

      // Pink nose at top (facing up)
      g.fillStyle = '#f08a96';
      g.beginPath();
      g.ellipse(0, -ry * 0.86, 4.5, 3.2, 0, 0, Math.PI * 2);
      g.fill();

      // Whiskers
      g.strokeStyle = 'rgba(120, 115, 110, 0.45)';
      g.lineWidth = 1.2;
      g.beginPath();
      g.moveTo(-7, -ry * 0.82); g.lineTo(-rx * 0.75, -ry * 0.92);
      g.moveTo(-7, -ry * 0.75); g.lineTo(-rx * 0.78, -ry * 0.72);
      g.moveTo(7, -ry * 0.82); g.lineTo(rx * 0.75, -ry * 0.92);
      g.moveTo(7, -ry * 0.75); g.lineTo(rx * 0.78, -ry * 0.72);
      g.stroke();
    } else {
      // Owl head
      const oGrad = g.createRadialGradient(0, -ry * 0.2, 5, 0, 0, ry * 1.1);
      oGrad.addColorStop(0, '#a67449');
      oGrad.addColorStop(1, '#6e492a');
      g.fillStyle = oGrad;
      g.strokeStyle = '#53351d';
      g.lineWidth = 1.8;
      g.beginPath();
      g.ellipse(0, 0, rx * 1.05, ry * 0.96, 0, 0, Math.PI * 2);
      g.fill();
      g.stroke();

      // Ear feather tufts
      g.fillStyle = '#6e492a';
      g.beginPath();
      g.moveTo(-rx * 0.7, -ry * 0.55); g.lineTo(-rx * 1.05, -ry * 0.95); g.lineTo(-rx * 0.35, -ry * 0.8); g.closePath();
      g.moveTo(rx * 0.7, -ry * 0.55); g.lineTo(rx * 1.05, -ry * 0.95); g.lineTo(rx * 0.35, -ry * 0.8); g.closePath();
      g.fill();

      // Facial disc
      g.fillStyle = '#e7d3b5';
      g.beginPath();
      g.ellipse(-rx * 0.36, -ry * 0.45, rx * 0.42, ry * 0.36, -0.2, 0, Math.PI * 2);
      g.ellipse(rx * 0.36, -ry * 0.45, rx * 0.42, ry * 0.36, 0.2, 0, Math.PI * 2);
      g.fill();

      // Hooked beak facing up
      g.fillStyle = '#f2b724';
      g.beginPath();
      g.moveTo(-5, -ry * 0.74);
      g.lineTo(0, -ry * 1.06);
      g.lineTo(5, -ry * 0.74);
      g.closePath();
      g.fill();
    }

    // Track guide along rim when interactive
    if (interactive) {
      g.strokeStyle = 'rgba(31, 85, 92, 0.35)';
      g.lineWidth = 2;
      g.setLineDash([4, 4]);
      g.beginPath();
      g.ellipse(0, 0, rx * 0.92, ry * 0.92, 0, -Math.PI, 0);
      g.stroke();
      g.setLineDash([]);
    }

    // Symmetric eyes along head perimeter
    const blink = (!reducedMotion && Math.sin(st.time * 1.7) > 0.985) ? 0.2 : 1;
    const pulse = interactive && !st.dragging ? (1 + 0.14 * Math.sin(st.time * 4.5)) : 1;

    for (const side of [-1, 1]) {
      const aRad = degToRadUp(side * eyeAngle);
      const ex = Math.cos(aRad) * rx * 0.90;
      const ey = Math.sin(aRad) * ry * 0.90;

      if (interactive) {
        g.strokeStyle = 'rgba(31, 85, 92, 0.55)';
        g.lineWidth = 2;
        g.beginPath();
        g.arc(ex, ey, 11 * pulse, 0, Math.PI * 2);
        g.stroke();
      }

      g.save();
      g.translate(ex, ey);
      g.rotate(aRad + Math.PI / 2);
      g.scale(1, blink);

      // Iris
      g.fillStyle = animal === 'owl' ? '#f7b91c' : '#3a2a26';
      g.beginPath();
      g.arc(0, 0, animal === 'owl' ? 7.2 : 6.2, 0, Math.PI * 2);
      g.fill();

      // Pupil
      g.fillStyle = '#14191a';
      g.beginPath();
      g.arc(0, -1, animal === 'owl' ? 3.8 : 3.2, 0, Math.PI * 2);
      g.fill();

      // Eye shine
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(-2, -2.5, 1.8, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    g.restore();
  }

  function drawPill(text, x, y, bg = 'rgba(255, 255, 255, 0.92)', fg = '#1f3436', fontSize = 14) {
    g.save();
    g.font = `700 ${fontSize}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
    const padX = 10;
    const h = fontSize + 10;
    const w = g.measureText(text).width + padX * 2;
    const rx = x - w / 2;
    const ry = y - h / 2;

    g.fillStyle = bg;
    g.strokeStyle = 'rgba(31, 85, 92, 0.25)';
    g.lineWidth = 1.2;
    g.beginPath();
    g.roundRect(rx, ry, w, h, h / 2);
    g.fill();
    g.stroke();

    g.fillStyle = fg;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, x, y + 0.5);
    g.restore();
  }

  function drawGhostMark(cx, cy, r, angleDeg, labelText) {
    const startRad = degToRadUp(-angleDeg - HALF_FOV);
    const endRad = degToRadUp(angleDeg + HALF_FOV);
    g.save();
    g.strokeStyle = 'rgba(31, 85, 92, 0.55)';
    g.lineWidth = 2.5;
    g.setLineDash([6, 5]);
    g.beginPath();
    g.arc(cx, cy, r, startRad, endRad);
    g.stroke();
    g.setLineDash([]);

    const badgeRad = degToRadUp(angleDeg + HALF_FOV);
    const bx = cx + Math.cos(badgeRad) * r;
    const by = cy + Math.sin(badgeRad) * r;
    drawPill(labelText, bx, by, '#e6f5f7', '#1f555c', 13);
    g.restore();
  }

  function drawStep12Scene() {
    drawMeadow();
    const { cx, cy, arenaR, headRx, headRy } = getLayout();
    const { fieldDeg, overlapDeg, foxesSeen, seen } = computeMetrics();
    const interactive = st.phase !== 'guess';

    // Blind zone full circle background
    g.fillStyle = 'rgba(105, 118, 122, 0.22)';
    g.beginPath();
    g.arc(cx, cy, arenaR, 0, Math.PI * 2);
    g.fill();

    // Left eye sector (light blue)
    const lStart = degToRadUp(-st.eyeAngle - HALF_FOV);
    const lEnd = degToRadUp(-st.eyeAngle + HALF_FOV);
    g.fillStyle = 'rgba(84, 180, 232, 0.35)';
    g.beginPath();
    g.moveTo(cx, cy);
    g.arc(cx, cy, arenaR, lStart, lEnd);
    g.closePath();
    g.fill();

    // Right eye sector (light yellow)
    const rStart = degToRadUp(st.eyeAngle - HALF_FOV);
    const rEnd = degToRadUp(st.eyeAngle + HALF_FOV);
    g.fillStyle = 'rgba(247, 206, 70, 0.37)';
    g.beginPath();
    g.moveTo(cx, cy);
    g.arc(cx, cy, arenaR, rStart, rEnd);
    g.closePath();
    g.fill();

    // Binocular overlap sector (distinct light green)
    if (overlapDeg > 4) {
      const oHalf = (overlapDeg / 2) * Math.PI / 180;
      const upRad = degToRadUp(0);
      g.fillStyle = 'rgba(82, 196, 116, 0.44)';
      g.beginPath();
      g.moveTo(cx, cy);
      g.arc(cx, cy, arenaR, upRad - oHalf, upRad + oHalf);
      g.closePath();
      g.fill();
    }

    // Ghost marks from completed steps
    if (st.marks[1] !== null && !(st.step === 1 && st.phase === 'play')) {
      drawGhostMark(cx, cy, arenaR + 8, st.marks[1], '①');
    }
    if (st.marks[2] !== null && !(st.step === 2 && st.phase === 'play')) {
      drawGhostMark(cx, cy, arenaR + 15, st.marks[2], '②');
    }

    // Current outer FOV arc
    const uStart = degToRadUp(-st.eyeAngle - HALF_FOV);
    const uEnd = degToRadUp(st.eyeAngle + HALF_FOV);
    g.save();
    g.strokeStyle = '#1f555c';
    g.lineWidth = 4;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(cx, cy, arenaR, uStart, uEnd);
    g.stroke();
    g.restore();

    // 8 Items (4 foxes, 4 carrots)
    const itemScale = Math.max(0.76, Math.min(1.05, cssW / 600));
    for (const it of ITEMS) {
      const rad = degToRadUp(it.deg);
      const ix = cx + Math.cos(rad) * arenaR * it.r;
      const iy = cy + Math.sin(rad) * arenaR * it.r;
      const lit = !!seen[it.id];
      if (it.kind === 'fox') {
        drawFox(ix, iy, itemScale, lit);
      } else {
        drawCarrot(ix, iy, itemScale, lit);
      }
      if (lit) {
        drawCheckBadge(ix, iy);
      }
    }

    // Labels for overlap and blind area
    if (overlapDeg >= 30) {
      drawPill('兩隻眼睛一起看', cx, cy - arenaR * 0.56, 'rgba(232, 252, 238, 0.94)', '#1d5e37', 13);
    }
    if (fieldDeg <= 320) {
      drawPill('看不到', cx, cy + arenaR * 0.72, 'rgba(235, 239, 240, 0.92)', '#4c5b5e', 13);
    } else {
      drawPill('看不到', cx, cy + arenaR * 0.88, 'rgba(235, 239, 240, 0.92)', '#4c5b5e', 13);
    }

    // Central animal head
    drawAnimalHead(cx, cy, headRx, headRy, st.animal, st.eyeAngle, interactive);

    // Top-left FOV width pill (no degree numbers)
    const widthText = st.eyeAngle >= 50 ? '視野：很寬' : '視野：比較窄';
    drawPill(widthText, Math.min(cssW * 0.25, 96), 24, '#ffffff', '#1f555c', 15);

    // Top-right Fox counter badge
    const countText = `看得到的狐狸：${foxesSeen} / 4`;
    drawPill(countText, cssW - Math.min(cssW * 0.28, 112), 24, '#ffffff', '#1f3436', 14);
  }

  function drawStep3Card(x, y, w, h, title, animal, eyeAngle, revealed, highlight) {
    g.save();
    g.fillStyle = '#ffffff';
    g.strokeStyle = highlight ? '#1f555c' : '#d7e6e8';
    g.lineWidth = highlight ? 2.5 : 1.5;
    g.beginPath();
    g.roundRect(x, y, w, h, 14);
    g.fill();
    g.stroke();

    const cx = x + w * 0.5;
    const cy = y + h * 0.56;
    const r = Math.min(w * 0.36, h * 0.32);

    if (revealed) {
      // Blind background
      g.fillStyle = 'rgba(105, 118, 122, 0.2)';
      g.beginPath();
      g.arc(cx, cy, r, 0, Math.PI * 2);
      g.fill();

      // Left & right sectors
      g.fillStyle = 'rgba(84, 180, 232, 0.35)';
      g.beginPath();
      g.moveTo(cx, cy);
      g.arc(cx, cy, r, degToRadUp(-eyeAngle - HALF_FOV), degToRadUp(-eyeAngle + HALF_FOV));
      g.closePath();
      g.fill();

      g.fillStyle = 'rgba(247, 206, 70, 0.37)';
      g.beginPath();
      g.moveTo(cx, cy);
      g.arc(cx, cy, r, degToRadUp(eyeAngle - HALF_FOV), degToRadUp(eyeAngle + HALF_FOV));
      g.closePath();
      g.fill();

      const overlapDeg = Math.max(0, 170 - 2 * eyeAngle);
      if (overlapDeg > 10) {
        const oHalf = (overlapDeg / 2) * Math.PI / 180;
        g.fillStyle = 'rgba(82, 196, 116, 0.45)';
        g.beginPath();
        g.moveTo(cx, cy);
        g.arc(cx, cy, r, degToRadUp(0) - oHalf, degToRadUp(0) + oHalf);
        g.closePath();
        g.fill();
      }

      g.strokeStyle = '#1f555c';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(cx, cy, r, degToRadUp(-eyeAngle - HALF_FOV), degToRadUp(eyeAngle + HALF_FOV));
      g.stroke();
    }

    drawAnimalHead(cx, cy, r * 0.38, r * 0.44, animal, eyeAngle, false);

    // Title
    g.fillStyle = '#1f3436';
    g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(title, cx, y + 22);

    if (revealed) {
      const tag = animal === 'rabbit' ? '視野：很寬（躲狐狸）' : '兩眼重疊大（抓獵物）';
      drawPill(tag, cx, y + h - 22, '#e6f5f7', '#1f555c', 13);
    } else {
      drawPill('猜完看視野比較', cx, y + h - 22, '#f4f8f8', '#5e7376', 13);
    }

    g.restore();
  }

  function drawStep3Scene() {
    drawMeadow();
    const pad = Math.max(10, cssW * 0.03);
    const gap = Math.max(10, cssW * 0.03);
    const cardW = (cssW - pad * 2 - gap) / 2;
    const cardH = cssH - pad * 2;
    const revealed = st.phase !== 'guess';

    drawStep3Card(pad, pad, cardW, cardH, '會被吃的動物（兔子）', 'rabbit', 85, revealed, revealed);
    drawStep3Card(pad + cardW + gap, pad, cardW, cardH, '抓獵物的動物（貓頭鷹）', 'owl', 12, revealed, false);
  }

  function drawEffects() {
    for (const p of st.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      g.fillStyle = `rgba(255, 224, 92, ${alpha})`;
      g.beginPath();
      g.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
      g.fill();
    }
    for (const pop of st.popups) {
      const alpha = Math.max(0, pop.life / pop.maxLife);
      g.save();
      g.globalAlpha = alpha;
      drawPill(pop.text, pop.x, pop.y, '#1f555c', '#ffffff', 13);
      g.restore();
    }
  }

  function renderCanvas() {
    g.clearRect(0, 0, cssW, cssH);
    if (st.step === 3) {
      drawStep3Scene();
    } else {
      drawStep12Scene();
    }
    drawEffects();
  }

  function resize() {
    const rect = stageWrap.getBoundingClientRect();
    cssW = Math.max(280, Math.floor(rect.width || 640));
    cssH = Math.max(240, Math.min(520, Math.round(cssW * 0.625)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = `${cssH}px`;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderCanvas();
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(stageWrap);

  ctx.onTick((dtMs) => {
    const dt = (dtMs || 16.67) / 1000;
    st.time += dt;
    for (let i = st.particles.length - 1; i >= 0; i--) {
      const p = st.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) st.particles.splice(i, 1);
    }
    for (let i = st.popups.length - 1; i >= 0; i--) {
      const pop = st.popups[i];
      pop.y -= 18 * dt;
      pop.life -= dt;
      if (pop.life <= 0) st.popups.splice(i, 1);
    }
    renderCanvas();
  });

  function state() {
    const { fieldDeg, overlapDeg, foxesSeen } = computeMetrics();
    return {
      step: st.step,
      phase: st.phase,
      animal: st.animal,
      eyeAngle: st.eyeAngle,
      fieldDeg,
      overlapDeg,
      foxesSeen
    };
  }

  function reset() {
    st.marks = { 1: null, 2: null };
    goToStep(1, false);
    renderCanvas();
  }

  function destroy() {
    ro.disconnect();
    if (ctx.audio && ctx.audio.context) {
      try { ctx.audio.context.close(); } catch (_) {}
    }
  }

  window.__labs = window.__labs || {};
  window.__labs['L1_vision'] = {
    setStep(n) { goToStep(n, false); },
    setParam(key, value) {
      if (key === 'eyeAngle') {
        if (st.phase === 'guess') st.phase = 'play';
        setEyeAngle(Number(value), { markResult: true, silent: true });
      } else if (key === 'animal') {
        st.animal = value === 'owl' ? 'owl' : 'rabbit';
        renderCanvas();
      } else if (key === 'phase') {
        st.phase = value;
        updateMarks();
        renderUI();
      }
    },
    run() { runDemo(); },
    state
  };

  if (ctx.shot === 'poster') {
    st.marks[1] = 85;
    goToStep(1, true);
  } else {
    goToStep(1, false);
  }
  resize();

  return { reset, destroy };
}
