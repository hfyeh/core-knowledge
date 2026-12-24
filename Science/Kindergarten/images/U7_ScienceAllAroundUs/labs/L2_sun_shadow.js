export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--bd:#d7e6e8;--tx:#1f3436;--sub:#5e7376;--pri:#1f555c;--pri-lt:#e6f5f7;--acc:#f2a28a;--light:#e3a600;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--tx);background:var(--bg);border:1px solid var(--bd);border-radius:14px;padding:12px;box-sizing:border-box;width:100%;max-width:800px;margin:0 auto}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab-tabs{display:flex;flex-wrap:wrap;gap:6px;flex:1}.lab-tabs .ck-ui-tab{min-height:44px;padding:6px 12px;font-size:15px}.lab-mute-wrap{flex:0 0 auto}.lab-mute-wrap .ck-ui-icon{min-width:44px;min-height:44px;font-size:18px}.lab-stage{width:100%;border:1px solid var(--bd);border-radius:14px;overflow:hidden;background:#dff0f8;margin-bottom:10px;position:relative}.lab-canvas{display:block;width:100%;touch-action:none;outline-offset:-3px}.lab-grid{display:grid;grid-template-columns:1.25fr 0.75fr;gap:10px;align-items:stretch}.lab-card{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:10px}.lab-msg{font-size:16px;line-height:1.5;margin:0}.lab-msg-strong{font-weight:700;color:var(--pri)}.lab-quote{font-size:15px;line-height:1.45;color:var(--sub);background:var(--pri-lt);border-left:4px solid var(--pri);border-radius:8px;padding:8px 10px;margin:0}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.lab-choices .ck-ui-choice{flex:1 1 120px;min-height:44px;padding:8px 10px;font-size:15px}.lab-ctrl{justify-content:space-between}.lab-ops{display:flex;flex-direction:column;gap:8px}.lab-ops .ck-ui-op,.lab-ops .ck-ui-sec{width:100%;min-height:44px;padding:8px 12px;font-size:15px}.lab-nav-wrap .ck-ui-nav{display:flex;gap:8px;justify-content:space-between;margin-top:auto}.lab-nav-wrap .ck-ui-prev,.lab-nav-wrap .ck-ui-next{flex:1;min-height:44px;padding:8px 10px;font-size:15px}.lab-hint{font-size:14px;color:var(--sub);margin:0}.is-hidden{display:none !important}@media (max-width:559px){.lab{padding:8px}.lab-grid{grid-template-columns:1fr}.lab-tabs .ck-ui-tab{flex:1 1 calc(33% - 6px);padding:6px 6px;font-size:14px}}";
export const html = "<div class=\"lab\"><div class=\"lab-top\"><div class=\"ck-ui-tabs lab-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step-btn=\"1\" role=\"tab\" aria-selected=\"true\">① 早晨太陽</button><button type=\"button\" class=\"ck-ui-tab\" data-step-btn=\"2\" role=\"tab\" aria-selected=\"false\">② 中午太陽</button><button type=\"button\" class=\"ck-ui-tab\" data-step-btn=\"3\" role=\"tab\" aria-selected=\"false\">③ 傍晚太陽</button></div><div class=\"lab-mute-wrap\"><button type=\"button\" class=\"ck-ui-icon\" data-mute aria-label=\"切換聲音\">🔊</button></div></div><div class=\"lab-stage\" data-stage><canvas class=\"lab-canvas\" data-canvas tabindex=\"0\" aria-label=\"太陽與影子的互動公園場景，可以用滑鼠拖動太陽，或按左右方向鍵與數字鍵 1、2、3 移動太陽\"></canvas></div><div class=\"lab-grid\"><div class=\"lab-card\" data-msg-card><p class=\"lab-msg\" data-q></p><div class=\"lab-choices\" data-choices></div><p class=\"lab-msg lab-msg-strong is-hidden\" data-res-lead></p><p class=\"lab-msg is-hidden\" data-res-body></p><p class=\"lab-quote is-hidden\" data-quote></p></div><div class=\"lab-card lab-ctrl\"><div class=\"lab-ops\" data-ops><button type=\"button\" class=\"ck-ui-op is-hidden\" data-op-move></button><button type=\"button\" class=\"ck-ui-sec is-hidden\" data-retry>再試一次</button><p class=\"lab-hint is-hidden\" data-hint></p></div><div class=\"lab-nav-wrap\"><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-prev>← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-next>下一步 →</button></div></div></div></div></div>";
export function mount(root, ctx) {
  const STEPS = {
    1: {
      targetDeg: 18,
      opLabel: '移到早晨',
      hint: '拖動太陽到左邊，或按「移到早晨」',
      question: '早晨太陽剛升起、還很低的時候，大樹的影子會？',
      choices: [
        { id: 'long', label: '📏 很長' },
        { id: 'short', label: '🤏 很短' },
        { id: 'none', label: '❓ 沒有影子' }
      ],
      correct: 'long',
      resOk: '答對了！早晨太陽低低的，影子好長喔！',
      resNo: '原來如此！早晨太陽低低的，影子好長喔！',
      resBody: '陽光斜斜照過來，影子往右邊拉得好長。',
      quote: '課本說：「影子在早晨和傍晚比較長。」',
      markKey: 'morning',
      markLabel: '早晨：長'
    },
    2: {
      targetDeg: 90,
      opLabel: '移到中午',
      hint: '拖動太陽到正上方，或按「移到中午」',
      question: '太陽升到正上方的中午時，影子會變得？',
      choices: [
        { id: 'shorter', label: '🤏 比早晨更短' },
        { id: 'longer', label: '📏 比早晨更長' },
        { id: 'same', label: '🟰 一樣長' }
      ],
      correct: 'shorter',
      resOk: '答對了！中午太陽高高在頭頂，影子變得最短！',
      resNo: '原來如此！中午太陽高高在頭頂，影子變得最短！',
      resBody: '陽光從頭頂照下來，樹下的影子縮成短短一小塊。',
      quote: '課本說：「影子在早晨和傍晚比較長，在正午時最短。」',
      markKey: 'noon',
      markLabel: '中午：最短'
    },
    3: {
      targetDeg: 162,
      opLabel: '移到傍晚',
      hint: '拖動太陽到右邊，或按「移到傍晚」',
      question: '傍晚太陽移動到另一邊低下去時，影子會指向哪裡？',
      choices: [
        { id: 'opp', label: '↩️ 相反方向、變長' },
        { id: 'same', label: '➡️ 跟早晨一樣方向' },
        { id: 'gone', label: '❓ 不見了' }
      ],
      correct: 'opp',
      resOk: '答對了！影子又變長了，而且指往相反方向！',
      resNo: '原來如此！影子又變長了，而且指往相反方向！',
      resBody: '傍晚太陽在對面天空低下去，影子往左邊拉長了。',
      quote: '課本說：「太陽落下的位置，是在太陽升起位置的對面天空中。當太陽在天空中移動時，影子會產生改變。」',
      markKey: 'evening',
      markLabel: '傍晚：長'
    }
  };

  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const c = canvas.getContext('2d');
  const stepBtns = [...root.querySelectorAll('[data-step-btn]')];
  const muteBtn = root.querySelector('[data-mute]');
  const qEl = root.querySelector('[data-q]');
  const choicesEl = root.querySelector('[data-choices]');
  const resLeadEl = root.querySelector('[data-res-lead]');
  const resBodyEl = root.querySelector('[data-res-body]');
  const quoteEl = root.querySelector('[data-quote]');
  const opMoveBtn = root.querySelector('[data-op-move]');
  const retryBtn = root.querySelector('[data-retry]');
  const hintEl = root.querySelector('[data-hint]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 640;
  let h = 412;
  let step = 1;
  let phase = 'guess';
  let choice = null;
  let sunDeg = 18;
  let targetDeg = 18;
  let animating = false;
  let dragging = false;
  let t = 0;
  let flash = 0;
  let popText = '';
  let popAlpha = 0;
  let marks = { morning: null, noon: null, evening: null };
  let activeNodes = [];

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, k) {
    return a + (b - a) * k;
  }

  function lerpColor(c1, c2, k) {
    const r = Math.round(lerp(c1[0], c2[0], k));
    const g = Math.round(lerp(c1[1], c2[1], k));
    const b = Math.round(lerp(c1[2], c2[2], k));
    return `rgb(${r},${g},${b})`;
  }

  function beep(freq, dur, type = 'sine', gainVal = 0.08) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    try {
      const ac = ctx.audio.context;
      if (ac.state === 'suspended') ac.resume();
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ac.currentTime);
      gain.gain.setValueAtTime(gainVal, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + dur);
      activeNodes.push(osc);
      osc.onended = () => {
        activeNodes = activeNodes.filter(n => n !== osc);
      };
    } catch (_) {}
  }

  function stopAudio() {
    activeNodes.forEach(n => {
      try { n.stop(); } catch (_) {}
    });
    activeNodes = [];
  }

  function syncMute() {
    const on = ctx.audio ? ctx.audio.enabled : true;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-pressed', on ? 'false' : 'true');
  }

  function getLayout() {
    const groundY = Math.round(h * 0.72);
    const cx = w * 0.5;
    const arcR = Math.min(w * 0.42, (groundY - 46) * 0.92);
    const treeH = Math.min(118, arcR * 0.62);
    const maxShadow = Math.min(155, w * 0.34);
    const rad = (sunDeg * Math.PI) / 180;
    const sunX = cx - Math.cos(rad) * arcR;
    const sunY = groundY - Math.sin(rad) * arcR;
    const elevDeg = sunDeg <= 90 ? sunDeg : 180 - sunDeg;
    const elevRad = (Math.max(elevDeg, 12) * Math.PI) / 180;
    let rawLen = treeH / Math.tan(elevRad);
    if (Math.abs(sunDeg - 90) < 10) rawLen = 22;
    const shadowLen = clamp(rawLen * 0.48, 20, maxShadow);
    const shadowDir = sunDeg < 88 ? 1 : sunDeg > 92 ? -1 : 0;
    const shadowX = shadowDir === 0 ? cx : cx + shadowDir * shadowLen;
    return { groundY, cx, arcR, treeH, maxShadow, sunX, sunY, shadowLen, shadowDir, shadowX };
  }

  function setCanvasSize() {
    const rect = stage.getBoundingClientRect();
    const cssW = clamp(Math.floor(rect.width || 600), 280, 800);
    const ratio = cssW >= 560 ? 1.55 : 1.15;
    const cssH = clamp(Math.round(cssW / ratio), 240, 520);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = cssW;
    h = cssH;
    canvas.style.width = cssW + 'px';
    canvas.style.height = cssH + 'px';
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function recordMark(key) {
    const L = getLayout();
    const label = key === 'morning' ? '早晨：長' : key === 'noon' ? '中午：最短' : '傍晚：長';
    marks[key] = {
      dir: L.shadowDir,
      len: L.shadowLen,
      label
    };
  }

  function triggerDone(key) {
    phase = 'result';
    recordMark(key);
    flash = reducedMotion ? 0 : 1;
    popText = key === 'noon' ? '縮短短！' : '變長長！';
    popAlpha = 1;
    beep(523, 0.14, 'triangle', 0.08);
    setTimeout(() => beep(659, 0.2, 'triangle', 0.08), 110);
    renderUI();
  }

  function moveToStepTarget(animate = true) {
    const cfg = STEPS[step];
    targetDeg = cfg.targetDeg;
    if (!animate || reducedMotion) {
      sunDeg = targetDeg;
      animating = false;
      triggerDone(cfg.markKey);
    } else {
      animating = true;
      beep(392, 0.12, 'sine', 0.06);
    }
  }

  function renderChoices() {
    const cfg = STEPS[step];
    choicesEl.innerHTML = '';
    cfg.choices.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (choice === item.id ? ' is-selected' : '');
      btn.textContent = item.label;
      btn.addEventListener('click', () => {
        choice = item.id;
        if (phase === 'guess') {
          phase = 'do';
          beep(440, 0.08, 'sine', 0.06);
        }
        renderUI();
      }, { signal: ctx.signal });
      choicesEl.appendChild(btn);
    });
  }

  function renderUI() {
    const cfg = STEPS[step];
    stepBtns.forEach(btn => {
      const n = Number(btn.dataset.stepBtn);
      const active = n === step;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    qEl.textContent = cfg.question;
    renderChoices();

    const showOp = phase === 'do' || phase === 'result';
    opMoveBtn.classList.toggle('is-hidden', !showOp);
    opMoveBtn.textContent = cfg.opLabel;
    hintEl.classList.toggle('is-hidden', phase !== 'do');
    hintEl.textContent = cfg.hint;

    const showRes = phase === 'result';
    resLeadEl.classList.toggle('is-hidden', !showRes);
    resBodyEl.classList.toggle('is-hidden', !showRes);
    quoteEl.classList.toggle('is-hidden', !showRes);
    retryBtn.classList.toggle('is-hidden', !showRes);

    if (showRes) {
      resLeadEl.textContent = choice === cfg.correct ? cfg.resOk : cfg.resNo;
      resBodyEl.textContent = cfg.resBody;
      quoteEl.textContent = cfg.quote;
    }

    prevBtn.disabled = step <= 1;
    nextBtn.disabled = step >= 3;
    syncMute();
  }

  function setStep(n, keepSun = false) {
    step = clamp(Number(n) || 1, 1, 3);
    phase = 'guess';
    choice = null;
    animating = false;
    dragging = false;
    if (!keepSun) {
      sunDeg = step === 1 ? 18 : step === 2 ? 18 : 90;
      targetDeg = sunDeg;
    }
    renderUI();
  }

  function reset() {
    marks = { morning: null, noon: null, evening: null };
    flash = 0;
    popAlpha = 0;
    setStep(1, false);
  }

  function drawCloud(x, y, s) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.fillStyle = 'rgba(255,255,255,0.88)';
    c.beginPath();
    c.arc(-20, 6, 16, 0, Math.PI * 2);
    c.arc(0, -4, 22, 0, Math.PI * 2);
    c.arc(22, 6, 17, 0, Math.PI * 2);
    c.arc(4, 10, 18, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawSky() {
    let topCol, midCol, botCol;
    if (sunDeg <= 90) {
      const k = clamp((sunDeg - 15) / 75, 0, 1);
      topCol = lerpColor([143, 194, 232], [116, 188, 240], k);
      midCol = lerpColor([228, 212, 224], [182, 226, 250], k);
      botCol = lerpColor([252, 224, 206], [228, 246, 255], k);
    } else {
      const k = clamp((sunDeg - 90) / 75, 0, 1);
      topCol = lerpColor([116, 188, 240], [218, 138, 112], k);
      midCol = lerpColor([182, 226, 250], [248, 184, 128], k);
      botCol = lerpColor([228, 246, 255], [254, 224, 166], k);
    }
    const g = c.createLinearGradient(0, 0, 0, h * 0.72);
    g.addColorStop(0, topCol);
    g.addColorStop(0.55, midCol);
    g.addColorStop(1, botCol);
    c.fillStyle = g;
    c.fillRect(0, 0, w, h * 0.74);

    const drift = reducedMotion ? 0 : (t * 8) % (w + 180);
    drawCloud(((drift + 90) % (w + 180)) - 90, h * 0.16, w < 500 ? 0.65 : 0.85);
    drawCloud(((drift * 0.6 + w * 0.65) % (w + 180)) - 90, h * 0.25, w < 500 ? 0.55 : 0.72);
  }

  function drawArc(L) {
    c.save();
    c.strokeStyle = 'rgba(255,255,255,0.8)';
    c.lineWidth = 3;
    c.setLineDash([8, 8]);
    c.beginPath();
    c.arc(L.cx, L.groundY, L.arcR, Math.PI, 0, false);
    c.stroke();
    c.setLineDash([]);

    c.font = 'bold 15px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    c.textAlign = 'center';
    c.fillStyle = 'rgba(31,52,54,0.8)';
    const leftX = L.cx - L.arcR;
    const rightX = L.cx + L.arcR;
    c.fillText('東（日出）', clamp(leftX + 18, 48, w - 48), L.groundY - 12);
    c.fillText('西（日落）', clamp(rightX - 18, 48, w - 48), L.groundY - 12);
    c.fillText('中午', L.cx, Math.max(20, L.groundY - L.arcR - 12));
    c.restore();
  }

  function drawGround(L) {
    const g = c.createLinearGradient(0, L.groundY, 0, h);
    g.addColorStop(0, '#a8d986');
    g.addColorStop(1, '#79b862');
    c.fillStyle = g;
    c.fillRect(0, L.groundY, w, h - L.groundY);

    c.strokeStyle = '#6da656';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(0, L.groundY);
    c.lineTo(w, L.groundY);
    c.stroke();

    const sway = reducedMotion ? 0 : Math.sin(t * 2.2) * 3;
    c.strokeStyle = '#5c9448';
    c.lineWidth = 2.5;
    c.lineCap = 'round';
    const tufts = [0.12, 0.24, 0.78, 0.89];
    tufts.forEach((p, idx) => {
      const x = w * p;
      const y = L.groundY + 18 + (idx % 2) * 14;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x - 4 + sway, y - 9, x - 6 + sway, y - 13);
      c.moveTo(x, y);
      c.quadraticCurveTo(x + 2 + sway, y - 10, x + 5 + sway, y - 14);
      c.stroke();
    });
  }

  function drawShadowMarks(L) {
    const list = [
      { key: 'morning', yOff: 28, color: 'rgba(31,85,92,0.55)' },
      { key: 'noon', yOff: 54, color: 'rgba(194,64,122,0.6)' },
      { key: 'evening', yOff: 28, color: 'rgba(224,96,58,0.65)' }
    ];
    c.save();
    c.font = 'bold 15px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    c.textAlign = 'center';
    list.forEach(item => {
      const m = marks[item.key];
      if (!m) return;
      const y = L.groundY + item.yOff;
      const x1 = m.dir === 0 ? L.cx - m.len * 0.65 : L.cx;
      const x2 = m.dir === 0 ? L.cx + m.len * 0.65 : L.cx + m.dir * m.len;
      c.strokeStyle = item.color;
      c.lineWidth = 3;
      c.setLineDash([6, 5]);
      c.beginPath();
      c.moveTo(x1, y);
      c.lineTo(x2, y);
      c.stroke();
      c.setLineDash([]);

      c.fillStyle = item.color;
      c.beginPath();
      c.arc(x2, y, 4.5, 0, Math.PI * 2);
      c.fill();

      const lx = m.dir === 0 ? L.cx : (x1 + x2) * 0.5;
      const ly = item.key === 'noon' ? y + 20 : y + 18;
      const textW = c.measureText(m.label).width + 12;
      const bx = clamp(lx - textW * 0.5, 6, w - textW - 6);
      c.fillStyle = 'rgba(255,255,255,0.9)';
      c.beginPath();
      c.roundRect(bx, ly - 15, textW, 22, 8);
      c.fill();
      c.fillStyle = '#1f3436';
      c.fillText(m.label, bx + textW * 0.5, ly + 1);
    });
    c.restore();
  }

  function drawRays(L) {
    c.save();
    c.strokeStyle = 'rgba(255, 228, 120, 0.48)';
    c.lineWidth = 3;
    c.setLineDash([10, 7]);
    const targets = [
      { x: L.cx, y: L.groundY - L.treeH * 0.92 },
      { x: L.cx + (L.shadowDir === 0 ? 0 : L.shadowDir * L.shadowLen * 0.95), y: L.groundY + 4 }
    ];
    targets.forEach(pt => {
      c.beginPath();
      c.moveTo(L.sunX, L.sunY);
      c.lineTo(pt.x, pt.y);
      c.stroke();
    });
    c.setLineDash([]);
    c.restore();
  }

  function drawShadow(L) {
    c.save();
    const grad = c.createLinearGradient(L.cx, L.groundY, L.shadowX, L.groundY);
    grad.addColorStop(0, 'rgba(34, 62, 52, 0.62)');
    grad.addColorStop(1, 'rgba(34, 62, 52, 0.34)');
    c.fillStyle = grad;
    c.beginPath();
    if (L.shadowDir === 0) {
      c.ellipse(L.cx, L.groundY + 6, 26, 10, 0, 0, Math.PI * 2);
    } else {
      const tipX = L.cx + L.shadowDir * L.shadowLen;
      c.moveTo(L.cx, L.groundY - 5);
      c.quadraticCurveTo(L.cx + L.shadowDir * L.shadowLen * 0.55, L.groundY - 12, tipX, L.groundY + 5);
      c.quadraticCurveTo(L.cx + L.shadowDir * L.shadowLen * 0.55, L.groundY + 18, L.cx, L.groundY + 11);
      c.closePath();
    }
    c.fill();
    c.restore();
  }

  function drawTree(L) {
    const cx = L.cx;
    const gy = L.groundY;
    const th = L.treeH;
    c.save();
    // Trunk
    c.fillStyle = '#8b5e3c';
    c.strokeStyle = '#5a3a22';
    c.lineWidth = 2.5;
    c.beginPath();
    c.roundRect(cx - 10, gy - th * 0.48, 20, th * 0.52, 6);
    c.fill();
    c.stroke();

    // Canopy
    const cy = gy - th * 0.68;
    const r = Math.max(28, th * 0.34);
    c.fillStyle = '#4f9e52';
    c.strokeStyle = '#2d6833';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(cx - r * 0.52, cy + r * 0.2, r * 0.68, 0, Math.PI * 2);
    c.arc(cx + r * 0.52, cy + r * 0.2, r * 0.68, 0, Math.PI * 2);
    c.arc(cx, cy - r * 0.28, r * 0.85, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Highlight
    c.fillStyle = 'rgba(182, 238, 146, 0.5)';
    c.beginPath();
    c.arc(cx - r * 0.25, cy - r * 0.48, r * 0.36, 0, Math.PI * 2);
    c.fill();

    // Little face
    c.fillStyle = '#244729';
    c.beginPath();
    c.arc(cx - 8, cy - 2, 3, 0, Math.PI * 2);
    c.arc(cx + 8, cy - 2, 3, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#244729';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(cx, cy + 2, 5, 0.1 * Math.PI, 0.9 * Math.PI);
    c.stroke();
    c.restore();
  }

  function drawSun(L) {
    const pulse = reducedMotion ? 0 : Math.sin(t * 3.5) * 2.5;
    c.save();
    c.translate(L.sunX, L.sunY);

    // Glow
    const glow = c.createRadialGradient(0, 0, 14, 0, 0, 44 + pulse);
    glow.addColorStop(0, 'rgba(255, 214, 68, 0.85)');
    glow.addColorStop(1, 'rgba(255, 214, 68, 0)');
    c.fillStyle = glow;
    c.beginPath();
    c.arc(0, 0, 44 + pulse, 0, Math.PI * 2);
    c.fill();

    // Rays
    c.strokeStyle = '#f5b301';
    c.lineWidth = 4;
    c.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + (reducedMotion ? 0 : t * 0.25);
      c.beginPath();
      c.moveTo(Math.cos(a) * 25, Math.sin(a) * 25);
      c.lineTo(Math.cos(a) * (33 + pulse * 0.5), Math.sin(a) * (33 + pulse * 0.5));
      c.stroke();
    }

    // Core
    const sunColor = sunDeg > 130 ? '#ff8b3d' : '#ffd43b';
    c.fillStyle = sunColor;
    c.strokeStyle = '#d98a00';
    c.lineWidth = 2.5;
    c.beginPath();
    c.arc(0, 0, 21, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Smile
    c.fillStyle = '#5c3b00';
    c.beginPath();
    c.arc(-6, -3, 2.5, 0, Math.PI * 2);
    c.arc(6, -3, 2.5, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#5c3b00';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(0, 1, 5.5, 0.12 * Math.PI, 0.88 * Math.PI);
    c.stroke();

    if (phase === 'do' && !dragging) {
      c.font = 'bold 15px system-ui, -apple-system, "Noto Sans TC", sans-serif';
      c.textAlign = 'center';
      c.fillStyle = '#1f3436';
      c.fillText('拖我！', 0, -34);
    }
    c.restore();
  }

  function drawPop() {
    if (popAlpha <= 0.02) return;
    c.save();
    c.globalAlpha = popAlpha;
    c.font = 'bold 22px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    c.textAlign = 'center';
    c.fillStyle = '#1f555c';
    c.strokeStyle = '#ffffff';
    c.lineWidth = 5;
    c.strokeText(popText, w * 0.5, h * 0.42 - (1 - popAlpha) * 20);
    c.fillText(popText, w * 0.5, h * 0.42 - (1 - popAlpha) * 20);
    c.restore();
  }

  function draw() {
    const L = getLayout();
    c.clearRect(0, 0, w, h);
    drawSky();
    drawArc(L);
    drawGround(L);
    drawShadowMarks(L);
    drawRays(L);
    drawShadow(L);
    drawTree(L);
    drawSun(L);
    if (flash > 0.01) {
      c.fillStyle = `rgba(255,255,255,${flash * 0.35})`;
      c.fillRect(0, 0, w, h);
    }
    drawPop();
  }

  function getPointerAngle(ev) {
    const rect = canvas.getBoundingClientRect();
    const px = ev.clientX - rect.left;
    const py = ev.clientY - rect.top;
    const L = getLayout();
    const dx = px - L.cx;
    const dy = L.groundY - py;
    if (dy < 8) return dx < 0 ? 15 : 165;
    let deg = (Math.atan2(dy, -dx) * 180) / Math.PI;
    return clamp(deg, 15, 165);
  }

  canvas.addEventListener('pointerdown', ev => {
    if (phase === 'guess') return;
    const rect = canvas.getBoundingClientRect();
    const px = ev.clientX - rect.left;
    const py = ev.clientY - rect.top;
    const L = getLayout();
    const dist = Math.hypot(px - L.sunX, py - L.sunY);
    if (dist <= 52) {
      dragging = true;
      animating = false;
      canvas.setPointerCapture(ev.pointerId);
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointermove', ev => {
    if (!dragging) return;
    sunDeg = getPointerAngle(ev);
    const cfg = STEPS[step];
    if (Math.abs(sunDeg - cfg.targetDeg) <= 10) {
      recordMark(cfg.markKey);
      if (phase === 'do') triggerDone(cfg.markKey);
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointerup', ev => {
    if (!dragging) return;
    dragging = false;
    try { canvas.releasePointerCapture(ev.pointerId); } catch (_) {}
    const cfg = STEPS[step];
    if (phase === 'do' && Math.abs(sunDeg - cfg.targetDeg) <= 22) {
      moveToStepTarget(true);
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('keydown', ev => {
    if (ev.key === '1') { setStep(1, true); sunDeg = 18; targetDeg = 18; }
    else if (ev.key === '2') { setStep(2, true); sunDeg = 90; targetDeg = 90; }
    else if (ev.key === '3') { setStep(3, true); sunDeg = 162; targetDeg = 162; }
    else if (ev.key === 'ArrowLeft' && phase !== 'guess') {
      sunDeg = clamp(sunDeg - 6, 15, 165);
      ev.preventDefault();
    } else if (ev.key === 'ArrowRight' && phase !== 'guess') {
      sunDeg = clamp(sunDeg + 6, 15, 165);
      ev.preventDefault();
    }
  }, { signal: ctx.signal });

  stepBtns.forEach(btn => {
    btn.addEventListener('click', () => setStep(Number(btn.dataset.stepBtn), false), { signal: ctx.signal });
  });

  opMoveBtn.addEventListener('click', () => {
    if (phase === 'guess') return;
    moveToStepTarget(true);
  }, { signal: ctx.signal });

  retryBtn.addEventListener('click', () => {
    phase = 'do';
    sunDeg = step === 1 ? 45 : step === 2 ? 25 : 85;
    targetDeg = sunDeg;
    animating = false;
    renderUI();
  }, { signal: ctx.signal });

  prevBtn.addEventListener('click', () => { if (step > 1) setStep(step - 1, false); }, { signal: ctx.signal });
  nextBtn.addEventListener('click', () => { if (step < 3) setStep(step + 1, false); }, { signal: ctx.signal });

  muteBtn.addEventListener('click', () => {
    if (ctx.audio) ctx.audio.setEnabled(!ctx.audio.enabled);
    syncMute();
  }, { signal: ctx.signal });

  const ro = new ResizeObserver(() => {
    setCanvasSize();
    draw();
  });
  ro.observe(stage);

  ctx.onTick(dt => {
    t += dt * 0.001;
    if (animating) {
      const diff = targetDeg - sunDeg;
      if (Math.abs(diff) < 0.8) {
        sunDeg = targetDeg;
        animating = false;
        triggerDone(STEPS[step].markKey);
      } else {
        sunDeg += diff * 0.14;
      }
    }
    if (flash > 0) flash = Math.max(0, flash - 0.05);
    if (popAlpha > 0) popAlpha = Math.max(0, popAlpha - 0.015);
    draw();
  });

  setCanvasSize();
  if (ctx.shot === 'poster') {
    step = 3;
    phase = 'result';
    choice = 'opp';
    sunDeg = 162;
    targetDeg = 162;
    marks = {
      morning: { dir: 1, len: 132, label: '早晨：長' },
      noon: { dir: 0, len: 22, label: '中午：最短' },
      evening: { dir: -1, len: 132, label: '傍晚：長' }
    };
  }
  renderUI();
  draw();

  (window.__labs ||= {})['sun_shadow'] = {
    setStep: n => setStep(n, false),
    setParam: (k, v) => {
      if (k === 'sunDeg') {
        sunDeg = clamp(Number(v) || 90, 15, 165);
        targetDeg = sunDeg;
        draw();
      }
    },
    run: () => {
      if (phase === 'guess') {
        choice = STEPS[step].correct;
        phase = 'do';
      }
      moveToStepTarget(false);
    },
    state: () => {
      const L = getLayout();
      return {
        step,
        phase,
        sunPos: Math.round(sunDeg),
        shadowDir: L.shadowDir > 0 ? 'right' : L.shadowDir < 0 ? 'left' : 'center',
        shadowLen: Math.round(L.shadowLen)
      };
    }
  };

  return {
    reset,
    destroy: () => {
      ro.disconnect();
      stopAudio();
    }
  };
}
