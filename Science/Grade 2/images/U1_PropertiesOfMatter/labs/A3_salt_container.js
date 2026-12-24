export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);color:var(--text);font-family:var(--font);line-height:1.45;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab [hidden]{display:none !important}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1 1 0;min-width:44px;min-height:44px}.lab .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px}.lab-stage{width:100%;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none}.lab-panel{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:10px;align-items:stretch}.lab.is-narrow .lab-panel{grid-template-columns:minmax(0,1fr)}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px;min-width:0}.lab-msg{display:flex;flex-direction:column;gap:8px}.lab-step-title{font-size:16px;font-weight:700;color:var(--primary)}.lab-prompt{font-size:16px;font-weight:600;color:var(--text)}.lab-choices{display:flex;flex-direction:column;gap:8px;margin-top:2px}.lab .ck-ui-choice{display:flex;align-items:center;justify-content:flex-start;width:100%;min-height:48px;text-align:left;white-space:normal}.lab-result{display:flex;flex-direction:column;gap:6px;padding:10px 12px;background:var(--primary-soft);border-radius:10px;border-left:4px solid var(--primary)}.lab-res-main{font-size:16px;font-weight:700;color:var(--text)}.lab-res-find{font-size:15px;color:var(--text)}.lab-res-quote{font-size:15px;color:var(--muted)}.lab-ctrl{display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-ctrl-top{display:flex;flex-direction:column;gap:8px}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-sec-wrap{display:flex;flex-direction:column}.lab .ck-ui-op,.lab .ck-ui-sec{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px}.lab .ck-ui-nav{display:flex;gap:8px;width:100%;margin-top:auto}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-width:0;min-height:44px;display:flex;align-items:center;justify-content:center}.lab.is-narrow .lab-ctrl{gap:8px}.lab.is-narrow .lab-ops{flex-direction:row}.lab.is-narrow .lab .ck-ui-op{flex:1 1 0}";
export const html = "<div class=\"lab\" data-lab=\"A3_salt_container\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" role=\"tab\" aria-selected=\"true\" data-step-btn=\"1\" aria-label=\"步驟一 紙袋淋雨\">① 紙袋</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step-btn=\"2\" aria-label=\"步驟二 試試其他容器\">② 容器</button><button type=\"button\" class=\"ck-ui-tab\" role=\"tab\" aria-selected=\"false\" data-step-btn=\"3\" aria-label=\"步驟三 鹽巴跑到哪裡去了\">③ 溶解</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"聲音開關\">🔊</button></div><div class=\"lab-stage\" data-stage><canvas class=\"lab-canvas\" data-canvas aria-label=\"哪個容器最適合裝鹽巴 互動實驗場景\"></canvas></div><div class=\"lab-panel\"><div class=\"lab-msg\" data-msg aria-live=\"polite\"><div class=\"lab-step-title\" data-title></div><div class=\"lab-prompt\" data-prompt></div><div class=\"lab-choices\" data-choices></div><div class=\"lab-result\" data-result hidden><div class=\"lab-res-main\" data-res-main></div><div class=\"lab-res-find\" data-res-find></div><div class=\"lab-res-quote\" data-res-quote></div></div></div><div class=\"lab-ctrl\" data-ctrl><div class=\"lab-ctrl-top\"><div class=\"lab-ops\" data-ops hidden><button type=\"button\" class=\"ck-ui-op\" data-op=\"rain\">🌧️ 下雨</button><button type=\"button\" class=\"ck-ui-op\" data-op=\"demo\">✨ 示範</button></div><div class=\"lab-sec-wrap\" data-sec-wrap hidden><button type=\"button\" class=\"ck-ui-sec\" data-retry>↺ 再試一次</button></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const LAB_ID = 'A3_salt_container';
  const CONTAINERS = ['paper', 'plastic', 'metal', 'cloth'];
  const FONT = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';

  const META = {
    paper: { lines: ['紙袋'], key: '1' },
    plastic: { lines: ['塑膠桶', '（有蓋）'], key: '2' },
    metal: { lines: ['金屬罐', '（有蓋）'], key: '3' },
    cloth: { lines: ['布袋'], key: '4' }
  };

  const STEPS = {
    1: {
      title: '① 紙袋淋雨',
      question: '把紙袋放在雨裡，會怎樣？',
      choices: [
        { id: 'safe', label: '📦 沒事' },
        { id: 'break', label: '💧 濕掉、破掉' }
      ],
      correct: 'break',
      resOk: '猜對了！紙袋爛掉，鹽巴不見了。',
      resNo: '猜錯囉！紙袋爛掉，鹽巴不見了。',
      find: '紙又薄又軟，怕水。',
      quote: '課本說：紙並不是在戶外存放物品的好材料。'
    },
    2: {
      title: '② 試試其他容器',
      question: '哪一個最能讓鹽巴保持乾燥？',
      choices: [
        { id: 'plastic', label: '🪣 塑膠桶（有蓋）' },
        { id: 'cloth', label: '👜 布袋' }
      ],
      correct: 'plastic',
      resOk: '猜對了！塑膠桶和金屬罐不怕水。',
      resNo: '猜錯囉！塑膠桶和金屬罐不怕水。',
      find: '它們又硬又堅固，雨水進不去。',
      quote: '課本說：哪些特性使一種材料成為更好的選擇呢？'
    },
    3: {
      title: '③ 鹽巴跑到哪裡去了？',
      question: '把鹽巴放進水裡攪一攪，鹽巴會怎樣？',
      choices: [
        { id: 'sink', label: '🧂 沉在杯底不變' },
        { id: 'dissolve', label: '✨ 變成很小很小的顆粒，看不見了' }
      ],
      correct: 'dissolve',
      resOk: '猜對了！鹽巴變成很小的顆粒，看不見了。',
      resNo: '猜錯囉！鹽巴變成很小的顆粒，看不見了。',
      find: '鹽巴還在水裡，只是看不見。',
      quote: '課本說：水則會將鹽分解成非常微小的顆粒。'
    }
  };

  const labEl = root.classList?.contains('lab') ? root : root.querySelector('.lab');
  const stageEl = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const g = canvas.getContext('2d');
  const stepBtns = Array.from(root.querySelectorAll('[data-step-btn]'));
  const muteBtn = root.querySelector('[data-mute]');
  const titleEl = root.querySelector('[data-title]');
  const promptEl = root.querySelector('[data-prompt]');
  const choicesEl = root.querySelector('[data-choices]');
  const resultEl = root.querySelector('[data-result]');
  const resMainEl = root.querySelector('[data-res-main]');
  const resFindEl = root.querySelector('[data-res-find]');
  const resQuoteEl = root.querySelector('[data-res-quote]');
  const opsEl = root.querySelector('[data-ops]');
  const rainBtn = root.querySelector('[data-op="rain"]');
  const demoBtn = root.querySelector('[data-op="demo"]');
  const secWrapEl = root.querySelector('[data-sec-wrap]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const motionMQ = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reducedMotion = motionMQ ? motionMQ.matches : false;
  if (motionMQ && motionMQ.addEventListener) {
    motionMQ.addEventListener('change', (e) => { reducedMotion = e.matches; }, { signal: ctx.signal });
  }

  const sound = (() => {
    let localCtx = null;
    let localMuted = false;

    const isMuted = () => {
      const a = ctx?.audio;
      if (a && typeof a.muted === 'boolean') return a.muted;
      if (a && typeof a.isMuted === 'function') return Boolean(a.isMuted());
      return localMuted;
    };

    const setMuted = (v) => {
      localMuted = Boolean(v);
      const a = ctx?.audio;
      if (a && typeof a.setMuted === 'function') a.setMuted(localMuted);
      else if (a && typeof a.muted === 'boolean') {
        try { a.muted = localMuted; } catch (_) {}
      }
    };

    const toggle = () => {
      const a = ctx?.audio;
      if (a && typeof a.toggle === 'function') {
        a.toggle();
        localMuted = isMuted();
      } else {
        setMuted(!isMuted());
      }
      return isMuted();
    };

    const getAc = () => {
      const a = ctx?.audio;
      if (a) {
        if (typeof a.createOscillator === 'function') return a;
        if (a.ctx && typeof a.ctx.createOscillator === 'function') return a.ctx;
        if (a.context && typeof a.context.createOscillator === 'function') return a.context;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!localCtx && AC) localCtx = new AC();
      return localCtx;
    };

    const tone = (f0, dur, type = 'sine', vol = 0.075, f1 = null, delay = 0) => {
      if (isMuted()) return;
      try {
        const ac = getAc();
        if (!ac) return;
        if (ac.state === 'suspended') ac.resume().catch(() => {});
        const t = ac.currentTime + delay;
        const osc = ac.createOscillator();
        const gn = ac.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(f0, t);
        if (f1 !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur);
        gn.gain.setValueAtTime(0.0001, t);
        gn.gain.linearRampToValueAtTime(vol, t + 0.015);
        gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(gn);
        gn.connect(ac.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      } catch (_) {}
    };

    const noise = (dur, freq = 1400, vol = 0.028) => {
      if (isMuted()) return;
      try {
        const ac = getAc();
        if (!ac) return;
        if (ac.state === 'suspended') ac.resume().catch(() => {});
        const len = Math.max(1, Math.floor(ac.sampleRate * dur));
        const buf = ac.createBuffer(1, len, ac.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        const src = ac.createBufferSource();
        src.buffer = buf;
        const flt = ac.createBiquadFilter();
        flt.type = 'bandpass';
        flt.frequency.value = freq;
        flt.Q.value = 1.1;
        const gn = ac.createGain();
        const t = ac.currentTime;
        gn.gain.setValueAtTime(0.0001, t);
        gn.gain.linearRampToValueAtTime(vol, t + 0.02);
        gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(flt);
        flt.connect(gn);
        gn.connect(ac.destination);
        src.start(t);
      } catch (_) {}
    };

    return {
      isMuted,
      toggle,
      click: () => tone(520, 0.06, 'triangle', 0.055, 380),
      pop: () => tone(330, 0.11, 'sine', 0.085, 620),
      ding: () => {
        tone(880, 0.18, 'sine', 0.075, null, 0);
        tone(1320, 0.28, 'sine', 0.065, null, 0.09);
      },
      clink: () => {
        const f = 1480 + Math.random() * 480;
        tone(f, 0.12, 'sine', 0.04, f * 0.96);
      },
      plop: () => tone(420 + Math.random() * 140, 0.07, 'sine', 0.03, 250),
      rain: () => noise(0.055, 1650 + Math.random() * 900, 0.02),
      swish: () => noise(0.085, 620 + Math.random() * 260, 0.024),
      rip: () => noise(0.18, 920, 0.048),
      pour: () => noise(0.24, 2400, 0.032),
      destroy: () => {
        if (localCtx) {
          localCtx.close().catch(() => {});
          localCtx = null;
        }
      }
    };
  })();

  const freshStepRec = () => ({ phase: 'guess', guess: null });
  let stepData = { 1: freshStepRec(), 2: freshStepRec(), 3: freshStepRec() };
  let step = 1;
  let outside = null;
  let saltLeft = { paper: 5, plastic: 5, metal: 5, cloth: 5 };
  let wet = { paper: 0, plastic: 0, metal: 0, cloth: 0 };
  let damage = { paper: 0, plastic: 0, metal: 0, cloth: 0 };
  let tried = [];
  let step2Tried = [];

  let rainActive = false;
  let rainTimer = 0;
  let rainDuration = 3.2;
  let rainStartSalt = 5;
  let rainSoundCd = 0;
  let rainSpawnCd = 0;
  let puddleLevel = 0;
  let shakeTime = 0;

  let saltAdded = false;
  let stirred = 0;
  let stirFloat = 0;
  let stirAngle = 0;
  let spoonPos = { x: 0, y: 0, angle: -0.35 };
  let pourAnim = 0;
  let swirlSpeed = 0;
  let swishCd = 0;
  let saltParticles = [];

  let time = 0;
  let dpr = 1;
  let vw = 600;
  let vh = 375;
  let isNarrow = false;
  let posterFrozen = false;
  let mayaMood = 'normal';
  let mayaMoodTimer = 0;
  let raindrops = [];
  let splashes = [];
  let drips = [];
  let sparkles = [];
  let washGrains = [];

  let drag = null;
  let moveAnim = null;
  let demo = null;
  let layout = null;
  let unsubTick = null;
  let resizeObs = null;
  let lastTs = null;

  function initSaltParticles() {
    saltParticles = [];
    for (let i = 0; i < 42; i++) {
      saltParticles.push({
        baseAngle: Math.random() * Math.PI * 2,
        r: 0.14 + Math.random() * 0.78,
        yNorm: 0.12 + Math.random() * 0.76,
        sinkX: (Math.random() - 0.5) * 0.68,
        sinkY: 0.76 + Math.random() * 0.16,
        phase: Math.random() * Math.PI * 2,
        size: 0.75 + Math.random() * 0.65
      });
    }
  }
  initSaltParticles();

  function addUnique(arr, id) {
    if (!arr.includes(id)) arr.push(id);
  }

  function spawnSparkles(cx, cy, count = 12, radius = 48) {
    if (reducedMotion) count = Math.min(count, 6);
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = (radius * 0.7) + Math.random() * radius;
      sparkles.push({
        x: cx + Math.cos(a) * 6,
        y: cy + Math.sin(a) * 6,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 12,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.35,
        size: 3.5 + Math.random() * 3.5
      });
    }
  }

  function spawnSplash(x, y, kind) {
    const n = kind === 'metal' ? 4 : kind === 'plastic' ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI * (0.18 + Math.random() * 0.64);
      const sp = (kind === 'metal' ? 95 : kind === 'plastic' ? 78 : 42) + Math.random() * 48;
      splashes.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 0,
        maxLife: kind === 'metal' ? 0.34 : 0.28,
        kind
      });
    }
  }

  function spawnWashGrain(x, y) {
    washGrains.push({
      x: x + (Math.random() - 0.5) * 14,
      y,
      vx: (Math.random() - 0.5) * 34,
      vy: 38 + Math.random() * 36,
      size: 3 + Math.random() * 2.5,
      life: 0,
      maxLife: 0.9 + Math.random() * 0.4
    });
  }

  function computeLayout(w, h) {
    const narrow = w < 560;
    if (step === 3) {
      if (narrow) {
        const cupW = Math.min(126, Math.max(96, w * 0.34));
        const cupH = Math.min(150, Math.max(108, h * 0.43));
        const cupX = w * 0.32;
        const cupY = h * 0.80;
        const lensR = Math.min(62, Math.max(46, Math.min(w * 0.165, h * 0.18)));
        return {
          narrow,
          step: 3,
          tableY: cupY - 4,
          maya: { x: w * 0.13, y: h * 0.24, s: Math.min(0.62, w / 560) },
          cup: { x: cupX, y: cupY, w: cupW, h: cupH, waterTop: cupY - cupH * 0.72 },
          scoopHome: { x: cupX + cupW * 0.38, y: Math.max(54, cupY - cupH - 36) },
          lens: { x: w * 0.75, y: h * 0.54, r: lensR }
        };
      }
      const cupW = Math.min(168, Math.max(122, w * 0.22));
      const cupH = Math.min(220, Math.max(150, h * 0.49));
      const cupX = w * 0.43;
      const cupY = h * 0.81;
      const lensR = Math.min(82, Math.max(60, h * 0.185));
      return {
        narrow,
        step: 3,
        tableY: cupY - 6,
        maya: { x: w * 0.135, y: h * 0.79, s: Math.min(1.02, h / 390) },
        cup: { x: cupX, y: cupY, w: cupW, h: cupH, waterTop: cupY - cupH * 0.72 },
        scoopHome: { x: cupX + cupW * 0.62, y: Math.max(72, cupY - cupH - 22) },
        lens: { x: w * 0.79, y: h * 0.50, r: lensR }
      };
    }

    if (narrow) {
      const shelfPad = 6;
      const shelfW = w - shelfPad * 2;
      const slotW = shelfW / 4;
      const shelfTop = h * (step === 2 ? 0.695 : 0.735);
      const cw = Math.min(48, Math.max(36, slotW * 0.52));
      const ch = Math.min(50, Math.max(38, h * 0.14));
      const slots = {};
      CONTAINERS.forEach((id, i) => {
        slots[id] = { x: shelfPad + slotW * (i + 0.5), y: shelfTop, w: cw, h: ch, slotW };
      });
      const outW = w * 0.48;
      const outH = h * 0.26;
      const outX = w * 0.73;
      const outY = h * 0.47;
      return {
        narrow,
        step,
        cloudY: Math.max(28, h * 0.115),
        house: { x: 8, y: h * 0.18, w: w * 0.43, h: h * 0.35 },
        maya: { x: w * 0.23, y: h * 0.515, s: Math.min(0.76, h / 415) },
        outdoor: { x: outX, y: outY, padX: w * 0.50, padY: outY - outH * 0.62, padW: outW, padH: outH, objY: outY - 4 },
        shelf: { x: shelfPad, y: shelfTop, w: shelfW, h: h - shelfTop - 4 },
        slots,
        labelY1: shelfTop + 20,
        labelY2: shelfTop + 38,
        meterY: shelfTop + 50,
        meterBox: w < 350 ? 8 : 9,
        meterGap: 3
      };
    }

    const shelfPad = Math.max(10, w * 0.02);
    const shelfW = w * 0.60;
    const slotW = shelfW / 4;
    const shelfTop = h * (step === 2 ? 0.745 : 0.785);
    const cw = Math.min(64, Math.max(46, slotW * 0.56));
    const ch = Math.min(66, Math.max(48, h * 0.155));
    const slots = {};
    CONTAINERS.forEach((id, i) => {
      slots[id] = { x: shelfPad + slotW * (i + 0.5), y: shelfTop, w: cw, h: ch, slotW };
    });
    const padX = w * 0.655;
    const padW = w * 0.315;
    const padY = h * 0.57;
    const padH = h * 0.30;
    return {
      narrow,
      step,
      cloudY: Math.max(40, h * 0.125),
      house: { x: shelfPad + 4, y: h * 0.15, w: w * 0.52, h: h * 0.44 },
      maya: { x: shelfPad + w * 0.22, y: h * 0.585, s: Math.min(1.06, h / 400) },
      outdoor: { x: padX + padW * 0.5, y: padY + padH * 0.62, padX, padY, padW, padH, objY: padY + padH * 0.62 },
      shelf: { x: shelfPad, y: shelfTop, w: shelfW, h: h - shelfTop - 6 },
      slots,
      labelY1: shelfTop + 21,
      labelY2: shelfTop + 40,
      meterY: shelfTop + 53,
      meterBox: 10,
      meterGap: 3
    };
  }

  function resize() {
    const rect = stageEl.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width || labEl.clientWidth || 600));
    isNarrow = w < 560;
    labEl.classList.toggle('is-narrow', isNarrow);
    const ratio = isNarrow ? 1.1 : 1.6;
    const h = Math.round(Math.max(240, Math.min(480, w / ratio)));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = w;
    vh = h;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    layout = computeLayout(w, h);
    if (step === 3 && !drag && !demo) {
      spoonPos.x = saltAdded ? layout.cup.x : layout.scoopHome.x;
      spoonPos.y = saltAdded ? layout.cup.waterTop + 14 : layout.scoopHome.y;
    }
    draw();
  }

  function getContainerPos(id) {
    if (drag && drag.kind === 'container' && drag.id === id) {
      return { x: drag.x, y: drag.y };
    }
    if (moveAnim && moveAnim.id === id) {
      const p = Math.min(1, moveAnim.t / moveAnim.dur);
      const e = 1 - Math.pow(1 - p, 3);
      return {
        x: moveAnim.x0 + (moveAnim.x1 - moveAnim.x0) * e,
        y: moveAnim.y0 + (moveAnim.y1 - moveAnim.y0) * e - Math.sin(p * Math.PI) * 34
      };
    }
    if (outside === id) {
      return { x: layout.outdoor.x, y: layout.outdoor.objY };
    }
    const sl = layout.slots[id];
    return { x: sl.x, y: sl.y };
  }

  function getContainerBox(id) {
    const pos = getContainerPos(id);
    const sl = layout.slots[id];
    const scale = outside === id ? (layout.narrow ? 1.18 : 1.16) : 1;
    return { x: pos.x, y: pos.y, w: sl.w * scale, h: sl.h * scale };
  }

  function syncUI() {
    const rec = stepData[step];
    const info = STEPS[step];

    stepBtns.forEach((b) => {
      const n = Number(b.dataset.stepBtn);
      const active = n === step;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });

    muteBtn.textContent = sound.isMuted() ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', sound.isMuted() ? '開啟聲音' : '靜音');

    titleEl.textContent = info.title;
    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;

    if (rec.phase === 'guess') {
      promptEl.textContent = info.question;
      choicesEl.hidden = false;
      resultEl.hidden = true;
      opsEl.hidden = true;
      secWrapEl.hidden = true;
      choicesEl.innerHTML = '';
      info.choices.forEach((ch) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ck-ui-choice' + (rec.guess === ch.id ? ' is-selected' : '');
        btn.textContent = ch.label;
        btn.dataset.choice = ch.id;
        btn.addEventListener('click', () => {
          posterFrozen = false;
          sound.click();
          rec.guess = ch.id;
          rec.phase = 'act';
          mayaMood = 'normal';
          syncUI();
        }, { signal: ctx.signal });
        choicesEl.appendChild(btn);
      });
      return;
    }

    choicesEl.hidden = true;
    opsEl.hidden = false;
    secWrapEl.hidden = false;

    if (step === 1 || step === 2) {
      rainBtn.hidden = false;
      rainBtn.disabled = !outside || rainActive || Boolean(demo);
      rainBtn.classList.toggle('is-on', rainActive);
      demoBtn.disabled = rainActive || Boolean(demo);
    } else {
      rainBtn.hidden = true;
      demoBtn.disabled = Boolean(demo) || stirred >= 100;
    }

    if (rec.phase === 'result') {
      promptEl.textContent = step === 2 && step2Tried.length < 4
        ? '也可以再拖別的容器試試看！'
        : '觀察完成！';
      resultEl.hidden = false;
      const right = rec.guess === info.correct;
      resMainEl.textContent = right ? info.resOk : info.resNo;
      resFindEl.textContent = info.find;
      resQuoteEl.textContent = info.quote;
    } else {
      resultEl.hidden = true;
      if (step === 1) {
        if (rainActive) promptEl.textContent = '雨正在下，仔細觀察紙袋！';
        else if (outside === 'paper') promptEl.textContent = '按「下雨」，看看紙袋會怎樣！';
        else promptEl.textContent = '把紙袋拖到戶外，再按「下雨」。';
      } else if (step === 2) {
        if (rainActive) promptEl.textContent = '仔細觀察，雨水進得去嗎？';
        else if (outside && step2Tried.includes(outside)) promptEl.textContent = '再拖另一個容器到戶外試試看！';
        else if (outside) promptEl.textContent = '按「下雨」，看看鹽巴會不會少！';
        else if (step2Tried.length === 1) promptEl.textContent = '再拖另一個容器到戶外試試看！';
        else promptEl.textContent = '把容器拖到戶外，再按「下雨」。';
      } else {
        promptEl.textContent = saltAdded ? '用湯匙在水裡畫圈攪拌！' : '把鹽巴拖進水杯裡！';
      }
    }
  }

  function startRain() {
    if (step > 2 || stepData[step].phase === 'guess' || !outside || rainActive) return;
    posterFrozen = false;
    rainActive = true;
    rainTimer = 0;
    rainStartSalt = saltLeft[outside];
    if (outside === 'paper') {
      rainDuration = saltLeft.paper > 0 ? 3.2 : 1.6;
    } else if (outside === 'cloth') {
      rainDuration = saltLeft.cloth > 1 ? 4.4 : 2.2;
    } else {
      rainDuration = 2.3;
    }
    mayaMood = 'normal';
    mayaMoodTimer = 0;
    syncUI();
  }

  function finishRain() {
    rainActive = false;
    const id = outside;
    if (!id) return;
    addUnique(tried, id);
    if (step === 2) addUnique(step2Tried, id);

    if (id === 'paper' || id === 'cloth') {
      mayaMood = 'worried';
      mayaMoodTimer = 3.0;
    } else {
      mayaMood = 'happy';
      mayaMoodTimer = 3.0;
      const box = getContainerBox(id);
      spawnSparkles(box.x, box.y - box.h * 0.55, 10, 44);
    }

    if (step === 1 && id === 'paper') {
      stepData[1].phase = 'result';
      if (stepData[1].guess === STEPS[1].correct) {
        sound.ding();
        spawnSparkles(layout.maya.x, layout.maya.y - 68 * layout.maya.s, 14, 52);
      } else {
        sound.pop();
      }
    } else if (step === 2 && step2Tried.length >= 2 && stepData[2].phase !== 'result') {
      stepData[2].phase = 'result';
      if (stepData[2].guess === STEPS[2].correct) {
        sound.ding();
        spawnSparkles(layout.maya.x, layout.maya.y - 68 * layout.maya.s, 14, 52);
      } else {
        sound.pop();
      }
    }
    syncUI();
  }

  function moveContainerTo(id, targetOutside) {
    if (!layout || step > 2) return;
    const from = getContainerPos(id);
    if (targetOutside && outside && outside !== id) {
      moveAnim = null;
      outside = id;
      moveAnim = { id, x0: from.x, y0: from.y, x1: layout.outdoor.x, y1: layout.outdoor.objY, t: 0, dur: 0.42 };
    } else if (targetOutside) {
      outside = id;
      moveAnim = { id, x0: from.x, y0: from.y, x1: layout.outdoor.x, y1: layout.outdoor.objY, t: 0, dur: 0.42 };
    } else {
      if (outside === id) outside = null;
      const sl = layout.slots[id];
      moveAnim = { id, x0: from.x, y0: from.y, x1: sl.x, y1: sl.y, t: 0, dur: 0.36 };
    }
    sound.pop();
    syncUI();
  }

  function startDemo() {
    if (stepData[step].phase === 'guess') return;
    posterFrozen = false;
    sound.click();

    if (step === 1) {
      if (rainActive || demo) return;
      if (saltLeft.paper === 0) {
        saltLeft.paper = 5;
        wet.paper = 0;
        damage.paper = 0;
        puddleLevel = 0;
        outside = null;
      }
      if (outside !== 'paper') {
        moveContainerTo('paper', true);
        demo = { step: 1, stage: 'waitMove', t: 0 };
      } else {
        startRain();
      }
      syncUI();
      return;
    }

    if (step === 2) {
      if (rainActive || demo) return;
      const order = ['cloth', 'plastic', 'metal', 'paper'];
      const pick = order.find((id) => !step2Tried.includes(id)) || order[0];
      if (outside !== pick) {
        moveContainerTo(pick, true);
        demo = { step: 2, stage: 'waitMove', t: 0 };
      } else {
        startRain();
      }
      syncUI();
      return;
    }

    if (demo || stirred >= 100) return;
    if (!saltAdded) {
      demo = { step: 3, stage: 'pour', t: 0, x0: spoonPos.x, y0: spoonPos.y };
    } else {
      demo = { step: 3, stage: 'stir', t: 0 };
    }
    syncUI();
  }

  function resetCurrentStep() {
    posterFrozen = false;
    rainActive = false;
    moveAnim = null;
    demo = null;
    drag = null;
    raindrops = [];
    splashes = [];
    drips = [];
    washGrains = [];
    sparkles = [];
    shakeTime = 0;
    mayaMood = 'normal';

    stepData[step] = freshStepRec();
    if (step === 1) {
      outside = null;
      saltLeft.paper = 5;
      wet.paper = 0;
      damage.paper = 0;
      puddleLevel = 0;
      tried = tried.filter((id) => id !== 'paper');
    } else if (step === 2) {
      outside = null;
      saltLeft = { paper: 5, plastic: 5, metal: 5, cloth: 5 };
      wet = { paper: 0, plastic: 0, metal: 0, cloth: 0 };
      damage = { paper: 0, plastic: 0, metal: 0, cloth: 0 };
      puddleLevel = 0;
      step2Tried = [];
      tried = [];
    } else {
      saltAdded = false;
      stirred = 0;
      stirFloat = 0;
      stirAngle = 0;
      pourAnim = 0;
      swirlSpeed = 0;
      initSaltParticles();
      if (layout) {
        spoonPos.x = layout.scoopHome.x;
        spoonPos.y = layout.scoopHome.y;
      }
    }
    syncUI();
    draw();
  }

  function goStep(n) {
    const next = Math.max(1, Math.min(3, Number(n) || 1));
    posterFrozen = false;
    rainActive = false;
    moveAnim = null;
    demo = null;
    drag = null;
    raindrops = [];
    splashes = [];
    drips = [];
    washGrains = [];
    sparkles = [];
    shakeTime = 0;
    outside = null;
    mayaMood = 'normal';
    step = next;
    layout = computeLayout(vw, vh);
    if (step === 3) {
      spoonPos.x = saltAdded ? layout.cup.x : layout.scoopHome.x;
      spoonPos.y = saltAdded ? layout.cup.waterTop + 14 : layout.scoopHome.y;
    }
    syncUI();
    draw();
  }

  function resetAll() {
    posterFrozen = false;
    stepData = { 1: freshStepRec(), 2: freshStepRec(), 3: freshStepRec() };
    step = 1;
    outside = null;
    saltLeft = { paper: 5, plastic: 5, metal: 5, cloth: 5 };
    wet = { paper: 0, plastic: 0, metal: 0, cloth: 0 };
    damage = { paper: 0, plastic: 0, metal: 0, cloth: 0 };
    tried = [];
    step2Tried = [];
    rainActive = false;
    rainTimer = 0;
    puddleLevel = 0;
    shakeTime = 0;
    saltAdded = false;
    stirred = 0;
    stirFloat = 0;
    stirAngle = 0;
    pourAnim = 0;
    swirlSpeed = 0;
    raindrops = [];
    splashes = [];
    drips = [];
    washGrains = [];
    sparkles = [];
    moveAnim = null;
    demo = null;
    drag = null;
    mayaMood = 'normal';
    initSaltParticles();
    layout = computeLayout(vw, vh);
    syncUI();
    draw();
  }

  function applyPosterMode() {
    posterFrozen = true;
    step = 2;
    stepData[2] = { phase: 'act', guess: 'plastic' };
    outside = 'plastic';
    saltLeft = { paper: 1, plastic: 5, metal: 5, cloth: 3 };
    wet = { paper: 0.92, plastic: 0.35, metal: 0, cloth: 0.68 };
    damage = { paper: 0.85, plastic: 0, metal: 0, cloth: 0 };
    tried = ['paper', 'cloth', 'plastic'];
    step2Tried = ['cloth', 'plastic'];
    rainActive = true;
    puddleLevel = 0.72;
    mayaMood = 'happy';
    layout = computeLayout(vw, vh);
    raindrops = [];
    splashes = [];
    for (let i = 0; i < 22; i++) {
      raindrops.push({
        x: layout.outdoor.padX + 10 + Math.random() * (layout.outdoor.padW - 20),
        y: layout.cloudY + 26 + Math.random() * (layout.outdoor.objY - layout.cloudY - 40),
        vy: 330 + Math.random() * 90,
        len: 14 + Math.random() * 8
      });
    }
    const bx = getContainerBox('plastic');
    spawnSplash(bx.x - 10, bx.y - bx.h * 0.92, 'plastic');
    spawnSplash(bx.x + 12, bx.y - bx.h * 0.92, 'plastic');
    spawnSparkles(bx.x, bx.y - bx.h * 0.8, 7, 36);
    syncUI();
    draw();
  }

  function rr(x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rad, y);
    g.arcTo(x + w, y, x + w, y + h, rad);
    g.arcTo(x + w, y + h, x, y + h, rad);
    g.arcTo(x, y + h, x, y, rad);
    g.arcTo(x, y, x + w, y, rad);
    g.closePath();
  }

  function drawPill(text, cx, cy, bg = 'rgba(255,255,255,0.9)', fg = '#1f3436', stroke = '#d7e6e8') {
    g.save();
    g.font = `700 15px ${FONT}`;
    const tw = g.measureText(text).width;
    const pw = tw + 14;
    const ph = 24;
    rr(cx - pw / 2, cy - ph / 2, pw, ph, 12);
    g.fillStyle = bg;
    g.fill();
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = 1.2;
      g.stroke();
    }
    g.fillStyle = fg;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, cx, cy + 0.5);
    g.restore();
  }

  function drawCloud(cx, cy, scale, dark) {
    g.save();
    g.translate(cx, cy);
    g.scale(scale, scale);
    const fillTop = dark ? '#7e9aa8' : '#f7fbfc';
    const fillBot = dark ? '#5b7685' : '#b7cfd6';
    const cg = g.createLinearGradient(0, -28, 0, 22);
    cg.addColorStop(0, fillTop);
    cg.addColorStop(1, fillBot);
    g.fillStyle = cg;
    g.beginPath();
    g.arc(-34, 4, 20, 0, Math.PI * 2);
    g.arc(-10, -8, 25, 0, Math.PI * 2);
    g.arc(20, -4, 23, 0, Math.PI * 2);
    g.arc(40, 6, 17, 0, Math.PI * 2);
    g.fill();
    rr(-42, 0, 86, 22, 11);
    g.fill();
    g.fillStyle = dark ? 'rgba(210,228,236,0.22)' : 'rgba(255,255,255,0.6)';
    g.beginPath();
    g.arc(-12, -14, 14, Math.PI, Math.PI * 1.9);
    g.fill();
    g.restore();
  }

  function drawGrass(x, y, s, phase) {
    const sway = Math.sin(time * 2.1 + phase) * 3.5 * s;
    g.save();
    g.strokeStyle = '#6da068';
    g.lineWidth = Math.max(1.8, 2.2 * s);
    g.lineCap = 'round';
    [-5, 0, 5].forEach((ox, i) => {
      g.beginPath();
      g.moveTo(x + ox * s, y);
      g.quadraticCurveTo(x + ox * s + sway * (0.7 + i * 0.15), y - 9 * s, x + (ox + sway * 1.1) * s, y - (13 + (i === 1 ? 4 : 0)) * s);
      g.stroke();
    });
    g.restore();
  }

  function drawMaya(cx, footY, scale, opts = {}) {
    const bust = Boolean(opts.bust);
    const breath = Math.sin(time * 2.4) * 1.4;
    const blinkCycle = time % 3.6;
    const isBlinking = blinkCycle > 3.43;

    g.save();
    g.translate(cx, footY);
    g.scale(scale, scale);

    if (!bust) {
      g.fillStyle = 'rgba(31,52,54,0.16)';
      g.beginPath();
      g.ellipse(0, 2, 22, 5.5, 0, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#c9926b';
      g.fillRect(-10, -24, 6.5, 16);
      g.fillRect(3.5, -24, 6.5, 16);

      [-7, 7].forEach((bx) => {
        g.fillStyle = '#d65249';
        rr(bx - 7, -14, 14, 14, 5);
        g.fill();
        rr(bx - 7, -5, 17, 6, 3);
        g.fill();
        g.fillStyle = '#8d302b';
        g.fillRect(bx - 7, -1.5, 17, 2.5);
        g.fillStyle = 'rgba(255,255,255,0.45)';
        g.beginPath();
        g.arc(bx - 2.5, -9, 2, 0, Math.PI * 2);
        g.fill();
      });

      const cg = g.createLinearGradient(-22, -68, 22, -18);
      cg.addColorStop(0, '#fae072');
      cg.addColorStop(0.55, '#f4c542');
      cg.addColorStop(1, '#d89e26');
      g.fillStyle = cg;
      g.beginPath();
      g.moveTo(-16, -64 + breath);
      g.lineTo(16, -64 + breath);
      g.lineTo(27, -20);
      g.quadraticCurveTo(0, -14, -27, -20);
      g.closePath();
      g.fill();
      g.strokeStyle = '#c48a1e';
      g.lineWidth = 1.6;
      g.stroke();

      g.fillStyle = '#f2be39';
      rr(-24, -60 + breath, 10, 26, 5);
      g.fill();
      rr(14, -60 + breath, 10, 26, 5);
      g.fill();

      g.fillStyle = '#c9926b';
      g.beginPath();
      g.arc(-19, -32 + breath, 4.5, 0, Math.PI * 2);
      g.arc(19, -32 + breath, 4.5, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#5c4119';
      [-52, -40, -29].forEach((by) => {
        g.beginPath();
        g.arc(0, by + breath, 2.1, 0, Math.PI * 2);
        g.fill();
      });

      g.fillStyle = '#e5b02c';
      rr(-18, -69 + breath, 36, 9, 4.5);
      g.fill();
    } else {
      const cg = g.createLinearGradient(-22, -20, 22, 10);
      cg.addColorStop(0, '#fae072');
      cg.addColorStop(1, '#dc9e28');
      g.fillStyle = cg;
      g.beginPath();
      g.moveTo(-22, 6);
      g.quadraticCurveTo(-20, -22 + breath, 0, -22 + breath);
      g.quadraticCurveTo(20, -22 + breath, 22, 6);
      g.closePath();
      g.fill();
    }

    const headY = bust ? -42 + breath : -86 + breath;

    g.fillStyle = '#262020';
    [-19, 19].forEach((hx) => {
      g.beginPath();
      g.arc(hx, headY - 14, 11, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#e87a68';
      g.beginPath();
      g.arc(hx * 0.72, headY - 9, 4, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#262020';
    });

    g.beginPath();
    g.arc(0, headY - 4, 22.5, Math.PI * 0.85, Math.PI * 2.15);
    g.fill();

    g.fillStyle = '#c9926b';
    g.beginPath();
    g.arc(0, headY, 19, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#262020';
    [-14, -6, 2, 10, 16].forEach((fx, i) => {
      g.beginPath();
      g.arc(fx, headY - 13 + (i % 2) * 2.2, 6.2, 0, Math.PI * 2);
      g.fill();
    });

    g.fillStyle = 'rgba(232,126,112,0.42)';
    g.beginPath();
    g.ellipse(-10, headY + 5, 4.5, 2.8, 0, 0, Math.PI * 2);
    g.ellipse(10, headY + 5, 4.5, 2.8, 0, 0, Math.PI * 2);
    g.fill();

    g.strokeStyle = '#231c1b';
    g.fillStyle = '#231c1b';
    g.lineWidth = 2.1;
    g.lineCap = 'round';
    if (isBlinking || mayaMood === 'happy') {
      [-7, 7].forEach((ex) => {
        g.beginPath();
        if (mayaMood === 'happy') {
          g.arc(ex, headY + 1, 3.6, Math.PI * 1.1, Math.PI * 1.9);
        } else {
          g.moveTo(ex - 3.5, headY);
          g.lineTo(ex + 3.5, headY);
        }
        g.stroke();
      });
    } else {
      [-7, 7].forEach((ex) => {
        g.beginPath();
        g.arc(ex, headY, 3.1, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath();
        g.arc(ex + 1, headY - 1.1, 1.1, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#231c1b';
      });
    }

    if (mayaMood === 'worried') {
      g.strokeStyle = '#231c1b';
      g.lineWidth = 1.7;
      g.beginPath();
      g.moveTo(-10, headY - 6); g.lineTo(-4, headY - 8.5);
      g.moveTo(10, headY - 6); g.lineTo(4, headY - 8.5);
      g.stroke();
      g.beginPath();
      g.arc(0, headY + 8.5, 3, 0, Math.PI * 2);
      g.fillStyle = '#6f2e28';
      g.fill();
    } else {
      g.strokeStyle = '#6f2e28';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(0, headY + 4.5, mayaMood === 'happy' ? 5.6 : 4.2, Math.PI * 0.12, Math.PI * 0.88);
      g.stroke();
    }

    g.restore();
  }

  function drawSaltHeap(x, y, w, h, leftRatio) {
    if (leftRatio <= 0) return;
    const count = Math.max(2, Math.round(leftRatio * 9));
    g.save();
    for (let i = 0; i < count; i++) {
      const fx = ((i % 4) / 3 - 0.5) * w * 0.72;
      const fy = -Math.floor(i / 4) * h * 0.25 - (i % 2) * 1.5;
      const sz = Math.max(3.5, Math.min(5.8, w * 0.13));
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#c5d7db';
      g.lineWidth = 0.8;
      g.fillRect(x + fx - sz / 2, y + fy - sz / 2, sz, sz);
      g.strokeRect(x + fx - sz / 2, y + fy - sz / 2, sz, sz);
    }
    g.restore();
  }

  function drawContainer(id, cx, footY, w, h, isDimmed) {
    const wt = wet[id] || 0;
    const dmg = damage[id] || 0;
    const left = saltLeft[id];
    const shake = (!reducedMotion && shakeTime > 0 && outside === id)
      ? Math.sin(time * 52) * 2.2
      : 0;

    g.save();
    if (isDimmed) g.globalAlpha = 0.55;
    g.translate(cx + shake, footY);

    g.fillStyle = 'rgba(31,52,54,0.16)';
    g.beginPath();
    g.ellipse(0, 1.5, w * 0.52, Math.max(4, h * 0.11), 0, 0, Math.PI * 2);
    g.fill();

    if (id === 'paper') {
      const sag = wt * 0.14;
      const topW = w * (0.86 + sag * 0.6);
      const botW = w * (0.94 + sag * 0.5);
      const curH = h * (1 - wt * 0.14);
      const r1 = Math.round(216 - wt * 106);
      const g1 = Math.round(179 - wt * 96);
      const b1 = Math.round(132 - wt * 78);
      const r2 = Math.round(188 - wt * 96);
      const g2 = Math.round(145 - wt * 82);
      const b2 = Math.round(96 - wt * 62);

      if (left > 0) drawSaltHeap(0, -curH + 2, topW * 0.8, 14, left / 5);

      const pg = g.createLinearGradient(-w / 2, -curH, w / 2, 0);
      pg.addColorStop(0, `rgb(${r1},${g1},${b1})`);
      pg.addColorStop(1, `rgb(${r2},${g2},${b2})`);
      g.fillStyle = pg;
      g.beginPath();
      g.moveTo(-topW / 2, -curH + sag * 18);
      g.lineTo(-topW / 4, -curH - 3 + sag * 16);
      g.lineTo(0, -curH + 2 + sag * 22);
      g.lineTo(topW / 4, -curH - 3 + sag * 14);
      g.lineTo(topW / 2, -curH + sag * 18);
      g.quadraticCurveTo(w * (0.5 + sag * 0.5), -curH * 0.45, botW / 2, 0);
      g.quadraticCurveTo(0, wt * 4, -botW / 2, 0);
      g.quadraticCurveTo(-w * (0.5 + sag * 0.5), -curH * 0.45, -topW / 2, -curH + sag * 18);
      g.closePath();
      g.fill();
      g.strokeStyle = `rgb(${Math.max(40, r2 - 38)},${Math.max(30, g2 - 34)},${Math.max(20, b2 - 26)})`;
      g.lineWidth = 1.5;
      g.stroke();

      g.fillStyle = 'rgba(0,0,0,0.08)';
      g.beginPath();
      g.moveTo(w * 0.24, -curH + 4);
      g.lineTo(w * 0.28, 0);
      g.lineTo(botW / 2, 0);
      g.lineTo(topW / 2, -curH + sag * 18);
      g.closePath();
      g.fill();

      if (wt > 0.05) {
        g.fillStyle = `rgba(60,40,22,${Math.min(0.45, wt * 0.45)})`;
        g.beginPath();
        g.ellipse(-w * 0.14, -curH * 0.72, w * 0.28 * wt, curH * 0.28 * wt, 0.2, 0, Math.PI * 2);
        g.ellipse(w * 0.14, -curH * 0.54, w * 0.24 * wt, curH * 0.22 * wt, -0.3, 0, Math.PI * 2);
        g.fill();
      }

      if (dmg > 0.45) {
        const ts = Math.min(1, (dmg - 0.45) / 0.45);
        g.fillStyle = '#3d2818';
        g.beginPath();
        g.moveTo(-w * 0.08 * ts, -3);
        g.lineTo(-w * 0.18 * ts, -curH * 0.22 * ts - 2);
        g.lineTo(w * 0.04 * ts, -curH * 0.12 * ts - 4);
        g.lineTo(w * 0.18 * ts, -curH * 0.26 * ts);
        g.lineTo(w * 0.24 * ts, -1);
        g.closePath();
        g.fill();
        g.fillStyle = `rgb(${r2},${g2},${b2})`;
        g.beginPath();
        g.moveTo(-w * 0.08 * ts, -3);
        g.lineTo(w * 0.18 * ts, -1);
        g.lineTo(w * 0.08 * ts, 5 * ts);
        g.closePath();
        g.fill();
      }
    } else if (id === 'plastic') {
      const topW = w * 0.96;
      const botW = w * 0.76;
      const lidH = Math.max(8, h * 0.17);

      g.strokeStyle = '#255c63';
      g.lineWidth = Math.max(2, w * 0.055);
      g.beginPath();
      g.arc(0, -h + lidH + 3, topW * 0.48, Math.PI * 0.08, Math.PI * 0.92, true);
      g.stroke();

      const bg = g.createLinearGradient(-topW / 2, 0, topW / 2, 0);
      bg.addColorStop(0, '#5bb5bf');
      bg.addColorStop(0.32, '#4097a2');
      bg.addColorStop(1, '#296c75');
      g.fillStyle = bg;
      g.beginPath();
      g.moveTo(-topW / 2, -h + lidH);
      g.lineTo(topW / 2, -h + lidH);
      g.lineTo(botW / 2, 0);
      g.lineTo(-botW / 2, 0);
      g.closePath();
      g.fill();
      g.strokeStyle = '#1f555c';
      g.lineWidth = 1.4;
      g.stroke();

      const winW = w * 0.46;
      const winH = h * 0.46;
      const winY = -h * 0.16 - winH;
      rr(-winW / 2, winY, winW, winH, 4);
      g.fillStyle = '#e5f2f4';
      g.fill();
      g.strokeStyle = '#1f555c';
      g.lineWidth = 1;
      g.stroke();
      const fillH = winH * (left / 5);
      if (fillH > 0) {
        rr(-winW / 2 + 1.5, winY + winH - fillH + 1, winW - 3, fillH - 2, 2.5);
        g.fillStyle = '#ffffff';
        g.fill();
        g.fillStyle = '#c8dcdf';
        for (let i = 0; i < left; i++) {
          const gy = winY + winH - 5 - i * (winH * 0.17);
          g.fillRect(-winW * 0.25, gy, 3, 3);
          g.fillRect(winW * 0.08, gy - 1.5, 3, 3);
        }
      }

      g.fillStyle = 'rgba(255,255,255,0.28)';
      g.beginPath();
      g.moveTo(-topW * 0.36, -h + lidH + 3);
      g.lineTo(-topW * 0.24, -h + lidH + 3);
      g.lineTo(-botW * 0.24, -3);
      g.lineTo(-botW * 0.34, -3);
      g.closePath();
      g.fill();

      rr(-topW * 0.54, -h, topW * 1.08, lidH, 4);
      g.fillStyle = '#2d7a84';
      g.fill();
      g.strokeStyle = '#1a4c53';
      g.lineWidth = 1.4;
      g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.34)';
      g.fillRect(-topW * 0.44, -h + 2, topW * 0.88, 2.5);
    } else if (id === 'metal') {
      const bw = w * 0.86;
      const lidH = Math.max(8, h * 0.15);

      const mg = g.createLinearGradient(-bw / 2, 0, bw / 2, 0);
      mg.addColorStop(0, '#c8d5da');
      mg.addColorStop(0.24, '#f2f7f8');
      mg.addColorStop(0.55, '#8fa2ab');
      mg.addColorStop(0.84, '#d3e0e5');
      mg.addColorStop(1, '#788b94');
      g.fillStyle = mg;
      rr(-bw / 2, -h + lidH * 0.7, bw, h - lidH * 0.7, 3);
      g.fill();
      g.strokeStyle = '#536770';
      g.lineWidth = 1.4;
      g.stroke();

      g.strokeStyle = 'rgba(83,103,112,0.45)';
      g.lineWidth = 1.1;
      [-h * 0.62, -h * 0.28].forEach((ry) => {
        g.beginPath();
        g.moveTo(-bw / 2 + 2, ry);
        g.lineTo(bw / 2 - 2, ry);
        g.stroke();
      });

      const winW = w * 0.42;
      const winH = h * 0.48;
      const winY = -h * 0.14 - winH;
      rr(-winW / 2, winY, winW, winH, 3);
      g.fillStyle = '#e7eff2';
      g.fill();
      g.strokeStyle = '#536770';
      g.lineWidth = 1;
      g.stroke();
      const fillH = winH * (left / 5);
      if (fillH > 0) {
        rr(-winW / 2 + 1.5, winY + winH - fillH + 1, winW - 3, fillH - 2, 2);
        g.fillStyle = '#ffffff';
        g.fill();
        g.fillStyle = '#c5d3d9';
        for (let i = 0; i < left; i++) {
          const gy = winY + winH - 5 - i * (winH * 0.18);
          g.fillRect(-winW * 0.24, gy, 3, 3);
          g.fillRect(winW * 0.08, gy - 1, 3, 3);
        }
      }

      rr(-bw * 0.54, -h, bw * 1.08, lidH, 4);
      g.fillStyle = '#b4c5cc';
      g.fill();
      g.strokeStyle = '#4e616a';
      g.lineWidth = 1.4;
      g.stroke();
      rr(-bw * 0.18, -h - 4, bw * 0.36, 5, 2.5);
      g.fillStyle = '#dce6ea';
      g.fill();
      g.stroke();
    } else {
      const r1 = Math.round(236 - wt * 112);
      const g1 = Math.round(226 - wt * 110);
      const b1 = Math.round(208 - wt * 112);
      const r2 = Math.round(201 - wt * 96);
      const g2 = Math.round(186 - wt * 92);
      const b2 = Math.round(160 - wt * 84);
      const sag = wt * 0.12;
      const curH = h * (1 - wt * 0.07);

      if (left > 0) drawSaltHeap(0, -curH + 6, w * 0.48, 12, left / 5);

      const cg = g.createLinearGradient(-w / 2, -curH, w / 2, 0);
      cg.addColorStop(0, `rgb(${r1},${g1},${b1})`);
      cg.addColorStop(1, `rgb(${r2},${g2},${b2})`);
      g.fillStyle = cg;
      g.beginPath();
      g.moveTo(-w * 0.24, -curH + 10);
      g.lineTo(-w * 0.30, -curH);
      g.quadraticCurveTo(0, -curH + 6, w * 0.30, -curH);
      g.lineTo(w * 0.24, -curH + 10);
      g.bezierCurveTo(w * (0.56 + sag), -curH * 0.62, w * (0.58 + sag), -4, w * 0.30, 0);
      g.quadraticCurveTo(0, wt * 4, -w * 0.30, 0);
      g.bezierCurveTo(-w * (0.58 + sag), -4, -w * (0.56 + sag), -curH * 0.62, -w * 0.24, -curH + 10);
      g.closePath();
      g.fill();
      g.strokeStyle = `rgb(${Math.max(55, r2 - 42)},${Math.max(50, g2 - 42)},${Math.max(40, b2 - 38)})`;
      g.lineWidth = 1.5;
      g.stroke();

      g.strokeStyle = 'rgba(100,82,60,0.16)';
      g.lineWidth = 0.9;
      for (let ly = -curH * 0.68; ly < -6; ly += 8) {
        g.beginPath();
        g.moveTo(-w * 0.32, ly);
        g.lineTo(w * 0.32, ly);
        g.stroke();
      }
      if (wt > 0.05) {
        g.fillStyle = `rgba(60,55,48,${Math.min(0.42, wt * 0.42)})`;
        g.beginPath();
        g.ellipse(0, -curH * 0.22, w * 0.38 * wt, curH * 0.24 * wt, 0, 0, Math.PI * 2);
        g.fill();
      }
      g.strokeStyle = '#9c6f4b';
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(-w * 0.26, -curH + 10);
      g.quadraticCurveTo(0, -curH + 14, w * 0.26, -curH + 10);
      g.stroke();
      g.beginPath();
      g.ellipse(-5, -curH + 14, 5, 3, -0.4, 0, Math.PI * 2);
      g.ellipse(5, -curH + 14, 5, 3, 0.4, 0, Math.PI * 2);
      g.stroke();
    }

    g.restore();
  }

  function drawHouseScene() {
    const L = layout;
    const sg = g.createLinearGradient(0, 0, 0, vh * 0.72);
    sg.addColorStop(0, rainActive ? '#9bb8c2' : '#cbe0e6');
    sg.addColorStop(1, '#e8f2f2');
    g.fillStyle = sg;
    g.fillRect(0, 0, vw, vh);

    g.fillStyle = '#b4cdc0';
    g.beginPath();
    g.moveTo(0, vh * 0.56);
    g.quadraticCurveTo(vw * 0.28, vh * 0.38, vw * 0.62, vh * 0.50);
    g.quadraticCurveTo(vw * 0.84, vh * 0.42, vw, vh * 0.52);
    g.lineTo(vw, vh);
    g.lineTo(0, vh);
    g.closePath();
    g.fill();

    g.fillStyle = '#dfe4df';
    g.fillRect(0, vh * 0.52, vw, vh * 0.48);

    g.fillStyle = '#c8d2ce';
    if (!L.narrow) {
      rr(vw * 0.54, vh * 0.64, 34, 15, 7); g.fill();
      rr(vw * 0.59, vh * 0.74, 30, 14, 6); g.fill();
    }

    drawGrass(L.narrow ? vw * 0.47 : vw * 0.59, L.narrow ? vh * 0.52 : vh * 0.54, L.narrow ? 0.75 : 0.95, 0.2);
    drawGrass(vw * 0.94, L.narrow ? vh * 0.50 : vh * 0.56, L.narrow ? 0.75 : 1.0, 1.8);
    drawGrass(vw * 0.86, L.narrow ? vh * 0.53 : vh * 0.54, 0.7, 3.1);

    const drift1 = (time * 8) % (vw + 140) - 70;
    drawCloud(drift1 * 0.5 + 40, L.cloudY - 6, L.narrow ? 0.56 : 0.72, false);

    const rcX = L.outdoor.x + Math.sin(time * 0.9) * 5;
    drawCloud(rcX, L.cloudY + 4, L.narrow ? 0.85 : 1.15, rainActive || step === 1 || step === 2);

    const H = L.house;
    rr(H.x, H.y + H.h * 0.14, H.w, H.h * 0.86, 4);
    g.fillStyle = '#fbf4e8';
    g.fill();
    g.strokeStyle = '#d8cbb7';
    g.lineWidth = 1.5;
    g.stroke();

    g.fillStyle = '#d9876e';
    g.beginPath();
    g.moveTo(H.x - 10, H.y + H.h * 0.21);
    g.lineTo(H.x + H.w * 0.08, H.y);
    g.lineTo(H.x + H.w * 0.96, H.y);
    g.lineTo(H.x + H.w + 10, H.y + H.h * 0.21);
    g.closePath();
    g.fill();
    g.strokeStyle = '#b96951';
    g.lineWidth = 1.6;
    g.stroke();
    const scallops = Math.max(4, Math.floor(H.w / 28));
    const sw = (H.w + 20) / scallops;
    g.fillStyle = '#e89d86';
    for (let i = 0; i < scallops; i++) {
      g.beginPath();
      g.arc(H.x - 10 + sw * (i + 0.5), H.y + H.h * 0.21, sw * 0.5, 0, Math.PI);
      g.fill();
    }

    const doorW = Math.min(54, H.w * 0.34);
    const doorH = H.h * 0.58;
    const doorX = L.maya.x - doorW * 0.5;
    const doorY = H.y + H.h - doorH;
    rr(doorX, doorY, doorW, doorH, 6);
    g.fillStyle = '#6c9a9b';
    g.fill();
    g.strokeStyle = '#477274';
    g.lineWidth = 1.4;
    g.stroke();
    rr(doorX + 7, doorY + 8, doorW - 14, doorH * 0.32, 3);
    g.fillStyle = '#fce7af';
    g.fill();
    g.fillStyle = '#e8c264';
    g.beginPath();
    g.arc(doorX + doorW - 9, doorY + doorH * 0.58, 2.8, 0, Math.PI * 2);
    g.fill();

    if (!L.narrow && H.w > 190) {
      const wx = H.x + H.w * 0.68;
      const wy = H.y + H.h * 0.42;
      const ww = H.w * 0.22;
      const wh = H.h * 0.32;
      rr(wx, wy, ww, wh, 5);
      g.fillStyle = '#fce4a6';
      g.fill();
      g.strokeStyle = '#a67950';
      g.lineWidth = 2;
      g.stroke();
      g.beginPath();
      g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh);
      g.moveTo(wx, wy + wh / 2); g.lineTo(wx + ww, wy + wh / 2);
      g.stroke();
    }

    rr(H.x - 4, H.y + H.h - 4, H.w + 8, 9, 3);
    g.fillStyle = '#b98d63';
    g.fill();

    const O = L.outdoor;
    rr(O.padX, O.padY, O.padW, O.padH, 14);
    const pulse = (stepData[step].phase === 'act' && !outside)
      ? 0.55 + Math.sin(time * 4) * 0.35
      : 0.45;
    g.fillStyle = rainActive ? 'rgba(130,174,186,0.28)' : 'rgba(255,255,255,0.42)';
    g.fill();
    g.save();
    g.setLineDash([7, 5]);
    g.strokeStyle = `rgba(31,85,92,${pulse})`;
    g.lineWidth = 2;
    g.stroke();
    g.restore();

    const pLv = Math.max(puddleLevel, rainActive ? 0.28 : 0);
    if (pLv > 0.02) {
      g.fillStyle = `rgba(116,174,190,${Math.min(0.45, pLv * 0.5)})`;
      g.beginPath();
      g.ellipse(O.x, O.objY + 4, O.padW * 0.38 * Math.min(1, 0.35 + pLv * 0.65), 10 + pLv * 5, 0, 0, Math.PI * 2);
      g.fill();
      if (outside === 'paper' && saltLeft.paper < 4) {
        g.fillStyle = `rgba(255,255,255,${Math.min(0.42, (5 - saltLeft.paper) * 0.08)})`;
        g.beginPath();
        g.ellipse(O.x + 8, O.objY + 5, O.padW * 0.25, 6, 0, 0, Math.PI * 2);
        g.fill();
      }
      if (rainActive) {
        const ripR = ((time * 28) % 24) + 6;
        g.strokeStyle = `rgba(255,255,255,${0.55 * (1 - ripR / 30)})`;
        g.lineWidth = 1.4;
        g.beginPath();
        g.ellipse(O.x - 16, O.objY + 3, ripR, ripR * 0.34, 0, 0, Math.PI * 2);
        g.stroke();
      }
    }

    drawPill('戶外', O.padX + O.padW - 34, O.padY + O.padH - 14, 'rgba(255,255,255,0.92)', '#1f555c', '#a9c7cc');
    drawMaya(L.maya.x, L.maya.y, L.maya.s);

    if (step === 2) {
      const lx = L.narrow ? 72 : L.shelf.x + 76;
      const ly = L.narrow ? 22 : L.shelf.y - L.slots.paper.h - 24;
      g.save();
      rr(lx - 64, ly - 13, 128, 26, 13);
      g.fillStyle = 'rgba(255,255,255,0.92)';
      g.fill();
      g.strokeStyle = '#c4dbde';
      g.lineWidth = 1.2;
      g.stroke();
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#1f555c';
      g.lineWidth = 1.4;
      rr(lx - 54, ly - 5, 10, 10, 2);
      g.fill();
      g.stroke();
      g.fillStyle = '#1f3436';
      g.font = `700 15px ${FONT}`;
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText('剩下的鹽巴', lx - 38, ly + 0.5);
      g.restore();
    }

    const Sh = L.shelf;
    rr(Sh.x, Sh.y - 3, Sh.w, Sh.h + 3, 10);
    const wg = g.createLinearGradient(0, Sh.y, 0, Sh.y + Sh.h);
    wg.addColorStop(0, '#d8b087');
    wg.addColorStop(0.22, '#c89b6e');
    wg.addColorStop(1, '#a97b50');
    g.fillStyle = wg;
    g.fill();
    g.strokeStyle = '#8d643d';
    g.lineWidth = 1.4;
    g.stroke();
    g.fillStyle = 'rgba(255,244,226,0.35)';
    g.fillRect(Sh.x + 6, Sh.y - 1, Sh.w - 12, 3);

    if (stepData[step].phase === 'act' && !outside && !drag && !moveAnim && !rainActive) {
      const srcId = step === 1 ? 'paper' : 'plastic';
      const src = L.slots[srcId];
      const bob = Math.sin(time * 4.5) * 4;
      g.save();
      g.strokeStyle = '#f2a28a';
      g.fillStyle = '#f2a28a';
      g.lineWidth = 3;
      g.setLineDash([6, 5]);
      g.beginPath();
      const sx = src.x;
      const sy = src.y - src.h - 10 + bob;
      const ex = O.x;
      const ey = O.objY - 30;
      const mx = (sx + ex) * 0.5;
      const my = Math.min(sy, ey) - 36;
      g.moveTo(sx, sy);
      g.quadraticCurveTo(mx, my, ex, ey);
      g.stroke();
      g.setLineDash([]);
      const ang = Math.atan2(ey - my, ex - mx);
      g.translate(ex, ey);
      g.rotate(ang);
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(-10, -6);
      g.lineTo(-10, 6);
      g.closePath();
      g.fill();
      g.restore();
    }

    CONTAINERS.forEach((id) => {
      const sl = L.slots[id];
      const isOut = outside === id;
      const dimmed = step === 1 && id !== 'paper';

      if (isOut) {
        g.save();
        rr(sl.x - sl.slotW * 0.44, sl.y - sl.h + 4, sl.slotW * 0.88, sl.h - 4, 8);
        g.fillStyle = 'rgba(255,255,255,0.3)';
        g.fill();
        g.setLineDash([4, 4]);
        g.strokeStyle = '#1f555c';
        g.lineWidth = 1.6;
        g.stroke();
        g.restore();
      }

      g.save();
      g.font = `700 15px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = isOut ? '#1f555c' : (dimmed ? 'rgba(31,52,54,0.48)' : '#2d1e12');
      if (isOut) {
        const bgW = Math.min(sl.slotW - 4, 68);
        rr(sl.x - bgW / 2, L.labelY1 - 10, bgW, META[id].lines.length > 1 ? 37 : 20, 6);
        g.fillStyle = 'rgba(255,255,255,0.75)';
        g.fill();
        g.fillStyle = '#1f555c';
      }
      const lines = META[id].lines;
      g.fillText(lines[0], sl.x, L.labelY1);
      if (lines[1]) g.fillText(lines[1], sl.x, L.labelY2);
      g.restore();

      if (step === 2) {
        const bsz = L.meterBox;
        const gap = L.meterGap;
        const totalW = bsz * 5 + gap * 4;
        const mx = sl.x - totalW / 2;
        const my = L.meterY;
        const cnt = saltLeft[id];
        for (let i = 0; i < 5; i++) {
          const sx = mx + i * (bsz + gap);
          rr(sx, my, bsz, bsz, 2);
          if (i < cnt) {
            g.fillStyle = '#ffffff';
            g.fill();
            g.strokeStyle = '#1f555c';
            g.lineWidth = 1.2;
            g.stroke();
          } else {
            g.fillStyle = 'rgba(255,255,255,0.28)';
            g.fill();
            g.save();
            g.setLineDash([2, 2]);
            g.strokeStyle = 'rgba(45,65,68,0.5)';
            g.lineWidth = 1;
            g.stroke();
            g.restore();
          }
        }
      }
    });

    const order = CONTAINERS.slice().sort((a, b) => {
      const pa = (drag?.id === a) ? 2 : (outside === a ? 1 : 0);
      const pb = (drag?.id === b) ? 2 : (outside === b ? 1 : 0);
      return pa - pb;
    });
    order.forEach((id) => {
      const box = getContainerBox(id);
      const dimmed = step === 1 && id !== 'paper';
      drawContainer(id, box.x, box.y, box.w, box.h, dimmed);
    });

    washGrains.forEach((p) => {
      const a = Math.max(0, 1 - p.life / p.maxLife);
      g.fillStyle = `rgba(255,255,255,${a})`;
      g.strokeStyle = `rgba(180,215,222,${a * 0.8})`;
      g.lineWidth = 0.7;
      const sz = p.size * (0.4 + 0.6 * a);
      g.fillRect(p.x - sz / 2, p.y - sz / 2, sz, sz);
      g.strokeRect(p.x - sz / 2, p.y - sz / 2, sz, sz);
    });

    drips.forEach((d) => {
      const a = Math.max(0, 1 - d.life / d.maxLife);
      g.fillStyle = `rgba(185,222,232,${a})`;
      g.beginPath();
      g.arc(d.x, d.y, 3.2, 0, Math.PI * 2);
      g.fill();
      if (d.salty) {
        g.fillStyle = `rgba(255,255,255,${a * 0.9})`;
        g.fillRect(d.x - 1.5, d.y - 1.5, 3, 3);
      }
    });

    if (raindrops.length) {
      g.strokeStyle = 'rgba(72,130,152,0.72)';
      g.lineWidth = 2;
      g.lineCap = 'round';
      raindrops.forEach((r) => {
        g.beginPath();
        g.moveTo(r.x, r.y);
        g.lineTo(r.x - 3, r.y + r.len);
        g.stroke();
      });
    }

    splashes.forEach((s) => {
      const a = Math.max(0, 1 - s.life / s.maxLife);
      g.fillStyle = s.kind === 'metal'
        ? `rgba(255,255,235,${a})`
        : `rgba(195,236,245,${a})`;
      g.beginPath();
      g.arc(s.x, s.y, s.kind === 'metal' ? 2.8 : 2.3, 0, Math.PI * 2);
      g.fill();
    });
  }

  function drawSpoon(x, y, ang, hasSalt) {
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    const hg = g.createLinearGradient(0, -4, 0, 4);
    hg.addColorStop(0, '#eef4f5');
    hg.addColorStop(0.5, '#b2c3ca');
    hg.addColorStop(1, '#dce7ea');
    g.fillStyle = hg;
    rr(-4, -84, 8, 76, 4);
    g.fill();
    g.strokeStyle = '#6d828a';
    g.lineWidth = 1.2;
    g.stroke();
    g.beginPath();
    g.ellipse(0, 2, 16, 9, 0, 0, Math.PI * 2);
    g.fillStyle = '#dce7ea';
    g.fill();
    g.strokeStyle = '#6d828a';
    g.lineWidth = 1.4;
    g.stroke();
    g.fillStyle = '#b4c6cd';
    g.beginPath();
    g.ellipse(0, 2.5, 11, 5.2, 0, 0, Math.PI * 2);
    g.fill();
    if (hasSalt) {
      drawSaltHeap(0, -2, 22, 10, 1);
    }
    g.restore();
  }

  function drawDissolveScene() {
    const L = layout;
    const cup = L.cup;
    const lens = L.lens;
    const prog = stirFloat / 100;

    const bg = g.createLinearGradient(0, 0, 0, vh);
    bg.addColorStop(0, '#f7f1e7');
    bg.addColorStop(1, '#ece1d1');
    g.fillStyle = bg;
    g.fillRect(0, 0, vw, vh);

    const winX = L.narrow ? vw * 0.56 : vw * 0.18;
    const winW = L.narrow ? vw * 0.36 : vw * 0.64;
    const winY = vh * 0.06;
    const winH = vh * 0.48;
    rr(winX, winY, winW, winH, 10);
    g.fillStyle = '#dcedf2';
    g.fill();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 4;
    g.stroke();

    g.fillStyle = '#d1a77d';
    g.fillRect(0, L.tableY, vw, vh - L.tableY);
    g.fillStyle = '#b88b61';
    g.fillRect(0, L.tableY, vw, 4);

    if (L.narrow) {
      drawMaya(L.maya.x, L.maya.y, L.maya.s, { bust: true });
    } else {
      drawMaya(L.maya.x, L.maya.y, L.maya.s);
    }

    g.fillStyle = 'rgba(65,45,25,0.16)';
    g.beginPath();
    g.ellipse(cup.x, cup.y + 3, cup.w * 0.54, 10, 0, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = 'rgba(205,232,238,0.4)';
    rr(cup.x - cup.w * 0.5, cup.y - cup.h, cup.w, cup.h, 14);
    g.fill();

    const wTop = cup.waterTop;
    const wH = cup.y - 8 - wTop;
    const wave = Math.sin(time * 3.1) * 1.6 + swirlSpeed * 3.5;
    g.save();
    rr(cup.x - cup.w * 0.47, wTop - 2, cup.w * 0.94, wH + 4, 10);
    g.clip();
    const wGrad = g.createLinearGradient(0, wTop, 0, cup.y);
    wGrad.addColorStop(0, '#c6e7f0');
    wGrad.addColorStop(1, '#9cd1de');
    g.fillStyle = wGrad;
    g.beginPath();
    g.moveTo(cup.x - cup.w * 0.5, wTop);
    g.quadraticCurveTo(cup.x - cup.w * 0.2, wTop - wave, cup.x, wTop + wave * 0.4);
    g.quadraticCurveTo(cup.x + cup.w * 0.2, wTop + wave, cup.x + cup.w * 0.5, wTop);
    g.lineTo(cup.x + cup.w * 0.5, cup.y);
    g.lineTo(cup.x - cup.w * 0.5, cup.y);
    g.closePath();
    g.fill();

    if (saltAdded) {
      const alpha = Math.max(0, 1 - prog * 1.15);
      if (alpha > 0.02) {
        saltParticles.forEach((p, idx) => {
          const swirl = p.baseAngle + stirAngle * (0.7 + (idx % 3) * 0.25) + time * (0.4 + swirlSpeed * 2.2);
          const disperse = Math.min(1, prog * 1.8);
          const px = cup.x + (p.sinkX * (1 - disperse) + Math.cos(swirl) * p.r * 0.42 * disperse) * cup.w;
          const py = wTop + (p.sinkY * (1 - disperse) + (p.yNorm + Math.sin(time * 2 + p.phase) * 0.04) * disperse) * wH;
          const sz = Math.max(1.2, (5.2 * (1 - prog * 0.78)) * p.size);
          g.fillStyle = `rgba(255,255,255,${alpha})`;
          g.fillRect(px - sz / 2, py - sz / 2, sz, sz);
        });
      }
    }
    g.restore();

    g.strokeStyle = 'rgba(255,255,255,0.75)';
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(cup.x, wTop + 1, cup.w * 0.46, 8, 0, 0, Math.PI * 2);
    g.stroke();

    if (saltAdded) {
      const sx = drag?.kind === 'spoon' || demo?.stage === 'stir' ? spoonPos.x : cup.x + Math.sin(stirAngle) * cup.w * 0.14;
      const sy = wTop + wH * 0.56;
      const sa = drag?.kind === 'spoon' || demo?.stage === 'stir'
        ? Math.sin(stirAngle) * 0.22
        : 0.22;
      drawSpoon(sx, sy, sa, false);
    }

    rr(cup.x - cup.w * 0.5, cup.y - cup.h, cup.w, cup.h, 14);
    g.strokeStyle = 'rgba(95,146,158,0.8)';
    g.lineWidth = 2.6;
    g.stroke();
    rr(cup.x - cup.w * 0.47, cup.y - 10, cup.w * 0.94, 10, 6);
    g.fillStyle = 'rgba(235,248,250,0.65)';
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.48)';
    rr(cup.x - cup.w * 0.40, cup.y - cup.h + 12, 8, cup.h - 28, 4);
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.88)';
    g.lineWidth = 2.5;
    g.beginPath();
    g.ellipse(cup.x, cup.y - cup.h + 2, cup.w * 0.49, 7, 0, 0, Math.PI * 2);
    g.stroke();

    if (!saltAdded) {
      const sx = spoonPos.x;
      const sy = spoonPos.y;
      drawSpoon(sx, sy, pourAnim > 0 ? -0.95 : -0.35, pourAnim < 0.5);
      if (stepData[3].phase === 'act' && !drag && !demo) {
        drawPill('鹽巴', sx + (L.narrow ? 34 : 38), sy - 2, 'rgba(255,255,255,0.92)', '#1f3436', '#d7e6e8');
        const bob = Math.sin(time * 4) * 3;
        g.save();
        g.strokeStyle = '#f2a28a';
        g.fillStyle = '#f2a28a';
        g.lineWidth = 3;
        g.setLineDash([5, 5]);
        g.beginPath();
        g.moveTo(sx - 10, sy + 14 + bob);
        g.quadraticCurveTo(cup.x - 10, sy + 28, cup.x, cup.y - cup.h + 10);
        g.stroke();
        g.setLineDash([]);
        g.beginPath();
        g.moveTo(cup.x, cup.y - cup.h + 12);
        g.lineTo(cup.x - 6, cup.y - cup.h + 2);
        g.lineTo(cup.x + 6, cup.y - cup.h + 2);
        g.closePath();
        g.fill();
        g.restore();
      }
    } else if (stepData[3].phase === 'act' && stirred < 100 && !demo) {
      g.save();
      g.strokeStyle = 'rgba(242,162,138,0.95)';
      g.lineWidth = 3;
      g.setLineDash([6, 5]);
      g.beginPath();
      g.ellipse(cup.x, wTop + 4, cup.w * 0.28, 12, 0, time * 2.5, time * 2.5 + Math.PI * 1.55);
      g.stroke();
      g.setLineDash([]);
      g.restore();
      drawPill('畫圈攪拌', cup.x, cup.y + 22, 'rgba(255,255,255,0.92)', '#1f555c', '#f2a28a');
    }

    const focusX = cup.x + cup.w * 0.16;
    const focusY = wTop + wH * 0.56;
    g.save();
    g.strokeStyle = 'rgba(31,85,92,0.52)';
    g.lineWidth = 1.6;
    g.setLineDash([4, 4]);
    g.beginPath();
    g.arc(focusX, focusY, 10, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.moveTo(focusX + 9, focusY - 4);
    g.lineTo(lens.x - lens.r * 0.96, lens.y);
    g.stroke();
    g.setLineDash([]);
    g.restore();

    g.save();
    g.translate(lens.x, lens.y);
    g.rotate(Math.PI * 0.24);
    rr(lens.r - 4, -8, lens.r * 0.65, 16, 8);
    g.fillStyle = '#8c5f3b';
    g.fill();
    g.strokeStyle = '#603e24';
    g.lineWidth = 1.5;
    g.stroke();
    g.restore();

    g.save();
    g.beginPath();
    g.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2);
    g.clip();
    const lg = g.createRadialGradient(lens.x - lens.r * 0.28, lens.y - lens.r * 0.28, 6, lens.x, lens.y, lens.r);
    lg.addColorStop(0, '#eaf8fb');
    lg.addColorStop(1, '#c3e5ee');
    g.fillStyle = lg;
    g.fillRect(lens.x - lens.r, lens.y - lens.r, lens.r * 2, lens.r * 2);

    if (!saltAdded) {
      g.strokeStyle = 'rgba(255,255,255,0.65)';
      g.lineWidth = 1.4;
      [[-0.35, -0.25, 5], [0.28, 0.2, 4], [-0.1, 0.42, 3.5]].forEach(([bx, by, br]) => {
        g.beginPath();
        g.arc(lens.x + bx * lens.r, lens.y + by * lens.r, br, 0, Math.PI * 2);
        g.stroke();
      });
    } else {
      const disperse = Math.min(1, prog * 1.4);
      saltParticles.forEach((p, idx) => {
        const ang = p.baseAngle + stirAngle * (0.45 + (idx % 3) * 0.12) + time * (0.45 + swirlSpeed * 1.4);
        const cx0 = p.sinkX * 0.68;
        const cy0 = 0.56 + (p.sinkY - 0.84) * 0.85;
        const cx1 = Math.cos(ang) * p.r * 0.82;
        const cy1 = Math.sin(ang) * p.r * 0.82;
        const px = lens.x + (cx0 * (1 - disperse) + cx1 * disperse) * lens.r;
        const py = lens.y + (cy0 * (1 - disperse) + cy1 * disperse) * lens.r;
        const sz = (10.5 * (1 - prog * 0.66) + 2.2) * p.size;
        g.fillStyle = prog > 0.72
          ? `rgba(255,255,255,${0.62 + 0.3 * Math.sin(time * 3.5 + p.phase)})`
          : '#ffffff';
        g.strokeStyle = 'rgba(65,130,145,0.5)';
        g.lineWidth = prog > 0.65 ? 0.7 : 1.1;
        if (prog > 0.65) {
          g.beginPath();
          g.arc(px, py, sz * 0.42, 0, Math.PI * 2);
          g.fill();
          g.stroke();
        } else {
          g.fillRect(px - sz / 2, py - sz / 2, sz, sz);
          g.strokeRect(px - sz / 2, py - sz / 2, sz, sz);
        }
      });
    }

    g.strokeStyle = 'rgba(255,255,255,0.55)';
    g.lineWidth = 5;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(lens.x, lens.y, lens.r * 0.78, Math.PI * 1.12, Math.PI * 1.44);
    g.stroke();
    g.restore();

    g.beginPath();
    g.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2);
    g.strokeStyle = '#c8964d';
    g.lineWidth = 6;
    g.stroke();
    g.strokeStyle = '#8b632d';
    g.lineWidth = 1.6;
    g.stroke();

    drawPill('放大鏡', lens.x, lens.y + lens.r + 18, 'rgba(255,255,255,0.94)', '#1f555c', '#c9dadc');
  }

  function drawSparkles() {
    sparkles.forEach((sp) => {
      const a = Math.max(0, 1 - sp.life / sp.maxLife);
      g.save();
      g.translate(sp.x, sp.y);
      g.globalAlpha = reducedMotion ? a * 0.65 : a;
      g.fillStyle = '#fff5b5';
      g.strokeStyle = '#f2a28a';
      g.lineWidth = 1;
      const s = sp.size * (0.6 + 0.5 * a);
      g.beginPath();
      g.moveTo(0, -s);
      g.lineTo(s * 0.32, -s * 0.32);
      g.lineTo(s, 0);
      g.lineTo(s * 0.32, s * 0.32);
      g.lineTo(0, s);
      g.lineTo(-s * 0.32, s * 0.32);
      g.lineTo(-s, 0);
      g.lineTo(-s * 0.32, -s * 0.32);
      g.closePath();
      g.fill();
      g.stroke();
      g.restore();
    });
  }

  function draw() {
    if (!layout) return;
    g.clearRect(0, 0, vw, vh);
    if (step === 3) drawDissolveScene();
    else drawHouseScene();
    drawSparkles();
  }

  function update(dt) {
    if (posterFrozen) return;
    time += dt;
    if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);
    if (swirlSpeed > 0) swirlSpeed = Math.max(0, swirlSpeed - dt * 1.6);
    if (mayaMoodTimer > 0) {
      mayaMoodTimer -= dt;
      if (mayaMoodTimer <= 0 && stepData[step].phase !== 'result') mayaMood = 'normal';
    }

    if (moveAnim) {
      moveAnim.t += dt;
      if (moveAnim.t >= moveAnim.dur) {
        moveAnim = null;
        if (demo && demo.stage === 'waitMove') {
          demo = null;
          startRain();
        }
      }
    }

    if (rainActive && outside) {
      rainTimer += dt;
      puddleLevel = Math.min(1, puddleLevel + dt * 0.28);
      rainSpawnCd -= dt;
      if (rainSpawnCd <= 0) {
        rainSpawnCd = 0.045;
        raindrops.push({
          x: layout.outdoor.padX + 10 + Math.random() * (layout.outdoor.padW - 20),
          y: layout.cloudY + 18,
          vy: 330 + Math.random() * 90,
          len: 13 + Math.random() * 9
        });
      }

      rainSoundCd -= dt;
      if (rainSoundCd <= 0) {
        if (outside === 'metal') {
          sound.clink();
          rainSoundCd = 0.24 + Math.random() * 0.14;
        } else if (outside === 'plastic') {
          sound.plop();
          rainSoundCd = 0.22 + Math.random() * 0.12;
        } else {
          sound.rain();
          rainSoundCd = 0.20 + Math.random() * 0.12;
        }
      }

      const prog = Math.min(1, rainTimer / rainDuration);
      if (outside === 'paper') {
        const prevDmg = damage.paper;
        wet.paper = Math.min(1, wet.paper + dt * 0.36);
        damage.paper = Math.min(1, Math.max(damage.paper, prog));
        if (prevDmg < 0.5 && damage.paper >= 0.5) {
          sound.rip();
          shakeTime = 0.25;
        }
        const nextSalt = Math.max(0, Math.round(rainStartSalt * (1 - prog)));
        if (nextSalt < saltLeft.paper) {
          saltLeft.paper = nextSalt;
          const bx = getContainerBox('paper');
          for (let i = 0; i < 4; i++) spawnWashGrain(bx.x + 4, bx.y - 4);
        }
        if (damage.paper > 0.45 && Math.random() < dt * 7 && saltLeft.paper > 0) {
          const bx = getContainerBox('paper');
          spawnWashGrain(bx.x + 4, bx.y - 4);
        }
      } else if (outside === 'cloth') {
        wet.cloth = Math.min(1, wet.cloth + dt * 0.26);
        const dropTarget = rainStartSalt > 1 ? 4 : rainStartSalt;
        const nextSalt = Math.max(rainStartSalt > 1 ? 1 : 0, rainStartSalt - Math.floor(prog * dropTarget + 0.08));
        if (nextSalt < saltLeft.cloth) {
          saltLeft.cloth = nextSalt;
          const bx = getContainerBox('cloth');
          drips.push({ x: bx.x + (Math.random() - 0.5) * 16, y: bx.y - 1, vy: 58, life: 0, maxLife: 0.7, salty: true });
        }
        if (wet.cloth > 0.25 && Math.random() < dt * 5.2) {
          const bx = getContainerBox('cloth');
          drips.push({ x: bx.x + (Math.random() - 0.5) * 20, y: bx.y - 2, vy: 52 + Math.random() * 24, life: 0, maxLife: 0.65, salty: Math.random() < 0.45 });
        }
      } else if (outside === 'plastic') {
        wet.plastic = Math.min(0.4, wet.plastic + dt * 0.2);
      }

      if (rainTimer >= rainDuration) finishRain();
    }

    const hitBox = outside ? getContainerBox(outside) : null;
    for (let i = raindrops.length - 1; i >= 0; i--) {
      const r = raindrops[i];
      r.x -= 24 * dt;
      r.y += r.vy * dt;
      let hit = false;
      if (hitBox && r.x > hitBox.x - hitBox.w * 0.52 && r.x < hitBox.x + hitBox.w * 0.52 && r.y >= hitBox.y - hitBox.h * 0.96) {
        spawnSplash(r.x, hitBox.y - hitBox.h * 0.95, outside);
        if (outside === 'metal' && Math.random() < 0.25 && !reducedMotion) {
          spawnSparkles(r.x, hitBox.y - hitBox.h * 0.95, 2, 20);
        }
        hit = true;
      } else if (r.y >= layout.outdoor.objY + 4) {
        spawnSplash(r.x, layout.outdoor.objY + 4, 'ground');
        hit = true;
      }
      if (hit) raindrops.splice(i, 1);
    }

    for (let i = splashes.length - 1; i >= 0; i--) {
      const s = splashes[i];
      s.life += dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 320 * dt;
      if (s.life >= s.maxLife) splashes.splice(i, 1);
    }
    for (let i = washGrains.length - 1; i >= 0; i--) {
      const p = washGrains[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.life >= p.maxLife) washGrains.splice(i, 1);
    }
    for (let i = drips.length - 1; i >= 0; i--) {
      const d = drips[i];
      d.life += dt;
      d.y += d.vy * dt;
      if (d.life >= d.maxLife) drips.splice(i, 1);
    }
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const sp = sparkles[i];
      sp.life += dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 40 * dt;
      if (sp.life >= sp.maxLife) sparkles.splice(i, 1);
    }

    if (demo && step === 3) {
      demo.t += dt;
      if (demo.stage === 'pour') {
        const p = Math.min(1, demo.t / 0.72);
        spoonPos.x = demo.x0 + (layout.cup.x + 12 - demo.x0) * p;
        spoonPos.y = demo.y0 + (layout.cup.y - layout.cup.h - 8 - demo.y0) * p;
        if (p > 0.5) pourAnim = (p - 0.5) * 2;
        if (p >= 1) {
          saltAdded = true;
          pourAnim = 0;
          sound.pour();
          demo = { step: 3, stage: 'stir', t: 0 };
          syncUI();
        }
      } else if (demo.stage === 'stir') {
        const angDelta = dt * 6.4;
        stirAngle += angDelta;
        swirlSpeed = 1;
        spoonPos.x = layout.cup.x + Math.cos(stirAngle) * layout.cup.w * 0.22;
        spoonPos.y = layout.cup.waterTop + 14;
        stirFloat = Math.min(100, stirFloat + dt * 38);
        stirred = Math.round(stirFloat);
        swishCd -= dt;
        if (swishCd <= 0) {
          sound.swish();
          swishCd = 0.26;
        }
        if (stirred >= 100) {
          finishStir();
          demo = null;
        }
      }
    }
  }

  function finishStir() {
    stirFloat = 100;
    stirred = 100;
    mayaMood = 'happy';
    mayaMoodTimer = 3.5;
    if (stepData[3].phase !== 'result') {
      stepData[3].phase = 'result';
      if (stepData[3].guess === STEPS[3].correct) sound.ding();
      else sound.pop();
      spawnSparkles(layout.lens.x, layout.lens.y, 12, layout.lens.r * 0.7);
    }
    syncUI();
  }

  function getPt(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (stepData[step].phase === 'guess' || demo) return;
    posterFrozen = false;
    const pt = getPt(e);

    if (step === 1 || step === 2) {
      if (rainActive) return;
      const list = step === 1 ? ['paper'] : CONTAINERS.slice().reverse();
      for (const id of list) {
        const box = getContainerBox(id);
        const hitW = Math.max(box.w, 46) + 14;
        const hitH = Math.max(box.h, 46) + 22;
        if (Math.abs(pt.x - box.x) <= hitW / 2 && pt.y >= box.y - hitH && pt.y <= box.y + 18) {
          drag = {
            kind: 'container',
            id,
            x: box.x,
            y: box.y,
            ox: box.x - pt.x,
            oy: box.y - pt.y,
            sx: pt.x,
            sy: pt.y,
            moved: 0
          };
          try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
          return;
        }
      }
      return;
    }

    const cup = layout.cup;
    if (!saltAdded) {
      if (Math.hypot(pt.x - spoonPos.x, pt.y - spoonPos.y) < 58) {
        drag = { kind: 'salt', x: pt.x, y: pt.y, sx: pt.x, sy: pt.y, moved: 0 };
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
    } else if (
      Math.abs(pt.x - cup.x) < cup.w * 0.65 &&
      pt.y > cup.y - cup.h - 24 &&
      pt.y < cup.y + 20
    ) {
      drag = { kind: 'spoon', lastX: pt.x, lastY: pt.y, lastAng: Math.atan2(pt.y - cup.waterTop, pt.x - cup.x) };
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const pt = getPt(e);
    if (drag.kind === 'container') {
      drag.x = pt.x + drag.ox;
      drag.y = pt.y + drag.oy;
      drag.moved = Math.hypot(pt.x - drag.sx, pt.y - drag.sy);
    } else if (drag.kind === 'salt') {
      spoonPos.x = pt.x;
      spoonPos.y = pt.y;
      drag.moved = Math.hypot(pt.x - drag.sx, pt.y - drag.sy);
    } else if (drag.kind === 'spoon') {
      const cup = layout.cup;
      const dist = Math.hypot(pt.x - drag.lastX, pt.y - drag.lastY);
      const ang = Math.atan2((pt.y - cup.waterTop) * 1.4, pt.x - cup.x);
      let dAng = ang - drag.lastAng;
      if (dAng > Math.PI) dAng -= Math.PI * 2;
      if (dAng < -Math.PI) dAng += Math.PI * 2;
      stirAngle += Math.abs(dAng) * 0.9 + dist * 0.03;
      swirlSpeed = 1;
      spoonPos.x = Math.max(cup.x - cup.w * 0.34, Math.min(cup.x + cup.w * 0.34, pt.x));
      spoonPos.y = Math.max(cup.waterTop + 8, Math.min(cup.y - 24, pt.y));
      drag.lastX = pt.x;
      drag.lastY = pt.y;
      drag.lastAng = ang;

      if (stirred < 100 && dist > 1) {
        const gain = Math.min(6, dist * 0.16 + Math.abs(dAng) * 2.2);
        stirFloat = Math.min(100, stirFloat + gain);
        stirred = Math.round(stirFloat);
        swishCd -= 0.05;
        if (swishCd <= 0) {
          sound.swish();
          swishCd = 0.25;
        }
        if (stirred >= 100) finishStir();
      }
    }
  }, { signal: ctx.signal });

  function endDrag(e) {
    if (!drag) return;
    const d = drag;
    drag = null;
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}

    if (d.kind === 'container') {
      const O = layout.outdoor;
      const droppedOut = layout.narrow
        ? (d.y < layout.shelf.y - 14 && d.x > vw * 0.40)
        : (d.x > O.padX - 30);
      if (d.moved < 9) {
        moveContainerTo(d.id, outside !== d.id);
      } else {
        moveContainerTo(d.id, droppedOut);
      }
    } else if (d.kind === 'salt') {
      const cup = layout.cup;
      const overCup = (Math.abs(spoonPos.x - cup.x) < cup.w * 0.8 && spoonPos.y > cup.y - cup.h - 75 && spoonPos.y < cup.y + 10);
      if (overCup || d.moved < 10) {
        saltAdded = true;
        spoonPos.x = cup.x;
        spoonPos.y = cup.waterTop + 14;
        sound.pour();
        syncUI();
      } else {
        spoonPos.x = layout.scoopHome.x;
        spoonPos.y = layout.scoopHome.y;
      }
    }
  }

  canvas.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  stepBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.click();
      goStep(Number(btn.dataset.stepBtn));
    }, { signal: ctx.signal });
  });
  muteBtn.addEventListener('click', () => {
    sound.toggle();
    syncUI();
  }, { signal: ctx.signal });
  rainBtn.addEventListener('click', () => {
    sound.click();
    startRain();
  }, { signal: ctx.signal });
  demoBtn.addEventListener('click', startDemo, { signal: ctx.signal });
  retryBtn.addEventListener('click', () => {
    sound.click();
    resetCurrentStep();
  }, { signal: ctx.signal });
  prevBtn.addEventListener('click', () => {
    sound.click();
    goStep(step - 1);
  }, { signal: ctx.signal });
  nextBtn.addEventListener('click', () => {
    sound.click();
    goStep(step + 1);
  }, { signal: ctx.signal });

  window.addEventListener('keydown', (e) => {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.repeat) return;

    if (e.key === ' ') {
      if (e.target && e.target.closest && e.target.closest('button')) return;
      if (stepData[step].phase !== 'guess') {
        e.preventDefault();
        startDemo();
      }
    } else if (e.key === 'r' || e.key === 'R') {
      if (step <= 2 && stepData[step].phase !== 'guess' && outside && !rainActive) {
        e.preventDefault();
        startRain();
      }
    } else if (['1', '2', '3', '4'].includes(e.key)) {
      if (step <= 2 && stepData[step].phase !== 'guess' && !rainActive && !demo) {
        const idx = Number(e.key) - 1;
        const id = CONTAINERS[idx];
        if (step === 1 && id !== 'paper') return;
        e.preventDefault();
        moveContainerTo(id, true);
      }
    }
  }, { signal: ctx.signal });

  const hook = {
    setStep: (n) => goStep(n),
    setParam: (key, value) => {
      posterFrozen = false;
      if (key === 'guess') {
        stepData[step].guess = value;
        if (value && stepData[step].phase === 'guess') stepData[step].phase = 'act';
      } else if (key === 'phase') {
        stepData[step].phase = value;
      } else if (key === 'outside') {
        outside = value || null;
      } else if (key === 'raining' || key === 'rainActive') {
        if (value && outside) startRain();
        else rainActive = false;
      } else if (key === 'saltLeft' && value && typeof value === 'object') {
        saltLeft = { ...saltLeft, ...value };
      } else if (key === 'tried' && Array.isArray(value)) {
        tried = value.slice();
      } else if (key === 'saltAdded') {
        saltAdded = Boolean(value);
      } else if (key === 'stirred') {
        stirFloat = Math.max(0, Math.min(100, Number(value) || 0));
        stirred = Math.round(stirFloat);
        if (stirred > 0) saltAdded = true;
        if (stirred >= 100) finishStir();
      }
      syncUI();
      draw();
    },
    run: () => {
      posterFrozen = false;
      if (stepData[step].phase === 'guess') {
        stepData[step].guess = STEPS[step].correct;
        stepData[step].phase = 'act';
        syncUI();
      }
      startDemo();
    },
    state: () => ({
      step,
      phase: stepData[step].phase,
      guess: stepData[step].guess,
      outside,
      saltLeft: {
        paper: Math.round(saltLeft.paper),
        plastic: Math.round(saltLeft.plastic),
        metal: Math.round(saltLeft.metal),
        cloth: Math.round(saltLeft.cloth)
      },
      tried: tried.slice(),
      stirred: Math.round(stirred)
    })
  };
  (window.__labs ||= {})[LAB_ID] = hook;

  if (typeof ResizeObserver !== 'undefined') {
    resizeObs = new ResizeObserver(() => resize());
    resizeObs.observe(stageEl);
  }
  window.addEventListener('resize', () => resize(), { signal: ctx.signal });

  const tick = (arg) => {
    let dt = 0.016;
    if (typeof arg === 'number' && Number.isFinite(arg)) {
      if (arg > 100) {
        dt = lastTs === null ? 0.016 : (arg - lastTs) / 1000;
        lastTs = arg;
      } else if (arg > 0.5) {
        dt = arg / 1000;
      } else {
        dt = arg;
      }
    }
    dt = Math.min(Math.max(dt, 0.001), 0.05);
    update(dt);
    draw();
  };

  if (ctx?.shot === 'poster') {
    resize();
    applyPosterMode();
  } else {
    resize();
    syncUI();
  }

  unsubTick = ctx.onTick(tick);

  return {
    reset: resetAll,
    destroy: () => {
      if (typeof unsubTick === 'function') unsubTick();
      if (resizeObs) resizeObs.disconnect();
      sound.destroy();
      if (window.__labs && window.__labs[LAB_ID] === hook) {
        delete window.__labs[LAB_ID];
      }
    }
  };
}
