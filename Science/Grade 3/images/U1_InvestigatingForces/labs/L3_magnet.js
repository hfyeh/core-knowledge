export const css = ".lab{--bg-card:#ffffff;--bg-soft:#f4f8f8;--border:#d7e6e8;--ink:#1f3436;--ink-muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--c-motion:#2f7fc1;--c-sound:#8a5cc2;--c-light:#e3a600;--c-heat:#e0603a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg-soft);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}.ck-ui-tabs{display:flex;gap:6px;flex-wrap:wrap;flex:1}.ck-ui-tab{min-height:44px;padding:6px 10px}.ck-ui-icon{min-height:44px;min-width:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{width:100%;background:var(--bg-card);border:1px solid var(--border);border-radius:14px;overflow:hidden;margin-bottom:12px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--primary)}.lab-bottom{display:grid;grid-template-columns:1fr;gap:12px}.lab.is-wide .lab-bottom{grid-template-columns:1.35fr 1fr;align-items:start}.lab-card{background:var(--bg-card);border:1px solid var(--border);border-radius:14px;padding:14px}.lab-badge{display:inline-block;font-size:13px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:3px 10px;border-radius:999px;margin-bottom:8px}.lab-prompt{font-size:17px;font-weight:700;line-height:1.45;margin:0 0 10px 0}.lab-sub{font-size:15px;line-height:1.5;margin:0 0 8px 0;color:var(--ink)}.lab-quote{font-size:14px;line-height:1.5;color:var(--ink-muted);background:var(--bg-soft);border-left:3px solid var(--primary);padding:8px 10px;border-radius:8px;margin:8px 0 0 0}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.ck-ui-choice{min-height:44px;flex:1 1 90px;display:inline-flex;align-items:center;justify-content:center;gap:4px}.lab-ctrl{display:flex;flex-direction:column;gap:10px}.lab-ops,.lab-secs{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-op,.ck-ui-sec{min-height:44px;flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center}.ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;margin-top:auto}.ck-ui-prev,.ck-ui-next{min-height:44px;flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center}.is-hidden{display:none !important}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 異極相吸</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 同極相斥</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 遠近不一樣</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"磁鐵小車實驗場景，可用方向鍵調整距離，F鍵翻面，空白鍵放開小車\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-card lab-msg\" aria-live=\"polite\"><span class=\"lab-badge\" data-badge>先猜一猜</span><p class=\"lab-prompt\" data-prompt></p><p class=\"lab-sub is-hidden\" data-sub></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-quote is-hidden\" data-quote></p></div><div class=\"lab-card lab-ctrl\"><div class=\"lab-ops is-hidden\" data-ops></div><div class=\"lab-secs is-hidden\" data-secs></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const badgeEl = root.querySelector('[data-badge]');
  const promptEl = root.querySelector('[data-prompt]');
  const subEl = root.querySelector('[data-sub]');
  const choicesEl = root.querySelector('[data-choices]');
  const quoteEl = root.querySelector('[data-quote]');
  const opsEl = root.querySelector('[data-ops]');
  const secsEl = root.querySelector('[data-secs]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const DIST_M = { near: 0.04, mid: 0.08, far: 0.20 };
  const DIST_ORDER = ['far', 'mid', 'near'];
  const K_MAG = 0.0004;
  const MASS = 0.05;
  const FRIC = 0.01;
  const MAX_D = 0.15;

  const STEPS = {
    1: {
      question: 'S極對 N極，小車會怎麼動？',
      choices: [
        { id: 'attract', label: '⬅️ 靠過來' },
        { id: 'none', label: '⏸️ 不動' },
        { id: 'repel', label: '➡️ 跑開' }
      ],
      correct: 'attract',
      quote: '課本說：「當一塊磁鐵的 N極面對另一塊磁鐵的 S極時，磁鐵會吸引。」'
    },
    2: {
      question: '翻面變成 N極對 N極，小車會怎麼動？',
      choices: [
        { id: 'attract', label: '⬅️ 靠過來' },
        { id: 'none', label: '⏸️ 不動' },
        { id: 'repel', label: '➡️ 跑開' }
      ],
      correct: 'repel',
      quote: '課本說：「當兩塊不同磁鐵的 N極面對面時，磁鐵會排斥。」'
    },
    3: {
      question: '磁鐵離小車愈近，拉力會怎麼變？',
      choices: [
        { id: 'bigger', label: '⚡ 比較大' },
        { id: 'same', label: '➖ 一樣' },
        { id: 'smaller', label: '🔹 比較小' }
      ],
      correct: 'bigger',
      quote: '課本說：「磁鐵距離某些金屬越近，其吸引力就越強。若太遠，就不會產生影響。」'
    }
  };

  let state = {
    step: 1,
    phase: 'guess',
    handPole: 'S',
    carPole: 'N',
    distance: 'mid',
    guess: null,
    result: null,
    carX: 0
  };

  let sim = {
    running: false,
    slowMo: false,
    d: 0.08,
    startD: 0.08,
    v: 0,
    carOffsetPx: 0,
    wheelAngle: 0,
    flipAnim: 0,
    time: 0,
    shake: 0,
    flash: 0,
    ono: null,
    particles: [],
    flags: [],
    triedDists: new Set(),
    lastRunCfg: null,
    dragging: false,
    dragStartX: 0
  };

  let layout = {
    w: 600,
    h: 300,
    dpr: 1,
    narrow: false,
    tableY: 192,
    carBaseX: 340,
    carW: 112,
    carH: 46,
    magW: 90,
    magH: 22,
    carMagLeftX: 351,
    stopperX: 560,
    stopperW: 18,
    stopperH: 30,
    handX: 160,
    footX: { near: 260, mid: 210, far: 130 }
  };

  function updateMuteIcon() {
    if (!ctx.audio) return;
    muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
  }
  updateMuteIcon();

  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteIcon();
    }
  }, { signal: ctx.signal });

  function playTone(type) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);

    if (type === 'snap') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.09);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (type === 'wood') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.07);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === 'flip') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(460, now + 0.08);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'release') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.07);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === 'push') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.18);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.21);
    }
  }

  function spawnParticles(x, y, count, color) {
    if (reducedMotion) count = Math.min(count, 3);
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = 35 + Math.random() * 80;
      sim.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 25,
        life: 0.4 + Math.random() * 0.2,
        maxLife: 0.6,
        r: 2.2 + Math.random() * 2.2,
        color
      });
    }
  }

  function computeLayout() {
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(300, Math.round(rect.width || lab.clientWidth - 26));
    const narrow = cssW < 560;
    lab.classList.toggle('is-wide', !narrow);
    const ratio = narrow ? 1.4 : 2.0;
    const cssH = Math.max(240, Math.min(520, Math.round(cssW / ratio)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.height = cssH + 'px';
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    const tableY = Math.round(cssH * 0.63);
    const stopperW = narrow ? 14 : 20;
    const stopperH = narrow ? 24 : 32;
    const stopperX = cssW - stopperW - (narrow ? 6 : 12);

    const magW = narrow ? 56 : 92;
    const magH = narrow ? 18 : 23;
    const carW = narrow ? 74 : 114;
    const carH = narrow ? 34 : 46;

    const maxCarX = stopperX - carW - 2;
    const repelTravel = narrow ? 58 : Math.round(cssW * 0.16);
    const carBaseX = Math.max(narrow ? 195 : 290, maxCarX - repelTravel);
    const carMagLeftX = carBaseX + (carW - magW) / 2;

    const footX = narrow
      ? {
          near: Math.round(carMagLeftX - 24),
          mid: Math.round(carMagLeftX - 66),
          far: Math.round(carMagLeftX - 114)
        }
      : {
          near: Math.round(carMagLeftX - 38),
          mid: Math.round(carMagLeftX - 96),
          far: Math.round(carMagLeftX - 186)
        };

    layout = {
      w: cssW,
      h: cssH,
      dpr,
      narrow,
      tableY,
      carBaseX,
      carW,
      carH,
      magW,
      magH,
      carMagLeftX,
      stopperX,
      stopperW,
      stopperH,
      footX,
      handX: footX[state.distance] - magW
    };
    syncCarPositionFromD();
  }

  function dToPixels(dVal) {
    const pxNear = layout.carMagLeftX - layout.footX.near;
    const pxMid = layout.carMagLeftX - layout.footX.mid;
    const pxFar = layout.carMagLeftX - layout.footX.far;
    if (dVal <= 0.04) return (dVal / 0.04) * pxNear;
    if (dVal <= 0.08) return pxNear + ((dVal - 0.04) / 0.04) * (pxMid - pxNear);
    return pxMid + ((dVal - 0.08) / 0.12) * (pxFar - pxMid);
  }

  function syncCarPositionFromD() {
    const handTipX = layout.footX[state.distance];
    layout.handX = handTipX - layout.magW;
    const gapPx = dToPixels(sim.d);
    const targetCarMagLeft = handTipX + gapPx;
    const rawOffset = targetCarMagLeft - layout.carMagLeftX;
    const maxOffset = (layout.stopperX - layout.carW - 2) - layout.carBaseX;
    sim.carOffsetPx = Math.min(rawOffset, maxOffset);
    state.carX = Math.round(layout.carBaseX + sim.carOffsetPx);
  }

  function resetCarToStart() {
    sim.running = false;
    sim.slowMo = false;
    sim.d = DIST_M[state.distance];
    sim.startD = sim.d;
    sim.v = 0;
    sim.wheelAngle = 0;
    sim.ono = null;
    sim.flash = 0;
    sim.shake = 0;
    state.result = null;
    syncCarPositionFromD();
  }

  function initStep(n, preserveFlags = true) {
    state.step = n;
    state.phase = 'guess';
    state.guess = null;
    state.result = null;
    if (!preserveFlags) {
      sim.flags = [];
      sim.triedDists.clear();
    }
    if (n === 1) {
      state.handPole = 'S';
      state.distance = 'mid';
    } else if (n === 2) {
      state.handPole = 'S';
      state.distance = 'mid';
    } else if (n === 3) {
      state.handPole = 'S';
      state.distance = 'far';
    }
    resetCarToStart();
    updateUI();
  }

  function flipHandPole() {
    state.handPole = state.handPole === 'S' ? 'N' : 'S';
    sim.flipAnim = 1;
    playTone('flip');
    if (state.phase === 'result') {
      state.phase = 'act';
      resetCarToStart();
    }
    updateUI();
  }

  function setDistance(dist) {
    if (!DIST_M[dist]) return;
    state.distance = dist;
    if (state.phase === 'result') {
      state.phase = 'act';
    }
    resetCarToStart();
    updateUI();
  }

  function releaseCar(slow = false) {
    if (state.phase === 'guess') return;
    if (state.step === 2 && state.handPole !== 'N') {
      flipHandPole();
    }
    if (slow && sim.lastRunCfg) {
      state.handPole = sim.lastRunCfg.handPole;
      state.distance = sim.lastRunCfg.distance;
    }
    resetCarToStart();
    sim.slowMo = slow;
    sim.running = true;
    sim.lastRunCfg = { handPole: state.handPole, distance: state.distance };
    playTone('release');

    const initF = sim.d > MAX_D ? 0 : K_MAG / (sim.d * sim.d);
    if (initF <= FRIC) {
      sim.running = false;
      state.result = 'none';
      state.phase = 'result';
      recordStep3Flag();
      updateUI();
      return;
    }
    if (state.handPole === state.carPole) {
      playTone('push');
    }
    updateUI();
  }

  function recordStep3Flag() {
    if (state.step !== 3) return;
    const dist = state.distance;
    sim.triedDists.add(dist);
    const bolts = dist === 'near' ? 3 : dist === 'mid' ? 2 : 0;
    const existing = sim.flags.find(f => f.dist === dist);
    if (existing) {
      existing.bolts = bolts;
    } else {
      sim.flags.push({ dist, bolts });
    }
  }

  function runDemo() {
    if (state.phase === 'guess') {
      state.guess = STEPS[state.step].correct;
      state.phase = 'act';
    }
    if (state.step === 2 && state.handPole !== 'N') {
      flipHandPole();
    }
    if (state.step === 3) {
      const untried = DIST_ORDER.find(d => !sim.triedDists.has(d));
      if (untried) {
        state.distance = untried;
      }
    }
    releaseCar(false);
  }

  function updateUI() {
    const s = STEPS[state.step];
    tabs.forEach(t => {
      t.classList.toggle('is-active', Number(t.dataset.step) === state.step);
    });
    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;

    choicesEl.innerHTML = '';
    opsEl.innerHTML = '';
    secsEl.innerHTML = '';
    subEl.classList.add('is-hidden');
    quoteEl.classList.add('is-hidden');

    if (state.phase === 'guess') {
      badgeEl.textContent = '1. 先猜一猜';
      promptEl.textContent = s.question;
      opsEl.classList.add('is-hidden');
      secsEl.classList.add('is-hidden');

      s.choices.forEach(ch => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ck-ui-choice' + (state.guess === ch.id ? ' is-selected' : '');
        btn.textContent = ch.label;
        btn.addEventListener('click', () => {
          state.guess = ch.id;
          state.phase = 'act';
          resetCarToStart();
          updateUI();
        }, { signal: ctx.signal });
        choicesEl.appendChild(btn);
      });
      return;
    }

    if (state.phase === 'act') {
      badgeEl.textContent = '2. 動手試一試';
      opsEl.classList.remove('is-hidden');
      secsEl.classList.remove('is-hidden');

      if (state.step === 1) {
        promptEl.textContent = sim.running ? '小車正在動，仔細看！' : '按「放開小車」，看看會發生什麼事！';
        addOpBtn('放開小車', () => releaseCar(false), sim.running);
        addSecBtn('示範', () => runDemo(), sim.running);
      } else if (state.step === 2) {
        if (state.handPole !== 'N') {
          promptEl.textContent = '先按「翻面」，把手上的磁鐵變成 N極！';
        } else {
          promptEl.textContent = sim.running ? '小車被推開了！' : '變成 N極對 N極了，按「放開小車」！';
        }
        addOpBtn('翻面（目前 ' + state.handPole + '極）', () => flipHandPole(), sim.running);
        addOpBtn('放開小車', () => releaseCar(false), sim.running || state.handPole !== 'N');
        addSecBtn('示範', () => runDemo(), sim.running);
      } else if (state.step === 3) {
        const triedCount = sim.triedDists.size;
        promptEl.textContent = triedCount === 0
          ? '選一個距離（或拖動磁鐵），再按「放開小車」！'
          : '已試了 ' + triedCount + ' 個距離，換別的距離再試試！';
        const idx = DIST_ORDER.indexOf(state.distance);
        addOpBtn('拉遠', () => setDistance(DIST_ORDER[Math.max(0, idx - 1)]), sim.running || idx === 0);
        addOpBtn('靠近', () => setDistance(DIST_ORDER[Math.min(2, idx + 1)]), sim.running || idx === 2);
        addOpBtn('放開小車', () => releaseCar(false), sim.running);
        addSecBtn('示範', () => runDemo(), sim.running);
      }
      return;
    }

    if (state.phase === 'result') {
      badgeEl.textContent = '3. 看結果';
      const right = state.guess === s.correct;
      const guessLine = right ? '你猜對了！' : '跟猜的不太一樣喔！';

      if (state.step === 1) {
        promptEl.textContent = guessLine + '不同的磁極互相吸引——小車被拉過來！';
      } else if (state.step === 2) {
        promptEl.textContent = guessLine + '相同的磁極互相排斥——小車被推開，而且沒有碰到！';
      } else if (state.step === 3) {
        const distMsg = state.distance === 'far'
          ? '太遠了，沒有作用，小車不動。'
          : state.distance === 'mid'
          ? '在中間距離，小車慢慢靠過來吸住了。'
          : '離得很近，小車很快「喀」一聲吸住了！';
        const triedCount = sim.triedDists.size;
        promptEl.textContent = distMsg;
        subEl.classList.remove('is-hidden');
        subEl.textContent = triedCount >= 3
          ? guessLine + '磁鐵離得愈近，力愈大；太遠就沒有作用。'
          : '已插上 ' + triedCount + ' 面小旗，試試其他距離比比看！';
      }

      quoteEl.classList.remove('is-hidden');
      quoteEl.textContent = s.quote;

      if (state.step === 3) {
        opsEl.classList.remove('is-hidden');
        const idx = DIST_ORDER.indexOf(state.distance);
        addOpBtn('拉遠', () => setDistance(DIST_ORDER[Math.max(0, idx - 1)]), idx === 0);
        addOpBtn('靠近', () => setDistance(DIST_ORDER[Math.min(2, idx + 1)]), idx === 2);
        addOpBtn('放開小車', () => releaseCar(false), false);
      } else {
        opsEl.classList.add('is-hidden');
      }

      secsEl.classList.remove('is-hidden');
      if (state.result === 'attract' || state.result === 'repel') {
        addSecBtn('慢動作再看一次', () => releaseCar(true), false);
      }
      addSecBtn('再試一次', () => {
        state.phase = 'act';
        resetCarToStart();
        updateUI();
      }, false);
    }
  }

  function addOpBtn(label, onClick, disabled) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ck-ui-op';
    btn.textContent = label;
    btn.disabled = !!disabled;
    btn.addEventListener('click', onClick, { signal: ctx.signal });
    opsEl.appendChild(btn);
  }

  function addSecBtn(label, onClick, disabled) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ck-ui-sec';
    btn.textContent = label;
    btn.disabled = !!disabled;
    btn.addEventListener('click', onClick, { signal: ctx.signal });
    secsEl.appendChild(btn);
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      initStep(Number(tab.dataset.step), true);
    }, { signal: ctx.signal });
  });

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) initStep(state.step - 1, true);
  }, { signal: ctx.signal });

  nextBtn.addEventListener('click', () => {
    if (state.step < 3) initStep(state.step + 1, true);
  }, { signal: ctx.signal });

  canvas.addEventListener('pointerdown', (e) => {
    if (state.phase === 'guess' || sim.running || state.step !== 3) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const magCenterY = layout.tableY - layout.carH - layout.magH * 0.5;
    if (px >= layout.handX - 45 && px <= layout.handX + layout.magW + 20 && Math.abs(py - magCenterY) < 55) {
      sim.dragging = true;
      sim.dragStartX = px;
      canvas.setPointerCapture(e.pointerId);
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', (e) => {
    if (!sim.dragging) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const tipX = px + layout.magW * 0.5;
    let best = 'mid';
    let bestDiff = Infinity;
    for (const key of DIST_ORDER) {
      const diff = Math.abs(tipX - layout.footX[key]);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = key;
      }
    }
    if (best !== state.distance) {
      setDistance(best);
    }
  }, { signal: ctx.signal });

  const endDrag = (e) => {
    if (!sim.dragging) return;
    sim.dragging = false;
    if (canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
  };
  canvas.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  lab.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'BUTTON') return;
    const k = e.key.toLowerCase();
    if (k === 'f' && state.phase !== 'guess' && !sim.running && state.step === 2) {
      e.preventDefault();
      flipHandPole();
    } else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && state.phase !== 'guess' && !sim.running && state.step === 3) {
      e.preventDefault();
      const idx = DIST_ORDER.indexOf(state.distance);
      const nextIdx = e.key === 'ArrowRight' ? Math.min(2, idx + 1) : Math.max(0, idx - 1);
      setDistance(DIST_ORDER[nextIdx]);
    } else if (e.code === 'Space' && state.phase === 'act' && !sim.running) {
      e.preventDefault();
      releaseCar(false);
    } else if (k === 'r' && state.phase !== 'guess' && !sim.running) {
      e.preventDefault();
      state.phase = 'act';
      resetCarToStart();
      updateUI();
    }
  }, { signal: ctx.signal });

  const ro = new ResizeObserver(() => computeLayout());
  ro.observe(canvas);

  function stepPhysics(dtSec) {
    sim.time += dtSec;
    if (sim.flipAnim > 0) {
      sim.flipAnim = Math.max(0, sim.flipAnim - dtSec * 5.5);
    }
    if (sim.shake > 0) {
      sim.shake = Math.max(0, sim.shake - dtSec * 3.5);
    }
    if (sim.flash > 0) {
      sim.flash = Math.max(0, sim.flash - dtSec * 4.0);
    }
    if (sim.ono) {
      sim.ono.life -= dtSec;
      if (sim.ono.life <= 0) sim.ono = null;
    }
    for (let i = sim.particles.length - 1; i >= 0; i--) {
      const p = sim.particles[i];
      p.life -= dtSec;
      p.x += p.vx * dtSec;
      p.y += p.vy * dtSec;
      p.vy += 180 * dtSec;
      if (p.life <= 0) sim.particles.splice(i, 1);
    }

    if (!sim.running) return;

    const effDt = sim.slowMo ? dtSec * 0.25 : dtSec;
    const subSteps = 4;
    const h = effDt / subSteps;
    const attract = state.handPole !== state.carPole;
    const maxOffset = (layout.stopperX - layout.carW - 2) - layout.carBaseX;

    for (let i = 0; i < subSteps; i++) {
      const dSafe = Math.max(0.015, sim.d);
      const fMag = sim.d > MAX_D ? 0 : K_MAG / (dSafe * dSafe);

      if (attract) {
        const netF = Math.max(0, fMag - FRIC);
        const a = -netF / MASS;
        sim.v += a * h;
        sim.d += sim.v * h;
        if (sim.d <= 0) {
          sim.d = 0;
          sim.v = 0;
          sim.running = false;
          state.result = 'attract';
          state.phase = 'result';
          sim.flash = reducedMotion ? 0 : 1;
          sim.shake = reducedMotion ? 0 : 1;
          const hitX = layout.footX[state.distance];
          const hitY = layout.tableY - layout.carH - layout.magH * 0.5;
          sim.ono = { text: '喀！', x: hitX, y: hitY - 24, life: 0.9, maxLife: 0.9 };
          spawnParticles(hitX, hitY, 12, '#e3a600');
          playTone('snap');
          recordStep3Flag();
          updateUI();
          break;
        }
      } else {
        let a = 0;
        if (fMag > 0) {
          a = (fMag - FRIC) / MASS;
        } else if (sim.v > 0) {
          a = -FRIC / MASS;
        }
        sim.v += a * h;
        if (sim.v <= 0 && fMag === 0) {
          sim.v = 0;
          sim.running = false;
          state.result = 'repel';
          state.phase = 'result';
          updateUI();
          break;
        }
        sim.d += sim.v * h;

        const handTipX = layout.footX[state.distance];
        const nextOffset = (handTipX + dToPixels(sim.d)) - layout.carMagLeftX;
        if (nextOffset >= maxOffset) {
          sim.v = 0;
          sim.running = false;
          state.result = 'repel';
          state.phase = 'result';
          sim.shake = reducedMotion ? 0 : 0.4;
          spawnParticles(layout.stopperX, layout.tableY - 12, 6, '#d8a675');
          playTone('wood');
          updateUI();
          break;
        }
      }
    }

    const prevOffset = sim.carOffsetPx;
    syncCarPositionFromD();
    const dx = sim.carOffsetPx - prevOffset;
    const wheelR = layout.narrow ? 8 : 11;
    sim.wheelAngle += dx / wheelR;
  }

  function drawRoundRect(x, y, w, h, r) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  }

  function drawMagnet(x, y, w, h, leftPole, rightPole, flipScaleY = 1) {
    g.save();
    g.translate(x + w / 2, y + h / 2);
    g.scale(1, Math.max(0.12, flipScaleY));
    g.translate(-w / 2, -h / 2);

    g.fillStyle = 'rgba(0,0,0,0.14)';
    drawRoundRect(2, 4, w, h, 5);
    g.fill();

    const half = w / 2;
    const drawHalf = (hx, pole, isLeft) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      if (pole === 'N') {
        grad.addColorStop(0, '#f0645a');
        grad.addColorStop(0.35, '#d9382e');
        grad.addColorStop(1, '#9e1f17');
      } else {
        grad.addColorStop(0, '#5a9ef0');
        grad.addColorStop(0.35, '#2b6cb0');
        grad.addColorStop(1, '#1a4373');
      }
      g.fillStyle = grad;
      g.beginPath();
      if (isLeft) {
        g.roundRect(hx, 0, half, h, [5, 0, 0, 5]);
      } else {
        g.roundRect(hx, 0, half, h, [0, 5, 5, 0]);
      }
      g.fill();

      g.fillStyle = 'rgba(255,255,255,0.28)';
      g.fillRect(hx + 3, 2, half - 6, 3.5);

      g.fillStyle = '#ffffff';
      g.font = 'bold 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(pole, hx + half / 2, h / 2 + 1);
    };

    drawHalf(0, leftPole, true);
    drawHalf(half, rightPole, false);

    g.strokeStyle = 'rgba(31,52,54,0.35)';
    g.lineWidth = 1.5;
    drawRoundRect(0, 0, w, h, 5);
    g.stroke();
    g.restore();
  }

  function drawHand(x, y, magH) {
    const breath = Math.sin(sim.time * 2.2) * 1.4;
    const sleeveW = layout.narrow ? 32 : 54;
    const sleeveX = x - (layout.narrow ? 44 : 74);
    const palmX = x - (layout.narrow ? 18 : 26);
    const palmW = layout.narrow ? 34 : 44;

    g.save();
    g.translate(0, y + breath);

    g.fillStyle = '#4a8b94';
    g.beginPath();
    g.roundRect(sleeveX, -5, sleeveW, magH + 10, [0, 7, 7, 0]);
    g.fill();

    const skin = g.createLinearGradient(0, -8, 0, magH + 12);
    skin.addColorStop(0, '#ffd4b8');
    skin.addColorStop(1, '#e8a882');
    g.fillStyle = skin;
    g.strokeStyle = '#b87a56';
    g.lineWidth = 1.4;

    g.beginPath();
    g.roundRect(palmX, -7, palmW, magH + 14, 10);
    g.fill();
    g.stroke();

    const fingerX = x + (layout.narrow ? 2 : 4);
    const fingerW = layout.narrow ? 12 : 16;
    const stepY = (magH + 2) / 3;
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.roundRect(fingerX + i * 1.5, -5 + i * stepY, fingerW, 6, 3);
      g.fill();
      g.stroke();
    }
    g.restore();
  }

  function drawStopperBlock() {
    const { stopperX, stopperW, stopperH, tableY } = layout;
    const y = tableY - stopperH;
    g.save();
    g.fillStyle = 'rgba(0,0,0,0.16)';
    g.fillRect(stopperX - 2, tableY - 2, stopperW + 4, 4);

    const grad = g.createLinearGradient(stopperX, y, stopperX + stopperW, tableY);
    grad.addColorStop(0, '#b57b45');
    grad.addColorStop(0.5, '#965f2e');
    grad.addColorStop(1, '#73451d');
    g.fillStyle = grad;
    g.strokeStyle = '#522f11';
    g.lineWidth = 1.5;

    g.beginPath();
    g.roundRect(stopperX, y, stopperW, stopperH, [4, 4, 1, 1]);
    g.fill();
    g.stroke();

    g.strokeStyle = 'rgba(255,235,205,0.25)';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(stopperX + 4, y + 4);
    g.lineTo(stopperX + 4, tableY - 4);
    g.stroke();
    g.restore();
  }

  function drawFootprint(cx, cy, label, active) {
    g.save();
    g.translate(cx, cy);
    g.fillStyle = active ? 'rgba(31, 85, 92, 0.25)' : 'rgba(110, 74, 44, 0.18)';
    g.strokeStyle = active ? '#1f555c' : 'rgba(110, 74, 44, 0.45)';
    g.lineWidth = active ? 2 : 1.2;

    g.beginPath();
    g.ellipse(0, 0, 6.5, 4, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    const toes = [-5.5, -1.8, 1.8, 5.5];
    toes.forEach((tx, idx) => {
      g.beginPath();
      g.arc(tx, -6 - (idx === 1 || idx === 2 ? 0.8 : 0), 1.6, 0, Math.PI * 2);
      g.fill();
    });

    g.fillStyle = active ? '#1f555c' : '#4a331d';
    g.font = (active ? 'bold ' : '') + '14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'top';
    g.fillText(label, 0, 7);
    g.restore();
  }

  function drawFieldArcs(x1, x2, cy, dMeters, attract) {
    if (dMeters > MAX_D || x2 - x1 < 4) return;
    const strength = dMeters <= 0.045 ? 3 : dMeters <= 0.09 ? 2 : 1;
    const count = strength + 1;
    const pulse = 0.75 + 0.25 * Math.sin(sim.time * 6);
    const alpha = (0.35 + strength * 0.2) * pulse;

    g.save();
    g.strokeStyle = attract
      ? `rgba(47, 127, 193, ${alpha.toFixed(2)})`
      : `rgba(224, 96, 58, ${alpha.toFixed(2)})`;
    g.lineWidth = 1.5 + strength * 0.6;
    g.lineCap = 'round';

    const span = x2 - x1;
    for (let i = 0; i < count; i++) {
      const sign = i % 2 === 0 ? -1 : 1;
      const tier = Math.floor(i / 2) + 1;
      const spread = (7 + tier * 8) * sign;

      g.beginPath();
      if (attract) {
        g.moveTo(x1 + 2, cy + sign * 3);
        g.quadraticCurveTo((x1 + x2) / 2, cy + spread, x2 - 2, cy + sign * 3);
      } else {
        const mid = (x1 + x2) / 2;
        g.moveTo(x1 + 2, cy + sign * 3);
        g.quadraticCurveTo(x1 + span * 0.35, cy + spread * 0.6, mid - 3, cy + spread * 1.4);
        g.moveTo(x2 - 2, cy + sign * 3);
        g.quadraticCurveTo(x2 - span * 0.35, cy + spread * 0.6, mid + 3, cy + spread * 1.4);
      }
      g.stroke();
    }
    g.restore();
  }

  function drawToyCar(x, y, w, h) {
    const wheelR = layout.narrow ? 8 : 11;
    const bodyBottom = y + h - wheelR * 0.6;
    const bodyTop = y + 6;
    const bodyH = bodyBottom - bodyTop;

    g.save();
    g.fillStyle = 'rgba(0,0,0,0.16)';
    g.beginPath();
    g.ellipse(x + w / 2, y + h + 1, w * 0.48, 4.5, 0, 0, Math.PI * 2);
    g.fill();

    const carGrad = g.createLinearGradient(0, bodyTop, 0, bodyBottom);
    carGrad.addColorStop(0, '#5bc0eb');
    carGrad.addColorStop(0.5, '#2b8cbe');
    carGrad.addColorStop(1, '#185a82');
    g.fillStyle = carGrad;
    g.strokeStyle = '#124261';
    g.lineWidth = 1.6;

    g.beginPath();
    g.roundRect(x, bodyTop + 9, w, bodyH - 9, [9, 13, 5, 5]);
    g.fill();
    g.stroke();

    g.beginPath();
    g.roundRect(x + w * 0.2, bodyTop, w * 0.56, 14, [7, 9, 0, 0]);
    g.fill();
    g.stroke();

    g.fillStyle = '#dff4fc';
    g.beginPath();
    g.roundRect(x + w * 0.25, bodyTop + 2.5, w * 0.2, 8, 2.5);
    g.roundRect(x + w * 0.5, bodyTop + 2.5, w * 0.21, 8, 2.5);
    g.fill();

    g.fillStyle = '#ffe066';
    g.beginPath();
    g.arc(x + w - 4, bodyTop + 15, 3, 0, Math.PI * 2);
    g.fill();

    const magX = x + (w - layout.magW) / 2;
    const magY = bodyTop - layout.magH + 2;
    drawMagnet(magX, magY, layout.magW, layout.magH, 'N', 'S', 1);

    g.fillStyle = 'rgba(244, 224, 176, 0.88)';
    g.strokeStyle = 'rgba(180, 152, 96, 0.7)';
    g.lineWidth = 1;
    g.save();
    g.translate(magX + layout.magW * 0.5, magY + layout.magH * 0.6);
    g.rotate(-0.08);
    g.fillRect(-8, -layout.magH * 0.65, 16, layout.magH + 7);
    g.strokeRect(-8, -layout.magH * 0.65, 16, layout.magH + 7);
    g.restore();

    const drawWheel = (wx) => {
      const wy = y + h - wheelR;
      g.save();
      g.translate(wx, wy);
      g.rotate(sim.wheelAngle);
      g.fillStyle = '#263238';
      g.beginPath();
      g.arc(0, 0, wheelR, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#cfd8dc';
      g.beginPath();
      g.arc(0, 0, wheelR * 0.52, 0, Math.PI * 2);
      g.fill();

      g.strokeStyle = '#546e7a';
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(-wheelR * 0.45, 0);
      g.lineTo(wheelR * 0.45, 0);
      g.moveTo(0, -wheelR * 0.45);
      g.lineTo(0, wheelR * 0.45);
      g.stroke();
      g.restore();
    };

    drawWheel(x + w * 0.24);
    drawWheel(x + w * 0.76);
    g.restore();
  }

  function drawSpeedLines(carX, carY, carW, carH, vx) {
    if (Math.abs(vx) < 0.02) return;
    const dir = vx < 0 ? 1 : -1;
    const len = Math.min(48, Math.abs(vx) * 60);
    const startX = dir > 0 ? carX + carW + 5 : carX - 5;

    g.save();
    g.strokeStyle = 'rgba(47, 127, 193, 0.65)';
    g.lineWidth = 2;
    g.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const ly = carY + 10 + i * 9;
      const offset = (i % 2) * 7 * dir;
      g.beginPath();
      g.moveTo(startX + offset, ly);
      g.lineTo(startX + offset + len * dir, ly);
      g.stroke();
    }
    g.restore();
  }

  function drawFlag(flag) {
    const cx = layout.footX[flag.dist];
    const poleTop = layout.tableY + 38;
    const poleBottom = layout.tableY + 68;
    const bannerW = flag.bolts === 0 ? 48 : 44;
    const bannerH = 21;
    const bx = Math.max(4, Math.min(layout.w - bannerW - 4, cx - bannerW / 2));

    g.save();
    g.strokeStyle = '#1f555c';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(bx + 2, poleBottom);
    g.lineTo(bx + 2, poleTop);
    g.stroke();

    g.fillStyle = '#3b2410';
    g.beginPath();
    g.ellipse(bx + 2, poleBottom, 4, 2, 0, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = flag.bolts === 0 ? '#eef4f4' : '#fff9db';
    g.strokeStyle = '#1f555c';
    g.lineWidth = 1.4;
    g.beginPath();
    g.roundRect(bx + 2, poleTop, bannerW, bannerH, [0, 6, 6, 0]);
    g.fill();
    g.stroke();

    g.fillStyle = '#1f3436';
    g.font = 'bold 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const txt = flag.bolts > 0 ? '⚡'.repeat(flag.bolts) : '沒作用';
    g.fillText(txt, bx + 2 + bannerW / 2, poleTop + bannerH / 2 + 1);
    g.restore();
  }

  function render() {
    const { w, h, tableY, carBaseX, carW, carH, magW, magH, handX, footX } = layout;
    g.clearRect(0, 0, w, h);

    g.save();
    if (sim.shake > 0) {
      const mag = sim.shake * 4;
      g.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    const wallGrad = g.createLinearGradient(0, 0, 0, tableY);
    wallGrad.addColorStop(0, '#eef6f7');
    wallGrad.addColorStop(1, '#dcebef');
    g.fillStyle = wallGrad;
    g.fillRect(0, 0, w, tableY);

    const sunGrad = g.createLinearGradient(w * 0.65, 0, w * 0.45, tableY);
    sunGrad.addColorStop(0, 'rgba(255, 250, 224, 0.65)');
    sunGrad.addColorStop(1, 'rgba(255, 250, 224, 0)');
    g.fillStyle = sunGrad;
    g.fillRect(0, 0, w, tableY);

    g.fillStyle = '#c8dde0';
    g.fillRect(0, tableY - 12, w, 12);

    const woodGrad = g.createLinearGradient(0, tableY, 0, h);
    woodGrad.addColorStop(0, '#d8a675');
    woodGrad.addColorStop(0.15, '#c78f59');
    woodGrad.addColorStop(1, '#9e6938');
    g.fillStyle = woodGrad;
    g.fillRect(0, tableY, w, h - tableY);

    g.strokeStyle = 'rgba(110, 65, 28, 0.16)';
    g.lineWidth = 1.2;
    for (let gy = tableY + 12; gy < h; gy += 14) {
      g.beginPath();
      g.moveTo(0, gy);
      g.bezierCurveTo(w * 0.3, gy + 3, w * 0.7, gy - 3, w, gy);
      g.stroke();
    }

    g.fillStyle = '#825227';
    g.fillRect(0, tableY, w, 4);

    drawStopperBlock();

    for (const key of DIST_ORDER) {
      const label = key === 'near' ? '很近' : key === 'mid' ? '中間' : '很遠';
      drawFootprint(footX[key], tableY + 12, label, state.distance === key);
    }

    sim.flags.forEach(drawFlag);

    const carX = carBaseX + sim.carOffsetPx;
    const carY = tableY - carH;
    const handMagY = carY + 6 - magH + 2;
    const handLeftPole = state.handPole === 'S' ? 'N' : 'S';
    const flipScale = sim.flipAnim > 0 ? Math.abs(Math.cos(sim.flipAnim * Math.PI)) : 1;

    drawHand(handX, handMagY, magH);
    drawMagnet(handX, handMagY, magW, magH, handLeftPole, state.handPole, flipScale);

    const handRightTip = handX + magW;
    const carMagLeftTip = carX + (carW - magW) / 2;
    drawFieldArcs(handRightTip, carMagLeftTip, handMagY + magH / 2, sim.d, state.handPole !== state.carPole);

    drawSpeedLines(carX, carY, carW, carH, sim.v);
    drawToyCar(carX, carY, carW, carH);

    if (sim.flash > 0) {
      g.fillStyle = `rgba(255, 248, 200, ${(sim.flash * 0.35).toFixed(2)})`;
      g.fillRect(0, 0, w, h);
    }

    sim.particles.forEach(p => {
      g.save();
      g.globalAlpha = Math.max(0, p.life / p.maxLife);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    if (sim.ono) {
      const progress = 1 - sim.ono.life / sim.ono.maxLife;
      const scale = progress < 0.2 ? 0.7 + progress * 2.5 : 1.2 - progress * 0.2;
      g.save();
      g.translate(sim.ono.x, sim.ono.y - progress * 14);
      g.scale(scale, scale);
      g.globalAlpha = Math.min(1, sim.ono.life * 2.5);
      g.font = 'bold 22px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.strokeStyle = '#ffffff';
      g.lineWidth = 4;
      g.strokeText(sim.ono.text, 0, 0);
      g.fillStyle = '#d9382e';
      g.fillText(sim.ono.text, 0, 0);
      g.restore();
    }

    g.restore();
  }

  ctx.onTick((dtMs) => {
    const dtSec = Math.min(0.05, (dtMs || 16.67) / 1000);
    stepPhysics(dtSec);
    render();
  });

  computeLayout();
  initStep(1, false);

  if (ctx.shot === 'poster') {
    state.step = 1;
    state.phase = 'act';
    state.guess = 'attract';
    state.handPole = 'S';
    state.distance = 'mid';
    sim.d = 0.045;
    sim.v = -0.35;
    syncCarPositionFromD();
    updateUI();
    render();
  }

  (window.__labs ||= {})['L3_magnet'] = {
    setStep(n) {
      if (n >= 1 && n <= 3) initStep(n, true);
    },
    setParam(key, value) {
      if (key === 'handPole' && (value === 'N' || value === 'S')) {
        state.handPole = value;
        updateUI();
      } else if (key === 'distance' && DIST_M[value]) {
        setDistance(value);
      } else if (key === 'phase' && (value === 'guess' || value === 'act' || value === 'result')) {
        state.phase = value;
        updateUI();
      } else if (key === 'guess') {
        state.guess = value;
        if (state.phase === 'guess') state.phase = 'act';
        updateUI();
      }
    },
    run() {
      runDemo();
    },
    state() {
      return {
        step: state.step,
        phase: state.phase,
        handPole: state.handPole,
        carPole: state.carPole,
        distance: state.distance,
        result: state.result,
        carX: state.carX
      };
    }
  };

  function reset() {
    initStep(1, false);
  }

  function destroy() {
    ro.disconnect();
    sim.running = false;
  }

  return { reset, destroy };
}
