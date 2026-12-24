export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--line:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--brand:#1f555c;--brand-soft:#e6f5f7;--accent:#f2a28a;--ok:#2a8a63;--ok-soft:#e7f6ef;--warn:#c45c3e;--warn-soft:#fdf0ec;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:12px;max-width:800px;margin:0 auto;box-sizing:border-box;display:flex;flex-direction:column;gap:10px}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab button{min-height:44px;white-space:nowrap}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.lab-top .ck-ui-tabs{display:flex;flex:1;gap:6px;min-width:0}.lab-top .ck-ui-tab{flex:1;padding:6px 8px}.lab-top .ck-ui-icon{flex:0 0 44px;width:44px;padding:0}.shooters{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.shooters .ck-ui-op{display:flex;align-items:center;justify-content:center;gap:6px;padding:6px 8px;touch-action:none}.shooter-badge{display:inline-flex;align-items:center;gap:6px;pointer-events:none}.shooter-dot{width:10px;height:10px;border-radius:50%;flex-shrink:0}.stage-wrap{position:relative;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}.stage-wrap canvas{display:block;width:100%;touch-action:none}.score-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;padding:8px 12px;background:var(--brand-soft);border-top:1px solid var(--line);font-size:15px;font-weight:700;color:var(--brand)}.score-sub{font-size:13px;font-weight:500;color:var(--muted)}.lower{display:grid;grid-template-columns:1.35fr 1fr;gap:10px;align-items:stretch}.panel{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px}.step-title{font-size:16px;font-weight:700;color:var(--brand);margin:0}.prompt-text{font-size:15px;line-height:1.55;margin:0}.choices{display:flex;flex-wrap:wrap;gap:8px}.choices .ck-ui-choice{flex:1 1 calc(50% - 8px);display:flex;align-items:center;justify-content:center;gap:6px;padding:8px 10px}.result-box{background:var(--ok-soft);border:1px solid #b8e2cf;border-radius:10px;padding:10px;font-size:15px;line-height:1.55;display:flex;flex-direction:column;gap:6px}.result-box.is-miss{background:var(--warn-soft);border-color:#efc4b6}.quote-line{font-size:14px;color:var(--brand);font-weight:600}.ctrl-stack{display:flex;flex-direction:column;gap:8px}.ctrl-row{display:flex;gap:8px}.ctrl-row>button{flex:1}.ctrl-hint{font-size:14px;color:var(--muted);margin:auto 0;text-align:center}.matrix-card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px}.matrix-tip{font-size:14px;color:var(--muted);margin:0 0 8px}.matrix{width:100%;border-collapse:collapse;table-layout:fixed;font-size:14px}.matrix th,.matrix td{border:1px solid var(--line);padding:6px;text-align:center;vertical-align:middle}.matrix th{background:var(--brand-soft);color:var(--brand);font-weight:700}.drop-cell{min-height:54px;border-radius:8px;background:#f9fcfc;border:2px dashed #bfd6d9;display:flex;align-items:center;justify-content:center;gap:6px;padding:6px;cursor:pointer;font-weight:700;transition:background 0.15s,border-color 0.15s}.drop-cell.is-hover{background:var(--brand-soft);border-color:var(--brand)}.drop-cell.is-ok{background:var(--ok-soft);border-style:solid;border-color:var(--ok);color:var(--ok)}.drop-cell.is-bad{background:var(--warn-soft);border-style:solid;border-color:var(--warn);color:var(--warn)}.drag-ghost{position:absolute;pointer-events:none;z-index:20;background:var(--card);border:2px solid var(--brand);border-radius:10px;padding:6px 10px;font-size:14px;font-weight:700;display:flex;align-items:center;gap:6px;transform:translate(-50%,-50%)}.lab .ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;width:100%}.is-hidden{display:none !important}@media (max-width:559px){.lab{padding:10px}.lower{grid-template-columns:1fr}.shooters{grid-template-columns:repeat(2,1fr)}}@media (max-width:520px){.lab-top .ck-ui-tab{font-size:12px;padding:4px}.ctrl-row{flex-wrap:nowrap}}";
export const html = "<div class=\"lab\" id=\"labRoot\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 準確</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 精確</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 四種組合</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"shooters\" role=\"group\" aria-label=\"選擇選手\"><button type=\"button\" class=\"ck-ui-op is-on\" data-shooter=\"roboto\"></button><button type=\"button\" class=\"ck-ui-op\" data-shooter=\"sarah\"></button><button type=\"button\" class=\"ck-ui-op\" data-shooter=\"cyborg\"></button><button type=\"button\" class=\"ck-ui-op\" data-shooter=\"sihan\"></button></div><div class=\"stage-wrap\"><canvas tabindex=\"0\" aria-label=\"投籃與籃框落點模擬畫面\"></canvas><div class=\"score-bar\"><span data-score-main>機器人先生：投 0 球，進 0 球</span><span class=\"score-sub\" data-score-all>進球數：機器人 0｜莎拉 0｜賽博格 0｜思瀚 0</span></div></div><div class=\"lower\"><div class=\"panel\" data-msg-panel></div><div class=\"panel\" data-ctrl-panel><p class=\"ctrl-hint\" data-guess-hint>先在左邊選一個猜測吧！</p><div class=\"ctrl-stack is-hidden\" data-ctrl-btns><div class=\"ctrl-row\"><button type=\"button\" class=\"ck-ui-op\" data-act=\"shoot10\">投 10 球</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"demo\">示範</button></div><div class=\"ctrl-row\"><button type=\"button\" class=\"ck-ui-sec\" data-act=\"clear\">清除落點</button><button type=\"button\" class=\"ck-ui-sec\" data-act=\"retry\">再試一次</button></div></div></div></div><div class=\"matrix-card is-hidden\" data-matrix-card><p class=\"matrix-tip\">把四張選手卡拖進格子（或先點選手卡，再點格子）：</p><table class=\"matrix\"><thead><tr><th>準確 ＼ 精確</th><th>精確度高</th><th>精確度低</th></tr></thead><tbody><tr><th>準確度高</th><td><div class=\"drop-cell\" data-cell=\"hh\" tabindex=\"0\">放入選手</div></td><td><div class=\"drop-cell\" data-cell=\"hl\" tabindex=\"0\">放入選手</div></td></tr><tr><th>準確度低</th><td><div class=\"drop-cell\" data-cell=\"lh\" tabindex=\"0\">放入選手</div></td><td><div class=\"drop-cell\" data-cell=\"ll\" tabindex=\"0\">放入選手</div></td></tr></tbody></table></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></div>";
export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const canvas = root.querySelector('canvas');
  const g = canvas.getContext('2d');
  const scoreMain = root.querySelector('[data-score-main]');
  const scoreAll = root.querySelector('[data-score-all]');
  const msgPanel = root.querySelector('[data-msg-panel]');
  const guessHint = root.querySelector('[data-guess-hint]');
  const ctrlBtns = root.querySelector('[data-ctrl-btns]');
  const matrixCard = root.querySelector('[data-matrix-card]');
  const muteBtn = root.querySelector('[data-act="mute"]');
  const prevBtn = root.querySelector('[data-act="prev"]');
  const nextBtn = root.querySelector('[data-act="next"]');
  const shoot10Btn = root.querySelector('[data-act="shoot10"]');
  const demoBtn = root.querySelector('[data-act="demo"]');
  const tabBtns = [...root.querySelectorAll('.ck-ui-tab')];
  const shooterBtns = [...root.querySelectorAll('.shooters .ck-ui-op')];
  const cellEls = [...root.querySelectorAll('.drop-cell')];

  const reducedMotion = false;

  const ORDER = ['roboto', 'sarah', 'cyborg', 'sihan'];
  const INFO = {
    roboto: { name: '機器人先生', short: '機器人', color: '#1b8a99', body: '#4aa3b5', skin: '#cbe8ed', hair: '#1f555c', type: 'bot1' },
    sarah:  { name: '莎拉',       short: '莎拉',   color: '#e05a47', body: '#e05a47', skin: '#ffd8be', hair: '#4b2e2b', type: 'girl' },
    cyborg: { name: '賽博格',     short: '賽博格', color: '#7b52ab', body: '#6b5b7b', skin: '#d8d2e1', hair: '#3b2d4a', type: 'bot2' },
    sihan:  { name: '思瀚',       short: '思瀚',   color: '#2e9e5b', body: '#2e9e5b', skin: '#f7cfa9', hair: '#232629', type: 'boy' }
  };
  const GRID_ANS = { hh: 'roboto', hl: 'sarah', lh: 'cyborg', ll: 'sihan' };

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildShotBank() {
    const bank = { roboto: [], sarah: [], cyborg: [], sihan: [] };
    // Roboto: 30/30 tight around center
    let rnd = mulberry32(101);
    for (let i = 0; i < 30; i++) {
      const ang = rnd() * Math.PI * 2;
      const r = 0.02 + rnd() * 0.13;
      bank.roboto.push({ x: Math.cos(ang) * r, y: Math.sin(ang) * r, made: true });
    }
    // Sarah: 25/30 moderate spread, 5 deterministic misses outside rim
    rnd = mulberry32(202);
    const sarahMiss = new Set([4, 11, 17, 23, 28]);
    for (let i = 0; i < 30; i++) {
      const ang = (i * 2.39996) + (rnd() - 0.5) * 0.5;
      const made = !sarahMiss.has(i);
      const r = made ? (0.14 + rnd() * 0.68) : (1.12 + rnd() * 0.24);
      bank.sarah.push({ x: Math.cos(ang) * r, y: Math.sin(ang) * r, made });
    }
    // Cyborg: 0/30 tight cluster on left outside rim
    rnd = mulberry32(303);
    for (let i = 0; i < 30; i++) {
      const ang = rnd() * Math.PI * 2;
      const r = 0.02 + rnd() * 0.11;
      bank.cyborg.push({ x: -1.24 + Math.cos(ang) * r, y: 0.04 + Math.sin(ang) * r, made: false });
    }
    // Sihan: 7/30 wide scatter around hoop
    rnd = mulberry32(404);
    const sihanMake = new Set([2, 6, 10, 14, 19, 24, 27]);
    for (let i = 0; i < 30; i++) {
      const ang = (i * 1.91) + (rnd() - 0.5) * 0.7;
      const made = sihanMake.has(i);
      const r = made ? (0.28 + rnd() * 0.52) : (1.14 + rnd() * 0.78);
      bank.sihan.push({ x: Math.cos(ang) * r, y: Math.sin(ang) * r, made });
    }
    return bank;
  }

  const SHOT_BANK = buildShotBank();

  function avatarSvg(id, size = 26) {
    const c = INFO[id];
    if (c.type === 'bot1') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true">
        <line x1="16" y1="2" x2="16" y2="7" stroke="#1f555c" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="16" cy="2.5" r="2.2" fill="#f2a28a"/>
        <rect x="6" y="7" width="20" height="18" rx="5" fill="${c.body}" stroke="#1f3436" stroke-width="1.8"/>
        <rect x="9" y="12" width="14" height="6" rx="3" fill="#e6f5f7"/>
        <circle cx="13" cy="15" r="1.7" fill="#1f3436"/><circle cx="19" cy="15" r="1.7" fill="#1f3436"/>
        <line x1="12" y1="21" x2="20" y2="21" stroke="#e6f5f7" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    }
    if (c.type === 'bot2') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true">
        <polygon points="8,8 24,8 26,25 6,25" fill="${c.body}" stroke="#1f3436" stroke-width="1.8" stroke-linejoin="round"/>
        <rect x="9" y="12" width="14" height="6" rx="2" fill="#23192d"/>
        <circle cx="16" cy="15" r="2.6" fill="#ff7ad9"/>
        <path d="M11 21h10" stroke="#d8d2e1" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    }
    if (c.type === 'girl') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="24" cy="11" r="4.5" fill="${c.hair}"/>
        <circle cx="16" cy="16" r="10" fill="${c.skin}" stroke="#1f3436" stroke-width="1.6"/>
        <path d="M6 15c0-6 4.5-10 10-10s10 4 10 10c-3-3-7-4-10-4s-7 1-10 4z" fill="${c.hair}"/>
        <circle cx="12.5" cy="16.5" r="1.5" fill="#1f3436"/><circle cx="19.5" cy="16.5" r="1.5" fill="#1f3436"/>
        <path d="M13 20.5q3 2.5 6 0" fill="none" stroke="#c45c3e" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="10" fill="${c.skin}" stroke="#1f3436" stroke-width="1.6"/>
      <path d="M6 14l3-7 4 3 3-4 3 4 4-3 3 7z" fill="${c.hair}"/>
      <rect x="6.5" y="12.5" width="19" height="2.6" rx="1.2" fill="#2e9e5b"/>
      <circle cx="12.5" cy="17.5" r="1.5" fill="#1f3436"/><circle cx="19.5" cy="17.5" r="1.5" fill="#1f3436"/>
      <path d="M13 21.5q3 2.2 6 0" fill="none" stroke="#1f3436" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`;
  }

  shooterBtns.forEach(btn => {
    const id = btn.dataset.shooter;
    btn.innerHTML = `<span class="shooter-badge"><span class="shooter-dot" style="background:${INFO[id].color}"></span>${avatarSvg(id, 24)}<span>${INFO[id].name}</span></span>`;
  });

  const st = {
    step: 1,
    phase: 'guess', // 'guess' | 'act' | 'result'
    guess: { 1: null, 2: null },
    shooter: 'roboto',
    shots: { roboto: 0, sarah: 0, cyborg: 0, sihan: 0 },
    makes: { roboto: 0, sarah: 0, cyborg: 0, sihan: 0 },
    dots: { roboto: [], sarah: [], cyborg: [], sihan: [] },
    grid: { hh: null, hl: null, lh: null, ll: null },
    gridDone: false
  };

  let queue = []; // { shooter, idx, t, dur }
  let activeBall = null;
  let popups = []; // { x, y, text, color, t, dur }
  let particles = [];
  let rimShake = 0;
  let clock = 0;
  let cssW = 640;
  let cssH = 400;
  let layout = {};
  let dragShooter = null;
  let ghostEl = null;

  // Web Audio synthesizer
  function playTone(type) {
    const au = ctx.audio;
    if (!au || !au.enabled || !au.context) return;
    const ac = au.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);
    if (type === 'swish') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now); osc.stop(now + 0.15);
    } else if (type === 'clank') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.11);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.start(now); osc.stop(now + 0.13);
    } else if (type === 'win') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523, now);
      osc.frequency.setValueAtTime(659, now + 0.1);
      osc.frequency.setValueAtTime(784, now + 0.2);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.start(now); osc.stop(now + 0.38);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now); osc.stop(now + 0.07);
    }
  }

  function syncMuteIcon() {
    const on = !ctx.audio || ctx.audio.enabled;
    muteBtn.textContent = on ? '🔊' : '🔇';
  }
  syncMuteIcon();

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    cssW = Math.max(296, Math.round(rect.width));
    const narrow = cssW < 560;
    cssH = narrow ? Math.min(460, Math.max(360, Math.round(cssW * 1.05))) : Math.min(440, Math.max(280, Math.round(cssW * 0.56)));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = cssH + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (narrow) {
      const topH = Math.round(cssH * 0.34);
      layout = {
        narrow: true,
        side: { x: 0, y: 0, w: cssW, h: topH },
        top: { x: 0, y: topH, w: cssW, h: cssH - topH },
        cx: cssW * 0.54,
        cy: topH + (cssH - topH) * 0.52,
        hoopR: Math.min(cssW * 0.23, (cssH - topH) * 0.26)
      };
    } else {
      const leftW = Math.round(cssW * 0.37);
      layout = {
        narrow: false,
        side: { x: 0, y: 0, w: leftW, h: cssH },
        top: { x: leftW, y: 0, w: cssW - leftW, h: cssH },
        cx: leftW + (cssW - leftW) * 0.55,
        cy: cssH * 0.52,
        hoopR: Math.min((cssW - leftW) * 0.22, cssH * 0.26)
      };
    }
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement);
  resize();

  function commitShot(shooter, idx, silent = false) {
    if (st.shots[shooter] > idx) return;
    const shot = SHOT_BANK[shooter][idx];
    st.shots[shooter] = idx + 1;
    if (shot.made) st.makes[shooter]++;
    st.dots[shooter].push(shot);
    if (!silent) {
      const sx = layout.cx + shot.x * layout.hoopR;
      const sy = layout.cy + shot.y * layout.hoopR;
      if (shot.made) {
        playTone('swish');
        popups.push({ x: sx, y: sy - 14, text: '唰！', color: INFO[shooter].color, t: 0, dur: 0.75 });
        if (!reducedMotion) {
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            particles.push({ x: sx, y: sy, vx: Math.cos(a) * 45, vy: Math.sin(a) * 45, t: 0, dur: 0.35, color: '#f7b733' });
          }
        }
      } else {
        playTone('clank');
        if (!reducedMotion) rimShake = 0.16;
      }
    }
  }

  function flushQueue() {
    if (activeBall) {
      commitShot(activeBall.shooter, activeBall.idx, true);
      activeBall = null;
    }
    while (queue.length) {
      const q = queue.shift();
      commitShot(q.shooter, q.idx, true);
    }
  }

  function enqueueShots(shooter, count) {
    flushQueue();
    const start = st.shots[shooter];
    const end = Math.min(30, start + count);
    for (let i = start; i < end; i++) {
      queue.push({ shooter, idx: i, t: 0, dur: 0.24 });
    }
  }

  function instantFill(shooter, target = 30) {
    flushQueue();
    for (let i = st.shots[shooter]; i < target; i++) {
      commitShot(shooter, i, true);
    }
  }

  function checkStepCompletion() {
    if (st.step === 1 && st.phase === 'act') {
      if (st.shots.roboto >= 30 && st.shots.sihan >= 30 && !activeBall && queue.length === 0) {
        st.phase = 'result';
        playTone('win');
        renderUI();
      }
    } else if (st.step === 2 && st.phase === 'act') {
      if (st.shots.cyborg >= 30 && !activeBall && queue.length === 0) {
        st.phase = 'result';
        playTone('win');
        renderUI();
      }
    } else if (st.step === 3 && st.phase === 'act') {
      const allMatch = Object.keys(GRID_ANS).every(k => st.grid[k] === GRID_ANS[k]);
      if (allMatch && st.shots.sarah >= 30 && !activeBall && queue.length === 0) {
        st.gridDone = true;
        st.phase = 'result';
        playTone('win');
        renderUI();
      }
    }
  }

  function selectShooter(id) {
    st.shooter = id;
    renderUI();
  }

  function clearDots() {
    flushQueue();
    activeBall = null;
    popups = [];
    particles = [];
    ORDER.forEach(k => {
      st.shots[k] = 0;
      st.makes[k] = 0;
      st.dots[k] = [];
    });
    if (st.step === 3) {
      st.gridDone = false;
      if (st.phase === 'result') st.phase = 'act';
    }
    renderUI();
  }

  function retryStep() {
    clearDots();
    if (st.step === 1) {
      st.guess[1] = null;
      st.phase = 'guess';
      st.shooter = 'roboto';
    } else if (st.step === 2) {
      st.guess[2] = null;
      st.phase = 'guess';
      st.shooter = 'cyborg';
    } else {
      st.grid = { hh: null, hl: null, lh: null, ll: null };
      st.gridDone = false;
      st.phase = 'act';
      st.shooter = 'sarah';
    }
    renderUI();
  }

  function goStep(n) {
    flushQueue();
    st.step = Math.max(1, Math.min(3, n));
    if (st.step === 1) {
      st.phase = st.guess[1] ? (st.shots.roboto >= 30 && st.shots.sihan >= 30 ? 'result' : 'act') : 'guess';
      st.shooter = 'roboto';
    } else if (st.step === 2) {
      st.phase = st.guess[2] ? (st.shots.cyborg >= 30 ? 'result' : 'act') : 'guess';
      st.shooter = 'cyborg';
    } else {
      st.phase = st.gridDone ? 'result' : 'act';
      st.shooter = 'sarah';
    }
    renderUI();
  }

  function runDemo(fullStep = false) {
    if (st.step === 1) {
      if (!st.guess[1]) st.guess[1] = 'roboto';
      st.phase = 'act';
      if (fullStep) {
        instantFill('roboto', 30);
        instantFill('sihan', 30);
        st.shooter = 'sihan';
      } else {
        if (st.shots[st.shooter] < 30) {
          instantFill(st.shooter, 30);
        } else if (st.shots.roboto < 30) {
          st.shooter = 'roboto';
          instantFill('roboto', 30);
        } else if (st.shots.sihan < 30) {
          st.shooter = 'sihan';
          instantFill('sihan', 30);
        }
      }
    } else if (st.step === 2) {
      if (!st.guess[2]) st.guess[2] = 'precise';
      st.phase = 'act';
      st.shooter = 'cyborg';
      instantFill('cyborg', 30);
    } else {
      st.phase = 'act';
      if (fullStep) {
        instantFill('sarah', 30);
        st.grid = { ...GRID_ANS };
      } else if (st.shots[st.shooter] < 30) {
        instantFill(st.shooter, 30);
      } else {
        st.grid = { ...GRID_ANS };
      }
    }
    renderUI();
    checkStepCompletion();
  }

  function placeInCell(cellKey, shooterId) {
    if (st.step !== 3) return;
    // Remove shooter from any other cell first
    Object.keys(st.grid).forEach(k => {
      if (st.grid[k] === shooterId) st.grid[k] = null;
    });
    st.grid[cellKey] = shooterId;
    playTone(GRID_ANS[cellKey] === shooterId ? 'swish' : 'clank');
    renderUI();
    checkStepCompletion();
  }

  function renderUI() {
    tabBtns.forEach(b => b.classList.toggle('is-active', Number(b.dataset.step) === st.step));
    shooterBtns.forEach(b => b.classList.toggle('is-on', b.dataset.shooter === st.shooter));
    prevBtn.disabled = st.step === 1;
    nextBtn.disabled = st.step === 3;

    const cur = INFO[st.shooter];
    scoreMain.textContent = `${cur.name}：投 ${st.shots[st.shooter]} 球，進 ${st.makes[st.shooter]} 球`;
    scoreAll.textContent = `進球數：機器人 ${st.makes.roboto}｜莎拉 ${st.makes.sarah}｜賽博格 ${st.makes.cyborg}｜思瀚 ${st.makes.sihan}`;

    const isGuess = st.phase === 'guess';
    guessHint.classList.toggle('is-hidden', !isGuess);
    ctrlBtns.classList.toggle('is-hidden', isGuess);
    shoot10Btn.disabled = st.shots[st.shooter] >= 30;
    demoBtn.disabled = st.step === 3 ? (st.shots[st.shooter] >= 30 && st.gridDone) : (st.shots[st.shooter] >= 30 && st.phase === 'result');

    matrixCard.classList.toggle('is-hidden', st.step !== 3);
    if (st.step === 3) {
      cellEls.forEach(el => {
        const k = el.dataset.cell;
        const val = st.grid[k];
        el.classList.remove('is-ok', 'is-bad');
        if (val) {
          el.innerHTML = `${avatarSvg(val, 22)}<span>${INFO[val].name}</span>`;
          el.classList.add(GRID_ANS[k] === val ? 'is-ok' : 'is-bad');
        } else {
          el.textContent = '放入選手';
        }
      });
    }

    // Build message panel content
    if (st.step === 1) {
      if (st.phase === 'guess') {
        msgPanel.innerHTML = `
          <h3 class="step-title">① 準確：命中目標</h3>
          <p class="prompt-text">先猜猜看：四位選手裡，誰最準確？</p>
          <div class="choices">
            ${ORDER.map(id => `<button type="button" class="ck-ui-choice ${st.guess[1] === id ? 'is-selected' : ''}" data-guess="${id}">${avatarSvg(id, 22)}<span>${INFO[id].name}</span></button>`).join('')}
          </div>`;
      } else if (st.phase === 'act') {
        msgPanel.innerHTML = `
          <h3 class="step-title">① 準確：命中目標</h3>
          <p class="prompt-text">請選「機器人先生」和「思瀚」，按三次「投 10 球」（或按「示範」）各投 30 球。</p>
          <p class="prompt-text">目前進度：機器人先生 ${st.shots.roboto}/30 球，思瀚 ${st.shots.sihan}/30 球。</p>`;
      } else {
        const right = st.guess[1] === 'roboto';
        msgPanel.innerHTML = `
          <h3 class="step-title">① 準確：命中目標</h3>
          <div class="result-box ${right ? '' : 'is-miss'}">
            <div>${right ? '猜對了！' : '看看結果：'}機器人先生 30 中 30，每球都進：很準確！思瀚只進 7 球。</div>
            <div class="quote-line">課本說：「準確意味著『命中目標』。」</div>
          </div>`;
      }
    } else if (st.step === 2) {
      if (st.phase === 'guess') {
        msgPanel.innerHTML = `
          <h3 class="step-title">② 精確：落在一小團</h3>
          <p class="prompt-text">先猜猜看：賽博格一球都沒進，它精確嗎？</p>
          <div class="choices">
            <button type="button" class="ck-ui-choice ${st.guess[2] === 'precise' ? 'is-selected' : ''}" data-guess="precise">🎯 精確</button>
            <button type="button" class="ck-ui-choice ${st.guess[2] === 'imprecise' ? 'is-selected' : ''}" data-guess="imprecise">💫 不精確</button>
          </div>`;
      } else if (st.phase === 'act') {
        msgPanel.innerHTML = `
          <h3 class="step-title">② 精確：落在一小團</h3>
          <p class="prompt-text">讓「賽博格」投完 30 球（目前 ${st.shots.cyborg}/30 球），觀察所有落點的位置。</p>`;
      } else {
        const right = st.guess[2] === 'precise';
        msgPanel.innerHTML = `
          <h3 class="step-title">② 精確：落在一小團</h3>
          <div class="result-box ${right ? '' : 'is-miss'}">
            <div>${right ? '猜對了！' : '看看結果：'}賽博格的落點擠成一小團：很精確，但不準確！</div>
            <div class="quote-line">課本說：「精確意味著『落在狹窄的範圍內』。」</div>
          </div>`;
      }
    } else {
      if (st.phase === 'act') {
        const needSarah = st.shots.sarah < 30;
        msgPanel.innerHTML = `
          <h3 class="step-title">③ 四種組合</h3>
          <p class="prompt-text">${needSarah ? `先讓還沒投的「莎拉」投完 30 球（目前 ${st.shots.sarah}/30 球），再把四位選手放進下方表格。` : '莎拉投完 30 球了！請把四位選手放進下方表格的正確格子裡。'}</p>`;
      } else {
        msgPanel.innerHTML = `
          <h3 class="step-title">③ 四種組合</h3>
          <div class="result-box">
            <div>全部放對了！準確是命中目標，精確是落在很小的範圍裡。</div>
            <div class="quote-line">課本說：「準確意味著『命中目標』。精確意味著『落在狹窄的範圍內』。」</div>
          </div>`;
      }
    }
  }

  // Drawing helpers
  function drawRoundRect(x, y, w, h, r) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  }

  function drawSideView(box) {
    const { x, y, w, h } = box;
    g.save();
    g.beginPath();
    g.rect(x, y, w, h);
    g.clip();

    // Gym wall & floor background
    const wallH = h * 0.72;
    const wg = g.createLinearGradient(0, y, 0, y + wallH);
    wg.addColorStop(0, '#e8f3f4');
    wg.addColorStop(1, '#f7fbfb');
    g.fillStyle = wg;
    g.fillRect(x, y, w, wallH);

    // Subtle gym window
    g.fillStyle = 'rgba(255,255,255,0.75)';
    drawRoundRect(x + w * 0.14, y + h * 0.12, w * 0.34, h * 0.24, 6);
    g.fill();
    g.strokeStyle = '#cfe2e4';
    g.lineWidth = 1.5;
    g.stroke();

    // Wooden court floor
    const fg = g.createLinearGradient(0, y + wallH, 0, y + h);
    fg.addColorStop(0, '#e9c396');
    fg.addColorStop(1, '#d6a46e');
    g.fillStyle = fg;
    g.fillRect(x, y + wallH, w, h - wallH);
    g.strokeStyle = '#b98249';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(x, y + wallH);
    g.lineTo(x + w, y + wallH);
    g.stroke();

    // Free-throw line mark
    const shooterX = x + w * 0.24;
    const floorY = y + wallH + (h - wallH) * 0.42;
    g.strokeStyle = '#ffffff';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(shooterX + 10, floorY - 5);
    g.lineTo(shooterX + 22, floorY + 7);
    g.stroke();

    // Backboard, pole, rim & net on right side of side-view
    const hoopX = x + w * 0.75;
    const hoopY = y + h * 0.36;
    const boardX = hoopX + 16;
    // Pole
    g.fillStyle = '#5e7376';
    g.fillRect(boardX + 6, hoopY - 18, 7, floorY - (hoopY - 18));
    // Glass backboard
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.strokeStyle = '#1f555c';
    g.lineWidth = 2;
    drawRoundRect(boardX, hoopY - 34, 7, 46, 2);
    g.fill();
    g.stroke();
    // Net
    g.strokeStyle = '#ffffff';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(hoopX - 13, hoopY + 2);
    g.lineTo(hoopX - 8, hoopY + 22);
    g.lineTo(hoopX + 8, hoopY + 22);
    g.lineTo(hoopX + 13, hoopY + 2);
    g.moveTo(hoopX - 10, hoopY + 12);
    g.lineTo(hoopX + 10, hoopY + 12);
    g.stroke();
    // Rim
    g.strokeStyle = '#e8682c';
    g.lineWidth = 3.5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(hoopX - 14, hoopY);
    g.lineTo(boardX, hoopY);
    g.stroke();

    // Shooter character with idle breathing
    const info = INFO[st.shooter];
    const bob = reducedMotion ? 0 : Math.sin(clock * 3.2) * 1.8;
    const throwLift = activeBall && activeBall.t < 0.35 ? Math.sin((activeBall.t / 0.35) * Math.PI) * 8 : 0;

    // Shadow
    g.fillStyle = 'rgba(31,52,54,0.16)';
    g.beginPath();
    g.ellipse(shooterX, floorY + 2, 16, 4.5, 0, 0, Math.PI * 2);
    g.fill();

    // Legs
    g.strokeStyle = '#1f3436';
    g.lineWidth = 4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(shooterX - 5, floorY - 22);
    g.lineTo(shooterX - 6, floorY);
    g.moveTo(shooterX + 5, floorY - 22);
    g.lineTo(shooterX + 7, floorY);
    g.stroke();

    // Torso
    g.fillStyle = info.body;
    drawRoundRect(shooterX - 10, floorY - 46 + bob, 20, 26, 6);
    g.fill();

    // Head
    const headY = floorY - 58 + bob;
    g.fillStyle = info.skin;
    g.beginPath();
    g.arc(shooterX, headY, 11, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#1f3436';
    g.lineWidth = 1.5;
    g.stroke();

    // Hair / Robot details
    if (info.type === 'bot1') {
      g.fillStyle = '#1f555c';
      g.fillRect(shooterX - 7, headY - 3, 14, 5);
      g.beginPath();
      g.moveTo(shooterX, headY - 11);
      g.lineTo(shooterX, headY - 17);
      g.stroke();
      g.fillStyle = '#f2a28a';
      g.beginPath();
      g.arc(shooterX, headY - 18, 2.5, 0, Math.PI * 2);
      g.fill();
    } else if (info.type === 'bot2') {
      g.fillStyle = '#23192d';
      g.fillRect(shooterX - 7, headY - 3, 14, 5);
      g.fillStyle = '#ff7ad9';
      g.beginPath();
      g.arc(shooterX + 2, headY - 0.5, 2.2, 0, Math.PI * 2);
      g.fill();
    } else if (info.type === 'girl') {
      g.fillStyle = info.hair;
      g.beginPath();
      g.arc(shooterX - 11, headY - 4, 5, 0, Math.PI * 2);
      g.arc(shooterX, headY - 3, 10.5, Math.PI, 0);
      g.fill();
    } else {
      g.fillStyle = info.hair;
      g.beginPath();
      g.arc(shooterX, headY - 3, 10.5, Math.PI, 0);
      g.fill();
      g.fillStyle = '#2e9e5b';
      g.fillRect(shooterX - 10, headY - 5, 20, 3);
    }

    // Arm
    g.strokeStyle = info.skin;
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(shooterX + 4, floorY - 40 + bob);
    g.lineTo(shooterX + 15, floorY - 52 - throwLift + bob);
    g.stroke();

    // Side-view ball arc when shooting
    if (activeBall) {
      const p = Math.min(1, activeBall.t / activeBall.dur);
      const bx = shooterX + 16 + (hoopX - (shooterX + 16)) * p;
      const by = (floorY - 54) + (hoopY - (floorY - 54)) * p - Math.sin(p * Math.PI) * (h * 0.28);
      drawBasketball(bx, by, 6.5);
    } else {
      drawBasketball(shooterX + 17, floorY - 54 + bob, 6.5);
    }

    // Label badge
    g.fillStyle = 'rgba(255,255,255,0.85)';
    drawRoundRect(x + 8, y + 8, 92, 24, 8);
    g.fill();
    g.fillStyle = '#1f555c';
    g.font = '700 13px system-ui, sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText('側面投籃區', x + 16, y + 20);

    g.restore();
  }

  function drawBasketball(bx, by, r) {
    const bg = g.createRadialGradient(bx - r * 0.3, by - r * 0.3, r * 0.1, bx, by, r);
    bg.addColorStop(0, '#ff9e44');
    bg.addColorStop(1, '#d95b16');
    g.fillStyle = bg;
    g.beginPath();
    g.arc(bx, by, r, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#5c2408';
    g.lineWidth = 1;
    g.stroke();
  }

  function drawTopView(box) {
    const { x, y, w, h } = box;
    const { cx, cy, hoopR } = layout;
    g.save();
    g.beginPath();
    g.rect(x, y, w, h);
    g.clip();

    // Court top-down floor background
    const bg = g.createRadialGradient(cx, cy, hoopR * 0.2, cx, cy, Math.max(w, h) * 0.75);
    bg.addColorStop(0, '#fcf8f2');
    bg.addColorStop(1, '#efe4d4');
    g.fillStyle = bg;
    g.fillRect(x, y, w, h);

    // Key paint zone lines (subtle)
    g.strokeStyle = 'rgba(185,130,73,0.32)';
    g.lineWidth = 2;
    drawRoundRect(cx - hoopR * 1.65, cy - hoopR * 1.45, hoopR * 3.3, hoopR * 3.2, 12);
    g.stroke();

    // Backboard bar at top of hoop
    const boardY = cy - hoopR - 14;
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.strokeStyle = '#1f555c';
    g.lineWidth = 2.5;
    drawRoundRect(cx - hoopR * 1.35, boardY - 6, hoopR * 2.7, 8, 3);
    g.fill();
    g.stroke();
    // Neck connector
    g.fillStyle = '#e8682c';
    g.fillRect(cx - 5, boardY + 2, 10, 12);

    // Rim shake offset
    const sxOff = rimShake > 0 ? Math.sin(rimShake * 90) * 3 : 0;

    // Net shadow inside hoop
    g.fillStyle = 'rgba(31,52,54,0.06)';
    g.beginPath();
    g.arc(cx + sxOff, cy, hoopR, 0, Math.PI * 2);
    g.fill();

    // Orange hoop ring with highlight
    g.strokeStyle = '#e8682c';
    g.lineWidth = 7;
    g.beginPath();
    g.arc(cx + sxOff, cy, hoopR, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = '#ffab76';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(cx + sxOff, cy, hoopR - 1.5, Math.PI * 1.1, Math.PI * 1.75);
    g.stroke();

    // Center crosshair
    g.strokeStyle = '#1f555c';
    g.lineWidth = 1.8;
    g.beginPath();
    g.moveTo(cx - 8, cy);
    g.lineTo(cx + 8, cy);
    g.moveTo(cx, cy - 8);
    g.lineTo(cx, cy + 8);
    g.stroke();

    // Draw accumulated shot dots for all shooters
    ORDER.forEach(id => {
      const list = st.dots[id];
      if (!list.length) return;
      g.fillStyle = INFO[id].color;
      list.forEach(d => {
        const dx = cx + d.x * hoopR;
        const dy = cy + d.y * hoopR;
        g.beginPath();
        g.arc(dx, dy, 4.6, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = '#ffffff';
        g.lineWidth = 1.1;
        g.stroke();
      });
    });

    // Step 2: dashed circle enclosing Cyborg's tight cluster once shot
    if (st.step === 2 && st.dots.cyborg.length >= 10) {
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      st.dots.cyborg.forEach(d => {
        const px = cx + d.x * hoopR;
        const py = cy + d.y * hoopR;
        if (px < minX) minX = px;
        if (px > maxX) maxX = px;
        if (py < minY) minY = py;
        if (py > maxY) maxY = py;
      });
      const gx = (minX + maxX) / 2;
      const gy = (minY + maxY) / 2;
      const gr = Math.max(16, Math.hypot(maxX - minX, maxY - minY) * 0.65 + 6);
      g.save();
      g.setLineDash([5, 4]);
      g.strokeStyle = '#7b52ab';
      g.lineWidth = 2.5;
      g.beginPath();
      g.arc(gx, gy, gr, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    }

    // Active flying ball arc onto top-down hoop
    if (activeBall) {
      const shot = SHOT_BANK[activeBall.shooter][activeBall.idx];
      const p = Math.min(1, activeBall.t / activeBall.dur);
      const startX = cx;
      const startY = y + h + 14;
      const endX = cx + shot.x * hoopR;
      const endY = cy + shot.y * hoopR;
      const bx = startX + (endX - startX) * p;
      const by = startY + (endY - startY) * p;
      const scale = 1 + Math.sin(p * Math.PI) * 0.75;
      drawBasketball(bx, by, 7 * scale);
    }

    // Particles & "唰！" onomatopoeia popups
    particles.forEach(pt => {
      const alpha = Math.max(0, 1 - pt.t / pt.dur);
      g.fillStyle = pt.color;
      g.globalAlpha = alpha;
      g.beginPath();
      g.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
      g.fill();
    });
    g.globalAlpha = 1;

    popups.forEach(pop => {
      const p = pop.t / pop.dur;
      const sc = p < 0.25 ? 0.7 + (p / 0.25) * 0.5 : 1.2 - (p - 0.25) * 0.25;
      g.save();
      g.globalAlpha = Math.max(0, 1 - p * 1.1);
      g.translate(pop.x, pop.y - p * 18);
      g.scale(sc, sc);
      g.font = '800 18px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.strokeStyle = '#ffffff';
      g.lineWidth = 4;
      g.strokeText(pop.text, 0, 0);
      g.fillStyle = pop.color;
      g.fillText(pop.text, 0, 0);
      g.restore();
    });

    // Top-view badge
    g.fillStyle = 'rgba(255,255,255,0.85)';
    drawRoundRect(x + 8, y + 8, 118, 24, 8);
    g.fill();
    g.fillStyle = '#1f555c';
    g.font = '700 13px system-ui, sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText('籃框俯視落點圖', x + 16, y + 20);

    // Divider between side and top view
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.5;
    g.beginPath();
    if (layout.narrow) {
      g.moveTo(0, box.y);
      g.lineTo(cssW, box.y);
    } else {
      g.moveTo(box.x, 0);
      g.lineTo(box.x, cssH);
    }
    g.stroke();

    g.restore();
  }

  function renderCanvas() {
    g.clearRect(0, 0, cssW, cssH);
    drawSideView(layout.side);
    drawTopView(layout.top);
  }

  // Poster mode for preview thumbnail
  if (ctx.shot === 'poster') {
    instantFill('roboto', 15);
    instantFill('sarah', 15);
    instantFill('cyborg', 15);
    instantFill('sihan', 15);
    st.shooter = 'roboto';
    activeBall = { shooter: 'roboto', idx: 15, t: 0.13, dur: 0.24 };
    popups.push({ x: layout.cx + 22, y: layout.cy - 18, text: '唰！', color: INFO.roboto.color, t: 0.15, dur: 0.75 });
    renderUI();
    renderCanvas();
  } else {
    renderUI();
    renderCanvas();
  }

  // Tick loop
  const offTick = ctx.onTick(dtMs => {
    const dt = dtMs / 1000;
    clock += dt;
    if (rimShake > 0) rimShake = Math.max(0, rimShake - dt);

    if (!activeBall && queue.length > 0) {
      activeBall = queue.shift();
    }
    if (activeBall) {
      activeBall.t += dt;
      if (activeBall.t >= activeBall.dur) {
        const done = activeBall;
        activeBall = null;
        commitShot(done.shooter, done.idx, false);
        renderUI();
        checkStepCompletion();
      }
    }

    for (let i = popups.length - 1; i >= 0; i--) {
      popups[i].t += dt;
      if (popups[i].t >= popups[i].dur) popups.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.t += dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.t >= pt.dur) particles.splice(i, 1);
    }

    renderCanvas();
  });

  // Event listeners with ctx.signal
  const sig = { signal: ctx.signal };

  lab.addEventListener('click', e => {
    const tab = e.target.closest('[data-step]');
    if (tab) { playTone('click'); goStep(Number(tab.dataset.step)); return; }

    const guessBtn = e.target.closest('[data-guess]');
    if (guessBtn) {
      playTone('click');
      st.guess[st.step] = guessBtn.dataset.guess;
      st.phase = 'act';
      renderUI();
      return;
    }

    const actBtn = e.target.closest('[data-act]');
    if (actBtn) {
      const act = actBtn.dataset.act;
      if (act === 'mute') {
        if (ctx.audio) { ctx.audio.setEnabled(!ctx.audio.enabled); syncMuteIcon(); }
      } else if (act === 'shoot10') {
        playTone('click');
        enqueueShots(st.shooter, 10);
      } else if (act === 'demo') {
        playTone('click');
        runDemo(false);
      } else if (act === 'clear') {
        playTone('click');
        clearDots();
      } else if (act === 'retry') {
        playTone('click');
        retryStep();
      } else if (act === 'prev') {
        playTone('click');
        goStep(st.step - 1);
      } else if (act === 'next') {
        playTone('click');
        goStep(st.step + 1);
      }
      return;
    }

    const cell = e.target.closest('[data-cell]');
    if (cell && st.step === 3) {
      placeInCell(cell.dataset.cell, st.shooter);
    }
  }, sig);

  // Pointer drag & click on shooter buttons
  shooterBtns.forEach(btn => {
    btn.addEventListener('click', () => { if (st.shooter !== btn.dataset.shooter) selectShooter(btn.dataset.shooter); }, sig);
    btn.addEventListener('pointerdown', e => {
      const id = btn.dataset.shooter;
      selectShooter(id);
      playTone('click');
      if (st.step !== 3) return;
      dragShooter = id;
      btn.setPointerCapture(e.pointerId);
      const labRect = lab.getBoundingClientRect();
      ghostEl = document.createElement('div');
      ghostEl.className = 'drag-ghost';
      ghostEl.innerHTML = `${avatarSvg(id, 22)}<span>${INFO[id].name}</span>`;
      ghostEl.style.left = (e.clientX - labRect.left) + 'px';
      ghostEl.style.top = (e.clientY - labRect.top) + 'px';
      lab.appendChild(ghostEl);
    }, sig);

    btn.addEventListener('pointermove', e => {
      if (!dragShooter || !ghostEl) return;
      const labRect = lab.getBoundingClientRect();
      ghostEl.style.left = (e.clientX - labRect.left) + 'px';
      ghostEl.style.top = (e.clientY - labRect.top) + 'px';
      cellEls.forEach(c => {
        const r = c.getBoundingClientRect();
        const over = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        c.classList.toggle('is-hover', over);
      });
    }, sig);

    const endDrag = e => {
      if (!dragShooter) return;
      const id = dragShooter;
      dragShooter = null;
      if (ghostEl) { ghostEl.remove(); ghostEl = null; }
      cellEls.forEach(c => {
        c.classList.remove('is-hover');
        const r = c.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
          placeInCell(c.dataset.cell, id);
        }
      });
    };
    btn.addEventListener('pointerup', endDrag, sig);
    btn.addEventListener('pointercancel', endDrag, sig);
  });

  // Keyboard controls: 1-4 select shooter, Space = shoot 10, R = retry
  lab.addEventListener('keydown', e => {
    if (e.key >= '1' && e.key <= '4') {
      e.preventDefault();
      selectShooter(ORDER[Number(e.key) - 1]);
      playTone('click');
    } else if (e.code === 'Space' && e.target === canvas) {
      e.preventDefault();
      if (st.phase !== 'guess' && st.shots[st.shooter] < 30) {
        enqueueShots(st.shooter, 10);
      }
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      retryStep();
    }
  }, sig);

  function reset() {
    flushQueue();
    activeBall = null;
    popups = [];
    particles = [];
    st.step = 1;
    st.phase = 'guess';
    st.guess = { 1: null, 2: null };
    st.shooter = 'roboto';
    st.grid = { hh: null, hl: null, lh: null, ll: null };
    st.gridDone = false;
    ORDER.forEach(k => {
      st.shots[k] = 0;
      st.makes[k] = 0;
      st.dots[k] = [];
    });
    renderUI();
    renderCanvas();
  }

  function destroy() {
    flushQueue();
    ro.disconnect();
    if (typeof offTick === 'function') offTick();
    if (ctx.audio && ctx.audio.context && ctx.audio.context.state === 'running') {
      ctx.audio.context.suspend().catch(() => {});
    }
  }

  // Test hook
  (window.__labs ||= {})['L2_precision'] = {
    setStep(n) { goStep(Number(n)); },
    setParam(key, value) {
      if (key === 'shooter' && INFO[value]) selectShooter(value);
      if (key === 'guess') { st.guess[st.step] = value; st.phase = 'act'; renderUI(); }
    },
    run() { runDemo(true); },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        shooter: st.shooter,
        shots: { ...st.shots },
        makes: { ...st.makes },
        grid: { ...st.grid },
        gridDone: st.gridDone
      };
    }
  };

  return { reset, destroy };
}
