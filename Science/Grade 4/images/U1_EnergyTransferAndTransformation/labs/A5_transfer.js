export const css = ".lab{--bg-card:#ffffff;--bg-soft:#f4f8f8;--border:#d7e6e8;--radius:14px;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--e-motion:#2f7fc1;--e-sound:#8a5cc2;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;width:100%;max-width:100%;overflow-x:hidden;line-height:1.5}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.lab-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;flex:1;min-width:0}.step-btn{appearance:none;border:1px solid var(--border);background:#ffffff;color:var(--muted);border-radius:10px;padding:8px 6px;min-height:44px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;transition:background .15s,border-color .15s,color .15s;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.step-btn .lbl-short{display:none}.step-btn:hover{border-color:var(--primary)}.step-btn.active{background:var(--primary);border-color:var(--primary);color:#ffffff}.mute-btn{appearance:none;border:1px solid var(--border);background:#ffffff;color:var(--ink);border-radius:10px;min-width:44px;min-height:44px;font-size:18px;cursor:pointer;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center}.mute-btn:hover{border-color:var(--primary);background:var(--primary-soft)}.stage-wrap{position:relative;width:100%;border-radius:12px;overflow:hidden;border:1px solid var(--border);background:var(--bg-soft);margin-bottom:10px}.stage{display:block;width:100%;touch-action:none;cursor:grab;outline:none}.stage:active{cursor:grabbing}.stage:focus-visible{box-shadow:inset 0 0 0 3px var(--primary)}.panel{display:grid;grid-template-columns:minmax(0,1fr) 216px;gap:10px;align-items:stretch}.msg-box{min-width:0;background:var(--bg-soft);border:1px solid var(--border);border-radius:12px;padding:12px}.phase-tag{display:inline-block;font-size:13px;font-weight:700;color:var(--primary);background:var(--primary-soft);border-radius:999px;padding:2px 10px;margin-bottom:6px}.prompt-text{margin:0 0 8px;font-size:16px;font-weight:700;color:var(--ink)}.quote-text{margin:6px 0 0;font-size:14px;color:var(--muted);background:#ffffff;border-left:4px solid var(--primary);padding:6px 10px;border-radius:0 8px 8px 0}.guess-grid{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.guess-btn{appearance:none;display:inline-flex;align-items:center;gap:8px;border:1.5px solid var(--border);background:#ffffff;color:var(--ink);border-radius:12px;padding:8px 14px;min-height:46px;font:inherit;font-size:15px;font-weight:700;cursor:pointer;transition:transform .1s,border-color .15s,background .15s}.guess-btn:hover{border-color:var(--primary)}.guess-btn:active{transform:scale(.98)}.guess-btn.chosen{border:2px solid var(--primary);padding:7.5px 13.5px;background:var(--primary-soft)}.guess-btn svg{width:32px;height:22px;flex-shrink:0}.guess-pulse{animation:labPulse .45s ease}@keyframes labPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.03);border-color:var(--accent)}}.ctrl-col{display:flex;flex-direction:column;gap:8px;min-width:0}.act-col{display:flex;flex-direction:column;gap:8px}.act-col:not(:has(.btn:not(.hidden))){display:none}.btn{appearance:none;border:1px solid var(--border);background:#ffffff;color:var(--ink);border-radius:10px;padding:10px 14px;min-height:44px;font:inherit;font-size:15px;font-weight:700;cursor:pointer;text-align:center;transition:background .15s,border-color .15s,opacity .15s}.btn:hover:not(:disabled){border-color:var(--primary)}.btn:disabled{opacity:.45;cursor:not-allowed}.btn.op{background:var(--primary-soft);border:1.5px solid var(--primary);color:var(--primary)}.btn.op:hover:not(:disabled){background:#d4edf0}.btn.nav-next{background:var(--primary);border-color:var(--primary);color:#ffffff}.btn.nav-next:hover:not(:disabled){background:#17444a;border-color:#17444a}.btn.nav-prev{color:var(--primary)}.hidden{display:none !important}.nav-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto}.nav-row .btn{min-width:0;padding:10px 6px;white-space:nowrap}.kbd-hint{display:block;margin-top:8px;font-size:13px;color:var(--muted)}.lab.narrow .lab-top{gap:4px}.lab.narrow .lab-steps{gap:4px}.lab.narrow .step-btn{padding:6px 2px;font-size:14px;letter-spacing:-0.02em}.lab.narrow .step-btn .lbl-full{display:none}.lab.narrow .step-btn .lbl-short{display:inline}.lab.narrow .panel{grid-template-columns:1fr}.lab.narrow .act-col{flex-direction:row;flex-wrap:wrap}.lab.narrow .act-col .btn{flex:1 1 45%}.lab.narrow .kbd-hint{display:none}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"lab-steps\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"step-btn active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\"><span class=\"lbl-full\">① 踢球撞球</span><span class=\"lbl-short\">① 踢球</span></button><button type=\"button\" class=\"step-btn\" data-step=\"2\" role=\"tab\" aria-selected=\"false\"><span class=\"lbl-full\">② 一排鋼球</span><span class=\"lbl-short\">② 鋼球</span></button><button type=\"button\" class=\"step-btn\" data-step=\"3\" role=\"tab\" aria-selected=\"false\"><span class=\"lbl-full\">③ 拉起兩顆</span><span class=\"lbl-short\">③ 兩顆</span></button><button type=\"button\" class=\"step-btn\" data-step=\"4\" role=\"tab\" aria-selected=\"false\"><span class=\"lbl-full\">④ 為什麼停下</span><span class=\"lbl-short\">④ 停下</span></button></div><button type=\"button\" class=\"mute-btn\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"stage-wrap\"><canvas class=\"stage\" tabindex=\"0\" aria-label=\"能量傳遞互動實驗場景\"></canvas></div><div class=\"panel\"><div class=\"msg-box\"><span class=\"phase-tag\" data-tag>先猜猜看</span><p class=\"prompt-text\" data-prompt></p><p class=\"quote-text hidden\" data-quote></p><div class=\"guess-grid\" data-guesses></div><span class=\"kbd-hint\" data-kbd></span></div><div class=\"ctrl-col\"><div class=\"act-col\"><button type=\"button\" class=\"btn op\" data-demo>示範</button><button type=\"button\" class=\"btn hidden\" data-slow>慢動作再看一次</button><button type=\"button\" class=\"btn hidden\" data-retry>再試一次</button></div><div class=\"nav-row\"><button type=\"button\" class=\"btn nav-prev\" data-prev disabled>← 上一步</button><button type=\"button\" class=\"btn nav-next\" data-next>下一步 →</button></div></div></div></div>";
const STEP_CFG = {
  1: {
    question: 'A 球撞到 B 球以後，會發生什麼事？',
    options: [
      { id: 'stay', label: 'B 球不動', icon: 's1a' },
      { id: 'roll', label: 'B 球滾出去', icon: 's1b', correct: true },
      { id: 'stop', label: '兩顆一起停住', icon: 's1c' }
    ],
    ready: '把腳往後拉再放開，踢踢看！',
    running: '看！光點從腳流到 A 球，再傳到 B 球！',
    result: 'A 球把運動的能量傳給了 B 球，B 球就動起來了！',
    quote: '課本說：「這些運動中的改變，就是能量從一個物體傳遞到另一個物體的證據。」',
    kbd: '鍵盤：空白鍵＝踢球',
    demoLabel: '示範'
  },
  2: {
    question: '把最左邊一顆拉起來放手，撞到這一排以後會怎樣？',
    options: [
      { id: 'all', label: '全部一起動', icon: 's2a' },
      { id: 'right', label: '最右邊一顆飛出去', icon: 's2b', correct: true },
      { id: 'none', label: '都不動', icon: 's2c' }
    ],
    ready: '抓住最左邊的鋼球往左上拉，再放手！',
    running: '仔細看中間的鋼球和最右邊的鋼球！',
    result: '中間的球幾乎沒動，能量一顆傳一顆，傳到最後一顆！',
    quote: '課本說：「運動的能量可以從一個物體傳遞給接觸的下一個物體。」',
    kbd: '鍵盤：←→ 選球數，↑↓ 調高度，空白鍵放手',
    demoLabel: '示範'
  },
  3: {
    question: '拉起兩顆一起放手，另一邊會飛出幾顆？',
    options: [
      { id: 'one', label: '一顆', icon: 's3a' },
      { id: 'two', label: '兩顆', icon: 's3b', correct: true },
      { id: 'all', label: '全部', icon: 's3c' }
    ],
    ready: '拉起左邊第二顆鋼球，兩顆會一起抬起來，再放手！',
    running: '看看另一邊飛出幾顆鋼球！',
    result: '拉兩顆，另一邊就飛出兩顆！',
    quote: '課本說：「碰撞時，運動的能量會一顆接一顆傳到另一邊。」',
    kbd: '鍵盤：←→ 選球數，↑↓ 調高度，空白鍵放手',
    demoLabel: '示範'
  },
  4: {
    question: '',
    options: [],
    ready: '按「讓它繼續擺」，看看擺動、聲音和熱有什麼變化！',
    running: '每撞一下「喀！」，聲音和熱的長條就多一點，擺動慢慢變小。',
    result: '每撞一次，都有一點運動的能量變成了聲音和熱（鋼球會變得有一點點溫溫的）。所以鋼球最後會停下來。',
    quote: '課本說：「當兩個物體碰撞時，運動的能量會引起改變，從而產生聲音的能量。」',
    kbd: '鍵盤：空白鍵＝讓它繼續擺',
    demoLabel: '讓它繼續擺'
  }
};

function iconSvg(kind) {
  const b = (cx, cy, f) => `<circle cx="${cx}" cy="${cy}" r="3.4" fill="${f}"/>`;
  if (kind === 's1a') return `<svg viewBox="0 0 32 22">${b(8,14,'#2f7fc1')}<path d="M12 14h5" stroke="#2f7fc1" stroke-width="2"/>${b(22,14,'#f07427')}<path d="M26 11v6" stroke="#889" stroke-width="1.5"/></svg>`;
  if (kind === 's1b') return `<svg viewBox="0 0 32 22">${b(8,14,'#2f7fc1')}${b(18,14,'#f07427')}<path d="M22 14h7m-3-3l3 3-3 3" stroke="#f07427" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
  if (kind === 's1c') return `<svg viewBox="0 0 32 22">${b(12,14,'#2f7fc1')}${b(20,14,'#f07427')}<path d="M10 7l12 0" stroke="#889" stroke-width="2" stroke-linecap="round"/></svg>`;
  if (kind === 's2a') return `<svg viewBox="0 0 32 22">${[6,11,16,21,26].map(x=>b(x,14,'#607685')).join('')}<path d="M8 6h17m-3-3l3 3-3 3" stroke="#2f7fc1" stroke-width="1.8" fill="none"/></svg>`;
  if (kind === 's2b') return `<svg viewBox="0 0 32 22">${[7,12,17,22].map(x=>b(x,15,'#607685')).join('')}${b(28,9,'#2f7fc1')}<path d="M23 14q4-1 5-5" stroke="#2f7fc1" stroke-width="1.6" fill="none"/></svg>`;
  if (kind === 's2c') return `<svg viewBox="0 0 32 22">${[6,11,16,21,26].map(x=>b(x,15,'#607685')).join('')}<path d="M12 6l8 0" stroke="#889" stroke-width="2" stroke-linecap="round"/></svg>`;
  if (kind === 's3a') return `<svg viewBox="0 0 32 22">${[7,12,17,22].map(x=>b(x,15,'#607685')).join('')}${b(28,8,'#2f7fc1')}</svg>`;
  if (kind === 's3b') return `<svg viewBox="0 0 32 22">${[7,12,17].map(x=>b(x,15,'#607685')).join('')}${b(23,11,'#2f7fc1')}${b(28,8,'#2f7fc1')}</svg>`;
  return `<svg viewBox="0 0 32 22">${[6,11,16,21,26].map((x,i)=>b(x,15-i*1.6,'#2f7fc1')).join('')}</svg>`;
}

export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const canvas = root.querySelector('.stage');
  const g = canvas.getContext('2d');
  const stepBtns = [...root.querySelectorAll('.step-btn')];
  const muteBtn = root.querySelector('[data-mute]');
  const tagEl = root.querySelector('[data-tag]');
  const promptEl = root.querySelector('[data-prompt]');
  const quoteEl = root.querySelector('[data-quote]');
  const guessesEl = root.querySelector('[data-guesses]');
  const demoBtn = root.querySelector('[data-demo]');
  const slowBtn = root.querySelector('[data-slow]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const kbdEl = root.querySelector('[data-kbd]');

  const reducedMotion = !!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const sig = ctx.signal;

  let cssW = 640, cssH = 300, dpr = 1;
  let step = 1;
  let phase = 'guess';
  let guesses = { 1: null, 2: null, 3: null };
  let idleT = 0;
  let posterMode = ctx.shot === 'poster';
  let timeScale = 1;
  let replaying = false;
  let replayTimer = 0;
  let shakeT = 0, shakeMag = 0;
  let flashA = 0, flashX = 0, flashY = 0;

  let particles = [];
  let energyFlows = [];
  let pops = [];
  let soundWaves = [];

  const S1 = {
    worldW: 8.8,
    r: 0.31,
    ax0: 1.05,
    bx0: 2.35,
    decel: 1.5,
    restitution: 0.8,
    a: { x: 1.05, v: 0, rot: 0, energy: 0, stopped: true },
    b: { x: 2.35, v: 0, rot: 0, energy: 0, stopped: true },
    footAngle: 0,
    footVel: 0,
    footState: 'idle',
    pullAmt: 0,
    pendingSpeed: 5,
    lastSpeed: 5,
    collided: false,
    kicked: false,
    postImpactA: 0,
    postImpactB: 0,
    flags: [],
    tryCount: 0,
    dragId: null
  };

  const NC = {
    N: 5,
    L: 0.25,
    D: 0.04,
    G: 9.81,
    maxAng: Math.PI / 4,
    e: 0.985,
    airDamp: 0.015,
    theta: [0, 0, 0, 0, 0],
    omega: [0, 0, 0, 0, 0],
    liftedCount: 1,
    pullAngle: -0.66,
    lastPullCount: 1,
    lastPullAngle: -0.66,
    dragging: false,
    dragId: null,
    active: false,
    outCount: 0,
    maxOutAng: [0, 0, 0, 0, 0],
    hasImpacted: false,
    impactCooldown: 0,
    resultTimer: 0,
    initEnergy: 1,
    motionEnergy: 0,
    soundLevel: 0,
    heatLevel: 0,
    step4Done: false,
    simTime: 0
  };

  function updateMuteIcon() {
    const on = ctx.audio ? ctx.audio.enabled !== false : false;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-pressed', String(!on));
  }

  function playKickOrThump(intensity, isCollision) {
    const ac = ctx.audio?.context;
    if (!ac || !ctx.audio.enabled) return;
    try {
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      const now = ac.currentTime;
      const vol = Math.min(0.45, Math.max(0.06, intensity * 0.35));
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = isCollision ? 'triangle' : 'sine';
      const f0 = isCollision ? 135 + intensity * 35 : 115 + intensity * 25;
      osc.frequency.setValueAtTime(f0, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.13);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    } catch {}
  }

  function playClack(intensity) {
    const ac = ctx.audio?.context;
    if (!ac || !ctx.audio.enabled) return;
    try {
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      const now = ac.currentTime;
      const vol = Math.min(0.32, Math.max(0.02, intensity * 0.28));
      const freqs = [1680 + intensity * 220, 2150 + intensity * 180];
      for (let i = 0; i < freqs.length; i++) {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freqs[i], now);
        osc.frequency.exponentialRampToValueAtTime(freqs[i] * 0.92, now + 0.045);
        gain.gain.setValueAtTime(vol * (i === 0 ? 1 : 0.45), now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.055);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.06);
      }
    } catch {}
  }

  function triggerShake(mag) {
    if (reducedMotion) return;
    shakeT = 0.18;
    shakeMag = Math.min(6, mag);
  }
  function triggerFlash(x, y) {
    if (reducedMotion) return;
    flashX = x; flashY = y; flashA = 0.95;
  }
  function spawnParticles(x, y, color, count, speed) {
    const n = reducedMotion ? Math.min(3, count) : count;
    for (let i = 0; i < n; i++) {
      const ang = -Math.PI * Math.random();
      const sp = speed * (0.4 + Math.random() * 0.8);
      particles.push({
        x, y,
        vx: Math.cos(ang) * sp + (Math.random() - 0.5) * 40,
        vy: Math.sin(ang) * sp - 20,
        r: 2.2 + Math.random() * 2.8,
        color,
        life: 0.45 + Math.random() * 0.3,
        maxLife: 0.75
      });
    }
  }
  function spawnPop(x, y, text, size, color) {
    pops.push({ x, y, text, size, color, t: 0, dur: 0.7 });
  }
  function spawnEnergyFlow(x1, y1, x2, y2, color, count = 7, dur = 0.45) {
    energyFlows.push({ x1, y1, x2, y2, color, count, t: 0, dur });
  }
  function spawnSoundWave(x, y, strength) {
    soundWaves.push({ x, y, r: 8, maxR: 48 + strength * 56, t: 0, dur: 0.72 });
  }
  function clearFx() {
    particles = [];
    energyFlows = [];
    pops = [];
    soundWaves = [];
    shakeT = 0;
    flashA = 0;
  }

  function s1Geom() {
    const padL = Math.max(24, cssW * 0.05);
    const padR = Math.max(18, cssW * 0.04);
    const usableW = cssW - padL - padR;
    const pxPerM = usableW / S1.worldW;
    const rPx = Math.max(13, Math.min(28, S1.r * pxPerM));
    const groundY = Math.round(cssH * 0.76);
    const toX = xm => padL + xm * pxPerM;
    const toM = px => (px - padL) / pxPerM;
    return { padL, padR, pxPerM, rPx, groundY, toX, toM };
  }

  function ncGeom() {
    const narrow = cssW < 560;
    const dPx = Math.max(34, Math.min(52, narrow ? cssW * 0.112 : Math.min(cssW * 0.072, cssH * 0.125)));
    const rPx = dPx / 2;
    const cx = cssW / 2;
    const maxSwingX = Math.max(58, cx - 2.5 * dPx - 10);
    const maxLByW = maxSwingX / Math.sin(NC.maxAng);
    const topSpace = step === 4 ? (narrow ? 68 : 74) : (narrow ? 50 : 58);
    const deskY = Math.round(cssH * 0.80);
    const maxLByH = Math.max(84, deskY - topSpace - rPx - 26);
    const Lpx = Math.max(82, Math.min(maxLByW, maxLByH, 215));
    const pivotY = Math.round(deskY - 26 - rPx - Lpx);
    const pivots = [];
    for (let i = 0; i < NC.N; i++) pivots.push(cx + (i - 2) * dPx);
    const ballPos = i => ({
      x: pivots[i] + Lpx * Math.sin(NC.theta[i]),
      y: pivotY + Lpx * Math.cos(NC.theta[i])
    });
    return { dPx, rPx, cx, Lpx, pivotY, deskY, pivots, ballPos, narrow };
  }

  function resize() {
    const w = Math.max(280, Math.floor(canvas.parentElement.clientWidth || 600));
    const narrow = w < 560;
    labEl.classList.toggle('narrow', narrow);
    const ratio = step === 1 ? (narrow ? 1.5 : 2.2) : (narrow ? 1.15 : 1.6);
    const h = Math.round(Math.max(240, Math.min(520, w / ratio)));
    cssW = w;
    cssH = h;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    render();
  }

  function resetS1Balls() {
    S1.a = { x: S1.ax0, v: 0, rot: 0, energy: 0, stopped: true };
    S1.b = { x: S1.bx0, v: 0, rot: 0, energy: 0, stopped: true };
    S1.footAngle = 0;
    S1.footVel = 0;
    S1.footState = 'idle';
    S1.pullAmt = 0;
    S1.collided = false;
    S1.kicked = false;
    S1.postImpactA = 0;
    S1.postImpactB = 0;
    S1.dragId = null;
    clearFx();
  }

  function resetCradle(liftCount, preLift) {
    NC.theta = [0, 0, 0, 0, 0];
    NC.omega = [0, 0, 0, 0, 0];
    NC.liftedCount = liftCount;
    NC.active = false;
    NC.dragging = false;
    NC.dragId = null;
    NC.outCount = 0;
    NC.maxOutAng = [0, 0, 0, 0, 0];
    NC.hasImpacted = false;
    NC.impactCooldown = 0;
    NC.resultTimer = 0;
    NC.motionEnergy = 0;
    NC.soundLevel = 0;
    NC.heatLevel = 0;
    NC.step4Done = false;
    NC.simTime = 0;
    if (preLift) {
      for (let i = 0; i < liftCount; i++) NC.theta[i] = NC.pullAngle;
      NC.motionEnergy = 1;
    }
    clearFx();
  }

  function cradleEnergy() {
    let e = 0;
    for (let i = 0; i < NC.N; i++) {
      e += 0.5 * NC.omega[i] * NC.omega[i] + (NC.G / NC.L) * (1 - Math.cos(NC.theta[i]));
    }
    return e;
  }

  function updateUI() {
    const cfg = STEP_CFG[step];
    stepBtns.forEach(b => {
      const active = Number(b.dataset.step) === step;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 4;
    kbdEl.textContent = cfg.kbd;
    demoBtn.textContent = cfg.demoLabel;

    guessesEl.innerHTML = '';
    quoteEl.classList.add('hidden');
    slowBtn.classList.add('hidden');
    retryBtn.classList.add('hidden');
    demoBtn.classList.remove('hidden');

    if (phase === 'guess' && cfg.options.length) {
      tagEl.textContent = '先猜猜看';
      promptEl.textContent = cfg.question;
      demoBtn.classList.add('hidden');
      for (const opt of cfg.options) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'guess-btn' + (guesses[step] === opt.id ? ' chosen' : '');
        btn.innerHTML = `${iconSvg(opt.icon)}<span>${opt.label}</span>`;
        btn.addEventListener('click', () => {
          guesses[step] = opt.id;
          phase = 'ready';
          updateUI();
        }, { signal: sig });
        guessesEl.appendChild(btn);
      }
    } else if (phase === 'ready') {
      tagEl.textContent = '動手試試看';
      promptEl.textContent = cfg.ready;
      demoBtn.disabled = false;
    } else if (phase === 'running') {
      tagEl.textContent = replaying ? '慢動作重播' : (step === 4 ? '加速觀察中' : '觀察改變');
      promptEl.textContent = cfg.running;
      demoBtn.disabled = true;
      retryBtn.classList.remove('hidden');
    } else if (phase === 'result') {
      tagEl.textContent = '看結果';
      let prefix = '';
      if (cfg.options.length && guesses[step]) {
        const right = cfg.options.find(o => o.correct)?.id === guesses[step];
        prefix = right ? '你猜對了！' : '原來是這樣！';
      }
      promptEl.textContent = prefix + cfg.result;
      quoteEl.textContent = cfg.quote;
      quoteEl.classList.remove('hidden');
      demoBtn.classList.add('hidden');
      if (step <= 3) slowBtn.classList.remove('hidden');
      retryBtn.classList.remove('hidden');
    }
  }

  function setStep(n) {
    const next = Math.max(1, Math.min(4, Number(n) || 1));
    step = next;
    replaying = false;
    timeScale = 1;
    if (step === 1) {
      resetS1Balls();
      phase = guesses[1] ? 'ready' : 'guess';
    } else if (step === 2) {
      resetCradle(1, false);
      phase = guesses[2] ? 'ready' : 'guess';
    } else if (step === 3) {
      resetCradle(2, false);
      phase = guesses[3] ? 'ready' : 'guess';
    } else {
      resetCradle(1, true);
      phase = 'ready';
    }
    resize();
    updateUI();
  }

  function startKick(speed, isReplay = false) {
    if (step !== 1) return;
    if (phase === 'guess') guesses[1] = guesses[1] || 'roll';
    resetS1Balls();
    replaying = isReplay;
    timeScale = isReplay ? 0.25 : 1;
    S1.pendingSpeed = Math.max(2.6, Math.min(7, speed));
    if (!isReplay) S1.lastSpeed = S1.pendingSpeed;
    S1.pullAmt = (S1.pendingSpeed - 2.6) / 4.4;
    S1.footAngle = -(0.35 + S1.pullAmt * 0.55);
    S1.footState = 'swing';
    S1.footVel = 6.5 + S1.pullAmt * 4.5;
    phase = 'running';
    updateUI();
  }

  function releaseCradle(count, ang, isReplay = false) {
    if (step < 2) return;
    if (phase === 'guess' && STEP_CFG[step].options.length) {
      const def = STEP_CFG[step].options.find(o => o.correct);
      if (def) guesses[step] = def.id;
    }
    const c = Math.max(1, Math.min(2, count));
    const a = Math.max(-NC.maxAng, Math.min(-0.18, ang));
    resetCradle(c, false);
    for (let i = 0; i < c; i++) NC.theta[i] = a;
    NC.initEnergy = Math.max(0.01, cradleEnergy());
    NC.motionEnergy = 1;
    NC.active = true;
    replaying = isReplay;
    if (isReplay) {
      timeScale = 0.25;
      replayTimer = 1.45;
    } else {
      NC.lastPullCount = c;
      NC.lastPullAngle = a;
      timeScale = step === 4 ? 4 : 1;
    }
    phase = 'running';
    updateUI();
  }

  function runDemo() {
    posterMode = false;
    if (step === 1) startKick(5, false);
    else if (step === 2) releaseCradle(1, -0.66, false);
    else if (step === 3) releaseCradle(2, -0.66, false);
    else releaseCradle(1, -0.66, false);
  }

  function runSlowMo() {
    posterMode = false;
    if (step === 1) startKick(S1.lastSpeed || 5, true);
    else if (step === 2 || step === 3) releaseCradle(NC.lastPullCount || (step === 3 ? 2 : 1), NC.lastPullAngle || -0.66, true);
  }

  function retryStep() {
    posterMode = false;
    replaying = false;
    timeScale = 1;
    if (step === 1) {
      resetS1Balls();
      phase = 'ready';
    } else if (step === 4) {
      resetCradle(1, true);
      phase = 'ready';
    } else {
      resetCradle(step === 3 ? 2 : 1, false);
      phase = 'ready';
    }
    updateUI();
  }

  function stepSoccer(dt) {
    const geom = s1Geom();
    const ballY = geom.groundY - geom.rPx;

    if (S1.footState === 'swing') {
      S1.footAngle += S1.footVel * dt;
      if (S1.footAngle >= 0.04 && !S1.kicked) {
        S1.kicked = true;
        S1.a.v = S1.pendingSpeed;
        S1.a.stopped = false;
        S1.a.energy = Math.min(1, Math.pow(S1.a.v / 5.2, 1.3));
        const ax = geom.toX(S1.a.x);
        playKickOrThump(S1.a.v / 6.5, false);
        spawnEnergyFlow(ax - geom.rPx * 2.1, ballY + 4, ax, ballY, '#2f7fc1', 7, 0.36);
        spawnParticles(ax - geom.rPx * 0.7, geom.groundY - 2, '#62b03a', 8, 95);
        spawnPop(ax - geom.rPx, ballY - geom.rPx * 1.1, '碰！', 18 + S1.a.v * 1.4, '#1f555c');
        triggerShake(2.2);
      }
      if (S1.footAngle >= 0.42) {
        S1.footAngle = 0.42;
        S1.footState = 'done';
      }
    } else if (S1.footState === 'done') {
      S1.footAngle += (0 - S1.footAngle) * Math.min(1, dt * 4);
    }

    if (S1.kicked) {
      const sub = 4;
      const h = dt / sub;
      for (let k = 0; k < sub; k++) {
        for (const ball of [S1.a, S1.b]) {
          if (ball.v > 0) {
            ball.x += ball.v * h;
            ball.rot += (ball.v * h) / S1.r;
            ball.v = Math.max(0, ball.v - S1.decel * h);
            if (ball.x > S1.worldW - S1.r - 0.12) {
              ball.x = S1.worldW - S1.r - 0.12;
              ball.v = 0;
            }
          }
          ball.stopped = ball.v <= 0.001;
          ball.energy = ball.stopped ? 0 : Math.min(1, Math.pow(ball.v / 5.2, 1.3));
        }
        if (!S1.collided && S1.a.x + 2 * S1.r >= S1.b.x) {
          S1.collided = true;
          S1.a.x = S1.b.x - 2 * S1.r;
          const vImp = S1.a.v;
          S1.a.v = 0.1 * vImp;
          S1.b.v = 0.9 * vImp;
          S1.b.stopped = false;
          S1.a.energy = Math.min(1, Math.pow(S1.a.v / 5.2, 1.3));
          S1.b.energy = Math.min(1, Math.pow(S1.b.v / 5.2, 1.3));
          S1.postImpactA = Math.max(0.09, Math.min(0.18, S1.a.energy));
          S1.postImpactB = Math.max(0.45, S1.b.energy);
          const cx = geom.toX(S1.a.x + S1.r);
          playKickOrThump(vImp / 5.5, true);
          triggerFlash(cx, ballY);
          triggerShake(2.5 + vImp * 0.45);
          spawnEnergyFlow(geom.toX(S1.a.x), ballY, geom.toX(S1.b.x + 0.5), ballY, '#2f7fc1', 9, 0.46);
          spawnParticles(cx, ballY + geom.rPx * 0.5, '#d9b978', 10, 120);
          spawnSoundWave(cx, ballY, vImp / 6);
          spawnPop(cx, ballY - geom.rPx * 1.3, '碰！', 22 + vImp * 2.2, '#e0603a');
        }
      }
      if (S1.a.stopped && S1.b.stopped && phase === 'running') {
        if (!replaying) {
          S1.tryCount++;
          S1.flags.push({ ax: S1.a.x, bx: S1.b.x, n: S1.tryCount });
          if (S1.flags.length > 5) S1.flags.shift();
        }
        replaying = false;
        timeScale = 1;
        phase = 'result';
        updateUI();
      }
    }
  }

  function stepCradle(realDt) {
    if (!NC.active) return;
    const simDt = realDt * timeScale;
    const h = 1 / 600;
    const steps = Math.max(1, Math.round(simDt / h));
    const geom = ncGeom();

    let burstSpeed = 0;
    let burstDir = 0;

    for (let s = 0; s < steps; s++) {
      NC.simTime += h;
      if (NC.impactCooldown > 0) NC.impactCooldown -= h;
      for (let i = 0; i < NC.N; i++) {
        const acc = -(NC.G / NC.L) * Math.sin(NC.theta[i]) - NC.airDamp * NC.omega[i];
        NC.omega[i] += acc * h;
        NC.theta[i] += NC.omega[i] * h;
      }
      for (let iter = 0; iter < 12; iter++) {
        let hit = false;
        for (let i = 0; i < NC.N - 1; i++) {
          if (NC.theta[i] >= NC.theta[i + 1] - 1e-4 && NC.omega[i] > NC.omega[i + 1]) {
            const w1 = NC.omega[i], w2 = NC.omega[i + 1];
            const rel = w1 - w2;
            const e = NC.e;
            NC.omega[i] = ((1 - e) * w1 + (1 + e) * w2) * 0.5;
            NC.omega[i + 1] = ((1 + e) * w1 + (1 - e) * w2) * 0.5;
            if (NC.theta[i] > NC.theta[i + 1]) {
              const mid = 0.5 * (NC.theta[i] + NC.theta[i + 1]);
              NC.theta[i] = mid;
              NC.theta[i + 1] = mid;
            }
            if (rel > burstSpeed) {
              burstSpeed = rel;
              burstDir = w1 > -w2 ? 1 : -1;
            }
            hit = true;
          }
        }
        if (!hit) break;
      }
      if (NC.hasImpacted) {
        for (let i = 0; i < NC.N; i++) {
          if (NC.theta[i] > NC.maxOutAng[i]) NC.maxOutAng[i] = NC.theta[i];
        }
      }
    }

    if (burstSpeed > 0.25 && NC.impactCooldown <= 0) {
      NC.hasImpacted = true;
      NC.impactCooldown = 0.16;
      const intensity = Math.min(1, burstSpeed / 4.2);
      playClack(intensity);
      const yRow = geom.pivotY + geom.Lpx;
      const xL = geom.pivots[0], xR = geom.pivots[NC.N - 1];
      const hitX = burstDir > 0 ? geom.pivots[NC.liftedCount] - geom.rPx : geom.pivots[NC.N - 1 - NC.liftedCount] + geom.rPx;
      triggerFlash(hitX, yRow);
      triggerShake(1.2 + intensity * 2.2);
      spawnEnergyFlow(
        burstDir > 0 ? xL : xR, yRow,
        burstDir > 0 ? xR : xL, yRow,
        '#2f7fc1', 8, replaying ? 0.65 : 0.3
      );
      if (step === 4) {
        spawnSoundWave(hitX, yRow, 0.55 + intensity * 0.65);
        NC.soundLevel = Math.min(1, NC.soundLevel + 0.015 + intensity * 0.022);
        // Each clack also warms the balls a little: motion energy turns into sound and heat.
        NC.heatLevel = Math.min(1, NC.heatLevel + 0.015 + intensity * 0.022);
      } else {
        spawnSoundWave(hitX, yRow, 0.2 + intensity * 0.25);
        NC.soundLevel = Math.min(1, NC.soundLevel + 0.03 * intensity);
      }
      spawnPop(hitX, yRow - geom.rPx * 1.45, '喀！', 16 + intensity * 12, '#8a5cc2');
    }

    const curE = cradleEnergy();
    NC.motionEnergy = Math.min(1, Math.pow(Math.max(0, curE / NC.initEnergy), 0.65));

    if (NC.hasImpacted) {
      let cnt = 0;
      for (let i = 0; i < NC.N; i++) {
        if (NC.maxOutAng[i] > 0.13) cnt++;
      }
      if (cnt > NC.outCount) NC.outCount = cnt;
    }

    if (replaying) {
      replayTimer -= simDt;
      if (replayTimer <= 0) {
        replaying = false;
        timeScale = 1;
        phase = 'result';
        updateUI();
      }
      return;
    }

    if ((step === 2 || step === 3) && phase === 'running' && NC.hasImpacted) {
      NC.resultTimer += realDt;
      if (NC.resultTimer > 0.65 && NC.outCount > 0) {
        phase = 'result';
        updateUI();
      }
    }

    if (step === 4 && phase === 'running') {
      const maxA = Math.max(...NC.theta.map(Math.abs));
      const maxW = Math.max(...NC.omega.map(Math.abs));
      if ((maxA < 0.026 && maxW < 0.16 && NC.simTime > 12) || NC.simTime > 44) {
        NC.theta = [0, 0, 0, 0, 0];
        NC.omega = [0, 0, 0, 0, 0];
        NC.active = false;
        NC.motionEnergy = 0;
        NC.soundLevel = Math.max(NC.soundLevel, 0.94);
        NC.heatLevel = Math.max(NC.heatLevel, 0.94);
        NC.step4Done = true;
        timeScale = 1;
        phase = 'result';
        updateUI();
      }
    }
  }

  function stepFx(dt) {
    if (shakeT > 0) shakeT = Math.max(0, shakeT - dt);
    if (flashA > 0) flashA = Math.max(0, flashA - dt * 4.5);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.vy += 320 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = energyFlows.length - 1; i >= 0; i--) {
      energyFlows[i].t += dt;
      if (energyFlows[i].t >= energyFlows[i].dur) energyFlows.splice(i, 1);
    }
    for (let i = pops.length - 1; i >= 0; i--) {
      pops[i].t += dt;
      if (pops[i].t >= pops[i].dur) pops.splice(i, 1);
    }
    for (let i = soundWaves.length - 1; i >= 0; i--) {
      soundWaves[i].t += dt;
      if (soundWaves[i].t >= soundWaves[i].dur) soundWaves.splice(i, 1);
    }
  }

  function rRect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawEnergyBar(x, y, w, label, val, color, isSound, faded = false) {
    const h = 38;
    g.save();
    rRect(x, y, w, h, 10);
    g.fillStyle = faded ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.92)';
    g.fill();
    g.lineWidth = 1.5;
    g.strokeStyle = faded ? '#d9e5e9' : '#d7e6e8';
    g.stroke();

    const icCol = faded ? '#8ebde3' : color;
    g.strokeStyle = icCol;
    g.fillStyle = icCol;
    g.lineWidth = 2;
    if (isSound === 'heat') {
      for (let k = 0; k < 2; k++) {
        const hx = x + 9 + k * 6;
        g.beginPath();
        g.moveTo(hx, y + 18);
        g.quadraticCurveTo(hx - 3, y + 14.5, hx, y + 11.5);
        g.quadraticCurveTo(hx + 3, y + 8.5, hx, y + 5.5);
        g.stroke();
      }
    } else if (isSound) {
      g.beginPath();
      g.arc(x + 12, y + 12, 3, -0.8, 0.8);
      g.stroke();
      g.beginPath();
      g.arc(x + 12, y + 12, 6.5, -0.8, 0.8);
      g.stroke();
    } else {
      g.beginPath();
      g.moveTo(x + 8, y + 12);
      g.lineTo(x + 18, y + 12);
      g.lineTo(x + 14.5, y + 8.5);
      g.moveTo(x + 18, y + 12);
      g.lineTo(x + 14.5, y + 15.5);
      g.stroke();
    }

    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    g.fillStyle = faded ? '#587075' : '#1f3436';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText(label, x + 23, y + 13);

    const bx = x + 9, by = y + 24, bw = w - 18, bh = 8;
    rRect(bx, by, bw, bh, 4);
    g.fillStyle = '#e6eef0';
    g.fill();
    const fw = Math.max(0, Math.min(1, val)) * bw;
    if (fw > 1.5) {
      rRect(bx, by, fw, bh, 4);
      g.fillStyle = faded ? '#95c2e6' : color;
      g.fill();
    }
    g.restore();
  }

  function drawFx() {
    for (const w of soundWaves) {
      const p = w.t / w.dur;
      const rad = w.r + (w.maxR - w.r) * p;
      const alpha = (1 - p) * 0.78;
      g.save();
      g.strokeStyle = `rgba(138, 92, 194, ${alpha.toFixed(3)})`;
      g.lineWidth = 3 * (1 - p * 0.5);
      g.beginPath();
      g.arc(w.x, w.y, rad, 0, Math.PI * 2);
      g.stroke();
      if (rad > 16) {
        g.strokeStyle = `rgba(138, 92, 194, ${(alpha * 0.55).toFixed(3)})`;
        g.lineWidth = 2;
        g.beginPath();
        g.arc(w.x, w.y, rad * 0.68, 0, Math.PI * 2);
        g.stroke();
      }
      g.restore();
    }

    for (const f of energyFlows) {
      const p = f.t / f.dur;
      g.save();
      g.strokeStyle = `rgba(47, 127, 193, ${(Math.sin(p * Math.PI) * 0.35).toFixed(3)})`;
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(f.x1, f.y1);
      g.lineTo(f.x2, f.y2);
      g.stroke();
      for (let i = 0; i < f.count; i++) {
        const dp = p * 1.35 - (i / f.count) * 0.45;
        if (dp < 0 || dp > 1) continue;
        const px = f.x1 + (f.x2 - f.x1) * dp;
        const py = f.y1 + (f.y2 - f.y1) * dp - Math.sin(dp * Math.PI) * 8;
        const a = Math.sin(dp * Math.PI);
        const rad = 5 + a * 3;
        const grd = g.createRadialGradient(px, py, 1, px, py, rad * 2.1);
        grd.addColorStop(0, `rgba(255,255,255,${a.toFixed(2)})`);
        grd.addColorStop(0.4, `rgba(47,127,193,${(a * 0.95).toFixed(2)})`);
        grd.addColorStop(1, 'rgba(47,127,193,0)');
        g.fillStyle = grd;
        g.beginPath();
        g.arc(px, py, rad * 2.1, 0, Math.PI * 2);
        g.fill();
      }
      g.restore();
    }

    if (flashA > 0.02) {
      const grd = g.createRadialGradient(flashX, flashY, 2, flashX, flashY, 34);
      grd.addColorStop(0, `rgba(255,255,235,${flashA.toFixed(2)})`);
      grd.addColorStop(0.5, `rgba(120,200,255,${(flashA * 0.5).toFixed(2)})`);
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd;
      g.beginPath();
      g.arc(flashX, flashY, 34, 0, Math.PI * 2);
      g.fill();
    }

    for (const pt of particles) {
      g.save();
      g.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      g.fillStyle = pt.color;
      g.beginPath();
      g.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    for (const pop of pops) {
      const p = pop.t / pop.dur;
      const sc = p < 0.25 ? 0.5 + p * 2.6 : 1.15 - (p - 0.25) * 0.25;
      const a = p > 0.65 ? Math.max(0, 1 - (p - 0.65) / 0.35) : 1;
      g.save();
      g.translate(pop.x, pop.y - p * 22);
      g.scale(sc, sc);
      g.globalAlpha = a;
      g.font = `900 ${Math.round(pop.size)}px system-ui, "Noto Sans TC", sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 5;
      g.strokeStyle = '#ffffff';
      g.strokeText(pop.text, 0, 0);
      g.fillStyle = pop.color;
      g.fillText(pop.text, 0, 0);
      g.restore();
    }
  }

  function drawSoccerBall(x, y, r, rot, isB) {
    g.fillStyle = 'rgba(25,55,20,0.26)';
    g.beginPath();
    g.ellipse(x, y + r * 0.96, r * 0.92, r * 0.26, 0, 0, Math.PI * 2);
    g.fill();

    g.save();
    g.translate(x, y);
    const grd = g.createRadialGradient(-r * 0.32, -r * 0.35, r * 0.1, 0, 0, r);
    if (!isB) {
      grd.addColorStop(0, '#ffffff');
      grd.addColorStop(0.7, '#e8eff2');
      grd.addColorStop(1, '#aebec6');
    } else {
      grd.addColorStop(0, '#ffc46b');
      grd.addColorStop(0.6, '#ef7626');
      grd.addColorStop(1, '#a93f0b');
    }
    g.fillStyle = grd;
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.fill();

    g.beginPath();
    g.arc(0, 0, r - 0.5, 0, Math.PI * 2);
    g.clip();
    g.rotate(rot);

    if (!isB) {
      g.fillStyle = '#243540';
      const drawPent = (px, py, pr) => {
        g.beginPath();
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
          const xx = px + Math.cos(a) * pr, yy = py + Math.sin(a) * pr;
          i === 0 ? g.moveTo(xx, yy) : g.lineTo(xx, yy);
        }
        g.closePath();
        g.fill();
      };
      drawPent(0, 0, r * 0.36);
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
        drawPent(Math.cos(a) * r * 0.96, Math.sin(a) * r * 0.96, r * 0.34);
      }
      g.strokeStyle = 'rgba(36,53,64,0.35)';
      g.lineWidth = 1.2;
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
        g.beginPath();
        g.moveTo(Math.cos(a) * r * 0.34, Math.sin(a) * r * 0.34);
        g.lineTo(Math.cos(a) * r * 0.68, Math.sin(a) * r * 0.68);
        g.stroke();
      }
    } else {
      g.strokeStyle = 'rgba(90,28,5,0.55)';
      g.lineWidth = Math.max(1.5, r * 0.09);
      g.beginPath();
      g.moveTo(-r, 0); g.lineTo(r, 0);
      g.moveTo(0, -r); g.lineTo(0, r);
      g.stroke();
      g.beginPath();
      g.arc(-r * 0.85, 0, r * 0.88, -0.9, 0.9);
      g.stroke();
      g.beginPath();
      g.arc(r * 0.85, 0, r * 0.88, Math.PI - 0.9, Math.PI + 0.9);
      g.stroke();
    }
    g.restore();

    g.save();
    g.fillStyle = 'rgba(255,255,255,0.45)';
    g.beginPath();
    g.ellipse(x - r * 0.32, y - r * 0.36, r * 0.24, r * 0.14, -0.5, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = isB ? 'rgba(130,45,8,0.45)' : 'rgba(31,52,54,0.35)';
    g.lineWidth = 1.3;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.stroke();

    const lbl = isB ? 'B' : 'A';
    g.font = '800 14px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'top';
    g.fillStyle = '#ffffff';
    g.strokeStyle = isB ? '#a93f0b' : '#1f555c';
    g.lineWidth = 3;
    g.strokeText(lbl, x, y + r + 5);
    g.fillText(lbl, x, y + r + 5);
    g.restore();
  }

  function drawKid(geom) {
    const ballAx = geom.toX(S1.ax0);
    const u = Math.max(13, Math.min(23, geom.rPx));
    const legLen = u * 2.15;
    const torsoH = u * 1.65;
    const headR = u * 0.72;
    const hipX = Math.max(u * 1.85, ballAx - geom.rPx * 1.85);
    const hipY = geom.groundY - legLen;
    const breath = Math.sin(idleT * 2.5) * (u * 0.04);
    const torsoTilt = -0.04 + S1.footAngle * 0.14;
    const blink = (idleT % 3.9) > 3.76;

    const drawCleat = (shoeColor, soleY) => {
      const shH = u * 0.36;
      const sy = soleY - shH;
      g.fillStyle = shoeColor;
      g.beginPath();
      g.moveTo(-u * 0.34, sy);
      g.lineTo(u * 0.30, sy);
      g.quadraticCurveTo(u * 0.92, sy + shH * 0.18, u * 0.96, soleY - 2);
      g.lineTo(-u * 0.36, soleY - 2);
      g.closePath();
      g.fill();
      g.fillStyle = '#ffffff';
      g.fillRect(-u * 0.12, sy + shH * 0.35, u * 0.44, Math.max(2, u * 0.11));
      g.fillStyle = '#26343a';
      g.fillRect(-u * 0.36, soleY - 3, u * 1.32, 3);
      for (let i = 0; i < 3; i++) {
        g.fillRect(-u * 0.28 + i * u * 0.44, soleY, 3, 2);
      }
    };

    const drawArm = (ang, sleeveCol, skinCol) => {
      g.save();
      g.rotate(ang);
      g.fillStyle = sleeveCol;
      rRect(-u * 0.22, -u * 0.1, u * 0.44, u * 0.56, u * 0.2);
      g.fill();
      g.fillStyle = skinCol;
      rRect(-u * 0.15, u * 0.38, u * 0.30, u * 0.84, u * 0.14);
      g.fill();
      g.beginPath();
      g.arc(0, u * 1.24, u * 0.18, 0, Math.PI * 2);
      g.fill();
      g.restore();
    };

    // Ground shadow under feet
    g.fillStyle = 'rgba(25,55,20,0.22)';
    g.beginPath();
    g.ellipse(hipX + u * 0.15, geom.groundY + 1, u * 1.15, u * 0.24, 0, 0, Math.PI * 2);
    g.fill();

    // 1. Far arm (behind body)
    g.save();
    g.translate(hipX, hipY + breath);
    g.rotate(torsoTilt);
    g.translate(u * 0.08, -torsoH * 0.80);
    drawArm(S1.footAngle * 0.8 - 0.26, '#1f6169', '#e3b289');
    g.restore();

    // 2. Standing leg (planted firmly on grass)
    g.save();
    g.translate(hipX - u * 0.14, hipY);
    g.fillStyle = '#1b4757';
    rRect(-u * 0.34, -u * 0.08, u * 0.68, legLen * 0.45, u * 0.2);
    g.fill();
    g.fillStyle = '#e4b38b';
    rRect(-u * 0.21, legLen * 0.36, u * 0.42, legLen * 0.30, u * 0.12);
    g.fill();
    g.fillStyle = '#e7eff2';
    rRect(-u * 0.23, legLen * 0.58, u * 0.46, legLen * 0.32, u * 0.1);
    g.fill();
    g.fillStyle = '#256aa3';
    g.fillRect(-u * 0.23, legLen * 0.63, u * 0.46, Math.max(2, u * 0.11));
    drawCleat('#b9382e', legLen);
    g.restore();

    // 3. Torso & Head
    g.save();
    g.translate(hipX, hipY + breath);
    g.rotate(torsoTilt);

    // Jersey torso
    g.fillStyle = '#2b7a84';
    rRect(-u * 0.48, -torsoH, u * 0.96, torsoH + u * 0.14, u * 0.34);
    g.fill();
    // Chest stripe
    g.fillStyle = '#f7cf5b';
    g.fillRect(-u * 0.46, -torsoH * 0.62, u * 0.92, torsoH * 0.22);
    // White collar
    g.fillStyle = '#ffffff';
    rRect(-u * 0.26, -torsoH - u * 0.04, u * 0.52, u * 0.22, u * 0.1);
    g.fill();
    // Shorts waist
    g.fillStyle = '#255c6e';
    rRect(-u * 0.48, -u * 0.18, u * 0.96, u * 0.44, u * 0.16);
    g.fill();

    // Neck & Head (side profile facing right)
    const headY = -torsoH - headR * 0.92;
    g.fillStyle = '#f4c69e';
    rRect(-u * 0.16, -torsoH - u * 0.24, u * 0.32, u * 0.34, u * 0.1);
    g.fill();
    g.beginPath();
    g.arc(u * 0.05, headY, headR, 0, Math.PI * 2);
    g.fill();
    // Nose bump on right
    g.beginPath();
    g.arc(u * 0.05 + headR * 0.94, headY + headR * 0.08, headR * 0.17, 0, Math.PI * 2);
    g.fill();
    // Ear on left
    g.beginPath();
    g.arc(u * 0.05 - headR * 0.72, headY + headR * 0.10, headR * 0.20, 0, Math.PI * 2);
    g.fill();

    // Hair cap & front tuft
    g.fillStyle = '#3d2a1f';
    g.beginPath();
    g.arc(u * 0.02, headY - headR * 0.06, headR * 1.04, Math.PI * 0.78, Math.PI * 1.98);
    g.quadraticCurveTo(u * 0.05 + headR * 0.35, headY - headR * 0.35, u * 0.05 - headR * 0.58, headY - headR * 0.12);
    g.quadraticCurveTo(u * 0.05 - headR * 0.85, headY + headR * 0.22, u * 0.02 + Math.cos(Math.PI * 0.78) * headR * 1.04, headY - headR * 0.06 + Math.sin(Math.PI * 0.78) * headR * 1.04);
    g.closePath();
    g.fill();
    // Playful hair fringe
    g.beginPath();
    g.moveTo(u * 0.05 + headR * 0.45, headY - headR * 0.85);
    g.quadraticCurveTo(u * 0.05 + headR * 1.15, headY - headR * 0.62, u * 0.05 + headR * 0.82, headY - headR * 0.28);
    g.quadraticCurveTo(u * 0.05 + headR * 0.48, headY - headR * 0.45, u * 0.05 + headR * 0.22, headY - headR * 0.62);
    g.closePath();
    g.fill();

    // Rosy cheek
    g.fillStyle = 'rgba(242,130,115,0.45)';
    g.beginPath();
    g.ellipse(u * 0.05 + headR * 0.46, headY + headR * 0.28, headR * 0.19, headR * 0.12, 0, 0, Math.PI * 2);
    g.fill();

    // Eye (with blinking)
    const ex = u * 0.05 + headR * 0.46, ey = headY - headR * 0.06;
    if (blink) {
      g.strokeStyle = '#2a1d17';
      g.lineWidth = Math.max(1.4, u * 0.09);
      g.beginPath();
      g.moveTo(ex - headR * 0.14, ey);
      g.lineTo(ex + headR * 0.14, ey);
      g.stroke();
    } else {
      g.fillStyle = '#2a1d17';
      g.beginPath();
      g.arc(ex, ey, Math.max(1.8, headR * 0.13), 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(ex + 0.8, ey - 0.8, Math.max(0.7, headR * 0.045), 0, Math.PI * 2);
      g.fill();
    }

    // Smile
    g.strokeStyle = '#9c4c3d';
    g.lineWidth = Math.max(1.3, u * 0.08);
    g.lineCap = 'round';
    g.beginPath();
    g.arc(u * 0.05 + headR * 0.56, headY + headR * 0.34, headR * 0.22, 0.2, Math.PI * 0.65);
    g.stroke();
    g.restore();

    // 4. Kicking leg (swings back when footAngle < 0, swings forward to kick when footAngle > 0)
    const thighLen = legLen * 0.48;
    const shinLen = legLen - thighLen;
    const kneeBend = Math.max(0, -S1.footAngle) * 0.55;
    g.save();
    g.translate(hipX + u * 0.04, hipY);
    g.rotate(-S1.footAngle);

    // Shorts leg
    g.fillStyle = '#255c6e';
    rRect(-u * 0.36, -u * 0.1, u * 0.72, thighLen + u * 0.04, u * 0.22);
    g.fill();
    g.fillStyle = '#f2a28a';
    g.fillRect(-u * 0.35, thighLen - u * 0.14, u * 0.70, Math.max(2, u * 0.12));

    // Knee joint & lower leg
    g.translate(0, thighLen);
    g.rotate(kneeBend);
    g.fillStyle = '#f4c69e';
    rRect(-u * 0.22, -u * 0.08, u * 0.44, shinLen * 0.50, u * 0.14);
    g.fill();
    g.fillStyle = '#ffffff';
    rRect(-u * 0.24, shinLen * 0.26, u * 0.48, shinLen * 0.56, u * 0.12);
    g.fill();
    g.fillStyle = '#2f7fc1';
    g.fillRect(-u * 0.24, shinLen * 0.34, u * 0.48, Math.max(2, u * 0.12));
    g.fillRect(-u * 0.24, shinLen * 0.50, u * 0.48, Math.max(1.5, u * 0.09));
    drawCleat('#d9483b', shinLen);
    g.restore();

    // 5. Near arm (in front of torso)
    g.save();
    g.translate(hipX, hipY + breath);
    g.rotate(torsoTilt);
    g.translate(-u * 0.06, -torsoH * 0.78);
    drawArm(-S1.footAngle * 0.72 + 0.24, '#2b7a84', '#f4c69e');
    g.restore();

    // Drag prompt arrow when ready
    if (phase === 'ready' && S1.footState === 'idle') {
      const pulse = Math.sin(idleT * 4) * 4;
      const fx = hipX - u * 0.4, fy = geom.groundY - u * 0.65;
      g.save();
      g.strokeStyle = '#1f555c';
      g.fillStyle = '#1f555c';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(fx + 2, fy);
      g.lineTo(Math.max(14, fx - 24 - pulse), fy);
      g.stroke();
      const tipX = Math.max(9, fx - 29 - pulse);
      g.beginPath();
      g.moveTo(tipX, fy);
      g.lineTo(tipX + 9, fy - 5.5);
      g.lineTo(tipX + 9, fy + 5.5);
      g.closePath();
      g.fill();
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'left';
      g.fillStyle = '#1f555c';
      g.fillText('往後拉', Math.max(6, tipX - 2), fy - 14);
      g.restore();
    }

    return { hipX, u };
  }

  function renderSoccer() {
    const geom = s1Geom();
    const { groundY, rPx, toX } = geom;

    const sky = g.createLinearGradient(0, 0, 0, groundY);
    sky.addColorStop(0, '#9cd9f7');
    sky.addColorStop(0.65, '#daf2fd');
    sky.addColorStop(1, '#f7f9ef');
    g.fillStyle = sky;
    g.fillRect(0, 0, cssW, groundY);

    const sunX = cssW * 0.86, sunY = cssH * 0.16;
    const sunG = g.createRadialGradient(sunX, sunY, 4, sunX, sunY, 44);
    sunG.addColorStop(0, '#fff4b8');
    sunG.addColorStop(0.45, 'rgba(255,233,140,0.65)');
    sunG.addColorStop(1, 'rgba(255,233,140,0)');
    g.fillStyle = sunG;
    g.beginPath();
    g.arc(sunX, sunY, 44, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = 'rgba(255,255,255,0.84)';
    const clouds = [
      { bx: 0.18, y: 0.17, s: 1.0, sp: 6 },
      { bx: 0.54, y: 0.12, s: 0.8, sp: 4 },
      { bx: 0.78, y: 0.24, s: 0.72, sp: 5 }
    ];
    for (const c of clouds) {
      const cx = ((c.bx * cssW + idleT * c.sp) % (cssW + 100)) - 50;
      const cy = cssH * c.y;
      g.beginPath();
      g.arc(cx, cy, 15 * c.s, 0, Math.PI * 2);
      g.arc(cx + 15 * c.s, cy - 4 * c.s, 18 * c.s, 0, Math.PI * 2);
      g.arc(cx + 31 * c.s, cy, 13 * c.s, 0, Math.PI * 2);
      g.fill();
    }

    g.fillStyle = '#b9dfa2';
    g.beginPath();
    g.moveTo(0, groundY);
    g.quadraticCurveTo(cssW * 0.25, groundY - 38, cssW * 0.55, groundY - 12);
    g.quadraticCurveTo(cssW * 0.82, groundY - 40, cssW, groundY - 16);
    g.lineTo(cssW, groundY);
    g.closePath();
    g.fill();

    const treeXs = [0.14, 0.21, 0.73, 0.82];
    for (let i = 0; i < treeXs.length; i++) {
      const tx = cssW * treeXs[i];
      const sway = Math.sin(idleT * 1.5 + i) * 2;
      g.fillStyle = '#8b684c';
      g.fillRect(tx - 3, groundY - 26, 6, 26);
      g.fillStyle = i % 2 === 0 ? '#74b868' : '#85c774';
      g.beginPath();
      g.arc(tx + sway, groundY - 34, 15, 0, Math.PI * 2);
      g.arc(tx - 10 + sway * 0.8, groundY - 27, 11, 0, Math.PI * 2);
      g.arc(tx + 10 + sway * 0.8, groundY - 27, 11, 0, Math.PI * 2);
      g.fill();
    }

    const gx = cssW * 0.43, gw = Math.min(115, cssW * 0.22), gh = 42;
    g.save();
    g.strokeStyle = 'rgba(255,255,255,0.65)';
    g.lineWidth = 1;
    for (let x = gx; x <= gx + gw; x += 10) {
      g.beginPath(); g.moveTo(x, groundY - gh); g.lineTo(x + 6, groundY); g.stroke();
    }
    for (let y = groundY - gh; y <= groundY; y += 9) {
      g.beginPath(); g.moveTo(gx, y); g.lineTo(gx + gw, y); g.stroke();
    }
    g.strokeStyle = '#ffffff';
    g.lineWidth = 3.2;
    g.beginPath();
    g.moveTo(gx, groundY); g.lineTo(gx, groundY - gh);
    g.lineTo(gx + gw, groundY - gh); g.lineTo(gx + gw, groundY);
    g.stroke();
    g.restore();

    const stripes = 10;
    const sw = cssW / stripes;
    for (let i = 0; i < stripes; i++) {
      g.fillStyle = i % 2 === 0 ? '#7ac44d' : '#6cb642';
      g.fillRect(i * sw, groundY, sw + 1, cssH - groundY);
    }
    g.fillStyle = 'rgba(255,255,255,0.5)';
    g.fillRect(0, groundY + 2, cssW, 2.5);

    for (let i = 0; i < S1.flags.length; i++) {
      const fl = S1.flags[i];
      const latest = i === S1.flags.length - 1;
      const alpha = latest ? 1 : 0.48;
      const drawFlag = (xm, color, tag) => {
        const fx = toX(xm), fy = groundY + 14;
        g.save();
        g.globalAlpha = alpha;
        g.strokeStyle = '#4e3c2c';
        g.lineWidth = 2;
        g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx, fy - 24); g.stroke();
        g.fillStyle = color;
        g.beginPath();
        g.moveTo(fx, fy - 24);
        g.lineTo(fx + 22, fy - 18);
        g.lineTo(fx, fy - 11);
        g.closePath();
        g.fill();
        g.font = '700 12px system-ui, sans-serif';
        g.fillStyle = '#ffffff';
        g.textAlign = 'left';
        g.textBaseline = 'middle';
        g.fillText(tag, fx + 3, fy - 18);
        g.restore();
      };
      drawFlag(fl.ax, '#2f7fc1', S1.flags.length > 1 ? `A${fl.n}` : 'A');
      drawFlag(fl.bx, '#e0603a', S1.flags.length > 1 ? `B${fl.n}` : 'B');
    }

    const ballY = groundY - rPx;
    for (const ball of [S1.a, S1.b]) {
      if (ball.v > 0.6) {
        const bx = toX(ball.x);
        const len = Math.min(72, ball.v * 11);
        g.save();
        g.strokeStyle = 'rgba(47,127,193,0.45)';
        g.lineWidth = 2.5;
        g.lineCap = 'round';
        for (let j = -1; j <= 1; j++) {
          const ly = ballY + j * rPx * 0.55;
          g.beginPath();
          g.moveTo(bx - rPx - 4, ly);
          g.lineTo(bx - rPx - 4 - len * (j === 0 ? 1 : 0.65), ly);
          g.stroke();
        }
        g.restore();
      }
    }

    const kidInfo = drawKid(geom);
    drawSoccerBall(toX(S1.a.x), ballY, rPx, S1.a.rot, false);
    drawSoccerBall(toX(S1.b.x), ballY, rPx, S1.b.rot, true);

    const barW = Math.min(118, Math.max(96, cssW * 0.22));
    const minAxBar = Math.min(cssW - barW * 2 - 12, kidInfo.hipX + kidInfo.u * 1.05);
    let axBar = Math.max(minAxBar, Math.min(cssW - barW * 2 - 12, toX(S1.a.x) - barW / 2));
    let bxBar = Math.max(axBar + barW + 6, Math.min(cssW - barW - 6, toX(S1.b.x) - barW / 2));
    const barY = Math.max(10, ballY - rPx - 56);
    const keepResult = phase === 'result' && S1.collided;
    const aBarVal = keepResult ? S1.postImpactA : S1.a.energy;
    const bBarVal = keepResult ? S1.postImpactB : S1.b.energy;
    drawEnergyBar(axBar, barY, barW, 'A 運動能量', aBarVal, '#2f7fc1', false, keepResult);
    drawEnergyBar(bxBar, barY, barW, 'B 運動能量', bBarVal, '#2f7fc1', false, keepResult);

    if (replaying) {
      rRect(cssW - 92, 10, 82, 28, 14);
      g.fillStyle = 'rgba(31,85,92,0.88)';
      g.fill();
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('慢動作', cssW - 51, 24);
    }

    drawFx();
  }

  function renderCradle() {
    const geom = ncGeom();
    const { dPx, rPx, cx, Lpx, pivotY, deskY, pivots, ballPos, narrow } = geom;

    const wall = g.createLinearGradient(0, 0, 0, deskY);
    wall.addColorStop(0, '#f7f0e4');
    wall.addColorStop(1, '#ece0cc');
    g.fillStyle = wall;
    g.fillRect(0, 0, cssW, deskY);

    g.save();
    g.globalAlpha = 0.32;
    const shX = 14, shW = Math.min(125, cssW * 0.22), shY = 34;
    g.fillStyle = '#b48a62';
    g.fillRect(shX, shY, shW, deskY - shY);
    const bookColors = ['#5b8a8a', '#c98a5b', '#7b9b6d', '#b86b6b', '#6d7fa3', '#d4aa5b'];
    for (let row = 0; row < 3; row++) {
      const ry = shY + 12 + row * 56;
      if (ry + 44 > deskY) break;
      g.fillStyle = '#f2e7d5';
      g.fillRect(shX + 7, ry, shW - 14, 44);
      let bx = shX + 10;
      for (let b = 0; bx < shX + shW - 22; b++) {
        const bw = 9 + ((b * 7 + row * 3) % 7);
        const bh = 30 + ((b * 5 + row * 4) % 11);
        g.fillStyle = bookColors[(b + row * 2) % bookColors.length];
        g.fillRect(bx, ry + 44 - bh, bw, bh);
        bx += bw + 2;
      }
    }
    g.restore();

    const lampX = cssW - Math.min(54, cssW * 0.11);
    const lampY = Math.max(54, deskY - 145);
    const glowPulse = 0.92 + Math.sin(idleT * 2.1) * 0.08;
    const lampGlow = g.createRadialGradient(lampX - 10, lampY + 26, 8, lampX - 24, lampY + 70, 145 * glowPulse);
    lampGlow.addColorStop(0, 'rgba(255, 226, 150, 0.36)');
    lampGlow.addColorStop(1, 'rgba(255, 226, 150, 0)');
    g.fillStyle = lampGlow;
    g.fillRect(cssW * 0.45, 0, cssW * 0.55, deskY);

    g.save();
    g.globalAlpha = 0.38;
    g.strokeStyle = '#756658';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(lampX + 12, deskY);
    g.lineTo(lampX + 16, lampY + 10);
    g.lineTo(lampX - 6, lampY + 4);
    g.stroke();
    g.fillStyle = '#c49356';
    g.beginPath();
    g.moveTo(lampX - 22, lampY + 20);
    g.lineTo(lampX - 10, lampY);
    g.lineTo(lampX + 6, lampY + 12);
    g.closePath();
    g.fill();
    g.restore();

    const desk = g.createLinearGradient(0, deskY, 0, cssH);
    desk.addColorStop(0, '#d7a26c');
    desk.addColorStop(0.22, '#c58a51');
    desk.addColorStop(1, '#a66b38');
    g.fillStyle = desk;
    g.fillRect(0, deskY, cssW, cssH - deskY);
    g.fillStyle = 'rgba(255,235,205,0.35)';
    g.fillRect(0, deskY, cssW, 3);
    g.strokeStyle = 'rgba(110,60,20,0.14)';
    g.lineWidth = 1.5;
    for (let gy = deskY + 14; gy < cssH; gy += 15) {
      g.beginPath();
      g.moveTo(0, gy);
      g.bezierCurveTo(cssW * 0.33, gy + 3, cssW * 0.66, gy - 3, cssW, gy + 1);
      g.stroke();
    }

    const spanHalf = Math.min(cssW * 0.46, 2.5 * dPx + Lpx * 0.62);
    const frameL = cx - spanHalf;
    const frameR = cx + spanHalf;
    const baseY = deskY - 6;
    const baseH = 20;

    g.fillStyle = 'rgba(65,35,12,0.28)';
    rRect(frameL - 6, baseY + baseH - 4, (frameR - frameL) + 12, 10, 5);
    g.fill();

    g.save();
    g.strokeStyle = '#8b99a3';
    g.lineWidth = 5;
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(frameL + 10, baseY);
    g.lineTo(frameL + 16, pivotY - 4);
    g.lineTo(frameR - 16, pivotY - 4);
    g.lineTo(frameR - 10, baseY);
    g.stroke();
    g.restore();

    const baseG = g.createLinearGradient(0, baseY, 0, baseY + baseH);
    baseG.addColorStop(0, '#5a3d2b');
    baseG.addColorStop(0.45, '#3f281b');
    baseG.addColorStop(1, '#26170f');
    rRect(frameL - 4, baseY, (frameR - frameL) + 8, baseH, 6);
    g.fillStyle = baseG;
    g.fill();
    g.strokeStyle = 'rgba(255,220,185,0.25)';
    g.lineWidth = 1.2;
    g.stroke();

    g.strokeStyle = 'rgba(70,85,95,0.45)';
    g.lineWidth = 1.2;
    for (let i = 0; i < NC.N; i++) {
      const p = ballPos(i);
      g.beginPath();
      g.moveTo(pivots[i], pivotY - 4);
      g.lineTo(p.x, p.y - rPx + 2);
      g.stroke();
    }

    for (let i = 0; i < NC.N; i++) {
      const p = ballPos(i);
      const liftRatio = Math.max(0, 1 - Math.abs(NC.theta[i]) * 1.4);

      g.fillStyle = `rgba(210,225,235,${(0.24 * liftRatio).toFixed(3)})`;
      g.beginPath();
      g.ellipse(p.x, baseY + 5, rPx * 0.72, 3.8, 0, 0, Math.PI * 2);
      g.fill();

      if (Math.abs(NC.omega[i]) > 1.2) {
        g.save();
        g.strokeStyle = 'rgba(47,127,193,0.35)';
        g.lineWidth = 2.5;
        const a0 = Math.PI / 2 - NC.theta[i];
        const da = Math.max(-0.26, Math.min(0.26, NC.omega[i] * 0.045));
        g.beginPath();
        g.arc(pivots[i], pivotY, Lpx, a0, a0 + da, da < 0);
        g.stroke();
        g.restore();
      }

      g.strokeStyle = '#7a8a96';
      g.lineWidth = 1.6;
      g.beginPath();
      g.arc(p.x, p.y - rPx, 2.5, 0, Math.PI * 2);
      g.stroke();

      const bg = g.createRadialGradient(p.x - rPx * 0.34, p.y - rPx * 0.36, rPx * 0.06, p.x, p.y, rPx);
      bg.addColorStop(0, '#ffffff');
      bg.addColorStop(0.22, '#e2ebf2');
      bg.addColorStop(0.58, '#8596a3');
      bg.addColorStop(0.86, '#404f5b');
      bg.addColorStop(1, '#7c6a58');
      g.fillStyle = bg;
      g.beginPath();
      g.arc(p.x, p.y, rPx, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = 'rgba(255,255,255,0.85)';
      g.beginPath();
      g.ellipse(p.x - rPx * 0.33, p.y - rPx * 0.35, rPx * 0.24, rPx * 0.14, -0.55, 0, Math.PI * 2);
      g.fill();

      g.strokeStyle = 'rgba(30,42,50,0.4)';
      g.lineWidth = 1.1;
      g.beginPath();
      g.arc(p.x, p.y, rPx, 0, Math.PI * 2);
      g.stroke();
    }

    g.strokeStyle = 'rgba(45,60,72,0.72)';
    g.lineWidth = 1.4;
    for (let i = 0; i < NC.N; i++) {
      const p = ballPos(i);
      g.beginPath();
      g.moveTo(pivots[i], pivotY + 2);
      g.lineTo(p.x, p.y - rPx + 1);
      g.stroke();
    }

    const metalG = g.createLinearGradient(frameL, pivotY, frameR, baseY);
    metalG.addColorStop(0, '#d8e3ea');
    metalG.addColorStop(0.35, '#ffffff');
    metalG.addColorStop(0.7, '#99aab6');
    metalG.addColorStop(1, '#586975');
    g.strokeStyle = metalG;
    g.lineWidth = 6;
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(frameL, baseY);
    g.lineTo(frameL + 8, pivotY + 2);
    g.lineTo(frameR - 8, pivotY + 2);
    g.lineTo(frameR, baseY);
    g.stroke();
    g.strokeStyle = 'rgba(40,55,65,0.35)';
    g.lineWidth = 1;
    g.stroke();

    if ((step === 2 || step === 3) && phase === 'ready' && !NC.dragging && !NC.active && Math.abs(NC.theta[0]) < 0.05) {
      const targetIdx = step === 3 ? 1 : 0;
      const p = ballPos(targetIdx);
      const pulse = Math.sin(idleT * 4) * 3;
      g.save();
      g.strokeStyle = '#2f7fc1';
      g.lineWidth = 2.5;
      g.setLineDash([5, 4]);
      for (let k = 0; k <= targetIdx; k++) {
        const bp = ballPos(k);
        g.beginPath();
        g.arc(bp.x, bp.y, rPx + 4 + pulse * 0.3, 0, Math.PI * 2);
        g.stroke();
      }
      g.setLineDash([]);
      const ax = p.x - rPx - 8;
      const ay = p.y - 6;
      g.beginPath();
      g.moveTo(ax, ay);
      g.quadraticCurveTo(ax - 24, ay - 6, ax - 32 - pulse, ay - 26 - pulse);
      g.stroke();
      g.fillStyle = '#2f7fc1';
      g.beginPath();
      g.moveTo(ax - 35 - pulse, ay - 31 - pulse);
      g.lineTo(ax - 25 - pulse, ay - 26 - pulse);
      g.lineTo(ax - 34 - pulse, ay - 19 - pulse);
      g.closePath();
      g.fill();

      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'right';
      g.fillStyle = '#1f555c';
      g.fillText(step === 3 ? '拉起兩顆' : '往左上拉', Math.max(76, ax - 8), ay - 36);
      g.restore();
    }

    if (step === 2) {
      const txt = '這叫牛頓擺：一排掛著的鋼球。';
      g.save();
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      const tw = g.measureText(txt).width + 20;
      rRect(10, 10, tw, 28, 10);
      g.fillStyle = 'rgba(255,255,255,0.88)';
      g.fill();
      g.strokeStyle = '#d7e6e8';
      g.lineWidth = 1.2;
      g.stroke();
      g.fillStyle = '#1f3436';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText(txt, 20, 24);
      g.restore();
    }

    if (step === 4) {
      const bw = narrow ? Math.floor((cssW - 32) / 3) : 148;
      // Three bars share a narrow screen, so the motion label is shortened there.
      drawEnergyBar(10, 10, bw, narrow ? '運動' : '運動的能量', NC.motionEnergy, '#2f7fc1', false);
      drawEnergyBar(cssW - 2 * bw - 16, 10, bw, '聲音', NC.soundLevel, '#8a5cc2', true);
      drawEnergyBar(cssW - bw - 10, 10, bw, '熱', NC.heatLevel, '#e0603a', 'heat');
    }

    if (replaying || (step === 4 && phase === 'running')) {
      const label = replaying ? '慢動作' : '加速觀察中';
      const w = replaying ? 76 : 104;
      const bx = step === 4 ? (cssW - w) / 2 : cssW - w - 10;
      const by = step === 4 ? (narrow ? 54 : 12) : 10;
      rRect(bx, by, w, 26, 13);
      g.fillStyle = 'rgba(31,85,92,0.88)';
      g.fill();
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(label, bx + w / 2, by + 13);
    }

    drawFx();
  }

  function render() {
    g.save();
    g.clearRect(0, 0, cssW, cssH);
    if (shakeT > 0 && !reducedMotion) {
      const m = shakeMag * (shakeT / 0.18);
      g.translate((Math.random() - 0.5) * 2 * m, (Math.random() - 0.5) * 2 * m);
    }
    if (step === 1) renderSoccer();
    else renderCradle();
    g.restore();
  }

  function getLocalPt(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function pulseGuessPrompt() {
    guessesEl.querySelectorAll('.guess-btn').forEach(b => {
      b.classList.remove('guess-pulse');
      void b.offsetWidth;
      b.classList.add('guess-pulse');
    });
  }

  canvas.addEventListener('pointerdown', e => {
    posterMode = false;
    canvas.focus({ preventScroll: true });
    if (phase === 'guess') {
      pulseGuessPrompt();
      return;
    }
    const pt = getLocalPt(e);
    if (step === 1) {
      const geom = s1Geom();
      const footZoneX = geom.toX(S1.ax0) + geom.rPx * 1.4;
      if (pt.x <= footZoneX) {
        replaying = false;
        timeScale = 1;
        resetS1Balls();
        phase = 'ready';
        S1.footState = 'pull';
        S1.dragId = e.pointerId;
        try { canvas.setPointerCapture(e.pointerId); } catch {}
        updateUI();
      }
    } else if (step === 2 || step === 3 || step === 4) {
      const geom = ncGeom();
      let hitIdx = -1, bestD = geom.rPx * 2.1;
      for (let i = 0; i < NC.N; i++) {
        const bp = geom.ballPos(i);
        const d = Math.hypot(pt.x - bp.x, pt.y - bp.y);
        if (d < bestD) { bestD = d; hitIdx = i; }
      }
      if (hitIdx === 0 || hitIdx === 1) {
        replaying = false;
        timeScale = 1;
        const liftN = step === 3 ? 2 : (hitIdx === 1 && step === 2 ? 1 : hitIdx + 1);
        resetCradle(step === 4 ? 1 : liftN, false);
        NC.dragging = true;
        NC.dragId = e.pointerId;
        phase = 'ready';
        try { canvas.setPointerCapture(e.pointerId); } catch {}
        updateCradleDrag(pt);
        updateUI();
      }
    }
  }, { signal: sig });

  function updateCradleDrag(pt) {
    const geom = ncGeom();
    const refIdx = NC.liftedCount - 1;
    const dx = pt.x - geom.pivots[refIdx];
    const dy = Math.max(12, pt.y - geom.pivotY);
    let ang = Math.atan2(dx, dy);
    ang = Math.max(-NC.maxAng, Math.min(-0.08, ang));
    for (let i = 0; i < NC.N; i++) {
      NC.theta[i] = i < NC.liftedCount ? ang : 0;
      NC.omega[i] = 0;
    }
    NC.pullAngle = ang;
    NC.motionEnergy = Math.min(1, Math.pow(Math.abs(ang) / 0.66, 1.3));
  }

  canvas.addEventListener('pointermove', e => {
    const pt = getLocalPt(e);
    if (step === 1 && S1.footState === 'pull' && S1.dragId === e.pointerId) {
      const geom = s1Geom();
      const baseX = geom.toX(S1.ax0) - geom.rPx * 0.8;
      const pullPx = Math.max(0, Math.min(110, baseX - pt.x));
      S1.pullAmt = pullPx / 110;
      S1.footAngle = -(0.12 + S1.pullAmt * 0.82);
      S1.pendingSpeed = 3.2 + S1.pullAmt * 3.8;
    } else if (step >= 2 && NC.dragging && NC.dragId === e.pointerId) {
      updateCradleDrag(pt);
    }
  }, { signal: sig });

  function endDrag(e) {
    if (step === 1 && S1.footState === 'pull' && S1.dragId === e.pointerId) {
      S1.dragId = null;
      if (S1.pullAmt > 0.08) {
        S1.lastSpeed = S1.pendingSpeed;
        S1.footState = 'swing';
        S1.footVel = 6.5 + S1.pullAmt * 4.5;
        phase = 'running';
        updateUI();
      } else {
        S1.footState = 'idle';
        S1.footAngle = 0;
      }
    } else if (step >= 2 && NC.dragging && NC.dragId === e.pointerId) {
      NC.dragging = false;
      NC.dragId = null;
      if (Math.abs(NC.theta[0]) > 0.14) {
        releaseCradle(NC.liftedCount, NC.theta[0], false);
      } else {
        resetCradle(NC.liftedCount, step === 4);
      }
    }
  }
  canvas.addEventListener('pointerup', endDrag, { signal: sig });
  canvas.addEventListener('pointercancel', endDrag, { signal: sig });

  canvas.addEventListener('keydown', e => {
    if (!['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.code)) return;
    e.preventDefault();
    posterMode = false;
    if (step === 1) {
      if (e.code === 'Space') startKick(5, false);
    } else if (step === 2 || step === 3) {
      if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
        const cnt = e.code === 'ArrowLeft' ? 1 : 2;
        resetCradle(cnt, false);
        for (let i = 0; i < cnt; i++) NC.theta[i] = NC.pullAngle;
        phase = 'ready';
        updateUI();
      } else if (e.code === 'ArrowUp' || e.code === 'ArrowDown') {
        const delta = e.code === 'ArrowUp' ? -0.1 : 0.1;
        NC.pullAngle = Math.max(-NC.maxAng, Math.min(-0.22, NC.pullAngle + delta));
        resetCradle(NC.liftedCount, false);
        for (let i = 0; i < NC.liftedCount; i++) NC.theta[i] = NC.pullAngle;
        phase = 'ready';
        updateUI();
      } else if (e.code === 'Space') {
        releaseCradle(NC.liftedCount, NC.pullAngle, false);
      }
    } else if (step === 4) {
      if (e.code === 'Space') releaseCradle(1, -0.66, false);
    }
  }, { signal: sig });

  stepBtns.forEach(b => b.addEventListener('click', () => {
    posterMode = false;
    setStep(Number(b.dataset.step));
  }, { signal: sig }));
  prevBtn.addEventListener('click', () => { posterMode = false; setStep(step - 1); }, { signal: sig });
  nextBtn.addEventListener('click', () => { posterMode = false; setStep(step + 1); }, { signal: sig });
  demoBtn.addEventListener('click', runDemo, { signal: sig });
  slowBtn.addEventListener('click', runSlowMo, { signal: sig });
  retryBtn.addEventListener('click', retryStep, { signal: sig });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio?.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteIcon();
    }
  }, { signal: sig });

  function setupPoster() {
    step = 1;
    guesses[1] = 'roll';
    phase = 'running';
    S1.a = { x: S1.bx0 - 2 * S1.r, v: 0.48, rot: 3.1, energy: 0.12, stopped: false };
    S1.b = { x: S1.bx0 + 0.16, v: 4.3, rot: 0.5, energy: 0.86, stopped: false };
    S1.footAngle = 0.25;
    S1.footState = 'done';
    S1.kicked = true;
    S1.collided = true;
    S1.postImpactA = 0.12;
    S1.postImpactB = 0.86;
    resize();
    const geom = s1Geom();
    const ballY = geom.groundY - geom.rPx;
    const cx = geom.toX(S1.a.x + S1.r);
    energyFlows = [{ x1: geom.toX(S1.a.x), y1: ballY, x2: geom.toX(S1.b.x + 0.9), y2: ballY, color: '#2f7fc1', count: 9, t: 0.2, dur: 0.45 }];
    pops = [{ x: cx, y: ballY - geom.rPx * 1.35, text: '碰！', size: 30, color: '#e0603a', t: 0.16, dur: 0.7 }];
    soundWaves = [{ x: cx, y: ballY, r: 10, maxR: 78, t: 0.22, dur: 0.72 }];
    particles = [
      { x: cx - 8, y: ballY + 8, vx: 0, vy: 0, r: 3.5, color: '#d9b978', life: 0.5, maxLife: 0.75 },
      { x: cx + 10, y: ballY + 4, vx: 0, vy: 0, r: 3, color: '#62b03a', life: 0.5, maxLife: 0.75 },
      { x: cx + 4, y: ballY - 12, vx: 0, vy: 0, r: 2.8, color: '#d9b978', life: 0.5, maxLife: 0.75 }
    ];
    flashX = cx; flashY = ballY; flashA = 0.65;
    updateUI();
    render();
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas.parentElement);

  ctx.onTick(dt => {
    const dtSec = Math.min((dt || 16.67) / 1000, 0.05);
    if (!posterMode) {
      idleT += dtSec;
      if (step === 1) stepSoccer(dtSec * timeScale);
      else stepCradle(dtSec);
      stepFx(dtSec);
    }
    render();
  });

  function reset() {
    posterMode = false;
    guesses = { 1: null, 2: null, 3: null };
    S1.flags = [];
    S1.tryCount = 0;
    setStep(1);
  }

  function destroy() {
    ro.disconnect();
    clearFx();
    if (window.__labs?.transfer) delete window.__labs.transfer;
  }

  function getState() {
    return {
      step,
      phase,
      ballAState: {
        x: Number(S1.a.x.toFixed(3)),
        v: Number(S1.a.v.toFixed(3)),
        energy: Number(S1.a.energy.toFixed(3)),
        stopped: S1.a.stopped
      },
      ballBState: {
        x: Number(S1.b.x.toFixed(3)),
        v: Number(S1.b.v.toFixed(3)),
        energy: Number(S1.b.energy.toFixed(3)),
        stopped: S1.b.stopped
      },
      cradle: {
        angles: NC.theta.map(a => Number(a.toFixed(4))),
        liftedCount: NC.liftedCount
      },
      outCount: NC.outCount,
      soundLevel: Number(NC.soundLevel.toFixed(3)),
      heatLevel: Number(NC.heatLevel.toFixed(3))
    };
  }

  function setParam(key, value) {
    if (key === 'kickSpeed') S1.pendingSpeed = Math.max(2.6, Math.min(7, Number(value) || 5));
    else if (key === 'liftedCount') {
      NC.liftedCount = Math.max(1, Math.min(2, Number(value) || 1));
      if (step >= 2 && !NC.active) {
        resetCradle(NC.liftedCount, false);
        for (let i = 0; i < NC.liftedCount; i++) NC.theta[i] = NC.pullAngle;
      }
    } else if (key === 'pullAngle') {
      let a = Number(value);
      if (Math.abs(a) > 1.6) a = (a * Math.PI) / 180;
      NC.pullAngle = Math.max(-NC.maxAng, Math.min(-0.15, -Math.abs(a)));
    } else if (key === 'timeScale') {
      timeScale = Math.max(0.25, Math.min(8, Number(value) || 1));
    } else if (key === 'guess') {
      guesses[step] = String(value);
      if (phase === 'guess') phase = 'ready';
      updateUI();
    }
  }

  (window.__labs ||= {}).transfer = {
    setStep,
    setParam,
    run: runDemo,
    state: getState
  };

  updateMuteIcon();
  if (posterMode) setupPoster();
  else setStep(1);

  return { reset, destroy };
}
