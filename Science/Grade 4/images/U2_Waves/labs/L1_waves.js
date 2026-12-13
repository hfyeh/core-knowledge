export const css = ".lab{--bg-card:#ffffff;--bg-soft:#f4f8f8;--border:#d7e6e8;--text-main:#1f3436;--text-sub:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text-main);background:var(--bg-soft);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-topbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.ck-ui-tabs{display:flex;flex:1;min-width:0;gap:6px;flex-wrap:nowrap}.ck-ui-tab{flex:1;min-width:0;min-height:44px;padding:6px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-flex;align-items:center;justify-content:center}.ck-ui-icon{flex:0 0 auto;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.lab-stage{position:relative;width:100%;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:#d8eff5;margin-bottom:12px}.lab-canvas{display:block;width:100%;touch-action:none;outline:none}.lab-body{display:grid;grid-template-columns:1fr;gap:12px}@media (min-width:560px){.lab-body{grid-template-columns:1.25fr 1fr;align-items:stretch}}.lab-card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:14px}.lab-msg{display:flex;flex-direction:column;gap:10px}.lab-prompt{margin:0;font-size:16px;font-weight:700;line-height:1.5;color:var(--text-main)}.lab-choices{display:flex;flex-wrap:wrap;gap:8px}.ck-ui-choice{flex:1 1 auto;min-width:84px;min-height:44px;padding:8px 12px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.lab-result{background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;padding:10px 12px;display:flex;flex-direction:column;gap:6px}.lab-result p{margin:0;font-size:15px;line-height:1.5}.lab-quote{color:var(--primary);font-weight:600}.lab-table-wrap{overflow-x:auto}.lab-table{width:100%;border-collapse:collapse;font-size:14px;text-align:center}.lab-table th,.lab-table td{border:1px solid var(--border);padding:6px 8px}.lab-table th{background:var(--bg-soft);color:var(--text-sub);font-weight:600}.lab-ctrl{display:flex;flex-direction:column;gap:12px}.lab-ctrl-empty{margin:0;font-size:14px;color:var(--text-sub);line-height:1.5}.lab-ctrl-group{display:flex;flex-direction:column;gap:6px}.lab-ctrl-label{font-size:14px;font-weight:700;color:var(--text-sub)}.lab-op-row{display:flex;gap:6px;flex-wrap:nowrap}.ck-ui-op{flex:1;min-width:0;min-height:44px;padding:8px 10px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.lab-sec-row{display:flex;gap:8px}.ck-ui-sec{flex:1;min-height:44px;padding:8px 12px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.ck-ui-nav{display:flex;width:100%;gap:8px;justify-content:flex-end;margin-top:12px}.ck-ui-prev,.ck-ui-next{flex:0 1 auto;min-width:112px;min-height:44px;padding:8px 16px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.is-hidden{display:none !important}@media (max-width:520px){.lab{padding:10px}.ck-ui-tabs{gap:4px}.ck-ui-tab{font-size:12px;padding:4px 4px}}";
export const html = "<div class=\"lab\"><div class=\"lab-topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 波高</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 波長</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 最顛簸</button></div><button type=\"button\" class=\"ck-ui-icon\" data-act=\"mute\" aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" tabindex=\"0\" aria-label=\"造浪機海面波動模擬畫面\"></canvas></div><div class=\"lab-body\"><div class=\"lab-card lab-msg\"><p class=\"lab-prompt\" data-el=\"prompt\"></p><div class=\"lab-choices\" data-el=\"choices\"></div><div class=\"lab-result is-hidden\" data-el=\"result\"></div><div class=\"lab-table-wrap is-hidden\" data-el=\"tableWrap\"><table class=\"lab-table\"><thead><tr><th>第幾次</th><th>波高・波長</th><th>10 秒內的波峰</th></tr></thead><tbody data-el=\"recordsBody\"></tbody></table></div></div><div class=\"lab-card lab-ctrl\"><p class=\"lab-ctrl-empty\" data-el=\"ctrlEmpty\">先在左邊選一個猜測答案，就會出現操作按鈕喔！</p><div class=\"lab-ctrl-group is-hidden\" data-el=\"heightGroup\"><span class=\"lab-ctrl-label\">波高</span><div class=\"lab-op-row\"><button type=\"button\" class=\"ck-ui-op\" data-height=\"s\">小</button><button type=\"button\" class=\"ck-ui-op\" data-height=\"m\">中</button><button type=\"button\" class=\"ck-ui-op\" data-height=\"l\">大</button></div></div><div class=\"lab-ctrl-group is-hidden\" data-el=\"lengthGroup\"><span class=\"lab-ctrl-label\">波長</span><div class=\"lab-op-row\"><button type=\"button\" class=\"ck-ui-op\" data-length=\"long\">長</button><button type=\"button\" class=\"ck-ui-op\" data-length=\"mid\">中</button><button type=\"button\" class=\"ck-ui-op\" data-length=\"short\">短</button></div></div><div class=\"lab-ctrl-group is-hidden\" data-el=\"countGroup\"><div class=\"lab-op-row\"><button type=\"button\" class=\"ck-ui-op\" data-act=\"count\">▶ 數 10 秒</button></div></div><div class=\"lab-sec-row is-hidden\" data-el=\"secGroup\"><button type=\"button\" class=\"ck-ui-sec\" data-act=\"retry\">再試一次</button></div></div></div><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" data-act=\"prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" data-act=\"next\">下一步 →</button></div></div>";
export function mount(root, ctx) {
  const signal = ctx?.signal;
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = root.querySelector('.lab-canvas');
  const g2d = canvas.getContext('2d');
  const stage = root.querySelector('.lab-stage');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const muteBtn = root.querySelector('[data-act="mute"]');
  const promptEl = root.querySelector('[data-el="prompt"]');
  const choicesEl = root.querySelector('[data-el="choices"]');
  const resultEl = root.querySelector('[data-el="result"]');
  const tableWrapEl = root.querySelector('[data-el="tableWrap"]');
  const recordsBodyEl = root.querySelector('[data-el="recordsBody"]');
  const ctrlEmptyEl = root.querySelector('[data-el="ctrlEmpty"]');
  const heightGroup = root.querySelector('[data-el="heightGroup"]');
  const lengthGroup = root.querySelector('[data-el="lengthGroup"]');
  const countGroup = root.querySelector('[data-el="countGroup"]');
  const secGroup = root.querySelector('[data-el="secGroup"]');
  const countBtn = root.querySelector('[data-act="count"]');
  const retryBtn = root.querySelector('[data-act="retry"]');
  const prevBtn = root.querySelector('[data-act="prev"]');
  const nextBtn = root.querySelector('[data-act="next"]');
  const heightBtns = Array.from(root.querySelectorAll('[data-height]'));
  const lengthBtns = Array.from(root.querySelectorAll('[data-length]'));

  const STEPS = {
    1: {
      question: '先猜猜看：波變高，船會怎樣？',
      choices: ['晃得更厲害', '一樣', '晃得更小'],
      correct: 0,
      playHint: '點選右邊的「波高」按鈕，比較「小」「中」「大」時船的晃動！',
      finding: '波越高，船上下晃得越厲害！',
      quote: '課本說：「巨大的水波比微小的波會引起更大的改變。」'
    },
    2: {
      question: '先猜猜看：波長變短，10 秒內通過浮標的波峰會？',
      choices: ['變多', '一樣', '變少'],
      correct: 0,
      playHint: '切換「長」和「短」波長，兩種都要按過「▶ 數 10 秒」留下紀錄喔！',
      finding: '波長越短，波峰靠得越近，10 秒內通過的波峰越多。',
      quote: '課本說：「在短時間內，可能有多個波峰通過某個特定位置。」'
    },
    3: {
      question: '先猜猜看：哪一種波最會讓船顛簸？',
      choices: ['高又短', '矮又長', '高又長'],
      correct: 0,
      playHint: '同時調整「波高」和「波長」，找出最讓船顛簸的組合！',
      finding: '高波峰、深波谷、短波長：船晃得最厲害！',
      quote: '課本說：「一個具有高波峰、深波谷和短波長的波，會把船隻顛簸得上下劇烈晃動。」'
    }
  };

  const LABEL_H = { s: '小', m: '中', l: '大' };
  const LABEL_L = { long: '長', mid: '中', short: '短' };
  const AMP_REF = { s: 12, m: 28, l: 48 };
  const LEN_RATIO = { long: 0.6, mid: 0.4, short: 0.22 };

  const st = {
    step: 1,
    phase: 'guess',
    guessIdx: null,
    height: 's',
    length: 'mid',
    counting: false,
    timer: 10,
    crests: 0,
    records: [],
    waveDist: 0,
    clock: 0,
    lastBuoyPhase: null,
    popups: [],
    splashes: [],
    shoutTimer: 0
  };

  let cssW = 640;
  let cssH = 360;

  function playTone(freq, dur, type = 'sine', gainVal = 0.08) {
    if (!ctx?.audio?.enabled || !ctx?.audio?.context) return;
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
    } catch (_) {}
  }

  function updateMuteIcon() {
    const on = ctx?.audio ? ctx.audio.enabled : true;
    muteBtn.textContent = on ? '🔊' : '🔇';
  }

  function getAmp() {
    return AMP_REF[st.height] * (cssH / 360);
  }

  function getLambda() {
    return cssW * LEN_RATIO[st.length];
  }

  function getSpeed() {
    return 120 * (cssW / 640);
  }

  function waveY(x, dist = st.waveDist) {
    const base = cssH * 0.57;
    const amp = getAmp();
    const lam = getLambda();
    const phase = (2 * Math.PI * (x - dist)) / lam;
    return base - amp * Math.sin(phase);
  }

  function waveSlope(x, dist = st.waveDist) {
    const amp = getAmp();
    const lam = getLambda();
    const k = (2 * Math.PI) / lam;
    const phase = k * (x - dist);
    return -amp * k * Math.cos(phase);
  }

  function spawnPopup(x, y, text, color = '#1f555c', scale = 1, duration = 1.05, isShout = false) {
    st.popups.push({
      x,
      y,
      text,
      color,
      scale,
      life: duration,
      maxLife: duration,
      isShout
    });
  }

  function triggerBoatShout() {
    st.popups = st.popups.filter(p => !p.isShout);
    const bx = cssW * 0.42;
    const shoutX = Math.max(48, bx - Math.max(44, cssW * 0.09));
    const shoutY = Math.max(42, waveY(bx) - 54);
    spawnPopup(shoutX, shoutY, '哇！', '#e03e1a', 1.65, 2.35, true);
    st.shoutTimer = 2.4;
  }

  function spawnSplashes(x, y, count = 6) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const ang = -Math.PI * (0.15 + Math.random() * 0.7);
      const spd = 45 + Math.random() * 75;
      st.splashes.push({
        x: x + (Math.random() - 0.5) * 26,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 2.5 + Math.random() * 2.5,
        life: 0.75 + Math.random() * 0.3
      });
    }
  }

  function startCount() {
    if (st.counting) return;
    st.counting = true;
    st.timer = 10.0;
    st.crests = 0;
    const buoyX = cssW * 0.74;
    const lam = getLambda();
    st.lastBuoyPhase = (((buoyX - st.waveDist) / lam) % 1 + 1) % 1;
    playTone(520, 0.12, 'triangle', 0.08);
    renderUI();
  }

  function finishCount() {
    st.counting = false;
    st.timer = 0;
    const entry = {
      n: st.records.length + 1,
      height: st.height,
      length: st.length,
      crests: st.crests
    };
    st.records.push(entry);
    playTone(660, 0.25, 'sine', 0.09);

    if (st.step === 2) {
      const hasLong = st.records.some(r => r.length === 'long');
      const hasShort = st.records.some(r => r.length === 'short');
      if (hasLong && hasShort) {
        st.phase = 'done';
      }
    }
    renderUI();
  }

  function setHeight(h) {
    if (!['s', 'm', 'l'].includes(h)) return;
    st.height = h;
    playTone(h === 'l' ? 440 : h === 'm' ? 350 : 280, 0.1, 'sine', 0.07);
    if (st.step === 1 && st.phase !== 'guess' && h === 'l') {
      st.phase = 'done';
      spawnSplashes(cssW * 0.42, waveY(cssW * 0.42), 8);
    }
    if (st.step === 3 && st.phase !== 'guess' && st.height === 'l' && st.length === 'short') {
      st.phase = 'done';
      triggerBoatShout();
      spawnSplashes(cssW * 0.42, waveY(cssW * 0.42), 10);
      playTone(580, 0.22, 'triangle', 0.1);
    }
    renderUI();
  }

  function setLength(l) {
    if (!['long', 'mid', 'short'].includes(l)) return;
    st.length = l;
    playTone(l === 'short' ? 500 : l === 'mid' ? 390 : 300, 0.1, 'sine', 0.07);
    if (st.step === 3 && st.phase !== 'guess' && st.height === 'l' && st.length === 'short') {
      st.phase = 'done';
      triggerBoatShout();
      spawnSplashes(cssW * 0.42, waveY(cssW * 0.42), 10);
      playTone(580, 0.22, 'triangle', 0.1);
    }
    renderUI();
  }

  function goStep(n) {
    const target = Math.max(1, Math.min(3, Number(n) || 1));
    st.step = target;
    st.phase = 'guess';
    st.guessIdx = null;
    st.counting = false;
    st.timer = 10.0;
    st.crests = 0;
    st.popups = [];
    if (target === 1) {
      st.height = 's';
      st.length = 'mid';
    } else if (target === 2) {
      st.height = 'm';
      st.length = 'long';
    } else {
      st.height = 's';
      st.length = 'long';
    }
    renderUI();
  }

  function renderUI() {
    tabs.forEach(t => {
      const active = Number(t.dataset.step) === st.step;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });

    const cfg = STEPS[st.step];
    const isGuess = st.phase === 'guess';

    promptEl.textContent = isGuess ? cfg.question : cfg.playHint;
    choicesEl.innerHTML = '';
    cfg.choices.forEach((label, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ck-ui-choice' + (st.guessIdx === idx ? ' is-selected' : '');
      btn.textContent = label;
      btn.addEventListener('click', () => {
        st.guessIdx = idx;
        if (st.phase === 'guess') {
          st.phase = 'play';
        }
        playTone(420, 0.08, 'sine', 0.06);
        renderUI();
      }, { signal });
      choicesEl.appendChild(btn);
    });

    if (st.phase === 'done') {
      const right = st.guessIdx === cfg.correct;
      const verdict = right ? '你猜對了！' : '看看畫面，結果和猜的不太一樣喔！';
      resultEl.innerHTML = `<p><strong>${verdict}</strong>${cfg.finding}</p><p class="lab-quote">${cfg.quote}</p>`;
      resultEl.classList.remove('is-hidden');
    } else {
      resultEl.classList.add('is-hidden');
    }

    const showTable = st.records.length > 0 && (st.step >= 2);
    tableWrapEl.classList.toggle('is-hidden', !showTable);
    if (showTable) {
      recordsBodyEl.innerHTML = st.records.map(r => (
        `<tr><td>第 ${r.n} 次</td><td>${LABEL_H[r.height]}・${LABEL_L[r.length]}</td><td><strong>${r.crests}</strong> 個</td></tr>`
      )).join('');
    }

    ctrlEmptyEl.classList.toggle('is-hidden', !isGuess);
    heightGroup.classList.toggle('is-hidden', isGuess || (st.step !== 1 && st.step !== 3));
    lengthGroup.classList.toggle('is-hidden', isGuess || (st.step !== 2 && st.step !== 3));
    countGroup.classList.toggle('is-hidden', isGuess || st.step !== 2);
    secGroup.classList.toggle('is-hidden', isGuess);

    heightBtns.forEach(b => {
      b.classList.toggle('is-on', b.dataset.height === st.height);
      b.disabled = st.counting;
    });
    lengthBtns.forEach(b => {
      b.classList.toggle('is-on', b.dataset.length === st.length);
      b.disabled = st.counting;
    });
    countBtn.disabled = st.counting;
    countBtn.textContent = st.counting ? `計時中 (${st.timer.toFixed(1)}s)` : '▶ 數 10 秒';

    const hasLong = st.records.some(r => r.length === 'long');
    const hasShort = st.records.some(r => r.length === 'short');
    const step2Ready = hasLong && hasShort;

    prevBtn.disabled = st.step === 1;
    nextBtn.disabled = st.step === 3 || (st.step === 2 && !step2Ready);
    updateMuteIcon();
  }

  function drawRoundedRect(x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    g2d.beginPath();
    g2d.moveTo(x + rad, y);
    g2d.arcTo(x + w, y, x + w, y + h, rad);
    g2d.arcTo(x + w, y + h, x, y + h, rad);
    g2d.arcTo(x, y + h, x, y, rad);
    g2d.arcTo(x, y, x + w, y, rad);
    g2d.closePath();
  }

  function drawPillTag(text, cx, cy, bg = 'rgba(255,255,255,0.92)', fg = '#1f3436', border = '#1f555c', fontSize = 14) {
    g2d.save();
    g2d.font = `700 ${fontSize}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
    const padX = 8;
    const h = fontSize + 8;
    const w = g2d.measureText(text).width + padX * 2;
    const x = Math.max(4, Math.min(cssW - w - 4, cx - w / 2));
    const y = Math.max(4, Math.min(cssH - h - 4, cy - h / 2));
    drawRoundedRect(x, y, w, h, h / 2);
    g2d.fillStyle = bg;
    g2d.fill();
    if (border) {
      g2d.lineWidth = 1.5;
      g2d.strokeStyle = border;
      g2d.stroke();
    }
    g2d.fillStyle = fg;
    g2d.textAlign = 'center';
    g2d.textBaseline = 'middle';
    g2d.fillText(text, x + w / 2, y + h / 2 + 0.5);
    g2d.restore();
    return { x, y, w, h };
  }

  function drawDoubleArrow(x1, y1, x2, y2, color = '#1f555c') {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const head = 7;
    g2d.save();
    g2d.strokeStyle = color;
    g2d.fillStyle = color;
    g2d.lineWidth = 2;
    g2d.beginPath();
    g2d.moveTo(x1, y1);
    g2d.lineTo(x2, y2);
    g2d.stroke();

    [ [x1, y1, ang + Math.PI], [x2, y2, ang] ].forEach(([px, py, a]) => {
      g2d.beginPath();
      g2d.moveTo(px, py);
      g2d.lineTo(px - head * Math.cos(a - 0.45), py - head * Math.sin(a - 0.45));
      g2d.lineTo(px - head * Math.cos(a + 0.45), py - head * Math.sin(a + 0.45));
      g2d.closePath();
      g2d.fill();
    });
    g2d.restore();
  }

  function drawCloud(cx, cy, s) {
    g2d.save();
    g2d.fillStyle = 'rgba(255, 255, 255, 0.86)';
    g2d.beginPath();
    g2d.arc(cx, cy, 16 * s, 0, Math.PI * 2);
    g2d.arc(cx + 15 * s, cy - 5 * s, 20 * s, 0, Math.PI * 2);
    g2d.arc(cx + 33 * s, cy, 15 * s, 0, Math.PI * 2);
    g2d.arc(cx + 16 * s, cy + 5 * s, 16 * s, 0, Math.PI * 2);
    g2d.fill();
    g2d.restore();
  }

  function drawBoat(x, y, slope) {
    const tilt = Math.atan(slope) * 1.18;
    const isWild = st.height === 'l' && st.length === 'short';
    const extraWobble = (!reducedMotion && isWild) ? Math.sin(st.clock * 16) * 0.14 : 0;
    const scale = Math.max(0.76, Math.min(1.05, cssW / 600));

    g2d.save();
    g2d.translate(x, y + 3);
    g2d.rotate(tilt + extraWobble);
    g2d.scale(scale, scale);

    // Shadow under hull
    g2d.fillStyle = 'rgba(13, 62, 77, 0.25)';
    g2d.beginPath();
    g2d.ellipse(0, 6, 36, 7, 0, 0, Math.PI * 2);
    g2d.fill();

    // Mast
    g2d.strokeStyle = '#6b4226';
    g2d.lineWidth = 3.5;
    g2d.beginPath();
    g2d.moveTo(0, -4);
    g2d.lineTo(0, -64);
    g2d.stroke();

    // Pennant flag
    const flutter = reducedMotion ? 0 : Math.sin(st.clock * 8) * 2.5;
    g2d.fillStyle = '#f2a28a';
    g2d.beginPath();
    g2d.moveTo(0, -64);
    g2d.lineTo(15, -59 + flutter);
    g2d.lineTo(0, -54);
    g2d.closePath();
    g2d.fill();

    // Main sail
    const sailGrad = g2d.createLinearGradient(-26, -58, 4, -12);
    sailGrad.addColorStop(0, '#fffdf7');
    sailGrad.addColorStop(1, '#fce7c8');
    g2d.fillStyle = sailGrad;
    g2d.beginPath();
    g2d.moveTo(-2, -58);
    g2d.quadraticCurveTo(-24, -34, -30, -12);
    g2d.lineTo(-2, -12);
    g2d.closePath();
    g2d.fill();
    g2d.strokeStyle = '#d9b382';
    g2d.lineWidth = 1.5;
    g2d.stroke();

    // Front jib sail
    g2d.fillStyle = '#ffffff';
    g2d.beginPath();
    g2d.moveTo(2, -52);
    g2d.quadraticCurveTo(20, -32, 24, -12);
    g2d.lineTo(2, -12);
    g2d.closePath();
    g2d.fill();
    g2d.stroke();

    // Hull
    const hullGrad = g2d.createLinearGradient(0, -8, 0, 10);
    hullGrad.addColorStop(0, '#d95b43');
    hullGrad.addColorStop(1, '#9e3522');
    g2d.fillStyle = hullGrad;
    g2d.beginPath();
    g2d.moveTo(-36, -6);
    g2d.lineTo(36, -6);
    g2d.lineTo(24, 9);
    g2d.lineTo(-24, 9);
    g2d.closePath();
    g2d.fill();

    // White trim stripe
    g2d.fillStyle = '#ffffff';
    g2d.fillRect(-31, -4, 62, 3);

    g2d.restore();
  }

  function drawBuoy(x, y, slope) {
    const tilt = Math.atan(slope) * 0.65;
    const scale = Math.max(0.8, Math.min(1.05, cssW / 620));
    g2d.save();
    g2d.translate(x, y + 2);
    g2d.rotate(tilt);
    g2d.scale(scale, scale);

    // Buoy base float
    g2d.fillStyle = '#c93b2b';
    g2d.beginPath();
    g2d.ellipse(0, 2, 16, 8, 0, 0, Math.PI * 2);
    g2d.fill();

    // Tower body (red-white stripes)
    g2d.fillStyle = '#ffffff';
    g2d.beginPath();
    g2d.moveTo(-9, 0);
    g2d.lineTo(-5, -28);
    g2d.lineTo(5, -28);
    g2d.lineTo(9, 0);
    g2d.closePath();
    g2d.fill();
    g2d.strokeStyle = '#9e2a1d';
    g2d.lineWidth = 1.5;
    g2d.stroke();

    // Red middle stripe
    g2d.fillStyle = '#d94432';
    g2d.beginPath();
    g2d.moveTo(-7.6, -10);
    g2d.lineTo(-6.3, -19);
    g2d.lineTo(6.3, -19);
    g2d.lineTo(7.6, -10);
    g2d.closePath();
    g2d.fill();

    // Beacon light on top
    const pulse = st.counting ? (0.6 + 0.4 * Math.sin(st.clock * 10)) : 0.35;
    g2d.fillStyle = `rgba(255, 214, 70, ${pulse})`;
    g2d.beginPath();
    g2d.arc(0, -32, 9, 0, Math.PI * 2);
    g2d.fill();

    g2d.fillStyle = '#ffcf40';
    g2d.beginPath();
    g2d.arc(0, -32, 4.5, 0, Math.PI * 2);
    g2d.fill();

    g2d.restore();
  }

  function renderScene() {
    const w = cssW;
    const h = cssH;
    const base = h * 0.57;
    const amp = getAmp();
    const lam = getLambda();
    const fontSize = w < 440 ? 13 : 14;

    // 1. Sky gradient
    const sky = g2d.createLinearGradient(0, 0, 0, base);
    sky.addColorStop(0, '#a8dff0');
    sky.addColorStop(0.65, '#dff3f8');
    sky.addColorStop(1, '#f7fbfc');
    g2d.fillStyle = sky;
    g2d.fillRect(0, 0, w, h);

    // Distant horizon band
    g2d.fillStyle = '#c5e6ef';
    g2d.fillRect(0, base - 16, w, 24);

    // Breathing clouds
    const drift1 = ((st.clock * 7) % (w + 140)) - 70;
    const drift2 = (((st.clock * 4.5) + w * 0.55) % (w + 140)) - 70;
    drawCloud(drift1, h * 0.16, 0.85);
    drawCloud(drift2, h * 0.25, 0.65);

    // 2. Background subtle wave layer for depth
    g2d.fillStyle = 'rgba(42, 134, 158, 0.24)';
    g2d.beginPath();
    g2d.moveTo(0, h);
    for (let x = 0; x <= w; x += 6) {
      const y = base - 6 - (amp * 0.65) * Math.sin((2 * Math.PI * (x - st.waveDist * 0.65 + 40)) / (lam * 1.15));
      g2d.lineTo(x, y);
    }
    g2d.lineTo(w, h);
    g2d.closePath();
    g2d.fill();

    // 3. Main foreground ocean wave
    const seaGrad = g2d.createLinearGradient(0, base - amp, 0, h);
    seaGrad.addColorStop(0, '#36a3bf');
    seaGrad.addColorStop(0.45, '#1f7a94');
    seaGrad.addColorStop(1, '#144d5e');
    g2d.fillStyle = seaGrad;
    g2d.beginPath();
    g2d.moveTo(0, h);
    for (let x = 0; x <= w; x += 4) {
      g2d.lineTo(x, waveY(x));
    }
    g2d.lineTo(w, h);
    g2d.closePath();
    g2d.fill();

    // Glossy wave crest highlight
    g2d.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    g2d.lineWidth = 3;
    g2d.beginPath();
    for (let x = 0; x <= w; x += 4) {
      const y = waveY(x);
      if (x === 0) g2d.moveTo(x, y);
      else g2d.lineTo(x, y);
    }
    g2d.stroke();

    // 4. Boat and Buoy
    const boatX = w * 0.42;
    const buoyX = w * 0.74;
    drawBoat(boatX, waveY(boatX), waveSlope(boatX));
    drawBuoy(buoyX, waveY(buoyX), waveSlope(buoyX));

    // 5. Dynamic Wave Annotations (波高, 波長, 波峰, 波谷)
    const hArrowX = Math.max(24, w * 0.08);
    const yCrest = base - amp;
    const yTrough = base + amp;

    g2d.save();
    g2d.setLineDash([4, 4]);
    g2d.strokeStyle = 'rgba(31, 85, 92, 0.55)';
    g2d.lineWidth = 1.2;
    g2d.beginPath();
    g2d.moveTo(hArrowX - 8, yCrest);
    g2d.lineTo(hArrowX + 36, yCrest);
    g2d.moveTo(hArrowX - 8, yTrough);
    g2d.lineTo(hArrowX + 36, yTrough);
    g2d.stroke();
    g2d.restore();

    drawDoubleArrow(hArrowX, yCrest, hArrowX, yTrough, '#1f555c');
    drawPillTag('波高', hArrowX + 26, base, 'rgba(255,255,255,0.94)', '#1f555c', '#1f555c', fontSize);

    const nMin = Math.floor((-st.waveDist) / lam) - 1;
    const nMax = Math.ceil((w - st.waveDist) / lam) + 1;
    const crestsX = [];
    const troughsX = [];
    for (let n = nMin; n <= nMax; n++) {
      const cx = st.waveDist + (n + 0.25) * lam;
      const tx = st.waveDist + (n + 0.75) * lam;
      if (cx >= 16 && cx <= w - 16) crestsX.push(cx);
      if (tx >= 16 && tx <= w - 16) troughsX.push(tx);
    }

    let bestPair = null;
    let bestScore = -1;
    for (let i = 0; i < crestsX.length - 1; i++) {
      const c1 = crestsX[i];
      const c2 = crestsX[i + 1];
      const mid = (c1 + c2) / 2;
      const distBoat = Math.abs(mid - boatX);
      if (distBoat > bestScore) {
        bestScore = distBoat;
        bestPair = [c1, c2];
      }
    }
    const wlArrowY = Math.max(46, yCrest - 20);
    if (bestPair) {
      const [c1, c2] = bestPair;
      g2d.save();
      g2d.setLineDash([3, 3]);
      g2d.strokeStyle = 'rgba(31, 85, 92, 0.55)';
      g2d.beginPath();
      g2d.moveTo(c1, yCrest);
      g2d.lineTo(c1, wlArrowY);
      g2d.moveTo(c2, yCrest);
      g2d.lineTo(c2, wlArrowY);
      g2d.stroke();
      g2d.restore();

      drawDoubleArrow(c1, wlArrowY, c2, wlArrowY, '#1f555c');
      drawPillTag('波長', (c1 + c2) / 2, wlArrowY, '#e6f5f7', '#1f555c', '#1f555c', fontSize);
    }

    const crestCandidate = crestsX.find(cx =>
      Math.abs(cx - boatX) > 48 &&
      Math.abs(cx - buoyX) > 36 &&
      (!bestPair || Math.abs(cx - (bestPair[0] + bestPair[1]) / 2) > 42)
    ) || crestsX.find(cx => Math.abs(cx - boatX) > 38);

    if (crestCandidate !== undefined) {
      drawPillTag('波峰', crestCandidate, Math.max(22, yCrest - 16), 'rgba(255,255,255,0.92)', '#1f3436', '#36a3bf', fontSize);
    }

    const troughCandidate = troughsX.find(tx =>
      Math.abs(tx - boatX) > 44 && Math.abs(tx - buoyX) > 34
    ) || troughsX[0];

    if (troughCandidate !== undefined) {
      drawPillTag('波谷', troughCandidate, Math.min(h - 18, yTrough + 16), 'rgba(255,255,255,0.92)', '#1f3436', '#1f7a94', fontSize);
    }

    // 6. Top-right Stopwatch & Buoy Crest Counter
    const swText = `⏱ ${st.timer.toFixed(1)} 秒`;
    drawPillTag(swText, w - 58, 22, st.counting ? '#fff3cd' : 'rgba(255,255,255,0.94)', '#1f3436', st.counting ? '#d9822b' : '#1f555c', fontSize);

    const buoyTagY = Math.min(waveY(buoyX) - 48, 56);
    drawPillTag(`通過浮標的波峰：${st.crests}`, buoyX, Math.max(52, buoyTagY), '#ffffff', '#1f555c', '#1f555c', fontSize);

    // 7. Splashes & Floating Popups (+1, 哇！)
    st.splashes.forEach(p => {
      g2d.save();
      g2d.fillStyle = `rgba(255, 255, 255, ${Math.max(0, p.life)})`;
      g2d.beginPath();
      g2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g2d.fill();
      g2d.restore();
    });

    st.popups.forEach(p => {
      g2d.save();
      const alpha = p.isShout ? Math.min(1, p.life / 0.35) : Math.min(1, p.life * 1.4);
      const bounce = (p.isShout && !reducedMotion) ? (1 + 0.08 * Math.sin(st.clock * 14)) : 1;
      const s = p.scale * bounce;
      g2d.translate(p.x, p.y);
      g2d.scale(s, s);
      g2d.globalAlpha = alpha;
      const sz = p.isShout ? (fontSize + 9) : (fontSize + 5);
      g2d.font = `900 ${sz}px system-ui, -apple-system, "Noto Sans TC", sans-serif`;
      g2d.textAlign = 'center';
      g2d.textBaseline = 'middle';

      if (p.isShout) {
        const tw = g2d.measureText(p.text).width;
        const bw = tw + 18;
        const bh = sz + 12;
        drawRoundedRect(-bw / 2, -bh / 2, bw, bh, 12);
        g2d.fillStyle = '#fff9eb';
        g2d.fill();
        g2d.lineWidth = 2.5;
        g2d.strokeStyle = '#e03e1a';
        g2d.stroke();
      }

      g2d.lineWidth = 4;
      g2d.strokeStyle = '#ffffff';
      g2d.strokeText(p.text, 0, 0);
      g2d.fillStyle = p.color;
      g2d.fillText(p.text, 0, 0);
      g2d.restore();
    });
  }

  function tick(dtMs) {
    const dt = (dtMs || 16.67) / 1000;
    st.clock += dt;
    const prevDist = st.waveDist;
    st.waveDist += getSpeed() * dt;

    const buoyX = cssW * 0.74;
    const lam = getLambda();

    if (st.counting) {
      const prevCycles = Math.floor((buoyX - prevDist) / lam - 0.25);
      const currCycles = Math.floor((buoyX - st.waveDist) / lam - 0.25);
      if (currCycles < prevCycles) {
        const passed = prevCycles - currCycles;
        st.crests += passed;
        spawnPopup(buoyX, waveY(buoyX) - 34, '+1', '#d94432', 1.15, 1.05, false);
        playTone(680, 0.09, 'sine', 0.08);
        renderUI();
      }
      st.timer = Math.max(0, st.timer - dt);
      if (st.timer <= 0) {
        finishCount();
      } else {
        countBtn.textContent = `計時中 (${st.timer.toFixed(1)}s)`;
      }
    }

    if (st.height === 'l' && st.length === 'short' && st.phase !== 'guess') {
      st.shoutTimer -= dt;
      if (st.shoutTimer <= 0) {
        triggerBoatShout();
        spawnSplashes(cssW * 0.42, waveY(cssW * 0.42), 5);
      }
    }

    const bx = cssW * 0.42;
    for (let i = st.popups.length - 1; i >= 0; i--) {
      const p = st.popups[i];
      if (p.isShout) {
        p.x = Math.max(48, bx - Math.max(44, cssW * 0.09));
        p.y = Math.max(42, waveY(bx) - 54);
        p.life -= dt;
      } else {
        p.y -= 28 * dt;
        p.life -= dt * 0.95;
      }
      if (p.life <= 0) st.popups.splice(i, 1);
    }

    for (let i = st.splashes.length - 1; i >= 0; i--) {
      const s = st.splashes[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 220 * dt;
      s.life -= dt * 1.3;
      if (s.life <= 0) st.splashes.splice(i, 1);
    }

    renderScene();
  }

  function resizeCanvas() {
    const rect = stage.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width || 640));
    const h = Math.max(240, Math.min(520, Math.round((w * 9) / 16)));
    cssW = w;
    cssH = h;
    const dpr = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
    canvas.style.height = `${h}px`;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    g2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderScene();
  }

  const ro = new ResizeObserver(() => resizeCanvas());
  ro.observe(stage);

  tabs.forEach(t => {
    t.addEventListener('click', () => goStep(Number(t.dataset.step)), { signal });
  });

  heightBtns.forEach(b => {
    b.addEventListener('click', () => setHeight(b.dataset.height), { signal });
  });

  lengthBtns.forEach(b => {
    b.addEventListener('click', () => setLength(b.dataset.length), { signal });
  });

  countBtn.addEventListener('click', () => startCount(), { signal });

  retryBtn.addEventListener('click', () => {
    if (st.step === 2) {
      st.records = [];
    }
    goStep(st.step);
  }, { signal });

  prevBtn.addEventListener('click', () => {
    if (st.step > 1) goStep(st.step - 1);
  }, { signal });

  nextBtn.addEventListener('click', () => {
    if (st.step < 3 && !nextBtn.disabled) goStep(st.step + 1);
  }, { signal });

  muteBtn.addEventListener('click', () => {
    if (ctx?.audio?.setEnabled) {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      updateMuteIcon();
    }
  }, { signal });

  root.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (st.phase !== 'guess' && (st.step === 1 || st.step === 3)) {
      if (k === '1') setHeight('s');
      if (k === '2') setHeight('m');
      if (k === '3') setHeight('l');
    }
    if (st.phase !== 'guess' && (st.step === 2 || st.step === 3)) {
      if (k === 'q') setLength('long');
      if (k === 'w') setLength('mid');
      if (k === 'e') setLength('short');
    }
    if (e.code === 'Space' || e.key === ' ') {
      if (st.phase !== 'guess' && st.step === 2 && !st.counting) {
        e.preventDefault();
        startCount();
      }
    }
    if (k === 'r') {
      reset();
    }
  }, { signal });

  function reset() {
    st.records = [];
    st.splashes = [];
    st.popups = [];
    goStep(1);
    renderScene();
  }

  function destroy() {
    ro.disconnect();
    st.counting = false;
  }

  function getState() {
    return {
      step: st.step,
      phase: st.phase,
      height: st.height,
      length: st.length,
      counting: st.counting,
      crests: st.crests,
      records: st.records.map(r => ({ ...r }))
    };
  }

  (window.__labs ||= {})['L1_waves'] = {
    setStep(n) {
      goStep(n);
    },
    setParam(key, value) {
      if (key === 'step') goStep(value);
      else if (key === 'phase') {
        st.phase = value;
        if (value !== 'guess' && st.guessIdx === null) st.guessIdx = STEPS[st.step].correct;
        renderUI();
      } else if (key === 'height') {
        if (st.phase === 'guess') {
          st.phase = 'play';
          st.guessIdx = STEPS[st.step].correct;
        }
        setHeight(value);
      } else if (key === 'length') {
        if (st.phase === 'guess') {
          st.phase = 'play';
          st.guessIdx = STEPS[st.step].correct;
        }
        setLength(value);
      }
      renderScene();
    },
    run() {
      if (st.phase === 'guess') {
        st.guessIdx = STEPS[st.step].correct;
        st.phase = 'play';
        renderUI();
      }
      if (st.step === 1) {
        setHeight('l');
      } else if (st.step === 2) {
        startCount();
      } else if (st.step === 3) {
        setHeight('l');
        setLength('short');
      }
    },
    state: getState
  };

  resizeCanvas();
  goStep(1);

  if (ctx?.shot === 'poster') {
    st.step = 3;
    st.phase = 'done';
    st.guessIdx = 0;
    st.height = 'l';
    st.length = 'short';
    st.crests = 8;
    st.timer = 4.2;
    st.waveDist = 185;
    triggerBoatShout();
    spawnPopup(cssW * 0.74, waveY(cssW * 0.74) - 32, '+1', '#d94432', 1.15, 1.05, false);
    renderUI();
    renderScene();
  }

  if (ctx?.onTick) {
    ctx.onTick(tick);
  }

  return { reset, destroy };
}
