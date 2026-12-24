export const css = ".lab{--bg-card:#ffffff;--bg-soft:#f4f8f8;--border:#d7e6e8;--ink:#1f3436;--ink-muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px;box-sizing:border-box}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-header{display:flex;align-items:center;justify-content:space-between;gap:8px}.ck-ui-tabs{display:flex;flex:1 1 auto;min-width:0;gap:6px;flex-wrap:nowrap}.ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px}.tab-short{display:none}@media (max-width:520px){.tab-full{display:none}.tab-short{display:inline}.ck-ui-tab{font-size:12px}}.stage-wrap{width:100%;background:var(--bg-soft);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden}.stage-canvas{display:block;width:100%;touch-action:none}.panels-grid{display:grid;grid-template-columns:1.25fr 1fr;gap:10px;align-items:start}@media (max-width:559px){.panels-grid{grid-template-columns:1fr}}.card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;gap:10px}.prompt-text{margin:0;font-size:16px;font-weight:700;line-height:1.45;color:var(--ink)}.result-text{margin:0;font-size:15px;font-weight:600;line-height:1.5;color:var(--primary);background:var(--primary-soft);padding:8px 10px;border-radius:10px}.quote-text{margin:0;font-size:14px;line-height:1.5;color:var(--ink-muted);border-left:3px solid var(--accent);padding-left:10px}.choice-row,.seg-row{display:flex;flex-wrap:nowrap;gap:6px;width:100%}.ck-ui-choice,.ck-ui-op,.ck-ui-sec{min-height:44px;white-space:nowrap}.choice-row .ck-ui-choice,.seg-row .ck-ui-op{flex:1 1 0;min-width:0}.op-stack{display:flex;flex-direction:column;gap:8px}.ctrl-label{font-size:13px;font-weight:600;color:var(--ink-muted)}.log-box{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:10px 12px}.log-title{font-size:13px;font-weight:700;color:var(--ink-muted);margin:0 0 6px 0}.log-table{width:100%;border-collapse:collapse;font-size:14px;text-align:center}.log-table th,.log-table td{padding:6px 8px;border-bottom:1px solid var(--border)}.log-table th{background:var(--bg-soft);color:var(--ink-muted);font-weight:700}.log-table tr:last-child td{border-bottom:none}.log-empty{font-size:13px;color:var(--ink-muted);margin:0}.ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;width:100%}.ck-ui-prev,.ck-ui-next{min-height:44px;white-space:nowrap}.is-hidden{display:none !important}";
export const html = "<div class=\"lab\"><div class=\"lab-header\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\"><span class=\"tab-full\">① 走路和跑步</span><span class=\"tab-short\">① 走和跑</span></button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\"><span class=\"tab-full\">② 為什麼要喘？</span><span class=\"tab-short\">② 為何喘</span></button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\"><span class=\"tab-full\">③ 休息恢復</span><span class=\"tab-short\">③ 休息恢復</span></button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"stage-wrap\"><canvas class=\"stage-canvas\" tabindex=\"0\" aria-label=\"小朋友活動與心跳呼吸觀察畫面\"></canvas></div><div class=\"panels-grid\"><div class=\"card msg-card\"><p class=\"prompt-text\" data-prompt></p><div class=\"choice-row\" data-choices></div><p class=\"result-text is-hidden\" data-result></p><p class=\"quote-text is-hidden\" data-quote></p></div><div class=\"card ctrl-card\"><div class=\"op-stack is-hidden\" data-ops><div class=\"ctrl-label\" data-act-label>選擇活動</div><div class=\"seg-row\" data-act-group><button type=\"button\" class=\"ck-ui-op is-on\" data-act=\"sit\">坐著休息</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"walk\">走路</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"run\">跑步</button></div><button type=\"button\" class=\"ck-ui-op\" data-minute>過 1 分鐘</button><button type=\"button\" class=\"ck-ui-op is-hidden\" data-demo>示範</button></div><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div></div><div class=\"log-box\"><p class=\"log-title\">觀察記錄表（每按「過 1 分鐘」記一列）</p><p class=\"log-empty\" data-log-empty>還沒有記錄，先完成猜測再按「過 1 分鐘」試試看！</p><table class=\"log-table is-hidden\" data-log-table><thead><tr><th>活動</th><th>心跳（下/分）</th><th>呼吸（次/分）</th></tr></thead><tbody data-log-body></tbody></table></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const TARGETS = {
    sit: { heart: 80, breath: 20, label: '坐著休息' },
    walk: { heart: 105, breath: 28, label: '走路' },
    run: { heart: 150, breath: 45, label: '跑步' }
  };

  const STEPS = {
    1: {
      question: '先猜猜看：從坐著變成跑步，心跳會？',
      choices: ['變快', '變慢', '不變'],
      answer: '變快',
      hintAct: '請切換「走路」和「跑步」，各按一次「過 1 分鐘」！',
      resultCorrect: '猜對了！跑步時身體需要更多氧氣，心跳和呼吸都變快了！',
      resultWrong: '原來是變快！跑步時身體需要更多氧氣，心跳和呼吸都變快了！',
      quote: '課本說：「她的活動量越大，身體需要的氧氣就越多。她的脈搏和呼吸速率也會隨之上升。」'
    },
    2: {
      question: '先猜猜看：跑步時腿的肌肉需要的氧氣？',
      choices: ['比較多', '比較少'],
      answer: '比較多',
      hintAct: '按「示範」，看看氧氣怎麼從肺送到腿的肌肉！',
      resultCorrect: '猜對了！肌肉越努力，需要越多氧氣，所以要呼吸得更快、心臟跳得更快來送氧氣。',
      resultWrong: '其實是比較多！肌肉越努力，需要越多氧氣，所以要呼吸得更快、心臟跳得更快來送氧氣。',
      quote: '課本說：「人體能夠感知何時需要更多氧氣，而呼吸作用也會隨之增加。」'
    },
    3: {
      question: '先猜猜看：停下來休息後，心跳會？',
      choices: ['馬上變回 80', '慢慢變回來', '一直很快'],
      answer: '慢慢變回來',
      hintAct: '切換到「坐著休息」，再按「過 1 分鐘」至少 3 次看看！',
      resultCorrect: '猜對了！休息時身體需要的氧氣變少，心跳和呼吸慢慢變回來。',
      resultWrong: '不會馬上變回 80 喔！休息時身體需要的氧氣變少，心跳和呼吸慢慢變回來。',
      quote: '課本說：「當你靜止時，你的身體需要的氧氣較少，你的脈搏會減慢。」'
    }
  };

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sig = ctx.signal;

  const st = {
    step: 1,
    phase: 'guess',
    guess: null,
    activity: 'sit',
    heart: 80,
    breath: 20,
    targetHeart: 80,
    targetBreath: 20,
    fromHeart: 80,
    fromBreath: 20,
    toHeart: 80,
    toBreath: 20,
    animProgress: 1,
    minutes: 0,
    clockAngle: 0,
    clockFrom: 0,
    clockTo: 0,
    log: [],
    triedWalk: false,
    triedRun: false,
    restClicks: 0,
    demoActive: false,
    demoTimer: 0,
    beatPhase: 0,
    beatPulse: 0,
    breathPhase: 0,
    scrollX: 0,
    blinkTimer: 2.5,
    isBlinking: false,
    ecgPoints: new Array(90).fill(0),
    ecgCursor: 0,
    o2Particles: [],
    muscleSparks: [],
    popups: []
  };

  const canvas = root.querySelector('.stage-canvas');
  const g = canvas.getContext('2d');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const promptEl = root.querySelector('[data-prompt]');
  const choicesEl = root.querySelector('[data-choices]');
  const resultEl = root.querySelector('[data-result]');
  const quoteEl = root.querySelector('[data-quote]');
  const opsEl = root.querySelector('[data-ops]');
  const actLabelEl = root.querySelector('[data-act-label]');
  const actGroupEl = root.querySelector('[data-act-group]');
  const actBtns = Array.from(root.querySelectorAll('[data-act]'));
  const minuteBtn = root.querySelector('[data-minute]');
  const demoBtn = root.querySelector('[data-demo]');
  const retryBtn = root.querySelector('[data-retry]');
  const logEmptyEl = root.querySelector('[data-log-empty]');
  const logTableEl = root.querySelector('[data-log-table]');
  const logBodyEl = root.querySelector('[data-log-body]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  let cssW = 640;
  let cssH = 360;

  function playTone(freq, dur, type = 'sine', vol = 0.06) {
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

  function addPopup(text, x, y) {
    if (reducedMotion) return;
    st.popups.push({ text, x, y, life: 1.0 });
  }

  function spawnO2(mode, side) {
    st.o2Particles.push({
      mode,
      side: side || 'main',
      t: 0,
      speed: mode === 'run' ? 0.85 : 0.45,
      jitter: (Math.random() - 0.5) * 6
    });
  }

  function spawnSpark(x, y) {
    if (reducedMotion) return;
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI * 2 * i) / 4 + Math.random() * 0.5;
      st.muscleSparks.push({
        x, y,
        vx: Math.cos(a) * 24,
        vy: Math.sin(a) * 24,
        life: 0.55
      });
    }
  }

  function setupStep(n, preserveLog = true) {
    st.step = Math.max(1, Math.min(3, n));
    st.phase = 'guess';
    st.guess = null;
    st.animProgress = 1;
    st.demoActive = false;
    st.demoTimer = 0;
    st.o2Particles = [];
    st.muscleSparks = [];
    st.popups = [];
    if (!preserveLog) {
      st.log = [];
      st.minutes = 0;
      st.clockAngle = 0;
      st.clockFrom = 0;
      st.clockTo = 0;
    }
    if (st.step === 1) {
      st.activity = 'sit';
      st.heart = 80;
      st.breath = 20;
      st.triedWalk = false;
      st.triedRun = false;
    } else if (st.step === 2) {
      st.activity = 'run';
      st.heart = 150;
      st.breath = 45;
    } else {
      st.activity = 'run';
      st.heart = 150;
      st.breath = 45;
      st.restClicks = 0;
    }
    st.targetHeart = TARGETS[st.activity].heart;
    st.targetBreath = TARGETS[st.activity].breath;
    st.fromHeart = st.heart;
    st.fromBreath = st.breath;
    st.toHeart = st.heart;
    st.toBreath = st.breath;
    syncUI();
  }

  function setActivity(act) {
    if (!TARGETS[act]) return;
    st.activity = act;
    st.targetHeart = TARGETS[act].heart;
    st.targetBreath = TARGETS[act].breath;
    syncUI();
  }

  function triggerMinute() {
    if (st.phase === 'guess') return;
    st.minutes += 1;
    st.fromHeart = st.heart;
    st.fromBreath = st.breath;
    if (st.step === 3 && st.activity === 'sit') {
      st.toHeart = Math.round(st.heart + (80 - st.heart) * 0.5);
      st.toBreath = Math.round(st.breath + (20 - st.breath) * 0.5);
    } else {
      st.toHeart = st.targetHeart;
      st.toBreath = st.targetBreath;
    }
    st.animProgress = 0;
    st.clockFrom = st.clockAngle;
    st.clockTo = st.clockAngle + Math.PI * 2;
    playTone(520, 0.14, 'triangle', 0.07);

    st.log.push({
      activity: TARGETS[st.activity].label,
      heart: st.toHeart,
      breath: st.toBreath
    });
    if (st.log.length > 6) st.log.shift();

    if (st.step === 1) {
      if (st.activity === 'walk') st.triedWalk = true;
      if (st.activity === 'run') st.triedRun = true;
      if (st.triedWalk && st.triedRun) {
        st.phase = 'done';
      } else {
        st.phase = 'act';
      }
    } else if (st.step === 3) {
      if (st.activity === 'sit') {
        st.restClicks += 1;
        if (st.restClicks >= 3) st.phase = 'done';
      }
    }
    syncUI();
  }

  function triggerDemo() {
    if (st.phase === 'guess') return;
    st.demoActive = true;
    st.demoTimer = 6.0;
    st.o2Particles = [];
    playTone(580, 0.16, 'triangle', 0.07);
    syncUI();
  }

  function selectGuess(val) {
    st.guess = val;
    if (st.phase === 'guess') {
      st.phase = 'act';
    }
    playTone(val === STEPS[st.step].answer ? 660 : 380, 0.12, 'sine', 0.06);
    syncUI();
  }

  function syncUI() {
    const info = STEPS[st.step];
    tabs.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === st.step);
      btn.setAttribute('aria-selected', s === st.step ? 'true' : 'false');
    });
    if (muteBtn && ctx.audio) {
      muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
    }

    promptEl.textContent = info.question;
    choicesEl.innerHTML = '';
    info.choices.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (st.guess === c ? ' is-selected' : '');
      b.textContent = c;
      b.addEventListener('click', () => selectGuess(c), { signal: sig });
      choicesEl.appendChild(b);
    });

    const guessed = st.phase !== 'guess';
    opsEl.classList.toggle('is-hidden', !guessed);

    if (st.step === 2) {
      actLabelEl.classList.add('is-hidden');
      actGroupEl.classList.add('is-hidden');
      minuteBtn.classList.add('is-hidden');
      demoBtn.classList.remove('is-hidden');
      demoBtn.classList.toggle('is-on', st.demoActive);
    } else {
      actLabelEl.classList.remove('is-hidden');
      actGroupEl.classList.remove('is-hidden');
      minuteBtn.classList.remove('is-hidden');
      demoBtn.classList.add('is-hidden');
      actBtns.forEach(b => {
        b.classList.toggle('is-on', b.dataset.act === st.activity);
      });
    }

    if (st.phase === 'done') {
      const right = st.guess === info.answer;
      resultEl.textContent = right ? info.resultCorrect : info.resultWrong;
      resultEl.classList.remove('is-hidden');
      quoteEl.textContent = info.quote;
      quoteEl.classList.remove('is-hidden');
    } else if (st.phase === 'act') {
      let msg = info.hintAct;
      if (st.step === 1 && (st.triedWalk || st.triedRun)) {
        msg = st.triedWalk
          ? '試過走路了！再切換到「跑步」按「過 1 分鐘」看看。'
          : '試過跑步了！再切換到「走路」按「過 1 分鐘」看看。';
      } else if (st.step === 3) {
        if (st.activity !== 'sit') {
          msg = '先點「坐著休息」，再按「過 1 分鐘」！';
        } else if (st.restClicks > 0) {
          msg = `已經休息 ${st.restClicks} 分鐘了（還差 ${3 - st.restClicks} 次），繼續按「過 1 分鐘」！`;
        }
      } else if (st.step === 2 && st.demoActive) {
        msg = `左右對比示範中（剩 ${Math.ceil(st.demoTimer)} 秒）……`;
      }
      resultEl.textContent = msg;
      resultEl.classList.remove('is-hidden');
      quoteEl.classList.add('is-hidden');
    } else {
      resultEl.classList.add('is-hidden');
      quoteEl.classList.add('is-hidden');
    }

    if (st.log.length === 0) {
      logEmptyEl.classList.remove('is-hidden');
      logTableEl.classList.add('is-hidden');
    } else {
      logEmptyEl.classList.add('is-hidden');
      logTableEl.classList.remove('is-hidden');
      logBodyEl.innerHTML = st.log.map(r =>
        `<tr><td>${r.activity}</td><td>${r.heart}</td><td>${r.breath}</td></tr>`
      ).join('');
    }

    prevBtn.disabled = st.step === 1;
    nextBtn.disabled = st.step === 3;
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    cssW = Math.max(300, Math.round(rect.width || 640));
    if (cssW < 560) {
      cssH = 440;
    } else {
      cssH = Math.max(240, Math.min(520, Math.round((cssW * 9) / 16)));
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = cssH + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function roundRect(ctx2d, x, y, w, h, r) {
    ctx2d.beginPath();
    ctx2d.moveTo(x + r, y);
    ctx2d.arcTo(x + w, y, x + w, y + h, r);
    ctx2d.arcTo(x + w, y + h, x, y + h, r);
    ctx2d.arcTo(x, y + h, x, y, r);
    ctx2d.arcTo(x, y, x + w, y, r);
    ctx2d.closePath();
  }

  function drawHeartShape(ctx2d, cx, cy, size, fill) {
    ctx2d.save();
    ctx2d.translate(cx, cy);
    ctx2d.beginPath();
    const s = size;
    ctx2d.moveTo(0, s * 0.35);
    ctx2d.bezierCurveTo(-s * 0.95, -s * 0.35, -s * 0.55, -s * 1.05, 0, -s * 0.45);
    ctx2d.bezierCurveTo(s * 0.55, -s * 1.05, s * 0.95, -s * 0.35, 0, s * 0.35);
    ctx2d.fillStyle = fill;
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(-s * 0.28, -s * 0.42, s * 0.14, 0, Math.PI * 2);
    ctx2d.fillStyle = 'rgba(255,255,255,0.55)';
    ctx2d.fill();
    ctx2d.restore();
  }

  function drawLungs(ctx2d, cx, cy, scale, inflate, showO2Dots) {
    ctx2d.save();
    ctx2d.translate(cx, cy);
    ctx2d.scale(scale, scale);

    ctx2d.strokeStyle = '#e07a8c';
    ctx2d.lineWidth = 4;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(0, -24);
    ctx2d.lineTo(0, -6);
    ctx2d.lineTo(-10, 4);
    ctx2d.moveTo(0, -6);
    ctx2d.lineTo(10, 4);
    ctx2d.stroke();

    const rx = 14 + inflate * 4.5;
    const ry = 20 + inflate * 5;
    const grad = ctx2d.createRadialGradient(-6, -2, 2, 0, 2, 26);
    grad.addColorStop(0, '#ffb3c1');
    grad.addColorStop(1, '#fb6f92');

    [-1, 1].forEach(dir => {
      ctx2d.save();
      ctx2d.translate(dir * (14 + inflate * 2), 4);
      ctx2d.rotate(dir * 0.12);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx2d.fillStyle = grad;
      ctx2d.fill();
      ctx2d.strokeStyle = '#d94e6f';
      ctx2d.lineWidth = 1.5;
      ctx2d.stroke();

      if (showO2Dots) {
        const count = Math.round(3 + inflate * 5);
        for (let i = 0; i < count; i++) {
          const ox = Math.sin(i * 2.1 + inflate * 3) * (rx * 0.5);
          const oy = Math.cos(i * 1.7) * (ry * 0.45);
          ctx2d.beginPath();
          ctx2d.arc(ox, oy, 2.3, 0, Math.PI * 2);
          ctx2d.fillStyle = '#e0f7ff';
          ctx2d.fill();
        }
      }
      ctx2d.restore();
    });
    ctx2d.restore();
  }

  function drawParkScene(x, y, w, h) {
    g.save();
    roundRect(g, x, y, w, h, 12);
    g.clip();

    const sky = g.createLinearGradient(x, y, x, y + h * 0.72);
    sky.addColorStop(0, '#cbeeff');
    sky.addColorStop(1, '#eef9ff');
    g.fillStyle = sky;
    g.fillRect(x, y, w, h * 0.72);

    // Clouds
    g.fillStyle = 'rgba(255,255,255,0.85)';
    [0.2, 0.65].forEach((cxRatio, idx) => {
      const cx = x + ((w * cxRatio - st.scrollX * 0.15 + w * 2) % w);
      const cy = y + 26 + idx * 16;
      g.beginPath();
      g.arc(cx, cy, 14, 0, Math.PI * 2);
      g.arc(cx + 14, cy - 3, 17, 0, Math.PI * 2);
      g.arc(cx + 30, cy, 13, 0, Math.PI * 2);
      g.fill();
    });

    // Distant hills
    g.fillStyle = '#b7e4c7';
    g.beginPath();
    g.moveTo(x, y + h * 0.68);
    g.quadraticCurveTo(x + w * 0.3, y + h * 0.48, x + w * 0.6, y + h * 0.65);
    g.quadraticCurveTo(x + w * 0.85, y + h * 0.52, x + w, y + h * 0.66);
    g.lineTo(x + w, y + h);
    g.lineTo(x, y + h);
    g.fill();

    // Grass & Path
    const groundY = y + h * 0.66;
    g.fillStyle = '#95d5b2';
    g.fillRect(x, groundY, w, h - (groundY - y));
    const pathY = y + h * 0.76;
    g.fillStyle = '#f3e9d2';
    g.fillRect(x, pathY, w, h * 0.18);

    // Scrolling path dashes
    g.fillStyle = '#d8cbb0';
    const step = 46;
    const off = st.scrollX % step;
    for (let px = x - off; px < x + w; px += step) {
      g.fillRect(px, pathY + h * 0.08, 22, 4);
    }

    // Distant Bus Stop & Trees
    const bgSpan = Math.max(w, 380);
    const busX = x + ((bgSpan * 0.82 - st.scrollX * 0.55 + bgSpan * 4) % bgSpan);
    g.fillStyle = '#6c757d';
    g.fillRect(busX, groundY - 34, 3, 38);
    g.fillStyle = '#ff9f1c';
    roundRect(g, busX - 11, groundY - 46, 25, 16, 4);
    g.fill();
    g.fillStyle = '#ffffff';
    g.font = 'bold 13px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText('公車', busX + 1.5, groundY - 34);

    [0.18, 0.54].forEach(tr => {
      const tx = x + ((bgSpan * tr - st.scrollX * 0.75 + bgSpan * 4) % bgSpan);
      g.fillStyle = '#8d6e63';
      g.fillRect(tx - 4, groundY - 26, 8, 30);
      g.fillStyle = '#52b788';
      g.beginPath();
      g.arc(tx, groundY - 36, 20, 0, Math.PI * 2);
      g.fill();
    });

    // Speed lines when running
    if (st.activity === 'run' && !reducedMotion) {
      g.strokeStyle = 'rgba(31, 85, 92, 0.25)';
      g.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const ly = y + 48 + i * 38;
        const lx = x + ((w - ((st.scrollX * 2.2 + i * 95) % w)));
        g.beginPath();
        g.moveTo(lx, ly);
        g.lineTo(lx + 34, ly);
        g.stroke();
      }
    }

    // Activity badge top-left
    g.fillStyle = 'rgba(255,255,255,0.88)';
    roundRect(g, x + 10, y + 10, 108, 28, 14);
    g.fill();
    g.fillStyle = '#1f555c';
    g.font = 'bold 14px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText(TARGETS[st.activity].label, x + 64, y + 29);

    // Draw Child Character
    const charX = st.step === 2 ? x + w * 0.34 : x + w * 0.44;
    const charBaseY = pathY + h * 0.1;
    drawChild(charX, charBaseY, h);

    // Step 2: Enlarged Chest & Muscle Oxygen Flow Callout or Side-by-Side Demo
    if (st.step === 2) {
      if (st.demoActive) {
        drawStep2DemoOverlay(x, y, w, h);
      } else {
        drawStep2Callout(charX, charBaseY, x, y, w, h);
      }
    }

    // Popups
    st.popups.forEach(p => {
      g.save();
      g.globalAlpha = Math.max(0, p.life);
      g.font = 'bold 15px system-ui, sans-serif';
      g.fillStyle = '#e63946';
      g.textAlign = 'center';
      g.fillText(p.text, p.x, p.y - (1 - p.life) * 18);
      g.restore();
    });

    g.restore();
  }

  function drawChild(cx, footY, sceneH) {
    const s = Math.max(0.82, Math.min(1.12, sceneH / 270));
    const phase = st.scrollX * 0.08;
    const bob = st.activity === 'sit' ? 0 : Math.abs(Math.sin(phase)) * (st.activity === 'run' ? 7 : 3);

    g.save();
    g.translate(cx, footY - bob);
    g.scale(s, s);

    // Bench if sitting
    if (st.activity === 'sit') {
      g.fillStyle = '#b08968';
      roundRect(g, -34, -36, 68, 8, 3);
      g.fill();
      g.fillRect(-26, -28, 6, 28);
      g.fillRect(20, -28, 6, 28);
    }

    // Legs
    g.strokeStyle = '#2b4c7e';
    g.lineWidth = 10;
    g.lineCap = 'round';
    if (st.activity === 'sit') {
      g.beginPath();
      g.moveTo(-6, -38);
      g.lineTo(14, -36);
      g.lineTo(16, -6);
      g.stroke();
    } else {
      const swing = Math.sin(phase) * (st.activity === 'run' ? 22 : 11);
      g.beginPath();
      g.moveTo(-4, -40);
      g.lineTo(-4 - swing, -6);
      g.moveTo(4, -40);
      g.lineTo(4 + swing, -6);
      g.stroke();

      // Step 2: Muscle oxygen glow on legs
      if (st.step === 2) {
        g.fillStyle = 'rgba(255, 209, 102, 0.75)';
        g.beginPath();
        g.arc(4 + swing * 0.6, -20, 7 + st.beatPulse * 3, 0, Math.PI * 2);
        g.fill();
      }
    }

    // Torso
    g.fillStyle = '#4ea8de';
    roundRect(g, -24, -104, 48, 66, 16);
    g.fill();

    // Translucent Chest X-Ray Window
    const winR = st.step === 2 ? 26 : 21;
    const winY = -72;
    g.fillStyle = 'rgba(255, 255, 255, 0.92)';
    g.beginPath();
    g.arc(0, winY, winR, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#1f555c';
    g.lineWidth = 2;
    g.stroke();

    // Lungs & Heart inside chest window
    const inflate = 0.5 - 0.5 * Math.cos(st.breathPhase * Math.PI * 2);
    drawLungs(g, 0, winY + 2, st.step === 2 ? 0.62 : 0.5, inflate, true);
    const hScale = 1 + st.beatPulse * 0.25;
    drawHeartShape(g, 2, winY + 5, 9 * hScale, '#e63946');

    // Head
    g.fillStyle = '#ffddb3';
    g.beginPath();
    g.arc(0, -128, 22, 0, Math.PI * 2);
    g.fill();

    // Hair
    g.fillStyle = '#3d2c2e';
    g.beginPath();
    g.arc(0, -132, 22, Math.PI, Math.PI * 2);
    g.fill();

    // Eyes & Mouth
    g.fillStyle = '#1f3436';
    if (st.isBlinking) {
      g.fillRect(-9, -129, 5, 2);
      g.fillRect(5, -129, 5, 2);
    } else {
      g.beginPath();
      g.arc(-6, -128, 2.3, 0, Math.PI * 2);
      g.arc(7, -128, 2.3, 0, Math.PI * 2);
      g.fill();
    }
    // Rosy cheeks when active
    if (st.activity !== 'sit') {
      g.fillStyle = st.activity === 'run' ? 'rgba(230,57,70,0.45)' : 'rgba(230,57,70,0.25)';
      g.beginPath();
      g.arc(-11, -122, 4, 0, Math.PI * 2);
      g.arc(12, -122, 4, 0, Math.PI * 2);
      g.fill();
    }
    // Mouth (open when breathing hard)
    g.strokeStyle = '#1f3436';
    g.lineWidth = 2;
    g.beginPath();
    if (st.activity === 'run') {
      g.arc(2, -119, 4, 0, Math.PI * 2);
      g.stroke();
    } else {
      g.arc(2, -121, 5, 0.15 * Math.PI, 0.85 * Math.PI);
      g.stroke();
    }

    // Flowing O2 dots from nose into lungs during inhale
    st.o2Particles.forEach(p => {
      if (p.side !== 'main') return;
      const py = -120 + p.t * 48;
      const px = 4 - p.t * 4 + p.jitter * p.t;
      g.fillStyle = '#00b4d8';
      g.beginPath();
      g.arc(px, py, 3.2, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(px - 1, py - 1, 1.2, 0, Math.PI * 2);
      g.fill();
    });

    // Arms
    g.strokeStyle = '#ffddb3';
    g.lineWidth = 7;
    const armSwing = st.activity === 'sit' ? 0 : -Math.sin(phase) * (st.activity === 'run' ? 18 : 9);
    g.beginPath();
    g.moveTo(0, -94);
    g.lineTo(armSwing + 10, -72);
    g.stroke();

    g.restore();

    // Muscle sparks
    st.muscleSparks.forEach(sp => {
      g.save();
      g.globalAlpha = Math.max(0, sp.life / 0.55);
      g.fillStyle = '#ffb703';
      g.beginPath();
      g.arc(sp.x, sp.y, 3.5, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });
  }

  function drawStep2Callout(charX, footY, x, y, w, h) {
    const boxW = Math.min(156, w * 0.44);
    const boxH = h - 24;
    const bx = x + w - boxW - 10;
    const by = y + 12;

    g.fillStyle = 'rgba(255,255,255,0.94)';
    roundRect(g, bx, by, boxW, boxH, 12);
    g.fill();
    g.strokeStyle = '#1f555c';
    g.lineWidth = 1.5;
    g.stroke();

    g.fillStyle = '#1f555c';
    g.font = 'bold 13px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText('氧氣送去肌肉', bx + boxW / 2, by + 20);

    const inflate = 0.5 - 0.5 * Math.cos(st.breathPhase * Math.PI * 2);
    drawLungs(g, bx + boxW * 0.35, by + 56, 0.62, inflate, true);
    drawHeartShape(g, bx + boxW * 0.68, by + 60, 11 * (1 + st.beatPulse * 0.25), '#e63946');

    // Blood vessel path to leg muscle
    const mY = by + boxH - 34;
    g.strokeStyle = '#e63946';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(bx + boxW * 0.68, by + 72);
    g.lineTo(bx + boxW * 0.5, mY);
    g.stroke();

    // O2 dots moving along vessel to muscle
    const phase = (performance.now() * 0.0018) % 1;
    for (let i = 0; i < 3; i++) {
      const t = (phase + i / 3) % 1;
      const ox = bx + boxW * (0.68 - 0.18 * t);
      const oy = by + 72 + (mY - (by + 72)) * t;
      g.fillStyle = '#00b4d8';
      g.beginPath();
      g.arc(ox, oy, 4, 0, Math.PI * 2);
      g.fill();
    }

    // Leg muscle oval
    g.fillStyle = '#f28482';
    roundRect(g, bx + 18, mY - 12, boxW - 36, 24, 12);
    g.fill();
    g.fillStyle = '#ffffff';
    g.font = 'bold 13px system-ui, sans-serif';
    g.fillText('腿部肌肉用掉 O₂', bx + boxW / 2, mY + 5);
  }

  function drawStep2DemoOverlay(x, y, w, h) {
    const pad = 10;
    const gap = 8;
    const colW = (w - pad * 2 - gap) / 2;
    const colH = h - pad * 2;
    const panels = [
      { title: '坐著（氧氣少）', rate: 0.4, dots: 2, bg: '#f4f8f8' },
      { title: '跑步（氧氣多）', rate: 1.0, dots: 6, bg: '#fff5f5' }
    ];

    panels.forEach((p, idx) => {
      const px = x + pad + idx * (colW + gap);
      const py = y + pad;
      g.fillStyle = p.bg;
      roundRect(g, px, py, colW, colH, 10);
      g.fill();
      g.strokeStyle = idx === 1 ? '#e63946' : '#5e7376';
      g.lineWidth = 2;
      g.stroke();

      g.fillStyle = '#1f3436';
      g.font = 'bold 13px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText(p.title, px + colW / 2, py + 20);

      const inf = 0.5 - 0.5 * Math.cos(st.breathPhase * Math.PI * 2 * p.rate);
      drawLungs(g, px + colW * 0.35, py + 62, 0.58, inf, true);
      drawHeartShape(g, px + colW * 0.72, py + 65, 10 * (1 + st.beatPulse * 0.22 * p.rate), '#e63946');

      const mY = py + colH - 28;
      g.strokeStyle = '#e63946';
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(px + colW * 0.72, py + 76);
      g.lineTo(px + colW * 0.5, mY);
      g.stroke();

      const baseT = (performance.now() * 0.0012 * p.rate) % 1;
      for (let i = 0; i < p.dots; i++) {
        const t = (baseT + i / p.dots) % 1;
        const ox = px + colW * (0.72 - 0.22 * t);
        const oy = py + 76 + (mY - (py + 76)) * t;
        g.fillStyle = '#00b4d8';
        g.beginPath();
        g.arc(ox, oy, 3.8, 0, Math.PI * 2);
        g.fill();
      }

      g.fillStyle = '#f28482';
      roundRect(g, px + 10, mY - 11, colW - 20, 22, 10);
      g.fill();
      g.fillStyle = '#ffffff';
      g.font = 'bold 13px system-ui, sans-serif';
      g.fillText(idx === 1 ? '大量 O₂ 閃光！' : '少量 O₂', px + colW / 2, mY + 4);
    });
  }

  function drawGaugesAndClock(x, y, w, h, isStacked) {
    const pad = 8;
    const clockH = isStacked ? 42 : 48;
    const availH = h - clockH - pad;

    if (isStacked) {
      // Two gauges side by side + clock bar at bottom
      const gap = 8;
      const gw = (w - gap) / 2;
      drawHeartGauge(x, y, gw, availH, true);
      drawBreathGauge(x + gw + gap, y, gw, availH, true);
      drawClockBar(x, y + availH + pad, w, clockH);
    } else {
      const gap = 8;
      const gh = (availH - gap) / 2;
      drawHeartGauge(x, y, w, gh, false);
      drawBreathGauge(x, y + gh + gap, w, gh, false);
      drawClockBar(x, y + availH + pad, w, clockH);
    }
  }

  function drawHeartGauge(x, y, w, h, compact) {
    g.fillStyle = '#ffffff';
    roundRect(g, x, y, w, h, 12);
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    g.stroke();

    g.fillStyle = '#1f3436';
    g.font = 'bold 13px system-ui, sans-serif';
    g.textAlign = 'left';
    g.fillText('心跳（每分鐘幾下）', x + 10, y + 20);

    const pulseScale = 1 + st.beatPulse * 0.24;
    drawHeartShape(g, x + 28, y + (compact ? 54 : 52), 14 * pulseScale, '#e63946');

    g.fillStyle = '#e63946';
    g.font = 'bold 30px system-ui, sans-serif';
    g.fillText(String(st.heart), x + 52, y + (compact ? 62 : 60));

    // ECG line at bottom of heart card
    const ecgX = x + 10;
    const ecgW = w - 20;
    const ecgY = y + h - 22;
    g.strokeStyle = '#2a9d8f';
    g.lineWidth = 2;
    g.beginPath();
    const len = st.ecgPoints.length;
    for (let i = 0; i < len; i++) {
      const idx = (st.ecgCursor + i) % len;
      const px = ecgX + (i / (len - 1)) * ecgW;
      const py = ecgY - st.ecgPoints[idx] * 16;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.stroke();
  }

  function drawBreathGauge(x, y, w, h, compact) {
    g.fillStyle = '#ffffff';
    roundRect(g, x, y, w, h, 12);
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    g.stroke();

    g.fillStyle = '#1f3436';
    g.font = 'bold 13px system-ui, sans-serif';
    g.textAlign = 'left';
    g.fillText('呼吸（每分鐘幾次）', x + 10, y + 20);

    const inflate = 0.5 - 0.5 * Math.cos(st.breathPhase * Math.PI * 2);
    drawLungs(g, x + 32, y + (compact ? 56 : 54), 0.62, inflate, false);

    g.fillStyle = '#1f555c';
    g.font = 'bold 30px system-ui, sans-serif';
    g.fillText(String(st.breath), x + 64, y + (compact ? 62 : 60));

    // Breath bar indicator
    const barX = x + 12;
    const barW = w - 24;
    const barY = y + h - 16;
    g.fillStyle = '#e6f5f7';
    roundRect(g, barX, barY, barW, 8, 4);
    g.fill();
    g.fillStyle = '#38bdf8';
    roundRect(g, barX, barY, Math.max(10, barW * inflate), 8, 4);
    g.fill();
  }

  function drawClockBar(x, y, w, h) {
    g.fillStyle = '#ffffff';
    roundRect(g, x, y, w, h, 12);
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    g.stroke();

    const cx = x + 24;
    const cy = y + h / 2;
    const r = 14;
    g.fillStyle = '#f4f8f8';
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#1f555c';
    g.lineWidth = 2;
    g.stroke();

    const ang = st.clockAngle - Math.PI / 2;
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(ang) * (r - 3), cy + Math.sin(ang) * (r - 3));
    g.stroke();

    g.fillStyle = '#1f3436';
    g.font = 'bold 14px system-ui, sans-serif';
    g.textAlign = 'left';
    g.fillText(`時間：已過 ${st.minutes} 分鐘`, x + 46, cy + 5);
  }

  function render() {
    g.clearRect(0, 0, cssW, cssH);
    const pad = 10;
    if (cssW < 560) {
      const topH = 236;
      drawParkScene(pad, pad, cssW - pad * 2, topH);
      drawGaugesAndClock(pad, pad + topH + 8, cssW - pad * 2, cssH - topH - pad * 2 - 8, true);
    } else {
      const leftW = Math.round((cssW - pad * 3) * 0.54);
      const rightW = cssW - pad * 3 - leftW;
      drawParkScene(pad, pad, leftW, cssH - pad * 2);
      drawGaugesAndClock(pad * 2 + leftW, pad, rightW, cssH - pad * 2, false);
    }
  }

  function tick(dtMs) {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);

    // Smooth 3-second value & clock interpolation
    if (st.animProgress < 1) {
      st.animProgress = Math.min(1, st.animProgress + dt / 3.0);
      const ease = 1 - Math.pow(1 - st.animProgress, 2);
      st.heart = Math.round(st.fromHeart + (st.toHeart - st.fromHeart) * ease);
      st.breath = Math.round(st.fromBreath + (st.toBreath - st.fromBreath) * ease);
      st.clockAngle = st.clockFrom + (st.clockTo - st.clockFrom) * ease;
    }

    // Step 2 demo countdown
    if (st.demoActive) {
      st.demoTimer -= dt;
      if (st.demoTimer <= 0) {
        st.demoTimer = 0;
        st.demoActive = false;
        st.phase = 'done';
        syncUI();
      } else if (Math.floor((st.demoTimer + dt)) !== Math.floor(st.demoTimer)) {
        syncUI();
      }
    }

    // Heartbeat cycle: period = 60 / heart
    const prevBeat = st.beatPhase;
    st.beatPhase += dt * (st.heart / 60);
    let ecgVal = 0;
    if (st.beatPhase >= 1) {
      st.beatPhase %= 1;
      st.beatPulse = 1.0;
      ecgVal = 1.0;
      playTone(130 + st.heart * 0.4, 0.06, 'sine', 0.025);
      if (st.step === 2 && !st.demoActive) {
        addPopup('噗通！', cssW < 560 ? cssW * 0.34 : cssW * 0.22, 135);
      }
    } else if (prevBeat < 0.12 && st.beatPhase >= 0.12) {
      ecgVal = -0.35;
    }
    st.beatPulse = Math.max(0, st.beatPulse - dt * 4.5);
    st.ecgPoints[st.ecgCursor] = ecgVal;
    st.ecgCursor = (st.ecgCursor + 1) % st.ecgPoints.length;

    // Breath cycle: period = 60 / breath
    const prevBreath = st.breathPhase;
    st.breathPhase = (st.breathPhase + dt * (st.breath / 60)) % 1;
    if (prevBreath > 0.5 && st.breathPhase <= 0.5) {
      // Start of inhale: spawn O2 dots
      const count = st.activity === 'run' ? 3 : st.activity === 'walk' ? 2 : 1;
      for (let i = 0; i < count; i++) spawnO2(st.activity, 'main');
      if (st.step === 2 && !st.demoActive) {
        addPopup('呼～吸！', cssW < 560 ? cssW * 0.34 : cssW * 0.22, 95);
        spawnSpark(cssW < 560 ? cssW * 0.34 : cssW * 0.22, 200);
      }
    }

    // Scroll park background
    const speed = st.activity === 'run' ? 140 : st.activity === 'walk' ? 42 : 0;
    st.scrollX += speed * dt;

    // Blinking
    st.blinkTimer -= dt;
    if (st.blinkTimer <= 0) {
      st.isBlinking = !st.isBlinking;
      st.blinkTimer = st.isBlinking ? 0.14 : 2.4 + Math.random() * 1.5;
    }

    // Update O2 particles & sparks & popups
    for (let i = st.o2Particles.length - 1; i >= 0; i--) {
      st.o2Particles[i].t += dt * st.o2Particles[i].speed;
      if (st.o2Particles[i].t >= 1) st.o2Particles.splice(i, 1);
    }
    for (let i = st.muscleSparks.length - 1; i >= 0; i--) {
      const sp = st.muscleSparks[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.life -= dt;
      if (sp.life <= 0) st.muscleSparks.splice(i, 1);
    }
    for (let i = st.popups.length - 1; i >= 0; i--) {
      st.popups[i].life -= dt * 1.1;
      if (st.popups[i].life <= 0) st.popups.splice(i, 1);
    }

    render();
  }

  // Event Listeners
  tabs.forEach(btn => {
    btn.addEventListener('click', () => setupStep(Number(btn.dataset.step), true), { signal: sig });
  });

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      if (ctx.audio) {
        ctx.audio.setEnabled(!ctx.audio.enabled);
        syncUI();
      }
    }, { signal: sig });
  }

  actBtns.forEach(btn => {
    btn.addEventListener('click', () => setActivity(btn.dataset.act), { signal: sig });
  });

  minuteBtn.addEventListener('click', triggerMinute, { signal: sig });
  demoBtn.addEventListener('click', triggerDemo, { signal: sig });
  retryBtn.addEventListener('click', () => setupStep(st.step, true), { signal: sig });
  prevBtn.addEventListener('click', () => setupStep(st.step - 1, true), { signal: sig });
  nextBtn.addEventListener('click', () => setupStep(st.step + 1, true), { signal: sig });

  window.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === '1') setActivity('sit');
    else if (e.key === '2') setActivity('walk');
    else if (e.key === '3') setActivity('run');
    else if (e.key === ' ') {
      if (st.phase !== 'guess') {
        e.preventDefault();
        if (st.step === 2) triggerDemo();
        else triggerMinute();
      }
    } else if (e.key === 'r' || e.key === 'R') {
      setupStep(st.step, true);
    }
  }, { signal: sig });

  const ro = new ResizeObserver(() => {
    resizeCanvas();
    render();
  });
  ro.observe(canvas.parentElement);
  sig.addEventListener('abort', () => ro.disconnect());

  // Poster snapshot mode
  if (ctx.shot === 'poster') {
    setupStep(2, false);
    selectGuess('比較多');
    st.demoActive = true;
    st.demoTimer = 3.5;
    st.log = [
      { activity: '坐著休息', heart: 80, breath: 20 },
      { activity: '跑步', heart: 150, breath: 45 }
    ];
    for (let i = 0; i < 40; i++) tick(16.67);
    syncUI();
  } else {
    setupStep(1, false);
  }

  resizeCanvas();
  render();
  ctx.onTick(tick);

  (window.__labs ||= {})['L1_pulse'] = {
    setStep(n) {
      setupStep(n, true);
      render();
    },
    setParam(key, value) {
      if (key === 'activity') setActivity(value);
      else if (key in st) {
        st[key] = value;
        if (key === 'heart') { st.fromHeart = value; st.toHeart = value; }
        if (key === 'breath') { st.fromBreath = value; st.toBreath = value; }
        syncUI();
      }
      render();
    },
    run() {
      if (st.phase === 'guess') {
        selectGuess(STEPS[st.step].answer);
      }
      if (st.step === 1) {
        setActivity('run');
        triggerMinute();
      } else if (st.step === 2) {
        triggerDemo();
      } else {
        setActivity('sit');
        triggerMinute();
      }
      render();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        activity: st.activity,
        heart: Math.round(st.heart),
        breath: Math.round(st.breath),
        targetHeart: Math.round(st.targetHeart),
        targetBreath: Math.round(st.targetBreath),
        minutes: st.minutes,
        log: st.log.map(item => ({ ...item }))
      };
    }
  };

  return {
    reset() {
      setupStep(1, false);
      render();
    },
    destroy() {
      ro.disconnect();
    }
  };
}
