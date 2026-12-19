export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--brand:#1f555c;--brand-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex:1;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1;min-height:44px;padding:4px 6px;white-space:nowrap}.lab .ck-ui-icon{flex:0 0 auto;width:44px;min-height:44px}.lab-stage-wrap{position:relative;width:100%;border-radius:14px;border:1px solid var(--border);overflow:hidden;background:#dff2fb;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-canvas:focus-visible{outline:3px solid var(--brand);outline-offset:-3px}.lab-bottom{display:grid;grid-template-columns:1.35fr 1fr;gap:10px;align-items:stretch}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:14px}.lab-question{font-size:24px;font-weight:700;line-height:1.35;margin:0 0 10px}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}.lab .ck-ui-choice{flex:1 1 88px;min-height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:8px 6px;white-space:nowrap}.lab-choice-icon{display:inline-flex;align-items:center;justify-content:center;height:30px}.lab-result{font-size:22px;font-weight:700;color:var(--brand);margin:6px 0 4px;line-height:1.4}.lab-hint{font-size:18px;font-weight:600;color:#a9442a;background:#fff2ed;border:1px solid #f5cbbd;border-radius:10px;padding:6px 10px;margin:6px 0 0}.lab-quote{font-size:16px;color:var(--muted);background:var(--brand-soft);border-radius:10px;padding:8px 10px;margin:8px 0 0;line-height:1.45}.lab-done-card{margin-top:8px;padding:10px 12px;border-radius:12px;background:#fff8e6;border:2px solid #f2c96b;font-size:20px;font-weight:700;color:#5c4308;line-height:1.4}.lab-controls{display:flex;flex-direction:column;gap:8px}.lab .lab-card.lab-controls>.ck-ui-nav{margin-top:auto}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-op,.lab .ck-ui-sec{width:100%;min-height:52px;white-space:nowrap}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:4px}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1;min-height:52px;white-space:nowrap}.lab-kbd-hint{font-size:13px;color:var(--muted);margin:4px 0 0;line-height:1.3}.lab-hidden{display:none !important}@media (max-width:559px){.lab{padding:10px}.lab-bottom{grid-template-columns:1fr}.lab-question{font-size:22px}.lab-result{font-size:20px}.lab-ops{flex-direction:row;flex-wrap:wrap}.lab .ck-ui-op{flex:1 1 120px}}@media (max-width:520px){.lab .ck-ui-tab{font-size:12px;padding:4px 3px;min-height:40px}.lab .ck-ui-icon{width:40px;min-height:40px}.lab-choices{flex-wrap:nowrap}.lab .ck-ui-choice{flex:1 1 0;min-width:0;min-height:52px;padding:6px 4px;font-size:14px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 數一數</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 排大小</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 找規律</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage-wrap\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"樹林裡的數學互動場景\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-card\" data-role=\"msg\"><p class=\"lab-question\" data-role=\"question\"></p><div class=\"lab-choices\" data-role=\"choices\"></div><p class=\"lab-result lab-hidden\" data-role=\"result\"></p><p class=\"lab-hint lab-hidden\" data-role=\"hint\"></p><p class=\"lab-quote lab-hidden\" data-role=\"quote\"></p><div class=\"lab-done-card lab-hidden\" data-role=\"done\"></div></div><div class=\"lab-card lab-controls\" data-role=\"ctrl\"><div class=\"lab-ops lab-hidden\" data-role=\"ops\"><button type=\"button\" class=\"ck-ui-op\" data-act=\"primary\"></button></div><button type=\"button\" class=\"ck-ui-sec lab-hidden\" data-act=\"retry\">再試一次</button><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const labEl = root.querySelector('.lab');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const stageWrap = root.querySelector('.lab-stage-wrap');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-act="mute"]');
  const qEl = root.querySelector('[data-role="question"]');
  const choicesEl = root.querySelector('[data-role="choices"]');
  const resultEl = root.querySelector('[data-role="result"]');
  const hintEl = root.querySelector('[data-role="hint"]');
  const quoteEl = root.querySelector('[data-role="quote"]');
  const doneEl = root.querySelector('[data-role="done"]');
  const opsWrap = root.querySelector('[data-role="ops"]');
  const primaryBtn = root.querySelector('[data-act="primary"]');
  const retryBtn = root.querySelector('[data-act="retry"]');
  const prevBtn = root.querySelector('[data-act="prev"]');
  const nextBtn = root.querySelector('[data-act="next"]');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TREE_COLORS = ['#47a65c', '#54b968', '#3c9451', '#65c466', '#4aad5d'];
  const ORDER_SIZES = [1, 2, 3, 4, 5];
  const ORDER_INITIAL = [4, 1, 5, 2, 3];
  const PATTERN_DEFS = [
    {
      seq: ['green', 'yellow', 'green', 'yellow', 'green'],
      answer: 'yellow',
      question: '下一片是什麼顏色？',
      choices: [
        { id: 'green', label: '綠葉', kind: 'green' },
        { id: 'yellow', label: '黃葉', kind: 'yellow' },
        { id: 'red', label: '紅葉', kind: 'red' }
      ],
      rhythm: ['綠', '黃', '綠', '黃', '綠', '黃']
    },
    {
      seq: ['big', 'small', 'big', 'small', 'big'],
      answer: 'small',
      question: '下一片是什麼？',
      choices: [
        { id: 'big', label: '大葉', kind: 'big' },
        { id: 'small', label: '小葉', kind: 'small' },
        { id: 'red', label: '紅葉', kind: 'red' }
      ],
      rhythm: ['大', '小', '大', '小', '大', '小']
    }
  ];
  const state = {
    step: 1,
    phase: 'guess', // 'guess' | 'act' | 'done'
    guess: null,
    count: 0,
    counting: false,
    countTimer: 0,
    order: [null, null, null, null, null], // sizes placed in slots 0..4
    orderCorrect: false,
    orderShakeSlots: [],
    orderHint: '',
    orderGrowIdx: -1,
    orderGrowTimer: 0,
    patternIdx: 0,
    pattern: [],
    patternPlaced: [null, null],
    patternDone: false,
    patternBounce: -1,
    patternBounceTimer: 0,
    done: false
  };

  let W = 640, H = 360, dpr = 1;
  let time = 0;
  let particles = [];
  let pops = [];
  let dragItem = null; // {type:'tree'|'leaf', id, size/kind, x, y, ox, oy, vx, vy}
  let selectedIdx = 0;
  let countTrees = [];
  let orderTrees = [];
  let patternTrays = [];
  let boardRect = { x: 0, y: 0, w: 0, h: 0, slots: [] };
  let clouds = [
    { x: 0.14, y: 0.14, s: 1.0, spd: 0.008 },
    { x: 0.56, y: 0.10, s: 0.85, spd: 0.006 },
    { x: 0.86, y: 0.18, s: 0.72, spd: 0.009 }
  ];

  // Audio helpers
  function playTone(freq, dur, type = 'sine', vol = 0.14, endFreq = null) {
    const au = ctx.audio;
    if (!au || !au.enabled || !au.context) return;
    const ac = au.context;
    if (ac.state === 'suspended') {
      try { ac.resume(); } catch (e) {}
    }
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq != null) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }
  function sfxPop(pitch = 0) { playTone(380 + pitch * 45, 0.12, 'triangle', 0.13, 520 + pitch * 55); }
  function sfxDing() {
    playTone(880, 0.28, 'sine', 0.16);
    setTimeout(() => playTone(1320, 0.34, 'sine', 0.12), 70);
  }
  function sfxWrong() { playTone(220, 0.18, 'sawtooth', 0.06, 175); }
  function sfxPlace() { playTone(300, 0.09, 'triangle', 0.11, 380); }

  function spawnParticles(x, y, n = 14) {
    if (reducedMotion) return;
    const colors = ['#f2c96b', '#f2a28a', '#65c466', '#69b8e6', '#ffffff'];
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.4;
      const spd = 1.4 + Math.random() * 2.8;
      particles.push({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 1.2,
        r: 4 + Math.random() * 4, color: colors[i % colors.length], life: 1
      });
    }
  }
  function spawnPop(text, x, y, color = '#1f555c') {
    pops.push({ text, x, y, color, life: 1, scale: 0.6 });
  }

  function layoutScene() {
    const rect = stageWrap.getBoundingClientRect();
    W = Math.max(300, Math.round(rect.width || 640));
    const aspect = W < 520 ? 0.82 : 0.54;
    H = Math.max(250, Math.min(500, Math.round(W * aspect)));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.height = H + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Step 1: 7 trees scattered nicely in the clearing
    const tPos = W < 520
      ? [
          [0.14, 0.50, 0.90], [0.36, 0.45, 0.78], [0.62, 0.46, 1.05],
          [0.85, 0.52, 0.84], [0.22, 0.76, 1.08], [0.50, 0.74, 0.92],
          [0.78, 0.78, 1.12]
        ]
      : [
          [0.12, 0.56, 0.95], [0.26, 0.46, 0.80], [0.42, 0.64, 1.05],
          [0.54, 0.48, 0.88], [0.68, 0.68, 1.12], [0.80, 0.47, 0.82],
          [0.90, 0.64, 0.98]
        ];
    countTrees = tPos.map((p, i) => ({
      id: i + 1,
      x: p[0] * W,
      y: p[1] * H,
      scale: p[2] * (W < 520 ? 0.85 : 1.0),
      color: TREE_COLORS[i % TREE_COLORS.length],
      jump: countTrees[i] ? countTrees[i].jump : 0,
      counted: countTrees[i] ? countTrees[i].counted : false
    }));

    // Board geometry (used by Step 2 and Step 3)
    const slotCount = state.step === 3 ? 6 : 5;
    const padX = W < 420 ? 8 : 18;
    const bw = W - padX * 2;
    const bh = Math.max(76, Math.min(118, Math.round(H * 0.28)));
    const bx = padX;
    const by = state.step === 3 ? Math.round(H * 0.30) : Math.round(H * 0.42);
    const gap = W < 420 ? 4 : 8;
    const innerPad = W < 420 ? 6 : 12;
    const sw = (bw - innerPad * 2 - gap * (slotCount - 1)) / slotCount;
    const sh = bh - innerPad * 2;
    const slots = [];
    for (let i = 0; i < slotCount; i++) {
      slots.push({
        i,
        x: bx + innerPad + i * (sw + gap),
        y: by + innerPad,
        w: sw,
        h: sh,
        cx: bx + innerPad + i * (sw + gap) + sw / 2,
        cy: by + innerPad + sh / 2
      });
    }
    boardRect = { x: bx, y: by, w: bw, h: bh, slots };

    // Step 2: 5 order trees
    const groundY = Math.round(H * 0.88);
    const existingBySize = {};
    orderTrees.forEach(t => { existingBySize[t.size] = t; });
    orderTrees = ORDER_INITIAL.map((size, idx) => {
      const prev = existingBySize[size];
      const hx = W * (0.12 + idx * 0.19);
      const hy = groundY - (idx % 2 === 0 ? 4 : 18);
      return {
        size,
        homeX: hx,
        homeY: hy,
        x: prev && prev.slot != null ? slots[prev.slot].cx : hx,
        y: prev && prev.slot != null ? (slots[prev.slot].y + slots[prev.slot].h - 8) : hy,
        slot: prev ? prev.slot : null,
        color: TREE_COLORS[(size - 1) % TREE_COLORS.length],
        shake: prev ? prev.shake : 0,
        grow: prev ? prev.grow : 0
      };
    });

    // Step 3: pattern tray choices
    const pDef = PATTERN_DEFS[state.patternIdx];
    const trayY = Math.round(H * 0.78);
    patternTrays = pDef.choices.map((ch, idx) => ({
      id: ch.id,
      label: ch.label,
      kind: ch.kind,
      homeX: W * (0.22 + idx * 0.28),
      homeY: trayY,
      x: W * (0.22 + idx * 0.28),
      y: trayY,
      r: Math.max(30, Math.min(40, W * 0.08))
    }));
  }

  function treePixelSize(size) {
    // Distinct, obvious sizes 1..5
    const maxH = Math.min(boardRect.h ? boardRect.h - 14 : 96, W < 420 ? 78 : 108);
    const ratios = [0.34, 0.50, 0.66, 0.83, 1.0];
    return maxH * ratios[size - 1];
  }

  function drawRoundedRect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawStickerTree(cx, baseY, height, color, opts = {}) {
    const jump = opts.jump || 0;
    const sway = reducedMotion ? 0 : Math.sin(time * 1.8 + (opts.seed || cx * 0.03)) * 1.8;
    const shake = opts.shake ? Math.sin(opts.shake * 28) * 6 : 0;
    const grow = opts.grow ? 1 + Math.sin(opts.grow * Math.PI) * 0.16 : 1;
    const h = height * grow;
    const y = baseY - jump;
    const trunkW = Math.max(6, h * 0.20);
    const trunkH = h * 0.30;
    const crownR = h * 0.38;
    const x = cx + shake;

    g.save();
    // Soft ground shadow
    g.fillStyle = 'rgba(31,52,54,0.16)';
    g.beginPath();
    g.ellipse(cx, baseY + 2, Math.max(10, crownR * 0.72), Math.max(4, crownR * 0.22), 0, 0, Math.PI * 2);
    g.fill();

    // Sticker outline
    g.translate(x, y);
    g.lineJoin = 'round';
    g.lineCap = 'round';

    // Selected ring
    if (opts.selected) {
      g.strokeStyle = '#f2a28a';
      g.lineWidth = 4;
      g.setLineDash([6, 4]);
      g.beginPath();
      g.arc(0, -h * 0.56, crownR + 9, 0, Math.PI * 2);
      g.stroke();
      g.setLineDash([]);
    }

    // Trunk
    g.fillStyle = '#8d5b34';
    g.strokeStyle = '#2b2b2b';
    g.lineWidth = 3;
    drawRoundedRect(-trunkW / 2, -trunkH, trunkW, trunkH + 2, 4);
    g.fill();
    g.stroke();

    // Crown (sticker puffs)
    const cy = -trunkH - crownR * 0.68;
    g.translate(sway, 0);
    const grad = g.createRadialGradient(-crownR * 0.25, cy - crownR * 0.25, crownR * 0.1, 0, cy, crownR * 1.15);
    grad.addColorStop(0, '#9be090');
    grad.addColorStop(0.45, color);
    grad.addColorStop(1, '#266b38');
    g.fillStyle = grad;

    g.beginPath();
    g.arc(0, cy - crownR * 0.25, crownR * 0.68, 0, Math.PI * 2);
    g.arc(-crownR * 0.48, cy + crownR * 0.15, crownR * 0.52, 0, Math.PI * 2);
    g.arc(crownR * 0.48, cy + crownR * 0.15, crownR * 0.52, 0, Math.PI * 2);
    g.arc(0, cy + crownR * 0.2, crownR * 0.55, 0, Math.PI * 2);
    g.fill();

    // Outer border for crisp sticker feel
    g.strokeStyle = '#1f3436';
    g.lineWidth = 3;
    g.beginPath();
    g.arc(0, cy - crownR * 0.25, crownR * 0.68, Math.PI * 1.05, Math.PI * 1.95);
    g.stroke();
    g.beginPath();
    g.arc(crownR * 0.48, cy + crownR * 0.15, crownR * 0.52, -Math.PI * 0.45, Math.PI * 0.65);
    g.stroke();
    g.beginPath();
    g.arc(-crownR * 0.48, cy + crownR * 0.15, crownR * 0.52, Math.PI * 0.35, Math.PI * 1.45);
    g.stroke();

    // Gloss highlight
    g.fillStyle = 'rgba(255,255,255,0.34)';
    g.beginPath();
    g.ellipse(-crownR * 0.28, cy - crownR * 0.45, crownR * 0.22, crownR * 0.12, -0.5, 0, Math.PI * 2);
    g.fill();

    g.restore();

    // Number badge for Step 1
    if (opts.badge != null) {
      const by = y - h - 18;
      g.save();
      g.fillStyle = '#fff8dc';
      g.strokeStyle = '#1f555c';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(cx, by, 16, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.fillStyle = '#1f3436';
      g.font = 'bold 20px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(opts.badge), cx, by + 1);
      g.restore();
    }
  }

  function drawLeaf(cx, cy, kind, sizePx, opts = {}) {
    const isSmall = kind === 'small';
    const r = sizePx * (isSmall ? 0.54 : 0.88);
    let fill = '#52b85f', dark = '#2b7a38', light = '#a3e696';
    if (kind === 'yellow') { fill = '#f4c542'; dark = '#b88414'; light = '#ffe891'; }
    else if (kind === 'red') { fill = '#e86850'; dark = '#a63826'; light = '#ffa694'; }
    else if (kind === 'big') { fill = '#4da65a'; dark = '#266931'; light = '#9ce09f'; }
    else if (kind === 'small') { fill = '#63c782'; dark = '#2c7d48'; light = '#b4f0c5'; }

    const jump = opts.jump || 0;
    const sway = reducedMotion ? 0 : Math.sin(time * 2.2 + cx * 0.04) * 0.08;

    g.save();
    g.translate(cx, cy - jump);
    g.rotate(sway - 0.35);

    if (opts.selected) {
      g.strokeStyle = '#f2a28a';
      g.lineWidth = 4;
      g.beginPath();
      g.arc(0, 0, r * 0.78 + 7, 0, Math.PI * 2);
      g.stroke();
    }

    // Stem
    g.strokeStyle = '#5c3c1e';
    g.lineWidth = Math.max(2.5, r * 0.12);
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, r * 0.45);
    g.lineTo(0, r * 0.78);
    g.stroke();

    // Leaf body
    const grad = g.createLinearGradient(-r * 0.5, -r * 0.5, r * 0.5, r * 0.5);
    grad.addColorStop(0, light);
    grad.addColorStop(0.5, fill);
    grad.addColorStop(1, dark);
    g.fillStyle = grad;
    g.strokeStyle = '#1f3436';
    g.lineWidth = 2.8;
    g.beginPath();
    g.moveTo(0, -r * 0.65);
    g.bezierCurveTo(r * 0.72, -r * 0.35, r * 0.68, r * 0.38, 0, r * 0.52);
    g.bezierCurveTo(-r * 0.68, r * 0.38, -r * 0.72, -r * 0.35, 0, -r * 0.65);
    g.closePath();
    g.fill();
    g.stroke();

    // Mid vein
    g.strokeStyle = 'rgba(255,255,255,0.55)';
    g.lineWidth = Math.max(1.8, r * 0.08);
    g.beginPath();
    g.moveTo(0, -r * 0.44);
    g.lineTo(0, r * 0.40);
    g.stroke();
    g.restore();

    if (opts.label) {
      g.save();
      g.fillStyle = '#1f3436';
      g.font = `bold ${W < 420 ? 14 : 16}px system-ui, sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'top';
      g.fillText(opts.label, cx, cy + r * 0.62 + 6 - jump);
      g.restore();
    }
  }

  function drawBackground() {
    // Sky gradient
    const sky = g.createLinearGradient(0, 0, 0, H * 0.65);
    sky.addColorStop(0, '#c8eaf8');
    sky.addColorStop(1, '#eef9fd');
    g.fillStyle = sky;
    g.fillRect(0, 0, W, H);

    // Sun
    g.fillStyle = '#ffe27a';
    g.beginPath();
    g.arc(W * 0.88, H * 0.14, 24, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,226,122,0.28)';
    g.beginPath();
    g.arc(W * 0.88, H * 0.14, 34, 0, Math.PI * 2);
    g.fill();

    // Drifting clouds
    g.fillStyle = 'rgba(255,255,255,0.88)';
    clouds.forEach(c => {
      const cx = c.x * W;
      const cy = c.y * H;
      const s = c.s * (W < 420 ? 0.72 : 1);
      g.beginPath();
      g.arc(cx, cy, 18 * s, 0, Math.PI * 2);
      g.arc(cx + 18 * s, cy - 6 * s, 20 * s, 0, Math.PI * 2);
      g.arc(cx + 36 * s, cy, 16 * s, 0, Math.PI * 2);
      g.fill();
    });

    // Distant hills & silhouettes
    g.fillStyle = '#a8d6b1';
    g.beginPath();
    g.moveTo(0, H * 0.44);
    g.quadraticCurveTo(W * 0.25, H * 0.30, W * 0.52, H * 0.42);
    g.quadraticCurveTo(W * 0.78, H * 0.31, W, H * 0.43);
    g.lineTo(W, H);
    g.lineTo(0, H);
    g.closePath();
    g.fill();

    // Distant forest bumps
    g.fillStyle = '#92c79d';
    for (let i = 0; i < 8; i++) {
      g.beginPath();
      g.arc((i + 0.5) * (W / 8), H * 0.40 + (i % 2) * 5, 22 + (i % 3) * 6, Math.PI, 0);
      g.fill();
    }

    // Meadow ground
    const gr = g.createLinearGradient(0, H * 0.40, 0, H);
    gr.addColorStop(0, '#c6e5a3');
    gr.addColorStop(1, '#99cf77');
    g.fillStyle = gr;
    g.fillRect(0, H * 0.42, W, H * 0.58);

    // Subtle grass tufts
    g.strokeStyle = 'rgba(72,130,52,0.32)';
    g.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const gx = ((i * 73 + 29) % 100) / 100 * W;
      const gy = H * (0.48 + ((i * 41) % 45) / 100);
      g.beginPath();
      g.moveTo(gx, gy); g.lineTo(gx - 3, gy - 7);
      g.moveTo(gx, gy); g.lineTo(gx + 3, gy - 6);
      g.stroke();
    }
  }

  function drawBoard() {
    const b = boardRect;
    // Drop shadow
    g.fillStyle = 'rgba(31,52,54,0.18)';
    drawRoundedRect(b.x + 2, b.y + 6, b.w, b.h, 14);
    g.fill();

    // Wooden plank
    const wg = g.createLinearGradient(b.x, b.y, b.x, b.y + b.h);
    wg.addColorStop(0, '#d9a973');
    wg.addColorStop(0.5, '#c79258');
    wg.addColorStop(1, '#ad7842');
    g.fillStyle = wg;
    g.strokeStyle = '#6e4923';
    g.lineWidth = 3;
    drawRoundedRect(b.x, b.y, b.w, b.h, 14);
    g.fill();
    g.stroke();

    // Subtle wood grain lines
    g.strokeStyle = 'rgba(110,73,35,0.16)';
    g.lineWidth = 1.5;
    for (let i = 1; i <= 3; i++) {
      const ly = b.y + (b.h * i) / 4;
      g.beginPath();
      g.moveTo(b.x + 12, ly);
      g.lineTo(b.x + b.w - 12, ly + (i % 2 === 0 ? 2 : -2));
      g.stroke();
    }

    // Slots
    b.slots.forEach((s, idx) => {
      const isTarget = state.step === 3 && idx === b.slots.length - 1;
      g.fillStyle = isTarget ? 'rgba(255,248,220,0.86)' : 'rgba(255,255,255,0.52)';
      g.strokeStyle = isTarget ? '#d9822b' : '#7e562c';
      g.lineWidth = isTarget ? 2.8 : 2;
      if (isTarget) g.setLineDash([5, 4]);
      drawRoundedRect(s.x, s.y, s.w, s.h, 10);
      g.fill();
      g.stroke();
      g.setLineDash([]);
    });

    if (state.step === 2) {
      g.fillStyle = '#1f3436';
      g.font = `bold ${W < 420 ? 15 : 18}px system-ui, sans-serif`;
      g.textAlign = 'left';
      g.textBaseline = 'bottom';
      g.fillText('小', b.x + 8, b.y - 6);
      g.textAlign = 'right';
      g.fillText('大', b.x + b.w - 8, b.y - 6);
    }
  }

  function render() {
    drawBackground();

    if (state.step === 1) {
      const sorted = [...countTrees].sort((a, b) => a.y - b.y);
      sorted.forEach(t => {
        drawStickerTree(t.x, t.y, 76 * t.scale, t.color, {
          jump: t.jump,
          seed: t.id,
          badge: t.counted ? t.id : null
        });
      });
      if (state.phase === 'guess') {
        g.fillStyle = 'rgba(255,255,255,0.88)';
        drawRoundedRect(W / 2 - 96, 12, 192, 34, 17);
        g.fill();
        g.fillStyle = '#1f555c';
        g.font = 'bold 18px system-ui, sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText('先猜一猜有幾棵樹', W / 2, 29);
      }
    } else if (state.step === 2) {
      drawBoard();
      const unplaced = orderTrees.filter(t => t.slot == null);
      orderTrees.forEach(t => {
        if (dragItem && dragItem.type === 'tree' && dragItem.size === t.size) return;
        const isSel = state.phase === 'act' && unplaced[selectedIdx] && unplaced[selectedIdx].size === t.size;
        drawStickerTree(t.x, t.y, treePixelSize(t.size), t.color, {
          shake: t.shake,
          grow: t.grow,
          seed: t.size,
          selected: isSel
        });
      });
      if (dragItem && dragItem.type === 'tree') {
        drawStickerTree(dragItem.x, dragItem.y + 20, treePixelSize(dragItem.size), TREE_COLORS[dragItem.size - 1], {
          seed: dragItem.size
        });
      }
    } else if (state.step === 3) {
      drawBoard();
      const pDef = PATTERN_DEFS[state.patternIdx];
      const leafSize = Math.min(boardRect.slots[0].w * 0.62, boardRect.slots[0].h * 0.52);

      // Fixed sequence leaves
      pDef.seq.forEach((k, i) => {
        const s = boardRect.slots[i];
        const j = state.patternBounce === i ? Math.sin(state.patternBounceTimer * Math.PI) * 14 : 0;
        drawLeaf(s.cx, s.cy, k, leafSize, { jump: j });
      });
      // Last "?" slot
      const last = boardRect.slots[boardRect.slots.length - 1];
      const placed = state.patternPlaced[state.patternIdx];
      if (placed) {
        const j = state.patternBounce === pDef.seq.length ? Math.sin(state.patternBounceTimer * Math.PI) * 14 : 0;
        drawLeaf(last.cx, last.cy, placed, leafSize, { jump: j });
      } else {
        g.fillStyle = '#c47218';
        g.font = `bold ${W < 420 ? 28 : 34}px system-ui, sans-serif`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText('？', last.cx, last.cy + 2);
      }

      // Rhythm text when bouncing
      if (state.patternBounce >= 0) {
        const word = pDef.rhythm[state.patternBounce] || '';
        const slot = boardRect.slots[state.patternBounce];
        if (slot && word) {
          g.fillStyle = '#1f555c';
          g.font = 'bold 26px system-ui, sans-serif';
          g.textAlign = 'center';
          g.fillText(word, slot.cx, boardRect.y - 16);
        }
      }

      // Draggable choices tray
      if (state.phase === 'act' || state.phase === 'guess') {
        patternTrays.forEach((tr, idx) => {
          if (dragItem && dragItem.type === 'leaf' && dragItem.id === tr.id) return;
          const isSel = state.phase === 'act' && idx === selectedIdx;
          drawLeaf(tr.x, tr.y, tr.kind, Math.min(44, W * 0.08), { label: tr.label, selected: isSel });
        });
      }
      if (dragItem && dragItem.type === 'leaf') {
        drawLeaf(dragItem.x, dragItem.y, dragItem.kind, Math.min(48, W * 0.09), {});
      }
    }

    // Particles
    particles.forEach(p => {
      g.globalAlpha = Math.max(0, p.life);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
    });
    g.globalAlpha = 1;

    // Onomatopoeia pops
    pops.forEach(p => {
      g.save();
      g.globalAlpha = Math.max(0, p.life);
      g.translate(p.x, p.y);
      g.scale(p.scale, p.scale);
      g.font = 'bold 30px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.strokeStyle = '#ffffff';
      g.lineWidth = 6;
      g.strokeText(p.text, 0, 0);
      g.fillStyle = p.color;
      g.fillText(p.text, 0, 0);
      g.restore();
    });
  }

  function makeChoiceSvg(kind) {
    if (kind === 'small' || kind === 'big') {
      const s = kind === 'small' ? 16 : 26;
      return `<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 ${14 - s / 2} C${14 + s / 2} ${14 - s / 4} ${14 + s / 2} ${14 + s / 3} 14 ${14 + s / 2} C${14 - s / 2} ${14 + s / 3} ${14 - s / 2} ${14 - s / 4} 14 ${14 - s / 2}Z" fill="${kind === 'small' ? '#63c782' : '#4da65a'}" stroke="#1f3436" stroke-width="2"/></svg>`;
    }
    if (kind === 'green' || kind === 'yellow' || kind === 'red') {
      const c = kind === 'green' ? '#52b85f' : kind === 'yellow' ? '#f4c542' : '#e86850';
      return `<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 4 C23 9 22 20 14 23 C6 20 5 9 14 4Z" fill="${c}" stroke="#1f3436" stroke-width="2"/></svg>`;
    }
    if (kind === 'tree1' || kind === 'tree2' || kind === 'tree3') {
      const r = kind === 'tree1' ? 5 : kind === 'tree2' ? 7.5 : 10;
      return `<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><rect x="12" y="18" width="4" height="7" fill="#8d5b34" stroke="#1f3436" stroke-width="1.5"/><circle cx="14" cy="${18 - r * 0.7}" r="${r}" fill="#47a65c" stroke="#1f3436" stroke-width="2"/></svg>`;
    }
    return '';
  }

  function updateUI() {
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === state.step);
      btn.setAttribute('aria-selected', s === state.step ? 'true' : 'false');
    });
    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;
    muteBtn.textContent = ctx.audio && ctx.audio.enabled ? '🔊' : '🔇';

    resultEl.classList.add('lab-hidden');
    hintEl.classList.add('lab-hidden');
    quoteEl.classList.add('lab-hidden');
    doneEl.classList.add('lab-hidden');
    choicesEl.innerHTML = '';

    const showOps = state.phase !== 'guess';
    opsWrap.classList.toggle('lab-hidden', !showOps);
    retryBtn.classList.toggle('lab-hidden', state.phase === 'guess');

    if (state.step === 1) {
      qEl.textContent = '這裡有幾棵樹？';
      [5, 7, 9].forEach(n => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (state.guess === n ? ' is-selected' : '');
        b.textContent = String(n) + ' 棵';
        b.addEventListener('click', () => handleGuess(n), { signal: ctx.signal });
        choicesEl.appendChild(b);
      });
      primaryBtn.textContent = state.counting ? '正在數…' : '數一數';
      primaryBtn.disabled = state.counting;
      if (state.phase === 'done') {
        resultEl.textContent = (state.guess === 7 ? '答對了！' : '看看喔！') + '一共 7 棵樹！';
        resultEl.classList.remove('lab-hidden');
        quoteEl.textContent = '課本說：「潔米森數著一張圖畫裡有多少棵樹。」';
        quoteEl.classList.remove('lab-hidden');
      }
    } else if (state.step === 2) {
      qEl.textContent = state.phase === 'guess' ? '哪一棵樹最小？' : '從最小（左）排到最大（右）';
      const opts = [
        { id: 'small', label: '小樹', kind: 'tree1' },
        { id: 'mid', label: '中樹', kind: 'tree2' },
        { id: 'big', label: '大樹', kind: 'tree3' }
      ];
      opts.forEach(o => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (state.guess === o.id ? ' is-selected' : '');
        b.innerHTML = `<span class="lab-choice-icon">${makeChoiceSvg(o.kind)}</span><span>${o.label}</span>`;
        b.addEventListener('click', () => handleGuess(o.id), { signal: ctx.signal });
        choicesEl.appendChild(b);
      });
      primaryBtn.textContent = '示範';
      primaryBtn.disabled = false;
      if (state.orderHint) {
        hintEl.textContent = state.orderHint;
        hintEl.classList.remove('lab-hidden');
      }
      if (state.phase === 'done') {
        resultEl.textContent = (state.guess === 'small' ? '猜對最小！' : '排好囉！') + '從最小排到最大了！';
        resultEl.classList.remove('lab-hidden');
        quoteEl.textContent = '課本說：潔米森把物品從最小排到最大。';
        quoteEl.classList.remove('lab-hidden');
      }
    } else if (state.step === 3) {
      const pDef = PATTERN_DEFS[state.patternIdx];
      qEl.textContent = pDef.question;
      pDef.choices.forEach(ch => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (state.guess === ch.id ? ' is-selected' : '');
        b.innerHTML = `<span class="lab-choice-icon">${makeChoiceSvg(ch.kind)}</span><span>${ch.label}</span>`;
        b.addEventListener('click', () => handleGuess(ch.id), { signal: ctx.signal });
        choicesEl.appendChild(b);
      });
      primaryBtn.textContent = '示範';
      primaryBtn.disabled = false;
      if (state.orderHint) {
        hintEl.textContent = state.orderHint;
        hintEl.classList.remove('lab-hidden');
      }
      if (state.phase === 'done') {
        const ansLabel = state.patternIdx === 0 ? '黃葉' : '小葉';
        resultEl.textContent = `答對了！下一片是${ansLabel}！`;
        resultEl.classList.remove('lab-hidden');
        quoteEl.textContent = '課本說：「規律是指某種事物重複或一再發生的模式。」';
        quoteEl.classList.remove('lab-hidden');
      }
      if (state.done) {
        doneEl.textContent = '一再重複的就是規律。大自然裡到處都有規律！';
        doneEl.classList.remove('lab-hidden');
      }
    }
  }

  function handleGuess(val) {
    state.guess = val;
    if (state.phase === 'guess') {
      state.phase = 'act';
      sfxPlace();
    }
    state.orderHint = '';
    updateUI();
  }

  function startCount() {
    state.counting = true;
    state.count = 0;
    state.countTimer = 0;
    countTrees.forEach(t => { t.counted = false; t.jump = 0; });
    updateUI();
  }

  function checkOrder() {
    const filled = boardRect.slots.map((_, i) => {
      const t = orderTrees.find(tr => tr.slot === i);
      return t ? t.size : null;
    });
    state.order = filled;
    if (filled.some(v => v == null)) {
      state.orderCorrect = false;
      return;
    }
    const wrong = [];
    for (let i = 0; i < filled.length; i++) {
      if (filled[i] !== i + 1) wrong.push(i);
    }
    if (wrong.length === 0) {
      state.orderCorrect = true;
      state.orderHint = '';
      state.phase = 'done';
      state.orderGrowIdx = 0;
      state.orderGrowTimer = 0;
      sfxDing();
      spawnPop('叮！', W / 2, boardRect.y - 20, '#d9822b');
      spawnParticles(W / 2, boardRect.y + boardRect.h / 2, 18);
    } else {
      state.orderCorrect = false;
      state.orderHint = '再看看，誰比較小？';
      wrong.forEach(i => {
        const t = orderTrees.find(tr => tr.slot === i);
        if (t) t.shake = 1;
      });
      sfxWrong();
    }
    updateUI();
  }

  function placeLeafInSlot(id) {
    const pDef = PATTERN_DEFS[state.patternIdx];
    const last = boardRect.slots[boardRect.slots.length - 1];
    if (id === pDef.answer) {
      state.patternPlaced[state.patternIdx] = id;
      state.pattern = [...pDef.seq, id];
      state.orderHint = '';
      state.patternBounce = 0;
      state.patternBounceTimer = 0;
      sfxDing();
      spawnPop('答對了！', last.cx, last.y - 16, '#1f555c');
      spawnParticles(last.cx, last.cy, 16);
      if (state.patternIdx === 0) {
        state.phase = 'done';
        setTimeout(() => {
          if (state.step === 3 && state.patternIdx === 0 && state.patternPlaced[0]) {
            state.patternIdx = 1;
            state.phase = 'guess';
            state.guess = null;
            state.patternBounce = -1;
            layoutScene();
            updateUI();
          }
        }, 2300);
      } else {
        state.patternDone = true;
        state.done = true;
        state.phase = 'done';
      }
    } else {
      state.orderHint = '再看看規律，下一片是什麼？';
      sfxWrong();
    }
    updateUI();
  }

  function runDemo() {
    if (state.step === 1) {
      if (state.phase === 'guess') state.guess = 7;
      state.phase = 'act';
      startCount();
    } else if (state.step === 2) {
      if (state.phase === 'guess') state.guess = 'small';
      state.phase = 'act';
      orderTrees.forEach(t => {
        const targetSlot = t.size - 1;
        t.slot = targetSlot;
        t.x = boardRect.slots[targetSlot].cx;
        t.y = boardRect.slots[targetSlot].y + boardRect.slots[targetSlot].h - 8;
      });
      checkOrder();
    } else if (state.step === 3) {
      const pDef = PATTERN_DEFS[state.patternIdx];
      if (state.phase === 'guess') state.guess = pDef.answer;
      state.phase = 'act';
      placeLeafInSlot(pDef.answer);
    }
  }

  function setStep(n, keepGuess = false) {
    state.step = Math.max(1, Math.min(3, n));
    if (!keepGuess) {
      state.phase = 'guess';
      state.guess = null;
    }
    state.counting = false;
    state.orderHint = '';
    selectedIdx = 0;
    if (state.step === 1) {
      state.count = 0;
      countTrees.forEach(t => { t.counted = false; t.jump = 0; });
    } else if (state.step === 2) {
      state.order = [null, null, null, null, null];
      state.orderCorrect = false;
      orderTrees.forEach(t => { t.slot = null; t.shake = 0; t.grow = 0; });
    } else if (state.step === 3) {
      state.patternIdx = 0;
      state.patternPlaced = [null, null];
      state.patternDone = false;
      state.pattern = [...PATTERN_DEFS[0].seq];
      state.patternBounce = -1;
    }
    layoutScene();
    updateUI();
  }

  function reset() {
    particles = [];
    pops = [];
    state.done = false;
    setStep(1);
  }

  // Pointer interactions
  function getPos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  canvas.addEventListener('pointerdown', e => {
    if (state.phase === 'guess') return;
    const p = getPos(e);
    if (state.step === 2) {
      for (let i = orderTrees.length - 1; i >= 0; i--) {
        const t = orderTrees[i];
        const th = treePixelSize(t.size);
        if (Math.abs(p.x - t.x) < 34 && p.y <= t.y + 10 && p.y >= t.y - th - 12) {
          dragItem = { type: 'tree', size: t.size, x: p.x, y: p.y };
          t.slot = null;
          canvas.setPointerCapture(e.pointerId);
          sfxPlace();
          return;
        }
      }
    } else if (state.step === 3 && state.phase === 'act') {
      for (let i = 0; i < patternTrays.length; i++) {
        const tr = patternTrays[i];
        if (Math.hypot(p.x - tr.x, p.y - tr.y) < Math.max(36, tr.r + 6)) {
          dragItem = { type: 'leaf', id: tr.id, kind: tr.kind, x: p.x, y: p.y };
          canvas.setPointerCapture(e.pointerId);
          sfxPlace();
          return;
        }
      }
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', e => {
    if (!dragItem) return;
    const p = getPos(e);
    dragItem.x = p.x;
    dragItem.y = p.y;
  }, { signal: ctx.signal });

  function finishDrag() {
    if (!dragItem) return;
    const d = dragItem;
    dragItem = null;
    if (d.type === 'tree') {
      const t = orderTrees.find(tr => tr.size === d.size);
      if (!t) return;
      let hit = null;
      boardRect.slots.forEach(s => {
        if (d.x >= s.x - 10 && d.x <= s.x + s.w + 10 && d.y >= s.y - 20 && d.y <= s.y + s.h + 34) {
          hit = s;
        }
      });
      if (hit) {
        // If occupied, swap occupant back to home
        const occ = orderTrees.find(tr => tr.slot === hit.i);
        if (occ) {
          occ.slot = null;
          occ.x = occ.homeX;
          occ.y = occ.homeY;
        }
        t.slot = hit.i;
        t.x = hit.cx;
        t.y = hit.y + hit.h - 8;
        sfxPlace();
        checkOrder();
      } else {
        t.slot = null;
        t.x = t.homeX;
        t.y = t.homeY;
        checkOrder();
      }
    } else if (d.type === 'leaf') {
      const last = boardRect.slots[boardRect.slots.length - 1];
      if (Math.hypot(d.x - last.cx, d.y - last.cy) < Math.max(48, last.w)) {
        placeLeafInSlot(d.id);
      }
    }
  }
  canvas.addEventListener('pointerup', finishDrag, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', finishDrag, { signal: ctx.signal });

  // Button listeners
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.step)), { signal: ctx.signal });
  });
  prevBtn.addEventListener('click', () => setStep(state.step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(state.step + 1), { signal: ctx.signal });
  primaryBtn.addEventListener('click', runDemo, { signal: ctx.signal });
  retryBtn.addEventListener('click', () => setStep(state.step), { signal: ctx.signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateUI();
    }
  }, { signal: ctx.signal });

  // Keyboard controls
  labEl.addEventListener('keydown', e => {
    if (e.key === '1' || e.key === '2' || e.key === '3') {
      setStep(Number(e.key));
      return;
    }
    if (e.key === 'r' || e.key === 'R') {
      reset();
      return;
    }
    if (state.phase === 'act' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      const max = state.step === 2
        ? orderTrees.filter(t => t.slot == null).length
        : patternTrays.length;
      if (max > 0) {
        selectedIdx = (selectedIdx + (e.key === 'ArrowRight' ? 1 : max - 1)) % max;
      }
      return;
    }
    if (state.phase === 'act' && e.key === 'Enter') {
      if (state.step === 1) {
        startCount();
      } else if (state.step === 2) {
        const unplaced = orderTrees.filter(t => t.slot == null);
        const t = unplaced[selectedIdx] || unplaced[0];
        const emptySlot = boardRect.slots.find(s => !orderTrees.some(tr => tr.slot === s.i));
        if (t && emptySlot) {
          t.slot = emptySlot.i;
          t.x = emptySlot.cx;
          t.y = emptySlot.y + emptySlot.h - 8;
          selectedIdx = 0;
          sfxPlace();
          checkOrder();
        }
      } else if (state.step === 3) {
        const tr = patternTrays[selectedIdx] || patternTrays[0];
        if (tr) placeLeafInSlot(tr.id);
      }
    }
  }, { signal: ctx.signal });

  // Tick loop via ctx.onTick
  const stopTick = ctx.onTick(dt => {
    const dts = dt / 1000;
    time += dts;
    if (!reducedMotion) {
      clouds.forEach(c => {
        c.x += c.spd * dts;
        if (c.x > 1.12) c.x = -0.14;
      });
    }

    // Step 1 counting sequence
    if (state.counting && state.step === 1) {
      state.countTimer += dts;
      if (state.countTimer >= 0.48) {
        state.countTimer = 0;
        if (state.count < countTrees.length) {
          const t = countTrees[state.count];
          t.counted = true;
          t.jump = 20;
          sfxPop(state.count);
          state.count++;
        } else {
          state.counting = false;
          state.phase = 'done';
          sfxDing();
          spawnPop('7 棵！', W / 2, H * 0.24, '#1f555c');
          spawnParticles(W / 2, H * 0.35, 16);
          updateUI();
        }
      }
    }
    countTrees.forEach(t => { if (t.jump > 0) t.jump = Math.max(0, t.jump - 60 * dts); });

    // Step 2 animations
    orderTrees.forEach(t => { if (t.shake > 0) t.shake = Math.max(0, t.shake - 2.2 * dts); });
    if (state.orderGrowIdx >= 0) {
      state.orderGrowTimer += dts * 2.6;
      const t = orderTrees.find(tr => tr.slot === state.orderGrowIdx);
      if (t) t.grow = Math.min(1, state.orderGrowTimer);
      if (state.orderGrowTimer >= 1) {
        if (t) t.grow = 0;
        state.orderGrowTimer = 0;
        state.orderGrowIdx++;
        if (state.orderGrowIdx >= 5) state.orderGrowIdx = -1;
      }
    }

    // Step 3 rhythm bounce
    if (state.patternBounce >= 0) {
      state.patternBounceTimer += dts * 2.8;
      if (state.patternBounceTimer >= 1) {
        state.patternBounceTimer = 0;
        state.patternBounce++;
        const len = PATTERN_DEFS[state.patternIdx].seq.length + 1;
        if (state.patternBounce < len) {
          sfxPop(state.patternBounce);
        } else {
          state.patternBounce = -1;
        }
      }
    }

    // Particles & pops
    particles = particles.filter(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.12;
      p.life -= dts * 1.4;
      return p.life > 0;
    });
    pops = pops.filter(p => {
      p.y -= 28 * dts;
      p.scale = Math.min(1.15, p.scale + 2.2 * dts);
      p.life -= dts * 0.9;
      return p.life > 0;
    });

    render();
  });

  // Resize observer
  const ro = new ResizeObserver(() => {
    layoutScene();
    render();
  });
  ro.observe(stageWrap);

  // Initial setup
  layoutScene();
  if (ctx.shot === 'poster') {
    state.step = 2;
    state.phase = 'done';
    state.guess = 'small';
    layoutScene();
    orderTrees.forEach(t => {
      t.slot = t.size - 1;
      t.x = boardRect.slots[t.slot].cx;
      t.y = boardRect.slots[t.slot].y + boardRect.slots[t.slot].h - 8;
    });
    state.order = [1, 2, 3, 4, 5];
    state.orderCorrect = true;
  }
  updateUI();
  render();

  // Test hook
  (window.__labs ||= {})['L2_order'] = {
    setStep(n) { setStep(n); },
    setParam(key, value) {
      if (key === 'patternIdx') {
        state.patternIdx = value;
        layoutScene();
        updateUI();
      } else if (key === 'guess') {
        handleGuess(value);
      }
    },
    run() { runDemo(); },
    state() {
      return {
        step: state.step,
        phase: state.phase,
        guess: state.guess,
        count: state.count,
        order: [...state.order],
        orderCorrect: state.orderCorrect,
        pattern: [...state.pattern],
        patternDone: state.patternDone,
        done: state.done
      };
    }
  };

  function destroy() {
    ro.disconnect();
    if (typeof stopTick === 'function') stopTick();
  }

  return { reset, destroy };
}
