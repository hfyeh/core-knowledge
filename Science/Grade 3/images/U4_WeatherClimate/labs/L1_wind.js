export const css = ".lab{--bg-page:#f4f8f8;--bg-card:#ffffff;--border-card:#d7e6e8;--text-main:#1f3436;--text-sub:#5e7376;--brand:#1f555c;--brand-light:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text-main);background:var(--bg-page);border:1px solid var(--border-card);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:4px;flex:1;min-width:0}.ck-ui-tabs .ck-ui-tab{flex:1 1 auto;min-width:0;white-space:nowrap}@media (max-width:520px){.ck-ui-tabs .ck-ui-tab{padding:7px 4px;font-size:12px}}.ck-ui-tab{min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:4px}.ck-ui-icon{min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{width:100%;background:var(--bg-card);border:1px solid var(--border-card);border-radius:var(--radius);overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-panels{display:grid;grid-template-columns:1.15fr 1fr;gap:10px;align-items:stretch}@media (max-width:559px){.lab-panels{grid-template-columns:1fr}}.lab-card{background:var(--bg-card);border:1px solid var(--border-card);border-radius:var(--radius);padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-prompt{font-size:16px;font-weight:700;line-height:1.5;margin:0;color:var(--text-main)}.lab-desc{font-size:15px;line-height:1.55;margin:4px 0 0 0;color:var(--text-main)}.lab-quote{margin:6px 0 0 0;padding:8px 10px;background:var(--brand-light);border-left:3px solid var(--brand);border-radius:6px;font-size:14px;line-height:1.5;color:var(--brand)}.lab-choices{display:flex;flex-direction:column;gap:8px;margin-top:6px}.ck-ui-choice{width:100%;min-height:44px;display:flex;align-items:center;justify-content:flex-start;gap:8px}.lab-ctrl-group{display:flex;flex-direction:column;gap:8px}.lab-ctrl-row{display:flex;flex-wrap:wrap;gap:8px}.lab-ctrl-row .ck-ui-op,.lab-ctrl-row .ck-ui-sec{flex:1 1 110px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:4px}.ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;margin-top:auto}.ck-ui-prev,.ck-ui-next{min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:4px}.lab-hidden{display:none !important}";
export const html = "<div class=\"lab\"><div class=\"lab-header\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 氣球放氣</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 高壓→低壓</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 讓風變強</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"風從哪裡來互動實驗畫面\"></canvas></div><div class=\"lab-panels\"><div class=\"lab-card\" data-msg-card><div><p class=\"lab-prompt\" data-prompt></p><p class=\"lab-desc\" data-desc></p><div class=\"lab-quote lab-hidden\" data-quote></div><div class=\"lab-choices\" data-choices></div></div></div><div class=\"lab-card\" data-ctrl-card><div class=\"lab-ctrl-group\" data-ops></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const canvas = root.querySelector('.lab-canvas');
  const g = canvas.getContext('2d');
  const stageEl = root.querySelector('.lab-stage');
  const tabEls = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const promptEl = root.querySelector('[data-prompt]');
  const descEl = root.querySelector('[data-desc]');
  const quoteEl = root.querySelector('[data-quote]');
  const choicesEl = root.querySelector('[data-choices]');
  const opsEl = root.querySelector('[data-ops]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEPS = {
    1: {
      question: '先猜一猜：把吹大的氣球放開，空氣會往哪裡跑？',
      choices: [
        { icon: '⬅️', text: '往氣球裡面跑' },
        { icon: '➡️', text: '從氣球裡往外跑' },
        { icon: '🛑', text: '不會動' }
      ],
      correct: 1,
      actHint: '按「放開氣球」（或點氣球、按空白鍵），觀察空氣往哪裡跑！',
      resultCorrect: '猜對了！氣球裡的空氣往外噴出，氣球往反方向飛了一小段。',
      resultWrong: '再看仔細一點！氣球裡的空氣往外噴出，氣球往反方向飛了一小段。',
      quote: '課本說：「氣球內部的空氣具有較高的壓力，使得氣球在風力的推動下四處亂飛。」'
    },
    2: {
      question: '先猜一猜：左邊氣壓高、右邊氣壓低，風會往哪邊吹？',
      choices: [
        { icon: '➡️', text: '從左吹到右' },
        { icon: '⬅️', text: '從右吹到左' },
        { icon: '🍃', text: '不會有風' }
      ],
      correct: 0,
      actHint: '調整左右打氣筒，再按「打開中間」（或按空白鍵），看看風往哪邊吹！',
      resultCorrect: '猜對了！空氣從左邊高氣壓流向右邊低氣壓，產生了風。',
      resultWrong: '看看風向袋和旗子！空氣從左邊高氣壓流向右邊低氣壓。',
      quote: '課本說：「風從高氣壓區域吹向低氣壓區域。」'
    },
    3: {
      question: '先猜一猜：怎樣才能讓風變得最強？',
      choices: [
        { icon: '⚖️', text: '兩邊氣壓一樣' },
        { icon: '⚡', text: '一邊非常高、一邊非常低' },
        { icon: '🔽', text: '兩邊都很低' }
      ],
      correct: 1,
      actHint: '調整左右兩邊的氣壓，觀察中間風速計的變化！',
      resultStrong: '太棒了！氣壓差越大，風越強！',
      resultTryMore: '試試讓兩邊差更多，看看風速計會不會變成「強風」！',
      quote: '課本說：「當強高氣壓遇到強低氣壓……風力就會增強。」'
    }
  };

  const LEVEL_COUNTS = [0, 12, 24, 36, 48, 60];
  const POOL_PER_SIDE = 60;
  const BALLOON_INIT_INSIDE = 56;
  const BALLOON_MIN_INSIDE = 4;
  const BALLOON_OUTSIDE = 24;

  let seed = 20260303;
  function rand() {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  let cssW = 640;
  let cssH = 360;
  let dpr = 1;

  const state = {
    step: 1,
    phase: 'guess',
    choice: -1,
    left: 5,
    right: 1,
    leftCount: 60,
    rightCount: 12,
    gateOpen: false,
    flow: 0,
    windLevel: 0,
    windSpeed: 0,
    transferAcc: 0,
    balloonReleased: false,
    balloonX: 0,
    balloonVx: 0,
    balloonScale: 1,
    balloonAcc: 0,
    time: 0,
    anemAngle: 0,
    streamPhase: 0,
    popups: [],
    step3PeakStrong: false,
    particles: []
  };

  let windGain = null;
  let windFilter = null;
  let audioReady = false;

  function initAudio() {
    if (audioReady || !ctx.audio || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      const bufSize = ac.sampleRate * 2;
      const buf = ac.createBuffer(1, bufSize, ac.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < bufSize; i++) {
        const w = Math.random() * 2 - 1;
        data[i] = (last + 0.04 * w) / 1.04;
        last = data[i];
        data[i] *= 3.2;
      }
      const src = ac.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      windFilter = ac.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 320;
      windFilter.Q.value = 1.6;

      windGain = ac.createGain();
      windGain.gain.value = 0;

      src.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(ac.destination);
      src.start();
      audioReady = true;
    } catch (_) {}
  }

  function updateWindAudio(speedAbs) {
    if (!ctx.audio || !ctx.audio.context || !ctx.audio.enabled) {
      if (windGain && ctx.audio && ctx.audio.context) {
        windGain.gain.setTargetAtTime(0, ctx.audio.context.currentTime, 0.05);
      }
      return;
    }
    initAudio();
    if (!windGain || !windFilter) return;
    const ac = ctx.audio.context;
    const targetGain = speedAbs > 0.02 ? Math.min(0.18, speedAbs * 0.16) : 0;
    const targetFreq = 240 + speedAbs * 460;
    windGain.gain.setTargetAtTime(targetGain, ac.currentTime, 0.08);
    windFilter.frequency.setTargetAtTime(targetFreq, ac.currentTime, 0.08);
  }

  function playBlip(freq, dur, vol) {
    if (!ctx.audio || !ctx.audio.context || !ctx.audio.enabled) return;
    try {
      const ac = ctx.audio.context;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ac.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, ac.currentTime + dur);
      gain.gain.setValueAtTime(vol, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + dur);
    } catch (_) {}
  }

  function addPopup(text, x, y, rise) {
    if (reducedMotion) return;
    state.popups.push({ text, x, y, rise: rise || 0, age: 0, maxAge: 1.05 });
  }

  function buildBalloonParticles() {
    seed = 10101;
    state.particles = [];
    for (let i = 0; i < BALLOON_INIT_INSIDE; i++) {
      const ang = rand() * Math.PI * 2;
      const rad = Math.sqrt(rand()) * 0.85;
      state.particles.push({
        zone: 'balloon',
        fromBalloon: true,
        jetAge: 0,
        nx: Math.cos(ang) * rad,
        ny: Math.sin(ang) * rad,
        vx: (rand() - 0.5) * 1.6,
        vy: (rand() - 0.5) * 1.6
      });
    }
    for (let i = 0; i < BALLOON_OUTSIDE; i++) {
      state.particles.push({
        zone: 'outside',
        fromBalloon: false,
        jetAge: 0,
        nx: rand(),
        ny: rand(),
        vx: (rand() - 0.5) * 1.2,
        vy: (rand() - 0.5) * 1.2
      });
    }
  }

  function buildChamberParticles(leftLvl, rightLvl) {
    seed = 20202 + leftLvl * 31 + rightLvl * 97;
    state.particles = [];
    const lTarget = LEVEL_COUNTS[leftLvl];
    const rTarget = LEVEL_COUNTS[rightLvl];
    state.leftCount = lTarget;
    state.rightCount = rTarget;
    for (let i = 0; i < POOL_PER_SIDE; i++) {
      const inBox = i < lTarget;
      state.particles.push({
        side: 'L',
        inBox,
        crossing: false,
        crossProg: 0,
        crossFrom: 'L',
        nx: 0.08 + rand() * 0.84,
        ny: 0.08 + rand() * 0.84,
        vx: (rand() - 0.5) * 1.5,
        vy: (rand() - 0.5) * 1.5
      });
    }
    for (let i = 0; i < POOL_PER_SIDE; i++) {
      const inBox = i < rTarget;
      state.particles.push({
        side: 'R',
        inBox,
        crossing: false,
        crossProg: 0,
        crossFrom: 'R',
        nx: 0.08 + rand() * 0.84,
        ny: 0.08 + rand() * 0.84,
        vx: (rand() - 0.5) * 1.5,
        vy: (rand() - 0.5) * 1.5
      });
    }
  }

  function countChamberParticles() {
    let l = 0;
    let r = 0;
    for (let i = 0; i < state.particles.length; i++) {
      const p = state.particles[i];
      if (!p.inBox) continue;
      if (p.side === 'L') l++;
      else r++;
    }
    state.leftCount = l;
    state.rightCount = r;
    return { l, r };
  }

  function syncLevelsFromParticles() {
    const { l, r } = countChamberParticles();
    state.left = Math.max(1, Math.min(5, Math.round(l / 12)));
    state.right = Math.max(1, Math.min(5, Math.round(r / 12)));
  }

  function getPassageCenterY() {
    const compact = cssW < 450;
    const groundY = cssH - 64;
    const boxTop = compact ? 68 : 74;
    const boxH = groundY - boxTop;
    return boxTop + boxH * 0.55;
  }

  function initStep(stepNum, keepPhase) {
    state.step = stepNum;
    if (!keepPhase) {
      state.phase = 'guess';
      state.choice = -1;
    }
    state.popups = [];
    state.flow = 0;
    state.windLevel = 0;
    state.windSpeed = 0;
    state.transferAcc = 0;
    updateWindAudio(0);

    if (stepNum === 1) {
      state.left = 5;
      state.right = 1;
      state.gateOpen = false;
      state.balloonReleased = false;
      state.balloonX = 0;
      state.balloonVx = 0;
      state.balloonScale = 1;
      state.balloonAcc = 0;
      buildBalloonParticles();
    } else if (stepNum === 2) {
      state.left = 5;
      state.right = 1;
      state.gateOpen = false;
      buildChamberParticles(5, 1);
    } else if (stepNum === 3) {
      state.left = 3;
      state.right = 3;
      state.gateOpen = true;
      state.step3PeakStrong = false;
      buildChamberParticles(3, 3);
    }
    renderUI();
  }

  function adjustSide(side, delta) {
    if (state.step === 1 || state.phase === 'guess') return;
    if (side === 'L') {
      state.left = Math.max(1, Math.min(5, state.left + delta));
    } else {
      state.right = Math.max(1, Math.min(5, state.right + delta));
    }
    state.transferAcc = 0;
    if (state.step === 2) {
      state.gateOpen = false;
      state.flow = 0;
      state.windLevel = 0;
      state.windSpeed = 0;
      if (state.phase === 'result') state.phase = 'act';
    } else if (state.step === 3) {
      state.gateOpen = true;
      state.phase = 'result';
    }
    buildChamberParticles(state.left, state.right);
    updateImmediateWind();
    playBlip(delta > 0 ? 440 : 310, 0.09, 0.12);
    addPopup(delta > 0 ? '噗！' : '嘶～', side === 'L' ? cssW * 0.25 : cssW * 0.75, cssH * 0.78, 16);
    renderUI();
  }

  function updateImmediateWind() {
    if (state.step === 1) return;
    if (!state.gateOpen) {
      state.flow = 0;
      state.windLevel = 0;
      state.windSpeed = 0;
      return;
    }
    const { l, r } = countChamberParticles();
    const diff = l - r;
    const absDiff = Math.abs(diff);
    if (absDiff === 0) {
      state.flow = 0;
      state.windLevel = 0;
      state.windSpeed = 0;
    } else {
      state.flow = diff > 0 ? 1 : -1;
      if (absDiff >= 24) {
        state.windLevel = 2;
        state.windSpeed = 1.0;
        if (state.step === 3) state.step3PeakStrong = true;
      } else {
        state.windLevel = 1;
        state.windSpeed = 0.46;
      }
    }
  }

  function triggerAction() {
    if (state.phase === 'guess') {
      state.choice = STEPS[state.step].correct;
      state.phase = 'act';
    }
    if (state.step === 1) {
      if (state.balloonReleased) {
        initStep(1, true);
        state.phase = 'act';
      }
      state.balloonReleased = true;
      state.balloonVx = -42;
      state.balloonAcc = 0;
      state.flow = 1;
      state.windLevel = 2;
      state.windSpeed = 1.0;
      state.phase = 'result';
      playBlip(520, 0.16, 0.14);
      addPopup('咻——！', cssW * 0.46, (cssH - 42) * 0.52, 0);
      renderUI();
    } else if (state.step === 2) {
      if (state.gateOpen) {
        buildChamberParticles(state.left, state.right);
      }
      state.gateOpen = true;
      state.transferAcc = 0;
      state.phase = 'result';
      updateImmediateWind();
      playBlip(480, 0.14, 0.14);
      if (state.windLevel > 0) {
        addPopup('呼——！', cssW * 0.5, getPassageCenterY(), 0);
      }
      renderUI();
    } else if (state.step === 3) {
      state.left = 5;
      state.right = 1;
      state.gateOpen = true;
      state.transferAcc = 0;
      state.phase = 'result';
      buildChamberParticles(5, 1);
      updateImmediateWind();
      playBlip(560, 0.15, 0.15);
      addPopup('呼——！', cssW * 0.5, getPassageCenterY(), 0);
      renderUI();
    }
  }

  function renderUI() {
    tabEls.forEach((btn) => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('is-active', s === state.step);
      btn.setAttribute('aria-selected', s === state.step ? 'true' : 'false');
    });

    if (muteBtn && ctx.audio) {
      muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
    }

    const cfg = STEPS[state.step];
    choicesEl.innerHTML = '';
    quoteEl.classList.add('lab-hidden');

    if (state.phase === 'guess') {
      promptEl.textContent = cfg.question;
      descEl.textContent = '先點選你的想法，再開始動手做實驗：';
      cfg.choices.forEach((c, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (state.choice === idx ? ' is-selected' : '');
        b.textContent = `${c.icon} ${c.text}`;
        b.addEventListener('click', () => {
          state.choice = idx;
          state.phase = 'act';
          playBlip(420, 0.08, 0.1);
          renderUI();
        }, { signal: ctx.signal });
        choicesEl.appendChild(b);
      });
      opsEl.innerHTML = '';
    } else if (state.phase === 'act') {
      promptEl.textContent = `你的猜測：${cfg.choices[state.choice] ? cfg.choices[state.choice].text : ''}`;
      descEl.textContent = cfg.actHint;
      renderControls();
    } else {
      const isRight = state.choice === cfg.correct;
      if (state.step === 1) {
        promptEl.textContent = isRight ? cfg.resultCorrect : cfg.resultWrong;
        descEl.textContent = '氣球裡的紅色空氣一顆顆噴出，氣球慢慢變扁並往左飛了一小段！';
        quoteEl.textContent = cfg.quote;
        quoteEl.classList.remove('lab-hidden');
      } else if (state.step === 2) {
        if (state.leftCount > state.rightCount || state.left > state.right) {
          promptEl.textContent = isRight ? cfg.resultCorrect : cfg.resultWrong;
          descEl.textContent = '風向袋和旗子都向右飄，兩邊空氣慢慢一樣多後風就停了。';
        } else if (state.rightCount > state.leftCount || state.right > state.left) {
          promptEl.textContent = '右邊氣壓比較高，風就反過來從右吹向左邊！';
          descEl.textContent = '不管哪一邊氣壓高，風總是從高氣壓吹向低氣壓。';
        } else {
          promptEl.textContent = '兩邊氣壓一樣高，空氣不會流動，所以無風。';
          descEl.textContent = '試試把一邊打氣調高，再按「打開中間」！';
        }
        quoteEl.textContent = cfg.quote;
        quoteEl.classList.remove('lab-hidden');
      } else if (state.step === 3) {
        const isMaxDiff = Math.abs(state.left - state.right) === 4 || state.step3PeakStrong;
        if (isMaxDiff) {
          promptEl.textContent = cfg.resultStrong;
          descEl.textContent = '一邊調到最高、一邊調到最低時，風速計轉得最快！';
          quoteEl.textContent = cfg.quote;
          quoteEl.classList.remove('lab-hidden');
        } else {
          promptEl.textContent = cfg.resultTryMore;
          descEl.textContent = '現在兩邊氣壓差還不夠大，試試把一邊調最高、另一邊調最低！';
        }
      }
      renderControls();
    }

    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;
  }

  function makeBtn(cls, label, handler, disabled) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.textContent = label;
    if (disabled) b.disabled = true;
    b.addEventListener('click', handler, { signal: ctx.signal });
    return b;
  }

  function renderControls() {
    opsEl.innerHTML = '';
    if (state.step === 1) {
      const r1 = document.createElement('div');
      r1.className = 'lab-ctrl-row';
      r1.appendChild(makeBtn('ck-ui-op' + (state.balloonReleased ? ' is-on' : ''), '🎈 放開氣球', () => triggerAction(), false));
      r1.appendChild(makeBtn('ck-ui-op', '✨ 示範', () => triggerAction(), false));
      opsEl.appendChild(r1);

      const r2 = document.createElement('div');
      r2.className = 'lab-ctrl-row';
      r2.appendChild(makeBtn('ck-ui-sec', '↻ 再試一次', () => {
        initStep(1, true);
        state.phase = 'act';
        renderUI();
      }, false));
      opsEl.appendChild(r2);
    } else if (state.step === 2) {
      const r1 = document.createElement('div');
      r1.className = 'lab-ctrl-row';
      r1.appendChild(makeBtn('ck-ui-op', '左＋空氣', () => adjustSide('L', 1), state.left >= 5));
      r1.appendChild(makeBtn('ck-ui-op', '左－空氣', () => adjustSide('L', -1), state.left <= 1));
      opsEl.appendChild(r1);

      const r2 = document.createElement('div');
      r2.className = 'lab-ctrl-row';
      r2.appendChild(makeBtn('ck-ui-op', '右＋空氣', () => adjustSide('R', 1), state.right >= 5));
      r2.appendChild(makeBtn('ck-ui-op', '右－空氣', () => adjustSide('R', -1), state.right <= 1));
      opsEl.appendChild(r2);

      const r3 = document.createElement('div');
      r3.className = 'lab-ctrl-row';
      r3.appendChild(makeBtn('ck-ui-op' + (state.gateOpen ? ' is-on' : ''), '🚪 打開中間', () => triggerAction(), false));
      r3.appendChild(makeBtn('ck-ui-op', '✨ 示範', () => {
        state.left = 5;
        state.right = 1;
        buildChamberParticles(5, 1);
        triggerAction();
      }, false));
      r3.appendChild(makeBtn('ck-ui-sec', '↻ 再試一次', () => {
        initStep(2, true);
        state.phase = 'act';
        renderUI();
      }, false));
      opsEl.appendChild(r3);
    } else if (state.step === 3) {
      const r1 = document.createElement('div');
      r1.className = 'lab-ctrl-row';
      r1.appendChild(makeBtn('ck-ui-op', '左＋空氣', () => adjustSide('L', 1), state.left >= 5));
      r1.appendChild(makeBtn('ck-ui-op', '左－空氣', () => adjustSide('L', -1), state.left <= 1));
      opsEl.appendChild(r1);

      const r2 = document.createElement('div');
      r2.className = 'lab-ctrl-row';
      r2.appendChild(makeBtn('ck-ui-op', '右＋空氣', () => adjustSide('R', 1), state.right >= 5));
      r2.appendChild(makeBtn('ck-ui-op', '右－空氣', () => adjustSide('R', -1), state.right <= 1));
      opsEl.appendChild(r2);

      const r3 = document.createElement('div');
      r3.className = 'lab-ctrl-row';
      r3.appendChild(makeBtn('ck-ui-op', '✨ 示範', () => triggerAction(), false));
      r3.appendChild(makeBtn('ck-ui-sec', '↻ 再試一次', () => {
        initStep(3, true);
        state.phase = 'act';
        renderUI();
      }, false));
      opsEl.appendChild(r3);
    }
  }

  function stepPhysics(dtSec) {
    state.time += dtSec;

    for (let i = state.popups.length - 1; i >= 0; i--) {
      state.popups[i].age += dtSec;
      if (state.popups[i].age >= state.popups[i].maxAge) {
        state.popups.splice(i, 1);
      }
    }

    if (state.step === 1) {
      let insideCount = 0;
      for (let i = 0; i < state.particles.length; i++) {
        if (state.particles[i].zone === 'balloon') insideCount++;
      }

      if (state.balloonReleased) {
        if (insideCount > BALLOON_MIN_INSIDE) {
          state.balloonAcc += dtSec;
          const emitInterval = 0.068;
          while (state.balloonAcc >= emitInterval && insideCount > BALLOON_MIN_INSIDE) {
            state.balloonAcc -= emitInterval;
            let chosen = -1;
            let bestX = -999;
            for (let i = 0; i < state.particles.length; i++) {
              const p = state.particles[i];
              if (p.zone === 'balloon' && p.nx > bestX) {
                bestX = p.nx;
                chosen = i;
              }
            }
            if (chosen >= 0) {
              const p = state.particles[chosen];
              const baseRx = Math.min(82, cssW * 0.21);
              const curRx = baseRx * state.balloonScale;
              const baseCx = cssW * 0.38;
              const nozzleNx = (baseCx + state.balloonX + curRx + 10) / cssW;
              p.zone = 'outside';
              p.fromBalloon = true;
              p.jetAge = 0;
              p.nx = Math.max(0.06, Math.min(0.94, nozzleNx));
              p.ny = 0.52 + (rand() - 0.5) * 0.04;
              p.vx = 1.15 + rand() * 0.55;
              p.vy = (rand() - 0.5) * 0.42;
              insideCount--;
            }
          }

          const prog = (insideCount - BALLOON_MIN_INSIDE) / (BALLOON_INIT_INSIDE - BALLOON_MIN_INSIDE);
          state.balloonScale = Math.max(0, Math.min(1, prog));
          state.balloonX += state.balloonVx * dtSec;
          state.balloonX = Math.max(-cssW * 0.20, state.balloonX);
          state.balloonVx *= 0.992;
          state.flow = 1;
          state.windLevel = prog > 0.45 ? 2 : 1;
          state.windSpeed = prog > 0.45 ? 1.0 : 0.45;
        } else {
          state.balloonScale = 0;
          state.balloonVx *= 0.88;
          state.balloonX += state.balloonVx * dtSec;
          state.flow = 0;
          state.windLevel = 0;
          state.windSpeed = 0;
        }
      }

      for (let i = 0; i < state.particles.length; i++) {
        const p = state.particles[i];
        if (p.zone === 'balloon') {
          p.nx += p.vx * dtSec * 1.3;
          p.ny += p.vy * dtSec * 1.3;
          const d = Math.hypot(p.nx, p.ny);
          if (d > 0.84) {
            p.nx = (p.nx / d) * 0.84;
            p.ny = (p.ny / d) * 0.84;
            p.vx = -p.vx;
            p.vy = -p.vy;
          }
        } else {
          if (p.fromBalloon) {
            p.jetAge += dtSec;
            p.nx += p.vx * dtSec * 0.34;
            p.ny += p.vy * dtSec * 0.34;
            p.vx *= 0.975;
            p.vy *= 0.975;
          } else {
            p.nx += p.vx * dtSec * 0.24;
            p.ny += p.vy * dtSec * 0.24;
            if (Math.hypot(p.vx, p.vy) < 0.35) {
              p.vx += (rand() - 0.5) * 0.25;
              p.vy += (rand() - 0.5) * 0.25;
            }
          }
          if (p.nx < 0.04) { p.nx = 0.04; p.vx = Math.abs(p.vx); }
          if (p.nx > 0.96) { p.nx = 0.96; p.vx = -Math.abs(p.vx); }
          if (p.ny < 0.14) { p.ny = 0.14; p.vy = Math.abs(p.vy); }
          if (p.ny > 0.84) { p.ny = 0.84; p.vy = -Math.abs(p.vy); }
        }
      }
      updateWindAudio(state.windSpeed);
      return;
    }

    // Steps 2 & 3 chamber dynamics (~8s total from 5 vs 1 to equilibrium)
    const { l, r } = countChamberParticles();
    const diff = l - r;
    const absDiff = Math.abs(diff);

    // Animate particles currently crossing the middle opening
    for (let i = 0; i < state.particles.length; i++) {
      const p = state.particles[i];
      if (p.crossing) {
        p.crossProg += dtSec * 2.6;
        if (p.crossProg >= 1) {
          p.crossing = false;
          p.crossProg = 0;
          p.nx = p.side === 'R' ? 0.07 : 0.93;
          p.vx = p.side === 'R' ? 1.4 : -1.4;
        }
      }
    }

    if (state.gateOpen && absDiff > 0) {
      const fromSide = diff > 0 ? 'L' : 'R';
      const toSide = diff > 0 ? 'R' : 'L';
      // 13 transfers at 0.23s (~3.0s strong wind) + 11 transfers at 0.38s (~4.2s breeze) ~= 7.2-8.0s total
      const stepInterval = absDiff >= 24 ? 0.23 : 0.38;
      state.transferAcc += dtSec;

      if (state.transferAcc >= stepInterval) {
        state.transferAcc -= stepInterval;
        let bestIdx = -1;
        let bestScore = -999;
        for (let i = 0; i < state.particles.length; i++) {
          const p = state.particles[i];
          if (p.inBox && !p.crossing && p.side === fromSide) {
            const edgeScore = fromSide === 'L' ? p.nx : (1 - p.nx);
            const bandScore = 1 - Math.abs(p.ny - 0.55);
            const sc = edgeScore + bandScore;
            if (sc > bestScore) {
              bestScore = sc;
              bestIdx = i;
            }
          }
        }
        if (bestIdx >= 0) {
          const mp = state.particles[bestIdx];
          mp.side = toSide;
          mp.crossing = true;
          mp.crossFrom = fromSide;
          mp.crossProg = 0;
          mp.ny = 0.45 + (rand() - 0.5) * 0.16;
        }
      }
    } else {
      state.transferAcc = 0;
    }

    const updated = countChamberParticles();
    const newDiff = updated.l - updated.r;
    const newAbs = Math.abs(newDiff);
    if (!state.gateOpen || newAbs === 0) {
      state.flow = 0;
      state.windLevel = 0;
      state.windSpeed = 0;
    } else {
      state.flow = newDiff > 0 ? 1 : -1;
      if (newAbs >= 24) {
        state.windLevel = 2;
        state.windSpeed = 1.0;
        if (state.step === 3 && !state.step3PeakStrong) {
          state.step3PeakStrong = true;
          renderUI();
        }
      } else {
        state.windLevel = 1;
        state.windSpeed = 0.46;
      }
    }
    syncLevelsFromParticles();

    for (let i = 0; i < state.particles.length; i++) {
      const p = state.particles[i];
      if (p.crossing) continue;
      const curLvl = p.side === 'L' ? (state.leftCount / 12) : (state.rightCount / 12);
      const spdScale = p.inBox ? (0.42 + curLvl * 0.11) : 0.25;
      p.nx += p.vx * dtSec * spdScale;
      p.ny += p.vy * dtSec * spdScale;
      if (p.inBox) {
        p.vx *= 0.992;
        p.vy *= 0.992;
        if (Math.hypot(p.vx, p.vy) < 0.65) {
          p.vx += (rand() - 0.5) * 0.55;
          p.vy += (rand() - 0.5) * 0.55;
        }
      }
      if (p.nx < 0.06) { p.nx = 0.06; p.vx = Math.abs(p.vx); }
      if (p.nx > 0.94) { p.nx = 0.94; p.vx = -Math.abs(p.vx); }
      if (p.ny < 0.08) { p.ny = 0.08; p.vy = Math.abs(p.vy); }
      if (p.ny > 0.92) { p.ny = 0.92; p.vy = -Math.abs(p.vy); }
    }

    state.anemAngle += dtSec * (state.windSpeed * 11.5);
    state.streamPhase += dtSec * (state.flow * (1.2 + state.windSpeed * 3.8));
    updateWindAudio(state.windSpeed);
  }

  function drawRoundedRect(x, y, w, h, r) {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawParticle(x, y, r, color, alpha) {
    g.save();
    if (alpha !== undefined && alpha < 1) {
      g.globalAlpha = Math.max(0, alpha);
    }
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fillStyle = color;
    g.fill();
    g.beginPath();
    g.arc(x - r * 0.3, y - r * 0.3, r * 0.32, 0, Math.PI * 2);
    g.fillStyle = 'rgba(255,255,255,0.75)';
    g.fill();
    g.restore();
  }

  function drawBackground(groundY) {
    const skyGrad = g.createLinearGradient(0, 0, 0, groundY);
    skyGrad.addColorStop(0, '#d6eff7');
    skyGrad.addColorStop(1, '#f5fbfc');
    g.fillStyle = skyGrad;
    g.fillRect(0, 0, cssW, groundY);

    // Sun
    const sunX = cssW - 48;
    const sunY = 42;
    const sunGrad = g.createRadialGradient(sunX, sunY, 6, sunX, sunY, 34);
    sunGrad.addColorStop(0, '#ffe380');
    sunGrad.addColorStop(0.6, 'rgba(255, 227, 128, 0.45)');
    sunGrad.addColorStop(1, 'rgba(255, 227, 128, 0)');
    g.fillStyle = sunGrad;
    g.beginPath();
    g.arc(sunX, sunY, 34, 0, Math.PI * 2);
    g.fill();

    // Drifting clouds
    const drift = reducedMotion ? 0 : (state.time * 8) % (cssW + 140);
    drawCloud(((drift + 60) % (cssW + 120)) - 60, 36, 0.85);
    drawCloud(((drift * 0.65 + cssW * 0.55) % (cssW + 120)) - 60, 54, 0.65);

    // Distant hills
    g.fillStyle = '#cbe6dc';
    g.beginPath();
    g.moveTo(0, groundY);
    g.quadraticCurveTo(cssW * 0.25, groundY - 36, cssW * 0.55, groundY - 12);
    g.quadraticCurveTo(cssW * 0.82, groundY - 40, cssW, groundY - 14);
    g.lineTo(cssW, groundY);
    g.closePath();
    g.fill();

    // Ground grass & soil
    const grassGrad = g.createLinearGradient(0, groundY, 0, groundY + 18);
    grassGrad.addColorStop(0, '#7cc08e');
    grassGrad.addColorStop(1, '#63a876');
    g.fillStyle = grassGrad;
    g.fillRect(0, groundY, cssW, 18);

    g.fillStyle = '#e6d6bc';
    g.fillRect(0, groundY + 18, cssW, cssH - groundY - 18);
  }

  function drawCloud(cx, cy, scale) {
    g.save();
    g.translate(cx, cy);
    g.scale(scale, scale);
    g.fillStyle = 'rgba(255, 255, 255, 0.85)';
    g.beginPath();
    g.arc(0, 0, 16, 0, Math.PI * 2);
    g.arc(16, -4, 20, 0, Math.PI * 2);
    g.arc(34, 0, 15, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawTree(x, groundY, bend) {
    g.save();
    g.translate(x, groundY);
    g.fillStyle = '#8b5e3c';
    g.fillRect(-3.5, -22, 7, 22);
    const sway = bend * 12 + (reducedMotion ? 0 : Math.sin(state.time * 2.2) * 1.2);
    g.translate(sway, -24);
    g.fillStyle = '#4f9d69';
    g.beginPath();
    g.arc(0, 0, 14, 0, Math.PI * 2);
    g.arc(-9, 4, 10, 0, Math.PI * 2);
    g.arc(9, 4, 10, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawGauge(cx, cy, levelCont, compact) {
    const r = compact ? 22 : 27;
    const clamped = Math.max(1, Math.min(5, levelCont));
    const rounded = Math.round(clamped);
    g.save();
    g.translate(cx, cy);

    // Outer casing
    g.beginPath();
    g.arc(0, 0, r + 4, Math.PI, 0);
    g.lineTo(r + 4, 10);
    g.lineTo(-r - 4, 10);
    g.closePath();
    g.fillStyle = '#ffffff';
    g.fill();
    g.lineWidth = 2;
    g.strokeStyle = '#7ea8b0';
    g.stroke();

    // Colored arc (blue low -> coral high)
    g.lineWidth = 5;
    g.beginPath();
    g.arc(0, 0, r - 4, Math.PI, Math.PI * 1.5);
    g.strokeStyle = '#64b5f6';
    g.stroke();

    g.beginPath();
    g.arc(0, 0, r - 4, Math.PI * 1.5, 0);
    g.strokeStyle = '#f28b72';
    g.stroke();

    // Labels 低 / 高
    g.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    g.textBaseline = 'middle';
    g.fillStyle = '#256b9c';
    g.textAlign = 'right';
    g.fillText('低', -r - 7, 2);
    g.fillStyle = '#c94a32';
    g.textAlign = 'left';
    g.fillText('高', r + 7, 2);

    // Continuous needle (-180 deg for level 1 to 0 deg for level 5)
    const norm = (clamped - 1) / 4;
    const ang = -Math.PI + norm * Math.PI;
    g.save();
    g.rotate(ang);
    g.beginPath();
    g.moveTo(0, -2);
    g.lineTo(r - 5, 0);
    g.lineTo(0, 2);
    g.closePath();
    g.fillStyle = '#1f3436';
    g.fill();
    g.restore();

    g.beginPath();
    g.arc(0, 0, 4, 0, Math.PI * 2);
    g.fillStyle = '#1f555c';
    g.fill();

    // 5 visual level dots below dial
    const dotGap = compact ? 8 : 10;
    const startX = -dotGap * 2;
    for (let i = 1; i <= 5; i++) {
      g.beginPath();
      g.arc(startX + (i - 1) * dotGap, 17, 3, 0, Math.PI * 2);
      g.fillStyle = i <= rounded ? (rounded >= 4 ? '#e86f52' : rounded <= 2 ? '#4a90e2' : '#2a8c82') : '#d7e6e8';
      g.fill();
    }

    g.restore();
  }

  function drawAnemometer(cx, groundY, speedBadge) {
    const poleTop = groundY - 62;
    g.save();
    // Pole
    g.fillStyle = '#5e7376';
    g.fillRect(cx - 2.5, poleTop, 5, 62);

    // Hub + 3 cups
    g.translate(cx, poleTop);
    for (let i = 0; i < 3; i++) {
      const a = state.anemAngle + (i * Math.PI * 2) / 3;
      const armX = Math.cos(a) * 18;
      const depth = Math.sin(a);
      g.strokeStyle = '#3c5255';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(armX, 0);
      g.stroke();

      g.beginPath();
      g.arc(armX, 0, 5.5 + depth * 1.4, 0, Math.PI * 2);
      g.fillStyle = depth > 0 ? '#f2a28a' : '#d6785c';
      g.fill();
      g.strokeStyle = '#8c3f2b';
      g.lineWidth = 1.2;
      g.stroke();
    }
    g.beginPath();
    g.arc(0, 0, 4, 0, Math.PI * 2);
    g.fillStyle = '#1f3436';
    g.fill();

    // Wind level badge above anemometer
    const badgeW = 62;
    const badgeH = 26;
    const bx = -badgeW / 2;
    const by = -40;
    drawRoundedRect(bx, by, badgeW, badgeH, 13);
    g.fillStyle = speedBadge === '強風' ? '#ffe0d6' : speedBadge === '微風' ? '#fff4d4' : '#eef5f6';
    g.fill();
    g.lineWidth = 1.8;
    g.strokeStyle = speedBadge === '強風' ? '#e86f52' : speedBadge === '微風' ? '#d9a441' : '#8fb3b8';
    g.stroke();

    g.font = 'bold 15px system-ui, "Noto Sans TC", sans-serif';
    g.fillStyle = speedBadge === '強風' ? '#b8381d' : speedBadge === '微風' ? '#8a5d0b' : '#1f3436';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(speedBadge, 0, by + badgeH / 2 + 1);
    g.restore();
  }

  function drawWindsockAndFlag(cx, groundY) {
    const dir = state.flow;
    const spd = state.windSpeed;

    // Windsock on left-center of passage
    const sockX = cx - 18;
    const sockTop = groundY - 46;
    g.save();
    g.fillStyle = '#4c6366';
    g.fillRect(sockX - 1.5, sockTop, 3, 46);
    g.translate(sockX, sockTop + 2);
    const lift = spd === 0 ? Math.PI * 0.44 : (Math.PI * 0.44) * (1 - spd * 0.88);
    const sign = dir === 0 ? 1 : dir;
    const len = 28;
    const wave = reducedMotion ? 0 : Math.sin(state.time * (4 + spd * 10)) * (2 + spd * 3);
    const tipX = sign * Math.cos(lift) * len;
    const tipY = Math.sin(lift) * len + wave;

    g.beginPath();
    g.moveTo(0, -4);
    g.lineTo(tipX, tipY - 2);
    g.lineTo(tipX, tipY + 2);
    g.lineTo(0, 4);
    g.closePath();
    g.fillStyle = '#ff7b54';
    g.fill();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(tipX * 0.45, tipY * 0.45 - 3);
    g.lineTo(tipX * 0.45, tipY * 0.45 + 3);
    g.stroke();
    g.restore();

    // Flag on right-center of passage
    const flagX = cx + 18;
    const flagTop = groundY - 44;
    g.save();
    g.fillStyle = '#4c6366';
    g.fillRect(flagX - 1.5, flagTop, 3, 44);
    g.translate(flagX, flagTop + 2);
    const fLift = spd === 0 ? Math.PI * 0.42 : (Math.PI * 0.42) * (1 - spd * 0.9);
    const fLen = 24;
    const fWave = reducedMotion ? 0 : Math.cos(state.time * (5 + spd * 9)) * (1.5 + spd * 2.5);
    const fx = sign * Math.cos(fLift) * fLen;
    const fy = Math.sin(fLift) * fLen + fWave;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(fx, fy - 5);
    g.lineTo(fx, fy + 6);
    g.lineTo(0, 11);
    g.closePath();
    g.fillStyle = '#2a9d8f';
    g.fill();
    g.restore();
  }

  function drawStep1() {
    const groundY = cssH - 42;
    drawBackground(groundY);

    const baseCx = cssW * 0.38;
    const baseCy = groundY * 0.52;
    const baseRx = Math.min(82, cssW * 0.21);
    const baseRy = baseRx * 0.82;
    // Shrink smoothly into a small flat oval as balloonScale goes from 1 -> 0
    const rx = baseRx * (0.34 + 0.66 * state.balloonScale);
    const ry = baseRy * (0.22 + 0.78 * state.balloonScale);
    const bx = baseCx + state.balloonX;
    const by = baseCy;

    // Outside air label & particles (ambient blue + fading red expelled particles)
    g.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    g.fillStyle = '#256b9c';
    g.textAlign = 'right';
    g.fillText('外面：低氣壓', cssW - 14, 24);

    for (let i = 0; i < state.particles.length; i++) {
      const p = state.particles[i];
      if (p.zone === 'outside') {
        if (p.fromBalloon) {
          const alpha = Math.max(0.08, 1 - p.jetAge / 2.6);
          drawParticle(p.nx * cssW, p.ny * groundY, 3.6, '#c94a32', alpha);
        } else {
          drawParticle(p.nx * cssW, p.ny * groundY, 3.5, '#3b82f6', 0.85);
        }
      }
    }

    // Ghost comparison mark of initial balloon position
    if (state.balloonReleased) {
      g.save();
      g.setLineDash([5, 5]);
      g.strokeStyle = 'rgba(232, 111, 82, 0.55)';
      g.lineWidth = 2;
      g.beginPath();
      g.ellipse(baseCx, baseCy, baseRx, baseRy, 0, 0, Math.PI * 2);
      g.stroke();
      g.setLineDash([]);
      g.font = '14px system-ui, "Noto Sans TC", sans-serif';
      g.fillStyle = '#a8442a';
      g.textAlign = 'center';
      g.fillText('原本位置', baseCx, baseCy + baseRy + 18);
      g.restore();
    }

    // Balloon body
    g.save();
    const bGrad = g.createRadialGradient(bx - rx * 0.3, by - ry * 0.3, 4, bx, by, Math.max(12, rx));
    bGrad.addColorStop(0, 'rgba(255, 210, 196, 0.90)');
    bGrad.addColorStop(0.7, 'rgba(242, 139, 114, 0.84)');
    bGrad.addColorStop(1, 'rgba(217, 95, 67, 0.90)');
    g.fillStyle = bGrad;
    g.beginPath();
    g.ellipse(bx, by, rx, ry, 0, 0, Math.PI * 2);
    g.fill();
    g.lineWidth = 2.5;
    g.strokeStyle = '#c94a32';
    g.stroke();

    // Nozzle on the right
    g.fillStyle = '#c94a32';
    g.beginPath();
    g.moveTo(bx + rx - 2, by - 5);
    g.lineTo(bx + rx + 11, by - (state.balloonReleased && state.balloonScale > 0.05 ? 10 : 4));
    g.lineTo(bx + rx + 11, by + (state.balloonReleased && state.balloonScale > 0.05 ? 10 : 4));
    g.lineTo(bx + rx - 2, by + 5);
    g.closePath();
    g.fill();

    // Red particles inside balloon
    for (let i = 0; i < state.particles.length; i++) {
      const p = state.particles[i];
      if (p.zone === 'balloon') {
        drawParticle(bx + p.nx * Math.max(4, rx - 6), by + p.ny * Math.max(3, ry - 5), 3.6, '#b8381d', 1);
      }
    }

    // Label above balloon
    g.font = 'bold 15px system-ui, "Noto Sans TC", sans-serif';
    g.fillStyle = '#b8381d';
    g.textAlign = 'center';
    const topLabel = !state.balloonReleased
      ? '氣球裡：高氣壓'
      : state.balloonScale > 0.05
        ? '空氣往外噴出！'
        : '空氣跑光變扁了';
    g.fillText(topLabel, bx, by - ry - 14);

    // Direction arrows when released
    if (state.balloonReleased) {
      g.fillStyle = '#1f555c';
      g.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
      g.fillText('⬅ 氣球往反方向飛', bx, by + ry + 20);
      if (state.balloonScale > 0.05) {
        g.fillStyle = '#b8381d';
        g.textAlign = 'left';
        g.fillText('空氣往外跑 ➡', bx + rx + 18, by + 5);
      }
    }
    g.restore();

    drawTree(cssW * 0.88, groundY, state.windSpeed * 0.7);
  }

  function drawSteps2And3() {
    const compact = cssW < 450;
    const groundY = cssH - 64;
    drawBackground(groundY);

    const padX = compact ? 10 : 22;
    const gapW = compact ? 68 : 96;
    const boxW = (cssW - padX * 2 - gapW) / 2;
    const boxTop = compact ? 68 : 74;
    const boxH = groundY - boxTop;
    const leftX = padX;
    const midX = leftX + boxW;
    const rightX = midX + gapW;

    // Continuous pressure levels driven directly by particle counts
    const lCont = Math.max(1, Math.min(5, state.leftCount / 12));
    const rCont = Math.max(1, Math.min(5, state.rightCount / 12));

    // Gauges above left and right boxes
    drawGauge(leftX + boxW * 0.5, boxTop - 28, lCont, compact);
    drawGauge(rightX + boxW * 0.5, boxTop - 28, rCont, compact);

    // Underground pumps beneath each box
    drawPump(leftX + boxW * 0.5, groundY + 18, lCont, '左邊空氣', compact);
    drawPump(rightX + boxW * 0.5, groundY + 18, rCont, '右邊空氣', compact);

    // Passage floor & ceiling connecting the two boxes
    const passTop = boxTop + boxH * 0.34;
    const passBot = boxTop + boxH * 0.76;
    g.fillStyle = 'rgba(255, 255, 255, 0.55)';
    g.fillRect(midX, passTop, gapW, passBot - passTop);
    g.strokeStyle = '#8ec5cf';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(midX, passTop);
    g.lineTo(rightX, passTop);
    g.moveTo(midX, passBot);
    g.lineTo(rightX, passBot);
    g.stroke();

    // Left and Right transparent chambers
    drawChamber(leftX, boxTop, boxW, boxH, Math.round(lCont));
    drawChamber(rightX, boxTop, boxW, boxH, Math.round(rCont));

    // Particles inside chambers & crossing through middle opening
    for (let i = 0; i < state.particles.length; i++) {
      const p = state.particles[i];
      if (!p.inBox) continue;
      let px;
      let py;
      if (p.crossing) {
        const startX = p.crossFrom === 'L' ? (midX - 4) : (rightX + 4);
        const endX = p.crossFrom === 'L' ? (rightX + 6) : (midX - 6);
        px = startX + (endX - startX) * p.crossProg;
        py = boxTop + p.ny * boxH;
      } else {
        const bx = p.side === 'L' ? leftX : rightX;
        px = bx + p.nx * boxW;
        py = boxTop + p.ny * boxH;
      }
      const col = p.crossing ? '#d95f43' : (p.side === 'L' ? '#1f6f78' : '#2a859e');
      drawParticle(px, py, compact ? 3.4 : 4.0, col, 1);
    }

    // Sliding middle gate
    const gateX = midX + gapW * 0.5;
    if (!state.gateOpen) {
      g.fillStyle = 'rgba(130, 178, 186, 0.75)';
      g.fillRect(gateX - 4, passTop, 8, passBot - passTop);
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2;
      g.strokeRect(gateX - 4, passTop, 8, passBot - passTop);
    } else if (state.flow !== 0 && state.windSpeed > 0.1) {
      // Animated wind streamlines through the opening
      const dir = state.flow;
      const arrowY = (passTop + passBot) * 0.5;
      g.save();
      g.strokeStyle = state.windLevel === 2 ? 'rgba(232, 111, 82, 0.85)' : 'rgba(31, 111, 120, 0.7)';
      g.lineWidth = state.windLevel === 2 ? 3.5 : 2.2;
      for (let row = -1; row <= 1; row++) {
        const yy = arrowY + row * 12;
        const offset = ((state.streamPhase * 18) % 24) * dir;
        const x1 = gateX - dir * 24 + offset * 0.4;
        const x2 = gateX + dir * 24 + offset * 0.4;
        g.beginPath();
        g.moveTo(x1, yy);
        g.lineTo(x2, yy);
        g.lineTo(x2 - dir * 6, yy - 4);
        g.moveTo(x2, yy);
        g.lineTo(x2 - dir * 6, yy + 4);
        g.stroke();
      }
      g.restore();
    }

    // Trees, Windsock, Flag, Anemometer
    const treeBend = state.flow * state.windSpeed;
    drawTree(leftX + 18, groundY, treeBend * 0.6);
    drawTree(rightX + boxW - 18, groundY, treeBend * 0.6);
    drawWindsockAndFlag(gateX, groundY);

    const badgeText = state.windLevel === 2 ? '強風' : state.windLevel === 1 ? '微風' : '無風';
    drawAnemometer(gateX, groundY, badgeText);
  }

  function drawChamber(x, y, w, h, level) {
    drawRoundedRect(x, y, w, h, 10);
    const tint = level >= 4 ? 'rgba(255, 232, 224, 0.42)' : level <= 2 ? 'rgba(224, 242, 255, 0.42)' : 'rgba(255, 255, 255, 0.45)';
    g.fillStyle = tint;
    g.fill();
    g.lineWidth = 2;
    g.strokeStyle = '#8ec5cf';
    g.stroke();

    // Specular glass highlight
    g.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x + 8, y + 18);
    g.lineTo(x + 18, y + 8);
    g.stroke();
  }

  function drawPump(cx, topY, levelCont, label, compact) {
    const pw = compact ? 74 : 92;
    const ph = 24;
    const x = cx - pw / 2;
    const clamped = Math.max(1, Math.min(5, levelCont));
    const rounded = Math.round(clamped);
    drawRoundedRect(x, topY + 2, pw, ph, 6);
    g.fillStyle = '#ffffff';
    g.fill();
    g.strokeStyle = '#8ec5cf';
    g.lineWidth = 1.5;
    g.stroke();

    // Continuous piston bar proportional to particle count
    const fillW = (pw - 8) * (clamped / 5);
    drawRoundedRect(x + 4, topY + 6, fillW, ph - 8, 4);
    g.fillStyle = rounded >= 4 ? '#f28b72' : rounded <= 2 ? '#64b5f6' : '#4db6ac';
    g.fill();

    g.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    g.fillStyle = '#1f3436';
    g.textAlign = 'center';
    g.textBaseline = 'top';
    g.fillText(label, cx, topY + ph + 4);
  }

  function drawPopups() {
    for (let i = 0; i < state.popups.length; i++) {
      const pop = state.popups[i];
      const t = pop.age / pop.maxAge;
      const scale = 0.85 + Math.sin(Math.min(1, t * 2) * Math.PI * 0.5) * 0.35;
      const alpha = 1 - t;
      g.save();
      g.translate(pop.x, pop.y - t * pop.rise);
      g.scale(scale, scale);
      g.globalAlpha = Math.max(0, alpha);
      g.font = 'bold 15px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#b8381d';
      g.strokeStyle = '#ffffff';
      g.lineWidth = 3.5;
      g.strokeText(pop.text, 0, 0);
      g.fillText(pop.text, 0, 0);
      g.restore();
    }
  }

  function renderFrame() {
    g.clearRect(0, 0, cssW, cssH);
    if (state.step === 1) {
      drawStep1();
    } else {
      drawSteps2And3();
    }
    drawPopups();
  }

  function resize() {
    const rect = stageEl.getBoundingClientRect();
    cssW = Math.max(300, Math.min(800, Math.round(rect.width || 600)));
    cssH = Math.max(240, Math.min(520, Math.round(cssW * 0.56)));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = cssH + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderFrame();
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(stageEl);

  // Events
  tabEls.forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = Number(btn.dataset.step);
      if (s !== state.step) {
        playBlip(380, 0.08, 0.1);
        initStep(s, false);
      }
    }, { signal: ctx.signal });
  });

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) {
      playBlip(360, 0.08, 0.1);
      initStep(state.step - 1, false);
    }
  }, { signal: ctx.signal });

  nextBtn.addEventListener('click', () => {
    if (state.step < 3) {
      playBlip(440, 0.08, 0.1);
      initStep(state.step + 1, false);
    }
  }, { signal: ctx.signal });

  if (muteBtn && ctx.audio) {
    muteBtn.addEventListener('click', () => {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      if (!ctx.audio.enabled) updateWindAudio(0);
      renderUI();
    }, { signal: ctx.signal });
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (state.phase === 'guess') return;
    canvas.setPointerCapture(e.pointerId);
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    if (state.step === 1) {
      triggerAction();
    } else {
      if (py > cssH - 64) {
        if (px < cssW * 0.5) adjustSide('L', 1);
        else adjustSide('R', 1);
      } else if (state.step === 2) {
        triggerAction();
      }
    }
  }, { signal: ctx.signal });

  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    const k = e.key.toLowerCase();
    if (k === 'q') {
      adjustSide('L', 1);
    } else if (k === 'a') {
      adjustSide('L', -1);
    } else if (k === 'p') {
      adjustSide('R', 1);
    } else if (k === 'l') {
      adjustSide('R', -1);
    } else if (e.code === 'Space') {
      if (state.phase !== 'guess') {
        e.preventDefault();
        triggerAction();
      }
    } else if (k === 'r') {
      initStep(state.step, false);
    }
  }, { signal: ctx.signal });

  ctx.onTick((dt) => {
    const dtSec = Math.min(0.05, (dt || 16.67) / 1000);
    stepPhysics(dtSec);
    renderFrame();
  });

  // Poster mode snapshot
  if (ctx.shot === 'poster') {
    state.step = 2;
    state.phase = 'result';
    state.choice = 0;
    state.left = 5;
    state.right = 1;
    state.gateOpen = true;
    buildChamberParticles(5, 1);
    updateImmediateWind();
    renderUI();
  } else {
    initStep(1, false);
  }
  resize();

  function reset() {
    initStep(1, false);
  }

  function destroy() {
    ro.disconnect();
    updateWindAudio(0);
  }

  (window.__labs ||= {})['L1_wind'] = {
    setStep(n) {
      const s = Math.max(1, Math.min(3, Number(n) || 1));
      initStep(s, false);
    },
    setParam(key, value) {
      if (key === 'left') {
        state.left = Math.max(1, Math.min(5, Number(value) || 1));
        if (state.step > 1) {
          buildChamberParticles(state.left, state.right);
          updateImmediateWind();
          renderUI();
        }
      } else if (key === 'right') {
        state.right = Math.max(1, Math.min(5, Number(value) || 1));
        if (state.step > 1) {
          buildChamberParticles(state.left, state.right);
          updateImmediateWind();
          renderUI();
        }
      } else if (key === 'phase') {
        state.phase = value;
        if (state.phase !== 'guess' && state.choice < 0) state.choice = STEPS[state.step].correct;
        renderUI();
      } else if (key === 'choice') {
        state.choice = Number(value);
        state.phase = 'act';
        renderUI();
      }
    },
    run() {
      triggerAction();
    },
    state() {
      return {
        step: state.step,
        phase: state.phase,
        left: state.left,
        right: state.right,
        flow: state.flow,
        windLevel: state.windLevel
      };
    }
  };

  return { reset, destroy };
}
