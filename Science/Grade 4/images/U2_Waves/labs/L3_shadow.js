export const css = ".lab{--bg-card:#ffffff;--bg-soft:#f4f8f8;--border:#d7e6e8;--text:#1f3436;--text-sub:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg-soft);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;width:100%;max-width:820px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1;min-width:0}.ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap}.ck-ui-icon{flex:0 0 auto;width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.scene-wrap{position:relative;width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#1c2833;margin-bottom:12px}.scene-canvas{display:block;width:100%;touch-action:none;outline:none}.scene-canvas:focus-visible{box-shadow:inset 0 0 0 3px #e3a600}.bottom-grid{display:grid;grid-template-columns:1.35fr 1fr;gap:12px;align-items:start}.bottom-grid.is-single{grid-template-columns:1fr}.msg-card,.ctrl-card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:12px}.ctrl-card{display:flex;flex-direction:column;gap:10px}.phase-badge{display:inline-block;font-size:13px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:3px 10px;border-radius:999px;margin-bottom:6px}.prompt-text{font-size:16px;font-weight:700;line-height:1.45;margin:0 0 8px 0;color:var(--text)}.sub-text{font-size:15px;line-height:1.5;margin:0 0 8px 0;color:var(--text)}.quote-box{background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;padding:8px 10px;font-size:14px;line-height:1.5;color:var(--text);margin-top:8px}.choice-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.ck-ui-choice{flex:1 1 0;min-width:88px;min-height:44px;white-space:nowrap}.op-group{display:flex;flex-direction:column;gap:8px}.mat-ops{display:flex;flex-wrap:wrap;gap:6px}.mat-ops .ck-ui-op{flex:1 1 0;min-width:76px;min-height:44px;white-space:nowrap}.light-op{width:100%;min-height:44px}.ck-ui-sec{width:100%;min-height:44px}.records-sec{margin-top:12px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:10px 12px}.records-title{font-size:14px;font-weight:700;color:var(--text-sub);margin:0 0 8px 0}.records-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.rec-slot{border:1px dashed var(--border);border-radius:10px;padding:8px;background:var(--bg-soft);display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;min-height:92px;justify-content:center}.rec-slot.is-filled{border-style:solid;border-color:var(--primary);background:#ffffff}.rec-name{font-size:14px;font-weight:700;color:var(--text)}.rec-tag{font-size:12px;font-weight:600;color:var(--primary);background:var(--primary-soft);padding:2px 6px;border-radius:6px;line-height:1.3}.rec-swatch{width:56px;height:28px;border-radius:6px;border:1px solid #cbd9db;position:relative;overflow:hidden;background:#fff8dc;display:flex;align-items:center;justify-content:center}.rec-swatch-shadow{width:24px;height:24px;border-radius:4px}.rec-empty{font-size:13px;color:var(--text-sub)}.ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;width:100%;margin-top:12px}.ck-ui-prev,.ck-ui-next{flex:0 0 auto;min-width:120px;min-height:44px;white-space:nowrap}.hidden{display:none !important}@media (max-width:559px){.lab{padding:8px}.bottom-grid{grid-template-columns:1fr}.ck-ui-tab{font-size:12px;line-height:1.2;flex-direction:column;gap:1px;white-space:normal}.records-grid{grid-template-columns:repeat(3,1fr);gap:6px}.rec-slot{padding:6px 4px}.rec-name{font-size:13px}.rec-tag{font-size:11px}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-width:0}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\"><span>①</span><span>透明</span></button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\"><span>②</span><span>不透明</span></button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\"><span>③</span><span>半透明</span></button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"聲音開關\" title=\"聲音開關\">🔊</button></div><div class=\"scene-wrap\"><canvas class=\"scene-canvas\" tabindex=\"0\" aria-label=\"手電筒照射三種材料實驗場景：左邊手電筒、中間材料架、右邊白牆與穿過的光量表，下方為材料盒\"></canvas></div><div class=\"bottom-grid is-single\" data-bottom-grid><div class=\"msg-card\"><span class=\"phase-badge\" data-badge>第 1 步・先猜一猜</span><p class=\"prompt-text\" data-question>玻璃擋得住光嗎？</p><div class=\"choice-row\" data-choices><button type=\"button\" class=\"ck-ui-choice\" data-choice=\"all\">☀️ 全部穿過</button><button type=\"button\" class=\"ck-ui-choice\" data-choice=\"some\">⛅ 穿過一點</button><button type=\"button\" class=\"ck-ui-choice\" data-choice=\"none\">🌑 完全擋住</button></div><p class=\"sub-text hidden\" data-feedback></p><div class=\"quote-box hidden\" data-quote></div></div><div class=\"ctrl-card hidden\" data-ctrl-card><div class=\"op-group hidden\" data-ops><div class=\"mat-ops\"><button type=\"button\" class=\"ck-ui-op\" data-mat=\"glass\">放玻璃</button><button type=\"button\" class=\"ck-ui-op\" data-mat=\"paper\">放描圖紙</button><button type=\"button\" class=\"ck-ui-op\" data-mat=\"wood\">放木板</button></div><button type=\"button\" class=\"ck-ui-op light-op is-on\" data-light>💡 開燈／關燈</button></div><button type=\"button\" class=\"ck-ui-sec hidden\" data-retry>再試一次</button></div></div><div class=\"records-sec\"><div class=\"records-title\">觀察記錄卡（試過三種材料後會留在這裡）</div><div class=\"records-grid\" data-records><div class=\"rec-slot\" data-rec=\"glass\"><span class=\"rec-empty\">透明玻璃<br>尚未測試</span></div><div class=\"rec-slot\" data-rec=\"paper\"><span class=\"rec-empty\">描圖紙<br>尚未測試</span></div><div class=\"rec-slot\" data-rec=\"wood\"><span class=\"rec-empty\">木板<br>尚未測試</span></div></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\">下一步 →</button></div></div>";
export function mount(root, ctx) {
  const STEPS = {
    1: {
      target: 'glass',
      answer: 'all',
      question: '玻璃擋得住光嗎？',
      actHint: '把「透明玻璃」拖到中間架子上（或按「放玻璃」），看看牆上的光！',
      resultText: '光全部穿過玻璃，幾乎沒有影子。這叫透明。',
      quote: '課本說：「像玻璃這樣能讓光完全穿透的材料稱為透明的。」'
    },
    2: {
      target: 'wood',
      answer: 'none',
      question: '木板呢？木板擋得住光嗎？',
      actHint: '把「木板」拖到中間架子上（或按「放木板」），觀察牆上的影子！',
      resultText: '木板擋住所有光，牆上有清楚的深影子。這叫不透明。',
      quote: '課本說：「像木桌這樣的不透明材料會阻擋所有光線，並投射出比半透明材料更清晰鮮明的陰影。」'
    },
    3: {
      target: 'paper',
      answer: 'some',
      question: '描圖紙呢？描圖紙擋得住光嗎？',
      actHint: '把「描圖紙」拖到中間架子上（或按「放描圖紙」），比較影子的深淺！',
      resultText: '只有一部分光穿過，影子淡淡的。這叫半透明。',
      quote: '課本說：「半透明材料會阻擋部分光線，並產生較淡的陰影。」'
    }
  };

  const MAT_INFO = {
    glass: { name: '透明玻璃', label: '透明（transparent）', passed: 0.95, shadow: 0.05, bulbs: 3 },
    paper: { name: '描圖紙', label: '半透明（translucent）', passed: 0.5, shadow: 0.45, bulbs: 2 },
    wood:  { name: '木板', label: '不透明（opaque）', passed: 0, shadow: 0.95, bulbs: 0 }
  };

  const CHOICE_NAMES = { all: '全部穿過', some: '穿過一點', none: '完全擋住' };

  const state = {
    step: 1,
    phase: 'guess', // 'guess' | 'act' | 'result'
    guess: null,
    light: true,
    material: null, // null | 'glass' | 'paper' | 'wood'
    passed: 1,
    shadow: 0,
    records: []
  };

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = root.querySelector('.scene-canvas');
  const c2d = canvas.getContext('2d');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const bottomGrid = root.querySelector('[data-bottom-grid]');
  const ctrlCard = root.querySelector('[data-ctrl-card]');
  const badgeEl = root.querySelector('[data-badge]');
  const questionEl = root.querySelector('[data-question]');
  const choicesWrap = root.querySelector('[data-choices]');
  const choiceBtns = Array.from(root.querySelectorAll('.ck-ui-choice'));
  const feedbackEl = root.querySelector('[data-feedback]');
  const quoteEl = root.querySelector('[data-quote]');
  const opsWrap = root.querySelector('[data-ops]');
  const matBtns = Array.from(root.querySelectorAll('[data-mat]'));
  const lightBtn = root.querySelector('[data-light]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('.ck-ui-prev');
  const nextBtn = root.querySelector('.ck-ui-next');
  const recSlots = {
    glass: root.querySelector('[data-rec="glass"]'),
    paper: root.querySelector('[data-rec="paper"]'),
    wood: root.querySelector('[data-rec="wood"]')
  };

  let cssW = 640;
  let cssH = 360;
  let clock = 0;
  let beamAnim = 1;
  let matDropAnim = 1;
  let popups = [];
  let particles = [];
  let dustMotes = Array.from({ length: 18 }, (_, i) => ({
    x: (i * 0.17) % 1,
    y: (i * 0.29) % 1,
    r: 1.2 + (i % 3) * 0.6,
    sp: 0.015 + (i % 4) * 0.005
  }));

  const drag = {
    active: false,
    mat: null,
    x: 0,
    y: 0,
    pointerId: null
  };

  let layout = {};

  function playTone(type) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);

    if (type === 'click') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.07);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.085);
    } else if (type === 'place') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(580, now + 0.12);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'success') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      osc.frequency.setValueAtTime(783.99, now + 0.18);
      gain.gain.setValueAtTime(0.13, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.start(now);
      osc.stop(now + 0.33);
    }
  }

  function addPopup(text, x, y) {
    if (reducedMotion) return;
    popups.push({ text, x, y, age: 0, maxAge: 0.9 });
  }

  function addSparkles(x, y, color) {
    if (reducedMotion) return;
    for (let i = 0; i < 10; i++) {
      const ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.3;
      const spd = 25 + Math.random() * 45;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 2 + Math.random() * 2,
        color,
        age: 0,
        maxAge: 0.45 + Math.random() * 0.2
      });
    }
  }

  function recomputeOptics() {
    if (!state.light) {
      state.passed = 0;
      state.shadow = 0;
      return;
    }
    if (!state.material) {
      state.passed = 1;
      state.shadow = 0;
      return;
    }
    const info = MAT_INFO[state.material];
    state.passed = info.passed;
    state.shadow = info.shadow;
  }

  function recordMaterial(mat) {
    if (!mat || !MAT_INFO[mat]) return;
    const info = MAT_INFO[mat];
    const existing = state.records.find(r => r.material === mat);
    const entry = {
      material: mat,
      name: info.name,
      tag: info.label,
      passed: info.passed,
      shadow: info.shadow
    };
    if (existing) {
      Object.assign(existing, entry);
    } else {
      state.records.push(entry);
    }
    renderRecords();
  }

  function renderRecords() {
    for (const key of ['glass', 'paper', 'wood']) {
      const slot = recSlots[key];
      const rec = state.records.find(r => r.material === key);
      if (!rec) {
        slot.classList.remove('is-filled');
        slot.innerHTML = `<span class="rec-empty">${MAT_INFO[key].name}<br>尚未測試</span>`;
      } else {
        slot.classList.add('is-filled');
        const shAlpha = key === 'glass' ? 0.06 : key === 'paper' ? 0.38 : 0.88;
        const bgLight = key === 'glass' ? '#ffe98a' : key === 'paper' ? '#f5eed6' : '#e6eaed';
        slot.innerHTML =
          `<div class="rec-name">${rec.name}</div>` +
          `<div class="rec-tag">${rec.tag}</div>` +
          `<div class="rec-swatch" style="background:${bgLight}" title="影子深淺樣本">` +
          `<div class="rec-swatch-shadow" style="background:rgba(28,36,44,${shAlpha})"></div>` +
          `</div>`;
      }
    }
  }

  function syncUI() {
    const cfg = STEPS[state.step];
    tabs.forEach(t => {
      const s = Number(t.dataset.step);
      t.classList.toggle('is-active', s === state.step);
      t.setAttribute('aria-selected', s === state.step ? 'true' : 'false');
    });

    if (muteBtn && ctx.audio) {
      muteBtn.textContent = ctx.audio.enabled ? '🔊' : '🔇';
    }

    prevBtn.disabled = state.step <= 1;
    nextBtn.disabled = state.step >= 3;

    choiceBtns.forEach(btn => {
      btn.classList.toggle('is-selected', btn.dataset.choice === state.guess);
    });

    matBtns.forEach(btn => {
      btn.classList.toggle('is-on', btn.dataset.mat === state.material);
    });

    lightBtn.classList.toggle('is-on', state.light);
    lightBtn.textContent = state.light ? '💡 關燈' : '💡 開燈';

    if (state.phase === 'guess') {
      badgeEl.textContent = `第 ${state.step} 步・先猜一猜`;
      questionEl.textContent = cfg.question;
      choicesWrap.classList.remove('hidden');
      feedbackEl.classList.add('hidden');
      quoteEl.classList.add('hidden');
      opsWrap.classList.add('hidden');
      retryBtn.classList.add('hidden');
      ctrlCard.classList.add('hidden');
      bottomGrid.classList.add('is-single');
    } else if (state.phase === 'act') {
      badgeEl.textContent = `第 ${state.step} 步・動手試試看`;
      questionEl.textContent = cfg.question;
      choicesWrap.classList.remove('hidden');
      feedbackEl.classList.remove('hidden');
      feedbackEl.textContent = `你猜「${CHOICE_NAMES[state.guess]}」。${cfg.actHint}`;
      quoteEl.classList.add('hidden');
      opsWrap.classList.remove('hidden');
      retryBtn.classList.remove('hidden');
      ctrlCard.classList.remove('hidden');
      bottomGrid.classList.remove('is-single');
    } else {
      badgeEl.textContent = `第 ${state.step} 步・觀察結果`;
      questionEl.textContent = cfg.question;
      choicesWrap.classList.remove('hidden');
      feedbackEl.classList.remove('hidden');
      const right = state.guess === cfg.answer;
      const prefix = right ? '你猜對了！' : `你猜「${CHOICE_NAMES[state.guess]}」，實際上：`;
      feedbackEl.textContent = `${prefix}${cfg.resultText}`;
      quoteEl.classList.remove('hidden');
      quoteEl.textContent = cfg.quote;
      opsWrap.classList.remove('hidden');
      retryBtn.classList.remove('hidden');
      ctrlCard.classList.remove('hidden');
      bottomGrid.classList.remove('is-single');
    }
  }

  function placeMaterial(mat, fromDemo = false) {
    if (!MAT_INFO[mat]) return;
    if (state.phase === 'guess' && !fromDemo) return;
    if (state.phase === 'guess' && fromDemo) {
      state.guess = STEPS[state.step].answer;
    }
    state.material = mat;
    if (fromDemo) state.light = true;
    matDropAnim = 0;
    recomputeOptics();

    if (state.light) {
      recordMaterial(mat);
      if (mat === STEPS[state.step].target) {
        state.phase = 'result';
        playTone('success');
      } else {
        playTone('place');
      }
    } else {
      playTone('place');
    }

    if (layout.stand) {
      addSparkles(layout.stand.cx, layout.stand.cy, mat === 'glass' ? '#8be9fd' : mat === 'paper' ? '#fff3bf' : '#f2a28a');
      addPopup('喀噠！', layout.stand.cx, layout.stand.y - 12);
    }
    syncUI();
  }

  function toggleLight(forceVal) {
    if (state.phase === 'guess' && typeof forceVal !== 'boolean') return;
    state.light = typeof forceVal === 'boolean' ? forceVal : !state.light;
    beamAnim = 0;
    recomputeOptics();
    playTone('click');
    if (layout.torch) {
      addPopup(state.light ? '亮！' : '喀！', layout.torch.lensX + 16, layout.torch.cy - 26);
    }
    if (state.light && state.material) {
      recordMaterial(state.material);
      if (state.material === STEPS[state.step].target && state.phase === 'act') {
        state.phase = 'result';
      }
    }
    syncUI();
  }

  function setStep(n) {
    const stepNum = Math.max(1, Math.min(3, Number(n) || 1));
    state.step = stepNum;
    state.phase = 'guess';
    state.guess = null;
    state.material = null;
    state.light = true;
    drag.active = false;
    recomputeOptics();
    syncUI();
  }

  function runDemo() {
    const cfg = STEPS[state.step];
    if (!state.guess) state.guess = cfg.answer;
    state.light = true;
    placeMaterial(cfg.target, true);
  }

  function setParam(key, value) {
    if (key === 'step') {
      setStep(value);
    } else if (key === 'phase') {
      state.phase = value;
      syncUI();
    } else if (key === 'guess') {
      state.guess = value;
      if (state.phase === 'guess') state.phase = 'act';
      syncUI();
    } else if (key === 'light') {
      toggleLight(Boolean(value));
    } else if (key === 'material') {
      if (value === null) {
        state.material = null;
        recomputeOptics();
        syncUI();
      } else {
        if (state.phase === 'guess') {
          state.guess = STEPS[state.step].answer;
          state.phase = 'act';
        }
        placeMaterial(value, false);
      }
    }
  }

  function getState() {
    return {
      step: state.step,
      phase: state.phase,
      light: state.light,
      material: state.material,
      passed: state.passed,
      shadow: state.shadow,
      records: state.records.map(r => ({ ...r }))
    };
  }

  function reset() {
    state.records = [];
    renderRecords();
    setStep(1);
  }

  function destroy() {
    popups = [];
    particles = [];
  }

  // Event bindings
  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      playTone('click');
      setStep(Number(btn.dataset.step));
    }, { signal: ctx.signal });
  });

  choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      state.guess = btn.dataset.choice;
      if (state.phase === 'guess') {
        state.phase = 'act';
      }
      playTone('click');
      syncUI();
    }, { signal: ctx.signal });
  });

  matBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      placeMaterial(btn.dataset.mat, false);
    }, { signal: ctx.signal });
  });

  lightBtn.addEventListener('click', () => {
    toggleLight();
  }, { signal: ctx.signal });

  retryBtn.addEventListener('click', () => {
    playTone('click');
    setStep(state.step);
  }, { signal: ctx.signal });

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) {
      playTone('click');
      setStep(state.step - 1);
    }
  }, { signal: ctx.signal });

  nextBtn.addEventListener('click', () => {
    if (state.step < 3) {
      playTone('click');
      setStep(state.step + 1);
    }
  }, { signal: ctx.signal });

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      if (ctx.audio) {
        ctx.audio.setEnabled(!ctx.audio.enabled);
        syncUI();
      }
    }, { signal: ctx.signal });
  }

  // Keyboard shortcuts: 1/2/3 materials, L light, R reset
  root.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === '1') {
      e.preventDefault();
      placeMaterial('glass', false);
    } else if (k === '2') {
      e.preventDefault();
      placeMaterial('paper', false);
    } else if (k === '3') {
      e.preventDefault();
      placeMaterial('wood', false);
    } else if (k === 'l') {
      e.preventDefault();
      toggleLight();
    } else if (k === 'r') {
      e.preventDefault();
      reset();
    }
  }, { signal: ctx.signal });

  // Layout calculation for responsive canvas (320px - 820px)
  function computeLayout() {
    const w = cssW;
    const h = cssH;
    const compact = w < 480;
    const trayH = compact ? 74 : 82;
    const stageH = h - trayH;

    const torchW = compact ? 74 : 104;
    const torchH = compact ? 32 : 40;
    const torchX = compact ? 14 : 26;
    const beamY = Math.round(stageH * 0.50);

    const wallW = compact ? 42 : 58;
    const meterW = compact ? 36 : 46;
    const meterX = w - meterW - (compact ? 8 : 14);
    const wallX = meterX - wallW - (compact ? 8 : 14);
    const wallTop = Math.round(stageH * 0.14);
    const wallH = Math.round(stageH * 0.72);

    const standCx = Math.round((torchX + torchW + wallX) * 0.48);
    const standW = compact ? 24 : 30;
    const standH = Math.round(stageH * 0.54);
    const standY = beamY - Math.round(standH * 0.5);

    const trayY = stageH;
    const pad = compact ? 8 : 16;
    const gap = compact ? 8 : 14;
    const cardW = Math.floor((w - pad * 2 - gap * 2) / 3);
    const cardH = trayH - 14;
    const cards = ['glass', 'paper', 'wood'].map((key, idx) => ({
      key,
      x: pad + idx * (cardW + gap),
      y: trayY + 7,
      w: cardW,
      h: cardH
    }));

    layout = {
      w, h, compact, trayH, stageH, beamY,
      torch: { x: torchX, y: beamY - torchH / 2, w: torchW, h: torchH, lensX: torchX + torchW, cy: beamY },
      stand: { x: standCx - standW / 2, y: standY, w: standW, h: standH, cx: standCx, cy: beamY },
      wall: { x: wallX, y: wallTop, w: wallW, h: wallH, cy: beamY },
      meter: { x: meterX, y: wallTop, w: meterW, h: wallH },
      cards
    };
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width || 640));
    const h = Math.max(250, Math.min(480, Math.round(w * 9 / 16)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cssW = w;
    cssH = h;
    canvas.style.height = `${h}px`;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeLayout();
  }

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => resizeCanvas());
    ro.observe(canvas.parentElement);
  }
  window.addEventListener('resize', resizeCanvas, { signal: ctx.signal });

  // Pointer interactions on canvas
  function getCanvasPos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function hitRect(px, py, box, pad = 6) {
    return px >= box.x - pad && px <= box.x + box.w + pad && py >= box.y - pad && py <= box.y + box.h + pad;
  }

  canvas.addEventListener('pointerdown', (e) => {
    const pos = getCanvasPos(e);
    if (state.phase === 'guess') {
      addPopup('先在下方猜猜看！', pos.x, pos.y - 10);
      return;
    }

    for (const card of layout.cards) {
      if (hitRect(pos.x, pos.y, card, 2)) {
        drag.active = true;
        drag.mat = card.key;
        drag.x = pos.x;
        drag.y = pos.y;
        drag.pointerId = e.pointerId;
        canvas.setPointerCapture(e.pointerId);
        playTone('click');
        return;
      }
    }

    if (hitRect(pos.x, pos.y, layout.torch, 8)) {
      toggleLight();
      return;
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', (e) => {
    if (!drag.active || e.pointerId !== drag.pointerId) return;
    const pos = getCanvasPos(e);
    drag.x = pos.x;
    drag.y = pos.y;
  }, { signal: ctx.signal });

  function finishPointer(e) {
    if (!drag.active || e.pointerId !== drag.pointerId) return;
    const pos = getCanvasPos(e);
    const mat = drag.mat;
    drag.active = false;
    drag.mat = null;
    drag.pointerId = null;

    const nearStand = Math.abs(pos.x - layout.stand.cx) < layout.w * 0.25 && pos.y < layout.stageH;
    const tappedCard = layout.cards.some(c => c.key === mat && hitRect(pos.x, pos.y, c, 8));
    if (nearStand || tappedCard) {
      placeMaterial(mat, false);
    }
  }

  canvas.addEventListener('pointerup', finishPointer, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', finishPointer, { signal: ctx.signal });

  // Drawing helpers
  function roundRect(x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    c2d.beginPath();
    c2d.moveTo(x + rad, y);
    c2d.arcTo(x + w, y, x + w, y + h, rad);
    c2d.arcTo(x + w, y + h, x, y + h, rad);
    c2d.arcTo(x, y + h, x, y, rad);
    c2d.arcTo(x, y, x + w, y, rad);
    c2d.closePath();
  }

  function drawRoom() {
    const { w, stageH } = layout;
    const bgGrad = c2d.createLinearGradient(0, 0, 0, stageH);
    bgGrad.addColorStop(0, '#22313f');
    bgGrad.addColorStop(0.75, '#2c3e50');
    bgGrad.addColorStop(1, '#34495e');
    c2d.fillStyle = bgGrad;
    c2d.fillRect(0, 0, w, stageH);

    const floorY = Math.round(stageH * 0.84);
    const floorGrad = c2d.createLinearGradient(0, floorY, 0, stageH);
    floorGrad.addColorStop(0, '#4a3525');
    floorGrad.addColorStop(1, '#362519');
    c2d.fillStyle = floorGrad;
    c2d.fillRect(0, floorY, w, stageH - floorY);

    c2d.strokeStyle = 'rgba(255,255,255,0.08)';
    c2d.lineWidth = 1;
    c2d.beginPath();
    c2d.moveTo(0, floorY);
    c2d.lineTo(w, floorY);
    c2d.stroke();

    const winW = layout.compact ? 54 : 74;
    const winH = layout.compact ? 42 : 56;
    const winX = Math.round(w * 0.24);
    const winY = Math.round(stageH * 0.10);
    c2d.save();
    roundRect(winX, winY, winW, winH, 6);
    c2d.fillStyle = '#182436';
    c2d.fill();
    c2d.lineWidth = 3;
    c2d.strokeStyle = '#5c4636';
    c2d.stroke();

    c2d.fillStyle = '#ffeaa7';
    c2d.beginPath();
    c2d.arc(winX + winW * 0.32, winY + winH * 0.38, 6, 0, Math.PI * 2);
    c2d.fill();
    c2d.fillStyle = '#182436';
    c2d.beginPath();
    c2d.arc(winX + winW * 0.37, winY + winH * 0.33, 5, 0, Math.PI * 2);
    c2d.fill();
    const twinkle = reducedMotion ? 0.7 : 0.45 + 0.45 * Math.sin(clock * 2.4);
    c2d.fillStyle = `rgba(255,255,255,${twinkle})`;
    c2d.beginPath();
    c2d.arc(winX + winW * 0.72, winY + winH * 0.34, 1.8, 0, Math.PI * 2);
    c2d.fill();

    c2d.strokeStyle = '#5c4636';
    c2d.lineWidth = 2;
    c2d.beginPath();
    c2d.moveTo(winX + winW / 2, winY);
    c2d.lineTo(winX + winW / 2, winY + winH);
    c2d.moveTo(winX, winY + winH / 2);
    c2d.lineTo(winX + winW, winY + winH / 2);
    c2d.stroke();
    c2d.restore();

    const lampX = Math.round(w * 0.50);
    c2d.strokeStyle = '#636e72';
    c2d.lineWidth = 2;
    c2d.beginPath();
    c2d.moveTo(lampX, 0);
    c2d.lineTo(lampX, 16);
    c2d.stroke();
    c2d.fillStyle = '#d35400';
    c2d.beginPath();
    c2d.arc(lampX, 22, 11, Math.PI, 0);
    c2d.fill();
    const bulbGlow = reducedMotion ? 0.25 : 0.2 + 0.08 * Math.sin(clock * 3.1);
    c2d.fillStyle = `rgba(255, 234, 167, ${bulbGlow})`;
    c2d.beginPath();
    c2d.arc(lampX, 25, 18, 0, Math.PI * 2);
    c2d.fill();
  }

  function drawFlashlight() {
    const { torch } = layout;
    c2d.save();
    c2d.fillStyle = 'rgba(0,0,0,0.3)';
    roundRect(torch.x + 2, torch.y + 4, torch.w, torch.h, 8);
    c2d.fill();

    const bodyW = torch.w * 0.72;
    const bodyGrad = c2d.createLinearGradient(0, torch.y, 0, torch.y + torch.h);
    bodyGrad.addColorStop(0, '#4f6d7a');
    bodyGrad.addColorStop(0.35, '#88a4b0');
    bodyGrad.addColorStop(1, '#2c3e50');
    c2d.fillStyle = bodyGrad;
    roundRect(torch.x, torch.y + 4, bodyW, torch.h - 8, 6);
    c2d.fill();

    c2d.strokeStyle = 'rgba(20,30,38,0.45)';
    c2d.lineWidth = 2;
    for (let i = 1; i <= 3; i++) {
      const rx = torch.x + bodyW * (0.22 + i * 0.13);
      c2d.beginPath();
      c2d.moveTo(rx, torch.y + 7);
      c2d.lineTo(rx, torch.y + torch.h - 7);
      c2d.stroke();
    }

    c2d.fillStyle = state.light ? '#e3a600' : '#95a5a6';
    roundRect(torch.x + bodyW * 0.42, torch.y, 16, 6, 3);
    c2d.fill();

    const headX = torch.x + bodyW - 4;
    const headW = torch.w - bodyW + 4;
    const headGrad = c2d.createLinearGradient(0, torch.y, 0, torch.y + torch.h);
    headGrad.addColorStop(0, '#e67e22');
    headGrad.addColorStop(0.35, '#f5b041');
    headGrad.addColorStop(1, '#a04000');
    c2d.fillStyle = headGrad;
    c2d.beginPath();
    c2d.moveTo(headX, torch.y + 4);
    c2d.lineTo(headX + headW, torch.y - 2);
    c2d.lineTo(headX + headW, torch.y + torch.h + 2);
    c2d.lineTo(headX, torch.y + torch.h - 4);
    c2d.closePath();
    c2d.fill();

    c2d.fillStyle = state.light ? '#fff6cc' : '#7f8c8d';
    c2d.fillRect(torch.lensX - 3, torch.y, 4, torch.h);

    c2d.fillStyle = '#ecf0f1';
    c2d.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    c2d.textAlign = 'center';
    c2d.fillText('手電筒', torch.x + torch.w / 2, torch.y + torch.h + 20);
    c2d.restore();
  }

  function drawStandAndMaterial(matKey, x, y, w, h, alpha = 1) {
    c2d.save();
    c2d.globalAlpha = alpha;
    if (matKey === 'glass') {
      const g = c2d.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, 'rgba(185, 242, 255, 0.34)');
      g.addColorStop(0.5, 'rgba(255, 255, 255, 0.22)');
      g.addColorStop(1, 'rgba(130, 224, 245, 0.38)');
      c2d.fillStyle = g;
      roundRect(x, y, w, h, 4);
      c2d.fill();
      c2d.strokeStyle = 'rgba(210, 248, 255, 0.9)';
      c2d.lineWidth = 2;
      c2d.stroke();
      c2d.strokeStyle = 'rgba(255,255,255,0.65)';
      c2d.lineWidth = 2;
      c2d.beginPath();
      c2d.moveTo(x + 4, y + 14);
      c2d.lineTo(x + w - 4, y + 6);
      c2d.moveTo(x + 4, y + h - 22);
      c2d.lineTo(x + w - 4, y + h - 30);
      c2d.stroke();
    } else if (matKey === 'paper') {
      const g = c2d.createLinearGradient(x, y, x + w, y);
      g.addColorStop(0, 'rgba(248, 246, 238, 0.86)');
      g.addColorStop(1, 'rgba(225, 222, 210, 0.82)');
      c2d.fillStyle = g;
      roundRect(x, y, w, h, 3);
      c2d.fill();
      c2d.strokeStyle = '#dcdde1';
      c2d.lineWidth = 1.5;
      c2d.stroke();
      c2d.strokeStyle = 'rgba(160,155,140,0.28)';
      c2d.lineWidth = 1;
      for (let py = y + 12; py < y + h - 8; py += 14) {
        c2d.beginPath();
        c2d.moveTo(x + 3, py);
        c2d.lineTo(x + w - 3, py + 4);
        c2d.stroke();
      }
    } else if (matKey === 'wood') {
      const g = c2d.createLinearGradient(x, y, x + w, y);
      g.addColorStop(0, '#c88a4b');
      g.addColorStop(0.5, '#a86b32');
      g.addColorStop(1, '#7c4a1e');
      c2d.fillStyle = g;
      roundRect(x, y, w, h, 4);
      c2d.fill();
      c2d.strokeStyle = '#5c3412';
      c2d.lineWidth = 2;
      c2d.stroke();
      c2d.strokeStyle = 'rgba(72, 38, 12, 0.45)';
      c2d.lineWidth = 1.5;
      for (let gx = x + 5; gx < x + w - 3; gx += 6) {
        c2d.beginPath();
        c2d.moveTo(gx, y + 6);
        c2d.quadraticCurveTo(gx + 2, y + h / 2, gx - 1, y + h - 6);
        c2d.stroke();
      }
    }
    c2d.restore();
  }

  function drawStand() {
    const { stand } = layout;
    c2d.save();
    const baseW = stand.w + 26;
    const baseY = stand.y + stand.h;
    c2d.fillStyle = '#5d6d7e';
    roundRect(stand.cx - baseW / 2, baseY, baseW, 12, 4);
    c2d.fill();

    if (!state.material) {
      const pulse = reducedMotion ? 0.55 : 0.4 + 0.3 * Math.sin(clock * 4);
      c2d.strokeStyle = `rgba(255, 234, 167, ${pulse})`;
      c2d.setLineDash([5, 4]);
      c2d.lineWidth = 2;
      roundRect(stand.x, stand.y, stand.w, stand.h, 6);
      c2d.stroke();
      c2d.setLineDash([]);
    } else {
      const offsetY = reducedMotion ? 0 : (1 - matDropAnim) * -28;
      drawStandAndMaterial(state.material, stand.x, stand.y + offsetY, stand.w, stand.h, 1);
    }

    c2d.fillStyle = '#34495e';
    roundRect(stand.x - 4, baseY - 8, stand.w + 8, 10, 3);
    c2d.fill();

    c2d.fillStyle = '#ecf0f1';
    c2d.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    c2d.textAlign = 'center';
    const label = state.material ? MAT_INFO[state.material].name : '材料架';
    c2d.fillText(label, stand.cx, baseY + 28);
    c2d.restore();
  }

  function drawLightBeam() {
    if (!state.light) return;
    const { torch, stand, wall } = layout;
    const startX = torch.lensX;
    const pass = state.passed;
    const beamStopX = state.material ? (pass > 0 ? stand.cx : stand.x) : stand.cx;
    const endX = wall.x;
    const cy = torch.cy;
    const startHalfH = torch.h * 0.46;
    const midHalfH = torch.h * 0.85;
    const endHalfH = wall.h * 0.34;

    c2d.save();
    // Segment 1: Flashlight to stand (stops cleanly at the front of wood when pass === 0)
    const g1 = c2d.createLinearGradient(startX, cy, beamStopX, cy);
    g1.addColorStop(0, 'rgba(227, 166, 0, 0.92)');
    g1.addColorStop(1, 'rgba(227, 166, 0, 0.72)');
    c2d.fillStyle = g1;
    c2d.beginPath();
    c2d.moveTo(startX, cy - startHalfH);
    c2d.lineTo(beamStopX, cy - midHalfH);
    c2d.lineTo(beamStopX, cy + midHalfH);
    c2d.lineTo(startX, cy + startHalfH);
    c2d.closePath();
    c2d.fill();

    // Segment 2: Stand to wall — only drawn when pass > 0 (glass = bright, paper = faint, wood = NONE)
    if (pass > 0) {
      const alpha2 = pass >= 0.9 ? 0.68 : 0.24;
      const spread = pass >= 0.9 ? endHalfH : endHalfH * 1.12;
      const g2 = c2d.createLinearGradient(stand.x + stand.w, cy, endX, cy);
      g2.addColorStop(0, `rgba(227, 166, 0, ${alpha2})`);
      g2.addColorStop(1, `rgba(227, 166, 0, ${alpha2 * 0.75})`);
      c2d.fillStyle = g2;
      c2d.beginPath();
      c2d.moveTo(stand.x + stand.w, cy - midHalfH);
      c2d.lineTo(endX, cy - spread);
      c2d.lineTo(endX, cy + spread);
      c2d.lineTo(stand.x + stand.w, cy + midHalfH);
      c2d.closePath();
      c2d.fill();
    }

    // Floating dust motes inside active beam (stops at wood when blocked)
    if (!reducedMotion) {
      const maxBeamX = pass > 0 ? endX : beamStopX;
      c2d.fillStyle = 'rgba(255, 250, 210, 0.65)';
      for (const m of dustMotes) {
        const mx = startX + ((m.x + clock * m.sp) % 1) * (maxBeamX - startX);
        const ratio = (mx - startX) / Math.max(1, endX - startX);
        const halfSpan = startHalfH + ratio * (endHalfH - startHalfH);
        const my = cy + (m.y - 0.5) * 2 * halfSpan * 0.8;
        c2d.beginPath();
        c2d.arc(mx, my, m.r, 0, Math.PI * 2);
        c2d.fill();
      }
    }
    c2d.restore();
  }

  function drawWallAndMeter() {
    const { wall, meter } = layout;
    c2d.save();
    // White wall panel (shaded when flashlight is off)
    c2d.fillStyle = state.light ? '#e9eef2' : '#839192';
    roundRect(wall.x, wall.y, wall.w, wall.h, 8);
    c2d.fill();
    c2d.strokeStyle = '#bdc3c7';
    c2d.lineWidth = 2;
    c2d.stroke();

    // Illuminated zone & shadow on wall when light is ON
    if (state.light) {
      if (state.passed > 0) {
        const patchH = wall.h * 0.76;
        const patchY = wall.cy - patchH / 2;
        const glowAlpha = state.passed >= 0.9 ? 0.95 : 0.45;
        c2d.fillStyle = `rgba(255, 223, 102, ${glowAlpha})`;
        roundRect(wall.x + 3, patchY, wall.w - 6, patchH, 6);
        c2d.fill();
      }

      // Cast shadow on the wall
      if (state.shadow > 0.02) {
        const shH = wall.h * 0.56;
        const shY = wall.cy - shH / 2;
        const shAlpha = state.shadow >= 0.9 ? 0.88 : state.shadow >= 0.3 ? 0.38 : 0.07;
        c2d.fillStyle = `rgba(26, 34, 42, ${shAlpha})`;
        roundRect(wall.x + 5, shY, wall.w - 10, shH, state.shadow >= 0.9 ? 3 : 8);
        c2d.fill();
      }
    }

    // Label below wall
    c2d.fillStyle = '#ecf0f1';
    c2d.font = 'bold 14px system-ui, "Noto Sans TC", sans-serif';
    c2d.textAlign = 'center';
    c2d.fillText('白牆', wall.x + wall.w / 2, wall.y + wall.h + 18);

    // "穿過的光" meter with 3 bulb icons (0-3 lit)
    roundRect(meter.x, meter.y, meter.w, meter.h, 8);
    c2d.fillStyle = 'rgba(20, 32, 42, 0.78)';
    c2d.fill();
    c2d.strokeStyle = 'rgba(255,255,255,0.22)';
    c2d.lineWidth = 1.5;
    c2d.stroke();

    const litCount = !state.light ? 0 : !state.material ? 3 : MAT_INFO[state.material].bulbs;
    const stepY = meter.h / 4;
    for (let i = 0; i < 3; i++) {
      const by = meter.y + meter.h - stepY * (i + 0.85);
      const bx = meter.x + meter.w / 2;
      const isLit = i < litCount;
      drawBulbIcon(bx, by, layout.compact ? 8 : 10, isLit);
    }

    c2d.fillStyle = '#ffeaa7';
    c2d.font = 'bold 13px system-ui, "Noto Sans TC", sans-serif';
    c2d.fillText('穿過的光', meter.x + meter.w / 2, meter.y + meter.h + 18);
    c2d.restore();
  }

  function drawBulbIcon(cx, cy, r, lit) {
    c2d.save();
    if (lit) {
      c2d.fillStyle = 'rgba(255, 221, 89, 0.35)';
      c2d.beginPath();
      c2d.arc(cx, cy, r * 1.55, 0, Math.PI * 2);
      c2d.fill();
    }
    c2d.fillStyle = lit ? '#ffd32a' : '#576574';
    c2d.beginPath();
    c2d.arc(cx, cy - 2, r, 0, Math.PI * 2);
    c2d.fill();
    c2d.fillStyle = lit ? '#f5cd79' : '#2f3542';
    roundRect(cx - r * 0.5, cy + r * 0.55, r, r * 0.55, 2);
    c2d.fill();
    c2d.restore();
  }

  function drawMaterialTray() {
    const { w, trayH, stageH, cards } = layout;
    c2d.save();
    c2d.fillStyle = '#16222c';
    c2d.fillRect(0, stageH, w, trayH);
    c2d.strokeStyle = 'rgba(255,255,255,0.16)';
    c2d.lineWidth = 1.5;
    c2d.beginPath();
    c2d.moveTo(0, stageH);
    c2d.lineTo(w, stageH);
    c2d.stroke();

    const locked = state.phase === 'guess';
    for (const card of cards) {
      const active = state.material === card.key;
      roundRect(card.x, card.y, card.w, card.h, 10);
      c2d.fillStyle = active ? '#254e58' : '#223342';
      c2d.fill();
      c2d.lineWidth = active ? 2.5 : 1.5;
      c2d.strokeStyle = active ? '#e3a600' : locked ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.35)';
      c2d.stroke();

      const swW = layout.compact ? 14 : 18;
      const swH = card.h - 16;
      const swX = card.x + 8;
      const swY = card.y + 8;
      drawStandAndMaterial(card.key, swX, swY, swW, swH, locked ? 0.5 : 1);

      c2d.fillStyle = locked ? 'rgba(236,240,241,0.5)' : '#ffffff';
      c2d.font = `bold ${layout.compact ? 13 : 14}px system-ui, "Noto Sans TC", sans-serif`;
      c2d.textAlign = 'left';
      c2d.fillText(MAT_INFO[card.key].name, swX + swW + 7, card.y + card.h / 2 + 5);
    }
    c2d.restore();
  }

  function drawEffects() {
    if (drag.active && drag.mat) {
      drawStandAndMaterial(drag.mat, drag.x - 14, drag.y - 44, 28, 88, 0.85);
    }

    for (const p of particles) {
      const alpha = Math.max(0, 1 - p.age / p.maxAge);
      c2d.fillStyle = p.color;
      c2d.globalAlpha = alpha;
      c2d.beginPath();
      c2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c2d.fill();
    }
    c2d.globalAlpha = 1;

    for (const pop of popups) {
      const t = pop.age / pop.maxAge;
      const alpha = Math.max(0, 1 - t);
      const scale = 0.85 + Math.sin(Math.min(1, t * 2) * Math.PI * 0.5) * 0.3;
      c2d.save();
      c2d.translate(pop.x, pop.y - t * 22);
      c2d.scale(scale, scale);
      c2d.font = 'bold 16px system-ui, "Noto Sans TC", sans-serif';
      c2d.textAlign = 'center';
      c2d.fillStyle = `rgba(255, 243, 176, ${alpha})`;
      c2d.strokeStyle = `rgba(31, 52, 54, ${alpha})`;
      c2d.lineWidth = 3;
      c2d.strokeText(pop.text, 0, 0);
      c2d.fillText(pop.text, 0, 0);
      c2d.restore();
    }
  }

  function render() {
    c2d.clearRect(0, 0, cssW, cssH);
    drawRoom();
    drawLightBeam();
    drawFlashlight();
    drawStand();
    drawWallAndMeter();
    drawMaterialTray();
    drawEffects();
  }

  ctx.onTick((dtMs) => {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    clock += dt;
    if (beamAnim < 1) beamAnim = Math.min(1, beamAnim + dt * 5);
    if (matDropAnim < 1) matDropAnim = Math.min(1, matDropAnim + dt * 6);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.age >= p.maxAge) particles.splice(i, 1);
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      const pop = popups[i];
      pop.age += dt;
      if (pop.age >= pop.maxAge) popups.splice(i, 1);
    }
    render();
  });

  // Expose test harness hook
  (window.__labs ||= {})['L3_shadow'] = {
    setStep,
    setParam,
    run: runDemo,
    state: getState
  };

  // Initialize
  resizeCanvas();
  if (ctx.shot === 'poster') {
    recordMaterial('glass');
    recordMaterial('wood');
    state.step = 3;
    state.guess = 'some';
    state.phase = 'result';
    state.light = true;
    state.material = 'paper';
    recomputeOptics();
    recordMaterial('paper');
    syncUI();
    render();
  } else {
    setStep(1);
    render();
  }

  return { reset, destroy };
}
