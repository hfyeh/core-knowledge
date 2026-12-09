export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--motion:#2f7fc1;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden;line-height:1.5}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:6px;margin-bottom:10px}.lab-steps{display:flex;flex:1;gap:6px;min-width:0}.lab-step-btn{flex:1 1 0;min-width:0;min-height:44px;padding:6px 8px;border:1px solid var(--border);border-radius:10px;background:var(--card);color:var(--muted);font:inherit;font-size:14px;font-weight:700;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:background .15s,border-color .15s,color .15s}.lab-step-btn .short-lbl{display:none}.lab-step-btn[aria-current=\"step\"]{background:var(--primary);border-color:var(--primary);color:#fff}.lab-step-btn:focus-visible,.lab-btn:focus-visible,.lab-opt:focus-visible,.lab-mute:focus-visible,.lab-canvas:focus-visible{outline:3px solid var(--accent);outline-offset:2px}.lab-mute{flex:0 0 44px;width:44px;height:44px;border:1.5px solid var(--border);border-radius:10px;background:var(--card);font-size:20px;cursor:pointer;display:grid;place-items:center}.lab-stage-wrap{position:relative;width:100%;background:var(--card);border:1px solid var(--border);border-radius:12px;overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;cursor:grab}.lab-canvas:active{cursor:grabbing}.lab-panel{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:10px}.lab-panel-main{display:flex;flex-direction:column;gap:10px}.lab-msg{font-size:16px;font-weight:700;margin:0}.lab-sub{font-size:15px;color:var(--muted);margin:4px 0 0}.lab-book{margin:6px 0 0;padding:8px 10px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:6px;font-size:14px;color:var(--text)}.lab-badge{display:inline-block;padding:2px 10px;border-radius:999px;font-size:14px;font-weight:700;margin-bottom:4px}.lab-badge.ok{background:#dff4ea;color:#176944}.lab-badge.try{background:#fdece6;color:#9c3b1c}.lab-opts{display:flex;flex-wrap:wrap;gap:8px}.lab-opt{flex:1 1 110px;min-height:46px;padding:8px 12px;border:1.5px solid var(--border);border-radius:10px;background:#fff;color:var(--text);font:inherit;font-size:15px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}.lab-opt:hover{border-color:var(--primary);background:var(--primary-soft)}.lab-lower{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:stretch}.lab-lower .lab-panel{min-width:0;justify-content:center}.lab-controls{display:flex;flex-direction:column;justify-content:space-between;gap:8px;min-width:200px}.lab-actions{display:flex;flex-direction:column;gap:8px}.lab-actions:empty{display:none}.lab-btn{min-height:44px;padding:8px 14px;border-radius:10px;border:1px solid var(--border);background:#fff;color:var(--text);font:inherit;font-size:15px;font-weight:700;cursor:pointer}.lab-btn.op{background:var(--primary-soft);border:1.5px solid var(--primary);color:var(--primary)}.lab-btn.nav-prev{color:var(--primary)}.lab-btn.nav-next{background:var(--primary);border-color:var(--primary);color:#fff}.lab-btn:disabled{opacity:0.45;cursor:not-allowed}.lab-nav{display:flex;gap:8px;margin-top:auto}.lab-nav .lab-btn{flex:1 1 0;min-width:0}.lab-kbd{font-size:13px;color:var(--muted);margin:0}@media (max-width:559px){.lab-top{gap:4px}.lab-steps{gap:4px}.lab-step-btn{padding:6px 4px;font-size:14px}.lab-step-btn .full-lbl{display:none}.lab-step-btn .short-lbl{display:inline}.lab-lower{grid-template-columns:1fr}.lab-controls{min-width:0}.lab-actions{flex-direction:row;flex-wrap:wrap}.lab-actions .lab-btn{flex:1 1 120px}}@media (min-width:560px){.lab-panel-main.row{flex-direction:row;align-items:center;justify-content:space-between;gap:14px}.lab-panel-text{flex:1 1 auto}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"lab-steps\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"lab-step-btn\" data-step=\"1\" aria-current=\"step\"><span class=\"full-lbl\">① 用手推</span><span class=\"short-lbl\">① 手推</span></button><button type=\"button\" class=\"lab-step-btn\" data-step=\"2\"><span class=\"full-lbl\">② 鐵鎚輕輕靠著</span><span class=\"short-lbl\">② 靠著</span></button><button type=\"button\" class=\"lab-step-btn\" data-step=\"3\"><span class=\"full-lbl\">③ 揮下去：慢 vs 快</span><span class=\"short-lbl\">③ 揮下去</span></button></div><button type=\"button\" class=\"lab-mute\" aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"lab-stage-wrap\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"鐵鎚與鐵釘互動實驗場景\"></canvas></div><div class=\"lab-lower\"><div class=\"lab-panel\" aria-live=\"polite\"></div><div class=\"lab-controls\"><div class=\"lab-actions\" data-actions></div><div class=\"lab-nav\"><button type=\"button\" class=\"lab-btn nav-prev\" data-nav=\"prev\">← 上一步</button><button type=\"button\" class=\"lab-btn nav-next\" data-nav=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const signal = ctx.signal;
  const wrap = root.querySelector('.lab-stage-wrap');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const panel = root.querySelector('.lab-panel');
  const lower = root.querySelector('.lab-lower');
  const actionsEl = root.querySelector('[data-actions]');
  const stepBtns = [...root.querySelectorAll('.lab-step-btn')];
  const muteBtn = root.querySelector('.lab-mute');
  const prevBtn = root.querySelector('[data-nav="prev"]');
  const nextBtn = root.querySelector('[data-nav="next"]');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NAIL_LEN_MM = 50;
  const INIT_DEPTH_MM = 8;
  const ARM_M = 0.55;
  const MASS_KG = 0.6;
  const MAX_V = 8;
  const MAX_ANGLE = 0.86;
  const REBOUND_GRACE_MS = 600;

  let W = 640, H = 400, dpr = 1;
  let simTime = 0;

  const S = {
    step: 1,
    phase: 'guess',
    guess1: null,
    guess3: null,
    nailDepthMm: INIT_DEPTH_MM,
    lastSpeed: 0,
    hits: 0,
    marks: [],
    angle: 0.34,
    omega: 0,
    dragging: false,
    pointerId: null,
    samples: [],
    lastHitTime: -9999,
    rebounding: false,
    coasting: false,
    restNotice: 0,
    restHold: 0,
    handX: 0,
    handY: 0,
    handInit: false,
    handPushing: false,
    handHold: 0,
    energyBar: 0,
    targetEnergyBar: 0,
    energyAnim: null,
    ghostBar: 0,
    ghostT: 0,
    shake: 0,
    flash: 0,
    particles: [],
    popups: [],
    energyDots: [],
    demo: null,
    replay: null,
    lastSwing: null,
    spaceHeld: false,
    spaceHoldMs: 0,
    poster: ctx.shot === 'poster'
  };

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

  function currentShownDepth() {
    if (S.energyAnim) {
      const ea = S.energyAnim;
      if (ea.phase === 'hold') return ea.depthBefore;
      const p = clamp(ea.t / 1.0, 0, 1);
      return ea.depthBefore + (ea.depthAfter - ea.depthBefore) * p;
    }
    if (S.replay) return S.replay.depth;
    return S.step === 3 ? S.nailDepthMm : INIT_DEPTH_MM;
  }

  function layout() {
    const narrow = W < 560;
    const benchY = H * 0.94;
    const woodTopY = H * 0.68;
    const woodW = narrow ? W * 0.64 : W * 0.55;
    const nailX = narrow ? W * 0.43 : W * 0.42;
    const woodX = nailX - woodW * 0.42;
    const nailLenPx = H * 0.38;
    const pxPerMm = nailLenPx / NAIL_LEN_MM;
    const shownDepth = currentShownDepth();
    const exposedPx = Math.max(0, (NAIL_LEN_MM - shownDepth) * pxPerMm);
    const nailHeadY = woodTopY - exposedPx;
    const initHeadY = woodTopY - (NAIL_LEN_MM - INIT_DEPTH_MM) * pxPerMm;
    const handleLen = Math.min(W * (narrow ? 0.39 : 0.35), H * 0.43);
    const headHalf = clamp(H * 0.06, 16, 26);
    const pivotX = nailX + handleLen;
    const pivotY = nailHeadY - headHalf;
    return { narrow, benchY, woodTopY, woodX, woodW, nailX, nailLenPx, pxPerMm, shownDepth, nailHeadY, initHeadY, handleLen, headHalf, pivotX, pivotY };
  }

  function resize() {
    const cw = Math.max(280, Math.round(wrap.clientWidth || 640));
    const ratio = cw >= 560 ? 1.6 : 1.1;
    const ch = clamp(Math.round(cw / ratio), 240, 520);
    W = cw; H = ch;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.height = H + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!S.handInit) resetHandPos();
  }

  function resetHandPos() {
    const L = layout();
    S.handX = L.nailX + Math.min(W * 0.24, 130);
    S.handY = Math.max(66, L.nailHeadY - 46);
    S.handInit = true;
  }

  const ro = new ResizeObserver(resize);
  ro.observe(wrap);
  resize();

  function updateMuteUI() {
    const on = ctx.audio ? ctx.audio.enabled : false;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-pressed', String(!on));
  }
  updateMuteUI();

  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteUI();
    }
  }, { signal });

  function wakeAudio() {
    const ac = ctx.audio && ctx.audio.context;
    if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
  }

  function playStrike(v) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    const t = ac.currentTime;
    const vol = clamp((v - 0.6) / 7.4, 0.14, 1);

    const o1 = ac.createOscillator();
    const g1 = ac.createGain();
    o1.type = 'triangle';
    o1.frequency.setValueAtTime(2100 + v * 140, t);
    o1.frequency.exponentialRampToValueAtTime(1400, t + 0.08);
    g1.gain.setValueAtTime(0.28 * vol, t);
    g1.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    o1.connect(g1).connect(ac.destination);
    o1.start(t); o1.stop(t + 0.1);

    const o2 = ac.createOscillator();
    const g2 = ac.createGain();
    o2.type = 'sine';
    o2.frequency.setValueAtTime(3400 + v * 120, t);
    o2.frequency.exponentialRampToValueAtTime(1900, t + 0.06);
    g2.gain.setValueAtTime(0.16 * vol, t);
    g2.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    o2.connect(g2).connect(ac.destination);
    o2.start(t); o2.stop(t + 0.07);

    const ow = ac.createOscillator();
    const gw = ac.createGain();
    ow.type = 'sine';
    ow.frequency.setValueAtTime(155 + v * 6, t);
    ow.frequency.exponentialRampToValueAtTime(58, t + 0.12);
    gw.gain.setValueAtTime(0.42 * vol, t);
    gw.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
    ow.connect(gw).connect(ac.destination);
    ow.start(t); ow.stop(t + 0.14);

    const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.045), ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const ns = ac.createBufferSource();
    ns.buffer = buf;
    const flt = ac.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.value = 1100;
    const gn = ac.createGain();
    gn.gain.setValueAtTime(0.22 * vol, t);
    gn.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
    ns.connect(flt).connect(gn).connect(ac.destination);
    ns.start(t);
  }

  function playSoftTouch() {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    const t = ac.currentTime;
    const o = ac.createOscillator();
    const gn = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(130, t);
    o.frequency.exponentialRampToValueAtTime(75, t + 0.07);
    gn.gain.setValueAtTime(0.09, t);
    gn.gain.exponentialRampToValueAtTime(0.001, t + 0.075);
    o.connect(gn).connect(ac.destination);
    o.start(t); o.stop(t + 0.08);
  }

  function spawnImpactFX(v, L) {
    const strength = clamp(v / MAX_V, 0.2, 1);
    if (!reducedMotion) {
      S.shake = 2.5 + strength * 8.5;
      S.flash = 0.25 + strength * 0.45;
    }
    const sparkCount = reducedMotion ? 3 : Math.round(5 + strength * 14);
    for (let i = 0; i < sparkCount; i++) {
      const a = -Math.PI * (0.1 + Math.random() * 0.8);
      const sp = 70 + Math.random() * (140 + strength * 180);
      S.particles.push({
        x: L.nailX + (Math.random() - 0.5) * 14,
        y: L.nailHeadY,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 0,
        max: 0.28 + Math.random() * 0.25,
        kind: 'spark',
        sz: 2 + Math.random() * 2.5
      });
    }
    const chipCount = reducedMotion ? 2 : Math.round(4 + strength * 10);
    for (let i = 0; i < chipCount; i++) {
      const a = -Math.PI * (0.15 + Math.random() * 0.7);
      const sp = 45 + Math.random() * (90 + strength * 110);
      S.particles.push({
        x: L.nailX + (Math.random() - 0.5) * 18,
        y: L.woodTopY + 2,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 20,
        life: 0,
        max: 0.45 + Math.random() * 0.35,
        kind: 'chip',
        sz: 3 + Math.random() * 3.5,
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 12
      });
    }
    S.popups.push({
      x: L.nailX - 18,
      y: Math.max(58, L.nailHeadY - 26),
      text: '磅！',
      size: Math.round(22 + strength * 24),
      life: 0,
      max: 0.85
    });
    const dotCount = Math.round(5 + strength * 7);
    for (let i = 0; i < dotCount; i++) {
      S.energyDots.push({
        t: -i * 0.055,
        dur: 0.48,
        x0: L.nailX + 8,
        y0: L.nailHeadY - 14,
        x1: L.nailX,
        y1: Math.min(L.woodTopY + 18, L.nailHeadY + 46)
      });
    }
  }

  function executeImpact(rawV, startAngle, isReplay) {
    const v = clamp(rawV, 0, MAX_V);
    const L = layout();
    if (!isReplay && simTime - S.lastHitTime < REBOUND_GRACE_MS) {
      return;
    }
    if (v < 0.9) {
      if (!isReplay) {
        S.restNotice = 1.4;
        playSoftTouch();
      }
      S.omega = 0;
      S.angle = 0;
      S.energyBar = 0;
      S.targetEnergyBar = 0;
      S.energyAnim = null;
      return;
    }
    const ke = 0.5 * MASS_KG * v * v;
    const deltaMm = Math.max(0, ke - 0.3) / 1500 * 1000;
    const depthBefore = isReplay && S.replay ? S.replay.depthBefore : S.nailDepthMm;
    const depthAfter = isReplay && S.replay ? S.replay.depthAfter : clamp(depthBefore + deltaMm, INIT_DEPTH_MM, NAIL_LEN_MM);

    if (!isReplay) {
      S.lastHitTime = simTime;
      S.lastSpeed = Number(v.toFixed(2));
      S.hits += 1;
      S.nailDepthMm = depthAfter;
      S.marks.push({
        depthMm: depthAfter,
        fast: v >= 4.5,
        v
      });
      S.lastSwing = { startAngle: Math.max(startAngle || 0.55, 0.32), v, depthBefore, depthAfter };
      if (S.phase !== 'result') {
        S.phase = 'result';
        renderPanel();
      } else {
        renderPanel();
      }
    }
    const peakBar = clamp((v * v) / (MAX_V * MAX_V), 0.1, 1);
    // The hammer's energy goes into the nail at once; the ghost keeps showing the peak for a moment.
    S.ghostBar = Math.max(S.ghostBar, peakBar);
    S.ghostT = 0;
    S.energyBar = 0;
    S.targetEnergyBar = 0;
    S.energyAnim = null;
    S.angle = 0.01;
    S.omega = clamp(v * 0.45, 0.7, 2.8);
    S.rebounding = true;
    S.coasting = false;
    spawnImpactFX(v, L);
    playStrike(v);
  }

  function renderPanel() {
    stepBtns.forEach(b => {
      b.setAttribute('aria-current', Number(b.dataset.step) === S.step ? 'step' : 'false');
    });
    prevBtn.disabled = S.step === 1;
    nextBtn.disabled = S.step === 3;

    let html = '';
    if (S.step === 1) {
      if (S.phase === 'guess') {
        html = `
          <div class="lab-panel-main">
            <div><p class="lab-msg">先猜猜看：用手用力推釘子頭，釘子會進去嗎？</p></div>
            <div class="lab-opts">
              <button type="button" class="lab-opt" data-guess="many">⬇️ 會進去很多</button>
              <button type="button" class="lab-opt" data-guess="little">↘️ 一點點</button>
              <button type="button" class="lab-opt" data-guess="none">✋ 推不動</button>
            </div>
          </div>`;
      } else if (S.phase === 'act') {
        html = `
          <div class="lab-panel-main row">
            <div class="lab-panel-text">
              <p class="lab-msg">動手試試看：把手掌拖到釘子頭上，按住往下推！</p>
              <p class="lab-sub">也可以按「示範」看看結果。</p>
            </div>
            <div class="lab-actions">
              <button type="button" class="lab-btn op" data-act="demo">示範</button>
            </div>
          </div>`;
      } else {
        const right = S.guess1 === 'none';
        html = `
          <div class="lab-panel-main row">
            <div class="lab-panel-text">
              ${S.guess1 ? `<span class="lab-badge ${right ? 'ok' : 'try'}">${right ? '猜對了！' : '跟猜的不太一樣喔！'}</span>` : ''}
              <p class="lab-msg">用手推，釘子動也不動！</p>
              <p class="lab-book">課本說：「想像一下用雙手把釘子推進一塊木頭裡。那幾乎是不可能做到的事。」</p>
            </div>
            <div class="lab-actions">
              <button type="button" class="lab-btn" data-act="retry">再試一次</button>
            </div>
          </div>`;
      }
    } else if (S.step === 2) {
      if (S.phase === 'act') {
        html = `
          <div class="lab-panel-main row">
            <div class="lab-panel-text">
              <p class="lab-msg">把鐵鎚慢慢放到釘子頭上，輕輕往下壓。</p>
              <p class="lab-sub">看看只靠著不動的鐵鎚，能不能推釘子。</p>
            </div>
            <div class="lab-actions">
              <button type="button" class="lab-btn op" data-act="demo">示範</button>
            </div>
          </div>`;
      } else {
        html = `
          <div class="lab-panel-main row">
            <div class="lab-panel-text">
              <p class="lab-msg">鐵鎚只是靠著、沒有在動，釘子還是不動。</p>
              <p class="lab-book">課本說：「把鐵鎚輕輕靠在釘子頭上……你依然無法讓釘子移動進木頭中。」</p>
            </div>
            <div class="lab-actions">
              <button type="button" class="lab-btn" data-act="retry">再試一次</button>
            </div>
          </div>`;
      }
    } else {
      const done = S.nailDepthMm >= NAIL_LEN_MM - 0.1;
      if (S.phase === 'guess') {
        html = `
          <div class="lab-panel-main">
            <div><p class="lab-msg">先猜猜看：鐵鎚揮得比較快，釘子會？</p></div>
            <div class="lab-opts">
              <button type="button" class="lab-opt" data-guess="more">🔨 進去比較多</button>
              <button type="button" class="lab-opt" data-guess="less">🤏 進去比較少</button>
              <button type="button" class="lab-opt" data-guess="same">⚖️ 一樣多</button>
            </div>
          </div>`;
      } else if (S.phase === 'act') {
        html = `
          <div class="lab-panel-main row">
            <div class="lab-panel-text">
              <p class="lab-msg">抓住鐵鎚往上拉起，再往下揮！</p>
              <p class="lab-sub">試試慢慢揮和用力揮，比比看記號的差別。</p>
              <p class="lab-kbd">鍵盤：按住空白鍵舉起、放開揮下；按 1 慢慢揮、按 2 用力揮。</p>
            </div>
            <div class="lab-actions">
              <button type="button" class="lab-btn op" data-act="demo">示範</button>
            </div>
          </div>`;
      } else {
        const right = S.guess3 === 'more';
        html = `
          <div class="lab-panel-main row">
            <div class="lab-panel-text">
              ${S.guess3 ? `<span class="lab-badge ${right ? 'ok' : 'try'}">${right ? '猜對了！' : '看看畫面上的記號喔！'}</span>` : ''}
              <p class="lab-msg">${done ? '釘好了！' : ''}揮得愈快，釘子進得愈深，「磅」也愈大聲！</p>
              <p class="lab-book">課本說：「移動中的鐵鎚具有運動的能量，可以把釘子打進木頭裡。」</p>
            </div>
            <div class="lab-actions">
              <button type="button" class="lab-btn op" data-act="demo">示範</button>
              ${S.lastSwing ? `<button type="button" class="lab-btn" data-act="replay">慢動作再看一次</button>` : ''}
              ${done ? `<button type="button" class="lab-btn" data-act="new-nail">換一根釘子</button>` : `<button type="button" class="lab-btn" data-act="retry">再試一次</button>`}
            </div>
          </div>`;
      }
    }
    panel.innerHTML = html;
    // Move the step's buttons out of the message card into the control area.
    const acts = panel.querySelector('.lab-actions');
    actionsEl.replaceChildren(...(acts ? [...acts.children] : []));
    if (acts) acts.remove();
  }

  function clearTransient() {
    S.dragging = false;
    S.pointerId = null;
    S.samples = [];
    S.demo = null;
    S.replay = null;
    S.coasting = false;
    S.rebounding = false;
    S.omega = 0;
    S.energyBar = 0;
    S.targetEnergyBar = 0;
    S.energyAnim = null;
    S.ghostBar = 0;
    S.ghostT = 0;
    S.restNotice = 0;
    S.restHold = 0;
    S.handPushing = false;
    S.handHold = 0;
    S.spaceHeld = false;
    S.spaceHoldMs = 0;
  }

  function setStep(n) {
    const target = clamp(Math.round(n), 1, 3);
    clearTransient();
    S.step = target;
    if (target === 1) {
      S.phase = S.guess1 ? 'act' : 'guess';
      resetHandPos();
    } else if (target === 2) {
      S.phase = 'act';
      S.angle = 0.34;
    } else {
      S.phase = S.hits > 0 ? 'result' : (S.guess3 ? 'act' : 'guess');
      S.angle = 0.36;
    }
    renderPanel();
  }

  function newNail() {
    clearTransient();
    S.nailDepthMm = INIT_DEPTH_MM;
    S.marks = [];
    S.hits = 0;
    S.lastSpeed = 0;
    S.lastSwing = null;
    S.angle = 0.36;
    S.phase = 'act';
    renderPanel();
  }

  function startDemo() {
    wakeAudio();
    clearTransient();
    S.ghostBar = 0;
    if (S.step === 1) {
      S.phase = 'act';
      resetHandPos();
      const L = layout();
      S.demo = { type: 'hand', t: 0, sx: S.handX, sy: S.handY, tx: L.nailX, ty: L.nailHeadY - 12 };
    } else if (S.step === 2) {
      S.phase = 'act';
      S.angle = 0.38;
      S.demo = { type: 'rest', t: 0 };
    } else {
      S.phase = S.hits > 0 ? 'result' : 'act';
      if (S.nailDepthMm >= NAIL_LEN_MM - 4) {
        S.nailDepthMm = INIT_DEPTH_MM;
        S.marks = [];
      }
      S.demo = { type: 'swingPair', stage: 0, t: 0, speeds: [3, 7], angles: [0.46, 0.80] };
    }
    renderPanel();
  }

  function startSingleSwing(v) {
    wakeAudio();
    clearTransient();
    if (S.step !== 3) return;
    if (S.phase === 'guess') S.phase = 'act';
    if (S.nailDepthMm >= NAIL_LEN_MM - 0.1) newNail();
    const peak = clamp(0.32 + (v / MAX_V) * 0.50, 0.36, MAX_ANGLE);
    S.demo = { type: 'singleSwing', stage: 0, t: 0, v: clamp(v, 1.5, MAX_V), peak };
    renderPanel();
  }

  function startReplay() {
    if (!S.lastSwing) return;
    wakeAudio();
    clearTransient();
    S.ghostBar = 0;
    const ls = S.lastSwing;
    S.replay = {
      t: 0,
      stage: 0,
      startAngle: ls.startAngle,
      v: ls.v,
      depthBefore: ls.depthBefore,
      depthAfter: ls.depthAfter,
      depth: ls.depthBefore,
      hitDone: false
    };
    S.angle = ls.startAngle;
  }

  lower.addEventListener('click', (e) => {
    const opt = e.target.closest('[data-guess]');
    if (opt) {
      wakeAudio();
      if (S.step === 1) S.guess1 = opt.dataset.guess;
      if (S.step === 3) S.guess3 = opt.dataset.guess;
      S.phase = 'act';
      renderPanel();
      return;
    }
    const act = e.target.closest('[data-act]');
    if (!act) return;
    const type = act.dataset.act;
    if (type === 'demo') startDemo();
    else if (type === 'replay') startReplay();
    else if (type === 'new-nail') newNail();
    else if (type === 'retry') {
      clearTransient();
      if (S.step === 1) { S.phase = 'act'; resetHandPos(); }
      else if (S.step === 2) { S.phase = 'act'; S.angle = 0.34; }
      else { newNail(); }
      renderPanel();
    }
  }, { signal });

  stepBtns.forEach(b => b.addEventListener('click', () => setStep(Number(b.dataset.step)), { signal }));
  prevBtn.addEventListener('click', () => setStep(S.step - 1), { signal });
  nextBtn.addEventListener('click', () => setStep(S.step + 1), { signal });

  function getCanvasPt(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function angleFromPt(pt, L) {
    const dx = pt.x - L.pivotX;
    const dy = pt.y - L.pivotY;
    const a = Math.atan2(-dy, -dx);
    return clamp(a, 0, MAX_ANGLE);
  }

  canvas.addEventListener('pointerdown', (e) => {
    wakeAudio();
    if (S.poster || S.demo || S.replay) return;
    if (S.phase === 'guess') return;
    if (S.step === 3 && S.nailDepthMm >= NAIL_LEN_MM - 0.1) return;
    const pt = getCanvasPt(e);
    const L = layout();

    if (S.step === 1) {
      S.dragging = true;
      S.pointerId = e.pointerId;
      canvas.setPointerCapture(e.pointerId);
      S.handX = clamp(pt.x, 36, W - 36);
      S.handY = clamp(pt.y, 56, L.woodTopY - 12);
      return;
    }

    S.dragging = true;
    S.ghostBar = 0;
    S.pointerId = e.pointerId;
    S.rebounding = false;
    S.coasting = false;
    S.energyAnim = null;
    S.targetEnergyBar = 0;
    canvas.setPointerCapture(e.pointerId);
    const a = angleFromPt(pt, L);
    if (S.step === 2) {
      S.angle = Math.max(0, Math.min(S.angle + 0.25, a));
    } else {
      S.angle = a;
    }
    S.samples = [{ t: simTime, a: S.angle }];
  }, { signal });

  canvas.addEventListener('pointermove', (e) => {
    if (!S.dragging || e.pointerId !== S.pointerId) return;
    const pt = getCanvasPt(e);
    const L = layout();

    if (S.step === 1) {
      S.handX = clamp(pt.x, 36, W - 36);
      S.handY = clamp(pt.y, 56, L.nailHeadY - 8);
      const near = Math.hypot(S.handX - L.nailX, S.handY - (L.nailHeadY - 12)) < 48;
      S.handPushing = near && pt.y >= L.nailHeadY - 28;
      return;
    }

    const prevA = S.angle;
    const targetA = angleFromPt(pt, L);

    if (S.step === 2) {
      const stepLim = 0.035;
      S.angle = clamp(prevA + clamp(targetA - prevA, -stepLim, stepLim), 0, MAX_ANGLE);
      if (S.angle <= 0.015 && prevA > 0.015) playSoftTouch();
      return;
    }

    S.angle = targetA;
    S.samples.push({ t: simTime, a: S.angle });
    while (S.samples.length > 2 && simTime - S.samples[0].t > 75) S.samples.shift();

    const old = S.samples[0];
    const dtSec = Math.max(0.016, (simTime - old.t) / 1000);
    const omega = (old.a - S.angle) / dtSec;
    S.omega = omega;
    if (omega > 0.25) {
      const vNow = clamp(omega * ARM_M, 0, MAX_V);
      S.targetEnergyBar = clamp((vNow * vNow) / (MAX_V * MAX_V), 0, 1);
    } else if (omega < -0.15) {
      S.targetEnergyBar = 0;
    }

    if (S.angle <= 0.008 && prevA > 0.008) {
      const v = clamp(omega * ARM_M, 0, MAX_V);
      const peakA = Math.max(old.a, prevA, 0.35);
      S.dragging = false;
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
      executeImpact(v, peakA, false);
    }
  }, { signal });

  function endDrag(e) {
    if (!S.dragging || (e && e.pointerId !== S.pointerId)) return;
    S.dragging = false;
    S.handPushing = false;
    try { if (e) canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    if (S.step === 3 && S.angle > 0.01 && S.omega > 1.2) {
      S.coasting = true;
    }
  }
  canvas.addEventListener('pointerup', endDrag, { signal });
  canvas.addEventListener('pointercancel', endDrag, { signal });

  canvas.addEventListener('keydown', (e) => {
    if (S.poster) return;
    if (S.step === 3) {
      if (e.code === 'Space') {
        e.preventDefault();
        if (S.phase === 'guess') { S.phase = 'act'; renderPanel(); }
        if (!S.spaceHeld && !S.demo && !S.replay && S.nailDepthMm < NAIL_LEN_MM - 0.1) {
          wakeAudio();
          S.spaceHeld = true;
          S.spaceHoldMs = 0;
          S.rebounding = false;
          S.coasting = false;
          S.energyAnim = null;
          S.targetEnergyBar = 0;
        }
      } else if (e.key === '1') {
        e.preventDefault();
        startSingleSwing(3);
      } else if (e.key === '2') {
        e.preventDefault();
        startSingleSwing(7);
      }
    } else if (e.code === 'Space' || e.key === 'Enter') {
      e.preventDefault();
      if (S.phase === 'act') startDemo();
    }
  }, { signal });

  canvas.addEventListener('keyup', (e) => {
    if (e.code === 'Space' && S.spaceHeld) {
      e.preventDefault();
      S.spaceHeld = false;
      const frac = clamp(S.spaceHoldMs / 900, 0.15, 1);
      const v = 2.2 + frac * (MAX_V - 2.2);
      S.omega = v / ARM_M;
      S.coasting = true;
    }
  }, { signal });

  function stepDemo(dt) {
    const d = S.demo;
    if (!d) return;
    const dtSec = dt / 1000;
    d.t += dtSec;

    if (d.type === 'hand') {
      if (d.t < 0.55) {
        const p = d.t / 0.55;
        const e = p * p * (3 - 2 * p);
        S.handX = d.sx + (d.tx - d.sx) * e;
        S.handY = d.sy + (d.ty - d.sy) * e;
      } else if (d.t < 1.45) {
        S.handX = d.tx;
        S.handY = d.ty;
        S.handPushing = true;
      } else {
        S.handPushing = false;
        S.demo = null;
        S.phase = 'result';
        renderPanel();
      }
    } else if (d.type === 'rest') {
      if (d.t < 0.75) {
        S.angle = 0.38 * (1 - d.t / 0.75);
      } else if (d.t < 1.55) {
        if (S.angle > 0) playSoftTouch();
        S.angle = 0;
        S.restHold = d.t - 0.75;
      } else {
        S.demo = null;
        S.restHold = 0;
        S.phase = 'result';
        renderPanel();
      }
    } else if (d.type === 'swingPair' || d.type === 'singleSwing') {
      const isPair = d.type === 'swingPair';
      const idx = isPair ? (d.stage >= 3 ? 1 : 0) : 0;
      const sub = isPair ? d.stage % 3 : d.stage;
      const targetV = isPair ? d.speeds[idx] : d.v;
      const peakA = isPair ? d.angles[idx] : d.peak;

      if (sub === 0) {
        S.angle += (peakA - S.angle) * Math.min(1, dtSec * 7);
        if (!S.energyAnim) S.targetEnergyBar = 0;
        if (d.t >= 0.45) {
          S.angle = peakA;
          S.energyAnim = null;
          S.energyBar = 0;
          S.targetEnergyBar = 0;
          S.ghostBar = 0;
          d.stage += 1;
          d.t = 0;
        }
      } else if (sub === 1) {
        const omega = targetV / ARM_M;
        S.angle -= omega * dtSec;
        S.omega = omega;
        const prog = clamp(1 - S.angle / peakA, 0, 1);
        const peakBar = clamp((targetV * targetV) / (MAX_V * MAX_V), 0, 1);
        S.targetEnergyBar = peakBar * (0.25 + 0.75 * prog);
        if (S.angle <= 0) {
          S.angle = 0;
          executeImpact(targetV, peakA, false);
          d.stage += 1;
          d.t = 0;
        }
      } else {
        const ready = isPair && idx === 0 ? (!S.energyAnim && d.t >= 2.25) : (d.t >= 0.85);
        if (ready) {
          if (isPair && idx === 0 && S.nailDepthMm < NAIL_LEN_MM - 0.1) {
            d.stage = 3;
            d.t = 0;
          } else {
            S.demo = null;
          }
        }
      }
    }
  }

  function stepReplay(dt) {
    const rp = S.replay;
    if (!rp) return;
    const slowDt = (dt / 1000) * 0.25;
    rp.t += slowDt;
    const omega = rp.v / ARM_M;

    if (rp.stage === 0) {
      S.angle -= omega * slowDt;
      S.omega = omega;
      const prog = clamp(1 - S.angle / rp.startAngle, 0, 1);
      const peakBar = clamp((rp.v * rp.v) / (MAX_V * MAX_V), 0, 1);
      S.targetEnergyBar = peakBar * (0.25 + 0.75 * prog);
      if (S.angle <= 0) {
        S.angle = 0;
        rp.stage = 1;
        rp.t = 0;
        executeImpact(rp.v, rp.startAngle, true);
      }
    } else if (rp.stage === 1) {
      rp.depth = currentShownDepth();
      if (!S.energyAnim && rp.t >= 2.2) {
        S.replay = null;
      }
    }
  }

  function tick(dt) {
    const dtMs = clamp(dt || 16.67, 4, 40);
    const dtSec = dtMs / 1000;
    simTime += dtMs;

    if (S.poster) {
      draw();
      return;
    }

    if (S.spaceHeld && S.step === 3) {
      S.spaceHoldMs = Math.min(1000, S.spaceHoldMs + dtMs);
      S.angle = clamp(0.2 + (S.spaceHoldMs / 900) * (MAX_ANGLE - 0.2), 0.2, MAX_ANGLE);
    }

    if (S.demo) stepDemo(dtMs);
    else if (S.replay) stepReplay(dtMs);
    else {
      if (S.step === 1 && S.handPushing) {
        S.handHold += dtSec;
        if (S.handHold >= 0.72 && S.phase === 'act') {
          S.phase = 'result';
          S.handPushing = false;
          S.dragging = false;
          renderPanel();
        }
      } else if (S.step === 1) {
        S.handHold = Math.max(0, S.handHold - dtSec * 2);
      }

      if (S.step === 2 && S.dragging && S.angle <= 0.015) {
        S.restHold += dtSec;
        if (S.restHold >= 0.55 && S.phase === 'act') {
          S.phase = 'result';
          S.dragging = false;
          renderPanel();
        }
      } else if (S.step === 2 && !S.demo) {
        S.restHold = Math.max(0, S.restHold - dtSec * 2);
      }

      if (S.step === 3 && S.coasting) {
        const prevA = S.angle;
        S.angle -= S.omega * dtSec;
        const vNow = clamp(S.omega * ARM_M, 0, MAX_V);
        S.targetEnergyBar = clamp((vNow * vNow) / (MAX_V * MAX_V), 0, 1);
        if (S.angle <= 0) {
          S.angle = 0;
          S.coasting = false;
          executeImpact(vNow, Math.max(prevA, 0.45), false);
        }
      }
    }

    if (S.rebounding) {
      const scale = S.replay ? 0.25 : 1;
      S.angle += S.omega * dtSec * scale;
      S.omega -= 12 * dtSec * scale;
      if (S.angle <= 0.02 && S.omega < 0) {
        S.angle = 0.02;
        S.omega = 0;
        S.rebounding = false;
      }
    }

    const fxScale = S.replay ? 0.25 : 1;
    if (S.energyAnim) {
      const ea = S.energyAnim;
      ea.t += dtSec * fxScale;
      if (ea.phase === 'hold') {
        S.energyBar = ea.peakBar;
        if (ea.t >= 1.2) {
          ea.phase = 'transfer';
          ea.t -= 1.2;
        }
      }
      if (S.energyAnim && S.energyAnim.phase === 'transfer') {
        const p = clamp(ea.t / 1.0, 0, 1);
        S.energyBar = ea.peakBar * (1 - p);
        if (p >= 1) {
          S.energyBar = 0;
          S.targetEnergyBar = 0;
          S.energyAnim = null;
        }
      }
    } else if (S.dragging || S.coasting || S.demo || S.replay) {
      const rate = 14 * fxScale;
      S.energyBar += (S.targetEnergyBar - S.energyBar) * Math.min(1, dtSec * rate);
    } else {
      S.energyBar = Math.max(0, S.energyBar - dtSec * 2.5);
      S.targetEnergyBar = S.energyBar;
    }

    // Peak marker (same idea as the bowling lab): a pale bar keeps the highest value of this swing.
    if (S.energyBar > S.ghostBar) S.ghostBar = S.energyBar;

    if (S.restNotice > 0) S.restNotice = Math.max(0, S.restNotice - dtSec);
    if (S.shake > 0) S.shake = Math.max(0, S.shake - dtSec * 28);
    if (S.flash > 0) S.flash = Math.max(0, S.flash - dtSec * 3.5);

    for (let i = S.particles.length - 1; i >= 0; i--) {
      const p = S.particles[i];
      p.life += dtSec * fxScale;
      p.x += p.vx * dtSec * fxScale;
      p.y += p.vy * dtSec * fxScale;
      p.vy += (p.kind === 'chip' ? 420 : 220) * dtSec * fxScale;
      if (p.rot !== undefined) p.rot += p.vr * dtSec * fxScale;
      if (p.life >= p.max) S.particles.splice(i, 1);
    }
    for (let i = S.popups.length - 1; i >= 0; i--) {
      const pop = S.popups[i];
      pop.life += dtSec * fxScale;
      if (pop.life >= pop.max) S.popups.splice(i, 1);
    }
    for (let i = S.energyDots.length - 1; i >= 0; i--) {
      const d = S.energyDots[i];
      d.t += dtSec * fxScale;
      if (d.t >= d.dur) S.energyDots.splice(i, 1);
    }

    draw();
  }

  function rrect(x, y, w, h, r) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  }

  function drawBackground(L) {
    const bg = g.createLinearGradient(0, 0, 0, L.benchY);
    bg.addColorStop(0, '#f7f5ef');
    bg.addColorStop(1, '#ebe6db');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    const benchGrad = g.createLinearGradient(0, L.benchY, 0, H);
    benchGrad.addColorStop(0, '#c69e74');
    benchGrad.addColorStop(0.25, '#b2875b');
    benchGrad.addColorStop(1, '#8c643e');
    g.fillStyle = benchGrad;
    g.fillRect(0, L.benchY, W, H - L.benchY);
    g.fillStyle = 'rgba(255,255,255,0.22)';
    g.fillRect(0, L.benchY, W, 3);
  }

  function drawWood(L) {
    const x = L.woodX, y = L.woodTopY, w = L.woodW, h = L.benchY - L.woodTopY;
    const endW = Math.min(46, w * 0.18);

    g.fillStyle = 'rgba(48,30,14,0.22)';
    g.beginPath();
    g.ellipse(x + w * 0.52, L.benchY + 2, w * 0.54, 7, 0, 0, Math.PI * 2);
    g.fill();

    const wg = g.createLinearGradient(x, y, x, y + h);
    wg.addColorStop(0, '#dfb57d');
    wg.addColorStop(0.18, '#cfa066');
    wg.addColorStop(1, '#b17e45');
    g.fillStyle = wg;
    rrect(x, y, w, h, [6, 6, 3, 3]);
    g.fill();

    g.save();
    rrect(x, y, w - endW, h, [6, 0, 0, 3]);
    g.clip();
    g.strokeStyle = 'rgba(122,78,34,0.26)';
    g.lineWidth = 1.5;
    for (let i = 0; i < 9; i++) {
      const gy = y + 10 + (h - 14) * (i / 8);
      g.beginPath();
      g.moveTo(x, gy);
      g.bezierCurveTo(x + w * 0.3, gy - 4 + (i % 2) * 8, x + w * 0.6, gy + 5 - (i % 3) * 4, x + w - endW, gy);
      g.stroke();
    }
    g.restore();

    const eg = g.createLinearGradient(x + w - endW, y, x + w, y + h);
    eg.addColorStop(0, '#c69358');
    eg.addColorStop(1, '#9d6c38');
    g.fillStyle = eg;
    rrect(x + w - endW, y, endW, h, [0, 6, 3, 0]);
    g.fill();

    g.save();
    rrect(x + w - endW, y, endW, h, [0, 6, 3, 0]);
    g.clip();
    g.strokeStyle = 'rgba(95,58,24,0.34)';
    g.lineWidth = 1.2;
    const cx = x + w - endW * 0.45, cy = y + h * 0.56;
    for (let r = 6; r < endW * 1.4; r += 6.5) {
      g.beginPath();
      g.ellipse(cx, cy, r * 0.65, r, 0, 0, Math.PI * 2);
      g.stroke();
    }
    g.restore();

    g.fillStyle = 'rgba(255,244,218,0.32)';
    g.fillRect(x + 3, y + 1, w - 6, 4);
    g.strokeStyle = '#8b5e30';
    g.lineWidth = 1.5;
    rrect(x, y, w, h, [6, 6, 3, 3]);
    g.stroke();
  }

  function drawNailAndMarks(L) {
    const nx = L.nailX;
    const hy = L.nailHeadY;
    const wy = L.woodTopY;

    g.fillStyle = 'rgba(55,34,16,0.35)';
    g.beginPath();
    g.ellipse(nx + 4, wy + 2, 11, 3.2, 0, 0, Math.PI * 2);
    g.fill();

    const shaftW = clamp(W * 0.017, 7, 10);
    const exposed = Math.max(0, wy - hy);
    if (exposed > 1) {
      const sg = g.createLinearGradient(nx - shaftW / 2, 0, nx + shaftW / 2, 0);
      sg.addColorStop(0, '#6c7a82');
      sg.addColorStop(0.32, '#eef5f8');
      sg.addColorStop(0.58, '#b9c6cd');
      sg.addColorStop(1, '#58656d');
      g.fillStyle = sg;
      g.fillRect(nx - shaftW / 2, hy + 5, shaftW, exposed - 4);
      g.strokeStyle = '#4c5960';
      g.lineWidth = 1;
      g.strokeRect(nx - shaftW / 2, hy + 5, shaftW, exposed - 4);
    }

    const headW = shaftW * 2.55;
    const headH = 7;
    const hg = g.createLinearGradient(nx - headW / 2, hy, nx + headW / 2, hy + headH);
    hg.addColorStop(0, '#96a5ad');
    hg.addColorStop(0.35, '#f7fbff');
    hg.addColorStop(0.75, '#9eaab2');
    hg.addColorStop(1, '#546168');
    g.fillStyle = hg;
    rrect(nx - headW / 2, hy, headW, headH, 3);
    g.fill();
    g.strokeStyle = '#47545b';
    g.lineWidth = 1.2;
    g.stroke();

    const trackX = nx - headW * 0.85 - 12;
    const topTrackY = Math.max(52, L.initHeadY - 6);
    const botTrackY = wy;

    g.save();
    g.strokeStyle = 'rgba(94,115,118,0.45)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(trackX, topTrackY);
    g.lineTo(trackX, botTrackY);
    g.stroke();

    const items = [{
      y: L.initHeadY,
      label: '一開始',
      color: '#5e7376',
      tri: false
    }];
    if (S.step === 3) {
      for (const m of S.marks) {
        items.push({
          y: L.woodTopY - (NAIL_LEN_MM - m.depthMm) * L.pxPerMm,
          label: m.fast ? '快' : '慢',
          color: m.fast ? '#e05328' : '#1d6fb8',
          tri: true
        });
      }
    }

    const fontSize = L.narrow ? 16 : 20;
    g.font = `700 ${fontSize}px system-ui, "Noto Sans TC", sans-serif`;
    const minGapY = fontSize + 6;
    const placed = [];

    for (const it of items) {
      const tw = g.measureText(it.label).width;
      let rightX = trackX - 18;
      let leftX = rightX - tw;
      let guard = 0;
      while (guard < 8 && placed.some(p => Math.abs(it.y - p.y) < minGapY && !(rightX + 6 < p.leftX || leftX - 6 > p.rightX))) {
        rightX -= (L.narrow ? 28 : 36);
        leftX = rightX - tw;
        guard++;
      }
      placed.push({ y: it.y, leftX, rightX });

      if (it.tri) {
        g.fillStyle = it.color;
        g.beginPath();
        g.moveTo(trackX + 2, it.y);
        g.lineTo(trackX - 14, it.y - 10);
        g.lineTo(trackX - 14, it.y + 10);
        g.closePath();
        g.fill();
      } else {
        g.strokeStyle = it.color;
        g.lineWidth = 2.4;
        g.beginPath();
        g.moveTo(trackX - 12, it.y);
        g.lineTo(trackX + 3, it.y);
        g.stroke();
      }

      g.fillStyle = it.color;
      g.textAlign = 'right';
      g.textBaseline = 'middle';
      g.fillText(it.label, rightX, it.y);
    }
    g.restore();
  }

  function drawHammer(L) {
    const px = L.pivotX, py = L.pivotY;
    const len = L.handleLen;
    const hh = L.headHalf;

    if (S.step === 3 && S.omega > 1.8 && !S.rebounding) {
      const alpha = clamp((S.omega - 1.5) / 10, 0.12, 0.55);
      const arcSpan = clamp(S.omega * 0.032, 0.12, 0.42);
      g.save();
      g.strokeStyle = `rgba(47,127,193,${alpha})`;
      g.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        g.lineWidth = 3 - i * 0.7;
        g.beginPath();
        g.arc(px, py, len - 8 + i * 11, Math.PI + S.angle + 0.05, Math.PI + S.angle + arcSpan + i * 0.04);
        g.stroke();
      }
      g.restore();
    }

    g.save();
    g.translate(px, py);
    g.rotate(S.angle);

    const handleH = 14;
    const hg = g.createLinearGradient(0, -handleH / 2, 0, handleH / 2);
    hg.addColorStop(0, '#e3be8e');
    hg.addColorStop(0.45, '#c9965c');
    hg.addColorStop(1, '#8f6032');
    g.fillStyle = hg;
    rrect(-len - 4, -handleH / 2, len + 26, handleH, 6);
    g.fill();
    g.strokeStyle = '#6f4822';
    g.lineWidth = 1.4;
    g.stroke();

    const headW = 24;
    const headX = -len - headW / 2;
    const sg = g.createLinearGradient(headX, -hh, headX + headW, hh);
    sg.addColorStop(0, '#505c64');
    sg.addColorStop(0.35, '#dce5ea');
    sg.addColorStop(0.65, '#86959e');
    sg.addColorStop(1, '#3e484f');
    g.fillStyle = sg;

    g.beginPath();
    g.moveTo(headX + 3, -hh * 0.35);
    g.quadraticCurveTo(headX + 2, -hh * 1.12, headX + headW + 14, -hh * 1.18);
    g.quadraticCurveTo(headX + headW + 2, -hh * 0.72, headX + headW - 2, -hh * 0.25);
    g.closePath();
    g.fill();
    g.strokeStyle = '#333c42';
    g.lineWidth = 1.3;
    g.stroke();

    rrect(headX, -hh * 0.48, headW, hh * 1.28, 4);
    g.fill();
    g.stroke();

    const neckW = 16;
    rrect(-len - neckW / 2, hh * 0.72, neckW, hh * 0.28, 2);
    g.fill();
    g.stroke();

    g.fillStyle = '#edf4f8';
    rrect(-len - 11, hh - 4, 22, 4.5, 2);
    g.fill();
    g.strokeStyle = '#3c464d';
    g.lineWidth = 1.1;
    g.stroke();

    const wobble = (S.step === 2 && S.restHold > 0 && !reducedMotion) ? Math.sin(simTime * 0.06) * 1.5 : 0;
    g.translate(4, wobble);
    g.fillStyle = '#f6c7a1';
    g.strokeStyle = '#b47c55';
    g.lineWidth = 1.4;
    rrect(-14, -12, 34, 24, 10);
    g.fill();
    g.stroke();
    for (let i = 0; i < 3; i++) {
      rrect(-11 + i * 8, 5, 7, 10, 3);
      g.fill();
      g.stroke();
    }
    rrect(-12, -13, 14, 8, 4);
    g.fill();
    g.stroke();
    g.restore();

    if ((S.step === 2 || S.step === 3) && S.phase === 'act' && !S.dragging && !S.demo && !S.replay && S.hits === 0) {
      const bob = reducedMotion ? 0 : Math.sin(simTime * 0.005) * 4;
      const hx = px - len * Math.cos(S.angle);
      const hy = py - len * Math.sin(S.angle) - 34 + bob;
      g.save();
      g.fillStyle = 'rgba(31,85,92,0.9)';
      const txt = S.step === 2 ? '拖著鐵鎚慢慢靠上釘子' : '抓住鐵鎚往上拉再往下揮';
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      const tw = g.measureText(txt).width + 20;
      const bx = clamp(hx - tw / 2, 10, W - tw - 10);
      const by = clamp(hy - 16, 76, H - 40);
      rrect(bx, by, tw, 28, 14);
      g.fill();
      g.fillStyle = '#fff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(txt, bx + tw / 2, by + 14);
      g.restore();
    }
  }

  function drawHandStep1(L) {
    const jitterX = (S.handPushing && !reducedMotion) ? Math.sin(simTime * 0.09) * 3.2 : 0;
    const jitterY = (S.handPushing && !reducedMotion) ? Math.cos(simTime * 0.11) * 1.8 : 0;
    const x = S.handX + jitterX;
    const y = S.handY + jitterY;

    if (S.phase === 'act' && !S.dragging && !S.demo) {
      g.save();
      g.strokeStyle = 'rgba(31,85,92,0.45)';
      g.setLineDash([5, 5]);
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x - 16, y + 6);
      g.quadraticCurveTo((x + L.nailX) / 2, Math.min(y, L.nailHeadY) - 24, L.nailX, L.nailHeadY - 14);
      g.stroke();
      g.setLineDash([]);
      g.restore();
    }

    g.save();
    g.translate(x, y);
    g.fillStyle = '#f6c7a1';
    g.strokeStyle = '#b47c55';
    g.lineWidth = 1.6;
    rrect(-22, -26, 44, 30, 12);
    g.fill();
    g.stroke();
    for (let i = 0; i < 4; i++) {
      rrect(-20 + i * 10.5, -36 - (i === 1 || i === 2 ? 4 : 0), 9.5, 18, 4.5);
      g.fill();
      g.stroke();
    }
    rrect(16, -16, 13, 9, 4);
    g.fill();
    g.stroke();

    if (S.handPushing) {
      g.strokeStyle = '#e0603a';
      g.lineWidth = 2.2;
      for (const dir of [-1, 1]) {
        g.beginPath();
        g.moveTo(dir * 30, -18);
        g.lineTo(dir * 38, -24);
        g.moveTo(dir * 32, -8);
        g.lineTo(dir * 40, -10);
        g.stroke();
      }
    }
    g.restore();
  }

  function drawEnergyBar(L) {
    if (S.step !== 3) return;
    const bx = 12, by = 12;
    const barW = Math.round(W * 0.34);
    const barH = 22;
    const boxW = barW + 16;
    const boxH = barH + 38;

    g.save();
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.strokeStyle = '#c4d8dc';
    g.lineWidth = 1.4;
    rrect(bx, by, boxW, boxH, 10);
    g.fill();
    g.stroke();

    g.fillStyle = '#2f7fc1';
    g.font = `700 ${L.narrow ? 18 : 19}px system-ui, "Noto Sans TC", sans-serif`;
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText('⚡ 鐵鎚運動的能量', bx + 8, by + 15);

    const trackX = bx + 8;
    const trackY = by + 30;
    g.fillStyle = '#e6eff5';
    rrect(trackX, trackY, barW, barH, 11);
    g.fill();

    const ghostW = clamp(S.ghostBar, 0, 1) * barW;
    if (ghostW > 1) {
      g.fillStyle = '#b8d9f5';
      rrect(trackX, trackY, ghostW, barH, 11);
      g.fill();
    }
    const fillW = clamp(S.energyBar, 0, 1) * barW;
    if (fillW > 1) {
      const eg = g.createLinearGradient(trackX, 0, trackX + barW, 0);
      eg.addColorStop(0, '#2f7fc1');
      eg.addColorStop(1, '#6cc0ff');
      g.fillStyle = eg;
      rrect(trackX, trackY, fillW, barH, 11);
      g.fill();
    }
    g.strokeStyle = '#2f7fc1';
    g.lineWidth = 1.4;
    rrect(trackX, trackY, barW, barH, 11);
    g.stroke();

    if (S.energyAnim && S.energyAnim.phase === 'hold') {
      const msgX = bx + boxW + (L.narrow ? 8 : 14);
      const msgY = by + boxH * 0.5;
      g.font = `900 ${L.narrow ? 22 : 28}px system-ui, "Noto Sans TC", sans-serif`;
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.lineWidth = 5;
      g.strokeStyle = '#ffffff';
      g.strokeText('打到釘子！', msgX, msgY);
      g.fillStyle = '#e05328';
      g.fillText('打到釘子！', msgX, msgY);
    }
    g.restore();
  }

  function drawFX(L) {
    if (S.flash > 0.01) {
      g.fillStyle = `rgba(255,248,210,${S.flash * 0.4})`;
      g.beginPath();
      g.arc(L.nailX, L.nailHeadY, 44, 0, Math.PI * 2);
      g.fill();
    }

    for (const p of S.particles) {
      const a = 1 - p.life / p.max;
      g.save();
      g.globalAlpha = a;
      if (p.kind === 'spark') {
        g.fillStyle = '#ffd147';
        g.beginPath();
        g.arc(p.x, p.y, p.sz, 0, Math.PI * 2);
        g.fill();
      } else {
        g.translate(p.x, p.y);
        g.rotate(p.rot);
        g.fillStyle = '#cfa066';
        g.fillRect(-p.sz / 2, -p.sz / 2, p.sz, p.sz * 0.65);
      }
      g.restore();
    }

    for (const d of S.energyDots) {
      if (d.t < 0) continue;
      const p = clamp(d.t / d.dur, 0, 1);
      const x = d.x0 + (d.x1 - d.x0) * p + Math.sin(p * Math.PI) * 14;
      const y = d.y0 + (d.y1 - d.y0) * p;
      g.save();
      g.fillStyle = '#2f7fc1';
      g.globalAlpha = 1 - p * 0.5;
      g.beginPath();
      g.arc(x, y, 5.2, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#dff2ff';
      g.beginPath();
      g.arc(x - 1, y - 1, 2.2, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    for (const pop of S.popups) {
      const p = pop.life / pop.max;
      const scale = p < 0.2 ? 0.6 + p * 2.4 : 1.08 - (p - 0.2) * 0.15;
      g.save();
      g.globalAlpha = p < 0.7 ? 1 : 1 - (p - 0.7) / 0.3;
      g.translate(pop.x, pop.y - p * 14);
      g.scale(scale, scale);
      g.font = `900 ${pop.size}px system-ui, "Noto Sans TC", sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 5;
      g.strokeStyle = '#ffffff';
      g.strokeText(pop.text, 0, 0);
      g.fillStyle = '#e0603a';
      g.fillText(pop.text, 0, 0);
      g.restore();
    }

    if (S.restNotice > 0) {
      g.save();
      g.globalAlpha = Math.min(1, S.restNotice * 1.5);
      g.fillStyle = '#1f555c';
      rrect(L.nailX - 58, Math.max(54, L.nailHeadY - 46), 116, 30, 15);
      g.fill();
      g.fillStyle = '#fff';
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('靠著推不動', L.nailX, Math.max(54, L.nailHeadY - 46) + 15);
      g.restore();
    }

    if (S.replay) {
      g.save();
      g.fillStyle = 'rgba(31,85,92,0.88)';
      rrect(W - 122, 12, 110, 28, 14);
      g.fill();
      g.fillStyle = '#fff';
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('慢動作重播', W - 67, 26);
      g.restore();
    }

    if (S.step === 3 && S.nailDepthMm >= NAIL_LEN_MM - 0.1 && !S.replay && !S.energyAnim) {
      g.save();
      g.fillStyle = '#1f555c';
      rrect(L.nailX - 48, L.woodTopY - 48, 96, 32, 16);
      g.fill();
      g.fillStyle = '#fff';
      g.font = '700 16px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('釘好了！', L.nailX, L.woodTopY - 32);
      g.restore();
    }
  }

  function draw() {
    const L = layout();
    g.save();
    if (S.shake > 0.1) {
      g.translate((Math.random() - 0.5) * S.shake, (Math.random() - 0.5) * S.shake);
    }
    drawBackground(L);
    drawWood(L);
    drawNailAndMarks(L);
    if (S.step === 1) drawHandStep1(L);
    else drawHammer(L);
    drawEnergyBar(L);
    drawFX(L);
    g.restore();
  }

  function setupPoster() {
    S.step = 3;
    S.phase = 'result';
    S.guess3 = 'more';
    S.nailDepthMm = 24;
    S.lastSpeed = 7;
    S.hits = 2;
    S.marks = [{ depthMm: 9.6, fast: false, v: 3 }, { depthMm: 24, fast: true, v: 7 }];
    S.angle = 0.02;
    S.energyBar = 0.72;
    S.targetEnergyBar = 0.72;
    const L = layout();
    spawnImpactFX(7, L);
    S.popups[0].life = 0.16;
    S.energyDots.forEach((d, i) => { d.t = 0.06 + i * 0.04; });
    S.particles.forEach(p => { p.x += p.vx * 0.08; p.y += p.vy * 0.08; p.life = 0.08; });
    renderPanel();
    draw();
  }

  function reset() {
    clearTransient();
    S.step = 1;
    S.phase = 'guess';
    S.guess1 = null;
    S.guess3 = null;
    S.nailDepthMm = INIT_DEPTH_MM;
    S.lastSpeed = 0;
    S.hits = 0;
    S.marks = [];
    S.lastSwing = null;
    S.angle = 0.34;
    S.particles = [];
    S.popups = [];
    S.energyDots = [];
    resetHandPos();
    renderPanel();
  }

  function destroy() {
    ro.disconnect();
    clearTransient();
  }

  function state() {
    return {
      step: S.step,
      phase: S.phase,
      nailDepthMm: Number(S.nailDepthMm.toFixed(2)),
      lastSpeed: S.lastSpeed,
      hits: S.hits
    };
  }

  (window.__labs ||= {})['hammer'] = {
    setStep,
    setParam(key, value) {
      if (key === 'nailDepthMm') S.nailDepthMm = clamp(Number(value), INIT_DEPTH_MM, NAIL_LEN_MM);
      else if (key === 'phase') { S.phase = String(value); renderPanel(); }
      else if (key === 'speed' && S.step === 3) startSingleSwing(Number(value));
    },
    run: startDemo,
    state
  };

  if (S.poster) setupPoster();
  else renderPanel();

  ctx.onTick(tick);
  return { reset, destroy };
}
