export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;max-width:800px;margin:0 auto;box-sizing:border-box;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1 1 auto;min-width:0}.ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;padding:6px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{flex:0 0 auto;width:44px;height:44px;padding:0;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border-radius:14px;overflow:hidden;border:1px solid var(--border);background:#e6f5f7;margin-bottom:12px}.lab-canvas{display:block;width:100%;height:300px;touch-action:none;outline:none}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--primary)}.lab-bottom{display:flex;align-items:stretch;gap:12px}.lab-msg-card{flex:1.35 1 0;background:var(--card);border:1px solid var(--border);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-ctrl-card{flex:1 1 0;background:var(--card);border:1px solid var(--border);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-q{margin:0;font-size:24px;font-weight:700;line-height:1.35;color:var(--text)}.lab-res{margin:0;font-size:22px;font-weight:600;line-height:1.4;color:var(--primary)}.lab-quote{margin:0;padding:8px 12px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;font-size:18px;line-height:1.45;color:var(--text)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 110px;min-height:52px;padding:8px 12px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}.lab-ops{display:flex;flex-direction:column;gap:8px}.ck-ui-op,.ck-ui-sec{width:100%;min-height:52px;padding:8px 14px;white-space:nowrap}.ck-ui-nav{margin-top:auto;display:flex;gap:8px;padding-top:6px}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-height:52px;padding:8px 10px;white-space:nowrap}.is-hidden{display:none !important}@media (max-width:559px){.lab{padding:10px}.lab-bottom{flex-direction:column}.ck-ui-tab{font-size:12px;padding:4px 6px;min-height:40px}.lab-q{font-size:22px}.lab-res{font-size:20px}.lab-quote{font-size:16px}.lab-ops{flex-direction:row;flex-wrap:wrap}.ck-ui-op,.ck-ui-sec{flex:1 1 120px}}@media (max-width:520px){.ck-ui-tab{font-size:12px;padding:4px 4px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 等一等</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 朝紅球推</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 朝上面推</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"靜音\" title=\"聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"撞球桌互動場景，白球、紅球、黃球與球桿\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg-card\"><p class=\"lab-q\" data-el=\"question\"></p><div class=\"lab-choices\" data-el=\"choices\"></div><p class=\"lab-res is-hidden\" data-el=\"result\"></p><p class=\"lab-quote is-hidden\" data-el=\"quote\"></p></div><div class=\"lab-ctrl-card\"><div class=\"lab-ops\" data-el=\"ops\"><button type=\"button\" class=\"ck-ui-op is-hidden\" data-act=\"wait3\">⏱️ 等 3 秒</button><button type=\"button\" class=\"ck-ui-op is-hidden\" data-act=\"push\">🥢 推！</button></div><button type=\"button\" class=\"ck-ui-sec is-hidden\" data-act=\"retry\">↻ 再試一次</button><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const signal = ctx.signal;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = root.querySelector('.lab-canvas');
  const stage = root.querySelector('.lab-stage');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-act="mute"]');
  const qEl = root.querySelector('[data-el="question"]');
  const choicesEl = root.querySelector('[data-el="choices"]');
  const resEl = root.querySelector('[data-el="result"]');
  const quoteEl = root.querySelector('[data-el="quote"]');
  const waitBtn = root.querySelector('[data-act="wait3"]');
  const pushBtn = root.querySelector('[data-act="push"]');
  const retryBtn = root.querySelector('[data-act="retry"]');
  const prevBtn = root.querySelector('[data-act="prev"]');
  const nextBtn = root.querySelector('[data-act="next"]');
  const g = canvas.getContext('2d');

  const STEPS = {
    1: {
      q: '白球會自己動起來嗎？',
      choices: [
        { id: 'yes', icon: '🏃', label: '會' },
        { id: 'no', icon: '🛑', label: '不會' }
      ],
      correct: 'no',
      quote: '「一個沒有在動的物體會保持靜止，直到它被推或被拉。」'
    },
    2: {
      q: '白球朝紅球推去，紅球會動嗎？',
      choices: [
        { id: 'yes', icon: '🔴', label: '會動' },
        { id: 'no', icon: '🛑', label: '不會動' }
      ],
      correct: 'yes',
      quote: '「白球撞到了彩色球。現在球動了起來。球互相推擠。」'
    },
    3: {
      q: '白球滾過來時，朝上面推一下！',
      choices: [],
      correct: null,
      quote: '「推和拉可以改變移動中物體的方向。」'
    }
  };

  let W = 640, H = 300, dpr = 1;
  let table = { x: 40, y: 36, w: 560, h: 228, r: 24, border: 18 };
  let ballR = 28;
  let t = 0;

  let state = {
    step: 1,
    phase: 'guess', // guess | ready | running | done
    guess: null,
    cue: { x: 0, y: 0, vx: 0, vy: 0 },
    red: { x: 0, y: 0, vx: 0, vy: 0 },
    yel: { x: 0, y: 0, vx: 0, vy: 0 },
    bumped: false,
    turned: false,
    done: false,
    waitTimer: 0,
    waitCount: 0,
    stickPull: 0,
    stickDragging: false,
    stickShot: 0,
    bottomStickY: 0,
    bottomStickActive: false,
    bottomStickAnim: 0,
    shake: 0,
    trailOld: [],
    trailNew: [],
    marks: [],
    particles: [],
    pops: []
  };

  function beep(freq, dur, vol = 0.08, type = 'sine') {
    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled) return;
    try {
      if (ac.state === 'suspended') ac.resume();
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ac.currentTime);
      gain.gain.setValueAtTime(Math.max(0.001, vol), ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + dur + 0.02);
    } catch {}
  }

  function addPop(x, y, text, color = '#1f555c') {
    if (reduced) return;
    state.pops.push({ x, y, text, color, life: 1, max: 1 });
  }

  function addSparks(x, y, color = '#ffd166', n = 10) {
    if (reduced) return;
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
      const spd = 1.4 + Math.random() * 2.8;
      state.particles.push({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        r: 3 + Math.random() * 4, color, life: 1
      });
    }
  }

  function layout() {
    const rect = stage.getBoundingClientRect();
    W = Math.max(280, Math.min(800, rect.width || 640));
    const ratio = W < 440 ? 0.66 : 0.46;
    H = Math.max(240, Math.min(520, Math.round(W * ratio)));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.style.height = H + 'px';
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    const bdr = W < 440 ? 14 : 18;
    const padX = W < 440 ? 14 : 26;
    const padY = W < 440 ? 22 : 24;
    table = {
      x: padX,
      y: padY,
      w: W - padX * 2,
      h: H - padY * 2,
      r: W < 440 ? 18 : 26,
      border: bdr
    };
    const innerH = table.h - bdr * 2;
    ballR = Math.max(28, Math.min(34, Math.floor(innerH * 0.19)));
    if (ballR * 2.2 > innerH) ballR = Math.max(22, Math.floor(innerH * 0.34));
    placeBallsForStep(state.step, true);
  }

  function innerBounds() {
    return {
      left: table.x + table.border + ballR,
      right: table.x + table.w - table.border - ballR,
      top: table.y + table.border + ballR,
      bottom: table.y + table.h - table.border - ballR
    };
  }

  function placeBallsForStep(step, keepMoving = false) {
    if (keepMoving && (state.phase === 'running' || state.phase === 'done')) return;
    const cy = table.y + table.h * 0.5;
    const ix = table.x + table.border;
    const iw = table.w - table.border * 2;
    if (step === 1) {
      state.cue = { x: ix + iw * 0.36, y: cy, vx: 0, vy: 0 };
      state.red = { x: ix + iw * 0.68, y: cy - ballR * 0.55, vx: 0, vy: 0 };
      state.yel = { x: ix + iw * 0.74, y: cy + ballR * 1.15, vx: 0, vy: 0 };
    } else if (step === 2) {
      state.cue = { x: ix + iw * 0.28, y: cy, vx: 0, vy: 0 };
      state.red = { x: ix + iw * 0.64, y: cy, vx: 0, vy: 0 };
      state.yel = { x: ix + iw * 0.80, y: cy - ballR * 1.4, vx: 0, vy: 0 };
    } else {
      state.cue = { x: ix + ballR * 1.2, y: cy + ballR * 0.25, vx: 0, vy: 0 };
      state.red = { x: ix + iw * 0.84, y: cy - ballR * 1.35, vx: 0, vy: 0 };
      state.yel = { x: ix + iw * 0.82, y: cy + ballR * 1.45, vx: 0, vy: 0 };
    }
    state.bottomStickY = table.y + table.h + 38;
  }

  function updateUI() {
    const info = STEPS[state.step];
    tabs.forEach(btn => {
      const s = Number(btn.dataset.step);
      const act = s === state.step;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;
    muteBtn.textContent = ctx.audio && ctx.audio.enabled ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', ctx.audio && ctx.audio.enabled ? '靜音' : '開啟聲音');

    qEl.textContent = info.q;
    choicesEl.innerHTML = '';
    if (info.choices.length > 0) {
      choicesEl.classList.remove('is-hidden');
      info.choices.forEach(ch => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice';
        if (state.guess === ch.id) b.classList.add('is-selected');
        b.textContent = `${ch.icon} ${ch.label}`;
        b.disabled = state.phase === 'running';
        b.addEventListener('click', () => {
          state.guess = ch.id;
          if (state.phase === 'guess') state.phase = 'ready';
          beep(ch.id === info.correct ? 560 : 380, 0.09, 0.06);
          updateUI();
        }, { signal });
        choicesEl.appendChild(b);
      });
    } else {
      choicesEl.classList.add('is-hidden');
    }

    const canAct = state.step === 3 || state.guess !== null;
    waitBtn.classList.toggle('is-hidden', !(state.step === 1 && canAct));
    pushBtn.classList.toggle('is-hidden', !((state.step === 2 || state.step === 3) && canAct));
    waitBtn.disabled = state.phase === 'running' || state.phase === 'done';
    pushBtn.disabled = (state.step === 2 && (state.phase === 'running' || state.phase === 'done'));
    retryBtn.classList.toggle('is-hidden', state.phase !== 'done' && !(state.step === 3 && state.phase === 'running'));

    if (state.phase === 'done') {
      resEl.classList.remove('is-hidden');
      quoteEl.classList.remove('is-hidden');
      quoteEl.textContent = `課本說：${info.quote}`;
      if (state.step === 1) {
        const ok = state.guess === 'no';
        resEl.textContent = (ok ? '答對了！' : '看看發生了什麼：') + '白球沒人推，就一直不動（靜止）。';
      } else if (state.step === 2) {
        const ok = state.guess === 'yes';
        resEl.textContent = (ok ? '答對了！' : '看看發生了什麼：') + '白球撞到紅球，把紅球推動了！';
      } else {
        resEl.textContent = '推一下，東西會動、會停、會換方向。';
      }
    } else {
      resEl.classList.add('is-hidden');
      quoteEl.classList.add('is-hidden');
    }
  }

  function setStep(n) {
    const s = Math.max(1, Math.min(3, Math.round(Number(n) || 1)));
    state.step = s;
    state.guess = null;
    state.bumped = false;
    state.turned = false;
    state.done = false;
    state.waitTimer = 0;
    state.waitCount = 0;
    state.stickPull = 0;
    state.stickDragging = false;
    state.stickShot = 0;
    state.bottomStickActive = false;
    state.bottomStickAnim = 0;
    state.trailOld = [];
    state.trailNew = [];
    state.particles = [];
    state.pops = [];
    state.phase = s === 3 ? 'ready' : 'guess';
    placeBallsForStep(s, false);
    if (s === 3) {
      startStep3Roll();
    }
    updateUI();
  }

  function startStep3Roll() {
    const b = innerBounds();
    const cy = table.y + table.h * 0.52;
    state.cue = { x: b.left + 8, y: cy, vx: Math.max(2.6, (b.right - b.left) * 0.0072), vy: 0 };
    state.trailOld = [];
    state.trailNew = [];
    state.turned = false;
    state.done = false;
    state.phase = 'running';
  }

  function triggerWait() {
    if (state.step !== 1 || !state.guess || state.phase === 'running' || state.phase === 'done') return;
    state.phase = 'running';
    state.waitTimer = 0;
    state.waitCount = 1;
    beep(420, 0.08, 0.05);
    addPop(state.cue.x, state.cue.y - ballR - 18, '1', '#1f555c');
    updateUI();
  }

  function triggerPush(power = 1) {
    if (state.step === 2) {
      if (!state.guess || state.phase === 'running' || state.phase === 'done') return;
      state.phase = 'running';
      state.stickShot = 1;
      // Anchor the stick where the shot was taken so it does not follow the ball.
      state.stickTipX = state.cue.x - ballR - 10;
      const dist = state.red.x - state.cue.x;
      const speed = Math.max(5.8, Math.min(9.5, (dist / 28) * (0.9 + 0.25 * power)));
      state.cue.vx = speed;
      state.cue.vy = 0;
      beep(240, 0.08, 0.11, 'triangle');
      addPop(state.cue.x - ballR * 0.6, state.cue.y - ballR - 12, '叩！', '#f2a28a');
      addSparks(state.cue.x - ballR, state.cue.y, '#ffd166', 6);
      updateUI();
    } else if (state.step === 3) {
      if (state.phase === 'done') {
        startStep3Roll();
        updateUI();
        return;
      }
      if (!state.turned) {
        state.turned = true;
        state.bottomStickActive = true;
        state.bottomStickAnim = 1;
        // Remember the contact point so the stick visibly strikes the ball there.
        state.hitX = state.cue.x;
        state.hitY = state.cue.y;
        state.cue.vy = -Math.max(4.6, Math.abs(state.cue.vx) * 1.15);
        state.cue.vx *= 0.25;
        state.trailNew = [{ x: state.cue.x, y: state.cue.y }];
        beep(320, 0.09, 0.11, 'triangle');
        addPop(state.cue.x, state.cue.y + ballR + 18, '推！', '#f2a28a');
        addSparks(state.cue.x, state.cue.y + ballR, '#ffd166', 8);
        state.marks.push({ x: state.cue.x, y: state.cue.y, label: '轉向' });
        if (state.marks.length > 6) state.marks.shift();
      }
    }
  }

  function run() {
    if (state.step === 1) {
      if (!state.guess) state.guess = 'no';
      triggerWait();
    } else if (state.step === 2) {
      if (!state.guess) state.guess = 'yes';
      triggerPush(1);
    } else {
      if (state.phase === 'running' && !state.turned) {
        triggerPush(1);
      } else {
        startStep3Roll();
        updateUI();
      }
    }
  }

  function retry() {
    if (state.step === 1) {
      state.phase = 'ready';
      state.waitTimer = 0;
      state.waitCount = 0;
      state.done = false;
      placeBallsForStep(1, false);
    } else if (state.step === 2) {
      state.phase = 'ready';
      state.bumped = false;
      state.done = false;
      state.stickPull = 0;
      state.stickShot = 0;
      placeBallsForStep(2, false);
    } else {
      startStep3Roll();
    }
    updateUI();
  }

  function reset() {
    state.marks = [];
    setStep(1);
  }

  function destroy() {
    state.particles = [];
    state.pops = [];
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

  function drawBall(b, c1, c2, c3, stripe) {
    const r = ballR;
    g.save();
    g.fillStyle = 'rgba(0,0,0,0.22)';
    g.beginPath();
    g.ellipse(b.x + 3, b.y + r * 0.62, r * 0.92, r * 0.42, 0, 0, Math.PI * 2);
    g.fill();

    const grad = g.createRadialGradient(b.x - r * 0.34, b.y - r * 0.36, r * 0.12, b.x, b.y, r);
    grad.addColorStop(0, c1);
    grad.addColorStop(0.55, c2);
    grad.addColorStop(1, c3);
    g.fillStyle = grad;
    g.beginPath();
    g.arc(b.x, b.y, r, 0, Math.PI * 2);
    g.fill();

    if (stripe) {
      g.save();
      g.beginPath();
      g.arc(b.x, b.y, r, 0, Math.PI * 2);
      g.clip();
      g.fillStyle = 'rgba(255,255,255,0.28)';
      g.fillRect(b.x - r, b.y - r * 0.25, r * 2, r * 0.5);
      g.restore();
    }

    g.fillStyle = 'rgba(255,255,255,0.72)';
    g.beginPath();
    g.ellipse(b.x - r * 0.32, b.y - r * 0.36, r * 0.26, r * 0.16, -0.5, 0, Math.PI * 2);
    g.fill();

    g.strokeStyle = 'rgba(0,0,0,0.12)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.arc(b.x, b.y, r, 0, Math.PI * 2);
    g.stroke();
    g.restore();
  }

  function drawSpeedLines(b) {
    const spd = Math.hypot(b.vx, b.vy);
    if (spd < 1.2) return;
    const len = Math.min(48, spd * 5.2);
    const nx = b.vx / spd, ny = b.vy / spd;
    g.save();
    g.strokeStyle = 'rgba(255,255,255,0.55)';
    g.lineWidth = 2.5;
    g.lineCap = 'round';
    [-0.5, 0, 0.5].forEach(off => {
      const px = -ny * ballR * off;
      const py = nx * ballR * off;
      const sx = b.x - nx * (ballR + 6) + px;
      const sy = b.y - ny * (ballR + 6) + py;
      g.beginPath();
      g.moveTo(sx, sy);
      g.lineTo(sx - nx * len, sy - ny * len);
      g.stroke();
    });
    g.restore();
  }

  function drawStick(x1, y1, x2, y2) {
    g.save();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const len = Math.hypot(x2 - x1, y2 - y1);
    g.translate(x1, y1);
    g.rotate(ang);
    g.fillStyle = 'rgba(0,0,0,0.18)';
    g.fillRect(0, 4, len, 10);

    const grad = g.createLinearGradient(0, -6, 0, 6);
    grad.addColorStop(0, '#f3d2a2');
    grad.addColorStop(0.5, '#d99a5b');
    grad.addColorStop(1, '#9c6334');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, -4.5);
    g.lineTo(len, -7);
    g.lineTo(len, 7);
    g.lineTo(0, 4.5);
    g.closePath();
    g.fill();

    g.fillStyle = '#3b82f6';
    g.fillRect(0, -4.5, 10, 9);
    g.fillStyle = '#1f555c';
    g.fillRect(len * 0.65, -6.5, len * 0.35, 13);
    g.restore();
  }

  function stepPhysics(dt) {
    t += dt * 0.001;
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 0.04);

    if (state.step === 1 && state.phase === 'running') {
      state.waitTimer += dt;
      const sec = Math.min(3, Math.floor(state.waitTimer / 1000) + 1);
      if (sec !== state.waitCount) {
        state.waitCount = sec;
        beep(420 + sec * 60, 0.08, 0.05);
        addPop(state.cue.x, state.cue.y - ballR - 18, String(sec), '#1f555c');
      }
      if (state.waitTimer >= 3000) {
        state.phase = 'done';
        state.done = true;
        beep(580, 0.16, 0.07);
        updateUI();
      }
    }

    if (state.step === 2 || state.step === 3) {
      const fric = state.step === 3 && !state.turned ? 0.996 : 0.985;
      const balls = [state.cue, state.red, state.yel];
      const b = innerBounds();
      balls.forEach(ball => {
        ball.x += ball.vx;
        ball.y += ball.vy;
        ball.vx *= fric;
        ball.vy *= fric;
        if (Math.hypot(ball.vx, ball.vy) < 0.08) {
          ball.vx = 0;
          ball.vy = 0;
        }
        if (ball.x < b.left) {
          ball.x = b.left;
          ball.vx = -ball.vx * 0.78;
          if (state.step === 3 && ball === state.cue) state.turned = true;
          beep(190, 0.05, 0.04, 'triangle');
        }
        if (ball.x > b.right) {
          ball.x = b.right;
          ball.vx = -ball.vx * 0.78;
          if (state.step === 3 && ball === state.cue) {
            state.turned = true;
            state.trailNew = [{ x: ball.x, y: ball.y }];
            addPop(ball.x - 10, ball.y - ballR - 10, '砰！', '#f2a28a');
          }
          beep(210, 0.06, 0.06, 'triangle');
        }
        if (ball.y < b.top) {
          ball.y = b.top;
          ball.vy = -ball.vy * 0.78;
          if (state.step === 3 && ball === state.cue) {
            addPop(ball.x, ball.y + ballR + 14, '砰！', '#f2a28a');
          }
          beep(220, 0.06, 0.06, 'triangle');
        }
        if (ball.y > b.bottom) {
          ball.y = b.bottom;
          ball.vy = -ball.vy * 0.78;
          beep(200, 0.05, 0.05, 'triangle');
        }
      });

      // Elastic collision between cue & red (equal mass)
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i], c = balls[j];
          const dx = c.x - a.x, dy = c.y - a.y;
          const dist = Math.hypot(dx, dy);
          const minD = ballR * 2;
          if (dist > 0 && dist < minD) {
            const nx = dx / dist, ny = dy / dist;
            const overlap = minD - dist;
            a.x -= nx * overlap * 0.5;
            a.y -= ny * overlap * 0.5;
            c.x += nx * overlap * 0.5;
            c.y += ny * overlap * 0.5;
            const dvx = a.vx - c.vx, dvy = a.vy - c.vy;
            const vn = dvx * nx + dvy * ny;
            if (vn > 0) {
              const imp = vn * 0.94;
              a.vx -= imp * nx;
              a.vy -= imp * ny;
              c.vx += imp * nx;
              c.vy += imp * ny;
              const mx = (a.x + c.x) * 0.5, my = (a.y + c.y) * 0.5;
              if (state.step === 2 && ((a === state.cue && c === state.red) || (a === state.red && c === state.cue))) {
                state.bumped = true;
                state.marks.push({ x: mx, y: my, label: '撞！' });
                if (state.marks.length > 6) state.marks.shift();
              }
              if (!reduced) state.shake = 5;
              beep(320 + Math.min(260, Math.abs(vn) * 35), 0.09, Math.min(0.16, 0.05 + Math.abs(vn) * 0.02), 'square');
              addPop(mx, my - ballR - 10, '砰！', '#f2a28a');
              addSparks(mx, my, '#fff1b8', 12);
            }
          }
        }
      }

      if (state.step === 3 && state.phase === 'running') {
        if (!state.turned) {
          if (state.trailOld.length === 0 || Math.hypot(state.cue.x - state.trailOld[state.trailOld.length - 1].x, state.cue.y - state.trailOld[state.trailOld.length - 1].y) > 12) {
            state.trailOld.push({ x: state.cue.x, y: state.cue.y });
          }
        } else {
          if (state.trailNew.length === 0 || Math.hypot(state.cue.x - state.trailNew[state.trailNew.length - 1].x, state.cue.y - state.trailNew[state.trailNew.length - 1].y) > 12) {
            state.trailNew.push({ x: state.cue.x, y: state.cue.y });
          }
        }
        const cueSpd = Math.hypot(state.cue.vx, state.cue.vy);
        if (state.turned && cueSpd < 0.25) {
          state.phase = 'done';
          state.done = true;
          beep(600, 0.16, 0.07);
          updateUI();
        } else if (!state.turned && cueSpd < 0.25) {
          startStep3Roll();
        }
      }

      if (state.step === 2 && state.phase === 'running') {
        const anyMoving = balls.some(bl => Math.hypot(bl.vx, bl.vy) > 0.18);
        if (!anyMoving) {
          state.phase = 'done';
          state.done = true;
          beep(580, 0.16, 0.07);
          updateUI();
        }
      }
    }

    if (state.stickShot > 0) state.stickShot = Math.max(0, state.stickShot - dt * 0.005);
    if (state.bottomStickAnim > 0) state.bottomStickAnim = Math.max(0, state.bottomStickAnim - dt * 0.002);

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.life -= dt * 0.0022;
      if (p.life <= 0) state.particles.splice(i, 1);
    }
    for (let i = state.pops.length - 1; i >= 0; i--) {
      const pop = state.pops[i];
      pop.y -= dt * 0.03;
      pop.life -= dt * 0.0014;
      if (pop.life <= 0) state.pops.splice(i, 1);
    }
  }

  function render() {
    g.save();
    // Background room floor
    const bgGrad = g.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#eaf4f4');
    bgGrad.addColorStop(1, '#d7e7e8');
    g.fillStyle = bgGrad;
    g.fillRect(0, 0, W, H);

    // Subtle floor stripes
    g.fillStyle = 'rgba(255,255,255,0.35)';
    for (let x = -H; x < W + H; x += 48) {
      g.fillRect(x, 0, 14, H);
    }

    if (state.shake > 0) {
      g.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);
    }

    // Table shadow
    g.fillStyle = 'rgba(31,52,54,0.18)';
    roundRect(table.x + 6, table.y + 8, table.w, table.h, table.r);
    g.fill();

    // Wooden frame
    const wood = g.createLinearGradient(table.x, table.y, table.x, table.y + table.h);
    wood.addColorStop(0, '#a66d3b');
    wood.addColorStop(0.5, '#7f4d24');
    wood.addColorStop(1, '#5e3618');
    g.fillStyle = wood;
    roundRect(table.x, table.y, table.w, table.h, table.r);
    g.fill();

    // Inner felt
    const fx = table.x + table.border;
    const fy = table.y + table.border;
    const fw = table.w - table.border * 2;
    const fh = table.h - table.border * 2;
    const felt = g.createRadialGradient(fx + fw * 0.5, fy + fh * 0.45, 20, fx + fw * 0.5, fy + fh * 0.5, fw * 0.65);
    felt.addColorStop(0, '#2ea375');
    felt.addColorStop(1, '#186b4c');
    g.fillStyle = felt;
    roundRect(fx, fy, fw, fh, Math.max(8, table.r - 12));
    g.fill();

    // Subtle felt center line & diamond dots
    g.strokeStyle = 'rgba(255,255,255,0.16)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(fx + fw * 0.5, fy + 10);
    g.lineTo(fx + fw * 0.5, fy + fh - 10);
    g.stroke();

    // Corner pocket dots
    const pockets = [
      [fx + 4, fy + 4], [fx + fw - 4, fy + 4],
      [fx + 4, fy + fh - 4], [fx + fw - 4, fy + fh - 4]
    ];
    pockets.forEach(([px, py]) => {
      g.fillStyle = '#0c2b1f';
      g.beginPath();
      g.arc(px, py, 10, 0, Math.PI * 2);
      g.fill();
    });

    // Step 3 dashed trails
    if (state.step === 3) {
      if (state.trailOld.length > 1) {
        g.save();
        g.strokeStyle = 'rgba(255,255,255,0.55)';
        g.lineWidth = 4;
        g.setLineDash([8, 8]);
        g.beginPath();
        g.moveTo(state.trailOld[0].x, state.trailOld[0].y);
        state.trailOld.forEach(p => g.lineTo(p.x, p.y));
        g.stroke();
        g.restore();
      }
      if (state.trailNew.length > 1) {
        g.save();
        g.strokeStyle = '#ffd166';
        g.lineWidth = 5;
        g.setLineDash([10, 7]);
        g.beginPath();
        g.moveTo(state.trailNew[0].x, state.trailNew[0].y);
        state.trailNew.forEach(p => g.lineTo(p.x, p.y));
        g.stroke();
        g.restore();
      }
    }

    // Marks from earlier runs
    state.marks.forEach(m => {
      g.save();
      g.fillStyle = 'rgba(255,209,102,0.88)';
      g.beginPath();
      g.arc(m.x, m.y, 7, 0, Math.PI * 2);
      g.fill();
      g.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillStyle = '#fff';
      g.fillText(m.label, m.x, m.y - 12);
      g.restore();
    });

    // Speed lines
    drawSpeedLines(state.cue);
    drawSpeedLines(state.red);
    drawSpeedLines(state.yel);

    // Balls
    drawBall(state.yel, '#fff4b8', '#f5c542', '#b8860b', true);
    drawBall(state.red, '#ff9c8a', '#e04f3e', '#992218', false);
    drawBall(state.cue, '#ffffff', '#edf2f4', '#b8c4c9', false);

    // Step 1 clock badge
    if (state.step === 1 && state.phase === 'running') {
      const cx = table.x + table.w * 0.5, cy = table.y + table.border + 34;
      g.save();
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#1f555c';
      g.lineWidth = 4;
      g.beginPath();
      g.arc(cx, cy, 26, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.fillStyle = '#1f555c';
      g.font = 'bold 28px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(state.waitCount), cx, cy + 1);
      g.restore();
    }

    // Step 2 cue stick
    if (state.step === 2 && state.guess && state.phase !== 'done') {
      const breathe = Math.sin(t * 2.5) * 3;
      const pull = state.stickPull + (state.stickShot > 0 ? -12 * state.stickShot : breathe);
      const tipX = (state.phase === 'running' && state.stickTipX != null ? state.stickTipX : state.cue.x - ballR - 10) - pull;
      drawStick(tipX, state.cue.y, tipX - 115, state.cue.y);
    }

    // Step 3 bottom cue stick
    if (state.step === 3 && state.phase === 'running') {
      if (!state.turned) {
        // Waiting below the rolling ball, ready to strike it.
        const sx = state.cue.x;
        const tipY = state.cue.y + ballR + 34 + Math.sin(t * 3) * 3;
        drawStick(sx, tipY, sx, tipY + 90);
      } else if (state.bottomStickAnim > 0) {
        // Tip touches the ball at the contact point, then pulls back.
        const tipY = state.hitY + ballR + 2 + 32 * (1 - state.bottomStickAnim);
        drawStick(state.hitX, tipY, state.hitX, tipY + 90);
      }
    }

    // Particles
    state.particles.forEach(p => {
      g.save();
      g.globalAlpha = Math.max(0, p.life);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    // Pop text
    state.pops.forEach(pop => {
      g.save();
      g.globalAlpha = Math.max(0, pop.life);
      const scale = 1 + (1 - pop.life) * 0.35;
      g.translate(pop.x, pop.y);
      g.scale(scale, scale);
      g.font = '900 26px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.strokeStyle = '#ffffff';
      g.lineWidth = 5;
      g.strokeText(pop.text, 0, 0);
      g.fillStyle = pop.color;
      g.fillText(pop.text, 0, 0);
      g.restore();
    });

    g.restore();
  }

  // Pointer drag for step 2 stick
  let dragStartX = 0;
  canvas.addEventListener('pointerdown', e => {
    if (state.step !== 2 || !state.guess || state.phase === 'running' || state.phase === 'done') return;
    canvas.setPointerCapture(e.pointerId);
    state.stickDragging = true;
    dragStartX = e.clientX;
  }, { signal });

  canvas.addEventListener('pointermove', e => {
    if (!state.stickDragging) return;
    const dx = dragStartX - e.clientX;
    state.stickPull = Math.max(0, Math.min(72, dx));
  }, { signal });

  canvas.addEventListener('pointerup', e => {
    if (!state.stickDragging) return;
    state.stickDragging = false;
    if (state.stickPull > 16) {
      triggerPush(state.stickPull / 50);
    }
    state.stickPull = 0;
  }, { signal });

  // Events
  tabs.forEach(btn => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.step)), { signal });
  });
  prevBtn.addEventListener('click', () => setStep(state.step - 1), { signal });
  nextBtn.addEventListener('click', () => setStep(state.step + 1), { signal });
  waitBtn.addEventListener('click', triggerWait, { signal });
  pushBtn.addEventListener('click', () => triggerPush(1), { signal });
  retryBtn.addEventListener('click', retry, { signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateUI();
    }
  }, { signal });

  canvas.addEventListener('keydown', e => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (state.step === 1 && state.guess) triggerWait();
      else if (state.step === 2 && state.guess) triggerPush(1);
      else if (state.step === 3) triggerPush(1);
    }
  }, { signal });

  const ro = new ResizeObserver(() => layout());
  ro.observe(stage);
  signal.addEventListener('abort', () => ro.disconnect());

  ctx.onTick(dt => {
    stepPhysics(dt || 16.67);
    render();
  });

  window.__labs = window.__labs || {};
  window.__labs['L2_bump'] = {
    setStep,
    setParam(key, value) {
      if (key === 'guess') {
        state.guess = value;
        if (state.phase === 'guess') state.phase = 'ready';
        updateUI();
      }
    },
    run,
    state() {
      return {
        step: state.step,
        phase: state.phase,
        guess: state.guess,
        cue: { x: Math.round(state.cue.x), y: Math.round(state.cue.y), vx: Number(state.cue.vx.toFixed(2)), vy: Number(state.cue.vy.toFixed(2)) },
        red: { x: Math.round(state.red.x), y: Math.round(state.red.y), vx: Number(state.red.vx.toFixed(2)), vy: Number(state.red.vy.toFixed(2)) },
        bumped: state.bumped,
        turned: state.turned,
        done: state.done
      };
    }
  };

  layout();
  setStep(1);
  if (ctx.shot === 'poster') {
    setStep(2);
    state.guess = 'yes';
    state.phase = 'running';
    state.cue.x = state.red.x - ballR * 2.2;
    state.cue.vx = 6.5;
    state.red.vx = 4.2;
    addPop(state.red.x - ballR, state.red.y - ballR - 12, '砰！', '#f2a28a');
    updateUI();
  }

  return { reset, destroy };
}
