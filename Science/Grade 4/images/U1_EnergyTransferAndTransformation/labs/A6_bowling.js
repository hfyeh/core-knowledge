export const css = ".lab{--bg:#ffffff;--soft:#f4f8f8;--bd:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-soft:#e6f5f7;--acc:#f2a28a;--mot:#2f7fc1;--mot-lt:#b8d9f5;--snd:#8a5cc2;--snd-lt:#d7c3f0;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;background:var(--bg);color:var(--ink);border:1px solid var(--bd);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:100%;overflow:hidden;user-select:none;-webkit-user-select:none}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:6px;margin-bottom:10px;flex-wrap:nowrap}.lab.is-wide .lab-top{gap:8px}.steps{display:flex;gap:5px;flex:1;min-width:0;flex-wrap:nowrap}.lab.is-wide .steps{gap:6px}.step-btn{flex:1 1 auto;min-width:0;min-height:44px;padding:6px 6px;border-radius:11px;border:1px solid var(--bd);background:#fff;color:var(--muted);font-size:14px;font-weight:700;cursor:pointer;transition:background .15s,border-color .15s,transform .1s;white-space:nowrap}.lab.is-wide .step-btn{padding:6px 10px}.step-btn .lbl-full{display:none}.step-btn .lbl-short{display:inline}.lab.is-wide .step-btn .lbl-full{display:inline}.lab.is-wide .step-btn .lbl-short{display:none}.step-btn:hover{border-color:var(--pri)}.step-btn.active{background:var(--pri);color:#fff;border-color:var(--pri)}.mute-btn{min-width:44px;min-height:44px;border-radius:11px;border:1px solid var(--bd);background:#fff;font-size:18px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto}.stage-wrap{display:flex;flex-direction:column;gap:10px}.lab.is-wide .stage-wrap.has-side{display:grid;grid-template-columns:minmax(0,1fr) 220px;grid-template-rows:auto;gap:10px;align-items:stretch}.lab.is-wide .stage-wrap.has-side .canvas-box{grid-column:1;grid-row:1}.lab.is-wide .stage-wrap.has-side .side-panel{grid-column:2;grid-row:1;width:auto}.canvas-box{flex:1 1 auto;min-width:0;position:relative;border-radius:12px;overflow:hidden;border:1px solid var(--bd);background:#1b2530}.lab-canvas{display:block;width:100%;touch-action:none;outline:none;cursor:grab}.lab-canvas:active{cursor:grabbing}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--acc)}.side-panel{display:flex;flex-direction:column;gap:10px}.side-panel.hidden{display:none}.info-card{background:var(--soft);border:1px solid var(--bd);border-radius:12px;padding:10px 12px}.info-title{font-size:14px;font-weight:700;color:var(--pri);margin:0 0 8px;display:flex;align-items:center;justify-content:space-between}.pin-tri{display:flex;flex-direction:column;align-items:center;gap:5px;padding:4px 0 6px}.pin-row{display:flex;gap:8px;justify-content:center}.pin-dot{width:20px;height:20px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#e8eef0 75%);border:2.5px solid #d9423a;box-shadow:0 1px 3px rgba(0,0,0,.18);transition:transform .25s,opacity .25s,background .25s,border-color .25s}.pin-dot.down{background:#b8c2c4;border-color:#8c989b;opacity:.55;transform:scale(.82) rotate(32deg);box-shadow:none}.pin-count{text-align:center;font-size:15px;font-weight:800;color:var(--ink);margin-top:2px}.ebar-group{display:flex;flex-direction:column;gap:9px}.ebar-item{display:flex;flex-direction:column;gap:4px}.ebar-lbl{font-size:13px;font-weight:700;color:var(--ink);display:flex;align-items:center;gap:5px}.ebar-track{height:15px;border-radius:99px;background:#e2ecef;position:relative;overflow:hidden;border:1px solid #d0dfe3}.ebar-ghost,.ebar-fill{position:absolute;left:0;top:0;bottom:0;border-radius:99px;width:0%;transition:width 60ms linear}.ebar-ghost.mot{background:var(--mot-lt)}.ebar-fill.mot{background:var(--mot)}.ebar-ghost.snd{background:var(--snd-lt)}.ebar-fill.snd{background:var(--snd)}.ebar-note{font-size:12px;color:var(--muted);margin-top:6px;line-height:1.35;min-height:16px}.bottom{display:flex;flex-direction:column;gap:10px;margin-top:10px}.lab.is-wide .bottom{display:grid;grid-template-columns:minmax(0,1fr) 220px;align-items:stretch}.msg-col{min-width:0;display:flex;flex-direction:column}.ctrl-col{display:flex;flex-direction:column;gap:8px;min-width:0}.ctrl-ops{display:flex;flex-direction:column;gap:8px}.ctrl-ops:empty{display:none}.lab:not(.is-wide) .ctrl-ops{flex-direction:row;flex-wrap:wrap}.lab:not(.is-wide) .ctrl-ops .btn{flex:1 1 auto;white-space:nowrap;padding:8px 8px}.lab:not(.is-wide){display:flex;flex-direction:column;gap:10px}.lab:not(.is-wide) .lab-top{margin-bottom:0}.lab:not(.is-wide) .stage-wrap,.lab:not(.is-wide) .bottom,.lab:not(.is-wide) .ctrl-col{display:contents}.lab:not(.is-wide) .canvas-box{order:1}.lab:not(.is-wide) .msg-col{order:2}.lab:not(.is-wide) .ctrl-ops{order:3}.lab:not(.is-wide) .side-panel{order:4}.lab:not(.is-wide) .side-panel.hidden{display:none}.lab:not(.is-wide) .nav-row{order:5;margin-top:0}.panel{flex:1 1 auto;margin-top:0;background:var(--soft);border:1px solid var(--bd);border-radius:12px;padding:12px 14px}.panel-msg{font-size:15px;line-height:1.5;margin:0 0 10px}.panel-msg strong{color:var(--pri)}.tb-quote{margin:6px 0 0;padding:7px 10px;border-left:4px solid var(--pri);background:var(--pri-soft);border-radius:0 8px 8px 0;font-size:14px;line-height:1.45;color:var(--ink)}.btn-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.btn{min-height:44px;padding:8px 14px;border-radius:11px;border:1px solid var(--bd);background:#fff;color:var(--ink);font-size:15px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:transform .1s,background .15s,border-color .15s}.btn:hover:not(:disabled){border-color:var(--pri)}.btn:active:not(:disabled){transform:scale(.98)}.btn:disabled{opacity:.45;cursor:not-allowed}.btn-op{background:var(--pri-soft);border:1.5px solid var(--pri);color:var(--pri)}.btn-op:hover:not(:disabled){background:#d4edf0}.btn-next{background:var(--pri);color:#fff;border-color:var(--pri)}.btn-next:hover:not(:disabled){background:#17444a;border-color:#17444a;color:#fff}.btn-prev{color:var(--pri)}.guess-btn{flex:1 1 110px;border-width:1.5px}.records{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.rec-card{flex:1 1 160px;background:#fff;border:1.5px solid var(--bd);border-radius:10px;padding:8px 10px}.rec-card.hi{border-color:var(--pri);background:var(--pri-soft)}.rec-head{font-size:14px;font-weight:800;color:var(--ink);margin-bottom:5px}.rec-pins{display:flex;gap:4px;flex-wrap:wrap;align-items:center}.mini-pin{width:11px;height:11px;border-radius:50%;background:#fff;border:2px solid #d9423a}.mini-pin.down{background:#b5bfc2;border-color:#8b9699;opacity:.55}.nav-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto}.nav-row .btn{min-width:0;padding:8px 6px;white-space:nowrap}.kbd-hint{display:none;font-size:12px;color:var(--muted);margin-top:6px}.lab.is-wide .kbd-hint{display:block}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"steps\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"step-btn active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\"><span class=\"lbl-full\">① 慢慢滾</span><span class=\"lbl-short\">① 慢慢滾</span></button><button type=\"button\" class=\"step-btn\" data-step=\"2\" role=\"tab\" aria-selected=\"false\"><span class=\"lbl-full\">② 用力丟</span><span class=\"lbl-short\">② 用力</span></button></div><button type=\"button\" class=\"mute-btn\" data-mute aria-label=\"開關聲音\" title=\"開關聲音\">🔊</button></div><div class=\"stage-wrap has-side\" data-stage-wrap><div class=\"canvas-box\"><canvas class=\"lab-canvas\" data-canvas tabindex=\"0\" aria-label=\"保齡球與球瓶互動實驗場景\"></canvas></div><div class=\"side-panel\" data-side><div class=\"info-card\"><div class=\"info-title\"><span>🎳 球瓶狀態</span></div><div class=\"pin-tri\" data-pin-tri></div><div class=\"pin-count\" data-pin-count>球瓶都站好囉！</div></div><div class=\"info-card\"><div class=\"info-title\"><span>⚡ 能量變化</span></div><div class=\"ebar-group\"><div class=\"ebar-item\"><div class=\"ebar-lbl\"><span style=\"color:#2f7fc1\">➤</span> 保齡球的運動能量</div><div class=\"ebar-track\"><div class=\"ebar-ghost mot\" data-bar=\"ball-before\"></div><div class=\"ebar-fill mot\" data-bar=\"ball-now\"></div></div></div><div class=\"ebar-item\"><div class=\"ebar-lbl\"><span style=\"color:#2f7fc1\">🎳</span> 球瓶的運動能量</div><div class=\"ebar-track\"><div class=\"ebar-ghost mot\" data-bar=\"pin-peak\"></div><div class=\"ebar-fill mot\" data-bar=\"pin-now\"></div></div></div><div class=\"ebar-item\"><div class=\"ebar-lbl\"><span style=\"color:#8a5cc2\">〰</span> 聲音</div><div class=\"ebar-track\"><div class=\"ebar-ghost snd\" data-bar=\"snd-peak\"></div><div class=\"ebar-fill snd\" data-bar=\"snd-now\"></div></div></div></div><div class=\"ebar-note\" data-ebar-note>淡色＝撞前，深色＝撞後剩下</div></div></div></div><div class=\"bottom\"><div class=\"msg-col\"><div class=\"panel\" data-panel></div><div class=\"kbd-hint\" data-kbd-hint></div></div><div class=\"ctrl-col\"><div class=\"ctrl-ops\" data-ops></div><div class=\"nav-row\"><button type=\"button\" class=\"btn btn-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"btn btn-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const M = ctx.Matter;
  const sig = { signal: ctx.signal };
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const labEl = root.querySelector('.lab');
  const stageWrap = root.querySelector('[data-stage-wrap]');
  const canvas = root.querySelector('[data-canvas]');
  const g = canvas.getContext('2d');
  const sideEl = root.querySelector('[data-side]');
  const pinTriEl = root.querySelector('[data-pin-tri]');
  const pinCountEl = root.querySelector('[data-pin-count]');
  const ebarNoteEl = root.querySelector('[data-ebar-note]');
  const panelEl = root.querySelector('[data-panel]');
  const opsEl = root.querySelector('[data-ops]');
  const muteBtn = root.querySelector('[data-mute]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const kbdHintEl = root.querySelector('[data-kbd-hint]');
  const stepBtns = [...root.querySelectorAll('.step-btn')];
  const barEls = {
    ballBefore: root.querySelector('[data-bar="ball-before"]'),
    ballNow: root.querySelector('[data-bar="ball-now"]'),
    pinPeak: root.querySelector('[data-bar="pin-peak"]'),
    pinNow: root.querySelector('[data-bar="pin-now"]'),
    sndPeak: root.querySelector('[data-bar="snd-peak"]'),
    sndNow: root.querySelector('[data-bar="snd-now"]')
  };

  const pinIconEls = new Array(10);
  const pinRowMap = [[6, 7, 8, 9], [3, 4, 5], [1, 2], [0]];
  pinRowMap.forEach(row => {
    const rEl = document.createElement('div');
    rEl.className = 'pin-row';
    row.forEach(idx => {
      const d = document.createElement('div');
      d.className = 'pin-dot';
      pinIconEls[idx] = d;
      rEl.appendChild(d);
    });
    pinTriEl.appendChild(rEl);
  });

  const SCALE = 200;
  const LANE_W = 1.05;
  const LANE_HALF = LANE_W / 2;
  const GUTTER_OUT = 0.66;
  const KICK_X = 0.585;
  const PIT_Y = 0.34;
  const LANE_LEN = 3.05;
  const BALL_R = 0.109;
  const BALL_MASS = 7.0;
  const PIN_R = 0.06;
  const PIN_MASS = 1.5;
  const PIN_SPACING = 0.305;
  const PIN_ROW_DY = PIN_SPACING * Math.sin(Math.PI / 3);
  const HEAD_PIN_Y = 1.32;
  const BALL_START_Y = 2.66;
  const SLOW_SPD = 3.0;
  const HARD_SPD = 8.0;
  const MAX_SPD = 9.0;
  const CAT_BALL = 0x0001;
  const CAT_PIN = 0x0002;
  const CAT_WALL = 0x0004;
  const CAT_KICK = 0x0008;

  let VEL_PER_MPS = SCALE / 120;
  if (M) {
    const ce = M.Engine.create({ gravity: { x: 0, y: 0 } });
    const cb = M.Bodies.circle(0, 0, 10, { frictionAir: 0 });
    M.Composite.add(ce.world, cb);
    M.Engine.update(ce, 1000 / 120);
    M.Engine.update(ce, 1000 / 120);
    M.Body.setVelocity(cb, { x: 10, y: 0 });
    M.Engine.update(ce, 1000 / 120);
    const dx = cb.position.x || 10;
    VEL_PER_MPS = SCALE / (dx * 12);
    M.World.clear(ce.world, false);
    M.Engine.clear(ce);
  }

  const PIN_BASE = [];
  for (let r = 0; r < 4; r++) {
    const count = r + 1;
    const y = HEAD_PIN_Y - r * PIN_ROW_DY;
    for (let i = 0; i < count; i++) {
      const x = (i - (count - 1) / 2) * PIN_SPACING;
      PIN_BASE.push({ x, y, row: r });
    }
  }

  let step = 1;
  let phase = 'guess';
  let guesses = { 1: null, 2: null, 3: null };
  let records = [];
  let ballXParam = 0;
  let customSpeed = null;
  let customS3 = { blue: 4.0, red: 2.0 };
  let engine = null;
  let ballBody = null;
  let ballState = {
    x: 0, y: BALL_START_Y, vx: 0, vy: 0, rot: 0,
    launched: false, inPit: false, pitT: 0, speedBefore: 0, speedAfter: 0, hitAny: false
  };
  let pins = [];
  let dropAnim = 0;
  let dropPlayed = [false, false, false, false];
  let rollTime = 0;
  let settleTimer = 0;
  let firstImpactT = -1;
  let posterReady = false;

  const S3_HALF = 2.6;
  const S3_BALL_R = 0.22;
  let s3 = {
    b1: { x: -1.45, v: 0, rot: 0, moved: false },
    b2: { x: 1.45, v: 0, rot: 0, moved: false },
    collided: false,
    colX: 0,
    slowMoTimer: 0,
    runTime: 0,
    arrows: { blueBefore: 0, redBefore: 0, blueAfter: 0, redAfter: 0 },
    trail1Pre: [], trail2Pre: [], trail1Post: [], trail2Post: []
  };

  let eDisp = { ballBefore: 0, ballNow: 0, pinPeak: 0, pinNow: 0, sndPeak: 0, sndNow: 0, frozen: false };
  let sparks = [];
  let pops = [];
  let waves = [];
  let flowDots = [];
  let shake = 0;
  let flash = 0;
  let idleT = 0;

  let recFrames = [];
  let recEvents = [];
  let replay = { active: false, t: 0, startT: 0, endT: 0, evIdx: 0, mode: 1 };

  let drag = { active: false, id: null, target: null, hist: [] };

  let cssW = 360, cssH = 450, dpr = 1;
  let laneRect = { x: 0, y: 0, w: 0, h: 0, pxPerM: 100 };

  let rumble = null;
  let lastClackT = 0;

  function getAC() {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return null;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    return ac;
  }

  function updateRumble(speed) {
    const ac = getAC();
    if (!ac || speed < 0.15) {
      if (rumble) {
        try {
          rumble.gain.gain.setTargetAtTime(0.0001, ac ? ac.currentTime : 0, 0.04);
        } catch (_) {}
      }
      return;
    }
    if (!rumble) {
      try {
        const buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
        const d = buf.getChannelData(0);
        let b0 = 0;
        for (let i = 0; i < d.length; i++) {
          b0 = 0.96 * b0 + (Math.random() * 2 - 1) * 0.25;
          d[i] = b0;
        }
        const src = ac.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const flt = ac.createBiquadFilter();
        flt.type = 'lowpass';
        flt.frequency.value = 120;
        const gain = ac.createGain();
        gain.gain.value = 0.0001;
        src.connect(flt);
        flt.connect(gain);
        gain.connect(ac.destination);
        src.start();
        rumble = { src, flt, gain };
      } catch (_) { return; }
    }
    const norm = Math.min(1, speed / 8.5);
    const t = ac.currentTime;
    rumble.flt.frequency.setTargetAtTime(75 + norm * 95, t, 0.05);
    rumble.gain.gain.setTargetAtTime(0.03 + norm * 0.16, t, 0.04);
  }

  function stopRumble() {
    if (!rumble) return;
    try {
      rumble.src.stop();
      rumble.src.disconnect();
      rumble.gain.disconnect();
    } catch (_) {}
    rumble = null;
  }

  function playWoodClack(strength, pitchVar = 0) {
    const ac = getAC();
    if (!ac) return;
    const now = ac.currentTime;
    if (now - lastClackT < 0.014) return;
    lastClackT = now;
    const vol = Math.min(0.42, Math.max(0.04, strength * 0.35));
    const f1 = 470 + pitchVar * 120 + Math.random() * 90;
    const f2 = 1080 + pitchVar * 210 + Math.random() * 180;
    [f1, f2].forEach((freq, i) => {
      const osc = ac.createOscillator();
      const gNode = ac.createGain();
      osc.type = i ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + 0.065);
      gNode.gain.setValueAtTime(vol * (i ? 0.55 : 0.9), now);
      gNode.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gNode);
      gNode.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.075);
    });
    const len = Math.floor(ac.sampleRate * 0.025);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const ns = ac.createBufferSource();
    ns.buffer = buf;
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1350;
    bp.Q.value = 1.8;
    const ng = ac.createGain();
    ng.gain.setValueAtTime(vol * 0.8, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.025);
    ns.connect(bp);
    bp.connect(ng);
    ng.connect(ac.destination);
    ns.start(now);
  }

  function playBallBoom(strength) {
    const ac = getAC();
    if (!ac) return;
    const now = ac.currentTime;
    const vol = Math.min(0.45, Math.max(0.12, strength * 0.38));
    [[210, 0.14], [580, 0.06]].forEach(([f, dur]) => {
      const o = ac.createOscillator();
      const gn = ac.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f, now);
      o.frequency.exponentialRampToValueAtTime(f * 0.45, now + dur);
      gn.gain.setValueAtTime(vol, now);
      gn.gain.exponentialRampToValueAtTime(0.001, now + dur);
      o.connect(gn);
      gn.connect(ac.destination);
      o.start(now);
      o.stop(now + dur + 0.01);
    });
  }

  function syncMuteUI() {
    const on = !!(ctx.audio && ctx.audio.enabled);
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-pressed', String(!on));
    if (!on) stopRumble();
  }
  syncMuteUI();

  function eToPct(joules) {
    if (joules <= 0.1) return 0;
    return Math.min(100, Math.pow(joules / 235, 0.56) * 100);
  }

  function updateEnergyBarsUI() {
    barEls.ballBefore.style.width = `${eDisp.ballBefore.toFixed(1)}%`;
    barEls.ballNow.style.width = `${eDisp.ballNow.toFixed(1)}%`;
    barEls.pinPeak.style.width = `${eDisp.pinPeak.toFixed(1)}%`;
    barEls.pinNow.style.width = `${eDisp.pinNow.toFixed(1)}%`;
    barEls.sndPeak.style.width = `${eDisp.sndPeak.toFixed(1)}%`;
    barEls.sndNow.style.width = `${eDisp.sndNow.toFixed(1)}%`;
    ebarNoteEl.textContent = eDisp.frozen
      ? '保留這一球：淡色＝撞前，深色＝撞後剩下'
      : '滾動時觀察藍色能量怎麼傳給球瓶！';
  }

  function updatePinIconsUI() {
    let downCount = 0;
    for (let i = 0; i < 10; i++) {
      const isDown = !!(pins[i] && pins[i].down);
      if (isDown) downCount++;
      pinIconEls[i].classList.toggle('down', isDown);
    }
    if (phase === 'done') {
      pinCountEl.textContent = downCount === 0 ? '一支都沒倒！' : `倒了 ${downCount} 支！`;
    } else if (downCount > 0) {
      pinCountEl.textContent = `倒了 ${downCount} 支`;
    } else {
      pinCountEl.textContent = '10 支球瓶都站好囉';
    }
    return downCount;
  }

  function spawnSparks(x, y, count, color = '#ffe082', speedScale = 1) {
    const n = reduceMotion ? Math.min(2, count) : count;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = (45 + Math.random() * 115) * speedScale;
      sparks.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        r: 2 + Math.random() * 3, life: 0.25 + Math.random() * 0.22, maxLife: 0.47, color
      });
    }
  }

  function spawnPop(x, y, text, size) {
    pops.push({ x, y, text, size, life: 0.68, maxLife: 0.68 });
  }

  function spawnWave(x, y, maxR) {
    waves.push({ x, y, r: 8, maxR, life: 0.45, maxLife: 0.45 });
  }

  function spawnFlow(x1, y1, x2, y2, count = 6) {
    for (let i = 0; i < count; i++) {
      flowDots.push({
        x1, y1, x2, y2,
        t: -i * 0.06, dur: 0.36,
        cx: (x1 + x2) / 2 + (Math.random() - 0.5) * 18,
        cy: (y1 + y2) / 2 + (Math.random() - 0.5) * 18
      });
    }
  }

  function wToC(wx, wy) {
    return {
      x: laneRect.x + laneRect.w / 2 + wx * laneRect.pxPerM,
      y: laneRect.y + wy * laneRect.pxPerM
    };
  }
  function cToW(cx, cy) {
    return {
      x: (cx - (laneRect.x + laneRect.w / 2)) / laneRect.pxPerM,
      y: (cy - laneRect.y) / laneRect.pxPerM
    };
  }
  function s3XToC(wx) {
    const pad = Math.max(28, cssW * 0.08);
    const span = cssW - pad * 2;
    return pad + ((wx + S3_HALF) / (S3_HALF * 2)) * span;
  }
  function s3CToX(cx) {
    const pad = Math.max(28, cssW * 0.08);
    const span = cssW - pad * 2;
    return ((cx - pad) / span) * (S3_HALF * 2) - S3_HALF;
  }

  function clearEngine() {
    if (engine && M) {
      M.World.clear(engine.world, false);
      M.Engine.clear(engine);
    }
    engine = null;
    ballBody = null;
  }

  function buildAlley(withDrop = false, seedJitter = true) {
    clearEngine();
    stopRumble();
    sparks = []; pops = []; waves = []; flowDots = [];
    shake = 0; flash = 0;
    rollTime = 0; settleTimer = 0; firstImpactT = -1;
    recFrames = []; recEvents = [];
    replay.active = false;

    if (!M) return;
    engine = M.Engine.create({ gravity: { x: 0, y: 0 }, positionIterations: 8, velocityIterations: 6 });

    const wallH = (LANE_LEN + 1.0) * SCALE;
    const wallCY = (LANE_LEN / 2) * SCALE;
    const wallT = 40;
    const wallOpts = {
      isStatic: true, restitution: 0.45, friction: 0.05,
      collisionFilter: { category: CAT_WALL, mask: CAT_BALL | CAT_PIN }
    };
    const leftWall = M.Bodies.rectangle(-GUTTER_OUT * SCALE - wallT / 2, wallCY, wallT, wallH, wallOpts);
    const rightWall = M.Bodies.rectangle(GUTTER_OUT * SCALE + wallT / 2, wallCY, wallT, wallH, wallOpts);

    const kickH = 1.45 * SCALE;
    const kickCY = 0.85 * SCALE;
    const kickOpts = {
      isStatic: true, restitution: 0.58, friction: 0.02,
      collisionFilter: { category: CAT_KICK, mask: CAT_PIN }
    };
    const leftKick = M.Bodies.rectangle(-KICK_X * SCALE - wallT / 2, kickCY, wallT, kickH, kickOpts);
    const rightKick = M.Bodies.rectangle(KICK_X * SCALE + wallT / 2, kickCY, wallT, kickH, kickOpts);

    const startX = Math.max(-LANE_HALF + BALL_R, Math.min(LANE_HALF - BALL_R, ballXParam));
    ballBody = M.Bodies.circle(startX * SCALE, BALL_START_Y * SCALE, BALL_R * SCALE, {
      mass: BALL_MASS,
      restitution: 0.6,
      friction: 0.02,
      frictionAir: 0,
      label: 'ball',
      collisionFilter: { category: CAT_BALL, mask: CAT_PIN | CAT_WALL }
    });
    M.Body.setMass(ballBody, BALL_MASS);

    ballState = {
      x: startX, y: BALL_START_Y, vx: 0, vy: 0, rot: 0,
      launched: false, inPit: false, pitT: 0, speedBefore: 0, speedAfter: 0, hitAny: false
    };

    pins = PIN_BASE.map((p, idx) => {
      const jx = seedJitter ? (Math.random() - 0.5) * 0.011 : 0;
      const jy = seedJitter ? (Math.random() - 0.5) * 0.011 : 0;
      const x = p.x + jx, y = p.y + jy;
      const body = M.Bodies.circle(x * SCALE, y * SCALE, PIN_R * SCALE, {
        mass: PIN_MASS,
        restitution: 0.55,
        friction: 0.04,
        frictionAir: 0,
        label: `pin_${idx}`,
        collisionFilter: { category: CAT_PIN, mask: CAT_BALL | CAT_PIN | CAT_WALL | CAT_KICK }
      });
      M.Body.setMass(body, PIN_MASS);
      return {
        idx, row: p.row, body, x0: x, y0: y, x, y, vx: 0, vy: 0,
        ang: -Math.PI / 2, down: false, swapped: false, fallDelay: 0,
        fallT: 0, inPit: false, pitT: 0, hitSpeed: 0
      };
    });

    M.Composite.add(engine.world, [
      leftWall, rightWall, leftKick, rightKick,
      ballBody, ...pins.map(p => p.body)
    ]);

    M.Events.on(engine, 'collisionStart', ev => {
      if (!ballState.launched) return;
      for (const pair of ev.pairs) {
        const a = pair.bodyA, b = pair.bodyB;
        const isBall = a === ballBody || b === ballBody;
        const pinA = pins.find(p => p.body === a);
        const pinB = pins.find(p => p.body === b);
        if (!pinA && !pinB) continue;

        const rvx = (a.velocity.x - b.velocity.x) / VEL_PER_MPS;
        const rvy = (a.velocity.y - b.velocity.y) / VEL_PER_MPS;
        const relSpd = Math.hypot(rvx, rvy);
        if (relSpd < 0.35) continue;

        const mx = (a.position.x + b.position.x) / (2 * SCALE);
        const my = (a.position.y + b.position.y) / (2 * SCALE);
        const pt = wToC(mx, my);
        const str = Math.min(1.3, relSpd / 6.5);

        // Collisions the reader cannot see (off the top of the view, or after the ball has rolled out of view)
        // make no sound and add nothing to the sound bar.
        if (pt.x < 0 || pt.x > cssW || pt.y < 0 || pt.y > cssH) continue;
        if (isBall && ballBody && wToC(ballBody.position.x / SCALE, ballBody.position.y / SCALE).y < 0) continue;

        playWoodClack(str, isBall ? -0.15 : 0.25);

        const sndVal = Math.min(100, (relSpd / 8.5) * 92 + (isBall ? 14 : 6));
        eDisp.sndNow = Math.max(eDisp.sndNow, sndVal);
        eDisp.sndPeak = Math.max(eDisp.sndPeak, sndVal);

        if (isBall) {
          if (!ballState.hitAny) {
            ballState.hitAny = true;
            firstImpactT = rollTime;
            const popSize = Math.round(18 + Math.min(18, ballState.speedBefore * 2.1));
            spawnPop(pt.x, pt.y - 16, '匡啷！', popSize);
            recEvents.push({ t: rollTime, type: 'boom', wx: mx, wy: my, str, size: popSize });
            if (!reduceMotion) {
              shake = Math.max(shake, Math.min(9, ballState.speedBefore * 1.05));
              flash = Math.min(0.45, ballState.speedBefore * 0.05);
            }
          }
          const hitPin = pinA || pinB;
          if (hitPin) {
            const pPos = wToC(hitPin.body.position.x / SCALE, hitPin.body.position.y / SCALE);
            const bPos = wToC(ballBody.position.x / SCALE, ballBody.position.y / SCALE);
            spawnFlow(bPos.x, bPos.y, pPos.x, pPos.y, Math.min(8, Math.ceil(relSpd)));
            recEvents.push({
              t: rollTime, type: 'flow',
              wx1: ballBody.position.x / SCALE, wy1: ballBody.position.y / SCALE,
              wx2: hitPin.body.position.x / SCALE, wy2: hitPin.body.position.y / SCALE, str
            });
          }
          spawnSparks(pt.x, pt.y, Math.ceil(4 + str * 6), '#ffe082', 0.8 + str * 0.5);
          spawnWave(pt.x, pt.y, 26 + str * 48);
        } else if (relSpd > 0.9) {
          spawnSparks(pt.x, pt.y, Math.ceil(2 + str * 4), '#ffd59e', 0.6 + str * 0.4);
          spawnWave(pt.x, pt.y, 18 + str * 30);
          recEvents.push({ t: rollTime, type: 'clack', wx: mx, wy: my, str });
        }
      }
    });

    M.Engine.update(engine, 1000 / 120);
    M.Engine.update(engine, 1000 / 120);

    dropAnim = withDrop ? 0.55 : 0;
    dropPlayed = [false, false, false, false];

    if (!eDisp.frozen) {
      eDisp = { ballBefore: 0, ballNow: 0, pinPeak: 0, pinNow: 0, sndPeak: 0, sndNow: 0, frozen: false };
    }
    updatePinIconsUI();
    updateEnergyBarsUI();
  }

  function launchBall(vxMps, vyMps) {
    if (!engine || !ballBody) return;
    dropAnim = 0;
    replay.active = false;
    let spd = Math.hypot(vxMps, vyMps);
    if (spd > MAX_SPD) {
      const k = MAX_SPD / spd;
      vxMps *= k; vyMps *= k; spd = MAX_SPD;
    }
    eDisp = {
      ballBefore: eToPct(0.5 * BALL_MASS * spd * spd),
      ballNow: eToPct(0.5 * BALL_MASS * spd * spd),
      pinPeak: 0, pinNow: 0, sndPeak: 0, sndNow: 0, frozen: false
    };
    ballState.launched = true;
    ballState.inPit = false;
    ballState.pitT = 0;
    ballState.speedBefore = spd;
    ballState.speedAfter = spd;
    ballState.hitAny = false;
    rollTime = 0;
    settleTimer = 0;
    firstImpactT = -1;
    recFrames = [];
    recEvents = [];
    M.Body.setVelocity(ballBody, { x: vxMps * VEL_PER_MPS, y: vyMps * VEL_PER_MPS });
    phase = 'rolling';
    updateEnergyBarsUI();
    renderPanel();
  }

  function convertPinToCapsule(p) {
    if (!engine || p.swapped || p.inPit) return;
    p.swapped = true;
    const pos = { x: p.body.position.x, y: p.body.position.y };
    const vel = { x: p.body.velocity.x, y: p.body.velocity.y };
    const spd = Math.hypot(vel.x, vel.y) / VEL_PER_MPS;
    const ang = spd > 0.2 ? Math.atan2(vel.y, vel.x) : p.ang;
    M.Composite.remove(engine.world, p.body);
    const cap = M.Bodies.rectangle(pos.x, pos.y, 0.26 * SCALE, 0.092 * SCALE, {
      chamfer: { radius: 0.045 * SCALE },
      mass: PIN_MASS,
      restitution: 0.5,
      friction: 0.04,
      frictionAir: 0,
      angle: ang,
      label: `pin_${p.idx}`,
      collisionFilter: { category: CAT_PIN, mask: CAT_BALL | CAT_PIN | CAT_WALL | CAT_KICK }
    });
    M.Body.setMass(cap, PIN_MASS);
    M.Body.setVelocity(cap, vel);
    const dir = (p.idx % 2 === 0 ? 1 : -1) * (pos.x >= 0 ? 1 : -1);
    const spin = spd > 2.0 ? dir * Math.min(0.28, (spd - 1.2) * 0.055) : dir * 0.015;
    M.Body.setAngularVelocity(cap, spin);
    M.Composite.add(engine.world, cap);
    p.body = cap;
    p.ang = ang;
  }

  function stepBowlingPhysics() {
    if (!engine || !ballState.launched) return;
    const subDt = 1 / 120;

    for (let s = 0; s < 2; s++) {
      if (ballBody && !ballState.inPit) {
        const vx = ballBody.velocity.x / VEL_PER_MPS;
        const vy = ballBody.velocity.y / VEL_PER_MPS;
        const bx = ballBody.position.x / SCALE;
        const decay = Math.exp(-0.14 * subDt);
        let nvx = vx * decay;
        let nvy = vy * decay;
        if (Math.abs(bx) > LANE_HALF) {
          const targetX = Math.sign(bx) * (LANE_HALF + 0.068);
          nvx = (targetX - bx) * 6;
        }
        M.Body.setVelocity(ballBody, { x: nvx * VEL_PER_MPS, y: nvy * VEL_PER_MPS });
      }

      for (const p of pins) {
        if (p.inPit) continue;
        const k = p.down ? 2.15 : 5.2;
        const dec = Math.exp(-k * subDt);
        M.Body.setVelocity(p.body, { x: p.body.velocity.x * dec, y: p.body.velocity.y * dec });
        if (p.swapped) M.Body.setAngularVelocity(p.body, p.body.angularVelocity * Math.exp(-2.2 * subDt));
      }

      M.Engine.update(engine, 1000 / 120);
      rollTime += subDt;

      if (ballBody && !ballState.inPit) {
        ballState.x = ballBody.position.x / SCALE;
        ballState.y = ballBody.position.y / SCALE;
        ballState.vx = ballBody.velocity.x / VEL_PER_MPS;
        ballState.vy = ballBody.velocity.y / VEL_PER_MPS;
        const bSpd = Math.hypot(ballState.vx, ballState.vy);
        ballState.rot += bSpd * subDt / BALL_R;
        if (ballState.hitAny && ballState.y < 0.62) {
          ballState.speedAfter = bSpd;
        }
        if (ballState.y < PIT_Y) {
          ballState.inPit = true;
          ballState.speedAfter = bSpd;
          M.Composite.remove(engine.world, ballBody);
          ballBody = null;
        }
      }

      for (const p of pins) {
        if (p.inPit) continue;
        p.x = p.body.position.x / SCALE;
        p.y = p.body.position.y / SCALE;
        p.vx = p.body.velocity.x / VEL_PER_MPS;
        p.vy = p.body.velocity.y / VEL_PER_MPS;
        const spd = Math.hypot(p.vx, p.vy);
        const disp = Math.hypot(p.x - p.x0, p.y - p.y0);
        if (!p.down && (spd > 1.2 || disp > PIN_R)) {
          p.down = true;
          p.hitSpeed = spd;
          p.ang = spd > 0.15 ? Math.atan2(p.vy, p.vx) : Math.atan2(p.y - p.y0, p.x - p.x0);
          p.fallDelay = 0.045;
        }
        if (p.down) {
          p.fallT = Math.min(1, p.fallT + subDt * 6);
          if (!p.swapped) {
            p.fallDelay -= subDt;
            if (p.fallDelay <= 0) convertPinToCapsule(p);
          } else {
            p.ang = p.body.angle;
          }
        }
        if (p.y < PIT_Y) {
          p.inPit = true;
          p.down = true;
          M.Composite.remove(engine.world, p.body);
        }
      }
    }

    if (ballState.inPit && ballState.pitT < 1) ballState.pitT = Math.min(1, ballState.pitT + 0.07);
    for (const p of pins) {
      if (p.inPit && p.pitT < 1) p.pitT = Math.min(1, p.pitT + 0.07);
    }

    const curBallSpd = ballState.inPit ? 0 : Math.hypot(ballState.vx, ballState.vy);
    // No rolling sound once the ball has left the view.
    const ballOutOfView = !ballState.inPit && wToC(ballState.x, ballState.y).y < 0;
    updateRumble(ballOutOfView ? 0 : curBallSpd);

    const eBall = 0.5 * BALL_MASS * (ballState.inPit ? ballState.speedAfter : curBallSpd) ** 2;
    let ePins = 0;
    let maxPinSpd = 0;
    for (const p of pins) {
      if (p.inPit) continue;
      const sp = Math.hypot(p.vx, p.vy);
      if (sp > maxPinSpd) maxPinSpd = sp;
      ePins += 0.5 * PIN_MASS * sp * sp;
    }
    eDisp.ballNow = eToPct(eBall);
    const pinPct = eToPct(ePins);
    eDisp.pinNow = pinPct;
    eDisp.pinPeak = Math.max(eDisp.pinPeak, pinPct);
    eDisp.sndNow = Math.max(0, eDisp.sndNow - 3.2);

    recFrames.push({
      t: rollTime,
      ball: {
        x: ballState.x, y: ballState.y, vx: ballState.vx, vy: ballState.vy,
        rot: ballState.rot, inPit: ballState.inPit, pitT: ballState.pitT
      },
      pins: pins.map(p => ({
        x: p.x, y: p.y, ang: p.ang, down: p.down, fallT: p.fallT, inPit: p.inPit, pitT: p.pitT
      })),
      eBall: eDisp.ballNow, ePin: eDisp.pinNow, eSnd: eDisp.sndNow
    });

    updatePinIconsUI();
    updateEnergyBarsUI();

    const ballDone = ballState.inPit || curBallSpd < 0.08;
    if (ballDone && maxPinSpd < 0.1) settleTimer += 1 / 60;
    else settleTimer = 0;

    if (settleTimer > 0.35 || rollTime > 3.6) {
      finishBowlingRoll();
    }
  }

  function finishBowlingRoll() {
    stopRumble();
    ballState.launched = false;
    phase = 'done';
    const downCount = updatePinIconsUI();

    eDisp.frozen = true;
    eDisp.ballNow = eToPct(0.5 * BALL_MASS * ballState.speedAfter * ballState.speedAfter);
    eDisp.pinNow = 0;
    eDisp.sndNow = 0; // the sound is over; the pale peak bar still shows how loud it was
    updateEnergyBarsUI();

    const rec = {
      step,
      label: step === 1 ? '① 慢慢滾' : '② 用力丟',
      pinsDown: downCount,
      pinStates: pins.map(p => p.down),
      speedClass: step === 1 ? 'slow' : 'hard'
    };
    const existing = records.findIndex(r => r.step === step);
    if (existing >= 0) records[existing] = rec;
    else records.push(rec);
    records.sort((a, b) => a.step - b.step);

    renderPanel();
  }

  function resetStep3() {
    stopRumble();
    sparks = []; pops = []; waves = []; flowDots = [];
    shake = 0; flash = 0;
    replay.active = false;
    recFrames = []; recEvents = [];
    s3 = {
      b1: { x: -1.45, v: 0, rot: 0, moved: false },
      b2: { x: 1.45, v: 0, rot: 0, moved: false },
      collided: false,
      colX: 0,
      slowMoTimer: 0,
      runTime: 0,
      arrows: { blueBefore: 0, redBefore: 0, blueAfter: 0, redAfter: 0 },
      trail1Pre: [], trail2Pre: [], trail1Post: [], trail2Post: []
    };
  }

  function launchStep3Demo() {
    resetStep3();
    s3.b1.v = customS3.blue;
    s3.b2.v = -customS3.red;
    s3.b1.moved = true;
    s3.b2.moved = true;
    s3.arrows.blueBefore = s3.b1.v;
    s3.arrows.redBefore = s3.b2.v;
    s3.trail1Pre = [s3.b1.x];
    s3.trail2Pre = [s3.b2.x];
    phase = 'rolling';
    renderPanel();
  }

  function step3Physics(dtMs) {
    if (phase !== 'rolling') return;
    let timeScale = 1.0;
    if (s3.slowMoTimer > 0) {
      timeScale = 0.25;
      s3.slowMoTimer = Math.max(0, s3.slowMoTimer - dtMs / 1000);
    }
    const dt = (dtMs / 1000) * timeScale;
    s3.runTime += dt;

    const dec = Math.exp(-0.08 * dt);
    s3.b1.v *= dec;
    s3.b2.v *= dec;
    s3.b1.x += s3.b1.v * dt;
    s3.b2.x += s3.b2.v * dt;
    s3.b1.rot += (s3.b1.v * dt) / S3_BALL_R;
    s3.b2.rot += (s3.b2.v * dt) / S3_BALL_R;

    if (!s3.collided) {
      if (s3.b1.moved) s3.trail1Pre.push(s3.b1.x);
      if (s3.b2.moved) s3.trail2Pre.push(s3.b2.x);
    } else {
      s3.trail1Post.push(s3.b1.x);
      s3.trail2Post.push(s3.b2.x);
    }

    const minDist = S3_BALL_R * 2;
    if (!s3.collided && s3.b2.x - s3.b1.x <= minDist && s3.b1.v - s3.b2.v > 0) {
      const overlap = minDist - (s3.b2.x - s3.b1.x);
      s3.b1.x -= overlap / 2;
      s3.b2.x += overlap / 2;
      const v1 = s3.b1.v, v2 = s3.b2.v;
      const e = 0.9;
      s3.arrows.blueBefore = Math.abs(v1) > 0.05 ? v1 : s3.arrows.blueBefore;
      s3.arrows.redBefore = Math.abs(v2) > 0.05 ? v2 : s3.arrows.redBefore;
      const nv1 = ((1 - e) / 2) * v1 + ((1 + e) / 2) * v2;
      const nv2 = ((1 + e) / 2) * v1 + ((1 - e) / 2) * v2;
      s3.b1.v = nv1;
      s3.b2.v = nv2;
      s3.arrows.blueAfter = nv1;
      s3.arrows.redAfter = nv2;
      s3.collided = true;
      s3.colX = (s3.b1.x + s3.b2.x) / 2;
      s3.trail1Post = [s3.b1.x];
      s3.trail2Post = [s3.b2.x];
      s3.slowMoTimer = 0.5;
      firstImpactT = s3.runTime;

      const rel = Math.abs(v1 - v2);
      const cx = s3XToC(s3.colX);
      const ballR = Math.max(20, Math.min(34, cssW * 0.052));
      const cy = Math.round(cssH * 0.62) - ballR + 2;
      playBallBoom(rel / 6);
      spawnSparks(cx, cy, 14, '#ffe082', 1.1);
      spawnWave(cx, cy, 55);
      spawnPop(cx, cy - 36, '磅！', 32);
      if (!reduceMotion) {
        shake = Math.min(9, rel * 1.15);
        flash = 0.35;
      }
      recEvents.push({ t: s3.runTime, type: 's3boom', wx: s3.colX, str: rel / 6 });
    }

    const lim = S3_HALF - S3_BALL_R;
    if (s3.b1.x < -lim) { s3.b1.x = -lim; s3.b1.v = 0; }
    if (s3.b1.x > lim) { s3.b1.x = lim; s3.b1.v = 0; }
    if (s3.b2.x < -lim) { s3.b2.x = -lim; s3.b2.v = 0; }
    if (s3.b2.x > lim) { s3.b2.x = lim; s3.b2.v = 0; }

    updateRumble(Math.max(Math.abs(s3.b1.v), Math.abs(s3.b2.v)) * 0.8);

    recFrames.push({
      t: s3.runTime,
      b1: { x: s3.b1.x, v: s3.b1.v, rot: s3.b1.rot },
      b2: { x: s3.b2.x, v: s3.b2.v, rot: s3.b2.rot },
      collided: s3.collided
    });

    const bothStopped = Math.abs(s3.b1.v) < 0.08 && Math.abs(s3.b2.v) < 0.08;
    const pastPost = s3.collided && (s3.runTime - firstImpactT > 1.15 || (s3.b1.x <= -lim + 0.05 && s3.b2.x >= lim - 0.05));
    if (bothStopped || pastPost || s3.runTime > 4.5) {
      stopRumble();
      phase = 'done';
      renderPanel();
    }
  }

  function startReplay() {
    if (recFrames.length < 4) return;
    stopRumble();
    sparks = []; pops = []; waves = []; flowDots = [];
    const lastT = recFrames[recFrames.length - 1].t;
    const sT = firstImpactT >= 0 ? Math.max(0, firstImpactT - 0.22) : Math.max(0, lastT - 1.5);
    const eT = firstImpactT >= 0 ? Math.min(lastT, firstImpactT + 1.32) : lastT;
    replay = { active: true, t: sT, startT: sT, endT: eT, evIdx: 0, mode: step === 3 ? 3 : 1 };
    while (replay.evIdx < recEvents.length && recEvents[replay.evIdx].t < sT) replay.evIdx++;
  }

  function stepReplay(dtMs) {
    replay.t += (dtMs / 1000) * 0.25;
    while (replay.evIdx < recEvents.length && recEvents[replay.evIdx].t <= replay.t) {
      const ev = recEvents[replay.evIdx++];
      if (ev.type === 'boom') {
        const pt = wToC(ev.wx, ev.wy);
        playWoodClack(ev.str, -0.15);
        spawnPop(pt.x, pt.y - 16, '匡啷！', ev.size);
        spawnSparks(pt.x, pt.y, 10, '#ffe082', 1.0);
        spawnWave(pt.x, pt.y, 50);
      } else if (ev.type === 'flow') {
        const p1 = wToC(ev.wx1, ev.wy1), p2 = wToC(ev.wx2, ev.wy2);
        spawnFlow(p1.x, p1.y, p2.x, p2.y, 5);
      } else if (ev.type === 'clack') {
        const pt = wToC(ev.wx, ev.wy);
        playWoodClack(ev.str, 0.2);
        spawnSparks(pt.x, pt.y, 4, '#ffd59e', 0.7);
      } else if (ev.type === 's3boom') {
        const cx = s3XToC(ev.wx);
        const ballR = Math.max(20, Math.min(34, cssW * 0.052));
        const cy = Math.round(cssH * 0.62) - ballR + 2;
        playBallBoom(ev.str);
        spawnSparks(cx, cy, 14, '#ffe082', 1.1);
        spawnWave(cx, cy, 55);
        spawnPop(cx, cy - 36, '磅！', 32);
      }
    }
    if (replay.t >= replay.endT) {
      replay.active = false;
      updateEnergyBarsUI();
    }
  }

  function sampleReplayFrame() {
    const t = replay.t;
    let hi = recFrames.findIndex(f => f.t >= t);
    if (hi <= 0) return recFrames[0];
    if (hi >= recFrames.length) return recFrames[recFrames.length - 1];
    const a = recFrames[hi - 1], b = recFrames[hi];
    const u = b.t > a.t ? (t - a.t) / (b.t - a.t) : 0;
    const lerp = (x, y) => x + (y - x) * u;
    if (replay.mode === 3) {
      return {
        b1: { x: lerp(a.b1.x, b.b1.x), v: lerp(a.b1.v, b.b1.v), rot: lerp(a.b1.rot, b.b1.rot) },
        b2: { x: lerp(a.b2.x, b.b2.x), v: lerp(a.b2.v, b.b2.v), rot: lerp(a.b2.rot, b.b2.rot) },
        collided: b.collided
      };
    }
    return {
      ball: {
        x: lerp(a.ball.x, b.ball.x), y: lerp(a.ball.y, b.ball.y),
        vx: lerp(a.ball.vx, b.ball.vx), vy: lerp(a.ball.vy, b.ball.vy),
        rot: lerp(a.ball.rot, b.ball.rot), inPit: b.ball.inPit, pitT: lerp(a.ball.pitT, b.ball.pitT)
      },
      pins: a.pins.map((pa, i) => {
        const pb = b.pins[i];
        return {
          x: lerp(pa.x, pb.x), y: lerp(pa.y, pb.y), ang: pb.ang,
          down: pb.down, fallT: lerp(pa.fallT, pb.fallT), inPit: pb.inPit, pitT: lerp(pa.pitT, pb.pitT)
        };
      }),
      eBall: lerp(a.eBall, b.eBall), ePin: lerp(a.ePin, b.ePin), eSnd: lerp(a.eSnd, b.eSnd)
    };
  }

  function drawRoundRect(x, y, w, h, r) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  }

  function drawGlossBall(cx, cy, r, cLight, cMid, cDark, rot, rollAxis) {
    g.save();
    g.fillStyle = 'rgba(15, 22, 32, 0.34)';
    g.beginPath();
    if (rollAxis === 'side') {
      g.ellipse(cx, cy + r * 0.92, r * 0.88, r * 0.24, 0, 0, Math.PI * 2);
    } else {
      g.ellipse(cx + r * 0.14, cy + r * 0.18, r * 1.02, r * 0.94, 0, 0, Math.PI * 2);
    }
    g.fill();

    const gr = g.createRadialGradient(cx - r * 0.32, cy - r * 0.34, r * 0.1, cx, cy, r);
    gr.addColorStop(0, cLight);
    gr.addColorStop(0.45, cMid);
    gr.addColorStop(1, cDark);
    g.fillStyle = gr;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();

    g.save();
    g.beginPath();
    g.arc(cx, cy, r * 0.96, 0, Math.PI * 2);
    g.clip();
    const holes = [
      { a: 0, b: -0.22, s: 0.14 },
      { a: 0.25, b: -0.18, s: 0.14 },
      { a: 0.12, b: 0.18, s: 0.17 }
    ];
    holes.forEach(h => {
      let hx, hy, vis;
      if (rollAxis === 'up') {
        const phi = rot + h.b * 2.2;
        vis = Math.cos(phi);
        hx = cx + h.a * r * 1.35;
        hy = cy - Math.sin(phi) * r * 0.78;
      } else {
        const theta = rot + h.a * 2.4;
        vis = Math.cos(theta);
        hx = cx + Math.sin(theta) * r * 0.72;
        hy = cy + h.b * r * 1.25;
      }
      if (vis > -0.1) {
        g.fillStyle = 'rgba(8, 16, 30, 0.78)';
        g.beginPath();
        g.ellipse(hx, hy, r * h.s * Math.max(0.35, vis), r * h.s, 0, 0, Math.PI * 2);
        g.fill();
      }
    });
    g.fillStyle = 'rgba(255,255,255,0.28)';
    g.beginPath();
    g.ellipse(cx - r * 0.3, cy - r * 0.32, r * 0.32, r * 0.16, -0.6, 0, Math.PI * 2);
    g.fill();
    g.restore();
    g.restore();
  }

  function drawTopPin(p, ppm, dropOffset = 0) {
    const pos = wToC(p.x, p.y);
    const sc = p.inPit ? Math.max(0, 1 - p.pitT) : (1 + dropOffset * 0.22);
    if (sc <= 0.02) return;
    const r = PIN_R * ppm * sc;
    const py = pos.y - dropOffset * 38;

    g.save();
    g.translate(pos.x, py);

    if (!p.down || p.fallT < 0.2) {
      g.fillStyle = `rgba(25, 22, 16, ${0.26 * (1 - dropOffset * 0.5)})`;
      g.beginPath();
      g.ellipse(r * 0.25, r * 0.32 + dropOffset * 38, r * 1.05, r * 0.9, 0, 0, Math.PI * 2);
      g.fill();
      const gr = g.createRadialGradient(-r * 0.28, -r * 0.3, r * 0.12, 0, 0, r);
      gr.addColorStop(0, '#ffffff');
      gr.addColorStop(0.7, '#eef3f5');
      gr.addColorStop(1, '#c8d2d6');
      g.fillStyle = gr;
      g.beginPath();
      g.arc(0, 0, r, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#d9423a';
      g.lineWidth = Math.max(2, r * 0.22);
      g.beginPath();
      g.arc(0, 0, r * 0.66, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = '#fff';
      g.beginPath();
      g.arc(-r * 0.15, -r * 0.15, r * 0.24, 0, Math.PI * 2);
      g.fill();
    } else {
      g.rotate(p.ang);
      const len = PIN_R * 2.15 * ppm * sc;
      const wid = PIN_R * 0.85 * ppm * sc;
      g.fillStyle = 'rgba(20, 18, 12, 0.24)';
      g.beginPath();
      g.ellipse(2, 4, len, wid, 0, 0, Math.PI * 2);
      g.fill();

      const gr = g.createLinearGradient(0, -wid, 0, wid);
      gr.addColorStop(0, '#ffffff');
      gr.addColorStop(0.65, '#edf2f4');
      gr.addColorStop(1, '#c4cfd4');
      g.fillStyle = gr;
      g.beginPath();
      g.ellipse(0, 0, len, wid, 0, 0, Math.PI * 2);
      g.fill();

      g.strokeStyle = '#d9423a';
      g.lineWidth = Math.max(2, wid * 0.24);
      g.beginPath();
      g.moveTo(len * 0.22, -wid * 0.82);
      g.lineTo(len * 0.22, wid * 0.82);
      g.moveTo(len * 0.44, -wid * 0.68);
      g.lineTo(len * 0.44, wid * 0.68);
      g.stroke();

      g.strokeStyle = 'rgba(90,105,115,0.35)';
      g.lineWidth = 1;
      g.beginPath();
      g.ellipse(0, 0, len, wid, 0, 0, Math.PI * 2);
      g.stroke();
    }
    g.restore();
  }

  function drawVelocityArrow(x, y, vSigned, label = '') {
    if (Math.abs(vSigned) < 0.12) return;
    const dir = Math.sign(vSigned);
    const mag = Math.min(1, Math.abs(vSigned) / 4.8);
    const len = 20 + mag * Math.min(82, cssW * 0.16);
    const col = mag > 0.55 ? '#1b64a8' : '#539ee0';
    const x1 = x - dir * (len * 0.35);
    const x2 = x + dir * (len * 0.65);

    g.save();
    g.strokeStyle = col;
    g.fillStyle = col;
    g.lineWidth = 5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x1, y);
    g.lineTo(x2 - dir * 8, y);
    g.stroke();

    g.beginPath();
    g.moveTo(x2, y);
    g.lineTo(x2 - dir * 13, y - 8);
    g.lineTo(x2 - dir * 13, y + 8);
    g.closePath();
    g.fill();

    if (label) {
      g.font = '700 13px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillStyle = '#1f3436';
      g.fillText(label, (x1 + x2) / 2, y - 12);
    }
    g.restore();
  }

  function drawFX(dt) {
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx * dt; s.y += s.vy * dt;
      s.vx *= 0.92; s.vy *= 0.92;
      s.life -= dt;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      g.globalAlpha = Math.max(0, s.life / s.maxLife);
      g.fillStyle = s.color;
      g.beginPath();
      g.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;

    for (let i = waves.length - 1; i >= 0; i--) {
      const w = waves[i];
      w.life -= dt;
      if (w.life <= 0) { waves.splice(i, 1); continue; }
      const p = 1 - w.life / w.maxLife;
      const r = w.r + (w.maxR - w.r) * p;
      g.save();
      g.globalAlpha = (1 - p) * 0.8;
      g.strokeStyle = '#8a5cc2';
      g.lineWidth = 3 * (1 - p * 0.5);
      g.beginPath();
      g.arc(w.x, w.y, r, -0.7, 0.7);
      g.stroke();
      g.beginPath();
      g.arc(w.x, w.y, r, Math.PI - 0.7, Math.PI + 0.7);
      g.stroke();
      g.restore();
    }

    for (let i = flowDots.length - 1; i >= 0; i--) {
      const f = flowDots[i];
      f.t += dt;
      if (f.t > f.dur) { flowDots.splice(i, 1); continue; }
      if (f.t < 0) continue;
      const u = f.t / f.dur;
      const inv = 1 - u;
      const x = inv * inv * f.x1 + 2 * inv * u * f.cx + u * u * f.x2;
      const y = inv * inv * f.y1 + 2 * inv * u * f.cy + u * u * f.y2;
      g.save();
      g.globalAlpha = Math.sin(u * Math.PI);
      g.fillStyle = '#5ec4ff';
      g.beginPath();
      g.arc(x, y, 5.5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(x, y, 2.5, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    for (let i = pops.length - 1; i >= 0; i--) {
      const p = pops[i];
      p.life -= dt;
      if (p.life <= 0) { pops.splice(i, 1); continue; }
      const u = 1 - p.life / p.maxLife;
      const sc = u < 0.2 ? 0.6 + u * 2.8 : 1.16 - (u - 0.2) * 0.2;
      g.save();
      g.globalAlpha = u > 0.65 ? (1 - u) / 0.35 : 1;
      g.translate(p.x, p.y - u * 18);
      g.scale(sc, sc);
      g.font = `900 ${p.size}px system-ui, "Noto Sans TC", sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 5;
      g.strokeStyle = '#ffffff';
      g.strokeText(p.text, 0, 0);
      g.fillStyle = '#7440b8';
      g.fillText(p.text, 0, 0);
      g.restore();
    }

    if (flash > 0.01 && !reduceMotion) {
      g.fillStyle = `rgba(255, 248, 220, ${flash})`;
      g.fillRect(0, 0, cssW, cssH);
      flash *= 0.82;
    }
  }

  function drawTopAlley(dt) {
    const ppm = Math.min((cssW - 24) / 1.56, (cssH - 16) / LANE_LEN);
    const totalW = LANE_W * ppm;
    const totalH = LANE_LEN * ppm;
    laneRect = {
      x: (cssW - totalW) / 2,
      y: (cssH - totalH) / 2,
      w: totalW,
      h: totalH,
      pxPerM: ppm
    };

    const bg = g.createLinearGradient(0, 0, cssW, 0);
    bg.addColorStop(0, '#18212c');
    bg.addColorStop(0.22, '#243242');
    bg.addColorStop(0.78, '#243242');
    bg.addColorStop(1, '#18212c');
    g.fillStyle = bg;
    g.fillRect(0, 0, cssW, cssH);

    const gutW = (GUTTER_OUT - LANE_HALF) * ppm;
    const leftEdge = laneRect.x - gutW;
    const rightEdge = laneRect.x + laneRect.w + gutW;
    const glow = 0.35 + 0.12 * Math.sin(idleT * 1.8);
    g.fillStyle = `rgba(116, 200, 220, ${glow})`;
    g.fillRect(leftEdge - 4, laneRect.y + PIT_Y * ppm, 3, laneRect.h - PIT_Y * ppm);
    g.fillRect(rightEdge + 1, laneRect.y + PIT_Y * ppm, 3, laneRect.h - PIT_Y * ppm);

    [leftEdge, laneRect.x + laneRect.w].forEach(gx => {
      const gg = g.createLinearGradient(gx, 0, gx + gutW, 0);
      gg.addColorStop(0, '#202a35');
      gg.addColorStop(0.5, '#3b4a5b');
      gg.addColorStop(1, '#1e2833');
      g.fillStyle = gg;
      g.fillRect(gx, laneRect.y + PIT_Y * ppm, gutW, laneRect.h - PIT_Y * ppm);
    });

    const pitBottom = laneRect.y + PIT_Y * ppm;
    const wood = g.createLinearGradient(laneRect.x, 0, laneRect.x + laneRect.w, 0);
    wood.addColorStop(0, '#dfa963');
    wood.addColorStop(0.2, '#f4cf95');
    wood.addColorStop(0.5, '#fae0b2');
    wood.addColorStop(0.8, '#f1c686');
    wood.addColorStop(1, '#d89f58');
    g.fillStyle = wood;
    g.fillRect(laneRect.x, pitBottom, laneRect.w, laneRect.h - PIT_Y * ppm);

    const planks = 14;
    const pw = laneRect.w / planks;
    for (let i = 0; i < planks; i++) {
      g.fillStyle = i % 2 === 0 ? 'rgba(140, 82, 24, 0.055)' : 'rgba(255, 250, 235, 0.06)';
      g.fillRect(laneRect.x + i * pw, pitBottom, pw, laneRect.h - PIT_Y * ppm);
      g.strokeStyle = 'rgba(130, 76, 24, 0.13)';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(laneRect.x + i * pw, pitBottom);
      g.lineTo(laneRect.x + i * pw, laneRect.y + laneRect.h);
      g.stroke();
    }

    const sheen = g.createLinearGradient(laneRect.x, pitBottom, laneRect.x, laneRect.y + laneRect.h);
    sheen.addColorStop(0, 'rgba(255, 248, 224, 0.34)');
    sheen.addColorStop(0.35, 'rgba(255, 255, 255, 0.08)');
    sheen.addColorStop(1, 'rgba(255, 255, 255, 0.16)');
    g.fillStyle = sheen;
    g.fillRect(laneRect.x + laneRect.w * 0.24, pitBottom, laneRect.w * 0.52, laneRect.h - PIT_Y * ppm);

    const arrowYs = [2.04, 1.96, 1.88, 1.96, 2.04];
    const arrowXs = [-0.32, -0.16, 0, 0.16, 0.32];
    g.fillStyle = 'rgba(116, 62, 22, 0.52)';
    for (let i = 0; i < 5; i++) {
      const pt = wToC(arrowXs[i], arrowYs[i]);
      const sz = Math.max(5, ppm * 0.036);
      g.beginPath();
      g.moveTo(pt.x, pt.y - sz * 1.4);
      g.lineTo(pt.x + sz, pt.y + sz);
      g.lineTo(pt.x, pt.y + sz * 0.35);
      g.lineTo(pt.x - sz, pt.y + sz);
      g.closePath();
      g.fill();
    }

    const rzY = wToC(0, 2.34).y;
    g.strokeStyle = 'rgba(170, 58, 42, 0.45)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(laneRect.x + 2, rzY);
    g.lineTo(laneRect.x + laneRect.w - 2, rzY);
    g.stroke();

    if (phase === 'ready' && !replay.active) {
      g.save();
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillStyle = 'rgba(72, 42, 16, 0.72)';
      const tip = step === 1 ? '▲ 往上輕輕推' : '▲ 用力往上甩';
      g.fillText(tip, laneRect.x + laneRect.w / 2, rzY - 10 - Math.sin(idleT * 4) * 3);
      g.restore();
    }

    const pitH = PIT_Y * ppm;
    const pitGr = g.createLinearGradient(0, laneRect.y, 0, pitBottom);
    pitGr.addColorStop(0, '#070a0f');
    pitGr.addColorStop(0.82, '#121822');
    pitGr.addColorStop(1, '#26303d');
    g.fillStyle = pitGr;
    g.fillRect(leftEdge, laneRect.y, rightEdge - leftEdge, pitH);
    g.strokeStyle = '#3c4a5c';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(leftEdge, pitBottom);
    g.lineTo(rightEdge, pitBottom);
    g.stroke();

    const deckC = wToC(0, 0.88);
    const spot = g.createRadialGradient(deckC.x, deckC.y, 8, deckC.x, deckC.y, laneRect.w * 0.75);
    const spA = 0.2 + 0.04 * Math.sin(idleT * 2.1);
    spot.addColorStop(0, `rgba(255, 245, 200, ${spA})`);
    spot.addColorStop(1, 'rgba(255, 245, 200, 0)');
    g.fillStyle = spot;
    g.fillRect(laneRect.x, pitBottom, laneRect.w, laneRect.h * 0.45);

    const snap = replay.active ? sampleReplayFrame() : null;
    const drawPins = snap ? snap.pins : pins;
    const drawBall = snap ? snap.ball : ballState;
    if (snap) {
      barEls.ballNow.style.width = `${snap.eBall.toFixed(1)}%`;
      barEls.pinNow.style.width = `${snap.ePin.toFixed(1)}%`;
      barEls.sndNow.style.width = `${snap.eSnd.toFixed(1)}%`;
    }

    const sortedPins = [...drawPins].sort((a, b) => (a.down === b.down ? a.y - b.y : a.down ? -1 : 1));
    for (const p of sortedPins) {
      let dropOff = 0;
      if (dropAnim > 0 && !snap) {
        const rowDelay = (3 - (p.row || 0)) * 0.07;
        const local = Math.max(0, Math.min(1, (dropAnim - rowDelay) / 0.32));
        dropOff = local * local;
      }
      drawTopPin(p, ppm, dropOff);
    }

    const bSpd = Math.hypot(drawBall.vx, drawBall.vy);
    if (!drawBall.inPit && bSpd > 1.2) {
      const bPt = wToC(drawBall.x, drawBall.y);
      const ux = drawBall.vx / bSpd, uy = drawBall.vy / bSpd;
      const px = -uy, py = ux;
      const lineLen = Math.min(130, (bSpd - 0.8) * 16);
      const bRad = BALL_R * ppm;
      g.save();
      [-0.75, -0.3, 0.3, 0.75].forEach((off, i) => {
        const sx = bPt.x + px * off * bRad - ux * bRad * 0.9;
        const sy = bPt.y + py * off * bRad - uy * bRad * 0.9;
        const ln = lineLen * (i === 1 || i === 2 ? 1.1 : 0.75);
        const lg = g.createLinearGradient(sx, sy, sx - ux * ln, sy - uy * ln);
        lg.addColorStop(0, `rgba(47, 127, 193, ${Math.min(0.65, bSpd / 10)})`);
        lg.addColorStop(1, 'rgba(47, 127, 193, 0)');
        g.strokeStyle = lg;
        g.lineWidth = bSpd > 5.5 ? 3 : 2;
        g.beginPath();
        g.moveTo(sx, sy);
        g.lineTo(sx - ux * ln, sy - uy * ln);
        g.stroke();
      });
      g.restore();
    }

    if (drag.active && phase === 'ready') {
      const bPt = wToC(drawBall.x, drawBall.y);
      g.save();
      g.strokeStyle = 'rgba(47, 127, 193, 0.55)';
      g.lineWidth = 2.5;
      g.setLineDash([5, 4]);
      g.beginPath();
      g.arc(bPt.x, bPt.y, BALL_R * ppm + 7, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    }

    const bScale = drawBall.inPit ? Math.max(0, 1 - drawBall.pitT) : 1;
    if (bScale > 0.02) {
      const bPt = wToC(drawBall.x, drawBall.y);
      drawGlossBall(bPt.x, bPt.y, BALL_R * ppm * bScale, '#5ca2f0', '#1d569c', '#0d264a', drawBall.rot, 'up');
    }

    drawFX(dt);

    if (replay.active) {
      drawBadge('慢動作重播中');
    }
  }

  function drawSideView(dt) {
    const floorY = Math.round(cssH * 0.62);
    const ballR = Math.max(20, Math.min(34, cssW * 0.052));
    const ballY = floorY - ballR + 2;

    const wall = g.createLinearGradient(0, 0, 0, floorY);
    wall.addColorStop(0, '#dceef0');
    wall.addColorStop(1, '#f4f9fa');
    g.fillStyle = wall;
    g.fillRect(0, 0, cssW, floorY);

    g.strokeStyle = 'rgba(31, 85, 92, 0.08)';
    g.lineWidth = 1.5;
    for (let x = 40; x < cssW; x += 80) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, floorY);
      g.stroke();
    }

    const lampAlpha = 0.22 + 0.06 * Math.sin(idleT * 2);
    [0.25, 0.5, 0.75].forEach(f => {
      const lx = cssW * f;
      const lg = g.createRadialGradient(lx, 12, 4, lx, 12, cssH * 0.45);
      lg.addColorStop(0, `rgba(255, 240, 185, ${lampAlpha})`);
      lg.addColorStop(1, 'rgba(255, 240, 185, 0)');
      g.fillStyle = lg;
      g.fillRect(lx - cssH * 0.45, 0, cssH * 0.9, floorY);
      g.fillStyle = '#3b4e52';
      g.fillRect(lx - 18, 0, 36, 8);
      g.fillStyle = '#fff3c4';
      g.fillRect(lx - 14, 8, 28, 4);
    });

    g.fillStyle = '#31494d';
    g.fillRect(0, floorY - 8, cssW, 8);

    const fl = g.createLinearGradient(0, floorY, 0, cssH);
    fl.addColorStop(0, '#f3ca8b');
    fl.addColorStop(0.28, '#e8b56c');
    fl.addColorStop(1, '#c98e46');
    g.fillStyle = fl;
    g.fillRect(0, floorY, cssW, cssH - floorY);

    g.strokeStyle = 'rgba(120, 68, 20, 0.16)';
    g.lineWidth = 1;
    for (let y = floorY + 12; y < cssH; y += 14) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(cssW, y);
      g.stroke();
    }
    g.fillStyle = 'rgba(255,255,255,0.22)';
    g.fillRect(0, floorY + 2, cssW, 7);

    // Pre-collision solid trails (upper part of lane) & post-collision dashed trails (lower part, >= 38px below)
    const trY1 = floorY + 24;
    const trY2 = floorY + 62;
    function drawTrail(pts, y, color, dashed) {
      if (pts.length < 2) return;
      g.save();
      g.strokeStyle = color;
      g.lineWidth = 3;
      g.lineCap = 'round';
      if (dashed) g.setLineDash([7, 5]);
      g.beginPath();
      g.moveTo(s3XToC(pts[0]), y);
      g.lineTo(s3XToC(pts[pts.length - 1]), y);
      g.stroke();
      g.restore();
    }
    drawTrail(s3.trail1Pre, trY1, 'rgba(47, 127, 193, 0.62)', false);
    drawTrail(s3.trail2Pre, trY1, 'rgba(205, 66, 66, 0.62)', false);
    drawTrail(s3.trail1Post, trY2, 'rgba(47, 127, 193, 0.78)', true);
    drawTrail(s3.trail2Post, trY2, 'rgba(205, 66, 66, 0.78)', true);

    if (s3.collided && !replay.active) {
      const colCX = s3XToC(s3.colX);
      const drawMini = (cx, y, v, tag) => {
        if (Math.abs(v) < 0.1) return;
        const d = Math.sign(v);
        const ln = 16 + Math.min(1, Math.abs(v) / 4.5) * 24;
        g.save();
        g.font = '700 13px system-ui, "Noto Sans TC", sans-serif';
        const tw = g.measureText(tag).width;
        const pillW = tw + 8 + ln + 16;
        const pillH = 22;
        const px = Math.max(8, Math.min(cssW - pillW - 8, cx - pillW / 2));
        drawRoundRect(px, y - pillH / 2, pillW, pillH, 11);
        g.fillStyle = 'rgba(255, 250, 238, 0.9)';
        g.fill();
        g.strokeStyle = 'rgba(130, 82, 32, 0.25)';
        g.lineWidth = 1;
        g.stroke();

        g.fillStyle = '#2d2010';
        g.textAlign = 'left';
        g.textBaseline = 'middle';
        g.fillText(tag, px + 8, y + 0.5);

        const ax0 = px + 8 + tw + 7;
        const ax1 = ax0 + ln;
        const col = Math.abs(v) > 2.6 ? '#1b64a8' : '#539ee0';
        g.strokeStyle = col;
        g.fillStyle = col;
        g.lineWidth = 3;
        g.lineCap = 'round';
        const sx = d > 0 ? ax0 : ax1;
        const ex = d > 0 ? ax1 : ax0;
        g.beginPath();
        g.moveTo(sx, y);
        g.lineTo(ex - d * 5, y);
        g.stroke();
        g.beginPath();
        g.moveTo(ex, y);
        g.lineTo(ex - d * 7, y - 4.5);
        g.lineTo(ex - d * 7, y + 4.5);
        g.closePath();
        g.fill();
        g.restore();
      };
      let leftC = Math.max(54, Math.min(colCX - 48, (s3XToC(-1.45) + colCX) / 2));
      let rightC = Math.min(cssW - 54, Math.max(colCX + 48, (s3XToC(1.45) + colCX) / 2));
      if (rightC - leftC < 96) {
        leftC = Math.max(52, cssW * 0.26);
        rightC = Math.min(cssW - 52, cssW * 0.74);
      }
      drawMini(leftC, trY1, s3.arrows.blueBefore, '撞前');
      drawMini(leftC, trY2, s3.arrows.blueAfter, '撞後');
      drawMini(rightC, trY1, s3.arrows.redBefore, '撞前');
      drawMini(rightC, trY2, s3.arrows.redAfter, '撞後');
    }

    const snap = replay.active ? sampleReplayFrame() : null;
    const b1 = snap ? snap.b1 : s3.b1;
    const b2 = snap ? snap.b2 : s3.b2;
    const b1X = s3XToC(b1.x);
    const b2X = s3XToC(b2.x);

    [[b1X, b1.v], [b2X, b2.v]].forEach(([bx, bv]) => {
      if (Math.abs(bv) < 0.7) return;
      const d = Math.sign(bv);
      const ln = Math.min(72, Math.abs(bv) * 14);
      g.save();
      [-0.45, 0, 0.45].forEach(oy => {
        const y = ballY + oy * ballR;
        const sx = bx - d * ballR;
        const lg = g.createLinearGradient(sx, y, sx - d * ln, y);
        lg.addColorStop(0, 'rgba(47, 127, 193, 0.48)');
        lg.addColorStop(1, 'rgba(47, 127, 193, 0)');
        g.strokeStyle = lg;
        g.lineWidth = 2.5;
        g.beginPath();
        g.moveTo(sx, y);
        g.lineTo(sx - d * ln, y);
        g.stroke();
      });
      g.restore();
    });

    drawGlossBall(b1X, ballY, ballR, '#5ca2f0', '#1d569c', '#0d264a', b1.rot, 'side');
    drawGlossBall(b2X, ballY, ballR, '#f0746c', '#c6362f', '#6b1411', b2.rot, 'side');

    const arrowY = ballY - ballR - 26;
    if (phase === 'ready' && !b1.moved && !b2.moved) {
      const bob = Math.sin(idleT * 4) * 3;
      g.save();
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillStyle = '#1f555c';
      g.fillText('往中間甩 ➜', b1X + 12 + bob, arrowY + 6);
      g.fillText('⬅ 往中間甩', b2X - 12 - bob, arrowY + 6);
      g.restore();
    } else {
      const v1Show = (phase === 'done' && !replay.active) ? s3.arrows.blueAfter : b1.v;
      const v2Show = (phase === 'done' && !replay.active) ? s3.arrows.redAfter : b2.v;
      drawVelocityArrow(b1X, arrowY, v1Show);
      drawVelocityArrow(b2X, arrowY, v2Show);
    }

    drawFX(dt);

    if (replay.active || s3.slowMoTimer > 0) {
      drawBadge(replay.active ? '慢動作重播中' : '慢動作');
    }
  }

  function drawBadge(text) {
    g.save();
    g.font = '700 13px system-ui, "Noto Sans TC", sans-serif';
    const w = g.measureText(text).width + 22;
    drawRoundRect(10, 10, w, 28, 99);
    g.fillStyle = 'rgba(31, 85, 92, 0.88)';
    g.fill();
    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText(text, 21, 24);
    g.restore();
  }

  function renderRecordsHTML() {
    if (!records.length || step === 3) return '';
    return `<div class="records">${records.map(r => `
      <div class="rec-card ${r.step === step ? 'hi' : ''}">
        <div class="rec-head">${r.label}：倒 ${r.pinsDown} 支</div>
        <div class="rec-pins">${r.pinStates.map(d => `<span class="mini-pin ${d ? 'down' : ''}"></span>`).join('')}</div>
      </div>`).join('')}</div>`;
  }

  function renderPanel() {
    stepBtns.forEach(b => {
      const active = Number(b.dataset.step) === step;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 2;
    sideEl.classList.toggle('hidden', step === 3);
    stageWrap.classList.toggle('has-side', step !== 3);
    kbdHintEl.textContent = step === 3
      ? '空白鍵：一起滾過去'
      : '←→ 移動、1 慢慢滾、2 用力丟、R 重擺';

    const downCount = pins.filter(p => p.down).length;

    if (phase === 'guess') {
      const cfg = {
        1: {
          q: '先猜猜看：慢慢滾的保齡球撞到球瓶，會怎樣？',
          opts: [
            ['none', '🧍', '一支都不倒'],
            ['some', '🎳', '倒幾支'],
            ['all', '💥', '全部倒']
          ]
        },
        2: {
          q: '先猜猜看：用力丟，倒的球瓶會比剛剛？',
          opts: [
            ['less', '⬇️', '比較少'],
            ['more', '⬆️', '比較多'],
            ['same', '↔️', '一樣多']
          ]
        },
        3: {
          q: '先猜猜看：兩顆球迎面撞在一起，會怎樣？',
          opts: [
            ['stick', '🛑', '黏在一起停住'],
            ['bounce', '↔️', '彈開、往回走'],
            ['together', '➡️', '一起往前走']
          ]
        }
      }[step];

      opsEl.innerHTML = '';
      panelEl.innerHTML = `
        <p class="panel-msg"><strong>${cfg.q}</strong></p>
        <div class="btn-row">
          ${cfg.opts.map(([v, ic, txt]) =>
            `<button type="button" class="btn guess-btn" data-guess="${v}">${ic} ${txt}</button>`
          ).join('')}
        </div>
        ${renderRecordsHTML()}
      `;
      return;
    }

    if (phase === 'ready' || phase === 'rolling') {
      const rolling = phase === 'rolling';
      if (step === 1) {
        panelEl.innerHTML = `
          <p class="panel-msg">${rolling ? '保齡球滾出去囉！注意看球和球瓶的改變！' : '抓住保齡球往上輕輕推，或按示範！'}</p>
          ${renderRecordsHTML()}
        `;
        opsEl.innerHTML = `
          <button type="button" class="btn btn-op" data-demo ${rolling ? 'disabled' : ''}>🎳 示範：慢慢滾</button>
        `;
      } else if (step === 2) {
        panelEl.innerHTML = `
          <p class="panel-msg">${rolling ? '好快！看看倒了幾支、聲音大不大！' : '抓住保齡球用力往上甩，或按示範！'}</p>
          ${renderRecordsHTML()}
        `;
        opsEl.innerHTML = `
          <button type="button" class="btn btn-op" data-demo ${rolling ? 'disabled' : ''}>💨 示範：用力丟</button>
          <button type="button" class="btn" data-repin ${rolling ? 'disabled' : ''}>🔄 再擺一次球瓶</button>
        `;
      } else {
        panelEl.innerHTML = `
          <p class="panel-msg">${rolling ? '注意看球上方的藍色箭頭怎麼變！' : '把兩顆球分別往中間甩，或按示範！'}</p>
        `;
        opsEl.innerHTML = `
          <button type="button" class="btn btn-op" data-demo ${rolling ? 'disabled' : ''}>💥 示範：一起滾過去</button>
        `;
      }
      return;
    }

    let feedback = '', obs = '', tb = '';
    if (step === 1) {
      const actual = downCount === 0 ? 'none' : downCount === 10 ? 'all' : 'some';
      feedback = guesses[1] === actual ? '你猜對了！' : guesses[1] ? '差一點，沒關係！' : '';
      obs = `倒了 ${downCount} 支！球把一部分運動的能量傳給了球瓶，自己變慢了。`;
      tb = '課本說：球擊中球瓶，一部分運動的能量傳給了球瓶，也變成聲音。';
    } else if (step === 2) {
      const r1 = records.find(r => r.step === 1);
      const base = r1 ? r1.pinsDown : 5;
      const actual = downCount > base ? 'more' : downCount < base ? 'less' : 'same';
      feedback = guesses[2] === actual ? '你猜對了！' : guesses[2] ? '看看結果吧！' : '';
      obs = `倒了 ${downCount} 支！球滾得比較快，有比較多運動的能量，倒的球瓶比較多，聲音也比較大！`;
      tb = '課本說：球滾得愈快，運動的能量愈多，碰撞後的改變和聲音也愈大。';
    } else {
      feedback = guesses[3] === 'bounce' ? '你猜對了！' : guesses[3] ? '差一點，看看結果！' : '';
      obs = '兩顆球撞在一起後彈開了，速度和方向都改變了！';
      tb = '課本說：每顆球的速度和方向都會改變。';
    }

    panelEl.innerHTML = `
      <p class="panel-msg"><strong>${feedback}</strong> ${obs}</p>
      <div class="tb-quote">${tb}</div>
      ${renderRecordsHTML()}
    `;
    opsEl.innerHTML = `
      <button type="button" class="btn" data-replay ${recFrames.length < 4 ? 'disabled' : ''}>🐢 慢動作再看一次</button>
      <button type="button" class="btn" data-retry>${step === 2 ? '🔄 再擺一次球瓶' : '🔄 再試一次'}</button>
    `;
  }

  function goStep(n, skipGuess = false) {
    // Step 3 (two balls head-on) was removed after review: laggy and unnatural.
    step = Math.max(1, Math.min(2, n));
    replay.active = false;
    stopRumble();
    if (step === 3) {
      clearEngine();
      resetStep3();
      phase = skipGuess ? 'ready' : (guesses[3] ? 'ready' : 'guess');
    } else {
      eDisp.frozen = false;
      buildAlley(step === 2 && !skipGuess, true);
      phase = skipGuess ? 'ready' : (guesses[step] ? 'ready' : 'guess');
    }
    updateCanvasSize();
    renderPanel();
  }

  function drawPoster() {
    if (!posterReady) return;
    sparks = []; pops = []; waves = []; flowDots = [];
    drawTopAlley(0);
    const bPt = wToC(ballState.x, ballState.y);

    // Glowing blue energy-transfer dots from ball to struck pins
    [0, 1, 2, 4].forEach(i => {
      const p = pins[i];
      if (!p) return;
      const pPt = wToC(p.x, p.y);
      const cx = (bPt.x + pPt.x) / 2;
      const cy = (bPt.y + pPt.y) / 2;
      for (let k = 1; k <= 4; k++) {
        const u = k / 5;
        const inv = 1 - u;
        const x = inv * inv * bPt.x + 2 * inv * u * cx + u * u * pPt.x;
        const y = inv * inv * bPt.y + 2 * inv * u * cy + u * u * pPt.y;
        g.save();
        g.globalAlpha = Math.sin(u * Math.PI);
        g.fillStyle = '#5ec4ff';
        g.beginPath();
        g.arc(x, y, 5.5, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath();
        g.arc(x, y, 2.5, 0, Math.PI * 2);
        g.fill();
        g.restore();
      }
    });

    // Deterministic impact sparks
    const sparkOff = [
      [-22, -24, 3.6], [24, -20, 3.2], [-30, -8, 2.8], [32, -10, 3.4],
      [-14, -34, 3.0], [16, -32, 2.6], [-26, 6, 2.4], [26, 4, 2.8],
      [-8, -22, 3.8], [10, -24, 3.2]
    ];
    g.save();
    g.fillStyle = '#ffe082';
    sparkOff.forEach(([ox, oy, r]) => {
      g.beginPath();
      g.arc(bPt.x + ox, bPt.y - 12 + oy, r, 0, Math.PI * 2);
      g.fill();
    });
    g.restore();

    // Purple sound wave arcs
    [28, 44].forEach((rad, idx) => {
      g.save();
      g.globalAlpha = idx === 0 ? 0.8 : 0.48;
      g.strokeStyle = '#8a5cc2';
      g.lineWidth = idx === 0 ? 3 : 2.2;
      g.beginPath();
      g.arc(bPt.x, bPt.y - 14, rad, -0.7, 0.7);
      g.stroke();
      g.beginPath();
      g.arc(bPt.x, bPt.y - 14, rad, Math.PI - 0.7, Math.PI + 0.7);
      g.stroke();
      g.restore();
    });

    // Onomatopoeia popup
    g.save();
    g.translate(bPt.x + 22, bPt.y - 38);
    g.font = '900 32px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineWidth = 5;
    g.strokeStyle = '#ffffff';
    g.strokeText('匡啷！', 0, 0);
    g.fillStyle = '#7440b8';
    g.fillText('匡啷！', 0, 0);
    g.restore();
  }

  function updateCanvasSize() {
    const labW = labEl.clientWidth || 360;
    const isWide = labW >= 560;
    labEl.classList.toggle('is-wide', isWide);
    const boxW = canvas.parentElement.clientWidth || (labW - 24);
    cssW = Math.max(260, Math.round(boxW));
    if (step === 3) {
      cssH = Math.round(Math.max(280, Math.min(380, cssW * 0.56)));
    } else {
      cssH = Math.round(Math.max(420, Math.min(620, cssW * 1.25)));
    }
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.height = `${cssH}px`;
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (ctx.shot === 'poster' && posterReady) drawPoster();
  }

  const ro = new ResizeObserver(() => updateCanvasSize());
  ro.observe(labEl);

  function canvasPt(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() };
  }

  canvas.addEventListener('pointerdown', e => {
    getAC();
    if (replay.active) return;
    const pt = canvasPt(e);

    if (step === 1 || step === 2) {
      if (phase !== 'ready' || !ballBody) return;
      const bPt = wToC(ballState.x, ballState.y);
      const hitR = Math.max(36, BALL_R * laneRect.pxPerM * 1.7);
      if (Math.hypot(pt.x - bPt.x, pt.y - bPt.y) <= hitR) {
        drag = { active: true, id: e.pointerId, target: 'ball', hist: [pt] };
        canvas.setPointerCapture(e.pointerId);
      }
    } else if (step === 3) {
      if (phase !== 'ready' && phase !== 'rolling') return;
      if (s3.collided) return;
      const ballR = Math.max(24, Math.min(36, cssW * 0.055));
      const ballY = Math.round(cssH * 0.62) - ballR + 2;
      const b1X = s3XToC(s3.b1.x), b2X = s3XToC(s3.b2.x);
      if (!s3.b1.moved && Math.hypot(pt.x - b1X, pt.y - ballY) <= ballR * 1.8) {
        drag = { active: true, id: e.pointerId, target: 'b1', hist: [pt] };
        canvas.setPointerCapture(e.pointerId);
      } else if (!s3.b2.moved && Math.hypot(pt.x - b2X, pt.y - ballY) <= ballR * 1.8) {
        drag = { active: true, id: e.pointerId, target: 'b2', hist: [pt] };
        canvas.setPointerCapture(e.pointerId);
      }
    }
  }, sig);

  canvas.addEventListener('pointermove', e => {
    if (!drag.active || e.pointerId !== drag.id) return;
    const pt = canvasPt(e);
    drag.hist.push(pt);
    const cutoff = pt.t - 95;
    while (drag.hist.length > 2 && drag.hist[0].t < cutoff) drag.hist.shift();

    if (drag.target === 'ball' && ballBody && phase === 'ready') {
      const w = cToW(pt.x, pt.y);
      const nx = Math.max(-LANE_HALF + BALL_R * 0.5, Math.min(LANE_HALF - BALL_R * 0.5, w.x));
      const ny = Math.max(2.38, Math.min(2.86, w.y));
      ballState.x = nx; ballState.y = ny;
      ballXParam = nx;
      M.Body.setPosition(ballBody, { x: nx * SCALE, y: ny * SCALE });
    }
  }, sig);

  function endDrag(e) {
    if (!drag.active || e.pointerId !== drag.id) return;
    const pt = canvasPt(e);
    drag.hist.push(pt);
    const cutoff = pt.t - 85;
    let first = drag.hist[0];
    for (const h of drag.hist) {
      if (h.t >= cutoff) { first = h; break; }
    }
    const dtS = Math.max(0.016, (pt.t - first.t) / 1000);
    const dx = pt.x - first.x, dy = pt.y - first.y;

    if (drag.target === 'ball' && phase === 'ready') {
      const vyRaw = -dy / dtS / laneRect.pxPerM;
      const vxRaw = dx / dtS / laneRect.pxPerM;
      if (vyRaw > 0.7) {
        const spd = Math.max(2.2, Math.min(MAX_SPD, vyRaw * 1.35));
        const vx = Math.max(-1.6, Math.min(1.6, vxRaw * 0.65));
        launchBall(vx, -spd);
      }
    } else if (drag.target === 'b1' || drag.target === 'b2') {
      const vxWorld = (s3CToX(pt.x) - s3CToX(first.x)) / dtS;
      if (drag.target === 'b1' && vxWorld > 0.35) {
        s3.b1.v = Math.max(1.8, Math.min(5.2, vxWorld * 0.9));
        s3.b1.moved = true;
        s3.arrows.blueBefore = s3.b1.v;
        s3.trail1Pre = [s3.b1.x];
        phase = 'rolling';
        renderPanel();
      } else if (drag.target === 'b2' && vxWorld < -0.35) {
        s3.b2.v = -Math.max(1.8, Math.min(5.2, -vxWorld * 0.9));
        s3.b2.moved = true;
        s3.arrows.redBefore = s3.b2.v;
        s3.trail2Pre = [s3.b2.x];
        phase = 'rolling';
        renderPanel();
      }
    }
    drag.active = false;
  }
  canvas.addEventListener('pointerup', endDrag, sig);
  canvas.addEventListener('pointercancel', endDrag, sig);

  stepBtns.forEach(b => b.addEventListener('click', () => goStep(Number(b.dataset.step)), sig));
  prevBtn.addEventListener('click', () => goStep(step - 1), sig);
  nextBtn.addEventListener('click', () => goStep(step + 1), sig);
  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) ctx.audio.setEnabled(!ctx.audio.enabled);
    syncMuteUI();
  }, sig);

  const onPanelClick = e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    getAC();
    if (btn.dataset.guess) {
      guesses[step] = btn.dataset.guess;
      phase = 'ready';
      renderPanel();
    } else if (btn.hasAttribute('data-demo')) {
      runDemo();
    } else if (btn.hasAttribute('data-repin') || btn.hasAttribute('data-retry')) {
      if (step === 3) {
        resetStep3();
        phase = 'ready';
        renderPanel();
      } else {
        eDisp.frozen = false;
        buildAlley(true, true);
        phase = 'ready';
        renderPanel();
      }
    } else if (btn.hasAttribute('data-replay')) {
      startReplay();
    }
  };
  panelEl.addEventListener('click', onPanelClick, sig);
  opsEl.addEventListener('click', onPanelClick, sig);

  root.addEventListener('keydown', e => {
    if (step === 1 || step === 2) {
      if (e.key === 'ArrowLeft' && phase === 'ready' && ballBody) {
        e.preventDefault();
        ballXParam = Math.max(-LANE_HALF + BALL_R, ballState.x - 0.06);
        ballState.x = ballXParam;
        M.Body.setPosition(ballBody, { x: ballState.x * SCALE, y: ballState.y * SCALE });
      } else if (e.key === 'ArrowRight' && phase === 'ready' && ballBody) {
        e.preventDefault();
        ballXParam = Math.min(LANE_HALF - BALL_R, ballState.x + 0.06);
        ballState.x = ballXParam;
        M.Body.setPosition(ballBody, { x: ballState.x * SCALE, y: ballState.y * SCALE });
      } else if ((e.key === '1' || e.key === '2') && (phase === 'ready' || phase === 'done')) {
        e.preventDefault();
        if (phase === 'done') { eDisp.frozen = false; buildAlley(false, true); }
        launchBall(0, e.key === '1' ? -SLOW_SPD : -HARD_SPD);
      } else if ((e.key === 'r' || e.key === 'R') && (phase === 'ready' || phase === 'done')) {
        e.preventDefault();
        eDisp.frozen = false;
        buildAlley(true, true);
        phase = 'ready';
        renderPanel();
      }
    } else if (step === 3 && e.code === 'Space' && (phase === 'ready' || phase === 'done')) {
      e.preventDefault();
      launchStep3Demo();
    }
  }, sig);

  function runDemo() {
    if (step === 1 || step === 2) {
      eDisp.frozen = false;
      buildAlley(false, true);
      const spd = customSpeed != null ? customSpeed : (step === 1 ? SLOW_SPD : HARD_SPD);
      launchBall(0, -spd);
    } else {
      launchStep3Demo();
    }
  }

  function setupPoster() {
    step = 2;
    guesses[2] = 'more';
    phase = 'rolling';
    buildAlley(false, false);
    if (!pins.length) {
      pins = PIN_BASE.map((p, idx) => ({
        idx, row: p.row, body: null, x0: p.x, y0: p.y, x: p.x, y: p.y, vx: 0, vy: 0,
        ang: -Math.PI / 2, down: false, swapped: false, fallDelay: 0,
        fallT: 0, inPit: false, pitT: 0, hitSpeed: 0
      }));
    }
    ballState = {
      x: 0.01, y: 1.05, vx: 0.15, vy: -5.6, rot: 4.2,
      launched: true, inPit: false, pitT: 0, speedBefore: 8.0, speedAfter: 5.6, hitAny: true
    };
    const pose = [
      { dx: -0.05, dy: -0.34, down: true, ang: -1.7 },
      { dx: -0.22, dy: -0.11, down: true, ang: -2.6 },
      { dx: 0.24, dy: -0.10, down: true, ang: -0.48 },
      { dx: -0.08, dy: -0.06, down: true, ang: -2.2 },
      { dx: 0.02, dy: -0.18, down: true, ang: -1.52 },
      { dx: 0.09, dy: -0.05, down: true, ang: -0.85 },
      { dx: 0, dy: 0, down: false, ang: -1.57 },
      { dx: -0.04, dy: -0.04, down: true, ang: -2.1 },
      { dx: 0.05, dy: -0.03, down: true, ang: -1.0 },
      { dx: 0, dy: 0, down: false, ang: -1.57 }
    ];
    pins.forEach((p, i) => {
      p.x = p.x0 + pose[i].dx;
      p.y = p.y0 + pose[i].dy;
      p.down = pose[i].down;
      p.fallT = p.down ? 1 : 0;
      p.ang = pose[i].ang;
    });
    eDisp = { ballBefore: 95, ballNow: 54, pinPeak: 72, pinNow: 68, sndPeak: 82, sndNow: 76, frozen: false };
    posterReady = true;
    updatePinIconsUI();
    updateEnergyBarsUI();
    renderPanel();
    updateCanvasSize();
  }

  ctx.onTick(dtMs => {
    if (ctx.shot === 'poster') {
      if (posterReady) drawPoster();
      return;
    }
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    idleT += dt;

    if (dropAnim > 0) {
      dropAnim = Math.max(0, dropAnim - dt);
      for (let r = 0; r < 4; r++) {
        const trigger = (3 - r) * 0.07;
        if (!dropPlayed[r] && dropAnim <= trigger) {
          dropPlayed[r] = true;
          playWoodClack(0.22, r * 0.12);
        }
      }
    }

    if (replay.active) {
      stepReplay(dtMs || 16.67);
    } else if (step === 1 || step === 2) {
      if (phase === 'rolling') stepBowlingPhysics();
    } else {
      if (phase === 'rolling') step3Physics(dtMs || 16.67);
    }

    g.save();
    if (shake > 0.2 && !reduceMotion) {
      g.translate((Math.random() - 0.5) * shake * 2, (Math.random() - 0.5) * shake * 2);
      shake *= 0.85;
    } else {
      shake = 0;
    }
    if (step === 3) drawSideView(dt);
    else drawTopAlley(dt);
    g.restore();
  });

  function getState() {
    const r = v => Math.round(v * 100) / 100;
    return {
      step,
      phase,
      pinsDown: pins.filter(p => p.down).length,
      ballSpeedBefore: r(ballState.speedBefore),
      ballSpeedAfter: r(ballState.speedAfter),
      records: records.map(x => ({
        step: x.step, label: x.label, pinsDown: x.pinsDown, speedClass: x.speedClass
      })),
      arrows: {
        blueBefore: r(s3.arrows.blueBefore),
        redBefore: r(s3.arrows.redBefore),
        blueAfter: r(s3.arrows.blueAfter),
        redAfter: r(s3.arrows.redAfter)
      }
    };
  }

  (window.__labs ||= {}).bowling = {
    setStep(n) { goStep(Number(n), false); },
    setParam(key, value) {
      if (key === 'ballX') {
        ballXParam = Number(value) || 0;
        if (ballBody && phase === 'ready') {
          ballState.x = ballXParam;
          M.Body.setPosition(ballBody, { x: ballState.x * SCALE, y: ballState.y * SCALE });
        }
      } else if (key === 'speed') customSpeed = value == null ? null : Number(value);
      else if (key === 'blueSpeed') customS3.blue = Number(value);
      else if (key === 'redSpeed') customS3.red = Number(value);
      else if (key === 'guess') { guesses[step] = value; phase = 'ready'; renderPanel(); }
    },
    run() {
      if (phase === 'guess') guesses[step] = step === 1 ? 'some' : step === 2 ? 'more' : 'bounce';
      runDemo();
    },
    state: getState
  };

  function reset() {
    guesses = { 1: null, 2: null, 3: null };
    records = [];
    ballXParam = 0;
    customSpeed = null;
    eDisp = { ballBefore: 0, ballNow: 0, pinPeak: 0, pinNow: 0, sndPeak: 0, sndNow: 0, frozen: false };
    goStep(1, false);
  }

  function destroy() {
    stopRumble();
    ro.disconnect();
    clearEngine();
  }

  if (ctx.shot === 'poster') {
    setupPoster();
  } else {
    goStep(1, false);
  }

  return { reset, destroy };
}
