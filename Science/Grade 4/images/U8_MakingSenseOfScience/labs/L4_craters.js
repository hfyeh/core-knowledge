export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--bd:#d7e6e8;--ink:#1f3436;--sub:#5e7376;--pri:#1f555c;--pri-l:#e6f5f7;--acc:#f2a28a;--r:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--bd);border-radius:var(--r);padding:12px;max-width:800px;margin:0 auto;box-sizing:border-box;overflow-x:hidden;font-size:15px;line-height:1.5}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex-wrap:nowrap;gap:6px;flex:1;min-width:0}.lab .ck-ui-tab{min-height:44px;padding:6px 10px;white-space:nowrap;flex:1}.lab .ck-ui-icon{min-width:44px;min-height:44px;flex:0 0 44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{display:grid;grid-template-columns:1.45fr 1fr;gap:10px;margin-bottom:10px;align-items:stretch}.lab-cv-wrap{background:var(--card);border:1px solid var(--bd);border-radius:var(--r);overflow:hidden;display:flex;align-items:center;justify-content:center}.lab canvas{display:block;width:100%;touch-action:none;outline:none}.lab-side{background:var(--card);border:1px solid var(--bd);border-radius:var(--r);padding:10px;display:flex;flex-direction:column;gap:8px}.lab-sec-hd{font-weight:700;font-size:14px;color:var(--pri);display:flex;justify-content:space-between;align-items:center}.lab-tbl{width:100%;border-collapse:collapse;font-size:14px;text-align:center}.lab-tbl th,.lab-tbl td{border:1px solid var(--bd);padding:5px 6px}.lab-tbl th{background:var(--pri-l);color:var(--pri);font-weight:700}.lab-tbl td.is-cur{background:#fff3eb;font-weight:700}.lab-chart{display:none;flex-direction:column;gap:4px;margin-top:2px}.lab-chart.is-show{display:flex}.lab-chart canvas{width:100%;height:148px;border-radius:8px;background:#f9fcfc;border:1px solid var(--bd)}.lab-bottom{display:grid;grid-template-columns:1.45fr 1fr;gap:10px;margin-bottom:10px}.lab-card{background:var(--card);border:1px solid var(--bd);border-radius:var(--r);padding:12px;display:flex;flex-direction:column;gap:8px}.lab-q{font-weight:700;font-size:16px;margin:0}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-choice{min-height:44px;flex:1 1 auto;white-space:nowrap}.lab-res{margin:0;font-size:15px}.lab-quote{margin:0;padding:8px 10px;background:var(--pri-l);border-left:4px solid var(--pri);border-radius:8px;font-size:14px}.lab-ctrl-row{display:flex;flex-wrap:wrap;gap:8px}.lab .ck-ui-op,.lab .ck-ui-sec{min-height:44px;flex:1 1 auto;white-space:nowrap}.lab .ck-ui-nav{display:flex;justify-content:flex-end;gap:8px;width:100%}.lab .ck-ui-prev,.lab .ck-ui-next{min-height:44px;white-space:nowrap}.lab-hide{display:none !important}@media (max-width:559px){.lab{padding:8px}.lab-stage,.lab-bottom{grid-template-columns:1fr}}@media (max-width:520px){.lab .ck-ui-tab{font-size:12px;padding:4px 6px}.lab-choices,.lab-ctrl-row{flex-wrap:nowrap}.lab .ck-ui-choice,.lab .ck-ui-op,.lab .ck-ui-sec{padding:6px 8px;font-size:14px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\">① 改變高度</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\">② 換一顆球</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\">③ 畫成統計圖</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"切換音效\" title=\"切換音效\">🔊</button></div><div class=\"lab-stage\"><div class=\"lab-cv-wrap\"><canvas class=\"lab-cv\" tabindex=\"0\" aria-label=\"模擬撞擊坑實驗場景，可用上下方向鍵調整高度，空白鍵放手落球\"></canvas></div><div class=\"lab-side\"><div class=\"lab-sec-hd\"><span>實驗記錄表（坑寬：公分）</span><span class=\"lab-prog\">0 / 10 格</span></div><table class=\"lab-tbl\"><thead><tr><th>落球高度</th><th>網球</th><th>高爾夫球</th></tr></thead><tbody><tr><td>10 公分</td><td data-cell=\"tennis-10\">—</td><td data-cell=\"golf-10\">—</td></tr><tr><td>20 公分</td><td data-cell=\"tennis-20\">—</td><td data-cell=\"golf-20\">—</td></tr><tr><td>30 公分</td><td data-cell=\"tennis-30\">—</td><td data-cell=\"golf-30\">—</td></tr><tr><td>40 公分</td><td data-cell=\"tennis-40\">—</td><td data-cell=\"golf-40\">—</td></tr><tr><td>50 公分</td><td data-cell=\"tennis-50\">—</td><td data-cell=\"golf-50\">—</td></tr></tbody></table><div class=\"lab-chart\"><div class=\"lab-sec-hd\"><span>撞擊坑寬度統計圖</span><span>■ 網球  ■ 高爾夫球</span></div><canvas class=\"lab-chart-cv\" aria-label=\"撞擊坑寬度長條統計圖\"></canvas></div></div></div><div class=\"lab-bottom\"><div class=\"lab-card\"><p class=\"lab-q\"></p><div class=\"lab-choices\"></div><p class=\"lab-res lab-hide\"></p><p class=\"lab-quote lab-hide\"></p></div><div class=\"lab-card lab-ctrl\"><div class=\"lab-ctrl-row lab-ball-row\"><button type=\"button\" class=\"ck-ui-op is-on\" data-ball=\"tennis\">🎾 網球</button><button type=\"button\" class=\"ck-ui-op\" data-ball=\"golf\">⚪ 高爾夫球</button></div><div class=\"lab-ctrl-row lab-op-row\"><button type=\"button\" class=\"ck-ui-op\" data-act=\"drop\">放手</button><button type=\"button\" class=\"ck-ui-op\" data-act=\"demo\">示範</button></div><div class=\"lab-ctrl-row lab-sec-row\"><button type=\"button\" class=\"ck-ui-sec\" data-act=\"smooth\">抹平粉面</button><button type=\"button\" class=\"ck-ui-sec\" data-act=\"retry\">再試一次</button></div></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" disabled>← 上一步</button><button type=\"button\" class=\"ck-ui-next\">下一步 →</button></div></div>";
export function mount(root, ctx) {
  const $ = s => root.querySelector(s);
  const $$ = s => [...root.querySelectorAll(s)];
  const model = {
    tennis: { 10: 6, 20: 7, 30: 8, 40: 9, 50: 10 },
    golf: { 10: 3, 20: 4, 30: 5, 40: 5.5, 50: 6 }
  };
  const heights = [10, 20, 30, 40, 50];
  const steps = {
    1: {
      q: '先猜一猜：球從越高的地方掉下來，撞擊坑會怎樣？',
      choices: ['🔍 越大', '🔎 越小', '➖ 一樣'],
      ans: 0,
      playHint: '把網球拖到 10～50 公分各放手一次，觀察坑的寬度！',
      resOk: '你猜對了！掉得越高，坑越寬！高度是操作變因，坑的寬度是應變變因。',
      resNo: '看看記錄表！其實掉得越高，坑越寬！高度是操作變因，坑的寬度是應變變因。',
      quote: '課本說：「操作變因是落球的高度……隨著掉落高度的增加，撞擊坑的深度和寬度也都隨之增加。」'
    },
    2: {
      q: '先猜一猜：高爾夫球比網球小，撞擊坑會怎樣？',
      choices: ['⭕ 比較大', '🔸 比較小', '➖ 一樣'],
      ans: 1,
      playHint: '換成高爾夫球，在 10～50 公分五個高度各掉一次吧！',
      resOk: '猜對囉！高爾夫球的坑比較小，但一樣是越高越寬。',
      resNo: '比一比兩欄數字！高爾夫球的坑比較小，但一樣是越高越寬。',
      quote: '課本說：「對於這兩種球來說……網球形成的撞擊坑比高爾夫球形成的更大。」'
    },
    3: {
      q: '先猜一猜：從統計圖上看，哪一組撞擊坑最大？',
      choices: ['🎾 網球從 50 公分', '⚪ 高爾夫球從 50 公分', '🎾 網球從 10 公分'],
      ans: 0,
      playHint: '觀察長條圖一根一根長出來，比較各組高度！',
      resOk: '完全正確！統計圖讓規律一眼就看出來。這就是科學報告「結果」的部分！',
      resNo: '看最高的長條！網球從 50 公分最大。統計圖讓規律一眼就看出來，這就是「結果」！',
      quote: '課本說：「把資料記在表裡、畫成圖，就能看出規律。」'
    }
  };

  const reduceMotion = false;
  const cv = $('.lab-cv');
  const g = cv.getContext('2d');
  const chartCv = $('.lab-chart-cv');
  const cg = chartCv.getContext('2d');

  const st = {
    step: 1,
    phase: 'guess',
    guess: null,
    ball: 'tennis',
    height: 30,
    table: {},
    crater: null, // { ball, h, w }
    recent: [], // max 3 { ball, h, w }
    anim: null, // { y, vy, startH }
    dragging: false,
    dragY: null,
    particles: [],
    pop: null, // { text, x, y, t }
    demoQueue: [],
    chartProg: 0,
    time: 0,
    lastCell: null
  };

  let cw = 460, ch = 260;

  function playSound(ball, h) {
    const ac = ctx.audio && ctx.audio.context;
    if (!ac || !ctx.audio.enabled) return;
    try {
      if (ac.state === 'suspended') ac.resume();
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      const ratio = h / 50;
      osc.type = ball === 'tennis' ? 'triangle' : 'sine';
      const f0 = (ball === 'tennis' ? 140 : 210) + ratio * 60;
      osc.frequency.setValueAtTime(f0, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.18);
      const vol = (ball === 'tennis' ? 0.22 : 0.14) * (0.5 + 0.5 * ratio);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.21);
    } catch (_) {}
  }

  function layoutMetrics() {
    const pad = cw < 400 ? 12 : 18;
    const tableY = ch * 0.78;
    const trayH = ch * 0.16;
    const trayY = tableY - trayH;
    const trayX = cw * 0.24;
    const trayW = cw * 0.68;
    const rulerX = cw * 0.13;
    const y0 = trayY;
    const y50 = Math.max(38, ch * 0.14);
    return { pad, tableY, trayX, trayY, trayW, trayH, rulerX, y0, y50 };
  }

  function hToY(h, m = layoutMetrics()) {
    return m.y0 - (h / 50) * (m.y0 - m.y50);
  }

  function yToH(y, m = layoutMetrics()) {
    const raw = ((m.y0 - y) / (m.y0 - m.y50)) * 50;
    let best = 10, bd = 999;
    for (const v of heights) {
      const d = Math.abs(raw - v);
      if (d < bd) { bd = d; best = v; }
    }
    return best;
  }

  function spawnParticles(x, y, count) {
    if (reduceMotion) count = Math.min(4, count);
    for (let i = 0; i < count; i++) {
      const a = -Math.PI * (0.1 + 0.8 * Math.random());
      const sp = 40 + Math.random() * 110;
      st.particles.push({
        x: x + (Math.random() - 0.5) * 20,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 20,
        r: 2 + Math.random() * 3,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7
      });
    }
  }

  function recordDrop(ball, h) {
    const w = model[ball][h];
    const key = `${ball}-${h}`;
    st.table[key] = w;
    st.lastCell = key;
    st.crater = { ball, h, w };
    st.recent = [{ ball, h, w }, ...st.recent.filter(it => !(it.ball === ball && it.h === h))].slice(0, 3);
    const m = layoutMetrics();
    spawnParticles(m.trayX + m.trayW * 0.52, m.trayY, ball === 'tennis' ? 16 : 10);
    st.pop = { text: '噗！', x: m.trayX + m.trayW * 0.52, y: m.trayY - 18, t: 0 };
    playSound(ball, h);
    updateTableUI();
    checkStepComplete();
  }

  function checkStepComplete() {
    if (st.step === 1 && heights.every(h => st.table[`tennis-${h}`] != null)) {
      st.phase = 'result';
      st.demoQueue = [];
      syncUI();
    } else if (st.step === 2 && heights.every(h => st.table[`golf-${h}`] != null)) {
      st.phase = 'result';
      st.demoQueue = [];
      syncUI();
    }
  }

  function startDrop(h = st.height) {
    if (st.phase === 'guess' || st.step === 3) return;
    st.height = h;
    st.crater = null;
    const m = layoutMetrics();
    st.anim = { y: hToY(h, m), vy: 40 + h * 2.5, startH: h };
    syncUI();
  }

  function runDemo() {
    if (st.phase === 'guess') return;
    if (st.step === 1) {
      st.ball = 'tennis';
      const missing = heights.filter(h => st.table[`tennis-${h}`] == null);
      st.demoQueue = missing.length ? missing : [...heights];
      st.anim = null;
      startDrop(st.demoQueue.shift());
    } else if (st.step === 2) {
      st.ball = 'golf';
      const missing = heights.filter(h => st.table[`golf-${h}`] == null);
      st.demoQueue = missing.length ? missing : [...heights];
      st.anim = null;
      startDrop(st.demoQueue.shift());
    } else if (st.step === 3) {
      ensureAllData();
      st.chartProg = 1;
      st.phase = 'result';
      syncUI();
    }
  }

  function ensureAllData() {
    for (const b of ['tennis', 'golf']) {
      for (const h of heights) {
        if (st.table[`${b}-${h}`] == null) st.table[`${b}-${h}`] = model[b][h];
      }
    }
    updateTableUI();
  }

  function updateTableUI() {
    let count = 0;
    $$('[data-cell]').forEach(td => {
      const k = td.dataset.cell;
      const v = st.table[k];
      td.textContent = v != null ? `${v}` : '—';
      td.classList.toggle('is-cur', k === st.lastCell);
      if (v != null) count++;
    });
    $('.lab-prog').textContent = `${count} / 10 格`;
  }

  function syncUI() {
    const cfg = steps[st.step];
    $$('.ck-ui-tab').forEach(b => b.classList.toggle('is-active', Number(b.dataset.step) === st.step));
    $('.ck-ui-prev').disabled = st.step === 1;
    $('.ck-ui-next').disabled = st.step === 3;

    // Message card
    $('.lab-q').textContent = cfg.q;
    const chBox = $('.lab-choices');
    chBox.innerHTML = '';
    cfg.choices.forEach((label, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (st.guess === idx ? ' is-selected' : '');
      btn.textContent = label;
      btn.addEventListener('click', () => {
        st.guess = idx;
        if (st.phase === 'guess') {
          st.phase = 'play';
          if (st.step === 3) {
            ensureAllData();
            st.chartProg = reduceMotion ? 1 : 0.02;
            if (reduceMotion) st.phase = 'result';
          }
        }
        syncUI();
      }, { signal: ctx.signal });
      chBox.appendChild(btn);
    });

    const resEl = $('.lab-res');
    const qEl = $('.lab-quote');
    if (st.phase === 'guess') {
      resEl.classList.add('lab-hide');
      qEl.classList.add('lab-hide');
    } else if (st.phase === 'play') {
      resEl.classList.remove('lab-hide');
      resEl.textContent = cfg.playHint;
      qEl.classList.add('lab-hide');
    } else {
      resEl.classList.remove('lab-hide');
      resEl.textContent = st.guess === cfg.ans ? cfg.resOk : cfg.resNo;
      qEl.classList.remove('lab-hide');
      qEl.textContent = cfg.quote;
    }

    // Control card visibility
    const ctrl = $('.lab-ctrl');
    ctrl.classList.toggle('lab-hide', st.phase === 'guess');
    $('.lab-ball-row').classList.toggle('lab-hide', st.step === 3);
    $('[data-act="drop"]').classList.toggle('lab-hide', st.step === 3);
    $('[data-act="smooth"]').classList.toggle('lab-hide', st.step === 3);

    $$('[data-ball]').forEach(b => b.classList.toggle('is-on', b.dataset.ball === st.ball));
    $('.lab-chart').classList.toggle('is-show', st.step === 3);
    if (st.step === 3) drawChart();
  }

  function setStep(n) {
    st.step = Math.max(1, Math.min(3, Number(n) || 1));
    st.phase = 'guess';
    st.guess = null;
    st.anim = null;
    st.demoQueue = [];
    if (st.step === 1) st.ball = 'tennis';
    if (st.step === 2) st.ball = 'golf';
    if (st.step === 3) st.chartProg = 0;
    syncUI();
  }

  function reset() {
    st.table = {};
    st.crater = null;
    st.recent = [];
    st.anim = null;
    st.demoQueue = [];
    st.particles = [];
    st.pop = null;
    st.height = 30;
    st.lastCell = null;
    updateTableUI();
    setStep(1);
  }

  // Drawing helpers
  function drawBall(ctx2, x, y, type, scale = 1) {
    const r = (type === 'tennis' ? 16 : 11) * scale;
    ctx2.save();
    ctx2.translate(x, y);
    const grad = ctx2.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
    if (type === 'tennis') {
      grad.addColorStop(0, '#e3f768');
      grad.addColorStop(0.75, '#b6d42a');
      grad.addColorStop(1, '#7d9912');
    } else {
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.75, '#e8eef0');
      grad.addColorStop(1, '#b5c2c7');
    }
    ctx2.fillStyle = grad;
    ctx2.beginPath();
    ctx2.arc(0, 0, r, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.strokeStyle = type === 'tennis' ? '#6b8210' : '#9aa8ad';
    ctx2.lineWidth = 1.2;
    ctx2.stroke();

    if (type === 'tennis') {
      ctx2.strokeStyle = 'rgba(255,255,255,0.88)';
      ctx2.lineWidth = 1.8 * scale;
      ctx2.beginPath();
      ctx2.arc(-r * 0.55, 0, r * 0.72, -0.85, 0.85);
      ctx2.stroke();
      ctx2.beginPath();
      ctx2.arc(r * 0.55, 0, r * 0.72, Math.PI - 0.85, Math.PI + 0.85);
      ctx2.stroke();
    } else {
      ctx2.fillStyle = 'rgba(130,145,150,0.32)';
      for (const [dx, dy] of [[-4, -3], [2, -4], [-2, 3], [4, 2], [0, 0]]) {
        ctx2.beginPath();
        ctx2.arc(dx * scale, dy * scale, 1.3 * scale, 0, Math.PI * 2);
        ctx2.fill();
      }
    }
    ctx2.restore();
  }

  function drawScene() {
    const m = layoutMetrics();
    g.clearRect(0, 0, cw, ch);

    // Classroom background
    const wall = g.createLinearGradient(0, 0, 0, m.tableY);
    wall.addColorStop(0, '#eaf4f6');
    wall.addColorStop(1, '#f7fbfb');
    g.fillStyle = wall;
    g.fillRect(0, 0, cw, m.tableY);

    // Soft window & sunbeam
    g.fillStyle = 'rgba(255,255,255,0.72)';
    g.fillRect(cw * 0.04, 14, cw * 0.22, ch * 0.36);
    g.strokeStyle = '#cbe0e3';
    g.lineWidth = 2;
    g.strokeRect(cw * 0.04, 14, cw * 0.22, ch * 0.36);
    g.beginPath();
    g.moveTo(cw * 0.15, 14);
    g.lineTo(cw * 0.15, 14 + ch * 0.36);
    g.moveTo(cw * 0.04, 14 + ch * 0.18);
    g.lineTo(cw * 0.26, 14 + ch * 0.18);
    g.stroke();

    // Floating dust motes (breathing)
    if (!reduceMotion) {
      g.fillStyle = 'rgba(255,220,130,0.45)';
      for (let i = 0; i < 6; i++) {
        const dx = cw * (0.08 + i * 0.04) + Math.sin(st.time * 0.8 + i) * 6;
        const dy = 35 + i * 18 + Math.cos(st.time * 0.6 + i) * 5;
        g.beginPath();
        g.arc(dx, dy, 2, 0, Math.PI * 2);
        g.fill();
      }
    }

    // Wooden desk
    const desk = g.createLinearGradient(0, m.tableY, 0, ch);
    desk.addColorStop(0, '#d8a673');
    desk.addColorStop(1, '#b8824e');
    g.fillStyle = desk;
    g.fillRect(0, m.tableY, cw, ch - m.tableY);
    g.fillStyle = '#9c6a3b';
    g.fillRect(0, m.tableY, cw, 3);

    // Ruler (0-50 cm)
    const rW = cw < 400 ? 28 : 34;
    const rTop = m.y50 - 14;
    const rBot = m.y0 + 4;
    g.fillStyle = '#fff8dc';
    g.strokeStyle = '#9e8b56';
    g.lineWidth = 1.5;
    g.beginPath();
    g.roundRect(m.rulerX - rW / 2, rTop, rW, rBot - rTop, 5);
    g.fill();
    g.stroke();

    g.fillStyle = '#3a331e';
    g.font = 'bold 13px system-ui, sans-serif';
    g.textAlign = 'right';
    g.textBaseline = 'middle';
    for (let cm = 0; cm <= 50; cm += 5) {
      const yy = hToY(cm, m);
      const major = cm % 10 === 0;
      g.beginPath();
      g.moveTo(m.rulerX + rW / 2 - (major ? 10 : 5), yy);
      g.lineTo(m.rulerX + rW / 2, yy);
      g.stroke();
      if (major) g.fillText(String(cm), m.rulerX + rW / 2 - 12, yy);
    }
    g.textAlign = 'center';
    g.fillText('公分', m.rulerX, rTop - 9);

    // Cornstarch tray (side cross-section)
    const cx = m.trayX + m.trayW * 0.52;
    g.fillStyle = '#f9efc2';
    g.beginPath();
    g.moveTo(m.trayX, m.trayY);
    if (st.crater) {
      const pxW = st.crater.w * (m.trayW / 18);
      const depth = Math.min(m.trayH * 0.62, 6 + st.crater.w * 1.6);
      g.lineTo(cx - pxW / 2 - 5, m.trayY);
      g.quadraticCurveTo(cx - pxW / 2, m.trayY - 3, cx - pxW * 0.35, m.trayY + depth * 0.65);
      g.quadraticCurveTo(cx, m.trayY + depth * 1.15, cx + pxW * 0.35, m.trayY + depth * 0.65);
      g.quadraticCurveTo(cx + pxW / 2, m.trayY - 3, cx + pxW / 2 + 5, m.trayY);
    }
    g.lineTo(m.trayX + m.trayW, m.trayY);
    g.lineTo(m.trayX + m.trayW, m.tableY);
    g.lineTo(m.trayX, m.tableY);
    g.closePath();
    g.fill();

    // Subtle cornstarch speckles
    g.fillStyle = 'rgba(195,175,110,0.28)';
    for (let i = 0; i < 18; i++) {
      const sx = m.trayX + 12 + ((i * 37) % Math.max(20, m.trayW - 24));
      const sy = m.trayY + 8 + ((i * 19) % Math.max(10, m.trayH - 12));
      g.fillRect(sx, sy, 2, 2);
    }

    // Tray walls
    g.strokeStyle = '#5c7c80';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(m.trayX, m.trayY - 6);
    g.lineTo(m.trayX, m.tableY);
    g.lineTo(m.trayX + m.trayW, m.tableY);
    g.lineTo(m.trayX + m.trayW, m.trayY - 6);
    g.stroke();

    // Crater width mini ruler & label
    if (st.crater) {
      const pxW = st.crater.w * (m.trayW / 18);
      const ry = m.trayY + m.trayH * 0.42;
      g.strokeStyle = '#1f555c';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(cx - pxW / 2, ry - 5);
      g.lineTo(cx - pxW / 2, ry + 5);
      g.moveTo(cx + pxW / 2, ry - 5);
      g.lineTo(cx + pxW / 2, ry + 5);
      g.moveTo(cx - pxW / 2, ry);
      g.lineTo(cx + pxW / 2, ry);
      g.stroke();

      const lbl = `寬 ${st.crater.w} 公分`;
      g.font = 'bold 14px system-ui, sans-serif';
      const tw = g.measureText(lbl).width + 14;
      const bx = Math.min(cw - tw - 6, Math.max(m.trayX, cx - tw / 2));
      const by = m.tableY + 6;
      g.fillStyle = '#1f555c';
      g.beginPath();
      g.roundRect(bx, by, tw, 24, 8);
      g.fill();
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(lbl, bx + tw / 2, by + 12);
    }

    // Top-view inset (up to 3 recent craters)
    if (st.recent.length > 0) {
      const boxW = cw < 400 ? 118 : 148;
      const boxH = cw < 400 ? 64 : 74;
      const bx = cw - boxW - 10;
      const by = 10;
      g.fillStyle = 'rgba(255,255,255,0.92)';
      g.strokeStyle = '#b9d4d8';
      g.lineWidth = 1.5;
      g.beginPath();
      g.roundRect(bx, by, boxW, boxH, 10);
      g.fill();
      g.stroke();

      g.fillStyle = '#1f555c';
      g.font = 'bold 13px system-ui, sans-serif';
      g.textAlign = 'left';
      g.textBaseline = 'top';
      g.fillText('俯視放大（最近紀錄）', bx + 8, by + 6);

      const n = st.recent.length;
      st.recent.forEach((it, idx) => {
        const ix = bx + (boxW / (n + 1)) * (idx + 1);
        const iy = by + boxH * 0.56;
        const rr = 4 + it.w * 1.15;
        g.fillStyle = '#f7eab2';
        g.beginPath();
        g.arc(ix, iy, rr + 2, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = it.ball === 'tennis' ? '#d9c579' : '#cbb872';
        g.beginPath();
        g.arc(ix, iy, rr, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#1f3436';
        g.font = '13px system-ui, sans-serif';
        g.textAlign = 'center';
        g.fillText(`${it.h}`, ix, by + boxH - 16);
      });
    }

    // Ball & height guide
    if (st.step !== 3) {
      const by = st.anim ? st.anim.y : (st.dragging && st.dragY != null ? st.dragY : hToY(st.height, m));
      // Dashed line to ruler
      g.save();
      g.setLineDash([4, 4]);
      g.strokeStyle = 'rgba(31,85,92,0.45)';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(m.rulerX + rW / 2 + 2, by);
      g.lineTo(cx, by);
      g.stroke();
      g.restore();

      // Speed lines while falling
      if (st.anim) {
        const len = 14 + st.anim.startH * 0.9;
        g.strokeStyle = 'rgba(31,85,92,0.35)';
        g.lineWidth = 2;
        for (const dx of [-8, 0, 8]) {
          g.beginPath();
          g.moveTo(cx + dx, by - 16);
          g.lineTo(cx + dx, by - 16 - len);
          g.stroke();
        }
      }

      drawBall(g, cx, by, st.ball);

      // Height badge next to ball
      if (!st.anim) {
        const hTxt = `${st.height} 公分`;
        g.font = 'bold 14px system-ui, sans-serif';
        const hw = g.measureText(hTxt).width + 12;
        const hx = Math.min(cw - hw - 6, cx + 22);
        g.fillStyle = '#e6f5f7';
        g.strokeStyle = '#1f555c';
        g.lineWidth = 1.2;
        g.beginPath();
        g.roundRect(hx, by - 13, hw, 26, 7);
        g.fill();
        g.stroke();
        g.fillStyle = '#1f555c';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(hTxt, hx + hw / 2, by);
      }
    }

    // Particles
    for (const p of st.particles) {
      g.fillStyle = `rgba(250, 238, 185, ${Math.max(0, p.life / p.maxLife)})`;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
    }

    // Onomatopoeia pop
    if (st.pop) {
      const a = Math.max(0, 1 - st.pop.t / 0.65);
      const sc = 0.8 + Math.sin(Math.min(1, st.pop.t / 0.25) * Math.PI * 0.5) * 0.45;
      g.save();
      g.translate(st.pop.x, st.pop.y - st.pop.t * 26);
      g.scale(sc, sc);
      g.font = 'bold 20px system-ui, sans-serif';
      g.fillStyle = `rgba(217, 83, 47, ${a})`;
      g.strokeStyle = `rgba(255, 255, 255, ${a})`;
      g.lineWidth = 4;
      g.textAlign = 'center';
      g.strokeText(st.pop.text, 0, 0);
      g.fillText(st.pop.text, 0, 0);
      g.restore();
    }
  }

  function drawChart() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = chartCv.getBoundingClientRect();
    const w = Math.max(240, rect.width || 280);
    const h = 148;
    chartCv.width = w * dpr;
    chartCv.height = h * dpr;
    cg.setTransform(dpr, 0, 0, dpr, 0, 0);
    cg.clearRect(0, 0, w, h);

    const padL = 32, padR = 10, padT = 14, padB = 26;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    // Grid & Y labels (0, 5, 10 cm)
    cg.strokeStyle = '#d7e6e8';
    cg.fillStyle = '#5e7376';
    cg.font = '13px system-ui, sans-serif';
    cg.textAlign = 'right';
    cg.textBaseline = 'middle';
    for (const v of [0, 5, 10]) {
      const yy = padT + plotH - (v / 11) * plotH;
      cg.beginPath();
      cg.moveTo(padL, yy);
      cg.lineTo(w - padR, yy);
      cg.stroke();
      cg.fillText(String(v), padL - 5, yy);
    }

    const totalBars = 10;
    const groupW = plotW / heights.length;
    const barW = Math.min(18, groupW * 0.34);

    heights.forEach((cm, i) => {
      const gx = padL + groupW * (i + 0.5);
      cg.fillStyle = '#1f3436';
      cg.textAlign = 'center';
      cg.textBaseline = 'top';
      cg.fillText(`${cm}`, gx, padT + plotH + 6);

      ['tennis', 'golf'].forEach((b, bi) => {
        const idx = i * 2 + bi;
        const p = Math.max(0, Math.min(1, st.chartProg * totalBars - idx));
        const val = st.table[`${b}-${cm}`] ?? model[b][cm];
        const bh = (val / 11) * plotH * p;
        const bx = gx + (bi === 0 ? -barW - 2 : 2);
        const by = padT + plotH - bh;
        cg.fillStyle = b === 'tennis' ? '#8ab81d' : '#1f555c';
        cg.beginPath();
        cg.roundRect(bx, by, barW, bh, [4, 4, 0, 0]);
        cg.fill();
      });
    });
  }

  // Pointer drag on canvas
  function getPos(e) {
    const r = cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  cv.addEventListener('pointerdown', e => {
    if (st.phase === 'guess' || st.step === 3 || st.anim) return;
    const p = getPos(e);
    const m = layoutMetrics();
    const cx = m.trayX + m.trayW * 0.52;
    const by = hToY(st.height, m);
    if (Math.hypot(p.x - cx, p.y - by) < 42 || Math.abs(p.x - m.rulerX) < 32) {
      st.dragging = true;
      st.dragY = Math.max(m.y50, Math.min(hToY(10, m), p.y));
      st.height = yToH(st.dragY, m);
      cv.setPointerCapture(e.pointerId);
    }
  }, { signal: ctx.signal });

  cv.addEventListener('pointermove', e => {
    if (!st.dragging) return;
    const p = getPos(e);
    const m = layoutMetrics();
    st.dragY = Math.max(m.y50, Math.min(hToY(10, m), p.y));
    st.height = yToH(st.dragY, m);
  }, { signal: ctx.signal });

  const endDrag = e => {
    if (!st.dragging) return;
    st.dragging = false;
    st.dragY = null;
    if (cv.hasPointerCapture(e.pointerId)) cv.releasePointerCapture(e.pointerId);
    startDrop(st.height);
  };
  cv.addEventListener('pointerup', endDrag, { signal: ctx.signal });
  cv.addEventListener('pointercancel', endDrag, { signal: ctx.signal });

  // Keyboard support
  cv.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (st.phase === 'guess' || st.step === 3 || st.anim) return;
      const idx = heights.indexOf(st.height);
      const next = idx + (e.key === 'ArrowUp' ? 1 : -1);
      if (next >= 0 && next < heights.length) st.height = heights[next];
    } else if (e.key === ' ') {
      e.preventDefault();
      if (st.phase !== 'guess' && st.step !== 3 && !st.anim) startDrop(st.height);
    } else if (e.key === 't' || e.key === 'T') {
      if (st.phase !== 'guess' && st.step !== 3) { st.ball = 'tennis'; syncUI(); }
    } else if (e.key === 'g' || e.key === 'G') {
      if (st.phase !== 'guess' && st.step !== 3) { st.ball = 'golf'; syncUI(); }
    } else if (e.key === 'r' || e.key === 'R') {
      st.crater = null;
      st.anim = null;
      st.demoQueue = [];
      if (st.phase === 'result') st.phase = 'play';
      syncUI();
    }
  }, { signal: ctx.signal });

  // Button events
  $$('.ck-ui-tab').forEach(btn => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.step)), { signal: ctx.signal });
  });
  $('.ck-ui-prev').addEventListener('click', () => setStep(st.step - 1), { signal: ctx.signal });
  $('.ck-ui-next').addEventListener('click', () => setStep(st.step + 1), { signal: ctx.signal });

  $('[data-act="mute"]').addEventListener('click', e => {
    if (!ctx.audio) return;
    const next = !ctx.audio.enabled;
    ctx.audio.setEnabled(next);
    e.currentTarget.textContent = next ? '🔊' : '🔇';
  }, { signal: ctx.signal });

  $$('[data-ball]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (st.anim) return;
      st.ball = btn.dataset.ball;
      syncUI();
    }, { signal: ctx.signal });
  });

  $('[data-act="drop"]').addEventListener('click', () => {
    if (!st.anim) startDrop(st.height);
  }, { signal: ctx.signal });

  $('[data-act="demo"]').addEventListener('click', runDemo, { signal: ctx.signal });

  $('[data-act="smooth"]').addEventListener('click', () => {
    st.crater = null;
    st.recent = [];
  }, { signal: ctx.signal });

  $('[data-act="retry"]').addEventListener('click', () => {
    st.crater = null;
    st.anim = null;
    st.demoQueue = [];
    if (st.step === 3) {
      st.chartProg = reduceMotion ? 1 : 0.02;
      st.phase = reduceMotion ? 'result' : 'play';
    } else {
      st.phase = 'play';
    }
    syncUI();
  }, { signal: ctx.signal });

  // ResizeObserver
  const ro = new ResizeObserver(() => {
    const rect = cv.parentElement.getBoundingClientRect();
    cw = Math.max(260, rect.width || 460);
    ch = Math.max(240, Math.min(520, Math.round(cw * (9 / 16))));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = cw * dpr;
    cv.height = ch * dpr;
    cv.style.height = ch + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (st.step === 3) drawChart();
  });
  ro.observe(cv.parentElement);

  // Tick loop
  ctx.onTick(dtMs => {
    const dt = dtMs / 1000;
    st.time += dt;

    if (st.anim) {
      const m = layoutMetrics();
      st.anim.vy += 980 * dt;
      st.anim.y += st.anim.vy * dt;
      if (st.anim.y >= m.trayY) {
        const h = st.anim.startH;
        st.anim = null;
        recordDrop(st.ball, h);
        if (st.demoQueue.length > 0) {
          const nextH = st.demoQueue.shift();
          setTimeout(() => { if (st.phase === 'play') startDrop(nextH); }, 260);
        }
      }
    }

    for (let i = st.particles.length - 1; i >= 0; i--) {
      const p = st.particles[i];
      p.vy += 320 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) st.particles.splice(i, 1);
    }

    if (st.pop) {
      st.pop.t += dt;
      if (st.pop.t > 0.65) st.pop = null;
    }

    if (st.step === 3 && st.phase === 'play' && st.chartProg < 1) {
      st.chartProg = Math.min(1, st.chartProg + dt * 0.75);
      drawChart();
      if (st.chartProg >= 1) {
        st.phase = 'result';
        syncUI();
      }
    }

    drawScene();
  });

  // Poster shot
  if (ctx.shot === 'poster') {
    st.step = 1;
    st.phase = 'play';
    st.guess = 0;
    st.ball = 'tennis';
    st.height = 40;
    for (const h of [10, 20, 30, 40]) st.table[`tennis-${h}`] = model.tennis[h];
    st.lastCell = 'tennis-40';
    st.crater = { ball: 'tennis', h: 40, w: 9 };
    st.recent = [
      { ball: 'tennis', h: 40, w: 9 },
      { ball: 'tennis', h: 30, w: 8 },
      { ball: 'tennis', h: 20, w: 7 }
    ];
    st.pop = { text: '噗！', x: 240, y: 150, t: 0.15 };
    updateTableUI();
  }

  syncUI();

  // Test hook
  (window.__labs ||= {})['L4_craters'] = {
    setStep,
    setParam(key, value) {
      if (key === 'ball' && (value === 'tennis' || value === 'golf')) st.ball = value;
      if (key === 'height' && heights.includes(Number(value))) st.height = Number(value);
      syncUI();
    },
    run: runDemo,
    state() {
      return {
        step: st.step,
        phase: st.phase,
        ball: st.ball,
        height: st.height,
        table: { ...st.table },
        filled: Object.keys(st.table).length
      };
    }
  };

  return {
    reset,
    destroy() {
      ro.disconnect();
    }
  };
}
