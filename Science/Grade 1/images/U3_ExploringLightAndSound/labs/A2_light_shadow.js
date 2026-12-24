export const css = ".lab{--lab-card:#ffffff;--lab-bg:#f4f8f8;--lab-border:#d7e6e8;--lab-radius:14px;--lab-text:#1f3436;--lab-muted:#5e7376;--lab-primary:#1f555c;--lab-primary-soft:#e6f5f7;--lab-accent:#f2a28a;--lab-font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--lab-bg);color:var(--lab-text);font-family:var(--lab-font);border:1px solid var(--lab-border);border-radius:var(--lab-radius);display:flex;flex-direction:column;gap:10px;overflow-x:hidden;outline:none}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;width:100%}.lab-top .ck-ui-tabs{display:flex;flex:1 1 auto;min-width:0;gap:6px}.lab-top .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;line-height:1.25;white-space:normal;word-break:keep-all}.lab-top .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px}.lab-stage{position:relative;width:100%;border-radius:var(--lab-radius);border:1px solid var(--lab-border);overflow:hidden;background:#2b3b47;line-height:0}.lab-canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none;outline:none}.lab-panel{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:10px;width:100%;align-items:stretch}.lab.is-narrow .lab-panel{grid-template-columns:minmax(0,1fr)}.lab-card{background:var(--lab-card);border:1px solid var(--lab-border);border-radius:var(--lab-radius);padding:12px 14px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-msg-title{margin:0;font-size:18px;font-weight:700;line-height:1.4;color:var(--lab-primary)}.lab-msg-sub{margin:0;font-size:16px;line-height:1.45;color:var(--lab-text)}.lab-quote{margin:0;padding:8px 10px;font-size:15px;line-height:1.45;color:var(--lab-primary);background:var(--lab-primary-soft);border-radius:10px;border-left:4px solid var(--lab-primary)}.lab-choices{display:flex;flex-direction:column;gap:8px;width:100%}.lab-choices .ck-ui-choice{width:100%;min-height:48px;display:flex;align-items:center;justify-content:flex-start;text-align:left}.lab-ctrl{justify-content:flex-end}.lab-hint{margin:0;font-size:15px;line-height:1.4;color:var(--lab-muted)}.lab-ops{display:flex;flex-direction:column;gap:8px;width:100%}.lab-ops-row{display:flex;flex-wrap:wrap;gap:8px;width:100%}.lab-ops .ck-ui-op{min-height:44px;flex:1 1 0;min-width:78px;white-space:nowrap}.lab-ops .lab-op-full{width:100%;flex:0 0 auto}.lab-sec-wrap{display:flex;width:100%}.lab-sec-wrap .ck-ui-sec{width:100%;min-height:44px}.lab-ctrl .ck-ui-nav{display:flex;gap:8px;width:100%;margin-top:auto}.lab-ctrl .ck-ui-prev,.lab-ctrl .ck-ui-next{flex:1 1 0;min-height:44px;min-width:0;white-space:nowrap}.lab [hidden]{display:none !important}.lab.is-narrow .lab-top .ck-ui-tab{font-size:14px}.lab.is-narrow .lab-msg-title{font-size:17px}.lab.is-narrow .lab-ops-row{gap:6px}";
export const html = "<div class=\"lab is-wide\" tabindex=\"0\" data-lab-id=\"A2_light_shadow\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" aria-selected=\"true\" data-step=\"1\">① 影子要三樣</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step=\"2\">② 材料擋光</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step=\"3\">③ 鏡子轉彎</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"聲音開關\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" role=\"img\" aria-label=\"光、影子和鏡子互動場景\"></canvas></div><div class=\"lab-panel\"><section class=\"lab-card lab-msg\" aria-live=\"polite\" data-role=\"msg\"><h2 class=\"lab-msg-title\" data-role=\"msg-title\"></h2><p class=\"lab-msg-sub\" data-role=\"msg-sub\" hidden></p><p class=\"lab-quote\" data-role=\"msg-quote\" hidden></p><div class=\"lab-choices\" data-role=\"choices\"></div></section><section class=\"lab-card lab-ctrl\" data-role=\"ctrl\"><p class=\"lab-hint\" data-role=\"ctrl-hint\" hidden>先選一個答案！</p><div class=\"lab-ops\" data-role=\"ops\" hidden></div><div class=\"lab-sec-wrap\" data-role=\"sec-wrap\" hidden><button type=\"button\" class=\"ck-ui-sec\" data-act=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></section></div></div>";
export function mount(root, ctx = {}) {
  const LAB_ID = 'A2_light_shadow';
  const FONT = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
  const STEP_DATA = {
    1: {
      question: '要在牆上看到恐龍的影子，需要什麼？',
      choices: [
        '🔦🦖🧱 光、物體、牆都要',
        '🔦 只要手電筒',
        '🦖 只要恐龍'
      ],
      correct: 0,
      resultRight: '猜對了！三樣都要才有影子！',
      resultWrong: '三樣都要才有影子！',
      finding: '恐龍擋住光，牆上那裡光比較少。',
      quote: '課本說：要產生影子需要三樣東西。',
      aria: '步驟一：打開手電筒，把玩具恐龍拖進光裡，觀察白色牆上的影子。'
    },
    2: {
      question: '哪一樣東西的影子最黑？',
      choices: [
        '🪵 木塊',
        '🎈 氣球',
        '🥛 玻璃杯'
      ],
      correct: 0,
      resultRight: '猜對了！木塊的影子最黑！',
      resultWrong: '木塊的影子最黑！',
      finding: '木塊擋住全部的光，玻璃讓光穿透。',
      quote: '課本說：有些材料不太會遮擋光線。',
      aria: '步驟二：把木塊、氣球、玻璃杯輪流拖進光裡，看看影子的深淺。'
    },
    3: {
      question: '光束照到鏡子，會怎樣？',
      choices: [
        '↗️ 改變方向',
        '➡️ 穿過鏡子直直走',
        '⛔ 不見了'
      ],
      correct: 0,
      resultRight: '猜對了！光束改變了方向！',
      resultWrong: '光束改變了方向！',
      finding: '光束走直線，碰到鏡子就轉彎。',
      quote: '課本說：鏡子反射光束時，光線就會改變方向。',
      aria: '步驟三：轉動鏡子，讓光束轉彎照到右上角的小貓。'
    }
  };

  const MATS = {
    wood: { id: 'wood', label: '木塊', tag: '擋住全部', occlusion: 0.90, emoji: '🪵', slotIndex: 0 },
    balloon: { id: 'balloon', label: '氣球', tag: '擋住一部分', occlusion: 0.42, emoji: '🎈', slotIndex: 1 },
    glass: { id: 'glass', label: '玻璃杯', tag: '幾乎都穿透', occlusion: 0.08, emoji: '🥛', slotIndex: 2 }
  };
  const MAT_ORDER = ['wood', 'balloon', 'glass'];

  const labEl = root.querySelector('.lab') || root;
  const stageEl = root.querySelector('[data-role="stage"]');
  const canvas = root.querySelector('[data-role="canvas"]');
  const g = canvas.getContext('2d');
  const msgTitle = root.querySelector('[data-role="msg-title"]');
  const msgSub = root.querySelector('[data-role="msg-sub"]');
  const msgQuote = root.querySelector('[data-role="msg-quote"]');
  const choicesEl = root.querySelector('[data-role="choices"]');
  const ctrlHint = root.querySelector('[data-role="ctrl-hint"]');
  const opsEl = root.querySelector('[data-role="ops"]');
  const secWrap = root.querySelector('[data-role="sec-wrap"]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-act="mute"]');
  const prevBtn = root.querySelector('[data-act="prev"]');
  const nextBtn = root.querySelector('[data-act="next"]');
  const retryBtn = root.querySelector('[data-act="retry"]');

  const signal = ctx.signal;
  const isPoster = ctx.shot === 'poster';
  const reducedMotionMQ = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reducedMotion = !!(reducedMotionMQ && reducedMotionMQ.matches);

  // Dimensions in CSS pixels
  let W = 640;
  let H = 400;
  let DPR = 1;
  let layout = computeLayout(W, H);

  // Interactive model state (derived values are NEVER stored directly)
  let step = 1;
  let phase = 'guess'; // 'guess' | 'act' | 'result'
  let guess = null;
  let lightOn = false;

  // Normalized positions for Step 1 dino & Step 2 materials
  let dinoPos = { nx: 0.45, ny: 0.80 };
  let matPos = {
    wood: { nx: 0.22, ny: 0.83 },
    balloon: { nx: 0.50, ny: 0.83 },
    glass: { nx: 0.78, ny: 0.83 }
  };
  let activeMatDrag = null;
  let triedMats = new Set();

  // Step 3 mirror surface angle in degrees (0 = vertical |, +45 = tilted /)
  let mirrorAngle = 25;

  // Transient animation / interaction states
  let elapsed = 0;
  let lastWallNow = 0;
  let catBlinkTimer = 2.6;
  let catBlinkProg = 0;
  let prevCatHit = false;
  let prevShadowVis = false;
  let resultTimer = null;
  let resultArmed = false;
  let demo = null;
  let dragging = null; // null | { kind: 'dino' | 'mat' | 'mirror', id?, ox?, oy?, startAngle?, startPtrAngle? }
  let lastTurnTickAngle = mirrorAngle;
  let sparkles = [];
  let dust = [];
  let lastUiKey = '';
  let destroyed = false;
  let fallbackAudioCtx = null;
  let muted = !!(ctx.audio && ctx.audio.muted);

  for (let i = 0; i < 20; i++) {
    dust.push({
      x: Math.random(),
      y: 0.20 + Math.random() * 0.56,
      r: 1.0 + Math.random() * 1.8,
      vx: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2
    });
  }

  // ---------- Audio helpers (Web Audio synthesized, respects mute & ctx.audio) ----------
  function getAudioContext() {
    if (ctx.audio) {
      if (typeof ctx.audio.createOscillator === 'function') return ctx.audio;
      if (ctx.audio.ctx && typeof ctx.audio.ctx.createOscillator === 'function') return ctx.audio.ctx;
      if (ctx.audio.context && typeof ctx.audio.context.createOscillator === 'function') return ctx.audio.context;
      if (ctx.audio.audioCtx && typeof ctx.audio.audioCtx.createOscillator === 'function') return ctx.audio.audioCtx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!fallbackAudioCtx) {
      try {
        fallbackAudioCtx = new AC();
      } catch {
        return null;
      }
    }
    return fallbackAudioCtx;
  }

  function isMuted() {
    return muted || !!(ctx.audio && ctx.audio.muted);
  }

  function playTone(freq, freqEnd, dur, type, vol, delay = 0) {
    if (isMuted() || isPoster) return;
    const ac = getAudioContext();
    if (!ac) return;
    try {
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      const t0 = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      if (freqEnd && freqEnd !== freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
      }
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  function sfxSwitch(on) {
    playTone(on ? 520 : 420, on ? 960 : 240, 0.065, 'triangle', 0.14);
    playTone(on ? 980 : 280, on ? 1240 : 190, 0.045, 'sine', 0.08, 0.02);
  }

  function sfxPop() {
    playTone(290, 560, 0.10, 'sine', 0.14);
  }

  function sfxMat(id) {
    if (id === 'wood') {
      playTone(300, 175, 0.09, 'triangle', 0.16);
      playTone(150, 95, 0.08, 'sine', 0.12, 0.01);
    } else if (id === 'balloon') {
      playTone(360, 620, 0.09, 'sine', 0.12);
      playTone(620, 440, 0.08, 'sine', 0.08, 0.06);
    } else {
      playTone(1175, 1175, 0.22, 'sine', 0.10);
      playTone(1760, 1760, 0.18, 'sine', 0.06, 0.02);
    }
  }

  function sfxTurn() {
    playTone(620, 540, 0.028, 'sine', 0.04);
  }

  function sfxCatFound() {
    playTone(660, 920, 0.18, 'sine', 0.11);
    playTone(920, 740, 0.16, 'sine', 0.09, 0.14);
    playTone(1175, 1175, 0.24, 'triangle', 0.08, 0.22);
  }

  function sfxSuccess() {
    playTone(523.25, 523.25, 0.14, 'triangle', 0.10, 0);
    playTone(659.25, 659.25, 0.14, 'triangle', 0.10, 0.10);
    playTone(783.99, 783.99, 0.24, 'triangle', 0.12, 0.20);
  }

  function toggleMute() {
    muted = !muted;
    if (ctx.audio) {
      if (typeof ctx.audio.setMuted === 'function') {
        ctx.audio.setMuted(muted);
      } else if (typeof ctx.audio.toggleMute === 'function') {
        ctx.audio.toggleMute();
        if (typeof ctx.audio.muted === 'boolean') muted = ctx.audio.muted;
      } else if ('muted' in ctx.audio) {
        try { ctx.audio.muted = muted; } catch {}
      }
    }
    syncMuteBtn();
    if (!muted) playTone(660, 880, 0.08, 'sine', 0.08);
  }

  function syncMuteBtn() {
    const m = isMuted();
    muteBtn.textContent = m ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', String(m));
    muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '關閉聲音');
  }

  // ---------- Sparkle feedback ----------
  function spawnSparkles(x, y, count = 12, color = '#ffe885') {
    if (reducedMotion && !isPoster) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const spd = 28 + Math.random() * 58;
      sparkles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.45,
        size: 3 + Math.random() * 4,
        color: i % 3 === 0 ? '#ffffff' : color
      });
    }
  }

  // ---------- Geometry & Layout (All reflection math in isotropic CSS px!) ----------
  function computeLayout(w, h) {
    const narrow = w < 560;
    const minD = Math.min(w, h);

    // Steps 1 & 2 flashlight + white right wall
    const flX = narrow ? w * 0.16 : w * 0.15;
    const flY = narrow ? h * 0.46 : h * 0.49;
    const lensX = flX + (narrow ? minD * 0.13 : w * 0.075);
    const lensY = flY;
    const beamHalfLens = Math.max(7, minD * 0.036);
    const beamHalfWall = narrow ? minD * 0.22 : minD * 0.23;

    const wallLeft = narrow ? w * 0.72 : w * 0.71;
    const wallRight = w * 0.96;
    const wallTop = h * 0.15;
    const wallBottom = narrow ? h * 0.71 : h * 0.75;
    const wallCenterX = (wallLeft + wallRight) * 0.5;
    const wallCenterY = flY;

    // Beam drop target center for Step 1 & 2
    const beamSpotX = narrow ? w * 0.46 : w * 0.45;
    const beamSpotY = flY + minD * 0.02;

    // Step 1 side table (dino start resting spot, below the beam)
    const dinoRest = { nx: 0.45, ny: narrow ? 0.81 : 0.80 };
    const dinoBeam = { nx: beamSpotX / w, ny: beamSpotY / h };
    const dinoSize = narrow ? minD * 0.21 : minD * 0.23;

    // Step 2 shelf slots
    const shelfY = narrow ? h * 0.83 : h * 0.82;
    const matSlots = {
      wood: { nx: narrow ? 0.19 : 0.25, ny: shelfY / h },
      balloon: { nx: 0.50, ny: shelfY / h },
      glass: { nx: narrow ? 0.81 : 0.75, ny: shelfY / h }
    };
    const matBeam = { nx: beamSpotX / w, ny: beamSpotY / h };
    const matSize = narrow ? minD * 0.155 : minD * 0.165;

    // Step 3 flashlight, mirror, cat (isotropic px!)
    const s3FlashX = narrow ? w * 0.11 : w * 0.12;
    const s3Y = narrow ? h * 0.68 : h * 0.67;
    const s3LensX = s3FlashX + (narrow ? minD * 0.11 : minD * 0.11);
    const s3LensY = s3Y;
    const s3BeamHalf = Math.max(5.5, Math.min(8.5, minD * 0.022));

    const mirrorX = narrow ? w * 0.48 : w * 0.48;
    const mirrorY = s3Y;
    const mirrorLen = narrow ? minD * 0.30 : minD * 0.32;

    const catX = narrow ? w * 0.74 : w * 0.72;
    const catY = narrow ? h * 0.22 : h * 0.22;
    const catR = narrow ? minD * 0.105 : minD * 0.105;

    return {
      narrow, minD, w, h,
      flX, flY, lensX, lensY, beamHalfLens, beamHalfWall,
      wallLeft, wallRight, wallTop, wallBottom, wallCenterX, wallCenterY,
      beamSpotX, beamSpotY,
      dinoRest, dinoBeam, dinoSize,
      shelfY, matSlots, matBeam, matSize,
      s3FlashX, s3Y, s3LensX, s3LensY, s3BeamHalf,
      mirrorX, mirrorY, mirrorLen,
      catX, catY, catR
    };
  }

  function beamSpanAtX(x) {
    const t = Math.max(0, Math.min(1, (x - layout.lensX) / Math.max(1, layout.wallCenterX - layout.lensX)));
    const half = layout.beamHalfLens + (layout.beamHalfWall - layout.beamHalfLens) * t;
    return { top: layout.lensY - half, bot: layout.lensY + half, half };
  }

  function clampMirrorAngle(deg) {
    return Math.max(-15, Math.min(76, deg));
  }

  function computeTargetMirrorAngle() {
    // Incident beam moves straight right: d = (1, 0)
    const vx = layout.catX - layout.mirrorX;
    const vy = layout.catY - layout.mirrorY;
    const vLen = Math.hypot(vx, vy) || 1;
    const rx = vx / vLen;
    const ry = vy / vLen;
    // Required normal n = normalize(r - d)
    const nx = rx - 1;
    const ny = ry;
    // n = (-cos(theta), -sin(theta))
    return clampMirrorAngle(Math.atan2(-ny, -nx) * 180 / Math.PI);
  }

  function intersectRaySegment(ox, oy, dx, dy, x1, y1, x2, y2) {
    const sx = x2 - x1;
    const sy = y2 - y1;
    const denom = dx * sy - dy * sx;
    if (Math.abs(denom) < 1e-6) return null;
    const qpx = x1 - ox;
    const qpy = y1 - oy;
    const t = (qpx * sy - qpy * sx) / denom;
    const u = (qpx * dy - qpy * dx) / denom;
    if (t > 0.5 && u >= -0.02 && u <= 1.02) {
      return { x: ox + dx * t, y: oy + dy * t, t, u };
    }
    return null;
  }

  function rayToCanvasEdge(ox, oy, dx, dy) {
    let bestT = 2000;
    if (dx > 1e-5) bestT = Math.min(bestT, (W + 40 - ox) / dx);
    if (dx < -1e-5) bestT = Math.min(bestT, (-40 - ox) / dx);
    if (dy > 1e-5) bestT = Math.min(bestT, (H + 40 - oy) / dy);
    if (dy < -1e-5) bestT = Math.min(bestT, (-40 - oy) / dy);
    return { x: ox + dx * bestT, y: oy + dy * bestT, t: bestT };
  }

  function computePhysics() {
    if (step === 1) {
      const cx = dinoPos.nx * W;
      const cy = dinoPos.ny * H;
      const hw = layout.dinoSize * 0.42;
      const hh = layout.dinoSize * 0.46;
      const inX = cx > layout.lensX + hw * 0.6 && cx < layout.wallLeft - hw * 0.4;
      let overlapFrac = 0;
      if (inX) {
        const span = beamSpanAtX(cx);
        const objTop = cy - hh;
        const objBot = cy + hh;
        const ovTop = Math.max(span.top, objTop);
        const ovBot = Math.min(span.bot, objBot);
        if (ovBot > ovTop) {
          overlapFrac = Math.min(1, (ovBot - ovTop) / Math.max(1, Math.min(objBot - objTop, span.bot - span.top)));
        }
      }
      const objectIn = inX && overlapFrac >= 0.25;
      // Project shadow from flashlight muzzle point source onto white wall plane
      const scale = Math.max(1, (layout.wallCenterX - layout.lensX) / Math.max(10, cx - layout.lensX));
      const shadowY = layout.lensY + (cy - layout.lensY) * scale;
      const shadowHalfH = hh * scale;
      const hitsWall = (cx < layout.wallCenterX) &&
        (shadowY + shadowHalfH > layout.wallTop) &&
        (shadowY - shadowHalfH < layout.wallBottom);
      const shadowVisible = !!(lightOn && objectIn && hitsWall);
      const shadowDarkness = shadowVisible ? Number((0.78 * Math.max(0.5, overlapFrac)).toFixed(3)) : 0;

      return {
        objectIn,
        shadowVisible,
        material: null,
        shadowDarkness,
        beamHitsCat: false,
        dinoBox: { cx, cy, hw, hh },
        shadowProj: { y: shadowY, scale, overlapFrac }
      };
    }

    if (step === 2) {
      // Find whichever material geometrically sits inside the light beam
      let bestId = null;
      let bestOverlap = 0;
      let bestBox = null;
      for (const id of MAT_ORDER) {
        const p = matPos[id];
        const cx = p.nx * W;
        const cy = p.ny * H;
        const hw = layout.matSize * 0.44;
        const hh = layout.matSize * 0.46;
        const inX = cx > layout.lensX + hw * 0.5 && cx < layout.wallLeft - hw * 0.3;
        if (!inX) continue;
        const span = beamSpanAtX(cx);
        const ovTop = Math.max(span.top, cy - hh);
        const ovBot = Math.min(span.bot, cy + hh);
        if (ovBot > ovTop) {
          const frac = Math.min(1, (ovBot - ovTop) / Math.max(1, Math.min(2 * hh, span.bot - span.top)));
          if (frac >= 0.25 && frac > bestOverlap) {
            bestOverlap = frac;
            bestId = id;
            bestBox = { cx, cy, hw, hh };
          }
        }
      }
      const objectIn = bestId !== null;
      let shadowVisible = false;
      let shadowDarkness = 0;
      let shadowProj = null;
      if (objectIn) {
        const scale = Math.max(1, (layout.wallCenterX - layout.lensX) / Math.max(10, bestBox.cx - layout.lensX));
        const shadowY = layout.lensY + (bestBox.cy - layout.lensY) * scale;
        const shadowHalfH = bestBox.hh * scale;
        const hitsWall = (bestBox.cx < layout.wallCenterX) &&
          (shadowY + shadowHalfH > layout.wallTop) &&
          (shadowY - shadowHalfH < layout.wallBottom);
        shadowVisible = !!(lightOn && hitsWall);
        if (shadowVisible) {
          shadowDarkness = Number((MATS[bestId].occlusion * Math.max(0.65, bestOverlap)).toFixed(3));
        }
        shadowProj = { y: shadowY, scale, overlapFrac: bestOverlap };
      }
      return {
        objectIn,
        shadowVisible,
        material: bestId,
        shadowDarkness,
        beamHitsCat: false,
        matBox: bestBox,
        shadowProj
      };
    }

    // Step 3: Exact law of reflection (incident angle == reflected angle)
    const theta = mirrorAngle * Math.PI / 180;
    const tx = Math.sin(theta);
    const ty = -Math.cos(theta);
    const halfL = layout.mirrorLen * 0.5;
    const m1x = layout.mirrorX - tx * halfL;
    const m1y = layout.mirrorY - ty * halfL;
    const m2x = layout.mirrorX + tx * halfL;
    const m2y = layout.mirrorY + ty * halfL;

    // Front normal pointing left toward flashlight
    const nx = -Math.cos(theta);
    const ny = -Math.sin(theta);

    const ox = layout.s3LensX;
    const oy = layout.s3LensY;
    const dx = 1;
    const dy = 0;

    const hit = intersectRaySegment(ox, oy, dx, dy, m1x, m1y, m2x, m2y);
    let beamEnd = null;
    let reflected = null;
    let beamHitsCat = false;

    if (hit) {
      const dot = dx * nx + dy * ny;
      if (dot < -0.02) {
        const rx = dx - 2 * dot * nx;
        const ry = dy - 2 * dot * ny;
        const rLen = Math.hypot(rx, ry) || 1;
        const urx = rx / rLen;
        const ury = ry / rLen;

        // Check ray-circle intersection with cat hitbox (including half beam width)
        const fcx = layout.catX - hit.x;
        const fcy = layout.catY - hit.y;
        const proj = fcx * urx + fcy * ury;
        const hitRadius = layout.catR + layout.s3BeamHalf * 0.65;
        let stopPt = rayToCanvasEdge(hit.x, hit.y, urx, ury);

        if (proj > 0) {
          const perpSq = (fcx * fcx + fcy * fcy) - proj * proj;
          if (perpSq <= hitRadius * hitRadius) {
            beamHitsCat = true;
            const chord = Math.sqrt(Math.max(0, hitRadius * hitRadius - perpSq));
            const stopT = Math.max(8, proj - chord * 0.35);
            stopPt = { x: hit.x + urx * stopT, y: hit.y + ury * stopT, t: stopT };
          }
        }
        reflected = { x1: hit.x, y1: hit.y, x2: stopPt.x, y2: stopPt.y, dx: urx, dy: ury };
      }
      beamEnd = { x: hit.x, y: hit.y };
    } else {
      const edge = rayToCanvasEdge(ox, oy, dx, dy);
      beamEnd = { x: edge.x, y: edge.y };
    }

    return {
      objectIn: false,
      shadowVisible: false,
      material: null,
      shadowDarkness: 0,
      beamHitsCat,
      mirrorGeom: { m1x, m1y, m2x, m2y, tx, ty, nx, ny, halfL },
      incident: { x1: ox, y1: oy, x2: beamEnd.x, y2: beamEnd.y },
      hit,
      reflected
    };
  }

  function getState() {
    const phys = computePhysics();
    return {
      step,
      phase,
      lightOn: !!lightOn,
      objectIn: !!phys.objectIn,
      shadowVisible: !!phys.shadowVisible,
      material: step === 2 ? phys.material : null,
      shadowDarkness: phys.shadowDarkness,
      mirrorAngle: Number(mirrorAngle.toFixed(1)),
      beamHitsCat: !!phys.beamHitsCat
    };
  }

  // ---------- Step & Phase transitions ----------
  function resetStepObjects(s) {
    dragging = null;
    demo = null;
    resultTimer = null;
    resultArmed = false;
    sparkles = [];
    if (s === 1) {
      lightOn = false;
      dinoPos = { nx: layout.dinoRest.nx, ny: layout.dinoRest.ny };
      prevShadowVis = false;
    } else if (s === 2) {
      lightOn = true;
      for (const id of MAT_ORDER) {
        matPos[id] = { nx: layout.matSlots[id].nx, ny: layout.matSlots[id].ny };
      }
      triedMats = new Set();
      prevShadowVis = false;
    } else if (s === 3) {
      lightOn = true;
      mirrorAngle = 25;
      lastTurnTickAngle = mirrorAngle;
      prevCatHit = false;
    }
  }

  function setStep(n, opts = {}) {
    const nextStep = Math.max(1, Math.min(3, Math.round(Number(n) || 1)));
    step = nextStep;
    phase = opts.phase || 'guess';
    guess = opts.guess !== undefined ? opts.guess : null;
    resetStepObjects(step);
    syncUI(true);
  }

  function placeMaterialInBeam(id) {
    if (!MATS[id]) return;
    for (const k of MAT_ORDER) {
      if (k === id) {
        matPos[k] = { nx: layout.matBeam.nx, ny: layout.matBeam.ny };
      } else {
        matPos[k] = { nx: layout.matSlots[k].nx, ny: layout.matSlots[k].ny };
      }
    }
    triedMats.add(id);
    sfxMat(id);
    spawnSparkles(layout.beamSpotX, layout.beamSpotY, 8, id === 'balloon' ? '#ff9fb0' : '#fff0a0');
    checkProgressTrigger();
    syncUI(false);
  }

  function checkProgressTrigger() {
    const phys = computePhysics();
    if (step === 1) {
      if (phys.shadowVisible && !prevShadowVis) {
        spawnSparkles(layout.wallCenterX, phys.shadowProj.y, 12, '#ffe885');
      }
      prevShadowVis = phys.shadowVisible;
      if (phase === 'act' && phys.shadowVisible && !resultArmed && !dragging) {
        resultArmed = true;
        resultTimer = 0.72;
      } else if (!phys.shadowVisible) {
        resultArmed = false;
        resultTimer = null;
      }
    } else if (step === 2) {
      if (phys.material) triedMats.add(phys.material);
      if (phase === 'act' && triedMats.size >= 3 && !resultArmed && !dragging && !demo) {
        resultArmed = true;
        resultTimer = 0.85;
      }
    } else if (step === 3) {
      if (phys.beamHitsCat && !prevCatHit) {
        sfxCatFound();
        spawnSparkles(layout.catX, layout.catY, 16, '#ffe57f');
      }
      prevCatHit = phys.beamHitsCat;
      if (phase === 'act' && phys.beamHitsCat && !resultArmed && !dragging) {
        resultArmed = true;
        resultTimer = 0.78;
      } else if (!phys.beamHitsCat) {
        resultArmed = false;
        resultTimer = null;
      }
    }
  }

  function startDemo() {
    if (phase === 'guess') {
      phase = 'act';
      syncUI(true);
    }
    resultArmed = false;
    resultTimer = null;
    dragging = null;

    if (step === 1) {
      lightOn = false;
      dinoPos = { nx: layout.dinoRest.nx, ny: layout.dinoRest.ny };
      demo = { kind: 'step1', t: 0, didLight: false, didDino: false };
    } else if (step === 2) {
      lightOn = true;
      for (const id of MAT_ORDER) {
        matPos[id] = { nx: layout.matSlots[id].nx, ny: layout.matSlots[id].ny };
      }
      triedMats = new Set();
      demo = { kind: 'step2', t: 0, stage: -1 };
    } else if (step === 3) {
      lightOn = true;
      const target = computeTargetMirrorAngle();
      const start = Math.abs(mirrorAngle - target) < 3 ? 25 : mirrorAngle;
      demo = { kind: 'step3', t: 0, dur: 1.35, start, target };
      prevCatHit = false;
    }
    syncUI(false);
  }

  function enterResult() {
    phase = 'result';
    resultArmed = false;
    resultTimer = null;
    sfxSuccess();
    if (step === 1) spawnSparkles(layout.wallCenterX, layout.wallCenterY, 14, '#ffe885');
    if (step === 2) spawnSparkles(layout.wallCenterX, layout.wallCenterY, 14, '#ffe885');
    if (step === 3) spawnSparkles(layout.catX, layout.catY, 18, '#ffe885');
    syncUI(true);
  }

  function setParam(key, value) {
    if (key === 'phase' && (value === 'guess' || value === 'act' || value === 'result')) {
      phase = value;
    } else if (key === 'guess') {
      guess = Number(value);
    } else if (key === 'lightOn') {
      lightOn = !!value;
    } else if (key === 'objectIn') {
      if (step === 1) {
        dinoPos = value
          ? { nx: layout.dinoBeam.nx, ny: layout.dinoBeam.ny }
          : { nx: layout.dinoRest.nx, ny: layout.dinoRest.ny };
      } else if (step === 2) {
        if (value) {
          const id = activeMatDrag || 'wood';
          placeMaterialInBeam(id);
        } else {
          for (const k of MAT_ORDER) {
            matPos[k] = { nx: layout.matSlots[k].nx, ny: layout.matSlots[k].ny };
          }
        }
      }
    } else if (key === 'objectX' && step === 1) {
      dinoPos.nx = Math.max(0.08, Math.min(0.92, Number(value)));
    } else if (key === 'objectY' && step === 1) {
      dinoPos.ny = Math.max(0.15, Math.min(0.92, Number(value)));
    } else if (key === 'material') {
      if (value && MATS[value]) {
        activeMatDrag = value;
        for (const k of MAT_ORDER) {
          matPos[k] = k === value
            ? { nx: layout.matBeam.nx, ny: layout.matBeam.ny }
            : { nx: layout.matSlots[k].nx, ny: layout.matSlots[k].ny };
        }
        triedMats.add(value);
      } else if (value === null) {
        for (const k of MAT_ORDER) {
          matPos[k] = { nx: layout.matSlots[k].nx, ny: layout.matSlots[k].ny };
        }
      }
    } else if (key === 'mirrorAngle') {
      mirrorAngle = clampMirrorAngle(Number(value));
      prevCatHit = computePhysics().beamHitsCat;
    } else if (key === 'showResult' && value) {
      phase = 'result';
    }
    syncUI(false);
    draw();
  }

  // ---------- UI Sync ----------
  function syncUI(force) {
    const phys = computePhysics();
    const uiKey = `${step}|${phase}|${guess}|${lightOn}|${phys.objectIn}|${phys.material}|${triedMats.size}|${phys.beamHitsCat}|${!!demo}`;
    if (!force && uiKey === lastUiKey) return;
    lastUiKey = uiKey;

    const data = STEP_DATA[step];
    canvas.setAttribute('aria-label', data.aria);
    canvas.style.cursor = phase === 'guess' ? 'default' : 'grab';

    // Tabs
    tabBtns.forEach((btn, idx) => {
      const s = idx + 1;
      const active = s === step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    // Nav buttons
    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;

    // Message card
    if (phase === 'guess') {
      msgTitle.textContent = data.question;
      msgSub.hidden = true;
      msgQuote.hidden = true;
      choicesEl.hidden = false;
      choicesEl.innerHTML = '';
      data.choices.forEach((label, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (guess === idx ? ' is-selected' : '');
        b.textContent = label;
        b.addEventListener('click', () => {
          guess = idx;
          phase = 'act';
          sfxPop();
          syncUI(true);
        }, { signal });
        choicesEl.appendChild(b);
      });
    } else if (phase === 'act') {
      choicesEl.hidden = true;
      msgQuote.hidden = true;
      msgSub.hidden = false;
      if (step === 1) {
        msgTitle.textContent = '試試看，做出恐龍影子！';
        if (!lightOn && !phys.objectIn) {
          msgSub.textContent = '點「開手電筒」，把恐龍拖進光裡！';
        } else if (!lightOn) {
          msgSub.textContent = '還缺光！點一下「開手電筒」。';
        } else if (!phys.objectIn) {
          msgSub.textContent = '還缺物體！把恐龍拖進光裡。';
        } else {
          msgSub.textContent = '哇！牆上有恐龍的影子了！';
        }
      } else if (step === 2) {
        msgTitle.textContent = '哪一樣擋住最多光？';
        msgSub.textContent = triedMats.size >= 3
          ? '三樣都試過了，誰最黑呢？'
          : '把三樣東西輪流拖進光裡！';
      } else {
        msgTitle.textContent = '轉動鏡子，照到小貓！';
        msgSub.textContent = phys.beamHitsCat
          ? '找到了！光束照到小貓了！'
          : '拖動鏡子，或按「左轉」「右轉」。';
      }
    } else {
      choicesEl.hidden = true;
      msgSub.hidden = false;
      msgQuote.hidden = false;
      msgTitle.textContent = guess === data.correct ? data.resultRight : data.resultWrong;
      msgSub.textContent = data.finding;
      msgQuote.textContent = data.quote;
    }

    // Control card (NO op buttons or demo before guessing!)
    if (phase === 'guess') {
      ctrlHint.hidden = false;
      opsEl.hidden = true;
      secWrap.hidden = true;
      opsEl.innerHTML = '';
    } else {
      ctrlHint.hidden = true;
      opsEl.hidden = false;
      secWrap.hidden = false;
      opsEl.innerHTML = '';

      const demoBtn = document.createElement('button');
      demoBtn.type = 'button';
      demoBtn.className = 'ck-ui-op lab-op-full' + (demo ? ' is-on' : '');
      demoBtn.textContent = demo ? '示範中…' : '示範';
      demoBtn.disabled = !!demo;
      demoBtn.addEventListener('click', startDemo, { signal });
      opsEl.appendChild(demoBtn);

      const row = document.createElement('div');
      row.className = 'lab-ops-row';

      if (step === 1) {
        const lBtn = document.createElement('button');
        lBtn.type = 'button';
        lBtn.className = 'ck-ui-op' + (lightOn ? ' is-on' : '');
        lBtn.textContent = lightOn ? '關手電筒' : '開手電筒';
        lBtn.addEventListener('click', () => {
          demo = null;
          lightOn = !lightOn;
          sfxSwitch(lightOn);
          checkProgressTrigger();
          syncUI(true);
        }, { signal });

        const dBtn = document.createElement('button');
        dBtn.type = 'button';
        dBtn.className = 'ck-ui-op' + (phys.objectIn ? ' is-on' : '');
        dBtn.textContent = phys.objectIn ? '拿走恐龍' : '放入恐龍';
        dBtn.addEventListener('click', () => {
          demo = null;
          if (computePhysics().objectIn) {
            dinoPos = { nx: layout.dinoRest.nx, ny: layout.dinoRest.ny };
          } else {
            dinoPos = { nx: layout.dinoBeam.nx, ny: layout.dinoBeam.ny };
          }
          sfxPop();
          checkProgressTrigger();
          syncUI(true);
        }, { signal });

        row.appendChild(lBtn);
        row.appendChild(dBtn);
      } else if (step === 2) {
        for (const id of MAT_ORDER) {
          const m = MATS[id];
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'ck-ui-op' + (phys.material === id ? ' is-on' : '');
          b.textContent = `${m.emoji} ${m.label}`;
          b.addEventListener('click', () => {
            demo = null;
            placeMaterialInBeam(id);
          }, { signal });
          row.appendChild(b);
        }
      } else if (step === 3) {
        const leftBtn = document.createElement('button');
        leftBtn.type = 'button';
        leftBtn.className = 'ck-ui-op';
        leftBtn.textContent = '⬅️ 左轉';
        leftBtn.addEventListener('click', () => {
          demo = null;
          mirrorAngle = clampMirrorAngle(mirrorAngle - 3);
          sfxTurn();
          checkProgressTrigger();
          syncUI(true);
        }, { signal });

        const rightBtn = document.createElement('button');
        rightBtn.type = 'button';
        rightBtn.className = 'ck-ui-op';
        rightBtn.textContent = '➡️ 右轉';
        rightBtn.addEventListener('click', () => {
          demo = null;
          mirrorAngle = clampMirrorAngle(mirrorAngle + 3);
          sfxTurn();
          checkProgressTrigger();
          syncUI(true);
        }, { signal });

        row.appendChild(leftBtn);
        row.appendChild(rightBtn);
      }
      opsEl.appendChild(row);
    }
  }

  // ---------- Pointer Interaction ----------
  function getCanvasPt(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (W / Math.max(1, rect.width)),
      y: (e.clientY - rect.top) * (H / Math.max(1, rect.height))
    };
  }

  function hitTestFlashlight(x, y) {
    const fx = step === 3 ? layout.s3FlashX : layout.flX;
    const fy = step === 3 ? layout.s3Y : layout.flY;
    const lx = step === 3 ? layout.s3LensX : layout.lensX;
    return x >= fx - layout.minD * 0.16 && x <= lx + 12 && Math.abs(y - fy) <= layout.minD * 0.14;
  }

  function onPointerDown(e) {
    if (phase === 'guess') return;
    const pt = getCanvasPt(e);

    if (step === 1) {
      const dx = pt.x - dinoPos.nx * W;
      const dy = pt.y - dinoPos.ny * H;
      if (Math.hypot(dx, dy) <= layout.dinoSize * 0.62) {
        demo = null;
        dragging = { kind: 'dino', ox: dx, oy: dy };
        canvas.setPointerCapture?.(e.pointerId);
        canvas.style.cursor = 'grabbing';
        e.preventDefault();
        return;
      }
      if (hitTestFlashlight(pt.x, pt.y)) {
        demo = null;
        lightOn = !lightOn;
        sfxSwitch(lightOn);
        checkProgressTrigger();
        syncUI(true);
        e.preventDefault();
      }
    } else if (step === 2) {
      // Check currently placed material first so it's easy to drag back out
      const sorted = MAT_ORDER.slice().sort((a, b) => {
        const cur = computePhysics().material;
        if (a === cur) return -1;
        if (b === cur) return 1;
        return 0;
      });
      for (const id of sorted) {
        const mx = matPos[id].nx * W;
        const my = matPos[id].ny * H;
        if (Math.hypot(pt.x - mx, pt.y - my) <= layout.matSize * 0.68) {
          demo = null;
          dragging = { kind: 'mat', id, ox: pt.x - mx, oy: pt.y - my };
          canvas.setPointerCapture?.(e.pointerId);
          canvas.style.cursor = 'grabbing';
          e.preventDefault();
          return;
        }
      }
      if (hitTestFlashlight(pt.x, pt.y)) {
        demo = null;
        lightOn = !lightOn;
        sfxSwitch(lightOn);
        syncUI(true);
        e.preventDefault();
      }
    } else if (step === 3) {
      const dist = Math.hypot(pt.x - layout.mirrorX, pt.y - layout.mirrorY);
      if (dist <= layout.mirrorLen * 0.72 + 18) {
        demo = null;
        // Pointer angle measured clockwise from straight-up (12 o'clock)
        const ang = Math.atan2(pt.x - layout.mirrorX, -(pt.y - layout.mirrorY)) * 180 / Math.PI;
        dragging = {
          kind: 'mirror',
          startAngle: mirrorAngle,
          startPtrAngle: ang
        };
        canvas.setPointerCapture?.(e.pointerId);
        canvas.style.cursor = 'grabbing';
        e.preventDefault();
      }
    }
  }

  function onPointerMove(e) {
    const pt = getCanvasPt(e);
    if (!dragging) {
      if (phase === 'guess') {
        canvas.style.cursor = 'default';
        return;
      }
      let over = false;
      if (step === 1) {
        over = Math.hypot(pt.x - dinoPos.nx * W, pt.y - dinoPos.ny * H) <= layout.dinoSize * 0.62 || hitTestFlashlight(pt.x, pt.y);
      } else if (step === 2) {
        over = MAT_ORDER.some((id) => Math.hypot(pt.x - matPos[id].nx * W, pt.y - matPos[id].ny * H) <= layout.matSize * 0.68) || hitTestFlashlight(pt.x, pt.y);
      } else if (step === 3) {
        over = Math.hypot(pt.x - layout.mirrorX, pt.y - layout.mirrorY) <= layout.mirrorLen * 0.72 + 18;
      }
      canvas.style.cursor = over ? 'pointer' : 'default';
      return;
    }

    if (dragging.kind === 'dino') {
      const nx = Math.max(0.24, Math.min(0.66, (pt.x - dragging.ox) / W));
      const ny = Math.max(0.24, Math.min(0.86, (pt.y - dragging.oy) / H));
      dinoPos.nx = nx;
      dinoPos.ny = ny;
      prevShadowVis = computePhysics().shadowVisible;
    } else if (dragging.kind === 'mat') {
      const nx = Math.max(0.14, Math.min(0.86, (pt.x - dragging.ox) / W));
      const ny = Math.max(0.24, Math.min(0.87, (pt.y - dragging.oy) / H));
      matPos[dragging.id].nx = nx;
      matPos[dragging.id].ny = ny;
    } else if (dragging.kind === 'mirror') {
      const ang = Math.atan2(pt.x - layout.mirrorX, -(pt.y - layout.mirrorY)) * 180 / Math.PI;
      let delta = ang - dragging.startPtrAngle;
      while (delta > 90) delta -= 180;
      while (delta < -90) delta += 180;
      mirrorAngle = clampMirrorAngle(dragging.startAngle + delta);
      if (Math.abs(mirrorAngle - lastTurnTickAngle) >= 6) {
        lastTurnTickAngle = mirrorAngle;
        sfxTurn();
      }
      const hitNow = computePhysics().beamHitsCat;
      if (hitNow && !prevCatHit) {
        sfxCatFound();
        spawnSparkles(layout.catX, layout.catY, 16, '#ffe57f');
      }
      prevCatHit = hitNow;
    }
    e.preventDefault();
  }

  function onPointerUp() {
    if (!dragging) return;
    const d = dragging;
    dragging = null;
    canvas.style.cursor = 'pointer';

    if (d.kind === 'dino') {
      const phys = computePhysics();
      if (phys.objectIn) {
        dinoPos.ny = layout.dinoBeam.ny;
        dinoPos.nx = Math.max(layout.lensX / W + 0.14, Math.min(layout.wallLeft / W - 0.10, dinoPos.nx));
        sfxPop();
      } else {
        dinoPos = { nx: layout.dinoRest.nx, ny: layout.dinoRest.ny };
      }
      checkProgressTrigger();
      syncUI(true);
    } else if (d.kind === 'mat') {
      const id = d.id;
      const cx = matPos[id].nx * W;
      const cy = matPos[id].ny * H;
      const span = beamSpanAtX(cx);
      const inBeamZone = cx > layout.lensX + 10 && cx < layout.wallLeft - 4 &&
        cy > span.top - layout.matSize * 0.65 && cy < span.bot + layout.matSize * 0.65;
      if (inBeamZone) {
        placeMaterialInBeam(id);
      } else {
        matPos[id] = { nx: layout.matSlots[id].nx, ny: layout.matSlots[id].ny };
        checkProgressTrigger();
        syncUI(true);
      }
    } else if (d.kind === 'mirror') {
      checkProgressTrigger();
      syncUI(true);
    }
  }

  // ---------- Keyboard Shortcuts ----------
  function onKeyDown(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const isBtn = tag === 'BUTTON';

    if (phase === 'guess') return;

    if (e.code === 'Space' || e.key === ' ') {
      if (isBtn && e.target.getAttribute('data-act') !== 'demo') return;
      e.preventDefault();
      startDemo();
      return;
    }

    if (step === 1) {
      if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        demo = null;
        lightOn = !lightOn;
        sfxSwitch(lightOn);
        checkProgressTrigger();
        syncUI(true);
      } else if (e.key === 'Enter' && !isBtn) {
        e.preventDefault();
        demo = null;
        if (computePhysics().objectIn) {
          dinoPos = { nx: layout.dinoRest.nx, ny: layout.dinoRest.ny };
        } else {
          dinoPos = { nx: layout.dinoBeam.nx, ny: layout.dinoBeam.ny };
        }
        sfxPop();
        checkProgressTrigger();
        syncUI(true);
      }
    } else if (step === 2) {
      if (e.key === '1') {
        e.preventDefault();
        demo = null;
        placeMaterialInBeam('wood');
      } else if (e.key === '2') {
        e.preventDefault();
        demo = null;
        placeMaterialInBeam('balloon');
      } else if (e.key === '3') {
        e.preventDefault();
        demo = null;
        placeMaterialInBeam('glass');
      }
    } else if (step === 3) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        demo = null;
        mirrorAngle = clampMirrorAngle(mirrorAngle - 3);
        sfxTurn();
        checkProgressTrigger();
        syncUI(true);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        demo = null;
        mirrorAngle = clampMirrorAngle(mirrorAngle + 3);
        sfxTurn();
        checkProgressTrigger();
        syncUI(true);
      }
    }
  }

  // ---------- Drawing Helpers (Warm Children's Picture Book Style) ----------
  function roundRectPath(x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r, w * 0.5, h * 0.5));
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawPillBadge(text, cx, cy, bg, fg, stroke) {
    g.save();
    g.font = `700 15px ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const tw = g.measureText(text).width;
    const pw = tw + 22;
    const ph = 28;
    const px = Math.max(8, Math.min(W - pw - 8, cx - pw * 0.5));
    const py = Math.max(8, Math.min(H - ph - 8, cy - ph * 0.5));
    roundRectPath(px, py, pw, ph, ph * 0.5);
    g.fillStyle = bg;
    g.fill();
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = 2;
      g.stroke();
    }
    g.fillStyle = fg;
    g.fillText(text, px + pw * 0.5, py + ph * 0.5 + 0.5);
    g.restore();
  }

  function drawClassroomBackground() {
    // Dimmed warm-blue classroom corner walls
    const wallGrad = g.createLinearGradient(0, 0, 0, H * 0.78);
    wallGrad.addColorStop(0, '#2e404e');
    wallGrad.addColorStop(1, '#3b4e5c');
    g.fillStyle = wallGrad;
    g.fillRect(0, 0, W, H * 0.78);

    // Subtle soft ambient spotlight vignette
    const amb = g.createRadialGradient(W * 0.42, H * 0.48, H * 0.06, W * 0.46, H * 0.48, Math.max(W, H) * 0.65);
    amb.addColorStop(0, 'rgba(255, 240, 200, 0.08)');
    amb.addColorStop(1, 'rgba(18, 26, 34, 0.25)');
    g.fillStyle = amb;
    g.fillRect(0, 0, W, H);

    // Faint classroom window silhouette (upper-left)
    const wx = W * 0.05;
    const wy = H * 0.08;
    const ww = W * 0.14;
    const wh = H * 0.22;
    if (step !== 3 || !layout.narrow) {
      g.save();
      roundRectPath(wx, wy, ww, wh, 6);
      g.fillStyle = 'rgba(145, 178, 198, 0.16)';
      g.fill();
      g.strokeStyle = 'rgba(220, 232, 238, 0.18)';
      g.lineWidth = 2;
      g.stroke();
      g.beginPath();
      g.moveTo(wx + ww * 0.5, wy);
      g.lineTo(wx + ww * 0.5, wy + wh);
      g.moveTo(wx, wy + wh * 0.52);
      g.lineTo(wx + ww, wy + wh * 0.52);
      g.stroke();
      // Drawn curtain edge
      g.fillStyle = 'rgba(242, 162, 138, 0.16)';
      g.fillRect(wx - 4, wy - 4, ww * 0.25, wh + 10);
      g.restore();
    }

    // Subtle wainscoting wooden strip
    const floorY = H * 0.74;
    g.fillStyle = '#4e3c30';
    g.fillRect(0, floorY - 12, W, 12);
    g.fillStyle = 'rgba(255,255,255,0.06)';
    g.fillRect(0, floorY - 12, W, 2);

    // Wooden floor planks
    const floorGrad = g.createLinearGradient(0, floorY, 0, H);
    floorGrad.addColorStop(0, '#5a4335');
    floorGrad.addColorStop(1, '#3d2c22');
    g.fillStyle = floorGrad;
    g.fillRect(0, floorY, W, H - floorY);

    g.strokeStyle = 'rgba(30, 18, 10, 0.22)';
    g.lineWidth = 1.2;
    for (let i = 1; i <= 4; i++) {
      const py = floorY + ((H - floorY) * i) / 4.2;
      g.beginPath();
      g.moveTo(0, py);
      g.lineTo(W, py);
      g.stroke();
    }
    for (let i = 1; i <= 6; i++) {
      const topX = (W * i) / 7;
      const botX = topX + (topX - W * 0.5) * 0.28;
      g.beginPath();
      g.moveTo(topX, floorY);
      g.lineTo(botX, H);
      g.stroke();
    }
  }

  function drawWhiteWall(isLit) {
    const { wallLeft, wallRight, wallTop, wallBottom, wallCenterX, wallCenterY } = layout;
    const w = wallRight - wallLeft;
    const h = wallBottom - wallTop;

    // Slight perspective side-edge drop shadow
    g.save();
    g.fillStyle = 'rgba(15, 22, 28, 0.35)';
    roundRectPath(wallLeft - 6, wallTop + 6, w + 8, h + 4, 8);
    g.fill();

    // Wall base panel (warm cream whiteboard/wall)
    const wallGrad = g.createLinearGradient(wallLeft, wallTop, wallRight, wallBottom);
    if (isLit) {
      wallGrad.addColorStop(0, '#e8ece6');
      wallGrad.addColorStop(1, '#cfd6cf');
    } else {
      wallGrad.addColorStop(0, '#bfc8c7');
      wallGrad.addColorStop(1, '#99a6a8');
    }
    roundRectPath(wallLeft, wallTop, w, h, 8);
    g.fillStyle = wallGrad;
    g.fill();
    g.strokeStyle = '#6f7e80';
    g.lineWidth = 3;
    g.stroke();

    // Inner bright lit patch where flashlight beam hits
    if (isLit) {
      g.save();
      roundRectPath(wallLeft + 2, wallTop + 2, w - 4, h - 4, 6);
      g.clip();
      const pulse = reducedMotion ? 1 : (0.97 + Math.sin(elapsed * 2.4) * 0.03);
      const rx = w * 0.56 * pulse;
      const ry = layout.beamHalfWall * 1.12 * pulse;
      const spot = g.createRadialGradient(wallCenterX, wallCenterY, 4, wallCenterX, wallCenterY, Math.max(rx, ry));
      spot.addColorStop(0, 'rgba(255, 253, 228, 0.98)');
      spot.addColorStop(0.75, 'rgba(255, 249, 200, 0.85)');
      spot.addColorStop(1, 'rgba(255, 246, 185, 0)');
      g.fillStyle = spot;
      g.beginPath();
      g.ellipse(wallCenterX, wallCenterY, rx, ry, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    // Small faint label on wall bottom edge (not overlapping shadow)
    g.restore();
  }

  function drawFlashlight(fx, fy, lx, ly, isOn) {
    const bodyLen = lx - fx;
    const bodyH = Math.max(24, layout.minD * 0.092);

    g.save();
    // Wooden resting block beneath flashlight
    const standTop = fy + bodyH * 0.44;
    const standH = H * 0.77 - standTop;
    if (standH > 6) {
      const standGrad = g.createLinearGradient(fx - bodyLen * 0.5, standTop, fx - bodyLen * 0.5, standTop + standH);
      standGrad.addColorStop(0, '#9c724f');
      standGrad.addColorStop(1, '#6f4d31');
      roundRectPath(fx - bodyLen * 0.75, standTop, bodyLen * 1.45, Math.min(standH, layout.minD * 0.24), 6);
      g.fillStyle = standGrad;
      g.fill();
      g.strokeStyle = 'rgba(40, 24, 12, 0.45)';
      g.lineWidth = 1.5;
      g.stroke();
    }

    // Shadow under flashlight
    g.fillStyle = 'rgba(15, 22, 26, 0.32)';
    g.beginPath();
    g.ellipse(fx + bodyLen * 0.12, fy + bodyH * 0.50, bodyLen * 0.88, 6, 0, 0, Math.PI * 2);
    g.fill();

    // Red push button on top
    const btnY = fy - bodyH * 0.58 + (isOn ? 3 : 0);
    roundRectPath(fx - bodyLen * 0.08, btnY, bodyLen * 0.38, bodyH * 0.26, 4);
    g.fillStyle = isOn ? '#ff8b7d' : '#d9584d';
    g.fill();
    g.strokeStyle = '#7e2f28';
    g.lineWidth = 1.5;
    g.stroke();

    // Cute pulsing tap ring during Step 1 when off
    if (step === 1 && phase === 'act' && !isOn && !reducedMotion) {
      const pr = 1 + Math.sin(elapsed * 5) * 0.16;
      g.strokeStyle = 'rgba(255, 226, 130, 0.85)';
      g.lineWidth = 2.5;
      g.beginPath();
      g.arc(fx + bodyLen * 0.11, btnY + bodyH * 0.12, bodyH * 0.42 * pr, 0, Math.PI * 2);
      g.stroke();
    }

    // Handle barrel (teal kid-safe flashlight)
    const barrelGrad = g.createLinearGradient(0, fy - bodyH * 0.45, 0, fy + bodyH * 0.45);
    barrelGrad.addColorStop(0, '#3e8d96');
    barrelGrad.addColorStop(0.35, '#256770');
    barrelGrad.addColorStop(1, '#18444a');
    roundRectPath(fx - bodyLen * 0.72, fy - bodyH * 0.42, bodyLen * 1.15, bodyH * 0.84, bodyH * 0.28);
    g.fillStyle = barrelGrad;
    g.fill();
    g.strokeStyle = '#123236';
    g.lineWidth = 1.8;
    g.stroke();

    // Subtle grip ridges
    g.strokeStyle = 'rgba(255,255,255,0.22)';
    g.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const rx = fx - bodyLen * 0.48 + i * (bodyLen * 0.14);
      g.beginPath();
      g.moveTo(rx, fy - bodyH * 0.25);
      g.lineTo(rx, fy + bodyH * 0.25);
      g.stroke();
    }

    // Flared yellow lamp head
    const headGrad = g.createLinearGradient(0, fy - bodyH * 0.64, 0, fy + bodyH * 0.64);
    headGrad.addColorStop(0, '#ffe184');
    headGrad.addColorStop(0.45, '#f2b844');
    headGrad.addColorStop(1, '#bd8320');
    g.beginPath();
    g.moveTo(fx + bodyLen * 0.30, fy - bodyH * 0.42);
    g.lineTo(lx - 2, fy - bodyH * 0.62);
    g.lineTo(lx - 2, fy + bodyH * 0.62);
    g.lineTo(fx + bodyLen * 0.30, fy + bodyH * 0.42);
    g.closePath();
    g.fillStyle = headGrad;
    g.fill();
    g.strokeStyle = '#754f12';
    g.lineWidth = 1.8;
    g.stroke();

    // Lens glass
    g.beginPath();
    g.ellipse(lx - 1, fy, Math.max(4, bodyH * 0.14), bodyH * 0.58, 0, 0, Math.PI * 2);
    g.fillStyle = isOn ? '#fffee0' : '#b7cfd4';
    g.fill();
    g.strokeStyle = '#754f12';
    g.lineWidth = 1.5;
    g.stroke();

    if (isOn) {
      const halo = g.createRadialGradient(lx + 4, fy, 2, lx + 4, fy, bodyH * 1.15);
      halo.addColorStop(0, 'rgba(255, 252, 200, 0.72)');
      halo.addColorStop(1, 'rgba(255, 240, 150, 0)');
      g.fillStyle = halo;
      g.beginPath();
      g.arc(lx + 4, fy, bodyH * 1.15, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }

  // Reusable cute toy dinosaur silhouette path centered at (0,0) for unit size s
  function traceDinoPath(s) {
    g.beginPath();
    // Tail tip curving gently left-up
    g.moveTo(-s * 0.46, s * 0.18);
    g.quadraticCurveTo(-s * 0.52, s * 0.04, -s * 0.38, -s * 0.02);
    g.quadraticCurveTo(-s * 0.28, -s * 0.02, -s * 0.20, -s * 0.06);
    // Cute rounded back with bumps
    g.quadraticCurveTo(-s * 0.14, -s * 0.24, -s * 0.02, -s * 0.26);
    g.lineTo(s * 0.02, -s * 0.34);
    g.quadraticCurveTo(s * 0.04, -s * 0.48, s * 0.18, -s * 0.50);
    // Snout & smiling mouth curve
    g.quadraticCurveTo(s * 0.39, -s * 0.52, s * 0.43, -s * 0.36);
    g.quadraticCurveTo(s * 0.44, -s * 0.24, s * 0.28, -s * 0.22);
    g.lineTo(s * 0.19, -s * 0.20);
    // Chest and tiny front arm
    g.lineTo(s * 0.22, -s * 0.06);
    g.quadraticCurveTo(s * 0.35, -s * 0.05, s * 0.34, s * 0.03);
    g.quadraticCurveTo(s * 0.28, s * 0.06, s * 0.19, s * 0.03);
    // Round tummy down to front leg
    g.quadraticCurveTo(s * 0.24, s * 0.20, s * 0.18, s * 0.33);
    g.lineTo(s * 0.21, s * 0.46);
    g.lineTo(s * 0.05, s * 0.46);
    g.lineTo(s * 0.04, s * 0.31);
    g.quadraticCurveTo(-s * 0.04, s * 0.34, -s * 0.11, s * 0.31);
    // Back leg
    g.lineTo(-s * 0.12, s * 0.46);
    g.lineTo(-s * 0.28, s * 0.46);
    g.lineTo(-s * 0.26, s * 0.28);
    g.quadraticCurveTo(-s * 0.38, s * 0.27, -s * 0.46, s * 0.18);
    g.closePath();
  }

  function drawToyDino(cx, cy, s, litFromLeft) {
    g.save();
    g.translate(cx, cy);
    // Ground/base soft shadow
    g.fillStyle = 'rgba(20, 26, 20, 0.34)';
    g.beginPath();
    g.ellipse(-s * 0.04, s * 0.47, s * 0.30, s * 0.07, 0, 0, Math.PI * 2);
    g.fill();

    traceDinoPath(s);
    const bodyGrad = g.createLinearGradient(-s * 0.45, -s * 0.3, s * 0.35, s * 0.3);
    if (litFromLeft) {
      bodyGrad.addColorStop(0, '#8fe08b');
      bodyGrad.addColorStop(0.45, '#5bb56a');
      bodyGrad.addColorStop(1, '#316a3f');
    } else {
      bodyGrad.addColorStop(0, '#5a9964');
      bodyGrad.addColorStop(1, '#386242');
    }
    g.fillStyle = bodyGrad;
    g.fill();
    g.strokeStyle = litFromLeft ? '#275732' : '#24402a';
    g.lineWidth = 2;
    g.stroke();

    // Cute cream belly patch
    g.fillStyle = litFromLeft ? '#d9f5c6' : '#96bfa0';
    g.beginPath();
    g.ellipse(s * 0.09, s * 0.12, s * 0.10, s * 0.17, -0.18, 0, Math.PI * 2);
    g.fill();

    // Warm yellow dorsal spines
    g.fillStyle = litFromLeft ? '#ffd166' : '#ba9e56';
    const spikes = [[-0.23, -0.05], [-0.14, -0.17], [-0.04, -0.27]];
    for (const [bx, by] of spikes) {
      g.beginPath();
      g.arc(s * bx, s * by, s * 0.055, Math.PI * 0.9, Math.PI * 2.1);
      g.fill();
    }

    // Friendly big eye + highlight
    g.fillStyle = '#1b2b20';
    g.beginPath();
    g.arc(s * 0.21, -s * 0.38, s * 0.048, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(s * 0.20, -s * 0.395, s * 0.019, 0, Math.PI * 2);
    g.fill();

    // Happy smile
    g.strokeStyle = '#1f4228';
    g.lineWidth = 1.8;
    g.beginPath();
    g.arc(s * 0.31, -s * 0.32, s * 0.055, 0.25 * Math.PI, 0.85 * Math.PI);
    g.stroke();

    // Bright warm rim light on left (flashlight-facing) edge
    if (litFromLeft) {
      g.strokeStyle = 'rgba(255, 250, 185, 0.88)';
      g.lineWidth = 2.6;
      g.beginPath();
      g.moveTo(-s * 0.45, s * 0.16);
      g.quadraticCurveTo(-s * 0.48, s * 0.02, -s * 0.35, -s * 0.02);
      g.moveTo(-s * 0.18, -s * 0.08);
      g.quadraticCurveTo(-s * 0.12, -s * 0.25, 0, -s * 0.28);
      g.stroke();
    }
    g.restore();
  }

  function traceMaterialPath(id, s) {
    if (id === 'wood') {
      g.beginPath();
      g.roundRect(-s * 0.42, -s * 0.44, s * 0.84, s * 0.88, s * 0.10);
    } else if (id === 'balloon') {
      g.beginPath();
      g.ellipse(0, -s * 0.08, s * 0.38, s * 0.45, 0, 0, Math.PI * 2);
    } else {
      g.beginPath();
      g.moveTo(-s * 0.34, -s * 0.42);
      g.lineTo(s * 0.34, -s * 0.42);
      g.lineTo(s * 0.26, s * 0.44);
      g.lineTo(-s * 0.26, s * 0.44);
      g.closePath();
    }
  }

  function drawMaterial(id, cx, cy, s, litFromLeft) {
    g.save();
    g.translate(cx, cy);
    // Soft resting shadow
    g.fillStyle = 'rgba(18, 22, 26, 0.28)';
    g.beginPath();
    g.ellipse(0, s * 0.47, s * 0.34, s * 0.07, 0, 0, Math.PI * 2);
    g.fill();

    if (id === 'wood') {
      const sideX = s * 0.12;
      const sideY = -s * 0.10;
      // Top bevel face
      g.beginPath();
      g.moveTo(-s * 0.42, -s * 0.42);
      g.lineTo(-s * 0.42 + sideX, -s * 0.42 + sideY);
      g.lineTo(s * 0.36 + sideX, -s * 0.42 + sideY);
      g.lineTo(s * 0.36, -s * 0.42);
      g.closePath();
      g.fillStyle = litFromLeft ? '#e4ad72' : '#c48f5a';
      g.fill();
      g.strokeStyle = '#6f4726';
      g.lineWidth = 1.6;
      g.stroke();

      // Right dark side face
      g.beginPath();
      g.moveTo(s * 0.36, -s * 0.42);
      g.lineTo(s * 0.36 + sideX, -s * 0.42 + sideY);
      g.lineTo(s * 0.36 + sideX, s * 0.44 + sideY);
      g.lineTo(s * 0.36, s * 0.44);
      g.closePath();
      g.fillStyle = '#7e502c';
      g.fill();
      g.stroke();

      // Front face
      const fg = g.createLinearGradient(-s * 0.42, 0, s * 0.36, 0);
      fg.addColorStop(0, litFromLeft ? '#dba065' : '#bf844d');
      fg.addColorStop(1, litFromLeft ? '#a96f3c' : '#966135');
      roundRectPath(-s * 0.42, -s * 0.42, s * 0.78, s * 0.86, s * 0.08);
      g.fillStyle = fg;
      g.fill();
      g.strokeStyle = '#6f4726';
      g.lineWidth = 1.8;
      g.stroke();

      // Subtle wood grain curves
      g.strokeStyle = 'rgba(92, 52, 24, 0.34)';
      g.lineWidth = 1.6;
      for (const gy of [-0.22, 0, 0.22]) {
        g.beginPath();
        g.moveTo(-s * 0.34, s * gy);
        g.quadraticCurveTo(-s * 0.04, s * (gy + 0.06), s * 0.28, s * (gy - 0.02));
        g.stroke();
      }
      if (litFromLeft) {
        g.strokeStyle = 'rgba(255, 248, 180, 0.85)';
        g.lineWidth = 2.4;
        g.beginPath();
        g.moveTo(-s * 0.41, -s * 0.38);
        g.lineTo(-s * 0.41, s * 0.40);
        g.stroke();
      }
    } else if (id === 'balloon') {
      // Tiny dangling string
      g.strokeStyle = 'rgba(235, 235, 235, 0.72)';
      g.lineWidth = 1.8;
      g.beginPath();
      g.moveTo(0, s * 0.39);
      g.quadraticCurveTo(-s * 0.09, s * 0.49, s * 0.04, s * 0.56);
      g.stroke();
      // Balloon knot
      g.beginPath();
      g.moveTo(-s * 0.07, s * 0.40);
      g.lineTo(s * 0.07, s * 0.40);
      g.lineTo(0, s * 0.33);
      g.closePath();
      g.fillStyle = '#d64b60';
      g.fill();

      // Translucent coral-pink balloon body
      const bg = g.createRadialGradient(-s * 0.14, -s * 0.24, s * 0.06, 0, -s * 0.08, s * 0.48);
      if (litFromLeft) {
        bg.addColorStop(0, 'rgba(255, 198, 208, 0.88)');
        bg.addColorStop(0.55, 'rgba(244, 108, 128, 0.72)');
        bg.addColorStop(1, 'rgba(210, 62, 86, 0.76)');
      } else {
        bg.addColorStop(0, 'rgba(255, 175, 188, 0.78)');
        bg.addColorStop(0.65, 'rgba(236, 98, 118, 0.68)');
        bg.addColorStop(1, 'rgba(182, 54, 74, 0.72)');
      }
      g.beginPath();
      g.ellipse(0, -s * 0.08, s * 0.38, s * 0.44, 0, 0, Math.PI * 2);
      g.fillStyle = bg;
      g.fill();
      g.strokeStyle = 'rgba(170, 42, 62, 0.65)';
      g.lineWidth = 1.6;
      g.stroke();

      // Glossy reflection highlight
      g.fillStyle = 'rgba(255, 255, 255, 0.62)';
      g.beginPath();
      g.ellipse(-s * 0.16, -s * 0.24, s * 0.08, s * 0.15, 0.35, 0, Math.PI * 2);
      g.fill();
    } else {
      // Clear glass cup filled with water
      // Water inside
      g.beginPath();
      g.moveTo(-s * 0.30, -s * 0.12);
      g.lineTo(s * 0.30, -s * 0.12);
      g.lineTo(s * 0.24, s * 0.39);
      g.lineTo(-s * 0.24, s * 0.39);
      g.closePath();
      g.fillStyle = litFromLeft ? 'rgba(170, 232, 255, 0.36)' : 'rgba(155, 214, 240, 0.26)';
      g.fill();

      // Water surface ellipse
      g.beginPath();
      g.ellipse(0, -s * 0.12, s * 0.30, s * 0.065, 0, 0, Math.PI * 2);
      g.fillStyle = 'rgba(215, 246, 255, 0.55)';
      g.fill();
      g.strokeStyle = 'rgba(230, 250, 255, 0.75)';
      g.lineWidth = 1.3;
      g.stroke();

      // Outer glass walls
      g.beginPath();
      g.moveTo(-s * 0.34, -s * 0.40);
      g.lineTo(s * 0.34, -s * 0.40);
      g.lineTo(s * 0.26, s * 0.42);
      g.lineTo(-s * 0.26, s * 0.42);
      g.closePath();
      g.fillStyle = 'rgba(225, 248, 255, 0.14)';
      g.fill();
      g.strokeStyle = 'rgba(220, 246, 255, 0.85)';
      g.lineWidth = 2.2;
      g.stroke();

      // Top rim ellipse
      g.beginPath();
      g.ellipse(0, -s * 0.40, s * 0.34, s * 0.07, 0, 0, Math.PI * 2);
      g.strokeStyle = 'rgba(240, 252, 255, 0.92)';
      g.lineWidth = 2;
      g.stroke();

      // Glass base thick ring
      g.fillStyle = 'rgba(220, 246, 255, 0.32)';
      g.beginPath();
      g.ellipse(0, s * 0.41, s * 0.25, s * 0.055, 0, 0, Math.PI * 2);
      g.fill();

      // Specular vertical highlight streak
      g.strokeStyle = 'rgba(255, 255, 255, 0.78)';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(-s * 0.22, -s * 0.28);
      g.lineTo(-s * 0.17, s * 0.30);
      g.stroke();
    }
    g.restore();
  }

  function drawDustInBeam(minX, maxX, topFn, botFn) {
    g.save();
    for (const d of dust) {
      const px = d.x * W;
      if (px < minX || px > maxX) continue;
      const py = d.y * H + Math.sin(elapsed * 1.1 + d.phase) * 5;
      if (py > topFn(px) + 4 && py < botFn(px) - 4) {
        g.fillStyle = `rgba(255, 252, 210, ${0.28 + 0.25 * Math.sin(elapsed * 2 + d.phase)})`;
        g.beginPath();
        g.arc(px, py, d.r, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();
  }

  function drawSparkles() {
    if (!sparkles.length) return;
    g.save();
    for (const s of sparkles) {
      const alpha = Math.max(0, 1 - s.life / s.maxLife);
      g.globalAlpha = alpha;
      g.fillStyle = s.color;
      g.beginPath();
      const r = s.size * (0.5 + 0.5 * alpha);
      g.moveTo(s.x, s.y - r);
      g.lineTo(s.x + r * 0.32, s.y - r * 0.32);
      g.lineTo(s.x + r, s.y);
      g.lineTo(s.x + r * 0.32, s.y + r * 0.32);
      g.lineTo(s.x, s.y + r);
      g.lineTo(s.x - r * 0.32, s.y + r * 0.32);
      g.lineTo(s.x - r, s.y);
      g.lineTo(s.x - r * 0.32, s.y - r * 0.32);
      g.closePath();
      g.fill();
    }
    g.restore();
  }

  // ---------- Step 1 Render ----------
  function renderStep1(phys) {
    const { lensX, lensY, beamHalfLens, beamHalfWall, wallLeft, wallRight, wallTop, wallBottom, wallCenterX, dinoRest, dinoSize } = layout;

    // Small wooden side table for resting dinosaur
    const tx = dinoRest.nx * W;
    const ty = dinoRest.ny * H + dinoSize * 0.45;
    g.fillStyle = '#755034';
    roundRectPath(tx - dinoSize * 0.65, ty, dinoSize * 1.30, 12, 4);
    g.fill();
    g.fillStyle = '#5c3c24';
    g.fillRect(tx - dinoSize * 0.48, ty + 11, 10, Math.max(6, H - ty));
    g.fillRect(tx + dinoSize * 0.38, ty + 11, 10, Math.max(6, H - ty));

    // White classroom wall (always present!)
    drawWhiteWall(lightOn);

    // Subtle light cone beam if flashlight is on
    if (lightOn) {
      const bGrad = g.createLinearGradient(lensX, 0, wallCenterX, 0);
      bGrad.addColorStop(0, 'rgba(255, 248, 175, 0.48)');
      bGrad.addColorStop(1, 'rgba(255, 244, 160, 0.22)');

      g.save();
      g.beginPath();
      g.moveTo(lensX, lensY - beamHalfLens);
      g.lineTo(wallCenterX, lensY - beamHalfWall);
      g.lineTo(wallCenterX, lensY + beamHalfWall);
      g.lineTo(lensX, lensY + beamHalfLens);
      g.closePath();
      g.fillStyle = bGrad;
      g.fill();

      // Crisp straight beam border lines
      g.strokeStyle = 'rgba(255, 250, 195, 0.55)';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(lensX, lensY - beamHalfLens);
      g.lineTo(wallCenterX, lensY - beamHalfWall);
      g.moveTo(lensX, lensY + beamHalfLens);
      g.lineTo(wallCenterX, lensY + beamHalfWall);
      g.stroke();

      // If dino is inside beam, carve a dim shadow wedge behind dino to wall
      if (phys.shadowVisible) {
        const { cx, cy, hh } = phys.dinoBox;
        const projScale = phys.shadowProj.scale;
        const topBack = lensY + (cy - hh * 0.85 - lensY) * projScale;
        const botBack = lensY + (cy + hh * 0.85 - lensY) * projScale;
        g.beginPath();
        g.moveTo(cx, cy - hh * 0.78);
        g.lineTo(wallCenterX, Math.max(wallTop, topBack));
        g.lineTo(wallCenterX, Math.min(wallBottom, botBack));
        g.lineTo(cx, cy + hh * 0.78);
        g.closePath();
        g.fillStyle = 'rgba(22, 30, 38, 0.34)';
        g.fill();
      }
      g.restore();

      drawDustInBeam(lensX, wallCenterX - 6, (x) => beamSpanAtX(x).top, (x) => beamSpanAtX(x).bot);
    }

    // Cast dino-shaped shadow on white wall face (exact projected silhouette!)
    if (phys.shadowVisible) {
      g.save();
      roundRectPath(wallLeft + 3, wallTop + 3, wallRight - wallLeft - 6, wallBottom - wallTop - 6, 6);
      g.clip();
      const sy = phys.shadowProj.y;
      const ss = Math.min(wallBottom - wallTop - 16, dinoSize * Math.min(1.45, phys.shadowProj.scale));
      // Soft penumbra outer silhouette
      g.translate(wallCenterX, sy);
      traceDinoPath(ss * 1.07);
      g.fillStyle = 'rgba(28, 34, 42, 0.24)';
      g.fill();
      // Main crisp dark shadow
      traceDinoPath(ss);
      g.fillStyle = `rgba(22, 28, 36, ${phys.shadowDarkness})`;
      g.fill();
      g.restore();
    }

    // Flashlight drop hint ring when light is on and dino still on side table
    if (phase === 'act' && lightOn && !phys.objectIn && !reducedMotion) {
      const pulse = 0.8 + Math.sin(elapsed * 4.2) * 0.14;
      g.save();
      g.setLineDash([6, 6]);
      g.strokeStyle = 'rgba(255, 240, 145, 0.72)';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(layout.beamSpotX, layout.beamSpotY, dinoSize * 0.45 * pulse, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    }

    // Toy dinosaur
    drawToyDino(dinoPos.nx * W, dinoPos.ny * H, dinoSize, lightOn && phys.objectIn);

    // Flashlight
    drawFlashlight(layout.flX, layout.flY, lensX, lensY, lightOn);

    // Top 3 checkmarks: 光 / 物體 / 表面
    const badges = [
      { label: '光', ok: !!lightOn },
      { label: '物體', ok: !!phys.objectIn },
      { label: '表面', ok: true }
    ];
    const badgeGap = layout.narrow ? 8 : 12;
    const widths = badges.map((b) => {
      g.font = `700 15px ${FONT}`;
      return g.measureText(b.label + ' ✓').width + 26;
    });
    const totalW = widths.reduce((a, b) => a + b, 0) + badgeGap * 2;
    let bx = (W - totalW) * 0.5;
    const by = 24;
    badges.forEach((b, i) => {
      const pw = widths[i];
      const cx = bx + pw * 0.5;
      drawPillBadge(
        b.ok ? `${b.label} ✓` : `${b.label} ○`,
        cx, by,
        b.ok ? '#e6f7ef' : 'rgba(255,255,255,0.88)',
        b.ok ? '#155e43' : '#5e7376',
        b.ok ? '#3ca374' : '#b7c7ca'
      );
      bx += pw + badgeGap;
    });
  }

  // ---------- Step 2 Render ----------
  function renderStep2(phys) {
    const { lensX, lensY, beamHalfLens, beamHalfWall, wallLeft, wallRight, wallTop, wallBottom, wallCenterX, shelfY, matSlots, matSize } = layout;

    // Low wooden shelf holding 3 materials
    g.save();
    roundRectPath(W * 0.08, shelfY + matSize * 0.42, W * 0.84, 12, 5);
    g.fillStyle = '#7e5638';
    g.fill();
    g.strokeStyle = 'rgba(35,20,10,0.4)';
    g.lineWidth = 1.5;
    g.stroke();
    g.restore();

    drawWhiteWall(lightOn);

    // Light cone beam
    if (lightOn) {
      const activeId = phys.material;
      const bGrad = g.createLinearGradient(lensX, 0, wallCenterX, 0);
      bGrad.addColorStop(0, 'rgba(255, 248, 175, 0.48)');
      bGrad.addColorStop(1, 'rgba(255, 244, 160, 0.24)');

      g.save();
      g.beginPath();
      g.moveTo(lensX, lensY - beamHalfLens);
      g.lineTo(wallCenterX, lensY - beamHalfWall);
      g.lineTo(wallCenterX, lensY + beamHalfWall);
      g.lineTo(lensX, lensY + beamHalfLens);
      g.closePath();
      g.fillStyle = bGrad;
      g.fill();

      g.strokeStyle = 'rgba(255, 250, 195, 0.55)';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(lensX, lensY - beamHalfLens);
      g.lineTo(wallCenterX, lensY - beamHalfWall);
      g.moveTo(lensX, lensY + beamHalfLens);
      g.lineTo(wallCenterX, lensY + beamHalfWall);
      g.stroke();

      // Occlusion wedge behind placed material
      if (phys.shadowVisible && activeId) {
        const { cx, cy, hh } = phys.matBox;
        const projScale = phys.shadowProj.scale;
        const topB = Math.max(wallTop, lensY + (cy - hh * 0.85 - lensY) * projScale);
        const botB = Math.min(wallBottom, lensY + (cy + hh * 0.85 - lensY) * projScale);
        g.beginPath();
        g.moveTo(cx, cy - hh * 0.8);
        g.lineTo(wallCenterX, topB);
        g.lineTo(wallCenterX, botB);
        g.lineTo(cx, cy + hh * 0.8);
        g.closePath();
        if (activeId === 'wood') {
          g.fillStyle = 'rgba(18, 24, 30, 0.46)';
          g.fill();
        } else if (activeId === 'balloon') {
          g.fillStyle = 'rgba(218, 86, 108, 0.22)';
          g.fill();
        } else {
          g.fillStyle = 'rgba(185, 232, 255, 0.14)';
          g.fill();
        }
      }
      g.restore();

      drawDustInBeam(lensX, wallCenterX - 6, (x) => beamSpanAtX(x).top, (x) => beamSpanAtX(x).bot);
    }

    // Cast material shadow on white wall
    if (phys.shadowVisible && phys.material) {
      const id = phys.material;
      const sy = phys.shadowProj.y;
      const ss = Math.min(wallBottom - wallTop - 16, matSize * Math.min(1.5, phys.shadowProj.scale));
      g.save();
      roundRectPath(wallLeft + 3, wallTop + 3, wallRight - wallLeft - 6, wallBottom - wallTop - 6, 6);
      g.clip();
      g.translate(wallCenterX, sy);
      if (id === 'wood') {
        traceMaterialPath('wood', ss * 1.07);
        g.fillStyle = 'rgba(20, 24, 30, 0.25)';
        g.fill();
        traceMaterialPath('wood', ss);
        g.fillStyle = `rgba(18, 22, 28, ${phys.shadowDarkness})`;
        g.fill();
      } else if (id === 'balloon') {
        // Faint rosy translucent shadow matching the balloon color
        traceMaterialPath('balloon', ss * 1.06);
        g.fillStyle = 'rgba(130, 48, 62, 0.15)';
        g.fill();
        traceMaterialPath('balloon', ss);
        const sg = g.createRadialGradient(-ss * 0.08, -ss * 0.14, ss * 0.05, 0, -ss * 0.08, ss * 0.48);
        sg.addColorStop(0, 'rgba(246, 128, 146, 0.34)');
        sg.addColorStop(0.65, `rgba(132, 46, 62, ${phys.shadowDarkness})`);
        sg.addColorStop(1, `rgba(92, 34, 46, ${phys.shadowDarkness})`);
        g.fillStyle = sg;
        g.fill();
      } else {
        // Glass cup: almost no shadow, just a very faint contour + bright center glow
        traceMaterialPath('glass', ss);
        g.fillStyle = `rgba(120, 148, 160, ${phys.shadowDarkness})`;
        g.fill();
        g.strokeStyle = 'rgba(92, 120, 134, 0.26)';
        g.lineWidth = 2.5;
        g.stroke();
        // Bright caustic shimmer showing light passed right through
        g.fillStyle = 'rgba(255, 255, 232, 0.55)';
        g.beginPath();
        g.ellipse(0, ss * 0.06, ss * 0.14, ss * 0.26, 0, 0, Math.PI * 2);
        g.fill();
      }
      g.restore();
    }

    // Subtle target ring if nothing is in the beam yet
    if (phase === 'act' && !phys.material && !reducedMotion) {
      const pulse = 0.86 + Math.sin(elapsed * 4) * 0.10;
      g.save();
      g.setLineDash([6, 6]);
      g.strokeStyle = 'rgba(255, 240, 145, 0.72)';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(layout.beamSpotX, layout.beamSpotY, matSize * 0.56 * pulse, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    }

    // Shelf labels + tried check dots (always visible, never overlapping)
    g.save();
    g.font = `700 15px ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (const id of MAT_ORDER) {
      const sl = matSlots[id];
      const lx = sl.nx * W;
      const ly = Math.min(H - 14, shelfY + matSize * 0.42 + 27);
      const tried = triedMats.has(id);
      g.fillStyle = tried ? '#c9f3de' : '#f1ebe4';
      g.fillText(tried ? `${MATS[id].label} ✓` : MATS[id].label, lx, ly);
    }
    g.restore();

    // Draw materials (unplaced first, active dragged/placed last on top)
    const order = MAT_ORDER.slice().sort((a, b) => {
      if (dragging && dragging.id === a) return 1;
      if (dragging && dragging.id === b) return -1;
      if (phys.material === a) return 1;
      if (phys.material === b) return -1;
      return 0;
    });
    for (const id of order) {
      drawMaterial(id, matPos[id].nx * W, matPos[id].ny * H, matSize, lightOn && phys.material === id);
    }

    // Flashlight
    drawFlashlight(layout.flX, layout.flY, lensX, lensY, lightOn);

    // Occlusion tag badge cleanly above the beam for active material
    if (phys.material) {
      const m = MATS[phys.material];
      const tagBg = phys.material === 'wood' ? '#2c353b' : phys.material === 'balloon' ? '#fce4e8' : '#e6f5f7';
      const tagFg = phys.material === 'wood' ? '#ffffff' : phys.material === 'balloon' ? '#7d2638' : '#1f555c';
      const tagStroke = phys.material === 'wood' ? '#60717a' : phys.material === 'balloon' ? '#e68c9b' : '#65aab3';
      drawPillBadge(m.tag, (layout.beamSpotX + layout.wallLeft) * 0.52, Math.max(26, layout.wallTop - 10), tagBg, tagFg, tagStroke);
    }
  }

  // ---------- Step 3 Render ----------
  function drawCat(cx, cy, r, lit) {
    g.save();
    g.translate(cx, cy);

    // Cozy shelf corner behind cat
    g.fillStyle = '#5c4230';
    roundRectPath(-r * 1.15, r * 0.55, r * 2.30, 12, 4);
    g.fill();

    // Warm golden halo when hit by reflected beam!
    if (lit) {
      const glow = g.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.65);
      glow.addColorStop(0, 'rgba(255, 244, 168, 0.78)');
      glow.addColorStop(0.55, 'rgba(255, 230, 128, 0.28)');
      glow.addColorStop(1, 'rgba(255, 224, 110, 0)');
      g.fillStyle = glow;
      g.beginPath();
      g.arc(0, 0, r * 1.65, 0, Math.PI * 2);
      g.fill();
    }

    // Subtle ear twitch + happy bounce when lit
    const wiggle = lit && !reducedMotion ? Math.sin(elapsed * 8) * 2.2 : 0;
    g.translate(0, wiggle);

    // Fluffy curling tail
    const tailWag = reducedMotion ? 0 : Math.sin(elapsed * (lit ? 6 : 1.5)) * 0.14;
    g.save();
    g.translate(r * 0.65, r * 0.38);
    g.rotate(tailWag);
    g.strokeStyle = lit ? '#e0a46e' : '#736055';
    g.lineWidth = r * 0.20;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(r * 0.40, -r * 0.15, r * 0.28, -r * 0.55);
    g.stroke();
    g.restore();

    // Body
    g.fillStyle = lit ? '#f2c18d' : '#78665c';
    g.beginPath();
    g.ellipse(0, r * 0.32, r * 0.62, r * 0.46, 0, 0, Math.PI * 2);
    g.fill();

    // Ears
    const drawEar = (side) => {
      g.beginPath();
      g.moveTo(side * r * 0.18, -r * 0.34);
      g.lineTo(side * r * 0.66, -r * 0.78);
      g.lineTo(side * r * 0.60, -r * 0.08);
      g.closePath();
      g.fillStyle = lit ? '#e8b17b' : '#6c5a50';
      g.fill();
      g.beginPath();
      g.moveTo(side * r * 0.29, -r * 0.35);
      g.lineTo(side * r * 0.56, -r * 0.62);
      g.lineTo(side * r * 0.52, -r * 0.20);
      g.closePath();
      g.fillStyle = lit ? '#f499a6' : '#85656b';
      g.fill();
    };
    drawEar(-1);
    drawEar(1);

    // Round kitten head
    g.fillStyle = lit ? '#f8cf9e' : '#827065';
    g.beginPath();
    g.arc(0, -r * 0.10, r * 0.58, 0, Math.PI * 2);
    g.fill();

    // Cute forehead tabby stripes
    g.strokeStyle = lit ? '#c47f45' : '#574a42';
    g.lineWidth = 2.4;
    g.lineCap = 'round';
    for (const sx of [-0.14, 0, 0.14]) {
      g.beginPath();
      g.moveTo(r * sx, -r * 0.62);
      g.lineTo(r * sx * 0.85, -r * 0.44);
      g.stroke();
    }

    // Blinking eyes (happy arcs when lit & blinking, cute glowing eyes in dark!)
    const blinking = catBlinkProg > 0 || (lit && Math.sin(elapsed * 5) > 0.75);
    if (lit && blinking) {
      g.strokeStyle = '#3b281d';
      g.lineWidth = 2.8;
      for (const sx of [-0.22, 0.22]) {
        g.beginPath();
        g.arc(r * sx, -r * 0.10, r * 0.11, Math.PI * 1.12, Math.PI * 1.88);
        g.stroke();
      }
    } else if (blinking) {
      g.strokeStyle = '#2e241e';
      g.lineWidth = 2.4;
      for (const sx of [-0.22, 0.22]) {
        g.beginPath();
        g.moveTo(r * (sx - 0.10), -r * 0.10);
        g.lineTo(r * (sx + 0.10), -r * 0.10);
        g.stroke();
      }
    } else {
      for (const sx of [-0.22, 0.22]) {
        g.fillStyle = lit ? '#2b1e16' : '#f2da7c';
        g.beginPath();
        g.arc(r * sx, -r * 0.10, r * (lit ? 0.11 : 0.085), 0, Math.PI * 2);
        g.fill();
        g.fillStyle = lit ? '#ffffff' : '#2b1e16';
        g.beginPath();
        g.arc(r * (sx + (lit ? -0.03 : 0)), -r * (lit ? 0.13 : 0.10), r * 0.04, 0, Math.PI * 2);
        g.fill();
      }
    }

    // Blush cheeks when lit
    if (lit) {
      g.fillStyle = 'rgba(244, 128, 140, 0.52)';
      g.beginPath();
      g.ellipse(-r * 0.36, r * 0.05, r * 0.11, r * 0.065, 0, 0, Math.PI * 2);
      g.ellipse(r * 0.36, r * 0.05, r * 0.11, r * 0.065, 0, 0, Math.PI * 2);
      g.fill();
    }

    // Tiny pink nose + cute mouth
    g.fillStyle = lit ? '#e87c8a' : '#694e4c';
    g.beginPath();
    g.moveTo(-r * 0.07, r * 0.01);
    g.lineTo(r * 0.07, r * 0.01);
    g.lineTo(0, r * 0.09);
    g.closePath();
    g.fill();

    g.strokeStyle = lit ? '#4a3123' : '#3a2e28';
    g.lineWidth = 1.8;
    g.beginPath();
    g.arc(-r * 0.07, r * 0.11, r * 0.07, 0.15 * Math.PI, 0.85 * Math.PI);
    g.moveTo(0, r * 0.13);
    g.arc(r * 0.07, r * 0.11, r * 0.07, 0.15 * Math.PI, 0.85 * Math.PI);
    g.stroke();

    // Whiskers
    g.strokeStyle = lit ? 'rgba(92, 62, 42, 0.65)' : 'rgba(180, 165, 155, 0.35)';
    g.lineWidth = 1.4;
    for (const side of [-1, 1]) {
      g.beginPath();
      g.moveTo(side * r * 0.38, r * 0.05);
      g.lineTo(side * r * 0.68, r * 0.01);
      g.moveTo(side * r * 0.38, r * 0.13);
      g.lineTo(side * r * 0.66, r * 0.16);
      g.stroke();
    }

    g.restore();
  }

  function drawBeamSegment(x1, y1, x2, y2, halfW) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 1) return;
    const px = (-dy / len) * halfW;
    const py = (dx / len) * halfW;

    g.save();
    // Soft outer glow
    g.beginPath();
    g.moveTo(x1 + px * 1.9, y1 + py * 1.9);
    g.lineTo(x2 + px * 1.9, y2 + py * 1.9);
    g.lineTo(x2 - px * 1.9, y2 - py * 1.9);
    g.lineTo(x1 - px * 1.9, y1 - py * 1.9);
    g.closePath();
    g.fillStyle = 'rgba(255, 240, 150, 0.16)';
    g.fill();

    // Crisp straight inner yellow beam band
    g.beginPath();
    g.moveTo(x1 + px, y1 + py);
    g.lineTo(x2 + px, y2 + py);
    g.lineTo(x2 - px, y2 - py);
    g.lineTo(x1 - px, y1 - py);
    g.closePath();
    g.fillStyle = 'rgba(255, 248, 178, 0.78)';
    g.fill();

    // Razor-straight bright core edge lines
    g.strokeStyle = 'rgba(255, 255, 232, 0.92)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
    g.restore();
  }

  function drawMirror(geom) {
    const { m1x, m1y, m2x, m2y, tx, ty, nx, ny } = geom;
    const mx = layout.mirrorX;
    const my = layout.mirrorY;
    const backOffset = 8;

    g.save();
    // Sturdy wooden pedestal stand behind the mirror pivot
    const floorY = H * 0.77;
    g.strokeStyle = '#6f4c30';
    g.lineWidth = 7;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(mx, my);
    g.lineTo(mx, floorY + 12);
    g.stroke();
    roundRectPath(mx - 28, floorY + 6, 56, 12, 6);
    g.fillStyle = '#8b6140';
    g.fill();
    g.strokeStyle = '#4a311e';
    g.lineWidth = 1.5;
    g.stroke();

    // Gentle drag hint circle when not hitting cat yet
    if (phase === 'act' && !computePhysics().beamHitsCat && !reducedMotion) {
      g.save();
      g.setLineDash([5, 5]);
      g.strokeStyle = 'rgba(242, 162, 138, 0.55)';
      g.lineWidth = 1.8;
      g.beginPath();
      g.arc(mx, my, geom.halfL + 12, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    }

    // Wooden backing (opposite of front normal `n`)
    g.lineCap = 'round';
    g.strokeStyle = '#8c6241';
    g.lineWidth = 12;
    g.beginPath();
    g.moveTo(m1x - nx * backOffset * 0.6, m1y - ny * backOffset * 0.6);
    g.lineTo(m2x - nx * backOffset * 0.6, m2y - ny * backOffset * 0.6);
    g.stroke();

    // Shiny silver-blue glass mirror face
    g.strokeStyle = '#b9e3ef';
    g.lineWidth = 8;
    g.beginPath();
    g.moveTo(m1x, m1y);
    g.lineTo(m2x, m2y);
    g.stroke();

    // Specular white reflection stripe on the shiny front edge
    g.strokeStyle = '#ffffff';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(m1x + nx * 2.5, m1y + ny * 2.5);
    g.lineTo(m2x + nx * 2.5, m2y + ny * 2.5);
    g.stroke();

    // Coral grab knobs on both ends of the mirror
    for (const [kx, ky] of [[m1x, m1y], [m2x, m2y]]) {
      g.fillStyle = '#f2a28a';
      g.beginPath();
      g.arc(kx, ky, 9.5, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#ffffff';
      g.lineWidth = 2;
      g.stroke();
    }

    // Center brass pivot pin
    g.fillStyle = '#f0c659';
    g.beginPath();
    g.arc(mx, my, 6.5, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#755312';
    g.lineWidth = 1.6;
    g.stroke();

    g.restore();
  }

  function renderStep3(phys) {
    // Dim corner shadow backdrop around the hiding cat
    g.save();
    const cornerGlow = g.createRadialGradient(layout.catX, layout.catY, 10, layout.catX, layout.catY, layout.catR * 2.4);
    cornerGlow.addColorStop(0, phys.beamHitsCat ? 'rgba(255, 240, 170, 0.25)' : 'rgba(12, 18, 26, 0.45)');
    cornerGlow.addColorStop(1, 'rgba(12, 18, 26, 0)');
    g.fillStyle = cornerGlow;
    g.fillRect(layout.catX - layout.catR * 2.5, 0, layout.catR * 5, layout.catR * 4);
    g.restore();

    // Draw cat first so reflected beam lights right onto it
    drawCat(layout.catX, layout.catY, layout.catR, phys.beamHitsCat);

    // Draw crisp straight beam segments
    drawBeamSegment(phys.incident.x1, phys.incident.y1, phys.incident.x2, phys.incident.y2, layout.s3BeamHalf);
    if (phys.reflected) {
      drawBeamSegment(phys.reflected.x1, phys.reflected.y1, phys.reflected.x2, phys.reflected.y2, layout.s3BeamHalf);
    }

    // Mirror on top of beam seams
    drawMirror(phys.mirrorGeom);

    // Bright bounce star right where beam meets the mirror
    if (phys.hit) {
      g.save();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(phys.hit.x, phys.hit.y, layout.s3BeamHalf * 1.15, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255, 246, 175, 0.55)';
      g.beginPath();
      g.arc(phys.hit.x, phys.hit.y, layout.s3BeamHalf * 2.2, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    // Flashlight on left
    drawFlashlight(layout.s3FlashX, layout.s3Y, layout.s3LensX, layout.s3LensY, true);

    // Found badge clearly left of cat (zero overlap with beam or screen edge!)
    if (phys.beamHitsCat) {
      const badgeX = Math.max(58, layout.catX - layout.catR - 54);
      const badgeY = Math.max(30, layout.catY - 4);
      drawPillBadge('找到了！', badgeX, badgeY, '#fff6cc', '#704d08', '#f2b844');
    }
  }

  // ---------- Main Draw ----------
  function draw() {
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    g.clearRect(0, 0, W, H);
    drawClassroomBackground();

    const phys = computePhysics();
    if (step === 1) renderStep1(phys);
    else if (step === 2) renderStep2(phys);
    else renderStep3(phys);

    drawSparkles();
  }

  // ---------- Resize Handling ----------
  function resize() {
    const rect = stageEl.getBoundingClientRect();
    const cw = Math.max(300, Math.min(800, Math.round(rect.width || labEl.clientWidth || 640)));
    const narrow = cw < 560;
    labEl.classList.toggle('is-narrow', narrow);
    labEl.classList.toggle('is-wide', !narrow);

    const ratio = narrow ? 1.1 : 1.6;
    const ch = Math.max(240, Math.min(480, Math.round(cw / ratio)));
    DPR = Math.min(window.devicePixelRatio || 1, 2);

    if (W !== cw || H !== ch || canvas.width !== Math.round(cw * DPR)) {
      W = cw;
      H = ch;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      layout = computeLayout(W, H);
      // Keep resting positions neatly synced when viewport crosses narrow/wide threshold
      if (step === 1 && !computePhysics().objectIn && !dragging) {
        dinoPos = { nx: layout.dinoRest.nx, ny: layout.dinoRest.ny };
      }
      if (step === 2 && !dragging) {
        const cur = computePhysics().material;
        for (const id of MAT_ORDER) {
          if (id === cur) {
            matPos[id] = { nx: layout.matBeam.nx, ny: layout.matBeam.ny };
          } else {
            matPos[id] = { nx: layout.matSlots[id].nx, ny: layout.matSlots[id].ny };
          }
        }
      }
      draw();
    }
  }

  // ---------- Tick Loop (ONLY via ctx.onTick) ----------
  function tick(rawDt) {
    if (destroyed) return;
    let dt;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (typeof rawDt === 'number' && rawDt > 0 && rawDt < 1) {
      dt = rawDt;
    } else if (lastWallNow > 0) {
      dt = (now - lastWallNow) / 1000;
    } else {
      dt = 1 / 60;
    }
    lastWallNow = now;
    dt = Math.max(0, Math.min(0.05, dt));

    if (!isPoster) {
      elapsed += dt;

      // Ambient dust drift
      for (const d of dust) {
        d.x += d.vx * dt;
        if (d.x > 0.78) d.x = 0.16;
      }

      // Cat natural blink
      catBlinkTimer -= dt;
      if (catBlinkTimer <= 0) {
        catBlinkProg = 0.16;
        catBlinkTimer = 2.4 + Math.random() * 2.4;
      }
      if (catBlinkProg > 0) catBlinkProg = Math.max(0, catBlinkProg - dt);

      // Demo sequences (purely dt-driven, no setTimeout)
      if (demo) {
        demo.t += dt;
        if (demo.kind === 'step1') {
          if (!demo.didLight && demo.t >= 0.35) {
            demo.didLight = true;
            lightOn = true;
            sfxSwitch(true);
            syncUI(true);
          }
          if (!demo.didDino && demo.t >= 1.05) {
            demo.didDino = true;
            dinoPos = { nx: layout.dinoBeam.nx, ny: layout.dinoBeam.ny };
            sfxPop();
            spawnSparkles(layout.wallCenterX, layout.wallCenterY, 12, '#ffe885');
            syncUI(true);
          }
          if (demo.t >= 1.85) {
            demo = null;
            prevShadowVis = computePhysics().shadowVisible;
            enterResult();
          }
        } else if (demo.kind === 'step2') {
          // Lightest -> medium -> darkest, ending on wood block!
          const seq = ['glass', 'balloon', 'wood'];
          const idx = Math.floor(demo.t / 1.35);
          if (idx < seq.length && idx !== demo.stage) {
            demo.stage = idx;
            placeMaterialInBeam(seq[idx]);
          } else if (demo.t >= 3.95) {
            demo = null;
            enterResult();
          }
        } else if (demo.kind === 'step3') {
          const u = Math.min(1, demo.t / demo.dur);
          const ease = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          mirrorAngle = demo.start + (demo.target - demo.start) * ease;
          const hitNow = computePhysics().beamHitsCat;
          if (hitNow && !prevCatHit) {
            sfxCatFound();
            spawnSparkles(layout.catX, layout.catY, 16, '#ffe57f');
          }
          prevCatHit = hitNow;
          if (u >= 1) {
            mirrorAngle = demo.target;
            demo = null;
            enterResult();
          }
        }
      }

      // Auto-reveal result shortly after student finishes action
      if (resultTimer !== null) {
        resultTimer -= dt;
        if (resultTimer <= 0) {
          resultTimer = null;
          if (phase === 'act') enterResult();
        }
      }

      // Update sparkles
      if (sparkles.length) {
        for (let i = sparkles.length - 1; i >= 0; i--) {
          const s = sparkles[i];
          s.life += dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.vx *= 0.94;
          s.vy *= 0.94;
          if (s.life >= s.maxLife) sparkles.splice(i, 1);
        }
      }
    }

    draw();
  }

  // ---------- Wire Events ----------
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setStep(Number(btn.getAttribute('data-step')));
    }, { signal });
  });

  muteBtn.addEventListener('click', toggleMute, { signal });
  prevBtn.addEventListener('click', () => { if (step > 1) setStep(step - 1); }, { signal });
  nextBtn.addEventListener('click', () => { if (step < 3) setStep(step + 1); }, { signal });
  retryBtn.addEventListener('click', () => {
    setStep(step, { phase: 'guess', guess: null });
  }, { signal });

  canvas.addEventListener('pointerdown', onPointerDown, { signal });
  canvas.addEventListener('pointermove', onPointerMove, { signal });
  window.addEventListener('pointerup', onPointerUp, { signal });
  window.addEventListener('pointercancel', onPointerUp, { signal });
  window.addEventListener('keydown', onKeyDown, { signal });

  if (reducedMotionMQ && typeof reducedMotionMQ.addEventListener === 'function') {
    reducedMotionMQ.addEventListener('change', (e) => { reducedMotion = !!e.matches; }, { signal });
  }

  const ro = new ResizeObserver(resize);
  ro.observe(stageEl);

  // ---------- Init (handle poster shot cleanly) ----------
  syncMuteBtn();
  resize();

  if (isPoster) {
    step = 1;
    phase = 'result';
    guess = 0;
    lightOn = true;
    dinoPos = { nx: layout.dinoBeam.nx, ny: layout.dinoBeam.ny };
    elapsed = 1.2;
    spawnSparkles(layout.wallCenterX, layout.wallCenterY, 10, '#ffe885');
    sparkles.forEach((s) => { s.x += s.vx * 0.28; s.y += s.vy * 0.28; s.life = 0.2; });
    syncUI(true);
    draw();
  } else {
    setStep(1);
    draw();
  }

  if (typeof ctx.onTick === 'function') {
    ctx.onTick(tick);
  }

  // ---------- Test hook ----------
  const api = {
    setStep: (n) => {
      setStep(n);
      draw();
    },
    setParam,
    run: () => {
      startDemo();
      draw();
    },
    state: getState
  };
  window.__labs = window.__labs || {};
  window.__labs[LAB_ID] = api;

  function reset() {
    setStep(1, { phase: 'guess', guess: null });
    draw();
  }

  function destroy() {
    destroyed = true;
    ro.disconnect();
    if (window.__labs && window.__labs[LAB_ID] === api) {
      delete window.__labs[LAB_ID];
    }
    if (fallbackAudioCtx && typeof fallbackAudioCtx.close === 'function') {
      fallbackAudioCtx.close().catch(() => {});
      fallbackAudioCtx = null;
    }
  }

  return { reset, destroy };
}
