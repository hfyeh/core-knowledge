export const css = ".lab{--card-bg:#ffffff;--soft-bg:#f4f8f8;--border:#d7e6e8;--radius:14px;--ink:#1f3436;--ink-muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--energy-stored:#c2407a;--ok-bg:#eaf7f0;--ok-ink:#1b6b45;--warn-bg:#fff3ec;--warn-ink:#9c4a25;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--card-bg);border:1px solid var(--border);border-radius:var(--radius);padding:14px;max-width:800px;width:100%;margin:0 auto;overflow-x:hidden;line-height:1.5;-webkit-tap-highlight-color:transparent}.lab,.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}.lab-steps{display:flex;align-items:stretch;gap:6px;flex:1 1 auto;min-width:0}.step-btn{flex:1 1 0;min-height:44px;padding:6px 10px;border-radius:10px;border:1px solid var(--border);background:#ffffff;color:var(--ink-muted);font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-align:center;font-family:inherit;transition:background 0.15s ease,border-color 0.15s ease,color 0.15s ease}.step-btn:hover{border-color:var(--primary);color:var(--primary)}.step-btn.is-active{background:var(--primary);border-color:var(--primary);color:#ffffff}.step-btn:focus-visible,.icon-btn:focus-visible,.choice-btn:focus-visible,.action-btn:focus-visible,.nav-btn:focus-visible,.lab-canvas:focus-visible{outline:3px solid var(--accent);outline-offset:2px}.lab-tools{display:flex;align-items:center;gap:6px;flex-shrink:0}.icon-btn{min-width:44px;min-height:44px;padding:0 10px;border-radius:10px;border:1.5px solid var(--border);background:var(--card-bg);color:var(--ink);font-size:18px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;font-family:inherit}.icon-btn:hover{background:var(--primary-soft);border-color:var(--primary)}.stage-wrap{position:relative;width:100%;border-radius:12px;overflow:hidden;border:1.5px solid var(--border);background:var(--soft-bg);margin-bottom:12px}.lab-canvas{display:block;width:100%;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}.lab-canvas.is-dragging{cursor:grabbing}.lab-canvas.is-locked{cursor:default}.lab-lower{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:stretch}.panel-card{background:var(--soft-bg);border:1.5px solid var(--border);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;justify-content:center;gap:10px;min-width:0}.panel-badge{display:inline-flex;align-items:center;font-size:13px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:3px 10px;border-radius:999px;align-self:flex-start}.panel-badge.is-ok{background:var(--ok-bg);color:var(--ok-ink)}.panel-badge.is-try{background:var(--warn-bg);color:var(--warn-ink)}.panel-prompt{margin:0;font-size:16px;font-weight:700;color:var(--ink)}.panel-text{margin:0;font-size:15px;color:var(--ink)}.panel-quote{margin:0;font-size:14px;color:var(--primary);background:#ffffff;border-left:4px solid var(--energy-stored);padding:6px 10px;border-radius:0 8px 8px 0}.choice-row{display:flex;flex-wrap:wrap;gap:8px}.choice-btn{flex:1 1 110px;min-height:46px;padding:8px 12px;border-radius:10px;border:1.5px solid var(--border);background:#ffffff;color:var(--ink);font-size:15px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;font-family:inherit}.choice-btn:hover{background:var(--primary-soft);border-color:var(--primary)}.choice-icon{font-size:18px;line-height:1}.controls-col{display:flex;flex-direction:column;justify-content:space-between;gap:8px;min-width:184px}.action-group{display:flex;flex-direction:column;gap:8px}.action-btn{min-height:44px;padding:8px 14px;border-radius:10px;border:1.5px solid var(--primary);background:var(--primary-soft);color:var(--primary);font-size:15px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;font-family:inherit}.action-btn:hover:not(:disabled){background:#d3eef1}.action-btn.is-secondary{background:#ffffff;color:var(--ink);border:1px solid var(--border)}.action-btn.is-secondary:hover:not(:disabled){background:var(--soft-bg);border-color:var(--primary)}.action-btn:disabled{opacity:0.45;cursor:not-allowed}.nav-row{display:flex;gap:8px;margin-top:auto}.nav-btn{flex:1 1 0;min-height:44px;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:#ffffff;color:var(--primary);font-size:15px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;font-family:inherit}.nav-btn:hover:not(:disabled){background:var(--primary-soft);border-color:var(--primary)}.nav-btn.is-next{background:var(--primary);border-color:var(--primary);color:#ffffff}.nav-btn.is-next:hover:not(:disabled){background:#17444a;border-color:#17444a}.nav-btn:disabled{opacity:0.45;cursor:not-allowed}.is-hidden{display:none !important}.lab.lab--narrow{padding:10px}.lab.lab--narrow .lab-header{gap:6px}.lab.lab--narrow .lab-steps{width:100%;order:2}.lab.lab--narrow .lab-tools{margin-left:auto;order:1}.lab.lab--narrow .step-btn{font-size:13px;padding:6px}.lab.lab--narrow .lab-lower{grid-template-columns:1fr}.lab.lab--narrow .controls-col{min-width:0}.lab.lab--narrow .action-group{flex-direction:row;flex-wrap:wrap}.lab.lab--narrow .action-btn{flex:1 1 120px;white-space:nowrap}";
export const html = "<div class=\"lab\"><div class=\"lab-header\"><div class=\"lab-steps\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"step-btn is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 沒拉長</button><button type=\"button\" class=\"step-btn\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 拉短與拉長</button><button type=\"button\" class=\"step-btn\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 蘋果舉多高</button></div><div class=\"lab-tools\"><button type=\"button\" class=\"icon-btn\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button><button type=\"button\" class=\"icon-btn\" data-reset-all aria-label=\"重頭開始\" title=\"重頭開始\">↺</button></div></div><div class=\"stage-wrap\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"儲存的能量互動實驗場景\"></canvas></div><div class=\"lab-lower\"><div class=\"panel-card\" data-panel aria-live=\"polite\"></div><div class=\"controls-col\"><div class=\"action-group\"><button type=\"button\" class=\"action-btn\" data-demo>▶ 示範</button><button type=\"button\" class=\"action-btn is-secondary is-hidden\" data-slowmo>🐢 慢動作再看一次</button><button type=\"button\" class=\"action-btn is-secondary is-hidden\" data-retry>再試一次</button></div><div class=\"nav-row\"><button type=\"button\" class=\"nav-btn\" data-prev>← 上一步</button><button type=\"button\" class=\"nav-btn is-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const panelEl = root.querySelector('[data-panel]');
  const stepBtns = Array.from(root.querySelectorAll('.step-btn'));
  const muteBtn = root.querySelector('[data-mute]');
  const resetAllBtn = root.querySelector('[data-reset-all]');
  const demoBtn = root.querySelector('[data-demo]');
  const slowmoBtn = root.querySelector('[data-slowmo]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const signal = ctx && ctx.signal ? ctx.signal : undefined;
  const evOpts = signal ? { signal } : undefined;
  const isPoster = Boolean(ctx && ctx.shot === 'poster');

  const motionQuery = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reducedMotion = motionQuery ? motionQuery.matches : false;
  if (motionQuery && motionQuery.addEventListener) {
    motionQuery.addEventListener('change', (e) => { reducedMotion = e.matches; }, evOpts);
  }

  // Internal physics constants (never displayed on screen)
  const GRAVITY = 9.8;
  const DESK_HEIGHT_M = 0.8;
  const MAX_SPEED_MS = 9.0;
  const DEFAULT_ANGLE_DEG = 30;
  const MIN_ANGLE_DEG = 12;
  const MAX_ANGLE_DEG = 45;

  const APPLE_HEIGHTS = [
    { key: 'knee', label: '膝蓋', lineLabel: '到膝蓋', heightM: 0.45 },
    { key: 'waist', label: '腰', lineLabel: '到腰', heightM: 0.80 },
    { key: 'head', label: '頭頂', lineLabel: '到頭頂', heightM: 1.35 },
    { key: 'branch', label: '樹枝', lineLabel: '樹枝', heightM: 2.50 }
  ];

  const STEP_CONFIG = {
    1: {
      guessQuestion: '橡皮筋沒有拉長，放開紙團會怎樣？',
      choices: [
        { id: 'far', icon: '🚀', text: '飛很遠' },
        { id: 'little', icon: '〰️', text: '飛一點點' },
        { id: 'still', icon: '🛑', text: '不會動' }
      ],
      correct: 'still',
      actHint: '點一下紙團，或按「示範」看看！',
      resultMain: '沒有拉長，就沒有儲存的能量，什麼都沒改變。',
      quote: '橡皮筋沒有被拉長時，不會引起任何改變。',
      okText: '你猜對了！',
      wrongText: '跟想的不太一樣喔！'
    },
    2: {
      guessQuestion: '拉得比較長，紙團會飛得？',
      choices: [
        { id: 'near', icon: '↙️', text: '比較近' },
        { id: 'far', icon: '↗️', text: '比較遠' },
        { id: 'same', icon: '↔️', text: '一樣遠' }
      ],
      correct: 'far',
      actHint: '抓住紙團往左拉再放手，也可以按「示範」！',
      resultMain: '拉得愈長，紙團飛得愈遠，「啪」也愈響！',
      quote: '拉長的橡皮筋具有儲存的能量。',
      okText: '你猜對了！',
      wrongText: '比比看地上的小旗子喔！'
    },
    3: {
      guessQuestion: '蘋果從比較高的地方掉下來，沙坑會？',
      choices: [
        { id: 'shallow', icon: '◡', text: '比較淺' },
        { id: 'deep', icon: '∪', text: '比較深' },
        { id: 'same', icon: '＝', text: '一樣深' }
      ],
      correct: 'deep',
      actHint: '把蘋果拖到不同高度，放手掉進沙盤！',
      resultMain: '從樹枝掉下來的坑，比從膝蓋掉下來的深多了！',
      quote: '蘋果因為所在的位置而具有儲存的能量。',
      okText: '你猜對了！',
      wrongText: '比比看沙坑的深淺喔！'
    }
  };

  function seededNoise(seed) {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  const SAND_SPECKLES = Array.from({ length: 130 }, (_, i) => ({
    u: seededNoise(i + 1),
    v: seededNoise(i + 201),
    r: 0.9 + seededNoise(i + 401) * 1.4,
    tone: seededNoise(i + 601)
  }));

  const state = {
    step: 1,
    phase: 'guess',
    guesses: { 1: null, 2: null, 3: null },
    pullRatio: 0,
    angleDeg: DEFAULT_ANGLE_DEG,
    flags: [],
    apples: [],
    cssW: 640,
    cssH: 320,
    narrow: false,
    time: 0,
    blinkTimer: 2.2,
    blinkState: 0,
    dragging: false,
    pointerId: null,
    storedBar: 0,
    motionBar: 0,
    shakeAmp: 0,
    shakeTime: 0,
    flashAlpha: 0,
    popups: [],
    particles: [],
    energyDots: [],
    soundRings: [],
    bandVibAmp: 0,
    bandVibPhase: 0,
    ball: {
      mode: 'ready',
      xM: 0,
      yM: DESK_HEIGHT_M,
      vxM: 0,
      vyM: 0,
      rot: 0,
      trail: [],
      settleTimer: 0,
      launchPull: 0,
      launchAngleDeg: DEFAULT_ANGLE_DEG,
      bounceCount: 0,
      isReplay: false
    },
    lastShot: null,
    appleIdx: 3,
    appleDragY: null,
    nextSlot: 0,
    appleAnim: {
      mode: 'ready',
      slot: 0,
      startH: 2.5,
      yM: 2.5,
      vyM: 0,
      rot: 0,
      impactTimer: 0,
      label: '樹枝',
      isReplay: false
    },
    lastAppleDrop: null,
    slowMo: false,
    demoQueue: null,
    activeNodes: new Set()
  };

  // Scene A layout (Classroom): big pegs (>=36px tall, >=12% width apart), ball >=28px
  function getSceneALayout() {
    const w = state.cssW;
    const h = state.cssH;
    const narrow = state.narrow;
    const floorY = h - (narrow ? 34 : 42);
    const deskRightX = narrow ? Math.max(118, w * 0.33) : Math.max(200, w * 0.285);
    const doorX = w - (narrow ? 24 : 38);
    const pxPerMX = (doorX - deskRightX) / 8.6;
    const maxArcHeightM = 3.05;
    const topMargin = narrow ? 58 : 62;
    const pxPerMY = Math.max(40, (floorY - topMargin) / maxArcHeightM);
    const deskTopY = floorY - DESK_HEIGHT_M * pxPerMY;

    const pegSpreadX = Math.max(narrow ? 44 : 76, w * 0.125);
    const backPegX = deskRightX - (narrow ? 12 : 16);
    const frontPegX = backPegX - pegSpreadX;
    const pegHeightPx = Math.max(38, narrow ? 38 : 44);
    const pegTopY = deskTopY - pegHeightPx;
    const pegCenterX = (backPegX + frontPegX) * 0.5;
    const pegY = pegTopY + pegHeightPx * 0.34;

    const maxPullPx = Math.min(narrow ? 56 : 112, Math.max(44, pegCenterX - 18));
    const ballR = narrow ? 15 : 16;

    return {
      w, h, narrow, floorY, deskRightX, doorX,
      pxPerMX, pxPerMY, deskTopY,
      backPegX, frontPegX, pegHeightPx, pegTopY, pegCenterX, pegY,
      maxPullPx, ballR,
      worldToX: (xM) => deskRightX + xM * pxPerMX,
      worldToY: (yM) => floorY - yM * pxPerMY
    };
  }

  // Scene B layout (Yard): branch tip hangs directly above the sandbox & active apple
  function getSceneBLayout() {
    const w = state.cssW;
    const h = state.cssH;
    const narrow = state.narrow;
    const sandBottomY = h - (narrow ? 12 : 16);
    const sandDepthPx = narrow ? 56 : 68;
    const sandTopY = sandBottomY - sandDepthPx;
    // branchY equals the center Y of the apple at "樹枝" (2.50 m) height
    const branchY = narrow ? 86 : 78;
    const pxPerM = (sandTopY - branchY) / 2.5;
    const appleR = narrow ? 15 : 17;

    const kidX = narrow ? w * 0.11 : w * 0.12;
    const treeX = narrow ? w * 0.31 : w * 0.33;
    const boxLeft = narrow ? w * 0.42 : w * 0.44;
    const boxRight = w - (narrow ? 14 : 24);
    const boxW = boxRight - boxLeft;

    // 3 side-by-side crater slots in the sandbox directly beneath the branch tip
    const slotXs = [
      boxLeft + boxW * 0.18,
      boxLeft + boxW * 0.40,
      boxLeft + boxW * 0.62
    ];

    // Active apple horizontal X (branch tip connects directly above this X)
    const activeSlot = state.appleAnim.mode === 'ready' ? state.nextSlot : state.appleAnim.slot;
    const branchTipX = slotXs[activeSlot];
    // Stem connects branch tip wood directly into the top of the apple at branchY (2.5m)
    const branchTipY = branchY - appleR * 1.18;

    return {
      w, h, narrow, sandBottomY, sandDepthPx, sandTopY, branchY, pxPerM,
      kidX, treeX, boxLeft, boxRight, boxW, slotXs,
      appleR, branchTipX, branchTipY,
      heightToY: (hM) => sandTopY - hM * pxPerM,
      yToHeight: (py) => (sandTopY - py) / pxPerM
    };
  }

  // Web Audio synthesis
  function canPlayAudio() {
    return Boolean(ctx && ctx.audio && ctx.audio.enabled && ctx.audio.context);
  }

  function registerAudioNode(node) {
    state.activeNodes.add(node);
    node.onended = () => state.activeNodes.delete(node);
  }

  function stopAllAudio() {
    for (const node of state.activeNodes) {
      try { node.stop(); } catch (_) {}
      try { node.disconnect(); } catch (_) {}
    }
    state.activeNodes.clear();
  }

  function playSoftTick(pitch = 520, vol = 0.06) {
    if (!canPlayAudio()) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.72, now + 0.045);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(ac.destination);
    registerAudioNode(osc);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  function playPaperDrop() {
    if (!canPlayAudio()) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(175, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.055);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(ac.destination);
    registerAudioNode(osc);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  function playBandSnap(pullRatio) {
    if (!canPlayAudio()) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const p = Math.max(0.15, Math.min(1, pullRatio));

    const bufLen = Math.floor(ac.sampleRate * 0.055);
    const buf = ac.createBuffer(1, bufLen, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.25));
    }
    const noise = ac.createBufferSource();
    noise.buffer = buf;
    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900 + p * 1200, now);
    filter.Q.setValueAtTime(1.4, now);
    const nGain = ac.createGain();
    nGain.gain.setValueAtTime(0.12 + p * 0.34, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ac.destination);
    registerAudioNode(noise);
    noise.start(now);

    const osc = ac.createOscillator();
    const oGain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150 + p * 190, now);
    osc.frequency.exponentialRampToValueAtTime(80 + p * 40, now + 0.14);
    oGain.gain.setValueAtTime(0.10 + p * 0.22, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(oGain);
    oGain.connect(ac.destination);
    registerAudioNode(osc);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  function playSandImpact(heightM) {
    if (!canPlayAudio()) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const intensity = Math.sqrt(Math.max(0.2, heightM) / 2.5);

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(128 - intensity * 26, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.15);
    gain.gain.setValueAtTime(0.16 + intensity * 0.38, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    osc.connect(gain);
    gain.connect(ac.destination);
    registerAudioNode(osc);
    osc.start(now);
    osc.stop(now + 0.18);

    const bufLen = Math.floor(ac.sampleRate * 0.16);
    const buf = ac.createBuffer(1, bufLen, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.35));
    }
    const noise = ac.createBufferSource();
    noise.buffer = buf;
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1400 + intensity * 600, now);
    bp.Q.setValueAtTime(0.9, now);
    const nGain = ac.createGain();
    nGain.gain.setValueAtTime(0.06 + intensity * 0.20, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(ac.destination);
    registerAudioNode(noise);
    noise.start(now);
  }

  function syncMuteIcon() {
    const enabled = Boolean(ctx && ctx.audio && ctx.audio.enabled);
    muteBtn.textContent = enabled ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-pressed', String(!enabled));
  }

  function renderPanel() {
    const cfg = STEP_CONFIG[state.step];
    panelEl.innerHTML = '';

    if (state.phase === 'guess') {
      const badge = document.createElement('span');
      badge.className = 'panel-badge';
      badge.textContent = '先猜猜看';

      const q = document.createElement('p');
      q.className = 'panel-prompt';
      q.textContent = cfg.guessQuestion;

      const row = document.createElement('div');
      row.className = 'choice-row';
      cfg.choices.forEach((ch) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.dataset.choice = ch.id;
        btn.innerHTML = `<span class="choice-icon" aria-hidden="true">${ch.icon}</span><span>${ch.text}</span>`;
        btn.addEventListener('click', () => {
          playSoftTick(560, 0.06);
          state.guesses[state.step] = ch.id;
          state.phase = 'act';
          updateControls();
          renderPanel();
        }, evOpts);
        row.appendChild(btn);
      });
      panelEl.append(badge, q, row);
    } else if (state.phase === 'act' || state.phase === 'running') {
      const badge = document.createElement('span');
      badge.className = 'panel-badge';
      badge.textContent = state.phase === 'running' ? '仔細觀察' : '動手試試看';

      const hint = document.createElement('p');
      hint.className = 'panel-prompt';
      hint.textContent = state.phase === 'running'
        ? (state.slowMo ? '慢動作重播中……' : '看看發生了什麼改變！')
        : cfg.actHint;

      const sub = document.createElement('p');
      sub.className = 'panel-text';
      sub.textContent = state.step === 1
        ? '觀察橡皮筋有沒有拉長，紙團有沒有飛出去。'
        : state.step === 2
          ? '試著拉一點點，再拉很長，比較小旗子的位置！'
          : '試著從不同高度放手，比較沙坑的深淺！';

      panelEl.append(badge, hint, sub);
    } else {
      const picked = state.guesses[state.step];
      const isRight = picked === cfg.correct;
      const badge = document.createElement('span');
      badge.className = `panel-badge ${picked ? (isRight ? 'is-ok' : 'is-try') : ''}`;
      badge.textContent = picked ? (isRight ? cfg.okText : cfg.wrongText) : '觀察結果';

      const main = document.createElement('p');
      main.className = 'panel-prompt';
      main.textContent = cfg.resultMain;

      const quote = document.createElement('p');
      quote.className = 'panel-quote';
      quote.textContent = `課本說：「${cfg.quote}」`;

      panelEl.append(badge, main, quote);
    }
  }

  function updateControls() {
    stepBtns.forEach((btn) => {
      const active = Number(btn.dataset.step) === state.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    const isBusy = state.phase === 'running';
    const isGuess = state.phase === 'guess';
    const isResult = state.phase === 'result';

    demoBtn.classList.toggle('is-hidden', isGuess);
    demoBtn.disabled = isBusy || isGuess;
    retryBtn.classList.toggle('is-hidden', isGuess);
    retryBtn.disabled = isBusy;

    const canSlowMo = isResult && (
      (state.step === 2 && Boolean(state.lastShot)) ||
      (state.step === 3 && Boolean(state.lastAppleDrop))
    );
    slowmoBtn.classList.toggle('is-hidden', !canSlowMo);
    slowmoBtn.disabled = isBusy;

    prevBtn.disabled = state.step <= 1;
    nextBtn.disabled = state.step >= 3;
    canvas.classList.toggle('is-locked', isGuess || isBusy);
  }

  function addPopup(text, x, y, maxScale, color) {
    state.popups.push({ text, x, y, scale: 0.4, maxScale, alpha: 1, color, age: 0, life: 0.95 });
  }

  function addSoundRings(x, y, maxR, count) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      state.soundRings.push({ x, y, r: 8 + i * 7, maxR: maxR + i * 16, alpha: 0.85 - i * 0.18, age: -i * 0.06, life: 0.48 });
    }
  }

  function addEnergyFlow(x0, y0, x1, y1, count) {
    const cx = (x0 + x1) * 0.5;
    const cy = Math.min(y0, y1) - 34;
    const n = reducedMotion ? Math.min(3, count) : count;
    for (let i = 0; i < n; i++) {
      state.energyDots.push({ t: -i * 0.055, duration: 0.42, x0, y0, cx, cy, x1, y1 });
    }
  }

  function addParticles(x, y, count, colorList, speedMin, speedMax, upwardBias, gravity = 320) {
    const n = reducedMotion ? Math.min(4, Math.ceil(count * 0.15)) : count;
    for (let i = 0; i < n; i++) {
      const ang = -Math.PI * (0.15 + Math.random() * 0.7);
      const spd = speedMin + Math.random() * (speedMax - speedMin);
      state.particles.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 4,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - upwardBias,
        r: 1.8 + Math.random() * 2.4,
        color: colorList[i % colorList.length],
        alpha: 1,
        age: 0,
        life: 0.45 + Math.random() * 0.35,
        gravity
      });
    }
  }

  function triggerShake(amp) {
    if (reducedMotion) return;
    state.shakeAmp = Math.max(state.shakeAmp, amp);
    state.shakeTime = 0.24;
  }

  function triggerFlash(alpha) {
    if (reducedMotion) return;
    state.flashAlpha = Math.max(state.flashAlpha, alpha);
  }

  function resetBallReady() {
    state.ball.mode = 'ready';
    state.ball.xM = 0;
    state.ball.yM = DESK_HEIGHT_M;
    state.ball.vxM = 0;
    state.ball.vyM = 0;
    state.ball.rot = 0;
    state.ball.trail = [];
    state.ball.settleTimer = 0;
    state.ball.bounceCount = 0;
    state.pullRatio = 0;
    state.angleDeg = DEFAULT_ANGLE_DEG;
    state.storedBar = 0;
    state.motionBar = 0;
  }

  function triggerStep1Drop() {
    state.slowMo = false;
    state.pullRatio = 0;
    state.storedBar = 0;
    state.motionBar = 0;
    state.phase = 'running';
    state.ball.mode = 'dropped_desk';
    state.ball.xM = 0;
    state.ball.yM = DESK_HEIGHT_M + 0.06;
    state.ball.vyM = 0;
    state.ball.settleTimer = 0;
    updateControls();
    renderPanel();
  }

  function launchPaperBall(pullRatio, angleDeg, isReplay = false) {
    const p = Math.max(0.08, Math.min(1, pullRatio));
    const ang = Math.max(MIN_ANGLE_DEG, Math.min(MAX_ANGLE_DEG, angleDeg));
    const rad = (ang * Math.PI) / 180;
    const speed = MAX_SPEED_MS * p;

    state.pullRatio = p;
    state.angleDeg = ang;
    state.slowMo = isReplay;
    state.phase = 'running';
    state.lastShot = { pullRatio: p, angleDeg: ang };

    state.ball.mode = 'flying';
    state.ball.xM = 0;
    state.ball.yM = DESK_HEIGHT_M;
    state.ball.vxM = speed * Math.cos(rad);
    state.ball.vyM = speed * Math.sin(rad);
    state.ball.rot = 0;
    state.ball.trail = [{ xM: 0, yM: DESK_HEIGHT_M }];
    state.ball.launchPull = p;
    state.ball.launchAngleDeg = ang;
    state.ball.bounceCount = 0;
    state.ball.isReplay = isReplay;

    state.bandVibAmp = 10 + p * 18;
    state.bandVibPhase = 0;

    const energyLevel = 0.15 * p + 0.85 * p * p;
    state.storedBar = energyLevel;
    state.motionBar = 0;

    const L = getSceneALayout();
    playBandSnap(p);
    addPopup('啪！', L.pegCenterX + 18, L.pegY - 22, 0.85 + p * 0.75, '#8a5cc2');
    addSoundRings(L.pegCenterX, L.pegY, 22 + p * 44, p > 0.6 ? 3 : 2);
    addEnergyFlow(L.pegCenterX, L.pegY, L.pegCenterX + 55 + p * 55, L.pegY - 24 - p * 30, Math.round(5 + p * 7));
    triggerShake(1.2 + p * 3.8);
    triggerFlash(0.06 + p * 0.12);

    updateControls();
    renderPanel();
  }

  function resetAppleReady() {
    const hInfo = APPLE_HEIGHTS[state.appleIdx];
    state.appleDragY = null;
    state.appleAnim.mode = 'ready';
    state.appleAnim.yM = hInfo.heightM;
    state.appleAnim.vyM = 0;
    state.appleAnim.rot = 0;
    state.appleAnim.impactTimer = 0;
    state.storedBar = hInfo.heightM / 2.5;
    state.motionBar = 0;
  }

  function dropApple(heightIdx, isReplay = false, replaySlot = null) {
    const idx = Math.max(0, Math.min(APPLE_HEIGHTS.length - 1, heightIdx));
    const hInfo = APPLE_HEIGHTS[idx];
    const slot = isReplay && replaySlot !== null ? replaySlot : state.nextSlot;

    state.appleIdx = idx;
    state.appleDragY = null;
    state.slowMo = isReplay;
    state.phase = 'running';

    state.appleAnim.mode = 'falling';
    state.appleAnim.slot = slot;
    state.appleAnim.startH = hInfo.heightM;
    state.appleAnim.yM = hInfo.heightM;
    state.appleAnim.vyM = 0;
    state.appleAnim.rot = 0;
    state.appleAnim.impactTimer = 0;
    state.appleAnim.label = hInfo.label;
    state.appleAnim.isReplay = isReplay;

    state.lastAppleDrop = { heightIdx: idx, slot };
    state.storedBar = hInfo.heightM / 2.5;
    state.motionBar = 0;

    updateControls();
    renderPanel();
  }

  function startDemo() {
    state.demoQueue = null;
    state.slowMo = false;
    state.dragging = false;

    if (state.step === 1) {
      resetBallReady();
      triggerStep1Drop();
    } else if (state.step === 2) {
      resetBallReady();
      state.phase = 'running';
      state.demoQueue = {
        active: true,
        type: 'step2',
        stage: 'pull_short',
        timer: 0,
        pullDuration: 0.72,
        targetPull: 0.5
      };
      updateControls();
      renderPanel();
    } else if (state.step === 3) {
      if (state.apples.length >= 2) {
        state.apples = [];
        state.nextSlot = 0;
      }
      state.appleIdx = 0;
      resetAppleReady();
      state.phase = 'running';
      state.demoQueue = { active: true, type: 'step3', stage: 'pose_knee', timer: 0 };
      updateControls();
      renderPanel();
    }
  }

  function startSlowMoReplay() {
    state.demoQueue = null;
    if (state.step === 2 && state.lastShot) {
      resetBallReady();
      launchPaperBall(state.lastShot.pullRatio, state.lastShot.angleDeg, true);
    } else if (state.step === 3 && state.lastAppleDrop) {
      dropApple(state.lastAppleDrop.heightIdx, true, state.lastAppleDrop.slot);
    }
  }

  function setStep(n) {
    const next = Math.max(1, Math.min(3, Math.round(Number(n) || 1)));
    state.demoQueue = null;
    state.slowMo = false;
    state.dragging = false;
    state.pointerId = null;
    state.step = next;
    state.phase = state.guesses[next] ? 'act' : 'guess';
    state.popups = [];
    state.particles = [];
    state.energyDots = [];
    state.soundRings = [];
    state.shakeAmp = 0;
    state.flashAlpha = 0;

    if (next === 1 || next === 2) {
      resetBallReady();
    } else {
      state.appleIdx = 3;
      resetAppleReady();
    }
    updateControls();
    renderPanel();
    updateCanvasSize();
  }

  function retryCurrentStep() {
    state.demoQueue = null;
    state.slowMo = false;
    state.dragging = false;
    state.phase = 'act';
    if (state.step === 1 || state.step === 2) resetBallReady();
    else resetAppleReady();
    updateControls();
    renderPanel();
  }

  function resetAll() {
    stopAllAudio();
    state.demoQueue = null;
    state.slowMo = false;
    state.dragging = false;
    state.pointerId = null;
    state.step = 1;
    state.phase = 'guess';
    state.guesses = { 1: null, 2: null, 3: null };
    state.flags = [];
    state.apples = [];
    state.nextSlot = 0;
    state.lastShot = null;
    state.lastAppleDrop = null;
    state.popups = [];
    state.particles = [];
    state.energyDots = [];
    state.soundRings = [];
    state.shakeAmp = 0;
    state.flashAlpha = 0;
    state.appleIdx = 3;
    resetBallReady();
    updateControls();
    renderPanel();
    updateCanvasSize();
  }

  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function handlePointerDown(e) {
    if (isPoster || state.phase === 'guess' || state.phase === 'running') return;
    const pt = getCanvasCoords(e);

    if (state.step === 1) {
      const L = getSceneALayout();
      const dist = Math.hypot(pt.x - L.pegCenterX, pt.y - L.pegY);
      if (dist <= 44 || (pt.x <= L.deskRightX + 20 && pt.y >= L.deskTopY - 56 && pt.y <= L.floorY)) {
        triggerStep1Drop();
      }
      return;
    }

    if (state.step === 2) {
      const L = getSceneALayout();
      if (state.ball.mode !== 'ready') resetBallReady();
      const pulled = getPulledBallScreenPos(L);
      const dist = Math.hypot(pt.x - pulled.x, pt.y - pulled.y);
      const nearPeg = Math.hypot(pt.x - L.pegCenterX, pt.y - L.pegY);
      if (dist <= 48 || nearPeg <= 48) {
        state.dragging = true;
        state.pointerId = e.pointerId;
        state.phase = 'act';
        canvas.classList.add('is-dragging');
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        updatePullFromPoint(pt, L);
        updateControls();
        renderPanel();
      }
      return;
    }

    if (state.step === 3) {
      const L = getSceneBLayout();
      if (state.appleAnim.mode !== 'ready') resetAppleReady();
      const ax = L.slotXs[state.nextSlot];
      const ay = L.heightToY(state.appleDragY !== null ? state.appleDragY : APPLE_HEIGHTS[state.appleIdx].heightM);
      const dist = Math.hypot(pt.x - ax, pt.y - ay);
      if (dist <= 48 || (pt.x >= L.boxLeft - 24 && pt.x <= L.boxRight + 12 && pt.y >= 16 && pt.y <= L.sandTopY)) {
        state.dragging = true;
        state.pointerId = e.pointerId;
        state.phase = 'act';
        canvas.classList.add('is-dragging');
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        updateAppleFromPoint(pt, L);
        updateControls();
        renderPanel();
      }
    }
  }

  function updatePullFromPoint(pt, L) {
    const dx = L.pegCenterX - pt.x;
    const dy = pt.y - L.pegY;
    const clampedDx = Math.max(0, Math.min(L.maxPullPx, dx));
    const ratio = clampedDx / L.maxPullPx;
    state.pullRatio = ratio;
    const rawAngle = DEFAULT_ANGLE_DEG + (dy / Math.max(40, L.maxPullPx)) * 24;
    state.angleDeg = Math.max(MIN_ANGLE_DEG, Math.min(MAX_ANGLE_DEG, rawAngle));
    state.storedBar = ratio > 0.02 ? (0.15 * ratio + 0.85 * ratio * ratio) : 0;
    state.motionBar = 0;
  }

  function updateAppleFromPoint(pt, L) {
    const hM = Math.max(0.32, Math.min(2.65, L.yToHeight(pt.y)));
    let nearestIdx = 0;
    let bestDiff = Infinity;
    APPLE_HEIGHTS.forEach((item, i) => {
      const d = Math.abs(hM - item.heightM);
      if (d < bestDiff) { bestDiff = d; nearestIdx = i; }
    });
    if (nearestIdx !== state.appleIdx) {
      playSoftTick(380 + nearestIdx * 90, 0.045);
    }
    state.appleIdx = nearestIdx;
    const snapH = APPLE_HEIGHTS[nearestIdx].heightM;
    state.appleDragY = hM * 0.35 + snapH * 0.65;
    state.storedBar = snapH / 2.5;
    state.motionBar = 0;
  }

  function handlePointerMove(e) {
    if (!state.dragging || e.pointerId !== state.pointerId) return;
    const pt = getCanvasCoords(e);
    if (state.step === 2) updatePullFromPoint(pt, getSceneALayout());
    else if (state.step === 3) updateAppleFromPoint(pt, getSceneBLayout());
  }

  function handlePointerUp(e) {
    if (!state.dragging || e.pointerId !== state.pointerId) return;
    state.dragging = false;
    state.pointerId = null;
    canvas.classList.remove('is-dragging');
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}

    if (state.step === 2) {
      if (state.pullRatio >= 0.08) launchPaperBall(state.pullRatio, state.angleDeg, false);
      else resetBallReady();
    } else if (state.step === 3) {
      dropApple(state.appleIdx, false);
    }
  }

  function handleCanvasKeyDown(e) {
    if (isPoster || state.phase === 'guess' || state.phase === 'running') return;

    if (state.step === 1) {
      if (e.code === 'Space' || e.key === ' ') { e.preventDefault(); triggerStep1Drop(); }
      return;
    }
    if (state.step === 2) {
      if (state.ball.mode !== 'ready') resetBallReady();
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        state.pullRatio = Math.min(1, state.pullRatio + 0.1);
        state.storedBar = 0.15 * state.pullRatio + 0.85 * state.pullRatio * state.pullRatio;
        playSoftTick(400 + state.pullRatio * 240, 0.04);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        state.pullRatio = Math.max(0, state.pullRatio - 0.1);
        state.storedBar = state.pullRatio > 0.02 ? (0.15 * state.pullRatio + 0.85 * state.pullRatio * state.pullRatio) : 0;
        playSoftTick(400 + state.pullRatio * 240, 0.04);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        state.angleDeg = Math.min(MAX_ANGLE_DEG, state.angleDeg + 3);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        state.angleDeg = Math.max(MIN_ANGLE_DEG, state.angleDeg - 3);
      } else if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        launchPaperBall(state.pullRatio >= 0.08 ? state.pullRatio : 0.5, state.angleDeg, false);
      }
      return;
    }
    if (state.step === 3) {
      if (state.appleAnim.mode !== 'ready') resetAppleReady();
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        state.appleIdx = Math.min(APPLE_HEIGHTS.length - 1, state.appleIdx + 1);
        resetAppleReady();
        playSoftTick(380 + state.appleIdx * 90, 0.045);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        state.appleIdx = Math.max(0, state.appleIdx - 1);
        resetAppleReady();
        playSoftTick(380 + state.appleIdx * 90, 0.045);
      } else if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        dropApple(state.appleIdx, false);
      }
    }
  }

  function tick(dtMs) {
    if (isPoster) { draw(); return; }
    const rawDt = Math.min(0.05, Math.max(0.001, (dtMs || 16.67) / 1000));
    const simDt = state.slowMo ? rawDt * 0.25 : rawDt;
    state.time += rawDt;

    state.blinkTimer -= rawDt;
    if (state.blinkTimer <= 0) {
      state.blinkState = 1;
      if (state.blinkTimer <= -0.14) {
        state.blinkState = 0;
        state.blinkTimer = 2.6 + Math.random() * 2.4;
      }
    }

    if (state.shakeTime > 0) {
      state.shakeTime = Math.max(0, state.shakeTime - rawDt);
      if (state.shakeTime === 0) state.shakeAmp = 0;
    }
    if (state.flashAlpha > 0) state.flashAlpha = Math.max(0, state.flashAlpha - rawDt * 1.4);

    if (state.bandVibAmp > 0.1) {
      state.bandVibPhase += simDt * 58;
      state.bandVibAmp *= Math.pow(0.025, simDt);
    } else {
      state.bandVibAmp = 0;
    }

    for (let i = state.popups.length - 1; i >= 0; i--) {
      const p = state.popups[i];
      p.age += simDt;
      const u = p.age / p.life;
      if (u >= 1) state.popups.splice(i, 1);
      else if (u < 0.22) p.scale = 0.4 + (p.maxScale - 0.4) * (u / 0.22);
      else { p.scale = p.maxScale; p.alpha = Math.max(0, 1 - (u - 0.22) / 0.78); }
    }
    for (let i = state.soundRings.length - 1; i >= 0; i--) {
      state.soundRings[i].age += simDt;
      if (state.soundRings[i].age >= state.soundRings[i].life) state.soundRings.splice(i, 1);
    }
    for (let i = state.energyDots.length - 1; i >= 0; i--) {
      state.energyDots[i].t += simDt;
      if (state.energyDots[i].t >= state.energyDots[i].duration) state.energyDots.splice(i, 1);
    }
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.age += simDt;
      if (pt.age >= pt.life) state.particles.splice(i, 1);
      else {
        pt.vy += pt.gravity * simDt;
        pt.x += pt.vx * simDt;
        pt.y += pt.vy * simDt;
        pt.alpha = Math.max(0, 1 - pt.age / pt.life);
      }
    }

    if (state.demoQueue && state.demoQueue.active) updateDemo(rawDt);

    if (state.step === 1 && state.ball.mode === 'dropped_desk') {
      state.ball.vyM -= GRAVITY * simDt;
      state.ball.yM += state.ball.vyM * simDt;
      if (state.ball.yM <= DESK_HEIGHT_M) {
        state.ball.yM = DESK_HEIGHT_M;
        if (state.ball.settleTimer === 0) {
          playPaperDrop();
          const L = getSceneALayout();
          addParticles(L.pegCenterX, L.deskTopY, 5, ['#d8cfc0', '#c8bba7'], 15, 45, 10, 180);
        }
        state.ball.settleTimer += simDt;
        if (state.ball.settleTimer >= 0.55) {
          state.ball.mode = 'settled';
          state.phase = 'result';
          updateControls();
          renderPanel();
        }
      }
    }

    if (state.step === 2 && state.ball.mode === 'flying') {
      const subSteps = 2;
      const hdt = simDt / subSteps;
      const p = state.ball.launchPull;
      const targetMotion = 0.15 * p + 0.85 * p * p;

      state.storedBar = Math.max(0, state.storedBar - simDt * 5.2);
      state.motionBar += (targetMotion - state.motionBar) * Math.min(1, simDt * 12);

      for (let s = 0; s < subSteps; s++) {
        state.ball.vyM -= GRAVITY * hdt;
        state.ball.xM += state.ball.vxM * hdt;
        state.ball.yM += state.ball.vyM * hdt;
        state.ball.rot += state.ball.vxM * hdt * 2.2;

        if (state.ball.xM > 8.7) {
          state.ball.xM = 8.7;
          state.ball.vxM = -Math.abs(state.ball.vxM) * 0.25;
        }
        if (state.ball.yM <= 0) {
          state.ball.yM = 0;
          const landingDistM = Math.max(0.1, state.ball.xM);
          const L = getSceneALayout();
          const hitX = L.worldToX(landingDistM);
          if (state.ball.bounceCount === 0) {
            state.ball.bounceCount = 1;
            playPaperDrop();
            addParticles(hitX, L.floorY - 2, Math.round(6 + p * 10), ['#d9c7ab', '#f2e8d5', '#c7b08e'], 25, 85, 20, 260);
            if (!state.ball.isReplay) {
              const label = p >= 0.65 ? '長' : '短';
              state.flags.push({ pullRatio: Number(p.toFixed(3)), distance: Number(landingDistM.toFixed(2)), label });
              if (state.flags.length > 6) state.flags.shift();
            }
            state.ball.vyM = Math.min(1.4, Math.abs(state.ball.vyM) * 0.18);
            state.ball.vxM *= 0.22;
          } else {
            state.ball.mode = 'settled';
            state.ball.vxM = 0;
            state.ball.vyM = 0;
            state.ball.settleTimer = 0;
            break;
          }
        }
      }
      const lastPt = state.ball.trail[state.ball.trail.length - 1];
      if (!lastPt || Math.hypot(state.ball.xM - lastPt.xM, state.ball.yM - lastPt.yM) > 0.14) {
        state.ball.trail.push({ xM: state.ball.xM, yM: state.ball.yM });
      }
    } else if (state.step === 2 && state.ball.mode === 'settled') {
      state.motionBar = Math.max(0, state.motionBar - rawDt * 2.8);
      state.ball.settleTimer += rawDt;
      if (state.demoQueue && state.demoQueue.active && state.demoQueue.type === 'step2') {
        if (state.demoQueue.stage === 'wait_short' && state.ball.settleTimer >= 0.65) {
          resetBallReady();
          state.demoQueue.stage = 'pull_long';
          state.demoQueue.timer = 0;
          state.demoQueue.targetPull = 1.0;
        } else if (state.demoQueue.stage === 'wait_long' && state.ball.settleTimer >= 0.65) {
          state.demoQueue = null;
          state.slowMo = false;
          state.phase = 'result';
          updateControls();
          renderPanel();
        }
      } else if (state.phase === 'running' && state.ball.settleTimer >= 0.55) {
        state.slowMo = false;
        state.phase = 'result';
        updateControls();
        renderPanel();
      }
    }

    if (state.step === 3 && state.appleAnim.mode === 'falling') {
      const a = state.appleAnim;
      a.vyM += GRAVITY * simDt;
      a.yM -= a.vyM * simDt;
      a.rot += simDt * 1.4;

      const clampedY = Math.max(0, a.yM);
      state.storedBar = clampedY / 2.5;
      state.motionBar = (a.startH - clampedY) / 2.5;

      if (!reducedMotion && Math.random() < simDt * 14) {
        const L = getSceneBLayout();
        const ax = L.slotXs[a.slot];
        const ay = L.heightToY(clampedY);
        state.energyDots.push({ t: 0, duration: 0.25, x0: ax - 18, y0: ay - 24, cx: ax - 24, cy: ay - 8, x1: ax, y1: ay + 6 });
      }

      if (a.yM <= 0) {
        a.yM = 0;
        a.mode = 'impacted';
        a.impactTimer = 0;
        const h = a.startH;
        const sqrtRatio = Math.sqrt(h / 2.5);
        const craterDepth = Number((Math.sqrt(h) * 10).toFixed(2));

        const L = getSceneBLayout();
        const ix = L.slotXs[a.slot];
        const iy = L.sandTopY;

        playSandImpact(h);
        triggerShake(1.5 + sqrtRatio * 5.0);
        triggerFlash(0.05 + sqrtRatio * 0.14);
        addPopup('咚！', ix, iy - 24 - sqrtRatio * 14, 0.72 + sqrtRatio * 0.85, '#8a5cc2');
        addSoundRings(ix, iy - 6, 18 + sqrtRatio * 42, h >= 1.3 ? 3 : 2);

        const sandCount = Math.round(10 + (h / 2.5) * 44);
        addParticles(
          ix, iy - 2, sandCount,
          ['#f2d184', '#e3b864', '#c99642', '#fae2a8'],
          45 + sqrtRatio * 40, 95 + sqrtRatio * 140, 35 + sqrtRatio * 70, 420
        );

        if (!a.isReplay) {
          const entry = { slot: a.slot, height: h, label: a.label, craterDepth };
          const existingIdx = state.apples.findIndex((c) => c.slot === a.slot);
          if (existingIdx >= 0) state.apples[existingIdx] = entry;
          else state.apples.push(entry);
          state.nextSlot = (state.nextSlot + 1) % 3;
        }
      }
    } else if (state.step === 3 && state.appleAnim.mode === 'impacted') {
      state.motionBar = Math.max(0, state.motionBar - rawDt * 2.6);
      state.storedBar = Math.max(0, state.storedBar - rawDt * 2.6);
      state.appleAnim.impactTimer += rawDt;

      if (state.demoQueue && state.demoQueue.active && state.demoQueue.type === 'step3') {
        if (state.demoQueue.stage === 'wait_knee' && state.appleAnim.impactTimer >= 0.85) {
          state.appleIdx = 3;
          resetAppleReady();
          state.demoQueue.stage = 'pose_branch';
          state.demoQueue.timer = 0;
        } else if (state.demoQueue.stage === 'wait_branch' && state.appleAnim.impactTimer >= 0.85) {
          state.demoQueue = null;
          state.slowMo = false;
          state.phase = 'result';
          updateControls();
          renderPanel();
        }
      } else if (state.phase === 'running' && state.appleAnim.impactTimer >= 0.7) {
        state.slowMo = false;
        state.phase = 'result';
        updateControls();
        renderPanel();
      }
    }
    draw();
  }

  function updateDemo(dt) {
    const q = state.demoQueue;
    if (!q || !q.active) return;

    if (q.type === 'step2' && (q.stage === 'pull_short' || q.stage === 'pull_long')) {
      q.timer += dt;
      const u = Math.min(1, q.timer / q.pullDuration);
      const ease = 1 - Math.pow(1 - u, 3);
      state.pullRatio = q.targetPull * ease;
      state.angleDeg = DEFAULT_ANGLE_DEG;
      state.storedBar = 0.15 * state.pullRatio + 0.85 * state.pullRatio * state.pullRatio;
      state.motionBar = 0;
      if (u >= 1) {
        q.stage = q.stage === 'pull_short' ? 'wait_short' : 'wait_long';
        launchPaperBall(q.targetPull, DEFAULT_ANGLE_DEG, false);
      }
    } else if (q.type === 'step3') {
      if (q.stage === 'pose_knee') {
        q.timer += dt;
        state.appleIdx = 0;
        state.appleDragY = APPLE_HEIGHTS[0].heightM;
        state.storedBar = APPLE_HEIGHTS[0].heightM / 2.5;
        if (q.timer >= 0.55) { q.stage = 'wait_knee'; dropApple(0, false); }
      } else if (q.stage === 'pose_branch') {
        q.timer += dt;
        state.appleIdx = 3;
        state.appleDragY = APPLE_HEIGHTS[3].heightM;
        state.storedBar = APPLE_HEIGHTS[3].heightM / 2.5;
        if (q.timer >= 0.65) { q.stage = 'wait_branch'; dropApple(3, false); }
      }
    }
  }

  function lerp(a, b, t) { return a + (b - a) * t; }

  function lerpColorHex(c1, c2, t) {
    const k = Math.max(0, Math.min(1, t));
    const r = Math.round(lerp(parseInt(c1.slice(1, 3), 16), parseInt(c2.slice(1, 3), 16), k));
    const gr = Math.round(lerp(parseInt(c1.slice(3, 5), 16), parseInt(c2.slice(3, 5), 16), k));
    const b = Math.round(lerp(parseInt(c1.slice(5, 7), 16), parseInt(c2.slice(5, 7), 16), k));
    return `rgb(${r},${gr},${b})`;
  }

  function drawRoundedRect(x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rad, y);
    g.arcTo(x + w, y, x + w, y + h, rad);
    g.arcTo(x + w, y + h, x, y + h, rad);
    g.arcTo(x, y + h, x, y, rad);
    g.arcTo(x, y, x + w, y, rad);
    g.closePath();
  }

  function getPulledBallScreenPos(L) {
    const pullPx = state.pullRatio * L.maxPullPx;
    const dy = ((state.angleDeg - DEFAULT_ANGLE_DEG) / 24) * Math.max(40, L.maxPullPx);
    return {
      x: L.pegCenterX - pullPx,
      y: L.pegY + Math.max(-24, Math.min(24, dy * 0.55))
    };
  }

  function drawEnergyPanel(x, y, compact) {
    const panelW = compact ? 156 : 196;
    const panelH = compact ? 52 : 58;
    g.save();
    drawRoundedRect(x, y, panelW, panelH, 10);
    g.fillStyle = 'rgba(255, 255, 255, 0.92)';
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    g.stroke();

    const rows = [
      { label: '儲存的能量', color: '#c2407a', track: '#f8e2ec', val: state.storedBar, icon: 'stored' },
      { label: '運動的能量', color: '#2f7fc1', track: '#e0effa', val: state.motionBar, icon: 'motion' }
    ];
    rows.forEach((row, idx) => {
      const ry = y + (compact ? 15 : 17) + idx * (compact ? 22 : 24);
      const labelX = x + 10;
      g.save();
      g.strokeStyle = row.color;
      g.lineWidth = 2;
      g.beginPath();
      if (row.icon === 'stored') {
        g.moveTo(labelX, ry + 3); g.lineTo(labelX + 3, ry - 4);
        g.lineTo(labelX + 6, ry + 3); g.lineTo(labelX + 9, ry - 4);
        g.lineTo(labelX + 12, ry + 3);
      } else {
        g.moveTo(labelX, ry); g.lineTo(labelX + 10, ry);
        g.moveTo(labelX + 6, ry - 4); g.lineTo(labelX + 11, ry); g.lineTo(labelX + 6, ry + 4);
      }
      g.stroke();
      g.restore();

      g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.fillStyle = '#1f3436';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText(row.label, labelX + 16, ry);

      const barX = x + (compact ? 102 : 108);
      const barW = panelW - (barX - x) - 10;
      const barH = 10;
      const barY = ry - barH / 2;
      drawRoundedRect(barX, barY, barW, barH, 5);
      g.fillStyle = row.track;
      g.fill();

      const fillW = Math.max(0, Math.min(1, row.val)) * barW;
      if (fillW > 1) {
        drawRoundedRect(barX, barY, Math.max(8, fillW), barH, 5);
        g.fillStyle = row.color;
        g.fill();
      }
    });
    g.restore();
  }

  // Draw Scene A: Classroom
  function drawSceneA() {
    const L = getSceneALayout();
    const { w, h, floorY, narrow } = L;

    const wallGrad = g.createLinearGradient(0, 0, 0, floorY);
    wallGrad.addColorStop(0, '#faf6ec');
    wallGrad.addColorStop(1, '#ede4d2');
    g.fillStyle = wallGrad;
    g.fillRect(0, 0, w, floorY);

    const wainscotY = floorY - Math.min(82, h * 0.28);
    g.fillStyle = '#e5dac4';
    g.fillRect(0, wainscotY, w, floorY - wainscotY);
    g.fillStyle = '#d3c4a8';
    g.fillRect(0, wainscotY, w, 4);

    // Window
    const winX = narrow ? w * 0.08 : w * 0.14;
    const winY = narrow ? 18 : 24;
    const winW = narrow ? w * 0.28 : w * 0.22;
    const winH = Math.min(106, floorY * 0.42);
    g.save();
    drawRoundedRect(winX, winY, winW, winH, 6);
    g.clip();
    const skyG = g.createLinearGradient(0, winY, 0, winY + winH);
    skyG.addColorStop(0, '#a6daf8');
    skyG.addColorStop(1, '#e4f5ff');
    g.fillStyle = skyG;
    g.fillRect(winX, winY, winW, winH);

    const cloudOffset = ((state.time * 9) % (winW + 60)) - 30;
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.beginPath();
    g.arc(winX + cloudOffset, winY + winH * 0.34, 12, 0, Math.PI * 2);
    g.arc(winX + cloudOffset + 12, winY + winH * 0.30, 15, 0, Math.PI * 2);
    g.arc(winX + cloudOffset + 25, winY + winH * 0.35, 11, 0, Math.PI * 2);
    g.fill();

    const sway = Math.sin(state.time * 1.4) * 3;
    g.fillStyle = '#7bb872';
    g.beginPath();
    g.arc(winX + winW * 0.24 + sway, winY + winH + 2, 24, 0, Math.PI * 2);
    g.arc(winX + winW * 0.68 - sway * 0.7, winY + winH + 6, 28, 0, Math.PI * 2);
    g.fill();
    g.restore();

    g.strokeStyle = '#ffffff';
    g.lineWidth = 5;
    drawRoundedRect(winX, winY, winW, winH, 6);
    g.stroke();
    g.strokeStyle = '#c8d6d9';
    g.lineWidth = 1.5;
    g.stroke();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(winX + winW / 2, winY); g.lineTo(winX + winW / 2, winY + winH);
    g.moveTo(winX, winY + winH * 0.52); g.lineTo(winX + winW, winY + winH * 0.52);
    g.stroke();

    // Chalkboard
    const cbX = w * 0.43;
    const cbW = narrow ? w * 0.36 : w * 0.34;
    const cbY = narrow ? 20 : 26;
    const cbH = Math.min(92, floorY * 0.38);
    drawRoundedRect(cbX - 5, cbY - 5, cbW + 10, cbH + 10, 6);
    g.fillStyle = '#a47549';
    g.fill();
    const slateGrad = g.createLinearGradient(cbX, cbY, cbX, cbY + cbH);
    slateGrad.addColorStop(0, '#2e5c4a');
    slateGrad.addColorStop(1, '#254c3d');
    g.fillStyle = slateGrad;
    g.fillRect(cbX, cbY, cbW, cbH);
    g.fillStyle = '#8b5e35';
    g.fillRect(cbX - 6, cbY + cbH + 4, cbW + 12, 6);

    // Wooden floor
    const floorGrad = g.createLinearGradient(0, floorY, 0, h);
    floorGrad.addColorStop(0, '#d7b281');
    floorGrad.addColorStop(1, '#bf9562');
    g.fillStyle = floorGrad;
    g.fillRect(0, floorY, w, h - floorY);
    g.strokeStyle = 'rgba(120, 78, 36, 0.22)';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(0, floorY); g.lineTo(w, floorY);
    g.moveTo(0, floorY + (h - floorY) * 0.45); g.lineTo(w, floorY + (h - floorY) * 0.45);
    g.stroke();

    drawClassroomDoor(L);
    drawTrashCan(L);
    drawSchoolBag(L);
    drawPencilCase(L);
    drawFlags(L);
    drawDeskAndSlingshot(L);
    drawBallAndEffects(L);
    drawEnergyPanel(10, 10, narrow);
  }

  function drawClassroomDoor(L) {
    const x = L.worldToX(8.6);
    const doorW = L.narrow ? 32 : 48;
    const doorH = Math.min(138, L.floorY - 30);
    const left = x - doorW * 0.45;
    const top = L.floorY - doorH;

    g.fillStyle = 'rgba(65, 45, 24, 0.18)';
    g.beginPath();
    g.ellipse(x, L.floorY + 3, doorW * 0.65, 5, 0, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#8b5e35';
    g.fillRect(left - 4, top - 4, doorW + 8, doorH + 4);
    const dg = g.createLinearGradient(left, top, left + doorW, top);
    dg.addColorStop(0, '#c89259');
    dg.addColorStop(0.7, '#b57f47');
    dg.addColorStop(1, '#9d6b38');
    g.fillStyle = dg;
    g.fillRect(left, top, doorW, doorH);

    const pw = doorW * 0.56;
    const ph = doorH * 0.3;
    const px = left + (doorW - pw) / 2;
    const py = top + 12;
    g.fillStyle = '#d8edf4';
    g.fillRect(px, py, pw, ph);
    g.strokeStyle = '#7e522d';
    g.lineWidth = 2;
    g.strokeRect(px, py, pw, ph);

    g.fillStyle = '#e5b84b';
    g.beginPath();
    g.arc(left + 8, top + doorH * 0.56, 3.6, 0, Math.PI * 2);
    g.fill();

    drawFloorLabel('門', x, L.narrow ? (L.floorY - 36) : (L.floorY + 22));
  }

  function drawTrashCan(L) {
    const x = L.worldToX(5.0);
    const wTop = L.narrow ? 22 : 32;
    const wBot = L.narrow ? 16 : 24;
    const h = L.narrow ? 26 : 36;
    const y = L.floorY;

    g.fillStyle = 'rgba(65, 45, 24, 0.22)';
    g.beginPath();
    g.ellipse(x + 2, y + 2, wBot * 0.72, 4.5, 0, 0, Math.PI * 2);
    g.fill();

    const tg = g.createLinearGradient(x - wTop / 2, y - h, x + wTop / 2, y - h);
    tg.addColorStop(0, '#6a979e');
    tg.addColorStop(0.35, '#95bfc5');
    tg.addColorStop(1, '#527c82');
    g.fillStyle = tg;
    g.beginPath();
    g.moveTo(x - wTop / 2, y - h);
    g.lineTo(x + wTop / 2, y - h);
    g.lineTo(x + wBot / 2, y);
    g.lineTo(x - wBot / 2, y);
    g.closePath();
    g.fill();

    g.fillStyle = '#3f6369';
    g.beginPath();
    g.ellipse(x, y - h, wTop / 2, 4, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#b4d6db';
    g.lineWidth = 1.5;
    g.stroke();

    drawFloorLabel('垃圾桶', x, L.narrow ? (L.floorY + 18) : (L.floorY + 22));
  }

  function drawSchoolBag(L) {
    const x = L.worldToX(2.7);
    const bw = L.narrow ? 24 : 34;
    const bh = L.narrow ? 28 : 38;
    const y = L.floorY;

    g.fillStyle = 'rgba(65, 45, 24, 0.22)';
    g.beginPath();
    g.ellipse(x + 2, y + 2, bw * 0.62, 5, 0, 0, Math.PI * 2);
    g.fill();

    g.strokeStyle = '#2d4e73';
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(x, y - bh, 5, Math.PI, 0);
    g.stroke();

    const bg = g.createLinearGradient(x - bw / 2, y - bh, x + bw / 2, y);
    bg.addColorStop(0, '#4f80b3');
    bg.addColorStop(1, '#315882');
    drawRoundedRect(x - bw / 2, y - bh, bw, bh, 7);
    g.fillStyle = bg;
    g.fill();

    drawRoundedRect(x - bw / 2, y - bh, bw, bh * 0.45, 7);
    g.fillStyle = '#f08a6c';
    g.fill();

    drawRoundedRect(x - bw * 0.34, y - bh * 0.46, bw * 0.68, bh * 0.36, 4);
    g.fillStyle = '#6292c4';
    g.fill();
    g.fillStyle = '#f4cc5c';
    g.fillRect(x - 3, y - bh * 0.6, 6, 6);

    drawFloorLabel('書包', x, L.narrow ? (y - bh - 18) : (L.floorY + 22));
  }

  function drawPencilCase(L) {
    const x = L.worldToX(1.2);
    const pw = L.narrow ? 22 : 32;
    const ph = L.narrow ? 10 : 12;
    const y = L.floorY;

    g.fillStyle = 'rgba(65, 45, 24, 0.22)';
    g.beginPath();
    g.ellipse(x + 1, y + 1.5, pw * 0.58, 3.5, 0, 0, Math.PI * 2);
    g.fill();

    const pg = g.createLinearGradient(x, y - ph, x, y);
    pg.addColorStop(0, '#f7c959');
    pg.addColorStop(1, '#d99e2b');
    drawRoundedRect(x - pw / 2, y - ph, pw, ph, 4);
    g.fillStyle = pg;
    g.fill();
    g.strokeStyle = '#9c6e18';
    g.lineWidth = 1;
    g.stroke();

    g.fillStyle = '#2d6c75';
    g.fillRect(x - pw / 2 + 2, y - ph * 0.55, pw - 4, 2.5);

    drawFloorLabel('鉛筆盒', x, L.narrow ? (L.floorY + 18) : (L.floorY + 22));
  }

  function drawFloorLabel(text, x, y) {
    g.save();
    g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const tw = g.measureText(text).width;
    const padX = 5;
    const cx = Math.max(tw / 2 + padX + 2, Math.min(state.cssW - tw / 2 - padX - 2, x));
    drawRoundedRect(cx - tw / 2 - padX, y - 10, tw + padX * 2, 20, 6);
    g.fillStyle = 'rgba(255, 255, 255, 0.9)';
    g.fill();
    g.strokeStyle = 'rgba(215, 230, 232, 0.9)';
    g.lineWidth = 1;
    g.stroke();
    g.fillStyle = '#1f3436';
    g.fillText(text, cx, y);
    g.restore();
  }

  function drawFlags(L) {
    if (state.flags.length === 0) return;
    const placed = [];
    state.flags.forEach((flag, idx) => {
      const fx = L.worldToX(flag.distance);
      let poleH = L.narrow ? 44 : 54;
      for (const prevX of placed) {
        if (Math.abs(fx - prevX) < 30) poleH += 22;
      }
      placed.push(fx);

      const isLong = flag.label === '長';
      const fillCol = isLong ? '#c2407a' : '#f094b4';
      const borderCol = isLong ? '#8a2351' : '#c96b8d';
      const textCol = isLong ? '#ffffff' : '#4a182d';
      const flutter = Math.sin(state.time * 4 + idx * 1.3) * 2.2;

      g.save();
      g.fillStyle = 'rgba(31, 52, 54, 0.25)';
      g.beginPath();
      g.ellipse(fx, L.floorY + 1, 7, 2.6, 0, 0, Math.PI * 2);
      g.fill();

      g.strokeStyle = '#3b4e52';
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(fx, L.floorY);
      g.lineTo(fx, L.floorY - poleH);
      g.stroke();

      const fw = 28;
      const fh = 21;
      const topY = L.floorY - poleH;
      g.fillStyle = fillCol;
      g.strokeStyle = borderCol;
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(fx, topY);
      g.quadraticCurveTo(fx + fw * 0.55, topY + flutter, fx + fw, topY + 3 + flutter);
      g.lineTo(fx + fw - 4, topY + fh * 0.5 + flutter * 0.6);
      g.lineTo(fx + fw, topY + fh - 2 + flutter);
      g.quadraticCurveTo(fx + fw * 0.55, topY + fh - 1, fx, topY + fh);
      g.closePath();
      g.fill();
      g.stroke();

      g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.fillStyle = textCol;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(flag.label, fx + fw * 0.45, topY + fh * 0.52 + flutter * 0.35);
      g.restore();
    });
  }

  function drawDeskAndSlingshot(L) {
    const { deskRightX, deskTopY, floorY, backPegX, frontPegX, pegTopY, pegCenterX, pegY, narrow } = L;
    const deskTopH = narrow ? 13 : 16;

    g.fillStyle = 'rgba(55, 36, 18, 0.18)';
    g.fillRect(0, floorY - 2, deskRightX + 6, 8);

    const legW = narrow ? 13 : 16;
    const legX = deskRightX - (narrow ? 22 : 30);
    const legG = g.createLinearGradient(legX, 0, legX + legW, 0);
    legG.addColorStop(0, '#b57b46');
    legG.addColorStop(1, '#8c5a2d');
    g.fillStyle = legG;
    g.fillRect(legX, deskTopY + deskTopH, legW, floorY - deskTopY - deskTopH);

    g.fillStyle = '#9c6637';
    g.fillRect(0, deskTopY + deskTopH, deskRightX - 10, 12);

    const topG = g.createLinearGradient(0, deskTopY, 0, deskTopY + deskTopH);
    topG.addColorStop(0, '#dfaa70');
    topG.addColorStop(0.45, '#c99056');
    topG.addColorStop(1, '#a66e3a');
    drawRoundedRect(-8, deskTopY, deskRightX + 8, deskTopH, 4);
    g.fillStyle = topG;
    g.fill();

    const pegW = narrow ? 10 : 12;
    drawWoodenPeg(backPegX, pegTopY - 3, deskTopY, pegW, true);

    const pullColor = lerpColorHex('#f08cb3', '#c2407a', state.pullRatio);
    const bandWidth = Math.max(2.2, 6.2 - state.pullRatio * 3.8);
    const isBallInBand = (state.step === 1 && state.ball.mode === 'ready') ||
      (state.step === 2 && state.ball.mode === 'ready');

    const pulled = getPulledBallScreenPos(L);
    const vibOffset = Math.sin(state.bandVibPhase) * state.bandVibAmp;

    g.save();
    g.strokeStyle = pullColor;
    g.lineWidth = bandWidth;
    g.lineCap = 'round';
    g.beginPath();
    if (isBallInBand && state.pullRatio > 0.01) {
      g.moveTo(backPegX, pegY - 3);
      g.lineTo(pulled.x, pulled.y);
    } else {
      g.moveTo(backPegX, pegY - 3);
      g.quadraticCurveTo(pegCenterX, pegY + vibOffset, frontPegX, pegY + 3);
    }
    g.stroke();
    g.restore();

    if (state.step === 2 && state.ball.mode === 'ready' && state.pullRatio > 0.08) {
      const rad = (state.angleDeg * Math.PI) / 180;
      g.save();
      g.fillStyle = 'rgba(47, 127, 193, 0.5)';
      for (let i = 1; i <= 4; i++) {
        const d = i * (15 + state.pullRatio * 10);
        g.beginPath();
        g.arc(pegCenterX + Math.cos(rad) * d, pegY - Math.sin(rad) * d, Math.max(2.2, 4.4 - i * 0.5), 0, Math.PI * 2);
        g.fill();
      }
      g.restore();
    }

    if (isBallInBand) {
      drawPaperBall(pulled.x, pulled.y, L.ballR, 0, state.dragging || state.phase === 'act');
    }

    if (isBallInBand && state.pullRatio > 0.01) {
      g.save();
      g.strokeStyle = pullColor;
      g.lineWidth = bandWidth;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(frontPegX, pegY + 3);
      g.lineTo(pulled.x, pulled.y);
      g.stroke();
      g.restore();
    }

    drawWoodenPeg(frontPegX, pegTopY + 3, deskTopY, pegW, false);
  }

  function drawWoodenPeg(cx, topY, deskTopY, w, isBack) {
    const h = deskTopY - topY + 2;
    const pg = g.createLinearGradient(cx - w / 2, topY, cx + w / 2, topY);
    pg.addColorStop(0, isBack ? '#b8824d' : '#d9a268');
    pg.addColorStop(1, isBack ? '#80532a' : '#9c6835');
    drawRoundedRect(cx - w / 2, topY, w, h, 4);
    g.fillStyle = pg;
    g.fill();
    g.strokeStyle = '#6f4621';
    g.lineWidth = 1.2;
    g.stroke();

    g.fillStyle = '#6f4621';
    g.fillRect(cx - w / 2, topY + h * 0.28, w, 3);
  }

  function drawPaperBall(x, y, r, rot, showCue) {
    g.save();
    g.translate(x, y);

    if (showCue && !state.dragging && !isPoster) {
      const pulse = 0.5 + 0.5 * Math.sin(state.time * 4.2);
      g.strokeStyle = `rgba(194, 64, 122, ${0.24 + pulse * 0.26})`;
      g.lineWidth = 2.6;
      g.beginPath();
      g.arc(0, 0, r + 5 + pulse * 4, 0, Math.PI * 2);
      g.stroke();
    }

    g.rotate(rot);
    const pts = [
      [1.0, -0.1], [0.78, -0.68], [0.2, -0.96], [-0.45, -0.84],
      [-0.95, -0.35], [-0.88, 0.35], [-0.4, 0.9], [0.35, 0.92], [0.85, 0.52]
    ];
    const grad = g.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.12, 0, 0, r * 1.1);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.65, '#f2eee4');
    grad.addColorStop(1, '#cfc5b4');

    g.fillStyle = grad;
    g.beginPath();
    pts.forEach(([px, py], idx) => {
      if (idx === 0) g.moveTo(px * r, py * r);
      else g.lineTo(px * r, py * r);
    });
    g.closePath();
    g.fill();
    g.strokeStyle = '#9c9180';
    g.lineWidth = 1.4;
    g.stroke();

    g.strokeStyle = 'rgba(130, 120, 104, 0.55)';
    g.lineWidth = 1.3;
    g.beginPath();
    g.moveTo(-r * 0.55, -r * 0.22); g.lineTo(r * 0.05, r * 0.12); g.lineTo(r * 0.52, -r * 0.36);
    g.moveTo(r * 0.05, r * 0.12); g.lineTo(-r * 0.22, r * 0.62);
    g.stroke();
    g.restore();
  }

  function drawBallAndEffects(L) {
    const b = state.ball;
    if (b.trail.length > 1) {
      g.save();
      g.strokeStyle = 'rgba(47, 127, 193, 0.35)';
      g.lineWidth = 2.2;
      g.setLineDash([5, 5]);
      g.beginPath();
      b.trail.forEach((pt, idx) => {
        const sx = L.worldToX(pt.xM);
        const sy = L.worldToY(pt.yM);
        if (idx === 0) g.moveTo(sx, sy);
        else g.lineTo(sx, sy);
      });
      g.stroke();
      g.restore();
    }

    if (b.mode !== 'ready') {
      const sx = state.step === 1 ? L.pegCenterX : L.worldToX(b.xM);
      const sy = L.worldToY(b.yM) - L.ballR * 0.85;

      if (state.step === 2) {
        const shadowScale = Math.max(0.35, 1 - b.yM / 3.0);
        g.fillStyle = `rgba(45, 32, 18, ${0.22 * shadowScale})`;
        g.beginPath();
        g.ellipse(sx, L.floorY + 1, L.ballR * shadowScale, 3.5 * shadowScale, 0, 0, Math.PI * 2);
        g.fill();
      }

      if (b.mode === 'flying') {
        const spd = Math.hypot(b.vxM, b.vyM);
        if (spd > 1.8) {
          const lineLen = Math.min(48, spd * 4.6);
          const ux = b.vxM / spd;
          const uy = -b.vyM / spd;
          const perpX = -uy;
          const perpY = ux;
          g.save();
          g.strokeStyle = 'rgba(47, 127, 193, 0.55)';
          g.lineWidth = 2;
          g.lineCap = 'round';
          [-7, 0, 7].forEach((off, idx) => {
            const len = lineLen * (idx === 1 ? 1 : 0.72);
            const x1 = sx - ux * (L.ballR + 4) + perpX * off;
            const y1 = sy - uy * (L.ballR + 4) + perpY * off;
            g.beginPath();
            g.moveTo(x1, y1);
            g.lineTo(x1 - ux * len, y1 - uy * len);
            g.stroke();
          });
          g.restore();
        }
      }
      drawPaperBall(sx, sy, L.ballR, b.rot, false);
    }

    if (state.step === 2 && state.phase === 'act' && b.mode === 'ready' && !state.dragging && state.pullRatio < 0.05 && !isPoster) {
      const shift = Math.sin(state.time * 3.5) * 4;
      g.save();
      g.strokeStyle = 'rgba(194, 64, 122, 0.75)';
      g.fillStyle = 'rgba(194, 64, 122, 0.75)';
      g.lineWidth = 2.4;
      const ax = L.pegCenterX - 24 + shift;
      const ay = L.pegY;
      g.beginPath();
      g.moveTo(ax, ay);
      g.lineTo(ax - 18, ay);
      g.stroke();
      g.beginPath();
      g.moveTo(ax - 22, ay);
      g.lineTo(ax - 14, ay - 5);
      g.lineTo(ax - 14, ay + 5);
      g.closePath();
      g.fill();
      g.restore();
    }
  }

  // Draw Scene B: Yard (Apple hangs directly beneath branch tip, sandbox directly below)
  function drawSceneB() {
    const L = getSceneBLayout();
    const { w, h, sandTopY, boxLeft, narrow } = L;

    const skyG = g.createLinearGradient(0, 0, 0, sandTopY);
    skyG.addColorStop(0, '#9bd7f8');
    skyG.addColorStop(0.65, '#d6f0ff');
    skyG.addColorStop(1, '#eef9ff');
    g.fillStyle = skyG;
    g.fillRect(0, 0, w, sandTopY + 10);

    const sunX = w * 0.86;
    const sunY = narrow ? 34 : 42;
    const sunG = g.createRadialGradient(sunX, sunY, 6, sunX, sunY, 44);
    sunG.addColorStop(0, 'rgba(255, 241, 168, 0.95)');
    sunG.addColorStop(0.5, 'rgba(255, 241, 168, 0.35)');
    sunG.addColorStop(1, 'rgba(255, 241, 168, 0)');
    g.fillStyle = sunG;
    g.beginPath();
    g.arc(sunX, sunY, 44, 0, Math.PI * 2);
    g.fill();

    drawCloud(((state.time * 8 + w * 0.56) % (w + 120)) - 60, narrow ? 34 : 44, narrow ? 0.65 : 0.85);

    g.fillStyle = '#b4dca0';
    g.beginPath();
    g.moveTo(0, sandTopY);
    g.quadraticCurveTo(w * 0.3, sandTopY - 38, w * 0.6, sandTopY - 12);
    g.quadraticCurveTo(w * 0.84, sandTopY - 34, w, sandTopY - 8);
    g.lineTo(w, sandTopY + 20);
    g.lineTo(0, sandTopY + 20);
    g.closePath();
    g.fill();

    const grassG = g.createLinearGradient(0, sandTopY - 6, 0, h);
    grassG.addColorStop(0, '#82c566');
    grassG.addColorStop(1, '#5fa347');
    g.fillStyle = grassG;
    g.fillRect(0, sandTopY - 4, w, h - sandTopY + 4);

    g.strokeStyle = '#6db351';
    g.lineWidth = 1.6;
    for (let gx = 12; gx < boxLeft - 8; gx += 24) {
      g.beginPath();
      g.moveTo(gx, sandTopY + 12);
      g.quadraticCurveTo(gx - 3, sandTopY + 4, gx - 5, sandTopY + 1);
      g.moveTo(gx + 3, sandTopY + 12);
      g.quadraticCurveTo(gx + 6, sandTopY + 5, gx + 8, sandTopY + 2);
      g.stroke();
    }

    drawAppleTree(L);
    drawHeightGuides(L);
    drawKid(L);
    drawSandbox(L);
    drawActiveApple(L);
    drawEnergyPanel(10, 10, narrow);
  }

  function drawCloud(x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.fillStyle = 'rgba(255, 255, 255, 0.88)';
    g.beginPath();
    g.arc(0, 0, 15, 0, Math.PI * 2);
    g.arc(15, -4, 18, 0, Math.PI * 2);
    g.arc(34, 0, 14, 0, Math.PI * 2);
    g.arc(17, 5, 15, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawAppleTree(L) {
    const { treeX, sandTopY, branchY, branchTipX, branchTipY, narrow } = L;
    const trunkW = narrow ? 24 : 32;
    const groundY = sandTopY + 14;

    // Ground shadow
    g.fillStyle = 'rgba(42, 78, 30, 0.24)';
    g.beginPath();
    g.ellipse(treeX, groundY + 2, narrow ? 34 : 46, 7, 0, 0, Math.PI * 2);
    g.fill();

    // Trunk beside sandbox
    const tg = g.createLinearGradient(treeX - trunkW / 2, 0, treeX + trunkW / 2, 0);
    tg.addColorStop(0, '#8d5b34');
    tg.addColorStop(0.45, '#a66f44');
    tg.addColorStop(1, '#6f4424');
    g.fillStyle = tg;
    g.beginPath();
    g.moveTo(treeX - trunkW * 0.72, groundY);
    g.quadraticCurveTo(treeX - trunkW * 0.42, groundY - 46, treeX - trunkW * 0.36, branchY + 16);
    g.lineTo(treeX + trunkW * 0.36, branchY + 12);
    g.quadraticCurveTo(treeX + trunkW * 0.45, groundY - 40, treeX + trunkW * 0.75, groundY);
    g.closePath();
    g.fill();

    // Naturally curved branch reaching right to branchTipX directly above the sandbox & apple
    g.save();
    g.strokeStyle = '#7f502d';
    g.lineCap = 'round';
    g.lineWidth = narrow ? 8 : 11;
    g.beginPath();
    g.moveTo(treeX + 2, branchY + 12);
    g.bezierCurveTo(
      treeX + (branchTipX - treeX) * 0.38, branchTipY - 12,
      treeX + (branchTipX - treeX) * 0.76, branchTipY - 4,
      branchTipX, branchTipY
    );
    g.stroke();

    // Warm bark highlight along top edge of branch
    g.strokeStyle = '#ab7448';
    g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(treeX + 5, branchY + 8);
    g.bezierCurveTo(
      treeX + (branchTipX - treeX) * 0.38, branchTipY - 15,
      treeX + (branchTipX - treeX) * 0.76, branchTipY - 7,
      branchTipX - 3, branchTipY - 2
    );
    g.stroke();

    // Small twig leaves near branch tip
    const leafSway = Math.sin(state.time * 2.1) * 2;
    g.fillStyle = '#5ea646';
    g.beginPath();
    g.ellipse(branchTipX - 11 + leafSway * 0.4, branchTipY - 9, 10, 5.5, -0.45, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#73bf57';
    g.beginPath();
    g.ellipse(branchTipX + 6 + leafSway * 0.5, branchTipY - 5, 9, 5, 0.25, 0, Math.PI * 2);
    g.fill();
    g.restore();

    // Lush compact tree crown centered over trunk
    const sway = Math.sin(state.time * 1.5) * 2;
    const crownCY = branchY - 10;
    const puffs = [
      { dx: -22, dy: 8, r: narrow ? 24 : 32, c: '#4d8f38' },
      { dx: 18, dy: 10, r: narrow ? 22 : 30, c: '#579c40' },
      { dx: -2, dy: -10, r: narrow ? 28 : 38, c: '#65ad4b' },
      { dx: 26, dy: -4, r: narrow ? 18 : 24, c: '#74bd59' },
      { dx: -26, dy: -8, r: narrow ? 20 : 26, c: '#5ea545' }
    ];
    puffs.forEach((pf) => {
      g.fillStyle = pf.c;
      g.beginPath();
      g.arc(treeX + pf.dx + sway, crownCY + pf.dy, pf.r, 0, Math.PI * 2);
      g.fill();
    });

    // Decorative apples in tree crown
    [
      { x: treeX - 14 + sway, y: crownCY + 2 },
      { x: treeX + 12 + sway, y: crownCY - 12 }
    ].forEach((a) => {
      g.fillStyle = '#d94136';
      g.beginPath();
      g.arc(a.x, a.y, narrow ? 5 : 6.5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,0.55)';
      g.beginPath();
      g.arc(a.x - 1.8, a.y - 1.8, 1.6, 0, Math.PI * 2);
      g.fill();
    });
  }

  function drawHeightGuides(L) {
    const activeIdx = state.appleIdx;
    const guideLeft = L.kidX + (L.narrow ? 8 : 12);
    const guideRight = L.boxRight;

    APPLE_HEIGHTS.forEach((item, idx) => {
      const y = L.heightToY(item.heightM);
      const isSelected = idx === activeIdx && (state.dragging || state.appleAnim.mode === 'ready');

      g.save();
      g.strokeStyle = isSelected ? 'rgba(194, 64, 122, 0.85)' : 'rgba(31, 85, 92, 0.34)';
      g.lineWidth = isSelected ? 2.2 : 1.3;
      g.setLineDash([5, 5]);
      g.beginPath();
      g.moveTo(guideLeft, y);
      g.lineTo(guideRight, y);
      g.stroke();
      g.setLineDash([]);

      g.font = `${isSelected ? '700' : '600'} 14px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
      const text = item.lineLabel;
      const tw = g.measureText(text).width;
      const pillW = tw + 12;
      const pillH = 20;
      const lx = L.boxRight - pillW - 4;
      const ly = y - pillH / 2;

      drawRoundedRect(lx, ly, pillW, pillH, 6);
      g.fillStyle = isSelected ? '#c2407a' : 'rgba(255, 255, 255, 0.9)';
      g.fill();
      if (!isSelected) {
        g.strokeStyle = 'rgba(31, 85, 92, 0.25)';
        g.lineWidth = 1;
        g.stroke();
      }
      g.fillStyle = isSelected ? '#ffffff' : '#1f3436';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(text, lx + pillW / 2, y + 0.5);
      g.restore();
    });
  }

  function drawKid(L) {
    const cx = L.kidX;
    const footY = L.heightToY(0);
    const kneeY = L.heightToY(0.45);
    const waistY = L.heightToY(0.80);
    const headTopY = L.heightToY(1.35);
    const totalH = footY - headTopY;
    const headR = totalH * 0.165;
    const headCY = headTopY + headR;
    const shoulderY = headCY + headR + totalH * 0.03;

    g.fillStyle = 'rgba(42, 78, 30, 0.24)';
    g.beginPath();
    g.ellipse(cx, footY + 3, headR * 1.15, 5, 0, 0, Math.PI * 2);
    g.fill();

    const legOff = headR * 0.42;
    g.strokeStyle = '#f2c7a5';
    g.lineWidth = Math.max(5, headR * 0.36);
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx - legOff, waistY + 6); g.lineTo(cx - legOff, footY - 4);
    g.moveTo(cx + legOff, waistY + 6); g.lineTo(cx + legOff, footY - 4);
    g.stroke();

    g.fillStyle = 'rgba(210, 145, 110, 0.45)';
    g.beginPath();
    g.arc(cx - legOff, kneeY, 2.2, 0, Math.PI * 2);
    g.arc(cx + legOff, kneeY, 2.2, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#2f7fc1';
    drawRoundedRect(cx - legOff - 6, footY - 6, 12, 7, 3);
    g.fill();
    drawRoundedRect(cx + legOff - 4, footY - 6, 12, 7, 3);
    g.fill();

    g.fillStyle = '#3b6485';
    drawRoundedRect(cx - headR * 0.85, waistY - 2, headR * 1.7, (kneeY - waistY) * 0.72, 4);
    g.fill();

    const shirtW = headR * 1.65;
    const shirtH = waistY - shoulderY + 3;
    const shirtG = g.createLinearGradient(cx, shoulderY, cx, waistY);
    shirtG.addColorStop(0, '#f5a962');
    shirtG.addColorStop(1, '#e88b43');
    drawRoundedRect(cx - shirtW / 2, shoulderY, shirtW, shirtH, 7);
    g.fillStyle = shirtG;
    g.fill();

    const targetAppleY = L.heightToY(state.appleAnim.mode === 'ready'
      ? (state.appleDragY !== null ? state.appleDragY : APPLE_HEIGHTS[state.appleIdx].heightM)
      : Math.max(0, state.appleAnim.yM));
    const armDir = Math.max(-0.9, Math.min(0.6, (targetAppleY - shoulderY) / 110));

    g.strokeStyle = '#f2c7a5';
    g.lineWidth = Math.max(4.5, headR * 0.32);
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx - shirtW * 0.46, shoulderY + 5);
    g.lineTo(cx - shirtW * 0.72, waistY - 2);
    g.moveTo(cx + shirtW * 0.46, shoulderY + 5);
    g.lineTo(cx + shirtW * 0.92, shoulderY + 6 + armDir * headR * 1.3);
    g.stroke();

    g.fillStyle = '#fad4b4';
    g.beginPath();
    g.arc(cx, headCY, headR, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#3d2c24';
    g.beginPath();
    g.arc(cx, headCY - headR * 0.14, headR * 1.04, Math.PI * 0.96, Math.PI * 2.04);
    g.quadraticCurveTo(cx + headR * 0.45, headCY - headR * 0.35, cx, headCY - headR * 0.28);
    g.quadraticCurveTo(cx - headR * 0.45, headCY - headR * 0.22, cx - headR * 1.02, headCY - headR * 0.08);
    g.closePath();
    g.fill();

    g.fillStyle = 'rgba(235, 118, 118, 0.35)';
    g.beginPath();
    g.arc(cx - headR * 0.45, headCY + headR * 0.22, headR * 0.18, 0, Math.PI * 2);
    g.arc(cx + headR * 0.45, headCY + headR * 0.22, headR * 0.18, 0, Math.PI * 2);
    g.fill();

    const lookY = Math.max(-2, Math.min(2, (targetAppleY - headCY) / 60));
    const eyeY = headCY + headR * 0.02;
    const eyeOff = headR * 0.36;
    if (state.blinkState > 0) {
      g.strokeStyle = '#2b201b';
      g.lineWidth = 1.8;
      g.beginPath();
      g.moveTo(cx - eyeOff - 2.5, eyeY); g.lineTo(cx - eyeOff + 2.5, eyeY);
      g.moveTo(cx + eyeOff - 2.5, eyeY); g.lineTo(cx + eyeOff + 2.5, eyeY);
      g.stroke();
    } else {
      g.fillStyle = '#2b201b';
      g.beginPath();
      g.arc(cx - eyeOff + 1, eyeY + lookY, Math.max(1.8, headR * 0.11), 0, Math.PI * 2);
      g.arc(cx + eyeOff + 1, eyeY + lookY, Math.max(1.8, headR * 0.11), 0, Math.PI * 2);
      g.fill();
    }

    g.strokeStyle = '#8c4836';
    g.lineWidth = 1.6;
    g.beginPath();
    g.arc(cx + 0.5, headCY + headR * 0.26, headR * 0.26, 0.15 * Math.PI, 0.85 * Math.PI);
    g.stroke();
  }

  function getCraterDepthPx(heightM, L) {
    const maxCraterPx = L.sandDepthPx * 0.72;
    return maxCraterPx * Math.sqrt(heightM / 2.5);
  }

  function getSandSurfaceYAt(px, L) {
    let offset = Math.sin((px - L.boxLeft) * 0.06) * 1.1;
    for (const c of state.apples) {
      const cx = L.slotXs[c.slot];
      const depthPx = getCraterDepthPx(c.height, L);
      const halfW = L.narrow ? (14 + depthPx * 0.35) : (19 + depthPx * 0.42);
      const dx = (px - cx) / halfW;
      if (Math.abs(dx) < 1.55) {
        if (Math.abs(dx) < 1.0) {
          offset += depthPx * Math.pow(Math.cos(dx * Math.PI * 0.5), 1.65);
        } else {
          const rimU = (Math.abs(dx) - 1.0) / 0.55;
          offset -= depthPx * 0.14 * Math.sin(rimU * Math.PI);
        }
      }
    }
    return L.sandTopY + offset;
  }

  function drawSandbox(L) {
    const { boxLeft, boxRight, boxW, sandTopY, sandBottomY, narrow } = L;
    const frameThick = narrow ? 7 : 9;
    const topRimY = sandTopY - 8;

    g.fillStyle = '#996436';
    drawRoundedRect(boxLeft - frameThick, topRimY, boxW + frameThick * 2, 14, 4);
    g.fill();

    g.fillStyle = '#754924';
    g.fillRect(boxLeft, topRimY + 6, boxW, sandBottomY - topRimY - 6);

    g.save();
    g.beginPath();
    g.moveTo(boxLeft, sandBottomY);
    const steps = 84;
    for (let i = 0; i <= steps; i++) {
      const px = boxLeft + (i / steps) * boxW;
      g.lineTo(px, getSandSurfaceYAt(px, L));
    }
    g.lineTo(boxRight, sandBottomY);
    g.closePath();

    const sandG = g.createLinearGradient(0, sandTopY - 6, 0, sandBottomY);
    sandG.addColorStop(0, '#f5d996');
    sandG.addColorStop(0.45, '#e6c072');
    sandG.addColorStop(1, '#cfa14e');
    g.fillStyle = sandG;
    g.fill();

    g.clip();
    SAND_SPECKLES.forEach((sp) => {
      const sx = boxLeft + sp.u * boxW;
      const sy = sandTopY - 4 + sp.v * (sandBottomY - sandTopY + 4);
      g.fillStyle = sp.tone > 0.55 ? 'rgba(145, 98, 34, 0.36)' : 'rgba(255, 248, 224, 0.52)';
      g.beginPath();
      g.arc(sx, sy, sp.r, 0, Math.PI * 2);
      g.fill();
    });
    g.restore();

    g.save();
    g.strokeStyle = '#b98838';
    g.lineWidth = 2;
    g.beginPath();
    for (let i = 0; i <= steps; i++) {
      const px = boxLeft + (i / steps) * boxW;
      const py = getSandSurfaceYAt(px, L);
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.stroke();
    g.restore();

    g.fillStyle = '#b87c45';
    g.fillRect(boxLeft - frameThick, topRimY, frameThick, sandBottomY - topRimY + frameThick);
    g.fillRect(boxRight, topRimY, frameThick, sandBottomY - topRimY + frameThick);
    g.fillStyle = '#9c6533';
    g.fillRect(boxLeft - frameThick, sandBottomY, boxW + frameThick * 2, frameThick);

    state.apples.forEach((c) => {
      const cx = L.slotXs[c.slot];
      const depthPx = getCraterDepthPx(c.height, L);
      const signX = cx + (L.narrow ? 12 : 16);
      const baseY = L.sandTopY + 2;
      const topY = baseY - (L.narrow ? 28 : 34);

      g.save();
      g.strokeStyle = 'rgba(194, 64, 122, 0.55)';
      g.lineWidth = 1.6;
      g.setLineDash([3, 3]);
      g.beginPath();
      g.moveTo(cx, L.sandTopY);
      g.lineTo(cx, L.sandTopY + depthPx);
      g.stroke();
      g.setLineDash([]);

      g.strokeStyle = '#6f4622';
      g.lineWidth = 2.4;
      g.beginPath();
      g.moveTo(signX, baseY);
      g.lineTo(signX, topY + 10);
      g.stroke();

      g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      const tw = g.measureText(c.label).width;
      const pw = Math.max(36, tw + 10);
      const ph = 20;
      const tx = Math.max(boxLeft, Math.min(boxRight - pw, signX - pw / 2));

      drawRoundedRect(tx, topY - 4, pw, ph, 5);
      g.fillStyle = '#ffffff';
      g.fill();
      g.strokeStyle = '#b87c45';
      g.lineWidth = 1.5;
      g.stroke();

      g.fillStyle = '#1f3436';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(c.label, tx + pw / 2, topY + 6.5);
      g.restore();
    });
  }

  function drawAppleIcon(x, y, r, rot, auraAlpha, showCue, attachedBranchY) {
    // Draw short vertical stem connecting branch tip wood directly to top of apple when hanging at branch height
    if (typeof attachedBranchY === 'number') {
      g.save();
      g.strokeStyle = '#6b4222';
      g.lineWidth = 3;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x, attachedBranchY);
      g.lineTo(x, y - r * 0.68);
      g.stroke();
      g.restore();
    }

    g.save();
    g.translate(x, y);

    if (auraAlpha > 0.05) {
      const aura = g.createRadialGradient(0, 0, r * 0.6, 0, 0, r * 1.9);
      aura.addColorStop(0, `rgba(194, 64, 122, ${auraAlpha * 0.38})`);
      aura.addColorStop(1, 'rgba(194, 64, 122, 0)');
      g.fillStyle = aura;
      g.beginPath();
      g.arc(0, 0, r * 1.9, 0, Math.PI * 2);
      g.fill();
    }

    if (showCue && !state.dragging && !isPoster) {
      const pulse = 0.5 + 0.5 * Math.sin(state.time * 4.2);
      g.strokeStyle = `rgba(194, 64, 122, ${0.25 + pulse * 0.3})`;
      g.lineWidth = 2.4;
      g.beginPath();
      g.arc(0, 0, r + 5 + pulse * 4, 0, Math.PI * 2);
      g.stroke();
    }

    g.rotate(rot);
    // Apple stem
    g.strokeStyle = '#6b4222';
    g.lineWidth = 2.6;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, -r * 0.72);
    g.lineTo(0, -r * 1.18);
    g.stroke();

    // Apple leaf
    g.fillStyle = '#5ab046';
    g.beginPath();
    g.ellipse(6.5, -r * 0.96, r * 0.42, r * 0.2, -0.35, 0, Math.PI * 2);
    g.fill();

    // Twin-lobe apple body
    const ag = g.createRadialGradient(-r * 0.32, -r * 0.32, r * 0.15, 0, 0, r * 1.15);
    ag.addColorStop(0, '#ff7869');
    ag.addColorStop(0.45, '#e03c31');
    ag.addColorStop(1, '#a81e18');
    g.fillStyle = ag;
    g.beginPath();
    g.moveTo(0, -r * 0.74);
    g.bezierCurveTo(r * 0.65, -r * 1.05, r * 1.15, -r * 0.35, r * 0.88, r * 0.42);
    g.bezierCurveTo(r * 0.65, r * 1.02, r * 0.18, r * 0.98, 0, r * 0.82);
    g.bezierCurveTo(-r * 0.18, r * 0.98, -r * 0.65, r * 1.02, -r * 0.88, r * 0.42);
    g.bezierCurveTo(-r * 1.15, -r * 0.35, -r * 0.65, -r * 1.05, 0, -r * 0.74);
    g.closePath();
    g.fill();

    g.fillStyle = 'rgba(255, 255, 255, 0.55)';
    g.beginPath();
    g.ellipse(-r * 0.36, -r * 0.24, r * 0.2, r * 0.34, -0.35, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawActiveApple(L) {
    const a = state.appleAnim;
    let ax, ay, hM, rot = 0;

    if (a.mode === 'ready') {
      ax = L.slotXs[state.nextSlot];
      hM = state.appleDragY !== null ? state.appleDragY : APPLE_HEIGHTS[state.appleIdx].heightM;
      ay = L.heightToY(hM);
    } else if (a.mode === 'falling') {
      ax = L.slotXs[a.slot];
      hM = Math.max(0, a.yM);
      ay = L.heightToY(hM);
      rot = a.rot;

      if (a.vyM > 0.8) {
        const lineLen = Math.min(54, a.vyM * 6.5);
        g.save();
        g.strokeStyle = 'rgba(47, 127, 193, 0.55)';
        g.lineWidth = 2;
        g.lineCap = 'round';
        [-8, 0, 8].forEach((off, idx) => {
          const len = lineLen * (idx === 1 ? 1 : 0.72);
          g.beginPath();
          g.moveTo(ax + off, ay - L.appleR - 4);
          g.lineTo(ax + off, ay - L.appleR - 4 - len);
          g.stroke();
        });
        g.restore();
      }
    } else {
      ax = L.slotXs[a.slot];
      const depthPx = getCraterDepthPx(a.startH, L);
      ay = L.sandTopY + depthPx - L.appleR * 0.65;
      hM = 0;
      rot = a.rot;
      if (a.impactTimer > 0.55 && state.phase !== 'running') {
        const readyX = L.slotXs[state.nextSlot];
        const readyH = APPLE_HEIGHTS[state.appleIdx].heightM;
        const readyY = L.heightToY(readyH);
        const isHanging = Math.abs(readyH - 2.5) < 0.04;
        drawAppleIcon(
          readyX, readyY, L.appleR, 0, readyH / 2.5,
          state.phase === 'act' || state.phase === 'result',
          isHanging ? L.branchTipY : null
        );
        return;
      }
    }

    const showCue = a.mode === 'ready' && (state.phase === 'act' || state.phase === 'result');
    const isHanging = a.mode === 'ready' && Math.abs(hM - 2.5) < 0.04;
    drawAppleIcon(ax, ay, L.appleR, rot, hM / 2.5, showCue, isHanging ? L.branchTipY : null);

    if (showCue && !state.dragging && !isPoster) {
      const bob = Math.sin(state.time * 3.5) * 3;
      g.save();
      g.fillStyle = 'rgba(194, 64, 122, 0.72)';
      if (state.appleIdx > 0) {
        g.beginPath();
        g.moveTo(ax, ay + L.appleR + 18 + bob);
        g.lineTo(ax - 5, ay + L.appleR + 11 + bob);
        g.lineTo(ax + 5, ay + L.appleR + 11 + bob);
        g.closePath();
        g.fill();
      }
      if (state.appleIdx < APPLE_HEIGHTS.length - 1) {
        g.beginPath();
        g.moveTo(ax, ay - L.appleR - 18 - bob);
        g.lineTo(ax - 5, ay - L.appleR - 11 - bob);
        g.lineTo(ax + 5, ay - L.appleR - 11 - bob);
        g.closePath();
        g.fill();
      }
      g.restore();
    }
  }

  function drawOverlays() {
    state.soundRings.forEach((s) => {
      if (s.age < 0) return;
      const u = s.age / s.life;
      const r = lerp(s.r, s.maxR, u);
      g.save();
      g.strokeStyle = `rgba(138, 92, 194, ${s.alpha * (1 - u)})`;
      g.lineWidth = 2.4;
      g.beginPath();
      g.arc(s.x, s.y, r, -Math.PI * 0.72, Math.PI * 0.22);
      g.stroke();
      g.restore();
    });

    state.energyDots.forEach((d) => {
      if (d.t < 0 || d.t > d.duration) return;
      const u = d.t / d.duration;
      const inv = 1 - u;
      const x = inv * inv * d.x0 + 2 * inv * u * d.cx + u * u * d.x1;
      const y = inv * inv * d.y0 + 2 * inv * u * d.cy + u * u * d.y1;
      g.save();
      g.fillStyle = lerpColorHex('#c2407a', '#2f7fc1', u);
      g.globalAlpha = Math.sin(u * Math.PI);
      g.beginPath();
      g.arc(x, y, 5.2, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(x, y, 2.2, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    state.particles.forEach((pt) => {
      g.save();
      g.globalAlpha = pt.alpha;
      g.fillStyle = pt.color;
      g.beginPath();
      g.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    state.popups.forEach((p) => {
      g.save();
      g.translate(p.x, p.y - p.age * 16);
      g.scale(p.scale, p.scale);
      g.globalAlpha = p.alpha;
      g.font = '900 26px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 5;
      g.strokeStyle = '#ffffff';
      g.strokeText(p.text, 0, 0);
      g.fillStyle = p.color;
      g.fillText(p.text, 0, 0);
      g.restore();
    });

    if (state.flashAlpha > 0.005) {
      g.save();
      g.fillStyle = `rgba(255, 255, 255, ${state.flashAlpha})`;
      g.fillRect(0, 0, state.cssW, state.cssH);
      g.restore();
    }
  }

  function draw() {
    g.save();
    g.clearRect(0, 0, state.cssW, state.cssH);
    if (state.shakeAmp > 0 && state.shakeTime > 0) {
      const k = state.shakeTime / 0.24;
      g.translate((Math.random() * 2 - 1) * state.shakeAmp * k, (Math.random() * 2 - 1) * state.shakeAmp * k);
    }
    if (state.step === 1 || state.step === 2) drawSceneA();
    else drawSceneB();
    drawOverlays();
    g.restore();
  }

  function updateCanvasSize() {
    const rect = labEl.getBoundingClientRect();
    const availW = Math.max(280, Math.floor(rect.width - (rect.width < 560 ? 22 : 30)));
    const isNarrow = rect.width < 560;
    state.narrow = isNarrow;
    labEl.classList.toggle('lab--narrow', isNarrow);

    const ratio = isNarrow ? 1.1 : 2.0;
    const cssH = Math.round(Math.max(240, Math.min(520, availW / ratio)));
    state.cssW = availW;
    state.cssH = cssH;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.style.width = `${availW}px`;
    canvas.style.height = `${cssH}px`;
    canvas.width = Math.round(availW * dpr);
    canvas.height = Math.round(cssH * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  const ro = new ResizeObserver(() => updateCanvasSize());
  ro.observe(labEl);

  function setupPosterState() {
    state.step = 2;
    state.phase = 'result';
    state.guesses[2] = 'far';
    state.pullRatio = 1.0;
    state.angleDeg = 30;
    state.storedBar = 0.24;
    state.motionBar = 0.84;
    state.bandVibAmp = 10;
    state.bandVibPhase = 1.4;
    state.flags = [{ pullRatio: 0.5, distance: 2.71, label: '短' }];
    state.ball.mode = 'flying';
    state.ball.xM = 3.85;
    state.ball.yM = 1.78;
    state.ball.vxM = 7.79;
    state.ball.vyM = -0.35;
    state.ball.rot = 1.2;
    state.ball.trail = [];
    for (let t = 0; t <= 0.49; t += 0.04) {
      state.ball.trail.push({ xM: 7.794 * t, yM: DESK_HEIGHT_M + 4.5 * t - 0.5 * GRAVITY * t * t });
    }
    updateControls();
    renderPanel();
    updateCanvasSize();

    const L = getSceneALayout();
    state.popups = [{ text: '啪！', x: L.pegCenterX + 26, y: L.pegY - 26, scale: 1.35, maxScale: 1.35, alpha: 0.96, color: '#8a5cc2', age: 0.1, life: 1 }];
    state.soundRings = [
      { x: L.pegCenterX, y: L.pegY, r: 22, maxR: 54, alpha: 0.7, age: 0.14, life: 0.48 },
      { x: L.pegCenterX, y: L.pegY, r: 34, maxR: 70, alpha: 0.5, age: 0.18, life: 0.48 }
    ];
    state.energyDots = [];
    const bx = L.worldToX(state.ball.xM);
    const by = L.worldToY(state.ball.yM) - L.ballR;
    for (let i = 0; i < 8; i++) {
      state.energyDots.push({
        t: 0.04 + i * 0.045, duration: 0.42,
        x0: L.pegCenterX, y0: L.pegY,
        cx: (L.pegCenterX + bx) * 0.45, cy: Math.min(L.pegY, by) - 24,
        x1: bx, y1: by
      });
    }
    draw();
  }

  stepBtns.forEach((btn) => {
    btn.addEventListener('click', () => { playSoftTick(480, 0.05); setStep(Number(btn.dataset.step)); }, evOpts);
  });
  prevBtn.addEventListener('click', () => { if (state.step > 1) { playSoftTick(420, 0.05); setStep(state.step - 1); } }, evOpts);
  nextBtn.addEventListener('click', () => { if (state.step < 3) { playSoftTick(540, 0.05); setStep(state.step + 1); } }, evOpts);
  demoBtn.addEventListener('click', () => { if (state.phase === 'guess') return; playSoftTick(600, 0.05); startDemo(); }, evOpts);
  slowmoBtn.addEventListener('click', () => { playSoftTick(440, 0.05); startSlowMoReplay(); }, evOpts);
  retryBtn.addEventListener('click', () => { playSoftTick(480, 0.05); retryCurrentStep(); }, evOpts);
  resetAllBtn.addEventListener('click', () => { playSoftTick(380, 0.05); resetAll(); }, evOpts);
  muteBtn.addEventListener('click', () => {
    if (ctx && ctx.audio && typeof ctx.audio.setEnabled === 'function') ctx.audio.setEnabled(!ctx.audio.enabled);
    syncMuteIcon();
  }, evOpts);

  canvas.addEventListener('pointerdown', handlePointerDown, evOpts);
  canvas.addEventListener('pointermove', handlePointerMove, evOpts);
  canvas.addEventListener('pointerup', handlePointerUp, evOpts);
  canvas.addEventListener('pointercancel', handlePointerUp, evOpts);
  canvas.addEventListener('keydown', handleCanvasKeyDown, evOpts);

  if (ctx && typeof ctx.onTick === 'function') ctx.onTick(tick);

  const api = {
    setStep(n) { setStep(n); },
    setParam(key, value) {
      if (key === 'phase' && ['guess', 'act', 'running', 'result'].includes(value)) {
        state.phase = value;
        updateControls();
        renderPanel();
      } else if (key === 'pullRatio') {
        const p = Math.max(0, Math.min(1, Number(value) || 0));
        state.pullRatio = p;
        state.storedBar = p > 0.02 ? (0.15 * p + 0.85 * p * p) : 0;
        if (state.step === 2 && state.phase === 'guess') {
          state.phase = 'act';
          updateControls();
          renderPanel();
        }
      } else if (key === 'angle' || key === 'angleDeg') {
        state.angleDeg = Math.max(MIN_ANGLE_DEG, Math.min(MAX_ANGLE_DEG, Number(value) || DEFAULT_ANGLE_DEG));
      } else if (key === 'height') {
        let idx = -1;
        if (typeof value === 'string') {
          idx = APPLE_HEIGHTS.findIndex((h) => h.key === value || h.label === value || h.lineLabel === value);
        } else if (typeof value === 'number') {
          if (value >= 0 && value < APPLE_HEIGHTS.length && Number.isInteger(value)) idx = value;
          else {
            let best = Infinity;
            APPLE_HEIGHTS.forEach((h, i) => {
              const d = Math.abs(h.heightM - value);
              if (d < best) { best = d; idx = i; }
            });
          }
        }
        if (idx >= 0) { state.appleIdx = idx; resetAppleReady(); }
      } else if (key === 'guess') {
        state.guesses[state.step] = value;
        state.phase = 'act';
        updateControls();
        renderPanel();
      } else if (key === 'launch' && value) {
        if (state.step === 1) triggerStep1Drop();
        else if (state.step === 2) launchPaperBall(state.pullRatio || 0.5, state.angleDeg, false);
        else if (state.step === 3) dropApple(state.appleIdx, false);
      }
      draw();
    },
    run() { startDemo(); },
    state() {
      return {
        step: state.step,
        phase: state.phase,
        pullRatio: Number(state.pullRatio.toFixed(3)),
        flags: state.flags.map((f) => ({ pullRatio: f.pullRatio, distance: f.distance, label: f.label })),
        apples: state.apples.map((a) => ({ height: a.height, label: a.label, craterDepth: a.craterDepth }))
      };
    }
  };
  (window.__labs ||= {})['stored'] = api;

  syncMuteIcon();
  if (isPoster) setupPosterState();
  else { resetBallReady(); updateControls(); renderPanel(); updateCanvasSize(); }

  return {
    reset: resetAll,
    destroy() {
      stopAllAudio();
      ro.disconnect();
      if (window.__labs && window.__labs['stored'] === api) delete window.__labs['stored'];
    }
  };
}
