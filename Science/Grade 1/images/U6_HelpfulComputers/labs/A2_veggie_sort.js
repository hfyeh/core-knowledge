export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:10px;overflow:hidden;line-height:1.45}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab-top{display:flex;align-items:center;gap:8px;width:100%}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{width:100%;border-radius:var(--radius);border:1px solid var(--border);overflow:hidden;background:#f6f1e4}.lab-canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer}.lab-canvas:focus-visible{outline:3px solid var(--primary);outline-offset:-3px}.lab-panel{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:10px;width:100%;align-items:stretch}.lab.is-narrow .lab-panel{grid-template-columns:minmax(0,1fr)}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-ctrl{justify-content:space-between}.lab-prompt{margin:0;font-size:16px;font-weight:700;color:var(--text)}.lab-sub{margin:0;font-size:15px;color:var(--muted)}.lab-quote{margin:0;padding:8px 10px;border-radius:10px;background:var(--primary-soft);border-left:4px solid var(--primary);font-size:15px;color:var(--text)}.lab-choices{display:flex;flex-direction:column;gap:8px;width:100%}.lab .ck-ui-choice{width:100%;min-height:46px;display:flex;align-items:center;justify-content:flex-start;gap:8px}.lab-ops-area{display:flex;flex-direction:column;gap:8px;width:100%}.lab-ops{display:flex;flex-wrap:wrap;gap:8px;width:100%}.lab .ck-ui-op{flex:1 1 92px;min-height:46px;display:inline-flex;align-items:center;justify-content:center}.lab-sec{display:flex;width:100%}.lab .ck-ui-sec{width:100%;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab .ck-ui-nav{display:flex;gap:8px;width:100%;margin-top:auto}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-width:0;min-height:46px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.lab.is-narrow{padding:8px;gap:8px}.lab.is-narrow .lab-msg,.lab.is-narrow .lab-ctrl{padding:10px}.lab.is-narrow .lab-prompt{font-size:15px}";
export const html = "<div class=\"lab\" data-lab=\"A2_veggie_sort\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 拖放</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 走路</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 分類</button></div><button type=\"button\" class=\"ck-ui-icon\" data-role=\"mute\" aria-label=\"切換靜音\" aria-pressed=\"false\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" tabindex=\"0\" aria-label=\"遊戲花園互動螢幕\"></canvas></div><div class=\"lab-panel\"><div class=\"lab-msg\" data-role=\"msg\" aria-live=\"polite\"><p class=\"lab-prompt\" data-role=\"prompt\"></p><p class=\"lab-sub\" data-role=\"sub\" hidden></p><div class=\"lab-choices\" data-role=\"choices\"></div><p class=\"lab-quote\" data-role=\"quote\" hidden></p></div><div class=\"lab-ctrl\" data-role=\"ctrl\"><div class=\"lab-ops-area\" data-role=\"ops-area\" hidden><div class=\"lab-ops\" data-role=\"ops\"></div><div class=\"lab-sec\" data-role=\"sec\"><button type=\"button\" class=\"ck-ui-sec\" data-role=\"retry\">再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const LAB_ID = 'A2_veggie_sort';
  const FONT = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
  const TIMER_SECONDS = 60;
  const TYPES = ['carrot', 'beet', 'pea', 'bean'];
  const GRID_COLS = 7;
  const GRID_ROWS = 4;
  const BEET_POS = { x: 5, y: 2 };
  const signal = ctx?.signal;
  const isPoster = ctx?.shot === 'poster';

  const STEPS = {
    1: {
      question: '要把胡蘿蔔搬進籃子，滑鼠要怎麼做？',
      choices: [
        { id: 'drag', label: '✊ 按住、移動、再放開', ok: true },
        { id: 'click', label: '👆 只點一下', ok: false },
        { id: 'enter', label: '⌨️ 按 Enter 鍵', ok: false }
      ],
      act1: '按住胡蘿蔔，拖進籃子裡再放開。',
      act2: '也可以按「示範」看看。',
      okHead: '猜對了！按住、移動、放開，就拖進去了！',
      noHead: '其實要按住、移動、放開，才能拖進去！',
      found: '這叫做拖放。',
      quote: '課本說：要把物件放下，她只要放開滑鼠按鈕。'
    },
    2: {
      question: '怎樣讓虛擬替身往右走？',
      choices: [
        { id: 'arrow', label: '➡️ 按向右的方向鍵', ok: true },
        { id: 'sky', label: '🖱️ 拖曳天空', ok: false },
        { id: 'shout', label: '🔊 大聲叫它', ok: false }
      ],
      act1: '按方向鍵，讓虛擬替身走到甜菜根旁。',
      act2: '也可以點螢幕裡的大箭頭。',
      okHead: '猜對了！方向鍵讓虛擬替身走過去了！',
      noHead: '要用方向鍵，虛擬替身才會走過去！',
      found: '上下左右，按哪個就往哪走。',
      quote: '課本說：她用鍵盤上的方向鍵來移動。'
    },
    3: {
      question: '分對一個蔬菜，分數會怎樣？',
      choices: [
        { id: 'plus', label: '⭐ 多一顆星星', ok: true },
        { id: 'minus', label: '⭐ 少一顆星星', ok: false },
        { id: 'same', label: '🤷 不會變', ok: false }
      ],
      act1: '按「開始」，把蔬菜拖進一樣的籃子或碗。',
      act2: '時間到，遊戲就結束了。',
      run1: '快把蔬菜放進一樣的籃子或碗！',
      run2: '用拖放，也可以用 Tab 和 Enter 鍵。',
      okHead: '猜對了！分對一個，就多一顆星星！',
      noHead: '其實分對一個，會多一顆星星喔！',
      foundTime: '時間到，遊戲就結束了。',
      foundAll: '全部分完，遊戲結束囉！',
      quote: '課本說：漢娜依照她分類的物品獲得分數。'
    }
  };

  const labEl = root.querySelector('.lab');
  const stageEl = root.querySelector('[data-role="stage"]');
  const canvas = root.querySelector('[data-role="canvas"]');
  const g = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-role="mute"]');
  const promptEl = root.querySelector('[data-role="prompt"]');
  const subEl = root.querySelector('[data-role="sub"]');
  const choicesEl = root.querySelector('[data-role="choices"]');
  const quoteEl = root.querySelector('[data-role="quote"]');
  const opsAreaEl = root.querySelector('[data-role="ops-area"]');
  const opsEl = root.querySelector('[data-role="ops"]');
  const retryBtn = root.querySelector('[data-role="retry"]');
  const prevBtn = root.querySelector('[data-role="prev"]');
  const nextBtn = root.querySelector('[data-role="next"]');

  const mql = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let reducedMotion = !!mql?.matches;
  if (mql?.addEventListener && signal) {
    mql.addEventListener('change', (e) => { reducedMotion = !!e.matches; }, { signal });
  }

  // Audio synthesis helper compatible with optional ctx.audio
  let audioCtx = null;
  let localMuted = false;
  function isMuted() {
    if (ctx?.audio && typeof ctx.audio.isMuted === 'function') return !!ctx.audio.isMuted();
    if (ctx?.audio && typeof ctx.audio.muted === 'boolean') return ctx.audio.muted;
    return localMuted;
  }
  function updateMuteBtn() {
    const m = isMuted();
    muteBtn.textContent = m ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', m ? 'true' : 'false');
  }
  function toggleMute() {
    if (ctx?.audio?.toggleMute) ctx.audio.toggleMute();
    else if (ctx?.audio?.toggle) ctx.audio.toggle();
    else if (ctx?.audio?.setMuted) ctx.audio.setMuted(!isMuted());
    else localMuted = !localMuted;
    updateMuteBtn();
    if (!isMuted()) playSound('click');
  }
  function getAudioCtx() {
    if (ctx?.audio?.ctx) return ctx.audio.ctx;
    if (ctx?.audio?.context) return ctx.audio.context;
    if (ctx?.audio?.getContext) return ctx.audio.getContext();
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtx;
  }
  function tone(ac, freq1, freq2, dur, vol, type, delay) {
    const t0 = ac.currentTime + (delay || 0);
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq1, t0);
    if (freq2 !== freq1) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq2), t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }
  function playSound(kind) {
    if (isMuted() || isPoster) return;
    try {
      const ac = getAudioCtx();
      if (!ac) return;
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      if (kind === 'click') tone(ac, 640, 260, 0.05, 0.08, 'triangle');
      else if (kind === 'pickup') tone(ac, 360, 500, 0.07, 0.09, 'sine');
      else if (kind === 'pop') tone(ac, 260, 620, 0.12, 0.14, 'sine');
      else if (kind === 'step') tone(ac, 210, 125, 0.06, 0.08, 'sine');
      else if (kind === 'reject') tone(ac, 230, 150, 0.15, 0.1, 'triangle');
      else if (kind === 'save') {
        tone(ac, 880, 880, 0.25, 0.09, 'sine', 0);
        tone(ac, 1318, 1318, 0.34, 0.07, 'sine', 0.06);
      } else if (kind === 'chime') {
        tone(ac, 523, 523, 0.18, 0.08, 'sine', 0);
        tone(ac, 659, 659, 0.18, 0.08, 'sine', 0.08);
        tone(ac, 784, 784, 0.28, 0.09, 'sine', 0.16);
      } else if (kind === 'finish') {
        tone(ac, 523, 523, 0.16, 0.08, 'sine', 0);
        tone(ac, 659, 659, 0.16, 0.08, 'sine', 0.09);
        tone(ac, 784, 784, 0.16, 0.08, 'sine', 0.18);
        tone(ac, 1046, 1046, 0.38, 0.1, 'sine', 0.27);
      }
    } catch (_) {
      // Ignore audio errors on restricted devices
    }
  }

  // Geometry cache computed from container width
  let cw = 640;
  let ch = 400;
  let dpr = 1;
  let isNarrow = false;
  let layout = {};

  // Simulation state
  let step = 1;
  let phase = 'guess'; // 'guess' | 'act' | 'result'
  let guesses = { 1: null, 2: null, 3: null };
  let time = 0;
  let hannahHappy = 0;
  let toast = { text: '', t: 0 };
  let sparkles = [];
  let floaters = [];

  // Step 1 state
  let carrotIn = false;
  let s1Dragging = false;
  let s1Pos = { x: 0.26, y: 0.56 }; // normalized inside monitor garden
  let s1Home = { x: 0.26, y: 0.56 };
  let s1Basket = { x: 0.74, y: 0.58 };
  let s1DragOff = { x: 0, y: 0 };
  let s1Hint = ''; // '' | 'hold' | 'move' | 'release'
  let s1Returning = false;
  let s1Demo = null; // { t, startX, startY }
  let s1Cursor = { x: 0, y: 0, show: false, down: false };
  let s1PressOrigin = { x: 0, y: 0 };

  // Step 2 state
  let avatar = { x: 1, y: 2 };
  let avVis = { x: 1, y: 2 };
  let avFrom = { x: 1, y: 2 };
  let avWalkT = 1;
  let avFacing = 1; // 1 right, -1 left
  let beetPicked = false;
  let s2KeyFlash = { up: 0, down: 0, left: 0, right: 0 };
  let s2DemoTimer = 0;
  let s2DemoActive = false;

  // Step 3 state
  let veggies = [];
  let timerRemaining = TIMER_SECONDS;
  let running = false;
  let score = 0;
  let placed = 0;
  let saved = false;
  let endReason = ''; // '' | 'time' | 'all'
  let s3DragId = null;
  let s3DragOff = { x: 0, y: 0 };
  let s3FocusId = null;
  let s3HeldId = null;
  let s3SelCont = 0;
  let s3Demo = null; // { active, count, targetId, phase, t, sx, sy, ex, ey }
  let s3Cursor = { x: 0, y: 0, show: false, down: false };

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }
  function easeInOut(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function makeVeggies(deterministic) {
    const list = [];
    TYPES.forEach((type) => {
      for (let i = 0; i < 3; i++) list.push({ type });
    });
    if (!deterministic) {
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = list[i];
        list[i] = list[j];
        list[j] = tmp;
      }
    } else {
      // Balanced showcase ordering for poster shot
      const order = ['carrot', 'pea', 'beet', 'bean', 'pea', 'bean', 'carrot', 'beet', 'bean', 'carrot', 'beet', 'pea'];
      for (let i = 0; i < 12; i++) list[i].type = order[i];
    }
    const cols = 4;
    const rows = 3;
    return list.map((item, idx) => {
      const c = idx % cols;
      const r = Math.floor(idx / cols);
      const jx = deterministic ? (r % 2 === 0 ? 0.015 : -0.015) : (Math.random() - 0.5) * 0.04;
      const jy = deterministic ? (c % 2 === 0 ? -0.02 : 0.02) : (Math.random() - 0.5) * 0.05;
      const hx = clamp((c + 0.5) / cols + jx, 0.11, 0.89);
      const hy = clamp((r + 0.5) / rows + jy, 0.17, 0.83);
      return {
        id: idx,
        type: item.type,
        hx,
        hy,
        nx: hx,
        ny: hy,
        placed: false,
        slotIdx: 0,
        returning: false,
        shakeT: 0,
        rot: deterministic ? ((idx % 3) - 1) * 0.14 : (Math.random() - 0.5) * 0.36
      };
    });
  }

  function showToast(text) {
    toast = { text, t: 1.5 };
  }

  function spawnSparkles(x, y, count) {
    if (reducedMotion || isPoster) return;
    const colors = ['#ffda59', '#fff6d1', '#f2a28a', '#ffffff'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = 40 + Math.random() * 68;
      sparkles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 16,
        r: 4 + Math.random() * 3.5,
        life: 0.55 + Math.random() * 0.25,
        maxLife: 0.7,
        color: colors[i % colors.length]
      });
    }
  }

  function spawnFloater(x, y, text) {
    if (isPoster) return;
    floaters.push({ x, y, text, life: 0.9, maxLife: 0.9 });
  }

  function computeLayout() {
    isNarrow = cw < 560;
    labEl.classList.toggle('is-narrow', isNarrow);
    const deskTop = isNarrow ? ch - 22 : Math.round(ch * 0.84);
    let monW, monH, monX, monY;
    if (isNarrow) {
      monW = cw - 16;
      monH = Math.max(196, deskTop - 16);
      monX = 8;
      monY = 8;
    } else {
      monW = Math.round(cw * 0.72);
      monH = Math.round(ch * 0.79);
      monX = Math.round((cw - monW) / 2);
      monY = Math.round(ch * 0.04);
    }
    const bez = isNarrow ? 9 : 11;
    const chin = isNarrow ? 14 : 18;
    const scr = {
      x: monX + bez,
      y: monY + bez,
      w: monW - bez * 2,
      h: monH - bez - chin
    };
    const skyH = Math.round(scr.h * (isNarrow ? 0.22 : 0.24));
    const s1StripH = isNarrow ? 34 : 38;
    const s1Garden = { x: scr.x, y: scr.y + skyH, w: scr.w, h: scr.h - skyH - s1StripH - 4 };

    const s2CtrlH = isNarrow ? 50 : 54;
    const s2Garden = { x: scr.x + 12, y: scr.y + skyH + 6, w: scr.w - 24, h: scr.h - skyH - s2CtrlH - 14 };
    const s2BtnGap = isNarrow ? 10 : 14;
    const s2BtnW = Math.min(72, Math.floor((scr.w - 28 - s2BtnGap * 3) / 4));
    const s2BtnH = isNarrow ? 44 : 46;
    const s2BtnsY = scr.y + scr.h - s2BtnH - 5;
    const s2TotalW = s2BtnW * 4 + s2BtnGap * 3;
    const s2StartX = scr.x + Math.round((scr.w - s2TotalW) / 2);
    const arrowDirs = ['up', 'down', 'left', 'right'];
    const s2Buttons = arrowDirs.map((dir, idx) => ({
      dir,
      x: s2StartX + idx * (s2BtnW + s2BtnGap),
      y: s2BtnsY,
      w: s2BtnW,
      h: s2BtnH
    }));

    const s3ContH = isNarrow ? 60 : 74;
    const s3HudH = Math.max(skyH, isNarrow ? 46 : 52);
    const s3Bed = {
      x: scr.x + 8,
      y: scr.y + s3HudH + 4,
      w: scr.w - 16,
      h: scr.h - s3HudH - s3ContH - 14
    };
    const contGap = isNarrow ? 6 : 12;
    const contW = (scr.w - 16 - contGap * 3) / 4;
    const contY = scr.y + scr.h - s3ContH - 4;
    const containers = TYPES.map((type, idx) => ({
      type,
      idx,
      x: scr.x + 8 + idx * (contW + contGap),
      y: contY,
      w: contW,
      h: s3ContH
    }));

    layout = {
      deskTop,
      mon: { x: monX, y: monY, w: monW, h: monH },
      scr,
      skyH,
      s1StripH,
      s1Garden,
      s2Garden,
      s2Buttons,
      s3HudH,
      s3Bed,
      containers
    };
  }

  function resize() {
    const rect = stageEl.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width || root.clientWidth || 640));
    const ratio = w < 560 ? 1.1 : 1.6;
    const h = Math.round(clamp(w / ratio, 240, 480));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cw = w;
    ch = h;
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    canvas.style.width = cw + 'px';
    canvas.style.height = ch + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeLayout();
    render();
  }

  function s1ScreenPt(pt) {
    const b = layout.s1Garden;
    return { x: b.x + pt.x * b.w, y: b.y + pt.y * b.h };
  }
  function s1NormPt(x, y) {
    const b = layout.s1Garden;
    return { x: clamp((x - b.x) / b.w, 0.08, 0.92), y: clamp((y - b.y) / b.h, 0.12, 0.92) };
  }
  function s2TilePt(tx, ty) {
    const b = layout.s2Garden;
    return {
      x: b.x + ((tx + 0.5) / GRID_COLS) * b.w,
      y: b.y + ((ty + 0.55) / GRID_ROWS) * b.h
    };
  }
  function s3BedPt(nx, ny) {
    const b = layout.s3Bed;
    return { x: b.x + nx * b.w, y: b.y + ny * b.h };
  }
  function s3NormPt(x, y) {
    const b = layout.s3Bed;
    return { x: clamp((x - b.x) / b.w, 0.06, 0.94), y: clamp((y - b.y) / b.h, 0.08, 0.96) };
  }

  function isPointInRect(px, py, r, pad) {
    const p = pad || 0;
    return px >= r.x - p && px <= r.x + r.w + p && py >= r.y - p && py <= r.y + r.h + p;
  }

  function getContainerCount(type) {
    let n = 0;
    for (let i = 0; i < veggies.length; i++) {
      if (veggies[i].placed && veggies[i].type === type) n++;
    }
    return n;
  }

  function resetCurrentStep(toPhase) {
    const targetPhase = toPhase || 'guess';
    phase = targetPhase;
    sparkles = [];
    floaters = [];
    toast = { text: '', t: 0 };
    if (step === 1) {
      carrotIn = false;
      s1Dragging = false;
      s1Returning = false;
      s1Pos = { x: s1Home.x, y: s1Home.y };
      s1Hint = '';
      s1Demo = null;
      s1Cursor.show = false;
    } else if (step === 2) {
      avatar = { x: 1, y: 2 };
      avVis = { x: 1, y: 2 };
      avFrom = { x: 1, y: 2 };
      avWalkT = 1;
      avFacing = 1;
      beetPicked = false;
      s2DemoActive = false;
      s2DemoTimer = 0;
      s2KeyFlash = { up: 0, down: 0, left: 0, right: 0 };
    } else if (step === 3) {
      veggies = makeVeggies(false);
      timerRemaining = TIMER_SECONDS;
      running = false;
      score = 0;
      placed = 0;
      saved = false;
      endReason = '';
      s3DragId = null;
      s3HeldId = null;
      s3FocusId = null;
      s3SelCont = 0;
      s3Demo = null;
      s3Cursor.show = false;
    }
    renderUI();
  }

  function goToStep(n, preserveGuessPhase) {
    const target = clamp(Math.round(Number(n) || 1), 1, 3);
    step = target;
    resetCurrentStep(preserveGuessPhase ? 'act' : 'guess');
  }

  function startStep3() {
    if (step !== 3 || phase === 'guess') return;
    if (phase === 'result') {
      resetCurrentStep('act');
    }
    if (running) return;
    running = true;
    timerRemaining = TIMER_SECONDS;
    saved = false;
    endReason = '';
    playSound('click');
    renderUI();
    canvas.focus({ preventScroll: true });
  }

  function endStep3(reason) {
    if (endReason) return;
    running = false;
    s3DragId = null;
    s3HeldId = null;
    s3Demo = null;
    s3Cursor.show = false;
    endReason = reason;
    phase = 'result';
    hannahHappy = 2.0;
    playSound('finish');
    const scr = layout.scr;
    if (scr) spawnSparkles(scr.x + scr.w / 2, scr.y + scr.h / 2, 14);
    renderUI();
  }

  function saveScore() {
    if (step !== 3 || phase !== 'result' || saved) return;
    saved = true;
    playSound('save');
    hannahHappy = 1.4;
    renderUI();
  }

  function placeVeggieInContainer(veg, cont) {
    const slotIdx = getContainerCount(cont.type);
    veg.placed = true;
    veg.slotIdx = slotIdx;
    veg.returning = false;
    score++;
    placed++;
    hannahHappy = 1.0;
    playSound('pop');
    const cx = cont.x + cont.w / 2;
    const cy = cont.y + cont.h * 0.25;
    spawnSparkles(cx, cy, 8);
    spawnFloater(cx, cy - 10, '+⭐');
    if (placed >= 12) {
      endStep3('all');
    } else if (s3FocusId === veg.id) {
      const next = veggies.find((v) => !v.placed);
      s3FocusId = next ? next.id : null;
    }
    renderUI();
  }

  function rejectVeggie(veg) {
    veg.returning = true;
    veg.shakeT = reducedMotion ? 0 : 0.36;
    playSound('reject');
  }

  function moveAvatar(dir) {
    if (step !== 2 || phase === 'guess') return;
    if (avWalkT < 0.72) return;
    let dx = 0, dy = 0;
    if (dir === 'left') { dx = -1; avFacing = -1; }
    else if (dir === 'right') { dx = 1; avFacing = 1; }
    else if (dir === 'up') dy = -1;
    else if (dir === 'down') dy = 1;
    s2KeyFlash[dir] = 0.28;
    const nx = clamp(avatar.x + dx, 0, GRID_COLS - 1);
    const ny = clamp(avatar.y + dy, 0, GRID_ROWS - 1);
    if (nx === avatar.x && ny === avatar.y) {
      playSound('reject');
      return;
    }
    avFrom = { x: avVis.x, y: avVis.y };
    avatar = { x: nx, y: ny };
    avWalkT = 0;
    playSound('step');
  }

  function triggerDemo() {
    if (phase === 'guess') return;
    if (step === 1) {
      if (carrotIn) {
        resetCurrentStep('act');
      }
      if (s1Demo) return;
      s1Dragging = false;
      s1Returning = false;
      s1Pos = { x: s1Home.x, y: s1Home.y };
      s1Hint = '';
      s1Demo = { t: 0 };
      s1Cursor.show = true;
      s1Cursor.down = false;
      playSound('click');
    } else if (step === 2) {
      if (beetPicked) {
        resetCurrentStep('act');
      }
      if (s2DemoActive) return;
      s2DemoActive = true;
      s2DemoTimer = 0.05;
      playSound('click');
    } else if (step === 3) {
      if (phase === 'result') {
        resetCurrentStep('act');
      }
      if (!running) startStep3();
      if (s3Demo?.active) return;
      const target = veggies.find((v) => !v.placed);
      if (!target) return;
      s3DragId = null;
      s3HeldId = null;
      s3Demo = {
        active: true,
        remaining: Math.min(4, veggies.filter((v) => !v.placed).length),
        targetId: target.id,
        stage: 'approach',
        t: 0,
        sx: 0, sy: 0, ex: 0, ey: 0
      };
      s3Cursor.show = true;
      s3Cursor.down = false;
    }
  }

  // UI rendering
  function renderUI() {
    tabBtns.forEach((btn) => {
      const s = Number(btn.dataset.step);
      const active = s === step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;
    updateMuteBtn();

    const cfg = STEPS[step];
    if (phase === 'guess') {
      promptEl.textContent = cfg.question;
      subEl.hidden = true;
      quoteEl.hidden = true;
      choicesEl.hidden = false;
      choicesEl.innerHTML = '';
      cfg.choices.forEach((c) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (guesses[step] === c.id ? ' is-selected' : '');
        b.textContent = c.label;
        b.addEventListener('click', () => {
          guesses[step] = c.id;
          playSound('click');
          phase = 'act';
          renderUI();
        }, { signal });
        choicesEl.appendChild(b);
      });
      opsAreaEl.hidden = true;
      opsEl.innerHTML = '';
      return;
    }

    choicesEl.hidden = true;
    opsAreaEl.hidden = false;
    opsEl.innerHTML = '';

    if (phase === 'act') {
      quoteEl.hidden = true;
      subEl.hidden = false;
      if (step === 3 && running) {
        promptEl.textContent = cfg.run1;
        subEl.textContent = cfg.run2;
      } else {
        promptEl.textContent = cfg.act1;
        subEl.textContent = cfg.act2;
      }

      if (step === 3) {
        const startBtn = document.createElement('button');
        startBtn.type = 'button';
        startBtn.className = 'ck-ui-op' + (running ? ' is-on' : '');
        startBtn.textContent = '開始';
        startBtn.disabled = running;
        startBtn.addEventListener('click', startStep3, { signal });
        opsEl.appendChild(startBtn);
      }

      const demoBtn = document.createElement('button');
      demoBtn.type = 'button';
      demoBtn.className = 'ck-ui-op';
      demoBtn.textContent = '示範';
      demoBtn.addEventListener('click', triggerDemo, { signal });
      opsEl.appendChild(demoBtn);
    } else {
      // phase === 'result'
      const picked = cfg.choices.find((c) => c.id === guesses[step]);
      const ok = !!picked?.ok;
      promptEl.textContent = ok ? cfg.okHead : cfg.noHead;
      subEl.hidden = false;
      subEl.textContent = step === 3 ? (endReason === 'all' ? cfg.foundAll : cfg.foundTime) : cfg.found;
      quoteEl.hidden = false;
      quoteEl.textContent = cfg.quote;

      if (step === 3) {
        const saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.className = 'ck-ui-op' + (saved ? ' is-on' : '');
        saveBtn.textContent = saved ? '已儲存！' : '儲存分數';
        saveBtn.disabled = saved;
        saveBtn.addEventListener('click', saveScore, { signal });
        opsEl.appendChild(saveBtn);
      } else {
        const demoBtn = document.createElement('button');
        demoBtn.type = 'button';
        demoBtn.className = 'ck-ui-op';
        demoBtn.textContent = '示範';
        demoBtn.addEventListener('click', triggerDemo, { signal });
        opsEl.appendChild(demoBtn);
      }
    }
  }

  // Event bindings
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playSound('click');
      goToStep(Number(btn.dataset.step), false);
    }, { signal });
  });
  muteBtn.addEventListener('click', toggleMute, { signal });
  prevBtn.addEventListener('click', () => {
    if (step > 1) {
      playSound('click');
      goToStep(step - 1, false);
    }
  }, { signal });
  nextBtn.addEventListener('click', () => {
    if (step < 3) {
      playSound('click');
      goToStep(step + 1, false);
    }
  }, { signal });
  retryBtn.addEventListener('click', () => {
    playSound('click');
    resetCurrentStep('act');
  }, { signal });

  function pointerCoords(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (phase === 'guess' || isPoster) return;
    const p = pointerCoords(e);
    canvas.focus({ preventScroll: true });

    if (step === 1 && !carrotIn && !s1Demo) {
      const cp = s1ScreenPt(s1Pos);
      const hitR = isNarrow ? 42 : 48;
      if (Math.hypot(p.x - cp.x, p.y - cp.y) <= hitR) {
        s1Dragging = true;
        s1Returning = false;
        s1DragOff = { x: cp.x - p.x, y: cp.y - p.y };
        s1PressOrigin = { x: p.x, y: p.y };
        s1Hint = 'hold';
        playSound('pickup');
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
    } else if (step === 2) {
      const btn = layout.s2Buttons.find((b) => isPointInRect(p.x, p.y, b, 4));
      if (btn) {
        s2DemoActive = false;
        moveAvatar(btn.dir);
      }
    } else if (step === 3 && phase === 'act' && !s3Demo?.active) {
      const hitR = isNarrow ? 26 : 32;
      let hit = null;
      let best = Infinity;
      for (let i = veggies.length - 1; i >= 0; i--) {
        const v = veggies[i];
        if (v.placed) continue;
        const vp = s3BedPt(v.nx, v.ny);
        const d = Math.hypot(p.x - vp.x, p.y - vp.y);
        if (d <= hitR && d < best) {
          best = d;
          hit = v;
        }
      }
      if (hit) {
        if (!running) {
          playSound('reject');
          showToast('先按「開始」喔！');
          return;
        }
        s3HeldId = null;
        s3DragId = hit.id;
        s3FocusId = hit.id;
        hit.returning = false;
        const vp = s3BedPt(hit.nx, hit.ny);
        s3DragOff = { x: vp.x - p.x, y: vp.y - p.y };
        playSound('pickup');
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
    }
  }, { signal });

  canvas.addEventListener('pointermove', (e) => {
    if (phase === 'guess') return;
    const p = pointerCoords(e);
    if (step === 1 && s1Dragging) {
      s1Pos = s1NormPt(p.x + s1DragOff.x, p.y + s1DragOff.y);
      if (Math.hypot(p.x - s1PressOrigin.x, p.y - s1PressOrigin.y) > 8) {
        s1Hint = 'move';
      }
    } else if (step === 3 && s3DragId !== null) {
      const v = veggies[s3DragId];
      if (v && !v.placed) {
        const np = s3NormPt(p.x + s3DragOff.x, p.y + s3DragOff.y);
        // Allow dragging past bed bottom directly into containers
        const b = layout.s3Bed;
        v.nx = clamp((p.x + s3DragOff.x - b.x) / b.w, 0.04, 0.96);
        v.ny = clamp((p.y + s3DragOff.y - b.y) / b.h, 0.06, 1.55);
        void np;
      }
    }
  }, { signal });

  function finishPointer(e) {
    if (step === 1 && s1Dragging) {
      s1Dragging = false;
      const cp = s1ScreenPt(s1Pos);
      const bp = s1ScreenPt(s1Basket);
      const dropR = isNarrow ? 56 : 68;
      if (Math.hypot(cp.x - bp.x, cp.y - bp.y) <= dropR) {
        s1Hint = 'release';
        carrotIn = true;
        s1Pos = { x: s1Basket.x, y: s1Basket.y - 0.03 };
        phase = 'result';
        hannahHappy = 1.6;
        playSound('pop');
        spawnSparkles(bp.x, bp.y - 12, 10);
        playSound('chime');
        renderUI();
      } else {
        s1Hint = '';
        s1Returning = true;
        playSound('reject');
      }
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    } else if (step === 3 && s3DragId !== null) {
      const v = veggies[s3DragId];
      s3DragId = null;
      if (v && !v.placed) {
        const vp = s3BedPt(v.nx, v.ny);
        const cont = layout.containers.find((c) => isPointInRect(vp.x, vp.y, { x: c.x, y: c.y - 22, w: c.w, h: c.h + 28 }, 4));
        if (cont) {
          if (cont.type === v.type) placeVeggieInContainer(v, cont);
          else rejectVeggie(v);
        } else {
          v.returning = true;
        }
      }
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    }
  }
  canvas.addEventListener('pointerup', finishPointer, { signal });
  canvas.addEventListener('pointercancel', finishPointer, { signal });

  // Keyboard handling
  window.addEventListener('keydown', (e) => {
    if (isPoster) return;
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
    const inLab = root.contains(t) || t === document.body || t === document.documentElement;
    if (!inLab) return;

    if (e.code === 'Space' && phase !== 'guess') {
      if (t && t.tagName === 'BUTTON' && root.contains(t)) return;
      e.preventDefault();
      triggerDemo();
      return;
    }

    if (step === 2 && phase !== 'guess') {
      const map = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
      if (map[e.key]) {
        e.preventDefault();
        s2DemoActive = false;
        moveAvatar(map[e.key]);
      }
      return;
    }

    if (step === 3 && phase === 'act') {
      if (e.key === 'Enter' && !running) {
        if (t && t.tagName === 'BUTTON' && root.contains(t)) return;
        e.preventDefault();
        startStep3();
        return;
      }
      if (running && t === canvas) {
        if (e.key === 'Tab') {
          const open = veggies.filter((v) => !v.placed);
          if (open.length > 0) {
            e.preventDefault();
            const idx = open.findIndex((v) => v.id === s3FocusId);
            const nextIdx = e.shiftKey
              ? (idx <= 0 ? open.length - 1 : idx - 1)
              : (idx + 1) % open.length;
            s3FocusId = open[nextIdx].id;
            playSound('click');
          }
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (s3HeldId === null) {
            const target = veggies.find((v) => v.id === s3FocusId && !v.placed) || veggies.find((v) => !v.placed);
            if (target) {
              s3FocusId = target.id;
              s3HeldId = target.id;
              playSound('pickup');
            }
          } else {
            const v = veggies[s3HeldId];
            const cont = layout.containers[s3SelCont];
            s3HeldId = null;
            if (v && !v.placed && cont) {
              if (cont.type === v.type) placeVeggieInContainer(v, cont);
              else rejectVeggie(v);
            }
          }
        } else if (e.key === 'Escape' && s3HeldId !== null) {
          e.preventDefault();
          s3HeldId = null;
          playSound('click');
        } else if (s3HeldId !== null && (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
          e.preventDefault();
          if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') s3SelCont = (s3SelCont + 3) % 4;
          else s3SelCont = (s3SelCont + 1) % 4;
          playSound('click');
        }
      }
    }
  }, { signal });

  // Update simulation loop
  function update(dt, rawTimerDt) {
    time += dt;
    if (hannahHappy > 0) hannahHappy = Math.max(0, hannahHappy - dt);
    if (toast.t > 0) toast.t = Math.max(0, toast.t - dt);

    // Update sparkles & floating labels
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.life -= dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 90 * dt;
      if (s.life <= 0) sparkles.splice(i, 1);
    }
    for (let i = floaters.length - 1; i >= 0; i--) {
      const f = floaters[i];
      f.life -= dt;
      f.y -= 28 * dt;
      if (f.life <= 0) floaters.splice(i, 1);
    }

    // Step 1 updates
    if (step === 1) {
      if (s1Returning && !s1Dragging) {
        s1Pos.x = lerp(s1Pos.x, s1Home.x, Math.min(1, dt * 10));
        s1Pos.y = lerp(s1Pos.y, s1Home.y, Math.min(1, dt * 10));
        if (Math.hypot(s1Pos.x - s1Home.x, s1Pos.y - s1Home.y) < 0.005) {
          s1Pos = { x: s1Home.x, y: s1Home.y };
          s1Returning = false;
        }
      }
      if (s1Demo) {
        s1Demo.t += dt;
        const hp = s1ScreenPt(s1Home);
        const bp = s1ScreenPt(s1Basket);
        if (s1Demo.t < 0.5) {
          const u = easeInOut(s1Demo.t / 0.5);
          s1Cursor.x = lerp(bp.x - 40, hp.x, u);
          s1Cursor.y = lerp(hp.y - 60, hp.y, u);
          s1Cursor.down = false;
        } else if (s1Demo.t < 0.9) {
          s1Cursor.x = hp.x;
          s1Cursor.y = hp.y;
          s1Cursor.down = true;
          s1Hint = 'hold';
          if (s1Demo.t - dt < 0.5) playSound('pickup');
        } else if (s1Demo.t < 2.0) {
          const u = easeInOut((s1Demo.t - 0.9) / 1.1);
          s1Pos.x = lerp(s1Home.x, s1Basket.x, u);
          s1Pos.y = lerp(s1Home.y, s1Basket.y - 0.06, u) - Math.sin(u * Math.PI) * 0.14;
          const cp = s1ScreenPt(s1Pos);
          s1Cursor.x = cp.x;
          s1Cursor.y = cp.y;
          s1Cursor.down = true;
          s1Hint = 'move';
        } else if (s1Demo.t < 2.4) {
          s1Hint = 'release';
          s1Cursor.down = false;
          if (!carrotIn) {
            carrotIn = true;
            s1Pos = { x: s1Basket.x, y: s1Basket.y - 0.03 };
            hannahHappy = 1.6;
            playSound('pop');
            spawnSparkles(bp.x, bp.y - 12, 10);
            playSound('chime');
          }
        } else {
          s1Demo = null;
          s1Cursor.show = false;
          phase = 'result';
          renderUI();
        }
      }
    }

    // Step 2 updates
    if (step === 2) {
      ['up', 'down', 'left', 'right'].forEach((k) => {
        if (s2KeyFlash[k] > 0) s2KeyFlash[k] = Math.max(0, s2KeyFlash[k] - dt);
      });
      if (avWalkT < 1) {
        avWalkT = Math.min(1, avWalkT + dt * 3.8);
        const u = easeOut(avWalkT);
        avVis.x = lerp(avFrom.x, avatar.x, u);
        avVis.y = lerp(avFrom.y, avatar.y, u);
        if (avWalkT >= 1 && !beetPicked) {
          const dist = Math.abs(avatar.x - BEET_POS.x) + Math.abs(avatar.y - BEET_POS.y);
          if (dist <= 1) {
            beetPicked = true;
            s2DemoActive = false;
            phase = 'result';
            hannahHappy = 1.8;
            const bp = s2TilePt(BEET_POS.x, BEET_POS.y);
            playSound('pop');
            spawnSparkles(bp.x, bp.y - 18, 12);
            playSound('chime');
            renderUI();
          }
        }
      }
      if (s2DemoActive && avWalkT >= 1) {
        s2DemoTimer -= dt;
        if (s2DemoTimer <= 0) {
          s2DemoTimer = 0.25;
          if (avatar.x < BEET_POS.x - 1) moveAvatar('right');
          else if (avatar.x > BEET_POS.x + 1) moveAvatar('left');
          else if (avatar.y < BEET_POS.y) moveAvatar('down');
          else if (avatar.y > BEET_POS.y) moveAvatar('up');
          else s2DemoActive = false;
        }
      }
    }

    // Step 3 updates
    if (step === 3) {
      if (running && !isPoster) {
        timerRemaining -= rawTimerDt;
        if (timerRemaining <= 0) {
          timerRemaining = 0;
          endStep3('time');
        }
      }
      veggies.forEach((v) => {
        if (v.shakeT > 0) v.shakeT = Math.max(0, v.shakeT - dt);
        if (v.returning && v.id !== s3DragId) {
          v.nx = lerp(v.nx, v.hx, Math.min(1, dt * 10));
          v.ny = lerp(v.ny, v.hy, Math.min(1, dt * 10));
          if (Math.hypot(v.nx - v.hx, v.ny - v.hy) < 0.008) {
            v.nx = v.hx;
            v.ny = v.hy;
            v.returning = false;
          }
        }
      });

      if (s3Demo?.active && running) {
        const veg = veggies[s3Demo.targetId];
        if (!veg || veg.placed) {
          const next = veggies.find((v) => !v.placed);
          if (!next || s3Demo.remaining <= 0) {
            s3Demo = null;
            s3Cursor.show = false;
          } else {
            s3Demo.targetId = next.id;
            s3Demo.stage = 'approach';
            s3Demo.t = 0;
          }
        } else {
          const vp = s3BedPt(veg.hx, veg.hy);
          const cont = layout.containers.find((c) => c.type === veg.type);
          const cp = { x: cont.x + cont.w / 2, y: cont.y + cont.h * 0.35 };
          s3Demo.t += dt;
          if (s3Demo.stage === 'approach') {
            const u = easeInOut(Math.min(1, s3Demo.t / 0.28));
            s3Cursor.x = lerp(cp.x, vp.x, u);
            s3Cursor.y = lerp(vp.y - 24, vp.y, u);
            s3Cursor.down = false;
            if (s3Demo.t >= 0.28) {
              s3Demo.stage = 'drag';
              s3Demo.t = 0;
              s3Cursor.down = true;
              playSound('pickup');
            }
          } else if (s3Demo.stage === 'drag') {
            const u = easeInOut(Math.min(1, s3Demo.t / 0.62));
            const px = lerp(vp.x, cp.x, u);
            const py = lerp(vp.y, cp.y, u) - Math.sin(u * Math.PI) * 26;
            const b = layout.s3Bed;
            veg.nx = (px - b.x) / b.w;
            veg.ny = (py - b.y) / b.h;
            s3Cursor.x = px;
            s3Cursor.y = py;
            if (s3Demo.t >= 0.62) {
              s3Cursor.down = false;
              placeVeggieInContainer(veg, cont);
              s3Demo.remaining -= 1;
              if (s3Demo.remaining <= 0 || placed >= 12) {
                s3Demo = null;
                s3Cursor.show = false;
              } else {
                const next = veggies.find((v) => !v.placed);
                if (next) {
                  s3Demo.targetId = next.id;
                  s3Demo.stage = 'approach';
                  s3Demo.t = 0;
                } else {
                  s3Demo = null;
                  s3Cursor.show = false;
                }
              }
            }
          }
        }
      }
    }
  }

  // Drawing primitives
  function roundRectPath(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function fillRound(x, y, w, h, r, fill, stroke, lw) {
    roundRectPath(x, y, w, h, r);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.lineWidth = lw || 1.5; g.strokeStyle = stroke; g.stroke(); }
  }

  function drawStar(x, y, r, fill, stroke, lw) {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r : r * 0.48;
      const px = x + Math.cos(ang) * rad;
      const py = y + Math.sin(ang) * rad;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.lineWidth = lw || 1.2; g.strokeStyle = stroke; g.stroke(); }
  }

  // Draw crisp distinctive vegetables
  function drawCarrot(x, y, size, rot, shadow) {
    g.save();
    g.translate(x, y);
    if (rot) g.rotate(rot);
    const s = size / 40;
    g.scale(s, s);
    if (shadow) {
      g.fillStyle = 'rgba(31,52,54,0.22)';
      g.beginPath();
      g.ellipse(3, 16, 15, 5, 0, 0, Math.PI * 2);
      g.fill();
    }
    // Leafy green tops
    g.fillStyle = '#4ba642';
    g.beginPath();
    g.ellipse(0, -17, 5, 9, 0, 0, Math.PI * 2);
    g.ellipse(-6, -15, 4.5, 8, -0.5, 0, Math.PI * 2);
    g.ellipse(6, -15, 4.5, 8, 0.5, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#33752c';
    g.lineWidth = 1.2;
    g.stroke();
    // Carrot body
    const gr = g.createLinearGradient(-10, -10, 10, 18);
    gr.addColorStop(0, '#ffaa4c');
    gr.addColorStop(0.6, '#f47b26');
    gr.addColorStop(1, '#cf5112');
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(-10, -9);
    g.quadraticCurveTo(0, -14, 10, -9);
    g.quadraticCurveTo(8, 7, 0, 20);
    g.quadraticCurveTo(-8, 7, -10, -9);
    g.closePath();
    g.fill();
    g.strokeStyle = '#b4420a';
    g.lineWidth = 1.4;
    g.stroke();
    // Ridge texture & glossy highlight
    g.strokeStyle = 'rgba(180,66,10,0.45)';
    g.lineWidth = 1.3;
    g.beginPath();
    g.moveTo(-6, -2); g.lineTo(1, -2);
    g.moveTo(-2, 5); g.lineTo(5, 5);
    g.moveTo(-3, 11); g.lineTo(2, 11);
    g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.38)';
    g.beginPath();
    g.ellipse(-4, -3, 2.2, 6, 0.15, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawBeet(x, y, size, rot, shadow) {
    g.save();
    g.translate(x, y);
    if (rot) g.rotate(rot);
    const s = size / 40;
    g.scale(s, s);
    if (shadow) {
      g.fillStyle = 'rgba(31,52,54,0.22)';
      g.beginPath();
      g.ellipse(3, 16, 14, 5, 0, 0, Math.PI * 2);
      g.fill();
    }
    // Stems & heart leaves
    g.strokeStyle = '#a62856';
    g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(0, -7); g.lineTo(-7, -18);
    g.moveTo(0, -7); g.lineTo(0, -21);
    g.moveTo(0, -7); g.lineTo(7, -18);
    g.stroke();
    g.fillStyle = '#4ea545';
    g.beginPath();
    g.ellipse(-8, -19, 5, 7, -0.4, 0, Math.PI * 2);
    g.ellipse(0, -21, 5, 7, 0, 0, Math.PI * 2);
    g.ellipse(8, -19, 5, 7, 0.4, 0, Math.PI * 2);
    g.fill();
    // Root tail
    g.strokeStyle = '#75153a';
    g.lineWidth = 2.2;
    g.beginPath();
    g.moveTo(0, 14);
    g.quadraticCurveTo(2, 20, -1, 23);
    g.stroke();
    // Round plum body
    const gr = g.createRadialGradient(-4, 0, 2, 0, 4, 15);
    gr.addColorStop(0, '#d8457d');
    gr.addColorStop(0.65, '#a82256');
    gr.addColorStop(1, '#6f1136');
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(0, -9);
    g.bezierCurveTo(15, -9, 16, 11, 0, 16);
    g.bezierCurveTo(-16, 11, -15, -9, 0, -9);
    g.closePath();
    g.fill();
    g.strokeStyle = '#620e2e';
    g.lineWidth = 1.4;
    g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.32)';
    g.beginPath();
    g.ellipse(-5, -1, 3.2, 5.2, -0.35, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawPea(x, y, size, rot, shadow) {
    g.save();
    g.translate(x, y);
    if (rot) g.rotate(rot);
    const s = size / 40;
    g.scale(s, s);
    if (shadow) {
      g.fillStyle = 'rgba(31,52,54,0.22)';
      g.beginPath();
      g.ellipse(2, 13, 17, 5, 0, 0, Math.PI * 2);
      g.fill();
    }
    // Open crescent pod back
    const gr = g.createLinearGradient(-16, -8, 16, 12);
    gr.addColorStop(0, '#9be061');
    gr.addColorStop(1, '#589c2a');
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(-18, -4);
    g.quadraticCurveTo(0, 20, 18, -4);
    g.quadraticCurveTo(0, 2, -18, -4);
    g.closePath();
    g.fill();
    g.strokeStyle = '#3b7019';
    g.lineWidth = 1.5;
    g.stroke();
    // Three bright plump peas inside
    const peas = [[-8.5, 1.5], [0, 4.5], [8.5, 1.5]];
    peas.forEach(([px, py]) => {
      const pg = g.createRadialGradient(px - 2, py - 2, 1, px, py, 6);
      pg.addColorStop(0, '#d8fa9a');
      pg.addColorStop(0.55, '#8cd649');
      pg.addColorStop(1, '#4c8e21');
      g.fillStyle = pg;
      g.beginPath();
      g.arc(px, py, 5.2, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#376c16';
      g.lineWidth = 1;
      g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.6)';
      g.beginPath();
      g.arc(px - 1.8, py - 1.8, 1.5, 0, Math.PI * 2);
      g.fill();
    });
    // Pod front lip
    g.fillStyle = '#6db838';
    g.beginPath();
    g.moveTo(-18, -4);
    g.quadraticCurveTo(0, 16, 18, -4);
    g.quadraticCurveTo(0, 20, -18, -4);
    g.fill();
    g.restore();
  }

  function drawBean(x, y, size, rot, shadow) {
    g.save();
    g.translate(x, y);
    if (rot) g.rotate(rot);
    const s = size / 40;
    g.scale(s, s);
    if (shadow) {
      g.fillStyle = 'rgba(31,52,54,0.22)';
      g.beginPath();
      g.ellipse(2, 14, 15, 5, 0, 0, Math.PI * 2);
      g.fill();
    }
    // Pair of slender emerald snap beans
    const drawOne = (ang, oy) => {
      g.save();
      g.translate(0, oy);
      g.rotate(ang);
      g.strokeStyle = '#235e30';
      g.lineWidth = 8.4;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-15, 2);
      g.quadraticCurveTo(0, -7, 15, 2);
      g.stroke();
      g.strokeStyle = '#3fa156';
      g.lineWidth = 6;
      g.beginPath();
      g.moveTo(-15, 2);
      g.quadraticCurveTo(0, -7, 15, 2);
      g.stroke();
      g.strokeStyle = 'rgba(210,255,215,0.5)';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(-10, -0.5);
      g.quadraticCurveTo(0, -5, 9, -1);
      g.stroke();
      g.restore();
    };
    drawOne(-0.22, -4);
    drawOne(0.26, 5);
    g.restore();
  }

  function drawVeg(type, x, y, size, rot, shadow) {
    if (type === 'carrot') drawCarrot(x, y, size, rot, shadow);
    else if (type === 'beet') drawBeet(x, y, size, rot, shadow);
    else if (type === 'pea') drawPea(x, y, size, rot, shadow);
    else drawBean(x, y, size, rot, shadow);
  }

  // Woven basket (carrot/beet) or ceramic bowl (pea/bean)
  function drawContainer(type, x, y, w, h, count, highlight) {
    const isBasket = type === 'carrot' || type === 'beet';
    g.save();
    // Glow highlight on drag hover / keyboard selection
    if (highlight) {
      g.fillStyle = 'rgba(255,218,89,0.42)';
      g.beginPath();
      g.ellipse(x + w / 2, y + h * 0.56, w * 0.56, h * 0.54, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#f2a900';
      g.lineWidth = 3;
      g.stroke();
    }
    // Soft ground shadow
    g.fillStyle = 'rgba(31,52,54,0.18)';
    g.beginPath();
    g.ellipse(x + w / 2, y + h - 3, w * 0.44, 6, 0, 0, Math.PI * 2);
    g.fill();

    // Rim back opening
    const topY = y + h * 0.30;
    const botY = y + h - 6;
    const topW = w * 0.88;
    const botW = w * 0.66;
    const cx = x + w / 2;

    if (isBasket) {
      // Back rim dark interior
      g.fillStyle = '#7e5229';
      g.beginPath();
      g.ellipse(cx, topY, topW / 2, 7, 0, 0, Math.PI * 2);
      g.fill();
    } else {
      g.fillStyle = type === 'pea' ? '#c9ded2' : '#d8dfdb';
      g.beginPath();
      g.ellipse(cx, topY + 2, topW / 2, 8, 0, 0, Math.PI * 2);
      g.fill();
    }

    // Draw veggies nestled inside behind the front rim
    const shown = Math.min(3, count);
    const offsets = shown === 1 ? [0] : shown === 2 ? [-w * 0.16, w * 0.16] : [-w * 0.2, 0, w * 0.2];
    const iconS = Math.min(w * 0.42, h * 0.5);
    for (let i = 0; i < shown; i++) {
      drawVeg(type, cx + offsets[i], topY - 4 - (i === 1 && shown === 3 ? 4 : 0), iconS, (i - 1) * 0.22, false);
    }

    if (isBasket) {
      const bg = g.createLinearGradient(x, topY, x + w, botY);
      bg.addColorStop(0, '#e3b37a');
      bg.addColorStop(1, '#b57b42');
      g.fillStyle = bg;
      g.beginPath();
      g.moveTo(cx - topW / 2, topY);
      g.lineTo(cx + topW / 2, topY);
      g.lineTo(cx + botW / 2, botY);
      g.lineTo(cx - botW / 2, botY);
      g.closePath();
      g.fill();
      g.strokeStyle = '#805327';
      g.lineWidth = 1.6;
      g.stroke();

      // Woven crosshatch
      g.save();
      g.clip();
      g.strokeStyle = 'rgba(128,83,39,0.35)';
      g.lineWidth = 1.2;
      for (let yy = topY + 8; yy < botY; yy += 8) {
        g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke();
      }
      for (let xx = cx - topW / 2; xx < cx + topW / 2; xx += 10) {
        g.beginPath(); g.moveTo(xx, topY); g.lineTo(xx + 4, botY); g.stroke();
      }
      g.restore();
      // Thick braided rim
      fillRound(cx - topW / 2 - 2, topY - 5, topW + 4, 10, 5, '#c98f52', '#7a4f25', 1.4);
    } else {
      // Cozy ceramic bowl
      const bowlGr = g.createLinearGradient(x, topY, x, botY);
      bowlGr.addColorStop(0, '#fdfaf3');
      bowlGr.addColorStop(1, '#e6ded0');
      g.fillStyle = bowlGr;
      g.beginPath();
      g.moveTo(cx - topW / 2, topY + 2);
      g.bezierCurveTo(cx - topW * 0.48, botY + 3, cx + topW * 0.48, botY + 3, cx + topW / 2, topY + 2);
      g.closePath();
      g.fill();
      g.strokeStyle = '#9aa8a6';
      g.lineWidth = 1.6;
      g.stroke();
      // Colored accent rim band
      fillRound(cx - topW / 2, topY - 2, topW, 7, 3.5, type === 'pea' ? '#6cb270' : '#3d838d', '#2b595f', 1.2);
    }

    // Center white badge showing matching vegetable icon (NO text!)
    const badgeR = Math.min(w * 0.25, h * 0.27);
    const badgeY = (topY + botY) * 0.54;
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(cx, badgeY, badgeR, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = highlight ? '#f2a900' : '#d0dde0';
    g.lineWidth = 1.8;
    g.stroke();
    drawVeg(type, cx, badgeY, badgeR * 1.45, 0, false);
    g.restore();
  }

  // Draw chibi Hannah (side/desk portrait)
  function drawHannahSide(x, y, scale, happy, blinking) {
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);
    // Back wavy brown hair
    g.fillStyle = '#4a3022';
    g.beginPath();
    g.arc(0, -18, 25, Math.PI * 0.8, Math.PI * 2.2);
    g.lineTo(24, 14);
    g.quadraticCurveTo(18, 20, 12, 12);
    g.lineTo(-12, 12);
    g.quadraticCurveTo(-18, 20, -24, 14);
    g.closePath();
    g.fill();
    // Shoulders & orange striped T-shirt
    fillRound(-20, 10, 40, 34, 12, '#f0804b', '#c45b2d', 1.5);
    g.fillStyle = '#ffd9bd';
    g.fillRect(-19, 19, 38, 4);
    g.fillRect(-19, 29, 38, 4);
    // Neck & face
    g.fillStyle = '#ffdfc4';
    g.fillRect(-5, 3, 10, 9);
    g.beginPath();
    g.arc(0, -14, 19, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#c89b7b';
    g.lineWidth = 1.2;
    g.stroke();
    // Rosy cheeks
    g.fillStyle = 'rgba(242,135,120,0.45)';
    g.beginPath();
    g.ellipse(-10, -9, 4, 2.5, 0, 0, Math.PI * 2);
    g.ellipse(10, -9, 4, 2.5, 0, 0, Math.PI * 2);
    g.fill();
    // Eyes
    g.fillStyle = '#2d1e15';
    g.strokeStyle = '#2d1e15';
    g.lineWidth = 2;
    if (blinking) {
      g.beginPath();
      g.moveTo(-10, -14); g.lineTo(-4, -14);
      g.moveTo(4, -14); g.lineTo(10, -14);
      g.stroke();
    } else if (happy) {
      g.beginPath();
      g.arc(-7, -13, 3.2, Math.PI, 0);
      g.stroke();
      g.beginPath();
      g.arc(7, -13, 3.2, Math.PI, 0);
      g.stroke();
    } else {
      g.beginPath();
      g.arc(-7, -14, 2.6, 0, Math.PI * 2);
      g.arc(7, -14, 2.6, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(-8, -15, 0.9, 0, Math.PI * 2);
      g.arc(6, -15, 0.9, 0, Math.PI * 2);
      g.fill();
    }
    // Smile
    g.strokeStyle = '#8b4532';
    g.lineWidth = 1.8;
    g.beginPath();
    if (happy) {
      g.fillStyle = '#e06c64';
      g.arc(0, -6, 5.5, 0, Math.PI);
      g.fill();
      g.stroke();
    } else {
      g.arc(0, -8, 4.5, 0.2, Math.PI - 0.2);
      g.stroke();
    }
    // Bangs & yellow headband
    g.fillStyle = '#4a3022';
    g.beginPath();
    g.arc(0, -17, 19.5, Math.PI, Math.PI * 2);
    g.quadraticCurveTo(8, -22, 0, -24);
    g.quadraticCurveTo(-8, -22, -19.5, -17);
    g.fill();
    g.strokeStyle = '#f7cf47';
    g.lineWidth = 5;
    g.beginPath();
    g.arc(0, -16, 19, Math.PI * 1.13, Math.PI * 1.87);
    g.stroke();
    g.restore();
  }

  // Draw chibi Dad (side/desk portrait on wide screens)
  function drawDadSide(x, y, scale, happy, blinking) {
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);
    // Light blue shirt shoulders
    fillRound(-22, 10, 44, 36, 13, '#8fc4e3', '#568dad', 1.5);
    g.fillStyle = '#e7f4fb';
    g.beginPath(); g.moveTo(-7, 10); g.lineTo(0, 20); g.lineTo(7, 10); g.fill();
    // Neck & head
    g.fillStyle = '#f7d1b2';
    g.fillRect(-5, 3, 10, 9);
    g.beginPath();
    g.arc(0, -15, 20, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#bf9676';
    g.lineWidth = 1.2;
    g.stroke();
    // Short black hair
    g.fillStyle = '#24292e';
    g.beginPath();
    g.arc(0, -18, 20.5, Math.PI * 0.96, Math.PI * 2.04);
    g.closePath();
    g.fill();
    // Short beard around chin
    g.fillStyle = 'rgba(36,41,46,0.22)';
    g.beginPath();
    g.arc(0, -10, 14, 0.25, Math.PI - 0.25);
    g.fill();
    // Round glasses + eyes
    g.strokeStyle = '#334247';
    g.lineWidth = 1.8;
    g.beginPath();
    g.arc(-7.5, -14, 6, 0, Math.PI * 2);
    g.arc(7.5, -14, 6, 0, Math.PI * 2);
    g.moveTo(-1.5, -14); g.lineTo(1.5, -14);
    g.stroke();
    if (!blinking) {
      g.fillStyle = '#24292e';
      g.beginPath();
      g.arc(-7.5, -14, 2.2, 0, Math.PI * 2);
      g.arc(7.5, -14, 2.2, 0, Math.PI * 2);
      g.fill();
    } else {
      g.beginPath();
      g.moveTo(-10, -14); g.lineTo(-5, -14);
      g.moveTo(5, -14); g.lineTo(10, -14);
      g.stroke();
    }
    // Smile
    g.strokeStyle = '#7e4835';
    g.lineWidth = 1.8;
    g.beginPath();
    g.arc(0, happy ? -7 : -8, happy ? 5.2 : 4, 0.2, Math.PI - 0.2);
    g.stroke();
    g.restore();
  }

  // Full-body virtual avatar of Hannah inside the garden
  function drawAvatar(x, y, scale, walkingPhase, holdingBeet) {
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);
    const bob = Math.abs(Math.sin(walkingPhase * Math.PI * 2)) * 4;
    const leg = Math.sin(walkingPhase * Math.PI * 2) * 5;
    // Shadow
    g.fillStyle = 'rgba(31,52,54,0.24)';
    g.beginPath();
    g.ellipse(0, 18, 12, 4, 0, 0, Math.PI * 2);
    g.fill();
    g.translate(0, -bob);
    // Legs & sneakers
    g.strokeStyle = '#ffdfc4';
    g.lineWidth = 4.5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-4, 7); g.lineTo(-4 - leg * 0.5, 16);
    g.moveTo(4, 7); g.lineTo(4 + leg * 0.5, 16);
    g.stroke();
    g.fillStyle = '#3b6d75';
    g.beginPath();
    g.ellipse(-4 - leg * 0.5, 17, 4.5, 2.5, 0, 0, Math.PI * 2);
    g.ellipse(4 + leg * 0.5, 17, 4.5, 2.5, 0, 0, Math.PI * 2);
    g.fill();
    // Blue shorts
    fillRound(-8, 3, 16, 7, 3, '#4c7ea8', '#305779', 1.2);
    // Arms (raised when holding beet!)
    g.strokeStyle = '#ffdfc4';
    g.lineWidth = 4;
    g.beginPath();
    if (holdingBeet) {
      g.moveTo(-8, -3); g.lineTo(-13, -24);
      g.moveTo(8, -3); g.lineTo(13, -24);
    } else {
      g.moveTo(-8, -4); g.lineTo(-12, 3 + leg * 0.4);
      g.moveTo(8, -4); g.lineTo(12, 3 - leg * 0.4);
    }
    g.stroke();
    // Orange striped T-shirt
    fillRound(-9, -7, 18, 12, 4, '#f0804b', '#bd5628', 1.2);
    g.fillStyle = '#ffd9bd';
    g.fillRect(-8, -2, 16, 2.6);
    // Hair & head
    g.fillStyle = '#4a3022';
    g.beginPath();
    g.arc(0, -17, 13, Math.PI * 0.75, Math.PI * 2.25);
    g.lineTo(12, -5); g.lineTo(-12, -5);
    g.closePath();
    g.fill();
    g.fillStyle = '#ffdfc4';
    g.beginPath();
    g.arc(0, -16, 10, 0, Math.PI * 2);
    g.fill();
    // Eyes & smile
    g.fillStyle = '#2d1e15';
    const look = avFacing * 1.4;
    g.beginPath();
    g.arc(-3.5 + look, -16, 1.5, 0, Math.PI * 2);
    g.arc(3.5 + look, -16, 1.5, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#8b4532';
    g.lineWidth = 1.2;
    g.beginPath();
    g.arc(look, -13, holdingBeet ? 3.5 : 2.5, 0.15, Math.PI - 0.15);
    g.stroke();
    // Bangs + yellow headband
    g.fillStyle = '#4a3022';
    g.beginPath();
    g.arc(0, -18, 10.5, Math.PI, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#f7cf47';
    g.lineWidth = 3.2;
    g.beginPath();
    g.arc(0, -17, 10.2, Math.PI * 1.12, Math.PI * 1.88);
    g.stroke();
    // Held beetroot triumphantly overhead!
    if (holdingBeet) {
      drawBeet(0, -34, 28, 0, false);
    }
    g.restore();
  }

  // Room, desk, bookshelves, characters & computer frame
  function drawRoomAndMonitor() {
    // Cozy warm wall background
    const wallGr = g.createLinearGradient(0, 0, 0, layout.deskTop);
    wallGr.addColorStop(0, '#f8f2e4');
    wallGr.addColorStop(1, '#e4eee8');
    g.fillStyle = wallGr;
    g.fillRect(0, 0, cw, ch);

    if (!isNarrow) {
      // Soft library bookshelves on left & right margins
      const drawShelf = (sx, w) => {
        fillRound(sx, ch * 0.12, w, ch * 0.56, 6, '#e2ceb2', '#cbb18d', 1.2);
        const shelfYs = [ch * 0.28, ch * 0.48];
        const spineColors = ['#8ec2c4', '#f2a28a', '#f7cf68', '#9ec788', '#8baed4'];
        shelfYs.forEach((sy, ri) => {
          g.fillStyle = '#c8aa83';
          g.fillRect(sx + 4, sy, w - 8, 6);
          let bx = sx + 8;
          let bi = ri * 2;
          while (bx + 12 < sx + w - 8) {
            const bw = 9 + ((bi * 3) % 5);
            const bh = 28 + ((bi * 7) % 14);
            fillRound(bx, sy - bh, bw, bh, 2, spineColors[bi % spineColors.length], 'rgba(31,52,54,0.16)', 1);
            bx += bw + 3;
            bi++;
          }
        });
      };
      drawShelf(12, Math.max(46, layout.mon.x - 28));
      drawShelf(layout.mon.x + layout.mon.w + 16, Math.max(46, cw - (layout.mon.x + layout.mon.w) - 28));
    }

    // Wooden desk surface
    const deskGr = g.createLinearGradient(0, layout.deskTop, 0, ch);
    deskGr.addColorStop(0, '#dcb58c');
    deskGr.addColorStop(1, '#bf9265');
    g.fillStyle = deskGr;
    g.fillRect(0, layout.deskTop, cw, ch - layout.deskTop);
    g.fillStyle = '#a87d52';
    g.fillRect(0, layout.deskTop, cw, 3);

    // Subtle wood grain
    g.strokeStyle = 'rgba(130,85,42,0.16)';
    g.lineWidth = 1.5;
    for (let gy = layout.deskTop + 14; gy < ch; gy += 14) {
      g.beginPath();
      g.moveTo(0, gy);
      g.bezierCurveTo(cw * 0.3, gy - 2, cw * 0.7, gy + 2, cw, gy);
      g.stroke();
    }

    // Wide view: Hannah on left, Dad smiling on right
    const blinking = (time % 4.1) > 3.96;
    const happy = hannahHappy > 0 || phase === 'result' || isPoster;
    if (!isNarrow) {
      const sideScale = clamp(cw / 740, 0.76, 1.05);
      drawHannahSide(layout.mon.x * 0.48, layout.deskTop - 16 * sideScale, sideScale, happy, blinking);
      drawDadSide(layout.mon.x + layout.mon.w + (cw - layout.mon.x - layout.mon.w) * 0.52, layout.deskTop - 16 * sideScale, sideScale * 0.94, happy, (time % 5.2) > 5.06);
    }

    // Monitor stand resting on desk
    const m = layout.mon;
    const standW = Math.round(m.w * 0.16);
    const standX = Math.round(m.x + (m.w - standW) / 2);
    g.fillStyle = 'rgba(31,52,54,0.16)';
    g.beginPath();
    g.ellipse(m.x + m.w / 2, layout.deskTop + 6, m.w * 0.24, 7, 0, 0, Math.PI * 2);
    g.fill();
    fillRound(standX, m.y + m.h - 4, standW, Math.max(10, layout.deskTop - (m.y + m.h) + 6), 4, '#cfdade', '#9fb3b8', 1.2);
    fillRound(m.x + m.w * 0.31, layout.deskTop - 2, m.w * 0.38, 10, 5, '#dce5e8', '#9fb3b8', 1.2);

    // Monitor outer frame
    fillRound(m.x + 3, m.y + 4, m.w, m.h, 16, 'rgba(31,52,54,0.12)', null, 0);
    const frameGr = g.createLinearGradient(m.x, m.y, m.x, m.y + m.h);
    frameGr.addColorStop(0, '#eef4f5');
    frameGr.addColorStop(1, '#d3e0e3');
    fillRound(m.x, m.y, m.w, m.h, 14, frameGr, '#8fa6ab', 2);

    // Power LED
    g.fillStyle = '#4ec7a8';
    g.beginPath();
    g.arc(m.x + m.w - 18, m.y + m.h - (isNarrow ? 7 : 9), 3, 0, Math.PI * 2);
    g.fill();

    // Inner dark screen bezel
    const scr = layout.scr;
    fillRound(scr.x - 2, scr.y - 2, scr.w + 4, scr.h + 4, 9, '#2e4548', null, 0);

    // Mini keyboard & mouse on desk on wide screens
    if (!isNarrow) {
      const kbW = Math.min(180, m.w * 0.36);
      const kbX = m.x + (m.w - kbW) / 2;
      const kbY = layout.deskTop + 12;
      fillRound(kbX, kbY, kbW, 28, 6, '#f2f6f7', '#9eb4b8', 1.4);
      // Key blocks with arrow highlight in Step 2
      g.fillStyle = '#d3e0e3';
      for (let i = 0; i < 6; i++) {
        g.fillRect(kbX + 8 + i * 16, kbY + 6, 12, 7);
        g.fillRect(kbX + 8 + i * 16, kbY + 15, 12, 7);
      }
      const ax = kbX + kbW - 38;
      const keyFill = (dir) => (step === 2 && s2KeyFlash[dir] > 0 ? '#f2a28a' : '#c7d8dc');
      fillRound(ax + 11, kbY + 5, 10, 8, 2, keyFill('up'), '#7e999e', 0.8);
      fillRound(ax, kbY + 15, 10, 8, 2, keyFill('left'), '#7e999e', 0.8);
      fillRound(ax + 11, kbY + 15, 10, 8, 2, keyFill('down'), '#7e999e', 0.8);
      fillRound(ax + 22, kbY + 15, 10, 8, 2, keyFill('right'), '#7e999e', 0.8);

      // Cute wireless mouse shifting slightly during drag
      let mx = m.x + m.w - 42;
      let my = layout.deskTop + 26;
      if ((step === 1 && s1Dragging) || (step === 3 && s3DragId !== null)) {
        mx += Math.sin(time * 6) * 4;
        my += Math.cos(time * 5) * 2;
      }
      fillRound(mx - 12, my - 16, 24, 30, 12, '#f5f8f9', '#8fa6ab', 1.4);
      g.strokeStyle = '#8fa6ab';
      g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(mx, my - 16); g.lineTo(mx, my - 4); g.stroke();
      if ((step === 1 && s1Dragging) || (step === 3 && s3DragId !== null)) {
        g.fillStyle = '#f2a28a';
        g.beginPath();
        g.arc(mx - 5, my - 9, 4, 0, Math.PI * 2);
        g.fill();
      }
    }
  }

  // Garden background inside monitor
  function drawGardenWorld(hudHeight) {
    const scr = layout.scr;
    const skyH = hudHeight || layout.skyH;
    g.save();
    roundRectPath(scr.x, scr.y, scr.w, scr.h, 8);
    g.clip();

    // Sky gradient
    const skyGr = g.createLinearGradient(0, scr.y, 0, scr.y + skyH + 14);
    skyGr.addColorStop(0, '#c6e8f7');
    skyGr.addColorStop(1, '#eef9fb');
    g.fillStyle = skyGr;
    g.fillRect(scr.x, scr.y, scr.w, skyH + 10);

    // Warm sun peeking top-left
    const sunX = scr.x + (isNarrow ? 30 : 40);
    const sunY = scr.y + (isNarrow ? 23 : 28);
    const pulse = 1 + Math.sin(time * 1.4) * 0.06;
    g.fillStyle = 'rgba(255,228,118,0.34)';
    g.beginPath();
    g.arc(sunX, sunY, 22 * pulse, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffda59';
    g.beginPath();
    g.arc(sunX, sunY, 13, 0, Math.PI * 2);
    g.fill();

    // Gently drifting fluffy clouds
    const drawCloud = (cx, cy, cs) => {
      g.fillStyle = 'rgba(255,255,255,0.92)';
      g.beginPath();
      g.arc(cx, cy, 11 * cs, 0, Math.PI * 2);
      g.arc(cx + 12 * cs, cy - 3 * cs, 13 * cs, 0, Math.PI * 2);
      g.arc(cx + 25 * cs, cy + 1 * cs, 10 * cs, 0, Math.PI * 2);
      g.fill();
    };
    const drift1 = ((time * 9) % (scr.w + 90)) - 45;
    const drift2 = ((time * 6 + scr.w * 0.52) % (scr.w + 90)) - 45;
    drawCloud(scr.x + drift1, scr.y + 18, isNarrow ? 0.72 : 0.85);
    drawCloud(scr.x + drift2, scr.y + 28, isNarrow ? 0.6 : 0.72);

    // Meadow lawn
    const lawnTop = scr.y + skyH - 2;
    const grassGr = g.createLinearGradient(0, lawnTop, 0, scr.y + scr.h);
    grassGr.addColorStop(0, '#9bd178');
    grassGr.addColorStop(1, '#75b259');
    g.fillStyle = grassGr;
    g.fillRect(scr.x, lawnTop, scr.w, scr.h - skyH + 4);

    // Cute wooden fence along horizon
    const plankW = isNarrow ? 14 : 18;
    const plankH = isNarrow ? 16 : 20;
    const fy = lawnTop - plankH + 5;
    g.fillStyle = '#d3b289';
    g.fillRect(scr.x, fy + 6, scr.w, 4);
    for (let fx = scr.x + 6; fx < scr.x + scr.w - 4; fx += plankW + 6) {
      g.fillStyle = '#ebd1ae';
      g.strokeStyle = '#b99364';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(fx, fy + plankH);
      g.lineTo(fx, fy + 4);
      g.lineTo(fx + plankW / 2, fy);
      g.lineTo(fx + plankW, fy + 4);
      g.lineTo(fx + plankW, fy + plankH);
      g.closePath();
      g.fill();
      g.stroke();
    }

    // Gentle swaying grass tufts
    const sway = Math.sin(time * 2.1) * 3;
    g.strokeStyle = '#4e8a38';
    g.lineWidth = 1.6;
    g.lineCap = 'round';
    const tufts = [
      [0.08, 0.22], [0.91, 0.25], [0.14, 0.72], [0.87, 0.74], [0.48, 0.14]
    ];
    tufts.forEach(([tx, ty]) => {
      const gx = scr.x + scr.w * tx;
      const gy = lawnTop + (scr.h - skyH) * ty;
      g.beginPath();
      g.moveTo(gx, gy); g.lineTo(gx - 3 + sway * 0.6, gy - 7);
      g.moveTo(gx, gy); g.lineTo(gx + 3 + sway, gy - 8);
      g.stroke();
    });
  }

  function drawCursorPointer(x, y, down) {
    g.save();
    g.translate(x, y);
    if (down) g.scale(0.92, 0.92);
    if (down) {
      g.fillStyle = 'rgba(242,162,138,0.45)';
      g.beginPath();
      g.arc(0, 0, 14, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = '#ffffff';
    g.strokeStyle = '#1f3436';
    g.lineWidth = 2;
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, 22);
    g.lineTo(6, 17);
    g.lineTo(10, 25);
    g.lineTo(13, 23);
    g.lineTo(9, 15);
    g.lineTo(16, 15);
    g.closePath();
    g.fill();
    g.stroke();
    g.restore();
  }

  // Render Step 1: drag & drop single carrot
  function renderStep1() {
    drawGardenWorld(layout.skyH);
    const scr = layout.scr;
    const b = layout.s1Garden;
    // Soil mound under carrot start
    const hp = s1ScreenPt(s1Home);
    g.fillStyle = '#a47751';
    g.beginPath();
    g.ellipse(hp.x, hp.y + 16, isNarrow ? 34 : 44, isNarrow ? 15 : 19, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#7e5838';
    g.lineWidth = 1.5;
    g.stroke();

    // Dashed curved guide arrow when waiting to act
    const bp = s1ScreenPt(s1Basket);
    if (!carrotIn && phase !== 'guess') {
      g.save();
      g.setLineDash([7, 7]);
      g.strokeStyle = 'rgba(255,255,255,0.85)';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(hp.x + 28, hp.y - 6);
      g.quadraticCurveTo((hp.x + bp.x) / 2, Math.min(hp.y, bp.y) - 44, bp.x - 36, bp.y - 12);
      g.stroke();
      g.restore();
    }

    // Large woven carrot basket
    const contW = isNarrow ? 88 : 112;
    const contH = isNarrow ? 74 : 92;
    const hover = (s1Dragging || s1Demo) && Math.hypot(s1ScreenPt(s1Pos).x - bp.x, s1ScreenPt(s1Pos).y - bp.y) <= (isNarrow ? 56 : 68);
    drawContainer('carrot', bp.x - contW / 2, bp.y - contH * 0.45, contW, contH, carrotIn ? 1 : 0, hover);

    // Draw movable carrot (unless already tucked in basket)
    if (!carrotIn) {
      const cp = s1ScreenPt(s1Pos);
      const lift = s1Dragging || (s1Demo && s1Demo.t >= 0.5 && s1Demo.t < 2.0);
      const cSize = (isNarrow ? 52 : 64) * (lift ? 1.13 : 1);
      // Gentle bob when idle in act phase
      const bob = !lift && phase === 'act' ? Math.sin(time * 3.5) * 3 : 0;
      if (phase === 'act' && !lift) {
        g.fillStyle = 'rgba(255,248,180,0.45)';
        g.beginPath();
        g.arc(cp.x, cp.y + bob, cSize * 0.58, 0, Math.PI * 2);
        g.fill();
      }
      drawCarrot(cp.x, cp.y + bob, cSize, lift ? -0.18 : 0.14, lift);
    }

    // Three-step visual chip strip at bottom of screen: 按住 -> 移動 -> 放開
    const stripY = scr.y + scr.h - layout.s1StripH + 2;
    const labels = [['hold', '按住'], ['move', '移動'], ['release', '放開']];
    const chipW = isNarrow ? 64 : 78;
    const chipH = isNarrow ? 26 : 29;
    const arrowW = isNarrow ? 22 : 28;
    const totalW = chipW * 3 + arrowW * 2;
    let cx = scr.x + (scr.w - totalW) / 2;
    g.font = `700 ${isNarrow ? 15 : 16}px ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    labels.forEach(([key, txt], idx) => {
      const on = s1Hint === key || (carrotIn && key === 'release');
      fillRound(cx, stripY, chipW, chipH, 14, on ? '#1f555c' : 'rgba(255,255,255,0.9)', on ? '#0e363c' : '#8daeb3', 1.6);
      g.fillStyle = on ? '#ffffff' : '#1f3436';
      g.fillText(txt, cx + chipW / 2, stripY + chipH / 2 + 1);
      cx += chipW;
      if (idx < 2) {
        g.fillStyle = '#ffffff';
        g.fillText('→', cx + arrowW / 2, stripY + chipH / 2 + 1);
        cx += arrowW;
      }
    });

    if (s1Cursor.show) drawCursorPointer(s1Cursor.x, s1Cursor.y, s1Cursor.down);
    void b;
  }

  // Render Step 2: virtual avatar walking with arrow keys
  function drawVectorArrow(dir, cx, cy, sz, col) {
    g.save();
    g.translate(cx, cy);
    if (dir === 'down') g.rotate(Math.PI);
    else if (dir === 'left') g.rotate(-Math.PI / 2);
    else if (dir === 'right') g.rotate(Math.PI / 2);
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(0, -sz * 0.65);
    g.lineTo(sz * 0.62, sz * 0.08);
    g.lineTo(sz * 0.24, sz * 0.08);
    g.lineTo(sz * 0.24, sz * 0.65);
    g.lineTo(-sz * 0.24, sz * 0.65);
    g.lineTo(-sz * 0.24, sz * 0.08);
    g.lineTo(-sz * 0.62, sz * 0.08);
    g.closePath();
    g.fill();
    g.restore();
  }

  function renderStep2() {
    drawGardenWorld(layout.skyH);
    const b = layout.s2Garden;
    // Soil garden grid plot
    fillRound(b.x, b.y, b.w, b.h, 12, '#a77d55', '#7e5938', 1.8);

    // Subtle tile lines + stepping stone path leading toward beetroot
    const tw = b.w / GRID_COLS;
    const th = b.h / GRID_ROWS;
    g.strokeStyle = 'rgba(255,245,220,0.18)';
    g.lineWidth = 1;
    for (let c = 1; c < GRID_COLS; c++) {
      g.beginPath(); g.moveTo(b.x + c * tw, b.y + 4); g.lineTo(b.x + c * tw, b.y + b.h - 4); g.stroke();
    }
    for (let r = 1; r < GRID_ROWS; r++) {
      g.beginPath(); g.moveTo(b.x + 4, b.y + r * th); g.lineTo(b.x + b.w - 4, b.y + r * th); g.stroke();
    }
    // Stepping stones along row 2
    for (let c = 1; c <= 4; c++) {
      const sp = s2TilePt(c, 2);
      g.fillStyle = '#d7ccb8';
      g.beginPath();
      g.ellipse(sp.x, sp.y + 5, tw * 0.32, th * 0.24, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#aba08b';
      g.lineWidth = 1.2;
      g.stroke();
    }

    // Beetroot on the far side
    if (!beetPicked) {
      const bp = s2TilePt(BEET_POS.x, BEET_POS.y);
      const bob = Math.sin(time * 3.2) * 2.5;
      g.fillStyle = 'rgba(255,244,170,0.36)';
      g.beginPath();
      g.arc(bp.x, bp.y + bob - 4, Math.min(tw, th) * 0.56, 0, Math.PI * 2);
      g.fill();
      drawBeet(bp.x, bp.y + bob - 4, isNarrow ? 34 : 44, Math.sin(time * 2) * 0.08, true);
    }

    // Draw Hannah's virtual avatar
    const ap = s2TilePt(avVis.x, avVis.y);
    const avScale = clamp(Math.min(tw, th) / 38, 0.72, 1.15);
    drawAvatar(ap.x, ap.y, avScale, avWalkT < 1 ? avWalkT : 0, beetPicked);

    // Big tactile arrow keys row at bottom of monitor
    layout.s2Buttons.forEach((btn) => {
      const active = s2KeyFlash[btn.dir] > 0;
      const disabled = phase === 'guess';
      fillRound(btn.x, btn.y + (active ? 2 : 0), btn.w, btn.h - 2, 11,
        disabled ? 'rgba(238,244,244,0.75)' : (active ? '#f2a28a' : '#ffffff'),
        active ? '#c86649' : '#1f555c', 2.2);
      drawVectorArrow(btn.dir, btn.x + btn.w / 2, btn.y + btn.h / 2 + (active ? 1 : -1), isNarrow ? 20 : 22,
        disabled ? '#94a7aa' : (active ? '#ffffff' : '#1f555c'));
    });
  }

  // Render Step 3: 1-minute sorting game
  function renderStep3() {
    drawGardenWorld(layout.s3HudH);
    const scr = layout.scr;
    const b = layout.s3Bed;

    // Top-right HUD: timer ring (NO seconds!) + mini star score bar
    const ringR = isNarrow ? 16 : 19;
    const ringX = scr.x + scr.w - ringR - 10;
    const ringY = scr.y + Math.round(layout.s3HudH / 2);
    const frac = clamp(timerRemaining / TIMER_SECONDS, 0, 1);
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.beginPath();
    g.arc(ringX, ringY, ringR + 3, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 6;
    g.beginPath();
    g.arc(ringX, ringY, ringR - 2, 0, Math.PI * 2);
    g.stroke();
    if (frac > 0.002) {
      g.strokeStyle = frac > 0.5 ? '#2c8a79' : (frac > 0.25 ? '#f0a92d' : '#e66c55');
      g.lineWidth = 6;
      g.lineCap = 'round';
      g.beginPath();
      g.arc(ringX, ringY, ringR - 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
      g.stroke();
    }

    // 12 mini stars grid (2 rows x 6) showing score as countable stars
    const starStepX = isNarrow ? 15 : 18;
    const starStepY = isNarrow ? 15 : 17;
    const starsRight = ringX - ringR - 10;
    const starsX0 = starsRight - starStepX * 5.5;
    const starsY0 = ringY - starStepY * 0.5;
    fillRound(starsX0 - 11, starsY0 - 11, starStepX * 5 + 22, starStepY + 22, 10, 'rgba(255,255,255,0.88)', '#d7e6e8', 1.2);
    for (let i = 0; i < 12; i++) {
      const sx = starsX0 + (i % 6) * starStepX;
      const sy = starsY0 + Math.floor(i / 6) * starStepY;
      drawStar(sx, sy, isNarrow ? 6 : 7, i < score ? '#ffd13f' : '#e9f0f1', i < score ? '#c79012' : '#c0ced1', 1);
    }

    // Soil garden bed
    fillRound(b.x, b.y, b.w, b.h, 12, '#a77d55', '#7e5938', 1.6);
    g.strokeStyle = 'rgba(110,72,38,0.28)';
    g.lineWidth = 2;
    for (let r = 1; r <= 2; r++) {
      const ry = b.y + (b.h * r) / 3;
      g.beginPath(); g.moveTo(b.x + 12, ry); g.lineTo(b.x + b.w - 12, ry); g.stroke();
    }

    // Draw 4 containers (2 baskets, 2 ceramic bowls)
    layout.containers.forEach((cont) => {
      let hi = false;
      if (s3HeldId !== null && s3SelCont === cont.idx) hi = true;
      if (s3DragId !== null) {
        const dv = veggies[s3DragId];
        const dp = s3BedPt(dv.nx, dv.ny);
        if (isPointInRect(dp.x, dp.y, { x: cont.x, y: cont.y - 22, w: cont.w, h: cont.h + 28 }, 4)) hi = true;
      }
      drawContainer(cont.type, cont.x, cont.y, cont.w, cont.h, getContainerCount(cont.type), hi);
    });

    // Draw unplaced veggies (focused / dragged / held on top)
    const vSize = isNarrow ? 34 : 42;
    const drawOrder = veggies.filter((v) => !v.placed && v.id !== s3DragId && v.id !== s3HeldId);
    const activeVeg = s3DragId !== null ? veggies[s3DragId] : (s3HeldId !== null ? veggies[s3HeldId] : null);
    drawOrder.forEach((v) => {
      const vp = s3BedPt(v.nx, v.ny);
      const sx = v.shakeT > 0 ? Math.sin(v.shakeT * 52) * 5 : 0;
      if (s3FocusId === v.id && running) {
        g.save();
        g.strokeStyle = '#ffda59';
        g.lineWidth = 3;
        g.setLineDash([4, 3]);
        g.beginPath();
        g.arc(vp.x, vp.y, vSize * 0.62, 0, Math.PI * 2);
        g.stroke();
        g.restore();
      }
      drawVeg(v.type, vp.x + sx, vp.y, vSize, v.rot, false);
    });

    if (activeVeg && !activeVeg.placed) {
      let vx, vy;
      if (s3HeldId === activeVeg.id) {
        const c = layout.containers[s3SelCont];
        vx = c.x + c.w / 2;
        vy = c.y - 12;
      } else {
        const vp = s3BedPt(activeVeg.nx, activeVeg.ny);
        vx = vp.x;
        vy = vp.y;
      }
      drawVeg(activeVeg.type, vx, vy, vSize * 1.18, activeVeg.rot * 0.5, true);
    }

    // Poster mid-action visual hint
    if (isPoster && veggies[1] && !veggies[1].placed) {
      const c = layout.containers[0];
      drawCursorPointer(c.x + c.w / 2 + 4, c.y - 2, true);
    }
    if (s3Cursor.show) drawCursorPointer(s3Cursor.x, s3Cursor.y, s3Cursor.down);

    // End-of-game plaque on screen
    if (phase === 'result') {
      g.fillStyle = 'rgba(31,52,54,0.34)';
      g.fillRect(scr.x, scr.y, scr.w, scr.h);
      const pw = Math.min(scr.w - 30, 260);
      const ph = saved ? 116 : 92;
      const px = scr.x + (scr.w - pw) / 2;
      const py = scr.y + (scr.h - ph) / 2;
      fillRound(px, py, pw, ph, 16, '#ffffff', '#1f555c', 2.5);
      g.fillStyle = '#1f3436';
      g.font = `700 ${isNarrow ? 21 : 24}px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(`分數：⭐×${score}`, px + pw / 2, py + 32);
      g.fillStyle = '#5e7376';
      g.font = `600 15px ${FONT}`;
      g.fillText(saved ? '已儲存！' : '按「儲存分數」保存紀錄', px + pw / 2, py + (saved ? 68 : 66));
      if (saved) {
        fillRound(px + pw / 2 - 52, py + 82, 104, 24, 12, '#e6f5f7', '#1f555c', 1.4);
        g.fillStyle = '#1f555c';
        g.font = `700 15px ${FONT}`;
        g.fillText('✓ 已儲存', px + pw / 2, py + 94);
      }
    }
  }

  function renderEffects() {
    // Sparkles
    sparkles.forEach((s) => {
      g.globalAlpha = Math.max(0, s.life / s.maxLife);
      drawStar(s.x, s.y, s.r, s.color, null, 0);
    });
    g.globalAlpha = 1;
    // Floating score popups
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `700 17px ${FONT}`;
    floaters.forEach((f) => {
      g.globalAlpha = Math.max(0, f.life / f.maxLife);
      g.fillStyle = '#1f3436';
      g.fillText(f.text, f.x, f.y);
    });
    g.globalAlpha = 1;

    // Toast prompt inside monitor
    if (toast.t > 0 && toast.text) {
      const scr = layout.scr;
      const tw = Math.min(scr.w - 24, 200);
      const tx = scr.x + (scr.w - tw) / 2;
      const ty = scr.y + scr.h * 0.42;
      g.globalAlpha = Math.min(1, toast.t * 2);
      fillRound(tx, ty, tw, 36, 18, '#1f555c', '#ffffff', 2);
      g.fillStyle = '#ffffff';
      g.font = `700 15px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(toast.text, tx + tw / 2, ty + 18);
      g.globalAlpha = 1;
    }
  }

  function render() {
    if (!layout.scr) return;
    g.clearRect(0, 0, cw, ch);
    drawRoomAndMonitor();
    if (step === 1) renderStep1();
    else if (step === 2) renderStep2();
    else renderStep3();
    renderEffects();
    g.restore(); // closes garden clip started in drawGardenWorld
  }

  // Test hook API
  function getState() {
    return {
      step,
      phase,
      dragging: step === 1 ? s1Dragging : (step === 3 ? (s3DragId !== null || s3HeldId !== null) : false),
      carrotIn,
      avatar: { x: avatar.x, y: avatar.y },
      beetPicked,
      timerLeft: Number(clamp(timerRemaining / TIMER_SECONDS, 0, 1).toFixed(4)),
      running,
      score,
      placed,
      saved
    };
  }

  function setParam(key, value) {
    if (key === 'step') {
      goToStep(value, false);
    } else if (key === 'phase' && (value === 'guess' || value === 'act' || value === 'result')) {
      phase = value;
      renderUI();
    } else if (key === 'guess') {
      guesses[step] = value;
      renderUI();
    } else if (key === 'carrotIn') {
      carrotIn = !!value;
      if (carrotIn) s1Pos = { x: s1Basket.x, y: s1Basket.y - 0.03 };
    } else if (key === 'beetPicked') {
      beetPicked = !!value;
    } else if (key === 'avatar' && value && typeof value === 'object') {
      avatar.x = clamp(Math.round(value.x), 0, GRID_COLS - 1);
      avatar.y = clamp(Math.round(value.y), 0, GRID_ROWS - 1);
      avVis = { x: avatar.x, y: avatar.y };
      avFrom = { x: avatar.x, y: avatar.y };
      avWalkT = 1;
      if (Math.abs(avatar.x - BEET_POS.x) + Math.abs(avatar.y - BEET_POS.y) <= 1) beetPicked = true;
    } else if (key === 'running') {
      running = !!value;
      renderUI();
    } else if (key === 'score') {
      score = Math.max(0, Math.round(Number(value) || 0));
    } else if (key === 'placed') {
      const targetN = clamp(Math.round(Number(value) || 0), 0, 12);
      const counts = { carrot: 0, beet: 0, pea: 0, bean: 0 };
      placed = 0;
      veggies.forEach((v) => {
        if (placed < targetN) {
          v.placed = true;
          v.slotIdx = counts[v.type]++;
          placed++;
        } else {
          v.placed = false;
        }
      });
      if (step === 3 && placed >= 12) endStep3('all');
      renderUI();
    } else if (key === 'saved') {
      saved = !!value;
      renderUI();
    } else if (key === 'timerLeft') {
      const frac = clamp(Number(value) || 0, 0, 1);
      timerRemaining = frac * TIMER_SECONDS;
      if (step === 3 && running && timerRemaining <= 0) endStep3('time');
    } else if (key === 'muted') {
      if (ctx?.audio?.setMuted) ctx.audio.setMuted(!!value);
      else localMuted = !!value;
      updateMuteBtn();
    }
    render();
  }

  function runHook() {
    if (phase === 'guess') {
      const okChoice = STEPS[step].choices.find((c) => c.ok);
      if (okChoice) guesses[step] = okChoice.id;
      phase = 'act';
      renderUI();
    }
    triggerDemo();
    render();
  }

  (window.__labs ||= {})[LAB_ID] = {
    setStep: (n) => goToStep(n, false),
    setParam,
    run: runHook,
    state: getState
  };

  // Initialization
  veggies = makeVeggies(isPoster);
  if (isPoster) {
    step = 3;
    phase = 'act';
    guesses[3] = 'plus';
    running = true;
    timerRemaining = TIMER_SECONDS * 0.72;
    // Showcase one of each type already sorted into baskets/bowls
    const doneTypes = {};
    veggies.forEach((v) => {
      if (!doneTypes[v.type]) {
        doneTypes[v.type] = true;
        v.placed = true;
        v.slotIdx = 0;
        placed++;
        score++;
      }
    });
  }

  const ro = new ResizeObserver(resize);
  ro.observe(stageEl);
  resize();
  renderUI();

  let lastNow = performance.now();
  const offTick = ctx?.onTick ? ctx.onTick((arg) => {
    const now = performance.now();
    let rawDt;
    if (typeof arg === 'number' && arg > 0 && arg < 0.25) {
      rawDt = arg;
    } else {
      rawDt = Math.max(0, (now - lastNow) / 1000);
    }
    lastNow = now;
    const animDt = Math.min(0.05, rawDt);
    const timerDt = Math.min(0.5, rawDt);
    update(animDt, timerDt);
    render();
  }) : null;

  function reset() {
    guesses = { 1: null, 2: null, 3: null };
    goToStep(1, false);
    render();
  }

  function destroy() {
    ro.disconnect();
    if (typeof offTick === 'function') offTick();
    if (audioCtx?.close) audioCtx.close().catch(() => {});
  }

  return { reset, destroy };
}
