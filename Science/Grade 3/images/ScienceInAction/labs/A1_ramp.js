export const css = ".lab{--bg-card:#ffffff;--bg-soft:#f4f8f8;--border:#d7e6e8;--text-main:#1f3436;--text-sub:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--motion:#2f7fc1;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text-main);max-width:820px;margin:0 auto;box-sizing:border-box;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab-top .ck-ui-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1}.lab-top .ck-ui-tab{min-height:44px}.lab-top .ck-ui-icon{min-width:44px;min-height:44px;flex-shrink:0}.lab-stage-wrap{position:relative;width:100%;border:1px solid var(--border);border-radius:14px;overflow:hidden;background:#fbf8f1;margin-bottom:12px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-bottom{display:grid;grid-template-columns:1.35fr 1fr;gap:12px;align-items:stretch}@media (max-width:559px){.lab-bottom{grid-template-columns:1fr}}.lab-msg-card,.lab-ctrl-card{background:var(--bg-card);border:1px solid var(--border);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}.lab-prompt{font-size:16px;font-weight:700;line-height:1.5;margin:0;color:var(--text-main)}.lab-sub{font-size:14px;line-height:1.55;margin:0;color:var(--text-sub)}.lab-quote{font-size:14px;line-height:1.5;margin:0;padding:8px 12px;background:var(--bg-soft);border-left:3px solid var(--primary);border-radius:8px;color:var(--text-main)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab-choices .ck-ui-choice{min-height:44px;flex:1 1 auto}.lab-ops,.lab-secs{display:flex;flex-wrap:wrap;gap:8px}.lab-ops .ck-ui-op,.lab-secs .ck-ui-sec{min-height:44px;flex:1 1 auto}.lab-ctrl-card .ck-ui-nav{display:flex;justify-content:space-between;gap:8px;margin-top:auto}.lab-ctrl-card .ck-ui-prev,.lab-ctrl-card .ck-ui-next{min-height:44px;flex:1}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 第一次測試</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 把斜坡墊高</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 比一比</button></div><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換音效\">🔊</button></div><div class=\"lab-stage-wrap\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"斜坡與彈珠互動實驗場景\"></canvas></div><div class=\"lab-bottom\"><div class=\"lab-msg-card\"><p class=\"lab-prompt\" data-prompt></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-sub\" data-result hidden></p><p class=\"lab-quote\" data-quote hidden></p></div><div class=\"lab-ctrl-card\"><div class=\"lab-ops\" data-ops></div><div class=\"lab-secs\" data-secs></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const G = 9.8;
  const L = 0.5;
  const H0 = 0.03;
  const K = 0.8;
  const MC = 0.06;
  const MM = 0.02;
  const E = 0.6;
  const A_CAR = 2.0;
  const A_MARBLE = 1.2;
  const CUP_DIST = 0.75;
  const CUP_LEN = 0.11;

  const BOOK_COLORS = [
    { spine: '#d9534f', dark: '#a93734', light: '#f0827f' },
    { spine: '#2f8f9d', dark: '#1e636d', light: '#5cb8c5' },
    { spine: '#e3a629', dark: '#b37d14', light: '#f4c663' }
  ];

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = root.querySelector('.lab-canvas');
  const g2d = canvas.getContext('2d');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-mute]');
  const promptEl = root.querySelector('[data-prompt]');
  const choicesEl = root.querySelector('[data-choices]');
  const resultEl = root.querySelector('[data-result]');
  const quoteEl = root.querySelector('[data-quote]');
  const opsEl = root.querySelector('[data-ops]');
  const secsEl = root.querySelector('[data-secs]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  let cssW = 640;
  let cssH = 320;
  let ambientTime = 0;

  const st = {
    step: 1,
    phase: 'guess',
    books: 1,
    guess1: null,
    guess2: null,
    carSpeedAtBottom: 0,
    marbleSpeed: 0,
    marbleDistance: 0,
    inCup: false,
    flags: [],
    anim: 'idle',
    gateLift: 0,
    carS: 0,
    carVel: 0,
    carFlatX: 0,
    wheelAngle: 0,
    marbleX: 0,
    marbleVel: 0,
    marbleAngle: 0,
    slowMo: false,
    seqReplay: 0,
    seqPause: 0,
    shake: 0,
    flash: 0,
    cupWobble: 0,
    particles: [],
    popups: [],
    hintText: '',
    hintTimer: 0,
    dragBook: null
  };

  function calcPhysics(n) {
    const h = n * H0;
    const v = Math.sqrt(2 * G * h * K);
    const u = v * MC * (1 + E) / (MC + MM);
    const vcAfter = v * (MC - E * MM) / (MC + MM);
    const d = (u * u) / (2 * A_MARBLE);
    return { h, v, u, vcAfter, d, reachesCup: d > CUP_DIST };
  }

  function updateMuteIcon() {
    muteBtn.textContent = ctx.audio && ctx.audio.enabled ? '🔊' : '🔇';
  }

  function playTone(type, intensity = 1) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);

    if (type === 'gate') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === 'book') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.12);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (type === 'hit') {
      const baseF = 300 + intensity * 120;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseF, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.16);
      gain.gain.setValueAtTime(Math.min(0.42, 0.15 + intensity * 0.12), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.start(now);
      osc.stop(now + 0.17);
    } else if (type === 'cup') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      osc.frequency.setValueAtTime(783.99, now + 0.18);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.start(now);
      osc.stop(now + 0.42);
    }
  }

  function spawnParticles(wx, wy, count, speedScale, color) {
    if (reducedMotion) count = Math.min(3, count);
    for (let i = 0; i < count; i++) {
      const ang = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
      const spd = (30 + Math.random() * 90) * speedScale;
      st.particles.push({
        x: wx,
        y: wy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        r: 2 + Math.random() * 2.5,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
        color
      });
    }
  }

  function addPopup(text, wx, wy, size, color) {
    st.popups.push({
      text,
      x: wx,
      y: wy,
      size,
      color,
      life: 1.05,
      maxLife: 1.05
    });
  }

  function upsertFlag(n, dist, inCup) {
    const labels = ['①', '②', '③'];
    const label = labels[n - 1] || '①';
    const idx = st.flags.findIndex(f => f.books === n);
    const entry = { books: n, label, distance: Number(dist.toFixed(3)), inCup };
    if (idx >= 0) st.flags[idx] = entry;
    else st.flags.push(entry);
    st.flags.sort((a, b) => a.books - b.books);
  }

  function clearRunPositions() {
    st.anim = 'idle';
    st.gateLift = 0;
    st.carS = 0;
    st.carVel = 0;
    st.carFlatX = 0;
    st.marbleX = 0;
    st.marbleVel = 0;
    st.inCup = false;
    st.carSpeedAtBottom = 0;
    st.marbleSpeed = 0;
    st.marbleDistance = 0;
    st.cupWobble = 0;
    st.particles = [];
    st.popups = [];
  }

  function startRun(slow = false) {
    if (st.step === 2 && st.books === 1 && !slow) {
      st.hintText = '先按「加一本書」把斜坡墊高！';
      st.hintTimer = 2.2;
      renderUI();
      return;
    }
    clearRunPositions();
    st.slowMo = slow;
    st.phase = 'running';
    st.anim = 'lifting';
    st.hintText = '';
    playTone('gate', 1);
    renderUI();
  }

  function startSeqReplay() {
    st.seqReplay = 1;
    st.books = 1;
    clearRunPositions();
    st.slowMo = true;
    st.phase = 'running';
    st.anim = 'lifting';
    playTone('gate', 1);
    renderUI();
  }

  function addBook() {
    if (st.step !== 2 || st.phase === 'guess' || st.phase === 'running') return;
    if (st.books < 3) {
      st.books += 1;
      clearRunPositions();
      st.phase = 'ready';
      st.hintText = '';
      playTone('book', 1);
      renderUI();
    }
  }

  function setStep(n, skipRender = false) {
    const target = Math.max(1, Math.min(3, Number(n) || 1));
    st.step = target;
    st.slowMo = false;
    st.seqReplay = 0;
    st.seqPause = 0;
    st.hintText = '';
    st.dragBook = null;
    clearRunPositions();

    if (target === 1) {
      st.books = 1;
      st.phase = st.guess1 ? 'ready' : 'guess';
    } else if (target === 2) {
      if (st.books < 1 || st.books > 3) st.books = 1;
      st.phase = st.guess2 ? 'ready' : 'guess';
    } else {
      st.books = 3;
      [1, 2, 3].forEach(b => {
        if (!st.flags.some(f => f.books === b)) {
          const p = calcPhysics(b);
          upsertFlag(b, p.reachesCup ? 0.805 : p.d, p.reachesCup);
        }
      });
      st.phase = 'result';
    }
    if (!skipRender) renderUI();
  }

  function reset() {
    st.guess1 = null;
    st.guess2 = null;
    st.flags = [];
    setStep(1);
  }

  function destroy() {
    if (ctx.audio && ctx.audio.context && ctx.audio.context.state === 'running') {
      ctx.audio.context.suspend().catch(() => {});
    }
  }

  function renderUI() {
    tabs.forEach(btn => {
      const s = Number(btn.dataset.step);
      const active = s === st.step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    prevBtn.disabled = st.step <= 1 || st.phase === 'running';
    nextBtn.disabled = st.step >= 3 || st.phase === 'running';

    choicesEl.innerHTML = '';
    opsEl.innerHTML = '';
    secsEl.innerHTML = '';
    resultEl.hidden = true;
    quoteEl.hidden = true;

    if (st.step === 1) {
      promptEl.textContent = '斜坡只墊 1 本書，車子能把彈珠推進杯子嗎？';
      const opts = ['能！', '不能'];
      opts.forEach(opt => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (st.guess1 === opt ? ' is-selected' : '');
        b.textContent = opt;
        b.disabled = st.phase === 'running';
        b.addEventListener('click', () => {
          st.guess1 = opt;
          if (st.phase === 'guess') st.phase = 'ready';
          renderUI();
        }, { signal: ctx.signal });
        choicesEl.appendChild(b);
      });

      if (st.phase !== 'guess') {
        const runBtn = document.createElement('button');
        runBtn.type = 'button';
        runBtn.className = 'ck-ui-op';
        runBtn.textContent = '拉起擋板';
        runBtn.disabled = st.phase === 'running';
        runBtn.addEventListener('click', () => startRun(false), { signal: ctx.signal });
        opsEl.appendChild(runBtn);
      }

      if (st.phase === 'result') {
        resultEl.hidden = false;
        const right = st.guess1 === '不能';
        resultEl.textContent = (right ? '猜對了！' : '差一點！') + '車子太慢，彈珠沒滾到杯子。';
        quoteEl.hidden = false;
        quoteEl.textContent = '課本說：一開始行不通。';

        const slowBtn = document.createElement('button');
        slowBtn.type = 'button';
        slowBtn.className = 'ck-ui-sec';
        slowBtn.textContent = '慢動作再看一次';
        slowBtn.addEventListener('click', () => startRun(true), { signal: ctx.signal });
        secsEl.appendChild(slowBtn);

        const retryBtn = document.createElement('button');
        retryBtn.type = 'button';
        retryBtn.className = 'ck-ui-sec';
        retryBtn.textContent = '再試一次';
        retryBtn.addEventListener('click', () => {
          clearRunPositions();
          st.phase = 'ready';
          renderUI();
        }, { signal: ctx.signal });
        secsEl.appendChild(retryBtn);
      }
    } else if (st.step === 2) {
      promptEl.textContent = '斜坡墊高了，車子會？';
      const opts = ['跑得比較快', '跑得比較慢', '一樣快'];
      opts.forEach(opt => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ck-ui-choice' + (st.guess2 === opt ? ' is-selected' : '');
        b.textContent = opt;
        b.disabled = st.phase === 'running';
        b.addEventListener('click', () => {
          st.guess2 = opt;
          if (st.phase === 'guess') st.phase = 'ready';
          renderUI();
        }, { signal: ctx.signal });
        choicesEl.appendChild(b);
      });

      if (st.phase !== 'guess') {
        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'ck-ui-op';
        addBtn.textContent = '加一本書';
        addBtn.disabled = st.phase === 'running' || st.books >= 3;
        addBtn.addEventListener('click', addBook, { signal: ctx.signal });
        opsEl.appendChild(addBtn);

        const runBtn = document.createElement('button');
        runBtn.type = 'button';
        runBtn.className = 'ck-ui-op';
        runBtn.textContent = '拉起擋板';
        runBtn.disabled = st.phase === 'running';
        runBtn.addEventListener('click', () => startRun(false), { signal: ctx.signal });
        opsEl.appendChild(runBtn);
      }

      if (st.hintText && st.phase !== 'result') {
        resultEl.hidden = false;
        resultEl.textContent = st.hintText;
      }

      if (st.phase === 'result') {
        resultEl.hidden = false;
        if (st.books === 2) {
          resultEl.textContent = '墊高一些，車子跑得比較快，彈珠滾得比較遠，但還差一點點！再加一本書試試看。';
        } else {
          const right = st.guess2 === '跑得比較快';
          resultEl.textContent = (right ? '猜對了！' : '你看，車子跑得比較快！') + '斜坡愈高，車子跑得愈快，力道愈大，彈珠滾得愈遠！';
          quoteEl.hidden = false;
          quoteEl.textContent = '課本說：增加斜坡的高度，這樣車子會跑得更快、更有力量。';
        }

        const slowBtn = document.createElement('button');
        slowBtn.type = 'button';
        slowBtn.className = 'ck-ui-sec';
        slowBtn.textContent = '慢動作再看一次';
        slowBtn.addEventListener('click', () => startRun(true), { signal: ctx.signal });
        secsEl.appendChild(slowBtn);

        const retryBtn = document.createElement('button');
        retryBtn.type = 'button';
        retryBtn.className = 'ck-ui-sec';
        retryBtn.textContent = '再試一次';
        retryBtn.addEventListener('click', () => {
          st.books = 1;
          clearRunPositions();
          st.phase = 'ready';
          renderUI();
        }, { signal: ctx.signal });
        secsEl.appendChild(retryBtn);
      }
    } else {
      promptEl.textContent = '看看三面小旗的位置，你發現了什麼？';
      resultEl.hidden = false;
      resultEl.textContent = '斜坡愈高，車子滾到底愈快，撞彈珠的力道愈大，彈珠滾得愈遠。';
      quoteEl.hidden = false;
      quoteEl.textContent = '結論：工程師測試、修改，再測試。斯凱拉把斜坡墊高，機械就成功了！';

      const slowBtn = document.createElement('button');
      slowBtn.type = 'button';
      slowBtn.className = 'ck-ui-sec';
      slowBtn.textContent = '慢動作再看一次';
      slowBtn.disabled = st.phase === 'running';
      slowBtn.addEventListener('click', startSeqReplay, { signal: ctx.signal });
      secsEl.appendChild(slowBtn);
    }
  }

  function getLayout() {
    const w = cssW;
    const h = cssH;
    const narrow = w < 560;
    const deskY = h * (narrow ? 0.75 : 0.77);
    const scale = w / 1.8;

    const marbleR = Math.max(6, Math.min(11, 0.015 * scale));
    const cupR = marbleR * 2.15;
    const cupEndX = w * 0.94;
    const cupOpenX = cupEndX - CUP_LEN * scale;
    const marbleStartX = cupOpenX - CUP_DIST * scale;
    const rampBotX = marbleStartX - marbleR - 3;
    const rampBotY = deskY;

    const bookH = Math.max(9, H0 * scale * 1.45);
    const bookW = Math.max(44, 0.13 * scale);
    const rampLenPx = L * scale;
    const dy = st.books * bookH;
    const dx = Math.sqrt(Math.max(60, rampLenPx * rampLenPx - dy * dy));
    const rampTopX = rampBotX - dx;
    const rampTopY = deskY - dy;
    const rampAngle = Math.atan2(dy, dx);
    const stackCenterX = rampTopX - bookW * 0.25;

    const carLen = Math.max(24, scale * 0.068);
    const carH = carLen * 0.48;
    const wheelR = carLen * 0.19;
    const carStartS = carLen * 0.54;
    const gateS = carStartS + carLen * 0.54;

    return {
      w, h, narrow, deskY, scale,
      bookH, bookW, stackCenterX,
      rampLenPx, rampTopX, rampTopY, rampBotX, rampBotY, rampAngle,
      marbleR, marbleStartX, cupOpenX, cupEndX, cupR,
      carLen, carH, wheelR, carStartS, gateS
    };
  }

  function getGateHitbox(lay) {
    const ux = Math.cos(lay.rampAngle);
    const uy = Math.sin(lay.rampAngle);
    const nx = uy;
    const ny = -ux;
    const liftPx = st.gateLift * 26;
    const gx = lay.rampTopX + ux * lay.gateS + nx * (11 + liftPx);
    const gy = lay.rampTopY + uy * lay.gateS + ny * (11 + liftPx);
    return { x: gx, y: gy, r: 24 };
  }

  function getSpareBooks(lay) {
    if (st.step !== 2 || st.phase === 'guess' || st.books >= 3) return [];
    const list = [];
    const count = 3 - st.books;
    for (let i = 0; i < count; i++) {
      const colorIdx = st.books + i;
      const bx = Math.max(6, lay.stackCenterX - lay.bookW * 0.5);
      const by = lay.deskY - (st.books + 1 + i) * (lay.bookH + 6) - 18;
      list.push({
        index: colorIdx,
        x: bx,
        y: Math.max(18, by),
        w: lay.bookW,
        h: lay.bookH
      });
    }
    return list;
  }

  function drawRoundRect(x, y, w, h, r) {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    g2d.beginPath();
    g2d.moveTo(x + rr, y);
    g2d.arcTo(x + w, y, x + w, y + h, rr);
    g2d.arcTo(x + w, y + h, x, y + h, rr);
    g2d.arcTo(x, y + h, x, y, rr);
    g2d.arcTo(x, y, x + w, y, rr);
    g2d.closePath();
  }

  function drawBook(x, y, w, h, cIdx, alpha = 1) {
    const c = BOOK_COLORS[cIdx % BOOK_COLORS.length];
    g2d.save();
    g2d.globalAlpha = alpha;
    g2d.fillStyle = 'rgba(30,25,20,0.12)';
    drawRoundRect(x + 2, y + 3, w, h, 3);
    g2d.fill();

    g2d.fillStyle = c.spine;
    drawRoundRect(x, y, w, h, 3);
    g2d.fill();

    g2d.fillStyle = '#faf5e8';
    drawRoundRect(x + 6, y + 2.5, w - 9, h - 5, 1.5);
    g2d.fill();

    g2d.strokeStyle = 'rgba(180,165,140,0.5)';
    g2d.lineWidth = 1;
    g2d.beginPath();
    g2d.moveTo(x + 8, y + h * 0.5);
    g2d.lineTo(x + w - 5, y + h * 0.5);
    g2d.stroke();

    g2d.fillStyle = c.dark;
    g2d.fillRect(x, y, 7, h);
    g2d.fillStyle = c.light;
    g2d.fillRect(x + 2, y + 2, 2, h - 4);
    g2d.restore();
  }

  function drawBackground(lay) {
    const { w, h, deskY } = lay;
    const wallGrad = g2d.createLinearGradient(0, 0, 0, deskY);
    wallGrad.addColorStop(0, '#f7f3e8');
    wallGrad.addColorStop(1, '#ede5d5');
    g2d.fillStyle = wallGrad;
    g2d.fillRect(0, 0, w, deskY);

    const winX = w * 0.05;
    const winY = h * 0.07;
    const winW = Math.min(125, w * 0.21);
    const winH = deskY * 0.44;
    g2d.fillStyle = '#dff2f7';
    drawRoundRect(winX, winY, winW, winH, 6);
    g2d.fill();
    g2d.strokeStyle = '#c8b89d';
    g2d.lineWidth = 4;
    g2d.stroke();
    g2d.beginPath();
    g2d.moveTo(winX + winW * 0.5, winY);
    g2d.lineTo(winX + winW * 0.5, winY + winH);
    g2d.moveTo(winX, winY + winH * 0.52);
    g2d.lineTo(winX + winW, winY + winH * 0.52);
    g2d.stroke();

    const rayPulse = 0.24 + 0.04 * Math.sin(ambientTime * 1.4);
    g2d.fillStyle = `rgba(255, 250, 224, ${rayPulse.toFixed(3)})`;
    g2d.beginPath();
    g2d.moveTo(winX, winY + winH);
    g2d.lineTo(winX + winW, winY + winH);
    g2d.lineTo(winX + winW + w * 0.16, deskY);
    g2d.lineTo(winX + w * 0.04, deskY);
    g2d.closePath();
    g2d.fill();

    const cbW = Math.min(220, w * 0.36);
    const cbH = deskY * 0.48;
    const cbX = w - cbW - w * 0.04;
    const cbY = h * 0.06;
    g2d.fillStyle = '#36594a';
    drawRoundRect(cbX, cbY, cbW, cbH, 6);
    g2d.fill();
    g2d.strokeStyle = '#a87c51';
    g2d.lineWidth = 5;
    g2d.stroke();
    g2d.fillStyle = '#8c6239';
    g2d.fillRect(cbX - 3, cbY + cbH + 1, cbW + 6, 6);
    g2d.fillStyle = '#f5f5f0';
    g2d.fillRect(cbX + 18, cbY + cbH - 3, 18, 4);
    g2d.strokeStyle = 'rgba(255,255,255,0.35)';
    g2d.lineWidth = 2;
    g2d.beginPath();
    g2d.moveTo(cbX + 20, cbY + cbH * 0.38);
    g2d.quadraticCurveTo(cbX + cbW * 0.45, cbY + cbH * 0.22, cbX + cbW * 0.72, cbY + cbH * 0.45);
    g2d.stroke();

    const deskGrad = g2d.createLinearGradient(0, deskY, 0, h);
    deskGrad.addColorStop(0, '#d8a46c');
    deskGrad.addColorStop(0.18, '#c99055');
    deskGrad.addColorStop(1, '#b37940');
    g2d.fillStyle = deskGrad;
    g2d.fillRect(0, deskY, w, h - deskY);

    g2d.fillStyle = '#e7ba86';
    g2d.fillRect(0, deskY, w, 4);

    g2d.strokeStyle = 'rgba(130, 78, 32, 0.16)';
    g2d.lineWidth = 1.5;
    for (let i = 1; i <= 4; i++) {
      const gy = deskY + (h - deskY) * (i / 5);
      g2d.beginPath();
      g2d.moveTo(0, gy);
      g2d.quadraticCurveTo(w * 0.35, gy + (i % 2 ? 3 : -3), w, gy);
      g2d.stroke();
    }
  }

  function drawBooksAndRamp(lay) {
    for (let i = 0; i < st.books; i++) {
      const bx = lay.stackCenterX - lay.bookW * 0.5;
      const by = lay.deskY - (i + 1) * lay.bookH;
      drawBook(bx, by, lay.bookW, lay.bookH, i);
    }

    if (st.step === 2 && st.phase !== 'guess' && st.phase !== 'running' && st.books < 3) {
      const tx = lay.stackCenterX - lay.bookW * 0.5;
      const ty = lay.deskY - (st.books + 1) * lay.bookH;
      g2d.save();
      g2d.strokeStyle = 'rgba(31, 85, 92, 0.55)';
      g2d.setLineDash([4, 4]);
      g2d.lineWidth = 1.5;
      drawRoundRect(tx, ty, lay.bookW, lay.bookH, 3);
      g2d.stroke();
      g2d.restore();
    }

    const spares = getSpareBooks(lay);
    spares.forEach((sb, idx) => {
      if (st.dragBook && st.dragBook.index === sb.index) return;
      drawBook(sb.x, sb.y, sb.w, sb.h, sb.index, 0.96);
      if (idx === 0 && !st.dragBook) {
        g2d.save();
        g2d.font = 'bold 14px system-ui, sans-serif';
        g2d.fillStyle = '#1f555c';
        g2d.textAlign = 'left';
        g2d.fillText('拖書疊高', sb.x, sb.y - 6);
        g2d.restore();
      }
    });

    if (st.dragBook) {
      drawBook(st.dragBook.x, st.dragBook.y, lay.bookW, lay.bookH, st.dragBook.index, 0.95);
    }

    // Ramp plank: y = 0 is the exact top surface of the ramp
    g2d.save();
    g2d.translate(lay.rampTopX, lay.rampTopY);
    g2d.rotate(lay.rampAngle);
    const thick = 8;

    g2d.fillStyle = 'rgba(40, 25, 10, 0.14)';
    g2d.fillRect(0, thick, lay.rampLenPx, 3);

    const plankGrad = g2d.createLinearGradient(0, 0, 0, thick);
    plankGrad.addColorStop(0, '#edd09e');
    plankGrad.addColorStop(1, '#cfa366');
    g2d.fillStyle = plankGrad;
    drawRoundRect(-2, 0, lay.rampLenPx + 4, thick, 3);
    g2d.fill();
    g2d.strokeStyle = '#9c7138';
    g2d.lineWidth = 1;
    g2d.stroke();

    // Ruler tick marks along top edge
    g2d.strokeStyle = 'rgba(110, 74, 30, 0.45)';
    g2d.lineWidth = 1;
    const stepPx = lay.rampLenPx / 16;
    for (let t = 1; t < 16; t++) {
      const tx = t * stepPx;
      g2d.beginPath();
      g2d.moveTo(tx, 0);
      g2d.lineTo(tx, t % 4 === 0 ? 4.5 : 3);
      g2d.stroke();
    }

    // Wooden stopper board inserted in a slot at the top of the ramp in front of the car
    const liftPx = st.gateLift * (lay.carH + lay.wheelR + 10);
    const boardW = 6;
    const boardH = Math.max(18, lay.carH + lay.wheelR * 0.7);
    const slotX = lay.gateS;

    // Small dark slot bracket on the ramp surface
    g2d.fillStyle = '#755024';
    drawRoundRect(slotX - boardW * 0.5 - 1.5, -1, boardW + 3, 4, 1);
    g2d.fill();

    // Wooden stopper board standing perpendicular on the ramp (lifts straight up when opened)
    const boardGrad = g2d.createLinearGradient(slotX - boardW * 0.5, 0, slotX + boardW * 0.5, 0);
    boardGrad.addColorStop(0, '#c8834b');
    boardGrad.addColorStop(0.5, '#e09f67');
    boardGrad.addColorStop(1, '#a86432');
    g2d.fillStyle = boardGrad;
    g2d.strokeStyle = '#6e3d19';
    g2d.lineWidth = 1.2;
    drawRoundRect(slotX - boardW * 0.5, -boardH + 1 - liftPx, boardW, boardH, 2);
    g2d.fill();
    g2d.stroke();

    // Handle notch at top of wooden stopper board
    g2d.fillStyle = '#fff5e6';
    g2d.beginPath();
    g2d.arc(slotX, -boardH + 5 - liftPx, 1.5, 0, Math.PI * 2);
    g2d.fill();

    g2d.restore();
  }

  function drawCar(lay) {
    const ux = Math.cos(lay.rampAngle);
    const uy = Math.sin(lay.rampAngle);
    const nx = uy;
    const ny = -ux;
    const { carLen, carH, wheelR, carStartS } = lay;

    let cx, cy, ang;
    if (st.carS < lay.rampLenPx) {
      const s = Math.max(carStartS, st.carS);
      // Wheel center lies at exact distance wheelR along outward normal from top surface
      cx = lay.rampTopX + ux * s + nx * wheelR;
      cy = lay.rampTopY + uy * s + ny * wheelR;
      ang = lay.rampAngle;
    } else {
      cx = lay.rampBotX - carLen * 0.45 + st.carFlatX * lay.scale;
      cy = lay.deskY - wheelR;
      ang = 0;
    }

    const spd = st.carVel;
    if (spd > 0.12) {
      const lineLen = Math.min(68, spd * 42);
      const count = spd > 0.95 ? 4 : (spd > 0.7 ? 3 : 2);
      g2d.save();
      g2d.translate(cx, cy);
      g2d.rotate(ang);
      g2d.strokeStyle = '#2f7fc1';
      g2d.lineCap = 'round';
      for (let i = 0; i < count; i++) {
        const ly = -carH * 0.25 - i * (carH * 0.28);
        const lx1 = -carLen * 0.58 - i * 4;
        const lx2 = lx1 - lineLen * (1 - i * 0.14);
        g2d.lineWidth = i === 0 ? 3 : 2;
        g2d.globalAlpha = 0.85 - i * 0.16;
        g2d.beginPath();
        g2d.moveTo(lx1, ly);
        g2d.lineTo(lx2, ly);
        g2d.stroke();
      }
      g2d.restore();
    }

    g2d.save();
    g2d.translate(cx, cy);
    g2d.rotate(ang);

    // Car body
    const bodyGrad = g2d.createLinearGradient(0, -carH - wheelR * 0.2, 0, 0);
    bodyGrad.addColorStop(0, '#ff6b6b');
    bodyGrad.addColorStop(0.5, '#e63946');
    bodyGrad.addColorStop(1, '#b81d2a');
    g2d.fillStyle = bodyGrad;
    drawRoundRect(-carLen * 0.5, -carH - wheelR * 0.2, carLen, carH, 5);
    g2d.fill();

    // Cabin / roof
    g2d.fillStyle = '#d62839';
    drawRoundRect(-carLen * 0.28, -carH * 1.45 - wheelR * 0.2, carLen * 0.54, carH * 0.55, 4);
    g2d.fill();

    // Window
    g2d.fillStyle = '#d9f2ff';
    drawRoundRect(-carLen * 0.2, -carH * 1.35 - wheelR * 0.2, carLen * 0.4, carH * 0.38, 3);
    g2d.fill();

    // Racing stripe
    g2d.fillStyle = '#fff5f5';
    g2d.fillRect(-carLen * 0.46, -carH * 0.45 - wheelR * 0.2, carLen * 0.92, 2.5);

    // Wheels centered on (wx, 0) with radius wheelR -> bottom touches y = +wheelR (ramp/desk surface)
    [-carLen * 0.28, carLen * 0.28].forEach(wx => {
      g2d.save();
      g2d.translate(wx, 0);
      g2d.rotate(st.wheelAngle);
      g2d.fillStyle = '#2b3436';
      g2d.beginPath();
      g2d.arc(0, 0, wheelR, 0, Math.PI * 2);
      g2d.fill();
      g2d.fillStyle = '#dce4e6';
      g2d.beginPath();
      g2d.arc(0, 0, wheelR * 0.48, 0, Math.PI * 2);
      g2d.fill();
      g2d.strokeStyle = '#5e7376';
      g2d.lineWidth = 1.5;
      g2d.beginPath();
      g2d.moveTo(-wheelR * 0.45, 0);
      g2d.lineTo(wheelR * 0.45, 0);
      g2d.stroke();
      g2d.restore();
    });

    g2d.restore();
  }

  function drawMarbleAndCup(lay) {
    const mx = lay.marbleStartX + st.marbleX * lay.scale;
    const my = lay.deskY - lay.marbleR;
    const r = lay.marbleR;

    const wobAng = Math.sin(st.cupWobble * Math.PI * 6) * st.cupWobble * 0.14;
    const cupW = lay.cupEndX - lay.cupOpenX;
    const cupH = lay.cupR * 2;
    const cupMidY = lay.deskY - lay.cupR;

    // 1. Cup back & interior
    g2d.save();
    g2d.translate(lay.cupOpenX + cupW * 0.5, cupMidY);
    g2d.rotate(wobAng);
    g2d.translate(-(lay.cupOpenX + cupW * 0.5), -cupMidY);

    g2d.fillStyle = 'rgba(30, 20, 10, 0.16)';
    g2d.beginPath();
    g2d.ellipse(lay.cupOpenX + cupW * 0.5, lay.deskY + 1, cupW * 0.52, 4, 0, 0, Math.PI * 2);
    g2d.fill();

    const cupGrad = g2d.createLinearGradient(0, lay.deskY - cupH, 0, lay.deskY);
    cupGrad.addColorStop(0, '#ffffff');
    cupGrad.addColorStop(0.55, '#f2f7f8');
    cupGrad.addColorStop(1, '#d7e3e6');
    g2d.fillStyle = cupGrad;
    g2d.beginPath();
    g2d.moveTo(lay.cupOpenX, lay.deskY - cupH);
    g2d.lineTo(lay.cupEndX, lay.deskY - cupH * 0.86);
    g2d.arc(lay.cupEndX, cupMidY, cupH * 0.43, -Math.PI * 0.5, Math.PI * 0.5);
    g2d.lineTo(lay.cupOpenX, lay.deskY);
    g2d.closePath();
    g2d.fill();
    g2d.strokeStyle = '#b8c9cd';
    g2d.lineWidth = 1.2;
    g2d.stroke();

    g2d.fillStyle = '#7ec4cf';
    g2d.fillRect(lay.cupOpenX + cupW * 0.34, lay.deskY - cupH * 0.94, cupW * 0.24, cupH * 0.88);

    g2d.fillStyle = '#594b42';
    g2d.beginPath();
    g2d.ellipse(lay.cupOpenX, cupMidY, 5, lay.cupR - 1, 0, 0, Math.PI * 2);
    g2d.fill();
    g2d.restore();

    // 2. Glass marble
    if (st.marbleVel > 0.25 && !st.inCup) {
      const mLine = Math.min(42, st.marbleVel * 26);
      g2d.save();
      g2d.strokeStyle = '#2f7fc1';
      g2d.lineWidth = 2;
      g2d.globalAlpha = 0.65;
      g2d.beginPath();
      g2d.moveTo(mx - r - 3, my - r * 0.25);
      g2d.lineTo(mx - r - 3 - mLine, my - r * 0.25);
      g2d.moveTo(mx - r - 5, my + r * 0.3);
      g2d.lineTo(mx - r - 5 - mLine * 0.7, my + r * 0.3);
      g2d.stroke();
      g2d.restore();
    }

    g2d.save();
    g2d.fillStyle = 'rgba(25, 20, 15, 0.22)';
    g2d.beginPath();
    g2d.ellipse(mx, lay.deskY, r * 0.9, r * 0.32, 0, 0, Math.PI * 2);
    g2d.fill();

    const mGrad = g2d.createRadialGradient(mx - r * 0.32, my - r * 0.35, r * 0.1, mx, my, r);
    mGrad.addColorStop(0, '#e0f7ff');
    mGrad.addColorStop(0.45, '#4ea8de');
    mGrad.addColorStop(0.85, '#1d6fa5');
    mGrad.addColorStop(1, '#14496e');
    g2d.fillStyle = mGrad;
    g2d.beginPath();
    g2d.arc(mx, my, r, 0, Math.PI * 2);
    g2d.fill();

    g2d.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    g2d.lineWidth = 1.5;
    g2d.beginPath();
    g2d.arc(mx, my, r * 0.58, st.marbleAngle, st.marbleAngle + Math.PI * 0.75);
    g2d.stroke();

    g2d.fillStyle = 'rgba(255, 255, 255, 0.88)';
    g2d.beginPath();
    g2d.arc(mx - r * 0.34, my - r * 0.34, r * 0.24, 0, Math.PI * 2);
    g2d.fill();
    g2d.restore();

    // 3. Front rim of cup (drawn AFTER marble so marble looks tucked inside cup)
    g2d.save();
    g2d.translate(lay.cupOpenX + cupW * 0.5, cupMidY);
    g2d.rotate(wobAng);
    g2d.translate(-(lay.cupOpenX + cupW * 0.5), -cupMidY);
    g2d.strokeStyle = '#ffffff';
    g2d.lineWidth = 3;
    g2d.beginPath();
    g2d.ellipse(lay.cupOpenX, cupMidY, 5, lay.cupR, 0, -Math.PI * 0.5, Math.PI * 0.5);
    g2d.stroke();
    g2d.restore();
  }

  function drawFlags(lay) {
    if (!st.flags.length) return;
    const flagColors = ['#6ec6e6', '#38a3a5', '#f2846b'];
    const placed = [];

    st.flags.forEach(f => {
      const fx = lay.marbleStartX + f.distance * lay.scale;
      const fy = lay.deskY;
      let tier = 0;
      placed.forEach(p => {
        if (Math.abs(p.x - fx) < 26) tier = Math.max(tier, p.tier + 1);
      });
      placed.push({ x: fx, tier });

      const poleH = (f.inCup ? 46 : 38) + tier * 20;
      const topY = fy - poleH;
      const col = flagColors[(f.books - 1) % flagColors.length];
      const pointLeft = fx + 28 > lay.w - 8;

      g2d.save();
      g2d.strokeStyle = '#4f5d5e';
      g2d.lineWidth = 2;
      g2d.beginPath();
      g2d.moveTo(fx, fy);
      g2d.lineTo(fx, topY);
      g2d.stroke();

      g2d.fillStyle = col;
      g2d.beginPath();
      g2d.moveTo(fx, topY);
      if (pointLeft) {
        g2d.lineTo(fx - 24, topY + 9);
      } else {
        g2d.lineTo(fx + 24, topY + 9);
      }
      g2d.lineTo(fx, topY + 18);
      g2d.closePath();
      g2d.fill();

      g2d.font = 'bold 14px system-ui, sans-serif';
      g2d.fillStyle = '#1f3436';
      g2d.textAlign = 'center';
      g2d.fillText(f.label, fx + (pointLeft ? -10 : 10), topY - 4);
      g2d.restore();
    });
  }

  function drawEffects(lay) {
    if (st.flash > 0 && !reducedMotion) {
      g2d.save();
      g2d.fillStyle = `rgba(255, 250, 210, ${(st.flash * 0.35).toFixed(3)})`;
      g2d.fillRect(0, 0, lay.w, lay.h);
      g2d.restore();
    }

    st.particles.forEach(p => {
      g2d.save();
      g2d.globalAlpha = Math.max(0, p.life / p.maxLife);
      g2d.fillStyle = p.color;
      g2d.beginPath();
      g2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g2d.fill();
      g2d.restore();
    });

    st.popups.forEach(pop => {
      const prog = 1 - pop.life / pop.maxLife;
      const scalePop = prog < 0.2 ? 0.7 + (prog / 0.2) * 0.45 : 1.15 - (prog - 0.2) * 0.2;
      const clampedX = Math.max(44, Math.min(lay.w - 44, pop.x));
      g2d.save();
      g2d.globalAlpha = Math.min(1, (pop.life / pop.maxLife) * 1.4);
      g2d.translate(clampedX, pop.y - prog * 18);
      g2d.scale(scalePop, scalePop);
      g2d.font = `900 ${pop.size}px system-ui, sans-serif`;
      g2d.textAlign = 'center';
      g2d.lineWidth = 4;
      g2d.strokeStyle = '#ffffff';
      g2d.strokeText(pop.text, 0, 0);
      g2d.fillStyle = pop.color;
      g2d.fillText(pop.text, 0, 0);
      g2d.restore();
    });

    if (st.slowMo && st.phase === 'running') {
      g2d.save();
      const badgeText = st.seqReplay === 1 ? '慢動作：1 本書' : (st.seqReplay === 2 ? '慢動作：3 本書' : '慢動作');
      g2d.font = 'bold 14px system-ui, sans-serif';
      const tw = g2d.measureText(badgeText).width + 20;
      const bx = (lay.w - tw) * 0.5;
      const by = 12;
      g2d.fillStyle = 'rgba(31, 85, 92, 0.88)';
      drawRoundRect(bx, by, tw, 28, 14);
      g2d.fill();
      g2d.fillStyle = '#ffffff';
      g2d.textAlign = 'center';
      g2d.fillText(badgeText, lay.w * 0.5, by + 19);
      g2d.restore();
    }
  }

  function renderScene() {
    const lay = getLayout();
    g2d.save();
    if (st.shake > 0 && !reducedMotion) {
      const mag = st.shake * 5;
      g2d.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }
    drawBackground(lay);
    drawBooksAndRamp(lay);
    drawMarbleAndCup(lay);
    drawCar(lay);
    drawFlags(lay);
    drawEffects(lay);
    g2d.restore();
  }

  function stepSimulation(dtMs) {
    const rawDt = Math.min(dtMs, 50) / 1000;
    ambientTime += rawDt;

    if (st.shake > 0) st.shake = Math.max(0, st.shake - rawDt * 4.5);
    if (st.flash > 0) st.flash = Math.max(0, st.flash - rawDt * 4.0);
    if (st.cupWobble > 0) st.cupWobble = Math.max(0, st.cupWobble - rawDt * 1.4);
    if (st.hintTimer > 0) {
      st.hintTimer -= rawDt;
      if (st.hintTimer <= 0) st.hintText = '';
    }

    for (let i = st.particles.length - 1; i >= 0; i--) {
      const p = st.particles[i];
      p.life -= rawDt;
      p.x += p.vx * rawDt;
      p.y += p.vy * rawDt;
      p.vy += 180 * rawDt;
      if (p.life <= 0) st.particles.splice(i, 1);
    }

    for (let i = st.popups.length - 1; i >= 0; i--) {
      const pop = st.popups[i];
      pop.life -= rawDt;
      if (pop.life <= 0) st.popups.splice(i, 1);
    }

    if (st.seqPause > 0) {
      st.seqPause -= rawDt;
      if (st.seqPause <= 0 && st.seqReplay === 1) {
        st.seqReplay = 2;
        st.books = 3;
        clearRunPositions();
        st.slowMo = true;
        st.phase = 'running';
        st.anim = 'lifting';
        playTone('gate', 1);
        renderUI();
      }
      return;
    }

    if (st.phase !== 'running') return;

    const simDt = rawDt * (st.slowMo ? 0.25 : 1.0);
    const lay = getLayout();

    if (st.anim === 'lifting') {
      st.gateLift = Math.min(1, st.gateLift + simDt * 3.6);
      if (st.gateLift >= 1) {
        st.anim = 'rolling_car';
      }
      return;
    }

    const subSteps = 4;
    const hDt = simDt / subSteps;
    const phys = calcPhysics(st.books);
    const aRamp = (G * phys.h * K) / L;

    for (let s = 0; s < subSteps; s++) {
      if (st.anim === 'rolling_car') {
        const sMeters = st.carS / lay.scale;
        st.carVel += aRamp * hDt;
        const nextSMeters = sMeters + st.carVel * hDt;
        st.wheelAngle += (st.carVel * hDt) / 0.015;

        if (nextSMeters >= L) {
          st.carS = lay.rampLenPx;
          st.carSpeedAtBottom = Number(phys.v.toFixed(3));
          st.carVel = phys.vcAfter;
          st.marbleVel = phys.u;
          st.marbleSpeed = Number(phys.u.toFixed(3));
          st.anim = 'rolling_both';

          const intensity = st.books;
          st.shake = 0.35 * intensity;
          st.flash = 0.35 + 0.2 * intensity;
          playTone('hit', intensity);

          const hitX = lay.marbleStartX;
          const hitY = lay.deskY - lay.marbleR;
          spawnParticles(hitX, hitY, 5 + intensity * 4, 0.6 + intensity * 0.3, intensity === 3 ? '#ffd166' : '#ffffff');
          const ono = intensity === 1 ? '叩' : (intensity === 2 ? '叩！' : '砰！');
          addPopup(ono, hitX + 6, hitY - 22, 16 + intensity * 4, intensity === 3 ? '#e63946' : '#1f555c');
        } else {
          st.carS = nextSMeters * lay.scale;
        }
      } else if (st.anim === 'rolling_both') {
        if (st.carVel > 0) {
          st.carVel = Math.max(0, st.carVel - A_CAR * hDt);
          st.carFlatX += st.carVel * hDt;
          st.wheelAngle += (st.carVel * hDt) / 0.015;
        }
        if (st.marbleVel > 0) {
          const decel = st.inCup ? 5.8 : A_MARBLE;
          st.marbleVel = Math.max(0, st.marbleVel - decel * hDt);
          st.marbleX += st.marbleVel * hDt;
          st.marbleAngle += (st.marbleVel * hDt) / 0.015;

          if (st.marbleX >= CUP_DIST && !st.inCup) {
            st.inCup = true;
            st.cupWobble = 1.0;
            playTone('cup', 1);
            spawnParticles(lay.cupOpenX + 10, lay.deskY - lay.cupR, 12, 1.1, '#7ec4cf');
            addPopup('進杯了！', lay.cupOpenX + (lay.cupEndX - lay.cupOpenX) * 0.5, lay.deskY - lay.cupR * 2.35, 19, '#1f555c');
          }
          if (st.marbleX > 0.815) {
            st.marbleX = 0.815;
            st.marbleVel = 0;
          }
        }

        if (st.carVel <= 0 && st.marbleVel <= 0) {
          st.anim = 'done';
          st.marbleDistance = Number(st.marbleX.toFixed(3));
          if (st.seqReplay === 1) {
            st.seqPause = 0.65;
          } else if (st.seqReplay === 2) {
            st.seqReplay = 0;
            st.slowMo = false;
            st.phase = 'result';
            renderUI();
          } else {
            upsertFlag(st.books, st.marbleDistance, st.inCup);
            st.phase = 'result';
            renderUI();
          }
          break;
        }
      }
    }
  }

  function applyPosterShot() {
    st.step = 2;
    st.guess1 = '不能';
    st.guess2 = '跑得比較快';
    st.books = 3;
    const p1 = calcPhysics(1);
    const p2 = calcPhysics(2);
    const p3 = calcPhysics(3);
    upsertFlag(1, p1.d, false);
    upsertFlag(2, p2.d, false);
    st.phase = 'result';
    st.anim = 'rolling_both';
    st.gateLift = 1;
    st.carS = getLayout().rampLenPx;
    st.carFlatX = 0.03;
    st.carVel = p3.vcAfter * 0.7;
    st.marbleX = 0.16;
    st.marbleVel = p3.u * 0.85;
    st.carSpeedAtBottom = Number(p3.v.toFixed(3));
    st.marbleSpeed = Number(p3.u.toFixed(3));
    st.marbleDistance = 0.16;
    st.flash = 0.4;
    const lay = getLayout();
    spawnParticles(lay.marbleStartX + 10, lay.deskY - lay.marbleR, 14, 1.1, '#ffd166');
    addPopup('砰！', lay.marbleStartX + 12, lay.deskY - lay.marbleR - 24, 28, '#e63946');
    renderUI();
    renderScene();
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(280, Math.min(820, Math.round(rect.width || 640)));
    const ratio = w < 560 ? 1.4 : 2.0;
    const h = Math.max(240, Math.min(520, Math.round(w / ratio)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cssW = w;
    cssH = h;
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    g2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderScene();
  }

  const ro = new ResizeObserver(resizeCanvas);
  ro.observe(canvas.parentElement);
  ctx.signal.addEventListener('abort', () => ro.disconnect(), { once: true });

  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      if (st.phase === 'running') return;
      setStep(Number(btn.dataset.step));
    }, { signal: ctx.signal });
  });

  prevBtn.addEventListener('click', () => {
    if (st.step > 1 && st.phase !== 'running') setStep(st.step - 1);
  }, { signal: ctx.signal });

  nextBtn.addEventListener('click', () => {
    if (st.step < 3 && st.phase !== 'running') setStep(st.step + 1);
  }, { signal: ctx.signal });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteIcon();
    }
  }, { signal: ctx.signal });

  function getCanvasPt(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  canvas.addEventListener('pointerdown', e => {
    if (st.phase === 'guess' || st.phase === 'running') return;
    const pt = getCanvasPt(e);
    const lay = getLayout();

    if (st.step === 2 && st.books < 3) {
      const spares = getSpareBooks(lay);
      for (const sb of spares) {
        if (pt.x >= sb.x - 6 && pt.x <= sb.x + sb.w + 6 && pt.y >= sb.y - 6 && pt.y <= sb.y + sb.h + 6) {
          st.dragBook = { index: sb.index, x: sb.x, y: sb.y, offX: pt.x - sb.x, offY: pt.y - sb.y };
          canvas.setPointerCapture(e.pointerId);
          return;
        }
      }
    }

    if (st.step === 1 || st.step === 2) {
      const gh = getGateHitbox(lay);
      if (Math.hypot(pt.x - gh.x, pt.y - gh.y) <= gh.r + 8) {
        startRun(false);
      }
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', e => {
    if (!st.dragBook) return;
    const pt = getCanvasPt(e);
    st.dragBook.x = pt.x - st.dragBook.offX;
    st.dragBook.y = pt.y - st.dragBook.offY;
  }, { signal: ctx.signal });

  canvas.addEventListener('pointerup', () => {
    if (!st.dragBook) return;
    const lay = getLayout();
    const tx = lay.stackCenterX - lay.bookW * 0.5;
    const ty = lay.deskY - (st.books + 1) * lay.bookH;
    const dist = Math.hypot((st.dragBook.x - tx), (st.dragBook.y - ty));
    st.dragBook = null;
    if (dist < lay.bookW * 1.1) {
      addBook();
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointercancel', () => {
    st.dragBook = null;
  }, { signal: ctx.signal });

  root.addEventListener('keydown', e => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.code === 'Space') {
      if ((st.step === 1 || st.step === 2) && st.phase !== 'guess' && st.phase !== 'running') {
        e.preventDefault();
        startRun(false);
      }
    } else if (e.code === 'KeyB') {
      if (st.step === 2 && st.phase !== 'guess' && st.phase !== 'running' && st.books < 3) {
        e.preventDefault();
        addBook();
      }
    } else if (e.code === 'KeyR') {
      if (st.phase !== 'running') {
        e.preventDefault();
        if (st.step === 1) {
          clearRunPositions();
          st.phase = st.guess1 ? 'ready' : 'guess';
          renderUI();
        } else if (st.step === 2) {
          st.books = 1;
          clearRunPositions();
          st.phase = st.guess2 ? 'ready' : 'guess';
          renderUI();
        } else {
          setStep(3);
        }
      }
    }
  }, { signal: ctx.signal });

  updateMuteIcon();
  resizeCanvas();

  if (ctx.shot === 'poster') {
    applyPosterShot();
  } else {
    setStep(1);
  }

  ctx.onTick(dt => {
    stepSimulation(dt);
    renderScene();
  });

  (window.__labs ||= {})['A1_ramp'] = {
    setStep(n) {
      setStep(n);
    },
    setParam(key, value) {
      if (key === 'books') {
        const b = Math.max(1, Math.min(3, Number(value) || 1));
        st.books = b;
        clearRunPositions();
        if (st.phase !== 'guess') st.phase = 'ready';
        renderUI();
      }
    },
    run() {
      if (st.step === 1) {
        if (!st.guess1) st.guess1 = '不能';
        st.books = 1;
        st.phase = 'ready';
        startRun(false);
      } else if (st.step === 2) {
        if (!st.guess2) st.guess2 = '跑得比較快';
        if (st.books === 1) st.books = 3;
        st.phase = 'ready';
        startRun(false);
      } else {
        startSeqReplay();
      }
    },
    state() {
      return {
        step: st.step,
        phase: st.phase,
        books: st.books,
        carSpeedAtBottom: st.carSpeedAtBottom,
        marbleSpeed: st.marbleSpeed,
        marbleDistance: st.marbleDistance,
        inCup: st.inCup,
        flags: st.flags.map(f => ({ ...f }))
      };
    }
  };

  return { reset, destroy };
}
