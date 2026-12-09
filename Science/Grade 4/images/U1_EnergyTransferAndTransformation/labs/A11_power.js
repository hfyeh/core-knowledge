export const css = ".lab{--bg:#ffffff;--surface:#f4f8f8;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--brand:#1f555c;--brand-soft:#e6f5f7;--accent:#f2a28a;--e-motion:#2f7fc1;--e-light:#e3a600;--e-elec:#1f9e6e;--e-store:#c2407a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:800px;overflow-x:hidden;user-select:none;-webkit-user-select:none}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:6px;margin-bottom:10px}.lab-steps{display:flex;flex:1;gap:6px;min-width:0}.step-btn{flex:1 1 0;min-width:0;min-height:44px;padding:6px 8px;border:1px solid var(--border);border-radius:10px;background:var(--bg);color:var(--muted);font:inherit;font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:3px;white-space:nowrap;transition:background .15s,border-color .15s,color .15s}.step-btn .s-long{display:inline}.step-btn .s-short{display:none}.step-btn:hover{border-color:var(--brand);color:var(--brand)}.step-btn.active{background:var(--brand);border-color:var(--brand);color:#ffffff}.mute-btn{flex:0 0 44px;width:44px;min-height:44px;border:1px solid var(--border);border-radius:10px;background:var(--bg);color:var(--ink);font-size:18px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}.mute-btn:hover{border-color:var(--brand)}.scene-wrap{position:relative;width:100%;border-radius:12px;overflow:hidden;border:1.5px solid var(--border);background:#dff2fa;margin-bottom:10px}.scene{display:block;width:100%;touch-action:none;outline:none;cursor:grab}.scene:active{cursor:grabbing}.scene:focus-visible{box-shadow:inset 0 0 0 3px var(--brand)}.lab-panel{display:grid;grid-template-columns:1.15fr 1fr;gap:10px;align-items:start}.lab.is-narrow .lab-panel{grid-template-columns:1fr}.lab.is-narrow .lab-top{gap:4px}.lab.is-narrow .lab-steps{gap:4px}.lab.is-narrow .step-btn{padding:6px 4px;font-size:14px}.lab.is-narrow .step-btn .s-long{display:none}.lab.is-narrow .step-btn .s-short{display:inline}.card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:12px}.prompt-q{margin:0 0 10px;font-size:16px;font-weight:700;line-height:1.45;color:var(--ink)}.guess-row{display:flex;flex-wrap:wrap;gap:8px}.opt-btn{flex:1 1 100px;min-height:46px;padding:8px 10px;border:1.5px solid var(--border);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit;font-size:15px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:transform .1s,border-color .15s,background .15s}.opt-btn:hover{border-color:var(--brand)}.opt-btn.sel{background:var(--brand-soft);border:2px solid var(--brand)}.opt-btn:active{transform:scale(.98)}.result-badge{display:inline-block;padding:3px 10px;border-radius:99px;font-size:14px;font-weight:700;margin-bottom:6px;background:var(--brand-soft);color:var(--brand)}.result-badge.ok{background:#dff5eb;color:#146c4b}.result-obs{margin:0 0 8px;font-size:15px;font-weight:700;line-height:1.5}.result-quote{margin:0;padding:8px 10px;border-left:4px solid var(--brand);background:var(--bg);border-radius:0 8px 8px 0;font-size:14px;line-height:1.5;color:var(--muted)}.hint-text{margin:0;font-size:15px;line-height:1.5;color:var(--ink)}.ctrl-box{display:flex;flex-direction:column;gap:8px}.act-row,.util-row{display:flex;flex-wrap:wrap;gap:8px}.act-row:empty,.util-row:empty,.act-row[hidden],.util-row[hidden]{display:none}.act-btn,.util-btn{flex:1 1 auto;min-height:44px;padding:8px 12px;border-radius:10px;font:inherit;font-size:15px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px}.act-btn{border:1.5px solid var(--brand);background:var(--brand-soft);color:var(--brand)}.act-btn:hover{background:#d3ecef}.act-btn.on,.act-btn.on:hover{background:var(--brand);border-color:var(--brand);color:#ffffff}.util-btn{border:1px solid var(--border);background:var(--bg);color:var(--ink)}.util-btn:hover{border-color:var(--brand)}.act-btn:disabled,.util-btn:disabled{opacity:.45;cursor:not-allowed}.nav-row{display:flex;gap:8px}.nav-row .util-btn{flex:1 1 0;min-width:0}.util-btn.nav-prev{background:var(--bg);color:var(--brand);border:1px solid var(--border)}.util-btn.nav-next{background:var(--brand);color:#ffffff;border:1px solid var(--brand)}.util-btn.nav-next:hover{background:#17454b}.legend-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:14px;color:var(--muted)}.e-chip{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:99px;background:var(--bg);border:1px solid var(--border);font-weight:700;color:var(--ink)}.e-dot{width:10px;height:10px;border-radius:50%;display:inline-block}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"lab-steps\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"step-btn\" data-step=\"1\" role=\"tab\"><span class=\"s-long\">① 風力渦輪機</span><span class=\"s-short\">① 風力</span></button><button type=\"button\" class=\"step-btn\" data-step=\"2\" role=\"tab\"><span class=\"s-long\">② 水力發電水壩</span><span class=\"s-short\">② 水壩</span></button><button type=\"button\" class=\"step-btn\" data-step=\"3\" role=\"tab\"><span class=\"s-long\">③ 太陽能板</span><span class=\"s-short\">③ 太陽</span></button><button type=\"button\" class=\"step-btn\" data-step=\"4\" role=\"tab\"><span class=\"s-long\">④ 晚上用電池</span><span class=\"s-short\">④ 電池</span></button></div><button type=\"button\" class=\"mute-btn\" data-mute aria-label=\"開關聲音\">🔊</button></div><div class=\"scene-wrap\"><canvas class=\"scene\" tabindex=\"0\" aria-label=\"把運動和陽光變成電互動小鎮場景\"></canvas></div><div class=\"lab-panel\"><div class=\"card\" data-story></div><div class=\"card ctrl-box\"><div class=\"legend-bar\" data-legend></div><div class=\"act-row\" data-actions></div><div class=\"util-row\" data-utils><button type=\"button\" class=\"util-btn\" data-retry>↺ 再試一次</button></div><div class=\"nav-row\"><button type=\"button\" class=\"util-btn nav-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"util-btn nav-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const lab = root.querySelector('.lab');
  const wrap = root.querySelector('.scene-wrap');
  const canvas = root.querySelector('.scene');
  const g = canvas.getContext('2d');
  const storyEl = root.querySelector('[data-story]');
  const actionsEl = root.querySelector('[data-actions]');
  const legendEl = root.querySelector('[data-legend]');
  const stepBtns = [...root.querySelectorAll('.step-btn')];
  const muteBtn = root.querySelector('[data-mute]');
  const utilsEl = root.querySelector('[data-utils]');
  const retryBtn = root.querySelector('[data-retry]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const C = {
    motion: '#2f7fc1',
    light: '#e3a600',
    elec: '#1f9e6e',
    store: '#c2407a'
  };

  const STEPS = {
    1: {
      q: '風吹得愈大，亮的房子會？',
      opts: [
        { id: 'less', icon: '🔉', label: '比較少', ok: false },
        { id: 'more', icon: '💡', label: '比較多', ok: true },
        { id: 'same', icon: '➖', label: '一樣', ok: false }
      ],
      hint: '拖動左邊的「風」靠近渦輪機，或按『沒有風』『微風』『強風』試試看！',
      obs: '風吹得愈大，葉片轉得愈快，發電機做出的電能愈多！',
      quote: '課本說：「發電機中的旋轉運動被轉換為電能。」',
      wrong: '再看看小鎮，風愈大，亮的房子愈多喔！',
      legend: [['motion', '運動'], ['elec', '電']]
    },
    2: {
      q: '打開水壩的閘門，會發生什麼事？',
      opts: [
        { id: 'lit', icon: '🏠', label: '房子亮起來', ok: true },
        { id: 'big', icon: '🌊', label: '水庫變大', ok: false },
        { id: 'none', icon: '😶', label: '什麼都沒有', ok: false }
      ],
      hint: '往上拖動水壩上的閘門把手，或按『打開閘門』！',
      obs: '流動的水帶動渦輪機旋轉，發電機把運動變成了電能！',
      quote: '課本說：「水力發電利用流動的水來帶動大型旋轉渦輪機。」',
      wrong: '看清楚喔，水流推動渦輪機，房子亮起來了！',
      legend: [['motion', '運動'], ['elec', '電']]
    },
    3: {
      q: '太陽下山以後，太陽能板還會發電嗎？',
      opts: [
        { id: 'yes', icon: '☀️', label: '會', ok: false },
        { id: 'no', icon: '🌙', label: '不會', ok: true }
      ],
      hint: '拖動天空的太陽，或按『早晨』到『晚上』的按鈕，看看房子的燈！',
      obs: '太陽能板把光變成電能，可是晚上沒有陽光，就沒有電了。',
      quote: '課本說：「太陽能板在白天將陽光轉換為電能。」',
      wrong: '太陽下山後沒有光，房子就不亮了喔！',
      legend: [['light', '光'], ['elec', '電']]
    },
    4: {
      q: '怎麼讓房子晚上也有電？',
      opts: [
        { id: 'store', icon: '🔋', label: '把白天多的電存起來', ok: true },
        { id: 'bigger', icon: '🟦', label: '把太陽能板變大', ok: false },
        { id: 'cant', icon: '🙅', label: '沒辦法', ok: false }
      ],
      hint: '按「讓一天過去」，觀察電池和房子從白天到晚上的變化！',
      obs: '白天多出來的電存在電池裡，晚上沒有太陽時還能用！',
      quote: '課本說：「其中一部分電能可以儲存在電池中，以便在晚上沒有太陽時……提供電力。」',
      wrong: '看看房子旁邊的電池，白天把電存起來，晚上就有電！',
      legend: [['light', '光'], ['elec', '電'], ['store', '儲存']]
    }
  };

  const ROOFS = ['#d95f4b', '#e69b3a', '#5b9a6f', '#5a86b8', '#c76b8e', '#7c6fb5'];
  const STARS = Array.from({ length: 34 }, (_, i) => ({
    rx: ((i * 73 + 19) % 97) / 100,
    ry: ((i * 41 + 7) % 44) / 100,
    r: (i % 3 === 0 ? 1.8 : 1.1),
    p: i * 1.3
  }));

  const reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const S = {
    step: 1,
    phase: 'guess',
    guess: null,
    wind: 0,
    gate: 0,
    sunPos: 0.375,
    battery: 0.25,
    housesLit: 0,
    dayPlaying: false,
    time: 0,
    bladeA: 0,
    waterA: 0,
    houseGlow: [0, 0, 0, 0, 0, 0],
    prevLit: 0,
    drag: null,
    demo: null,
    marks: { 1: [], 2: [], 3: [], 4: [] },
    splashes: [],
    w: 640,
    h: 336,
    narrow: false
  };

  let activeNodes = [];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const sunSin = p => (p > 0 && p < 0.75) ? Math.sin((p / 0.75) * Math.PI) : 0;

  function computeHouses() {
    if (S.step === 1) {
      const p = Math.pow(clamp(S.wind, 0, 1), 3);
      return Math.min(5, Math.round(5 * p));
    }
    if (S.step === 2) {
      return Math.min(6, Math.round(6 * clamp(S.gate, 0, 1)));
    }
    if (S.step === 3) {
      return Math.min(5, Math.round(5 * sunSin(S.sunPos)));
    }
    const sinA = sunSin(S.sunPos);
    const solarLit = Math.min(5, Math.round(5 * sinA));
    if (sinA > 0.08) {
      if (solarLit >= 4) return solarLit;
      return S.battery > 0.02 ? 4 : solarLit;
    }
    return S.battery > 0.02 ? 4 : 0;
  }

  function hexRgb(h) {
    const n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mixCol(c1, c2, t) {
    const a = hexRgb(c1), b = hexRgb(c2), k = clamp(t, 0, 1);
    return `rgb(${Math.round(lerp(a[0], b[0], k))},${Math.round(lerp(a[1], b[1], k))},${Math.round(lerp(a[2], b[2], k))})`;
  }

  function playTone(freq, dur, vol = 0.08, type = 'sine') {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    try {
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain).connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
      activeNodes.push(osc);
      osc.onended = () => { activeNodes = activeNodes.filter(x => x !== osc); };
    } catch {}
  }

  function playNoise(dur, vol, freq) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    try {
      const len = Math.max(1, Math.floor(ac.sampleRate * dur));
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = ac.createBufferSource();
      src.buffer = buf;
      const flt = ac.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.value = freq;
      const gain = ac.createGain();
      const now = ac.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(flt).connect(gain).connect(ac.destination);
      src.start(now);
      src.stop(now + dur + 0.02);
      activeNodes.push(src);
      src.onended = () => { activeNodes = activeNodes.filter(x => x !== src); };
    } catch {}
  }

  function chimeLit(n) {
    const notes = [330, 392, 440, 523.25, 587.33, 659.25];
    if (n > 0) playTone(notes[clamp(n - 1, 0, 5)], 0.22, 0.07, 'triangle');
  }

  function addMark(step, label, count) {
    const arr = S.marks[step];
    const ex = arr.find(m => m.label === label);
    if (ex) { ex.count = count; return; }
    arr.push({ label, count });
    if (arr.length > 4) arr.shift();
  }

  function syncMuteUI() {
    const on = !!(ctx.audio && ctx.audio.enabled);
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-pressed', String(!on));
  }

  function renderUI() {
    stepBtns.forEach(b => {
      const active = Number(b.dataset.step) === S.step;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    prevBtn.disabled = S.step <= 1;
    nextBtn.disabled = S.step >= 4;
    const cfg = STEPS[S.step];

    if (S.phase === 'guess') {
      storyEl.innerHTML = `<p class="prompt-q">先猜猜看：${cfg.q}</p><div class="guess-row">${
        cfg.opts.map(o => `<button type="button" class="opt-btn" data-opt="${o.id}"><span>${o.icon}</span><span>${o.label}</span></button>`).join('')
      }</div>`;
      storyEl.querySelectorAll('[data-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          S.guess = btn.dataset.opt;
          S.phase = 'act';
          playTone(440, 0.12, 0.06);
          renderUI();
        }, { signal: ctx.signal });
      });
    } else if (S.phase === 'act') {
      storyEl.innerHTML = `<div class="result-badge">動手試試看</div><p class="hint-text">${cfg.hint}</p>`;
    } else {
      const picked = cfg.opts.find(o => o.id === S.guess);
      const ok = picked ? picked.ok : true;
      const badge = picked ? (ok ? '你猜對了！' : '看看發現了什麼！') : '觀察結果';
      const extra = picked && !ok ? `<p class="result-obs">${cfg.wrong}</p>` : '';
      storyEl.innerHTML = `<div class="result-badge${ok ? ' ok' : ''}">${badge}</div>${extra}<p class="result-obs">${cfg.obs}</p><p class="result-quote">${cfg.quote}</p>`;
    }

    const dis = '';
    const guessing = S.phase === 'guess';
    utilsEl.hidden = guessing;
    actionsEl.hidden = guessing;
    if (guessing) {
      actionsEl.innerHTML = '';
    } else if (S.step === 1) {
      const w = S.wind;
      actionsEl.innerHTML = `
        <button type="button" class="act-btn${w < 0.1 ? ' on' : ''}" data-wind="0"${dis}>沒有風</button>
        <button type="button" class="act-btn${w >= 0.1 && w < 0.85 ? ' on' : ''}" data-wind="0.705"${dis}>微風</button>
        <button type="button" class="act-btn${w >= 0.85 ? ' on' : ''}" data-wind="1"${dis}>強風</button>`;
      actionsEl.querySelectorAll('[data-wind]').forEach(b => {
        b.addEventListener('click', () => applyWind(Number(b.dataset.wind), true), { signal: ctx.signal });
      });
    } else if (S.step === 2) {
      const g0 = S.gate;
      actionsEl.innerHTML = `
        <button type="button" class="act-btn${g0 < 0.2 ? ' on' : ''}" data-gate="0"${dis}>關上閘門</button>
        <button type="button" class="act-btn${g0 >= 0.2 && g0 < 0.8 ? ' on' : ''}" data-gate="0.5"${dis}>打開閘門</button>
        <button type="button" class="act-btn${g0 >= 0.8 ? ' on' : ''}" data-gate="1"${dis}>開大一點</button>`;
      actionsEl.querySelectorAll('[data-gate]').forEach(b => {
        b.addEventListener('click', () => applyGate(Number(b.dataset.gate), true), { signal: ctx.signal });
      });
    } else if (S.step === 3) {
      const p = S.sunPos;
      actionsEl.innerHTML = `
        <button type="button" class="act-btn${p < 0.24 ? ' on' : ''}" data-sun="0.12"${dis}>早晨</button>
        <button type="button" class="act-btn${p >= 0.24 && p < 0.52 ? ' on' : ''}" data-sun="0.375"${dis}>中午</button>
        <button type="button" class="act-btn${p >= 0.52 && p < 0.74 ? ' on' : ''}" data-sun="0.64"${dis}>傍晚</button>
        <button type="button" class="act-btn${p >= 0.74 ? ' on' : ''}" data-sun="0.88"${dis}>晚上</button>`;
      actionsEl.querySelectorAll('[data-sun]').forEach(b => {
        b.addEventListener('click', () => applySun(Number(b.dataset.sun), true), { signal: ctx.signal });
      });
    } else {
      const label = S.dayPlaying ? '⏸ 暫停' : '🌅 讓一天過去';
      actionsEl.innerHTML = `<button type="button" class="act-btn${S.dayPlaying ? ' on' : ''}" data-day${dis}>${label}</button>`;
      const db = actionsEl.querySelector('[data-day]');
      if (db) db.addEventListener('click', toggleDay, { signal: ctx.signal });
    }

    legendEl.innerHTML = cfg.legend.map(([k, txt]) =>
      `<span class="e-chip"><span class="e-dot" style="background:${C[k]}"></span>${txt}</span>`
    ).join('');
  }

  function updateLit(fromUser) {
    S.housesLit = computeHouses();
    if (fromUser && S.housesLit > S.prevLit) chimeLit(S.housesLit);
    S.prevLit = S.housesLit;
  }

  function applyWind(val, fromUser) {
    S.demo = null;
    if (S.phase === 'guess') S.phase = 'act';
    S.wind = clamp(val, 0, 1);
    updateLit(fromUser);
    if (fromUser && S.wind > 0.1) playNoise(0.28, 0.03 + 0.05 * S.wind, 400 + 500 * S.wind);
    const lbl = S.wind < 0.1 ? '沒有風' : (S.wind < 0.85 ? '微風' : '強風');
    addMark(1, lbl, S.housesLit);
    if (S.wind >= 0.85 || S.marks[1].length >= 2) S.phase = 'result';
    renderUI();
  }

  function applyGate(val, fromUser) {
    S.demo = null;
    if (S.phase === 'guess') S.phase = 'act';
    S.gate = clamp(val, 0, 1);
    updateLit(fromUser);
    if (fromUser && S.gate > 0.1) playNoise(0.32, 0.04 + 0.05 * S.gate, 700 + 500 * S.gate);
    const lbl = S.gate < 0.2 ? '關閉' : (S.gate < 0.8 ? '開一點' : '開大');
    addMark(2, lbl, S.housesLit);
    if (S.gate >= 0.4) S.phase = 'result';
    renderUI();
  }

  function applySun(val, fromUser) {
    S.demo = null;
    if (S.phase === 'guess') S.phase = 'act';
    S.sunPos = clamp(val, 0, 1);
    updateLit(fromUser);
    const lbl = S.sunPos < 0.24 ? '早晨' : (S.sunPos < 0.52 ? '中午' : (S.sunPos < 0.75 ? '傍晚' : '晚上'));
    addMark(3, lbl, S.housesLit);
    if (S.sunPos >= 0.75) S.phase = 'result';
    renderUI();
  }

  function toggleDay() {
    S.demo = null;
    if (S.phase === 'guess') S.phase = 'act';
    if (S.dayPlaying) {
      S.dayPlaying = false;
    } else {
      if (S.sunPos >= 0.9) {
        S.sunPos = 0.375;
        S.battery = 0.2;
      }
      S.dayPlaying = true;
      playTone(523.25, 0.18, 0.06);
    }
    updateLit(false);
    renderUI();
  }

  function setStep(n, keepGuess) {
    const sn = clamp(Math.round(n), 1, 4);
    S.step = sn;
    S.demo = null;
    S.dayPlaying = false;
    if (!keepGuess) {
      S.phase = 'guess';
      S.guess = null;
    }
    if (sn === 1) { S.wind = 0; }
    if (sn === 2) { S.gate = 0; }
    if (sn === 3) { S.sunPos = 0.375; }
    if (sn === 4) { S.sunPos = 0.375; S.battery = 0.2; }
    S.housesLit = computeHouses();
    S.prevLit = S.housesLit;
    for (let i = 0; i < 6; i++) S.houseGlow[i] = i < S.housesLit ? 1 : 0;
    renderUI();
    draw();
  }

  function runDemo() {
    if (S.phase === 'guess') S.phase = 'act';
    S.dayPlaying = false;
    if (S.step === 1) {
      S.wind = 0;
      S.demo = { step: 1, t: 0 };
    } else if (S.step === 2) {
      S.gate = 0;
      S.demo = { step: 2, t: 0 };
    } else if (S.step === 3) {
      S.sunPos = 0.12;
      S.demo = { step: 3, t: 0 };
    } else {
      S.sunPos = 0.375;
      S.battery = 0.2;
      S.dayPlaying = true;
      S.demo = null;
    }
    updateLit(false);
    renderUI();
  }

  function retryStep() {
    S.demo = null;
    S.dayPlaying = false;
    S.phase = 'act';
    if (S.step === 1) S.wind = 0;
    if (S.step === 2) S.gate = 0;
    if (S.step === 3) S.sunPos = 0.375;
    if (S.step === 4) { S.sunPos = 0.375; S.battery = 0.2; }
    updateLit(false);
    renderUI();
  }

  function getLayout() {
    const w = S.w, h = S.h, nar = S.narrow;
    // Narrow: top ~54% is power generation zone, bottom ~46% is 2x3 houses with river below
    const groundY = nar ? h * 0.54 : h * 0.73;
    const houses = [];
    if (!nar) {
      const startX = w * 0.47, span = w * 0.49;
      const hw = Math.min(48, span / 6 - 8);
      const hh = hw * 0.76;
      const baseY = groundY + 12;
      for (let i = 0; i < 6; i++) {
        const x = startX + (i + 0.5) * (span / 6);
        houses.push({ x, y: baseY - hh, w: hw, h: hh, roof: ROOFS[i] });
      }
    } else {
      const hw = Math.min(54, w * 0.175);
      const hh = hw * 0.68;
      const ys = [h * 0.64, h * 0.81];
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 3; c++) {
          const idx = r * 3 + c;
          const x = w * (0.20 + c * 0.29);
          houses.push({ x, y: ys[r] - hh * 0.5, w: hw, h: hh, roof: ROOFS[idx] });
        }
      }
    }
    const windTrack = nar
      ? { x0: w * 0.08, x1: w * 0.24, y: h * 0.23 }
      : { x0: w * 0.04, x1: w * 0.125, y: h * 0.36 };
    const damRect = nar
      ? { x: w * 0.12, y: h * 0.25, w: w * 0.48, h: h * 0.21 }
      : { x: w * 0.09, y: h * 0.36, w: w * 0.26, h: h * 0.39 };
    const sunArc = nar
      ? { cx: w * 0.50, cy: h * 0.36, rx: w * 0.38, ry: h * 0.22 }
      : { cx: w * 0.48, cy: h * 0.60, rx: w * 0.39, ry: h * 0.47 };
    const batRect = nar
      ? { x: w * 0.76, y: h * 0.25, w: 50, h: 66 }
      : { x: w * 0.355, y: groundY - 76, w: 56, h: 84 };
    return { w, h, nar, groundY, houses, windTrack, damRect, sunArc, batRect };
  }

  function sunCoords(L, p) {
    const ang = Math.PI * (1 - clamp(p, 0, 1) / 0.75);
    if (p <= 0.75) {
      return {
        x: L.sunArc.cx + Math.cos(ang) * L.sunArc.rx,
        y: L.sunArc.cy - Math.sin(ang) * L.sunArc.ry,
        isNight: false
      };
    }
    const nt = (p - 0.75) / 0.25;
    return {
      x: lerp(L.sunArc.cx + L.sunArc.rx, L.sunArc.cx + L.sunArc.rx * 0.68, nt),
      y: lerp(L.sunArc.cy - 6, L.sunArc.cy - L.sunArc.ry * 0.55, nt),
      isNight: true
    };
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

  function skyPalette() {
    if (S.step <= 2) return { top: '#6fc3f0', bot: '#dff5ff', night: 0, warm: 0 };
    const p = S.sunPos;
    if (p < 0.2) {
      const t = p / 0.2;
      return { top: mixCol('#6677b8', '#62b8ec', t), bot: mixCol('#f8a86b', '#fde2b8', t), night: (1 - t) * 0.2, warm: 1 - t };
    }
    if (p < 0.52) {
      return { top: '#5eb8ec', bot: '#d9f3ff', night: 0, warm: 0 };
    }
    if (p < 0.75) {
      const t = (p - 0.52) / 0.23;
      return { top: mixCol('#5eb8ec', '#4a3d7a', t), bot: mixCol('#d9f3ff', '#f28b5a', t), night: t * 0.45, warm: t };
    }
    const t = clamp((p - 0.75) / 0.14, 0, 1);
    return { top: mixCol('#4a3d7a', '#101f42', t), bot: mixCol('#f28b5a', '#243c6e', t), night: lerp(0.45, 1, t), warm: (1 - t) * 0.5 };
  }

  function drawCloud(x, y, s, alpha) {
    g.save();
    g.globalAlpha = alpha;
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(x, y, 16 * s, 0, Math.PI * 2);
    g.arc(x + 15 * s, y - 5 * s, 19 * s, 0, Math.PI * 2);
    g.arc(x + 33 * s, y - 1 * s, 15 * s, 0, Math.PI * 2);
    g.arc(x + 17 * s, y + 6 * s, 16 * s, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawTree(x, y, s, bend, night) {
    g.save();
    g.translate(x, y);
    g.strokeStyle = mixCol('#7c573c', '#3c2e28', night);
    g.lineWidth = 4 * s;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(bend * 4, -9 * s, bend * 9, -18 * s);
    g.stroke();
    g.fillStyle = mixCol('#5ca668', '#244b3c', night);
    g.beginPath();
    g.arc(bend * 10, -24 * s, 12 * s, 0, Math.PI * 2);
    g.arc(bend * 10 - 7 * s, -19 * s, 9 * s, 0, Math.PI * 2);
    g.arc(bend * 10 + 7 * s, -19 * s, 9 * s, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = mixCol('#78bf7c', '#305f4a', night);
    g.beginPath();
    g.arc(bend * 10 - 2 * s, -27 * s, 6 * s, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawFlowDots(pts, color, speed, count, power) {
    if (power <= 0.02 || pts.length < 2) return;
    let total = 0;
    const segs = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const dx = pts[i + 1].x - pts[i].x, dy = pts[i + 1].y - pts[i].y;
      const len = Math.hypot(dx, dy);
      segs.push({ a: pts[i], b: pts[i + 1], len, start: total });
      total += len;
    }
    if (total < 1) return;
    const n = Math.max(2, Math.round(count * (0.45 + 0.55 * power)));
    const spd = speed * (0.55 + 0.65 * power);
    g.save();
    for (let i = 0; i < n; i++) {
      const u = ((S.time * spd + i / n) % 1 + 1) % 1;
      const dist = u * total;
      let seg = segs[segs.length - 1];
      for (const s of segs) {
        if (dist <= s.start + s.len) { seg = s; break; }
      }
      const lt = seg.len ? (dist - seg.start) / seg.len : 0;
      const x = lerp(seg.a.x, seg.b.x, lt);
      const y = lerp(seg.a.y, seg.b.y, lt);
      if (!reducedMotion) {
        g.fillStyle = color;
        g.globalAlpha = 0.32;
        g.beginPath();
        g.arc(x, y, 7.5, 0, Math.PI * 2);
        g.fill();
      }
      g.globalAlpha = 1;
      g.fillStyle = color;
      g.beginPath();
      g.arc(x, y, 4.4, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(x - 1, y - 1, 1.7, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }

  function drawGenerator(x, y, r, angle, power, label, labelDx, labelDy) {
    g.save();
    g.translate(x, y);
    rrect(-r - 4, -r - 4, (r + 4) * 2, (r + 4) * 2, 7);
    g.fillStyle = '#334d52';
    g.fill();
    g.strokeStyle = '#d7e6e8';
    g.lineWidth = 2;
    g.stroke();

    if (power > 0.05 && !reducedMotion) {
      const rad = g.createRadialGradient(0, 0, 2, 0, 0, r + 6);
      rad.addColorStop(0, 'rgba(31,158,110,0.65)');
      rad.addColorStop(1, 'rgba(31,158,110,0)');
      g.fillStyle = rad;
      g.beginPath();
      g.arc(0, 0, r + 6, 0, Math.PI * 2);
      g.fill();
    }

    g.fillStyle = '#1b2c30';
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.fill();

    g.save();
    g.rotate(angle);
    g.strokeStyle = '#e69b3a';
    g.lineWidth = 3.2;
    for (let i = 0; i < 4; i++) {
      g.rotate(Math.PI / 2);
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(r * 0.72, 0);
      g.stroke();
      g.fillStyle = i % 2 ? '#f3c15c' : '#2f7fc1';
      g.beginPath();
      g.arc(r * 0.62, 0, 3.2, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();

    g.fillStyle = power > 0.05 ? C.elec : '#a8bec2';
    g.beginPath();
    g.arc(0, 0, 4, 0, Math.PI * 2);
    g.fill();

    if (label) {
      const lx = labelDx ?? 0;
      const ly = labelDy ?? (r + 20);
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffffff';
      g.strokeStyle = 'rgba(20,40,44,0.85)';
      g.lineWidth = 3.5;
      g.strokeText(label, lx, ly);
      g.fillText(label, lx, ly);
    }
    g.restore();
  }

  function drawHouse(h, glow, night, roofSolar) {
    const { x, y, w, h: hh, roof } = h;
    const left = x - w / 2;
    g.save();

    if (glow > 0.05 && !reducedMotion) {
      const aura = g.createRadialGradient(x, y + hh * 0.55, 4, x, y + hh * 0.55, w * (0.9 + 0.4 * night));
      aura.addColorStop(0, `rgba(255, 224, 102, ${(0.28 + 0.34 * night) * glow})`);
      aura.addColorStop(1, 'rgba(255, 224, 102, 0)');
      g.fillStyle = aura;
      g.beginPath();
      g.arc(x, y + hh * 0.55, w * (0.9 + 0.4 * night), 0, Math.PI * 2);
      g.fill();
    }

    g.fillStyle = `rgba(22,42,46,${lerp(0.16, 0.35, night)})`;
    g.beginPath();
    g.ellipse(x, y + hh + 2, w * 0.54, 5, 0, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = mixCol('#fff8ea', '#56647a', night * 0.72);
    rrect(left, y, w, hh, 3);
    g.fill();
    g.fillStyle = mixCol('#ecdcc2', '#424e63', night * 0.72);
    g.fillRect(left + w * 0.72, y, w * 0.28, hh);

    g.fillStyle = mixCol('#a97462', '#4a3d42', night * 0.7);
    g.fillRect(left + w * 0.72, y - hh * 0.42, w * 0.16, hh * 0.35);

    g.fillStyle = mixCol(roof, '#2b3346', night * 0.55);
    g.beginPath();
    g.moveTo(left - 5, y + 2);
    g.lineTo(x, y - hh * 0.48);
    g.lineTo(left + w + 5, y + 2);
    g.closePath();
    g.fill();

    if (roofSolar) {
      g.fillStyle = '#1d4d82';
      g.strokeStyle = '#9ac8f5';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(x - w * 0.34, y - hh * 0.05);
      g.lineTo(x - w * 0.04, y - hh * 0.34);
      g.lineTo(x + w * 0.24, y - hh * 0.34);
      g.lineTo(x - w * 0.06, y - hh * 0.05);
      g.closePath();
      g.fill();
      g.stroke();
    }

    g.fillStyle = mixCol('#8d5d3b', '#3a2b26', night * 0.7);
    rrect(x - w * 0.12, y + hh * 0.5, w * 0.24, hh * 0.5, 2);
    g.fill();

    const winW = w * 0.23, winH = hh * 0.28;
    const winColor = glow > 0.05
      ? mixCol('#a8cde0', '#ffe26a', glow)
      : mixCol('#9ac2d6', '#283854', night);
    const wx = [left + w * 0.11, left + w * 0.66];
    for (const bx of wx) {
      g.fillStyle = winColor;
      rrect(bx, y + hh * 0.18, winW, winH, 2);
      g.fill();
      g.strokeStyle = mixCol('#6e5c4a', '#2c3648', night * 0.6);
      g.lineWidth = 1.2;
      g.stroke();
    }

    if (glow > 0.15) {
      const by = y - hh * 0.68 - Math.sin(S.time * 4 + x) * 1.5;
      g.save();
      g.globalAlpha = glow;
      g.fillStyle = '#ffd94a';
      g.beginPath();
      g.arc(x, by, 7, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#f5a600';
      g.lineWidth = 1.6;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + S.time * 0.6;
        g.beginPath();
        g.moveTo(x + Math.cos(a) * 9, by + Math.sin(a) * 9);
        g.lineTo(x + Math.cos(a) * 12.5, by + Math.sin(a) * 12.5);
        g.stroke();
      }
      g.fillStyle = '#fff9d6';
      g.beginPath();
      g.arc(x - 1.5, by - 1.5, 2.5, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    g.restore();
  }

  function drawWiresAndPoles(L, fromPt, elecPower, night) {
    const hs = L.houses;
    g.save();
    g.strokeStyle = mixCol('#6e5a49', '#3b3744', night * 0.7);
    g.lineWidth = 3;

    const poleTops = [];
    if (!L.nar) {
      const p1 = { x: lerp(fromPt.x, hs[0].x, 0.55), y: L.groundY - 56 };
      const p2 = { x: (hs[2].x + hs[3].x) * 0.5, y: L.groundY - 52 };
      const p3 = { x: hs[5].x + hs[5].w * 0.3, y: L.groundY - 50 };
      [p1, p2, p3].forEach(p => {
        g.beginPath();
        g.moveTo(p.x, L.groundY + 12);
        g.lineTo(p.x, p.y);
        g.moveTo(p.x - 10, p.y + 7);
        g.lineTo(p.x + 10, p.y + 7);
        g.stroke();
        poleTops.push(p);
      });
    } else {
      const p1 = { x: L.w * 0.88, y: L.h * 0.44 };
      const p2 = { x: L.w * 0.50, y: L.h * 0.56 };
      [p1, p2].forEach(p => {
        g.beginPath();
        g.moveTo(p.x, L.groundY + 4);
        g.lineTo(p.x, p.y);
        g.moveTo(p.x - 8, p.y + 5);
        g.lineTo(p.x + 8, p.y + 5);
        g.stroke();
        poleTops.push(p);
      });
    }

    const linePts = [fromPt, ...poleTops];
    g.strokeStyle = mixCol('#37494d', '#6e849e', night * 0.55);
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(linePts[0].x, linePts[0].y);
    for (let i = 1; i < linePts.length; i++) g.lineTo(linePts[i].x, linePts[i].y);
    g.stroke();

    hs.forEach((h, i) => {
      const anchor = !L.nar
        ? (i < 3 ? poleTops[0] : (i < 5 ? poleTops[1] : poleTops[2]))
        : poleTops[1];
      g.beginPath();
      g.moveTo(anchor.x, anchor.y + 6);
      g.lineTo(h.x, h.y - h.h * 0.12);
      g.stroke();
    });
    g.restore();

    if (elecPower > 0.02 && S.housesLit > 0) {
      drawFlowDots(linePts, C.elec, 0.34, 8, elecPower);
      hs.forEach((h, i) => {
        if (i < S.housesLit) {
          const anchor = !L.nar
            ? (i < 3 ? poleTops[0] : (i < 5 ? poleTops[1] : poleTops[2]))
            : poleTops[1];
          drawFlowDots([{ x: anchor.x, y: anchor.y + 6 }, { x: h.x, y: h.y - h.h * 0.12 }], C.elec, 0.65, 2, elecPower);
        }
      });
    }
  }

  function drawDistantBg(L, night) {
    const { w, h, groundY } = L;
    g.fillStyle = mixCol('#9cc9d9', '#1e3254', night);
    g.beginPath();
    g.moveTo(0, groundY);
    g.quadraticCurveTo(w * 0.16, groundY - h * 0.28, w * 0.34, groundY - h * 0.10);
    g.quadraticCurveTo(w * 0.56, groundY - h * 0.30, w * 0.78, groundY - h * 0.12);
    g.quadraticCurveTo(w * 0.92, groundY - h * 0.20, w, groundY - h * 0.08);
    g.lineTo(w, groundY + 15);
    g.lineTo(0, groundY + 15);
    g.closePath();
    g.fill();

    const hg = g.createLinearGradient(0, groundY - 30, 0, h);
    hg.addColorStop(0, mixCol('#9ad18b', '#22473c', night));
    hg.addColorStop(1, mixCol('#70b56a', '#17332e', night));
    g.fillStyle = hg;
    g.beginPath();
    g.moveTo(0, groundY - 6);
    g.quadraticCurveTo(w * 0.25, groundY - 24, w * 0.50, groundY - 6);
    g.quadraticCurveTo(w * 0.76, groundY - 18, w, groundY - 6);
    g.lineTo(w, h);
    g.lineTo(0, h);
    g.closePath();
    g.fill();

    // Winding river across bottom
    const rg = g.createLinearGradient(0, h * 0.78, 0, h);
    rg.addColorStop(0, mixCol('#5bb6e8', '#1a3a66', night));
    rg.addColorStop(1, mixCol('#3694cc', '#122a4d', night));
    g.fillStyle = rg;
    g.beginPath();
    if (!L.nar) {
      g.moveTo(0, groundY + 42);
      g.quadraticCurveTo(w * 0.28, groundY + 26, w * 0.55, groundY + 54);
      g.quadraticCurveTo(w * 0.8, groundY + 72, w, groundY + 46);
      g.lineTo(w, h);
      g.lineTo(0, h);
    } else {
      g.moveTo(0, h * 0.91);
      g.quadraticCurveTo(w * 0.5, h * 0.88, w, h * 0.92);
      g.lineTo(w, h);
      g.lineTo(0, h);
    }
    g.closePath();
    g.fill();

    g.strokeStyle = `rgba(255,255,255,${lerp(0.45, 0.2, night)})`;
    g.lineWidth = 2;
    const ryBase = L.nar ? h * 0.95 : groundY + 62;
    for (let i = 0; i < 6; i++) {
      const rx = ((i * 125 + S.time * (18 + (S.step === 2 ? S.gate * 55 : 0))) % (w + 60)) - 30;
      g.beginPath();
      g.moveTo(rx, ryBase + (i % 2) * 8);
      g.lineTo(rx + 22, ryBase + (i % 2) * 8);
      g.stroke();
    }

    g.save();
    g.globalAlpha = 0.25;
    if (S.step !== 1 && !L.nar) {
      const tx = w * 0.88, ty = groundY - 12;
      g.strokeStyle = '#ffffff';
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx, ty - 28); g.stroke();
      for (let i = 0; i < 3; i++) {
        const a = S.time * 0.8 + (i * Math.PI * 2) / 3;
        g.beginPath(); g.moveTo(tx, ty - 28); g.lineTo(tx + Math.cos(a) * 12, ty - 28 + Math.sin(a) * 12); g.stroke();
      }
    }
    if (S.step !== 2 && !L.nar) {
      g.fillStyle = '#c4cfd1';
      g.fillRect(w * 0.04, groundY - 22, 26, 18);
    }
    g.restore();
  }

  function drawStep1(L) {
    // Tall turbine (~65% of scene height) cleanly positioned in left/top zone
    const tx = L.nar ? L.w * 0.56 : L.w * 0.28;
    const baseY = L.nar ? L.groundY + 2 : L.groundY + 12;
    const towerH = L.nar ? L.h * 0.36 : L.h * 0.65;
    const hubY = baseY - towerH;
    const bladeLen = L.nar ? Math.min(54, L.h * 0.145) : Math.min(84, L.h * 0.23);
    const windP = Math.pow(S.wind, 3);

    const bend = S.wind * 1.15 + Math.sin(S.time * (2 + S.wind * 6)) * (0.12 + S.wind * 0.25);
    drawTree(tx - 44, baseY - 2, 0.82, bend, 0);
    if (!L.nar) drawTree(tx + 56, baseY + 2, 0.72, bend, 0);

    // Wind streaks from left wind cloud toward blades
    const wt = L.windTrack;
    const wx = lerp(wt.x0, wt.x1, S.wind);
    const wy = wt.y + Math.sin(S.time * 2.5) * 3;

    if (S.wind > 0.06) {
      g.save();
      g.strokeStyle = 'rgba(47,127,193,0.48)';
      g.lineWidth = 2.2;
      g.lineCap = 'round';
      const lines = Math.round(3 + S.wind * 6);
      for (let i = 0; i < lines; i++) {
        const prog = ((S.time * (0.4 + S.wind * 1.4) + i * 0.18) % 1);
        const sx = lerp(wx + 24, tx - 14, prog);
        const sy = hubY - 28 + (i % 5) * 14;
        const len = 14 + S.wind * 26;
        g.beginPath();
        g.moveTo(sx, sy);
        g.quadraticCurveTo(sx + len * 0.5, sy - 4, sx + len, sy);
        g.stroke();
      }
      g.restore();
    }

    // Wind drag track & cloud handle on the left, well clear of blades
    g.save();
    g.strokeStyle = 'rgba(31,85,92,0.28)';
    g.lineWidth = 5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(wt.x0, wt.y);
    g.lineTo(wt.x1, wt.y);
    g.stroke();

    g.fillStyle = '#ffffff';
    g.strokeStyle = C.motion;
    g.lineWidth = 2.4;
    g.beginPath();
    g.arc(wx - 8, wy + 2, 12, 0, Math.PI * 2);
    g.arc(wx + 4, wy - 4, 15, 0, Math.PI * 2);
    g.arc(wx + 14, wy + 2, 11, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    g.fillStyle = '#1f3436';
    g.beginPath();
    g.arc(wx + 2, wy - 2, 2, 0, Math.PI * 2);
    g.arc(wx + 10, wy - 2, 2, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#1f3436';
    g.lineWidth = 1.6;
    g.beginPath();
    g.arc(wx + 11, wy + 4, 2 + S.wind * 2, 0, Math.PI * 2);
    g.stroke();

    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.fillStyle = '#1f555c';
    g.strokeStyle = 'rgba(255,255,255,0.85)';
    g.lineWidth = 3;
    const lblText = '拖我吹風';
    const lblY = wy + 27;
    // The drag invitation appears once the guess is answered (drags are off before that)
    if (S.phase !== 'guess') {
      g.strokeText(lblText, wx + 4, lblY);
      g.fillText(lblText, wx + 4, lblY);
    }
    g.restore();

    // Motion energy dots (Blue): wind -> blades
    if (S.wind > 0.08) {
      drawFlowDots(
        [{ x: wx + 22, y: wy }, { x: lerp(wx + 22, tx - 8, 0.55), y: hubY - 12 }, { x: tx - 8, y: hubY }],
        C.motion, 0.55, 5, S.wind
      );
    }

    // Nacelle at tower top, behind the blades (drawn first so blades sit in front)
    const nacX = tx + 2, nacY = hubY;
    const nacW = 46, nacH = 26;
    rrect(nacX, nacY - nacH / 2, nacW, nacH, 8);
    g.fillStyle = '#edf4f6';
    g.fill();
    g.strokeStyle = '#89a3a8';
    g.lineWidth = 1.6;
    g.stroke();

    // Cutaway Generator inside nacelle, with label placed cleanly above nacelle (never over blades)
    const genX = nacX + 27, genY = nacY;
    drawGenerator(genX, genY, 11, S.bladeA * 1.6, windP, '發電機', 0, L.nar ? 30 : -24);

    // Turbine Tower
    const tg = g.createLinearGradient(tx - 11, 0, tx + 11, 0);
    tg.addColorStop(0, '#eef4f5');
    tg.addColorStop(0.5, '#ffffff');
    tg.addColorStop(1, '#c5d6da');
    g.fillStyle = tg;
    g.beginPath();
    g.moveTo(tx - 11, baseY);
    g.lineTo(tx - 5, hubY);
    g.lineTo(tx + 5, hubY);
    g.lineTo(tx + 11, baseY);
    g.closePath();
    g.fill();
    g.strokeStyle = '#9bb3b8';
    g.lineWidth = 1.4;
    g.stroke();

    // 3 Blades in front of hub
    g.save();
    g.translate(tx - 3, hubY);
    g.rotate(S.bladeA);
    for (let i = 0; i < 3; i++) {
      g.rotate((Math.PI * 2) / 3);
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#9db5ba';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(0, -3.5);
      g.quadraticCurveTo(bladeLen * 0.35, -10, bladeLen, -1.5);
      g.lineTo(bladeLen, 1.5);
      g.quadraticCurveTo(bladeLen * 0.35, 5.5, 0, 3.5);
      g.closePath();
      g.fill();
      g.stroke();
    }
    g.fillStyle = '#e6f5f7';
    g.beginPath();
    g.arc(0, 0, 7.5, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.restore();

    return { fromPt: { x: nacX + nacW, y: genY }, elecPower: windP, windHandle: { x: wx + 4, y: wy, r: 28 } };
  }

  function drawStep2(L) {
    const d = L.damRect;
    const resX = 0, resW = d.x + d.w * 0.25;
    const resTop = d.y + 10;
    const rg = g.createLinearGradient(0, resTop, 0, d.y + d.h);
    rg.addColorStop(0, '#2a78b8');
    rg.addColorStop(1, '#194f85');
    g.fillStyle = rg;
    g.fillRect(resX, resTop, resW, d.h);

    g.strokeStyle = 'rgba(255,255,255,0.45)';
    g.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const wy = resTop + 8 + i * 14;
      const wx = 12 + ((i * 33 + S.time * 14) % Math.max(30, resW - 36));
      g.beginPath();
      g.moveTo(wx, wy);
      g.quadraticCurveTo(wx + 12, wy - 3, wx + 24, wy);
      g.stroke();
    }

    const cg = g.createLinearGradient(d.x, d.y, d.x + d.w, d.y + d.h);
    cg.addColorStop(0, '#d8e0e2');
    cg.addColorStop(1, '#9fb0b5');
    g.fillStyle = cg;
    g.beginPath();
    g.moveTo(d.x + d.w * 0.12, d.y);
    g.lineTo(d.x + d.w * 0.72, d.y);
    g.lineTo(d.x + d.w, d.y + d.h);
    g.lineTo(d.x, d.y + d.h);
    g.closePath();
    g.fill();
    g.strokeStyle = '#73888e';
    g.lineWidth = 2;
    g.stroke();

    const pStart = { x: d.x + d.w * 0.14, y: d.y + d.h * 0.34 };
    const pMid = { x: d.x + d.w * 0.54, y: d.y + d.h * 0.68 };
    const pOut = { x: d.x + d.w * 0.96, y: d.y + d.h * 0.84 };

    g.strokeStyle = '#384c52';
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.lineWidth = 20;
    g.beginPath();
    g.moveTo(pStart.x, pStart.y);
    g.lineTo(pMid.x, pMid.y);
    g.lineTo(pOut.x, pOut.y);
    g.stroke();

    g.strokeStyle = S.gate > 0.05 ? '#4bb6f0' : '#26383d';
    g.lineWidth = 12 * (0.35 + 0.65 * S.gate);
    g.beginPath();
    g.moveTo(pStart.x, pStart.y);
    g.lineTo(pMid.x, pMid.y);
    g.lineTo(pOut.x, pOut.y);
    g.stroke();

    if (S.gate > 0.05) {
      g.fillStyle = 'rgba(255,255,255,0.82)';
      for (const sp of S.splashes) {
        g.beginPath();
        g.arc(pOut.x + sp.x, pOut.y + sp.y, sp.r, 0, Math.PI * 2);
        g.fill();
      }
      drawFlowDots([pStart, pMid], C.motion, 0.65, 4, S.gate);
    }

    g.save();
    g.translate(pMid.x, pMid.y);
    g.fillStyle = '#243a40';
    g.beginPath();
    g.arc(0, 0, 15, 0, Math.PI * 2);
    g.fill();
    g.rotate(S.waterA);
    g.strokeStyle = '#7bd3f6';
    g.lineWidth = 2.8;
    for (let i = 0; i < 6; i++) {
      g.rotate(Math.PI / 3);
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(11, 0);
      g.stroke();
    }
    g.restore();

    const genX = pMid.x + 15, genY = d.y + d.h * 0.24;
    g.strokeStyle = '#60777d';
    g.lineWidth = 4.5;
    g.beginPath();
    g.moveTo(pMid.x, pMid.y - 12);
    g.lineTo(genX, genY + 11);
    g.stroke();
    drawGenerator(genX, genY, 12, S.waterA * 1.4, S.gate, '發電機');

    const gx = d.x + d.w * 0.16;
    const gyClosed = pStart.y;
    const gyOpen = d.y + 8;
    const gy = lerp(gyClosed, gyOpen, S.gate);
    g.strokeStyle = '#4f6268';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(gx, d.y - 12);
    g.lineTo(gx, pStart.y + 12);
    g.stroke();

    rrect(gx - 7, gy - 13, 14, 26, 4);
    g.fillStyle = '#e0603a';
    g.fill();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = '#ffe08a';
    g.beginPath();
    g.arc(gx, gy, 5, 0, Math.PI * 2);
    g.fill();

    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.fillStyle = '#ffffff';
    g.strokeStyle = 'rgba(20,40,44,0.75)';
    g.lineWidth = 3;
    g.strokeText('閘門', gx, d.y - 16);
    g.fillText('閘門', gx, d.y - 16);

    return { fromPt: { x: genX + 14, y: genY }, elecPower: S.gate, gateHandle: { x: gx, y: gy, y0: gyOpen, y1: gyClosed, r: 28 } };
  }

  function drawSolarPanel(x, y, w, h, sunPower) {
    g.save();
    g.strokeStyle = '#60747a';
    g.lineWidth = 3.5;
    g.beginPath();
    g.moveTo(x + w * 0.5, y + h);
    g.lineTo(x + w * 0.5, y + h + 12);
    g.moveTo(x + w * 0.28, y + h + 12);
    g.lineTo(x + w * 0.72, y + h + 12);
    g.stroke();

    g.beginPath();
    g.moveTo(x + 8, y);
    g.lineTo(x + w + 8, y);
    g.lineTo(x + w, y + h);
    g.lineTo(x, y + h);
    g.closePath();
    const pg = g.createLinearGradient(x, y, x + w, y + h);
    pg.addColorStop(0, sunPower > 0.1 ? '#1e5aa8' : '#1b3557');
    pg.addColorStop(0.5, sunPower > 0.1 ? '#2972c9' : '#224066');
    pg.addColorStop(1, '#143c73');
    g.fillStyle = pg;
    g.fill();
    g.strokeStyle = '#cfe2f5';
    g.lineWidth = 2;
    g.stroke();

    g.strokeStyle = 'rgba(180,220,255,0.45)';
    g.lineWidth = 1;
    for (let i = 1; i < 4; i++) {
      const rx = (w * i) / 4;
      g.beginPath();
      g.moveTo(x + 8 + rx, y);
      g.lineTo(x + rx, y + h);
      g.stroke();
    }
    g.beginPath();
    g.moveTo(x + 4, y + h * 0.5);
    g.lineTo(x + w + 4, y + h * 0.5);
    g.stroke();

    if (sunPower > 0.1) {
      g.fillStyle = `rgba(255, 240, 150, ${0.18 * sunPower})`;
      g.beginPath();
      g.moveTo(x + 12, y + 2);
      g.lineTo(x + 28, y + 2);
      g.lineTo(x + 14, y + h - 2);
      g.lineTo(x + 4, y + h - 2);
      g.closePath();
      g.fill();
    }
    g.restore();
  }

  function drawBattery(L, night, charging, discharging) {
    const b = L.batRect;
    g.save();
    g.fillStyle = 'rgba(20,35,40,0.22)';
    rrect(b.x + 3, b.y + 4, b.w, b.h, 9);
    g.fill();

    g.fillStyle = '#7e9499';
    rrect(b.x + b.w * 0.3, b.y - 6, b.w * 0.4, 8, 3);
    g.fill();

    const bg = g.createLinearGradient(b.x, b.y, b.x + b.w, b.y);
    bg.addColorStop(0, mixCol('#edf5f6', '#4a5a6e', night * 0.65));
    bg.addColorStop(1, mixCol('#c8dade', '#354354', night * 0.65));
    g.fillStyle = bg;
    rrect(b.x, b.y, b.w, b.h, 9);
    g.fill();
    g.strokeStyle = charging ? C.elec : (discharging ? C.store : '#6f878d');
    g.lineWidth = 2.4;
    g.stroke();

    const pad = 7, slots = 6;
    const innerH = b.h - pad * 2 - 12;
    const slotH = (innerH - (slots - 1) * 3) / slots;
    const filled = Math.round(S.battery * slots);
    for (let i = 0; i < slots; i++) {
      const sy = b.y + b.h - pad - 10 - (i + 1) * slotH - i * 3;
      const on = i < filled;
      rrect(b.x + pad, sy, b.w - pad * 2, slotH, 3);
      if (on) {
        g.fillStyle = C.store;
        g.fill();
        g.fillStyle = 'rgba(255,255,255,0.28)';
        g.fillRect(b.x + pad + 2, sy + 1, (b.w - pad * 2) * 0.4, slotH - 2);
      } else {
        g.fillStyle = mixCol('#dce7ea', '#263242', night * 0.7);
        g.fill();
      }
    }

    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.fillStyle = mixCol('#1f3436', '#eef6ff', night * 0.85);
    g.fillText('電池', b.x + b.w * 0.5, L.nar ? b.y - 9 : b.y + b.h + 15);
    g.restore();
  }

  function drawStep34(L, night) {
    const sinA = sunSin(S.sunPos);
    const sp = sunCoords(L, S.sunPos);

    g.save();
    g.strokeStyle = `rgba(255,255,255,${lerp(0.5, 0.3, night)})`;
    g.lineWidth = 2;
    g.setLineDash([6, 6]);
    g.beginPath();
    g.ellipse(L.sunArc.cx, L.sunArc.cy, L.sunArc.rx, L.sunArc.ry, 0, Math.PI, 0, false);
    g.stroke();
    g.restore();

    g.save();
    if (!sp.isNight) {
      if (!reducedMotion) {
        const halo = g.createRadialGradient(sp.x, sp.y, 10, sp.x, sp.y, 36);
        halo.addColorStop(0, 'rgba(255,214,64,0.65)');
        halo.addColorStop(1, 'rgba(255,214,64,0)');
        g.fillStyle = halo;
        g.beginPath();
        g.arc(sp.x, sp.y, 36, 0, Math.PI * 2);
        g.fill();
      }
      g.strokeStyle = '#ffbf00';
      g.lineWidth = 2.4;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + S.time * 0.35;
        g.beginPath();
        g.moveTo(sp.x + Math.cos(a) * 19, sp.y + Math.sin(a) * 19);
        g.lineTo(sp.x + Math.cos(a) * 26, sp.y + Math.sin(a) * 26);
        g.stroke();
      }
      g.fillStyle = '#ffd633';
      g.beginPath();
      g.arc(sp.x, sp.y, 16, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#fff3ad';
      g.beginPath();
      g.arc(sp.x - 4, sp.y - 4, 5, 0, Math.PI * 2);
      g.fill();
    } else {
      g.fillStyle = '#fff1a8';
      g.beginPath();
      g.arc(sp.x, sp.y, 15, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#172b54';
      g.beginPath();
      g.arc(sp.x + 6, sp.y - 4, 13, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();

    const px = L.nar ? L.w * 0.08 : L.w * 0.11;
    const py = L.nar ? L.groundY - 40 : L.groundY - 38;
    const pw = L.nar ? 56 : 74, ph = L.nar ? 26 : 32;
    drawSolarPanel(px, py, pw, ph, sinA);
    if (!L.nar) drawSolarPanel(px + pw + 12, py + 4, pw * 0.85, ph * 0.9, sinA);

    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.fillStyle = mixCol('#1f3436', '#e6f2ff', night * 0.85);
    const pLabelX = L.nar ? px + pw * 0.55 : px + pw * 0.95;
    g.fillText('太陽能板', pLabelX, L.nar ? py - 10 : py + ph + 26);

    const panelOut = L.nar
      ? { x: px + pw + 8, y: py + ph * 0.5 }
      : { x: px + pw * 1.85, y: py + ph * 0.55 };

    if (sinA > 0.06 && !sp.isNight) {
      drawFlowDots([sp, { x: px + pw * 0.5, y: py + ph * 0.4 }], C.light, 0.45, 5, sinA);
      if (!L.nar) drawFlowDots([sp, { x: px + pw * 1.4, y: py + ph * 0.5 }], C.light, 0.42, 4, sinA);
    }

    if (S.step === 3) {
      return { fromPt: panelOut, elecPower: sinA, sunHandle: { x: sp.x, y: sp.y, r: 30 } };
    }

    const b = L.batRect;
    const batIn = { x: b.x, y: b.y + b.h * 0.55 };
    const batOut = { x: b.x + b.w, y: b.y + b.h * 0.55 };
    const charging = sinA > 0.12 && S.battery < 0.99;
    const discharging = sinA <= 0.12 && S.battery > 0.02;

    g.save();
    g.strokeStyle = mixCol('#37494d', '#6e849e', night * 0.55);
    g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(panelOut.x, panelOut.y);
    g.lineTo(batIn.x, batIn.y);
    g.stroke();
    g.restore();

    if (sinA > 0.12) {
      drawFlowDots([panelOut, batIn], C.elec, 0.55, 4, sinA);
    }
    drawBattery(L, night, charging, discharging);

    if ((charging || discharging) && !reducedMotion) {
      g.save();
      g.strokeStyle = C.store;
      g.globalAlpha = 0.45 + 0.3 * Math.sin(S.time * 6);
      g.lineWidth = 3;
      rrect(b.x - 4, b.y - 4, b.w + 8, b.h + 8, 12);
      g.stroke();
      g.restore();
    }

    const elecP = sinA > 0.12 ? sinA : (S.battery > 0.02 ? 0.78 : 0);
    return { fromPt: batOut, elecPower: elecP, sunHandle: { x: sp.x, y: sp.y, r: 30 } };
  }

  function drawHud(L, elecPower, night) {
    const text = `亮了 ${S.housesLit} 間房子`;
    g.save();
    g.font = '700 15px system-ui, "Noto Sans TC", sans-serif';
    const tw = g.measureText(text).width;
    const bw = tw + 38, bh = 32;
    rrect(10, 10, bw, bh, 16);
    g.fillStyle = night > 0.5 ? 'rgba(20,34,62,0.88)' : 'rgba(255,255,255,0.92)';
    g.fill();
    g.strokeStyle = S.housesLit > 0 ? '#e3a600' : '#c6d9dc';
    g.lineWidth = 2;
    g.stroke();

    g.fillStyle = S.housesLit > 0 ? '#ffd23f' : '#b2c6ca';
    g.beginPath();
    g.arc(25, 26, 7.5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = night > 0.5 ? '#ffffff' : '#1f3436';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText(text, 38, 26.5);

    const barW = L.nar ? 76 : 114, barH = 13;
    const bx = L.w - barW - 12, by = 19;
    rrect(bx - 24, by - 7, barW + 30, 27, 13);
    g.fillStyle = night > 0.5 ? 'rgba(20,34,62,0.82)' : 'rgba(255,255,255,0.86)';
    g.fill();
    g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
    g.fillStyle = C.elec;
    g.fillText('⚡', bx - 18, by + 6.5);
    rrect(bx, by, barW, barH, 6.5);
    g.fillStyle = 'rgba(31,85,92,0.16)';
    g.fill();
    const fillW = Math.max(0, (S.housesLit / 6) * barW);
    if (fillW > 1) {
      rrect(bx, by, fillW, barH, 6.5);
      g.fillStyle = C.elec;
      g.fill();
    }

    const marks = S.marks[S.step];
    if (marks.length > 0 && !L.nar) {
      let mx = 12, my = 50;
      g.font = '700 14px system-ui, "Noto Sans TC", sans-serif';
      for (const m of marks) {
        const lw = g.measureText(m.label).width;
        const dotsW = Math.max(1, m.count) * 11 + 4;
        const cw = lw + dotsW + 18;
        if (mx + cw > L.w - 12) { mx = 12; my += 28; }
        rrect(mx, my, cw, 24, 12);
        g.fillStyle = night > 0.5 ? 'rgba(24,42,74,0.84)' : 'rgba(255,255,255,0.86)';
        g.fill();
        g.strokeStyle = 'rgba(31,85,92,0.22)';
        g.lineWidth = 1;
        g.stroke();
        g.fillStyle = night > 0.5 ? '#e8f1ff' : '#1f3436';
        g.fillText(m.label, mx + 9, my + 12.5);
        const dx0 = mx + lw + 16;
        if (m.count === 0) {
          g.strokeStyle = '#8fa4a8';
          g.lineWidth = 1.6;
          g.beginPath();
          g.arc(dx0 + 3, my + 12, 4, 0, Math.PI * 2);
          g.stroke();
        } else {
          for (let i = 0; i < m.count; i++) {
            g.fillStyle = '#f2b705';
            g.beginPath();
            g.arc(dx0 + i * 11 + 3, my + 12, 4.2, 0, Math.PI * 2);
            g.fill();
          }
        }
        mx += cw + 6;
      }
    }
    g.restore();
  }

  let lastHandles = {};

  function draw() {
    const L = getLayout();
    const sky = skyPalette();
    g.clearRect(0, 0, L.w, L.h);

    const sg = g.createLinearGradient(0, 0, 0, L.groundY);
    sg.addColorStop(0, sky.top);
    sg.addColorStop(1, sky.bot);
    g.fillStyle = sg;
    g.fillRect(0, 0, L.w, L.h);

    if (sky.night > 0.25) {
      g.save();
      for (const st of STARS) {
        const tw = 0.55 + 0.45 * Math.sin(S.time * 2.5 + st.p);
        g.globalAlpha = clamp((sky.night - 0.25) / 0.65, 0, 1) * tw;
        g.fillStyle = '#fff9d6';
        g.beginPath();
        g.arc(st.rx * L.w, st.ry * L.h + 12, st.r, 0, Math.PI * 2);
        g.fill();
      }
      g.restore();
    }

    const cSpd = S.step === 1 ? (10 + S.wind * 55) : 10;
    const cAlpha = lerp(0.86, 0.16, sky.night);
    for (let i = 0; i < 3; i++) {
      const cx = ((i * (L.w * 0.38) + S.time * cSpd) % (L.w + 90)) - 45;
      drawCloud(cx, 44 + (i % 2) * 18, 0.66 + (i % 2) * 0.18, cAlpha);
    }

    drawDistantBg(L, sky.night);

    let info;
    if (S.step === 1) info = drawStep1(L);
    else if (S.step === 2) info = drawStep2(L);
    else info = drawStep34(L, sky.night);
    lastHandles = info;

    drawWiresAndPoles(L, info.fromPt, info.elecPower, sky.night);

    const roofSolar = S.step >= 3;
    L.houses.forEach((h, i) => drawHouse(h, S.houseGlow[i], sky.night, roofSolar));

    drawHud(L, info.elecPower, sky.night);
  }

  function resize() {
    const cssW = Math.max(280, Math.round(wrap.clientWidth || lab.clientWidth || 640));
    const narrow = cssW < 560;
    // Narrow uses 0.92 aspect so top power zone & 2x3 houses both breathe cleanly
    const ratio = narrow ? 0.92 : 1.9;
    const cssH = clamp(Math.round(cssW / ratio), 240, 520);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    S.w = cssW;
    S.h = cssH;
    S.narrow = narrow;
    lab.classList.toggle('is-narrow', narrow);
    canvas.style.height = cssH + 'px';
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function canvasPt(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function handleDrag(pt) {
    const L = getLayout();
    if (S.drag === 'wind') {
      const v = clamp((pt.x - L.windTrack.x0) / (L.windTrack.x1 - L.windTrack.x0), 0, 1);
      S.wind = v;
      updateLit(true);
    } else if (S.drag === 'gate' && lastHandles.gateHandle) {
      const gh = lastHandles.gateHandle;
      const v = clamp((gh.y1 - pt.y) / (gh.y1 - gh.y0), 0, 1);
      S.gate = v;
      updateLit(true);
    } else if (S.drag === 'sun') {
      const dx = clamp((pt.x - (L.sunArc.cx - L.sunArc.rx)) / (L.sunArc.rx * 2), 0, 1);
      const p = dx < 0.8 ? (dx / 0.8) * 0.75 : lerp(0.75, 0.92, (dx - 0.8) / 0.2);
      S.sunPos = clamp(p, 0, 1);
      updateLit(true);
    }
  }

  canvas.addEventListener('pointerdown', e => {
    // Readers answer the guess first; scene handles wake up afterwards
    if (S.phase === 'guess') return;
    const pt = canvasPt(e);
    if (S.step === 1 && lastHandles.windHandle) {
      const h = lastHandles.windHandle;
      if (Math.hypot(pt.x - h.x, pt.y - h.y) <= h.r + 16) S.drag = 'wind';
    } else if (S.step === 2 && lastHandles.gateHandle) {
      const h = lastHandles.gateHandle;
      if (Math.hypot(pt.x - h.x, pt.y - h.y) <= h.r + 18) S.drag = 'gate';
    } else if (S.step === 3 && lastHandles.sunHandle) {
      const h = lastHandles.sunHandle;
      if (Math.hypot(pt.x - h.x, pt.y - h.y) <= h.r + 22) S.drag = 'sun';
    }
    if (S.drag) {
      S.demo = null;
      if (S.phase === 'guess') S.phase = 'act';
      try { canvas.setPointerCapture(e.pointerId); } catch {}
      handleDrag(pt);
      renderUI();
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', e => {
    if (!S.drag) return;
    handleDrag(canvasPt(e));
  }, { signal: ctx.signal });

  const endDrag = () => {
    if (!S.drag) return;
    const d = S.drag;
    S.drag = null;
    if (d === 'wind') applyWind(S.wind, true);
    else if (d === 'gate') applyGate(S.gate, true);
    else if (d === 'sun') applySun(S.sunPos, true);
  };
  canvas.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  canvas.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  lab.addEventListener('keydown', e => {
    if (S.phase === 'guess') return;
    if (S.step === 1) {
      if (e.key === '1') { applyWind(0, true); e.preventDefault(); }
      else if (e.key === '2') { applyWind(0.705, true); e.preventDefault(); }
      else if (e.key === '3') { applyWind(1, true); e.preventDefault(); }
    } else if (S.step === 2) {
      if (e.key === 'ArrowUp') { applyGate(S.gate < 0.25 ? 0.5 : 1, true); e.preventDefault(); }
      else if (e.key === 'ArrowDown') { applyGate(S.gate > 0.75 ? 0.5 : 0, true); e.preventDefault(); }
    } else if (S.step === 3) {
      if (e.key === 'ArrowLeft') { applySun(S.sunPos - 0.08, true); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { applySun(S.sunPos + 0.08, true); e.preventDefault(); }
    } else if (S.step === 4 && e.code === 'Space' && e.target === canvas) {
      toggleDay();
      e.preventDefault();
    }
  }, { signal: ctx.signal });

  stepBtns.forEach(b => {
    b.addEventListener('click', () => {
      playTone(392, 0.08, 0.05);
      setStep(Number(b.dataset.step));
    }, { signal: ctx.signal });
  });
  prevBtn.addEventListener('click', () => setStep(S.step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(S.step + 1), { signal: ctx.signal });
  retryBtn.addEventListener('click', retryStep, { signal: ctx.signal });
  muteBtn.addEventListener('click', () => {
    if (ctx.audio && ctx.audio.setEnabled) ctx.audio.setEnabled(!ctx.audio.enabled);
    syncMuteUI();
  }, { signal: ctx.signal });

  function stepTick(dt) {
    const sec = clamp(dt || 16.67, 1, 50) / 1000;
    S.time += sec;

    S.bladeA += sec * (0.15 + S.wind * 8.5);
    S.waterA += sec * (S.gate * 9.5);

    if (S.step === 2 && S.gate > 0.05) {
      if (!reducedMotion && S.splashes.length < 18) {
        S.splashes.push({
          x: Math.random() * 14,
          y: (Math.random() - 0.5) * 10,
          vx: 16 + Math.random() * 28 * S.gate,
          vy: -14 - Math.random() * 20 * S.gate,
          r: 2 + Math.random() * 3,
          life: 0.4 + Math.random() * 0.35
        });
      }
      for (const sp of S.splashes) {
        sp.x += sp.vx * sec;
        sp.y += sp.vy * sec;
        sp.vy += 65 * sec;
        sp.life -= sec;
      }
      S.splashes = S.splashes.filter(sp => sp.life > 0);
    } else if (S.splashes.length) {
      S.splashes.length = 0;
    }

    if (S.demo) {
      S.demo.t += sec;
      const t = S.demo.t;
      if (S.demo.step === 1) {
        if (t < 1.2) S.wind = lerp(0, 0.705, t / 1.2);
        else if (t < 2.1) { S.wind = 0.705; addMark(1, '微風', computeHouses()); }
        else if (t < 3.3) S.wind = lerp(0.705, 1, (t - 2.1) / 1.2);
        else { S.wind = 1; S.demo = null; applyWind(1, true); }
        updateLit(false);
      } else if (S.demo.step === 2) {
        if (t < 1.1) S.gate = lerp(0, 0.5, t / 1.1);
        else if (t < 2.0) { S.gate = 0.5; addMark(2, '開一點', computeHouses()); }
        else if (t < 3.1) S.gate = lerp(0.5, 1, (t - 2.0) / 1.1);
        else { S.gate = 1; S.demo = null; applyGate(1, true); }
        updateLit(false);
      } else if (S.demo.step === 3) {
        if (t < 1.5) S.sunPos = lerp(0.12, 0.375, t / 1.5);
        else if (t < 2.3) { S.sunPos = 0.375; addMark(3, '中午', computeHouses()); }
        else if (t < 3.6) S.sunPos = lerp(0.375, 0.64, (t - 2.3) / 1.3);
        else if (t < 4.4) { S.sunPos = 0.64; addMark(3, '傍晚', computeHouses()); }
        else if (t < 5.6) S.sunPos = lerp(0.64, 0.88, (t - 4.4) / 1.2);
        else { S.sunPos = 0.88; S.demo = null; applySun(0.88, true); }
        updateLit(false);
      }
    }

    if (S.step === 4 && S.dayPlaying) {
      S.sunPos = Math.min(0.95, S.sunPos + sec * 0.072);
      const sinA = sunSin(S.sunPos);
      if (sinA > 0.12) {
        S.battery = Math.min(1, S.battery + sec * 0.24);
        addMark(4, '白天', computeHouses());
      } else {
        S.battery = Math.max(0.22, S.battery - sec * 0.22);
        addMark(4, '晚上', computeHouses());
      }
      updateLit(false);
      if (S.sunPos >= 0.95) {
        S.dayPlaying = false;
        S.phase = 'result';
        playTone(587.33, 0.24, 0.07, 'triangle');
        renderUI();
      }
    }

    for (let i = 0; i < 6; i++) {
      const target = i < S.housesLit ? 1 : 0;
      S.houseGlow[i] += (target - S.houseGlow[i]) * Math.min(1, sec * 9);
    }
    draw();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(wrap);
  ctx.signal.addEventListener('abort', () => ro.disconnect(), { once: true });

  syncMuteUI();
  resize();

  if (ctx.shot === 'poster') {
    S.step = 1;
    S.phase = 'result';
    S.guess = 'more';
    S.wind = 1;
    S.time = 1.4;
    S.bladeA = 0.45;
    S.housesLit = computeHouses();
    S.prevLit = S.housesLit;
    for (let i = 0; i < 6; i++) S.houseGlow[i] = i < S.housesLit ? 1 : 0;
    addMark(1, '微風', 2);
    addMark(1, '強風', 5);
    renderUI();
    draw();
  } else {
    setStep(1);
    ctx.onTick(stepTick);
  }

  function reset() {
    S.marks = { 1: [], 2: [], 3: [], 4: [] };
    S.splashes = [];
    setStep(1);
  }

  function destroy() {
    ro.disconnect();
    activeNodes.forEach(n => { try { n.stop(); } catch {} });
    activeNodes = [];
  }

  (window.__labs ||= {})['power'] = {
    setStep(n) { setStep(n); },
    setParam(key, value) {
      if (key === 'step') { setStep(Number(value)); return; }
      if (key === 'phase') S.phase = String(value);
      else if (key === 'wind') S.wind = clamp(Number(value), 0, 1);
      else if (key === 'gate') S.gate = clamp(Number(value), 0, 1);
      else if (key === 'sunPos') S.sunPos = clamp(Number(value), 0, 1);
      else if (key === 'battery') S.battery = clamp(Number(value), 0, 1);
      else if (key === 'dayPlaying') S.dayPlaying = Boolean(value);
      S.housesLit = computeHouses();
      S.prevLit = S.housesLit;
      for (let i = 0; i < 6; i++) S.houseGlow[i] = i < S.housesLit ? 1 : 0;
      renderUI();
      draw();
    },
    run() { runDemo(); },
    state() {
      return {
        step: S.step,
        phase: S.phase,
        wind: Number(S.wind.toFixed(3)),
        gate: Number(S.gate.toFixed(3)),
        sunPos: Number(S.sunPos.toFixed(3)),
        battery: Number(S.battery.toFixed(3)),
        housesLit: S.housesLit
      };
    }
  };

  return { reset, destroy };
}
