export const css = ".lab{--bg:#ffffff;--soft:#f4f8f8;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--accent:#1f555c;--accent-soft:#e6f5f7;--warm:#f2a28a;--e-motion:#2f7fc1;--e-sound:#8a5cc2;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:100%;overflow:hidden;user-select:none}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab .top-bar{display:flex;align-items:center;gap:6px;margin-bottom:10px}.lab .steps{display:flex;flex:1;gap:6px;min-width:0}.lab .step-btn{flex:1;min-height:44px;padding:6px 6px;border:1px solid var(--border);border-radius:12px;background:#ffffff;color:var(--muted);font-size:14px;font-weight:700;cursor:pointer;line-height:1.2;white-space:nowrap;transition:background .15s,border-color .15s,color .15s}.lab .step-btn .lbl-short{display:none}.lab:not(.wide) .step-btn .lbl-full{display:none}.lab:not(.wide) .step-btn .lbl-short{display:inline}.lab .step-btn.active{background:var(--accent);border-color:var(--accent);color:#ffffff}.lab .icon-btn{flex:0 0 44px;height:44px;border:1.5px solid var(--border);border-radius:12px;background:var(--soft);font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center}.lab .stage-wrap{position:relative;width:100%;border-radius:12px;overflow:hidden;border:1px solid var(--border);background:#dff3ff}.lab .scene{display:block;width:100%;touch-action:none;cursor:grab;outline:none}.lab .scene:active{cursor:grabbing}.lab .scene:focus-visible{box-shadow:inset 0 0 0 3px var(--accent)}.lab .panel{margin-top:10px;display:flex;flex-direction:column;gap:10px}.lab.wide .panel{display:grid;grid-template-columns:1.25fr 0.75fr;align-items:stretch;gap:12px}.lab .panel .card{min-width:0}.lab .card{background:var(--soft);border:1px solid var(--border);border-radius:12px;padding:12px}.lab .prompt{margin:0 0 8px;font-size:16px;font-weight:700;line-height:1.45;color:var(--ink)}.lab .sub{margin:4px 0 0;font-size:15px;line-height:1.5;color:var(--ink)}.lab .book{margin:8px 0 0;padding:8px 10px;background:#ffffff;border-left:4px solid var(--accent);border-radius:8px;font-size:15px;font-weight:700;line-height:1.45;color:var(--accent)}.lab .choices{display:flex;gap:8px;flex-wrap:wrap}.lab .choice-btn{flex:1 1 88px;min-height:46px;padding:8px 10px;border:1.5px solid var(--border);border-radius:12px;background:#ffffff;color:var(--ink);font-size:15px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px}.lab .choice-btn:hover{border-color:var(--accent);background:var(--accent-soft)}.lab .choice-btn.picked{border:2px solid var(--accent);background:var(--accent-soft);color:var(--accent)}.lab .controls{display:flex;flex-direction:column;justify-content:space-between;gap:8px;min-width:0}.lab .controls-top{display:flex;flex-direction:column;gap:8px}.lab .action-row,.lab .secondary-row{display:flex;gap:8px;flex-wrap:wrap}.lab.wide .action-row{flex-direction:column}.lab .action-row:empty{display:none}.lab .nav-row{display:flex;gap:8px;margin-top:auto}.lab .nav-row .btn{flex:1 1 0;min-width:0}.lab .btn{flex:1 1 auto;min-height:44px;padding:8px 14px;border-radius:12px;border:1px solid var(--border);background:#ffffff;color:var(--ink);font-size:15px;font-weight:700;cursor:pointer;line-height:1.2}.lab .btn.primary{background:var(--accent-soft);border:1.5px solid var(--accent);color:var(--accent)}.lab .btn.nav-prev{color:var(--accent)}.lab .btn.nav-next{background:var(--accent);border-color:var(--accent);color:#ffffff}.lab .btn:disabled{opacity:0.45;cursor:not-allowed}.lab button:focus-visible{outline:3px solid var(--warm);outline-offset:2px}.lab .badge{display:inline-block;padding:2px 8px;border-radius:999px;font-size:13px;font-weight:700;margin-bottom:6px}.lab .badge.ok{background:#dcf5e8;color:#16653d}.lab .badge.diff{background:#fde9e2;color:#9a3f22}.lab .badge.hint{background:var(--accent-soft);color:var(--accent)}";
export const html = "<div class=\"lab\"><div class=\"top-bar\"><div class=\"steps\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"step-btn active\" data-step=\"1\" role=\"tab\"><span class=\"lbl-full\">① 輕輕放下</span><span class=\"lbl-short\">① 輕放</span></button><button type=\"button\" class=\"step-btn\" data-step=\"2\" role=\"tab\"><span class=\"lbl-full\">② 用力丟</span><span class=\"lbl-short\">② 用力</span></button><button type=\"button\" class=\"step-btn\" data-step=\"3\" role=\"tab\"><span class=\"lbl-full\">③ 全力砸</span><span class=\"lbl-short\">③ 全力</span></button></div><button type=\"button\" class=\"icon-btn\" data-mute aria-label=\"開關聲音\" title=\"開關聲音\">🔊</button></div><div class=\"stage-wrap\"><canvas class=\"scene\" tabindex=\"0\" aria-label=\"拍彈一顆球實驗場景。按空白鍵放手或丟球，按 1、2、3 示範三種丟法。\"></canvas></div><div class=\"panel\"><div class=\"card\" data-msg></div><div class=\"controls\"><div class=\"controls-top\"><div class=\"action-row\" data-actions></div><div class=\"secondary-row\"><button type=\"button\" class=\"btn\" data-reset-all>全部重來</button></div></div><div class=\"nav-row\"><button type=\"button\" class=\"btn nav-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"btn nav-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const G = 9.8, E = 0.707, H0 = 0.9, SUB_DT = 1 / 240;
  const KID_H = 1.35, SHOULDER_X = 0.05, SHOULDER_Y = 0.96, ARM_LEN = 0.44, BALL_R = 0.105;
  const REST_ANGLE = Math.asin((H0 - SHOULDER_Y) / ARM_LEN);
  const DROP_X = SHOULDER_X + Math.cos(REST_ANGLE) * ARM_LEN;
  const SIDE_ANGLE = -1.38;
  const MIN_DRAG_ANGLE = -1.12, MAX_DRAG_ANGLE = 0.36;
  const DEMO_V = { 1: 0, 2: 5.9, 3: 10.0 };
  const STEP_TAGS = { 1: '① 輕輕放', 2: '② 用力丟', 3: '③ 全力砸' };
  const REFS = [
    { h: 0.45, name: '到膝蓋', short: '膝蓋' },
    { h: 0.80, name: '到腰', short: '腰' },
    { h: 1.35, name: '到頭頂', short: '頭頂' },
    { h: 2.00, name: '比頭還高', short: '比頭還高' }
  ];

  const lab = root.querySelector('.lab');
  const stageWrap = root.querySelector('.stage-wrap');
  const canvas = root.querySelector('.scene');
  const g = canvas.getContext('2d');
  const msgEl = root.querySelector('[data-msg]');
  const actionsEl = root.querySelector('[data-actions]');
  const stepBtns = [...root.querySelectorAll('.step-btn')];
  const muteBtn = root.querySelector('[data-mute]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const resetAllBtn = root.querySelector('[data-reset-all]');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let cssW = 360, cssH = 378, dpr = 1;
  let step = 1, phase = 'guess';
  let guesses = { 1: null, 2: null };
  let peaksMap = {};
  let lastThrow = null;
  let simAcc = 0, timeScale = 1, clock = 0, blinkT = 2.4, blinkDur = 0;
  let camY = 0, shakeT = 0, shakeAmp = 0;
  let motionBar = 0, soundBar = 0, soundFlash = 0;
  let windup = null;
  let dragging = false, pointerId = null, dragSamples = [], dragMoved = 0;
  let armAngle = REST_ANGLE;
  let ball = { x: DROP_X, y: H0, vy: 0, bounces: 0, squash: 0, squashV: 0, peakRecorded: false, firstPeak: null, firstSound: null };
  let ripples = [], particles = [], pops = [], flowDots = [];
  let activeAudioNodes = [];
  let posterMode = false;

  function peakLabelOf(h) {
    if (h < 0.625) return '膝蓋';
    if (h < 1.075) return '腰';
    if (h < 1.675) return '頭頂';
    return '比頭還高';
  }

  function soundWordOf(vImp) {
    if (vImp < 5.7) return '砰';
    if (vImp < 9.0) return '咚！';
    return '磅！';
  }

  function getPeaksArray() {
    return [1, 2, 3].filter(s => peaksMap[s]).map(s => ({ ...peaksMap[s] }));
  }

  function layoutMetrics() {
    const narrow = cssW < 560;
    const topPad = 56;
    const groundY = cssH - (narrow ? 28 : 34);
    const usableH = Math.max(150, groundY - topPad);
    const viewH = 3.25;
    const ppm = usableH / viewH;
    const kidX = narrow ? Math.max(58, cssW * 0.22) : Math.max(120, cssW * 0.27);
    const rulerX = cssW - (narrow ? 86 : 104);
    return { narrow, topPad, groundY, usableH, viewH, ppm, kidX, rulerX };
  }

  function worldToPx(wx, wy, m) {
    return {
      x: m.kidX + wx * m.ppm,
      y: m.groundY - (wy - camY) * m.ppm
    };
  }

  function setArmAngle(ang) {
    armAngle = Math.max(MIN_DRAG_ANGLE, Math.min(MAX_DRAG_ANGLE, ang));
    const hx = SHOULDER_X + Math.cos(armAngle) * ARM_LEN;
    const hy = SHOULDER_Y + Math.sin(armAngle) * ARM_LEN;
    ball.x = hx;
    ball.y = hy;
  }

  function resetBallToHand() {
    windup = null;
    dragging = false;
    pointerId = null;
    dragSamples = [];
    simAcc = 0;
    timeScale = 1;
    armAngle = REST_ANGLE;
    ball = { x: DROP_X, y: H0, vy: 0, bounces: 0, squash: 0, squashV: 0, peakRecorded: false, firstPeak: null, firstSound: null };
    motionBar = 0;
    soundBar = 0;
    soundFlash = 0;
    ripples = [];
    particles = [];
    pops = [];
    flowDots = [];
  }

  function playBounceSound(vImp) {
    const audio = ctx && ctx.audio;
    if (!audio || !audio.enabled || !audio.context) return;
    const ac = audio.context;
    if (ac.state === 'suspended') { try { ac.resume(); } catch {} }
    const now = ac.currentTime;
    const norm = Math.max(0.12, Math.min(1, vImp / 11));
    const master = ac.createGain();
    master.gain.setValueAtTime(0.08 + norm * 0.52, now);
    master.connect(ac.destination);

    const osc = ac.createOscillator();
    const oscG = ac.createGain();
    osc.type = 'triangle';
    const fStart = 135 + norm * 105;
    const fEnd = 68 - norm * 32;
    const dur = 0.11 + norm * 0.14;
    osc.frequency.setValueAtTime(fStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(28, fEnd), now + dur);
    oscG.gain.setValueAtTime(0.9, now);
    oscG.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(oscG).connect(master);
    osc.start(now);
    osc.stop(now + dur + 0.02);

    const len = Math.floor(ac.sampleRate * (0.04 + norm * 0.06));
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ac.createBufferSource();
    src.buffer = buf;
    const flt = ac.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(420 + norm * 1200, now);
    const nG = ac.createGain();
    nG.gain.setValueAtTime(0.25 + norm * 0.55, now);
    nG.gain.exponentialRampToValueAtTime(0.001, now + 0.05 + norm * 0.06);
    src.connect(flt).connect(nG).connect(master);
    src.start(now);

    activeAudioNodes.push(master);
    osc.onended = () => {
      const idx = activeAudioNodes.indexOf(master);
      if (idx >= 0) activeAudioNodes.splice(idx, 1);
      try { master.disconnect(); } catch {}
    };
  }

  function spawnImpactEffects(vImp, bounceNum) {
    const norm = Math.max(0.15, Math.min(1, vImp / 11));
    ball.squash = Math.min(0.36, 0.09 + norm * 0.27);
    ball.squashV = 0;

    if (bounceNum === 1) {
      ball.firstSound = soundWordOf(vImp);
      if (timeScale >= 0.9) playBounceSound(vImp);
      else playBounceSound(vImp * 0.72);
    } else if (vImp > 1.4) {
      playBounceSound(vImp * 0.75);
    }

    const soundAmp = Math.min(1, 0.14 + norm * 0.86);
    if (soundAmp > soundBar) soundBar = soundAmp;
    soundFlash = Math.max(soundFlash, 0.45 + norm * 0.55);

    ripples.push({ x: ball.x, r: 0.08, maxR: 0.22 + norm * 0.72, a: 0.85, w: 2 + norm * 3 });
    if (norm > 0.55) {
      ripples.push({ x: ball.x, r: 0.03, maxR: 0.18 + norm * 0.48, a: 0.65, w: 1.5 + norm * 2 });
    }

    if (bounceNum === 1) {
      const word = soundWordOf(vImp);
      const size = vImp < 5.7 ? 20 : vImp < 9.0 ? 31 : 44;
      pops.push({ x: ball.x + 0.14, y: 0.24, word, size, age: 0, life: 1.05, norm });
    }

    const m = layoutMetrics();
    const pImpact = worldToPx(ball.x, 0.04, m);
    const barEndX = cssW - 18;
    const barY = 26;
    const dotCount = reducedMotion ? 2 : Math.round(4 + norm * 8);
    for (let i = 0; i < dotCount; i++) {
      flowDots.push({
        sx: pImpact.x + (Math.random() - 0.5) * 18,
        sy: pImpact.y,
        tx: barEndX - 24 - Math.random() * 44,
        ty: barY,
        t: -i * 0.045,
        dur: 0.55 + Math.random() * 0.2,
        r: 3 + norm * 2.5
      });
    }

    if (!reducedMotion) {
      if (vImp >= 8.2 && bounceNum === 1) {
        shakeT = 0.28;
        shakeAmp = 3 + norm * 5.5;
      } else if (vImp >= 5.5 && bounceNum === 1) {
        shakeT = 0.14;
        shakeAmp = 1.8;
      }
      const pCount = bounceNum === 1 ? Math.round(5 + norm * 18) : Math.round(2 + norm * 5);
      for (let i = 0; i < pCount; i++) {
        const dir = (Math.random() < 0.5 ? -1 : 1) * (0.3 + Math.random() * 0.9);
        particles.push({
          x: ball.x + (Math.random() - 0.5) * 0.12,
          y: 0.03 + Math.random() * 0.05,
          vx: dir * (0.4 + norm * 1.9),
          vy: 0.5 + Math.random() * (0.7 + norm * 1.9),
          r: 2.5 + Math.random() * (2 + norm * 3.5),
          age: 0,
          life: 0.42 + Math.random() * 0.38,
          col: i % 3 === 0 ? '#e8c4a8' : '#d6a488'
        });
      }
    }
  }

  function launchBall(startX, startY, v0Down, isReplay) {
    posterMode = false;
    windup = null;
    dragging = false;
    pointerId = null;
    simAcc = 0;
    timeScale = isReplay ? 0.25 : 1;
    phase = isReplay ? 'replay' : 'running';
    const clampedV0 = Math.max(0, Math.min(11, v0Down));
    ball = {
      x: Math.max(DROP_X - 0.12, Math.min(DROP_X + 0.28, startX)),
      y: Math.max(0.22, startY),
      vy: -clampedV0,
      bounces: 0,
      squash: 0,
      squashV: 0,
      peakRecorded: false,
      firstPeak: null,
      firstSound: null
    };
    if (!isReplay) {
      lastThrow = { x: ball.x, y: ball.y, v0: clampedV0 };
    }
    ripples = [];
    particles = [];
    pops = [];
    flowDots = [];
    updateUI();
  }

  function startDemo(forStep) {
    const s = forStep || step;
    if (s !== step) {
      step = s;
    }
    posterMode = false;
    const v0 = DEMO_V[step];
    if (step === 1) {
      armAngle = REST_ANGLE;
      launchBall(DROP_X, H0, v0, false);
    } else {
      phase = 'running';
      windup = { t: 0, dur: 0.16, v0, targetAngle: REST_ANGLE };
      ball.x = DROP_X;
      ball.y = H0;
      ball.vy = 0;
      updateUI();
    }
  }

  function stepPhysics(dt) {
    const prevY = ball.y;
    const prevVy = ball.vy;
    const nextVy = prevVy - G * dt;
    const nextY = prevY + prevVy * dt - 0.5 * G * dt * dt;

    if (ball.bounces === 1 && !ball.peakRecorded && prevVy > 0 && nextVy <= 0) {
      const apex = prevY + (prevVy * prevVy) / (2 * G);
      ball.peakRecorded = true;
      ball.firstPeak = Math.round(apex * 1000) / 1000;
      const lbl = peakLabelOf(ball.firstPeak);
      if (phase === 'running') {
        peaksMap[step] = {
          step,
          tag: STEP_TAGS[step],
          height: ball.firstPeak,
          label: lbl,
          sound: ball.firstSound || '砰'
        };
      }
    }

    if (nextY <= 0 && nextVy < 0) {
      const vImp = Math.sqrt(Math.max(0, prevVy * prevVy + 2 * G * Math.max(0, prevY)));
      const tHit = Math.max(0, Math.min(dt, (vImp + prevVy) / G));
      const rem = dt - tHit;
      ball.bounces += 1;
      ball.y = 0;
      spawnImpactEffects(vImp, ball.bounces);
      const vAfter = vImp * E;
      if (vAfter < 0.26 || ball.bounces >= 8) {
        ball.vy = 0;
        ball.y = 0;
        phase = 'result';
        timeScale = 1;
        updateUI();
        return false;
      }
      ball.vy = vAfter - G * rem;
      ball.y = Math.max(0, vAfter * rem - 0.5 * G * rem * rem);
      return true;
    }

    ball.y = nextY;
    ball.vy = nextVy;
    return true;
  }

  function onTick(rawDt) {
    const dt = Math.min(0.05, rawDt > 1 ? rawDt / 1000 : rawDt);
    if (posterMode) {
      draw();
      return;
    }
    clock += dt;

    blinkT -= dt;
    if (blinkT <= 0) {
      blinkDur = 0.14;
      blinkT = 2.6 + Math.random() * 2.4;
    }
    if (blinkDur > 0) blinkDur = Math.max(0, blinkDur - dt);

    if (windup) {
      windup.t += dt;
      const p = Math.min(1, windup.t / windup.dur);
      const upAng = step === 3 ? 0.32 : 0.12;
      const ang = p < 0.45
        ? REST_ANGLE + (upAng - REST_ANGLE) * (p / 0.45)
        : upAng + (REST_ANGLE - upAng) * ((p - 0.45) / 0.55);
      setArmAngle(ang);
      if (p >= 1) {
        const v0 = windup.v0;
        windup = null;
        launchBall(DROP_X, H0, v0, false);
      }
    } else if (phase === 'running' || phase === 'replay') {
      simAcc += dt * timeScale;
      let alive = true;
      while (simAcc >= SUB_DT && alive) {
        simAcc -= SUB_DT;
        alive = stepPhysics(SUB_DT);
      }
      armAngle += (SIDE_ANGLE - armAngle) * Math.min(1, dt * 6);
    } else if (!dragging && (phase === 'guess' || phase === 'ready')) {
      armAngle += (REST_ANGLE - armAngle) * Math.min(1, dt * 10);
      setArmAngle(armAngle);
    } else if (phase === 'result') {
      armAngle += (SIDE_ANGLE - armAngle) * Math.min(1, dt * 6);
    }

    if (ball.squash > 0.001 || Math.abs(ball.squashV) > 0.001) {
      const k = 260, damp = 18;
      ball.squashV += (-k * ball.squash - damp * ball.squashV) * dt;
      ball.squash += ball.squashV * dt;
      if (Math.abs(ball.squash) < 0.002 && Math.abs(ball.squashV) < 0.02) {
        ball.squash = 0; ball.squashV = 0;
      }
    }

    const vNorm = (phase === 'running' || phase === 'replay')
      ? Math.min(1, (ball.vy * ball.vy) / 118)
      : 0;
    motionBar += (vNorm - motionBar) * Math.min(1, dt * 18);
    soundBar = Math.max(0, soundBar - dt * (timeScale < 1 ? 0.35 : 0.9));
    soundFlash = Math.max(0, soundFlash - dt * 2.2);

    const targetCam = (phase === 'running' || phase === 'replay') && ball.y > 2.45
      ? Math.min(1.15, ball.y - 2.35)
      : 0;
    camY += (targetCam - camY) * Math.min(1, dt * 7);

    if (shakeT > 0) shakeT = Math.max(0, shakeT - dt);

    const fxDt = dt * (phase === 'replay' ? 0.35 : 1);
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.r += (r.maxR - r.r) * Math.min(1, fxDt * 7.5);
      r.a -= fxDt * 1.35;
      if (r.a <= 0.02) ripples.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += fxDt;
      p.vy -= 5.8 * fxDt;
      p.x += p.vx * fxDt;
      p.y = Math.max(0, p.y + p.vy * fxDt);
      if (p.age >= p.life) particles.splice(i, 1);
    }
    for (let i = pops.length - 1; i >= 0; i--) {
      pops[i].age += fxDt;
      if (pops[i].age >= pops[i].life) pops.splice(i, 1);
    }
    for (let i = flowDots.length - 1; i >= 0; i--) {
      flowDots[i].t += fxDt;
      if (flowDots[i].t >= flowDots[i].dur) flowDots.splice(i, 1);
    }

    draw();
  }

  function roundRect(x, y, w, h, r) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  }

  function drawBall(cx, cy, rad, sx, sy, alpha) {
    g.save();
    g.globalAlpha = alpha;
    g.translate(cx, cy);
    g.scale(sx, sy);
    const grd = g.createRadialGradient(-rad * 0.32, -rad * 0.34, rad * 0.12, 0, 0, rad);
    grd.addColorStop(0, '#ff9080');
    grd.addColorStop(0.45, '#e53847');
    grd.addColorStop(1, '#961926');
    g.fillStyle = grd;
    g.beginPath();
    g.arc(0, 0, rad, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(110, 14, 24, 0.45)';
    g.lineWidth = 1.4;
    g.stroke();
    g.beginPath();
    g.arc(-rad * 0.3, -rad * 0.3, rad * 0.24, 0, Math.PI * 2);
    g.fillStyle = 'rgba(255,255,255,0.45)';
    g.fill();
    g.restore();
  }

  function drawCloud(x, y, s) {
    g.save();
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.beginPath();
    g.arc(x, y, 16 * s, 0, Math.PI * 2);
    g.arc(x + 15 * s, y - 6 * s, 19 * s, 0, Math.PI * 2);
    g.arc(x + 33 * s, y - 2 * s, 15 * s, 0, Math.PI * 2);
    g.arc(x + 16 * s, y + 4 * s, 16 * s, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawTree(x, baseY, s, sway) {
    g.save();
    g.fillStyle = '#9a7254';
    g.fillRect(x - 4 * s, baseY - 26 * s, 8 * s, 26 * s);
    g.translate(x + sway, baseY - 34 * s);
    g.fillStyle = '#7ec485';
    g.beginPath(); g.arc(0, 0, 20 * s, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#95d69a';
    g.beginPath(); g.arc(-10 * s, 4 * s, 14 * s, 0, Math.PI * 2); g.arc(11 * s, 5 * s, 13 * s, 0, Math.PI * 2); g.fill();
    g.restore();
  }

  function drawKid(m) {
    const breath = Math.sin(clock * 2.4) * 1.1;
    const feet = worldToPx(0, 0, m);
    const headTop = worldToPx(0, KID_H, m);
    const totalH = feet.y - headTop.y;
    const sh = worldToPx(SHOULDER_X, SHOULDER_Y, m);
    const shY = sh.y + breath;
    const armPx = ARM_LEN * m.ppm;
    const handX = sh.x + Math.cos(armAngle) * armPx;
    const handY = shY - Math.sin(armAngle) * armPx;

    g.save();
    g.fillStyle = 'rgba(70,35,30,0.22)';
    g.beginPath();
    g.ellipse(feet.x, feet.y + 3, totalH * 0.16, 4.5, 0, 0, Math.PI * 2);
    g.fill();

    const hipY = feet.y - totalH * 0.42;
    const headR = totalH * 0.145;
    const headCY = headTop.y + headR + breath;

    g.lineCap = 'round';
    g.lineJoin = 'round';

    const legW = Math.max(6, totalH * 0.065);
    g.strokeStyle = '#f3c39b';
    g.lineWidth = legW;
    g.beginPath();
    g.moveTo(feet.x - totalH * 0.055, hipY + totalH * 0.08);
    g.lineTo(feet.x - totalH * 0.065, feet.y - 4);
    g.moveTo(feet.x + totalH * 0.055, hipY + totalH * 0.08);
    g.lineTo(feet.x + totalH * 0.065, feet.y - 4);
    g.stroke();

    g.fillStyle = '#3b5169';
    roundRect(feet.x - totalH * 0.115, hipY - 2, totalH * 0.23, totalH * 0.14, 6);
    g.fill();

    g.fillStyle = '#ffffff';
    roundRect(feet.x - totalH * 0.11, feet.y - 7, totalH * 0.095, 8, 4);
    g.fill();
    roundRect(feet.x + totalH * 0.02, feet.y - 7, totalH * 0.095, 8, 4);
    g.fill();
    g.fillStyle = '#2f7fc1';
    roundRect(feet.x - totalH * 0.11, feet.y - 4, totalH * 0.10, 5, 3);
    g.fill();
    roundRect(feet.x + totalH * 0.02, feet.y - 4, totalH * 0.10, 5, 3);
    g.fill();

    g.strokeStyle = '#e7b48a';
    g.lineWidth = Math.max(5.5, totalH * 0.055);
    g.beginPath();
    g.moveTo(feet.x - totalH * 0.08, shY + 4);
    g.lineTo(feet.x - totalH * 0.13, hipY + 4);
    g.stroke();

    const shirtGrd = g.createLinearGradient(feet.x - 16, shY, feet.x + 16, hipY);
    shirtGrd.addColorStop(0, '#369aa6');
    shirtGrd.addColorStop(1, '#1f6c75');
    g.fillStyle = shirtGrd;
    roundRect(feet.x - totalH * 0.125, shY - 4, totalH * 0.25, hipY - shY + 8, 9);
    g.fill();

    g.fillStyle = '#f8cfa9';
    g.fillRect(feet.x - headR * 0.26, headCY + headR * 0.72, headR * 0.52, headR * 0.36);

    g.beginPath();
    g.arc(feet.x, headCY, headR, 0, Math.PI * 2);
    g.fillStyle = '#f8cfa9';
    g.fill();
    g.strokeStyle = 'rgba(130,82,52,0.28)';
    g.lineWidth = 1.2;
    g.stroke();

    g.fillStyle = '#332622';
    g.beginPath();
    g.arc(feet.x - 1, headCY - headR * 0.12, headR * 1.03, Math.PI * 0.92, Math.PI * 2.04);
    g.lineTo(feet.x + headR * 0.72, headCY - headR * 0.25);
    g.quadraticCurveTo(feet.x + headR * 0.15, headCY - headR * 0.55, feet.x - headR * 0.72, headCY - headR * 0.15);
    g.closePath();
    g.fill();

    const eyeY = headCY + headR * 0.06;
    const eyeX1 = feet.x + headR * 0.12;
    const eyeX2 = feet.x + headR * 0.52;
    if (blinkDur > 0) {
      g.strokeStyle = '#2c2220';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(eyeX1 - 3, eyeY); g.lineTo(eyeX1 + 3, eyeY);
      g.moveTo(eyeX2 - 3, eyeY); g.lineTo(eyeX2 + 3, eyeY);
      g.stroke();
    } else {
      g.fillStyle = '#2c2220';
      g.beginPath();
      g.arc(eyeX1, eyeY, Math.max(2, headR * 0.11), 0, Math.PI * 2);
      g.arc(eyeX2, eyeY, Math.max(2, headR * 0.11), 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(eyeX1 + 0.8, eyeY - 0.8, 0.9, 0, Math.PI * 2);
      g.arc(eyeX2 + 0.8, eyeY - 0.8, 0.9, 0, Math.PI * 2);
      g.fill();
    }

    g.fillStyle = 'rgba(242,135,125,0.42)';
    g.beginPath();
    g.ellipse(eyeX1 - 2, eyeY + headR * 0.24, headR * 0.16, headR * 0.09, 0, 0, Math.PI * 2);
    g.ellipse(eyeX2 + 1, eyeY + headR * 0.24, headR * 0.16, headR * 0.09, 0, 0, Math.PI * 2);
    g.fill();

    const excited = posterMode || ((phase === 'running' || phase === 'replay') && ball.y > 1.25);
    g.strokeStyle = '#9c4a3a';
    g.lineWidth = 1.8;
    if (excited) {
      g.fillStyle = '#d46a5a';
      g.beginPath();
      g.ellipse(feet.x + headR * 0.34, headCY + headR * 0.44, headR * 0.16, headR * 0.18, 0, 0, Math.PI * 2);
      g.fill();
    } else {
      g.beginPath();
      g.arc(feet.x + headR * 0.32, headCY + headR * 0.36, headR * 0.2, 0.15 * Math.PI, 0.85 * Math.PI);
      g.stroke();
    }

    const armW = Math.max(6, totalH * 0.056);
    g.strokeStyle = '#f8cfa9';
    g.lineWidth = armW;
    g.beginPath();
    g.moveTo(sh.x, shY);
    g.lineTo(handX, handY);
    g.stroke();

    const sleeveLen = armPx * 0.34;
    const ux = Math.cos(armAngle);
    const uy = -Math.sin(armAngle);
    g.strokeStyle = '#2d8b96';
    g.lineWidth = armW + 2.5;
    g.beginPath();
    g.moveTo(sh.x, shY);
    g.lineTo(sh.x + ux * sleeveLen, shY + uy * sleeveLen);
    g.stroke();

    g.fillStyle = '#f8cfa9';
    g.beginPath();
    g.arc(handX, handY, armW * 0.65, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawEnergyBar() {
    const pad = 8, bh = 38;
    const w = cssW - pad * 2;
    g.save();
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 1.2;
    roundRect(pad, pad, w, bh, 11);
    g.fill();
    g.stroke();

    const mid = pad + w * 0.56;
    const font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.font = font;
    g.textBaseline = 'middle';
    const cy = pad + bh / 2;

    g.fillStyle = '#2f7fc1';
    g.fillText('➔ 運動的能量', pad + 10, cy);
    const mLblW = g.measureText('➔ 運動的能量').width;
    const mBarX = pad + 16 + mLblW;
    const mBarW = Math.max(28, mid - mBarX - 10);
    g.fillStyle = '#e3eef8';
    roundRect(mBarX, cy - 6, mBarW, 12, 6);
    g.fill();
    if (motionBar > 0.01) {
      g.fillStyle = '#2f7fc1';
      roundRect(mBarX, cy - 6, Math.max(8, mBarW * motionBar), 12, 6);
      g.fill();
    }

    g.fillStyle = '#8a5cc2';
    g.fillText('🔊 聲音', mid + 4, cy);
    const sLblW = g.measureText('🔊 聲音').width;
    const sBarX = mid + 10 + sLblW;
    const sBarW = Math.max(26, pad + w - sBarX - 10);
    g.fillStyle = '#efe7f8';
    roundRect(sBarX, cy - 6, sBarW, 12, 6);
    g.fill();
    if (soundBar > 0.01) {
      g.save();
      if (soundFlash > 0.1 && !reducedMotion) {
        g.shadowColor = '#8a5cc2';
        g.shadowBlur = 10 * soundFlash;
      }
      g.fillStyle = soundFlash > 0.2 ? '#a56ef0' : '#8a5cc2';
      roundRect(sBarX, cy - 6, Math.max(8, sBarW * soundBar), 12, 6);
      g.fill();
      g.restore();
    }
    g.restore();
  }

  function drawRuler(m) {
    g.save();
    const rx = m.rulerX;
    const topY = m.topPad - 4;
    const botY = m.groundY;

    const highY = worldToPx(0, 2.0, m).y;
    if (highY > topY) {
      g.fillStyle = 'rgba(31, 85, 92, 0.09)';
      g.fillRect(rx - 4, topY, 8, Math.max(0, highY - topY));
    }

    g.strokeStyle = '#9bb8bc';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(rx, topY);
    g.lineTo(rx, botY);
    g.stroke();

    g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textBaseline = 'middle';

    for (const ref of REFS) {
      const py = worldToPx(0, ref.h, m).y;
      if (py < m.topPad - 8 || py > botY + 8) continue;
      g.save();
      g.strokeStyle = 'rgba(31, 85, 92, 0.24)';
      g.lineWidth = 1.4;
      g.setLineDash([5, 5]);
      g.beginPath();
      g.moveTo(m.kidX + 14, py);
      g.lineTo(rx, py);
      g.stroke();
      g.restore();

      g.strokeStyle = '#1f555c';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(rx - 5, py);
      g.lineTo(rx + 5, py);
      g.stroke();

      const tw = g.measureText(ref.name).width;
      const pillX = rx + 8;
      const pillW = Math.min(cssW - pillX - 4, tw + 12);
      g.fillStyle = 'rgba(255,255,255,0.88)';
      g.strokeStyle = '#cfe0e3';
      g.lineWidth = 1;
      roundRect(pillX, py - 12, pillW, 24, 8);
      g.fill();
      g.stroke();

      g.fillStyle = '#1f555c';
      g.fillText(ref.name, pillX + 6, py);
    }
    g.restore();
  }

  function drawGhosts(m) {
    const list = getPeaksArray();
    if (!list.length) return;
    const rad = Math.max(9, BALL_R * m.ppm);
    g.save();
    g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textBaseline = 'middle';
    const xStep = m.narrow ? 0.16 : 0.26;
    for (const pk of list) {
      const gx = DROP_X + (pk.step - 1) * xStep;
      const displayH = camY < 0.05 ? Math.min(pk.height, m.viewH - 0.16) : pk.height;
      const p = worldToPx(gx, displayH, m);
      if (p.y < m.topPad - 10 || p.y > m.groundY) continue;

      drawBall(p.x, p.y - rad, rad, 1, 1, 0.34);
      g.save();
      g.strokeStyle = 'rgba(229,56,71,0.72)';
      g.lineWidth = 1.5;
      g.setLineDash([3, 3]);
      g.beginPath();
      g.arc(p.x, p.y - rad, rad + 1.5, 0, Math.PI * 2);
      g.stroke();
      g.restore();

      const tw = g.measureText(pk.tag).width;
      const tagW = tw + 12;
      let tagX = p.x + rad + 6;
      if (tagX + tagW > m.rulerX - 6) tagX = p.x - rad - tagW - 6;
      const tagY = Math.max(m.topPad + 2, p.y - rad - 12);
      g.fillStyle = 'rgba(255,255,255,0.92)';
      g.strokeStyle = '#e53847';
      g.lineWidth = 1.2;
      roundRect(tagX, tagY, tagW, 24, 8);
      g.fill();
      g.stroke();
      g.fillStyle = '#961926';
      g.fillText(pk.tag, tagX + 6, tagY + 12);
    }
    g.restore();
  }

  function draw() {
    const m = layoutMetrics();
    g.save();

    if (shakeT > 0 && !reducedMotion) {
      const s = shakeAmp * (shakeT / 0.28);
      g.translate((Math.random() - 0.5) * s * 2, (Math.random() - 0.5) * s * 2);
    }

    const sky = g.createLinearGradient(0, 0, 0, m.groundY);
    sky.addColorStop(0, '#bfe6ff');
    sky.addColorStop(0.65, '#e8f6ff');
    sky.addColorStop(1, '#fff8ea');
    g.fillStyle = sky;
    g.fillRect(0, 0, cssW, cssH);

    const sunX = cssW * 0.84, sunY = 74 + camY * 14;
    const sunG = g.createRadialGradient(sunX, sunY, 6, sunX, sunY, 44);
    sunG.addColorStop(0, 'rgba(255,244,195,0.95)');
    sunG.addColorStop(1, 'rgba(255,244,195,0)');
    g.fillStyle = sunG;
    g.beginPath(); g.arc(sunX, sunY, 44, 0, Math.PI * 2); g.fill();

    const cShift = (clock * 8) % (cssW + 140);
    drawCloud(((cssW * 0.2 + cShift) % (cssW + 120)) - 60, 86 + camY * 18, 0.9);
    drawCloud(((cssW * 0.65 + cShift * 0.7) % (cssW + 120)) - 60, 118 + camY * 15, 0.72);

    const wallBase = m.groundY + camY * m.ppm;
    const sway = Math.sin(clock * 1.4) * 2.5;
    drawTree(cssW * 0.1, wallBase - 30, 0.95, sway);
    drawTree(cssW * 0.48, wallBase - 30, 1.05, -sway * 0.8);
    drawTree(cssW * 0.78, wallBase - 30, 0.88, sway * 0.9);

    g.fillStyle = '#e7dfd1';
    g.fillRect(0, wallBase - 42, cssW, 28);
    g.fillStyle = '#d7cbb8';
    g.fillRect(0, wallBase - 45, cssW, 5);
    g.fillStyle = '#c9bca8';
    for (let px = 20; px < cssW; px += 92) {
      g.fillRect(px, wallBase - 48, 10, 34);
    }

    g.fillStyle = '#8cc982';
    g.fillRect(0, wallBase - 16, cssW, 18);

    const pu = g.createLinearGradient(0, wallBase, 0, cssH + 60);
    pu.addColorStop(0, '#d57c6b');
    pu.addColorStop(1, '#b85f4f');
    g.fillStyle = pu;
    g.fillRect(0, wallBase, cssW, cssH - wallBase + 60);

    g.strokeStyle = 'rgba(255,255,255,0.62)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0, wallBase + 4); g.lineTo(cssW, wallBase + 4);
    g.moveTo(0, wallBase + 20); g.lineTo(cssW, wallBase + 20);
    g.stroke();

    drawRuler(m);
    drawGhosts(m);
    drawKid(m);

    for (const r of ripples) {
      const rp = worldToPx(r.x, 0, m);
      const rx = r.r * m.ppm;
      g.save();
      g.strokeStyle = `rgba(255,255,255,${r.a.toFixed(2)})`;
      g.lineWidth = r.w;
      g.beginPath();
      g.ellipse(rp.x, rp.y + 2, rx, Math.max(3, rx * 0.24), 0, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    }

    for (const p of particles) {
      const pp = worldToPx(p.x, p.y, m);
      const a = Math.max(0, 1 - p.age / p.life);
      g.save();
      g.globalAlpha = a * 0.85;
      g.fillStyle = p.col;
      g.beginPath();
      g.arc(pp.x, pp.y, p.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    const rad = Math.max(10, BALL_R * m.ppm);
    const bp = worldToPx(ball.x, ball.y, m);
    const shadowP = worldToPx(ball.x, 0, m);
    const hRatio = Math.max(0.22, 1 - ball.y / 3.2);
    g.fillStyle = `rgba(70,25,20,${(0.32 * hRatio).toFixed(2)})`;
    g.beginPath();
    g.ellipse(shadowP.x, shadowP.y + 3, rad * (0.45 + 0.65 * hRatio), Math.max(3, 5 * hRatio), 0, 0, Math.PI * 2);
    g.fill();

    if ((phase === 'running' || phase === 'replay') && Math.abs(ball.vy) > 2.4) {
      const spd = Math.min(1, Math.abs(ball.vy) / 11);
      const dir = ball.vy < 0 ? -1 : 1;
      const len = (14 + spd * 44);
      g.save();
      g.strokeStyle = `rgba(47,127,193,${(0.25 + spd * 0.5).toFixed(2)})`;
      g.lineWidth = 2.2;
      g.lineCap = 'round';
      for (const ox of [-rad * 0.72, 0, rad * 0.72]) {
        const y0 = bp.y - rad + dir * (rad + 4);
        g.beginPath();
        g.moveTo(bp.x + ox, y0);
        g.lineTo(bp.x + ox, y0 + dir * len * (ox === 0 ? 1 : 0.72));
        g.stroke();
      }
      g.restore();
    }

    const stretch = (phase === 'running' || phase === 'replay') && ball.y > 0.08
      ? Math.min(0.14, Math.abs(ball.vy) / 90)
      : 0;
    const sx = 1 + ball.squash - stretch * 0.6;
    const sy = Math.max(0.58, 1 - ball.squash + stretch);
    const ballCenterY = bp.y - rad * sy;

    if (phase === 'ready' && !dragging && !posterMode) {
      const pulse = 0.5 + 0.5 * Math.sin(clock * 5);
      g.save();
      g.strokeStyle = `rgba(31,85,92,${(0.28 + pulse * 0.42).toFixed(2)})`;
      g.lineWidth = 2.5;
      g.beginPath();
      g.arc(bp.x, ballCenterY, rad + 6 + pulse * 5, 0, Math.PI * 2);
      g.stroke();
      if (step >= 2) {
        const ay = ballCenterY + rad + 12 + pulse * 6;
        g.strokeStyle = '#1f555c';
        g.lineWidth = 2.6;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(bp.x, ay); g.lineTo(bp.x, ay + 20);
        g.moveTo(bp.x - 6, ay + 14); g.lineTo(bp.x, ay + 20); g.lineTo(bp.x + 6, ay + 14);
        g.stroke();
      }
      g.restore();
    }

    drawBall(bp.x, ballCenterY, rad, sx, sy, 1);

    for (const dot of flowDots) {
      if (dot.t < 0) continue;
      const u = Math.min(1, dot.t / dot.dur);
      const ease = 1 - Math.pow(1 - u, 2);
      const mx = (dot.sx + dot.tx) * 0.5 + 34;
      const my = (dot.sy + dot.ty) * 0.5 - 24;
      const x = (1 - ease) * (1 - ease) * dot.sx + 2 * (1 - ease) * ease * mx + ease * ease * dot.tx;
      const y = (1 - ease) * (1 - ease) * dot.sy + 2 * (1 - ease) * ease * my + ease * ease * dot.ty;
      g.save();
      g.globalAlpha = Math.sin(u * Math.PI);
      g.fillStyle = '#a26bf2';
      g.beginPath();
      g.arc(x, y, dot.r, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(x, y, dot.r * 0.45, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    for (const pop of pops) {
      const u = pop.age / pop.life;
      const sc = u < 0.2 ? 0.55 + (u / 0.2) * 0.65 : 1.2 - (u - 0.2) * 0.25;
      const a = u < 0.65 ? 1 : Math.max(0, 1 - (u - 0.65) / 0.35);
      const pp = worldToPx(pop.x, pop.y + u * 0.32, m);
      g.save();
      g.globalAlpha = a;
      g.translate(pp.x, pp.y);
      g.scale(sc, sc);
      g.font = `900 ${pop.size}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 5;
      g.strokeStyle = '#ffffff';
      g.strokeText(pop.word, 0, 0);
      g.fillStyle = pop.norm > 0.72 ? '#d9483b' : '#8a5cc2';
      g.fillText(pop.word, 0, 0);
      g.restore();
    }

    drawEnergyBar();

    if (phase === 'replay') {
      g.save();
      g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      const txt = '🐢 慢動作重播';
      const tw = g.measureText(txt).width + 18;
      g.fillStyle = 'rgba(31,85,92,0.9)';
      roundRect(10, 52, tw, 28, 9);
      g.fill();
      g.fillStyle = '#ffffff';
      g.textBaseline = 'middle';
      g.fillText(txt, 19, 66);
      g.restore();
    }

    g.restore();
  }

  function guessIsCorrect() {
    const pk = peaksMap[step];
    if (!pk) return null;
    if (step === 1 && guesses[1]) {
      return guesses[1] === pk.label;
    }
    if (step === 2 && guesses[2]) {
      const base = peaksMap[1] ? peaksMap[1].height : 0.45;
      const rel = pk.height > base + 0.14 ? 'higher' : pk.height < base - 0.14 ? 'lower' : 'same';
      return guesses[2] === rel;
    }
    return null;
  }

  function updateUI() {
    stepBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('active', s === step);
      btn.classList.toggle('done', !!peaksMap[s]);
      btn.setAttribute('aria-selected', String(s === step));
    });
    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;
    const enabled = ctx && ctx.audio ? ctx.audio.enabled : false;
    muteBtn.textContent = enabled ? '🔊' : '🔇';

    let msgHtml = '';
    let actHtml = '';

    if (phase === 'guess') {
      if (step === 1) {
        msgHtml = `
          <span class="badge hint">先猜一猜</span>
          <p class="prompt">輕輕放下球，它會彈多高？</p>
          <div class="choices">
            <button type="button" class="choice-btn" data-guess="膝蓋">🦵 到膝蓋</button>
            <button type="button" class="choice-btn" data-guess="頭頂">🙂 到頭頂</button>
            <button type="button" class="choice-btn" data-guess="比頭還高">⬆️ 比頭還高</button>
          </div>`;
      } else if (step === 2) {
        msgHtml = `
          <span class="badge hint">先猜一猜</span>
          <p class="prompt">用力往下丟，會彈得比剛剛？</p>
          <div class="choices">
            <button type="button" class="choice-btn" data-guess="higher">⬆️ 比較高</button>
            <button type="button" class="choice-btn" data-guess="lower">⬇️ 比較低</button>
            <button type="button" class="choice-btn" data-guess="same">↔️ 一樣</button>
          </div>`;
      }
      actHtml = '';
    } else if (phase === 'ready') {
      const pTxt = step === 1
        ? '點一下紅球，或按「放手」！'
        : step === 2
          ? '抓住球往下甩，或按「示範」！'
          : '用最快速度往下甩，或按「示範」！';
      msgHtml = `<span class="badge hint">換你動手</span><p class="prompt">${pTxt}</p>`;
      actHtml = `<button type="button" class="btn primary" data-demo>${step === 1 ? '放手' : '示範'}</button>`;
    } else if (phase === 'running' || phase === 'replay') {
      msgHtml = `<span class="badge hint">${phase === 'replay' ? '慢動作重播中' : '仔細看喔！'}</span><p class="prompt">看看球彈多高、聲音有多大！</p>`;
      actHtml = `<button type="button" class="btn primary" disabled>${phase === 'replay' ? '重播中…' : '進行中…'}</button>`;
    } else if (phase === 'result') {
      const pk = peaksMap[step];
      const lbl = pk ? pk.label : peakLabelOf(ball.firstPeak || 0.45);
      const snd = pk ? pk.sound : (ball.firstSound || '砰');
      const ok = guessIsCorrect();
      const badge = ok === true
        ? '<span class="badge ok">你猜對了！</span>'
        : ok === false
          ? '<span class="badge diff">跟你想的不一樣喔！</span>'
          : '<span class="badge ok">觀察完成</span>';
      const book = step === 1
        ? '課本說：輕輕放下，彈得不高、聲音也小。'
        : step === 2
          ? '課本說：用力往下丟，彈得更高、聲音更大。'
          : '課本說：丟得愈快，彈得愈高、聲音愈大。較大的改變，就是較大能量的證據！';
      msgHtml = `
        ${badge}
        <p class="prompt">這次彈到「${lbl}」，聲音「${snd}」。</p>
        <p class="book">${book}</p>`;
      actHtml = `
        <button type="button" class="btn" data-slow>慢動作再看一次</button>
        <button type="button" class="btn" data-retry>再試一次</button>`;
    }

    msgEl.innerHTML = msgHtml;
    actionsEl.innerHTML = actHtml;
  }

  function goToStep(n) {
    const s = Math.max(1, Math.min(3, Math.round(n)));
    posterMode = false;
    step = s;
    resetBallToHand();
    phase = (step < 3 && !guesses[step]) ? 'guess' : 'ready';
    updateUI();
  }

  function setupPoster() {
    posterMode = true;
    step = 3;
    phase = 'running';
    peaksMap = {
      1: { step: 1, tag: '① 輕輕放', height: 0.45, label: '膝蓋', sound: '砰' },
      2: { step: 2, tag: '② 用力丟', height: 1.338, label: '頭頂', sound: '咚！' }
    };
    armAngle = SIDE_ANGLE;
    ball = { x: DROP_X, y: 0, vy: 0, bounces: 1, squash: 0.34, squashV: 0, peakRecorded: false, firstPeak: null, firstSound: '磅！' };
    motionBar = 0.88;
    soundBar = 0.94;
    soundFlash = 0.9;
    ripples = [
      { x: DROP_X, r: 0.42, maxR: 0.92, a: 0.78, w: 4.5 },
      { x: DROP_X, r: 0.22, maxR: 0.65, a: 0.85, w: 3 }
    ];
    particles = [
      { x: DROP_X - 0.22, y: 0.14, vx: 0, vy: 0, r: 5, age: 0.1, life: 0.6, col: '#e8c4a8' },
      { x: DROP_X - 0.14, y: 0.24, vx: 0, vy: 0, r: 4, age: 0.1, life: 0.6, col: '#d6a488' },
      { x: DROP_X + 0.18, y: 0.2, vx: 0, vy: 0, r: 5.5, age: 0.1, life: 0.6, col: '#e8c4a8' },
      { x: DROP_X + 0.28, y: 0.12, vx: 0, vy: 0, r: 4, age: 0.1, life: 0.6, col: '#d6a488' },
      { x: DROP_X + 0.06, y: 0.28, vx: 0, vy: 0, r: 3.5, age: 0.1, life: 0.6, col: '#e8c4a8' }
    ];
    pops = [{ x: DROP_X + 0.2, y: 0.34, word: '磅！', size: 44, age: 0.2, life: 1.05, norm: 1 }];
    const m = layoutMetrics();
    const pi = worldToPx(DROP_X, 0.05, m);
    flowDots = [];
    for (let i = 0; i < 7; i++) {
      flowDots.push({ sx: pi.x, sy: pi.y, tx: cssW - 44, ty: 26, t: 0.08 + i * 0.075, dur: 0.68, r: 5 });
    }
    updateUI();
    draw();
  }

  function resize() {
    const w = Math.max(280, Math.floor(stageWrap.clientWidth || lab.clientWidth || 360));
    const wide = w >= 560;
    lab.classList.toggle('wide', wide);
    const rawH = wide ? w / 1.25 : w * 1.05;
    cssW = w;
    cssH = Math.max(240, Math.min(520, Math.round(rawH)));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.style.width = cssW + 'px';
    canvas.style.height = cssH + 'px';
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (posterMode) setupPoster();
    else draw();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(stageWrap);

  const sig = { signal: ctx.signal };

  stepBtns.forEach(btn => {
    btn.addEventListener('click', () => goToStep(Number(btn.dataset.step)), sig);
  });
  prevBtn.addEventListener('click', () => goToStep(step - 1), sig);
  nextBtn.addEventListener('click', () => goToStep(step + 1), sig);
  resetAllBtn.addEventListener('click', () => reset(), sig);
  muteBtn.addEventListener('click', () => {
    if (ctx && ctx.audio && typeof ctx.audio.setEnabled === 'function') {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateUI();
    }
  }, sig);

  msgEl.addEventListener('click', e => {
    const btn = e.target.closest('[data-guess]');
    if (!btn) return;
    guesses[step] = btn.dataset.guess;
    phase = 'ready';
    updateUI();
  }, sig);

  actionsEl.addEventListener('click', e => {
    if (e.target.closest('[data-demo]')) {
      startDemo(step);
    } else if (e.target.closest('[data-slow]')) {
      if (lastThrow) launchBall(lastThrow.x, lastThrow.y, lastThrow.v0, true);
    } else if (e.target.closest('[data-retry]')) {
      resetBallToHand();
      phase = 'ready';
      updateUI();
    }
  }, sig);

  function canvasPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  canvas.addEventListener('pointerdown', e => {
    if (phase !== 'ready') return; // answer the guess first
    const pt = canvasPoint(e);
    const m = layoutMetrics();
    const bp = worldToPx(ball.x, ball.y, m);
    const rad = Math.max(10, BALL_R * m.ppm);
    const dist = Math.hypot(pt.x - bp.x, pt.y - (bp.y - rad));
    if (dist > Math.max(46, rad * 2.8)) return;

    canvas.focus();
    if (phase === 'guess') phase = 'ready';
    if (step === 1) {
      launchBall(DROP_X, H0, 0, false);
      return;
    }
    dragging = true;
    pointerId = e.pointerId;
    dragMoved = 0;
    dragSamples = [{ y: ball.y, t: performance.now() }];
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    e.preventDefault();
  }, sig);

  canvas.addEventListener('pointermove', e => {
    if (!dragging || e.pointerId !== pointerId) return;
    const pt = canvasPoint(e);
    const m = layoutMetrics();
    const sh = worldToPx(SHOULDER_X, SHOULDER_Y, m);
    const dx = Math.max(8, pt.x - sh.x);
    const dy = sh.y - pt.y;
    const ang = Math.atan2(dy, dx);
    const prevY = ball.y;
    setArmAngle(ang);
    dragMoved += Math.abs(ball.y - prevY);
    const now = performance.now();
    dragSamples.push({ y: ball.y, t: now });
    while (dragSamples.length > 2 && now - dragSamples[0].t > 90) dragSamples.shift();
    e.preventDefault();
  }, sig);

  function endDrag(e) {
    if (!dragging || e.pointerId !== pointerId) return;
    dragging = false;
    try { canvas.releasePointerCapture(e.pointerId); } catch {}
    pointerId = null;

    const now = performance.now();
    while (dragSamples.length > 2 && now - dragSamples[0].t > 85) dragSamples.shift();
    let vDown = 0;
    if (dragSamples.length >= 2) {
      const a = dragSamples[0], b = dragSamples[dragSamples.length - 1];
      const dtS = (b.t - a.t) / 1000;
      if (dtS > 0.008) {
        vDown = Math.max(0, (a.y - b.y) / dtS) * 1.45;
      }
    }
    vDown = Math.min(11, vDown);
    launchBall(ball.x, ball.y, vDown, false);
  }

  canvas.addEventListener('pointerup', endDrag, sig);
  canvas.addEventListener('pointercancel', endDrag, sig);

  lab.addEventListener('keydown', e => {
    if (e.key === '1' || e.key === '2' || e.key === '3') {
      e.preventDefault();
      if (phase === 'guess') return;
      startDemo(Number(e.key));
    } else if (e.code === 'Space' && (e.target === canvas || e.target === lab)) {
      e.preventDefault();
      if (phase === 'ready' || phase === 'result') startDemo(step);
    }
  }, sig);

  function reset() {
    posterMode = false;
    step = 1;
    phase = 'guess';
    guesses = { 1: null, 2: null };
    peaksMap = {};
    lastThrow = null;
    camY = 0;
    shakeT = 0;
    resetBallToHand();
    updateUI();
    draw();
  }

  function destroy() {
    ro.disconnect();
    for (const node of activeAudioNodes) {
      try { node.disconnect(); } catch {}
    }
    activeAudioNodes = [];
  }

  (window.__labs ||= {}).bounce = {
    setStep(n) { goToStep(n); },
    setParam(key, value) {
      if (key === 'guess' && (step === 1 || step === 2)) {
        guesses[step] = value;
        if (phase === 'guess') phase = 'ready';
        updateUI();
      } else if (key === 'v0' && typeof value === 'number') {
        launchBall(DROP_X, H0, value, false);
      } else if (key === 'muted' && ctx && ctx.audio) {
        ctx.audio.setEnabled(!value);
        updateUI();
      }
    },
    run() { startDemo(step); },
    state() {
      const pk = peaksMap[step];
      return {
        step,
        phase,
        firstPeak: pk ? pk.height : ball.firstPeak,
        peakLabel: pk ? pk.label : (ball.firstPeak != null ? peakLabelOf(ball.firstPeak) : null),
        peaks: getPeaksArray()
      };
    }
  };

  ctx.onTick(onTick);
  resize();
  if (ctx && ctx.shot === 'poster') setupPoster();
  else updateUI();

  return { reset, destroy };
}
