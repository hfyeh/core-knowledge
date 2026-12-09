export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--bd:#d7e6e8;--txt:#1f3436;--sub:#5e7376;--pri:#1f555c;--pri-l:#e6f5f7;--acc:#f2a28a;--eng:#2f7fc1;--red:#e05246;--ok:#1f8a65;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--txt);background:var(--bg);border:1px solid var(--bd);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow:hidden;user-select:none;-webkit-user-select:none}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab button{font:inherit;cursor:pointer;border-radius:11px;border:1.5px solid var(--bd);background:var(--card);color:var(--txt);min-height:44px;padding:8px 12px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:background .15s,border-color .15s,transform .08s}.lab button:hover:not(:disabled){border-color:var(--pri)}.lab button:active:not(:disabled){transform:scale(.98)}.lab button:focus-visible,.lab .cv:focus-visible{outline:3px solid var(--eng);outline-offset:2px}.lab button:disabled{opacity:.45;cursor:not-allowed}.lab .top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.lab .steps{display:flex;flex:1;gap:6px;min-width:0}.lab .st-btn{flex:1;min-width:0;border-width:1px;color:var(--sub);padding:6px 8px;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lab .st-btn.on{background:var(--pri);border-color:var(--pri);color:#fff}.lab .mute{border-width:1px;min-width:44px;padding:6px;font-size:18px;flex:0 0 auto}.lab .stage{position:relative;width:100%;background:var(--card);border:1px solid var(--bd);border-radius:12px;overflow:hidden;line-height:0}.lab .cv{display:block;width:100%;touch-action:none;cursor:grab}.lab .cv.drag{cursor:grabbing}.lab .panel{margin-top:10px;display:flex;flex-direction:column;gap:10px}.lab.wide .panel{display:grid;grid-template-columns:minmax(0,1fr) 216px;align-items:stretch;gap:12px}.lab .box{background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:12px}.lab .q-txt{margin:0 0 10px;font-size:16px;font-weight:700;line-height:1.45}.lab .opts{display:flex;flex-wrap:wrap;gap:8px}.lab .opt{flex:1 1 92px;font-size:15px;font-weight:700;padding:8px 10px}.lab .opt.sel{background:var(--pri-l);border:2px solid var(--pri);padding:7.5px 9.5px}.lab .hint{margin:10px 0 0;font-size:15px;color:var(--pri);font-weight:600;line-height:1.45}.lab .res p{margin:0 0 6px;font-size:15px;line-height:1.5}.lab .res p:last-child{margin-bottom:0}.lab .res .judge{font-weight:800;color:var(--ok)}.lab .res .judge.diff{color:#b85d19}.lab .res .book{background:var(--pri-l);border-left:4px solid var(--pri);padding:8px 10px;border-radius:8px;margin-top:8px;font-weight:600}.lab .acts{display:flex;flex-direction:column;gap:8px;min-width:0}.lab .act-row{display:flex;gap:8px;flex-wrap:wrap}.lab .act-row:not(:has(button:not(.hide))){display:none}.lab .act-row button{flex:1 1 88px;font-weight:700}.lab.wide .sec-row{flex-direction:column}.lab.wide .sec-row button{flex:0 0 auto}.lab .nav-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto}.lab .nav-row button{min-width:0;padding:8px 6px;white-space:nowrap;font-weight:700}.lab .btn-sec{border-width:1px}.lab .btn-op{background:var(--pri-l);border:1.5px solid var(--pri);color:var(--pri);font-weight:700}.lab .btn-op:hover:not(:disabled){background:#d4edf0}.lab .btn-next{background:var(--pri);border:1px solid var(--pri);color:#fff}.lab .btn-next:hover:not(:disabled){background:#17444a;border-color:#17444a}.lab .btn-prev{border-width:1px;color:var(--pri)}.lab .hide{display:none !important}";
export const html = "<div class=\"lab\"><div class=\"top\"><div class=\"steps\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"st-btn on\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 硬車頭</button><button type=\"button\" class=\"st-btn\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 變形車頭</button><button type=\"button\" class=\"st-btn\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 比一比</button></div><button type=\"button\" class=\"mute\" aria-label=\"切換聲音\">🔊</button></div><div class=\"stage\"><canvas class=\"cv\" tabindex=\"0\" aria-label=\"汽車碰撞安全測試場，按空白鍵讓車子開過去撞牆\"></canvas></div><div class=\"panel\"><div class=\"box\"><div class=\"guess-box\"><p class=\"q-txt\"></p><div class=\"opts\"><button type=\"button\" class=\"opt\" data-g=\"safe\">😊 很安全</button><button type=\"button\" class=\"opt\" data-g=\"shake\">😵 被晃一下</button><button type=\"button\" class=\"opt\" data-g=\"crack\">💥 蛋殼裂開</button></div><p class=\"hint hide\"></p></div><div class=\"res hide\"><p class=\"judge\"></p><p class=\"obs\"></p><p class=\"book\"></p></div></div><div class=\"acts\"><button type=\"button\" class=\"btn-op btn-run\">示範：開過去撞牆</button><div class=\"act-row sec-row\"><button type=\"button\" class=\"btn-sec btn-slow hide\">慢動作再看一次</button><button type=\"button\" class=\"btn-sec btn-retry hide\">再試一次</button></div><div class=\"nav-row\"><button type=\"button\" class=\"btn-prev\">← 上一步</button><button type=\"button\" class=\"btn-next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const cv = root.querySelector('.cv');
  const g = cv.getContext('2d');
  const stBtns = [...root.querySelectorAll('.st-btn')];
  const muteBtn = root.querySelector('.mute');
  const guessBox = root.querySelector('.guess-box');
  const qTxt = root.querySelector('.q-txt');
  const optBtns = [...root.querySelectorAll('.opt')];
  const hintEl = root.querySelector('.hint');
  const resBox = root.querySelector('.res');
  const judgeEl = root.querySelector('.judge');
  const obsEl = root.querySelector('.obs');
  const bookEl = root.querySelector('.book');
  const runBtn = root.querySelector('.btn-run');
  const slowBtn = root.querySelector('.btn-slow');
  const retryBtn = root.querySelector('.btn-retry');
  const prevBtn = root.querySelector('.btn-prev');
  const nextBtn = root.querySelector('.btn-next');

  const V0 = 50 / 3.6;
  const CRACK_TH = 300;
  const DRIVE_DUR = 0.72;
  const IMPACT_SCALE = 0.12;
  const SLOW_MUL = 0.25;

  const mql = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let reduced = mql ? mql.matches : false;
  if (mql && mql.addEventListener) {
    mql.addEventListener('change', e => { reduced = e.matches; }, { signal: ctx.signal });
  }

  let W = 640, H = 290, dpr = 1;
  let step = 1;
  let phase = 'guess';
  let activeFront = 'rigid';
  let slowMode = false;
  let idleT = 0;
  let seenCallout = false;
  let destroyed = false;
  let posterFreeze = false;
  const guesses = { 1: null, 2: null };
  const doneSteps = { 1: false, 2: false, 3: false };
  const marks = { 1: false, 2: false };
  const activeNodes = new Set();

  let drag = { on: false, id: null, sx: 0, dx: 0 };

  function makeCar(type) {
    const dStop = type === 'rigid' ? 0.15 : 0.60;
    const decel = (V0 * V0) / (2 * dStop);
    const tStop = (2 * dStop) / V0;
    return {
      type, dStop, decel, tStop,
      st: 'idle',
      tDrive: 0,
      tImp: 0,
      driveP: 0,
      crush: 0,
      impact: 0,
      cracked: false,
      wheel: 0,
      eggPitch: 0,
      eggVel: 0,
      eggGlow: 0,
      hoodGlow: 0,
      shake: 0,
      pop: null,
      dots: [],
      sparks: [],
      dotTimer: 0
    };
  }

  let sim1 = makeCar('rigid');
  let sim2 = makeCar('crumple');
  let dual = [makeCar('rigid'), makeCar('crumple')];

  function curSim() {
    if (step === 1) return sim1;
    if (step === 2) return sim2;
    return activeFront === 'rigid' ? dual[0] : dual[1];
  }

  function resetSim(s) {
    const fresh = makeCar(s.type);
    Object.assign(s, fresh);
  }

  function stopAudio() {
    activeNodes.forEach(n => { try { n.stop(); } catch {} try { n.disconnect(); } catch {} });
    activeNodes.clear();
  }

  function trackNode(n) {
    activeNodes.add(n);
    n.onended = () => activeNodes.delete(n);
  }

  function playSfx(kind, slow) {
    const au = ctx.audio;
    if (!au || !au.enabled || !au.context) return;
    const ac = au.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const mul = slow ? 1.55 : 1;

    if (kind === 'click') {
      const o = ac.createOscillator(), gn = ac.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(520, now);
      o.frequency.exponentialRampToValueAtTime(740, now + 0.045);
      gn.gain.setValueAtTime(0.05, now);
      gn.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      o.connect(gn).connect(ac.destination);
      trackNode(o);
      o.start(now); o.stop(now + 0.055);
      return;
    }

    if (kind === 'roll') {
      const dur = 0.45 * (slow ? 2.2 : 1);
      const o = ac.createOscillator(), gn = ac.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(90, now);
      o.frequency.linearRampToValueAtTime(145, now + dur);
      gn.gain.setValueAtTime(0.001, now);
      gn.gain.linearRampToValueAtTime(0.035, now + 0.08);
      gn.gain.exponentialRampToValueAtTime(0.001, now + dur);
      o.connect(gn).connect(ac.destination);
      trackNode(o);
      o.start(now); o.stop(now + dur + 0.02);
      return;
    }

    const bufLen = Math.floor(ac.sampleRate * (kind === 'rigid' ? 0.22 : 0.72 * mul));
    const buf = ac.createBuffer(1, bufLen, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1;

    if (kind === 'rigid') {
      const src = ac.createBufferSource(); src.buffer = buf;
      const flt = ac.createBiquadFilter(); flt.type = 'highpass'; flt.frequency.value = 950;
      const gn = ac.createGain();
      gn.gain.setValueAtTime(0.28, now);
      gn.gain.exponentialRampToValueAtTime(0.001, now + 0.16 * mul);
      src.connect(flt).connect(gn).connect(ac.destination);
      trackNode(src);
      src.start(now); src.stop(now + 0.18 * mul);

      [880, 1460, 2180].forEach((f, idx) => {
        const o = ac.createOscillator(), og = ac.createGain();
        o.type = idx === 0 ? 'square' : 'triangle';
        o.frequency.setValueAtTime(f * (slow ? 0.78 : 1), now);
        o.frequency.exponentialRampToValueAtTime(f * 0.55, now + 0.14 * mul);
        og.gain.setValueAtTime(0.11 / (idx + 1), now);
        og.gain.exponentialRampToValueAtTime(0.001, now + 0.15 * mul);
        o.connect(og).connect(ac.destination);
        trackNode(o);
        o.start(now); o.stop(now + 0.16 * mul);
      });

      const cr = ac.createBufferSource(); cr.buffer = buf;
      const cf = ac.createBiquadFilter(); cf.type = 'bandpass'; cf.frequency.value = 3100; cf.Q.value = 3;
      const cg = ac.createGain();
      cg.gain.setValueAtTime(0.001, now + 0.04 * mul);
      cg.gain.linearRampToValueAtTime(0.22, now + 0.05 * mul);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.1 * mul);
      cr.connect(cf).connect(cg).connect(ac.destination);
      trackNode(cr);
      cr.start(now + 0.04 * mul); cr.stop(now + 0.11 * mul);
    } else {
      const dur = 0.68 * mul;
      const src = ac.createBufferSource(); src.buffer = buf;
      const flt = ac.createBiquadFilter(); flt.type = 'bandpass'; flt.Q.value = 2.2;
      flt.frequency.setValueAtTime(920, now);
      flt.frequency.exponentialRampToValueAtTime(240, now + dur);
      const gn = ac.createGain();
      gn.gain.setValueAtTime(0.18, now);
      gn.gain.linearRampToValueAtTime(0.22, now + dur * 0.25);
      gn.gain.linearRampToValueAtTime(0.12, now + dur * 0.55);
      gn.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(flt).connect(gn).connect(ac.destination);
      trackNode(src);
      src.start(now); src.stop(now + dur + 0.02);

      [255, 385].forEach((f, idx) => {
        const o = ac.createOscillator(), fl = ac.createBiquadFilter(), og = ac.createGain();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(f * (slow ? 0.78 : 1), now);
        o.frequency.exponentialRampToValueAtTime(f * 0.42, now + dur);
        fl.type = 'bandpass'; fl.frequency.value = 600; fl.Q.value = 2;
        og.gain.setValueAtTime(0.075 / (idx + 1), now);
        og.gain.exponentialRampToValueAtTime(0.001, now + dur);
        o.connect(fl).connect(og).connect(ac.destination);
        trackNode(o);
        o.start(now); o.stop(now + dur + 0.02);
      });
    }
  }

  function syncMute() {
    const on = !!(ctx.audio && ctx.audio.enabled);
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-pressed', String(!on));
  }

  function updateUI() {
    stBtns.forEach(b => {
      const n = +b.dataset.step;
      b.classList.toggle('on', n === step);
      b.classList.toggle('done', !!doneSteps[n]);
      b.setAttribute('aria-selected', String(n === step));
    });
    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;
    syncMute();

    if (step === 3) {
      guessBox.classList.add('hide');
      resBox.classList.remove('hide');
      judgeEl.textContent = '並排慢動作比一比';
      judgeEl.className = 'judge';
      obsEl.textContent = '上面硬車頭的紅色衝擊長條很長；下面變形車頭的很短。';
      bookEl.textContent = '課本說：工程師故意讓車頭比乘客坐的地方更容易改變形狀。碰撞的能量用來改變車頭的形狀，傳給乘客的就變少了！';
      runBtn.classList.add('hide');
      slowBtn.classList.remove('hide');
      retryBtn.classList.add('hide');
      return;
    }

    const gVal = guesses[step];
    optBtns.forEach(b => b.classList.toggle('sel', b.dataset.g === gVal));

    if (phase === 'done') {
      guessBox.classList.add('hide');
      resBox.classList.remove('hide');
      runBtn.classList.add('hide');
      slowBtn.classList.remove('hide');
      retryBtn.classList.remove('hide');
      if (step === 1) {
        if (!gVal) {
          judgeEl.textContent = '看看發生了什麼事！';
          judgeEl.className = 'judge';
        } else if (gVal === 'crack') {
          judgeEl.textContent = '你猜對了！蛋殼真的裂開了！';
          judgeEl.className = 'judge';
        } else {
          judgeEl.textContent = '和你想的不太一樣喔！';
          judgeEl.className = 'judge diff';
        }
        obsEl.textContent = '車頭不會凹，車子一下子停住，碰撞的能量很多都傳給了乘客！';
        bookEl.textContent = '課本說：碰撞會傳遞能量，車頭不變形時，很多能量會傳給乘客。';
      } else {
        if (!gVal) {
          judgeEl.textContent = '看看這次有什麼不同！';
          judgeEl.className = 'judge';
        } else if (gVal === 'safe') {
          judgeEl.textContent = '你猜對了！雞蛋娃娃很安全！';
          judgeEl.className = 'judge';
        } else if (gVal === 'shake') {
          judgeEl.textContent = '很接近！只輕輕晃了一下，沒受傷！';
          judgeEl.className = 'judge';
        } else {
          judgeEl.textContent = '結果不一樣喔！蛋殼完好沒裂！';
          judgeEl.className = 'judge diff';
        }
        obsEl.textContent = '車頭凹進去了，乘客坐的地方沒事，雞蛋娃娃也沒事！';
        bookEl.textContent = '課本說：碰撞的能量大多用來改變車頭的形狀，傳給乘客的變少了！';
      }
    } else {
      guessBox.classList.remove('hide');
      resBox.classList.add('hide');
      qTxt.textContent = step === 1
        ? '車頭很硬、撞牆時不會凹，雞蛋娃娃會怎樣？'
        : '如果車頭容易凹進去，雞蛋娃娃會怎樣？';
      hintEl.classList.toggle('hide', !gVal);
      hintEl.textContent = step === 1
        ? '按住車子往牆推一下放開，或按示範按鈕！'
        : '用一樣的速度開過去撞牆，看看結果！';
      runBtn.classList.toggle('hide', !gVal);
      runBtn.textContent = '示範：開過去撞牆';
      slowBtn.classList.add('hide');
      retryBtn.classList.add('hide');
    }
  }

  function launch(isSlow) {
    posterFreeze = false;
    slowMode = !!isSlow;
    if (step === 3) {
      resetSim(dual[0]);
      resetSim(dual[1]);
      dual[0].st = 'driving';
      dual[1].st = 'driving';
      phase = 'driving';
      playSfx('roll', true);
    } else {
      const s = curSim();
      resetSim(s);
      s.st = 'driving';
      phase = 'driving';
      playSfx('roll', slowMode);
    }
    updateUI();
  }

  function setStep(n) {
    const target = Math.max(1, Math.min(3, Math.round(n)));
    posterFreeze = false;
    step = target;
    drag.on = false;
    cv.classList.remove('drag');
    if (step === 1) {
      activeFront = 'rigid';
      resetSim(sim1);
      phase = guesses[1] ? 'ready' : 'guess';
    } else if (step === 2) {
      activeFront = 'crumple';
      resetSim(sim2);
      phase = guesses[2] ? 'ready' : 'guess';
    } else {
      activeFront = 'crumple';
      slowMode = true;
      resetSim(dual[0]);
      resetSim(dual[1]);
      dual[0].st = 'driving';
      dual[1].st = 'driving';
      phase = 'driving';
      doneSteps[3] = true;
    }
    updateUI();
    layout();
  }

  function setParam(key, val) {
    if (key === 'front' && (val === 'rigid' || val === 'crumple')) {
      activeFront = val;
      if (step === 1 || step === 2) {
        const s = curSim();
        s.type = val;
        resetSim(s);
        phase = guesses[step] ? 'ready' : 'guess';
        updateUI();
      }
    } else if (key === 'slowMo') {
      slowMode = !!val;
    } else if (key === 'guess' && (step === 1 || step === 2)) {
      guesses[step] = val;
      if (phase === 'guess') phase = 'ready';
      updateUI();
    }
  }

  function spawnEnergyDot(s, toEgg) {
    const jitter = (Math.random() - 0.5) * 0.25;
    s.dots.push({
      p: 0,
      spd: 1.45 + Math.random() * 0.65,
      toEgg,
      arc: (toEgg ? -1 : 1) * (16 + Math.random() * 20) + jitter * 18,
      sz: 3.4 + Math.random() * 2.2
    });
  }

  function spawnImpactBurst(s) {
    const isR = s.type === 'rigid';
    s.pop = { txt: isR ? '磅！' : '匡啷！', t: 0, dur: isR ? 1.15 : 1.35, big: isR };
    if (!reduced) {
      s.shake = isR ? 10 : 3.5;
      const cnt = isR ? 18 : 8;
      for (let i = 0; i < cnt; i++) {
        const ang = Math.PI * (0.65 + Math.random() * 0.75);
        const sp = (isR ? 110 : 55) + Math.random() * (isR ? 150 : 70);
        s.sparks.push({
          x: 0, y: (Math.random() - 0.5) * 26,
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp - 45,
          life: 0, max: 0.4 + Math.random() * 0.32,
          sz: 2.3 + Math.random() * 2.6,
          col: isR ? (i % 2 ? '#ffcf5c' : '#9aa6ad') : (i % 2 ? '#8ed4dd' : '#d5e4e7')
        });
      }
    }
    const dotCnt = reduced ? 4 : 9;
    for (let i = 0; i < dotCnt; i++) {
      const toEgg = isR ? (i < dotCnt * 0.85) : (i >= dotCnt * 0.85);
      spawnEnergyDot(s, toEgg);
    }
  }

  function stepCar(s, dt, mul, playAudio) {
    const eff = dt * mul;
    if (s.st === 'driving') {
      s.tDrive += eff;
      s.driveP = Math.min(1, s.tDrive / DRIVE_DUR);
      s.wheel += eff * 18;
      if (s.driveP >= 1) {
        s.st = 'impact';
        s.tImp = 0;
        spawnImpactBurst(s);
        if (playAudio) playSfx(s.type, mul < 0.5);
      }
    } else if (s.st === 'impact') {
      const prevT = s.tImp;
      s.tImp += eff * IMPACT_SCALE;
      const t = Math.min(s.tImp, s.tStop);
      s.crush = Math.min(s.dStop, V0 * t - 0.5 * s.decel * t * t);
      const frac = Math.min(1, t / (s.tStop * 0.35));
      s.impact = Math.round(s.decel * frac);
      if (s.impact > CRACK_TH) s.cracked = true;
      s.wheel += eff * 18 * Math.max(0, 1 - t / s.tStop) * 0.4;

      const targetPitch = s.type === 'rigid' ? 0.58 : 0.19;
      s.eggPitch += (targetPitch - s.eggPitch) * Math.min(1, dt * (s.type === 'rigid' ? 24 : 10));
      if (s.type === 'rigid') s.eggGlow = Math.min(1, s.eggGlow + dt * 6);
      else s.hoodGlow = Math.min(1, s.hoodGlow + dt * 4);

      s.dotTimer += eff;
      const interval = reduced ? 0.14 : 0.055;
      if (s.dotTimer >= interval && prevT < s.tStop) {
        s.dotTimer = 0;
        const toEgg = s.type === 'rigid' ? (Math.random() < 0.85) : (Math.random() < 0.15);
        spawnEnergyDot(s, toEgg);
      }

      if (s.tImp >= s.tStop) {
        s.crush = s.dStop;
        s.impact = Math.round(s.decel);
        s.cracked = s.impact > CRACK_TH;
        s.st = 'done';
        s.eggVel = s.type === 'rigid' ? -4.2 : -1.1;
      }
    } else if (s.st === 'done') {
      const k = 32, damp = 6.5;
      s.eggVel += (-k * s.eggPitch - damp * s.eggVel) * dt;
      s.eggPitch += s.eggVel * dt;
      s.eggGlow = Math.max(0, s.eggGlow - dt * 0.7);
      s.hoodGlow = Math.max(0.28, s.hoodGlow - dt * 0.45);
    }

    s.shake = Math.max(0, s.shake - dt * 24);
    if (s.pop) {
      s.pop.t += dt * (mul < 0.5 ? 0.55 : 1);
      if (s.pop.t >= s.pop.dur) s.pop = null;
    }
    for (let i = s.dots.length - 1; i >= 0; i--) {
      const d = s.dots[i];
      d.p += dt * d.spd * (mul < 0.5 ? 0.45 : 1);
      if (d.p >= 1) s.dots.splice(i, 1);
    }
    for (let i = s.sparks.length - 1; i >= 0; i--) {
      const sp = s.sparks[i];
      sp.life += dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 320 * dt;
      if (sp.life >= sp.max) s.sparks.splice(i, 1);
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

  function laneGeom(yTop, laneH, isDual) {
    const narrow = W < 560;
    const wallW = narrow ? Math.max(44, Math.round(W * 0.135)) : Math.max(32, Math.round(W * 0.105));
    const wallX = W - wallW;
    const floorY = yTop + laneH - Math.max(16, Math.round(laneH * (isDual ? 0.12 : 0.14)));
    let carW = Math.round(W * (narrow ? 0.64 : (isDual ? 0.41 : 0.46)));
    let carH = Math.round(carW * (narrow ? 0.43 : 0.41));
    const maxH = Math.round(laneH * (isDual ? 0.51 : 0.54));
    if (carH > maxH) {
      carH = maxH;
      if (!narrow) carW = Math.min(Math.round(W * 0.46), Math.round(carH * 2.65));
    }
    if (narrow) carW = Math.max(carW, Math.round(W * 0.63));
    const startX = Math.max(6, Math.round(W * (narrow ? 0.024 : 0.04)));
    const cabinW = Math.round(carW * 0.56);
    const crumpleHoodW = carW - cabinW;
    const rigidHoodW = Math.round(crumpleHoodW * 0.72);
    return { yTop, laneH, wallX, wallW, floorY, carW, carH, startX, cabinW, crumpleHoodW, rigidHoodW, isDual };
  }

  function drawFacility(gm, isDual) {
    const { yTop, laneH, wallX, wallW, floorY } = gm;
    const bgGrad = g.createLinearGradient(0, yTop, 0, floorY);
    bgGrad.addColorStop(0, '#eaf1f3');
    bgGrad.addColorStop(1, '#f6fafa');
    g.fillStyle = bgGrad;
    g.fillRect(0, yTop, wallX, floorY - yTop);

    g.strokeStyle = 'rgba(130, 158, 165, 0.18)';
    g.lineWidth = 1;
    const grid = isDual ? 22 : 28;
    for (let x = grid; x < wallX; x += grid) {
      g.beginPath(); g.moveTo(x, yTop); g.lineTo(x, floorY); g.stroke();
    }
    for (let y = yTop + grid; y < floorY; y += grid) {
      g.beginPath(); g.moveTo(0, y); g.lineTo(wallX, y); g.stroke();
    }

    const fidY = yTop + (floorY - yTop) * 0.38;
    const fidR = isDual ? 7 : 10;
    [wallX * 0.35, wallX * 0.72].forEach(fx => {
      g.save();
      g.globalAlpha = 0.28;
      g.beginPath(); g.arc(fx, fidY, fidR, 0, Math.PI * 2);
      g.fillStyle = '#f2c94c'; g.fill();
      g.fillStyle = '#2c3a3e';
      g.beginPath(); g.moveTo(fx, fidY); g.arc(fx, fidY, fidR, 0, Math.PI / 2); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(fx, fidY); g.arc(fx, fidY, fidR, Math.PI, Math.PI * 1.5); g.closePath(); g.fill();
      g.restore();
    });

    const lamps = W < 440 ? 2 : 3;
    const pulse = reduced ? 0.16 : 0.14 + 0.04 * Math.sin(idleT * 2.1);
    for (let i = 0; i < lamps; i++) {
      const lx = (wallX / (lamps + 1)) * (i + 1);
      const beam = g.createLinearGradient(lx, yTop, lx, floorY);
      beam.addColorStop(0, `rgba(255, 245, 200, ${pulse})`);
      beam.addColorStop(1, 'rgba(255, 245, 200, 0)');
      g.fillStyle = beam;
      g.beginPath();
      g.moveTo(lx - 14, yTop + 6);
      g.lineTo(lx + 14, yTop + 6);
      g.lineTo(lx + 52, floorY);
      g.lineTo(lx - 52, floorY);
      g.closePath();
      g.fill();
      g.fillStyle = '#5c6e73';
      rr(lx - 18, yTop, 36, 7, 3); g.fill();
      g.fillStyle = '#fff6c9';
      g.fillRect(lx - 13, yTop + 5, 26, 3);
    }

    const flGrad = g.createLinearGradient(0, floorY, 0, yTop + laneH);
    flGrad.addColorStop(0, '#d5dee0');
    flGrad.addColorStop(1, '#c0ccd0');
    g.fillStyle = flGrad;
    g.fillRect(0, floorY, W, yTop + laneH - floorY);
    g.fillStyle = '#adbcc0';
    g.fillRect(0, floorY, wallX, 2);

    const stripeY = floorY + 5;
    const stripeH = Math.max(4, Math.min(7, (yTop + laneH - floorY) * 0.35));
    const sw = 18;
    for (let x = 8; x < wallX - 8; x += sw * 2) {
      g.fillStyle = '#f2c335';
      g.fillRect(x, stripeY, sw, stripeH);
      g.fillStyle = '#2f3c40';
      g.fillRect(x + sw, stripeY, Math.min(sw, wallX - 8 - (x + sw)), stripeH);
    }

    const wGrad = g.createLinearGradient(wallX, 0, W, 0);
    wGrad.addColorStop(0, '#9aa5a9');
    wGrad.addColorStop(0.25, '#b4bec2');
    wGrad.addColorStop(1, '#849094');
    g.fillStyle = wGrad;
    g.fillRect(wallX, yTop, wallW, floorY - yTop + 2);

    g.fillStyle = 'rgba(45, 58, 62, 0.14)';
    for (let i = 0; i < 18; i++) {
      const px = wallX + 12 + ((i * 37) % Math.max(8, wallW - 15));
      const py = yTop + 10 + ((i * 53) % Math.max(10, floorY - yTop - 16));
      g.fillRect(px, py, 3, 2);
    }

    const hazW = Math.min(13, Math.round(wallW * 0.32));
    g.save();
    g.beginPath();
    g.rect(wallX, yTop, hazW, floorY - yTop + 2);
    g.clip();
    g.fillStyle = '#f2c335';
    g.fillRect(wallX, yTop, hazW, floorY - yTop + 2);
    g.fillStyle = '#252f33';
    for (let y = yTop - hazW; y < floorY + hazW; y += 14) {
      g.beginPath();
      g.moveTo(wallX, y);
      g.lineTo(wallX + hazW, y + 8);
      g.lineTo(wallX + hazW, y + 15);
      g.lineTo(wallX, y + 7);
      g.closePath();
      g.fill();
    }
    g.restore();

    g.strokeStyle = '#5e6b70';
    g.lineWidth = 1.5;
    g.strokeRect(wallX, yTop, wallW, floorY - yTop + 2);
  }

  function drawEgg(cx, cy, rx, ry, s) {
    g.save();
    g.translate(cx, cy + ry * 0.45);
    g.rotate(s.eggPitch);
    g.translate(0, -ry * 0.45);

    if (s.eggGlow > 0.05 && !reduced) {
      g.save();
      g.globalAlpha = s.eggGlow * 0.55;
      g.fillStyle = '#e04f46';
      g.beginPath();
      g.ellipse(0, 0, rx * 1.48, ry * 1.38, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    const eg = g.createRadialGradient(-rx * 0.25, -ry * 0.25, rx * 0.1, 0, 0, ry * 1.15);
    eg.addColorStop(0, '#ffffff');
    eg.addColorStop(0.7, '#faf5ea');
    eg.addColorStop(1, '#ded5c3');
    g.fillStyle = eg;
    g.beginPath();
    g.moveTo(0, -ry);
    g.bezierCurveTo(rx * 0.95, -ry * 0.9, rx * 1.05, ry * 0.75, 0, ry);
    g.bezierCurveTo(-rx * 1.05, ry * 0.75, -rx * 0.95, -ry * 0.9, 0, -ry);
    g.closePath();
    g.fill();
    g.strokeStyle = '#9b9181';
    g.lineWidth = 1.3;
    g.stroke();

    g.strokeStyle = '#2d3b40';
    g.lineWidth = Math.max(2.5, rx * 0.24);
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-rx * 0.78, -ry * 0.1);
    g.lineTo(rx * 0.65, ry * 0.68);
    g.stroke();

    const ey = -ry * 0.22;
    const ex1 = rx * 0.05, ex2 = rx * 0.5;
    g.strokeStyle = '#223034';
    g.fillStyle = '#223034';
    g.lineWidth = 1.5;

    if (s.cracked) {
      [ex1, ex2].forEach(ex => {
        g.beginPath(); g.arc(ex, ey, Math.max(2.1, rx * 0.16), 0, Math.PI * 2);
        g.fillStyle = '#fff'; g.fill(); g.stroke();
        g.beginPath(); g.arc(ex + 0.5, ey, Math.max(0.9, rx * 0.06), 0, Math.PI * 2);
        g.fillStyle = '#223034'; g.fill();
      });
      g.beginPath();
      g.ellipse((ex1 + ex2) / 2, ey + ry * 0.34, rx * 0.18, ry * 0.15, 0, 0, Math.PI * 2);
      g.fillStyle = '#782626'; g.fill();

      g.strokeStyle = '#333b3e';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(-rx * 0.55, -ry * 0.55);
      g.lineTo(-rx * 0.18, -ry * 0.28);
      g.lineTo(-rx * 0.35, ry * 0.05);
      g.lineTo(rx * 0.05, ry * 0.28);
      g.moveTo(-rx * 0.18, -ry * 0.28);
      g.lineTo(rx * 0.18, -ry * 0.52);
      g.moveTo(rx * 0.28, ry * 0.15);
      g.lineTo(rx * 0.68, -ry * 0.05);
      g.stroke();
    } else if (s.st === 'done') {
      [ex1, ex2].forEach(ex => {
        g.beginPath();
        g.arc(ex, ey + 1.5, Math.max(2, rx * 0.15), Math.PI * 1.1, Math.PI * 1.9);
        g.stroke();
      });
      g.beginPath();
      g.arc((ex1 + ex2) / 2, ey + ry * 0.22, rx * 0.18, 0.15, Math.PI - 0.15);
      g.stroke();
      g.fillStyle = 'rgba(242, 130, 115, 0.45)';
      g.beginPath(); g.arc(ex2 + rx * 0.14, ey + ry * 0.16, rx * 0.11, 0, Math.PI * 2); g.fill();
    } else {
      const blink = s.st === 'idle' && (idleT % 3.6) > 3.46;
      [ex1, ex2].forEach(ex => {
        if (blink) {
          g.beginPath(); g.moveTo(ex - 2, ey); g.lineTo(ex + 2, ey); g.stroke();
        } else {
          g.beginPath(); g.arc(ex, ey, Math.max(1.6, rx * 0.11), 0, Math.PI * 2); g.fill();
        }
      });
      g.beginPath();
      g.arc((ex1 + ex2) / 2, ey + ry * 0.2, rx * 0.16, 0.2, Math.PI - 0.2);
      g.stroke();
    }

    g.restore();
  }

  function getCarPose(s, gm) {
    const { wallX, startX, cabinW } = gm;
    const origHoodW = s.type === 'rigid' ? gm.rigidHoodW : gm.crumpleHoodW;
    const totalW = cabinW + origHoodW;
    const travel = Math.max(20, wallX - (startX + totalW));
    const maxVisCrush = origHoodW * 0.50;
    const visCrush = s.type === 'rigid'
      ? Math.min(3, (s.crush / 0.15) * 3)
      : (s.crush / 0.60) * maxVisCrush;
    const dragOff = (drag.on && s === curSim() && step !== 3) ? Math.max(-8, Math.min(34, drag.dx)) : 0;
    const baseFrontX = startX + totalW + s.driveP * travel + dragOff;
    const frontX = Math.min(wallX, baseFrontX);
    const curHoodW = Math.max(16, origHoodW - visCrush);
    const joinX = frontX - curHoodW;
    const cabinX = joinX - cabinW;
    return { cabinX, joinX, frontX, origHoodW, curHoodW, visCrush, maxVisCrush };
  }

  function drawOrigHoodRef(gm, pose, bodyTop, hoodTop, crushRatio) {
    const { frontX, joinX, origHoodW } = pose;
    const refLeft = frontX - origHoodW;
    const refRight = frontX;
    const al = Math.min(1, crushRatio * 1.8);
    const boxH = 12;
    const refY = Math.max(gm.yTop + (gm.isDual ? 46 : 36), bodyTop - (gm.isDual ? 15 : 22));

    g.save();
    g.globalAlpha = al;

    // Subtle vertical dashed drop guides linking original length & compressed hood
    g.strokeStyle = 'rgba(31, 85, 92, 0.36)';
    g.lineWidth = 1.2;
    g.setLineDash([3, 3]);
    g.beginPath();
    g.moveTo(refLeft, refY + boxH);
    g.lineTo(refLeft, bodyTop);
    g.moveTo(joinX, refY + boxH);
    g.lineTo(joinX, hoodTop);
    g.moveTo(refRight, refY + boxH);
    g.lineTo(refRight, hoodTop + 4);
    g.stroke();

    // Faint shaded portion showing how much length was compressed
    const compW = Math.max(0, joinX - refLeft);
    if (compW > 2) {
      g.fillStyle = 'rgba(47, 127, 193, 0.13)';
      g.fillRect(refLeft, refY, compW, boxH);
    }

    // Faint dashed ghost box showing original uncrushed hood length
    g.fillStyle = 'rgba(54, 131, 141, 0.08)';
    g.beginPath();
    g.moveTo(refLeft, refY + boxH);
    g.lineTo(refLeft, refY);
    g.lineTo(refRight - 6, refY);
    g.lineTo(refRight, refY + 4);
    g.lineTo(refRight, refY + boxH);
    g.closePath();
    g.fill();

    g.strokeStyle = 'rgba(31, 85, 92, 0.56)';
    g.lineWidth = 1.5;
    g.setLineDash([5, 4]);
    g.stroke();

    // Solid base tick under remaining crushed section for direct length contrast
    g.setLineDash([]);
    g.strokeStyle = 'rgba(44, 113, 122, 0.72)';
    g.lineWidth = 2.2;
    g.beginPath();
    g.moveTo(joinX, refY + boxH);
    g.lineTo(refRight, refY + boxH);
    g.stroke();

    // Label (no numbers)
    const lbl = '原本車頭';
    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    const lw = g.measureText(lbl).width;
    const lx = Math.max(8, Math.min(gm.wallX - lw - 6, (refLeft + refRight) / 2 - lw / 2));
    const ly = Math.max(gm.yTop + 16, refY - 5);
    g.fillStyle = 'rgba(244, 248, 248, 0.85)';
    rr(lx - 4, ly - 13, lw + 8, 17, 4);
    g.fill();
    g.fillStyle = '#2d5c63';
    g.textAlign = 'left';
    g.fillText(lbl, lx, ly);
    g.restore();
  }

  function drawCar(s, gm, showCallouts) {
    const { floorY, carH, cabinW } = gm;
    const pose = getCarPose(s, gm);
    const { cabinX, joinX, frontX, curHoodW } = pose;
    const wheelR = Math.max(10, Math.round(carH * 0.21));
    const bodyBot = floorY - wheelR * 0.68;
    const bodyTop = bodyBot - carH * 0.78;
    const hoodTop = bodyBot - carH * 0.43;
    const bob = s.st === 'driving' ? Math.sin(s.wheel * 2) * 1.1 : (s.st === 'idle' && !reduced ? Math.sin(idleT * 3) * 0.6 : 0);

    g.save();
    g.translate(0, bob);

    g.fillStyle = 'rgba(30, 50, 55, 0.16)';
    g.beginPath();
    g.ellipse((cabinX + frontX) / 2, floorY - 1, (frontX - cabinX) * 0.49, Math.max(4, wheelR * 0.25), 0, 0, Math.PI * 2);
    g.fill();

    // 1. PASSENGER CABIN (sturdy, never deforms)
    const cabGrad = g.createLinearGradient(0, bodyTop, 0, bodyBot);
    cabGrad.addColorStop(0, '#2c717a');
    cabGrad.addColorStop(1, '#1b4b52');
    g.fillStyle = cabGrad;
    g.beginPath();
    g.moveTo(cabinX + 8, bodyBot);
    g.lineTo(cabinX + 3, bodyBot - carH * 0.34);
    g.quadraticCurveTo(cabinX + 6, bodyTop, cabinX + cabinW * 0.28, bodyTop);
    g.lineTo(joinX - cabinW * 0.16, bodyTop);
    g.quadraticCurveTo(joinX - 2, bodyTop, joinX + 1, hoodTop);
    g.lineTo(joinX + 1, bodyBot);
    g.closePath();
    g.fill();
    g.strokeStyle = '#14393e';
    g.lineWidth = 1.6;
    g.stroke();

    const winX = cabinX + cabinW * 0.18;
    const winW = cabinW * 0.68;
    const winY = bodyTop + carH * 0.1;
    const winH = carH * 0.38;
    const winGrad = g.createLinearGradient(winX, winY, winX, winY + winH);
    winGrad.addColorStop(0, '#d8f1f6');
    winGrad.addColorStop(1, '#a9dce6');
    g.fillStyle = winGrad;
    rr(winX, winY, winW, winH, 8);
    g.fill();
    g.strokeStyle = '#163f45';
    g.lineWidth = 1.4;
    g.stroke();

    const seatX = winX + winW * 0.2;
    g.fillStyle = '#47656b';
    rr(seatX - 4, winY + winH * 0.28, 7, winH * 0.7, 3);
    g.fill();

    const eggRx = Math.max(7, Math.min(winW * 0.24, winH * 0.34));
    const eggRy = eggRx * 1.28;
    const eggCx = winX + winW * 0.5;
    const eggCy = winY + winH - eggRy * 0.92;
    drawEgg(eggCx, eggCy, eggRx, eggRy, s);

    g.strokeStyle = '#25393d';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(winX + winW - 5, winY + winH - 2);
    g.lineTo(winX + winW - 12, winY + winH * 0.56);
    g.stroke();

    g.strokeStyle = 'rgba(255,255,255,0.55)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(winX + 6, winY + winH - 5);
    g.lineTo(winX + 16, winY + 5);
    g.stroke();

    // 2. CAR FRONT / HOOD
    const isRigid = s.type === 'rigid';
    const crushRatio = isRigid ? 0 : Math.min(1, s.crush / 0.60);
    const hoodH = bodyBot - hoodTop;

    g.save();
    if (isRigid) {
      const hGrad = g.createLinearGradient(0, hoodTop, 0, bodyBot);
      hGrad.addColorStop(0, '#78858d');
      hGrad.addColorStop(0.45, '#59656d');
      hGrad.addColorStop(1, '#3e484f');
      g.fillStyle = hGrad;
      g.beginPath();
      g.moveTo(joinX, bodyBot);
      g.lineTo(joinX, hoodTop);
      g.lineTo(frontX - 6, hoodTop + 2);
      g.quadraticCurveTo(frontX, hoodTop + 4, frontX, hoodTop + 11);
      g.lineTo(frontX, bodyBot);
      g.closePath();
      g.fill();
      g.strokeStyle = '#2b3338';
      g.lineWidth = 1.8;
      g.stroke();

      g.fillStyle = '#333c42';
      rr(frontX - 6, hoodTop + 4, 6, hoodH - 6, 2);
      g.fill();
      g.fillStyle = '#b9c5cc';
      const cols = Math.max(2, Math.floor(curHoodW / 18));
      for (let c = 0; c < cols; c++) {
        const rx = joinX + 8 + c * ((curHoodW - 18) / Math.max(1, cols - 1));
        [hoodTop + 8, bodyBot - 8].forEach(ry => {
          g.beginPath(); g.arc(rx, ry, 2, 0, Math.PI * 2); g.fill();
        });
      }
    } else {
      // Crumple hood: same teal color as car body, compresses to half length with 3-4 accordion folds & lifted hood edge
      const clamp01 = v => Math.max(0, Math.min(1, v));
      const f3 = clamp01(crushRatio * 2.2);
      const f2 = clamp01(crushRatio * 2.2 - 0.35);
      const f1 = clamp01(crushRatio * 2.2 - 0.70);
      const f0 = clamp01(crushRatio * 2.2 - 1.00);
      const amp = Math.min(6.5, hoodH * 0.19);
      const lift = Math.min(7.5, hoodH * 0.22);

      // Accordion top contour points (4 crisp pleats + slightly upturned front hood lid edge)
      const pts = [
        [joinX, hoodTop],
        [joinX + curHoodW * 0.16, hoodTop - lift * 0.52 * f0],
        [joinX + curHoodW * 0.31, hoodTop + 0.8 + amp * 0.62 * f1],
        [joinX + curHoodW * 0.47, hoodTop + 1.2 - lift * 0.92 * f1],
        [joinX + curHoodW * 0.61, hoodTop + 2.0 + amp * 0.65 * f2],
        [joinX + curHoodW * 0.76, hoodTop + 2.5 - lift * 0.82 * f2],
        [joinX + curHoodW * 0.88, hoodTop + 3.5 + amp * 0.45 * f3],
        [frontX - 1.5, hoodTop + 5.5 - lift * 0.95 * f3]
      ];
      const noseTopY = hoodTop + 10;

      const hGrad = g.createLinearGradient(0, hoodTop - lift, 0, bodyBot);
      hGrad.addColorStop(0, '#3e8f9a');
      hGrad.addColorStop(0.5, '#2c717a');
      hGrad.addColorStop(1, '#1d5259');
      g.fillStyle = hGrad;

      g.beginPath();
      g.moveTo(joinX, bodyBot);
      g.lineTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
      g.lineTo(frontX, noseTopY);
      g.lineTo(frontX, bodyBot);
      g.closePath();
      g.fill();

      // Subtle shaded accordion pleats on the side panel of the hood
      g.save();
      g.clip();
      for (let i = 1; i < pts.length - 1; i++) {
        const px = pts[i][0], py = pts[i][1];
        const nx = pts[i + 1][0], ny = pts[i + 1][1];
        const isRidge = i % 2 === 1;
        const pStrength = i <= 2 ? f1 : (i <= 4 ? f2 : f3);
        if (pStrength > 0.04) {
          g.fillStyle = isRidge
            ? `rgba(170, 232, 238, ${0.22 * pStrength})`
            : `rgba(12, 42, 46, ${0.26 * pStrength})`;
          g.beginPath();
          g.moveTo(px, py);
          g.lineTo(nx, ny);
          g.lineTo(nx - 2, bodyBot);
          g.lineTo(px - 2, bodyBot);
          g.closePath();
          g.fill();
        }
      }
      if (s.hoodGlow > 0.04) {
        g.fillStyle = `rgba(72, 165, 240, ${s.hoodGlow * 0.36})`;
        g.fillRect(joinX, hoodTop - 14, curHoodW + 6, hoodH + 20);
      }
      g.restore();

      // Outer silhouette stroke
      g.strokeStyle = '#14393e';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(joinX, bodyBot);
      g.lineTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
      g.lineTo(frontX, noseTopY);
      g.lineTo(frontX, bodyBot);
      g.closePath();
      g.stroke();

      // Slightly lifted front hood lid shadow gap
      if (f3 > 0.15) {
        g.fillStyle = '#122e33';
        g.beginPath();
        g.moveTo(pts[6][0], pts[6][1] + 1);
        g.lineTo(pts[7][0], pts[7][1] + 1);
        g.lineTo(frontX - 1, noseTopY + 1);
        g.closePath();
        g.fill();
      }

      // 3-4 distinct accordion fold crease lines (faint before crash, crisp ridges during/after crash)
      const foldIdx = [1, 2, 3, 5];
      foldIdx.forEach((fi, k) => {
        const fx = pts[fi][0], fy = pts[fi][1];
        const act = k === 0 ? f0 : (k === 1 ? f1 : (k === 2 ? f2 : f3));
        const zig = (k % 2 === 0 ? 1 : -1) * (1.8 + act * 3.4);
        g.strokeStyle = `rgba(16, 48, 53, ${0.22 + act * 0.62})`;
        g.lineWidth = 1.2 + act * 0.85;
        g.beginPath();
        g.moveTo(fx, fy + 1);
        g.lineTo(fx + zig, hoodTop + hoodH * 0.36);
        g.lineTo(fx - zig * 0.7, hoodTop + hoodH * 0.68);
        g.lineTo(fx, bodyBot - 3);
        g.stroke();
        if (act > 0.12) {
          g.strokeStyle = `rgba(195, 240, 245, ${0.42 * act})`;
          g.lineWidth = 1;
          g.beginPath();
          g.moveTo(fx + 1.5, fy + 2);
          g.lineTo(fx + zig + 1.5, hoodTop + hoodH * 0.36);
          g.lineTo(fx - zig * 0.7 + 1.5, hoodTop + hoodH * 0.68);
          g.stroke();
        }
      });

      // Headlight & front bumper so car front stays unmistakable
      g.fillStyle = '#fff5be';
      g.strokeStyle = '#163f45';
      g.lineWidth = 1;
      g.beginPath();
      g.ellipse(frontX - 3.5, noseTopY + hoodH * 0.24, 3.2, Math.max(4, hoodH * 0.16), 0, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.fillStyle = '#475c61';
      rr(frontX - 5, bodyBot - 8, 6, 8, 2);
      g.fill();
    }
    g.restore();

    g.strokeStyle = '#14393e';
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(joinX, hoodTop); g.lineTo(joinX, bodyBot); g.stroke();

    const rwx = cabinX + cabinW * 0.34;
    const fwx = Math.min(frontX - wheelR * 0.9, joinX + Math.max(wheelR * 0.7, curHoodW * 0.52));
    [rwx, fwx].forEach(wx => {
      const wy = floorY - wheelR;
      g.fillStyle = '#2b3539';
      g.beginPath(); g.arc(wx, wy, wheelR, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#dce4e7';
      g.beginPath(); g.arc(wx, wy, wheelR * 0.54, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#68787e';
      g.lineWidth = 1.6;
      for (let k = 0; k < 4; k++) {
        const a = s.wheel + (k * Math.PI) / 2;
        g.beginPath();
        g.moveTo(wx, wy);
        g.lineTo(wx + Math.cos(a) * wheelR * 0.5, wy + Math.sin(a) * wheelR * 0.5);
        g.stroke();
      }
      g.fillStyle = '#2b3539';
      g.beginPath(); g.arc(wx, wy, wheelR * 0.16, 0, Math.PI * 2); g.fill();
    });

    if (s.st === 'idle' && step !== 3 && phase === 'ready') {
      const shift = reduced ? 0 : Math.sin(idleT * 4.2) * 5;
      const ax = frontX + 10 + shift;
      const ay = hoodTop + hoodH * 0.5;
      if (ax + 40 < gm.wallX) {
        g.save();
        g.fillStyle = '#2f7fc1';
        g.strokeStyle = '#2f7fc1';
        g.lineWidth = 3;
        g.lineCap = 'round';
        g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + 22, ay); g.stroke();
        g.beginPath();
        g.moveTo(ax + 24, ay); g.lineTo(ax + 15, ay - 6); g.lineTo(ax + 15, ay + 6);
        g.closePath(); g.fill();
        g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
        g.textAlign = 'left';
        g.fillText('向右推！', ax - 4, ay - 12);
        g.restore();
      }
    }

    if (showCallouts && !seenCallout && s.st === 'idle') {
      g.save();
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      const drawTag = (tx, ty, targetX, targetY, label) => {
        const tw = g.measureText(label).width + 14;
        const bx = Math.max(6, Math.min(gm.wallX - tw - 6, tx - tw / 2));
        const by = Math.max(gm.yTop + 8, ty - 22);
        g.strokeStyle = '#1f555c';
        g.lineWidth = 1.5;
        g.beginPath(); g.moveTo(bx + tw / 2, by + 22); g.lineTo(targetX, targetY); g.stroke();
        g.fillStyle = '#ffffff';
        rr(bx, by, tw, 24, 7); g.fill();
        g.strokeStyle = '#1f555c'; g.stroke();
        g.fillStyle = '#1f3436';
        g.fillText(label, bx + tw / 2, by + 17);
      };
      drawTag(cabinX + cabinW * 0.45, bodyTop - 16, cabinX + cabinW * 0.5, bodyTop + 2, '乘客坐的地方');
      drawTag(joinX + curHoodW * 0.55, hoodTop - 22, joinX + curHoodW * 0.5, hoodTop + 4, '車頭');
      g.restore();
    }

    g.restore();

    // Dashed reference of original uncrushed hood length next to the shortened hood
    // Shown after the 「匡啷！」 pop has faded, so the two texts never overlap.
    if (!isRigid && crushRatio > 0.08 && !s.pop) {
      drawOrigHoodRef(gm, pose, bodyTop, hoodTop, crushRatio);
    }

    return {
      cabinX, joinX, frontX,
      eggX: cabinX + cabinW * 0.52,
      eggY: bodyTop + carH * 0.3,
      hoodX: joinX + curHoodW * 0.5,
      hoodY: hoodTop + hoodH * 0.48,
      bodyTop, bodyBot
    };
  }

  function drawEffects(s, gm, pts) {
    if (s.st === 'driving') {
      g.save();
      g.strokeStyle = 'rgba(47, 127, 193, 0.45)';
      g.lineWidth = 2;
      g.lineCap = 'round';
      for (let i = 0; i < 4; i++) {
        const ly = pts.bodyTop + 12 + i * ((pts.bodyBot - pts.bodyTop - 16) / 3);
        const len = 18 + ((i * 13) % 18);
        const lx = pts.cabinX - 8 - ((idleT * 180 + i * 23) % 24);
        if (lx - len > 4) {
          g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx - len, ly); g.stroke();
        }
      }
      g.restore();
    }

    if (s.st === 'impact' || (s.st === 'done' && s.dots.length > 0)) {
      g.save();
      g.strokeStyle = 'rgba(47, 127, 193, 0.4)';
      g.lineWidth = 2;
      g.setLineDash([4, 4]);
      const isR = s.type === 'rigid';
      const sx = pts.frontX - 4, sy = pts.hoodY;
      const ex = isR ? pts.eggX : pts.hoodX;
      const ey = isR ? pts.eggY : pts.hoodY;
      const cx = (sx + ex) / 2, cy = Math.min(sy, ey) - (isR ? 22 : 12);
      g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(cx, cy, ex, ey); g.stroke();
      g.restore();
    }

    if (s.dots.length) {
      g.save();
      for (const d of s.dots) {
        const sx = pts.frontX - 4, sy = pts.hoodY;
        const ex = d.toEgg ? pts.eggX : pts.hoodX;
        const ey = d.toEgg ? pts.eggY : pts.hoodY;
        const cx = (sx + ex) / 2, cy = (sy + ey) / 2 + d.arc;
        const u = 1 - d.p;
        const px = u * u * sx + 2 * u * d.p * cx + d.p * d.p * ex;
        const py = u * u * sy + 2 * u * d.p * cy + d.p * d.p * ey;
        const al = Math.sin(d.p * Math.PI);
        g.globalAlpha = al * 0.45;
        g.fillStyle = '#2f7fc1';
        g.beginPath(); g.arc(px, py, d.sz * 2.1, 0, Math.PI * 2); g.fill();
        g.globalAlpha = al;
        g.fillStyle = '#73c2ff';
        g.beginPath(); g.arc(px, py, d.sz, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(px, py, d.sz * 0.45, 0, Math.PI * 2); g.fill();
      }
      g.restore();
    }

    if (s.sparks.length) {
      g.save();
      for (const sp of s.sparks) {
        g.globalAlpha = Math.max(0, 1 - sp.life / sp.max);
        g.fillStyle = sp.col;
        g.beginPath();
        g.arc(gm.wallX + sp.x, pts.hoodY + sp.y, sp.sz, 0, Math.PI * 2);
        g.fill();
      }
      g.restore();
    }

    if (s.pop) {
      const p = s.pop.t / s.pop.dur;
      const sc = p < 0.18 ? 0.4 + (p / 0.18) * 0.85 : 1.25 - (p - 0.18) * 0.25;
      const al = p > 0.65 ? Math.max(0, 1 - (p - 0.65) / 0.35) : 1;
      const px = Math.min(gm.wallX - 38, pts.frontX - 10);
      const py = Math.max(gm.yTop + 34, pts.bodyTop - (s.pop.big ? 6 : 24));
      g.save();
      g.translate(px, py);
      g.scale(sc, sc);
      g.globalAlpha = al;
      const fs = s.pop.big ? 28 : 23;
      g.font = `900 ${fs}px system-ui, "Noto Sans TC", sans-serif`;
      g.textAlign = 'center';
      g.lineJoin = 'round';
      g.lineWidth = 5;
      g.strokeStyle = '#ffffff';
      g.strokeText(s.pop.txt, 0, 0);
      g.fillStyle = s.pop.big ? '#d93d32' : '#1f555c';
      g.fillText(s.pop.txt, 0, 0);
      g.restore();
    }
  }

  function drawImpactBar(x, y, barW, ratio) {
    g.save();
    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    g.fillStyle = '#1f3436';
    g.textAlign = 'left';
    g.fillText('乘客受到的衝擊', x, y + 13);
    const by = y + 19;
    const bh = 12;
    g.fillStyle = '#e7eef0';
    rr(x, by, barW, bh, 6); g.fill();
    g.strokeStyle = '#c5d6da';
    g.lineWidth = 1;
    g.stroke();
    const fillW = Math.max(0, Math.min(barW, barW * ratio));
    if (fillW > 2) {
      const bg = g.createLinearGradient(x, by, x + barW, by);
      bg.addColorStop(0, '#eb6a5b');
      bg.addColorStop(1, '#d63a2e');
      g.fillStyle = bg;
      rr(x, by, fillW, bh, 6);
      g.fill();
    }
    g.restore();
  }

  function drawMarkBadge(x, y, txt, cracked) {
    g.save();
    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    const w = g.measureText(txt).width + 20;
    g.fillStyle = cracked ? 'rgba(253, 236, 234, 0.92)' : 'rgba(230, 245, 241, 0.92)';
    g.strokeStyle = cracked ? '#e06c60' : '#4fa889';
    g.lineWidth = 1.4;
    rr(x, y, w, 26, 8); g.fill(); g.stroke();
    g.fillStyle = '#1f3436';
    g.textAlign = 'left';
    g.fillText(txt, x + 10, y + 18);
    g.restore();
    return w;
  }

  function markBadgeWidth(txt) {
    g.save();
    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    const w = g.measureText(txt).width + 20;
    g.restore();
    return w;
  }

  function render() {
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);

    if (step === 3) {
      const laneH = H / 2;
      dual.forEach((s, idx) => {
        const yTop = idx * laneH;
        const gm = laneGeom(yTop, laneH, true);
        g.save();
        g.beginPath(); g.rect(0, yTop, W, laneH); g.clip();
        if (s.shake > 0.2 && !reduced) {
          g.translate((Math.random() - 0.5) * s.shake, (Math.random() - 0.5) * s.shake);
        }
        drawFacility(gm, true);
        const pts = drawCar(s, gm, false);
        drawEffects(s, gm, pts);

        const tag = idx === 0 ? '硬車頭' : '變形車頭';
        g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
        const tw = g.measureText(tag).width + 18;
        g.fillStyle = idx === 0 ? '#4a565e' : '#1f555c';
        rr(8, yTop + 8, tw, 25, 8); g.fill();
        g.fillStyle = '#fff';
        g.textAlign = 'left';
        g.fillText(tag, 17, yTop + 25);

        const barX = 16 + tw;
        const maxBarW = Math.max(70, Math.min(200, gm.wallX - barX - 12));
        const ratio = Math.min(0.95, s.impact / 690);
        drawImpactBar(barX, yTop + 5, maxBarW, ratio);
        g.restore();
      });

      g.strokeStyle = '#9bb0b5';
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();
    } else {
      const s = curSim();
      const gm = laneGeom(0, H, false);
      g.save();
      if (s.shake > 0.2 && !reduced) {
        g.translate((Math.random() - 0.5) * s.shake, (Math.random() - 0.5) * s.shake);
      }
      drawFacility(gm, false);
      const pts = drawCar(s, gm, step === 1);
      drawEffects(s, gm, pts);
      g.restore();

      // Result badges: measured with their own font so they never overlap; wrap to a second row if needed.
      let mx = 10, my = 10;
      if (marks[1]) {
        mx += drawMarkBadge(mx, my, '① 硬車頭：蛋殼裂開', true) + 8;
      }
      if (marks[2]) {
        const t2 = '② 變形車頭：蛋完好';
        if (mx > 10 && mx + markBadgeWidth(t2) > gm.wallX - 8) { mx = 10; my += 32; }
        drawMarkBadge(mx, my, t2, false);
      }
    }
  }

  function layout() {
    const cw = Math.max(280, Math.floor(lab.clientWidth - 26));
    lab.classList.toggle('wide', lab.clientWidth >= 560);
    const narrow = cw < 560;
    W = cw;
    if (narrow) {
      H = step === 3
        ? Math.max(360, Math.min(500, Math.round(cw / 0.88)))
        : Math.max(275, Math.min(440, Math.round(cw / 1.2)));
    } else {
      H = Math.max(240, Math.min(520, Math.round(cw / 2.2)));
    }
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    cv.style.height = H + 'px';
    render();
  }

  const ro = new ResizeObserver(() => { if (!destroyed) layout(); });
  ro.observe(lab);

  function ptX(e) {
    const r = cv.getBoundingClientRect();
    return ((e.clientX - r.left) / r.width) * W;
  }

  cv.addEventListener('pointerdown', e => {
    if (step === 3) return;
    const s = curSim();
    if (s.st !== 'idle') return;
    const gm = laneGeom(0, H, false);
    const pose = getCarPose(s, gm);
    const x = ptX(e);
    if (x >= pose.cabinX - 24 && x <= pose.frontX + 36) {
      drag = { on: true, id: e.pointerId, sx: x, dx: 0 };
      cv.setPointerCapture(e.pointerId);
      cv.classList.add('drag');
      e.preventDefault();
    }
  }, { signal: ctx.signal });

  cv.addEventListener('pointermove', e => {
    if (!drag.on || e.pointerId !== drag.id) return;
    drag.dx = ptX(e) - drag.sx;
  }, { signal: ctx.signal });

  function endDrag(e) {
    if (!drag.on || e.pointerId !== drag.id) return;
    const pushed = drag.dx >= 12;
    drag.on = false;
    cv.classList.remove('drag');
    try { cv.releasePointerCapture(e.pointerId); } catch {}
    if (pushed) launch(false);
  }
  cv.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  cv.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  stBtns.forEach(b => b.addEventListener('click', () => {
    playSfx('click');
    setStep(+b.dataset.step);
  }, { signal: ctx.signal }));

  optBtns.forEach(b => b.addEventListener('click', () => {
    playSfx('click');
    guesses[step] = b.dataset.g;
    if (phase === 'guess') phase = 'ready';
    updateUI();
  }, { signal: ctx.signal }));

  runBtn.addEventListener('click', () => { if (phase === 'guess') return; launch(false); }, { signal: ctx.signal });
  slowBtn.addEventListener('click', () => launch(true), { signal: ctx.signal });
  retryBtn.addEventListener('click', () => {
    playSfx('click');
    const s = curSim();
    resetSim(s);
    phase = guesses[step] ? 'ready' : 'guess';
    updateUI();
  }, { signal: ctx.signal });

  prevBtn.addEventListener('click', () => { playSfx('click'); setStep(step - 1); }, { signal: ctx.signal });
  nextBtn.addEventListener('click', () => { playSfx('click'); setStep(step + 1); }, { signal: ctx.signal });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      syncMute();
    }
  }, { signal: ctx.signal });

  function onKey(e) {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.code === 'Space' || e.key === ' ') {
      if (e.target && e.target.tagName === 'BUTTON') return;
      e.preventDefault();
      if (phase === 'guess') return;
      launch(step === 3);
    } else if (e.key === '1') {
      e.preventDefault();
      setStep(1);
    } else if (e.key === '2') {
      e.preventDefault();
      setStep(2);
    }
  }
  lab.addEventListener('keydown', onKey, { signal: ctx.signal });

  ctx.onTick(dtMs => {
    if (destroyed) return;
    const dt = Math.min(dtMs || 16.67, 50) / 1000;
    idleT += dt;
    if (!posterFreeze) {
      if (step === 3) {
        stepCar(dual[0], dt, SLOW_MUL, true);
        stepCar(dual[1], dt, SLOW_MUL, true);
        if (dual[0].st === 'done' && dual[1].st === 'done') phase = 'done';
        else if (dual[0].st === 'impact' || dual[1].st === 'impact') phase = 'impact';
      } else {
        const s = curSim();
        const prev = s.st;
        stepCar(s, dt, slowMode ? SLOW_MUL : 1, true);
        if (s.st === 'impact') {
          phase = 'impact';
          if (step === 1) seenCallout = true;
        } else if (prev !== 'done' && s.st === 'done') {
          phase = 'done';
          doneSteps[step] = true;
          marks[step] = true;
          seenCallout = true;
          updateUI();
        }
      }
    }
    render();
  });

  function setupPoster() {
    posterFreeze = true;
    step = 3;
    activeFront = 'crumple';
    phase = 'impact';
    doneSteps[1] = doneSteps[2] = doneSteps[3] = true;
    resetSim(dual[0]);
    resetSim(dual[1]);

    const r = dual[0];
    r.st = 'done'; r.driveP = 1; r.crush = 0.15; r.impact = Math.round(r.decel);
    r.cracked = true; r.eggPitch = 0.48; r.eggGlow = 0.85;
    r.pop = { txt: '磅！', t: 0.28, dur: 1.15, big: true };
    for (let i = 0; i < 6; i++) r.dots.push({ p: 0.18 + i * 0.13, spd: 1, toEgg: true, arc: -20 + (i % 2) * 8, sz: 4.5 });

    const c = dual[1];
    c.st = 'impact'; c.driveP = 1; c.crush = 0.54; c.impact = Math.round(c.decel);
    c.cracked = false; c.eggPitch = 0.15; c.hoodGlow = 0.9;
    c.pop = { txt: '匡啷！', t: 0.3, dur: 1.35, big: false };
    for (let i = 0; i < 6; i++) c.dots.push({ p: 0.16 + i * 0.13, spd: 1, toEgg: false, arc: 14 - (i % 2) * 8, sz: 4.5 });

    updateUI();
  }

  function getState() {
    const s = curSim();
    return {
      step,
      phase,
      front: s.type,
      crushLength: +s.crush.toFixed(3),
      passengerImpact: s.impact,
      eggCracked: s.cracked
    };
  }

  const api = {
    setStep,
    setParam,
    run: () => launch(step === 3),
    state: getState
  };
  (window.__labs ||= {}).crumple = api;

  function reset() {
    posterFreeze = false;
    guesses[1] = guesses[2] = null;
    doneSteps[1] = doneSteps[2] = doneSteps[3] = false;
    marks[1] = marks[2] = false;
    seenCallout = false;
    slowMode = false;
    resetSim(sim1);
    resetSim(sim2);
    resetSim(dual[0]);
    resetSim(dual[1]);
    step = 1;
    activeFront = 'rigid';
    phase = 'guess';
    stopAudio();
    updateUI();
    layout();
  }

  function destroy() {
    destroyed = true;
    ro.disconnect();
    stopAudio();
    if (window.__labs && window.__labs.crumple === api) delete window.__labs.crumple;
  }

  if (ctx.shot === 'poster') setupPoster();
  else updateUI();
  layout();

  return { reset, destroy };
}
