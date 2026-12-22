export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--line:#d7e6e8;--ink:#1f3436;--sub:#5e7376;--main:#1f555c;--main-soft:#e6f5f7;--accent:#f2a28a;--ok:#2e8b57;--ok-soft:#e8f7ee;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.lab-tabs{display:flex;flex:1;gap:6px;min-width:0}.lab-tabs .ck-ui-tab{flex:1;min-width:0;white-space:nowrap;padding-left:6px;padding-right:6px}.lab-mute{flex:0 0 auto;min-width:48px;min-height:48px}.lab-stage{position:relative;width:100%;background:#dff0f5;border:1px solid var(--line);border-radius:14px;overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;height:auto;touch-action:none;outline:none}.lab-canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--main)}.lab-bottom{display:flex;gap:10px;align-items:stretch}.lab-msg{flex:1.2;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-ctrl{flex:1;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;min-width:0}.lab-q{margin:0;font-size:24px;font-weight:700;line-height:1.3;color:var(--ink)}.lab-res{margin:0;font-size:22px;font-weight:700;line-height:1.35;color:var(--main)}.lab-res.is-ok{color:var(--ok)}.lab-quote{margin:0;font-size:16px;line-height:1.4;color:var(--sub);background:var(--main-soft);border-left:4px solid var(--main);border-radius:8px;padding:8px 10px}.lab-done{margin:0;font-size:22px;font-weight:700;color:var(--ok);background:var(--ok-soft);border:1px solid #b6e0c6;border-radius:10px;padding:10px 12px;line-height:1.35}.lab-choices{display:flex;gap:8px;flex-wrap:wrap}.lab-choices .ck-ui-choice{flex:1 1 110px;min-height:54px;white-space:nowrap}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-ops-row{display:flex;gap:8px;flex-wrap:wrap}.lab-ops .ck-ui-op{width:100%;min-height:54px;white-space:nowrap}.lab-ops-row .ck-ui-op{flex:1 1 auto;width:auto}.lab-secs{display:flex;gap:8px;flex-wrap:wrap}.lab-secs .ck-ui-sec{flex:1 1 110px;min-height:48px;white-space:nowrap}.lab-ctrl .ck-ui-nav{margin-top:auto;display:flex;gap:8px;padding-top:6px}.lab-ctrl .ck-ui-nav .ck-ui-prev,.lab-ctrl .ck-ui-nav .ck-ui-next{flex:1;min-height:52px;white-space:nowrap}.lab-hidden{display:none !important}@media (max-width:559px){.lab{padding:8px}.lab-bottom{flex-direction:column}.lab-q{font-size:21px}.lab-res,.lab-done{font-size:19px}.lab-ops-row{flex-wrap:nowrap}.lab-ops-row .ck-ui-op{padding-left:6px;padding-right:6px;font-size:14px}}@media (max-width:520px){.lab-tabs .ck-ui-tab{font-size:12px;padding-left:4px;padding-right:4px;min-height:44px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs lab-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 空地</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 種花草</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 做一個家</button></div><button type=\"button\" class=\"ck-ui-icon lab-mute\" data-role=\"mute\" aria-label=\"開啟聲音\" title=\"開啟聲音\">🔊</button></div><div class=\"lab-stage\" data-role=\"stage\"><canvas class=\"lab-canvas\" data-role=\"canvas\" tabindex=\"0\" aria-label=\"舊校地與四隻動物互動場景\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg\" data-role=\"msg\"><p class=\"lab-q\" data-role=\"q\"></p><div class=\"lab-choices\" data-role=\"choices\"></div><p class=\"lab-res lab-hidden\" data-role=\"res\"></p><p class=\"lab-done lab-hidden\" data-role=\"done\"></p><p class=\"lab-quote lab-hidden\" data-role=\"quote\"></p></div><div class=\"lab-ctrl\" data-role=\"ctrl\"><div class=\"lab-ops\" data-role=\"ops\"></div><div class=\"lab-secs\" data-role=\"secs\"></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-role=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-role=\"next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const signal = ctx.signal;
  const stage = root.querySelector('[data-role="stage"]');
  const canvas = root.querySelector('[data-role="canvas"]');
  const g = canvas.getContext('2d');
  const elQ = root.querySelector('[data-role="q"]');
  const elChoices = root.querySelector('[data-role="choices"]');
  const elRes = root.querySelector('[data-role="res"]');
  const elDone = root.querySelector('[data-role="done"]');
  const elQuote = root.querySelector('[data-role="quote"]');
  const elOps = root.querySelector('[data-role="ops"]');
  const elSecs = root.querySelector('[data-role="secs"]');
  const btnPrev = root.querySelector('[data-role="prev"]');
  const btnNext = root.querySelector('[data-role="next"]');
  const btnMute = root.querySelector('[data-role="mute"]');
  const tabBtns = Array.from(root.querySelectorAll('.ck-ui-tab'));

  const reducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const NEEDS = {
    butterfly: ['plants'],
    rabbit: ['plants', 'shrubs'],
    frog: ['pond', 'plants'],
    bird: ['shrubs', 'pond']
  };

  const ANIMAL_FEEDBACK = {
    butterfly: { p: [0.35, 0.50], t: '飛來囉！', c: '#d96b98' },
    rabbit: { p: [0.36, 0.80], t: '蹦蹦跳！', c: '#c97b42' },
    frog: { p: [0.63, 0.75], t: '呱！', c: '#2e8b57' },
    bird: { p: [0.76, 0.39], t: '啾啾！', c: '#3578b8' }
  };

  const state = {
    step: 1,
    phase: 'guess',
    guess: null,
    has: { plants: false, pond: false, shrubs: false },
    animals: { butterfly: false, rabbit: false, frog: false, bird: false },
    done: false
  };

  const anim = {
    t: 0,
    plantsG: 0,
    pondG: 0,
    shrubsG: 0,
    waitTimer: 0,
    waiting: false,
    leftAway: false,
    animalP: { butterfly: 0, rabbit: 0, frog: 0, bird: 0 },
    pendingAnimals: {},
    particles: [],
    pops: []
  };

  let cssW = 640;
  let cssH = 380;
  let destroyed = false;

  const STEPS = {
    1: {
      q: '空空的地，動物會來嗎？',
      choices: [
        { id: 'yes', label: '✅ 會' },
        { id: 'no', label: '❌ 不會' }
      ],
      correct: 'no',
      resOk: '答對了！沒有食物、水和家，動物不會來。',
      resNo: '再看看！沒有食物、水和家，動物不會來。',
      quote: '課本說：「動物也需要水才能生存與生長。」「動物也需要庇護所（shelter）。」'
    },
    2: {
      q: '種了花草，誰會先來？',
      choices: [
        { id: 'butterfly', label: '🦋 蝴蝶' },
        { id: 'frog', label: '🐸 青蛙' }
      ],
      correct: 'butterfly',
      resOk: '答對了！蝴蝶吃花蜜，牠來了！',
      resNo: '看這邊！蝴蝶吃花蜜，牠來了！',
      quote: '課本說：「動物需要吃食物。」'
    },
    3: {
      q: '幫所有動物做一個家！',
      choices: [],
      correct: null,
      resOk: '',
      resNo: '',
      quote: '課本說：「動物要如何建造棲身之處？」'
    }
  };

  function beep(freq, dur, type = 'sine', vol = 0.08, delay = 0) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  function sfxClick() { beep(520, 0.08, 'triangle', 0.06); }
  function sfxGrow() { beep(340, 0.12, 'sine', 0.07); beep(460, 0.14, 'sine', 0.07, 0.06); }
  function sfxSplash() { beep(260, 0.15, 'sine', 0.08); beep(390, 0.12, 'triangle', 0.06, 0.05); }
  function sfxHappy() {
    beep(523, 0.14, 'sine', 0.08, 0);
    beep(659, 0.14, 'sine', 0.08, 0.09);
    beep(784, 0.22, 'sine', 0.09, 0.18);
  }
  function sfxNo() {
    beep(240, 0.14, 'triangle', 0.07, 0);
    beep(190, 0.18, 'triangle', 0.07, 0.1);
  }

  function spawnParticles(nx, ny, color, count = 12) {
    if (reducedMotion) return;
    const x = nx * cssW;
    const y = ny * cssH;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 40 + Math.random() * 70;
      anim.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        r: 3 + Math.random() * 4,
        life: 0.7 + Math.random() * 0.4,
        maxLife: 1.0,
        color
      });
    }
  }

  function spawnPop(nx, ny, text, color = '#1f555c') {
    if (reducedMotion) return;
    anim.pops.push({ x: nx * cssW, y: ny * cssH, text, color, life: 1.1, maxLife: 1.1 });
  }

  function updateMuteBtn() {
    const on = !!(ctx.audio && ctx.audio.enabled);
    btnMute.textContent = on ? '🔊' : '🔇';
    const label = on ? '靜音' : '開啟聲音';
    btnMute.setAttribute('aria-label', label);
    btnMute.title = label;
  }

  function satisfied(id) {
    return NEEDS[id].every(k => state.has[k]);
  }

  function recalcAnimals(silent = false) {
    const newlyIn = [];
    for (const id of Object.keys(NEEDS)) {
      const ok = satisfied(id);
      if (ok && !state.animals[id]) {
        state.animals[id] = true;
        delete anim.pendingAnimals[id];
        newlyIn.push(id);
      } else if (!ok) {
        delete anim.pendingAnimals[id];
        if (state.animals[id]) state.animals[id] = false;
      }
    }
    state.done = Object.values(state.animals).every(Boolean);
    if (!silent && newlyIn.length > 0) {
      sfxHappy();
      for (const id of newlyIn) {
        const info = ANIMAL_FEEDBACK[id];
        spawnParticles(info.p[0], info.p[1], info.c, 12);
        spawnPop(info.p[0], info.p[1] - 0.1, info.t, info.c);
      }
    }
  }

  function scheduleAnimals() {
    for (const id of Object.keys(NEEDS)) {
      const ok = satisfied(id);
      if (ok && !state.animals[id] && !(id in anim.pendingAnimals)) {
        anim.pendingAnimals[id] = 1.0;
      } else if (!ok) {
        delete anim.pendingAnimals[id];
        state.animals[id] = false;
      }
    }
    state.done = Object.values(state.animals).every(Boolean);
  }

  function addFeature(kind) {
    if (state.step === 1) return;
    if (state.step === 2 && (state.phase === 'guess' || kind !== 'plants')) return;
    if (!state.has[kind]) {
      state.has[kind] = true;
      if (kind === 'pond') sfxSplash();
      else sfxGrow();
      if (kind === 'plants') {
        spawnParticles(0.32, 0.66, '#f2a28a', 14);
        spawnPop(0.32, 0.56, '長出來！', '#2e8b57');
      } else if (kind === 'pond') {
        spawnParticles(0.62, 0.69, '#5bb5d5', 14);
        spawnPop(0.62, 0.58, '咕嚕！', '#1f555c');
      } else if (kind === 'shrubs') {
        spawnParticles(0.75, 0.48, '#4e9a52', 14);
        spawnPop(0.75, 0.36, '沙沙～', '#2e8b57');
      }
      scheduleAnimals();
    }
    if (state.step === 2 && kind === 'plants') {
      state.phase = 'result';
    }
    renderUI();
  }

  function triggerWait() {
    if (state.step !== 1 || state.phase === 'guess') return;
    anim.waiting = true;
    anim.waitTimer = 1.05;
    anim.leftAway = false;
    state.phase = 'result';
    sfxNo();
    spawnPop(0.5, 0.42, '搖搖頭…', '#8c5a3c');
    renderUI();
  }

  function setStep(n, opts = {}) {
    const next = Math.max(1, Math.min(3, Number(n) || 1));
    state.step = next;
    anim.waiting = false;
    anim.waitTimer = 0;
    anim.leftAway = false;
    anim.pendingAnimals = {};

    if (next === 1) {
      state.phase = 'guess';
      state.guess = null;
      state.has = { plants: false, pond: false, shrubs: false };
      state.animals = { butterfly: false, rabbit: false, frog: false, bird: false };
      state.done = false;
      anim.plantsG = 0;
      anim.pondG = 0;
      anim.shrubsG = 0;
      anim.animalP = { butterfly: 0, rabbit: 0, frog: 0, bird: 0 };
    } else if (next === 2) {
      state.phase = 'guess';
      state.guess = null;
      if (!opts.keepHas) {
        state.has = { plants: false, pond: false, shrubs: false };
        anim.plantsG = 0;
        anim.pondG = 0;
        anim.shrubsG = 0;
        recalcAnimals(true);
        anim.animalP = { butterfly: 0, rabbit: 0, frog: 0, bird: 0 };
      }
    } else if (next === 3) {
      state.phase = 'play';
      state.guess = null;
      recalcAnimals(true);
    }
    renderUI();
  }

  function retryStep() {
    sfxClick();
    anim.pendingAnimals = {};
    if (state.step === 3) {
      state.has = { plants: false, pond: false, shrubs: false };
      anim.plantsG = 0;
      anim.pondG = 0;
      anim.shrubsG = 0;
      anim.animalP = { butterfly: 0, rabbit: 0, frog: 0, bird: 0 };
      recalcAnimals(true);
      state.phase = 'play';
    } else {
      setStep(state.step, { keepHas: false });
    }
    renderUI();
  }

  function reset() {
    setStep(1, { keepHas: false });
    anim.particles = [];
    anim.pops = [];
  }

  function runDemo() {
    if (state.step === 1) {
      state.guess = 'no';
      state.phase = 'act';
      triggerWait();
    } else if (state.step === 2) {
      state.guess = 'butterfly';
      state.phase = 'act';
      addFeature('plants');
    } else if (state.step === 3) {
      addFeature('plants');
      addFeature('pond');
      addFeature('shrubs');
    }
  }

  function renderUI() {
    tabBtns.forEach(btn => {
      const s = Number(btn.dataset.step);
      const active = s === state.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const cfg = STEPS[state.step];
    elQ.textContent = cfg.q;

    elChoices.innerHTML = '';
    if (cfg.choices.length > 0) {
      elChoices.classList.remove('lab-hidden');
      for (const ch of cfg.choices) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (state.guess === ch.id ? ' is-selected' : '');
        b.textContent = ch.label;
        b.addEventListener('click', () => {
          sfxClick();
          state.guess = ch.id;
          if (state.phase === 'guess') state.phase = 'act';
          renderUI();
        }, { signal });
        elChoices.appendChild(b);
      }
    } else {
      elChoices.classList.add('lab-hidden');
    }

    if (state.phase === 'result' && state.step !== 3) {
      const ok = state.guess === cfg.correct;
      elRes.textContent = ok ? cfg.resOk : cfg.resNo;
      elRes.classList.toggle('is-ok', ok);
      elRes.classList.remove('lab-hidden');
      elQuote.textContent = cfg.quote;
      elQuote.classList.remove('lab-hidden');
    } else if (state.step === 3) {
      elRes.classList.add('lab-hidden');
      elQuote.textContent = cfg.quote;
      elQuote.classList.remove('lab-hidden');
    } else {
      elRes.classList.add('lab-hidden');
      elQuote.classList.add('lab-hidden');
    }

    if (state.step === 3 && state.done) {
      elDone.textContent = '🎉 有食物、水和家，動物就能住在這裡！';
      elDone.classList.remove('lab-hidden');
    } else {
      elDone.classList.add('lab-hidden');
    }

    elOps.innerHTML = '';
    elSecs.innerHTML = '';

    if (state.step === 1) {
      if (state.phase !== 'guess') {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-op';
        b.textContent = '👀 等一等';
        b.disabled = state.phase === 'result';
        b.addEventListener('click', triggerWait, { signal });
        elOps.appendChild(b);
      }
      if (state.phase === 'result') {
        const s = document.createElement('button');
        s.type = 'button';
        s.className = 'ck-ui-sec';
        s.textContent = '↺ 再試一次';
        s.addEventListener('click', retryStep, { signal });
        elSecs.appendChild(s);
      }
    } else if (state.step === 2) {
      if (state.phase !== 'guess') {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-op' + (state.has.plants ? ' is-on' : '');
        b.textContent = '🌼 種花草';
        b.disabled = state.has.plants;
        b.addEventListener('click', () => addFeature('plants'), { signal });
        elOps.appendChild(b);
      }
      if (state.phase === 'result') {
        const s = document.createElement('button');
        s.type = 'button';
        s.className = 'ck-ui-sec';
        s.textContent = '↺ 再試一次';
        s.addEventListener('click', retryStep, { signal });
        elSecs.appendChild(s);
      }
    } else if (state.step === 3) {
      const row = document.createElement('div');
      row.className = 'lab-ops-row';
      const items = [
        { key: 'plants', label: '🌼 種花草' },
        { key: 'pond', label: '💧 挖池塘' },
        { key: 'shrubs', label: '🌳 放樹和灌木' }
      ];
      for (const it of items) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-op' + (state.has[it.key] ? ' is-on' : '');
        b.textContent = it.label;
        b.disabled = state.has[it.key];
        b.addEventListener('click', () => addFeature(it.key), { signal });
        row.appendChild(b);
      }
      elOps.appendChild(row);

      const s = document.createElement('button');
      s.type = 'button';
      s.className = 'ck-ui-sec';
      s.textContent = '↺ 重新開始';
      s.addEventListener('click', retryStep, { signal });
      elSecs.appendChild(s);
    }

    btnPrev.disabled = state.step <= 1;
    btnNext.disabled = state.step >= 3;
    updateMuteBtn();
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    const w = Math.max(1, Math.min(800, rect.width || 600));
    const ratio = w < 520 ? 0.95 : 0.56;
    const h = Math.max(240, Math.min(520, Math.round(w * ratio)));
    cssW = w;
    cssH = h;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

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

  function drawSkyAndHills(t) {
    const sky = g.createLinearGradient(0, 0, 0, cssH * 0.5);
    sky.addColorStop(0, '#9ad4ec');
    sky.addColorStop(1, '#e6f5f9');
    g.fillStyle = sky;
    g.fillRect(0, 0, cssW, cssH * 0.52);

    // Sun
    const sunX = cssW * 0.50;
    const sunY = cssH * 0.14;
    const sunR = Math.min(cssW, cssH) * 0.065;
    const sg = g.createRadialGradient(sunX, sunY, sunR * 0.2, sunX, sunY, sunR * 2.1);
    sg.addColorStop(0, 'rgba(255, 232, 130, 0.95)');
    sg.addColorStop(0.5, 'rgba(255, 232, 130, 0.3)');
    sg.addColorStop(1, 'rgba(255, 232, 130, 0)');
    g.fillStyle = sg;
    g.beginPath();
    g.arc(sunX, sunY, sunR * 2.1, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffe066';
    g.beginPath();
    g.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    g.fill();

    // Clouds
    const drift = reducedMotion ? 0 : (t * 8) % (cssW + 160);
    drawCloud(((cssW * 0.28 + drift) % (cssW + 140)) - 70, cssH * 0.13, 0.9);
    drawCloud(((cssW * 0.72 + drift * 0.7) % (cssW + 140)) - 70, cssH * 0.10, 1.05);

    // Soft distant hills
    g.fillStyle = '#b9dec4';
    g.beginPath();
    g.moveTo(0, cssH * 0.48);
    g.quadraticCurveTo(cssW * 0.22, cssH * 0.29, cssW * 0.5, cssH * 0.45);
    g.quadraticCurveTo(cssW * 0.78, cssH * 0.31, cssW, cssH * 0.46);
    g.lineTo(cssW, cssH * 0.52);
    g.lineTo(0, cssH * 0.52);
    g.closePath();
    g.fill();

    // Outer grass frame
    const gr = g.createLinearGradient(0, cssH * 0.42, 0, cssH);
    gr.addColorStop(0, '#c6e8b5');
    gr.addColorStop(1, '#a2d493');
    g.fillStyle = gr;
    g.fillRect(0, cssH * 0.44, cssW, cssH * 0.56);
  }

  function drawCloud(x, y, s) {
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.beginPath();
    g.arc(x, y, 16 * s, 0, Math.PI * 2);
    g.arc(x + 17 * s, y - 6 * s, 19 * s, 0, Math.PI * 2);
    g.arc(x + 36 * s, y, 15 * s, 0, Math.PI * 2);
    g.fill();
  }

  function drawLotAndFence() {
    const lx = cssW * 0.17;
    const ly = cssH * 0.43;
    const lw = cssW * 0.66;
    const lh = cssH * 0.45;

    // Ground shadow
    g.fillStyle = 'rgba(70, 50, 30, 0.12)';
    roundRectPath(lx + 4, ly + 8, lw, lh, 24);
    g.fill();

    // Dirt patch
    const dirt = g.createLinearGradient(lx, ly, lx, ly + lh);
    dirt.addColorStop(0, '#c99c72');
    dirt.addColorStop(0.55, '#b68356');
    dirt.addColorStop(1, '#9e6e44');
    g.fillStyle = dirt;
    roundRectPath(lx, ly, lw, lh, 22);
    g.fill();
    g.strokeStyle = '#8b5e38';
    g.lineWidth = 2;
    g.stroke();

    // Subtle dirt pebbles
    g.fillStyle = 'rgba(255,235,210,0.28)';
    const dots = [[0.24,0.55],[0.38,0.74],[0.52,0.61],[0.45,0.78],[0.66,0.54],[0.71,0.77],[0.31,0.81]];
    for (const [dx, dy] of dots) {
      g.beginPath();
      g.ellipse(dx * cssW, dy * cssH, 7, 3.5, 0.2, 0, Math.PI * 2);
      g.fill();
    }

    // Small wooden fence on top-left edge of lot
    const fx = lx + lw * 0.08;
    const fy = ly - 16;
    const fw = lw * 0.28;
    g.fillStyle = '#a06a3e';
    g.fillRect(fx, fy + 6, fw, 6);
    g.fillRect(fx, fy + 16, fw, 6);
    const posts = 4;
    for (let i = 0; i < posts; i++) {
      const px = fx + (fw / (posts - 1)) * i - 4;
      g.fillStyle = '#bc8252';
      roundRectPath(px, fy, 8, 28, 3);
      g.fill();
      g.fillStyle = '#8c5a32';
      g.fillRect(px + 5, fy + 2, 2, 24);
    }
  }

  function envScale() {
    return Math.max(0.7, Math.min(1.45, cssW / 540));
  }

  function drawPlants(p, t) {
    if (p <= 0.01) return;
    const es = envScale();
    const sway = reducedMotion ? 0 : Math.sin(t * 2.2) * 3;
    const spots = [
      { x: 0.25, y: 0.62, c: '#ff7fa3', s: 1.05 },
      { x: 0.32, y: 0.56, c: '#ffd166', s: 1.15 },
      { x: 0.37, y: 0.69, c: '#ff9b71', s: 1.1 },
      { x: 0.21, y: 0.62, c: '#c6a4ff', s: 1.0 },
      { x: 0.43, y: 0.64, c: '#ff7fa3', s: 0.95 },
      { x: 0.47, y: 0.77, c: '#ffd166', s: 0.9 }
    ];
    for (const f of spots) {
      const x = f.x * cssW;
      const y = f.y * cssH;
      const sc = p * f.s * es;
      g.save();
      g.translate(x, y);
      g.scale(sc, sc);
      g.strokeStyle = '#3c8d40';
      g.lineWidth = 3.2;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(-8 + sway * 0.4, -12, -12 + sway, -18);
      g.moveTo(0, 0);
      g.quadraticCurveTo(6 + sway * 0.4, -10, 10 + sway, -16);
      g.moveTo(0, 0);
      g.quadraticCurveTo(sway * 0.5, -14, sway, -25);
      g.stroke();

      g.translate(sway, -25);
      g.fillStyle = f.c;
      for (let i = 0; i < 5; i++) {
        const a = (Math.PI * 2 * i) / 5;
        g.beginPath();
        g.arc(Math.cos(a) * 6.5, Math.sin(a) * 6.5, 5.2, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = '#ffe066';
      g.beginPath();
      g.arc(0, 0, 4.4, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
  }

  function drawPond(p, t) {
    if (p <= 0.01) return;
    const x = cssW * 0.62;
    const y = cssH * 0.71;
    const rx = cssW * 0.165 * p;
    const ry = cssH * 0.115 * p;

    g.fillStyle = '#7e5a3a';
    g.beginPath();
    g.ellipse(x, y, rx + 5, ry + 4, -0.06, 0, Math.PI * 2);
    g.fill();

    const wg = g.createRadialGradient(x - rx * 0.25, y - ry * 0.25, 4, x, y, rx);
    wg.addColorStop(0, '#8fe0f5');
    wg.addColorStop(0.7, '#4aa9cf');
    wg.addColorStop(1, '#2f7da3');
    g.fillStyle = wg;
    g.beginPath();
    g.ellipse(x, y, rx, ry, -0.06, 0, Math.PI * 2);
    g.fill();

    if (p > 0.5) {
      const rp = reducedMotion ? 0.5 : (t * 0.7) % 1;
      g.strokeStyle = `rgba(255,255,255,${(1 - rp) * 0.5})`;
      g.lineWidth = 2;
      g.beginPath();
      g.ellipse(x + rx * 0.18, y, rx * 0.22 * (0.5 + rp), ry * 0.24 * (0.5 + rp), 0, 0, Math.PI * 2);
      g.stroke();
    }

    if (p > 0.7) {
      const lx = x - rx * 0.28;
      const ly = y + ry * 0.1;
      g.fillStyle = '#4f9f4c';
      g.beginPath();
      g.ellipse(lx, ly, 18 * p * Math.min(1.2, envScale()), 11 * p * Math.min(1.2, envScale()), 0.1, 0.3, Math.PI * 2 - 0.15);
      g.lineTo(lx, ly);
      g.closePath();
      g.fill();
    }
  }

  function drawShrubs(p, t) {
    if (p <= 0.01) return;
    const es = envScale();
    const sway = reducedMotion ? 0 : Math.sin(t * 1.8) * 2.5;

    // Shrub in the lower-left corner inside the lot
    g.save();
    g.translate(cssW * 0.17 + 34 * es + 8, cssH * 0.88 - 14 * es - 4);
    g.scale(p * es, p * es);
    g.fillStyle = '#3f8a42';
    g.beginPath();
    g.arc(-16, -4, 17, 0, Math.PI * 2);
    g.arc(16, -4, 17, 0, Math.PI * 2);
    g.arc(0, -16, 20, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#62b35e';
    g.beginPath();
    g.arc(-7, -17, 10, 0, Math.PI * 2);
    g.arc(10, -12, 8, 0, Math.PI * 2);
    g.fill();
    g.restore();

    // Big tree on right-back
    g.save();
    g.translate(cssW * 0.72, cssH * 0.56);
    g.scale(p * es, p * es);
    g.fillStyle = '#7d4f2d';
    roundRectPath(-10, -48, 20, 50, 6);
    g.fill();
    g.fillStyle = '#99643c';
    g.fillRect(-6, -46, 6, 44);

    g.translate(sway, -54);
    g.fillStyle = '#327b3c';
    g.beginPath();
    g.arc(-25, 4, 26, 0, Math.PI * 2);
    g.arc(25, 4, 26, 0, Math.PI * 2);
    g.arc(0, -16, 30, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#5ab059';
    g.beginPath();
    g.arc(-9, -20, 17, 0, Math.PI * 2);
    g.arc(13, -4, 14, 0, Math.PI * 2);
    g.fill();
    // Little nest
    g.fillStyle = '#b07b48';
    g.beginPath();
    g.ellipse(14, 5, 13, 6.5, 0, 0, Math.PI);
    g.fill();
    g.restore();
  }

  function animalScale() {
    return Math.max(0.46, Math.min(1.06, cssW / 740));
  }

  function drawIcon(kind, x, y, r) {
    if (kind === 'plants') {
      g.fillStyle = '#ff7fa3';
      for (let i = 0; i < 5; i++) {
        const a = (Math.PI * 2 * i) / 5;
        g.beginPath();
        g.arc(x + Math.cos(a) * r * 0.48, y + Math.sin(a) * r * 0.48, r * 0.36, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = '#ffe066';
      g.beginPath();
      g.arc(x, y, r * 0.32, 0, Math.PI * 2);
      g.fill();
    } else if (kind === 'pond') {
      g.fillStyle = '#3fa7d6';
      g.beginPath();
      g.moveTo(x, y - r * 0.88);
      g.quadraticCurveTo(x + r * 0.88, y + r * 0.1, x, y + r * 0.8);
      g.quadraticCurveTo(x - r * 0.88, y + r * 0.1, x, y - r * 0.88);
      g.fill();
    } else if (kind === 'shrubs') {
      g.fillStyle = '#7d4f2d';
      g.fillRect(x - r * 0.18, y + r * 0.15, r * 0.36, r * 0.68);
      g.fillStyle = '#429647';
      g.beginPath();
      g.arc(x, y - r * 0.12, r * 0.64, 0, Math.PI * 2);
      g.fill();
    }
  }

  function drawBubble(x, y, id, s) {
    const missing = NEEDS[id].filter(k => !state.has[k]);
    const ok = missing.length === 0;
    const h = Math.round(44 * s);
    const w = ok ? Math.round(46 * s) : (missing.length === 2 ? Math.round(80 * s) : Math.round(46 * s));
    const iconR = 14 * s;
    const offsetAbove = (id === 'rabbit' ? 38 : 30) * s;
    const bx = Math.max(4, Math.min(cssW - w - 4, x - w / 2));
    const by = Math.max(4, Math.min(cssH - h - 4, y - h - offsetAbove));

    g.fillStyle = ok ? '#e8f7ee' : '#ffffff';
    g.strokeStyle = ok ? '#2e8b57' : '#8fb1b8';
    g.lineWidth = Math.max(1.8, 2.5 * s);
    roundRectPath(bx, by, w, h, h / 2);
    g.fill();
    g.stroke();

    // Small tail pointing toward animal
    const tx = Math.max(bx + 8, Math.min(bx + w - 8, x));
    g.fillStyle = ok ? '#e8f7ee' : '#ffffff';
    g.beginPath();
    g.arc(tx, by + h + 4 * s, 4.5 * s, 0, Math.PI * 2);
    g.fill();

    if (ok) {
      g.strokeStyle = '#2e8b57';
      g.lineWidth = Math.max(2.6, 4.6 * s);
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.beginPath();
      g.moveTo(bx + w * 0.27, by + h * 0.54);
      g.lineTo(bx + w * 0.44, by + h * 0.72);
      g.lineTo(bx + w * 0.74, by + h * 0.30);
      g.stroke();
    } else if (missing.length === 1) {
      drawIcon(missing[0], bx + w / 2, by + h / 2, iconR);
    } else {
      drawIcon(missing[0], bx + w * 0.30, by + h / 2, iconR * 0.92);
      drawIcon(missing[1], bx + w * 0.70, by + h / 2, iconR * 0.92);
    }
  }

  function drawButterfly(x, y, t, shakeX, s) {
    const flap = reducedMotion ? 1 : 0.74 + Math.sin(t * 10) * 0.26;
    const sc = s * 2.15;
    g.save();
    g.translate(x + shakeX, y);
    g.scale(sc, sc);
    g.strokeStyle = '#a64d71';
    g.lineWidth = 0.8;
    g.fillStyle = '#ff92b6';
    g.beginPath();
    g.ellipse(-9 * flap, -5, 10 * flap, 7.2, -0.4, 0, Math.PI * 2);
    g.ellipse(9 * flap, -5, 10 * flap, 7.2, 0.4, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = '#ffd166';
    g.beginPath();
    g.ellipse(-7 * flap, 5, 7 * flap, 5.2, 0.4, 0, Math.PI * 2);
    g.ellipse(7 * flap, 5, 7 * flap, 5.2, -0.4, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#3b2e2a';
    g.beginPath();
    g.ellipse(0, 0, 2.8, 9.2, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#3b2e2a';
    g.lineWidth = 1.1;
    g.beginPath();
    g.moveTo(-1, -8);
    g.quadraticCurveTo(-5, -13, -6, -12);
    g.moveTo(1, -8);
    g.quadraticCurveTo(5, -13, 6, -12);
    g.stroke();
    g.restore();
  }

  function drawRabbit(x, y, t, shakeX, s) {
    const bob = reducedMotion ? 0 : Math.sin(t * 3.5) * 2;
    const sc = s * 1.48;
    g.save();
    g.translate(x + shakeX, y + bob);
    g.scale(sc, sc);
    g.fillStyle = '#f5ebe0';
    g.strokeStyle = '#8b6f5c';
    g.lineWidth = 1.6;
    g.beginPath();
    g.ellipse(-6, -19, 4.8, 12, -0.15, 0, Math.PI * 2);
    g.ellipse(6, -19, 4.8, 12, 0.15, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = '#f7b2ad';
    g.beginPath();
    g.ellipse(-6, -19, 2.4, 6.5, -0.15, 0, Math.PI * 2);
    g.ellipse(6, -19, 2.4, 6.5, 0.15, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(0, 0, 15.5, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = 'rgba(242, 140, 140, 0.45)';
    g.beginPath();
    g.arc(-8.5, 3, 3.2, 0, Math.PI * 2);
    g.arc(8.5, 3, 3.2, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#2b2b2b';
    g.beginPath();
    g.arc(-5.2, -2.5, 2.3, 0, Math.PI * 2);
    g.arc(5.2, -2.5, 2.3, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#f28c8c';
    g.beginPath();
    g.arc(0, 2.5, 2.5, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawFrog(x, y, t, shakeX, s) {
    const bob = reducedMotion ? 0 : Math.sin(t * 3.0 + 1) * 1.8;
    const sc = s * 1.88;
    g.save();
    g.translate(x + shakeX, y + bob);
    g.scale(sc, sc);
    g.fillStyle = '#5bb85d';
    g.strokeStyle = '#2d6e30';
    g.lineWidth = 1.6;
    g.beginPath();
    g.ellipse(0, 2, 15.5, 11.2, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = '#5bb85d';
    g.beginPath();
    g.arc(-7, -8, 6.2, 0, Math.PI * 2);
    g.arc(7, -8, 6.2, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(-7, -8, 3.8, 0, Math.PI * 2);
    g.arc(7, -8, 3.8, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#1f2b1f';
    g.beginPath();
    g.arc(-7, -8, 1.9, 0, Math.PI * 2);
    g.arc(7, -8, 1.9, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#2d6e30';
    g.lineWidth = 1.6;
    g.beginPath();
    g.arc(0, 2, 7.2, 0.2, Math.PI - 0.2);
    g.stroke();
    g.restore();
  }

  function drawBird(x, y, t, shakeX, s) {
    const bob = reducedMotion ? 0 : Math.sin(t * 4.2 + 2) * 2.2;
    const sc = s * 1.95;
    g.save();
    g.translate(x + shakeX, y + bob);
    g.scale(sc, sc);
    g.fillStyle = '#4fa3e0';
    g.strokeStyle = '#265c87';
    g.lineWidth = 1.6;
    g.beginPath();
    g.ellipse(0, 0, 14, 11, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = '#bfe4ff';
    g.beginPath();
    g.ellipse(0, 4, 8, 5, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#3282bd';
    g.beginPath();
    g.ellipse(-6, 1, 7, 4.5, -0.3, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffbe3d';
    g.beginPath();
    g.moveTo(12, -2);
    g.lineTo(20, 1);
    g.lineTo(12, 4);
    g.closePath();
    g.fill();
    g.fillStyle = '#1f2b36';
    g.beginPath();
    g.arc(6, -3, 2.1, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function drawAnimals(t) {
    const s = animalScale();
    const shake = anim.waiting && !reducedMotion ? Math.sin(anim.waitTimer * 28) * 7 : 0;
    const awayOffset = anim.leftAway ? Math.round(14 * s) : 0;
    const narrow = cssW < 420;
    const padX = Math.round(40 * s);

    const specs = [
      { id: 'butterfly', out: [narrow ? 0.16 : 0.11, 0.36], inPos: [0.35, 0.50], dir: -1, draw: drawButterfly },
      { id: 'rabbit', out: [narrow ? 0.16 : 0.12, 0.81], inPos: [0.36, 0.80], dir: -1, draw: drawRabbit },
      { id: 'bird', out: [narrow ? 0.84 : 0.89, 0.35], inPos: [0.76, 0.40], dir: 1, draw: drawBird },
      { id: 'frog', out: [narrow ? 0.84 : 0.88, 0.81], inPos: [0.63, 0.75], dir: 1, draw: drawFrog }
    ];

    for (const sp of specs) {
      const p = anim.animalP[sp.id];
      const ox = Math.max(padX, Math.min(cssW - padX, sp.out[0] * cssW + sp.dir * awayOffset));
      const oy = sp.out[1] * cssH;
      const ix = Math.max(padX, Math.min(cssW - padX, sp.inPos[0] * cssW));
      const iy = sp.inPos[1] * cssH;
      const x = lerp(ox, ix, p);
      const y = lerp(oy, iy, p);
      sp.draw(x, y, t, p < 0.2 ? shake : 0, s);
      drawBubble(x, y, sp.id, s);
    }
  }

  function drawEffects() {
    for (const pt of anim.particles) {
      g.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      g.fillStyle = pt.color;
      g.beginPath();
      g.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const fontSize = cssW < 400 ? 18 : 22;
    g.font = `700 ${fontSize}px system-ui, "Noto Sans TC", sans-serif`;
    for (const pop of anim.pops) {
      const a = Math.max(0, pop.life / pop.maxLife);
      g.globalAlpha = a;
      g.strokeStyle = '#ffffff';
      g.lineWidth = 4;
      g.strokeText(pop.text, pop.x, pop.y);
      g.fillStyle = pop.color;
      g.fillText(pop.text, pop.x, pop.y);
    }
    g.globalAlpha = 1;
  }

  function tick(dtMs) {
    if (destroyed) return;
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    anim.t += dt;

    const rate = reducedMotion ? 10 : 4.2;
    anim.plantsG = lerp(anim.plantsG, state.has.plants ? 1 : 0, Math.min(1, dt * rate));
    anim.pondG = lerp(anim.pondG, state.has.pond ? 1 : 0, Math.min(1, dt * rate));
    anim.shrubsG = lerp(anim.shrubsG, state.has.shrubs ? 1 : 0, Math.min(1, dt * rate));

    const pendingKeys = Object.keys(anim.pendingAnimals);
    if (pendingKeys.length > 0) {
      const arrived = [];
      for (const id of pendingKeys) {
        anim.pendingAnimals[id] -= dt;
        if (anim.pendingAnimals[id] <= 0) {
          delete anim.pendingAnimals[id];
          if (satisfied(id) && !state.animals[id]) {
            state.animals[id] = true;
            arrived.push(id);
          }
        }
      }
      if (arrived.length > 0) {
        state.done = Object.values(state.animals).every(Boolean);
        sfxHappy();
        for (const id of arrived) {
          const info = ANIMAL_FEEDBACK[id];
          spawnParticles(info.p[0], info.p[1], info.c, 12);
          spawnPop(info.p[0], info.p[1] - 0.1, info.t, info.c);
        }
        renderUI();
      }
    }

    for (const id of Object.keys(NEEDS)) {
      const target = state.animals[id] ? 1 : 0;
      anim.animalP[id] = lerp(anim.animalP[id], target, Math.min(1, dt * (reducedMotion ? 10 : 3.5)));
    }

    if (anim.waiting) {
      anim.waitTimer -= dt;
      if (anim.waitTimer <= 0) {
        anim.waiting = false;
        anim.leftAway = true;
      }
    }

    for (let i = anim.particles.length - 1; i >= 0; i--) {
      const pt = anim.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 120 * dt;
      pt.life -= dt;
      if (pt.life <= 0) anim.particles.splice(i, 1);
    }

    for (let i = anim.pops.length - 1; i >= 0; i--) {
      const pop = anim.pops[i];
      pop.y -= 28 * dt;
      pop.life -= dt;
      if (pop.life <= 0) anim.pops.splice(i, 1);
    }

    g.clearRect(0, 0, cssW, cssH);
    drawSkyAndHills(anim.t);
    drawLotAndFence();
    drawPond(anim.pondG, anim.t);
    drawShrubs(anim.shrubsG, anim.t);
    drawPlants(anim.plantsG, anim.t);
    drawAnimals(anim.t);
    drawEffects();
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sfxClick();
      setStep(Number(btn.dataset.step), { keepHas: Number(btn.dataset.step) === 3 && state.step === 2 });
    }, { signal });
  });

  btnPrev.addEventListener('click', () => {
    if (state.step > 1) {
      sfxClick();
      setStep(state.step - 1);
    }
  }, { signal });

  btnNext.addEventListener('click', () => {
    if (state.step < 3) {
      sfxClick();
      setStep(state.step + 1, { keepHas: state.step === 2 });
    }
  }, { signal });

  btnMute.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
    }
    updateMuteBtn();
  }, { signal });

  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (state.step === 1 && state.phase !== 'guess') triggerWait();
      else if (state.step === 2 && state.phase !== 'guess') addFeature('plants');
    }
  }, { signal });

  const ro = new ResizeObserver(() => resize());
  ro.observe(stage);
  resize();

  if (ctx.shot === 'poster') {
    state.step = 3;
    state.phase = 'play';
    state.has = { plants: true, pond: true, shrubs: true };
    recalcAnimals(true);
    anim.plantsG = 1;
    anim.pondG = 1;
    anim.shrubsG = 1;
    anim.animalP = { butterfly: 1, rabbit: 1, frog: 1, bird: 1 };
  }

  renderUI();
  ctx.onTick(tick);

  (window.__labs ||= {})['L3_habitat'] = {
    setStep(n) { setStep(n, { keepHas: false }); },
    setParam(key, value) {
      if (key in state.has) {
        state.has[key] = !!value;
        if (state.has[key]) {
          anim[key + 'G'] = 1;
        }
        recalcAnimals(true);
        renderUI();
      }
    },
    run: runDemo,
    state() {
      return {
        step: state.step,
        phase: state.phase,
        guess: state.guess,
        has: { ...state.has },
        animals: { ...state.animals },
        done: state.done
      };
    }
  };

  function destroy() {
    destroyed = true;
    ro.disconnect();
  }

  return { reset, destroy };
}
