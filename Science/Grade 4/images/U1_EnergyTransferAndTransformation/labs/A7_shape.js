export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--motion:#2f7fc1;--sound:#8a5cc2;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden;line-height:1.5}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab button{font-family:inherit;cursor:pointer;border-radius:11px;min-height:44px;font-size:15px;font-weight:700;border:1px solid var(--border);background:var(--card);color:var(--ink);padding:8px 14px;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:background .15s,border-color .15s,transform .1s}.lab button:hover:not(:disabled){border-color:var(--primary)}.lab button:active:not(:disabled){transform:scale(0.98)}.lab button:disabled{opacity:0.45;cursor:not-allowed}.lab button:focus-visible,.lab canvas:focus-visible{outline:3px solid var(--motion);outline-offset:2px}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.step-bar{display:flex;flex-wrap:wrap;gap:6px;flex:1}.lab .step-btn{min-height:44px;padding:6px 11px;font-size:14px;background:var(--card);color:var(--muted);flex:1 1 auto}.step-btn .lbl-short{display:none}.lab .step-btn.active{background:var(--primary);color:#ffffff;border-color:var(--primary)}.step-btn.done:not(.active)::after{content:\"✓\";font-size:12px;color:var(--primary)}.mute-btn{min-width:44px;padding:6px 10px;font-size:18px;flex:0 0 auto}.lab.narrow .lab-top{gap:4px;flex-wrap:nowrap}.lab.narrow .step-bar{gap:4px;flex-wrap:nowrap;min-width:0}.lab.narrow .step-btn{padding:4px 3px;font-size:13px;white-space:nowrap;min-width:0;flex:1 1 auto}.lab.narrow .step-btn .lbl-full{display:none}.lab.narrow .step-btn .lbl-short{display:inline}.lab.narrow .step-btn.done:not(.active)::after{display:none}.lab.narrow .mute-btn{min-width:44px;width:44px;padding:4px}.stage-wrap{position:relative;width:100%;background:var(--card);border:1.5px solid var(--border);border-radius:var(--radius);overflow:hidden;margin-bottom:10px}.stage-wrap canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none}.bottom{display:grid;grid-template-columns:1.15fr 1fr;gap:10px;align-items:start}.lab.narrow .bottom{grid-template-columns:1fr}.panel{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;gap:6px}.phase-tag{display:inline-flex;align-items:center;align-self:flex-start;padding:2px 10px;border-radius:999px;font-size:13px;font-weight:700;background:var(--primary-soft);color:var(--primary)}.phase-tag.result{background:#fdece6;color:#9c4227}.msg-main{margin:0;font-size:16px;font-weight:700;color:var(--ink)}.msg-sub{margin:0;font-size:15px;color:var(--ink)}.msg-book{margin:2px 0 0;font-size:14px;color:var(--primary);background:var(--primary-soft);border-left:4px solid var(--primary);padding:6px 10px;border-radius:0 8px 8px 0}.guess-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.guess-row:empty{display:none}.lab .opt-btn{flex:1 1 90px;border:1.5px solid var(--border);background:var(--card);color:var(--ink)}.lab .opt-btn.sel{background:var(--primary-soft);border:2px solid var(--primary)}.ctrl{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:8px}.op-group{display:flex;flex-direction:column;gap:6px}.op-group:empty{display:none}.op-label{margin:0;font-size:13px;font-weight:700;color:var(--muted)}.op-row{display:flex;flex-wrap:wrap;gap:8px}.op-row button{flex:1 1 0;min-width:0}.lab .op-btn{background:var(--primary-soft);color:var(--primary);border:1.5px solid var(--primary)}.lab .op-btn:hover:not(:disabled){background:#d3ecef}.lab .op-btn.on,.lab .op-btn.on:hover:not(:disabled){background:var(--primary);color:#ffffff;border-color:var(--primary)}.util-row{display:flex;flex-wrap:wrap;gap:8px}.util-row button{flex:1 1 auto}.util-row:not(:has(button:not(.hidden))){display:none}.nav-row{display:flex;gap:8px}.nav-row button{flex:1 1 0;min-width:0}.lab .nav-prev{background:var(--card);color:var(--primary);border:1px solid var(--border)}.lab .nav-next{background:var(--primary);color:#ffffff;border:1px solid var(--primary)}.lab .nav-next:hover:not(:disabled){background:#17444a}.hidden{display:none !important}";
export const html = "<div class=\"lab\" tabindex=\"-1\"><div class=\"lab-top\"><div class=\"step-bar\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"step-btn\" data-step=\"1\"><span class=\"lbl-full\">① 黏土球砸牆</span><span class=\"lbl-short\">① 黏土</span></button><button type=\"button\" class=\"step-btn\" data-step=\"2\"><span class=\"lbl-full\">② 雞蛋與保齡球</span><span class=\"lbl-short\">② 雞蛋</span></button><button type=\"button\" class=\"step-btn\" data-step=\"3\"><span class=\"lbl-full\">③ 丟水氣球</span><span class=\"lbl-short\">③ 水氣球</span></button><button type=\"button\" class=\"step-btn\" data-step=\"4\"><span class=\"lbl-full\">④ 月球隕石坑</span><span class=\"lbl-short\">④ 隕石坑</span></button></div><button type=\"button\" class=\"mute-btn\" data-mute aria-label=\"切換聲音\">🔊</button></div><div class=\"stage-wrap\"><canvas tabindex=\"0\" aria-label=\"碰撞改變形狀互動場景\"></canvas></div><div class=\"bottom\"><div class=\"panel\" aria-live=\"polite\"><span class=\"phase-tag\" data-phase-tag>先猜一猜</span><p class=\"msg-main\" data-msg-main></p><div class=\"guess-row\" data-guess></div><p class=\"msg-sub hidden\" data-msg-sub></p><p class=\"msg-book hidden\" data-msg-book></p></div><div class=\"ctrl\"><div class=\"op-group\" data-actions></div><div class=\"util-row\"><button type=\"button\" data-retry>↺ 再試一次</button><button type=\"button\" data-slow class=\"hidden\">🐢 慢動作再看一次</button></div><div class=\"nav-row\"><button type=\"button\" data-prev class=\"nav-prev\">← 上一步</button><button type=\"button\" data-next class=\"nav-next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const stageWrap = root.querySelector('.stage-wrap');
  const canvas = root.querySelector('canvas');
  const g = canvas.getContext('2d');
  const stepBtns = [...root.querySelectorAll('.step-btn')];
  const muteBtn = root.querySelector('[data-mute]');
  const phaseTag = root.querySelector('[data-phase-tag]');
  const msgMain = root.querySelector('[data-msg-main]');
  const msgSub = root.querySelector('[data-msg-sub]');
  const msgBook = root.querySelector('[data-msg-book]');
  const actionsEl = root.querySelector('[data-actions]');
  const guessEl = root.querySelector('[data-guess]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const retryBtn = root.querySelector('[data-retry]');
  const slowBtn = root.querySelector('[data-slow]');

  const sig = ctx && ctx.signal ? { signal: ctx.signal } : {};
  const reducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isPoster = !!(ctx && ctx.shot === 'poster');

  const STEP_META = {
    1: {
      q: '用力丟和輕輕丟，哪一次黏土會變得比較扁？',
      opts: ['輕輕丟', '用力丟', '一樣扁'],
      ans: '用力丟',
      hint: '抓住黏土球往磚牆甩出去，或按「輕輕丟」「用力丟」！',
      res: '丟得愈快，黏土變得愈扁！牆壁沒有動，黏土的形狀改變了。',
      book: '課本說：黏土球的運動停止了，黏土的形狀變得像鬆餅一樣扁平！'
    },
    2: {
      q: '雞蛋和保齡球從桌上掉下來，誰的形狀會改變？',
      opts: ['雞蛋', '保齡球', '兩個都會'],
      ans: '雞蛋',
      hint: '把雞蛋和保齡球從桌邊推下去，或按「推下雞蛋」「推下保齡球」！',
      res: '雞蛋破了，保齡球還是圓圓的。很硬的東西碰撞後，形狀不太會改變。',
      book: '課本說：保齡球非常堅硬，形狀不受影響；掉落的雞蛋卻會破碎四濺。'
    },
    3: {
      q: '水氣球要怎麼丟才不會破？',
      opts: ['輕輕拋', '用力丟'],
      ans: '輕輕拋',
      hint: '抓住水氣球丟給對面的小朋友，或按「輕輕拋」「用力丟」！',
      res: '要輕輕拋，水氣球才不會破！用力丟的水氣球比較快、運動的能量比較多，碰撞比較猛烈，就破了。',
      book: '課本說：贏家知道他們需要輕輕拋出氣球並小心接住。將水氣球扔得更快會產生更猛烈的碰撞。'
    },
    4: {
      intro: '太空中的岩石撞上月球，會撞出隕石坑。',
      q: '一樣大、一樣快，誰撞出來的坑比較大？',
      opts: ['輕的', '重的', '一樣大'],
      ans: '重的',
      hint: '點一顆太空岩石，再按「撞下去」！',
      res: '一樣快的時候，愈重的岩石撞出的坑愈大、愈深！',
      book: '課本說：較重的流星體比以相同速度運行的較輕流星體撞出了更深的隕石坑。'
    }
  };

  const ROCKS = [
    { id: 'light', label: '輕的', mass: 1, col: '#c7ccd1', hi: '#eef2f5', dark: '#8d949b', metal: false },
    { id: 'heavy', label: '重的', mass: 13, col: '#4a5059', hi: '#a3b3c4', dark: '#23272e', metal: true }
  ];

  let W = 640, H = 356, dpr = 1, narrow = false;
  let time = 0;

  let S = makeInitialState();
  function makeInitialState() {
    return {
      step: 1,
      phases: { 1: 'guess', 2: 'guess', 3: 'guess', 4: 'guess' },
      guesses: { 1: null, 2: null, 3: null, 4: null },
      results: [],
      lastImpactSpeed: 0,
      selectedRock: 0,
      moonSilentBanner: 0,
      moonHasHit: false,
      s1: { light: null, hard: null },
      s2: { egg: false, bowling: false, bowlingX: 0, bowlingAngle: 0 },
      s3: { gentle: null, hard: null, catcherState: 'idle', catcherTimer: 0, wobble: 0 },
      s4: { craters: {} },
      active: null,
      lastLaunch: { 1: null, 2: null, 3: null, 4: null },
      slowMo: false,
      particles: [],
      onoma: [],
      flows: [],
      shake: 0,
      flash: 0,
      energyLevel: 0,
      energyShow: 0,
      drag: null,
      demoIdx: { 1: 0, 2: 0, 3: 0, 4: 0 }
    };
  }

  const STARS = Array.from({ length: 42 }, (_, i) => ({
    x: ((i * 73 + 17) % 97) / 97,
    y: ((i * 41 + 11) % 62) / 100,
    r: 0.9 + (i % 3) * 0.65,
    p: i * 1.3
  }));

  let noiseBuf = null;
  function getNoise(ac) {
    if (noiseBuf && noiseBuf.sampleRate === ac.sampleRate) return noiseBuf;
    const len = ac.sampleRate * 0.5;
    const b = ac.createBuffer(1, len, ac.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    noiseBuf = b;
    return b;
  }

  function playSfx(kind, intensity = 0.7) {
    if (S.step === 4) return;
    const audio = ctx && ctx.audio;
    if (!audio || !audio.enabled || !audio.context) return;
    const ac = audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const t = ac.currentTime;
    const vol = Math.max(0.08, Math.min(0.45, 0.14 + intensity * 0.28));
    try {
      if (kind === 'splat') {
        const osc = ac.createOscillator();
        const og = ac.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(170 + intensity * 70, t);
        osc.frequency.exponentialRampToValueAtTime(48, t + 0.14);
        og.gain.setValueAtTime(vol, t);
        og.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        osc.connect(og).connect(ac.destination);
        osc.start(t); osc.stop(t + 0.16);
        const src = ac.createBufferSource();
        src.buffer = getNoise(ac);
        const flt = ac.createBiquadFilter();
        flt.type = 'bandpass'; flt.frequency.value = 650 + intensity * 500; flt.Q.value = 1.4;
        const ng = ac.createGain();
        ng.gain.setValueAtTime(vol * 0.9, t);
        ng.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
        src.connect(flt).connect(ng).connect(ac.destination);
        src.start(t); src.stop(t + 0.12);
      } else if (kind === 'egg') {
        const src = ac.createBufferSource();
        src.buffer = getNoise(ac);
        const hp = ac.createBiquadFilter();
        hp.type = 'highpass'; hp.frequency.value = 1800;
        const ng = ac.createGain();
        ng.gain.setValueAtTime(vol, t);
        ng.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
        src.connect(hp).connect(ng).connect(ac.destination);
        src.start(t); src.stop(t + 0.06);
        const src2 = ac.createBufferSource();
        src2.buffer = getNoise(ac);
        const bp = ac.createBiquadFilter();
        bp.type = 'bandpass'; bp.frequency.value = 520;
        const ng2 = ac.createGain();
        ng2.gain.setValueAtTime(vol * 0.75, t + 0.02);
        ng2.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        src2.connect(bp).connect(ng2).connect(ac.destination);
        src2.start(t + 0.02); src2.stop(t + 0.2);
      } else if (kind === 'bowling' || kind === 'bounce') {
        const osc = ac.createOscillator();
        const og = ac.createGain();
        const dur = kind === 'bowling' ? 0.24 : 0.1;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(kind === 'bowling' ? 115 : 88, t);
        osc.frequency.exponentialRampToValueAtTime(34, t + dur);
        og.gain.setValueAtTime(kind === 'bowling' ? vol * 1.2 : vol * 0.45, t);
        og.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(og).connect(ac.destination);
        osc.start(t); osc.stop(t + dur + 0.02);
      } else if (kind === 'boing') {
        const osc = ac.createOscillator();
        const og = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(210, t);
        osc.frequency.linearRampToValueAtTime(310, t + 0.07);
        osc.frequency.linearRampToValueAtTime(235, t + 0.18);
        og.gain.setValueAtTime(vol * 0.65, t);
        og.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
        osc.connect(og).connect(ac.destination);
        osc.start(t); osc.stop(t + 0.21);
      } else if (kind === 'pop') {
        const osc = ac.createOscillator();
        const og = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(480, t);
        osc.frequency.exponentialRampToValueAtTime(80, t + 0.07);
        og.gain.setValueAtTime(vol * 1.1, t);
        og.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
        osc.connect(og).connect(ac.destination);
        osc.start(t); osc.stop(t + 0.09);
        const src = ac.createBufferSource();
        src.buffer = getNoise(ac);
        const bp = ac.createBiquadFilter();
        bp.type = 'bandpass'; bp.frequency.setValueAtTime(1400, t);
        bp.frequency.exponentialRampToValueAtTime(380, t + 0.28);
        const ng = ac.createGain();
        ng.gain.setValueAtTime(vol * 0.95, t);
        ng.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        src.connect(bp).connect(ng).connect(ac.destination);
        src.start(t); src.stop(t + 0.32);
      } else if (kind === 'whoosh') {
        const src = ac.createBufferSource();
        src.buffer = getNoise(ac);
        const bp = ac.createBiquadFilter();
        bp.type = 'bandpass'; bp.frequency.setValueAtTime(350, t);
        bp.frequency.linearRampToValueAtTime(900 + intensity * 400, t + 0.1);
        const ng = ac.createGain();
        ng.gain.setValueAtTime(0.001, t);
        ng.gain.linearRampToValueAtTime(vol * 0.35, t + 0.04);
        ng.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
        src.connect(bp).connect(ng).connect(ac.destination);
        src.start(t); src.stop(t + 0.14);
      }
    } catch (_) {}
  }

  function syncMuteUI() {
    const en = ctx && ctx.audio ? !!ctx.audio.enabled : true;
    muteBtn.textContent = en ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-pressed', String(!en));
  }

  function spawnParticles(x, y, count, opts) {
    const rm = reducedMotion();
    const n = rm ? Math.min(3, count) : count;
    for (let i = 0; i < n; i++) {
      const ang = (opts.ang0 ?? 0) + (Math.random() - 0.5) * (opts.spread ?? Math.PI * 2);
      const spd = (opts.spdMin ?? 40) + Math.random() * ((opts.spdMax ?? 180) - (opts.spdMin ?? 40));
      S.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: (opts.rMin ?? 2.5) + Math.random() * ((opts.rMax ?? 6) - (opts.rMin ?? 2.5)),
        col: Array.isArray(opts.col) ? opts.col[i % opts.col.length] : opts.col,
        life: 0,
        maxLife: (opts.life ?? 0.55) * (0.75 + Math.random() * 0.5),
        grav: opts.grav ?? 320,
        shape: opts.shape || 'dot',
        rot: Math.random() * 6.28,
        vrot: (Math.random() - 0.5) * 10
      });
    }
  }

  function spawnOnoma(text, x, y, scale = 1, col = '#e05832') {
    if (S.step === 4) return;
    S.onoma.push({ text, x, y, scale, col, life: 0, maxLife: 1.05 });
  }

  function spawnFlow(x0, y0, x1, y1, col = '#2f7fc1', count = 8) {
    for (let i = 0; i < count; i++) {
      S.flows.push({
        x0, y0, x1, y1, col,
        t: -i * 0.055,
        dur: 0.48
      });
    }
  }

  function triggerShake(amt) {
    if (!reducedMotion()) {
      S.shake = Math.max(S.shake, amt);
      S.flash = Math.max(S.flash, Math.min(0.35, amt * 0.03));
    }
  }

  function L() {
    const s1WallX = W * 0.67;
    const s1Hand = { x: W * 0.16, y: H * 0.60 };
    const s1Slots = {
      light: { x: W * 0.755, y: H * 0.46 },
      hard:  { x: W * 0.875, y: H * 0.53 }
    };
    const s2TableR = W * 0.34;
    const s2TableY = H * 0.44;
    const s2FloorY = H * 0.80;
    const s2EggStart = { x: W * 0.275, y: s2TableY - 16 };
    const s2BowlStart = { x: W * 0.15, y: s2TableY - 22 };
    const s2EggLand = { x: W * 0.53, y: s2FloorY + 2 };
    const s2BowlLand = { x: W * 0.77, y: s2FloorY - 18 };
    const s3Hand = { x: W * 0.15, y: H * 0.60 };
    const s3GroundY = H * 0.84;
    const s3CatcherX = W * 0.79;
    const s3Catcher = { x: s3CatcherX, y: s3GroundY, hx: s3CatcherX - 50, hy: s3GroundY - 61 };
    const s4GroundY = H * 0.78;
    const s4RockPos = narrow
      ? [{ x: W * 0.16, y: H * 0.21 }, { x: W * 0.38, y: H * 0.21 }]
      : [{ x: W * 0.14, y: H * 0.21 }, { x: W * 0.32, y: H * 0.21 }];
    const s4CraterX = [W * 0.30, W * 0.68];
    return {
      s1WallX, s1Hand, s1Slots,
      s2TableR, s2TableY, s2FloorY, s2EggStart, s2BowlStart, s2EggLand, s2BowlLand,
      s3Hand, s3GroundY, s3Catcher,
      s4GroundY, s4RockPos, s4CraterX
    };
  }

  function craterWidthPx(rockIdx) {
    const base = Math.min(W * 0.31, 210);
    const maxE03 = Math.pow(ROCKS[ROCKS.length - 1].mass, 0.3);
    return base * (Math.pow(ROCKS[rockIdx].mass, 0.3) / maxE03);
  }

  function launchStep1(speed, isSlow = false, customSlot = null) {
    const v = Math.max(3.2, Math.min(12, speed));
    const mode = customSlot || (v < 6.5 ? 'light' : 'hard');
    const lo = L();
    const target = lo.s1Slots[mode];
    const start = { x: lo.s1Hand.x + 18, y: lo.s1Hand.y - 6 };
    const dur = Math.max(0.24, Math.min(0.68, 2.5 / v));
    if (!isSlow) S.lastLaunch[1] = { speed: v, mode };
    S.slowMo = isSlow;
    S.active = {
      step: 1, mode, speed: v, isSlow,
      x0: start.x, y0: start.y, x1: target.x, y1: target.y,
      x: start.x, y: start.y,
      arc: mode === 'light' ? Math.min(54, H * 0.16) : Math.min(20, H * 0.06),
      t: 0, dur, hit: false, postT: 0, trail: []
    };
    S.energyLevel = Math.min(1, v / 11);
    S.energyShow = 1;
    playSfx('whoosh', v / 12);
    updateUI();
  }

  function launchStep2(item, isSlow = false) {
    const lo = L();
    const isEgg = item === 'egg';
    const start = isEgg ? lo.s2EggStart : { x: lo.s2TableR - 14, y: lo.s2TableY - 22 };
    const land = isEgg ? lo.s2EggLand : lo.s2BowlLand;
    const dropSpeed = Math.sqrt(2 * 9.8 * 0.8);
    if (!isSlow) S.lastLaunch[2] = { item };
    S.slowMo = isSlow;
    S.active = {
      step: 2, item, speed: dropSpeed, isSlow,
      x0: start.x, y0: start.y, x1: land.x, y1: land.y,
      x: start.x, y: start.y,
      t: 0, dur: 0.42, hit: false,
      bounceT: 0, bounceAmp: 0, bouncePhase: 0,
      rot: 0, trail: []
    };
    S.energyLevel = 0.08;
    S.energyShow = 1;
    playSfx('whoosh', 0.35);
    updateUI();
  }

  function launchStep3(speed, isSlow = false) {
    const v = Math.max(2.0, Math.min(12, speed));
    const lo = L();
    const start = { x: lo.s3Hand.x + 18, y: lo.s3Hand.y - 12 };
    const target = { x: lo.s3Catcher.hx, y: lo.s3Catcher.hy - 4 };
    const dur = Math.max(0.28, Math.min(0.82, 2.2 / v + 0.12));
    const arc = v < 3.5 ? Math.min(82, H * 0.25) : (v < 6 ? Math.min(48, H * 0.14) : Math.min(18, H * 0.06));
    if (!isSlow) S.lastLaunch[3] = { speed: v };
    S.slowMo = isSlow;
    S.active = {
      step: 3, speed: v, isSlow,
      x0: start.x, y0: start.y, x1: target.x, y1: target.y,
      x: start.x, y: start.y,
      arc, t: 0, dur, hit: false, stretchT: 0, popped: false, trail: []
    };
    S.energyLevel = Math.min(1, v / 10);
    S.energyShow = 1;
    playSfx('whoosh', v / 11);
    updateUI();
  }

  function launchStep4(rockIdx, isSlow = false) {
    const idx = Math.max(0, Math.min(2, rockIdx));
    S.selectedRock = idx;
    const lo = L();
    const start = lo.s4RockPos[idx];
    const tx = lo.s4CraterX[idx];
    const ty = lo.s4GroundY;
    const dx = tx - start.x, dy = ty - start.y;
    const dist = Math.hypot(dx, dy);
    const speedPx = Math.max(280, W * 0.62);
    const dur = dist / speedPx;
    const speedM = 8.0;
    if (!isSlow) S.lastLaunch[4] = { rockIdx: idx };
    S.slowMo = isSlow;
    S.active = {
      step: 4, rockIdx: idx, speed: speedM, isSlow,
      x0: start.x, y0: start.y, x1: tx, y1: ty,
      x: start.x, y: start.y,
      t: 0, dur, hit: false, trail: []
    };
    S.energyLevel = idx === 0 ? 0.25 : idx === 1 ? 0.56 : 0.96;
    S.energyShow = 1;
    updateUI();
  }

  function recordResult(entry) {
    S.results.push(entry);
    S.lastImpactSpeed = Math.round(entry.speed * 100) / 100;
  }

  function checkStepComplete(step) {
    if (step === 1 && S.s1.light && S.s1.hard) S.phases[1] = 'result';
    if (step === 2 && S.s2.egg && S.s2.bowling) S.phases[2] = 'result';
    if (step === 3 && S.s3.gentle && S.s3.hard) S.phases[3] = 'result';
    if (step === 4 && Object.keys(S.s4.craters).length >= 2) S.phases[4] = 'result';
  }

  function tick(rawDt) {
    const dtSec = Math.min(0.05, (rawDt > 1 ? rawDt / 1000 : rawDt) || 1 / 60);
    time += dtSec;
    if (isPoster) {
      draw();
      return;
    }

    const simDt = S.slowMo ? dtSec * 0.25 : dtSec;
    if (S.shake > 0) S.shake = Math.max(0, S.shake - dtSec * 28);
    if (S.flash > 0) S.flash = Math.max(0, S.flash - dtSec * 1.8);
    if (S.moonSilentBanner > 0) S.moonSilentBanner = Math.max(0, S.moonSilentBanner - dtSec);
    if (S.s3.wobble > 0) S.s3.wobble = Math.max(0, S.s3.wobble - simDt * 1.3);
    if (S.s3.catcherTimer > 0) S.s3.catcherTimer = Math.max(0, S.s3.catcherTimer - dtSec);

    if (!S.active) {
      S.energyShow = Math.max(0, S.energyShow - dtSec * 1.1);
    }

    const a = S.active;
    if (a) {
      if (a.step === 1) {
        if (!a.hit) {
          a.t += simDt;
          const u = Math.min(1, a.t / a.dur);
          a.x = a.x0 + (a.x1 - a.x0) * u;
          a.y = a.y0 + (a.y1 - a.y0) * u - Math.sin(u * Math.PI) * a.arc;
          a.trail.push({ x: a.x, y: a.y });
          if (a.trail.length > 14) a.trail.shift();
          if (u >= 1) {
            a.hit = true;
            const flatness = Math.min(0.85, a.speed / 12);
            const r0 = Math.max(15, Math.min(22, W * 0.032));
            if (!a.isSlow) {
              S.s1[a.mode] = { flatness, speed: a.speed, r0, seed: a.mode === 'hard' ? 7 : 3 };
              recordResult({ step: 1, mode: a.mode, speed: a.speed, flatness: Math.round(flatness * 100) / 100 });
              checkStepComplete(1);
            }
            const big = a.speed >= 6.5;
            playSfx('splat', a.speed / 12);
            triggerShake(big ? 9 : 3.5);
            spawnOnoma('啪嘰！', a.x - 24, a.y - 26, big ? 1.35 : 0.85, '#c95a2b');
            spawnParticles(a.x, a.y, big ? 18 : 8, {
              col: ['#d47442', '#b85a2e', '#e89567'],
              ang0: Math.PI, spread: Math.PI * 1.1,
              spdMin: 40, spdMax: big ? 200 : 95, rMin: 2.5, rMax: big ? 6.5 : 4.2
            });
            spawnFlow(a.x - 68, a.y - 8, a.x, a.y, '#2f7fc1', big ? 10 : 6);
            a.postT = 0;
          }
        } else {
          a.postT += simDt;
          S.energyLevel = Math.max(0, S.energyLevel - simDt * 3.5);
          if (a.postT > 0.35) { S.active = null; S.slowMo = false; updateUI(); }
        }
      } else if (a.step === 2) {
        if (!a.hit) {
          a.t += simDt;
          const u = Math.min(1, a.t / a.dur);
          a.x = a.x0 + (a.x1 - a.x0) * u;
          a.y = a.y0 + (a.y1 - a.y0) * (u * u);
          a.rot += simDt * (a.item === 'egg' ? 5 : 4);
          S.energyLevel = Math.min(0.95, 0.08 + u * (a.item === 'bowling' ? 0.87 : 0.45));
          a.trail.push({ x: a.x, y: a.y });
          if (a.trail.length > 12) a.trail.shift();
          if (u >= 1) {
            a.hit = true;
            if (a.item === 'egg') {
              if (!a.isSlow) {
                S.s2.egg = true;
                recordResult({ step: 2, item: 'egg', speed: a.speed, broke: true });
                checkStepComplete(2);
              }
              playSfx('egg', 0.85);
              triggerShake(4.5);
              spawnOnoma('啪嘰！', a.x, a.y - 36, 1.15, '#d98a16');
              spawnParticles(a.x, a.y, 16, {
                col: ['#fff7e6', '#f4d9a6', '#ffd23f', '#ffffff'],
                ang0: -Math.PI / 2, spread: Math.PI * 0.9,
                spdMin: 50, spdMax: 170, rMin: 2.5, rMax: 5.5, shape: 'shard'
              });
              spawnFlow(a.x, a.y - 68, a.x, a.y, '#2f7fc1', 8);
              a.bounceT = 0;
            } else {
              if (!a.isSlow) {
                S.s2.bowling = true;
                S.s2.bowlingX = a.x1;
                recordResult({ step: 2, item: 'bowling', speed: a.speed, broke: false });
                checkStepComplete(2);
              }
              playSfx('bowling', 1.0);
              triggerShake(10);
              spawnOnoma('咚！', a.x + 12, a.y - 44, 1.35, '#8a5cc2');
              spawnParticles(a.x, a.y + 18, 12, {
                col: ['#d4dce0', '#b8c4c9'],
                ang0: -Math.PI / 2, spread: Math.PI * 0.95,
                spdMin: 35, spdMax: 120, rMin: 2.5, rMax: 5
              });
              spawnFlow(a.x, a.y - 62, a.x, a.y + 12, '#2f7fc1', 9);
              a.bounceT = 0;
              a.bouncePhase = 1;
            }
          }
        } else if (a.item === 'egg') {
          a.bounceT += simDt;
          S.energyLevel = Math.max(0, S.energyLevel - simDt * 3);
          if (a.bounceT > 0.35) { S.active = null; S.slowMo = false; updateUI(); }
        } else {
          a.bounceT += simDt;
          S.energyLevel = Math.max(0, S.energyLevel - simDt * 2.5);
          const bDur = 0.19;
          if (a.bouncePhase === 1) {
            const u = Math.min(1, a.bounceT / bDur);
            a.y = a.y1 - Math.sin(u * Math.PI) * 12;
            a.x = a.x1 + u * 8;
            a.rot += simDt * 1.6;
            if (u >= 1) {
              a.bouncePhase = 2; a.bounceT = 0;
              playSfx('bounce', 0.4);
            }
          } else {
            const u = Math.min(1, a.bounceT / 0.12);
            a.y = a.y1 - Math.sin(u * Math.PI) * 3;
            a.x = a.x1 + 8 + u * 4;
            if (!a.isSlow) S.s2.bowlingX = a.x;
            if (u >= 1) { S.active = null; S.slowMo = false; updateUI(); }
          }
        }
      } else if (a.step === 3) {
        if (!a.hit) {
          a.t += simDt;
          const u = Math.min(1, a.t / a.dur);
          a.x = a.x0 + (a.x1 - a.x0) * u;
          a.y = a.y0 + (a.y1 - a.y0) * u - Math.sin(u * Math.PI) * a.arc;
          a.trail.push({ x: a.x, y: a.y });
          if (a.trail.length > 14) a.trail.shift();
          if (u >= 1) {
            a.hit = true;
            a.stretchT = 0;
            const willBreak = a.speed >= 6;
            if (!willBreak) {
              const bigWobble = a.speed >= 3;
              if (!a.isSlow) {
                S.s3.gentle = { speed: a.speed, bigWobble };
                recordResult({ step: 3, mode: bigWobble ? 'medium' : 'gentle', speed: a.speed, broke: false });
                checkStepComplete(3);
              }
              S.s3.catcherState = 'happy';
              S.s3.wobble = bigWobble ? 1.5 : 1.05;
              playSfx('boing', bigWobble ? 0.65 : 0.35);
              spawnOnoma(bigWobble ? '啵！' : '啵', a.x - 10, a.y - 34, bigWobble ? 1.0 : 0.8, '#2f7fc1');
              spawnFlow(a.x - 58, a.y - 12, a.x, a.y, '#2f7fc1', 6);
            } else {
              spawnFlow(a.x - 66, a.y - 6, a.x, a.y, '#2f7fc1', 10);
            }
          }
        } else {
          a.stretchT += simDt;
          S.energyLevel = Math.max(0, S.energyLevel - simDt * 3);
          const willBreak = a.speed >= 6;
          if (willBreak && !a.popped && a.stretchT >= 0.09) {
            a.popped = true;
            if (!a.isSlow) {
              S.s3.hard = { speed: a.speed };
              recordResult({ step: 3, mode: 'hard', speed: a.speed, broke: true });
              checkStepComplete(3);
            }
            S.s3.catcherState = 'wet';
            S.s3.catcherTimer = 6;
            playSfx('pop', 1.0);
            triggerShake(9.5);
            spawnOnoma('啪！', a.x - 6, a.y - 38, 1.4, '#1b76c2');
            spawnParticles(a.x, a.y, 26, {
              col: ['#5ec2ff', '#2f95e8', '#b8e6ff', '#ffffff'],
              ang0: 0, spread: Math.PI * 2,
              spdMin: 70, spdMax: 250, rMin: 3, rMax: 7, shape: 'drop', life: 0.65
            });
            spawnParticles(a.x, a.y, 6, {
              col: ['#f06278', '#d94862'],
              ang0: 0, spread: Math.PI * 2,
              spdMin: 40, spdMax: 130, rMin: 3, rMax: 5.5, shape: 'shard', life: 0.6
            });
          }
          if (a.stretchT > (willBreak ? 0.42 : 0.35)) {
            S.active = null; S.slowMo = false; updateUI();
          }
        }
      } else if (a.step === 4) {
        if (!a.hit) {
          a.t += simDt;
          const u = Math.min(1, a.t / a.dur);
          a.x = a.x0 + (a.x1 - a.x0) * u;
          a.y = a.y0 + (a.y1 - a.y0) * u;
          a.trail.push({ x: a.x, y: a.y });
          if (a.trail.length > 16) a.trail.shift();
          if (u >= 1) {
            a.hit = true;
            a.postT = 0;
            const rInfo = ROCKS[a.rockIdx];
            const cw = craterWidthPx(a.rockIdx);
            if (!a.isSlow) {
              S.s4.craters[rInfo.id] = { rockIdx: a.rockIdx, rock: rInfo.id, widthRatio: cw / W };
              recordResult({ step: 4, rock: rInfo.id, speed: a.speed, width: Math.round(cw) });
              if (!S.moonHasHit) {
                S.moonHasHit = true;
                S.moonSilentBanner = 5.5;
              }
              checkStepComplete(4);
            }
            triggerShake(a.rockIdx === 2 ? 10 : a.rockIdx === 1 ? 6 : 3);
            const dustN = a.rockIdx === 2 ? 26 : a.rockIdx === 1 ? 16 : 9;
            spawnParticles(a.x, a.y, dustN, {
              col: ['#cfd3d8', '#9ea4ad', '#787e87'],
              ang0: -Math.PI / 2, spread: Math.PI * 0.85,
              spdMin: 45, spdMax: 110 + a.rockIdx * 60,
              rMin: 2.5, rMax: 5 + a.rockIdx * 1.4, grav: 115, life: 0.85
            });
            spawnFlow(a.x - 44, a.y - 44, a.x, a.y + 4, '#2f7fc1', 6 + a.rockIdx * 3);
          }
        } else {
          a.postT += simDt;
          S.energyLevel = Math.max(0, S.energyLevel - simDt * 3);
          if (a.postT > 0.4) { S.active = null; S.slowMo = false; updateUI(); }
        }
      }
    }

    for (let i = S.particles.length - 1; i >= 0; i--) {
      const p = S.particles[i];
      p.life += simDt;
      p.x += p.vx * simDt;
      p.y += p.vy * simDt;
      p.vy += p.grav * simDt;
      p.rot += p.vrot * simDt;
      if (p.life >= p.maxLife) S.particles.splice(i, 1);
    }

    for (let i = S.onoma.length - 1; i >= 0; i--) {
      const o = S.onoma[i];
      o.life += simDt;
      if (o.life >= o.maxLife) S.onoma.splice(i, 1);
    }

    for (let i = S.flows.length - 1; i >= 0; i--) {
      const f = S.flows[i];
      f.t += simDt;
      if (f.t >= f.dur) S.flows.splice(i, 1);
    }

    draw();
  }

  function rr(x, y, w, h, r) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  }

  function drawTag(text, x, y, bg = '#fffdf7', border = '#c5b89c', fg = '#3b3328') {
    g.save();
    g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    const tw = g.measureText(text).width;
    const pw = tw + 16, ph = 24;
    const rx = Math.max(6, Math.min(W - pw - 6, x - pw / 2));
    const ry = Math.max(6, Math.min(H - ph - 6, y - ph / 2));
    g.fillStyle = 'rgba(0,0,0,0.12)';
    rr(rx + 1, ry + 2, pw, ph, 7); g.fill();
    g.fillStyle = bg;
    g.strokeStyle = border;
    g.lineWidth = 1.5;
    rr(rx, ry, pw, ph, 7); g.fill(); g.stroke();
    g.fillStyle = fg;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, rx + pw / 2, ry + ph / 2 + 0.5);
    g.restore();
  }

  function drawHand(x, y, open = false, scale = 1) {
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);
    g.fillStyle = 'rgba(20,40,45,0.14)';
    g.beginPath();
    g.ellipse(2, 24, 24, 9, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#5386a6';
    rr(-42, 4, 24, 20, 6); g.fill();
    const gr = g.createLinearGradient(-22, -16, 22, 20);
    gr.addColorStop(0, '#fbd8be');
    gr.addColorStop(1, '#e4ad88');
    g.fillStyle = gr;
    g.strokeStyle = '#bf8560';
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(-20, 6);
    g.quadraticCurveTo(-20, -14, -4, -14);
    g.quadraticCurveTo(10, -14, 18, open ? -12 : -4);
    g.quadraticCurveTo(24, 4, 16, 16);
    g.quadraticCurveTo(4, 24, -14, 20);
    g.closePath();
    g.fill(); g.stroke();
    g.beginPath();
    g.ellipse(2, -11, 10, 5.5, open ? -0.45 : -0.15, 0, Math.PI * 2);
    g.fill(); g.stroke();
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.ellipse(16 + (open ? 4 : 0), -3 + i * 7.5, 9, 4.2, open ? -0.1 : 0.15, 0, Math.PI * 2);
      g.fill(); g.stroke();
    }
    g.restore();
  }

  function drawFluidSplash(cx, cy, r, lobes, seed, fill, hi, alpha = 1) {
    g.save();
    g.globalAlpha = alpha;
    g.translate(cx, cy);
    g.fillStyle = fill;
    g.beginPath();
    const steps = lobes * 4;
    for (let i = 0; i <= steps; i++) {
      const ang = (i / steps) * Math.PI * 2;
      const wave = Math.sin(ang * lobes + seed) * 0.34 + Math.cos(ang * (lobes + 2) - seed * 1.7) * 0.18;
      const rad = r * (0.76 + wave);
      const px = Math.cos(ang) * rad;
      const py = Math.sin(ang) * rad * 0.62;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.closePath();
    g.fill();
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + seed * 0.7;
      const d = r * (1.12 + (i % 3) * 0.18);
      g.beginPath();
      g.ellipse(Math.cos(ang) * d, Math.sin(ang) * d * 0.65, 3 + (i % 3) * 1.5, 2 + (i % 2), ang, 0, Math.PI * 2);
      g.fill();
    }
    if (hi) {
      g.fillStyle = hi;
      g.beginPath();
      g.ellipse(-r * 0.22, -r * 0.14, r * 0.26, r * 0.11, -0.25, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }

  function drawSpeedLines(trail, speed) {
    if (!trail || trail.length < 3) return;
    g.save();
    const alpha = Math.min(0.7, speed / 14);
    g.strokeStyle = `rgba(47, 127, 193, ${alpha})`;
    g.lineCap = 'round';
    for (let i = 1; i < trail.length; i++) {
      const u = i / trail.length;
      g.lineWidth = Math.max(1.5, u * (2.5 + speed * 0.3));
      g.globalAlpha = u * 0.6;
      g.beginPath();
      g.moveTo(trail[i - 1].x, trail[i - 1].y);
      g.lineTo(trail[i].x, trail[i].y);
      g.stroke();
    }
    g.restore();
  }

  function drawEnergyBar() {
    if (S.energyShow <= 0.02) return;
    g.save();
    g.globalAlpha = Math.min(1, S.energyShow);
    const bw = narrow ? 156 : 196;
    const bh = 36;
    const x = S.step === 4 ? (W - bw) / 2 : (S.step === 2 ? W - bw - 12 : 12);
    const y = 10;
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.strokeStyle = '#b9d6e8';
    g.lineWidth = 1.5;
    rr(x, y, bw, bh, 10); g.fill(); g.stroke();
    g.fillStyle = '#2f7fc1';
    g.beginPath(); g.arc(x + 18, y + bh / 2, 11, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff';
    g.beginPath();
    g.moveTo(x + 14, y + bh / 2 - 4);
    g.lineTo(x + 23, y + bh / 2);
    g.lineTo(x + 14, y + bh / 2 + 4);
    g.closePath(); g.fill();
    g.fillStyle = '#1f3436';
    g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText('運動的能量', x + 34, y + 12);
    const tx = x + 34, ty = y + 22, tw = bw - 44, th = 8;
    g.fillStyle = '#e3eef7';
    rr(tx, ty, tw, th, 4); g.fill();
    const fillW = Math.max(4, tw * Math.min(1, S.energyLevel));
    const gr = g.createLinearGradient(tx, ty, tx + tw, ty);
    gr.addColorStop(0, '#5ba4df');
    gr.addColorStop(1, '#1d68ab');
    g.fillStyle = gr;
    rr(tx, ty, fillW, th, 4); g.fill();
    g.restore();
  }

  function drawClayBall(x, y, r) {
    g.save();
    const gr = g.createRadialGradient(x - r * 0.32, y - r * 0.32, r * 0.12, x, y, r);
    gr.addColorStop(0, '#eda06d');
    gr.addColorStop(0.55, '#cf6f3e');
    gr.addColorStop(1, '#8f401d');
    g.fillStyle = gr;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(255,232,212,0.28)';
    g.lineWidth = 1.4;
    g.beginPath(); g.arc(x - r * 0.15, y - r * 0.15, r * 0.45, 3.6, 5.2); g.stroke();
    g.restore();
  }

  function drawClayPancake(x, y, info) {
    const f = info.flatness;
    const r0 = info.r0 || 18;
    const thick = Math.max(3, r0 * 2 * (1 - f) * 0.52);
    const spreadY = r0 * (1 + f * 0.95);
    const spreadX = spreadY * 0.56;
    g.save();
    g.translate(x, y);
    g.fillStyle = 'rgba(40,18,8,0.28)';
    g.beginPath();
    g.ellipse(4, 5, spreadX * 1.03, spreadY * 1.02, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#994620';
    g.beginPath();
    g.ellipse(-thick * 0.45, 0, spreadX, spreadY, 0, Math.PI * 0.5, Math.PI * 1.5);
    g.lineTo(0, -spreadY);
    g.ellipse(0, 0, spreadX, spreadY, 0, -Math.PI * 0.5, Math.PI * 0.5);
    g.closePath();
    g.fill();
    const gr = g.createRadialGradient(-thick * 0.6 - spreadX * 0.2, -spreadY * 0.25, 2, -thick * 0.5, 0, spreadY * 1.1);
    gr.addColorStop(0, '#f0a372');
    gr.addColorStop(0.55, '#cf6f3e');
    gr.addColorStop(1, '#9f4a22');
    g.fillStyle = gr;
    g.beginPath();
    const n = 20;
    for (let i = 0; i <= n; i++) {
      const ang = (i / n) * Math.PI * 2;
      const wob = 1 + Math.sin(ang * 5 + info.seed) * 0.08 * f + Math.cos(ang * 3 - info.seed) * 0.06;
      const px = -thick * 0.5 + Math.cos(ang) * spreadX * wob;
      const py = Math.sin(ang) * spreadY * wob;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath();
    g.fill();
    g.strokeStyle = 'rgba(255,224,198,0.34)';
    g.lineWidth = 1.2;
    for (let k = 0; k < 3; k++) {
      g.beginPath();
      g.ellipse(-thick * 0.5, 0, spreadX * (0.3 + k * 0.22), spreadY * (0.3 + k * 0.22), 0.1, 0.4 + k, 2.7 + k);
      g.stroke();
    }
    g.restore();
  }

  function drawClaySideCard(wx) {
    if (!S.s1.light && !S.s1.hard) return;
    g.save();
    const cardW = narrow ? Math.min(182, Math.max(152, wx - 26)) : Math.min(196, Math.max(176, wx - 28));
    const cardH = narrow ? 102 : 118;
    const cardX = Math.max(8, wx - 20 - cardW);
    const cardY = (cardX < (narrow ? 174 : 212)) ? 50 : 12;

    g.fillStyle = 'rgba(20,40,45,0.12)';
    rr(cardX + 2, cardY + 3, cardW, cardH, 12); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.96)';
    g.strokeStyle = '#b9d2d6';
    g.lineWidth = 1.5;
    rr(cardX, cardY, cardW, cardH, 12); g.fill(); g.stroke();

    g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.fillStyle = '#1f555c';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('從旁邊看', cardX + cardW / 2, cardY + 14);

    // Subtle column divider
    g.strokeStyle = '#e0ecef';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(cardX + cardW / 2, cardY + 26);
    g.lineTo(cardX + cardW / 2, cardY + cardH - 8);
    g.stroke();

    const colW = cardW / 2;
    const wallTop = cardY + 26;
    const wallBot = cardY + cardH - 25;
    const wallH = wallBot - wallTop;
    const midY = (wallTop + wallBot) / 2;
    const baseR = narrow ? 10 : 12;
    const entries = [
      { info: S.s1.light, label: '輕輕丟' },
      { info: S.s1.hard, label: '用力丟' }
    ];

    entries.forEach((ent, i) => {
      const colLeft = cardX + i * colW;
      const wallX = colLeft + colW - 18;
      const wallW = 10;

      // Mini brick wall strip (side cross-section)
      g.fillStyle = '#cfc7be';
      g.fillRect(wallX, wallTop, wallW, wallH);
      const bCount = 5;
      const bh = wallH / bCount;
      for (let b = 0; b < bCount; b++) {
        g.fillStyle = b % 2 ? '#c25a44' : '#b24d38';
        g.fillRect(wallX + 1, wallTop + b * bh + 1, wallW - 2, bh - 2);
      }
      g.strokeStyle = '#8a3a29';
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(wallX, wallTop);
      g.lineTo(wallX, wallBot);
      g.stroke();

      if (ent.info) {
        const f = ent.info.flatness;
        const thick = Math.max(4.5, baseR * 2 * (1 - f));
        const halfH = Math.min(wallH * 0.47, baseR * (1 + f * 1.25));
        const cg = g.createLinearGradient(wallX - thick, midY, wallX, midY);
        cg.addColorStop(0, '#f0a372');
        cg.addColorStop(0.55, '#cf6f3e');
        cg.addColorStop(1, '#9b4720');
        g.fillStyle = cg;
        g.strokeStyle = '#8a3d1a';
        g.lineWidth = 1.3;
        g.beginPath();
        g.moveTo(wallX, midY - halfH);
        g.bezierCurveTo(
          wallX - thick * 1.33, midY - halfH * 0.8,
          wallX - thick * 1.33, midY + halfH * 0.8,
          wallX, midY + halfH
        );
        g.closePath();
        g.fill();
        g.stroke();
      } else {
        g.save();
        g.strokeStyle = '#c8d8dc';
        g.lineWidth = 1.3;
        g.setLineDash([3, 3]);
        g.beginPath();
        g.arc(wallX, midY, baseR, Math.PI * 0.5, Math.PI * 1.5);
        g.stroke();
        g.restore();
      }

      g.fillStyle = ent.info ? '#1f3436' : '#8da0a3';
      g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(ent.label, colLeft + colW / 2, cardY + cardH - 12);
    });
    g.restore();
  }

  function drawEgg(x, y, rot = 0) {
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    const gr = g.createRadialGradient(-4, -6, 2, 0, 0, 18);
    gr.addColorStop(0, '#ffffff');
    gr.addColorStop(0.55, '#f6e8d2');
    gr.addColorStop(1, '#cfa982');
    g.fillStyle = gr;
    g.strokeStyle = '#c49d78';
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(0, -16);
    g.bezierCurveTo(11, -15, 13, 3, 11, 10);
    g.bezierCurveTo(8, 16, -8, 16, -11, 10);
    g.bezierCurveTo(-13, 3, -11, -15, 0, -16);
    g.fill(); g.stroke();
    g.restore();
  }

  function drawBrokenEgg(x, y) {
    drawFluidSplash(x, y + 4, 38, 6, 1.4, 'rgba(255,253,246,0.92)', 'rgba(255,255,255,0.95)', 1);
    drawFluidSplash(x, y + 4, 34, 6, 1.4, 'rgba(235,226,205,0.28)', null, 1);
    const yg = g.createRadialGradient(x - 4, y - 1, 2, x, y + 2, 13);
    yg.addColorStop(0, '#ffe86e');
    yg.addColorStop(0.6, '#f7b519');
    yg.addColorStop(1, '#d6820a');
    g.fillStyle = yg;
    g.beginPath();
    g.ellipse(x + 2, y + 2, 13, 8.5, 0.08, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.72)';
    g.beginPath();
    g.ellipse(x - 2, y - 1, 4.5, 2.2, -0.25, 0, Math.PI * 2);
    g.fill();
    const shards = [
      { dx: -22, dy: -2, rot: -0.5, s: 1 },
      { dx: 24, dy: -4, rot: 0.7, s: 0.9 },
      { dx: -8, dy: -11, rot: 1.9, s: 0.7 },
      { dx: 15, dy: 11, rot: -1.2, s: 0.65 }
    ];
    for (const sh of shards) {
      g.save();
      g.translate(x + sh.dx, y + sh.dy);
      g.rotate(sh.rot);
      g.scale(sh.s, sh.s);
      g.fillStyle = '#f5e6cf';
      g.strokeStyle = '#c49d78';
      g.lineWidth = 1.2;
      g.beginPath();
      g.moveTo(-10, 4);
      g.quadraticCurveTo(0, -10, 10, 2);
      g.lineTo(4, 6);
      g.lineTo(0, 2);
      g.lineTo(-5, 7);
      g.closePath();
      g.fill(); g.stroke();
      g.restore();
    }
  }

  function drawBowling(x, y, rot = 0) {
    g.save();
    g.translate(x, y);
    const r = 21;
    g.fillStyle = 'rgba(15,30,38,0.22)';
    g.beginPath(); g.ellipse(0, r - 1, r * 0.9, 6, 0, 0, Math.PI * 2); g.fill();
    g.rotate(rot);
    const gr = g.createRadialGradient(-7, -7, 2, 0, 0, r);
    gr.addColorStop(0, '#4e7794');
    gr.addColorStop(0.45, '#1d3c52');
    gr.addColorStop(1, '#0d1e2b');
    g.fillStyle = gr;
    g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.34)';
    g.beginPath(); g.ellipse(-7, -8, 6, 3.5, -0.6, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#071118';
    g.beginPath(); g.arc(5, -5, 2.6, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(10, -1, 2.5, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(4, 2, 2.8, 0, Math.PI * 2); g.fill();
    g.restore();
  }

  function drawWaterBalloon(x, y, sx = 1, sy = 1, r = 17) {
    g.save();
    g.translate(x, y);
    g.scale(sx, sy);
    g.fillStyle = '#d4455d';
    g.beginPath();
    g.moveTo(-3, -r - 4); g.lineTo(3, -r - 4); g.lineTo(0, -r + 1); g.closePath();
    g.fill();
    const gr = g.createRadialGradient(-r * 0.3, -r * 0.25, 2, 0, 2, r * 1.15);
    gr.addColorStop(0, '#ffd4dc');
    gr.addColorStop(0.42, '#f26b82');
    gr.addColorStop(0.85, '#c93855');
    gr.addColorStop(1, '#9c243d');
    g.fillStyle = gr;
    g.beginPath();
    g.ellipse(0, 1, r * 0.95, r * 1.06, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(195,236,255,0.35)';
    g.beginPath();
    g.ellipse(0, 6, r * 0.72, r * 0.45, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.65)';
    g.beginPath();
    g.ellipse(-r * 0.36, -r * 0.3, r * 0.24, r * 0.13, -0.5, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawRock(x, y, idx, r = 18, selected = false) {
    const rk = ROCKS[idx];
    g.save();
    g.translate(x, y);
    if (selected) {
      g.strokeStyle = '#6ec6ff';
      g.lineWidth = 3;
      g.beginPath(); g.arc(0, 0, r + 6 + Math.sin(time * 5) * 1.5, 0, Math.PI * 2); g.stroke();
    }
    const gr = g.createRadialGradient(-r * 0.35, -r * 0.35, 2, 0, 0, r * 1.1);
    gr.addColorStop(0, rk.hi);
    gr.addColorStop(0.55, rk.col);
    gr.addColorStop(1, rk.dark);
    g.fillStyle = gr;
    g.beginPath();
    const pts = 11;
    for (let i = 0; i <= pts; i++) {
      const ang = (i / pts) * Math.PI * 2;
      const rad = r * (0.88 + Math.sin(ang * 3 + idx * 2.1) * 0.1 + Math.cos(ang * 5 + idx) * 0.05);
      const px = Math.cos(ang) * rad, py = Math.sin(ang) * rad;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath();
    g.fill();
    if (rk.metal) {
      g.fillStyle = 'rgba(220,240,255,0.55)';
      g.beginPath(); g.ellipse(-r * 0.3, -r * 0.28, r * 0.26, r * 0.12, -0.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.75)';
      g.beginPath(); g.arc(-r * 0.36, -r * 0.32, 2.2, 0, Math.PI * 2); g.fill();
    } else {
      g.fillStyle = 'rgba(0,0,0,0.18)';
      g.beginPath(); g.arc(-r * 0.2, r * 0.15, r * 0.2, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(r * 0.28, -r * 0.18, r * 0.15, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }

  function drawAimHint(x0, y0, x1, y1) {
    if (S.active || S.phases[S.step] === 'guess') return;
    g.save();
    const pulse = 0.55 + Math.sin(time * 4) * 0.25;
    g.strokeStyle = `rgba(47,127,193,${pulse})`;
    g.lineWidth = 2.5;
    g.setLineDash([6, 6]);
    g.beginPath();
    g.moveTo(x0, y0);
    g.lineTo(x1, y1);
    g.stroke();
    g.setLineDash([]);
    const ang = Math.atan2(y1 - y0, x1 - x0);
    g.fillStyle = `rgba(47,127,193,${pulse})`;
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x1 - Math.cos(ang - 0.5) * 10, y1 - Math.sin(ang - 0.5) * 10);
    g.lineTo(x1 - Math.cos(ang + 0.5) * 10, y1 - Math.sin(ang + 0.5) * 10);
    g.closePath(); g.fill();
    g.restore();
  }

  function drawScene1() {
    const lo = L();
    const sky = g.createLinearGradient(0, 0, 0, H * 0.8);
    sky.addColorStop(0, '#c8e9fa');
    sky.addColorStop(1, '#eef8fc');
    g.fillStyle = sky;
    g.fillRect(0, 0, W, H);
    const cx1 = ((time * 10) % (W + 120)) - 60;
    const cx2 = ((time * 6 + W * 0.45) % (W + 120)) - 60;
    g.fillStyle = 'rgba(255,255,255,0.85)';
    for (const [cx, cy, s] of [[cx1, H * 0.16, 1], [cx2, H * 0.25, 0.78]]) {
      g.beginPath();
      g.arc(cx, cy, 18 * s, 0, Math.PI * 2);
      g.arc(cx + 16 * s, cy - 5 * s, 22 * s, 0, Math.PI * 2);
      g.arc(cx + 34 * s, cy, 16 * s, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = '#9fd19c';
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.arc(i * W * 0.14, H * 0.78, 36 + (i % 2) * 12, Math.PI, 0);
      g.fill();
    }
    const grd = g.createLinearGradient(0, H * 0.76, 0, H);
    grd.addColorStop(0, '#85c46a');
    grd.addColorStop(1, '#5ca148');
    g.fillStyle = grd;
    g.fillRect(0, H * 0.76, W, H * 0.24);
    g.strokeStyle = '#6db553';
    g.lineWidth = 2;
    for (let i = 0; i < 18; i++) {
      const gx = (i + 0.5) * (W * 0.65 / 18);
      const gy = H * 0.8 + (i % 3) * 14;
      const sway = Math.sin(time * 2.2 + i) * 3;
      g.beginPath(); g.moveTo(gx, gy); g.quadraticCurveTo(gx + sway, gy - 10, gx + sway * 1.4, gy - 15); g.stroke();
    }
    const wx = lo.s1WallX;
    g.fillStyle = '#944a38';
    g.beginPath();
    g.moveTo(wx - 14, H * 0.12);
    g.lineTo(wx, H * 0.15);
    g.lineTo(wx, H * 0.86);
    g.lineTo(wx - 14, H * 0.82);
    g.closePath();
    g.fill();
    g.fillStyle = '#d7cdc2';
    g.beginPath();
    g.moveTo(wx - 16, H * 0.12);
    g.lineTo(W + 4, H * 0.18);
    g.lineTo(W + 4, H * 0.21);
    g.lineTo(wx, H * 0.16);
    g.closePath();
    g.fill();
    g.save();
    g.beginPath();
    g.moveTo(wx, H * 0.15);
    g.lineTo(W, H * 0.20);
    g.lineTo(W, H * 0.92);
    g.lineTo(wx, H * 0.85);
    g.closePath();
    g.clip();
    g.fillStyle = '#cfc7be';
    g.fillRect(wx, H * 0.14, W - wx, H * 0.8);
    const rows = 11, cols = 5;
    const rh = (H * 0.72) / rows;
    const bw = (W - wx) / cols;
    const brickCols = ['#c25a44', '#b8503b', '#ca644d', '#ad4936'];
    for (let r = 0; r < rows + 1; r++) {
      const off = (r % 2) * (bw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const bx = wx + c * bw + off;
        const slope = ((bx - wx) / (W - wx)) * (H * 0.055);
        const by = H * 0.155 + r * rh + slope;
        g.fillStyle = brickCols[(r * 3 + c + 4) % brickCols.length];
        rr(bx + 2, by + 2, bw - 4, rh - 4, 2);
        g.fill();
        g.fillStyle = 'rgba(255,220,195,0.14)';
        g.fillRect(bx + 3, by + 3, bw - 6, 3);
      }
    }
    g.restore();

    if (S.s1.light) {
      drawClayPancake(lo.s1Slots.light.x, lo.s1Slots.light.y, S.s1.light);
      drawTag('輕輕丟', lo.s1Slots.light.x, lo.s1Slots.light.y + 42);
    }
    if (S.s1.hard) {
      drawClayPancake(lo.s1Slots.hard.x, lo.s1Slots.hard.y, S.s1.hard);
      drawTag('用力丟', lo.s1Slots.hard.x, lo.s1Slots.hard.y + 52);
    }

    drawClaySideCard(wx);

    const dragPos = S.drag && S.drag.step === 1 ? S.drag : null;
    const hx = dragPos ? dragPos.x - 16 : lo.s1Hand.x;
    const hy = dragPos ? dragPos.y + 6 : lo.s1Hand.y;
    const holding = !S.active;
    drawHand(hx, hy, !holding, 1);
    if (holding) {
      const bx = dragPos ? dragPos.x : lo.s1Hand.x + 18;
      const by = dragPos ? dragPos.y : lo.s1Hand.y - 6;
      drawClayBall(bx, by, Math.max(15, Math.min(22, W * 0.032)));
      if (!dragPos) drawAimHint(bx + 26, by - 4, bx + 92, by - 14);
    }

    if (S.active && S.active.step === 1 && !S.active.hit) {
      drawSpeedLines(S.active.trail, S.active.speed);
      drawClayBall(S.active.x, S.active.y, Math.max(15, Math.min(22, W * 0.032)));
    }
  }

  function drawScene2() {
    const lo = L();
    g.fillStyle = '#f8f4ea';
    g.fillRect(0, 0, W, lo.s2FloorY);
    g.strokeStyle = 'rgba(195,188,175,0.45)';
    g.lineWidth = 1;
    for (let y = 26; y < lo.s2FloorY; y += 26) {
      g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
    }
    const winX = W * 0.56, winY = H * 0.08, winW = W * 0.28, winH = H * 0.34;
    g.fillStyle = '#d4effa';
    rr(winX, winY, winW, winH, 6); g.fill();
    g.strokeStyle = '#ffffff'; g.lineWidth = 5;
    rr(winX, winY, winW, winH, 6); g.stroke();
    g.beginPath();
    g.moveTo(winX + winW / 2, winY); g.lineTo(winX + winW / 2, winY + winH);
    g.moveTo(winX, winY + winH / 2); g.lineTo(winX + winW, winY + winH / 2);
    g.stroke();
    g.fillStyle = `rgba(255,248,205,${0.18 + Math.sin(time * 1.4) * 0.04})`;
    g.beginPath();
    g.moveTo(winX, winY + winH);
    g.lineTo(winX + winW, winY + winH);
    g.lineTo(winX + winW + 40, H);
    g.lineTo(winX - 40, H);
    g.closePath(); g.fill();

    const fl = g.createLinearGradient(0, lo.s2FloorY, 0, H);
    fl.addColorStop(0, '#e3e9eb');
    fl.addColorStop(1, '#cfd9dc');
    g.fillStyle = fl;
    g.fillRect(0, lo.s2FloorY, W, H - lo.s2FloorY);
    g.strokeStyle = '#b4c3c7';
    g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(0, lo.s2FloorY); g.lineTo(W, lo.s2FloorY); g.stroke();
    for (let i = 0; i <= 8; i++) {
      const tx = (i / 8) * W;
      const bx = (tx - W / 2) * 1.35 + W / 2;
      g.beginPath(); g.moveTo(tx, lo.s2FloorY); g.lineTo(bx, H); g.stroke();
    }
    for (let r = 1; r <= 2; r++) {
      const ty = lo.s2FloorY + (H - lo.s2FloorY) * (r / 3);
      g.beginPath(); g.moveTo(0, ty); g.lineTo(W, ty); g.stroke();
    }

    const tr = lo.s2TableR, ty = lo.s2TableY;
    g.fillStyle = '#9c683d';
    g.fillRect(tr - 26, ty + 14, 16, lo.s2FloorY - ty - 10);
    g.fillRect(14, ty + 14, 16, lo.s2FloorY - ty - 10);
    const tg = g.createLinearGradient(0, ty, 0, ty + 18);
    tg.addColorStop(0, '#d9a46c');
    tg.addColorStop(1, '#b57b46');
    g.fillStyle = tg;
    rr(-10, ty, tr + 14, 18, 5); g.fill();
    g.strokeStyle = '#8c5a2f'; g.lineWidth = 1.5;
    rr(-10, ty, tr + 14, 18, 5); g.stroke();

    if (S.s2.egg) {
      drawBrokenEgg(lo.s2EggLand.x, lo.s2EggLand.y);
      drawTag('雞蛋', lo.s2EggLand.x, lo.s2EggLand.y + 30);
    }
    if (S.s2.bowling && !(S.active && S.active.step === 2 && S.active.item === 'bowling')) {
      const bx = S.s2.bowlingX || lo.s2BowlLand.x;
      drawBowling(bx, lo.s2BowlLand.y, 0.7);
      drawTag('保齡球', bx, lo.s2BowlLand.y + 34);
    }

    const eggFalling = S.active && S.active.step === 2 && S.active.item === 'egg';
    const bowlFalling = S.active && S.active.step === 2 && S.active.item === 'bowling';
    const drag = S.drag && S.drag.step === 2 ? S.drag : null;

    if (!eggFalling && !S.s2.egg) {
      const ex = drag && drag.item === 'egg' ? drag.x : lo.s2EggStart.x;
      const ey = drag && drag.item === 'egg' ? drag.y : lo.s2EggStart.y;
      drawEgg(ex, ey, 0);
      if (!drag) drawAimHint(ex + 16, ey, lo.s2TableR + 28, ey + 14);
    }
    if (!bowlFalling && !S.s2.bowling) {
      const bx = drag && drag.item === 'bowling' ? drag.x : lo.s2BowlStart.x;
      const by = drag && drag.item === 'bowling' ? drag.y : lo.s2BowlStart.y;
      drawBowling(bx, by, 0);
    }

    if (S.active && S.active.step === 2) {
      if (!S.active.hit) drawSpeedLines(S.active.trail, S.active.speed * 1.4);
      if (S.active.item === 'egg' && !S.active.hit) {
        drawEgg(S.active.x, S.active.y, S.active.rot);
      } else if (S.active.item === 'bowling') {
        drawBowling(S.active.x, S.active.y, S.active.rot);
      }
    }
  }

  function drawKidCatcher(cx, groundY, state) {
    g.save();
    g.translate(cx, groundY);
    const wet = state === 'wet';
    const happy = state === 'happy';
    g.fillStyle = 'rgba(20,55,20,0.18)';
    g.beginPath(); g.ellipse(0, 2, 26, 7, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#3b5875'; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-8, -32); g.lineTo(-10, -4); g.moveTo(8, -32); g.lineTo(10, -4); g.stroke();
    g.fillStyle = '#e0644a';
    g.beginPath(); g.ellipse(-12, -2, 8, 4.5, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(11, -2, 8, 4.5, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = wet ? '#2f827c' : '#4ab5ad';
    rr(-17, -70, 34, 42, 10); g.fill();
    if (wet) {
      g.fillStyle = 'rgba(25,75,110,0.38)';
      g.beginPath(); g.ellipse(-2, -52, 12, 11, 0.2, 0, Math.PI * 2); g.fill();
    }
    g.strokeStyle = '#f2c19e'; g.lineWidth = 8;
    g.beginPath();
    g.moveTo(-14, -60);
    g.quadraticCurveTo(-34, -56, -48, -66);
    g.moveTo(-10, -54);
    g.quadraticCurveTo(-32, -48, -46, -56);
    g.stroke();
    g.fillStyle = '#f5c7a5';
    g.beginPath(); g.arc(-50, -61, 7, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fbd8be';
    g.beginPath(); g.arc(0, -90, 21, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#3d2c24';
    g.beginPath(); g.arc(2, -94, 21, Math.PI * 0.92, Math.PI * 2.15); g.fill();
    const blink = !wet && (time % 4.2 > 4.04);
    g.strokeStyle = '#2d221c'; g.fillStyle = '#2d221c'; g.lineWidth = 2;
    if (happy) {
      g.beginPath(); g.arc(-8, -90, 3.5, Math.PI, 0); g.stroke();
      g.beginPath(); g.arc(3, -90, 3.5, Math.PI, 0); g.stroke();
    } else if (wet) {
      g.fillStyle = '#fff';
      g.beginPath(); g.arc(-8, -91, 4.5, 0, Math.PI * 2); g.arc(4, -91, 4.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#222';
      g.beginPath(); g.arc(-9, -91, 2.2, 0, Math.PI * 2); g.arc(3, -91, 2.2, 0, Math.PI * 2); g.fill();
    } else if (blink) {
      g.beginPath(); g.moveTo(-11, -90); g.lineTo(-5, -90); g.moveTo(0, -90); g.lineTo(6, -90); g.stroke();
    } else {
      g.beginPath(); g.arc(-8, -90, 2.6, 0, Math.PI * 2); g.arc(3, -90, 2.6, 0, Math.PI * 2); g.fill();
    }
    if (wet) {
      g.fillStyle = '#c94c4c';
      g.beginPath(); g.ellipse(-3, -79, 4.5, 5.5, 0, 0, Math.PI * 2); g.fill();
    } else {
      g.beginPath(); g.arc(-3, -82, 5.5, 0.15, Math.PI - 0.15); g.stroke();
    }
    if (wet) {
      g.fillStyle = '#53b8fa';
      for (let i = 0; i < 4; i++) {
        const dy = ((time * 38 + i * 17) % 36);
        g.beginPath();
        g.ellipse(-14 + i * 9, -76 + dy, 2.2, 3.6, 0, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();
  }

  function drawScene3() {
    const lo = L();
    const sky = g.createLinearGradient(0, 0, 0, H * 0.8);
    sky.addColorStop(0, '#9bd9f7');
    sky.addColorStop(1, '#e6f7ff');
    g.fillStyle = sky;
    g.fillRect(0, 0, W, H);
    const sunX = W * 0.88, sunY = H * 0.15;
    g.fillStyle = 'rgba(255,224,102,0.28)';
    g.beginPath(); g.arc(sunX, sunY, 34 + Math.sin(time * 2) * 3, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffd54a';
    g.beginPath(); g.arc(sunX, sunY, 20, 0, Math.PI * 2); g.fill();
    const cx = ((time * 8 + 40) % (W + 100)) - 50;
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.beginPath();
    g.arc(cx, H * 0.18, 16, 0, Math.PI * 2);
    g.arc(cx + 16, H * 0.15, 20, 0, Math.PI * 2);
    g.arc(cx + 34, H * 0.18, 15, 0, Math.PI * 2);
    g.fill();
    for (const [tx, s] of [[W * 0.28, 0.9], [W * 0.52, 1.05], [W * 0.92, 0.85]]) {
      const sway = Math.sin(time * 1.6 + tx) * 2.5;
      g.fillStyle = '#8b6344';
      g.fillRect(tx - 6 * s, lo.s3GroundY - 52 * s, 12 * s, 56 * s);
      g.fillStyle = '#6db86a';
      g.beginPath();
      g.arc(tx + sway, lo.s3GroundY - 68 * s, 30 * s, 0, Math.PI * 2);
      g.arc(tx - 18 * s + sway, lo.s3GroundY - 52 * s, 22 * s, 0, Math.PI * 2);
      g.arc(tx + 18 * s + sway, lo.s3GroundY - 52 * s, 22 * s, 0, Math.PI * 2);
      g.fill();
    }
    const grd = g.createLinearGradient(0, lo.s3GroundY - 12, 0, H);
    grd.addColorStop(0, '#8ad164');
    grd.addColorStop(1, '#58a340');
    g.fillStyle = grd;
    g.fillRect(0, lo.s3GroundY - 12, W, H - lo.s3GroundY + 12);

    // Puddle beneath catcher when hard throw popped
    if (S.s3.hard) {
      const px = lo.s3Catcher.hx + 4, py = lo.s3GroundY + 4;
      drawFluidSplash(px, py, 34, 7, 2.3, 'rgba(62,168,238,0.52)', 'rgba(255,255,255,0.55)', 1);
      g.fillStyle = '#d94862';
      g.beginPath(); g.ellipse(px - 14, py - 2, 7, 3, 0.4, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(px + 16, py - 4, 6, 2.5, -0.5, 0, Math.PI * 2); g.fill();
    }

    drawKidCatcher(lo.s3Catcher.x, lo.s3Catcher.y, S.s3.catcherState);

    // Caught wobbling balloon cradled directly in catcher's hands
    const balloonInHands = S.s3.catcherState === 'happy' && (!S.active || S.active.step !== 3);
    if (balloonInHands) {
      const w = Math.sin(time * 16) * 0.22 * S.s3.wobble;
      drawWaterBalloon(lo.s3Catcher.hx, lo.s3Catcher.hy - 4, 1 + w, 1 - w, 16);
      // Front fingers cradling the bottom of the balloon
      g.save();
      g.fillStyle = '#fbd2b5';
      g.strokeStyle = '#c8936d';
      g.lineWidth = 1.2;
      g.beginPath();
      g.ellipse(lo.s3Catcher.hx + 1, lo.s3Catcher.hy + 6, 10, 4.5, -0.1, 0, Math.PI * 2);
      g.fill(); g.stroke();
      g.restore();
    }

    // Result tags placed right next to the catching kid
    const resTagX = lo.s3Catcher.x - 84;
    if (S.s3.gentle) {
      drawTag('輕輕拋：沒破', resTagX, lo.s3Catcher.hy - 42, '#eef8ff', '#5ba4df', '#174d7a');
    }
    if (S.s3.hard) {
      drawTag('用力丟：破了', resTagX, lo.s3GroundY + 12, '#fff5f2', '#e08972', '#8f301b');
    }

    const drag = S.drag && S.drag.step === 3 ? S.drag : null;
    const hx = drag ? drag.x - 16 : lo.s3Hand.x;
    const hy = drag ? drag.y + 10 : lo.s3Hand.y;
    const holding = !S.active;
    drawHand(hx, hy, !holding, 1);
    if (holding) {
      const bx = drag ? drag.x : lo.s3Hand.x + 18;
      const by = drag ? drag.y : lo.s3Hand.y - 12;
      const idleW = Math.sin(time * 4) * 0.04;
      drawWaterBalloon(bx, by, 1 + idleW, 1 - idleW, 17);
      if (!drag) drawAimHint(bx + 26, by - 14, bx + 95, by - 36);
    }

    if (S.active && S.active.step === 3) {
      if (!S.active.hit) {
        drawSpeedLines(S.active.trail, S.active.speed);
        drawWaterBalloon(S.active.x, S.active.y, 1.06, 0.94, 17);
      } else if (!S.active.popped) {
        if (S.active.speed >= 6) {
          const st = 1 + (S.active.stretchT / 0.09) * 0.72;
          drawWaterBalloon(S.active.x + 4, S.active.y, 1 / (st * 0.82), st, 18);
        } else {
          const w = Math.sin(S.active.stretchT * 28) * 0.25;
          drawWaterBalloon(S.active.x, S.active.y, 1 + w, 1 - w, 16);
          g.save();
          g.fillStyle = '#fbd2b5';
          g.strokeStyle = '#c8936d';
          g.lineWidth = 1.2;
          g.beginPath();
          g.ellipse(lo.s3Catcher.hx + 1, lo.s3Catcher.hy + 6, 10, 4.5, -0.1, 0, Math.PI * 2);
          g.fill(); g.stroke();
          g.restore();
        }
      } else {
        const u = Math.min(1, (S.active.stretchT - 0.09) / 0.3);
        drawFluidSplash(S.active.x, S.active.y, 26 + u * 44, 7, 3.1, 'rgba(65,178,248,0.82)', 'rgba(255,255,255,0.75)', 1 - u * 0.75);
      }
    }
  }

  function drawCrater(cx, cy, width, rockIdx) {
    const depth = width * 0.2;
    const rx = width / 2;
    const ry = Math.max(8, depth * 0.72);
    g.save();
    g.fillStyle = 'rgba(218,222,228,0.22)';
    for (let i = 0; i < 7; i++) {
      const ang = (i / 7) * Math.PI * 2 + rockIdx;
      g.beginPath();
      g.ellipse(cx + Math.cos(ang) * rx * 0.9, cy + Math.sin(ang) * ry * 0.8, rx * 0.5, 2.5, ang, 0, Math.PI * 2);
      g.fill();
    }
    const rim = g.createLinearGradient(cx, cy - ry * 1.4, cx, cy + ry * 1.4);
    rim.addColorStop(0, '#c8ccd2');
    rim.addColorStop(1, '#7a808a');
    g.fillStyle = rim;
    g.beginPath();
    g.ellipse(cx, cy, rx * 1.12, ry * 1.25, 0, 0, Math.PI * 2);
    g.fill();
    const bowl = g.createLinearGradient(cx, cy - ry, cx, cy + ry);
    bowl.addColorStop(0, '#464b54');
    bowl.addColorStop(0.55, '#686e78');
    bowl.addColorStop(1, '#9ca2ac');
    g.fillStyle = bowl;
    g.beginPath();
    g.ellipse(cx, cy + depth * 0.08, rx * 0.94, ry * 0.95, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(25,28,34,0.48)';
    g.beginPath();
    g.ellipse(cx, cy - ry * 0.14, rx * 0.78, ry * 0.56, 0, Math.PI, Math.PI * 2);
    g.fill();
    drawRock(cx - rx * 0.45, cy + ry * 1.35 + 10, rockIdx, 8, false);
    drawTag(ROCKS[rockIdx].label, cx + 12, cy + ry * 1.35 + 10, '#2a303b', '#6b7585', '#eef3f8');
    g.restore();
  }

  function drawScene4() {
    const lo = L();
    const sp = g.createLinearGradient(0, 0, 0, H);
    sp.addColorStop(0, '#070b14');
    sp.addColorStop(1, '#151d2e');
    g.fillStyle = sp;
    g.fillRect(0, 0, W, H);
    for (const st of STARS) {
      const al = 0.4 + Math.sin(time * 2.5 + st.p) * 0.35;
      g.fillStyle = `rgba(255,255,245,${al})`;
      g.beginPath();
      g.arc(st.x * W, st.y * H, st.r, 0, Math.PI * 2);
      g.fill();
    }
    const ex = W * 0.87, ey = H * 0.20, er = Math.max(20, Math.min(28, W * 0.044));
    g.fillStyle = 'rgba(90,175,255,0.22)';
    g.beginPath(); g.arc(ex, ey, er * 1.32, 0, Math.PI * 2); g.fill();
    const eg = g.createRadialGradient(ex - er * 0.3, ey - er * 0.3, 2, ex, ey, er);
    eg.addColorStop(0, '#5ab8ff');
    eg.addColorStop(0.65, '#1d6ec2');
    eg.addColorStop(1, '#0c2754');
    g.fillStyle = eg;
    g.beginPath(); g.arc(ex, ey, er, 0, Math.PI * 2); g.fill();
    g.save();
    g.beginPath(); g.arc(ex, ey, er, 0, Math.PI * 2); g.clip();
    g.fillStyle = '#56b874';
    g.beginPath(); g.ellipse(ex - 7, ey - 4, er * 0.42, er * 0.28, 0.4, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(ex + 9, ey + 6, er * 0.35, er * 0.25, -0.3, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.75)';
    g.beginPath(); g.ellipse(ex - 2, ey - 10, er * 0.5, er * 0.14, 0.2, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(ex + 5, ey + 1, er * 0.45, er * 0.12, -0.2, 0, Math.PI * 2); g.fill();
    g.restore();

    const surfTop = H * 0.64;
    const mg = g.createLinearGradient(0, surfTop, 0, H);
    mg.addColorStop(0, '#a6acb5');
    mg.addColorStop(0.45, '#8c929c');
    mg.addColorStop(1, '#686e78');
    g.fillStyle = mg;
    g.beginPath();
    g.moveTo(0, surfTop + 10);
    g.quadraticCurveTo(W * 0.5, surfTop - 16, W, surfTop + 10);
    g.lineTo(W, H); g.lineTo(0, H); g.closePath();
    g.fill();
    g.fillStyle = 'rgba(65,70,80,0.45)';
    for (const [bx, by, br] of [[0.08, 0.70, 12], [0.34, 0.68, 9], [0.62, 0.68, 11], [0.92, 0.71, 14]]) {
      g.beginPath(); g.ellipse(W * bx, H * by, br, br * 0.32, 0, 0, Math.PI * 2); g.fill();
    }

    for (const key of ROCKS.map(r => r.id)) {
      const c = S.s4.craters[key];
      if (c) {
        const w = craterWidthPx(c.rockIdx);
        drawCrater(lo.s4CraterX[c.rockIdx], lo.s4GroundY, w, c.rockIdx);
      }
    }

    const rSize = Math.max(15, Math.min(20, W * 0.032));
    for (let i = 0; i < ROCKS.length; i++) {
      const p = lo.s4RockPos[i];
      const flying = S.active && S.active.step === 4 && S.active.rockIdx === i && !S.active.hit;
      const sel = S.selectedRock === i && S.phases[4] !== 'guess';
      if (!flying) {
        drawRock(p.x, p.y, i, rSize, sel);
      }
      drawTag(ROCKS[i].label, p.x, p.y + rSize + 18, sel ? '#215d8a' : '#252c38', sel ? '#7cc8ff' : '#596475', '#ffffff');
    }

    if (S.active && S.active.step === 4 && !S.active.hit) {
      const tr = S.active.trail;
      if (tr.length > 1) {
        g.save();
        for (let i = 1; i < tr.length; i++) {
          const u = i / tr.length;
          g.strokeStyle = `rgba(120, 200, 255, ${u * 0.75})`;
          g.lineWidth = u * (8 + S.active.rockIdx * 4);
          g.lineCap = 'round';
          g.beginPath();
          g.moveTo(tr[i - 1].x, tr[i - 1].y);
          g.lineTo(tr[i].x, tr[i].y);
          g.stroke();
        }
        g.restore();
      }
      drawRock(S.active.x, S.active.y, S.active.rockIdx, rSize, false);
    }

    if (S.moonSilentBanner > 0) {
      g.save();
      g.globalAlpha = Math.min(1, S.moonSilentBanner * 1.5);
      drawTag('🔇 月球上沒有空氣，所以聽不到撞擊的聲音！', W / 2, H * 0.48, '#1a2436', '#7bc4fa', '#ffffff');
      g.restore();
    }
  }

  function drawOverlays() {
    for (const f of S.flows) {
      if (f.t < 0) continue;
      const u = Math.min(1, f.t / f.dur);
      const x = f.x0 + (f.x1 - f.x0) * u;
      const y = f.y0 + (f.y1 - f.y0) * u - Math.sin(u * Math.PI) * 16;
      g.save();
      g.fillStyle = f.col;
      g.globalAlpha = Math.sin(u * Math.PI);
      g.beginPath(); g.arc(x, y, 7, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    for (const p of S.particles) {
      const al = Math.max(0, 1 - p.life / p.maxLife);
      g.save();
      g.globalAlpha = al;
      g.translate(p.x, p.y);
      g.rotate(p.rot);
      g.fillStyle = p.col;
      if (p.shape === 'drop') {
        g.beginPath(); g.ellipse(0, 0, p.r * 1.3, p.r * 0.75, 0, 0, Math.PI * 2); g.fill();
      } else if (p.shape === 'shard') {
        g.beginPath(); g.moveTo(-p.r, p.r * 0.6); g.lineTo(0, -p.r); g.lineTo(p.r, p.r * 0.5); g.closePath(); g.fill();
      } else {
        g.beginPath(); g.arc(0, 0, p.r, 0, Math.PI * 2); g.fill();
      }
      g.restore();
    }
    for (const o of S.onoma) {
      const u = o.life / o.maxLife;
      const sc = o.scale * (u < 0.18 ? 0.5 + (u / 0.18) * 0.7 : 1.2 - (u - 0.18) * 0.25);
      const al = u > 0.65 ? Math.max(0, 1 - (u - 0.65) / 0.35) : 1;
      g.save();
      g.globalAlpha = al;
      g.translate(o.x, o.y - u * 18);
      g.scale(sc, sc);
      g.font = '900 22px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.lineWidth = 5; g.strokeStyle = '#ffffff';
      g.strokeText(o.text, 0, 0);
      g.fillStyle = o.col;
      g.fillText(o.text, 0, 0);
      g.restore();
    }
    drawEnergyBar();
    if (S.slowMo) {
      drawTag('🐢 慢動作重播', W - 76, 26, '#e6f5f7', '#1f555c', '#1f555c');
    }
  }

  function draw() {
    g.save();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (S.shake > 0.2) {
      g.translate((Math.random() - 0.5) * S.shake * 1.4, (Math.random() - 0.5) * S.shake * 1.4);
    }
    if (S.step === 1) drawScene1();
    else if (S.step === 2) drawScene2();
    else if (S.step === 3) drawScene3();
    else drawScene4();

    drawOverlays();

    if (S.flash > 0.01) {
      g.fillStyle = `rgba(255,255,255,${S.flash})`;
      g.fillRect(0, 0, W, H);
    }
    g.restore();
  }

  function updateUI() {
    const step = S.step;
    const phase = S.phases[step];
    const meta = STEP_META[step];

    stepBtns.forEach(b => {
      const n = Number(b.dataset.step);
      b.classList.toggle('active', n === step);
      b.classList.toggle('done', S.phases[n] === 'result');
      b.setAttribute('aria-selected', String(n === step));
    });

    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 4;
    slowBtn.classList.toggle('hidden', !S.lastLaunch[step]);
    slowBtn.disabled = !!S.active;

    actionsEl.innerHTML = '';
    guessEl.innerHTML = '';
    // Retry only makes sense after the guess; operation buttons appear then too
    retryBtn.classList.toggle('hidden', phase === 'guess');
    msgSub.classList.add('hidden');
    msgBook.classList.add('hidden');

    if (phase === 'guess') {
      phaseTag.textContent = '先猜一猜';
      phaseTag.classList.remove('result');
      msgMain.textContent = meta.intro ? `${meta.intro} ${meta.q}` : meta.q;
      meta.opts.forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'opt-btn';
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          S.guesses[step] = opt;
          S.phases[step] = 'play';
          updateUI();
        }, sig);
        guessEl.appendChild(btn);
      });
    } else {
      const isRes = phase === 'result';
      phaseTag.textContent = isRes ? '看結果' : '動手試試看';
      phaseTag.classList.toggle('result', isRes);

      if (isRes) {
        const right = S.guesses[step] === meta.ans;
        msgMain.textContent = S.guesses[step]
          ? (right ? '答對了！你觀察得很準確！' : '差一點點，看看剛才發生的事：')
          : '看看實驗的結果：';
        msgSub.textContent = meta.res;
        msgSub.classList.remove('hidden');
        msgBook.textContent = meta.book;
        msgBook.classList.remove('hidden');
      } else {
        let partial = meta.hint;
        if (step === 1 && (S.s1.light || S.s1.hard)) {
          partial = S.s1.light ? '再試試看「用力丟」，比比看哪塊比較扁！' : '再試試看「輕輕丟」，比比看哪塊比較扁！';
        } else if (step === 2 && (S.s2.egg || S.s2.bowling)) {
          partial = S.s2.egg ? '再把「保齡球」推下去比比看！' : '再把「雞蛋」推下去比比看！';
        } else if (step === 3 && (S.s3.gentle || S.s3.hard)) {
          partial = S.s3.gentle ? '再試試看「用力丟」，看看會怎樣！' : '再試試看「輕輕拋」，看看會不會破！';
        } else if (step === 4 && Object.keys(S.s4.craters).length === 1) {
          partial = '再選另一顆岩石撞下去，比比看坑的大小！';
        }
        msgMain.textContent = partial;
      }

      const busy = !!S.active;
      const label = document.createElement('p');
      label.className = 'op-label';
      label.textContent = step === 4 ? '動手做：先選岩石，再撞下去' : '動手做';
      actionsEl.appendChild(label);
      const row = addRow();
      // A check mark tells which throws have already been tried
      const done = (txt, flag) => (flag ? '✓ ' : '') + txt;
      if (step === 1) {
        addBtn(row, done('輕輕丟', S.s1.light), () => launchStep1(4, false, 'light'), busy);
        addBtn(row, done('用力丟', S.s1.hard), () => launchStep1(10, false, 'hard'), busy);
      } else if (step === 2) {
        addBtn(row, done('推下雞蛋', S.s2.egg), () => launchStep2('egg', false), busy);
        addBtn(row, done('推下保齡球', S.s2.bowling), () => launchStep2('bowling', false), busy);
      } else if (step === 3) {
        addBtn(row, done('輕輕拋', S.s3.gentle), () => launchStep3(2.5, false), busy);
        addBtn(row, done('用力丟', S.s3.hard), () => launchStep3(9, false), busy);
      } else if (step === 4) {
        ROCKS.forEach((rk, idx) => {
          addBtn(row, rk.label, () => { S.selectedRock = idx; updateUI(); }, busy, S.selectedRock === idx);
        });
        addBtn(addRow(), '☄️ 撞下去', () => launchStep4(S.selectedRock, false), busy);
      }
    }
  }

  function addRow() {
    const r = document.createElement('div');
    r.className = 'op-row';
    actionsEl.appendChild(r);
    return r;
  }

  function addBtn(row, label, onClick, disabled, on) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'op-btn' + (on ? ' on' : '');
    b.textContent = label;
    b.disabled = disabled;
    if (on !== undefined) b.setAttribute('aria-pressed', String(!!on));
    b.addEventListener('click', onClick, sig);
    row.appendChild(b);
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  canvas.addEventListener('pointerdown', e => {
    if (S.active || isPoster) return;
    if (S.phases[S.step] === 'guess') return;
    const p = getPos(e);
    const lo = L();

    if (S.step === 1) {
      const bx = lo.s1Hand.x + 18, by = lo.s1Hand.y - 6;
      if (Math.hypot(p.x - bx, p.y - by) < 52) {
        canvas.setPointerCapture(e.pointerId);
        S.drag = { step: 1, id: e.pointerId, x: bx, y: by, pts: [{ x: p.x, y: p.y, t: performance.now() }] };
      }
    } else if (S.step === 2) {
      if (!S.s2.egg && Math.hypot(p.x - lo.s2EggStart.x, p.y - lo.s2EggStart.y) < 42) {
        canvas.setPointerCapture(e.pointerId);
        S.drag = { step: 2, item: 'egg', id: e.pointerId, x: lo.s2EggStart.x, y: lo.s2EggStart.y, pts: [{ x: p.x, y: p.y, t: performance.now() }] };
      } else if (!S.s2.bowling && Math.hypot(p.x - lo.s2BowlStart.x, p.y - lo.s2BowlStart.y) < 44) {
        canvas.setPointerCapture(e.pointerId);
        S.drag = { step: 2, item: 'bowling', id: e.pointerId, x: lo.s2BowlStart.x, y: lo.s2BowlStart.y, pts: [{ x: p.x, y: p.y, t: performance.now() }] };
      }
    } else if (S.step === 3) {
      const bx = lo.s3Hand.x + 18, by = lo.s3Hand.y - 12;
      if (Math.hypot(p.x - bx, p.y - by) < 52) {
        canvas.setPointerCapture(e.pointerId);
        S.drag = { step: 3, id: e.pointerId, x: bx, y: by, pts: [{ x: p.x, y: p.y, t: performance.now() }] };
      }
    } else if (S.step === 4) {
      for (let i = 0; i < ROCKS.length; i++) {
        const rp = lo.s4RockPos[i];
        if (Math.hypot(p.x - rp.x, p.y - rp.y) < 38) {
          if (S.selectedRock === i) launchStep4(i, false);
          else { S.selectedRock = i; updateUI(); }
          break;
        }
      }
    }
  }, sig);

  canvas.addEventListener('pointermove', e => {
    if (!S.drag || S.drag.id !== e.pointerId) return;
    const p = getPos(e);
    const now = performance.now();
    S.drag.pts.push({ x: p.x, y: p.y, t: now });
    while (S.drag.pts.length > 2 && now - S.drag.pts[0].t > 95) S.drag.pts.shift();
    const lo = L();
    if (S.drag.step === 1) {
      S.drag.x = Math.max(24, Math.min(lo.s1WallX - 42, p.x));
      S.drag.y = Math.max(40, Math.min(H * 0.78, p.y));
    } else if (S.drag.step === 2) {
      S.drag.x = Math.max(20, Math.min(lo.s2TableR + 14, p.x));
      S.drag.y = S.drag.item === 'egg' ? lo.s2EggStart.y : lo.s2BowlStart.y;
      if (S.drag.x >= lo.s2TableR + 4) {
        const item = S.drag.item;
        S.drag = null;
        launchStep2(item, false);
      }
    } else if (S.drag.step === 3) {
      S.drag.x = Math.max(24, Math.min(W * 0.45, p.x));
      S.drag.y = Math.max(40, Math.min(H * 0.78, p.y));
    }
  }, sig);

  function endDrag(e) {
    if (!S.drag || S.drag.id !== e.pointerId) return;
    const d = S.drag;
    S.drag = null;
    const pts = d.pts;
    const last = pts[pts.length - 1];
    let ref = pts[0];
    for (let i = pts.length - 1; i >= 0; i--) {
      if (last.t - pts[i].t >= 75) { ref = pts[i]; break; }
    }
    const dt = Math.max(0.016, (last.t - ref.t) / 1000);
    const vxPx = (last.x - ref.x) / dt;
    const vyPx = (last.y - ref.y) / dt;
    const pxPerM = W / 4;
    const spd = Math.min(12, Math.hypot(vxPx, vyPx) / pxPerM);

    if (d.step === 1) {
      if (vxPx > 35 || last.x > L().s1Hand.x + 56) {
        launchStep1(Math.max(3.5, Math.min(12, spd)), false);
      }
    } else if (d.step === 2) {
      if (vxPx > 50 || last.x > L().s2TableR - 22) {
        launchStep2(d.item, false);
      }
    } else if (d.step === 3) {
      if (vxPx > 30 || last.x > L().s3Hand.x + 56) {
        launchStep3(Math.max(2.2, Math.min(12, spd * 0.9)), false);
      }
    }
  }
  canvas.addEventListener('pointerup', endDrag, sig);
  canvas.addEventListener('pointercancel', endDrag, sig);

  function goStep(n) {
    const target = Math.max(1, Math.min(4, Number(n) || 1));
    S.step = target;
    S.active = null;
    S.slowMo = false;
    S.drag = null;
    S.particles = [];
    S.onoma = [];
    S.flows = [];
    S.energyShow = 0;
    updateUI();
    draw();
  }

  stepBtns.forEach(b => b.addEventListener('click', () => goStep(Number(b.dataset.step)), sig));
  prevBtn.addEventListener('click', () => goStep(S.step - 1), sig);
  nextBtn.addEventListener('click', () => goStep(S.step + 1), sig);

  retryBtn.addEventListener('click', () => {
    const st = S.step;
    S.active = null; S.slowMo = false; S.drag = null;
    S.particles = []; S.onoma = []; S.flows = []; S.energyShow = 0;
    S.lastLaunch[st] = null;
    if (st === 1) S.s1 = { light: null, hard: null };
    else if (st === 2) S.s2 = { egg: false, bowling: false, bowlingX: 0, bowlingAngle: 0 };
    else if (st === 3) S.s3 = { gentle: null, hard: null, catcherState: 'idle', catcherTimer: 0, wobble: 0 };
    else if (st === 4) { S.s4 = { craters: {} }; S.moonSilentBanner = 0; }
    S.phases[st] = S.guesses[st] ? 'play' : 'guess';
    S.demoIdx[st] = 0;
    updateUI();
  }, sig);

  slowBtn.addEventListener('click', () => {
    const ll = S.lastLaunch[S.step];
    if (!ll || S.active) return;
    if (S.step === 1) launchStep1(ll.speed, true, ll.mode);
    else if (S.step === 2) launchStep2(ll.item, true);
    else if (S.step === 3) launchStep3(ll.speed, true);
    else if (S.step === 4) launchStep4(ll.rockIdx, true);
  }, sig);

  muteBtn.addEventListener('click', () => {
    if (ctx && ctx.audio && typeof ctx.audio.setEnabled === 'function') {
      ctx.audio.setEnabled(!ctx.audio.enabled);
    }
    syncMuteUI();
  }, sig);

  lab.addEventListener('keydown', e => {
    if (S.active) return;
    // Keyboard shortcuts act like the operation buttons, so they wait for the guess too
    if (S.phases[S.step] === 'guess') return;
    const isBtn = e.target && e.target.tagName === 'BUTTON';
    if (S.step < 4) {
      if (e.key === '1') {
        if (S.phases[S.step] === 'guess') S.phases[S.step] = 'play';
        if (S.step === 1) launchStep1(4, false, 'light');
        else if (S.step === 2) launchStep2('egg', false);
        else if (S.step === 3) launchStep3(2.5, false);
      } else if (e.key === '2') {
        if (S.phases[S.step] === 'guess') S.phases[S.step] = 'play';
        if (S.step === 1) launchStep1(10, false, 'hard');
        else if (S.step === 2) launchStep2('bowling', false);
        else if (S.step === 3) launchStep3(9, false);
      }
    } else {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (S.phases[4] === 'guess') S.phases[4] = 'play';
        S.selectedRock = (S.selectedRock + ROCKS.length - 1) % ROCKS.length;
        updateUI();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (S.phases[4] === 'guess') S.phases[4] = 'play';
        S.selectedRock = (S.selectedRock + 1) % ROCKS.length;
        updateUI();
      } else if ((e.key === ' ' || e.code === 'Space') && !isBtn) {
        e.preventDefault();
        if (S.phases[4] === 'guess') S.phases[4] = 'play';
        launchStep4(S.selectedRock, false);
      }
    }
  }, sig);

  function resize() {
    const cw = Math.max(280, Math.floor(stageWrap.clientWidth || lab.clientWidth || 640));
    narrow = (lab.clientWidth || cw) < 560;
    lab.classList.toggle('narrow', narrow);
    const ratio = narrow ? 1.25 : 1.8;
    W = cw;
    H = Math.max(240, Math.min(520, Math.round(W / ratio)));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.height = `${H}px`;
    if (isPoster) setupPoster();
    draw();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(stageWrap);

  function setupPoster() {
    S.step = 1;
    S.phases[1] = 'result';
    S.guesses[1] = '用力丟';
    const lo = L();
    S.s1.light = { flatness: 4 / 12, speed: 4, r0: 19, seed: 3 };
    S.s1.hard = { flatness: 10 / 12, speed: 10, r0: 19, seed: 7 };
    S.energyLevel = 0.9;
    S.energyShow = 1;
    S.onoma = [{ text: '啪嘰！', x: lo.s1Slots.hard.x - 28, y: lo.s1Slots.hard.y - 30, scale: 1.35, col: '#c95a2b', life: 0.2, maxLife: 1.05 }];
    S.flows = [];
    for (let i = 0; i < 6; i++) {
      S.flows.push({ x0: lo.s1Slots.hard.x - 95, y0: lo.s1Slots.hard.y - 10, x1: lo.s1Slots.hard.x, y1: lo.s1Slots.hard.y, col: '#2f7fc1', t: 0.08 + i * 0.065, dur: 0.48 });
    }
    S.particles = [];
    for (let i = 0; i < 12; i++) {
      const ang = Math.PI + (i / 11 - 0.5) * 2.1;
      const dist = 24 + (i % 3) * 16;
      S.particles.push({
        x: lo.s1Slots.hard.x + Math.cos(ang) * dist,
        y: lo.s1Slots.hard.y + Math.sin(ang) * dist,
        vx: 0, vy: 0, r: 3.5 + (i % 3), col: i % 2 ? '#d47442' : '#f0a372',
        life: 0.15, maxLife: 0.6, grav: 0, shape: 'dot', rot: 0, vrot: 0
      });
    }
    updateUI();
  }

  function runDemo() {
    const st = S.step;
    if (S.phases[st] === 'guess') S.phases[st] = 'play';
    const i = S.demoIdx[st]++;
    if (st === 1) {
      if (i % 2 === 0) launchStep1(4, false, 'light');
      else launchStep1(10, false, 'hard');
    } else if (st === 2) {
      if (i % 2 === 0) launchStep2('egg', false);
      else launchStep2('bowling', false);
    } else if (st === 3) {
      if (i % 2 === 0) launchStep3(2.5, false);
      else launchStep3(9, false);
    } else if (st === 4) {
      const rk = S.selectedRock;
      launchStep4(rk, false);
    }
  }

  const api = {
    setStep(n) { goStep(n); },
    setParam(key, value) {
      if (key === 'rock') {
        const idx = typeof value === 'number' ? value : ROCKS.findIndex(r => r.id === value || r.label === value);
        if (idx >= 0) { S.selectedRock = idx; updateUI(); draw(); }
      } else if (key === 'guess') {
        S.guesses[S.step] = String(value);
        S.phases[S.step] = 'play';
        updateUI();
      } else if (key === 'mode') {
        if (S.phases[S.step] === 'guess') S.phases[S.step] = 'play';
        if (S.step === 1) launchStep1(value === 'hard' ? 10 : 4, false, value === 'hard' ? 'hard' : 'light');
        else if (S.step === 2) launchStep2(value === 'bowling' ? 'bowling' : 'egg', false);
        else if (S.step === 3) launchStep3(value === 'hard' ? 9 : 2.5, false);
      } else if (key === 'speed') {
        if (S.phases[S.step] === 'guess') S.phases[S.step] = 'play';
        if (S.step === 1) launchStep1(Number(value) || 4, false);
        else if (S.step === 3) launchStep3(Number(value) || 2.5, false);
      }
    },
    run() { runDemo(); },
    state() {
      const craters = Object.values(S.s4.craters).map(c => ({
        rock: c.rock,
        width: Math.round(craterWidthPx(c.rockIdx))
      }));
      return JSON.parse(JSON.stringify({
        step: S.step,
        phase: S.phases[S.step],
        results: S.results,
        lastImpactSpeed: S.lastImpactSpeed,
        craters
      }));
    }
  };
  (window.__labs ||= {})['shape'] = api;

  function reset() {
    S = makeInitialState();
    syncMuteUI();
    updateUI();
    draw();
  }

  function destroy() {
    ro.disconnect();
    if (window.__labs && window.__labs['shape'] === api) {
      delete window.__labs['shape'];
    }
  }

  syncMuteUI();
  resize();
  if (isPoster) setupPoster();
  else updateUI();
  if (ctx && typeof ctx.onTick === 'function') ctx.onTick(tick);

  return { reset, destroy };
}
