export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%}.ck-ui-tabs{display:flex;flex:1;min-width:0;gap:6px;flex-wrap:nowrap}.ck-ui-tab{flex:1;min-width:0;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px}.lab-stage{position:relative;width:100%;border-radius:14px;overflow:hidden;border:1px solid var(--border);background:#cbe7f5}.lab-canvas{display:block;width:100%;height:360px;touch-action:none;outline:none}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--primary)}.lab-body{display:grid;grid-template-columns:1fr;gap:10px}@media (min-width:560px){.lab-body{grid-template-columns:1.35fr 1fr;align-items:start}}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:10px}.lab-prompt{margin:0;font-size:16px;font-weight:700;line-height:1.45;color:var(--text)}.lab-sub{margin:0;font-size:15px;line-height:1.5;color:var(--text)}.lab-quote{margin:0;padding:8px 10px;background:var(--primary-soft);border-left:3px solid var(--primary);border-radius:8px;font-size:14px;line-height:1.45;color:var(--primary)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 130px;min-height:44px;white-space:nowrap}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-op-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.ck-ui-op,.ck-ui-sec{min-height:44px;white-space:nowrap}.lab-rot-group{display:flex;gap:6px}.lab-rot-group .ck-ui-op{min-width:48px}.lab-slider-wrap{display:flex;flex-direction:column;gap:6px;width:100%}.lab-slider-labels{display:flex;justify-content:space-between;font-size:14px;font-weight:700;color:var(--primary)}.lab-slider{width:100%;height:36px;accent-color:var(--primary);cursor:pointer}.lab-marks{display:flex;flex-direction:column;gap:6px;border-top:1px dashed var(--border);padding-top:8px}.lab-marks-title{font-size:13px;font-weight:700;color:var(--muted)}.lab-marks-list{display:flex;flex-wrap:wrap;gap:6px;min-height:26px}.lab-mark-pill{display:inline-flex;align-items:center;padding:3px 9px;border-radius:999px;background:var(--primary-soft);color:var(--primary);font-size:13px;font-weight:700}.lab-mark-empty{font-size:13px;color:var(--muted)}.ck-ui-nav{display:flex;justify-content:flex-end;align-items:center;gap:8px;width:100%}.ck-ui-prev,.ck-ui-next{min-height:44px;white-space:nowrap}.lab-hidden{display:none !important}@media (max-width:520px){.lab{padding:10px;gap:8px}.ck-ui-tabs{gap:4px}.ck-ui-tab{font-size:12px;padding-left:4px;padding-right:4px}.lab-choices{flex-wrap:nowrap}.ck-ui-choice{flex:1 1 0;font-size:14px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 拼海岸線</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 化石線索</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 慢慢分開</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"南美洲與非洲大陸拼圖互動區，可用滑鼠拖拉或按方向鍵移動、Q與E旋轉\"></canvas></div><div class=\"lab-body\"><div class=\"lab-card\" data-msg-card><p class=\"lab-prompt\" data-question></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-sub lab-hidden\" data-guide></p><p class=\"lab-sub lab-hidden\" data-result></p><blockquote class=\"lab-quote lab-hidden\" data-quote></blockquote></div><div class=\"lab-card\" data-ctrl-card><div class=\"lab-ops lab-hidden\" data-ops><div class=\"lab-op-row\" data-drag-ops><div class=\"lab-rot-group\"><button type=\"button\" class=\"ck-ui-op\" data-rot=\"-5\" aria-label=\"逆時針轉5度\">⟲ 5°</button><button type=\"button\" class=\"ck-ui-op\" data-rot=\"5\" aria-label=\"順時針轉5度\">⟳ 5°</button></div><button type=\"button\" class=\"ck-ui-op\" data-demo>示範</button></div><div class=\"lab-slider-wrap lab-hidden\" data-time-ops><div class=\"lab-slider-labels\"><span>很久以前</span><span>現在</span></div><input type=\"range\" class=\"lab-slider\" data-time-slider min=\"0\" max=\"100\" value=\"0\" aria-label=\"很久以前到現在的時間滑桿\"><div class=\"lab-op-row\"><button type=\"button\" class=\"ck-ui-op\" data-demo-time>示範</button></div></div><div class=\"lab-op-row\"><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div></div><div class=\"lab-marks\"><div class=\"lab-marks-title\">探索記號</div><div class=\"lab-marks-list\" data-marks-list><span class=\"lab-mark-empty\">完成步驟後會記在這裡</span></div></div></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div>";
export function mount(root, ctx) {
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const qEl = root.querySelector('[data-question]');
  const choicesEl = root.querySelector('[data-choices]');
  const guideEl = root.querySelector('[data-guide]');
  const resultEl = root.querySelector('[data-result]');
  const quoteEl = root.querySelector('[data-quote]');
  const opsEl = root.querySelector('[data-ops]');
  const dragOpsEl = root.querySelector('[data-drag-ops]');
  const timeOpsEl = root.querySelector('[data-time-ops]');
  const timeSlider = root.querySelector('[data-time-slider]');
  const demoBtn = root.querySelector('[data-demo]');
  const demoTimeBtn = root.querySelector('[data-demo-time]');
  const retryBtn = root.querySelector('[data-retry]');
  const rotBtns = Array.from(root.querySelectorAll('[data-rot]'));
  const marksListEl = root.querySelector('[data-marks-list]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEPS = {
    1: {
      question: '先猜猜看：南美洲的東邊和非洲的西邊，能不能拼在一起？',
      choices: ['拼得起來', '拼不起來'],
      correct: 0,
      guide: '拖拉左邊的南美洲靠近非洲，也可以按 ⟲ ⟳ 轉動角度！',
      rightPrefix: '你猜對了！',
      wrongPrefix: '其實拼得起來喔！',
      result: '拼上了！兩條海岸線像拼圖一樣吻合。',
      quote: '課本說：「你認為為什麼這兩條海岸線看起來能像兩片拼圖一樣拼合在一起？」',
      mark: '✓ 海岸線吻合'
    },
    2: {
      question: '先猜猜看：拼起來的時候，兩邊的中龍化石區會？',
      choices: ['正好接在一起', '各在不同地方'],
      correct: 0,
      guide: '再把南美洲拼到非洲旁邊，觀察橘色和綠色的化石區！',
      rightPrefix: '你猜對了！',
      wrongPrefix: '看仔細囉！',
      result: '化石區接起來了！中龍不用游過大海，因為那時候大陸是連在一起的。',
      quote: '課本說：「在研究了化石證據之後，韋格納得出結論：這些大陸曾經聚集在一起。」',
      mark: '✓ 化石接上'
    },
    3: {
      question: '先猜猜看：大陸分開的速度是？',
      choices: ['一天就分開', '非常慢，要好幾千萬年'],
      correct: 1,
      guide: '拖動「很久以前 ←→ 現在」滑桿，看看大陸怎麼變化！',
      rightPrefix: '你猜對了！',
      wrongPrefix: '沒那麼快喔！',
      result: '大陸移動得非常慢，要經過很長很長的時間才分開。',
      quote: '課本說：「在大多數情況下，板塊的移動都太過緩慢，令人難以察覺。」',
      mark: '✓ 慢慢分開'
    }
  };

  // Aspect ratio 16:10.4 (H/W = 0.65) so both continents have generous top & bottom margins
  const ASPECT = 0.65;
  const TARGET_SA = { x: 0.435, y: 0.515, angle: 0 };
  const INIT_SA = { x: 0.215, y: 0.525, angle: -15 };
  const AF_POS = { x: 0.715, y: 0.485 };

  // Shared interlocking coastline seam (in isotropic W-units relative to TARGET_SA when snapped)
  // Top-to-bottom: Venezuela/Guyana -> prominent Brazilian eastern shoulder -> slants SW down to Argentina
  const SEAM = [
    [ 0.008, -0.175],
    [ 0.036, -0.158],
    [ 0.068, -0.135],
    [ 0.112, -0.105], // Brazil northeast shoulder start
    [ 0.128, -0.082], // Brazil easternmost tip (fits deep into Gulf of Guinea)
    [ 0.102, -0.052], // South of shoulder: slants southwestward
    [ 0.075, -0.014],
    [ 0.052,  0.028],
    [ 0.032,  0.072],
    [ 0.015,  0.115],
    [ 0.000,  0.158],
    [-0.014,  0.195]
  ];

  // South America: wide north, protruding eastern shoulder, SW-slanting south coast, sharp cone tip
  const SA_POLY = [
    ...SEAM,
    [-0.028,  0.236], // Southern tip (upside-down cone point)
    [-0.042,  0.185],
    [-0.052,  0.115],
    [-0.060,  0.038],
    [-0.086, -0.028], // West coast bend (Peru)
    [-0.095, -0.092], // Ecuador / Colombia west
    [-0.074, -0.158], // Colombia north
    [-0.032, -0.182]  // Venezuela north
  ];

  // Offset from AF_POS to TARGET_SA in isotropic W-units so Africa's west seam matches SEAM edge-to-edge
  const DX = TARGET_SA.x - AF_POS.x; // -0.280
  const DY_W = (TARGET_SA.y - AF_POS.y) * ASPECT; // +0.0195
  const AF_SEAM = SEAM.map(([sx, sy]) => [sx + DX, sy + DY_W]);

  // Africa: wide blocky north, deep Gulf of Guinea on west (AF_SEAM), narrowing to a blunt rounded southern tip
  const AF_POLY = [
    ...AF_SEAM.slice().reverse(),
    [-0.295, -0.165], // West Africa bulge (Senegal / Mauritania)
    [-0.278, -0.195], // Morocco / Strait of Gibraltar
    [-0.215, -0.205], // Algeria / Tunisia
    [-0.145, -0.198], // Libya
    [-0.085, -0.185], // Egypt
    [-0.062, -0.115], // Red Sea coast
    [-0.012, -0.055], // Horn of Africa
    [-0.058,  0.005],
    [-0.082,  0.085],
    [-0.108,  0.165],
    [-0.145,  0.228], // Southeast Africa
    [-0.178,  0.246], // Blunt rounded southern tip (Cape of Good Hope)
    [-0.215,  0.242],
    [-0.242,  0.218]
  ];

  // Continuous fossil bands defined in TARGET_SA W-units so they align across the seam when snapped
  const SA_MESO_BAND = { y1: 0.022, y2: 0.092, xMin: -0.070, xMax: 0.140 };
  const SA_GLOSS_BAND = { y1: 0.115, y2: 0.185, xMin: -0.065, xMax: 0.110 };
  const AF_MESO_BAND = { y1: 0.022 + DY_W, y2: 0.092 + DY_W, xMin: -0.260, xMax: -0.065 };
  const AF_GLOSS_BAND = { y1: 0.115 + DY_W, y2: 0.185 + DY_W, xMin: -0.275, xMax: -0.090 };

  const st = {
    step: 1,
    phase: 'guess',
    guessIdx: null,
    saX: INIT_SA.x,
    saY: INIT_SA.y,
    saAngle: INIT_SA.angle,
    snapped: false,
    fossilsShown: false,
    time: 0,
    marks: new Set(),
    anim: null,
    glowTimer: 0,
    popups: [],
    particles: [],
    clock: 0,
    dragging: false,
    dragOffset: { x: 0, y: 0 },
    trail: []
  };

  let cssW = 640;
  let cssH = 416;

  function normAngle(a) {
    return ((a + 180) % 360 + 360) % 360 - 180;
  }

  function playSnapSound() {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.06);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  function playClickSound(freq = 440) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  function spawnSnapEffects() {
    st.glowTimer = 1.4;
    const sx = (TARGET_SA.x + 0.07) * cssW;
    const sy = TARGET_SA.y * cssH;
    st.popups.push({ text: '喀！', x: sx, y: sy, t: 0, dur: 0.95 });
    if (!reducedMotion) {
      for (let i = 0; i < 18; i++) {
        const pt = SEAM[i % SEAM.length];
        const px = TARGET_SA.x * cssW + pt[0] * cssW;
        const py = TARGET_SA.y * cssH + pt[1] * cssW;
        const ang = (Math.random() - 0.5) * Math.PI * 2;
        const spd = 25 + Math.random() * 55;
        st.particles.push({
          x: px,
          y: py,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          t: 0,
          dur: 0.65 + Math.random() * 0.35,
          color: st.step === 2 ? '#fb923c' : '#34d399'
        });
      }
    }
  }

  function triggerSnap() {
    st.saX = TARGET_SA.x;
    st.saY = TARGET_SA.y;
    st.saAngle = TARGET_SA.angle;
    st.snapped = true;
    st.dragging = false;
    st.anim = null;
    if (st.step === 1 || st.step === 2) {
      st.phase = 'done';
      st.marks.add(STEPS[st.step].mark);
    }
    playSnapSound();
    spawnSnapEffects();
    syncUI();
  }

  function checkSnapThreshold() {
    if (st.step !== 1 && st.step !== 2) return false;
    const aspect = cssH / Math.max(1, cssW);
    const dx = st.saX - TARGET_SA.x;
    const dy = (st.saY - TARGET_SA.y) * aspect;
    const posErr = Math.hypot(dx, dy);
    const angErr = Math.abs(normAngle(st.saAngle - TARGET_SA.angle));
    if (posErr < 0.04 && angErr < 8) {
      if (!st.snapped) triggerSnap();
      return true;
    }
    st.snapped = false;
    return false;
  }

  function applyTime(tVal) {
    const t = Math.max(0, Math.min(1, tVal));
    st.time = t;
    st.saX = TARGET_SA.x - t * 0.22;
    st.saY = TARGET_SA.y + t * 0.01;
    st.saAngle = -t * 15;
    st.snapped = t <= 0.02;
    timeSlider.value = String(Math.round(t * 100));
    if (t >= 0.85 && st.step === 3 && st.phase !== 'done') {
      st.phase = 'done';
      st.marks.add(STEPS[3].mark);
      playClickSound(560);
    }
    syncUI();
  }

  function setupStep(n, keepGuess = false) {
    st.step = Math.max(1, Math.min(3, n));
    st.anim = null;
    st.dragging = false;
    st.trail = [];
    if (!keepGuess) {
      st.phase = 'guess';
      st.guessIdx = null;
    }
    if (st.step === 1) {
      st.fossilsShown = false;
      st.saX = INIT_SA.x;
      st.saY = INIT_SA.y;
      st.saAngle = INIT_SA.angle;
      st.snapped = false;
      st.time = 0;
    } else if (st.step === 2) {
      st.fossilsShown = true;
      st.saX = INIT_SA.x;
      st.saY = INIT_SA.y;
      st.saAngle = INIT_SA.angle;
      st.snapped = false;
      st.time = 0;
    } else if (st.step === 3) {
      st.fossilsShown = true;
      st.time = 0;
      st.saX = TARGET_SA.x;
      st.saY = TARGET_SA.y;
      st.saAngle = TARGET_SA.angle;
      st.snapped = true;
      timeSlider.value = '0';
    }
    syncUI();
  }

  function syncUI() {
    const info = STEPS[st.step];
    tabs.forEach((btn) => {
      const active = Number(btn.dataset.step) === st.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    muteBtn.textContent = ctx.audio && ctx.audio.enabled ? '🔊' : '🔇';

    qEl.textContent = info.question;
    choicesEl.innerHTML = '';
    info.choices.forEach((label, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (st.guessIdx === idx ? ' is-selected' : '');
      b.textContent = label;
      b.addEventListener('click', () => {
        st.guessIdx = idx;
        if (st.phase === 'guess') {
          st.phase = 'play';
        }
        playClickSound(480);
        syncUI();
      }, { signal: ctx.signal });
      choicesEl.appendChild(b);
    });

    if (st.phase === 'guess') {
      opsEl.classList.add('lab-hidden');
      guideEl.classList.add('lab-hidden');
      resultEl.classList.add('lab-hidden');
      quoteEl.classList.add('lab-hidden');
    } else {
      opsEl.classList.remove('lab-hidden');
      if (st.step === 3) {
        dragOpsEl.classList.add('lab-hidden');
        timeOpsEl.classList.remove('lab-hidden');
      } else {
        dragOpsEl.classList.remove('lab-hidden');
        timeOpsEl.classList.add('lab-hidden');
      }

      if (st.phase === 'play') {
        guideEl.textContent = info.guide;
        guideEl.classList.remove('lab-hidden');
        resultEl.classList.add('lab-hidden');
        quoteEl.classList.add('lab-hidden');
      } else {
        guideEl.classList.add('lab-hidden');
        const prefix = st.guessIdx === info.correct ? info.rightPrefix : (st.guessIdx !== null ? info.wrongPrefix : '');
        resultEl.textContent = (prefix ? prefix + ' ' : '') + info.result;
        resultEl.classList.remove('lab-hidden');
        quoteEl.textContent = info.quote;
        quoteEl.classList.remove('lab-hidden');
      }
    }

    marksListEl.innerHTML = '';
    if (st.marks.size === 0) {
      const empty = document.createElement('span');
      empty.className = 'lab-mark-empty';
      empty.textContent = '完成步驟後會記在這裡';
      marksListEl.appendChild(empty);
    } else {
      st.marks.forEach((m) => {
        const pill = document.createElement('span');
        pill.className = 'lab-mark-pill';
        pill.textContent = m;
        marksListEl.appendChild(pill);
      });
    }

    prevBtn.disabled = st.step <= 1;
    nextBtn.disabled = st.step >= 3;
  }

  function runDemo() {
    if (st.phase === 'guess') {
      st.guessIdx = STEPS[st.step].correct;
      st.phase = 'play';
      syncUI();
    }
    if (st.step === 1 || st.step === 2) {
      if (st.snapped) {
        st.saX = INIT_SA.x;
        st.saY = INIT_SA.y;
        st.saAngle = INIT_SA.angle;
        st.snapped = false;
      }
      st.anim = {
        type: 'snap',
        t: 0,
        dur: 1.15,
        fromX: st.saX,
        fromY: st.saY,
        fromA: st.saAngle
      };
    } else if (st.step === 3) {
      if (st.time >= 0.98) {
        applyTime(0);
      }
      st.anim = {
        type: 'time',
        t: 0,
        dur: 1.6,
        fromTime: st.time
      };
    }
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      playClickSound(400);
      setupStep(Number(btn.dataset.step));
    }, { signal: ctx.signal });
  });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      syncUI();
    }
  }, { signal: ctx.signal });

  rotBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (st.phase === 'guess' || st.step === 3) return;
      st.anim = null;
      st.saAngle = normAngle(st.saAngle + Number(btn.dataset.rot));
      playClickSound(520);
      checkSnapThreshold();
      syncUI();
    }, { signal: ctx.signal });
  });

  demoBtn.addEventListener('click', () => {
    playClickSound(500);
    runDemo();
  }, { signal: ctx.signal });

  demoTimeBtn.addEventListener('click', () => {
    playClickSound(500);
    runDemo();
  }, { signal: ctx.signal });

  retryBtn.addEventListener('click', () => {
    playClickSound(360);
    st.anim = null;
    if (st.step === 1 || st.step === 2) {
      st.saX = INIT_SA.x;
      st.saY = INIT_SA.y;
      st.saAngle = INIT_SA.angle;
      st.snapped = false;
      st.phase = 'play';
    } else {
      applyTime(0);
      st.phase = 'play';
    }
    syncUI();
  }, { signal: ctx.signal });

  timeSlider.addEventListener('input', () => {
    if (st.phase === 'guess') return;
    st.anim = null;
    applyTime(Number(timeSlider.value) / 100);
  }, { signal: ctx.signal });

  prevBtn.addEventListener('click', () => {
    if (st.step > 1) {
      playClickSound(400);
      setupStep(st.step - 1);
    }
  }, { signal: ctx.signal });

  nextBtn.addEventListener('click', () => {
    if (st.step < 3) {
      playClickSound(440);
      setupStep(st.step + 1);
    }
  }, { signal: ctx.signal });

  function isPointInSA(px, py) {
    const cx = st.saX * cssW;
    const cy = st.saY * cssH;
    const rad = (-st.saAngle * Math.PI) / 180;
    const dx = px - cx;
    const dy = py - cy;
    const lx = (dx * Math.cos(rad) - dy * Math.sin(rad)) / cssW;
    const ly = (dx * Math.sin(rad) + dy * Math.cos(rad)) / cssW;
    let inside = false;
    for (let i = 0, j = SA_POLY.length - 1; i < SA_POLY.length; j = i++) {
      const xi = SA_POLY[i][0], yi = SA_POLY[i][1];
      const xj = SA_POLY[j][0], yj = SA_POLY[j][1];
      const intersect = ((yi > ly) !== (yj > ly)) && (lx < ((xj - xi) * (ly - yi)) / (yj - yi + 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (st.phase === 'guess' || st.step === 3) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    if (isPointInSA(px, py)) {
      st.anim = null;
      st.dragging = true;
      st.dragOffset.x = px - st.saX * cssW;
      st.dragOffset.y = py - st.saY * cssH;
      canvas.setPointerCapture(e.pointerId);
      canvas.focus();
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', (e) => {
    if (!st.dragging) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const nx = Math.max(0.11, Math.min(0.60, (px - st.dragOffset.x) / cssW));
    const ny = Math.max(0.28, Math.min(0.62, (py - st.dragOffset.y) / cssH));
    st.trail.push({ x: st.saX * cssW, y: st.saY * cssH, t: 0 });
    if (st.trail.length > 8) st.trail.shift();
    st.saX = nx;
    st.saY = ny;
    checkSnapThreshold();
  }, { signal: ctx.signal });

  function endDrag(e) {
    if (!st.dragging) return;
    st.dragging = false;
    if (e && canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
  }
  canvas.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  canvas.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'r') {
      e.preventDefault();
      retryBtn.click();
      return;
    }
    if (st.phase === 'guess') return;
    if (st.step === 3) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        applyTime(st.time - 0.08);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        applyTime(st.time + 0.08);
      }
      return;
    }
    let moved = false;
    if (e.key === 'ArrowLeft') { st.saX = Math.max(0.11, st.saX - 0.015); moved = true; }
    else if (e.key === 'ArrowRight') { st.saX = Math.min(0.60, st.saX + 0.015); moved = true; }
    else if (e.key === 'ArrowUp') { st.saY = Math.max(0.28, st.saY - 0.02); moved = true; }
    else if (e.key === 'ArrowDown') { st.saY = Math.min(0.62, st.saY + 0.02); moved = true; }
    else if (k === 'q') { st.saAngle = normAngle(st.saAngle - 5); moved = true; }
    else if (k === 'e') { st.saAngle = normAngle(st.saAngle + 5); moved = true; }
    if (moved) {
      e.preventDefault();
      st.anim = null;
      checkSnapThreshold();
    }
  }, { signal: ctx.signal });

  function tracePoly(pts, scaleW) {
    g.beginPath();
    pts.forEach(([x, y], i) => {
      if (i === 0) g.moveTo(x * scaleW, y * scaleW);
      else g.lineTo(x * scaleW, y * scaleW);
    });
    g.closePath();
  }

  function drawMesosaurusIcon(x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.fillStyle = '#7c2d12';
    g.beginPath();
    g.moveTo(-20, 2);
    g.quadraticCurveTo(-11, -5, -2, -4);
    g.quadraticCurveTo(6, -3, 11, -6);
    g.lineTo(20, -7);
    g.lineTo(20, -4);
    g.lineTo(11, -2);
    g.quadraticCurveTo(5, 3, -3, 3);
    g.quadraticCurveTo(-12, 3, -20, 2);
    g.closePath();
    g.fill();
    g.strokeStyle = '#7c2d12';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(4, -2); g.lineTo(7, -7);
    g.moveTo(4, 2); g.lineTo(7, 7);
    g.moveTo(-5, -2); g.lineTo(-8, -7);
    g.moveTo(-5, 2); g.lineTo(-8, 7);
    g.stroke();
    g.restore();
  }

  function drawFernIcon(x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.fillStyle = '#14532d';
    g.beginPath();
    g.moveTo(0, -11);
    g.quadraticCurveTo(8, -3, 5, 7);
    g.quadraticCurveTo(2, 10, 0, 11);
    g.quadraticCurveTo(-2, 10, -5, 7);
    g.quadraticCurveTo(-8, -3, 0, -11);
    g.fill();
    g.strokeStyle = '#bbf7d0';
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(0, -8); g.lineTo(0, 13);
    g.moveTo(0, -2); g.lineTo(4, -5);
    g.moveTo(0, -2); g.lineTo(-4, -5);
    g.moveTo(0, 3); g.lineTo(4, 0);
    g.moveTo(0, 3); g.lineTo(-4, 0);
    g.stroke();
    g.restore();
  }

  function drawFossilLayers(bandMeso, bandGloss, scaleW, isSnapped, originShiftX, originShiftY) {
    // Mesosaurus orange diagonal stripe zone (aligned in world seam coordinates so stripes match seamlessly!)
    g.save();
    const my1 = bandMeso.y1 * scaleW;
    const my2 = bandMeso.y2 * scaleW;
    const mx1 = bandMeso.xMin * scaleW;
    const mx2 = bandMeso.xMax * scaleW;
    g.fillStyle = isSnapped ? 'rgba(249, 115, 22, 0.52)' : 'rgba(249, 115, 22, 0.36)';
    g.fillRect(mx1, my1, mx2 - mx1, my2 - my1);

    g.strokeStyle = isSnapped ? '#ea580c' : '#f97316';
    g.lineWidth = isSnapped ? 3 : 2.2;
    g.beginPath();
    const step = 10;
    const phaseShift = ((originShiftX - originShiftY) * scaleW % step + step) % step;
    for (let x = mx1 - 50 + phaseShift; x < mx2 + 50; x += step) {
      g.moveTo(x, my2);
      g.lineTo(x + (my2 - my1), my1);
    }
    g.stroke();
    g.restore();

    // Glossopteris green dot zone
    g.save();
    const gy1 = bandGloss.y1 * scaleW;
    const gy2 = bandGloss.y2 * scaleW;
    const gx1 = bandGloss.xMin * scaleW;
    const gx2 = bandGloss.xMax * scaleW;
    g.fillStyle = isSnapped ? 'rgba(34, 197, 94, 0.46)' : 'rgba(34, 197, 94, 0.32)';
    g.fillRect(gx1, gy1, gx2 - gx1, gy2 - gy1);

    g.fillStyle = isSnapped ? '#15803d' : '#16a34a';
    const dStep = 10;
    for (let y = gy1 + 4; y < gy2; y += dStep) {
      for (let x = gx1 + 4; x < gx2; x += dStep) {
        g.beginPath();
        g.arc(x + ((Math.round(y / dStep) % 2) * 4), y, 2.2, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();
  }

  function drawContinent(poly, cx, cy, angleDeg, isSA) {
    const scaleW = cssW;
    const rad = (angleDeg * Math.PI) / 180;

    g.save();
    g.translate(cx, cy);
    g.rotate(rad);

    // 3D crust extrusion shadow
    g.save();
    g.translate(0, 6);
    tracePoly(poly, scaleW);
    g.fillStyle = '#6b4f31';
    g.fill();
    g.restore();

    // Soft coastal surf halo
    tracePoly(poly, scaleW);
    g.lineWidth = 6;
    g.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    g.stroke();

    // Landmass fill gradient
    tracePoly(poly, scaleW);
    const grad = g.createLinearGradient(-0.10 * scaleW, -0.20 * scaleW, 0.12 * scaleW, 0.24 * scaleW);
    grad.addColorStop(0, '#93c47d');
    grad.addColorStop(0.55, '#b6d78a');
    grad.addColorStop(1, '#dfc382');
    g.fillStyle = grad;
    g.fill();

    // Clip to continent for terrain & fossil bands
    g.save();
    tracePoly(poly, scaleW);
    g.clip();

    g.fillStyle = 'rgba(135, 110, 68, 0.16)';
    if (isSA) {
      g.beginPath();
      g.ellipse(-0.062 * scaleW, 0.01 * scaleW, 0.018 * scaleW, 0.18 * scaleW, -0.08, 0, Math.PI * 2);
      g.fill();
    } else {
      g.beginPath();
      g.ellipse(-0.14 * scaleW, -0.05 * scaleW, 0.055 * scaleW, 0.12 * scaleW, 0.12, 0, Math.PI * 2);
      g.fill();
    }

    if (st.fossilsShown) {
      if (isSA) {
        drawFossilLayers(SA_MESO_BAND, SA_GLOSS_BAND, scaleW, st.snapped, 0, 0);
      } else {
        drawFossilLayers(AF_MESO_BAND, AF_GLOSS_BAND, scaleW, st.snapped, DX, DY_W);
      }
    }
    g.restore();

    // Coastline border
    tracePoly(poly, scaleW);
    g.lineWidth = st.snapped ? 2.4 : 1.9;
    g.strokeStyle = st.snapped ? '#15803d' : '#574128';
    g.stroke();

    // Labels & fossil icons
    const fontSize = Math.max(14, Math.round(cssW * 0.023));
    const iconScale = Math.max(0.7, cssW / 720);

    if (isSA) {
      const lx = -0.015 * scaleW;
      const ly = st.fossilsShown ? -0.082 * scaleW : -0.045 * scaleW;
      drawTextBadge('南美洲', lx, ly, fontSize);
      if (st.fossilsShown) {
        drawMesosaurusIcon(0.002 * scaleW, 0.057 * scaleW, iconScale);
        drawFernIcon(-0.016 * scaleW, 0.150 * scaleW, iconScale);
      }
    } else {
      const lx = -0.165 * scaleW;
      const ly = st.fossilsShown ? -0.105 * scaleW : -0.065 * scaleW;
      drawTextBadge('非洲', lx, ly, fontSize);
      if (st.fossilsShown) {
        drawMesosaurusIcon(-0.175 * scaleW, (0.057 + DY_W) * scaleW, iconScale);
        drawFernIcon(-0.188 * scaleW, (0.150 + DY_W) * scaleW, iconScale);
      }
    }

    g.restore();
  }

  function drawTextBadge(text, x, y, fontSize) {
    g.font = `700 ${fontSize}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
    const m = g.measureText(text);
    const padX = 7;
    const h = fontSize + 7;
    const w = m.width + padX * 2;
    g.fillStyle = 'rgba(255, 255, 255, 0.88)';
    roundRect(x - w / 2, y - h / 2, w, h, 8);
    g.fill();
    g.fillStyle = '#1f3436';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, x, y + 1);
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

  function drawOcean() {
    const skySea = g.createLinearGradient(0, 0, 0, cssH);
    skySea.addColorStop(0, '#bfe3f7');
    skySea.addColorStop(0.5, '#9ed0ec');
    skySea.addColorStop(1, '#82bee0');
    g.fillStyle = skySea;
    g.fillRect(0, 0, cssW, cssH);

    // Subtle latitude & longitude grid
    g.strokeStyle = 'rgba(255, 255, 255, 0.34)';
    g.lineWidth = 1;
    const cols = 6;
    const rows = 4;
    for (let i = 1; i < cols; i++) {
      const x = (cssW / cols) * i;
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, cssH);
      g.stroke();
    }
    for (let j = 1; j < rows; j++) {
      const y = (cssH / rows) * j;
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(cssW, y);
      g.stroke();
    }

    // Gentle animated wave ripples
    const drift = reducedMotion ? 0 : Math.sin(st.clock * 1.4) * 6;
    g.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    g.lineWidth = 1.6;
    const waves = [
      [0.48, 0.25], [0.51, 0.45], [0.47, 0.68], [0.10, 0.30], [0.90, 0.72]
    ];
    waves.forEach(([wx, wy], idx) => {
      const x = wx * cssW + (idx % 2 === 0 ? drift : -drift);
      const y = wy * cssH;
      g.beginPath();
      g.moveTo(x - 14, y);
      g.quadraticCurveTo(x - 7, y - 3, x, y);
      g.quadraticCurveTo(x + 7, y + 3, x + 14, y);
      g.stroke();
    });

    // Atlantic Ocean label between continents when separated
    const gap = (AF_POS.x - 0.16) - (st.saX + 0.08);
    if (gap > 0.03) {
      const midX = ((st.saX + 0.08) + (AF_POS.x - 0.16)) * 0.5 * cssW;
      const midY = 0.35 * cssH;
      const fSize = Math.max(14, Math.round(cssW * 0.023));
      g.font = `700 ${fSize}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
      g.fillStyle = 'rgba(23, 66, 92, 0.8)';
      g.textAlign = 'center';
      g.fillText('大西洋', midX, midY);
    }
  }

  function drawSeamGlow() {
    if (!st.snapped && st.glowTimer <= 0) return;
    const alpha = st.glowTimer > 0
      ? Math.min(1, st.glowTimer)
      : (0.45 + 0.2 * Math.sin(st.clock * 3));
    g.save();
    g.translate(TARGET_SA.x * cssW, TARGET_SA.y * cssH);
    g.beginPath();
    SEAM.forEach(([sx, sy], i) => {
      if (i === 0) g.moveTo(sx * cssW, sy * cssW);
      else g.lineTo(sx * cssW, sy * cssW);
    });
    g.lineCap = 'round';
    g.lineWidth = st.step === 2 ? 9 : 7;
    g.strokeStyle = st.step === 2
      ? `rgba(251, 146, 60, ${alpha * 0.85})`
      : `rgba(52, 211, 153, ${alpha * 0.9})`;
    g.stroke();
    g.restore();
  }

  function drawHUD() {
    const aspect = cssH / Math.max(1, cssW);
    const dist = Math.hypot(st.saX - TARGET_SA.x, (st.saY - TARGET_SA.y) * aspect) + Math.abs(normAngle(st.saAngle)) * 0.0025;
    let statusText = '很遠';
    let statusColor = '#1f555c';
    let pillBg = 'rgba(255, 255, 255, 0.92)';

    if (st.snapped) {
      statusText = '拼上了！';
      statusColor = '#15803d';
      pillBg = 'rgba(236, 253, 245, 0.96)';
    } else if (dist < 0.14) {
      statusText = '變近了';
      statusColor = '#b45309';
      pillBg = 'rgba(255, 251, 235, 0.95)';
    }

    const fSmall = Math.max(13, Math.round(cssW * 0.02));
    const fBig = Math.max(16, Math.round(cssW * 0.028));
    g.font = `700 ${fSmall}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
    const w1 = g.measureText('距離計：').width;
    g.font = `800 ${fBig}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
    const w2 = g.measureText(statusText).width;

    const padX = 12;
    const boxW = w1 + w2 + padX * 2;
    const boxH = fBig + 14;
    const bx = cssW - boxW - 10;
    const by = 10;

    g.save();
    g.fillStyle = pillBg;
    g.strokeStyle = 'rgba(31, 85, 92, 0.25)';
    g.lineWidth = 1.5;
    roundRect(bx, by, boxW, boxH, 12);
    g.fill();
    g.stroke();

    g.textBaseline = 'middle';
    g.textAlign = 'left';
    g.font = `700 ${fSmall}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
    g.fillStyle = '#5e7376';
    g.fillText('距離計：', bx + padX, by + boxH / 2);

    g.font = `800 ${fBig}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
    g.fillStyle = statusColor;
    g.fillText(statusText, bx + padX + w1, by + boxH / 2);
    g.restore();

    if (st.fossilsShown) {
      const lf = Math.max(13, Math.round(cssW * 0.02));
      g.font = `700 ${lf}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
      const rowH = lf + 8;
      const lw = Math.max(g.measureText('中龍化石區').width, g.measureText('舌羊齒化石區').width) + 34;
      const lh = rowH * 2 + 8;
      g.save();
      g.fillStyle = 'rgba(255, 255, 255, 0.9)';
      roundRect(10, 10, lw, lh, 10);
      g.fill();

      g.fillStyle = '#f97316';
      roundRect(18, 17, 14, 14, 3);
      g.fill();
      g.fillStyle = '#1f3436';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText('中龍化石區', 38, 24);

      g.fillStyle = '#16a34a';
      roundRect(18, 17 + rowH, 14, 14, 3);
      g.fill();
      g.fillStyle = '#1f3436';
      g.fillText('舌羊齒化石區', 38, 24 + rowH);
      g.restore();
    }

    if ((st.step === 1 || st.step === 2) && st.phase === 'play' && !st.snapped && !st.dragging && !st.anim) {
      const hf = Math.max(14, Math.round(cssW * 0.021));
      const hx = st.saX * cssW;
      const hy = Math.min(cssH - 18, st.saY * cssH + 0.26 * cssW);
      drawTextBadge('拖我拼過去 →', hx, hy, hf);
    }
  }

  function render() {
    g.clearRect(0, 0, cssW, cssH);
    drawOcean();

    if (st.trail.length > 1 && !reducedMotion) {
      st.trail.forEach((pt, idx) => {
        const a = (idx / st.trail.length) * 0.22;
        g.fillStyle = `rgba(255, 255, 255, ${a})`;
        g.beginPath();
        g.arc(pt.x, pt.y, 18, 0, Math.PI * 2);
        g.fill();
      });
    }

    drawContinent(AF_POLY, AF_POS.x * cssW, AF_POS.y * cssH, 0, false);
    drawContinent(SA_POLY, st.saX * cssW, st.saY * cssH, st.saAngle, true);

    drawSeamGlow();

    st.particles.forEach((p) => {
      const k = 1 - p.t / p.dur;
      g.fillStyle = p.color;
      g.globalAlpha = Math.max(0, k);
      g.beginPath();
      g.arc(p.x, p.y, 4 * k + 1.5, 0, Math.PI * 2);
      g.fill();
    });
    g.globalAlpha = 1;

    st.popups.forEach((pop) => {
      const k = pop.t / pop.dur;
      const scale = k < 0.25 ? (0.6 + (k / 0.25) * 0.6) : (1.2 - (k - 0.25) * 0.25);
      g.save();
      g.translate(pop.x, pop.y - k * 24);
      g.scale(scale, scale);
      g.globalAlpha = Math.max(0, 1 - Math.max(0, (k - 0.5) * 2));
      g.font = '900 26px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 5;
      g.strokeStyle = '#ffffff';
      g.strokeText(pop.text, 0, 0);
      g.fillStyle = '#15803d';
      g.fillText(pop.text, 0, 0);
      g.restore();
    });

    drawHUD();
  }

  function resizeCanvas() {
    const stage = root.querySelector('.lab-stage');
    const w = Math.max(280, Math.floor(stage.clientWidth || 640));
    const h = Math.max(240, Math.min(520, Math.round(w * ASPECT)));
    cssW = w;
    cssH = h;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    render();
  }

  const ro = new ResizeObserver(resizeCanvas);
  ro.observe(root.querySelector('.lab-stage'));

  ctx.onTick((dtMs) => {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    st.clock += dt;

    if (st.glowTimer > 0) {
      st.glowTimer = Math.max(0, st.glowTimer - dt);
    }

    if (st.anim) {
      st.anim.t += dt;
      const p = Math.min(1, st.anim.t / st.anim.dur);
      const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      if (st.anim.type === 'snap') {
        st.saX = st.anim.fromX + (TARGET_SA.x - st.anim.fromX) * ease;
        st.saY = st.anim.fromY + (TARGET_SA.y - st.anim.fromY) * ease;
        st.saAngle = st.anim.fromA + (TARGET_SA.angle - st.anim.fromA) * ease;
        if (p >= 1) {
          triggerSnap();
        }
      } else if (st.anim.type === 'time') {
        const nextT = st.anim.fromTime + (1 - st.anim.fromTime) * ease;
        applyTime(nextT);
        if (p >= 1) {
          st.anim = null;
        }
      }
    }

    for (let i = st.particles.length - 1; i >= 0; i--) {
      const pt = st.particles[i];
      pt.t += dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.t >= pt.dur) st.particles.splice(i, 1);
    }

    for (let i = st.popups.length - 1; i >= 0; i--) {
      const pop = st.popups[i];
      pop.t += dt;
      if (pop.t >= pop.dur) st.popups.splice(i, 1);
    }

    if (!st.dragging && st.trail.length > 0) {
      st.trail.shift();
    }

    render();
  });

  function reset() {
    st.marks.clear();
    st.popups = [];
    st.particles = [];
    st.glowTimer = 0;
    setupStep(1);
    render();
  }

  function destroy() {
    ro.disconnect();
    st.anim = null;
  }

  (window.__labs ||= {})['L1_continents'] = {
    setStep(n) {
      setupStep(Number(n));
      render();
    },
    setParam(key, value) {
      if (key === 'saX') { st.saX = Number(value); checkSnapThreshold(); }
      else if (key === 'saY') { st.saY = Number(value); checkSnapThreshold(); }
      else if (key === 'saAngle') { st.saAngle = Number(value); checkSnapThreshold(); }
      else if (key === 'time') { applyTime(Number(value)); }
      else if (key === 'fossilsShown') { st.fossilsShown = Boolean(value); }
      else if (key === 'phase') { st.phase = String(value); syncUI(); }
      else if (key === 'snapped') {
        if (value) triggerSnap();
        else { st.snapped = false; syncUI(); }
      }
      render();
    },
    run() {
      runDemo();
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        saX: Number(st.saX.toFixed(4)),
        saY: Number(st.saY.toFixed(4)),
        saAngle: Number(st.saAngle.toFixed(2)),
        snapped: st.snapped,
        fossilsShown: st.fossilsShown,
        time: Number(st.time.toFixed(3))
      };
    }
  };

  setupStep(1);
  if (ctx.shot === 'poster') {
    st.step = 2;
    st.phase = 'done';
    st.guessIdx = 0;
    st.fossilsShown = true;
    st.saX = TARGET_SA.x;
    st.saY = TARGET_SA.y;
    st.saAngle = TARGET_SA.angle;
    st.snapped = true;
    st.marks.add(STEPS[1].mark);
    st.marks.add(STEPS[2].mark);
    syncUI();
  }
  resizeCanvas();

  return { reset, destroy };
}
