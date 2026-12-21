export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1;min-width:0}.lab .ck-ui-tab{flex:1;min-width:0;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:6px 8px}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#e9f2f2;margin-bottom:12px}.lab-canvas{display:block;width:100%;height:auto;touch-action:none;outline:none}.lab-canvas:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}.lab-bottom{display:grid;grid-template-columns:1.15fr 0.85fr;gap:12px;align-items:stretch}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:14px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-question{font-size:24px;line-height:1.3;font-weight:700;color:var(--text);margin:0}.lab-hint{font-size:18px;line-height:1.35;color:var(--muted);margin:0}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-choice{flex:1 1 110px;min-height:54px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}.lab-result-box{background:var(--primary-soft);border:1px solid var(--border);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:6px}.lab-result-verdict{font-size:20px;font-weight:700;color:var(--primary);margin:0}.lab-result-text{font-size:22px;font-weight:700;color:var(--text);line-height:1.3;margin:0}.lab-quote{font-size:17px;color:var(--muted);line-height:1.35;margin:0;padding-top:6px;border-top:1px dashed var(--border)}.lab-ctrl-group{display:flex;flex-direction:column;gap:8px}.lab-op-row{display:flex;flex-wrap:nowrap;gap:6px}.lab-op-row .ck-ui-op{flex:1;min-width:0;min-height:52px;white-space:nowrap;padding:6px 6px}.lab .ck-ui-sec{width:100%;min-height:50px;white-space:nowrap}.lab .ck-ui-nav{margin-top:auto;display:flex;gap:8px;padding-top:4px}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1;min-height:52px;white-space:nowrap}.lab-hidden{display:none !important}@media (max-width:559px){.lab{padding:10px}.lab-bottom{grid-template-columns:1fr}.lab-question{font-size:22px}.lab-result-text{font-size:20px}}@media (max-width:520px){.lab .ck-ui-tab{font-size:12px;padding:6px 4px}.lab-op-row .ck-ui-op{font-size:13px;padding:6px 4px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\">① 看遠</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\">② 老花</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\">③ 雙焦</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" tabindex=\"0\" aria-label=\"看遠看近雙焦眼鏡互動場景，可上下拖曳視線點\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-card\" data-role=\"msg-card\"><p class=\"lab-question\" data-role=\"question\"></p><p class=\"lab-hint\" data-role=\"hint\"></p><div class=\"lab-choices\" data-role=\"choices\"></div><div class=\"lab-result-box lab-hidden\" data-role=\"result-box\"><p class=\"lab-result-verdict\" data-role=\"verdict\"></p><p class=\"lab-result-text\" data-role=\"result-text\"></p><p class=\"lab-quote\" data-role=\"quote\"></p></div></div><div class=\"lab-card\" data-role=\"ctrl-card\"><div class=\"lab-ctrl-group lab-hidden\" data-role=\"ops-panel\"><div class=\"lab-op-row\" data-role=\"gaze-ops\"><button type=\"button\" class=\"ck-ui-op\" data-gaze=\"far\">⬆️ 看遠方</button><button type=\"button\" class=\"ck-ui-op\" data-gaze=\"near\">⬇️ 看書本</button><button type=\"button\" class=\"ck-ui-op\" data-role=\"demo\">✨ 示範</button></div><div class=\"lab-op-row\" data-role=\"glasses-ops\"><button type=\"button\" class=\"ck-ui-op\" data-glasses=\"far\">看遠眼鏡</button><button type=\"button\" class=\"ck-ui-op\" data-glasses=\"reading\">老花眼鏡</button><button type=\"button\" class=\"ck-ui-op\" data-glasses=\"bifocal\">雙焦眼鏡</button></div><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const signal = ctx.signal;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEPS = {
    1: {
      defaultGlasses: 'far',
      question: '戴這副眼鏡看招牌，會怎樣？',
      hintGuess: '先猜一猜，再拖動小眼睛！',
      hintAct: '上下拖動小眼睛，看招牌和書本。',
      choices: [
        { id: 'clear', label: '✨ 清楚' },
        { id: 'blurry', label: '🌫️ 模糊' }
      ],
      answer: 'clear',
      result: '看遠眼鏡：招牌清楚，書本模糊！',
      quote: '課本說：「艾瑞卡阿姨戴著一副能讓她看清遠處物體的眼鏡。」'
    },
    2: {
      defaultGlasses: 'reading',
      question: '戴老花眼鏡看書，會怎樣？',
      hintGuess: '先猜一猜，再拖動小眼睛！',
      hintAct: '上下拖動小眼睛，看招牌和書本。',
      choices: [
        { id: 'clear', label: '✨ 清楚' },
        { id: 'blurry', label: '🌫️ 模糊' }
      ],
      answer: 'clear',
      result: '老花眼鏡：書本清楚，招牌模糊！',
      quote: '課本說：「她需要另一副不同的眼鏡——老花眼鏡，才能對焦看清近處的文字。」'
    },
    3: {
      defaultGlasses: 'bifocal',
      question: '雙焦眼鏡哪一半用來看書？',
      hintGuess: '先猜一猜，再拖動小眼睛！',
      hintAct: '往上透過上半看，往下透過下半看。',
      choices: [
        { id: 'bottom', label: '⬇️ 下半' },
        { id: 'top', label: '⬆️ 上半' }
      ],
      answer: 'bottom',
      result: '上半看遠，下半看近！',
      quote: '課本說：「每個鏡片的下半部分可以幫助眼睛對焦近處的物體。每個鏡片的上半部分則可以幫助眼睛對焦遠處的物體。」'
    }
  };

  const els = {
    stage: root.querySelector('[data-role="stage"]'),
    canvas: root.querySelector('[data-role="canvas"]'),
    mute: root.querySelector('[data-role="mute"]'),
    tabs: Array.from(root.querySelectorAll('.ck-ui-tab')),
    question: root.querySelector('[data-role="question"]'),
    hint: root.querySelector('[data-role="hint"]'),
    choices: root.querySelector('[data-role="choices"]'),
    resultBox: root.querySelector('[data-role="result-box"]'),
    verdict: root.querySelector('[data-role="verdict"]'),
    resultText: root.querySelector('[data-role="result-text"]'),
    quote: root.querySelector('[data-role="quote"]'),
    opsPanel: root.querySelector('[data-role="ops-panel"]'),
    gazeBtns: Array.from(root.querySelectorAll('[data-gaze]')),
    glassesBtns: Array.from(root.querySelectorAll('[data-glasses]')),
    demo: root.querySelector('[data-role="demo"]'),
    retry: root.querySelector('[data-role="retry"]'),
    prev: root.querySelector('[data-role="prev"]'),
    next: root.querySelector('[data-role="next"]')
  };

  const g = els.canvas.getContext('2d');
  const sharpCanvas = document.createElement('canvas');
  const sharpCtx = sharpCanvas.getContext('2d');
  const blurCanvas = document.createElement('canvas');
  const blurCtx = blurCanvas.getContext('2d');

  let cssW = 640;
  let cssH = 400;
  let dpr = 1;
  let layout = {};
  let sceneDirty = true;

  let state = {
    step: 1,
    phase: 'guess', // 'guess' | 'act' | 'result'
    guess: null,
    glasses: 'far',
    gaze: 'far',
    seen: []
  };

  // Visual animation state
  let time = 0;
  let eyeNormY = 0.28; // 0.28 = far, 0.72 = near
  let targetEyeNormY = 0.28;
  let dragging = false;
  let demoTimer = 0;
  let demoStage = 0;
  let blinkTimer = 2.5;
  let blinkAmt = 0;
  let particles = [];
  let popups = [];
  let markers = {}; // step -> { far: bool, near: bool }
  let shakeTime = 0;

  function isSharp(glasses) {
    if (glasses === 'far') return { sharpFar: true, sharpNear: false };
    if (glasses === 'reading') return { sharpFar: false, sharpNear: true };
    return { sharpFar: true, sharpNear: true };
  }

  function playTone(freq, dur, type = 'sine', vol = 0.08) {
    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled) return;
    try {
      const t = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(vol, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    } catch (_) {}
  }

  function playPop(sharp) {
    if (sharp) {
      playTone(660, 0.14, 'triangle', 0.09);
      setTimeout(() => playTone(880, 0.18, 'sine', 0.07), 55);
    } else {
      playTone(230, 0.18, 'sine', 0.06);
    }
  }

  function addPopup(text, x, y, color) {
    if (reducedMotion) return;
    popups.push({ text, x, y, color, life: 1.0, maxLife: 1.0 });
  }

  function addBurst(x, y, color) {
    if (reducedMotion) return;
    const colors = [color, '#ffd166', '#6ec6ca', '#f2a28a', '#ffffff'];
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
      const spd = 40 + Math.random() * 80;
      particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        r: 3 + Math.random() * 4,
        color: colors[i % colors.length],
        life: 0.65 + Math.random() * 0.25,
        maxLife: 0.9
      });
    }
  }

  function computeLayout() {
    const compact = cssW < 500;
    const lensGap = compact ? cssW * 0.055 : cssW * 0.065;
    const lensW = Math.min((cssW * 0.86 - lensGap) / 2, compact ? cssW * 0.41 : 220);
    const lensH = Math.min(cssH * 0.72, lensW * 0.88);
    const cx = cssW / 2;
    const cy = cssH * 0.5;
    const leftX = cx - lensGap / 2 - lensW;
    const rightX = cx + lensGap / 2;
    const topY = cy - lensH / 2;
    const splitY = cy + lensH * 0.04;
    const farY = Math.max(58, cy - lensH * 0.27);
    const nearY = Math.min(cssH - 58, cy + lensH * 0.3);
    layout = {
      compact,
      cx, cy, lensW, lensH, lensGap,
      leftX, rightX, topY, splitY,
      lensRadius: Math.min(lensW, lensH) * 0.36,
      farY, nearY,
      posterW: Math.min(cssW * 0.68, 340),
      posterH: Math.min(cssH * 0.38, 150),
      posterY: cssH * 0.06,
      bookW: Math.min(cssW * 0.72, 370),
      bookH: Math.min(cssH * 0.36, 148),
      bookY: cssH * 0.58
    };
  }

  function roundRectPath(c, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.arcTo(x + w, y, x + w, y + h, rr);
    c.arcTo(x + w, y + h, x, y + h, rr);
    c.arcTo(x, y + h, x, y, rr);
    c.arcTo(x, y, x + w, y, rr);
    c.closePath();
  }

  function drawSceneContent(c, w, h, catBlink) {
    // Wall background gradient (warm storybook indoor room)
    const wall = c.createLinearGradient(0, 0, 0, h);
    wall.addColorStop(0, '#eaf4f4');
    wall.addColorStop(0.55, '#f6f1e6');
    wall.addColorStop(1, '#e7dcc8');
    c.fillStyle = wall;
    c.fillRect(0, 0, w, h);

    // Subtle wallpaper vertical stripes
    c.fillStyle = 'rgba(31, 85, 92, 0.03)';
    for (let x = 0; x < w; x += 36) {
      c.fillRect(x, 0, 14, h * 0.56);
    }

    // Wainscoting / wooden shelf divider behind
    c.fillStyle = '#d9cbb3';
    c.fillRect(0, h * 0.52, w, 8);
    c.fillStyle = '#cbb99d';
    c.fillRect(0, h * 0.52 + 8, w, 3);

    // Window sunlight beam
    const sun = c.createLinearGradient(w * 0.1, 0, w * 0.7, h);
    sun.addColorStop(0, 'rgba(255, 250, 220, 0.35)');
    sun.addColorStop(1, 'rgba(255, 250, 220, 0)');
    c.fillStyle = sun;
    c.beginPath();
    c.moveTo(w * 0.05, 0);
    c.lineTo(w * 0.38, 0);
    c.lineTo(w * 0.72, h);
    c.lineTo(w * 0.28, h);
    c.closePath();
    c.fill();

    // --- FAR: Carnival Poster ---
    const pw = layout.posterW;
    const ph = layout.posterH;
    const px = (w - pw) / 2;
    const py = layout.posterY;

    // Poster drop shadow
    c.fillStyle = 'rgba(31, 52, 54, 0.14)';
    roundRectPath(c, px + 4, py + 6, pw, ph, 12);
    c.fill();

    // Poster wooden frame
    const frameGrad = c.createLinearGradient(px, py, px, py + ph);
    frameGrad.addColorStop(0, '#c78c56');
    frameGrad.addColorStop(1, '#9d6437');
    c.fillStyle = frameGrad;
    roundRectPath(c, px - 6, py - 6, pw + 12, ph + 12, 14);
    c.fill();

    // Poster inner sky background
    const pSky = c.createLinearGradient(px, py, px, py + ph);
    pSky.addColorStop(0, '#9bd7f2');
    pSky.addColorStop(1, '#dff4ff');
    c.fillStyle = pSky;
    roundRectPath(c, px, py, pw, ph, 9);
    c.fill();

    // Carnival awning stripes at top of poster
    c.save();
    roundRectPath(c, px, py, pw, ph, 9);
    c.clip();
    const stripeW = pw / 10;
    for (let i = 0; i < 10; i++) {
      c.fillStyle = i % 2 === 0 ? '#e86f51' : '#fff8ec';
      c.fillRect(px + i * stripeW, py, stripeW, ph * 0.15);
      c.beginPath();
      c.arc(px + i * stripeW + stripeW / 2, py + ph * 0.15, stripeW / 2, 0, Math.PI);
      c.fill();
    }

    // Big Carnival Balloon (left-center)
    const bx = px + pw * 0.34;
    const by = py + ph * 0.56;
    const br = Math.min(pw, ph) * 0.28;
    // String
    c.strokeStyle = '#5e7376';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(bx, by + br * 1.12);
    c.quadraticCurveTo(bx - 5, by + br * 1.5, bx + 2, by + br * 1.8);
    c.stroke();
    // Balloon body
    const bGrad = c.createRadialGradient(bx - br * 0.3, by - br * 0.3, br * 0.15, bx, by, br * 1.15);
    bGrad.addColorStop(0, '#ff8f7a');
    bGrad.addColorStop(0.7, '#e6493d');
    bGrad.addColorStop(1, '#b82924');
    c.fillStyle = bGrad;
    c.beginPath();
    c.ellipse(bx, by, br * 0.88, br * 1.05, 0, 0, Math.PI * 2);
    c.fill();
    // Balloon stripe
    c.fillStyle = 'rgba(255, 224, 130, 0.78)';
    c.beginPath();
    c.ellipse(bx, by, br * 0.32, br * 1.02, 0, 0, Math.PI * 2);
    c.fill();
    // Balloon knot & highlight
    c.fillStyle = '#b82924';
    c.beginPath();
    c.moveTo(bx - 5, by + br * 1.04);
    c.lineTo(bx + 5, by + br * 1.04);
    c.lineTo(bx + 7, by + br * 1.16);
    c.lineTo(bx - 7, by + br * 1.16);
    c.closePath();
    c.fill();
    c.fillStyle = 'rgba(255,255,255,0.65)';
    c.beginPath();
    c.ellipse(bx - br * 0.36, by - br * 0.36, br * 0.16, br * 0.3, -0.4, 0, Math.PI * 2);
    c.fill();

    // Two Carnival Tickets (right side)
    const drawTicket = (tx, ty, tw, th, rot, fill, starColor) => {
      c.save();
      c.translate(tx, ty);
      c.rotate(rot);
      c.fillStyle = 'rgba(0,0,0,0.12)';
      roundRectPath(c, -tw / 2 + 2, -th / 2 + 3, tw, th, 6);
      c.fill();
      c.fillStyle = fill;
      c.strokeStyle = '#9d6437';
      c.lineWidth = 2;
      roundRectPath(c, -tw / 2, -th / 2, tw, th, 6);
      c.fill();
      c.stroke();
      // Dashed tear line
      c.setLineDash([4, 3]);
      c.strokeStyle = 'rgba(157,100,55,0.55)';
      c.beginPath();
      c.moveTo(tw * 0.22, -th / 2 + 4);
      c.lineTo(tw * 0.22, th / 2 - 4);
      c.stroke();
      c.setLineDash([]);
      // Star icon
      c.fillStyle = starColor;
      c.beginPath();
      const sx = -tw * 0.14;
      const sr = Math.min(tw, th) * 0.22;
      for (let i = 0; i < 5; i++) {
        const a1 = -Math.PI / 2 + (i * Math.PI * 2) / 5;
        const a2 = a1 + Math.PI / 5;
        if (i === 0) c.moveTo(sx + Math.cos(a1) * sr, Math.sin(a1) * sr);
        else c.lineTo(sx + Math.cos(a1) * sr, Math.sin(a1) * sr);
        c.lineTo(sx + Math.cos(a2) * sr * 0.45, Math.sin(a2) * sr * 0.45);
      }
      c.closePath();
      c.fill();
      c.restore();
    };
    const tw = Math.min(pw * 0.28, 84);
    const th = tw * 0.56;
    drawTicket(px + pw * 0.67, py + ph * 0.5, tw, th, -0.14, '#ffe17d', '#e66c37');
    drawTicket(px + pw * 0.72, py + ph * 0.68, tw, th, 0.11, '#b6ebd8', '#1f555c');
    c.restore();

    // --- NEAR: Aunt Erica's Open Book ---
    const bw = layout.bookW;
    const bh = layout.bookH;
    const bkx = (w - bw) / 2;
    const bky = layout.bookY;

    // Hands holding the book
    const drawHand = (hx, hy, flip) => {
      c.save();
      c.translate(hx, hy);
      c.scale(flip, 1);
      // Sleeve cuff
      c.fillStyle = '#5c8f96';
      roundRectPath(c, -26, 20, 48, 50, 14);
      c.fill();
      // Palm/thumb
      const skin = c.createRadialGradient(-4, 2, 4, 0, 6, 30);
      skin.addColorStop(0, '#f9d5bb');
      skin.addColorStop(1, '#e8b08e');
      c.fillStyle = skin;
      roundRectPath(c, -18, -14, 34, 46, 14);
      c.fill();
      c.strokeStyle = 'rgba(140,86,56,0.28)';
      c.lineWidth = 1.5;
      c.stroke();
      c.restore();
    };
    drawHand(bkx - 4, bky + bh * 0.55, 1);
    drawHand(bkx + bw + 4, bky + bh * 0.55, -1);

    // Book shadow & cover
    c.fillStyle = 'rgba(31, 52, 54, 0.18)';
    roundRectPath(c, bkx + 4, bky + 8, bw, bh, 12);
    c.fill();

    const coverGrad = c.createLinearGradient(bkx, bky, bkx, bky + bh);
    coverGrad.addColorStop(0, '#2a6f77');
    coverGrad.addColorStop(1, '#1f555c');
    c.fillStyle = coverGrad;
    roundRectPath(c, bkx - 6, bky - 5, bw + 12, bh + 12, 12);
    c.fill();

    // Left & right pages
    const pageGrad = c.createLinearGradient(bkx, bky, bkx + bw, bky);
    pageGrad.addColorStop(0, '#fffdf7');
    pageGrad.addColorStop(0.47, '#f7f1e1');
    pageGrad.addColorStop(0.5, '#dfd4be');
    pageGrad.addColorStop(0.53, '#f7f1e1');
    pageGrad.addColorStop(1, '#fffdf7');
    c.fillStyle = pageGrad;
    roundRectPath(c, bkx, bky, bw, bh, 8);
    c.fill();

    // Cute Cat illustration on left page
    const catX = bkx + bw * 0.25;
    const catY = bky + bh * 0.54;
    const catR = Math.min(bw * 0.13, bh * 0.3);
    // Body
    c.fillStyle = '#f2a65a';
    c.beginPath();
    c.ellipse(catX, catY + catR * 0.9, catR * 0.72, catR * 0.65, 0, 0, Math.PI * 2);
    c.fill();
    // Ears
    c.beginPath();
    c.moveTo(catX - catR * 0.75, catY - catR * 0.35);
    c.lineTo(catX - catR * 0.88, catY - catR * 1.05);
    c.lineTo(catX - catR * 0.2, catY - catR * 0.7);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(catX + catR * 0.75, catY - catR * 0.35);
    c.lineTo(catX + catR * 0.88, catY - catR * 1.05);
    c.lineTo(catX + catR * 0.2, catY - catR * 0.7);
    c.closePath();
    c.fill();
    // Inner ears
    c.fillStyle = '#f4b6c2';
    c.beginPath();
    c.moveTo(catX - catR * 0.66, catY - catR * 0.45);
    c.lineTo(catX - catR * 0.75, catY - catR * 0.88);
    c.lineTo(catX - catR * 0.32, catY - catR * 0.64);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(catX + catR * 0.66, catY - catR * 0.45);
    c.lineTo(catX + catR * 0.75, catY - catR * 0.88);
    c.lineTo(catX + catR * 0.32, catY - catR * 0.64);
    c.closePath();
    c.fill();
    // Head
    c.fillStyle = '#f4b266';
    c.beginPath();
    c.ellipse(catX, catY, catR * 0.92, catR * 0.76, 0, 0, Math.PI * 2);
    c.fill();
    // Eyes
    c.fillStyle = '#2d3436';
    if (catBlink > 0.5) {
      c.strokeStyle = '#2d3436';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(catX - catR * 0.42, catY - catR * 0.08);
      c.lineTo(catX - catR * 0.18, catY - catR * 0.08);
      c.moveTo(catX + catR * 0.18, catY - catR * 0.08);
      c.lineTo(catX + catR * 0.42, catY - catR * 0.08);
      c.stroke();
    } else {
      c.beginPath();
      c.arc(catX - catR * 0.3, catY - catR * 0.1, catR * 0.12, 0, Math.PI * 2);
      c.arc(catX + catR * 0.3, catY - catR * 0.1, catR * 0.12, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(catX - catR * 0.33, catY - catR * 0.14, catR * 0.04, 0, Math.PI * 2);
      c.arc(catX + catR * 0.27, catY - catR * 0.14, catR * 0.04, 0, Math.PI * 2);
      c.fill();
    }
    // Nose & smile
    c.fillStyle = '#e07a5f';
    c.beginPath();
    c.arc(catX, catY + catR * 0.1, catR * 0.09, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#5e4332';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(catX - catR * 0.14, catY + catR * 0.24);
    c.quadraticCurveTo(catX, catY + catR * 0.34, catX + catR * 0.14, catY + catR * 0.24);
    c.stroke();
    // Whiskers
    c.beginPath();
    c.moveTo(catX - catR * 0.52, catY + catR * 0.08);
    c.lineTo(catX - catR * 0.92, catY + catR * 0.02);
    c.moveTo(catX - catR * 0.52, catY + catR * 0.18);
    c.lineTo(catX - catR * 0.9, catY + catR * 0.24);
    c.moveTo(catX + catR * 0.52, catY + catR * 0.08);
    c.lineTo(catX + catR * 0.92, catY + catR * 0.02);
    c.moveTo(catX + catR * 0.52, catY + catR * 0.18);
    c.lineTo(catX + catR * 0.9, catY + catR * 0.24);
    c.stroke();

    // Right page: neat gray lines representing text
    const lx = bkx + bw * 0.57;
    const lw = bw * 0.34;
    c.fillStyle = '#4e6366';
    const lineH = Math.max(6, bh * 0.055);
    const gap = Math.max(12, bh * 0.13);
    const widths = [0.95, 1.0, 0.88, 0.96, 0.72];
    widths.forEach((f, idx) => {
      roundRectPath(c, lx, bky + bh * 0.2 + idx * gap, lw * f, lineH, lineH / 2);
      c.fill();
    });
  }

  function rebuildSceneBuffers() {
    sharpCanvas.width = Math.max(1, Math.round(cssW * dpr));
    sharpCanvas.height = Math.max(1, Math.round(cssH * dpr));
    sharpCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawSceneContent(sharpCtx, cssW, cssH, blinkAmt);

    blurCanvas.width = sharpCanvas.width;
    blurCanvas.height = sharpCanvas.height;
    blurCtx.setTransform(1, 0, 0, 1, 0, 0);
    blurCtx.clearRect(0, 0, blurCanvas.width, blurCanvas.height);

    const blurPx = Math.round(Math.max(5, Math.min(9, cssW * 0.014)) * dpr);
    if ('filter' in blurCtx) {
      blurCtx.filter = `blur(${blurPx}px)`;
      blurCtx.drawImage(sharpCanvas, 0, 0);
      blurCtx.filter = 'none';
    } else {
      // Fallback downscale-upscale blur
      const tmp = document.createElement('canvas');
      const scale = 0.12;
      tmp.width = Math.max(1, Math.round(sharpCanvas.width * scale));
      tmp.height = Math.max(1, Math.round(sharpCanvas.height * scale));
      const tctx = tmp.getContext('2d');
      tctx.drawImage(sharpCanvas, 0, 0, tmp.width, tmp.height);
      blurCtx.imageSmoothingEnabled = true;
      blurCtx.drawImage(tmp, 0, 0, blurCanvas.width, blurCanvas.height);
    }
    sceneDirty = false;
  }

  function traceLensPath(c, x, y, w, h, r) {
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r + 6);
    c.arcTo(x, y + h, x, y, r + 6);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function drawFrame() {
    if (sceneDirty) rebuildSceneBuffers();

    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cssW, cssH);

    // 1. Outside lenses: always blurry
    g.drawImage(blurCanvas, 0, 0, cssW, cssH);

    const { leftX, rightX, topY, lensW, lensH, lensRadius, splitY, cx, cy } = layout;
    const sharpness = isSharp(state.glasses);

    // 2. Inside lenses: sharp or blurry per top (far) and bottom (near)
    g.save();
    g.beginPath();
    traceLensPath(g, leftX, topY, lensW, lensH, lensRadius);
    traceLensPath(g, rightX, topY, lensW, lensH, lensRadius);
    g.clip();

    // Top half (far)
    g.save();
    g.beginPath();
    g.rect(0, 0, cssW, splitY);
    g.clip();
    g.drawImage(sharpness.sharpFar ? sharpCanvas : blurCanvas, 0, 0, cssW, cssH);
    if (state.glasses === 'bifocal') {
      const activeTop = state.gaze === 'far';
      g.fillStyle = activeTop ? 'rgba(130, 205, 255, 0.22)' : 'rgba(130, 205, 255, 0.1)';
      g.fillRect(0, 0, cssW, splitY);
    }
    g.restore();

    // Bottom half (near)
    g.save();
    g.beginPath();
    g.rect(0, splitY, cssW, cssH - splitY);
    g.clip();
    g.drawImage(sharpness.sharpNear ? sharpCanvas : blurCanvas, 0, 0, cssW, cssH);
    if (state.glasses === 'bifocal') {
      const activeBottom = state.gaze === 'near';
      g.fillStyle = activeBottom ? 'rgba(255, 224, 110, 0.28)' : 'rgba(255, 224, 110, 0.11)';
      g.fillRect(0, splitY, cssW, cssH - splitY);
    }
    g.restore();

    // Bifocal dividing line & gentle glow
    if (state.glasses === 'bifocal') {
      const glowTop = state.gaze === 'far';
      g.save();
      g.strokeStyle = glowTop ? '#2f95d6' : '#d6a422';
      g.lineWidth = 4;
      if (!reducedMotion) {
        g.shadowColor = glowTop ? 'rgba(65,175,245,0.85)' : 'rgba(255,205,55,0.85)';
        g.shadowBlur = 10 + Math.sin(time * 5) * 4;
      }
      g.strokeRect(
        leftX + 3,
        glowTop ? topY + 3 : splitY + 2,
        lensW - 6,
        glowTop ? splitY - topY - 5 : topY + lensH - splitY - 5
      );
      g.strokeRect(
        rightX + 3,
        glowTop ? topY + 3 : splitY + 2,
        lensW - 6,
        glowTop ? splitY - topY - 5 : topY + lensH - splitY - 5
      );
      g.restore();

      g.strokeStyle = 'rgba(31, 85, 92, 0.78)';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(leftX, splitY);
      g.lineTo(leftX + lensW, splitY);
      g.moveTo(rightX, splitY);
      g.lineTo(rightX + lensW, splitY);
      g.stroke();
    }

    // Subtle glass specular highlights
    const drawGlare = (x) => {
      g.fillStyle = 'rgba(255,255,255,0.26)';
      g.beginPath();
      g.moveTo(x + lensW * 0.14, topY);
      g.lineTo(x + lensW * 0.3, topY);
      g.lineTo(x + lensW * 0.08, topY + lensH * 0.52);
      g.lineTo(x, topY + lensH * 0.38);
      g.closePath();
      g.fill();
    };
    drawGlare(leftX);
    drawGlare(rightX);
    g.restore();

    // 3. Eyeglasses Frame
    const frameColor = state.glasses === 'far'
      ? '#1f555c'
      : state.glasses === 'reading'
        ? '#9d4f41'
        : '#3d4f7a';

    g.save();
    g.strokeStyle = frameColor;
    g.lineWidth = layout.compact ? 8 : 11;
    g.lineJoin = 'round';
    g.shadowColor = 'rgba(31,52,54,0.24)';
    g.shadowBlur = 10;
    g.shadowOffsetY = 4;

    g.beginPath();
    traceLensPath(g, leftX, topY, lensW, lensH, lensRadius);
    g.stroke();
    g.beginPath();
    traceLensPath(g, rightX, topY, lensW, lensH, lensRadius);
    g.stroke();

    // Bridge
    g.beginPath();
    g.moveTo(leftX + lensW, cy - lensH * 0.08);
    g.quadraticCurveTo(cx, cy - lensH * 0.2, rightX, cy - lensH * 0.08);
    g.stroke();

    // Temples
    g.beginPath();
    g.moveTo(leftX, topY + lensH * 0.22);
    g.lineTo(0, topY + lensH * 0.12);
    g.moveTo(rightX + lensW, topY + lensH * 0.22);
    g.lineTo(cssW, topY + lensH * 0.12);
    g.stroke();
    g.restore();

    // 4. Gentle breathing ambient dust motes
    if (!reducedMotion) {
      g.fillStyle = 'rgba(255,255,255,0.45)';
      for (let i = 0; i < 6; i++) {
        const mx = ((i * 137 + time * 10) % cssW);
        const my = ((i * 89 + Math.sin(time + i) * 14 + cssH) % cssH);
        g.beginPath();
        g.arc(mx, my, 2 + (i % 2), 0, Math.PI * 2);
        g.fill();
      }
    }

    // 5. Labels / Comparison badges (no overlap on narrow screens)
    const curMarkers = markers[state.step] || {};
    const drawBadge = (text, bx, by, ok) => {
      g.save();
      g.font = `700 ${layout.compact ? 14 : 16}px system-ui, sans-serif`;
      const tw = g.measureText(text).width + 18;
      const th = layout.compact ? 26 : 30;
      g.fillStyle = ok ? '#1f7a5c' : '#8a5d52';
      roundRectPath(g, bx - tw / 2, by - th / 2, tw, th, th / 2);
      g.fill();
      g.strokeStyle = '#ffffff';
      g.lineWidth = 2;
      g.stroke();
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(text, bx, by + 1);
      g.restore();
    };

    if (curMarkers.far) {
      drawBadge(
        sharpness.sharpFar ? '招牌清楚 ✓' : '招牌模糊',
        cx,
        Math.max(20, layout.posterY + 12),
        sharpness.sharpFar
      );
    }
    if (curMarkers.near) {
      drawBadge(
        sharpness.sharpNear ? '書本清楚 ✓' : '書本模糊',
        cx,
        Math.min(cssH - 20, layout.bookY + layout.bookH - 12),
        sharpness.sharpNear
      );
    }

    // 6. Draggable Gaze Point (eye icon)
    const ex = cx;
    const ey = eyeNormY * cssH;
    const er = layout.compact ? 22 : 26;
    const canDrag = state.phase !== 'guess';

    g.save();
    if (shakeTime > 0 && !reducedMotion) {
      g.translate(Math.sin(shakeTime * 45) * 6, 0);
    }

    // Vertical guide track when active
    if (canDrag) {
      g.setLineDash([6, 6]);
      g.strokeStyle = 'rgba(31, 85, 92, 0.35)';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(cx, layout.farY);
      g.lineTo(cx, layout.nearY);
      g.stroke();
      g.setLineDash([]);
    }

    // Outer pulse ring
    if (canDrag && !reducedMotion) {
      const pulse = 1 + Math.sin(time * 4.5) * 0.1;
      g.strokeStyle = 'rgba(242, 162, 138, 0.85)';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(ex, ey, (er + 8) * pulse, 0, Math.PI * 2);
      g.stroke();
    }

    // Eye badge circle
    g.fillStyle = '#ffffff';
    g.strokeStyle = canDrag ? '#1f555c' : '#9fb3b5';
    g.lineWidth = 3.5;
    g.shadowColor = 'rgba(31,52,54,0.22)';
    g.shadowBlur = 8;
    g.beginPath();
    g.arc(ex, ey, er, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.shadowBlur = 0;

    // Eye almond inside
    g.fillStyle = '#1f555c';
    g.beginPath();
    g.ellipse(ex, ey, er * 0.56, er * (blinkAmt > 0.5 ? 0.08 : 0.34), 0, 0, Math.PI * 2);
    g.fill();
    if (blinkAmt <= 0.5) {
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.ellipse(ex, ey, er * 0.44, er * 0.25, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#1f555c';
      g.beginPath();
      g.arc(ex, ey, er * 0.19, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(ex - er * 0.07, ey - er * 0.07, er * 0.07, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();

    // 7. Particles
    for (const p of particles) {
      g.save();
      g.globalAlpha = Math.max(0, p.life / p.maxLife);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    // 8. Onomatopoeia popups
    for (const pop of popups) {
      const t = 1 - pop.life / pop.maxLife;
      const scale = t < 0.2 ? 0.7 + t * 2 : 1.1;
      g.save();
      g.globalAlpha = Math.max(0, pop.life / pop.maxLife);
      g.translate(pop.x, pop.y - t * 24);
      g.scale(scale, scale);
      g.font = `800 ${layout.compact ? 22 : 26}px system-ui, sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 5;
      g.strokeStyle = '#ffffff';
      g.strokeText(pop.text, 0, 0);
      g.fillStyle = pop.color;
      g.fillText(pop.text, 0, 0);
      g.restore();
    }
  }

  function recordSeen(gazeDir) {
    state.gaze = gazeDir;
    targetEyeNormY = gazeDir === 'far' ? (layout.farY / cssH) : (layout.nearY / cssH);
    const sharpInfo = isSharp(state.glasses);
    const isNowSharp = gazeDir === 'far' ? sharpInfo.sharpFar : sharpInfo.sharpNear;

    if (!state.seen.includes(gazeDir)) {
      state.seen = [...state.seen, gazeDir];
    }
    markers[state.step] = markers[state.step] || {};
    markers[state.step][gazeDir] = true;

    playPop(isNowSharp);
    const popY = gazeDir === 'far' ? layout.farY : layout.nearY;
    addPopup(isNowSharp ? '清楚！' : '霧霧的～', layout.cx, popY - 30, isNowSharp ? '#1f7a5c' : '#8a5d52');
    if (isNowSharp) addBurst(layout.cx, popY, '#6ec6ca');

    if (state.phase === 'act' && state.seen.includes('far') && state.seen.includes('near')) {
      state.phase = 'result';
    }
    renderUI();
  }

  function renderUI() {
    const cfg = STEPS[state.step];
    els.tabs.forEach((btn) => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === state.step);
    });

    els.question.textContent = cfg.question;
    els.hint.textContent = state.phase === 'guess' ? cfg.hintGuess : cfg.hintAct;
    els.hint.classList.toggle('lab-hidden', state.phase === 'result');

    // Choices
    els.choices.innerHTML = '';
    cfg.choices.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (state.guess === ch.id ? ' is-selected' : '');
      btn.textContent = ch.label;
      btn.addEventListener('click', () => {
        if (state.phase === 'result') return;
        state.guess = ch.id;
        if (state.phase === 'guess') {
          state.phase = 'act';
          playTone(520, 0.1, 'triangle', 0.06);
        }
        renderUI();
      }, { signal });
      els.choices.appendChild(btn);
    });

    // Ops panel hidden before guessing
    els.opsPanel.classList.toggle('lab-hidden', state.phase === 'guess');

    els.gazeBtns.forEach((btn) => {
      btn.classList.toggle('is-on', btn.dataset.gaze === state.gaze);
    });
    els.glassesBtns.forEach((btn) => {
      btn.classList.toggle('is-on', btn.dataset.glasses === state.glasses);
    });

    // Result box
    if (state.phase === 'result') {
      els.resultBox.classList.remove('lab-hidden');
      const correct = state.guess === cfg.answer;
      els.verdict.textContent = correct ? '🎉 你猜對了！' : '原來是這樣！';
      els.resultText.textContent = cfg.result;
      els.quote.textContent = cfg.quote;
    } else {
      els.resultBox.classList.add('lab-hidden');
    }

    els.prev.disabled = state.step <= 1;
    els.next.disabled = state.step >= 3;
    els.mute.textContent = (ctx.audio && ctx.audio.enabled) ? '🔊' : '🔇';
  }

  function setStep(n, keepPoster = false) {
    const stepNum = Math.max(1, Math.min(3, Number(n) || 1));
    state.step = stepNum;
    state.phase = 'guess';
    state.guess = null;
    state.glasses = STEPS[stepNum].defaultGlasses;
    state.gaze = 'far';
    state.seen = [];
    targetEyeNormY = (layout.farY || cssH * 0.28) / cssH;
    eyeNormY = targetEyeNormY;
    demoStage = 0;
    demoTimer = 0;
    if (!keepPoster) {
      sceneDirty = true;
    }
    renderUI();
  }

  function runDemo() {
    if (state.phase === 'guess') {
      state.guess = STEPS[state.step].answer;
      state.phase = 'act';
    }
    demoStage = 1;
    demoTimer = 0.05;
    recordSeen('far');
  }

  function resize() {
    const rect = els.stage.getBoundingClientRect();
    const w = Math.max(280, Math.min(800, rect.width || 600));
    const ratio = w < 500 ? 0.92 : 0.62;
    const h = Math.max(240, Math.min(520, Math.round(w * ratio)));
    cssW = w;
    cssH = h;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    els.canvas.width = Math.round(cssW * dpr);
    els.canvas.height = Math.round(cssH * dpr);
    els.canvas.style.height = cssH + 'px';
    computeLayout();
    targetEyeNormY = state.gaze === 'far' ? (layout.farY / cssH) : (layout.nearY / cssH);
    eyeNormY = targetEyeNormY;
    sceneDirty = true;
    drawFrame();
  }

  function pointerToY(e) {
    const rect = els.canvas.getBoundingClientRect();
    return e.clientY - rect.top;
  }

  els.canvas.addEventListener('pointerdown', (e) => {
    if (state.phase === 'guess') {
      shakeTime = 0.35;
      playTone(180, 0.12, 'sawtooth', 0.04);
      return;
    }
    dragging = true;
    els.canvas.setPointerCapture(e.pointerId);
    const py = pointerToY(e);
    eyeNormY = Math.max(0.14, Math.min(0.86, py / cssH));
    targetEyeNormY = eyeNormY;
  }, { signal });

  els.canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const py = pointerToY(e);
    eyeNormY = Math.max(0.14, Math.min(0.86, py / cssH));
    targetEyeNormY = eyeNormY;
  }, { signal });

  function finishDrag() {
    if (!dragging) return;
    dragging = false;
    const dir = eyeNormY < 0.5 ? 'far' : 'near';
    recordSeen(dir);
  }
  els.canvas.addEventListener('pointerup', finishDrag, { signal });
  els.canvas.addEventListener('pointercancel', finishDrag, { signal });

  els.canvas.addEventListener('keydown', (e) => {
    if (state.phase === 'guess') return;
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      e.preventDefault();
      recordSeen('far');
    } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
      e.preventDefault();
      recordSeen('near');
    }
  }, { signal });

  els.tabs.forEach((btn) => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.step)), { signal });
  });
  els.prev.addEventListener('click', () => setStep(state.step - 1), { signal });
  els.next.addEventListener('click', () => setStep(state.step + 1), { signal });

  els.gazeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.phase === 'guess') return;
      recordSeen(btn.dataset.gaze);
    }, { signal });
  });

  els.glassesBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.glasses = btn.dataset.glasses;
      sceneDirty = true;
      playTone(440, 0.08, 'triangle', 0.05);
      renderUI();
    }, { signal });
  });

  els.demo.addEventListener('click', runDemo, { signal });
  els.retry.addEventListener('click', () => {
    markers[state.step] = {};
    setStep(state.step);
  }, { signal });

  els.mute.addEventListener('click', () => {
    if (ctx.audio && typeof ctx.audio.setEnabled === 'function') {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      renderUI();
    }
  }, { signal });

  const ro = new ResizeObserver(resize);
  ro.observe(els.stage);

  ctx.onTick((dtMs) => {
    const dt = Math.min(0.05, dtMs / 1000);
    time += dt;

    if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);

    // Smooth eye movement
    if (!dragging) {
      eyeNormY += (targetEyeNormY - eyeNormY) * Math.min(1, dt * 10);
    }

    // Periodic blink for cat & eye
    blinkTimer -= dt;
    if (blinkTimer <= 0) {
      blinkAmt = 1;
      sceneDirty = true;
      if (blinkTimer <= -0.16) {
        blinkAmt = 0;
        blinkTimer = 2.8 + Math.random() * 2.5;
        sceneDirty = true;
      }
    }

    // Demo sequence
    if (demoStage === 1) {
      demoTimer += dt;
      if (demoTimer >= 0.95) {
        demoStage = 0;
        recordSeen('near');
      }
    }

    // Update particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 120 * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    // Update popups
    for (let i = popups.length - 1; i >= 0; i--) {
      popups[i].life -= dt;
      if (popups[i].life <= 0) popups.splice(i, 1);
    }

    drawFrame();
  });

  function reset() {
    markers = {};
    particles = [];
    popups = [];
    setStep(1);
  }

  function destroy() {
    ro.disconnect();
  }

  resize();

  if (ctx.shot === 'poster') {
    state.step = 3;
    state.glasses = 'bifocal';
    state.guess = 'bottom';
    state.phase = 'result';
    state.gaze = 'far';
    state.seen = ['far', 'near'];
    markers[3] = { far: true, near: true };
    targetEyeNormY = layout.farY / cssH;
    eyeNormY = targetEyeNormY;
    sceneDirty = true;
    renderUI();
    drawFrame();
  } else {
    setStep(1);
  }

  // Test hook
  (window.__labs ||= {})['L3_bifocals'] = {
    setStep(n) {
      setStep(n);
    },
    setParam(key, value) {
      if (key === 'glasses' && ['far', 'reading', 'bifocal'].includes(value)) {
        state.glasses = value;
        sceneDirty = true;
        renderUI();
      } else if (key === 'gaze' && ['far', 'near'].includes(value)) {
        if (state.phase !== 'guess') recordSeen(value);
        else {
          state.gaze = value;
          targetEyeNormY = value === 'far' ? (layout.farY / cssH) : (layout.nearY / cssH);
          eyeNormY = targetEyeNormY;
        }
      } else if (key === 'guess') {
        state.guess = value;
        state.phase = 'act';
        renderUI();
      }
    },
    run() {
      runDemo();
    },
    state() {
      const s = isSharp(state.glasses);
      return {
        step: state.step,
        phase: state.phase,
        guess: state.guess,
        glasses: state.glasses,
        gaze: state.gaze,
        sharpFar: s.sharpFar,
        sharpNear: s.sharpNear,
        seen: [...state.seen]
      };
    }
  };

  return { reset, destroy };
}
