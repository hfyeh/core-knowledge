export const css = ".lab{--bg:#ffffff;--soft:#f4f8f8;--line:#d7e6e8;--ink:#1f3436;--sub:#5e7376;--pri:#1f555c;--pri-soft:#e6f5f7;--acc:#f2a28a;--elec:#1f9e6e;--light:#e3a600;--heat:#e0603a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:14px;max-width:800px;margin:0 auto;overflow:hidden;box-sizing:border-box;line-height:1.5}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab button{font:inherit;color:inherit;cursor:pointer;border:1.5px solid var(--line);background:var(--bg);border-radius:12px;min-height:44px;padding:8px 14px;font-weight:600;font-size:15px;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:background .15s,border-color .15s,transform .1s}.lab button:hover:not(:disabled){background:var(--pri-soft);border-color:var(--pri)}.lab button:active:not(:disabled){transform:scale(.98)}.lab button:focus-visible,.lab canvas:focus-visible{outline:3px solid var(--acc);outline-offset:2px}.lab button:disabled{opacity:.45;cursor:not-allowed}.lab button[hidden]{display:none}.lab .top{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:8px;background:var(--soft);border-bottom:1px solid var(--line);flex-wrap:nowrap}.lab .steps{display:flex;gap:4px;flex-wrap:nowrap;flex:1 1 auto;min-width:0}.lab .step-btn{flex:1 1 0;min-width:0;border-width:1px;padding:6px 4px;font-size:14px;border-radius:999px;background:var(--bg);color:var(--sub);white-space:nowrap}.lab .step-btn .lbl-full{display:none}.lab .step-btn .lbl-short{display:inline}.lab.wide .top{padding:10px 12px;gap:8px}.lab.wide .steps{gap:6px}.lab.wide .step-btn{flex:0 1 auto;padding:6px 12px}.lab.wide .step-btn .lbl-full{display:inline}.lab.wide .step-btn .lbl-short{display:none}.lab .step-btn.on{background:var(--pri);border-color:var(--pri);color:#fff}.lab .mute-btn{min-width:44px;padding:6px 10px;font-size:18px;flex:0 0 auto}.lab .scene-wrap{position:relative;background:#182330;border-bottom:1px solid var(--line)}.lab canvas.stage{display:block;width:100%;touch-action:none;user-select:none}.lab .board{background:#fdf8ee;border-top:3px solid #c9a675;padding:10px 12px 12px}.lab .board-hd{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 12px;margin-bottom:8px}.lab .board-title{font-weight:800;font-size:15px;color:#5b3e1d}.lab .board-legend{display:flex;gap:10px;font-size:14px;color:#5e5140;font-weight:600}.lab .b-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.lab .b-card{background:#fffdf8;border:1.5px solid #e4d3b5;border-radius:12px;padding:8px 6px;text-align:center;transition:border-color .2s,box-shadow .2s}.lab .b-card.active{border-color:var(--pri);box-shadow:0 0 0 2px rgba(31,85,92,.14)}.lab .b-card.filled{background:#ffffff}.lab .b-head{display:flex;flex-direction:column;align-items:center;gap:2px;margin-bottom:6px}.lab .b-svg{width:32px;height:38px;display:block}.lab .b-name{font-size:14px;font-weight:700;color:var(--ink)}.lab .b-slots{display:flex;flex-direction:column;gap:5px}.lab .b-slot{min-height:28px;border-radius:8px;border:1px dashed #d8c8ab;background:#f9f3e7;display:flex;align-items:center;justify-content:center;gap:2px;font-size:15px;letter-spacing:1px;padding:2px 4px}.lab .b-slot.has{border-style:solid;border-color:#e6d8be;background:#fff}.lab .b-slot .ph{width:18px;height:4px;border-radius:99px;background:#dfd1b8}.lab .panel{padding:12px;display:grid;grid-template-columns:1fr;gap:10px;background:var(--bg)}.lab .card{background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:12px 14px}.lab .tag{display:inline-block;font-size:13px;font-weight:700;padding:2px 9px;border-radius:999px;background:var(--pri-soft);color:var(--pri);margin-bottom:6px}.lab .tag.res{background:#fdece6;color:#a93f1f}.lab .msg{margin:0;font-size:16px;font-weight:700;color:var(--ink)}.lab .submsg{margin:5px 0 0;font-size:15px;color:var(--ink)}.lab .book-line{margin:7px 0 0;padding:7px 10px;border-radius:10px;background:#fff;border-left:4px solid var(--pri);font-size:15px;font-weight:700;color:var(--pri)}.lab .opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.lab .opt-btn{flex:1 1 92px;background:#fff;border:1.5px solid var(--line);color:var(--ink);font-size:15px;font-weight:700;padding:8px 10px}.lab .opt-btn.selected{background:var(--pri-soft);border:2px solid var(--pri)}.lab .opt-btn svg{width:22px;height:26px;flex:0 0 auto}.lab .ctrls{display:flex;flex-direction:column;gap:8px;justify-content:flex-end}.lab .op-row,.lab .sec-row,.lab .nav-row{display:flex;gap:8px}.lab .op-row:not(:has(button:not([hidden]))){display:none}.lab .op-row button,.lab .sec-row button,.lab .nav-row button{flex:1 1 0;min-width:0;font-weight:700}.lab .btn-op{background:var(--pri-soft);border:1.5px solid var(--pri);color:var(--pri)}.lab .btn-op:hover:not(:disabled){background:#d4eef1;border-color:var(--pri)}.lab .btn-sec{background:#fff;border:1px solid var(--line);color:var(--ink)}.lab .btn-sec:hover:not(:disabled){background:#fff;border-color:var(--pri)}.lab .btn-prev{background:#fff;border:1px solid var(--line);color:var(--pri)}.lab .btn-prev:hover:not(:disabled){background:#fff;border-color:var(--pri)}.lab .btn-pri{background:var(--pri);border:1px solid var(--pri);color:#fff}.lab .btn-pri:hover:not(:disabled){background:#17444a;border-color:#17444a}.lab .kbd-hint{display:none;font-size:13px;color:var(--sub);margin:0;padding:0 12px 10px;text-align:right}.lab.wide .kbd-hint{display:block}.lab.wide .panel{grid-template-columns:minmax(0,1.55fr) minmax(210px,1fr);align-items:stretch}";
export const html = "<div class=\"lab\"><div class=\"top\"><div class=\"steps\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"step-btn\" data-step=\"1\"><span class=\"lbl-full\">① 傳統燈泡</span><span class=\"lbl-short\">① 傳統</span></button><button type=\"button\" class=\"step-btn\" data-step=\"2\"><span class=\"lbl-full\">② 省電燈泡</span><span class=\"lbl-short\">② 省電</span></button><button type=\"button\" class=\"step-btn\" data-step=\"3\"><span class=\"lbl-full\">③ LED 燈泡</span><span class=\"lbl-short\">③ LED</span></button></div><button type=\"button\" class=\"mute-btn\" data-mute aria-label=\"切換音效\">🔊</button></div><div class=\"scene-wrap\"><canvas class=\"stage\" tabindex=\"0\" aria-label=\"燈泡比一比互動實驗場景\"></canvas><div class=\"board\" aria-label=\"三顆燈泡比一比板\"><div class=\"board-hd\"><span class=\"board-title\">三顆燈泡比一比</span><span class=\"board-legend\"><span>⚡ 用電</span><span>💡 亮不亮</span><span>🔥 燙不燙</span></span></div><div class=\"b-cols\"><div class=\"b-card\" data-card=\"incan\"><div class=\"b-head\"><svg class=\"b-svg\" viewBox=\"0 0 36 44\" aria-hidden=\"true\"><path d=\"M18 3C10 3 5 9 5 16c0 5 3 8 6 12 1 1.5 1.5 3 1.5 4h11c0-1 .5-2.5 1.5-4 3-4 6-7 6-12 0-7-5-13-13-13z\" fill=\"#fff7d6\" stroke=\"#c89a35\" stroke-width=\"1.8\"/><path d=\"M14 27v-7l2-2 2 3 2-3 2 2v7\" fill=\"none\" stroke=\"#d97724\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"12.5\" y=\"32\" width=\"11\" height=\"7\" rx=\"2\" fill=\"#b4bec4\" stroke=\"#6f7c84\" stroke-width=\"1.2\"/><path d=\"M14.5 39h7l-1.5 2.5h-4z\" fill=\"#5b666e\"/></svg><span class=\"b-name\">傳統燈泡</span></div><div class=\"b-slots\"><div class=\"b-slot\" data-slot=\"incan-elec\"><span class=\"ph\"></span></div><div class=\"b-slot\" data-slot=\"incan-light\"><span class=\"ph\"></span></div><div class=\"b-slot\" data-slot=\"incan-heat\"><span class=\"ph\"></span></div></div></div><div class=\"b-card\" data-card=\"cfl\"><div class=\"b-head\"><svg class=\"b-svg\" viewBox=\"0 0 36 44\" aria-hidden=\"true\"><rect x=\"9\" y=\"5\" width=\"18\" height=\"4.6\" rx=\"2.3\" transform=\"rotate(-7 18 7)\" fill=\"#f7fbfc\" stroke=\"#8aa0a8\" stroke-width=\"1.4\"/><rect x=\"8.5\" y=\"11\" width=\"19\" height=\"4.6\" rx=\"2.3\" transform=\"rotate(-7 18 13)\" fill=\"#f7fbfc\" stroke=\"#8aa0a8\" stroke-width=\"1.4\"/><rect x=\"9\" y=\"17\" width=\"18\" height=\"4.6\" rx=\"2.3\" transform=\"rotate(-7 18 19)\" fill=\"#f7fbfc\" stroke=\"#8aa0a8\" stroke-width=\"1.4\"/><path d=\"M11 23h14l-1.5 9h-11z\" fill=\"#eef4f5\" stroke=\"#8aa0a8\" stroke-width=\"1.4\"/><rect x=\"12.5\" y=\"32\" width=\"11\" height=\"7\" rx=\"2\" fill=\"#b4bec4\" stroke=\"#6f7c84\" stroke-width=\"1.2\"/><path d=\"M14.5 39h7l-1.5 2.5h-4z\" fill=\"#5b666e\"/></svg><span class=\"b-name\">省電燈泡</span></div><div class=\"b-slots\"><div class=\"b-slot\" data-slot=\"cfl-elec\"><span class=\"ph\"></span></div><div class=\"b-slot\" data-slot=\"cfl-light\"><span class=\"ph\"></span></div><div class=\"b-slot\" data-slot=\"cfl-heat\"><span class=\"ph\"></span></div></div></div><div class=\"b-card\" data-card=\"led\"><div class=\"b-head\"><svg class=\"b-svg\" viewBox=\"0 0 36 44\" aria-hidden=\"true\"><path d=\"M7 20a11 11 0 1 1 22 0z\" fill=\"#ffffff\" stroke=\"#89a3ac\" stroke-width=\"1.6\"/><path d=\"M8.5 20h19l-3 12h-13z\" fill=\"#cfd9de\" stroke=\"#7d8f99\" stroke-width=\"1.4\"/><path d=\"M13 21v10M18 21v10M23 21v10\" stroke=\"#99abb5\" stroke-width=\"1.2\"/><rect x=\"12.5\" y=\"32\" width=\"11\" height=\"7\" rx=\"2\" fill=\"#b4bec4\" stroke=\"#6f7c84\" stroke-width=\"1.2\"/><path d=\"M14.5 39h7l-1.5 2.5h-4z\" fill=\"#5b666e\"/></svg><span class=\"b-name\">LED 燈泡</span></div><div class=\"b-slots\"><div class=\"b-slot\" data-slot=\"led-elec\"><span class=\"ph\"></span></div><div class=\"b-slot\" data-slot=\"led-light\"><span class=\"ph\"></span></div><div class=\"b-slot\" data-slot=\"led-heat\"><span class=\"ph\"></span></div></div></div></div></div></div><div class=\"panel\"><div class=\"card\" data-card-box></div><div class=\"ctrls\"><div class=\"op-row\"><button type=\"button\" class=\"btn-op\" data-demo hidden>▶ 示範</button></div><div class=\"sec-row\"><button type=\"button\" class=\"btn-sec\" data-retry>↺ 再試一次</button></div><div class=\"nav-row\"><button type=\"button\" class=\"btn-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"btn-pri\" data-next>下一步 →</button></div></div></div><p class=\"kbd-hint\">鍵盤：1 2 3 換燈泡・空白鍵 開關・H 移手感覺</p></div>";
export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const canvas = root.querySelector('canvas.stage');
  const g = canvas.getContext('2d');
  const cardBox = root.querySelector('[data-card-box]');
  const stepBtns = [...root.querySelectorAll('[data-step]')];
  const muteBtn = root.querySelector('[data-mute]');
  const demoBtn = root.querySelector('[data-demo]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const BULBS = {
    incan: {
      id: 'incan', name: '傳統燈泡', step: 1,
      elec: 1.0, light: 1.0, heat: 0.9,
      dots: 22, warmUp: 0.12,
      rgb: [255, 224, 140], glow: [255, 210, 110],
      board: { elec: 3, light: 3, heat: 3 },
      handMsg: '好燙！快拿開！',
      resMsg: '傳統燈泡很亮，可是用了很多電，大部分都變成了熱！',
      bookMsg: '課本說：傳統燈泡會浪費很多電能變成熱。'
    },
    cfl: {
      id: 'cfl', name: '省電燈泡', step: 2,
      elec: 0.25, light: 0.9, heat: 0.18,
      dots: 7, warmUp: 2.2,
      rgb: [248, 244, 222], glow: [244, 240, 212],
      board: { elec: 2, light: 2, heat: 1 },
      handMsg: '溫溫的。',
      resMsg: '省電燈泡用的電比較少，只有一點點熱。',
      bookMsg: '課本說：省電燈泡發出柔和的光，只產生一點熱。'
    },
    led: {
      id: 'led', name: 'LED 燈泡', step: 3,
      elec: 0.15, light: 1.05, heat: 0.08,
      dots: 4, warmUp: 0.08,
      rgb: [245, 252, 255], glow: [228, 246, 255],
      board: { elec: 1, light: 3, heat: 1 },
      handMsg: '只有一點點溫溫的。',
      resMsg: 'LED 燈泡用最少的電，一樣很亮，又不燙！',
      bookMsg: '課本說：LED 燈泡用電最少，一樣很亮且幾乎不燙。'
    }
  };
  const STEP_BULB = { 1: 'incan', 2: 'cfl', 3: 'led' };
  const ORDER = ['incan', 'cfl', 'led'];

  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = mqReduce.matches;
  mqReduce.addEventListener('change', e => { reducedMotion = e.matches; }, { signal: ctx.signal });

  let W = 680, H = 400, dpr = 1, L = {};
  let time = 0;

  const st = {
    step: 1,
    phase: 'guess',
    bulb: null,
    on: false,
    onTimer: 0,
    lightLevel: 0,
    heatProgress: 0,
    elecLevel: 0,
    guesses: { 1: null, 3: null },
    board: { incan: null, cfl: null, led: null },
    hand: { x: 0, y: 0, init: false, target: null, nearTime: 0, reacted: false, bubble: '' },
    drag: null,
    swapAnim: null,
    screwAnim: null,
    pops: [],
    demo: null,
    hoverSwitch: false,
    hoverBulb: null,
    hoverHand: false,
    socketNotice: { text: '', t: 0 }
  };

  function effectiveHeat() {
    if (!st.bulb) return 0;
    return BULBS[st.bulb].heat * st.heatProgress;
  }

  function sfx(kind) {
    const au = ctx.audio;
    if (!au || !au.enabled || !au.context) return;
    const ac = au.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const tone = (freq, endFreq, dur, type, vol, delay = 0) => {
      const o = ac.createOscillator();
      const gn = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, now + delay);
      if (endFreq !== freq) o.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + delay + dur);
      gn.gain.setValueAtTime(0.0001, now + delay);
      gn.gain.linearRampToValueAtTime(vol, now + delay + 0.012);
      gn.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      o.connect(gn).connect(ac.destination);
      o.start(now + delay);
      o.stop(now + delay + dur + 0.02);
    };
    if (kind === 'screw') {
      tone(320, 480, 0.06, 'triangle', 0.12, 0);
      tone(520, 740, 0.07, 'triangle', 0.14, 0.07);
    } else if (kind === 'unscrew') {
      tone(520, 340, 0.08, 'triangle', 0.09, 0);
    } else if (kind === 'switch') {
      tone(880, 260, 0.045, 'square', 0.08, 0);
    } else if (kind === 'hot') {
      tone(640, 380, 0.18, 'sawtooth', 0.07, 0);
      tone(520, 310, 0.18, 'triangle', 0.09, 0.09);
    } else if (kind === 'warm') {
      tone(440, 520, 0.16, 'sine', 0.09, 0);
    } else if (kind === 'done') {
      tone(523, 523, 0.14, 'sine', 0.09, 0);
      tone(659, 659, 0.14, 'sine', 0.09, 0.09);
      tone(784, 784, 0.22, 'sine', 0.1, 0.18);
    } else if (kind === 'guess') {
      tone(460, 560, 0.07, 'sine', 0.08, 0);
    }
  }

  function addPop(text, x, y, color = '#fff7d6') {
    st.pops.push({ text, x, y, color, age: 0, max: 0.9 });
  }

  function computeLayout() {
    const narrow = W < 560;
    const deskY = Math.round(H * (narrow ? 0.75 : 0.74));
    const bulbScale = narrow
      ? Math.max(0.62, Math.min(0.75, W / 515))
      : Math.max(0.78, Math.min(0.94, W / 740));

    const barsW = narrow
      ? Math.min(150, Math.round(W * 0.41))
      : Math.min(168, Math.round(W * 0.25));
    // Two rows (light, heat); electricity has its own meter by the wall outlet.
    const barsH = narrow ? 58 : Math.round(Math.min(68, H * 0.18));
    const bars = {
      x: W - barsW - (narrow ? 10 : 14),
      y: narrow ? 10 : 12,
      w: barsW,
      h: barsH
    };

    const win = narrow
      ? { x: 10, y: 10, w: Math.round(W * 0.28), h: Math.round(H * 0.22) }
      : { x: 18, y: 14, w: Math.min(148, Math.round(W * 0.21)), h: Math.round(H * 0.31) };

    const shelfW = narrow
      ? Math.min(178, Math.round(W * 0.47))
      : Math.min(226, Math.round(W * 0.34));
    const shelfX = W - shelfW - (narrow ? 8 : 14);
    const shelfY = Math.round(H * (narrow ? 0.59 : 0.60));
    const shelfBulbScale = bulbScale * (narrow ? 0.86 : 0.90);
    const shelfTop = shelfY - Math.round(64 * shelfBulbScale);
    const shelfSlots = {};
    ORDER.forEach((id, i) => {
      shelfSlots[id] = {
        x: shelfX + shelfW * (i + 0.5) / 3,
        y: shelfY - 30 * shelfBulbScale
      };
    });

    const lampX = Math.round(W * (narrow ? 0.23 : 0.30));
    const lampBaseY = deskY + (narrow ? 12 : 16);
    const socketX = lampX;
    const socketY = Math.round(H * (narrow ? 0.56 : 0.50));
    const bulbCenterY = socketY - 30 * bulbScale;
    const sw = { x: lampX, y: lampBaseY - 8, r: narrow ? 22 : 23 };
    const outlet = { x: narrow ? 24 : 44, y: Math.round(deskY - (narrow ? 46 : 66)) };
    // Vertical electricity meter on the wall, between the window and the outlet.
    const elecW = narrow ? 34 : 40;
    const elecTop = win.y + win.h + (narrow ? 8 : 12);
    const elecBottom = outlet.y - 21 - (narrow ? 6 : 8);
    const elecBar = {
      x: outlet.x - elecW / 2,
      y: elecTop,
      w: elecW,
      h: Math.max(56, elecBottom - elecTop)
    };
    const book = {
      x: Math.round(W * (narrow ? 0.53 : 0.50)),
      y: deskY + (narrow ? 34 : 34),
      w: narrow ? Math.min(84, Math.round(W * 0.23)) : Math.min(116, Math.round(W * 0.17)),
      h: narrow ? 36 : 46
    };
    const handHome = {
      x: Math.round(W * (narrow ? 0.85 : 0.84)),
      y: Math.round(deskY + (narrow ? 24 : 26))
    };
    const handFeel = {
      x: socketX + (narrow ? 46 : 62),
      y: bulbCenterY + (narrow ? 8 : 6)
    };
    L = {
      narrow, deskY, shelfX, shelfY, shelfW, shelfTop, shelfBulbScale, shelfSlots, bulbScale,
      lampX, lampBaseY, socketX, socketY, bulbCenterY, sw, outlet, book, bars, elecBar, win,
      handHome, handFeel,
      feelRadius: narrow ? 64 : 78
    };
    if (!st.hand.init) {
      st.hand.x = handHome.x;
      st.hand.y = handHome.y;
      st.hand.init = true;
    } else if (!st.drag && !st.hand.target) {
      if (isHandNear()) {
        st.hand.x = handFeel.x;
        st.hand.y = handFeel.y;
      } else {
        st.hand.x = handHome.x;
        st.hand.y = handHome.y;
      }
    }
  }

  function resize() {
    const cw = Math.max(280, Math.floor(lab.clientWidth || 680));
    lab.classList.toggle('wide', cw >= 560);
    const ratio = cw < 560 ? 1.05 : 1.7;
    const ch = Math.max(240, Math.min(520, Math.round(cw / ratio)));
    const ndpr = Math.min(window.devicePixelRatio || 1, 2);
    // The lab's height changes with the message card; skip if the canvas size is unchanged
    // (re-assigning canvas.width would blank the stage for a frame).
    if (cw === W && ch === H && ndpr === dpr && canvas.width === Math.round(W * dpr)) return;
    W = cw;
    H = ch;
    dpr = ndpr;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.height = H + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeLayout();
    draw();
  }

  function isHandNear() {
    return Math.hypot(st.hand.x - L.socketX, st.hand.y - L.bulbCenterY) < L.feelRadius;
  }

  function installBulb(id, instant = false) {
    if (!BULBS[id]) return;
    st.socketNotice.t = 0;
    if (st.bulb === id && !st.swapAnim) {
      if (instant) {
        st.screwAnim = null;
      }
      renderUI();
      return;
    }
    const prev = st.bulb;
    st.on = false;
    st.onTimer = 0;
    st.lightLevel = 0;
    st.heatProgress = 0;
    st.elecLevel = 0;
    st.hand.reacted = false;
    st.hand.nearTime = 0;
    st.hand.bubble = '';
    if (instant) {
      st.bulb = id;
      st.swapAnim = null;
      st.screwAnim = null;
      renderUI();
      return;
    }
    const fromSlot = L.shelfSlots[id];
    if (prev) {
      sfx('unscrew');
      st.bulb = null;
      st.swapAnim = {
        outId: prev,
        inId: id,
        t: 0,
        dur: 0.34,
        outTo: L.shelfSlots[prev],
        inFrom: { x: fromSlot.x, y: fromSlot.y }
      };
    } else {
      st.bulb = null;
      st.swapAnim = {
        outId: null,
        inId: id,
        t: 0,
        dur: 0.24,
        outTo: null,
        inFrom: { x: fromSlot.x, y: fromSlot.y }
      };
    }
    renderUI();
  }

  function finishScrew(id) {
    st.bulb = id;
    st.screwAnim = { t: 0, dur: 0.32 };
    sfx('screw');
    addPop('喀！', L.socketX, L.socketY - 22, '#ffe9a8');
    renderUI();
  }

  function toggleSwitch(forceVal) {
    if (!st.bulb) {
      sfx('switch');
      st.socketNotice = { text: '先裝燈泡喔！', t: 1.5 };
      return;
    }
    const next = typeof forceVal === 'boolean' ? forceVal : !st.on;
    if (next === st.on) return;
    st.on = next;
    sfx('switch');
    addPop(next ? '啪！' : '喀', L.sw.x, L.sw.y - 26, '#c7f7e6');
    if (next) {
      st.onTimer = 0;
      st.hand.reacted = false;
      st.hand.nearTime = 0;
      st.hand.bubble = '';
    } else {
      st.hand.bubble = '';
    }
    renderUI();
  }

  function moveHandToggle(forceNear) {
    const goNear = typeof forceNear === 'boolean' ? forceNear : !isHandNear();
    st.hand.target = goNear ? { x: L.handFeel.x, y: L.handFeel.y } : { x: L.handHome.x, y: L.handHome.y };
    if (!goNear) st.hand.bubble = '';
  }

  function completeCurrentStep() {
    const bId = STEP_BULB[st.step];
    const b = BULBS[bId];
    st.board[bId] = { ...b.board };
    if (st.phase !== 'result') {
      st.phase = 'result';
      sfx('done');
    }
    renderBoard();
    renderUI();
  }

  function setStep(n, opts = {}) {
    const sn = Math.max(1, Math.min(3, Math.round(Number(n) || 1)));
    st.demo = null;
    st.drag = null;
    st.step = sn;
    st.phase = (sn === 2) ? 'act' : 'guess';
    st.on = false;
    st.onTimer = 0;
    st.lightLevel = 0;
    st.heatProgress = 0;
    st.elecLevel = 0;
    st.hand.target = { x: L.handHome.x, y: L.handHome.y };
    st.hand.reacted = false;
    st.hand.nearTime = 0;
    st.hand.bubble = '';
    if (opts.clearGuess) st.guesses[sn] = null;
    if (sn === 1 && opts.resetBulb) st.bulb = null;
    renderBoard();
    renderUI();
  }

  function startDemo() {
    const targetId = STEP_BULB[st.step];
    if (st.phase === 'guess' || st.phase === 'result') {
      st.phase = 'act';
    }
    st.hand.target = { x: L.handHome.x, y: L.handHome.y };
    st.hand.reacted = false;
    st.hand.nearTime = 0;
    st.hand.bubble = '';
    st.demo = { step: st.step, targetId, stage: 0, t: 0 };
    renderUI();
  }

  function retryStep() {
    const bId = STEP_BULB[st.step];
    st.demo = null;
    st.board[bId] = null;
    if (st.bulb === bId) st.bulb = null;
    setStep(st.step, { clearGuess: true });
  }

  function renderBoard() {
    ORDER.forEach(id => {
      const card = root.querySelector(`[data-card="${id}"]`);
      const rec = st.board[id];
      card.classList.toggle('active', STEP_BULB[st.step] === id);
      card.classList.toggle('filled', !!rec);
      const fillSlot = (kind, icon) => {
        const el = root.querySelector(`[data-slot="${id}-${kind}"]`);
        if (rec) {
          el.classList.add('has');
          el.textContent = icon.repeat(rec[kind]);
        } else {
          el.classList.remove('has');
          el.innerHTML = '<span class="ph"></span>';
        }
      };
      fillSlot('elec', '⚡');
      fillSlot('light', '💡');
      fillSlot('heat', '🔥');
    });
  }

  function miniBulbSvg(id) {
    if (id === 'incan') {
      return '<svg viewBox="0 0 36 44" aria-hidden="true"><path d="M18 3C10 3 5 9 5 16c0 5 3 8 6 12 1 1.5 1.5 3 1.5 4h11c0-1 .5-2.5 1.5-4 3-4 6-7 6-12 0-7-5-13-13-13z" fill="#fff7d6" stroke="#c89a35" stroke-width="2"/><path d="M14 27v-7l2-2 2 3 2-3 2 2v7" fill="none" stroke="#d97724" stroke-width="1.6"/><rect x="12.5" y="32" width="11" height="7" rx="2" fill="#b4bec4" stroke="#6f7c84" stroke-width="1.2"/></svg>';
    }
    if (id === 'cfl') {
      return '<svg viewBox="0 0 36 44" aria-hidden="true"><rect x="9" y="5" width="18" height="4.6" rx="2.3" transform="rotate(-7 18 7)" fill="#f7fbfc" stroke="#8aa0a8" stroke-width="1.5"/><rect x="8.5" y="11" width="19" height="4.6" rx="2.3" transform="rotate(-7 18 13)" fill="#f7fbfc" stroke="#8aa0a8" stroke-width="1.5"/><rect x="9" y="17" width="18" height="4.6" rx="2.3" transform="rotate(-7 18 19)" fill="#f7fbfc" stroke="#8aa0a8" stroke-width="1.5"/><path d="M11 23h14l-1.5 9h-11z" fill="#eef4f5" stroke="#8aa0a8" stroke-width="1.4"/><rect x="12.5" y="32" width="11" height="7" rx="2" fill="#b4bec4" stroke="#6f7c84" stroke-width="1.2"/></svg>';
    }
    return '<svg viewBox="0 0 36 44" aria-hidden="true"><path d="M7 20a11 11 0 1 1 22 0z" fill="#ffffff" stroke="#89a3ac" stroke-width="1.7"/><path d="M8.5 20h19l-3 12h-13z" fill="#cfd9de" stroke="#7d8f99" stroke-width="1.4"/><rect x="12.5" y="32" width="11" height="7" rx="2" fill="#b4bec4" stroke="#6f7c84" stroke-width="1.2"/></svg>';
  }

  function renderUI() {
    stepBtns.forEach(b => {
      const n = Number(b.dataset.step);
      b.classList.toggle('on', n === st.step);
      b.classList.toggle('done', !!st.board[STEP_BULB[n]]);
      b.setAttribute('aria-selected', n === st.step ? 'true' : 'false');
    });
    prevBtn.disabled = st.step <= 1;
    nextBtn.disabled = st.step >= 3;
    demoBtn.disabled = !!st.demo;
    // Demo is an operation button: hidden until the guess has been answered.
    demoBtn.hidden = st.phase === 'guess';
    muteBtn.textContent = (ctx.audio && !ctx.audio.enabled) ? '🔇' : '🔊';

    const targetId = STEP_BULB[st.step];
    const target = BULBS[targetId];
    const allDone = !!(st.board.incan && st.board.cfl && st.board.led);

    if (st.phase === 'guess') {
      if (st.step === 1) {
        cardBox.innerHTML =
          '<span class="tag">先猜一猜</span>' +
          '<p class="msg">傳統燈泡亮了一陣子，用手靠近會？</p>' +
          '<div class="opts">' +
            '<button type="button" class="opt-btn" data-guess="cold">❄️ 冷冷的</button>' +
            '<button type="button" class="opt-btn" data-guess="warm">🌤️ 溫溫的</button>' +
            '<button type="button" class="opt-btn" data-guess="hot">🔥 好燙！</button>' +
          '</div>';
      } else {
        cardBox.innerHTML =
          '<span class="tag">先猜一猜</span>' +
          '<p class="msg">哪一顆燈泡用最少的電？</p>' +
          '<div class="opts">' +
            ORDER.map(id => `<button type="button" class="opt-btn" data-guess="${id}">${miniBulbSvg(id)}<span>${BULBS[id].name}</span></button>`).join('') +
          '</div>';
      }
      cardBox.querySelectorAll('[data-guess]').forEach(btn => {
        btn.addEventListener('click', () => {
          st.guesses[st.step] = btn.dataset.guess;
          st.phase = 'act';
          sfx('guess');
          renderUI();
        }, { signal: ctx.signal });
      });
    } else if (st.phase === 'act') {
      let line1 = '';
      let line2 = '';
      if (st.bulb !== targetId) {
        line1 = st.bulb
          ? `把${target.name}拖到燈頭換上去！`
          : `把架上的${target.name}拖到燈頭。`;
        line2 = '裝好後，按檯燈開關看看。';
      } else if (!st.on) {
        line1 = `${target.name}裝好了！按一下檯燈開關。`;
        line2 = '開燈後觀察電線光點和燈光。';
      } else {
        line1 = st.step === 2
          ? '慢慢變亮了！把手拖到燈泡旁邊感覺。'
          : '亮起來了！把手拖到燈泡旁邊感覺。';
        line2 = '也可以按「示範」看完整動作。';
      }
      cardBox.innerHTML =
        '<span class="tag">動手做做看</span>' +
        `<p class="msg">${line1}</p>` +
        `<p class="submsg">${line2}</p>`;
    } else {
      let guessLine = '';
      if (st.step === 1 && st.guesses[1]) {
        guessLine = st.guesses[1] === 'hot'
          ? '你猜對了！傳統燈泡真的好燙！'
          : '其實會好燙喔！手一靠近就變紅了。';
      } else if (st.step === 3 && st.guesses[3]) {
        guessLine = st.guesses[3] === 'led'
          ? '你猜對了！LED 燈泡用最少的電！'
          : '答案是 LED 燈泡，電線光點最少！';
      }
      const bookText = (st.step === 3 && allDone)
        ? '課本說：每一種新燈泡，都改進了舊的設計。'
        : target.bookMsg;
      cardBox.innerHTML =
        '<span class="tag res">看結果</span>' +
        (guessLine ? `<p class="msg">${guessLine}</p>` : '') +
        `<p class="${guessLine ? 'submsg' : 'msg'}">${target.resMsg}</p>` +
        `<p class="book-line">${bookText}</p>`;
    }
  }

  function update(dtMs) {
    const dt = Math.min(0.05, dtMs / 1000);
    time += dt;

    if (st.socketNotice.t > 0) st.socketNotice.t = Math.max(0, st.socketNotice.t - dt);

    if (st.swapAnim) {
      st.swapAnim.t += dt;
      if (st.swapAnim.t >= st.swapAnim.dur) {
        const inId = st.swapAnim.inId;
        st.swapAnim = null;
        finishScrew(inId);
      }
    }
    if (st.screwAnim) {
      st.screwAnim.t += dt;
      if (st.screwAnim.t >= st.screwAnim.dur) st.screwAnim = null;
    }

    if (st.on && st.bulb) {
      const b = BULBS[st.bulb];
      st.onTimer += dt;
      const targetLight = b.id === 'cfl'
        ? (0.32 + 0.68 * Math.min(1, st.onTimer / b.warmUp)) * b.light
        : Math.min(1, st.onTimer / b.warmUp) * b.light;
      st.lightLevel += (targetLight - st.lightLevel) * Math.min(1, dt * 10);
      st.heatProgress = Math.min(1, st.heatProgress + dt / 3.0);
      st.elecLevel += (b.elec - st.elecLevel) * Math.min(1, dt * 10);
    } else {
      st.lightLevel += (0 - st.lightLevel) * Math.min(1, dt * 12);
      st.heatProgress = Math.max(0, st.heatProgress - dt / 1.5);
      st.elecLevel += (0 - st.elecLevel) * Math.min(1, dt * 12);
      if (st.lightLevel < 0.005) st.lightLevel = 0;
      if (st.elecLevel < 0.005) st.elecLevel = 0;
    }

    if (st.hand.target && (!st.drag || st.drag.type !== 'hand')) {
      const dx = st.hand.target.x - st.hand.x;
      const dy = st.hand.target.y - st.hand.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 2) {
        st.hand.x = st.hand.target.x;
        st.hand.y = st.hand.target.y;
        st.hand.target = null;
      } else {
        const spd = Math.min(1, dt * 8.5);
        st.hand.x += dx * spd;
        st.hand.y += dy * spd;
      }
    }

    const near = isHandNear();
    if (near && st.bulb) {
      const b = BULBS[st.bulb];
      if (!st.on) {
        st.hand.bubble = '還沒亮，冷冷的。';
        st.hand.nearTime = 0;
      } else {
        st.hand.nearTime += dt;
        const readyTime = b.id === 'incan' ? 0.9 : b.id === 'cfl' ? 1.0 : 0.4;
        if (st.onTimer >= readyTime || st.heatProgress >= 0.35) {
          st.hand.bubble = b.handMsg;
          if (!st.hand.reacted) {
            st.hand.reacted = true;
            sfx(b.id === 'incan' ? 'hot' : 'warm');
          }
          if (st.phase === 'act' && st.bulb === STEP_BULB[st.step] && st.hand.nearTime >= 0.45) {
            completeCurrentStep();
          }
        } else {
          st.hand.bubble = b.id === 'incan' ? '開始變熱了…' : '慢慢亮起來…';
        }
      }
    } else if (!st.drag || st.drag.type !== 'hand') {
      st.hand.nearTime = 0;
      if (!near) st.hand.bubble = '';
    }

    if (st.demo) {
      const d = st.demo;
      d.t += dt;
      if (d.stage === 0) {
        if (st.bulb !== d.targetId) {
          installBulb(d.targetId);
        }
        d.stage = 1;
        d.t = 0;
      } else if (d.stage === 1) {
        if (!st.swapAnim && !st.screwAnim && d.t >= 0.25) {
          toggleSwitch(true);
          d.stage = 2;
          d.t = 0;
        }
      } else if (d.stage === 2) {
        const wait = d.targetId === 'led' ? 1.1 : 1.9;
        if (d.t >= wait) {
          moveHandToggle(true);
          d.stage = 3;
          d.t = 0;
        }
      } else if (d.stage === 3) {
        if (st.phase === 'result' || d.t >= 2.2) {
          if (st.phase !== 'result') completeCurrentStep();
          st.demo = null;
          renderUI();
        }
      }
    }

    for (let i = st.pops.length - 1; i >= 0; i--) {
      st.pops[i].age += dt;
      if (st.pops[i].age >= st.pops[i].max) st.pops.splice(i, 1);
    }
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

  function cubicPt(p0, p1, p2, p3, u) {
    const m = 1 - u;
    return {
      x: m * m * m * p0.x + 3 * m * m * u * p1.x + 3 * m * u * u * p2.x + u * u * u * p3.x,
      y: m * m * m * p0.y + 3 * m * m * u * p1.y + 3 * m * u * u * p2.y + u * u * u * p3.y
    };
  }

  function drawRoom() {
    const wallG = g.createLinearGradient(0, 0, 0, L.deskY);
    wallG.addColorStop(0, '#182433');
    wallG.addColorStop(1, '#25374a');
    g.fillStyle = wallG;
    g.fillRect(0, 0, W, L.deskY);

    g.fillStyle = 'rgba(255,255,255,0.024)';
    for (let x = 18; x < W; x += 34) g.fillRect(x, 0, 10, L.deskY);

    const b = st.bulb ? BULBS[st.bulb] : null;
    if (b && st.lightLevel > 0.01) {
      const amt = Math.min(1.05, st.lightLevel);
      const rad = Math.max(W, H) * (0.46 + 0.14 * amt);
      const lg = g.createRadialGradient(L.socketX, L.bulbCenterY, 8, L.socketX, L.bulbCenterY, rad);
      lg.addColorStop(0, `rgba(${b.rgb[0]},${b.rgb[1]},${b.rgb[2]},${0.36 * amt})`);
      lg.addColorStop(0.45, `rgba(${b.glow[0]},${b.glow[1]},${b.glow[2]},${0.15 * amt})`);
      lg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = lg;
      g.fillRect(0, 0, W, L.deskY);
    }

    const w = L.win;
    g.save();
    rr(w.x, w.y, w.w, w.h, 8);
    g.clip();
    const sky = g.createLinearGradient(w.x, w.y, w.x, w.y + w.h);
    sky.addColorStop(0, '#0a1426');
    sky.addColorStop(1, '#1d3458');
    g.fillStyle = sky;
    g.fillRect(w.x, w.y, w.w, w.h);

    const mx = w.x + w.w * 0.74, my = w.y + w.h * 0.27;
    g.fillStyle = 'rgba(255, 241, 184, 0.16)';
    g.beginPath(); g.arc(mx, my, 15, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff0b3';
    g.beginPath(); g.arc(mx, my, 8, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#0e1b33';
    g.beginPath(); g.arc(mx + 3, my - 1.8, 6.6, 0, Math.PI * 2); g.fill();

    const stars = [[0.18, 0.22], [0.38, 0.16], [0.54, 0.34], [0.24, 0.52], [0.66, 0.56], [0.85, 0.48]];
    stars.forEach((s, i) => {
      const tw = reducedMotion ? 0.8 : (0.45 + 0.55 * Math.sin(time * 2.1 + i * 1.7));
      g.fillStyle = `rgba(255,250,220,${tw})`;
      g.beginPath();
      g.arc(w.x + w.w * s[0], w.y + w.h * s[1], 1.4, 0, Math.PI * 2);
      g.fill();
    });

    const cx = w.x + ((time * (reducedMotion ? 0 : 4) + 18) % (w.w + 40)) - 20;
    g.fillStyle = 'rgba(130,165,210,0.16)';
    g.beginPath();
    g.ellipse(cx, w.y + w.h * 0.44, 16, 5, 0, 0, Math.PI * 2);
    g.ellipse(cx + 11, w.y + w.h * 0.42, 11, 4.5, 0, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#112138';
    g.beginPath();
    g.moveTo(w.x, w.y + w.h);
    g.quadraticCurveTo(w.x + w.w * 0.32, w.y + w.h * 0.66, w.x + w.w * 0.65, w.y + w.h * 0.84);
    g.quadraticCurveTo(w.x + w.w * 0.86, w.y + w.h * 0.72, w.x + w.w, w.y + w.h * 0.86);
    g.lineTo(w.x + w.w, w.y + w.h);
    g.closePath();
    g.fill();
    g.restore();

    g.strokeStyle = '#6c523b';
    g.lineWidth = 4.5;
    rr(w.x, w.y, w.w, w.h, 8);
    g.stroke();
    g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(w.x + w.w / 2, w.y); g.lineTo(w.x + w.w / 2, w.y + w.h);
    g.moveTo(w.x, w.y + w.h * 0.55); g.lineTo(w.x + w.w, w.y + w.h * 0.55);
    g.stroke();
    g.fillStyle = '#856549';
    rr(w.x - 4, w.y + w.h - 2, w.w + 8, 6, 3);
    g.fill();

    g.fillStyle = '#2d4152';
    g.fillRect(0, L.deskY - 6, W, 6);
  }

  function drawDesk() {
    const dg = g.createLinearGradient(0, L.deskY, 0, H);
    dg.addColorStop(0, '#5e422e');
    dg.addColorStop(0.28, '#4e3624');
    dg.addColorStop(1, '#362518');
    g.fillStyle = dg;
    g.fillRect(0, L.deskY, W, H - L.deskY);

    g.strokeStyle = 'rgba(255,220,180,0.07)';
    g.lineWidth = 1.5;
    for (let y = L.deskY + 12; y < H; y += 16) {
      g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(W * 0.35, y - 3, W * 0.65, y + 4, W, y - 1);
      g.stroke();
    }

    const b = st.bulb ? BULBS[st.bulb] : null;
    if (b && st.lightLevel > 0.01) {
      const amt = Math.min(1.08, st.lightLevel);
      const poolX = L.lampX * 0.34 + L.book.x * 0.66;
      const poolY = L.book.y + 4;
      const rx = Math.max(L.book.w * 1.15, Math.abs(L.book.x - L.lampX) + L.book.w * 0.68);
      const ry = Math.max(36, (H - L.deskY) * 0.52);

      g.save();
      g.beginPath();
      g.rect(0, L.deskY, W, H - L.deskY);
      g.clip();
      g.translate(poolX, poolY);
      g.scale(1, ry / rx);
      const pg = g.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
      pg.addColorStop(0, `rgba(${b.rgb[0]},${b.rgb[1]},${b.rgb[2]},${0.62 * amt})`);
      pg.addColorStop(0.55, `rgba(${b.glow[0]},${b.glow[1]},${b.glow[2]},${0.32 * amt})`);
      pg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = pg;
      g.beginPath();
      g.arc(0, 0, rx, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    const bk = L.book;
    const bright = Math.min(1.05, st.lightLevel);
    g.save();
    g.translate(bk.x, bk.y);
    g.fillStyle = `rgba(0,0,0,${0.26 + 0.14 * bright})`;
    g.beginPath();
    g.ellipse(4, bk.h * 0.48, bk.w * 0.56, 10, 0, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = bright > 0.2 ? '#2e636e' : '#1f424a';
    rr(-bk.w * 0.52, -bk.h * 0.42, bk.w * 1.04, bk.h * 0.92, 5);
    g.fill();

    const rT = Math.min(255, Math.round(142 + 112 * bright));
    const gT = Math.min(255, Math.round(138 + 110 * bright));
    const bT = Math.min(255, Math.round(132 + (b && b.id === 'led' ? 120 : 94) * bright));
    g.fillStyle = `rgb(${rT},${gT},${bT})`;
    g.beginPath();
    g.moveTo(0, -bk.h * 0.34);
    g.quadraticCurveTo(-bk.w * 0.25, -bk.h * 0.48, -bk.w * 0.48, -bk.h * 0.34);
    g.lineTo(-bk.w * 0.46, bk.h * 0.4);
    g.quadraticCurveTo(-bk.w * 0.22, bk.h * 0.28, 0, bk.h * 0.42);
    g.quadraticCurveTo(bk.w * 0.22, bk.h * 0.28, bk.w * 0.46, bk.h * 0.4);
    g.lineTo(bk.w * 0.48, -bk.h * 0.34);
    g.quadraticCurveTo(bk.w * 0.25, -bk.h * 0.48, 0, -bk.h * 0.34);
    g.fill();

    g.strokeStyle = 'rgba(60,55,48,0.28)';
    g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(0, -bk.h * 0.34); g.lineTo(0, bk.h * 0.42); g.stroke();

    g.strokeStyle = `rgba(62,72,82,${0.22 + 0.34 * bright})`;
    g.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      const ly = -bk.h * 0.22 + i * (bk.h * 0.16);
      g.beginPath();
      g.moveTo(-bk.w * 0.38, ly); g.lineTo(-bk.w * 0.08, ly);
      g.moveTo(bk.w * 0.08, ly); g.lineTo(bk.w * 0.38, ly);
      g.stroke();
    }
    g.fillStyle = '#d9534f';
    g.fillRect(4, -bk.h * 0.34, 4, bk.h * 0.82);
    g.restore();

    g.save();
    g.translate(bk.x + bk.w * 0.56, bk.y + bk.h * 0.25);
    g.rotate(-0.32);
    g.fillStyle = 'rgba(0,0,0,0.28)';
    g.fillRect(-16, 4, 42, 4);
    g.fillStyle = '#f2b830';
    g.fillRect(-18, -2.5, 34, 5.5);
    g.fillStyle = '#f2c89d';
    g.beginPath(); g.moveTo(16, -2.5); g.lineTo(24, 0.2); g.lineTo(16, 3); g.closePath(); g.fill();
    g.fillStyle = '#2d3436';
    g.beginPath(); g.moveTo(21.2, -0.8); g.lineTo(24, 0.2); g.lineTo(21.2, 1.3); g.closePath(); g.fill();
    g.fillStyle = '#e88b8b';
    rr(-23, -2.5, 5.5, 5.5, 1.5); g.fill();
    g.restore();
  }

  function drawLightCone() {
    const b = st.bulb ? BULBS[st.bulb] : null;
    if (!b || st.lightLevel <= 0.01) return;
    const amt = Math.min(1.08, st.lightLevel);
    const ox = L.socketX;
    const oy = L.bulbCenterY + 2;
    const leftX = Math.max(8, L.lampX - (L.narrow ? 72 : 112));
    const rightX = Math.min(W - 8, L.book.x + L.book.w * 0.92);
    const botY = Math.min(H, L.book.y + L.book.h * 0.88);
    const midX = (leftX + rightX) * 0.5;

    g.save();
    const cg1 = g.createLinearGradient(ox, oy, midX, botY);
    cg1.addColorStop(0, `rgba(${b.rgb[0]},${b.rgb[1]},${b.rgb[2]},${0.30 * amt})`);
    cg1.addColorStop(0.52, `rgba(${b.glow[0]},${b.glow[1]},${b.glow[2]},${0.17 * amt})`);
    cg1.addColorStop(0.86, `rgba(${b.glow[0]},${b.glow[1]},${b.glow[2]},${0.09 * amt})`);
    cg1.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = cg1;
    g.beginPath();
    g.moveTo(ox - 15 * L.bulbScale, oy);
    g.lineTo(ox + 15 * L.bulbScale, oy);
    g.lineTo(rightX, botY);
    g.quadraticCurveTo(midX, botY + 14, leftX, botY);
    g.closePath();
    g.fill();

    const inL = Math.max(16, L.lampX - (L.narrow ? 34 : 56));
    const inR = Math.min(W - 12, L.book.x + L.book.w * 0.64);
    const inMid = (inL + inR) * 0.5;
    const cg2 = g.createLinearGradient(ox, oy, inMid, botY - 4);
    cg2.addColorStop(0, `rgba(${b.rgb[0]},${b.rgb[1]},${b.rgb[2]},${0.24 * amt})`);
    cg2.addColorStop(0.6, `rgba(${b.rgb[0]},${b.rgb[1]},${b.rgb[2]},${0.12 * amt})`);
    cg2.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = cg2;
    g.beginPath();
    g.moveTo(ox - 8 * L.bulbScale, oy);
    g.lineTo(ox + 8 * L.bulbScale, oy);
    g.lineTo(inR, botY - 4);
    g.quadraticCurveTo(inMid, botY + 6, inL, botY - 4);
    g.closePath();
    g.fill();
    g.restore();
  }

  function drawOutletAndCord() {
    const o = L.outlet;
    g.fillStyle = '#d8dfd8';
    rr(o.x - 15, o.y - 21, 30, 42, 6);
    g.fill();
    g.strokeStyle = '#9aa8a0';
    g.lineWidth = 1.5;
    g.stroke();
    g.fillStyle = '#404b4a';
    g.fillRect(o.x - 6, o.y - 11, 3, 9);
    g.fillRect(o.x + 3, o.y - 11, 3, 9);

    g.fillStyle = '#24454c';
    rr(o.x - 10, o.y + 1, 20, 14, 4);
    g.fill();
    g.fillStyle = '#3d6972';
    rr(o.x - 5, o.y + 4, 10, 6, 2);
    g.fill();

    const p0 = { x: o.x, y: o.y + 15 };
    const p1 = { x: o.x + 4, y: L.deskY + 24 };
    const p2 = { x: L.lampX - (L.narrow ? 46 : 70), y: L.deskY + 32 };
    const p3 = { x: L.lampX - 28, y: L.lampBaseY + 2 };

    g.strokeStyle = '#182428';
    g.lineWidth = 6.5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(p0.x, p0.y);
    g.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
    g.stroke();

    g.strokeStyle = '#364d54';
    g.lineWidth = 2;
    g.stroke();

    if (st.on && st.bulb && st.elecLevel > 0.02) {
      const b = BULBS[st.bulb];
      g.strokeStyle = `rgba(31, 158, 110, ${0.22 + 0.3 * b.elec})`;
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(p0.x, p0.y);
      g.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
      g.stroke();

      const n = b.dots;
      const spd = 0.34;
      for (let i = 0; i < n; i++) {
        const u = ((i / n) + time * spd) % 1;
        const pt = cubicPt(p0, p1, p2, p3, u);
        g.fillStyle = 'rgba(31, 158, 110, 0.45)';
        g.beginPath(); g.arc(pt.x, pt.y, 6.2, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#47e8a8';
        g.beginPath(); g.arc(pt.x, pt.y, 3.3, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#eafff5';
        g.beginPath(); g.arc(pt.x, pt.y, 1.4, 0, Math.PI * 2); g.fill();
      }
      const neckDots = Math.max(2, Math.round(b.dots / 5));
      for (let i = 0; i < neckDots; i++) {
        const u = ((i / neckDots) + time * 0.7) % 1;
        const ny = (L.lampBaseY - 22) - u * (L.lampBaseY - 22 - L.socketY - 10);
        g.fillStyle = '#47e8a8';
        g.beginPath(); g.arc(L.lampX, ny, 2.8, 0, Math.PI * 2); g.fill();
      }
    }
  }

  function drawLamp() {
    g.fillStyle = 'rgba(0,0,0,0.36)';
    g.beginPath();
    g.ellipse(L.lampX, L.lampBaseY + 14, 46, 10, 0, 0, Math.PI * 2);
    g.fill();

    const neckG = g.createLinearGradient(L.lampX - 7, 0, L.lampX + 7, 0);
    neckG.addColorStop(0, '#80663e');
    neckG.addColorStop(0.45, '#e8cd94');
    neckG.addColorStop(1, '#6f5631');
    g.fillStyle = neckG;
    rr(L.lampX - 6, L.socketY + 12, 12, L.lampBaseY - L.socketY - 22, 4);
    g.fill();

    const cupG = g.createLinearGradient(L.lampX - 18, 0, L.lampX + 18, 0);
    cupG.addColorStop(0, '#6e5734');
    cupG.addColorStop(0.4, '#e7cb92');
    cupG.addColorStop(1, '#5d4729');
    g.fillStyle = cupG;
    rr(L.lampX - 17, L.socketY - 6, 34, 24, 6);
    g.fill();
    g.strokeStyle = '#3f301b';
    g.lineWidth = 1.5;
    g.stroke();

    g.fillStyle = '#252c31';
    g.beginPath();
    g.ellipse(L.lampX, L.socketY - 4, 14, 5, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#9aa8b0';
    g.lineWidth = 1.2;
    g.beginPath();
    g.ellipse(L.lampX, L.socketY - 3, 11, 3.5, 0, 0, Math.PI * 2);
    g.stroke();

    const wantDrop = (st.drag && st.drag.type === 'bulb') || (!st.bulb && st.phase === 'act');
    if (wantDrop) {
      const pulse = reducedMotion ? 0.8 : (0.55 + 0.45 * Math.sin(time * 4.5));
      g.save();
      g.strokeStyle = `rgba(255, 224, 118, ${0.45 + 0.5 * pulse})`;
      g.lineWidth = 2.5;
      g.setLineDash([6, 4]);
      g.beginPath();
      g.arc(L.socketX, L.bulbCenterY, 29 * L.bulbScale, 0, Math.PI * 2);
      g.stroke();
      g.restore();
      if (!st.bulb) {
        g.font = '700 14px system-ui, sans-serif';
        g.textAlign = 'center';
        g.fillStyle = '#ffe599';
        g.fillText('拖到這裡', L.socketX, L.bulbCenterY - 34 * L.bulbScale);
      }
    }

    const baseG = g.createLinearGradient(L.lampX - 42, L.lampBaseY - 22, L.lampX + 42, L.lampBaseY + 14);
    baseG.addColorStop(0, '#2f727b');
    baseG.addColorStop(0.5, '#1f555c');
    baseG.addColorStop(1, '#14383d');
    g.fillStyle = baseG;
    g.beginPath();
    g.moveTo(L.lampX - 42, L.lampBaseY + 12);
    g.quadraticCurveTo(L.lampX - 38, L.lampBaseY - 22, L.lampX, L.lampBaseY - 24);
    g.quadraticCurveTo(L.lampX + 38, L.lampBaseY - 22, L.lampX + 42, L.lampBaseY + 12);
    g.closePath();
    g.fill();
    g.strokeStyle = '#0f2b2f';
    g.lineWidth = 1.6;
    g.stroke();

    g.fillStyle = 'rgba(255,255,255,0.16)';
    g.beginPath();
    g.ellipse(L.lampX - 14, L.lampBaseY - 12, 15, 4, -0.25, 0, Math.PI * 2);
    g.fill();

    const sw = L.sw;
    g.save();
    if (st.hoverSwitch) {
      g.strokeStyle = '#ffe28a';
      g.lineWidth = 3;
      g.beginPath(); g.arc(sw.x, sw.y, sw.r - 2, 0, Math.PI * 2); g.stroke();
    }
    g.fillStyle = st.on ? '#2ab57f' : '#d9694a';
    rr(sw.x - 24, sw.y - 12, 48, 24, 12);
    g.fill();
    g.strokeStyle = '#fff';
    g.lineWidth = 1.8;
    g.stroke();
    g.font = '700 14px system-ui, sans-serif';
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(st.on ? '開' : '關', sw.x, sw.y + 0.5);
    g.restore();

    if (st.socketNotice.t > 0) {
      drawSpeechBubble(L.socketX, L.bulbCenterY - 40, st.socketNotice.text, false);
    }
  }

  function drawBulb(type, x, y, sc, onAmt, angle = 0) {
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    g.scale(sc, sc);

    const b = BULBS[type];
    if (onAmt > 0.01) {
      const shimmer = reducedMotion ? 1 : (0.97 + 0.03 * Math.sin(time * 8));
      const rGlow = (type === 'led' ? 76 : type === 'incan' ? 74 : 66) * Math.min(1.1, onAmt) * shimmer;
      const gg = g.createRadialGradient(0, -10, 4, 0, -10, rGlow);
      gg.addColorStop(0, `rgba(${b.rgb[0]},${b.rgb[1]},${b.rgb[2]},${0.85 * Math.min(1, onAmt)})`);
      gg.addColorStop(0.45, `rgba(${b.glow[0]},${b.glow[1]},${b.glow[2]},${0.35 * Math.min(1, onAmt)})`);
      gg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gg;
      g.beginPath(); g.arc(0, -10, rGlow, 0, Math.PI * 2); g.fill();
    }

    const baseG = g.createLinearGradient(-11, 0, 11, 0);
    baseG.addColorStop(0, '#78858d');
    baseG.addColorStop(0.42, '#dce5ea');
    baseG.addColorStop(1, '#5a666e');
    g.fillStyle = baseG;
    rr(-10, 14, 20, 15, 3);
    g.fill();
    g.strokeStyle = '#475259';
    g.lineWidth = 1.2;
    for (let ry = 17; ry <= 26; ry += 3.5) {
      g.beginPath(); g.moveTo(-10, ry); g.lineTo(10, ry + 1.5); g.stroke();
    }
    g.fillStyle = '#333b40';
    g.beginPath();
    g.moveTo(-6, 29); g.lineTo(6, 29); g.lineTo(3.5, 33); g.lineTo(-3.5, 33); g.closePath();
    g.fill();

    if (type === 'incan') {
      g.beginPath();
      g.moveTo(-10, 14);
      g.bezierCurveTo(-11, 4, -22, -2, -22, -16);
      g.bezierCurveTo(-22, -31, -12, -39, 0, -39);
      g.bezierCurveTo(12, -39, 22, -31, 22, -16);
      g.bezierCurveTo(22, -2, 11, 4, 10, 14);
      g.closePath();

      const gl = g.createRadialGradient(-6, -22, 2, 0, -14, 28);
      if (onAmt > 0.02) {
        gl.addColorStop(0, `rgba(255,253,235,${0.55 + 0.42 * onAmt})`);
        gl.addColorStop(0.65, `rgba(255,220,115,${0.32 + 0.55 * onAmt})`);
        gl.addColorStop(1, 'rgba(255,190,85,0.45)');
      } else {
        gl.addColorStop(0, 'rgba(240,250,255,0.34)');
        gl.addColorStop(0.75, 'rgba(200,226,240,0.16)');
        gl.addColorStop(1, 'rgba(220,240,255,0.32)');
      }
      g.fillStyle = gl;
      g.fill();
      g.strokeStyle = onAmt > 0.1 ? 'rgba(255,235,170,0.85)' : 'rgba(215,235,245,0.65)';
      g.lineWidth = 1.6;
      g.stroke();

      g.strokeStyle = 'rgba(200,220,235,0.55)';
      g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(0, 13); g.lineTo(0, -4); g.stroke();
      g.lineWidth = 1.3;
      g.beginPath();
      g.moveTo(-6, 12); g.lineTo(-8, -14);
      g.moveTo(6, 12); g.lineTo(8, -14);
      g.stroke();

      g.strokeStyle = onAmt > 0.05 ? '#fff8d6' : '#c79a52';
      g.lineWidth = onAmt > 0.05 ? 2.4 : 1.5;
      g.beginPath();
      g.moveTo(-8, -14);
      for (let i = 0; i < 5; i++) {
        g.lineTo(-6 + i * 3, i % 2 === 0 ? -21 : -13);
      }
      g.lineTo(8, -14);
      g.stroke();

      g.strokeStyle = 'rgba(255,255,255,0.68)';
      g.lineWidth = 2.6;
      g.lineCap = 'round';
      g.beginPath();
      g.arc(-4, -18, 12, Math.PI * 1.08, Math.PI * 1.42);
      g.stroke();
    } else if (type === 'cfl') {
      const balG = g.createLinearGradient(-13, 0, 13, 0);
      balG.addColorStop(0, '#c8d4d8');
      balG.addColorStop(0.45, '#f7fbfc');
      balG.addColorStop(1, '#aebdc2');
      g.fillStyle = balG;
      g.beginPath();
      g.moveTo(-13, 2); g.lineTo(13, 2); g.lineTo(10.5, 15); g.lineTo(-10.5, 15); g.closePath();
      g.fill();
      g.strokeStyle = '#7e9198';
      g.lineWidth = 1.2;
      g.stroke();

      const drawTube = (ty, wTube) => {
        g.save();
        g.translate(0, ty);
        g.rotate(-0.12);
        const tg = g.createLinearGradient(0, -5, 0, 5);
        if (onAmt > 0.02) {
          const a = Math.min(1, onAmt);
          tg.addColorStop(0, '#ffffff');
          tg.addColorStop(0.55, `rgb(${Math.round(240 + 15 * a)},${Math.round(242 + 10 * a)},${Math.round(228 + 8 * a)})`);
          tg.addColorStop(1, '#d6dccb');
        } else {
          tg.addColorStop(0, '#ffffff');
          tg.addColorStop(0.55, '#e8f0f2');
          tg.addColorStop(1, '#b8c8ce');
        }
        g.fillStyle = tg;
        rr(-wTube / 2, -4.8, wTube, 9.6, 4.8);
        g.fill();
        g.strokeStyle = onAmt > 0.15 ? 'rgba(255,252,230,0.9)' : '#8aa0a8';
        g.lineWidth = 1.2;
        g.stroke();
        g.fillStyle = 'rgba(255,255,255,0.75)';
        rr(-wTube * 0.36, -3.1, wTube * 0.72, 2.1, 1);
        g.fill();
        g.restore();
      };
      drawTube(-4, 30);
      drawTube(-15, 33);
      drawTube(-26, 30);
      drawTube(-35, 22);
    } else {
      const hsG = g.createLinearGradient(-16, 0, 16, 0);
      hsG.addColorStop(0, '#8d9ca6');
      hsG.addColorStop(0.45, '#e4ecef');
      hsG.addColorStop(1, '#75848e');
      g.fillStyle = hsG;
      g.beginPath();
      g.moveTo(-18, -8); g.lineTo(18, -8); g.lineTo(11, 15); g.lineTo(-11, 15); g.closePath();
      g.fill();
      g.strokeStyle = '#62717a';
      g.lineWidth = 1.2;
      g.stroke();
      g.strokeStyle = 'rgba(70,85,95,0.4)';
      for (let fx = -11; fx <= 11; fx += 5.5) {
        g.beginPath(); g.moveTo(fx, -7); g.lineTo(fx * 0.65, 14); g.stroke();
      }

      g.beginPath();
      g.arc(0, -10, 20, Math.PI, 0, false);
      g.quadraticCurveTo(20, -6, 18, -7);
      g.lineTo(-18, -7);
      g.quadraticCurveTo(-20, -6, -20, -10);
      g.closePath();
      const dmG = g.createRadialGradient(-6, -20, 2, 0, -14, 24);
      if (onAmt > 0.02) {
        dmG.addColorStop(0, '#ffffff');
        dmG.addColorStop(0.7, '#eefaff');
        dmG.addColorStop(1, '#d8f0ff');
      } else {
        dmG.addColorStop(0, '#ffffff');
        dmG.addColorStop(0.75, '#e6eef2');
        dmG.addColorStop(1, '#c3d2d9');
      }
      g.fillStyle = dmG;
      g.fill();
      g.strokeStyle = onAmt > 0.1 ? '#dff6ff' : '#8fa5b0';
      g.lineWidth = 1.4;
      g.stroke();

      if (onAmt > 0.05) {
        for (let i = -2; i <= 2; i++) {
          const dx = i * 6.2;
          const dy = -13 - (2 - Math.abs(i)) * 1.4;
          g.fillStyle = `rgba(175,235,255,${0.55 * onAmt})`;
          g.beginPath(); g.arc(dx, dy, 3.4, 0, Math.PI * 2); g.fill();
          g.fillStyle = '#ffffff';
          g.beginPath(); g.arc(dx, dy, 1.8, 0, Math.PI * 2); g.fill();
        }
      }
      g.fillStyle = 'rgba(255,255,255,0.65)';
      g.beginPath();
      g.ellipse(-7, -21, 5.5, 2.5, -0.5, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }

  function drawHeatWaves() {
    const eh = effectiveHeat();
    if (eh < 0.025) return;
    const count = eh > 0.45 ? 7 : eh > 0.12 ? 2 : 1;
    const maxH = (L.narrow ? 18 : 26) + eh * (L.narrow ? 44 : 56);
    const spread = eh > 0.45 ? (L.narrow ? 24 : 34) : (L.narrow ? 12 : 16);
    g.save();
    for (let i = 0; i < count; i++) {
      const frac = count === 1 ? 0 : (i / (count - 1) - 0.5);
      const bx = L.socketX + frac * spread * 2;
      const by = L.bulbCenterY - 26 * L.bulbScale - Math.abs(frac) * 6;
      const phase = reducedMotion ? 0 : (time * (2.6 + eh * 2.2) + i * 1.3);
      const alpha = Math.min(0.85, 0.22 + eh * 0.72);
      g.strokeStyle = `rgba(224, 96, 58, ${alpha})`;
      g.lineWidth = eh > 0.45 ? (L.narrow ? 2.6 : 3) : 2;
      g.lineCap = 'round';
      g.beginPath();
      for (let s = 0; s <= 16; s++) {
        const u = s / 16;
        const wy = by - u * maxH;
        const wx = bx + Math.sin(u * Math.PI * 2.5 - phase) * ((L.narrow ? 3 : 4) + eh * 3.5);
        if (s === 0) g.moveTo(wx, wy);
        else g.lineTo(wx, wy);
      }
      g.stroke();
    }
    if (!reducedMotion && eh > 0.4) {
      for (let i = 0; i < 6; i++) {
        const u = (time * 0.7 + i / 6) % 1;
        const px = L.socketX + Math.sin(i * 2.3 + time * 2) * (L.narrow ? 22 : 30);
        const py = L.bulbCenterY - 22 - u * (L.narrow ? 56 : 70);
        g.fillStyle = `rgba(255, 130, 72, ${(1 - u) * 0.7 * eh})`;
        g.beginPath(); g.arc(px, py, 2.3, 0, Math.PI * 2); g.fill();
      }
    }
    g.restore();
  }

  function drawShelf() {
    const sx = L.shelfX, sy = L.shelfY, sw = L.shelfW;
    g.fillStyle = 'rgba(0,0,0,0.3)';
    rr(sx + 2, sy + 12, sw, 8, 4); g.fill();

    const shG = g.createLinearGradient(sx, sy, sx, sy + 12);
    shG.addColorStop(0, '#9c724b');
    shG.addColorStop(1, '#6c4c2f');
    g.fillStyle = shG;
    rr(sx, sy, sw, 12, 5);
    g.fill();
    g.strokeStyle = '#4e351f';
    g.lineWidth = 1.4;
    g.stroke();

    g.fillStyle = '#5c4128';
    g.fillRect(sx + 12, sy + 12, 8, 11);
    g.fillRect(sx + sw - 20, sy + 12, 8, 11);

    const targetId = STEP_BULB[st.step];
    ORDER.forEach(id => {
      const slot = L.shelfSlots[id];
      const inSocket = st.bulb === id;
      const inSwap = st.swapAnim && (st.swapAnim.inId === id || st.swapAnim.outId === id);
      const isDragged = st.drag && st.drag.type === 'bulb' && st.drag.id === id;

      g.fillStyle = '#4a331d';
      g.beginPath(); g.ellipse(slot.x, sy + 3, 12, 3.2, 0, 0, Math.PI * 2); g.fill();

      if (inSocket || inSwap || isDragged) {
        g.save();
        g.strokeStyle = 'rgba(255,255,255,0.22)';
        g.setLineDash([4, 4]);
        g.lineWidth = 1.4;
        g.beginPath(); g.arc(slot.x, slot.y - 4, 16 * L.shelfBulbScale, 0, Math.PI * 2); g.stroke();
        g.restore();
      } else {
        const highlight = st.phase === 'act' && id === targetId && st.bulb !== targetId;
        if (highlight || st.hoverBulb === id) {
          const p = reducedMotion ? 0.7 : (0.5 + 0.5 * Math.sin(time * 4.5));
          g.fillStyle = `rgba(255, 224, 118, ${0.14 + 0.14 * p})`;
          g.beginPath(); g.arc(slot.x, slot.y - 8, 26 * L.shelfBulbScale, 0, Math.PI * 2); g.fill();
        }
        drawBulb(id, slot.x, slot.y, L.shelfBulbScale, 0);
      }

      g.font = '700 14px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'top';
      g.fillStyle = (id === targetId && st.phase === 'act') ? '#ffe8a3' : '#dce8ec';
      g.fillText(BULBS[id].name.replace(' 燈泡', '').replace('燈泡', ''), slot.x, sy + 15);
    });
  }

  function drawBars() {
    const bx = L.bars.x, by = L.bars.y, bw = L.bars.w, bh = L.bars.h;
    g.save();
    g.fillStyle = 'rgba(17, 29, 40, 0.84)';
    rr(bx, by, bw, bh, 12);
    g.fill();
    g.strokeStyle = 'rgba(215, 230, 232, 0.28)';
    g.lineWidth = 1.4;
    g.stroke();

    const rows = [
      { icon: '💡', label: '光', val: st.lightLevel / 1.05, color: '#e3a600', hi: '#ffd452' },
      { icon: '🔥', label: '熱', val: effectiveHeat() / 1.05, color: '#e0603a', hi: '#ff9675' }
    ];
    const rowH = (bh - 12) / rows.length;
    const trackX = bx + 46;
    const trackW = bw - 54;
    const barH = L.narrow ? 12 : 14;

    rows.forEach((r, i) => {
      const cy = by + 6 + rowH * (i + 0.5);
      g.font = '700 14px system-ui, sans-serif';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillStyle = '#eef6f7';
      g.fillText(r.icon + r.label, bx + 7, cy);

      g.fillStyle = 'rgba(255,255,255,0.12)';
      rr(trackX, cy - barH / 2, trackW, barH, barH / 2);
      g.fill();

      const fillW = Math.max(0, Math.min(1, r.val)) * trackW;
      if (fillW > 2) {
        const bg = g.createLinearGradient(trackX, 0, trackX + Math.max(12, fillW), 0);
        bg.addColorStop(0, r.color);
        bg.addColorStop(1, r.hi);
        g.fillStyle = bg;
        rr(trackX, cy - barH / 2, Math.max(8, fillW), barH, barH / 2);
        g.fill();
      }
    });
    g.restore();
  }

  // Electricity meter next to the wall outlet: how much electricity the lamp draws.
  function drawElecBar() {
    const e = L.elecBar;
    g.save();
    g.fillStyle = 'rgba(17, 29, 40, 0.84)';
    rr(e.x, e.y, e.w, e.h, 10);
    g.fill();
    g.strokeStyle = 'rgba(215, 230, 232, 0.28)';
    g.lineWidth = 1.4;
    g.stroke();

    // One-line label "⚡電", centred.
    const cx = e.x + e.w / 2;
    g.textBaseline = 'top';
    g.fillStyle = '#eef6f7';
    g.font = '11px system-ui, sans-serif';
    const iw = g.measureText('⚡').width;
    g.font = '700 14px system-ui, sans-serif';
    const lw = g.measureText('電').width;
    const lx = cx - (iw + lw) / 2;
    g.textAlign = 'left';
    g.fillText('電', lx + iw, e.y + 6);
    g.font = '11px system-ui, sans-serif';
    g.fillText('⚡', lx, e.y + 8);

    const trackW = L.narrow ? 12 : 14;
    const trackX = e.x + (e.w - trackW) / 2;
    const trackY = e.y + 26;
    const trackH = e.h - 26 - 7;
    g.fillStyle = 'rgba(255,255,255,0.12)';
    rr(trackX, trackY, trackW, trackH, trackW / 2);
    g.fill();
    const v = Math.max(0, Math.min(1, st.elecLevel / 1.05));
    const fillH = v * trackH;
    if (fillH > 2) {
      const fy = trackY + trackH - Math.max(8, fillH);
      const bg = g.createLinearGradient(0, trackY + trackH, 0, fy);
      bg.addColorStop(0, '#1f9e6e');
      bg.addColorStop(1, '#5be2ae');
      g.fillStyle = bg;
      rr(trackX, fy, trackW, Math.max(8, fillH), trackW / 2);
      g.fill();
    }
    g.restore();
  }

  function drawSpeechBubble(x, y, text, isHot) {
    g.save();
    g.font = '700 14px system-ui, sans-serif';
    const tw = g.measureText(text).width;
    const padX = 10;
    const bw = tw + padX * 2;
    const bh = 28;
    let bx = x - bw / 2;
    let by = Math.max(8, y - bh);

    if (by < L.bars.y + L.bars.h + 6 && bx + bw > L.bars.x - 6) {
      bx = Math.min(bx, L.bars.x - bw - 6);
    }
    const shelfBot = L.shelfY + 34;
    if (by + bh > L.shelfTop - 4 && by < shelfBot && bx + bw > L.shelfX - 6) {
      if (L.shelfX - bw - 6 >= 8) {
        bx = Math.min(bx, L.shelfX - bw - 6);
      } else {
        by = Math.max(L.bars.y + L.bars.h + 6, L.shelfTop - bh - 6);
      }
    }
    bx = Math.max(8, Math.min(W - bw - 8, bx));

    g.fillStyle = isHot ? '#fff3ee' : '#ffffff';
    rr(bx, by, bw, bh, 10);
    g.fill();
    g.strokeStyle = isHot ? '#e0603a' : '#1f555c';
    g.lineWidth = 2;
    g.stroke();

    const tx = Math.max(bx + 12, Math.min(bx + bw - 12, x));
    g.fillStyle = isHot ? '#fff3ee' : '#ffffff';
    g.beginPath();
    g.moveTo(tx - 5, by + bh - 1);
    g.lineTo(tx, by + bh + 6);
    g.lineTo(tx + 5, by + bh - 1);
    g.closePath();
    g.fill();
    g.strokeStyle = isHot ? '#e0603a' : '#1f555c';
    g.beginPath();
    g.moveTo(tx - 5, by + bh);
    g.lineTo(tx, by + bh + 6);
    g.lineTo(tx + 5, by + bh);
    g.stroke();

    g.fillStyle = isHot ? '#b83514' : '#1f3436';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, bx + bw / 2, by + bh / 2 + 0.5);
    g.restore();
  }

  function drawHand() {
    const near = isHandNear();
    const eh = (near && st.on) ? effectiveHeat() : 0;
    const hot = eh > 0.38;
    const shakeX = (!reducedMotion && hot) ? Math.sin(time * 36) * 2.5 : 0;
    const floatY = (!st.drag && !near && !reducedMotion) ? Math.sin(time * 2.8) * 3 : 0;
    const hx = st.hand.x + shakeX;
    const hy = st.hand.y + floatY;

    g.save();
    g.translate(hx, hy);

    if (eh > 0.04) {
      const hg = g.createRadialGradient(0, 0, 4, 0, 0, 36);
      hg.addColorStop(0, `rgba(224,96,58,${Math.min(0.65, eh * 0.75)})`);
      hg.addColorStop(1, 'rgba(224,96,58,0)');
      g.fillStyle = hg;
      g.beginPath(); g.arc(0, 0, 36, 0, Math.PI * 2); g.fill();
    }

    if (st.phase === 'act' && st.on && st.bulb === STEP_BULB[st.step] && !near) {
      const p = reducedMotion ? 0.8 : (0.5 + 0.5 * Math.sin(time * 5));
      g.strokeStyle = `rgba(255, 224, 118, ${0.4 + 0.5 * p})`;
      g.lineWidth = 2.4;
      g.beginPath(); g.arc(0, 0, 28, 0, Math.PI * 2); g.stroke();
    }

    const rCol = Math.round(245 - eh * 12);
    const gCol = Math.round(198 - eh * 118);
    const bCol = Math.round(165 - eh * 112);
    g.fillStyle = `rgb(${rCol},${gCol},${bCol})`;
    g.strokeStyle = hot ? '#a12f14' : '#8a5940';
    g.lineWidth = 2;

    g.beginPath();
    g.roundRect(-14, -4, 28, 22, 10);
    g.fill();
    g.stroke();

    const fingers = [
      [-11, -18, 6.2, 17, -0.14],
      [-4, -22, 6.4, 21, -0.04],
      [3, -21, 6.4, 20, 0.05],
      [10, -16, 6.0, 16, 0.16]
    ];
    fingers.forEach(f => {
      g.save();
      g.translate(f[0], f[1] + f[3] / 2);
      g.rotate(f[4]);
      g.beginPath();
      g.roundRect(-f[2] / 2, -f[3] / 2, f[2], f[3], 3.2);
      g.fill();
      g.stroke();
      g.restore();
    });

    g.save();
    g.translate(-17, 4);
    g.rotate(-0.62);
    g.beginPath();
    g.roundRect(-3.4, -9, 6.8, 16, 3.4);
    g.fill();
    g.stroke();
    g.restore();

    if (hot) {
      g.strokeStyle = '#ff6b42';
      g.lineWidth = 2.2;
      g.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        const a = -2.5 + i * 0.55;
        g.beginPath();
        g.moveTo(Math.cos(a) * 24, Math.sin(a) * 24 - 4);
        g.lineTo(Math.cos(a) * 33, Math.sin(a) * 33 - 4);
        g.stroke();
      }
    }
    g.restore();

    if (!near && (!st.drag || st.drag.type !== 'hand')) {
      g.font = '700 14px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillStyle = (st.on && st.phase === 'act') ? '#ffe8a3' : '#f4ece2';
      g.fillText('拖手靠近', hx, hy + 26);
    }
    if (st.hand.bubble) {
      drawSpeechBubble(hx, hy - 30, st.hand.bubble, hot);
    }
  }

  function drawActiveBulbs() {
    if (st.bulb) {
      let yOff = 0, ang = 0;
      if (st.screwAnim) {
        const u = Math.min(1, st.screwAnim.t / st.screwAnim.dur);
        yOff = -(1 - u) * 10;
        ang = Math.sin(u * Math.PI * 3) * (1 - u) * 0.22;
      }
      drawBulb(st.bulb, L.socketX, L.bulbCenterY + yOff, L.bulbScale, st.lightLevel, ang);
    }
    if (st.swapAnim) {
      const u = Math.min(1, st.swapAnim.t / st.swapAnim.dur);
      const ease = u * (2 - u);
      if (st.swapAnim.outId) {
        const ox = L.socketX + (st.swapAnim.outTo.x - L.socketX) * ease;
        const oy = L.bulbCenterY + (st.swapAnim.outTo.y - L.bulbCenterY) * ease - Math.sin(u * Math.PI) * 28;
        drawBulb(st.swapAnim.outId, ox, oy, L.bulbScale, 0, -u * 0.35);
      }
      const ix = st.swapAnim.inFrom.x + (L.socketX - st.swapAnim.inFrom.x) * ease;
      const iy = st.swapAnim.inFrom.y + (L.bulbCenterY - st.swapAnim.inFrom.y) * ease - Math.sin(u * Math.PI) * 32;
      drawBulb(st.swapAnim.inId, ix, iy, L.bulbScale, 0, (1 - u) * 0.2);
    }
    if (st.drag && st.drag.type === 'bulb') {
      drawBulb(st.drag.id, st.drag.x, st.drag.y, L.bulbScale * 1.04, 0, 0.06);
    }
  }

  function drawPops() {
    st.pops.forEach(p => {
      const u = p.age / p.max;
      const sc = reducedMotion ? 1 : (0.7 + Math.sin(Math.min(1, u * 3) * Math.PI * 0.5) * 0.45);
      g.save();
      g.translate(p.x, p.y - u * 18);
      g.scale(sc, sc);
      g.globalAlpha = Math.max(0, 1 - Math.max(0, (u - 0.45) / 0.55));
      g.font = '800 18px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 4;
      g.strokeStyle = '#182433';
      g.strokeText(p.text, 0, 0);
      g.fillStyle = p.color;
      g.fillText(p.text, 0, 0);
      g.restore();
    });
  }

  function draw() {
    g.clearRect(0, 0, W, H);
    drawRoom();
    drawDesk();
    drawLightCone();
    drawOutletAndCord();
    drawShelf();
    drawLamp();
    drawHeatWaves();
    drawActiveBulbs();
    drawBars();
    drawElecBar();
    drawHand();
    drawPops();
  }

  function canvasPt(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function hitBulbOnShelf(pt) {
    for (const id of ORDER) {
      if (st.bulb === id) continue;
      const s = L.shelfSlots[id];
      if (Math.hypot(pt.x - s.x, pt.y - (s.y - 6)) < 28) return id;
    }
    return null;
  }

  function hitSwitch(pt) {
    return Math.abs(pt.x - L.sw.x) < 28 && Math.abs(pt.y - L.sw.y) < 22;
  }

  function hitHand(pt) {
    return Math.hypot(pt.x - st.hand.x, pt.y - st.hand.y) < 34;
  }

  canvas.addEventListener('pointerdown', e => {
    const pt = canvasPt(e);
    st.demo = null;
    if (hitSwitch(pt)) {
      toggleSwitch();
      return;
    }
    if (hitHand(pt)) {
      st.hand.target = null;
      st.drag = { type: 'hand', dx: st.hand.x - pt.x, dy: st.hand.y - pt.y };
      canvas.setPointerCapture(e.pointerId);
      return;
    }
    const bId = hitBulbOnShelf(pt);
    if (bId) {
      if (st.phase === 'guess') st.phase = 'act';
      st.drag = { type: 'bulb', id: bId, x: pt.x, y: pt.y, startX: pt.x, startY: pt.y };
      canvas.setPointerCapture(e.pointerId);
      renderUI();
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', e => {
    const pt = canvasPt(e);
    if (st.drag) {
      if (st.drag.type === 'hand') {
        st.hand.x = Math.max(24, Math.min(W - 24, pt.x + st.drag.dx));
        st.hand.y = Math.max(30, Math.min(H - 24, pt.y + st.drag.dy));
      } else if (st.drag.type === 'bulb') {
        st.drag.x = pt.x;
        st.drag.y = pt.y;
      }
      return;
    }
    st.hoverSwitch = hitSwitch(pt);
    st.hoverHand = hitHand(pt);
    st.hoverBulb = hitBulbOnShelf(pt);
    canvas.style.cursor = (st.hoverSwitch || st.hoverHand || st.hoverBulb) ? 'pointer' : 'default';
  }, { signal: ctx.signal });

  function endDrag(e) {
    if (!st.drag) return;
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    const d = st.drag;
    st.drag = null;
    if (d.type === 'bulb') {
      const distSocket = Math.hypot(d.x - L.socketX, d.y - L.bulbCenterY);
      const moved = Math.hypot(d.x - d.startX, d.y - d.startY);
      if (distSocket < 88 || moved < 10) {
        installBulb(d.id);
      }
    }
  }
  canvas.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  window.addEventListener('keydown', e => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    // No hands-on shortcuts until the reader has answered the guess.
    if (st.phase === 'guess') return;
    if (e.key === '1' || e.key === '2' || e.key === '3') {
      e.preventDefault();
      st.demo = null;
      if (st.phase === 'guess') st.phase = 'act';
      installBulb(ORDER[Number(e.key) - 1]);
    } else if (e.key === ' ' && tag !== 'BUTTON') {
      e.preventDefault();
      st.demo = null;
      toggleSwitch();
    } else if (e.key === 'h' || e.key === 'H') {
      e.preventDefault();
      st.demo = null;
      moveHandToggle();
    }
  }, { signal: ctx.signal });

  stepBtns.forEach(b => {
    b.addEventListener('click', () => setStep(Number(b.dataset.step)), { signal: ctx.signal });
  });
  prevBtn.addEventListener('click', () => setStep(st.step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(st.step + 1), { signal: ctx.signal });
  demoBtn.addEventListener('click', startDemo, { signal: ctx.signal });
  retryBtn.addEventListener('click', retryStep, { signal: ctx.signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio) ctx.audio.setEnabled(!ctx.audio.enabled);
    renderUI();
  }, { signal: ctx.signal });

  const ro = new ResizeObserver(() => resize());
  ro.observe(lab);

  function reset() {
    st.step = 1;
    st.phase = 'guess';
    st.bulb = null;
    st.on = false;
    st.onTimer = 0;
    st.lightLevel = 0;
    st.heatProgress = 0;
    st.elecLevel = 0;
    st.guesses = { 1: null, 3: null };
    st.board = { incan: null, cfl: null, led: null };
    st.demo = null;
    st.drag = null;
    st.swapAnim = null;
    st.screwAnim = null;
    st.pops = [];
    st.hand.target = null;
    st.hand.reacted = false;
    st.hand.nearTime = 0;
    st.hand.bubble = '';
    if (L.handHome) {
      st.hand.x = L.handHome.x;
      st.hand.y = L.handHome.y;
    }
    renderBoard();
    renderUI();
  }

  function getState() {
    return {
      step: st.step,
      phase: st.phase,
      bulb: st.bulb,
      on: st.on,
      heatLevel: Number(effectiveHeat().toFixed(3)),
      board: {
        incan: st.board.incan ? { ...st.board.incan } : null,
        cfl: st.board.cfl ? { ...st.board.cfl } : null,
        led: st.board.led ? { ...st.board.led } : null
      }
    };
  }

  function setParam(key, val) {
    if (key === 'bulb') {
      if (val === null) {
        st.bulb = null;
        st.on = false;
        st.heatProgress = 0;
        st.lightLevel = 0;
        st.elecLevel = 0;
      } else {
        installBulb(val, true);
      }
    } else if (key === 'on') {
      toggleSwitch(Boolean(val));
    } else if (key === 'phase' && (val === 'guess' || val === 'act' || val === 'result')) {
      st.phase = val;
    } else if (key === 'heatLevel' && st.bulb) {
      const maxH = BULBS[st.bulb].heat || 1;
      st.heatProgress = Math.max(0, Math.min(1, Number(val) / maxH));
    } else if (key === 'handNear') {
      st.hand.target = null;
      st.hand.x = val ? L.handFeel.x : L.handHome.x;
      st.hand.y = val ? L.handFeel.y : L.handHome.y;
    }
    renderBoard();
    renderUI();
  }

  (window.__labs ||= {})['bulbs'] = {
    setStep: n => setStep(n),
    setParam,
    run: startDemo,
    state: getState
  };

  resize();
  if (ctx.shot === 'poster') {
    st.step = 1;
    st.phase = 'result';
    st.bulb = 'incan';
    st.on = true;
    st.onTimer = 4;
    st.lightLevel = 1.0;
    st.heatProgress = 1.0;
    st.elecLevel = 1.0;
    st.guesses[1] = 'hot';
    st.board.incan = { ...BULBS.incan.board };
    st.hand.x = L.handFeel.x;
    st.hand.y = L.handFeel.y;
    st.hand.bubble = BULBS.incan.handMsg;
    st.hand.reacted = true;
  }
  renderBoard();
  renderUI();
  draw();

  ctx.onTick(dt => {
    if (ctx.shot !== 'poster') update(dt);
    draw();
  });

  function destroy() {
    ro.disconnect();
    st.demo = null;
    st.drag = null;
  }

  ctx.signal.addEventListener('abort', destroy, { once: true });
  return { reset, destroy };
}
