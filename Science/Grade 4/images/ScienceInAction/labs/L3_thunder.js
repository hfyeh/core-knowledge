export const css = ".lab{--bg:#f4f8f8;--card:#ffffff;--border:#d7e6e8;--text:#1f3436;--muted:#5e7376;--primary:#1f555c;--primary-soft:#e6f5f7;--accent:#f2a28a;--radius:14px;font-family:system-ui,-apple-system,\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:12px;box-sizing:border-box;max-width:800px;margin:0 auto;overflow-x:hidden}.lab *,.lab *::before,.lab *::after{box-sizing:border-box}.lab-topbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.lab .ck-ui-tabs{display:flex;flex:1 1 auto;flex-wrap:nowrap;gap:6px;min-width:0}.lab .ck-ui-tab{flex:1 1 0;min-width:0;min-height:44px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-left:6px;padding-right:6px}.lab .ck-ui-icon{flex:0 0 44px;width:44px;min-width:44px;min-height:44px;padding:0;display:inline-flex;align-items:center;justify-content:center}.lab-stage{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;margin-bottom:10px}.lab-canvas{display:block;width:100%;height:250px;touch-action:none;cursor:pointer}.lab-timer-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:10px 14px;margin-bottom:10px}.lab-timer-left{display:flex;align-items:center;gap:8px;min-width:0}.lab-lily-tag{background:var(--primary-soft);color:var(--primary);font-weight:700;font-size:14px;padding:4px 10px;border-radius:999px;white-space:nowrap}.lab-lily-say{font-size:15px;color:var(--text);font-weight:600}.lab-timer-readout{display:flex;align-items:baseline;gap:4px;white-space:nowrap}.lab-timer-num{font-size:38px;line-height:1;font-weight:800;color:var(--primary);font-variant-numeric:tabular-nums}.lab-timer-unit{font-size:16px;font-weight:700;color:var(--muted)}.lab-lower{display:grid;grid-template-columns:1fr 230px;gap:10px;align-items:stretch}.lab-left-col{display:flex;flex-direction:column;gap:10px;min-width:0}.lab-msg-card,.lab-ctrl-card,.lab-table-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:12px 14px}.lab-msg-title{font-size:16px;font-weight:700;color:var(--primary);margin:0 0 6px 0}.lab-msg-body{font-size:15px;line-height:1.55;margin:0}.lab-msg-body+.lab-msg-body{margin-top:6px}.lab-rule-pill{margin-top:8px;padding:8px 10px;background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:8px;font-size:14px;font-weight:700;color:var(--primary)}.lab-quote{margin-top:8px;padding-top:8px;border-top:1px dashed var(--border);font-size:14px;color:var(--muted);line-height:1.5}.lab-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.lab .ck-ui-choice{flex:1 1 auto;min-height:44px;white-space:nowrap}.lab-ctrl-card{display:flex;flex-direction:column;gap:8px}.lab-op-group{display:flex;flex-direction:column;gap:8px}.lab .ck-ui-op,.lab .ck-ui-sec{width:100%;min-height:44px;white-space:nowrap}.lab .ck-ui-nav{display:flex;gap:8px;margin-top:auto}.lab .ck-ui-prev,.lab .ck-ui-next{flex:1 1 0;min-height:44px;white-space:nowrap}.lab-table-head{font-size:15px;font-weight:700;color:var(--primary);margin:0 0 8px 0}.lab-table{width:100%;border-collapse:collapse;font-size:15px;text-align:center}.lab-table th,.lab-table td{padding:7px 6px;border-bottom:1px solid var(--border);font-variant-numeric:tabular-nums}.lab-table th{background:var(--primary-soft);color:var(--primary);font-weight:700}.lab-table tr:last-child td{border-bottom:none}.lab-table tr.is-latest td{background:#fff6f2;font-weight:700}.lab-empty-row td{color:var(--muted);font-size:14px}@media (max-width:559px){.lab{padding:10px}.lab .ck-ui-tab{font-size:12px;padding-left:3px;padding-right:3px}.lab-lower{grid-template-columns:1fr}.lab-op-group{flex-direction:row}.lab-op-group .ck-ui-op{flex:1 1 0}.lab-timer-num{font-size:32px}}@media (max-width:520px){.lab-choices{flex-wrap:nowrap}.lab-choices .ck-ui-choice{flex:1 1 0;min-width:0;padding-left:4px;padding-right:4px;font-size:13px}}";
export const html = "<div class=\"lab\"><div class=\"lab-topbar\"><div class=\"ck-ui-tabs\" role=\"tablist\" aria-label=\"實驗步驟\"><button type=\"button\" class=\"ck-ui-tab is-active\" data-step=\"1\" role=\"tab\" aria-selected=\"true\">① 閃電</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"2\" role=\"tab\" aria-selected=\"false\">② 算距離</button><button type=\"button\" class=\"ck-ui-tab\" data-step=\"3\" role=\"tab\" aria-selected=\"false\">③ 靠近了？</button></div><button type=\"button\" class=\"ck-ui-icon\" id=\"btn-audio\" aria-label=\"切換聲音\" title=\"切換聲音\">🔊</button></div><div class=\"lab-stage\"><canvas class=\"lab-canvas\" id=\"scene\" tabindex=\"0\" aria-label=\"暴風雲與丹和莉莉的距離場景，按空白鍵觸發閃電\"></canvas></div><div class=\"lab-timer-bar\" aria-live=\"polite\"><div class=\"lab-timer-left\"><span class=\"lab-lily-tag\">莉莉數秒</span><span class=\"lab-lily-say\" id=\"lily-say\">準備好就按「閃電！」</span></div><div class=\"lab-timer-readout\"><span class=\"lab-timer-num\" id=\"timer-num\">0</span><span class=\"lab-timer-unit\">秒</span></div></div><div class=\"lab-lower\"><div class=\"lab-left-col\"><div class=\"lab-msg-card\" id=\"msg-card\"></div><div class=\"lab-table-card\"><div class=\"lab-table-head\">📋 丹的記錄表</div><table class=\"lab-table\" aria-label=\"丹的記錄表\"><thead><tr><th>第幾次</th><th>幾秒</th><th>大約幾公里</th></tr></thead><tbody id=\"record-body\"></tbody></table></div></div><div class=\"lab-ctrl-card\"><div class=\"lab-op-group\" id=\"op-group\"><button type=\"button\" class=\"ck-ui-op\" id=\"btn-flash\">⚡ 閃電！</button><button type=\"button\" class=\"ck-ui-op\" id=\"btn-fast\">⏩ 快轉 ×3</button></div><button type=\"button\" class=\"ck-ui-sec\" id=\"btn-reset\">🔄 重來</button><div class=\"ck-ui-nav\"><button type=\"button\" class=\"ck-ui-prev\" id=\"btn-prev\">← 上一步</button><button type=\"button\" class=\"ck-ui-next\" id=\"btn-next\">下一步 →</button></div></div></div></div>";
export function mount(root, ctx) {
  const canvas = root.querySelector('#scene');
  const g = canvas.getContext('2d');
  const tabs = Array.from(root.querySelectorAll('.ck-ui-tab'));
  const btnAudio = root.querySelector('#btn-audio');
  const lilySay = root.querySelector('#lily-say');
  const timerNum = root.querySelector('#timer-num');
  const msgCard = root.querySelector('#msg-card');
  const recordBody = root.querySelector('#record-body');
  const opGroup = root.querySelector('#op-group');
  const btnFlash = root.querySelector('#btn-flash');
  const btnFast = root.querySelector('#btn-fast');
  const btnReset = root.querySelector('#btn-reset');
  const btnPrev = root.querySelector('#btn-prev');
  const btnNext = root.querySelector('#btn-next');

  const SCRIPT = [
    { n: 1, km: 5.0, sec: 15, kmLabel: '5.0' },
    { n: 2, km: 10 / 3, sec: 10, kmLabel: '3.3' },
    { n: 3, km: 2.0, sec: 6, kmLabel: '2.0' },
    { n: 4, km: 1.0, sec: 3, kmLabel: '1.0' }
  ];

  const STEPS = {
    1: {
      question: '你覺得看到閃電和聽到雷聲，哪一個會先到？',
      choices: ['⚡ 閃電先到', '🔊 雷聲先到', '🤝 同時到達'],
      correct: 0,
      readyHint: '按「閃電！」，仔細看光和聲音誰先到！',
      resultMain: '光一下就到了，聲音要走好幾秒！',
      rule: '',
      quote: '課本說：「我們需要計算看到閃電到聽到雷聲之間的秒數……這能告訴我們距離風暴有多近。」'
    },
    2: {
      question: '暴風雲靠近了！這次要等幾秒才會聽到雷聲？',
      choices: ['⏱️ 比 15 秒少', '⏱️ 一樣 15 秒', '⏱️ 比 15 秒多'],
      correct: 0,
      readyHint: '暴風雲移到約 3.3 公里處，按「閃電！」數數看！',
      resultMain: '莉莉數到 10 秒 → 10 ÷ 3 ≈ 3.3 公里，大約 2 英里。',
      rule: '規則：每 3 秒 ≈ 1 公里（每 5 秒 ≈ 1 英里）',
      quote: '課本說：「莉莉輕聲數著。她一路數到了十秒鐘……風暴大約在兩英里（約 3.2 公里）外。」'
    },
    3: {
      question: '再測兩次！如果秒數越來越少，代表風暴怎樣？',
      choices: ['🏠 正在靠近', '🏔️ 正在遠離', '☁️ 停在原地'],
      correct: 0,
      readyHint: '風暴移到 2 公里處，按「閃電！」測第 3 次！',
      midHint: '第 3 次：6 秒（約 2.0 公里）！風暴又更近了，再按一次「閃電！」測第 4 次！',
      resultMain: '秒數越來越少，代表風暴越來越近！就像丹說的：根據數據，風暴正在靠近。要趕快進屋。',
      rule: '數據變化：15 秒 → 10 秒 → 6 秒 → 3 秒（風暴越來越近！）',
      quote: '課本說：「他們重複了這個過程好幾次。『根據我的數據，風暴正在向我們靠近。』」'
    }
  };

  const reducedMotion = typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let cssW = 600;
  let cssH = 250;
  let step = 1;
  let phase = 'guess'; // 'guess' | 'ready' | 'running' | 'done'
  let selectedChoice = null;
  let fastForward = false;
  let elapsed = 0;
  let lastTickSec = 0;
  let flashTimer = 0;
  let boomTimer = 0;
  let shakeTimer = 0;
  let ambientTime = 0;
  let records = [];
  let cloudKm = 5.0;
  let targetCloudKm = 5.0;
  let activeFlashIdx = 0; // 0..3
  let particles = [];

  function syncAudioIcon() {
    const on = !!(ctx.audio && ctx.audio.enabled);
    btnAudio.textContent = on ? '🔊' : '🔇';
    btnAudio.setAttribute('aria-label', on ? '關閉聲音' : '開啟聲音');
    btnAudio.title = on ? '關閉聲音' : '開啟聲音';
  }

  function playLightningSound() {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.14);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  function playTickSound() {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(680, now);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  function playThunderSound(km) {
    if (!ctx.audio || !ctx.audio.enabled || !ctx.audio.context) return;
    const ac = ctx.audio.context;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    const now = ac.currentTime;
    const len = Math.floor(ac.sampleRate * 1.35);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.04 * w) / 1.04;
      data[i] = last * 3.2;
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(170, now);
    filter.frequency.exponentialRampToValueAtTime(48, now + 1.3);
    const closeness = Math.max(0.35, Math.min(1.0, (6 - km) / 5));
    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.38 * closeness, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.32);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start(now);
  }

  function spawnParticles(x, y, color, count) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 25 + Math.random() * 55;
      particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        life: 0.55 + Math.random() * 0.25,
        maxLife: 0.8,
        color,
        r: 2.5 + Math.random() * 2.5
      });
    }
  }

  function getScriptForCurrentFlash() {
    return SCRIPT[Math.min(activeFlashIdx, SCRIPT.length - 1)];
  }

  function getDisplayedSec() {
    const item = getScriptForCurrentFlash();
    if (phase === 'running') {
      return Math.min(item.sec, Math.floor(elapsed));
    }
    if (phase === 'done' && records.length > 0) {
      return records[records.length - 1].sec;
    }
    if (step === 3 && activeFlashIdx === 3 && phase === 'ready' && records.length >= 3) {
      return records[2].sec;
    }
    return 0;
  }

  function updateUI() {
    tabs.forEach(t => {
      const s = Number(t.dataset.step);
      const active = s === step;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    btnFast.classList.toggle('is-on', fastForward);
    btnPrev.disabled = step <= 1;
    btnNext.disabled = step >= 3;

    const showOps = phase !== 'guess';
    opGroup.style.display = showOps ? '' : 'none';
    btnFlash.disabled = phase !== 'ready';

    const secDisplay = getDisplayedSec();
    timerNum.textContent = String(secDisplay);

    if (phase === 'guess') {
      lilySay.textContent = '先猜猜看再按閃電！';
    } else if (phase === 'running') {
      const countWords = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五'];
      const w = countWords[secDisplay] || `${secDisplay}`;
      lilySay.textContent = `「${w}秒……」聲音還在路上！`;
    } else if (phase === 'ready') {
      lilySay.textContent = step === 3 && activeFlashIdx === 3
        ? '準備測第 4 次！按「閃電！」'
        : '按「閃電！」開始數秒';
    } else {
      lilySay.textContent = `轟隆！一共數了 ${secDisplay} 秒！`;
    }

    const info = STEPS[step];
    if (phase === 'guess') {
      const btns = info.choices.map((label, idx) => {
        const sel = selectedChoice === idx ? ' is-selected' : '';
        return `<button type="button" class="ck-ui-choice${sel}" data-choice="${idx}">${label}</button>`;
      }).join('');
      msgCard.innerHTML = `
        <div class="lab-msg-title">先猜一猜</div>
        <p class="lab-msg-body">${info.question}</p>
        <div class="lab-choices">${btns}</div>
      `;
    } else if (phase === 'ready' || phase === 'running') {
      const hint = (step === 3 && activeFlashIdx === 3) ? info.midHint : info.readyHint;
      const statusText = phase === 'running'
        ? '⚡ 閃電瞬間到了！灰色聲波正在往丹和莉莉傳過去……'
        : hint;
      msgCard.innerHTML = `
        <div class="lab-msg-title">動手觀察</div>
        <p class="lab-msg-body">${statusText}</p>
        ${info.rule ? `<div class="lab-rule-pill">${info.rule}</div>` : ''}
      `;
    } else {
      const guessFeedback = selectedChoice === info.correct
        ? '🎉 你猜對了！'
        : `💡 答案是「${info.choices[info.correct]}」喔！`;
      msgCard.innerHTML = `
        <div class="lab-msg-title">看結果</div>
        <p class="lab-msg-body"><strong>${guessFeedback}</strong> ${info.resultMain}</p>
        ${info.rule ? `<div class="lab-rule-pill">${info.rule}</div>` : ''}
        <div class="lab-quote">${info.quote}</div>
      `;
    }

    if (records.length === 0) {
      recordBody.innerHTML = `<tr class="lab-empty-row"><td colspan="3">還沒記錄，按「閃電！」開始測量</td></tr>`;
    } else {
      recordBody.innerHTML = records.map((r, i) => {
        const latest = i === records.length - 1 ? ' class="is-latest"' : '';
        return `<tr${latest}><td>第 ${r.n} 次</td><td>${r.sec} 秒</td><td>${r.km.toFixed(1)} 公里</td></tr>`;
      }).join('');
    }
  }

  function triggerFlash() {
    if (phase === 'guess') {
      selectedChoice = STEPS[step].correct;
      phase = 'ready';
    }
    if (phase !== 'ready') return;
    const item = getScriptForCurrentFlash();
    cloudKm = item.km;
    targetCloudKm = item.km;
    phase = 'running';
    elapsed = 0;
    lastTickSec = 0;
    flashTimer = 0.45;
    boomTimer = 0;
    playLightningSound();
    const { x, y } = getCloudCoords(cloudKm);
    spawnParticles(x, y + 26, '#ffe066', 10);
    updateUI();
  }

  function finishCurrentFlash() {
    const item = getScriptForCurrentFlash();
    elapsed = item.sec;
    boomTimer = 1.6;
    shakeTimer = reducedMotion ? 0 : 0.35;
    playThunderSound(item.km);
    const homePos = getHomeCoords();
    spawnParticles(homePos.x - 16, homePos.y - 24, '#f2a28a', 12);

    const existingIdx = records.findIndex(r => r.n === item.n);
    const rec = { n: item.n, sec: item.sec, km: Number(item.kmLabel) };
    if (existingIdx >= 0) {
      records[existingIdx] = rec;
    } else {
      records.push(rec);
    }

    if (step === 3 && activeFlashIdx === 2) {
      activeFlashIdx = 3;
      targetCloudKm = SCRIPT[3].km;
      phase = 'ready';
    } else {
      phase = 'done';
    }
    updateUI();
  }

  function goToStep(n) {
    step = Math.max(1, Math.min(3, Number(n) || 1));
    phase = 'guess';
    selectedChoice = null;
    elapsed = 0;
    lastTickSec = 0;
    flashTimer = 0;
    boomTimer = 0;
    shakeTimer = 0;
    particles = [];

    if (step === 1) {
      records = [];
      activeFlashIdx = 0;
      targetCloudKm = SCRIPT[0].km;
      cloudKm = SCRIPT[0].km;
    } else if (step === 2) {
      records = [{ n: 1, sec: 15, km: 5.0 }];
      activeFlashIdx = 1;
      targetCloudKm = SCRIPT[1].km;
    } else {
      records = [
        { n: 1, sec: 15, km: 5.0 },
        { n: 2, sec: 10, km: 3.3 }
      ];
      activeFlashIdx = 2;
      targetCloudKm = SCRIPT[2].km;
    }
    updateUI();
  }

  function reset() {
    fastForward = false;
    goToStep(1);
  }

  function destroy() {
    particles = [];
  }

  function kmToX(km) {
    const padL = cssW < 420 ? 42 : 56;
    const padR = cssW < 420 ? 64 : 84;
    const span = Math.max(160, cssW - padL - padR);
    return padL + ((5 - km) / 5) * span;
  }

  function getGroundY() {
    return cssH - 44;
  }

  function getCloudCoords(km) {
    return { x: kmToX(km), y: 46 };
  }

  function getHomeCoords() {
    return { x: kmToX(0), y: getGroundY() };
  }

  function roundRect(ctx2d, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx2d.beginPath();
    ctx2d.moveTo(x + rr, y);
    ctx2d.arcTo(x + w, y, x + w, y + h, rr);
    ctx2d.arcTo(x + w, y + h, x, y + h, rr);
    ctx2d.arcTo(x, y + h, x, y, rr);
    ctx2d.arcTo(x, y, x + w, y, rr);
    ctx2d.closePath();
  }

  function drawScene() {
    const w = cssW;
    const h = cssH;
    const groundY = getGroundY();

    g.save();
    if (shakeTimer > 0 && !reducedMotion) {
      const mag = shakeTimer * 10;
      g.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    // Sky gradient
    const sky = g.createLinearGradient(0, 0, w, groundY);
    sky.addColorStop(0, '#5c768d');
    sky.addColorStop(0.55, '#a7c7d9');
    sky.addColorStop(1, '#dff1f7');
    g.fillStyle = sky;
    g.fillRect(0, 0, w, groundY);

    // Lightning sky flash overlay
    if (flashTimer > 0 && !reducedMotion) {
      g.fillStyle = `rgba(255, 250, 210, ${Math.min(0.45, flashTimer * 0.9)})`;
      g.fillRect(0, 0, w, groundY);
    }

    // Distant hills
    g.fillStyle = '#8eb897';
    g.beginPath();
    g.moveTo(0, groundY);
    g.quadraticCurveTo(w * 0.22, groundY - 46, w * 0.48, groundY - 14);
    g.quadraticCurveTo(w * 0.75, groundY - 38, w, groundY - 12);
    g.lineTo(w, groundY);
    g.closePath();
    g.fill();

    // Gentle background white cloud on right
    const drift = Math.sin(ambientTime * 0.8) * 4;
    g.fillStyle = 'rgba(255,255,255,0.75)';
    const bgCx = w * 0.74 + drift;
    g.beginPath();
    g.arc(bgCx, 38, 14, 0, Math.PI * 2);
    g.arc(bgCx + 15, 35, 18, 0, Math.PI * 2);
    g.arc(bgCx + 32, 39, 13, 0, Math.PI * 2);
    g.fill();

    // Ground & grass strip
    const grass = g.createLinearGradient(0, groundY, 0, h);
    grass.addColorStop(0, '#72b063');
    grass.addColorStop(0.28, '#5d9b50');
    grass.addColorStop(1, '#487d3e');
    g.fillStyle = grass;
    g.fillRect(0, groundY, w, h - groundY);

    // Distance scale ticks (5, 4, 3, 2, 1, 0 km)
    g.font = '700 14px system-ui, -apple-system, "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'top';
    for (let km = 5; km >= 0; km--) {
      const tx = kmToX(km);
      g.strokeStyle = 'rgba(255,255,255,0.85)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(tx, groundY);
      g.lineTo(tx, groundY + 8);
      g.stroke();

      g.fillStyle = '#ffffff';
      const label = km === 0 ? '0 公里' : (km === 5 && w < 390 ? '5 公里' : `${km}`);
      g.fillText(label, tx, groundY + 11);
    }

    // Comparison flags left behind from completed records
    records.forEach(r => {
      const fx = kmToX(r.n === 2 ? 10 / 3 : r.km);
      g.strokeStyle = '#fff3b0';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(fx, groundY);
      g.lineTo(fx, groundY - 22);
      g.stroke();

      g.fillStyle = '#f2a28a';
      g.beginPath();
      g.moveTo(fx, groundY - 22);
      g.lineTo(fx + 16, groundY - 17);
      g.lineTo(fx, groundY - 12);
      g.closePath();
      g.fill();

      g.fillStyle = '#1f3436';
      g.font = '700 13px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'bottom';
      g.fillText(`${r.sec}秒`, fx, groundY - 24);
    });

    // House + Dan & Lily at 0 km
    const home = getHomeCoords();
    const hx = home.x + 12;
    const hy = groundY;
    // House body
    g.fillStyle = '#fff5e4';
    g.strokeStyle = '#c9a679';
    g.lineWidth = 1.5;
    roundRect(g, hx, hy - 44, 44, 44, 4);
    g.fill();
    g.stroke();
    // Roof
    g.fillStyle = '#d96b52';
    g.beginPath();
    g.moveTo(hx - 5, hy - 42);
    g.lineTo(hx + 22, hy - 64);
    g.lineTo(hx + 49, hy - 42);
    g.closePath();
    g.fill();
    // Door
    g.fillStyle = '#8c5a3c';
    roundRect(g, hx + 16, hy - 22, 12, 22, 2);
    g.fill();

    // Dan & Lily standing at doorway (0 km)
    const blink = Math.sin(ambientTime * 2.3) > 0.96;
    drawKid(home.x - 14, groundY, '#2b6cb0', '#f6ad55', blink); // Dan
    drawKid(home.x - 2, groundY, '#d53f8c', '#fbd38d', blink);  // Lily

    g.fillStyle = '#1f3436';
    g.font = '700 14px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'bottom';
    g.fillText('丹和莉莉', home.x + 6, hy - 68);

    // Storm cloud at cloudKm
    const cloudPos = getCloudCoords(cloudKm);
    const bob = Math.sin(ambientTime * 2) * 2.5;
    const cx = cloudPos.x;
    const cy = cloudPos.y + bob;

    // Lightning bolt (appears immediately within <0.2s when triggered)
    if (flashTimer > 0) {
      g.save();
      g.strokeStyle = '#fff9c4';
      g.lineWidth = 7;
      g.lineCap = 'round';
      g.lineJoin = 'round';
      drawBoltPath(cx, cy + 16, groundY);
      g.stroke();

      g.strokeStyle = '#ffd43b';
      g.lineWidth = 3.5;
      drawBoltPath(cx, cy + 16, groundY);
      g.stroke();
      g.restore();
    }

    // Sound wave arcs expanding from cloudKm toward 0 km
    if (phase === 'running' || boomTimer > 0) {
      const item = getScriptForCurrentFlash();
      const progress = phase === 'running'
        ? Math.min(1, elapsed / item.sec)
        : 1;
      const startX = cx;
      const endX = home.x - 8;
      const waveX = startX + (endX - startX) * progress;

      g.save();
      for (let k = 0; k < 3; k++) {
        const radius = 16 + k * 11;
        const alpha = phase === 'running' ? (0.85 - k * 0.22) : Math.max(0, (boomTimer / 1.6) * (0.6 - k * 0.15));
        g.strokeStyle = `rgba(74, 85, 104, ${alpha})`;
        g.lineWidth = 3 - k * 0.5;
        g.beginPath();
        g.arc(waveX - k * 8, groundY - 26, radius, -Math.PI * 0.38, Math.PI * 0.38);
        g.stroke();
      }
      if (phase === 'running') {
        g.fillStyle = '#2d3748';
        g.font = '700 14px system-ui, sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'bottom';
        g.fillText('雷聲傳播中…', waveX, groundY - 56);
      }
      g.restore();
    }

    // Draw volumetric storm cloud
    drawStormCloud(cx, cy);

    // Distance badge above cloud
    const kmBadge = `${cloudKm.toFixed(1)} 公里`;
    g.font = '700 14px system-ui, sans-serif';
    const badgeW = g.measureText(kmBadge).width + 16;
    g.fillStyle = 'rgba(31, 52, 54, 0.88)';
    roundRect(g, cx - badgeW / 2, Math.max(4, cy - 38), badgeW, 22, 11);
    g.fill();
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(kmBadge, cx, Math.max(15, cy - 27));

    // "轟隆！" onomatopoeia popup when thunder arrives
    if (boomTimer > 0) {
      const scale = 1 + Math.sin(Math.min(1, (1.6 - boomTimer) * 6) * Math.PI) * 0.18;
      const bx = home.x - 84; // keep clear of the "丹和莉莉" label
      const by = groundY - 64;
      g.save();
      g.translate(bx, by);
      g.scale(scale, scale);
      g.fillStyle = '#ffd43b';
      g.strokeStyle = '#1f3436';
      g.lineWidth = 2.5;
      roundRect(g, -40, -18, 80, 34, 12);
      g.fill();
      g.stroke();
      g.fillStyle = '#1f3436';
      g.font = '900 18px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('轟隆！', 0, 0);
      g.restore();
    }

    // Particles
    particles.forEach(p => {
      g.save();
      g.globalAlpha = Math.max(0, p.life / p.maxLife);
      g.fillStyle = p.color;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    g.restore();
  }

  function drawBoltPath(x, topY, bottomY) {
    const midY = (topY + bottomY) * 0.5;
    g.beginPath();
    g.moveTo(x, topY);
    g.lineTo(x - 10, midY - 8);
    g.lineTo(x + 7, midY + 2);
    g.lineTo(x - 6, bottomY);
  }

  function drawStormCloud(cx, cy) {
    g.save();
    // Subtle rain streaks
    g.strokeStyle = 'rgba(203, 224, 240, 0.65)';
    g.lineWidth = 1.5;
    for (let i = -2; i <= 2; i++) {
      const rx = cx + i * 11;
      const offset = ((ambientTime * 36 + i * 9) % 14);
      g.beginPath();
      g.moveTo(rx, cy + 18 + offset);
      g.lineTo(rx - 3, cy + 26 + offset);
      g.stroke();
    }

    // Cloud gradient body
    const cg = g.createLinearGradient(cx, cy - 22, cx, cy + 20);
    cg.addColorStop(0, '#4a5568');
    cg.addColorStop(1, '#2d3748');
    g.fillStyle = cg;
    g.beginPath();
    g.arc(cx - 22, cy + 4, 15, 0, Math.PI * 2);
    g.arc(cx - 8, cy - 5, 19, 0, Math.PI * 2);
    g.arc(cx + 10, cy - 3, 17, 0, Math.PI * 2);
    g.arc(cx + 24, cy + 5, 14, 0, Math.PI * 2);
    g.fill();
    roundRect(g, cx - 26, cy + 2, 52, 16, 8);
    g.fill();

    // Small yellow lightning icon inside cloud
    g.fillStyle = '#ffd43b';
    g.beginPath();
    g.moveTo(cx + 2, cy - 4);
    g.lineTo(cx - 5, cy + 6);
    g.lineTo(cx + 1, cy + 6);
    g.lineTo(cx - 3, cy + 15);
    g.lineTo(cx + 6, cy + 4);
    g.lineTo(cx, cy + 4);
    g.closePath();
    g.fill();
    g.restore();
  }

  function drawKid(x, groundY, shirtColor, skinColor, blink) {
    // Legs
    g.strokeStyle = '#2d3748';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(x - 2, groundY - 9);
    g.lineTo(x - 2, groundY);
    g.moveTo(x + 2, groundY - 9);
    g.lineTo(x + 2, groundY);
    g.stroke();
    // Shirt
    g.fillStyle = shirtColor;
    roundRect(g, x - 5, groundY - 20, 10, 12, 3);
    g.fill();
    // Head
    g.fillStyle = skinColor;
    g.beginPath();
    g.arc(x, groundY - 26, 5.5, 0, Math.PI * 2);
    g.fill();
    // Eyes
    g.fillStyle = '#1f3436';
    if (blink) {
      g.fillRect(x - 3, groundY - 26, 2, 1);
      g.fillRect(x + 1, groundY - 26, 2, 1);
    } else {
      g.beginPath();
      g.arc(x - 2, groundY - 26, 1, 0, Math.PI * 2);
      g.arc(x + 2, groundY - 26, 1, 0, Math.PI * 2);
      g.fill();
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    cssW = Math.max(280, Math.floor(rect.width || 600));
    cssH = Math.max(240, Math.min(340, Math.round(cssW * 0.42)));
    canvas.style.height = `${cssH}px`;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawScene();
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas);
  ctx.signal.addEventListener('abort', () => ro.disconnect(), { once: true });

  // Event listeners with ctx.signal
  tabs.forEach(tab => {
    tab.addEventListener('click', () => goToStep(Number(tab.dataset.step)), { signal: ctx.signal });
  });

  msgCard.addEventListener('click', e => {
    const btn = e.target.closest('.ck-ui-choice');
    if (!btn) return;
    selectedChoice = Number(btn.dataset.choice);
    phase = 'ready';
    updateUI();
  }, { signal: ctx.signal });

  btnFlash.addEventListener('click', () => triggerFlash(), { signal: ctx.signal });

  btnFast.addEventListener('click', () => {
    fastForward = !fastForward;
    updateUI();
  }, { signal: ctx.signal });

  btnReset.addEventListener('click', () => reset(), { signal: ctx.signal });

  btnPrev.addEventListener('click', () => {
    if (step > 1) goToStep(step - 1);
  }, { signal: ctx.signal });

  btnNext.addEventListener('click', () => {
    if (step < 3) goToStep(step + 1);
  }, { signal: ctx.signal });

  btnAudio.addEventListener('click', () => {
    if (ctx.audio && typeof ctx.audio.setEnabled === 'function') {
      ctx.audio.setEnabled(!ctx.audio.enabled);
      syncAudioIcon();
    }
  }, { signal: ctx.signal });

  canvas.addEventListener('pointerdown', e => {
    if (phase === 'ready') {
      e.preventDefault();
      triggerFlash();
    }
  }, { signal: ctx.signal });

  root.addEventListener('keydown', e => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.code === 'Space') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      e.preventDefault();
      if (phase === 'ready') triggerFlash();
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      fastForward = !fastForward;
      updateUI();
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      reset();
    }
  }, { signal: ctx.signal });

  // Simulation tick
  ctx.onTick(dtMs => {
    const dt = Math.min(0.05, (dtMs || 16.67) / 1000);
    ambientTime += dt;

    // Smooth cloud approach animation
    if (Math.abs(cloudKm - targetCloudKm) > 0.005) {
      cloudKm += (targetCloudKm - cloudKm) * Math.min(1, dt * 6);
    } else {
      cloudKm = targetCloudKm;
    }

    if (flashTimer > 0) flashTimer = Math.max(0, flashTimer - dt);
    if (boomTimer > 0) boomTimer = Math.max(0, boomTimer - dt);
    if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 90 * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    if (phase === 'running') {
      const speed = fastForward ? 3 : 1;
      elapsed += dt * speed;
      const item = getScriptForCurrentFlash();
      const wholeSec = Math.min(item.sec, Math.floor(elapsed));
      if (wholeSec > lastTickSec) {
        lastTickSec = wholeSec;
        if (wholeSec < item.sec) playTickSound();
        updateUI();
      }
      if (elapsed >= item.sec) {
        finishCurrentFlash();
      }
    }

    drawScene();
  });

  // Poster mode snapshot
  if (ctx.shot === 'poster') {
    step = 2;
    phase = 'running';
    selectedChoice = 0;
    records = [{ n: 1, sec: 15, km: 5.0 }];
    activeFlashIdx = 1;
    cloudKm = SCRIPT[1].km;
    targetCloudKm = SCRIPT[1].km;
    elapsed = 5.2;
    lastTickSec = 5;
    flashTimer = 0.35;
  } else {
    goToStep(1);
  }

  syncAudioIcon();
  resize();
  updateUI();

  // Test hook
  (window.__labs ||= {})['L3_thunder'] = {
    setStep(n) {
      goToStep(n);
    },
    setParam(key, value) {
      if (key === 'fast') {
        fastForward = Boolean(value);
        updateUI();
      } else if (key === 'choice') {
        selectedChoice = Number(value);
        if (phase === 'guess') phase = 'ready';
        updateUI();
      }
    },
    run() {
      if (phase === 'done') {
        if (step === 3) {
          goToStep(3);
        } else {
          phase = 'ready';
        }
      }
      triggerFlash();
    },
    state() {
      return {
        step,
        phase,
        cloudKm: Number(cloudKm.toFixed(1)),
        timer: getDisplayedSec(),
        records: records.map(r => ({ n: r.n, sec: r.sec, km: r.km }))
      };
    }
  };

  return { reset, destroy };
}
