export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:6px}.lab .ck-ui-tabs{display:flex;flex:1;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lab .ck-ui-icon{flex:0 0 44px;width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;background:var(--card);border:1px solid var(--border);border-radius:14px;overflow:hidden}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--primary)}.lab-lower{display:grid;grid-template-columns:1fr 220px;gap:10px;align-items:start}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:10px}.lab-prompt{margin:0;font-size:16px;font-weight:700;line-height:1.45;color:var(--text)}.lab-sub{margin:0;font-size:14px;line-height:1.5;color:var(--muted)}.lab-quote{margin:0;padding:8px 10px;background:var(--primary-soft);border-left:3px solid var(--primary);border-radius:6px;font-size:14px;line-height:1.5;color:var(--primary)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-choice{flex:1 1 auto;min-height:44px;white-space:nowrap}.lab-ctrl{display:flex;flex-direction:column;gap:8px}.lab-ctrl[hidden]{display:none}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-op,.lab .ck-ui-sec{width:100%;min-height:44px;white-space:nowrap}.lab .ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;width:100%}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;white-space:nowrap}@media (max-width:559px){.lab-lower{grid-template-columns:1fr}.lab-ops{flex-direction:row;flex-wrap:wrap}.lab .ck-ui-op{flex:1 1 calc(50% - 4px)}}@media (max-width:520px){.lab{padding:8px}.lab .ck-ui-tab{font-size:12px}.lab-choices{flex-wrap:nowrap}.lab .ck-ui-choice{min-width:0}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 往下拉</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 你的橫膈膜</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 跟著呼吸</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"橫膈膜與肺部互動模擬畫布，可用滑鼠拖拉把手或按上下方向鍵操作\"></canvas></div><div class=\"lab-lower\"><div class=\"lab-card\" data-msg-card><p class=\"lab-prompt\" data-prompt></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-sub\" data-feedback hidden></p><p class=\"lab-quote\" data-quote hidden></p></div><div class=\"lab-card lab-ctrl\" data-ctrl-card hidden><div class=\"lab-ops\"><button type=\"button\" class=\"ck-ui-op\" data-op=\"inhale\">示範：吸氣</button><button type=\"button\" class=\"ck-ui-op\" data-op=\"exhale\">示範：呼氣</button></div><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const signal = ctx?.signal;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const promptEl = root.querySelector('[data-prompt]');
  const choicesEl = root.querySelector('[data-choices]');
  const feedbackEl = root.querySelector('[data-feedback]');
  const quoteEl = root.querySelector('[data-quote]');
  const ctrlCard = root.querySelector('[data-ctrl-card]');
  const opInhaleBtn = root.querySelector('[data-op="inhale"]');
  const opExhaleBtn = root.querySelector('[data-op="exhale"]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const STEPS = {
    1: {
      question: '先猜一猜：把橡皮膜往下拉，氣球會？',
      choices: [
        { id: 'bigger', label: '🎈 變大' },
        { id: 'smaller', label: '🤏 變小' },
        { id: 'same', label: '➖ 不變' }
      ],
      answer: 'bigger',
      actHint: '抓緊左邊瓶底的小把手，往下拉到底！',
      rightPrefix: '答對了！',
      wrongPrefix: '實際上氣球變大了！',
      result: '橡皮膜往下，瓶子裡空間變大，空氣跑進氣球，氣球變大了！',
      quote: '課本說：「空氣沿著氣管向下流動。」'
    },
    2: {
      question: '先猜一猜：橫膈膜收縮（往下）時，空氣會？',
      choices: [
        { id: 'in', label: '🌬️ 被吸進肺' },
        { id: 'out', label: '💨 被壓出肺' }
      ],
      answer: 'in',
      actHint: '拖動右邊的橫膈膜（或左邊把手），往下拉再往上推！',
      rightPrefix: '猜對了！',
      wrongPrefix: '再看一次，空氣是被吸進肺裡喔！',
      result: '橫膈膜收縮，空氣被吸進肺；橫膈膜放鬆，空氣被壓出肺。',
      quote: '課本說：「當橫膈膜收縮時，空氣被吸入肺部。當橫膈膜放鬆時，空氣被壓出肺部。」'
    },
    3: {
      question: '先猜一猜：跟著節拍圓圈一起拉、推，肺會？',
      choices: [
        { id: 'pulse', label: '🫁 一大一小' },
        { id: 'grow', label: '🎈 一直變大' }
      ],
      answer: 'pulse',
      actHint: '跟著上方圓圈的節奏，一拉一推完成 3 次呼吸！',
      rightPrefix: '答對了！',
      wrongPrefix: '其實肺會跟著一收一放，變得一大一小！',
      result: '你剛剛就像橫膈膜一樣，一收一放，讓肺一吸一呼！',
      quote: '課本說：「橫膈膜是位於肺部下方的一塊肌肉。」'
    }
  };

  let step = 1;
  let phase = 'guess'; // 'guess' | 'act' | 'done'
  let selectedChoice = null;
  let d = 0;
  let prevD = 0;
  let airflow = 'none'; // 'in' | 'out' | 'none'
  let flowVel = 0;
  let breaths = 0;

  let step2WentHigh = false;
  let breathState = 'low';
  let peakInDrag = 0;
  let ghosts = [];

  let demoMode = null;
  let demoTimer = 0;
  let demoStartD = 0;
  let idleTime = 0;
  let beatTime = 0;
  let popups = [];
  let sparkles = [];
  let airDots = [];

  let dragging = false;
  let dragTarget = null;
  let dragStartY = 0;
  let dragStartD = 0;
  let bottleKnobBox = { x: 0, y: 0, r: 28, travel: 50 };
  let bodyKnobBox = { x: 0, y: 0, r: 34, travel: 50 };

  let cssW = 640;
  let cssH = 400;
  let isStacked = false;

  for (let i = 0; i < 28; i++) {
    airDots.push({
      lane: i % 2 === 0 ? 'left' : 'right',
      branch: i % 4 < 2 ? -1 : 1,
      t: (i * 0.13) % 1,
      offset: ((i * 7) % 5 - 2) * 1.4
    });
  }

  function playTone(type, intensity = 0.5) {
    const audio = ctx?.audio;
    if (!audio || !audio.enabled || !audio.context) return;
    const ac = audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);

    if (type === 'in') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(420 + intensity * 120, now + 0.22);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (type === 'out') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(380, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.22);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (type === 'success') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      osc.frequency.setValueAtTime(783.99, now + 0.18);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.start(now);
      osc.stop(now + 0.37);
    } else if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.start(now);
      osc.stop(now + 0.08);
    }
  }

  function addPopup(text, x, y, color = '#1f555c') {
    if (reducedMotion) return;
    popups.push({ text, x, y, color, life: 1 });
  }

  function addSparkles(x, y) {
    if (reducedMotion) return;
    for (let i = 0; i < 10; i++) {
      const ang = (Math.PI * 2 * i) / 10;
      const spd = 40 + (i % 3) * 25;
      sparkles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1,
        color: i % 2 === 0 ? '#f2a28a' : '#38bdf8'
      });
    }
  }

  function recordGhost(val) {
    if (val < 0.35) return;
    if (ghosts.length >= 3) ghosts.shift();
    ghosts.push(Number(val.toFixed(2)));
  }

  function updateUI() {
    tabBtns.forEach((btn) => {
      const s = Number(btn.dataset.step);
      const active = s === step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;

    if (muteBtn && ctx?.audio) {
      muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
    }

    const cfg = STEPS[step];
    promptEl.textContent = cfg.question;

    choicesEl.innerHTML = '';
    cfg.choices.forEach((ch) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice';
      b.textContent = ch.label;
      if (selectedChoice === ch.id) {
        b.classList.add('is-selected');
      }
      b.addEventListener('click', () => handleChoice(ch.id), { signal });
      choicesEl.appendChild(b);
    });

    if (phase === 'guess') {
      ctrlCard.hidden = true;
      feedbackEl.hidden = false;
      feedbackEl.textContent = '👆 先選一個答案，就能動手拉拉看！';
      quoteEl.hidden = true;
    } else if (phase === 'act') {
      ctrlCard.hidden = false;
      feedbackEl.hidden = false;
      feedbackEl.textContent = cfg.actHint;
      quoteEl.hidden = true;
    } else {
      ctrlCard.hidden = false;
      feedbackEl.hidden = false;
      const prefix = selectedChoice === cfg.answer ? cfg.rightPrefix : cfg.wrongPrefix;
      feedbackEl.textContent = `${prefix}${cfg.result}`;
      quoteEl.hidden = false;
      quoteEl.textContent = cfg.quote;
    }

    opInhaleBtn.classList.toggle('is-on', demoMode === 'inhale' || demoMode === 'full');
    opExhaleBtn.classList.toggle('is-on', demoMode === 'exhale');
  }

  function handleChoice(choiceId) {
    selectedChoice = choiceId;
    if (phase === 'guess') {
      phase = 'act';
    }
    playTone('click');
    updateUI();
  }

  function resetStepState(clearGhosts = false) {
    phase = 'guess';
    selectedChoice = null;
    d = 0;
    prevD = 0;
    airflow = 'none';
    flowVel = 0;
    breaths = 0;
    step2WentHigh = false;
    breathState = 'low';
    peakInDrag = 0;
    demoMode = null;
    demoTimer = 0;
    dragging = false;
    popups = [];
    sparkles = [];
    if (clearGhosts) ghosts = [];
    updateUI();
  }

  function setStep(n) {
    const target = Math.max(1, Math.min(3, Number(n) || 1));
    step = target;
    resetStepState(false);
    resizeCanvas();
  }

  function startDemo(mode) {
    if (phase === 'guess') return;
    demoMode = mode;
    demoTimer = 0;
    demoStartD = d;
    if (mode === 'inhale') playTone('in', 0.8);
    else if (mode === 'exhale') playTone('out', 0.8);
    else if (mode === 'full') playTone('in', 0.8);
    updateUI();
  }

  function evaluateProgress(oldD, newD) {
    if (phase === 'guess') return;

    if (newD > peakInDrag) peakInDrag = newD;

    if (step === 1 && phase === 'act') {
      if (newD >= 0.8) {
        phase = 'done';
        recordGhost(newD);
        peakInDrag = 0;
        playTone('success');
        addPopup('吸飽氣了！', bottleKnobBox.x, bottleKnobBox.y - 36, '#1f555c');
        addSparkles(bottleKnobBox.x, bottleKnobBox.y - 30);
        updateUI();
      }
    } else if (step === 2 && phase === 'act') {
      if (newD >= 0.75) {
        if (!step2WentHigh) {
          step2WentHigh = true;
          recordGhost(newD);
          addPopup('吸進肺！', bodyKnobBox.x, bodyKnobBox.y - 45, '#1f555c');
        }
      }
      if (step2WentHigh && newD <= 0.25) {
        phase = 'done';
        peakInDrag = 0;
        playTone('success');
        addPopup('呼出來了！', bodyKnobBox.x, bodyKnobBox.y - 45, '#e11d48');
        addSparkles(bodyKnobBox.x, bodyKnobBox.y - 35);
        updateUI();
      }
    } else if (step === 3) {
      if (breathState === 'low' && newD > 0.7) {
        breathState = 'high';
        recordGhost(newD);
        addPopup('吸氣！', cssW * 0.5, 86, '#1f555c');
      } else if (breathState === 'high' && newD < 0.3) {
        breathState = 'low';
        breaths = Math.min(3, breaths + 1);
        peakInDrag = 0;
        playTone('click');
        addPopup(`第 ${breaths} 次！`, cssW * 0.5, 86, '#0284c7');
        if (breaths >= 3 && phase === 'act') {
          phase = 'done';
          playTone('success');
          addSparkles(cssW * 0.5, 90);
          updateUI();
        }
      }
    }
  }

  function applyD(targetD, fromDrag = false) {
    const clamped = Math.max(0, Math.min(1, targetD));
    const diff = clamped - d;
    d = clamped;
    if (Math.abs(diff) > 0.0005) {
      airflow = diff > 0 ? 'in' : 'out';
      flowVel = diff * 60;
      if (!fromDrag && Math.abs(diff) >= 0.08) {
        playTone(airflow, Math.abs(diff));
        const px = step === 2 ? bodyKnobBox.x : bottleKnobBox.x;
        const py = step === 2 ? bodyKnobBox.y - 30 : bottleKnobBox.y - 25;
        addPopup(airflow === 'in' ? '咻～' : '呼～', px, py, airflow === 'in' ? '#0284c7' : '#e11d48');
      }
    }
    evaluateProgress(d - diff, d);
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.step)), { signal });
  });

  prevBtn.addEventListener('click', () => {
    if (step > 1) setStep(step - 1);
  }, { signal });

  nextBtn.addEventListener('click', () => {
    if (step < 3) setStep(step + 1);
  }, { signal });

  opInhaleBtn.addEventListener('click', () => startDemo('inhale'), { signal });
  opExhaleBtn.addEventListener('click', () => startDemo('exhale'), { signal });

  retryBtn.addEventListener('click', () => {
    playTone('click');
    resetStepState(false);
  }, { signal });

  muteBtn.addEventListener('click', () => {
    if (!ctx?.audio) return;
    ctx.audio.setEnabled(!ctx.audio.enabled);
    updateUI();
  }, { signal });

  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (phase === 'guess') return;
    const pos = getCanvasPos(e);
    const dBottle = Math.hypot(pos.x - bottleKnobBox.x, pos.y - bottleKnobBox.y);
    const dBody = Math.hypot(pos.x - bodyKnobBox.x, pos.y - bodyKnobBox.y);

    if (dBottle <= bottleKnobBox.r * 1.45 || dBody <= bodyKnobBox.r * 1.45) {
      dragging = true;
      dragTarget = dBody < dBottle ? 'body' : 'bottle';
      dragStartY = pos.y;
      dragStartD = d;
      demoMode = null;
      peakInDrag = d;
      canvas.setPointerCapture(e.pointerId);
      updateUI();
    }
  }, { signal });

  canvas.addEventListener('pointermove', (e) => {
    if (!dragging || phase === 'guess') return;
    const pos = getCanvasPos(e);
    const travel = dragTarget === 'body' ? bodyKnobBox.travel : bottleKnobBox.travel;
    const deltaD = (pos.y - dragStartY) / Math.max(40, travel);
    applyD(dragStartD + deltaD, true);
  }, { signal });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    if (step === 1 && peakInDrag >= 0.4 && phase === 'act') {
      recordGhost(peakInDrag);
    }
    peakInDrag = 0;
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
  }

  canvas.addEventListener('pointerup', endDrag, { signal });
  canvas.addEventListener('pointercancel', endDrag, { signal });

  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      resetStepState(false);
      return;
    }
    if (phase === 'guess') return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      demoMode = null;
      applyD(d + 0.1, false);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      demoMode = null;
      applyD(d - 0.1, false);
    } else if (e.key === ' ') {
      e.preventDefault();
      startDemo('full');
    }
  }, { signal });

  function resizeCanvas() {
    const stage = root.querySelector('.lab-stage');
    const w = Math.max(280, Math.floor(stage.clientWidth || 600));
    isStacked = w < 560;
    cssW = w;
    if (isStacked) {
      const pad = 12;
      const topOffset = 54;
      const gap = 12;
      const availW = cssW - pad * 2;
      const panelH = Math.round(availW * 0.98);
      cssH = topOffset + panelH * 2 + gap + pad;
    } else {
      cssH = Math.max(380, Math.min(500, Math.round(w * 0.625)));
    }
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = cssH + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const ro = new ResizeObserver(() => resizeCanvas());
  ro.observe(root.querySelector('.lab-stage'));
  resizeCanvas();

  function roundRect(x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rad, y);
    g.arcTo(x + w, y, x + w, y + h, rad);
    g.arcTo(x + w, y + h, x, y + h, rad);
    g.arcTo(x, y + h, x, y, rad);
    g.arcTo(x, y, x + w, y, rad);
    g.closePath();
  }

  function drawGridBox(x, y, w, h, dVal) {
    g.save();
    roundRect(x, y, w, h, 10);
    g.clip();
    const alpha = 0.05 + dVal * 0.08;
    g.fillStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
    g.fillRect(x, y, w, h);

    g.strokeStyle = `rgba(31, 85, 92, ${0.08 + dVal * 0.08})`;
    g.lineWidth = 1;
    const stepGrid = 18;
    for (let gx = x + stepGrid; gx < x + w; gx += stepGrid) {
      g.beginPath();
      g.moveTo(gx, y);
      g.lineTo(gx, y + h);
      g.stroke();
    }
    for (let gy = y + stepGrid; gy < y + h; gy += stepGrid) {
      g.beginPath();
      g.moveTo(x, gy);
      g.lineTo(x + w, gy);
      g.stroke();
    }
    g.restore();
  }

  function drawBackground() {
    const wallGrad = g.createLinearGradient(0, 0, 0, cssH);
    wallGrad.addColorStop(0, '#eef7f8');
    wallGrad.addColorStop(0.75, '#f8fbfb');
    wallGrad.addColorStop(1, '#e6eff0');
    g.fillStyle = wallGrad;
    g.fillRect(0, 0, cssW, cssH);

    g.fillStyle = 'rgba(255, 255, 255, 0.55)';
    roundRect(14, 12, 90, 56, 10);
    g.fill();
  }

  function drawTopHUD() {
    const statusText = airflow === 'in' ? '吸氣' : airflow === 'out' ? '呼氣' : '停住';
    const bgCol = airflow === 'in' ? '#0284c7' : airflow === 'out' ? '#e11d48' : '#5e7376';

    const pillW = 104;
    const pillH = 34;
    const pillX = 14;
    const pillY = 12;

    g.save();
    g.fillStyle = bgCol;
    roundRect(pillX, pillY, pillW, pillH, 17);
    g.fill();

    g.fillStyle = '#ffffff';
    g.font = 'bold 16px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const icon = airflow === 'in' ? '↓ ' : airflow === 'out' ? '↑ ' : '• ';
    g.fillText(icon + statusText, pillX + pillW / 2, pillY + pillH / 2 + 1);
    g.restore();

    if (step === 3) {
      const cycle = (beatTime % 4) / 4;
      const isBeatIn = cycle < 0.5;
      const wave = isBeatIn ? (cycle * 2) : (1 - (cycle - 0.5) * 2);
      const r = 13 + wave * 11;
      const cx = cssW * 0.5;
      const cy = 29;

      g.save();
      g.beginPath();
      g.arc(cx, cy, 25, 0, Math.PI * 2);
      g.strokeStyle = 'rgba(31, 85, 92, 0.2)';
      g.lineWidth = 2;
      g.stroke();

      g.beginPath();
      g.arc(cx, cy, r, 0, Math.PI * 2);
      g.fillStyle = isBeatIn ? 'rgba(2, 132, 199, 0.25)' : 'rgba(225, 29, 72, 0.22)';
      g.fill();
      g.strokeStyle = isBeatIn ? '#0284c7' : '#e11d48';
      g.lineWidth = 2.5;
      g.stroke();

      g.fillStyle = '#1f3436';
      g.font = 'bold 13px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(isBeatIn ? '吸' : '呼', cx, cy + 1);

      const cntW = 114;
      const cntX = cssW - cntW - 14;
      g.fillStyle = '#ffffff';
      roundRect(cntX, 12, cntW, 34, 17);
      g.fill();
      g.strokeStyle = '#d7e6e8';
      g.lineWidth = 1.5;
      g.stroke();

      g.fillStyle = '#1f555c';
      g.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
      g.fillText(`呼吸 ${breaths} / 3 次`, cntX + cntW / 2, 30);
      g.restore();
    }
  }

  function drawLabelWithLine(text, anchorX, anchorY, labelX, labelY) {
    g.strokeStyle = 'rgba(31, 85, 92, 0.45)';
    g.lineWidth = 1.3;
    g.beginPath();
    g.moveTo(anchorX, anchorY);
    g.lineTo(labelX - 4, labelY);
    g.stroke();

    g.fillStyle = '#1f3436';
    g.font = '13px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText(text, labelX, labelY);
  }

  function drawBottlePanel(box) {
    const { x, y, w, h } = box;
    g.save();

    g.fillStyle = 'rgba(255, 255, 255, 0.72)';
    roundRect(x, y, w, h, 12);
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1;
    g.stroke();

    g.fillStyle = '#1f555c';
    g.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'top';
    g.fillText('肺部模型', x + 12, y + 10);

    // Unified proportions matching 820px desktop layout
    const cx = x + w * 0.40;
    const strawTop = y + 32;
    const botDeskY = y + h - 18;
    const totalH = Math.max(180, botDeskY - strawTop);

    const strawProtrude = totalH * 0.11;
    const neckTop = strawTop + strawProtrude;
    const neckH = totalH * 0.12;
    const shoulderH = totalH * 0.08;
    const bodyTop = neckTop + neckH;
    const bodyBot = botDeskY - totalH * 0.16;
    const bodyH = Math.max(90, bodyBot - bodyTop);

    const bodyW = Math.min(w * 0.44, bodyH * 0.72);
    const neckW = bodyW * 0.28;

    // Wooden desk surface under bottle
    g.fillStyle = '#e7d5be';
    roundRect(x + 12, botDeskY, w - 24, 10, 5);
    g.fill();

    // Inner space grid inside bottle
    drawGridBox(cx - bodyW / 2 + 4, bodyTop + shoulderH * 0.5, bodyW - 8, bodyH - shoulderH * 0.5 - 2, d);

    // Y-shaped straw (Trachea & Bronchi)
    const splitY = bodyTop + bodyH * 0.28;
    const branchSpread = bodyW * 0.22;
    const branchEndY = bodyTop + bodyH * 0.39;

    g.strokeStyle = '#f59e0b';
    g.lineWidth = 7;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx, strawTop);
    g.lineTo(cx, splitY);
    g.lineTo(cx - branchSpread, branchEndY);
    g.moveTo(cx, splitY);
    g.lineTo(cx + branchSpread, branchEndY);
    g.stroke();

    g.strokeStyle = '#fef3c7';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(cx - 1, strawTop + 2);
    g.lineTo(cx - 1, splitY);
    g.stroke();

    // Rubber stopper at neck
    g.fillStyle = '#475569';
    roundRect(cx - neckW * 0.62, neckTop + neckH * 0.45, neckW * 1.24, Math.max(12, neckH * 0.55), 4);
    g.fill();

    // Ghost outlines ①②③ for balloon size comparison
    const baseRx = bodyW * 0.145;
    const baseRy = bodyH * 0.165;
    const lungScale = 1 + 0.6 * d;

    const labelX = Math.min(x + w - 68, cx + bodyW * 0.5 + 14);

    ghosts.forEach((gd, idx) => {
      const gs = 1 + 0.6 * gd;
      const grx = baseRx * gs;
      const gry = baseRy * gs;
      g.save();
      g.setLineDash([4, 3]);
      g.strokeStyle = 'rgba(225, 29, 72, 0.45)';
      g.lineWidth = 1.5;
      [-1, 1].forEach((side) => {
        const bx = cx + side * branchSpread;
        const by = branchEndY + gry * 0.85;
        g.beginPath();
        g.ellipse(bx, by, grx, gry, side * 0.12, 0, Math.PI * 2);
        g.stroke();
      });
      const nums = ['①', '②', '③'];
      const badgeX = Math.min(x + w - 18, cx + bodyW * 0.5 + 22);
      const badgeY = bodyBot - 16 - (ghosts.length - 1 - idx) * 23;
      g.setLineDash([]);
      g.fillStyle = '#ffe4e6';
      g.beginPath();
      g.arc(badgeX, badgeY, 10, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#be123c';
      g.font = 'bold 13px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(nums[idx], badgeX, badgeY + 1);
      g.restore();
    });

    // Pink balloons (Lungs)
    const rx = baseRx * lungScale;
    const ry = baseRy * lungScale;
    [-1, 1].forEach((side) => {
      const bx = cx + side * branchSpread;
      const by = branchEndY + ry * 0.85;
      const bGrad = g.createRadialGradient(bx - rx * 0.25, by - ry * 0.25, 2, bx, by, Math.max(rx, ry));
      bGrad.addColorStop(0, '#fda4af');
      bGrad.addColorStop(0.6, '#fb7185');
      bGrad.addColorStop(1, '#e11d48');

      g.fillStyle = bGrad;
      g.beginPath();
      g.ellipse(bx, by, rx, ry, side * 0.12, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = 'rgba(255, 255, 255, 0.45)';
      g.beginPath();
      g.ellipse(bx - rx * 0.3, by - ry * 0.3, rx * 0.22, ry * 0.16, -0.4, 0, Math.PI * 2);
      g.fill();
    });

    // Air dots inside left model
    drawAirParticles('left', cx, strawTop, splitY, branchSpread, branchEndY + ry * 0.7);

    // Transparent plastic bottle shell
    g.strokeStyle = '#38bdf8';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(cx - neckW / 2, neckTop);
    g.lineTo(cx - neckW / 2, bodyTop);
    g.quadraticCurveTo(cx - bodyW / 2, bodyTop + 4, cx - bodyW / 2, bodyTop + shoulderH);
    g.lineTo(cx - bodyW / 2, bodyBot);
    g.moveTo(cx + neckW / 2, neckTop);
    g.lineTo(cx + neckW / 2, bodyTop);
    g.quadraticCurveTo(cx + bodyW / 2, bodyTop + 4, cx + bodyW / 2, bodyTop + shoulderH);
    g.lineTo(cx + bodyW / 2, bodyBot);
    g.stroke();

    // Glass highlight streak
    g.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(cx - bodyW / 2 + 8, bodyTop + shoulderH + 6);
    g.lineTo(cx - bodyW / 2 + 8, bodyBot - 10);
    g.stroke();

    // Rubber membrane at bottom (d=0 arched up, d=1 pulled down)
    const maxTravel = Math.max(24, totalH * 0.13);
    const archOffset = (d - 0.35) * maxTravel * 1.35;
    const midMemY = bodyBot + archOffset;

    g.strokeStyle = '#0d9488';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(cx - bodyW / 2 - 2, bodyBot);
    g.quadraticCurveTo(cx, midMemY + archOffset * 0.4, cx + bodyW / 2 + 2, bodyBot);
    g.stroke();

    // Grab handle knob
    const knobY = bodyBot + archOffset * 0.85;
    bottleKnobBox = { x: cx, y: knobY, r: 22, travel: maxTravel };

    if (phase !== 'guess') {
      const pulse = 1 + Math.sin(idleTime * 4) * 0.08;
      g.fillStyle = 'rgba(242, 162, 138, 0.35)';
      g.beginPath();
      g.arc(cx, knobY, 17 * pulse, 0, Math.PI * 2);
      g.fill();
    }

    g.fillStyle = phase === 'guess' ? '#94a3b8' : '#f2a28a';
    g.strokeStyle = '#1f3436';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(cx, knobY, 12, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    g.strokeStyle = '#1f3436';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(cx - 5, knobY - 2);
    g.lineTo(cx + 5, knobY - 2);
    g.moveTo(cx - 5, knobY + 2);
    g.lineTo(cx + 5, knobY + 2);
    g.stroke();

    // Labels (>= 13px, full-width parentheses)
    drawLabelWithLine('氣管', cx + 4, strawTop + strawProtrude * 0.65, labelX, strawTop + strawProtrude * 0.65);
    drawLabelWithLine('氣球（肺）', cx + branchSpread + rx * 0.8, branchEndY + ry * 0.85, labelX, branchEndY + ry * 0.85);
    drawLabelWithLine('橡皮膜', cx + bodyW * 0.5, bodyBot, labelX, bodyBot);

    g.restore();
  }

  function drawBodyPanel(box) {
    const { x, y, w, h } = box;
    g.save();

    g.fillStyle = step === 2 ? 'rgba(230, 245, 247, 0.85)' : 'rgba(255, 255, 255, 0.72)';
    roundRect(x, y, w, h, 12);
    g.fill();
    g.strokeStyle = step === 2 ? '#1f555c' : '#d7e6e8';
    g.lineWidth = step === 2 ? 2 : 1;
    g.stroke();

    g.fillStyle = '#1f555c';
    g.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'top';
    g.fillText('你的身體', x + 12, y + 10);

    const cx = x + w * 0.40;
    const headR = Math.min(22, h * 0.072);
    const headY = y + 32 + headR;

    // Cartoon child head
    g.fillStyle = '#fde6d2';
    g.strokeStyle = '#d4a373';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(cx, headY, headR, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Hair cap
    g.fillStyle = '#334155';
    g.beginPath();
    g.arc(cx, headY - 2, headR + 1, Math.PI * 1.05, Math.PI * 1.95);
    g.fill();

    // Blinking eyes
    const isBlink = (idleTime % 3.6) > 3.45;
    g.fillStyle = '#1f3436';
    if (isBlink) {
      g.fillRect(cx - headR * 0.45, headY - 1, 5, 2);
      g.fillRect(cx + headR * 0.25, headY - 1, 5, 2);
    } else {
      g.beginPath();
      g.arc(cx - headR * 0.35, headY - 1, 2.3, 0, Math.PI * 2);
      g.arc(cx + headR * 0.35, headY - 1, 2.3, 0, Math.PI * 2);
      g.fill();
    }

    // Nose
    g.fillStyle = '#f2a28a';
    g.beginPath();
    g.arc(cx, headY + 4, 2.5, 0, Math.PI * 2);
    g.fill();

    // Torso outline
    const chestTop = headY + headR + 8;
    const chestH = Math.max(150, y + h - chestTop - 16);
    const chestW = Math.min(w * 0.54, chestH * 0.86) * (1 + d * 0.04);

    g.fillStyle = '#fff5eb';
    g.strokeStyle = '#e2c2a4';
    g.lineWidth = 2;
    roundRect(cx - chestW / 2, chestTop, chestW, chestH, 24);
    g.fill();
    g.stroke();

    // Chest cavity inner space grid
    const cavW = chestW * 0.80;
    const cavH = chestH * 0.82;
    const cavTop = chestTop + 10;
    drawGridBox(cx - cavW / 2, cavTop, cavW, cavH, d);

    // Trachea & Bronchi
    const noseY = headY + 4;
    const splitY = cavTop + cavH * 0.24;
    const branchX = cavW * 0.22;
    const branchY = cavTop + cavH * 0.34;

    g.strokeStyle = '#fb923c';
    g.lineWidth = 6;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx, noseY + 4);
    g.lineTo(cx, splitY);
    g.lineTo(cx - branchX, branchY);
    g.moveTo(cx, splitY);
    g.lineTo(cx + branchX, branchY);
    g.stroke();

    // Two Lungs scaling with lungScale = 1 + 0.6 * d
    const lungScale = 1 + 0.6 * d;
    const lungRef = Math.min(cavW, cavH);
    const baseRx = lungRef * 0.145;
    const baseRy = lungRef * 0.19;
    const rx = baseRx * lungScale;
    const ry = baseRy * lungScale;
    const lungCenterY = branchY + ry * 0.72;

    [-1, 1].forEach((side) => {
      const lx = cx + side * branchX;
      const lGrad = g.createRadialGradient(lx, lungCenterY - ry * 0.2, 2, lx, lungCenterY, Math.max(rx, ry));
      lGrad.addColorStop(0, '#fecdd3');
      lGrad.addColorStop(0.65, '#fda4af');
      lGrad.addColorStop(1, '#f43f5e');

      g.fillStyle = lGrad;
      g.beginPath();
      g.ellipse(lx, lungCenterY, rx, ry, side * 0.1, 0, Math.PI * 2);
      g.fill();
    });

    // Ribs on left & right (expand slightly outward with d)
    g.strokeStyle = 'rgba(248, 250, 252, 0.92)';
    g.lineWidth = 3.5;
    const firstRibY = cavTop + cavH * 0.22;
    const ribSpan = cavW * (0.42 + d * 0.04);
    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const ryPos = cavTop + cavH * (0.22 + rIdx * 0.17);
      [-1, 1].forEach((side) => {
        g.beginPath();
        g.moveTo(cx + side * 8, ryPos);
        g.quadraticCurveTo(cx + side * ribSpan, ryPos + 2, cx + side * (ribSpan - 6), ryPos + 14);
        g.stroke();
      });
    }

    // Air particles in body
    drawAirParticles('right', cx, noseY + 4, splitY, branchX, branchY + ry * 0.65);

    // Diaphragm muscle under lungs:
    // d = 0 -> arched upward; d = 1 -> flattened downward
    const diaBaseY = cavTop + cavH * 0.80;
    const diaTravel = Math.max(22, cavH * 0.20);
    const centerY = diaBaseY - diaTravel * 0.45 + d * diaTravel * 1.15;
    const edgeY = diaBaseY + 6;

    g.strokeStyle = '#e11d48';
    g.lineWidth = 7;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx - cavW * 0.44, edgeY);
    g.quadraticCurveTo(cx, centerY, cx + cavW * 0.44, edgeY);
    g.stroke();

    // Interactive handle on diaphragm
    const diaMidY = (edgeY + centerY) * 0.5;
    bodyKnobBox = { x: cx, y: diaMidY, r: 24, travel: diaTravel };

    if (phase !== 'guess') {
      const pulse = 1 + Math.sin(idleTime * 4) * 0.08;
      g.fillStyle = 'rgba(225, 29, 72, 0.22)';
      g.beginPath();
      g.arc(cx, diaMidY, 17 * pulse, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#ffffff';
      g.strokeStyle = '#e11d48';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(cx, diaMidY, 10, 0, Math.PI * 2);
      g.fill();
      g.stroke();

      g.fillStyle = '#e11d48';
      g.font = 'bold 12px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('↕', cx, diaMidY + 0.5);
    }

    // Labels (>= 13px) aligned to structures with guaranteed >= 20px vertical spacing
    const labelX = Math.min(x + w - 52, cx + chestW * 0.5 + 12);
    const minGap = 20;
    const ribAnchorY = firstRibY + 4;
    const lungAnchorY = lungCenterY;
    const diaAnchorY = edgeY;

    const ribLabelY = ribAnchorY;
    const lungLabelY = Math.max(ribLabelY + minGap, lungAnchorY);
    const diaLabelY = Math.max(lungLabelY + minGap, diaAnchorY);

    drawLabelWithLine('肋骨', cx + ribSpan * 0.85, ribAnchorY, labelX, ribLabelY);
    drawLabelWithLine('肺', cx + branchX + rx * 0.85, lungAnchorY, labelX, lungLabelY);
    drawLabelWithLine('橫膈膜', cx + cavW * 0.44, diaAnchorY, labelX, diaLabelY);

    g.restore();
  }

  function drawAirParticles(lane, cx, topY, splitY, branchX, endY) {
    if (airflow === 'none' && Math.abs(flowVel) < 0.05) return;
    g.save();
    g.fillStyle = '#0284c7';
    airDots.forEach((dot) => {
      if (dot.lane !== lane) return;
      const t = dot.t;
      let px = cx + dot.offset;
      let py = topY;
      if (t < 0.55) {
        const sub = t / 0.55;
        py = topY + (splitY - topY) * sub;
      } else {
        const sub = (t - 0.55) / 0.45;
        px = cx + dot.branch * branchX * sub + dot.offset * 0.6;
        py = splitY + (endY - splitY) * sub;
      }
      g.beginPath();
      g.arc(px, py, 3.2, 0, Math.PI * 2);
      g.fill();
    });
    g.restore();
  }

  function drawEffects() {
    if (reducedMotion) return;
    g.save();
    sparkles.forEach((s) => {
      g.globalAlpha = Math.max(0, s.life);
      g.fillStyle = s.color;
      g.beginPath();
      g.arc(s.x, s.y, 4 * s.life, 0, Math.PI * 2);
      g.fill();
    });

    popups.forEach((p) => {
      g.globalAlpha = Math.max(0, p.life);
      const scale = 1 + (1 - p.life) * 0.25;
      g.font = `bold ${Math.round(16 * scale)}px system-ui, "Noto Sans TC", sans-serif`;
      g.fillStyle = p.color;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(p.text, p.x, p.y - (1 - p.life) * 18);
    });
    g.restore();
  }

  function render() {
    drawBackground();

    const pad = 12;
    const topOffset = 54;
    const availW = cssW - pad * 2;
    const availH = cssH - topOffset - pad;

    if (isStacked) {
      const gap = 12;
      const halfH = Math.floor((availH - gap) / 2);
      if (step === 2) {
        drawBodyPanel({ x: pad, y: topOffset, w: availW, h: halfH });
        drawBottlePanel({ x: pad, y: topOffset + halfH + gap, w: availW, h: halfH });
      } else {
        drawBottlePanel({ x: pad, y: topOffset, w: availW, h: halfH });
        drawBodyPanel({ x: pad, y: topOffset + halfH + gap, w: availW, h: halfH });
      }
    } else {
      const gap = 12;
      if (step === 2) {
        const leftW = Math.round((availW - gap) * 0.40);
        const rightW = availW - gap - leftW;
        drawBottlePanel({ x: pad, y: topOffset, w: leftW, h: availH });
        drawBodyPanel({ x: pad + leftW + gap, y: topOffset, w: rightW, h: availH });
      } else {
        const halfW = Math.floor((availW - gap) / 2);
        drawBottlePanel({ x: pad, y: topOffset, w: halfW, h: availH });
        drawBodyPanel({ x: pad + halfW + gap, y: topOffset, w: halfW, h: availH });
      }
    }

    drawTopHUD();
    drawEffects();
  }

  ctx.onTick((dtMs) => {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    idleTime += dt;
    if (step === 3) beatTime += dt;

    if (demoMode) {
      demoTimer += dt;
      if (demoMode === 'inhale') {
        const t = Math.min(1, demoTimer / 2.0);
        const target = demoStartD + (1 - demoStartD) * (1 - Math.pow(1 - t, 2));
        applyD(target, true);
        if (t >= 1) {
          demoMode = null;
          updateUI();
        }
      } else if (demoMode === 'exhale') {
        const t = Math.min(1, demoTimer / 2.0);
        const target = demoStartD * (1 - (1 - Math.pow(1 - t, 2)));
        applyD(target, true);
        if (t >= 1) {
          demoMode = null;
          updateUI();
        }
      } else if (demoMode === 'full') {
        if (demoTimer <= 2.0) {
          const t = demoTimer / 2.0;
          applyD(1 - Math.pow(1 - t, 2), true);
        } else if (demoTimer <= 4.0) {
          const t = (demoTimer - 2.0) / 2.0;
          applyD(Math.pow(1 - t, 2), true);
        } else {
          applyD(0, true);
          demoMode = null;
          updateUI();
        }
      }
    }

    const delta = d - prevD;
    if (Math.abs(delta) > 0.0002) {
      airflow = delta > 0 ? 'in' : 'out';
      flowVel = delta / dt;
    } else if (!demoMode) {
      airflow = 'none';
      flowVel *= 0.8;
    }
    prevD = d;

    if (airflow !== 'none') {
      const speed = Math.min(2.8, Math.max(0.45, Math.abs(flowVel) * 1.4));
      const dir = airflow === 'in' ? 1 : -1;
      airDots.forEach((dot) => {
        dot.t = (dot.t + dir * speed * dt + 1) % 1;
      });
    }

    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt * 1.8;
      if (s.life <= 0) sparkles.splice(i, 1);
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      popups[i].life -= dt * 1.3;
      if (popups[i].life <= 0) popups.splice(i, 1);
    }

    render();
  });

  if (ctx?.shot === 'poster') {
    step = 1;
    phase = 'act';
    selectedChoice = 'bigger';
    d = 0.65;
    prevD = 0.62;
    airflow = 'in';
    flowVel = 1.2;
    ghosts = [0.85];
    updateUI();
    render();
  } else {
    updateUI();
    render();
  }

  function reset() {
    step = 1;
    resetStepState(true);
    resizeCanvas();
    render();
  }

  function destroy() {
    ro.disconnect();
    demoMode = null;
  }

  (window.__labs ||= {})['L2_diaphragm'] = {
    setStep(n) {
      setStep(n);
      render();
    },
    setParam(key, value) {
      if (key === 'd') {
        const v = Math.max(0, Math.min(1, Number(value)));
        const diff = v - d;
        d = v;
        prevD = v;
        airflow = Math.abs(diff) > 0.0001 ? (diff > 0 ? 'in' : 'out') : 'none';
        evaluateProgress(v - diff, v);
        render();
      } else if (key === 'phase') {
        phase = value;
        updateUI();
        render();
      } else if (key === 'breaths') {
        breaths = Number(value) || 0;
        render();
      }
    },
    run() {
      if (phase === 'guess') {
        handleChoice(STEPS[step].answer);
      }
      startDemo(step === 1 ? 'inhale' : 'full');
    },
    state() {
      return {
        step,
        phase,
        d: Number(d.toFixed(3)),
        lungScale: Number((1 + 0.6 * d).toFixed(3)),
        airflow,
        breaths
      };
    }
  };

  return { reset, destroy };
}
