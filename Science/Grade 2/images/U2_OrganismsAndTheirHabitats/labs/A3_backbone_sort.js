export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--radius:14px;--text:#1f3436;--muted:#5e7376;--main:#1f555c;--main-soft:#e6f5f7;--accent:#f2a28a;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:10px;background:var(--bg);color:var(--text);font-family:var(--font);font-size:16px;line-height:1.5;overflow-x:hidden;border-radius:var(--radius);border:1px solid var(--border)}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1 1 auto;min-width:0}.lab .ck-ui-tab{flex:1 1 auto;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:4px}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#e6f1ef;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}.lab-canvas.is-dragging{cursor:grabbing}.lab-canvas:focus-visible{outline:3px solid var(--main);outline-offset:-3px}.lab-panel{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:10px;align-items:stretch}.lab.is-narrow .lab-panel{grid-template-columns:minmax(0,1fr)}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;gap:8px;min-width:0}.lab-step-title{font-size:14px;font-weight:700;color:var(--main);display:flex;align-items:center;gap:6px}.lab-body{display:flex;flex-direction:column;gap:6px}.lab-line{margin:0;font-size:16px;color:var(--text)}.lab-line.is-strong{font-weight:700}.lab-line.is-book{margin-top:2px;padding:6px 10px;background:var(--main-soft);border-left:3px solid var(--main);border-radius:8px;font-size:15px;color:var(--main)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.lab-choices:empty{display:none}.lab .ck-ui-choice{flex:1 1 110px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px}.lab-ops,.lab-secs{display:flex;flex-direction:column;gap:8px}.lab-ops:empty,.lab-secs:empty{display:none}.lab .ck-ui-op,.lab .ck-ui-sec{width:100%;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px}.lab .ck-ui-nav{display:flex;gap:8px;justify-content:flex-end;margin-top:auto;width:100%}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:4px}.lab-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.lab.is-narrow{padding:8px}.lab.is-narrow .lab-msg,.lab.is-narrow .lab-ctrl{padding:10px 12px}";
export const html = "<div class=\"lab\" data-lab=\"A3_backbone_sort\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 看燈箱</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 分一分</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 你呢？</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"動物脊椎分類實驗場景\"></canvas></div><div class=\"lab-panel\"><div class=\"lab-msg\" aria-live=\"polite\"><div class=\"lab-step-title\"></div><div class=\"lab-body\"></div><div class=\"lab-choices\"></div></div><div class=\"lab-ctrl\"><div class=\"lab-ops\"></div><div class=\"lab-secs\"></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></div></div></div>";
const LAB_ID = 'A3_backbone_sort';
const FONT = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';

const META = {
  deer:      { name: '鹿',   backbone: true,  group: 'mammals' },
  trout:     { name: '鱒魚', backbone: true,  group: 'fish' },
  frog:      { name: '青蛙', backbone: true,  group: 'amphibians' },
  lizard:    { name: '蜥蜴', backbone: true,  group: 'reptiles' },
  butterfly: { name: '蝴蝶', backbone: false, group: 'insects' },
  snail:     { name: '蝸牛', backbone: false, group: 'snail' },
  coral:     { name: '珊瑚', backbone: false, group: 'coral' },
  earthworm: { name: '蚯蚓', backbone: false, group: 'worm' },
  corbin:    { name: '柯賓', backbone: true,  group: 'human' }
};

const STEP1_IDS = ['deer', 'butterfly'];
const STEP2_POOL = ['snail', 'trout', 'coral', 'frog', 'earthworm', 'lizard'];
const ALL_ANIMALS = ['deer', 'trout', 'frog', 'lizard', 'butterfly', 'snail', 'coral', 'earthworm'];

const STEP_TITLES = {
  1: '① 用燈箱看一看',
  2: '② 分一分',
  3: '③ 你呢？'
};

function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
function lerp(a, b, t) { return a + (b - a) * t; }
function easeOut(t) { return 1 - (1 - t) * (1 - t) * (1 - t); }
function easeInOut(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

function rr(c, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rad, y);
  c.arcTo(x + w, y, x + w, y + h, rad);
  c.arcTo(x + w, y + h, x, y + h, rad);
  c.arcTo(x, y + h, x, y, rad);
  c.arcTo(x, y, x + w, y, rad);
  c.closePath();
}

function inside(px, py, r, pad = 0) {
  return px >= r.x - pad && px <= r.x + r.w + pad && py >= r.y - pad && py <= r.y + r.h + pad;
}

export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const stage = root.querySelector('.lab-stage');
  const canvas = root.querySelector('.lab-canvas');
  const c = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-act="mute"]');
  const prevBtn = root.querySelector('[data-act="prev"]');
  const nextBtn = root.querySelector('[data-act="next"]');
  const titleEl = root.querySelector('.lab-step-title');
  const bodyEl = root.querySelector('.lab-body');
  const choicesEl = root.querySelector('.lab-choices');
  const opsEl = root.querySelector('.lab-ops');
  const secsEl = root.querySelector('.lab-secs');

  const signal = ctx?.signal;
  const listenOpts = signal ? { signal } : undefined;
  const reducedMotion = typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Audio helpers
  let localMuted = false;
  let localAc = null;
  function isMuted() {
    if (typeof ctx?.audio?.muted === 'boolean') return ctx.audio.muted;
    if (typeof ctx?.audio?.isMuted === 'function') return Boolean(ctx.audio.isMuted());
    return localMuted;
  }
  function getAudioCtx() {
    if (ctx?.audio?.ctx && typeof ctx.audio.ctx.createOscillator === 'function') {
      return ctx.audio.ctx;
    }
    if (!localAc) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try { localAc = new AC(); } catch { return null; }
      }
    }
    return localAc;
  }
  function playTone(freq, dur, type = 'sine', vol = 0.09, delay = 0, freqEnd = null) {
    if (isMuted()) return;
    const ac = getAudioCtx();
    if (!ac) return;
    try {
      if (ac.state === 'suspended' && ac.resume) ac.resume().catch(() => {});
      const t0 = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(vol, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch {}
  }
  function playSfx(kind) {
    if (isMuted()) return;
    if (kind === 'click') {
      playTone(620, 0.055, 'triangle', 0.07, 0, 420);
    } else if (kind === 'pop') {
      playTone(280, 0.13, 'sine', 0.11, 0, 560);
    } else if (kind === 'ding') {
      playTone(880, 0.24, 'sine', 0.09, 0);
      playTone(1320, 0.34, 'sine', 0.07, 0.07);
    } else if (kind === 'nope') {
      playTone(300, 0.14, 'triangle', 0.07, 0, 210);
      playTone(220, 0.18, 'triangle', 0.06, 0.1, 175);
    } else if (kind === 'win') {
      playTone(587, 0.16, 'sine', 0.08, 0);
      playTone(784, 0.18, 'sine', 0.08, 0.09);
      playTone(1047, 0.34, 'sine', 0.09, 0.18);
    }
  }
  function syncMuteBtn() {
    const m = isMuted();
    muteBtn.textContent = m ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', m ? 'true' : 'false');
    muteBtn.setAttribute('aria-label', m ? '開啟聲音' : '靜音');
  }
  function toggleMute() {
    if (typeof ctx?.audio?.toggle === 'function') {
      ctx.audio.toggle();
      localMuted = isMuted();
    } else if (typeof ctx?.audio?.setMuted === 'function') {
      localMuted = !isMuted();
      ctx.audio.setMuted(localMuted);
    } else {
      localMuted = !localMuted;
      if (ctx?.audio && typeof ctx.audio === 'object' && 'muted' in ctx.audio) {
        try { ctx.audio.muted = localMuted; } catch {}
      }
    }
    syncMuteBtn();
    if (!isMuted()) playSfx('click');
  }

  // Per-step persistent state
  function freshStepStates() {
    return {
      1: { guess: null, phase: 'guess', scanned: [], onLightbox: null },
      2: { guess: null, phase: 'guess', backbone: ['deer'], none: ['butterfly'], onLightbox: null, lastMsg: '' },
      3: { guess: null, phase: 'guess', onLightbox: null, done: false }
    };
  }
  let step = 1;
  let ss = freshStepStates();
  let selectedId = null;

  // Dynamic motion & FX state
  let w = 640, h = 400, dpr = 1, narrow = false;
  let layout = null;
  let t = 0;
  let lastTickArg = 0;
  let blinkNext = 2.6, blinkLeft = 0;
  let scanY = 0;
  let basketPulse = { backbone: 0, none: 0 };
  let corbinReact = 0;
  let toast = null; // { text, timer, dur, kind }
  let sparkles = [];
  let glide = null; // { id, x0, y0, x1, y1, r0, r1, t, dur, done }
  let bounce = null; // { id, x, y, t, dur, tx, ty, shake }
  let demoQueue = [];
  let holdTimer = null; // { dur, t, fn }
  let drag = null; // { id, pid, sx, sy, x, y, moved, fromLightbox, w, h }
  let hoverTarget = null; // 'lightbox' | 'backbone' | 'none' | null
  let corbinPos = null; // smooth walk target { x, y, toX, toY, t, dur }
  let lastHoverId = null;

  const clouds = [
    { x: 0.14, y: 0.18, s: 0.9, v: 0.012 },
    { x: 0.62, y: 0.14, s: 1.15, v: 0.008 },
    { x: 0.88, y: 0.27, s: 0.72, v: 0.015 }
  ];
  const motes = Array.from({ length: 10 }, (_, i) => ({
    x: 0.1 + (i * 0.087) % 0.8,
    y: 0.08 + (i * 0.13) % 0.62,
    r: 1.4 + (i % 3) * 0.9,
    p: i * 1.1
  }));

  function cur() { return ss[step]; }

  function getSorted() {
    if (step === 1) return { backbone: [], none: [] };
    if (step === 2) return { backbone: [...ss[2].backbone], none: [...ss[2].none] };
    return {
      backbone: ss[3].done
        ? ['deer', 'trout', 'frog', 'lizard', 'corbin']
        : ['deer', 'trout', 'frog', 'lizard'],
      none: ['butterfly', 'snail', 'coral', 'earthworm']
    };
  }

  function getRemaining() {
    if (step === 1) return STEP1_IDS.filter(id => !ss[1].scanned.includes(id));
    if (step === 2) {
      const done = new Set([...ss[2].backbone, ...ss[2].none]);
      return STEP2_POOL.filter(id => !done.has(id));
    }
    return ss[3].done ? [] : ['corbin'];
  }

  function getTrayIds() {
    if (step === 1) return STEP1_IDS;
    if (step === 2) return getRemaining();
    return [];
  }

  function getState() {
    return {
      step,
      phase: cur().phase,
      guess: cur().guess,
      sorted: getSorted(),
      remaining: getRemaining(),
      onLightbox: cur().onLightbox
    };
  }

  function showToast(text, dur = 1.9, kind = 'info') {
    toast = { text, timer: 0, dur, kind };
  }

  function spawnSparkles(cx, cy, count = 14, color = '#ffe07d') {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const spd = 48 + Math.random() * 88;
      sparkles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        size: 4 + Math.random() * 5,
        life: 0,
        max: 0.55 + Math.random() * 0.35,
        color: i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? color : '#9ef0f7'
      });
    }
  }

  function clearActions() {
    glide = null;
    bounce = null;
    demoQueue = [];
    holdTimer = null;
    drag = null;
    hoverTarget = null;
    corbinPos = null;
    canvas.classList.remove('is-dragging');
  }

  function computeLayout(W, H) {
    const isN = W < 560;
    const pad = Math.max(8, Math.round(W * 0.02));

    if (isN) {
      const wallH = H * 0.36;
      const lightbox = {
        x: Math.round(W * 0.03),
        y: Math.round(H * 0.03),
        w: Math.round(W * 0.63),
        h: Math.round(H * 0.29)
      };
      const corbinBg = {
        cx: W * 0.83,
        by: H * 0.37,
        scale: clamp(W / 400, 0.72, 1.05)
      };
      const bY = Math.round(H * 0.36);
      const bH = Math.round(H * 0.24);
      const bGap = Math.round(W * 0.04);
      const bW = Math.round((W - pad * 2 - bGap) / 2);
      const leftBasket = { x: pad, y: bY, w: bW, h: bH, kind: 'backbone' };
      const rightBasket = { x: pad + bW + bGap, y: bY, w: bW, h: bH, kind: 'none' };

      const trayY = Math.round(H * 0.63);
      const trayH = Math.round(H * 0.345);
      const cardRects = {};

      if (step === 1) {
        const cw = Math.min(138, Math.round((W - pad * 2 - 18) / 2));
        const ch = Math.min(trayH - 6, 108);
        const startX = Math.round((W - (cw * 2 + 18)) / 2);
        const cy = trayY + Math.round((trayH - ch) / 2);
        cardRects.deer = { x: startX, y: cy, w: cw, h: ch, horiz: false };
        cardRects.butterfly = { x: startX + cw + 18, y: cy, w: cw, h: ch, horiz: false };
      } else if (step === 2) {
        const cols = 3, rows = 2, gapX = 6, gapY = 6;
        const cw = Math.floor((W - pad * 2 - gapX * (cols - 1)) / cols);
        const ch = Math.floor((trayH - gapY * (rows - 1)) / rows);
        const rem = getTrayIds();
        rem.forEach((id, i) => {
          const r = Math.floor(i / cols);
          const col = i % cols;
          cardRects[id] = {
            x: pad + col * (cw + gapX),
            y: trayY + r * (ch + gapY),
            w: cw,
            h: ch,
            horiz: true
          };
        });
      }

      const corbinStart = {
        cx: W * 0.56,
        by: H * 0.94,
        scale: clamp(H / 320, 0.85, 1.15)
      };
      const corbinDone = {
        cx: leftBasket.x + leftBasket.w * 0.5,
        by: H * 0.94,
        scale: clamp(H / 320, 0.85, 1.15)
      };

      const lbDrop = {
        x: lightbox.x + 8,
        y: lightbox.y + 8,
        w: lightbox.w - 16,
        h: lightbox.h - 16
      };

      return {
        W, H, isN, pad, wallH,
        lightbox, lbDrop,
        leftBasket, rightBasket,
        trayRect: { x: pad - 2, y: trayY - 4, w: W - pad * 2 + 4, h: trayH + 8 },
        cardRects,
        corbinBg, corbinStart, corbinDone,
        corbinHit: (pt) => ({
          x: pt.cx - 44 * pt.scale,
          y: pt.by - 102 * pt.scale,
          w: 88 * pt.scale,
          h: 108 * pt.scale
        })
      };
    }

    // Wide layout (>= 560px)
    const wallH = H * 0.42;
    const lbW = Math.round(W * 0.42);
    const lbH = Math.round(H * 0.34);
    const lightbox = {
      x: Math.round(W * 0.285),
      y: Math.round(H * 0.035),
      w: lbW,
      h: lbH
    };
    const bY = Math.round(H * 0.435);
    const bH = Math.round(H * 0.25);
    const bW = Math.round(W * 0.285);
    const leftBasket = { x: Math.round(W * 0.19), y: bY, w: bW, h: bH, kind: 'backbone' };
    const rightBasket = { x: Math.round(W * 0.505), y: bY, w: bW, h: bH, kind: 'none' };

    const trayY = Math.round(H * 0.72);
    const trayH = Math.round(H * 0.245);
    const cardRects = {};

    if (step === 1) {
      const cw = Math.min(148, Math.round(W * 0.2));
      const ch = Math.min(trayH, 108);
      const gap = 28;
      const sx = Math.round((W * 0.99 - (cw * 2 + gap)) / 2);
      const cy = trayY + Math.round((trayH - ch) / 2);
      cardRects.deer = { x: sx, y: cy, w: cw, h: ch, horiz: false };
      cardRects.butterfly = { x: sx + cw + gap, y: cy, w: cw, h: ch, horiz: false };
    } else if (step === 2) {
      const rem = getTrayIds();
      const cols = 6;
      const gap = 8;
      const totalW = W - pad * 2;
      const cw = Math.floor((totalW - gap * (cols - 1)) / cols);
      const ch = Math.min(trayH, 108);
      const cy = trayY + Math.round((trayH - ch) / 2);
      const offsetX = pad + Math.round(((cols - rem.length) * (cw + gap)) / 2);
      rem.forEach((id, i) => {
        cardRects[id] = {
          x: offsetX + i * (cw + gap),
          y: cy,
          w: cw,
          h: ch,
          horiz: false
        };
      });
    }

    const cScale = clamp(H / 340, 0.95, 1.38);
    const corbinBg = { cx: W * 0.895, by: H * 0.66, scale: cScale };
    const corbinStart = { cx: W * 0.895, by: H * 0.68, scale: cScale };
    const corbinDone = { cx: W * 0.095, by: H * 0.68, scale: cScale };

    return {
      W, H, isN, pad, wallH,
      lightbox,
      lbDrop: { x: lightbox.x + 10, y: lightbox.y + 10, w: lightbox.w - 20, h: lightbox.h - 20 },
      leftBasket, rightBasket,
      trayRect: { x: pad - 2, y: trayY - 4, w: W - pad * 2 + 4, h: trayH + 8 },
      cardRects,
      corbinBg, corbinStart, corbinDone,
      corbinHit: (pt) => ({
        x: pt.cx - 42 * pt.scale,
        y: pt.by - 106 * pt.scale,
        w: 84 * pt.scale,
        h: 112 * pt.scale
      })
    };
  }

  function resize() {
    const rw = stage.clientWidth || lab.clientWidth || 360;
    w = clamp(Math.round(rw), 280, 800);
    narrow = w < 560;
    lab.classList.toggle('is-narrow', narrow);
    lab.classList.toggle('is-wide', !narrow);
    const ratio = narrow ? 1.1 : 1.6;
    h = Math.round(clamp(w / ratio, 240, 480));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    layout = computeLayout(w, h);
    render();
  }

  // Card rect helper (keeps fixed slots in step 2? reflow neatly as sorted)
  function cardCenter(id) {
    if (id === 'corbin') {
      const pt = ss[3].done ? layout.corbinDone : layout.corbinStart;
      return { x: pt.cx, y: pt.by - 50 * pt.scale };
    }
    const r = layout.cardRects[id];
    if (r) return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
    return { x: w / 2, y: h * 0.85 };
  }

  function basketCenter(kind) {
    const b = kind === 'backbone' ? layout.leftBasket : layout.rightBasket;
    return { x: b.x + b.w / 2, y: b.y + b.h * 0.42 };
  }

  function lbCenter() {
    const lb = layout.lightbox;
    return { x: lb.x + lb.w / 2, y: lb.y + lb.h * 0.54 };
  }

  // DOM UI syncing
  function makeEl(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }

  function syncUI() {
    const st = cur();
    tabBtns.forEach(btn => {
      const n = Number(btn.dataset.step);
      const act = n === step;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;
    syncMuteBtn();

    titleEl.textContent = STEP_TITLES[step];
    bodyEl.textContent = '';
    choicesEl.textContent = '';
    opsEl.textContent = '';
    secsEl.textContent = '';

    // Message card content
    if (step === 1) {
      if (st.phase === 'guess') {
        bodyEl.append(makeEl('p', 'lab-line is-strong', '鹿有脊椎嗎？'));
        addChoice('yes', '🦴 有');
        addChoice('no', '❌ 沒有');
      } else if (st.phase === 'act') {
        const hasDeer = st.scanned.includes('deer');
        const hasBut = st.scanned.includes('butterfly');
        if (!hasDeer && !hasBut) {
          bodyEl.append(makeEl('p', 'lab-line is-strong', '把鹿和蝴蝶拖到燈箱上看看！'));
          bodyEl.append(makeEl('p', 'lab-line', '也可以按「示範」看做法。'));
        } else if (hasDeer && !hasBut) {
          bodyEl.append(makeEl('p', 'lab-line is-strong', '鹿背上有脊椎！'));
          bodyEl.append(makeEl('p', 'lab-line', '再把蝴蝶拖到燈箱上看看。'));
        } else if (!hasDeer && hasBut) {
          bodyEl.append(makeEl('p', 'lab-line is-strong', '蝴蝶沒有脊椎！'));
          bodyEl.append(makeEl('p', 'lab-line', '再把鹿拖到燈箱上看看。'));
        } else {
          bodyEl.append(makeEl('p', 'lab-line is-strong', '兩隻都看清楚了！'));
        }
      } else {
        const ok = st.guess === 'yes';
        bodyEl.append(makeEl('p', 'lab-line is-strong', ok ? '猜對了！鹿有脊椎，蝴蝶沒有。' : '不是喔！鹿有脊椎，蝴蝶沒有。'));
        bodyEl.append(makeEl('p', 'lab-line', '脊椎是背上一節一節的骨頭。'));
        bodyEl.append(makeEl('p', 'lab-line is-book', '課本說：哺乳類是有脊椎的動物。'));
      }
    } else if (step === 2) {
      if (st.phase === 'guess') {
        bodyEl.append(makeEl('p', 'lab-line is-strong', '蝸牛要放進哪一個籃子？'));
        addChoice('backbone', '🦴 有脊椎');
        addChoice('none', '❌ 沒有脊椎');
      } else if (st.phase === 'act') {
        const msg = st.lastMsg || '把卡片拖進籃子，可以先照燈箱！';
        bodyEl.append(makeEl('p', 'lab-line is-strong', msg));
        const remCount = getRemaining().length;
        if (remCount > 0) {
          bodyEl.append(makeEl('p', 'lab-line', '也可以按「示範」幫忙分。'));
        }
      } else {
        const ok = st.guess === 'none';
        bodyEl.append(makeEl('p', 'lab-line is-strong', ok ? '猜對了！蝸牛沒有脊椎。' : '不是喔！蝸牛沒有脊椎。'));
        bodyEl.append(makeEl('p', 'lab-line', '魚、青蛙、蜥蜴有脊椎；昆蟲、蝸牛、珊瑚沒有。'));
        bodyEl.append(makeEl('p', 'lab-line is-book', '課本說：沒有脊椎的動物包括昆蟲、蝸牛和珊瑚。'));
      }
    } else {
      if (st.phase === 'guess') {
        bodyEl.append(makeEl('p', 'lab-line is-strong', '你也有脊椎嗎？'));
        addChoice('yes', '🙋 有');
        addChoice('no', '🤔 沒有');
      } else if (st.phase === 'act') {
        if (st.onLightbox === 'corbin') {
          bodyEl.append(makeEl('p', 'lab-line is-strong', '哇！柯賓背上有脊椎！'));
        } else {
          bodyEl.append(makeEl('p', 'lab-line is-strong', '把柯賓拖到燈箱上看看！'));
          bodyEl.append(makeEl('p', 'lab-line', '也可以按「示範」看結果。'));
        }
      } else {
        const ok = st.guess === 'yes';
        bodyEl.append(makeEl('p', 'lab-line is-strong', ok ? '猜對了！我們人也有脊椎。' : '不是喔！我們人也有脊椎。'));
        bodyEl.append(makeEl('p', 'lab-line', '人是哺乳類。'));
        bodyEl.append(makeEl('p', 'lab-line is-book', '課本說：你也有脊椎嗎？'));
      }
    }

    // Control card buttons: hidden BEFORE guess!
    if (st.phase !== 'guess') {
      if (st.phase === 'act') {
        const demoBtn = makeEl('button', 'ck-ui-op', '示範');
        demoBtn.type = 'button';
        demoBtn.dataset.act = 'demo';
        if (demoQueue.length > 0 || glide || holdTimer) demoBtn.classList.add('is-on');
        demoBtn.addEventListener('click', () => {
          playSfx('click');
          startDemo();
        }, listenOpts);
        opsEl.append(demoBtn);
      }
      const retryBtn = makeEl('button', 'ck-ui-sec', '再試一次');
      retryBtn.type = 'button';
      retryBtn.dataset.act = 'retry';
      retryBtn.addEventListener('click', () => {
        playSfx('click');
        resetCurrentStep();
      }, listenOpts);
      secsEl.append(retryBtn);
    }
  }

  function addChoice(val, label) {
    const btn = makeEl('button', 'ck-ui-choice', label);
    btn.type = 'button';
    if (cur().guess === val) btn.classList.add('is-selected');
    btn.addEventListener('click', () => {
      playSfx('click');
      selectGuess(val);
    }, listenOpts);
    choicesEl.append(btn);
  }

  function selectGuess(val) {
    const st = cur();
    st.guess = val;
    st.phase = 'act';
    if (step === 2) st.lastMsg = '';
    selectedId = defaultSelected();
    syncUI();
    layout = computeLayout(w, h);
    render();
  }

  function defaultSelected() {
    if (step === 1) {
      const rem = getRemaining();
      return rem[0] || 'deer';
    }
    if (step === 2) {
      const rem = getRemaining();
      return rem[0] || null;
    }
    return ss[3].done ? null : 'corbin';
  }

  function resetCurrentStep() {
    clearActions();
    toast = null;
    if (step === 1) {
      ss[1] = { guess: null, phase: 'guess', scanned: [], onLightbox: null };
    } else if (step === 2) {
      ss[2] = { guess: null, phase: 'guess', backbone: ['deer'], none: ['butterfly'], onLightbox: null, lastMsg: '' };
    } else {
      ss[3] = { guess: null, phase: 'guess', onLightbox: null, done: false };
    }
    selectedId = null;
    layout = computeLayout(w, h);
    syncUI();
    render();
  }

  function setStep(n) {
    const target = clamp(Math.round(Number(n) || 1), 1, 3);
    if (target === step) return;
    clearActions();
    toast = null;
    step = target;
    selectedId = cur().phase === 'act' ? defaultSelected() : null;
    layout = computeLayout(w, h);
    syncUI();
    render();
  }

  // Action logic
  function placeOnLightbox(id, fromDemo = false) {
    const st = cur();
    st.onLightbox = id;
    scanY = 0;
    playSfx('pop');
    const cPt = lbCenter();
    spawnSparkles(cPt.x, cPt.y, 8, '#a7f0ff');

    if (step === 1) {
      if (!st.scanned.includes(id)) st.scanned.push(id);
      selectedId = getRemaining()[0] || id;
      if (st.scanned.includes('deer') && st.scanned.includes('butterfly')) {
        if (!fromDemo && st.phase === 'act') {
          holdTimer = {
            t: 0,
            dur: 0.9,
            fn: () => {
              st.phase = 'result';
              playSfx('win');
              spawnSparkles(cPt.x, cPt.y, 16, '#ffe17d');
              syncUI();
            }
          };
        }
      }
      syncUI();
      render();
    } else if (step === 2) {
      const m = META[id];
      st.lastMsg = m.backbone
        ? `${m.name}有脊椎！放進「有脊椎」。`
        : `${m.name}沒有脊椎！放進「沒有脊椎」。`;
      selectedId = id;
      syncUI();
      render();
    } else if (step === 3 && id === 'corbin') {
      corbinReact = 1;
      syncUI();
      if (!fromDemo && !st.done) {
        holdTimer = {
          t: 0,
          dur: 1.35,
          fn: () => walkCorbinToBasket()
        };
      }
      render();
    }
  }

  function walkCorbinToBasket() {
    const st = ss[3];
    if (st.done) return;
    st.onLightbox = null;
    const from = lbCenter();
    const to = layout.corbinDone;
    corbinPos = { x: from.x, y: from.y + 40 * to.scale, toX: to.cx, toY: to.by, t: 0, dur: 0.65 };
    playSfx('ding');
  }

  function finishCorbinWalk() {
    const st = ss[3];
    st.done = true;
    st.onLightbox = null;
    st.phase = 'result';
    corbinPos = null;
    corbinReact = 1.6;
    const pt = layout.corbinDone;
    spawnSparkles(pt.cx, pt.by - 58 * pt.scale, 18, '#ffe07d');
    playSfx('win');
    selectedId = null;
    syncUI();
    render();
  }

  function tryDropBasket(id, basketKind, originX, originY) {
    if (step !== 2 || cur().phase !== 'act') return false;
    const st = ss[2];
    const m = META[id];
    const right = m.backbone ? 'backbone' : 'none';
    if (basketKind === right) {
      if (st.onLightbox === id) st.onLightbox = null;
      if (!st[right].includes(id)) st[right].push(id);
      basketPulse[right] = 1;
      corbinReact = 0.85;
      playSfx('ding');
      const bc = basketCenter(right);
      spawnSparkles(bc.x, bc.y, 14, right === 'backbone' ? '#9cf0f7' : '#ffcf9e');
      layout = computeLayout(w, h);
      const rem = getRemaining();
      if (rem.length === 0) {
        st.lastMsg = '全部都分好了！';
        selectedId = null;
        holdTimer = {
          t: 0,
          dur: 0.55,
          fn: () => {
            st.phase = 'result';
            playSfx('win');
            spawnSparkles(w / 2, h * 0.45, 22, '#ffe07d');
            syncUI();
          }
        };
      } else {
        st.lastMsg = `放對了！${m.name}${m.backbone ? '有' : '沒有'}脊椎。`;
        selectedId = rem[0];
      }
      syncUI();
      render();
      return true;
    }

    // Wrong basket: bounce gently + hint
    playSfx('nope');
    st.lastMsg = '放到燈箱上看看！';
    showToast('放到燈箱上看看！', 2.0, 'hint');
    const back = st.onLightbox === id ? lbCenter() : cardCenter(id);
    bounce = {
      id,
      x: originX,
      y: originY,
      tx: back.x,
      ty: back.y,
      t: 0,
      dur: 0.42
    };
    syncUI();
    render();
    return false;
  }

  // Animated Demo choreography
  function startDemo() {
    clearActions();
    const st = cur();
    if (st.phase === 'guess') return;

    if (step === 1) {
      const seq = [];
      if (!st.scanned.includes('deer')) seq.push('deer');
      if (!st.scanned.includes('butterfly')) seq.push('butterfly');
      if (seq.length === 0) seq.push('deer', 'butterfly');
      demoQueue = seq.map((id, i) => ({
        kind: 's1_scan',
        id,
        hold: i === seq.length - 1 ? 0.95 : 1.05
      }));
      pumpDemo();
    } else if (step === 2) {
      const rem = getRemaining();
      demoQueue = [];
      rem.forEach(id => {
        demoQueue.push({ kind: 's2_scan', id, hold: 0.5 });
        demoQueue.push({ kind: 's2_sort', id });
      });
      pumpDemo();
    } else if (step === 3) {
      if (st.done) return;
      demoQueue = [
        { kind: 's3_scan', hold: 1.1 },
        { kind: 's3_walk' }
      ];
      pumpDemo();
    }
    syncUI();
  }

  function pumpDemo() {
    if (demoQueue.length === 0) {
      syncUI();
      return;
    }
    const job = demoQueue.shift();
    if (job.kind === 's1_scan') {
      const from = cardCenter(job.id);
      const to = lbCenter();
      if (cur().onLightbox === job.id) cur().onLightbox = null;
      glide = {
        id: job.id,
        x0: from.x, y0: from.y,
        x1: to.x, y1: to.y,
        t: 0, dur: 0.48,
        done: () => {
          placeOnLightbox(job.id, true);
          holdTimer = {
            t: 0, dur: job.hold,
            fn: () => {
              if (demoQueue.length > 0) {
                pumpDemo();
              } else {
                ss[1].phase = 'result';
                playSfx('win');
                const lc = lbCenter();
                spawnSparkles(lc.x, lc.y, 18, '#ffe07d');
                syncUI();
              }
            }
          };
        }
      };
    } else if (job.kind === 's2_scan') {
      const from = cardCenter(job.id);
      const to = lbCenter();
      ss[2].onLightbox = null;
      glide = {
        id: job.id,
        x0: from.x, y0: from.y,
        x1: to.x, y1: to.y,
        t: 0, dur: 0.36,
        done: () => {
          placeOnLightbox(job.id, true);
          holdTimer = { t: 0, dur: job.hold, fn: pumpDemo };
        }
      };
    } else if (job.kind === 's2_sort') {
      const targetKind = META[job.id].backbone ? 'backbone' : 'none';
      const from = lbCenter();
      const to = basketCenter(targetKind);
      ss[2].onLightbox = null;
      glide = {
        id: job.id,
        x0: from.x, y0: from.y,
        x1: to.x, y1: to.y,
        t: 0, dur: 0.36,
        done: () => {
          tryDropBasket(job.id, targetKind, to.x, to.y);
          if (demoQueue.length > 0) {
            holdTimer = { t: 0, dur: 0.14, fn: pumpDemo };
          }
        }
      };
    } else if (job.kind === 's3_scan') {
      const from = { x: layout.corbinStart.cx, y: layout.corbinStart.by - 48 * layout.corbinStart.scale };
      const to = lbCenter();
      glide = {
        id: 'corbin',
        x0: from.x, y0: from.y,
        x1: to.x, y1: to.y,
        t: 0, dur: 0.52,
        done: () => {
          placeOnLightbox('corbin', true);
          holdTimer = { t: 0, dur: job.hold, fn: pumpDemo };
        }
      };
    } else if (job.kind === 's3_walk') {
      walkCorbinToBasket();
    }
  }

  // Pointer interactions
  function canvasPt(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (w / rect.width),
      y: (e.clientY - rect.top) * (h / rect.height)
    };
  }

  function hitEntity(px, py) {
    const st = cur();
    if (st.phase === 'guess') return null;

    if (step === 3) {
      if (st.done || st.onLightbox === 'corbin' || corbinPos || glide) return null;
      const hb = layout.corbinHit(layout.corbinStart);
      if (inside(px, py, hb, 8)) return { id: 'corbin', fromLightbox: false };
      return null;
    }

    // Check lightbox first if card sits on it (step 2 allows dragging off lightbox)
    if (step === 2 && st.onLightbox && inside(px, py, layout.lightbox, 4)) {
      return { id: st.onLightbox, fromLightbox: true };
    }
    if (step === 1 && st.onLightbox && inside(px, py, layout.lightbox, 4)) {
      return { id: st.onLightbox, fromLightbox: true };
    }

    const ids = getTrayIds();
    for (let i = ids.length - 1; i >= 0; i--) {
      const id = ids[i];
      if (id === st.onLightbox) continue;
      const r = layout.cardRects[id];
      if (r && inside(px, py, r, 4)) return { id, fromLightbox: false };
    }
    return null;
  }

  function calcHoverTarget(px, py, id) {
    if (inside(px, py, layout.lightbox, 16)) return 'lightbox';
    if (step === 2 && id !== 'corbin') {
      if (inside(px, py, layout.leftBasket, 14)) return 'backbone';
      if (inside(px, py, layout.rightBasket, 14)) return 'none';
    }
    if (step === 3 && id === 'corbin' && inside(px, py, layout.leftBasket, 18)) return 'backbone';
    return null;
  }

  canvas.addEventListener('pointerdown', (e) => {
    canvas.focus?.({ preventScroll: true });
    if (cur().phase === 'guess') {
      playSfx('nope');
      showToast('先猜一猜再動手喔！', 1.6, 'info');
      return;
    }
    const p = canvasPt(e);
    const hit = hitEntity(p.x, p.y);

    // If user clicks empty target while a card is selected (tap-to-place UX!)
    if (!hit && step === 2 && cur().phase === 'act' && selectedId) {
      if (inside(p.x, p.y, layout.lightbox, 10)) {
        clearActions();
        const from = cardCenter(selectedId);
        const to = lbCenter();
        const id = selectedId;
        glide = { id, x0: from.x, y0: from.y, x1: to.x, y1: to.y, t: 0, dur: 0.3, done: () => placeOnLightbox(id) };
        return;
      }
      if (inside(p.x, p.y, layout.leftBasket, 10)) {
        clearActions();
        tryDropBasket(selectedId, 'backbone', p.x, p.y);
        return;
      }
      if (inside(p.x, p.y, layout.rightBasket, 10)) {
        clearActions();
        tryDropBasket(selectedId, 'none', p.x, p.y);
        return;
      }
    }

    if (!hit) return;
    // Cancel active demo so student takes over effortlessly
    if (demoQueue.length > 0 || glide || (holdTimer && step !== 3)) {
      demoQueue = [];
      glide = null;
      if (step !== 3) holdTimer = null;
    }

    e.preventDefault();
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    selectedId = hit.id;
    const cw = hit.id === 'corbin' ? 84 : (layout.cardRects[hit.id]?.w || 96);
    const ch = hit.id === 'corbin' ? 104 : (layout.cardRects[hit.id]?.h || 72);
    drag = {
      id: hit.id,
      pid: e.pointerId,
      sx: p.x,
      sy: p.y,
      x: p.x,
      y: p.y,
      moved: false,
      fromLightbox: hit.fromLightbox,
      w: cw,
      h: ch
    };
    if (hit.fromLightbox) {
      cur().onLightbox = null;
    }
    playSfx('click');
    canvas.classList.add('is-dragging');
    hoverTarget = calcHoverTarget(p.x, p.y, hit.id);
    render();
  }, listenOpts);

  canvas.addEventListener('pointermove', (e) => {
    const p = canvasPt(e);
    if (!drag) {
      const hit = cur().phase !== 'guess' ? hitEntity(p.x, p.y) : null;
      const nid = hit ? hit.id : null;
      if (nid !== lastHoverId) {
        lastHoverId = nid;
        canvas.style.cursor = nid ? 'grab' : 'default';
      }
      return;
    }
    if (e.pointerId !== drag.pid) return;
    drag.x = p.x;
    drag.y = p.y;
    if (Math.hypot(p.x - drag.sx, p.y - drag.sy) > 8) drag.moved = true;
    hoverTarget = calcHoverTarget(p.x, p.y, drag.id);
    render();
  }, listenOpts);

  function endDrag(e) {
    if (!drag || e.pointerId !== drag.pid) return;
    try { canvas.releasePointerCapture(e.pointerId); } catch {}
    canvas.classList.remove('is-dragging');
    const d = drag;
    drag = null;
    const p = canvasPt(e);
    const target = calcHoverTarget(p.x, p.y, d.id);
    hoverTarget = null;

    if (!d.moved) {
      // Tap shortcut!
      if (step === 1) {
        const from = d.fromLightbox ? lbCenter() : cardCenter(d.id);
        const to = lbCenter();
        glide = { id: d.id, x0: from.x, y0: from.y, x1: to.x, y1: to.y, t: 0, dur: 0.34, done: () => placeOnLightbox(d.id) };
      } else if (step === 2) {
        if (d.fromLightbox) {
          cur().onLightbox = d.id;
        } else {
          selectedId = d.id;
        }
      } else if (step === 3 && d.id === 'corbin') {
        const from = { x: layout.corbinStart.cx, y: layout.corbinStart.by - 48 * layout.corbinStart.scale };
        const to = lbCenter();
        glide = { id: 'corbin', x0: from.x, y0: from.y, x1: to.x, y1: to.y, t: 0, dur: 0.42, done: () => placeOnLightbox('corbin') };
      }
      render();
      return;
    }

    if (target === 'lightbox') {
      placeOnLightbox(d.id);
    } else if (step === 2 && (target === 'backbone' || target === 'none')) {
      tryDropBasket(d.id, target, p.x, p.y);
    } else if (step === 3 && d.id === 'corbin' && target === 'backbone') {
      // Friendly: also let Corbin scan briefly on way if dropped straight onto basket!
      placeOnLightbox('corbin');
    } else if (d.fromLightbox && step === 1) {
      // Put back on tray cleanly
      render();
    } else {
      // Gently glide back
      const dest = cardCenter(d.id);
      if (step === 2 && d.fromLightbox) {
        cur().onLightbox = d.id;
      } else if (Math.hypot(p.x - dest.x, p.y - dest.y) > 12) {
        bounce = { id: d.id, x: p.x, y: p.y, tx: dest.x, ty: dest.y, t: 0, dur: 0.25 };
      }
    }
    render();
  }
  canvas.addEventListener('pointerup', endDrag, listenOpts);
  canvas.addEventListener('pointercancel', endDrag, listenOpts);

  // Keyboard shortcuts
  function handleKey(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const onBtn = e.target?.closest?.('button');
    if (onBtn && (e.key === ' ' || e.key === 'Enter')) return;
    if (cur().phase === 'guess') return;

    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const list = step === 3 ? (ss[3].done ? [] : ['corbin']) : getTrayIds();
      if (list.length === 0) return;
      e.preventDefault();
      let idx = list.indexOf(selectedId);
      if (idx < 0) idx = 0;
      else idx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length;
      selectedId = list[idx];
      playSfx('click');
      render();
      return;
    }

    if (e.key === 'Enter') {
      const id = selectedId || defaultSelected();
      if (!id) return;
      e.preventDefault();
      clearActions();
      const from = cardCenter(id);
      const to = lbCenter();
      glide = { id, x0: from.x, y0: from.y, x1: to.x, y1: to.y, t: 0, dur: 0.3, done: () => placeOnLightbox(id) };
      return;
    }

    if (e.key === '1' || e.key === '2') {
      if (step !== 2 || cur().phase !== 'act') return;
      const id = selectedId || defaultSelected();
      if (!id) return;
      e.preventDefault();
      const kind = e.key === '1' ? 'backbone' : 'none';
      const from = cardCenter(id);
      tryDropBasket(id, kind, from.x, from.y);
      return;
    }

    if (e.key === ' ') {
      if (cur().phase !== 'act') return;
      e.preventDefault();
      playSfx('click');
      // Place current card into its right basket (or step demo)
      if (step === 2) {
        const id = selectedId || defaultSelected();
        if (id) {
          clearActions();
          const kind = META[id].backbone ? 'backbone' : 'none';
          const from = cardCenter(id);
          const to = basketCenter(kind);
          glide = { id, x0: from.x, y0: from.y, x1: to.x, y1: to.y, t: 0, dur: 0.35, done: () => tryDropBasket(id, kind, to.x, to.y) };
        }
      } else {
        startDemo();
      }
    }
  }
  lab.addEventListener('keydown', handleKey, listenOpts);

  // Top tabs & nav listeners
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      playSfx('click');
      setStep(Number(btn.dataset.step));
    }, listenOpts);
  });
  muteBtn.addEventListener('click', toggleMute, listenOpts);
  prevBtn.addEventListener('click', () => {
    if (step > 1) {
      playSfx('click');
      setStep(step - 1);
    }
  }, listenOpts);
  nextBtn.addEventListener('click', () => {
    if (step < 3) {
      playSfx('click');
      setStep(step + 1);
    }
  }, listenOpts);

  // Drawing primitives
  function drawBackground(L) {
    const { W, H, wallH } = L;

    // Wall
    const wg = c.createLinearGradient(0, 0, 0, wallH);
    wg.addColorStop(0, '#eef7f4');
    wg.addColorStop(1, '#dcebe7');
    c.fillStyle = wg;
    c.fillRect(0, 0, W, wallH + 6);

    // Subtle vertical wallpaper stripes
    c.fillStyle = 'rgba(255,255,255,0.28)';
    const stripeW = 28;
    for (let x = 0; x < W; x += stripeW * 2) {
      c.fillRect(x, 0, stripeW, wallH);
    }

    // Window showing forest sky & hills
    const winX = L.isN ? W * 0.04 : W * 0.04;
    const winW = L.isN ? W * 0.92 : W * 0.92;
    const winY = 0;
    const winH = wallH * 0.92;

    c.save();
    rr(c, winX, winY - 8, winW, winH + 8, 12);
    c.clip();

    // Sky
    const sky = c.createLinearGradient(0, winY, 0, winH);
    sky.addColorStop(0, '#a8ddf0');
    sky.addColorStop(0.65, '#d9f1f8');
    sky.addColorStop(1, '#eef8ee');
    c.fillStyle = sky;
    c.fillRect(winX, winY, winW, winH);

    // Soft sun halo top-left
    const sunX = winX + winW * 0.14;
    const sunY = winH * 0.28;
    const sg = c.createRadialGradient(sunX, sunY, 4, sunX, sunY, winW * 0.2);
    sg.addColorStop(0, 'rgba(255, 248, 210, 0.85)');
    sg.addColorStop(1, 'rgba(255, 248, 210, 0)');
    c.fillStyle = sg;
    c.fillRect(winX, winY, winW, winH);

    // Drifting clouds
    c.fillStyle = 'rgba(255,255,255,0.88)';
    for (const cl of clouds) {
      const cx = winX + ((cl.x + t * cl.v) % 1.24 - 0.12) * winW;
      const cy = winY + cl.y * winH;
      const r = Math.min(20, winH * 0.13) * cl.s;
      c.beginPath();
      c.arc(cx, cy, r, 0, Math.PI * 2);
      c.arc(cx - r * 0.95, cy + r * 0.2, r * 0.72, 0, Math.PI * 2);
      c.arc(cx + r * 0.92, cy + r * 0.22, r * 0.75, 0, Math.PI * 2);
      c.fill();
    }

    // Distant tiny gliding bird
    const bx = winX + ((0.22 + t * 0.025) % 1.2 - 0.1) * winW;
    const by = winY + winH * 0.28 + Math.sin(t * 2.2) * 3;
    const flap = Math.sin(t * 5.2) * 2.5;
    c.strokeStyle = '#4e7780';
    c.lineWidth = 1.6;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(bx - 7, by + flap);
    c.quadraticCurveTo(bx - 3, by - 4, bx, by);
    c.quadraticCurveTo(bx + 3, by - 4, bx + 7, by + flap);
    c.stroke();

    // Rolling forest hills
    c.fillStyle = '#9ec996';
    c.beginPath();
    c.moveTo(winX, winH);
    c.quadraticCurveTo(winX + winW * 0.25, winH * 0.56, winX + winW * 0.55, winH * 0.76);
    c.quadraticCurveTo(winX + winW * 0.82, winH * 0.58, winX + winW, winH * 0.72);
    c.lineTo(winX + winW, winH);
    c.closePath();
    c.fill();

    // Cute forest trees swaying slightly
    const trees = [0.08, 0.15, 0.22, 0.76, 0.84, 0.92];
    trees.forEach((tx, idx) => {
      const sway = Math.sin(t * 1.4 + idx * 1.3) * 2.0;
      const x = winX + winW * tx;
      const baseY = winH * (0.86 + (idx % 2) * 0.06);
      const th = winH * (0.28 + (idx % 3) * 0.07);
      // Trunk
      c.fillStyle = '#7c593e';
      c.fillRect(x - 3, baseY - th * 0.35, 6, th * 0.45);
      // Canopy (alternate pine & round tree)
      if (idx % 2 === 0) {
        c.fillStyle = idx % 4 === 0 ? '#5b9260' : '#6ca368';
        c.beginPath();
        c.moveTo(x + sway, baseY - th);
        c.lineTo(x - th * 0.36, baseY - th * 0.26);
        c.lineTo(x + th * 0.36, baseY - th * 0.26);
        c.closePath();
        c.fill();
      } else {
        c.fillStyle = '#68a26a';
        c.beginPath();
        c.arc(x + sway, baseY - th * 0.58, th * 0.34, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = 'rgba(205, 240, 175, 0.35)';
        c.beginPath();
        c.arc(x + sway - th * 0.1, baseY - th * 0.68, th * 0.15, 0, Math.PI * 2);
        c.fill();
      }
    });

    // Foreground meadow ridge
    c.fillStyle = '#75ab6f';
    c.beginPath();
    c.moveTo(winX, winH);
    c.quadraticCurveTo(winX + winW * 0.35, winH * 0.78, winX + winW * 0.65, winH * 0.88);
    c.quadraticCurveTo(winX + winW * 0.88, winH * 0.80, winX + winW, winH * 0.86);
    c.lineTo(winX + winW, winH);
    c.closePath();
    c.fill();

    // Window mullions
    c.strokeStyle = '#c4986d';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(winX + winW * 0.25, winY);
    c.lineTo(winX + winW * 0.25, winH);
    c.moveTo(winX + winW * 0.75, winY);
    c.lineTo(winX + winW * 0.75, winH);
    c.stroke();
    c.restore();

    // Window frame & sill
    c.strokeStyle = '#b48559';
    c.lineWidth = 5;
    rr(c, winX, winY - 6, winW, winH + 6, 12);
    c.stroke();

    c.fillStyle = '#d3a87b';
    rr(c, winX - 6, winH - 2, winW + 12, 10, 4);
    c.fill();

    // Observation table surface
    const tg = c.createLinearGradient(0, wallH - 2, 0, H);
    tg.addColorStop(0, '#ebd5b0');
    tg.addColorStop(0.55, '#dfc092');
    tg.addColorStop(1, '#cea672');
    c.fillStyle = tg;
    c.fillRect(0, wallH - 2, W, H - wallH + 2);

    // Subtle wood grain lines
    c.strokeStyle = 'rgba(138, 95, 48, 0.13)';
    c.lineWidth = 1.4;
    for (let i = 0; i < 7; i++) {
      const gy = wallH + (i + 0.6) * ((H - wallH) / 7);
      c.beginPath();
      c.moveTo(0, gy);
      c.bezierCurveTo(W * 0.3, gy - 4, W * 0.7, gy + 5, W, gy - 2);
      c.stroke();
    }

    // Top table lip highlight
    c.fillStyle = 'rgba(255, 248, 232, 0.55)';
    c.fillRect(0, wallH - 2, W, 3);

    // Soft slanted sunbeam
    c.save();
    const beamAlpha = 0.09 + 0.025 * Math.sin(t * 0.8);
    c.fillStyle = `rgba(255, 250, 215, ${beamAlpha})`;
    c.beginPath();
    c.moveTo(W * 0.06, 0);
    c.lineTo(W * 0.28, 0);
    c.lineTo(W * 0.52, H);
    c.lineTo(W * 0.18, H);
    c.closePath();
    c.fill();
    c.restore();

    // Floating dust motes
    c.fillStyle = 'rgba(255, 252, 224, 0.55)';
    for (const m of motes) {
      const mx = m.x * W + Math.sin(t * 0.6 + m.p) * 8;
      const my = m.y * H + Math.cos(t * 0.45 + m.p) * 6;
      c.beginPath();
      c.arc(mx, my, m.r, 0, Math.PI * 2);
      c.fill();
    }

    // Card tray mat (steps 1 & 2)
    if (step !== 3) {
      const tr = L.trayRect;
      c.save();
      c.fillStyle = 'rgba(255, 250, 238, 0.52)';
      c.strokeStyle = 'rgba(155, 118, 72, 0.28)';
      c.lineWidth = 1.5;
      c.setLineDash([6, 6]);
      rr(c, tr.x, tr.y, tr.w, tr.h, 14);
      c.fill();
      c.stroke();
      c.restore();
    }
  }

  // Spine mini-icon helper
  function drawMiniSpine(x, y, hSize, color) {
    c.save();
    c.fillStyle = color;
    const n = 4;
    for (let i = 0; i < n; i++) {
      const by = y - hSize / 2 + (i + 0.5) * (hSize / n);
      const bx = x + Math.sin((i / (n - 1)) * Math.PI) * 2.2 - 1;
      c.beginPath();
      c.ellipse(bx, by, 3.6, 2.1, 0, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  // Full color cute Q-version animals
  function drawAnimal(id, cx, cy, r) {
    c.save();
    c.translate(cx, cy);
    const s = r / 30;
    c.scale(s, s);
    c.lineCap = 'round';
    c.lineJoin = 'round';

    if (id === 'deer') {
      // Legs
      c.fillStyle = '#a86f3f';
      c.fillRect(-13, 10, 5, 14);
      c.fillRect(6, 10, 5, 14);
      c.fillStyle = '#5a3a22';
      c.fillRect(-13, 21, 5, 3.5);
      c.fillRect(6, 21, 5, 3.5);
      // Body
      c.fillStyle = '#c98955';
      c.beginPath();
      c.ellipse(-2, 7, 17, 11, -0.05, 0, Math.PI * 2);
      c.fill();
      // Belly
      c.fillStyle = '#ebd0a8';
      c.beginPath();
      c.ellipse(-1, 12, 11, 5, 0, 0, Math.PI * 2);
      c.fill();
      // Fawn spots
      c.fillStyle = '#f8ead2';
      [[-8, 3, 2.4], [-2, 1.5, 2], [4, 4, 2.2], [-4, 7, 1.6]].forEach(([x, y, rad]) => {
        c.beginPath(); c.arc(x, y, rad, 0, Math.PI * 2); c.fill();
      });
      // Tail
      c.fillStyle = '#f5e2c4';
      c.beginPath();
      c.ellipse(-19, 3, 5, 3.5, -0.5, 0, Math.PI * 2);
      c.fill();
      // Neck + head
      c.fillStyle = '#c98955';
      c.beginPath();
      c.moveTo(6, 3); c.lineTo(13, -11); c.lineTo(20, -6); c.lineTo(13, 9); c.closePath();
      c.fill();
      // Cute antlers
      c.strokeStyle = '#6f4828';
      c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(10, -17); c.lineTo(7, -26); c.moveTo(8, -22); c.lineTo(4, -24);
      c.moveTo(16, -17); c.lineTo(19, -26); c.moveTo(18, -22); c.lineTo(22, -24);
      c.stroke();
      // Ears
      c.fillStyle = '#b97845';
      c.beginPath(); c.ellipse(5, -14, 5.5, 3.3, -0.55, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f2c1a4';
      c.beginPath(); c.ellipse(5, -14, 3, 1.7, -0.55, 0, Math.PI * 2); c.fill();
      // Head
      c.fillStyle = '#d3945f';
      c.beginPath(); c.ellipse(15, -10, 10.5, 8.5, 0.12, 0, Math.PI * 2); c.fill();
      // Muzzle
      c.fillStyle = '#f3ddc0';
      c.beginPath(); c.ellipse(22, -7.5, 5, 4, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#3b2416';
      c.beginPath(); c.arc(25.2, -8.5, 2, 0, Math.PI * 2); c.fill();
      // Eye
      c.fillStyle = '#241812';
      c.beginPath(); c.arc(16.5, -11.5, 2.3, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(17.2, -12.3, 0.9, 0, Math.PI * 2); c.fill();
    } else if (id === 'trout') {
      // Tail fin
      c.fillStyle = '#538a91';
      c.beginPath();
      c.moveTo(-14, 0); c.lineTo(-27, -11); c.lineTo(-23, 0); c.lineTo(-27, 11); c.closePath();
      c.fill();
      // Dorsal fin
      c.fillStyle = '#588f96';
      c.beginPath();
      c.moveTo(-5, -10); c.quadraticCurveTo(2, -19, 8, -10); c.closePath();
      c.fill();
      // Lower fin
      c.fillStyle = '#cf8d7b';
      c.beginPath();
      c.moveTo(-6, 9); c.lineTo(-1, 16); c.lineTo(4, 10); c.closePath();
      c.fill();
      // Body
      const fg = c.createLinearGradient(0, -13, 0, 13);
      fg.addColorStop(0, '#508991');
      fg.addColorStop(0.55, '#89c0c4');
      fg.addColorStop(1, '#f2f6f0');
      c.fillStyle = fg;
      c.beginPath();
      c.ellipse(2, 0, 21, 11.5, 0, 0, Math.PI * 2);
      c.fill();
      // Rosy trout stripe
      c.strokeStyle = 'rgba(235, 138, 122, 0.72)';
      c.lineWidth = 4;
      c.beginPath(); c.moveTo(-13, 1); c.quadraticCurveTo(2, -1, 16, 1.5); c.stroke();
      // Speckles
      c.fillStyle = '#2d575e';
      [[-8, -5], [-2, -7], [4, -5], [-5, -1.5], [1, -2.5]].forEach(([x, y]) => {
        c.beginPath(); c.arc(x, y, 1.25, 0, Math.PI * 2); c.fill();
      });
      // Gill curve
      c.strokeStyle = '#3d6f76';
      c.lineWidth = 1.6;
      c.beginPath(); c.arc(10, 0, 7, Math.PI * 0.65, Math.PI * 1.35); c.stroke();
      // Eye + smile
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(16.5, -2.5, 3.6, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1f2e30';
      c.beginPath(); c.arc(17.2, -2.5, 2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff';
      c.beginPath(); c.arc(17.8, -3.2, 0.8, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#37585d';
      c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(20, 3.5); c.quadraticCurveTo(22.5, 2.5, 23, 1); c.stroke();
    } else if (id === 'frog') {
      // Hind legs
      c.fillStyle = '#4e9c4c';
      c.beginPath(); c.ellipse(-15, 11, 10, 7, -0.4, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(15, 11, 10, 7, 0.4, 0, Math.PI * 2); c.fill();
      // Feet
      c.fillStyle = '#3e853c';
      c.beginPath(); c.ellipse(-20, 17, 6.5, 3, 0.1, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(20, 17, 6.5, 3, -0.1, 0, Math.PI * 2); c.fill();
      // Body
      c.fillStyle = '#62b35e';
      c.beginPath(); c.ellipse(0, 5, 18, 14, 0, 0, Math.PI * 2); c.fill();
      // Belly
      c.fillStyle = '#e4f1bc';
      c.beginPath(); c.ellipse(0, 11, 11.5, 7.5, 0, 0, Math.PI * 2); c.fill();
      // Head
      c.fillStyle = '#6cc067';
      c.beginPath(); c.ellipse(0, -5, 18, 11, 0, 0, Math.PI * 2); c.fill();
      // Eye bumps
      [-10, 10].forEach(ex => {
        c.fillStyle = '#6cc067';
        c.beginPath(); c.arc(ex, -15, 7.2, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ffffff';
        c.beginPath(); c.arc(ex, -15.2, 5.2, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#1f2e24';
        c.beginPath(); c.arc(ex, -15, 2.7, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fff';
        c.beginPath(); c.arc(ex + 1, -16, 1, 0, Math.PI * 2); c.fill();
      });
      // Cheeks + smile
      c.fillStyle = 'rgba(242, 142, 128, 0.55)';
      c.beginPath(); c.ellipse(-11, -2.5, 3.6, 2.2, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(11, -2.5, 3.6, 2.2, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#2d5c2b';
      c.lineWidth = 2;
      c.beginPath(); c.arc(0, -4.5, 8.5, 0.25, Math.PI - 0.25); c.stroke();
    } else if (id === 'lizard') {
      // Curled tail
      c.strokeStyle = '#4f9966';
      c.lineWidth = 6.5;
      c.beginPath();
      c.moveTo(-6, 5);
      c.bezierCurveTo(-22, 8, -26, -8, -14, -14);
      c.stroke();
      // Tiny legs
      c.strokeStyle = '#448759';
      c.lineWidth = 3.6;
      c.beginPath();
      c.moveTo(-5, 9); c.lineTo(-10, 17);
      c.moveTo(6, 7); c.lineTo(12, 16);
      c.moveTo(4, -2); c.lineTo(9, -11);
      c.moveTo(-6, -1); c.lineTo(-12, -9);
      c.stroke();
      // Body
      c.fillStyle = '#5da974';
      c.beginPath(); c.ellipse(1, 3, 14.5, 8, -0.15, 0, Math.PI * 2); c.fill();
      // Belly highlight
      c.fillStyle = '#e0eead';
      c.beginPath(); c.ellipse(2, 6, 9, 4, -0.15, 0, Math.PI * 2); c.fill();
      // Back spots
      c.fillStyle = '#3d794f';
      [[-5, 0.5], [1, -1.2], [7, 0]].forEach(([x, y]) => {
        c.beginPath(); c.arc(x, y, 2.2, 0, Math.PI * 2); c.fill();
      });
      // Head
      c.fillStyle = '#6bb882';
      c.beginPath(); c.ellipse(16, -2, 10, 7.5, 0.15, 0, Math.PI * 2); c.fill();
      // Eye
      c.fillStyle = '#fff';
      c.beginPath(); c.arc(18.5, -4, 3.4, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1f2b22';
      c.beginPath(); c.arc(19.2, -4, 1.9, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff';
      c.beginPath(); c.arc(19.8, -4.7, 0.7, 0, Math.PI * 2); c.fill();
      // Smile
      c.strokeStyle = '#2d593a';
      c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(22, 1); c.quadraticCurveTo(25, 0.5, 25.5, -1.5); c.stroke();
    } else if (id === 'butterfly') {
      // Antennae
      c.strokeStyle = '#4c3224';
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(-2, -10); c.quadraticCurveTo(-7, -21, -12, -20);
      c.moveTo(2, -10); c.quadraticCurveTo(7, -21, 12, -20);
      c.stroke();
      c.fillStyle = '#4c3224';
      c.beginPath(); c.arc(-12, -20, 2, 0, Math.PI * 2); c.arc(12, -20, 2, 0, Math.PI * 2); c.fill();
      // Upper wings
      [-1, 1].forEach(dir => {
        c.fillStyle = '#f5a14c';
        c.strokeStyle = '#5a3623';
        c.lineWidth = 1.8;
        c.beginPath();
        c.ellipse(dir * 13, -7, 13, 10, dir * -0.4, 0, Math.PI * 2);
        c.fill(); c.stroke();
        // Lower wings
        c.fillStyle = '#fbd168';
        c.beginPath();
        c.ellipse(dir * 10, 9, 9.5, 8.5, dir * 0.35, 0, Math.PI * 2);
        c.fill(); c.stroke();
        // Cute wing spots
        c.fillStyle = '#fff5dc';
        c.beginPath(); c.arc(dir * 16, -9, 2.5, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(dir * 12, 10, 2.1, 0, Math.PI * 2); c.fill();
      });
      // Body
      c.fillStyle = '#5a3a27';
      c.beginPath(); c.ellipse(0, 1, 4.2, 13.5, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(0, -11, 4.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff';
      c.beginPath(); c.arc(-1.6, -11.5, 1.1, 0, Math.PI * 2); c.arc(1.6, -11.5, 1.1, 0, Math.PI * 2); c.fill();
    } else if (id === 'snail') {
      // Soft body
      c.fillStyle = '#ebd2ae';
      c.beginPath();
      c.moveTo(-22, 14);
      c.quadraticCurveTo(-8, 4, 15, 7);
      c.quadraticCurveTo(23, 8, 22, 14);
      c.quadraticCurveTo(20, 18, 0, 18);
      c.quadraticCurveTo(-20, 18, -22, 14);
      c.closePath();
      c.fill();
      // Eyestalks
      c.strokeStyle = '#d9b589';
      c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(15, 8); c.lineTo(19, -5);
      c.moveTo(19, 9); c.lineTo(25, -2);
      c.stroke();
      c.fillStyle = '#2d1e14';
      c.beginPath(); c.arc(19.3, -5.5, 2.2, 0, Math.PI * 2); c.arc(25.3, -2.5, 2.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff';
      c.beginPath(); c.arc(19.9, -6.2, 0.8, 0, Math.PI * 2); c.arc(25.9, -3.2, 0.8, 0, Math.PI * 2); c.fill();
      // Shell
      c.fillStyle = '#c47e49';
      c.beginPath(); c.arc(-3, -1, 15.5, 0, Math.PI * 2); c.fill();
      // Shell highlight + spiral
      c.strokeStyle = '#f3cea2';
      c.lineWidth = 3;
      c.beginPath();
      for (let a = 0; a < Math.PI * 4.4; a += 0.2) {
        const rad = a * 0.92;
        const px = -3 + Math.cos(a) * rad;
        const py = -1 + Math.sin(a) * rad;
        if (a === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.stroke();
      c.fillStyle = '#d9965f';
      c.beginPath(); c.arc(-7, -7, 3.2, 0, Math.PI * 2); c.fill();
    } else if (id === 'coral') {
      // Base rock
      c.fillStyle = '#b9c6c4';
      c.beginPath(); c.ellipse(0, 18, 17, 6.5, 0, 0, Math.PI * 2); c.fill();
      // Coral branches
      c.strokeStyle = '#ec7a67';
      c.lineWidth = 8.5;
      c.beginPath();
      c.moveTo(0, 17); c.lineTo(0, -14);
      c.moveTo(0, 7); c.quadraticCurveTo(-13, 2, -16, -9);
      c.moveTo(-10, -1); c.lineTo(-10, -12);
      c.moveTo(0, 4); c.quadraticCurveTo(13, -1, 16, -11);
      c.moveTo(10, -2); c.lineTo(8, -15);
      c.stroke();
      // Highlight strokes
      c.strokeStyle = '#f7a999';
      c.lineWidth = 3.2;
      c.beginPath();
      c.moveTo(-1, 10); c.lineTo(-1, -13);
      c.moveTo(-14, -6); c.lineTo(-16, -9);
      c.moveTo(14, -7); c.lineTo(16, -11);
      c.stroke();
      // Cute polyp blossoms
      c.fillStyle = '#fff3ca';
      [[0, -15], [-16, -10], [-10, -13], [16, -12], [8, -16], [-5, 3], [6, 1], [2, -6]].forEach(([x, y]) => {
        c.beginPath(); c.arc(x, y, 2.3, 0, Math.PI * 2); c.fill();
      });
    } else if (id === 'earthworm') {
      // Friendly wave body
      c.strokeStyle = '#c86f5f';
      c.lineWidth = 13.5;
      c.beginPath();
      c.moveTo(-21, 8);
      c.bezierCurveTo(-11, -12, 3, 18, 18, -3);
      c.stroke();
      c.strokeStyle = '#e69b8a';
      c.lineWidth = 9.5;
      c.beginPath();
      c.moveTo(-21, 8);
      c.bezierCurveTo(-11, -12, 3, 18, 18, -3);
      c.stroke();
      // Band (clitellum)
      c.strokeStyle = '#f2c8ae';
      c.lineWidth = 12;
      c.beginPath();
      c.moveTo(-4, 2); c.lineTo(2, 5.5);
      c.stroke();
      // Segments
      c.strokeStyle = 'rgba(135, 62, 50, 0.45)';
      c.lineWidth = 1.6;
      [[-16, 2], [-12, -1], [-7, 0], [6, 5], [11, 3], [14, 0]].forEach(([x, y]) => {
        c.beginPath(); c.moveTo(x - 1, y - 4); c.lineTo(x + 2, y + 4); c.stroke();
      });
      // Cute face at front tip
      c.fillStyle = '#2b1a14';
      c.beginPath(); c.arc(19.5, -5, 1.8, 0, Math.PI * 2); c.arc(15.5, -4, 1.8, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#6b2e24';
      c.lineWidth = 1.4;
      c.beginPath(); c.arc(18, -1.5, 2.5, 0.2, Math.PI - 0.3); c.stroke();
    }
    c.restore();
  }

  // Glowing X-ray anatomy view inside lightbox
  function drawEntityXray(id, cx, cy, r) {
    c.save();
    c.translate(cx, cy);
    const s = r / 36;
    c.scale(s, s);
    c.lineCap = 'round';
    c.lineJoin = 'round';

    const glow = reducedMotion ? 1 : 0.9 + 0.1 * Math.sin(t * 4.5);
    const silFill = 'rgba(150, 224, 240, 0.28)';
    const silStroke = 'rgba(175, 236, 248, 0.65)';
    const boneFill = `rgba(255, 250, 224, ${glow})`;
    const boneHalo = 'rgba(110, 240, 255, 0.65)';

    function drawSpineBeads(pts, rad = 3.2) {
      c.save();
      c.strokeStyle = boneHalo;
      c.lineWidth = rad * 2.5;
      c.beginPath();
      pts.forEach(([x, y], i) => { if (i === 0) c.moveTo(x, y); else c.lineTo(x, y); });
      c.stroke();
      c.fillStyle = boneFill;
      for (let i = 0; i < pts.length; i++) {
        const [x, y] = pts[i];
        c.beginPath();
        c.ellipse(x, y, rad, rad * 0.72, 0.2, 0, Math.PI * 2);
        c.fill();
      }
      c.restore();
    }

    if (id === 'deer') {
      // Silhouette
      c.fillStyle = silFill;
      c.strokeStyle = silStroke;
      c.lineWidth = 2;
      c.beginPath();
      c.ellipse(-4, 6, 28, 15, -0.05, 0, Math.PI * 2);
      c.fill(); c.stroke();
      c.beginPath(); c.moveTo(15, 0); c.lineTo(25, -18); c.lineTo(35, -12); c.lineTo(25, 10); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(29, -18, 13, 9, 0.1, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillRect(-19, 14, 6, 18); c.fillRect(10, 14, 6, 18);
      // Ribs
      c.strokeStyle = 'rgba(235, 252, 255, 0.72)';
      c.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        const rx = -12 + i * 5;
        c.beginPath(); c.moveTo(rx, -2); c.quadraticCurveTo(rx + 2, 7, rx - 1, 14); c.stroke();
      }
      // Curved glowing spine!
      drawSpineBeads([[-30, 3], [-24, -1], [-17, -4], [-10, -4.5], [-2, -4], [6, -3], [14, -4], [20, -9], [24, -15]], 3.6);
      // Skull outline
      c.strokeStyle = boneFill; c.lineWidth = 2.2;
      c.beginPath(); c.ellipse(29, -18, 7, 5, 0.1, 0, Math.PI * 2); c.stroke();
    } else if (id === 'trout') {
      c.fillStyle = silFill; c.strokeStyle = silStroke; c.lineWidth = 2;
      c.beginPath(); c.ellipse(2, 0, 34, 17, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(-29, 0); c.lineTo(-44, -16); c.lineTo(-39, 0); c.lineTo(-44, 16); c.closePath(); c.fill(); c.stroke();
      // Fine radiating fish rib bones
      c.strokeStyle = 'rgba(240, 252, 255, 0.8)';
      c.lineWidth = 1.9;
      for (let i = 0; i < 8; i++) {
        const rx = -20 + i * 5.2;
        const h = i < 2 || i > 6 ? 8 : 11.5;
        c.beginPath(); c.moveTo(rx, -h); c.lineTo(rx, h); c.stroke();
      }
      drawSpineBeads([[-34, 0], [-27, 0], [-20, -0.5], [-13, -1], [-6, -1], [1, -0.5], [8, 0], [15, 0], [22, 0]], 3.2);
      c.strokeStyle = boneFill; c.lineWidth = 2;
      c.beginPath(); c.arc(26, -1, 5.5, 0, Math.PI * 2); c.stroke();
    } else if (id === 'frog') {
      c.fillStyle = silFill; c.strokeStyle = silStroke; c.lineWidth = 2;
      c.beginPath(); c.ellipse(-2, 4, 26, 17, -0.25, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(16, -10, 14, 11, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(-20, 16, 14, 9, -0.3, 0, Math.PI * 2); c.fill(); c.stroke();
      // Leg bones
      c.strokeStyle = boneFill; c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(-14, 10); c.lineTo(-27, 17); c.lineTo(-14, 22); c.stroke();
      // Short curved spine
      drawSpineBeads([[-14, 10], [-8, 6], [-2, 2], [4, -2], [10, -6], [15, -10]], 3.5);
    } else if (id === 'lizard') {
      c.fillStyle = silFill; c.strokeStyle = silStroke; c.lineWidth = 2;
      c.beginPath();
      c.ellipse(3, 4, 22, 11, -0.15, 0, Math.PI * 2);
      c.fill(); c.stroke();
      c.beginPath(); c.ellipse(25, -3, 12, 8.5, 0.1, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = silStroke; c.lineWidth = 9;
      c.beginPath(); c.moveTo(-15, 6); c.bezierCurveTo(-36, 10, -40, -10, -24, -18); c.stroke();
      // Mini ribs
      c.strokeStyle = 'rgba(235, 252, 255, 0.72)'; c.lineWidth = 1.8;
      for (let i = 0; i < 6; i++) {
        const rx = -6 + i * 4.5;
        c.beginPath(); c.moveTo(rx, -4); c.lineTo(rx + 1, 9); c.stroke();
      }
      drawSpineBeads([[-26, -16], [-32, -8], [-32, 2], [-25, 8], [-16, 7], [-7, 5], [2, 3], [11, 1], [19, -2], [25, -3]], 3.0);
    } else if (id === 'corbin') {
      // Friendly child silhouette seen slightly from back/side
      c.fillStyle = silFill; c.strokeStyle = silStroke; c.lineWidth = 2.2;
      // Head
      c.beginPath(); c.arc(0, -24, 15, 0, Math.PI * 2); c.fill(); c.stroke();
      // Torso
      rr(c, -16, -8, 32, 38, 12);
      c.fill(); c.stroke();
      // Shoulders/arms hint
      c.beginPath(); c.moveTo(-16, -3); c.lineTo(-26, 16); c.moveTo(16, -3); c.lineTo(26, 16);
      c.lineWidth = 9; c.strokeStyle = silFill; c.stroke();
      // Pelvis + ribs hints
      c.strokeStyle = 'rgba(230, 250, 255, 0.72)';
      c.lineWidth = 2;
      for (let i = 0; i < 5; i++) {
        const ry = -2 + i * 4.8;
        c.beginPath();
        c.ellipse(0, ry, 10 - i * 0.4, 2.6, 0, Math.PI * 0.1, Math.PI * 0.9);
        c.stroke();
      }
      c.beginPath(); c.ellipse(0, 24, 10, 4.5, 0, 0, Math.PI * 2); c.stroke();
      // Clear glowing curved human spine down the center back!
      drawSpineBeads([[0, -11], [1, -6], [1.5, -1], [0.5, 4], [-0.5, 9], [0, 14], [0, 19], [0, 24]], 3.4);
      // Small skull halo inside head
      c.strokeStyle = boneFill; c.lineWidth = 2;
      c.beginPath(); c.arc(0, -24, 9.5, 0, Math.PI * 2); c.stroke();
    } else if (id === 'butterfly') {
      // Hollow outer exoskeleton contour — NO spine!
      c.strokeStyle = 'rgba(165, 242, 215, 0.88)';
      c.fillStyle = 'rgba(120, 215, 200, 0.14)';
      c.lineWidth = 2.4;
      [-1, 1].forEach(dir => {
        c.beginPath(); c.ellipse(dir * 20, -9, 20, 14, dir * -0.4, 0, Math.PI * 2); c.fill(); c.stroke();
        c.beginPath(); c.ellipse(dir * 15, 13, 14, 11, dir * 0.35, 0, Math.PI * 2); c.fill(); c.stroke();
        c.strokeStyle = 'rgba(185, 248, 225, 0.45)'; c.lineWidth = 1.3;
        c.beginPath(); c.moveTo(dir * 4, -4); c.lineTo(dir * 32, -13); c.moveTo(dir * 4, -2); c.lineTo(dir * 28, -2); c.stroke();
        c.strokeStyle = 'rgba(165, 242, 215, 0.88)'; c.lineWidth = 2.4;
      });
      // Outer shell of body segments (hollow inside!)
      c.fillStyle = 'rgba(12, 46, 56, 0.65)';
      c.strokeStyle = '#aef5df';
      c.lineWidth = 2.5;
      c.setLineDash([4, 2]);
      c.beginPath(); c.ellipse(0, 2, 6, 18, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.arc(0, -18, 5.5, 0, Math.PI * 2); c.fill(); c.stroke();
      c.setLineDash([]);
    } else if (id === 'snail') {
      // Soft boneless body outline
      c.fillStyle = 'rgba(160, 225, 235, 0.18)';
      c.strokeStyle = 'rgba(175, 235, 245, 0.55)';
      c.lineWidth = 2;
      c.setLineDash([4, 3]);
      c.beginPath();
      c.moveTo(-30, 19); c.quadraticCurveTo(-12, 6, 22, 10);
      c.quadraticCurveTo(32, 14, 26, 23); c.lineTo(-26, 23); c.closePath();
      c.fill(); c.stroke();
      c.setLineDash([]);
      // Bright glowing hard spiral shell!
      c.fillStyle = 'rgba(255, 230, 185, 0.25)';
      c.strokeStyle = '#ffe5b4';
      c.lineWidth = 3.2;
      c.beginPath(); c.arc(-4, -2, 22, 0, Math.PI * 2); c.fill(); c.stroke();
      c.lineWidth = 2.6;
      c.beginPath();
      for (let a = 0; a < Math.PI * 4.5; a += 0.2) {
        const rad = a * 1.25;
        const px = -4 + Math.cos(a) * rad;
        const py = -2 + Math.sin(a) * rad;
        if (a === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.stroke();
    } else if (id === 'coral') {
      // Faint calcium outer branching skeleton, no spine!
      c.strokeStyle = 'rgba(255, 220, 210, 0.65)';
      c.lineWidth = 10;
      c.beginPath();
      c.moveTo(0, 24); c.lineTo(0, -18);
      c.moveTo(0, 8); c.quadraticCurveTo(-18, 2, -22, -13);
      c.moveTo(-13, -1); c.lineTo(-13, -17);
      c.moveTo(0, 4); c.quadraticCurveTo(18, -1, 22, -15);
      c.moveTo(14, -3); c.lineTo(12, -20);
      c.stroke();
      c.strokeStyle = 'rgba(15, 52, 62, 0.68)';
      c.lineWidth = 5.5;
      c.stroke();
      c.fillStyle = '#ffdcd0';
      [[0, -19], [-22, -14], [-13, -18], [22, -16], [12, -21], [-6, 4], [7, 2]].forEach(([x, y]) => {
        c.beginPath(); c.arc(x, y, 2.5, 0, Math.PI * 2); c.fill();
      });
    } else if (id === 'earthworm') {
      // Translucent ringed tube, zero bones inside!
      c.strokeStyle = 'rgba(170, 232, 240, 0.68)';
      c.lineWidth = 18;
      c.beginPath();
      c.moveTo(-30, 11); c.bezierCurveTo(-15, -16, 4, 24, 28, -5);
      c.stroke();
      c.strokeStyle = 'rgba(13, 46, 56, 0.78)';
      c.lineWidth = 12;
      c.stroke();
      // Segment rings
      c.strokeStyle = 'rgba(170, 235, 242, 0.78)';
      c.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const u = 0.1 + i * 0.11;
        const px = -30 + u * 58;
        const py = 11 - u * 16 + Math.sin(u * Math.PI * 2) * 10;
        c.beginPath(); c.moveTo(px - 2, py - 7); c.lineTo(px + 2, py + 7); c.stroke();
      }
    }
    c.restore();
  }

  // Cute Chibi Corbin (7yo boy, light brown skin, short dark brown curls, green hoodie)
  function drawCorbin(cx, by, scale, opts = {}) {
    c.save();
    const bob = opts.static ? 0 : Math.sin(t * 2.2) * 1.6;
    const bounceY = corbinReact > 0 && !reducedMotion ? -Math.sin(corbinReact * Math.PI) * 7 : 0;
    c.translate(cx, by + bob + bounceY);
    c.scale(scale, scale);

    // Ground soft shadow
    if (!opts.noShadow) {
      c.fillStyle = 'rgba(62, 48, 30, 0.22)';
      c.beginPath(); c.ellipse(0, 0, 26, 7, 0, 0, Math.PI * 2); c.fill();
    }

    // Inviting highlight halo in step 3 before scanning
    if (opts.invite) {
      const pulse = 0.55 + 0.35 * Math.sin(t * 3.5);
      c.save();
      c.strokeStyle = `rgba(31, 85, 92, ${pulse})`;
      c.fillStyle = `rgba(230, 245, 247, ${pulse * 0.45})`;
      c.lineWidth = 3;
      c.setLineDash([7, 5]);
      rr(c, -40, -104, 80, 108, 22);
      c.fill(); c.stroke();
      c.restore();
    }

    // Legs & sneakers
    c.fillStyle = '#384c59';
    rr(c, -15, -24, 12, 20, 4); c.fill();
    rr(c, 3, -24, 12, 20, 4); c.fill();
    c.fillStyle = '#f2f5f4';
    rr(c, -17, -7, 15, 7, 3.5); c.fill();
    rr(c, 2, -7, 15, 7, 3.5); c.fill();
    c.fillStyle = '#f2a28a';
    c.fillRect(-16, -2.5, 13, 2.5);
    c.fillRect(3, -2.5, 13, 2.5);

    // Green hoodie body
    c.fillStyle = '#47945e';
    rr(c, -21, -55, 42, 36, 12); c.fill();
    // Side shadow on hoodie
    c.fillStyle = '#397c4d';
    c.beginPath(); c.arc(13, -36, 10, -1, 1.5); c.fill();
    // Kangaroo pocket
    c.fillStyle = '#3d8252';
    rr(c, -11, -35, 22, 11, 5); c.fill();
    // Drawstrings
    c.strokeStyle = '#e7f2ea'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-4, -52); c.lineTo(-4, -42); c.moveTo(4, -52); c.lineTo(4, -42); c.stroke();
    // Hood rim behind neck
    c.fillStyle = '#3a7f4f';
    c.beginPath(); c.ellipse(0, -54, 19, 8, 0, 0, Math.PI * 2); c.fill();

    // Left arm
    c.fillStyle = '#47945e';
    c.save();
    c.translate(-21, -48);
    c.rotate(opts.thumbsUp ? -0.3 : 0.2);
    rr(c, -5, -2, 11, 22, 5.5); c.fill();
    c.fillStyle = '#d9a57c';
    c.beginPath(); c.arc(0.5, 20, 5.2, 0, Math.PI * 2); c.fill();
    c.restore();

    // Right arm (waves gently OR gives big thumbs-up!)
    c.save();
    c.translate(21, -48);
    if (opts.thumbsUp) {
      c.rotate(-1.25);
      c.fillStyle = '#47945e';
      rr(c, -5, -2, 11, 23, 5.5); c.fill();
      c.fillStyle = '#d9a57c';
      c.beginPath(); c.arc(0.5, 22, 6, 0, Math.PI * 2); c.fill();
      // Thumbs up!
      c.beginPath(); c.ellipse(-6.5, 22, 3.6, 6.2, 0.35, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#a87049'; c.lineWidth = 1.2; c.stroke();
    } else {
      const wave = Math.sin(t * 2.5) * 0.08;
      c.rotate(-0.2 + wave);
      c.fillStyle = '#47945e';
      rr(c, -5, -2, 11, 22, 5.5); c.fill();
      c.fillStyle = '#d9a57c';
      c.beginPath(); c.arc(0.5, 20, 5.2, 0, Math.PI * 2); c.fill();
    }
    c.restore();

    // Neck + Face (light brown skin)
    c.fillStyle = '#c88f64';
    c.fillRect(-5, -60, 10, 8);
    c.fillStyle = '#dca77e';
    c.beginPath(); c.arc(0, -76, 22, 0, Math.PI * 2); c.fill();

    // Ears
    c.fillStyle = '#d1986e';
    c.beginPath(); c.arc(-21, -74, 4.8, 0, Math.PI * 2); c.arc(21, -74, 4.8, 0, Math.PI * 2); c.fill();

    // Short dark brown curly hair cluster!
    c.fillStyle = '#3b2419';
    const curls = [
      [0, -95, 13], [-12, -92, 10], [12, -92, 10],
      [-19, -84, 8.5], [19, -84, 8.5], [-6, -90, 9.5], [6, -90, 9.5],
      [-14, -85, 7], [14, -85, 7], [0, -88, 8]
    ];
    curls.forEach(([x, y, rad]) => {
      c.beginPath(); c.arc(x, y, rad, 0, Math.PI * 2); c.fill();
    });
    // Hair curl sheen
    c.fillStyle = '#5a3a29';
    c.beginPath(); c.arc(-6, -95, 4, 0, Math.PI * 2); c.arc(8, -94, 3.5, 0, Math.PI * 2); c.fill();

    // Blinking eyes
    const blinking = blinkLeft > 0;
    if (blinking) {
      c.strokeStyle = '#2a1a12'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(-11, -74); c.lineTo(-5, -74); c.moveTo(5, -74); c.lineTo(11, -74); c.stroke();
    } else {
      c.fillStyle = '#2a1a12';
      c.beginPath(); c.arc(-8, -74, 2.9, 0, Math.PI * 2); c.arc(8, -74, 2.9, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff';
      c.beginPath(); c.arc(-7.1, -75, 1.1, 0, Math.PI * 2); c.arc(8.9, -75, 1.1, 0, Math.PI * 2); c.fill();
    }

    // Eyebrows & rosy cheeks
    c.strokeStyle = '#3b2419'; c.lineWidth = 2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-12, -80); c.quadraticCurveTo(-8, -82, -5, -80.5);
    c.moveTo(5, -80.5); c.quadraticCurveTo(8, -82, 12, -80); c.stroke();
    c.fillStyle = 'rgba(235, 138, 122, 0.42)';
    c.beginPath(); c.ellipse(-13, -68, 4.5, 2.6, 0, 0, Math.PI * 2); c.ellipse(13, -68, 4.5, 2.6, 0, 0, Math.PI * 2); c.fill();

    // Cheerful smile
    c.strokeStyle = '#7c3f28'; c.lineWidth = 2.2;
    if (opts.thumbsUp) {
      c.fillStyle = '#d96f62';
      c.beginPath(); c.arc(0, -67, 6.2, 0, Math.PI); c.closePath(); c.fill(); c.stroke();
    } else {
      c.beginPath(); c.arc(0, -69, 6, 0.25, Math.PI - 0.25); c.stroke();
    }

    c.restore();

    // Name tag when draggable in Step 3
    if (opts.label) {
      c.save();
      c.font = `700 15px ${FONT}`;
      const tw = c.measureText(opts.label).width;
      const bw = tw + 18, bh = 26;
      const bx = cx - bw / 2, ly = by + 4;
      c.fillStyle = '#ffffff';
      c.strokeStyle = '#1f555c';
      c.lineWidth = 2;
      rr(c, bx, ly, bw, bh, 13);
      c.fill(); c.stroke();
      c.fillStyle = '#1f3436';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(opts.label, cx, ly + bh / 2 + 0.5);
      c.restore();
    }
  }

  function drawLightbox(L) {
    const lb = L.lightbox;
    const onId = cur().onLightbox;
    const isHover = hoverTarget === 'lightbox';

    c.save();
    // Drop shadow
    c.fillStyle = 'rgba(26, 48, 52, 0.22)';
    rr(c, lb.x + 2, lb.y + 5, lb.w, lb.h, 16);
    c.fill();

    // Frame bezel
    const fg = c.createLinearGradient(lb.x, lb.y, lb.x, lb.y + lb.h);
    fg.addColorStop(0, '#3a5c64');
    fg.addColorStop(1, '#263f45');
    c.fillStyle = fg;
    rr(c, lb.x, lb.y, lb.w, lb.h, 16);
    c.fill();

    if (isHover) {
      c.strokeStyle = '#7ce8f2';
      c.lineWidth = 4;
      rr(c, lb.x - 2, lb.y - 2, lb.w + 4, lb.h + 4, 18);
      c.stroke();
    }

    // Top tiny header bar
    const headH = 26;
    c.fillStyle = onId ? '#6ff09d' : '#f2c179';
    c.beginPath(); c.arc(lb.x + 15, lb.y + 13, 4.5, 0, Math.PI * 2); c.fill();
    c.font = `700 15px ${FONT}`;
    c.fillStyle = '#eef8fa';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText('X 光燈箱', lb.x + 25, lb.y + 13.5);

    // Inner backlit glass
    const gx = lb.x + 9, gy = lb.y + headH, gw = lb.w - 18, gh = lb.h - headH - 9;
    const glass = c.createRadialGradient(gx + gw / 2, gy + gh / 2, 10, gx + gw / 2, gy + gh / 2, gw * 0.65);
    if (onId) {
      glass.addColorStop(0, '#184b5c');
      glass.addColorStop(1, '#0b2630');
    } else {
      glass.addColorStop(0, '#e3f5f8');
      glass.addColorStop(1, '#bddfe7');
    }
    c.fillStyle = glass;
    rr(c, gx, gy, gw, gh, 10);
    c.fill();

    if (onId) {
      c.save();
      rr(c, gx, gy, gw, gh, 10);
      c.clip();
      const rad = Math.min(gw * 0.36, gh * 0.56);
      drawEntityXray(onId, gx + gw / 2, gy + gh * 0.44, rad);

      // Animated subtle X-ray scan beam
      if (!reducedMotion) {
        const sy = gy + (Math.sin(scanY) * 0.5 + 0.5) * gh;
        const beam = c.createLinearGradient(0, sy - 10, 0, sy + 10);
        beam.addColorStop(0, 'rgba(130, 245, 255, 0)');
        beam.addColorStop(0.5, 'rgba(160, 250, 255, 0.25)');
        beam.addColorStop(1, 'rgba(130, 245, 255, 0)');
        c.fillStyle = beam;
        c.fillRect(gx, sy - 10, gw, 20);
      }

      // Crisp bottom badge inside lightbox (>= 15px!)
      const hasBone = META[onId].backbone;
      const badgeTxt = `${META[onId].name}：${hasBone ? '有脊椎' : '沒有脊椎'}`;
      c.font = `700 15px ${FONT}`;
      const tw = c.measureText(badgeTxt).width;
      const pw = Math.min(gw - 10, tw + (hasBone ? 30 : 18));
      const ph = 24;
      const px = gx + (gw - pw) / 2;
      const py = gy + gh - ph - 4;
      c.fillStyle = hasBone ? 'rgba(31, 85, 92, 0.94)' : 'rgba(176, 86, 65, 0.94)';
      rr(c, px, py, pw, ph, 12);
      c.fill();
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      if (hasBone) {
        drawMiniSpine(px + 12, py + ph / 2, 13, '#ffe7a6');
        c.fillText(badgeTxt, px + pw / 2 + 7, py + ph / 2 + 0.5);
      } else {
        c.fillText(badgeTxt, px + pw / 2, py + ph / 2 + 0.5);
      }
      c.restore();
    } else {
      // Idle invitation hint (15px)
      c.fillStyle = 'rgba(31, 85, 92, 0.58)';
      c.font = `700 15px ${FONT}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('拖到這裡照看看', gx + gw / 2, gy + gh / 2);
    }
    c.restore();
  }

  function drawBasket(box, L) {
    const isBone = box.kind === 'backbone';
    const sorted = getSorted()[box.kind];
    const isHover = hoverTarget === box.kind;
    const pulse = basketPulse[box.kind];
    const sc = 1 + (reducedMotion ? 0 : Math.sin(pulse * Math.PI) * 0.045) + (isHover ? 0.035 : 0);

    c.save();
    const cx = box.x + box.w / 2;
    const cy = box.y + box.h / 2;
    c.translate(cx, cy);
    c.scale(sc, sc);
    c.translate(-cx, -cy);

    // Shadow on wooden table
    c.fillStyle = 'rgba(72, 48, 22, 0.22)';
    c.beginPath();
    c.ellipse(cx, box.y + box.h - 2, box.w * 0.48, 9, 0, 0, Math.PI * 2);
    c.fill();

    // Basket interior back wall
    c.fillStyle = '#8e6237';
    rr(c, box.x + 8, box.y + 8, box.w - 16, box.h - 16, 16);
    c.fill();

    // Sorted animal mini-cards peeking inside the basket!
    const animals = sorted.filter(id => id !== 'corbin');
    if (animals.length > 0) {
      const innerW = box.w - 28;
      const count = animals.length;
      const slotW = count === 1 ? 0 : Math.min(innerW / count, 48);
      const startX = cx - ((count - 1) * slotW) / 2;
      const cardW = clamp(box.w * 0.28, 34, 52);
      const cardH = clamp(box.h * 0.56, 38, 56);
      animals.forEach((id, i) => {
        const mx = count === 1 ? cx : startX + i * slotW;
        const my = box.y + 12 + (i % 2) * 3;
        const tilt = (i - (count - 1) / 2) * 0.08;
        c.save();
        c.translate(mx, my + cardH / 2);
        c.rotate(tilt);
        c.fillStyle = '#fffdf8';
        c.strokeStyle = isBone ? '#8ec4ca' : '#e5b09f';
        c.lineWidth = 1.6;
        rr(c, -cardW / 2, -cardH / 2, cardW, cardH, 8);
        c.fill(); c.stroke();
        drawAnimal(id, 0, -cardH * 0.1, cardW * 0.36);
        c.restore();
      });
    }

    // Basket front woven body (trapezoid with rounded bottom)
    const rimY = box.y + box.h * 0.44;
    const g = c.createLinearGradient(box.x, rimY, box.x, box.y + box.h);
    g.addColorStop(0, '#d9ab71');
    g.addColorStop(1, '#b6834b');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(box.x + 2, rimY);
    c.lineTo(box.x + box.w - 2, rimY);
    c.lineTo(box.x + box.w - 11, box.y + box.h - 5);
    c.quadraticCurveTo(box.x + box.w - 12, box.y + box.h, box.x + box.w - 20, box.y + box.h);
    c.lineTo(box.x + 20, box.y + box.h);
    c.quadraticCurveTo(box.x + 12, box.y + box.h, box.x + 11, box.y + box.h - 5);
    c.closePath();
    c.fill();

    // Soft rattan weave lines
    c.save();
    c.clip();
    c.strokeStyle = 'rgba(112, 72, 34, 0.24)';
    c.lineWidth = 1.6;
    for (let y = rimY + 9; y < box.y + box.h; y += 10) {
      c.beginPath(); c.moveTo(box.x, y); c.lineTo(box.x + box.w, y); c.stroke();
    }
    for (let x = box.x + 16; x < box.x + box.w; x += 18) {
      c.beginPath(); c.moveTo(x, rimY); c.lineTo(x + 4, box.y + box.h); c.stroke();
    }
    c.restore();

    // Thick woven top rim
    c.fillStyle = isBone ? '#3a7a82' : '#c97861';
    rr(c, box.x, rimY - 5, box.w, 12, 6);
    c.fill();
    c.fillStyle = 'rgba(255,255,255,0.22)';
    rr(c, box.x + 4, rimY - 3, box.w - 8, 4, 2);
    c.fill();

    if (isHover) {
      c.strokeStyle = isBone ? '#4dd2df' : '#ffa98f';
      c.lineWidth = 4;
      rr(c, box.x - 3, box.y + 4, box.w + 6, box.h - 1, 16);
      c.stroke();
    }

    // Crisp label badge on front (>= 15px!)
    const txt = isBone ? '有脊椎' : '沒有脊椎';
    c.font = `700 15px ${FONT}`;
    const tw = c.measureText(txt).width;
    const bw = tw + (isBone ? 30 : 20);
    const bh = 26;
    const bx = cx - bw / 2;
    const by = rimY + (box.y + box.h - rimY - bh) / 2;
    c.fillStyle = isBone ? '#1f555c' : '#b45642';
    rr(c, bx, by, bw, bh, 13);
    c.fill();
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if (isBone) {
      drawMiniSpine(bx + 12, by + bh / 2, 13, '#ffe7a6');
      c.fillText(txt, bx + bw / 2 + 7, by + bh / 2 + 0.5);
    } else {
      c.fillText(txt, cx, by + bh / 2 + 0.5);
    }

    c.restore();
  }

  function drawCard(id, x, y, cw, ch, horiz, opts = {}) {
    c.save();
    if (opts.lifted) {
      c.translate(x + cw / 2, y + ch / 2);
      c.scale(1.09, 1.09);
      c.translate(-(x + cw / 2), -(y + ch / 2));
      c.fillStyle = 'rgba(28, 46, 48, 0.24)';
      rr(c, x + 2, y + 7, cw, ch, 12);
      c.fill();
    } else {
      c.fillStyle = 'rgba(58, 46, 30, 0.16)';
      rr(c, x + 1, y + 3, cw, ch, 12);
      c.fill();
    }

    c.fillStyle = '#fffdf8';
    rr(c, x, y, cw, ch, 12);
    c.fill();

    // Subtle cardboard rim & selection glow
    c.strokeStyle = opts.selected ? '#1f555c' : opts.scanned ? '#64b8a0' : '#dfd2be';
    c.lineWidth = opts.selected ? 3 : 2;
    rr(c, x, y, cw, ch, 12);
    c.stroke();

    // Scanned check dot in step 1
    if (opts.scanned && !opts.lifted) {
      c.fillStyle = '#48a484';
      c.beginPath(); c.arc(x + cw - 11, y + 11, 6.5, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(x + cw - 14, y + 11); c.lineTo(x + cw - 11.5, y + 13.5); c.lineTo(x + cw - 7.8, y + 8.5); c.stroke();
    }

    const label = META[id].name;
    c.font = `700 ${cw >= 110 && !horiz ? 16 : 15}px ${FONT}`;
    c.fillStyle = '#1f3436';

    if (horiz) {
      const iconR = clamp(Math.min(ch * 0.36, cw * 0.23), 16, 22);
      const icx = x + iconR + 8;
      const icy = y + ch / 2;
      drawAnimal(id, icx, icy, iconR);
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.fillText(label, icx + iconR + 6, icy + 0.5);
    } else {
      const iconR = clamp(Math.min((ch - 26) * 0.44, cw * 0.34), 19, 32);
      drawAnimal(id, x + cw / 2, y + (ch - 22) * 0.52, iconR);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(label, x + cw / 2, y + ch - 13);
    }

    if (opts.dimmed) {
      c.fillStyle = 'rgba(244, 248, 248, 0.42)';
      rr(c, x, y, cw, ch, 12);
      c.fill();
    }
    c.restore();
  }

  function drawSparkles() {
    for (const p of sparkles) {
      const a = clamp(1 - p.life / p.max, 0, 1);
      c.save();
      c.globalAlpha = a;
      c.translate(p.x, p.y);
      c.fillStyle = p.color;
      c.beginPath();
      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        c.lineTo(Math.cos(ang) * p.size, Math.sin(ang) * p.size);
        c.lineTo(Math.cos(ang + Math.PI / 4) * p.size * 0.35, Math.sin(ang + Math.PI / 4) * p.size * 0.35);
      }
      c.closePath();
      c.fill();
      c.restore();
    }
  }

  function drawToast(L) {
    if (!toast) return;
    const alpha = clamp(Math.min(toast.timer / 0.12, (toast.dur - toast.timer) / 0.28), 0, 1);
    c.save();
    c.globalAlpha = alpha;
    c.font = `700 15px ${FONT}`;
    const tw = c.measureText(toast.text).width;
    const pw = tw + 24;
    const ph = 32;
    const px = clamp(L.W / 2 - pw / 2, 8, L.W - pw - 8);
    const py = L.isN ? L.leftBasket.y - ph - 6 : L.leftBasket.y - ph - 8;
    const safePy = clamp(py, 8, L.H - ph - 8);
    c.fillStyle = toast.kind === 'hint' ? '#b85c45' : '#1f555c';
    rr(c, px, safePy, pw, ph, 16);
    c.fill();
    c.fillStyle = '#fff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(toast.text, px + pw / 2, safePy + ph / 2 + 0.5);
    c.restore();
  }

  function render() {
    if (!layout) return;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);

    const L = layout;
    const st = cur();
    drawBackground(L);

    // Corbin standing behind/beside table during Steps 1 & 2
    if (step !== 3) {
      drawCorbin(L.corbinBg.cx, L.corbinBg.by, L.corbinBg.scale, {
        thumbsUp: st.phase === 'result'
      });
    }

    drawLightbox(L);
    drawBasket(L.leftBasket, L);
    drawBasket(L.rightBasket, L);

    // Draw tray cards (Steps 1 & 2)
    const activeDragId = drag?.id;
    const activeGlideId = glide?.id;
    const activeBounceId = bounce?.id;

    if (step === 1 || step === 2) {
      const ids = getTrayIds();
      ids.forEach(id => {
        if (id === activeDragId || id === activeGlideId || id === activeBounceId) return;
        if (id === st.onLightbox) return;
        const r = L.cardRects[id];
        if (!r) return;
        drawCard(id, r.x, r.y, r.w, r.h, r.horiz, {
          selected: st.phase === 'act' && selectedId === id,
          scanned: step === 1 && ss[1].scanned.includes(id),
          dimmed: st.phase === 'guess'
        });
      });
    }

    // Step 3 Corbin foreground interactive figure
    if (step === 3 && activeDragId !== 'corbin' && activeGlideId !== 'corbin' && st.onLightbox !== 'corbin') {
      if (corbinPos) {
        const u = easeInOut(clamp(corbinPos.t / corbinPos.dur, 0, 1));
        const px = lerp(corbinPos.x, corbinPos.toX, u);
        const py = lerp(corbinPos.y, corbinPos.toY, u) - Math.sin(u * Math.PI) * 18;
        drawCorbin(px, py, L.corbinDone.scale, { thumbsUp: false });
      } else if (st.done) {
        drawCorbin(L.corbinDone.cx, L.corbinDone.by, L.corbinDone.scale, { thumbsUp: true });
        // Cute thumbs-up badge
        c.save();
        c.font = `700 15px ${FONT}`;
        const tag = '👍 有脊椎！';
        const tw = c.measureText(tag).width + 18;
        const tx = clamp(L.corbinDone.cx - tw / 2, 6, w - tw - 6);
        const ty = Math.max(8, L.corbinDone.by - 122 * L.corbinDone.scale - 24);
        c.fillStyle = '#1f555c';
        rr(c, tx, ty, tw, 26, 13);
        c.fill();
        c.fillStyle = '#fff';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(tag, tx + tw / 2, ty + 13.5);
        c.restore();
      } else {
        drawCorbin(L.corbinStart.cx, L.corbinStart.by, L.corbinStart.scale, {
          invite: st.phase === 'act',
          label: st.phase !== 'guess' ? '柯賓' : null
        });
      }
    }

    // Active gliding demo/tap card
    if (glide) {
      const u = easeInOut(clamp(glide.t / glide.dur, 0, 1));
      const gx = lerp(glide.x0, glide.x1, u);
      const gy = lerp(glide.y0, glide.y1, u) - Math.sin(u * Math.PI) * 28;
      if (glide.id === 'corbin') {
        drawCorbin(gx, gy + 44 * L.corbinStart.scale, L.corbinStart.scale * 0.92, { noShadow: true });
      } else {
        const ref = L.cardRects[glide.id] || { w: 92, h: 72, horiz: false };
        drawCard(glide.id, gx - ref.w / 2, gy - ref.h / 2, ref.w, ref.h, ref.horiz, { lifted: true });
      }
    }

    // Active bouncing card (on wrong drop)
    if (bounce) {
      const u = easeOut(clamp(bounce.t / bounce.dur, 0, 1));
      const shake = reducedMotion ? 0 : Math.sin(bounce.t * 48) * (1 - u) * 7;
      const bx = lerp(bounce.x, bounce.tx, u) + shake;
      const by = lerp(bounce.y, bounce.ty, u) - Math.sin(u * Math.PI) * 18;
      const ref = L.cardRects[bounce.id] || { w: 92, h: 72, horiz: false };
      drawCard(bounce.id, bx - ref.w / 2, by - ref.h / 2, ref.w, ref.h, ref.horiz, { lifted: true });
    }

    // Active dragged card/Corbin on top
    if (drag) {
      if (drag.id === 'corbin') {
        drawCorbin(drag.x, drag.y + 42 * L.corbinStart.scale, L.corbinStart.scale, { noShadow: true });
      } else {
        const ref = L.cardRects[drag.id] || { w: drag.w, h: drag.h, horiz: false };
        drawCard(drag.id, drag.x - ref.w / 2, drag.y - ref.h / 2, ref.w, ref.h, ref.horiz, { lifted: true });
      }
    }

    drawSparkles();
    drawToast(L);
  }

  // Animation loop driven ONLY by ctx.onTick
  function update(dt) {
    t += dt;
    scanY += dt * 2.5;

    blinkNext -= dt;
    if (blinkNext <= 0) {
      blinkLeft = 0.14;
      blinkNext = 2.8 + Math.random() * 2.0;
    }
    if (blinkLeft > 0) blinkLeft = Math.max(0, blinkLeft - dt);

    if (basketPulse.backbone > 0) basketPulse.backbone = Math.max(0, basketPulse.backbone - dt * 2.4);
    if (basketPulse.none > 0) basketPulse.none = Math.max(0, basketPulse.none - dt * 2.4);
    if (corbinReact > 0) corbinReact = Math.max(0, corbinReact - dt * 2.0);

    if (toast) {
      toast.timer += dt;
      if (toast.timer >= toast.dur) toast = null;
    }

    for (let i = sparkles.length - 1; i >= 0; i--) {
      const p = sparkles[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 150 * dt;
      if (p.life >= p.max) sparkles.splice(i, 1);
    }

    if (glide) {
      glide.t += dt;
      if (glide.t >= glide.dur) {
        const fn = glide.done;
        glide = null;
        if (fn) fn();
      }
    }

    if (bounce) {
      bounce.t += dt;
      if (bounce.t >= bounce.dur) bounce = null;
    }

    if (corbinPos) {
      corbinPos.t += dt;
      if (corbinPos.t >= corbinPos.dur) finishCorbinWalk();
    }

    if (holdTimer) {
      holdTimer.t += dt;
      if (holdTimer.t >= holdTimer.dur) {
        const fn = holdTimer.fn;
        holdTimer = null;
        if (fn) fn();
      }
    }
  }

  function onTick(arg) {
    let dt;
    if (typeof arg === 'number') {
      if (arg > 0 && arg <= 0.5) {
        dt = arg;
      } else if (arg > 0.5 && arg < 500) {
        dt = arg / 1000;
      } else {
        dt = lastTickArg ? (arg - lastTickArg) / 1000 : 1 / 60;
        lastTickArg = arg;
      }
    } else {
      dt = 1 / 60;
    }
    dt = clamp(dt, 0, 0.05);
    update(dt);
    render();
  }

  // Test hook (synchronous completion for run())
  const hook = {
    setStep(n) {
      setStep(n);
      return getState();
    },
    setParam(key, value) {
      const st = cur();
      if (key === 'guess') {
        selectGuess(value);
      } else if (key === 'phase') {
        st.phase = value;
        syncUI();
        render();
      } else if (key === 'selectedId') {
        selectedId = value;
        render();
      } else if (key === 'lightbox') {
        st.onLightbox = value;
        if (step === 1 && value && !st.scanned.includes(value)) st.scanned.push(value);
        syncUI();
        render();
      } else if (key === 'sort' && value && step === 2) {
        tryDropBasket(value.id, value.basket, w / 2, h / 2);
      } else if (key === 'muted') {
        localMuted = Boolean(value);
        syncMuteBtn();
      }
      return getState();
    },
    run() {
      clearActions();
      const st = cur();
      if (step === 1) {
        if (!st.guess) st.guess = 'yes';
        st.scanned = ['deer', 'butterfly'];
        st.onLightbox = 'butterfly';
        st.phase = 'result';
      } else if (step === 2) {
        if (!st.guess) st.guess = 'none';
        st.backbone = ['deer', 'trout', 'frog', 'lizard'];
        st.none = ['butterfly', 'snail', 'coral', 'earthworm'];
        st.onLightbox = null;
        st.lastMsg = '';
        st.phase = 'result';
      } else {
        if (!st.guess) st.guess = 'yes';
        st.onLightbox = null;
        st.done = true;
        st.phase = 'result';
      }
      selectedId = null;
      layout = computeLayout(w, h);
      syncUI();
      render();
      return getState();
    },
    state() {
      return getState();
    }
  };
  (window.__labs ||= {})[LAB_ID] = hook;

  function reset() {
    clearActions();
    toast = null;
    sparkles = [];
    step = 1;
    ss = freshStepStates();
    selectedId = null;
    layout = computeLayout(w, h);
    syncUI();
    render();
  }

  // Init
  const ro = new ResizeObserver(resize);
  ro.observe(stage);

  // Poster shot preset
  if (ctx?.shot === 'poster') {
    step = 1;
    ss[1] = { guess: 'yes', phase: 'result', scanned: ['deer', 'butterfly'], onLightbox: 'deer' };
    scanY = Math.PI * 0.15;
    sparkles = [
      { x: 240, y: 80, vx: 0, vy: 0, size: 7, life: 0.1, max: 1, color: '#ffe07d' },
      { x: 380, y: 110, vx: 0, vy: 0, size: 6, life: 0.1, max: 1, color: '#9ef0f7' }
    ];
  }

  resize();
  syncUI();
  render();

  const stopTick = typeof ctx?.onTick === 'function' ? ctx.onTick(onTick) : null;

  function destroy() {
    ro.disconnect();
    if (typeof stopTick === 'function') {
      try { stopTick(); } catch {}
    }
    if (window.__labs?.[LAB_ID] === hook) {
      delete window.__labs[LAB_ID];
    }
    if (localAc && typeof localAc.close === 'function') {
      try { localAc.close(); } catch {}
    }
  }

  return { reset, destroy };
}
