export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--motion:#2f7fc1;--font:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:12px;background:var(--bg);color:var(--text);font-family:var(--font);font-size:16px;line-height:1.5;border-radius:14px;border:1px solid var(--border);overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}.ck-ui-tabs{display:flex;gap:6px;flex-wrap:wrap;flex:1 1 auto}.ck-ui-tab{min-height:44px;padding:0 12px;white-space:nowrap}.ck-ui-icon{min-width:44px;min-height:44px;flex:0 0 auto}.lab-stage{width:100%;border-radius:14px;overflow:hidden;border:1px solid var(--border);background:#fdf6e9;margin-bottom:12px}.lab-canvas{display:block;width:100%;height:auto;touch-action:none;outline:none}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--motion)}.lab-panel{display:grid;grid-template-columns:1fr;gap:12px}@media (min-width:560px){.lab-panel{grid-template-columns:1.35fr 1fr;align-items:stretch}}.lab-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px}.lab-q{margin:0;font-size:17px;font-weight:700;color:var(--text)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{min-height:44px;padding:6px 14px;flex:1 1 auto;min-width:100px}.lab-feedback{margin:0;font-size:16px;color:var(--text);background:var(--primary-soft);border-radius:10px;padding:10px 12px}.lab-book{margin:0;font-size:15px;color:var(--muted);border-left:4px solid var(--accent);padding-left:10px}.lab-ctrl{justify-content:space-between}.lab-ops{display:flex;flex-direction:column;gap:8px}.ck-ui-op,.ck-ui-sec{width:100%;min-height:44px;padding:8px 12px}.ck-ui-nav{display:flex;gap:8px;margin-top:auto;padding-top:4px}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-height:44px;padding:8px 10px}.is-hidden{display:none !important}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\">① 積木與石頭</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\">② 迴紋針</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\">③ 多試幾次</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"開關聲音\">🔊</button></div><div class=\"lab-stage\" data-stage><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"透明玻璃水箱實驗區，空白鍵可放進水裡或輕碰水面，R 鍵可再試一次\"></canvas></div><div class=\"lab-panel\"><div class=\"lab-card\" data-msg><p class=\"lab-q\" data-q></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-feedback is-hidden\" data-fb></p><p class=\"lab-book is-hidden\" data-book></p></div><div class=\"lab-card lab-ctrl\"><div class=\"lab-ops\"><button type=\"button\" class=\"ck-ui-op is-hidden\" data-op-main></button><button type=\"button\" class=\"ck-ui-op is-hidden\" data-op-sub></button><button type=\"button\" class=\"ck-ui-sec is-hidden\" data-retry>再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const signal = ctx.signal;
  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const qEl = root.querySelector('[data-q]');
  const choicesEl = root.querySelector('[data-choices]');
  const fbEl = root.querySelector('[data-fb]');
  const bookEl = root.querySelector('[data-book]');
  const opMain = root.querySelector('[data-op-main]');
  const opSub = root.querySelector('[data-op-sub]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEPS = {
    1: {
      q: '木頭積木和小石頭放進水裡，哪一個會浮起來？',
      choices: [
        { id: 'wood', label: '木頭積木', correct: true },
        { id: 'stone', label: '小石頭', correct: false },
        { id: 'both', label: '都會浮', correct: false }
      ],
      book: '課本說：「把物體放進水裡看看會發生什麼事，這就是調查！」',
      resultOk: '猜對了！木頭積木浮在水面上，小石頭沉到水底了！',
      resultNo: '再看清楚一點：木頭積木浮在水面上，小石頭沉到水底了！',
      mainLabel: '放進水裡',
      demoLabel: '示範'
    },
    2: {
      q: '把迴紋針輕輕平放在水面上，一開始會怎樣？',
      choices: [
        { id: 'stay', label: '停在水面上', correct: true },
        { id: 'sink', label: '馬上沉下去', correct: false }
      ],
      book: '課本說：「有些物體一開始會停留在水面上。但如果你碰到水，它們就會沉下去。」',
      resultOk: '猜對了！迴紋針一開始停在水面上，碰到水就沉下去了！',
      resultNo: '哇！迴紋針一開始停在水面上，碰到水就沉下去了！',
      mainLabel: '輕輕放',
      subLabel: '輕碰水面'
    },
    3: {
      q: '把軟木塞和小彈珠再放進水裡試幾次，每次結果會一樣嗎？',
      choices: [
        { id: 'same', label: '每次都一樣', correct: true },
        { id: 'diff', label: '每次都不一樣', correct: false }
      ],
      book: '課本說：「你進行調查的次數越多，就越能確信自己從中所學到的事情。」',
      resultOk: '猜對了！試了好幾次，軟木塞每次都浮起來，彈珠每次都沉下去！',
      resultNo: '看看紀錄：軟木塞每次都浮起來，彈珠每次都沉下去！',
      mainLabel: '再試一次'
    }
  };

  let W = 600, H = 400, dpr = 1;
  let time = 0;

  let step = 1;
  let phase = 'guess'; // guess | ready | running | resting | done
  let guess = null;
  let dropped = false;
  let trials = 0;
  let lastResult = '';
  let stepRecords = { 1: [], 2: [], 3: [] };

  let items = [];
  let ripples = [];
  let droplets = [];
  let bubbles = [];
  let onomatopoeias = [];
  let pokeEffect = 0;
  let waveAmp = 2.5;
  let wavePhase = 0;

  function tankRect() {
    const padX = W < 440 ? 22 : W * 0.14;
    const tw = Math.min(W - padX * 2, W * 0.68);
    const tx = W < 440 ? (W - tw) / 2 : (W - tw) * 0.36;
    const top = Math.max(82, H * 0.25);
    const bot = H - Math.max(36, H * 0.12);
    const th = bot - top;
    const waterY = top + th * 0.28;
    return { x: tx, y: top, w: tw, h: th, waterY, bot };
  }

  function layout() {
    const rect = stage.getBoundingClientRect();
    const cw = Math.max(280, Math.min(800, rect.width || 600));
    const ratio = cw >= 560 ? 1.5 : 1.15;
    let ch = Math.round(cw / ratio);
    ch = Math.max(240, Math.min(520, ch));
    W = cw;
    H = ch;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    syncItemPositions();
  }

  function makeStepItems() {
    const t = tankRect();
    items = [];
    if (step === 1) {
      items.push({
        id: 'wood', type: 'wood', label: '木頭', floats: true,
        x: t.x + t.w * 0.34, y: t.y - 38, vy: 0, rot: -0.05, vrot: 0,
        size: Math.max(34, Math.min(48, t.w * 0.13)), state: 'air', oscPhase: 0, oscAmp: 0, hitWater: false
      });
      items.push({
        id: 'stone', type: 'stone', label: '石頭', floats: false,
        x: t.x + t.w * 0.68, y: t.y - 36, vy: 0, rot: 0.1, vrot: 0,
        size: Math.max(30, Math.min(42, t.w * 0.11)), state: 'air', oscPhase: 0, oscAmp: 0, hitWater: false
      });
    } else if (step === 2) {
      items.push({
        id: 'clip', type: 'clip', label: '迴紋針', floats: false, surfaceHold: true,
        x: t.x + t.w * 0.5, y: t.y - 36, vy: 0, rot: 0, vrot: 0,
        size: Math.max(34, Math.min(46, t.w * 0.14)), state: 'air', oscPhase: 0, oscAmp: 0, hitWater: false
      });
    } else if (step === 3) {
      items.push({
        id: 'cork', type: 'cork', label: '軟木塞', floats: true,
        x: t.x + t.w * 0.34, y: t.y - 38, vy: 0, rot: 0.08, vrot: 0,
        size: Math.max(32, Math.min(44, t.w * 0.12)), state: 'air', oscPhase: 0, oscAmp: 0, hitWater: false
      });
      items.push({
        id: 'marble', type: 'marble', label: '小彈珠', floats: false,
        x: t.x + t.w * 0.68, y: t.y - 36, vy: 0, rot: 0, vrot: 0,
        size: Math.max(26, Math.min(34, t.w * 0.095)), state: 'air', oscPhase: 0, oscAmp: 0, hitWater: false
      });
    }
  }

  function syncItemPositions() {
    const t = tankRect();
    items.forEach((it) => {
      if (it.id === 'wood' || it.id === 'cork') it.x = t.x + t.w * 0.34;
      else if (it.id === 'stone' || it.id === 'marble') it.x = t.x + t.w * 0.68;
      else it.x = t.x + t.w * 0.5;
      if (it.state === 'air') it.y = t.y - 36;
      else if (it.state === 'surface') it.y = t.waterY;
      else if (it.state === 'settled') it.y = it.floats ? t.waterY + 2 : t.bot - it.size * 0.42;
    });
  }

  function playTone(kind) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    try {
      if (ac.state === 'suspended') ac.resume();
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.connect(gain);
      gain.connect(ac.destination);
      if (kind === 'plop') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.14);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.24);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.start(now);
        osc.stop(now + 0.28);
      } else if (kind === 'thud') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(75, now + 0.18);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.24);
      } else if (kind === 'poke') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(260, now + 0.18);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.22);
      }
    } catch (_) {}
  }

  function addRipple(x, y, maxR) {
    ripples.push({ x, y, r: 6, maxR: maxR || 54, alpha: 0.9 });
  }

  function addSplash(x, y, count) {
    if (reduceMotion) return;
    for (let i = 0; i < count; i++) {
      const ang = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
      const spd = 70 + Math.random() * 110;
      droplets.push({
        x: x + (Math.random() - 0.5) * 14,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 2.5 + Math.random() * 2.5,
        life: 0.65 + Math.random() * 0.25
      });
    }
  }

  function addBubbles(x, y, count) {
    if (reduceMotion) return;
    for (let i = 0; i < count; i++) {
      bubbles.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y + Math.random() * 10,
        r: 2.5 + Math.random() * 3.5,
        vy: -(32 + Math.random() * 36),
        wobble: Math.random() * Math.PI * 2,
        life: 1.4
      });
    }
  }

  function addOnom(text, x, y, color) {
    if (reduceMotion) return;
    onomatopoeias.push({ text, x, y, color: color || '#1f555c', life: 1.0, maxLife: 1.0 });
  }

  function renderUI() {
    const cfg = STEPS[step];
    tabBtns.forEach((b) => {
      const s = Number(b.dataset.step);
      b.classList.toggle('is-active', s === step);
      b.setAttribute('aria-selected', s === step ? 'true' : 'false');
    });

    muteBtn.textContent = ctx.audio && ctx.audio.enabled ? '🔊' : '🔇';
    qEl.textContent = cfg.q;

    choicesEl.innerHTML = '';
    cfg.choices.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (guess === c.id ? ' is-selected' : '');
      btn.textContent = c.label;
      btn.addEventListener('click', () => {
        guess = c.id;
        if (phase === 'guess') phase = 'ready';
        renderUI();
      }, { signal });
      choicesEl.appendChild(btn);
    });

    opMain.classList.add('is-hidden');
    opSub.classList.add('is-hidden');
    retryBtn.classList.add('is-hidden');
    fbEl.classList.add('is-hidden');
    bookEl.classList.add('is-hidden');

    if (phase !== 'guess') {
      if (step === 1) {
        if (phase === 'ready') {
          opMain.textContent = cfg.mainLabel;
          opMain.classList.remove('is-hidden');
          opMain.disabled = false;
        } else if (phase === 'running') {
          opMain.textContent = '進行中…';
          opMain.classList.remove('is-hidden');
          opMain.disabled = true;
        } else if (phase === 'done') {
          retryBtn.classList.remove('is-hidden');
        }
      } else if (step === 2) {
        if (phase === 'ready') {
          opMain.textContent = cfg.mainLabel;
          opMain.classList.remove('is-hidden');
          opMain.disabled = false;
        } else if (phase === 'resting') {
          opSub.textContent = cfg.subLabel;
          opSub.classList.remove('is-hidden');
          opSub.disabled = false;
          retryBtn.classList.remove('is-hidden');
        } else if (phase === 'running') {
          opMain.textContent = '進行中…';
          opMain.classList.remove('is-hidden');
          opMain.disabled = true;
        } else if (phase === 'done') {
          retryBtn.classList.remove('is-hidden');
        }
      } else if (step === 3) {
        if (stepRecords[3].length < 3 && (phase === 'ready' || phase === 'done')) {
          opMain.textContent = stepRecords[3].length === 0 ? '放進水裡' : '再試一次';
          opMain.classList.remove('is-hidden');
          opMain.disabled = false;
        } else if (phase === 'running') {
          opMain.textContent = '進行中…';
          opMain.classList.remove('is-hidden');
          opMain.disabled = true;
        }
        if (stepRecords[3].length > 0 && phase !== 'running') {
          retryBtn.textContent = '重新測試';
          retryBtn.classList.remove('is-hidden');
        }
      }
    }

    if (step !== 3) retryBtn.textContent = '再試一次';

    const showResult = (step === 3 && stepRecords[3].length >= 2 && phase === 'done') ||
                       (step !== 3 && phase === 'done');
    if (showResult) {
      const choiceObj = cfg.choices.find((c) => c.id === guess);
      const isRight = choiceObj && choiceObj.correct;
      fbEl.textContent = isRight ? cfg.resultOk : cfg.resultNo;
      fbEl.classList.remove('is-hidden');
      bookEl.textContent = cfg.book;
      bookEl.classList.remove('is-hidden');
    } else if (step === 2 && phase === 'resting') {
      fbEl.textContent = '迴紋針穩穩停在水面上了！現在點「輕碰水面」看看。';
      fbEl.classList.remove('is-hidden');
    } else if (step === 3 && stepRecords[3].length === 1 && phase === 'done') {
      fbEl.textContent = '第 1 次完成！再按「再試一次」確認結果吧。';
      fbEl.classList.remove('is-hidden');
    }

    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;
  }

  function triggerDrop() {
    if (phase === 'guess') return;
    const t = tankRect();
    if (step === 1 && phase === 'ready') {
      dropped = true;
      phase = 'running';
      items.forEach((it) => { it.state = 'falling'; it.vy = 20; it.hitWater = false; });
      renderUI();
    } else if (step === 2) {
      if (phase === 'ready') {
        dropped = true;
        phase = 'running';
        const clip = items[0];
        clip.state = 'falling_surface';
        clip.vy = 18;
        renderUI();
      } else if (phase === 'resting') {
        triggerPoke();
      }
    } else if (step === 3 && (phase === 'ready' || phase === 'done')) {
      if (stepRecords[3].length >= 3) return;
      dropped = true;
      phase = 'running';
      makeStepItems();
      items.forEach((it) => { it.state = 'falling'; it.vy = 20; it.hitWater = false; });
      renderUI();
    }
  }

  function triggerPoke() {
    if (step !== 2 || phase !== 'resting') return;
    const t = tankRect();
    const clip = items[0];
    if (!clip) return;
    phase = 'running';
    pokeEffect = 0.55;
    waveAmp = 8.5;
    addRipple(clip.x, t.waterY, 72);
    addSplash(clip.x, t.waterY, 6);
    addBubbles(clip.x, t.waterY + 12, 5);
    addOnom('咚！', clip.x + 28, t.waterY - 22, '#2f7fc1');
    playTone('poke');
    clip.state = 'sinking';
    clip.vy = 32;
    clip.vrot = 0.8;
    renderUI();
  }

  function retryCurrentStep() {
    dropped = false;
    if (step === 3) {
      stepRecords[3] = [];
      trials = 0;
    }
    phase = guess ? 'ready' : 'guess';
    ripples = [];
    droplets = [];
    bubbles = [];
    onomatopoeias = [];
    makeStepItems();
    renderUI();
  }

  function setStep(n) {
    step = Math.max(1, Math.min(3, n));
    guess = null;
    dropped = false;
    phase = 'guess';
    ripples = [];
    droplets = [];
    bubbles = [];
    onomatopoeias = [];
    pokeEffect = 0;
    makeStepItems();
    renderUI();
  }

  function update(dtMs) {
    const dt = Math.min(0.05, dtMs / 1000);
    time += dt;
    wavePhase += dt * 2.2;
    waveAmp += (2.4 - waveAmp) * Math.min(1, dt * 1.8);
    if (pokeEffect > 0) pokeEffect = Math.max(0, pokeEffect - dt);

    const t = tankRect();

    items.forEach((it) => {
      if (it.state === 'falling' || it.state === 'falling_surface') {
        it.vy += 420 * dt;
        it.y += it.vy * dt;
        if (it.y >= t.waterY) {
          it.y = t.waterY;
          if (it.state === 'falling_surface') {
            it.state = 'surface';
            it.vy = 0;
            it.oscAmp = 3.5;
            it.oscPhase = 0;
            addRipple(it.x, t.waterY, 44);
            playTone('poke');
            phase = 'resting';
            lastResult = 'surface';
            renderUI();
          } else if (it.floats) {
            it.state = 'floating';
            it.vy = 0;
            it.oscAmp = Math.min(18, 12 + Math.random() * 4);
            it.oscPhase = 0;
            it.hitWater = true;
            waveAmp = Math.max(waveAmp, 7.5);
            addRipple(it.x, t.waterY, 60);
            addSplash(it.x, t.waterY, 8);
            addOnom('撲通！', it.x - 16, t.waterY - 26, '#1f555c');
            playTone('plop');
          } else {
            it.state = 'sinking';
            it.vy = 88;
            it.hitWater = true;
            waveAmp = Math.max(waveAmp, 6.5);
            addRipple(it.x, t.waterY, 52);
            addSplash(it.x, t.waterY, 6);
            addBubbles(it.x, t.waterY + 10, 6);
            addOnom('咚！', it.x + 12, t.waterY - 24, '#2f7fc1');
            playTone('thud');
          }
        }
      } else if (it.state === 'floating') {
        it.oscPhase += dt * 7.2;
        it.oscAmp *= Math.pow(0.28, dt);
        const bob = Math.sin(time * 2.1 + (it.x * 0.02)) * 2.2;
        it.y = t.waterY + 2 + Math.sin(it.oscPhase) * it.oscAmp + bob;
        it.rot = Math.sin(time * 1.8) * 0.06 + Math.sin(it.oscPhase) * it.oscAmp * 0.012;
        if (it.oscAmp < 0.8 && phase === 'running') {
          // wait for sinking items too
        }
      } else if (it.state === 'surface') {
        it.oscPhase += dt * 5.0;
        it.oscAmp *= Math.pow(0.3, dt);
        const bob = Math.sin(time * 2.0) * 1.8;
        it.y = t.waterY - 1 + Math.sin(it.oscPhase) * it.oscAmp + bob;
      } else if (it.state === 'sinking') {
        const targetVy = 62;
        it.vy += (targetVy - it.vy) * Math.min(1, dt * 4);
        it.y += it.vy * dt;
        it.rot += it.vrot * dt;
        it.vrot *= Math.pow(0.25, dt);
        if (Math.random() < dt * 4) addBubbles(it.x, it.y - 6, 1);
        const floorY = t.bot - it.size * 0.42;
        if (it.y >= floorY) {
          it.y = floorY;
          it.vy = 0;
          it.state = 'settled';
          addBubbles(it.x, floorY - 4, 3);
        }
      }
    });

    if (phase === 'running' && (step === 1 || step === 3)) {
      const allDone = items.every((it) => it.state === 'settled' || (it.state === 'floating' && it.oscAmp < 2.2));
      if (allDone && items.length > 0) {
        phase = 'done';
        trials += 1;
        lastResult = step === 1 ? 'wood_float_stone_sink' : 'cork_float_marble_sink';
        if (step === 1) stepRecords[1] = [{ ok: true }];
        if (step === 3 && stepRecords[3].length < 3) {
          stepRecords[3].push({ n: stepRecords[3].length + 1, cork: 'float', marble: 'sink' });
        }
        renderUI();
      }
    } else if (phase === 'running' && step === 2) {
      const clip = items[0];
      if (clip && clip.state === 'settled') {
        phase = 'done';
        trials += 1;
        lastResult = 'clip_sank_after_poke';
        stepRecords[2] = [{ ok: true }];
        renderUI();
      }
    }

    ripples.forEach((r) => { r.r += 58 * dt; r.alpha -= 0.75 * dt; });
    ripples = ripples.filter((r) => r.alpha > 0.04 && r.r < r.maxR);

    droplets.forEach((d) => {
      d.vy += 380 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.life -= dt;
    });
    droplets = droplets.filter((d) => d.life > 0);

    bubbles.forEach((b) => {
      b.y += b.vy * dt;
      b.wobble += dt * 5;
      b.x += Math.sin(b.wobble) * 14 * dt;
      b.life -= dt;
    });
    bubbles = bubbles.filter((b) => b.life > 0 && b.y > t.waterY + 2);

    onomatopoeias.forEach((o) => { o.y -= 24 * dt; o.life -= dt; });
    onomatopoeias = onomatopoeias.filter((o) => o.life > 0);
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

  function drawItem(it) {
    g.save();
    g.translate(it.x, it.y);
    g.rotate(it.rot);
    const s = it.size;
    if (it.type === 'wood') {
      drawRoundedRect(-s * 0.58, -s * 0.38, s * 1.16, s * 0.76, 8);
      const wg = g.createLinearGradient(0, -s * 0.4, 0, s * 0.4);
      wg.addColorStop(0, '#eab97e');
      wg.addColorStop(1, '#c88b4b');
      g.fillStyle = wg;
      g.fill();
      g.lineWidth = 2.5;
      g.strokeStyle = '#7c4f24';
      g.stroke();
      g.strokeStyle = 'rgba(124,79,36,0.28)';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(-s * 0.42, -s * 0.12);
      g.quadraticCurveTo(0, -s * 0.2, s * 0.42, -s * 0.08);
      g.moveTo(-s * 0.38, s * 0.14);
      g.quadraticCurveTo(0, s * 0.06, s * 0.38, s * 0.18);
      g.stroke();
    } else if (it.type === 'stone') {
      g.beginPath();
      g.moveTo(-s * 0.52, s * 0.12);
      g.bezierCurveTo(-s * 0.58, -s * 0.38, -s * 0.05, -s * 0.48, s * 0.42, -s * 0.22);
      g.bezierCurveTo(s * 0.6, s * 0.08, s * 0.42, s * 0.42, -s * 0.05, s * 0.42);
      g.bezierCurveTo(-s * 0.42, s * 0.42, -s * 0.5, s * 0.28, -s * 0.52, s * 0.12);
      const sg = g.createRadialGradient(-s * 0.18, -s * 0.16, s * 0.05, 0, 0, s * 0.62);
      sg.addColorStop(0, '#b6bec3');
      sg.addColorStop(1, '#667178');
      g.fillStyle = sg;
      g.fill();
      g.lineWidth = 2.5;
      g.strokeStyle = '#40484e';
      g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.35)';
      g.beginPath();
      g.ellipse(-s * 0.16, -s * 0.14, s * 0.14, s * 0.08, -0.4, 0, Math.PI * 2);
      g.fill();
    } else if (it.type === 'clip') {
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.strokeStyle = '#3c4d57';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(-s * 0.42, -s * 0.06);
      g.lineTo(s * 0.36, -s * 0.06);
      g.arc(s * 0.36, s * 0.06, s * 0.12, -Math.PI / 2, Math.PI / 2);
      g.lineTo(-s * 0.26, s * 0.18);
      g.arc(-s * 0.26, s * 0.08, s * 0.1, Math.PI / 2, -Math.PI / 2);
      g.lineTo(s * 0.18, -s * 0.02);
      g.stroke();
      g.strokeStyle = '#d8e4ea';
      g.lineWidth = 2.2;
      g.stroke();
    } else if (it.type === 'cork') {
      drawRoundedRect(-s * 0.44, -s * 0.42, s * 0.88, s * 0.84, 10);
      const cg = g.createLinearGradient(0, -s * 0.4, 0, s * 0.4);
      cg.addColorStop(0, '#d7ad7b');
      cg.addColorStop(1, '#aa7d4c');
      g.fillStyle = cg;
      g.fill();
      g.lineWidth = 2.5;
      g.strokeStyle = '#6e4b28';
      g.stroke();
      g.fillStyle = 'rgba(110,75,40,0.35)';
      [[-0.2, -0.15], [0.18, -0.05], [-0.08, 0.18], [0.22, 0.22], [0.02, -0.22]].forEach(([px, py]) => {
        g.beginPath();
        g.arc(px * s, py * s, 2.2, 0, Math.PI * 2);
        g.fill();
      });
    } else if (it.type === 'marble') {
      g.beginPath();
      g.arc(0, 0, s * 0.44, 0, Math.PI * 2);
      const mg = g.createRadialGradient(-s * 0.16, -s * 0.16, s * 0.04, 0, 0, s * 0.46);
      mg.addColorStop(0, '#9ee6ff');
      mg.addColorStop(0.55, '#2f7fc1');
      mg.addColorStop(1, '#1b4770');
      g.fillStyle = mg;
      g.fill();
      g.lineWidth = 2.5;
      g.strokeStyle = '#143352';
      g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.75)';
      g.beginPath();
      g.arc(-s * 0.14, -s * 0.16, s * 0.11, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();

    if (it.state === 'air') {
      g.save();
      g.font = '700 15px ' + getFont();
      g.textAlign = 'center';
      g.fillStyle = '#1f3436';
      g.fillText(it.label, it.x, it.y - it.size * 0.62 - 6);
      g.restore();
    }
  }

  function getFont() {
    return 'system-ui, -apple-system, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
  }

  function drawBadges(t) {
    const recs = step === 3 ? stepRecords[3] : [];
    const bx = W < 440 ? t.x + t.w - 8 : t.x + t.w + 18;
    const by = W < 440 ? t.y + 8 : t.y + 6;
    g.save();
    g.font = '700 15px ' + getFont();
    if (step === 3) {
      const boxW = W < 440 ? 116 : 124;
      const startX = W < 440 ? t.x + t.w - boxW - 6 : bx;
      const titleY = by + 16;
      g.fillStyle = '#1f555c';
      g.textAlign = 'left';
      g.fillText('測試紀錄', startX, titleY);
      for (let i = 0; i < 3; i++) {
        const y = titleY + 12 + i * 32;
        const done = i < recs.length;
        drawRoundedRect(startX, y, boxW, 26, 8);
        g.fillStyle = done ? '#e6f5f7' : 'rgba(255,255,255,0.75)';
        g.fill();
        g.strokeStyle = done ? '#1f555c' : '#d7e6e8';
        g.lineWidth = 1.5;
        g.stroke();
        g.fillStyle = done ? '#1f3436' : '#5e7376';
        g.textAlign = 'left';
        g.fillText(done ? `第 ${i + 1} 次 浮/沉` : `第 ${i + 1} 次`, startX + 8, y + 18);
      }
    } else if (phase === 'done') {
      const label = step === 1 ? '木頭浮・石頭沉' : '碰水後沉下去';
      const w = g.measureText(label).width + 20;
      const sx = W < 440 ? t.x + t.w - w - 6 : bx;
      drawRoundedRect(sx, by, w, 30, 10);
      g.fillStyle = '#e6f5f7';
      g.fill();
      g.strokeStyle = '#1f555c';
      g.lineWidth = 1.5;
      g.stroke();
      g.fillStyle = '#1f3436';
      g.textAlign = 'left';
      g.fillText(label, sx + 10, by + 20);
    }
    g.restore();
  }

  function render() {
    g.clearRect(0, 0, W, H);
    const t = tankRect();

    // Warm classroom wall
    const wallG = g.createLinearGradient(0, 0, 0, t.bot + 8);
    wallG.addColorStop(0, '#fdf6e9');
    wallG.addColorStop(1, '#f3e7d1');
    g.fillStyle = wallG;
    g.fillRect(0, 0, W, H);

    // Subtle wall window glow
    g.fillStyle = 'rgba(255,255,255,0.45)';
    drawRoundedRect(18, 18, W * 0.22, H * 0.28, 12);
    g.fill();

    // Wooden desk
    const deskY = t.bot - 4;
    const deskG = g.createLinearGradient(0, deskY, 0, H);
    deskG.addColorStop(0, '#d8aa76');
    deskG.addColorStop(1, '#b6834c');
    g.fillStyle = deskG;
    g.fillRect(0, deskY, W, H - deskY);
    g.fillStyle = '#996a3a';
    g.fillRect(0, deskY, W, 3);

    // Soft shadow under tank
    g.fillStyle = 'rgba(60, 42, 20, 0.16)';
    g.beginPath();
    g.ellipse(t.x + t.w / 2, t.bot + 5, t.w * 0.48, 8, 0, 0, Math.PI * 2);
    g.fill();

    // Drop zone guide above tank
    drawRoundedRect(t.x + 12, t.y - 68, t.w - 24, 52, 12);
    g.fillStyle = 'rgba(255,255,255,0.55)';
    g.fill();
    g.strokeStyle = 'rgba(31,85,92,0.22)';
    g.setLineDash([5, 5]);
    g.lineWidth = 1.5;
    g.stroke();
    g.setLineDash([]);

    // Tank back glass
    drawRoundedRect(t.x, t.y, t.w, t.h, 14);
    g.fillStyle = 'rgba(235, 248, 252, 0.65)';
    g.fill();

    // Water body
    g.save();
    drawRoundedRect(t.x + 3, t.y + 3, t.w - 6, t.h - 6, 11);
    g.clip();
    g.beginPath();
    g.moveTo(t.x, t.bot + 6);
    for (let x = t.x; x <= t.x + t.w; x += 12) {
      const wy = t.waterY + Math.sin(wavePhase + x * 0.045) * waveAmp;
      g.lineTo(x, wy);
    }
    g.lineTo(t.x + t.w, t.bot + 6);
    g.closePath();
    const waterG = g.createLinearGradient(0, t.waterY, 0, t.bot);
    waterG.addColorStop(0, 'rgba(130, 212, 238, 0.58)');
    waterG.addColorStop(1, 'rgba(64, 158, 204, 0.78)');
    g.fillStyle = waterG;
    g.fill();

    // Surface highlight line
    g.beginPath();
    for (let x = t.x; x <= t.x + t.w; x += 10) {
      const wy = t.waterY + Math.sin(wavePhase + x * 0.045) * waveAmp;
      if (x === t.x) g.moveTo(x, wy);
      else g.lineTo(x, wy);
    }
    g.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    g.lineWidth = 3;
    g.stroke();

    // Bubbles inside water
    bubbles.forEach((b) => {
      g.beginPath();
      g.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      g.fillStyle = 'rgba(255,255,255,0.45)';
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.85)';
      g.lineWidth = 1.2;
      g.stroke();
    });
    g.restore();

    // Draw items
    items.forEach(drawItem);

    // Ripples
    ripples.forEach((r) => {
      g.save();
      g.beginPath();
      g.ellipse(r.x, r.y, r.r, r.r * 0.24, 0, 0, Math.PI * 2);
      g.strokeStyle = `rgba(255,255,255,${Math.max(0, r.alpha)})`;
      g.lineWidth = 2.5;
      g.stroke();
      g.restore();
    });

    // Droplets
    droplets.forEach((d) => {
      g.beginPath();
      g.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      g.fillStyle = 'rgba(130, 212, 238, 0.9)';
      g.fill();
    });

    // Glass rim and shine
    drawRoundedRect(t.x, t.y, t.w, t.h, 14);
    g.strokeStyle = '#5c9aa8';
    g.lineWidth = 4;
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.65)';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(t.x + 14, t.y + 18);
    g.lineTo(t.x + 14, t.bot - 24);
    g.stroke();

    // Poke visual ring
    if (pokeEffect > 0) {
      const p = 1 - pokeEffect / 0.55;
      g.save();
      g.strokeStyle = `rgba(47,127,193,${1 - p})`;
      g.lineWidth = 3;
      g.beginPath();
      g.arc(t.x + t.w * 0.5, t.waterY, 12 + p * 36, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    }

    // Onomatopoeia
    onomatopoeias.forEach((o) => {
      g.save();
      g.globalAlpha = Math.max(0, o.life / o.maxLife);
      g.font = '800 18px ' + getFont();
      g.fillStyle = o.color;
      g.textAlign = 'center';
      g.fillText(o.text, o.x, o.y);
      g.restore();
    });

    drawBadges(t);
  }

  function handlePointerDown(e) {
    if (phase === 'guess') return;
    if (step === 2 && phase === 'resting') {
      triggerPoke();
    } else {
      triggerDrop();
    }
  }

  function handleKeyDown(e) {
    if (e.code === 'Space') {
      e.preventDefault();
      if (phase === 'guess') return;
      if (step === 2 && phase === 'resting') triggerPoke();
      else triggerDrop();
    } else if (e.key === 'r' || e.key === 'R') {
      retryCurrentStep();
    }
  }

  tabBtns.forEach((b) => {
    b.addEventListener('click', () => setStep(Number(b.dataset.step)), { signal });
  });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      renderUI();
    }
  }, { signal });
  opMain.addEventListener('click', triggerDrop, { signal });
  opSub.addEventListener('click', triggerPoke, { signal });
  retryBtn.addEventListener('click', retryCurrentStep, { signal });
  prevBtn.addEventListener('click', () => setStep(step - 1), { signal });
  nextBtn.addEventListener('click', () => setStep(step + 1), { signal });
  canvas.addEventListener('pointerdown', handlePointerDown, { signal });
  canvas.addEventListener('keydown', handleKeyDown, { signal });

  const ro = new ResizeObserver(() => layout());
  ro.observe(stage);
  signal.addEventListener('abort', () => ro.disconnect());

  ctx.onTick((dt) => {
    update(dt);
    render();
  });

  function reset() {
    stepRecords = { 1: [], 2: [], 3: [] };
    trials = 0;
    lastResult = '';
    setStep(1);
  }

  function destroy() {
    ro.disconnect();
  }

  window.__labs = window.__labs || {};
  window.__labs.sink_float = {
    setStep: (n) => setStep(n),
    setParam: () => {},
    run: () => {
      if (phase === 'guess') {
        guess = STEPS[step].choices[0].id;
        phase = 'ready';
        renderUI();
      }
      if (step === 2 && phase === 'resting') triggerPoke();
      else triggerDrop();
    },
    state: () => ({ step, phase, dropped, trials, lastResult })
  };

  layout();
  makeStepItems();
  if (ctx.shot === 'poster') {
    step = 1;
    guess = 'wood';
    phase = 'done';
    dropped = true;
    trials = 1;
    const t = tankRect();
    items[0].state = 'floating';
    items[0].y = t.waterY + 2;
    items[0].oscAmp = 0;
    items[1].state = 'settled';
    items[1].y = t.bot - items[1].size * 0.42;
    stepRecords[1] = [{ ok: true }];
  }
  renderUI();
  render();

  return { reset, destroy };
}
