export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--motion:#2f7fc1;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab-steps{display:flex;gap:6px;flex:1;min-width:0}.step-btn{flex:1;min-width:0;min-height:44px;padding:6px 8px;border-radius:10px;border:1px solid var(--border);background:var(--card);color:var(--muted);font-size:14px;font-weight:700;cursor:pointer;transition:background .15s,border-color .15s,color .15s;white-space:nowrap}.step-btn .short-lbl{display:none}.lab:not(.wide) .step-btn .full-lbl{display:none}.lab:not(.wide) .step-btn .short-lbl{display:inline}.step-btn[aria-current=\"step\"]{background:var(--primary);border-color:var(--primary);color:#fff}.step-btn:hover:not([aria-current=\"step\"]){background:var(--primary-soft);color:var(--primary)}.mute-btn{width:44px;height:44px;flex:0 0 44px;border-radius:10px;border:1.5px solid var(--border);background:var(--card);font-size:20px;cursor:pointer;display:grid;place-items:center}.mute-btn:hover{background:var(--primary-soft)}.stage-wrap{width:100%;background:var(--card);border:1.5px solid var(--border);border-radius:12px;overflow:hidden;line-height:0}.stage-canvas{display:block;width:100%;touch-action:none;cursor:grab;outline:none}.stage-canvas:active{cursor:grabbing}.stage-canvas:focus-visible,.lab button:focus-visible{outline:3px solid var(--motion);outline-offset:2px}.lab-panel{margin-top:10px;display:grid;grid-template-columns:1fr;gap:10px}.lab.wide .lab-panel{grid-template-columns:1.35fr 1fr;align-items:stretch}.msg-box{display:flex;flex-direction:column;justify-content:center;gap:8px;min-width:0;background:var(--card);border:1.5px solid var(--border);border-radius:12px;padding:12px}.msg-title{font-size:16px;font-weight:700;line-height:1.45;margin:0}.msg-sub{font-size:15px;line-height:1.5;color:var(--muted);margin:0}.msg-book{font-size:14px;line-height:1.5;background:var(--primary-soft);border-left:4px solid var(--primary);padding:7px 10px;border-radius:0 8px 8px 0;margin:0;color:var(--primary);font-weight:600}.guess-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.guess-btn{min-height:54px;padding:8px 6px;border-radius:10px;border:1.5px solid var(--border);background:#fff;color:var(--text);font-size:15px;font-weight:700;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;transition:transform .1s,border-color .15s,background .15s}.guess-btn:hover{border-color:var(--primary);background:var(--primary-soft)}.guess-btn.picked{border:2px solid var(--primary);background:var(--primary-soft);color:var(--text)}.guess-ico{font-size:20px;line-height:1}.act-col{display:flex;flex-direction:column;justify-content:space-between;gap:8px;min-width:0}.act-row{display:flex;gap:8px;flex-wrap:wrap}.act-row .btn{white-space:nowrap}.lab:not(.wide) .guess-btn{font-size:14px}.nav-row{display:flex;gap:8px;margin-top:auto}.nav-row .btn{flex:1 1 0;min-width:0}.btn{flex:1;min-width:96px;min-height:44px;padding:8px 12px;border-radius:10px;border:1px solid var(--border);background:#fff;color:var(--text);font-size:15px;font-weight:700;cursor:pointer;transition:background .15s,border-color .15s}.btn:hover:not(:disabled){background:var(--bg);border-color:var(--primary)}.btn.op{background:var(--primary-soft);border:1.5px solid var(--primary);color:var(--primary)}.btn.op:hover:not(:disabled){background:#d3eef1}.btn.nav-prev{color:var(--primary)}.btn.nav-next{background:var(--primary);border-color:var(--primary);color:#fff}.btn.nav-next:hover:not(:disabled){background:#174248;border-color:#174248}.btn:disabled{opacity:.45;cursor:not-allowed}.hidden{display:none !important}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"lab-steps\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"step-btn\" data-step=\"1\" aria-current=\"step\"><span class=\"full-lbl\">① 平緩的斜坡</span><span class=\"short-lbl\">① 平緩</span></button><button type=\"button\" class=\"step-btn\" data-step=\"2\"><span class=\"full-lbl\">② 陡的斜坡</span><span class=\"short-lbl\">② 陡</span></button><button type=\"button\" class=\"step-btn\" data-step=\"3\"><span class=\"full-lbl\">③ 比一比</span><span class=\"short-lbl\">③ 比一比</span></button></div><button type=\"button\" class=\"mute-btn\" data-mute aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"stage-wrap\"><canvas class=\"stage-canvas\" tabindex=\"0\" aria-label=\"斜坡上的球撞水桶互動實驗場景，按空白鍵放開球，按 S 切換斜坡陡度\"></canvas></div><div class=\"lab-panel\"><div class=\"msg-box\"><p class=\"msg-title\" data-title></p><p class=\"msg-sub hidden\" data-sub></p><p class=\"msg-book hidden\" data-book></p><div class=\"guess-grid hidden\" data-guess><button type=\"button\" class=\"guess-btn\" data-opt=\"none\"><span class=\"guess-ico\">🪣</span><span>不會動</span></button><button type=\"button\" class=\"guess-btn\" data-opt=\"push\"><span class=\"guess-ico\">➡️🪣</span><span>被推一點點</span></button><button type=\"button\" class=\"guess-btn\" data-opt=\"tip\"><span class=\"guess-ico\">💥🪣</span><span>被撞倒</span></button></div></div><div class=\"act-col\"><div class=\"act-row\"><button type=\"button\" class=\"btn op hidden\" data-steep-btn>📚 把斜坡變陡</button><button type=\"button\" class=\"btn op hidden\" data-demo-btn>▶ 示範</button><button type=\"button\" class=\"btn hidden\" data-slow-btn>🐢 慢動作再看一次</button><button type=\"button\" class=\"btn hidden\" data-retry-btn>↻ 再試一次</button></div><div class=\"nav-row\"><button type=\"button\" class=\"btn nav-prev\" data-prev-btn>← 上一步</button><button type=\"button\" class=\"btn nav-next\" data-next-btn>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const canvas = root.querySelector('.stage-canvas');
  const g2d = canvas.getContext('2d');
  const stepBtns = [...root.querySelectorAll('.step-btn')];
  const muteBtn = root.querySelector('[data-mute]');
  const titleEl = root.querySelector('[data-title]');
  const subEl = root.querySelector('[data-sub]');
  const bookEl = root.querySelector('[data-book]');
  const guessEl = root.querySelector('[data-guess]');
  const guessBtns = [...root.querySelectorAll('.guess-btn')];
  const steepBtn = root.querySelector('[data-steep-btn]');
  const demoBtn = root.querySelector('[data-demo-btn]');
  const slowBtn = root.querySelector('[data-slow-btn]');
  const retryBtn = root.querySelector('[data-retry-btn]');
  const prevBtn = root.querySelector('[data-prev-btn]');
  const nextBtn = root.querySelector('[data-next-btn]');

  const G = 9.81;
  const RAMP_L = 1.2;
  const R_BALL = 0.068;
  const B_W = 0.24;
  const B_H = 0.28;
  const FLAT_GAP = 0.18;
  const MU = 0.4;
  const DEG = Math.PI / 180;
  const BOOK_COLORS = ['#d96b52', '#3c8d89', '#e2ad42', '#5b7db1', '#8e6aa8', '#c85a7c'];

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let cssW = 640, cssH = 320, dpr = 1;
  let step = 1;
  let phase = 'guess';
  let steep = false;
  let bookCount = 2;
  let bookAnim = null;
  let guesses = { 1: null, 2: null };
  let flags = [];
  let slowMo = false;
  let idleTime = 0;

  let sim = null;
  let cmpGentle = null;
  let cmpSteep = null;

  let dragMode = null;
  let dragPos = { x: 0, y: 0 };
  let activePointer = null;

  const dustMotes = Array.from({ length: 12 }, (_, i) => ({
    x: (i * 0.083 + 0.06) % 1,
    y: (i * 0.141 + 0.1) % 0.6,
    r: 1.4 + (i % 3) * 0.6,
    sp: 0.011 + (i % 4) * 0.004,
    ph: i * 1.15
  }));

  function createSim(isSteep) {
    const theta = (isSteep ? 35 : 10) * DEG;
    const vBottom = Math.sqrt((10 / 7) * G * RAMP_L * Math.sin(theta));
    const uBucket = 0.56 * vBottom;
    const willTip = uBucket > 1.4;
    const slideDist = (uBucket * uBucket) / (2 * MU * G);
    return {
      steep: isSteep,
      theta,
      aRamp: (5 / 7) * G * Math.sin(theta),
      vBottom,
      uBucket,
      vBallAfter: 0.16 * vBottom,
      willTip,
      targetSlide: willTip ? 0.36 : slideDist,
      stage: 'idle',
      s: 0,
      xFlat: 0,
      vBall: 0,
      ballRot: 0,
      ballSpeedAtBottom: 0,
      bucketX: 0,
      bucketV: 0,
      bucketAngle: 0,
      bucketTipped: false,
      tipT: 0,
      afterT: 0,
      energyBall: 0,
      energyBucket: 0,
      shakeT: 0,
      shakeAmp: 0,
      flashT: 0,
      particles: [],
      dots: [],
      pop: null,
      clackPlayed: false,
      done: false
    };
  }

  function playTone(type, loud) {
    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled) return;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    if (type === 'book') {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.08);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain).connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.1);
      return;
    }
    if (type === 'hit') {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = loud ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(loud ? 280 : 210, now);
      osc.frequency.exponentialRampToValueAtTime(loud ? 75 : 95, now + (loud ? 0.22 : 0.09));
      gain.gain.setValueAtTime(loud ? 0.28 : 0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (loud ? 0.24 : 0.11));
      const flt = ac.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.value = loud ? 900 : 600;
      osc.connect(flt).connect(gain).connect(ac.destination);
      osc.start(now);
      osc.stop(now + (loud ? 0.25 : 0.12));

      const bufLen = Math.floor(ac.sampleRate * (loud ? 0.18 : 0.06));
      const buf = ac.createBuffer(1, bufLen, ac.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < bufLen; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.35));
      const ns = ac.createBufferSource();
      ns.buffer = buf;
      const ng = ac.createGain();
      ng.gain.setValueAtTime(loud ? 0.22 : 0.08, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + (loud ? 0.18 : 0.06));
      ns.connect(ng).connect(ac.destination);
      ns.start(now);
      return;
    }
    if (type === 'clack') {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.12);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(gain).connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    }
  }

  function spawnImpact(s, withSound) {
    const loud = s.steep;
    if (withSound) playTone('hit', loud);
    s.pop = { text: loud ? '匡！' : '叩', t: 0, dur: loud ? 0.85 : 0.6, big: loud };
    if (!reducedMotion) {
      s.shakeT = loud ? 0.32 : 0.12;
      s.shakeAmp = loud ? 7 : 2;
      s.flashT = loud ? 0.22 : 0.12;
    }
    const pCount = reducedMotion ? 3 : (loud ? 18 : 7);
    for (let i = 0; i < pCount; i++) {
      const ang = -Math.PI * 0.85 + Math.random() * Math.PI * 0.9;
      const spd = (loud ? 1.1 : 0.45) + Math.random() * (loud ? 1.5 : 0.55);
      s.particles.push({
        x: 0, y: 0,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (loud ? 0.4 : 0.1),
        r: (loud ? 3 : 2) + Math.random() * 2.5,
        life: 0,
        maxLife: 0.35 + Math.random() * 0.35,
        col: i % 3 === 0 ? '#2f7fc1' : (i % 2 === 0 ? '#f2a28a' : '#d8c3a5')
      });
    }
    const dCount = loud ? 10 : 6;
    for (let i = 0; i < dCount; i++) {
      s.dots.push({ p: -i * 0.11, speed: 1.75 });
    }
  }

  function stepSim(s, dt, withSound) {
    if (!s || s.stage === 'idle') return;
    if (s.shakeT > 0) s.shakeT = Math.max(0, s.shakeT - dt);
    if (s.flashT > 0) s.flashT = Math.max(0, s.flashT - dt);
    if (s.pop) {
      s.pop.t += dt;
      if (s.pop.t >= s.pop.dur) s.pop = null;
    }
    for (let i = s.particles.length - 1; i >= 0; i--) {
      const p = s.particles[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 3.8 * dt;
      if (p.life >= p.maxLife) s.particles.splice(i, 1);
    }
    for (let i = s.dots.length - 1; i >= 0; i--) {
      const d = s.dots[i];
      d.p += d.speed * dt;
      if (d.p >= 1.05) s.dots.splice(i, 1);
    }

    if (s.stage === 'ramp') {
      s.vBall += s.aRamp * dt;
      s.s += s.vBall * dt;
      s.ballRot += (s.vBall * dt) / R_BALL;
      const ratio = Math.min(1, s.s / RAMP_L);
      s.energyBall = (s.steep ? 0.96 : 0.34) * ratio;
      if (s.s >= RAMP_L) {
        s.s = RAMP_L;
        s.vBall = s.vBottom;
        s.ballSpeedAtBottom = Number(s.vBottom.toFixed(2));
        s.stage = 'flat';
      }
    } else if (s.stage === 'flat') {
      s.xFlat += s.vBall * dt;
      s.ballRot += (s.vBall * dt) / R_BALL;
      if (s.xFlat >= FLAT_GAP - R_BALL) {
        s.xFlat = FLAT_GAP - R_BALL;
        s.vBall = s.vBallAfter;
        s.bucketV = s.uBucket;
        s.stage = 'after';
        s.energyBucket = s.steep ? 0.82 : 0.25;
        s.energyBall = s.steep ? 0.14 : 0.06;
        spawnImpact(s, withSound);
      }
    } else if (s.stage === 'after') {
      s.afterT += dt;
      if (s.vBall > 0) {
        s.vBall = Math.max(0, s.vBall - 0.85 * dt);
        const nextX = s.xFlat + s.vBall * dt;
        const maxBallX = FLAT_GAP + s.bucketX - R_BALL - 0.01;
        s.xFlat = Math.min(nextX, maxBallX);
        s.ballRot += (s.vBall * dt) / R_BALL;
      }
      if (!s.willTip) {
        if (s.bucketV > 0) {
          s.bucketV = Math.max(0, s.bucketV - MU * G * dt);
          s.bucketX += s.bucketV * dt;
        }
        s.energyBucket = Math.max(0, s.energyBucket - dt * 0.9);
        s.energyBall = Math.max(0, s.energyBall - dt * 0.4);
        if (s.bucketV === 0 && s.vBall === 0 && s.afterT > 0.55) {
          s.done = true;
        }
      } else {
        s.bucketTipped = true;
        s.tipT += dt;
        const tipDur = 0.48;
        if (s.tipT < tipDur) {
          const u = s.tipT / tipDur;
          s.bucketAngle = (Math.PI / 2) * (u * u);
          s.bucketX += s.bucketV * 0.5 * dt;
        } else {
          if (!s.clackPlayed) {
            s.clackPlayed = true;
            if (withSound) playTone('clack', true);
          }
          const b = s.tipT - tipDur;
          s.bucketAngle = Math.PI / 2 - Math.exp(-b * 9) * Math.abs(Math.sin(b * 18)) * 0.12;
          if (s.bucketV > 0) {
            s.bucketV = Math.max(0, s.bucketV - 3.6 * dt);
            s.bucketX += s.bucketV * 0.4 * dt;
          }
        }
        s.energyBucket = Math.max(0, s.energyBucket - dt * 0.75);
        s.energyBall = Math.max(0, s.energyBall - dt * 0.4);
        if (s.tipT >= 0.85 && s.bucketV === 0 && s.vBall === 0) {
          s.bucketAngle = Math.PI / 2;
          s.done = true;
        }
      }
    }
  }

  function getLayout(vx, vy, vw, vh) {
    const narrow = vw < 560;
    const floorY = vy + vh * (narrow ? 0.81 : 0.8);
    const rampShare = narrow ? 0.57 : 0.375;
    const pxPerM = (vw * rampShare) / RAMP_L;
    const bucketW = Math.max(40, B_W * pxPerM);
    const bucketH = bucketW * (B_H / B_W);
    const ballR = Math.max(11, R_BALL * pxPerM);
    const flatGapPx = Math.max(22, FLAT_GAP * pxPerM);
    const maxShiftPx = Math.max(bucketW * 0.95, 0.42 * pxPerM);
    const rightMargin = Math.max(46, bucketW + 24);
    const bottomX = Math.min(vx + vw - rightMargin - flatGapPx - maxShiftPx, vx + vw * (narrow ? 0.65 : 0.48));
    const bucketStartX = bottomX + flatGapPx;
    return { vx, vy, vw, vh, floorY, pxPerM, bucketW, bucketH, ballR, flatGapPx, bottomX, bucketStartX, narrow };
  }

  function getRampGeom(lay, books) {
    const t = Math.max(0, Math.min(1, (books - 2) / 4));
    const theta = (10 + 25 * t) * DEG;
    const lenPx = RAMP_L * lay.pxPerM;
    const bx = lay.bottomX;
    const by = lay.floorY;
    const tx = bx - Math.cos(theta) * lenPx;
    const ty = by - Math.sin(theta) * lenPx;
    return { theta, lenPx, bx, by, tx, ty };
  }

  function getBallCenter(lay, rg, s) {
    if (!s || s.stage === 'idle') {
      if (dragMode === 'ball') return { x: dragPos.x, y: dragPos.y };
      const restX = Math.max(lay.vx + lay.ballR + 6, rg.tx - lay.ballR * 1.25);
      const restY = lay.floorY - lay.ballR;
      if (phase === 'action' && !s?.done) {
        return { x: restX, y: restY };
      }
      const nx = Math.sin(rg.theta), ny = -Math.cos(rg.theta);
      return { x: rg.tx + nx * lay.ballR, y: rg.ty + ny * lay.ballR };
    }
    if (s.stage === 'ramp') {
      const dist = s.s * lay.pxPerM;
      const ux = Math.cos(rg.theta), uy = Math.sin(rg.theta);
      const nx = Math.sin(rg.theta), ny = -Math.cos(rg.theta);
      return {
        x: rg.tx + ux * dist + nx * lay.ballR,
        y: rg.ty + uy * dist + ny * lay.ballR
      };
    }
    return {
      x: lay.bottomX + s.xFlat * lay.pxPerM,
      y: lay.floorY - lay.ballR
    };
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function drawBackground(lay, label) {
    const { vx, vy, vw, vh, floorY, narrow } = lay;
    const wallH = Math.max(24, floorY - vy);
    const wallG = g2d.createLinearGradient(0, vy, 0, floorY);
    wallG.addColorStop(0, '#f2f7f5');
    wallG.addColorStop(1, '#e4eeea');
    g2d.fillStyle = wallG;
    g2d.fillRect(vx, vy, vw, wallH);

    // Subtle classroom/corridor wall details: picture frame & corkboard
    const boardW = Math.min(92, vw * 0.22);
    const boardH = Math.min(44, wallH * 0.24);
    const boardX = vx + vw * (narrow ? 0.22 : 0.14);
    const boardY = vy + wallH * 0.14;
    if (boardH >= 16) {
      g2d.save();
      g2d.fillStyle = 'rgba(214, 185, 148, 0.26)';
      roundRect(g2d, boardX, boardY, boardW, boardH, 4);
      g2d.fill();
      g2d.strokeStyle = 'rgba(155, 132, 104, 0.35)';
      g2d.lineWidth = 1.5;
      g2d.stroke();
      g2d.fillStyle = 'rgba(255, 255, 255, 0.45)';
      g2d.fillRect(boardX + 7, boardY + 6, boardW * 0.36, Math.max(6, boardH - 12));
      g2d.fillStyle = 'rgba(138, 184, 204, 0.35)';
      g2d.fillRect(boardX + boardW * 0.5, boardY + 8, boardW * 0.34, Math.max(5, boardH - 16));
      g2d.restore();
    }

    const picW = Math.min(62, vw * 0.15);
    const picH = Math.min(38, wallH * 0.2);
    const picX = vx + vw * 0.56;
    const picY = vy + wallH * 0.18;
    if (picH >= 14 && picX + picW < vx + vw - 115) {
      g2d.save();
      g2d.fillStyle = 'rgba(255, 255, 255, 0.42)';
      roundRect(g2d, picX, picY, picW, picH, 3);
      g2d.fill();
      g2d.strokeStyle = 'rgba(148, 174, 178, 0.36)';
      g2d.lineWidth = 1.5;
      g2d.stroke();
      g2d.fillStyle = 'rgba(143, 188, 152, 0.35)';
      g2d.beginPath();
      g2d.moveTo(picX + 4, picY + picH - 4);
      g2d.lineTo(picX + picW * 0.45, picY + picH * 0.45);
      g2d.lineTo(picX + picW - 4, picY + picH - 4);
      g2d.closePath();
      g2d.fill();
      g2d.restore();
    }

    // Soft window & light cone
    const winX = vx + vw * 0.76;
    const winW = Math.min(72, vw * 0.17);
    const winH = Math.max(24, wallH * 0.38);
    const winY = vy + wallH * 0.16;
    if (winX + winW < vx + vw - 6) {
      g2d.fillStyle = 'rgba(218, 241, 250, 0.65)';
      roundRect(g2d, winX, winY, winW, winH, 5);
      g2d.fill();
      g2d.strokeStyle = 'rgba(185, 208, 212, 0.55)';
      g2d.lineWidth = 2;
      g2d.stroke();
      g2d.beginPath();
      g2d.moveTo(winX + winW / 2, winY);
      g2d.lineTo(winX + winW / 2, winY + winH);
      g2d.moveTo(winX, winY + winH * 0.55);
      g2d.lineTo(winX + winW, winY + winH * 0.55);
      g2d.stroke();

      const sunAlpha = 0.11 + Math.sin(idleTime * 1.1) * 0.02;
      g2d.save();
      g2d.fillStyle = `rgba(255, 248, 214, ${sunAlpha})`;
      g2d.beginPath();
      g2d.moveTo(winX, winY + winH);
      g2d.lineTo(winX + winW, winY + winH);
      g2d.lineTo(winX + winW - 24, floorY);
      g2d.lineTo(winX - 42, floorY);
      g2d.closePath();
      g2d.fill();
      g2d.restore();
    }

    if (!reducedMotion) {
      g2d.fillStyle = 'rgba(255,255,255,0.6)';
      for (const m of dustMotes) {
        const mx = vx + ((m.x + idleTime * m.sp) % 1) * vw;
        const my = vy + m.y * wallH + Math.sin(idleTime * 1.4 + m.ph) * 3;
        g2d.beginPath();
        g2d.arc(mx, my, m.r, 0, Math.PI * 2);
        g2d.fill();
      }
    }

    // Baseboard (踢腳板)
    const sbH = Math.max(7, Math.min(11, wallH * 0.08));
    g2d.fillStyle = '#cfdbd9';
    g2d.fillRect(vx, floorY - sbH, vw, sbH);
    g2d.fillStyle = '#b4c4c2';
    g2d.fillRect(vx, floorY - sbH, vw, 1.5);

    // Wood floor
    const floorG = g2d.createLinearGradient(0, floorY, 0, vy + vh);
    floorG.addColorStop(0, '#e3c39d');
    floorG.addColorStop(1, '#cfa476');
    g2d.fillStyle = floorG;
    g2d.fillRect(vx, floorY, vw, vy + vh - floorY);

    g2d.strokeStyle = 'rgba(130, 86, 46, 0.16)';
    g2d.lineWidth = 1;
    for (let y = floorY + 10; y < vy + vh; y += 14) {
      g2d.beginPath();
      g2d.moveTo(vx, y);
      g2d.lineTo(vx + vw, y);
      g2d.stroke();
    }
    for (let x = vx + 30; x < vx + vw; x += 80) {
      g2d.beginPath();
      g2d.moveTo(x, floorY);
      g2d.lineTo(x - 16, vy + vh);
      g2d.stroke();
    }

    if (label) {
      g2d.save();
      g2d.font = '700 14px system-ui, sans-serif';
      const tw = g2d.measureText(label).width + 16;
      roundRect(g2d, vx + 8, vy + 6, tw, 24, 7);
      g2d.fillStyle = 'rgba(255,255,255,0.92)';
      g2d.fill();
      g2d.strokeStyle = '#d7e6e8';
      g2d.lineWidth = 1.5;
      g2d.stroke();
      g2d.fillStyle = '#1f555c';
      g2d.textBaseline = 'middle';
      g2d.fillText(label, vx + 16, vy + 18);
      g2d.restore();
    }
  }

  function drawBooks(lay, rg, count) {
    const whole = Math.floor(count);
    const frac = count - whole;
    const totalH = Math.max(10, lay.floorY - rg.ty);
    const bh = totalH / Math.max(1, count);
    const bw = Math.max(28, Math.min(46, lay.pxPerM * 0.24));
    const cx = Math.max(lay.vx + bw * 0.55 + 2, rg.tx + bw * 0.12);

    g2d.fillStyle = 'rgba(70,45,20,0.16)';
    g2d.beginPath();
    g2d.ellipse(cx, lay.floorY + 3, bw * 0.62, 4.5, 0, 0, Math.PI * 2);
    g2d.fill();

    const drawCount = frac > 0.01 ? whole + 1 : whole;
    for (let i = 0; i < drawCount; i++) {
      const h = (i === whole && frac > 0.01) ? bh * frac : bh;
      const y = lay.floorY - (i * bh) - h;
      const xOff = (i % 2 === 0 ? -1 : 1) * 1.2;
      const bx = cx - bw / 2 + xOff;
      const col = BOOK_COLORS[i % BOOK_COLORS.length];

      g2d.fillStyle = col;
      roundRect(g2d, bx, y, bw, Math.max(3, h - 1), 2.5);
      g2d.fill();
      g2d.fillStyle = 'rgba(255,255,255,0.85)';
      g2d.fillRect(bx + 4, y + 1.5, Math.max(6, bw - 8), Math.max(1.5, h - 4));
      g2d.fillStyle = col;
      g2d.fillRect(bx, y, 6, Math.max(3, h - 1));
      g2d.strokeStyle = 'rgba(0,0,0,0.16)';
      g2d.lineWidth = 1;
      roundRect(g2d, bx, y, bw, Math.max(3, h - 1), 2.5);
      g2d.stroke();
    }
  }

  function drawExtraBooksPickup(lay) {
    const bx = dragMode === 'books' ? dragPos.x - 20 : lay.vx + 8;
    const by = dragMode === 'books' ? dragPos.y - 20 : Math.max(lay.vy + 22, lay.floorY - 38 + Math.sin(idleTime * 4) * 2);
    g2d.save();
    for (let i = 0; i < 4; i++) {
      const y = by + (3 - i) * 8;
      g2d.fillStyle = BOOK_COLORS[(i + 2) % BOOK_COLORS.length];
      roundRect(g2d, bx, y, 38, 7.5, 2);
      g2d.fill();
      g2d.fillStyle = 'rgba(255,255,255,0.8)';
      g2d.fillRect(bx + 5, y + 1.5, 28, 3);
    }
    if (dragMode !== 'books') {
      g2d.font = '700 14px system-ui, sans-serif';
      g2d.fillStyle = '#1f555c';
      g2d.fillText('拖書', bx + 2, by - 7);
    }
    g2d.restore();
  }

  function drawRamp(lay, rg, showStartFlag) {
    g2d.save();
    g2d.fillStyle = 'rgba(60,35,15,0.13)';
    g2d.beginPath();
    g2d.moveTo(rg.tx, lay.floorY + 2);
    g2d.lineTo(rg.bx, lay.floorY + 2);
    g2d.lineTo(rg.bx + 5, lay.floorY + 6);
    g2d.lineTo(rg.tx + 6, lay.floorY + 6);
    g2d.closePath();
    g2d.fill();

    g2d.translate(rg.tx, rg.ty);
    g2d.rotate(rg.theta);
    const thick = Math.max(8, Math.min(11, lay.pxPerM * 0.055));
    const woodG = g2d.createLinearGradient(0, 0, 0, thick);
    woodG.addColorStop(0, '#e5b87c');
    woodG.addColorStop(0.55, '#cf9452');
    woodG.addColorStop(1, '#a96e32');
    g2d.fillStyle = woodG;
    roundRect(g2d, 0, 0, rg.lenPx, thick, 3);
    g2d.fill();
    g2d.strokeStyle = 'rgba(95,55,20,0.45)';
    g2d.lineWidth = 1.2;
    g2d.stroke();

    g2d.strokeStyle = 'rgba(255,240,210,0.35)';
    g2d.beginPath();
    g2d.moveTo(3, 2);
    g2d.lineTo(rg.lenPx - 3, 2);
    g2d.stroke();
    g2d.restore();

    if (showStartFlag) {
      const fx = Math.max(lay.vx + 6, rg.tx);
      const fy = rg.ty;
      const poleH = Math.min(28, Math.max(18, fy - lay.vy - 24));
      g2d.save();
      g2d.strokeStyle = '#5e7376';
      g2d.lineWidth = 2;
      g2d.beginPath();
      g2d.moveTo(fx, fy);
      g2d.lineTo(fx, fy - poleH);
      g2d.stroke();

      g2d.font = '700 14px system-ui, sans-serif';
      const tw = g2d.measureText('起點').width + 12;
      const boxW = Math.min(tw, lay.vx + lay.vw - fx - 4);
      const boxY = Math.max(lay.vy + 4, fy - poleH - 18);
      g2d.fillStyle = '#e0603a';
      roundRect(g2d, fx, boxY, boxW, 20, 4);
      g2d.fill();
      g2d.fillStyle = '#fff';
      g2d.textBaseline = 'middle';
      g2d.fillText('起點', fx + 5, boxY + 10);
      g2d.restore();
    }
  }

  function drawBucketGhost(lay) {
    const x = lay.bucketStartX;
    const y = lay.floorY - lay.bucketH;
    g2d.save();
    g2d.setLineDash([4, 3]);
    g2d.strokeStyle = 'rgba(47, 127, 193, 0.45)';
    g2d.lineWidth = 1.6;
    roundRect(g2d, x, y, lay.bucketW, lay.bucketH, 4);
    g2d.stroke();
    g2d.setLineDash([]);
    g2d.restore();
  }

  function drawBucket(lay, s) {
    const dx = s ? s.bucketX * lay.pxPerM : 0;
    const ang = s ? s.bucketAngle : 0;
    const w = lay.bucketW;
    const h = lay.bucketH;
    const pivotX = lay.bucketStartX + dx + w;
    const pivotY = lay.floorY;

    g2d.save();
    g2d.fillStyle = 'rgba(40,30,20,0.18)';
    g2d.beginPath();
    const shX = lay.bucketStartX + dx + w * 0.5 + (ang > 0.3 ? h * 0.35 : 0);
    const shRx = ang > 0.5 ? h * 0.52 : w * 0.52;
    g2d.ellipse(shX, lay.floorY + 3, shRx, 4.5, 0, 0, Math.PI * 2);
    g2d.fill();

    g2d.translate(pivotX, pivotY);
    g2d.rotate(ang);
    g2d.translate(-w, -h);

    const bg = g2d.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0, '#5aa9e6');
    bg.addColorStop(0.35, '#3b8bd0');
    bg.addColorStop(0.8, '#2368a8');
    bg.addColorStop(1, '#1a5084');
    g2d.fillStyle = bg;
    g2d.beginPath();
    g2d.moveTo(0, 5);
    g2d.lineTo(w, 5);
    g2d.lineTo(w * 0.88, h);
    g2d.lineTo(w * 0.12, h);
    g2d.closePath();
    g2d.fill();
    g2d.strokeStyle = '#174572';
    g2d.lineWidth = 1.4;
    g2d.stroke();

    g2d.fillStyle = 'rgba(255,255,255,0.28)';
    g2d.beginPath();
    g2d.moveTo(w * 0.16, 8);
    g2d.lineTo(w * 0.28, 8);
    g2d.lineTo(w * 0.32, h - 5);
    g2d.lineTo(w * 0.22, h - 5);
    g2d.closePath();
    g2d.fill();

    g2d.fillStyle = '#1c578e';
    g2d.beginPath();
    g2d.ellipse(w / 2, 5, w / 2, 5, 0, 0, Math.PI * 2);
    g2d.fill();
    g2d.strokeStyle = '#7fc2f4';
    g2d.lineWidth = 1.8;
    g2d.stroke();

    g2d.strokeStyle = '#cfd8dc';
    g2d.lineWidth = 2;
    g2d.beginPath();
    g2d.arc(w / 2, 8, w * 0.48, 0.15 * Math.PI, 0.85 * Math.PI);
    g2d.stroke();
    g2d.strokeStyle = '#1f555c';
    g2d.lineWidth = 3.5;
    g2d.beginPath();
    g2d.arc(w / 2, 8, w * 0.48, 0.42 * Math.PI, 0.58 * Math.PI);
    g2d.stroke();
    g2d.restore();
  }

  function drawBall(lay, rg, s) {
    const pos = getBallCenter(lay, rg, s);
    const r = lay.ballR;

    if (s && (s.stage === 'ramp' || s.stage === 'flat') && s.vBall > 0.35) {
      const len = Math.min(54, s.vBall * 16);
      const dirX = s.stage === 'ramp' ? -Math.cos(rg.theta) : -1;
      const dirY = s.stage === 'ramp' ? -Math.sin(rg.theta) : 0;
      const perpX = -dirY, perpY = dirX;
      g2d.save();
      g2d.strokeStyle = 'rgba(47, 127, 193, 0.78)';
      g2d.lineCap = 'round';
      for (const off of [-r * 0.55, 0, r * 0.55]) {
        const l = off === 0 ? len : len * 0.7;
        g2d.lineWidth = off === 0 ? 2.8 : 1.8;
        g2d.beginPath();
        g2d.moveTo(pos.x + perpX * off + dirX * (r + 3), pos.y + perpY * off + dirY * (r + 3));
        g2d.lineTo(pos.x + perpX * off + dirX * (r + 3 + l), pos.y + perpY * off + dirY * (r + 3 + l));
        g2d.stroke();
      }
      g2d.restore();
    }

    if (phase === 'action' && s && s.stage === 'idle' && dragMode !== 'ball') {
      const pulse = 1 + Math.sin(idleTime * 5) * 0.1;
      g2d.save();
      g2d.strokeStyle = 'rgba(47, 127, 193, 0.65)';
      g2d.lineWidth = 2.2;
      g2d.beginPath();
      g2d.arc(pos.x, pos.y, r * 1.32 * pulse, 0, Math.PI * 2);
      g2d.stroke();

      const nx = Math.sin(rg.theta), ny = -Math.cos(rg.theta);
      const tx = rg.tx + nx * r, ty = rg.ty + ny * r;
      g2d.setLineDash([4, 4]);
      g2d.strokeStyle = 'rgba(224, 96, 58, 0.7)';
      g2d.beginPath();
      g2d.arc(tx, ty, r * 1.12, 0, Math.PI * 2);
      g2d.stroke();
      g2d.restore();
    }

    g2d.save();
    g2d.fillStyle = 'rgba(30,25,20,0.2)';
    g2d.beginPath();
    g2d.ellipse(pos.x, Math.min(lay.floorY + 2, pos.y + r + 2), r * 0.85, 3, 0, 0, Math.PI * 2);
    g2d.fill();

    g2d.translate(pos.x, pos.y);
    const bg = g2d.createRadialGradient(-r * 0.32, -r * 0.35, r * 0.1, 0, 0, r);
    bg.addColorStop(0, '#8ad0ff');
    bg.addColorStop(0.45, '#2f7fc1');
    bg.addColorStop(1, '#144272');
    g2d.fillStyle = bg;
    g2d.beginPath();
    g2d.arc(0, 0, r, 0, Math.PI * 2);
    g2d.fill();

    g2d.rotate(s ? s.ballRot : 0);
    g2d.fillStyle = 'rgba(255,255,255,0.45)';
    g2d.beginPath();
    g2d.arc(r * 0.45, 0, r * 0.22, 0, Math.PI * 2);
    g2d.fill();
    g2d.beginPath();
    g2d.arc(-r * 0.45, 0, r * 0.16, 0, Math.PI * 2);
    g2d.fill();
    g2d.restore();

    return pos;
  }

  // Place flags consistently below the floor line (beside resting bucket position), never overlapping bucket
  function drawFlags(lay, flagList, s) {
    const floorStripH = Math.max(22, lay.vy + lay.vh - lay.floorY);
    const badgeH = Math.min(20, Math.max(16, floorStripH - 4));
    const badgeY = lay.floorY + Math.max(2, (floorStripH - badgeH) * 0.5);
    const curShift = s ? s.bucketX * lay.pxPerM : 0;

    for (const f of flagList) {
      const slidePx = f.slide * lay.pxPerM;
      const anchorX = lay.bucketStartX + slidePx + lay.bucketW * 0.5;
      const isRightOfCurBucket = anchorX >= lay.bucketStartX + curShift + lay.bucketW * 0.5;
      g2d.save();
      g2d.font = '700 14px system-ui, sans-serif';
      const tw = g2d.measureText(f.label).width + 12;
      const rawX = isRightOfCurBucket ? anchorX + 4 : anchorX - tw - 4;
      const fx = Math.max(lay.vx + 4, Math.min(lay.vx + lay.vw - tw - 4, rawX));

      g2d.strokeStyle = f.steep ? '#163f6b' : '#4a8ec2';
      g2d.lineWidth = 2;
      g2d.beginPath();
      g2d.moveTo(anchorX, lay.floorY);
      g2d.lineTo(anchorX, badgeY + badgeH * 0.5);
      g2d.stroke();

      g2d.fillStyle = f.steep ? '#1d568f' : '#69b0e8';
      roundRect(g2d, fx, badgeY, tw, badgeH, 4);
      g2d.fill();
      g2d.fillStyle = '#fff';
      g2d.textBaseline = 'middle';
      g2d.fillText(f.label, fx + 6, badgeY + badgeH * 0.5);
      g2d.restore();
    }
  }

  function drawEffects(lay, s, ballPos) {
    if (!s) return;
    const hitX = lay.bucketStartX;
    const hitY = lay.floorY - lay.ballR;

    if (s.flashT > 0) {
      const a = Math.min(1, s.flashT / 0.2);
      g2d.save();
      const fg = g2d.createRadialGradient(hitX, hitY, 2, hitX, hitY, s.steep ? 42 : 22);
      fg.addColorStop(0, `rgba(255, 250, 210, ${a * 0.9})`);
      fg.addColorStop(1, 'rgba(255, 220, 120, 0)');
      g2d.fillStyle = fg;
      g2d.beginPath();
      g2d.arc(hitX, hitY, s.steep ? 42 : 22, 0, Math.PI * 2);
      g2d.fill();
      g2d.restore();
    }

    for (const p of s.particles) {
      const a = 1 - p.life / p.maxLife;
      g2d.save();
      g2d.globalAlpha = a;
      g2d.fillStyle = p.col;
      g2d.beginPath();
      g2d.arc(hitX + p.x * lay.pxPerM, hitY + p.y * lay.pxPerM, p.r, 0, Math.PI * 2);
      g2d.fill();
      g2d.restore();
    }

    if (s.dots.length) {
      const bx = lay.bucketStartX + s.bucketX * lay.pxPerM + lay.bucketW * 0.5;
      const by = lay.floorY - lay.bucketH * 0.45;
      const mx = (ballPos.x + bx) * 0.5;
      const my = Math.min(ballPos.y, by) - 24;
      g2d.save();
      for (const d of s.dots) {
        if (d.p < 0 || d.p > 1) continue;
        const u = 1 - d.p;
        const x = u * u * ballPos.x + 2 * u * d.p * mx + d.p * d.p * bx;
        const y = u * u * ballPos.y + 2 * u * d.p * my + d.p * d.p * by;
        g2d.fillStyle = 'rgba(47, 127, 193, 0.35)';
        g2d.beginPath();
        g2d.arc(x, y, 6.5, 0, Math.PI * 2);
        g2d.fill();
        g2d.fillStyle = '#4cb3ff';
        g2d.beginPath();
        g2d.arc(x, y, 3.4, 0, Math.PI * 2);
        g2d.fill();
      }
      g2d.restore();
    }

    if (s.pop) {
      const u = s.pop.t / s.pop.dur;
      const sc = u < 0.2 ? 0.6 + (u / 0.2) * 0.55 : 1.15 - (u - 0.2) * 0.2;
      const alpha = u > 0.65 ? Math.max(0, 1 - (u - 0.65) / 0.35) : 1;
      g2d.save();
      g2d.globalAlpha = alpha;
      const popY = Math.max(lay.vy + 28, hitY - lay.bucketH * 0.8 - u * 14);
      g2d.translate(Math.min(lay.vx + lay.vw - 24, hitX + 6), popY);
      g2d.rotate(s.pop.big ? -0.14 : -0.05);
      g2d.scale(sc, sc);
      g2d.font = `900 ${s.pop.big ? 26 : 18}px system-ui, sans-serif`;
      g2d.textAlign = 'center';
      g2d.lineWidth = 4.5;
      g2d.strokeStyle = '#fff';
      g2d.strokeText(s.pop.text, 0, 0);
      g2d.fillStyle = s.pop.big ? '#e0603a' : '#2f7fc1';
      g2d.fillText(s.pop.text, 0, 0);
      g2d.restore();
    }
  }

  function drawEnergyBar(lay, val, compact) {
    const bw = compact ? 104 : 142;
    const bh = compact ? 34 : 42;
    const x = lay.vx + lay.vw - bw - 8;
    const y = lay.vy + 6;
    g2d.save();
    roundRect(g2d, x, y, bw, bh, 8);
    g2d.fillStyle = 'rgba(255,255,255,0.92)';
    g2d.fill();
    g2d.strokeStyle = '#d7e6e8';
    g2d.lineWidth = 1.5;
    g2d.stroke();

    g2d.fillStyle = '#2f7fc1';
    g2d.font = '700 14px system-ui, sans-serif';
    g2d.textBaseline = 'top';
    g2d.fillText(compact ? '⚡ 能量' : '⚡ 運動的能量', x + 7, y + 3);

    const barX = x + 7;
    const barY = y + (compact ? 20 : 24);
    const barW = bw - 14;
    const barH = compact ? 8 : 9;
    roundRect(g2d, barX, barY, barW, barH, 4);
    g2d.fillStyle = '#e3eef5';
    g2d.fill();

    const fillW = Math.max(0, Math.min(1, val)) * barW;
    if (fillW > 2) {
      const eg = g2d.createLinearGradient(barX, 0, barX + barW, 0);
      eg.addColorStop(0, '#58a8e8');
      eg.addColorStop(1, '#2f7fc1');
      roundRect(g2d, barX, barY, fillW, barH, 4);
      g2d.fillStyle = eg;
      g2d.fill();
    }
    g2d.restore();
  }

  function renderLane(lay, books, s, opts) {
    g2d.save();
    g2d.beginPath();
    g2d.rect(lay.vx, lay.vy, lay.vw, lay.vh);
    g2d.clip();

    if (s && s.shakeT > 0 && !reducedMotion) {
      const mag = s.shakeAmp * (s.shakeT / 0.32);
      g2d.translate((Math.random() * 2 - 1) * mag, (Math.random() * 2 - 1) * mag * 0.6);
    }

    drawBackground(lay, opts.label);
    const rg = getRampGeom(lay, books);

    if (opts.ghost) g2d.globalAlpha = 0.72;
    drawBucketGhost(lay);
    drawBooks(lay, rg, books);
    drawRamp(lay, rg, opts.showStartFlag);
    drawFlags(lay, opts.flags || [], s);
    drawBucket(lay, s);
    const ballPos = drawBall(lay, rg, s);
    drawEffects(lay, s, ballPos);
    if (opts.showPickup) drawExtraBooksPickup(lay);
    g2d.globalAlpha = 1;

    drawEnergyBar(lay, s ? Math.max(s.energyBall, s.energyBucket * 0.85) : 0, opts.compact);
    g2d.restore();
  }

  function render() {
    g2d.clearRect(0, 0, cssW, cssH);
    if (step === 3) {
      const h1 = Math.floor(cssH / 2);
      const lay1 = getLayout(0, 0, cssW, h1);
      const lay2 = getLayout(0, h1, cssW, cssH - h1);
      const gFlags = flags.filter(f => !f.steep);
      const sFlags = flags.filter(f => f.steep);
      renderLane(lay1, 2, cmpGentle, {
        label: '平緩的斜坡',
        showStartFlag: true,
        ghost: true,
        compact: true,
        flags: gFlags.length ? gFlags : [{ label: '平緩', steep: false, slide: cmpGentle.targetSlide, tipped: false }]
      });
      renderLane(lay2, 6, cmpSteep, {
        label: '陡的斜坡',
        showStartFlag: true,
        ghost: false,
        compact: true,
        flags: sFlags.length ? sFlags : [{ label: '陡', steep: true, slide: cmpSteep.targetSlide, tipped: true }]
      });
      g2d.strokeStyle = '#1f555c';
      g2d.lineWidth = 2;
      g2d.beginPath();
      g2d.moveTo(0, h1);
      g2d.lineTo(cssW, h1);
      g2d.stroke();
    } else {
      const lay = getLayout(0, 0, cssW, cssH);
      renderLane(lay, bookCount, sim, {
        label: '',
        showStartFlag: true,
        showPickup: step === 2 && phase === 'setup',
        flags
      });
    }
  }

  function recordFlag(isSteep, slide, tipped) {
    const label = isSteep ? '陡' : '平緩';
    flags = flags.filter(f => f.steep !== isSteep);
    flags.push({ label, steep: isSteep, slide: Number(slide.toFixed(3)), tipped });
  }

  function startRun(isSlow) {
    slowMo = !!isSlow;
    if (step === 3) {
      cmpGentle = createSim(false);
      cmpSteep = createSim(true);
      cmpGentle.stage = 'ramp';
      cmpSteep.stage = 'ramp';
      phase = 'compare';
      updateUI();
      return;
    }
    if (step === 2 && !steep) {
      steep = true;
      bookCount = 6;
      bookAnim = null;
    }
    sim = createSim(steep);
    sim.stage = 'ramp';
    phase = 'running';
    updateUI();
  }

  function animateBooksTo(targetSteep, onDone) {
    steep = targetSteep;
    const from = bookCount;
    const to = targetSteep ? 6 : 2;
    if (Math.abs(from - to) < 0.01) {
      bookCount = to;
      if (onDone) onDone();
      return;
    }
    bookAnim = { from, to, t: 0, dur: 0.65, lastSound: Math.floor(from), onDone };
  }

  function setStep(n) {
    step = Math.max(1, Math.min(3, Number(n) || 1));
    slowMo = false;
    dragMode = null;
    bookAnim = null;
    if (step === 1) {
      steep = false;
      bookCount = 2;
      sim = createSim(false);
      phase = guesses[1] ? 'action' : 'guess';
    } else if (step === 2) {
      if (!steep) {
        bookCount = 2;
        sim = createSim(false);
        phase = 'setup';
      } else {
        bookCount = 6;
        sim = createSim(true);
        phase = guesses[2] ? 'action' : 'guess';
      }
    } else {
      cmpGentle = createSim(false);
      cmpSteep = createSim(true);
      cmpGentle.stage = 'ramp';
      cmpSteep.stage = 'ramp';
      phase = 'compare';
    }
    updateUI();
  }

  function updateUI() {
    stepBtns.forEach(b => {
      b.setAttribute('aria-current', Number(b.dataset.step) === step ? 'step' : 'false');
    });
    muteBtn.textContent = ctx.audio && ctx.audio.enabled ? '🔊' : '🔇';

    subEl.classList.add('hidden');
    bookEl.classList.add('hidden');
    guessEl.classList.add('hidden');
    steepBtn.classList.add('hidden');
    demoBtn.classList.add('hidden');
    slowBtn.classList.add('hidden');
    retryBtn.classList.add('hidden');

    guessBtns.forEach(b => {
      const picked = guesses[step] === b.dataset.opt;
      b.classList.toggle('picked', picked);
    });

    if (step === 1) {
      if (phase === 'guess') {
        titleEl.textContent = '球從平緩的斜坡滾下來，水桶會怎樣？';
        guessEl.classList.remove('hidden');
      } else if (phase === 'action') {
        titleEl.textContent = '把球拖到「起點」放手，看看水桶會怎樣！';
        demoBtn.classList.remove('hidden');
      } else if (phase === 'running') {
        titleEl.textContent = slowMo ? '慢動作觀察中⋯⋯' : '球滾下來了！注意看水桶！';
      } else if (phase === 'result') {
        const right = guesses[1] === 'push';
        titleEl.textContent = right ? '你猜對了！' : '看看實際發生的事！';
        subEl.textContent = '平緩的斜坡，球滾得比較慢，水桶只被推一點點。';
        subEl.classList.remove('hidden');
        slowBtn.classList.remove('hidden');
        retryBtn.classList.remove('hidden');
      }
    } else if (step === 2) {
      if (phase === 'setup') {
        titleEl.textContent = '先把斜坡變陡吧！';
        subEl.textContent = '按「把斜坡變陡」，或把書拖到書堆上。';
        subEl.classList.remove('hidden');
        steepBtn.classList.remove('hidden');
      } else if (phase === 'guess') {
        titleEl.textContent = '斜坡變陡了，水桶會怎樣？';
        guessEl.classList.remove('hidden');
      } else if (phase === 'action') {
        titleEl.textContent = '把球拖到「起點」放手，看看這次的改變！';
        demoBtn.classList.remove('hidden');
      } else if (phase === 'running') {
        titleEl.textContent = slowMo ? '慢動作觀察中⋯⋯' : '球衝下來了！';
      } else if (phase === 'result') {
        const right = guesses[2] === 'tip';
        titleEl.textContent = right ? '你猜對了！' : '哇，跟你想的不一樣喔！';
        subEl.textContent = '陡的斜坡，球滾得比較快，把水桶撞倒了！';
        subEl.classList.remove('hidden');
        bookEl.textContent = '課本說：「當球移動得愈快時，球的運動能量就愈大。」';
        bookEl.classList.remove('hidden');
        slowBtn.classList.remove('hidden');
        retryBtn.classList.remove('hidden');
      }
    } else {
      titleEl.textContent = '斜坡一樣長，比較陡的那次球比較快，撞出來的改變比較大。';
      bookEl.textContent = '課本說：「當球移動得愈快時，球的運動能量就愈大。」';
      bookEl.classList.remove('hidden');
      slowBtn.classList.remove('hidden');
    }

    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    cssW = Math.max(280, Math.floor(rect.width));
    const wide = cssW >= 560;
    lab.classList.toggle('wide', wide);
    const ratio = wide ? 2 : 1.4;
    cssH = Math.max(240, Math.min(520, Math.round(cssW / ratio)));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = cssH + 'px';
    g2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    render();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement);

  function toLocal(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  canvas.addEventListener('pointerdown', e => {
    if (step === 3) return;
    const p = toLocal(e);
    const lay = getLayout(0, 0, cssW, cssH);
    const rg = getRampGeom(lay, bookCount);

    if (step === 2 && phase === 'setup') {
      if (p.x >= lay.vx && p.x <= lay.vx + 72 && p.y >= lay.floorY - 65 && p.y <= lay.floorY + 10) {
        dragMode = 'books';
        dragPos = p;
        activePointer = e.pointerId;
        canvas.setPointerCapture(e.pointerId);
      }
      return;
    }

    if (phase === 'action' || phase === 'result') {
      const bp = getBallCenter(lay, rg, sim);
      const dist = Math.hypot(p.x - bp.x, p.y - bp.y);
      if (dist <= lay.ballR * 2.4) {
        if (phase === 'result') {
          sim = createSim(steep);
          phase = 'action';
          updateUI();
        }
        dragMode = 'ball';
        dragPos = p;
        activePointer = e.pointerId;
        canvas.setPointerCapture(e.pointerId);
      }
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', e => {
    if (!dragMode || e.pointerId !== activePointer) return;
    dragPos = toLocal(e);
  }, { signal: ctx.signal });

  function endDrag(e) {
    if (!dragMode || e.pointerId !== activePointer) return;
    const p = toLocal(e);
    const lay = getLayout(0, 0, cssW, cssH);
    const rg = getRampGeom(lay, bookCount);

    if (dragMode === 'books') {
      const dist = Math.hypot(p.x - rg.tx, p.y - lay.floorY);
      dragMode = null;
      activePointer = null;
      if (dist < 110) {
        animateBooksTo(true, () => {
          sim = createSim(true);
          phase = guesses[2] ? 'action' : 'guess';
          updateUI();
        });
      }
      return;
    }

    if (dragMode === 'ball') {
      const distTop = Math.hypot(p.x - rg.tx, p.y - rg.ty);
      dragMode = null;
      activePointer = null;
      if (distTop < Math.max(64, lay.ballR * 4.5)) {
        startRun(false);
      }
    }
  }

  canvas.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  canvas.addEventListener('keydown', e => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (step === 3) {
        startRun(true);
      } else if (phase === 'action' || phase === 'result') {
        startRun(false);
      }
    } else if (e.key === 's' || e.key === 'S') {
      e.preventDefault();
      if (step === 2 && phase === 'setup') {
        animateBooksTo(true, () => {
          sim = createSim(true);
          phase = guesses[2] ? 'action' : 'guess';
          updateUI();
        });
      } else if (step !== 3 && phase !== 'running') {
        animateBooksTo(!steep, () => {
          sim = createSim(steep);
          updateUI();
        });
      }
    }
  }, { signal: ctx.signal });

  stepBtns.forEach(b => b.addEventListener('click', () => setStep(Number(b.dataset.step)), { signal: ctx.signal }));
  prevBtn.addEventListener('click', () => setStep(step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(step + 1), { signal: ctx.signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateUI();
    }
  }, { signal: ctx.signal });

  guessBtns.forEach(b => b.addEventListener('click', () => {
    guesses[step] = b.dataset.opt;
    phase = 'action';
    sim = createSim(steep);
    updateUI();
  }, { signal: ctx.signal }));

  steepBtn.addEventListener('click', () => {
    if (bookAnim) return;
    animateBooksTo(true, () => {
      sim = createSim(true);
      phase = guesses[2] ? 'action' : 'guess';
      updateUI();
    });
  }, { signal: ctx.signal });

  demoBtn.addEventListener('click', () => startRun(false), { signal: ctx.signal });
  slowBtn.addEventListener('click', () => startRun(true), { signal: ctx.signal });
  retryBtn.addEventListener('click', () => {
    slowMo = false;
    sim = createSim(steep);
    phase = 'action';
    updateUI();
  }, { signal: ctx.signal });

  function setupPoster() {
    step = 2;
    steep = true;
    bookCount = 6;
    phase = 'running';
    sim = createSim(true);
    sim.stage = 'after';
    sim.s = RAMP_L;
    sim.xFlat = FLAT_GAP - R_BALL + 0.02;
    sim.ballSpeedAtBottom = Number(sim.vBottom.toFixed(2));
    sim.bucketX = 0.14;
    sim.bucketAngle = 0.65;
    sim.bucketTipped = true;
    sim.energyBall = 0.88;
    sim.energyBucket = 0.85;
    sim.flashT = 0.14;
    sim.pop = { text: '匡！', t: 0.16, dur: 0.85, big: true };
    sim.dots = [{ p: 0.15, speed: 0 }, { p: 0.35, speed: 0 }, { p: 0.55, speed: 0 }, { p: 0.75, speed: 0 }];
    sim.particles = [
      { x: 0.04, y: -0.06, vx: 0, vy: 0, r: 4, life: 0.1, maxLife: 0.6, col: '#2f7fc1' },
      { x: -0.03, y: -0.09, vx: 0, vy: 0, r: 3.5, life: 0.1, maxLife: 0.6, col: '#f2a28a' },
      { x: 0.08, y: -0.12, vx: 0, vy: 0, r: 3, life: 0.1, maxLife: 0.6, col: '#d8c3a5' }
    ];
    flags = [{ label: '平緩', steep: false, slide: 0.117, tipped: false }];
    updateUI();
    render();
  }

  ctx.onTick(rawDt => {
    const dt = Math.min(0.05, (rawDt || 16.67) / 1000);
    if (ctx.shot === 'poster') return;
    idleTime += dt;

    if (bookAnim) {
      bookAnim.t += dt;
      const u = Math.min(1, bookAnim.t / bookAnim.dur);
      const ease = 1 - Math.pow(1 - u, 3);
      bookCount = bookAnim.from + (bookAnim.to - bookAnim.from) * ease;
      const curWhole = Math.floor(bookCount);
      if (curWhole > bookAnim.lastSound) {
        bookAnim.lastSound = curWhole;
        playTone('book', false);
      }
      if (u >= 1) {
        bookCount = bookAnim.to;
        const cb = bookAnim.onDone;
        bookAnim = null;
        if (cb) cb();
      }
    }

    const simDt = slowMo ? dt * 0.25 : dt;
    if (step === 3) {
      stepSim(cmpGentle, simDt, false);
      stepSim(cmpSteep, simDt, true);
    } else if (sim && phase === 'running') {
      stepSim(sim, simDt, true);
      if (sim.done) {
        recordFlag(sim.steep, sim.bucketX, sim.bucketTipped);
        phase = 'result';
        updateUI();
      }
    }
    render();
  });

  function reset() {
    flags = [];
    guesses = { 1: null, 2: null };
    steep = false;
    bookCount = 2;
    bookAnim = null;
    slowMo = false;
    setStep(1);
  }

  function destroy() {
    ro.disconnect();
  }

  (window.__labs ||= {}).ramp = {
    setStep,
    setParam(key, val) {
      if (key === 'steep') {
        steep = !!val;
        bookCount = steep ? 6 : 2;
        bookAnim = null;
        sim = createSim(steep);
        if (step === 2 && phase === 'setup' && steep) phase = guesses[2] ? 'action' : 'guess';
        updateUI();
        render();
      } else if (key === 'slowMo') {
        slowMo = !!val;
      }
    },
    run() {
      if (step === 3) startRun(true);
      else startRun(false);
    },
    state() {
      const active = step === 3 ? cmpSteep : sim;
      return {
        step,
        phase,
        steep: step === 3 ? true : steep,
        ballSpeedAtBottom: active ? active.ballSpeedAtBottom : 0,
        bucketSlide: active ? Number(active.bucketX.toFixed(3)) : 0,
        bucketTipped: active ? !!active.bucketTipped : false,
        flags: flags.map(f => ({ ...f }))
      };
    }
  };

  sim = createSim(false);
  resize();
  if (ctx.shot === 'poster') {
    setupPoster();
  } else {
    setStep(1);
  }

  return { reset, destroy };
}
