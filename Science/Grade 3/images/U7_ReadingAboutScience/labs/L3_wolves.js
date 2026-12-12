export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--ok:#2e7d5b;--warn:#b85d3b;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;max-width:800px;margin:0 auto;box-sizing:border-box;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.topbar{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex:1 1 auto;min-width:0;gap:4px;flex-wrap:nowrap}.ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;padding:6px 6px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-ui-icon{flex:0 0 44px;width:44px;min-width:44px;min-height:44px;padding:0;display:inline-flex;align-items:center;justify-content:center}.scene-wrap{background:var(--card);border:1px solid var(--border);border-radius:14px;overflow:hidden;margin-bottom:10px}.scene-canvas{display:block;width:100%;touch-action:none}.meters{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px}.meter-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:8px 6px;text-align:center}.meter-card.is-hidden-cloud{background:#e9eef0;border-style:dashed}.meter-label{font-size:13px;color:var(--muted);margin-bottom:2px}.meter-val{font-size:26px;font-weight:800;color:var(--primary);line-height:1.15}.meter-unit{font-size:13px;font-weight:600;color:var(--muted);margin-left:2px}.chain-banner{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:10px 12px;margin-bottom:10px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;font-size:14px}.chain-node{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:999px;background:var(--primary-soft);font-weight:700;color:var(--primary)}.chain-arrow{display:inline-flex;flex-direction:column;align-items:center;font-size:12px;color:var(--muted);line-height:1.2}.chain-badge{background:#fff3ee;color:var(--warn);border:1px solid var(--accent);border-radius:999px;padding:1px 6px;font-weight:700;font-size:11px}.slider-panel{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:10px 14px;margin-bottom:10px}.slider-row{display:flex;flex-direction:column;gap:6px}.slider-head{display:flex;justify-content:space-between;align-items:center;font-size:15px;font-weight:700}.slider-input{width:100%;height:36px;accent-color:var(--primary);cursor:pointer}.slider-ticks{display:flex;justify-content:space-between;font-size:12px;color:var(--muted)}.charts-grid{display:grid;grid-template-columns:1fr;gap:10px;margin-bottom:10px}@media (min-width:560px){.charts-grid.two-cols{grid-template-columns:1fr 1fr}}.chart-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:8px}.chart-title{font-size:13px;font-weight:700;color:var(--primary);margin-bottom:4px;text-align:center}.chart-canvas{display:block;width:100%;height:150px}.puzzle-box{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;margin-bottom:10px}.puzzle-slots{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;margin-bottom:12px}.slot-btn{min-width:78px;min-height:46px;padding:6px 10px;border-radius:12px;border:2px dashed var(--primary);background:var(--primary-soft);color:var(--primary);font-size:15px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:4px}.slot-btn.is-filled{border-style:solid;background:#ffffff}.rel-col{display:flex;flex-direction:column;align-items:center;gap:2px}.rel-hint{font-size:12px;color:var(--muted)}.rel-btn{min-height:36px;padding:4px 8px;border-radius:999px;border:1px solid var(--accent);background:#fff6f2;color:var(--warn);font-size:13px;font-weight:700;cursor:pointer}.pool-row{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}.ck-ui-choice{min-height:44px;padding:6px 12px;display:inline-flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap}.bottom-grid{display:grid;grid-template-columns:1fr;gap:10px}@media (min-width:560px){.bottom-grid{grid-template-columns:1.35fr 1fr;align-items:stretch}}.msg-card,.ctrl-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px}.msg-card{display:flex;flex-direction:column;justify-content:center;gap:6px;font-size:15px;line-height:1.5}.msg-lead{font-weight:700;color:var(--primary)}.msg-quote{background:var(--primary-soft);border-left:4px solid var(--primary);padding:6px 10px;border-radius:8px;font-size:14px}.ctrl-card{display:flex;flex-direction:column;justify-content:space-between;gap:8px}.op-row{display:flex;flex-wrap:wrap;gap:6px}.ck-ui-op,.ck-ui-sec{flex:1 1 auto;min-height:44px;padding:6px 10px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.ck-ui-nav{display:flex;gap:8px;margin-top:auto}.ck-ui-prev,.ck-ui-next{flex:1 1 0;min-height:44px;padding:6px 10px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}.is-hidden{display:none !important}";
export const html = "<div class=\"lab\"><div class=\"topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 狼與樹苗</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 看看鹿</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 串起來</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"scene-wrap\"><canvas class=\"scene-canvas\" tabindex=\"0\" aria-label=\"山谷生態互動場景，可用左右方向鍵調整滑桿\"></canvas></div><div class=\"meters\"><div class=\"meter-card\" data-meter=\"wolves\"><div class=\"meter-label\">🐺 狼</div><div class=\"meter-val\"><span data-val=\"wolves\">2</span><span class=\"meter-unit\">隻</span></div></div><div class=\"meter-card\" data-meter=\"deer\"><div class=\"meter-label\">🦌 鹿</div><div class=\"meter-val\"><span data-val=\"deer\">？</span><span class=\"meter-unit\" data-unit=\"deer\"></span></div></div><div class=\"meter-card\" data-meter=\"sapling\"><div class=\"meter-label\">🌱 樹苗平均高度</div><div class=\"meter-val\"><span data-val=\"sapling\">50</span><span class=\"meter-unit\">公分</span></div></div></div><div class=\"chain-banner\" data-chain-banner><span class=\"chain-node\">🐺 狼</span><span class=\"chain-arrow\"><span>吃掉／嚇跑</span><span class=\"chain-badge\">越多 → 越少</span></span><span class=\"chain-node\" data-chain-mid>☁️ ？</span><span class=\"chain-arrow\"><span>啃食</span><span class=\"chain-badge\">越多 → 越少</span></span><span class=\"chain-node\">🌱 樹苗</span></div><div class=\"slider-panel\" data-slider-panel><div class=\"slider-row\" data-wolf-slider-wrap><div class=\"slider-head\"><span>🐺 調整狼的數量</span><span data-slider-wolf-label>2 隻</span></div><input class=\"slider-input\" type=\"range\" min=\"0\" max=\"10\" step=\"1\" value=\"2\" data-slider=\"wolves\" aria-label=\"狼的數量\"><div class=\"slider-ticks\"><span>0 隻（沒有狼）</span><span>5 隻</span><span>10 隻（很多狼）</span></div></div><div class=\"slider-row is-hidden\" data-deer-slider-wrap><div class=\"slider-head\"><span>🦌 調整鹿的數量</span><span data-slider-deer-label>50 隻</span></div><input class=\"slider-input\" type=\"range\" min=\"10\" max=\"60\" step=\"5\" value=\"50\" data-slider=\"deer\" aria-label=\"鹿的數量\"><div class=\"slider-ticks\"><span>10 隻（很少鹿）</span><span>35 隻</span><span>60 隻（很多鹿）</span></div></div></div><div class=\"charts-grid\" data-charts-grid><div class=\"chart-card\" data-chart-box=\"1\"><div class=\"chart-title\" data-chart-title=\"1\">狼的數量 ↔ 樹苗高度</div><canvas class=\"chart-canvas\" data-chart=\"1\"></canvas></div><div class=\"chart-card is-hidden\" data-chart-box=\"2\"><div class=\"chart-title\" data-chart-title=\"2\">鹿的數量 ↔ 樹苗高度</div><canvas class=\"chart-canvas\" data-chart=\"2\"></canvas></div></div><div class=\"puzzle-box is-hidden\" data-puzzle-box><div class=\"puzzle-slots\"><button type=\"button\" class=\"slot-btn\" data-slot=\"0\">第 1 格</button><div class=\"rel-col\"><span class=\"rel-hint\">越多 →</span><button type=\"button\" class=\"rel-btn\" data-rel=\"0\">選關係</button></div><button type=\"button\" class=\"slot-btn\" data-slot=\"1\">第 2 格</button><div class=\"rel-col\"><span class=\"rel-hint\">越多 →</span><button type=\"button\" class=\"rel-btn\" data-rel=\"1\">選關係</button></div><button type=\"button\" class=\"slot-btn\" data-slot=\"2\">第 3 格</button></div><div class=\"pool-row\"><button type=\"button\" class=\"ck-ui-choice\" data-pick=\"wolf\">🐺 狼</button><button type=\"button\" class=\"ck-ui-choice\" data-pick=\"deer\">🦌 鹿</button><button type=\"button\" class=\"ck-ui-choice\" data-pick=\"sapling\">🌱 樹苗</button></div></div><div class=\"bottom-grid\"><div class=\"msg-card\" data-msg-card></div><div class=\"ctrl-card\"><div class=\"op-row\" data-op-row></div><div class=\"op-row\"><button type=\"button\" class=\"ck-ui-sec\" data-reset>重來</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const qs = (s) => root.querySelector(s);
  const qsa = (s) => Array.from(root.querySelectorAll(s));

  const sceneCanvas = qs('.scene-canvas');
  const sCtx = sceneCanvas.getContext('2d');
  const chart1 = qs('[data-chart="1"]');
  const chart2 = qs('[data-chart="2"]');
  const c1Ctx = chart1.getContext('2d');
  const c2Ctx = chart2.getContext('2d');

  const tabs = qsa('.ck-ui-tab');
  const muteBtn = qs('[data-mute]');
  const prevBtn = qs('[data-prev]');
  const nextBtn = qs('[data-next]');
  const resetBtn = qs('[data-reset]');
  const opRow = qs('[data-op-row]');
  const msgCard = qs('[data-msg-card]');

  const wolfSliderWrap = qs('[data-wolf-slider-wrap]');
  const deerSliderWrap = qs('[data-deer-slider-wrap]');
  const wolfSlider = qs('[data-slider="wolves"]');
  const deerSlider = qs('[data-slider="deer"]');
  const wolfSliderLabel = qs('[data-slider-wolf-label]');
  const deerSliderLabel = qs('[data-slider-deer-label]');

  const meterWolves = qs('[data-meter="wolves"]');
  const meterDeer = qs('[data-meter="deer"]');
  const valWolves = qs('[data-val="wolves"]');
  const valDeer = qs('[data-val="deer"]');
  const unitDeer = qs('[data-unit="deer"]');
  const valSapling = qs('[data-val="sapling"]');

  const chainBanner = qs('[data-chain-banner]');
  const chainMid = qs('[data-chain-mid]');
  const sliderPanel = qs('[data-slider-panel]');
  const chartsGrid = qs('[data-charts-grid]');
  const chartBox1 = qs('[data-chart-box="1"]');
  const chartBox2 = qs('[data-chart-box="2"]');
  const chartTitle1 = qs('[data-chart-title="1"]');
  const chartTitle2 = qs('[data-chart-title="2"]');
  const puzzleBox = qs('[data-puzzle-box]');
  const slotBtns = qsa('[data-slot]');
  const relBtns = qsa('[data-rel]');
  const pickBtns = qsa('[data-pick]');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const calcDeer = (w) => Math.max(10, 60 - 5 * w);
  const calcSapling = (d) => 200 - 3 * d;

  const state = {
    step: 1,
    phase: 'explore',
    wolves: 2,
    deer: 50,
    sapling: 50,
    showWolvesInStep2: false,
    chain: [null, null, null],
    rels: [null, null],
    solved: false
  };

  // Visual interpolation state (1.5s transition)
  const vis = {
    wolves: 2,
    deer: 50,
    sapling: 50,
    fromWolves: 2,
    fromDeer: 50,
    fromSapling: 50,
    toWolves: 2,
    toDeer: 50,
    toSapling: 50,
    animT: 1,
    cloudAlpha: 1,
    time: 0,
    particles: [],
    pops: []
  };

  let ptsStep1 = [{ w: 2, h: 50 }];
  let ptsWolfDeer = [];
  let ptsDeerSap = [{ d: 50, h: 50 }];
  let demoTimer = null;

  const LABELS = { wolf: '🐺 狼', deer: '🦌 鹿', sapling: '🌱 樹苗' };
  const REL_LABELS = { less: '越少', more: '越多' };

  function playTone(type) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume();
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.connect(gain);
      gain.connect(ac.destination);
      if (type === 'wolf') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.18);
        osc.frequency.exponentialRampToValueAtTime(190, now + 0.35);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.start(now);
        osc.stop(now + 0.37);
      } else if (type === 'bite') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(90, now + 0.1);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === 'ok') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523, now);
        osc.frequency.setValueAtTime(659, now + 0.12);
        osc.frequency.setValueAtTime(784, now + 0.24);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.start(now);
        osc.stop(now + 0.46);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(420, now);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.09);
      }
    } catch (_) {}
  }

  function spawnEffect(kind) {
    if (reducedMotion) return;
    const w = sceneCanvas.width / Math.min(2, window.devicePixelRatio || 1);
    const h = sceneCanvas.height / Math.min(2, window.devicePixelRatio || 1);
    if (kind === 'wolf') {
      vis.pops.push({ text: '嗷嗚～', x: w * 0.22, y: h * 0.56, life: 1 });
      for (let i = 0; i < 6; i++) {
        vis.particles.push({
          x: w * 0.45 + (Math.random() - 0.5) * 60,
          y: h * 0.65,
          vx: 30 + Math.random() * 50,
          vy: -20 - Math.random() * 30,
          color: '#fff4d2',
          life: 1
        });
      }
    } else if (kind === 'bite') {
      vis.pops.push({ text: '喀滋！', x: w * 0.72, y: h * 0.54, life: 1 });
      for (let i = 0; i < 6; i++) {
        vis.particles.push({
          x: w * 0.74 + (Math.random() - 0.5) * 70,
          y: h * 0.62,
          vx: (Math.random() - 0.5) * 50,
          vy: -25 - Math.random() * 30,
          color: '#7cc47f',
          life: 1
        });
      }
    }
  }

  function startTransition(targetW, targetD, targetH, immediate = false) {
    vis.fromWolves = vis.wolves;
    vis.fromDeer = vis.deer;
    vis.fromSapling = vis.sapling;
    vis.toWolves = targetW;
    vis.toDeer = targetD;
    vis.toSapling = targetH;
    if (immediate || ctx.shot === 'poster') {
      vis.wolves = targetW;
      vis.deer = targetD;
      vis.sapling = targetH;
      vis.animT = 1;
    } else {
      vis.animT = 0;
    }
  }

  function addUniquePoint(arr, keyX, xVal, keyY, yVal) {
    const idx = arr.findIndex((p) => p[keyX] === xVal);
    if (idx >= 0) arr[idx][keyY] = yVal;
    else arr.push({ [keyX]: xVal, [keyY]: yVal });
    arr.sort((a, b) => a[keyX] - b[keyX]);
  }

  function setWolves(w, immediate = false) {
    const prevW = state.wolves;
    const nw = Math.max(0, Math.min(10, Math.round(w)));
    const nd = calcDeer(nw);
    const nh = calcSapling(nd);
    state.wolves = nw;
    state.deer = nd;
    state.sapling = nh;
    if (state.step === 2) {
      state.showWolvesInStep2 = true;
      state.phase = 'wolves_back';
    }
    addUniquePoint(ptsStep1, 'w', nw, 'h', nh);
    addUniquePoint(ptsWolfDeer, 'w', nw, 'd', nd);
    addUniquePoint(ptsDeerSap, 'd', nd, 'h', nh);
    startTransition(nw, nd, nh, immediate);
    if (!immediate && nw !== prevW) {
      if (nw > prevW) {
        playTone('wolf');
        spawnEffect('wolf');
      } else {
        playTone('bite');
        spawnEffect('bite');
      }
    }
    syncUI();
  }

  function setDeerOnly(d, immediate = false) {
    const prevD = state.deer;
    const nd = Math.max(10, Math.min(60, Math.round(d)));
    const nh = calcSapling(nd);
    state.deer = nd;
    state.sapling = nh;
    if (state.step === 2) {
      state.showWolvesInStep2 = false;
      state.phase = 'deer_only';
    }
    addUniquePoint(ptsDeerSap, 'd', nd, 'h', nh);
    startTransition(state.wolves, nd, nh, immediate);
    if (!immediate && nd !== prevD) {
      if (nd > prevD) {
        playTone('bite');
        spawnEffect('bite');
      } else {
        playTone('click');
      }
    }
    syncUI();
  }

  function clearDemo() {
    if (demoTimer) {
      clearTimeout(demoTimer);
      demoTimer = null;
    }
  }

  function setStep(n) {
    clearDemo();
    const stepNum = Math.max(1, Math.min(3, Number(n) || 1));
    state.step = stepNum;
    if (stepNum === 1) {
      state.phase = 'explore';
      setWolves(state.wolves, false);
    } else if (stepNum === 2) {
      state.showWolvesInStep2 = false;
      state.phase = 'deer_only';
      if (ptsWolfDeer.length === 0) {
        ptsWolfDeer.push({ w: state.wolves, d: state.deer });
      }
      setDeerOnly(state.deer, false);
    } else {
      state.phase = state.solved ? 'solved' : 'puzzle';
      syncUI();
    }
  }

  function syncMuteIcon() {
    const on = !ctx.audio || ctx.audio.enabled !== false;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', on ? '關閉聲音' : '開啟聲音');
    muteBtn.title = on ? '關閉聲音' : '開啟聲音';
  }

  function syncUI() {
    tabs.forEach((t) => {
      const s = Number(t.dataset.step);
      t.classList.toggle('is-active', s === state.step);
    });
    prevBtn.disabled = state.step === 1;
    nextBtn.disabled = state.step === 3;

    // Meters
    valWolves.textContent = String(state.wolves);
    valSapling.textContent = String(state.sapling);
    if (state.step === 1) {
      meterWolves.classList.remove('is-hidden');
      meterDeer.classList.add('is-hidden-cloud');
      valDeer.textContent = '？';
      unitDeer.textContent = '';
      chainMid.textContent = '☁️ ？';
    } else {
      meterDeer.classList.remove('is-hidden-cloud');
      valDeer.textContent = String(state.deer);
      unitDeer.textContent = '隻';
      chainMid.textContent = '🦌 鹿';
      if (state.step === 2 && !state.showWolvesInStep2) {
        meterWolves.classList.add('is-hidden');
      } else {
        meterWolves.classList.remove('is-hidden');
      }
    }

    // Sliders
    wolfSlider.value = String(state.wolves);
    wolfSliderLabel.textContent = `${state.wolves} 隻`;
    deerSlider.value = String(state.deer);
    deerSliderLabel.textContent = `${state.deer} 隻`;

    if (state.step === 1) {
      sliderPanel.classList.remove('is-hidden');
      wolfSliderWrap.classList.remove('is-hidden');
      deerSliderWrap.classList.add('is-hidden');
    } else if (state.step === 2) {
      sliderPanel.classList.remove('is-hidden');
      if (state.showWolvesInStep2) {
        wolfSliderWrap.classList.remove('is-hidden');
        deerSliderWrap.classList.add('is-hidden');
      } else {
        wolfSliderWrap.classList.add('is-hidden');
        deerSliderWrap.classList.remove('is-hidden');
      }
    } else {
      sliderPanel.classList.add('is-hidden');
    }

    // Charts & Puzzle visibility
    if (state.step === 1) {
      chartsGrid.classList.remove('is-hidden', 'two-cols');
      chartBox1.classList.remove('is-hidden');
      chartBox2.classList.add('is-hidden');
      chartTitle1.textContent = '狼的數量 ↔ 樹苗高度';
      puzzleBox.classList.add('is-hidden');
      chainBanner.classList.remove('is-hidden');
    } else if (state.step === 2) {
      chartsGrid.classList.remove('is-hidden');
      chartsGrid.classList.add('two-cols');
      chartBox1.classList.remove('is-hidden');
      chartBox2.classList.remove('is-hidden');
      chartTitle1.textContent = '狼的數量 ↔ 鹿的數量';
      chartTitle2.textContent = '鹿的數量 ↔ 樹苗高度';
      puzzleBox.classList.add('is-hidden');
      chainBanner.classList.remove('is-hidden');
    } else {
      chartsGrid.classList.add('is-hidden');
      puzzleBox.classList.remove('is-hidden');
      chainBanner.classList.add('is-hidden');
    }

    // Step 3 Puzzle UI
    slotBtns.forEach((btn, idx) => {
      const val = state.chain[idx];
      btn.textContent = val ? LABELS[val] : `第 ${idx + 1} 格`;
      btn.classList.toggle('is-filled', Boolean(val));
    });
    relBtns.forEach((btn, idx) => {
      const val = state.rels[idx];
      btn.textContent = val ? REL_LABELS[val] : '選關係';
    });
    pickBtns.forEach((btn) => {
      const k = btn.dataset.pick;
      btn.classList.toggle('is-selected', state.chain.includes(k));
    });

    // Op Buttons & Message Card
    opRow.innerHTML = '';
    if (state.step === 1) {
      const demoBtn = document.createElement('button');
      demoBtn.type = 'button';
      demoBtn.className = 'ck-ui-op';
      demoBtn.textContent = '示範拉滑桿';
      demoBtn.addEventListener('click', () => runDemo(), { signal: ctx.signal });
      opRow.appendChild(demoBtn);

      msgCard.innerHTML = `
        <div class="msg-lead">① 觀察狼和樹苗</div>
        <div>拉動「狼的數量」滑桿，看看山谷和右下方圖表的變化。</div>
        <div class="msg-quote">💡 提示：狼越多，樹苗越高。可是狼不吃樹苗呀？</div>
      `;
    } else if (state.step === 2) {
      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'ck-ui-op';
      toggleBtn.textContent = state.showWolvesInStep2 ? '先藏起狼（只調鹿）' : '把狼放回來！';
      toggleBtn.addEventListener('click', () => {
        if (state.showWolvesInStep2) {
          setDeerOnly(state.deer, false);
        } else {
          setWolves(state.wolves, false);
        }
      }, { signal: ctx.signal });
      opRow.appendChild(toggleBtn);

      const demoBtn = document.createElement('button');
      demoBtn.type = 'button';
      demoBtn.className = 'ck-ui-op';
      demoBtn.textContent = '示範觀察';
      demoBtn.addEventListener('click', () => runDemo(), { signal: ctx.signal });
      opRow.appendChild(demoBtn);

      if (!state.showWolvesInStep2) {
        msgCard.innerHTML = `
          <div class="msg-lead">② 雲散開了！先看看鹿</div>
          <div>拉動「鹿的數量」滑桿：鹿越多，樹苗就被啃得越矮。</div>
          <div class="msg-quote">課本說：「隨著鹿的數量增加，樹苗的高度就降低。」</div>
        `;
      } else {
        msgCard.innerHTML = `
          <div class="msg-lead">② 狼回來了！</div>
          <div>拉動「狼的數量」滑桿：狼變多，鹿跟著變少，樹苗就長高了！</div>
          <div class="msg-quote">兩張圖都是「一邊越多、另一邊越少」。</div>
        `;
      }
    } else {
      const demoBtn = document.createElement('button');
      demoBtn.type = 'button';
      demoBtn.className = 'ck-ui-op';
      demoBtn.textContent = '示範排好';
      demoBtn.addEventListener('click', () => runDemo(), { signal: ctx.signal });
      opRow.appendChild(demoBtn);

      if (state.solved) {
        msgCard.innerHTML = `
          <div class="msg-lead">🎉 完全答對了！</div>
          <div class="msg-quote">「狼嚇跑或吃掉鹿；鹿變少，啃食樹苗的也變少；所以樹苗長得更高！」</div>
        `;
      } else {
        msgCard.innerHTML = `
          <div class="msg-lead">③ 把關聯串起來</div>
          <div>依序點選下面的「🐺 狼、🦌 鹿、🌱 樹苗」排進空格，再點中間按鈕選出「越少」或「越多」。</div>
        `;
      }
    }

    drawCharts();
  }

  function checkPuzzle() {
    const okOrder = state.chain[0] === 'wolf' && state.chain[1] === 'deer' && state.chain[2] === 'sapling';
    const okRels = state.rels[0] === 'less' && state.rels[1] === 'less';
    if (okOrder && okRels) {
      if (!state.solved) {
        state.solved = true;
        state.phase = 'solved';
        playTone('ok');
        spawnEffect('wolf');
      }
    } else {
      state.solved = false;
      state.phase = 'puzzle';
    }
  }

  function runDemo() {
    clearDemo();
    if (state.step === 1) {
      setWolves(1, false);
      demoTimer = setTimeout(() => {
        setWolves(9, false);
      }, 900);
    } else if (state.step === 2) {
      setDeerOnly(15, false);
      demoTimer = setTimeout(() => {
        setDeerOnly(55, false);
        demoTimer = setTimeout(() => {
          setWolves(8, false);
        }, 1200);
      }, 1100);
    } else {
      state.chain = ['wolf', 'deer', 'sapling'];
      state.rels = ['less', 'less'];
      checkPuzzle();
      syncUI();
    }
  }

  // Event listeners
  tabs.forEach((t) => {
    t.addEventListener('click', () => setStep(Number(t.dataset.step)), { signal: ctx.signal });
  });
  prevBtn.addEventListener('click', () => setStep(state.step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(state.step + 1), { signal: ctx.signal });
  resetBtn.addEventListener('click', () => reset(), { signal: ctx.signal });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      syncMuteIcon();
    }
  }, { signal: ctx.signal });

  wolfSlider.addEventListener('input', (e) => {
    setWolves(Number(e.target.value), false);
  }, { signal: ctx.signal });

  deerSlider.addEventListener('input', (e) => {
    setDeerOnly(Number(e.target.value), false);
  }, { signal: ctx.signal });

  pickBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.pick;
      const existing = state.chain.indexOf(k);
      if (existing >= 0) {
        state.chain[existing] = null;
      } else {
        const empty = state.chain.indexOf(null);
        if (empty >= 0) state.chain[empty] = k;
        else state.chain[2] = k;
      }
      playTone('click');
      checkPuzzle();
      syncUI();
    }, { signal: ctx.signal });
  });

  slotBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      if (state.chain[idx]) {
        state.chain[idx] = null;
        playTone('click');
        checkPuzzle();
        syncUI();
      }
    }, { signal: ctx.signal });
  });

  relBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      state.rels[idx] = state.rels[idx] === 'less' ? 'more' : 'less';
      playTone('click');
      checkPuzzle();
      syncUI();
    }, { signal: ctx.signal });
  });

  root.addEventListener('keydown', (e) => {
    if (e.key === 'r' || e.key === 'R') {
      reset();
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      if (state.step === 1 || (state.step === 2 && state.showWolvesInStep2)) {
        e.preventDefault();
        setWolves(state.wolves + dir, false);
      } else if (state.step === 2 && !state.showWolvesInStep2) {
        e.preventDefault();
        setDeerOnly(state.deer + dir * 5, false);
      }
    }
  }, { signal: ctx.signal });

  // Resize handling
  function resizeCanvases() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const wrapW = sceneCanvas.parentElement.clientWidth || 350;
    const targetH = Math.max(240, Math.min(340, Math.round(wrapW * 0.46)));
    sceneCanvas.style.height = `${targetH}px`;
    sceneCanvas.width = Math.round(wrapW * dpr);
    sceneCanvas.height = Math.round(targetH * dpr);
    sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    [chart1, chart2].forEach((c, i) => {
      const cw = c.parentElement.clientWidth - 16;
      if (cw > 20) {
        c.width = Math.round(cw * dpr);
        c.height = Math.round(150 * dpr);
        (i === 0 ? c1Ctx : c2Ctx).setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    });
    drawCharts();
  }

  const ro = new ResizeObserver(() => resizeCanvases());
  ro.observe(root);

  // Drawing helpers
  function drawWolf(g, x, y, scale, alpha, phase) {
    if (alpha <= 0.02) return;
    g.save();
    g.globalAlpha = Math.max(0, Math.min(1, alpha));
    const bob = Math.sin(phase) * 1.5;
    g.translate(x, y + bob);
    g.scale(scale, scale);

    // Shadow
    g.fillStyle = 'rgba(20,40,30,0.18)';
    g.beginPath();
    g.ellipse(0, 14, 18, 4, 0, 0, Math.PI * 2);
    g.fill();

    // Tail
    g.fillStyle = '#4f5d66';
    g.beginPath();
    g.moveTo(-14, 2);
    g.quadraticCurveTo(-24, -4, -22, 6);
    g.quadraticCurveTo(-18, 10, -12, 6);
    g.fill();

    // Legs
    g.strokeStyle = '#3d484f';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(-9, 6); g.lineTo(-10, 14);
    g.moveTo(-3, 6); g.lineTo(-3, 14);
    g.moveTo(6, 6); g.lineTo(6, 14);
    g.moveTo(11, 6); g.lineTo(12, 14);
    g.stroke();

    // Body
    g.fillStyle = '#62727b';
    g.beginPath();
    g.ellipse(0, 1, 15, 8, 0, 0, Math.PI * 2);
    g.fill();

    // Head & Ears
    g.fillStyle = '#73858f';
    g.beginPath();
    g.arc(13, -6, 7.5, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.moveTo(9, -11); g.lineTo(11, -19); g.lineTo(14, -12);
    g.moveTo(14, -11); g.lineTo(17, -18); g.lineTo(19, -10);
    g.fill();

    // Snout
    g.fillStyle = '#cfd8dc';
    g.beginPath();
    g.ellipse(19, -5, 5, 3, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#1f3436';
    g.beginPath();
    g.arc(23, -5.5, 1.5, 0, Math.PI * 2);
    g.fill();
    g.arc(15, -7, 1.3, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawDeer(g, x, y, scale, alpha, phase) {
    if (alpha <= 0.02) return;
    g.save();
    g.globalAlpha = Math.max(0, Math.min(1, alpha));
    const bob = Math.sin(phase) * 1.6;
    g.translate(x, y + bob);
    g.scale(scale, scale);

    // Shadow
    g.fillStyle = 'rgba(20,40,30,0.16)';
    g.beginPath();
    g.ellipse(0, 14, 15, 3.5, 0, 0, Math.PI * 2);
    g.fill();

    // Legs
    g.strokeStyle = '#9c6234';
    g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(-7, 5); g.lineTo(-7, 14);
    g.moveTo(-2, 5); g.lineTo(-2, 14);
    g.moveTo(5, 5); g.lineTo(5, 14);
    g.moveTo(9, 5); g.lineTo(9, 14);
    g.stroke();

    // Body
    g.fillStyle = '#c88246';
    g.beginPath();
    g.ellipse(0, 1, 12, 6.5, 0, 0, Math.PI * 2);
    g.fill();

    // Spots
    g.fillStyle = '#f8e6cf';
    g.beginPath();
    g.arc(-4, -1, 1.3, 0, Math.PI * 2);
    g.arc(1, 1, 1.3, 0, Math.PI * 2);
    g.arc(4, -2, 1.2, 0, Math.PI * 2);
    g.fill();

    // Neck & Head
    g.fillStyle = '#d48d50';
    g.fillRect(8, -9, 4.5, 10);
    g.beginPath();
    g.ellipse(12, -10, 5.5, 4, 0.2, 0, Math.PI * 2);
    g.fill();

    // Antlers
    g.strokeStyle = '#6d4524';
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(10, -13); g.lineTo(8, -20);
    g.moveTo(9, -17); g.lineTo(12, -19);
    g.stroke();

    // Eye
    g.fillStyle = '#1f3436';
    g.beginPath();
    g.arc(13.5, -10.5, 1.2, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawSapling(g, x, baseY, heightCm, sway) {
    // Map 20..170 cm -> 24..115 px
    const pxH = 24 + ((heightCm - 20) / 150) * 90;
    const isBitten = heightCm < 85;
    g.save();
    g.translate(x, baseY);

    // Trunk
    g.strokeStyle = '#6d4c3d';
    g.lineWidth = Math.max(3, pxH * 0.07);
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(sway * 0.5, -pxH * 0.5, sway, -pxH);
    g.stroke();

    if (isBitten) {
      // Sparse lower leaves + jagged bitten top
      g.fillStyle = '#6ba353';
      g.beginPath();
      g.ellipse(sway * 0.6 - 7, -pxH * 0.55, 7, 4, -0.4, 0, Math.PI * 2);
      g.ellipse(sway * 0.6 + 7, -pxH * 0.45, 7, 4, 0.4, 0, Math.PI * 2);
      g.fill();

      // Bite mark notch at top
      g.fillStyle = '#f3d299';
      g.beginPath();
      g.moveTo(sway - 4, -pxH);
      g.lineTo(sway - 1, -pxH + 4);
      g.lineTo(sway + 2, -pxH - 1);
      g.lineTo(sway + 5, -pxH + 3);
      g.closePath();
      g.fill();
    } else {
      // Lush multi-tier canopy
      const r = 12 + (pxH - 40) * 0.22;
      g.fillStyle = '#3c8d40';
      g.beginPath();
      g.arc(sway, -pxH, r, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#5bb450';
      g.beginPath();
      g.arc(sway - r * 0.35, -pxH - r * 0.2, r * 0.65, 0, Math.PI * 2);
      g.arc(sway + r * 0.35, -pxH - r * 0.1, r * 0.6, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }

  function renderScene(dt) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = sceneCanvas.width / dpr;
    const h = sceneCanvas.height / dpr;
    if (!w || !h) return;

    vis.time += dt / 1000;
    if (vis.animT < 1) {
      vis.animT = Math.min(1, vis.animT + dt / 1500);
      const ease = 1 - Math.pow(1 - vis.animT, 3);
      vis.wolves = vis.fromWolves + (vis.toWolves - vis.fromWolves) * ease;
      vis.deer = vis.fromDeer + (vis.toDeer - vis.fromDeer) * ease;
      vis.sapling = vis.fromSapling + (vis.toSapling - vis.fromSapling) * ease;
    }

    const targetCloud = state.step === 1 ? 1 : 0;
    vis.cloudAlpha += (targetCloud - vis.cloudAlpha) * Math.min(1, dt / 300);

    // Sky gradient
    const sky = sCtx.createLinearGradient(0, 0, 0, h * 0.65);
    sky.addColorStop(0, '#bfe6f7');
    sky.addColorStop(1, '#eaf7f2');
    sCtx.fillStyle = sky;
    sCtx.fillRect(0, 0, w, h);

    // Sun
    sCtx.fillStyle = '#ffe28a';
    sCtx.beginPath();
    sCtx.arc(w * 0.86, h * 0.16, 18, 0, Math.PI * 2);
    sCtx.fill();

    // Ambient clouds
    sCtx.fillStyle = 'rgba(255,255,255,0.8)';
    const cShift = (vis.time * 8) % (w + 120);
    [0, 1].forEach((idx) => {
      const cx = ((cShift + idx * w * 0.5) % (w + 100)) - 50;
      const cy = h * (0.14 + idx * 0.08);
      sCtx.beginPath();
      sCtx.arc(cx, cy, 14, 0, Math.PI * 2);
      sCtx.arc(cx + 14, cy - 3, 17, 0, Math.PI * 2);
      sCtx.arc(cx + 28, cy, 13, 0, Math.PI * 2);
      sCtx.fill();
    });

    // Distant hills
    sCtx.fillStyle = '#9ecbb5';
    sCtx.beginPath();
    sCtx.moveTo(0, h * 0.56);
    sCtx.quadraticCurveTo(w * 0.28, h * 0.34, w * 0.58, h * 0.54);
    sCtx.quadraticCurveTo(w * 0.82, h * 0.38, w, h * 0.52);
    sCtx.lineTo(w, h);
    sCtx.lineTo(0, h);
    sCtx.fill();

    // Valley meadow
    const meadow = sCtx.createLinearGradient(0, h * 0.5, 0, h);
    meadow.addColorStop(0, '#b7df9c');
    meadow.addColorStop(1, '#84be6b');
    sCtx.fillStyle = meadow;
    sCtx.beginPath();
    sCtx.moveTo(0, h * 0.54);
    sCtx.quadraticCurveTo(w * 0.5, h * 0.48, w, h * 0.55);
    sCtx.lineTo(w, h);
    sCtx.lineTo(0, h);
    sCtx.fill();

    // Zone labels
    sCtx.font = 'bold 14px system-ui, sans-serif';
    sCtx.textAlign = 'center';
    sCtx.fillStyle = '#1f3436';

    const showWolves = !(state.step === 2 && !state.showWolvesInStep2);
    if (showWolves) {
      sCtx.fillText('狼群區', w * 0.18, h * 0.94);
    }
    sCtx.fillText('鹿群區', w * 0.48, h * 0.94);
    sCtx.fillText('樹苗區', w * 0.80, h * 0.94);

    // Draw Wolves (up to 10 slots on left)
    if (showWolves) {
      const wolfSlots = [
        [0.10, 0.64], [0.22, 0.63], [0.14, 0.72], [0.25, 0.71], [0.09, 0.80],
        [0.20, 0.80], [0.28, 0.78], [0.13, 0.86], [0.24, 0.86], [0.17, 0.67]
      ];
      wolfSlots.forEach(([rx, ry], i) => {
        const alpha = Math.max(0, Math.min(1, vis.wolves - i));
        drawWolf(sCtx, w * rx, h * ry, w < 440 ? 0.78 : 0.92, alpha, vis.time * 3 + i);
      });
    }

    // Draw Deer (10..60 mapped to 12 visual deer slots in middle)
    const deerCountNorm = ((vis.deer - 10) / 50) * 11 + 1;
    const deerSlots = [
      [0.40, 0.63], [0.51, 0.62], [0.45, 0.69], [0.56, 0.68],
      [0.39, 0.75], [0.49, 0.75], [0.58, 0.74], [0.43, 0.82],
      [0.53, 0.82], [0.38, 0.86], [0.48, 0.87], [0.57, 0.86]
    ];
    deerSlots.forEach(([rx, ry], i) => {
      const alpha = Math.max(0, Math.min(1, deerCountNorm - i));
      drawDeer(sCtx, w * rx, h * ry, w < 440 ? 0.76 : 0.9, alpha, vis.time * 3.4 + i);
    });

    // Grey Mystery Cloud over Deer zone in Step 1
    if (vis.cloudAlpha > 0.02) {
      sCtx.save();
      sCtx.globalAlpha = vis.cloudAlpha;
      const cx = w * 0.48;
      const cy = h * 0.73;
      const rw = w * 0.16;
      const rh = h * 0.16;
      sCtx.fillStyle = '#9aa8ad';
      sCtx.beginPath();
      sCtx.ellipse(cx, cy, rw, rh, 0, 0, Math.PI * 2);
      sCtx.ellipse(cx - rw * 0.55, cy + 4, rw * 0.55, rh * 0.75, 0, 0, Math.PI * 2);
      sCtx.ellipse(cx + rw * 0.55, cy + 4, rw * 0.55, rh * 0.75, 0, 0, Math.PI * 2);
      sCtx.fill();
      sCtx.fillStyle = '#ffffff';
      sCtx.font = 'bold 28px system-ui, sans-serif';
      sCtx.fillText('？', cx, cy + 9);
      sCtx.restore();
    }

    // Draw row of 5 Saplings on right
    const sapXs = [0.69, 0.75, 0.81, 0.87, 0.93];
    sapXs.forEach((rx, i) => {
      const sway = reducedMotion ? 0 : Math.sin(vis.time * 2 + i) * 2.5;
      const localH = Math.max(20, Math.min(170, vis.sapling + (i - 2) * 4));
      drawSapling(sCtx, w * rx, h * 0.84, localH, sway);
    });

    // Particles & Onomatopoeia
    for (let i = vis.particles.length - 1; i >= 0; i--) {
      const p = vis.particles[i];
      p.x += p.vx * (dt / 1000);
      p.y += p.vy * (dt / 1000);
      p.life -= dt / 800;
      if (p.life <= 0) {
        vis.particles.splice(i, 1);
        continue;
      }
      sCtx.save();
      sCtx.globalAlpha = p.life;
      sCtx.fillStyle = p.color;
      sCtx.beginPath();
      sCtx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      sCtx.fill();
      sCtx.restore();
    }
    for (let i = vis.pops.length - 1; i >= 0; i--) {
      const pop = vis.pops[i];
      pop.y -= 14 * (dt / 1000);
      pop.life -= dt / 950;
      if (pop.life <= 0) {
        vis.pops.splice(i, 1);
        continue;
      }
      sCtx.save();
      sCtx.globalAlpha = pop.life;
      sCtx.font = 'bold 16px system-ui, sans-serif';
      sCtx.fillStyle = '#1f3436';
      sCtx.fillText(pop.text, pop.x, pop.y);
      sCtx.restore();
    }
  }

  function drawScatter(g, canvas, pts, xKey, xMin, xMax, xLabel, yKey, yMin, yMax, yLabel, curX, curY) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    if (!w || !h) return;
    g.clearRect(0, 0, w, h);

    const padL = 38;
    const padR = 14;
    const padT = 14;
    const padB = 26;
    const pw = w - padL - padR;
    const ph = h - padT - padB;

    // Axes
    g.strokeStyle = '#9bb3b6';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(padL, padT);
    g.lineTo(padL, padT + ph);
    g.lineTo(padL + pw, padT + ph);
    g.stroke();

    // Axis Labels
    g.fillStyle = '#5e7376';
    g.font = '12px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText(xLabel, padL + pw / 2, h - 6);
    g.textAlign = 'right';
    g.fillText(String(yMax), padL - 4, padT + 8);
    g.fillText(String(yMin), padL - 4, padT + ph);

    const toPx = (xv, yv) => [
      padL + ((xv - xMin) / (xMax - xMin)) * pw,
      padT + ph - ((yv - yMin) / (yMax - yMin)) * ph
    ];

    if (pts.length > 1) {
      g.strokeStyle = '#6aa8af';
      g.lineWidth = 2;
      g.beginPath();
      pts.forEach((p, idx) => {
        const [px, py] = toPx(p[xKey], p[yKey]);
        if (idx === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      });
      g.stroke();
    }

    pts.forEach((p) => {
      const [px, py] = toPx(p[xKey], p[yKey]);
      g.fillStyle = '#1f555c';
      g.beginPath();
      g.arc(px, py, 4, 0, Math.PI * 2);
      g.fill();
    });

    // Current highlighted dot
    const [cx, cy] = toPx(curX, curY);
    g.fillStyle = '#f2a28a';
    g.strokeStyle = '#1f3436';
    g.lineWidth = 1.5;
    g.beginPath();
    g.arc(cx, cy, 6, 0, Math.PI * 2);
    g.fill();
    g.stroke();
  }

  function drawCharts() {
    if (state.step === 1) {
      drawScatter(c1Ctx, chart1, ptsStep1, 'w', 0, 10, '狼（隻）', 'h', 0, 180, '高度', state.wolves, state.sapling);
    } else if (state.step === 2) {
      drawScatter(c1Ctx, chart1, ptsWolfDeer, 'w', 0, 10, '狼（隻）', 'd', 0, 65, '鹿', state.wolves, state.deer);
      drawScatter(c2Ctx, chart2, ptsDeerSap, 'd', 10, 60, '鹿（隻）', 'h', 0, 180, '高度', state.deer, state.sapling);
    }
  }

  function reset() {
    clearDemo();
    state.step = 1;
    state.phase = 'explore';
    state.wolves = 2;
    state.deer = 50;
    state.sapling = 50;
    state.showWolvesInStep2 = false;
    state.chain = [null, null, null];
    state.rels = [null, null];
    state.solved = false;
    ptsStep1 = [{ w: 2, h: 50 }];
    ptsWolfDeer = [];
    ptsDeerSap = [{ d: 50, h: 50 }];
    startTransition(2, 50, 50, true);
    syncUI();
  }

  function destroy() {
    clearDemo();
    ro.disconnect();
  }

  // Test hook
  (window.__labs ||= {})['L3_wolves'] = {
    setStep(n) {
      setStep(n);
    },
    setParam(key, value) {
      if (key === 'wolves') setWolves(Number(value), false);
      else if (key === 'deer') setDeerOnly(Number(value), false);
      else if (key === 'showWolvesInStep2') {
        if (value) setWolves(state.wolves, false);
        else setDeerOnly(state.deer, false);
      } else if (key === 'chain' && Array.isArray(value)) {
        state.chain = value.slice(0, 3);
        checkPuzzle();
        syncUI();
      } else if (key === 'rels' && Array.isArray(value)) {
        state.rels = value.slice(0, 2);
        checkPuzzle();
        syncUI();
      }
    },
    run() {
      runDemo();
    },
    state() {
      return {
        step: state.step,
        phase: state.phase,
        wolves: state.wolves,
        deer: state.deer,
        sapling: state.sapling,
        chain: [...state.chain],
        solved: state.solved
      };
    }
  };

  // Init
  syncMuteIcon();
  resizeCanvases();
  if (ctx.shot === 'poster') {
    setStep(2);
    setWolves(7, true);
  } else {
    reset();
  }

  ctx.onTick((dt) => {
    renderScene(dt);
  });

  return { reset, destroy };
}
