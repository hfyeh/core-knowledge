export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--bd:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--pri:#1f555c;--pri-lt:#e6f5f7;--acc:#f2a28a;--c-store:#c2407a;--c-elec:#1f9e6e;--c-light:#e3a600;--c-heat:#e0603a;--c-sound:#8a5cc2;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--bd);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:100%;overflow-x:hidden;line-height:1.5;-webkit-tap-highlight-color:transparent}.lab.is-narrow{padding:10px}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:nowrap}.lab.is-narrow .lab-top{gap:6px}.steps{display:flex;gap:6px;flex:1 1 auto;min-width:0}.lab.is-narrow .steps{gap:4px}.step-btn{flex:1 1 0;min-width:0;min-height:44px;padding:6px 8px;border:1px solid var(--bd);border-radius:10px;background:var(--card);color:var(--muted);font-family:inherit;font-weight:600;font-size:14px;line-height:1.25;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:4px;text-align:center;white-space:nowrap;transition:background .15s,border-color .15s,color .15s}.lab.is-narrow .step-btn{padding:4px 4px;font-size:13.5px}.lbl-narrow{display:none}.lab.is-narrow .lbl-wide{display:none}.lab.is-narrow .lbl-narrow{display:inline}.step-btn:hover{border-color:var(--pri);color:var(--ink)}.step-btn.active{background:var(--pri);border-color:var(--pri);color:#fff}.icon-btn{flex:0 0 auto;min-width:44px;min-height:44px;padding:0 10px;border:1.5px solid var(--bd);border-radius:10px;background:var(--card);color:var(--ink);font-family:inherit;font-weight:600;font-size:18px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}.icon-btn:hover{border-color:var(--pri);background:var(--pri-lt)}.stage-wrap{width:100%;background:#10192b;border:1.5px solid var(--bd);border-radius:12px;overflow:hidden;position:relative}.stage{display:block;width:100%;touch-action:none;cursor:pointer}.stage:focus-visible,.lab button:focus-visible{outline:3px solid var(--acc);outline-offset:2px}.energy-strip{display:none;margin-top:8px;padding:8px 10px;background:var(--card);border:1.5px solid var(--bd);border-radius:11px;grid-template-columns:repeat(3,1fr);gap:8px}.lab.is-narrow .energy-strip{display:grid}.ebar-item{display:flex;flex-direction:column;gap:5px;min-width:0}.ebar-lbl{font-family:inherit;font-weight:700;font-size:14px;line-height:1.1;color:var(--ink);text-align:center}.ebar-track{height:11px;border-radius:999px;background:#e5eef0;overflow:hidden}.ebar-fill{height:100%;width:0%;border-radius:999px;transition:width .06s linear}.ebar-fill.store{background:var(--c-store)}.ebar-fill.elec{background:var(--c-elec)}.ebar-fill.light{background:var(--c-light)}.ebar-fill.heat{background:var(--c-heat)}.panel{margin-top:10px;background:var(--card);border:1.5px solid var(--bd);border-radius:12px;padding:12px 14px;display:grid;grid-template-columns:1fr auto;gap:12px;align-items:start}.lab.is-narrow .panel{grid-template-columns:1fr}.prompt-area{min-width:0}.badge-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px}.phase-tag{display:inline-block;padding:2px 10px;border-radius:999px;font-family:inherit;font-weight:700;font-size:13px;line-height:1.4;background:var(--pri-lt);color:var(--pri)}.phase-tag.guess{background:#fdf0ec;color:#b94a2c}.phase-tag.result{background:#e6f6ee;color:#167852}.mark-pill{display:inline-block;padding:2px 8px;border-radius:999px;font-family:inherit;font-weight:600;font-size:12px;line-height:1.4;background:#f0f5f6;color:var(--muted);border:1px solid var(--bd)}.msg-main{margin:0 0 6px;font-family:inherit;font-weight:700;font-size:16px;line-height:1.5;color:var(--ink)}.msg-sub{margin:4px 0 0;font-family:inherit;font-weight:500;font-size:14px;line-height:1.5;color:var(--muted)}.msg-book{margin:8px 0 0;padding:7px 10px;border-left:4px solid var(--pri);background:var(--pri-lt);border-radius:0 8px 8px 0;font-family:inherit;font-weight:600;font-size:14px;line-height:1.45;color:var(--pri)}.opt-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.opt-btn{min-height:44px;padding:8px 16px;border:1.5px solid var(--bd);border-radius:11px;background:var(--card);color:var(--ink);font-family:inherit;font-weight:700;font-size:15px;line-height:1.2;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:transform .1s,border-color .15s,background .15s}.opt-btn:hover:not(:disabled){border-color:var(--pri)}.opt-btn.selected{border:2px solid var(--pri);background:var(--pri-lt);color:var(--ink)}.opt-btn.confirm{border:1.5px solid var(--pri);background:var(--pri-lt);color:var(--pri)}.opt-btn:disabled{opacity:.45;cursor:not-allowed}.ctrl-col{display:flex;flex-direction:column;gap:8px;min-width:200px}.lab.is-narrow .ctrl-col{min-width:0}.ctrl-ops{display:flex;flex-direction:column;gap:8px}.ctrl-ops:empty,.ctrl-row:empty{display:none}.lab.is-narrow .ctrl-ops{flex-direction:row;flex-wrap:wrap}.lab.is-narrow .ctrl-ops>button{flex:1 1 140px}.ctrl-row{display:flex;gap:8px}.ctrl-row>button{flex:1 1 0;min-width:0}.op-btn,.sec-btn,.nav-btn{min-height:44px;padding:8px 12px;border-radius:11px;font-family:inherit;font-weight:700;font-size:15px;line-height:1.2;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:6px}.op-btn{border:1.5px solid var(--pri);background:var(--pri-lt);color:var(--pri)}.op-btn:hover:not(:disabled){background:#d4eef1}.sec-btn{border:1px solid var(--bd);background:var(--card);color:var(--ink)}.sec-btn:hover:not(:disabled){border-color:var(--pri)}.nav-btn{border:1px solid var(--bd);background:var(--card);color:var(--pri)}.nav-btn:hover:not(:disabled){border-color:var(--pri)}.nav-btn.next{background:var(--pri);border-color:var(--pri);color:#fff}.nav-btn.next:hover:not(:disabled){background:#17444a}.op-btn:disabled,.sec-btn:disabled,.nav-btn:disabled{opacity:.45;cursor:not-allowed}.kbd-hint{margin-top:8px;font-family:inherit;font-weight:500;font-size:12px;line-height:1.4;color:var(--muted);text-align:right}.lab.is-narrow .kbd-hint{display:none}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"steps\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"step-btn\" data-step=\"1\"><span class=\"lbl-wide\">① 放進電池</span><span class=\"lbl-narrow\">① 電池</span></button><button type=\"button\" class=\"step-btn\" data-step=\"2\"><span class=\"lbl-wide\">② 打開開關</span><span class=\"lbl-narrow\">② 開關</span></button><button type=\"button\" class=\"step-btn\" data-step=\"3\"><span class=\"lbl-wide\">③ 電池用完了</span><span class=\"lbl-narrow\">③ 用完了</span></button></div><button type=\"button\" class=\"icon-btn\" data-mute aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"stage-wrap\"><canvas class=\"stage\" tabindex=\"0\" aria-label=\"手電筒與暗房間互動場景。鍵盤操作：B 放一顆電池、空白鍵切換開關、F 快轉、C 充電。\"></canvas></div><div class=\"energy-strip\" aria-label=\"能量變化\"><div class=\"ebar-item\"><span class=\"ebar-lbl\">儲存</span><div class=\"ebar-track\"><div class=\"ebar-fill store\" data-eb=\"store\"></div></div></div><div class=\"ebar-item\"><span class=\"ebar-lbl\">光</span><div class=\"ebar-track\"><div class=\"ebar-fill light\" data-eb=\"light\"></div></div></div><div class=\"ebar-item\"><span class=\"ebar-lbl\">熱</span><div class=\"ebar-track\"><div class=\"ebar-fill heat\" data-eb=\"heat\"></div></div></div></div><div class=\"panel\"><div class=\"prompt-area\"><div class=\"badge-row\"><span class=\"phase-tag\" data-phase-tag>先猜</span><span class=\"marks\" data-marks></span></div><p class=\"msg-main\" data-msg-main></p><p class=\"msg-sub\" data-msg-sub></p><p class=\"msg-book\" data-msg-book hidden></p><div class=\"opt-row\" data-opts></div></div><div class=\"ctrl-col\"><div class=\"ctrl-ops\" data-ops></div><div class=\"ctrl-row\"><button type=\"button\" class=\"sec-btn\" data-retry>↺ 再試一次</button></div><div class=\"ctrl-row nav-row\"><button type=\"button\" class=\"nav-btn\" data-prev>← 上一步</button><button type=\"button\" class=\"nav-btn next\" data-next>下一步 →</button></div></div></div><div class=\"kbd-hint\">鍵盤：B 放電池・空白鍵 開關・F 快轉・C 充電</div></div>";
export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const canvas = root.querySelector('.stage');
  const g = canvas.getContext('2d');
  const stepBtns = [...root.querySelectorAll('.step-btn')];
  const muteBtn = root.querySelector('[data-mute]');
  const phaseTag = root.querySelector('[data-phase-tag]');
  const marksEl = root.querySelector('[data-marks]');
  const msgMain = root.querySelector('[data-msg-main]');
  const msgSub = root.querySelector('[data-msg-sub]');
  const msgBook = root.querySelector('[data-msg-book]');
  const optsEl = root.querySelector('[data-opts]');
  const opsEl = root.querySelector('[data-ops]');
  // The demo button lives in the operation area and is only shown after the guess.
  const demoBtn = document.createElement('button');
  demoBtn.type = 'button';
  demoBtn.className = 'op-btn';
  demoBtn.dataset.demo = '';
  demoBtn.textContent = '▶ 示範';
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const ebFills = {
    store: root.querySelector('[data-eb="store"]'),
    light: root.querySelector('[data-eb="light"]'),
    heat: root.querySelector('[data-eb="heat"]')
  };

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FONT = 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
  const C = {
    store: '#c2407a',
    elec: '#1f9e6e',
    light: '#e3a600',
    heat: '#e0603a',
    ink: '#1f3436',
    pri: '#1f555c'
  };

  let W = 680, H = 358, dpr = 1;
  let L = {};
  let time = 0;

  const S = {
    step: 1,
    phase: 'guess',
    batteries: 0,
    switchOn: false,
    charge: 1,
    brightness: 0,
    filament: 0,
    heat: 0,
    guess1: null,
    guess2: new Set(),
    sub3: 'ready',
    fastForward: false,
    charging: false,
    chargeProgress: 0,
    doneSteps: new Set(),
    marks: new Set(),
    elecOffset: 0,
    chargeDotOffset: 0,
    switchAnim: 0,
    springBounce: 0,
    catEar: 0,
    catEarBurst: 0,
    wasLit: false,
    step2Timer: -1,
    switchSpringBack: -1,
    chargerReturnTimer: -1,
    demoQueue: [],
    demoWait: 0,
    toasts: [],
    sparks: [],
    dust: [],
    deskBats: [],
    dragging: null,
    flyingBats: []
  };

  for (let i = 0; i < 24; i++) {
    S.dust.push({
      u: (i * 0.37) % 1,
      v: ((i * 0.61) % 1) * 2 - 1,
      r: 1.1 + (i % 3) * 0.65,
      sp: 0.035 + (i % 5) * 0.012,
      ph: i * 1.1
    });
  }

  function resetDeskBats() {
    S.deskBats = [
      { id: 0, placed: false, reversed: false, x: 0, y: 0, flip: 0, flipT: 0, fresh: false },
      { id: 1, placed: false, reversed: true, x: 0, y: 0, flip: 0, flipT: 0, fresh: false }
    ];
    S.flyingBats = [];
    S.dragging = null;
    placeDeskBatCoords();
  }

  function computeLayout() {
    const narrow = W < 560;
    lab.classList.toggle('is-narrow', narrow);
    if (!narrow) {
      const splitX = Math.round(W * 0.46);
      const fScale = Math.min(splitX / 275, H / 310, 1.15);
      L = {
        narrow: false,
        splitX,
        splitY: H,
        room: { x: splitX, y: 0, w: W - splitX, h: H },
        fx: splitX * 0.46,
        fy: H * 0.40,
        fAngle: 0.12,
        fScale,
        deskY: H * 0.72,
        batPos: [
          { x: splitX * 0.28, y: H * 0.85 },
          { x: splitX * 0.69, y: H * 0.85 }
        ],
        charger: { x: splitX * 0.56, y: H * 0.84, w: 128, h: 52 },
        outlet: { x: 24, y: H * 0.83 },
        beamA1: -0.32,
        beamA2: 0.66
      };
    } else {
      const splitY = Math.round(H * 0.56);
      const fScale = Math.min((W * 0.90) / 247, (splitY * 0.65) / 108);
      const fx = W / 2 - 7.5 * fScale;
      const fy = Math.round(splitY * 0.44);
      L = {
        narrow: true,
        splitX: W,
        splitY,
        room: { x: 0, y: splitY, w: W, h: H - splitY },
        fx,
        fy,
        fAngle: 0,
        fScale,
        deskY: splitY - 56,
        batPos: [
          { x: W * 0.22, y: splitY - 26 },
          { x: W * 0.49, y: splitY - 26 }
        ],
        charger: { x: W * 0.44, y: splitY - 27, w: 112, h: 42 },
        outlet: { x: 22, y: splitY - 27 },
        beamA1: 1.50,
        beamA2: 2.74
      };
    }
    placeDeskBatCoords();
  }

  function placeDeskBatCoords() {
    if (!L.batPos) return;
    S.deskBats.forEach((b, i) => {
      if (!b.placed && (!S.dragging || S.dragging.bat !== b)) {
        b.x = L.batPos[i].x;
        b.y = L.batPos[i].y;
      }
    });
  }

  function toWorld(lx, ly) {
    const c = Math.cos(L.fAngle), s = Math.sin(L.fAngle);
    return {
      x: L.fx + (lx * c - ly * s) * L.fScale,
      y: L.fy + (lx * s + ly * c) * L.fScale
    };
  }

  function toLocal(wx, wy) {
    const dx = wx - L.fx, dy = wy - L.fy;
    const c = Math.cos(-L.fAngle), s = Math.sin(-L.fAngle);
    return {
      x: (dx * c - dy * s) / L.fScale,
      y: (dx * s + dy * c) / L.fScale
    };
  }

  function getAC() {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return null;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    return ac;
  }

  function tone(freq, dur, type = 'sine', vol = 0.12, endFreq = null, delay = 0) {
    const ac = getAC();
    if (!ac) return;
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function sndSwitch(on) {
    tone(on ? 1400 : 950, 0.045, 'triangle', 0.15, on ? 720 : 480);
    tone(on ? 2200 : 1500, 0.025, 'square', 0.06, 600, 0.015);
  }
  function sndSnap() {
    tone(260, 0.09, 'sine', 0.16, 140);
    tone(520, 0.06, 'triangle', 0.09, 680, 0.03);
  }
  function sndFlip() {
    tone(420, 0.11, 'sine', 0.1, 740);
  }
  function sndErr() {
    tone(240, 0.09, 'sawtooth', 0.07, 190);
    tone(200, 0.11, 'sawtooth', 0.07, 150, 0.1);
  }
  function sndChime() {
    tone(523, 0.14, 'sine', 0.1, null, 0);
    tone(659, 0.16, 'sine', 0.1, null, 0.09);
    tone(784, 0.22, 'sine', 0.11, null, 0.18);
  }
  function sndDimOut() {
    tone(440, 0.22, 'sine', 0.09, 220);
  }

  function addToast(text, x, y, color = '#1f3436', bg = '#ffffff', dur = 1.6) {
    S.toasts = S.toasts.filter(t => t.text !== text);
    S.toasts.push({ text, x, y, color, bg, life: dur, max: dur });
  }

  function addSparks(x, y, color, count = 8) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const sp = 35 + Math.random() * 55;
      S.sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 2 + Math.random() * 2, color, life: 0.45, max: 0.45 });
    }
  }

  function slotCenterLocal(idx) {
    return { x: idx === 0 ? -57 : 8, y: 0 };
  }

  function insertBattery(batObj = null, animated = true) {
    if (S.batteries >= 2) return false;
    const bat = batObj || S.deskBats.find(b => !b.placed);
    if (!bat || bat.placed) return false;
    bat.placed = true;
    const idx = S.batteries;
    S.batteries++;
    const target = toWorld(slotCenterLocal(idx).x, slotCenterLocal(idx).y);

    if (bat.reversed) {
      bat.reversed = false;
      bat.flip = 1;
      sndFlip();
      const tip = toWorld(slotCenterLocal(idx).x, -42);
      addToast('正極朝前！', tip.x, tip.y, '#9c2c5f', '#fff3f8', 1.9);
    }

    if (animated && !reducedMotion) {
      S.flyingBats.push({
        idx,
        sx: bat.x, sy: bat.y,
        tx: target.x, ty: target.y,
        t: 0, dur: 0.28,
        flipping: bat.flip > 0
      });
    } else {
      bat.flip = 0;
    }

    S.springBounce = 1;
    sndSnap();
    addSparks(target.x, target.y, C.store, 7);

    if (S.step === 1 && S.phase === 'guess') S.phase = 'act';
    if (S.step === 1 && S.batteries === 2) {
      S.switchOn = false;
      S.switchSpringBack = -1;
      S.phase = 'result';
      S.doneSteps.add(1);
      S.marks.add('兩顆電池：有儲存能量');
      sndChime();
    }
    syncUI();
    return true;
  }

  function toggleSwitch(forceVal = null) {
    if (S.charging) return;
    if (S.batteries === 0) {
      sndErr();
      const p = toWorld(0, -56);
      addToast('還沒放電池！', p.x, p.y, '#a33a1f', '#fff2ee', 1.6);
      return;
    }
    if (S.batteries === 1) {
      sndSwitch(true);
      sndErr();
      S.switchOn = true;
      S.switchSpringBack = 0.65;
      S.marks.add('一顆電池：不亮');
      const p = toWorld(0, -58);
      addToast('還少一顆電池！', p.x, p.y, '#a33a1f', '#fff2ee', 1.8);
      syncUI();
      return;
    }
    const next = forceVal === null ? !S.switchOn : !!forceVal;
    S.switchOn = next;
    sndSwitch(next);
    const swPos = toWorld(4, -52);
    addToast('喀！', swPos.x, swPos.y, '#1f555c', '#e6f5f7', 0.85);
    if (next && S.charge <= 0) {
      addToast('電池的能量用完了！', toWorld(60, -52).x, toWorld(60, -52).y, '#a33a1f', '#fff2ee', 1.8);
    }
    if (S.step === 2 && next && S.charge > 0) {
      if (S.phase === 'guess') S.phase = 'act';
      S.step2Timer = 0.85;
      S.marks.add('兩顆＋開關：變光和熱');
    }
    syncUI();
  }

  function startFastForward() {
    if (S.step !== 3) setStep(3);
    if (S.charging) return;
    if (S.charge <= 0.005) return;
    S.switchOn = true;
    S.fastForward = true;
    S.sub3 = 'fast';
    S.phase = 'act';
    syncUI();
  }

  function replaceBatteries() {
    S.charging = false;
    S.fastForward = false;
    S.batteries = 2;
    S.charge = 1;
    S.switchOn = true;
    S.sub3 = 'replaced';
    S.phase = 'act';
    S.springBounce = 1;
    S.marks.add('換新電池：又亮了');
    sndSnap();
    sndChime();
    const p = toWorld(-24, -52);
    addToast('換上新電池！', p.x, p.y, '#167852', '#e6f6ee', 1.6);
    syncUI();
  }

  function startCharging() {
    if (S.step !== 3) setStep(3);
    if (S.charging) return;
    S.fastForward = false;
    S.switchOn = false;
    S.charging = true;
    S.charge = Math.min(S.charge, 0.08);
    S.chargeProgress = S.charge;
    S.sub3 = 'charging';
    S.phase = 'act';
    S.chargerReturnTimer = -1;
    sndSnap();
    syncUI();
  }

  function setStep(n) {
    const k = Math.max(1, Math.min(3, Number(n) || 1));
    S.step = k;
    S.demoQueue = [];
    S.demoWait = 0;
    S.toasts = [];
    S.sparks = [];
    S.step2Timer = -1;
    S.switchSpringBack = -1;
    S.chargerReturnTimer = -1;
    S.fastForward = false;
    S.charging = false;
    S.dragging = null;
    S.flyingBats = [];
    S.wasLit = false;

    if (k === 1) {
      S.phase = 'guess';
      S.guess1 = null;
      S.batteries = 0;
      S.switchOn = false;
      S.charge = 1;
      S.filament = 0;
      S.heat = 0;
      S.brightness = 0;
      resetDeskBats();
    } else if (k === 2) {
      S.phase = 'guess';
      S.guess2 = new Set();
      S.batteries = 2;
      S.switchOn = false;
      S.charge = 1;
      S.filament = 0;
      S.heat = 0;
      S.brightness = 0;
      S.deskBats.forEach(b => { b.placed = true; b.reversed = false; b.flip = 0; });
    } else {
      S.phase = 'act';
      S.sub3 = 'ready';
      S.batteries = 2;
      S.switchOn = true;
      S.charge = 1;
      S.filament = 1;
      S.heat = 0.24;
      S.brightness = 1;
      S.wasLit = true;
      S.deskBats.forEach(b => { b.placed = true; b.reversed = false; b.flip = 0; });
    }
    syncUI();
  }

  function retryStep() {
    setStep(S.step);
  }

  function runDemo() {
    S.demoQueue = [];
    S.demoWait = 0;
    if (S.step === 1) {
      setStep(1);
      S.guess1 = 'no';
      S.phase = 'act';
      syncUI();
      S.demoQueue = [
        { wait: 0.2, fn: () => insertBattery(S.deskBats[0], true) },
        { wait: 0.55, fn: () => toggleSwitch(true) },
        { wait: 0.85, fn: () => insertBattery(S.deskBats[1], true) }
      ];
    } else if (S.step === 2) {
      setStep(2);
      S.guess2 = new Set(['light', 'heat']);
      S.phase = 'act';
      syncUI();
      S.demoQueue = [
        { wait: 0.35, fn: () => toggleSwitch(true) }
      ];
    } else {
      if (S.charging) return;
      if (S.charge > 0.05 && !S.fastForward) {
        startFastForward();
      } else if (S.charge <= 0.05) {
        startCharging();
      }
    }
  }

  function calcBrightness(charge, on, bats) {
    if (!on || bats < 2 || charge <= 0.001) return 0;
    if (charge >= 0.2) return 0.45 + 0.55 * ((charge - 0.2) / 0.8);
    return 0.45 * Math.pow(charge / 0.2, 1.35);
  }

  function syncUI() {
    stepBtns.forEach(b => {
      const n = Number(b.dataset.step);
      b.classList.toggle('active', n === S.step);
      b.classList.toggle('done', S.doneSteps.has(n));
      b.setAttribute('aria-selected', n === S.step ? 'true' : 'false');
    });
    prevBtn.disabled = S.step === 1;
    nextBtn.disabled = S.step === 3;
    muteBtn.textContent = (ctx.audio && ctx.audio.enabled === false) ? '🔇' : '🔊';

    marksEl.innerHTML = '';
    S.marks.forEach(m => {
      const sp = document.createElement('span');
      sp.className = 'mark-pill';
      sp.textContent = m;
      marksEl.appendChild(sp);
    });

    phaseTag.className = 'phase-tag ' + S.phase;
    phaseTag.textContent = S.phase === 'guess' ? '先猜' : S.phase === 'act' ? '動手做' : '看結果';

    msgSub.textContent = '';
    msgBook.hidden = true;
    msgBook.textContent = '';
    optsEl.innerHTML = '';
    opsEl.innerHTML = '';

    if (S.step === 1) {
      if (S.phase === 'guess') {
        msgMain.textContent = '只放一顆電池，手電筒會亮嗎？';
        msgSub.textContent = '先選一個你覺得會發生的結果！';
        addOptBtn('💡 會', false, () => { S.guess1 = 'yes'; S.phase = 'act'; syncUI(); });
        addOptBtn('🌑 不會', false, () => { S.guess1 = 'no'; S.phase = 'act'; syncUI(); });
      } else if (S.phase === 'act') {
        msgMain.textContent = '把桌上的兩顆電池拖進手電筒！';
        msgSub.textContent = S.batteries === 0
          ? '先放一顆，按按看開關會不會亮。'
          : '只放一顆按開關不會亮，再把第二顆放進去！';
      } else {
        const fb = S.guess1 === 'no' ? '你猜對了！只放一顆不會亮。'
          : S.guess1 === 'yes' ? '和猜的不一樣喔！只放一顆不會亮。'
          : '完成放電池了！';
        msgMain.textContent = fb;
        msgSub.textContent = '兩顆電池放好了。電池裡有儲存的能量，可是現在還沒有任何改變。';
        msgBook.hidden = false;
        msgBook.textContent = '課本說：電池內部含有能夠儲存能量的化學物質。';
      }
    } else if (S.step === 2) {
      if (S.phase === 'guess') {
        msgMain.textContent = '打開開關後，電池裡的能量會變成什麼？';
        msgSub.textContent = '可以複選，選好後按「確定」！';
        [
          ['light', '💡 光'],
          ['heat', '🔥 熱'],
          ['sound', '🔊 聲音']
        ].forEach(([k, label]) => {
          addOptBtn(label, S.guess2.has(k), () => {
            if (S.guess2.has(k)) S.guess2.delete(k); else S.guess2.add(k);
            syncUI();
          });
        });
        const ok = addOptBtn('確定', false, () => { S.phase = 'act'; syncUI(); }, 'confirm');
        ok.disabled = S.guess2.size === 0;
      } else if (S.phase === 'act') {
        msgMain.textContent = '點一下或推動手電筒上的開關！';
        msgSub.textContent = '觀察電走的路、燈泡和暗房間的改變。';
      } else {
        const exact = S.guess2.has('light') && S.guess2.has('heat') && !S.guess2.has('sound');
        const hasLight = S.guess2.has('light');
        msgMain.textContent = exact
          ? '你猜對了！變成光和熱，沒有聲音。'
          : hasLight
          ? '很接近喔！除了光，燈泡還會有一點熱。'
          : '來看看結果！燈泡發出了光和一點熱。';
        msgSub.textContent = '電池裡儲存的能量變成電，電在燈泡裡變成了光和熱！';
        msgBook.hidden = false;
        msgBook.textContent = '課本說：電池中儲存的能量會轉換為電能。';
      }
    } else {
      if (S.sub3 === 'ready') {
        msgMain.textContent = '手電筒一直亮著，儲存的能量會慢慢用掉。';
        msgSub.textContent = '按「讓時間快轉」，看看電池用完會怎樣！';
        addOpBtn('⏩ 讓時間快轉', () => startFastForward());
      } else if (S.sub3 === 'fast') {
        msgMain.textContent = '時間快轉中！注意看儲存長條和燈光。';
        msgSub.textContent = '電池裡儲存的能量正在慢慢用光……';
      } else if (S.sub3 === 'depleted') {
        msgMain.textContent = '電池的能量用完了，房間又變暗了！';
        msgSub.textContent = '沒有儲存的能量，就沒辦法發光。你想怎麼辦？';
        addOpBtn('🔋 換新電池', () => replaceBatteries());
        addOpBtn('🔌 放進充電器', () => startCharging());
      } else if (S.sub3 === 'replaced') {
        msgMain.textContent = '換上新電池，手電筒又亮了！';
        msgSub.textContent = '也可以按「讓時間快轉」或直接試試「放進充電器」！';
        addOpBtn('⏩ 讓時間快轉', () => startFastForward());
        addOpBtn('🔌 放進充電器', () => startCharging());
      } else if (S.sub3 === 'charging') {
        msgMain.textContent = '正在用牆上的插座幫電池充電！';
        msgSub.textContent = '看！電正從插座流進電池，粉紅長條慢慢變滿了。';
      } else {
        msgMain.textContent = '可充電電池可以把插座的電，再存成儲存的能量，下次再用！';
        msgSub.textContent = '充飽電放回手電筒，房間又重新亮起來了。';
        msgBook.hidden = false;
        msgBook.textContent = '課本說：可充電電池可以將牆上插座的電力轉換為儲存的化學能。';
        addOpBtn('⏩ 再快轉一次', () => startFastForward());
        addOpBtn('🔋 換新電池', () => replaceBatteries());
      }
    }
    // Demo is an operation button: hidden until the guess has been answered.
    if (S.phase !== 'guess') opsEl.appendChild(demoBtn);
  }

  function addOpBtn(label, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'op-btn';
    b.textContent = label;
    b.addEventListener('click', onClick, { signal: ctx.signal });
    opsEl.appendChild(b);
    return b;
  }

  function addOptBtn(label, selected, onClick, extraCls = '') {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'opt-btn' + (selected ? ' selected' : '') + (extraCls ? ' ' + extraCls : '');
    b.textContent = label;
    b.addEventListener('click', onClick, { signal: ctx.signal });
    optsEl.appendChild(b);
    return b;
  }

  function rrect(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function drawPillTag(text, x, y, px, py, bg = 'rgba(255,255,255,0.95)', fg = C.ink) {
    g.save();
    g.font = `700 14px ${FONT}`;
    const tw = g.measureText(text).width;
    const pw = tw + 16, ph = 26;
    const bx = Math.max(6, Math.min(W - pw - 6, x - pw / 2));
    const by = Math.max(6, Math.min(H - ph - 6, y - ph / 2));

    if (px !== null && py !== null) {
      g.strokeStyle = 'rgba(31,52,54,0.45)';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(bx + pw / 2, by + ph / 2);
      g.lineTo(px, py);
      g.stroke();
      g.fillStyle = '#fff';
      g.beginPath();
      g.arc(px, py, 3.2, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = C.pri;
      g.lineWidth = 1.5;
      g.stroke();
    }

    g.shadowColor = 'rgba(15,28,36,0.18)';
    g.shadowBlur = 6;
    g.shadowOffsetY = 2;
    rrect(bx, by, pw, ph, 13);
    g.fillStyle = bg;
    g.fill();
    g.shadowColor = 'transparent';
    g.strokeStyle = 'rgba(31,85,92,0.28)';
    g.lineWidth = 1.2;
    g.stroke();
    g.fillStyle = fg;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, bx + pw / 2, by + ph / 2 + 0.5);
    g.restore();
  }

  function drawBatteryShape(cx, cy, len, h, reversed, chargeRatio, angle = 0, shadow = false, rechargeable = false) {
    g.save();
    g.translate(cx, cy);
    g.rotate(angle + (reversed ? Math.PI : 0));

    if (shadow) {
      g.fillStyle = 'rgba(25,35,45,0.22)';
      rrect(-len / 2 + 3, -h / 2 + 6, len, h, 5);
      g.fill();
    }

    const bodyL = len - 5;
    const x0 = -len / 2;

    const nubG = g.createLinearGradient(0, -6, 0, 6);
    nubG.addColorStop(0, '#eef3f5');
    nubG.addColorStop(0.5, '#b6c2c9');
    nubG.addColorStop(1, '#798791');
    rrect(x0 + bodyL - 1, -h * 0.24, 6, h * 0.48, 2);
    g.fillStyle = nubG;
    g.fill();

    const bg = g.createLinearGradient(0, -h / 2, 0, h / 2);
    if (rechargeable) {
      bg.addColorStop(0, '#2a8569');
      bg.addColorStop(0.28, '#46b38e');
      bg.addColorStop(0.75, '#1d6b53');
      bg.addColorStop(1, '#124737');
    } else {
      bg.addColorStop(0, '#2d464d');
      bg.addColorStop(0.28, '#4b6d75');
      bg.addColorStop(0.75, '#1f3439');
      bg.addColorStop(1, '#142326');
    }
    rrect(x0, -h / 2, bodyL, h, 4.5);
    g.fillStyle = bg;
    g.fill();

    const capW = bodyL * 0.34;
    const cg = g.createLinearGradient(0, -h / 2, 0, h / 2);
    cg.addColorStop(0, '#f3b768');
    cg.addColorStop(0.3, '#ffe1a8');
    cg.addColorStop(0.75, '#c97d2f');
    cg.addColorStop(1, '#8c4f17');
    g.save();
    rrect(x0, -h / 2, bodyL, h, 4.5);
    g.clip();
    g.fillStyle = cg;
    g.fillRect(x0 + bodyL - capW, -h / 2, capW, h);

    if (chargeRatio > 0.02) {
      g.fillStyle = 'rgba(194,64,122,0.88)';
      const barW = (bodyL - capW - 12) * Math.max(0, Math.min(1, chargeRatio));
      rrect(x0 + 6, -4, barW, 8, 3);
      g.fill();
    }
    g.fillStyle = 'rgba(255,255,255,0.22)';
    g.fillRect(x0 + 2, -h / 2 + 2.5, bodyL - 4, h * 0.22);
    g.restore();

    rrect(x0, -h / 2, bodyL, h, 4.5);
    g.strokeStyle = 'rgba(18,30,34,0.45)';
    g.lineWidth = 1.2;
    g.stroke();

    g.fillStyle = '#4f2806';
    g.font = `800 ${Math.round(h * 0.45)}px ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('+', x0 + bodyL - capW * 0.48, 0.5);
    g.fillStyle = '#e5f1f3';
    g.fillText('−', x0 + 9, 0.5);
    g.restore();
  }

  function drawRoom(rect, lit) {
    const { x, y, w, h } = rect;
    const floorY = y + h * 0.76;

    g.save();
    g.beginPath();
    g.rect(x, y, w, h);
    g.clip();

    const wg = g.createLinearGradient(x, y, x, floorY);
    if (lit) {
      wg.addColorStop(0, '#f3ebd8');
      wg.addColorStop(1, '#e4d6b8');
    } else {
      wg.addColorStop(0, '#0a101d');
      wg.addColorStop(1, '#121c30');
    }
    g.fillStyle = wg;
    g.fillRect(x, y, w, floorY - y);

    g.fillStyle = lit ? 'rgba(180,152,110,0.12)' : 'rgba(120,150,210,0.03)';
    for (let sx = x + 16; sx < x + w; sx += 28) {
      g.fillRect(sx, y, 8, floorY - y);
    }

    g.fillStyle = lit ? '#b89468' : '#182338';
    g.fillRect(x, floorY - 6, w, 6);
    const fg = g.createLinearGradient(x, floorY, x, y + h);
    if (lit) {
      fg.addColorStop(0, '#b58454');
      fg.addColorStop(1, '#8c6138');
    } else {
      fg.addColorStop(0, '#0e1626');
      fg.addColorStop(1, '#080d17');
    }
    g.fillStyle = fg;
    g.fillRect(x, floorY, w, y + h - floorY);

    g.strokeStyle = lit ? 'rgba(90,54,22,0.22)' : 'rgba(255,255,255,0.04)';
    g.lineWidth = 1;
    for (let fy = floorY + 12; fy < y + h; fy += 16) {
      g.beginPath(); g.moveTo(x, fy); g.lineTo(x + w, fy); g.stroke();
    }

    const s = L.narrow ? Math.min(w / 300, h / 265) : Math.min(w / 340, h / 320);

    // 1. Framed painting on wall
    const pw = 82 * s, ph = 62 * s;
    const px = x + w * (L.narrow ? 0.28 : 0.30) - pw / 2;
    const py = y + h * (L.narrow ? 0.17 : 0.22);
    g.save();
    if (lit) {
      g.fillStyle = 'rgba(40,28,15,0.2)';
      rrect(px + 3, py + 4, pw, ph, 4);
      g.fill();
    }
    rrect(px, py, pw, ph, 4);
    g.fillStyle = lit ? '#8a552c' : '#1d2940';
    g.fill();
    const m = 6 * s;
    g.save();
    g.beginPath();
    g.rect(px + m, py + m, pw - m * 2, ph - m * 2);
    g.clip();
    g.fillStyle = lit ? '#9fd5ea' : '#152036';
    g.fillRect(px + m, py + m, pw - m * 2, ph - m * 2);
    g.fillStyle = lit ? '#ffd452' : '#243452';
    g.beginPath();
    g.arc(px + pw * 0.72, py + ph * 0.34, 8 * s, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = lit ? '#68a863' : '#19263e';
    g.beginPath();
    g.arc(px + pw * 0.35, py + ph * 0.95, 34 * s, Math.PI, 0);
    g.fill();
    g.fillStyle = lit ? '#4f8f50' : '#131e33';
    g.beginPath();
    g.arc(px + pw * 0.75, py + ph * 1.0, 32 * s, Math.PI, 0);
    g.fill();
    g.restore();
    g.restore();

    // 2. Bookshelf on right side
    const bw = 104 * s, bh = 166 * s;
    const bx = x + w - bw - 18 * s;
    const by = floorY - bh;
    g.save();
    if (lit) {
      g.fillStyle = 'rgba(40,25,10,0.22)';
      rrect(bx + 5, by + 5, bw, bh, 5);
      g.fill();
    }
    rrect(bx, by, bw, bh, 5);
    g.fillStyle = lit ? '#7d4f2d' : '#172236';
    g.fill();
    g.fillStyle = lit ? '#59351c' : '#101829';
    const shelfPad = 7 * s;
    const rowH = (bh - shelfPad * 4) / 3;
    for (let r = 0; r < 3; r++) {
      const ry = by + shelfPad + r * (rowH + shelfPad);
      g.fillRect(bx + shelfPad, ry, bw - shelfPad * 2, rowH);
    }

    const bookColorsLit = ['#d95d48', '#2d8c8c', '#e6b03c', '#5b72b8', '#73a85c', '#c25784', '#e07a3d'];
    const bookColorsDim = ['#1d2a42', '#1a253b', '#202e47', '#182338'];
    for (let r = 0; r < 3; r++) {
      const ry = by + shelfPad + r * (rowH + shelfPad);
      let cx = bx + shelfPad + 3 * s;
      const count = r === 1 ? 5 : 6;
      for (let i = 0; i < count; i++) {
        const tw = (11 + ((i * 5 + r * 3) % 5)) * s;
        const th = rowH * (0.68 + ((i * 7 + r) % 4) * 0.07);
        if (cx + tw > bx + bw - shelfPad - 2 * s) break;
        g.fillStyle = lit ? bookColorsLit[(i + r * 3) % bookColorsLit.length] : bookColorsDim[(i + r) % bookColorsDim.length];
        rrect(cx, ry + rowH - th, tw - 1.5 * s, th, 2);
        g.fill();
        if (lit) {
          g.fillStyle = 'rgba(255,255,255,0.28)';
          g.fillRect(cx + 2 * s, ry + rowH - th + 4 * s, tw - 5.5 * s, 2.5 * s);
        }
        cx += tw;
      }
    }

    const potX = bx + bw * 0.3, potY = by;
    g.fillStyle = lit ? '#cf6f4a' : '#1d2940';
    g.beginPath();
    g.moveTo(potX - 10 * s, potY - 14 * s);
    g.lineTo(potX + 10 * s, potY - 14 * s);
    g.lineTo(potX + 7 * s, potY);
    g.lineTo(potX - 7 * s, potY);
    g.closePath();
    g.fill();
    g.fillStyle = lit ? '#4d9655' : '#18263b';
    const sway = Math.sin(time * 1.4) * 1.5 * s;
    for (let a = -0.6; a <= 0.61; a += 0.6) {
      g.beginPath();
      g.ellipse(potX + a * 12 * s + sway, potY - 22 * s, 5 * s, 11 * s, a, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();

    // 3. Sleeping tabby cat on cushion
    const catX = x + w * (L.narrow ? 0.45 : 0.42);
    const catY = floorY + 14 * s;
    const breathe = Math.sin(time * 2.2) * 1.4 * s;

    g.save();
    g.fillStyle = lit ? '#2b7a80' : '#152136';
    g.beginPath();
    g.ellipse(catX, catY + 8 * s, 46 * s, 14 * s, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = lit ? '#59a6ab' : '#1b2942';
    g.beginPath();
    g.ellipse(catX, catY + 5 * s, 38 * s, 10 * s, 0, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = lit ? '#e89543' : '#1e2c44';
    g.beginPath();
    g.ellipse(catX + 4 * s, catY - 4 * s - breathe * 0.4, 27 * s, 16 * s + breathe * 0.5, 0, 0, Math.PI * 2);
    g.fill();

    if (lit) {
      g.strokeStyle = '#b8621d';
      g.lineWidth = 2.6 * s;
      g.lineCap = 'round';
      for (let i = -1; i <= 1; i++) {
        g.beginPath();
        g.arc(catX + (6 + i * 9) * s, catY - 7 * s, 8 * s, -2.2, -0.9);
        g.stroke();
      }
    }

    g.strokeStyle = lit ? '#d97e2b' : '#1a273d';
    g.lineWidth = 6 * s;
    g.lineCap = 'round';
    const tailWig = lit && S.brightness > 0.25 ? Math.sin(time * 3.5) * 2.5 * s : 0;
    g.beginPath();
    g.moveTo(catX + 26 * s, catY + 1 * s);
    g.quadraticCurveTo(catX + 37 * s, catY + 10 * s + tailWig, catX + 18 * s, catY + 10 * s);
    g.stroke();

    const hx = catX - 18 * s, hy = catY - 8 * s;
    g.fillStyle = lit ? '#f0a354' : '#21304a';
    g.beginPath();
    g.arc(hx, hy, 13 * s, 0, Math.PI * 2);
    g.fill();

    const burst = S.catEarBurst > 0 ? Math.sin((1 - S.catEarBurst) * Math.PI * 3) * S.catEarBurst * 0.38 : 0;
    const earTwitch = lit ? (burst + Math.sin(S.catEar * Math.PI * 2) * 0.16) : 0;
    [[-1, -0.35], [1, 0.35]].forEach(([dir, baseA]) => {
      g.save();
      g.translate(hx + dir * 8 * s, hy - 9 * s);
      g.rotate(baseA + dir * earTwitch);
      g.fillStyle = lit ? '#e89543' : '#1e2c44';
      g.beginPath();
      g.moveTo(-5 * s, 4 * s);
      g.lineTo(0, -8 * s);
      g.lineTo(5 * s, 4 * s);
      g.closePath();
      g.fill();
      if (lit) {
        g.fillStyle = '#f7c2b2';
        g.beginPath();
        g.moveTo(-2.5 * s, 2 * s);
        g.lineTo(0, -4 * s);
        g.lineTo(2.5 * s, 2 * s);
        g.closePath();
        g.fill();
      }
      g.restore();
    });

    if (lit) {
      g.strokeStyle = '#4a2b13';
      g.lineWidth = 1.6 * s;
      const awake = S.brightness > 0.35;
      [-4.5, 4.5].forEach(ex => {
        g.beginPath();
        if (awake) {
          g.arc(hx + ex * s, hy - 1 * s, 2.5 * s, Math.PI * 1.1, Math.PI * 1.9);
        } else {
          g.arc(hx + ex * s, hy - 2 * s, 2.5 * s, 0.15 * Math.PI, 0.85 * Math.PI);
        }
        g.stroke();
      });
      g.fillStyle = '#e07a7a';
      g.beginPath();
      g.arc(hx, hy + 2.5 * s, 1.8 * s, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
    g.restore();
  }

  function drawLightBeamAndLitRoom() {
    const br = S.brightness * S.filament;
    if (br <= 0.01) return;

    const p1 = L.narrow ? toWorld(126, -24) : toWorld(124, -46);
    const p2 = L.narrow ? toWorld(126, 46) : toWorld(124, 46);
    const origin = L.narrow ? toWorld(122, 12) : toWorld(98, 0);
    const dist = Math.hypot(W, H) * 1.3;
    const a1 = L.beamA1;
    const a2 = L.beamA2;
    const midA = (a1 + a2) * 0.5;
    const halfA = (a2 - a1) * 0.5;
    const far1 = { x: p1.x + Math.cos(a1) * dist, y: p1.y + Math.sin(a1) * dist };
    const far2 = { x: p2.x + Math.cos(a2) * dist, y: p2.y + Math.sin(a2) * dist };

    const orangeMix = S.charge < 0.2 ? 1 - S.charge / 0.2 : 0;
    const rCol = 255;
    const gCol = Math.round(238 - orangeMix * 112);
    const bCol = Math.round(145 - orangeMix * 115);

    // Clip lit room inside beam cone & room rect
    g.save();
    g.beginPath();
    g.rect(L.room.x, L.room.y, L.room.w, L.room.h);
    g.clip();

    g.beginPath();
    g.moveTo(p1.x, p1.y);
    g.lineTo(far1.x, far1.y);
    g.lineTo(far2.x, far2.y);
    g.lineTo(p2.x, p2.y);
    g.closePath();
    g.clip();

    g.globalAlpha = Math.min(1, br * 1.08);
    drawRoom(L.room, true);

    if (orangeMix > 0.05) {
      g.globalAlpha = orangeMix * 0.35 * br;
      g.fillStyle = '#ff7b24';
      g.fillRect(L.room.x, L.room.y, L.room.w, L.room.h);
    }
    g.restore();

    // Soft volumetric light cone
    g.save();
    const beamLen = L.narrow ? H * 0.72 : W * 0.62;
    const grad = g.createLinearGradient(
      origin.x, origin.y,
      origin.x + Math.cos(midA) * beamLen,
      origin.y + Math.sin(midA) * beamLen
    );
    grad.addColorStop(0, `rgba(${rCol},${gCol},${bCol},${(0.46 * br).toFixed(3)})`);
    grad.addColorStop(0.55, `rgba(${rCol},${gCol},${bCol},${(0.18 * br).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${rCol},${gCol},${bCol},0)`);

    [1.06, 1.0, 0.88].forEach((mult, idx) => {
      const ha = halfA * mult;
      const f1 = { x: p1.x + Math.cos(midA - ha) * dist, y: p1.y + Math.sin(midA - ha) * dist };
      const f2 = { x: p2.x + Math.cos(midA + ha) * dist, y: p2.y + Math.sin(midA + ha) * dist };
      g.beginPath();
      g.moveTo(p1.x, p1.y);
      g.lineTo(f1.x, f1.y);
      g.lineTo(f2.x, f2.y);
      g.lineTo(p2.x, p2.y);
      g.closePath();
      g.fillStyle = grad;
      g.globalAlpha = idx === 0 ? 0.32 : idx === 1 ? 0.58 : 0.44;
      g.fill();
    });

    // Illuminated dust motes inside beam
    if (!reducedMotion && br > 0.12) {
      const maxD = L.narrow ? H * 0.64 : W * 0.52;
      g.globalAlpha = 1;
      for (const d of S.dust) {
        const distU = 46 + d.u * maxD;
        const spread = Math.tan(halfA * 0.78) * distU;
        const drift = Math.sin(time * 0.9 + d.ph) * 6;
        const lx = distU, ly = d.v * spread + drift;
        const c = Math.cos(midA), s = Math.sin(midA);
        const px = origin.x + lx * c - ly * s;
        const py = origin.y + lx * s + ly * c;
        if (!L.narrow && px < L.room.x) continue;
        if (L.narrow && py < L.room.y) continue;
        const fade = (1 - d.u) * br * (0.45 + 0.35 * Math.sin(time * 2 + d.ph));
        g.fillStyle = `rgba(255,248,205,${fade.toFixed(3)})`;
        g.beginPath();
        g.arc(px, py, d.r, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();
  }

  function drawWorkbench() {
    const bw = L.narrow ? W : L.splitX;
    const bh = L.narrow ? L.splitY : H;

    const bg = g.createLinearGradient(0, 0, 0, bh);
    bg.addColorStop(0, '#f5f1e8');
    bg.addColorStop(1, '#e8dfd0');
    g.fillStyle = bg;
    g.fillRect(0, 0, bw, bh);

    const dy = L.deskY;
    const dg = g.createLinearGradient(0, dy, 0, bh);
    dg.addColorStop(0, '#d8b790');
    dg.addColorStop(0.14, '#c79e72');
    dg.addColorStop(1, '#ab8156');
    g.fillStyle = dg;
    g.fillRect(0, dy, bw, bh - dy);
    g.fillStyle = '#e7caa5';
    g.fillRect(0, dy, bw, 3);

    if (!L.narrow) {
      g.fillStyle = '#2d3b42';
      g.fillRect(L.splitX - 3, 0, 6, H);
    } else {
      g.fillStyle = '#2d3b42';
      g.fillRect(0, L.splitY - 3, W, 6);
    }
  }

  function drawFlashlight() {
    g.save();
    g.translate(L.fx, L.fy);
    g.rotate(L.fAngle);
    g.scale(L.fScale, L.fScale);

    g.fillStyle = 'rgba(30,40,45,0.16)';
    rrect(-116, -34, 198, 78, 16);
    g.fill();

    const bodyG = g.createLinearGradient(0, -40, 0, 40);
    bodyG.addColorStop(0, '#3a6f78');
    bodyG.addColorStop(0.22, '#538e98');
    bodyG.addColorStop(0.65, '#204950');
    bodyG.addColorStop(1, '#122c30');

    g.beginPath();
    g.moveTo(68, -38);
    g.lineTo(126, -54);
    g.lineTo(131, -50);
    g.lineTo(131, 50);
    g.lineTo(126, 54);
    g.lineTo(68, 38);
    g.closePath();
    g.fillStyle = bodyG;
    g.fill();
    g.strokeStyle = '#102529';
    g.lineWidth = 2;
    g.stroke();

    rrect(-116, -38, 192, 76, 12);
    g.fillStyle = bodyG;
    g.fill();
    g.strokeStyle = '#102529';
    g.lineWidth = 2;
    g.stroke();

    g.fillStyle = 'rgba(0,0,0,0.22)';
    for (let ry = -28; ry <= 24; ry += 9) {
      rrect(-113, ry, 10, 4, 2);
      g.fill();
    }

    rrect(-107, -33, 180, 66, 8);
    g.fillStyle = '#8fa4a8';
    g.fill();

    rrect(-104, -30, 174, 60, 6);
    const cavG = g.createLinearGradient(0, -30, 0, 30);
    cavG.addColorStop(0, '#182226');
    cavG.addColorStop(0.5, '#26343a');
    cavG.addColorStop(1, '#172024');
    g.fillStyle = cavG;
    g.fill();

    const br = S.brightness * S.filament;
    g.beginPath();
    g.moveTo(72, -24);
    g.quadraticCurveTo(96, -42, 125, -46);
    g.lineTo(125, 46);
    g.quadraticCurveTo(96, 42, 72, 24);
    g.closePath();
    const refG = g.createLinearGradient(72, -46, 72, 46);
    if (br > 0.05) {
      refG.addColorStop(0, '#f5df93');
      refG.addColorStop(0.35, '#fff9db');
      refG.addColorStop(0.7, '#e8c468');
      refG.addColorStop(1, '#b88e3b');
    } else {
      refG.addColorStop(0, '#9aa7ae');
      refG.addColorStop(0.35, '#e8eff2');
      refG.addColorStop(0.7, '#99a6ad');
      refG.addColorStop(1, '#68757c');
    }
    g.fillStyle = refG;
    g.fill();
    g.strokeStyle = '#33444a';
    g.lineWidth = 1.5;
    g.stroke();

    g.strokeStyle = 'rgba(220,242,250,0.65)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(126, -46);
    g.lineTo(126, 46);
    g.stroke();

    for (let i = 0; i < 2; i++) {
      const sc = slotCenterLocal(i);
      const isFilled = !S.charging && S.batteries > i && !S.flyingBats.some(f => f.idx === i);
      if (!isFilled) {
        g.save();
        g.strokeStyle = S.dragging ? 'rgba(242,162,138,0.9)' : 'rgba(215,230,232,0.35)';
        g.lineWidth = S.dragging ? 2.2 : 1.4;
        g.setLineDash([5, 4]);
        rrect(sc.x - 31, -17, 62, 34, 5);
        g.stroke();
        g.setLineDash([]);
        g.fillStyle = 'rgba(215,230,232,0.45)';
        g.font = `700 13px ${FONT}`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText('−          +', sc.x, 0);
        g.restore();
      }
    }

    const springCompress = (!S.charging && S.batteries > 0 ? 4 : 0) + S.springBounce * 3;
    const springEnd = -90 - springCompress * 0.4;
    g.strokeStyle = '#cfd8dc';
    g.lineWidth = 2.6;
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(-103, 0);
    for (let i = 0; i < 4; i++) {
      const x1 = -102 + (i + 0.5) * ((springEnd + 102) / 4);
      const x2 = -102 + (i + 1) * ((springEnd + 102) / 4);
      g.lineTo(x1, i % 2 === 0 ? -9 : 9);
      g.lineTo(x2, 0);
    }
    g.stroke();

    const swClosed = S.switchAnim > 0.55;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.strokeStyle = '#e3964a';
    g.lineWidth = 3.6;

    g.beginPath();
    g.moveTo(-103, 0);
    g.lineTo(-103, -27);
    g.lineTo(-14, -27);
    g.stroke();

    g.beginPath();
    g.moveTo(16, -27);
    g.lineTo(62, -27);
    g.lineTo(62, -12);
    g.stroke();

    const lift = (1 - S.switchAnim) * 8;
    g.strokeStyle = swClosed ? '#f5b86e' : '#cc7d35';
    g.lineWidth = 3.6;
    g.beginPath();
    g.moveTo(-14, -27);
    g.lineTo(16, -27 - lift);
    g.stroke();

    if (!S.charging) {
      for (let i = 0; i < S.batteries; i++) {
        if (S.flyingBats.some(f => f.idx === i)) continue;
        const sc = slotCenterLocal(i);
        const batData = S.deskBats[i];
        const flipAngle = batData && batData.flip > 0 ? batData.flip * Math.PI : 0;
        drawBatteryShape(sc.x, sc.y, 63, 33, false, S.charge, flipAngle, false, S.step === 3 && S.sub3 === 'done');
      }
    }

    g.fillStyle = '#c49642';
    rrect(47, -11, 24, 22, 3);
    g.fill();
    g.strokeStyle = '#7d591a';
    g.lineWidth = 1.2;
    for (let sx = 53; sx <= 67; sx += 5) {
      g.beginPath(); g.moveTo(sx, -11); g.lineTo(sx - 2, 11); g.stroke();
    }
    g.fillStyle = '#7b878f';
    g.beginPath();
    g.arc(46, 0, 4.2, 0, Math.PI * 2);
    g.fill();

    const bx = 87, by = 0, brd = 17;
    if (br > 0.02) {
      const orangeMix = S.charge < 0.2 ? 1 - S.charge / 0.2 : 0;
      const halo = g.createRadialGradient(bx, by, 2, bx, by, 44);
      halo.addColorStop(0, `rgba(255,${Math.round(252 - orangeMix * 90)},${Math.round(200 - orangeMix * 160)},${(0.9 * br).toFixed(3)})`);
      halo.addColorStop(0.45, `rgba(255,${Math.round(215 - orangeMix * 95)},${Math.round(70 - orangeMix * 55)},${(0.45 * br).toFixed(3)})`);
      halo.addColorStop(1, 'rgba(255,190,40,0)');
      g.fillStyle = halo;
      g.beginPath();
      g.arc(bx, by, 44, 0, Math.PI * 2);
      g.fill();
    }

    g.fillStyle = br > 0.05 ? `rgba(255,248,200,${0.32 + br * 0.45})` : 'rgba(225,244,252,0.34)';
    g.beginPath();
    g.arc(bx, by, brd, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.75)';
    g.lineWidth = 1.5;
    g.stroke();

    g.strokeStyle = '#9aa8b0';
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(71, -4); g.lineTo(84, -6);
    g.moveTo(71, 4); g.lineTo(84, 6);
    g.stroke();

    let filCol = '#6c7780';
    if (S.filament > 0.03) {
      const f = S.filament * Math.max(0.25, S.brightness);
      const lowB = S.charge < 0.2 ? 1 - S.charge / 0.2 : 0;
      if (f < 0.4 || lowB > 0.65) {
        filCol = '#ff5e24';
      } else if (f < 0.75) {
        filCol = '#ffbe33';
      } else {
        filCol = '#fffde0';
      }
    }
    g.save();
    if (S.filament > 0.05 && S.brightness > 0.02) {
      g.shadowColor = S.charge < 0.2 ? '#ff6a1a' : '#ffcf24';
      g.shadowBlur = 10 * S.filament;
    }
    g.strokeStyle = filCol;
    g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(84, -6);
    g.lineTo(89, -4);
    g.lineTo(84, -1.5);
    g.lineTo(90, 1.5);
    g.lineTo(84, 4);
    g.lineTo(84, 6);
    g.stroke();
    g.restore();

    g.strokeStyle = 'rgba(255,255,255,0.68)';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(bx, by, brd - 4, -2.3, -1.3);
    g.stroke();

    if (S.switchOn && S.batteries === 2 && S.charge > 0.005 && !S.charging) {
      const path = [
        [-103, 0], [-103, -27], [62, -27], [62, -12],
        [87, 0], [46, 0], [-103, 0]
      ];
      drawFlowDots(path, S.elecOffset, C.elec, '#b6fce0', 14, Math.max(0.35, S.brightness));
    }

    if (S.heat > 0.04) {
      g.save();
      g.strokeStyle = `rgba(224,96,58,${Math.min(0.75, S.heat * 1.55).toFixed(3)})`;
      g.lineWidth = 2;
      g.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        const hx = 78 + i * 11;
        const drift = (time * 18 + i * 7) % 18;
        const hy = -28 - drift;
        const alpha = Math.sin((drift / 18) * Math.PI) * Math.min(1, S.heat * 2.2);
        g.globalAlpha = alpha;
        g.beginPath();
        g.moveTo(hx, hy + 10);
        g.quadraticCurveTo(hx - 4, hy + 5, hx, hy);
        g.quadraticCurveTo(hx + 4, hy - 5, hx, hy - 10);
        g.stroke();
      }
      g.restore();
    }

    rrect(-22, -45, 48, 9, 4);
    g.fillStyle = '#142a2e';
    g.fill();

    const thumbX = -17 + S.switchAnim * 20;
    const swG = g.createLinearGradient(0, -56, 0, -40);
    swG.addColorStop(0, S.switchOn ? '#ff997a' : '#f2a28a');
    swG.addColorStop(1, S.switchOn ? '#d95b38' : '#c96f55');
    rrect(thumbX, -55, 24, 14, 5);
    g.fillStyle = swG;
    g.fill();
    g.strokeStyle = '#75311e';
    g.lineWidth = 1.4;
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.6)';
    g.lineWidth = 1.4;
    for (let gx = thumbX + 7; gx <= thumbX + 17; gx += 5) {
      g.beginPath(); g.moveTo(gx, -52); g.lineTo(gx, -44); g.stroke();
    }

    g.restore();
  }

  function drawFlowDots(pts, offset, col, core, count, alpha = 1) {
    const segs = [];
    let total = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      segs.push({ a: pts[i], b: pts[i + 1], len, acc: total });
      total += len;
    }
    g.save();
    g.globalAlpha = alpha;
    for (let i = 0; i < count; i++) {
      const d = ((i / count + offset) % 1) * total;
      let seg = segs[segs.length - 1];
      for (const s of segs) {
        if (d <= s.acc + s.len) { seg = s; break; }
      }
      const t = seg.len > 0 ? (d - seg.acc) / seg.len : 0;
      const x = seg.a[0] + (seg.b[0] - seg.a[0]) * t;
      const y = seg.a[1] + (seg.b[1] - seg.a[1]) * t;

      g.fillStyle = col;
      g.beginPath();
      g.arc(x, y, 4.2, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = core;
      g.beginPath();
      g.arc(x, y, 1.9, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }

  function drawDeskItems() {
    const bLen = L.narrow ? 56 : 66;
    const bH = L.narrow ? 27 : 33;
    for (const b of S.deskBats) {
      if (b.placed) continue;
      const isDrag = S.dragging && S.dragging.bat === b;
      const sc = isDrag ? 1.07 : 1;
      g.save();
      g.translate(b.x, b.y);
      g.scale(sc, sc);
      drawBatteryShape(0, 0, bLen, bH, b.reversed, 1, 0, true, false);
      g.restore();
    }

    for (const f of S.flyingBats) {
      const p = Math.min(1, f.t / f.dur);
      const ease = 1 - Math.pow(1 - p, 3);
      const x = f.sx + (f.tx - f.sx) * ease;
      const y = f.sy + (f.ty - f.sy) * ease - Math.sin(p * Math.PI) * 18;
      const ang = L.fAngle * ease + (f.flipping ? (1 - ease) * Math.PI : 0);
      drawBatteryShape(x, y, 63 * L.fScale, 33 * L.fScale, false, S.charge, ang, true, false);
    }

    if (S.step === 3 && (S.charging || S.sub3 === 'depleted' || S.sub3 === 'done')) {
      const { outlet, charger } = L;
      const active = S.charging;

      g.save();
      rrect(outlet.x - 14, outlet.y - 18, 28, 36, 5);
      g.fillStyle = '#f8fafb';
      g.fill();
      g.strokeStyle = '#9db0b5';
      g.lineWidth = 1.5;
      g.stroke();
      g.fillStyle = '#33484d';
      g.fillRect(outlet.x - 6, outlet.y - 7, 3, 12);
      g.fillRect(outlet.x + 3, outlet.y - 7, 3, 12);

      const plugX = outlet.x + 12;
      const chLeft = charger.x - charger.w / 2;
      g.strokeStyle = '#2d3f44';
      g.lineWidth = 3.5;
      g.beginPath();
      g.moveTo(plugX, outlet.y);
      g.bezierCurveTo(plugX + 20, outlet.y + 14, chLeft - 22, charger.y + 12, chLeft, charger.y);
      g.stroke();

      rrect(chLeft, charger.y - charger.h / 2, charger.w, charger.h, 8);
      g.fillStyle = '#eef4f5';
      g.fill();
      g.strokeStyle = active ? C.elec : '#9cb2b8';
      g.lineWidth = active ? 2.2 : 1.5;
      g.stroke();

      g.fillStyle = active ? (Math.sin(time * 8) > 0 ? '#27c98d' : '#16855c') : (S.sub3 === 'done' ? '#27c98d' : '#a9bcc0');
      g.beginPath();
      g.arc(chLeft + 10, charger.y - charger.h / 2 + 10, 3.5, 0, Math.PI * 2);
      g.fill();

      if (active) {
        const bw = charger.w * 0.42;
        const bh = charger.h * 0.44;
        drawBatteryShape(charger.x - bw * 0.48 + 4, charger.y - 5, bw, bh, false, S.charge, 0, false, true);
        drawBatteryShape(charger.x + bw * 0.52 + 4, charger.y - 5, bw, bh, false, S.charge, 0, false, true);

        const cordPts = [
          [outlet.x + 4, outlet.y],
          [outlet.x + 26, outlet.y + 8],
          [(outlet.x + chLeft) * 0.5 + 8, charger.y + 9],
          [chLeft + 4, charger.y],
          [charger.x, charger.y]
        ];
        drawFlowDots(cordPts, S.chargeDotOffset, C.elec, '#c6ffe8', 7, 1);
      }
      g.restore();
    }
  }

  function getEnergyVals() {
    return {
      store: S.charging ? S.charge : (S.batteries === 0 ? 0 : (S.batteries === 1 ? 0.5 * S.charge : S.charge)),
      elec: S.charging ? 0.8 : (S.switchOn && S.batteries === 2 && S.charge > 0 ? 0.35 + 0.65 * S.brightness : 0),
      light: S.brightness * S.filament,
      heat: S.heat
    };
  }

  function updateEnergyStrip(vals) {
    for (const k of ['store', 'elec', 'light', 'heat']) {
      if (ebFills[k]) {
        const pct = Math.max(0, Math.min(1, vals[k])) * 100;
        ebFills[k].style.width = pct.toFixed(1) + '%';
      }
    }
  }

  function drawEnergyBars() {
    const vals = getEnergyVals();
    updateEnergyStrip(vals);
    if (L.narrow) return;

    let sx, sy;
    if (S.charging) {
      sx = L.charger.x + L.charger.w / 2 + 16;
      sy = L.charger.y - 26;
    } else {
      const p = toWorld(-52, 46);
      sx = Math.max(16, p.x - 16);
      sy = Math.min(L.deskY - 76, p.y - 12);
    }

    drawBarGroup(sx, sy, [{ label: '儲存', col: C.store, val: vals.store }]);
    // The room shows only what the bulb produces; stored energy is shown next to the battery.
    drawBarGroup(L.splitX + 12, 12, [
      { label: '光', col: C.light, val: vals.light },
      { label: '熱', col: C.heat, val: vals.heat }
    ]);
  }

  function drawBarGroup(x, y, items) {
    const colW = 31;
    const padX = 7, padY = 6;
    const barH = 44, barW = 12;
    const w = items.length * colW + padX * 2;
    const h = barH + 26 + padY * 2;

    g.save();
    rrect(x, y, w, h, 10);
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.fill();
    g.strokeStyle = 'rgba(31,85,92,0.22)';
    g.lineWidth = 1.2;
    g.stroke();

    items.forEach((it, idx) => {
      const cx = x + padX + idx * colW + colW / 2;
      const by = y + padY + 2;
      rrect(cx - barW / 2, by, barW, barH, 6);
      g.fillStyle = '#e5eef0';
      g.fill();

      const v = Math.max(0, Math.min(1, it.val));
      if (v > 0.01) {
        const fh = Math.max(5, barH * v);
        rrect(cx - barW / 2, by + barH - fh, barW, fh, 6);
        g.fillStyle = it.col;
        g.fill();
      }

      g.fillStyle = C.ink;
      g.font = `700 14px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'top';
      g.fillText(it.label, cx, by + barH + 5);
    });
    g.restore();
  }

  function drawLabels() {
    const pBat = toWorld(-25, 16);
    const pSw = toWorld(2, -48);
    const pBulb = toWorld(88, 12);

    if (!L.narrow) {
      drawPillTag('電池', pBat.x + 12, pBat.y + 44, pBat.x, pBat.y);
      drawPillTag('開關', pSw.x, Math.max(20, pSw.y - 32), pSw.x, pSw.y);
      drawPillTag('燈泡', pBulb.x - 4, pBulb.y + 52, pBulb.x, pBulb.y);
    } else {
      const pBatTop = toWorld(-52, -14);
      const pSwRight = toWorld(14, -48);
      drawPillTag('電池', L.fx - 72 * L.fScale, 17, pBatTop.x, pBatTop.y);
      drawPillTag('開關', L.fx + 48 * L.fScale, 17, pSwRight.x, pSwRight.y);
      drawPillTag('燈泡', Math.min(W - 34, pBulb.x - 2), L.splitY - 21, pBulb.x, pBulb.y);
    }
  }

  function drawFastForwardIndicator() {
    if (!S.fastForward) return;
    const x = L.narrow ? W - 26 : L.splitX - 30;
    const y = 26;
    g.save();
    g.fillStyle = 'rgba(31,85,92,0.9)';
    g.beginPath();
    g.arc(x, y, 16, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#fff';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(x, y, 10, 0, Math.PI * 2);
    g.stroke();
    const a = time * 12;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * 7, y + Math.sin(a) * 7);
    g.stroke();
    g.restore();
  }

  function drawEffects() {
    for (const p of S.sparks) {
      g.save();
      g.globalAlpha = Math.max(0, p.life / p.max);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    for (const t of S.toasts) {
      const p = 1 - t.life / t.max;
      const alpha = p < 0.15 ? p / 0.15 : p > 0.75 ? (1 - p) / 0.25 : 1;
      const lift = p * 18;
      g.save();
      g.globalAlpha = Math.max(0, alpha);
      g.font = `800 15px ${FONT}`;
      const tw = g.measureText(t.text).width;
      const pw = tw + 18, ph = 28;
      const bx = Math.max(8, Math.min(W - pw - 8, t.x - pw / 2));
      const by = Math.max(8, Math.min(H - ph - 8, t.y - lift - ph / 2));
      rrect(bx, by, pw, ph, 14);
      g.fillStyle = t.bg;
      g.fill();
      g.strokeStyle = t.color;
      g.lineWidth = 1.6;
      g.stroke();
      g.fillStyle = t.color;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(t.text, bx + pw / 2, by + ph / 2 + 0.5);
      g.restore();
    }
  }

  function render() {
    g.clearRect(0, 0, W, H);
    drawWorkbench();
    drawRoom(L.room, false);
    drawLightBeamAndLitRoom();
    drawFlashlight();
    drawDeskItems();
    drawEnergyBars();
    drawLabels();
    drawFastForwardIndicator();
    drawEffects();
  }

  function tick(dtMs) {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    time += dt;

    if (S.demoQueue.length > 0) {
      S.demoWait += dt;
      if (S.demoWait >= S.demoQueue[0].wait) {
        const item = S.demoQueue.shift();
        S.demoWait = 0;
        item.fn();
      }
    }

    if (S.switchSpringBack > 0) {
      S.switchSpringBack -= dt;
      if (S.switchSpringBack <= 0) {
        S.switchOn = false;
        S.switchSpringBack = -1;
        syncUI();
      }
    }

    if (S.step2Timer > 0) {
      S.step2Timer -= dt;
      if (S.step2Timer <= 0) {
        S.step2Timer = -1;
        if (S.step === 2 && S.switchOn && S.batteries === 2) {
          S.phase = 'result';
          S.doneSteps.add(2);
          sndChime();
          syncUI();
        }
      }
    }

    const swTarget = S.switchOn ? 1 : 0;
    S.switchAnim += (swTarget - S.switchAnim) * Math.min(1, dt * 16);
    S.springBounce = Math.max(0, S.springBounce - dt * 4);

    for (const b of S.deskBats) {
      if (b.flip > 0) b.flip = Math.max(0, b.flip - dt * 2.8);
    }

    for (let i = S.flyingBats.length - 1; i >= 0; i--) {
      S.flyingBats[i].t += dt;
      if (S.flyingBats[i].t >= S.flyingBats[i].dur) S.flyingBats.splice(i, 1);
    }

    if (S.charging) {
      S.chargeDotOffset = (S.chargeDotOffset + dt * 0.7) % 1;
      if (S.charge < 1) {
        S.charge = Math.min(1, S.charge + dt / 2.8);
        if (S.charge >= 1 && S.chargerReturnTimer < 0) {
          S.chargerReturnTimer = 0.45;
          sndChime();
          addToast('充飽了！', L.charger.x, L.charger.y - 36, '#167852', '#e6f6ee', 1.4);
        }
      } else if (S.chargerReturnTimer > 0) {
        S.chargerReturnTimer -= dt;
        if (S.chargerReturnTimer <= 0) {
          S.chargerReturnTimer = -1;
          S.charging = false;
          S.batteries = 2;
          S.switchOn = true;
          S.sub3 = 'done';
          S.phase = 'result';
          S.doneSteps.add(3);
          S.marks.add('充電後：又亮了');
          S.springBounce = 1;
          sndSnap();
          syncUI();
        }
      }
    }

    const activeLit = !S.charging && S.switchOn && S.batteries === 2 && S.charge > 0;
    if (activeLit) {
      const rate = S.fastForward ? (1 / 6) : (1 / 180);
      S.charge = Math.max(0, S.charge - rate * dt);
      if (S.charge <= 0) {
        S.charge = 0;
        S.fastForward = false;
        sndDimOut();
        const p = toWorld(76, -54);
        addToast('電池的能量用完了！', p.x, p.y, '#a33a1f', '#fff2ee', 2.2);
        S.marks.add('電用完：熄滅');
        if (S.step === 3) {
          S.sub3 = 'depleted';
          S.phase = 'act';
          syncUI();
        }
      }
    }

    const targetBr = calcBrightness(S.charge, S.switchOn && !S.charging, S.batteries);
    S.brightness = targetBr;

    const filTarget = targetBr > 0 ? 1 : 0;
    S.filament += (filTarget - S.filament) * Math.min(1, dt * (filTarget ? 4.2 : 6.5));
    if (Math.abs(filTarget - S.filament) < 0.005) S.filament = filTarget;

    const heatTarget = targetBr > 0 ? 0.36 * targetBr : 0;
    S.heat += (heatTarget - S.heat) * Math.min(1, dt * 0.45);

    const isLitNow = S.brightness * S.filament > 0.25;
    if (isLitNow && !S.wasLit) {
      S.catEarBurst = 1;
    }
    S.wasLit = isLitNow;
    if (S.catEarBurst > 0) {
      S.catEarBurst = Math.max(0, S.catEarBurst - dt * 1.35);
    }

    if (activeLit) {
      const spd = 0.28 + 0.35 * S.brightness;
      S.elecOffset = (S.elecOffset + dt * spd) % 1;
      S.catEar = (S.catEar + dt * 0.65) % 1;
    }

    if (!reducedMotion) {
      for (const d of S.dust) {
        d.u = (d.u + d.sp * dt) % 1;
      }
    }

    for (let i = S.sparks.length - 1; i >= 0; i--) {
      const p = S.sparks[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) S.sparks.splice(i, 1);
    }
    for (let i = S.toasts.length - 1; i >= 0; i--) {
      S.toasts[i].life -= dt;
      if (S.toasts[i].life <= 0) S.toasts.splice(i, 1);
    }

    render();
  }

  function getCanvasPt(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function hitSwitch(pt) {
    const lp = toLocal(pt.x, pt.y);
    return lp.x >= -34 && lp.x <= 38 && lp.y >= -70 && lp.y <= -22;
  }

  function hitBattery(pt) {
    for (let i = S.deskBats.length - 1; i >= 0; i--) {
      const b = S.deskBats[i];
      if (b.placed) continue;
      if (Math.abs(pt.x - b.x) <= 44 && Math.abs(pt.y - b.y) <= 28) return b;
    }
    return null;
  }

  function inFlashlightDropZone(pt) {
    const lp = toLocal(pt.x, pt.y);
    return lp.x >= -135 && lp.x <= 135 && lp.y >= -72 && lp.y <= 72;
  }

  canvas.addEventListener('pointerdown', e => {
    const pt = getCanvasPt(e);
    canvas.focus({ preventScroll: true });
    if (S.phase === 'guess') return; // answer the guess first, like the other labs

    const bat = hitBattery(pt);
    if (bat) {
      canvas.setPointerCapture(e.pointerId);
      S.dragging = { type: 'bat', bat, pid: e.pointerId, ox: pt.x - bat.x, oy: pt.y - bat.y, sx: pt.x, sy: pt.y };
      return;
    }
    if (hitSwitch(pt)) {
      canvas.setPointerCapture(e.pointerId);
      S.dragging = { type: 'sw', pid: e.pointerId, sx: pt.x, sy: pt.y, moved: false };
      return;
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', e => {
    const pt = getCanvasPt(e);
    if (!S.dragging) {
      const over = hitBattery(pt) || hitSwitch(pt);
      canvas.style.cursor = over ? 'grab' : 'default';
      return;
    }
    if (S.dragging.type === 'bat') {
      canvas.style.cursor = 'grabbing';
      S.dragging.bat.x = pt.x - S.dragging.ox;
      S.dragging.bat.y = pt.y - S.dragging.oy;
    } else if (S.dragging.type === 'sw') {
      const lp0 = toLocal(S.dragging.sx, S.dragging.sy);
      const lp1 = toLocal(pt.x, pt.y);
      if (Math.abs(lp1.x - lp0.x) > 12) {
        S.dragging.moved = true;
        const wantOn = lp1.x > lp0.x;
        if (wantOn !== S.switchOn) toggleSwitch(wantOn);
        S.dragging.sx = pt.x;
        S.dragging.sy = pt.y;
      }
    }
  }, { signal: ctx.signal });

  function endDrag(e) {
    if (!S.dragging || S.dragging.pid !== e.pointerId) return;
    const d = S.dragging;
    S.dragging = null;
    canvas.style.cursor = 'default';
    if (canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    const pt = getCanvasPt(e);
    if (d.type === 'bat') {
      const dist = Math.hypot(pt.x - d.sx, pt.y - d.sy);
      if (inFlashlightDropZone(pt) || dist < 12) {
        insertBattery(d.bat, true);
      } else {
        placeDeskBatCoords();
      }
    } else if (d.type === 'sw' && !d.moved) {
      toggleSwitch();
    }
  }

  canvas.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  stepBtns.forEach(b => b.addEventListener('click', () => setStep(Number(b.dataset.step)), { signal: ctx.signal }));
  prevBtn.addEventListener('click', () => setStep(S.step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(S.step + 1), { signal: ctx.signal });
  demoBtn.addEventListener('click', () => runDemo(), { signal: ctx.signal });
  retryBtn.addEventListener('click', () => retryStep(), { signal: ctx.signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
    }
    syncUI();
  }, { signal: ctx.signal });

  window.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const code = e.code;
    // No hands-on shortcuts until the reader has answered the guess.
    if (S.phase === 'guess') return;
    if (code === 'KeyB') {
      e.preventDefault();
      if (S.batteries < 2) insertBattery(null, true);
    } else if (code === 'Space') {
      if (tag === 'BUTTON') return;
      e.preventDefault();
      toggleSwitch();
    } else if (code === 'KeyF') {
      e.preventDefault();
      startFastForward();
    } else if (code === 'KeyC') {
      e.preventDefault();
      startCharging();
    }
  }, { signal: ctx.signal });

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const cw = Math.max(280, Math.floor(rect.width || 680));
    const ratio = cw < 560 ? 0.95 : 1.9;
    const ch = Math.max(240, Math.min(520, Math.round(cw / ratio)));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = cw;
    H = ch;
    canvas.style.height = ch + 'px';
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeLayout();
    render();
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(lab);
  ctx.signal.addEventListener('abort', () => ro.disconnect());

  resetDeskBats();
  resize();

  if (ctx.shot === 'poster') {
    S.step = 2;
    S.phase = 'result';
    S.batteries = 2;
    S.switchOn = true;
    S.switchAnim = 1;
    S.charge = 0.82;
    S.filament = 1;
    S.brightness = calcBrightness(S.charge, true, 2);
    S.heat = 0.31;
    S.elecOffset = 0.24;
    S.catEar = 0.25;
    S.wasLit = true;
    S.deskBats.forEach(b => { b.placed = true; b.reversed = false; });
    syncUI();
    render();
  } else {
    setStep(1);
    render();
  }

  ctx.onTick(tick);

  function reset() {
    S.doneSteps.clear();
    S.marks.clear();
    setStep(1);
  }

  function destroy() {
    ro.disconnect();
  }

  (window.__labs ||= {})['flashlight'] = {
    setStep,
    setParam(key, value) {
      if (key === 'batteries') {
        S.batteries = Math.max(0, Math.min(2, Number(value) || 0));
        S.deskBats.forEach((b, i) => { b.placed = i < S.batteries; b.reversed = i === 1 && !b.placed; });
        placeDeskBatCoords();
      } else if (key === 'switchOn') {
        S.switchOn = !!value;
        S.switchAnim = S.switchOn ? 1 : 0;
      } else if (key === 'charge') {
        S.charge = Math.max(0, Math.min(1, Number(value)));
        if (S.charge <= 0 && S.step === 3) S.sub3 = 'depleted';
      } else if (key === 'fastForward') {
        S.fastForward = !!value;
        if (S.fastForward && S.step === 3) S.sub3 = 'fast';
      } else if (key === 'charging') {
        if (value) startCharging(); else S.charging = false;
      } else if (key === 'phase') {
        S.phase = String(value);
      }
      S.brightness = calcBrightness(S.charge, S.switchOn && !S.charging, S.batteries);
      if (S.brightness > 0) S.filament = 1;
      syncUI();
      render();
    },
    run: runDemo,
    state() {
      return {
        step: S.step,
        phase: S.phase,
        batteries: S.batteries,
        switchOn: S.switchOn,
        charge: Math.round(S.charge * 1000) / 1000,
        brightness: Math.round(S.brightness * 1000) / 1000
      };
    }
  };

  return { reset, destroy };
}
