export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--c-grav:#c2407a;--c-fric:#e0603a;--c-motion:#2f7fc1;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1}.ck-ui-tab{min-height:44px;padding:6px 12px}.ck-ui-icon{min-width:44px;min-height:44px;flex-shrink:0}.lab-stage{width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#fdfaf2;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-canvas:focus-visible{outline:3px solid var(--primary);outline-offset:-3px}.lab-bottom{display:flex;flex-direction:column;gap:10px}@media (min-width:560px){.lab-bottom{flex-direction:row;align-items:stretch}.lab-msg{flex:1.35}.lab-ctrl{flex:1}}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-prompt{margin:0;font-size:16px;line-height:1.5;font-weight:600}.lab-sub{margin:4px 0 0;font-size:15px;line-height:1.5;color:var(--text)}.lab-quote{margin:6px 0 0;padding:8px 10px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:6px;font-size:14px;line-height:1.45;color:var(--primary)}.lab-choices{display:flex;flex-direction:column;gap:8px}.ck-ui-choice{width:100%;min-height:44px;text-align:left;padding:8px 12px}.lab-ops,.lab-secs{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-op,.ck-ui-sec{flex:1 1 auto;min-height:44px;padding:8px 12px}.ck-ui-nav{display:flex;justify-content:space-between;gap:8px;margin-top:auto}.ck-ui-prev,.ck-ui-next{flex:1;min-height:44px;padding:8px 12px}.is-hidden{display:none !important}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 木板試試看</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 換光滑塑膠板</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 換粗糙砂紙</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"斜坡積木實驗畫面，按上方向鍵抬高木板，下方向鍵放下\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-card lab-msg\"><div data-msg-body></div><div class=\"lab-choices\" data-choices></div></div><div class=\"lab-card lab-ctrl\"><div class=\"lab-ops\" data-ops><button type=\"button\" class=\"ck-ui-op\" data-op=\"raise\">⬆️ 抬高一點</button><button type=\"button\" class=\"ck-ui-op\" data-op=\"lower\">⬇️ 放下</button><button type=\"button\" class=\"ck-ui-op\" data-op=\"demo\">✨ 示範</button></div><div class=\"lab-secs\" data-secs><button type=\"button\" class=\"ck-ui-sec\" data-sec=\"retry\">🔄 再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-nav=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-nav=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const muS = { plastic: 0.18, wood: 0.40, sandpaper: 0.75 };
  const surfaceMeta = {
    wood: { name: '木板', color: '#b97a3d', light: '#d89b5c', dark: '#8c5624' },
    plastic: { name: '光滑塑膠板', color: '#2f7fc1', light: '#7dc0f5', dark: '#1d5687' },
    sandpaper: { name: '砂紙', color: '#c85a32', light: '#e27d58', dark: '#8d391b' }
  };
  const steps = {
    1: {
      surface: 'wood',
      q: '積木放在有點斜的木板上，為什麼沒有滑下去？',
      choices: ['沒有力', '摩擦力拉住它', '它太輕'],
      correct: 1,
      actHint: '按「抬高一點」或往上拖木板右端，看看什麼時候會滑。',
      resRight: '答對了！是摩擦力拉住它。',
      resWrong: '其實是摩擦力拉住它喔！',
      resDetail: '抬到這麼高，重力贏過摩擦力，積木就滑下去了！',
      quote: '課本說：「摩擦力對抗著重力。」'
    },
    2: {
      surface: 'plastic',
      q: '換成光滑的板子，積木會比較早滑，還是比較晚滑？',
      choices: ['比較早（低一點就滑）', '一樣', '比較晚'],
      correct: 0,
      actHint: '一格一格抬高光滑塑膠板，觀察旗子插在哪裡。',
      resRight: '答對了！光滑板在比較低的地方就滑了。',
      resWrong: '看旗子！光滑板在比較低的地方就滑了。',
      resDetail: '光滑表面摩擦力小，低一點就滑，而且滑得比較快！',
      quote: '課本說：「平滑的表面產生的摩擦力較小。」'
    },
    3: {
      surface: 'sandpaper',
      q: '換成粗糙的砂紙呢？積木會比較早滑，還是比較晚滑？',
      choices: ['比較早（低一點就滑）', '一樣', '比較晚'],
      correct: 2,
      actHint: '一格一格抬高砂紙斜坡，試試看要抬到多高。',
      resRight: '答對了！粗糙的砂紙要抬得最高才會滑。',
      resWrong: '看旗子！粗糙的砂紙要抬得最高才會滑。',
      resDetail: '表面愈粗糙，摩擦力愈大，要抬得愈高積木才會滑。',
      quote: '課本說：「粗糙的表面在與其他物體接觸時會產生很大的摩擦力。」'
    }
  };

  const heightLabels = [
    { notch: 1.5, text: '到鉛筆盒' },
    { notch: 3.0, text: '到一本書' },
    { notch: 4.8, text: '到兩本書' },
    { notch: 6.4, text: '到三本書' },
    { notch: 8.0, text: '到四本書' }
  ];

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = root.querySelector('.lab-stage');
  const canvas = root.querySelector('.lab-canvas');
  const g2d = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const msgBody = root.querySelector('[data-msg-body]');
  const choicesEl = root.querySelector('[data-choices]');
  const opsEl = root.querySelector('[data-ops]');
  const secsEl = root.querySelector('[data-secs]');
  const raiseBtn = root.querySelector('[data-op="raise"]');
  const lowerBtn = root.querySelector('[data-op="lower"]');
  const demoBtn = root.querySelector('[data-op="demo"]');
  const retryBtn = root.querySelector('[data-sec="retry"]');
  const prevBtn = root.querySelector('[data-nav="prev"]');
  const nextBtn = root.querySelector('[data-nav="next"]');

  let cssW = 640;
  let cssH = 320;
  let time = 0;

  const st = {
    step: 1,
    phase: 'guess',
    surface: 'wood',
    notch: 1,
    angleDeg: 5,
    displayDeg: 5,
    animFromDeg: 5,
    animToDeg: 5,
    animT: 1,
    sliding: false,
    fallen: false,
    blockDist: 0.48,
    blockVel: 0,
    fallX: 0,
    fallY: 0,
    fallVx: 0,
    fallVy: 0,
    slidAtNotch: null,
    guessIndex: null,
    demoTimer: 0,
    demoRunning: false,
    dragging: false,
    shakeT: 0,
    flashT: 0,
    onomatopoeia: null,
    particles: [],
    heatWaves: [],
    flags: []
  };

  function playKnock(strength = 1) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    const baseFreq = 135 + strength * 45;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.11);
    gain.gain.setValueAtTime(Math.min(0.35, 0.15 + strength * 0.15), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  function playStepClick(notch) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(260 + notch * 28, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  function updateMuteIcon() {
    const on = ctx.audio ? ctx.audio.enabled : true;
    muteBtn.textContent = on ? '🔊' : '🔇';
  }

  function setNotch(n, animate = true) {
    const clamped = Math.max(1, Math.min(8, Math.round(n)));
    if (clamped === st.notch && animate) return;
    st.notch = clamped;
    st.angleDeg = clamped * 5;
    if (animate && !reducedMotion) {
      st.animFromDeg = st.displayDeg;
      st.animToDeg = st.angleDeg;
      st.animT = 0;
    } else {
      st.displayDeg = st.angleDeg;
      st.animFromDeg = st.angleDeg;
      st.animToDeg = st.angleDeg;
      st.animT = 1;
    }
    playStepClick(clamped);
    checkSlideTrigger();
    syncUI();
  }

  function checkSlideTrigger() {
    if (st.sliding || st.fallen) return;
    const rad = (st.angleDeg * Math.PI) / 180;
    if (Math.tan(rad) > muS[st.surface]) {
      st.sliding = true;
      st.slidAtNotch = st.notch;
      st.demoRunning = false;
      const existingIdx = st.flags.findIndex(f => f.surface === st.surface);
      const flagObj = {
        surface: st.surface,
        notch: st.notch,
        label: surfaceMeta[st.surface].name,
        color: surfaceMeta[st.surface].color
      };
      if (existingIdx >= 0) st.flags[existingIdx] = flagObj;
      else st.flags.push(flagObj);
    }
  }

  function resetBoardState(keepGuess = false) {
    st.notch = 1;
    st.angleDeg = 5;
    st.displayDeg = 5;
    st.animFromDeg = 5;
    st.animToDeg = 5;
    st.animT = 1;
    st.sliding = false;
    st.fallen = false;
    st.blockDist = 0.48;
    st.blockVel = 0;
    st.slidAtNotch = null;
    st.demoRunning = false;
    st.demoTimer = 0;
    st.dragging = false;
    st.onomatopoeia = null;
    st.particles = [];
    st.heatWaves = [];
    if (!keepGuess) {
      st.phase = 'guess';
      st.guessIndex = null;
    } else {
      st.phase = 'act';
    }
  }

  function goToStep(stepNum) {
    const s = Math.max(1, Math.min(3, stepNum));
    st.step = s;
    st.surface = steps[s].surface;
    resetBoardState(false);
    syncUI();
  }

  function startDemo() {
    if (st.phase === 'guess') {
      st.guessIndex = steps[st.step].correct;
      st.phase = 'act';
    }
    if (st.sliding || st.fallen || st.phase === 'result') {
      resetBoardState(true);
    }
    st.demoRunning = true;
    st.demoTimer = 0.25;
    syncUI();
  }

  function syncUI() {
    const info = steps[st.step];
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === st.step);
    });

    if (st.phase === 'guess') {
      msgBody.innerHTML = `<p class="lab-prompt">🤔 先猜猜看：${info.q}</p>`;
      choicesEl.classList.remove('is-hidden');
      choicesEl.innerHTML = info.choices.map((c, idx) =>
        `<button type="button" class="ck-ui-choice${st.guessIndex === idx ? ' is-selected' : ''}" data-choice="${idx}">${['A. ', 'B. ', 'C. '][idx]}${c}</button>`
      ).join('');
      opsEl.classList.add('is-hidden');
      secsEl.classList.add('is-hidden');
    } else if (st.phase === 'act') {
      const picked = st.guessIndex !== null ? `你猜：「${info.choices[st.guessIndex]}」。` : '';
      msgBody.innerHTML = `<p class="lab-prompt">👐 動手試試看</p><p class="lab-sub">${picked}${info.actHint}</p>`;
      choicesEl.classList.add('is-hidden');
      opsEl.classList.remove('is-hidden');
      secsEl.classList.remove('is-hidden');
      raiseBtn.disabled = st.sliding || st.fallen || st.notch >= 8 || st.demoRunning;
      lowerBtn.disabled = st.sliding || st.fallen || st.notch <= 1 || st.demoRunning;
      demoBtn.classList.toggle('is-on', st.demoRunning);
      demoBtn.disabled = st.sliding || st.fallen;
    } else {
      const isRight = st.guessIndex === info.correct;
      const verdict = isRight ? info.resRight : info.resWrong;
      msgBody.innerHTML = `
        <p class="lab-prompt">🎉 ${verdict}</p>
        <p class="lab-sub">${info.resDetail}</p>
        <div class="lab-quote">${info.quote}</div>
      `;
      choicesEl.classList.add('is-hidden');
      opsEl.classList.add('is-hidden');
      secsEl.classList.remove('is-hidden');
    }

    prevBtn.disabled = st.step <= 1;
    nextBtn.disabled = st.step >= 3;
    updateMuteIcon();
  }

  function getLayout() {
    const w = cssW;
    const h = cssH;
    const narrow = w < 560;
    const deskY = h * 0.80;
    const pivotX = narrow ? Math.max(46, w * 0.15) : w * 0.24;
    const pivotY = deskY - 12;
    const rightLabelSpace = narrow ? 68 : 82;
    const gaugeX = w - rightLabelSpace;
    const maxPlankByGauge = (gaugeX - pivotX - 8) / Math.cos((5 * Math.PI) / 180);
    const maxPlankByHeight = (pivotY - 26) / Math.sin((40 * Math.PI) / 180);
    const plankLen = Math.max(120, Math.min(maxPlankByGauge, maxPlankByHeight));
    return { w, h, narrow, deskY, pivotX, pivotY, plankLen, gaugeX };
  }

  function spawnDust(x, y, count) {
    const n = reducedMotion ? Math.min(3, count) : count;
    for (let i = 0; i < n; i++) {
      const ang = -Math.PI * (0.1 + Math.random() * 0.8);
      const spd = 25 + Math.random() * 65;
      st.particles.push({
        x: x + (Math.random() - 0.5) * 24,
        y: y - 2,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 15,
        r: 2.5 + Math.random() * 3.5,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7
      });
    }
  }

  function tick(dtSec) {
    time += dtSec;

    if (st.animT < 1) {
      st.animT = Math.min(1, st.animT + dtSec / 0.3);
      const ease = 1 - Math.pow(1 - st.animT, 3);
      st.displayDeg = st.animFromDeg + (st.animToDeg - st.animFromDeg) * ease;
    } else {
      st.displayDeg = st.angleDeg;
    }

    if (st.demoRunning && !st.sliding && !st.fallen) {
      st.demoTimer -= dtSec;
      if (st.demoTimer <= 0) {
        if (st.notch < 8) {
          setNotch(st.notch + 1, true);
          st.demoTimer = 0.52;
        } else {
          st.demoRunning = false;
          syncUI();
        }
      }
    }

    const L = getLayout();
    const rad = (st.displayDeg * Math.PI) / 180;

    if (st.sliding && !st.fallen) {
      const gAcc = 420;
      const muk = 0.8 * muS[st.surface];
      const a = Math.max(35, gAcc * (Math.sin(rad) - muk * Math.cos(rad)));
      st.blockVel += a * dtSec;
      st.blockDist -= (st.blockVel * dtSec) / L.plankLen;

      if (!reducedMotion && Math.random() < 0.45) {
        const bx = L.pivotX + Math.cos(rad) * (st.blockDist * L.plankLen);
        const by = L.pivotY - Math.sin(rad) * (st.blockDist * L.plankLen);
        st.heatWaves.push({ x: bx, y: by, life: 0.38, maxLife: 0.38 });
      }

      if (st.blockDist <= 0.04) {
        st.sliding = false;
        st.fallen = true;
        const exitX = L.pivotX + Math.cos(rad) * 14 - Math.sin(rad) * 18;
        const exitY = L.pivotY - Math.sin(rad) * 14 - Math.cos(rad) * 18;
        st.fallX = Math.max(24, exitX - 16);
        st.fallY = exitY;
        st.fallVx = -Math.cos(rad) * st.blockVel * 0.45 - 30;
        st.fallVy = Math.sin(rad) * st.blockVel * 0.35 + 40;
      }
    } else if (st.fallen && st.phase !== 'result') {
      st.fallVy += 780 * dtSec;
      st.fallX += st.fallVx * dtSec;
      st.fallY += st.fallVy * dtSec;
      const restY = L.deskY - 17;
      if (st.fallY >= restY) {
        st.fallY = restY;
        st.fallVx = 0;
        st.fallVy = 0;
        const impactStrength = Math.min(1.4, 0.6 + st.notch * 0.1);
        if (!reducedMotion) {
          st.shakeT = 0.22;
          st.flashT = 0.14;
        }
        st.onomatopoeia = { text: '叩！', x: st.fallX, y: restY - 26, life: 0.9, maxLife: 0.9, scale: 0.9 + impactStrength * 0.25 };
        spawnDust(st.fallX, L.deskY, 10);
        playKnock(impactStrength);
        st.phase = 'result';
        syncUI();
      }
    }

    if (st.shakeT > 0) st.shakeT = Math.max(0, st.shakeT - dtSec);
    if (st.flashT > 0) st.flashT = Math.max(0, st.flashT - dtSec);
    if (st.onomatopoeia) {
      st.onomatopoeia.life -= dtSec;
      st.onomatopoeia.y -= 18 * dtSec;
      if (st.onomatopoeia.life <= 0) st.onomatopoeia = null;
    }

    for (let i = st.particles.length - 1; i >= 0; i--) {
      const p = st.particles[i];
      p.vy += 190 * dtSec;
      p.x += p.vx * dtSec;
      p.y += p.vy * dtSec;
      p.life -= dtSec;
      if (p.life <= 0) st.particles.splice(i, 1);
    }

    for (let i = st.heatWaves.length - 1; i >= 0; i--) {
      st.heatWaves[i].life -= dtSec;
      st.heatWaves[i].y -= 14 * dtSec;
      if (st.heatWaves[i].life <= 0) st.heatWaves.splice(i, 1);
    }
  }

  function drawArrowWithPill(x1, y1, x2, y2, color, label, pillX, pillY) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 6) return;
    const ux = dx / len;
    const uy = dy / len;
    const head = Math.min(13, len * 0.34);

    g2d.save();
    g2d.strokeStyle = '#ffffff';
    g2d.lineWidth = 7;
    g2d.lineCap = 'round';
    g2d.beginPath();
    g2d.moveTo(x1, y1);
    g2d.lineTo(x2 - ux * (head * 0.6), y2 - uy * (head * 0.6));
    g2d.stroke();

    g2d.strokeStyle = color;
    g2d.lineWidth = 4.2;
    g2d.beginPath();
    g2d.moveTo(x1, y1);
    g2d.lineTo(x2 - ux * (head * 0.6), y2 - uy * (head * 0.6));
    g2d.stroke();

    g2d.fillStyle = color;
    g2d.beginPath();
    g2d.moveTo(x2, y2);
    g2d.lineTo(x2 - ux * head - uy * (head * 0.55), y2 - uy * head + ux * (head * 0.55));
    g2d.lineTo(x2 - ux * head + uy * (head * 0.55), y2 - uy * head - ux * (head * 0.55));
    g2d.closePath();
    g2d.fill();

    if (label) {
      g2d.font = 'bold 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      const tw = g2d.measureText(label).width;
      const padX = 7;
      const boxW = tw + padX * 2;
      const boxH = 22;
      const clampedX = Math.max(boxW * 0.5 + 4, Math.min(cssW - boxW * 0.5 - 4, pillX));
      const clampedY = Math.max(14, Math.min(cssH - 14, pillY));

      g2d.strokeStyle = color;
      g2d.lineWidth = 1.2;
      g2d.setLineDash([2, 2]);
      g2d.beginPath();
      g2d.moveTo(x2, y2);
      g2d.lineTo(clampedX, clampedY);
      g2d.stroke();
      g2d.setLineDash([]);

      g2d.fillStyle = 'rgba(255,255,255,0.95)';
      g2d.strokeStyle = color;
      g2d.lineWidth = 1.5;
      g2d.beginPath();
      g2d.roundRect(clampedX - boxW * 0.5, clampedY - boxH * 0.5, boxW, boxH, 8);
      g2d.fill();
      g2d.stroke();

      g2d.fillStyle = color;
      g2d.textAlign = 'center';
      g2d.textBaseline = 'middle';
      g2d.fillText(label, clampedX, clampedY + 0.5);
    }
    g2d.restore();
  }

  function drawScene() {
    const L = getLayout();
    g2d.save();

    if (st.shakeT > 0 && !reducedMotion) {
      const mag = (st.shakeT / 0.22) * 4;
      g2d.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
    }

    // Classroom wall background
    const wallGrad = g2d.createLinearGradient(0, 0, 0, L.deskY);
    wallGrad.addColorStop(0, '#eef5f0');
    wallGrad.addColorStop(1, '#f9f4e8');
    g2d.fillStyle = wallGrad;
    g2d.fillRect(0, 0, L.w, L.deskY);

    // Classroom window with soft sunlight
    const winX = L.w * 0.06;
    const winY = L.h * 0.09;
    const winW = L.narrow ? L.w * 0.26 : L.w * 0.22;
    const winH = L.deskY * 0.45;
    g2d.fillStyle = '#dff2fc';
    g2d.strokeStyle = '#c8d6cf';
    g2d.lineWidth = 4;
    g2d.beginPath();
    g2d.roundRect(winX, winY, winW, winH, 8);
    g2d.fill();
    g2d.stroke();

    // Gentle drifting cloud outside window
    const cloudShift = reducedMotion ? 0 : Math.sin(time * 0.35) * 7;
    g2d.fillStyle = 'rgba(255,255,255,0.85)';
    g2d.beginPath();
    g2d.arc(winX + winW * 0.38 + cloudShift, winY + winH * 0.36, 11, 0, Math.PI * 2);
    g2d.arc(winX + winW * 0.52 + cloudShift, winY + winH * 0.33, 14, 0, Math.PI * 2);
    g2d.arc(winX + winW * 0.66 + cloudShift, winY + winH * 0.38, 10, 0, Math.PI * 2);
    g2d.fill();

    // Window pane crossbars
    g2d.strokeStyle = '#c8d6cf';
    g2d.lineWidth = 3;
    g2d.beginPath();
    g2d.moveTo(winX + winW * 0.5, winY);
    g2d.lineTo(winX + winW * 0.5, winY + winH);
    g2d.moveTo(winX, winY + winH * 0.55);
    g2d.lineTo(winX + winW, winY + winH * 0.55);
    g2d.stroke();

    // Soft sunbeam
    const sunGrad = g2d.createLinearGradient(winX + winW, winY, winX + winW + 140, L.deskY);
    sunGrad.addColorStop(0, 'rgba(255, 248, 214, 0.32)');
    sunGrad.addColorStop(1, 'rgba(255, 248, 214, 0)');
    g2d.fillStyle = sunGrad;
    g2d.beginPath();
    g2d.moveTo(winX + winW, winY);
    g2d.lineTo(winX + winW + 150, L.deskY);
    g2d.lineTo(winX + 20, L.deskY);
    g2d.lineTo(winX, winY + winH);
    g2d.closePath();
    g2d.fill();

    // Wooden classroom desk
    const deskGrad = g2d.createLinearGradient(0, L.deskY, 0, L.h);
    deskGrad.addColorStop(0, '#d69c63');
    deskGrad.addColorStop(0.18, '#c5874c');
    deskGrad.addColorStop(1, '#9e6532');
    g2d.fillStyle = deskGrad;
    g2d.fillRect(0, L.deskY, L.w, L.h - L.deskY);
    g2d.strokeStyle = '#8b5425';
    g2d.lineWidth = 2;
    g2d.beginPath();
    g2d.moveTo(0, L.deskY);
    g2d.lineTo(L.w, L.deskY);
    g2d.stroke();

    // Wood grain lines on desk
    g2d.strokeStyle = 'rgba(120, 68, 25, 0.18)';
    g2d.lineWidth = 1.5;
    for (let i = 1; i <= 3; i++) {
      const gy = L.deskY + ((L.h - L.deskY) * i) / 4;
      g2d.beginPath();
      g2d.moveTo(16, gy);
      g2d.quadraticCurveTo(L.w * 0.5, gy + (i % 2 ? 3 : -3), L.w - 16, gy);
      g2d.stroke();
    }

    // Exact tip coordinates for notch n (1..8)
    const tipAtNotch = (n) => {
      const r = ((n * 5) * Math.PI) / 180;
      return {
        x: L.pivotX + Math.cos(r) * L.plankLen,
        y: L.pivotY - Math.sin(r) * L.plankLen
      };
    };

    const rad = (st.displayDeg * Math.PI) / 180;
    const tipX = L.pivotX + Math.cos(rad) * L.plankLen;
    const tipY = L.pivotY - Math.sin(rad) * L.plankLen;

    // Height gauge bar right next to plank right end
    const gaugeTopY = tipAtNotch(8).y - 8;
    const gaugeBotY = L.deskY;

    // Horizontal alignment guide from current plank right tip to gauge bar
    g2d.save();
    g2d.strokeStyle = 'rgba(31, 85, 92, 0.45)';
    g2d.lineWidth = 1.5;
    g2d.setLineDash([4, 3]);
    g2d.beginPath();
    g2d.moveTo(tipX, tipY);
    g2d.lineTo(L.gaugeX, tipY);
    g2d.stroke();
    g2d.restore();

    g2d.strokeStyle = '#8aa3a6';
    g2d.lineWidth = 3;
    g2d.beginPath();
    g2d.moveTo(L.gaugeX, gaugeTopY);
    g2d.lineTo(L.gaugeX, gaugeBotY);
    g2d.stroke();

    // Tick marks for 8 notches aligned exactly with plank right tip height
    for (let n = 1; n <= 8; n++) {
      const ty = tipAtNotch(n).y;
      g2d.strokeStyle = n === st.notch ? '#1f555c' : '#9fb6b9';
      g2d.lineWidth = n === st.notch ? 2.5 : 1.5;
      g2d.beginPath();
      g2d.moveTo(L.gaugeX - 5, ty);
      g2d.lineTo(L.gaugeX + 5, ty);
      g2d.stroke();
    }

    // Everyday object height labels on right of gauge bar (no numbers, fits within 375px)
    g2d.font = L.narrow
      ? 'bold 13px system-ui, -apple-system, "Noto Sans TC", sans-serif'
      : 'bold 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g2d.textAlign = 'left';
    g2d.textBaseline = 'middle';
    heightLabels.forEach(item => {
      const ly = tipAtNotch(item.notch).y;
      g2d.fillStyle = '#476063';
      g2d.fillText(item.text, L.gaugeX + 8, ly);
    });

    // Recorded flags on left side of gauge bar at exact slide height
    const sortedFlags = [...st.flags].sort((a, b) => a.notch - b.notch);
    sortedFlags.forEach((f, idx) => {
      const fy = tipAtNotch(f.notch).y;
      const flagW = L.narrow ? 48 : 64;
      const flagH = 20;
      const fx = L.gaugeX - 7 - flagW;
      const prevY = idx > 0 ? tipAtNotch(sortedFlags[idx - 1].notch).y : null;
      const staggerY = prevY !== null && Math.abs(fy - prevY) < 20 ? -12 : 0;

      g2d.strokeStyle = f.color;
      g2d.lineWidth = 2.5;
      g2d.beginPath();
      g2d.moveTo(L.gaugeX, fy);
      g2d.lineTo(L.gaugeX - 7, fy + staggerY);
      g2d.stroke();

      g2d.fillStyle = f.color;
      g2d.beginPath();
      g2d.roundRect(fx, fy + staggerY - flagH * 0.5, flagW, flagH, 5);
      g2d.fill();

      g2d.fillStyle = '#ffffff';
      g2d.font = 'bold 12px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g2d.textAlign = 'center';
      g2d.textBaseline = 'middle';
      const shortName = f.surface === 'plastic' ? '塑膠板' : f.label;
      g2d.fillText(shortName, fx + flagW * 0.5, fy + staggerY + 0.5);
    });

    // Support stack of wooden spacer blocks touching plank right tip
    const plankBottomAtTipY = tipY + Math.cos(rad) * 2;
    const stackH = Math.max(0, L.deskY - plankBottomAtTipY);
    if (stackH > 2) {
      const blockCount = Math.max(1, Math.round(stackH / 13));
      const exactBlockH = stackH / blockCount;
      for (let i = 0; i < blockCount; i++) {
        const by = L.deskY - (i + 1) * exactBlockH;
        g2d.fillStyle = i % 2 === 0 ? '#e3c397' : '#d6b180';
        g2d.strokeStyle = '#9e7748';
        g2d.lineWidth = 1.5;
        g2d.beginPath();
        g2d.roundRect(tipX - 16, by, 32, Math.max(2, exactBlockH - 0.5), 3);
        g2d.fill();
        g2d.stroke();
      }
    }

    // Draw inclined plank
    g2d.save();
    g2d.translate(L.pivotX, L.pivotY);
    g2d.rotate(-rad);

    const meta = surfaceMeta[st.surface];
    const plankThick = 14;
    const pGrad = g2d.createLinearGradient(0, -plankThick, 0, 2);
    pGrad.addColorStop(0, meta.light);
    pGrad.addColorStop(0.5, meta.color);
    pGrad.addColorStop(1, meta.dark);
    g2d.fillStyle = pGrad;
    g2d.strokeStyle = meta.dark;
    g2d.lineWidth = 2;
    g2d.beginPath();
    g2d.roundRect(-6, -plankThick, L.plankLen + 12, plankThick, 5);
    g2d.fill();
    g2d.stroke();

    // Surface texture cues
    if (st.surface === 'plastic') {
      g2d.strokeStyle = 'rgba(255, 255, 255, 0.75)';
      g2d.lineWidth = 2.5;
      g2d.beginPath();
      g2d.moveTo(14, -plankThick + 3);
      g2d.lineTo(L.plankLen - 14, -plankThick + 3);
      g2d.stroke();
    } else if (st.surface === 'sandpaper') {
      g2d.fillStyle = '#4a1c0d';
      for (let sx = 8; sx < L.plankLen - 6; sx += 7) {
        g2d.fillRect(sx, -plankThick - 1.5, 2.5, 2.5);
        g2d.fillRect(sx + 3, -plankThick + 2, 2, 2);
      }
    } else {
      g2d.strokeStyle = 'rgba(92, 48, 12, 0.35)';
      g2d.lineWidth = 1.2;
      g2d.beginPath();
      g2d.moveTo(16, -7);
      g2d.lineTo(L.plankLen - 16, -7);
      g2d.stroke();
    }

    // Surface badge on plank (positioned away from force labels)
    const badgeW = L.narrow ? 68 : 78;
    g2d.fillStyle = 'rgba(255,255,255,0.92)';
    g2d.beginPath();
    g2d.roundRect(L.plankLen * 0.68, 4, badgeW, 22, 6);
    g2d.fill();
    g2d.fillStyle = meta.dark;
    g2d.font = 'bold 13px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g2d.textAlign = 'center';
    g2d.textBaseline = 'middle';
    g2d.fillText(meta.name, L.plankLen * 0.68 + badgeW * 0.5, 15.5);

    g2d.restore();

    // Left hinge bracket fixed to desk
    g2d.fillStyle = '#4c6266';
    g2d.beginPath();
    g2d.moveTo(L.pivotX - 14, L.deskY);
    g2d.lineTo(L.pivotX + 14, L.deskY);
    g2d.lineTo(L.pivotX + 8, L.pivotY - 4);
    g2d.lineTo(L.pivotX - 8, L.pivotY - 4);
    g2d.closePath();
    g2d.fill();
    g2d.fillStyle = '#d7e6e8';
    g2d.beginPath();
    g2d.arc(L.pivotX, L.pivotY - 5, 4, 0, Math.PI * 2);
    g2d.fill();

    // Right end drag handle cue
    if (st.phase === 'act' && !st.sliding && !st.fallen) {
      const pulse = reducedMotion ? 0 : Math.sin(time * 4) * 2.5;
      g2d.fillStyle = 'rgba(31, 85, 92, 0.16)';
      g2d.beginPath();
      g2d.arc(tipX, tipY - 6, 18 + pulse, 0, Math.PI * 2);
      g2d.fill();
      g2d.fillStyle = '#1f555c';
      g2d.beginPath();
      g2d.arc(tipX, tipY - 6, 7, 0, Math.PI * 2);
      g2d.fill();
    }

    // Wooden block (on plank or fallen on desk)
    const blockSize = L.narrow ? 30 : 36;
    let bx, by, blockRot;
    if (!st.fallen) {
      const distPx = st.blockDist * L.plankLen;
      bx = L.pivotX + Math.cos(rad) * distPx - Math.sin(rad) * (14 + blockSize * 0.5);
      by = L.pivotY - Math.sin(rad) * distPx - Math.cos(rad) * (14 + blockSize * 0.5);
      blockRot = -rad;
    } else {
      bx = st.fallX;
      by = st.fallY;
      blockRot = 0;
    }

    // Speed lines when sliding
    if (st.sliding && !st.fallen) {
      const spdLen = Math.min(48, 12 + st.blockVel * 0.18);
      g2d.strokeStyle = 'rgba(47, 127, 193, 0.55)';
      g2d.lineWidth = 2.5;
      g2d.lineCap = 'round';
      for (let k = -1; k <= 1; k += 2) {
        const sx = bx + Math.sin(rad) * (k * 9) + Math.cos(rad) * 22;
        const sy = by + Math.cos(rad) * (k * 9) - Math.sin(rad) * 22;
        g2d.beginPath();
        g2d.moveTo(sx, sy);
        g2d.lineTo(sx + Math.cos(rad) * spdLen, sy - Math.sin(rad) * spdLen);
        g2d.stroke();
      }
    }

    // Heat waves during sliding friction
    st.heatWaves.forEach(hw => {
      const alpha = hw.life / hw.maxLife;
      g2d.strokeStyle = `rgba(224, 96, 58, ${alpha * 0.75})`;
      g2d.lineWidth = 2;
      g2d.beginPath();
      g2d.arc(hw.x, hw.y, 7, Math.PI * 1.1, Math.PI * 1.9);
      g2d.stroke();
    });

    // Draw wooden block
    g2d.save();
    g2d.translate(bx, by);
    g2d.rotate(blockRot);
    const bGrad = g2d.createLinearGradient(-blockSize * 0.5, -blockSize * 0.5, blockSize * 0.5, blockSize * 0.5);
    bGrad.addColorStop(0, '#f3cf98');
    bGrad.addColorStop(0.5, '#dfa862');
    bGrad.addColorStop(1, '#bd823c');
    g2d.fillStyle = bGrad;
    g2d.strokeStyle = '#7d4d1c';
    g2d.lineWidth = 2;
    g2d.beginPath();
    g2d.roundRect(-blockSize * 0.5, -blockSize * 0.5, blockSize, blockSize, 5);
    g2d.fill();
    g2d.stroke();

    // Wood grain on block
    g2d.strokeStyle = 'rgba(125, 77, 28, 0.35)';
    g2d.lineWidth = 1.4;
    g2d.beginPath();
    g2d.moveTo(-blockSize * 0.3, -6);
    g2d.quadraticCurveTo(0, -9, blockSize * 0.3, -5);
    g2d.moveTo(-blockSize * 0.3, 6);
    g2d.quadraticCurveTo(0, 9, blockSize * 0.3, 5);
    g2d.stroke();
    g2d.restore();

    // Force arrows parallel to slope (>= 1.5x block width) with well-separated labels
    if (!st.fallen) {
      const sinT = Math.sin(rad);
      const cosT = Math.cos(rad);
      const minLen = blockSize * 1.65;
      const K = L.narrow ? 125 : 155;
      const gravLen = Math.max(minLen, sinT * K + blockSize * 0.85);
      const muk = 0.8 * muS[st.surface];
      const fricLen = st.sliding ? Math.max(blockSize * 0.95, muk * cosT * K + blockSize * 0.35) : gravLen;

      // Parallel to plank: downhill (-cosT, +sinT), uphill (+cosT, -sinT)
      // Normal to plank: upward (-sinT, -cosT), downward (+sinT, +cosT)
      const startOff = blockSize * 0.56;
      const downX1 = bx - cosT * startOff;
      const downY1 = by + sinT * startOff;
      const downX2 = downX1 - cosT * gravLen;
      const downY2 = downY1 + sinT * gravLen;

      const upX1 = bx + cosT * startOff;
      const upY1 = by - sinT * startOff;
      const upX2 = upX1 + cosT * fricLen;
      const upY2 = upY1 - sinT * fricLen;

      // Place "重力往下拉" below the plank near the downhill arrow tip
      const gravPillX = downX2 + sinT * (blockSize * 0.5 + 34) - 8;
      const gravPillY = Math.min(L.deskY - 14, downY2 + cosT * (blockSize * 0.5 + 34));

      // Place "摩擦力" above the block near the uphill arrow tip
      const fricPillX = upX2 - sinT * (blockSize * 0.5 + 22);
      const fricPillY = Math.max(16, upY2 - cosT * (blockSize * 0.5 + 22));

      drawArrowWithPill(downX1, downY1, downX2, downY2, '#c2407a', '重力往下拉', gravPillX, gravPillY);
      drawArrowWithPill(upX1, upY1, upX2, upY2, '#e0603a', '摩擦力', fricPillX, fricPillY);
    }

    // Dust particles
    st.particles.forEach(p => {
      const alpha = Math.max(0, p.life / p.maxLife);
      g2d.fillStyle = `rgba(195, 165, 130, ${alpha})`;
      g2d.beginPath();
      g2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g2d.fill();
    });

    // Onomatopoeia "叩！"
    if (st.onomatopoeia) {
      const o = st.onomatopoeia;
      const alpha = Math.min(1, (o.life / o.maxLife) * 1.4);
      g2d.save();
      g2d.translate(o.x, o.y);
      g2d.scale(o.scale, o.scale);
      g2d.font = 'bold 24px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g2d.textAlign = 'center';
      g2d.textBaseline = 'middle';
      g2d.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
      g2d.lineWidth = 5;
      g2d.strokeText(o.text, 0, 0);
      g2d.fillStyle = `rgba(194, 64, 122, ${alpha})`;
      g2d.fillText(o.text, 0, 0);
      g2d.restore();
    }

    // Subtle impact flash
    if (st.flashT > 0 && !reducedMotion) {
      g2d.fillStyle = `rgba(255, 255, 255, ${(st.flashT / 0.14) * 0.25})`;
      g2d.fillRect(0, 0, L.w, L.h);
    }

    g2d.restore();
  }

  function resizeCanvas() {
    const rect = stage.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width));
    const ratio = w < 560 ? 1.4 : 2.0;
    const h = Math.max(240, Math.min(520, Math.round(w / ratio)));
    cssW = w;
    cssH = h;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.height = `${h}px`;
    g2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawScene();
  }

  const ro = new ResizeObserver(() => resizeCanvas());
  ro.observe(stage);

  // Event listeners with { signal: ctx.signal }
  const sig = { signal: ctx.signal };

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => goToStep(Number(btn.dataset.step)), sig);
  });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteIcon();
    }
  }, sig);

  choicesEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-choice]');
    if (!btn) return;
    st.guessIndex = Number(btn.dataset.choice);
    st.phase = 'act';
    syncUI();
  }, sig);

  raiseBtn.addEventListener('click', () => {
    if (st.phase === 'act' && !st.sliding && !st.fallen) setNotch(st.notch + 1, true);
  }, sig);

  lowerBtn.addEventListener('click', () => {
    if (st.phase === 'act' && !st.sliding && !st.fallen) setNotch(1, true);
  }, sig);

  demoBtn.addEventListener('click', () => startDemo(), sig);

  retryBtn.addEventListener('click', () => {
    resetBoardState(true);
    syncUI();
  }, sig);

  prevBtn.addEventListener('click', () => {
    if (st.step > 1) goToStep(st.step - 1);
  }, sig);

  nextBtn.addEventListener('click', () => {
    if (st.step < 3) goToStep(st.step + 1);
  }, sig);

  // Pointer drag on right end of plank
  function pointerToNotch(clientY) {
    const rect = canvas.getBoundingClientRect();
    const py = clientY - rect.top;
    const L = getLayout();
    const dy = L.pivotY - py;
    const sinVal = Math.max(0.05, Math.min(0.75, dy / L.plankLen));
    const deg = (Math.asin(sinVal) * 180) / Math.PI;
    return Math.max(1, Math.min(8, Math.round(deg / 5)));
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (st.phase !== 'act' || st.sliding || st.fallen || st.demoRunning) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const L = getLayout();
    const rad = (st.displayDeg * Math.PI) / 180;
    const tipX = L.pivotX + Math.cos(rad) * L.plankLen;
    const tipY = L.pivotY - Math.sin(rad) * L.plankLen;
    if (Math.hypot(px - tipX, py - tipY) <= 58 || px > L.pivotX + L.plankLen * 0.45) {
      st.dragging = true;
      canvas.setPointerCapture(e.pointerId);
      const targetN = pointerToNotch(e.clientY);
      if (targetN !== st.notch) setNotch(targetN, false);
    }
  }, sig);

  canvas.addEventListener('pointermove', (e) => {
    if (!st.dragging || st.sliding || st.fallen) return;
    const targetN = pointerToNotch(e.clientY);
    if (targetN !== st.notch) setNotch(targetN, false);
  }, sig);

  const endDrag = () => { st.dragging = false; };
  canvas.addEventListener('pointerup', endDrag, sig);
  canvas.addEventListener('pointercancel', endDrag, sig);

  // Keyboard controls
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      if (st.phase === 'act' && !st.sliding && !st.fallen) {
        e.preventDefault();
        setNotch(st.notch + 1, true);
      }
    } else if (e.key === 'ArrowDown') {
      if (st.phase === 'act' && !st.sliding && !st.fallen) {
        e.preventDefault();
        setNotch(1, true);
      }
    } else if (e.key === 'r' || e.key === 'R') {
      if (st.phase !== 'guess') {
        e.preventDefault();
        resetBoardState(true);
        syncUI();
      }
    }
  }, sig);

  // Poster preview mode
  if (ctx.shot === 'poster') {
    st.step = 1;
    st.surface = 'wood';
    st.phase = 'act';
    st.guessIndex = 1;
    st.notch = 5;
    st.angleDeg = 25;
    st.displayDeg = 25;
    st.sliding = true;
    st.blockDist = 0.44;
    st.blockVel = 95;
    st.slidAtNotch = 5;
    st.flags = [
      { surface: 'plastic', notch: 3, label: '光滑塑膠板', color: surfaceMeta.plastic.color },
      { surface: 'wood', notch: 5, label: '木板', color: surfaceMeta.wood.color }
    ];
  }

  syncUI();
  resizeCanvas();

  if (ctx.onTick) {
    ctx.onTick((dt) => {
      const dtSec = Math.min(0.05, (dt || 16.67) / 1000);
      tick(dtSec);
      drawScene();
    });
  }

  const getState = () => ({
    step: st.step,
    phase: st.phase,
    surface: st.surface,
    notch: st.notch,
    angleDeg: st.angleDeg,
    sliding: st.sliding,
    slidAtNotch: st.slidAtNotch,
    flags: st.flags.map(f => ({ ...f }))
  });

  (window.__labs ||= {})['L2_slide'] = {
    setStep(n) { goToStep(Number(n)); },
    setParam(key, value) {
      if (key === 'notch') {
        if (st.phase === 'guess') st.phase = 'act';
        setNotch(Number(value), false);
      } else if (key === 'surface' && surfaceMeta[value]) {
        st.surface = value;
        resetBoardState(st.phase !== 'guess');
        syncUI();
      } else if (key === 'phase' && ['guess', 'act', 'result'].includes(value)) {
        st.phase = value;
        syncUI();
      }
      drawScene();
    },
    run() { startDemo(); },
    state: getState
  };

  function reset() {
    st.flags = [];
    goToStep(1);
    drawScene();
  }

  function destroy() {
    ro.disconnect();
    st.demoRunning = false;
  }

  return { reset, destroy };
}
