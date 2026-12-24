export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--radius:14px;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1 1 auto;min-width:0}.lab .ck-ui-tab{flex:1 1 0;min-width:82px;min-height:44px}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px}.lab.is-narrow .lab-top{gap:6px}.lab.is-narrow .ck-ui-tabs{flex-wrap:nowrap;gap:4px}.lab.is-narrow .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;padding:4px 3px;font-size:12px;line-height:1.2;white-space:nowrap}@media (max-width:520px){.lab .lab-top{gap:6px}.lab .ck-ui-tabs{flex-wrap:nowrap;gap:4px}.lab .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;padding:4px 3px;font-size:12px;line-height:1.2;white-space:nowrap}}.lab-stage{position:relative;width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#0b1833;margin-bottom:10px}.lab-canvas{display:block;width:100%;height:auto;touch-action:none;user-select:none;-webkit-user-select:none;cursor:default}.lab-canvas.is-draggable{cursor:grab}.lab-canvas.is-dragging{cursor:grabbing}.lab-body{display:flex;gap:10px;align-items:stretch}.lab.is-narrow .lab-body{flex-direction:column}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px}.lab-msg{flex:1.45 1 0;min-width:0;display:flex;flex-direction:column;gap:8px}.lab-ctrl{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:8px}.lab-badge{display:inline-flex;align-items:center;align-self:flex-start;padding:3px 10px;border-radius:999px;background:var(--primary-soft);color:var(--primary);font-size:14px;font-weight:700;line-height:1.4}.lab-badge.is-result{background:#fff1eb;color:#9e4229}.lab-prompt{margin:0;font-size:17px;font-weight:700;line-height:1.5;color:var(--ink)}.lab-sub{margin:0;font-size:16px;line-height:1.5;color:var(--ink)}.lab-quote{margin:2px 0 0;padding:8px 10px;border-left:4px solid var(--primary);border-radius:0 8px 8px 0;background:var(--primary-soft);color:var(--primary);font-size:15px;line-height:1.5}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.lab .ck-ui-choice{flex:1 1 130px;min-height:46px}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-op{width:100%;min-height:46px}.lab-sec{display:flex}.lab .ck-ui-sec{width:100%;min-height:44px}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto;padding-top:4px}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-height:44px}.lab-hidden{display:none !important}";
export const html = "<div class=\"lab\" data-lab><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 白天黑夜</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 轉一整圈</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 地球另一邊</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"lab-stage\" data-stage><canvas class=\"lab-canvas\" data-canvas aria-label=\"轉動地球互動場景\"></canvas></div><div class=\"lab-body\"><div class=\"lab-card lab-msg\" aria-live=\"polite\"><span class=\"lab-badge\" data-badge>先猜</span><p class=\"lab-prompt\" data-prompt></p><p class=\"lab-sub lab-hidden\" data-sub></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-quote lab-hidden\" data-quote></p></div><div class=\"lab-card lab-ctrl\"><div class=\"lab-ops lab-hidden\" data-ops></div><div class=\"lab-sec lab-hidden\" data-sec><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx = {}) {
  const signal = ctx.signal;
  const isPoster = ctx.shot === 'poster';
  const reducedMotion = typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const labEl = root.querySelector('[data-lab]');
  const stageEl = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const c2d = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const badgeEl = root.querySelector('[data-badge]');
  const promptEl = root.querySelector('[data-prompt]');
  const subEl = root.querySelector('[data-sub]');
  const choicesEl = root.querySelector('[data-choices]');
  const quoteEl = root.querySelector('[data-quote]');
  const opsEl = root.querySelector('[data-ops]');
  const secEl = root.querySelector('[data-sec]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  // Step definitions
  const STEPS = {
    1: {
      startAngle: 0,
      guessPrompt: '林的家在地球暗暗的這一邊，現在是？',
      choices: [
        { id: 'day', label: '☀️ 白天' },
        { id: 'night', label: '🌙 黑夜' }
      ],
      correct: 'night',
      actPrompt: '逆時針拖動地球，或按「示範」。',
      actSub: '把林的家轉到亮亮的那一邊！',
      rightText: '猜對了！',
      wrongText: '其實是黑夜喔！',
      discovery: '轉到面向太陽的那一邊，林的家就變成白天了。',
      quote: '課本說：面向太陽的那一側是明亮的，也就是白天。'
    },
    2: {
      startAngle: 0,
      guessPrompt: '地球轉一整圈，林的家會經過幾次白天和黑夜？',
      choices: [
        { id: 'one', label: '1 次白天＋1 次黑夜' },
        { id: 'many', label: '很多次' }
      ],
      correct: 'one',
      actPrompt: '按「轉一圈」，或自己拖一整圈。',
      actSub: '數數看經過幾次白天和黑夜！',
      rightText: '猜對了！',
      wrongText: '只有 1 次白天和 1 次黑夜喔！',
      discovery: '地球轉一整圈，就是一天。',
      quote: '課本說：一個白天加上一個夜晚，構成了一個地球日，這個規律每二十四小時重複一次。'
    },
    3: {
      startAngle: 180,
      guessPrompt: '林的家是白天的時候，地球另一邊的好朋友家是？',
      choices: [
        { id: 'day', label: '☀️ 也是白天' },
        { id: 'night', label: '🌙 是黑夜' }
      ],
      correct: 'night',
      actPromptCheck: '按「看看好朋友家」，或點好朋友的家！',
      actSubCheck: '看看地球另一邊是什麼時候。',
      actPromptSpin: '好朋友家是黑夜！再轉半圈看看。',
      actSubSpin: '按「轉半圈」，或拖動地球轉半圈！',
      rightText: '猜對了！',
      wrongText: '好朋友家是黑夜喔！',
      discovery: '地球一次只有一半面向太陽，另一半是黑夜。',
      quote: '課本說：地球在同一時間只有一半面向太陽。'
    }
  };

  // Angle convention: CCW degrees from 3 o'clock (0 = right/dark, 90 = top/sunrise, 180 = left/day, 270 = bottom/sunset)
  function normAngle(deg) {
    return ((deg % 360) + 360) % 360;
  }

  function angDistDeg(a, b) {
    const d = Math.abs(normAngle(a) - normAngle(b));
    return Math.min(d, 360 - d);
  }

  // Strictly derived from house angle vs fixed vertical terminator (left half facing sun = [90, 270))
  function isAngleLit(deg) {
    const a = normAngle(deg);
    return a >= 90 && a < 270;
  }

  // Deterministic stars for deep space background
  const STARS = [];
  let seed = 1337;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }
  for (let i = 0; i < 58; i++) {
    STARS.push({
      nx: rand(),
      ny: rand(),
      r: 0.9 + rand() * 1.6,
      phase: rand() * Math.PI * 2,
      speed: 1.1 + rand() * 1.8,
      tint: i % 5 === 0 ? '#ffe9b8' : (i % 7 === 0 ? '#c8e4ff' : '#ffffff')
    });
  }

  // Continents in Earth-local normalized coordinates (radius = 1)
  const CONTINENTS = [
    { x: 0.36, y: -0.22, rx: 0.34, ry: 0.22, rot: -0.35 },
    { x: 0.56, y: 0.08, rx: 0.22, ry: 0.26, rot: 0.25 },
    { x: -0.40, y: -0.28, rx: 0.32, ry: 0.20, rot: 0.40 },
    { x: -0.48, y: 0.26, rx: 0.26, ry: 0.28, rot: -0.20 },
    { x: 0.06, y: 0.50, rx: 0.30, ry: 0.18, rot: 0.15 },
    { x: -0.10, y: -0.56, rx: 0.24, ry: 0.15, rot: -0.15 }
  ];

  const CLOUDS = [
    { x: -0.22, y: 0.12, rx: 0.22, ry: 0.07, rot: 0.3 },
    { x: 0.24, y: -0.44, rx: 0.20, ry: 0.06, rot: -0.4 },
    { x: 0.28, y: 0.38, rx: 0.18, ry: 0.06, rot: 0.2 }
  ];

  // Experiment state
  const state = {
    step: 1,
    phase: 'guess', // 'guess' | 'act' | 'result'
    guess: null,
    angleDeg: 0,
    turns: 0,
    stepTurnDeg: 0,
    friendChecked: false,
    demo: null, // { remainingDeg, speed, delay, onDone, tag }
    flash: null, // { text, type: 'sunrise'|'sunset', age, dur }
    cwWarnTimer: 0,
    sparkles: [],
    t: 0,
    muted: Boolean(ctx.audio && ctx.audio.muted)
  };

  // Layout metrics
  const layout = {
    w: 600,
    h: 400,
    dpr: 1,
    cx: 306,
    cy: 200,
    R: 112,
    narrow: false
  };

  // Pointer drag state
  const drag = {
    active: false,
    pointerId: null,
    lastPtrAngle: 0,
    moved: false,
    downX: 0,
    downY: 0
  };

  // Audio synthesizer (gentle classroom-friendly Web Audio)
  let localAudioCtx = null;
  let lastSpinAudioTime = -1;
  let lastBumpAudioTime = -1;

  function getAudioCtx() {
    if (state.muted) return null;
    if (ctx.audio) {
      if (ctx.audio.context && typeof ctx.audio.context.createOscillator === 'function') {
        return ctx.audio.context;
      }
      if (ctx.audio.ctx && typeof ctx.audio.ctx.createOscillator === 'function') {
        return ctx.audio.ctx;
      }
      if (typeof ctx.audio.createOscillator === 'function') {
        return ctx.audio;
      }
    }
    if (!localAudioCtx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) localAudioCtx = new AC();
    }
    if (localAudioCtx && localAudioCtx.state === 'suspended') {
      localAudioCtx.resume().catch(() => {});
    }
    return localAudioCtx;
  }

  function playTone(freq, dur, type = 'sine', vol = 0.07, delay = 0, freqEnd = null) {
    const ac = getAudioCtx();
    if (!ac) return;
    try {
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (freqEnd !== null) {
        osc.frequency.exponentialRampToValueAtTime(freqEnd, now + dur);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {
      // Ignore audio errors when blocked by browser autoplay policy
    }
  }

  function soundSpin() {
    if (state.t - lastSpinAudioTime < 0.095) return;
    lastSpinAudioTime = state.t;
    playTone(290, 0.055, 'triangle', 0.035, 0, 330);
  }

  function soundSunrise() {
    playTone(660, 0.11, 'sine', 0.07, 0, 880);
    playTone(880, 0.14, 'sine', 0.075, 0.09, 1046);
    playTone(988, 0.18, 'sine', 0.06, 0.20, 1175);
  }

  function soundSunset() {
    playTone(440, 0.18, 'triangle', 0.055, 0, 370);
    playTone(349, 0.24, 'sine', 0.05, 0.14, 294);
  }

  function soundSuccess() {
    playTone(523, 0.14, 'sine', 0.07, 0);
    playTone(659, 0.14, 'sine', 0.07, 0.09);
    playTone(784, 0.16, 'sine', 0.07, 0.18);
    playTone(1046, 0.26, 'sine', 0.075, 0.27);
  }

  function soundClick() {
    playTone(520, 0.05, 'sine', 0.045, 0, 620);
  }

  function soundBump() {
    if (state.t - lastBumpAudioTime < 0.28) return;
    lastBumpAudioTime = state.t;
    playTone(170, 0.07, 'triangle', 0.045, 0, 130);
  }

  function updateMuteUI() {
    muteBtn.textContent = state.muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', state.muted ? 'true' : 'false');
  }

  function getHouseScale() {
    return layout.narrow ? 0.96 : Math.max(0.96, Math.min(1.06, layout.R / 136));
  }

  function getHousePos(deg, extraR = 0) {
    const rad = (deg * Math.PI) / 180;
    const r = layout.R + extraR;
    return {
      x: layout.cx + r * Math.cos(rad),
      y: layout.cy - r * Math.sin(rad)
    };
  }

  // Exact world-space AABB for a house sitting on Earth's rim (includes roof and flagpole)
  function getHouseRect(deg) {
    const { cx, cy, R } = layout;
    const rad = (deg * Math.PI) / 180;
    const scale = getHouseScale();
    const hx = cx + R * Math.cos(rad);
    const hy = cy - R * Math.sin(rad);
    const rot = -rad + Math.PI / 2;
    const cos = Math.cos(rot);
    const sin = Math.sin(rot);

    const localCorners = [
      [-16, -32.5],
      [18, -32.5],
      [18, 2.5],
      [-16, 2.5]
    ];

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < localCorners.length; i++) {
      const lx = localCorners[i][0] * scale;
      const ly = localCorners[i][1] * scale;
      const wx = hx + lx * cos - ly * sin;
      const wy = hy + lx * sin + ly * cos;
      if (wx < minX) minX = wx;
      if (wx > maxX) maxX = wx;
      if (wy < minY) minY = wy;
      if (wy > maxY) maxY = wy;
    }

    return {
      x: minX,
      y: minY,
      w: maxX - minX,
      h: maxY - minY
    };
  }

  function getSunMetrics() {
    const { w, h, cy, narrow } = layout;
    const sunR = narrow
      ? Math.max(32, Math.min(38, h * 0.13))
      : Math.max(48, Math.min(h * 0.30, w * 0.14));
    const sunX = -sunR * (narrow ? 0.58 : 0.56);
    const visibleRight = Math.max(0, sunX + sunR);
    return {
      sunR,
      sunX,
      sunY: cy,
      rect: {
        x: 0,
        y: cy - sunR - (narrow ? 4 : 6),
        w: visibleRight + (narrow ? 4 : 6),
        h: sunR * 2 + (narrow ? 24 : 12)
      }
    };
  }

  function rectIntersectArea(a, b, pad = 0) {
    const ix1 = Math.max(a.x, b.x - pad);
    const iy1 = Math.max(a.y, b.y - pad);
    const ix2 = Math.min(a.x + a.w, b.x + b.w + pad);
    const iy2 = Math.min(a.y + a.h, b.y + b.h + pad);
    if (ix2 <= ix1 || iy2 <= iy1) return 0;
    return (ix2 - ix1) * (iy2 - iy1);
  }

  function rectEdgeDistance(a, b) {
    const dx = Math.max(0, b.x - (a.x + a.w), a.x - (b.x + b.w));
    const dy = Math.max(0, b.y - (a.y + a.h), a.y - (b.y + b.h));
    return Math.hypot(dx, dy);
  }

  function getLeaderAttachPoint(hx, hy, box) {
    const rCorner = Math.min(12, box.h / 2, box.w / 2);
    let tx = Math.max(box.x, Math.min(box.x + box.w, hx));
    let ty = Math.max(box.y, Math.min(box.y + box.h, hy));
    if (tx === hx && ty === hy) {
      return { x: box.x + box.w / 2, y: box.y + box.h / 2 };
    }
    if ((ty === box.y || ty === box.y + box.h) && box.w > rCorner * 2) {
      tx = Math.max(box.x + rCorner, Math.min(box.x + box.w - rCorner, tx));
    } else if ((tx === box.x || tx === box.x + box.w) && box.h > rCorner * 2) {
      ty = Math.max(box.y + rCorner, Math.min(box.y + box.h - rCorner, ty));
    }
    return { x: tx, y: ty };
  }

  function spawnSparkles(x, y, count = 12) {
    if (reducedMotion || isPoster) return;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (i % 2) * 0.2;
      const spd = 28 + (i % 4) * 18;
      state.sparkles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        age: 0,
        dur: 0.75 + (i % 3) * 0.2,
        r: 3.5 + (i % 3) * 1.5,
        color: i % 2 === 0 ? '#ffe169' : '#fff7cc'
      });
    }
  }

  // Advance Earth counter-clockwise ONLY (deltaDeg > 0)
  function advanceCCW(deltaDeg, silent = false) {
    if (deltaDeg <= 0) return;
    const prevNorm = normAngle(state.angleDeg);
    const prevLit = isAngleLit(state.angleDeg);

    state.angleDeg += deltaDeg;
    state.stepTurnDeg += deltaDeg;

    const newLit = isAngleLit(state.angleDeg);

    // Check full turns
    const nextTurns = Math.floor((state.stepTurnDeg + 0.25) / 360);
    if (nextTurns > state.turns) {
      state.turns = nextTurns;
    }

    // Detect sunrise (dark -> lit crossing 90) and sunset (lit -> dark crossing 270)
    if (!prevLit && newLit) {
      state.flash = { text: '日出', type: 'sunrise', age: 0, dur: 1.7 };
      if (!silent) soundSunrise();
    } else if (prevLit && !newLit) {
      state.flash = { text: '日落', type: 'sunset', age: 0, dur: 1.7 };
      if (!silent) soundSunset();
    } else if (deltaDeg >= 180) {
      // Handle large single-step jump if set programmatically
      if (prevNorm < 90 && prevNorm + deltaDeg >= 90) {
        state.flash = { text: '日出', type: 'sunrise', age: 0, dur: 1.7 };
      } else if (prevNorm < 270 && prevNorm + deltaDeg >= 270) {
        state.flash = { text: '日落', type: 'sunset', age: 0, dur: 1.7 };
      }
    }

    if (!silent) {
      soundSpin();
    }

    // Step 3: if user starts spinning manually, reveal friend's house too
    if (state.step === 3 && state.phase === 'act' && !state.friendChecked && state.stepTurnDeg >= 20) {
      state.friendChecked = true;
      renderUI();
    }

    checkStepCompletion(false);
  }

  function checkStepCompletion(fromDragEnd) {
    if (state.phase !== 'act') return;
    if (state.step === 1) {
      const a = normAngle(state.angleDeg);
      const lit = isAngleLit(state.angleDeg);
      if (lit && (a >= 135 || fromDragEnd)) {
        completeStep();
      }
    } else if (state.step === 2) {
      if (state.turns >= 1 || state.stepTurnDeg >= 359.5) {
        if (state.turns < 1) state.turns = 1;
        completeStep();
      }
    } else if (state.step === 3) {
      // Complete when manual cumulative CCW rotation reaches 170° or more
      if (state.stepTurnDeg >= 170 && (!state.demo || state.demo.tag !== 'half')) {
        state.friendChecked = true;
        completeStep();
      }
    }
  }

  function completeStep() {
    if (state.phase === 'result') return;
    state.phase = 'result';
    soundSuccess();
    const hp = getHousePos(state.angleDeg, 15 * getHouseScale());
    spawnSparkles(hp.x, hp.y, 14);
    if (state.step === 3) {
      const fp = getHousePos(state.angleDeg + 180, 15 * getHouseScale());
      spawnSparkles(fp.x, fp.y, 12);
    }
    renderUI();
  }

  function startDemo(type) {
    if (state.phase === 'guess') return;
    soundClick();
    if (state.step === 1) {
      const cur = normAngle(state.angleDeg);
      let rem = (180 - cur + 360) % 360;
      if (rem < 15) rem = 360;
      state.demo = {
        tag: 'demo1',
        remainingDeg: rem,
        speed: 95,
        delay: 0,
        onDone: () => {
          if (state.phase === 'act') completeStep();
        }
      };
    } else if (state.step === 2) {
      state.demo = {
        tag: 'turn1',
        remainingDeg: 360,
        speed: 60, // 360 deg / 60 deg/s = 6.0 seconds
        delay: 0,
        onDone: () => {
          if (state.phase === 'act') {
            if (state.turns < 1) state.turns = 1;
            completeStep();
          }
        }
      };
    } else if (state.step === 3) {
      if (type === 'check') {
        state.friendChecked = true;
        const fp = getHousePos(state.angleDeg + 180, 15 * getHouseScale());
        spawnSparkles(fp.x, fp.y, 8);
        renderUI();
        return;
      }
      // Spin half a turn (180 deg) to swap day/night between both houses
      const needDelay = !state.friendChecked ? 1.0 : 0;
      state.friendChecked = true;
      state.demo = {
        tag: 'half',
        remainingDeg: 180,
        speed: 85,
        delay: needDelay,
        onDone: () => {
          if (state.phase === 'act') completeStep();
        }
      };
    }
    renderUI();
  }

  function setStep(n) {
    const num = Math.max(1, Math.min(3, Math.round(Number(n) || 1)));
    state.step = num;
    state.phase = 'guess';
    state.guess = null;
    state.angleDeg = STEPS[num].startAngle;
    state.turns = 0;
    state.stepTurnDeg = 0;
    state.friendChecked = false;
    state.demo = null;
    state.flash = null;
    state.cwWarnTimer = 0;
    state.sparkles = [];
    drag.active = false;
    renderUI();
    draw();
  }

  function selectGuess(choiceId) {
    if (state.phase !== 'guess') return;
    soundClick();
    state.guess = choiceId;
    state.phase = 'act';
    renderUI();
    draw();
  }

  function renderUI() {
    const cfg = STEPS[state.step];

    // Tabs
    tabBtns.forEach((btn) => {
      const s = Number(btn.dataset.step);
      const active = s === state.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    // Cursor state on canvas
    const canInteract = state.phase !== 'guess';
    canvas.classList.toggle('is-draggable', canInteract);
    if (!canInteract) canvas.classList.remove('is-dragging');

    // Badge & text
    badgeEl.classList.toggle('is-result', state.phase === 'result');
    if (state.phase === 'guess') {
      badgeEl.textContent = '先猜';
      promptEl.textContent = cfg.guessPrompt;
      subEl.classList.add('lab-hidden');
      quoteEl.classList.add('lab-hidden');
    } else if (state.phase === 'act') {
      badgeEl.textContent = '動手';
      if (state.step === 3) {
        promptEl.textContent = state.friendChecked ? cfg.actPromptSpin : cfg.actPromptCheck;
        subEl.textContent = state.friendChecked ? cfg.actSubSpin : cfg.actSubCheck;
      } else {
        promptEl.textContent = cfg.actPrompt;
        subEl.textContent = cfg.actSub;
      }
      subEl.classList.remove('lab-hidden');
      quoteEl.classList.add('lab-hidden');
    } else {
      badgeEl.textContent = '看結果';
      const isRight = state.guess === cfg.correct;
      promptEl.textContent = (isRight ? cfg.rightText : cfg.wrongText) + ' ' + cfg.discovery;
      subEl.classList.add('lab-hidden');
      quoteEl.textContent = cfg.quote;
      quoteEl.classList.remove('lab-hidden');
    }

    // Guess choice buttons
    choicesEl.innerHTML = '';
    if (state.phase === 'guess') {
      choicesEl.classList.remove('lab-hidden');
      cfg.choices.forEach((ch) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice';
        b.textContent = ch.label;
        b.dataset.choice = ch.id;
        b.addEventListener('click', () => selectGuess(ch.id), { signal });
        choicesEl.appendChild(b);
      });
    } else if (state.phase === 'act') {
      choicesEl.classList.remove('lab-hidden');
      cfg.choices.forEach((ch) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (state.guess === ch.id ? ' is-selected' : '');
        b.textContent = ch.label;
        b.disabled = true;
        choicesEl.appendChild(b);
      });
    } else {
      choicesEl.classList.add('lab-hidden');
    }

    // Control card operations (MUST NOT show before guessing!)
    opsEl.innerHTML = '';
    if (state.phase === 'guess') {
      opsEl.classList.add('lab-hidden');
      secEl.classList.add('lab-hidden');
    } else {
      opsEl.classList.remove('lab-hidden');
      secEl.classList.remove('lab-hidden');

      if (state.step === 1) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-op' + (state.demo ? ' is-on' : '');
        b.textContent = '示範';
        b.addEventListener('click', () => startDemo('demo1'), { signal });
        opsEl.appendChild(b);
      } else if (state.step === 2) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-op' + (state.demo ? ' is-on' : '');
        b.textContent = '轉一圈';
        b.addEventListener('click', () => startDemo('turn1'), { signal });
        opsEl.appendChild(b);
      } else if (state.step === 3) {
        const bCheck = document.createElement('button');
        bCheck.type = 'button';
        bCheck.className = 'ck-ui-op' + (state.friendChecked ? ' is-on' : '');
        bCheck.textContent = '看看好朋友家';
        bCheck.addEventListener('click', () => startDemo('check'), { signal });
        opsEl.appendChild(bCheck);

        if (state.friendChecked) {
          const bHalf = document.createElement('button');
          bHalf.type = 'button';
          bHalf.className = 'ck-ui-op' + (state.demo && state.demo.tag === 'half' ? ' is-on' : '');
          bHalf.textContent = '轉半圈';
          bHalf.addEventListener('click', () => startDemo('half'), { signal });
          opsEl.appendChild(bHalf);
        }
      }
    }

    // Navigation buttons always visible
    prevBtn.disabled = state.step <= 1;
    nextBtn.disabled = state.step >= 3;
  }

  // Sizing & ResizeObserver
  function resize() {
    const rect = labEl.getBoundingClientRect();
    const labW = Math.max(280, Math.round(rect.width || 600));
    const narrow = labW < 560;
    layout.narrow = narrow;
    labEl.classList.toggle('is-narrow', narrow);

    const stageW = Math.max(260, Math.round(stageEl.getBoundingClientRect().width || (labW - 26)));
    const ratio = narrow ? 1.15 : 1.5;
    const rawH = Math.round(stageW / ratio);
    const stageH = Math.max(240, Math.min(480, rawH));

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    layout.w = stageW;
    layout.h = stageH;
    layout.dpr = dpr;
    layout.cx = Math.round(stageW * (narrow ? 0.50 : 0.51));
    layout.cy = Math.round(stageH * 0.50);
    layout.R = narrow
      ? Math.round(Math.min(stageW * 0.305, stageH * 0.35))
      : Math.round(Math.min(stageW * 0.195, stageH * 0.30));

    canvas.width = Math.round(stageW * dpr);
    canvas.height = Math.round(stageH * dpr);
    canvas.style.width = stageW + 'px';
    canvas.style.height = stageH + 'px';

    draw();
  }

  // Drawing helpers
  function roundRectPath(ctx2, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx2.beginPath();
    ctx2.moveTo(x + rr, y);
    ctx2.arcTo(x + w, y, x + w, y + h, rr);
    ctx2.arcTo(x + w, y + h, x, y + h, rr);
    ctx2.arcTo(x, y + h, x, y, rr);
    ctx2.arcTo(x, y, x + w, y, rr);
    ctx2.closePath();
  }

  function drawSpaceAndSun() {
    const { w, h, cx, cy, R, narrow } = layout;
    const t = state.t;

    // Deep space radial gradient
    const bg = c2d.createRadialGradient(w * 0.12, cy, 10, w * 0.45, cy, w * 0.95);
    bg.addColorStop(0, '#18325e');
    bg.addColorStop(0.45, '#0e2042');
    bg.addColorStop(1, '#081229');
    c2d.fillStyle = bg;
    c2d.fillRect(0, 0, w, h);

    // Subtle twinkling stars
    for (let i = 0; i < STARS.length; i++) {
      const s = STARS[i];
      const sx = s.nx * w;
      const sy = s.ny * h;
      const tw = (isPoster || reducedMotion)
        ? 0.72
        : (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase)));
      c2d.globalAlpha = tw;
      c2d.fillStyle = s.tint;
      c2d.beginPath();
      c2d.arc(sx, sy, s.r, 0, Math.PI * 2);
      c2d.fill();
    }
    c2d.globalAlpha = 1;

    // Sun on left edge
    const sunMetrics = getSunMetrics();
    const { sunR, sunX, sunY } = sunMetrics;
    const pulse = (isPoster || reducedMotion) ? 1 : (1 + 0.04 * Math.sin(t * 2.1));

    // Soft sunlight beams streaming left -> right toward Earth
    c2d.save();
    const beamGrad = c2d.createLinearGradient(0, cy, cx + 8, cy);
    beamGrad.addColorStop(0, 'rgba(255, 224, 128, 0.24)');
    beamGrad.addColorStop(0.55, 'rgba(255, 224, 128, 0.09)');
    beamGrad.addColorStop(1, 'rgba(255, 224, 128, 0)');
    c2d.fillStyle = beamGrad;
    c2d.beginPath();
    c2d.moveTo(0, Math.max(0, cy - R * 1.42));
    c2d.lineTo(cx, cy - R * 1.04);
    c2d.lineTo(cx, cy + R * 1.04);
    c2d.lineTo(0, Math.min(h, cy + R * 1.42));
    c2d.closePath();
    c2d.fill();

    // Fine directional sun ray lines
    const rayCount = 5;
    c2d.strokeStyle = 'rgba(255, 232, 150, 0.22)';
    c2d.lineWidth = narrow ? 1.6 : 2;
    c2d.lineCap = 'round';
    for (let i = 0; i < rayCount; i++) {
      const frac = (i / (rayCount - 1)) - 0.5;
      const ry = cy + frac * R * 1.55;
      const rx1 = Math.max(10, sunX + sunR * 1.15);
      const rx2 = cx - R * (narrow ? 1.26 : 1.24);
      if (rx2 > rx1 + 12) {
        c2d.beginPath();
        c2d.moveTo(rx1, ry);
        c2d.lineTo(rx2, ry);
        c2d.stroke();
        c2d.beginPath();
        c2d.moveTo(rx2 - 5, ry - 3.5);
        c2d.lineTo(rx2, ry);
        c2d.lineTo(rx2 - 5, ry + 3.5);
        c2d.stroke();
      }
    }
    c2d.restore();

    // Outer solar aura
    const aura = c2d.createRadialGradient(sunX, sunY, sunR * 0.6, sunX, sunY, sunR * 2.15 * pulse);
    aura.addColorStop(0, 'rgba(255, 240, 165, 0.72)');
    aura.addColorStop(0.45, 'rgba(255, 193, 79, 0.28)');
    aura.addColorStop(1, 'rgba(255, 160, 40, 0)');
    c2d.fillStyle = aura;
    c2d.beginPath();
    c2d.arc(sunX, sunY, sunR * 2.15 * pulse, 0, Math.PI * 2);
    c2d.fill();

    // Sun body
    const sunBody = c2d.createRadialGradient(sunX + sunR * 0.2, sunY - sunR * 0.15, sunR * 0.1, sunX, sunY, sunR);
    sunBody.addColorStop(0, '#fffbe0');
    sunBody.addColorStop(0.55, '#ffd85e');
    sunBody.addColorStop(1, '#f79c34');
    c2d.fillStyle = sunBody;
    c2d.beginPath();
    c2d.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    c2d.fill();

    // Sun label
    c2d.save();
    c2d.textAlign = 'left';
    c2d.textBaseline = 'middle';
    if (!narrow && sunX + sunR > 36) {
      c2d.font = '700 15px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      c2d.fillStyle = '#5c3100';
      c2d.fillText('太陽', 6, cy);
    } else if (narrow) {
      c2d.font = '700 12px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      c2d.fillStyle = '#ffe599';
      c2d.fillText('太陽', 6, Math.min(h - 14, cy + sunR + 12));
    }
    c2d.restore();

    return sunMetrics.rect;
  }

  function drawEarth() {
    const { cx, cy, R } = layout;
    const rad = (state.angleDeg * Math.PI) / 180;

    // Subtle sunlit atmospheric halo on the left side
    c2d.save();
    const atm = c2d.createRadialGradient(cx - R * 0.15, cy, R * 0.85, cx, cy, R * 1.14);
    atm.addColorStop(0, 'rgba(122, 212, 255, 0.34)');
    atm.addColorStop(1, 'rgba(122, 212, 255, 0)');
    c2d.fillStyle = atm;
    c2d.beginPath();
    c2d.arc(cx, cy, R * 1.14, 0, Math.PI * 2);
    c2d.fill();
    c2d.restore();

    // Clip to Earth disk
    c2d.save();
    c2d.beginPath();
    c2d.arc(cx, cy, R, 0, Math.PI * 2);
    c2d.clip();

    // Ocean gradient (lit from left)
    const ocean = c2d.createRadialGradient(cx - R * 0.38, cy - R * 0.12, R * 0.1, cx, cy, R * 1.12);
    ocean.addColorStop(0, '#53b7f5');
    ocean.addColorStop(0.55, '#2b88cf');
    ocean.addColorStop(1, '#1a5a96');
    c2d.fillStyle = ocean;
    c2d.fillRect(cx - R - 2, cy - R - 2, R * 2 + 4, R * 2 + 4);

    // Rotating Earth surface (continents + clouds + North Pole cap)
    c2d.save();
    c2d.translate(cx, cy);
    c2d.rotate(-rad); // Negative canvas rotation = counter-clockwise!

    // Continents
    for (let i = 0; i < CONTINENTS.length; i++) {
      const c = CONTINENTS[i];
      c2d.save();
      c2d.translate(c.x * R, c.y * R);
      c2d.rotate(c.rot);
      c2d.fillStyle = '#5bb867';
      c2d.beginPath();
      c2d.ellipse(0, 0, c.rx * R, c.ry * R, 0, 0, Math.PI * 2);
      c2d.fill();
      c2d.fillStyle = '#82d17e';
      c2d.beginPath();
      c2d.ellipse(-c.rx * R * 0.14, -c.ry * R * 0.12, c.rx * R * 0.56, c.ry * R * 0.52, 0, 0, Math.PI * 2);
      c2d.fill();
      c2d.restore();
    }

    // Soft white cloud wisps
    c2d.fillStyle = 'rgba(255, 255, 255, 0.34)';
    for (let i = 0; i < CLOUDS.length; i++) {
      const cl = CLOUDS[i];
      c2d.save();
      c2d.translate(cl.x * R, cl.y * R);
      c2d.rotate(cl.rot);
      c2d.beginPath();
      c2d.ellipse(0, 0, cl.rx * R, cl.ry * R, 0, 0, Math.PI * 2);
      c2d.fill();
      c2d.restore();
    }

    // Icy North Pole cap at center
    c2d.fillStyle = 'rgba(240, 250, 255, 0.88)';
    c2d.beginPath();
    c2d.arc(0, 0, R * 0.14, 0, Math.PI * 2);
    c2d.fill();
    c2d.fillStyle = '#73b3d9';
    c2d.beginPath();
    c2d.arc(0, 0, R * 0.045, 0, Math.PI * 2);
    c2d.fill();

    c2d.restore(); // End rotating surface

    // FIXED vertical night shadow on the RIGHT half (away from sun, NEVER rotates!)
    const shadowGrad = c2d.createLinearGradient(cx - 5, cy, cx + 8, cy);
    shadowGrad.addColorStop(0, 'rgba(6, 15, 38, 0)');
    shadowGrad.addColorStop(1, 'rgba(6, 15, 38, 0.72)');
    c2d.fillStyle = shadowGrad;
    c2d.fillRect(cx - 5, cy - R - 2, 14, R * 2 + 4);

    c2d.fillStyle = 'rgba(6, 15, 38, 0.72)';
    c2d.fillRect(cx + 8, cy - R - 2, R + 4, R * 2 + 4);

    // Subtle crisp vertical terminator guideline
    c2d.strokeStyle = 'rgba(195, 232, 255, 0.26)';
    c2d.lineWidth = 1.5;
    c2d.beginPath();
    c2d.moveTo(cx, cy - R);
    c2d.lineTo(cx, cy + R);
    c2d.stroke();

    // Sphere depth rim shading
    const rim = c2d.createRadialGradient(cx - R * 0.25, cy - R * 0.2, R * 0.65, cx, cy, R);
    rim.addColorStop(0, 'rgba(255, 255, 255, 0)');
    rim.addColorStop(1, 'rgba(6, 18, 42, 0.34)');
    c2d.fillStyle = rim;
    c2d.fillRect(cx - R, cy - R, R * 2, R * 2);

    c2d.restore(); // End Earth clip

    // Thin outer edge ring
    c2d.strokeStyle = 'rgba(180, 228, 255, 0.35)';
    c2d.lineWidth = 1.5;
    c2d.beginPath();
    c2d.arc(cx, cy, R, 0, Math.PI * 2);
    c2d.stroke();
  }

  function drawSpinGuide(houseAngles, avoidRects) {
    if (state.phase === 'guess' || isPoster) return;
    const { cx, cy, R, w, h } = layout;
    const showWarn = state.cwWarnTimer > 0;
    const showIdle = state.phase === 'act' && !state.demo && !drag.active;
    if (!showWarn && !showIdle) return;

    const alpha = showWarn
      ? 0.94
      : (reducedMotion ? 0.55 : (0.40 + 0.26 * (0.5 + 0.5 * Math.sin(state.t * 3.0))));
    const color = showWarn ? '#f2a28a' : '#bfe8ff';

    const rGuide = R + 11;
    // Candidate curved CCW arc positions (canvas radians)
    const arcOptions = [
      { midDeg: 307, aStart: 1.24, aEnd: 0.60, bias: 0 },   // bottom-right
      { midDeg: 53, aStart: -0.60, aEnd: -1.24, bias: 1 },  // top-right
      { midDeg: 127, aStart: -1.90, aEnd: -2.54, bias: 2 }, // top-left
      { midDeg: 233, aStart: 2.54, aEnd: 1.90, bias: 3 }    // bottom-left
    ];

    let bestArc = arcOptions[0];
    let bestScore = Infinity;
    for (let i = 0; i < arcOptions.length; i++) {
      const opt = arcOptions[i];
      let score = opt.bias * 20;
      for (let j = 0; j < houseAngles.length; j++) {
        const d = angDistDeg(opt.midDeg, houseAngles[j]);
        if (d < 42) score += (42 - d) * 40;
      }
      for (let s = 0; s <= 4; s++) {
        const frac = s / 4;
        const a = opt.aStart + (opt.aEnd - opt.aStart) * frac;
        const px = cx + rGuide * Math.cos(a);
        const py = cy + rGuide * Math.sin(a);
        const ptRect = { x: px - 6, y: py - 6, w: 12, h: 12 };
        for (let k = 0; k < avoidRects.length; k++) {
          if (rectIntersectArea(ptRect, avoidRects[k], 4) > 0) {
            score += 400;
          }
        }
      }
      if (score < bestScore) {
        bestScore = score;
        bestArc = opt;
      }
    }

    c2d.save();
    c2d.strokeStyle = color;
    c2d.fillStyle = color;
    c2d.globalAlpha = alpha;
    c2d.lineWidth = showWarn ? 3 : 2.2;
    c2d.setLineDash([5, 4]);
    c2d.beginPath();
    c2d.arc(cx, cy, rGuide, bestArc.aStart, bestArc.aEnd, true); // anticlockwise = true
    c2d.stroke();
    c2d.setLineDash([]);

    // Arrowhead at aEnd pointing CCW (tangent = aEnd - PI/2)
    const tipX = cx + rGuide * Math.cos(bestArc.aEnd);
    const tipY = cy + rGuide * Math.sin(bestArc.aEnd);
    const tang = bestArc.aEnd - Math.PI / 2;
    c2d.beginPath();
    c2d.moveTo(tipX, tipY);
    c2d.lineTo(tipX - 9 * Math.cos(tang - 0.5), tipY - 9 * Math.sin(tang - 0.5));
    c2d.lineTo(tipX - 9 * Math.cos(tang + 0.5), tipY - 9 * Math.sin(tang + 0.5));
    c2d.closePath();
    c2d.fill();

    if (showWarn) {
      c2d.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      const label = '逆時針轉';
      const tw = Math.ceil(c2d.measureText(label).width);
      const tx = Math.max(8, Math.min(w - tw - 8, tipX >= cx ? tipX + 6 : tipX - tw - 6));
      const ty = Math.max(24, Math.min(h - 18, tipY <= cy ? tipY - 12 : tipY + 12));
      c2d.textAlign = 'left';
      c2d.textBaseline = 'middle';
      c2d.fillText(label, tx, ty);
    }
    c2d.restore();
  }

  function drawHouseBody(deg, opts) {
    const { cx, cy, R } = layout;
    const rad = (deg * Math.PI) / 180;
    const lit = isAngleLit(deg);
    const scale = getHouseScale();

    const hx = cx + R * Math.cos(rad);
    const hy = cy - R * Math.sin(rad);

    c2d.save();
    c2d.translate(hx, hy);
    // Outward normal points along -Y after rotating by (-rad + PI/2)
    c2d.rotate(-rad + Math.PI / 2);
    c2d.scale(scale, scale);

    // Focus marker ring around friend's house when checked
    if (opts.focused) {
      const pulse = (isPoster || reducedMotion) ? 1 : (1 + 0.08 * Math.sin(state.t * 4.5));
      c2d.save();
      c2d.strokeStyle = '#ffe066';
      c2d.lineWidth = 2.4;
      c2d.setLineDash([5, 4]);
      c2d.beginPath();
      c2d.arc(0, -15, 22 * pulse, 0, Math.PI * 2);
      c2d.stroke();
      c2d.restore();
    }

    // Small ground pad anchoring the house onto Earth's edge
    c2d.fillStyle = lit ? '#61c96e' : '#316e54';
    roundRectPath(c2d, -13.5, -1.5, 27, 4, 2);
    c2d.fill();

    // Flagpole & flag on roof right
    c2d.strokeStyle = lit ? '#d8e4ea' : '#b2c2db';
    c2d.lineWidth = 1.9;
    c2d.beginPath();
    c2d.moveTo(8.5, -21.5);
    c2d.lineTo(8.5, -32.5);
    c2d.stroke();
    c2d.fillStyle = opts.flagColor;
    c2d.beginPath();
    c2d.moveTo(8.5, -32.5);
    c2d.lineTo(17.5, -29);
    c2d.lineTo(8.5, -25.5);
    c2d.closePath();
    c2d.fill();

    // House walls
    c2d.fillStyle = lit ? '#fff7e6' : '#a9bad4';
    c2d.strokeStyle = lit ? '#b8895f' : '#364663';
    c2d.lineWidth = 1.5;
    roundRectPath(c2d, -12.5, -18, 25, 18.5, 2.5);
    c2d.fill();
    c2d.stroke();

    // Distinct, easily recognizable roof
    c2d.fillStyle = opts.roofColor;
    c2d.beginPath();
    c2d.moveTo(-15.5, -16.5);
    c2d.lineTo(0, -29.5);
    c2d.lineTo(15.5, -16.5);
    c2d.closePath();
    c2d.fill();
    c2d.strokeStyle = opts.roofStroke;
    c2d.lineWidth = 1.5;
    c2d.lineJoin = 'round';
    c2d.stroke();

    // Door
    c2d.fillStyle = lit ? '#b57b52' : '#5e4b45';
    roundRectPath(c2d, -3, -9, 6, 9.5, 1.5);
    c2d.fill();

    // Windows (daytime sky glass, brightly glowing warm yellow at night!)
    const winPositions = [-9.5, 4.5];
    for (let i = 0; i < winPositions.length; i++) {
      const wx = winPositions[i];
      if (!lit) {
        const g = c2d.createRadialGradient(wx + 2.5, -12, 1, wx + 2.5, -12, 10.5);
        g.addColorStop(0, 'rgba(255, 232, 100, 0.92)');
        g.addColorStop(1, 'rgba(255, 210, 80, 0)');
        c2d.fillStyle = g;
        c2d.beginPath();
        c2d.arc(wx + 2.5, -12, 10.5, 0, Math.PI * 2);
        c2d.fill();
      }
      c2d.fillStyle = lit ? '#7bc2eb' : '#ffe95c';
      c2d.fillRect(wx, -14.5, 5, 5);
      c2d.strokeStyle = lit ? '#4c82a3' : '#d69014';
      c2d.lineWidth = 0.9;
      c2d.strokeRect(wx, -14.5, 5, 5);
    }

    c2d.restore();
  }

  function drawSkyBadge(x, y, lit, unknown = false, r = 13) {
    c2d.save();
    c2d.translate(x, y);

    c2d.fillStyle = unknown ? '#2c3d63' : (lit ? '#57bdf2' : '#142652');
    c2d.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    c2d.lineWidth = 1.8;
    c2d.beginPath();
    c2d.arc(0, 0, r, 0, Math.PI * 2);
    c2d.fill();
    c2d.stroke();

    if (unknown) {
      c2d.fillStyle = '#ffe599';
      c2d.font = `700 ${Math.round(r * 1.05)}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
      c2d.textAlign = 'center';
      c2d.textBaseline = 'middle';
      c2d.fillText('？', 0, 0.5);
    } else if (lit) {
      c2d.fillStyle = '#ffe052';
      c2d.beginPath();
      c2d.arc(0, 0, r * 0.42, 0, Math.PI * 2);
      c2d.fill();
      c2d.strokeStyle = '#ffe052';
      c2d.lineWidth = 1.6;
      c2d.lineCap = 'round';
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        c2d.beginPath();
        c2d.moveTo(Math.cos(a) * r * 0.56, Math.sin(a) * r * 0.56);
        c2d.lineTo(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78);
        c2d.stroke();
      }
    } else {
      c2d.fillStyle = '#ffe680';
      c2d.beginPath();
      c2d.arc(-r * 0.14, r * 0.03, r * 0.44, 0, Math.PI * 2);
      c2d.fill();
      c2d.fillStyle = '#142652';
      c2d.beginPath();
      c2d.arc(r * 0.16, -r * 0.1, r * 0.38, 0, Math.PI * 2);
      c2d.fill();

      c2d.fillStyle = '#ffffff';
      c2d.beginPath();
      c2d.arc(r * 0.36, -r * 0.36, Math.max(1, r * 0.1), 0, Math.PI * 2);
      c2d.arc(r * 0.45, r * 0.24, Math.max(0.9, r * 0.08), 0, Math.PI * 2);
      c2d.arc(r * 0.1, r * 0.44, Math.max(0.8, r * 0.07), 0, Math.PI * 2);
      c2d.fill();
    }

    c2d.restore();
  }

  function getLabelMetrics(labelText) {
    const isNarrow = layout.narrow;
    const fontSize = isNarrow ? 13 : 15;
    const font = `700 ${fontSize}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
    const skyD = isNarrow ? 22 : 28;
    const padRight = isNarrow ? 8 : 13;
    const gap = isNarrow ? 5 : 6;
    const lines = (isNarrow && labelText === '好朋友的家')
      ? ['好朋友', '的家']
      : [labelText];

    c2d.font = font;
    let maxTextW = 0;
    for (let i = 0; i < lines.length; i++) {
      maxTextW = Math.max(maxTextW, Math.ceil(c2d.measureText(lines[i]).width));
    }

    const lineH = isNarrow ? 15 : 18;
    const boxW = skyD + 2 + gap + maxTextW + padRight;
    const boxH = lines.length > 1 ? (lines.length * lineH + 8) : (isNarrow ? 28 : 34);
    return { font, lines, lineH, skyD, gap, boxW, boxH };
  }

  function earthOverlapPenalty(bx, by, bw, bh) {
    const { cx, cy, R } = layout;
    const cols = 7;
    const rows = 5;
    let pen = 0;
    const pad = 3;
    for (let r = 0; r < rows; r++) {
      const py = by + ((r + 0.5) / rows) * bh;
      for (let c = 0; c < cols; c++) {
        const px = bx + ((c + 0.5) / cols) * bw;
        const d = Math.hypot(px - cx, py - cy);
        if (d < R + pad) {
          const depth = (R + pad) - d;
          // Strongly penalize covering Earth's dark half (right hemisphere)
          const weight = px >= cx ? 110 : 60;
          pen += weight * (1 + depth * 0.14);
        }
      }
    }
    return pen;
  }

  function leaderCrossPenalty(hx, hy, box, otherHouseRects) {
    const { cx, cy, R } = layout;
    const attach = getLeaderAttachPoint(hx, hy, box);
    let pen = 0;
    const steps = 6;
    for (let i = 1; i < steps; i++) {
      const frac = i / steps;
      const px = hx + (attach.x - hx) * frac;
      const py = hy + (attach.y - hy) * frac;
      if (Math.hypot(px - cx, py - cy) < R - 4) {
        pen += 350;
      }
      const dot = { x: px - 2, y: py - 2, w: 4, h: 4 };
      for (let j = 0; j < otherHouseRects.length; j++) {
        if (rectIntersectArea(dot, otherHouseRects[j], 2) > 0) {
          pen += 1200;
        }
      }
    }
    return pen;
  }

  // Compute safe exterior box ~30 px outside the house with zero house overlap
  function computeLabelBox(deg, labelText, houseTight, otherHouseRects, avoidRects) {
    const { w, h } = layout;
    const m = getLabelMetrics(labelText);
    const { boxW, boxH } = m;
    const cxH = houseTight.x + houseTight.w / 2;
    const cyH = houseTight.y + houseTight.h / 2;

    const candidates = [];
    const angOffsets = [0, -25, 25, -45, 45, -65, 65, -85, 85, -105, 105];
    const dists = [
      30 + Math.max(boxW, boxH) * 0.52,
      46 + Math.max(boxW, boxH) * 0.52,
      64 + Math.max(boxW, boxH) * 0.52
    ];

    for (let i = 0; i < angOffsets.length; i++) {
      const a = ((deg + angOffsets[i]) * Math.PI) / 180;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      for (let j = 0; j < dists.length; j++) {
        const d = dists[j];
        candidates.push({
          x: cxH + cos * d - boxW / 2,
          y: cyH - sin * d - boxH / 2
        });
      }
    }

    // Outer-edge slots so narrow screens always find clean spots outside Earth's dark half
    const padX = 6;
    const rightEdgeX = Math.max(padX, w - boxW - padX);
    for (let y = 26; y <= h - boxH - 6; y += 12) {
      candidates.push({ x: rightEdgeX, y });
      candidates.push({ x: padX, y });
    }
    for (let x = padX; x <= rightEdgeX; x += 22) {
      candidates.push({ x, y: 10 });
      candidates.push({ x, y: 24 });
      candidates.push({ x, y: h - boxH - 6 });
    }

    const allHouses = [houseTight, ...otherHouseRects];
    let bestBox = null;
    let bestScore = Infinity;

    for (let i = 0; i < candidates.length; i++) {
      const raw = candidates[i];
      const bx = Math.round(Math.max(padX, Math.min(w - boxW - padX, raw.x)));
      const by = Math.round(Math.max(8, Math.min(h - boxH - 6, raw.y)));
      const box = { x: bx, y: by, w: boxW, h: boxH };

      let score = 0;

      // Hard protection: never cover any house
      for (let j = 0; j < allHouses.length; j++) {
        const hr = allHouses[j];
        const ov = rectIntersectArea(box, hr, 6);
        if (ov > 0) {
          score += 200000 + ov * 1000;
        }
      }

      // Minimum clearance from its own house
      const gap = rectEdgeDistance(box, houseTight);
      if (gap < 18) {
        score += (18 - gap) * 1800;
      }

      // Ideal gap ~30 px outside the house
      score += Math.abs(gap - 30) * 18;
      if (gap > 75) {
        score += (gap - 75) * 28;
      }

      // Keep clear of turn counter, headers, sun, and other label pills
      for (let j = 0; j < avoidRects.length; j++) {
        const ov = rectIntersectArea(box, avoidRects[j], 5);
        if (ov > 0) {
          score += 65000 + ov * 400;
        }
      }

      // Protect Earth (especially dark half) from being covered
      score += earthOverlapPenalty(bx, by, boxW, boxH);

      // Keep leader line outside Earth and clear of the opposite house
      score += leaderCrossPenalty(cxH, cyH, box, otherHouseRects);

      // Gentle preference for placing labels slightly above house on ties
      if (by + boxH / 2 > cyH) {
        score += 8;
      }

      if (score < bestScore) {
        bestScore = score;
        bestBox = box;
      }
    }

    return {
      x: bestBox.x,
      y: bestBox.y,
      w: m.boxW,
      h: m.boxH,
      skyD: m.skyD,
      font: m.font,
      lines: m.lines,
      lineH: m.lineH,
      gap: m.gap
    };
  }

  function drawLeaderLine(hx, hy, box, lineColor) {
    const attach = getLeaderAttachPoint(hx, hy, box);
    if (Math.hypot(attach.x - hx, attach.y - hy) < 2) return;

    c2d.save();
    c2d.lineCap = 'round';
    c2d.strokeStyle = 'rgba(8, 18, 41, 0.80)';
    c2d.lineWidth = 4.2;
    c2d.beginPath();
    c2d.moveTo(hx, hy);
    c2d.lineTo(attach.x, attach.y);
    c2d.stroke();

    c2d.strokeStyle = lineColor;
    c2d.lineWidth = 2.2;
    c2d.beginPath();
    c2d.moveTo(hx, hy);
    c2d.lineTo(attach.x, attach.y);
    c2d.stroke();
    c2d.restore();
  }

  function drawLeaderDot(hx, hy, box, dotColor) {
    const attach = getLeaderAttachPoint(hx, hy, box);
    if (Math.hypot(attach.x - hx, attach.y - hy) < 2) return;
    c2d.save();
    c2d.fillStyle = dotColor;
    c2d.strokeStyle = '#ffffff';
    c2d.lineWidth = 1.2;
    c2d.beginPath();
    c2d.arc(attach.x, attach.y, 3.2, 0, Math.PI * 2);
    c2d.fill();
    c2d.stroke();
    c2d.restore();
  }

  function drawHouseLabel(box, dotColor, lit, unknown) {
    c2d.save();
    const radius = Math.min(16, box.h / 2);
    c2d.fillStyle = 'rgba(255, 255, 255, 0.95)';
    c2d.strokeStyle = dotColor;
    c2d.lineWidth = 2;
    roundRectPath(c2d, box.x, box.y, box.w, box.h, radius);
    c2d.fill();
    c2d.stroke();

    // Sky bubble inside left side of pill
    const skyX = box.x + 2 + box.skyD / 2;
    const skyY = box.y + box.h / 2;
    drawSkyBadge(skyX, skyY, lit, unknown, box.skyD / 2);

    // Label text (1 line normally, 2 compact lines for friend's house on narrow screens)
    c2d.font = box.font;
    c2d.fillStyle = '#1f3436';
    c2d.textAlign = 'left';
    c2d.textBaseline = 'middle';
    const textX = box.x + 2 + box.skyD + box.gap;
    if (box.lines.length === 1) {
      c2d.fillText(box.lines[0], textX, box.y + box.h / 2 + 0.5);
    } else {
      const startY = box.y + box.h / 2 - ((box.lines.length - 1) * box.lineH) / 2 + 0.5;
      for (let i = 0; i < box.lines.length; i++) {
        c2d.fillText(box.lines[i], textX, startY + i * box.lineH);
      }
    }
    c2d.restore();
  }

  function drawTopDayNightHeaders() {
    const { w, cx, R, narrow } = layout;
    const font = narrow
      ? '700 12.5px system-ui, -apple-system, "Noto Sans TC", sans-serif'
      : '700 15px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    const y = narrow ? 15 : 20;
    const hBox = narrow ? 18 : 22;
    const leftText = '☀️ 白天';
    const rightText = '🌙 黑夜';

    c2d.save();
    c2d.font = font;
    c2d.textBaseline = 'middle';

    const leftW = Math.ceil(c2d.measureText(leftText).width);
    const rightW = Math.ceil(c2d.measureText(rightText).width);

    let leftRect;
    let rightRect;
    if (narrow) {
      c2d.textAlign = 'left';
      c2d.fillStyle = '#ffe599';
      c2d.fillText(leftText, 8, y);
      leftRect = { x: 6, y: y - hBox / 2, w: leftW + 4, h: hBox };

      c2d.textAlign = 'right';
      c2d.fillStyle = '#b4d0ff';
      c2d.fillText(rightText, w - 8, y);
      rightRect = { x: w - 8 - rightW - 2, y: y - hBox / 2, w: rightW + 4, h: hBox };
    } else {
      const lx = cx - Math.max(60, R * 0.52);
      const rx = cx + Math.max(60, R * 0.52);
      c2d.textAlign = 'right';
      c2d.fillStyle = '#ffe599';
      c2d.fillText(leftText, lx, y);
      leftRect = { x: lx - leftW - 2, y: y - hBox / 2, w: leftW + 4, h: hBox };

      c2d.textAlign = 'left';
      c2d.fillStyle = '#b4d0ff';
      c2d.fillText(rightText, rx, y);
      rightRect = { x: rx - 2, y: y - hBox / 2, w: rightW + 4, h: hBox };
    }
    c2d.restore();
    return [leftRect, rightRect];
  }

  function getTurnCounterRect() {
    const { w, h, narrow } = layout;
    const text = `轉了 ${state.turns} 圈＝${state.turns} 天`;
    const font = narrow
      ? '700 12.5px system-ui, -apple-system, "Noto Sans TC", sans-serif'
      : '700 15px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    c2d.font = font;
    const tw = Math.ceil(c2d.measureText(text).width);
    const padX = narrow ? 9 : 12;
    const bw = tw + padX * 2;
    const bh = narrow ? 26 : 32;
    const bx = w - bw - (narrow ? 8 : 10);
    const by = h - bh - (narrow ? 6 : 10);
    return { x: bx, y: by, w: bw, h: bh, text, font };
  }

  function drawTurnCounter(rect) {
    c2d.save();
    c2d.fillStyle = 'rgba(11, 24, 51, 0.88)';
    c2d.strokeStyle = 'rgba(215, 230, 232, 0.50)';
    c2d.lineWidth = 1.5;
    roundRectPath(c2d, rect.x, rect.y, rect.w, rect.h, layout.narrow ? 10 : 12);
    c2d.fill();
    c2d.stroke();

    c2d.font = rect.font;
    c2d.fillStyle = '#ffffff';
    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';
    c2d.fillText(rect.text, rect.x + rect.w / 2, rect.y + rect.h / 2 + 0.5);
    c2d.restore();
  }

  function drawFlashBadge(avoidRects) {
    if (!state.flash) return;
    const { cx, cy, R, w, h, narrow } = layout;
    const { text, type, age, dur } = state.flash;
    const progress = age / dur;
    const alpha = progress < 0.15
      ? progress / 0.15
      : (progress > 0.72 ? Math.max(0, (1 - progress) / 0.28) : 1);

    c2d.save();
    c2d.globalAlpha = alpha;
    c2d.font = narrow
      ? '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif'
      : '700 16px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    const label = type === 'sunrise' ? `🌅 ${text}` : `🌇 ${text}`;
    const tw = Math.ceil(c2d.measureText(label).width);
    const bw = tw + 20;
    const bh = narrow ? 28 : 32;

    // Position near terminator crossing: top for sunrise, bottom for sunset
    let bx = cx - bw / 2;
    let by = type === 'sunrise'
      ? Math.max(8, cy - R - (narrow ? 40 : 54))
      : Math.min(h - bh - 8, cy + R + (narrow ? 12 : 22));

    for (let iter = 0; iter < 3; iter++) {
      for (let i = 0; i < avoidRects.length; i++) {
        const ar = avoidRects[i];
        if (bx < ar.x + ar.w + 4 && bx + bw + 4 > ar.x && by < ar.y + ar.h + 4 && by + bh + 4 > ar.y) {
          bx = ar.x > cx ? Math.max(8, ar.x - bw - 6) : Math.min(w - bw - 8, ar.x + ar.w + 6);
        }
      }
    }

    c2d.fillStyle = type === 'sunrise' ? '#ffd966' : '#f28c6b';
    c2d.strokeStyle = '#ffffff';
    c2d.lineWidth = 2;
    roundRectPath(c2d, bx, by, bw, bh, bh / 2);
    c2d.fill();
    c2d.stroke();

    c2d.fillStyle = '#1f3436';
    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';
    c2d.fillText(label, bx + bw / 2, by + bh / 2 + 0.5);
    c2d.restore();
  }

  function drawSparkles() {
    if (!state.sparkles.length) return;
    c2d.save();
    for (let i = 0; i < state.sparkles.length; i++) {
      const p = state.sparkles[i];
      const a = Math.max(0, 1 - p.age / p.dur);
      c2d.globalAlpha = a;
      c2d.fillStyle = p.color;
      c2d.beginPath();
      const r = p.r * (0.6 + 0.4 * a);
      c2d.moveTo(p.x, p.y - r * 1.6);
      c2d.lineTo(p.x + r * 0.5, p.y - r * 0.5);
      c2d.lineTo(p.x + r * 1.6, p.y);
      c2d.lineTo(p.x + r * 0.5, p.y + r * 0.5);
      c2d.lineTo(p.x, p.y + r * 1.6);
      c2d.lineTo(p.x - r * 0.5, p.y + r * 0.5);
      c2d.lineTo(p.x - r * 1.6, p.y);
      c2d.lineTo(p.x - r * 0.5, p.y - r * 0.5);
      c2d.closePath();
      c2d.fill();
    }
    c2d.restore();
  }

  function draw() {
    const { w, h, dpr } = layout;
    c2d.save();
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    c2d.clearRect(0, 0, w, h);

    const sunRect = drawSpaceAndSun();
    const headerRects = drawTopDayNightHeaders();
    drawEarth();

    const showFriend = state.step === 3;
    const friendDeg = state.angleDeg + 180;
    const houseLit = isAngleLit(state.angleDeg);
    const friendLit = isAngleLit(friendDeg);
    const houseScale = getHouseScale();

    const counterRect = getTurnCounterRect();
    const linTight = getHouseRect(state.angleDeg);
    const friendTight = showFriend ? getHouseRect(friendDeg) : null;
    const allHouseRects = friendTight ? [linTight, friendTight] : [linTight];
    const baseAvoid = [counterRect, ...headerRects, sunRect];

    const linBox = computeLabelBox(
      state.angleDeg,
      '林的家',
      linTight,
      friendTight ? [friendTight] : [],
      baseAvoid
    );

    const friendBox = showFriend
      ? computeLabelBox(
          friendDeg,
          '好朋友的家',
          friendTight,
          [linTight],
          [...baseAvoid, linBox]
        )
      : null;

    const labelRects = friendBox ? [linBox, friendBox] : [linBox];
    const houseAngles = showFriend ? [state.angleDeg, friendDeg] : [state.angleDeg];

    // Spin guide avoids both houses and labels
    drawSpinGuide(houseAngles, [...baseAvoid, ...labelRects]);

    // Leader lines underneath houses and label pills
    const linCenter = getHousePos(state.angleDeg, 15 * houseScale);
    drawLeaderLine(linCenter.x, linCenter.y, linBox, '#ff9882');

    let friendCenter = null;
    if (showFriend) {
      friendCenter = getHousePos(friendDeg, 15 * houseScale);
      drawLeaderLine(friendCenter.x, friendCenter.y, friendBox, '#8fa8ff');
    }

    // House bodies clearly visible on Earth's rim
    drawHouseBody(state.angleDeg, {
      roofColor: '#ee694e',
      roofStroke: '#8f2e1d',
      flagColor: '#ffd166',
      focused: false
    });

    if (showFriend) {
      drawHouseBody(friendDeg, {
        roofColor: '#5d7ef0',
        roofStroke: '#293f94',
        flagColor: '#6fe6c1',
        focused: state.friendChecked
      });
    }

    // Exterior label pills and anchor dots on top
    drawHouseLabel(linBox, '#e86f58', houseLit, false);
    drawLeaderDot(linCenter.x, linCenter.y, linBox, '#e86f58');

    if (showFriend) {
      drawHouseLabel(friendBox, '#5d7ef0', friendLit, !state.friendChecked);
      drawLeaderDot(friendCenter.x, friendCenter.y, friendBox, '#5d7ef0');
    }

    drawTurnCounter(counterRect);
    drawFlashBadge([...baseAvoid, ...labelRects, ...allHouseRects]);
    drawSparkles();

    c2d.restore();
  }

  // Pointer interaction on canvas
  function getCanvasPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function pointAngleCCW(x, y) {
    return (Math.atan2(-(y - layout.cy), x - layout.cx) * 180) / Math.PI;
  }

  function onPointerDown(e) {
    if (state.phase === 'guess') return;
    const pt = getCanvasPoint(e);
    const dx = pt.x - layout.cx;
    const dy = pt.y - layout.cy;
    const dist = Math.hypot(dx, dy);

    // Check tap on Friend's house in Step 3
    if (state.step === 3) {
      const fp = getHousePos(state.angleDeg + 180, 15 * getHouseScale());
      if (Math.hypot(pt.x - fp.x, pt.y - fp.y) <= 44) {
        if (!state.friendChecked) {
          startDemo('check');
        }
      }
    }

    if (dist > layout.R * 1.65) return;

    // Cancel running demo so user takes direct control
    if (state.demo) {
      state.demo = null;
      renderUI();
    }

    drag.active = true;
    drag.pointerId = e.pointerId;
    drag.lastPtrAngle = pointAngleCCW(pt.x, pt.y);
    drag.moved = false;
    drag.downX = pt.x;
    drag.downY = pt.y;
    canvas.classList.add('is-dragging');
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (_) {}
  }

  function onPointerMove(e) {
    if (!drag.active || e.pointerId !== drag.pointerId) return;
    if (state.phase === 'guess') {
      drag.active = false;
      canvas.classList.remove('is-dragging');
      return;
    }
    const pt = getCanvasPoint(e);
    const dist = Math.hypot(pt.x - layout.cx, pt.y - layout.cy);
    if (dist < 10) return;

    const curAngle = pointAngleCCW(pt.x, pt.y);
    let delta = curAngle - drag.lastPtrAngle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    drag.lastPtrAngle = curAngle;

    if (delta > 0.15) {
      // Counter-clockwise drag -> rotate Earth!
      drag.moved = true;
      advanceCCW(delta, false);
    } else if (delta < -1.2) {
      // Clockwise drag -> Earth does NOT move; show subtle CCW guide
      state.cwWarnTimer = 0.9;
      soundBump();
    }
  }

  function onPointerUp(e) {
    if (!drag.active || e.pointerId !== drag.pointerId) return;
    drag.active = false;
    canvas.classList.remove('is-dragging');
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch (_) {}
    if (drag.moved) {
      checkStepCompletion(true);
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown, { signal });
  canvas.addEventListener('pointermove', onPointerMove, { signal });
  canvas.addEventListener('pointerup', onPointerUp, { signal });
  canvas.addEventListener('pointercancel', onPointerUp, { signal });

  // Button listeners
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      soundClick();
      setStep(Number(btn.dataset.step));
    }, { signal });
  });

  muteBtn.addEventListener('click', () => {
    state.muted = !state.muted;
    if (ctx.audio) {
      if (typeof ctx.audio.setMuted === 'function') ctx.audio.setMuted(state.muted);
      else if (typeof ctx.audio.toggle === 'function') ctx.audio.toggle();
    }
    updateMuteUI();
    if (!state.muted) soundClick();
  }, { signal });

  retryBtn.addEventListener('click', () => {
    soundClick();
    setStep(state.step);
  }, { signal });

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) {
      soundClick();
      setStep(state.step - 1);
    }
  }, { signal });

  nextBtn.addEventListener('click', () => {
    if (state.step < 3) {
      soundClick();
      setStep(state.step + 1);
    }
  }, { signal });

  // Keyboard support: Space = demo; ArrowLeft = CCW small turn (ArrowRight does not move)
  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (state.phase === 'guess') return;

    if (e.code === 'Space') {
      e.preventDefault();
      if (state.step === 3 && !state.friendChecked) {
        startDemo('half');
      } else {
        startDemo();
      }
    } else if (e.code === 'ArrowLeft') {
      e.preventDefault();
      if (state.demo) {
        state.demo = null;
        renderUI();
      }
      advanceCCW(15, false);
      checkStepCompletion(true);
    } else if (e.code === 'ArrowRight') {
      e.preventDefault();
      state.cwWarnTimer = 0.9;
      soundBump();
    }
  }, { signal });

  // Animation loop via ctx.onTick ONLY
  let tickUnsub = null;
  function onTick(dtRaw) {
    if (isPoster) return;
    const dt = Math.min(Math.max(Number(dtRaw) || 0.016, 0), 0.1);
    state.t += dt;

    if (state.cwWarnTimer > 0) {
      state.cwWarnTimer = Math.max(0, state.cwWarnTimer - dt);
    }

    if (state.flash) {
      state.flash.age += dt;
      if (state.flash.age >= state.flash.dur) {
        state.flash = null;
      }
    }

    if (state.sparkles.length) {
      for (let i = state.sparkles.length - 1; i >= 0; i--) {
        const p = state.sparkles[i];
        p.age += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.95;
        p.vy *= 0.95;
        if (p.age >= p.dur) state.sparkles.splice(i, 1);
      }
    }

    if (state.demo) {
      if (state.demo.delay > 0) {
        state.demo.delay = Math.max(0, state.demo.delay - dt);
      } else {
        const stepDeg = Math.min(state.demo.remainingDeg, state.demo.speed * dt);
        state.demo.remainingDeg -= stepDeg;
        advanceCCW(stepDeg, false);
        if (state.demo && state.demo.remainingDeg <= 0.01) {
          const done = state.demo.onDone;
          state.demo = null;
          renderUI();
          if (done) done();
        }
      }
    }

    draw();
  }

  if (typeof ctx.onTick === 'function') {
    tickUnsub = ctx.onTick(onTick);
  }

  // Resize observer
  const ro = new ResizeObserver(() => resize());
  ro.observe(labEl);

  // Test hook API
  const labApi = {
    setStep(n) {
      setStep(n);
    },
    setParam(key, value) {
      if (key === 'angleDeg') {
        const target = Number(value) || 0;
        const delta = ((target - state.angleDeg) % 360 + 360) % 360;
        if (delta > 0) advanceCCW(delta, true);
        else state.angleDeg = target;
      } else if (key === 'phase' && (value === 'guess' || value === 'act' || value === 'result')) {
        state.phase = value;
      } else if (key === 'guess') {
        state.guess = value;
      } else if (key === 'turns') {
        state.turns = Math.max(0, Math.floor(Number(value) || 0));
      } else if (key === 'friendChecked') {
        state.friendChecked = Boolean(value);
      } else if (key === 'muted') {
        state.muted = Boolean(value);
        updateMuteUI();
      }
      renderUI();
      draw();
    },
    run() {
      if (state.phase === 'guess') {
        state.guess = STEPS[state.step].correct;
        state.phase = 'act';
        renderUI();
      }
      startDemo(state.step === 3 ? 'half' : undefined);
    },
    state() {
      const houseLit = isAngleLit(state.angleDeg);
      const friendLit = isAngleLit(state.angleDeg + 180);
      return {
        step: state.step,
        phase: state.phase,
        angleDeg: Number(normAngle(state.angleDeg).toFixed(1)),
        houseLit,
        turns: state.turns,
        friendLit
      };
    }
  };

  (window.__labs ||= {})['A1_spin_earth'] = labApi;

  // Initialize state
  updateMuteUI();
  if (isPoster) {
    state.step = 3;
    state.phase = 'result';
    state.guess = 'night';
    state.angleDeg = 168;
    state.turns = 1;
    state.friendChecked = true;
    state.t = 1.2;
    renderUI();
  } else {
    setStep(1);
  }
  resize();

  function reset() {
    setStep(1);
  }

  function destroy() {
    ro.disconnect();
    if (typeof tickUnsub === 'function') tickUnsub();
    if (localAudioCtx && typeof localAudioCtx.close === 'function') {
      localAudioCtx.close().catch(() => {});
      localAudioCtx = null;
    }
    if (window.__labs && window.__labs['A1_spin_earth'] === labApi) {
      delete window.__labs['A1_spin_earth'];
    }
  }

  return { reset, destroy };
}
