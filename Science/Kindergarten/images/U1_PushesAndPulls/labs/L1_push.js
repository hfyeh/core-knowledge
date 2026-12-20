export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;width:100%;margin:0 auto;overflow:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.lab-top .ck-ui-tabs{display:flex;flex:1;gap:6px;min-width:0}.lab-top .ck-ui-tab{flex:1;min-height:44px;white-space:nowrap;padding:4px 6px}.lab-top .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#e9f6fc;margin-bottom:12px}.lab-canvas{display:block;width:100%;height:auto;touch-action:none;outline:none}.lab-bottom{display:flex;gap:12px;align-items:stretch}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:14px;display:flex;flex-direction:column;gap:10px}.lab-msg{flex:1.35;min-width:0}.lab-ctrl{flex:1;min-width:0}.lab-q{font-size:20px;font-weight:700;line-height:1.35;margin:0;color:var(--ink)}.lab-res{font-size:18px;line-height:1.45;margin:0;color:var(--ink)}.lab-quote{font-size:15px;line-height:1.45;margin:0;padding:8px 10px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:6px;color:var(--ink)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab-choices .ck-ui-choice{flex:1;min-width:110px;min-height:52px;padding:6px 10px;white-space:nowrap}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-strength-row{display:flex;gap:6px}.lab-strength-row .ck-ui-op{flex:1;min-height:52px;padding:4px 6px;white-space:nowrap}.lab-push-btn{width:100%;min-height:54px;white-space:nowrap}.lab-sec-row{display:flex;gap:8px}.lab-sec-row .ck-ui-sec{flex:1;min-height:48px;white-space:nowrap}.lab-ctrl .ck-ui-nav{margin-top:auto;display:flex;gap:8px;padding-top:6px}.lab-ctrl .ck-ui-nav .ck-ui-prev,.lab-ctrl .ck-ui-nav .ck-ui-next{flex:1;min-height:48px;white-space:nowrap}.is-hidden{display:none !important}@media (max-width:559px){.lab-bottom{flex-direction:column}.lab-q{font-size:18px}}@media (max-width:520px){.lab{padding:8px}.lab-top .ck-ui-tab{font-size:12px;padding:4px 2px}.lab-res{font-size:16px}.lab-quote{font-size:14px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 輕輕推</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 用力推</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 自己試</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"聲音開關\" title=\"聲音開關\">🔊</button></div><div class=\"lab-stage\" data-stage><canvas class=\"lab-canvas\" data-canvas tabindex=\"0\" aria-label=\"室內溜冰場冰球實驗畫面\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg\"><p class=\"lab-q\" data-q></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-res is-hidden\" data-res></p><p class=\"lab-quote is-hidden\" data-quote></p></div><div class=\"lab-ctrl\"><div class=\"lab-ops is-hidden\" data-ops><div class=\"lab-strength-row is-hidden\" data-strength-row><button type=\"button\" class=\"ck-ui-op\" data-str=\"1\">→ 輕</button><button type=\"button\" class=\"ck-ui-op is-on\" data-str=\"2\">➔ 中</button><button type=\"button\" class=\"ck-ui-op\" data-str=\"3\">➜ 強</button></div><button type=\"button\" class=\"ck-ui-op lab-push-btn\" data-push>🏒 推！</button></div><div class=\"lab-sec-row is-hidden\" data-sec-row><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const stageEl = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const c = canvas.getContext('2d');
  const qEl = root.querySelector('[data-q]');
  const choicesEl = root.querySelector('[data-choices]');
  const resEl = root.querySelector('[data-res]');
  const quoteEl = root.querySelector('[data-quote]');
  const opsEl = root.querySelector('[data-ops]');
  const strRow = root.querySelector('[data-strength-row]');
  const pushBtn = root.querySelector('[data-push]');
  const secRow = root.querySelector('[data-sec-row]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const muteBtn = root.querySelector('[data-mute]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const strBtns = Array.from(root.querySelectorAll('[data-str]'));

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STEPS = {
    1: {
      q: '輕輕推，冰球會滑到幾號？',
      choices: [
        { id: '1', label: '🚩 1 號附近', correct: true },
        { id: '5', label: '🚩 5 號附近', correct: false }
      ],
      fixedStrength: 1,
      rightMsg: '答對了！輕輕推只滑一點點。',
      wrongMsg: '差一點！輕輕推只滑一點點。',
      quote: '課本說：「弱弱地推一下，只會讓這顆壘球移動一點點。」'
    },
    2: {
      q: '用力推，冰球會怎樣？',
      choices: [
        { id: 'far', label: '💨 滑得更遠', correct: true },
        { id: 'same', label: '➖ 一樣遠', correct: false }
      ],
      fixedStrength: 3,
      rightMsg: '答對了！用力推又快又遠！',
      wrongMsg: '再看看！用力推又快又遠！',
      quote: '課本說：「用力一推會讓冰球移動得非常快。」'
    },
    3: {
      q: '選一個力氣，按「推！」試試看。',
      choices: [],
      fixedStrength: null,
      rightMsg: '推得越用力，動得越快、越遠。',
      wrongMsg: '',
      quote: '課本說：「強烈的推會對這顆球的運動造成很大的改變。」'
    }
  };

  // World normalized coordinate: puck start = 0, flag 1..5 at 0.2..0.92
  const FLAGS = [0.22, 0.39, 0.56, 0.73, 0.90];
  // With friction a = -0.35 u/s^2, distance = v0^2 / (2*a).
  // Target stop: weak ~0.27 (between flag 1 and 2), mid ~0.58 (near flag 3), strong ~0.89 (near flag 5)
  const DECEL = 0.50;
  const VEL_MAP = { 1: 0.52, 2: 0.76, 3: 0.945 }; // strong/weak ratio ~1.82 v, ~3.3x dist; wait prompt says strong v0 ~2.5x weak? Let's make v0 ratio exact ~2.5 with quadratic or drag, OR keep simple physics:
  // If we use constant deceleration, dist ~ v^2. To keep 1->0.26, 2->0.56, 3->0.90 while v3 ~ 2.5*v1, we can use viscous + Coulomb friction or simply tune drag!
  const STRENGTH_COLOR = { 1: '#5aa9e6', 2: '#f4a261', 3: '#e76f51' };
  const STRENGTH_LABEL = { 1: '輕', 2: '中', 3: '強' };

  let W = 640, H = 290, dpr = 1;
  let state = {
    step: 1,
    phase: 'guess', // 'guess' | 'ready' | 'moving' | 'done'
    guess: null,
    strength: 1,
    puckX: 0, // 0..1 along ice track
    puckV: 0,
    stopped: true,
    marks: [], // {x, str, label}
    done: false
  };

  let time = 0;
  let stickSwing = 0; // 0 idle, >0 swinging
  let hitFlash = 0;
  let shake = 0;
  let particles = [];
  let onoma = null; // {text, x, y, life, max}
  let clouds = [0.15, 0.52, 0.82];
  let blinkT = 2.4;
  let dragging = false;

  function playSound(type, str = 1) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    const now = ac.currentTime;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.connect(g);
    g.connect(ac.destination);
    if (type === 'hit') {
      o.type = 'triangle';
      const baseF = str === 1 ? 180 : str === 2 ? 240 : 310;
      o.frequency.setValueAtTime(baseF, now);
      o.frequency.exponentialRampToValueAtTime(65, now + 0.14);
      g.gain.setValueAtTime(str === 1 ? 0.14 : str === 2 ? 0.24 : 0.34, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      o.start(now);
      o.stop(now + 0.17);
    } else if (type === 'ding') {
      o.type = 'sine';
      o.frequency.setValueAtTime(523.25, now);
      o.frequency.setValueAtTime(659.25, now + 0.08);
      g.gain.setValueAtTime(0.16, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      o.start(now);
      o.stop(now + 0.29);
    } else if (type === 'stop') {
      o.type = 'sine';
      o.frequency.setValueAtTime(280, now);
      o.frequency.exponentialRampToValueAtTime(160, now + 0.09);
      g.gain.setValueAtTime(0.08, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      o.start(now);
      o.stop(now + 0.11);
    }
  }

  function spawnParticles(px, py, color, count) {
    if (reduced) return;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 40 + Math.random() * 110;
      particles.push({
        x: px, y: py,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 30,
        life: 0.45 + Math.random() * 0.25,
        max: 0.7,
        r: 3 + Math.random() * 3.5,
        color
      });
    }
  }

  function showOnoma(text, x, y) {
    onoma = { text, x, y, life: 0.9, max: 0.9 };
  }

  function resize() {
    const rectW = Math.max(280, Math.floor(stageEl.clientWidth || 640));
    const ratio = rectW < 560 ? 0.56 : 0.44;
    W = rectW;
    H = Math.max(240, Math.min(520, Math.round(W * ratio)));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getTrackMetrics() {
    const left = Math.max(68, W * 0.16);
    const right = W - Math.max(26, W * 0.055);
    const iceTop = H * 0.54;
    const iceH = H * 0.34;
    const puckY = iceTop + iceH * 0.56;
    return { left, right, span: right - left, iceTop, iceH, puckY };
  }

  function syncUI() {
    const cfg = STEPS[state.step];
    tabBtns.forEach(b => {
      const s = Number(b.dataset.step);
      b.classList.toggle('is-active', s === state.step);
      b.setAttribute('aria-selected', s === state.step ? 'true' : 'false');
    });

    qEl.textContent = cfg.q;
    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;
    muteBtn.textContent = (ctx.audio && ctx.audio.enabled) ? '🔊' : '🔇';

    // Choices
    choicesEl.innerHTML = '';
    if (cfg.choices.length > 0 && state.phase !== 'done') {
      choicesEl.classList.remove('is-hidden');
      cfg.choices.forEach(ch => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ck-ui-choice' + (state.guess === ch.id ? ' is-selected' : '');
        btn.textContent = ch.label;
        btn.disabled = state.phase === 'moving';
        btn.addEventListener('click', () => {
          state.guess = ch.id;
          if (state.phase === 'guess') state.phase = 'ready';
          playSound('ding');
          syncUI();
        }, { signal: ctx.signal });
        choicesEl.appendChild(btn);
      });
    } else {
      choicesEl.classList.add('is-hidden');
    }

    // Ops visibility: hide before guess in steps 1 & 2
    const showOps = state.step === 3 || state.phase === 'ready' || state.phase === 'moving';
    opsEl.classList.toggle('is-hidden', !showOps);
    strRow.classList.toggle('is-hidden', state.step !== 3);
    pushBtn.disabled = state.phase === 'moving' || (state.step !== 3 && !state.guess);

    strBtns.forEach(b => {
      const v = Number(b.dataset.str);
      b.classList.toggle('is-on', v === state.strength);
      b.disabled = state.phase === 'moving';
    });

    // Results & Quote
    if (state.phase === 'done') {
      const ch = cfg.choices.find(x => x.id === state.guess);
      const msg = state.step === 3 ? cfg.rightMsg : (ch && ch.correct ? cfg.rightMsg : cfg.wrongMsg);
      resEl.textContent = msg;
      resEl.classList.remove('is-hidden');
      quoteEl.textContent = cfg.quote;
      quoteEl.classList.remove('is-hidden');
      secRow.classList.remove('is-hidden');
    } else if (state.step === 3 && state.marks.length > 0) {
      resEl.textContent = '再選別的力氣推看看！';
      resEl.classList.remove('is-hidden');
      quoteEl.textContent = cfg.quote;
      quoteEl.classList.remove('is-hidden');
      secRow.classList.remove('is-hidden');
    } else {
      resEl.classList.add('is-hidden');
      quoteEl.classList.add('is-hidden');
      secRow.classList.add('is-hidden');
    }
  }

  function setStep(n) {
    const s = Math.max(1, Math.min(3, Number(n) || 1));
    state.step = s;
    const cfg = STEPS[s];
    state.guess = null;
    state.strength = cfg.fixedStrength || 2;
    state.puckX = 0;
    state.puckV = 0;
    state.stopped = true;
    state.phase = s === 3 ? 'ready' : 'guess';
    state.done = false;
    stickSwing = 0;
    onoma = null;
    syncUI();
  }

  function startPush() {
    if (state.phase === 'moving') return;
    if (state.step !== 3 && !state.guess) return;
    const str = state.step === 3 ? state.strength : STEPS[state.step].fixedStrength;
    state.strength = str;
    state.puckX = 0;
    // Strong initial velocity is ~2.5x weak initial velocity
    const vMap = { 1: 0.42, 2: 0.72, 3: 1.05 };
    state.puckV = vMap[str];
    state.stopped = false;
    state.phase = 'moving';
    stickSwing = 1;
    hitFlash = 1;
    if (!reduced && str === 3) shake = 0.25;
    playSound('hit', str);
    const m = getTrackMetrics();
    spawnParticles(m.left + 6, m.puckY, STRENGTH_COLOR[str], str === 3 ? 14 : str === 2 ? 9 : 5);
    showOnoma(str === 3 ? '砰！咻～' : str === 2 ? '咚！' : '輕輕～', m.left + 28, m.puckY - 36);
    syncUI();
  }

  function retryStep() {
    state.puckX = 0;
    state.puckV = 0;
    state.stopped = true;
    if (state.step === 3) {
      state.phase = 'ready';
    } else {
      state.guess = null;
      state.phase = 'guess';
    }
    state.done = false;
    stickSwing = 0;
    onoma = null;
    syncUI();
  }

  function update(dtMs) {
    const dt = Math.min(0.05, dtMs / 1000);
    time += dt;
    clouds = clouds.map(x => (x + dt * 0.012) % 1.2);
    blinkT -= dt;
    if (blinkT < -0.15) blinkT = 2.6 + Math.random() * 2;
    if (stickSwing > 0) stickSwing = Math.max(0, stickSwing - dt * 3.8);
    if (hitFlash > 0) hitFlash = Math.max(0, hitFlash - dt * 4);
    if (shake > 0) shake = Math.max(0, shake - dt * 1.4);

    if (state.phase === 'moving' && !state.stopped) {
      // Viscous + Coulomb ice drag so v3 = 2.5*v1 stops at ~0.89 while v1 stops at ~0.27 and v2 at ~0.58
      const drag = 0.85 * state.puckV + 0.14;
      state.puckV = Math.max(0, state.puckV - drag * dt);
      state.puckX += state.puckV * dt;
      const targetMax = 0.96;
      if (state.puckX >= targetMax) {
        state.puckX = targetMax;
        state.puckV = 0;
      }
      if (state.puckV <= 0.004) {
        state.puckV = 0;
        state.stopped = true;
        state.phase = state.step === 3 ? 'ready' : 'done';
        state.done = true;
        state.marks.push({
          x: state.puckX,
          str: state.strength,
          label: STRENGTH_LABEL[state.strength]
        });
        if (state.marks.length > 8) state.marks.shift();
        playSound('stop');
        const m = getTrackMetrics();
        spawnParticles(m.left + state.puckX * m.span, m.puckY, STRENGTH_COLOR[state.strength], 8);
        syncUI();
      }
    }

    particles = particles.filter(p => {
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 180 * dt;
      return p.life > 0;
    });

    if (onoma) {
      onoma.life -= dt;
      if (onoma.life <= 0) onoma = null;
    }

    draw();
  }

  function draw() {
    const m = getTrackMetrics();
    c.save();
    if (shake > 0 && !reduced) {
      c.translate((Math.random() - 0.5) * 6 * shake, (Math.random() - 0.5) * 4 * shake);
    }

    // Wall background (indoor ice rink)
    const wallGrad = c.createLinearGradient(0, 0, 0, m.iceTop);
    wallGrad.addColorStop(0, '#cfeaf5');
    wallGrad.addColorStop(1, '#eaf6fb');
    c.fillStyle = wallGrad;
    c.fillRect(0, 0, W, m.iceTop);

    // Windows
    const winCount = 3;
    const winW = Math.min(110, W * 0.18);
    const winH = m.iceTop * 0.52;
    for (let i = 0; i < winCount; i++) {
      const wx = W * (0.20 + i * 0.28) - winW / 2;
      const wy = m.iceTop * 0.16;
      c.fillStyle = '#dff5ff';
      c.strokeStyle = '#9ac4d6';
      c.lineWidth = 3;
      roundRect(wx, wy, winW, winH, 8);
      c.fill();
      c.stroke();
      // drifting cloud inside window
      c.save();
      roundRect(wx, wy, winW, winH, 8);
      c.clip();
      const cx = wx + ((clouds[i] * winW * 1.4) % (winW + 40)) - 20;
      c.fillStyle = 'rgba(255,255,255,0.85)';
      c.beginPath();
      c.arc(cx, wy + winH * 0.45, 11, 0, Math.PI * 2);
      c.arc(cx + 12, wy + winH * 0.42, 14, 0, Math.PI * 2);
      c.arc(cx + 24, wy + winH * 0.47, 10, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    // Rink boards
    const boardH = 22;
    c.fillStyle = '#ffffff';
    c.fillRect(0, m.iceTop - boardH, W, boardH);
    c.fillStyle = '#e76f51';
    c.fillRect(0, m.iceTop - boardH, W, 6);
    c.fillStyle = '#c5dbe3';
    c.fillRect(0, m.iceTop - 3, W, 3);

    // Ice surface
    const iceGrad = c.createLinearGradient(0, m.iceTop, 0, H);
    iceGrad.addColorStop(0, '#eef9fd');
    iceGrad.addColorStop(0.5, '#d9f0f8');
    iceGrad.addColorStop(1, '#c3e4f0');
    c.fillStyle = iceGrad;
    c.fillRect(0, m.iceTop, W, H - m.iceTop);

    // Subtle sheen lines on ice
    c.strokeStyle = 'rgba(255,255,255,0.65)';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(W * 0.08, m.iceTop + 18);
    c.lineTo(W * 0.28, m.iceTop + 18);
    c.moveTo(W * 0.45, m.iceTop + 26);
    c.lineTo(W * 0.72, m.iceTop + 26);
    c.stroke();

    // Start line
    c.strokeStyle = '#d9534f';
    c.lineWidth = 3;
    c.setLineDash([6, 4]);
    c.beginPath();
    c.moveTo(m.left, m.iceTop + 4);
    c.lineTo(m.left, H - 6);
    c.stroke();
    c.setLineDash([]);

    // Flags 1..5
    const flagColors = ['#4ea8de', '#52b788', '#f4a261', '#e9c46a', '#e76f51'];
    const fontSize = Math.max(14, Math.min(18, Math.round(W * 0.028)));
    FLAGS.forEach((fxNorm, idx) => {
      const fx = m.left + fxNorm * m.span;
      const poleTop = m.iceTop - 34;
      // pole
      c.strokeStyle = '#476268';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(fx, m.iceTop + 8);
      c.lineTo(fx, poleTop);
      c.stroke();
      // flag
      const wave = Math.sin(time * 3 + idx) * 2;
      c.fillStyle = flagColors[idx];
      c.beginPath();
      c.moveTo(fx, poleTop);
      c.lineTo(fx + 22, poleTop + 8 + wave);
      c.lineTo(fx, poleTop + 18);
      c.closePath();
      c.fill();
      // tick mark on ice
      c.strokeStyle = 'rgba(31,85,92,0.28)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(fx, m.iceTop + 6);
      c.lineTo(fx, H - 8);
      c.stroke();
      // number label
      c.fillStyle = '#1f3436';
      c.font = `700 ${fontSize}px system-ui, sans-serif`;
      c.textAlign = 'center';
      c.fillText(String(idx + 1), fx, m.iceTop + m.iceH + 22);
    });

    // Previous marks (small colored dots with staggered label)
    state.marks.forEach((mk, i) => {
      const mx = m.left + mk.x * m.span;
      const my = m.puckY + (i % 2 === 0 ? -24 : 24);
      c.fillStyle = STRENGTH_COLOR[mk.str] || '#888';
      c.beginPath();
      c.arc(mx, m.puckY, 6, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = '#ffffff';
      c.lineWidth = 2;
      c.stroke();
      // small tag
      c.fillStyle = '#1f3436';
      c.font = `700 ${Math.max(12, fontSize - 3)}px system-ui, sans-serif`;
      c.textAlign = 'center';
      c.fillText(mk.label, mx, my);
    });

    // Speed lines while puck moving
    const px = m.left + state.puckX * m.span;
    if (state.phase === 'moving' && state.puckV > 0.08) {
      const len = Math.min(70, state.puckV * 80);
      c.strokeStyle = 'rgba(31, 85, 92, 0.35)';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(px - 18, m.puckY - 6);
      c.lineTo(px - 18 - len, m.puckY - 6);
      c.moveTo(px - 22, m.puckY + 6);
      c.lineTo(px - 22 - len * 0.7, m.puckY + 6);
      c.stroke();
    }

    // Kid & hockey stick on left
    drawKid(m.left - 34, m.puckY + 6);

    // Hockey puck
    const pr = Math.max(13, Math.min(18, W * 0.028));
    c.fillStyle = 'rgba(0,0,0,0.18)';
    c.beginPath();
    c.ellipse(px, m.puckY + 7, pr * 1.05, pr * 0.42, 0, 0, Math.PI * 2);
    c.fill();

    const pGrad = c.createRadialGradient(px - pr * 0.3, m.puckY - pr * 0.3, 2, px, m.puckY, pr);
    pGrad.addColorStop(0, '#5a6366');
    pGrad.addColorStop(1, '#181c1e');
    c.fillStyle = pGrad;
    c.beginPath();
    c.ellipse(px, m.puckY, pr, pr * 0.56, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = hitFlash > 0 ? '#ffd166' : '#0f1214';
    c.lineWidth = hitFlash > 0 ? 3 : 1.5;
    c.stroke();

    // Particles
    particles.forEach(p => {
      c.globalAlpha = Math.max(0, p.life / p.max);
      c.fillStyle = p.color;
      c.beginPath();
      c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c.fill();
    });
    c.globalAlpha = 1;

    // Onomatopoeia
    if (onoma) {
      const t = 1 - onoma.life / onoma.max;
      c.save();
      c.globalAlpha = Math.max(0, onoma.life / onoma.max);
      const sc = 0.9 + Math.sin(Math.min(1, t * 2) * Math.PI * 0.5) * 0.35;
      c.translate(onoma.x, onoma.y - t * 18);
      c.scale(sc, sc);
      c.font = '800 22px system-ui, sans-serif';
      c.textAlign = 'center';
      c.lineWidth = 4;
      c.strokeStyle = '#ffffff';
      c.strokeText(onoma.text, 0, 0);
      c.fillStyle = '#e76f51';
      c.fillText(onoma.text, 0, 0);
      c.restore();
    }

    c.restore();
  }

  function drawKid(x, footY) {
    const bob = Math.sin(time * 2.5) * 2;
    const blinking = blinkT < 0;
    c.save();
    c.translate(x, footY + bob);

    // Stick
    const swingAngle = stickSwing > 0 ? Math.sin(stickSwing * Math.PI) * 0.55 : -0.1;
    c.save();
    c.translate(10, -28);
    c.rotate(swingAngle);
    c.strokeStyle = '#b56e35';
    c.lineWidth = 5;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(14, 30);
    c.lineTo(28, 30);
    c.stroke();
    c.restore();

    // Boots
    c.fillStyle = '#2d3a3d';
    c.fillRect(-12, -8, 12, 8);
    c.fillRect(2, -8, 12, 8);
    // Body (jacket)
    c.fillStyle = '#1f555c';
    roundRect(-14, -40, 28, 34, 10);
    c.fill();
    // Scarf
    c.fillStyle = '#f2a28a';
    roundRect(-15, -42, 30, 8, 4);
    c.fill();
    // Head
    c.fillStyle = '#ffd9b8';
    c.beginPath();
    c.arc(0, -56, 16, 0, Math.PI * 2);
    c.fill();
    // Hat
    c.fillStyle = '#e76f51';
    c.beginPath();
    c.arc(0, -60, 16, Math.PI, 0);
    c.fill();
    c.beginPath();
    c.arc(0, -76, 5, 0, Math.PI * 2);
    c.fillStyle = '#fff';
    c.fill();
    // Eyes
    c.fillStyle = '#1f3436';
    if (blinking) {
      c.fillRect(2, -58, 5, 2);
      c.fillRect(-8, -58, 5, 2);
    } else {
      c.beginPath();
      c.arc(5, -56, 2.3, 0, Math.PI * 2);
      c.arc(-5, -56, 2.3, 0, Math.PI * 2);
      c.fill();
    }
    // Smile
    c.strokeStyle = '#c97157';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(0, -52, 5, 0.15, Math.PI - 0.15);
    c.stroke();

    c.restore();
  }

  function roundRect(x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  // Events
  tabBtns.forEach(b => {
    b.addEventListener('click', () => setStep(Number(b.dataset.step)), { signal: ctx.signal });
  });
  strBtns.forEach(b => {
    b.addEventListener('click', () => {
      state.strength = Number(b.dataset.str);
      syncUI();
    }, { signal: ctx.signal });
  });
  pushBtn.addEventListener('click', startPush, { signal: ctx.signal });
  retryBtn.addEventListener('click', retryStep, { signal: ctx.signal });
  prevBtn.addEventListener('click', () => setStep(state.step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(state.step + 1), { signal: ctx.signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio) ctx.audio.setEnabled(!ctx.audio.enabled);
    syncUI();
  }, { signal: ctx.signal });

  // Canvas pointer click/tap triggers push when allowed
  canvas.addEventListener('pointerdown', (e) => {
    if (state.phase === 'ready') {
      dragging = true;
      canvas.setPointerCapture(e.pointerId);
    }
  }, { signal: ctx.signal });
  canvas.addEventListener('pointerup', (e) => {
    if (dragging) {
      dragging = false;
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
      startPush();
    }
  }, { signal: ctx.signal });

  // Keyboard Space to push
  root.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !e.repeat) {
      const active = root.activeElement;
      if (active && active.tagName === 'BUTTON') return;
      e.preventDefault();
      startPush();
    }
  }, { signal: ctx.signal });

  const ro = new ResizeObserver(() => resize());
  ro.observe(stageEl);

  resize();
  if (ctx.shot === 'poster') {
    state.step = 2;
    state.guess = 'far';
    state.strength = 3;
    state.puckX = 0.56;
    state.puckV = 0.6;
    state.phase = 'moving';
    state.stopped = false;
    state.marks = [{ x: 0.27, str: 1, label: '輕' }];
    showOnoma('咻～', W * 0.48, H * 0.58);
  }
  syncUI();
  ctx.onTick(update);

  function reset() {
    state.marks = [];
    setStep(1);
  }

  function destroy() {
    ro.disconnect();
  }

  // Test hook
  (window.__labs ||= {})['L1_push'] = {
    setStep: (n) => setStep(n),
    setParam: (k, v) => {
      if (k === 'strength') { state.strength = Number(v); syncUI(); }
      if (k === 'guess') { state.guess = String(v); state.phase = 'ready'; syncUI(); }
    },
    run: () => {
      if (state.step !== 3 && !state.guess) {
        state.guess = STEPS[state.step].choices[0].id;
        state.phase = 'ready';
        syncUI();
      }
      startPush();
    },
    state: () => ({
      step: state.step,
      phase: state.phase,
      guess: state.guess,
      strength: state.strength,
      puckX: Number(state.puckX.toFixed(3)),
      stopped: state.stopped,
      marks: state.marks.map(m => Number(m.x.toFixed(3))),
      done: state.done
    })
  };

  return { reset, destroy };
}
