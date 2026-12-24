export const css = ".lab{--card:#ffffff;--bg:#f4f8f8;--border:#d7e6e8;--radius:14px;--ink:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden;display:flex;flex-direction:column;gap:10px}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab-top{display:flex;align-items:stretch;gap:8px}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;flex-wrap:wrap;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1 1 auto;min-height:44px;min-width:0;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#e9f2f0;line-height:0}.lab-canvas{display:block;width:100%;touch-action:none;cursor:default;outline-offset:-3px}.lab-canvas.is-interactive{cursor:grab}.lab-canvas.is-dragging{cursor:grabbing}.lab-deck{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(190px,1fr);gap:12px;align-items:stretch}.lab.is-narrow .lab-deck{grid-template-columns:minmax(0,1fr);gap:10px}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:14px;min-width:0}.lab-msg{display:flex;flex-direction:column;gap:10px;justify-content:center}.lab-prompt{margin:0;font-size:18px;font-weight:700;line-height:1.4;color:var(--ink)}.lab-choices{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-choice{width:100%;min-height:48px;display:flex;align-items:center;justify-content:flex-start;gap:8px;text-align:left}.lab-try{display:flex;flex-direction:column;gap:6px}.lab-hint{margin:0;font-size:16px;line-height:1.45;color:var(--ink)}.lab-guess-pill{display:inline-flex;align-items:center;gap:4px;align-self:flex-start;background:var(--primary-soft);color:var(--primary);border:1px solid var(--border);border-radius:999px;padding:3px 10px;font-size:14px;font-weight:600;line-height:1.4}.lab-result{display:flex;flex-direction:column;gap:6px}.lab-verdict{margin:0;font-size:17px;font-weight:700;line-height:1.4;color:var(--primary)}.lab-verdict.is-warn{color:#a64a2e}.lab-detail{margin:0;font-size:16px;line-height:1.45;color:var(--ink)}.lab-quote{margin:2px 0 0;padding:8px 10px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;font-size:15px;line-height:1.45;color:var(--ink)}.lab-sub{margin:0;font-size:15px;line-height:1.4;color:var(--muted)}.lab-ctrl{display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab.is-narrow .lab-ops{flex-direction:row;flex-wrap:wrap}.lab .ck-ui-op,.lab .ck-ui-sec{width:100%;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab.is-narrow .ck-ui-op,.lab.is-narrow .ck-ui-sec{flex:1 1 120px;width:auto}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto;justify-content:flex-end}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab.is-narrow .lab-top{flex-wrap:nowrap;align-items:flex-start}.lab.is-narrow .lab-prompt{font-size:17px}.lab.is-narrow .lab-msg,.lab.is-narrow .lab-ctrl{padding:12px}";
export const html = "<div class=\"lab\" role=\"region\" aria-label=\"植物住在哪裡互動實驗\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 仙人掌</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 大葉子植物</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 草</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"靜音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"棲息地地圖，猜完後可以把植物拖進熱帶雨林、沙漠或草原，也可以按數字鍵 1、2、3 選擇\"></canvas></div><div class=\"lab-deck\"><div class=\"lab-msg\" aria-live=\"polite\"><p class=\"lab-prompt\" data-prompt></p><div class=\"lab-choices\" data-choices></div><div class=\"lab-try\" data-try hidden><p class=\"lab-hint\" data-hint></p><span class=\"lab-guess-pill\" data-guess-pill></span></div><div class=\"lab-result\" data-result hidden><p class=\"lab-verdict\" data-verdict></p><p class=\"lab-detail\" data-detail></p><p class=\"lab-quote\" data-quote hidden></p><p class=\"lab-sub\" data-retry-hint hidden></p></div></div><div class=\"lab-ctrl\"><div class=\"lab-ops\"><button type=\"button\" class=\"ck-ui-op\" data-op=\"demo\" hidden>示範</button><button type=\"button\" class=\"ck-ui-sec\" data-op=\"retry\" hidden>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-nav=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-nav=\"next\">下一步 →</button></div></div></div></div>";
const HABITATS = {
  rainforest: { id: 'rainforest', name: '熱帶雨林', drops: 3, suns: 1, key: '1' },
  desert:     { id: 'desert',     name: '沙漠',     drops: 1, suns: 3, key: '2' },
  grassland:  { id: 'grassland',  name: '草原',     drops: 2, suns: 2, key: '3' }
};
const HAB_ORDER = ['rainforest', 'desert', 'grassland'];

const STEPS = {
  1: {
    id: 1,
    plant: 'cactus',
    plantName: '仙人掌',
    target: 'desert',
    prompt: '仙人掌適合住在哪裡？',
    hint: '把仙人掌拖到適合的家！',
    choices: [
      { value: 'desert', icon: '🌵', label: '沙漠' },
      { value: 'rainforest', icon: '🌴', label: '熱帶雨林' }
    ],
    health: { desert: 'great', grassland: 'ok', rainforest: 'poor' },
    outcomes: {
      desert: {
        right: '猜對了！仙人掌在沙漠長得最好。',
        wrong: '差一點！仙人掌在沙漠長得最好。',
        neutral: '仙人掌在沙漠長得最好。',
        detail: '它把水存在莖裡，不需要很多水。',
        quote: '課本說：仙人掌是一種沙漠植物。'
      },
      rainforest: {
        verdict: '哎呀，這裡長不好喔！',
        verdictGuess: '這裡水太多，仙人掌長不好。',
        detail: '仙人掌變軟垂下、顏色變黃褐。',
        retry: '拖到別的地方再試試看！'
      },
      grassland: {
        verdict: '這裡普普通通喔！',
        verdictGuess: '這裡還不夠好喔！',
        detail: '仙人掌沒有開花，再找找看。',
        retry: '拖到別的地方再試試看！'
      }
    }
  },
  2: {
    id: 2,
    plant: 'bigleaf',
    plantName: '大葉子植物',
    target: 'rainforest',
    prompt: '這種大葉子植物喜歡哪裡？',
    hint: '把大葉子植物拖到喜歡的家！',
    choices: [
      { value: 'rainforest', icon: '🌴', label: '熱帶雨林的大樹下' },
      { value: 'desert', icon: '🌵', label: '沙漠' }
    ],
    health: { rainforest: 'great', grassland: 'ok', desert: 'poor' },
    outcomes: {
      rainforest: {
        right: '猜對了！大葉子植物在雨林長得最好。',
        wrong: '差一點！大葉子植物在雨林長得最好。',
        neutral: '大葉子植物在雨林長得最好。',
        detail: '大大的葉子能接住樹下少少的光。',
        quote: '課本說：靠近地面的植物通常有很大的葉片。'
      },
      desert: {
        verdict: '哎呀，這裡長不好喔！',
        verdictGuess: '這裡太乾太曬，葉子受不了。',
        detail: '葉子被曬乾，捲起來變褐色。',
        retry: '拖到別的地方再試試看！'
      },
      grassland: {
        verdict: '這裡還不夠好喔！',
        verdictGuess: '這裡陽光有點強喔！',
        detail: '葉子有點曬傷，再找陰涼的地方。',
        retry: '拖到別的地方再試試看！'
      }
    }
  },
  3: {
    id: 3,
    plant: 'grass',
    plantName: '草',
    target: 'grassland',
    prompt: '長長細細的草住在哪裡？',
    hint: '把草拖到最適合的家！',
    choices: [
      { value: 'grassland', icon: '🌾', label: '草原' },
      { value: 'rainforest', icon: '🌴', label: '熱帶雨林的大樹下' }
    ],
    health: { grassland: 'great', desert: 'poor', rainforest: 'poor' },
    outcomes: {
      grassland: {
        right: '猜對了！草在草原長得最好。',
        wrong: '差一點！草在草原長得最好。',
        neutral: '草在草原長得最好。',
        detail: '草原陽光多，水也夠。',
        quote: '課本說：植物住在能得到所需的空氣、水和陽光的地方。'
      },
      rainforest: {
        verdict: '哎呀，這裡長不好喔！',
        verdictGuess: '大樹下太暗，草長不好。',
        detail: '草變得又細又黃。',
        retry: '拖到別的地方再試試看！'
      },
      desert: {
        verdict: '哎呀，這裡長不好喔！',
        verdictGuess: '這裡太乾，草長不好。',
        detail: '草變得乾乾的、矮矮的。',
        retry: '拖到別的地方再試試看！'
      }
    }
  }
};

function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function easeOutBack(p) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
}

function easeOutCubic(p) {
  return 1 - Math.pow(1 - p, 3);
}

export function mount(root, ctx = {}) {
  const lab = root.querySelector('.lab');
  const canvas = root.querySelector('.lab-canvas');
  const c2d = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const promptEl = root.querySelector('[data-prompt]');
  const choicesEl = root.querySelector('[data-choices]');
  const tryEl = root.querySelector('[data-try]');
  const hintEl = root.querySelector('[data-hint]');
  const guessPillEl = root.querySelector('[data-guess-pill]');
  const resultEl = root.querySelector('[data-result]');
  const verdictEl = root.querySelector('[data-verdict]');
  const detailEl = root.querySelector('[data-detail]');
  const quoteEl = root.querySelector('[data-quote]');
  const retryHintEl = root.querySelector('[data-retry-hint]');
  const demoBtn = root.querySelector('[data-op="demo"]');
  const retryBtn = root.querySelector('[data-op="retry"]');
  const prevBtn = root.querySelector('[data-nav="prev"]');
  const nextBtn = root.querySelector('[data-nav="next"]');

  const sigOpt = ctx.signal ? { signal: ctx.signal } : undefined;
  const isPoster = ctx.shot === 'poster';
  const FONT = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';

  let reducedMotion = false;
  let mq = null;
  if (typeof window !== 'undefined' && window.matchMedia) {
    mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion = mq.matches;
    mq.addEventListener('change', (e) => { reducedMotion = e.matches; }, sigOpt);
  }

  // Audio helper (works with ctx.audio or standalone Web Audio API)
  let muted = Boolean(ctx.audio?.muted);
  let audioCtx = null;

  function ensureAudio() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { audioCtx = new AC(); } catch { return null; }
    return audioCtx;
  }

  function playTone(kind) {
    if (muted || isPoster) return;
    if (ctx.audio) {
      if (typeof ctx.audio[kind] === 'function') { ctx.audio[kind](); return; }
      if (typeof ctx.audio.play === 'function') { ctx.audio.play(kind); return; }
    }
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    if (kind === 'click') {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.04);
      g.gain.setValueAtTime(0.08, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(g).connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    } else if (kind === 'pop') {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(590, now + 0.05);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.12);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(g).connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (kind === 'ding') {
      [587.33, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ac.createOscillator();
        const g = ac.createGain();
        const t0 = now + i * 0.065;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t0);
        g.gain.setValueAtTime(0.001, t0);
        g.gain.linearRampToValueAtTime(0.11, t0 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.42);
        osc.connect(g).connect(ac.destination);
        osc.start(t0);
        osc.stop(t0 + 0.44);
      });
    } else if (kind === 'oops') {
      [329.63, 261.63].forEach((freq, i) => {
        const osc = ac.createOscillator();
        const g = ac.createGain();
        const t0 = now + i * 0.09;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t0);
        g.gain.setValueAtTime(0.08, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.16);
        osc.connect(g).connect(ac.destination);
        osc.start(t0);
        osc.stop(t0 + 0.18);
      });
    }
  }

  function syncMuteUI() {
    muteBtn.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', String(muted));
    muteBtn.setAttribute('aria-label', muted ? '開啟聲音' : '靜音');
  }

  // Lab state
  const state = {
    step: 1,
    phase: 'guess',
    guess: null,
    placed: null,
    health: null
  };

  // Visual / animation state
  let t = 0;
  let effectT = 0;
  let width = 640;
  let height = 400;
  let dpr = 1;
  let layout = null;
  let hoverHab = null;
  let blinkAt = 3.2;
  let blinkProg = 0;
  let drag = null; // { id, x, y, startX, startY, moved, fromHab }
  let fly = null;  // { sx, sy, ex, ey, p, targetHab }
  let particles = [];
  let rainDrops = Array.from({ length: 24 }, (_, i) => ({
    u: (i * 0.37) % 1,
    v: (i * 0.61) % 1,
    spd: 0.65 + (i % 5) * 0.12
  }));
  let clouds = [
    { u: 0.15, v: 0.28, s: 1.0, spd: 0.014 },
    { u: 0.68, v: 0.36, s: 0.78, spd: 0.009 }
  ];
  let butterflies = { active: false, u: 0.08, v: 0.38, p: 0 };

  function spawnSparkles(cx, cy, count = 12) {
    if (reducedMotion) return;
    const cols = ['#ffd859', '#ff9db8', '#ffffff', '#9be7ff'];
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 28 + Math.random() * 54;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 16,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.35,
        r: 4 + Math.random() * 4,
        col: cols[i % cols.length]
      });
    }
  }

  function computeLayout(W, H) {
    const narrow = W < 560;
    const pad = narrow ? 8 : 12;
    const gap = narrow ? 8 : 12;
    const habs = {};

    if (!narrow) {
      const cardW = (W - pad * 2 - gap * 2) / 3;
      const trayH = clamp(Math.round(H * 0.29), 96, 134);
      const cardH = H - pad * 2 - gap - trayH;
      HAB_ORDER.forEach((id, i) => {
        const x = pad + i * (cardW + gap);
        const y = pad;
        const headerH = 48;
        habs[id] = {
          id, x, y, w: cardW, h: cardH, headerH,
          plantX: x + cardW * 0.5,
          plantY: y + cardH - clamp(cardH * 0.14, 22, 34),
          plantScale: clamp(Math.min(cardW / 215, (cardH - headerH) / 170), 0.7, 1.08)
        };
      });
      const ty = pad + cardH + gap;
      const corbinW = clamp(Math.round(W * 0.17), 96, 132);
      const trayX = pad + corbinW + gap;
      const trayW = W - pad - trayX;
      return {
        narrow, W, H, pad, gap, habs,
        corbin: { x: pad + corbinW * 0.5, y: ty + trayH - 6, h: trayH },
        tray: { x: trayX, y: ty, w: trayW, h: trayH },
        pot: { x: trayX + trayW * 0.5, y: ty + trayH * 0.62, scale: clamp(trayH / 122, 0.72, 1.0) }
      };
    } else {
      const trayH = clamp(Math.round(H * 0.27), 78, 96);
      const topTotal = H - pad * 2 - gap * 2 - trayH;
      const r1H = Math.round(topTotal * 0.52);
      const r2H = topTotal - r1H;
      const halfW = (W - pad * 2 - gap) / 2;
      const fullW = W - pad * 2;
      const headerH = 26;

      habs.rainforest = {
        id: 'rainforest', x: pad, y: pad, w: halfW, h: r1H, headerH,
        plantX: pad + halfW * 0.5,
        plantY: pad + r1H - 10,
        plantScale: clamp((r1H - headerH) / 118, 0.52, 0.76)
      };
      habs.desert = {
        id: 'desert', x: pad + halfW + gap, y: pad, w: halfW, h: r1H, headerH,
        plantX: pad + halfW + gap + halfW * 0.5,
        plantY: pad + r1H - 10,
        plantScale: clamp((r1H - headerH) / 118, 0.52, 0.76)
      };
      const r2y = pad + r1H + gap;
      habs.grassland = {
        id: 'grassland', x: pad, y: r2y, w: fullW, h: r2H, headerH,
        plantX: pad + fullW * 0.5,
        plantY: r2y + r2H - 10,
        plantScale: clamp((r2H - headerH) / 112, 0.52, 0.76)
      };

      const ty = r2y + r2H + gap;
      const corbinW = clamp(Math.round(W * 0.24), 74, 96);
      const trayX = pad + corbinW + gap;
      const trayW = W - pad - trayX;
      return {
        narrow, W, H, pad, gap, habs,
        corbin: { x: pad + corbinW * 0.5, y: ty + trayH - 4, h: trayH },
        tray: { x: trayX, y: ty, w: trayW, h: trayH },
        pot: { x: trayX + trayW * 0.5, y: ty + trayH * 0.64, scale: clamp(trayH / 108, 0.62, 0.85) }
      };
    }
  }

  function resize() {
    const rect = lab.getBoundingClientRect();
    const cw = Math.max(280, Math.round(rect.width - 26 || 600));
    const narrow = rect.width < 560;
    lab.classList.toggle('is-narrow', narrow);
    width = cw;
    const ratio = narrow ? 1.1 : 1.6;
    height = clamp(Math.round(width / ratio), 240, 480);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    layout = computeLayout(width, height);
    draw();
  }

  function getPlantAnchor() {
    if (drag) return { x: drag.x, y: drag.y, scale: layout.narrow ? 0.68 : 0.92, inPot: false };
    if (fly) {
      const e = easeOutCubic(fly.p);
      const arc = Math.sin(fly.p * Math.PI) * (layout.narrow ? 34 : 52);
      const endScale = fly.targetHab ? layout.habs[fly.targetHab].plantScale : layout.pot.scale;
      return {
        x: fly.sx + (fly.ex - fly.sx) * e,
        y: fly.sy + (fly.ey - fly.sy) * e - arc,
        scale: (layout.narrow ? 0.66 : 0.88) + (endScale - (layout.narrow ? 0.66 : 0.88)) * e,
        inPot: !fly.targetHab && fly.p > 0.85
      };
    }
    if (state.placed && layout.habs[state.placed]) {
      const h = layout.habs[state.placed];
      return { x: h.plantX, y: h.plantY, scale: h.plantScale, inPot: false };
    }
    return { x: layout.pot.x, y: layout.pot.y, scale: layout.pot.scale, inPot: true };
  }

  function applyPlacement(habId, animate = true, fromAudio = true) {
    const stepData = STEPS[state.step];
    if (!habId || !HABITATS[habId]) {
      state.placed = null;
      state.health = null;
      state.phase = state.guess ? 'try' : 'guess';
      butterflies.active = false;
      fly = null;
      renderUI();
      draw();
      return;
    }

    const prevAnchor = layout ? getPlantAnchor() : { x: 0, y: 0 };
    state.placed = habId;
    state.health = stepData.health[habId];
    state.phase = 'result';
    effectT = 0;

    if (animate && layout) {
      const dest = layout.habs[habId];
      fly = { sx: prevAnchor.x, sy: prevAnchor.y, ex: dest.plantX, ey: dest.plantY, p: 0, targetHab: habId };
    } else {
      fly = null;
      effectT = 1;
    }

    if (state.step === 3 && habId === 'grassland') {
      butterflies = { active: true, u: 0.14, v: 0.34, p: animate ? 0 : 1 };
    } else {
      butterflies.active = false;
    }

    if (fromAudio) {
      playTone('pop');
      if (state.health === 'great') {
        setTimeout(() => {
          if (state.placed === habId && state.health === 'great') playTone('ding');
        }, 120);
      } else {
        setTimeout(() => {
          if (state.placed === habId && state.health !== 'great') playTone('oops');
        }, 120);
      }
    }

    if (layout && state.health === 'great') {
      const dest = layout.habs[habId];
      spawnSparkles(dest.plantX, dest.plantY - 56 * dest.plantScale, 14);
    }

    renderUI();
    draw();
  }

  function setStep(n, opts = {}) {
    const num = clamp(Math.round(Number(n) || 1), 1, 3);
    state.step = num;
    state.phase = 'guess';
    state.guess = null;
    state.placed = null;
    state.health = null;
    drag = null;
    fly = null;
    hoverHab = null;
    effectT = 0;
    particles = [];
    butterflies.active = false;
    if (opts.sound) playTone('click');
    renderUI();
    draw();
  }

  function selectGuess(val) {
    if (!HABITATS[val]) return;
    playTone('click');
    state.guess = val;
    if (state.phase === 'guess') state.phase = 'try';
    renderUI();
    draw();
  }

  function runDemo() {
    const stepData = STEPS[state.step];
    if (!stepData) return;
    applyPlacement(stepData.target, true, true);
  }

  function retryStep() {
    playTone('click');
    state.phase = 'guess';
    state.guess = null;
    state.placed = null;
    state.health = null;
    drag = null;
    fly = null;
    effectT = 0;
    particles = [];
    butterflies.active = false;
    renderUI();
    draw();
  }

  function renderUI() {
    const s = STEPS[state.step];

    tabBtns.forEach((btn) => {
      const active = Number(btn.dataset.step) === state.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;
    canvas.classList.toggle('is-interactive', state.phase !== 'guess');
    canvas.classList.toggle('is-dragging', Boolean(drag));

    promptEl.textContent = s.prompt;

    // Render guess choices only in guess phase
    if (state.phase === 'guess') {
      choicesEl.hidden = false;
      choicesEl.replaceChildren();
      s.choices.forEach((ch) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (state.guess === ch.value ? ' is-selected' : '');
        b.dataset.guess = ch.value;
        b.textContent = `${ch.icon} ${ch.label}`;
        b.addEventListener('click', () => selectGuess(ch.value), sigOpt);
        choicesEl.appendChild(b);
      });
      tryEl.hidden = true;
      resultEl.hidden = true;
      demoBtn.hidden = true;
      retryBtn.hidden = true;
    } else if (state.phase === 'try') {
      choicesEl.hidden = true;
      tryEl.hidden = false;
      hintEl.textContent = s.hint;
      const picked = s.choices.find((c) => c.value === state.guess);
      guessPillEl.hidden = !picked;
      if (picked) guessPillEl.textContent = `你猜：${picked.icon} ${picked.label}`;
      resultEl.hidden = true;
      demoBtn.hidden = false;
      retryBtn.hidden = true;
    } else {
      choicesEl.hidden = true;
      tryEl.hidden = true;
      resultEl.hidden = false;
      demoBtn.hidden = false;
      retryBtn.hidden = false;

      const out = s.outcomes[state.placed];
      const isGreat = state.health === 'great';
      if (out) {
        if (isGreat) {
          verdictEl.classList.remove('is-warn');
          if (state.guess === null) verdictEl.textContent = out.neutral;
          else if (state.guess === state.placed) verdictEl.textContent = out.right;
          else verdictEl.textContent = out.wrong;
          detailEl.textContent = out.detail;
          quoteEl.hidden = false;
          quoteEl.textContent = out.quote;
          retryHintEl.hidden = true;
        } else {
          verdictEl.classList.add('is-warn');
          verdictEl.textContent = state.guess === state.placed ? out.verdictGuess : out.verdict;
          detailEl.textContent = out.detail;
          quoteEl.hidden = true;
          retryHintEl.hidden = false;
          retryHintEl.textContent = out.retry;
        }
      }
    }

    syncMuteUI();
  }

  // Drawing helpers: Vector Icons
  function drawDrop(ctx, x, y, r) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y - r * 1.25);
    ctx.bezierCurveTo(x + r * 0.95, y - r * 0.15, x + r, y + r * 0.85, x, y + r);
    ctx.bezierCurveTo(x - r, y + r * 0.85, x - r * 0.95, y - r * 0.15, x, y - r * 1.25);
    const g = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
    g.addColorStop(0, '#62bbf8');
    g.addColorStop(1, '#1d72be');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.beginPath();
    ctx.ellipse(x - r * 0.28, y + r * 0.08, r * 0.18, r * 0.34, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawMiniSun(ctx, x, y, r) {
    ctx.save();
    ctx.strokeStyle = '#f3981e';
    ctx.lineWidth = Math.max(1.3, r * 0.26);
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * i) / 4;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * r * 1.15, y + Math.sin(a) * r * 1.15);
      ctx.lineTo(x + Math.cos(a) * r * 1.62, y + Math.sin(a) * r * 1.62);
      ctx.stroke();
    }
    const g = ctx.createRadialGradient(x - r * 0.2, y - r * 0.2, 0.5, x, y, r);
    g.addColorStop(0, '#ffe366');
    g.addColorStop(1, '#f4951a');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.92, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Draw habitat scenes
  function drawRainforest(ctx, h) {
    const { x, y, w, h: ch } = h;
    const sky = ctx.createLinearGradient(x, y, x, y + ch);
    sky.addColorStop(0, '#b9ded3');
    sky.addColorStop(0.55, '#6ca996');
    sky.addColorStop(1, '#3d6f5f');
    ctx.fillStyle = sky;
    ctx.fillRect(x, y, w, ch);

    // Subtle dappled sunbeam through canopy
    ctx.save();
    const beamAlpha = state.step === 2 && state.placed === 'rainforest' ? 0.34 : 0.16;
    const beam = ctx.createLinearGradient(x + w * 0.55, y, x + w * 0.42, y + ch);
    beam.addColorStop(0, `rgba(255,248,195,${beamAlpha})`);
    beam.addColorStop(1, 'rgba(255,248,195,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(x + w * 0.46, y);
    ctx.lineTo(x + w * 0.64, y);
    ctx.lineTo(x + w * 0.72, y + ch);
    ctx.lineTo(x + w * 0.28, y + ch);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Distant silhouette trees
    ctx.fillStyle = '#366556';
    for (let i = 0; i < 4; i++) {
      const tx = x + w * (0.14 + i * 0.25);
      const tw = w * 0.06;
      ctx.fillRect(tx - tw / 2, y + h.headerH * 0.5, tw, ch);
    }

    // Main trunks
    const drawTrunk = (tx, tw) => {
      const tg = ctx.createLinearGradient(tx - tw, 0, tx + tw, 0);
      tg.addColorStop(0, '#4f3524');
      tg.addColorStop(0.5, '#734f38');
      tg.addColorStop(1, '#442c1d');
      ctx.fillStyle = tg;
      ctx.beginPath();
      ctx.moveTo(tx - tw * 0.55, y + h.headerH * 0.4);
      ctx.quadraticCurveTo(tx - tw * 0.35, y + ch * 0.55, tx - tw * 0.85, y + ch);
      ctx.lineTo(tx + tw * 0.85, y + ch);
      ctx.quadraticCurveTo(tx + tw * 0.35, y + ch * 0.55, tx + tw * 0.55, y + h.headerH * 0.4);
      ctx.closePath();
      ctx.fill();
    };
    drawTrunk(x + w * 0.14, clamp(w * 0.075, 11, 20));
    drawTrunk(x + w * 0.86, clamp(w * 0.075, 11, 20));

    // Hanging liana vines
    const sway = Math.sin(t * 1.1) * 4;
    ctx.strokeStyle = '#346d41';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x + w * 0.32, y + h.headerH);
    ctx.quadraticCurveTo(x + w * 0.29 + sway, y + ch * 0.52, x + w * 0.34 + sway * 1.4, y + ch * 0.64);
    ctx.moveTo(x + w * 0.72, y + h.headerH);
    ctx.quadraticCurveTo(x + w * 0.75 - sway, y + ch * 0.48, x + w * 0.69 - sway * 1.2, y + ch * 0.58);
    ctx.stroke();

    // Canopy foliage puffs
    const puffs = [
      [0.08, 0.25, 0.22, '#245d3c'],
      [0.30, 0.18, 0.20, '#2e754a'],
      [0.54, 0.16, 0.22, '#246441'],
      [0.78, 0.22, 0.22, '#347d4f'],
      [0.95, 0.28, 0.18, '#235a39']
    ];
    puffs.forEach(([px, py, pr, col], idx) => {
      const dx = Math.sin(t * 0.9 + idx) * (reducedMotion ? 0.5 : 2);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(x + w * px + dx, y + h.headerH + (ch - h.headerH) * (py - 0.15), Math.max(14, w * pr * 0.65), 0, Math.PI * 2);
      ctx.fill();
    });

    // Ground & mossy floor
    const gy = y + ch - clamp(ch * 0.16, 16, 36);
    const gg = ctx.createLinearGradient(x, gy, x, y + ch);
    gg.addColorStop(0, '#446b3b');
    gg.addColorStop(0.45, '#3b5733');
    gg.addColorStop(1, '#3d2f22');
    ctx.fillStyle = gg;
    ctx.fillRect(x, gy, w, y + ch - gy);

    // Puddle ripple
    ctx.fillStyle = 'rgba(135,205,232,0.45)';
    ctx.beginPath();
    ctx.ellipse(x + w * 0.5, gy + (y + ch - gy) * 0.55, w * 0.28, clamp(ch * 0.04, 4, 8), 0, 0, Math.PI * 2);
    ctx.fill();
    if (!reducedMotion) {
      const rp = (t * 0.8) % 1;
      ctx.strokeStyle = `rgba(220,248,255,${(1 - rp) * 0.6})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.28, gy + 5, 3 + rp * 10, 1 + rp * 3, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Little floor ferns
    ctx.fillStyle = '#4e9651';
    [0.2, 0.82].forEach((fx) => {
      const bx = x + w * fx;
      ctx.beginPath();
      ctx.ellipse(bx - 7, gy - 2, 8, 3.2, -0.45, 0, Math.PI * 2);
      ctx.ellipse(bx + 7, gy - 2, 8, 3.2, 0.45, 0, Math.PI * 2);
      ctx.fill();
    });

    // Animated raindrops
    ctx.strokeStyle = 'rgba(214,242,255,0.72)';
    ctx.lineWidth = 1.5;
    ctx.lineCap = 'round';
    const extraRain = state.placed === 'rainforest' && state.step === 1 ? 24 : 16;
    for (let i = 0; i < extraRain; i++) {
      const d = rainDrops[i];
      const rx = x + ((d.u * w + d.v * 18) % w);
      const ry = y + h.headerH * 0.5 + d.v * (ch - h.headerH * 0.5);
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 3, ry + 11);
      ctx.stroke();
    }

    // Dappled glow spots on bigleaf when thriving
    if (state.step === 2 && state.placed === 'rainforest') {
      const pulse = 0.55 + (reducedMotion ? 0.15 : Math.sin(t * 2.2) * 0.25);
      ctx.fillStyle = `rgba(255,244,170,${pulse * 0.45})`;
      [[0.38, 0.72], [0.58, 0.66], [0.49, 0.78]].forEach(([gx, gy2]) => {
        ctx.beginPath();
        ctx.ellipse(x + w * gx, y + ch * gy2, 10, 5, -0.2, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }

  function drawDesert(ctx, h) {
    const { x, y, w, h: ch } = h;
    const sky = ctx.createLinearGradient(x, y, x, y + ch);
    sky.addColorStop(0, '#8ad0f0');
    sky.addColorStop(0.32, '#ffdba0');
    sky.addColorStop(1, '#f4ba6d');
    ctx.fillStyle = sky;
    ctx.fillRect(x, y, w, ch);

    // Big bright desert sun
    const sunR = clamp(Math.min(w, ch) * 0.13, 12, 26);
    const sx = x + w * 0.79;
    const sy = y + h.headerH + sunR * 0.88;
    const glow = ctx.createRadialGradient(sx, sy, sunR * 0.4, sx, sy, sunR * 2.4);
    glow.addColorStop(0, 'rgba(255,232,120,0.85)');
    glow.addColorStop(1, 'rgba(255,220,100,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sx, sy, sunR * 2.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(reducedMotion ? 0 : t * 0.18);
    ctx.strokeStyle = 'rgba(255,179,56,0.85)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI * 2 * i) / 10;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (sunR + 3), Math.sin(a) * (sunR + 3));
      ctx.lineTo(Math.cos(a) * (sunR + 9), Math.sin(a) * (sunR + 9));
      ctx.stroke();
    }
    ctx.restore();

    const sunGrad = ctx.createRadialGradient(sx - 3, sy - 3, 2, sx, sy, sunR);
    sunGrad.addColorStop(0, '#fff29c');
    sunGrad.addColorStop(1, '#f79c1d');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sx, sy, sunR, 0, Math.PI * 2);
    ctx.fill();

    // Far dune
    const d1 = y + ch * 0.62;
    ctx.fillStyle = '#e8b66c';
    ctx.beginPath();
    ctx.moveTo(x, d1);
    ctx.quadraticCurveTo(x + w * 0.35, d1 - ch * 0.14, x + w * 0.68, d1 + 6);
    ctx.quadraticCurveTo(x + w * 0.88, d1 - ch * 0.06, x + w, d1 + 4);
    ctx.lineTo(x + w, y + ch);
    ctx.lineTo(x, y + ch);
    ctx.closePath();
    ctx.fill();

    // Mid dune
    const d2 = y + ch * 0.72;
    const dg2 = ctx.createLinearGradient(x, d2 - 12, x, y + ch);
    dg2.addColorStop(0, '#f6cf84');
    dg2.addColorStop(1, '#d39240');
    ctx.fillStyle = dg2;
    ctx.beginPath();
    ctx.moveTo(x, d2 + 4);
    ctx.quadraticCurveTo(x + w * 0.28, d2 - ch * 0.09, x + w * 0.56, d2 + 4);
    ctx.quadraticCurveTo(x + w * 0.82, d2 + ch * 0.07, x + w, d2 - 4);
    ctx.lineTo(x + w, y + ch);
    ctx.lineTo(x, y + ch);
    ctx.closePath();
    ctx.fill();

    // Front dune floor
    const d3 = y + ch * 0.84;
    const dg3 = ctx.createLinearGradient(x, d3 - 4, x, y + ch);
    dg3.addColorStop(0, '#ecc074');
    dg3.addColorStop(1, '#c9883a');
    ctx.fillStyle = dg3;
    ctx.beginPath();
    ctx.moveTo(x, d3);
    ctx.quadraticCurveTo(x + w * 0.5, d3 - 8, x + w, d3 + 4);
    ctx.lineTo(x + w, y + ch);
    ctx.lineTo(x, y + ch);
    ctx.closePath();
    ctx.fill();

    // Small rocks
    ctx.fillStyle = '#a87d52';
    ctx.beginPath();
    ctx.ellipse(x + w * 0.2, y + ch - 12, 8, 4.5, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#be9163';
    ctx.beginPath();
    ctx.ellipse(x + w * 0.82, y + ch - 10, 6, 3.5, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Subtle heat shimmer
    if (!reducedMotion) {
      ctx.strokeStyle = 'rgba(255,245,210,0.45)';
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 2; i++) {
        const hx = x + w * (0.28 + i * 0.42);
        const hy = d1 - 4 + Math.sin(t * 2 + i * 2) * 3;
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.quadraticCurveTo(hx + 6, hy - 8, hx - 2, hy - 16);
        ctx.stroke();
      }
    }
  }

  function drawGrassland(ctx, h) {
    const { x, y, w, h: ch } = h;
    const sky = ctx.createLinearGradient(x, y, x, y + ch);
    sky.addColorStop(0, '#72c2ee');
    sky.addColorStop(0.55, '#cbeefa');
    sky.addColorStop(1, '#fff6dc');
    ctx.fillStyle = sky;
    ctx.fillRect(x, y, w, ch);

    // Warm sun peeking behind cloud
    const sunR = clamp(Math.min(w, ch) * 0.095, 10, 20);
    drawMiniSun(ctx, x + w * 0.82, y + h.headerH + sunR * 0.9, sunR * 0.68);

    // Drifting fluffy clouds
    clouds.forEach((c) => {
      const cx = x + c.u * w;
      const cy = y + h.headerH + (ch - h.headerH) * c.v * 0.48;
      const r = clamp(Math.min(w, ch) * 0.08 * c.s, 7, 15);
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.arc(cx + r * 0.85, cy + r * 0.15, r * 0.78, 0, Math.PI * 2);
      ctx.arc(cx - r * 0.82, cy + r * 0.22, r * 0.7, 0, Math.PI * 2);
      ctx.fill();
    });

    // Far flat hill
    const hy1 = y + ch * 0.62;
    ctx.fillStyle = '#b4da6c';
    ctx.beginPath();
    ctx.moveTo(x, hy1);
    ctx.quadraticCurveTo(x + w * 0.3, hy1 - 8, x + w * 0.65, hy1 + 2);
    ctx.quadraticCurveTo(x + w * 0.85, hy1 + 6, x + w, hy1 - 4);
    ctx.lineTo(x + w, y + ch);
    ctx.lineTo(x, y + ch);
    ctx.closePath();
    ctx.fill();

    // Sparse savanna tree on far right
    const tx = x + w * 0.83;
    const treeBase = hy1 + 8;
    const trH = clamp(ch * 0.26, 22, 54);
    ctx.fillStyle = '#79563c';
    ctx.fillRect(tx - 3, treeBase - trH, 6, trH);
    ctx.fillStyle = '#539441';
    ctx.beginPath();
    ctx.ellipse(tx, treeBase - trH, clamp(w * 0.1, 16, 30), clamp(ch * 0.065, 7, 13), 0, 0, Math.PI * 2);
    ctx.fill();

    // Front open prairie meadow
    const hy2 = y + ch * 0.72;
    const gg = ctx.createLinearGradient(x, hy2, x, y + ch);
    gg.addColorStop(0, '#8ec349');
    gg.addColorStop(1, '#5d9233');
    ctx.fillStyle = gg;
    ctx.fillRect(x, hy2, w, y + ch - hy2);

    // Subtle swaying grass blades across ground
    const sway = Math.sin(t * 2.1) * (reducedMotion ? 0.8 : 2.8);
    ctx.strokeStyle = '#538a2d';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    for (let i = 0; i < 10; i++) {
      const gx = x + w * (0.07 + i * 0.092);
      const gy = hy2 + ((i * 19) % Math.max(8, (y + ch - hy2) * 0.65));
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + sway * 0.5, gy - 5, gx + sway, gy - 10);
      ctx.stroke();
    }

    // Wildflowers (bright extra ones appear when grass thrives here!)
    const flowers = state.step === 3 && state.placed === 'grassland'
      ? [[0.24, '#ff9cb5'], [0.70, '#ffd452'], [0.34, '#ffffff'], [0.64, '#ff9cb5']]
      : [[0.22, '#fff9e6'], [0.72, '#ffe07d']];
    flowers.forEach(([fx, col]) => {
      const flx = x + w * fx;
      const flyY = y + ch - clamp(ch * 0.14, 14, 24);
      ctx.strokeStyle = '#477b25';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(flx, flyY + 8);
      ctx.lineTo(flx, flyY);
      ctx.stroke();
      ctx.fillStyle = col;
      for (let p = 0; p < 5; p++) {
        const a = (Math.PI * 2 * p) / 5;
        ctx.beginPath();
        ctx.arc(flx + Math.cos(a) * 3.5, flyY + Math.sin(a) * 3.5, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#f39c12';
      ctx.beginPath();
      ctx.arc(flx, flyY, 2, 0, Math.PI * 2);
      ctx.fill();
    });

    // Cute butterfly landing on flower when grass is thriving
    if (butterflies.active) {
      const p = butterflies.p;
      const bx = x + w * (0.12 + (0.70 - 0.12) * easeOutCubic(p));
      const baseBY = y + ch - clamp(ch * 0.14, 14, 24) - 6;
      const by = baseBY - Math.sin(p * Math.PI) * 38 + (p >= 1 ? Math.sin(t * 2.5) * 1.5 : 0);
      const wing = p >= 1
        ? (0.55 + Math.abs(Math.sin(t * 2.6)) * 0.45)
        : (0.2 + Math.abs(Math.sin(t * 14)) * 0.8);
      ctx.save();
      ctx.translate(bx, by);
      ctx.fillStyle = '#ffab40';
      ctx.strokeStyle = '#5a3214';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(-5 * wing, -3, 6 * wing, 5, -0.4, 0, Math.PI * 2);
      ctx.ellipse(5 * wing, -3, 6 * wing, 5, 0.4, 0, Math.PI * 2);
      ctx.ellipse(-3.5 * wing, 2.5, 4.5 * wing, 3.5, 0.3, 0, Math.PI * 2);
      ctx.ellipse(3.5 * wing, 2.5, 4.5 * wing, 3.5, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#3b2416';
      ctx.beginPath();
      ctx.ellipse(0, 0, 1.4, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawHabitatHeader(ctx, h) {
    const info = HABITATS[h.id];
    const { x, y, w } = h;
    ctx.save();
    ctx.font = `700 15px ${FONT}`;
    ctx.textBaseline = 'middle';

    if (!layout.narrow) {
      // Wide card: centered clean pill with title on line 1, vector icons on line 2
      const hh = 46;
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      rr(ctx, x + 6, y + 6, w - 12, hh, 10);
      ctx.fill();
      ctx.fillStyle = '#1f3436';
      ctx.textAlign = 'center';
      ctx.fillText(info.name, x + w * 0.5, y + 19);

      // Icons row centered below title
      const dr = 4.4;
      const sr = 4.6;
      const totalW = info.drops * 11 + 8 + info.suns * 14;
      let ix = x + w * 0.5 - totalW * 0.5 + 5;
      const iy = y + 38;
      for (let i = 0; i < info.drops; i++) {
        drawDrop(ctx, ix, iy, dr);
        ix += 11;
      }
      ix += 8;
      for (let i = 0; i < info.suns; i++) {
        drawMiniSun(ctx, ix + 1, iy, sr);
        ix += 14;
      }
    } else {
      // Narrow card: compact single-line pill, title left + icons right
      const hh = 26;
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      rr(ctx, x + 4, y + 4, w - 8, hh, 8);
      ctx.fill();
      ctx.fillStyle = '#1f3436';
      ctx.textAlign = 'left';
      ctx.fillText(info.name, x + 10, y + 4 + hh * 0.5);

      const dr = 3.8;
      const sr = 3.8;
      const dropsW = info.drops * 9.5;
      const sunsW = info.suns * 12;
      let ix = x + w - 10 - sunsW + 5;
      const iy = y + 4 + hh * 0.5;
      for (let i = 0; i < info.suns; i++) {
        drawMiniSun(ctx, ix, iy, sr);
        ix += 12;
      }
      ix = x + w - 10 - sunsW - 5 - dropsW + 4;
      for (let i = 0; i < info.drops; i++) {
        drawDrop(ctx, ix, iy, dr);
        ix += 9.5;
      }
    }
    ctx.restore();
  }

  // Plants
  function drawCactus(ctx, mood, bounce) {
    ctx.save();
    const droop = mood === 'poor' ? 0.22 : 0;
    const squashY = mood === 'poor' ? 0.84 : (mood === 'great' ? 1.08 * bounce : 1);
    const squashX = mood === 'poor' ? 1.06 : (mood === 'great' ? 1 / Math.sqrt(bounce) : 1);
    ctx.rotate(droop);
    ctx.scale(squashX, squashY);

    let c1 = '#5ca95e', c2 = '#2f7238', rib = '#275c2e';
    if (mood === 'poor') { c1 = '#b5a853'; c2 = '#867834'; rib = '#6f6127'; }
    else if (mood === 'ok') { c1 = '#6f9b6e'; c2 = '#4f7550'; rib = '#3f5f40'; }

    // Shadow on soil
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Main body
    const g = ctx.createLinearGradient(-14, -68, 14, 0);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.strokeStyle = rib;
    ctx.lineWidth = 1.6;
    rr(ctx, -14, -68, 28, 69, 14);
    ctx.fill();
    ctx.stroke();

    // Left arm
    ctx.beginPath();
    ctx.moveTo(-12, -28);
    ctx.lineTo(-22, -28);
    ctx.quadraticCurveTo(-29, -28, -29, mood === 'poor' ? -22 : -44);
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.strokeStyle = c1;
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = rib;
    ctx.beginPath();
    ctx.arc(-29, mood === 'poor' ? -22 : -44, 6, Math.PI, 0);
    ctx.stroke();

    // Right arm
    ctx.beginPath();
    ctx.moveTo(12, -36);
    ctx.lineTo(22, -36);
    ctx.quadraticCurveTo(29, -36, 29, mood === 'poor' ? -28 : -52);
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.strokeStyle = c2;
    ctx.stroke();

    // Ribs
    ctx.strokeStyle = rib;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-5, -64); ctx.lineTo(-5, -4);
    ctx.moveTo(5, -64); ctx.lineTo(5, -4);
    ctx.stroke();

    // Small spine ticks
    ctx.strokeStyle = '#f5ecd2';
    ctx.lineWidth = 1.2;
    [[-12, -52], [12, -48], [-12, -38], [12, -24], [0, -56]].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.moveTo(sx - 2, sy - 2); ctx.lineTo(sx + 2, sy + 2);
      ctx.moveTo(sx + 2, sy - 2); ctx.lineTo(sx - 2, sy + 2);
      ctx.stroke();
    });

    // Pink desert blossoms when thriving!
    if (mood === 'great') {
      const bp = clamp(effectT * 2.2, 0, 1);
      const bs = reducedMotion ? 1 : easeOutBack(bp);
      [[0, -70, 1], [-29, -51, 0.72], [29, -59, 0.72]].forEach(([bx, by, sc]) => {
        ctx.save();
        ctx.translate(bx, by);
        ctx.scale(bs * sc, bs * sc);
        ctx.fillStyle = '#ff7da4';
        for (let p = 0; p < 6; p++) {
          const a = (Math.PI * 2 * p) / 6;
          ctx.beginPath();
          ctx.ellipse(Math.cos(a) * 6, Math.sin(a) * 5, 5, 3.2, a, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#ffe052';
        ctx.beginPath();
        ctx.arc(0, 0, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    // Soggy drops when poor
    if (mood === 'poor') {
      ctx.fillStyle = '#5bb8f5';
      ctx.beginPath();
      ctx.arc(-28, -10 + (t * 14) % 8, 2.6, 0, Math.PI * 2);
      ctx.arc(28, -16 + (t * 12 + 4) % 8, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBigLeaf(ctx, mood, bounce) {
    ctx.save();
    const scaleBoost = mood === 'great' ? 1.18 * bounce : (mood === 'poor' ? 0.8 : 0.96);
    ctx.scale(scaleBoost, scaleBoost);

    let l1 = '#47a354', l2 = '#287039', vein = '#a4e397';
    if (mood === 'poor') { l1 = '#ab7d44'; l2 = '#785124'; vein = '#c9a36d'; }
    else if (mood === 'ok') { l1 = '#789e4b'; l2 = '#557234'; vein = '#cfd070'; }

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    const curl = mood === 'poor' ? 0.55 : 1;
    const leaves = [
      { ang: -0.78, len: 42, wid: 20 * curl, sy: -30 },
      { ang: 0.78,  len: 42, wid: 20 * curl, sy: -30 },
      { ang: -0.3,  len: 48, wid: 22 * curl, sy: -44 },
      { ang: 0.34,  len: 46, wid: 22 * curl, sy: -42 },
      { ang: 0.0,   len: 50, wid: 24 * curl, sy: -52 }
    ];

    leaves.forEach((lf, i) => {
      const sway = Math.sin(t * 1.4 + i) * (reducedMotion ? 0.01 : 0.04);
      const droop = mood === 'poor' ? (lf.ang < 0 ? -0.35 : 0.35) : 0;
      const sx = Math.sin(lf.ang) * 8;
      // Stem
      ctx.strokeStyle = mood === 'poor' ? '#6d4b24' : '#2f7a3d';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(sx, lf.sy * 0.55, sx * 2.1, lf.sy * (mood === 'poor' ? 0.75 : 1));
      ctx.stroke();

      // Broad glossy leaf
      ctx.save();
      ctx.translate(sx * 2.1, lf.sy * (mood === 'poor' ? 0.75 : 1));
      ctx.rotate(lf.ang + sway + droop);
      const lg = ctx.createLinearGradient(-lf.wid, -lf.len * 0.4, lf.wid, lf.len * 0.4);
      lg.addColorStop(0, l1);
      lg.addColorStop(1, l2);
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.bezierCurveTo(-lf.wid * 1.15, -lf.len * 0.1, -lf.wid * 0.95, -lf.len * 0.85, 0, -lf.len);
      ctx.bezierCurveTo(lf.wid * 0.95, -lf.len * 0.85, lf.wid * 1.15, -lf.len * 0.1, 0, 6);
      ctx.fill();

      // Sunburn rim tint on ok state
      if (mood === 'ok') {
        ctx.strokeStyle = '#c8b64d';
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }

      // Midrib & veins
      ctx.strokeStyle = vein;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.lineTo(0, -lf.len * 0.88);
      if (mood !== 'poor') {
        ctx.moveTo(0, -lf.len * 0.25); ctx.lineTo(-lf.wid * 0.52, -lf.len * 0.42);
        ctx.moveTo(0, -lf.len * 0.25); ctx.lineTo(lf.wid * 0.52, -lf.len * 0.42);
        ctx.moveTo(0, -lf.len * 0.52); ctx.lineTo(-lf.wid * 0.42, -lf.len * 0.68);
        ctx.moveTo(0, -lf.len * 0.52); ctx.lineTo(lf.wid * 0.42, -lf.len * 0.68);
      }
      ctx.stroke();
      ctx.restore();
    });
    ctx.restore();
  }

  function drawGrassPlant(ctx, mood, bounce) {
    ctx.save();
    let c1 = '#6bc047', c2 = '#397b22';
    let hMul = 1;
    let count = 9;
    let widthB = 4.6;
    if (mood === 'great') { hMul = 1.32 * bounce; count = 13; widthB = 5.4; c1 = '#73cc49'; c2 = '#347d20'; }
    else if (mood === 'poor' && state.placed === 'rainforest') { hMul = 0.9; count = 7; widthB = 2.8; c1 = '#d1ca64'; c2 = '#9b963d'; }
    else if (mood === 'poor' && state.placed === 'desert') { hMul = 0.55; count = 8; widthB = 3.8; c1 = '#d8b76c'; c2 = '#a4833e'; }

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < count; i++) {
      const f = (i / (count - 1)) - 0.5;
      const bx = f * 26;
      const sway = Math.sin(t * (mood === 'great' ? 2.5 : 1.5) + i * 0.45) * (reducedMotion ? 1 : (mood === 'great' ? 7 : 3));
      const bh = (46 + Math.sin(i * 2.1) * 14) * hMul;
      const tipX = bx + f * (mood === 'poor' ? 26 : 32) + sway;
      const tipY = -bh + (mood === 'poor' && state.placed === 'rainforest' ? Math.abs(f) * 26 : 0);

      const g = ctx.createLinearGradient(bx, 0, tipX, tipY);
      g.addColorStop(0, c2);
      g.addColorStop(1, c1);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(bx - widthB, 0);
      ctx.quadraticCurveTo(bx + f * 8, tipY * 0.55, tipX, tipY);
      ctx.quadraticCurveTo(bx + f * 12 + widthB, tipY * 0.52, bx + widthB, 0);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawPlant(ctx, kind, x, y, scale, mood, inPot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    if (inPot) {
      // Cute terracotta seed pot
      ctx.fillStyle = 'rgba(0,0,0,0.12)';
      ctx.beginPath();
      ctx.ellipse(0, 18, 28, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      const pg = ctx.createLinearGradient(-22, -6, 22, 18);
      pg.addColorStop(0, '#e38764');
      pg.addColorStop(1, '#b85c3d');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.moveTo(-24, -4);
      ctx.lineTo(24, -4);
      ctx.lineTo(18, 18);
      ctx.lineTo(-18, 18);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#eb9a7b';
      rr(ctx, -27, -11, 54, 9, 4);
      ctx.fill();
      ctx.fillStyle = '#5a3d28';
      ctx.beginPath();
      ctx.ellipse(0, -8, 21, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.translate(0, -8);
    }

    let bounce = 1;
    if (mood === 'great' && effectT < 0.7 && !reducedMotion) {
      bounce = 1 + Math.sin(effectT * Math.PI * 3.5) * 0.14 * (1 - effectT / 0.7);
    }

    if (kind === 'cactus') drawCactus(ctx, mood, bounce);
    else if (kind === 'bigleaf') drawBigLeaf(ctx, mood, bounce);
    else drawGrassPlant(ctx, mood, bounce);

    ctx.restore();
  }

  // Q-version Corbin (7-year-old boy: light brown skin, short dark brown curly hair,
  // green hoodie, jeans, little camera hanging on neck)
  function drawCorbin(ctx, cx, baseY, h) {
    const s = clamp(h / 118, 0.62, 1.08);
    const breath = Math.sin(t * 1.9) * (reducedMotion ? 0.3 : 1.3);
    let expr = 'neutral';
    if (drag) expr = 'excited';
    else if (state.health === 'great') expr = 'happy';
    else if (state.health === 'poor') expr = 'sad';
    else if (state.health === 'ok') expr = 'think';

    const hop = expr === 'happy' && effectT < 0.6 && !reducedMotion
      ? Math.abs(Math.sin(effectT * Math.PI * 3)) * 5 * (1 - effectT / 0.6)
      : 0;

    ctx.save();
    ctx.translate(cx, baseY - hop);
    ctx.scale(s, s);

    // Ground shadow
    ctx.fillStyle = 'rgba(31,52,54,0.14)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sneakers
    ctx.fillStyle = '#f4f8f8';
    ctx.strokeStyle = '#1f3436';
    ctx.lineWidth = 1.4;
    rr(ctx, -17, -9, 15, 9, 4); ctx.fill(); ctx.stroke();
    rr(ctx, 2, -9, 15, 9, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f2a28a';
    ctx.fillRect(-15, -4, 11, 2.5);
    ctx.fillRect(4, -4, 11, 2.5);

    // Jeans
    ctx.fillStyle = '#366594';
    rr(ctx, -15, -30, 13, 23, 5); ctx.fill();
    rr(ctx, 2, -30, 13, 23, 5); ctx.fill();
    ctx.fillStyle = '#274d73';
    ctx.fillRect(-14, -12, 11, 3);
    ctx.fillRect(3, -12, 11, 3);

    // Green hoodie body
    ctx.save();
    ctx.translate(0, breath * 0.45);
    const hg = ctx.createLinearGradient(-20, -64, 20, -24);
    hg.addColorStop(0, '#449e66');
    hg.addColorStop(1, '#2a6f44');
    ctx.fillStyle = hg;
    rr(ctx, -20, -62, 40, 38, 12);
    ctx.fill();

    // Hoodie sleeves + hands
    ctx.fillStyle = '#378855';
    rr(ctx, -26, -58, 10, 24, 5); ctx.fill();
    rr(ctx, 16, -58, 10, 24, 5); ctx.fill();
    ctx.fillStyle = '#d7a47b';
    ctx.beginPath();
    ctx.arc(-21, -33, 5, 0, Math.PI * 2);
    ctx.arc(21, -33, 5, 0, Math.PI * 2);
    ctx.fill();

    // Hoodie front pocket & drawstrings
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    rr(ctx, -11, -39, 22, 11, 4); ctx.fill();
    ctx.strokeStyle = '#edf7f0';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-6, -58); ctx.lineTo(-7, -49);
    ctx.moveTo(6, -58); ctx.lineTo(7, -49);
    ctx.stroke();

    // Little camera hanging around neck
    ctx.strokeStyle = '#2f3d40';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-10, -62);
    ctx.quadraticCurveTo(0, -48, 10, -62);
    ctx.stroke();

    ctx.fillStyle = '#3c4a4e';
    rr(ctx, -11, -50, 22, 14, 3);
    ctx.fill();
    ctx.fillStyle = '#dce8ea';
    ctx.fillRect(-11, -50, 22, 4.5);
    ctx.fillStyle = '#243033';
    ctx.beginPath();
    ctx.arc(0, -42, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7cd2e3';
    ctx.beginPath();
    ctx.arc(0, -42, 3.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-1.2, -43.2, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f28770';
    ctx.beginPath();
    ctx.arc(7, -47.8, 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Head (light brown skin)
    ctx.save();
    ctx.translate(0, -82 + breath);
    // Ears
    ctx.fillStyle = '#cc956b';
    ctx.beginPath();
    ctx.arc(-23, 2, 5, 0, Math.PI * 2);
    ctx.arc(23, 2, 5, 0, Math.PI * 2);
    ctx.fill();
    // Face
    const fg = ctx.createRadialGradient(-4, -5, 4, 0, 0, 25);
    fg.addColorStop(0, '#e2b28b');
    fg.addColorStop(1, '#c99065');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(0, 0, 23, 0, Math.PI * 2);
    ctx.fill();

    // Short dark brown curly hair puffs
    const hairC = '#452b1c';
    ctx.fillStyle = hairC;
    const curls = [
      [-18, -11, 8.5], [-11, -19, 9.5], [0, -22, 10.5],
      [11, -19, 9.5], [18, -11, 8.5], [-21, -2, 6.2], [21, -2, 6.2], [-6, -15, 7], [7, -15, 7]
    ];
    curls.forEach(([hx, hy, hr]) => {
      ctx.beginPath();
      ctx.arc(hx, hy, hr, 0, Math.PI * 2);
      ctx.fill();
    });
    // Tiny hair highlights
    ctx.fillStyle = '#63412c';
    ctx.beginPath();
    ctx.arc(-8, -21, 3, 0, Math.PI * 2);
    ctx.arc(6, -21, 3, 0, Math.PI * 2);
    ctx.fill();

    // Rosy cheeks
    ctx.fillStyle = 'rgba(235,120,108,0.34)';
    ctx.beginPath();
    ctx.ellipse(-12, 7, 4.5, 2.8, 0, 0, Math.PI * 2);
    ctx.ellipse(12, 7, 4.5, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyes (with blinking!)
    const blinking = blinkProg > 0 && expr !== 'happy';
    ctx.strokeStyle = '#2c1b12';
    ctx.fillStyle = '#2c1b12';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';

    if (expr === 'happy') {
      ctx.beginPath();
      ctx.arc(-8, 1, 4, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(8, 1, 4, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    } else if (blinking) {
      ctx.beginPath();
      ctx.moveTo(-11, 1); ctx.lineTo(-5, 1);
      ctx.moveTo(5, 1); ctx.lineTo(11, 1);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(-8, 0.5, 3.1, 0, Math.PI * 2);
      ctx.arc(8, 0.5, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-7, -0.6, 1.1, 0, Math.PI * 2);
      ctx.arc(9, -0.6, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mouth & brows by mood
    ctx.strokeStyle = '#5a2d1b';
    ctx.lineWidth = 2;
    if (expr === 'happy') {
      ctx.fillStyle = '#d96966';
      ctx.beginPath();
      ctx.arc(0, 7.5, 6.2, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (expr === 'excited') {
      ctx.fillStyle = '#d96966';
      ctx.beginPath();
      ctx.ellipse(0, 9.5, 4.5, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (expr === 'sad') {
      ctx.beginPath();
      ctx.arc(0, 14, 5, Math.PI * 1.2, Math.PI * 1.8);
      ctx.stroke();
      ctx.strokeStyle = '#3b2416';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-12, -5.5); ctx.lineTo(-6, -4);
      ctx.moveTo(12, -5.5); ctx.lineTo(6, -4);
      ctx.stroke();
      // Little sweat drop
      drawDrop(ctx, 21, -8, 3.5);
    } else if (expr === 'think') {
      ctx.beginPath();
      ctx.moveTo(-5, 9.5); ctx.lineTo(5, 8);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, 6.5, 5.2, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
    }

    // Happy star badge next to Corbin
    if (expr === 'happy') {
      ctx.save();
      ctx.translate(27, -18);
      const sp = reducedMotion ? 1 : 0.88 + Math.sin(t * 5) * 0.15;
      ctx.scale(sp, sp);
      ctx.fillStyle = '#ffd140';
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * i) / 4;
        const r = i % 2 === 0 ? 8 : 3.2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
    ctx.restore();
  }

  function drawTray(ctx, tray, pot) {
    const s = STEPS[state.step];
    ctx.save();
    // Wooden planter card
    const tg = ctx.createLinearGradient(tray.x, tray.y, tray.x, tray.y + tray.h);
    tg.addColorStop(0, '#fffaf0');
    tg.addColorStop(1, '#f0e7d6');
    ctx.fillStyle = tg;
    rr(ctx, tray.x, tray.y, tray.w, tray.h, 14);
    ctx.fill();
    ctx.strokeStyle = '#d4c8b2';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Soft dashed spot when plant has moved into a habitat
    if (state.placed || drag) {
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = '#b9b09c';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(pot.x, pot.y + 8 * pot.scale, 28 * pot.scale, 10 * pot.scale, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Label tag on tray
    const tagText = state.phase === 'guess' ? `${s.plantName}（先猜一猜）` : s.plantName;
    ctx.font = `700 15px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#5e7376';
    ctx.fillText('種子盆', tray.x + 12, tray.y + 9);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#1f3436';
    ctx.fillText(tagText, tray.x + tray.w - 12, tray.y + 9);

    // Subtle floating arrow hint during 'try' phase when plant still in tray
    if (state.phase === 'try' && !state.placed && !drag && !fly) {
      const bob = Math.sin(t * 3.4) * (reducedMotion ? 0 : 4);
      const ax = pot.x;
      const ay = tray.y - 6 + bob;
      ctx.save();
      ctx.strokeStyle = '#1f555c';
      ctx.fillStyle = '#1f555c';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ax, ay + 12);
      ctx.lineTo(ax, ay - 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ax - 7, ay + 5);
      ctx.lineTo(ax, ay - 4);
      ctx.lineTo(ax + 7, ay + 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }

  function draw() {
    if (!layout) return;
    const ctx = c2d;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Warm mint-cream backdrop
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, '#eaf4f2');
    bg.addColorStop(1, '#dcebe8');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Draw all 3 habitat cards
    HAB_ORDER.forEach((id) => {
      const h = layout.habs[id];
      ctx.save();
      // Card shadow
      ctx.shadowColor = 'rgba(31,52,54,0.12)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 3;
      rr(ctx, h.x, h.y, h.w, h.h, 14);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();

      // Clipped scene
      ctx.save();
      rr(ctx, h.x, h.y, h.w, h.h, 14);
      ctx.clip();
      if (id === 'rainforest') drawRainforest(ctx, h);
      else if (id === 'desert') drawDesert(ctx, h);
      else drawGrassland(ctx, h);
      drawHabitatHeader(ctx, h);
      ctx.restore();

      // Crisp border + active/hover highlight
      const isPlacedHere = state.placed === id && !drag;
      const isHovered = hoverHab === id && state.phase !== 'guess';
      ctx.save();
      rr(ctx, h.x, h.y, h.w, h.h, 14);
      if (isHovered) {
        ctx.strokeStyle = '#f2a28a';
        ctx.lineWidth = 4;
      } else if (isPlacedHere) {
        ctx.strokeStyle = state.health === 'great' ? '#2c8a56' : '#d6785c';
        ctx.lineWidth = 3.5;
      } else {
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.lineWidth = 2.5;
      }
      ctx.stroke();
      ctx.restore();
    });

    // Bottom row: Seed tray + Corbin
    drawTray(ctx, layout.tray, layout.pot);
    drawCorbin(ctx, layout.corbin.x, layout.corbin.y, layout.corbin.h);

    // Draw the active plant (above tray & habitats!)
    const stepData = STEPS[state.step];
    const anchor = getPlantAnchor();
    let mood = 'neutral';
    if (!drag && !fly && state.placed) mood = state.health;
    drawPlant(ctx, stepData.plant, anchor.x, anchor.y, anchor.scale, mood, anchor.inPot);

    // Sparkles on correct placement
    particles.forEach((p) => {
      const a = 1 - p.life / p.maxLife;
      ctx.save();
      ctx.globalAlpha = Math.max(0, a);
      ctx.translate(p.x, p.y);
      ctx.fillStyle = p.col;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const ang = (Math.PI * i) / 4;
        const r = i % 2 === 0 ? p.r : p.r * 0.4;
        if (i === 0) ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
        else ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });

    // Subtle poster sparkle ring around blooming cactus
    if (isPoster && state.health === 'great' && state.placed) {
      const dest = layout.habs[state.placed];
      [[ -34, -52, 7, '#ffd859'], [36, -60, 6, '#ff9db8'], [-20, -82, 5, '#ffffff'], [22, -84, 6, '#ffd859']].forEach(([ox, oy, r, col]) => {
        ctx.save();
        ctx.translate(dest.plantX + ox * dest.plantScale, dest.plantY + oy * dest.plantScale);
        ctx.fillStyle = col;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const ang = (Math.PI * i) / 4;
          const rr2 = i % 2 === 0 ? r : r * 0.35;
          if (i === 0) ctx.moveTo(Math.cos(ang) * rr2, Math.sin(ang) * rr2);
          else ctx.lineTo(Math.cos(ang) * rr2, Math.sin(ang) * rr2);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
    }

    ctx.restore();
  }

  function update(dt) {
    t += dt;
    if (effectT < 2) effectT += dt;

    // Gentle blinking cycle
    if (t >= blinkAt) {
      blinkProg = 0.14;
      blinkAt = t + 3.4 + Math.random() * 1.6;
    } else if (blinkProg > 0) {
      blinkProg = Math.max(0, blinkProg - dt);
    }

    // Rain & drifting clouds
    const rainSpd = reducedMotion ? 0.25 : 0.72;
    rainDrops.forEach((d) => {
      d.v += dt * d.spd * rainSpd;
      if (d.v > 1) {
        d.v -= 1;
        d.u = (d.u + 0.19) % 1;
      }
    });
    clouds.forEach((c) => {
      c.u += dt * c.spd * (reducedMotion ? 0.4 : 1);
      if (c.u > 1.15) c.u = -0.15;
    });

    if (fly) {
      fly.p += dt * 3.4;
      if (fly.p >= 1) {
        fly = null;
        effectT = 0;
      }
    }

    if (butterflies.active && butterflies.p < 1) {
      butterflies.p = Math.min(1, butterflies.p + dt * 0.9);
    }

    if (particles.length) {
      particles.forEach((p) => {
        p.life += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 65 * dt;
      });
      particles = particles.filter((p) => p.life < p.maxLife);
    }
  }

  // Pointer helpers
  function canvasPoint(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function hitHabitat(x, y) {
    for (const id of HAB_ORDER) {
      const h = layout.habs[id];
      if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return id;
    }
    return null;
  }

  function hitPlant(x, y) {
    const a = getPlantAnchor();
    const dx = x - a.x;
    const dy = y - (a.y - 26 * a.scale);
    return Math.hypot(dx, dy) <= 58 * Math.max(0.75, a.scale);
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (state.phase === 'guess' || !layout) return;
    ensureAudio();
    const pt = canvasPoint(e);
    const onPlant = hitPlant(pt.x, pt.y);
    const onHab = hitHabitat(pt.x, pt.y);

    if (onPlant) {
      fly = null;
      drag = {
        id: e.pointerId,
        x: pt.x,
        y: pt.y + 18,
        startX: pt.x,
        startY: pt.y,
        moved: false,
        fromHab: state.placed
      };
      hoverHab = onHab;
      try { canvas.setPointerCapture(e.pointerId); } catch {}
      canvas.classList.add('is-dragging');
      draw();
    } else if (onHab) {
      // Allow single tap on a habitat card for easy tablet/phone play
      applyPlacement(onHab, true, true);
    }
  }, sigOpt);

  canvas.addEventListener('pointermove', (e) => {
    if (!layout) return;
    const pt = canvasPoint(e);
    if (drag && e.pointerId === drag.id) {
      if (Math.hypot(pt.x - drag.startX, pt.y - drag.startY) > 6) drag.moved = true;
      drag.x = pt.x;
      drag.y = pt.y + 18;
      hoverHab = hitHabitat(pt.x, pt.y);
      draw();
    } else if (state.phase !== 'guess') {
      const h = hitHabitat(pt.x, pt.y);
      if (h !== hoverHab) {
        hoverHab = h;
        draw();
      }
    }
  }, sigOpt);

  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const pt = canvasPoint(e);
    const dropHab = hitHabitat(pt.x, pt.y);
    const wasMoved = drag.moved;
    const prevHab = drag.fromHab;
    drag = null;
    hoverHab = null;
    canvas.classList.remove('is-dragging');
    try { canvas.releasePointerCapture(e.pointerId); } catch {}

    if (dropHab && (wasMoved || dropHab !== prevHab)) {
      applyPlacement(dropHab, false, true);
    } else if (wasMoved && pt.y > layout.tray.y - 8) {
      applyPlacement(null, false, false);
    } else {
      draw();
    }
  }

  canvas.addEventListener('pointerup', endDrag, sigOpt);
  canvas.addEventListener('pointercancel', endDrag, sigOpt);

  // Wire UI buttons
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      ensureAudio();
      const targetStep = Number(btn.dataset.step);
      if (targetStep !== state.step) setStep(targetStep, { sound: true });
    }, sigOpt);
  });

  prevBtn.addEventListener('click', () => {
    ensureAudio();
    if (state.step > 1) setStep(state.step - 1, { sound: true });
  }, sigOpt);

  nextBtn.addEventListener('click', () => {
    ensureAudio();
    if (state.step < 3) setStep(state.step + 1, { sound: true });
  }, sigOpt);

  demoBtn.addEventListener('click', () => {
    ensureAudio();
    runDemo();
  }, sigOpt);

  retryBtn.addEventListener('click', () => {
    ensureAudio();
    retryStep();
  }, sigOpt);

  muteBtn.addEventListener('click', () => {
    muted = !muted;
    if (typeof ctx.audio?.setMuted === 'function') ctx.audio.setMuted(muted);
    else if (typeof ctx.audio?.toggle === 'function') ctx.audio.toggle();
    syncMuteUI();
    if (!muted) playTone('click');
  }, sigOpt);

  // Keyboard: Space = demo, 1-3 = select habitat
  lab.addEventListener('keydown', (e) => {
    const tag = e.target?.tagName;
    if (e.code === 'Space' && tag !== 'BUTTON') {
      if (state.phase !== 'guess') {
        e.preventDefault();
        ensureAudio();
        runDemo();
      }
    } else if (e.key === '1' || e.key === '2' || e.key === '3') {
      if (state.phase !== 'guess') {
        e.preventDefault();
        ensureAudio();
        const habId = HAB_ORDER[Number(e.key) - 1];
        applyPlacement(habId, true, true);
      }
    }
  }, sigOpt);

  // ResizeObserver for container-aware responsiveness
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => resize()) : null;
  if (ro) ro.observe(lab);

  // Initial poster vs interactive setup
  if (isPoster) {
    state.step = 1;
    state.guess = 'desert';
    state.placed = 'desert';
    state.health = 'great';
    state.phase = 'result';
    effectT = 1;
    t = 1.4;
  }

  renderUI();
  resize();

  // Animation loop strictly via ctx.onTick
  let prevTickTs = null;
  if (typeof ctx.onTick === 'function') {
    ctx.onTick((arg) => {
      if (isPoster) return;
      let dt = 0.016;
      if (typeof arg === 'number' && Number.isFinite(arg)) {
        if (arg >= 0 && arg <= 0.5) dt = arg;
        else if (arg > 0.5 && arg < 100) dt = arg / 1000;
        else {
          dt = prevTickTs === null ? 0.016 : (arg - prevTickTs) / 1000;
          prevTickTs = arg;
        }
      }
      dt = clamp(dt, 0.001, 0.05);
      update(dt);
      draw();
    });
  }

  // Test hook
  const api = {
    setStep(n) { setStep(n, { sound: false }); },
    setParam(key, value) {
      if (key === 'step') setStep(value, { sound: false });
      else if (key === 'guess') {
        if (value === null || HABITATS[value]) {
          state.guess = value;
          if (value && state.phase === 'guess') state.phase = 'try';
          renderUI();
          draw();
        }
      } else if (key === 'placed' || key === 'habitat') {
        applyPlacement(value || null, false, false);
      } else if (key === 'phase' && ['guess', 'try', 'result'].includes(value)) {
        state.phase = value;
        renderUI();
        draw();
      } else if (key === 'muted') {
        muted = Boolean(value);
        syncMuteUI();
      }
    },
    run() {
      applyPlacement(STEPS[state.step].target, false, false);
    },
    state() {
      return {
        step: state.step,
        phase: state.phase,
        guess: state.guess,
        placed: state.placed,
        health: state.health
      };
    }
  };
  (window.__labs ||= {})['A1_plant_habitats'] = api;

  function reset() {
    setStep(1, { sound: false });
  }

  function destroy() {
    if (ro) ro.disconnect();
    if (window.__labs && window.__labs['A1_plant_habitats'] === api) {
      delete window.__labs['A1_plant_habitats'];
    }
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
  }

  if (ctx.signal) {
    ctx.signal.addEventListener('abort', destroy, { once: true });
  }

  return { reset, destroy };
}
