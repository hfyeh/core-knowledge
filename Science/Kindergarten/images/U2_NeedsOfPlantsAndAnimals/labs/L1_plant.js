export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;max-width:800px;margin:0 auto;box-sizing:border-box;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab-tabs{display:flex;gap:6px;flex:1;min-width:0;flex-wrap:nowrap}.lab-tabs .ck-ui-tab{flex:1;min-width:0;min-height:44px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;padding:0 6px}.lab-top .ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage-wrap{position:relative;width:100%;border-radius:14px;overflow:hidden;border:1px solid var(--border);background:#e6f5f7;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-bottom{display:flex;gap:10px;align-items:stretch}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px}.lab-msg{flex:1.25;min-width:0}.lab-ctrl{flex:1;min-width:0}.lab-q{font-size:24px;font-weight:700;line-height:1.3;margin:0;color:var(--text)}.lab-sub{font-size:18px;line-height:1.4;margin:0;color:var(--muted)}.lab-quote{font-size:18px;font-weight:600;line-height:1.4;margin:0;padding:10px 12px;border-radius:10px;background:var(--primary-soft);color:var(--primary)}.lab-choices{display:flex;gap:8px;flex-wrap:wrap}.lab-choices .ck-ui-choice{flex:1 1 120px;min-height:52px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:6px}.lab-ops{display:flex;gap:8px;flex-wrap:wrap}.lab-ops .ck-ui-op{flex:1 1 110px;min-height:52px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:4px}.lab-sec-row{display:flex;gap:8px;flex-wrap:wrap}.lab-sec-row .ck-ui-sec{flex:1;min-height:48px;white-space:nowrap}.lab-ctrl .ck-ui-nav{margin-top:auto;display:flex;gap:8px;justify-content:space-between}.lab-ctrl .ck-ui-nav .ck-ui-prev,.lab-ctrl .ck-ui-nav .ck-ui-next{flex:1;min-height:52px;white-space:nowrap}.lab-badge{display:inline-block;align-self:flex-start;padding:4px 12px;border-radius:999px;background:#fff3ee;color:#a44932;font-size:16px;font-weight:700}.lab-badge[hidden]{display:none}.lab-bounce{animation:labBounce 0.55s ease-in-out 2}@keyframes labBounce{0%,100%{transform:translateY(0)}45%{transform:translateY(-7px)}}@media (max-width:559px){.lab{padding:8px}.lab-bottom{flex-direction:column}.lab-q{font-size:20px}.lab-sub,.lab-quote{font-size:16px}}@media (max-width:520px){.lab-tabs .ck-ui-tab{font-size:12px;padding:0 3px;min-height:40px}.lab-ops .ck-ui-op{flex:1 1 45%;min-height:48px}.lab-choices .ck-ui-choice{min-height:48px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs lab-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\">① 沒有光</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\">② 沒有水</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\">③ 照顧它</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"聲音開關\" title=\"聲音開關\">🔊</button></div><div class=\"lab-stage-wrap\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"植物需求互動實驗畫布\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg\" aria-live=\"polite\"><div class=\"lab-badge\" data-el=\"badge\" hidden></div><p class=\"lab-q\" data-el=\"title\"></p><p class=\"lab-sub\" data-el=\"desc\"></p><div class=\"lab-choices\" data-el=\"choices\"></div><p class=\"lab-quote\" data-el=\"quote\" hidden></p></div><div class=\"lab-ctrl\"><div class=\"lab-ops\" data-el=\"ops\"></div><div class=\"lab-sec-row\" data-el=\"secs\"></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const signal = ctx.signal;
  const reducedMotion = typeof window !== 'undefined' &&
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = root.querySelector('.lab-canvas');
  const stageWrap = root.querySelector('.lab-stage-wrap');
  const g = canvas.getContext('2d');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-act="mute"]');
  const prevBtn = root.querySelector('[data-act="prev"]');
  const nextBtn = root.querySelector('[data-act="next"]');
  const elBadge = root.querySelector('[data-el="badge"]');
  const elTitle = root.querySelector('[data-el="title"]');
  const elDesc = root.querySelector('[data-el="desc"]');
  const elChoices = root.querySelector('[data-el="choices"]');
  const elQuote = root.querySelector('[data-el="quote"]');
  const elOps = root.querySelector('[data-el="ops"]');
  const elSecs = root.querySelector('[data-el="secs"]');

  const STEPS = {
    1: {
      q: '放在黑櫃子裡，會怎樣？',
      choices: [
        { id: 'grow', icon: '🌱', label: '長得好' },
        { id: 'droop', icon: '🥀', label: '沒精神' }
      ],
      answer: 'droop',
      resText: '沒有光，植物長不好。',
      quote: '課本說：「植物需要光。」'
    },
    2: {
      q: '不澆水的那盆會怎樣？',
      choices: [
        { id: 'grow', icon: '🌱', label: '長得好' },
        { id: 'wilt', icon: '🥀', label: '枯萎' }
      ],
      answer: 'wilt',
      resText: '沒有水，植物活不下去。',
      quote: '課本說：「如果沒有水，它們就無法生存。」'
    },
    3: {
      q: '全部給齊，會怎樣？',
      choices: [
        { id: 'bloom', icon: '🌸', label: '開小花' },
        { id: 'none', icon: '😴', label: '沒變化' }
      ],
      answer: 'bloom',
      resText: '植物長大開花了！',
      quote: '課本說：「植物需要光、水、空氣和土壤！」'
    }
  };

  let state = {
    step: 1,
    phase: 'guess',
    guess: null,
    day: 0,
    sunOn: true,
    plants: [],
    care: { soil: false, seed: false, light: false, water: false },
    hintText: '',
    missingKeys: [],
    wateredDone: false,
    marks: { 1: false, 2: false, 3: false },
    done: false
  };

  let width = 640;
  let height = 340;
  let time = 0;
  let particles = [];
  let pops = [];
  let drops = [];
  let soilGrains = [];
  let dragCan = { active: false, x: 0, y: 0, baseX: 0, baseY: 0, tilt: 0 };
  let waterAnim = { active: false, t: 0, dur: 1.15, fromX: 0, fromY: 0, targetIdx: 0, dropTimer: 0 };
  let careAnim = { active: false, key: null, t: 0, dur: 1.0, grainTimer: 0, dropTimer: 0 };
  let hitAreas = { pots: [], can: null, sun: null };
  let calFlip = 0;
  let shakeTime = 0;
  let audioCtx = ctx.audio ? ctx.audio.context : null;

  function playTone(freq, dur, type = 'sine', vol = 0.08, slideTo = null) {
    if (!ctx.audio || !ctx.audio.enabled) return;
    audioCtx = ctx.audio.context;
    if (!audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (e) {}
  }

  function sfxClick() { playTone(520, 0.08, 'triangle', 0.06, 680); }
  function sfxDay() { playTone(440, 0.12, 'sine', 0.07, 660); }
  function sfxWater() { playTone(320, 0.18, 'sine', 0.06, 540); }
  function sfxWarn() { playTone(220, 0.16, 'triangle', 0.07, 170); }
  function sfxGood() {
    playTone(523, 0.12, 'sine', 0.07);
    setTimeout(() => playTone(659, 0.12, 'sine', 0.07), 90);
    setTimeout(() => playTone(784, 0.22, 'sine', 0.08), 180);
  }

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function easeInOut(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function spawnParticles(x, y, color, count = 10) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 35 + Math.random() * 85;
      particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 25,
        r: 3 + Math.random() * 4,
        color,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.35
      });
    }
  }

  function spawnPop(x, y, text, color = '#1f555c') {
    pops.push({ x, y, text, color, life: 0, maxLife: 0.95 });
  }

  function spawnWaterDrop(x, y) {
    drops.push({
      x: x + (Math.random() - 0.5) * 14,
      y,
      vx: (Math.random() - 0.5) * 12,
      vy: 120 + Math.random() * 70,
      life: 0,
      maxLife: 0.45
    });
  }

  function spawnSoilGrain(x, y) {
    soilGrains.push({
      x: x + (Math.random() - 0.5) * 16,
      y,
      vx: (Math.random() - 0.5) * 18,
      vy: 110 + Math.random() * 70,
      r: 2.5 + Math.random() * 2.5,
      life: 0,
      maxLife: 0.42
    });
  }

  function initPlantsForStep(step) {
    state.day = 0;
    state.done = false;
    state.hintText = '';
    state.missingKeys = [];
    state.wateredDone = false;
    state.sunOn = true;
    waterAnim.active = false;
    careAnim.active = false;
    careAnim.key = null;
    dragCan.active = false;
    particles = [];
    pops = [];
    drops = [];
    soilGrains = [];
    if (step === 1) {
      state.plants = [
        { light: true, water: true, soil: true, health: 0.72 },
        { light: false, water: true, soil: true, health: 0.72 }
      ];
    } else if (step === 2) {
      state.plants = [
        { light: true, water: true, soil: true, health: 0.72 },
        { light: true, water: false, soil: true, health: 0.72 }
      ];
    } else {
      state.care = { soil: false, seed: false, light: false, water: false };
      state.plants = [
        { light: false, water: false, soil: false, health: 0.0 }
      ];
    }
  }

  function updateHealth() {
    const d = state.day;
    if (state.step === 1) {
      state.plants[0].light = true;
      state.plants[0].health = Math.min(1, 0.72 + d * 0.056);
      state.plants[1].light = false;
      state.plants[1].health = Math.max(0.12, 0.72 - d * 0.13);
      if (d >= 5) {
        state.phase = 'done';
        state.done = true;
        state.marks[1] = true;
      }
    } else if (state.step === 2) {
      const waterBoost = state.wateredDone ? 1 : 0.65;
      state.plants[0].health = Math.min(1, 0.72 + d * 0.056 * waterBoost);
      state.plants[1].health = Math.max(0.12, 0.72 - d * 0.14);
      if (d >= 5) {
        state.phase = 'done';
        state.done = true;
        state.marks[2] = true;
      }
    } else if (state.step === 3) {
      const c = state.care;
      const p = state.plants[0];
      p.soil = c.soil;
      p.light = c.light;
      p.water = c.water;
      if (c.soil && c.seed && c.light && c.water) {
        p.health = Math.min(1, 0.25 + d * 0.15);
        if (d >= 5) {
          state.phase = 'done';
          state.done = true;
          state.marks[3] = true;
        }
      } else {
        p.health = c.soil && c.seed ? 0.18 : 0.0;
      }
    }
  }

  function isBusy() {
    return waterAnim.active || careAnim.active;
  }

  function advanceDay() {
    if (state.phase === 'guess' || isBusy()) return;
    if (state.step === 3) {
      const miss = [];
      if (!state.care.soil) miss.push('soil');
      if (!state.care.seed) miss.push('seed');
      if (!state.care.light) miss.push('light');
      if (!state.care.water) miss.push('water');
      if (miss.length > 0) {
        state.missingKeys = miss;
        state.hintText = '還少了什麼？';
        if (!reducedMotion) shakeTime = 0.35;
        sfxWarn();
        renderUI();
        return;
      }
      state.missingKeys = [];
      state.hintText = '';
    }
    if (state.day < 5) {
      state.day += 1;
      calFlip = 1;
      sfxDay();
      updateHealth();
      if (state.done) {
        sfxGood();
        spawnParticles(width * 0.5, height * 0.42, '#f2a28a', 14);
        spawnParticles(width * 0.5, height * 0.38, '#ffd166', 10);
        spawnPop(width * 0.5, height * 0.30, state.step === 3 ? '開花囉！' : '完成了！', '#1f555c');
      } else {
        spawnPop(width - 68, 72, `第${state.day}天`, '#1f555c');
      }
      renderUI();
    }
  }

  function startWaterAnim(fromX, fromY, targetIdx = 0) {
    if (state.phase === 'guess' || state.step !== 2 || isBusy()) return;
    waterAnim.active = true;
    waterAnim.t = 0;
    waterAnim.dur = 1.15;
    waterAnim.fromX = fromX;
    waterAnim.fromY = fromY;
    waterAnim.targetIdx = targetIdx;
    waterAnim.dropTimer = 0;
    state.wateredDone = true;
    sfxWater();
    renderUI();
  }

  function triggerCareAction(key) {
    if (state.phase === 'guess' || state.step !== 3 || isBusy()) return;
    if (state.care[key]) return;
    state.missingKeys = state.missingKeys.filter(k => k !== key);
    if (state.missingKeys.length === 0) state.hintText = '';

    careAnim.active = true;
    careAnim.key = key;
    careAnim.t = 0;
    careAnim.dur = 1.0;
    careAnim.grainTimer = 0;
    careAnim.dropTimer = 0;

    if (key === 'water') sfxWater();
    else sfxClick();

    renderUI();
  }

  function finishCareAnim(key) {
    state.care[key] = true;
    const pt = hitAreas.pots[0];
    if (pt) {
      const mapColor = { soil: '#8d6e63', seed: '#d4a373', light: '#ffd166', water: '#4da8da' };
      const mapText = { soil: '放好土！', seed: '放種子！', light: '有陽光！', water: '有水囉！' };
      spawnParticles(pt.cx, pt.y - 12, mapColor[key] || '#ffd166', 10);
      spawnPop(pt.cx, pt.y - 68, mapText[key], '#1f555c');
    }
    careAnim.active = false;
    careAnim.key = null;
    updateHealth();
    renderUI();
  }

  function setStep(n) {
    const stepNum = Math.max(1, Math.min(3, Number(n) || 1));
    state.step = stepNum;
    state.phase = 'guess';
    state.guess = null;
    initPlantsForStep(stepNum);
    renderUI();
    resize();
  }

  function runDemo() {
    const info = STEPS[state.step];
    if (state.phase === 'guess') {
      state.guess = info.answer;
      state.phase = 'act';
    }
    waterAnim.active = false;
    careAnim.active = false;
    careAnim.key = null;
    if (state.step === 2) {
      state.wateredDone = true;
    } else if (state.step === 3) {
      state.care = { soil: true, seed: true, light: true, water: true };
      state.missingKeys = [];
      state.hintText = '';
    }
    state.day = 5;
    calFlip = 1;
    updateHealth();
    state.phase = 'done';
    state.done = true;
    state.marks[state.step] = true;
    sfxGood();
    spawnParticles(width * 0.5, height * 0.42, '#ffd166', 14);
    spawnPop(width * 0.5, height * 0.32, state.step === 3 ? '開花囉！' : '看看變化！', '#1f555c');
    renderUI();
  }

  function renderUI() {
    const info = STEPS[state.step];
    const busy = isBusy();
    tabs.forEach(t => {
      const s = Number(t.dataset.step);
      t.classList.toggle('is-active', s === state.step);
      t.setAttribute('aria-selected', s === state.step ? 'true' : 'false');
    });

    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;
    muteBtn.textContent = ctx.audio && ctx.audio.enabled ? '🔊' : '🔇';

    elBadge.hidden = true;
    elQuote.hidden = true;
    elChoices.innerHTML = '';
    elOps.innerHTML = '';
    elSecs.innerHTML = '';

    if (state.phase === 'guess') {
      elTitle.textContent = info.q;
      elDesc.textContent = '先猜猜看，再動手試！';
      info.choices.forEach(ch => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (state.guess === ch.id ? ' is-selected' : '');
        b.textContent = `${ch.icon} ${ch.label}`;
        b.addEventListener('click', () => {
          state.guess = ch.id;
          state.phase = 'act';
          sfxClick();
          renderUI();
        }, { signal });
        elChoices.appendChild(b);
      });
    } else if (state.phase === 'act') {
      if (state.step === 1) {
        elTitle.textContent = '按「過了幾天」看看變化！';
        elDesc.textContent = `已經過了 ${state.day} 天（最多 5 天）`;
        addOpBtn('📅 過了幾天', advanceDay, state.day >= 5 || busy);
        addOpBtn('✨ 示範', runDemo, busy);
      } else if (state.step === 2) {
        elTitle.textContent = state.wateredDone ? '按「過了幾天」看右邊那盆！' : '拖曳澆水壺，或按「澆水」！';
        elDesc.textContent = `左盆有水，右盆不澆水（第 ${state.day} 天）`;
        addOpBtn('🚿 澆水', () => {
          startWaterAnim(dragCan.baseX, dragCan.baseY, 0);
        }, state.wateredDone || busy, state.wateredDone);
        addOpBtn('📅 過了幾天', advanceDay, state.day >= 5 || busy);
        addOpBtn('✨ 示範', runDemo, busy);
      } else {
        elTitle.textContent = state.hintText ? state.hintText : '把東西放進盆子，再按幾天！';
        elDesc.textContent = state.hintText ? '點跳動的按鈕補齊它。' : `第 ${state.day} 天（最多 5 天）`;
        const items = [
          { key: 'soil', label: '🟤 土壤' },
          { key: 'seed', label: '🫘 種子' },
          { key: 'light', label: '☀️ 陽光' },
          { key: 'water', label: '💧 水' }
        ];
        items.forEach(it => {
          const isOn = state.care[it.key];
          const isMiss = state.missingKeys.includes(it.key);
          const b = addOpBtn(it.label, () => triggerCareAction(it.key), busy || isOn, isOn);
          if (isMiss) b.classList.add('lab-bounce');
        });
        addOpBtn('📅 過了幾天', advanceDay, state.day >= 5 || busy);
        addOpBtn('✨ 示範', runDemo, busy);
      }
      addSecBtn('🔄 再試一次', () => {
        sfxClick();
        setStep(state.step);
      });
    } else {
      const right = state.guess === info.answer;
      elBadge.hidden = false;
      elBadge.textContent = right ? '答對了！' : '再看看結果！';
      elTitle.textContent = info.resText;
      elDesc.textContent = state.step === 3 ? '植物要照顧好才會長大開花。' : '比一比兩盆有什麼不同。';
      elQuote.hidden = false;
      elQuote.textContent = info.quote;
      addSecBtn('🔄 再試一次', () => {
        sfxClick();
        setStep(state.step);
      });
    }
  }

  function addOpBtn(label, onClick, disabled, isOn = false) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ck-ui-op' + (isOn ? ' is-on' : '');
    b.textContent = label;
    b.disabled = !!disabled;
    b.addEventListener('click', onClick, { signal });
    elOps.appendChild(b);
    return b;
  }

  function addSecBtn(label, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ck-ui-sec';
    b.textContent = label;
    b.addEventListener('click', onClick, { signal });
    elSecs.appendChild(b);
    return b;
  }

  function rrect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function drawBackground() {
    const w = width, h = height;
    const sillY = Math.round(h * 0.78);

    const wallGrad = g.createLinearGradient(0, 0, 0, sillY);
    wallGrad.addColorStop(0, '#eef7f7');
    wallGrad.addColorStop(1, '#dcecec');
    g.fillStyle = wallGrad;
    g.fillRect(0, 0, w, sillY);

    const winX = Math.round(w * 0.06);
    const winY = Math.round(h * 0.08);
    const winW = Math.round(w * 0.88);
    const winH = sillY - winY;

    const skyGrad = g.createLinearGradient(0, winY, 0, winY + winH);
    skyGrad.addColorStop(0, '#9bd7f2');
    skyGrad.addColorStop(0.65, '#d8f1fa');
    skyGrad.addColorStop(1, '#f4fbfe');
    rrect(winX, winY, winW, winH, 12);
    g.fillStyle = skyGrad;
    g.fill();

    g.save();
    g.beginPath();
    rrect(winX, winY, winW, winH, 12);
    g.clip();
    const drift = (time * 10) % (winW + 120);
    drawCloud(winX - 60 + drift, winY + winH * 0.28, 0.9);
    drawCloud(winX + winW - drift * 0.7, winY + winH * 0.44, 0.7);
    g.fillStyle = '#bfe3bf';
    g.beginPath();
    g.moveTo(winX, sillY);
    g.quadraticCurveTo(winX + winW * 0.25, sillY - 48, winX + winW * 0.55, sillY - 18);
    g.quadraticCurveTo(winX + winW * 0.8, sillY - 56, winX + winW, sillY - 12);
    g.lineTo(winX + winW, sillY);
    g.closePath();
    g.fill();
    g.restore();

    g.strokeStyle = '#ffffff';
    g.lineWidth = 6;
    rrect(winX, winY, winW, winH, 12);
    g.stroke();
    g.beginPath();
    g.moveTo(winX + winW * 0.5, winY);
    g.lineTo(winX + winW * 0.5, sillY);
    g.stroke();

    const sillGrad = g.createLinearGradient(0, sillY, 0, h);
    sillGrad.addColorStop(0, '#d8b083');
    sillGrad.addColorStop(0.25, '#c49664');
    sillGrad.addColorStop(1, '#9e7246');
    g.fillStyle = sillGrad;
    g.fillRect(0, sillY, w, h - sillY);
    g.fillStyle = 'rgba(255,255,255,0.28)';
    g.fillRect(0, sillY, w, 4);

    return sillY;
  }

  function drawCloud(x, y, s) {
    g.fillStyle = 'rgba(255,255,255,0.78)';
    g.beginPath();
    g.arc(x, y, 16 * s, 0, Math.PI * 2);
    g.arc(x + 18 * s, y - 6 * s, 20 * s, 0, Math.PI * 2);
    g.arc(x + 36 * s, y, 15 * s, 0, Math.PI * 2);
    g.fill();
  }

  function drawSun(x, y, on, rayTargetX = null, rayTargetY = null, rayAlpha = 0) {
    g.save();
    if (on && rayAlpha > 0 && rayTargetX !== null && rayTargetY !== null) {
      g.save();
      const beamGrad = g.createLinearGradient(x, y, rayTargetX, rayTargetY);
      beamGrad.addColorStop(0, `rgba(255, 224, 102, ${0.42 * rayAlpha})`);
      beamGrad.addColorStop(1, `rgba(255, 224, 102, ${0.06 * rayAlpha})`);
      g.fillStyle = beamGrad;
      g.beginPath();
      g.moveTo(x - 14, y + 14);
      g.lineTo(x + 18, y - 10);
      g.lineTo(rayTargetX + 68, rayTargetY + 10);
      g.lineTo(rayTargetX - 68, rayTargetY + 10);
      g.closePath();
      g.fill();
      g.restore();
    }

    g.translate(x, y);
    if (on) {
      const pulse = 1 + Math.sin(time * 2.6) * 0.06;
      const glow = g.createRadialGradient(0, 0, 12, 0, 0, 48 * pulse);
      glow.addColorStop(0, 'rgba(255, 214, 70, 0.7)');
      glow.addColorStop(1, 'rgba(255, 214, 70, 0)');
      g.fillStyle = glow;
      g.beginPath();
      g.arc(0, 0, 48 * pulse, 0, Math.PI * 2);
      g.fill();

      g.strokeStyle = '#ffb703';
      g.lineWidth = 4;
      g.lineCap = 'round';
      for (let i = 0; i < 8; i++) {
        const a = time * 0.4 + (i * Math.PI) / 4;
        g.beginPath();
        g.moveTo(Math.cos(a) * 26, Math.sin(a) * 26);
        g.lineTo(Math.cos(a) * 35, Math.sin(a) * 35);
        g.stroke();
      }
    }
    const sunGrad = g.createRadialGradient(-6, -6, 3, 0, 0, 22);
    sunGrad.addColorStop(0, on ? '#fff3a0' : '#d8dee3');
    sunGrad.addColorStop(1, on ? '#ffb703' : '#9aa5ae');
    g.fillStyle = sunGrad;
    g.beginPath();
    g.arc(0, 0, 22, 0, Math.PI * 2);
    g.fill();
    g.restore();
    hitAreas.sun = { x, y, r: 28 };
  }

  function drawCalendar(x, y) {
    const cw = width < 480 ? 52 : 62;
    const ch = width < 480 ? 58 : 66;
    g.save();
    g.translate(x, y);
    const scaleY = calFlip > 0 ? Math.max(0.2, Math.abs(Math.cos(calFlip * Math.PI))) : 1;
    g.scale(1, scaleY);

    g.fillStyle = 'rgba(31,52,54,0.12)';
    rrect(3, 4, cw, ch, 8);
    g.fill();

    g.fillStyle = '#ffffff';
    rrect(0, 0, cw, ch, 8);
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 2;
    g.stroke();

    g.fillStyle = '#f2a28a';
    rrect(0, 0, cw, 18, 8);
    g.fill();
    g.fillRect(0, 10, cw, 8);

    g.fillStyle = '#1f3436';
    g.font = `700 ${width < 480 ? 22 : 26}px system-ui, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(`${state.day}`, cw / 2, ch * 0.56);

    g.fillStyle = '#5e7376';
    g.font = '700 13px system-ui, sans-serif';
    g.fillText('天', cw / 2, ch * 0.84);
    g.restore();
  }

  function drawPotWithPlant(cx, baseY, potW, potH, opts) {
    const {
      hasSoil = true,
      soilLevel = 1,
      soilWet = 1,
      hasSeed = true,
      dry = false,
      grow = 0.3,
      bloom = false,
      label = '',
      showFace = true,
      sad = false,
      thin = 0
    } = opts;

    g.fillStyle = 'rgba(31,52,54,0.16)';
    g.beginPath();
    g.ellipse(cx, baseY + 3, potW * 0.52, 7, 0, 0, Math.PI * 2);
    g.fill();

    const topW = potW * 1.12;
    const potTopY = baseY - potH;

    if (hasSoil && soilLevel > 0.02) {
      const fullH = potH * 0.76;
      const fillH = fullH * clamp01(soilLevel);
      const soilTopY = baseY - 3 - fillH;
      const ratioTop = (baseY - soilTopY) / potH;
      const halfWTop = (potW * 0.38) + ((topW * 0.44) - (potW * 0.38)) * ratioTop;

      const soilGrad = g.createLinearGradient(0, soilTopY, 0, baseY);
      if (dry) {
        soilGrad.addColorStop(0, '#c8a986');
        soilGrad.addColorStop(1, '#a68562');
      } else {
        const wFactor = clamp01(soilWet);
        const topR = Math.round(166 - wFactor * 60);
        const topG = Math.round(133 - wFactor * 55);
        const topB = Math.round(98 - wFactor * 43);
        const botR = Math.round(130 - wFactor * 56);
        const botG = Math.round(98 - wFactor * 48);
        const botB = Math.round(68 - wFactor * 34);
        soilGrad.addColorStop(0, `rgb(${topR},${topG},${topB})`);
        soilGrad.addColorStop(1, `rgb(${botR},${botG},${botB})`);
      }

      g.beginPath();
      g.moveTo(cx - halfWTop, soilTopY);
      g.lineTo(cx + halfWTop, soilTopY);
      g.lineTo(cx + potW * 0.38, baseY - 3);
      g.lineTo(cx - potW * 0.38, baseY - 3);
      g.closePath();
      g.fillStyle = soilGrad;
      g.fill();

      if (dry && soilLevel > 0.6) {
        g.strokeStyle = '#6f5238';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(cx - 12, soilTopY + 8);
        g.lineTo(cx - 4, soilTopY + 22);
        g.lineTo(cx + 6, soilTopY + 18);
        g.moveTo(cx + 10, soilTopY + 10);
        g.lineTo(cx + 16, soilTopY + 28);
        g.stroke();
      } else if (hasSeed && soilLevel > 0.6) {
        g.strokeStyle = 'rgba(244, 232, 200, 0.85)';
        g.lineWidth = 2;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(cx, soilTopY + 6);
        g.quadraticCurveTo(cx - 8, soilTopY + 22, cx - 14, soilTopY + 34);
        g.moveTo(cx, soilTopY + 8);
        g.quadraticCurveTo(cx + 9, soilTopY + 24, cx + 15, soilTopY + 38);
        g.moveTo(cx, soilTopY + 10);
        g.quadraticCurveTo(cx - 2, soilTopY + 28, cx + 2, soilTopY + 42);
        g.stroke();
      }

      if (hasSeed && grow <= 0.05 && soilLevel > 0.5) {
        g.fillStyle = '#d4a373';
        g.beginPath();
        g.ellipse(cx, soilTopY + 5, 8, 5, 0.2, 0, Math.PI * 2);
        g.fill();
      }
    }

    g.beginPath();
    g.moveTo(cx - topW * 0.5, potTopY);
    g.lineTo(cx + topW * 0.5, potTopY);
    g.lineTo(cx + potW * 0.42, baseY);
    g.lineTo(cx - potW * 0.42, baseY);
    g.closePath();
    g.fillStyle = 'rgba(220, 245, 250, 0.28)';
    g.fill();
    g.strokeStyle = 'rgba(120, 175, 190, 0.85)';
    g.lineWidth = 2.5;
    g.stroke();

    g.fillStyle = 'rgba(255,255,255,0.45)';
    g.fillRect(cx - potW * 0.34, potTopY + 10, 6, potH - 22);
    g.strokeStyle = '#ffffff';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(cx - topW * 0.5, potTopY);
    g.lineTo(cx + topW * 0.5, potTopY);
    g.stroke();

    const soilY = potTopY + potH * 0.24;
    if (hasSoil && hasSeed && grow > 0.05) {
      const sway = Math.sin(time * 2 + cx * 0.02) * (sad ? 1.5 : 3.5);
      const maxStem = Math.round(height * 0.33);
      const stemH = Math.max(24, maxStem * grow);
      const droopX = sad ? 18 + thin * 14 : sway;
      const droopFactor = sad ? Math.max(0.48, 0.82 - thin * 0.3) : 1;
      const topX = cx + droopX;
      const topY = soilY - stemH * droopFactor;

      const stemColor = sad ? '#c2a83e' : '#3a9b5c';
      const leafColor = sad ? '#d4b846' : '#4db868';
      const leafDark = sad ? '#9e882b' : '#2e7d47';

      g.strokeStyle = stemColor;
      g.lineWidth = sad ? Math.max(2.6, 5.2 - thin * 2.5) : 6 + grow * 2.5;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(cx, soilY + 2);
      g.quadraticCurveTo(cx + (sad ? droopX * 0.45 : sway * 0.4), soilY - stemH * 0.55, topX, topY);
      g.stroke();

      const leafSize = sad ? Math.max(10, 15 - thin * 3) : 14 + grow * 10;
      const leafDrop = sad ? 10 + thin * 10 : -8;
      drawLeaf(topX, topY + 6, -leafSize, leafDrop, leafColor, leafDark);
      drawLeaf(topX, topY + 6, leafSize, leafDrop + (sad ? 3 : 0), leafColor, leafDark);
      if (grow > 0.55 && !sad) {
        drawLeaf(cx + sway * 0.4, soilY - stemH * 0.48, -leafSize * 0.85, -10, leafColor, leafDark);
        drawLeaf(cx + sway * 0.4, soilY - stemH * 0.48, leafSize * 0.85, -10, leafColor, leafDark);
      }

      if (bloom) {
        const fc = topY - 12;
        g.fillStyle = '#f28482';
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3 + time * 0.2;
          g.beginPath();
          g.arc(topX + Math.cos(a) * 11, fc + Math.sin(a) * 11, 8, 0, Math.PI * 2);
          g.fill();
        }
        g.fillStyle = '#ffd166';
        g.beginPath();
        g.arc(topX, fc, 7, 0, Math.PI * 2);
        g.fill();
      }

      if (showFace) {
        drawFace(topX, topY - (bloom ? 38 : 26), sad ? 'sad' : 'happy');
      }
    } else if (showFace && state.step === 3 && !hasSoil) {
      drawFace(cx, potTopY - 24, 'wait');
    }

    if (label) {
      g.fillStyle = '#1f3436';
      g.font = '700 16px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'top';
      g.fillText(label, cx, baseY + 12);
    }

    return { cx, y: potTopY, w: potW, h: potH };
  }

  function drawLeaf(x, y, dx, dy, fill, stroke) {
    g.save();
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + dx * 0.5, y + dy - 12, x + dx, y + dy);
    g.quadraticCurveTo(x + dx * 0.5, y + dy + 12, x, y);
    g.fillStyle = fill;
    g.fill();
    g.strokeStyle = stroke;
    g.lineWidth = 1.8;
    g.stroke();
    g.restore();
  }

  function drawFace(x, y, mood) {
    g.save();
    g.translate(x, y);
    const r = width < 480 ? 15 : 18;
    g.fillStyle = mood === 'happy' ? '#ffe066' : mood === 'sad' ? '#ffd0b5' : '#e6f5f7';
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = mood === 'happy' ? '#d99b00' : mood === 'sad' ? '#c86b4a' : '#8cb3ba';
    g.lineWidth = 2;
    g.stroke();

    g.fillStyle = '#1f3436';
    g.beginPath();
    g.arc(-r * 0.34, -r * 0.14, 2.2, 0, Math.PI * 2);
    g.arc(r * 0.34, -r * 0.14, 2.2, 0, Math.PI * 2);
    g.fill();

    g.strokeStyle = '#1f3436';
    g.lineWidth = 2.2;
    g.lineCap = 'round';
    g.beginPath();
    if (mood === 'happy') {
      g.arc(0, r * 0.08, r * 0.36, 0.15 * Math.PI, 0.85 * Math.PI);
    } else if (mood === 'sad') {
      g.arc(0, r * 0.52, r * 0.34, 1.15 * Math.PI, 1.85 * Math.PI);
    } else {
      g.moveTo(-r * 0.25, r * 0.28);
      g.lineTo(r * 0.25, r * 0.28);
    }
    g.stroke();
    g.restore();
  }

  function drawCabinetBack(cx, baseY, cabW, cabH) {
    const x = cx - cabW / 2;
    const y = baseY - cabH;

    rrect(x, y, cabW, cabH, 10);
    g.fillStyle = '#2b3236';
    g.fill();
    g.strokeStyle = '#5c4028';
    g.lineWidth = 6;
    g.stroke();

    g.fillStyle = '#7c5332';
    rrect(x - 6, y - 9, cabW + 12, 13, 4);
    g.fill();

    return { x, y, w: cabW, h: cabH };
  }

  function drawCabinetGlassFront(cab) {
    g.save();
    // Dark tinted glass door so the plant inside is always visible
    rrect(cab.x + 3, cab.y + 3, cab.w - 6, cab.h - 6, 8);
    g.fillStyle = 'rgba(20, 26, 32, 0.38)';
    g.fill();

    // Subtle glass reflection streaks
    g.beginPath();
    rrect(cab.x + 3, cab.y + 3, cab.w - 6, cab.h - 6, 8);
    g.clip();
    g.fillStyle = 'rgba(255, 255, 255, 0.12)';
    g.beginPath();
    g.moveTo(cab.x + cab.w * 0.12, cab.y);
    g.lineTo(cab.x + cab.w * 0.28, cab.y);
    g.lineTo(cab.x - 10, cab.y + cab.h);
    g.lineTo(cab.x - cab.w * 0.16, cab.y + cab.h);
    g.closePath();
    g.fill();
    g.restore();

    // Door frame + knob
    g.strokeStyle = '#6b492d';
    g.lineWidth = 4;
    rrect(cab.x + 3, cab.y + 3, cab.w - 6, cab.h - 6, 8);
    g.stroke();
    g.fillStyle = '#f2c14e';
    g.beginPath();
    g.arc(cab.x + cab.w - 14, cab.y + cab.h * 0.52, 5, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#fff3e0';
    g.font = '700 16px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'top';
    g.fillText('黑櫃子', cab.x + cab.w / 2, cab.y + 10);
  }

  function drawSoilBag(x, y, tilt) {
    g.save();
    g.translate(x, y);
    g.rotate(tilt);

    const bagGrad = g.createLinearGradient(-22, -26, 22, 26);
    bagGrad.addColorStop(0, '#a47e5c');
    bagGrad.addColorStop(1, '#6f4e37');
    rrect(-22, -24, 44, 48, 8);
    g.fillStyle = bagGrad;
    g.fill();
    g.strokeStyle = '#4a3222';
    g.lineWidth = 2.5;
    g.stroke();

    // Bag top flap
    g.fillStyle = '#c4a484';
    rrect(-20, -26, 40, 10, 4);
    g.fill();

    g.fillStyle = '#fff5e6';
    g.font = '700 14px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('土', 0, 2);
    g.restore();
  }

  function drawWateringCan(x, y, tilt) {
    g.save();
    g.translate(x, y);
    g.rotate(tilt);

    g.strokeStyle = '#2d6a4f';
    g.lineWidth = 6;
    g.beginPath();
    g.arc(16, -2, 14, -Math.PI * 0.5, Math.PI * 0.5);
    g.stroke();

    g.strokeStyle = '#40916c';
    g.lineWidth = 8;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-18, 6);
    g.lineTo(-38, -10);
    g.stroke();

    const canGrad = g.createLinearGradient(-18, -16, 18, 16);
    canGrad.addColorStop(0, '#74c69d');
    canGrad.addColorStop(1, '#2d6a4f');
    rrect(-20, -14, 38, 30, 8);
    g.fillStyle = canGrad;
    g.fill();
    g.strokeStyle = '#1b4332';
    g.lineWidth = 2;
    g.stroke();

    g.restore();
    hitAreas.can = { x, y, r: 34 };
  }

  function getSpoutTip(x, y, tilt) {
    const lx = -38;
    const ly = -10;
    const cos = Math.cos(tilt);
    const sin = Math.sin(tilt);
    return {
      x: x + lx * cos - ly * sin,
      y: y + lx * sin + ly * cos
    };
  }

  function drawParticlesAndPops() {
    for (const gr of soilGrains) {
      g.fillStyle = '#5c4028';
      g.beginPath();
      g.arc(gr.x, gr.y, gr.r, 0, Math.PI * 2);
      g.fill();
    }
    for (const d of drops) {
      g.fillStyle = '#4da8da';
      g.beginPath();
      g.ellipse(d.x, d.y, 3.5, 6, 0, 0, Math.PI * 2);
      g.fill();
    }
    for (const p of particles) {
      const a = 1 - p.life / p.maxLife;
      g.globalAlpha = Math.max(0, a);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
    for (const pop of pops) {
      const t = pop.life / pop.maxLife;
      const scale = t < 0.25 ? 0.6 + (t / 0.25) * 0.6 : 1.2 - (t - 0.25) * 0.25;
      g.save();
      g.translate(pop.x, pop.y - t * 28);
      g.scale(scale, scale);
      g.globalAlpha = Math.max(0, 1 - t * t);
      g.font = '800 22px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 5;
      g.strokeStyle = '#ffffff';
      g.strokeText(pop.text, 0, 0);
      g.fillStyle = pop.color;
      g.fillText(pop.text, 0, 0);
      g.restore();
    }
  }

  function getWaterAnimPose(targetPot, baseX, baseY, progress) {
    const peakX = targetPot.cx + 42;
    const peakY = targetPot.y - 68;
    if (progress < 0.3) {
      const u = easeInOut(progress / 0.3);
      return {
        x: waterAnim.fromX + (peakX - waterAnim.fromX) * u,
        y: waterAnim.fromY + (peakY - waterAnim.fromY) * u,
        tilt: -0.15 * u,
        pouring: false
      };
    } else if (progress < 0.72) {
      const u = (progress - 0.3) / 0.42;
      const tilt = -0.15 - 0.58 * Math.sin(Math.min(1, u * 1.4) * (Math.PI / 2));
      return { x: peakX, y: peakY, tilt, pouring: true };
    } else {
      const u = easeInOut((progress - 0.72) / 0.28);
      return {
        x: peakX + (baseX - peakX) * u,
        y: peakY + (baseY - peakY) * u,
        tilt: -0.73 * (1 - u),
        pouring: false
      };
    }
  }

  function draw() {
    g.save();
    if (shakeTime > 0 && !reducedMotion) {
      g.translate(Math.sin(time * 55) * 5, 0);
    }
    const sillY = drawBackground();

    hitAreas.pots = [];
    const potW = Math.min(88, Math.max(62, width * 0.155));
    const potH = Math.min(76, Math.max(58, height * 0.22));
    const sunTargetX = width * 0.16;
    const sunTargetY = height * 0.2;

    if (state.step === 1) {
      drawSun(sunTargetX, sunTargetY, true, width * 0.32, sillY - 12, 0.35);
      drawCalendar(width - (width < 480 ? 64 : 78), 14);
      const xLeft = width * 0.32;
      const xRight = width * 0.68;

      const cab = drawCabinetBack(xRight, sillY, potW * 1.62, height * 0.60);
      const growLeft = 0.28 + state.day * 0.14;
      const growRight = Math.max(0.20, 0.28 + state.day * 0.03);
      const thinAmt = state.day / 5;

      hitAreas.pots.push(drawPotWithPlant(xLeft, sillY, potW, potH, {
        grow: growLeft,
        sad: false,
        thin: 0,
        label: '有光'
      }));
      hitAreas.pots.push(drawPotWithPlant(xRight, sillY, potW, potH, {
        grow: growRight,
        sad: state.day >= 1,
        thin: thinAmt,
        label: '沒光'
      }));
      drawCabinetGlassFront(cab);
    } else if (state.step === 2) {
      drawSun(sunTargetX, sunTargetY, true, width * 0.5, sillY - 12, 0.28);
      drawCalendar(width - (width < 480 ? 64 : 78), 14);
      const xLeft = width * 0.32;
      const xRight = width * 0.68;
      const growGood = 0.28 + state.day * (state.wateredDone ? 0.14 : 0.08);
      const growDry = Math.max(0.20, 0.28 - state.day * 0.02);

      hitAreas.pots.push(drawPotWithPlant(xLeft, sillY, potW, potH, {
        grow: growGood,
        sad: false,
        dry: false,
        soilWet: state.wateredDone ? 1 : 0.5,
        label: state.wateredDone ? '有水' : '準備澆水'
      }));
      hitAreas.pots.push(drawPotWithPlant(xRight, sillY, potW, potH, {
        grow: growDry,
        sad: state.day >= 1,
        dry: state.day >= 2,
        soilWet: Math.max(0, 0.5 - state.day * 0.15),
        label: '不澆水'
      }));

      dragCan.baseX = width * 0.87;
      dragCan.baseY = height * 0.30;
      if (waterAnim.active) {
        const p = clamp01(waterAnim.t / waterAnim.dur);
        const targetPot = hitAreas.pots[waterAnim.targetIdx] || hitAreas.pots[0];
        const pose = getWaterAnimPose(targetPot, dragCan.baseX, dragCan.baseY, p);
        drawWateringCan(pose.x, pose.y, pose.tilt);
      } else if (dragCan.active) {
        drawWateringCan(dragCan.x, dragCan.y, dragCan.tilt);
      } else {
        drawWateringCan(dragCan.baseX, dragCan.baseY, 0);
      }
    } else {
      const c = state.care;
      const pAnim = careAnim.active ? clamp01(careAnim.t / careAnim.dur) : 0;
      const potCX = width * 0.5;
      const potTopY = sillY - potH * 1.08;

      // Sun drawing (rises during 'light' animation)
      if (c.light) {
        drawSun(sunTargetX, sunTargetY, true, potCX, sillY - 10, 0.65);
      } else if (careAnim.active && careAnim.key === 'light') {
        const u = easeInOut(pAnim);
        const curY = height * 0.65 + (sunTargetY - height * 0.65) * u;
        drawSun(sunTargetX, curY, true, potCX, sillY - 10, u * 0.65);
      } else {
        drawSun(sunTargetX, sunTargetY, false);
      }

      drawCalendar(width - (width < 480 ? 64 : 78), 14);

      const soilLevel = c.soil ? 1 : (careAnim.active && careAnim.key === 'soil' ? clamp01((pAnim - 0.25) / 0.55) : 0);
      const soilWet = c.water ? 1 : (careAnim.active && careAnim.key === 'water' ? clamp01((pAnim - 0.35) / 0.45) : 0.05);
      const ready = c.soil && c.seed && c.light && c.water;
      const grow = ready ? Math.min(1, 0.12 + state.day * 0.18) : (c.soil && c.seed ? 0.05 : 0);

      hitAreas.pots.push(drawPotWithPlant(potCX, sillY, potW * 1.15, potH * 1.08, {
        hasSoil: c.soil || (careAnim.active && careAnim.key === 'soil'),
        soilLevel,
        soilWet,
        hasSeed: c.seed,
        dry: !c.water && c.soil && !(careAnim.active && careAnim.key === 'water'),
        grow,
        bloom: ready && state.day >= 5,
        sad: false,
        showFace: true,
        label: ready ? '照顧得真好！' : '空盆子'
      }));

      // Step 3 animations
      if (careAnim.active && careAnim.key === 'soil') {
        const bagX = potCX + 46;
        const bagBaseY = potTopY - 62;
        const startX = width * 0.14;
        const startY = sillY - 30;
        let bx = bagX, by = bagBaseY, btilt = 0;
        if (pAnim < 0.28) {
          const u = easeInOut(pAnim / 0.28);
          bx = startX + (bagX - startX) * u;
          by = startY + (bagBaseY - startY) * u;
          btilt = -0.25 * u;
        } else if (pAnim < 0.78) {
          btilt = -1.95;
        } else {
          const u = easeInOut((pAnim - 0.78) / 0.22);
          bx = bagX + (startX - bagX) * u;
          by = bagBaseY + (startY - bagBaseY) * u;
          btilt = -1.95 * (1 - u);
        }
        drawSoilBag(bx, by, btilt);
      } else if (careAnim.active && careAnim.key === 'seed') {
        const startY = potTopY - 125;
        const endY = potTopY + potH * 0.26;
        const u = easeInOut(clamp01(pAnim / 0.85));
        const sy = startY + (endY - startY) * u;
        g.save();
        g.translate(potCX, sy);
        g.rotate(u * Math.PI * 1.2);
        g.fillStyle = '#d4a373';
        g.strokeStyle = '#8b5e3c';
        g.lineWidth = 2;
        g.beginPath();
        g.ellipse(0, 0, 10, 6.5, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.restore();
      } else if (careAnim.active && careAnim.key === 'water') {
        const targetPot = hitAreas.pots[0];
        const baseX = width * 0.86;
        const baseY = height * 0.30;
        waterAnim.fromX = baseX;
        waterAnim.fromY = baseY;
        const pose = getWaterAnimPose(targetPot, baseX, baseY, pAnim);
        drawWateringCan(pose.x, pose.y, pose.tilt);
      }
    }

    drawParticlesAndPops();
    g.restore();
  }

  function tick(dtMs) {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    time += dt;
    if (calFlip > 0) calFlip = Math.max(0, calFlip - dt * 2.8);
    if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);

    if (waterAnim.active) {
      waterAnim.t += dt;
      const p = clamp01(waterAnim.t / waterAnim.dur);
      if (p >= 0.3 && p < 0.72) {
        waterAnim.dropTimer += dt;
        if (waterAnim.dropTimer > 0.055) {
          waterAnim.dropTimer = 0;
          const targetPot = hitAreas.pots[waterAnim.targetIdx] || hitAreas.pots[0];
          if (targetPot) {
            const pose = getWaterAnimPose(targetPot, dragCan.baseX, dragCan.baseY, p);
            const tip = getSpoutTip(pose.x, pose.y, pose.tilt);
            spawnWaterDrop(tip.x, tip.y);
          }
        }
      }
      if (waterAnim.t >= waterAnim.dur) {
        waterAnim.active = false;
        const targetPot = hitAreas.pots[waterAnim.targetIdx] || hitAreas.pots[0];
        if (targetPot) {
          spawnParticles(targetPot.cx, targetPot.y - 6, '#4da8da', 8);
          spawnPop(targetPot.cx, targetPot.y - 62, '澆好水囉！', '#1f555c');
        }
        renderUI();
      }
    }

    if (careAnim.active) {
      careAnim.t += dt;
      const p = clamp01(careAnim.t / careAnim.dur);
      const targetPot = hitAreas.pots[0];
      if (careAnim.key === 'soil' && p >= 0.26 && p < 0.78 && targetPot) {
        careAnim.grainTimer += dt;
        if (careAnim.grainTimer > 0.04) {
          careAnim.grainTimer = 0;
          spawnSoilGrain(targetPot.cx, targetPot.y - 36);
        }
      } else if (careAnim.key === 'water' && p >= 0.3 && p < 0.72 && targetPot) {
        careAnim.dropTimer += dt;
        if (careAnim.dropTimer > 0.05) {
          careAnim.dropTimer = 0;
          const baseX = width * 0.86;
          const baseY = height * 0.30;
          waterAnim.fromX = baseX;
          waterAnim.fromY = baseY;
          const pose = getWaterAnimPose(targetPot, baseX, baseY, p);
          const tip = getSpoutTip(pose.x, pose.y, pose.tilt);
          spawnWaterDrop(tip.x, tip.y);
        }
      }
      if (careAnim.t >= careAnim.dur) {
        finishCareAnim(careAnim.key);
      }
    }

    for (let i = soilGrains.length - 1; i >= 0; i--) {
      const gr = soilGrains[i];
      gr.life += dt;
      gr.x += gr.vx * dt;
      gr.y += gr.vy * dt;
      gr.vy += 120 * dt;
      if (gr.life >= gr.maxLife) soilGrains.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 150 * dt;
      if (p.life >= p.maxLife) particles.splice(i, 1);
    }
    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.life += dt;
      d.x += (d.vx || 0) * dt;
      d.y += d.vy * dt;
      if (d.life >= d.maxLife) drops.splice(i, 1);
    }
    for (let i = pops.length - 1; i >= 0; i--) {
      const pop = pops[i];
      pop.life += dt;
      if (pop.life >= pop.maxLife) pops.splice(i, 1);
    }

    draw();
  }

  function resize() {
    const rect = stageWrap.getBoundingClientRect();
    const cssW = Math.max(300, Math.round(rect.width || 600));
    const aspect = cssW < 520 ? 0.68 : 0.5;
    const cssH = Math.max(240, Math.min(520, Math.round(cssW * aspect)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = cssW;
    height = cssH;
    canvas.style.height = cssH + 'px';
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function getPos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (state.phase === 'guess' || isBusy()) return;
    const p = getPos(e);
    if (state.step === 2 && !state.wateredDone && hitAreas.can) {
      const dx = p.x - hitAreas.can.x;
      const dy = p.y - hitAreas.can.y;
      if (dx * dx + dy * dy <= hitAreas.can.r * hitAreas.can.r * 1.5) {
        dragCan.active = true;
        dragCan.x = p.x;
        dragCan.y = p.y;
        dragCan.tilt = -0.25;
        canvas.setPointerCapture(e.pointerId);
      }
    }
  }, { signal });

  canvas.addEventListener('pointermove', (e) => {
    if (!dragCan.active) return;
    const p = getPos(e);
    dragCan.x = p.x;
    dragCan.y = p.y;
  }, { signal });

  canvas.addEventListener('pointerup', () => {
    if (!dragCan.active) return;
    const fx = dragCan.x;
    const fy = dragCan.y;
    dragCan.active = false;
    dragCan.tilt = 0;
    const leftPot = hitAreas.pots[0];
    if (leftPot && Math.abs(fx - leftPot.cx) < leftPot.w * 1.25 && Math.abs(fy - leftPot.y) < 150) {
      startWaterAnim(fx, fy, 0);
    }
  }, { signal });

  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (state.phase === 'act') advanceDay();
    }
  }, { signal });

  tabs.forEach(t => {
    t.addEventListener('click', () => {
      sfxClick();
      setStep(Number(t.dataset.step));
    }, { signal });
  });

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) { sfxClick(); setStep(state.step - 1); }
  }, { signal });

  nextBtn.addEventListener('click', () => {
    if (state.step < 3) { sfxClick(); setStep(state.step + 1); }
  }, { signal });

  muteBtn.addEventListener('click', () => {
    if (!ctx.audio) return;
    ctx.audio.setEnabled(!ctx.audio.enabled);
    muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
  }, { signal });

  const ro = new ResizeObserver(resize);
  ro.observe(stageWrap);

  function getStateJSON() {
    return {
      step: state.step,
      phase: state.phase,
      guess: state.guess,
      day: state.day,
      plants: state.plants.map(p => ({
        light: !!p.light,
        water: !!p.water,
        soil: !!p.soil,
        health: Number(p.health.toFixed(2))
      })),
      done: !!state.done
    };
  }

  function reset() {
    setStep(1);
  }

  function destroy() {
    ro.disconnect();
  }

  initPlantsForStep(1);
  resize();
  if (ctx.shot === 'poster') {
    setStep(3);
    state.guess = 'bloom';
    state.phase = 'done';
    state.care = { soil: true, seed: true, light: true, water: true };
    state.day = 5;
    updateHealth();
    state.done = true;
    renderUI();
    draw();
  } else {
    renderUI();
  }

  ctx.onTick(tick);

  (window.__labs ||= {})['L1_plant'] = {
    setStep: (n) => { setStep(n); return getStateJSON(); },
    setParam: (k, v) => {
      if (k === 'day') { state.day = Math.max(0, Math.min(5, Number(v) || 0)); updateHealth(); renderUI(); }
      if (k === 'guess') { state.guess = v; state.phase = 'act'; renderUI(); }
      return getStateJSON();
    },
    run: () => { runDemo(); return getStateJSON(); },
    state: getStateJSON
  };

  return { reset, destroy };
}
