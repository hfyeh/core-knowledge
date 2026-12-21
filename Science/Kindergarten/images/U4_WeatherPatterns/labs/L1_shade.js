export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:var(--radius);font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;display:flex;flex-direction:column;gap:12px;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.lab-top .ck-ui-tabs{display:flex;flex:1 1 auto;min-width:0;gap:6px}.lab-top .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;padding:6px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lab-top .ck-ui-icon{flex:0 0 auto;width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;padding:0}.lab-stage{position:relative;width:100%;border-radius:var(--radius);border:1px solid var(--border);overflow:hidden;background:#d9eef5}.lab-canvas{display:block;width:100%;height:360px;touch-action:none;outline:none;cursor:grab}.lab-canvas.is-dragging{cursor:grabbing}.lab-bottom{display:flex;flex-direction:row;align-items:stretch;gap:12px}.lab-msg{flex:1.35 1 0;min-width:0;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:14px;display:flex;flex-direction:column;gap:10px}.lab-q{margin:0;font-size:24px;line-height:1.35;font-weight:700;color:var(--text)}.lab-res{margin:0;font-size:22px;line-height:1.4;font-weight:600;color:var(--primary)}.lab-quote{margin:0;padding:8px 12px;border-left:4px solid var(--accent);background:var(--primary-soft);border-radius:0 8px 8px 0;font-size:18px;line-height:1.4;color:var(--text)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab-choices .ck-ui-choice{flex:1 1 120px;min-height:52px;padding:8px 12px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}.lab-ctrl{flex:0.95 1 0;min-width:0;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:14px;display:flex;flex-direction:column;gap:10px}.lab-ops,.lab-secs{display:flex;flex-direction:column;gap:8px}.lab-ops .ck-ui-op,.lab-secs .ck-ui-sec{width:100%;min-height:52px;padding:8px 12px;white-space:nowrap}.lab-ctrl .ck-ui-nav{margin-top:auto;display:flex;gap:8px}.lab-ctrl .ck-ui-prev,.lab-ctrl .ck-ui-next{flex:1 1 0;min-height:52px;padding:8px 10px;white-space:nowrap}.lab-hidden{display:none !important}@media (max-width:559px){.lab{padding:10px;gap:10px}.lab-bottom{flex-direction:column}.lab-q{font-size:21px}.lab-res{font-size:19px}.lab-quote{font-size:17px}.lab-ops{flex-direction:row}.lab-ops .ck-ui-op{flex:1 1 0}}@media (max-width:520px){.lab-top .ck-ui-tab{font-size:12px;padding:6px 4px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 太陽照</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 做陰影</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 幫漢娜</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"靜音\" title=\"靜音\">🔊</button></div><div class=\"lab-stage\" data-stage><canvas class=\"lab-canvas\" data-canvas tabindex=\"0\" aria-label=\"陽光和陰影互動場景\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg\"><p class=\"lab-q\" data-q></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-res lab-hidden\" data-res></p><p class=\"lab-quote lab-hidden\" data-quote></p></div><div class=\"lab-ctrl\"><div class=\"lab-ops lab-hidden\" data-ops></div><div class=\"lab-secs lab-hidden\" data-secs><button type=\"button\" class=\"ck-ui-sec\" data-retry>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const g = canvas.getContext('2d');
  const qEl = root.querySelector('[data-q]');
  const choicesEl = root.querySelector('[data-choices]');
  const resEl = root.querySelector('[data-res]');
  const quoteEl = root.querySelector('[data-quote]');
  const opsEl = root.querySelector('[data-ops]');
  const secsEl = root.querySelector('[data-secs]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const muteBtn = root.querySelector('[data-mute]');
  const tabBtns = [...root.querySelectorAll('.ck-ui-tab')];

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STEPS = {
    1: {
      q: '太陽照了一陣子，石頭會怎樣？',
      choices: [
        { id: 'warm', icon: '☀️', text: '變暖' },
        { id: 'cold', icon: '❄️', text: '變冷' }
      ],
      answer: 'warm',
      opLabel: '天亮了',
      resOk: '猜對了！太陽讓石頭、沙子、草都變暖了！',
      resNo: '太陽讓石頭、沙子、草都變暖了！',
      quote: '課本說：太陽讓東西變暖。'
    },
    2: {
      q: '把雨傘放在沙子上，沙子會怎樣？',
      choices: [
        { id: 'cool', icon: '⛱️', text: '變涼' },
        { id: 'hot', icon: '🔥', text: '變更熱' }
      ],
      answer: 'cool',
      opLabel: '示範',
      resOk: '猜對了！陰影裡的沙子變涼了！',
      resNo: '陰影裡的沙子變涼了！',
      quote: '課本說：陰影處比較涼爽。'
    },
    3: {
      q: '怎樣讓漢娜涼快一點？',
      choices: [
        { id: 'shade', icon: '⛱️', text: '用雨傘遮住她' },
        { id: 'sun', icon: '☀️', text: '讓她站在太陽下' }
      ],
      answer: 'shade',
      opLabel: '示範',
      resOk: '猜對了！擋住陽光，就會涼快！',
      resNo: '擋住陽光，就會涼快！',
      quote: '課本說：雨傘遮擋住太陽，感覺更涼爽。'
    }
  };

  let W = 640, H = 360, dpr = 1;
  let step = 1, phase = 'guess', guess = null;
  let sunUp = 0, sunTarget = 0;
  let umbrellaX = 0.24, umbrellaTarget = null;
  let dragging = false, dragOffsetX = 0, demoActive = false;
  let t = 0, lastBeep = 0;
  const temp = { rock: 0.14, sand: 0.14, grass: 0.14, hannah: 0.92 };
  const shaded = { rock: false, sand: false, grass: false, hannah: false };
  const prevShaded = { rock: false, sand: false, grass: false, hannah: false };
  const clouds = [
    { x: 0.15, y: 0.16, s: 1.0, v: 0.008 },
    { x: 0.52, y: 0.23, s: 0.8, v: 0.006 },
    { x: 0.82, y: 0.12, s: 0.65, v: 0.01 }
  ];
  const pops = [];
  const particles = [];

  function beep(freq, dur, vol) {
    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled) return;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const o = ac.createOscillator();
    const gNode = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, now);
    gNode.gain.setValueAtTime(0.001, now);
    gNode.gain.linearRampToValueAtTime(vol || 0.08, now + 0.02);
    gNode.gain.exponentialRampToValueAtTime(0.001, now + (dur || 0.2));
    o.connect(gNode);
    gNode.connect(ac.destination);
    o.start(now);
    o.stop(now + (dur || 0.22));
  }

  function addPop(text, x, y, color) {
    pops.push({ text, x, y, color: color || '#1f555c', life: 1.4, max: 1.4 });
  }

  function burst(x, y, color) {
    if (reduced) return;
    const cols = [color, '#fff3b0', '#7fd1d8', '#f2a28a'];
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
      const sp = 28 + Math.random() * 44;
      particles.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 12,
        r: 3 + Math.random() * 3, c: cols[i % cols.length], life: 0.85, max: 0.85
      });
    }
  }

  function objLayout() {
    if (step === 3) {
      return {
        rock: 0.14, sand: 0.36, grass: 0.58, hannah: 0.83,
        groundY: H * 0.77, umbY: H * 0.44
      };
    }
    return {
      rock: 0.20, sand: 0.50, grass: 0.80, hannah: 1.4,
      groundY: H * 0.77, umbY: H * 0.44
    };
  }

  function umbRadius() {
    return Math.max(36, Math.min(64, W * 0.11));
  }

  function sunPos() {
    const sx = W * (0.94 - 0.10 * sunUp);
    const sy = H * (0.56 - 0.42 * sunUp);
    return { x: sx, y: sy };
  }

  function shadowInfo() {
    const L = objLayout();
    const ux = umbrellaX * W;
    const uy = L.umbY;
    const r = umbRadius();
    if (step === 1 || sunUp < 0.25) return { visible: false, x: ux, y: L.groundY, rx: r * 1.05, ry: r * 0.24 };
    const s = sunPos();
    const ratio = (L.groundY - uy) / Math.max(40, uy - s.y);
    const rawShift = (ux - s.x) * Math.min(0.32, ratio * 0.24);
    const shift = Math.max(-r * 0.85, Math.min(r * 0.85, rawShift));
    return {
      visible: true,
      x: ux + shift,
      y: L.groundY + Math.max(8, H * 0.03),
      rx: r * 1.08,
      ry: Math.max(12, r * 0.26)
    };
  }

  function umbrellaXForTarget(targetNormX) {
    const L = objLayout();
    const s = sunPos();
    const r = umbRadius();
    const tx = targetNormX * W;
    const ratio = Math.min(0.32, ((L.groundY - L.umbY) / Math.max(40, L.umbY - s.y)) * 0.24);
    const shift = Math.max(-r * 0.85, Math.min(r * 0.85, (tx - s.x) * ratio));
    return Math.max(0.12, Math.min(0.90, (tx - shift) / W));
  }

  function updateShaded() {
    const L = objLayout();
    const sh = shadowInfo();
    const keys = step === 3 ? ['rock', 'sand', 'grass', 'hannah'] : ['rock', 'sand', 'grass'];
    const tol = Math.max(sh.rx * 0.92, W * 0.085);
    ['rock', 'sand', 'grass', 'hannah'].forEach(k => {
      prevShaded[k] = shaded[k];
      if (!sh.visible || !keys.includes(k)) {
        shaded[k] = false;
      } else {
        shaded[k] = Math.abs(L[k] * W - sh.x) <= tol;
      }
    });
  }

  function updateMuteIcon() {
    const on = ctx.audio && ctx.audio.enabled;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', on ? '靜音' : '開啟聲音');
    muteBtn.setAttribute('title', on ? '靜音' : '開啟聲音');
  }

  function renderUI() {
    const cfg = STEPS[step];
    tabBtns.forEach(b => {
      const s = Number(b.dataset.step);
      const act = s === step;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;
    qEl.textContent = cfg.q;

    choicesEl.innerHTML = '';
    cfg.choices.forEach(ch => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-ui-choice' + (guess === ch.id ? ' is-selected' : '');
      b.textContent = ch.icon + ' ' + ch.text;
      b.disabled = phase === 'result';
      b.addEventListener('click', () => {
        if (phase === 'result') return;
        guess = ch.id;
        phase = 'act';
        beep(520, 0.14, 0.07);
        renderUI();
      }, { signal: ctx.signal });
      choicesEl.appendChild(b);
    });

    if (phase === 'guess') {
      opsEl.classList.add('lab-hidden');
      opsEl.innerHTML = '';
      secsEl.classList.add('lab-hidden');
      resEl.classList.add('lab-hidden');
      quoteEl.classList.add('lab-hidden');
    } else {
      opsEl.classList.remove('lab-hidden');
      opsEl.innerHTML = '';
      const opBtn = document.createElement('button');
      opBtn.type = 'button';
      opBtn.className = 'ck-ui-op' + (demoActive ? ' is-on' : '');
      opBtn.textContent = cfg.opLabel;
      opBtn.addEventListener('click', () => runDemo(), { signal: ctx.signal });
      opsEl.appendChild(opBtn);
      secsEl.classList.remove('lab-hidden');

      if (phase === 'result') {
        const ok = guess === cfg.answer;
        resEl.textContent = ok ? cfg.resOk : cfg.resNo;
        quoteEl.textContent = cfg.quote;
        resEl.classList.remove('lab-hidden');
        quoteEl.classList.remove('lab-hidden');
      } else {
        resEl.classList.add('lab-hidden');
        quoteEl.classList.add('lab-hidden');
      }
    }
    updateMuteIcon();
  }

  function enterStep(n, preserveTemps) {
    step = Math.max(1, Math.min(3, n));
    phase = 'guess';
    guess = null;
    demoActive = false;
    dragging = false;
    umbrellaTarget = null;
    pops.length = 0;
    if (step === 1) {
      sunUp = 0;
      sunTarget = 0;
      temp.rock = temp.sand = temp.grass = 0.14;
      umbrellaX = 0.24;
    } else if (step === 2) {
      sunUp = 1;
      sunTarget = 1;
      if (!preserveTemps) {
        temp.rock = 0.92; temp.sand = 0.92; temp.grass = 0.92;
      }
      umbrellaX = 0.20;
    } else {
      sunUp = 1;
      sunTarget = 1;
      if (!preserveTemps) {
        temp.rock = 0.92; temp.sand = 0.92; temp.grass = 0.92;
      }
      temp.hannah = 0.94;
      umbrellaX = 0.20;
    }
    updateShaded();
    renderUI();
  }

  function runDemo() {
    if (phase === 'guess') {
      guess = STEPS[step].answer;
      phase = 'act';
    }
    demoActive = true;
    if (step === 1) {
      sunTarget = 1;
      beep(660, 0.22, 0.08);
      addPop('暖暖～', W * 0.5, H * 0.45, '#e06b3d');
    } else if (step === 2) {
      const L = objLayout();
      umbrellaTarget = umbrellaXForTarget(L.sand);
      beep(440, 0.18, 0.07);
    } else {
      const L = objLayout();
      umbrellaTarget = umbrellaXForTarget(L.hannah);
      beep(480, 0.18, 0.07);
    }
    renderUI();
  }

  function reset() {
    enterStep(1, false);
  }

  function destroy() {
    dragging = false;
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    W = Math.max(300, Math.round(rect.width || 640));
    const ratio = W < 520 ? 0.80 : 0.56;
    H = Math.max(240, Math.min(520, Math.round(W * ratio)));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.style.height = H + 'px';
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function lerp(a, b, f) { return a + (b - a) * f; }
  function lerpColor(c1, c2, f) {
    const r = Math.round(lerp(c1[0], c2[0], f));
    const gr = Math.round(lerp(c1[1], c2[1], f));
    const b = Math.round(lerp(c1[2], c2[2], f));
    return `rgb(${r},${gr},${b})`;
  }

  function drawSky() {
    const sky = g.createLinearGradient(0, 0, 0, H * 0.78);
    sky.addColorStop(0, lerpColor([142, 168, 204], [116, 198, 240], sunUp));
    sky.addColorStop(0.65, lerpColor([206, 214, 228], [202, 238, 250], sunUp));
    sky.addColorStop(1, lerpColor([244, 222, 202], [255, 246, 214], sunUp));
    g.fillStyle = sky;
    g.fillRect(0, 0, W, H);

    clouds.forEach(cl => {
      const cx = ((cl.x + t * cl.v * (reduced ? 0 : 1)) % 1.25 - 0.12) * W;
      const cy = cl.y * H;
      const sc = cl.s * Math.min(1, W / 560) * 0.95;
      g.fillStyle = `rgba(255,255,255,${0.65 + 0.25 * sunUp})`;
      g.beginPath();
      g.arc(cx, cy, 20 * sc, 0, Math.PI * 2);
      g.arc(cx + 18 * sc, cy - 8 * sc, 22 * sc, 0, Math.PI * 2);
      g.arc(cx + 38 * sc, cy, 18 * sc, 0, Math.PI * 2);
      g.fill();
    });

    const s = sunPos();
    const sr = Math.max(24, Math.min(40, W * 0.062));
    if (sunUp > 0.15) {
      g.save();
      g.globalAlpha = Math.min(0.45, sunUp * 0.45);
      const glow = g.createRadialGradient(s.x, s.y, sr * 0.6, s.x, s.y, sr * 3.1);
      glow.addColorStop(0, '#ffe875');
      glow.addColorStop(1, 'rgba(255,232,117,0)');
      g.fillStyle = glow;
      g.beginPath();
      g.arc(s.x, s.y, sr * 3.1, 0, Math.PI * 2);
      g.fill();
      g.restore();

      g.save();
      g.globalAlpha = Math.min(0.28, (sunUp - 0.15) * 0.34);
      g.fillStyle = '#ffe56b';
      for (let i = 0; i < 6; i++) {
        const tx = W * (0.04 + i * 0.16);
        g.beginPath();
        g.moveTo(s.x - 10, s.y + 8);
        g.lineTo(tx - 16, H * 0.85);
        g.lineTo(tx + 24, H * 0.85);
        g.closePath();
        g.fill();
      }
      g.restore();
    }

    const sg = g.createRadialGradient(s.x - sr * 0.25, s.y - sr * 0.25, 2, s.x, s.y, sr);
    sg.addColorStop(0, '#fff7b8');
    sg.addColorStop(0.7, '#ffd23f');
    sg.addColorStop(1, '#f4a226');
    g.fillStyle = sg;
    g.beginPath();
    g.arc(s.x, s.y, sr, 0, Math.PI * 2);
    g.fill();

    // Hills
    g.fillStyle = lerpColor([144, 176, 152], [140, 200, 146], sunUp);
    g.beginPath();
    g.moveTo(0, H * 0.72);
    g.quadraticCurveTo(W * 0.25, H * 0.56, W * 0.55, H * 0.68);
    g.quadraticCurveTo(W * 0.82, H * 0.54, W, H * 0.66);
    g.lineTo(W, H);
    g.lineTo(0, H);
    g.closePath();
    g.fill();

    // Ground
    const gg = g.createLinearGradient(0, H * 0.69, 0, H);
    gg.addColorStop(0, lerpColor([162, 188, 134], [156, 214, 120], sunUp));
    gg.addColorStop(1, lerpColor([124, 154, 102], [116, 180, 92], sunUp));
    g.fillStyle = gg;
    g.fillRect(0, H * 0.69, W, H * 0.31);
  }

  function drawHeatWaves(x, y, val) {
    if (reduced || val < 0.58 || sunUp < 0.4) return;
    g.save();
    g.strokeStyle = `rgba(255,140,66,${(val - 0.5) * 0.8})`;
    g.lineWidth = 2.4;
    g.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      const ox = x + i * 14;
      const off = (t * 26 + i * 11) % 28;
      g.beginPath();
      for (let s = 0; s <= 18; s += 3) {
        const wy = y - 10 - off - s;
        const wx = ox + Math.sin((s + t * 8) * 0.35) * 4;
        if (s === 0) g.moveTo(wx, wy);
        else g.lineTo(wx, wy);
      }
      g.stroke();
    }
    g.restore();
  }

  function drawRock(x, y, val) {
    if (!shaded.rock) drawHeatWaves(x, y - 24, val);
    const rx = Math.max(30, Math.min(50, W * 0.08));
    const ry = rx * 0.58;
    const rg = g.createLinearGradient(x - rx * 0.5, y - ry * 1.4, x + rx * 0.5, y);
    rg.addColorStop(0, '#c2c9ce');
    rg.addColorStop(0.6, '#8d969d');
    rg.addColorStop(1, '#687178');
    g.fillStyle = rg;
    g.beginPath();
    g.moveTo(x - rx, y + 4);
    g.quadraticCurveTo(x - rx * 0.9, y - ry * 1.25, x - rx * 0.1, y - ry * 1.35);
    g.quadraticCurveTo(x + rx * 0.8, y - ry * 1.2, x + rx, y + 4);
    g.closePath();
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.28)';
    g.beginPath();
    g.ellipse(x - rx * 0.25, y - ry * 0.78, rx * 0.3, ry * 0.22, -0.25, 0, Math.PI * 2);
    g.fill();
  }

  function drawSand(x, y, val) {
    if (!shaded.sand) drawHeatWaves(x, y - 10, val);
    const rx = Math.max(38, Math.min(62, W * 0.105));
    const ry = rx * 0.38;
    const sg = g.createRadialGradient(x - 10, y - 6, 4, x, y, rx);
    sg.addColorStop(0, '#fce4a6');
    sg.addColorStop(0.7, '#ecc16e');
    sg.addColorStop(1, '#cf9d48');
    g.fillStyle = sg;
    g.beginPath();
    g.ellipse(x, y + 2, rx, ry, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(148,104,34,0.35)';
    for (let i = -2; i <= 2; i++) {
      g.beginPath();
      g.arc(x + i * rx * 0.25, y + (i % 2 === 0 ? -3 : 4), 2.1, 0, Math.PI * 2);
      g.fill();
    }
  }

  function drawGrass(x, y, val) {
    if (!shaded.grass) drawHeatWaves(x, y - 22, val);
    const rx = Math.max(36, Math.min(58, W * 0.098));
    g.fillStyle = '#5bb850';
    g.beginPath();
    g.ellipse(x, y + 4, rx, rx * 0.32, 0, 0, Math.PI * 2);
    g.fill();
    const sway = reduced ? 0 : Math.sin(t * 2.2) * 3;
    g.strokeStyle = '#3d9936';
    g.lineWidth = 4;
    g.lineCap = 'round';
    for (let i = -3; i <= 3; i++) {
      const bx = x + i * (rx * 0.22);
      const bh = 16 + (Math.abs(i) % 2) * 8;
      g.beginPath();
      g.moveTo(bx, y + 2);
      g.quadraticCurveTo(bx + i * 2, y - bh * 0.5, bx + sway + i * 3, y - bh);
      g.stroke();
    }
  }

  function drawHannah(x, y, val) {
    const isCool = val <= 0.38 || shaded.hannah;
    if (!shaded.hannah) drawHeatWaves(x, y - 62, val);
    const sc = Math.max(0.76, Math.min(1.05, W / 600));
    g.save();
    g.translate(x, y + 4);
    g.scale(sc, sc);
    // Shoes & legs
    g.strokeStyle = '#3b4a54';
    g.lineWidth = 8;
    g.lineCap = 'round';
    g.beginPath(); g.moveTo(-7, -20); g.lineTo(-9, -4); g.moveTo(7, -20); g.lineTo(9, -4); g.stroke();
    // Shirt
    g.fillStyle = '#56b4d3';
    g.beginPath(); g.roundRect(-16, -46, 32, 28, 8); g.fill();
    // Arms
    g.strokeStyle = '#f8d2b8';
    g.lineWidth = 7;
    g.beginPath(); g.moveTo(-16, -40); g.lineTo(-24, -26); g.moveTo(16, -40); g.lineTo(24, -26); g.stroke();
    // Head
    g.fillStyle = '#f8d2b8';
    g.beginPath(); g.arc(0, -60, 17, 0, Math.PI * 2); g.fill();
    // Red baseball cap
    g.fillStyle = '#e04f4f';
    g.beginPath(); g.arc(0, -64, 17.5, Math.PI, 0); g.fill();
    g.fillRect(-18, -66, 36, 5);
    g.beginPath(); g.ellipse(-18, -62, 13, 4.5, -0.1, 0, Math.PI * 2); g.fill();
    // Blush when hot
    if (!isCool) {
      g.fillStyle = 'rgba(242,92,92,0.55)';
      g.beginPath(); g.arc(-9, -56, 4.5, 0, Math.PI * 2); g.arc(9, -56, 4.5, 0, Math.PI * 2); g.fill();
    }
    // Eyes & blink
    const blink = !reduced && (t % 4.2) > 4.06;
    g.strokeStyle = '#1f3436';
    g.fillStyle = '#1f3436';
    g.lineWidth = 2.2;
    if (blink) {
      g.beginPath(); g.moveTo(-9, -60); g.lineTo(-4, -60); g.moveTo(4, -60); g.lineTo(9, -60); g.stroke();
    } else {
      g.beginPath(); g.arc(-6, -60, 2.3, 0, Math.PI * 2); g.arc(6, -60, 2.3, 0, Math.PI * 2); g.fill();
    }
    // Mouth
    g.beginPath();
    if (isCool) g.arc(0, -54, 6, 0.15, Math.PI - 0.15);
    else g.arc(0, -49, 5, Math.PI + 0.3, -0.3);
    g.stroke();
    // Sweat drop
    if (!isCool) {
      const dy = reduced ? 0 : Math.sin(t * 5) * 2;
      g.fillStyle = '#6ec8f5';
      g.beginPath();
      g.moveTo(16, -68 + dy);
      g.quadraticCurveTo(21, -60 + dy, 16, -57 + dy);
      g.quadraticCurveTo(11, -60 + dy, 16, -68 + dy);
      g.fill();
    }
    g.restore();
  }

  function tempColor(v) {
    if (v < 0.45) return lerpColor([62, 160, 232], [244, 198, 66], v / 0.45);
    return lerpColor([244, 198, 66], [232, 72, 62], (v - 0.45) / 0.55);
  }

  function drawThermometer(x, baseY, val, label) {
    const h = Math.max(54, Math.min(76, H * 0.2));
    const w = 14;
    const topY = baseY - h - 18;
    const col = tempColor(val);
    g.save();
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.strokeStyle = '#6b8285';
    g.lineWidth = 2;
    g.beginPath();
    g.roundRect(x - w / 2, topY, w, h, w / 2);
    g.fill();
    g.stroke();

    const fillH = Math.max(8, (h - 14) * val);
    g.fillStyle = col;
    g.beginPath();
    g.roundRect(x - 4, topY + h - 8 - fillH, 8, fillH + 4, 4);
    g.fill();

    g.beginPath();
    g.arc(x, topY + h - 2, 10, 0, Math.PI * 2);
    g.fillStyle = col;
    g.fill();
    g.strokeStyle = '#6b8285';
    g.stroke();

    g.font = `700 ${Math.max(18, Math.min(20, W * 0.036))}px system-ui, "Noto Sans TC", sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'top';
    g.fillStyle = '#1f3436';
    g.fillText(label, x, baseY + 18);
    g.restore();
  }

  function drawShadowAndUmbrella() {
    if (step === 1) return;
    const L = objLayout();
    const sh = shadowInfo();
    if (sh.visible) {
      g.save();
      g.fillStyle = 'rgba(20, 40, 46, 0.34)';
      g.beginPath();
      g.ellipse(sh.x, sh.y, sh.rx, sh.ry, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    const ux = umbrellaX * W;
    const uy = L.umbY + (dragging || reduced ? 0 : Math.sin(t * 2) * 2.5);
    const r = umbRadius();
    g.save();
    // Handle
    g.strokeStyle = '#7a5230';
    g.lineWidth = Math.max(5, r * 0.11);
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(ux, uy - r * 0.1);
    g.lineTo(ux, uy + r * 0.92);
    g.arc(ux - 8, uy + r * 0.92, 8, 0, Math.PI, false);
    g.stroke();
    // Canopy
    const cg = g.createLinearGradient(ux - r, uy - r * 0.5, ux + r, uy + r * 0.2);
    cg.addColorStop(0, '#1f555c');
    cg.addColorStop(0.5, '#2e7d87');
    cg.addColorStop(1, '#f28c70');
    g.fillStyle = cg;
    g.beginPath();
    g.arc(ux, uy, r, Math.PI, 0, false);
    for (let i = 3; i >= 0; i--) {
      const a2 = ux - r + (r * 2 * i) / 4;
      g.quadraticCurveTo(a2 + r * 0.25, uy - r * 0.16, a2, uy);
    }
    g.closePath();
    g.fill();
    g.strokeStyle = '#15393e';
    g.lineWidth = 2;
    g.stroke();
    // Highlight
    g.fillStyle = 'rgba(255,255,255,0.22)';
    g.beginPath();
    g.ellipse(ux - r * 0.35, uy - r * 0.48, r * 0.28, r * 0.16, -0.45, 0, Math.PI * 2);
    g.fill();
    // Drag cue ring when ready to drag
    if (phase === 'act' && !dragging) {
      g.strokeStyle = 'rgba(255,255,255,0.85)';
      g.lineWidth = 2.5;
      g.setLineDash([6, 5]);
      g.beginPath();
      g.arc(ux, uy - r * 0.22, r * 1.12, Math.PI * 1.08, Math.PI * 1.92);
      g.stroke();
    }
    g.restore();
  }

  function drawPopsAndParticles() {
    particles.forEach(p => {
      g.save();
      g.globalAlpha = Math.max(0, p.life / p.max);
      g.fillStyle = p.c;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });
    pops.forEach(p => {
      const prog = 1 - p.life / p.max;
      const sc = prog < 0.2 ? 0.6 + prog * 2.4 : 1.08 - (prog - 0.2) * 0.2;
      g.save();
      g.globalAlpha = Math.min(1, p.life * 1.6);
      g.translate(p.x, p.y - prog * 26);
      g.scale(sc, sc);
      g.font = '800 24px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 5;
      g.strokeStyle = '#ffffff';
      g.strokeText(p.text, 0, 0);
      g.fillStyle = p.color;
      g.fillText(p.text, 0, 0);
      g.restore();
    });
  }

  function draw() {
    g.clearRect(0, 0, W, H);
    drawSky();
    const L = objLayout();
    // Draw ground shadow first under items/umbrella pole
    const sh = shadowInfo();
    if (sh.visible) {
      g.fillStyle = 'rgba(18, 38, 44, 0.28)';
      g.beginPath();
      g.ellipse(sh.x, sh.y, sh.rx, sh.ry, 0, 0, Math.PI * 2);
      g.fill();
    }

    drawRock(L.rock * W, L.groundY, temp.rock);
    drawSand(L.sand * W, L.groundY, temp.sand);
    drawGrass(L.grass * W, L.groundY, temp.grass);
    if (step === 3) drawHannah(L.hannah * W, L.groundY, temp.hannah);

    const thermOff = step === 3 ? -Math.max(22, W * 0.05) : -Math.max(28, W * 0.065);
    drawThermometer(L.rock * W, L.groundY + thermOff * 0.55, temp.rock, '石頭');
    drawThermometer(L.sand * W, L.groundY + thermOff * 0.45, temp.sand, '沙子');
    drawThermometer(L.grass * W, L.groundY + thermOff * 0.55, temp.grass, '草地');
    if (step === 3) drawThermometer(L.hannah * W + Math.min(34, W * 0.075), L.groundY + thermOff * 0.55, temp.hannah, '漢娜');

    drawShadowAndUmbrella();
    drawPopsAndParticles();
  }

  function tick(dtMs) {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    t += dt;

    if (Math.abs(sunTarget - sunUp) > 0.002) {
      sunUp = lerp(sunUp, sunTarget, Math.min(1, dt * 1.9));
    } else {
      sunUp = sunTarget;
    }

    if (umbrellaTarget !== null) {
      const diff = umbrellaTarget - umbrellaX;
      if (Math.abs(diff) < 0.005) {
        umbrellaX = umbrellaTarget;
        umbrellaTarget = null;
      } else {
        umbrellaX += diff * Math.min(1, dt * 4.5);
      }
    }

    updateShaded();
    const rate = dt / 2.6;
    const keys = step === 3 ? ['rock', 'sand', 'grass', 'hannah'] : ['rock', 'sand', 'grass'];
    const L = objLayout();
    keys.forEach(k => {
      const goal = sunUp < 0.3 ? 0.14 : (shaded[k] ? 0.12 : 0.94);
      if (temp[k] < goal) temp[k] = Math.min(goal, temp[k] + rate);
      else if (temp[k] > goal) temp[k] = Math.max(goal, temp[k] - rate);

      if (shaded[k] && !prevShaded[k] && t - lastBeep > 0.25) {
        lastBeep = t;
        beep(580, 0.16, 0.06);
        addPop('涼涼～', L[k] * W, L.groundY - 76, '#1f555c');
        burst(L[k] * W, L.groundY - 36, '#7fd1d8');
      }
    });

    // Advance steps to result state when goal achieved
    if (phase === 'act') {
      if (step === 1 && sunUp > 0.9 && temp.rock >= 0.8 && temp.sand >= 0.8 && temp.grass >= 0.8) {
        phase = 'result';
        beep(740, 0.24, 0.08);
        burst(W * 0.5, H * 0.52, '#ffd23f');
        renderUI();
      } else if (step === 2 && shaded.sand && temp.sand <= 0.3) {
        phase = 'result';
        beep(740, 0.24, 0.08);
        burst(L.sand * W, L.groundY - 30, '#7fd1d8');
        renderUI();
      } else if (step === 3 && shaded.hannah && temp.hannah <= 0.3) {
        phase = 'result';
        beep(780, 0.28, 0.08);
        burst(L.hannah * W, L.groundY - 50, '#f2a28a');
        addPop('好涼快！', L.hannah * W, L.groundY - 96, '#1f555c');
        renderUI();
      }
    }

    for (let i = pops.length - 1; i >= 0; i--) {
      pops[i].life -= dt;
      if (pops[i].life <= 0) pops.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 80 * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    draw();
  }

  function pointerToCanvas(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  canvas.addEventListener('pointerdown', e => {
    if (step === 1 || phase === 'guess') return;
    const p = pointerToCanvas(e);
    const L = objLayout();
    const ux = umbrellaX * W;
    const r = umbRadius();
    if (Math.hypot(p.x - ux, p.y - L.umbY) <= r * 1.35 || (p.y >= L.umbY - r && p.y <= L.groundY && Math.abs(p.x - ux) <= r * 1.1)) {
      dragging = true;
      umbrellaTarget = null;
      dragOffsetX = p.x - ux;
      canvas.classList.add('is-dragging');
      canvas.setPointerCapture(e.pointerId);
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    const p = pointerToCanvas(e);
    umbrellaX = Math.max(0.10, Math.min(0.92, (p.x - dragOffsetX) / W));
  }, { signal: ctx.signal });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    canvas.classList.remove('is-dragging');
  }
  canvas.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  canvas.addEventListener('keydown', e => {
    if (phase === 'guess') return;
    if (e.key === 'ArrowLeft') { umbrellaTarget = null; umbrellaX = Math.max(0.10, umbrellaX - 0.04); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { umbrellaTarget = null; umbrellaX = Math.min(0.92, umbrellaX + 0.04); e.preventDefault(); }
    else if (e.key === 'Enter' || e.key === ' ') { runDemo(); e.preventDefault(); }
  }, { signal: ctx.signal });

  tabBtns.forEach(b => b.addEventListener('click', () => enterStep(Number(b.dataset.step), false), { signal: ctx.signal }));
  prevBtn.addEventListener('click', () => enterStep(step - 1, false), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => enterStep(step + 1, step === 1), { signal: ctx.signal });
  retryBtn.addEventListener('click', () => enterStep(step, false), { signal: ctx.signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) ctx.audio.setEnabled(!ctx.audio.enabled);
    updateMuteIcon();
  }, { signal: ctx.signal });

  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  ctx.signal.addEventListener('abort', () => ro.disconnect(), { once: true });

  resize();
  if (ctx.shot === 'poster') {
    step = 2; phase = 'result'; guess = 'cool'; sunUp = 1; sunTarget = 1;
    const L = objLayout();
    umbrellaX = umbrellaXForTarget(L.sand);
    temp.rock = 0.92; temp.sand = 0.16; temp.grass = 0.90;
    updateShaded();
    renderUI();
    draw();
  } else {
    enterStep(1, false);
  }

  ctx.onTick(tick);

  (window.__labs ||= {})['L1_shade'] = {
    setStep: n => enterStep(n, false),
    setParam: (k, v) => {
      if (k === 'umbrellaX') { umbrellaTarget = null; umbrellaX = Math.max(0.05, Math.min(0.95, Number(v))); updateShaded(); }
      else if (k === 'sunUp') { sunUp = sunTarget = Number(v); updateShaded(); }
    },
    run: () => runDemo(),
    state: () => ({
      step, phase, guess,
      sunUp: Number(sunUp.toFixed(2)),
      umbrellaX: Number(umbrellaX.toFixed(3)),
      shaded: { ...shaded },
      temp: {
        rock: Number(temp.rock.toFixed(2)),
        sand: Number(temp.sand.toFixed(2)),
        grass: Number(temp.grass.toFixed(2)),
        hannah: Number(temp.hannah.toFixed(2))
      }
    })
  };

  return { reset, destroy };
}
