export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--ink:#1f3436;--muted:#5e7376;--brand:#1f555c;--brand-soft:#e6f5f7;--accent:#f2a28a;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.lab-tabs{display:flex;flex:1;gap:6px;min-width:0}.lab-tabs .ck-ui-tab{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:44px;padding:4px 6px;font-size:14px}.lab-mute{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-cards{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-bottom:10px}.fc-card{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:82px;padding:6px 2px;width:100%}.fc-day{font-size:18px;font-weight:700;line-height:1.1}.fc-ico{font-size:28px;line-height:1.1}.fc-thermo{display:flex;align-items:center;gap:3px;margin-top:2px}.fc-bar{width:10px;height:20px;border-radius:99px;border:1.5px solid #9db4b7;background:#edf3f4;position:relative;overflow:hidden}.fc-fill{position:absolute;left:0;right:0;bottom:0;border-radius:99px}.fc-temp-lbl{font-size:13px;color:var(--muted);white-space:nowrap}.lab-stage{position:relative;width:100%;background:var(--card);border:1px solid var(--border);border-radius:14px;overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-bottom{display:flex;align-items:stretch;gap:10px}.lab-msg,.lab-ctrl{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px}.lab-msg{flex:1.45;min-width:0}.lab-ctrl{flex:1;min-width:0}.lab-prompt{font-size:22px;font-weight:700;line-height:1.35;margin:0}.lab-res{font-size:20px;font-weight:700;color:var(--brand);line-height:1.35;margin:0}.lab-quote{font-size:15px;color:var(--muted);background:var(--brand-soft);border-radius:10px;padding:8px 10px;margin:0;line-height:1.4}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab-choices .ck-ui-choice{flex:1 1 120px;min-height:52px;font-size:18px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}.lab-ops{display:flex;flex-wrap:wrap;gap:6px}.lab-ops .ck-ui-op{flex:1 1 44px;min-height:52px;font-size:17px;white-space:nowrap}.lab-ops-demo .ck-ui-op{flex:1 1 100%}.lab-sec{display:flex;flex-wrap:wrap;gap:6px}.lab-sec .ck-ui-sec{flex:1 1 100%;min-height:52px;font-size:17px;white-space:nowrap}.lab-ctrl .ck-ui-nav{display:flex;gap:8px;margin-top:auto;padding-top:4px}.lab-ctrl .ck-ui-nav .ck-ui-prev,.lab-ctrl .ck-ui-nav .ck-ui-next{flex:1;min-height:52px;font-size:16px;white-space:nowrap}.lab-hidden{display:none !important}@media (max-width:559px){.lab-bottom{flex-direction:column}.lab-prompt{font-size:20px}.lab-res{font-size:18px}}@media (max-width:520px){.lab{padding:8px}.lab-tabs .ck-ui-tab{font-size:12px;padding:4px 3px}.lab-cards{gap:4px}.fc-card{min-height:74px;padding:4px 1px}.fc-day{font-size:15px}.fc-ico{font-size:22px}.fc-temp-lbl{font-size:11px}.lab-ops .ck-ui-op{min-width:0;padding:4px 4px;font-size:15px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs lab-tabs\" role=\"tablist\" aria-label=\"步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\">① 哪天玩</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\">② 帶什麼</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\">③ 換一天</button></div><button type=\"button\" class=\"ck-ui-icon lab-mute\" aria-label=\"聲音開關\" title=\"聲音開關\">🔊</button></div><div class=\"lab-cards\" role=\"group\" aria-label=\"五天天氣預報\"></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"漢娜與天氣預報互動場景\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg\"><p class=\"lab-prompt\"></p><div class=\"lab-choices\"></div><p class=\"lab-res lab-hidden\"></p><p class=\"lab-quote lab-hidden\"></p></div><div class=\"lab-ctrl\"><div class=\"lab-ops lab-ops-days lab-hidden\" role=\"group\" aria-label=\"切換星期\"></div><div class=\"lab-ops lab-ops-demo lab-hidden\"><button type=\"button\" class=\"ck-ui-op\" data-action=\"demo\">✨ 示範</button></div><div class=\"lab-sec lab-hidden\"><button type=\"button\" class=\"ck-ui-sec\" data-action=\"retry\">再試一次</button></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const DAYS = [
    { day: 1, label: '一', weather: 'rain',  name: '下雨', ico: '🌧️', temp: '涼', h: 48, col: '#4a90d9', good: ['umbrella', 'boots'] },
    { day: 2, label: '二', weather: 'storm', name: '雷雨', ico: '⛈️', temp: '涼', h: 44, col: '#5c7fa3', good: [] },
    { day: 3, label: '三', weather: 'sunny', name: '晴天', ico: '☀️', temp: '暖', h: 86, col: '#f2784b', good: ['cap', 'bottle'] },
    { day: 4, label: '四', weather: 'windy', name: '有風', ico: '💨', temp: '涼', h: 52, col: '#59a6a6', good: ['kite', 'coat'] },
    { day: 5, label: '五', weather: 'snow',  name: '下雪', ico: '❄️', temp: '冷', h: 24, col: '#69b3e7', good: ['coat'] }
  ];

  const ITEMS = [
    { id: 'umbrella', label: '雨傘', ico: '☂️' },
    { id: 'boots',    label: '雨靴', ico: '👢' },
    { id: 'coat',     label: '外套圍巾', ico: '🧣' },
    { id: 'cap',      label: '棒球帽', ico: '🧢' },
    { id: 'glasses',  label: '太陽眼鏡', ico: '🕶️' },
    { id: 'bottle',   label: '水瓶', ico: '💧' },
    { id: 'kite',     label: '風箏', ico: '🪁' }
  ];

  const STEP2_ITEMS = ['umbrella', 'boots', 'glasses', 'kite'];
  const STEP3_ITEMS = ['coat', 'cap', 'bottle', 'kite', 'umbrella', 'boots'];

  const $ = s => root.querySelector(s);
  const $$ = s => [...root.querySelectorAll(s)];
  const labEl = $('.lab');
  const cardsEl = $('.lab-cards');
  const canvas = $('.lab-canvas');
  const g = canvas.getContext('2d');
  const promptEl = $('.lab-prompt');
  const choicesEl = $('.lab-choices');
  const resEl = $('.lab-res');
  const quoteEl = $('.lab-quote');
  const opsDaysEl = $('.lab-ops-days');
  const opsDemoEl = $('.lab-ops-demo');
  const secEl = $('.lab-sec');
  const prevBtn = $('.ck-ui-prev');
  const nextBtn = $('.ck-ui-next');
  const muteBtn = $('.lab-mute');
  const tabBtns = $$('.ck-ui-tab');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let step = 1;
  let phase = 'guess'; // 'guess' | 'act' | 'done'
  let guess = null;
  let day = 3;
  let worn = [];
  let time = 0;
  let w = 640, h = 360;
  let dragId = null;
  let dragX = 0, dragY = 0;
  let dragOffX = 0, dragOffY = 0;
  let itemSlots = [];
  let bounces = {}; // id -> timer
  let particles = [];
  let popups = [];
  let rainDrops = Array.from({ length: 40 }, () => ({ x: Math.random(), y: Math.random(), s: 0.6 + Math.random() * 0.6 }));
  let snowFlakes = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), r: 2 + Math.random() * 3, p: Math.random() * 6.28 }));
  let windLines = Array.from({ length: 8 }, () => ({ x: Math.random(), y: 0.1 + Math.random() * 0.55, l: 0.08 + Math.random() * 0.1 }));
  let flashTimer = 0;
  let hannahShake = 0;
  let hannahPos = { x: 200, y: 200, r: 70 };
  let activeAudio = [];

  const getDayInfo = d => DAYS[(d - 1 + 5) % 5];
  const isIndoors = () => {
    const info = getDayInfo(day);
    if (step === 1) return phase !== 'guess' && (info.weather === 'rain' || info.weather === 'storm' || info.weather === 'snow');
    return info.weather === 'storm';
  };

  function beep(freq, dur, type = 'sine', vol = 0.08) {
    const ac = ctx && ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled) return;
    try {
      const o = ac.createOscillator();
      const gain = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, ac.currentTime);
      gain.gain.setValueAtTime(0.001, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(vol, ac.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      o.connect(gain);
      gain.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + dur + 0.02);
      activeAudio.push(o);
      o.onended = () => { activeAudio = activeAudio.filter(x => x !== o); };
    } catch {}
  }

  function addPopup(text, x, y, color = '#1f555c') {
    popups.push({ text, x, y, color, life: 1.4, max: 1.4 });
  }

  function addSparkles(x, y, color = '#ffd166', n = 10) {
    if (reducedMotion) return;
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.3;
      const spd = 45 + Math.random() * 75;
      particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 20, r: 4 + Math.random() * 3, color, life: 0.7, max: 0.7 });
    }
  }

  function buildCards() {
    cardsEl.innerHTML = DAYS.map(d => `
      <button type="button" class="ck-ui-choice fc-card" data-day="${d.day}" aria-label="星期${d.label} ${d.name} ${d.temp}">
        <span class="fc-day">${d.label}</span>
        <span class="fc-ico" aria-hidden="true">${d.ico}</span>
        <span class="fc-thermo" aria-hidden="true">
          <span class="fc-bar"><span class="fc-fill" style="height:${d.h}%;background:${d.col}"></span></span>
          <span class="fc-temp-lbl">${d.temp}</span>
        </span>
      </button>
    `).join('');
    $$('.fc-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const d = Number(btn.dataset.day);
        if (step === 1) {
          guess = d;
          day = d;
          phase = 'done';
          if (d === 3) {
            beep(660, 0.2);
            setTimeout(() => beep(880, 0.25), 110);
            addSparkles(hannahPos.x, hannahPos.y - 30, '#ffbe0b', 14);
            addPopup('太棒了！', hannahPos.x, hannahPos.y - 80, '#e06b3d');
          } else {
            beep(280, 0.18, 'triangle', 0.06);
            addPopup('再看看！', hannahPos.x, hannahPos.y - 80, '#5c7fa3');
          }
          renderUI();
        } else if (step === 3 && phase !== 'guess') {
          switchDay(d);
        }
      }, { signal: ctx.signal });
    });
  }

  function buildDayOps() {
    opsDaysEl.innerHTML = DAYS.map(d => `<button type="button" class="ck-ui-op" data-op-day="${d.day}">${d.label}</button>`).join('');
    $$('[data-op-day]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (step === 3 && phase !== 'guess') switchDay(Number(btn.dataset.opDay));
      }, { signal: ctx.signal });
    });
  }

  function switchDay(d) {
    day = d;
    worn = [];
    dragId = null;
    const info = getDayInfo(day);
    beep(520, 0.1);
    if (info.weather === 'storm') {
      flashTimer = 0.35;
      addPopup('待在室內！', hannahPos.x, hannahPos.y - 85, '#c0392b');
    } else {
      addPopup(`星期${info.label}${info.name}`, w * 0.5, 42, '#1f555c');
    }
    computeSlots();
    renderUI();
  }

  function setStep(n) {
    step = Math.max(1, Math.min(3, Number(n) || 1));
    phase = 'guess';
    guess = null;
    worn = [];
    dragId = null;
    bounces = {};
    if (step === 1) day = 3;
    if (step === 2) day = 1;
    if (step === 3) day = 5;
    computeSlots();
    renderUI();
  }

  function tryWear(id, fromX, fromY) {
    const info = getDayInfo(day);
    if (isIndoors()) {
      bounces[id] = 0.45;
      hannahShake = 0.3;
      beep(210, 0.18, 'square', 0.05);
      addPopup('待在室內！', hannahPos.x, hannahPos.y - 85, '#c0392b');
      return false;
    }
    if (info.good.includes(id)) {
      if (!worn.includes(id)) worn.push(id);
      beep(580, 0.15);
      setTimeout(() => beep(820, 0.18), 90);
      addSparkles(hannahPos.x, hannahPos.y - 20, '#2ecc71', 12);
      addPopup('✓', hannahPos.x + 48, hannahPos.y - 50, '#1f7a4c');
      if (step === 2 && worn.includes('umbrella') && worn.includes('boots')) {
        phase = 'done';
      } else if (step === 3 && info.good.length > 0 && info.good.every(gId => worn.includes(gId))) {
        phase = 'done';
      }
      renderUI();
      return true;
    } else {
      bounces[id] = 0.45;
      beep(260, 0.16, 'triangle', 0.06);
      addPopup('不適合喔', fromX, fromY - 24, '#d96b43');
      return false;
    }
  }

  function runDemo() {
    if (step === 1) {
      guess = 3;
      day = 3;
      phase = 'done';
      beep(660, 0.2);
      addSparkles(hannahPos.x, hannahPos.y - 30, '#ffbe0b', 14);
      addPopup('太棒了！', hannahPos.x, hannahPos.y - 80, '#e06b3d');
    } else if (step === 2) {
      if (phase === 'guess') guess = 'umbrella';
      day = 1;
      worn = ['umbrella', 'boots'];
      phase = 'done';
      beep(620, 0.16);
      setTimeout(() => beep(860, 0.2), 100);
      addSparkles(hannahPos.x, hannahPos.y - 20, '#2ecc71', 14);
      addPopup('✓', hannahPos.x + 48, hannahPos.y - 50, '#1f7a4c');
    } else if (step === 3) {
      if (phase === 'guess') guess = 'coat';
      const info = getDayInfo(day);
      if (info.weather === 'storm') {
        worn = [];
        phase = 'done';
        flashTimer = 0.35;
        addPopup('待在室內！', hannahPos.x, hannahPos.y - 85, '#c0392b');
      } else {
        worn = [...info.good];
        phase = 'done';
        beep(640, 0.18);
        addSparkles(hannahPos.x, hannahPos.y - 20, '#2ecc71', 14);
        addPopup('準備好囉！', hannahPos.x, hannahPos.y - 80, '#1f7a4c');
      }
    }
    renderUI();
  }

  function renderUI() {
    tabBtns.forEach(b => b.classList.toggle('is-active', Number(b.dataset.step) === step));
    prevBtn.disabled = step === 1;
    nextBtn.disabled = step === 3;
    muteBtn.textContent = (ctx && ctx.audio && ctx.audio.enabled) ? '🔊' : '🔇';

    $$('.fc-card').forEach(b => {
      const d = Number(b.dataset.day);
      b.classList.toggle('is-selected', (step === 1 && guess === d) || (step !== 1 && day === d));
      b.disabled = (step === 2) || (step === 3 && phase === 'guess');
    });

    $$('[data-op-day]').forEach(b => b.classList.toggle('is-on', Number(b.dataset.opDay) === day));

    const showOps = phase !== 'guess';
    opsDaysEl.classList.toggle('lab-hidden', !(step === 3 && showOps));
    opsDemoEl.classList.toggle('lab-hidden', !showOps);
    secEl.classList.toggle('lab-hidden', !showOps);

    choicesEl.innerHTML = '';
    resEl.classList.add('lab-hidden');
    quoteEl.classList.add('lab-hidden');

    if (step === 1) {
      promptEl.textContent = '哪一天最適合去公園玩？';
      if (phase === 'guess') {
        choicesEl.innerHTML = '<span style="font-size:16px;color:var(--muted)">點上方「一」到「五」預報卡！</span>';
      } else {
        resEl.classList.remove('lab-hidden');
        quoteEl.classList.remove('lab-hidden');
        resEl.textContent = (day === 3) ? '星期三晴天，最適合去公園！' : '這天天氣不好，看看別天！';
        quoteEl.textContent = '課本說：天氣預報幫我們做計畫。';
      }
    } else if (step === 2) {
      promptEl.textContent = '下雨天出門要帶什麼？';
      const opts = [
        { id: 'umbrella', text: '☂️ 雨傘' },
        { id: 'glasses', text: '🕶️ 太陽眼鏡' }
      ];
      choicesEl.innerHTML = opts.map(o => `<button type="button" class="ck-ui-choice${guess === o.id ? ' is-selected' : ''}" data-guess="${o.id}">${o.text}</button>`).join('');
      if (phase !== 'guess') {
        resEl.classList.remove('lab-hidden');
        quoteEl.classList.remove('lab-hidden');
        if (phase === 'done') {
          resEl.textContent = '下雨天要帶雨傘、穿雨靴！';
        } else {
          resEl.textContent = (guess === 'umbrella') ? '答對了！把雨傘、雨靴拖給漢娜。' : '試試把東西拖給漢娜看看！';
        }
        quoteEl.textContent = '課本說：看預報，就能先準備好。';
      }
    } else if (step === 3) {
      const info = getDayInfo(day);
      promptEl.textContent = (phase === 'guess') ? '星期五下雪，要穿什麼？' : `星期${info.label}${info.name}，要準備什麼？`;
      if (phase === 'guess') {
        const opts = [
          { id: 'coat', text: '🧣 外套圍巾' },
          { id: 'cap', text: '🧢 短袖帽子' }
        ];
        choicesEl.innerHTML = opts.map(o => `<button type="button" class="ck-ui-choice${guess === o.id ? ' is-selected' : ''}" data-guess="${o.id}">${o.text}</button>`).join('');
      } else {
        resEl.classList.remove('lab-hidden');
        quoteEl.classList.remove('lab-hidden');
        if (info.weather === 'storm') {
          resEl.textContent = '雷雨天待在室內最安全！';
        } else if (info.weather === 'sunny') {
          resEl.textContent = '晴天帶棒球帽和水瓶！';
        } else if (info.weather === 'windy') {
          resEl.textContent = '有風適合放風箏、穿外套！';
        } else if (info.weather === 'rain') {
          resEl.textContent = '下雨天帶雨傘、穿雨靴！';
        } else {
          resEl.textContent = '下雪很冷，穿外套圍巾！';
        }
        quoteEl.textContent = '先看預報，再做計畫！';
      }
    }

    $$('[data-guess]').forEach(btn => {
      btn.addEventListener('click', () => {
        guess = btn.dataset.guess;
        if (phase === 'guess') phase = 'act';
        beep(540, 0.1);
        renderUI();
      }, { signal: ctx.signal });
    });
  }

  function computeSlots() {
    const isNarrow = w < 520;
    const list = step === 2 ? STEP2_ITEMS : (step === 3 ? STEP3_ITEMS : []);
    itemSlots = [];
    if (list.length === 0) {
      hannahPos = { x: w * 0.5, y: h * 0.62, r: 72 };
      return;
    }
    if (isNarrow) {
      hannahPos = { x: w * 0.5, y: h * 0.36, r: 66 };
      const cols = Math.min(3, list.length);
      const cellW = Math.min(108, (w - 28) / cols);
      const cellH = 74;
      const startX = (w - cellW * cols) / 2;
      const startY = h - (Math.ceil(list.length / cols) * cellH) - 10;
      list.forEach((id, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        itemSlots.push({
          id,
          x: startX + col * cellW + cellW / 2,
          y: startY + row * cellH + cellH / 2,
          size: 64
        });
      });
    } else {
      hannahPos = { x: w * 0.28, y: h * 0.62, r: 74 };
      const cols = 2;
      const rows = Math.ceil(list.length / cols);
      const areaX = w * 0.56;
      const areaW = w * 0.4;
      const cellW = areaW / cols;
      const cellH = Math.min(92, (h - 60) / rows);
      const startY = (h - rows * cellH) / 2 + 12;
      list.forEach((id, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        itemSlots.push({
          id,
          x: areaX + col * cellW + cellW / 2,
          y: startY + row * cellH + cellH / 2,
          size: 68
        });
      });
    }
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = Math.max(280, Math.round(rect.width));
    const ratio = w < 520 ? (step === 1 ? 0.72 : 1.05) : 0.52;
    h = Math.max(240, Math.min(520, Math.round(w * ratio)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.height = h + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeSlots();
  }

  function rr(x, y, bw, bh, r) {
    g.beginPath();
    g.roundRect(x, y, bw, bh, r);
  }

  function drawCloud(x, y, s, dark = false) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.fillStyle = dark ? '#7e93a6' : '#ffffff';
    g.beginPath();
    g.arc(-22, 4, 18, 0, Math.PI * 2);
    g.arc(0, -6, 24, 0, Math.PI * 2);
    g.arc(24, 4, 17, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function drawSun(x, y, r) {
    g.save();
    g.translate(x, y);
    const glow = g.createRadialGradient(0, 0, r * 0.6, 0, 0, r * 1.9);
    glow.addColorStop(0, 'rgba(255,214,102,0.7)');
    glow.addColorStop(1, 'rgba(255,214,102,0)');
    g.fillStyle = glow;
    g.beginPath();
    g.arc(0, 0, r * 1.9, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffd166';
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.fill();
    // smiling face
    g.fillStyle = '#7a4f00';
    g.beginPath();
    g.arc(-r * 0.3, -r * 0.12, r * 0.1, 0, Math.PI * 2);
    g.arc(r * 0.3, -r * 0.12, r * 0.1, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#7a4f00';
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(0, r * 0.06, r * 0.35, 0.2, Math.PI - 0.2);
    g.stroke();
    g.restore();
  }

  function drawScene() {
    const info = getDayInfo(day);
    const wx = info.weather;
    const indoors = isIndoors();

    // Sky gradient
    const sky = g.createLinearGradient(0, 0, 0, h * 0.72);
    if (wx === 'sunny') {
      sky.addColorStop(0, '#8ad4f5');
      sky.addColorStop(1, '#e8f7ff');
    } else if (wx === 'storm') {
      sky.addColorStop(0, '#5a6e82');
      sky.addColorStop(1, '#9ab0c4');
    } else if (wx === 'snow') {
      sky.addColorStop(0, '#c3d9e8');
      sky.addColorStop(1, '#f0f7fb');
    } else if (wx === 'windy') {
      sky.addColorStop(0, '#9fcad9');
      sky.addColorStop(1, '#e7f4f7');
    } else {
      sky.addColorStop(0, '#8faac2');
      sky.addColorStop(1, '#dce7ef');
    }
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h);

    if (flashTimer > 0 && !reducedMotion) {
      g.fillStyle = `rgba(255,255,220,${Math.min(0.65, flashTimer * 2)})`;
      g.fillRect(0, 0, w, h);
    }

    // Sun or clouds
    const drift = reducedMotion ? 0 : Math.sin(time * 0.5) * 14;
    if (wx === 'sunny') {
      drawSun(w * 0.14 + drift * 0.3, h * 0.18, 28);
      drawCloud(w * 0.42 + drift, h * 0.16, 0.75, false);
    } else {
      drawCloud(w * 0.18 + drift, h * 0.16, 0.9, wx === 'storm' || wx === 'rain');
      drawCloud(w * 0.44 - drift * 0.7, h * 0.19, 0.8, wx === 'storm');
      if (wx === 'storm' && (Math.sin(time * 4.5) > 0.85 || flashTimer > 0)) {
        g.fillStyle = '#ffe066';
        g.beginPath();
        g.moveTo(w * 0.34, h * 0.22);
        g.lineTo(w * 0.31, h * 0.33);
        g.lineTo(w * 0.36, h * 0.33);
        g.lineTo(w * 0.33, h * 0.45);
        g.lineTo(w * 0.41, h * 0.3);
        g.lineTo(w * 0.36, h * 0.3);
        g.closePath();
        g.fill();
      }
    }

    // Distant hills
    g.fillStyle = wx === 'snow' ? '#dcebf2' : (wx === 'sunny' ? '#a6d69c' : '#8fb3a8');
    g.beginPath();
    g.moveTo(0, h * 0.76);
    g.quadraticCurveTo(w * 0.25, h * 0.54, w * 0.55, h * 0.7);
    g.quadraticCurveTo(w * 0.82, h * 0.56, w, h * 0.72);
    g.lineTo(w, h);
    g.lineTo(0, h);
    g.closePath();
    g.fill();

    // Ground
    const groundY = w < 520 && itemSlots.length > 0 ? h * 0.52 : h * 0.76;
    g.fillStyle = wx === 'snow' ? '#f2f7fa' : '#96c97f';
    g.fillRect(0, groundY, w, h - groundY);

    // Park swing on sunny Step 1
    if (step === 1 && wx === 'sunny' && phase !== 'guess') {
      const sx = hannahPos.x;
      const sy = hannahPos.y - 68;
      g.strokeStyle = '#6c7a7c';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(sx - 56, hannahPos.y + 52);
      g.lineTo(sx - 34, sy);
      g.lineTo(sx + 34, sy);
      g.lineTo(sx + 56, hannahPos.y + 52);
      g.stroke();
      const sw = reducedMotion ? 0 : Math.sin(time * 2.4) * 14;
      g.strokeStyle = '#555';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(sx - 18, sy);
      g.lineTo(sx - 18 + sw, hannahPos.y + 24);
      g.moveTo(sx + 18, sy);
      g.lineTo(sx + 18 + sw, hannahPos.y + 24);
      g.stroke();
      g.fillStyle = '#d98a4e';
      g.fillRect(sx - 24 + sw, hannahPos.y + 22, 48, 8);
    }

    // House / window when indoors
    if (indoors) {
      const hx = hannahPos.x - 86;
      const hy = hannahPos.y - 98;
      g.fillStyle = '#f8efe4';
      rr(hx, hy, 172, 160, 14);
      g.fill();
      g.strokeStyle = '#c8b49d';
      g.lineWidth = 3;
      g.stroke();
      // Roof
      g.fillStyle = '#cf6a57';
      g.beginPath();
      g.moveTo(hx - 14, hy + 8);
      g.lineTo(hannahPos.x, hy - 42);
      g.lineTo(hx + 186, hy + 8);
      g.closePath();
      g.fill();
      // Window frame behind Hannah
      g.fillStyle = '#d8eef7';
      rr(hannahPos.x - 58, hannahPos.y - 70, 116, 108, 10);
      g.fill();
      g.strokeStyle = '#9b7e64';
      g.lineWidth = 5;
      g.stroke();
    }

    // Draw Hannah
    const shakeX = (hannahShake > 0 && !reducedMotion) ? Math.sin(time * 48) * 6 : 0;
    const swX = (step === 1 && wx === 'sunny' && phase !== 'guess' && !reducedMotion) ? Math.sin(time * 2.4) * 14 : 0;
    drawHannah(hannahPos.x + shakeX + swX, hannahPos.y, indoors);

    // Weather particles
    if (wx === 'rain' || wx === 'storm') {
      g.strokeStyle = 'rgba(70,130,200,0.65)';
      g.lineWidth = 2;
      rainDrops.forEach(d => {
        const px = d.x * w;
        const py = d.y * h;
        g.beginPath();
        g.moveTo(px, py);
        g.lineTo(px - 4, py + 12 * d.s);
        g.stroke();
      });
    } else if (wx === 'snow') {
      g.fillStyle = 'rgba(255,255,255,0.9)';
      snowFlakes.forEach(f => {
        g.beginPath();
        g.arc(f.x * w, f.y * h, f.r, 0, Math.PI * 2);
        g.fill();
      });
    } else if (wx === 'windy') {
      g.strokeStyle = 'rgba(255,255,255,0.75)';
      g.lineWidth = 3;
      g.lineCap = 'round';
      windLines.forEach(l => {
        const px = l.x * w;
        const py = l.y * h;
        g.beginPath();
        g.moveTo(px, py);
        g.lineTo(px + l.l * w, py);
        g.stroke();
      });
    }

    // Prep area panel
    if (itemSlots.length > 0) {
      const isNarrow = w < 520;
      const px = isNarrow ? 10 : w * 0.54;
      const py = isNarrow ? h * 0.54 : 18;
      const pw = isNarrow ? w - 20 : w * 0.43;
      const ph = isNarrow ? h - py - 10 : h - 36;
      g.fillStyle = 'rgba(255,255,255,0.88)';
      rr(px, py, pw, ph, 14);
      g.fill();
      g.strokeStyle = '#d7e6e8';
      g.lineWidth = 2;
      g.stroke();

      g.fillStyle = '#5e7376';
      g.font = 'bold 14px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText(phase === 'guess' ? '先猜猜看喔！' : '拖到漢娜身上', px + pw / 2, py + 20);

      itemSlots.forEach(sl => {
        if (sl.id === dragId) return;
        const it = ITEMS.find(x => x.id === sl.id);
        const already = worn.includes(sl.id);
        const bOff = (bounces[sl.id] > 0 && !reducedMotion) ? Math.sin(time * 45) * 7 : 0;
        drawItemBadge(sl.x + bOff, sl.y + 6, sl.size, it, already, phase === 'guess');
      });
    }

    // Dragged item
    if (dragId) {
      const it = ITEMS.find(x => x.id === dragId);
      drawItemBadge(dragX, dragY, 72, it, false, false);
    }

    // Particles
    particles.forEach(p => {
      g.globalAlpha = Math.max(0, p.life / p.max);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
    });
    g.globalAlpha = 1;

    // Popups
    popups.forEach(pp => {
      const a = Math.max(0, pp.life / pp.max);
      const scale = 1 + (1 - a) * 0.25;
      g.save();
      g.globalAlpha = Math.min(1, a * 1.6);
      g.translate(pp.x, pp.y - (1 - a) * 18);
      g.scale(scale, scale);
      g.font = 'bold 24px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.strokeStyle = '#ffffff';
      g.lineWidth = 5;
      g.strokeText(pp.text, 0, 0);
      g.fillStyle = pp.color;
      g.fillText(pp.text, 0, 0);
      g.restore();
    });
  }

  function drawItemBadge(x, y, size, item, wornFlag, dimmed) {
    g.save();
    g.globalAlpha = dimmed ? 0.45 : (wornFlag ? 0.65 : 1);
    const r = size / 2;
    g.fillStyle = wornFlag ? '#e6f5f7' : '#ffffff';
    g.beginPath();
    rr(x - r, y - r + 4, size, size - 8, 12);
    g.fill();
    g.strokeStyle = wornFlag ? '#1f555c' : '#c6dbde';
    g.lineWidth = 2.5;
    g.stroke();
    g.font = '30px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(item.ico, x, y - 4);
    g.fillStyle = '#1f3436';
    g.font = 'bold 13px system-ui, sans-serif';
    g.fillText(item.label, x, y + 20);
    if (wornFlag) {
      g.fillStyle = '#1f7a4c';
      g.font = 'bold 16px system-ui, sans-serif';
      g.fillText('✓', x + r - 10, y - r + 16);
    }
    g.restore();
  }

  function drawHannah(x, y, indoors) {
    g.save();
    g.translate(x, y);
    // Shadow
    if (!indoors) {
      g.fillStyle = 'rgba(0,0,0,0.12)';
      g.beginPath();
      g.ellipse(0, 52, 28, 8, 0, 0, Math.PI * 2);
      g.fill();
    }
    // Legs
    g.fillStyle = '#3c5a75';
    g.fillRect(-13, 22, 10, 24);
    g.fillRect(3, 22, 10, 24);
    // Boots or shoes
    const hasBoots = worn.includes('boots');
    g.fillStyle = hasBoots ? '#f4c430' : '#4a4a4a';
    rr(-15, 36, 14, hasBoots ? 16 : 10, 4);
    g.fill();
    rr(1, 36, 14, hasBoots ? 16 : 10, 4);
    g.fill();

    // Body / coat
    const hasCoat = worn.includes('coat');
    g.fillStyle = hasCoat ? '#5c8f99' : '#f28b79';
    rr(-20, -14, 40, 40, 12);
    g.fill();

    // Scarf
    if (hasCoat) {
      g.fillStyle = '#e85d5d';
      rr(-20, -16, 40, 10, 5);
      g.fill();
      g.fillRect(6, -12, 9, 22);
    }

    // Head
    g.fillStyle = '#fde0c5';
    g.beginPath();
    g.arc(0, -34, 22, 0, Math.PI * 2);
    g.fill();

    // Hair
    g.fillStyle = '#4a3525';
    g.beginPath();
    g.arc(-18, -32, 9, 0, Math.PI * 2);
    g.arc(18, -32, 9, 0, Math.PI * 2);
    g.fill();

    // Red baseball cap (always Hannah's signature cap, highlighted when worn)
    g.fillStyle = '#d94545';
    g.beginPath();
    g.arc(0, -40, 22, Math.PI, 0);
    g.fill();
    rr(-6, -42, 34, 7, 3);
    g.fill();
    if (worn.includes('cap')) {
      g.strokeStyle = '#ffbe0b';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(0, -40, 23, Math.PI, 0);
      g.stroke();
    }

    // Eyes (blink gently)
    const blink = !reducedMotion && Math.sin(time * 1.1) > 0.96;
    g.fillStyle = '#2d2d2d';
    if (blink) {
      g.fillRect(-10, -34, 6, 2);
      g.fillRect(4, -34, 6, 2);
    } else {
      g.beginPath();
      g.arc(-7, -33, 3, 0, Math.PI * 2);
      g.arc(7, -33, 3, 0, Math.PI * 2);
      g.fill();
    }
    // Smile
    g.strokeStyle = '#7a4b3a';
    g.lineWidth = 2.2;
    g.beginPath();
    if (indoors && getDayInfo(day).weather === 'storm') {
      g.arc(0, -20, 6, Math.PI + 0.3, -0.3);
    } else {
      g.arc(0, -26, 7, 0.2, Math.PI - 0.2);
    }
    g.stroke();

    // Held umbrella
    if (worn.includes('umbrella')) {
      g.strokeStyle = '#555';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(22, 6);
      g.lineTo(22, -74);
      g.stroke();
      g.fillStyle = '#3b82c4';
      g.beginPath();
      g.arc(22, -74, 38, Math.PI, 0);
      g.fill();
    }
    // Held bottle
    if (worn.includes('bottle')) {
      g.font = '24px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText('💧', -30, 6);
    }
    // Held kite
    if (worn.includes('kite')) {
      const sway = reducedMotion ? 0 : Math.sin(time * 3) * 6;
      g.strokeStyle = '#666';
      g.lineWidth = 1.8;
      g.beginPath();
      g.moveTo(20, 4);
      g.lineTo(54 + sway, -68);
      g.stroke();
      g.font = '28px system-ui, sans-serif';
      g.fillText('🪁', 54 + sway, -68);
    }
    g.restore();
  }

  function tick(dt) {
    const sec = dt / 1000;
    time += sec;
    if (flashTimer > 0) flashTimer = Math.max(0, flashTimer - sec);
    if (hannahShake > 0) hannahShake = Math.max(0, hannahShake - sec);
    Object.keys(bounces).forEach(k => {
      bounces[k] -= sec;
      if (bounces[k] <= 0) delete bounces[k];
    });
    rainDrops.forEach(d => {
      d.y += sec * 0.85 * d.s;
      d.x -= sec * 0.14;
      if (d.y > 1) { d.y = -0.05; d.x = Math.random(); }
      if (d.x < 0) d.x = 1;
    });
    snowFlakes.forEach(f => {
      f.y += sec * 0.14;
      f.x += Math.sin(time + f.p) * sec * 0.04;
      if (f.y > 1) { f.y = -0.04; f.x = Math.random(); }
    });
    windLines.forEach(l => {
      l.x += sec * 0.55;
      if (l.x > 1.1) { l.x = -0.2; l.y = 0.1 + Math.random() * 0.55; }
    });
    particles.forEach(p => {
      p.x += p.vx * sec;
      p.y += p.vy * sec;
      p.vy += 120 * sec;
      p.life -= sec;
    });
    particles = particles.filter(p => p.life > 0);
    popups.forEach(pp => { pp.life -= sec; });
    popups = popups.filter(pp => pp.life > 0);
    drawScene();
  }

  function getPtr(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  canvas.addEventListener('pointerdown', e => {
    if (step === 1 || phase === 'guess') return;
    const p = getPtr(e);
    const hit = itemSlots.find(s => Math.abs(p.x - s.x) <= s.size * 0.58 && Math.abs(p.y - s.y) <= s.size * 0.58);
    if (hit) {
      dragId = hit.id;
      dragX = p.x;
      dragY = p.y;
      dragOffX = hit.x - p.x;
      dragOffY = hit.y - p.y;
      canvas.setPointerCapture(e.pointerId);
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', e => {
    if (!dragId) return;
    const p = getPtr(e);
    dragX = p.x + dragOffX;
    dragY = p.y + dragOffY;
  }, { signal: ctx.signal });

  canvas.addEventListener('pointerup', e => {
    if (!dragId) return;
    const p = getPtr(e);
    const id = dragId;
    dragId = null;
    try { canvas.releasePointerCapture(e.pointerId); } catch {}
    const dist = Math.hypot(p.x - hannahPos.x, p.y - (hannahPos.y - 10));
    if (dist <= hannahPos.r + 36) {
      tryWear(id, p.x, p.y);
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointercancel', () => { dragId = null; }, { signal: ctx.signal });

  canvas.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (phase !== 'guess') {
        e.preventDefault();
        runDemo();
      }
    }
  }, { signal: ctx.signal });

  tabBtns.forEach(b => b.addEventListener('click', () => setStep(Number(b.dataset.step)), { signal: ctx.signal }));
  prevBtn.addEventListener('click', () => setStep(step - 1), { signal: ctx.signal });
  nextBtn.addEventListener('click', () => setStep(step + 1), { signal: ctx.signal });
  $('[data-action="demo"]').addEventListener('click', () => runDemo(), { signal: ctx.signal });
  $('[data-action="retry"]').addEventListener('click', () => {
    phase = 'guess';
    guess = null;
    worn = [];
    dragId = null;
    if (step === 1) day = 3;
    if (step === 2) day = 1;
    if (step === 3) day = 5;
    renderUI();
  }, { signal: ctx.signal });
  muteBtn.addEventListener('click', () => {
    if (ctx && ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      renderUI();
    }
  }, { signal: ctx.signal });

  function reset() {
    setStep(1);
  }

  function destroy() {
    ro.disconnect();
    activeAudio.forEach(o => { try { o.stop(); } catch {} });
    activeAudio = [];
  }

  buildCards();
  buildDayOps();
  const ro = new ResizeObserver(() => resize());
  ro.observe(labEl);

  if (ctx && ctx.shot === 'poster') {
    step = 2;
    guess = 'umbrella';
    day = 1;
    worn = ['umbrella', 'boots'];
    phase = 'done';
  }
  resize();
  renderUI();
  ctx.onTick(tick);

  (window.__labs ||= {})['L3_forecast'] = {
    setStep(n) { setStep(n); },
    setParam(k, v) {
      if (k === 'day') { day = Math.max(1, Math.min(5, Number(v) || 1)); worn = []; renderUI(); }
      if (k === 'phase') { phase = String(v); renderUI(); }
    },
    run() { runDemo(); },
    state() {
      const info = getDayInfo(day);
      return { step, phase, guess, day, weather: info.weather, worn: [...worn], indoors: isIndoors() };
    }
  };

  return { reset, destroy };
}
